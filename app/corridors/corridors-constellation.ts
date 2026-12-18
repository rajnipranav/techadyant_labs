import type { ConstellationConfig, ConstellationNode } from '../components/ConstellationNav';
import { corridors } from './data';
import { leaderboard, TIER_COLOR } from './corridor-intel';

/**
 * Corridors constellation: the 11 national industrial corridors orbiting the NICDP core,
 * ordered and coloured by the Techadyant Corridor Readiness Score (corridor-intel.ts).
 * Built on the server from the page's own data; only this small, plain config reaches the
 * client. Every corridor page is live (app/corridors/[slug]), so every node links.
 */
type Tier = (typeof leaderboard)[number]['tier'];

/** Canvas label: "Delhi–Mumbai Industrial Corridor" → "Delhi–Mumbai"; drops a trailing "(…)". */
const canvasLabel = (n: string) => n.replace(' Industrial Corridor', '').replace(/\s*\(.*\)$/, '');

const nodes: ConstellationNode[] = leaderboard.flatMap((row, i) => {
  const c = corridors.find((x) => x.slug === row.slug);
  if (!c) return [];
  return [{
    id: c.slug,
    title: c.name,
    label: canvasLabel(c.name),
    short: c.abbr,
    color: TIER_COLOR[row.tier],
    kind: row.tier === 'Watch' ? 'ring' : 'solid',
    mark: String(i + 1),
    kicker: `#${i + 1} · ${row.tier} · ${row.total}/100`,
    role: c.blurb,
    href: `/corridors/${c.slug}/`,
  }];
});

const TIERS: Tier[] = ['Build-now', 'Position-early', 'Watch'];
const count = (t: Tier) => leaderboard.filter((r) => r.tier === t).length;

export const CORRIDORS_CONSTELLATION: ConstellationConfig = {
  ariaLabel: "India's eleven national industrial corridors, by readiness tier",
  eyebrow: 'India · Industrial corridors · Readiness Score',
  core: {
    lines: ['NICDP'],
    caption: ['NATIONAL INDUSTRIAL CORRIDORS', `${nodes.length} CORRIDORS · RANKED BY READINESS`],
    kicker: 'The programme',
    title: 'National Industrial Corridor Development Programme',
    role: 'Each corridor scored 0–100 on maturity, capital momentum, connectivity and opportunity openness — the Techadyant Corridor Readiness Score.',
  },
  nodes,
  hint: 'Hover a corridor to see its readiness tier and role · click to open its page · numbers show rank',
  legend: TIERS.map((t) => ({
    label: `${t} · ${count(t)} ${count(t) === 1 ? 'corridor' : 'corridors'}`,
    color: TIER_COLOR[t],
    kind: t === 'Watch' ? 'ring' as const : 'solid' as const,
  })),
  openLabel: 'Open corridor →',
  pendingLabel: 'Page in preparation',
};
