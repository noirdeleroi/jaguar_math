-- One current session per class. Opening the next lobby replaces the old review.
create table public.class_battles (
  class_id uuid primary key references public.classes on delete cascade,
  teacher_id uuid not null references public.profiles on delete cascade,
  revision bigint not null default 1,
  state jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.class_battles enable row level security;
revoke all on public.class_battles from public, anon, authenticated;
grant select on public.class_battles to service_role;

-- Only the application server receives the deck or submits graded answer patches.
-- Joins and submissions lock just their class and merge into the latest roster.
create function public.class_battle_sync(
  p_actor uuid, p_class uuid, p_op text, p_token uuid default null,
  p_revision bigint default null, p_index integer default null, p_data jsonb default null
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  owner_id uuid;
  teacher boolean;
  room public.class_battles;
  s jsonb;
  k text := p_actor::text;
  stamp bigint;
  saved boolean := false;
begin
  select c.teacher_id into owner_id from public.classes c where c.id = p_class;
  teacher := owner_id = p_actor and exists (
    select from public.profiles where id = p_actor and role = 'teacher'
  );
  if owner_id is null or (not teacher and not (
    student_internal.duel_eligible(p_actor) and exists (
      select from public.class_members where student_id = p_actor and class_id = p_class
    )
  )) then raise exception 'Unavailable' using errcode = '42501'; end if;

  if p_op = 'open' and teacher then
    insert into public.class_battles as b (class_id, teacher_id, state)
      values (p_class, p_actor, p_data)
      on conflict (class_id) do update set state = excluded.state,
        teacher_id = p_actor, revision = b.revision + 1, updated_at = now()
      where b.teacher_id <> p_actor or b.updated_at < now() - interval '3 hours'
        or (b.state->>'stage' in ('finished','closed') and b.state->>'token' = p_token::text);
  end if;
  if p_op in ('sync','open') then
    select * into room from public.class_battles where class_id = p_class and teacher_id = owner_id;
  else
    select * into room from public.class_battles where class_id = p_class and teacher_id = owner_id for update;
  end if;
  stamp := floor(extract(epoch from clock_timestamp()) * 1000);
  s := room.state;
  if room.updated_at < now() - interval '3 hours' and s->>'stage' <> 'finished' then s := null; end if;

  if s->>'token' = p_token::text then
    if p_op = 'join' and not teacher and s->>'stage' = 'lobby' and not (s->'players' ? k) then
      s := jsonb_set(s, array['players',k], jsonb_build_object(
        'player',student_internal.duel_look(p_actor,p_class), 'level',s->'level',
        'teacherName',(select nullif(btrim(full_name),'') from public.profiles where id = p_actor),
        'position',room.revision, 'answers','{}'::jsonb));
    elsif p_op = 'leave' and not teacher and s->>'stage' = 'lobby' then
      s := s #- array['players',k];
    elsif p_op = 'answer' and not teacher and s->>'stage' = 'question'
      and (s->>'index')::int = p_index and s->'players' ? k
      and stamp >= (s->>'starts')::bigint
      and (s->>'deadline' is null or stamp < (s->>'deadline')::bigint)
      and s #> array['players',k,'answers',p_index::text] is null then
      s := jsonb_set(s,array['players',k,'answers',p_index::text],p_data);
    elsif room.revision = p_revision and ((teacher and p_op = 'save')
      or (p_op = 'reveal' and s->>'stage' = 'question')) then
      s := p_data;
      saved := true;
    end if;
    if s is distinct from room.state then
      update public.class_battles set state = s, revision = revision + 1, updated_at = now()
        where class_id = p_class returning * into room;
    end if;
  end if;
  return jsonb_build_object('state',s,'teacher',teacher,'revision',room.revision,'now',stamp,'saved',saved);
end;
$$;
revoke all on function public.class_battle_sync(uuid,uuid,text,uuid,bigint,integer,jsonb)
  from public,anon,authenticated;
grant execute on function public.class_battle_sync(uuid,uuid,text,uuid,bigint,integer,jsonb) to service_role;
