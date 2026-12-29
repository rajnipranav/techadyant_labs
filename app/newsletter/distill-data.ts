import { signals as staticSignals } from '../signals/data';
import { DOMAIN_GROUPS, GROUP_OF } from '../signals/groups';
import { getSignals } from '../lib/cms';
import { getIssue } from './data';

/**
 * The issue shown in the hero, and the signals it cites. The issue text numbers them
 * differently from the site (S-1784 there is S-178 here); each pair below was matched
 * by subject. Labels are short forms of each record's own title.
 * The Yearbook cites no signals, so the hero uses the latest monthly issue that does.
 */
const HERO = {
  issue: 'sanket-november-2026',
  month: '2026-11',
  index: 36,
  kept: [
    ['S-179', '₹2,814 cr processing'],
    ['S-178', '₹53,866 cr corvettes'],
    ['S-183', '12 ECMS projects'],
    ['S-200', 'Pax Silica'],
    ['S-168', '₹2.12 lakh cr cleared'],
    ['S-202', 'Barak upgrade'],
    ['S-188', '20 mineral blocks'],
    ['S-192', 'Black mass ban'],
  ],
};

/** Colours per filter group, following the constellation this hero replaces. */
const COLOURS = ['#F27D6B', '#5FE3E8', '#E8964A', '#2BC5B4', '#A98BFF', '#8FD694', '#E9D8A6', '#7DB8FF'];

export type DistillDot = { slug: string; title: string; sector: string; colour: string; label: string };

export async function distillData() {
  const issue = getIssue(HERO.issue);
  if (!issue) return null;
  // Same merge as the signals page: CMS edits win, committed records fill the gaps.
  const byNo = new Map<string, any>();
  const key = (s: any) => String(s.no ?? s.slug ?? '').replace(/\D/g, '');
  for (const s of staticSignals) byNo.set(key(s), s);
  try {
    for (const s of await getSignals()) byNo.set(key(s), s);
  } catch {}

  const groups = DOMAIN_GROUPS.map((g) => g.label);
  const dot = (s: any, label: string): DistillDot => {
    const g = groups.indexOf(GROUP_OF[s.domain]);
    return {
      slug: s.status === 'placeholder' ? '' : s.slug,
      title: s.title,
      sector: groups[g] ?? s.domain,
      colour: COLOURS[g] ?? '#8ea3bd',
      label,
    };
  };
  const kept = HERO.kept.flatMap(([no, label]) => {
    const s = byNo.get(no.replace(/\D/g, ''));
    return s ? [dot(s, label)] : [];
  });
  const keptKeys = new Set(HERO.kept.map(([no]) => no.replace(/\D/g, '')));
  const inMonth = [...byNo.values()].filter((s) => String(s.date ?? '').startsWith(HERO.month));
  const noise = inMonth.filter((s) => !keptKeys.has(key(s))).map((s) => dot(s, ''));
  return {
    kept,
    noise,
    monthCount: inMonth.length,
    monthName: issue.month.split(' ')[0],
    index: HERO.index,
    card: { href: `/newsletter/${issue.slug}/`, no: issue.no, month: issue.month, title: issue.title },
  };
}
