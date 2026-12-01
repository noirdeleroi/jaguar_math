-- Report comments are private teacher records, separate from grade overrides.
create table public.classroom_trimester_comments (
  class_id uuid not null references public.classes(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  trimester smallint not null check (trimester between 1 and 3),
  body text not null check (char_length(btrim(body)) between 1 and 1200),
  updated_at timestamptz not null default now(),
  primary key (class_id, student_id, trimester)
);

alter table public.classroom_trimester_comments enable row level security;
revoke all on public.classroom_trimester_comments from public, anon, authenticated;
grant select, insert, update on public.classroom_trimester_comments to authenticated;

create policy "trimester comments: class teacher only"
on public.classroom_trimester_comments for all to authenticated
using (exists (
  select 1 from public.classes classroom
  where classroom.id = classroom_trimester_comments.class_id
    and classroom.teacher_id = auth.uid()
))
with check (exists (
  select 1 from public.classes classroom
  join public.class_members member on member.class_id = classroom.id
  where classroom.id = classroom_trimester_comments.class_id
    and classroom.teacher_id = auth.uid()
    and member.student_id = classroom_trimester_comments.student_id
));
