import Link from 'next/link';
import programmesFile from '../../data/programme-intelligence/programmes.json';
import { allPlayers, playerSlug } from '../research/atlas';
import { VIDEOS } from '../lib/videos';
import { researchDocs, type Doc } from '../lib/researchIndex';
import { SIGNAL_RELATED } from '../signals/related-overrides';

interface Item {
  href: string;
  kind: 'Report' | 'Signal' | 'Company' | 'Programme' | 'Video';
  label: string;
  title: string;
}

/** Words that say nothing about a topic. */
const STOP = new Set(('india indian indias the and for with from into over under its his her are was will can how why what when who ' +
  'new first more than this that their report signal market industry industrial ecosystem strategic strategy technology technologies ' +
  'manufacturing supply chain value crore lakh billion million plan programme mission project scheme national government policy ' +
  'global opportunity map build builds building set sets launches announces signs opens approves 2024 2025 2026 2027 2030 2035 ' +
  'bottleneck shortage squeeze cycle gap race bet crosses move moves next beyond inside real test question independent intelligence ' +
  'transformation labs techadyant capacity crosses moves stage rs gets now still but not all one two three').split(' '));

const terms = (title: string) => new Set(
  title.toLowerCase().replace(/[’']s\b/g, '').replace(/high[- ]power(ed)?/g, '').split(/[^a-z0-9]+/)
    .filter((w) => w.length > 2 && !STOP.has(w))
    .map((w) => (w.length > 4 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w)),
);

let weights: { ids: Map<string, number>; words: Map<string, number> } | null = null;

/** Rare names and words count for more than ones that appear everywhere. */
function rarity(docs: Doc[]) {
  if (weights) return weights;
  const count = (sets: Set<string>[]) => {
    const seen = new Map<string, number>();
    for (const set of sets) for (const k of set) seen.set(k, (seen.get(k) ?? 0) + 1);
    return new Map([...seen].map(([k, n]) => [k, Math.log(1 + sets.length / n)]));
  };
  weights = { ids: count(docs.map((d) => d.ids)), words: count(docs.map((d) => terms(d.title))) };
  return weights;
}

/** "Related research" at the end of a report or signal: ranked by shared
 *  organisations and topic words, then domain, then date. */
export function RelatedContent({
  kind,
  slug,
  domain,
  heading = 'Related research',
}: {
  kind: 'report' | 'signal';
  slug: string;
  domain?: string;
  heading?: string;
}) {
  const docs = researchDocs();
  const w = rarity(docs);
  const self = `/${kind}s/${slug}/`;
  const me = docs.find((d) => d.href === self);
  const myIds = me?.ids ?? new Set<string>();
  // The title and slug say what the piece is about; its summary counts for half.
  const titleWords = terms(`${me?.title ?? ''} ${slug.replace(/-/g, ' ')}`);
  const aboutWords = terms(me?.about ?? '');
  const wordScore = (text: string) => [...terms(text)].reduce(
    (n, t) => n + (w.words.get(t) ?? 4) * (titleWords.has(t) ? 1 : aboutWords.has(t) ? 0.5 : 0), 0);

  const scored = docs
    .filter((d) => d.href !== self)
    .map((d) => ({
      d,
      // Capped, so one passing company name cannot outweigh the subject itself.
      topic: Math.min(6, [...d.ids].reduce((n, id) => n + (myIds.has(id) ? w.ids.get(id) ?? 0 : 0), 0))
        + wordScore(`${d.title} ${d.slug.replace(/-/g, ' ')}`) + (d.domain === domain ? 2 : 0),
    }))
    .sort((a, b) => b.topic - a.topic
      || Number(b.d.domain === domain) - Number(a.d.domain === domain)
      || b.d.date.localeCompare(a.d.date));
  const toItem = (d: Doc): Item => ({ href: d.href, kind: d.kind, label: d.domain, title: d.title });
  const best = (k: Doc['kind'], n: number) => scored.filter((s) => s.d.kind === k).slice(0, n);
  const companies: Item[] = allPlayers
    .filter((p) => myIds.has(p.id))
    .sort((a, b) => (w.ids.get(b.id) ?? 0) - (w.ids.get(a.id) ?? 0))
    .slice(0, 2)
    .map((p) => ({ href: `/research/players/${playerSlug(p.id)}/`, kind: 'Company', label: p.type, title: p.name }));

  const programmes: Item[] = programmesFile.programmes
    .map((p) => ({ p, score: wordScore(`${p.name} ${p.short_name}`) }))
    .filter((x) => x.score >= 3)
    .sort((a, b) => b.score - a.score)
    .slice(0, 1)
    .map(({ p }) => ({ href: `/research/programmes/${p.slug}/`, kind: 'Programme', label: 'Dossier', title: p.name }));

  const videos: Item[] = VIDEOS
    // A report already embeds its own video higher up the page.
    .filter((v) => !v.placements.some((pl) => pl.type === kind + 's' || (pl.type === kind && pl.slug === slug)))
    // One shared word is not enough to recommend a film.
    .map((v) => ({ v, score: wordScore(v.title), shared: [...terms(v.title)].filter((t) => titleWords.has(t)).length }))
    .filter((x) => x.shared > 1)
    .sort((a, b) => b.score - a.score)
    .slice(0, 1)
    .map(({ v }) => ({ href: `/videos/${v.slug}/`, kind: 'Video', label: v.durationLabel, title: v.title }));

  const picked: Item[] = (kind === 'signal' ? SIGNAL_RELATED[slug] ?? [] : [])
    .map((href) => docs.find((d) => d.href === href))
    .filter((d): d is Doc => Boolean(d))
    .map(toItem);

  const extras = [...companies, ...programmes, ...videos].slice(0, 3);
  // Signals are far more numerous, so hold two places for reports.
  const reportPicks = best('Report', 2);
  const research = [...reportPicks, ...best('Signal', 6 - extras.length - reportPicks.length)]
    .sort((a, b) => scored.indexOf(a) - scored.indexOf(b))
    .map((s) => toItem(s.d));
  const items = [...new Map(
    [...picked, ...research, ...extras].map((i) => [i.href, i]),
  ).values()].slice(0, 6);
  if (!items.length) return null;

  return (
    <section className="wrap-narrow" style={{ paddingTop: 8, paddingBottom: 20 }}>
      <div className="section-head-ed">
        <div>
          <div className="ed-kicker">Keep reading</div>
          <h2>{heading}</h2>
        </div>
      </div>
      <div className="atlas-entrypoints">
        {items.map((i) => (
          <Link key={i.href} href={i.href} className="atlas-entry" data-track="related_click" data-block="related-research">
            <div className="ae-k">{i.kind} · {i.label}</div>
            <p>{i.title}</p>
            <span className="see-all">{i.kind === 'Video' ? 'Watch' : 'Read'} →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
