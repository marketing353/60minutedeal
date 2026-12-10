# Towing guide sources (checked 2026-12-10)

Every figure in the four towing guides comes from the manufacturer's specification
sheets on the Stellantis media site, served from
`https://s3.amazonaws.com/chryslermedia.iconicweb.com/mediasite/specs/<file>`.
The exact file for each year is listed in each guide's `SHEETS` constant and on the page's Sources list.
Figures were read from the PDFs with `pdftotext -layout` and spot-checked against the towing tables.

## Jeep Gladiator (`/guides/jeep-gladiator-towing-capacity`)
- Max 7,650 lb 2020–2022; 7,700 lb 2024–2027. The 2023 sheet prints both 7,650 (summary) and 7,700 (table).
- Rubicon automatic 7,000; manual best 4,500 (2020–2024); 3.0 EcoDiesel 6,500 (2021–2023).

## Jeep Wrangler (`/guides/jeep-wrangler-towing-capacity`)
- 2-door 2,000 lb every year 2012–2027 (2016 2-door from the FCA Canada sheet).
- 4-door 3,500 lb; JK (2012–2018) Unlimited with the 3.21 axle is 2,000 lb, 3.73/4.10 needed for 3,500.
- 5,000 lb from 2024: 4-door Rubicon, 8-speed automatic, 4.10 axle (2024 table: 3.6 and 2.0T rows; 4.56/4.88 rows and manual stay 3,500).
- 4xe (2021–2025 sheets), Rubicon 392 and EcoDiesel: 3,500 lb.

## Jeep Grand Cherokee (`/guides/jeep-grand-cherokee-towing-capacity`)
- 3.6 V6 6,200 lb (2WD and 4WD) 2014–2027, two-row and L.
- 5.7 HEMI 7,200 lb 4x4; 7,400 lb 4x2 on 2014–2015 sheets. Not on the 2023+ two-row or 2025 L sheets.
- SRT 6.4 and Trackhawk 6.2: 7,200 lb 4WD. 2014–2015 SRT sheets require Trailer Tow Group Class IV.
- 3.0 EcoDiesel: 7,200 4x4 / 7,400 4x2 on 2014–2019 sheets. US availability in 2017 not confirmed, so the page tells buyers to check the VIN.
- 4xe 6,000 lb (2022–2026). 2.0 turbo 6,200 lb (2026–2027). 2026 sheets are marked preliminary.
- No 2027 Grand Cherokee L or 2027 4xe sheet existed when checked. jeep.com returned 403 to automated fetches.

## Dodge Durango (`/guides/dodge-durango-towing-capacity`)
- V6 6,200; 5.7 RWD 7,400, AWD 7,200; AWD HEMI with Tow N Go 8,700 (2021 on); 6.4 392 and 6.2 Hellcat 8,700.
- First 2018 SRT sheet said 8,600; later sheets 8,700. No 2026 sheet published; 2027 sheet has no V6 row (dodge.com lists 6,200).
- 2018+ sheets: optional towing package required for the maximum.
