// ── Unmanned Systems pillar artifacts ────────────────────────────────────────
// Data-driven header + signature visuals for the UAS Atlas, rendered from the
// baked _drones.json sovereignty table (50 components scored for India vs China
// capability, importance and a 0-100 risk). Server components, theme-aware via
// CSS custom properties. Nothing here invents a number — every value is read
// from the sovereignty records.

export type SovRow = {
  rank: number; component: string; layer: string;
  india: number; china: number; importance: string; risk: number;
};

const TEXT = 'var(--text, #E8E8F0)';
const MUTED = 'var(--text-muted, #9898A8)';
const DIM = 'var(--text-dim, #6F6F85)';
const SURFACE2 = 'var(--surface-2, #1C1C34)';
const BORDER = 'var(--border, rgba(255,255,255,0.1))';
const FONT = "var(--font-inter, 'Inter'), system-ui, Arial, sans-serif";
const MONO = "var(--font-jetbrains, 'JetBrains Mono'), ui-monospace, monospace";

const IMP_META: { key: string; label: string; color: string }[] = [
  { key: 'Critical', label: 'Critical', color: '#E24B4A' },
  { key: 'High', label: 'High', color: '#F5B544' },
  { key: 'Medium', label: 'Medium', color: '#6CB0FF' },
  { key: 'Low', label: 'Low', color: '#34D399' },
];

/** Component-sovereignty posture: segmented strip of the import-dependency mix by importance. */
export function SovereigntyPostureBar({ sovereignty, caption }: { sovereignty: SovRow[]; caption?: string }) {
  const counts = IMP_META.map((m) => ({ ...m, n: sovereignty.filter((s) => s.importance === m.key).length }));
  const total = counts.reduce((a, c) => a + c.n, 0) || 1;
  const shown = counts.filter((c) => c.n > 0);
  if (!shown.length) return null;
  return (
    <figure style={{ margin: 0, maxWidth: 560 }}>
      <div role="img" aria-label={`Component sovereignty: ${shown.map((s) => `${s.n} ${s.label.toLowerCase()}`).join(', ')}`}
        style={{ display: 'flex', height: 34, borderRadius: 8, overflow: 'hidden', border: `1px solid ${BORDER}` }}>
        {shown.map((s) => (
          <span key={s.key} title={`${s.label}: ${s.n}`}
            style={{ flexGrow: s.n, background: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: MONO, fontSize: 11, fontWeight: 700, color: '#0B0B14', minWidth: 0 }}>
            {Math.round((s.n / total) * 100) >= 10 ? s.n : ''}
          </span>
        ))}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 16px', marginTop: 9, fontFamily: MONO, fontSize: 11, color: MUTED }}>
        {counts.map((s) => (
          <span key={s.key} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, opacity: s.n ? 1 : 0.4 }}>
            <i style={{ width: 10, height: 10, borderRadius: 3, background: s.color, display: 'inline-block' }} /> {s.label} · {s.n}
          </span>
        ))}
      </div>
      {caption && <figcaption style={{ margin: '10px 0 0', fontSize: 12, color: DIM, lineHeight: 1.5 }}>{caption}</figcaption>}
    </figure>
  );
}

const concCss = `
.dconc{display:flex;flex-direction:column;gap:15px;max-width:760px}
.dconc-label{display:flex;justify-content:space-between;gap:12px;margin-bottom:5px;font-family:${FONT};font-size:13px;line-height:1.3}
.dconc-ctrl{color:${TEXT};font-weight:600}
.dconc-layer{color:${MUTED};text-align:right}
.dconc-track{position:relative;height:16px;background:${SURFACE2};border:1px solid ${BORDER};border-radius:999px;overflow:hidden}
.dconc-fill{position:absolute;left:0;top:0;bottom:0;background:#B23B3B;border-radius:999px}
.dconc-ind{position:absolute;left:0;top:0;bottom:0;background:#4FA88B;border-radius:999px;opacity:.9}
.dconc-val{position:absolute;right:9px;top:50%;transform:translateY(-50%);font-family:${MONO};font-size:11px;font-weight:700;color:${TEXT};z-index:2}
.dconc-cap{margin:14px 0 0;font-family:${FONT};font-size:12px;color:${DIM};line-height:1.5}
.dconc-key{display:flex;gap:16px;flex-wrap:wrap;margin:2px 0 0;font-family:${MONO};font-size:11px;color:${MUTED}}
.dconc-key span{display:inline-flex;align-items:center;gap:7px}
.dconc-key i{width:10px;height:10px;border-radius:3px}
`;

/** Ranked China-vs-India capability share for each chokepoint component — the "who
 *  controls each layer" signature. China share as the crimson bar; India's own
 *  capability as the green underlay. Both are real figures from the sovereignty table. */
export function ChinaControlChart({ sovereignty, limit = 10 }: { sovereignty: SovRow[]; limit?: number }) {
  const bars = [...sovereignty]
    .filter((s) => typeof s.china === 'number')
    .sort((a, b) => (b.risk ?? b.china) - (a.risk ?? a.china))
    .slice(0, limit);
  if (!bars.length) return null;
  return (
    <figure style={{ margin: '0 0 8px' }}>
      <style>{concCss}</style>
      <div className="dconc" role="img" aria-label="China versus India capability share for each chokepoint drone component">
        {bars.map((s, i) => (
          <div key={i}>
            <div className="dconc-label"><span className="dconc-ctrl">{s.component}</span><span className="dconc-layer">{s.layer}</span></div>
            <div className="dconc-track">
              <span className="dconc-fill" style={{ width: `${Math.min(s.china, 100)}%` }} />
              <span className="dconc-ind" style={{ width: `${Math.min(s.india, 100)}%` }} />
              <span className="dconc-val">China {s.china}% · India {s.india}%</span>
            </div>
          </div>
        ))}
      </div>
      <div className="dconc-key">
        <span><i style={{ background: '#B23B3B' }} /> China capability share</span>
        <span><i style={{ background: '#4FA88B' }} /> India capability share</span>
      </div>
      <figcaption className="dconc-cap">Capability share of each drone chokepoint component, ranked by sovereignty risk. The wider the crimson, the tighter the import dependence — India&apos;s own share is the green underlay.</figcaption>
    </figure>
  );
}
