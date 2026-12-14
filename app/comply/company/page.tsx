'use client';

import { useCallback, useEffect, useState } from 'react';
import { useOrg } from '../ComplyShell';
import { addCompany, loadCompanies, type Company } from '../lib/data';

export default function CompanyPage() {
  const { org } = useOrg();
  const [rows, setRows] = useState<Company[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [v, setV] = useState({ legal_name: '', cin: '', state: '' });
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => { if (!org) return; const r = await loadCompanies(org.id); setRows(r.rows); setError(r.error); }, [org]);
  useEffect(() => { void load(); }, [load]);

  return (
    <>
      <h1 className="cx-h1">Company</h1>
      <p className="cx-sub">Private limited companies in this workspace. CIN is stored as entered and is not verified against MCA.</p>
      {error && <div className="cx-err">{error}</div>}
      <div className="cx-card">
        <form className="cx-form" onSubmit={async (e) => {
          e.preventDefault(); if (!org) return; setBusy(true);
          const err = await addCompany(org.id, v); setBusy(false); setError(err);
          if (!err) { setV({ legal_name: '', cin: '', state: '' }); await load(); }
        }}>
          <div><label>Legal name</label><input className="cx-in" required value={v.legal_name} onChange={(e) => setV({ ...v, legal_name: e.target.value })} /></div>
          <div><label>CIN (optional)</label><input className="cx-in" value={v.cin} onChange={(e) => setV({ ...v, cin: e.target.value })} /></div>
          <div><label>State (optional)</label><input className="cx-in" value={v.state} onChange={(e) => setV({ ...v, state: e.target.value })} /></div>
          <div><button className="cx-btn" disabled={busy}>Add company</button></div>
        </form>
      </div>
      <div className="cx-card">
        {rows.length === 0 ? <p className="cx-muted">No companies yet.</p> : (
          <table className="cx-table"><thead><tr><th>Legal name</th><th>CIN</th><th>State</th><th>Status</th></tr></thead>
            <tbody>{rows.map((c) => <tr key={c.id}><td>{c.legal_name}</td><td>{c.cin ?? '—'}</td><td>{c.state ?? '—'}</td><td>{c.status}</td></tr>)}</tbody></table>
        )}
      </div>
    </>
  );
}
