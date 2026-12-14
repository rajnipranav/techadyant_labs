'use client';

import { useState } from 'react';
import { Disclaimer, ToolHead } from '../lib/ui';

// General record-readiness list. It states no legal thresholds or deadlines.
const GROUPS: { title: string; items: string[] }[] = [
  { title: 'Books and ledgers', items: ['Trial balance agreed to the general ledger', 'All bank accounts reconciled to the year-end date, with statements', 'Cash book and petty-cash balance confirmed', 'Opening balances agree to last year\'s signed financial statements', 'Journal entries and year-end adjustments listed with support'] },
  { title: 'Assets and liabilities', items: ['Fixed asset register with additions, disposals and depreciation workings', 'Inventory count sheets and valuation workings', 'Debtor and creditor ageing lists, with balance confirmations where possible', 'Loan agreements, sanction letters and lender statements', 'Provisions and contingent liabilities listed with basis'] },
  { title: 'Income and expenses', items: ['Sales and purchase registers agreed to the ledger', 'Material contracts and customer or vendor agreements', 'Payroll registers and supporting records', 'Related-party transactions listed with counterparties and amounts', 'Director remuneration and related approvals'] },
  { title: 'Tax records', items: ['GST returns reconciled to books (sales, purchases, input credit)', 'TDS / TCS returns and challans reconciled to books', 'Income tax: advance tax paid, prior-year assessments and notices', 'Any notices, demands or ongoing proceedings with the tax authorities'] },
  { title: 'Statutory and governance records', items: ['Minutes of board and general meetings for the year', 'Statutory registers (members, directors, charges) up to date', 'MCA filings made during the year, with SRNs and challans', 'Share capital movements with supporting resolutions and forms', 'Details of directors and their disclosures of interest'] },
  { title: 'Other', items: ['Prior-year audit report and management letter points', 'Management representations and list of subsequent events', 'Bank and legal confirmations requested by the auditor'] },
];

export default function AuditChecklist() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const total = GROUPS.reduce((n, g) => n + g.items.length, 0);
  const count = Object.values(done).filter(Boolean).length;
  return (<>
    <ToolHead title="Audit Checklist" lede="Get your records ready before the statutory audit begins. Tick items off and print the list for your team." />
    <Disclaimer>A general readiness list, not exhaustive. Your auditor will tell you what they need for your company.</Disclaimer>
    <div className="tl-card tl-noprint"><b>{count} of {total} ready</b> <button className="tl-btn" style={{ marginLeft: 12 }} onClick={() => window.print()}>Print</button> <button className="tl-btn" onClick={() => setDone({})}>Reset</button></div>
    {GROUPS.map((g) => (
      <div className="tl-card" key={g.title}><h2>{g.title}</h2>
        {g.items.map((it) => { const k = g.title + it; return (
          <label className="tl-check" key={k}><input type="checkbox" checked={!!done[k]} onChange={(e) => setDone({ ...done, [k]: e.target.checked })} /><span style={{ textDecoration: done[k] ? 'line-through' : 'none', opacity: done[k] ? .6 : 1 }}>{it}</span></label>); })}
      </div>))}
  </>);
}
