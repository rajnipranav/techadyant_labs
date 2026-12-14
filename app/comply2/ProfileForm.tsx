'use client';
import { useState } from 'react';
import { useV2 } from './Shell';
import { addPerson, logAction, recordEvent, saveCompany, type Company } from './lib/data';

const STATES = ['AP','AR','AS','BR','CG','DL','GA','GJ','HR','HP','JH','KA','KL','MP','MH','MN','ML','MZ','NL','OD','PB','RJ','SK','TN','TS','TR','UP','UK','WB','Other'];
const TURNOVER: [string, string, number][] = [['none', 'Nothing yet', 0], ['u20l', 'Under Rs 20 lakh', 1_000_000], ['u5cr', 'Rs 20 lakh to Rs 5 crore', 25_000_000], ['o5cr', 'Above Rs 5 crore', 50_000_001]];
const EMP: [string, string, number][] = [['0', 'None', 0], ['1', '1 to 9', 1], ['10', '10 to 19', 10], ['20', '20 or more', 20]];
const bandOf = (v: number | null | undefined) => (v == null || v === 0) ? 'none' : v <= 1_000_000 ? 'u20l' : v <= 25_000_000 ? 'u5cr' : 'o5cr';
const empOf = (n: number | undefined) => !n ? '0' : n < 10 ? '1' : n < 20 ? '10' : '20';

function Opts<T extends string>({ label, value, set, opts, hint }: { label: string; value: T; set: (v: T) => void; opts: [T, string][]; hint?: string }) {
  return <div><div className="cx-label">{label}</div><div className="cv-grid" role="radiogroup" aria-label={label}>
    {opts.map(([k, t]) => <button type="button" key={k} role="radio" aria-checked={value === k} className={`cv-opt ${value === k ? 'on' : ''}`} onClick={() => set(k)}>{t}</button>)}</div>
    {hint && <p className="cv-fine">{hint}</p>}</div>;
}

export function ProfileForm({ existing, onDone }: { existing: Company | null; onDone: () => void }) {
  const { user, reload } = useV2();
  const e = existing;
  const [name, setName] = useState(e?.legal_name ?? '');
  const [type, setType] = useState(e?.entity_type ?? 'private_limited');
  const [inc, setInc] = useState(e?.incorporation_date ?? '');
  const [state, setState] = useState(e?.registered_state ?? 'KA');
  const [cin, setCin] = useState(e?.cin ?? '');
  const [sells, setSells] = useState(e ? (e.sells_goods && e.sells_services ? 'both' : e.sells_goods ? 'goods' : e.sells_services ? 'services' : 'none') : 'services');
  const [turn, setTurn] = useState(bandOf(e?.last_fy_turnover_inr as number | null));
  const [emp, setEmp] = useState(empOf(e?.employee_count));
  const [foreign, setForeign] = useState(e?.has_foreign_investment ? 'yes' : 'no');
  const [dpiit, setDpiit] = useState(e?.dpiit_recognised ? 'yes' : 'no');
  const [multi, setMulti] = useState(e?.sells_interstate_or_online ? 'yes' : 'no');
  const [dirs, setDirs] = useState(['', '']);
  const [auditorOn, setAuditorOn] = useState('');
  const [busy, setBusy] = useState(false); const [err, setErr] = useState<string | null>(null);

  async function submit(ev: React.FormEvent) {
    ev.preventDefault(); setErr(null);
    if (!name.trim() || !inc) { setErr('Company name and incorporation date are needed.'); return; }
    if (type !== 'private_limited') { setErr('Only private limited companies are supported in this first version.'); return; }
    setBusy(true);
    const row = { legal_name: name.trim(), entity_type: type, incorporation_date: inc, registered_state: state, cin: cin.trim() || null,
      sells_goods: sells === 'goods' || sells === 'both', sells_services: sells === 'services' || sells === 'both', sells_interstate_or_online: multi === 'yes',
      last_fy_turnover_inr: TURNOVER.find(t => t[0] === turn)![2], employee_count: EMP.find(t => t[0] === emp)![2],
      has_foreign_investment: foreign === 'yes', dpiit_recognised: dpiit === 'yes' };
    const m = await saveCompany(user.id, row as never, e?.id);
    if (m) { setErr(m); setBusy(false); return; }
    if (!e) {
      const { loadCompany } = await import('./lib/data'); const { company } = await loadCompany();
      if (company) {
        for (const d of dirs.filter(x => x.trim())) await addPerson(company.id, { full_name: d.trim(), role: 'director' });
        if (auditorOn) await recordEvent(company.id, { event_type: 'auditor_appointed', happened_on: auditorOn });
        await logAction(company.id, user.id, 'company_created', {});
      }
    } else await logAction(e.id, user.id, 'company_updated', {});
    await reload(); setBusy(false); onDone();
  }
  return (
    <form onSubmit={submit} style={{ maxWidth: 720 }}>
      {!e && <><h1 className="cx-h1">Tell us about your company once</h1>
        <p className="cx-sub">Every deadline comes from these answers and you can change them later. We never ask for PAN, Aadhaar, passwords or bank details.</p></>}
      <div className="cx-card"><h2>The company</h2><div className="cx-form">
        <div><label htmlFor="n">Legal name</label><input id="n" className="cx-in" value={name} onChange={x => setName(x.target.value)} /></div>
        <div><label htmlFor="d">Date of incorporation</label><input id="d" type="date" className="cx-in" value={inc} onChange={x => setInc(x.target.value)} /></div>
        <div><label htmlFor="s">Registered state</label><select id="s" className="cx-in" value={state} onChange={x => setState(x.target.value)}>{STATES.map(s => <option key={s}>{s}</option>)}</select></div>
        <div><label htmlFor="c">CIN (optional)</label><input id="c" className="cx-in" value={cin} onChange={x => setCin(x.target.value)} /></div></div>
        <p className="cv-fine">Company type: private limited. Other types come later.</p></div>
      <div className="cx-card"><h2>What the company does</h2><div style={{ display: 'grid', gap: 20 }}>
        <Opts label="What do you sell?" value={sells} set={setSells} opts={[['services', 'Services'], ['goods', 'Goods'], ['both', 'Both'], ['none', 'Nothing yet']]} />
        <Opts label="Do you sell in other states or through a marketplace?" value={multi} set={setMulti} opts={[['no', 'No'], ['yes', 'Yes']]} />
        <Opts label="Turnover so far" value={turn} set={setTurn} opts={TURNOVER.map(t => [t[0], t[1]] as [string, string])} hint="A rough band is enough. Used for GST and small-company status." />
        <Opts label="Employees on payroll" value={emp} set={setEmp} opts={EMP.map(t => [t[0], t[1]] as [string, string])} />
        <Opts label="Foreign investor, foreign loan or export?" value={foreign} set={setForeign} opts={[['no', 'No'], ['yes', 'Yes']]} />
        <Opts label="Recognised as a startup by DPIIT?" value={dpiit} set={setDpiit} opts={[['no', 'Not yet'], ['yes', 'Yes']]} /></div></div>
      {!e && <div className="cx-card"><h2>Directors and auditor</h2><div className="cx-form">
        {dirs.map((d, i) => <div key={i}><label htmlFor={`dir${i}`}>Director {i + 1}{i ? ' (optional)' : ''}</label><input id={`dir${i}`} className="cx-in" value={d} onChange={x => setDirs(dirs.map((v, j) => j === i ? x.target.value : v))} /></div>)}
        <div><label htmlFor="aud">First auditor appointed on (leave empty if not yet)</label><input id="aud" type="date" className="cx-in" value={auditorOn} onChange={x => setAuditorOn(x.target.value)} /></div></div></div>}
      {err && <p className="cx-err" role="alert">{err}</p>}
      <div className="cx-actions"><button className="cx-btn" disabled={busy}>{e ? 'Save changes' : 'Build my checklist'}</button>
        {e && <button type="button" className="cx-btn ghost" onClick={onDone}>Cancel</button>}</div>
    </form>
  );
}
