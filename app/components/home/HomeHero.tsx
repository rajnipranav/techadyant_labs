import Link from 'next/link';
import { HeroStack, type StackItem } from './HeroStack';
import { heroFigureFor } from './heroFigures';
import type { ReportMeta } from '../../reports/data';
import { fmtDate } from './format';

/** Hero: positioning on the left, the newest published reports as a stack on the right. */
export function HomeHero({ latest }: { latest: ReportMeta[] }) {
  const href = `/reports/${latest[0].slug}/`;
  const items: StackItem[] = latest.map((r) => ({
    slug: r.slug,
    title: r.title,
    date: fmtDate(r.published),
    access: r.access,
    cover: r.cover,
    figure: heroFigureFor(r.slug, r.seo),
  }));
  return (
    <section className="ed-hero">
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

        <HeroStack items={items} />
      </div>
    </section>
  );
}
