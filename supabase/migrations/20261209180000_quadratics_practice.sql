-- Collections group published items without changing their SAT skill or duplicating them in mixed runs.
alter table public.sat_bank_items add column practice_collections text[] not null default '{}';

update public.sat_bank_items set practice_collections = array['Quadratics']
where item_code in (
  'JMSAT-20261207-017', -- factoring
  'JMSAT-20261207-019', -- solving
  'JMSAT-20261207-021', -- line and parabola intersections
  'JMSAT-20261207-022', -- evaluating a quadratic
  'JMSAT-20261207-024'  -- symmetry
);

create function public.sat_practice_topic_options()
returns table (domain text, skill text, available integer, is_collection boolean)
language plpgsql stable security definer set search_path = '' as $$
begin
  perform public.require_sat_practice_student();
  return query
    with eligible as (
      select b.sat_domain, b.sat_skill, b.practice_collections
      from public.sat_bank_items b
      join public.question_keys k on k.question_id = b.question_id
      where b.state = 'published'
    )
    select e.sat_domain, e.sat_skill, count(*)::integer, false
    from eligible e group by e.sat_domain, e.sat_skill
    union all
    select e.sat_domain, c.label, count(*)::integer, true
    from eligible e cross join lateral unnest(e.practice_collections) c(label)
    group by e.sat_domain, c.label;
end;
$$;

revoke all on function public.sat_practice_topic_options() from public, anon, authenticated;
grant execute on function public.sat_practice_topic_options() to authenticated;

create or replace function public.start_sat_practice_run(p_domain text, p_skill text)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  student uuid := public.require_sat_practice_student();
  selected uuid[];
  run_id uuid;
begin
  if p_skill is not null and p_domain is null then
    raise exception 'Invalid practice topic' using errcode = '22023';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('sat_practice_run:' || student::text, 0));
  select id into run_id
  from public.sat_practice_runs
  where student_id = student and sat_domain is not distinct from p_domain
    and sat_skill is not distinct from p_skill and answered_count < cardinality(question_ids)
  order by created_at desc limit 1;
  if found then return run_id; end if;

  selected := array(
    select bank.question_id from public.sat_bank_items bank
    join public.question_keys key on key.question_id = bank.question_id
    where bank.state = 'published'
      and (p_domain is null or bank.sat_domain = p_domain)
      and (p_skill is null or bank.sat_skill = p_skill or p_skill = any(bank.practice_collections))
    order by random()
  );
  if cardinality(selected) = 0 then return null; end if;

  insert into public.sat_practice_runs (student_id, sat_domain, sat_skill, question_ids)
  values (student, p_domain, p_skill, selected) returning id into run_id;
  return run_id;
end;
$$;
