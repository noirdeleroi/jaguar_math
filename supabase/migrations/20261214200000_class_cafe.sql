-- One short-lived status per student. Peers see a boolean, never an activity log.
create table public.student_presence (
  student_id uuid primary key references public.profiles on delete cascade,
  seen_at timestamptz not null
);
alter table public.student_presence enable row level security;
revoke all on public.student_presence from public, anon, authenticated;

create function public.student_presence_ping() returns void
language sql security definer set search_path = '' as $$
  insert into public.student_presence (student_id, seen_at)
  values (public.require_sat_practice_student(), statement_timestamp())
  on conflict (student_id) do update set seen_at = excluded.seen_at
  where public.student_presence.seen_at < excluded.seen_at - interval '25 seconds';
$$;
revoke all on function public.student_presence_ping() from public, anon;
grant execute on function public.student_presence_ping() to authenticated;

-- Internal to the two student RPCs. Keep the dashboard's query limited to today.
-- The cafe sums the daily totals since Monday, using the same first-solve rules.
create function public.class_solve_standings(viewer uuid, classroom uuid, include_week boolean)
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
      select distinct student_id, period_start, day_start + interval '24 hours' as day_end
      from roster cross join bounds
    ), eligible(student_id, question_id, solved_at) as (
      select r.student_id, r.question_ids[a.position], a.answered_at
      from students s join public.sat_practice_runs r using (student_id)
      join public.sat_practice_run_answers a on a.run_id = r.id
      where a.is_correct and a.answered_at >= period_start and a.answered_at < day_end

      union all
      select study.student_id, (item->>'id')::uuid,
        case when study.mode in ('quiz','mock') then study.finished_at
             else (item->>'at')::timestamptz end
      from students s join public.sat_study_sessions study using (student_id)
      cross join lateral jsonb_array_elements(study.results) item
      where study.updated_at >= period_start and item->'isCorrect' = 'true'::jsonb

      union all
      select batch.student_id, (item->>'id')::uuid, batch.submitted_at
      from students s join public.sat_practice_sets batch using (student_id)
      cross join lateral jsonb_array_elements(batch.results) item
      where batch.submitted_at >= period_start and item->'isCorrect' = 'true'::jsonb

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
      where a.status = 'submitted' and a.submitted_at >= period_start
        and task.show_score_after_submit and task.status in ('published','closed')
    ), first_solves as (
      select student_id, question_id, min(solved_at) as first_at
      from eligible cross join bounds
      where question_id is not null and solved_at >= period_start and solved_at < day_start + interval '24 hours'
      group by student_id, question_id, (solved_at at time zone 'America/Bogota')::date
    ), scores as (
      select student_id, count(*) filter (where first_at >= day_start) as solved,
             count(*) as total, max(first_at) as reached_at
      from first_solves cross join bounds group by student_id
    )
    select m.class_id, m.student_id, coalesce(sc.solved, 0), coalesce(sc.total, 0),
      coalesce(sc.solved, 0) > 0 and row_number() over (
        partition by m.class_id
        order by sc.solved desc nulls last, greatest(sc.reached_at, m.joined_at), sc.reached_at, m.student_id
      ) = 1
    from roster m left join scores sc using (student_id);
$$;
revoke all on function public.class_solve_standings(uuid, uuid, boolean) from public, anon, authenticated;

create or replace function public.my_daily_crowns() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  viewer uuid := public.require_sat_practice_student();
begin
  return (
    with scores as materialized (
      select * from public.class_solve_standings(viewer, null, false)
    )
    select jsonb_build_object(
      'resets_at', date_trunc('day', statement_timestamp(), 'America/Bogota') + interval '24 hours',
      'solved', coalesce(max(me.today), 0),
      'classes', coalesce(jsonb_agg(jsonb_build_object(
        'id', c.id, 'name', c.name, 'lead', coalesce(leader.today, 0), 'crowned', me.crowned
      ) order by c.name, c.id), '[]'::jsonb)
    )
    from scores me join public.classes c on c.id = me.class_id
    left join scores leader on leader.class_id = me.class_id and leader.crowned
    where me.student_id = viewer
  );
end;
$$;

create function public.my_class_cafe(p_class_id uuid default null) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  viewer uuid := public.require_sat_practice_student();
  local_day date := (statement_timestamp() at time zone 'America/Bogota')::date;
  rooms jsonb;
  room_id uuid;
  seats jsonb;
begin
  select jsonb_agg(jsonb_build_object('name', c.name, 'id', c.id)
                  order by (c.grade_level = p.grade_level) desc, c.name, c.id)
    into rooms
    from public.class_members m join public.classes c on c.id = m.class_id
    join public.profiles p on p.id = m.student_id
    where m.student_id = viewer;
  room_id := coalesce(p_class_id, (rooms->0->>'id')::uuid);
  if room_id is not null and not exists (
    select 1 from public.class_members where class_id = room_id and student_id = viewer
  ) then raise exception 'Class unavailable' using errcode = '42501'; end if;

  select jsonb_agg(jsonb_build_object(
    'seat', md5(room_id::text || m.student_id::text),
    'name', coalesce(nullif(btrim(m.nickname), ''), nullif(split_part(btrim(p.full_name), ' ', 1), ''), 'Student'),
    'me', m.student_id = viewer,
    'online', m.student_id = viewer or coalesce(pr.seen_at > statement_timestamp() - interval '90 seconds', false),
    'avatar', jsonb_build_object('animal', a.animal, 'outfit', a.outfit, 'hat', a.hat, 'extra', a.extra),
    'streak', case when st.visited_on >= local_day - 1 then st.current_days else 0 end,
    'gifts', coalesce(st.gifts, '{}'::jsonb), 'equipped', st.equipped,
    'today', sc.today, 'week', sc.week_total, 'crowned', sc.crowned
  ) order by m.student_id = viewer desc, lower(m.nickname), m.student_id)
  into seats
  from public.class_solve_standings(viewer, room_id, true) sc
  join public.class_members m using (class_id, student_id)
  join public.profiles p on p.id = m.student_id
  left join public.student_avatars a on a.student_id = m.student_id
  left join public.student_streaks st on st.student_id = m.student_id
  left join public.student_presence pr on pr.student_id = m.student_id
  where m.class_id = room_id;
  return jsonb_build_object('rooms', coalesce(rooms, '[]'::jsonb), 'room', room_id, 'seats', coalesce(seats, '[]'::jsonb));
end;
$$;
revoke all on function public.my_class_cafe(uuid) from public, anon;
grant execute on function public.my_class_cafe(uuid) to authenticated;
