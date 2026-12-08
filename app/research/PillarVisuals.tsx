import Link from 'next/link';
import { STATUS_COLORS, STATUS_SHORT, isDomestic } from './atlas';
import type { Player } from './atlas';

// ── Pillar page artifacts ────────────────────────────────────────────────────
// Data-driven visuals rendered from the baked Atlas graph, reused across every
// pillar page. Server components (no client hooks). The capture scale (0–5,
// Import-dependent → Sovereign) is the site's status ramp (STATUS_COLORS), so
// these inherit the brand encoding. Theme-aware via CSS custom properties; all
// labels are live text. Nothing here invents a number — it renders the baked
// capture assessments and their sourced rationales.

type Cell = {
  layer: string; status: number; layer_id: number;
  rationale?: string; status_label?: string; verification?: string | null;
};

const VER: Record<string, string> = {
  verified: '[V]', single_source: '[V1]', unverified: '[U]', modelled: '[modelled]',
};
const TEXT = 'var(--text, #E8E8F0)';
const MUTED = 'var(--text-muted, #9898A8)';
const DIM = 'var(--text-dim, #6F6F85)';
const SURFACE = 'var(--surface, #161629)';
const SURFACE2 = 'var(--surface-2, #1C1C34)';
const BORDER = 'var(--border, rgba(255,255,255,0.08))';
const FONT = "var(--font-inter, 'Inter'), system-ui, Arial, sans-serif";
const MONO = "var(--font-jetbrains, 'JetBrains Mono'), ui-monospace, monospace";

const pcapCss = `
.pcap-scale{display:flex;flex-wrap:wrap;gap:12px 18px;margin-bottom:18px}
.pcap-scale span{display:inline-flex;align-items:center;gap:7px;font-family:${MONO};font-size:11px;color:${MUTED}}
.pcap-scale i{width:11px;height:11px;border-radius:3px;flex:none}
.pcap-rows{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}
.pcap-row{background:${SURFACE};border:1px solid ${BORDER};border-left-width:3px;border-radius:10px;padding:14px 16px}
.pcap-top{display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap}
.pcap-layer{font-family:${FONT};font-weight:600;font-size:15px;color:${TEXT}}
.pcap-status{font-family:${MONO};font-size:11px;font-weight:600;letter-spacing:.04em;padding:3px 9px;border-radius:999px;white-space:nowrap}
.pcap-track{position:relative;height:8px;border-radius:999px;background:${SURFACE2};margin:11px 0 10px;overflow:hidden}
.pcap-track::after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0,transparent calc(16.666% - 1px),${BORDER} calc(16.666% - 1px),${BORDER} 16.666%)}
.pcap-fill{position:absolute;left:0;top:0;bottom:0;border-radius:999px;z-index:1}
.pcap-rationale{margin:0;font-family:${FONT};font-size:13px;line-height:1.55;color:${MUTED}}
.pcap-ver{font-family:${MONO};font-size:10px;color:${DIM};margin-left:4px}
.pcap-bar{display:flex;gap:2px;border-radius:6px;overflow:hidden;height:16px}
.pcap-bar i{flex:1}
.psplit{display:flex;height:34px;border-radius:8px;overflow:hidden;border:1px solid ${BORDER};background:${SURFACE}}
.psplit span{display:flex;align-items:center;justify-content:center;font-family:${MONO};font-size:11px;font-weight:600;color:#0B0B14;min-width:0;overflow:hidden;white-space:nowrap}
.psplit-key{display:flex;flex-wrap:wrap;gap:10px 16px;margin-top:10px;font-family:${MONO};font-size:11px;color:${MUTED}}
.psplit-key span{display:inline-flex;align-items:center;gap:7px}
.psplit-key i{width:10px;height:10px;border-radius:3px}
`;

/** Compact at-a-glance strip for the header: one segment per layer, coloured by capture status. */
export function CaptureBar({ cells }: { cells: Cell[] }) {
  const sorted = [...cells].sort((a, b) => a.layer_id - b.layer_id);
  return (
    <div style={{ maxWidth: 440 }}>
      <div className="pcap-bar" role="img" aria-label="Capture status across value-chain layers">
        {sorted.map((c) => (
          <i key={c.layer_id} title={`${c.layer}: ${c.status_label ?? STATUS_SHORT[c.status]}`} style={{ background: STATUS_COLORS[c.status] ?? DIM }} />
        ))}
      </div>
    </div>
  );
}

/** Signature capture ladder: every value-chain layer, where India stands, with the sourced rationale. */
export function CaptureStack({ cells }: { cells: Cell[] }) {
  const sorted = [...cells].sort((a, b) => a.layer_id - b.layer_id);
  return (
    <figure style={{ margin: 0 }}>
      <style>{pcapCss}</style>
      <div className="pcap-scale" aria-hidden="true">
        {STATUS_SHORT.map((label, i) => (
          <span key={i}><i style={{ background: STATUS_COLORS[i] }} />{label}</span>
        ))}
      </div>
      <ol className="pcap-rows">
        {sorted.map((c) => {
          const col = STATUS_COLORS[c.status] ?? DIM;
          const pct = Math.round(((c.status + 1) / 6) * 100);
          return (
            <li key={c.layer_id} className="pcap-row" style={{ borderLeftColor: col }}>
              <div className="pcap-top">
                <span className="pcap-layer">{c.layer}</span>
                <span className="pcap-status" style={{ color: col, background: `color-mix(in srgb, ${col} 16%, transparent)` }}>
                  {c.status_label ?? STATUS_SHORT[c.status]}
                </span>
              </div>
              <div className="pcap-track"><span className="pcap-fill" style={{ width: `${pct}%`, background: col }} /></div>
              {c.rationale && (
                <p className="pcap-rationale">{c.rationale}{c.verification && VER[c.verification] ? <span className="pcap-ver">{VER[c.verification]}</span> : null}</p>
              )}
            </li>
          );
        })}
      </ol>
    </figure>
  );
}

/** India / foreign / neutral composition of the pillar's players. */
export function SplitBar({ players }: { players: Player[] }) {
  let india = 0, foreign = 0, neutral = 0;
  for (const p of players) {
    if (p.type_code === 'foreign_supplier') foreign++;
    else if (isDomestic(p.country)) india++;
    else neutral++;
  }
  const total = india + foreign + neutral || 1;
  const seg = [
    { n: india, c: '#4FA88B', label: 'Indian' },
    { n: foreign, c: '#B23B3B', label: 'Foreign' },
    { n: neutral, c: '#6F6F85', label: 'Global / neutral' },
  ];
  return (
    <figure style={{ margin: 0, maxWidth: 520 }}>
      <style>{pcapCss}</style>
      <div className="psplit" role="img" aria-label={`Player mix: ${india} Indian, ${foreign} foreign, ${neutral} global`}>
        {seg.filter((s) => s.n > 0).map((s) => (
          <span key={s.label} style={{ flexGrow: s.n, background: s.c }}>{Math.round((s.n / total) * 100) >= 9 ? `${s.n}` : ''}</span>
        ))}
      </div>
      <div className="psplit-key">
        {seg.map((s) => (
          <span key={s.label}><i style={{ background: s.c }} />{s.label} · {s.n} ({Math.round((s.n / total) * 100)}%)</span>
        ))}
      </div>
    </figure>
  );
}
