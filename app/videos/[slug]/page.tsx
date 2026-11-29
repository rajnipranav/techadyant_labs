import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { VIDEOS, getVideoBySlug, videoLd, placementHref } from '../../lib/videos';
import { getReport } from '../../reports/data';
import { WatchVideoPlayer } from '../../components/WatchVideoPlayer';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return VIDEOS.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const video = getVideoBySlug(slug);
  if (!video) return {};

  const cleanDesc = video.description.replace(/\s+/g, ' ').slice(0, 160);

  return {
    title: `${video.title} — Video Briefing | Techadyant Labs`,
    description: cleanDesc,
    alternates: { canonical: `https://labs.techadyant.com/videos/${video.slug}/` },
    openGraph: {
      title: video.title,
      description: cleanDesc,
      url: `https://labs.techadyant.com/videos/${video.slug}/`,
      type: 'video.other',
      images: [
        {
          url: `https://labs.techadyant.com${video.localThumb}`,
          width: 1280,
          height: 720,
          alt: video.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: video.title,
      description: cleanDesc,
      images: [`https://labs.techadyant.com${video.localThumb}`],
    },
  };
}

export default async function VideoWatchPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const video = getVideoBySlug(slug);

  if (!video) {
    notFound();
  }

  const related = video.placements[0]?.related;
  const ATLAS_LABEL: Record<string, string> = { 'drones-uas': 'Drone & UAS Atlas', space: 'India Space Ecosystem Atlas' };
  const companions = video.placements
    .map((p) => {
      const href = placementHref(p);
      if (!href || p.type === 'home') return null;
      const label =
        p.type === 'report' ? (getReport(p.slug)?.title ?? p.slug)
        : p.type === 'atlas' ? (ATLAS_LABEL[p.slug] ?? p.slug)
        : p.type === 'dependencies' ? (p.slug === 'hub' ? 'Import dependencies by sector' : `Import dependencies: ${p.slug}`)
        : p.type === 'signals' ? 'Monthly Signals Review, with every signal'
        : p.heading ?? p.slug;
      const kind = p.type === 'report' ? 'Report' : p.type === 'atlas' ? 'Atlas' : p.type === 'corridor' ? 'Corridor node' : p.type === 'signals' ? 'Signals' : 'Data';
      return { href, label, kind };
    })
    .filter((c): c is { href: string; label: string; kind: string } => !!c)
    .filter((c, i, a) => a.findIndex((x) => x.href === c.href) === i);
  const ld = videoLd(video, `/videos/${video.slug}/`);

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://labs.techadyant.com/' },
      { '@type': 'ListItem', position: 2, name: 'Videos', item: 'https://labs.techadyant.com/videos/' },
      {
        '@type': 'ListItem',
        position: 3,
        name: video.title,
        item: `https://labs.techadyant.com/videos/${video.slug}/`,
      },
    ],
  };

  // Other videos for "Next briefings"
  const otherVideos = VIDEOS.filter((v) => v.slug !== video.slug).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <article className="watch-page">
        <header className="ed-page-head" style={{ paddingBottom: 24 }}>
          <div className="wrap inner">
            <div className="ed-breadcrumb">
              <Link href="/">Home</Link>
              <span className="sep">/</span>
              <Link href="/videos/">Videos</Link>
              <span className="sep">/</span>
              <span style={{ color: 'var(--text-muted)' }}>{video.slug}</span>
            </div>

            <div className="ed-kicker" style={{ marginTop: 12, marginBottom: 8, color: 'var(--brass, #f5b544)' }}>
              Video Briefing · {video.durationLabel} · Published {video.uploadDate}
            </div>

            <h1 style={{ fontSize: 'clamp(24px, 4vw, 38px)', lineHeight: 1.25, maxWidth: '28ch', margin: '0 0 16px' }}>
              {video.title}
            </h1>
          </div>
        </header>

        {/* Video Player is the PRIMARY, central content above the fold */}
        <section className="wrap" style={{ paddingTop: 0, paddingBottom: 48 }}>
          <WatchVideoPlayer video={video} related={related} />

          {companions.length > 0 && (
            <div style={{ marginTop: 40 }}>
              <h2 style={{ fontSize: 20, margin: '0 0 12px' }}>The research behind this film</h2>
              <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.9 }}>
                {companions.map((c) => (
                  <li key={c.href}><span style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-muted)', marginRight: 8 }}>{c.kind}</span><Link href={c.href} style={{ color: 'var(--brass, #f5b544)' }}>{c.label} <span className="arr">→</span></Link></li>
                ))}
              </ul>
            </div>
          )}

          {/* More video briefings */}
          {otherVideos.length > 0 && (
            <div style={{ marginTop: 64, paddingTop: 36, borderTop: '1px solid var(--rule, #222)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
                <h2 style={{ fontSize: 22, margin: 0 }}>More video briefings</h2>
                <Link href="/videos/" style={{ fontSize: 14, color: 'var(--brass, #f5b544)' }}>
                  View all briefings ({VIDEOS.length}) <span className="arr">→</span>
                </Link>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                  gap: 24,
                }}
              >
                {otherVideos.map((ov) => (
                  <Link
                    key={ov.id}
                    href={`/videos/${ov.slug}/`}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      textDecoration: 'none',
                      color: 'inherit',
                      background: 'var(--surface, #14141e)',
                      borderRadius: 10,
                      overflow: 'hidden',
                      border: '1px solid var(--rule, #222)',
                      transition: 'border-color .2s ease',
                    }}
                  >
                    <div style={{ position: 'relative', aspectRatio: '16/9', background: '#000' }}>
                      <img
                        src={ov.localThumb}
                        alt={ov.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        loading="lazy"
                      />
                      <span
                        style={{
                          position: 'absolute',
                          right: 8,
                          bottom: 8,
                          background: 'rgba(0,0,0,0.75)',
                          color: '#fff',
                          padding: '3px 8px',
                          borderRadius: 4,
                          fontSize: 11,
                          fontWeight: 500,
                        }}
                      >
                        {ov.durationLabel}
                      </span>
                    </div>
                    <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                      <span style={{ fontSize: 11, textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
                        {ov.uploadDate}
                      </span>
                      <h3 style={{ fontSize: 15, margin: '6px 0 0', lineHeight: 1.4, fontWeight: 600 }}>
                        {ov.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>
      </article>
    </>
  );
}
