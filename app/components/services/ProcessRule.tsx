const PROCESS = [
  { n: '01', k: 'Scope', v: 'A short call to define the question, the decision it serves, and what “done” looks like. We tell you plainly if we’re the right fit.' },
  { n: '02', k: 'Proposal', v: 'A written brief: methodology, sources, deliverable, timeline and a fixed fee. No open-ended retainers unless you want one.' },
  { n: '03', k: 'Research', v: 'Primary-source-first analysis. You get a mid-point check-in so the direction is right before the writing hardens.' },
  { n: '04', k: 'Delivery', v: 'A decision-grade document — and a walkthrough. Revisions within the agreed scope are included.' },
];

export function ProcessRule() {
  return (
    <section className="sv-sec" aria-labelledby="process-h">
      <div className="wrap">
        <div className="sv-head">
          <div className="ed-kicker">How it works</div>
          <h2 id="process-h">From question to decision-grade document</h2>
        </div>
        <ol className="sv-steps">
          {PROCESS.map((s) => (
            <li key={s.n}>
              <div className="sv-n" aria-hidden="true">{s.n}</div>
              <h3>{s.k}</h3>
              <p>{s.v}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
