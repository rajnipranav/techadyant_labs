import { SHOW_COMPLYOS } from './lib/flags';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { CardBanner } from './research/CardBanner';
import { ConstellationHero } from './components/ConstellationHero';
import { CorridorMap } from './corridors/CorridorMap';
import { corridors as nicdpCorridors } from './corridors/data';
import { Newsletter } from './components/Newsletter';
import { FeaturedTopology } from './components/ThemeIcon';
import { reports } from './reports/data';
import { signals } from './signals/data';
import { corridorsOrdered, meta, rollup } from './research/atlas';
import { EXTRA_ECOSYSTEMS, ExtraEcosystemCardSimple, ATLAS_ECOSYSTEMS_COUNT } from './research/extra-ecosystems';
import { briefings as allBriefings } from './briefings/data';
import { PulseStrip, StackedBar, BarList, VizPanel } from './components/viz/Viz';
import { signalPulse, nodesByStage } from './research/insights';
import { atlas } from './research/atlas';
import { allCorridorNodePairs, corridorDeep } from './corridors/node-data';
import { issues as newsletterIssues } from './newsletter/data';
import { IntroVideo } from './components/IntroVideo';
import { VIDEOS, YOUTUBE_CHANNEL } from './lib/videos';

export const metadata: Metadata = {
  // Brand first: without it the home page dropped out of results for
  // "techadyant labs" (Nov–Dec 2026), behind the YouTube channel and LinkedIn.
  title: { absolute: 'Techadyant Labs: India Industrial Intelligence & Data' },
  description:
    'Independent, India-first research and living data: 11 national industrial corridors on satellite maps, import-dependency atlases, semiconductor and AI-infrastructure reports, signals and a monthly strategic brief — plus commissioned research and DPRs.',
  alternates: { canonical: 'https://labs.techadyant.com/' },
};

// RULE: the home page always features the newest PUBLISHED report (by published date).
// `reports` is CMS-generated at build, so publishing a new report auto-updates this on
// the next deploy — no manual change needed. Falls back to the first entry if none are
// yet published.
const featured =
  [...reports]
    .filter((r) => r.status === 'published')
    .sort((a, b) => (b.published || '').localeCompare(a.published || ''))[0] ?? reports[0];
const briefings = allBriefings.slice(0, 3);

// Latest signals for the homepage "Intelligence dispatches" grid.
const latestSignals = [...signals]
  .filter((s) => s.status === 'live')
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
  .slice(0, 6);

// ── Platform-wide numbers (auto-derived from data modules; never stale) ──
const corridorsCount = nicdpCorridors.length;
const nodesCount = allCorridorNodePairs().length;
const ecosystemsCount = ATLAS_ECOSYSTEMS_COUNT;
const liveSignalsCount = signals.filter((s) => s.status === 'live').length;
// Count only published editions, matching the /reports/ listing (status==='published').
// Counting 'forthcoming' drafts here inflated the headline (51) above what a visitor can open (42).
const reportCount = reports.filter((r) => r.status === 'published').length;
const depLayersCount = corridorsOrdered.reduce(
  (acc, c) => acc + (rollup(c.id)?.importDependent ?? 0), 0);
const pulse = signalPulse();
const stageMix = nodesByStage();
const opNodes = stageMix.find((s) => s.key === 'operational')?.value ?? 0;
const totalCells = atlas.grid.length;
const nlIssueNo = (i: { no: string }) => parseInt(String(i.no).replace(/\D/g, ''), 10) || 0;
const latestIssue = [...newsletterIssues].sort((a, b) => nlIssueNo(b) - nlIssueNo(a)).find((i) => i.status === 'live') ?? newsletterIssues[0];

// ── Freshness: recent node-level developments across the national corridors ──
const MONTHS: Record<string, number> = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
const dateKey = (d: string): number => {
  const m = String(d).match(/(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i);
  const y = String(d).match(/(20\d{2})/);
  return (y ? Number(y[1]) : 0) * 100 + (m ? (MONTHS[m[1].toLowerCase()] ?? 12) : 12);
};
const nicdpAbbr: Record<string, string> = Object.fromEntries(nicdpCorridors.map((c) => [c.slug, c.abbr]));
// Ceiling = the build month, recomputed every build so the feed advances on its own.
// Was hard-coded to 202608, which silently froze "what changed on the ground" at August
// even as later developments (and corridor milestones) landed in node-data.ts.
const BUILD_MONTH_KEY = (() => { const d = new Date(); return d.getUTCFullYear() * 100 + (d.getUTCMonth() + 1); })();
const whatsNew = Object.values(corridorDeep)
  .flatMap((cd) => [
    ...cd.nodes.flatMap((n) => (n.timeline ?? []).map((tl) => ({ date: tl.date, label: tl.label, node: n.name, corr: cd.slug }))),
    ...(cd.milestones ?? []).map((ms) => ({ date: ms.date, label: ms.label, node: 'Corridor-wide', corr: cd.slug })),
  ])
  .filter((x) => dateKey(x.date) <= BUILD_MONTH_KEY && !/target|horizon|reappraisal|projected|build-out/i.test(x.label))
  .sort((a, b) => dateKey(b.date) - dateKey(a.date))
  .slice(0, 4);
const trackerUpdated = whatsNew[0]?.date ?? '';

const PLATFORM: { k: string; href: string; n: string; l: string; accent: string; icon: string }[] = [
  { k: 'Reports', href: '/reports/', n: `${reportCount}`, l: 'Long-form research + executive summaries, one strategic question at a time.', accent: '#818CF8', icon: 'report' },
  { k: 'Corridors', href: '/corridors/', n: `${corridorsCount} · ${nodesCount}`, l: 'National corridors, node dossiers, satellite GIS maps and opportunity surfaces.', accent: '#38BDF8', icon: 'route' },
  { k: 'Atlas', href: '/research/', n: `${ecosystemsCount}`, l: 'A free interactive map of India’s industrial ecosystems, players and import layers.', accent: '#4FA88B', icon: 'atlas' },
  { k: 'Dependencies', href: '/research/dependencies/', n: `${depLayersCount}`, l: 'Import-dependent or nascent layers — what India still imports, ecosystem by ecosystem.', accent: '#E24B4A', icon: 'chart' },
  { k: 'Signals', href: '/signals/', n: `${liveSignalsCount}`, l: 'Compact, information-dense dispatches on structural change as it happens.', accent: '#F5B544', icon: 'signal' },
  { k: 'Sanket', href: '/newsletter/', n: 'monthly', l: 'The monthly strategic-intelligence brief, distilled from the signal engine.', accent: '#C99A3B', icon: 'mail' },
];

const PLATFORM_ICONS: Record<string, ReactNode> = {
  report: <><path d="M6 2h8l4 4v16H6z" /><path d="M14 2v4h4" /><path d="M9 12h6M9 16h6M9 8h2" /></>,
  route: <><circle cx="6" cy="19" r="2" /><circle cx="18" cy="5" r="2" /><path d="M8 19h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7" /></>,
  atlas: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" /></>,
  chart: <><path d="M4 20V4M4 20h16" /><rect x="7" y="12" width="3" height="5" /><rect x="12" y="8" width="3" height="9" /><rect x="17" y="5" width="3" height="12" /></>,
  signal: <><path d="M3 12h3l2.5-7 5 15 2.5-8h5" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
};
function PlatIcon({ name }: { name: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{PLATFORM_ICONS[name] ?? null}</svg>;
}

const HOME_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://labs.techadyant.com/#website',
      url: 'https://labs.techadyant.com/',
      name: 'Techadyant Labs',
      description: 'Independent strategic intelligence on India’s industrial systems.',
      publisher: { '@type': 'Organization', name: 'Techadyant Labs', url: 'https://labs.techadyant.com/' },
    },
    {
      '@type': 'ItemList',
      name: 'Techadyant Labs — platform surfaces',
      itemListElement: PLATFORM.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: p.k,
        url: `https://labs.techadyant.com${p.href}`,
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_LD) }}
      />
      {/* ── Editorial hero ── */}
      <section className="ed-hero">
        <ConstellationHero lens="home" showKey />
        <div className="veil" />
        <div className="scanlines" />

        <div className="ed-hero-inner">
          <div className="ed-hero-eyebrow">
            <span className="seg">Strategic Intelligence</span>
            <span className="div" />
            <span className="loc">India · Industrial Systems</span>
          </div>

          <h1>
            Clear research on how India <span className="grad">builds its industries</span>.
          </h1>

          <p className="lede">
            Techadyant Labs publishes independent research reports and interactive maps on
            India’s industrial economy — semiconductors, drones and defence, AI infrastructure
            and the national industrial corridors. We show who makes what, where supply chains
            still depend on imports, and where the real opportunities are. Written to be
            understood, not to sound clever.
          </p>

          <div className="ed-hero-actions">
            <Link href={`/reports/${featured.slug}/`} className="btn-ed btn-ed-primary">
              Read the featured report <span className="arr">→</span>
            </Link>
            <Link href="/corridors/" className="btn-ed btn-ed-ghost">
              Explore corridors <span className="arr">→</span>
            </Link>
          </div>

          <div className="ed-hero-links">
            <Link href="/signals/">Signals</Link><span className="sep">·</span>
            <Link href="/research/">Atlas</Link><span className="sep">·</span>
            <Link href="/services/">Commission research</Link>
          </div>
        </div>

        <div className="ed-hero-meta">
          <div>
            <div className="m-k">Focus</div>
            <div className="m-v">Industrial systems & infrastructure</div>
          </div>
          <div>
            <div className="m-k">Surfaces</div>
            <div className="m-v">Reports · Corridors · Dependencies · Signals · Atlas · Sanket</div>
          </div>
          <div>
            <div className="m-k">Orientation</div>
            <div className="m-v">India-first · independent</div>
          </div>
          <div>
            <div className="m-k">Cadence</div>
            <div className="m-v">Reports · Signals · Sanket monthly</div>
          </div>
        </div>
      </section>

      {/* ── Pulse: what is moving, derived from live data modules at build time ── */}
      <PulseStrip
        title="Pulse"
        asOf={pulse.asOf}
        items={[
          { label: 'Signals · last 7 days', value: `${pulse.last7}`, delta: pulse.last7 - pulse.prev7, deltaLabel: `vs ${pulse.prev7} in the prior 7 days`, note: `${pulse.last30} in the last 30 days.`, href: '/signals/' },
          { label: 'Corridor nodes tracked', value: `${nodesCount}`, note: `${opNodes} operational; the rest approved, under construction or planned.`, href: '/corridors/' },
          { label: 'Atlas players', value: `${atlas.players.length}`, note: `${atlas.relationships.length} mapped relationships across ${ecosystemsCount} ecosystems.`, href: '/research/players/' },
          { label: 'Layers import-dependent or nascent', value: `${depLayersCount}/${totalCells}`, note: 'Scored 0–1 on the 0–5 capture scale.', href: '/research/dependencies/' },
          { label: 'Report editions', value: `${reportCount}`, note: 'Long-form research with executive summaries.', href: '/reports/' },
        ]}
      />

      {/* ── The platform (breadth at first sight) ── */}
      <section className="wrap" style={{ paddingTop: 30 }} aria-labelledby="platform-h">
        <div className="section-head-ed">
          <div>
            <div className="ed-kicker">The platform</div>
            <h2 id="platform-h">Six surfaces, one intelligence stack</h2>
          </div>
          <p className="section-note">Reports, Corridors, Dependencies, Signals, Atlas, and Sanket — six research surfaces in one place.</p>
        </div>
        <div className="platform-strip">
          {PLATFORM.map((p) => (
            <Link key={p.k} href={p.href} className="platform-card" style={{ ['--accent' as string]: p.accent }}>
              <div className="pc-head">
                <span className="pc-icon"><PlatIcon name={p.icon} /></span>
                <span className="pc-n">{p.n}</span>
              </div>
              <span className="pc-k">{p.k}</span>
              <p className="pc-l">{p.l}</p>
              <span className="pc-go">Open <span className="arr">→</span></span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Watch: 3-minute channel introduction (click-to-load YouTube) ── */}
      <section className="wrap" id="watch" style={{ paddingTop: 10 }} aria-labelledby="watch-h">
        <div className="section-head-ed">
          <div>
            <div className="ed-kicker">Watch · 3 minutes</div>
            <h2 id="watch-h">Techadyant Labs, in three minutes</h2>
          </div>
          <p className="section-note">The ten industrial pillars we track, the surfaces that deliver the work, and a short tour of the platform.</p>
        </div>
        <IntroVideo />
      </section>

      {/* ── Latest films: contextual research videos, newest first ── */}
      <section className="wrap" style={{ paddingTop: 0 }} aria-labelledby="films-h">
        <div className="section-head-ed">
          <div>
            <div className="ed-kicker">Watch · the research, on screen</div>
            <h2 id="films-h">Latest films</h2>
          </div>
          <p className="section-note">Every long film starts from a published report or an Atlas surface, with the written takeaways beside it.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20 }}>
          {[...VIDEOS].filter((v) => v.id !== 'fimU1mYpfu4').sort((a, b) => b.uploadDate.localeCompare(a.uploadDate)).slice(0, 3).map((v) => (
            <Link key={v.id} href={`/videos/${v.slug}/`} style={{ display: 'flex', flexDirection: 'column', textDecoration: 'none', color: 'inherit', border: '1px solid var(--rule, #222)', borderRadius: 10, overflow: 'hidden', background: 'var(--surface, #14141e)' }}>
              <div style={{ position: 'relative', aspectRatio: '16/9', background: '#000' }}>
                <img src={v.localThumb} alt="" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <span style={{ position: 'absolute', right: 8, bottom: 8, background: 'rgba(0,0,0,.75)', color: '#fff', padding: '3px 8px', borderRadius: 4, fontSize: 11 }}>{v.durationLabel}</span>
              </div>
              <h3 style={{ fontSize: 15, lineHeight: 1.4, fontWeight: 600, margin: 0, padding: '14px 16px' }}>{v.title}</h3>
            </Link>
          ))}
        </div>
        <p style={{ marginTop: 18, fontSize: 14 }}>
          <Link href="/videos/" style={{ color: 'var(--brass, #f5b544)' }}>All {VIDEOS.length} films <span className="arr">→</span></Link>
          {' · '}
          <a href={YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--brass, #f5b544)' }}>Subscribe on YouTube <span className="arr">→</span></a>
        </p>
      </section>

      {/* ── By the numbers (platform-wide) ── */}
      <section className="wrap" style={{ paddingTop: 6, paddingBottom: 10 }} aria-label="Platform by the numbers">
        <div className="home-stats">
          {[
            { n: `${corridorsCount}`, l: 'National corridors', href: '/corridors/' },
            { n: `${nodesCount}`, l: 'Deep-researched nodes', href: '/corridors/' },
            { n: `${liveSignalsCount}`, l: 'Live signals', href: '/signals/' },
            { n: `${ecosystemsCount}`, l: 'Ecosystems in the Atlas', href: '/research/' },
            { n: `${depLayersCount}`, l: 'Import-dependent or nascent layers', href: '/research/dependencies/' },
            { n: `${reportCount}`, l: 'Report editions', href: '/reports/' },
          ].map((s, i) => (
            <Link key={s.l} href={s.href} className="home-stat" style={{ borderLeft: i === 0 ? 'none' : undefined }}>
              <div className="hs-n">{s.n}</div>
              <div className="hs-l">{s.l} <span className="arr">→</span></div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── At a glance: three small charts, each answering one question ── */}
      <section className="wrap" style={{ paddingTop: 6 }} aria-label="Intelligence at a glance">
        <div className="viz-grid">
          <VizPanel kicker="Signals" title="Which themes are moving? (last 30 days)" note={`Live signals by domain, to ${pulse.asOf}.`}>
            <BarList label="Live signals by domain, last 30 days" rows={pulse.byDomain.slice(0, 6)} />
          </VizPanel>
          <VizPanel kicker="Corridors" title="How far along are the nodes?" note="Deep-researched nodes by development stage.">
            <StackedBar label="Corridor nodes by stage" segments={stageMix} />
          </VizPanel>
        </div>
      </section>

      {/* ── Featured report ── */}
      <section className="wrap" aria-labelledby="featured-h">
        <div className="section-head-ed">
          <div>
            <div className="ed-kicker">Featured report</div>
            <h2 id="featured-h">The current edition</h2>
          </div>
          <p className="section-note">
            Our flagship long-form analysis — the systems, dependencies and beneficiaries
            behind a single strategic question.
          </p>
        </div>

        <Link href={`/reports/${featured.slug}/`} className="featured" aria-label={featured.title}>
          <div className="featured-visual">
            <span className="featured-tag">★ Featured</span>
            {featured.cover ? (
              <img className="featured-cover-img" src={featured.cover} alt={`${featured.title} — cover`} loading="lazy" decoding="async" />
            ) : (
              <FeaturedTopology />
            )}
          </div>
          <div className="featured-body">
            <div className="featured-edition">
              <span>{featured.domain}</span>
              <span className="sep">·</span>
              <span>{featured.edition}</span>
              <span className="sep">·</span>
              <span>{featured.readingTime}</span>
            </div>
            <h3>{featured.title}</h3>
            <p className="sub">{featured.subtitle}</p>
            <p className="summary">{featured.summary}</p>
            <div className="featured-foot">
              <span className="btn-ed btn-ed-primary">Read report <span className="arr">→</span></span>
              <span className="label">Published {featured.publishedLabel}</span>
            </div>
          </div>
        </Link>
      </section>

      {/* ── Corridors teaser ── */}
      <section className="wrap" aria-labelledby="corr-h">
        <div className="section-head-ed">
          <div>
            <div className="ed-kicker">Corridors intelligence</div>
            <h2 id="corr-h">India’s industrial corridors, mapped to the node</h2>
          </div>
          <Link href="/corridors/" className="see-all">Open the corridors map →</Link>
        </div>
        <div className="corr-teaser">
          <div className="corr-teaser-map">
            <CorridorMap navigate={false} />
          </div>
          <div className="corr-teaser-body">
            <p>
              The lab’s most interactive surface: all {corridorsCount} national industrial corridors and{' '}
              {nodesCount} deep-researched nodes on satellite GIS maps — with opportunity maps for Dholera,
              AURIC, IITGNL and Tumakuru, a state filter, an 11×9 comparison table and a full dataset export.
            </p>
            <div className="corr-teaser-stats">
              <span><b>{corridorsCount}</b> corridors</span>
              <span><b>{nodesCount}</b> deep nodes</span>
              <span><b>4</b> opportunity maps</span>
              <span><b>CSV</b> dataset export</span>
            </div>
            <Link href="/corridors/" className="btn-ed btn-ed-primary">Explore the corridors <span className="arr">→</span></Link>
          </div>
        </div>
      </section>

      {/* ── What's moving (freshness + recent corridor developments) ── */}
      <section className="wrap" aria-labelledby="now-h">
        <div className="section-head-ed">
          <div>
            <div className="ed-kicker"><span className="live" /> Now · {latestSignals[0]?.dateLabel ?? 'live'}</div>
            <h2 id="now-h">What changed on the ground</h2>
          </div>
          <Link href="/corridors/" className="see-all">Corridor tracker →</Link>
        </div>
        <p className="section-note" style={{ maxWidth: '70ch', marginBottom: 18 }}>
          The most recent node-level developments across the {corridorsCount} national corridors, pulled straight from the corridor tracker’s timelines.
        </p>
        <ul className="corr-milestones" role="list">
          {whatsNew.map((w, i) => (
            <li key={i}>
              <span className="cm-date">{w.date}</span>
              <span className="cm-label">
                <Link href={`/corridors/${w.corr}/`} style={{ color: 'var(--link, #6cb0ff)' }}>{w.label}</Link>
                <em className="cm-node">— {w.node} · {nicdpAbbr[w.corr]}</em>
              </span>
            </li>
          ))}
        </ul>
        <p className="chart-src">Node-level developments tracked from DPIIT/NICDC status reports and PIB releases · corridor tracker updated {trackerUpdated}.</p>
      </section>

      {/* ── Latest signals ── */}
      <section className="wrap" style={{ background: 'var(--bg-2)' }} aria-labelledby="signals-h">
        <div className="section-head-ed">
          <div>
            <div className="ed-kicker"><span className="live" /> Latest signals</div>
            <h2 id="signals-h">Intelligence dispatches</h2>
          </div>
          <Link href="/signals/" className="see-all">All signals →</Link>
        </div>

        <div className="signals-grid">
          {latestSignals.map((s) => (
            <Link
              key={s.slug}
              href={`/signals/${s.slug}/`}
              className={`signal${s.status === 'placeholder' ? ' signal-placeholder' : ''}`}
            >
              <div className="signal-meta">
                <span className="sig-no">{s.no}</span>
                <span className="sig-domain">{s.domain}</span>
                {s.status === 'live' && (
                  <span className="sig-status"><span className="dot" /> Live</span>
                )}
                {s.status === 'placeholder' && <span className="sig-status" style={{ color: 'var(--text-dim)' }}>Draft</span>}
                <span className="sig-date">{s.dateLabel}</span>
              </div>
              <div className="signal-title">{s.title}</div>
              <p className="signal-excerpt">{s.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Dependencies heatmap teaser ── */}
      <section className="wrap" aria-labelledby="dep-h">
        <div className="section-head-ed">
          <div>
            <div className="ed-kicker">Dependencies</div>
            <h2 id="dep-h">The layers India still imports</h2>
          </div>
          <Link href="/research/dependencies/" className="see-all">Open the dependency atlas →</Link>
        </div>
        <p className="section-note" style={{ maxWidth: '70ch', marginBottom: 20 }}>
          For each ecosystem the Atlas tracks, how many value-chain layers are import-dependent or nascent (scored 0–1).
          The bars are live data from the rollup — the longer the bar, the thinner India’s ownership.
        </p>
        <div className="dep-heat">
          {corridorsOrdered.map((c) => {
            const m = meta(c.code);
            const r = rollup(c.id);
            const pct = r.cells ? Math.round((r.importDependent / r.cells) * 100) : 0;
            return (
              <Link key={c.code} href={`/research/dependencies/#${m.slug}`} className="dep-row" style={{ ['--accent' as string]: m.accent }}>
                <span className="dep-name">{c.label}</span>
                <span className="dep-bar"><i style={{ width: `${pct}%`, background: m.accent }} /></span>
                <span className="dep-num">{r.importDependent}/{r.cells} layers</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── The Atlas ── */}
      <section className="wrap" style={{ background: 'var(--bg-2)' }} aria-labelledby="atlas-h">
        <div className="section-head-ed">
          <div>
            <div className="ed-kicker">The Atlas</div>
            <h2 id="atlas-h">India’s industrial systems, mapped</h2>
          </div>
          <Link href="/research/" className="see-all">Open the Atlas →</Link>
        </div>
        <p className="section-note" style={{ maxWidth: '70ch', marginBottom: 24 }}>
          A living, free reference — the players in each ecosystem, what they make, and the
          value-chain layers India still imports.
        </p>
        <div className="atlas-cards">
          {corridorsOrdered.map((c) => {
            const m = meta(c.code);
            const r = rollup(c.id);
            return (
              <Link
                key={c.code}
                href={`/research/dependencies/#${m.slug}`}
                className="atlas-card"
                style={{ ['--accent' as string]: m.accent }}
              >
                <CardBanner slug={m.slug} />
                <div className="atlas-card-head">
                  <h3>{c.label}</h3>
                </div>
                <p className="atlas-card-tag">{m.tagline}</p>
                <div className="atlas-card-stats">
                  <span><b>{r.importDependent}</b> of <b>{r.cells}</b> layers import-dependent or nascent</span>
                </div>
                <span className="atlas-card-go">View dependency map →</span>
              </Link>
            );
          })}
          {EXTRA_ECOSYSTEMS.map((e) => <ExtraEcosystemCardSimple key={e.key} e={e} />)}
        </div>
      </section>

      {/* ── Strategic briefings ── */}
      <section className="wrap" aria-labelledby="brief-h">
        <div className="section-head-ed">
          <div>
            <div className="ed-kicker">Strategic briefings</div>
            <h2 id="brief-h">Executive-ready analysis</h2>
          </div>
          <Link href="/briefings/" className="see-all">All briefings →</Link>
        </div>

        <div className="briefings">
          {briefings.map((b) => (
            <Link key={b.title} href={`/briefings/${b.slug}/`} className="briefing">
              <span className="briefing-date">{b.date}</span>
              <span className="briefing-title">
                {b.title}
                <span className="b-tag">{b.tag}</span>
              </span>
              <span className="briefing-read">{b.read} →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Services ── */}
      <section className="wrap" style={{ background: 'var(--bg-2)' }} aria-labelledby="svc-h">
        <div className="section-head-ed">
          <div>
            <div className="ed-kicker">Services</div>
            <h2 id="svc-h">The lab, commissioned</h2>
          </div>
          <Link href="/services/" className="see-all">All services →</Link>
        </div>
        <div className="svc-band">
          <Link href="/services/" className="svc-card">
            <div className="svc-k">Bespoke research</div>
            <p>Market &amp; ecosystem mapping, supply-chain dependency analysis, policy and beneficiary assessment — aimed at your decision.</p>
            <span className="svc-go">Commission research →</span>
          </Link>
          <Link href="/services/" className="svc-card">
            <div className="svc-k">Detailed Project Reports</div>
            <p>Investment- and approval-grade DPRs for technology, industrial and strategic projects — sourced, structured for lenders and government counterparts.</p>
            <span className="svc-go">Commission a DPR →</span>
          </Link>
          <Link href="/engage/" className="svc-card">
            <div className="svc-k">Briefings &amp; licensing</div>
            <p>Executive strategic briefings on demand, plus licensing of the Atlas, corridor datasets and report content.</p>
            <span className="svc-go">Engage the lab →</span>
          </Link>
          {SHOW_COMPLYOS && (
            <Link href="/comply2/" className="svc-card">
              <div className="svc-k">ComplyOS India</div>
              <p>New company or established? Track your compliance dates and see what you can do yourself, with a CA only where the law requires one.</p>
              <span className="svc-go">Open ComplyOS →</span>
            </Link>
          )}
        </div>
      </section>

      {/* ── Sanket spotlight ── */}
      <section className="wrap" aria-labelledby="sanket-h">
        <div className="section-head-ed">
          <div>
            <div className="ed-kicker">Sanket · monthly</div>
            <h2 id="sanket-h">The strategic-intelligence brief</h2>
          </div>
          <Link href="/newsletter/" className="see-all">All issues →</Link>
        </div>
        <div className="sanket-spot">
          {latestIssue && (
            <Link href={`/newsletter/${latestIssue.slug}/`} className="sanket-issue" aria-label={`Read Sanket ${latestIssue.no}: ${latestIssue.title}`}>
              <img src={latestIssue.cover} alt={`${latestIssue.no} cover — ${latestIssue.title}`} loading="lazy" decoding="async" />
              <span className="sanket-issue-shade" aria-hidden="true" />
              <span className="sanket-issue-body">
                <span className="si-badge">{latestIssue.no} · {latestIssue.month} · {latestIssue.readingTime}</span>
                <span className="si-title">{latestIssue.title}</span>
                <span className="si-stand">{latestIssue.standfirst}</span>
                <span className="si-cta">Read the issue <span className="arr">→</span></span>
              </span>
            </Link>
          )}
          <div className="sanket-signup">
            <p className="ss-lead">One issue a month. The few signals that move the board — semiconductors, AI infrastructure, critical minerals, defence.</p>
            <Newsletter />
          </div>
        </div>
      </section>

      {/* ── About the platform ── */}
      <section className="wrap" aria-labelledby="about-h">
        <div className="section-head-ed">
          <div>
            <div className="ed-kicker">About the platform</div>
            <h2 id="about-h">An independent research lab</h2>
          </div>
          <Link href="/about/" className="see-all">Read more →</Link>
        </div>

        <div className="platform-band">
          <p className="pb-statement">
            Techadyant Labs is an independent strategic intelligence platform focused on
            India’s industrial transformation, infrastructure systems and emerging
            strategic technologies.
          </p>
          <div className="pb-body">
            <p>
              We study industrial systems the way analysts study capital markets — as
              interdependent structures with hidden constraints, asymmetric beneficiaries
              and second-order effects. Our work begins where the press release ends.
            </p>
            <p>
              The publication is reader-oriented and editorially independent, as the research
              unit of Techadyant. We carry no sponsored coverage and take no position in the
              companies and projects we analyse.
            </p>
            <ul className="pb-principles">
              <li>
                <div className="pk">Independent</div>
                <div className="pv">Editorially independent of our parent, Techadyant. No sponsored coverage, no undisclosed interests.</div>
              </li>
              <li>
                <div className="pk">Systems-level</div>
                <div className="pv">We map dependencies, not just events.</div>
              </li>
              <li>
                <div className="pk">India-first</div>
                <div className="pv">Built around India’s industrial and strategic context.</div>
              </li>
              <li>
                <div className="pk">Long-form</div>
                <div className="pv">Depth over frequency; analysis over aggregation.</div>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
