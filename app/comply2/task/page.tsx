'use client';
import Link from 'next/link';
import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useV2 } from '../Shell';
import { logAction, recordEvent, saveObligation } from '../lib/data';
import { derive, fmt, whoFor } from '../lib/engine';
import { RULE_TEMPLATES, TEMPLATES, templateUrl } from '../lib/templates';

const WHO_LABEL = { founder: 'You can do this', founder_pro_certifies: 'You file it, a CA, CS or CMA certifies', founder_with_professional: 'You do it, a CA must be involved', professional_only: 'Needs a CA or CS' } as const;
const WHO_NOTE = { founder: '', founder_pro_certifies: 'You prepare and file this, but a practising CA, CS or cost accountant must certify the form first.', founder_with_professional: 'You do this, but the law needs a professional to take part, such as your auditor.', professional_only: 'Only a practising professional can do this.' } as const;

function Task() {
  const sp = useSearchParams(); const { company, items, today, user, reload } = useV2();
  const it = items.find(i => i.rule_code === sp.get('rule') && i.period_key === sp.get('period'));
  const [d, setD] = useState(today); const [link, setLink] = useState(it?.stored?.evidence_link ?? ''); const [note, setNote] = useState(it?.stored?.note ?? '');
  const [err, setErr] = useState<string | null>(null); const [busy, setBusy] = useState(false);
  if (!company || !it) return <p className="cx-muted">Task not found. <Link href="/comply2/">Back to home</Link></p>;
  const r = it.rule; const who = whoFor(r, derive(company).is_small_company === true); const anchor = typeof r.due_rule.anchor === 'string' && r.due_rule.anchor.startsWith('event:') ? r.due_rule.anchor.slice(6) : (r.due_rule.monthly?.from_event ?? null);
  async function run(fn: () => Promise<string | null>) { setBusy(true); setErr(null); const m = await fn(); if (m) setErr(m); else await reload(); setBusy(false); }
  const done = () => run(async () => {
    if (link && !/^https?:\/\/\S+$/.test(link)) return 'The link must start with http:// or https://';
    const m = await saveObligation(company.id, it, { status: 'done', founder_confirmed: true, completed_on: d, note: note || null, evidence_link: link || null });
    if (!m) await logAction(company.id, user.id, 'obligation_confirmed', { rule: r.code, period: it.period_key });
    return m;
  });
  const undo = () => run(() => saveObligation(company.id, it, { status: 'upcoming', founder_confirmed: false, completed_on: null }));
  const rec = () => run(async () => {
    const m = await recordEvent(company.id, { event_type: anchor!, happened_on: d }); if (!m) await logAction(company.id, user.id, 'event_recorded', { type: anchor, on: d }); return m;
  });
  return <>
    <Link href="/comply2/" className="cv-fine">&larr; Back to home</Link>
    <p><span className={`cv-badge ${it.done ? 'teal' : it.marker === 'red' ? 'red' : it.marker === 'amber' ? 'amber' : ''}`}>{it.done ? 'Done' : it.due_on ? (it.urgency === 'late' ? 'Late' : `Due ${fmt(it.due_on)}`) : 'Waiting for a date'}</span>{' '}
      <span className="cv-badge">{WHO_LABEL[who]}</span>
      {r.review_status !== 'published' && <> <span className="cv-draft">Draft rule, not yet reviewed</span></>}</p>
    <h1 className="cx-h1">{r.title}</h1><p className="cx-sub" style={{ maxWidth: 720 }}>{r.plain_summary}</p>
    <div className="cx-card"><h2>When</h2><p style={{ margin: 0 }}>{it.due_on ? fmt(it.due_on) : 'No date yet'}. {it.due_explained}.</p>
      {r.form_name && <p className="cx-muted">Form: {r.form_name}</p>}</div>
    {who === 'founder' && r.who_does !== 'founder' && r.who_basis && <div className="cv-note">Because you are a small company, you can do this yourself. {r.who_basis}</div>}
    {who !== 'founder' && <div className="cv-note">{WHO_NOTE[who]}{r.who_basis ? ` ${r.who_basis}` : ''} A CA directory is planned for a later version.</div>}
    {r.form_name && r.area === 'company_law' && !r.code.startsWith('MCA_DIR3') && <div className="cv-note">Whoever signs this filing for the company (a director, the company secretary or another key managerial person) needs a digital signature certificate and is responsible for the filing being correct. If a CA, CS or CMA certifies it, they answer for their certificate too. ComplyOS never files for you and never stores signature details.</div>}
    {(RULE_TEMPLATES[r.code] ?? []).length > 0 && <div className="cx-card"><h2>Templates to download</h2>
      <p className="cx-muted">Word files you can edit and send on. Replace the [bracketed] parts, and have your CA or CS read them before you sign.</p>
      {RULE_TEMPLATES[r.code].map(k => <p key={k} style={{ margin: '0 0 8px' }}><a href={templateUrl(k)} download><b>{TEMPLATES[k].title}</b></a> <span className="cx-muted">{TEMPLATES[k].about}</span><br /><span className="cv-fine">Based on: {TEMPLATES[k].basedOn}</span></p>)}</div>}
    {anchor && (!it.due_on || r.due_rule.latest) && <div className="cx-card"><h2>{it.due_on ? 'Record a newer date' : 'Record the date'}</h2><p className="cx-muted">Tell us when this happened: {anchor.replace(/_/g, ' ')}.{it.due_on ? ' We count the next date from your latest one.' : ''}</p>
      <label className="cx-label" htmlFor="ed">Date</label><input id="ed" type="date" className="cx-in" style={{ maxWidth: 240 }} value={d} onChange={e => setD(e.target.value)} />
      <div className="cx-actions"><button className="cx-btn" disabled={busy} onClick={rec}>Save date</button></div></div>}
    <div className="cx-card"><h2>{it.done ? 'Marked done by you' : 'Mark as done'}</h2>
      {it.done ? <><p>Confirmed by you{it.stored?.completed_on ? ` on ${fmt(it.stored.completed_on)}` : ''}. We have not checked this against any government record.</p>
        <div className="cx-actions"><button className="cx-btn ghost" disabled={busy} onClick={undo}>Undo</button></div></> : <>
        <label className="cx-label" htmlFor="cd">Date done</label><input id="cd" type="date" className="cx-in" style={{ maxWidth: 240 }} value={d} onChange={e => setD(e.target.value)} />
        <label className="cx-label" htmlFor="lk" style={{ marginTop: 16 }}>Link to your own file (optional)</label>
        <input id="lk" className="cx-in" placeholder="https://" value={link} onChange={e => setLink(e.target.value)} /><p className="cv-fine">We keep only the link, never the file.</p>
        <label className="cx-label" htmlFor="nt">Note (optional)</label><input id="nt" className="cx-in" value={note} onChange={e => setNote(e.target.value)} />
        <div className="cx-actions"><button className="cx-btn" disabled={busy} onClick={done}>I have done this</button></div></>}
      {err && <p className="cx-err" role="alert">{err}</p>}</div>
    <div className="cx-card"><h2>Where this rule comes from</h2>
      <div className="cv-kv"><span>Source</span><span>{it.source?.title ?? 'Not recorded'}</span></div>
      <div className="cv-kv"><span>How sure we are</span><span>{r.confidence === 'primary' ? 'Primary (official text read)' : r.confidence === 'secondary' ? 'Secondary (partly checked, not fully on the official text)' : 'Unverified, check with your CA'}</span></div>
      {it.source && <div className="cv-kv"><span>Last checked</span><span>{fmt(it.source.checked_on)}</span></div>}
      <p className="cv-fine">We do not state penalty amounts. Ask a CA what applies to your company if you are late.</p></div>
  </>;
}
export default function Page() { return <Suspense fallback={null}><Task /></Suspense>; }
