'use client';

import Link from 'next/link';
import { Fragment, useCallback, useEffect, useState } from 'react';
import { useOrg } from '../ComplyShell';
import { ActivityTab, DirectorsTab, RegistrationsTab } from './PeopleTabs';
import { ObligationDetail } from './ObligationDetail';
import { dueLabel, myRole, REVIEWER_LABEL, safeLink, EVIDENCE_LABELS, loadObligations, setObligationStatus, STATUS_LABELS, type Obligation } from '../lib/data';

const TABS = [
  ['obligations', 'Obligations'], ['directors', 'Directors'], ['registrations', 'Registrations'], ['activity', 'Activity'],
] as const;
const LATER: Record<string, [string, string]> = {
};

export default function CompanyPage() {
  const { org, companies, companyId } = useOrg();
  const company = companies.find((c) => c.id === companyId);
  const [tab, setTab] = useState<string>('obligations');
  const [rows, setRows] = useState<Obligation[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => { if (org) void myRole(org.id).then(setRole); }, [org]);
  const load = useCallback(async () => { if (!org) return; const r = await loadObligations(org.id); setRows(r.rows.filter((o) => o.company_id === companyId)); setError(r.error); }, [org, companyId]);
  useEffect(() => { void load(); }, [load]);

  if (!company) return <div className="cx-empty"><b>No company selected</b><span className="cx-muted">Choose a company from the switcher at the top.</span></div>;
  return (
    <>
      <div className="cx-muted" style={{ fontSize: 13, marginBottom: 8 }}>Companies / {company.legal_name}</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 24px', alignItems: 'flex-start', marginBottom: 20 }}>
        <div style={{ flex: '1 1 320px' }}>
          <h1 className="cx-h1">{company.legal_name}</h1>
          <div className="cx-muted">CIN {company.cin ?? 'not added'} · {company.state ?? 'State not added'} · <b style={{ color: 'var(--warn)' }}>{company.status === 'onboarding' ? 'Onboarding' : company.status}</b></div>
        </div>
        <Link className="cx-btn" href="/comply/calendar/">+ Add obligation</Link>
      </div>
      <div className="cx-tabs" role="tablist">
        {TABS.map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} className={`cx-tab${tab === k ? ' on' : ''}`} onClick={() => setTab(k)}>{l}</button>)}
      </div>
      {error && <div className="cx-err">{error}</div>}
      {tab === 'obligations' ? (
        rows.length === 0 ? <div className="cx-empty"><b>No obligations yet</b><span className="cx-muted">Add the first one in the Calendar, with a source for its date.</span></div> : (
          <>
            <section className="cx-panel cx-scroll"><table className="cx-table">
              <thead><tr><th>Obligation</th><th>Due</th><th>Status</th><th>Evidence</th><th><span className="sr-only">Details</span></th></tr></thead>
              <tbody>{rows.map((o) => {
                const d = dueLabel(o.due_date);
                const isOpen = openId === o.id;
                return (
                  <Fragment key={o.id}>
                  <tr>
                    <td><b>{o.title}</b>{o.area ? <div className="cx-muted" style={{ fontSize: 12, marginTop: 2 }}>{o.area}</div> : null}</td>
                    <td>{o.due_date ?? '—'}{o.status !== 'complete' && o.due_date ? <div><span className={`cx-pill ${d.cls}`} style={{ marginTop: 4 }}>{d.text}</span></div> : null}</td>
                    <td><select className="cx-sel" aria-label={`Status of ${o.title}`} value={o.status} onChange={async (e) => { if (!org) return; const err = await setObligationStatus(org.id, o.id, e.target.value, { company_id: o.company_id, label: o.title }); setError(err); if (!err) await load(); }}>
                      {Object.entries(STATUS_LABELS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></td>
                    <td><span className={`cx-pill ${o.evidence_state}`}>{EVIDENCE_LABELS[o.evidence_state] ?? o.evidence_state}</span>
                      {o.evidence_state === 'verified' ? <div className="cx-muted" style={{ fontSize: 12, marginTop: 4 }}>by {REVIEWER_LABEL[o.reviewer_role ?? ''] ?? 'a team member'}</div> : null}
                      {o.source_ref ? <div className="cx-muted" style={{ fontSize: 12, marginTop: 4 }}>{o.source_ref}</div> : null}{safeLink(o.evidence_link) ? <div style={{ fontSize: 12, marginTop: 4 }}><a href={safeLink(o.evidence_link)!} target="_blank" rel="noopener noreferrer">Open file link</a></div> : null}</td>
                    <td><button className="cx-btn small" aria-expanded={isOpen} onClick={() => setOpenId(isOpen ? null : o.id)}>{isOpen ? 'Close' : 'Source and review'}</button></td>
                  </tr>
                  {isOpen && org ? <tr><td colSpan={5} style={{ padding: 0 }}><ObligationDetail orgId={org.id} o={o} role={role} onDone={load} /></td></tr> : null}
                  </Fragment>
                );
              })}</tbody>
            </table></section>
            <p className="cx-muted" style={{ maxWidth: 640 }}>Every obligation says where its date comes from. Until a source is attached and a person has reviewed it, it stays Unsourced or Pending review. ComplyOS never marks anything Verified by itself.</p>
          </>
        )
      ) : tab === 'directors' && org ? <DirectorsTab orgId={org.id} companyId={company.id} />
      : tab === 'registrations' && org ? <RegistrationsTab orgId={org.id} companyId={company.id} />
      : tab === 'activity' && org ? <ActivityTab orgId={org.id} companyId={company.id} />
      : <div className="cx-empty"><b>{LATER[tab]?.[0]}</b><span className="cx-muted">{LATER[tab]?.[1]}</span></div>}
    </>
  );
}
