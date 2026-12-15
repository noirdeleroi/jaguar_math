-- Keep only the daily net change, privately accessible to the class teacher.
create table public.classroom_topic_classwork_history (
  week_id uuid not null references public.classroom_weeks(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  change_date date not null,
  total_change numeric not null,
  primary key (week_id, student_id, change_date)
);

alter table public.classroom_topic_classwork_history enable row level security;
revoke all on public.classroom_topic_classwork_history from public, anon, authenticated;
grant select on public.classroom_topic_classwork_history to authenticated;
create policy "classwork history: teachers read owned classes"
on public.classroom_topic_classwork_history for select to authenticated
using (exists (
  select 1 from public.classroom_weeks topic
  join public.classes classroom on classroom.id = topic.class_id
  where topic.id = classroom_topic_classwork_history.week_id
    and classroom.teacher_id = auth.uid()
));

create function public.record_classwork_grade_change()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  v_previous numeric;
  v_change numeric;
begin
  if TG_OP = 'INSERT' then
    select classwork_default_grade into v_previous from public.classroom_weeks where id = new.week_id;
  else
    v_previous := old.grade;
  end if;
  v_change := new.grade - v_previous;
  if v_change <> 0 then
    insert into public.classroom_topic_classwork_history (week_id, student_id, change_date, total_change)
    values (new.week_id, new.student_id, (statement_timestamp() at time zone 'America/Bogota')::date, v_change)
    on conflict (week_id, student_id, change_date) do update
      set total_change = classroom_topic_classwork_history.total_change + excluded.total_change;
  end if;
  return new;
end;
$$;
revoke all on function public.record_classwork_grade_change() from public, anon, authenticated;
create trigger classroom_topic_classwork_grades_record_change
after insert or update of grade on public.classroom_topic_classwork_grades
for each row execute function public.record_classwork_grade_change();

-- Apply quick adjustments atomically, including when multiple tabs are open.
create function public.adjust_classwork_grade(p_week_id uuid, p_student_id uuid, p_delta numeric)
returns numeric language plpgsql security invoker set search_path = public as $$
declare
  v_default numeric;
  v_grade numeric;
begin
  if p_delta is null or p_delta not in (-1, 1) then
    raise exception 'Choose a one-point classwork adjustment';
  end if;
  select topic.classwork_default_grade into v_default
  from public.classroom_weeks topic
  join public.classes classroom on classroom.id = topic.class_id
  join public.class_members member on member.class_id = classroom.id
  where topic.id = p_week_id and member.student_id = p_student_id
    and classroom.teacher_id = auth.uid() and topic.grading_mode = 'classwork';
  if not found then raise exception 'That topic or student is not available in this class'; end if;

  -- Materialize the default without recording a change, then lock the grade row.
  insert into public.classroom_topic_classwork_grades (week_id, student_id, grade, updated_by)
  values (p_week_id, p_student_id, v_default, auth.uid())
  on conflict (week_id, student_id) do nothing;
  update public.classroom_topic_classwork_grades
  set grade = greatest(0, least(100, grade + p_delta)), updated_by = auth.uid()
  where week_id = p_week_id and student_id = p_student_id
  returning grade into v_grade;
  return v_grade;
end;
$$;
revoke all on function public.adjust_classwork_grade(uuid, uuid, numeric) from public, anon;
grant execute on function public.adjust_classwork_grade(uuid, uuid, numeric) to authenticated;
