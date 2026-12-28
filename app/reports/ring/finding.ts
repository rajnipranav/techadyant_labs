const STATES_FINDING = /\b(central|core|key|headline|counter-intuitive|main)\s+finding\b|\bfinding\s+(is|:)/i;
// Openers that only set up the point; the sentence after them carries it.
const SETS_UP = /usually (told|read|framed)|is read as|is dominated by/i;
const MAX = 220;

/** One line from a report's own summary: the sentence that states the finding, else the first. */
export function keyFinding(summary?: string): string {
  const text = (summary ?? '').replace(/\s+/g, ' ').trim();
  if (!text) return '';
  const sentences = text.split(/(?<=[.!?])\s+(?=[A-Z0-9₹“"‘'(])/);
  const lead = SETS_UP.test(sentences[0]) ? sentences.slice(0, 2).join(' ') : sentences[0];
  const line = sentences.find((s) => STATES_FINDING.test(s)) ?? lead;
  if (line.length <= MAX) return line;
  return `${line.slice(0, line.lastIndexOf(' ', MAX)).replace(/[\s,;:—–-]+$/, '')}…`;
}
