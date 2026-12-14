-- Permanent wardrobe unlocks are independent of the expiring surprise gifts.
create table student_internal.avatar_offers (
  id text primary key,
  slot text not null check (slot in ('animal','outfit','hat','extra')),
  days int not null check (days > 1),
  price int not null check (price > 0)
);
insert into student_internal.avatar_offers(id,slot,days,price) values
  ('bear','animal',3,15),
  ('astro','animal',5,30),
  ('princess','animal',7,45),
  ('moonfox','animal',10,65),
  ('dragon','animal',14,100),
  ('prism','extra',2,8),
  ('stardust','extra',4,18),
  ('aurora','extra',12,80),
  ('comet','hat',5,25),
  ('phoenix','hat',9,55),
  ('rose','outfit',6,35),
  ('solar','outfit',8,50);

create table student_internal.avatar_unlocks (
  student_id uuid references public.profiles(id) on delete cascade,
  item text references student_internal.avatar_offers(id),
  primary key (student_id,item)
);
revoke all on student_internal.avatar_offers, student_internal.avatar_unlocks from public,anon,authenticated;

create function public.my_avatar_shop() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  viewer uuid := public.require_sat_practice_student();
  earned bigint := (public.my_practice_progress()->>'aura')::bigint;
begin
  return jsonb_build_object(
    'balance', greatest(0, earned - coalesce((select spent from student_internal.aura_spending where student_id = viewer), 0)),
    'owned', array(select item from student_internal.avatar_unlocks where student_id = viewer),
    'offers', (select jsonb_object_agg(id, jsonb_build_object('days',days,'price',price)) from student_internal.avatar_offers)
  );
end;
$$;

create function public.buy_avatar_item(p_item text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  viewer uuid := public.require_sat_practice_student();
  offer student_internal.avatar_offers;
  paid bigint;
begin
  select * into strict offer from student_internal.avatar_offers where id = p_item;
  -- Take the same wallet lock as the café before checking ownership or balance.
  insert into student_internal.aura_spending(student_id) values (viewer) on conflict do nothing;
  select spent into strict paid from student_internal.aura_spending where student_id = viewer for update;
  if exists (select from student_internal.avatar_unlocks where student_id = viewer and item = p_item) then
    return public.my_avatar_shop();
  end if;

  -- Only a visible visit can advance the streak. Never use a personal best
  -- or yesterday's cached count to authorize a purchase.
  perform 1 from public.student_streaks where student_id = viewer
    and visited_on = (statement_timestamp() at time zone 'America/Bogota')::date
    and current_days >= offer.days for update;
  if not found then raise exception 'short_streak'; end if;
  if (public.my_practice_progress()->>'aura')::bigint - paid < offer.price then
    raise exception 'low_aura';
  end if;
  insert into student_internal.avatar_unlocks(student_id,item) values (viewer,p_item);
  update student_internal.aura_spending set spent = spent + offer.price where student_id = viewer;
  return public.my_avatar_shop();
end;
$$;
revoke all on function public.my_avatar_shop(), public.buy_avatar_item(text) from public,anon;
grant execute on function public.my_avatar_shop(), public.buy_avatar_item(text) to authenticated;

-- Validate both direct wardrobe writes and the security-definer save_student_style RPC.
create function student_internal.check_avatar_items() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if exists (
    select from (values
      ('animal',new.animal,new.animal in ('jaguar','cat','dog','armadillo','vulture','rabbit','chicken','pig','capybara','monkey')),
      ('outfit',new.outfit,new.outfit in ('none','colombia','ruana','coffee','fiesta','santa','snow','elf','hoodie','overalls')),
      ('hat',new.hat,new.hat in ('none','vueltiao','aguadeno','flower','cap','santa','elf','beanie','bow')),
      ('extra',new.extra,new.extra in ('none','shades','glasses','hearts','flag','headphones','stars','scarf','bowtie','bag'))
    ) as chosen(slot,id,free)
    where not chosen.free and not exists (
      select from student_internal.avatar_unlocks u join student_internal.avatar_offers o on o.id = u.item
      where u.student_id = new.student_id and u.item = chosen.id and o.slot = chosen.slot
    )
  ) then raise exception 'Avatar item unavailable' using errcode = '23514'; end if;
  return new;
end;
$$;
revoke all on function student_internal.check_avatar_items() from public,anon,authenticated;
create trigger check_avatar_items before insert or update on public.student_avatars
  for each row execute function student_internal.check_avatar_items();
alter table public.student_avatars
  drop constraint student_avatars_animal_check,
  drop constraint student_avatars_outfit_check,
  drop constraint student_avatars_hat_check,
  drop constraint student_avatars_extra_check;
