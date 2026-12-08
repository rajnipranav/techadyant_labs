// Shared, parameterised presentational components for the Defence Atlas.
// Pure (no hooks) so they render in both server and client components. Inline-styled
// to match the house style used across the other Atlas micro-sites.
import Link from 'next/link';
import {
  entityById, entitySlug, statusInfo, originOf, sourcesFor, humanize,
  type Entity, type Source, type ServiceCode,
} from './data';

export const DEFENCE_BASE = '/research/pillars/defence';

export const card: React.CSSProperties = {
  border: '1px solid var(--border, rgba(255,255,255,.12))', borderRadius: 10,
  padding: '14px 16px', background: 'var(--bg-2, rgba(255,255,255,.02))',
};
export const kick: React.CSSProperties = {
  fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase',
  color: 'var(--brass-cream, #E6D1A0)', fontWeight: 600,
};

const SERVICE_LABEL: Record<ServiceCode, string> = {
  army: 'Army', navy: 'Navy', coast_guard: 'Coast Guard', air_force: 'Air Force', joint: 'Joint',
};
const SERVICE_COLOR: Record<ServiceCode, string> = {
  army: '#C77D4A', navy: '#38BDF8', coast_guard: '#2BC5B4', air_force: '#818CF8', joint: '#C99A3A',
};

export function ServiceTag({ code }: { code: ServiceCode }) {
  return (
    <span style={{
      fontSize: 10.5, letterSpacing: '.05em', textTransform: 'uppercase', fontWeight: 700,
      color: SERVICE_COLOR[code], border: `1px solid ${SERVICE_COLOR[code]}55`, borderRadius: 4, padding: '1px 6px',
    }}>{SERVICE_LABEL[code]}</span>
  );
}

export function StatusBadge({ status }: { status?: string }) {
  const s = statusInfo(status);
  return (
    <span title={`Procurement / lifecycle stage: ${s.label}`} style={{
      fontSize: 10.5, fontWeight: 700, letterSpacing: '.03em', color: s.color,
      border: `1px solid ${s.color}55`, borderRadius: 5, padding: '1px 7px', whiteSpace: 'nowrap',
    }}>{s.label}</span>
  );
}

export function OriginBadge({ entity }: { entity: Entity }) {
  const o = originOf(entity);
  return (
    <span title={`Indigenisation: ${o.label} (from country of origin ${entity.country})`} style={{
      fontSize: 10.5, fontWeight: 700, letterSpacing: '.03em', color: o.color,
      border: `1px solid ${o.color}55`, borderRadius: 5, padding: '1px 7px', whiteSpace: 'nowrap',
    }}>{o.label}</span>
  );
}

/** Clickable entity reference. Falls back to humanised text when the id is a free-form
 *  dependency string that is not a canonical entity (never a broken link). */
export function EntityLink({ id, style }: { id: string; style?: React.CSSProperties }) {
  const e = entityById(id);
  if (!e) return <span style={{ color: 'var(--text)', ...style }}>{humanize(id)}</span>;
  return (
    <Link href={`${DEFENCE_BASE}/entity/${entitySlug(e.id)}/`} style={{ color: 'var(--link, #6cb0ff)', textDecoration: 'none', ...style }}>
      {e.name}
    </Link>
  );
}

/** Compact source badges. Each links to its primary document; hovering shows the title. */
export function SourceRefs({ refs, sourcesList }: { refs?: string[]; sourcesList?: Source[] }) {
  const list = sourcesList ?? sourcesFor(refs);
  if (!list.length) return null;
  return (
    <span style={{ display: 'inline-flex', gap: 4, flexWrap: 'wrap', alignItems: 'center' }}>
      {list.map((s) => (
        <a key={s.id} href={s.url} target="_blank" rel="noreferrer" title={`${s.title} (${s.date})`} style={{
          fontSize: 10, fontFamily: 'var(--font-jetbrains, monospace)', color: 'var(--brass-cream, #E6D1A0)',
          border: '1px solid var(--border, rgba(255,255,255,.18))', borderRadius: 4, padding: '0 5px', textDecoration: 'none',
        }}>{s.id}</a>
      ))}
    </span>
  );
}

// ── Dependency-posture bar ───────────────────────────────────────────────────
// The defence analogue of the scored-pillar capture bar: a segmented strip of the
// dependency mix by importance (critical → low). Data-driven; renders nothing when
// there are no scored dependencies. No magnitudes are invented — it counts the
// importance grades the data already carries.
const IMP_META: { key: string; label: string; color: string }[] = [
  { key: 'critical', label: 'Critical', color: '#E24B4A' },
  { key: 'high', label: 'High', color: '#F5B544' },
  { key: 'medium', label: 'Medium', color: '#6CB0FF' },
  { key: 'low', label: 'Low', color: '#34D399' },
];

export function DependencyPostureBar({
  deps, legend = true, height = 34, caption,
}: { deps: { importance: string }[]; legend?: boolean; height?: number; caption?: string }) {
  const counts = IMP_META.map((m) => ({ ...m, n: deps.filter((d) => d.importance === m.key).length }));
  const total = counts.reduce((a, c) => a + c.n, 0) || 1;
  const shown = counts.filter((c) => c.n > 0);
  if (!shown.length) return null;
  return (
    <figure style={{ margin: 0, maxWidth: 560 }}>
      <div role="img" aria-label={`Dependency posture: ${shown.map((s) => `${s.n} ${s.label.toLowerCase()}`).join(', ')}`}
        style={{ display: 'flex', height, borderRadius: 8, overflow: 'hidden', border: '1px solid var(--border, rgba(255,255,255,.1))' }}>
        {shown.map((s) => (
          <span key={s.key} title={`${s.label}: ${s.n}`}
            style={{ flexGrow: s.n, background: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-jetbrains, monospace)', fontSize: 11, fontWeight: 700, color: '#0B0B14', minWidth: 0 }}>
            {Math.round((s.n / total) * 100) >= 10 ? s.n : ''}
          </span>
        ))}
      </div>
      {legend && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 16px', marginTop: 9, fontFamily: 'var(--font-jetbrains, monospace)', fontSize: 11, color: 'var(--text-muted)' }}>
          {counts.map((s) => (
            <span key={s.key} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, opacity: s.n ? 1 : 0.4 }}>
              <i style={{ width: 10, height: 10, borderRadius: 3, background: s.color, display: 'inline-block' }} /> {s.label} · {s.n}
            </span>
          ))}
        </div>
      )}
      {caption && <figcaption style={{ margin: '10px 0 0', fontSize: 12, color: 'var(--text-dim)', lineHeight: 1.5 }}>{caption}</figcaption>}
    </figure>
  );
}

export function StatCard({ label, value, note }: { label: string; value: string | number; note?: string }) {
  return (
    <div style={card}>
      <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--text-dim)' }}>{label}</div>
      <div style={{ fontSize: 30, fontWeight: 800, color: 'var(--brass-cream, #E6D1A0)', fontFamily: 'var(--font-jetbrains, monospace)', margin: '4px 0 2px' }}>{value}</div>
      {note && <div style={{ fontSize: 12, color: 'var(--text-dim)', lineHeight: 1.45 }}>{note}</div>}
    </div>
  );
}

/** Landing-page gateway card for one of the three service Atlases. */
export function ServiceAtlasCard({
  href, title, kicker, blurb, accent, stats, posture,
}: {
  href: string; title: string; kicker: string; blurb: string; accent: string;
  stats: { label: string; value: string | number }[];
  posture?: { importance: string }[];
}) {
  return (
    <Link href={href} className="atlas-card" style={{ ['--accent' as string]: accent, textDecoration: 'none' }}>
      <div className="atlas-card-head"><h3 style={{ color: 'var(--text)' }}>{title}</h3></div>
      <div style={{ ...kick, color: accent, marginTop: -6, marginBottom: 8 }}>{kicker}</div>
      <p className="atlas-card-tag">{blurb}</p>
      <div className="atlas-card-stats">
        {stats.map((s) => <span key={s.label}><b>{s.value}</b> {s.label}</span>)}
      </div>
      {posture && posture.length > 0 && (
        <div style={{ margin: '12px 0 2px' }}>
          <DependencyPostureBar deps={posture} legend={false} height={9} />
          <div style={{ fontSize: 10.5, letterSpacing: '.04em', textTransform: 'uppercase', color: 'var(--text-muted)', marginTop: 6 }}>
            Dependency posture
          </div>
        </div>
      )}
      <span className="atlas-card-go">Open the Atlas →</span>
    </Link>
  );
}
