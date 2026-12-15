-- Historical runs were sequential, so their last answer was at answered_count.
alter table public.sat_practice_runs add column last_answered_position integer;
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
  -- The run is locked. Retries and stale tabs must return the first score.
  if exists (select 1 from public.sat_practice_run_answers a
             where a.run_id = run.id and a.position = question_position) then
    return true;
  end if;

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
  update public.sat_practice_runs set answered_count = answered_count + 1, last_answered_position = question_position,
    correct_count = correct_count + case when correct then 1 else 0 end
  where id = run.id;
  return true;
end;
$$;

-- Send just one prompt and a sparse score map, even for a multi-thousand-question run.
create function public.get_my_sat_practice_run(p_run_id uuid, p_view text, p_position integer)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  student uuid := public.require_sat_practice_student();
  run public.sat_practice_runs;
  entries jsonb;
  scores jsonb;
  selected integer;
begin
  if p_view is null or p_view not in ('question', 'feedback', 'results') then
    raise exception 'Invalid practice view' using errcode = '22023';
  end if;
  run := public.current_sat_practice_run(p_run_id, student);
  if run.id is null then return null; end if;

  select coalesce(jsonb_object_agg(position, is_correct), '{}'::jsonb) into scores
  from public.sat_practice_run_answers where run_id = run.id;

  if p_view = 'feedback' then
    selected := coalesce(run.last_answered_position, run.answered_count);
  elsif p_view = 'question' then
    if p_position between 1 and cardinality(run.question_ids) then
      selected := p_position;
    else
      select n into selected from generate_series(1, cardinality(run.question_ids)) n
      where not (scores ? n::text) order by n limit 1;
    end if;
  end if;

  select jsonb_agg(jsonb_build_object(
    'position', chosen.position,
    'question', jsonb_build_object('id', q.id, 'prompt', q.prompt, 'type', q.type, 'options', q.options,
      'graphExpressions', bank.provenance->'graphExpressions'),
    'result', case when answer.position is not null then jsonb_build_object(
      'id', q.id, 'answer', answer.student_answer, 'isCorrect', answer.is_correct,
      'correctAnswer', answer.correct_answer, 'explanation', answer.explanation
    ) end
  ) order by chosen.position) into entries
  from unnest(run.question_ids) with ordinality as chosen(id, position)
  join public.questions q on q.id = chosen.id
  left join public.sat_bank_items bank on bank.question_id = q.id
  left join public.sat_practice_run_answers answer on answer.run_id = run.id and answer.position = chosen.position
  where chosen.position = selected or (p_view = 'results' and answer.position is not null);

  return jsonb_build_object('id', run.id, 'domain', run.sat_domain, 'skill', run.sat_skill,
    'total', cardinality(run.question_ids), 'answered', run.answered_count, 'correct', run.correct_count,
    'scores', scores, 'entries', coalesce(entries, '[]'::jsonb));
end;
$$;

-- Keep older clients working while the application rolls out.
create or replace function public.get_my_sat_practice_run(p_run_id uuid, p_view text)
returns jsonb language sql volatile security invoker set search_path = '' as $$
  select public.get_my_sat_practice_run(p_run_id, p_view, null);
$$;

revoke all on function public.get_my_sat_practice_run(uuid, text, integer) from public, anon, authenticated;
grant execute on function public.get_my_sat_practice_run(uuid, text, integer) to authenticated;
