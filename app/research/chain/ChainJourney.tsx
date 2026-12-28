'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { CHAINS, CITIES, STATUS_LABEL, type Layer, type Part, type Status, type Supplier } from './data';
import { MODELS, draw } from './wireframe';
import './chain.css';

const STEP_MS = 4600;
const SUMMARY_MS = 7000;
const ZOOM = 1.9;
const COLOUR: Record<Status, string> = { made: '#1FA98C', started: '#C99A2E', 'not-yet': '#E2703A' };
const IMPORT = '#E2703A';

// Mercator fit of public/maps/india-outline-mask.svg (mainland extremes).
const merc = (lat: number) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
const point = (lat: number, lon: number): [number, number] => [
  99.9 + ((lon - 68.18) / (97.4 - 68.18)) * 800.2,
  45.5 + ((merc(37.09) - merc(lat)) / (merc(37.09) - merc(8.07))) * 872.5,
];
const CENTRE: [number, number] = [430, 500];
// Which way each supplier lies from India, as a point beyond the map edge.
const EDGE: Record<Exclude<Supplier, 'China'>, [number, number]> = { USA: [-260, 230], Japan: [1220, 430] };

interface View { x: number; y: number; s: number }
const WHOLE: View = { x: 0, y: 0, s: 1000 };

/** Where the line from `from` towards `to` leaves the current view. */
function clip(from: [number, number], to: [number, number], v: View): [number, number] {
  const pad = v.s * 0.07;
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  let t = 1;
  if (dx > 0) t = Math.min(t, (v.x + v.s - pad - from[0]) / dx);
  if (dx < 0) t = Math.min(t, (v.x + pad - from[0]) / dx);
  if (dy > 0) t = Math.min(t, (v.y + v.s - pad - from[1]) / dy);
  if (dy < 0) t = Math.min(t, (v.y + pad - from[1]) / dy);
  return [from[0] + dx * t, from[1] + dy * t];
}

const nodeOf = (layer: Layer) => (layer.player ? point(CITIES[layer.player.city].lat, CITIES[layer.player.city].lon) : null);

export function ChainJourney() {
  const [chainAt, setChainAt] = useState(0);
  const chain = CHAINS[chainAt];
  const total = chain.layers.length;
  const [step, setStep] = useState(0); // `total` is the summary
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [seen, setSeen] = useState(false);
  const [byHand, setByHand] = useState(false);
  const [view, setView] = useState<View>(WHOLE);

  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const viewRef = useRef<View>(WHOLE);
  const litRef = useRef<Partial<Record<Part, string>>>({});

  const layer = step < total ? chain.layers[step] : null;
  const present = chain.layers.filter((l) => l.status !== 'not-yet').length;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      setReduced(media.matches);
      if (media.matches) {
        setPlaying(false);
        setStep(total);
      }
    };
    apply();
    media.addEventListener('change', apply);
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.2 });
    if (root.current) io.observe(root.current);
    return () => {
      media.removeEventListener('change', apply);
      io.disconnect();
    };
  }, [total]);

  useEffect(() => {
    if (!playing || !seen) return;
    const id = window.setTimeout(
      () => {
        setByHand(false);
        if (step < total) setStep(step + 1);
        else {
          setStep(0);
          setChainAt((c) => (c + 1) % CHAINS.length);
        }
      },
      step < total ? STEP_MS : SUMMARY_MS,
    );
    return () => window.clearTimeout(id);
  }, [playing, seen, step, total]);

  // Glide the camera: close on the Indian player, otherwise the whole country.
  useEffect(() => {
    const node = layer ? nodeOf(layer) : null;
    const to: View = node ? { s: 1000 / ZOOM, x: node[0] - 500 / ZOOM, y: node[1] - 520 / ZOOM } : WHOLE;
    const from = viewRef.current;
    let raf = 0;
    const began = performance.now();
    const tick = (now: number) => {
      const t = reduced ? 1 : Math.min(1, (now - began) / 1100);
      const e = t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
      const next = { x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e, s: from.s + (to.s - from.s) * e };
      viewRef.current = next;
      setView(next);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [layer, reduced]);

  // Parts light in the colour of their layer; the summary shows every layer at once.
  litRef.current = useMemo(() => {
    const lit: Partial<Record<Part, string>> = {};
    const show = layer ? [layer] : chain.layers.slice(0, -1);
    for (const l of show) for (const p of l.parts) lit[p] = COLOUR[l.status];
    return lit;
  }, [layer, chain]);

  const model = useMemo(() => MODELS[chain.wireframe](), [chain]);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return;
    let raf = 0;
    let time = 0;
    let last = performance.now();
    const paint = (now: number) => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (el.width !== Math.round(w * dpr) || el.height !== Math.round(h * dpr)) {
        el.width = Math.round(w * dpr);
        el.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!reduced) time += Math.min(now - last, 50) / 1000;
      last = now;
      draw(ctx, model, w, h, time, getComputedStyle(el).color, litRef.current);
      if (seen) raf = requestAnimationFrame(paint);
    };
    raf = requestAnimationFrame(paint);
    return () => cancelAnimationFrame(raf);
  }, [model, seen, reduced, step]);

  const go = (to: number) => {
    setByHand(true);
    setStep(to);
  };

  const unit = view.s / 1000; // keeps marks the same size on screen at any zoom
  const shown = layer ? [layer] : chain.layers.filter((l, i) => chain.layers.findIndex((o) => o.from === l.from) === i);
  const path = chain.layers
    .slice(0, step + 1)
    .map(nodeOf)
    .filter((n): n is [number, number] => !!n);
  const nodes = layer ? [layer] : chain.layers.slice(0, -1);

  return (
    <div ref={root} className="chj" role="group" aria-label={`${chain.name} value chain, layer by layer`}>
      <div className="chj-stage">
        <svg className="chj-map" viewBox={`${view.x} ${view.y} ${view.s} ${view.s}`} aria-hidden="true">
          <image className="chj-india" href="/maps/india-outline-mask.svg" x="0" y="0" width="1000" height="1000" />
          {path.length > 1 && (
            <polyline className="chj-path" points={path.map((p) => p.join(',')).join(' ')} style={{ strokeWidth: 1.4 * unit, strokeDasharray: `${6 * unit} ${6 * unit}` }} />
          )}
          {shown.map((l) => {
            if (!l.from) return null;
            const to = nodeOf(l) ?? CENTRE;
            // China comes in from due north, which also keeps its label clear of the wireframe.
            const start = clip(to, l.from === 'China' ? [to[0] + 30, -600] : EDGE[l.from], view);
            const mid = [(start[0] + to[0]) / 2 + (to[1] - start[1]) * 0.12, (start[1] + to[1]) / 2 - (to[0] - start[0]) * 0.12];
            const d = `M${start[0]},${start[1]} Q${mid[0]},${mid[1]} ${to[0]},${to[1]}`;
            const anchor = start[0] > view.x + view.s * 0.75 ? 'end' : start[0] < view.x + view.s * 0.25 ? 'start' : 'middle';
            return (
              <g key={l.from}>
                <path className="chj-supply" d={d} stroke={IMPORT} style={{ strokeWidth: 2.2 * unit, strokeDasharray: `${10 * unit} ${7 * unit}`, ['--dash' as string]: `${-17 * unit}px` }} />
                <text x={start[0]} y={start[1] - 10 * unit} textAnchor={anchor} fill={IMPORT} style={{ fontSize: 30 * unit }}>
                  {l.from}
                </text>
              </g>
            );
          })}
          {layer && !nodeOf(layer) && <circle cx={CENTRE[0]} cy={CENTRE[1]} r={70 * unit} fill={COLOUR[layer.status]} fillOpacity="0.2" />}
          {nodes.map((l) => {
            const n = nodeOf(l);
            if (!n) return null;
            return (
              <g key={l.name}>
                {layer && <circle className="chj-halo" cx={n[0]} cy={n[1]} r={28 * unit} fill={COLOUR[l.status]} />}
                <circle className="chj-node" cx={n[0]} cy={n[1]} r={11 * unit} fill={COLOUR[l.status]} style={{ strokeWidth: 2 * unit }} />
                {layer && l.player && (
                  <text className="chj-player" x={n[0]} y={n[1] + 52 * unit} textAnchor="middle" style={{ fontSize: 28 * unit, strokeWidth: 6 * unit }}>
                    {l.player.name} · {l.player.city}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        <canvas ref={canvas} className="chj-wire" aria-hidden="true" />
      </div>

      <div className="chj-caption" aria-live={byHand || !playing ? 'polite' : 'off'}>
        {layer ? (
          <>
            <p className="chj-kicker">
              {chain.name} chain · Layer {step + 1} of {total}
            </p>
            <p className="chj-name">
              {layer.name}
              <span className="chj-tag" style={{ ['--tone' as string]: COLOUR[layer.status] }}>
                {STATUS_LABEL[layer.status]}
              </span>
            </p>
            <p className="chj-imported">{layer.imported}</p>
            <p className="chj-line">{layer.line}</p>
            <p className="chj-source">
              Source:{' '}
              <a href={layer.source.href} {...(layer.source.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                {layer.source.label}
              </a>
            </p>
          </>
        ) : (
          <>
            <p className="chj-kicker">{chain.name} chain · Summary</p>
            <p className="chj-summary">{chain.summary(present, total)}</p>
            <p className="chj-key">
              {(Object.keys(STATUS_LABEL) as Status[]).map((s) => (
                <span key={s} style={{ ['--tone' as string]: COLOUR[s] }}>
                  {STATUS_LABEL[s]} {chain.layers.filter((l) => l.status === s).length}
                </span>
              ))}
            </p>
            <p className="chj-source">Import shares are estimates. As of December 2026.</p>
          </>
        )}
      </div>

      <div className="chj-controls">
        <button type="button" className="chj-btn" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause' : 'Play'}>
          {playing ? '❚❚' : '▶'}
        </button>
        <div className="chj-bar">
          {chain.layers.map((l, i) => (
            <button key={l.name} type="button" className={`chj-seg${i <= step ? ' is-done' : ''}`} style={{ ['--tone' as string]: COLOUR[l.status] }} aria-label={`Layer ${i + 1}: ${l.name}, ${STATUS_LABEL[l.status]}`} aria-current={i === step} onClick={() => go(i)}>
              <i />
            </button>
          ))}
        </div>
        <button type="button" className="chj-btn" onClick={() => go((step + 1) % (total + 1))} aria-label="Next">
          ›
        </button>
      </div>
    </div>
  );
}
