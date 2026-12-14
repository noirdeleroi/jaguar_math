-- A continuous practice run can last many days. Timestamp the graded answer,
-- not the start of the run. Older answers have no reliable submission date.
alter table public.sat_practice_run_answers add column answered_at timestamptz;
alter table public.sat_practice_run_answers alter column answered_at set default clock_timestamp();

-- Only runs started today are certain to have been answered today before rollout.
update public.sat_practice_run_answers a set answered_at = statement_timestamp()
from public.sat_practice_runs r
where a.run_id = r.id and a.answered_at is null
  and r.created_at >= date_trunc('day', statement_timestamp(), 'America/Bogota');

create index sat_practice_correct_by_day on public.sat_practice_run_answers (answered_at, run_id)
  where is_correct;
create index submitted_attempts_by_day on public.attempts (submitted_at, student_id)
  where status = 'submitted';

-- Derive the crown from graded work. No student writes, scheduled reset, or
-- changes to grading functions. Only expose the viewer's count and the lead.
create function public.my_daily_crowns() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  viewer uuid := public.require_sat_practice_student();
  day_start timestamptz := date_trunc('day', statement_timestamp(), 'America/Bogota');
  day_end timestamptz := day_start + interval '24 hours';
begin
  return (
    with roster as materialized (
      select m.class_id, m.student_id, m.joined_at
      from public.class_members mine
      join public.class_members m on m.class_id = mine.class_id
      join public.profiles p on p.id = m.student_id and p.role = 'student'
      where mine.student_id = viewer
    ), students as (
      select distinct student_id from roster
    ), eligible(student_id, question_id, solved_at) as (
      select r.student_id, r.question_ids[a.position], a.answered_at
      from students s join public.sat_practice_runs r using (student_id)
      join public.sat_practice_run_answers a on a.run_id = r.id
      where a.is_correct and a.answered_at >= day_start and a.answered_at < day_end

      union all
      select study.student_id, (item->>'id')::uuid,
        case when study.mode in ('quiz','mock') then study.finished_at
             else (item->>'at')::timestamptz end
      from students s join public.sat_study_sessions study using (student_id)
      cross join lateral jsonb_array_elements(study.results) item
      where study.updated_at >= day_start and item->'isCorrect' = 'true'::jsonb

      union all
      select batch.student_id, (item->>'id')::uuid, batch.submitted_at
      from students s join public.sat_practice_sets batch using (student_id)
      cross join lateral jsonb_array_elements(batch.results) item
      where batch.submitted_at >= day_start and item->'isCorrect' = 'true'::jsonb

      union all
      select a.student_id, coalesce(q.sat_bank_source_id, q.id),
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
      where a.status = 'submitted' and a.submitted_at >= day_start
        and task.show_score_after_submit and task.status in ('published','closed')
    ), first_solves as (
      select student_id, question_id, min(solved_at) as first_at
      from eligible
      where question_id is not null and solved_at >= day_start and solved_at < day_end
      group by student_id, question_id
    ), scores as (
      select student_id, count(*) as solved, max(first_at) as reached_at
      from first_solves group by student_id
    ), leaders as (
      -- First to reach the high score keeps it. Repeating a correct answer
      -- cannot inflate the total or move the timestamp of the original solve.
      select distinct on (m.class_id) m.class_id, m.student_id, sc.solved
      from roster m join scores sc using (student_id)
      order by m.class_id, sc.solved desc, greatest(sc.reached_at, m.joined_at), sc.reached_at, m.student_id
    )
    select jsonb_build_object(
      'resets_at', day_end,
      'solved', coalesce((select solved from scores where student_id = viewer), 0),
      'classes', coalesce(jsonb_agg(jsonb_build_object(
        'id', c.id, 'name', c.name, 'lead', coalesce(l.solved, 0),
        'crowned', coalesce(l.student_id = viewer, false)
      ) order by c.name, c.id), '[]'::jsonb)
    )
    from roster me join public.classes c on c.id = me.class_id
    left join leaders l on l.class_id = c.id
    where me.student_id = viewer
  );
end;
$$;

revoke all on function public.my_daily_crowns() from public, anon;
grant execute on function public.my_daily_crowns() to authenticated;
