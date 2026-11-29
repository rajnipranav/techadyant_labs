# Monthly Signals Review: publishing checklist

One film a month. The review lives on its own page, `/signals/monthly-review/` (latest embedded, earlier months as an archive). The Signals page (`/signals/`) carries only a slim teaser card and a tab row (All signals / Monthly review / Weekly digest); the
video also appears on the homepage "Latest films", `/videos/`, `llms.txt` and the Sanket "On Screen" section.

## Each month
1. Publish the video **public** on YouTube (the site embeds it, so do not leave it unlisted).
   Description: first line the hook, then "All signals, with sources: https://labs.techadyant.com/signals/?utm_source=youtube&utm_medium=description&utm_campaign=monthly-signals-review-<mon><yy>",
   then REAL chapters (never estimated ones; YouTube drops chapters beyond the video length), then playlist "Monthly Signal Digest".
2. Pinned comment: the month's closing question + the Signals link (UTM `pinned-comment`).
3. Site: add one entry to `app/lib/videos.ts`:
   - slug `monthly-signals-review-<month>-<year>`, poster `public/video/<slug>.jpg`
   - 3-4 hand-written takeaways (counts scored: moved / partly / stuck)
   - `placements: [{ type: 'signals', slug: 'monthly', heading: 'Monthly Signals Review', note: '...' }]`
   The weekly runner does this automatically when the title/description contains "signals" and "one pattern",
   "signals review" or "moved, partly or stuck"; check the entry and add takeaways by hand.
4. `npm run build`, push. Check `/signals/monthly-review/` and the teaser on `/signals/`.
5. Shorts cut from the review: description first line "Full review: https://youtu.be/<id>"; add the same
   pointer as a pinned comment.
