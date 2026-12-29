'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { RadarContact, RadarPoint, RadarSector } from './radar-data';
import './radar.css';

const TURN = 7000; // ms per sweep
const FADE = 3000; // ms a dot stays bright after the arm passes
const WINDOW = 84; // days: the page's 12-week window
const TAU = Math.PI * 2;
const TOP = -Math.PI / 2;
const TEAL = '56,214,170';
const AMBER = '233,180,76';

/** Stable 0..1 value per signal, so dots do not move between visits. */
function hash(str: string, salt: number) {
  let h = 2166136261 ^ salt;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return ((h >>> 0) % 10000) / 10000;
}

export default function SignalRadar({ sectors, points, contacts, total }: {
  sectors: RadarSector[];
  points: RadarPoint[];
  contacts: RadarContact[];
  total: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const router = useRouter();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const wedge = TAU / Math.max(1, sectors.length);
    const contactSet = new Set(contacts.map((c) => c.point));

    // Polar position of each dot: newer signals nearer the centre, older than 12 weeks on the rim band.
    const polar = points.map((p) => ({
      a: TOP + p.g * wedge + wedge * (0.07 + 0.86 * hash(p.no + p.slug, 1)),
      r: p.age < WINDOW
        ? 0.13 + 0.74 * (p.age / WINDOW) + 0.03 * (hash(p.no + p.slug, 2) - 0.5)
        : 0.9 + 0.09 * hash(p.no + p.slug, 3),
    }));

    // A canvas font string cannot hold var(), so resolve the site's mono face first.
    const mono = getComputedStyle(canvas).getPropertyValue('--font-jetbrains').trim();
    const family = mono ? `${mono}, monospace` : 'ui-monospace, monospace';
    let W = 0, cx = 0, cy = 0, R = 0, raf = 0, t0 = 0, shown = -1;
    let visible = false;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(W * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = cy = W / 2;
      R = W / 2 - Math.max(40, W * 0.1);
    };

    const xy = (i: number) => [cx + Math.cos(polar[i].a) * polar[i].r * R, cy + Math.sin(polar[i].a) * polar[i].r * R] as const;

    const draw = (now: number) => {
      const isStill = still.matches;
      const el = isStill ? 0 : now - t0;
      const arm = TOP + ((el % TURN) / TURN) * TAU;
      const pick = contacts.length ? (isStill ? 0 : Math.floor(el / TURN) % contacts.length) : -1;
      if (pick !== shown && pick >= 0) { shown = pick; setActive(pick); }
      ctx.clearRect(0, 0, W, W);

      ctx.lineWidth = 1;
      ctx.strokeStyle = '#1c2f45';
      for (let k = 1; k <= 4; k++) { ctx.beginPath(); ctx.arc(cx, cy, (R * k) / 4, 0, TAU); ctx.stroke(); }
      for (let k = 0; k < sectors.length; k++) {
        const a = TOP + k * wedge;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); ctx.stroke();
      }

      ctx.font = `600 ${W < 360 ? 9.5 : 11}px ${family}`;
      ctx.fillStyle = '#8ea3bd';
      ctx.textBaseline = 'middle';
      sectors.forEach((s, k) => {
        const a = TOP + (k + 0.5) * wedge;
        const c = Math.cos(a);
        ctx.textAlign = Math.abs(c) < 0.25 ? 'center' : c > 0 ? 'left' : 'right';
        ctx.fillText(s.short, cx + c * (R + 7), cy + Math.sin(a) * (R + 11));
      });

      if (!isStill) {
        for (let k = 0; k < 14; k++) {
          ctx.beginPath(); ctx.moveTo(cx, cy);
          ctx.arc(cx, cy, R, arm - (k + 1) * 0.06, arm - k * 0.06);
          ctx.closePath();
          ctx.fillStyle = `rgba(${TEAL},${0.2 * (1 - k / 14)})`;
          ctx.fill();
        }
        ctx.strokeStyle = `rgba(${TEAL},0.85)`;
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(arm) * R, cy + Math.sin(arm) * R); ctx.stroke();
      }

      const scale = Math.max(0.7, Math.min(1, W / 480));
      for (let i = 0; i < points.length; i++) {
        let alpha = 0.95;
        if (!isStill) {
          const behind = (((arm - polar[i].a) % TAU) + TAU) % TAU;
          const since = (behind / TAU) * TURN;
          // Not yet swept on the first turn: stay dim.
          const lit = el < since ? 0 : Math.max(0, 1 - since / FADE);
          alpha = 0.28 + 0.72 * lit;
        }
        const [x, y] = xy(i);
        ctx.fillStyle = `rgba(${contactSet.has(i) ? AMBER : TEAL},${contactSet.has(i) ? Math.max(alpha, 0.6) : alpha})`;
        ctx.beginPath(); ctx.arc(x, y, (3.3 - 1.7 * polar[i].r) * scale, 0, TAU); ctx.fill();
      }

      if (pick >= 0) {
        const [x, y] = xy(contacts[pick].point);
        ctx.fillStyle = `rgb(${AMBER})`;
        ctx.beginPath(); ctx.arc(x, y, 4.5 * scale, 0, TAU); ctx.fill();
        const q = isStill ? 0.35 : (el % 1800) / 1800;
        ctx.strokeStyle = `rgba(${AMBER},${1 - q})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(x, y, 6 + q * 22 * scale, 0, TAU); ctx.stroke();
      }
    };

    const loop = (now: number) => { draw(now); raf = requestAnimationFrame(loop); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    const sync = () => {
      if (still.matches) { stop(); draw(0); return; }
      if (visible && !document.hidden) {
        if (!raf) { if (!t0) t0 = performance.now(); raf = requestAnimationFrame(loop); }
      } else stop();
    };

    const hit = (e: MouseEvent) => {
      const box = canvas.getBoundingClientRect();
      const mx = e.clientX - box.left, my = e.clientY - box.top;
      let best = -1, bestD = 12 * 12;
      for (let i = 0; i < points.length; i++) {
        if (!points[i].slug) continue;
        const [x, y] = xy(i);
        const d = (x - mx) ** 2 + (y - my) ** 2;
        if (d < bestD) { best = i; bestD = d; }
      }
      return best;
    };
    const onMove = (e: MouseEvent) => {
      const i = hit(e);
      canvas.style.cursor = i >= 0 ? 'pointer' : 'default';
      canvas.title = i >= 0 ? `${points[i].no} · ${sectors[points[i].g].label} · ${points[i].date}` : '';
    };
    const onClick = (e: MouseEvent) => {
      const i = hit(e);
      if (i >= 0) router.push(`/signals/${points[i].slug}/`);
    };

    size();
    draw(0);
    const ro = new ResizeObserver(() => { size(); draw(raf ? performance.now() : 0); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); });
    io.observe(canvas);
    document.addEventListener('visibilitychange', sync);
    still.addEventListener('change', sync);
    canvas.addEventListener('mousemove', onMove);
    canvas.addEventListener('click', onClick);
    return () => {
      stop(); ro.disconnect(); io.disconnect();
      document.removeEventListener('visibilitychange', sync);
      still.removeEventListener('change', sync);
      canvas.removeEventListener('mousemove', onMove);
      canvas.removeEventListener('click', onClick);
    };
  }, [sectors, points, contacts, router]);

  const c = contacts[active];
  const p = c ? points[c.point] : undefined;
  const summary = `Signal radar: ${total} signals in ${sectors.length} sectors. ${sectors.map((s) => `${s.label} ${s.count}`).join(', ')}. Newer signals sit nearer the centre.`;

  return (
    <>
      <div className="sr-scope">
        <canvas ref={canvasRef} role="img" aria-label={summary} />
      </div>
      <div className="sr-data">
        <dl className="sr-counts">
          <div><dt>Signals</dt><dd>{total}</dd></div>
          <div><dt>Sectors</dt><dd>{sectors.length}</dd></div>
          <div><dt>Week window</dt><dd>{WINDOW / 7}</dd></div>
        </dl>
        {c && p && (
          <Link href={`/signals/${p.slug}/`} className="sr-contact">
            <span className="sr-contact-head">Contact · {p.no} · {c.dateLabel}</span>
            <span className="sr-contact-sector">{sectors[p.g].label}</span>
            <span className="sr-contact-title">{c.title}</span>
          </Link>
        )}
      </div>
    </>
  );
}
