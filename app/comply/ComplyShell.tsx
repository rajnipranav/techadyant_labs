'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { useAuth } from '../components/AuthProvider';
import { createOrg, loadOrgs, type Org } from './lib/data';

type Ctx = { org: Org | null; reloadOrgs: () => Promise<void> };
const OrgCtx = createContext<Ctx>({ org: null, reloadOrgs: async () => {} });
export const useOrg = () => useContext(OrgCtx);

const NAV = [
  { href: '/comply/', label: 'Overview' },
  { href: '/comply/company/', label: 'Company' },
  { href: '/comply/calendar/', label: 'Compliance calendar' },
  { href: '/comply/documents/', label: 'Documents' },
  { href: '/comply/settings/', label: 'Settings' },
];
const norm = (p: string) => p.replace(/\/+$/, '') || '/';

export function ComplyShell({ children }: { children: ReactNode }) {
  const { configured, loading, user, openSignIn, signOut } = useAuth();
  const path = norm(usePathname() || '/comply');
  const [org, setOrg] = useState<Org | null>(null);
  const [orgLoaded, setOrgLoaded] = useState(false);
  const [orgError, setOrgError] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);

  useEffect(() => {
    document.body.classList.add('comply-mode');
    return () => document.body.classList.remove('comply-mode');
  }, []);

  const reloadOrgs = useCallback(async () => {
    const { orgs, error } = await loadOrgs();
    setOrg(orgs[0] ?? null); setOrgError(error); setOrgLoaded(true);
  }, []);
  useEffect(() => { if (user) void reloadOrgs(); else { setOrg(null); setOrgLoaded(false); } }, [user, reloadOrgs]);

  if (!configured) return <div className="cx-root"><div className="cx-center"><h1 className="cx-h1">ComplyOS</h1><p className="cx-muted">Supabase is not configured for this environment.</p></div></div>;
  if (loading) return <div className="cx-root"><div className="cx-center"><p className="cx-muted">Loading…</p></div></div>;
  if (!user) return (
    <div className="cx-root"><div className="cx-center">
      <h1 className="cx-h1">ComplyOS India</h1>
      <p className="cx-muted">Private development build. Sign in with an approved account.</p>
      <button className="cx-btn" onClick={() => openSignIn('ComplyOS (private development)')}>Sign in</button>
    </div></div>
  );

  return (
    <div className="cx-root">
      <aside className="cx-side">
        <div className="cx-brand">Comply<b>OS</b> India</div>
        <div className="cx-tag">Private development</div>
        {NAV.map((n) => <Link key={n.href} href={n.href} className={`cx-link${path === norm(n.href) ? ' on' : ''}`}>{n.label}</Link>)}
        <div className="cx-foot">{user.email}<br /><a href="#" onClick={(e) => { e.preventDefault(); void signOut(); }} style={{ color: 'inherit' }}>Sign out</a></div>
      </aside>
      <main className="cx-main">
        <div className="cx-banner">Development build on demonstration data. Nothing here connects to MCA, GST or any government system, and no filing is submitted.</div>
        {!orgLoaded ? <p className="cx-muted">Loading workspace…</p>
          : orgError ? <div className="cx-card"><div className="cx-err">{orgError}</div><p className="cx-muted">Apply <code>supabase/comply-schema.sql</code> after review, then reload.</p></div>
          : !org ? (
            <div className="cx-card">
              <h2 className="cx-h1" style={{ fontSize: 18 }}>Create your workspace</h2>
              <p className="cx-muted">Only allow-listed accounts can create an organisation during development.</p>
              <form className="cx-form" onSubmit={async (e) => { e.preventDefault(); setBusy(true); const err = await createOrg(name.trim()); setBusy(false); setCreateError(err); if (!err) await reloadOrgs(); }}>
                <div><label>Organisation name</label><input className="cx-in" value={name} onChange={(e) => setName(e.target.value)} required /></div>
                <div><button className="cx-btn" disabled={busy || !name.trim()}>Create workspace</button></div>
                {createError && <div className="cx-err">{createError}</div>}
              </form>
            </div>
          ) : <OrgCtx.Provider value={{ org, reloadOrgs }}>{children}</OrgCtx.Provider>}
      </main>
    </div>
  );
}
