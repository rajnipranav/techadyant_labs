/** Which Atlas organisations a piece of text names. Server only: used at build
 *  time to link mentions, list them on player pages and score related reading. */
import { allPlayers, playerSlug, relationshipsFor } from '../research/atlas';

/** Concepts and places are not linked: only named organisations, sites and schemes. */
const SKIP_TYPES = new Set([
  'Country', 'Mineral / Material', 'Technology', 'Product / Component', 'Opportunity surface',
  'Industrial Process', 'Standard / Certification', 'Ecosystem', 'District Cluster',
]);

/** Short names writers use that cannot be derived from the record name. */
const SHORT_NAMES: Record<string, string> = {
  'Mazagon Dock': 'Mazagon Dock Shipbuilders Limited',
  'Sagar Defence': 'Sagar Defence Engineering',
  'CG Power': 'CG Power and Industrial Solutions',
};

const LEGAL_SUFFIX = /[\s,]+(?:Pvt\.?\s+Ltd\.?|Private\s+Limited|Limited|Ltd\.?|Inc\.?)$/i;

export interface Mention { alias: string; id: string; slug: string; name: string }

function build(): Map<string, Mention> {
  const degree = new Map<string, number>();
  const players = allPlayers.filter((p) => !SKIP_TYPES.has(p.type));
  for (const p of players) degree.set(p.id, relationshipsFor(p.id).length);
  const map = new Map<string, Mention>();
  const add = (alias: string, p: (typeof players)[number]) => {
    if (alias.length < 3) return;
    const held = map.get(alias);
    // Duplicate records share a name: link the one with the most relationships.
    if (held && (degree.get(held.id) ?? 0) >= (degree.get(p.id) ?? 0)) return;
    map.set(alias, { alias, id: p.id, slug: playerSlug(p.id), name: p.name });
  };
  for (const p of players) {
    add(p.name, p);
    const bare = p.name.replace(/\s*\([^)]*\)/g, '').trim();
    add(bare, p);
    add(bare.replace(LEGAL_SUFFIX, '').trim(), p);
  }
  for (const [alias, name] of Object.entries(SHORT_NAMES)) {
    const p = players.find((x) => x.name === name) ?? players.find((x) => x.name.startsWith(alias));
    if (p) add(alias, p);
  }
  return map;
}

export const ALIASES = build();

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** Longest first, so "Bharat Electronics Limited" wins over "Bharat Electronics". */
export const MENTION_RE = new RegExp(
  `(?<![\\p{L}\\p{N}-])(${[...ALIASES.keys()].sort((a, b) => b.length - a.length).map(escape).join('|')})(?![\\p{L}\\p{N}-])`,
  'gu',
);

export function mentionedIds(text: string): Set<string> {
  const ids = new Set<string>();
  for (const m of text.matchAll(MENTION_RE)) ids.add(ALIASES.get(m[1])!.id);
  return ids;
}
