import Link from 'next/link';

// Commission / licensing cross-sell block. Dropped at the foot of research
// surfaces (report, corridor and Atlas pages) so an institutional reader is
// offered the engagement path while they're already in the relevant material.
// Links: /services (bespoke research + DPRs) and /engage (briefings + data licensing).
export function WorkWithLab({ line }: { line?: string }) {
  return (
    <section className="wrap">
      <div className="report-cta" style={{ padding: 0 }}>
        <div className="report-cta-inner">
          <div>
            <h3>Work with the lab</h3>
            <p>{line ?? 'Commission bespoke research or an investment-grade DPR, or license the Atlas, corridor datasets and report content.'}</p>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Link href="/services/" className="btn-ed btn-ed-primary">Commission research <span className="arr">→</span></Link>
            <Link href="/engage/" className="btn-ed btn-ed-ghost">Licensing &amp; briefings <span className="arr">→</span></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
