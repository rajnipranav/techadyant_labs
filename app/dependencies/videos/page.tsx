import type { Metadata } from 'next';
import Link from 'next/link';
import { VIDEOS, YOUTUBE_CHANNEL } from '../../lib/videos';
import { breadcrumb, JsonLd, SITE } from '../../research/seo';

export const dynamic = 'force-static';

const GOLD = '#C9A84C';

/* Curated, ordered set of briefings that bear directly on India's import
 * dependence and localisation story. Lead video first; edit this list to
 * re-order or add. Only slugs that exist in the registry are rendered. */
const DEP_VIDEO_SLUGS = [
  'india-drone-ambition-chinese-parts',
  '10-technologies-india-cannot-afford-to-depend-on',
  'india-semiconductor-reality-check-2026',
  'why-india-has-zero-rare-earth-magnets',
  'can-india-break-its-dependence-on-imported-rare-earth-magnets',
  'what-it-takes-for-india-to-build-grid-scale-batter',
  'india-sovereign-ai-stack-explained-vs-us-china',
  'what-really-happens-when-you-tap-send-india-internet',
  'indias-quantum-industry-players-and-opportunities',
  'india-s-pli-scheme-1-97-lakh-crore-promised-what-w',
];

const depVideos = DEP_VIDEO_SLUGS
  .map((slug) => VIDEOS.find((v) => v.slug === slug))
  .filter((v): v is (typeof VIDEOS)[number] => Boolean(v));

export const metadata: Metadata = {
  title: 'Dependency Briefings — Video Intelligence on India’s Import Reliance | Techadyant Labs',
  description:
    'Research-driven video briefings on where India stays import-dependent — semiconductors and wafers, rare-earth magnets, battery cells, drone parts, sovereign AI and the PLI response.',
  alternates: { canonical: `${SITE}/dependencies/videos/` },
  openGraph: {
    title: 'Dependency Briefings | Techadyant Labs',
    description:
      'Video intelligence on India’s critical manufacturing import dependencies and the localisation response.',
    url: `${SITE}/dependencies/videos/`,
    type: 'website',
    siteName: 'Techadyant Labs',
  },
};

export default function DependencyVideosPage() {
  const itemListLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Techadyant Labs — Dependency Video Briefings',
    description: 'Video briefings on India’s critical manufacturing import dependencies.',
    itemListElement: depVideos.map((v, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: v.title,
      url: `${SITE}/videos/${v.slug}/`,
    })),
  };

  return (
    <>
      <JsonLd data={[
        breadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Dependencies', path: '/dependencies/' },
          { name: 'Video briefings', path: '/dependencies/videos/' },
        ]),
        itemListLd,
      ]} />

      <header className="ed-page-head">
        <div className="wrap inner">
          <div className="ed-breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>
            <Link href="/dependencies/">Dependencies</Link>
            <span className="sep">/</span>
            <span>Video briefings</span>
          </div>

          <div className="ed-kicker" style={{ marginTop: 12, marginBottom: 8, color: GOLD }}>
            Dependency intelligence · Watch
          </div>

          <h1>Dependency briefings</h1>

          <p className="lede">
            The import-dependence story, told on screen — semiconductors and the wafers still
            arriving by sea, rare-earth magnets India cannot yet make, battery cells, the Chinese
            parts inside &ldquo;Made in India&rdquo; drones, the sovereign-AI question and the PLI
            schemes meant to close the gap. Each briefing is built on the same scored dataset behind
            the <Link href="/dependencies/">Dependency Monitor</Link>.
          </p>

          <div style={{ marginTop: 16, display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{depVideos.length} briefings</span>
            <span style={{ color: 'var(--rule)' }}>·</span>
            <Link href="/videos/" className="btn-ed btn-ed-ghost" style={{ fontSize: 13, padding: '6px 12px' }}>
              All video briefings <span className="arr">→</span>
            </Link>
            <Link href="/dependencies/" className="btn-ed btn-ed-ghost" style={{ fontSize: 13, padding: '6px 12px' }}>
              Back to the Dependency Monitor <span className="arr">→</span>
            </Link>
          </div>
        </div>
      </header>

      <section className="wrap" style={{ paddingBottom: 64 }}>
        <style>{`
        .vcard-play{position:absolute;top:50%;left:50%;width:60px;height:60px;margin:-30px 0 0 -30px;border-radius:50%;
          display:flex;align-items:center;justify-content:center;padding-left:3px;color:#fff;
          background:rgba(11,11,20,.62);border:2px solid rgba(255,255,255,.85);
          box-shadow:0 4px 18px rgba(0,0,0,.45);backdrop-filter:blur(2px);transition:transform .2s ease,background .2s ease,border-color .2s ease;pointer-events:none}
        a:hover .vcard-play,a:focus-visible .vcard-play{transform:scale(1.1);background:var(--brass,#f5b544);border-color:var(--brass,#f5b544);color:#0b0b14}
      `}</style>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 28 }}>
          {depVideos.map((v) => (
            <article
              key={v.id}
              style={{
                display: 'flex', flexDirection: 'column',
                background: 'var(--surface, #14141e)', borderRadius: 12, overflow: 'hidden',
                border: '1px solid var(--rule, #222)', transition: 'transform .2s ease, border-color .2s ease',
              }}
            >
              <Link href={`/videos/${v.slug}/`} style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ position: 'relative', aspectRatio: '16/9', background: '#000', overflow: 'hidden' }}>
                  <img src={v.localThumb} alt={v.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
                  <span className="vcard-play" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" /></svg>
                  </span>
                  <span style={{ position: 'absolute', right: 10, bottom: 10, background: 'rgba(0,0,0,0.8)', color: '#fff', padding: '4px 8px', borderRadius: 4, fontSize: 12, fontWeight: 500, letterSpacing: '0.02em' }}>▶ {v.durationLabel}</span>
                  {v.chapters && v.chapters.length > 0 && (
                    <span style={{ position: 'absolute', left: 10, bottom: 10, background: 'rgba(11, 11, 20, 0.85)', border: '1px solid rgba(255, 255, 255, 0.15)', color: 'var(--text-muted, #ccc)', padding: '3px 7px', borderRadius: 4, fontSize: 11 }}>{v.chapters.length} chapters</span>
                  )}
                </div>
                <div style={{ padding: '20px 22px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <span style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>{v.uploadDate}</span>
                    <span style={{ fontSize: 12, color: 'var(--brass, #f5b544)' }}>Watch briefing <span className="arr">→</span></span>
                  </div>
                  <h2 style={{ fontSize: 18, lineHeight: 1.35, margin: '0 0 10px', fontWeight: 600 }}>{v.title}</h2>
                  <p className="serif" style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--text-muted)', margin: 0, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', flex: 1 }}>{v.description}</p>
                </div>
              </Link>
            </article>
          ))}
        </div>

        <div className="report-cta" style={{ padding: 0, marginTop: 56 }}>
          <div className="report-cta-inner">
            <div>
              <h3>Subscribe on YouTube</h3>
              <p>Get instant notifications when new strategic briefings and documentary breakdowns publish.</p>
            </div>
            <a href={YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer" className="btn-ed btn-ed-primary">Subscribe @techadyantlabs <span className="arr">→</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
