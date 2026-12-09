// ── Military Aerospace header artifact ───────────────────────────────────────
// Compact import-dependency posture strip for the page header: one segment per
// criticality grade (CRITICAL → MEDIUM), the at-a-glance summary of the body's
// dependency-criticality matrix. Data-driven from _aerospace.json dependencies;
// no invented numbers. Server component.

export type DepRow = { criticality: string };

const CRIT_META: { key: string; label: string; color: string }[] = [
  { key: 'CRITICAL', label: 'Critical', color: '#E24B4A' },
  { key: 'HIGH', label: 'High', color: '#F5B544' },
  { key: 'MEDIUM', label: 'Medium', color: '#6CB0FF' },
  { key: 'LOW', label: 'Low', color: '#34D399' },
];
const MUTED = 'var(--text-muted, #9898A8)';
const DIM = 'var(--text-dim, #6F6F85)';
const MONO = "var(--font-jetbrains, 'JetBrains Mono'), ui-monospace, monospace";

export function DependencyCriticalityBar({ deps, caption }: { deps: DepRow[]; caption?: string }) {
  const counts = CRIT_META.map((m) => ({ ...m, n: deps.filter((d) => (d.criticality || '').toUpperCase() === m.key).length }));
  const total = counts.reduce((a, c) => a + c.n, 0) || 1;
  const shown = counts.filter((c) => c.n > 0);
  if (!shown.length) return null;
  return (
    <figure style={{ margin: 0, maxWidth: 560 }}>
      <div role="img" aria-label={`Import-dependency posture: ${shown.map((s) => `${s.n} ${s.label.toLowerCase()}`).join(', ')}`}
        style={{ display: 'flex', height: 34, borderRadius: 8, overflow: 'hidden', border: '1px solid var(--border, rgba(255,255,255,.1))' }}>
        {shown.map((s) => (
          <span key={s.key} title={`${s.label}: ${s.n}`}
            style={{ flexGrow: s.n, background: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: MONO, fontSize: 11, fontWeight: 700, color: '#0B0B14', minWidth: 0 }}>
            {Math.round((s.n / total) * 100) >= 10 ? s.n : ''}
          </span>
        ))}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 16px', marginTop: 9, fontFamily: MONO, fontSize: 11, color: MUTED }}>
        {counts.filter((s) => s.n > 0).map((s) => (
          <span key={s.key} style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
            <i style={{ width: 10, height: 10, borderRadius: 3, background: s.color, display: 'inline-block' }} /> {s.label} · {s.n}
          </span>
        ))}
      </div>
      <figcaption style={{ margin: '10px 0 0', fontSize: 12, color: DIM, lineHeight: 1.5 }}>
        {caption ?? "India's scored aerospace import dependencies by criticality — the critical band (engines, FADEC, fly-by-wire) is what grounds the fleet first."}
      </figcaption>
    </figure>
  );
}
