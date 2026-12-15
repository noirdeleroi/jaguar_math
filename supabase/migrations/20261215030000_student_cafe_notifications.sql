alter table public.student_notifications
  drop constraint student_notifications_kind_check,
  add constraint student_notifications_kind_check check (kind in (
    'assessment_new', 'assessment_score_released', 'assessment_review_released',
    'assessment_pdf_released', 'star_gained', 'skull_gained', 'homework_status',
    'classwork_status', 'classwork_note', 'daily_crown', 'cafe_spell', 'streak_prize'
  ));

-- Only a new effect generates an alert. The slot has no caster identity.
create function student_internal.notify_spell() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  label text := case new.spell
    when 'cloud' then 'Drizzle' when 'sun' then 'Sunshine'
    when 'bubbles' then 'Bubble bath' when 'ghost' then 'Boo!'
    when 'love' then 'Love' else 'Mystery' end;
begin
  if tg_op = 'UPDATE' and old.effect_id = new.effect_id then return null; end if;
  insert into public.student_notifications
    (student_id, kind, title, body, href, source_type, source_id, event_key)
  select new.student_id, 'cafe_spell', 'A spell landed on your table!',
    format('An anonymous classmate sent you %s in %s. It fades on %s.',
      label, left(c.name, 90), to_char(new.ends_at at time zone 'America/Bogota', 'Mon FMDD')),
    '/student/cafe?class=' || c.id || '&notice=' || new.effect_id,
    'cafe_spell', new.effect_id, 'spell:' || new.effect_id
  from public.classes c where c.id = new.class_id
  on conflict (event_key) do nothing;
  return null;
end;
$$;
create trigger notify_cafe_spell after insert or update of effect_id on student_internal.cafe_spells
  for each row when (not new.cleared) execute function student_internal.notify_spell();

-- Keep the first gift and larger milestones in the inbox. Everyday visits
-- and smaller prizes already have a celebration on the dashboard.
create function student_internal.notify_streak_prize() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.student_notifications
    (student_id, kind, title, body, href, source_type, event_key)
  values (new.student_id, 'streak_prize', new.current_days || '-day streak!',
    'You unlocked a surprise. Open your prizes on the dashboard to choose a reward.',
    '/student/?prizes=' || new.visited_on, 'streak_prize',
    'streak:' || new.student_id || ':' || new.visited_on)
  on conflict (event_key) do nothing;
  return null;
end;
$$;
create trigger notify_streak_prize after update of waiting on public.student_streaks
  for each row when (new.visited_on > old.visited_on and cardinality(new.waiting) > cardinality(old.waiting)
    and (new.current_days in (2,7,14,21,30) or new.current_days > 30 and new.current_days % 10 = 0))
  execute function student_internal.notify_streak_prize();

-- Standings use the start of the grading statement as the cutoff. Align the
-- run answer with that same instant so its AFTER trigger sees the winning solve.
alter table public.sat_practice_run_answers alter column answered_at set default statement_timestamp();

create function student_internal.notify_daily_crown() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  solver uuid;
  local_day date := (statement_timestamp() at time zone 'America/Bogota')::date;
  prefix text;
begin
  if tg_table_name = 'sat_practice_run_answers' then
    select student_id into solver from public.sat_practice_runs where id = new.run_id;
  else
    solver := new.student_id;
  end if;
  if tg_table_name = 'attempts' then
    if not exists (select 1 from public.assignments where id = new.assignment_id
        and show_score_after_submit and status in ('published','closed')) then return null; end if;
  end if;

  -- Once the student has won in all their classes, skip ranking further answers.
  prefix := 'crown:' || local_day || ':' || solver || ':';
  if not exists (
    select 1 from public.class_members m where m.student_id = solver
    and not exists (select 1 from public.student_notifications n where n.event_key = prefix || m.class_id)
  ) then return null; end if;

  -- Reuse the café's public-score rules, including ties, quiz completion and
  -- late score releases. A second turn in the lead never creates a second alert.
  insert into public.student_notifications
    (student_id, kind, title, body, href, source_type, source_id, event_key)
  select solver, 'daily_crown', 'You earned the daily crown!',
    format('You took the lead in %s with %s %s solved. The crown resets at midnight in Bogotá.',
      left(c.name, 90), s.today, case when s.today = 1 then 'problem' else 'problems' end),
    '/student/cafe?class=' || c.id || '&notice=' || local_day,
    'daily_crown', c.id, prefix || c.id
  from public.class_solve_standings(solver, null, false) s
  join public.classes c on c.id = s.class_id
  where s.student_id = solver and s.crowned
  on conflict (event_key) do nothing;
  return null;
exception when others then
  -- A notification failure must never prevent a student submitting work.
  raise warning 'Daily crown notification failed (%)', sqlstate;
  return null;
end;
$$;

create trigger notify_run_crown after insert on public.sat_practice_run_answers
  for each row when (new.is_correct) execute function student_internal.notify_daily_crown();
create trigger notify_study_crown after insert or update of results, finished_at on public.sat_study_sessions
  for each row when (new.results @> '[{"isCorrect": true}]'::jsonb
    and (new.mode not in ('quiz','mock') or new.finished_at is not null))
  execute function student_internal.notify_daily_crown();
create trigger notify_submission_crown after insert or update of status on public.attempts
  for each row when (new.status = 'submitted') execute function student_internal.notify_daily_crown();
create trigger notify_release_crown after insert on public.student_notifications
  for each row when (new.source_type = 'assignment_results') execute function student_internal.notify_daily_crown();

revoke all on function student_internal.notify_daily_crown(),
  student_internal.notify_spell(), student_internal.notify_streak_prize() from public, anon, authenticated;

-- Read the count and feed in one snapshot. Filtering before the limit makes
-- older unread items reachable even when the latest 24 have all been read.
create function public.student_notification_inbox(p_unread_only boolean, p_limit integer)
returns jsonb language sql stable security invoker set search_path = '' as $$
  select jsonb_build_object(
    'unreadCount', (select count(*) from public.student_notifications
      where student_id = (select auth.uid()) and read_at is null),
    'notifications', coalesce((select jsonb_agg(item order by item."createdAt" desc, item.id desc) from (
      select id, kind, title, body, href, created_at as "createdAt", read_at as "readAt"
      from public.student_notifications
      where student_id = (select auth.uid()) and (not p_unread_only or read_at is null)
      order by created_at desc, id desc limit greatest(1, least(p_limit, 120))
    ) item), '[]'::jsonb)
  );
$$;
revoke all on function public.student_notification_inbox(boolean, integer) from public, anon;
grant execute on function public.student_notification_inbox(boolean, integer) to authenticated;
