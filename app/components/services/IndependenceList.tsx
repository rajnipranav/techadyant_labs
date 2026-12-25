import Link from 'next/link';

const PROMISES = [
  'We take no equity in the projects we assess.',
  'We disclose any prior work that could bear on objectivity.',
  'Our parent relationship with Techadyant is disclosed, not hidden.',
  'The deliverable is yours; the judgement is ours.',
  'Where the evidence is thin, we say so.',
];

export function IndependenceList() {
  return (
    <section className="sv-sec" aria-labelledby="indep-h">
      <div className="wrap sv-indep">
        <div className="sv-head">
          <div className="ed-kicker">Independence</div>
          <h2 id="indep-h">What we promise on every commission</h2>
          <p className="sv-intro">
            We hold commissioned work to the same standard as our published research: independent,
            evidence-led, and free of undisclosed interest.
          </p>
          <p className="sv-note"><Link href="/methodology/#independence">Read the independence clause →</Link></p>
        </div>
        <ul>
          {PROMISES.map((p) => <li key={p}>{p}</li>)}
        </ul>
      </div>
    </section>
  );
}
