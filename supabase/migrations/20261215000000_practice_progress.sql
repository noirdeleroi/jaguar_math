-- Homework checks reveal feedback without storing a grade. Keep just the
-- student's daily checks, independent of revisions and final assignment scores.
create table public.practice_checks (
  student_id uuid not null references public.profiles(id) on delete cascade,
  practice_day date not null,
  question_id uuid not null,
  solved boolean not null,
  primary key (student_id, practice_day, question_id)
);
alter table public.practice_checks enable row level security;
revoke all on public.practice_checks from public, anon, authenticated;

-- Reuse the graders' authorization, deadlines and answer matching. Never
-- accept a score, a student ID or a timestamp from the browser.
create function public.check_practice_response(
  p_attempt_id uuid, p_question_id uuid, p_student_answer text, p_homework boolean
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  student uuid := public.require_sat_practice_student();
  feedback jsonb;
begin
  if p_homework then
    select to_jsonb(f) into strict feedback
    from public.check_homework_response(p_attempt_id, p_question_id, p_student_answer) f;
  else
    select to_jsonb(f) into strict feedback
    from public.save_response_with_feedback(p_attempt_id, p_question_id, p_student_answer) f;
  end if;

  insert into public.practice_checks (student_id, practice_day, question_id, solved)
  select student, (r.student_answered_at at time zone 'America/Bogota')::date,
    coalesce(q.sat_bank_source_id, q.id), coalesce((feedback->>'is_correct')::boolean, false)
  from public.attempts a
  join public.assignments task on task.id = a.assignment_id
  join public.responses r on r.attempt_id = a.id and r.question_id = p_question_id
  join public.questions q on q.id = r.question_id
  where a.id = p_attempt_id and a.student_id = student and not task.exam_mode and task.kind <> 'paper'
    and r.student_answered_at is not null and btrim(r.student_answer) = btrim(p_student_answer)
  on conflict (student_id, practice_day, question_id) do update set solved = true
    where excluded.solved and not practice_checks.solved;
  return feedback;
end;
$$;
revoke all on function public.check_practice_response(uuid,uuid,text,boolean) from public, anon;
grant execute on function public.check_practice_response(uuid,uuid,text,boolean) to authenticated;

create function public.my_practice_progress() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  student uuid := public.require_sat_practice_student();
  today date := (statement_timestamp() at time zone 'America/Bogota')::date;
begin
  return (
    with answers(question_id, practice_day, solved) as (
      select c.question_id, c.practice_day, c.solved
      from public.practice_checks c where c.student_id = student
      union all
      select r.question_ids[a.position], (a.answered_at at time zone 'America/Bogota')::date, a.is_correct
      from public.sat_practice_runs r
      join public.sat_practice_run_answers a on a.run_id = r.id
      where r.student_id = student
      union all
      -- Keep both modules private until the mock has finished.
      select (item->>'id')::uuid, ((item->>'answeredAt')::timestamptz at time zone 'America/Bogota')::date,
        item->'isCorrect' = 'true'::jsonb
      from public.sat_study_sessions s cross join lateral jsonb_array_elements(s.results) item
      where s.student_id = student and (s.mode not in ('quiz','mock') or s.finished_at is not null)
        and nullif(btrim(item->>'answer'), '') is not null
      union all
      -- Older sets are scored in a single submission.
      select (item->>'id')::uuid, (s.submitted_at at time zone 'America/Bogota')::date,
        item->'isCorrect' = 'true'::jsonb
      from public.sat_practice_sets s cross join lateral jsonb_array_elements(s.results) item
      where s.student_id = student and nullif(btrim(item->>'answer'), '') is not null
      union all
      select coalesce(q.sat_bank_source_id, q.id), (r.student_answered_at at time zone 'America/Bogota')::date,
        r.is_correct
      from public.attempts a
      join public.assignments task on task.id = a.assignment_id
      join public.responses r on r.attempt_id = a.id
      join public.questions q on q.id = r.question_id
      where a.student_id = student and a.status = 'submitted' and task.status in ('published','closed')
        and not task.exam_mode and task.kind <> 'paper' and task.show_score_after_submit
    ), daily as (
      select practice_day, question_id, bool_or(solved) as solved
      from answers where practice_day <= today and question_id is not null
      group by practice_day, question_id
    )
    select jsonb_build_object(
      'day', today,
      'today', count(*) filter (where practice_day = today),
      'week', count(*) filter (where practice_day >= date_trunc('week', today::timestamp)::date),
      'aura', count(*) filter (where solved)
    ) from daily
  );
end;
$$;
revoke all on function public.my_practice_progress() from public, anon;
grant execute on function public.my_practice_progress() to authenticated;
