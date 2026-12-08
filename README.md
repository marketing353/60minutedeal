# usedcarssimivalley.com

Used-car lead site for Simi Valley Chrysler Dodge Jeep Ram. The pages are static and prerendered with Astro and Tailwind. One serverless function delivers leads, and Vercel Web Analytics does the tracking. The goal is qualified leads delivered to the dealer's CRM as ADF/XML.

## How it fits together

```
dealer website (searchused.aspx + each vehicle page)
        │  scripts/fetch-inventory.mjs (every build)
        ▼
.cache/inventory.json ──► astro build ──► scripts/check-build.mjs (quality gate)
public/stock-history.json                      │   writes sitemap.xml, robots.txt,
                                               │   build-manifest.json, indexnow.json
                                               ▼
                                         Vercel deploy
visitor ─► 60-second brief / trade form ─► POST /api/lead ─► Resend ─► CRM (ADF/XML) + owner copy
Vercel Cron: /api/cron/rebuild (daily deploy hook) · /api/cron/indexnow · /api/cron/purge-leads
```

| Path | What it is |
|---|---|
| `src/config/site.ts` | **Owner inputs**: dealer facts, consent text, payment assumptions. Nothing is invented; see `docs/owner-inputs.md`. |
| `src/data/catalog.mjs` | The 12 models (in demand order) and the 4 budget bands. A page is built only if the feed has stock now or had it in the last 30 days. |
| `src/data/model-content.ts`, `budget-content.ts` | Hand-written, sourced copy per model (all 12, so a page appears as soon as stock does) and per price band. Facts and sources are in `docs/research/`. |
| `src/pages/` | Routes. `used/[model].astro` and `used-cars-under-[amount].astro` are generated from the feed. |
| `src/content/blog/*.md` | Blog posts, in the same format as moesbarbershop.ca's blog (the part of that site that earns ~95% of its Google impressions): one high-volume question per post, a bold **Quick answer**, a chart, FAQ frontmatter (FAQPage schema), `sources` and `models`. Rendered by `src/pages/blog/[...slug].astro` with BlogPosting + Breadcrumb + FAQ schema and "Keep reading" links by shared tags. Hub: `/blog`; feed: `/rss.xml`. |
| `src/data/areas.ts` | One page per town (`/areas/[slug]`), copied from moesbarbershop.ca's `/areas/[town]`. Each town needs its own intro and FAQ: the build gate fails pages that share >20% of text. Hub: `/areas` (old `/serving-ventura-county` 301s there). |
| `src/pages/llms.txt.ts` | `/llms.txt` summary for AI assistants, generated from the owner inputs, areas, live models and posts. `robots.txt` (written by the build gate) names and allows the main search and AI crawlers. |
| `src/pages/api/lead.ts` | Lead endpoint: validation, honeypot, timing check, rate limit, ADF build, delivery with retry and an alert email. |
| `src/lib/lead/` | `validate`, `adf`, `deliver`, `log` (optional 30-day encrypted log), `ratelimit`. Unit-tested in `tests/`. |
| `scripts/check-build.mjs` | Build gate (below). |
| `docs/` | `owner-inputs.md`, `what-works.md` (weekly report), `sample-lead-adf.xml`, and `research/` (the sources behind the copy). |

## Commands

    npm install
    npm run dev          # reads inventory (cached 24 h), then astro dev
    npm run build        # inventory -> astro build -> quality gate
    npm test             # lead pipeline unit tests
    npm run favicons     # regenerate PNG/ICO/manifest from public/favicon.svg
    npm run build:fixture  # build offline from tests/fixtures/inventory.json (refused in production)
    node scripts/page-table.mjs > docs/launch-pages.md   # page table after a build

## The build gate (`scripts/check-build.mjs`)

The build fails on any of these:

- a rendered `TODO:`
- a price without its stock # and VIN, or a priced page without the dealer disclaimer
- a form without an unticked, required consent checkbox
- a broken internal link
- an indexable page more than 2 clicks from home
- a page without exactly one H1
- HTML over 150 KB
- a missing favicon file
- a model or budget page with no stock and no "none in stock" notice
- two indexable pages sharing more than 20% of their body text (5-word shingles; shared components marked `data-shared`, inventory cards and forms are excluded)

`scripts/sim-debug.mjs /a /b` prints the shared phrases between two built pages.

The inventory step also fails a production build if fewer than 5 vehicles are read, more than 20% of vehicle pages fail to parse, or the dealer's price disclaimer can't be read. Vercel then keeps the last good deploy live.

## Environment variables (Vercel → Project → Settings → Environment Variables)

| Name | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` (or `ResendAPIKEY`) | yes | Sends lead emails |
| `LEAD_CRM_TO` | recommended | CRM ADF address (defaults to the one the old site used) |
| `LEAD_COPY_TO` | recommended | Readable copy of every lead |
| `LEAD_FROM` | no | Defaults to `leads@usedcarssimivalley.com` (verified Resend domain) |
| `CRON_SECRET` | yes | Vercel Cron auth for `/api/cron/*` |
| `VERCEL_DEPLOY_HOOK_URL` | yes | Daily rebuild (Project → Settings → Git → Deploy Hooks) |
| `LEAD_LOG_KEY`, `BLOB_READ_WRITE_TOKEN` | no | Turns on the 30-day encrypted lead log (off by default) |

## Tracking

Vercel Web Analytics events, each tagged with `page`: `brief_start`, `brief_step`, `lead_submit`, `call_click`, `text_click`, `vdp_click`. Links to the dealer's vehicle pages carry `utm_source=usedcarssimivalley&utm_medium=referral&utm_campaign=<page slug>`. Custom events need a Vercel plan that includes them.

## SEO

- One host, `https://usedcarssimivalley.com`; www 301s to it. Self-referencing canonicals.
- `sitemap.xml` with real lastmod (it changes only when a page's text changes).
- `robots.txt` allows all crawlers and disallows `/api/`. The thank-you pages are noindex.
- Schema: AutoDealer, ItemList of Car offers, BreadcrumbList, FAQPage, WebApplication (calculator), Article (guides).
- `hreflang` links `/` with `/es`, and `/thank-you` with `/es/thank-you`.
- IndexNow: the key file is in `/public`; the daily cron submits URLs that changed in the latest build.
