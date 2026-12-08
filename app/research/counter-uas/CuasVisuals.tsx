// ── Counter-UAS header artifact ──────────────────────────────────────────────
// Compact at-a-glance kill-chain capture strip for the page header. One segment
// per detect-to-defeat layer, coloured by its 0-5 capability score — the same
// ramp the body LayerScores ladder uses (AtlasLayers), so the header and the
// scored ladder read as one system. Data-driven from _cuas.json `layers`; no
// invented numbers. Server component.

export type KLayer = { id: string; name: string; score: number; status: string };

const SCORE_COLOUR = ['#C0563B', '#C0563B', '#C99A3B', '#C99A3B', '#2BC5B4', '#2BC5B4'];
const SCORE_LABEL = ['Import-dependent', 'Nascent', 'Emerging', 'Partial', 'Substantial', 'Sovereign'];
const MUTED = 'var(--text-muted, #9898A8)';
const DIM = 'var(--text-dim, #6F6F85)';
const MONO = "var(--font-jetbrains, 'JetBrains Mono'), ui-monospace, monospace";
const clamp = (n: number) => Math.max(0, Math.min(5, Math.round(n)));

export function KillChainBar({ layers }: { layers: KLayer[] }) {
  if (!layers?.length) return null;
  const weakest = [...layers].sort((a, b) => a.score - b.score)[0];
  const ws = clamp(weakest.score);
  // Distinct score bands present, for a compact legend.
  const bands = [...new Set(layers.map((l) => clamp(l.score)))].sort((a, b) => a - b);
  return (
    <figure style={{ margin: 0, maxWidth: 620 }}>
      <div className="pcap-bar" role="img" aria-label={`Counter-UAS kill chain, scored: ${layers.map((l) => `${l.name} ${clamp(l.score)} of 5`).join(', ')}`}
        style={{ display: 'flex', gap: 2, height: 16, borderRadius: 6, overflow: 'hidden' }}>
        {layers.map((l) => {
          const s = clamp(l.score);
          return <i key={l.id} title={`${l.name}: ${s}/5 · ${l.status || SCORE_LABEL[s]}`} style={{ flex: 1, background: SCORE_COLOUR[s] }} />;
        })}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 16px', marginTop: 9, fontFamily: MONO, fontSize: 11, color: MUTED }}>
        {bands.map((b) => (
          <span key={b} style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
            <i style={{ width: 10, height: 10, borderRadius: 3, background: SCORE_COLOUR[b], display: 'inline-block' }} /> {b} · {SCORE_LABEL[b]}
          </span>
        ))}
      </div>
      <figcaption style={{ margin: '10px 0 0', fontSize: 12, color: DIM, lineHeight: 1.5 }}>
        India&apos;s detect-to-defeat kill chain, scored 0–5 (import-dependent to sovereign). Weakest layer: <span style={{ color: SCORE_COLOUR[ws] }}>{weakest.name}</span> — {(weakest.status || SCORE_LABEL[ws]).toLowerCase()}.
      </figcaption>
    </figure>
  );
}
