import Link from 'next/link';
import { ReportCover } from '../ReportCover';
import { formatPrice, getReport, type ReportMeta } from '../../reports/data';
import { fmtDate } from '../home/format';

// Our published reports are the sample deliverables. Free/Paid comes from the
// report data, so the labels cannot drift from what the report page charges.
const SAMPLES = ['the-sap-question', 'who-builds-indias-drones', 'india-critical-manufacturing-dependencies'];

export function SampleWork() {
  const items = SAMPLES.map(getReport)
    .filter((r): r is ReportMeta => r?.status === 'published')
    .sort((a, b) => Number(b.access === 'free') - Number(a.access === 'free'));

  return (
    <section className="sv-sec" id="samples" aria-labelledby="samples-h">
      <div className="wrap">
        <div className="sv-head">
          <div className="ed-kicker">See the standard</div>
          <h2 id="samples-h">Our published work is the sample deliverable</h2>
        </div>
        <p className="sv-intro">
          We don’t ask you to take the quality on trust. Commissioned work is held to exactly the standard
          of what we publish — the same evidence discipline, figures and framework rigour. Read the free
          report end to end, or look inside the flagships.
        </p>
        <ul className="sv-shelf">
          {items.map((r) => (
            <li key={r.slug}>
              <Link href={`/reports/${r.slug}/`}>
                <div className="sv-cover"><ReportCover report={r} /></div>
                <span className={`sv-access${r.access === 'free' ? ' free' : ''}`}>
                  {r.access === 'free' ? 'Free' : `Paid · ${formatPrice(r)}`}
                </span>
                <span className="sv-title">{r.title}</span>
                <span className="sv-mono">{fmtDate(r.published)} · {r.readingTime}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="sv-note"><Link href="/reports/">Browse all published reports →</Link></p>
      </div>
    </section>
  );
}
