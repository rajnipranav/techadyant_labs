import Link from 'next/link';
import type { SignalMeta } from '../../signals/data';
import { liveSignalImage } from '../../signals/images';

/** One lead signal with its picture, then compact dated rows. */
export async function SignalsLead({ signals }: { signals: SignalMeta[] }) {
  // Lead with the newest of these that has a picture, so the slot is not left bare.
  const images = await Promise.all(signals.map((s) => liveSignalImage(s.no)));
  const at = Math.max(0, images.findIndex(Boolean));
  const lead = signals[at];
  const image = images[at];
  const rows = signals.filter((s) => s !== lead).slice(0, 5);
  if (!lead) return null;

  return (
    <section className="hm-sec home-band" aria-labelledby="signals-h">
      <div className="wrap">
        <div className="section-head-ed">
          <div>
            <div className="ed-kicker">Signals</div>
            <h2 id="signals-h">Latest signals</h2>
          </div>
          <Link href="/signals/" className="see-all">All signals →</Link>
        </div>
        <div className="hm-signals">
          <Link href={`/signals/${lead.slug}/`} className="hm-lead">
            {image && <img src={image.src} alt={image.alt} width={1200} height={675} loading="lazy" decoding="async" />}
            <span className="hm-meta">{lead.no} · {lead.domain} · {lead.dateLabel}</span>
            <span className="hm-lead-title">{lead.title}</span>
            <span className="hm-stand">{lead.excerpt}</span>
          </Link>
          <ul className="hm-rows">
            {rows.map((s) => (
              <li key={s.slug}>
                <Link href={`/signals/${s.slug}/`}>
                  <span className="hm-meta">{s.no} · {s.domain} · {s.dateLabel}</span>
                  <span className="hm-row-title">{s.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
