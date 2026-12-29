import type { Metadata } from 'next';
import Link from 'next/link';
import { signals as staticSignals } from './data';
import { getSignals } from '../lib/cms';
import SignalsBrowser from './SignalsBrowser';
import { liveSignalImage } from './images';
import { videosFor } from '../lib/videos';
import SignalRadar from './SignalRadar';
import { radarData } from './radar-data';
import { Newsletter } from '../components/Newsletter';

export const metadata: Metadata = {
  title: 'India Industrial & Defence Signals | Techadyant Labs',
  alternates: { canonical: 'https://labs.techadyant.com/signals/' },
  description:
    'Concise strategic intelligence dispatches on India’s industrial systems — observations and analytical notes, not opinion or news aggregation.',
};

export default async function SignalsIndex() {
  // CMS rows carry editorial updates, while the committed catalogue can be
  // ahead of the CMS table. Merge by signal number so neither source hides
  // records present only in the other.
  const signalByKey = new Map<string, any>();
  const keyOf = (s: any) => String(s.no ?? s.slug ?? '').replace(/\D/g, '') || String(s.slug ?? '');
  for (const s of staticSignals) signalByKey.set(keyOf(s), s);
  try {
    const cms = await getSignals();
    for (const s of cms) {
      const key = keyOf(s);
      signalByKey.set(key, {
        ...s,
        dateLabel: (s as any).dateLabel ?? s.date_label,
        readingTime: (s as any).readingTime ?? s.reading_time,
      });
    }
  } catch {}
  let signals: any[] = [...signalByKey.values()];
  // Display in serial order, newest signal first (by signal number desc).
  const signalNo = (s: any) => parseInt(String(s.no ?? '').replace(/\D/g, ''), 10) || 0;
  signals = [...signals].sort((a, b) => signalNo(b) - signalNo(a));
  // Attach card images only for files already uploaded to R2 (checked at build).
  signals = await Promise.all(signals.map(async (s) => {
    const image = await liveSignalImage(s.no);
    return image ? { ...s, image } : s;
  }));
  // Monthly Signals Review films: newest first. Adding next month's film = one registry entry with a
  // { type: 'signals', slug: 'monthly' } placement; this section picks it up automatically.
  const reviews = videosFor('signals', 'monthly').sort((a, b) => b.video.uploadDate.localeCompare(a.video.uploadDate));
  const latest = reviews[0];
  const radar = radarData(signals);
  const monthLabel = (d: string) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  return (
    <>
      <header className="sr-head">
        <div className="wrap">
          <div className="sr-panel">
            <div className="sr-copy">
              <div className="ed-breadcrumb">
                <Link href="/">Home</Link><span className="sep">/</span><span>Signals</span>
              </div>
              <h1>Intelligence signals</h1>
              <p className="lede">
                Compact, information-dense dispatches — strategic observations and analytical
                notes on the systems we track. Signals are not opinion, blogging or news
                aggregation; they are early reads on structural change.
              </p>
            </div>
            <SignalRadar sectors={radar.sectors} points={radar.points} contacts={radar.contacts} total={signals.length} />
            <div className="sr-nav" role="navigation" aria-label="Signals sections">
              <Link href="/signals/" className="btn-ed btn-ed-primary" aria-current="page">All signals</Link>
              <Link href="/signals/monthly-review/" className="btn-ed btn-ed-ghost">Monthly review</Link>
              <Link href="/signals/digest/" className="btn-ed btn-ed-ghost">Weekly digest</Link>
            </div>
          </div>
        </div>
      </header>

      {latest && (
        <section className="wrap" style={{ paddingBottom: 0 }} aria-label="Monthly Signals Review">
          <Link href="/signals/monthly-review/" style={{ display: 'flex', alignItems: 'center', gap: 16, textDecoration: 'none', color: 'inherit', border: '1px solid var(--rule, #222)', borderRadius: 10, padding: 10, background: 'var(--surface, #14141e)', maxWidth: 760 }}>
            <img src={latest.video.localThumb} alt="" loading="lazy" style={{ width: 150, aspectRatio: '16/9', objectFit: 'cover', borderRadius: 6, flex: 'none' }} />
            <span style={{ display: 'block' }}>
              <span style={{ display: 'block', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)' }}>Monthly Signals Review · {monthLabel(latest.video.uploadDate)} · {latest.video.durationLabel}</span>
              <span style={{ display: 'block', fontSize: 15, fontWeight: 600, lineHeight: 1.35, margin: '4px 0' }}>{latest.video.title}</span>
              <span style={{ fontSize: 13, color: 'var(--brass)' }}>Watch the review <span className="arr">→</span></span>
            </span>
          </Link>
        </section>
      )}

      <section className="wrap" id="signals-list">
        <SignalsBrowser initialData={signals} />
      </section>

      <section className="wrap-narrow">
        <Newsletter source="signals" />
      </section>
    </>
  );
}
