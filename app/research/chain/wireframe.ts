// Procedural wireframes drawn on a 2D canvas with a small perspective camera.
// A model is a list of line segments tagged by part; add one per chain.
import type { Part } from './data';

type V = [number, number, number]; // x right, y up, z towards the reader
export interface Segment { part: Part; a: V; b: V; spin?: V }
export interface Disc { part: Part; c: V; r: number }
export interface Model { segments: Segment[]; discs: Disc[] }

function ring(out: Segment[], part: Part, [cx, cy, cz]: V, r: number, n: number, turn = 0): V[] {
  const pts: V[] = Array.from({ length: n }, (_, i) => {
    const t = turn + (i / n) * Math.PI * 2;
    return [cx + r * Math.cos(t), cy, cz + r * Math.sin(t)];
  });
  pts.forEach((p, i) => out.push({ part, a: p, b: pts[(i + 1) % n] }));
  return pts;
}

/** Two rings joined by uprights. */
function prism(out: Segment[], part: Part, c: V, r: number, h: number, n: number, turn = 0, every = 1) {
  const low = ring(out, part, c, r, n, turn);
  const high = ring(out, part, [c[0], c[1] + h, c[2]], r, n, turn);
  for (let i = 0; i < n; i += every) out.push({ part, a: low[i], b: high[i] });
  return { low, high };
}

function box(out: Segment[], part: Part, [x, y, z]: V, w: number, h: number, d: number) {
  const corner = (i: number): V => [x + (i & 1 ? w : -w) / 2, y + (i & 2 ? h : -h) / 2, z + (i & 4 ? d : -d) / 2];
  for (let i = 0; i < 8; i++) for (const bit of [1, 2, 4]) if (!(i & bit)) out.push({ part, a: corner(i), b: corner(i | bit) });
}

export function drone(): Model {
  const s: Segment[] = [];
  const discs: Disc[] = [];
  const oct = Math.PI / 8;

  // Octagonal hull with a shallow dome.
  const hull = prism(s, 'body', [0, -0.08, 0], 0.46, 0.2, 8, oct);
  const cap = ring(s, 'body', [0, 0.2, 0], 0.24, 8, oct);
  cap.forEach((p, i) => s.push({ part: 'body', a: hull.high[i], b: p }));

  // Flight-controller board and its processor.
  box(s, 'board', [0, 0.06, 0], 0.34, 0.02, 0.34);
  box(s, 'chip', [0, 0.095, 0], 0.13, 0.05, 0.13);
  for (const k of [-0.045, 0, 0.045]) {
    s.push({ part: 'chip', a: [-0.1, 0.075, k], b: [-0.065, 0.095, k] });
    s.push({ part: 'chip', a: [0.1, 0.075, k], b: [0.065, 0.095, k] });
  }

  // Battery bay under the hull, with cell dividers.
  box(s, 'battery', [0, -0.18, 0], 0.4, 0.18, 0.52);
  for (const z of [-0.09, 0.09]) box(s, 'battery', [0, -0.18, z], 0.4, 0.18, 0.001);

  for (let i = 0; i < 4; i++) {
    const t = Math.PI / 4 + (i * Math.PI) / 2;
    const dir: V = [Math.cos(t), 0, Math.sin(t)];
    const side: V = [-dir[2], 0, dir[0]];
    const at = (r: number, y: number, o = 0): V => [dir[0] * r + side[0] * o, y, dir[2] * r + side[2] * o];
    // Tube arm: four rails and collars.
    for (const [y, o] of [[0.045, 0], [-0.025, 0], [0.01, 0.035], [0.01, -0.035]] as const) {
      s.push({ part: 'arm', a: at(0.45, y, o), b: at(1.08, y, o) });
    }
    for (const r of [0.45, 0.76, 1.08]) {
      const c = [at(r, 0.045), at(r, 0.01, 0.035), at(r, -0.025), at(r, 0.01, -0.035)];
      c.forEach((p, k) => s.push({ part: 'arm', a: p, b: c[(k + 1) % 4] }));
    }
    const hub = at(1.18, 0);
    prism(s, 'motor', [hub[0], -0.04, hub[2]], 0.115, 0.17, 12, 0, 2);
    prism(s, 'magnet', [hub[0], -0.01, hub[2]], 0.07, 0.1, 8, 0, 1);
    s.push({ part: 'motor', a: [hub[0], 0.13, hub[2]], b: [hub[0], 0.2, hub[2]] });
    // Two tapered blades, spun about the hub.
    const c: V = [hub[0], 0.2, hub[2]];
    for (const sign of [1, -1]) {
      const p = (x: number, z: number): V => [c[0] + sign * x, c[1], c[2] + sign * z];
      const outline = [p(0.02, 0.015), p(0.18, 0.05), p(0.46, 0.022), p(0.48, -0.002), p(0.18, -0.02), p(0.02, -0.015)];
      outline.forEach((q, k) => s.push({ part: 'prop', a: q, b: outline[(k + 1) % outline.length], spin: c }));
    }
    discs.push({ part: 'prop', c, r: 0.48 });
  }

  // Sensor gimbal: yoke, ball and lens at the front.
  s.push({ part: 'gimbal', a: [-0.1, -0.09, 0.36], b: [-0.1, -0.3, 0.42] });
  s.push({ part: 'gimbal', a: [0.1, -0.09, 0.36], b: [0.1, -0.3, 0.42] });
  prism(s, 'gimbal', [0, -0.36, 0.42], 0.09, 0.11, 10, 0, 2);
  box(s, 'gimbal', [0, -0.305, 0.52], 0.07, 0.07, 0.03);

  // Landing skids.
  for (const x of [-0.36, 0.36]) {
    s.push({ part: 'skid', a: [x, -0.52, -0.5], b: [x, -0.52, 0.5] });
    s.push({ part: 'skid', a: [x, -0.52, 0.5], b: [x, -0.47, 0.6] });
    for (const z of [-0.26, 0.26]) s.push({ part: 'skid', a: [x * 0.7, -0.08, z], b: [x, -0.52, z] });
  }
  return { segments: s, discs };
}

export const MODELS = { drone };

export function draw(
  ctx: CanvasRenderingContext2D,
  model: Model,
  w: number,
  h: number,
  time: number,
  ink: string,
  lit: Partial<Record<Part, string>>,
) {
  ctx.clearRect(0, 0, w, h);
  const yaw = 0.5 + time * 0.22;
  const pitch = 0.46;
  const bob = Math.sin(time * 1.6) * 0.04;
  const scale = Math.min(w / 3.1, h / 1.95);
  const cam = 6;
  const cos = Math.cos(yaw);
  const sin = Math.sin(yaw);
  const project = ([x, y, z]: V) => {
    const rx = x * cos + z * sin;
    const rz = -x * sin + z * cos;
    const ry = (y + bob) * Math.cos(pitch) - rz * Math.sin(pitch);
    const depth = (y + bob) * Math.sin(pitch) + rz * Math.cos(pitch);
    const f = cam / (cam - depth);
    return { x: w / 2 + rx * f * scale, y: h * 0.47 - ry * f * scale, depth };
  };
  const spun = (p: V, c: V, a: number): V => {
    const dx = p[0] - c[0];
    const dz = p[2] - c[2];
    return [c[0] + dx * Math.cos(a) - dz * Math.sin(a), p[1], c[2] + dx * Math.sin(a) + dz * Math.cos(a)];
  };

  for (const d of model.discs) {
    ctx.beginPath();
    for (let i = 0; i <= 28; i++) {
      const t = (i / 28) * Math.PI * 2;
      const p = project([d.c[0] + d.r * Math.cos(t), d.c[1], d.c[2] + d.r * Math.sin(t)]);
      if (i) ctx.lineTo(p.x, p.y);
      else ctx.moveTo(p.x, p.y);
    }
    ctx.fillStyle = ctx.strokeStyle = lit[d.part] ?? ink;
    ctx.globalAlpha = 0.07;
    ctx.fill();
    ctx.globalAlpha = 0.22;
    ctx.lineWidth = 0.6;
    ctx.stroke();
  }

  // Lit parts go on top so they are never hidden by the frame around them.
  for (const pass of [false, true]) {
    for (const seg of model.segments) {
      const colour = lit[seg.part];
      if (!!colour !== pass) continue;
      const angle = seg.spin ? time * 11 * (seg.spin[0] * seg.spin[2] > 0 ? 1 : -1) : 0;
      const a = project(seg.spin ? spun(seg.a, seg.spin, angle) : seg.a);
      const b = project(seg.spin ? spun(seg.b, seg.spin, angle) : seg.b);
      const near = Math.max(0, Math.min(1, ((a.depth + b.depth) / 2 + 1.4) / 2.8));
      ctx.strokeStyle = colour ?? ink;
      ctx.globalAlpha = colour ? 0.65 + near * 0.35 : 0.2 + near * 0.45;
      ctx.lineWidth = colour ? 1.7 : 0.8;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
}
