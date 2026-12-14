import { getSupabase } from '../../lib/supabase';
import type { Event, Profile, Relief, Rule } from './engine';

export type Company = Profile & { id: string; legal_name: string; registered_state: string; cin: string | null };
export type RuleRow = Rule & { plain_summary: string; how_to: string | null; form_name: string | null; review_status: string; source_id: string };
export type Source = { id: string; title: string; issuer: string; doc_ref: string | null; url: string | null; confidence: string; checked_on: string };
export type Stored = { id: string; rule_id: string; period_key: string; status: string; founder_confirmed: boolean; completed_on: string | null; note: string | null; evidence_link: string | null };
export type Change = { id: string; rule_code: string; changed_on: string; summary: string };
export type Person = { id: string; full_name: string; role: string; din: string | null; last_kyc_on: string | null };

const NOT_SET_UP = 'ComplyOS v2 tables are not set up yet.';
const msg = (e: { message: string; code?: string } | null) => !e ? null : e.code === '42P01' ? NOT_SET_UP : e.message;

export async function loadCompany(): Promise<{ company: Company | null; error: string | null }> {
  const s = getSupabase(); if (!s) return { company: null, error: 'Supabase is not configured.' };
  const { data, error } = await s.from('cv2_companies').select('*').limit(1).maybeSingle();
  return { company: (data as Company) ?? null, error: msg(error) };
}
export async function saveCompany(userId: string, c: Partial<Company> & { legal_name: string }, id?: string) {
  const s = getSupabase(); if (!s) return 'Supabase is not configured.';
  const q = id ? s.from('cv2_companies').update({ ...c, updated_at: new Date().toISOString() }).eq('id', id)
              : s.from('cv2_companies').insert({ ...c, owner_id: userId });
  const { error } = await q; return msg(error);
}
export async function loadAll(companyId: string) {
  const s = getSupabase(); if (!s) return null;
  const [rules, reliefs, events, stored, sources, changes, people] = await Promise.all([
    s.from('cv2_rules').select('*'), s.from('cv2_rule_reliefs').select('*'),
    s.from('cv2_events').select('*').eq('company_id', companyId), s.from('cv2_obligations').select('*').eq('company_id', companyId),
    s.from('cv2_rule_sources').select('*'), s.from('cv2_rule_changes').select('*').order('changed_on', { ascending: false }),
    s.from('cv2_people').select('*').eq('company_id', companyId).order('full_name'),
  ]);
  return { rules: (rules.data ?? []) as RuleRow[], reliefs: (reliefs.data ?? []) as Relief[], events: (events.data ?? []) as Event[],
    stored: (stored.data ?? []) as Stored[], sources: (sources.data ?? []) as Source[], changes: (changes.data ?? []) as Change[], people: (people.data ?? []) as Person[],
    error: msg(rules.error || events.error || stored.error) };
}
export async function recordEvent(companyId: string, e: { event_type: string; happened_on: string; period_key?: string | null; note?: string }) {
  const s = getSupabase(); if (!s) return 'Supabase is not configured.';
  const { error } = await s.from('cv2_events').insert({ company_id: companyId, ...e }); return msg(error);
}
export async function saveObligation(companyId: string, it: { rule_id: string; period_key: string; due_on: string | null; due_explained: string; needs_professional: boolean }, patch: Partial<Stored>) {
  const s = getSupabase(); if (!s) return 'Supabase is not configured.';
  const { error } = await s.from('cv2_obligations').upsert(
    { company_id: companyId, rule_id: it.rule_id, period_key: it.period_key, due_on: it.due_on, due_explained: it.due_explained, needs_professional: it.needs_professional, ...patch },
    { onConflict: 'company_id,rule_id,period_key' });
  return msg(error);
}
export async function addPerson(companyId: string, p: { full_name: string; role: string; last_kyc_on?: string | null }) {
  const s = getSupabase(); if (!s) return 'Supabase is not configured.';
  const { error } = await s.from('cv2_people').insert({ company_id: companyId, ...p }); return msg(error);
}
export async function logAction(companyId: string, userId: string, action: string, detail: object) {
  const s = getSupabase(); if (!s) return;
  await s.from('cv2_audit_log').insert({ company_id: companyId, actor_id: userId, action, detail });
}
