-- A response's answered_at is also refreshed by full submission snapshots
-- and teacher workflows. Track actual student edits separately. Historical
-- assignment responses have no verified author/time pair and start uncredited.
alter table public.responses add column student_answered_at timestamptz;

create function public.record_student_answer_time() returns trigger
language plpgsql security invoker set search_path = '' as $$
begin
  if tg_op = 'UPDATE' and btrim(new.student_answer) is not distinct from btrim(old.student_answer) then
    new.student_answered_at := old.student_answered_at;
  elsif nullif(btrim(new.student_answer), '') is not null and exists (
    select 1 from public.attempts a
    where a.id = new.attempt_id and a.student_id = auth.uid() and a.status = 'in_progress'
  ) then
    new.student_answered_at := statement_timestamp();
  else
    new.student_answered_at := null;
  end if;
  return new;
end;
$$;
revoke all on function public.record_student_answer_time() from public, anon, authenticated;
create trigger record_student_answer_time
before insert or update of student_answer on public.responses
for each row execute function public.record_student_answer_time();

-- Undo only the estimate written by the rollout of answered_at. That backfill
-- ran in the same transaction as ADD COLUMN. Actual practice answers were
-- inserted by independent transactions and retain their server timestamps.
update public.sat_practice_run_answers a set answered_at = null
from pg_catalog.pg_attribute col
where col.attrelid = 'public.sat_practice_run_answers'::regclass
  and col.attname = 'answered_at' and a.xmin = col.xmin and a.answered_at is not null;

-- Keep grading and review timestamps intact. Save the answer time alongside
-- each result even when an expired quiz is graded much later.
create or replace function public.save_sat_study(p_id uuid,p_position int,p_drafts jsonb,p_submit boolean)
returns boolean language plpgsql security definer set search_path = '' as $$
declare
  student uuid := public.require_sat_practice_student();
  s public.sat_study_sessions;
  batch boolean;
  n int;
  last_pos int;
  item uuid;
  input jsonb;
  grade jsonb;
  answer_text text;
  answered_at timestamptz;
  expired boolean;
begin
  select * into s from public.sat_study_sessions where id=p_id and student_id=student for update;
  if not found then return false; end if;
  if s.finished_at is not null then return true; end if;
  batch := s.mode in ('quiz','mock');
  n := jsonb_array_length(s.results);
  if p_position is distinct from n then return false; end if;
  last_pos := case when batch then cardinality(s.ids) else n+1 end;
  expired := s.deadline is not null and now()>=s.deadline;
  if not expired then
    if jsonb_typeof(p_drafts) is distinct from 'object' or octet_length(p_drafts::text)>24000 then return false; end if;
    for i in n+1..last_pos loop
      item := s.ids[i];
      input := p_drafts->item::text;
      if input is null then continue; end if;
      answer_text := left(btrim(translate(coalesce(input->>'answer',''),'−','-')),100);
      -- Ignore any client-supplied time. Flagging, autosave and final submission
      -- resend the whole draft, including answers from a previous day.
      answered_at := case
        when answer_text = '' then null
        when answer_text = s.drafts->item::text->>'answer'
          then (s.drafts->item::text->>'answeredAt')::timestamptz
        else statement_timestamp()
      end;
      s.drafts := s.drafts || jsonb_build_object(item,jsonb_build_object(
        'answer',answer_text,'answeredAt',answered_at,
        'reason',left(coalesce(input->>'reason',''),40),
        'saved',coalesce(input->>'saved','false')='true',
        'flag',coalesce(input->>'flag','false')='true'));
    end loop;
    if not coalesce(p_submit,false) then
      update public.sat_study_sessions set drafts=s.drafts,updated_at=now() where id=s.id;
      return true;
    end if;
  end if;
  for i in n+1..last_pos loop
    item := s.ids[i];
    input := s.drafts->item::text;
    if not batch and coalesce(input->>'answer','')='' then return false; end if;
    select jsonb_build_object('id',item,'at',now(),'answer',input->>'answer',
      'answeredAt',input->>'answeredAt',
      'saved',coalesce((input->>'saved')::boolean,false),'reason',coalesce(input->>'reason',''),
      'isCorrect',case when coalesce(input->>'answer','')='' then false
        when q.type='multiple_choice' then input->>'answer'=k.correct_answer
        else public.sat_practice_numeric_matches(input->>'answer',k.correct_answer,k.numeric_tolerance) end,
      'correctAnswer',k.correct_answer,'explanation',k.explanation) into strict grade
    from public.questions q join public.question_keys k on k.question_id=q.id where q.id=item;
    s.results := s.results || jsonb_build_array(grade);
  end loop;
  if s.standard_route is not null then
    -- Local routing heuristic only. No conversion to a scaled SAT score.
    s.ids := s.ids || case when jsonb_array_length(jsonb_path_query_array(s.results,'$[*] ? (@.isCorrect == true)'))>=14
      then s.challenge_route else s.standard_route end;
    s.module_start := 22;
    s.standard_route := null;
    s.challenge_route := null;
    s.deadline := (case when expired then s.deadline else now() end)+interval '35 minutes';
    s.drafts := '{}';
  elsif last_pos=cardinality(s.ids) then
    s.finished_at := now();
    s.deadline := null;
  end if;
  update public.sat_study_sessions set results=s.results,drafts=s.drafts,ids=s.ids,
    standard_route=s.standard_route,challenge_route=s.challenge_route,module_start=s.module_start,
    deadline=s.deadline,finished_at=s.finished_at,updated_at=now() where id=s.id;
  return true;
end;
$$;

create or replace function public.class_solve_standings(viewer uuid, classroom uuid, include_week boolean)
returns table (class_id uuid, student_id uuid, today bigint, week_total bigint, crowned boolean)
language sql stable security invoker set search_path = '' as $$
  with bounds as (
    select date_trunc('day', statement_timestamp(), 'America/Bogota') as day_start,
           date_trunc(case when include_week then 'week' else 'day' end,
                      statement_timestamp(), 'America/Bogota') as period_start
  ), roster as materialized (
      select m.class_id, m.student_id, m.joined_at
      from public.class_members mine
      join public.class_members m on m.class_id = mine.class_id
      join public.profiles p on p.id = m.student_id and p.role = 'student'
      where mine.student_id = viewer and (classroom is null or mine.class_id = classroom)
    ), students as (
      select distinct student_id, period_start, statement_timestamp() as as_of
      from roster cross join bounds
    ), eligible(student_id, question_id, solved_at, visible_at) as (
      select r.student_id, r.question_ids[a.position], a.answered_at, a.answered_at
      from students s join public.sat_practice_runs r using (student_id)
      join public.sat_practice_run_answers a on a.run_id = r.id
      where a.is_correct and a.answered_at >= period_start and a.answered_at <= as_of

      union all
      -- For quizzes and mocks, a result is eligible only once the entire
      -- session is finished. Its day still comes from the individual answer.
      select study.student_id, (item->>'id')::uuid, (item->>'answeredAt')::timestamptz,
        case when study.mode in ('quiz','mock') then study.finished_at
             else (item->>'at')::timestamptz end
      from students s join public.sat_study_sessions study using (student_id)
      cross join lateral jsonb_array_elements(study.results) item
      where study.updated_at >= period_start and item->'isCorrect' = 'true'::jsonb
        and (study.mode not in ('quiz','mock') or study.finished_at is not null)

      -- Retired sat_practice_sets only have a batch submission date, so
      -- they supply no timed solves. Continuous practice is handled above.
      union all
      select a.student_id, coalesce(q.sat_bank_source_id, q.id), r.student_answered_at,
        greatest(a.submitted_at, released.first_release)
      from students s join public.attempts a using (student_id)
      join public.assignments task on task.id = a.assignment_id
      join public.responses r on r.attempt_id = a.id and r.is_correct
      join public.questions q on q.id = r.question_id
      -- A score released late cannot displace an existing leader on a tie.
      left join lateral (
        select min(n.created_at) as first_release
        from public.student_notifications n
        where n.student_id = a.student_id and n.source_id = task.id
          and n.source_type = 'assignment_results' and n.created_at >= a.submitted_at
      ) released on true
      where a.status = 'submitted' and a.submitted_at between period_start and as_of
        and r.student_answered_at between period_start and as_of
        and task.show_score_after_submit and task.status in ('published','closed')
    ), first_solves as (
      -- Never move an answer into another day because its score was made
      -- public later. Visibility affects only the order of tied contenders.
      select student_id, question_id, solved_at >= day_start as is_today,
             min(greatest(solved_at, visible_at)) as credited_at
      from eligible cross join bounds
      where question_id is not null and solved_at between period_start and statement_timestamp()
        and visible_at <= statement_timestamp()
      group by student_id, question_id, (solved_at at time zone 'America/Bogota')::date, solved_at >= day_start
    ), scores as (
      select student_id, count(*) filter (where is_today) as solved,
             count(*) as total, max(credited_at) filter (where is_today) as reached_at
      from first_solves group by student_id
    )
    select m.class_id, m.student_id, coalesce(sc.solved, 0), coalesce(sc.total, 0),
      coalesce(sc.solved, 0) > 0 and row_number() over (
        partition by m.class_id
        order by sc.solved desc nulls last, greatest(sc.reached_at, m.joined_at), sc.reached_at, m.student_id
      ) = 1
    from roster m left join scores sc using (student_id);
$$;
revoke all on function public.class_solve_standings(uuid, uuid, boolean) from public, anon, authenticated;
