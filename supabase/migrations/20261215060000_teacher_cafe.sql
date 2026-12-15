-- Permanent teacher gifts are separate from expiring streak items. A request
-- ID makes a retry after a lost response safe, including for Aura credits.
create table student_internal.teacher_gifts (
  id uuid primary key,
  student_id uuid not null references public.profiles(id) on delete cascade,
  teacher_id uuid references public.profiles(id) on delete set null,
  class_id uuid references public.classes(id) on delete set null,
  aura integer not null default 0,
  prize text check (prize in ('ship', 'compass', 'axolotl', 'dragon')),
  created_at timestamptz not null default clock_timestamp(),
  check ((aura > 0 and prize is null) or (aura = 0 and prize is not null))
);
create index teacher_gifts_by_student on student_internal.teacher_gifts(student_id, created_at desc);
revoke all on student_internal.teacher_gifts from public, anon, authenticated;

-- All shops and purchases use this same lifetime Aura total. Gifts never
-- create answers or change solve counts, readiness, streaks or the crown.
create or replace function public.my_practice_progress() returns jsonb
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
      'aura', count(*) filter (where solved) + coalesce((
        select sum(g.aura) from student_internal.teacher_gifts g where g.student_id = student
      ), 0)
    ) from daily
  );
end;
$$;

-- A teacher viewing a specific owned class gets the same rankings as its
-- members without being enrolled or appearing as an extra student.
create or replace function public.class_solve_standings(viewer uuid, classroom uuid, include_week boolean)
returns table (class_id uuid, student_id uuid, today bigint, week_total bigint, crowned boolean)
language sql stable security invoker set search_path = '' as $$
  with bounds as (
    select date_trunc('day', statement_timestamp(), 'America/Bogota') as day_start,
           date_trunc(case when include_week then 'week' else 'day' end,
                      statement_timestamp(), 'America/Bogota') as period_start
  ), roster as materialized (
      select m.class_id, m.student_id, m.joined_at
      from (
        select mine.class_id from public.class_members mine
        where mine.student_id = viewer and (classroom is null or mine.class_id = classroom)
        union
        select c.id from public.classes c where c.id = classroom and c.teacher_id = viewer
      ) visible
      join public.class_members m on m.class_id = visible.class_id
      join public.profiles p on p.id = m.student_id and p.role = 'student'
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

create or replace function public.my_class_cafe(p_class_id uuid default null) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  teacher boolean := public.is_teacher();
  viewer uuid := case when teacher then auth.uid() else public.require_sat_practice_student() end;
  local_day date := (statement_timestamp() at time zone 'America/Bogota')::date;
  rooms jsonb;
  room_id uuid;
  seats jsonb;
begin
  if teacher then
    select jsonb_agg(jsonb_build_object('name', c.name, 'id', c.id) order by c.grade_level, c.name, c.id)
      into rooms from public.classes c where c.teacher_id = viewer;
  else
    select jsonb_agg(jsonb_build_object('name', c.name, 'id', c.id)
                    order by (c.grade_level = p.grade_level) desc, c.name, c.id)
      into rooms
      from public.class_members m join public.classes c on c.id = m.class_id
      join public.profiles p on p.id = m.student_id
      where m.student_id = viewer;
  end if;
  room_id := coalesce(p_class_id, (rooms->0->>'id')::uuid);
  if room_id is not null and not coalesce(rooms @> jsonb_build_array(jsonb_build_object('id', room_id)), false)
    then raise exception 'Class unavailable' using errcode = '42501'; end if;

  select jsonb_agg(jsonb_build_object(
    'seat', md5(room_id::text || m.student_id::text),
    'prizes', coalesce(awards.prizes, '[]'::jsonb),
    'name', coalesce(case when teacher then nullif(btrim(p.full_name), '') end, nullif(btrim(m.nickname), ''), nullif(split_part(btrim(p.full_name), ' ', 1), ''), 'Student'),
    'me', m.student_id = viewer,
    'online', m.student_id = viewer or coalesce(pr.seen_at > statement_timestamp() - interval '90 seconds', false),
    'avatar', jsonb_build_object('animal', a.animal, 'outfit', a.outfit, 'hat', a.hat, 'extra', a.extra),
    'streak', case when st.visited_on >= local_day - 1 then st.current_days else 0 end,
    'gifts', coalesce(st.gifts, '{}'::jsonb), 'equipped', st.equipped,
    'worn', coalesce(st.worn, '{}'::int[]),
    'today', sc.today, 'week', sc.week_total, 'crowned', sc.crowned
  ) order by m.student_id = viewer desc, lower(m.nickname), m.student_id)
  into seats
  from public.class_solve_standings(viewer, room_id, true) sc
  join public.class_members m using (class_id, student_id)
  join public.profiles p on p.id = m.student_id
  left join public.student_avatars a on a.student_id = m.student_id
  left join public.student_streaks raw_st on raw_st.student_id = m.student_id
  left join lateral student_internal.after_absence(raw_st, local_day) st on true
  left join public.student_presence pr on pr.student_id = m.student_id
  left join lateral (
    select jsonb_agg(jsonb_build_object('kind', t.prize, 'count', t.times) order by t.latest desc) as prizes
    from (
      select g.prize, count(*) as times, max(g.created_at) as latest
      from student_internal.teacher_gifts g
      where g.student_id = m.student_id and g.prize is not null group by g.prize
    ) t
  ) awards on true
  where m.class_id = room_id;
  return jsonb_build_object('rooms', coalesce(rooms, '[]'::jsonb), 'room', room_id, 'seats', coalesce(seats, '[]'::jsonb));
end;
$$;

create or replace function public.my_cafe_shop(p_class_id uuid default null) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  viewer uuid := auth.uid();
  cafe jsonb := public.my_class_cafe(p_class_id);
  room_id uuid := (cafe->>'room')::uuid;
  earned bigint := 0;
  paid bigint;
  effects jsonb;
  stamp timestamptz := statement_timestamp();
begin
  if not public.is_teacher() then
    earned := (public.my_practice_progress()->>'aura')::bigint;
    select spent into paid from student_internal.aura_spending where student_id = viewer;
  end if;
  select jsonb_object_agg(md5(room_id::text || e.student_id::text),
    jsonb_build_object('protectedUntil', e.ends_at + interval '24 hours') ||
    case when not e.cleared and e.ends_at > stamp then
      jsonb_build_object('active', jsonb_build_object('id', e.effect_id, 'kind', e.spell, 'endsAt', e.ends_at))
    else '{}'::jsonb end)
  into effects from student_internal.cafe_spells e
  where e.class_id = room_id and e.ends_at + interval '24 hours' > stamp;
  return cafe || jsonb_build_object(
    'balance', greatest(0, earned - coalesce(paid, 0)), 'earned', earned,
    'effects', coalesce(effects, '{}'::jsonb), 'asOf', stamp
  );
end;
$$;

alter table public.student_notifications
  drop constraint student_notifications_kind_check,
  add constraint student_notifications_kind_check check (kind in (
    'assessment_new', 'assessment_score_released', 'assessment_review_released',
    'assessment_pdf_released', 'star_gained', 'skull_gained', 'homework_status',
    'classwork_status', 'classwork_note', 'daily_crown', 'cafe_spell', 'streak_prize', 'teacher_gift'
  ));

-- Only a new effect generates an alert. The slot has no caster identity.
create or replace function student_internal.notify_spell() returns trigger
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
    format('%s sent you %s in %s. It fades on %s.',
      case when public.is_teacher() then 'Your teacher' else 'An anonymous classmate' end,
      label, left(c.name, 90), to_char(new.ends_at at time zone 'America/Bogota', 'Mon FMDD')),
    '/student/cafe?class=' || c.id || '&notice=' || new.effect_id,
    'cafe_spell', new.effect_id, 'spell:' || new.effect_id
  from public.classes c where c.id = new.class_id
  on conflict (event_key) do nothing;
  return null;
end;
$$;


create function public.teacher_cafe_action(
  p_class_id uuid, p_seat text, p_action text, p_request uuid,
  p_amount integer default null, p_effect uuid default null
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  teacher uuid := auth.uid();
  recipient uuid;
  classroom text;
  prize_name text := case p_action
    when 'ship' then 'Pi-rate Ship' when 'compass' then 'Golden Compass'
    when 'axolotl' then 'Orbit Axolotl' when 'dragon' then 'Ember Dragon' end;
begin
  if not public.is_teacher() then raise exception 'unavailable' using errcode = '42501'; end if;
  select m.student_id, c.name into recipient, classroom
  from public.classes c join public.class_members m on m.class_id = c.id
  join public.profiles p on p.id = m.student_id and p.role = 'student'
  where c.id = p_class_id and c.teacher_id = teacher
    and md5(c.id::text || m.student_id::text) = p_seat
  for share of c, m, p;
  if not found then raise exception 'unavailable' using errcode = '42501'; end if;

  if p_request is null or (p_action = 'aura' and coalesce(p_amount, 0) <= 0)
    or (p_action <> 'aura' and p_amount is not null) then
    raise exception 'invalid_gift' using errcode = '22023';
  end if;
  if p_action = 'aura' or prize_name is not null then
    insert into student_internal.teacher_gifts(id, student_id, teacher_id, class_id, aura, prize)
    values (p_request, recipient, teacher, p_class_id, coalesce(p_amount, 0), nullif(p_action, 'aura'))
    on conflict (id) do nothing;
    if found then
      insert into public.student_notifications
        (student_id, kind, title, body, href, source_type, source_id, event_key)
      values (recipient, 'teacher_gift', coalesce(prize_name, '+' || p_amount || ' Aura') || ' from your teacher!',
        format('Your %s teacher sent you %s. %s', left(classroom, 90),
          coalesce(prize_name, p_amount || ' Aura'),
          case when prize_name is null then 'Spend it in either shop!'
               else 'Find it on your café table!' end),
        '/student/cafe?class=' || p_class_id || '&notice=' || p_request,
        'teacher_gift', p_request, 'gift:' || p_request);
    end if;
  elsif p_action = 'clear' then
    update student_internal.cafe_spells set cleared = true
    where class_id = p_class_id and student_id = recipient and effect_id = p_effect
      and not cleared and ends_at > clock_timestamp();
    if not found then raise exception 'spell_changed'; end if;
  elsif p_action in ('cloud','sun','bubbles','ghost','love') then
    -- Teachers can override protection, but cannot overwrite an unseen cast.
    insert into student_internal.cafe_spells as slot (class_id, student_id, spell, ends_at)
    values (p_class_id, recipient, p_action, clock_timestamp() + interval '168 hours')
    on conflict (class_id, student_id) do update
      set spell = excluded.spell, effect_id = excluded.effect_id, ends_at = excluded.ends_at, cleared = false
      where slot.cleared or slot.ends_at <= clock_timestamp() or slot.effect_id = p_effect;
    if not found then raise exception 'spell_changed'; end if;
  else
    raise exception 'invalid_gift' using errcode = '22023';
  end if;
  return public.my_cafe_shop(p_class_id);
end;
$$;
revoke all on function public.teacher_cafe_action(uuid,text,text,uuid,integer,uuid) from public, anon;
grant execute on function public.teacher_cafe_action(uuid,text,text,uuid,integer,uuid) to authenticated;
