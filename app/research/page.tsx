import type { Metadata } from 'next';
import Link from 'next/link';
import { CardBanner } from './CardBanner';
import { AtlasNav } from './AtlasNav';
import { WorkWithLab } from '../components/WorkWithLab';
import { JsonLd, breadcrumb, SITE, ORG_REF } from './seo';
import {
  corridorsOrdered, meta, rollup, gridForCorridor, playersForCorridor,
  STATUS_COLORS, atlas, lastUpdated,
} from './atlas';
import { pillarStats } from './pillars';
import { EXTRA_ECOSYSTEMS, ExtraEcosystemCardFull, SCORED_ECOSYSTEMS_COUNT, EXTENDED_PILLARS_COUNT } from './extra-ecosystems';
import { VizPanel, BarList, StackedBar } from '../components/viz/Viz';
import { verificationMix, scoreSpread } from './insights';
import { reports } from '../reports/data';
import { signals } from '../signals/data';
import { ChainJourney } from './chain/ChainJourney';

const LATEST = [
  ...reports.filter((r) => r.status === 'published').map((r) => ({ date: r.published, kind: 'Report', label: r.domain, title: r.title, href: `/reports/${r.slug}/` })),
  ...signals.filter((s) => s.status === 'live').map((s) => ({ date: s.date, kind: 'Signal', label: s.domain, title: s.title, href: `/signals/${s.slug}/` })),
].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0)).slice(0, 8);

export const metadata: Metadata = {
  title: 'The Atlas: India’s Industrial Systems Mapped | Techadyant Labs',
  alternates: { canonical: `${SITE}/research/` },
  description:
    'A living, free map of India’s strategic industrial systems: the players in each industry, who controls each chokepoint, and the layers India still imports — semiconductors, critical minerals, AI infrastructure, defence and enterprise software.',
};

const PATHS = [
  { href: '/research/pillars/', k: '01', name: 'Explore an industry', desc: 'See any strategic industry as one system map — its value-chain layers, the chokepoints inside them, and who controls each. The best place to start.', cta: 'Open the pillar maps' },
  { href: '/research/players/', k: '02', name: 'Find a company or material', desc: `${atlas.players.length} companies, PSUs, ministries, foreign suppliers and materials — filter by industry, type and origin, and trace what each one makes.`, cta: 'Browse the directory' },
  { href: '/research/dependencies/', k: '03', name: 'See where India depends', desc: 'Every value-chain layer scored 0–5, from import-dependent to sovereign, with the rationale and source behind each score.', cta: 'Open the dependency map' },
];

const DATABASES = [
  { href: '/research/industrial-nodes/', name: 'Industrial Nodes & Connectivity', kicker: 'Infrastructure', metric: '4 node dossiers', accent: '#F5B544', icon: 'nodes', desc: 'What infrastructure means for industry: semiconductor-node dossiers (Dholera, Sanand, Jewar–YEIDA, Jagiroad) with connectivity, gaps, supply-chain position and opportunity surfaces.' },
  { href: '/research/patents/', name: 'Patent Monitor', kicker: 'Innovation', metric: 'By sector & applicant', accent: '#818CF8', icon: 'patent', desc: 'India-origin patent filings across strategic technologies, by sector and applicant.' },
  { href: '/research/suppliers/', name: 'Supplier Directory', kicker: 'Manufacturing', metric: '498 suppliers', accent: '#4FA88B', icon: 'factory', desc: '498 Indian manufacturing suppliers — CNC, PCB, composites, precision machining, toolmaking.' },
  { href: '/research/critical-manufacturing-dependencies', name: 'Critical Manufacturing Dependencies', kicker: 'Import dependence', metric: 'Chart-first', accent: '#E24B4A', icon: 'chart', desc: 'Chart-first intelligence on India’s import dependence: dependency indices, sector decompositions, cluster geography, localization timelines, and investment opportunity.' },
  { href: '/research/logistics/', name: 'India Integrated Logistics Atlas', kicker: 'Logistics', metric: '7 flagship programmes', accent: '#38BDF8', icon: 'route', desc: 'India’s freight system as a source-led reference layer: national freight corridors, flagship programmes (DFC, Bharatmala, Gati Shakti, Sagarmala, NLP, ULIP, IWAI), the ITLA ≥₹500 crore appraisal tier and the source record behind every figure.' },
];

const DB_ICONS: Record<string, JSX.Element> = {
  nodes: <><circle cx="5" cy="6" r="2" /><circle cx="19" cy="6" r="2" /><circle cx="12" cy="19" r="2" /><path d="M6.7 7.1 10.5 17M17.3 7.1 13.5 17M7 6h10" /></>,
  patent: <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4" /><path d="M10 12h5M10 16h5" /></>,
  factory: <><path d="M3 21V10l5 3V10l5 3V7l6 3v11z" /><path d="M3 21h18" /></>,
  chart: <><path d="M4 20V11M10 20V5M16 20v-6M3 20h18" /></>,
  route: <><circle cx="6" cy="5" r="1.8" /><circle cx="18" cy="19" r="1.8" /><path d="M6 7v4a4 4 0 0 0 4 4h4a4 4 0 0 1 0 8" /></>,
};
function DbIcon({ name }: { name: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{DB_ICONS[name] ?? null}</svg>;
}

const TOOLS = [
  { href: '/research/search/', name: 'Search', desc: 'Find any entity across the Atlas.' },
  { href: '/research/entities/', name: 'Entities', desc: 'The full graph of tracked entities.' },
  { href: '/research/explorer/', name: 'Explorer', desc: 'Filter and slice the whole dataset.' },
  { href: '/research/supply-chains/', name: 'Supply Chains', desc: 'Trace chokepoints layer by layer.' },
  { href: '/research/corridors/', name: 'Thematic profiles', desc: 'A synthesis write-up per industry.' },
  { href: '/research/sources/', name: 'Sources', desc: 'India’s industrial-policy record, organised.' },
  { href: '/research/methodology/', name: 'Methodology', desc: 'How we score, verify and label.' },
  { href: '/resources/', name: 'Cite & Embed', desc: 'Reference the Atlas in your work, free.' },
];

function LayerStrip({ corridorId }: { corridorId: number }) {
  const cells = gridForCorridor(corridorId);
  return (
    <div className="atlas-strip" aria-hidden="true">
      {cells.map((c) => <span key={c.layer_id} style={{ background: STATUS_COLORS[c.status] }} title={`${c.layer}: ${c.status_label}`} />)}
    </div>
  );
}

export default function AtlasOverview() {
  const updated = new Date(lastUpdated).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  const signalThrough = signals.filter((s) => s.status === 'live').reduce((latest, s) => s.date > latest ? s.date : latest, '');
  const signalThroughLabel = signalThrough
    ? new Date(`${signalThrough}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
    : 'not available';
  return (
    <>
      <AtlasNav />
      <JsonLd data={[
        breadcrumb([{ name: 'Home', path: '/' }, { name: 'The Atlas', path: '/research/' }]),
        {
          '@context': 'https://schema.org', '@type': 'CollectionPage',
          name: 'The Atlas — India’s industrial systems, mapped', url: `${SITE}/research/`,
          isPartOf: { '@id': `${SITE}/#website` }, publisher: ORG_REF,
          about: ['India semiconductor industry', 'critical minerals', 'AI infrastructure', 'defence industrial base', 'enterprise software sovereignty'],
          hasPart: corridorsOrdered.map((c) => ({ '@type': 'WebPage', name: `${c.label} — pillar map`, url: `${SITE}/research/pillars/${meta(c.code).slug}/` })),
        },
      ]} />

      <header className="ed-page-head atlas-head">
        <div className="wrap inner chj-layout">
          <div>
          <div className="ed-breadcrumb"><Link href="/">Home</Link><span className="sep">/</span><span>The Atlas</span></div>
          <h1>The Atlas</h1>
          <p className="lede">
            A living, free map of India’s strategic industrial systems — who the players are,
            who controls each chokepoint, and the layers of the value chain India still imports.
            Built from our research database, not the press release.
          </p>
          <div className="atlas-meta-row">
            <span><b>{atlas.players.length}</b> tracked players</span>
            <span><b>{atlas.relationships.length}</b> relationships</span>
            <span className="atlas-updated">Graph snapshot {updated} · Signal feed through {signalThroughLabel}</span>
          </div>
          </div>
          <ChainJourney />
        </div>
      </header>

      {/* ── Atlas health ── */}
      <section className="wrap" style={{ paddingBottom: 0 }}>
        <div className="viz-grid">
          <VizPanel kicker="Atlas health" title="What the Atlas holds" note={`Snapshot ${updated}. Scored grid covers ${SCORED_ECOSYSTEMS_COUNT} ecosystems; ${EXTENDED_PILLARS_COUNT} extended pillars carry their own databases.`}>
            <BarList label="Atlas contents" rows={[
              { label: 'Layer assessments', value: atlas.grid.length },
              { label: 'Tracked players', value: atlas.players.length },
              { label: 'Relationships', value: atlas.relationships.length },
            ]} />
          </VizPanel>
          <VizPanel kicker="Evidence" title="How each score is evidenced" note={`"Verified" means two or more independent primary sources — a deliberately strict bar. "Single-source" cites one official source. "Analyst-assessed" scores carry a written rationale, with independent sourcing in progress.`}>
            <StackedBar label="Assessments by verification" segments={verificationMix()} />
          </VizPanel>
          <VizPanel kicker="Capture" title="Average sovereignty score by ecosystem (0–5)">
            <BarList label="Mean capture score" max={5} color="var(--brass)" rows={scoreSpread().map((s) => ({ label: s.label, value: Math.round(s.avg * 10) / 10 }))} />
          </VizPanel>
        </div>
      </section>

      {/* ── Start here: three ways in ── */}
      <section className="wrap">
        <div className="section-head-ed"><div><div className="ed-kicker">Start here</div><h2>Three ways in</h2></div>
          <p className="section-note">However you think about the problem — by industry, by company, or by dependency — start from one of these.</p>
        </div>
        <div className="atlas-paths">
          {PATHS.map((p) => (
            <Link key={p.href} href={p.href} className="atlas-path">
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <span className="atlas-card-go">{p.cta} →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── The industries (pillar maps) ── */}
      <section className="wrap" style={{ background: 'var(--bg-2)' }}>
        <div className="section-head-ed"><div><div className="ed-kicker">The industries</div><h2>The strategic pillars, mapped</h2></div>
          <Link href="/research/pillars/" className="see-all">All pillar maps →</Link>
        </div>
        <div className="atlas-cards">
          {corridorsOrdered.map((c) => {
            const m = meta(c.code);
            const r = rollup(c.id);
            const s = pillarStats(c.code);
            return (
              <Link key={c.code} href={`/research/pillars/${m.slug}/`} className="atlas-card" style={{ ['--accent' as string]: m.accent }}>
                <CardBanner slug={m.slug} />
                <div className="atlas-card-head"><h3>{c.label}</h3></div>
                <p className="atlas-card-tag">{m.tagline}</p>
                <LayerStrip corridorId={c.id} />
                <div className="atlas-card-stats">
                  <span><b>{s.players}</b> players</span>
                  <span><b>{s.chokepoints}</b> chokepoints · <b>{r.importDependent}</b>/<b>{r.cells}</b> import-dep / nascent</span>
                </div>
                <span className="atlas-card-go">Open the pillar map →</span>
              </Link>
            );
          })}
          {EXTRA_ECOSYSTEMS.map((e) => <ExtraEcosystemCardFull key={e.key} e={e} />)}
        </div>
      </section>

      {/* ── Deep databases ── */}
      <section className="wrap">
        <div className="section-head-ed"><div><div className="ed-kicker">Deep databases</div><h2>Specialised datasets</h2></div>
          <p className="section-note">Vertical deep-dives with their own structured databases, updated as the picture changes.</p>
        </div>
        <div className="atlas-dbs">
          {DATABASES.map((d) => (
            <Link key={d.href} href={d.href} className="atlas-db" style={{ ['--accent' as string]: d.accent }}>
              <div className="atlas-db-top">
                <span className="atlas-db-icon"><DbIcon name={d.icon} /></span>
                <span className="atlas-db-kicker">{d.kicker}</span>
              </div>
              <h3>{d.name}</h3>
              <p>{d.desc}</p>
              <div className="atlas-db-foot">
                <span className="atlas-db-metric">{d.metric}</span>
                <span className="atlas-card-go">Explore →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Latest developments ── */}
      <section className="wrap" style={{ background: 'var(--bg-2)' }}>
        <div className="section-head-ed"><div><div className="ed-kicker"><span className="live" /> What’s changed</div><h2>Latest developments</h2></div>
          <Link href="/reports/" className="see-all">All reports →</Link>
        </div>
        <ul className="atlas-feed" role="list">
          {LATEST.map((e) => (
            <li key={e.href}>
              <Link href={e.href} className="atlas-feed-row" style={{ textDecoration: 'none', color: 'inherit' }}>
                <span className="afr-date">{new Date(e.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                <span className="afr-corr" style={{ ['--accent' as string]: 'var(--brass)' }}>{e.label}</span>
                <span className="afr-type">{e.kind}</span>
                <span className="afr-title">{e.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Tools & reference ── */}
      <section className="wrap">
        <div className="section-head-ed"><div><div className="ed-kicker">Tools &amp; reference</div><h2>Everything else in the Atlas</h2></div></div>
        <div className="atlas-tools">
          {TOOLS.map((t) => (
            <Link key={t.href} href={t.href} className="atlas-tool">
              <span className="at-name">{t.name}</span>
              <span className="at-desc">{t.desc}</span>
            </Link>
          ))}
        </div>
      </section>

      <WorkWithLab />
    </>
  );
}
