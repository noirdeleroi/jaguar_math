-- Contains unrevealed rounds. Only authenticated server actions may expose a player's view.
create table public.math_battles (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  level smallint not null check (level between 1 and 5),
  rival smallint not null check (rival between 0 and 2),
  revision integer not null default 0,
  game jsonb not null check (jsonb_array_length(game->'rounds') = 5),
  created_at timestamptz not null default now(),
  finished_at timestamptz
);

alter table public.math_battles enable row level security;
revoke all on public.math_battles from public, anon, authenticated;
grant select, insert, update, delete on public.math_battles to service_role;
create unique index math_battles_one_active on public.math_battles (student_id) where finished_at is null;
create index math_battles_history on public.math_battles (student_id, finished_at desc);
