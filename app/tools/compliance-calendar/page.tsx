'use client';

import { useMemo, useState } from 'react';
import { buildCalendar, RULES } from '../lib/engine';
import { Disclaimer, SourceList, ToolHead } from '../lib/ui';

export default function CalendarTool() {
  const thisYear = new Date().getFullYear();
  const [fy, setFy] = useState(thisYear + (new Date().getMonth() >= 3 ? 1 : 0));
  const [agm, setAgm] = useState('');
  const [small, setSmall] = useState(false);
  const [msme, setMsme] = useState(false);
  const [dep, setDep] = useState(true);
  const [kyc, setKyc] = useState<number | ''>('');

  const items = useMemo(() => buildCalendar({ fyEndYear: fy, agmDate: agm || undefined, isSmallOrOpc: small, msmeApplicable: msme, deposits: dep, lastKycFyEndYear: kyc === '' ? undefined : kyc }), [fy, agm, small, msme, dep, kyc]);
  const csv = () => {
    const body = ['Form,Obligation,Due date,Basis'].concat(items.map((i) => `"${i.code}","${i.title}","${i.due ?? ''}","${i.dueNote}"`)).join('\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([body], { type: 'text/csv' })); a.download = `compliance-calendar-FY${fy - 1}-${String(fy).slice(2)}.csv`; a.click();
  };
  const used = RULES.filter((r) => items.some((i) => i.ruleCode === r.code));
  const sources = Array.from(new Map(used.flatMap((r) => r.sources).map((s) => [s.url, s])).values());

  return (<>
    <ToolHead title="Compliance Calendar" lede="Annual ROC due dates for a private limited company with a 31 March year end." />
    <Disclaimer />
    <div className="tl-card"><div className="tl-form">
      <div><label>Financial year ending 31 March</label><input className="tl-in" type="number" value={fy} onChange={(e) => setFy(Number(e.target.value))} /></div>
      <div><label>Actual AGM date (optional)</label><input className="tl-in" type="date" value={agm} onChange={(e) => setAgm(e.target.value)} /></div>
      <div><label>Last DIR-3 KYC filed for FY ending March of (optional)</label><input className="tl-in" type="number" placeholder="e.g. 2025" value={kyc} onChange={(e) => setKyc(e.target.value ? Number(e.target.value) : '')} /></div>
      <label><input type="checkbox" checked={small} onChange={(e) => setSmall(e.target.checked)} /> Small company or OPC (MGT-7A)</label>
      <label><input type="checkbox" checked={dep} onChange={(e) => setDep(e.target.checked)} /> Include DPT-3</label>
      <label><input type="checkbox" checked={msme} onChange={(e) => setMsme(e.target.checked)} /> Include MSME-1 (basis unconfirmed)</label>
    </div></div>
    <div className="tl-card">
      <table className="tl-table"><thead><tr><th>Form</th><th>Obligation</th><th>Due</th><th>Basis</th></tr></thead>
        <tbody>{items.map((i) => (
          <tr key={i.code}><td><b>{i.code}</b></td><td>{i.title}</td><td>{i.due ?? 'See note'}</td>
            <td>{i.dueNote}{i.assumption ? <div className="tl-muted">{i.assumption}</div> : null}</td></tr>))}</tbody></table>
      <p style={{ marginTop: 12 }}><button className="tl-btn" onClick={csv}>Download CSV</button></p>
      <p className="tl-muted">Dates falling on holidays and any MCA extensions are not applied. Check the MCA portal for the current due date.</p>
    </div>
    <SourceList sources={sources} />
  </>);
}
