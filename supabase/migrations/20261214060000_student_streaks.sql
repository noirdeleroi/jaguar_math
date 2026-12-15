-- Reserve the crown sprite for a future award. Preserve every other selection.
update public.student_avatars set hat = 'none' where hat = 'crown';
alter table public.student_avatars drop constraint student_avatars_hat_check,
  add constraint student_avatars_hat_check check (
    hat in ('none','vueltiao','aguadeno','flower','cap','santa','elf','beanie','bow')
  );

create table public.student_streaks (
  student_id uuid primary key references public.profiles on delete cascade,
  visited_on date not null,
  current_days int not null default 1 check (current_days > 0),
  best_days int not null default 1 check (best_days >= current_days),
  -- One permanent choice per milestone. The selected gift can be changed independently.
  gifts jsonb not null default '{}',
  equipped int check (equipped is null or gifts ? equipped::text)
);
alter table public.student_streaks enable row level security;
revoke all on public.student_streaks from public, anon, authenticated;

-- No client-supplied dates, scores or student identifiers. Lock one student's row
-- so simultaneous visits and competing gift choices are serialized.
create function public.student_streak(
  p_action text default 'visit', p_day int default null, p_choice int default null
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  student uuid := auth.uid();
  today date := (statement_timestamp() at time zone 'America/Bogota')::date;
  progress public.student_streaks%rowtype;
  first_visit boolean;
begin
  if not exists (
    select 1 from public.profiles where id = student and role = 'student' and not must_change_password
  ) then
    raise exception 'Student access required';
  end if;

  insert into public.student_streaks (student_id, visited_on) values (student, today)
  on conflict (student_id) do nothing;
  first_visit := found;
  select * into strict progress from public.student_streaks where student_id = student for update;

  if progress.visited_on < today then
    first_visit := true;
    progress.current_days := case when progress.visited_on = today - 1 then progress.current_days + 1 else 1 end;
    progress.best_days := greatest(progress.best_days, progress.current_days);
    progress.visited_on := today;
  end if;

  if p_action = 'claim' then
    if p_day is null or p_day > progress.best_days or
       not (p_day in (2,5,7,14,21,30) or (p_day > 30 and p_day % 10 = 0)) or
       p_choice is null or p_choice not in (0,1) then
      raise exception 'Gift not available';
    end if;
    -- A retry or a second tab gets the original choice back.
    if not (progress.gifts ? p_day::text) then
      progress.gifts := progress.gifts || jsonb_build_object(p_day::text, p_choice);
      progress.equipped := p_day;
    end if;
  elsif p_action = 'equip' then
    if p_day is not null and not (progress.gifts ? p_day::text) then
      raise exception 'Choose this gift first';
    end if;
    progress.equipped := p_day;
  elsif p_action is distinct from 'visit' then
    raise exception 'Invalid streak action';
  end if;

  if first_visit or p_action <> 'visit' then
    update public.student_streaks set
      visited_on = progress.visited_on, current_days = progress.current_days,
      best_days = progress.best_days, gifts = progress.gifts, equipped = progress.equipped
    where student_id = student;
  end if;
  return to_jsonb(progress) || jsonb_build_object('first_visit', first_visit);
end;
$$;

revoke all on function public.student_streak(text, int, int) from public, anon;
grant execute on function public.student_streak(text, int, int) to authenticated;
