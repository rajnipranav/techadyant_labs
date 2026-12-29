/**
 * The Sanket Index published in each monthly issue. Kept apart from data.ts, which the
 * CMS sync rewrites on every build. The hero shows the newest issue listed here, with
 * its month, so a missing entry reads as an older reading and never as a wrong one.
 */
export const INDEX_READINGS: Record<string, number> = {
  'sanket-june-2026': 33,
  'sanket-july-2026': 34,
  'sanket-august-2026': 35,
  'sanket-september-2026': 35,
  'sanket-october-2026': 36,
  'sanket-november-2026': 36,
};
