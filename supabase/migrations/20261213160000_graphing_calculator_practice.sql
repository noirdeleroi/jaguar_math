-- Graphing is a cross-domain practice collection. Each question keeps its SAT classification.

create or replace function public.sat_practice_topic_options()
returns table (domain text, skill text, available integer, is_collection boolean)
language plpgsql stable security definer set search_path = '' as $$
begin
  perform public.require_sat_practice_student();
  return query
    with eligible as (
      select b.sat_domain, b.sat_skill, b.practice_collections, b.representation
      from public.sat_bank_items b
      join public.question_keys k on k.question_id = b.question_id
      where b.state = 'published'
    )
    select e.sat_domain, e.sat_skill, count(*)::integer, false
    from eligible e group by e.sat_domain, e.sat_skill
    union all
    select e.sat_domain, c.label, count(*)::integer, true
    from eligible e cross join lateral unnest(e.practice_collections) c(label)
    group by e.sat_domain, c.label
    union all
    select 'GRAPHING'::text, 'Graphing calculator'::text, count(*)::integer, true
    from eligible e where e.representation = 'graphing_calculator'
    having count(*) > 0;
end;
$$;

create or replace function public.sat_practice_remaining_ids(p_domain text, p_skill text, p_existing uuid[])
returns uuid[] language sql volatile security invoker set search_path = '' as $$
  select array(
    select eligible.question_id from (
      select bank.question_id
      from public.sat_bank_items bank
      join public.question_keys key using (question_id)
      where bank.state = 'published'
        and case when p_domain = 'GRAPHING' then
          p_skill = 'Graphing calculator' and bank.representation = 'graphing_calculator'
        else
          (p_domain is null or bank.sat_domain = p_domain)
          and (p_skill is null or bank.sat_skill = p_skill or p_skill = any(bank.practice_collections))
        end
      except
      select unnest(p_existing)
    ) eligible
    order by random()
  );
$$;

-- Expose only the graph inputs alongside the prompt. Keys are only returned for scored answers.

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
  where (p_view = 'question' and chosen.position = run.answered_count + 1)
    or (p_view = 'feedback' and chosen.position = run.answered_count)
    or (p_view = 'results' and chosen.position <= run.answered_count);

  return jsonb_build_object('id', run.id, 'domain', run.sat_domain, 'skill', run.sat_skill,
    'total', cardinality(run.question_ids), 'answered', run.answered_count, 'correct', run.correct_count,
    'entries', coalesce(entries, '[]'::jsonb));
end;
$$;
