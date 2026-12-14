/** GST purchase-register vs GSTR-2B style comparison. Pure functions; runs in the browser, nothing is uploaded. */

export type Row = { gstin: string; invoice: string; date: string; taxable: number; tax: number };
export type Pair = { key: string; books: Row; gst: Row; dTaxable: number; dTax: number };
export type Result = { matched: Pair[]; mismatch: Pair[]; onlyBooks: Row[]; only2b: Row[] };

export const normGstin = (s: string) => s.toUpperCase().replace(/\s+/g, '');
/** Uppercase, drop punctuation, drop leading zeros inside numeric runs (INV/0012-A -> INV12A). */
export const normInvoice = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/(?<![0-9])0+(?=[0-9])/g, '');
const keyOf = (r: Row) => `${normGstin(r.gstin)}|${normInvoice(r.invoice)}`;
const r2 = (n: number) => Math.round(n * 100) / 100;

export function parseCSV(text: string): string[][] {
  const rows: string[][] = []; let row: string[] = []; let cur = ''; let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(cur); cur = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cur); cur = ''; if (row.some((x) => x.trim() !== '')) rows.push(row); row = []; }
    else cur += c;
  }
  row.push(cur); if (row.some((x) => x.trim() !== '')) rows.push(row);
  return rows;
}

const ALIASES: Record<keyof Row, string[]> = {
  gstin: ['gstin', 'gstinofsupplier', 'suppliergstin', 'gstinuin', 'ctin'],
  invoice: ['invoiceno', 'invoicenumber', 'invoice', 'invno', 'billno', 'documentnumber'],
  date: ['invoicedate', 'date', 'invdate', 'billdate', 'documentdate'],
  taxable: ['taxablevalue', 'taxable', 'taxableamount', 'taxablevalue(₹)', 'taxablevalue(rs)'],
  tax: ['tax', 'totaltax', 'taxamount', 'gst', 'totalgst', 'igst+cgst+sgst'],
};
const flat = (s: string) => s.toLowerCase().replace(/[^a-z0-9+()₹]/g, '');
const num = (s: string) => { const n = parseFloat(String(s).replace(/[,₹\s]/g, '')); return Number.isFinite(n) ? n : 0; };

/** First row is the header. Returns mapped rows and the names of any columns that could not be found. */
export function toRows(table: string[][]): { rows: Row[]; missing: string[] } {
  if (table.length === 0) return { rows: [], missing: ['(empty file)'] };
  const head = table[0].map(flat);
  const idx = {} as Record<keyof Row, number>; const missing: string[] = [];
  (Object.keys(ALIASES) as (keyof Row)[]).forEach((k) => {
    const i = head.findIndex((h) => ALIASES[k].includes(h));
    if (i < 0) missing.push(k); idx[k] = i;
  });
  if (missing.length) return { rows: [], missing };
  const rows = table.slice(1).map((c) => ({
    gstin: (c[idx.gstin] ?? '').trim(), invoice: (c[idx.invoice] ?? '').trim(), date: (c[idx.date] ?? '').trim(),
    taxable: num(c[idx.taxable] ?? ''), tax: num(c[idx.tax] ?? ''),
  })).filter((r) => r.gstin || r.invoice);
  return { rows, missing };
}

function group(rows: Row[]) {
  const m = new Map<string, Row>();
  for (const r of rows) {
    const k = keyOf(r); const e = m.get(k);
    if (e) { e.taxable = r2(e.taxable + r.taxable); e.tax = r2(e.tax + r.tax); } else m.set(k, { ...r });
  }
  return m;
}

/** tolerance: rupees of difference accepted on each of taxable value and tax. */
export function reconcile(books: Row[], gst: Row[], tolerance: number): Result {
  const b = group(books); const g = group(gst);
  const out: Result = { matched: [], mismatch: [], onlyBooks: [], only2b: [] };
  for (const [k, br] of b) {
    const gr = g.get(k);
    if (!gr) { out.onlyBooks.push(br); continue; }
    const dTaxable = r2(br.taxable - gr.taxable); const dTax = r2(br.tax - gr.tax);
    const pair = { key: k, books: br, gst: gr, dTaxable, dTax };
    (Math.abs(dTaxable) <= tolerance && Math.abs(dTax) <= tolerance ? out.matched : out.mismatch).push(pair);
    g.delete(k);
  }
  out.only2b = [...g.values()];
  return out;
}
