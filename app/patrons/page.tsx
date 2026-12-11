import type { Metadata } from 'next';
import Link from 'next/link';
import { ConstellationHero } from '../components/ConstellationHero';

export const metadata: Metadata = {
  title: 'Patrons — Support Independent Research | Techadyant Labs',
  description:
    'Techadyant Labs keeps its Atlas, corridors, dependency index and signals free to read. Patronage from readers and institutions keeps that work independent and unsponsored.',
  alternates: { canonical: 'https://labs.techadyant.com/patrons/' },
  openGraph: {
    title: 'Patrons — Support Independent Research | Techadyant Labs',
    description:
      'Keep India-first industrial intelligence free and independent. Become a reader-patron, an institutional patron, or a founding benefactor.',
    url: 'https://labs.techadyant.com/patrons/',
    type: 'website',
    siteName: 'Techadyant Labs',
  },
};

const GOLD = '#C9A84C';

const TIERS = [
  {
    k: 'Reader-patron',
    who: 'For individuals who read the free work',
    accent: '#818CF8',
    body: 'A standing contribution — monthly or yearly — from readers who want the Atlas, corridors and signals to stay open and unsponsored. Your name on the Patrons wall, if you wish it.',
    perk: 'Patrons wall · first access to new editions',
    cta: 'Back the work',
  },
  {
    k: 'Institutional patron',
    who: 'For firms, funds and teams who rely on it',
    accent: '#C9A84C',
    body: 'For organisations that use the research in their own work. A named institutional listing, a standing briefing line to the desk, and early sight of major editions before they publish.',
    perk: 'Named listing · desk briefings · early access',
    cta: 'Become an institutional patron',
    featured: true,
  },
  {
    k: 'Founding benefactor',
    who: 'For those endowing the work itself',
    accent: '#4FA88B',
    body: 'A larger, named commitment that underwrites a body of work — a corridor, an ecosystem, an edition of the dependency index — with acknowledgement on the work it makes possible.',
    perk: 'Named endowment · acknowledgement on the work',
    cta: 'Endow a body of work',
  },
];

export default function PatronsPage() {
  return (
    <>
      <header className="ed-page-head cx-head">
        <ConstellationHero lens="home" />
        <div className="wrap inner">
          <div className="ed-breadcrumb">
            <Link href="/">Home</Link><span className="sep">/</span><span>Patrons</span>
          </div>
          <div className="ed-kicker" style={{ color: GOLD }}>Support · Independent research</div>
          <h1>Keep the research free, and independent</h1>
          <p className="lede">
            The Atlas, the corridor dossiers, the dependency index and the signals are free to read — and we
            intend to keep the maximum amount of this work open, with no paywall on the public record. That
            openness is funded by the readers and institutions who want independent, India-first industrial
            intelligence to exist and to stay unsponsored.
          </p>
          <p className="cmp-fresh">
            Patronage buys nothing inside the research. We carry no sponsored coverage, and no patron — reader or
            institution — influences what we cover or what we conclude. See our <Link href="/methodology/#independence">independence policy</Link>.
          </p>
        </div>
      </header>

      <section className="wrap">
        <div className="section-head-ed">
          <div>
            <div className="ed-kicker" style={{ color: GOLD }}>Three ways to back the work</div>
            <h2>Patronage, not a paywall</h2>
          </div>
          <p className="section-note">Choose the level that fits. Every rupee keeps a public-interest record open.</p>
        </div>

        <style>{`
          .pat-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px}
          .pat-card{display:flex;flex-direction:column;gap:10px;padding:22px 22px 20px;border:1px solid var(--border,rgba(255,255,255,.1));border-top:2px solid var(--accent,var(--brass,#C9A84C));border-radius:12px;background:var(--bg-2,rgba(255,255,255,.02));transition:border-color .15s,transform .15s}
          .pat-card:hover{border-color:var(--accent,var(--brass,#C9A84C));transform:translateY(-2px)}
          .pat-card.feat{background:color-mix(in srgb, var(--accent,#C9A84C) 7%, var(--bg-2,#111122))}
          .pat-k{font-family:var(--font-serif,Georgia,serif);font-size:20px;font-weight:600;color:var(--text,#e9e7e0);line-height:1.2}
          .pat-who{font-size:11.5px;letter-spacing:.04em;text-transform:uppercase;color:var(--accent,var(--brass,#C9A84C));font-family:var(--font-jetbrains,monospace)}
          .pat-body{font-size:13.5px;line-height:1.6;color:var(--text-muted,#9aa3b2);margin:0;flex:1}
          .pat-perk{font-size:12px;color:var(--text-dim,#7b8494);border-top:1px solid var(--border,rgba(255,255,255,.08));padding-top:12px;margin-top:2px}
          .pat-go{font-size:12.5px;font-weight:600;color:var(--accent,var(--brass,#C9A84C));margin-top:4px}
        `}</style>

        <div className="pat-grid">
          {TIERS.map((t) => (
            <Link
              key={t.k}
              href="/engage/"
              className={`pat-card${t.featured ? ' feat' : ''}`}
              style={{ ['--accent' as string]: t.accent, textDecoration: 'none' }}
            >
              <span className="pat-who">{t.who}</span>
              <span className="pat-k">{t.k}</span>
              <p className="pat-body">{t.body}</p>
              <span className="pat-perk">{t.perk}</span>
              <span className="pat-go">{t.cta} <span className="arr">→</span></span>
            </Link>
          ))}
        </div>

        <p className="cmp-fresh" style={{ marginTop: 20 }}>
          Prefer to support without a tier? Write to <a href="mailto:labs@techadyant.com">labs@techadyant.com</a> and
          we&apos;ll find the right way. Institutions can also license the Atlas and datasets through{' '}
          <Link href="/licensing/">institutional licensing</Link>, or commission original work via{' '}
          <Link href="/services/">the lab, commissioned</Link>.
        </p>
      </section>

      <section className="wrap" style={{ background: 'var(--bg-2)' }}>
        <div className="platform-band">
          <p className="pb-statement">
            Independent research is cheap to read and expensive to produce. Patronage is how a free public record
            stays free — and stays honest.
          </p>
          <div className="pb-body">
            <p>
              Most of what Techadyant Labs publishes will remain open: the maps, the scored dependency layers, the
              corridor dossiers and the signal engine. A free public record is more useful, more cited and more
              trusted than one behind a wall — and it is the clearest proof of the work we do under commission.
            </p>
            <p>
              Patronage underwrites that openness without compromising it. Patrons are acknowledged, never
              embedded: no patron sees a conclusion before it is reached, shapes a score, or buys a mention inside
              the analysis. The research answers to its readers and to the evidence — nothing else.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
