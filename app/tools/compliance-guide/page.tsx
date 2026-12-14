import { RULES } from '../lib/engine';
import { Disclaimer, SourceList, ToolHead } from '../lib/ui';

export const metadata = { title: 'Company Compliance Guide (draft)' };

export default function Guide() {
  const all = Array.from(new Map(RULES.flatMap((r) => r.sources).map((s) => [s.url, s])).values());
  return (<>
    <ToolHead title="Company Compliance Guide" lede="The recurring statutory obligations of an Indian private limited company with a 31 March year end: what, when, and on what legal basis." />
    <Disclaimer />
    {RULES.map((r) => (
      <div className="tl-card" key={r.code} id={r.code.toLowerCase().replace(/[^a-z0-9]+/g, '-')}>
        <h2>{r.code} · {r.title}</h2>
        <table className="tl-table"><tbody>
          <tr><td style={{ width: 130 }}><b>When</b></td><td>{r.timing}</td></tr>
          <tr><td><b>Who</b></td><td>{r.applies}</td></tr>
          <tr><td><b>Legal basis</b></td><td>{r.basis}</td></tr>
          <tr><td><b>Evidence</b></td><td>{r.status === 'cross-checked' ? 'Cross-checked against several sources' : 'Single source: treat as unconfirmed'}; primary text not yet checked</td></tr>
          {r.notes ? <tr><td><b>Note</b></td><td>{r.notes}</td></tr> : null}
        </tbody></table>
      </div>
    ))}
    <div className="tl-card"><h2>Also check (event-based, no dates given here)</h2>
      <p className="tl-muted" style={{ margin: 0 }}>Commentary also lists MGT-8 certification where applicable, CSR-2 where section 135 applies, DIR-12 for director changes, and PAS-3 / SH-7 / charge filings when those events occur. Dates and thresholds for these are not included until verified.</p></div>
    <SourceList sources={all} />
  </>);
}
