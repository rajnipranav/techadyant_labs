'use client';

import { useCallback, useEffect, useState } from 'react';
import { useOrg } from '../ComplyShell';
import { addObligation, safeLink, loadCompanies, loadObligations, setObligationStatus, STATUS_LABELS, type Company, type Obligation } from '../lib/data';

export default function CalendarPage() {
  const { org } = useOrg();
  const [companies, setCompanies] = useState<Company[]>([]);
  const [rows, setRows] = useState<Obligation[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [v, setV] = useState({ company_id: '', title: '', area: '', due_date: '', source_ref: '', evidence_link: '' });
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    if (!org) return;
    const [c, o] = await Promise.all([loadCompanies(org.id), loadObligations(org.id)]);
    setCompanies(c.rows); setRows(o.rows); setError(c.error || o.error);
    setV((p) => ({ ...p, company_id: p.company_id || c.rows[0]?.id || '' }));
  }, [org]);
  useEffect(() => { void load(); }, [load]);

  const name = (id: string) => companies.find((c) => c.id === id)?.legal_name ?? '—';
  return (
    <>
      <h1 className="cx-h1">Compliance calendar</h1>
      <p className="cx-sub">Obligations are entered manually for now. An obligation counts as sourced only when you give a source reference; nothing is marked verified automatically.</p>
      {error && <div className="cx-err">{error}</div>}
      <div className="cx-card">
        {companies.length === 0 ? <p className="cx-muted">Add a company first.</p> : (
          <form className="cx-form" onSubmit={async (e) => {
            e.preventDefault(); if (!org) return; setBusy(true);
            const err = await addObligation(org.id, v.company_id, v); setBusy(false); setError(err);
            if (!err) { setV({ ...v, title: '', area: '', due_date: '', source_ref: '', evidence_link: '' }); await load(); }
          }}>
            <div><label>Company</label><select className="cx-in" value={v.company_id} onChange={(e) => setV({ ...v, company_id: e.target.value })}>{companies.map((c) => <option key={c.id} value={c.id}>{c.legal_name}</option>)}</select></div>
            <div><label>Obligation</label><input className="cx-in" required value={v.title} onChange={(e) => setV({ ...v, title: e.target.value })} /></div>
            <div><label>Area (e.g. ROC, GST)</label><input className="cx-in" value={v.area} onChange={(e) => setV({ ...v, area: e.target.value })} /></div>
            <div><label>Due date</label><input type="date" className="cx-in" value={v.due_date} onChange={(e) => setV({ ...v, due_date: e.target.value })} /></div>
            <div><label>Source reference</label><input className="cx-in" placeholder="Section / circular / URL" value={v.source_ref} onChange={(e) => setV({ ...v, source_ref: e.target.value })} /></div>
            <div><label>Link to your file (optional)</label><input type="url" className="cx-in" placeholder="https://… where you keep it" value={v.evidence_link} onChange={(e) => setV({ ...v, evidence_link: e.target.value })} /></div>
            <div><button className="cx-btn" disabled={busy}>Add obligation</button></div>
          </form>
        )}
      </div>
      <div className="cx-card">
        {rows.length === 0 ? <p className="cx-muted">No obligations yet.</p> : (
          <table className="cx-table"><thead><tr><th>Obligation</th><th>Company</th><th>Due</th><th>Evidence</th><th>Status</th></tr></thead>
            <tbody>{rows.map((o) => (
              <tr key={o.id}>
                <td><strong>{o.title}</strong>{o.area ? <div className="cx-muted">{o.area}</div> : null}</td>
                <td>{name(o.company_id)}</td><td>{o.due_date ?? '—'}</td>
                <td><span className={`cx-pill ${o.evidence_state}`}>{o.evidence_state}</span>{o.source_ref ? <div className="cx-muted">{o.source_ref}</div> : null}{safeLink(o.evidence_link) ? <div><a href={safeLink(o.evidence_link)!} target="_blank" rel="noopener noreferrer">Open file link</a></div> : null}</td>
                <td><select className="cx-sel" value={o.status} onChange={async (e) => { if (!org) return; const err = await setObligationStatus(org.id, o.id, e.target.value, { company_id: o.company_id, label: o.title }); setError(err); if (!err) await load(); }}>
                  {Object.entries(STATUS_LABELS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></td>
              </tr>
            ))}</tbody></table>
        )}
      </div>
    </>
  );
}
