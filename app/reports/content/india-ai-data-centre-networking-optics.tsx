import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { TocItem } from '../../components/ReportReader';

/* India AI Data Centre Networking and Optical Interconnects.
   Long-form reading edition read at build time from the co-located .body.html.
   Purchase CTAs point at the on-page access panel (#get-report-access). */

export const toc: TocItem[] = [
  { id: 'thesis', label: 'The Thesis' },
  { id: 'numbers', label: 'Evidence at a Glance' },
  { id: 'findings', label: 'Key Findings' },
  { id: 'framework', label: 'The Six-Stage Chain' },
  { id: 'implications', label: 'Implications' },
  { id: 'figures', label: 'Figures' },
  { id: 'tables', label: 'Evidence Tables' },
  { id: 'workbook', label: 'Inside the Data Workbook' },
  { id: 'watch', label: 'What to Watch' },
  { id: 'faq', label: 'Frequently Asked Questions' },
  { id: 'method', label: 'Evidence Base & Limitations' },
  { id: 'get-the-report', label: 'Get the Full Report' },
];

const BODY = readFileSync(
  path.join(process.cwd(), 'app', 'reports', 'content', 'india-ai-data-centre-networking-optics.body.html'),
  'utf8',
);

export function ReportContent() {
  // eslint-disable-next-line react/no-danger
  return <div className="rv-longform" dangerouslySetInnerHTML={{ __html: BODY }} />;
}
