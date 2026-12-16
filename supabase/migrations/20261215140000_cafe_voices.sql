-- Keep the teacher's two short clips out of the public asset directory.
-- Provision them with scripts/load-cafe-voices.mjs using the service role.
create table public.cafe_voice_clips (
  voice text primary key check (voice in ('omg', 'chopchop')),
  mp3 bytea not null check (octet_length(mp3) between 1 and 65536)
);
alter table public.cafe_voice_clips enable row level security;
revoke all on public.cafe_voice_clips from public, anon, authenticated;
grant select, insert, update on public.cafe_voice_clips to service_role;

-- One receipt per purchase. Lost responses can be retried without a second debit.
create table student_internal.cafe_voice_receipts (
  student_id uuid references public.profiles(id) on delete cascade,
  request_id uuid,
  voice text not null references public.cafe_voice_clips(voice),
  primary key (student_id, request_id)
);
revoke all on student_internal.cafe_voice_receipts from public, anon, authenticated;

create function public.play_cafe_voice(p_class_id uuid, p_voice text, p_request uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  viewer uuid := auth.uid();
  teacher boolean := public.is_teacher();
  clip bytea;
  balance bigint;
  previous text;
  price constant int := 5;
begin
  if teacher then
    perform 1 from public.classes where id = p_class_id and teacher_id = viewer for share;
  else
    perform public.require_sat_practice_student();
    perform 1 from public.class_members where class_id = p_class_id and student_id = viewer for key share;
  end if;
  if not found then raise exception 'unavailable' using errcode = '42501'; end if;
  if p_request is null or p_voice is null or p_voice not in ('omg', 'chopchop') then
    raise exception 'invalid_voice' using errcode = '22023';
  end if;
  select mp3 into clip from public.cafe_voice_clips where voice = p_voice;
  if not found then raise exception 'voice_offline'; end if;

  if not teacher then
    -- Share the same wallet lock as spells and avatar purchases.
    insert into student_internal.aura_spending(student_id) values (viewer) on conflict do nothing;
    select spent into strict balance from student_internal.aura_spending where student_id = viewer for update;
    balance := (public.my_practice_progress()->>'aura')::bigint - balance;
    select voice into previous from student_internal.cafe_voice_receipts
      where student_id = viewer and request_id = p_request;
    if not found then
      if balance < price then raise exception 'low_aura'; end if;
      insert into student_internal.cafe_voice_receipts(student_id, request_id, voice)
        values (viewer, p_request, p_voice);
      update student_internal.aura_spending set spent = spent + price where student_id = viewer;
      balance := balance - price;
    elsif previous <> p_voice then
      raise exception 'invalid_request' using errcode = '22023';
    end if;
  end if;
  return jsonb_build_object('mp3', encode(clip, 'base64'), 'balance', greatest(0, balance));
end;
$$;
revoke all on function public.play_cafe_voice(uuid,text,uuid) from public, anon;
grant execute on function public.play_cafe_voice(uuid,text,uuid) to authenticated;
