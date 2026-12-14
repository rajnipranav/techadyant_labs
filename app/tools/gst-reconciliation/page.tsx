'use client';

import { useMemo, useState } from 'react';
import { parseCSV, reconcile, toRows, type Row } from '../lib/recon';
import { Disclaimer, ToolHead } from '../lib/ui';

const inr = (n: number) => n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const SAMPLE = 'GSTIN,Invoice No,Invoice Date,Taxable Value,Tax\n27AAAAA0000A1Z5,INV-001,2026-04-01,1000,180';

function Drop({ label, onText }: { label: string; onText: (t: string) => void }) {
  return (<div><label className="tl-label">{label}</label>
    <input className="tl-in" type="file" accept=".csv,text/csv" onChange={async (e) => { const f = e.target.files?.[0]; if (f) onText(await f.text()); }} /></div>);
}

export default function GstRecon() {
  const [a, setA] = useState(''); const [b, setB] = useState(''); const [tol, setTol] = useState(1);
  const pa = useMemo(() => (a ? toRows(parseCSV(a)) : null), [a]);
  const pb = useMemo(() => (b ? toRows(parseCSV(b)) : null), [b]);
  const res = useMemo(() => (pa && pb && !pa.missing.length && !pb.missing.length ? reconcile(pa.rows, pb.rows, tol) : null), [pa, pb, tol]);
  const rowsTable = (rows: Row[]) => (<table className="tl-table"><thead><tr><th>GSTIN</th><th>Invoice</th><th>Date</th><th>Taxable</th><th>Tax</th></tr></thead>
    <tbody>{rows.map((r, i) => <tr key={i}><td>{r.gstin}</td><td>{r.invoice}</td><td>{r.date}</td><td>{inr(r.taxable)}</td><td>{inr(r.tax)}</td></tr>)}</tbody></table>);

  return (<>
    <ToolHead title="GST Reconciliation Tool" lede="Compare your purchase register with GSTR-2B data. Files are read in your browser and are not uploaded anywhere." />
    <Disclaimer>A data comparison only. It does not decide input credit eligibility.</Disclaimer>
    <div className="tl-card"><div className="tl-form">
      <Drop label="1. Purchase register (your books), CSV" onText={setA} />
      <Drop label="2. GSTR-2B data, CSV" onText={setB} />
      <div><label className="tl-label">Amount tolerance (₹) on taxable value and tax</label><input className="tl-in" type="number" min={0} step={0.5} value={tol} onChange={(e) => setTol(Number(e.target.value))} /></div>
    </div>
    <p className="tl-muted">Each file needs a header row with columns for GSTIN, invoice number, invoice date, taxable value and total tax, for example:</p>
    <div className="tl-res" style={{ fontFamily: 'monospace', fontSize: 12 }}>{SAMPLE}</div>
    <p className="tl-muted">Invoices are matched on supplier GSTIN plus invoice number, ignoring case, punctuation and leading zeros. Rows sharing both are summed. Tax is the combined IGST+CGST+SGST figure; export GSTR-2B from the portal and add a combined tax column if needed.</p>
    {[pa, pb].map((p, i) => p && p.missing.length ? <p key={i} className="tl-muted" style={{ color: '#e2725b' }}>File {i + 1}: could not find column(s): {p.missing.join(', ')}</p> : null)}</div>
    {res && (<>
      <div className="tl-card"><div className="tl-grid">
        <div><div className="tl-muted">Matched</div><div className="tl-big">{res.matched.length}</div></div>
        <div><div className="tl-muted">Amount differs</div><div className="tl-big">{res.mismatch.length}</div></div>
        <div><div className="tl-muted">In books, not in GSTR-2B</div><div className="tl-big">{res.onlyBooks.length}</div></div>
        <div><div className="tl-muted">In GSTR-2B, not in books</div><div className="tl-big">{res.only2b.length}</div></div>
      </div></div>
      {res.mismatch.length > 0 && <div className="tl-card"><h2>Amount differs</h2><table className="tl-table"><thead><tr><th>GSTIN / invoice</th><th>Books taxable</th><th>2B taxable</th><th>Δ taxable</th><th>Books tax</th><th>2B tax</th><th>Δ tax</th></tr></thead>
        <tbody>{res.mismatch.map((m) => <tr key={m.key}><td>{m.books.gstin}<br />{m.books.invoice}</td><td>{inr(m.books.taxable)}</td><td>{inr(m.gst.taxable)}</td><td>{inr(m.dTaxable)}</td><td>{inr(m.books.tax)}</td><td>{inr(m.gst.tax)}</td><td>{inr(m.dTax)}</td></tr>)}</tbody></table></div>}
      {res.onlyBooks.length > 0 && <div className="tl-card"><h2>In books, not in GSTR-2B</h2>{rowsTable(res.onlyBooks)}</div>}
      {res.only2b.length > 0 && <div className="tl-card"><h2>In GSTR-2B, not in books</h2>{rowsTable(res.only2b)}</div>}
    </>)}
  </>);
}
