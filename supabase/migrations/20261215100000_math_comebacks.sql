-- Private retry progress. Original answers, scores and grades stay in their own records.
create table public.math_comebacks (
  student_id uuid not null references public.profiles(id) on delete cascade,
  match_id uuid not null,
  round_index smallint not null check (round_index between 0 and 4),
  attempts integer not null check (attempts > 0),
  solved_at timestamptz,
  primary key (student_id, match_id, round_index)
);
alter table public.math_comebacks enable row level security;
revoke all on public.math_comebacks from public, anon, authenticated;
grant select, insert, update on public.math_comebacks to service_role;

-- Compute personal milestones from completed games, including games before this release.
create function public.math_battle_records(p_student uuid)
returns jsonb language sql stable security invoker set search_path = '' as $$
  with scores as (
    select false as duel, (
      select count(*) from jsonb_array_elements(b.game->'rounds') r
      where r->'response'->>'correct' = 'true' and r->'response'->>'reason' = 'solve'
        and coalesce(r->>'hinted','false') = 'false'
    ) as clean
    from public.math_battles b where student_id = p_student and finished_at is not null
    union all
    select true, (
      select count(*) from jsonb_array_elements(d.state->'rounds') r
      where (r->'answers'->(case when d.host = p_student then 0 else 1 end))->>'correct' = 'true'
    )
    from public.math_duel_results d where d.host = p_student or d.guest = p_student
  )
  select jsonb_build_object(
    'matches',count(*),'duels',count(*) filter (where duel),'best',coalesce(max(clean),0),
    'solved',(select count(*) from public.math_comebacks where student_id = p_student and solved_at is not null)
  ) from scores;
$$;
revoke all on function public.math_battle_records(uuid) from public, anon, authenticated;
grant execute on function public.math_battle_records(uuid) to service_role;
