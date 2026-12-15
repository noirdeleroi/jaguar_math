-- Paper attempts exist as soon as a student enters the waiting room. Their
-- expires_at stays null until answer entry, sometimes even after the class ends.
create or replace function student_internal.duel_eligible(s uuid) returns boolean
language sql stable security invoker set search_path = '' as $$
  select exists (select from public.profiles where id = s and role = 'student' and not must_change_password)
    and not exists (
      select from public.attempts a
      join public.assignments t on t.id = a.assignment_id
      left join public.assignment_student_paper_time p
        on p.assignment_id = t.id and p.student_id = a.student_id
      where a.student_id = s and a.status = 'in_progress' and t.exam_mode and t.status = 'published'
        and case
          when t.kind <> 'paper' then coalesce(public.effective_attempt_deadline(a.id) > now(), true)
          when t.paper_scan_enabled then false
          when a.expires_at is not null then a.expires_at > now()
          -- Match get_my_paper_session_state for individual releases and extra time.
          when coalesce(p.answers_released_at, t.questions_released_at) is not null then
            coalesce(p.answers_released_at, t.questions_released_at)
              + make_interval(secs => greatest(10, t.paper_answer_duration_seconds + coalesce(p.adjustment_seconds, 0))) > now()
          when t.paper_writing_paused_at is not null then true
          -- Keep the secure waiting room and the gap before answer release
          -- protected through the school day, even if the writing clock hits 0.
          else greatest(a.started_at, t.paper_started_at, t.paper_writing_ends_at)
            >= date_trunc('day', now(), 'America/Bogota')
        end
    );
$$;

-- Solo play and comebacks use the same check as duel and class sync.
create function public.math_battle_eligible(p_student uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select student_internal.duel_eligible(p_student);
$$;
revoke all on function public.math_battle_eligible(uuid) from public, anon, authenticated;
grant execute on function public.math_battle_eligible(uuid) to service_role;
