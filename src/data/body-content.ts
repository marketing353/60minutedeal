// Hand-written copy for the body-type hubs. Stock facts are computed at build.
export const BODY_CONTENT: Record<string, {
  h1: string; intro: string; sections: { h: string; html: string }[]; faq: { q: string; a: string }[]; sources: { label: string; url: string }[];
}> = {
  'used-trucks': {
    h1: 'Used Trucks for Sale in Simi Valley',
    intro: 'Pickups on this lot run from midsize trucks for weekend gear to half-ton 1500s and heavy-duty 2500s for real trailers.',
    sections: [
      { h: 'Which size of truck?', html: '<ul><li><strong>Midsize</strong> (Ranger, Tacoma, Frontier, Maverick): easier to park in town and cheaper to run; fine for dirt bikes, a small boat or a utility trailer.</li><li><strong>Half-ton</strong> (Ram 1500, F-150, Tundra): the usual choice for a family camper or ski boat, with a crew cab big enough for car seats.</li><li><strong>Heavy-duty</strong> (Ram 2500, F-250): fifth-wheels, horse trailers, equipment. They ride harder and cost more to insure and fuel.</li></ul>' },
      { h: 'Check the tow rating for the exact truck', html: '<p>Tow ratings depend on cab, bed, axle ratio, engine and whether a tow package is fitted, so the brochure maximum rarely applies to a given used truck. Use the VIN-decoded gross vehicle weight rating on each vehicle page as a starting point and ask the dealer for the door-jamb label figures before you hitch up a trailer for the grades on the 118 or the 126.</p>' },
    ],
    faq: [
      { q: 'Do used diesel trucks need a smog check in California?', a: 'Yes. Diesel vehicles from model year 1998 on with a gross vehicle weight rating of 14,000 lb or less need a smog check, and diesels get no new-car exemption on a change of ownership.' },
      { q: 'Is a truck with a fifth-wheel hitch a bad sign?', a: 'Not by itself. It tells you the truck towed heavy loads, so ask for the transmission and cooling-system service records and look for even tire wear.' },
    ],
    sources: [
      { label: 'Bureau of Automotive Repair: Smog Check (diesel requirements)', url: 'https://www.bar.ca.gov/smog-check' },
      { label: 'NHTSA: Tire and loading information', url: 'https://www.nhtsa.gov/equipment/tires' },
    ],
  },
  'used-suvs': {
    h1: 'Used SUVs for Sale in Simi Valley',
    intro: 'SUVs are most of this lot: Jeeps from the dealership\'s own brand, plus trade-in crossovers and three-row family SUVs of every make.',
    sections: [
      { h: 'Two rows or three?', html: '<p>A compact two-row SUV (Compass, CX-5, Tucson, HR-V) is cheaper to buy, insure and fuel. Three rows (Telluride, Pathfinder, Suburban, Yukon XL) make sense only if the third row gets used every week; check that adults can reach it and that a car seat fits in the second row with it up.</p>' },
      { h: 'AWD, 4WD and plug-in hybrids', html: '<p>All-wheel drive helps on wet roads and the odd snow trip to the mountains. Real 4WD with a low range (Wrangler, Grand Cherokee with Quadra-Trac II or above) matters only if you drive dirt trails. Plug-in hybrid SUVs such as the Wrangler 4xe and Grand Cherokee 4xe can do most local errands on electricity if you can charge at home.</p>' },
    ],
    faq: [
      { q: 'Which used SUVs here are plug-in hybrids?', a: 'Any SUV whose vehicle page says "PHEV" under Fuel or Electrification. The <a href="/used-hybrids-phevs">hybrids, plug-ins and EVs</a> page lists them together.' },
      { q: 'Are three-row SUVs worth it for a family of four?', a: 'Usually not. A large two-row SUV or a minivan gives more cargo room behind the seats you actually use.' },
    ],
    sources: [
      { label: 'fueleconomy.gov: compare SUVs', url: 'https://www.fueleconomy.gov/feg/findacar.shtml' },
      { label: 'NHTSA: car seat recommendations', url: 'https://www.nhtsa.gov/vehicle-safety/car-seats-and-booster-seats' },
    ],
  },
  'used-minivans': {
    h1: 'Used Minivans for Sale in Simi Valley',
    intro: 'Minivans are the most practical family vehicles on the lot: sliding doors in tight school pick-up lines, low floors for car seats and a cargo well behind the third row.',
    sections: [
      { h: 'Pacifica, Pacifica Hybrid or Odyssey?', html: '<p>The Chrysler Pacifica is the only minivan with fold-into-the-floor second-row seats (Stow \'n Go) on gas models, and the Pacifica Hybrid adds a plug-in battery for short trips on electricity. The Honda Odyssey has a sliding second row that moves sideways for third-row access. Test the power sliding doors and rear liftgate on any used minivan; they are the parts that get the most use.</p>' },
      { h: 'What to check', html: '<ul><li>Run every seat through its fold and slide, with the kids\' car seats if you can bring them.</li><li>Look at the second-row floor and seat tracks for spilled-drink damage.</li><li>Ask about recalls on the sliding doors and, on a hybrid, the high-voltage battery: each vehicle page lists the NHTSA campaigns for its model year.</li></ul>' },
    ],
    faq: [
      { q: 'Does a used Pacifica Hybrid need a smog check?', a: 'Yes. Hybrids, including plug-in hybrids, need smog checks in California; only fully electric cars are exempt.' },
      { q: 'How many car seats fit in a minivan?', a: 'Most minivans have LATCH anchors for at least three car seats across the second and third rows; check the owner\'s manual for the exact positions on the van you are looking at.' },
    ],
    sources: [
      { label: 'Bureau of Automotive Repair: Smog Check', url: 'https://www.bar.ca.gov/smog-check' },
      { label: 'NHTSA: car seats and booster seats', url: 'https://www.nhtsa.gov/vehicle-safety/car-seats-and-booster-seats' },
    ],
  },
  'used-hybrids-phevs': {
    h1: 'Used Hybrids, Plug-in Hybrids & EVs in Simi Valley',
    intro: 'Every used hybrid, plug-in hybrid and electric car on the lot, from commuter sedans to 4xe Jeeps.',
    sections: [
      { h: 'Hybrid, plug-in hybrid or EV?', html: '<ul><li><strong>Hybrid</strong>: no plug, lower fuel use in stop-and-go traffic. Nothing changes about how you live with the car.</li><li><strong>Plug-in hybrid (PHEV)</strong>: a bigger battery you charge at home covers short daily trips on electricity, and the gas engine takes over for long drives. Worth it only if you can plug in most nights.</li><li><strong>Electric (EV)</strong>: no gas at all; check the charging connector, the real-world range for your commute and where you would charge on road trips.</li></ul>' },
      { h: 'Battery checks on a used one', html: '<p>Ask whether the high-voltage battery is still under its warranty: most makers cover hybrid and EV batteries for about 8 years or 100,000 miles, and some cover longer in California. The warranty booklet for the exact car has the real figure. Several plug-in models have had battery recalls, so read the NHTSA list on each vehicle page and ask for proof the work was done.</p>' },
      { h: 'Tax credits and smog', html: '<p>The federal used clean vehicle tax credit is not available for vehicles acquired after September 30, 2025 (IRS). Hybrids and plug-in hybrids still need California smog checks; fully electric cars do not.</p>' },
    ],
    faq: [
      { q: 'Can I get a tax credit on a used EV in 2026?', a: 'Not the federal one: the IRS used clean vehicle credit ended for vehicles acquired after September 30, 2025. Ask your utility about any local rebates.' },
      { q: 'Do I need a home charger for a plug-in hybrid?', a: 'Not necessarily. Most plug-in hybrids recharge overnight on a standard 120-volt outlet; a 240-volt Level 2 charger is faster but optional.' },
    ],
    sources: [
      { label: 'IRS: Used clean vehicle credit', url: 'https://www.irs.gov/credits-deductions/used-clean-vehicle-credit' },
      { label: 'Bureau of Automotive Repair: Smog Check', url: 'https://www.bar.ca.gov/smog-check' },
    ],
  },
  'used-japanese-cars': {
    h1: 'Used Japanese Cars for Sale in Simi Valley',
    intro: 'Every used Toyota, Honda, Lexus, Acura, Nissan, Mazda, Subaru and Mitsubishi on the lot. They come in as trade-ins at this Chrysler Dodge Jeep Ram store, and are sold under the same advertised-price rules as the Jeeps and Rams.',
    sections: [
      { h: 'Why buy a used Japanese car from a Jeep dealer?', html: '<p>A trade-in does not have to match the brand on the sign. When a clean Camry, CR-V or Tacoma comes in, it can be sold here like any other used car, and because this store does not sell those brands new, nobody has a reason to steer you to a new one instead. You get the same advertised-price rules, the same paperwork and, on cars priced at $50,000 or less, the same <a href="/guides/california-cars-act-used-car-buyers">3-day cancellation right under the CARS Act</a>.</p>' },
      { h: 'Japanese car guides', html: '<ul><li><a href="/guides/how-long-do-toyotas-last">How long Toyotas last</a> and <a href="/guides/how-long-do-hondas-last">how long Hondas last</a>: chance of reaching 250,000 miles, model by model.</li><li><a href="/guides/where-are-toyotas-made">Where Toyotas are made</a> and <a href="/guides/where-are-hondas-made">where Hondas are made</a>: the plant for each model.</li><li><a href="/guides/toyota-towing-capacity">Toyota towing capacity</a> and <a href="/guides/honda-towing-capacity">Honda towing capacity</a>, model by model and year by year.</li><li><a href="/guides/japanese-car-brands">Japanese car brands and who owns them</a>: Lexus, Acura, Infiniti, Subaru, Mazda and Mitsubishi.</li></ul>' },
      { h: 'What to check on a used Toyota or Honda', html: '<ul><li><strong>Hybrids</strong> (Prius, Camry, RAV4, CR-V and Accord Hybrid): ask whether the hybrid battery is still under warranty; the exact term is in that car\'s warranty booklet, and California coverage can be longer.</li><li><strong>Recalls</strong>: each vehicle page lists the NHTSA recalls for its model year; ask for proof the work was done.</li><li><strong>Service records</strong>: these cars last a long time when the oil and transmission fluid are changed on schedule, so the records matter more than the badge.</li></ul>' },
    ],
    faq: [
      { q: 'Do you have used Toyotas and Hondas in stock?', a: 'Often, as trade-ins. The list at the top of this page is rebuilt from the dealer feed every day, so what you see is what is on the lot.' },
      { q: 'Does the factory warranty transfer on a used Toyota or Honda?', a: 'Ask for the in-service date and mileage, then check the remaining coverage in that car\'s warranty booklet: it applies to the car, so time and miles left on it count for the next owner too.' },
    ],
    sources: [
      { label: 'NHTSA recalls by vehicle', url: 'https://www.nhtsa.gov/recalls' },
      { label: 'fueleconomy.gov: compare hybrids', url: 'https://www.fueleconomy.gov/feg/findacar.shtml' },
    ],
  },
};
