'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  addDirector, addRegistration, describeActivity, loadActivity, loadDirectors, loadRegistrations, REGISTRATION_TYPES, removeDirector, removeRegistration,
  type Activity, type Director, type Registration,
} from '../lib/data';

function RemoveButton({ label, onConfirm }: { label: string; onConfirm: () => void }) {
  const [ask, setAsk] = useState(false);
  return ask ? (
    <span style={{ display: 'inline-flex', gap: 8 }}>
      <button className="cx-btn small" style={{ color: 'var(--bad)' }} onClick={onConfirm} aria-label={`Confirm remove ${label}`}>Confirm remove</button>
      <button className="cx-btn small" onClick={() => setAsk(false)}>Keep</button>
    </span>
  ) : <button className="cx-btn small" onClick={() => setAsk(true)} aria-label={`Remove ${label}`}>Remove</button>;
}

export function DirectorsTab({ orgId, companyId }: { orgId: string; companyId: string }) {
  const [rows, setRows] = useState<Director[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [v, setV] = useState({ full_name: '', din: '' });
  const [busy, setBusy] = useState(false);
  const load = useCallback(async () => { const r = await loadDirectors(orgId, companyId); setRows(r.rows); setError(r.error); }, [orgId, companyId]);
  useEffect(() => { void load(); }, [load]);
  return (
    <>
      {error && <div className="cx-err">{error}</div>}
      <div className="cx-card">
        <h2>Add a director</h2>
        <form className="cx-form" onSubmit={async (e) => {
          e.preventDefault(); setBusy(true); const err = await addDirector(orgId, companyId, v); setBusy(false); setError(err);
          if (!err) { setV({ full_name: '', din: '' }); await load(); }
        }}>
          <div><label htmlFor="dn">Full name</label><input id="dn" className="cx-in" required value={v.full_name} onChange={(e) => setV({ ...v, full_name: e.target.value })} /></div>
          <div><label htmlFor="dd">DIN (optional)</label><input id="dd" className="cx-in" inputMode="numeric" maxLength={8} value={v.din} onChange={(e) => setV({ ...v, din: e.target.value })} /></div>
          <div><button className="cx-btn" disabled={busy || !v.full_name.trim()}>Add director</button></div>
        </form>
      </div>
      {rows.length === 0 ? <div className="cx-empty"><b>No directors yet</b><span className="cx-muted">Add each director with their DIN when you have it.</span></div> : (
        <section className="cx-panel cx-scroll"><table className="cx-table">
          <thead><tr><th>Name</th><th>DIN</th><th>KYC</th><th><span className="sr-only">Actions</span></th></tr></thead>
          <tbody>{rows.map((d) => (
            <tr key={d.id}><td><b>{d.full_name}</b></td><td>{d.din ?? '—'}</td>
              <td><span className="cx-pill">Not tracked yet</span></td>
              <td><RemoveButton label={d.full_name} onConfirm={async () => { const err = await removeDirector(orgId, d.id, { company_id: companyId, label: d.full_name }); setError(err); if (!err) await load(); }} /></td></tr>
          ))}</tbody></table></section>
      )}
      <p className="cx-muted" style={{ maxWidth: 640 }}>Names and DINs are stored as typed. They are not checked against MCA records.</p>
    </>
  );
}

export function RegistrationsTab({ orgId, companyId }: { orgId: string; companyId: string }) {
  const [rows, setRows] = useState<Registration[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [v, setV] = useState({ registration_type: REGISTRATION_TYPES[0], registration_number: '' });
  const [busy, setBusy] = useState(false);
  const load = useCallback(async () => { const r = await loadRegistrations(orgId, companyId); setRows(r.rows); setError(r.error); }, [orgId, companyId]);
  useEffect(() => { void load(); }, [load]);
  return (
    <>
      {error && <div className="cx-err">{error}</div>}
      <div className="cx-card">
        <h2>Add a registration</h2>
        <form className="cx-form" onSubmit={async (e) => {
          e.preventDefault(); setBusy(true); const err = await addRegistration(orgId, companyId, v); setBusy(false); setError(err);
          if (!err) { setV({ ...v, registration_number: '' }); await load(); }
        }}>
          <div><label htmlFor="rt">Type</label><select id="rt" className="cx-in" value={v.registration_type} onChange={(e) => setV({ ...v, registration_type: e.target.value })}>{REGISTRATION_TYPES.map((t) => <option key={t}>{t}</option>)}</select></div>
          <div><label htmlFor="rn">Number (optional)</label><input id="rn" className="cx-in" value={v.registration_number} onChange={(e) => setV({ ...v, registration_number: e.target.value })} /></div>
          <div><button className="cx-btn" disabled={busy}>Add registration</button></div>
        </form>
      </div>
      {rows.length === 0 ? <div className="cx-empty"><b>No registrations yet</b><span className="cx-muted">Record GST, PAN, TAN, Udyam and others, so due dates can be linked to them later.</span></div> : (
        <section className="cx-panel cx-scroll"><table className="cx-table">
          <thead><tr><th>Registration</th><th>Number</th><th>Status</th><th><span className="sr-only">Actions</span></th></tr></thead>
          <tbody>{rows.map((r) => (
            <tr key={r.id}><td><b>{r.registration_type}</b></td><td>{r.registration_number ?? '—'}</td>
              <td><span className={`cx-pill ${r.verified_at ? 'verified' : ''}`}>{r.verified_at ? 'Verified' : 'Not verified'}</span></td>
              <td><RemoveButton label={r.registration_type} onConfirm={async () => { const err = await removeRegistration(orgId, r.id, { company_id: companyId, label: r.registration_type }); setError(err); if (!err) await load(); }} /></td></tr>
          ))}</tbody></table></section>
      )}
      <p className="cx-muted" style={{ maxWidth: 640 }}>Numbers are stored as typed and shown as Not verified. ComplyOS does not look them up on any government portal.</p>
    </>
  );
}

export function ActivityTab({ orgId, companyId }: { orgId: string; companyId: string }) {
  const [rows, setRows] = useState<Activity[]>([]);
  const [me, setMe] = useState('');
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => { (async () => { const r = await loadActivity(orgId, companyId); setRows(r.rows); setMe(r.me); setError(r.error); setLoaded(true); })(); }, [orgId, companyId]);
  const fmt = (iso: string) => new Date(iso).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
  return (
    <>
      {error && <div className="cx-err">{error}</div>}
      {!loaded ? <p className="cx-muted">Loading…</p> : rows.length === 0 ? (
        <div className="cx-empty"><b>No activity yet</b><span className="cx-muted">Changes to this company appear here from now on.</span></div>
      ) : (
        <section className="cx-panel">{rows.map((a) => (
          <div className="cx-row" key={a.id}>
            <div className="grow"><b>{describeActivity(a)}</b><small>{a.actor_user_id === me ? 'You' : 'A teammate'} · {fmt(a.created_at)}</small></div>
          </div>
        ))}</section>
      )}
      <p className="cx-muted" style={{ maxWidth: 640 }}>This record can only be added to, never edited or deleted from the app. It covers changes made from now on.</p>
    </>
  );
}
