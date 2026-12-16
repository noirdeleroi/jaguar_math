-- One private bookmark per student, independent of the Bogotá day counter.
-- Only trusted server code selects questions and grades textbook answers.
create table public.today_progress (
  student_id uuid primary key references public.profiles(id) on delete cascade,
  revision uuid not null default gen_random_uuid(),
  step jsonb not null,
  draft text not null default '',
  helped boolean not null default false,
  reading boolean not null default false,
  result jsonb,
  practice_day date,
  answered int not null default 0,
  session_id uuid references public.sat_study_sessions(id) on delete set null
);
alter table public.today_progress enable row level security;
revoke all on public.today_progress from public, anon, authenticated;
grant select, insert, update on public.today_progress to service_role;

-- Keep SAT questions together in ordinary daily history. Extend and grade inside
-- one transaction so an unfinished item is never exposed to a second runner.
create function public.check_today_sat(p_revision uuid, p_answer text, p_helped boolean)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  student uuid := public.require_sat_practice_student();
  today date := (statement_timestamp() at time zone 'America/Bogota')::date;
  bookmark public.today_progress;
  item uuid;
  sid uuid;
  pos int;
  grade jsonb;
begin
  select * into bookmark from public.today_progress where student_id=student for update;
  if not found or bookmark.revision is distinct from p_revision or bookmark.step ? 'slot'
    or nullif(btrim(p_answer),'') is null or length(p_answer)>100 then return null; end if;
  if bookmark.result is not null then return bookmark.result; end if;
  item := (bookmark.step->>'id')::uuid;
  if not exists (select 1 from public.sat_bank_items where question_id=item and state='published')
    then return null; end if;
  update public.sat_study_sessions set ids=array_append(ids,item), finished_at=null
    where student_id=student and mode='daily' and id=bookmark.session_id
      and (created_at at time zone 'America/Bogota')::date=today
      and finished_at is not null and cardinality(ids)<30 and not item=any(ids)
    returning id, cardinality(ids)-1 into sid,pos;
  if not found then
    sid := public.start_sat_study('daily',array[item],null,null,null);
    pos := 0;
  end if;
  if not public.save_sat_study(sid,pos,jsonb_build_object(item::text,jsonb_build_object(
    'answer',p_answer,'reason',case when bookmark.helped or p_helped then 'Used help' else '' end)),true)
    then raise exception 'Unable to grade'; end if;
  select results->pos into strict grade from public.sat_study_sessions where id=sid;
  update public.today_progress set result=grade, session_id=sid, draft=grade->>'answer',
    helped=bookmark.helped or coalesce(p_helped,false), practice_day=today,
    answered=case when practice_day=today then answered+1 else 1 end
    where student_id=student;
  return grade;
end;
$$;
revoke all on function public.check_today_sat(uuid,text,boolean) from public, anon;
grant execute on function public.check_today_sat(uuid,text,boolean) to authenticated;

create function public.check_today_foundation(p_student uuid, p_revision uuid, p_grade jsonb)
returns jsonb language plpgsql security invoker set search_path = '' as $$
declare
  today date := (statement_timestamp() at time zone 'America/Bogota')::date;
  bookmark public.today_progress;
begin
  select * into bookmark from public.today_progress where student_id=p_student for update;
  if not found or bookmark.revision is distinct from p_revision or not (bookmark.step ? 'slot')
    then return null; end if;
  if bookmark.result is not null then return bookmark.result; end if;
  if (p_grade->>'isCorrect')::boolean then
    insert into public.foundation_progress(student_id,chapter,slot,response)
    values (p_student,bookmark.step->>'chapter',(bookmark.step->>'slot')::smallint,p_grade->>'answer')
    on conflict (student_id,chapter,slot) do nothing;
  end if;
  update public.today_progress set result=p_grade, draft=p_grade->>'answer', practice_day=today,
    answered=case when practice_day=today then answered+1 else 1 end
    where student_id=p_student;
  return p_grade;
end;
$$;
revoke all on function public.check_today_foundation(uuid,uuid,jsonb) from public, anon, authenticated;
grant execute on function public.check_today_foundation(uuid,uuid,jsonb) to service_role;

-- Student-only, read-time aggregation. Never expose answer keys, drafts or
-- intermediate mock grades. Regrades and changes to releases apply immediately.
create or replace function public.my_sat_readiness() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  student uuid := public.require_sat_practice_student();
  today date := (statement_timestamp() at time zone 'America/Bogota')::date;
begin
  return (
    with study as materialized (
      select s.id, s.mode, s.finished_at, s.results
      from public.sat_study_sessions s
      where s.student_id = student and (s.finished_at is not null or s.mode not in ('mock','quiz'))
    ), bank as (
      select r.question_ids[a.position] qid, coalesce(a.answered_at,r.created_at) graded,
        a.is_correct ok, 'practice' as source, true independent
      from public.sat_practice_runs r join public.sat_practice_run_answers a on a.run_id = r.id
      where r.student_id = student
      union all
      select (item->>'id')::uuid, (item->>'at')::timestamptz,
        (item->>'isCorrect')::boolean,
        case when s.mode in ('quiz','mock') then s.mode else 'practice' end, coalesce(item->>'reason','')=''
      from study s cross join lateral jsonb_array_elements(s.results) item
      union all
      select (item->>'id')::uuid, s.submitted_at, (item->>'isCorrect')::boolean, 'practice', true
      from public.sat_practice_sets s cross join lateral jsonb_array_elements(s.results) item
      where s.student_id = student and s.submitted_at is not null
    ), attempts as (
      -- Preserve order and repeats for streaks. Totals still use latest below.
      select b.sat_skill topic, e.qid, e.ok and e.independent as ok, e.graded,
        row_number() over (partition by b.sat_skill order by e.graded desc,e.qid) as n
      from bank e join public.sat_bank_items b on b.question_id=e.qid
      where e.source='practice' and b.state='published' and e.graded >= statement_timestamp()-interval '14 days'
    ), runs as (
      select topic, jsonb_agg(jsonb_build_object('id',qid,'ok',ok,
        'age',today-(graded at time zone 'America/Bogota')::date) order by n) as answers
      from attempts where n<=8 group by topic
    ), scored as (
      select e.qid, e.graded, e.ok, e.ok::int::numeric credit, e.source, b.sat_skill topic, q.difficulty
      from bank e join public.sat_bank_items b on b.question_id = e.qid
      join public.questions q on q.id = e.qid
      union all
      -- Match student_sat_summary's student release rules and evidence_for's
      -- assigned question filter. Prefer exact bank metadata for copied items.
      select coalesce(q.sat_bank_source_id,q.id), t.submitted_at, r.is_correct,
        coalesce(r.points_awarded / nullif(aq.points::numeric,0),r.is_correct::int),
        'class', coalesce(b.sat_skill,m.sat_skill), q.difficulty
      from public.attempts t join public.assignments a on a.id = t.assignment_id
      join public.responses r on r.attempt_id = t.id
      join public.assignment_questions aq on aq.assignment_id = a.id and aq.question_id = r.question_id
      join public.questions q on q.id = r.question_id
      left join public.sat_bank_items b on b.question_id = coalesce(q.sat_bank_source_id,q.id)
      left join lateral (
        select sm.sat_skill from public.question_skills qs
        join public.skills sk on sk.id = qs.skill_id and sk.active
        join public.skill_sat_mappings sm on sm.skill_id = sk.id
        where qs.question_id = q.id and qs.is_primary and sm.mapping_status <> 'not_assessed'
          and sm.sat_domain is not null and sm.sat_skill is not null
        order by (sm.mapping_status = 'direct') desc, qs.weight desc, sm.sat_skill limit 1
      ) m on b.question_id is null
      where t.student_id = student and t.status = 'submitted' and r.is_correct is not null
        and a.show_score_after_submit and a.show_answers_after_submit and a.status in ('published','closed')
        and exists (select 1 from public.assignment_classes ac join public.class_members cm on cm.class_id = ac.class_id
          where ac.assignment_id = a.id and cm.student_id = student)
        and (a.kind = 'homework' or exists (select 1 from public.attempt_questions x
          where x.attempt_id = t.id and x.question_id = q.id))
    ), dated as materialized (
      select *, (graded at time zone 'America/Bogota')::date as day
      from scored where topic is not null and graded is not null
    ), latest as (
      -- One vote per distinct problem. Prefer a test to a same-day retry
      -- with the solution available. A later day's work can replace it.
      select distinct on (qid) * from dated order by qid, day desc,
        case source when 'mock' then 1 when 'quiz' then 2 when 'class' then 3 else 4 end,
        graded, ok
    ), groups as (
      select topic, difficulty, source, today - day as age, count(*) as total,
        count(*) filter (where ok) as correct, sum(least(1,greatest(0,credit))) as earned
      from latest group by topic, difficulty, source, day
    ), activity as (
      select today - day as age, count(*) total, count(*) filter (where ok) as correct
      from dated where day > today - 14 group by day
    ), mocks as (
      select id, (finished_at at time zone 'America/Bogota')::date as day,
        jsonb_array_length(results) as total,
        jsonb_array_length(jsonb_path_query_array(results,'$[*] ? (@.isCorrect == true)')) as correct,
        (select count(*) from jsonb_array_elements(results) item
          where nullif(btrim(item->>'answer'),'') is null) as skipped
      from study where mode = 'mock' order by finished_at desc, id limit 5
    )
    select jsonb_build_object(
      'studentId',student,'today',today,
      'runs',coalesce((select jsonb_object_agg(topic,answers) from runs),'{}'),
      'groups',coalesce((select jsonb_agg(g) from groups g),'[]'),
      'activity',coalesce((select jsonb_agg(d) from activity d),'[]'),
      'mocks',coalesce((select jsonb_agg(m) from mocks m),'[]'),
      'mockCount',(select count(*) from study where mode = 'mock')
    )
  );
end;
$$;

-- Order continuous practice by answer time, including resumed runs.
create or replace function public.sat_study_history() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  student uuid := public.require_sat_practice_student();
begin
  return jsonb_build_object(
    'recent',(select coalesce(jsonb_agg(r order by r.updated desc),'[]') from (
      select id,mode,updated_at as updated,finished_at as finished, deadline,
        cardinality(ids)+case when standard_route is not null then 22 else 0 end as total,
        jsonb_array_length(results) as answered,
        jsonb_array_length(jsonb_path_query_array(results,'$[*] ? (@.isCorrect == true)')) as correct
      from public.sat_study_sessions where student_id=student
      order by updated_at desc limit 20
    ) r),
    'events',(select coalesce(jsonb_agg(jsonb_build_object(
      'id',e.qid,'code',b.item_code,'skill',b.sat_skill,'at',e.ts,'ok',e.ok,
      'reason',e.reason,'saved',e.saved) order by e.ts),'[]')
    from (
      select * from (
        select (a->>'id')::uuid as qid,(a->>'at')::timestamptz as ts,
          (a->>'isCorrect')::boolean as ok,a->>'reason' as reason,(a->>'saved')::boolean as saved
        from public.sat_study_sessions s cross join lateral jsonb_array_elements(s.results) a
        where s.student_id=student and (s.finished_at is not null or s.mode not in ('quiz','mock'))
        union all
        select r.question_ids[a.position],coalesce(a.answered_at,r.created_at),a.is_correct,null,false
        from public.sat_practice_runs r join public.sat_practice_run_answers a on a.run_id=r.id
        where r.student_id=student
      ) history order by ts desc limit 2000
    ) e join public.sat_bank_items b on b.question_id=e.qid where b.state='published'));
end;
$$;
