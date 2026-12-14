import { getSupabase } from '../../lib/supabase';

export type Company = { id: string; organisation_id: string; legal_name: string; cin: string | null; state: string | null; status: string };
export type Obligation = { id: string; company_id: string; title: string; area: string | null; due_date: string | null; status: string; evidence_state: string; source_ref: string | null; evidence_link: string | null; reviewer_role: string | null; reviewed_at: string | null; review_note: string | null };
export type Org = { id: string; name: string; slug: string };

export const STATUS_LABELS: Record<string, string> = {
  not_started: 'Not started', in_progress: 'In progress', ready_to_review: 'Ready to review', complete: 'Complete',
};

const NOT_SET_UP = 'ComplyOS database tables are not set up yet (migration pending review).';
export function explain(err: { message: string; code?: string } | null): string | null {
  if (!err) return null;
  if (err.code === '42P01' || /relation .* does not exist|schema cache/i.test(err.message)) return NOT_SET_UP;
  return err.message;
}

/** Current user's organisations (RLS limits this to memberships). */
export async function loadOrgs(): Promise<{ orgs: Org[]; error: string | null }> {
  const s = getSupabase(); if (!s) return { orgs: [], error: 'Supabase is not configured.' };
  const { data, error } = await s.from('comply_organisations').select('id,name,slug').order('created_at');
  return { orgs: (data as Org[]) ?? [], error: explain(error) };
}

export async function createOrg(name: string): Promise<string | null> {
  const s = getSupabase(); if (!s) return 'Supabase is not configured.';
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) + '-' + Math.random().toString(36).slice(2, 6);
  const { error } = await s.rpc('comply_create_organisation', { p_name: name, p_slug: slug });
  return explain(error);
}

export async function loadCompanies(orgId: string) {
  const s = getSupabase(); if (!s) return { rows: [] as Company[], error: 'Supabase is not configured.' };
  const { data, error } = await s.from('comply_companies').select('id,organisation_id,legal_name,cin,state,status').eq('organisation_id', orgId).order('created_at');
  return { rows: (data as Company[]) ?? [], error: explain(error) };
}

export async function addCompany(orgId: string, v: { legal_name: string; cin?: string; state?: string }) {
  const s = getSupabase(); if (!s) return 'Supabase is not configured.';
  const { data, error } = await s.from('comply_companies')
    .insert({ organisation_id: orgId, legal_name: v.legal_name, cin: v.cin || null, state: v.state || null }).select('id').single();
  if (!error && data) await audit(orgId, 'create', 'company', data.id, { company_id: data.id, label: v.legal_name });
  return explain(error);
}

export async function loadObligations(orgId: string) {
  const s = getSupabase(); if (!s) return { rows: [] as Obligation[], error: 'Supabase is not configured.' };
  const { data, error } = await s.from('comply_obligations').select('id,company_id,title,area,due_date,status,evidence_state,source_ref,evidence_link,reviewer_role,reviewed_at,review_note')
    .eq('organisation_id', orgId).order('due_date', { ascending: true, nullsFirst: false });
  return { rows: (data as Obligation[]) ?? [], error: explain(error) };
}

export async function addObligation(orgId: string, companyId: string, v: { title: string; area?: string; due_date?: string; source_ref?: string; evidence_link?: string }) {
  const s = getSupabase(); if (!s) return 'Supabase is not configured.';
  // evidence_state starts 'unsourced'; it becomes 'pending' only if a source reference is supplied. Never 'verified' automatically.
  const { data, error } = await s.from('comply_obligations').insert({
    organisation_id: orgId, company_id: companyId, title: v.title, area: v.area || null,
    due_date: v.due_date || null, source_ref: v.source_ref || null, evidence_link: v.evidence_link?.trim() || null, evidence_state: v.source_ref ? 'pending' : 'unsourced',
  }).select('id').single();
  if (!error && data) await audit(orgId, 'create', 'obligation', data.id, { company_id: companyId, label: v.title });
  return explain(error);
}

export async function setObligationStatus(orgId: string, id: string, status: string, meta?: { company_id: string; label: string }) {
  const s = getSupabase(); if (!s) return 'Supabase is not configured.';
  const { error } = await s.from('comply_obligations').update({ status, updated_at: new Date().toISOString() }).eq('id', id);
  if (!error) await audit(orgId, 'status:' + status, 'obligation', id, meta);
  return explain(error);
}

async function audit(orgId: string, action: string, entityType: string, entityId: string, meta?: { company_id: string; label: string }) {
  const s = getSupabase(); if (!s) return;
  const { data } = await s.auth.getUser();
  if (!data.user) return;
  await s.from('comply_audit_log').insert({ organisation_id: orgId, actor_user_id: data.user.id, action, entity_type: entityType, entity_id: entityId, metadata: meta ?? null });
}


/** Local calendar date as YYYY-MM-DD (due dates are plain dates, compared as strings). */
export function todayISO(d = new Date()): string {
  const m = String(d.getMonth() + 1).padStart(2, '0'), day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}
export function daysUntil(iso: string, from = new Date()): number {
  const [y, m, d] = iso.split('-').map(Number);
  const a = Date.UTC(y, m - 1, d), b = Date.UTC(from.getFullYear(), from.getMonth(), from.getDate());
  return Math.round((a - b) / 86400000);
}
/** Human label and pill class for an obligation's due date. */
export function dueLabel(iso: string | null): { text: string; cls: string } {
  if (!iso) return { text: 'No date', cls: '' };
  const n = daysUntil(iso);
  if (n < 0) return { text: `Overdue by ${-n} day${n === -1 ? '' : 's'}`, cls: 'overdue' };
  if (n === 0) return { text: 'Due today', cls: 'soon' };
  if (n <= 30) return { text: `Due in ${n} day${n === 1 ? '' : 's'}`, cls: 'soon' };
  return { text: `Due in ${n} days`, cls: '' };
}
export const EVIDENCE_LABELS: Record<string, string> = { unsourced: 'Unsourced', pending: 'Pending review', verified: 'Verified' };

/** Only plain http(s) links are ever rendered as links. */
export function safeLink(u: string | null): string | null {
  if (!u) return null;
  try { const x = new URL(u); return x.protocol === 'https:' || x.protocol === 'http:' ? x.href : null; } catch { return null; }
}

export type Director = { id: string; company_id: string; full_name: string; din: string | null; status: string };
export type Registration = { id: string; company_id: string; registration_type: string; registration_number: string | null; verified_at: string | null };
export const REGISTRATION_TYPES = ['GST', 'PAN', 'TAN', 'Udyam (MSME)', 'EPF', 'ESI', 'Shops and Establishment', 'Professional tax', 'Other'];

export async function loadDirectors(orgId: string, companyId: string) {
  const s = getSupabase(); if (!s) return { rows: [] as Director[], error: 'Supabase is not configured.' };
  const { data, error } = await s.from('comply_directors').select('id,company_id,full_name,din,status').eq('organisation_id', orgId).eq('company_id', companyId).order('created_at');
  return { rows: (data as Director[]) ?? [], error: explain(error) };
}
export async function addDirector(orgId: string, companyId: string, v: { full_name: string; din?: string }) {
  const din = (v.din ?? '').trim();
  if (din && !/^\d{8}$/.test(din)) return 'A DIN is 8 digits. Leave it blank if you do not have it yet.';
  const s = getSupabase(); if (!s) return 'Supabase is not configured.';
  const { data, error } = await s.from('comply_directors').insert({ organisation_id: orgId, company_id: companyId, full_name: v.full_name.trim(), din: din || null }).select('id').single();
  if (!error && data) await audit(orgId, 'create', 'director', data.id, { company_id: companyId, label: v.full_name.trim() });
  return explain(error);
}
export async function removeDirector(orgId: string, id: string, meta?: { company_id: string; label: string }) {
  const s = getSupabase(); if (!s) return 'Supabase is not configured.';
  const { error } = await s.from('comply_directors').delete().eq('id', id);
  if (!error) await audit(orgId, 'delete', 'director', id, meta);
  return explain(error);
}

export async function loadRegistrations(orgId: string, companyId: string) {
  const s = getSupabase(); if (!s) return { rows: [] as Registration[], error: 'Supabase is not configured.' };
  const { data, error } = await s.from('comply_registrations').select('id,company_id,registration_type,registration_number,verified_at').eq('organisation_id', orgId).eq('company_id', companyId).order('created_at');
  return { rows: (data as Registration[]) ?? [], error: explain(error) };
}
export async function addRegistration(orgId: string, companyId: string, v: { registration_type: string; registration_number?: string }) {
  const s = getSupabase(); if (!s) return 'Supabase is not configured.';
  // verified_at is never set here: a registration stays "not verified" until a person with a source reviews it.
  const { data, error } = await s.from('comply_registrations').insert({ organisation_id: orgId, company_id: companyId, registration_type: v.registration_type, registration_number: v.registration_number?.trim() || null }).select('id').single();
  if (!error && data) await audit(orgId, 'create', 'registration', data.id, { company_id: companyId, label: v.registration_type });
  return explain(error);
}
export async function removeRegistration(orgId: string, id: string, meta?: { company_id: string; label: string }) {
  const s = getSupabase(); if (!s) return 'Supabase is not configured.';
  const { error } = await s.from('comply_registrations').delete().eq('id', id);
  if (!error) await audit(orgId, 'delete', 'registration', id, meta);
  return explain(error);
}

export type Activity = { id: string; actor_user_id: string | null; action: string; entity_type: string; created_at: string; metadata: { label?: string } | null };
export async function loadActivity(orgId: string, companyId: string) {
  const s = getSupabase(); if (!s) return { rows: [] as Activity[], me: '', error: 'Supabase is not configured.' };
  const { data: u } = await s.auth.getUser();
  const { data, error } = await s.from('comply_audit_log').select('id,actor_user_id,action,entity_type,created_at,metadata')
    .eq('organisation_id', orgId).eq('metadata->>company_id', companyId).order('created_at', { ascending: false }).limit(100);
  return { rows: (data as Activity[]) ?? [], me: u.user?.id ?? '', error: explain(error) };
}
export function describeActivity(a: Activity): string {
  const what = a.metadata?.label ? `“${a.metadata.label}”` : 'an item';
  const kind: Record<string, string> = { company: 'company', obligation: 'obligation', director: 'director', registration: 'registration' };
  const k = kind[a.entity_type] ?? a.entity_type;
  if (a.action === 'create') return `Added ${k} ${what}`;
  if (a.action === 'delete') return `Removed ${k} ${what}`;
  if (a.action === 'edit-source') return `Edited source or date of ${what}`;
  if (a.action.startsWith('review:')) { const [, dec, role] = a.action.split(':'); return `${dec === 'verify' ? 'Marked as reviewed' : 'Withdrew review of'} ${what} (${role === 'professional' ? 'professional' : role + ', self-review'})`; }
  if (a.action.startsWith('status:')) return `Set ${what} to ${STATUS_LABELS[a.action.slice(7)] ?? a.action.slice(7)}`;
  return `${a.action} ${k} ${what}`;
}

export async function updateObligationSource(orgId: string, o: Obligation, v: { source_ref: string; evidence_link: string; due_date: string }) {
  const s = getSupabase(); if (!s) return 'Supabase is not configured.';
  const { error } = await s.from('comply_obligations').update({
    source_ref: v.source_ref.trim() || null, evidence_link: v.evidence_link.trim() || null, due_date: v.due_date || null, updated_at: new Date().toISOString(),
  }).eq('id', o.id);
  if (!error) await audit(orgId, 'edit-source', 'obligation', o.id, { company_id: o.company_id, label: o.title });
  return explain(error);
}

/** Review is a database function: only it can set Verified. decision: 'verify' | 'unverify'. */
export async function reviewObligation(id: string, decision: 'verify' | 'unverify', note: string) {
  const s = getSupabase(); if (!s) return 'Supabase is not configured.';
  const { error } = await s.rpc('comply_review_obligation', { p_id: id, p_decision: decision, p_note: note || null });
  return explain(error);
}
export async function myRole(orgId: string): Promise<string | null> {
  const s = getSupabase(); if (!s) return null;
  const { data } = await s.rpc('comply_role_in', { org: orgId });
  return (data as string | null) ?? null;
}
export const REVIEWER_LABEL: Record<string, string> = { professional: 'a professional', owner: 'the owner (self-review)', admin: 'an admin (self-review)' };
