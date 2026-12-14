-- ComplyOS: evidence review flow. Verified can be set ONLY by comply_review_obligation (a person, with a source on file).
alter table public.comply_obligations
  add column if not exists reviewed_by uuid references auth.users(id),
  add column if not exists reviewed_at timestamptz,
  add column if not exists reviewer_role text,
  add column if not exists review_note text;

-- Direct writes can never set Verified or review fields. State is derived from the source.
create or replace function public.comply_obligation_guard() returns trigger language plpgsql set search_path = public as $$
declare in_review boolean := coalesce(current_setting('comply.review', true), '') = 'on';
begin
  if in_review then return new; end if;
  if tg_op = 'INSERT' then
    new.reviewed_by := null; new.reviewed_at := null; new.reviewer_role := null; new.review_note := null;
    new.evidence_state := case when coalesce(btrim(new.source_ref),'') <> '' then 'pending' else 'unsourced' end;
    return new;
  end if;
  new.reviewed_by := old.reviewed_by; new.reviewed_at := old.reviewed_at; new.reviewer_role := old.reviewer_role; new.review_note := old.review_note;
  if old.evidence_state = 'verified'
     and (new.source_ref is not distinct from old.source_ref and new.due_date is not distinct from old.due_date and new.title is not distinct from old.title) then
    new.evidence_state := 'verified';          -- unrelated edits (status) keep the review
  else
    new.evidence_state := case when coalesce(btrim(new.source_ref),'') <> '' then 'pending' else 'unsourced' end;
    new.reviewed_by := null; new.reviewed_at := null; new.reviewer_role := null; new.review_note := null;   -- source/date changed: review no longer applies
  end if;
  return new;
end $$;
drop trigger if exists comply_obligation_guard on public.comply_obligations;
create trigger comply_obligation_guard before insert or update on public.comply_obligations
  for each row execute function public.comply_obligation_guard();

-- p_decision: 'verify' | 'unverify'. Allowed roles: professional, owner, admin (owner/admin reviews are labelled as self-review in the app).
create or replace function public.comply_review_obligation(p_id uuid, p_decision text, p_note text default null)
returns void language plpgsql security definer set search_path = public as $$
declare o public.comply_obligations; r text;
begin
  if auth.uid() is null then raise exception 'Sign in required'; end if;
  select * into o from public.comply_obligations where id = p_id;
  if not found then raise exception 'Obligation not found'; end if;
  r := public.comply_role_in(o.organisation_id);
  if r is null or r not in ('professional','owner','admin') then raise exception 'Not allowed to review'; end if;
  perform set_config('comply.review', 'on', true);
  if p_decision = 'verify' then
    if coalesce(btrim(o.source_ref),'') = '' then raise exception 'Add a source before review'; end if;
    update public.comply_obligations set evidence_state='verified', reviewed_by=auth.uid(), reviewed_at=now(), reviewer_role=r,
      review_note=nullif(btrim(coalesce(p_note,'')),''), updated_at=now() where id = p_id;
  elsif p_decision = 'unverify' then
    update public.comply_obligations set evidence_state=case when coalesce(btrim(o.source_ref),'')<>'' then 'pending' else 'unsourced' end,
      reviewed_by=null, reviewed_at=null, reviewer_role=null, review_note=null, updated_at=now() where id = p_id;
  else raise exception 'Unknown decision'; end if;
  perform set_config('comply.review', 'off', true);
  insert into public.comply_audit_log(organisation_id, actor_user_id, action, entity_type, entity_id, metadata)
    values (o.organisation_id, auth.uid(), 'review:' || p_decision || ':' || r, 'obligation', p_id, jsonb_build_object('company_id', o.company_id, 'label', o.title));
end $$;
revoke execute on function public.comply_review_obligation(uuid, text, text), public.comply_obligation_guard() from public, anon;
grant execute on function public.comply_review_obligation(uuid, text, text) to authenticated;
