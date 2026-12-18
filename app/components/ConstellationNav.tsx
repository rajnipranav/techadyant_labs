'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import './constellation-nav.css';

/**
 * ConstellationNav: one shared, config-driven "constellation" navigator. A glowing core with
 * nodes orbiting it; hovering a node shows a card, clicking opens its page. A node is a link
 * only once its page is live ("link-on-ship"); nodes without `href` stay hover-only, so there
 * are no broken links or thin pages.
 *
 * Each page passes only its own config (plain, serialisable data), e.g.
 *   app/research/programmes/gati-shakti-constellation.ts
 *   app/corridors/corridors-constellation.ts
 * The drawing, animation, hover card and click handling live here once.
 */

export type ConstellationIcon =
  | 'rail' | 'road' | 'port' | 'wave' | 'air' | 'transit' | 'bolt' | 'signal' | 'box' | 'zone';

export type ConstellationNode = {
  /** Stable key. */
  id: string;
  /** Name on the hover card and in the link grid. */
  title: string;
  /** Label drawn beside the node (upper-cased). Defaults to `title`. */
  label?: string;
  /** Shorter label used only when the full label would run off the stage. */
  short?: string;
  color: string;
  /** 'solid' = filled node (larger, two pulses); 'ring' = outlined node (smaller, one pulse). */
  kind: 'solid' | 'ring';
  /** Line icon drawn inside the node. */
  icon?: ConstellationIcon;
  /** Short text drawn inside the node instead of an icon (e.g. a rank). */
  mark?: string;
  /** Small coloured line above the title on the hover card. */
  kicker: string;
  /** One-line role on the hover card and in the link grid. */
  role: string;
  /** Set only when the target page is live. */
  href?: string;
};

export type ConstellationConfig = {
  ariaLabel: string;
  eyebrow: string;
  core: {
    /** Text inside the core orb, one entry per line. */
    lines: string[];
    /** Two caption lines under the core: [gold, grey]. */
    caption: [string, string];
    kicker: string;
    title: string;
    role: string;
  };
  nodes: ConstellationNode[];
  hint: string;
  legend: { label: string; color: string; kind: 'solid' | 'ring' }[];
  /** Hover-card footer for a node with / without a live page. */
  openLabel: string;
  pendingLabel: string;
  /** Show the link grid under the stage (one card per node). Omit to hide it. */
  links?: { ariaLabel: string };
};

const CORE = '#F3C969';
const MONO = "ui-monospace, Menlo, Consolas, 'Courier New', monospace";
const SERIF = "var(--font-source-serif, Georgia), Georgia, serif";

function hex(c: string, a: number): string {
  const r = parseInt(c.slice(1, 3), 16), g = parseInt(c.slice(3, 5), 16), b = parseInt(c.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${a})`;
}

export default function ConstellationNav({ config, inline = false }: { config: ConstellationConfig; inline?: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const tipK = useRef<HTMLDivElement>(null);
  const tipT = useRef<HTMLDivElement>(null);
  const tipR = useRef<HTMLDivElement>(null);
  const tipGo = useRef<HTMLDivElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const routerRef = useRef(router);
  routerRef.current = router;
  const configRef = useRef(config);
  configRef.current = config;

  useEffect(() => {
    const stage = stageRef.current, cv = canvasRef.current, tip = tipRef.current;
    const labelsEl = labelsRef.current;
    if (!stage || !cv || !tip || !labelsEl) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const c2 = ctx;
    const cfg = configRef.current;
    const nodes = cfg.nodes;
    const REDUCED = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion:reduce)').matches;

    let W = 0, H = 0, cx = 0, cy = 0, RX = 0, RY = 0, coreR = 0;
    let stars: { x: number; y: number; r: number; p: number; sp: number }[] = [];
    let hover = -1;
    const pointer = { x: -999, y: -999, inside: false };
    let raf = 0;
    // Node labels are HTML spans (crisp text, whole-pixel transforms), created once.
    const arrowFor = (nd: ConstellationNode) => (nd.href ? ' ↗' : '');
    const fullText = nodes.map((nd) => (nd.label ?? nd.title).toUpperCase() + arrowFor(nd));
    const shortText = nodes.map((nd) => (nd.short ? nd.short.toUpperCase() + arrowFor(nd) : null));
    const lblW = nodes.map(() => ({ full: 0, short: 0 }));
    let lblH = 14;
    const lbls = nodes.map((nd, i) => {
      const el = document.createElement('span');
      el.className = 'cnav-lbl'; el.style.color = nd.color; el.textContent = fullText[i];
      labelsEl.appendChild(el); return el;
    });
    const lblState = nodes.map(() => ({ short: false, op: -1 }));
    const t0 = performance.now();

    function buildStars() {
      stars = [];
      const n = Math.min(120, Math.round((W * H) / 14000));
      for (let i = 0; i < n; i++) stars.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.3 + 0.2, p: Math.random() * 6.283, sp: Math.random() * 0.9 + 0.3 });
    }
    function resize() {
      const r = stage!.getBoundingClientRect();
      W = r.width; H = r.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv!.width = Math.round(W * dpr); cv!.height = Math.round(H * dpr);
      c2.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = W / 2; cy = H * 0.47;
      const mobile = W < 620;
      RX = Math.min(W * 0.31, mobile ? W * 0.4 : 410);
      RY = Math.min(H * 0.34, mobile ? H * 0.32 : 285);
      coreR = mobile ? 30 : 40;
      // Measure each label (full and short form) at the current font size.
      const fs = mobile ? 10 : 11.5;
      for (let i = 0; i < lbls.length; i++) {
        const el = lbls[i]; el.style.fontSize = fs + 'px';
        el.textContent = fullText[i]; lblW[i].full = el.offsetWidth;
        const st = shortText[i];
        if (st) { el.textContent = st; lblW[i].short = el.offsetWidth; }
        el.textContent = fullText[i]; lblState[i].short = false;
        lblH = el.offsetHeight || lblH;
      }
      buildStars();
    }
    function nodePos(i: number, t: number) {
      const base = -Math.PI / 2 + (i / nodes.length) * Math.PI * 2;
      const ang = base + (REDUCED ? 0 : Math.sin(t * 0.00006 + i) * 0.012) + (REDUCED ? 0 : t * 0.000028);
      const bob = REDUCED ? 0 : Math.sin(t * 0.0013 + i * 1.7) * 3;
      return { x: cx + Math.cos(ang) * (RX + bob), y: cy + Math.sin(ang) * (RY + bob), ang };
    }
    function ctrl(nx: number, ny: number) {
      const mx = (cx + nx) / 2, my = (cy + ny) / 2;
      const dx = nx - cx, dy = ny - cy, L = Math.hypot(dx, dy) || 1;
      const bow = Math.min(L * 0.12, 34);
      return { x: mx + (-dy / L) * bow, y: my + (dx / L) * bow };
    }
    function qpt(ax: number, ay: number, bx: number, by: number, px: number, py: number, t: number) {
      const mt = 1 - t;
      return { x: mt * mt * ax + 2 * mt * t * bx + t * t * px, y: mt * mt * ay + 2 * mt * t * by + t * t * py };
    }
    function roundRect(x: number, y: number, w: number, h: number, r: number) {
      c2.moveTo(x + r, y); c2.arcTo(x + w, y, x + w, y + h, r); c2.arcTo(x + w, y + h, x, y + h, r); c2.arcTo(x, y + h, x, y, r); c2.arcTo(x, y, x + w, y, r);
    }
    function icon(type: string, x: number, y: number, u: number, col: string) {
      c2.save(); c2.translate(x, y); c2.strokeStyle = col; c2.fillStyle = col;
      c2.lineWidth = 1.6; c2.lineCap = 'round'; c2.lineJoin = 'round';
      switch (type) {
        case 'rail':
          c2.beginPath(); c2.moveTo(-u * 0.5, -u * 0.6); c2.lineTo(-u * 0.5, u * 0.6); c2.moveTo(u * 0.5, -u * 0.6); c2.lineTo(u * 0.5, u * 0.6);
          for (let k = -1; k <= 1; k++) { c2.moveTo(-u * 0.7, u * 0.35 * k); c2.lineTo(u * 0.7, u * 0.35 * k); }
          c2.stroke(); break;
        case 'road':
          c2.beginPath(); c2.moveTo(-u * 0.55, u * 0.65); c2.lineTo(-u * 0.2, -u * 0.65); c2.lineTo(u * 0.2, -u * 0.65); c2.lineTo(u * 0.55, u * 0.65); c2.stroke();
          c2.setLineDash([2.2, 2.6]); c2.beginPath(); c2.moveTo(0, -u * 0.6); c2.lineTo(0, u * 0.6); c2.stroke(); c2.setLineDash([]); break;
        case 'port':
          c2.beginPath(); c2.arc(0, -u * 0.55, u * 0.2, 0, 6.283); c2.moveTo(0, -u * 0.35); c2.lineTo(0, u * 0.55);
          c2.moveTo(-u * 0.5, u * 0.15); c2.lineTo(u * 0.5, u * 0.15);
          c2.moveTo(-u * 0.55, u * 0.2); c2.quadraticCurveTo(-u * 0.55, u * 0.6, 0, u * 0.62); c2.quadraticCurveTo(u * 0.55, u * 0.6, u * 0.55, u * 0.2); c2.stroke(); break;
        case 'wave':
          for (let w = -1; w <= 1; w++) { c2.beginPath(); c2.moveTo(-u * 0.7, u * 0.3 * w); c2.quadraticCurveTo(-u * 0.25, -u * 0.2 + u * 0.3 * w, 0, u * 0.3 * w); c2.quadraticCurveTo(u * 0.25, u * 0.2 + u * 0.3 * w, u * 0.7, u * 0.3 * w); c2.stroke(); } break;
        case 'air':
          c2.beginPath(); c2.moveTo(0, -u * 0.7); c2.lineTo(u * 0.6, u * 0.55); c2.lineTo(0, u * 0.25); c2.lineTo(-u * 0.6, u * 0.55); c2.closePath(); c2.stroke(); break;
        case 'transit':
          c2.beginPath(); roundRect(-u * 0.55, -u * 0.6, u * 1.1, u * 1.1, 3); c2.stroke();
          c2.beginPath(); c2.moveTo(-u * 0.55, -u * 0.05); c2.lineTo(u * 0.55, -u * 0.05); c2.stroke();
          c2.beginPath(); c2.arc(-u * 0.28, u * 0.42, u * 0.1, 0, 6.283); c2.arc(u * 0.28, u * 0.42, u * 0.1, 0, 6.283); c2.fill(); break;
        case 'bolt':
          c2.beginPath(); c2.moveTo(u * 0.15, -u * 0.7); c2.lineTo(-u * 0.4, u * 0.1); c2.lineTo(-0.02 * u, u * 0.1); c2.lineTo(-u * 0.15, u * 0.7); c2.lineTo(u * 0.42, -u * 0.1); c2.lineTo(u * 0.02, -u * 0.1); c2.closePath(); c2.stroke(); break;
        case 'signal':
          c2.beginPath(); c2.arc(0, u * 0.45, u * 0.12, 0, 6.283); c2.fill();
          for (let a = 1; a <= 2; a++) { c2.beginPath(); c2.arc(0, u * 0.45, u * 0.28 * a, -2.55, -0.59); c2.stroke(); } break;
        case 'box':
          c2.beginPath(); c2.moveTo(0, -u * 0.6); c2.lineTo(u * 0.6, -u * 0.25); c2.lineTo(u * 0.6, u * 0.4); c2.lineTo(0, u * 0.72); c2.lineTo(-u * 0.6, u * 0.4); c2.lineTo(-u * 0.6, -u * 0.25); c2.closePath();
          c2.moveTo(-u * 0.6, -u * 0.25); c2.lineTo(0, u * 0.08); c2.lineTo(u * 0.6, -u * 0.25); c2.moveTo(0, u * 0.08); c2.lineTo(0, u * 0.72); c2.stroke(); break;
        case 'zone':
          c2.beginPath(); c2.moveTo(-u * 0.6, u * 0.6); c2.lineTo(-u * 0.6, -u * 0.1); c2.lineTo(-u * 0.05, u * 0.25); c2.lineTo(-u * 0.05, -u * 0.1); c2.lineTo(u * 0.5, u * 0.25); c2.lineTo(u * 0.5, -u * 0.55); c2.lineTo(u * 0.65, -u * 0.55);
          c2.moveTo(-u * 0.6, u * 0.6); c2.lineTo(u * 0.65, u * 0.6); c2.stroke(); break;
      }
      c2.restore();
    }

    /** Nearest node (or -2 for the core, -1 for none) to the pointer. */
    function hit(t: number): number {
      if (!pointer.inside) return -1;
      const dc = Math.hypot(pointer.x - cx, pointer.y - cy);
      let best = -1, bd = 1e9;
      for (let i = 0; i < nodes.length; i++) {
        const p = nodePos(i, t); const d = Math.hypot(pointer.x - p.x, pointer.y - p.y);
        if (d < bd) { bd = d; best = i; }
      }
      if (dc < coreR + 14 && dc < bd) return -2;
      return bd > 48 ? -1 : best;
    }

    function updateHover(t: number) {
      const best = hit(t);
      if (best !== hover) {
        hover = best;
        cv!.style.cursor = best >= 0 && nodes[best].href ? 'pointer' : 'default';
        if (hover === -1) tip!.classList.remove('on');
        else if (hover === -2) {
          tipK.current!.textContent = cfg.core.kicker; tipK.current!.style.color = CORE;
          tipT.current!.textContent = cfg.core.title; tipR.current!.textContent = cfg.core.role; tipGo.current!.textContent = '';
          tip!.classList.add('on');
        } else {
          const nd = nodes[hover];
          tipK.current!.textContent = nd.kicker; tipK.current!.style.color = nd.color;
          tipT.current!.textContent = nd.title; tipR.current!.textContent = nd.role;
          tipGo.current!.textContent = nd.href ? cfg.openLabel : cfg.pendingLabel;
          tipGo.current!.style.color = nd.href ? nd.color : '#6b7488';
          tip!.classList.add('on');
        }
      }
      if (hover !== -1) {
        let tx = pointer.x + 16, ty = pointer.y + 16;
        const tw = tip!.offsetWidth || 220, th = tip!.offsetHeight || 90;
        if (tx + tw > W - 8) tx = pointer.x - tw - 16;
        if (ty + th > H - 8) ty = pointer.y - th - 16;
        tip!.style.left = Math.max(8, tx) + 'px'; tip!.style.top = Math.max(8, ty) + 'px';
      }
    }

    function drawCore(t: number) {
      const breathe = REDUCED ? 1 : 1 + 0.05 * Math.sin(t * 0.0016);
      const hot = hover === -2;
      const halo = c2.createRadialGradient(cx, cy, 0, cx, cy, coreR * 4.4 * breathe);
      halo.addColorStop(0, hex(CORE, hot ? 0.42 : 0.3)); halo.addColorStop(0.45, hex(CORE, 0.12)); halo.addColorStop(1, hex(CORE, 0));
      c2.beginPath(); c2.fillStyle = halo; c2.arc(cx, cy, coreR * 4.4 * breathe, 0, 6.283); c2.fill();
      c2.save(); c2.translate(cx, cy); c2.rotate(REDUCED ? 0 : t * 0.00018);
      c2.beginPath(); c2.arc(0, 0, coreR * 1.7, 0, 6.283); c2.strokeStyle = hex(CORE, 0.4); c2.lineWidth = 1; c2.setLineDash([2, 6]); c2.stroke(); c2.setLineDash([]); c2.restore();
      c2.save(); c2.translate(cx, cy); c2.rotate(REDUCED ? 0 : -t * 0.00012);
      c2.beginPath(); c2.arc(0, 0, coreR * 1.25, 0, 6.283); c2.strokeStyle = hex(CORE, 0.6); c2.lineWidth = 1.2; c2.setLineDash([1, 8]); c2.stroke(); c2.setLineDash([]); c2.restore();
      const orb = c2.createRadialGradient(cx - coreR * 0.3, cy - coreR * 0.3, coreR * 0.1, cx, cy, coreR);
      orb.addColorStop(0, '#FFF4D6'); orb.addColorStop(0.4, CORE); orb.addColorStop(1, '#B9872E');
      c2.beginPath(); c2.arc(cx, cy, coreR * (hot ? 1.06 : 1), 0, 6.283); c2.fillStyle = orb; c2.fill();
      c2.beginPath(); c2.arc(cx, cy, coreR, 0, 6.283); c2.strokeStyle = hex('#FFF4D6', 0.5); c2.lineWidth = 1; c2.stroke();
      c2.textAlign = 'center'; c2.textBaseline = 'alphabetic';
      c2.fillStyle = '#1a140a'; c2.font = `600 ${W < 620 ? 13 : 15}px ${SERIF}`;
      const lines = cfg.core.lines;
      // Baselines 15px apart, centred as the original two-line "GATI / SHAKTI" (cy-2, cy+13).
      for (let k = 0; k < lines.length; k++) c2.fillText(lines[k], Math.round(cx), Math.round(cy + 5.5 + 15 * (k - (lines.length - 1) / 2)));
      c2.textBaseline = 'middle'; c2.font = `500 10px ${MONO}`; c2.fillStyle = hex(CORE, 0.9);
      c2.fillText(cfg.core.caption[0], Math.round(cx), Math.round(cy + coreR + 16));
      c2.fillStyle = hex('#9aa3b6', 0.85); c2.font = `400 9.5px ${MONO}`;
      c2.fillText(cfg.core.caption[1], Math.round(cx), Math.round(cy + coreR + 30));
    }

    function frame(now: number) {
      const t = now - t0;
      c2.clearRect(0, 0, W, H);
      updateHover(t);
      for (const s of stars) {
        const tw = REDUCED ? 0.6 : 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(t * 0.001 * s.sp + s.p));
        c2.beginPath(); c2.arc(s.x, s.y, s.r, 0, 6.283); c2.fillStyle = `rgba(200,210,235,${tw * 0.5})`; c2.fill();
      }
      c2.save(); c2.beginPath(); c2.ellipse(cx, cy, RX, RY, 0, 0, 6.283);
      c2.strokeStyle = 'rgba(255,255,255,.05)'; c2.lineWidth = 1; c2.setLineDash([2, 7]); c2.stroke(); c2.setLineDash([]); c2.restore();

      for (let i = 0; i < nodes.length; i++) {
        const nd = nodes[i]; const p = nodePos(i, t); const c = ctrl(p.x, p.y);
        const isH = hover === i, anyH = hover >= 0;
        const lineA = isH ? 0.55 : anyH ? 0.07 : 0.16;
        c2.beginPath(); c2.moveTo(cx, cy); c2.quadraticCurveTo(c.x, c.y, p.x, p.y);
        c2.strokeStyle = hex(nd.color, lineA); c2.lineWidth = isH ? 1.8 : 1.1; c2.stroke();
        const pulses = isH ? 3 : nd.kind === 'solid' ? 2 : 1;
        for (let k = 0; k < pulses; k++) {
          const speed = REDUCED ? 0 : isH ? 0.0004 : 0.00022;
          let tt = (t * speed + i * 0.13 + k / pulses) % 1;
          if (REDUCED) tt = 0.5 + (k - (pulses - 1) / 2) * 0.16;
          const q = qpt(cx, cy, c.x, c.y, p.x, p.y, tt);
          const fade = Math.sin(Math.PI * tt);
          const pr = (isH ? 3.4 : 2.4) * fade + 0.6;
          const g = c2.createRadialGradient(q.x, q.y, 0, q.x, q.y, pr * 3);
          g.addColorStop(0, hex(nd.color, (isH ? 0.95 : 0.8) * fade)); g.addColorStop(1, hex(nd.color, 0));
          c2.beginPath(); c2.fillStyle = g; c2.arc(q.x, q.y, pr * 3, 0, 6.283); c2.fill();
          c2.beginPath(); c2.fillStyle = hex('#ffffff', (isH ? 0.9 : 0.7) * fade); c2.arc(q.x, q.y, pr * 0.5, 0, 6.283); c2.fill();
        }
      }
      for (let i = 0; i < nodes.length; i++) {
        const nd = nodes[i]; const p = nodePos(i, t); const isH = hover === i, anyH = hover >= 0;
        const solid = nd.kind === 'solid';
        let R = solid ? 10 : 7.5; if (isH) R += 2.5;
        const dim = anyH && !isH && hover !== -2 ? 0.4 : 1;
        const gl = c2.createRadialGradient(p.x, p.y, 0, p.x, p.y, R * (isH ? 4.2 : 3));
        gl.addColorStop(0, hex(nd.color, (isH ? 0.55 : 0.32) * dim)); gl.addColorStop(1, hex(nd.color, 0));
        c2.beginPath(); c2.fillStyle = gl; c2.arc(p.x, p.y, R * (isH ? 4.2 : 3), 0, 6.283); c2.fill();
        const inner = solid ? hex('#0a0b14', 0.9 * dim) : hex(nd.color, dim);
        if (solid) {
          c2.beginPath(); c2.arc(p.x, p.y, R, 0, 6.283); c2.fillStyle = hex(nd.color, dim); c2.fill();
          c2.beginPath(); c2.arc(p.x, p.y, R, 0, 6.283); c2.strokeStyle = hex('#ffffff', 0.25 * dim); c2.lineWidth = 1; c2.stroke();
        } else {
          c2.beginPath(); c2.arc(p.x, p.y, R, 0, 6.283); c2.strokeStyle = hex(nd.color, (isH ? 1 : 0.9) * dim); c2.lineWidth = 1.6; c2.stroke();
        }
        if (nd.icon) icon(nd.icon, p.x, p.y, R * (solid ? 0.5 : 0.58), inner);
        else if (nd.mark) {
          c2.textAlign = 'center'; c2.textBaseline = 'middle';
          c2.font = `600 ${Math.round(R * (nd.mark.length > 1 ? 0.95 : 1.15))}px ${MONO}`;
          c2.fillStyle = inner; c2.fillText(nd.mark, Math.round(p.x), Math.round(p.y + 0.5));
        }
        const lx = p.x + Math.cos(p.ang) * (R + 12), ly = p.y + Math.sin(p.ang) * (R + 12);
        const leftSide = Math.cos(p.ang) < -0.15;
        const centred = !leftSide && Math.abs(Math.cos(p.ang)) < 0.15;
        // Same anchor rules as before: right-aligned on the left side, centred near the vertical, else left-aligned.
        // Fall back to the short name when the full label would clip the stage.
        const ls = lblState[i], el = lbls[i];
        const wFull = lblW[i].full;
        const fx0 = leftSide ? lx - wFull : centred ? lx - wFull / 2 : lx;
        const useShort = !!shortText[i] && (fx0 < 8 || fx0 + wFull > W - 8);
        if (useShort !== ls.short) { ls.short = useShort; el.textContent = useShort ? shortText[i]! : fullText[i]; }
        const w = useShort ? lblW[i].short : wFull;
        const x0 = leftSide ? lx - w : centred ? lx - w / 2 : lx;
        el.style.transform = `translate3d(${Math.round(x0)}px, ${Math.round(ly - lblH / 2)}px, 0)`;
        const op = dim;
        if (op !== ls.op) { ls.op = op; el.style.opacity = String(op); }
      }
      drawCore(t);
      raf = requestAnimationFrame(frame);
    }

    function setPointer(e: PointerEvent) {
      const r = cv!.getBoundingClientRect();
      pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top; pointer.inside = true;
    }
    const onMove = (e: PointerEvent) => setPointer(e);
    const onLeave = () => { pointer.inside = false; pointer.x = -999; pointer.y = -999; };
    const onUp = (e: PointerEvent) => {
      setPointer(e);
      const i = hit(performance.now() - t0);
      if (i >= 0 && nodes[i].href) routerRef.current.push(nodes[i].href!);
    };
    cv.addEventListener('pointermove', onMove);
    cv.addEventListener('pointerdown', onMove);
    cv.addEventListener('pointerup', onUp);
    cv.addEventListener('pointerleave', onLeave);
    const ro = new ResizeObserver(resize);
    ro.observe(stage);
    resize();
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect();
      for (const el of lbls) el.remove();
      cv.removeEventListener('pointermove', onMove); cv.removeEventListener('pointerdown', onMove);
      cv.removeEventListener('pointerup', onUp); cv.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <section className={inline ? 'cnav-hero cnav-hero--inline' : 'cnav-hero wrap'} aria-label={config.ariaLabel}>
      <div className="cnav-stage" ref={stageRef}>
        <canvas ref={canvasRef} aria-hidden="true" />
        <div className="cnav-labels" ref={labelsRef} aria-hidden="true" />
        <div className="cnav-eyebrow"><span className="bar" />{config.eyebrow}</div>
        <div className="cnav-foot">
          <div className="cnav-hint">{config.hint}</div>
          <div className="cnav-legend">
            {config.legend.map((l) => (
              <span key={l.label}>{l.label} <i style={l.kind === 'solid'
                ? { background: l.color, boxShadow: `0 0 8px ${hex(l.color, 0.7)}` }
                : { border: `1.5px solid ${l.color}` }} /></span>
            ))}
          </div>
        </div>
        <div className="cnav-tip" ref={tipRef}>
          <div className="k" ref={tipK} />
          <div className="t" ref={tipT} />
          <div className="r" ref={tipR} />
          <div className="go" ref={tipGo} />
        </div>
      </div>
      {config.links && (
        <nav className="cnav-links" aria-label={config.links.ariaLabel}>
          {config.nodes.map((n) => n.href
            ? <a key={n.id} href={n.href} style={{ borderColor: n.color }}><b style={{ color: n.color }}>{n.title}</b><span>{n.role}</span></a>
            : <span key={n.id} className="soon"><b>{n.title}</b><span>{config.pendingLabel}</span></span>)}
        </nav>
      )}
    </section>
  );
}
