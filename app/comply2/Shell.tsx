'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useAuth } from '../components/AuthProvider';
import { getSupabase } from '../lib/supabase';
import { loadAll, loadCompany, type Change, type Company, type Person, type RuleRow, type Source, type Stored } from './lib/data';
import { generate, marker, urgency, type Confidence, type Event, type Item, type Urgency } from './lib/engine';

export type Full = Item & { rule: RuleRow; source?: Source; urgency: Urgency; marker: 'red' | 'amber' | 'none'; stored?: Stored; done: boolean };
export const AREAS: { key: string; label: string; areas: string[] }[] = [
  { key: 'company', label: 'Company law (MCA)', areas: ['company_law'] },
  { key: 'tax', label: 'Income tax and TDS', areas: ['income_tax', 'tds'] },
  { key: 'gst', label: 'GST', areas: ['gst'] },
  { key: 'labour', label: 'Hiring and labour', areas: ['labour', 'state'] },
  { key: 'startup', label: 'Startup and funding', areas: ['startup', 'msme', 'fema'] },
  { key: 'data', label: 'Data protection', areas: ['data_protection'] },
];
type Ctx = { user: { id: string }; company: Company | null; items: Full[]; events: Event[]; people: Person[]; changes: Change[]; today: string; reload: () => Promise<void>; error: string | null };
const C = createContext<Ctx | null>(null);
export const useV2 = () => useContext(C)!;

const istToday = () => new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);

export function Shell({ children }: { children: ReactNode }) {
  const { configured, loading, user, accessToken, openSignIn, signOut } = useAuth();
  const path = (usePathname() || '').replace(/\/+$/, '');
  const [company, setCompany] = useState<Company | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [approved, setApproved] = useState<boolean | null>(null);
  const [reqStatus, setReqStatus] = useState<'pending' | 'rejected' | null>(null);
  const [data, setData] = useState<Awaited<ReturnType<typeof loadAll>>>(null);
  const today = istToday();

  const [prompted, setPrompted] = useState(false);
  useEffect(() => {
    if (configured && !loading && !user && !prompted) { setPrompted(true); openSignIn('Create your free account to use ComplyOS', 'signup'); }
  }, [configured, loading, user, prompted, openSignIn]);
  useEffect(() => { document.body.classList.add('comply-mode'); return () => document.body.classList.remove('comply-mode'); }, []);
  const reload = useCallback(async () => {
    const r = await loadCompany(); setCompany(r.company); setError(r.error);
    if (r.company) { const d = await loadAll(r.company.id); setData(d); if (d?.error) setError(d.error); } else setData(null);
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (!user) { setApproved(null); return; }
    const sb = getSupabase(); if (!sb) return;
    let off = false;
    void sb.rpc('cv2_is_allowed').then(({ data: ok, error: e }) => { if (!off) setApproved(e ? null : ok === true); });
    return () => { off = true; };
  }, [user]);
  useEffect(() => { if (user && approved !== false) void reload(); }, [user, approved, reload]);
  // A signed-in, not-yet-approved account registers an access request (emails the admin the first time).
  useEffect(() => {
    if (approved !== false || !accessToken) return;
    let off = false;
    void fetch('/api/comply-request', { method: 'POST', headers: { Authorization: `Bearer ${accessToken}` } })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (!off && d) { if (d.status === 'approved') setApproved(true); else setReqStatus(d.status === 'rejected' ? 'rejected' : 'pending'); } })
      .catch(() => {});
    return () => { off = true; };
  }, [approved, accessToken]);

  const items: Full[] = useMemo(() => {
    if (!company || !data) return [];
    const byId = new Map(data.rules.map(r => [r.id, r]));
    const src = new Map(data.sources.map(s => [s.id, s]));
    return generate(company, data.rules, data.events, data.reliefs, today).map(it => {
      const rule = byId.get(it.rule_id)!; const stored = data.stored.find(x => x.rule_id === it.rule_id && x.period_key === it.period_key);
      const done = stored?.status === 'done' || stored?.status === 'not_applicable' || stored?.status === 'skipped';
      const u = urgency(it.due_on, today);
      return { ...it, rule, source: src.get(rule.source_id), urgency: u, marker: done ? 'none' : marker(u, rule.confidence as Confidence), stored, done };
    });
  }, [company, data, today]);

  if (!configured) return <div className="cx-root"><div className="cx-center"><h1 className="cx-h1">ComplyOS</h1><p className="cx-muted">Supabase is not configured for this environment.</p></div></div>;
  if (loading) return <div className="cx-root"><div className="cx-center"><p className="cx-muted">Loading…</p></div></div>;
  if (!user) return (
    <div className="cx-root"><div className="cx-center"><h1 className="cx-h1">ComplyOS</h1>
      <p className="cx-sub">Create a free account, or sign in, to see the compliance dates that apply to your company.</p>
      <button className="cx-btn" onClick={() => openSignIn('Create your free account to use ComplyOS', 'signup')}>Create account or sign in</button></div></div>
  );
  if (approved === false) return (
    <div className="cx-root"><div className="cx-center">
      {reqStatus === 'rejected' ? <>
        <h1 className="cx-h1">Access not granted</h1>
        <p className="cx-sub">We could not approve ComplyOS access for {user.email} at this time. Write to labs@techadyant.com if you think this is a mistake. Your Techadyant Labs account works as usual.</p>
      </> : <>
        <h1 className="cx-h1">Your account is under review</h1>
        <p className="cx-sub">Thanks for signing up ({user.email}). We are approving accounts in stages, and yours is under review. We will email you when ComplyOS is open to you. Your Techadyant Labs account works as usual.</p>
      </>}
      <button className="cx-btn" onClick={() => void signOut()}>Sign out</button></div></div>
  );
  const open = items.filter(i => !i.done);
  const count = (areas: string[]) => open.filter(i => areas.includes(i.rule.area));
  const onboarding = loaded && !company && !error;
  return (
    <C.Provider value={{ user: { id: user.id }, company, items, events: data?.events ?? [], people: data?.people ?? [], changes: data?.changes ?? [], today, reload, error }}>
      <div className="cx-root">
        <header className="cx-top">
          <Link href="/comply2/" className="cx-logo"><i>C</i>ComplyOS</Link>
          {company && <span className="cx-muted">{company.legal_name}</span>}
          <span className="cx-spacer" /><span className="cx-dev">Private development</span>
          <div className="cx-user"><span>{user.email}</span><button onClick={() => void signOut()}>Sign out</button></div>
        </header>
        {onboarding || !company ? <div className="cv-main" style={{ margin: '0 auto', width: '100%' }}>{!loaded ? <p className="cx-muted">Loading…</p> : children}</div> : (
          <div className="cv-body">
            <nav className="cv-side" aria-label="Compliance areas">
              <Link href="/comply2/" className={`cv-nav ${path === '/comply2' ? 'on' : ''}`}>Home</Link>
              <Link href="/comply2/company/" className={`cv-nav ${path.endsWith('/company') ? 'on' : ''}`}>My company</Link>
              <Link href="/comply2/start/" className={`cv-nav ${path.endsWith('/start') ? 'on' : ''}`}>New company: first year</Link>
              <h3>What applies to you</h3>
              {AREAS.map(a => {
                const list = count(a.areas); const late = list.filter(i => i.marker === 'red').length; const amber = list.filter(i => i.marker === 'amber').length;
                return <Link key={a.key} href={`/comply2/?area=${a.key}`} className="cv-nav"><span>{a.label}</span>
                  {late ? <span className="cv-badge red">{late} late</span> : amber ? <span className="cv-badge amber">{amber} soon</span> : <small>{list.length ? `${list.length} coming` : 'none yet'}</small>}</Link>;
              })}
              <h3>Keep up</h3>
              <Link href="/comply2/law/" className={`cv-nav ${path.endsWith('/law') ? 'on' : ''}`}>Law changed</Link>
              <span className="cv-nav"><span>Find a CA or CS</span><small>soon</small></span>
            </nav>
            <main className="cv-main">{error && <p className="cx-err">{error}</p>}{children}</main>
          </div>
        )}
      </div>
    </C.Provider>
  );
}
