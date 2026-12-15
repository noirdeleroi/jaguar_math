-- The server projects the shared state into two private views. Never grant clients
-- access to question keys, player IDs, or the other player's submitted answers.
create table public.math_duels (
  id uuid primary key default gen_random_uuid(),
  host uuid not null references public.profiles on delete cascade,
  guest uuid not null references public.profiles on delete cascade,
  revision integer not null default 0,
  state jsonb not null,
  updated_at timestamptz not null default now(),
  check (host <> guest)
);
create table public.math_duel_players (
  student_id uuid primary key references public.profiles on delete cascade,
  ticket uuid unique not null default gen_random_uuid(),
  seen_at timestamptz,
  invited_at timestamptz,
  room uuid references public.math_duels on delete set null
);
create index math_duel_players_room on public.math_duel_players(room);
create table public.math_duel_results (
  id uuid primary key,
  host uuid not null references public.profiles on delete cascade,
  guest uuid not null references public.profiles on delete cascade,
  finished_at timestamptz not null default now(),
  state jsonb not null
);
create index math_duel_results_host on public.math_duel_results(host, finished_at desc);
create index math_duel_results_guest on public.math_duel_results(guest, finished_at desc);

alter table public.math_duels enable row level security;
alter table public.math_duel_players enable row level security;
alter table public.math_duel_results enable row level security;
revoke all on public.math_duels, public.math_duel_players, public.math_duel_results from public, anon, authenticated;
grant select on public.math_duel_results, public.math_duel_players, public.math_duels to service_role;

create function student_internal.duel_eligible(s uuid) returns boolean
language sql stable security invoker set search_path = '' as $$
  select exists (select from public.profiles where id = s and role = 'student' and not must_change_password)
    and not exists (
      select from public.attempts a join public.assignments t on t.id = a.assignment_id
      where a.student_id = s and a.status = 'in_progress' and t.exam_mode and t.status = 'published'
        and (a.expires_at is null or a.expires_at > now())
    );
$$;

create function student_internal.duel_look(s uuid, classroom uuid) returns jsonb
language sql stable security invoker set search_path = '' as $$
  select jsonb_build_object(
    'name', coalesce(nullif(btrim(m.nickname), ''), nullif(split_part(btrim(p.full_name),' ',1),''),'Student'),
    'avatar', jsonb_build_object('animal', a.animal, 'outfit', a.outfit, 'hat', a.hat, 'extra', a.extra),
    'inventory', jsonb_build_object('gifts',coalesce(st.gifts,'{}'::jsonb),'equipped',st.equipped,'worn',coalesce(st.worn,'{}'::int[]))
  )
  from public.class_members m join public.profiles p on p.id = m.student_id
  left join public.student_avatars a on a.student_id = p.id
  left join public.student_streaks st on st.student_id = p.id
  where m.student_id = s and m.class_id = classroom;
$$;

-- Heartbeats, invitation creation and roster checks happen in one database trip.
create function public.math_duel_sync(p_student uuid, p_op text, p_peer uuid default null, p_initial jsonb default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  t timestamptz := clock_timestamp();
  me public.math_duel_players;
  other public.math_duel_players;
  d public.math_duels;
  classroom uuid;
  peer_id uuid;
  roster jsonb;
  actors jsonb;
  prev_seen timestamptz;
begin
  if not student_internal.duel_eligible(p_student) then
    return jsonb_build_object('error','Finish your exam or sign in as a student to play.');
  end if;
  if p_op = 'invite' then
    select student_id into peer_id from public.math_duel_players where ticket = p_peer and student_id <> p_student;
    -- A student can have exactly one room, even with simultaneous cross-invitations.
    perform 1 from public.math_duel_players where student_id in (p_student, peer_id) order by student_id for update;
  end if;
  if p_op = 'join' then
    insert into public.math_duel_players(student_id) values (p_student) on conflict do nothing;
  end if;
  select * into me from public.math_duel_players where student_id = p_student for update;
  if me.student_id is null then return '{"online":false}'::jsonb; end if;
  prev_seen := me.seen_at;
  if me.room is null and p_op = 'off' then
    update public.math_duel_players set seen_at = null, ticket = gen_random_uuid() where student_id = p_student;
    return '{"online":false}'::jsonb;
  end if;
  if p_op <> 'join' and me.room is null and me.seen_at is null then return '{"online":false}'::jsonb; end if;
  if me.room is null and p_op = 'peek' then return '{"online":false}'::jsonb; end if;
  if me.seen_at is null or me.seen_at < t - interval '2 seconds' then
    update public.math_duel_players set seen_at = t where student_id = p_student;
  end if;
  if p_op = 'invite' and me.room is null then
    select * into other from public.math_duel_players where student_id = peer_id and ticket = p_peer;
    select a.class_id into classroom from public.class_members a join public.class_members b using(class_id)
      where a.student_id = p_student and b.student_id = peer_id order by a.class_id limit 1;
    if classroom is null or other.student_id is null or other.room is not null or other.seen_at is null
       or other.seen_at < t - interval '15 seconds' or not student_internal.duel_eligible(peer_id) then
      return jsonb_build_object('error','That classmate is no longer available.');
    end if;
    if me.invited_at > t - interval '12 seconds' then
      return jsonb_build_object('error','Wait a few seconds before inviting again.');
    end if;
    actors := jsonb_build_array(student_internal.duel_look(p_student,classroom), student_internal.duel_look(peer_id,classroom));
    select jsonb_build_array(
      actors->0 || jsonb_build_object('crowned', coalesce(bool_or(sc.crowned) filter (where sc.student_id = p_student),false)),
      actors->1 || jsonb_build_object('crowned', coalesce(bool_or(sc.crowned) filter (where sc.student_id = peer_id),false))
    ) into actors from public.class_solve_standings(p_student,classroom,false) sc;
    delete from public.math_duels where updated_at < t - interval '1 day'
      and (host = p_student or guest = p_student);
    insert into public.math_duels(host,guest,state) values (p_student,peer_id,p_initial || jsonb_build_object('players',actors))
      returning id into me.room;
    update public.math_duel_players set room = me.room,
      invited_at = case when student_id = p_student then t else invited_at end
      where student_id in (p_student,peer_id);
  end if;
  if me.room is not null then
    select * into d from public.math_duels where id = me.room and p_student in (host,guest);
    if d.id is null then raise exception 'Invalid duel'; end if;
    peer_id := case when d.host = p_student then d.guest else d.host end;
    select * into other from public.math_duel_players where student_id = peer_id;
    if d.state->>'stage' = 'closed' or d.updated_at < t - interval '2 hours'
       or not student_internal.duel_eligible(peer_id)
       or not exists (select from public.class_members a join public.class_members b using(class_id)
                      where a.student_id = p_student and b.student_id = peer_id) then
      update public.math_duel_players set room = null, seen_at = null where student_id = p_student;
      return jsonb_build_object('online',false,'notice',coalesce(d.state->>'notice','Duel closed.'));
    end if;
    return jsonb_build_object('id',d.id,'revision',d.revision,'state',d.state,
      'side',case when d.host = p_student then 0 else 1 end,
      'otherSeen',floor(extract(epoch from other.seen_at)*1000),
      'previousSeen',floor(extract(epoch from prev_seen)*1000),
      'now',floor(extract(epoch from t)*1000));
  end if;
  select coalesce(jsonb_agg(jsonb_build_object('ticket',r.ticket,'className',r.name,
    'player',student_internal.duel_look(r.student_id,r.class_id)) order by r.name, r.ticket),'[]'::jsonb)
  into roster from (
    select distinct on (b.student_id) b.student_id, b.class_id, c.name, p.ticket
    from public.class_members a join public.class_members b using(class_id)
      join public.classes c on c.id = a.class_id
      join public.math_duel_players p on p.student_id = b.student_id
    where a.student_id = p_student and b.student_id <> p_student and p.room is null
      and p.seen_at >= t - interval '15 seconds' and student_internal.duel_eligible(b.student_id)
    order by b.student_id, b.class_id
  ) r;
  return jsonb_build_object('online',true,'roster',roster);
end;
$$;

-- One compare-and-set per change. Completing a match and recording it are atomic.
create function public.math_duel_commit(p_student uuid, p_id uuid, p_revision integer, p_state jsonb)
returns boolean language plpgsql security definer set search_path = '' as $$
declare d public.math_duels;
begin
  update public.math_duels set revision = revision + 1, state = p_state, updated_at = now()
    where id = p_id and revision = p_revision and p_student in (host,guest)
      and state->>'stage' <> 'closed' returning * into d;
  if not found then return false; end if;
  if p_state->>'stage' = 'finished' then
    insert into public.math_duel_results(id,host,guest,state)
      values ((p_state->>'token')::uuid,d.host,d.guest,p_state) on conflict do nothing;
  end if;
  return true;
end;
$$;
revoke all on function student_internal.duel_eligible(uuid), student_internal.duel_look(uuid,uuid),
  public.math_duel_sync(uuid,text,uuid,jsonb), public.math_duel_commit(uuid,uuid,integer,jsonb)
  from public,anon,authenticated;
grant execute on function public.math_duel_sync(uuid,text,uuid,jsonb), public.math_duel_commit(uuid,uuid,integer,jsonb) to service_role;
