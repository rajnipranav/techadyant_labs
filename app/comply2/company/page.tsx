'use client';
import { useState } from 'react';
import { useV2 } from '../Shell';
import { ProfileForm } from '../ProfileForm';
import { fmt } from '../lib/engine';

const kv = (k: string, v: string) => <div className="cv-kv" key={k}><span>{k}</span><span>{v}</span></div>;
export default function CompanyPage() {
  const { company: c, people, events } = useV2(); const [edit, setEdit] = useState(false);
  if (!c) return null;
  if (edit) return <ProfileForm existing={c} onDone={() => setEdit(false)} />;
  const yn = (b: unknown) => b ? 'Yes' : 'No';
  return <>
    <h1 className="cx-h1">{c.legal_name}</h1><p className="cx-sub">You enter these once. Every date in the app comes from them.</p>
    <div className="cx-card"><h2>About the company</h2>
      {kv('Type', 'Private limited')}{kv('Incorporated on', fmt(c.incorporation_date))}{kv('Registered state', c.registered_state)}{kv('CIN', c.cin || 'Not added')}{kv('Financial year ends', 'March')}</div>
    <div className="cx-card"><h2>What the company does</h2>
      {kv('Sells goods', yn(c.sells_goods))}{kv('Sells services', yn(c.sells_services))}{kv('Sells across states or online', yn(c.sells_interstate_or_online))}
      {kv('Employees', String(c.employee_count ?? 0))}{kv('Foreign investor or loan', yn(c.has_foreign_investment))}{kv('DPIIT startup', yn(c.dpiit_recognised))}</div>
    <div className="cx-card"><h2>Directors</h2>{people.length ? people.map(p => kv(p.full_name, p.role)) : <p className="cx-muted">None added.</p>}</div>
    <div className="cx-card"><h2>Dates you told us</h2>{events.length ? events.map((e, i) => kv(e.event_type.replace(/_/g, ' '), fmt(e.happened_on) + (e.period_key ? ` (${e.period_key})` : ''))) : <p className="cx-muted">None yet. Record them from a task.</p>}</div>
    <div className="cx-actions"><button className="cx-btn" onClick={() => setEdit(true)}>Edit details</button></div>
  </>;
}
