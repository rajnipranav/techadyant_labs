const OFFERINGS = [
  {
    k: 'Bespoke research',
    tag: 'Custom analysis',
    body:
      'A focused study built around a single decision you need to make. We map the dependencies, constraints, beneficiaries and second-order effects the same way we do in our published reports — but aimed at your question, your market, your timeline.',
    points: ['Market & ecosystem mapping', 'Supply-chain & dependency analysis', 'Policy & scheme assessment', 'Competitive & beneficiary analysis'],
  },
  {
    k: 'Detailed Project Reports',
    tag: 'DPRs',
    body:
      'Investment- and approval-grade DPRs for technology, industrial and strategic projects. Structured for lenders, partners and government counterparts — technical scope, demand and capacity rationale, capex and phasing, risk and regulatory pathway, all sourced and defensible.',
    points: ['Technical & capacity scope', 'Capex, phasing & financial logic', 'Regulatory & approval pathway', 'Risk and sensitivity analysis'],
  },
];

export function OffersBand() {
  return (
    <section className="sv-sec" aria-labelledby="offers-h">
      <div className="wrap">
        <div className="sv-head">
          <div className="ed-kicker">What we do</div>
          <h2 id="offers-h">Two ways to work with us</h2>
        </div>
        <p className="sv-intro">
          Most decisions in industry and infrastructure are made on incomplete maps. The
          announcement is public, but the dependencies, the real beneficiaries and the
          second-order effects are not. We do the second half of that work — privately, for
          the organisations that have to act on it.
        </p>
        <div className="sv-offers">
          {OFFERINGS.map((o) => (
            <article key={o.k} className="sv-offer">
              <div className="sv-mono">{o.tag}</div>
              <h3>{o.k}</h3>
              <p>{o.body}</p>
              <div className="sv-mono sv-receive">You receive</div>
              <ul>
                {o.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
