/** Every published report and live signal with the organisations it names.
 *  Built once per build, server only. */
import fs from 'node:fs';
import path from 'node:path';
import { reports } from '../reports/data';
import { signals } from '../signals/data';
import { mentionedIds } from './atlasNames';

export interface Doc {
  kind: 'Report' | 'Signal';
  slug: string;
  href: string;
  title: string;
  domain: string;
  date: string;
  /** Summary or excerpt: a weaker statement of the topic than the title. */
  about: string;
  ids: Set<string>;
}

/** Report prose lives in a .tsx component, an .body.html file, or both. */
function reportSource(slug: string): string {
  const dir = path.join(process.cwd(), 'app', 'reports', 'content');
  return ['.tsx', '.body.html']
    .map((ext) => { try { return fs.readFileSync(path.join(dir, slug + ext), 'utf8'); } catch { return ''; } })
    .join(' ')
    .replace(/&amp;/g, '&');
}

let cache: Doc[] | null = null;

export function researchDocs(): Doc[] {
  cache ??= [
    ...reports.filter((r) => r.status === 'published').map((r): Doc => ({
      kind: 'Report', slug: r.slug, href: `/reports/${r.slug}/`, title: r.title, domain: r.domain, date: r.published, about: r.summary,
      ids: mentionedIds([r.title, r.summary, reportSource(r.slug)].join(' ')),
    })),
    ...signals.filter((s) => s.status !== 'placeholder').map((s): Doc => ({
      kind: 'Signal', slug: s.slug, href: `/signals/${s.slug}/`, title: s.title, domain: s.domain, date: s.date, about: s.excerpt,
      ids: mentionedIds([
        s.title, s.excerpt, ...(s.takeaways ?? []),
        ...(s.body ?? []).flatMap((b) => [b.text ?? '', ...(b.items ?? []), ...(b.rows ?? []).flat()]),
      ].join(' ')),
    })),
  ];
  return cache;
}
