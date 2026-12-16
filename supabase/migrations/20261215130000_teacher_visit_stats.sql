-- Only the latest visit is needed to count distinct visitors today and this week.
create function public.teacher_visit_stats() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  viewer uuid := auth.uid();
  stamp timestamptz := statement_timestamp();
  today date := (stamp at time zone 'America/Bogota')::date;
  monday date := date_trunc('week', today::timestamp)::date;
begin
  if public.is_teacher() is not true then
    raise exception 'Teacher access required' using errcode = '42501';
  end if;

  return (
    with roster as (
      -- Café standings already count each correct question once per local day.
      -- Scores are per student, so never add them across overlapping classes.
      select sc.student_id, array_agg(c.name order by c.name) as classes,
             max(sc.today) as solved_today, max(sc.week_total) as solved_week
      from public.classes c
      cross join lateral public.class_solve_standings(viewer, c.id, true) sc
      where c.teacher_id = viewer
      group by sc.student_id
    ), visits as (
      select r.*, coalesce(nullif(btrim(p.full_name), ''), 'Unnamed student') as name,
             pr.seen_at, (pr.seen_at at time zone 'America/Bogota')::date as seen_day,
             greatest(st.visited_on, (pr.seen_at at time zone 'America/Bogota')::date,
                      case when r.solved_today > 0 then today end) as visit_day
      from roster r join public.profiles p on p.id = r.student_id
      left join public.student_presence pr on pr.student_id = r.student_id
      left join public.student_streaks st on st.student_id = r.student_id
    )
    select jsonb_build_object(
      'asOf', stamp,
      'students', coalesce(jsonb_agg(jsonb_build_object(
        'id', student_id, 'name', name, 'classes', classes,
        'today', coalesce(visit_day = today, false),
        'online', coalesce(seen_at > stamp - interval '90 seconds', false),
        -- Short visits can have a streak date without a presence timestamp.
        'day', case when visit_day >= monday then visit_day end,
        'seenAt', case when visit_day = seen_day and visit_day >= monday then seen_at end,
        'solvedToday', solved_today, 'solvedWeek', solved_week
      ) order by visit_day desc nulls last, seen_at desc nulls last, name, student_id), '[]'::jsonb)
    ) from visits where visit_day >= monday or solved_week > 0
  );
end;
$$;

revoke all on function public.teacher_visit_stats() from public, anon;
grant execute on function public.teacher_visit_stats() to authenticated;
