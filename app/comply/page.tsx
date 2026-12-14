'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { useOrg } from './ComplyShell';
import { dueLabel, daysUntil, EVIDENCE_LABELS, loadObligations, type Obligation } from './lib/data';

export default function ComplyHome() {
  const { org, companies, companyId, setCompanyId } = useOrg();
  const router = useRouter();
  const [obs, setObs] = useState<Obligation[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!org) return;
    (async () => { const o = await loadObligations(org.id); setObs(o.rows); setError(o.error); setLoaded(true); })();
  }, [org]);

  const open = useMemo(() => obs.filter((o) => o.status !== 'complete'), [obs]);
  const dated = open.filter((o) => o.due_date);
  const overdue = dated.filter((o) => daysUntil(o.due_date!) < 0).length;
  const soon = dated.filter((o) => { const n = daysUntil(o.due_date!); return n >= 0 && n <= 30; }).length;
  const review = open.filter((o) => o.evidence_state === 'pending' || o.status === 'ready_to_review').length;
  const coName = (id: string) => companies.find((c) => c.id === id)?.legal_name ?? '';
  const go = (id: string) => { setCompanyId(id); router.push('/comply/company/'); };

  return (
    <>
      <h1 className="cx-h1">What needs attention</h1>
      <p className="cx-sub">Across your companies, soonest first.</p>
      {error && <div className="cx-err">{error}</div>}
      <div className="cx-kpis">
        <div className="cx-card cx-kpi"><span>Overdue</span><b className={overdue ? 'bad' : ''}>{overdue}</b></div>
        <div className="cx-card cx-kpi"><span>Due in 30 days</span><b>{soon}</b></div>
        <div className="cx-card cx-kpi"><span>Waiting for review</span><b>{review}</b></div>
      </div>
      <div className="cx-cols">
        <section className="cx-panel cx-col-main">
          <h2>Upcoming and overdue</h2>
          {!loaded ? <p className="cx-muted" style={{ padding: 20 }}>Loading…</p> : open.length === 0 ? (
            <div style={{ padding: 20 }}><p className="cx-muted">Nothing open. Add obligations for a company in the Calendar.</p></div>
          ) : open.slice(0, 12).map((o) => {
            const d = dueLabel(o.due_date);
            return (
              <div className="cx-row" key={o.id}>
                <div className="grow"><b>{o.title}</b><small>{coName(o.company_id)}</small></div>
                <span className={`cx-pill ${d.cls}`}>{d.text}</span>
                <span className={`cx-pill ${o.evidence_state}`}>{EVIDENCE_LABELS[o.evidence_state] ?? o.evidence_state}</span>
                <button className="cx-btn small" onClick={() => go(o.company_id)}>Open</button>
              </div>
            );
          })}
        </section>
        <aside className="cx-panel cx-col-side">
          <h2>Your companies</h2>
          <div style={{ padding: '8px 0' }}>
            {companies.map((c) => {
              const mine = obs.filter((o) => o.company_id === c.id);
              const done = mine.filter((o) => o.status === 'complete').length;
              const pct = mine.length ? Math.round((done / mine.length) * 100) : 0;
              return (
                <button key={c.id} className="cx-co" onClick={() => go(c.id)} aria-current={c.id === companyId ? 'true' : undefined}>
                  <b>{c.legal_name}</b>
                  <small>{[c.state, c.status].filter(Boolean).join(' · ')}</small>
                  <div className="cx-bar"><i style={{ width: `${pct}%` }} /></div>
                  <small style={{ margin: '6px 0 0' }}>{mine.length ? `${done} of ${mine.length} obligations complete` : 'No obligations yet'}</small>
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </>
  );
}
