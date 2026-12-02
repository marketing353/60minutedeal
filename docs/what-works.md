# What works (weekly, every Monday)

One section per week, newest first. Fill it from the sources listed below and end each section with a verdict per page group: **DOUBLE DOWN / HOLD / STOP**. Cost per sale is the real scoreboard.

## Sources

| Metric | Where |
|---|---|
| Leads by landing page and source | The owner-copy email of each lead lists the landing page and the source (google / bing / direct / other). Vercel Analytics → Events → `lead_submit`, filtered by `page`. |
| Brief completion rate | Vercel Analytics: `lead_submit` ÷ `brief_start`, by `page`. `brief_step` shows where people drop out (step 1→2→3→4). |
| Calls, texts, VDP clicks | Vercel Analytics: `call_click`, `text_click`, `vdp_click` (by `page`). Dealer site analytics: sessions with `utm_source=usedcarssimivalley`, by `utm_campaign` (= page slug). |
| Search | Google Search Console and Bing Webmaster Tools: impressions, clicks, average position per page; queries at positions 5–20. |
| Outcomes (monthly, from the dealer) | Leads contacted, appointments set, appointments shown, sold, from the CRM's lead source "usedcarssimivalley.com". |

## Rules after launch (from the brief)

- No new page types for 4 weeks after launch. Only the daily feed rebuild and fixes.
- From week 4: reword pages to the exact Search Console queries at positions 5–20, at most 5 pages a round. Add guides only for Search Console gaps.

## Template

```
## Week of YYYY-MM-DD

| Page | Impr. | Clicks | Pos. | brief_start | lead_submit | Completion | Calls | VDP clicks |
|---|---|---|---|---|---|---|---|---|
| / | | | | | | | | |
| /used/... | | | | | | | | |
| /used-cars-under-... | | | | | | | | |

Dealer (month to date): leads __ · contacted __ · appointments __ · sold __ · cost per sale $__

Verdicts:
- Home + brief: HOLD
- Model pages: …
- Budget pages: …
- Guides: …
- /es: …
```
