# report-configs/

One JSON config per report. Drives the `npm run publish-report` automation.

## Workflow

1. Copy `_template.json` to `<your-slug>.json`. Use the same slug as your PDF filename (lowercase, hyphenated).
2. Fill in the required fields. Point `source.pdf`, `source.preview`, `source.cover` at your local files.
3. (Optional) Add a `signal` block to also publish a signal entry announcing this report.
4. (Optional) Add a `briefing` block to also add a briefing entry that references this report.
5. Run from the repo root:

       npm run publish-report -- <your-slug>           # local-only (no upload)
       npm run publish-report -- <your-slug> --upload-r2 # upload full PDF + preview to Cloudflare R2

6. Review `git status`, then commit and push:

       git add -A
       git commit -m "publish: <your-slug>"
       git push origin main

## What the script does

- Validates every required field and asset (catches the `.pdf.pdf` trap).
- **Covers and free previews live in the Cloudflare library bucket, not in git.** Upload the cover to `labs-techadyant-library/covers/` and the free PDF to `labs-techadyant-library/free reports/`, then set config `cover` and `previewObject` to their `https://library.techadyant.com/...` URLs (spaces as `%20`). The script HEAD-checks the cover URL and writes both URLs into `data.ts`. It never copies anything into `public/covers` or `public/previews` (legacy: `--local-cover`).
- Paid PDF and data workbook live in the private `techadyant-reports` bucket. Set config `object` (e.g. `my-report.pdf`) and `dataObject` (e.g. `data/Data_Workbook.xlsx`) to the exact R2 keys; also `priceWithData` / `dataFilename` for the data tier.
- Uploads full PDF and preview to Cloudflare R2 when using `--upload-r2`.
- **Writes `report-configs/<slug>.cms.sql`: run it in Supabase before deploying.** `npm run build` regenerates `data.ts` from the `cms_reports` table, so a report that is not in that table 404s on the live site.
- Inserts or updates the entry in `app/reports/data.ts` and `functions/api/_shared.js`.
- If the config has a `signal` block: inserts/updates `app/signals/data.ts` (keyed by signal slug).
- If the config has a `briefing` block: inserts/updates `app/briefings/data.ts` (keyed by briefing title).
- Runs `npm run sync-meta` to refresh page count + reading time.

## Optional: signal block

Add a `signal` block (no leading underscore) to publish a signal entry announcing the new report. Minimum fields:

```json
"signal": {
  "no": "S-005",
  "excerpt": "1-2 sentences for the signals index card.",
  "takeaways": ["...", "...", "..."]
}
```

All other fields default sensibly: `title` becomes "New report: <report title>", `domain` inherits from the report, `date` / `dateLabel` mirror the report's publication date, `status` is `'live'`. You can override any of them in the signal block. You can also supply a full `body` array for a longer signal — see the `SignalBody` type in `app/signals/data.ts`.

Signal slug defaults to `<report-slug>-launch`. Override via `signal.slug`.

## Optional: briefing block

Add a `briefing` block to add an entry to the briefings page and homepage:

```json
"briefing": {
  "date": "15 Jun 2026",
  "title": "A Briefing Title Linked to This Report",
  "tag": "Executive brief",
  "read": "5 min",
  "blurb": "A 1-2 sentence blurb."
}
```

All five fields are required when the block is present. Briefings are keyed by title (no slug field), so re-running the script with the same `briefing.title` updates in place.

## Required env for R2 upload

Create `.env.local` in the repo root (gitignored):

    R2_S3_ENDPOINT=https://<accountid>.r2.cloudflarestorage.com
    R2_ACCESS_KEY_ID=<R2 S3 API token>
    R2_SECRET_ACCESS_KEY=<R2 S3 API secret>
    R2_BUCKET=labs-techadyant-library
    R2_OBJECT_PREFIX=reports
    R2_PUBLIC_BASE=https://library.techadyant.com
    R2_FREE_PREFIX=free reports

These are read only when you pass `--upload-r2`. Local-only runs work without them.

## Slug rules

- Lowercase letters, digits, hyphens only.
- Same string used in: config filename, PDF filename in R2, cover image filename, preview PDF filename, and the `slug` field inside the config.
- The script verifies all of these match before writing anything.
