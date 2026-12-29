'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { reports } from '../reports/data';
import { signals } from '../signals/data';
import { allPlayers, playerSlug, corridorsOrdered, meta, corridorByCode } from '../research/atlas';
import { ENTITY_KIND_LABELS, graphEntities } from '../research/graph';
import programmesFile from '../../data/programme-intelligence/programmes.json';
import { entities as defenceEntities, entitySlug as defenceEntitySlug } from '../research/pillars/defence/data';
import { track } from '../lib/track';
import { VIDEOS } from '../lib/videos';

type Kind = 'report' | 'signal' | 'player' | 'corridor' | 'entity' | 'defence' | 'programme' | 'video';

// Defence-pillar company dossiers — these live at /research/pillars/defence/entity/<slug>/
// but are NOT in the defence `entities` array (they are rendered from dossier files), so
// they must be listed here to be searchable (e.g. the Matangi USV page).
const DEFENCE_DOSSIERS: { slug: string; title: string; summary: string }[] = [
  { slug: 'matangi-usv', title: "Matangi Ship: Sagar Defence's Autonomous Surface Vessel", summary: 'Autonomous surface vessel (USV) by Sagar Defence Engineering — Mumbai–Thoothukudi coastal autonomy demonstration.' },
  { slug: 'sagar-defence-engineering', title: 'Sagar Defence Engineering', summary: 'Indian maritime-autonomy and unmanned-systems company; maker of the Matangi USV.' },
];
// Programme sub-pages that live under a dossier but are not in programmes.json.
const PROGRAMME_SUBPAGES: { url: string; title: string; summary: string }[] = [
  { url: '/research/programmes/gati-shakti/cargo-terminals/', title: 'Gati Shakti Multi-Modal Cargo Terminals', summary: 'Railway cargo terminals built under PM GatiShakti: where they are and what they connect.' },
];
interface Item { kind: Kind; title: string; url: string; summary?: string; extra?: string; score: number; }
interface ResultGroup { key: string; label: string; items: Item[]; }

function normalize(s: string) { return s.toLowerCase().replace(/[\s\-/]+/g, ' ').trim(); }
function matchScore(text: string, q: string) {
  const norm = normalize(text); const query = normalize(q);
  if (!query) return 0;
  const flat = norm.replace(/ /g, ''); const flatQ = query.replace(/ /g, '');
  if (flatQ.length > 3 && flat.includes(flatQ)) { if (flat === flatQ) return 10; return flat.startsWith(flatQ) ? 7 : 5; }
  if (norm === query) return 10;
  if (norm.startsWith(query)) return 7;
  if (norm.includes(query)) return 5;
  return query.split(' ').filter((t) => t && norm.includes(t)).length;
}

/** A weak match on longer text: the whole phrase, spaces and hyphens ignored. */
function deepScore(parts: string[], q: string) {
  const flatQ = normalize(q).replace(/ /g, '');
  return flatQ.length > 3 && normalize(parts.join(' ')).replace(/ /g, '').includes(flatQ) ? 1 : 0;
}

function SearchResults() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [query, setQuery] = useState(() => searchParams.get('q') ?? '');
  const q = query.trim();

  useEffect(() => { setQuery(searchParams.get('q') ?? ''); }, [searchParams]);
  useEffect(() => { if (q) track('search', { search_term: q }); }, [q]);

  const groups = useMemo<ResultGroup[]>(() => {
    if (!q) return [];

    const programmeItems: Item[] = [
      ...programmesFile.programmes.map((p): Item | null => {
        const score = Math.max(
          matchScore(p.name, q), matchScore(p.short_name, q), matchScore(p.angle, q), matchScore(p.slug.replace(/-/g, ' '), q),
          matchScore(p.infrastructure_types.join(' '), q) > 0 ? 1 : 0,
        );
        return score > 0 ? { kind: 'programme' as const, title: p.name, url: `/research/programmes/${p.slug}/`, summary: p.angle, extra: `Programme dossier · ${p.lead_ministry}`, score } : null;
      }),
      ...PROGRAMME_SUBPAGES.map((s): Item | null => {
        const score = Math.max(matchScore(s.title, q), matchScore(s.summary, q), matchScore(s.url.split('/').filter(Boolean).slice(-1)[0].replace(/-/g, ' '), q));
        return score > 0 ? { kind: 'programme' as const, title: s.title, url: s.url, summary: s.summary, extra: 'Programme dossier', score } : null;
      }),
    ].filter((x): x is Item => Boolean(x)).sort((a, b) => b.score - a.score).slice(0, 12);

    const reportItems: Item[] = reports
      .filter((r) => r.status === 'published')
      .map((r): Item | null => {
        const score = Math.max(matchScore(r.title, q), matchScore(r.summary, q), matchScore(r.domain, q), deepScore([r.subtitle, ...(r.keywords ?? []), ...(r.faq ?? []).flatMap((f) => [f.q, f.a])], q));
        return score > 0 ? { kind: 'report' as const, title: r.title, url: `/reports/${r.slug}`, summary: r.summary, extra: `${r.domain} · ${r.publishedLabel} · ${r.readingTime}`, score } : null;
      })
      .filter((x): x is Item => Boolean(x)).sort((a, b) => b.score - a.score).slice(0, 12);

    const signalItems: Item[] = signals
      .filter((s) => s.status !== 'placeholder')
      .map((s): Item | null => {
        const score = Math.max(matchScore(s.title, q), matchScore(s.excerpt, q), matchScore(s.domain, q), deepScore([...(s.takeaways ?? []), ...(s.body ?? []).flatMap((b) => [b.text ?? '', ...(b.items ?? [])])], q));
        return score > 0 ? { kind: 'signal' as const, title: s.title, url: `/signals/${s.slug}`, summary: s.excerpt, extra: `${s.domain} · ${s.dateLabel} · ${s.readingTime}`, score } : null;
      })
      .filter((x): x is Item => Boolean(x)).sort((a, b) => b.score - a.score).slice(0, 12);

    const videoItems: Item[] = VIDEOS
      .map((v): Item | null => {
        const score = Math.max(matchScore(v.title, q), matchScore(v.description, q), deepScore([...(v.keywords ?? []), ...v.takeaways, ...v.chapters.map((c) => c.label)], q));
        return score > 0 ? { kind: 'video' as const, title: v.title, url: `/videos/${v.slug}/`, summary: v.description, extra: `Video · ${v.durationLabel}`, score } : null;
      })
      .filter((x): x is Item => Boolean(x)).sort((a, b) => b.score - a.score).slice(0, 8);

    const corridorItems: Item[] = corridorsOrdered
      .map((c): Item | null => {
        const cm = meta(c.code);
        const score = Math.max(matchScore(c.label, q), matchScore(cm.tagline, q));
        return score > 0 ? { kind: 'corridor' as const, title: c.label, url: `/research/corridors/${cm.slug}`, summary: cm.tagline, extra: 'Industrial ecosystem', score } : null;
      })
      .filter((x): x is Item => Boolean(x)).sort((a, b) => b.score - a.score);

    const playerItems: Item[] = allPlayers
      .map((p): Item | null => {
        const score = Math.max(matchScore(p.name, q), matchScore(p.description ?? '', q), matchScore(p.type, q));
        return score > 0 ? { kind: 'player' as const, title: p.name, url: `/research/players/${playerSlug(p.id)}`, summary: p.description ?? undefined, extra: [p.type, corridorByCode((p.corridors ?? [])[0] ?? '')?.label, p.country].filter((v) => v && v !== 'null').join(' · '), score } : null;
      })
      .filter((x): x is Item => Boolean(x)).sort((a, b) => b.score - a.score).slice(0, 20);

    const entityItems: Item[] = graphEntities
      .filter((e) => !['report', 'signal'].includes(e.kind))
      .map((e): Item | null => {
        const score = Math.max(matchScore(e.title, q), matchScore(e.summary ?? '', q), matchScore(e.tags.join(' '), q), matchScore(ENTITY_KIND_LABELS[e.kind], q));
        return score > 0 ? { kind: 'entity' as const, title: e.title, url: `/research/entities/${e.slug}`, summary: e.summary, extra: `${ENTITY_KIND_LABELS[e.kind]}${e.country ? ' · ' + e.country : ''}`, score } : null;
      })
      .filter((x): x is Item => Boolean(x)).sort((a, b) => b.score - a.score).slice(0, 20);

    const defenceItems: Item[] = [
      ...defenceEntities.map((e: { id: string; name: string; type?: string; service?: string[] }): Item | null => {
        const svc = (e.service ?? []).join(' ');
        const score = Math.max(matchScore(e.name, q), matchScore((e.type ?? '').replace(/_/g, ' '), q), matchScore(svc, q));
        return score > 0 ? { kind: 'defence' as const, title: e.name, url: `/research/pillars/defence/entity/${defenceEntitySlug(e.id)}/`, extra: `Defence · ${(e.type ?? '').replace(/_/g, ' ')}`, score } : null;
      }),
      ...DEFENCE_DOSSIERS.map((d): Item | null => {
        const score = Math.max(matchScore(d.title, q), matchScore(d.summary, q), matchScore(d.slug.replace(/-/g, ' '), q));
        return score > 0 ? { kind: 'defence' as const, title: d.title, url: `/research/pillars/defence/entity/${d.slug}/`, summary: d.summary, extra: 'Defence · Dossier', score } : null;
      }),
    ].filter((x): x is Item => Boolean(x)).sort((a, b) => b.score - a.score).slice(0, 20);

    return ([
      { key: 'programmes', label: 'Programmes', items: programmeItems },
      { key: 'reports', label: 'Reports', items: reportItems },
      { key: 'videos', label: 'Videos', items: videoItems },
      { key: 'corridors', label: 'Corridors', items: corridorItems },
      { key: 'signals', label: 'Signals', items: signalItems },
      { key: 'entities', label: 'Atlas entities', items: entityItems },
      { key: 'defence', label: 'Defence Atlas', items: defenceItems },
      { key: 'players', label: 'Players & suppliers', items: playerItems },
    ] as ResultGroup[]).filter((g) => g.items.length > 0);
  }, [q]);

  const total = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <section className="wrap" style={{ paddingBottom: 80 }}>
      {!q ? (
        <div style={{ marginTop: 28, color: 'var(--text-muted)' }}>Enter a query to search programmes, reports, signals, corridors and players.</div>
      ) : total === 0 ? (
        <div style={{ color: 'var(--text-muted)', marginTop: 28 }}>
          No results for “{query}”. Try simpler terms, or browse <Link href="/reports/">reports</Link> and <Link href="/research/">the Atlas</Link> directly.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 36, marginTop: 28 }}>
          {groups.map((group) => (
            <div key={group.key}>
              <div style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--text-dim)', marginBottom: 12 }}>
                {group.label} <span style={{ color: 'var(--text-dim)' }}>· {group.items.length}</span>
              </div>
              <ul className="rule-top" style={{ display: 'flex', flexDirection: 'column', gap: 10, listStyle: 'none', padding: 0, margin: 0 }}>
                {group.items.slice(0, 8).map((item) => (
                  <li key={`${group.key}-${item.url}`}>
                    <Link href={item.url} style={{ display: 'flex', flexDirection: 'column', gap: 2, padding: '14px 0', textDecoration: 'none', color: 'inherit' }}>
                      <span style={{ fontWeight: 600, fontSize: 16 }}>{item.title}</span>
                      {item.summary ? (
                        <span style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.55, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{item.summary}</span>
                      ) : null}
                      {item.extra ? <span style={{ fontSize: 12, color: 'var(--text-dim)' }}>{item.extra}</span> : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function SearchHeader() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.get('q') ?? '';

  return (
    <header className="ed-page-head">
      <div className="wrap inner">
        <div className="ed-breadcrumb">
          <Link href="/">Home</Link><span className="sep">/</span><span>Search</span>
        </div>
        <h1>Search Techadyant Labs</h1>
        <p className="lede">Search across programmes, reports, signals, corridors and ecosystem players.</p>
        <div style={{ marginTop: 22 }}>
          <form
            method="get" action="/search"
            style={{ display: 'flex', gap: 10, maxWidth: 720 }}
            onSubmit={(e) => {
              e.preventDefault();
              const value = (new FormData(e.currentTarget).get('q') as string || '').trim();
              if (value) router.push(`/search/?q=${encodeURIComponent(value)}`);
            }}
          >
            <input
              name="q" defaultValue={query} key={query}
              placeholder="Search programmes, reports, signals, corridors, players…"
              style={{ flex: 1, padding: '14px 16px', borderRadius: 12, border: '1px solid var(--rule, var(--border))', background: 'var(--bg-2, var(--surface))', color: 'var(--text)', fontSize: 16, outline: 'none' }}
            />
            <button type="submit" className="btn-ed btn-ed-primary" style={{ padding: '14px 18px', borderRadius: 12, border: '1px solid transparent' }}>Search</button>
          </form>
        </div>
      </div>
    </header>
  );
}

export default function SearchPage() {
  return (
    <>
      <Suspense fallback={
        <header className="ed-page-head">
          <div className="wrap inner">
            <div className="ed-breadcrumb">
              <Link href="/">Home</Link><span className="sep">/</span><span>Search</span>
            </div>
            <h1>Search Techadyant Labs</h1>
            <p className="lede">Search across programmes, reports, signals, corridors and ecosystem players.</p>
          </div>
        </header>
      }>
        <SearchHeader />
      </Suspense>
      <Suspense fallback={<section className="wrap" style={{ padding: '60px 0', color: 'var(--text-muted)' }}>Loading search…</section>}>
        <SearchResults />
      </Suspense>
    </>
  );
}
