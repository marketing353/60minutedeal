# Why Google rewards moesbarbershop.ca and clipandchill.com, and what we took from them

December 10, 2026. Inputs: Moe's Barbershop Search Console export (Sept 9 – Dec 8, 2026), Semrush organic positions for clipandchill.com (Canada, 451 keywords), the live HTML, robots.txt, sitemaps and llms.txt of both sites, and Semrush US keyword data for our topics.

Both are barbershops, so we copied the patterns, not the topics.

## 1. Moe's Barbershop: a 100× rise in 3 months from two reference guides

| Week of | Clicks | Impressions |
|---|---|---|
| Sept 9 | 18 | 373 |
| Oct 14 | 36 | 4,435 |
| Nov 11 | 71 | 8,839 |
| Dec 2 | 168 | 41,548 |

- **Two pages earn 72% of all impressions.** `/blog/buzz-cut-guide` (46,098) and `/blog/clipper-guard-numbers-explained` (42,129) together get 88,227 of 122,790 impressions and 280 of 748 clicks. 592 different guard and buzz-cut queries reach them.
- **The topic is a lookup, not an opinion.** "How many mm is a #2 guard" has one correct answer, and a table answers every variant at once. Google can lift the table and the first sentence into a featured snippet or an AI Overview.
- **How each winning guide is built** (every point checked in the live HTML):
  1. A title containing the answer's keywords and a format promise: *"Clipper Guard Sizes in mm: #1, #1.5, #2, #3 and Up (Chart)"*.
  2. A meta description that already contains the answer: *"a #1 is 3 mm, a #1.5 is 4.5 mm, a #2 is 6 mm…"*.
  3. A **"Quick answer:"** paragraph directly under the H1.
  4. The **full chart in an HTML `<table>`** as the first section.
  5. H2s that copy searches exactly: "Which guard for a buzz cut?", "What's the shortest buzz cut?".
  6. Six FAQ questions that copy the long-tail queries exactly ("How many mm is a 1.5 guard?"), with FAQPage schema.
  7. Contextual links to sibling guides inside the text, then a **"Keep reading"** block of 3 related guides.
  8. A local CTA ("we're at 99 Trafalgar Rd, Erin").
  9. `BlogPosting` schema with a Person author, a publisher, an image, `datePublished` and `dateModified`; `og:type=article` with `article:published_time` and `article:modified_time`; a visible date and byline.
  10. About 1,200 words. Long enough to be complete, short enough to stay on topic.
- **Search sends AI-assistant traffic too.** 54 queries have 8 or more words, for example "pros and cons of barber shop appointments for a 67-year-old man" and "suggest popular buzz cut styles, guard lengths, and ideal face shapes" (212 impressions). These look like AI Mode or assistant prompts. The site has an `llms.txt` and a robots.txt that welcomes AI crawlers.
- **The Google Business Profile does real work.** About 600 of the page URLs are `?rwg_token=` links, which come from Reserve with Google bookings: 74 clicks booked straight from Google.
- **Technical basics are clean:** Astro (our framework), static HTML, one canonical host, `max-image-preview:large`, a BreadcrumbList on every page, LocalBusiness schema with a ReserveAction, an RSS feed, and every image with alt text.
- **Service-area pages are small** (`/areas/rockwood`, 355 words) and barely matter: the largest gets 604 impressions.

## 2. Clip & Chill: ranks on reviews and its brand, not its pages

- **About 90% of estimated traffic is its own name** ("clip and chill barbershop", "clip and chill"). Its strength is the Google Business Profile: 5.0★ from 808+ reviews, a knowledge panel, sitelinks and the local pack. Reviews appear in 419 of its 451 tracked SERPs.
- **One guide punches above the rest:** `/textured-crop-guide` is #5 for "french crop" (6,600 searches/month). It has the same structure as Moe's: a table, question H2s, an FAQ and 1,500 words in the server-rendered HTML.
- **What fails, and why:**
  - **About 45 name-swapped neighbourhood pages** (`/barber-lorne-park`, `/barber-dixie`, `/barber-brampton`…). Their 262 rankings have a median position of 55, and only 8 reach the top 10. Most rank for *competitors'* brand names, which is a doorway-page footprint.
  - **Those pages are a JavaScript shell.** The HTML Google receives has about 83 words, and its H1 is the home page's H1. Only the guides are pre-rendered.
  - **Both `www` and non-`www` URLs rank** for the brand (#1 and #10), so link equity is split by a canonical/redirect gap.
  - Images are hotlinked from a free image host (postimg.cc), and the logo doubles as the og:image.
- It does have strong `llms.txt` and AI-crawler robots rules, plus heavy schema (BarberShop, Reviews, OfferCatalog, Speakable).

## 3. Where usedcarssimivalley.com already matches or beats them

We already: render every page statically, use one host with self-canonicals, set `max-image-preview:large`, use BreadcrumbList, FAQPage, AutoDealer, ItemList and Car + Offer schema, put an answer-first paragraph, tables and sources on every guide, use hreflang (en/es), and run IndexNow and a sitemap whose lastmod changes only when content changes. The build gate also blocks the Clip & Chill failure modes: thin or duplicate pages (the 20% similarity limit), orphan pages and broken links.

## 4. Gaps we fixed in this change

| Gap (vs. Moe's) | Change |
|---|---|
| Guide schema was a bare `Article` (author = a name only, no datePublished, publisher, image or mainEntityOfPage) | `articleSchema()`: complete Article with both dates, publisher (the dealer, with logo), author, image, `mainEntityOfPage` and `isPartOf` the WebSite |
| `og:type` was `website` on guides; no article dates | `og:type=article` plus `article:published_time` and `article:modified_time` on guides |
| No visible publish date or byline | "Published … · By Simi Valley Chrysler Dodge Jeep Ram" with `<time datetime>`; the reviewer is added automatically once `REVIEWER` is filled in |
| Answer paragraph not labelled | Labelled **Quick answer** box |
| Guides linked to inventory but not to each other | **Keep reading**: 3 related guides per guide (a topic cluster) |
| `/guides` had no list schema; its intro said "Seven" while listing 8 | CollectionPage + ItemList; the count is computed |
| WebSite schema had no `@id` or publisher | `websiteSchema()` with `@id`, language and publisher |
| No `llms.txt` | `/llms.txt` built at deploy from the pages' own H1s, descriptions and dealer schema, so it can't drift from the site; robots.txt points to it |
| No lookup/chart guides | New chart guides on topics with high volume and low difficulty (below) |

## 5. Our version of the "clipper guard chart"

Semrush US data (December 2026):

| Query | Volume/mo | Difficulty | Built? |
|---|---|---|---|
| ram 1500 towing capacity | 6,600 | 21 | **Built**: `/guides/ram-1500-towing-capacity-by-year` |
| jeep gladiator towing capacity | 5,400 | 39 | next |
| jeep wrangler towing capacity | 2,900 | 22 | next |
| jeep grand cherokee towing capacity | 2,400 | 26 | next |
| dodge durango towing capacity | 1,900 | 13 | next |
| jeep wrangler gas mileage | 1,900 | 13 | next |
| how many miles is too many for a used car | 1,600 | 26 | **Built**: `/guides/how-many-miles-is-too-many-for-a-used-car` (with live figures from the lot) |
| good mileage for a used car | 880 | 17 | (same page) |
| ventura county sales tax | 720 | 10 | **Built**: `/guides/car-sales-tax-ventura-county` |
| simi valley sales tax | 390 | 11 | (same page) |
| ram 1500 bed size / dimensions | 880 / 720 | 6 / 6 | next |
| car payment on 30000 | 320 | 78 | skip: too hard for the volume |

Rules for every new chart guide: one search intent per page; the number in the title and the meta description; a quick answer; the chart as an HTML table; question H2s; an FAQ that copies the real queries; every figure linked to a primary source; local context (Ventura County) where it is true; links to live stock.

**Correction found while researching:** the site said the 2025 Ram 1500's 11,600 lb was the highest towing rating. Ram's own charts rate 2019–2024 HEMI trucks at 12,750 lb. This is fixed on `/used/ram-1500`, `/guides/ram-1500-best-years` and the Ram 2500 comparison. Ram's 2026 HEMI figure is still unconfirmed (11,470 lb in the June 2025 launch release; 11,320 lb reported later), so the site no longer states it as fact.

## 6. Off-site and owner actions (can't be done in code)

1. **Fill in `REVIEWER`** in `src/config/site.ts` (a named sales or finance manager who checks the guides). Moe's shows "By Moe"; a named, accountable person is the biggest E-E-A-T gap left.
2. **Fill in `RATING`** only from a source the dealer can show. Self-served review stars on a LocalBusiness don't show in Google, but the number on the page builds trust and helps conversions.
3. **Google Business Profile:** Moe's gets bookings straight from its GBP. Ask whether the dealer's GBP can list this site as the "used inventory" link, and keep posting there.
4. **Original photos for guides.** Neither competitor has great images, but Google Discover and image results need a 1200 px+ image per article. One real lot photo per guide (for example, a Ram 1500 hitched to a trailer) would let us drop the logo fallback.
5. **Measure:** add the new guides to `docs/what-works.md`. Expect impressions within 2–4 weeks and clicks to lag, the same curve as Moe's.
