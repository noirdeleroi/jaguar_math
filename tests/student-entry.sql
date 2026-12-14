-- Run with psql -v ON_ERROR_STOP=1 against an isolated migrated database.
-- All identities and assignments in this test are synthetic and rolled back.
begin;
do $$
declare
  teacher uuid := gen_random_uuid();
  student uuid := gen_random_uuid();
  other_student uuid := gen_random_uuid();
  classroom uuid := gen_random_uuid();
  work uuid := gen_random_uuid();
  question uuid := gen_random_uuid();
  skill uuid := gen_random_uuid();
  attempt uuid := gen_random_uuid();
  result jsonb;
begin
  insert into auth.users(id,email) select id,id::text||'@example.invalid'
    from unnest(array[teacher,student,other_student]) id;
  update public.profiles set role=case when id=teacher then 'teacher' else 'student' end,
    must_change_password=false where id in (student,teacher,other_student);
  insert into public.classes(id,name,grade_level,academic_year,teacher_id)
    values(classroom,classroom::text,11,'2026-27',teacher);
  insert into public.class_members(class_id,student_id) values(classroom,student);
  insert into public.skills(id,code,domain,subdomain,name,sort_order)
    values(skill,skill::text,'Algebra','Lines','Example',1);
  insert into public.questions(id,prompt,type,difficulty,created_by)
    values(question,'Test question','numeric',2,teacher);
  insert into public.question_keys(question_id,correct_answer) values(question,'42');
  insert into public.question_skills(question_id,skill_id,is_primary) values(question,skill,true);
  insert into public.assignments(id,title,kind,due_at,created_by)
    values(work,'Example','homework',now()+interval '1 day',teacher);
  insert into public.assignment_classes(assignment_id,class_id) values(work,classroom);
  insert into public.assignment_questions(assignment_id,question_id,position) values(work,question,1);
  update public.assignments set status='published' where id=work;
  insert into public.attempts(id,assignment_id,student_id,attempt_number) values(attempt,work,student,1);
  insert into public.attempt_questions(attempt_id,question_id,position,slot_position,points)
    values(attempt,question,1,1,1);
  insert into public.responses(attempt_id,question_id,student_answer) values(attempt,question,'42');
  perform set_config('request.jwt.claim.sub',other_student::text,true);
  assert public.student_assignment_list()->'assignments'='[]'::jsonb;
  assert public.student_dashboard_details()->>'currentTopic' is null;
  begin
    perform public.student_sat_summary(student);
    raise exception 'Other student could read evidence';
  exception when insufficient_privilege then null; end;
  perform set_config('request.jwt.claim.sub',student::text,true);
  result := public.student_assignment_list();
  assert result#>>'{assignments,0,attempts,0,answered_count}'='1';
  assert result::text not like '%student_answer%';
  perform student_internal.maintain_dashboard();
  assert (select status='in_progress' from public.attempts where id=attempt);
  update public.assignments set due_at=now()-interval '1 minute' where id=work;
  perform student_internal.maintain_dashboard();
  assert (select status='submitted' from public.attempts where id=attempt);
  assert exists(select 1 from student_internal.sat_evidence where attempt_id=attempt);
  assert public.student_sat_summary(student)#>>'{evidence,0,earned}'='1';
  update public.responses set points_awarded=0,is_correct=false where attempt_id=attempt;
  assert public.student_sat_summary(student)#>>'{evidence,0,earned}'='0';
  perform student_internal.maintain_dashboard();
  assert public.student_sat_summary(student)#>>'{evidence,0,earned}'='0';
  delete from public.class_members where class_id=classroom and student_id=student;
  assert public.student_sat_summary(student)->'evidence'='[]'::jsonb;
  assert public.student_assignment_list()->'assignments'='[]'::jsonb;
  assert not has_function_privilege('anon','public.student_assignment_list()','execute');
  assert not has_schema_privilege('authenticated','student_internal','usage');
end;
$$;
rollback;
