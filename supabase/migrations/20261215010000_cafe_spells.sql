-- Lifetime Aura and badges still come from verified solves. Only the private
-- spending counter changes at checkout. It survives class and spell removal.
create table student_internal.aura_spending (
  student_id uuid primary key references public.profiles(id) on delete cascade,
  spent bigint not null default 0 check (spent >= 0)
);

-- One slot per class seat. No caster identity or history needs to be stored.
create table student_internal.cafe_spells (
  class_id uuid not null,
  student_id uuid not null,
  effect_id uuid not null default gen_random_uuid(),
  spell text not null check (spell in ('cloud', 'sun', 'bubbles', 'ghost')),
  ends_at timestamptz not null,
  cleared boolean not null default false,
  primary key (class_id, student_id),
  foreign key (class_id, student_id) references public.class_members(class_id, student_id) on delete cascade
);
revoke all on student_internal.aura_spending, student_internal.cafe_spells from public, anon, authenticated;

-- Reuse the authorized roster and its opaque seat identifiers.
create function public.my_cafe_shop(p_class_id uuid default null) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  viewer uuid := public.require_sat_practice_student();
  cafe jsonb := public.my_class_cafe(p_class_id);
  room_id uuid := (cafe->>'room')::uuid;
  earned bigint := (public.my_practice_progress()->>'aura')::bigint;
  paid bigint;
  effects jsonb;
  stamp timestamptz := statement_timestamp();
begin
  select spent into paid from student_internal.aura_spending where student_id = viewer;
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

-- Neither the cost, the clock nor the actor comes from the client.
create function public.use_cafe_spell(p_class_id uuid, p_seat text, p_spell text, p_effect uuid default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  viewer uuid := public.require_sat_practice_student();
  recipient uuid;
  price int := case when p_spell = 'clear' then 2 else 10 end;
  paid bigint;
  earned bigint;
  stamp timestamptz;
begin
  if p_spell is null or p_spell not in ('cloud','sun','bubbles','ghost','clear') then
    raise exception 'invalid_spell' using errcode = '22023';
  end if;
  perform 1 from public.class_members m where m.class_id = p_class_id and m.student_id = viewer for key share;
  if not found then raise exception 'unavailable' using errcode = '42501'; end if;
  select m.student_id into recipient
    from public.class_members m join public.profiles p on p.id = m.student_id and p.role = 'student'
    where m.class_id = p_class_id and md5(p_class_id::text || m.student_id::text) = p_seat
    for key share of m;
  if recipient is null or (recipient = viewer) <> (p_spell = 'clear') then
    raise exception 'unavailable' using errcode = '42501';
  end if;

  -- Serialize purchases across tabs and classrooms.
  insert into student_internal.aura_spending(student_id) values (viewer) on conflict do nothing;
  select spent into strict paid from student_internal.aura_spending where student_id = viewer for update;
  earned := (public.my_practice_progress()->>'aura')::bigint;
  if earned - paid < price then raise exception 'low_aura'; end if;
  stamp := clock_timestamp();
  if p_spell = 'clear' then
    -- A stale confirmation can never clear a newer spell.
    update student_internal.cafe_spells set cleared = true
      where class_id = p_class_id and student_id = viewer and effect_id = p_effect
        and not cleared and ends_at > stamp;
    if not found then raise exception 'no_spell'; end if;
  else
    -- Concurrent casters compete for one slot. Only the winner pays.
    insert into student_internal.cafe_spells as slot (class_id, student_id, spell, ends_at)
    values (p_class_id, recipient, p_spell, stamp + interval '168 hours')
    on conflict (class_id, student_id) do update
      set spell = excluded.spell, effect_id = excluded.effect_id, ends_at = excluded.ends_at, cleared = false
      where slot.ends_at + interval '24 hours' <= stamp;
    if not found then raise exception 'protected'; end if;
  end if;
  update student_internal.aura_spending set spent = spent + price where student_id = viewer;
  return public.my_cafe_shop(p_class_id);
end;
$$;
revoke all on function public.my_cafe_shop(uuid), public.use_cafe_spell(uuid,text,text,uuid) from public, anon;
grant execute on function public.my_cafe_shop(uuid), public.use_cafe_spell(uuid,text,text,uuid) to authenticated;
