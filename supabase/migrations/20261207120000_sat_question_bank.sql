create table public.sat_bank_items (
  question_id uuid primary key references public.questions(id) on delete restrict,
  item_code text not null unique,
  content_hash text not null unique,
  batch_code text not null,
  origin text not null check (origin in ('original_generated', 'original_human', 'official_practice', 'official_administered')),
  sat_domain text not null check (sat_domain in ('ALGEBRA', 'ADVANCED_MATH', 'PROBLEM_SOLVING_DATA_ANALYSIS', 'GEOMETRY_TRIGONOMETRY')),
  sat_skill text not null,
  topic text not null,
  representation text not null,
  state text not null default 'published' check (state in ('published', 'reserved', 'retired')),
  provenance jsonb not null check (jsonb_typeof(provenance) = 'object'),
  created_at timestamptz not null default now()
);

create index sat_bank_items_filters on public.sat_bank_items (state, origin, sat_domain, sat_skill);
alter table public.questions add column sat_bank_source_id uuid references public.sat_bank_items(question_id);
alter table public.sat_bank_items enable row level security;
revoke all on public.sat_bank_items from anon, authenticated, public;
grant select on public.sat_bank_items to authenticated;
grant select, insert, update on public.sat_bank_items to service_role;
create policy "sat bank: teachers read" on public.sat_bank_items
  for select to authenticated using (public.is_teacher());

create policy "sat bank: teachers read published keys" on public.question_keys
  for select to authenticated using (public.is_teacher() and exists (
    select 1 from public.sat_bank_items where question_id = question_keys.question_id and state = 'published'
  ));

create policy "sat bank: teachers read published skills" on public.question_skills
  for select to authenticated using (public.is_teacher() and exists (
    select 1 from public.sat_bank_items where question_id = question_skills.question_id and state = 'published'
  ));

create or replace function public.import_sat_bank_batch(p_batch_code text, p_items jsonb)
returns integer language plpgsql security invoker set search_path = '' as $$
declare
  item jsonb;
  existing public.sat_bank_items;
  new_id uuid;
  skill_id uuid;
  inserted integer := 0;
begin
  if coalesce(btrim(p_batch_code), '') = '' or jsonb_typeof(p_items) is distinct from 'array' then
    raise exception 'A batch code and items array are required';
  end if;
  if jsonb_array_length(p_items) not between 1 and 100 then
    raise exception 'Import between 1 and 100 items per batch';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(410257101);
  for item in select value from jsonb_array_elements(p_items) loop
    select * into existing from public.sat_bank_items where item_code = item->>'itemCode';
    if found then
      if existing.provenance->>'recordHash' is distinct from item->>'recordHash' then
        raise exception 'Existing item % differs from the submitted record', existing.item_code;
      end if;
      continue;
    end if;

    if coalesce(item->>'prompt', '') = '' or coalesce(item->>'answer', '') = ''
      or coalesce(item->>'explanation', '') = '' or coalesce(item->>'recordHash', '') = ''
      or item->>'origin' is null or item->>'type' is null
      or coalesce(item->>'type', '') not in ('multiple_choice', 'numeric') then
      raise exception 'Incomplete SAT question %', item->>'itemCode';
    end if;
    if item->>'origin' in ('official_practice', 'official_administered') and (
      coalesce(item->'provenance'->>'permissionReference', '') = ''
      or coalesce(item->'provenance'->>'sourceUrl', '') = ''
      or (item->>'origin' = 'official_administered' and coalesce(item->'provenance'->>'administrationDate', '') = '')
    ) then
      raise exception 'Official items require source and permission evidence';
    end if;
    if item->>'type' = 'multiple_choice' then
      if jsonb_typeof(item->'options') is distinct from 'array' then
        raise exception 'Multiple choice options must be an array';
      end if;
      if jsonb_array_length(item->'options') <> 4 or (
        select count(*) from jsonb_array_elements(item->'options') opt where opt->>'id' = item->>'answer'
      ) <> 1 then
        raise exception 'An item must have four options and one matching answer';
      end if;
    elsif item->>'answer' !~ '^[+-]?[0-9]+([.][0-9]+)?$' then
      raise exception 'Invalid numeric key for %', item->>'itemCode';
    end if;

    select id into strict skill_id from public.skills where code = item->>'jaguarSkill' and active;
    insert into public.questions (prompt, type, options, difficulty, created_by)
    values (item->>'prompt', item->>'type', nullif(item->'options', 'null'::jsonb), (item->>'difficulty')::smallint, null)
    returning id into new_id;
    insert into public.question_keys (question_id, correct_answer, explanation, numeric_tolerance)
    values (new_id, item->>'answer', item->>'explanation', 0);
    insert into public.question_skills (question_id, skill_id, is_primary)
    values (new_id, skill_id, true);
    insert into public.sat_bank_items (question_id, item_code, content_hash, batch_code, origin, sat_domain, sat_skill, topic, representation, state, provenance)
    values (new_id, item->>'itemCode', item->>'contentHash', p_batch_code, item->>'origin', item->>'domain',
      item->>'satSkill', item->>'topic', item->>'representation', coalesce(item->>'state', 'published'),
      item->'provenance' || jsonb_build_object('recordHash', item->>'recordHash'));
    inserted := inserted + 1;
  end loop;
  return inserted;
end;
$$;

revoke all on function public.import_sat_bank_batch(text, jsonb) from public, anon, authenticated;
grant execute on function public.import_sat_bank_batch(text, jsonb) to service_role;

-- Preserve the existing personal-bank copy path and allow published SAT items.
create or replace function public.copy_owned_questions_to_draft(
  p_assignment_id uuid,
  p_question_ids uuid[]
)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_item record;
  v_source record;
  v_key public.question_keys;
  v_new_question_id uuid;
  v_next_position integer;
  v_added integer := 0;
begin
  if v_user is null or not exists (select 1 from public.profiles where id = v_user and role = 'teacher') then
    raise exception 'Only authenticated teachers can reuse questions';
  end if;
  if p_question_ids is null or cardinality(p_question_ids) = 0 then
    raise exception 'Select at least one question';
  end if;
  perform 1 from public.assignments
    where id = p_assignment_id and created_by = v_user and status = 'draft'
    for update;
  if not found then
    raise exception 'Only drafts managed by this teacher can receive questions';
  end if;

  select coalesce(max(position), 0) into v_next_position
  from public.assignment_questions
  where assignment_id = p_assignment_id;

  for v_item in
    select question_id, ordinality
    from unnest(p_question_ids) with ordinality as selected(question_id, ordinality)
    order by ordinality
  loop
    select q.id, q.prompt, q.type, q.options, q.difficulty, q.icfes_competency,
      coalesce(bank.question_id, q.sat_bank_source_id) as bank_source_id
    into v_source
    from public.questions q
    left join public.sat_bank_items bank on bank.question_id = q.id and bank.state = 'published'
    where q.id = v_item.question_id and (q.created_by = v_user or bank.question_id is not null);
    if not found then
      raise exception 'A selected question is not available in this teacher''s question bank';
    end if;

    select * into v_key from public.question_keys where question_id = v_source.id;
    if not found then
      raise exception 'A selected question is missing its answer key';
    end if;

    insert into public.questions (prompt, type, options, difficulty, icfes_competency, created_by, sat_bank_source_id)
    values (
      v_source.prompt, v_source.type, v_source.options, v_source.difficulty,
      v_source.icfes_competency, v_user
    ) returning id into v_new_question_id;

    insert into public.question_keys (question_id, correct_answer, numeric_tolerance, explanation)
    values (v_new_question_id, v_key.correct_answer, v_key.numeric_tolerance, v_key.explanation);

    insert into public.question_skills (question_id, skill_id, weight, is_primary)
    select v_new_question_id, skill_id, weight, is_primary
    from public.question_skills
    where question_id = v_source.id;

    v_next_position := v_next_position + 1;
    insert into public.assignment_questions (assignment_id, question_id, position, points)
    select p_assignment_id, v_new_question_id, v_next_position, aq.points
    from public.assignment_questions aq
    join public.assignments a on a.id = aq.assignment_id
    where aq.question_id = v_source.id and a.created_by = v_user
    order by a.updated_at desc, aq.position
    limit 1;

    if not found then
      insert into public.assignment_questions (assignment_id, question_id, position, points)
      values (p_assignment_id, v_new_question_id, v_next_position, 1);
    end if;
    v_added := v_added + 1;
  end loop;

  return v_added;
end;
$$;
