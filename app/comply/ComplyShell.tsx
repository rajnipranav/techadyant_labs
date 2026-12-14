'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { useAuth } from '../components/AuthProvider';
import { addCompany, createOrg, loadCompanies, loadOrgs, type Company, type Org } from './lib/data';

type Ctx = {
  org: Org | null; reloadOrgs: () => Promise<void>;
  companies: Company[]; companyId: string; setCompanyId: (id: string) => void; reloadCompanies: () => Promise<void>;
};
const OrgCtx = createContext<Ctx>({ org: null, reloadOrgs: async () => {}, companies: [], companyId: '', setCompanyId: () => {}, reloadCompanies: async () => {} });
export const useOrg = () => useContext(OrgCtx);

const NAV = [
  { href: '/comply/', label: 'Home' },
  { href: '/comply/company/', label: 'Companies' },
  { href: '/comply/calendar/', label: 'Calendar' },
  { href: '/comply/documents/', label: 'Documents' },
];
const ADD = '__add';
const norm = (p: string) => p.replace(/\/+$/, '') || '/';

function Steps({ step }: { step: number }) {
  const labels = ['Workspace', 'Company', 'Ready'];
  return <ol className="cx-steps">{labels.map((l, i) => <li key={l} className={i + 1 === step ? 'on' : i + 1 < step ? 'done' : ''}>{i + 1}. {l}</li>)}</ol>;
}

export function ComplyShell({ children }: { children: ReactNode }) {
  const { configured, loading, user, openSignIn, signOut } = useAuth();
  const path = norm(usePathname() || '/comply');
  const [org, setOrg] = useState<Org | null>(null);
  const [orgLoaded, setOrgLoaded] = useState(false);
  const [orgError, setOrgError] = useState<string | null>(null);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [companyId, setCompanyIdState] = useState('');
  const [coLoaded, setCoLoaded] = useState(false);
  const [adding, setAdding] = useState(false);
  const [justDone, setJustDone] = useState(false);
  const [name, setName] = useState('');
  const [co, setCo] = useState({ legal_name: '', cin: '', state: '' });
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    document.body.classList.add('comply-mode');
    return () => document.body.classList.remove('comply-mode');
  }, []);

  const reloadOrgs = useCallback(async () => {
    const { orgs, error } = await loadOrgs();
    setOrg(orgs[0] ?? null); setOrgError(error); setOrgLoaded(true);
  }, []);
  useEffect(() => { if (user) void reloadOrgs(); else { setOrg(null); setOrgLoaded(false); } }, [user, reloadOrgs]);

  const reloadCompanies = useCallback(async () => {
    if (!org) { setCompanies([]); setCoLoaded(false); return; }
    const r = await loadCompanies(org.id);
    setCompanies(r.rows); setCoLoaded(true);
    setCompanyIdState((cur) => (r.rows.some((c) => c.id === cur) ? cur : r.rows[0]?.id ?? ''));
  }, [org]);
  useEffect(() => { void reloadCompanies(); }, [reloadCompanies]);

  const setCompanyId = (id: string) => setCompanyIdState(id);

  if (!configured) return <div className="cx-root"><div className="cx-center"><h1 className="cx-h1">ComplyOS</h1><p className="cx-muted">Supabase is not configured for this environment.</p></div></div>;
  if (loading) return <div className="cx-root"><div className="cx-center"><p className="cx-muted">Loading…</p></div></div>;
  if (!user) return (
    <div className="cx-root"><div className="cx-center">
      <h1 className="cx-h1">ComplyOS India</h1>
      <p className="cx-sub">Private development build. Sign in with an approved account.</p>
      <button className="cx-btn" onClick={() => openSignIn('ComplyOS (private development)')}>Sign in</button>
    </div></div>
  );

  const needsCompany = !!org && coLoaded && companies.length === 0;
  const setup = !org ? 1 : (needsCompany || adding) ? 2 : justDone ? 3 : 0;

  return (
    <div className="cx-root">
      <header className="cx-top">
        <Link href="/comply/" className="cx-logo"><i>C</i>ComplyOS</Link>
        {org && companies.length > 0 && (
          <select className="cx-switch" aria-label="Switch company" value={companyId}
            onChange={(e) => { if (e.target.value === ADD) { setAdding(true); setFormError(null); } else setCompanyId(e.target.value); }}>
            {companies.map((c) => <option key={c.id} value={c.id}>{c.legal_name}</option>)}
            <option value={ADD}>+ Add company</option>
          </select>
        )}
        {org && <nav className="cx-nav" aria-label="Main">
          {NAV.map((n) => <Link key={n.href} href={n.href} className={`cx-link${(n.href === '/comply/' ? path === '/comply' : path.startsWith(norm(n.href))) ? ' on' : ''}`}>{n.label}</Link>)}
          <Link href="/comply/settings/" className={`cx-link${path === '/comply/settings' ? ' on' : ''}`} style={{ display: 'none' }}>Settings</Link>
        </nav>}
        <div className="cx-spacer" />
        <span className="cx-dev">Dev preview</span>
        <div className="cx-user"><span>{user.email}</span><button onClick={() => void signOut()}>Sign out</button></div>
      </header>
      <main className="cx-main">
        <div className="cx-banner">Development build on demonstration data. Nothing here connects to MCA, GST or any government system, and no filing is submitted.</div>
        {!orgLoaded ? <p className="cx-muted">Loading workspace…</p>
          : orgError ? <div className="cx-card"><div className="cx-err">{orgError}</div><p className="cx-muted">The ComplyOS tables could not be read. Reload, or check the database migration.</p></div>
          : setup === 1 ? (
            <div className="cx-setup"><Steps step={1} />
              <div className="cx-card">
                <h2>Set up your workspace</h2>
                <p className="cx-sub" style={{ marginBottom: 20 }}>Your workspace holds your companies and the people who help you with them. Private development: only approved accounts can create one.</p>
                <form onSubmit={async (e) => { e.preventDefault(); setBusy(true); const err = await createOrg(name.trim()); setBusy(false); setFormError(err); if (!err) await reloadOrgs(); }}>
                  <label className="cx-label" htmlFor="ws">Workspace name</label>
                  <input id="ws" className="cx-in" value={name} onChange={(e) => setName(e.target.value)} required />
                  {formError && <div className="cx-err">{formError}</div>}
                  <div className="cx-actions"><button className="cx-btn" disabled={busy || !name.trim()}>Continue</button></div>
                </form>
              </div>
            </div>
          ) : setup === 2 ? (
            <div className="cx-setup"><Steps step={2} />
              <div className="cx-card">
                <h2>Add {companies.length ? 'a company' : 'your first company'}</h2>
                <p className="cx-sub" style={{ marginBottom: 20 }}>Only the basics. Nothing is checked against government records.</p>
                <form onSubmit={async (e) => {
                  e.preventDefault(); if (!org) return; setBusy(true);
                  const err = await addCompany(org.id, co); setBusy(false); setFormError(err);
                  if (!err) { setCo({ legal_name: '', cin: '', state: '' }); setAdding(false); setJustDone(true); await reloadCompanies(); }
                }}>
                  <label className="cx-label" htmlFor="cn">Legal name</label>
                  <input id="cn" className="cx-in" required value={co.legal_name} onChange={(e) => setCo({ ...co, legal_name: e.target.value })} style={{ marginBottom: 16 }} />
                  <div className="cx-form">
                    <div><label htmlFor="ci">CIN (optional)</label><input id="ci" className="cx-in" value={co.cin} onChange={(e) => setCo({ ...co, cin: e.target.value })} /></div>
                    <div><label htmlFor="st">State (optional)</label><input id="st" className="cx-in" value={co.state} onChange={(e) => setCo({ ...co, state: e.target.value })} /></div>
                  </div>
                  {formError && <div className="cx-err">{formError}</div>}
                  <div className="cx-actions">
                    {adding && companies.length > 0 && <button type="button" className="cx-btn ghost" onClick={() => setAdding(false)}>Cancel</button>}
                    <button className="cx-btn" disabled={busy || !co.legal_name.trim()}>Continue</button>
                  </div>
                </form>
              </div>
            </div>
          ) : setup === 3 ? (
            <div className="cx-setup"><Steps step={3} />
              <div className="cx-card">
                <h2>You are ready</h2>
                <p className="cx-sub" style={{ marginBottom: 20 }}>Your company starts in Onboarding. Next, add its obligations and attach the source for each date, so nothing is taken on trust.</p>
                <div className="cx-note"><b>How evidence labels work.</b> <b>Unsourced</b> means a date was typed in with no source. <b>Pending review</b> means a source is attached and waits for a person to check it. <b>Verified</b> is set only after that review.</div>
                <div className="cx-actions" style={{ marginTop: 0 }}><button className="cx-btn" onClick={() => setJustDone(false)}>Go to home</button></div>
              </div>
            </div>
          ) : <OrgCtx.Provider value={{ org, reloadOrgs, companies, companyId, setCompanyId, reloadCompanies }}>{children}</OrgCtx.Provider>}
      </main>
    </div>
  );
}
