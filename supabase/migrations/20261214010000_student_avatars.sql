-- No backfill needed. Students without a saved look use the starter jaguar.
create table public.student_avatars (
  student_id uuid primary key references public.profiles(id) on delete cascade,
  animal text not null check (animal in ('jaguar','cat','dog','armadillo','vulture','rabbit','chicken','pig','capybara','monkey')),
  outfit text not null check (outfit in ('none','colombia','ruana','coffee','fiesta','santa','snow','elf','hoodie','overalls')),
  hat text not null check (hat in ('none','vueltiao','aguadeno','flower','cap','santa','elf','beanie','crown','bow')),
  extra text not null check (extra in ('none','shades','glasses','hearts','flag','headphones','stars','scarf','bowtie','bag'))
);

alter table public.student_avatars enable row level security;
revoke all on public.student_avatars from public, anon, authenticated;
grant select, insert, update on public.student_avatars to authenticated;

-- The same ownership condition applies to existing rows and proposed values.
create policy "Students manage their own avatar" on public.student_avatars
  for all to authenticated using (
    student_id = (select auth.uid()) and exists (
      select 1 from public.profiles
      where id = (select auth.uid()) and role = 'student' and not must_change_password
    )
  );
