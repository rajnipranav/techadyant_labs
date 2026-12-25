import type { Metadata } from 'next';
import Link from 'next/link';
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

      <section className="wrap" aria-labelledby="reviews-h">
        <div className="section-head-ed">
          <div><div className="ed-kicker">{reviews.length} {reviews.length === 1 ? 'review' : 'reviews'} · newest first</div><h2 id="reviews-h">All monthly reviews</h2></div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 22 }}>
          {reviews.map(({ video: v }, i) => (
            <Link key={v.id} href={`/videos/${v.slug}/`} style={{ display: 'flex', flexDirection: 'column', textDecoration: 'none', color: 'inherit', border: '1px solid var(--rule, #222)', borderRadius: 10, overflow: 'hidden', background: 'var(--surface, #14141e)' }}>
              <div style={{ position: 'relative', aspectRatio: '16/9', background: '#000' }}>
                <img src={v.localThumb} alt="" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                {i === 0 && <span style={{ position: 'absolute', left: 8, top: 8, background: 'var(--brass)', color: 'var(--brass-ink)', padding: '3px 8px', borderRadius: 4, fontSize: 11, fontWeight: 700, letterSpacing: '0.04em' }}>LATEST</span>}
                <span style={{ position: 'absolute', right: 8, bottom: 8, background: 'rgba(0,0,0,.75)', color: '#fff', padding: '3px 8px', borderRadius: 4, fontSize: 11 }}>{v.durationLabel}</span>
                <span aria-hidden="true" style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
                  <svg viewBox="0 0 68 48" width="48" height="34"><path d="M66.5 7.7a8.5 8.5 0 0 0-6-6C55.2.4 34 .4 34 .4s-21.2 0-26.5 1.3a8.5 8.5 0 0 0-6 6C.2 13 .2 24 .2 24s0 11 1.3 16.3a8.5 8.5 0 0 0 6 6c5.3 1.3 26.5 1.3 26.5 1.3s21.2 0 26.5-1.3a8.5 8.5 0 0 0 6-6C67.8 35 67.8 24 67.8 24s0-11-1.3-16.3z" fill="#FF0000" opacity=".9"/><path d="M27 34V14l18 10z" fill="#fff"/></svg>
                </span>
              </div>
              <div style={{ padding: '14px 16px 16px' }}>
                <span style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-muted)' }}>{monthLabel(v.uploadDate)}</span>
                <h3 style={{ fontSize: 16, lineHeight: 1.4, fontWeight: 600, margin: '6px 0 8px' }}>{v.title}</h3>
                <p style={{ fontSize: 13, lineHeight: 1.55, color: 'var(--text-dim)', margin: 0 }}>{v.takeaways[0]}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
