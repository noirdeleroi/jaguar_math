-- Keep the entry path independent of grading and progress calculations.
create index class_members_by_student on public.class_members(student_id, class_id);
create index assignment_class_lookup on public.assignment_classes(class_id, assignment_id);
create index assignment_question_lookup on public.assignment_questions(question_id, assignment_id);
create index attempts_awaiting_deadline on public.attempts(assignment_id, started_at)
  where status = 'in_progress';

-- Evaluate the eligible sets once, keeping the underlying table policies in force.
alter policy "question skills: students read eligible assessment mappings"
on public.question_skills using (
  question_id in (
    select q.question_id from public.assignment_questions q
    join public.assignments a on a.id = q.assignment_id
    join public.assignment_classes ac on ac.assignment_id = a.id
    join public.class_members m on m.class_id = ac.class_id
    where m.student_id = (select auth.uid()) and a.kind = 'homework'
      and a.status in ('published','closed')
  ) or question_id in (
    select q.question_id from public.attempt_questions q
    join public.attempts t on t.id = q.attempt_id
    join public.assignments a on a.id = t.assignment_id
    where t.student_id = (select auth.uid()) and a.status in ('published','closed')
      and (a.kind <> 'paper' or (t.status = 'submitted' and a.show_answers_after_submit))
  )
);

create function public.student_assignment_list() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  viewer uuid := public.require_sat_practice_student();
begin
  return (
    with roster as materialized (
      select c.id,c.name,c.grade_level,c.teacher_id,m.nickname
      from public.class_members m join public.classes c on c.id=m.class_id
      where m.student_id=viewer
    ), eligible as (
      select ac.assignment_id,array_agg(distinct r.name order by r.name) as class_names
      from roster r join public.assignment_classes ac on ac.class_id=r.id
      group by ac.assignment_id
    ), work as (
      select a.id,a.title,a.description,a.kind,a.status,a.due_at,a.show_score_after_submit,
        a.homework_pdf_released_at,a.paper_scan_enabled,e.class_names,
        (select count(*) from public.assignment_questions q where q.assignment_id=a.id) question_count,
        (select jsonb_agg(to_jsonb(summary) order by summary.attempt_number desc)
         from (
           select distinct on (t.status) t.id,t.status,t.attempt_number,t.submitted_at,
             case when a.show_score_after_submit then t.score end score,
             case when a.show_score_after_submit then t.max_score end max_score,
             count(*) over (partition by t.status) as attempt_count,
             case when t.status='in_progress' then (
               select count(*) from public.responses r where r.attempt_id=t.id
               and nullif(btrim(r.student_answer),'') is not null
             ) end as answered_count
           from public.attempts t where t.assignment_id=a.id and t.student_id=viewer
           order by t.status,t.attempt_number desc
         ) summary
        ) as attempts
      from eligible e join public.assignments a on a.id=e.assignment_id
      where a.status in ('published','closed')
    )
    select jsonb_build_object(
      'classes',coalesce((select jsonb_agg(r order by grade_level,name) from roster r),'[]'),
      'assignments',coalesce((select jsonb_agg(w order by title,id) from work w),'[]')
    )
  );
end;
$$;

-- Nonessential dashboard data. The client requests this only after first paint.
create function public.student_dashboard_details() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  viewer uuid := public.require_sat_practice_student();
begin
  return jsonb_build_object(
    'studentId',viewer,
    'avatar',(select jsonb_build_object('animal',animal,'outfit',outfit,'hat',hat,'extra',extra)
              from public.student_avatars where student_id=viewer),
    'notifications',coalesce((select jsonb_agg(n order by n."createdAt" desc) from (
      select id,kind,title,body,href,created_at as "createdAt",read_at as "readAt"
      from public.student_notifications where student_id=viewer order by created_at desc limit 24
    ) n),'[]'),
    'unreadCount',(select count(*) from public.student_notifications where student_id=viewer and read_at is null),
    'currentTopic',(
      select jsonb_build_object(
        'label',w.label,'className',c.name,'gradeLevel',c.grade_level,
        'topic',coalesce(nullif(w.title,''),'Topic ' || regexp_replace(w.label,'^[Tt]','')),
        'focus',coalesce(w.focus,''),'gradingMode',w.grading_mode,
        'stars',coalesce((select sum(delta) from public.classroom_star_events
          where class_id=c.id and week_id=w.id and student_id=viewer),0),
        'skulls',(select count(*) from public.classroom_skull_events
          where class_id=c.id and week_id=w.id and student_id=viewer and action='add'),
        'classworkGrade',coalesce((select grade from public.classroom_topic_classwork_grades
          where week_id=w.id and student_id=viewer),w.classwork_default_grade,80)
      )
      from (
        select c.* from public.classes c join public.class_members m on c.id=m.class_id
        join public.profiles p on p.id=m.student_id where m.student_id=viewer
        order by (c.grade_level=p.grade_level) desc,c.grade_level,c.name limit 1
      ) c join public.classroom_weeks w on w.class_id=c.id and w.is_current
    )
  );
end;
$$;

revoke all on function public.student_assignment_list(),public.student_dashboard_details() from public,anon;
grant execute on function public.student_assignment_list(),public.student_dashboard_details() to authenticated;

-- Cache only graded evidence, never permission decisions. A change to release
-- settings, membership, or skill metadata takes effect on the next read.
create schema student_internal;
revoke all on schema student_internal from public,anon,authenticated;
create table student_internal.sat_evidence (
  attempt_id uuid primary key references public.attempts on delete cascade,
  totals jsonb not null
);

create function student_internal.evidence_for(target uuid) returns jsonb
language sql stable set search_path = '' as $$
  select coalesce(jsonb_agg(s),'[]') from (
    select qs.skill_id,count(*) attempted,
      sum(coalesce(r.points_awarded,0)*qs.weight) earned,sum(q.points*qs.weight) possible
    from public.attempts t
    join public.responses r on r.attempt_id=t.id and r.is_correct is not null
    join public.assignment_questions q on q.assignment_id=t.assignment_id and q.question_id=r.question_id
    join public.question_skills qs on qs.question_id=r.question_id and qs.is_primary
    join public.assignments a on a.id=t.assignment_id
    where t.id=target and t.status='submitted'
      and (a.kind='homework' or exists (
        select 1 from public.attempt_questions aq where aq.attempt_id=t.id and aq.question_id=q.question_id
      ))
    group by qs.skill_id
  ) s;
$$;

create function student_internal.store_submission() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into student_internal.sat_evidence values (new.id,student_internal.evidence_for(new.id))
  on conflict (attempt_id) do update set totals=excluded.totals;
  return null;
end;
$$;
create trigger sat_submission after insert or update of status on public.attempts
  for each row when (new.status='submitted') execute function student_internal.store_submission();

-- Regrades and edits evict the affected summaries. Reads fall back to the
-- same calculation until the maintenance job fills them in again.
create function student_internal.invalidate_evidence() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_table_name in ('responses','attempt_questions') then
    delete from student_internal.sat_evidence where attempt_id in (old.attempt_id,new.attempt_id);
  elsif tg_table_name='assignment_questions' then
    delete from student_internal.sat_evidence e using public.attempts t
    where t.id=e.attempt_id and t.assignment_id in (old.assignment_id,new.assignment_id);
  else
    delete from student_internal.sat_evidence e using public.responses r
    where r.attempt_id=e.attempt_id and r.question_id in (old.question_id,new.question_id);
  end if;
  return null;
end;
$$;
create index response_question_lookup on public.responses(question_id,attempt_id);
create trigger sat_regrade after update of is_correct,points_awarded,question_id,attempt_id or delete on public.responses
  for each row execute function student_internal.invalidate_evidence();
create trigger sat_new_grade after insert on public.responses
  for each row when (new.is_correct is not null) execute function student_internal.invalidate_evidence();
create trigger sat_attempt_items after insert or update of question_id,attempt_id or delete on public.attempt_questions
  for each row execute function student_internal.invalidate_evidence();
create trigger sat_points after insert or update or delete on public.assignment_questions
  for each row execute function student_internal.invalidate_evidence();
create trigger sat_mapping after insert or update or delete on public.question_skills
  for each row execute function student_internal.invalidate_evidence();

insert into student_internal.sat_evidence
select id,student_internal.evidence_for(id) from public.attempts where status='submitted';

create function public.student_sat_summary(p_student uuid) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  viewer uuid := auth.uid();
  teacher boolean := public.is_teacher();
begin
  if not teacher and public.require_sat_practice_student() is distinct from p_student then
    raise exception 'Access denied' using errcode='42501';
  end if;
  return (
    with visible as materialized (
      select t.id,coalesce(e.totals,student_internal.evidence_for(t.id)) totals
      from public.attempts t join public.assignments a on a.id=t.assignment_id
      left join student_internal.sat_evidence e on e.attempt_id=t.id
      where t.student_id=p_student and t.status='submitted' and a.show_score_after_submit
        and ((teacher and a.created_by=viewer) or (not teacher
          and a.show_answers_after_submit and a.status in ('published','closed')
          and exists (select 1 from public.assignment_classes ac
            join public.class_members m on m.class_id=ac.class_id
            where ac.assignment_id=a.id and m.student_id=viewer)))
    ), evidence as (
      select s.code as "skillCode",sum(x.attempted) attempted,sum(x.earned) earned,sum(x.possible) possible
      from visible v cross join lateral jsonb_to_recordset(v.totals)
        as x(skill_id uuid,attempted int,earned numeric,possible numeric)
      join public.skills s on s.id=x.skill_id and s.active group by s.code
    )
    select jsonb_build_object(
      'skills',coalesce((select jsonb_agg(s) from (
        select id,code,name,sort_order from public.skills where active
      ) s),'[]'),
      'mappings',coalesce((select jsonb_agg(m) from (
        select skill_id,sat_domain,sat_skill,mapping_status from public.skill_sat_mappings
        where mapping_status <> 'not_assessed' and sat_domain is not null and sat_skill is not null
      ) m),'[]'),
      'evidence',coalesce((select jsonb_agg(e) from evidence e),'[]')
    )
  );
end;
$$;
revoke all on function public.student_sat_summary(uuid) from public,anon;
grant execute on function public.student_sat_summary(uuid) to authenticated;

-- Match the existing on-open checks, including individual extensions and
-- unreleased paper sessions. A bad attempt must not hold up the rest of a class.
create function student_internal.maintain_dashboard() returns void
language plpgsql set search_path = '' as $$
declare item record;
begin
  for item in
    select t.id,a.kind from public.attempts t
    join public.assignments a on a.id=t.assignment_id
    left join public.assignment_student_paper_time adj
      on adj.assignment_id=a.id and adj.student_id=t.student_id
    where t.status='in_progress' and a.status in ('published','closed')
      and ((a.kind='homework' and a.status='published') or a.kind='test'
        or (a.kind='paper' and coalesce(adj.answers_released_at,a.questions_released_at) is not null))
      and public.effective_attempt_deadline(t.id) <= now()
    order by t.started_at,t.id limit 100 for update of t skip locked
  loop
    begin
      perform public.finalize_attempt_unchecked(item.id);
      if item.kind <> 'homework' then
        insert into public.attempt_exam_events(attempt_id,event_type) values(item.id,'time_expired');
      end if;
    exception when others then
      raise warning 'Dashboard finalization failed for attempt % (%)',item.id,sqlstate;
    end;
  end loop;

  insert into student_internal.sat_evidence
    select t.id,student_internal.evidence_for(t.id) from public.attempts t
    where t.status='submitted' and not exists (
      select 1 from student_internal.sat_evidence e where e.attempt_id=t.id
    ) limit 100 for update of t skip locked
    on conflict do nothing;
end;
$$;
revoke all on all functions in schema student_internal from public,anon,authenticated;

create extension if not exists pg_cron;
select cron.schedule('jaguar-student-maintenance','* * * * *',
  'select student_internal.maintain_dashboard()');
