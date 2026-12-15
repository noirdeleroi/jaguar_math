create policy "sat bank: teachers read published questions" on public.questions
  for select to authenticated using (public.is_teacher() and exists (
    select 1 from public.sat_bank_items where question_id = questions.id and state = 'published'
  ));
