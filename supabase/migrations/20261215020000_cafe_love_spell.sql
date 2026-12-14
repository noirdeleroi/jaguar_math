alter table student_internal.cafe_spells
  drop constraint cafe_spells_spell_check,
  add constraint cafe_spells_spell_check check (spell in ('cloud', 'sun', 'bubbles', 'ghost', 'love'));

-- Keep the price check and debit inside the existing serialized purchase.
create or replace function public.use_cafe_spell(p_class_id uuid, p_seat text, p_spell text, p_effect uuid default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  viewer uuid := public.require_sat_practice_student();
  recipient uuid;
  price int := case p_spell when 'clear' then 2 when 'love' then 30 else 10 end;
  paid bigint;
  earned bigint;
  stamp timestamptz;
begin
  if p_spell is null or p_spell not in ('cloud','sun','bubbles','ghost','love','clear') then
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
