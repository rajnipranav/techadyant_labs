import type { CSSProperties } from 'react';

/* palette */
const TEAL = '#2BC5B4';
const BRASS = '#C9A84C';
const CRIMSON = '#FB7185';
const GREEN = '#34D399';

const kicker: CSSProperties = {
  fontFamily: 'var(--font-jetbrains, monospace)', fontSize: 12, letterSpacing: '.18em',
  textTransform: 'uppercase', color: TEAL, marginBottom: 10,
};
const fig: CSSProperties = {
  width: '100%', borderRadius: 14, border: '1px solid var(--border)', display: 'block',
  margin: '6px 0 8px', background: '#ffffff',
};
const cap: CSSProperties = {
  fontFamily: 'var(--font-jetbrains, monospace)', fontSize: 12, color: 'var(--text-muted)',
  margin: '0 0 34px', textAlign: 'center',
};
const h2: CSSProperties = { fontSize: 'clamp(22px,2.6vw,30px)', margin: '0 0 16px', lineHeight: 1.2 };
const p: CSSProperties = { marginBottom: 18, lineHeight: 1.75 };

function Kicker({ children }: { children: React.ReactNode }) {
  return <div style={kicker}>{children}</div>;
}
function Figure({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return (
    <figure style={{ margin: '0 0 8px' }}>
      <img src={src} alt={alt} style={fig} />
      {caption && <figcaption style={cap}>{caption}</figcaption>}
    </figure>
  );
}
function Callout({ label, tone, children }: { label: string; tone: string; children: React.ReactNode }) {
  return (
    <div style={{
      borderLeft: `3px solid ${tone}`, background: 'var(--surface)', borderRadius: '0 12px 12px 0',
      padding: '20px 24px', margin: '0 0 34px',
    }}>
      <div style={{ ...kicker, color: tone, marginBottom: 12 }}>{label}</div>
      {children}
    </div>
  );
}
function Finding({ n, title, tone, children }: { n: string; title: string; tone: string; children: React.ReactNode }) {
  return (
    <div style={{ padding: '16px 0', borderTop: '1px solid var(--border)' }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'baseline', marginBottom: 6 }}>
        <span style={{ fontFamily: 'var(--font-jetbrains, monospace)', fontSize: 20, fontWeight: 700, color: tone }}>{n}</span>
        <strong style={{ fontSize: 17 }}>{title}</strong>
      </div>
      <div style={{ color: 'var(--text-muted)', fontSize: 15, lineHeight: 1.65 }}>{children}</div>
    </div>
  );
}
function Event({ date, what, tag }: { date: string; what: string; tag: string }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '92px 1fr', gap: 14, padding: '11px 0', borderTop: '1px solid var(--border)' }}>
      <div style={{ fontFamily: 'var(--font-jetbrains, monospace)', fontSize: 12, color: BRASS, paddingTop: 2 }}>{date}</div>
      <div style={{ fontSize: 14.5, lineHeight: 1.6 }}>{what} <span style={{ fontFamily: 'var(--font-jetbrains, monospace)', fontSize: 11, color: 'var(--text-muted)' }}>· {tag}</span></div>
    </div>
  );
}

export function IssueContent() {
  return (
    <div className="report-body" style={{ padding: 0 }}>
      {/* NUMBERS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 14, margin: '0 0 34px' }}>
        {[
          ['159 pp', 'Seven chapters, cross-cutting essays and reference annexes'],
          ['33 → 36', 'Sanket Index, June to November 2026 (editorial reading)'],
          ['2026', 'The first dated baseline. No year-on-year change is claimed'],
          ['Free', 'Read, download and share. Cut-off 17 December 2026'],
        ].map(([n, c]) => (
          <div key={n} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderTop: `3px solid ${BRASS}`, borderRadius: 10, padding: '16px 18px' }}>
            <div style={{ fontFamily: 'var(--font-jetbrains, monospace)', fontSize: 26, fontWeight: 700 }}>{n}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: 13.5, lineHeight: 1.5, marginTop: 6 }}>{c}</div>
          </div>
        ))}
      </div>

      {/* QUESTION */}
      <Kicker>The Question of the Year</Kicker>
      <h2 id="question" style={h2}>How Much of the Investment Became Capability?</h2>
      <p style={p}>India spent 2026 adding industrial scale across strategic systems: record defence output, the first commercial semiconductor packaging, a large data-centre build-out, new mineral and magnet schemes and a fast-growing storage pipeline. The first Sanket Yearbook asks a narrower question than whether India is investing. It asks how far investment, procurement and research have converted into repeatable capability under Indian control: qualified suppliers, accepted output, and the ability to maintain and modify what is built.</p>

      <Callout label="The Short Answer" tone={BRASS}>
        <p style={{ margin: 0, lineHeight: 1.7 }}>Further at the ends of each value chain than in the middle. India is credible at the resource end (ore, feedstock, research) and at the demand and integration end (orders, platforms, assembly lines). <strong>The conversion layer between them &mdash; separation and refining, magnet and cell manufacturing, process tools, high-end components and the test labs that qualify suppliers &mdash; moved least in 2026.</strong> Most of the year&rsquo;s policy money reached that middle layer late in the year, as schemes and selections rather than running plants.</p>
      </Callout>

      {/* FINDINGS */}
      <Kicker>Five Findings</Kicker>
      <h2 id="findings" style={h2}>What the Record Shows</h2>
      <div style={{ margin: '0 0 34px' }}>
        <Finding n="01" title="Defence has scale; its depth is uneven." tone={BRASS}>Production reached about ₹1.78 lakh crore and exports ₹38,424 crore in FY 2025&ndash;26. The first India-assembled C295 was rolled out in May and flew in June; its IAF delivery slipped to an expected 31 December. Propulsion, high-end sensors, seekers and specialised materials remain the binding dependencies.</Finding>
        <Finding n="02" title="Semiconductors crossed a milestone in packaging, not fabrication." tone={GREEN}>Commercial production is reported at Micron, Kaynes and CG Semi. The Dholera fab reported binding customer offtakes before its first wafer; equipment, specialty materials and process chemicals remain largely imported.</Finding>
        <Finding n="03" title="Critical minerals have the resource and the schemes, not yet the midstream." tone={CRIMSON}>Four companies were selected under the ₹7,280 crore magnet scheme in November and the Cabinet approved ₹2,814 crore for lithium and nickel processing. The first commercial sintered NdFeB plant, 500 tonnes a year, opened at Bollaram, Hyderabad, on 14 December. Separation, metal-making and magnet output at scale are still ahead.</Finding>
        <Finding n="04" title="AI infrastructure is built in India on imported silicon." tone={TEAL}>Data-centre capacity and local cooling manufacture grew. Accelerators, high-end servers and much of the control software remain external, and public compute is procured as a service rather than owned.</Finding>
        <Finding n="05" title="Corridors convert commitments slowly and unevenly." tone={BRASS}>Reported grounding in the two defence corridors ranges from about ₹4,409 crore of ₹42,057 crore committed in Uttar Pradesh to about ₹6,446 crore of ₹32,699 crore in Tamil Nadu. A grounding ratio is a stock comparison, not a measure of execution quality.</Finding>
      </div>

      {/* BOARD */}
      <Kicker>The Board, June to November</Kicker>
      <h2 id="board" style={h2}>Six Readings, One Baseline</h2>
      <Figure src="/newsletter/yearbook-board-history.png" alt="Published Sanket Board history, June to November 2026: Enterprise Software 40 throughout; Defence 38 to 41; Semiconductors 34 to 40; AI Infrastructure 30 to 33; Critical Minerals 22 to 26. Index 33, 34, 35, 35, 36, 36"
        caption="Published Sanket Board history, June to November 2026 - Index 33, 34, 35, 35, 36, 36. Analyst readings, not measured output." />
      <p style={p}>The Yearbook keeps three measures apart and never converts one into another: the monthly Sanket Board (0&ndash;100, an editorial reading), the 0&ndash;5 layer assessments (the 2026 baseline) and corridor readiness. Because no verified 2025 baseline exists, <strong>this edition reports no year-on-year change in capability</strong>. Where a chapter shows a direction of travel, it is labelled as an analyst assessment of movement during 2026. The first measured comparison comes with the 2027 edition.</p>

      {/* RECORD UPDATED */}
      <Kicker>October to December</Kicker>
      <h2 id="record-updated" style={h2}>The Record, Updated to the Cut-off</h2>
      <p style={p}>The chapters were researched to 8 October. A dedicated chapter records every event from 9 October to 17 December that bears on them, with a date and a source. A selection:</p>
      <div style={{ margin: '0 0 34px' }}>
        <Event date="4 Nov" what="Cabinet approves ₹2,814 crore for lithium and nickel processing and ₹14,500 crore of storage viability-gap funding with a 40% domestic-content rule." tag="Cabinet" />
        <Event date="25 Nov" what="Four companies selected under the rare-earth permanent-magnet scheme, 4,800 tonnes a year against a 6,000-tonne target." tag="MHI" />
        <Event date="14 Dec" what="Midwest Energy opens India's first commercial sintered NdFeB magnet plant at Bollaram, Hyderabad, at 500 tonnes a year." tag="Business Standard" />
        <Event date="15 Dec" what="India-US interim trade agreement reported as substantially concluded; it takes effect after signing." tag="PIB" />
        <Event date="22 Dec" what="C-DAC's 10,000-GPU empanelment bids close, so no result falls inside this volume." tag="C-DAC" />
        <Event date="31 Dec" what="Expected IAF delivery of the first Vadodara-built C295, after slipping from September. Acceptance not confirmed at the cut-off." tag="Indian Masterminds" />
      </div>

      {/* WATCH */}
      <Callout label="What We Will Track in 2027" tone={TEAL}>
        <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.7 }}>
          <li>Commissioning and first accepted output at the selected magnet plants.</li>
          <li>Award and construction of the 10 GWh grid-scale cell tranche.</li>
          <li>Beneficiary selection under the lithium and nickel processing scheme.</li>
          <li>Accepted deliveries in aerospace programmes, beginning with the C295.</li>
          <li>Plant-level output and customer qualification at the packaging units.</li>
          <li>The first private bookings on Ministry of Defence test ranges.</li>
          <li>Node-level realised investment in the corridors.</li>
        </ul>
      </Callout>

      {/* EVIDENCE */}
      <Kicker>How to Read the Evidence</Kicker>
      <p style={p}>Cited claims carry a short source code that leads to the source register (Annex E), where every source is graded. Text without a citation is Techadyant&rsquo;s own analysis, and calculated figures are marked as such. Open evidence questions are listed in Annex F. Corrections go to <a href="/corrections/">labs.techadyant.com/corrections</a>.</p>
    </div>
  );
}
