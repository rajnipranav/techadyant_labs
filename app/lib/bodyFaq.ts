import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

export interface Faq { q: string; a: string }

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', hellip: '…' };

const plain = (html: string) =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n] ?? m)
    .replace(/\s+/g, ' ')
    .replace(/ ([.,;:?!)])/g, '$1')
    .trim();

/** The questions and answers a report's HTML body already shows, or [] if it has none. */
export function bodyFaq(slug: string): Faq[] {
  const file = path.join(process.cwd(), 'app', 'reports', 'content', `${slug}.body.html`);
  if (!existsSync(file)) return [];
  const html = readFileSync(file, 'utf8');
  const heading = /<h2[^>]*>(?:(?!<\/h2>)[\s\S])*?(?:frequently asked|common questions)(?:(?!<\/h2>)[\s\S])*?<\/h2>/i.exec(html);
  if (!heading) return [];
  const section = html.slice(heading.index + heading[0].length).split(/<h2[\s>]|<\/section>/i)[0];
  return [...section.matchAll(/<details[^>]*>\s*<summary[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/gi)]
    .map((m) => ({ q: plain(m[1]), a: plain(m[2]) }))
    .filter((f) => f.q && f.a);
}
