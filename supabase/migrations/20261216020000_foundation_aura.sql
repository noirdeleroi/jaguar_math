-- Textbook and Today share the same server-graded Foundations slots. Give
-- each one a stable practice ID so the existing daily credit applies across
-- both entry points. This never adds an item to the SAT question bank.
create function student_internal.record_foundation_solve()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.practice_checks(student_id, practice_day, question_id, solved)
  values (new.student_id, (statement_timestamp() at time zone 'America/Bogota')::date,
    md5('foundation:' || new.chapter || ':' || new.slot)::uuid, true)
  on conflict (student_id, practice_day, question_id) do nothing;
  return new;
end;
$$;
revoke all on function student_internal.record_foundation_solve() from public, anon, authenticated;

-- BEFORE INSERT also runs for a correct review on a later day when Today
-- keeps the original lesson credit with ON CONFLICT DO NOTHING. Only the
-- server can write these rows. The placement diagnostic uses slot -1.
create trigger record_foundation_solve before insert on public.foundation_progress
  for each row when (new.slot >= 0)
  execute function student_internal.record_foundation_solve();

-- Recover one credit for each saved correct answer, on its recorded day.
insert into public.practice_checks(student_id, practice_day, question_id, solved)
select student_id, (saved_at at time zone 'America/Bogota')::date,
  md5('foundation:' || chapter || ':' || slot)::uuid, true
from public.foundation_progress where slot >= 0
on conflict (student_id, practice_day, question_id) do nothing;
