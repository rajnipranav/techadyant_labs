'use client';

import { useEffect, useState } from 'react';
import { api } from '../api';
import { Loading, ErrorBox, Panel, Pill } from '../ui';

interface Req { id: string; email: string; status: 'pending' | 'approved' | 'rejected'; requested_at: string; decided_at: string | null; decided_by: string | null }
interface Al { email: string; note: string | null; created_at: string }

const when = (s: string | null) => (s ? new Date(s).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : '');
const btn: React.CSSProperties = { padding: '5px 12px', borderRadius: 8, border: '1px solid var(--admin-border)', background: 'var(--admin-surface2)', color: 'inherit', cursor: 'pointer', fontSize: 13 };

export default function ComplyAccessPage() {
  const [reqs, setReqs] = useState<Req[] | null>(null);
  const [allow, setAllow] = useState<Al[]>([]);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [newEmail, setNewEmail] = useState('');
  const [msg, setMsg] = useState<string | null>(null);

  const load = () => api<{ requests: Req[]; allowlist: Al[] }>('/comply/requests')
    .then((d) => { setReqs(d.requests); setAllow(d.allowlist); setErr(null); })
    .catch((e) => setErr(String(e.message || e)));
  useEffect(() => { void load(); }, []);

  async function act(path: string, body: object, key: string, ok: string) {
    setBusy(key); setMsg(null);
    try { await api(path, { method: 'POST', body: JSON.stringify(body) }); setMsg(ok); await load(); }
    catch (e) { setErr(String((e as Error).message || e)); }
    setBusy(null);
  }

  if (err && !reqs) return <ErrorBox error={err} />;
  if (!reqs) return <Loading />;
  const pending = reqs.filter((r) => r.status === 'pending');
  const decided = reqs.filter((r) => r.status !== 'pending');

  return (
    <div>
      <h1 style={{ fontSize: 22, margin: '0 0 6px' }}>ComplyOS access</h1>
      <p style={{ color: 'var(--admin-muted)', fontSize: 14, margin: '0 0 18px' }}>
        People who created an account and opened ComplyOS wait here. Approving adds their email to the approved list and sends them an email.
      </p>
      {err && <ErrorBox error={err} />}
      {msg && <div style={{ margin: '0 0 12px', fontSize: 14, color: 'var(--admin-teal, #5ec9b0)' }}>{msg}</div>}

      <Panel title={`Awaiting approval (${pending.length})`}>
        {!pending.length ? <div style={{ color: 'var(--admin-muted)', fontSize: 14 }}>Nobody is waiting.</div> : (
          <table style={{ width: '100%', fontSize: 14, borderCollapse: 'collapse' }}><tbody>
            {pending.map((r) => (
              <tr key={r.id} style={{ borderTop: '1px solid var(--admin-border)' }}>
                <td style={{ padding: '10px 0' }}><b>{r.email}</b><div style={{ color: 'var(--admin-muted)', fontSize: 12 }}>requested {when(r.requested_at)}</div></td>
                <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                  <button style={{ ...btn, background: 'var(--admin-brass, #C9A84C)', color: '#111', borderColor: 'transparent' }} disabled={busy === r.id}
                    onClick={() => act('/comply/approve', { id: r.id }, r.id, `Approved ${r.email}. They have been emailed.`)}>{busy === r.id ? 'Working…' : 'Approve'}</button>{' '}
                  <button style={btn} disabled={busy === r.id}
                    onClick={() => { if (confirm(`Reject ${r.email}?`)) void act('/comply/reject', { id: r.id }, r.id, `Rejected ${r.email}.`); }}>Reject</button>
                </td>
              </tr>
            ))}
          </tbody></table>
        )}
      </Panel>

      <Panel title={`Approved accounts (${allow.length})`}>
        <table style={{ width: '100%', fontSize: 14, borderCollapse: 'collapse' }}><tbody>
          {allow.map((a) => {
            const rq = reqs.find((r) => r.email.toLowerCase() === a.email.toLowerCase());
            return (
              <tr key={a.email} style={{ borderTop: '1px solid var(--admin-border)' }}>
                <td style={{ padding: '9px 0' }}><b>{a.email}</b><div style={{ color: 'var(--admin-muted)', fontSize: 12 }}>{a.note || 'owner list'} · {when(a.created_at)}</div></td>
                <td style={{ textAlign: 'right' }}>
                  {rq ? <button style={btn} disabled={busy === rq.id} onClick={() => { if (confirm(`Remove access for ${a.email}?`)) void act('/comply/revoke', { id: rq.id }, rq.id, `Access removed for ${a.email}.`); }}>Remove access</button>
                      : <Pill>owner list</Pill>}
                </td>
              </tr>
            );
          })}
        </tbody></table>
        <form style={{ display: 'flex', gap: 8, marginTop: 14 }} onSubmit={(e) => { e.preventDefault(); if (newEmail.trim()) void act('/comply/allow', { email: newEmail }, 'add', `Approved ${newEmail.trim().toLowerCase()}. They have been emailed.`).then(() => setNewEmail('')); }}>
          <input value={newEmail} onChange={(e) => setNewEmail(e.target.value)} placeholder="Approve an email in advance" type="email"
            style={{ flex: 1, padding: '8px 10px', borderRadius: 8, border: '1px solid var(--admin-border)', background: 'var(--admin-surface2)', color: 'inherit' }} />
          <button style={btn} disabled={busy === 'add'}>Approve email</button>
        </form>
        <p style={{ color: 'var(--admin-muted)', fontSize: 12, margin: '10px 0 0' }}>Owner-list accounts were added directly in the database and can only be removed there.</p>
      </Panel>

      {!!decided.length && (
        <Panel title="History">
          <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}><tbody>
            {decided.map((r) => (
              <tr key={r.id} style={{ borderTop: '1px solid var(--admin-border)' }}>
                <td style={{ padding: '8px 0' }}>{r.email}</td>
                <td><Pill tone={r.status === 'approved' ? 'teal' : 'crimson'}>{r.status}</Pill></td>
                <td style={{ color: 'var(--admin-muted)' }}>{when(r.decided_at)} · {r.decided_by}</td>
              </tr>
            ))}
          </tbody></table>
        </Panel>
      )}
    </div>
  );
}
