# usedcarssimivalley.com

Used-car lead site for Simi Valley Chrysler Dodge Jeep Ram. The pages are static and prerendered with Astro and Tailwind. One serverless function delivers leads, and Vercel Web Analytics does the tracking. The goal is qualified leads delivered to the dealer's CRM as ADF/XML.

## How it fits together

```
dealer website (searchused.aspx + each vehicle page)
        │  scripts/fetch-inventory.mjs (every build)
        ▼
.cache/inventory.json ──► astro build ──► scripts/check-build.mjs (quality gate)
public/stock-history.json                      │   writes sitemap.xml, sitemap-vdp.xml, robots.txt,
public/vehicle-history.json                    │
public/photos/{vin}/*.webp                     │
                                               │   build-manifest.json, indexnow.json
                                               ▼
                                         Vercel deploy
visitor ─► 60-second brief / trade form ─► POST /api/lead ─► Resend ─► CRM (ADF/XML) + owner copy
Vercel Cron: /api/cron/rebuild (daily deploy hook) · /api/cron/indexnow · /api/cron/purge-leads
```

| Path | What it is |
|---|---|
| `src/config/site.ts` | **Owner inputs**: dealer facts, consent text, payment assumptions. Nothing is invented; see `docs/owner-inputs.md`. |
| `src/data/catalog.mjs` | The 12 models (in demand order), the 4 budget bands, makes, body types, and the page rules (`INDEX_FLOOR`, `SOLD_PAGE_DAYS`, `EMPTY_PAGE_DAYS`). A model or budget page is built while the feed has stock or had it in the last 60 days. |
| `scripts/lib/enrich.mjs` | Inventory sync: VIN history (sold after 2 missed builds; >30% vanishing = broken feed), photos copied to WebP, NHTSA VIN decode, recalls and complaints, alert email. |
| `src/data/make-content.ts`, `body-content.ts`, `towns.ts` | Hand-written copy for make hubs, body-type hubs and town pages. |
| `src/data/model-content.ts`, `budget-content.ts` | Hand-written, sourced copy per model (all 12, so a page appears as soon as stock does) and per price band. Facts and sources are in `docs/research/`. |
| `src/pages/` | Routes, listed below. |
| `src/pages/api/lead.ts` | Lead endpoint: validation, honeypot, timing check, rate limit, ADF build, delivery with retry and an alert email. |
| `src/lib/lead/` | `validate`, `adf`, `deliver`, `log` (optional 30-day encrypted log), `ratelimit`. Unit-tested in `tests/`. |
| `scripts/check-build.mjs` | Build gate (below). |
| `docs/` | `owner-inputs.md`, `what-works.md` (weekly report), `sample-lead-adf.xml`, and `research/` (the sources behind the copy). |

## Routes

| Route | Built when | noindex when |
|---|---|---|
| `/cars/{slug}` (vehicle page; slug is year-make-model-trim-last 8 of VIN) | Car in stock, or gone ≤ 30 days (shown as Sold) | Car is off sale. After 30 days it 301s to the model page, or to the make page if the model has no stock |
| `/used/{model}` | Stock now or in the last 60 days | < 3 cars. After 60 days with none, it 301s to the make page |
| `/used/{model}/{year}` | ≥ 3 cars of that model and year | — |
| `/used/{jeep,ram,dodge,chrysler,other}` | Always | < 3 cars |
| `/used-trucks`, `/used-suvs`, `/used-minivans`, `/used-hybrids-phevs` | Always | < 3 cars |
| `/used-cars-under-{amount}` | Stock now or in the last 60 days | < 5 cars |
| `/near/{thousand-oaks,moorpark,camarillo,porter-ranch}` | Always (each written separately; no name-swapped pages) | — |

The redirects are worked out at build time in `astro.config.mjs` from `.cache/inventory.json` and the history files, and sent to Vercel as 301 routes.

## Inventory sync

Each build reads the dealer site, then `scripts/lib/enrich.mjs`:

1. Upserts each car by VIN into `vehicle-history.json`. That file is fetched back from the live site, so history survives deploys. The first build it is missing, a car goes off sale; after two missed builds it is marked sold. If more than 30% of active cars vanish at once, the feed is treated as broken: nothing is marked sold, an alert is sent, and a production build fails.
2. Checks price parity. The advertised price must equal the dealer's INTERNET PRICE, and Selling Price + doc + EVR + smog must equal it too. A car that fails is withheld and an alert is sent.
3. Copies photos to `public/photos/{vin}/{n}-{480,960}.webp` (gitignored, about 40 MB).
4. Decodes VINs (NHTSA vPIC), and looks up recalls for the model and year (cached 7 days) and complaints for model-years with 3 or more cars.

## Commands

    npm install
    npm run dev          # reads inventory (cached 24 h), then astro dev
    npm run build        # inventory -> astro build -> quality gate
    npm test             # lead pipeline and inventory sync unit tests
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
- two indexable pages sharing more than 20% of their body text (5-word shingles; shared components marked `data-shared`, inventory cards and forms are excluded; vehicle pages are not compared with each other)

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
| `ALERT_TO` | no | Inventory sync alerts (feed broken, price mismatch). Falls back to `LEAD_COPY_TO`. Production only |

## Tracking

Vercel Web Analytics events, each tagged with `page`: `brief_start`, `brief_step`, `lead_submit`, `call_click`, `text_click`, `vdp_click`. Cards link to this site's own vehicle pages. The few remaining links to the dealer site carry `utm_source=usedcarssimivalley&utm_medium=referral&utm_campaign=<page slug>`. Custom events need a Vercel plan that includes them.

## SEO

- One host, `https://usedcarssimivalley.com`; www 301s to it. Self-referencing canonicals.
- `sitemap.xml` (all other pages) with real lastmod (it changes only when a page's text changes), and `sitemap-vdp.xml` (vehicle pages; lastmod is when the car's price or details last changed).
- `robots.txt` allows all crawlers and disallows `/api/`, `/search`, the thank-you pages, and sort/colour query strings. The thank-you pages are also noindex.
- Schema: AutoDealer, WebSite, ItemList (linking our own vehicle pages), Car with Offer (on sale only), BreadcrumbList, FAQPage, WebApplication (calculator), Article (guides).
- `hreflang` links `/` with `/es`, and `/thank-you` with `/es/thank-you`.
- IndexNow: the key file is in `/public`; the daily cron submits URLs that changed in the latest build, plus vehicle pages that have just switched to a redirect.
