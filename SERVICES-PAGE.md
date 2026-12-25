# Services page (`/services/`)

Plan: "Services page UX and UI plan" (Claude Doc). All three rounds were built in one pass.

## Order

1. `ServicesHero`: serif H1, "Start an enquiry" and "See sample work", "At a glance" list.
2. `IndexLine` (shared with home): published reports, corridors, signals, ecosystems, counted at build.
3. `OffersBand`: bespoke research and DPRs.
4. `EngagementTable`: four shapes, stacked on phones.
5. `SampleWork` (`#samples`): three covers, Free or Paid taken from the report data, free first.
6. `ProcessRule`: four steps.
7. `IndependenceList`: five promises.
8. `EnquiryBand` (`#enquiry`): what happens next, and the form.
9. ComplyOS line, only when `SHOW_COMPLYOS` is on.

Components are in `app/components/services/`; styles are the `sv-` block in `app/globals.css`, scoped so
other pages are not affected.

## Keep in step

- Engagement ids in `engagements.ts` must have a label in `ENGAGEMENT_LABELS` in `functions/api/commission.js`.
- `CommissionForm` is shared with `/licensing/`, which keeps the broader choices (by `source`).

## Open question

Whether a named person should lead commissioned work on this page.
