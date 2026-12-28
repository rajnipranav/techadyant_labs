'use client';

import { useState } from 'react';
import type { Supplier } from './data';
import './arcs.css';

/*
 * A schematic, not a map to scale: each supplier sits on the side of India it lies on,
 * and its arc lands on that side of the country. Coordinates are in a 100 x 100 box.
 */
const PLACE: Record<string, { at: [number, number]; land: [number, number]; bend: number }> = {
  Germany: { at: [3, 8], land: [41, 40], bend: -14 },
  France: { at: [3, 28], land: [37, 46], bend: -10 },
  USA: { at: [3, 52], land: [35, 53], bend: -8 },
  Israel: { at: [3, 76], land: [39, 60], bend: 9 },
  China: { at: [97, 8], land: [52, 38], bend: 14 },
  'South Korea': { at: [97, 30], land: [57, 45], bend: 11 },
  Japan: { at: [97, 54], land: [55, 54], bend: 9 },
  Taiwan: { at: [97, 78], land: [50, 62], bend: -10 },
};

function arc({ at, land, bend }: (typeof PLACE)[string]) {
  const west = at[0] < 50;
  const from = [west ? at[0] + 11 : at[0] - 11, at[1]];
  const cx = (from[0] + land[0]) / 2;
  const cy = (from[1] + land[1]) / 2 + bend;
  return `M${from[0]} ${from[1]} Q${cx} ${cy} ${land[0]} ${land[1]}`;
}

export function ImportArcs({ suppliers, total }: { suppliers: Supplier[]; total: number }) {
  const [hover, setHover] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const active = hover ?? pinned;
  const shown = suppliers.filter((s) => PLACE[s.country]);
  const most = Math.max(...shown.map((s) => s.count));
  const covered = shown.reduce((n, s) => n + s.count, 0);

  const hoverProps = (country: string) => ({
    onPointerEnter: (e: React.PointerEvent) => { if (e.pointerType === 'mouse') setHover(country); },
    onPointerLeave: () => setHover(null),
  });

  return (
    <figure className={`ia${active ? ' has-active' : ''}`}>
      <div className="ia-stage">
        <div className="ia-india" role="img" aria-label="Outline map of India" />
        <svg className="ia-arcs" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {shown.map((s) => {
            const d = arc(PLACE[s.country]);
            const width = 1 + (s.count / most) * 6;
            return (
              <g key={s.country} className={`ia-arc${active === s.country ? ' is-on' : ''}`}>
                <path d={d} className="ia-line" strokeWidth={width} />
                <path d={d} className="ia-dots" strokeWidth={Math.max(3, width * 0.8)} />
                <path d={d} className="ia-hit" {...hoverProps(s.country)} />
              </g>
            );
          })}
        </svg>
        {shown.map((s) => {
          const [x, y] = PLACE[s.country].at;
          return (
            <button
              key={s.country}
              type="button"
              className={`ia-node ${x < 50 ? 'is-west' : 'is-east'}${active === s.country ? ' is-on' : ''}`}
              style={{ top: `${y}%`, [x < 50 ? 'left' : 'right']: 0 }}
              aria-pressed={pinned === s.country}
              onClick={() => setPinned((p) => (p === s.country ? null : s.country))}
              onFocus={(e) => { if (e.target.matches(':focus-visible')) setHover(s.country); }}
              onBlur={() => setHover(null)}
              {...hoverProps(s.country)}
            >
              <span>{s.label}</span>
              <b>{s.count}</b>
            </button>
          );
        })}
      </div>

      {/* Stacked in one grid cell, so the tallest sets the height and nothing below moves. */}
      <figcaption className="ia-captions" aria-live="polite">
        <p className={active ? '' : 'is-on'}>
          Line weight: how many of {total} tracked products have that country as their main source.
          These {shown.length} cover {covered}. Hover or tap a country.
        </p>
        {shown.map((s) => (
          <p key={s.country} className={active === s.country ? 'is-on' : ''}>
            <b>{s.country}</b>: main source for {s.count} products. Biggest by import value:{' '}
            <b>{s.top.name}</b>, ${s.top.usdBn} bn a year.
          </p>
        ))}
      </figcaption>
      <p className="ia-note">Modelled estimates. Schematic, not to scale.</p>
    </figure>
  );
}
