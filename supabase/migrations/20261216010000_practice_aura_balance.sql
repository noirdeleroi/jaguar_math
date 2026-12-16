-- Keep the lifetime total used by badges and purchase checks. Read spending
-- in the same snapshot so the progress bar and shops agree after a purchase.
create function public.my_practice_progress_with_balance() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  progress jsonb := public.my_practice_progress();
  paid bigint;
begin
  select spent into paid from student_internal.aura_spending where student_id = auth.uid();
  return progress || jsonb_build_object(
    'balance', greatest(0, (progress->>'aura')::bigint - coalesce(paid, 0))
  );
end;
$$;

revoke all on function public.my_practice_progress_with_balance() from public, anon;
grant execute on function public.my_practice_progress_with_balance() to authenticated;
