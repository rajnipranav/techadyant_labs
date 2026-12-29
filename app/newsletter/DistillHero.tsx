'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Newsletter } from '../components/Newsletter';
import type { DistillDot } from './distill-data';
import './distill.css';

const LOOP = 19_000;
const GOLD = '#e9c46a';
const INDEX_MEANING = 'How much of the value in five strategic sectors India captures, not just hosts (0 to 100).';

type Tip = { x: number; y: number; title: string; sector: string } | null;

const rand = (i: number, salt: number) => {
  const v = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const clamp = (t: number) => Math.max(0, Math.min(1, t));

export default function DistillHero({ kept, noise, monthCount, monthName, index, card }: {
  kept: DistillDot[];
  noise: DistillDot[];
  monthCount: number;
  monthName: string;
  index: number;
  card: { href: string; no: string; month: string; title: string };
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const router = useRouter();
  const [tip, setTip] = useState<Tip>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mono = getComputedStyle(canvas).getPropertyValue('--font-jetbrains').trim();
    const family = mono ? `${mono}, monospace` : 'ui-monospace, monospace';

    let W = 0, H = 0, raf = 0, clock = 0, last = 0;
    let visible = false;
    let hover: { dot: DistillDot; gold: boolean } | null = null;
    let drawn: { x: number; y: number; dot: DistillDot; gold: boolean }[] = [];

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const circle = (x: number, y: number, r: number, colour: string, alpha: number) => {
      ctx.globalAlpha = alpha;
      ctx.fillStyle = colour;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
    };

    const draw = (t: number) => {
      drawn = [];
      ctx.clearRect(0, 0, W, H);
      const top = 12, neck = H * 0.47, mid = W / 2;
      const rows = Math.ceil(kept.length / 2);
      const gridTop = neck + 36, rowH = (H - gridTop - 16) / Math.max(1, rows - 1 || 1);
      // Fade everything out at the end of a loop.
      const out = still.matches ? 1 : 1 - clamp((t - (LOOP - 900)) / 900);

      ctx.strokeStyle = '#27405e';
      ctx.lineWidth = 1.2;
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(mid + side * (W / 2 - 14), top + 18);
        ctx.bezierCurveTo(mid + side * (W / 2 - 40), neck * 0.72, mid + side * 26, neck * 0.7, mid + side * 16, neck + 8);
        ctx.stroke();
      }

      const fall = (i: number, p: number) => {
        const x0 = 24 + rand(i, 1) * (W - 48);
        const q = ease(p);
        const pinch = q ** 2.2;
        return [x0 + (mid + (rand(i, 2) - 0.5) * 18 - x0) * pinch, top + (neck - top) * q] as const;
      };

      noise.forEach((dot, i) => {
        if (still.matches) return;
        const p = (t - rand(i, 3) * 6500) / 3200;
        if (p < 0 || p > 1.12) return;
        const [x, y] = fall(i, clamp(p));
        const fade = 1 - clamp((p - 0.82) / 0.3);
        circle(x, y, 3, dot.colour, 0.85 * fade * out);
        if (fade > 0.3) drawn.push({ x, y, dot, gold: false });
      });

      const pos = kept.map((_, i) => {
        const col = i % 2, row = Math.floor(i / 2);
        return [col === 0 ? 14 : mid + 8, gridTop + row * rowH] as const;
      });
      const at = kept.map((dot, i) => {
        const start = 1200 + i * 700;
        const p = still.matches ? 2 : (t - start) / 3200;
        if (p < 0) return null;
        if (p <= 1) { const [x, y] = fall(1000 + i, p); return { x, y, p, dot }; }
        const q = ease(clamp((p - 1) / 0.35));
        const [nx, ny] = fall(1000 + i, 1);
        return { x: nx + (pos[i][0] - nx) * q, y: ny + (pos[i][1] - ny) * q, p, dot };
      });

      // Faint line joining the settled points: down one column, under the grid, up the other,
      // so it never crosses a label.
      ctx.strokeStyle = GOLD;
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.3 * out;
      const done = (i: number) => at[i] && at[i]!.p >= 1.35;
      const left = kept.map((_, i) => i).filter((i) => i % 2 === 0 && done(i));
      const right = kept.map((_, i) => i).filter((i) => i % 2 === 1 && done(i)).reverse();
      ctx.beginPath();
      left.forEach((i, k) => (k ? ctx.lineTo(at[i]!.x, at[i]!.y) : ctx.moveTo(at[i]!.x, at[i]!.y)));
      if (left.length + right.length === kept.length && left.length && right.length) {
        ctx.lineTo(pos[0][0], H - 2);
        ctx.lineTo(pos[1][0], H - 2);
      } else if (right.length) ctx.moveTo(at[right[0]]!.x, at[right[0]]!.y);
      right.forEach((i) => ctx.lineTo(at[i]!.x, at[i]!.y));
      ctx.stroke();
      ctx.globalAlpha = 1;

      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      ctx.font = `600 ${W < 360 ? 9.5 : 11.5}px ${family}`;
      let settled = 0;
      at.forEach((a) => {
        if (!a) return;
        const gold = a.p >= 0.85;
        circle(a.x, a.y, gold ? 5 : 3.2, gold ? GOLD : a.dot.colour, out);
        drawn.push({ x: a.x, y: a.y, dot: a.dot, gold });
        if (a.p >= 1.35) {
          settled++;
          ctx.globalAlpha = clamp((a.p - 1.35) / 0.2) * out;
          ctx.fillStyle = '#e8eef7';
          ctx.fillText(a.dot.label, a.x + 11, a.y, W / 2 - 28);
          ctx.globalAlpha = 1;
        }
      });
      if (settled === kept.length) setReady(true);
    };

    const loop = (now: number) => {
      // Hold the frame while a point is hovered, so it can be read and clicked.
      if (!hover) clock = (clock + Math.min(64, now - last)) % LOOP;
      last = now;
      draw(clock);
      raf = requestAnimationFrame(loop);
    };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    const sync = () => {
      if (still.matches) { stop(); draw(0); setReady(true); return; }
      if (visible && !document.hidden) {
        if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
      } else stop();
    };

    const hit = (e: MouseEvent) => {
      const box = canvas.getBoundingClientRect();
      const mx = e.clientX - box.left, my = e.clientY - box.top;
      let best: (typeof drawn)[number] | null = null, bestD = 13 * 13;
      for (const d of drawn) {
        // A settled gold point can also be picked by its label.
        const onLabel = d.gold && mx > d.x && mx < d.x + W / 2 - 20 && Math.abs(my - d.y) < 9;
        const dist = onLabel ? 0 : (d.x - mx) ** 2 + (d.y - my) ** 2;
        if (dist < bestD) { best = d; bestD = dist; }
      }
      return best;
    };
    const onMove = (e: MouseEvent) => {
      const d = hit(e);
      hover = d;
      canvas.style.cursor = d?.gold && d.dot.slug ? 'pointer' : 'default';
      setTip(d ? { x: Math.min(Math.max(d.x, 110), W - 110), y: d.y, title: d.dot.title, sector: d.dot.sector } : null);
    };
    const onLeave = () => { hover = null; setTip(null); };
    const onClick = (e: MouseEvent) => {
      const d = hit(e);
      if (d?.gold && d.dot.slug) router.push(`/signals/${d.dot.slug}/`);
    };

    size();
    draw(clock);
    const ro = new ResizeObserver(() => { size(); draw(clock); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); });
    io.observe(canvas);
    document.addEventListener('visibilitychange', sync);
    still.addEventListener('change', sync);
    canvas.addEventListener('mousemove', onMove);
    canvas.addEventListener('mouseleave', onLeave);
    canvas.addEventListener('click', onClick);
    return () => {
      stop(); ro.disconnect(); io.disconnect();
      document.removeEventListener('visibilitychange', sync);
      still.removeEventListener('change', sync);
      canvas.removeEventListener('mousemove', onMove);
      canvas.removeEventListener('mouseleave', onLeave);
      canvas.removeEventListener('click', onClick);
    };
  }, [kept, noise, router]);

  const summary = `${monthCount} signals dated ${monthName}; ${kept.length} signals cited in ${card.no} are kept.`;

  return (
    <div className="dh-panel">
      <dl className="dh-counts">
        <div><dt>{monthName} signals</dt><dd>{monthCount}</dd></div>
        <div><dt>Cited in the issue</dt><dd className="dh-gold">{kept.length}</dd></div>
      </dl>
      <div className="dh-stage">
        <canvas ref={canvasRef} role="img" aria-label={summary} />
        {tip && (
          <div className="dh-tip" style={{ left: tip.x, top: tip.y }}>
            <span>{tip.sector}</span>{tip.title}
          </div>
        )}
      </div>
      <ul className="dh-sr">
        {kept.filter((k) => k.slug).map((k) => <li key={k.slug}><Link href={`/signals/${k.slug}/`}>{k.title}</Link></li>)}
      </ul>
      <div className={ready ? 'dh-card on' : 'dh-card'}>
        <div className="dh-card-top">
          <Link href={card.href} className="dh-issue">
            <span>{card.no} · {card.month}</span>
            <strong>{card.title} →</strong>
          </Link>
          <span className="dh-index" tabIndex={0} aria-label={`Sanket Index ${index}. ${INDEX_MEANING}`}>
            <b>{index}</b><small>Sanket Index ⓘ</small>
            <em aria-hidden="true">{INDEX_MEANING}</em>
          </span>
        </div>
        <p>Get the next issue by email</p>
        <Newsletter source="sanket-hero" compact />
      </div>
    </div>
  );
}
