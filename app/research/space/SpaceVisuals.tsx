// ── Space pillar header artifact ─────────────────────────────────────────────
// Compact value-chain capture strip for the page header: one segment per space
// value-chain layer, coloured by its 0-5 capability score — the same ramp the
// body layer ladder uses. Data-driven from _space.json `layers`; no invented
// numbers. Server component.

export type SpaceLayer = { code: string; label: string; status: number; rationale?: string };

const SCORE_COLOUR = ['#C0563B', '#C0563B', '#C99A3B', '#C99A3B', '#2BC5B4', '#2BC5B4'];
const SCORE_LABEL = ['Import-dependent', 'Nascent', 'Emerging', 'Partial', 'Substantial', 'Sovereign'];
const MUTED = 'var(--text-muted, #9898A8)';
const DIM = 'var(--text-dim, #6F6F85)';
const MONO = "var(--font-jetbrains, 'JetBrains Mono'), ui-monospace, monospace";
const clamp = (n: number) => Math.max(0, Math.min(5, Math.round(n)));

export function SpaceLayerBar({ layers }: { layers: SpaceLayer[] }) {
  if (!layers?.length) return null;
  const weakest = [...layers].sort((a, b) => a.status - b.status)[0];
  const ws = clamp(weakest.status);
  const bands = [...new Set(layers.map((l) => clamp(l.status)))].sort((a, b) => a - b);
  return (
    <figure style={{ margin: 0, maxWidth: 640 }}>
      <div role="img" aria-label={`India's space value chain, scored: ${layers.map((l) => `${l.label} ${clamp(l.status)} of 5`).join(', ')}`}
        style={{ display: 'flex', gap: 2, height: 16, borderRadius: 6, overflow: 'hidden' }}>
        {layers.map((l) => {
          const s = clamp(l.status);
          return <i key={l.code} title={`${l.label}: ${s}/5 · ${SCORE_LABEL[s]}`} style={{ flex: 1, background: SCORE_COLOUR[s] }} />;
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
        India&apos;s space value chain, scored 0–5 (import-dependent to sovereign). Weakest layer: <span style={{ color: SCORE_COLOUR[ws] }}>{weakest.label}</span> — {SCORE_LABEL[ws].toLowerCase()}.
      </figcaption>
    </figure>
  );
}
