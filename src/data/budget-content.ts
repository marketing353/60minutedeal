// Buyer-guide copy for each price band. Every claim is tied to a source listed
// on the page (docs/research/budget-sources.md). Stock-dependent numbers are
// computed from the feed at build time, not written here.

export interface Pick { model: string; why: string; check: string }
export interface BudgetContent {
  amount: number;
  // Answer-first opening. Tokens: {count} {top} {topCar} {pick1} {pick2}
  opening: string;
  picksNote: string;
  angle: string;          // first paragraph after the answer-first sentence
  picksIntro: string;
  picks: Pick[];
  tableTitle: string;
  tips: { h: string; p: string }[];
  faq: { q: string; a: string }[];
  sources: { label: string; url: string }[];
}

const S = {
  jdp26: { label: 'J.D. Power 2026 U.S. Vehicle Dependability Study (full release text, syndicated)', url: 'https://www.financialcontent.com/article/bizwire-2026-2-12-vehicle-software-updates-become-more-routine-but-fall-short-on-perceived-benefit-jd-power-finds' },
  jdp26seg: { label: '2026 J.D. Power VDS segment winners (Guide Auto Web)', url: 'https://www.guideautoweb.com/en/articles/81176/the-most-dependable-used-vehicles-in-2026-according-to-j-d.-power/' },
  jdp25: { label: '2025 J.D. Power VDS segment rankings (Cars.com)', url: 'https://www.cars.com/articles/what-are-the-most-reliable-cars-and-brands-505538' },
  iihs: (y: number) => ({ label: `IIHS Top Safety Pick awards, ${y}`, url: `https://www.iihs.org/ratings/top-safety-picks/${y}` }),
  fe: (make: string, model: string) => ({ label: `fueleconomy.gov: 2020 ${make} ${model}`, url: `https://www.fueleconomy.gov/feg/PowerSearch.do?action=noform&path=1&year1=2020&year2=2020&make=${encodeURIComponent(make)}&baseModel=${encodeURIComponent(model)}&srchtyp=ymm` }),
  cox: { label: 'Cox Automotive: used-vehicle inventory, October 2026', url: 'https://www.coxautoinc.com/insights/used-vehicle-inventory-october-2026/' },
  crJalopnik: { label: 'Jalopnik on Consumer Reports\' best used cars under $20,000 (Nov 18, 2025)', url: 'https://jalopnik.com/2026535/consumer-report-best-used-cars-20000/' },
  crSlash: { label: 'SlashGear on Consumer Reports\' best used cars (Feb 15, 2026)', url: 'https://www.slashgear.com/2101676/consumer-reports-best-used-cars-february-2026' },
  nhtsa: { label: 'NHTSA recall lookup by VIN', url: 'https://www.nhtsa.gov/recalls' },
  experian: { label: 'Experian: average used-car loan rates, Q2 2026', url: 'https://www.experian.com/blogs/ask-experian/used-car-loan-rates/' },
  fcaCpo: { label: 'Stellantis Certified Pre-Owned program', url: 'https://www.fcacertified.com/' },
};

export const BUDGET_CONTENT: Record<number, BudgetContent> = {
  15000: {
    amount: 15000,
    opening: '{count} used cars on the Simi Valley Chrysler Dodge Jeep Ram lot are priced at $15,000 or less today, topping out at {top} for a {topCar}; if you want the best odds of a trouble-free car at this money, look first at a {pick1} or a {pick2}.',
    picksNote: 'These are models to look for, not a list of current stock. At $15,000 the year and miles decide which of them you can actually get.',
    angle: 'Under $15,000 is the tightest corner of the used market right now. Cox Automotive counted cars in this band at 15.8% of dealer used inventory in October 2026, down from 19.6% a year earlier, with only about 34 days\' supply. Good ones sell quickly, so the useful move is to decide what you would accept before you see it.',
    picksIntro: 'At this price you are usually choosing between an older compact with a long dependability record and a newer subcompact with fewer miles. These are the compacts with the strongest public records:',
    picks: [
      { model: 'Toyota Corolla (sedan)', why: 'The Corolla was the compact-car segment winner in J.D. Power\'s Vehicle Dependability Study in both 2025 (2022 models) and 2026 (2023 models). The 2020 1.8L sedan is rated 33 mpg combined by the EPA.', check: 'Older years are outside those studies, so judge the individual car: service records, tyre wear and a clean title.' },
      { model: 'Honda Civic', why: 'The 2020 Civic 2.0L sedan is rated 33 mpg combined by the EPA, and IIHS named the 2020–21 Civic sedan and hatchback a Top Safety Pick (with specific headlights).', check: 'Ask which headlight package the car has; the IIHS award depends on it.' },
      { model: 'Mazda3', why: 'IIHS gave the Mazda3 a Top Safety Pick+ in the 2020, 2021 and 2022 award years. It drives a step above most compacts.', check: 'Rear-seat space is snug; sit in the back before you commit if you carry adults.' },
      { model: 'Subcompacts with low miles', why: 'A recent-model subcompact often fits under $15,000 with fewer miles than a ten-year-old compact. Fuel use is low and repair parts are cheap.', check: 'Merge and highway passing is slower; take the test drive on the 118, not just around the block.' },
    ],
    tableTitle: 'Under $15,000: what is on the lot today',
    tips: [
      { h: 'Budget for the first year, not just the price', p: 'At this price the car is usually out of factory warranty. Set aside money for tyres, brakes and a battery, and ask the dealer what was replaced during reconditioning.' },
      { h: 'Get a pre-purchase inspection anyway', p: 'The FTC Buyers Guide on the window says whether the car is sold as-is or with a warranty. As-is is common under $15,000, which makes an independent inspection worth more.' },
      { h: 'Look one band up as well', p: 'If nothing here fits, the under-$20,000 list below usually has more choice; the extra $5,000 over 72 months adds roughly $90 a month at average used-car rates.' },
    ],
    faq: [
      { q: 'Can I still find a reliable used car under $15,000 in 2026?', a: 'Yes, but there are fewer of them: Cox Automotive put the under-$15,000 share of dealer used inventory at 15.8% in October 2026. Prioritise a documented service history over low miles alone.' },
      { q: 'What mileage is too high for a car under $15,000?', a: 'There is no single number. A 100,000-mile car with regular oil changes and a recent timing-belt or transmission service can be a better buy than a 60,000-mile car with no records. Ask for the records before the test drive.' },
      { q: 'Is a newer subcompact better than an older compact?', a: 'It depends on how you drive. A newer subcompact usually has more of its factory warranty and newer safety tech; an older compact has more room and highway comfort. The brief lets you say which you care about.' },
      { q: 'Do cars under $15,000 come with a warranty?', a: 'Many are sold as-is. The FTC Buyers Guide on the window has to say which. If it says "As Is - No Dealer Warranty", ask about a service contract and get an independent inspection.' },
      { q: 'What is the monthly payment on a $15,000 used car?', a: 'With 10% down at 11.19% APR (Experian\'s Q2 2026 used-car average) over 60 months, about $295 a month before tax and fees. The table on this page shows other terms.' },
      { q: 'Can I trade in my car toward a car under $15,000?', a: 'Yes. Add it to step 3 of the brief and the used-car manager will appraise it; the value comes off the price before you finance.' },
    ],
    sources: [],
  },
  20000: {
    amount: 20000,
    opening: 'Right now {count} vehicles at the dealership in Simi Valley come in at or below $20,000, the priciest being a {topCar} at {top}; the most dependable choices in this band are the {pick1} and the {pick2}.',
    picksNote: 'Use these as a shortlist when you fill in the brief. Not every pick is on the lot at any given time; the grid further down is what is.',
    angle: 'Under $20,000 is where most first-time and second-car buyers land, and it is the most competitive band on the used lot. You can choose between a midsize sedan with a decade of dependability data, a compact SUV a few years old, or a family-sized van with higher miles.',
    picksIntro: 'These picks are backed by dependability studies, crash ratings or Consumer Reports\' own under-$20,000 list:',
    picks: [
      { model: 'Toyota Camry', why: 'The Camry was J.D. Power\'s midsize-car dependability winner in 2025 and 2026, and IIHS gave it a Top Safety Pick+ in every award year from 2019 to 2023. The 2020 2.5L is rated 32 mpg combined.', check: 'The V6 versions are rated 26 mpg; check which engine you are looking at.' },
      { model: 'Mazda CX-5', why: 'Consumer Reports put the 2018 CX-5 on its best-used-cars-under-$20,000 list (as reported by Jalopnik), and IIHS rated it a Top Safety Pick+ from the 2019 through 2022 award years.', check: 'The 2.5L turbo (2019 on) is quicker but rated 24 mpg; the standard 2.5L 2WD is 28.' },
      { model: 'Chrysler Pacifica', why: 'If you need seven or eight seats, IIHS rated the Pacifica a Top Safety Pick+ for 2021–22 models built after September 2021 and for 2022–23. The 2020 gas model is rated 22 mpg combined.', check: 'Run the VIN at nhtsa.gov/recalls; minivans see heavy family use, so check sliding-door operation and the rear seats.' },
      { model: 'Jeep Cherokee', why: 'A compact SUV with available 4x4 that often fits this band. IIHS named the 2019–20 Cherokee a Top Safety Pick when built after April 2019 with the optional front crash prevention and specific headlights. The 2.4L FWD is rated 25 mpg.', check: 'Production ended after the 2023 model year, so look closely at the build date and equipment.' },
      { model: 'Toyota Corolla or Prius', why: 'Consumer Reports\' under-$20,000 picks include the 2019 Corolla and the 2021 Prius (via Jalopnik and SlashGear). The 2020 Corolla Hybrid is rated 52 mpg combined.', check: 'Hybrids: ask whether the hybrid battery has had any service.' },
    ],
    tableTitle: 'Under $20,000: what is on the lot today',
    tips: [
      { h: 'Compare the total, not the payment', p: 'A $19,500 car at 72 months costs more in interest than an $18,000 car at 60. The CFPB\'s example: $20,000 at 4.75% costs $1,498 in interest over three years and $3,024 over six.' },
      { h: 'Check the build date for safety awards', p: 'Several IIHS awards apply only to cars built after a certain month. The build date is on the sticker in the driver\'s door jamb.' },
      { h: 'Bring your trade details', p: 'A trade worth $3,000–$5,000 often moves a buyer from this band to the next one up for the same payment.' },
    ],
    faq: [
      { q: 'What is the best used car under $20,000?', a: 'For most buyers, a Toyota Camry or Corolla, a Mazda CX-5, or a Honda Civic: each has strong dependability or safety records listed in the sources below. The best one for you depends on whether you need SUV height, AWD or a third row.' },
      { q: 'Should I buy a used SUV or a sedan for $20,000?', a: 'A sedan of the same price is usually newer with fewer miles and better fuel economy (a 2020 Camry 2.5L is rated 32 mpg combined, a 2020 CX-5 2WD 28). Pick the SUV if you need the ground clearance, AWD or cargo height.' },
      { q: 'What credit score do I need for a $20,000 used car?', a: 'There is no single cutoff. Experian\'s Q2 2026 data shows used-car rates from about 6.3% for super-prime credit to about 19% for subprime, so credit changes the payment far more than it changes approval.' },
      { q: 'How much should I put down on a $20,000 used car?', a: 'Many buyers aim for 10% to 20%, which is $2,000 to $4,000. A larger down payment lowers the amount borrowed and the total cost; see the <a href="/guides/how-much-down-payment-for-a-used-car">down payment guide</a>.' },
      { q: 'Are Jeeps under $20,000 a good buy?', a: 'They can be, if you want 4x4 capability. J.D. Power ranked Jeep below the industry average for dependability in 2025 and 2026, so put the service history and a pre-purchase inspection first.' },
      { q: 'Does the price include fees?', a: 'Partly. The dealer\'s advertised prices already include some dealer charges, and government fees and taxes are extra; the disclaimer under the vehicle grid quotes the dealer\'s exact wording.' },
    ],
    sources: [],
  },
  25000: {
    amount: 25000,
    opening: 'With $25,000 to spend you can choose from {count} used vehicles on the 1st Street lot today, up to a {topCar} listed at {top}; for a compact SUV with a strong record, the {pick1} and the {pick2} lead the field.',
    picksNote: 'Model picks come from the published studies cited at the bottom of the page. Year, mileage and trim decide where a particular car lands against $25,000.',
    angle: 'At $25,000 you can usually buy a three-to-five-year-old compact SUV, a midsize sedan with leather and driver aids, or a recent Wrangler. That is close to the national middle: Cox Automotive put the average used listing price at $27,133 in October 2026.',
    picksIntro: 'With this budget the question is less "will it last" and more "which body style". These picks cover the main ones:',
    picks: [
      { model: 'Toyota RAV4', why: 'J.D. Power\'s compact-SUV dependability winner in its 2025 study (2022 models). The 2020 RAV4 2.5L is rated 30 mpg combined and the RAV4 Hybrid AWD 40 mpg.', check: 'High demand keeps prices firm; compare miles carefully between similar years.' },
      { model: 'Honda CR-V', why: 'IIHS rated 2023–24 CR-Vs a Top Safety Pick+, and the 2020 CR-V 1.5T FWD is rated 30 mpg combined (hybrid AWD 38).', check: 'Older 1.5T models: ask about oil-level checks at service visits.' },
      { model: 'Honda Accord', why: 'IIHS Top Safety Pick+ for the 2021, 2022 and 2023 award years. The 2020 Accord 1.5T is rated 33 mpg combined and the Accord Hybrid 48.', check: 'The 2.0T version is quicker but rated 27 mpg; know which engine you are pricing.' },
      { model: 'Jeep Wrangler (incl. 4xe)', why: 'If you want removable doors and real off-road ability, recent Wranglers start to appear in this band. The 2020 Wrangler Unlimited 2.0T is rated 21 mpg combined.', check: 'Read the <a href="/guides/used-jeep-wrangler-years-to-avoid">Wrangler years guide</a> and check open recalls by VIN.' },
      { model: 'Subaru Outback or Forester', why: 'Standard AWD, and IIHS gave the Outback a Top Safety Pick+ in every award year from 2019 to 2023.', check: 'Check that all four tyres match; mismatched tyres strain an AWD system.' },
    ],
    tableTitle: 'Under $25,000: what is on the lot today',
    tips: [
      { h: 'Look at certified pre-owned', p: 'Stellantis Certified Pre-Owned vehicles must be five model years or newer with under 75,000 miles, and carry a 7-year/100,000-mile powertrain warranty from the original sale date. Several land near $25,000.' },
      { h: 'The 3-day cancellation right applies', p: 'Since October 1, 2026, California\'s CARS Act gives buyers of used cars priced at $50,000 or less a three-day right to cancel, with conditions such as a 400-mile limit and a restocking fee.' },
      { h: 'Decide on hybrid vs gas early', p: 'The EPA rates a 2020 RAV4 Hybrid AWD at 40 mpg against 30 for the gas model. The gap pays back fastest if you commute on the 118 or 23 every day.' },
    ],
    faq: [
      { q: 'What is the best used SUV under $25,000?', a: 'The Toyota RAV4 and Honda CR-V have the strongest public records (J.D. Power dependability and IIHS crash ratings, cited below). If you want off-road ability, a Jeep Wrangler or Grand Cherokee is the alternative, with more attention to service history.' },
      { q: 'Is $25,000 a lot for a used car?', a: 'It is a little under the national average used listing price, which Cox Automotive put at $27,133 in October 2026.' },
      { q: 'Can I get a used Jeep Wrangler for under $25,000?', a: 'Yes, depending on year, miles and trim. Wranglers on the lot under $25,000 appear in the grid on this page, with stock number and the dealer\'s advertised price.' },
      { q: 'What is the monthly payment on a $25,000 used car?', a: 'With 10% down at 11.19% APR over 72 months, about $430 a month before tax and fees; over 60 months about $490. Your rate depends on credit.' },
      { q: 'Should I buy certified pre-owned at this price?', a: 'If the car qualifies, CPO adds a 125-point inspection and a 7-year/100,000-mile powertrain warranty from the original sale date. Compare the CPO price with a similar non-certified car.' },
      { q: 'Can I return a used car in California?', a: 'For used cars priced at $50,000 or less sold on or after October 1, 2026, the CARS Act gives a three-day right to cancel, within 400 miles and subject to a restocking fee. The DMV page in the sources has the details.' },
    ],
    sources: [],
  },
  30000: {
    amount: 30000,
    opening: 'A $30,000 budget covers {count} of the used vehicles in stock in Simi Valley today, including a {topCar} at {top}; this is the band where a {pick1} or a {pick2} becomes affordable.',
    picksNote: 'Trucks and three-row SUVs vary most by trim and drivetrain, so treat these as starting points and check each listing\'s exact equipment.',
    angle: 'Under $30,000 opens up full-size pickups, three-row SUVs and nearly-new crossovers. It is the band where a used Ram 1500 or Grand Cherokee becomes realistic, and where certified pre-owned is worth a close look.',
    picksIntro: 'These are the vehicles where $30,000 buys something you would struggle to afford new:',
    picks: [
      { model: 'Ram 1500', why: 'The Ram 1500 was the large light-duty pickup segment winner in J.D. Power\'s 2026 Vehicle Dependability Study (2023 models). IIHS rated the 2019–20 crew cab a Top Safety Pick+ when built after May 2019 with optional front crash prevention and specific headlights.', check: 'Read the <a href="/guides/ram-1500-best-years">Ram 1500 best years guide</a>; the 2019-on truck is a different generation from the Ram 1500 Classic.' },
      { model: 'Jeep Grand Cherokee', why: 'IIHS rated the 2023–24 Grand Cherokee a Top Safety Pick+ when built after March 2023. The 2020 3.6L V6 4WD is rated 21 mpg combined.', check: 'See the <a href="/guides/jeep-grand-cherokee-best-years">Grand Cherokee best years guide</a> for the generation change in 2022.' },
      { model: 'Toyota Tacoma', why: 'J.D. Power\'s midsize-pickup dependability winner in 2025 and 2026. Consumer Reports also lists older Tacomas among its best used cars (via Jalopnik).', check: 'Tacomas hold value; compare miles and bed condition, not just the year.' },
      { model: 'Hybrid compact SUVs', why: 'A two-to-three-year-old CR-V Hybrid or RAV4 Hybrid often fits under $30,000. The EPA rates the 2020 RAV4 Hybrid AWD at 40 mpg and the CR-V Hybrid AWD at 38.', check: 'Ask for the hybrid-system warranty status; it often outlasts the basic warranty.' },
    ],
    tableTitle: 'Under $30,000: what is on the lot today',
    tips: [
      { h: 'Watch the loan term', p: 'Experian found 31.54% of used-car loans in Q1 2026 ran longer than six years. At $30,000, the step from 60 to 72 months lowers the payment by about $73 but adds about $1,800 in interest.' },
      { h: 'Trucks: check how it was used', p: 'Look for a hitch, wear on the bed floor and the tow package. A truck that towed near its limit needs different checks than one that commuted.' },
      { h: 'Ask about the CPO tier', p: 'Stellantis runs three tiers: CPOV with the 7-year/100,000-mile powertrain warranty, CPO Gold with 12 months/12,000 miles, and CPO Go with 3 months/3,000 miles. Know which one a price includes.' },
    ],
    faq: [
      { q: 'What is the best used truck under $30,000?', a: 'The Ram 1500 (J.D. Power\'s 2026 large light-duty pickup segment winner) and the Toyota Tacoma (midsize pickup winner in 2025 and 2026) have the strongest dependability records. Which one fits depends on how much you tow and how many people you carry.' },
      { q: 'Can I get a three-row SUV for under $30,000?', a: 'Yes, typically a few years old: a Dodge Durango, Kia Telluride or Chrysler Pacifica (a minivan) are common at this price. The grid on this page shows what is in stock today.' },
      { q: 'What is the monthly payment on a $30,000 used car?', a: 'With 10% down at 11.19% APR over 72 months, about $517 a month before tax and fees. Experian\'s Q2 2026 average used-car payment was $542.' },
      { q: 'Is a used car under $30,000 better than a new one?', a: 'Often, if the used car still has factory or CPO powertrain coverage: you avoid the steepest depreciation. Compare the total cost, including insurance, over the years you plan to keep it.' },
      { q: 'How long a loan should I take on a $30,000 used car?', a: 'The CFPB notes that some experts recommend five years or less, because longer terms cost more interest. The payment table shows the difference by term.' },
      { q: 'Do the cars on this page include certified pre-owned?', a: 'Any certified vehicle in the grid is labelled "Certified Pre-Owned". The <a href="/certified-pre-owned">CPO page</a> explains what the certification covers.' },
    ],
    sources: [],
  },
};

BUDGET_CONTENT[15000].sources = [S.cox, S.jdp26, S.jdp26seg, S.jdp25, S.iihs(2020), S.iihs(2022), S.fe('Toyota', 'Corolla'), S.fe('Honda', 'Civic'), S.experian];
BUDGET_CONTENT[20000].sources = [S.jdp25, S.jdp26seg, S.iihs(2019), S.iihs(2021), S.iihs(2022), S.fe('Toyota', 'Camry'), S.fe('Mazda', 'CX-5'), S.fe('Chrysler', 'Pacifica'), S.fe('Jeep', 'Cherokee'), S.crJalopnik, S.crSlash, S.experian,
  { label: 'CFPB: comparing auto loan offers', url: 'https://www.consumerfinance.gov/ask-cfpb/how-do-i-compare-auto-loan-offers-what-should-i-look-at-besides-the-monthly-payment-en-753/' }];
BUDGET_CONTENT[25000].sources = [S.cox, S.jdp25, S.iihs(2023), S.iihs(2021), S.fe('Toyota', 'RAV4'), S.fe('Honda', 'CR-V'), S.fe('Honda', 'Accord'), S.fe('Jeep', 'Wrangler'), S.fcaCpo,
  { label: 'California DMV: CARS Act', url: 'https://www.dmv.ca.gov/portal/vehicle-registration/new-registration/registering-a-vehicle-purchased-from-a-dealer/california-combating-auto-retail-scams-act/' }];
BUDGET_CONTENT[30000].sources = [S.jdp26seg, { label: 'J.D. Power 2026: Ram 1500 segment award and brand scores (AOL)', url: 'https://www.aol.com/lifestyle/jd-power-named-most-dependable-004500973.html' }, S.jdp25, S.iihs(2019), S.iihs(2023), S.fe('Jeep', 'Grand Cherokee'), S.fe('Toyota', 'RAV4'), S.crJalopnik,
  { label: 'Experian: Q1 2026 auto finance (loan terms)', url: 'https://www.experianplc.com/newsroom/press-releases/2026/new-experian-automotive-report-shows-nearly-one-third-of-automot' }, S.experian, S.fcaCpo, { label: 'Jeep certified pre-owned tiers', url: 'https://www.jeep.com/certified-pre-owned.html' }];
