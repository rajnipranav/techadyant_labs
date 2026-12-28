'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import './cover-ring.css';

export interface RingReport {
  slug: string;
  title: string;
  cover?: string;
  accent: string;
  finding: string;
}

const SLOTS = 12;
const REST_TILT = 9; // degrees the camera looks down
const START_TILT = -5;
const AUTO_SPEED = -6; // degrees per second
const RESUME_MS = 2500;
const FLING = 45; // a release slower than this (deg/s) snaps straight away

const mod = (n: number, m: number) => ((n % m) + m) % m;

function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function Face({ report, eager, back }: { report: RingReport; eager: boolean; back?: boolean }) {
  return (
    <div className={`cr-face${back ? ' is-back' : ''}`} style={{ ['--accent' as string]: report.accent }}>
      {report.cover ? (
        <img src={report.cover} alt="" draggable={false} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      ) : (
        <span className="cr-typeset">{report.title}</span>
      )}
    </div>
  );
}

export function CoverRing({ reports }: { reports: RingReport[] }) {
  const slots = Math.min(SLOTS, reports.length);
  const step = 360 / Math.max(slots, 1);

  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wake = useRef<() => void>(() => {});

  // Shuffled after mount, so every page load gets its own order.
  const [order, setOrder] = useState<RingReport[]>([]);
  // For each slot, its position in the endless run of reports.
  const [places, setPlaces] = useState<number[]>([]);
  const [front, setFront] = useState(0);
  const [open, setOpen] = useState(false);
  const [byHand, setByHand] = useState(false);

  const m = useRef({
    rot: 0,
    vel: 0,
    target: null as number | null,
    tilt: START_TILT,
    idleUntil: 0,
    dragging: false,
    hover: false,
    focus: false,
    open: false,
    seen: false,
    reduced: false,
    radius: 0,
    places: [] as number[],
    front: 0,
    openOnArrive: false,
  });

  useEffect(() => setOrder(shuffle(reports)), [reports]);

  const show = (value: boolean) => {
    m.current.open = value;
    m.current.openOnArrive = false;
    if (!value) m.current.idleUntil = performance.now() + RESUME_MS;
    setOpen(value);
    wake.current();
  };

  /** Turn the ring so the cover at `place` faces the reader. */
  const goTo = (place: number, thenOpen = false) => {
    const s = m.current;
    s.target = -place * step;
    s.vel = 0;
    s.openOnArrive = thenOpen;
    setByHand(true);
    wake.current();
  };

  useEffect(() => {
    const stage = stageRef.current;
    const ring = ringRef.current;
    if (!stage || !ring || !order.length) return;
    const s = m.current;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    s.reduced = media.matches;
    if (s.reduced) s.tilt = REST_TILT;

    const size = () => {
      const width = stage.clientWidth;
      const card = Math.round(Math.min(164, width / 3.7));
      s.radius = card * 2.05;
      stage.style.setProperty('--w', `${card}px`);
      stage.style.perspective = `${s.radius * 3.4}px`;
      wake.current();
    };

    const paint = () => {
      ring.style.transform = `translateZ(${-s.radius}px) rotateX(${-s.tilt}deg) translateZ(${s.radius}px)`;
      const next: number[] = [];
      for (let i = 0; i < slots; i++) {
        const angle = i * step + s.rot;
        // A slot takes the next report as it passes directly behind the ring.
        const turns = Math.floor((angle + 180) / 360);
        next.push(i - turns * slots);
        const el = cardRefs.current[i];
        if (!el) continue;
        const a = angle - turns * 360;
        el.style.transform = `translateZ(${-s.radius}px) rotateY(${a}deg) translateZ(${s.radius}px)`;
        el.style.setProperty('--shade', (((1 - Math.cos((a * Math.PI) / 180)) / 2) * 0.82).toFixed(3));
      }
      if (next.some((p, i) => p !== s.places[i])) {
        s.places = next;
        setPlaces(next);
      }
      const f = Math.round(-s.rot / step);
      if (f !== s.front) {
        s.front = f;
        setFront(f);
      }
    };

    let raf = 0;
    let last = 0;
    const tick = (now: number) => {
      raf = 0;
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
      last = now;
      let busy = false;

      if (s.tilt < REST_TILT && s.seen) {
        s.tilt = Math.min(REST_TILT, s.tilt + (REST_TILT + 0.6 - s.tilt) * dt * 2.4);
        busy = true;
      }

      if (s.dragging) {
        busy = true;
      } else if (s.target !== null) {
        const gap = s.target - s.rot;
        if (s.reduced || Math.abs(gap) < 0.15) {
          s.rot = s.target;
          s.target = null;
          s.idleUntil = now + RESUME_MS;
          if (s.openOnArrive) {
            s.openOnArrive = false;
            s.open = true;
            setOpen(true);
          }
        } else {
          s.rot += gap * Math.min(1, dt * 9);
        }
        busy = true;
      } else if (Math.abs(s.vel) > 0) {
        s.rot += s.vel * dt;
        s.vel *= Math.exp(-2.2 * dt);
        if (Math.abs(s.vel) < FLING) {
          s.target = Math.round(s.rot / step) * step;
          s.vel = 0;
        }
        busy = true;
      } else if (!s.reduced && !s.open && !s.hover && !s.focus && s.seen) {
        if (now >= s.idleUntil) {
          s.rot += AUTO_SPEED * dt;
          setByHand(false);
        }
        busy = true;
      }

      paint();
      if (busy) raf = requestAnimationFrame(tick);
      else last = 0;
    };
    wake.current = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(size);
    ro.observe(stage);
    const io = new IntersectionObserver(
      ([entry]) => {
        s.seen = entry.isIntersecting;
        if (s.seen) wake.current();
      },
      { threshold: 0.25 },
    );
    io.observe(stage);
    const onMotion = () => {
      s.reduced = media.matches;
      if (s.reduced) {
        s.vel = 0;
        s.tilt = REST_TILT;
        s.target = Math.round(s.rot / step) * step;
      }
      wake.current();
    };
    media.addEventListener('change', onMotion);
    size();

    // Drag to spin; a press that does not move is a tap.
    let start: { x: number; rot: number; el: Element } | null = null;
    let samples: { x: number; t: number }[] = [];
    const perPx = () => 150 / stage.clientWidth;

    const down = (e: PointerEvent) => {
      if (e.button !== 0 || (e.target as Element).closest('a')) return;
      s.vel = 0;
      s.target = null;
      s.openOnArrive = false;
      s.dragging = true;
      start = { x: e.clientX, rot: s.rot, el: e.target as Element };
      samples = [{ x: e.clientX, t: e.timeStamp }];
      wake.current();
    };
    let moved = false;
    const move = (e: PointerEvent) => {
      if (!start) return;
      const dx = e.clientX - start.x;
      if (!moved && Math.abs(dx) < 6) return;
      if (!moved) {
        moved = true;
        stage.setPointerCapture(e.pointerId);
        stage.classList.add('is-dragging');
        setByHand(true);
        if (s.open) {
          s.open = false;
          setOpen(false);
        }
      }
      s.rot = start.rot + dx * perPx();
      samples.push({ x: e.clientX, t: e.timeStamp });
      while (samples.length > 2 && e.timeStamp - samples[0].t > 90) samples.shift();
    };
    const end = (e: PointerEvent) => {
      if (!start) return;
      const tapped = start.el;
      start = null;
      s.dragging = false;
      s.idleUntil = performance.now() + RESUME_MS;
      stage.classList.remove('is-dragging');
      if (moved) {
        moved = false;
        const first = samples[0];
        const ms = e.timeStamp - first.t;
        const vel = ms > 0 && ms < 160 ? ((e.clientX - first.x) / ms) * 1000 * perPx() : 0;
        if (!s.reduced && Math.abs(vel) >= FLING) s.vel = Math.max(-540, Math.min(540, vel));
        else s.target = Math.round(s.rot / step) * step;
      } else if (e.type === 'pointerup') {
        if (s.open) {
          show(false);
        } else {
          const card = tapped.closest<HTMLElement>('[data-slot]');
          if (card) {
            const place = s.places[Number(card.dataset.slot)];
            goTo(place, Math.abs(place * step + s.rot) < step / 2);
          }
        }
      } else {
        s.target = Math.round(s.rot / step) * step;
      }
      wake.current();
    };
    stage.addEventListener('pointerdown', down);
    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerup', end);
    stage.addEventListener('pointercancel', end);

    return () => {
      cancelAnimationFrame(raf);
      wake.current = () => {};
      ro.disconnect();
      io.disconnect();
      media.removeEventListener('change', onMotion);
      stage.removeEventListener('pointerdown', down);
      stage.removeEventListener('pointermove', move);
      stage.removeEventListener('pointerup', end);
      stage.removeEventListener('pointercancel', end);
    };
    // show and goTo only touch refs and state setters.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [order, slots, step]);

  // The cards mount after the first paint pass; place them once they exist.
  useEffect(() => wake.current(), [places]);

  const at = (place: number) => order[mod(place, order.length)];
  const current = order.length ? at(front) : null;

  const onKeyDown = (e: React.KeyboardEvent) => {
    const s = m.current;
    const here = s.target !== null ? Math.round(-s.target / step) : s.front;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      if (s.open) show(false);
      goTo(here + (e.key === 'ArrowRight' ? 1 : -1));
    } else if (e.key === 'Escape' && s.open) {
      show(false);
      stageRef.current?.focus();
    } else if ((e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget) {
      e.preventDefault();
      if (s.open) show(false);
      else goTo(here, true);
    }
  };

  return (
    <div className="cr">
      <div
        ref={stageRef}
        className={`cr-stage${open ? ' is-open' : ''}`}
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label="Published report covers. Left and right arrows turn the ring; Enter opens the front cover."
        onKeyDown={onKeyDown}
        onFocus={(e) => {
          m.current.focus = e.target.matches(':focus-visible');
        }}
        onBlur={() => {
          m.current.focus = false;
          wake.current();
        }}
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') m.current.hover = true;
        }}
        onPointerLeave={() => {
          m.current.hover = false;
          wake.current();
        }}
      >
        <div ref={ringRef} className="cr-ring" aria-hidden="true">
          {order.length > 0 &&
            Array.from({ length: slots }, (_, i) => {
              const place = places[i];
              if (place === undefined) return null;
              const report = at(place);
              const eager = Math.abs(place - front) <= 2;
              return (
                <div
                  key={i}
                  data-slot={i}
                  className={`cr-card${open && place === front ? ' is-lifted' : ''}`}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                >
                  <Face key={`f-${report.slug}`} report={report} eager={eager} />
                  <Face key={`b-${report.slug}`} report={report} eager={eager} back />
                </div>
              );
            })}
        </div>

        {open && current && (
          <div className="cr-book">
            <div className="cr-page">
              <p className="cr-page-title">{current.title}</p>
              {current.finding && <p className="cr-finding">{current.finding}</p>}
              <Link className="cr-read" href={`/reports/${current.slug}/`}>
                Read the report <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="cr-lid" aria-hidden="true">
              <Face report={current} eager />
              <div className="cr-flyleaf" />
            </div>
          </div>
        )}
      </div>
      <p className="cr-title" aria-live={byHand ? 'polite' : 'off'} title={current?.title}>
        {current?.title ?? ' '}
      </p>
    </div>
  );
}
