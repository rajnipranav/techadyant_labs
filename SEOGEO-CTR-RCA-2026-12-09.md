# CTR drop — root-cause analysis (2026-12-09)

Source: Google Search Console, property `sc-domain:techadyant.com` filtered to
`labs.techadyant.com`. Last 28 days (to 6 Dec) vs the previous 28 days, plus the
91-day daily series, live SERP checks on 9 Dec and a crawl of all 2,532
sitemap URLs.

## What actually happened

| | previous 28 days | last 28 days | change |
|---|---|---|---|
| Clicks | 160 | 245 | **+53%** |
| Impressions | 15.8K | 34.8K | +120% |
| CTR | 1.0% | 0.7% | -0.3 pt |
| Avg position | 15.8 | 17.2 | +1.4 (worse) |

Daily CTR fell from roughly 1.5% (Sept–Oct) to 0.4–0.9% from mid-November,
while daily clicks rose from ~5 to ~9. **CTR fell because impressions grew
faster than clicks, not because clicks were lost.**

## Root causes, in order of size

1. **Mix dilution from new navigational impressions (~70% of the CTR drop).**
   Google started showing Atlas company pages for the company's own name, at
   positions 7–13 under the official site: "mahindra aerospace" 89 → 1,882
   impressions, plus "centum electronics" (545), "bharat electronics" (525),
   "brahmos aerospace" (203), "cochin shipyard" (174), "hindustan shipyard"
   (142), "skyroot aerospace" (131), "pidilite industries" (113). These
   searchers want the company itself; they almost never click a third party.
   Impressions at positions 11–20 went from 451 to 4,188. Sections:
   players 2.6K → 8.5K impressions, military aerospace 1.0K → 3.7K, defence
   pillars 1.4K → 3.8K, space 0.5K → 1.9K.
2. **Brand regression caused by the 16 Nov title change.** Dropping the
   " — Techadyant Labs" title suffix left the home page with no brand in its
   title. The home page fell from position 3.3 to 7.3 (clicks 7 → 1), and on
   9 Dec a search for "techadyant labs" showed techadyant.com, YouTube and
   LinkedIn but not the labs site.
3. **Matangi lost page 1 to fresher coverage.** Clicks 15 → 5, position
   6.4 → 6.7 page-level, 9.5 → 10.6 for "matangi ship". The SERP now has an AI
   Overview plus Sept–Nov 2026 articles on the armed Navy order. Our dossier was
   last verified 9 Sept and still said "no induction order, no weapon fit".
4. **AI Overview on OSCOM.** "oscom odisha" clicks 9 → 5 at a stable
   position (5.3 → 6.9) and impressions. The AI Overview answers "what / full
   form" directly and cites two of our pages; fewer searchers need to click.

Not causes: no noindex, canonical or crawl errors on the 2,532 sitemap URLs;
the 16 Nov canonical and sitemap fixes are live and clean.

## Fixed in this batch (not yet built or deployed)

- `app/lib/seoText.ts`: `withBrand()` appends " | Techadyant Labs" only when the
  title still fits in 60 characters; `sentenceMeta()` builds descriptions from
  whole sentences instead of cutting mid-clause.
- Home page title is now brand-first (`Techadyant Labs: India Industrial
  Intelligence & Data`); reports, signals, Atlas and Sanket hubs carry the brand.
- Company dossiers (defence, military aerospace, space, drones, counter-UAS):
  title is now `<Name>: Orders, Programmes & Supply Chain` (or `<Name>: India
  Supply-Chain Profile`) instead of `<Name> — India Defence Ecosystem`, branded
  when it fits; descriptions end on a full sentence.
- Player pages: branded when the title fits; descriptions end on a full sentence.
- Matangi dossier updated and re-verified 9 Dec: reported specs (~12–13 m, up to
  ~50 knots, >2,000 kg payload), the reported iDEX SPRINT order for 12 armed
  USVs, first two craft dispatched January 2026, two new FAQs, timeline,
  procurement row, five new sources (secondary reporting; marked as reported).
  New title and description.
- OSCOM explainer: title and description now promise the map and value chain
  that the AI Overview cannot show.
- Mahindra Aerospace snippet title shortened to fit (was 70 characters).

## Expect

Headline CTR will stay below October levels while navigational impressions
keep growing; judge progress on clicks and on CTR at positions 1–10. Re-check
in 3–4 weeks: brand query position for the home page, "matangi ship"
position, and clicks on the company dossiers.

## Backlog

- Company dossiers sit at 7–13 for brand queries. Moving them up needs content
  only an independent source has (order books, programme status tables) and
  internal links from reports and signals.
- AI report `/reports/india-ai-industrial-transition-2026-2035/` slipped
  8.2 → 10 (clicks 3 → 0). Refresh with 2026 data.
- Keep high-traffic dossiers on a re-verification cycle (quarterly) so they do
  not go stale against news, as Matangi did.
- Search Console shows 2,073 pages "not indexed" against 2,417 indexed; review
  the reasons in the Pages report.
