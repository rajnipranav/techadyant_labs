/** Home page "Chart of the week". To change it, add an entry at the top: the page shows
 *  the newest entry whose `from` date has arrived at build time. */
export interface ChartOfWeek {
  from: string; // YYYY-MM-DD, first day it may show
  asOf: string; // date of the figures, YYYY-MM-DD
  finding: string; // one line, the takeaway
  unit: string;
  rows: { label: string; value: number }[];
  source: string;
  href: string; // where the reader can check it
}

export const chartOfWeek: ChartOfWeek[] = [
  {
    from: '2026-12-25',
    asOf: '2026-12-23',
    finding: 'India can assemble far more solar modules than it can make cells.',
    unit: 'GW of annual capacity',
    rows: [
      { label: 'Solar modules', value: 231 },
      { label: 'Solar cells', value: 49 },
    ],
    source: 'Parliamentary disclosure (PIB PRID 2353789), as reported in Signal S-292',
    href: '/signals/india-clean-energy-manufacturing-231gw-modules-49gw-cells-zero-solar-pli-payout-2026/',
  },
];

export function currentChart(today = new Date().toISOString().slice(0, 10)) {
  const due = chartOfWeek.filter((c) => c.from <= today).sort((a, b) => b.from.localeCompare(a.from));
  return due[0] ?? chartOfWeek[chartOfWeek.length - 1];
}
