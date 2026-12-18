-- ComplyOS v2: access requests (sign-ups waiting for approval). NOT YET APPLIED: needs owner approval.
-- Rows are written only by the server function /api/comply-request and the admin function (service role).
-- Signed-in users may read only their own row. Approving adds the email to public.comply_allowlist.
create table if not exists public.cv2_access_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  email text not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  requested_at timestamptz not null default now(),
  decided_at timestamptz,
  decided_by text,
  admin_notified_at timestamptz
);
create index if not exists cv2_access_requests_status_idx on public.cv2_access_requests (status, requested_at desc);
alter table public.cv2_access_requests enable row level security;
revoke all on public.cv2_access_requests from anon, authenticated;
grant select on public.cv2_access_requests to authenticated;
create policy req_select_own on public.cv2_access_requests for select to authenticated using (user_id = auth.uid());
