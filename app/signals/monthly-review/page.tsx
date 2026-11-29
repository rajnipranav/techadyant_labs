import type { Metadata } from 'next';
import Link from 'next/link';
import { ResearchVideo } from '../../components/ResearchVideo';
import { videosFor } from '../../lib/videos';

export const metadata: Metadata = {
  title: 'Monthly Signals Review: India’s Tech Strategy, Scored',
  alternates: { canonical: 'https://labs.techadyant.com/signals/monthly-review/' },
  description:
    'One film a month on the strategic signals we track across chips, critical minerals, grid storage and defence: each scored as moved, partly or stuck, and the pattern behind them.',
};

const monthLabel = (d: string) =>
  new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });

export default function MonthlyReviewPage() {
  // Newest first. A new month's film appears here once its registry entry carries
  // { type: 'signals', slug: 'monthly' } (see MONTHLY-SIGNALS-REVIEW.md).
  const reviews = videosFor('signals', 'monthly').sort((a, b) => b.video.uploadDate.localeCompare(a.video.uploadDate));
  const [latest, ...earlier] = reviews;
  return (
    <>
      <header className="ed-page-head">
        <div className="wrap inner">
          <div className="ed-breadcrumb">
            <Link href="/">Home</Link><span className="sep">/</span><Link href="/signals/">Signals</Link><span className="sep">/</span><span>Monthly review</span>
          </div>
          <h1>Monthly Signals Review</h1>
          <p className="lede">
            One film a month on the signals we tracked: each scored as moved, partly or stuck, with the pattern
            that runs behind them. Every signal and its source is on the Signals page.
          </p>
          <div style={{ marginTop: 14, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Link href="/signals/" className="btn-ed btn-ed-ghost">All signals →</Link>
            <Link href="/signals/digest/" className="btn-ed btn-ed-ghost">This week’s digest →</Link>
          </div>
        </div>
      </header>

      {latest && (
        <section className="wrap" aria-labelledby="latest-h">
          <div className="section-head-ed">
            <div>
              <div className="ed-kicker">Latest · {monthLabel(latest.video.uploadDate)} · {latest.video.durationLabel}</div>
              <h2 id="latest-h">{latest.video.title}</h2>
            </div>
          </div>
          <ResearchVideo video={latest.video} related={{ label: 'Browse every signal, with sources', href: '/signals/' }} />
        </section>
      )}

      {earlier.length > 0 && (
        <section className="wrap" aria-labelledby="archive-h">
          <div className="section-head-ed"><div><div className="ed-kicker">Archive</div><h2 id="archive-h">Earlier reviews</h2></div></div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20 }}>
            {earlier.map(({ video: v }) => (
              <Link key={v.id} href={`/videos/${v.slug}/`} style={{ display: 'flex', flexDirection: 'column', textDecoration: 'none', color: 'inherit', border: '1px solid var(--rule, #222)', borderRadius: 10, overflow: 'hidden', background: 'var(--surface, #14141e)' }}>
                <div style={{ position: 'relative', aspectRatio: '16/9', background: '#000' }}>
                  <img src={v.localThumb} alt="" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <span style={{ position: 'absolute', right: 8, bottom: 8, background: 'rgba(0,0,0,.75)', color: '#fff', padding: '3px 8px', borderRadius: 4, fontSize: 11 }}>{v.durationLabel}</span>
                </div>
                <div style={{ padding: '14px 16px' }}>
                  <span style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-muted)' }}>{monthLabel(v.uploadDate)}</span>
                  <h3 style={{ fontSize: 15, lineHeight: 1.4, fontWeight: 600, margin: '6px 0 0' }}>{v.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
