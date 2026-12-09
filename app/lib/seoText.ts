// Shared helpers for search-snippet text.

/**
 * Trim a meta description to what Google actually displays (~155–160 chars),
 * cutting at a word boundary and closing with an ellipsis instead of stopping
 * mid-word. Over-long descriptions are not penalised, but the cut-off point is
 * then chosen by Google and usually lands mid-sentence.
 */
export function clampMeta(text: string, max = 158): string {
  const s = String(text || '').replace(/\s+/g, ' ').trim();
  if (s.length <= max) return s;
  return s.slice(0, max - 1).replace(/\s+\S*$/, '').replace(/[\s,;:—–-]+$/, '') + '…';
}

const BRAND = 'Techadyant Labs';

/**
 * Append the brand when the whole title still fits in Google's ~60-character
 * title width. The Nov 2026 change that dropped the site-wide " — Techadyant
 * Labs" suffix fixed truncation, but it also left 97% of titles (including the
 * home page) without the brand: the home page fell from position 3.3 to 7.3 for
 * brand searches and stopped appearing for "techadyant labs". Short titles get
 * the brand back; long ones stay unbranded rather than truncated.
 */
export function withBrand(title: string, max = 60): string {
  const t = String(title || '').trim();
  if (!t || t.includes(BRAND)) return t;
  const branded = `${t} | ${BRAND}`;
  return branded.length <= max ? branded : t;
}

/**
 * Build a meta description from whole sentences instead of cutting mid-sentence.
 * Dossier prose often opens with a long sentence; slicing it produced snippets
 * ending in "…" halfway through a clause, which reads as broken in the SERP.
 */
export function sentenceMeta(text: string, max = 158, min = 70): string {
  const s = String(text || '').replace(/\s+/g, ' ').trim();
  if (s.length <= max) return s;
  const parts = s.match(/[^.!?]+[.!?]+(?=\s|$)/g) ?? [];
  let out = '';
  for (const p of parts) {
    const next = (out + ' ' + p.trim()).trim();
    if (next.length > max) break;
    out = next;
  }
  return out.length >= min ? out : clampMeta(s, max);
}
