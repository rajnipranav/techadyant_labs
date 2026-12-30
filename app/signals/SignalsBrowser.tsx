'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { colorFor } from './palette';
import { DOMAIN_GROUPS, GROUP_OF } from './groups';

const CATEGORY_LABELS = DOMAIN_GROUPS.map((g) => g.label);

const DEFENCE_CAT = 'Defence & Security';
// Secondary drill-down for the dominant Defence category (~37% of all signals).
const DEFENCE_SUBGROUPS: { label: string; domains: string[] }[] = [
  { label: 'Dual-use & general', domains: ['Defence & Dual-Use'] },
  { label: 'Naval & maritime', domains: [
    'Defence, Naval Systems & Strategic Technology', 'Defence & Shipbuilding', 'Defence & Naval Autonomy',
    'Defence & Naval Air Defence', 'Defence & Maritime Surveillance', 'Defence Diplomacy & Maritime Security',
  ] },
  { label: 'Land & fires', domains: ['Defence & Land Systems', 'Defence & Tactical Systems', 'Defence & Long-Range Fires'] },
  { label: 'Unmanned, AI & diplomacy', domains: ['Defence Diplomacy & Unmanned Systems', 'Defence AI, Cybersecurity & Digital Trust'] },
  { label: 'Industry & sustainment', domains: ['Defence Industry & Partnerships', 'Defence Industrial Base & Critical Materials', 'Defence & Sustainment Infrastructure'] },
];
const DEFENCE_SUB_OF: Record<string, string> = Object.fromEntries(
  DEFENCE_SUBGROUPS.flatMap((g) => g.domains.map((d) => [d, g.label])),
);

function chipStyle(active: boolean, tone?: string): React.CSSProperties {
  const edge = tone || 'var(--text-dim, #9aa3b2)';
  return {
    appearance: 'none',
    cursor: 'pointer',
    border: `1.5px solid ${edge}`,
    background: active ? (tone || 'var(--text, #e9e7e0)') : 'transparent',
    color: active ? 'var(--bg, #0b0b14)' : 'var(--text, #e9e7e0)',
    borderRadius: 999,
    padding: '6px 14px',
    fontSize: 13,
    fontWeight: active ? 700 : 500,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 7,
    transition: 'all .12s',
  };
}

/** Signals per week over the 12 weeks ending at the newest signal in view. */
function weekly(items: any[]) {
  const ts = items.map((s) => Date.parse(s.date)).filter((t) => !Number.isNaN(t));
  if (!ts.length) return { bars: [] as number[], end: '' };
  const end = Math.max(...ts); const W = 7 * 86_400_000;
  const bars = Array.from({ length: 12 }, () => 0);
  for (const t of ts) { const i = Math.floor((end - t) / W); if (i < 12) bars[11 - i] += 1; }
  return { bars, end: new Date(end).toISOString().slice(0, 10) };
}

function Row({ s, color, card }: { s: any; color: string; card?: boolean }) {
  const img = s.image as { src: string; alt: string } | undefined;
  const inner = (
    <>
      <div className="sr-no">{s.no}</div>
      <div>
        <div className="signal-meta">
          <span className="sig-domain"><i className="sig-dot" style={{ background: color }} />{s.domain}</span>
          {s.status === 'monitoring' && <span style={{ color: 'var(--text-muted)' }}>Monitoring</span>}
          {s.status === 'placeholder' && <span style={{ color: 'var(--text-dim)' }}>Draft · placeholder</span>}
          <span className="sig-date">
            {s.dateLabel ?? s.date_label}
            {(((s.readingTime ?? s.reading_time) || '') as string).trim() ? ` · ${s.readingTime ?? s.reading_time}` : ''}
          </span>
        </div>
        <div
          className="signal-title"
          style={s.status === 'placeholder' ? { fontStyle: 'italic', color: 'var(--text-dim)' } : undefined}
        >
          {s.title}
        </div>
        <p className="signal-excerpt">{s.excerpt}</p>
      </div>
      {img && (
        // Decorative here: the row's title already says what the picture illustrates.
        // eslint-disable-next-line @next/next/no-img-element
        <img className="sr-thumb" src={img.src} alt="" width={1200} height={675} loading="lazy" decoding="async" />
      )}
    </>
  );
  if (card) {
    const body = (
      <>
        {img && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="sig-card-img" src={img.src} alt={img.alt} width={1200} height={675} loading="lazy" decoding="async" />
        )}
        <div className="signal-meta"><span className="sig-no">{s.no}</span><span className="sig-date">{s.dateLabel ?? s.date_label}</span></div>
        <div className="signal-meta"><span className="sig-domain"><i className="sig-dot" style={{ background: color }} />{s.domain}</span>
          {s.status === 'monitoring' && <span style={{ color: 'var(--text-muted)' }}>Monitoring</span>}</div>
        <div className="signal-title">{s.title}</div>
        <p className="signal-excerpt">{s.excerpt}</p>
      </>
    );
    return s.status === 'placeholder'
      ? <div className="sig-card" style={{ ['--sig-c' as string]: color, opacity: 0.62 }}>{body}</div>
      : <Link href={`/signals/${s.slug}/`} className="sig-card" style={{ ['--sig-c' as string]: color }}>{body}</Link>;
  }
  return s.status === 'placeholder' ? (
    <div className={img ? 'signal-row has-thumb' : 'signal-row'} style={{ opacity: 0.62 }}>{inner}</div>
  ) : (
    <Link href={`/signals/${s.slug}/`} className={img ? 'signal-row has-thumb' : 'signal-row'}>{inner}</Link>
  );
}

export default function SignalsBrowser({ initialData }: { initialData?: any[] }) {
  const all = initialData || [];
  const allDomains = useMemo(() => Array.from(new Set(all.map((s) => s.domain))), [all]);
  const [cat, setCat] = useState('all');
  const [sub, setSub] = useState('all');
  const [query, setQuery] = useState('');
  const [view, setView] = useState<'list' | 'cards'>('cards');
  const selectCat = (c: string) => { setCat(c); setSub('all'); };

  // Count signals per category so each chip carries its weight.
  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const s of all) { const g = GROUP_OF[s.domain]; if (g) c[g] = (c[g] || 0) + 1; }
    return c;
  }, [all]);

  const q = query.trim().toLowerCase();
  const shown = all.filter(
    (s) =>
      (cat === 'all' || GROUP_OF[s.domain] === cat) &&
      (cat !== DEFENCE_CAT || sub === 'all' || DEFENCE_SUB_OF[s.domain] === sub) &&
      (q === '' || String(s.title || '').toLowerCase().includes(q) || String(s.domain || '').toLowerCase().includes(q)),
  );

  const spark = weekly(shown);
  const rowStyle: React.CSSProperties = { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' };

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 14 }}>
        <div className="ed-kicker" style={{ margin: 0 }}>Signals · {shown.length} of {all.length}</div>
        <div className="sig-view" role="group" aria-label="View">
          <button type="button" aria-pressed={view === 'cards'} onClick={() => setView('cards')}>Cards</button>
          <button type="button" aria-pressed={view === 'list'} onClick={() => setView('list')}>List</button>
        </div>
      </div>
      {spark.bars.length > 0 && (
        <>
          <div className="sig-spark" role="img" aria-label={`Signals per week, last 12 weeks: ${spark.bars.join(', ')}`}>
            {spark.bars.map((b, i) => <i key={i} style={{ height: `${Math.max(6, (b / Math.max(1, ...spark.bars)) * 100)}%` }} title={`${b} signals`} />)}
          </div>
          <div className="sig-spark-cap">Signals per week in this view, 12 weeks to {spark.end}</div>
        </>
      )}

      <div style={{ marginTop: 18, marginBottom: 22, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search signals by title or domain…"
          aria-label="Search signals"
          style={{
            width: '100%',
            maxWidth: 420,
            appearance: 'none',
            border: '1px solid var(--border, rgba(255,255,255,.16))',
            background: 'var(--bg-2, rgba(255,255,255,.03))',
            color: 'var(--text, #e9e7e0)',
            borderRadius: 10,
            padding: '9px 13px',
            fontSize: 14,
          }}
        />
        <div style={rowStyle}>
          <button style={chipStyle(cat === 'all')} onClick={() => selectCat('all')}>All <span style={{ opacity: 0.6, fontWeight: 500 }}>{all.length}</span></button>
          {CATEGORY_LABELS.map((label) => (
            <button key={label} style={chipStyle(cat === label, colorFor(CATEGORY_LABELS, label))} onClick={() => selectCat(label)}>
              <i className="sig-dot" style={{ background: colorFor(CATEGORY_LABELS, label) }} />
              {label}
              <span style={{ opacity: 0.6, fontWeight: 500 }}>{counts[label] || 0}</span>
            </button>
          ))}
        </div>
        {cat === DEFENCE_CAT && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 12, color: 'var(--text-dim, #9aa3b2)' }}>Within Defence:</span>
            <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
              <select
                value={sub}
                onChange={(e) => setSub(e.target.value)}
                aria-label="Defence sub-filter"
                style={{
                  appearance: 'none',
                  WebkitAppearance: 'none',
                  border: `1.5px solid ${colorFor(CATEGORY_LABELS, DEFENCE_CAT)}`,
                  background: 'var(--bg-2, rgba(255,255,255,.03))',
                  color: 'var(--text, #e9e7e0)',
                  borderRadius: 999,
                  padding: '6px 34px 6px 14px',
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <option value="all">All defence ({counts[DEFENCE_CAT] || 0})</option>
                {DEFENCE_SUBGROUPS.map((g) => {
                  const n = all.filter((s) => DEFENCE_SUB_OF[s.domain] === g.label).length;
                  return <option key={g.label} value={g.label}>{`${g.label} (${n})`}</option>;
                })}
              </select>
              <span aria-hidden="true" style={{ position: 'absolute', right: 13, pointerEvents: 'none', fontSize: 11, color: 'var(--text-dim, #9aa3b2)' }}>▾</span>
            </div>
          </div>
        )}
      </div>

      {shown.length ? (
        view === 'cards'
          ? <div className="sig-cards">{shown.map((s) => <Row key={s.slug} s={s} color={colorFor(allDomains, s.domain)} card />)}</div>
          : <div className="rule-top">{shown.map((s) => <Row key={s.slug} s={s} color={colorFor(allDomains, s.domain)} />)}</div>
      ) : (
        <p className="lede" style={{ color: 'var(--text-dim)' }}>No signals match that filter yet.</p>
      )}
    </>
  );
}
