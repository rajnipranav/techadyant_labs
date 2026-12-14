'use client';

import { useEffect, useState } from 'react';
import { useOrg } from './ComplyShell';
import { loadCompanies, loadObligations, type Obligation } from './lib/data';

export default function ComplyOverview() {
  const { org } = useOrg();
  const [companies, setCompanies] = useState(0);
  const [obs, setObs] = useState<Obligation[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!org) return;
    (async () => {
      const [c, o] = await Promise.all([loadCompanies(org.id), loadObligations(org.id)]);
      setCompanies(c.rows.length); setObs(o.rows); setError(c.error || o.error);
    })();
  }, [org]);

  const open = obs.filter((o) => o.status !== 'complete');
  const verified = obs.filter((o) => o.evidence_state === 'verified').length;
  return (
    <>
      <h1 className="cx-h1">{org?.name}</h1>
      <p className="cx-sub">Overview</p>
      {error && <div className="cx-err">{error}</div>}
      <div className="cx-kpis">
        <div className="cx-card cx-kpi"><span>Companies</span><b>{companies}</b></div>
        <div className="cx-card cx-kpi"><span>Open obligations</span><b>{open.length}</b></div>
        <div className="cx-card cx-kpi"><span>Evidence verified</span><b>{obs.length ? `${verified}/${obs.length}` : '0'}</b></div>
      </div>
      <div className="cx-card">
        <h2 className="cx-h1" style={{ fontSize: 15 }}>Next due</h2>
        {open.length === 0 ? <p className="cx-muted">No open obligations. Add one in the compliance calendar.</p> : (
          <table className="cx-table"><thead><tr><th>Obligation</th><th>Due</th><th>Evidence</th></tr></thead>
            <tbody>{open.slice(0, 6).map((o) => (
              <tr key={o.id}><td>{o.title}</td><td>{o.due_date ?? '—'}</td><td><span className={`cx-pill ${o.evidence_state}`}>{o.evidence_state}</span></td></tr>
            ))}</tbody></table>
        )}
      </div>
    </>
  );
}
