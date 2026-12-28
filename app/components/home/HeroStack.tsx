'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { HeroFigure } from './heroFigures';

export interface StackItem {
  slug: string;
  title: string;
  date: string;
  access: 'free' | 'paid';
  cover?: string;
  figure?: HeroFigure;
}

const VISIBLE = 4;
const AUTO_MS = 4000;
const COUNT_MS = 900;

/** Resting place of the card at depth `i` (0 = top). */
const slot = (i: number) => {
  const d = Math.min(i, VISIBLE);
  return [d * 18, d * -7, d * -50, d * 2, i < VISIBLE ? 1 : 0]; // x, y, z, rotate, opacity
};

const restStyle = (i: number) => {
  const [x, y, z, r, o] = slot(i);
  return {
    transform: `translate3d(${x}px, ${y}px, ${z}px) rotate(${r}deg)`,
    opacity: o,
    zIndex: 20 - i,
    visibility: (o ? 'visible' : 'hidden') as 'visible' | 'hidden',
  };
};

type Spring = { p: number; v: number };
const spring = (p: number): Spring => ({ p, v: 0 });
function step(s: Spring, target: number, dt: number, stiffness: number, damping: number) {
  s.v += (stiffness * (target - s.p) - damping * s.v) * dt;
  s.p += s.v * dt;
}

function formatLike(n: number, sample: string) {
  const decimals = sample.split('.')[1]?.length ?? 0;
  return n.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: sample.includes(','),
  });
}

function Figure({ figure, active, animate }: { figure: HeroFigure; active: boolean; animate: boolean }) {
  const [shown, setShown] = useState(figure.value);

  useEffect(() => {
    const end = Number(figure.value.replace(/,/g, ''));
    if (!active || !animate || !Number.isFinite(end)) {
      setShown(figure.value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / COUNT_MS));
      setShown(t < 1 ? formatLike(end * (1 - (1 - t) ** 3), figure.value) : figure.value);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    setShown(formatLike(0, figure.value));
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [figure.value, active, animate]);

  return (
    <p className="hs-figure">
      <span className="hs-num">
        <span aria-hidden="true">{figure.prefix}{shown}{figure.suffix}</span>
        <span className="hs-sr">{figure.prefix}{figure.value}{figure.suffix}</span>
      </span>
      <span className="hs-label">{figure.label}</span>
    </p>
  );
}

/** The newest published reports as a pile of covers; the caption follows the top one. */
export function HeroStack({ items }: { items: StackItem[] }) {
  const n = items.length;
  const [top, setTop] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [byUser, setByUser] = useState(false);

  const root = useRef<HTMLDivElement>(null);
  const pile = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const topRef = useRef(0);
  const leaving = useRef<{ index: number; dir: number } | null>(null);
  const hold = useRef({ hover: false, focus: false });
  const lastChange = useRef(0);
  const press = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const advance = useCallback((dir: number, user: boolean) => {
    if (n < 2 || leaving.current) return;
    setByUser(user);
    lastChange.current = performance.now();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      topRef.current = (topRef.current + 1) % n;
      setTop(topRef.current);
    } else {
      // The frame loop lifts this card clear, then hands the top to the next one.
      leaving.current = { index: topRef.current, dir };
    }
  }, [n]);

  // Still stack: put every card in its resting place.
  useEffect(() => {
    if (!reduced) return;
    leaving.current = null;
    cards.current.forEach((el, i) => el && Object.assign(el.style, restStyle((i - top + n) % n)));
    if (pile.current) pile.current.style.transform = '';
    root.current?.style.setProperty('--sheen', '0');
  }, [reduced, top, n]);

  // Spring physics for the cards and the lean of the whole pile.
  useEffect(() => {
    if (reduced) return;
    const host = root.current;
    const box = pile.current;
    if (!host || !box) return;

    const state = items.map((_, i) => slot((i - topRef.current + n) % n).map(spring));
    const rx = spring(0);
    const ry = spring(0);
    let pointer: { x: number; y: number } | null = null;
    let raf = 0;
    let prev = performance.now();
    let onScreen = true;
    lastChange.current = prev;

    const hero = host.closest('section') ?? host;
    const move = (e: Event) => {
      const p = e as PointerEvent;
      if (p.pointerType === 'touch') return;
      const r = box.getBoundingClientRect();
      const clamp = (v: number) => Math.max(-1, Math.min(1, v));
      pointer = {
        x: clamp((p.clientX - (r.left + r.width / 2)) / 500),
        y: clamp((p.clientY - (r.top + r.height / 2)) / 350),
      };
    };
    const leave = () => { pointer = null; };
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerleave', leave);

    const frame = (now: number) => {
      const dt = Math.min((now - prev) / 1000, 1 / 30);
      prev = now;

      const held = hold.current.hover || hold.current.focus || press.current;
      if (held) lastChange.current = Math.max(lastChange.current, now - AUTO_MS + 1500);
      else if (!leaving.current && now - lastChange.current >= AUTO_MS) advance(-1, false);

      // Lean: towards the cursor, or a slow sway when there is none.
      const tx = pointer ? -pointer.y * 7 : Math.sin(now / 2300) * 1.5;
      const ty = pointer ? pointer.x * 12 : Math.sin(now / 3100) * 3.5;
      step(rx, tx, dt, 90, 12);
      step(ry, ty, dt, 90, 12);
      box.style.transform = `rotateX(${rx.p.toFixed(2)}deg) rotateY(${ry.p.toFixed(2)}deg)`;
      host.style.setProperty('--sheen', (ry.p / 12).toFixed(3));

      const out = leaving.current;
      const width = box.offsetWidth;
      state.forEach((s, i) => {
        const el = cards.current[i];
        if (!el) return;
        const depth = (i - topRef.current + n) % n;
        const isOut = out?.index === i;
        const t = isOut ? [out!.dir * width * 0.42, -26, 30, out!.dir * 6, 1] : slot(depth);
        t.forEach((target, k) => step(s[k], target, dt, isOut ? 260 : 170, isOut ? 28 : 22));
        const [x, y, z, r, o] = s.map((q) => q.p);
        const alpha = Math.max(0, Math.min(1, o));
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotate(${r.toFixed(2)}deg)`;
        el.style.opacity = alpha.toFixed(3);
        el.style.visibility = alpha < 0.01 ? 'hidden' : 'visible';
        el.style.zIndex = String(20 - depth);
      });

      if (out && Math.abs(state[out.index][0].p) > width * 0.34) {
        leaving.current = null;
        lastChange.current = now;
        topRef.current = (out.index + 1) % n;
        setTop(topRef.current);
      }
      raf = requestAnimationFrame(frame);
    };

    const run = () => {
      cancelAnimationFrame(raf);
      if (!onScreen || document.hidden) return;
      prev = performance.now();
      lastChange.current = prev;
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; run(); });
    io.observe(box);
    document.addEventListener('visibilitychange', run);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener('visibilitychange', run);
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', leave);
    };
  }, [reduced, items, n, advance]);

  return (
    <div
      className="hs"
      ref={root}
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') hold.current.hover = true; }}
      onPointerLeave={() => { hold.current.hover = false; }}
      onFocus={(e) => { hold.current.focus = e.target.matches(':focus-visible'); }}
      onBlur={() => { hold.current.focus = false; }}
    >
      <div className="hs-side">
        <div
          className="hs-stage"
          role="button"
          tabIndex={0}
          aria-label="Show the next report cover"
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            // Capture, so a drag released off the stack still ends the press.
            e.currentTarget.setPointerCapture(e.pointerId);
            press.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerUp={(e) => {
            const from = press.current;
            press.current = null;
            if (!from) return;
            const dx = e.clientX - from.x;
            const dy = e.clientY - from.y;
            if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy)) advance(Math.sign(dx), true);
            else if (Math.hypot(dx, dy) < 10) advance(-1, true);
          }}
          onPointerCancel={() => { press.current = null; }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); advance(-1, true); }
          }}
        >
          <div className="hs-pile" ref={pile}>
            {items.map((it, i) => (
              <div
                key={it.slug}
                className="hs-card"
                ref={(el) => { cards.current[i] = el; }}
                style={restStyle(i)}
                aria-hidden="true"
              >
                {it.cover ? (
                  <img
                    src={it.cover}
                    alt=""
                    loading={i === 0 ? 'eager' : 'lazy'}
                    fetchPriority={i === 0 ? 'high' : 'auto'}
                    decoding="async"
                    draggable={false}
                  />
                ) : (
                  <span className="hs-blank">{it.title}</span>
                )}
                <span className="hs-spine" />
                <span className="hs-sheen" />
                <span className="hs-edge" />
              </div>
            ))}
          </div>
        </div>
        {reduced && (
          <button type="button" className="btn-ed btn-ed-ghost hs-next" onClick={() => advance(-1, true)}>
            Next <span className="arr">→</span>
          </button>
        )}
      </div>

      {/* All captions share one grid cell, so the tallest sets the height and nothing jumps. */}
      <div className="hs-captions" aria-live={byUser ? 'polite' : 'off'}>
        {items.map((it, i) => (
          <div key={it.slug} className={`hs-caption${i === top ? ' is-on' : ''}`}>
            <div className="hs-figure-slot">
              {it.figure && <Figure figure={it.figure} active={i === top} animate={!reduced} />}
            </div>
            <p className="hs-meta">
              <span className="hs-tag">{it.access === 'free' ? 'Free' : 'Paid'}</span>
              {it.date}
            </p>
            <Link href={`/reports/${it.slug}/`} className="hs-title">{it.title}</Link>
            <Link href={`/reports/${it.slug}/`} className="btn-ed btn-ed-ghost hs-read" aria-label={`Read: ${it.title}`}>
              Read <span className="arr">→</span>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
