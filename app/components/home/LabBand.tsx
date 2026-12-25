import Link from 'next/link';
import { SHOW_COMPLYOS } from '../../lib/flags';

const PRINCIPLES = [
  { k: 'Independent', v: 'Editorially independent of our parent, Techadyant. No sponsored coverage, no undisclosed interests.' },
  { k: 'Systems-level', v: 'We map dependencies, not just events.' },
  { k: 'India-first', v: 'Built around India’s industrial and strategic context.' },
  { k: 'Long-form', v: 'Depth over frequency; analysis over aggregation.' },
];

const SERVICES = [
  { href: '/services/', label: 'Bespoke research' },
  { href: '/services/', label: 'Detailed Project Reports' },
  { href: '/engage/', label: 'Briefings and licensing' },
  ...(SHOW_COMPLYOS ? [{ href: '/comply2/', label: 'ComplyOS India' }] : []),
];

/** Who we are and what can be commissioned, in one band. */
export function LabBand() {
  return (
    <section className="hm-sec home-band" aria-labelledby="lab-h">
      <div className="wrap">
        <div className="section-head-ed">
          <div>
            <div className="ed-kicker">The lab</div>
            <h2 id="lab-h">An independent research lab</h2>
          </div>
          <Link href="/about/" className="see-all">About the lab →</Link>
        </div>
        <div className="hm-lab">
          <div>
            <p className="hm-lab-statement">
              Techadyant Labs is an independent strategic intelligence platform focused on
              India’s industrial transformation, infrastructure systems and emerging
              strategic technologies.
            </p>
            <p className="hm-lab-note">
              The research unit of Techadyant. We carry no sponsored coverage and take no position in
              the companies and projects we analyse.
            </p>
          </div>
          <div>
            <dl className="hm-principles">
              {PRINCIPLES.map((p) => (
                <div key={p.k}>
                  <dt>{p.k}</dt>
                  <dd>{p.v}</dd>
                </div>
              ))}
            </dl>
            <h3 className="hm-meta">Commission the lab</h3>
            <ul className="hm-services">
              {SERVICES.map((s) => (
                <li key={s.label}><Link href={s.href}>{s.label} →</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
