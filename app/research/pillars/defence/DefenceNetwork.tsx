'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import {
  entities, relationships, entitySlug, humanize, inService,
  isIndustry, isSystem, isTech,
  type Entity, type ServiceCode,
} from './data';

const BASE = '/research/pillars/defence';

type GroupKey = 'system' | 'programme' | 'industry' | 'tech' | 'govt';
const GROUPS: { key: GroupKey; label: string; color: string }[] = [
  { key: 'system', label: 'Systems & platforms', color: '#5FE3E8' },
  { key: 'programme', label: 'Programmes', color: '#F5B544' },
  { key: 'industry', label: 'Industry', color: '#F27D6B' },
  { key: 'tech', label: 'Technologies', color: '#A98BFF' },
  { key: 'govt', label: 'Services & institutions', color: '#7DB8FF' },
];
const groupOf = (e: Entity): GroupKey =>
  e.type === 'programme' ? 'programme' : isSystem(e) ? 'system' : isIndustry(e) ? 'industry' : isTech(e) ? 'tech' : 'govt';
const gMeta = (k: GroupKey) => GROUPS.find((g) => g.key === k)!;

const W = 780, H = 780, CX = 390, CY = 390, R = 200;

/**
 * Relationship network for the Defence Atlas — every node is an entity from the shared
 * Defence graph; every line is a recorded relationship (built_by, developed_by, capability…).
 * Decorative layout, real data: nothing here is invented. Select a node to read its links.
 */
export function DefenceNetwork({ services }: { services?: ServiceCode[] }) {
  const { nodes, edges } = useMemo(() => {
    const byId = new Map(entities.map((e) => [e.id, e]));
    const inView = (e?: Entity) => !!e && (!services || inService(e.service, services));
    const rels = relationships.filter((r) => {
      const a = byId.get(r.source), b = byId.get(r.target);
      return a && b && (inView(a) || inView(b));
    });
    const ids = new Set<string>();
    rels.forEach((r) => { ids.add(r.source); ids.add(r.target); });
    const order = GROUPS.map((g) => g.key);
    const list = [...ids].map((id) => byId.get(id)!).sort((a, b) =>
      order.indexOf(groupOf(a)) - order.indexOf(groupOf(b)) || a.name.localeCompare(b.name));
    const pos = new Map<string, { x: number; y: number; ang: number }>();
    list.forEach((e, i) => {
      const ang = (i / list.length) * Math.PI * 2 - Math.PI / 2;
      pos.set(e.id, { x: CX + Math.cos(ang) * R, y: CY + Math.sin(ang) * R, ang });
    });
    return { nodes: list.map((e) => ({ e, ...pos.get(e.id)! })), edges: rels };
  }, [services]);

  const [active, setActive] = useState<string | null>(null);
  const pos = useMemo(() => new Map(nodes.map((n) => [n.e.id, n])), [nodes]);
  const neighbours = useMemo(() => {
    const s = new Set<string>();
    if (active) edges.forEach((r) => { if (r.source === active) s.add(r.target); if (r.target === active) s.add(r.source); });
    return s;
  }, [active, edges]);

  if (nodes.length < 3) return null;
  const sel = active ? pos.get(active)?.e : undefined;
  const selEdges = active ? edges.filter((r) => r.source === active || r.target === active) : [];
  const nameOf = (id: string) => entities.find((e) => e.id === id)?.name ?? humanize(id);

  return (
    <div className="dn-wrap">
      <style>{`
        .dn-wrap{display:grid;gap:14px}
        .dn-legend{display:flex;flex-wrap:wrap;gap:8px 16px;font-size:12.5px;color:var(--text-dim)}
        .dn-legend i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px;vertical-align:middle}
        .dn-svg{width:100%;height:auto;display:block;max-height:82vh}
        .dn-node{cursor:pointer;outline:none}
        .dn-node circle{transition:r .15s,opacity .2s}
        .dn-node:focus-visible circle.ring{stroke:#fff;stroke-width:2}
        .dn-label{font:500 10.5px var(--font-jetbrains,monospace);fill:var(--text-muted,#B9C8DA);transition:opacity .2s;pointer-events:none}
        .dn-edge{fill:none;transition:stroke .2s,opacity .2s,stroke-width .2s}
        .dn-panel{border:1px solid var(--rule,rgba(255,255,255,.12));border-radius:12px;padding:14px 18px;background:var(--bg-2,rgba(255,255,255,.02));min-height:86px;font-size:13.5px;line-height:1.55}
        .dn-panel h3{margin:0 0 4px;font-size:16px}
        .dn-panel ul{margin:8px 0 0;padding:0;list-style:none;display:grid;gap:3px;color:var(--text-muted)}
        .dn-panel .t{font:500 10.5px var(--font-jetbrains,monospace);letter-spacing:.08em;text-transform:uppercase;color:var(--text-dim)}
        @media(max-width:640px){.dn-label{display:none}}
        @media(prefers-reduced-motion:reduce){.dn-node circle,.dn-edge,.dn-label{transition:none}}
      `}</style>

      <div className="dn-legend" aria-hidden="true">
        {GROUPS.map((g) => <span key={g.key}><i style={{ background: g.color }} />{g.label}</span>)}
        <span style={{ marginLeft: 'auto' }}>{nodes.length} entities · {edges.length} recorded relationships</span>
      </div>

      <svg className="dn-svg" viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Relationship network of defence entities; select a node to see its links" onMouseLeave={() => setActive(null)}>
        {edges.map((r, i) => {
          const a = pos.get(r.source), b = pos.get(r.target);
          if (!a || !b) return null;
          const hot = active && (r.source === active || r.target === active);
          const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
          const cx = CX + (mx - CX) * 0.22, cy = CY + (my - CY) * 0.22;
          const col = hot ? gMeta(groupOf(pos.get(active!)!.e)).color : 'rgba(150,185,215,.55)';
          return (
            <path key={i} className="dn-edge" d={`M${a.x},${a.y} Q${cx},${cy} ${b.x},${b.y}`}
              stroke={col} strokeWidth={hot ? 1.8 : 0.8} opacity={active ? (hot ? 0.95 : 0.06) : 0.32} />
          );
        })}
        {nodes.map(({ e, x, y, ang }) => {
          const g = gMeta(groupOf(e));
          const isA = active === e.id, isN = neighbours.has(e.id);
          const dim = active && !isA && !isN;
          const deg = (ang * 180) / Math.PI;
          const flip = Math.cos(ang) < 0;
          const lx = CX + Math.cos(ang) * (R + 14), ly = CY + Math.sin(ang) * (R + 14);
          return (
            <g key={e.id} className="dn-node" tabIndex={0} role="button" aria-label={`${e.name}, ${g.label}`}
              onMouseEnter={() => setActive(e.id)} onFocus={() => setActive(e.id)} onClick={() => setActive(e.id)}>
              <circle className="ring" cx={x} cy={y} r={14} fill="transparent" />
              <circle cx={x} cy={y} r={isA ? 8 : isN ? 6 : 4.5} fill={g.color} opacity={dim ? 0.2 : 1} />
              <text className="dn-label" x={0} y={3.5} textAnchor={flip ? 'end' : 'start'}
                transform={`translate(${lx},${ly}) rotate(${flip ? deg + 180 : deg})`}
                opacity={dim ? 0.15 : isA || isN ? 1 : 0.8} fill={isA ? '#fff' : undefined}>
                {e.name.length > 24 ? e.name.slice(0, 23) + '…' : e.name}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="dn-panel" aria-live="polite">
        {sel ? (
          <>
            <div className="t" style={{ color: gMeta(groupOf(sel)).color }}>{gMeta(groupOf(sel)).label}</div>
            <h3>{sel.name}</h3>
            <ul>
              {selEdges.map((r, i) => {
                const out = r.source === sel.id;
                return <li key={i}>{out ? '→' : '←'} {humanize(r.type)} · <b style={{ fontWeight: 600, color: 'var(--text)' }}>{nameOf(out ? r.target : r.source)}</b></li>;
              })}
            </ul>
            <div style={{ marginTop: 10 }}>
              <Link href={`${BASE}/entity/${entitySlug(sel.id)}/`} style={{ color: 'var(--link, #6cb0ff)' }}>Open {sel.name} →</Link>
            </div>
          </>
        ) : (
          <span style={{ color: 'var(--text-dim)' }}>Hover or tap an entity to trace its recorded relationships — who builds it, develops it, buys it or depends on it.</span>
        )}
      </div>
    </div>
  );
}
