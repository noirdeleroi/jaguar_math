-- Student-only, read-time aggregation. Never expose answer keys, drafts or
-- intermediate mock grades. Regrades and changes to releases apply immediately.
create function public.my_sat_readiness() returns jsonb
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
        a.is_correct ok, 'practice' as source
      from public.sat_practice_runs r join public.sat_practice_run_answers a on a.run_id = r.id
      where r.student_id = student
      union all
      select (item->>'id')::uuid, (item->>'at')::timestamptz,
        (item->>'isCorrect')::boolean,
        case when s.mode in ('quiz','mock') then s.mode else 'practice' end
      from study s cross join lateral jsonb_array_elements(s.results) item
      union all
      select (item->>'id')::uuid, s.submitted_at, (item->>'isCorrect')::boolean, 'practice'
      from public.sat_practice_sets s cross join lateral jsonb_array_elements(s.results) item
      where s.student_id = student and s.submitted_at is not null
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
      'groups',coalesce((select jsonb_agg(g) from groups g),'[]'),
      'activity',coalesce((select jsonb_agg(d) from activity d),'[]'),
      'mocks',coalesce((select jsonb_agg(m) from mocks m),'[]'),
      'mockCount',(select count(*) from study where mode = 'mock')
    )
  );
end;
$$;
revoke all on function public.my_sat_readiness() from public, anon;
grant execute on function public.my_sat_readiness() to authenticated;
