import Link from 'next/link';
import { ConstellationHero } from '../ConstellationHero';
import { ReportCover } from '../ReportCover';
import type { ReportMeta } from '../../reports/data';
import { fmtDate } from './format';

/** Hero: positioning on the left, the newest published report on the right. */
export function HomeHero({ featured }: { featured: ReportMeta }) {
  const href = `/reports/${featured.slug}/`;
  return (
    <section className="ed-hero">
      <ConstellationHero lens="home" />
      <div className="veil" />

      <div className="ed-hero-inner">
        <div className="hh-copy">
          <div className="ed-hero-eyebrow">
            <span className="seg">Independent research · India’s industrial systems</span>
          </div>
          <h1>Clear research on how India builds its industries.</h1>
          <p className="lede">
            Independent research reports and interactive maps on India’s industrial economy:
            who makes what, where supply chains still depend on imports, and where the
            opportunities are.
          </p>
          <div className="ed-hero-actions">
            <Link href={href} className="btn-ed btn-ed-primary">
              Read the latest report <span className="arr">→</span>
            </Link>
            <Link href="/reports/" className="btn-ed btn-ed-ghost">
              Browse all reports <span className="arr">→</span>
            </Link>
          </div>
        </div>

        <Link href={href} className="hh-report" aria-label={`Latest report: ${featured.title}`}>
          <div className="hh-cover">
            <ReportCover report={featured} eager />
          </div>
          <span className="hh-title">{featured.title}</span>
          <span className="hh-meta">
            {featured.domain} · {fmtDate(featured.published)} · {featured.readingTime}
          </span>
        </Link>
      </div>
    </section>
  );
}
