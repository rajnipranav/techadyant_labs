'use client';

import { useState } from 'react';
import { reviewObligation, REVIEWER_LABEL, updateObligationSource, type Obligation } from '../lib/data';

export function ObligationDetail({ orgId, o, role, onDone }: { orgId: string; o: Obligation; role: string | null; onDone: () => void }) {
  const [v, setV] = useState({ source_ref: o.source_ref ?? '', evidence_link: o.evidence_link ?? '', due_date: o.due_date ?? '' });
  const [note, setNote] = useState('');
  const [ok, setOk] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const canReview = role === 'professional' || role === 'owner' || role === 'admin';
  const run = async (f: () => Promise<string | null>) => { setBusy(true); const err = await f(); setBusy(false); setError(err); if (!err) onDone(); };
  const dirty = v.source_ref !== (o.source_ref ?? '') || v.evidence_link !== (o.evidence_link ?? '') || v.due_date !== (o.due_date ?? '');

  return (
    <div style={{ padding: '4px 20px 20px', background: 'var(--bg)' }}>
      {error && <div className="cx-err">{error}</div>}
      <div className="cx-form" style={{ marginTop: 12 }}>
        <div><label htmlFor={`d-${o.id}`}>Due date</label><input id={`d-${o.id}`} type="date" className="cx-in" value={v.due_date} onChange={(e) => setV({ ...v, due_date: e.target.value })} /></div>
        <div><label htmlFor={`s-${o.id}`}>Source of this date</label><input id={`s-${o.id}`} className="cx-in" placeholder="Section, circular or notification" value={v.source_ref} onChange={(e) => setV({ ...v, source_ref: e.target.value })} /></div>
        <div><label htmlFor={`l-${o.id}`}>Link to your file (optional)</label><input id={`l-${o.id}`} type="url" className="cx-in" placeholder="https://…" value={v.evidence_link} onChange={(e) => setV({ ...v, evidence_link: e.target.value })} /></div>
        <div><button className="cx-btn" disabled={busy || !dirty} onClick={() => run(() => updateObligationSource(orgId, o, v))}>Save</button></div>
      </div>
      {o.evidence_state === 'verified' && dirty && <p className="cx-muted">Saving a changed source or date withdraws the review, and it will need checking again.</p>}

      <div className="cx-card" style={{ marginTop: 16, marginBottom: 0 }}>
        <h2>Review</h2>
        {o.evidence_state === 'verified' ? (
          <>
            <p className="cx-muted" style={{ marginTop: 0 }}>Reviewed by {REVIEWER_LABEL[o.reviewer_role ?? ''] ?? 'a team member'}{o.reviewed_at ? ` on ${new Date(o.reviewed_at).toLocaleDateString('en-IN', { dateStyle: 'medium' })}` : ''}.{o.review_note ? ` Note: ${o.review_note}` : ''}</p>
            {canReview && <button className="cx-btn ghost" disabled={busy} onClick={() => run(() => reviewObligation(o.id, 'unverify', ''))}>Withdraw review</button>}
          </>
        ) : !o.source_ref ? (
          <p className="cx-muted" style={{ margin: 0 }}>Add and save a source for this date first. Only a date with a source can be reviewed.</p>
        ) : !canReview ? (
          <p className="cx-muted" style={{ margin: 0 }}>Waiting for a reviewer. Your role cannot mark reviews.</p>
        ) : (
          <>
            <p className="cx-muted" style={{ marginTop: 0 }}>Check the date against the source above. {role === 'professional' ? '' : 'You are the owner or an admin, so this will be recorded as a self-review, not a professional review.'}</p>
            <label className="cx-label" htmlFor={`n-${o.id}`}>Note (optional)</label>
            <input id={`n-${o.id}`} className="cx-in" value={note} onChange={(e) => setNote(e.target.value)} />
            <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', margin: '14px 0', fontSize: 14 }}>
              <input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} style={{ width: 20, height: 20, marginTop: 1 }} />
              <span>I have checked this date against its source.</span>
            </label>
            <button className="cx-btn" disabled={busy || !ok || dirty} onClick={() => run(() => reviewObligation(o.id, 'verify', note))}>Mark as reviewed</button>
            {dirty && <span className="cx-muted" style={{ marginLeft: 12 }}>Save your changes first.</span>}
          </>
        )}
      </div>
    </div>
  );
}
