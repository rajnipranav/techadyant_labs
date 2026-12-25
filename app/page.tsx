import { SHOW_COMPLYOS } from './lib/flags';
import type { Metadata } from 'next';
import Link from 'next/link';
import { HomeHero } from './components/home/HomeHero';
import { IndexLine, type IndexItem } from './components/home/IndexLine';
import { CorridorMap } from './corridors/CorridorMap';
import { corridors as nicdpCorridors } from './corridors/data';
import { Newsletter } from './components/Newsletter';
import { reports } from './reports/data';
import { signals } from './signals/data';
import { corridorsOrdered, meta, rollup } from './research/atlas';
import { ATLAS_ECOSYSTEMS_COUNT } from './research/extra-ecosystems';
import { StackedBar, BarList, VizPanel } from './components/viz/Viz';
import { signalPulse, nodesByStage } from './research/insights';
import { allCorridorNodePairs } from './corridors/node-data';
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
const reportCount = reports.filter((r) => r.status === 'published').length;
const depLayersCount = corridorsOrdered.reduce(
  (acc, c) => acc + (rollup(c.id)?.importDependent ?? 0), 0);
const pulse = signalPulse();
const stageMix = nodesByStage();
const nlIssueNo = (i: { no: string }) => parseInt(String(i.no).replace(/\D/g, ''), 10) || 0;
const latestIssue = [...newsletterIssues].sort((a, b) => nlIssueNo(b) - nlIssueNo(a)).find((i) => i.status === 'live') ?? newsletterIssues[0];

const indexItems: IndexItem[] = [
  { k: 'Reports', v: `${reportCount}`, href: '/reports/' },
  { k: 'Signals', v: `${liveSignalsCount}`, href: '/signals/' },
  { k: 'Atlas', v: `${ecosystemsCount} ecosystems`, href: '/research/' },
  { k: 'Corridors', v: `${corridorsCount}`, href: '/corridors/' },
  { k: 'Dependencies', v: `${depLayersCount} layers`, href: '/research/dependencies/' },
  { k: 'Sanket', v: 'monthly', href: '/newsletter/' },
];

// Platform surfaces, listed in the structured data below.
const PLATFORM = [
  { k: 'Reports', href: '/reports/' },
  { k: 'Corridors', href: '/corridors/' },
  { k: 'Atlas', href: '/research/' },
  { k: 'Dependencies', href: '/research/dependencies/' },
  { k: 'Signals', href: '/signals/' },
  { k: 'Sanket', href: '/newsletter/' },
];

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
      <div className="home">
      <HomeHero featured={featured} />

      <IndexLine items={indexItems} />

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

      {/* ── Latest signals ── */}
      <section className="home-band" aria-labelledby="signals-h">
        <div className="wrap">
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
                {s.status === 'placeholder' && <span className="sig-status" style={{ color: 'var(--text-dim)' }}>Draft</span>}
                <span className="sig-date">{s.dateLabel}</span>
              </div>
              <div className="signal-title">{s.title}</div>
              <p className="signal-excerpt">{s.excerpt}</p>
            </Link>
          ))}
        </div>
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

      {/* ── Services ── */}
      <section className="home-band" aria-labelledby="svc-h">
        <div className="wrap">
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
      </div>
    </>
  );
}
