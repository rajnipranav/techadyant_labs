import type { Metadata } from 'next';
import Link from 'next/link';
import { issues } from './data';
import DistillHero from './DistillHero';
import { distillData } from './distill-data';
import { Newsletter } from '../components/Newsletter';
import { watchUrl } from '../lib/introVideo';

export const metadata: Metadata = {
  title: 'Sanket: Monthly India Strategic Brief | Techadyant Labs',
  alternates: { canonical: 'https://labs.techadyant.com/newsletter/' },
  description:
    'Sanket is Techadyant Labs’ monthly strategic-intelligence brief on India’s industrial systems — distilled from a live signal engine into the few signals that move the board.',
};

export default async function NewsletterPage() {
  const distill = await distillData();
  // By publish date, not issue number: "Yearbook 2026" would outrank every later issue.
  const archive = [...issues].sort((a, b) => b.published.localeCompare(a.published));
  const latest = archive.find((i) => i.status === 'live') ?? archive[0];
  return (
    <>
      <header className="ed-page-head dh-head">
        <div className="wrap inner dh-grid">
          <div>
          <div className="ed-breadcrumb">
            <Link href="/">Home</Link><span className="sep">/</span><span>Sanket</span>
          </div>
          <h1>Sanket</h1>
          <p className="lede">
            Monthly strategic intelligence on India’s industrial systems — semiconductors, AI
            infrastructure, critical minerals and defence. Distilled from a live signal engine
            into the few signals that move the board. Independent, infrequent, free of sponsored coverage.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 22 }}>
            <Link href="#subscribe" className="btn-ed btn-ed-primary">Subscribe <span className="arr">→</span></Link>
            <Link href={`/newsletter/${latest.slug}/`} className="btn-ed btn-ed-ghost">Read the latest issue <span className="arr">→</span></Link>
            <a href={watchUrl()} target="_blank" rel="noopener noreferrer" className="btn-ed btn-ed-ghost">Watch the 3-min intro <span className="arr">▶</span></a>
          </div>
          </div>
          {distill && <DistillHero {...distill} />}
        </div>
      </header>

      {/* Featured issue */}
      <section className="wrap">
        <div className="section-head-ed">
          <div><div className="ed-kicker">Latest issue</div><h2>{latest.no} · {latest.month}</h2></div>
        </div>
        <style>{`
          .nl-card{ display:grid; grid-template-columns: 1fr 1.05fr; align-items:stretch;
            background:var(--surface); border:1px solid var(--border); border-radius:18px; overflow:hidden;
            box-shadow:0 18px 50px rgba(0,0,0,.30); transition:transform .25s ease, box-shadow .25s ease, border-color .25s ease; }
          .nl-card:hover{ transform:translateY(-3px); box-shadow:0 26px 70px rgba(0,0,0,.42); border-color:var(--border-strong); }
          .nl-card-cover{ position:relative; display:block; overflow:hidden; min-height:360px; background:#0B0F1A; }
          .nl-card-cover img{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:top center; display:block; transition:transform .4s ease; }
          .nl-card:hover .nl-card-cover img{ transform:scale(1.03); }
          .nl-card-cover::after{ content:''; position:absolute; inset:0; background:linear-gradient(90deg, transparent 72%, var(--surface) 100%); pointer-events:none; }
          .nl-card-badge{ position:absolute; top:16px; left:16px; z-index:2; font-family:var(--font-jetbrains, monospace); font-size:12px;
            letter-spacing:.12em; color:#0B0F1A; background:var(--accent-warm, #F5B544); padding:5px 11px; border-radius:6px; font-weight:700; }
          .nl-card-body{ padding:36px 38px; display:flex; flex-direction:column; justify-content:center; }
          @media (max-width:760px){ .nl-card{ grid-template-columns:1fr; } .nl-card-cover{ min-height:240px; }
            .nl-card-cover::after{ background:linear-gradient(0deg, var(--surface) 2%, transparent 32%); } .nl-card-body{ padding:26px 24px; } }
        `}</style>
        <div className="nl-card">
          <Link href={`/newsletter/${latest.slug}/`} className="nl-card-cover" aria-label={`Read Sanket — ${latest.month}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={latest.card ?? latest.cover} alt={`Sanket — ${latest.month}: ${latest.title}`} />
            <span className="nl-card-badge">◆ {latest.no}</span>
          </Link>
          <div className="nl-card-body">
            <div className="r-tag" style={{ marginBottom: 14 }}>◆ {latest.no} · {latest.month} · {latest.readingTime}</div>
            <h3 className="serif" style={{ fontSize: 'clamp(22px,2.6vw,30px)', margin: '0 0 14px', lineHeight: 1.25 }}>{latest.title}</h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.65, fontSize: 16, marginBottom: 24 }}>{latest.standfirst}</p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link href={`/newsletter/${latest.slug}/`} className="btn-ed btn-ed-primary">Read online <span className="arr">→</span></Link>
              {latest.pdfReady
                ? <a href={latest.pdf} className="btn-ed btn-ed-ghost" download>Download PDF <span className="arr">↓</span></a>
                : <span className="btn-ed btn-ed-ghost" style={{ opacity: 0.6, cursor: 'default' }}>PDF · {latest.date}</span>}
            </div>
          </div>
        </div>
      </section>

      {/* Archive: the same cards as the reports page, newest first by publish date. */}
      <section className="wrap">
        <div className="section-head-ed">
          <div><div className="ed-kicker">Archive</div><h2>All issues</h2></div>
        </div>
        <div className="report-cards">
          {archive.map((i) => (
            <Link key={i.slug} href={`/newsletter/${i.slug}/`} className={`report-card${i.status === 'live' ? '' : ' is-forthcoming'}`}>
              <div className="rc-cover-top">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="report-cover-img rc-embedded" src={i.card ?? i.cover} alt={`Sanket ${i.month} — ${i.title} cover`} loading="lazy" decoding="async" />
                <span className="report-card-badge badge-price" style={{ background: 'var(--surface)' }}>Sanket</span>
              </div>
              <div className="report-card-body">
                <span className="report-card-domain">{i.no} · {i.date}</span>
                <h3>{i.title}</h3>
                <p className="rc-card-summary">{i.standfirst}</p>
                <div className="report-card-foot">
                  <span className="briefing-read">{i.readingTime}</span>
                  <span className="report-card-cta">{i.status === 'live' ? 'Read issue →' : 'View details →'}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works / cross-links */}
      <section className="wrap">
        <div className="platform-band">
          <p className="pb-statement">
            Sanket is the editorial layer on top of our live signal engine — the few
            items that name a forming ecosystem, not the daily noise.
          </p>
          <div className="pb-body">
            <p style={{ color: 'var(--text-muted)', fontSize: 14.5, lineHeight: 1.65 }}>
              It pairs with our long-form work. Start with a flagship report —{' '}
              <Link href="/reports/">Reports</Link> — track structural change as it surfaces in{' '}
              <Link href="/signals/">Signals</Link>, or commission bespoke research and DPRs via{' '}
              <Link href="/services/">Services</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="wrap-narrow">
        <Newsletter source="sanket" />
      </section>
    </>
  );
}
