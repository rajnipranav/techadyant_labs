-- ComplyOS India — development-phase schema for the existing Techadyant Supabase project.
-- STATUS: DRAFT FOR REVIEW. NOT APPLIED. Run in the Supabase SQL editor only after review.
-- All objects are prefixed comply_ so nothing existing is touched. Re-runnable (IF NOT EXISTS / OR REPLACE).
--
-- Access model (dev phase): only emails in comply_allowlist can create an organisation.
-- Everyone else sees nothing. Tenancy: every row belongs to an organisation; RLS checks membership.

create extension if not exists pgcrypto;

-- ───────────── tables ─────────────
create table if not exists public.comply_allowlist (
  email text primary key,
  note  text,
  created_at timestamptz not null default now()
);

create table if not exists public.comply_organisations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.comply_members (
  id uuid primary key default gen_random_uuid(),
  organisation_id uuid not null references public.comply_organisations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('owner','admin','member','professional')),
  created_at timestamptz not null default now(),
  unique (organisation_id, user_id)
);

create table if not exists public.comply_companies (
  id uuid primary key default gen_random_uuid(),
  organisation_id uuid not null references public.comply_organisations(id) on delete cascade,
  legal_name text not null,
  cin text,
  state text,
  incorporation_date date,
  status text not null default 'onboarding' check (status in ('onboarding','active','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists comply_companies_org on public.comply_companies(organisation_id);

create table if not exists public.comply_directors (
  id uuid primary key default gen_random_uuid(),
  organisation_id uuid not null references public.comply_organisations(id) on delete cascade,
  company_id uuid not null references public.comply_companies(id) on delete cascade,
  full_name text not null,
  din text,
  status text not null default 'active',
  created_at timestamptz not null default now()
);

create table if not exists public.comply_registrations (
  id uuid primary key default gen_random_uuid(),
  organisation_id uuid not null references public.comply_organisations(id) on delete cascade,
  company_id uuid not null references public.comply_companies(id) on delete cascade,
  registration_type text not null,
  registration_number text,
  verified_at timestamptz,          -- null = not verified; never assume
  created_at timestamptz not null default now()
);

create table if not exists public.comply_obligations (
  id uuid primary key default gen_random_uuid(),
  organisation_id uuid not null references public.comply_organisations(id) on delete cascade,
  company_id uuid not null references public.comply_companies(id) on delete cascade,
  title text not null,
  area text,
  due_date date,
  status text not null default 'not_started'
    check (status in ('not_started','in_progress','ready_to_review','complete')),
  evidence_state text not null default 'unsourced'
    check (evidence_state in ('unsourced','pending','verified')),
  source_ref text,                  -- where the rule/date comes from; required before 'verified'
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists comply_obligations_company on public.comply_obligations(company_id, due_date);

create table if not exists public.comply_documents (
  id uuid primary key default gen_random_uuid(),
  organisation_id uuid not null references public.comply_organisations(id) on delete cascade,
  company_id uuid not null references public.comply_companies(id) on delete cascade,
  name text not null,
  storage_key text not null,        -- opaque key; bytes live in R2, served by signed URL only
  mime_type text,
  created_at timestamptz not null default now()
);

-- append-only: insert + select policies only (no update/delete policies)
create table if not exists public.comply_audit_log (
  id uuid primary key default gen_random_uuid(),
  organisation_id uuid not null references public.comply_organisations(id) on delete cascade,
  actor_user_id uuid references auth.users(id),
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb,
  created_at timestamptz not null default now()
);

-- ───────────── helpers (security definer avoids RLS recursion) ─────────────
create or replace function public.comply_role_in(org uuid)
returns text language sql stable security definer set search_path = public as $$
  select role from public.comply_members where organisation_id = org and user_id = auth.uid()
$$;

create or replace function public.comply_is_member(org uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists(select 1 from public.comply_members where organisation_id = org and user_id = auth.uid())
$$;

create or replace function public.comply_can_manage(org uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce(public.comply_role_in(org) in ('owner','admin'), false)
$$;

-- Dev-phase gate: only allow-listed emails can create an organisation.
create or replace function public.comply_create_organisation(p_name text, p_slug text)
returns uuid language plpgsql security definer set search_path = public as $$
declare v_org uuid; v_email text := lower(coalesce(auth.jwt() ->> 'email',''));
begin
  if auth.uid() is null then raise exception 'Sign in required'; end if;
  if not exists (select 1 from public.comply_allowlist where lower(email) = v_email) then
    raise exception 'ComplyOS is in private development; this account is not on the allow-list';
  end if;
  insert into public.comply_organisations(name, slug, created_by) values (p_name, p_slug, auth.uid())
    returning id into v_org;
  insert into public.comply_members(organisation_id, user_id, role) values (v_org, auth.uid(), 'owner');
  insert into public.comply_audit_log(organisation_id, actor_user_id, action, entity_type, entity_id)
    values (v_org, auth.uid(), 'create', 'organisation', v_org);
  return v_org;
end $$;

-- ───────────── RLS ─────────────
alter table public.comply_allowlist     enable row level security;  -- no policies: service role only
alter table public.comply_organisations enable row level security;
alter table public.comply_members       enable row level security;
alter table public.comply_companies     enable row level security;
alter table public.comply_directors     enable row level security;
alter table public.comply_registrations enable row level security;
alter table public.comply_obligations   enable row level security;
alter table public.comply_documents     enable row level security;
alter table public.comply_audit_log     enable row level security;

drop policy if exists comply_org_select on public.comply_organisations;
create policy comply_org_select on public.comply_organisations for select using (public.comply_is_member(id));
drop policy if exists comply_org_update on public.comply_organisations;
create policy comply_org_update on public.comply_organisations for update using (public.comply_can_manage(id));

drop policy if exists comply_members_select on public.comply_members;
create policy comply_members_select on public.comply_members for select using (public.comply_is_member(organisation_id));
drop policy if exists comply_members_manage on public.comply_members;
create policy comply_members_manage on public.comply_members for all
  using (public.comply_can_manage(organisation_id)) with check (public.comply_can_manage(organisation_id));

-- Company-scoped tables share one pattern: members read; owner/admin write.
-- (Day-to-day 'member' write access and professional assignment scoping come in roadmap step 2/5.)
do $$
declare t text;
begin
  foreach t in array array['comply_companies','comply_directors','comply_registrations','comply_obligations','comply_documents']
  loop
    execute format('drop policy if exists %I on public.%I', t||'_select', t);
    execute format('create policy %I on public.%I for select using (public.comply_is_member(organisation_id))', t||'_select', t);
    execute format('drop policy if exists %I on public.%I', t||'_write', t);
    execute format('create policy %I on public.%I for all using (public.comply_can_manage(organisation_id)) with check (public.comply_can_manage(organisation_id))', t||'_write', t);
  end loop;
end $$;

drop policy if exists comply_audit_select on public.comply_audit_log;
create policy comply_audit_select on public.comply_audit_log for select using (public.comply_is_member(organisation_id));
drop policy if exists comply_audit_insert on public.comply_audit_log;
create policy comply_audit_insert on public.comply_audit_log for insert
  with check (public.comply_is_member(organisation_id) and actor_user_id = auth.uid());

-- Table privileges: signed-in users only; anon gets nothing.
revoke all on public.comply_allowlist, public.comply_organisations, public.comply_members, public.comply_companies,
  public.comply_directors, public.comply_registrations, public.comply_obligations, public.comply_documents,
  public.comply_audit_log from anon;
grant select, insert, update, delete on public.comply_organisations, public.comply_members, public.comply_companies,
  public.comply_directors, public.comply_registrations, public.comply_obligations, public.comply_documents to authenticated;
grant select, insert on public.comply_audit_log to authenticated;
revoke all on public.comply_allowlist from authenticated;
grant execute on function public.comply_create_organisation(text, text) to authenticated;

-- To allow yourself in (SQL editor, service role):
--   insert into public.comply_allowlist(email, note) values ('you@example.com', 'owner');
