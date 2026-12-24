import type { Metadata } from 'next';
import Link from 'next/link';
import { reports as staticReports, formatPrice } from './data';
import { ReportCover } from '../components/ReportCover';
import ReportsBrowser from './ReportsBrowser';

import { getReportsMeta } from '../lib/cms';
import { FeedbackForm } from '../components/FeedbackForm';
import { ConstellationHero } from '../components/ConstellationHero';

export const metadata: Metadata = {
  title: 'India Industrial & Defence Research Reports | Techadyant Labs',
  alternates: { canonical: 'https://labs.techadyant.com/reports/' },
  description:
    "Free & paid research on India's industrial transformation: semiconductors, AI infrastructure, critical minerals, defence drones, and enterprise software sovereignty. Each report maps dependencies, chokepoints and beneficiaries.",
  openGraph: {
    title: "Strategic Intelligence Reports on India's Industrial Systems [2026]",
    description:
      "Free & paid research on India's industrial transformation: semiconductors, AI infrastructure, critical minerals, defence drones, and enterprise software sovereignty.",
    url: 'https://labs.techadyant.com/reports/',
    type: 'website',
    siteName: 'Techadyant Labs',
    images: [{ url: '/og/default.png', width: 1200, height: 630, alt: 'Techadyant Labs Strategic Reports' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Strategic Intelligence Reports on India's Industrial Systems [2026]",
    description:
      "Free & paid research on India's industrial transformation: semiconductors, AI infrastructure, critical minerals, defence drones, and enterprise software sovereignty.",
    images: ['/og/default.png'],
  },
};

const WHY = [
  {
    h: 'See it early',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="14" r="4" /><line x1="4" y1="20" x2="20" y2="20" /><line x1="12" y1="6" x2="12" y2="3.2" /><line x1="18.4" y1="9.6" x2="20.2" y2="7.8" /><line x1="5.6" y1="9.6" x2="3.8" y2="7.8" /></svg>
    ),
  },
  {
    h: 'Map the dependencies',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><circle cx="5" cy="6.5" r="2" /><circle cx="19" cy="7.5" r="2" /><circle cx="12" cy="18" r="2" /><line x1="6.7" y1="7.4" x2="10.4" y2="16.3" /><line x1="17.3" y1="8.4" x2="13.6" y2="16.3" /><line x1="7" y1="6.7" x2="17" y2="7.3" /></svg>
    ),
  },
  {
    h: 'Price the risk',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><path d="M4 16.5 A8 8 0 0 1 20 16.5" /><line x1="12" y1="16.5" x2="16" y2="11" /><circle cx="12" cy="16.5" r="1.1" /></svg>
    ),
  },
  {
    h: 'Decide with evidence',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="3" width="14" height="18" rx="1.5" /><line x1="8.5" y1="8" x2="15.5" y2="8" /><line x1="8.5" y1="11" x2="15.5" y2="11" /><path d="M8.5 15.5 l2.3 2.3 l4.7 -4.7" /></svg>
    ),
  },
  {
    h: 'Track sovereignty',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><path d="M12 3 l7 3 v5 c0 5 -3 8 -7 10 c-4 -2 -7 -5 -7 -10 v-5 Z" /><path d="M9 12 l2 2 l4 -4" /></svg>
    ),
  },
];

export default async function ReportsIndex() {
  let reports: any[] = staticReports;
  try {
    const cms = await getReportsMeta();
    if (cms.length) {
      const cmsSlugs = new Set(cms.map((r) => r.slug));
      reports = [...cms, ...staticReports.filter((r) => !cmsSlugs.has(r.slug))];
    }
  } catch {}

  const published = reports.filter((r) => r.status === 'published');
  // Browser also receives forthcoming rows for the Forthcoming tab (status 'draft' stays hidden).
  const listed = reports.filter((r) => r.status === 'published' || r.status === 'forthcoming');

  return (
    <>
      <header className="ed-page-head cx-head reports-head">
        <ConstellationHero lens="reports" />
        <div className="wrap inner">
          <div className="ed-breadcrumb">
            <Link href="/">Home</Link><span className="sep">/</span><span>Reports</span>
          </div>
          <h1>Long-form strategic research</h1>
          <p className="lede">
            Decision-grade research for the people shaping India’s strategic industries —
            policymakers, defence and manufacturing leaders, investors and technology
            executives. Each report takes a single strategic question and works it through
            the dependencies, constraints and beneficiaries that determine the real outcome.
          </p>
        </div>
      </header>

      <section className="wrap">
        <div className="why-reports">
          <div className="why-head">
            <span className="ed-kicker">Why these reports matter</span>
            <p className="why-lede">
              Most analysis tells you what is happening. These reports tell you what it
              means for a decision you have to make — <b>what to build, fund, source,
              localise or guard against.</b>
            </p>
          </div>

          <div className="why-stats">
            <div className="why-stat"><span className="n">{published.length}</span><span className="l">Reports<br />published</span></div>
            <div className="why-stat"><span className="n">8</span><span className="l">Strategic<br />themes</span></div>
            <div className="why-stat"><span className="n">100%</span><span className="l">Primary-sourced<br />claims</span></div>
            <div className="why-stat"><span className="n">India</span><span className="l">Industrial &amp; defence<br />focus</span></div>
          </div>

          <div className="cap-grid">
            {WHY.map((w, i) => (
              <div key={w.h} className="cap">
                <div className="cap-top">
                  <span className="cap-ico">{w.icon}</span>
                  <h3>{w.h}</h3>
                  <span className="cap-idx">{String(i + 1).padStart(2, '0')}</span>
                </div>
              </div>
            ))}
            <div className="cap trust">
              <div className="cap-top">
                <span className="cap-ico">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><path d="M12 2.5 l7.5 3.2 v5.3 c0 5.3 -3.2 8.6 -7.5 10.5 c-4.3 -1.9 -7.5 -5.2 -7.5 -10.5 v-5.3 Z" /><path d="M8.6 12 l2.3 2.3 l4.5 -4.6" /></svg>
                </span>
                <h3>Evidence you can audit</h3>
              </div>
              <span className="trust-tag"><span className="dot" />Primary-sourced · Confidence-labelled</span>
            </div>
          </div>

          <div className="why-cta">
            <a href="#browse" className="cta-primary">Browse all {published.length} reports →</a>
            <Link href="/reports/series/technology-sovereignty/" className="cta-ghost">Technology Sovereignty Series →</Link>
            <Link href="/licensing/" className="cta-aside">Team &amp; institutional licensing →</Link>
          </div>
        </div>

        <div id="browse">
          <ReportsBrowser initialData={listed} />
        </div>

        <div style={{ margin: '64px auto 8px', maxWidth: 620 }}>
          <div className="ed-kicker" style={{ marginBottom: 12 }}>Didn&rsquo;t find what you were looking for?</div>
          <p style={{ color: 'var(--text-dim)', fontSize: 15, lineHeight: 1.65, margin: '0 0 20px' }}>
            Tell us the report or sector you need. We publish based on what our readers are actually trying to
            decide — every request goes into our research pipeline.
          </p>
          <FeedbackForm source="reports-index" />
        </div>
      </section>
    </>
  );
}
