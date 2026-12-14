-- The best streak is a personal record, never an entitlement to reclaim lost items.
-- Prize IDs identify pairs, independent of their unlock dates.
alter table public.student_streaks
  add column waiting int[] not null default '{}',
  add column worn int[] not null default '{}';

-- Honour existing unclaimed gifts once, using the old schedule.
update public.student_streaks s set waiting = array(
  select d from unnest(array[2,5,7,14,21,30] || array(select generate_series(40,s.best_days,10))) d
  where d <= s.best_days and not (s.gifts ? d::text)
);

create function student_internal.prize_pool(days int) returns int[]
language sql immutable set search_path = '' as $$
  select array[2,101,102,5,103,7,104,105,106,14,21,30]
    || array(select generate_series(40,days,10))
$$;

-- Apply the same virtual expiry to absent classmates as to the returning
-- student. Only the visit RPC persists the result and advances visited_on.
create function student_internal.after_absence(s public.student_streaks, today date)
returns public.student_streaks language plpgsql immutable strict set search_path = '' as $$
declare
  missing int := today - s.visited_on - 1;
  prize int;
begin
  if missing <= 0 then return s; end if;
  for prize in
    select id from unnest(student_internal.prize_pool(s.best_days)) with ordinality p(id, pos)
    where s.gifts ? id::text or id = any(s.waiting)
    order by (s.gifts ? id::text) desc, pos desc limit missing
  loop
    s.gifts := s.gifts - prize::text;
    s.waiting := array_remove(s.waiting, prize);
    s.worn := array_remove(s.worn, prize);
    if s.equipped = prize then s.equipped := null; end if;
  end loop;
  return s;
end;
$$;

create function student_internal.valid_style(gifts jsonb, worn int[]) returns boolean
language sql immutable set search_path = '' as $$
  select worn is not null and cardinality(worn) <= 4
    and cardinality(worn) = (select count(distinct id) from unnest(worn) id)
    and not exists (select from unnest(worn) id
      where id not in (103,104,105,106) or not (gifts ? id::text))
$$;
revoke all on function student_internal.prize_pool(int),
  student_internal.after_absence(public.student_streaks,date),
  student_internal.valid_style(jsonb,int[]) from public,anon,authenticated;

create or replace function public.student_streak(
  p_action text default 'visit', p_day int default null, p_choice int default null
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  student uuid := public.require_sat_practice_student();
  today date := (statement_timestamp() at time zone 'America/Bogota')::date;
  progress public.student_streaks;
  first_visit boolean;
  prize int;
  lost int := 0;
begin
  insert into public.student_streaks (student_id, visited_on) values (student, today)
  on conflict (student_id) do nothing;
  first_visit := found;
  select * into strict progress from public.student_streaks where student_id = student for update;

  if progress.visited_on < today then
    first_visit := true;
    lost := least(today - progress.visited_on - 1,
      (select count(*) from jsonb_object_keys(progress.gifts)));
    progress := student_internal.after_absence(progress, today);
    progress.current_days := case when progress.visited_on = today - 1 then progress.current_days + 1 else 1 end;
    progress.best_days := greatest(progress.best_days, progress.current_days);
    progress.visited_on := today;
    -- Each milestone offers the first missing pair, so returning students
    -- can recover even a high-tier loss without beating their personal best.
    if progress.current_days in (2,3,4,5,6,7,9,11,13,14,21,30)
      or (progress.current_days > 30 and progress.current_days % 10 = 0) then
      select id into prize
      from unnest(student_internal.prize_pool(progress.best_days)) with ordinality p(id,pos)
      where not (progress.gifts ? id::text) and not (id = any(progress.waiting))
      order by pos limit 1;
      if prize is not null then progress.waiting := array_append(progress.waiting, prize); end if;
    end if;
  end if;

  if p_action = 'claim' then
    if p_day is null or p_choice is null or p_choice not in (0,1) then raise exception 'Invalid choice'; end if;
    if p_day = any(progress.waiting) then
      progress.waiting := array_remove(progress.waiting, p_day);
      progress.gifts := progress.gifts || jsonb_build_object(p_day::text, p_choice);
      if p_day not between 101 and 106 then progress.equipped := p_day; end if;
    elsif not (progress.gifts ? p_day::text) then raise exception 'Gift unavailable';
    end if;
  elsif p_action = 'equip' then
    if p_day is not null and (p_day between 101 and 106 or not (progress.gifts ? p_day::text)) then
      raise exception 'Gift unavailable';
    end if;
    progress.equipped := p_day;
  elsif p_action = 'wear' then
    if p_day is null or p_day not between 103 and 106 or not (progress.gifts ? p_day::text)
       or p_choice is null or p_choice not in (0,1) then raise exception 'Gift unavailable'; end if;
    progress.worn := array_remove(progress.worn, p_day);
    if p_choice = 1 then progress.worn := array_append(progress.worn, p_day); end if;
  elsif p_action is distinct from 'visit' then
    raise exception 'Invalid streak action';
  end if;

  if first_visit or p_action <> 'visit' then
    update public.student_streaks set
      visited_on = progress.visited_on, current_days = progress.current_days,
      best_days = progress.best_days, gifts = progress.gifts, equipped = progress.equipped,
      waiting = progress.waiting, worn = progress.worn
    where student_id = student;
  end if;
  return to_jsonb(progress) || jsonb_build_object('first_visit',first_visit,'lost',lost);
end;
$$;

-- Save the basic wardrobe and earned layers together. Ownership can change
-- while the editor is open, so check again under the same lock as a visit.
create function public.save_student_style(p_avatar jsonb, p_worn int[]) returns void
language plpgsql security definer set search_path = '' as $$
declare
  student uuid := public.require_sat_practice_student();
  progress public.student_streaks;
begin
  select * into strict progress from public.student_streaks where student_id = student for update;
  progress := student_internal.after_absence(progress, (statement_timestamp() at time zone 'America/Bogota')::date);
  if not student_internal.valid_style(progress.gifts, p_worn) then raise exception 'Gift unavailable'; end if;
  insert into public.student_avatars(student_id,animal,outfit,hat,extra)
  values(student,p_avatar->>'animal',p_avatar->>'outfit',p_avatar->>'hat',p_avatar->>'extra')
  on conflict (student_id) do update set animal=excluded.animal, outfit=excluded.outfit,
    hat=excluded.hat, extra=excluded.extra;
  update public.student_streaks set worn=p_worn where student_id=student;
end;
$$;
revoke all on function public.save_student_style(jsonb,int[]) from public,anon;
grant execute on function public.save_student_style(jsonb,int[]) to authenticated;

create or replace function public.my_class_cafe(p_class_id uuid default null) returns jsonb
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
  where m.class_id = room_id;
  return jsonb_build_object('rooms', coalesce(rooms, '[]'::jsonb), 'room', room_id, 'seats', coalesce(seats, '[]'::jsonb));
end;
$$;
revoke all on function public.my_class_cafe(uuid) from public, anon;
grant execute on function public.my_class_cafe(uuid) to authenticated;
