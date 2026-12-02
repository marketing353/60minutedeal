# Owner inputs

Every fact the site states about the dealership comes from `src/config/site.ts`. This file records where each value came from and what is still open. Rule: nothing is invented. A missing value is `null`, and anything rendered through `todo()` prints `TODO:`, which fails the build (`scripts/check-build.mjs`).

Status as of 2026-12-02.

## 0. Authorisation (resolved)

| Item | Status | Source |
|---|---|---|
| Use of the dealership's name, address and phone | **Authorised** | The owner told us in this build's brief on 2026-12-02: "I am the dealer myself, you can pull feed from simivalleychryslerdodgejeepram.com/searchused.aspx". |
| Show its inventory | **Authorised** (same message) | Inventory is read from the dealer's own website; no third-party scraping. |
| Send it leads | **Authorised** (same message) | |

**Recommended:** keep a one-line email from the dealer principal or GM on file confirming the above. `DEALER.authorized` in `site.ts` is the off switch. Setting it to `false` removes the dealer branding from the copy, swaps the AutoDealer schema for Organization, and routes leads to the copy address only.

## 1. Facts on the site

| Input | Value used | Source | Open? |
|---|---|---|---|
| Operator line (footer, /about) | "usedcarssimivalley.com is operated by Simi Valley Chrysler Dodge Jeep Ram, 2350 1st Street, Simi Valley, CA 93065." | Owner: "I am the dealer". | Send the exact wording if you want different wording, or a legal entity name (`DEALER.legalName`; not shown until supplied). |
| Address | 2350 1st Street, Simi Valley, CA 93065 | Dealer site: structured data and hours page | — |
| Sales phone | 805-507-0334 | Dealer hours page lists it for Sales, Service and Parts | 805-387-9755 is not on the dealer site, so it is not used. Tell us if it should be. |
| Sales hours | Mon–Sat 9am–8pm, Sun 10am–7pm | Dealer hours page | — |
| DMV dealer licence # | Not shown | — | Optional. Send it if you want it in the footer. |
| SMS / click-to-text | **Off** (no Text button) | No SMS number is published | Send an SMS-capable number to switch on the Text button and the `text_click` event. |
| Pre-approval link | /apply-for-financing (preapproved.aspx 301s here) | Dealer site | — |
| Bad-credit page claims | Quotes from the dealer's finance page (finance.aspx) | Dealer site, read 2026-12-02 | Confirm the page is still accurate. |
| Review rating | **None shown**; /reviews links to Google, DealerRater, Yelp and Facebook | — | To show a rating, send the source, rating, count and the date it was read (`RATING` in site.ts). |
| Old claims ("8,000+ five-star reviews", "10,000+ customers", "six Saturdays" story) | **Removed** | — | They stay out unless documented. |

## 2. Inventory

- **Source:** the dealer's website, `searchused.aspx`. The search results list each vehicle's page, and each vehicle page carries its VIN, stock #, price, miles, photos, CPO flag and in-stock flag. The read runs on every build (`scripts/fetch-inventory.mjs`), and the daily cron rebuilds the site.
- **Safety:** a production build fails, and the last good deploy stays live, if fewer than 5 vehicles are read, more than 20% of vehicle pages fail, or the price disclaimer can't be read.
- **Optional later:** an authorised vAuto, HomeNet or DealerOn export URL. This only needs a new parser in the same script.

## 3. Leads

| Setting | Env var (Vercel) | Default in code | Open? |
|---|---|---|---|
| Resend API key | `RESEND_API_KEY` (or the old `ResendAPIKEY`) | — | **Required.** The old project already has `ResendAPIKEY`; reuse it. |
| From address | `LEAD_FROM` | `Used Cars Simi Valley <leads@usedcarssimivalley.com>` | The domain must be verified in Resend (it was, for the old site). |
| CRM ADF address | `LEAD_CRM_TO` | `Sales@cjdrofsimivalley.edealerhub.com` (the address the old site used) | **Confirm** it still imports into the CRM: send one test lead and check it appears as a prospect. |
| Owner copy | `LEAD_COPY_TO` | the marketing inbox the old site used | — |
| 30-day encrypted log | `LEAD_LOG_KEY` + `BLOB_READ_WRITE_TOKEN` | **Off** (nothing stored) | Turn on only if you want it. /privacy updates automatically on the next build. |

## 4. Compliance (needs the dealer's compliance contact)

1. **Consent wording.** We use the owner's draft, with the dealer as the only party because the dealer operates the site: *"By submitting, I agree that Simi Valley Chrysler Dodge Jeep Ram may contact me by call, text or email about my request, including with automated technology. Consent isn't a condition of purchase. Msg & data rates may apply. Reply STOP to opt out."* Get compliance approval or the final text.
2. **Price disclaimer.** Every grid shows the dealer's own sentence, read from its vehicle pages: *"Price includes $85 Doc Fee, $37 electronic registration fee, and any emission testing charge. Price does not include government fees and taxes, any finance charges, and $1.75 per new tire state tire fee."* After it comes the dealer's listing disclaimer. Get compliance approval.
3. **⚠ "Accessories: $2,995" in the price data.** Each of the 51 vehicles' price data (`data-pricelib` on the dealer's vehicle pages) contains `Accessories:2995.0` as a separate line, alongside `Selling Price` and `INTERNET PRICE` (= selling price + $85 doc + $37 EVR + $50 smog). The advertised price shown here and on the dealer's site does **not** include it. If a $2,995 accessories package is charged on top of the advertised price, the advertised price may not comply with Vehicle Code 11713.1 or the CARS Act total-price rule. **Have compliance confirm** that either nothing is added, or the advertised price changes.
4. **CARS Act (since 2026-10-01).** The first written reply to a lead about a specific vehicle or financing must show the total price. The sales team's lead-response templates should do this.
5. **Payment examples** state 11.19% APR (Experian's Q2 2026 used-car average), 10% down, "with approved credit", before tax and fees. Confirm compliance is happy with that wording.

## 5. Brand and assets

- **⚠ Phone number in the vehicle photos.** The dealer's own inventory photos carry a printed frame showing **805-581-9090**, plus the Chrysler, Dodge, Jeep and Ram marks. This site uses **805-507-0334**, the number on the dealer's hours page. Confirm which number sales wants buyers to call, and whether 805-581-9090 is still answered. The photos are shown as the dealer publishes them; we don't edit them.
- **Certified pre-owned flag.** On 2026-12-02 none of the 51 vehicles was flagged CPO on the dealer site, so /certified-pre-owned shows "none on the lot". If some are certified, set the CPO flag in the DealerOn inventory tool and they will appear after the next daily rebuild.

- Favicons: `public/favicon.svg` was redrawn from the icon supplied in the brief. The PNG, ICO and manifest set is generated from it with `npm run favicons`. The original files were not in the repo; drop them into `/public` if they differ.
- No Chrysler, Dodge, Jeep or Ram logos or OEM imagery are used in the site design. Vehicle photos come from the dealer's own inventory, including its photo frame (see above).

## 6. Decisions for the owner

- **Ad tags.** The old site loaded the Meta Pixel, Google Ads tags and the Meta Conversions API. The new site has none, only Vercel Web Analytics. If paid campaigns point here, their conversion tracking stops when this merges. Say if you want them back; that also changes /privacy (CPRA "sharing" and an opt-out link).
- **Vercel Web Analytics custom events** (`brief_start`, `lead_submit` and the others) need a Vercel plan that includes custom events (Pro or above).
