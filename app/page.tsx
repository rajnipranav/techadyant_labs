import type { Metadata } from 'next';
import Link from 'next/link';
import { HomeHero } from './components/home/HomeHero';
import { IndexLine, type IndexItem } from './components/home/IndexLine';
import { ReportShelf } from './components/home/ReportShelf';
import { SignalsLead } from './components/home/SignalsLead';
import { MapBand } from './components/home/MapBand';
import { FilmRow } from './components/home/FilmRow';
import { LabBand } from './components/home/LabBand';
import { corridors as nicdpCorridors } from './corridors/data';
import { Newsletter } from './components/Newsletter';
import { reports } from './reports/data';
import { signals } from './signals/data';
import { corridorsOrdered, rollup } from './research/atlas';
import { ATLAS_ECOSYSTEMS_COUNT } from './research/extra-ecosystems';
import { allCorridorNodePairs } from './corridors/node-data';
import { issues as newsletterIssues } from './newsletter/data';

export const metadata: Metadata = {
  // Brand first: without it the home page dropped out of results for
  // "techadyant labs" (Nov–Dec 2026), behind the YouTube channel and LinkedIn.
  title: { absolute: 'Techadyant Labs: India Industrial Intelligence & Data' },
  description:
    'Independent, India-first research and living data: 11 national industrial corridors on satellite maps, import-dependency atlases, semiconductor and AI-infrastructure reports, signals and a monthly strategic brief — plus commissioned research and DPRs.',
  alternates: { canonical: 'https://labs.techadyant.com/' },
};

// RULE: the hero stack carries the six newest PUBLISHED reports (by published date), newest
// on top, and the shelf the four after the newest. `reports` is CMS-generated at build, so publishing a report
// updates both on the next deploy.
const published = reports
  .filter((r) => r.status === 'published')
  .sort((a, b) => (b.published || '').localeCompare(a.published || ''));
// Free teasers can opt out of the hero and shelf with seo.hideFromHome in the CMS.
const onHome = published.filter((r) => !r.seo?.hideFromHome);
const heroReports = onHome.length ? onHome.slice(0, 6) : reports.slice(0, 1);

// Newest live signals: one lead and five rows (one spare, as the lead is picked by picture).
const latestSignals = signals
  .filter((s) => s.status === 'live')
  .sort((a, b) => b.date.localeCompare(a.date))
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
      <HomeHero latest={heroReports} />

      <IndexLine items={indexItems} />

      <ReportShelf items={onHome.slice(1, 5)} total={reportCount} />

      <SignalsLead signals={latestSignals} />

      <MapBand corridors={corridorsCount} nodes={nodesCount} />

      {/* ── Sanket spotlight ── */}
      <section className="hm-sec" aria-labelledby="sanket-h">
        <div className="wrap">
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
            <p className="ss-lead">One issue a month on the few signals that matter: semiconductors, AI infrastructure, critical minerals and defence.</p>
            <Newsletter />
          </div>
        </div>
        </div>
      </section>

      <FilmRow />

      <LabBand />
      </div>
    </>
  );
}
