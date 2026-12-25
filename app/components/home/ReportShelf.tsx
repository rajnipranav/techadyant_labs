import Link from 'next/link';
import { ReportCover } from '../ReportCover';
import type { ReportMeta } from '../../reports/data';
import { fmtDate } from './format';

/** The newest covers after the hero's one. */
export function ReportShelf({ items, total }: { items: ReportMeta[]; total: number }) {
  return (
    <section className="hm-sec" aria-labelledby="shelf-h">
      <div className="wrap">
        <div className="section-head-ed">
          <div>
            <div className="ed-kicker">Reports</div>
            <h2 id="shelf-h">Latest research</h2>
          </div>
          <Link href="/reports/" className="see-all">All {total} reports →</Link>
        </div>
        <ul className="hm-shelf">
          {items.map((r) => (
            <li key={r.slug}>
              <Link href={`/reports/${r.slug}/`}>
                <div className="hm-shelf-cover"><ReportCover report={r} /></div>
                <span className="hm-meta">{r.domain}</span>
                <span className="hm-shelf-title">{r.title}</span>
                <span className="hm-meta">{fmtDate(r.published)} · {r.readingTime}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
