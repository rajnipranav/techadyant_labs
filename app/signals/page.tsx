import type { Metadata } from 'next';
import Link from 'next/link';
import { signals as staticSignals } from './data';
import { getSignals } from '../lib/cms';
import SignalsBrowser from './SignalsBrowser';
import { ResearchVideo } from '../components/ResearchVideo';
import { videosFor } from '../lib/videos';
import { ConstellationHero } from '../components/ConstellationHero';

export const metadata: Metadata = {
  title: 'Strategic Signals on India’s Industrial Systems',
  alternates: { canonical: 'https://labs.techadyant.com/signals/' },
  description:
    'Concise strategic intelligence dispatches on India’s industrial systems — observations and analytical notes, not opinion or news aggregation.',
};

export default async function SignalsIndex() {
  let signals: any[] = staticSignals;
  try {
    const cms = await getSignals(); if (cms.length) signals = cms as any[];
    if (cms.length) signals = cms;
  } catch {}
  // Display in serial order, newest signal first (by signal number desc).
  const signalNo = (s: any) => parseInt(String(s.no ?? '').replace(/\D/g, ''), 10) || 0;
  signals = [...signals].sort((a, b) => signalNo(b) - signalNo(a));
  // Monthly Signals Review films: newest first. Adding next month's film = one registry entry with a
  // { type: 'signals', slug: 'monthly' } placement; this section picks it up automatically.
  const reviews = videosFor('signals', 'monthly').sort((a, b) => b.video.uploadDate.localeCompare(a.video.uploadDate));
  const [latest, ...earlier] = reviews;
  const monthLabel = (d: string) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  return (
    <>
      <header className="ed-page-head cx-head">
        <ConstellationHero lens="signals" showKey />
        <div className="wrap inner">
          <div className="ed-breadcrumb">
            <Link href="/">Home</Link><span className="sep">/</span><span>Signals</span>
          </div>
          <h1>Intelligence signals</h1>
          <p className="lede">
            Compact, information-dense dispatches — strategic observations and analytical
            notes on the systems we track. Signals are not opinion, blogging or news
            aggregation; they are early reads on structural change.
          </p>
          <div style={{ marginTop: 14 }}>
            <Link href="/signals/digest/" className="btn-ed btn-ed-ghost">This week’s digest →</Link>
          </div>
        </div>
      </header>

      {latest && (
        <section className="wrap" id="monthly-review" aria-labelledby="monthly-review-h">
          <div className="section-head-ed">
            <div>
              <div className="ed-kicker">Monthly Signals Review · {monthLabel(latest.video.uploadDate)} · {latest.video.durationLabel}</div>
              <h2 id="monthly-review-h">{latest.video.title}</h2>
            </div>
            {latest.note && <p className="section-note">{latest.note}</p>}
          </div>
          <ResearchVideo video={latest.video} related={{ label: 'Browse every signal below', href: '#signals-list' }} />
          {earlier.length > 0 && (
            <p style={{ marginTop: 16, fontSize: 14, lineHeight: 1.9 }}>
              <strong>Earlier reviews:</strong>{' '}
              {earlier.map((e, i) => (
                <span key={e.video.id}>{i > 0 && ' · '}<Link href={`/videos/${e.video.slug}/`} style={{ color: 'var(--brass, #f5b544)' }}>{monthLabel(e.video.uploadDate)}</Link></span>
              ))}
            </p>
          )}
        </section>
      )}

      <section className="wrap" id="signals-list">
        <SignalsBrowser initialData={signals} />
      </section>
    </>
  );
}
