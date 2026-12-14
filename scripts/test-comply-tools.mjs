import assert from 'node:assert/strict';
import { buildCalendar, lateFee, addDays, addMonthsClamped, daysBetween } from '../app/tools/lib/engine.ts';
import { reconcile, parseCSV, normInvoice } from '../app/tools/lib/recon.ts';

// dates
assert.equal(addMonthsClamped('2026-03-31', 6), '2026-09-30');
assert.equal(addDays('2026-09-30', 15), '2026-10-15');
assert.equal(addDays('2026-09-30', 30), '2026-10-30');
assert.equal(addDays('2026-09-30', 60), '2026-11-29');
assert.equal(daysBetween('2026-10-30', '2026-11-09'), 10);

// calendar vs published examples (AGM 30 Sep 2026 -> ADT-1 15 Oct, AOC-4 30 Oct, MGT-7 29 Nov)
const c = buildCalendar({ fyEndYear: 2026, isSmallOrOpc: false, msmeApplicable: true, deposits: true, lastKycFyEndYear: 2025 });
const get = (k) => c.find((x) => x.code === k).due;
assert.equal(get('ADT-1'), '2026-10-15'); assert.equal(get('AOC-4'), '2026-10-30'); assert.equal(get('MGT-7'), '2026-11-29');
assert.equal(get('DPT-3'), '2026-06-30'); assert.equal(get('DIR-3 KYC'), '2028-06-30');
assert.equal(get('MSME-1 (H1)'), '2025-10-31'); assert.equal(get('MSME-1 (H2)'), '2026-04-30');
assert.equal(buildCalendar({ fyEndYear: 2026, isSmallOrOpc: true, msmeApplicable: false, deposits: false }).some((x) => x.code === 'MGT-7A'), true);

// late fee
assert.equal(lateFee({ kind: 'annual', dueDate: '2026-10-30', filingDate: '2026-11-09' }).amount, 1000);
assert.equal(lateFee({ kind: 'annual', dueDate: '2026-10-30', filingDate: '2026-10-30' }).amount, 0);
assert.equal(lateFee({ kind: 'other', dueDate: '2026-01-01', filingDate: '2026-01-11', normalFee: 300, section139or157: true }).amount, 300);   // 1x
assert.equal(lateFee({ kind: 'other', dueDate: '2026-01-01', filingDate: '2026-01-11', normalFee: 300 }).multiple, 2);                             // other forms start at 2x
assert.equal(lateFee({ kind: 'other', dueDate: '2026-01-01', filingDate: '2026-02-20', normalFee: 400 }).amount, 1600);  // 50d -> 4x
assert.equal(lateFee({ kind: 'other', dueDate: '2026-01-01', filingDate: '2026-02-20', normalFee: 400, higherAdditional: true }).amount, 2400); // 6x
assert.equal(lateFee({ kind: 'other', dueDate: '2025-01-01', filingDate: '2026-01-01', normalFee: 600 }).amount, 7200);   // >180 -> 12x
assert.equal(lateFee({ kind: 'other', dueDate: '2026-01-01', filingDate: '2026-01-16', normalFee: 200, section139or157: true }).multiple, 1); // day 15 boundary
assert.equal(lateFee({ kind: 'other', dueDate: '2026-01-01', filingDate: '2026-01-17', normalFee: 200, section139or157: true }).multiple, 2); // day 16

// reconciliation
assert.equal(normInvoice(' INV/0012-A '), 'INV12A');
const rows = parseCSV('GSTIN,Invoice No,Date,Taxable,Tax\n27AAAAA0000A1Z5,INV-001,2026-04-01,"1,000.00",180\n27AAAAA0000A1Z5,INV-002,2026-04-02,500,90\n29BBBBB1111B1Z2,X9,2026-04-03,100,18');
assert.equal(rows.length, 4);
const books = [
  { gstin: '27AAAAA0000A1Z5', invoice: 'INV-001', date: '2026-04-01', taxable: 1000, tax: 180 },
  { gstin: '27AAAAA0000A1Z5', invoice: 'INV-002', date: '2026-04-02', taxable: 500, tax: 90 },
  { gstin: '29BBBBB1111B1Z2', invoice: 'ONLYBOOKS', date: '2026-04-03', taxable: 10, tax: 1.8 },
];
const g2b = [
  { gstin: '27AAAAA0000A1Z5', invoice: 'inv/001', date: '2026-04-01', taxable: 1000, tax: 180 },
  { gstin: '27AAAAA0000A1Z5', invoice: 'INV-002', date: '2026-04-02', taxable: 500, tax: 95 },
  { gstin: '33CCCCC2222C1Z9', invoice: 'ONLY2B', date: '2026-04-04', taxable: 20, tax: 3.6 },
];
const r = reconcile(books, g2b, 1);
assert.equal(r.matched.length, 1); assert.equal(r.mismatch.length, 1); assert.equal(r.onlyBooks.length, 1); assert.equal(r.only2b.length, 1);
console.log('all tests passed');
