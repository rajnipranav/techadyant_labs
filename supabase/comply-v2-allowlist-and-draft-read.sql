-- ComplyOS v2 follow-up migration. NOT YET APPLIED: needs owner approval.
-- 1) Only allow-listed accounts may create a v2 company (same list as v1).
-- 2) Allow-listed accounts may READ draft rules during development so the owner can review the app
--    against the draft rule set. Draft rules are labelled "not yet reviewed" in the UI. Normal users still see published only.
create or replace function public.cv2_is_allowed() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.comply_allowlist where lower(email) = lower(coalesce(auth.jwt() ->> 'email','')));
$$;
revoke all on function public.cv2_is_allowed() from public, anon;
grant execute on function public.cv2_is_allowed() to authenticated;

drop policy co_all on cv2_companies;
create policy co_select on cv2_companies for select to authenticated using (owner_id = auth.uid());
create policy co_update on cv2_companies for update to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy co_delete on cv2_companies for delete to authenticated using (owner_id = auth.uid());
create policy co_insert on cv2_companies for insert to authenticated with check (owner_id = auth.uid() and public.cv2_is_allowed());

drop policy rules_read on cv2_rules;
create policy rules_read on cv2_rules for select to authenticated
  using (review_status = 'published' or public.cv2_is_allowed());
