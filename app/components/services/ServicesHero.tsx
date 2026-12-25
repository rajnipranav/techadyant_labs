import Link from 'next/link';

const GLANCE = ['Fixed fee after scoping', 'Reply within two working days', '2 to 12 weeks', 'Primary sources first'];

export function ServicesHero() {
  return (
    <header className="sv-hero">
      <div className="wrap">
        <div className="ed-breadcrumb">
          <Link href="/">Home</Link><span className="sep">/</span><span>Services</span>
        </div>
        <div className="sv-hero-grid">
          <div>
            <div className="ed-kicker">Commissioned research</div>
            <h1>Commission research and DPRs</h1>
            <p className="sv-lede">
              The same systems-level analysis behind our published work — commissioned for your
              decision. Independent strategic research and investment-grade Detailed Project
              Reports for technology, industrial and strategic projects.
            </p>
            <div className="sv-actions">
              <a href="#enquiry" className="btn-ed btn-ed-primary">Start an enquiry <span className="arr">→</span></a>
              <a href="#samples" className="btn-ed btn-ed-ghost">See sample work</a>
            </div>
          </div>
          <ul className="sv-glance" aria-label="At a glance">
            {GLANCE.map((g) => <li key={g}>{g}</li>)}
          </ul>
        </div>
      </div>
    </header>
  );
}
