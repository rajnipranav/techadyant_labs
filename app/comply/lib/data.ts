import { getSupabase } from '../../lib/supabase';

export type Company = { id: string; organisation_id: string; legal_name: string; cin: string | null; state: string | null; status: string };
export type Obligation = { id: string; company_id: string; title: string; area: string | null; due_date: string | null; status: string; evidence_state: string; source_ref: string | null; evidence_link: string | null };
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
  if (!error && data) await audit(orgId, 'create', 'company', data.id);
  return explain(error);
}

export async function loadObligations(orgId: string) {
  const s = getSupabase(); if (!s) return { rows: [] as Obligation[], error: 'Supabase is not configured.' };
  const { data, error } = await s.from('comply_obligations').select('id,company_id,title,area,due_date,status,evidence_state,source_ref,evidence_link')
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
  if (!error && data) await audit(orgId, 'create', 'obligation', data.id);
  return explain(error);
}

export async function setObligationStatus(orgId: string, id: string, status: string) {
  const s = getSupabase(); if (!s) return 'Supabase is not configured.';
  const { error } = await s.from('comply_obligations').update({ status, updated_at: new Date().toISOString() }).eq('id', id);
  if (!error) await audit(orgId, 'status:' + status, 'obligation', id);
  return explain(error);
}

async function audit(orgId: string, action: string, entityType: string, entityId: string) {
  const s = getSupabase(); if (!s) return;
  const { data } = await s.auth.getUser();
  if (!data.user) return;
  await s.from('comply_audit_log').insert({ organisation_id: orgId, actor_user_id: data.user.id, action, entity_type: entityType, entity_id: entityId });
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
