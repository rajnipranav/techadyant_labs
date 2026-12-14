'use client';

import { useMemo, useState } from 'react';
import { ADDITIONAL_FEE_TABLE, lateFee, NORMAL_FEE_SLABS, SOURCES } from '../lib/engine';
import { Disclaimer, SourceList, ToolHead } from '../lib/ui';

export default function LateFee() {
  const [kind, setKind] = useState<'annual' | 'other'>('annual');
  const [due, setDue] = useState('');
  const [filed, setFiled] = useState(new Date().toISOString().slice(0, 10));
  const [slab, setSlab] = useState<string>('lt1l');
  const [custom, setCustom] = useState('');
  const [s139, setS139] = useState(false);
  const [higher, setHigher] = useState(false);

  const normal = custom ? Number(custom) : NORMAL_FEE_SLABS.find((s) => s.key === slab)!.fee;
  const res = useMemo(() => (due && filed ? lateFee({ kind, dueDate: due, filingDate: filed, normalFee: normal, section139or157: s139, higherAdditional: higher }) : null), [kind, due, filed, normal, s139, higher]);
  const inr = (n: number) => '₹' + n.toLocaleString('en-IN');

  return (<>
    <ToolHead title="Late Filing Calculator" lede="Estimate the additional fee for filing an MCA form after its due date. The rule applied is shown with the result." />
    <Disclaimer>This estimates the additional fee only. Penalties and prosecution are not included.</Disclaimer>
    <div className="tl-card"><div className="tl-form">
      <div><label>Form type</label><select className="tl-in" value={kind} onChange={(e) => setKind(e.target.value as 'annual' | 'other')}>
        <option value="annual">Annual filings: AOC-4, MGT-7/7A (sections 137 / 92)</option><option value="other">Other forms (multiple of normal fee)</option></select></div>
      <div><label>Due date</label><input className="tl-in" type="date" value={due} onChange={(e) => setDue(e.target.value)} /></div>
      <div><label>Actual or planned filing date</label><input className="tl-in" type="date" value={filed} onChange={(e) => setFiled(e.target.value)} /></div>
      {kind === 'other' && (<>
        <div><label>Nominal share capital (normal filing fee)</label><select className="tl-in" value={slab} onChange={(e) => { setSlab(e.target.value); setCustom(''); }}>
          {NORMAL_FEE_SLABS.map((s) => <option key={s.key} value={s.key}>{s.label}: ₹{s.fee}</option>)}</select></div>
        <div><label>Or enter the normal fee yourself (₹)</label><input className="tl-in" type="number" value={custom} onChange={(e) => setCustom(e.target.value)} placeholder="Use for OPC / small companies" /></div>
        <label><input type="checkbox" checked={s139} onChange={(e) => setS139(e.target.checked)} /> Filed under section 139 or 157 (e.g. ADT-1)</label>
        <label><input type="checkbox" checked={higher} onChange={(e) => setHigher(e.target.checked)} /> Higher additional fee case (repeat late INC-22 / PAS-3)</label>
      </>)}
    </div></div>
    {res && (
      <div className="tl-card">
        <div className="tl-muted">Delay: {res.days} day(s)</div>
        <div className="tl-big">{inr(res.amount)}</div>
        <p>{res.rule}</p>
        {res.caveats.map((c) => <p className="tl-muted" key={c}>{c}</p>)}
      </div>)}
    <div className="tl-card"><h2>Fee multiples used (other forms)</h2>
      <table className="tl-table"><thead><tr><th>Delay</th><th>Additional fee</th><th>Higher additional fee</th></tr></thead>
        <tbody>{ADDITIONAL_FEE_TABLE.map((r) => <tr key={r.label}><td>{r.label}</td><td>{r.multipleOther === null ? `${r.multiple139}x (ss. 139/157 only)` : `${r.multiple139}x`}</td><td>{r.higher ? r.higher + 'x' : 'None'}</td></tr>)}</tbody></table>
      <p className="tl-muted">Normal-fee slabs are the fee-rules amounts for filing a document by nominal share capital. OPC and small companies may differ: enter the fee yourself.</p>
    </div>
    <SourceList sources={[SOURCES.tgFees, SOURCES.mondaqFees, SOURCES.icaiFees, SOURCES.tgAnnual]} status="Based on the Companies (Registration Offices and Fees) Amendment Rules, 2022 (G.S.R. 12(E), in force 1 Jul 2022)." />
  </>);
}
