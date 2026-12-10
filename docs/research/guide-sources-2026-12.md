# Sources for the December 2026 lookup guides

Checked 2026-12-10. Each figure below was read from the source itself, not from memory.

## /guides/car-sales-tax-ventura-county
- Rates: CDTFA "Tax Rates Effective October 1, 2026" (SalesTaxRates10-1-26.xlsx). Every listed place has the same rate in the January 1, 2027 table (SalesTaxRates1-1-27.xlsx). The data lives in `src/data/sales-tax.ts`; update `RATES_AS_OF` / `RATES_CHECKED` there.
- Los Angeles County General Retail Transactions and Use Tax, 0.50%, 10/1/2026 to 9/30/2031: CDTFA-823.
- Santa Paula's new 1.0% tax from 4/1/2025: CDTFA-105, rev. 10-26.
- Rate follows the registration address: CDTFA Publication 105 ("…at the tax rate in effect at the California location where your customer will register or license their purchase. This is true regardless of where the item is sold or delivered.").
- Trade-in not deductible ($20,000 car with a $4,000 trade-in is taxed on $20,000); doc fees taxable; DMV license fees, finance charges and the smog certificate fee not taxable; dealer-installed extras taxable: CDTFA Publication 34 (October 2025).

## /guides/how-many-miles-is-too-many-for-a-used-car
- 10,812 average miles per light-duty short-wheelbase vehicle, 2024: FHWA Highway Statistics, Table VM-1 (updated February 2026).
- "12,000–15,000 miles a year" national range; "potential costly fixes that may be hiding in an underused car"; "More miles won't kill a car, but prior neglect will.": iSeeCars, how many miles should a used car have.
- 5.4% average chance of reaching 250,000 miles; trucks 11.1%, SUVs 4.8%, passenger cars 3.4%; over 395 million vehicles: iSeeCars Longest Lasting Cars study, September 15, 2026.
- Odometer disclosure for model year 2011 and newer until 20 years old: 49 CFR 580.17; in effect January 1, 2021 (Federal Register, November 26, 2019).
- "Licensed dealers selling used cars must have a NMVTIS report to show you.": California Attorney General, consumers/general/cars.
- Not used, because it couldn't be verified: S&P Global average vehicle age (page refused requests), Consumer Reports and Carfax mileage advice (paywall/403).

## /guides/ram-1500-towing-capacity-by-year
See docs/research/model-sources.md, Ram 1500 (f) Towing.
