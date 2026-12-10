# Stellantis used-vehicle fact sheet: 12 models (checked 2026-12-02)

**How these facts were checked**
- **Recalls:** All campaign numbers, model years and park-outside advice come from NHTSA's own recall API (api.nhtsa.gov). The same data shows on the recall pages, `https://www.nhtsa.gov/recalls?nhtsaId=<ID>`.
- **Fuel economy:** All MPG figures come from fueleconomy.gov's official dataset (vehicles.csv, updated Nov 20, 2026). Each one links to its vehicle page, `https://www.fueleconomy.gov/feg/noframes/<id>.shtml`.
- **Manufacturer pages:** media.stellantisnorthamerica.com, blog.stellantisnorthamerica.com, jeep.com, ramtrucks.com, dodge.com and edmunds.com blocked my page fetches (HTTP 403).
  - Manufacturer facts therefore come from Stellantis spec-sheet PDFs on the Stellantis media file server (s3.amazonaws.com/chryslermedia.iconicweb.com), which I downloaded and read.
  - Where a brand page could only be seen as a search-result snippet, the fact is marked **(snippet)**. Treat it as lower confidence.
- **Wikipedia** is labelled "(Wikipedia)" and used only as a fallback.

---

## 1. Jeep Grand Cherokee
**a) Generations**
- **WK2: 2011–2021** model years. The old WK2 was also sold for 2022 as the "Grand Cherokee WK" (Laredo E, Laredo X, Limited; 3.6 V6 only) (Wikipedia) https://en.wikipedia.org/wiki/Jeep_Grand_Cherokee
  - EPA lists a 2022 "Grand Cherokee WK": https://www.fueleconomy.gov/feg/noframes/45042.shtml
- **WL:** the three-row Grand Cherokee L arrived as a 2021 model (on sale June 2021). The two-row WL started with 2022 (Wikipedia, same URL).
- **2026 refresh** added the Hurricane 4 Turbo engine: https://jalopnik.com/2009415/2026-jeep-grand-cherokee-hurricane-turbo-four-engine-debut/

**b) Powertrains.** Years are the years EPA lists each engine.
- **3.6L Pentastar V6:** 2011–present.
- **5.7L HEMI V8:**
  - WK2 through 2021.
  - WL two-row through 2023: https://www.fueleconomy.gov/feg/noframes/45586.shtml
  - Grand Cherokee L through 2024: https://www.fueleconomy.gov/feg/noframes/47434.shtml
  - No HEMI in 2025.
- **3.0L EcoDiesel:** 2014–2019, with no 2017 EPA listing: https://www.fueleconomy.gov/feg/noframes/41435.shtml
- **6.4L SRT:** 2012–2021.
- **6.2L supercharged Trackhawk:** 2018–2021: https://www.fueleconomy.gov/feg/noframes/43661.shtml
- **4xe plug-in hybrid (2.0T):** started with the 2022 model year: https://www.fueleconomy.gov/feg/noframes/45148.shtml
- **2026: 2.0L Hurricane 4 Turbo**, 324 hp / 332 lb-ft. The 3.6 V6 continues: https://jalopnik.com/2009415/2026-jeep-grand-cherokee-hurricane-turbo-four-engine-debut/
- **4xe end, conflicting sources:**
  - The Drive (Jan 8, 2026) says the Grand Cherokee 4xe was discontinued "as of the end of the 2025 model year": https://www.thedrive.com/news/all-jeep-and-chrysler-plug-in-hybrid-models-are-officially-dead-exclusive
  - EPA lists a 2026 Grand Cherokee 4xe: https://www.fueleconomy.gov/feg/noframes/50265.shtml
  - Recall 25V741 covers 2026 4xe vehicles, so a short 2026 run appears to exist.

**c) 2026 trims**
- Laredo and Laredo X (3.6 V6).
- Laredo Altitude, Limited, Limited Reserve, Summit and 85th Anniversary Edition (2.0T).
- Source: https://www.kbb.com/jeep/grand-cherokee/2026/specs
- 2026 4xe trims: UNVERIFIED.

**d) Recalls**
- **16V240000:** 2014–2015 Grand Cherokee (also 2012–2014 Charger and 300). The monostable gear selector may not warn the driver adequately when the door is opened without the vehicle in Park (rollaway risk). https://www.nhtsa.gov/recalls?nhtsaId=16V240000
- **25V741000:** 2022–2026 Grand Cherokee 4xe and 2020–2025 Wrangler 4xe. The high-voltage battery may fail internally and catch fire while parked or driving.
  - NHTSA advice: "park outside and away from structures and not to charge" until repaired.
  - It replaces 24V720000. Cars already fixed under 24V720 need the new remedy.
  - https://www.nhtsa.gov/recalls?nhtsaId=25V741000 · https://www.nhtsa.gov/recalls?nhtsaId=24V720000
- **24V132000:** 2021–2023 Grand Cherokee L and 2022–2023 Grand Cherokee. The upper control arm ball joint may separate from the steering knuckle and the wheel can fall outward. https://www.nhtsa.gov/recalls?nhtsaId=24V132000
- **23V411000:** 2014–2020 Grand Cherokee 3.0 EcoDiesel. The crankshaft sensor tone wheel may delaminate and the engine can stall. https://www.nhtsa.gov/recalls?nhtsaId=23V411000

**e) EPA combined MPG**
- 2021 WK2 4WD 3.6: **21 mpg**. https://www.fueleconomy.gov/feg/noframes/43167.shtml
- 2024 4WD 3.6: **22 mpg**. https://www.fueleconomy.gov/feg/noframes/47191.shtml
- 2024 4xe: **23 mpg on gas / 56 MPGe**, 26 miles electric range. https://www.fueleconomy.gov/feg/noframes/47277.shtml
- 2026 4WD 2.0T: **22 mpg**. https://www.fueleconomy.gov/feg/noframes/50160.shtml

**f) Towing**
- **2026:** up to 6,200 lb (Hurricane 4 and V6); 4xe 6,000 lb. https://jalopnik.com/2009415/2026-jeep-grand-cherokee-hurricane-turbo-four-engine-debut/
- **2025:** 6,200 lb maximum; 4xe 6,000 lb (snippet). https://jeep.com/2025/grand-cherokee/capability.html
- **2024 Grand Cherokee L 5.7 V8:** 7,200 lb (snippet). https://jeep.com/grand-cherokee/faq.html

## 2. Jeep Wrangler
**a) Generations**
- **JK: 2007–2018** model years; production ended April 2018 (Wikipedia). https://en.wikipedia.org/wiki/Jeep_Wrangler_(JK)
- **JL:** "Fall 2017 as a 2018 model." Source: the 2026 Wrangler spec sheet (manufacturer). https://s3.amazonaws.com/chryslermedia.iconicweb.com/mediasite/specs/2026_JP_Wrangler_SPl4u58u77eeicb0t51n2lc8s5fg.pdf
- **JL refresh for 2024** (Wikipedia). https://en.wikipedia.org/wiki/Jeep_Wrangler_(JL)

**b) Powertrains**
- **JK:** 3.8 V6 for 2007–2011, 3.6 Pentastar for 2012–2018 (Wikipedia JK URL above).
- **JL 3.6 V6:** EPA lists eTorque mild-hybrid 3.6 versions for 2020–2023. https://www.fueleconomy.gov/feg/noframes/45695.shtml
- **2.0T:** in EPA data from 2019.
- **3.0 EcoDiesel:** 2020–2023. https://www.fueleconomy.gov/feg/noframes/45689.shtml
- **6.4 V8 (392):** 2021–present; called "Moab 392" in the 2026 spec sheet. https://www.fueleconomy.gov/feg/noframes/43682.shtml
- **4xe:** first EPA year is 2021. https://www.fueleconomy.gov/feg/noframes/43801.shtml
  - NHTSA's recall populations list some "2020" Wrangler 4xe vehicles (24V720 / 25V741).
- **4xe end, conflicting sources:**
  - Reported discontinued at the end of the 2025 model year. https://www.thedrive.com/news/all-jeep-and-chrysler-plug-in-hybrid-models-are-officially-dead-exclusive
  - The 2026 spec sheet lists no 4xe engine.
  - EPA lists a 2026 Wrangler 4xe: https://www.fueleconomy.gov/feg/noframes/50264.shtml
  - Whether 2026 4xe models reached customers: UNVERIFIED.

**c) 2026 trims**
- Sport, Sport S, Willys, Willys '41, Sahara, Rubicon, Rubicon X, Moab 392, Willys 392 and 85th Anniversary Edition.
- Source: https://www.kbb.com/jeep/wrangler/2026/specs

**d) Recalls**
- **18V675000:** 2018–2019 JL. Front track bar brackets may be improperly welded and separate from the frame, reducing steering capability. https://www.nhtsa.gov/recalls?nhtsaId=18V675000
- **23V116000:** 2018–2023 Wrangler and 2020–2023 Gladiator with manual transmission. The clutch pressure plate may overheat and fracture (fire or debris risk). https://www.nhtsa.gov/recalls?nhtsaId=23V116000
- **23V787000:** 2021–2023 Wrangler 4xe. The high-voltage battery may fail internally and catch fire. NHTSA advice: do not recharge, and park outside away from structures. https://www.nhtsa.gov/recalls?nhtsaId=23V787000
  - Followed by **24V720000** and **25V741000** (2020–2025 Wrangler 4xe, park outside). https://www.nhtsa.gov/recalls?nhtsaId=25V741000
- **26V363000:** 2021–2025 Wrangler, Wrangler 4xe and Gladiator. Electro-hydraulic power-steering pump wiring may overheat and cause a fire, even with the ignition off. NHTSA advice: park outside. https://www.nhtsa.gov/recalls?nhtsaId=26V363000
- **Steering damper ("death wobble"):** no NHTSA recall campaign found in Wrangler data for 2011–2026. UNVERIFIED.

**e) EPA combined MPG**
- 2024 four-door 2.0T automatic: **21 mpg**. https://www.fueleconomy.gov/feg/noframes/46726.shtml
- 2024 four-door 3.6 automatic: **20 mpg**. https://www.fueleconomy.gov/feg/noframes/47378.shtml
- 2024 4xe: **20 mpg on gas / 49 MPGe**, 22 miles electric range. https://www.fueleconomy.gov/feg/noframes/47278.shtml

**f) Towing (2026 spec sheet, URL above)**
- 2,000 lb for the two-door; 3,500 lb for the four-door.
- 5,000 lb for a four-door Rubicon with automatic and 4.10 axle.

## 3. Jeep Wagoneer & Grand Wagoneer (WS)
**a) Generation**
- **WS:** launched for the 2022 model year (Wikipedia). https://en.wikipedia.org/wiki/Jeep_Wagoneer_(WS)
- **2026:** the "Wagoneer" name was dropped and every model is now a "Grand Wagoneer" (Jalopnik, Oct 14, 2025). https://jalopnik.com/1995863/2026-jeep-wagoneer-fixes-confusing-names/

**b) Powertrains**
- **Wagoneer:**
  - 5.7 HEMI with eTorque for 2022–2023. https://www.fueleconomy.gov/feg/noframes/44337.shtml · https://www.fueleconomy.gov/feg/noframes/45847.shtml
  - 3.0L Hurricane twin-turbo six (420 hp) for 2023–2025. https://www.fueleconomy.gov/feg/noframes/46241.shtml
- **Grand Wagoneer:**
  - 6.4 HEMI for 2022–2024, the last EPA listing being 2024. https://www.fueleconomy.gov/feg/noframes/46898.shtml
  - 3.0 Hurricane high-output version: 510 hp for 2022–2024 and 540 hp for 2025 (Wikipedia WS URL above).
- **2026:** only the 3.0 Hurricane at 420 hp / 468 lb-ft. https://s3.amazonaws.com/chryslermedia.iconicweb.com/mediasite/specs/2026_JP_Grand_Wagoneer_SPohrejnvtcouhaldqhk7vv7us4t.pdf
- **Range-extended (EREV) version:** announced (647 hp). On-sale date UNVERIFIED.
- **Wagoneer S electric:**
  - 2024 Launch Edition, 600 hp. https://www.cars.com/articles/2024-jeep-wagoneer-s-a-sleek-600-hp-electric-suv-from-the-future-484286
  - EPA lists the Wagoneer S for 2024, 2025 and 2026. https://www.fueleconomy.gov/feg/noframes/50209.shtml
  - Trims after 2024: UNVERIFIED.

**c) 2026 trims**
- Grand Wagoneer, Limited and Summit, plus Limited Reserve / Summit Reserve packages and Upland / Altitude / Obsidian appearance packages.
- Sources: spec PDF above and https://jalopnik.com/1995863/2026-jeep-wagoneer-fixes-confusing-names/

**d) Recalls**
- **23V545000:** 2022–2023 Wagoneer and Grand Wagoneer. B-pillar trim may interfere with side-curtain airbag deployment. https://www.nhtsa.gov/recalls?nhtsaId=23V545000
- **23V716000:** 2022–2024 Wagoneer and Grand Wagoneer. Third-row seat belts may be hard to access or buckle. https://www.nhtsa.gov/recalls?nhtsaId=23V716000
- **25V574000:** 2024–2025 Wagoneer S and Charger EV. An incorrectly installed spring can cause loss of the Park function (rollaway). https://www.nhtsa.gov/recalls?nhtsaId=25V574000
- **26V414000:** 2026 Grand Wagoneer and Grand Wagoneer L. Brake-module software may cause loss of electronic stability control and brake assist. https://www.nhtsa.gov/recalls?nhtsaId=26V414000

**e) EPA combined MPG**
- 2024 Wagoneer 4WD 3.0: **19 mpg**. https://www.fueleconomy.gov/feg/noframes/47186.shtml
- 2022 Wagoneer 4WD 5.7 eTorque: **17 mpg**. https://www.fueleconomy.gov/feg/noframes/44337.shtml
- 2024 Grand Wagoneer 4WD 3.0 high-output: **17 mpg**. https://www.fueleconomy.gov/feg/noframes/47188.shtml
- 2024 Wagoneer S (Falken tires): **97 MPGe, 303 miles**. https://www.fueleconomy.gov/feg/noframes/48791.shtml

**f) Towing (2026 spec PDF above)**
- 2026 Grand Wagoneer 4WD with 3.92 axle: **10,000 lb**.
- 2026 Grand Wagoneer L (130-inch wheelbase) 4WD with 3.92 axle: 9,860 lb.

## 4. Jeep Compass
**a) Generations**
- **MK:** 2007–2017 (Wikipedia). https://en.wikipedia.org/wiki/Jeep_Compass
- **MP (second generation):** 2017–present in the US. The 2017 model year overlapped with the last MK cars (Wikipedia, same URL).
- **Next generation (J4D) for the US:** planned for Belvidere starting with the 2028 model year (announced Oct 2025). Timing: UNVERIFIED.

**b) Powertrains**
- **MK:** 2.0 and 2.4 four-cylinders with CVT, 6-speed automatic or manual. https://www.fueleconomy.gov/feg/noframes/33459.shtml
- **MP:**
  - 2.4 Tigershark for 2017–2022 (EPA lists 2.4 through 2022).
  - 2.0L turbo, 200 hp, with an 8-speed automatic from 2023 (Wikipedia). https://www.fueleconomy.gov/feg/noframes/46390.shtml
- **2024 and later:** 2.0L turbo only. https://www.fueleconomy.gov/feg/noframes/47147.shtml

**c) 2026 trims**
- Latitude, Latitude Altitude, Limited, Limited Altitude and Trailhawk.
- Source: https://www.kbb.com/jeep/compass/2026/specs

**d) Recalls**
- **26V772000:** 2023–2027 Compass. Engine-module software may let the vehicle exceed the tires' speed rating, risking tire failure. https://www.nhtsa.gov/recalls?nhtsaId=26V772000
- **18V523000:** 2018–2019 Compass. Rear brake caliper pistons may have insufficient coating. https://www.nhtsa.gov/recalls?nhtsaId=18V523000
- **17V670000:** 2018 Compass and Cherokee with the 2.4L. The oil pump housing may crack. https://www.nhtsa.gov/recalls?nhtsaId=17V670000
- **22V248000:** 2022 Compass. Front head restraints may not be welded properly. https://www.nhtsa.gov/recalls?nhtsaId=22V248000

**e) EPA combined MPG**
- 2024 4WD 2.0T: **27 mpg**. https://www.fueleconomy.gov/feg/noframes/47147.shtml
- 2019 4WD 2.4 with 9-speed automatic: **25 mpg**. https://www.fueleconomy.gov/feg/noframes/40553.shtml

## 5. Ram 1500
**a) Generations**
- **DS (fourth generation):** 2009–2018. Sold alongside the new truck as the "1500 Classic" for 2019–2024 (Wikipedia). https://en.wikipedia.org/wiki/Ram_pickup
  - EPA lists the 1500 Classic for 2024: https://www.fueleconomy.gov/feg/noframes/47623.shtml
- **DT (fifth generation):** 2019–present, with a refresh for 2025 (Wikipedia, same URL).

**b) Powertrains**
- **3.6 Pentastar:** added for 2013 (Wikipedia). eTorque mild hybrid arrived for 2019. https://www.fueleconomy.gov/feg/noframes/40737.shtml
- **5.7 HEMI:** through 2024, then **dropped for 2025** (no 2025 EPA listing). Returned for **2026**: 395 hp / 410 lb-ft (Motor1, June 5, 2025). https://www.motor1.com/news/761717/2026-ram-1500-v8-hemi-returns/ · https://www.fueleconomy.gov/feg/noframes/49421.shtml
- **3.0 EcoDiesel:** 2014–2023. https://www.fueleconomy.gov/feg/noframes/46226.shtml
- **TRX 6.2 supercharged:** 2021–2024. https://www.fueleconomy.gov/feg/noframes/46855.shtml
- **2025:** 3.0L Hurricane six in standard output (420 hp) and high output (540 hp), plus the RHO. https://www.kbb.com/ram/1500-trucks/2026/specs · https://www.fueleconomy.gov/feg/noframes/47946.shtml
- **TRX return, conflicting labels:**
  - Ram's press release calls it the **2027** Ram 1500 SRT TRX, 777 hp (snippet). https://www.nasdaq.com/press-release/apex-pickup-returns-rams-trx-back-fastest-and-most-powerful-production-gas-pickup
  - EPA lists a 2026 "1500 4WD" with the 6.2: https://www.fueleconomy.gov/feg/noframes/50108.shtml

**c) 2026 trims**
- Tradesman, Express, Big Horn, Lone Star, Warlock, Laramie, Rebel, RHO, Limited Longhorn, Limited and Tungsten.
- Source: https://www.kbb.com/ram/1500-trucks/2026/specs

**d) Recalls**
- **22V904000:** 2019–2022 Ram 1500, 2500 and 3500. Misaligned tailgate strikers can let the tailgate open while driving. https://www.nhtsa.gov/recalls?nhtsaId=22V904000
- **24V653000:** 2019 and 2021–2024 Ram 1500. ABS-module software may disable electronic stability control. https://www.nhtsa.gov/recalls?nhtsaId=24V653000
- **19V347000:** 2013–2018 Ram 1500, 2500 and 3500 power-locking tailgates. The tailgate may open unexpectedly. https://www.nhtsa.gov/recalls?nhtsaId=19V347000
- **23V411000:** 2014–2019 Ram 1500 3.0 EcoDiesel. The crank-sensor tone wheel may delaminate and the engine can stall. https://www.nhtsa.gov/recalls?nhtsaId=23V411000

**e) EPA combined MPG**
- 2024 4WD 5.7 eTorque: **19 mpg**. https://www.fueleconomy.gov/feg/noframes/46854.shtml
- 2025 4WD 3.0 Hurricane standard output: **19 mpg**. https://www.fueleconomy.gov/feg/noframes/47725.shtml
- 2022 4WD 3.0 EcoDiesel: **24 mpg**. https://www.fueleconomy.gov/feg/noframes/44399.shtml

**f) Towing**
- **2025 maximum: 11,600 lb.** This is a 4x2 Quad Cab Tradesman with the 6'4" box, 3.0 Hurricane standard output and 3.92 axle. Source: Ram's official 2025 towing chart. https://s3.amazonaws.com/chryslermedia.iconicweb.com/mediasite/specs/2025_Ram_1500_Towingo641sfdhdb3h854lbudqh2hi23.pdf
- **2026 with the HEMI:** 11,470 lb. https://www.motor1.com/news/761717/2026-ram-1500-v8-hemi-returns/
- **Highest published 1500 rating: 12,750 lb**, on 2019–2024 DT trucks with the 5.7 HEMI (eTorque on 2019), 3.92 axle, Quad Cab 6'4" box 4x2 (official FCA towing charts, checked 2026-12-10). The 2025 11,600 lb figure is the 2025 maximum, not the all-time one; the site said otherwise until 2026-12-10.
- **2026 HEMI:** Ram's June 2025 launch release says "up to 11,470 pounds"; later Stellantis material is reported to say 11,320 lb (not read directly: the pages refused automated requests). Treat 2026 as unconfirmed until someone reads Ram's 2026 towing chart.
- **By year (max trailer weight, best configuration):** 2014 10,450 (HEMI; V6 7,450; EcoDiesel 9,200) · 2016 10,640 (V6 7,610; EcoDiesel 9,210) · 2017–2018 10,640 (V6 7,600; EcoDiesel 9,210) · 2019 12,750 (HEMI eTorque; 11,690 without; V6 7,750) · 2020–2021 12,750 (V6 7,710; EcoDiesel 12,560) · 2022–2023 12,750 (V6 7,690; EcoDiesel 12,560) · 2024 12,750 (V6 7,690) · 2025 11,600 (3.0 I6; V6 8,170) · 2027 11,530 (3.0 I6; HEMI 11,370; V6 8,100). Classic: 2020 10,680 / V6 7,580; 2021 10,610 / V6 7,660. Not found from a primary source: 2013, 2015, Classic 2019 and 2022–2024. URLs are in the Sources list of /guides/ram-1500-towing-capacity-by-year.

## 6. Chrysler Pacifica / Pacifica Hybrid
**a) Generation**
- **RU:** 2017 model year to present.
- Refreshed for 2021 and again for 2027 (Wikipedia). https://en.wikipedia.org/wiki/Chrysler_Pacifica_(minivan)

**b) Powertrains**
- **3.6 Pentastar V6** with 9-speed automatic.
- **AWD:** first in 2020 (Touring-L AWD Launch Edition), widely available from the 2021 refresh (Wikipedia, same URL).
- **Hybrid (plug-in, 3.6 with e-CVT):** 2017–2026 in EPA data, 32 miles electric range. https://www.fueleconomy.gov/feg/noframes/47276.shtml
- **Hybrid discontinued (announced Jan 2026):**
  - The Drive says "as of the end of the 2025 model year". https://www.thedrive.com/news/all-jeep-and-chrysler-plug-in-hybrid-models-are-officially-dead-exclusive
  - EPA lists a 2026 Pacifica Hybrid. https://www.fueleconomy.gov/feg/noframes/49762.shtml

**c) 2026 trims**
- Gas: Select, Limited, Pinnacle. https://www.kbb.com/chrysler/pacifica/2026/specs
- Hybrid: Select, Premium S Appearance, Pinnacle, 100th Anniversary Edition. https://www.kbb.com/chrysler/pacifica-hybrid/2026/specs

**d) Recalls**
- **22V077000:** 2017–2018 Pacifica Hybrid. Fire can occur while parked with the ignition off. NHTSA advice: do not recharge, and park outside away from structures. https://www.nhtsa.gov/recalls?nhtsaId=22V077000
- **26V362000:** 2020–2022 Pacifica Hybrid. The battery pack may catch fire even when parked and off. NHTSA advice: do not charge, and park outside. https://www.nhtsa.gov/recalls?nhtsaId=26V362000
- **23V010000:** 2017–2023 Pacifica Hybrid. A transmission wiring connector may short and shut the engine off unexpectedly. https://www.nhtsa.gov/recalls?nhtsaId=23V010000
- **19V348000:** 2017–2019 gas Pacifica with engine stop/start. A loose battery ground can cause loss of power steering or a stall. https://www.nhtsa.gov/recalls?nhtsaId=19V348000

**e) EPA combined MPG**
- 2024 FWD gas: **22 mpg**. https://www.fueleconomy.gov/feg/noframes/47133.shtml
- 2024 Hybrid: **30 mpg on gas / 82 MPGe**. https://www.fueleconomy.gov/feg/noframes/47276.shtml

## 7. Dodge Durango
**a) Generation**
- **WD:** "2010 as a 2011 model," built at Detroit Assembly Complex Jefferson. Source: 2023 Durango spec sheet (manufacturer document, copy hosted by autoevolution). https://www.autoevolution.com/pdf/news_attachements/dodge-durango-srt-hellcat-returns-for-the-2023-model-year-202969.pdf
- Refreshed for 2021 (Wikipedia). https://en.wikipedia.org/wiki/Dodge_Durango

**b) Powertrains**
- **3.6 V6 and 5.7 HEMI:** 2011–present.
- **6.4 SRT 392:** 2018–2024, with no 2025 EPA listing. Back for 2026 as the R/T 392 (Wikipedia). https://www.fueleconomy.gov/feg/noframes/50150.shtml
- **6.2 supercharged SRT Hellcat:** 2021, then 2023 onward (710 hp per the 2023 spec sheet). https://www.fueleconomy.gov/feg/noframes/46239.shtml

**c) 2026 trims**
- GT, GT Plus, GT HEMI, GT HEMI Plus, GT HEMI Premium, R/T 392, R/T 392 Premium, SRT Hellcat and SRT Hellcat Jailbreak, plus America 250 editions.
- Source: https://www.kbb.com/dodge/durango/2026/specs

**d) Recalls**
- **14V154000:** 2011–2014 Durango and Grand Cherokee. The brake booster shell may corrode, reducing braking ability. https://www.nhtsa.gov/recalls?nhtsaId=14V154000
- **22V154000:** 2021–2022 Durango and 2022 Grand Cherokee. The steering rack bar may be under-hardened and bind. https://www.nhtsa.gov/recalls?nhtsaId=22V154000
- **22V140000:** 2021–2022 Durango and 2019–2022 Ram 2500. ABS software may disable electronic stability control. https://www.nhtsa.gov/recalls?nhtsaId=22V140000
- **24V838000:** 2018–2019 Durango and Grand Cherokee. An ABS-module fault can disable ABS and stability control. https://www.nhtsa.gov/recalls?nhtsaId=24V838000

**e) EPA combined MPG**
- 2024 AWD 3.6: **21 mpg**. https://www.fueleconomy.gov/feg/noframes/47424.shtml
- 2024 AWD 5.7: **17 mpg**. https://www.fueleconomy.gov/feg/noframes/47425.shtml

**f) Towing**
- **2023: 8,700 lb maximum.** The 2023 spec sheet lists it under the SRT Hellcat engine (autoevolution URL above).
- dodge.com: up to 8,700 lb on HEMI V8 models with Tow N Go; V6 6,200 lb (snippet). https://www.dodge.com/2027/durango/performance.html

## 8. Dodge Charger
**a) Generations**
- **LD:** 2011–2023, built November 2010 to December 2023, facelifted for 2015 (Wikipedia). https://en.wikipedia.org/wiki/Dodge_Charger_(LX/LD)
- **Gas Charger production ended Dec 22, 2023** (2023 was the last model year). https://autos.yahoo.com/last-2023-dodge-challenger-charger-170700770.html
- **New generation:**
  - Charger Daytona EV first listed by EPA as a 2024 model. Production started December 2024; first cars reached dealers in January 2025 (Wikipedia). https://en.wikipedia.org/wiki/Dodge_Charger_(2024) · https://www.fueleconomy.gov/feg/noframes/48784.shtml
  - Gas "Sixpack" Charger is a **2026** model; production started December 2025 (Wikipedia, same URL).

**b) Powertrains**
- **LD:**
  - 3.6 V6 and 5.7 HEMI (2011–2023).
  - 6.4 HEMI (2012–2023).
  - 6.2 supercharged Hellcat (2015–2023). https://www.fueleconomy.gov/feg/noframes/45083.shtml
- **Daytona EV:** R/T 496 hp, Scat Pack 670 hp (Wikipedia).
- **Daytona R/T EV for 2026, conflicting sources:**
  - Dodge said R/T production was "postponed for the 2026 model year" (The Drive, May 16, 2025). https://www.thedrive.com/news/dodge-confirms-electric-charger-daytona-r-t-is-dead-because-nobody-wants-it
  - EPA nonetheless lists 2026 Daytona R/T versions. https://www.fueleconomy.gov/feg/noframes/49958.shtml
- **Sixpack 3.0 twin-turbo six:** 420 hp standard output (R/T) and 550 hp high output (Scat Pack). https://www.kbb.com/dodge/charger/2026/specs

**c) 2026 trims (gas)**
- R/T, R/T Plus, Scat Pack, Scat Pack Plus. https://www.kbb.com/dodge/charger/2026/specs

**d) Recalls**
- **16V240000:** 2012–2014 Charger. Monostable shifter rollaway risk. https://www.nhtsa.gov/recalls?nhtsaId=16V240000
- **14V634000:** 2011–2014 Charger, Challenger, 300 and Durango with the 3.6. The alternator may fail suddenly. https://www.nhtsa.gov/recalls?nhtsaId=14V634000
- **24V112000:** 2023 Charger, Challenger and 300. The parking brake may be misadjusted (rollaway). https://www.nhtsa.gov/recalls?nhtsaId=24V112000
- **25V574000:** 2024–2025 Charger EV. Loss of the Park function. https://www.nhtsa.gov/recalls?nhtsaId=25V574000

**e) EPA combined MPG**
- 2023 RWD 3.6: **23 mpg**. https://www.fueleconomy.gov/feg/noframes/46280.shtml
- 2023 5.7: **19 mpg**. https://www.fueleconomy.gov/feg/noframes/46281.shtml
- 2025 Daytona R/T (255/45R20 tires): **98 MPGe, 308 miles**. https://www.fueleconomy.gov/feg/noframes/48994.shtml
- 2026 Scat Pack AWD Sixpack: **19 mpg**. https://www.fueleconomy.gov/feg/noframes/50068.shtml

## 9. Dodge Challenger
**a) Generation**
- **LC (also called LA):** 2008–2023, refreshed for 2015.
- **Production ended Dec 22, 2023 at Brampton.** 2023 was the final model year and there is no successor (Wikipedia). https://en.wikipedia.org/wiki/Dodge_Challenger_(2008)

**b) Powertrains**
- 3.6 V6, 5.7 HEMI and 6.4 HEMI: 2011–2023.
- 6.2 supercharged: 2015–2023.
- SRT Demon 170: 2023. https://www.fueleconomy.gov/feg/noframes/47512.shtml

**c) 2023 trims**
- SXT, GT, R/T, R/T Scat Pack (and Widebody), SRT Hellcat (and Widebody, Jailbreak), SRT Hellcat Redeye (and Widebody, Jailbreak), SRT Super Stock, SRT Demon 170.
- Source: https://www.kbb.com/dodge/challenger/2023/specs/

**d) Recalls**
- **17V431000:** 2017 Challenger 5.7 with 8-speed automatic. The car may not stay in Park. https://www.nhtsa.gov/recalls?nhtsaId=17V431000
- **17V496000:** 2017 Challenger and Charger Hellcat. Engine oil cooler hoses may fail, causing rapid oil loss. https://www.nhtsa.gov/recalls?nhtsaId=17V496000
- **24V112000:** 2023 Challenger. Parking brake misadjusted. https://www.nhtsa.gov/recalls?nhtsaId=24V112000
- **19V018000:** Takata passenger airbag inflator. NHTSA's record covers 2010–2014 Challenger and carries a "do not drive" flag. https://www.nhtsa.gov/recalls?nhtsaId=19V018000

**e) EPA combined MPG**
- 2023 3.6 RWD: **23 mpg**. https://www.fueleconomy.gov/feg/noframes/46264.shtml
- 2023 5.7 automatic: **19 mpg**. https://www.fueleconomy.gov/feg/noframes/46265.shtml

## 10. Jeep Gladiator
**a) Generation**
- **JT:** 2020 model year to present; production began April 2019 in Toledo (Wikipedia). https://en.wikipedia.org/wiki/Jeep_Gladiator_(JT)
- The 2026 spec sheet gives the introduction date as "2019". https://s3.amazonaws.com/chryslermedia.iconicweb.com/mediasite/specs/2026_JP_Gladiator_SPkv1noongdng1mblldjuahqlt6f.pdf

**b) Powertrains**
- **3.6 Pentastar:** the only engine for 2026 (spec sheet above).
- **3.0 EcoDiesel:** 2021–2023. https://www.fueleconomy.gov/feg/noframes/45815.shtml
- **Manual transmission:** dropped for 2025 (Wikipedia). EPA lists only the automatic for 2025. https://www.fueleconomy.gov/feg/noframes/48513.shtml

**c) 2026 trims**
- Sport, Sport S, Willys, Mojave, Rubicon (2026 spec sheet).

**d) Recalls**
- **23V116000:** 2020–2023 Gladiator with manual transmission. The clutch pressure plate may overheat and fracture. https://www.nhtsa.gov/recalls?nhtsaId=23V116000
- **26V363000:** 2021–2025 Gladiator. Power-steering pump wiring fire risk. NHTSA advice: park outside. https://www.nhtsa.gov/recalls?nhtsaId=26V363000
- **22V639000:** 2022 Gladiator. The transmission parking pawl may not engage. https://www.nhtsa.gov/recalls?nhtsaId=22V639000
- **26V456000:** 2026 Gladiator and Wrangler. Steel wheel walls may be too thin and crack. https://www.nhtsa.gov/recalls?nhtsaId=26V456000

**e) EPA combined MPG**
- 2024 3.6 automatic: **19 mpg**. https://www.fueleconomy.gov/feg/noframes/47620.shtml
- 2022 EcoDiesel: **24 mpg**. https://www.fueleconomy.gov/feg/noframes/44897.shtml

**f) Towing**
- **2026: 7,700 lb** maximum gross trailer weight (2026 spec sheet above).

## 11. Ram 2500
**a) Generations**
- **Fourth-generation Heavy Duty:** 2010–2018.
- **Fifth generation:** 2019–present, refreshed for 2025 (Wikipedia). https://en.wikipedia.org/wiki/Ram_pickup

**b) Powertrains**
- **2019:**
  - 6.4 HEMI standard, 410 hp.
  - 6.7 Cummins: 370 hp / 850 lb-ft.
  - High-output Cummins: up to 400 hp / 1,000 lb-ft.
  - Source: https://www.automotive-fleet.com/322676/2019-ram-heavy-duty-pickups-add-capability
- **2025:**
  - 6.4 HEMI standard.
  - Cummins 6.7 now 430 hp / 1,075 lb-ft.
  - New 8-speed automatic replaces the 6-speed.
  - Sources: https://www.automotive-fleet.com/news/2025-ram-heavy-duty-new-cummins-engine-delivers-better-towing-mpg · https://www.dieselarmy.com/tech-stories/deep-dive-rams-new-2025-2500hd-and-3500hd-cummins-towing-specs/
- **2026:** 6.4 HEMI rated 405 hp / 429 lb-ft. https://www.cars.com/research/ram-2500-2026/specs/
- **Fourth-generation (2010–2018) engine lineup:** UNVERIFIED.

**c) 2026 trims**
- Tradesman, Black Express, Big Horn, Lone Star, Warlock, Laramie, Power Wagon, Rebel, Limited, Longhorn. https://www.cars.com/research/ram-2500-2026/specs/

**d) Recalls**
- **23V060000:** 2021–2023 Ram 2500 Cummins. The intake-heater relay may short and cause a fire. NHTSA advice: park outside. https://www.nhtsa.gov/recalls?nhtsaId=23V060000
  - Earlier **21V798000** (2021–2022), also park outside. https://www.nhtsa.gov/recalls?nhtsaId=21V798000
- **25V010000:** 2016–2020 Ram 2500. Side-curtain airbag inflators may rupture. https://www.nhtsa.gov/recalls?nhtsaId=25V010000
- **22V835000:** 2020–2023 Ram 2500. Transmission heat and pressure can push fluid out of the dipstick tube. https://www.nhtsa.gov/recalls?nhtsaId=22V835000
- **22V904000:** 2019–2022 Ram 2500. Tailgate may open while driving. https://www.nhtsa.gov/recalls?nhtsaId=22V904000

**e) EPA MPG**
- None. Heavy-duty pickups are not EPA-rated; there are no Ram 2500 entries in the fueleconomy.gov dataset.

**f) Towing**
- **2025: 20,000 lb.** 4x2 Crew Cab, 8-ft bed, 3.42 axle, Tradesman, Cummins (Diesel Army, quoting Ram's tow chart). https://www.dieselarmy.com/tech-stories/deep-dive-rams-new-2025-2500hd-and-3500hd-cummins-towing-specs/
- ramtrucks.com: maximum diesel towing 20,000 lb; gas 17,750 lb (snippet). https://www.ramtrucks.com/2025/ram-2500/capability.html

## 12. Jeep Cherokee
**a) Generations**
- **KL: 2014–2023.** The last one was built at Belvidere on **Feb 28, 2023**; 2023 was the final model year (Wikipedia). https://en.wikipedia.org/wiki/Jeep_Cherokee_(KL)
- **No 2024–2025 Cherokee.**
- **New KM Cherokee for 2026:** hybrid only, unveiled Aug 21, 2025, built in Toluca, Mexico (Wikipedia). https://en.wikipedia.org/wiki/Jeep_Cherokee_(KM)
  - EPA listing: https://www.fueleconomy.gov/feg/noframes/50161.shtml

**b) Powertrains**
- **KL:** 2.4 Tigershark (2014–2023), 3.2 Pentastar (2014–2022), 2.0 turbo (2019–2023), all with a 9-speed automatic (Wikipedia; EPA). https://www.fueleconomy.gov/feg/noframes/45095.shtml
- **2026:** 1.6L turbo hybrid.
  - Wikipedia gives 210 hp combined. KBB lists 177 hp. Output is UNVERIFIED.

**c) 2026 trims**
- Cherokee (base), Laredo, Limited, Overland, 85th Anniversary Edition. https://www.kbb.com/jeep/cherokee/2026/specs/
- A Trailhawk is said to be coming later: UNVERIFIED.

**d) Recalls**
- **23V338000:** 2014–2016 Cherokee with power liftgate. The liftgate module may short and cause a fire, even with the ignition off. NHTSA advice: park outside. https://www.nhtsa.gov/recalls?nhtsaId=23V338000
- **19V637000:** 2019–2020 Cherokee. The steering rack gear may break (loss of steering). https://www.nhtsa.gov/recalls?nhtsaId=19V637000
- **25V011000:** 2017–2019 Cherokee. The power transfer unit can fail, causing loss of drive power or of the Park function. https://www.nhtsa.gov/recalls?nhtsaId=25V011000
- **16V529000:** 2014–2015 Cherokee 9-speed. A transmission sensor fault can cause an unexpected shift to neutral. https://www.nhtsa.gov/recalls?nhtsaId=16V529000

**e) EPA combined MPG**
- 2019 FWD 2.4: **25 mpg**. https://www.fueleconomy.gov/feg/noframes/39893.shtml
- 2022 4WD 3.2: **22 mpg**. https://www.fueleconomy.gov/feg/noframes/45095.shtml
- 2026 AWD hybrid: **37 mpg**. https://www.fueleconomy.gov/feg/noframes/50161.shtml

---

## Production ended, comebacks and new arrivals
- **Challenger and gas Charger:** last cars built Dec 22, 2023; 2023 was the final model year. https://en.wikipedia.org/wiki/Dodge_Challenger_(2008)
  - Charger came back as the Daytona EV (2024 model year) and the gas Sixpack (2026 model year).
- **Jeep Cherokee:** ended after 2023 (Feb 28, 2023). Returned as the 2026 hybrid. https://en.wikipedia.org/wiki/Jeep_Cherokee_(KL)
- **Ram 1500 Classic:** ended after 2024 (Wikipedia Ram pickup).
- **Ram 1500 HEMI:** absent for 2025, back for 2026. **TRX:** last listed 2024, returns as the 2027 SRT TRX.
- **Wagoneer name:** dropped for 2026; every model is now a Grand Wagoneer.
- **Plug-in hybrids:** Wrangler 4xe, Grand Cherokee 4xe and Pacifica Hybrid were announced discontinued in January 2026. https://www.thedrive.com/news/all-jeep-and-chrysler-plug-in-hybrid-models-are-officially-dead-exclusive
  - EPA still lists 2026 versions of all three, so the exact last model year is ambiguous.
- **Durango SRT 392:** absent for 2025, returned as the R/T 392 for 2026.
- **Gladiator:** manual transmission and EcoDiesel dropped (diesel after 2023, manual after 2024).