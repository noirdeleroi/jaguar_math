create table public.sat_practice_sets (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  sat_domain text,
  sat_skill text,
  question_ids uuid[] not null check (cardinality(question_ids) between 1 and 15),
  created_at timestamptz not null default now(),
  submitted_at timestamptz,
  results jsonb,
  check ((submitted_at is null) = (results is null))
);

create index sat_practice_sets_student_recent on public.sat_practice_sets (student_id, created_at desc);
alter table public.sat_practice_sets enable row level security;
revoke all on public.sat_practice_sets from public, anon, authenticated;

create function public.require_sat_practice_student()
returns uuid language plpgsql stable set search_path = '' as $$
begin
  if not exists (
    select 1 from public.profiles where id = auth.uid() and role = 'student' and not must_change_password
  ) then
    raise exception 'Only authenticated students can use SAT practice' using errcode = '42501';
  end if;
  return auth.uid();
end;
$$;

create function public.sat_practice_topics()
returns table (domain text, skill text, available integer)
language plpgsql stable security definer set search_path = '' as $$
begin
  perform public.require_sat_practice_student();
  return query
    select bank.sat_domain, bank.sat_skill, count(*)::integer
    from public.sat_bank_items bank
    join public.question_keys key on key.question_id = bank.question_id
    where bank.state = 'published'
    group by bank.sat_domain, bank.sat_skill;
end;
$$;

create function public.start_sat_practice(p_domain text, p_skill text, p_count integer)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  student uuid := public.require_sat_practice_student();
  recent uuid[];
  selected uuid[];
  set_id uuid;
begin
  if p_count is null or p_count not between 1 and 15 or (p_skill is not null and p_domain is null) then
    raise exception 'Invalid practice selection' using errcode = '22023';
  end if;

  select question_ids into recent from public.sat_practice_sets
  where student_id = student and submitted_at is not null
  order by submitted_at desc limit 1;

  selected := array(
    select bank.question_id from public.sat_bank_items bank
    join public.question_keys key on key.question_id = bank.question_id
    where bank.state = 'published'
      and (p_domain is null or bank.sat_domain = p_domain)
      and (p_skill is null or bank.sat_skill = p_skill)
    order by bank.question_id = any(coalesce(recent, '{}'::uuid[])), random()
    limit p_count
  );
  if cardinality(selected) = 0 then
    return null;
  end if;

  insert into public.sat_practice_sets (student_id, sat_domain, sat_skill, question_ids)
  values (student, p_domain, p_skill, selected) returning id into set_id;
  return set_id;
end;
$$;

create function public.get_my_sat_practice(p_set_id uuid)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  student uuid := public.require_sat_practice_student();
  practice public.sat_practice_sets;
  prompts jsonb;
begin
  select * into practice from public.sat_practice_sets where id = p_set_id and student_id = student;
  if not found then return null; end if;

  select jsonb_agg(jsonb_build_object(
    'id', q.id, 'prompt', q.prompt, 'type', q.type, 'options', q.options
  ) order by chosen.position) into prompts
  from unnest(practice.question_ids) with ordinality as chosen(id, position)
  join public.questions q on q.id = chosen.id;

  return jsonb_build_object('id', practice.id, 'domain', practice.sat_domain, 'skill', practice.sat_skill,
    'questions', prompts, 'results', practice.results);
end;
$$;

-- Compare a fraction by cross multiplication so valid equivalents do not depend on division rounding.
create function public.sat_practice_numeric_matches(p_answer text, p_key text, p_tolerance numeric)
returns boolean language sql immutable set search_path = '' as $$
  with parsed as (
    select public.try_parse_numeric(p_answer) as decimal_value,
      public.try_parse_numeric(p_key) as key_value,
      regexp_match(p_answer, '^([+-]?[0-9]{1,40})[[:space:]]*/[[:space:]]*([+-]?[0-9]{1,40})$') as fraction
  )
  select coalesce(case
    when decimal_value is not null then abs(decimal_value - key_value) <= p_tolerance
    when fraction[2]::numeric <> 0 then
      abs(fraction[1]::numeric - key_value * fraction[2]::numeric) <= p_tolerance * abs(fraction[2]::numeric)
    else false
  end, false) from parsed;
$$;

create function public.submit_sat_practice(p_set_id uuid, p_answers jsonb)
returns boolean language plpgsql security definer set search_path = '' as $$
declare
  student uuid := public.require_sat_practice_student();
  practice public.sat_practice_sets;
  graded jsonb;
begin
  select * into practice from public.sat_practice_sets where id = p_set_id and student_id = student for update;
  if not found then return false; end if;
  if practice.submitted_at is not null then return true; end if;

  if jsonb_typeof(p_answers) is distinct from 'object' then
    raise exception 'Invalid practice answers' using errcode = '22023';
  end if;
  if exists (
    select 1 from jsonb_each(p_answers) as answer(id, value)
    where not exists (select 1 from unnest(practice.question_ids) chosen(id) where chosen.id::text = answer.id)
      or jsonb_typeof(answer.value) <> 'string' or char_length(answer.value #>> '{}') > 100
  ) then
    raise exception 'Invalid practice answers' using errcode = '22023';
  end if;
  if not exists (select 1 from jsonb_each_text(p_answers) answer where btrim(answer.value) <> '') then
    raise exception 'Enter at least one practice answer' using errcode = '22023';
  end if;

  select jsonb_agg(jsonb_build_object(
    'id', q.id,
    'answer', response.answer,
    'isCorrect', coalesce(case when q.type = 'multiple_choice' then response.answer = key.correct_answer
      when q.type = 'numeric' then public.sat_practice_numeric_matches(response.answer, key.correct_answer, key.numeric_tolerance)
      else false end, false),
    'correctAnswer', key.correct_answer,
    'explanation', key.explanation
  ) order by chosen.position) into graded
  from unnest(practice.question_ids) with ordinality as chosen(id, position)
  join public.questions q on q.id = chosen.id
  join public.question_keys key on key.question_id = q.id
  cross join lateral (select nullif(btrim(translate(p_answers->>q.id::text, '−', '-')), '') as answer) response;

  if graded is null or jsonb_array_length(graded) <> cardinality(practice.question_ids) then
    raise exception 'A practice question is unavailable';
  end if;
  update public.sat_practice_sets set submitted_at = now(), results = graded where id = practice.id;
  return true;
end;
$$;

revoke all on function public.require_sat_practice_student(), public.sat_practice_numeric_matches(text, text, numeric)
  from public, anon, authenticated;
revoke all on function public.sat_practice_topics(), public.start_sat_practice(text, text, integer),
  public.get_my_sat_practice(uuid), public.submit_sat_practice(uuid, jsonb) from public, anon, authenticated;
grant execute on function public.sat_practice_topics(), public.start_sat_practice(text, text, integer),
  public.get_my_sat_practice(uuid), public.submit_sat_practice(uuid, jsonb) to authenticated;
