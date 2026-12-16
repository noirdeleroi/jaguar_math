-- One row per correct textbook answer. The optional placement check occupies its
-- own row so retaking it cannot replace a lesson or affect SAT study history.
create table public.foundation_progress (
  student_id uuid not null references public.profiles(id) on delete cascade,
  chapter text not null,
  slot smallint not null,
  response text not null,
  saved_at timestamptz not null default now(),
  primary key (student_id, chapter, slot),
  constraint foundation_response_shape check (
    (chapter = 'diagnostic-v1' and slot = -1 and response ~ '^[0-3]{8}$')
    or (chapter <> 'diagnostic-v1' and chapter ~ '^[a-z][a-z0-9-]{1,70}$'
        and slot between 0 and 18 and char_length(response) between 1 and 120)
  )
);

alter table public.foundation_progress enable row level security;
revoke all on public.foundation_progress from public, anon, authenticated;
grant select on public.foundation_progress to authenticated;
grant select, insert, update on public.foundation_progress to service_role;

-- Only the server action can write, after grading the response and verifying
-- the student. There is no teacher, classroom or anonymous read policy.
create policy "Read my Foundations progress"
  on public.foundation_progress for select to authenticated
  using (student_id = (select auth.uid()));
