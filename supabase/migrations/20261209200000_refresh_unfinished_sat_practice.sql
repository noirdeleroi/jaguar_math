-- New sessions and unfinished sessions draw from the same published pool.
create function public.sat_practice_remaining_ids(p_domain text, p_skill text, p_existing uuid[])
returns uuid[] language sql volatile security invoker set search_path = '' as $$
  select array(
    select eligible.question_id from (
      select bank.question_id
      from public.sat_bank_items bank
      join public.question_keys key using (question_id)
      where bank.state = 'published'
        and (p_domain is null or bank.sat_domain = p_domain)
        and (p_skill is null or bank.sat_skill = p_skill or p_skill = any(bank.practice_collections))
      except
      select unnest(p_existing)
    ) eligible
    order by random()
  );
$$;

-- Answers refer to positions. Lock against concurrent submissions and only append.
create function public.current_sat_practice_run(p_id uuid, p_student uuid)
returns public.sat_practice_runs language plpgsql volatile security invoker set search_path = '' as $$
declare
  run public.sat_practice_runs;
  additions uuid[];
begin
  select * into run from public.sat_practice_runs
  where id = p_id and student_id = p_student for update;
  if not found then return null; end if;
  if run.answered_count < cardinality(run.question_ids) then
    additions := public.sat_practice_remaining_ids(run.sat_domain, run.sat_skill, run.question_ids);
    if cardinality(additions) > 0 then
      update public.sat_practice_runs set question_ids = question_ids || additions
      where id = run.id returning * into run;
    end if;
  end if;
  return run;
end;
$$;

revoke all on function public.sat_practice_remaining_ids(text, text, uuid[]),
  public.current_sat_practice_run(uuid, uuid) from public, anon, authenticated;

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

  selected := public.sat_practice_remaining_ids(p_domain, p_skill, '{}'::uuid[]);
  if cardinality(selected) = 0 then return null; end if;

  insert into public.sat_practice_runs (student_id, sat_domain, sat_skill, question_ids)
  values (student, p_domain, p_skill, selected) returning id into run_id;
  return run_id;
end;
$$;

create or replace function public.get_my_sat_practice_run(p_run_id uuid, p_view text)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  student uuid := public.require_sat_practice_student();
  run public.sat_practice_runs;
  entries jsonb;
begin
  if p_view is null or p_view not in ('question', 'feedback', 'results') then
    raise exception 'Invalid practice view' using errcode = '22023';
  end if;
  run := public.current_sat_practice_run(p_run_id, student);
  if run.id is null then return null; end if;

  select jsonb_agg(jsonb_build_object(
    'position', chosen.position,
    'question', jsonb_build_object('id', q.id, 'prompt', q.prompt, 'type', q.type, 'options', q.options),
    'result', case when answer.position is not null then jsonb_build_object(
      'id', q.id, 'answer', answer.student_answer, 'isCorrect', answer.is_correct,
      'correctAnswer', answer.correct_answer, 'explanation', answer.explanation
    ) end
  ) order by chosen.position) into entries
  from unnest(run.question_ids) with ordinality as chosen(id, position)
  join public.questions q on q.id = chosen.id
  left join public.sat_practice_run_answers answer on answer.run_id = run.id and answer.position = chosen.position
  where (p_view = 'question' and chosen.position = run.answered_count + 1)
    or (p_view = 'feedback' and chosen.position = run.answered_count)
    or (p_view = 'results' and chosen.position <= run.answered_count);

  return jsonb_build_object('id', run.id, 'domain', run.sat_domain, 'skill', run.sat_skill,
    'total', cardinality(run.question_ids), 'answered', run.answered_count, 'correct', run.correct_count,
    'entries', coalesce(entries, '[]'::jsonb));
end;
$$;

create or replace function public.answer_sat_practice_question(p_run_id uuid, p_question_id uuid, p_answer text)
returns boolean language plpgsql security definer set search_path = '' as $$
declare
  student uuid := public.require_sat_practice_student();
  run public.sat_practice_runs;
  question_position integer;
  question_type text;
  key public.question_keys;
  answer text := btrim(translate(coalesce(p_answer, ''), '−', '-'));
  correct boolean;
begin
  run := public.current_sat_practice_run(p_run_id, student);
  if run.id is null or answer = '' or char_length(answer) > 100 then return false; end if;

  question_position := array_position(run.question_ids, p_question_id);
  if question_position is null then return false; end if;
  if question_position <= run.answered_count then return true; end if;
  if question_position <> run.answered_count + 1 then return false; end if;

  select q.type into question_type from public.questions q where q.id = p_question_id;
  select * into key from public.question_keys where question_id = p_question_id;
  if not found then return false; end if;

  correct := case question_type
    when 'multiple_choice' then answer = key.correct_answer
    when 'numeric' then public.sat_practice_numeric_matches(answer, key.correct_answer, key.numeric_tolerance)
    else false
  end;
  insert into public.sat_practice_run_answers (run_id, position, student_answer, is_correct, correct_answer, explanation)
  values (run.id, question_position, answer, correct, key.correct_answer, key.explanation);
  update public.sat_practice_runs set answered_count = question_position,
    correct_count = correct_count + case when correct then 1 else 0 end
  where id = run.id;
  return true;
end;
$$;
