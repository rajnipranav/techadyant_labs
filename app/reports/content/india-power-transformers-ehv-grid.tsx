import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { TocItem } from '../../components/ReportReader';

/* India's Transformer Squeeze: EHV grid equipment supply chain.
   Long-form reading edition read at build time from the co-located .body.html.
   Purchase CTAs point at the on-page access panel (#get-report-access). */

export const toc: TocItem[] = [
  { id: 'the-thesis', label: 'The Thesis' },
  { id: 'key-numbers', label: 'Key Numbers' },
  { id: 'delivery-gradient', label: 'The Delivery Gradient' },
  { id: 'working-verdict', label: 'Working Verdict' },
  { id: 'crgo-import-dependency', label: 'CRGO Import Dependency' },
  { id: 'bushings', label: 'Bushings' },
  { id: 'testing-qualification', label: 'Testing and Qualification' },
  { id: 'capacity-announcements', label: 'Capacity Announcements' },
  { id: 'what-to-watch', label: 'What to Watch' },
  { id: 'faq', label: 'Frequently Asked Questions' },
  { id: 'sources-methodology', label: 'Sources & Methodology' },
  { id: 'get-the-report', label: 'Get the Full Report' },
];

const BODY = readFileSync(
  path.join(process.cwd(), 'app', 'reports', 'content', 'india-power-transformers-ehv-grid.body.html'),
  'utf8',
);

export function ReportContent() {
  // eslint-disable-next-line react/no-danger
  return <div className="rv-longform" dangerouslySetInnerHTML={{ __html: BODY }} />;
}
