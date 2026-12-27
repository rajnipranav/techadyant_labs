import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { TocItem } from '../../components/ReportReader';

/* Who Owns the Design? DAP 2026 free draft edition. Body is read at build time from
   the co-located .body.html. The paid edition will later reuse this slug. */

export const toc: TocItem[] = [
  { id: 'thesis', label: 'The Thesis' },
  { id: 'numbers', label: 'The Draft at a Glance' },
  { id: 'changes', label: 'DAP 2020 vs Draft' },
  { id: 'order', label: 'Category Order' },
  { id: 'findings', label: 'Six Provisions' },
  { id: 'transition', label: 'Ongoing Cases' },
  { id: 'implications', label: 'Who Should Pay Attention' },
  { id: 'faq', label: 'Common Questions' },
  { id: 'sources', label: 'Sources' },
  { id: 'full-report', label: 'The Full Guide' },
];

const BODY = readFileSync(
  path.join(process.cwd(), 'app', 'reports', 'content', 'defence-acquisition-procedure-2026-guide.body.html'),
  'utf8',
);

export function ReportContent() {
  // eslint-disable-next-line react/no-danger
  return <div className="rv-longform" dangerouslySetInnerHTML={{ __html: BODY }} />;
}
