/**
 * Rule catalogue + pure calculation logic for the Free Business Tools.
 * No imports on purpose: this file is unit-tested directly with node (scripts/test-comply-tools.mjs).
 *
 * EVIDENCE POLICY: every rule carries its legal basis, the sources it was checked against and a
 * status. Nothing here is presented as verified beyond what the sources support. As of the last
 * review the primary gazette/MCA texts were NOT opened directly; rules were cross-checked against
 * ICAI branch publications and professional commentary (see `sources`). `primaryChecked` stays
 * false until someone confirms each rule on mca.gov.in / egazette.gov.in.
 */

export const RULES_REVIEWED_ON = '2026-12-14';

export type Source = { label: string; url: string; kind: 'icai' | 'commentary' | 'notification-text' };
export type RuleStatus = 'cross-checked' | 'single-source';

export type Rule = {
  code: string;            // form / obligation
  title: string;
  basis: string;           // legal basis as named by the sources
  timing: string;          // human-readable timing
  applies: string;
  status: RuleStatus;
  primaryChecked: boolean;
  sources: Source[];
  notes?: string;
};

const SRC = {
  icaiKyc: { label: 'ICAI Navi Mumbai: DIR-3 KYC amendment', url: 'https://navimumbai.icai.org/detail/59065.aspx', kind: 'icai' } as Source,
  icaiKycNotice: { label: 'ICAI CLCGC: Director KYC compliance (2 Jan 2026)', url: 'https://www.icai.org/post/clcgc-director-kyc-compliance-02012026', kind: 'icai' } as Source,
  icaiFees: { label: 'ICAI Navi Mumbai: Companies (Registration Offices and Fees) Rules, 2014 with Annexure', url: 'https://navimumbai.icai.org/detail/18204.aspx', kind: 'icai' } as Source,
  tgFees: { label: 'Taxguru: MCA fee table, G.S.R. 12(E) dated 11 Jan 2022', url: 'https://taxguru.in/company-law/mca-increases-additional-fee-upto-18-times-normal-filing-fees.html', kind: 'commentary' } as Source,
  mondaqFees: { label: 'Mondaq: additional fee norms', url: 'https://www.mondaq.com/india/fund-management-reits/1157178/mca-notifies-levy-of-additional-fees-norms--sebi-recognizes-accreditation-agency', kind: 'commentary' } as Source,
  tgAnnual: { label: 'Taxguru: Annual ROC Compliance 2026', url: 'https://taxguru.in/?p=1076902', kind: 'commentary' } as Source,
  indiafilings: { label: 'IndiaFilings: ROC filing due dates', url: 'https://www.indiafilings.com/company-annual-filing/roc-filings-due-dates', kind: 'commentary' } as Source,
  tally: { label: 'Tally: MCA due dates (DPT-3, DIR-3 KYC, ADT-1)', url: 'https://tallysolutions.com/business-guides/mca-due-dates-dpt-3-dir-3-kyc-adt-1/', kind: 'commentary' } as Source,
  ipleaders: { label: 'iPleaders: MCA ROC compliance calendar', url: 'https://blog.ipleaders.in/mca-roc-compliance-calendar/', kind: 'commentary' } as Source,
};
export const SOURCES = SRC;

export const RULES: Rule[] = [
  { code: 'AGM', title: 'Annual General Meeting', basis: 'Section 96, Companies Act, 2013', timing: 'Within 6 months of the financial year end (30 Sep for a 31 Mar year end)',
    applies: 'Companies other than One Person Companies', status: 'single-source', primaryChecked: false, sources: [SRC.tgAnnual],
    notes: 'The first AGM and extensions have separate rules and are not modelled here.' },
  { code: 'ADT-1', title: 'Intimation of auditor appointment', basis: 'Section 139, Companies Act, 2013', timing: 'Within 15 days of the AGM at which the appointment is made',
    applies: 'Where an auditor is appointed or re-appointed', status: 'cross-checked', primaryChecked: false, sources: [SRC.tgAnnual, SRC.indiafilings, SRC.tally, SRC.ipleaders] },
  { code: 'AOC-4', title: 'Financial statements filing', basis: 'Section 137, Companies Act, 2013', timing: 'Within 30 days of the AGM',
    applies: 'All companies (AOC-4 XBRL / CFS variants where applicable)', status: 'cross-checked', primaryChecked: false, sources: [SRC.tgAnnual, SRC.indiafilings, SRC.tally] },
  { code: 'MGT-7 / MGT-7A', title: 'Annual return', basis: 'Section 92, Companies Act, 2013', timing: 'Within 60 days of the AGM',
    applies: 'MGT-7A for OPCs and small companies; MGT-7 for others', status: 'cross-checked', primaryChecked: false, sources: [SRC.tgAnnual, SRC.indiafilings, SRC.tally],
    notes: 'Commentary cites a small-company threshold of Rs 10 crore paid-up capital and Rs 100 crore turnover from 1 Dec 2025; confirm your classification.' },
  { code: 'DPT-3', title: 'Return of deposits', basis: 'Companies (Acceptance of Deposits) Rules, 2014 (as cited by the DPT-3 kit)', timing: '30 June each year',
    applies: 'Where applicable (most companies file, including a nil position)', status: 'cross-checked', primaryChecked: false, sources: [SRC.tgAnnual, SRC.tally] },
  { code: 'MSME-1', title: 'Half-yearly return on outstanding MSME payments', basis: 'Not named in the source', timing: 'Apr-Sep half by 31 Oct; Oct-Mar half by 30 Apr',
    applies: 'Where applicable', status: 'single-source', primaryChecked: false, sources: [SRC.tgAnnual],
    notes: 'The source gives dates but names no legal basis. Treat as unconfirmed until checked on mca.gov.in.' },
  { code: 'DIR-3 KYC', title: 'Director KYC', basis: 'Rule 12A, Companies (Appointment and Qualification of Directors) Rules, 2014, as substituted by the Amendment Rules, 2025 (G.S.R. 943(E), 31 Dec 2025; in force 31 Mar 2026)',
    timing: 'Once every third consecutive financial year, on or before 30 June; filed as DIR-3-KYC-Web',
    applies: 'Every individual holding a DIN on 31 March of the financial year', status: 'cross-checked', primaryChecked: false, sources: [SRC.icaiKyc, SRC.icaiKycNotice, SRC.tgAnnual],
    notes: 'A change in mobile number, email or address requires an update within 30 days (per commentary).' },
];

// ───────── dates (UTC, ISO yyyy-mm-dd) ─────────
const pad = (n: number) => String(n).padStart(2, '0');
export const iso = (d: Date) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
export const parseISO = (s: string) => { const [y, m, d] = s.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
export const addDays = (s: string, n: number) => { const d = parseISO(s); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
export function addMonthsClamped(s: string, n: number) {
  const d = parseISO(s); const day = d.getUTCDate();
  const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1));
  const last = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate();
  t.setUTCDate(Math.min(day, last)); return iso(t);
}
export const daysBetween = (from: string, to: string) => Math.round((parseISO(to).getTime() - parseISO(from).getTime()) / 86400000);

// ───────── compliance calendar ─────────
export type CalendarInput = {
  fyEndYear: number;           // financial year ending 31 March of this year (e.g. 2026 = FY 2025-26)
  agmDate?: string;            // actual AGM date if held; otherwise the latest permitted date is assumed
  isSmallOrOpc: boolean;       // chooses MGT-7A vs MGT-7
  msmeApplicable: boolean;
  deposits: boolean;           // DPT-3 applicable
  lastKycFyEndYear?: number;   // FY end year of the last DIR-3 KYC filed (e.g. 2025 for FY 2024-25)
};
export type CalendarItem = { code: string; title: string; due: string | null; dueNote: string; assumption?: string; ruleCode: string };

export function buildCalendar(i: CalendarInput): CalendarItem[] {
  const fyEnd = `${i.fyEndYear}-03-31`;
  const agmLimit = addMonthsClamped(fyEnd, 6);              // 30 Sep
  const agm = i.agmDate || agmLimit;
  const agmAssumed = !i.agmDate;
  const asm = agmAssumed ? 'Assumes the AGM is held on the last permitted date (' + agmLimit + '). Enter the actual AGM date to refine.' : undefined;
  const out: CalendarItem[] = [
    { code: 'AGM', title: 'Hold the AGM', due: agmLimit, dueNote: 'Latest date: within 6 months of year end', ruleCode: 'AGM' },
    { code: 'ADT-1', title: 'Auditor appointment intimation', due: addDays(agm, 15), dueNote: '15 days after the AGM', assumption: asm, ruleCode: 'ADT-1' },
    { code: 'AOC-4', title: 'File financial statements', due: addDays(agm, 30), dueNote: '30 days after the AGM', assumption: asm, ruleCode: 'AOC-4' },
    { code: i.isSmallOrOpc ? 'MGT-7A' : 'MGT-7', title: 'File annual return', due: addDays(agm, 60), dueNote: '60 days after the AGM', assumption: asm, ruleCode: 'MGT-7 / MGT-7A' },
  ];
  if (i.deposits) out.push({ code: 'DPT-3', title: 'Return of deposits', due: `${i.fyEndYear}-06-30`, dueNote: '30 June after year end', ruleCode: 'DPT-3' });
  if (i.msmeApplicable) {
    out.push({ code: 'MSME-1 (H1)', title: 'MSME return, Apr-Sep half', due: `${i.fyEndYear - 1}-10-31`, dueNote: '31 Oct (unconfirmed legal basis)', ruleCode: 'MSME-1' });
    out.push({ code: 'MSME-1 (H2)', title: 'MSME return, Oct-Mar half', due: `${i.fyEndYear}-04-30`, dueNote: '30 Apr (unconfirmed legal basis)', ruleCode: 'MSME-1' });
  }
  if (i.lastKycFyEndYear) {
    out.push({ code: 'DIR-3 KYC', title: 'Director KYC (per director)', due: `${i.lastKycFyEndYear + 3}-06-30`, dueNote: 'Every third consecutive FY, by 30 June', ruleCode: 'DIR-3 KYC',
      assumption: 'Based on the last KYC filing year you entered; confirm each director on the MCA portal.' });
  } else {
    out.push({ code: 'DIR-3 KYC', title: 'Director KYC (per director)', due: null, dueNote: 'Once every third consecutive FY, by 30 June. Enter the last KYC filing year to compute.', ruleCode: 'DIR-3 KYC' });
  }
  return out.sort((a, b) => (a.due ?? '9999').localeCompare(b.due ?? '9999'));
}

// ───────── late-filing fee ─────────
export const NORMAL_FEE_SLABS = [
  { key: 'lt1l', label: 'Nominal capital below Rs 1 lakh', fee: 200 },
  { key: '1to5l', label: 'Rs 1 lakh to below Rs 5 lakh', fee: 300 },
  { key: '5to25l', label: 'Rs 5 lakh to below Rs 25 lakh', fee: 400 },
  { key: '25lto1cr', label: 'Rs 25 lakh to below Rs 1 crore', fee: 500 },
  { key: 'ge1cr', label: 'Rs 1 crore or more', fee: 600 },
] as const;

export const ADDITIONAL_FEE_TABLE = [
  { upTo: 15, label: 'Up to 15 days', note: 'ss. 139 and 157 only', multiple139: 1, multipleOther: null as number | null, higher: null as number | null },
  { upTo: 30, label: 'Over 15 and up to 30 days (ss. 139/157); up to 30 days (other forms)', multiple139: 2, multipleOther: 2, higher: 3 },
  { upTo: 60, label: 'Over 30 and up to 60 days', multiple139: 4, multipleOther: 4, higher: 6 },
  { upTo: 90, label: 'Over 60 and up to 90 days', multiple139: 6, multipleOther: 6, higher: 9 },
  { upTo: 180, label: 'Over 90 and up to 180 days', multiple139: 10, multipleOther: 10, higher: 15 },
  { upTo: Infinity, label: 'Beyond 180 days', multiple139: 12, multipleOther: 12, higher: 18 },
];

export type FeeInput = {
  kind: 'annual' | 'other';          // annual = forms under ss. 92 / 137 (AOC-4, MGT-7/7A); other = the multiples table
  dueDate: string; filingDate: string;
  normalFee?: number;                // required for 'other'
  section139or157?: boolean;
  higherAdditional?: boolean;        // repeat-default case (INC-22 / PAS-3) per Note 1
};
export type FeeResult = { days: number; amount: number; multiple: number | null; rule: string; caveats: string[] };

export function lateFee(i: FeeInput): FeeResult {
  const days = daysBetween(i.dueDate, i.filingDate);
  const caveats = [
    'Additional fee only. Penalties on the company and its officers, prosecution and any adjudication are separate and are not calculated.',
    'Time-bound MCA relief schemes (if any are open) are not applied.',
  ];
  if (days <= 0) return { days: 0, amount: 0, multiple: null, rule: 'Filed on or before the due date: no additional fee.', caveats: [] };
  if (i.kind === 'annual') {
    return { days, amount: days * 100, multiple: null, rule: 'Forms under sections 92 and 137 (AOC-4, MGT-7/7A): Rs 100 per day of delay, with no upper limit, per the fee rules as summarised by commentary.', caveats };
  }
  const normal = i.normalFee ?? 0;
  const row = ADDITIONAL_FEE_TABLE.find((r) => days <= r.upTo)!;
  let m: number | null = i.section139or157 ? row.multiple139 : row.multipleOther;
  if (m === null) { // 'up to 15 days' row exists only for ss.139/157; other forms start at the 30-day band
    m = ADDITIONAL_FEE_TABLE[1].multipleOther!;
  }
  let usedHigher = false;
  if (i.higherAdditional && row.higher !== null) { m = row.higher; usedHigher = true; }
  const rule = `${row.label}: ${m}x the normal filing fee${usedHigher ? ' (higher additional fee; the regular additional fee is not also charged)' : ''}.`;
  return { days, amount: Math.round(m * normal * 100) / 100, multiple: m, rule, caveats };
}
