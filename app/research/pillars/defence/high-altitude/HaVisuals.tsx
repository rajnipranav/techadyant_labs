// ── High-Altitude Defence header artifact ────────────────────────────────────
// This Atlas is evidence-graded, not a capability list: its whole point is that
// a DRDO research need never reads as a fielded capability. The header bar shows
// the claim-type mix across the 100 entities, coloured to match the explorer's
// claim filter. Data-driven; no invented numbers. Server component.

export type HaEnt = { claim_type: string };

// Mirrors CLAIM_COLOR in HighAltitudeExplorer so the header and the filter agree.
const CLAIM_COLOR: Record<string, string> = {
  research_need: '#94A3B8',
  technology_transfer_available: '#2BC5B4',
  demonstrated_demand_or_event: '#F5B544',
  research_thrust: '#818CF8',
  policy_or_industrial_ecosystem: '#C77D4A',
  development_programme: '#38BDF8',
  documented_operational_or_institutional_capability: '#34D399',
  innovation_pipeline: '#E6D1A0',
};
const MUTED = 'var(--text-muted, #9898A8)';
const DIM = 'var(--text-dim, #6F6F85)';
const MONO = "var(--font-jetbrains, 'JetBrains Mono'), ui-monospace, monospace";

export function ClaimMixBar({ entities, claimLabels }: { entities: HaEnt[]; claimLabels: Record<string, string> }) {
  const counts = Object.keys(claimLabels)
    .map((k) => ({ k, label: claimLabels[k], color: CLAIM_COLOR[k] ?? '#888', n: entities.filter((e) => e.claim_type === k).length }))
    .filter((c) => c.n > 0)
    .sort((a, b) => b.n - a.n);
  const total = counts.reduce((a, c) => a + c.n, 0) || 1;
  if (!counts.length) return null;
  const rn = counts.find((c) => c.k === 'research_need')?.n ?? 0;
  const cap = counts.find((c) => c.k === 'documented_operational_or_institutional_capability')?.n ?? 0;
  return (
    <figure style={{ margin: 0, maxWidth: 620 }}>
      <div role="img" aria-label={`Evidence mix: ${counts.map((c) => `${c.n} ${c.label.toLowerCase()}`).join(', ')}`}
        style={{ display: 'flex', height: 34, borderRadius: 8, overflow: 'hidden', border: '1px solid var(--border, rgba(255,255,255,.1))' }}>
        {counts.map((c) => (
          <span key={c.k} title={`${c.label}: ${c.n}`}
            style={{ flexGrow: c.n, background: c.color, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: MONO, fontSize: 11, fontWeight: 700, color: '#0B0B14', minWidth: 0 }}>
            {Math.round((c.n / total) * 100) >= 9 ? c.n : ''}
          </span>
        ))}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px 15px', marginTop: 9, fontFamily: MONO, fontSize: 11, color: MUTED }}>
        {counts.map((c) => (
          <span key={c.k} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <i style={{ width: 10, height: 10, borderRadius: 3, background: c.color, display: 'inline-block' }} /> {c.label} · {c.n}
          </span>
        ))}
      </div>
      <figcaption style={{ margin: '10px 0 0', fontSize: 12, color: DIM, lineHeight: 1.5 }}>
        Every entity is typed so a DRDO research need never reads as a fielded capability — <span style={{ color: CLAIM_COLOR.research_need }}>{rn} research needs</span> against <span style={{ color: CLAIM_COLOR.documented_operational_or_institutional_capability }}>{cap} documented capabilities</span> out of {total}.
      </figcaption>
    </figure>
  );
}
