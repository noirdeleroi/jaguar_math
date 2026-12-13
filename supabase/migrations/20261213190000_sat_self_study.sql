-- Bounded self-study sessions are separate from assignments and continuous practice.
create table public.sat_study_sessions (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles on delete cascade,
  mode text not null check (mode in ('daily','learn','study','review','similar','quiz','mock')),
  ids uuid[] not null check (cardinality(ids) between 1 and 44),
  standard_route uuid[],
  challenge_route uuid[],
  module_start int not null default 0,
  deadline timestamptz,
  drafts jsonb not null default '{}',
  results jsonb not null default '[]',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  finished_at timestamptz
);
create index sat_study_recent on public.sat_study_sessions(student_id,updated_at desc);
alter table public.sat_study_sessions enable row level security;
revoke all on public.sat_study_sessions from public, anon, authenticated;

-- Only selection metadata, never keys or solutions.
create function public.sat_study_catalog() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  perform public.require_sat_practice_student();
  return (select jsonb_agg(jsonb_build_array(b.question_id,b.item_code,b.sat_domain,b.sat_skill,
    q.difficulty,q.type,b.practice_collections,b.representation='graphing_calculator') order by random())
    from public.sat_bank_items b join public.questions q on q.id=b.question_id
    join public.question_keys k on k.question_id=q.id where b.state='published');
end;
$$;

create function public.sat_study_history() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  student uuid := public.require_sat_practice_student();
begin
  return jsonb_build_object(
    'recent',(select coalesce(jsonb_agg(r order by r.updated desc),'[]') from (
      select id,mode,updated_at as updated,finished_at as finished, deadline,
        cardinality(ids)+case when standard_route is not null then 22 else 0 end as total,
        jsonb_array_length(results) as answered,
        jsonb_array_length(jsonb_path_query_array(results,'$[*] ? (@.isCorrect == true)')) as correct
      from public.sat_study_sessions where student_id=student
      order by updated_at desc limit 20
    ) r),
    'events',(select coalesce(jsonb_agg(jsonb_build_object(
      'id',e.qid,'code',b.item_code,'skill',b.sat_skill,'at',e.ts,'ok',e.ok,
      'reason',e.reason,'saved',e.saved) order by e.ts),'[]')
    from (
      select * from (
        select (a->>'id')::uuid as qid,(a->>'at')::timestamptz as ts,
          (a->>'isCorrect')::boolean as ok,a->>'reason' as reason,(a->>'saved')::boolean as saved
        from public.sat_study_sessions s cross join lateral jsonb_array_elements(s.results) a
        where s.student_id=student and (s.finished_at is not null or s.mode not in ('quiz','mock'))
        union all
        select r.question_ids[a.position],r.created_at,a.is_correct,null,false
        from public.sat_practice_runs r join public.sat_practice_run_answers a on a.run_id=r.id
        where r.student_id=student
      ) history order by ts desc limit 2000
    ) e join public.sat_bank_items b on b.question_id=e.qid where b.state='published'));
end;
$$;

create function public.start_sat_study(p_mode text,p_ids uuid[],p_seconds int,p_standard uuid[],p_challenge uuid[])
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  student uuid := public.require_sat_practice_student();
  sid uuid;
  all_ids uuid[] := p_ids || p_standard || p_challenge;
begin
  if cardinality(p_ids) not between 1 and 30 or cardinality(all_ids)>66
    or (p_seconds is not null and (p_seconds not between 60 and 10800 or p_mode not in ('quiz','mock')))
    or (p_mode='mock' and (p_seconds is null or cardinality(p_ids) not in (11,22)))
    or ((p_standard is not null or p_challenge is not null) and
      (p_mode<>'mock' or cardinality(p_ids)<>22 or cardinality(p_standard) is distinct from 22
        or cardinality(p_challenge) is distinct from 22 or p_ids && p_standard or p_ids && p_challenge))
    or (select count(distinct id) from unnest(p_ids) id)<>cardinality(p_ids)
    or exists (select 1 from unnest(all_ids) chosen where not exists (
      select 1 from public.sat_bank_items b join public.question_keys k using(question_id)
      where b.question_id=chosen and b.state='published'))
  then raise exception 'Invalid study session'; end if;
  insert into public.sat_study_sessions(student_id,mode,ids,deadline,standard_route,challenge_route)
  values (student,p_mode,p_ids,now()+make_interval(secs=>p_seconds),p_standard,p_challenge)
  returning id into sid;
  return sid;
end;
$$;

create function public.get_sat_study(p_id uuid) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  student uuid := public.require_sat_practice_student();
  s public.sat_study_sessions;
  hidden boolean;
begin
  select * into s from public.sat_study_sessions where id=p_id and student_id=student;
  if not found then return null; end if;
  hidden := s.mode in ('quiz','mock') and s.finished_at is null;
  return jsonb_build_object('id',s.id,'mode',s.mode,'full',s.standard_route is not null or s.module_start>0,
    'offset',s.module_start,'deadline',s.deadline,'now',now(),'done',s.finished_at is not null,
    'drafts',s.drafts,'results',case when hidden then '[]'::jsonb else s.results end,
    'questions',(select jsonb_agg(jsonb_build_object('id',q.id,'type',q.type,'options',q.options,
      'prompt',q.prompt,'graphExpressions',b.provenance->'graphExpressions',
      'skill',b.sat_skill,'collections',b.practice_collections,'difficulty',q.difficulty) order by c.pos)
      from unnest(s.ids) with ordinality c(id,pos)
      join public.questions q on q.id=c.id join public.sat_bank_items b on b.question_id=c.id
      where not hidden or c.pos>s.module_start));
end;
$$;

-- The expected position prevents double submissions or stale tabs scoring the next module.
create function public.save_sat_study(p_id uuid,p_position int,p_drafts jsonb,p_submit boolean)
returns boolean language plpgsql security definer set search_path = '' as $$
declare
  student uuid := public.require_sat_practice_student();
  s public.sat_study_sessions;
  batch boolean;
  n int;
  last_pos int;
  item uuid;
  input jsonb;
  grade jsonb;
  expired boolean;
begin
  select * into s from public.sat_study_sessions where id=p_id and student_id=student for update;
  if not found then return false; end if;
  if s.finished_at is not null then return true; end if;
  batch := s.mode in ('quiz','mock');
  n := jsonb_array_length(s.results);
  if p_position is distinct from n then return false; end if;
  last_pos := case when batch then cardinality(s.ids) else n+1 end;
  expired := s.deadline is not null and now()>=s.deadline;
  if not expired then
    if jsonb_typeof(p_drafts) is distinct from 'object' or octet_length(p_drafts::text)>24000 then return false; end if;
    for i in n+1..last_pos loop
      item := s.ids[i];
      input := p_drafts->item::text;
      if input is null then continue; end if;
      s.drafts := s.drafts || jsonb_build_object(item,jsonb_build_object(
        'answer',left(btrim(translate(coalesce(input->>'answer',''),'−','-')),100),
        'reason',left(coalesce(input->>'reason',''),40),
        'saved',coalesce(input->>'saved','false')='true',
        'flag',coalesce(input->>'flag','false')='true'));
    end loop;
    if not coalesce(p_submit,false) then
      update public.sat_study_sessions set drafts=s.drafts,updated_at=now() where id=s.id;
      return true;
    end if;
  end if;
  for i in n+1..last_pos loop
    item := s.ids[i];
    input := s.drafts->item::text;
    if not batch and coalesce(input->>'answer','')='' then return false; end if;
    select jsonb_build_object('id',item,'at',now(),'answer',input->>'answer',
      'saved',coalesce((input->>'saved')::boolean,false),'reason',coalesce(input->>'reason',''),
      'isCorrect',case when coalesce(input->>'answer','')='' then false
        when q.type='multiple_choice' then input->>'answer'=k.correct_answer
        else public.sat_practice_numeric_matches(input->>'answer',k.correct_answer,k.numeric_tolerance) end,
      'correctAnswer',k.correct_answer,'explanation',k.explanation) into strict grade
    from public.questions q join public.question_keys k on k.question_id=q.id where q.id=item;
    s.results := s.results || jsonb_build_array(grade);
  end loop;
  if s.standard_route is not null then
    -- Local routing heuristic only. No conversion to a scaled SAT score.
    s.ids := s.ids || case when jsonb_array_length(jsonb_path_query_array(s.results,'$[*] ? (@.isCorrect == true)'))>=14
      then s.challenge_route else s.standard_route end;
    s.module_start := 22;
    s.standard_route := null;
    s.challenge_route := null;
    s.deadline := (case when expired then s.deadline else now() end)+interval '35 minutes';
    s.drafts := '{}';
  elsif last_pos=cardinality(s.ids) then
    s.finished_at := now();
    s.deadline := null;
  end if;
  update public.sat_study_sessions set results=s.results,drafts=s.drafts,ids=s.ids,
    standard_route=s.standard_route,challenge_route=s.challenge_route,module_start=s.module_start,
    deadline=s.deadline,finished_at=s.finished_at,updated_at=now() where id=s.id;
  return true;
end;
$$;

revoke all on function public.sat_study_catalog(),public.sat_study_history(),
  public.start_sat_study(text,uuid[],int,uuid[],uuid[]),public.get_sat_study(uuid),
  public.save_sat_study(uuid,int,jsonb,boolean) from public,anon,authenticated;
grant execute on function public.sat_study_catalog(),public.sat_study_history(),
  public.start_sat_study(text,uuid[],int,uuid[],uuid[]),public.get_sat_study(uuid),
  public.save_sat_study(uuid,int,jsonb,boolean) to authenticated;
