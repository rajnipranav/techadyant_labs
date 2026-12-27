import type { Metadata } from 'next';
import Link from 'next/link';
import { AtlasNav } from '../AtlasNav';
import { SpaceView } from './SpaceView';
import { SpaceTrack } from './SpaceTrack';
import { meta, companies, platforms } from './data';
import { SpaceLayerBar, type SpaceLayer } from './SpaceVisuals';
import { WorkWithLab } from '../../components/WorkWithLab';
import spaceData from '../_space.json';
import { ResearchVideo } from '../../components/ResearchVideo';
import { videosFor } from '../../lib/videos';

const spaceLayers = (spaceData as { layers: SpaceLayer[] }).layers;

const spaceVideos = videosFor('atlas', 'space');

const FAQ: { q: string; a: string }[] = [
  {
    q: 'How many private space companies are there in India?',
    a: `The Atlas tracks ${meta.companies} companies across India’s space ecosystem, of which ${meta.indianCompanies} are Indian — launch providers, satellite makers, propulsion, ground segment, SSA and downstream analytics. The government counted ${meta.startups} active space startups in November 2026, and IN-SPACe has authorised ${meta.ngeEntities} non-government entities.`,
  },
  {
    q: 'Has any Indian private company reached orbit?',
    a: 'Yes. Skyroot Aerospace’s Vikram-1 reached orbit on 18 July 2026, the first privately developed Indian rocket to do so. It is still the only one. Agnikul Cosmos has flown a suborbital demonstrator and has given no public date for an orbital flight.',
  },
  {
    q: 'What does India still import for space systems?',
    a: `Space-grade electronics and radiation-hardened components remain the most critical import dependency. High-performance propulsion, global ground-station coverage and parts of advanced EO/SAR payloads are also partially import-dependent. The Atlas scores ${meta.criticalDeps} layers as Critical or High dependence.`,
  },
  {
    q: 'How is private participation regulated?',
    a: 'IN-SPACe is the single-window authoriser and promoter under the Department of Space. The Indian Space Policy 2023 opened end-to-end activities to non-government entities. FDI rules allow up to 100% in selected activities (with automatic-route limits varying by segment).',
  },
  {
    q: 'What are the biggest space business opportunities in India?',
    a: `The Atlas scores ${meta.opportunities} opportunity surfaces, with ${meta.buildNow} rated Build-now — led by domestic launch cadence, space-grade electronics, green/electric propulsion, sovereign SSA and EO analytics verticals.`,
  },
];

export const metadata: Metadata = {
  title: 'India Space Ecosystem: Launch, Satellites & Import Dependencies',
  alternates: { canonical: 'https://labs.techadyant.com/research/space/' },
  description: `A living map of India’s space industrial system: ${meta.platforms} platforms, ${meta.companies} companies, over $${meta.fundingUsdMn} Mn private funding, IN-SPACe authorisations, import dependencies and opportunity surfaces. Free from Techadyant Labs.`,
  openGraph: {
    title: 'India Space Ecosystem — Who builds, launches and operates in space',
    description: `Skyroot orbital milestone, ${meta.indianCompanies} Indian companies, critical electronics & propulsion dependencies. Living Atlas from Techadyant Labs.`,
  },
};

export default function SpacePage() {
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'Dataset',
      name: 'India Space Ecosystem Atlas',
      description: metadata.description,
      url: 'https://labs.techadyant.com/research/space/',
      license: 'https://creativecommons.org/licenses/by/4.0/',
      creator: { '@type': 'Organization', name: 'Techadyant Labs' },
      spatialCoverage: { '@type': 'Place', name: 'India' },
      keywords: [
        'India space',
        'Indian space startups',
        'Skyroot',
        'Agnikul',
        'Pixxel',
        'IN-SPACe',
        'private launch India',
        'space economy India',
        'space-grade electronics',
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />
      <AtlasNav />
      <header className="ed-page-head">
        <div className="wrap inner">
          <div className="ed-breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>
            <Link href="/research/">The Atlas</Link>
            <span className="sep">/</span>
            <span>Space</span>
          </div>
          <div className="ed-kicker" style={{ color: 'var(--brass)' }}>
            Space · India
          </div>
          <h1>Who builds, launches and operates in India&apos;s space economy?</h1>
          <p className="lede">
            A living map of India&apos;s space industrial system — {meta.platforms} platforms,{' '}
            {meta.companies} companies ({meta.indianCompanies} Indian), over ${meta.fundingUsdMn} Mn
            of private funding, {meta.authorisations} IN-SPACe authorisations, and the components,
            import dependencies and opportunity surfaces beneath them. From ISRO heritage to
            Skyroot&apos;s first private orbital flight. Free to browse.
          </p>
          <div style={{ marginTop: 20 }}>
            <SpaceLayerBar layers={spaceLayers} />
          </div>
        </div>
      </header>

      <section className="wrap">
        <SpaceView data={spaceData as never} />
      </section>

      {spaceVideos.map(({ video, related, heading, note }) => (
        <section key={video.id} className="wrap" id={`watch-${video.id}`} aria-labelledby={`v-${video.slug}`}>
          <div className="section-head-ed">
            <div><div className="ed-kicker">Watch · {video.durationLabel}</div><h2 id={`v-${video.slug}`}>{heading ?? video.title}</h2></div>
            {note && <p className="section-note">{note}</p>}
          </div>
          <ResearchVideo video={video} related={related} />
        </section>
      ))}

      <section className="wrap" style={{ background: 'var(--bg-2)' }}>
        <div className="section-head-ed">
          <div>
            <div className="ed-kicker">Questions</div>
            <h2>Frequently asked</h2>
          </div>
        </div>
        <div style={{ display: 'grid', gap: 16, maxWidth: 820 }}>
          {FAQ.map((f) => (
            <div key={f.q}>
              <h3 style={{ fontSize: 16, margin: '0 0 5px' }}>{f.q}</h3>
              <p style={{ margin: 0, fontSize: 14, color: 'var(--text-dim)', lineHeight: 1.6 }}>
                {f.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap" id="how-to-read">
        <div className="section-head-ed"><div><div className="ed-kicker">Method</div><h2>How to read this Atlas</h2></div></div>
        <div style={{ maxWidth: 820, fontSize: 14, lineHeight: 1.7, color: 'var(--text-dim)' }}>
          <p>Company and platform pages with a source link were checked against that source in December 2026. Details on pages without a link have not been independently verified. The 0–5 scores are Techadyant’s own assessment.</p>
          <p><strong>Correction, 27 December 2026.</strong> Earlier versions showed company funding totals, a count of planned private launches and an order book without sources. We removed those we could not confirm and replaced the rest with sourced figures. We also corrected the status of GalaxEye’s Drishti satellite, PSLV and NavIC, and removed assessment notes on some space pages that belonged to a missile programme.</p>
        </div>
      </section>

      <section className="wrap">
        <SpaceTrack />
      </section>

      {/* Server-rendered directory — gives every company/platform page an incoming internal link.
          The interactive SpaceView is client-side, so its links aren't crawlable on their own
          (same orphan-page fix applied to the UAS Atlas). */}
      <section className="wrap">
        <div className="section-head-ed"><div><div className="ed-kicker">Directory</div><h2>Every company &amp; platform in the Space Atlas</h2></div></div>
        <div className="atlas-dir">
          <div>
            <h3>Companies ({companies.length})</h3>
            <ul className="atlas-dir-list">
              {companies.map((c) => (
                <li key={c.slug}><Link href={`/research/space/company/${c.slug}/`}>{c.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Platforms ({platforms.length})</h3>
            <ul className="atlas-dir-list">
              {platforms.map((p) => (
                <li key={p.slug}><Link href={`/research/space/platform/${p.slug}/`}>{p.name}{p.variant ? ` · ${p.variant}` : ''}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <WorkWithLab line="Commission a deep-dive on India's space economy — launch, satellite, propulsion or ground-segment mapping, market sizing or an investment-grade DPR — or license the Space Atlas dataset." />
    </>
  );
}
