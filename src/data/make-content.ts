// Hand-written copy for the make hubs (/used/{make}). Facts only; anything
// stock-related is computed from the feed at build time.
export const MAKE_CONTENT: Record<string, { h1: string; about: string; checks: string[]; sources: { label: string; url: string }[] }> = {
  jeep: {
    h1: 'Used Jeep for Sale in Simi Valley',
    about: 'This is a Jeep dealership, so its used lot is mostly Jeeps that came back as trade-ins and lease returns: Wranglers and Grand Cherokees above all, plus Compass and Cherokee models for buyers who want a smaller, cheaper crossover. Many recent Wranglers and Grand Cherokees here are 4xe plug-in hybrids, which pair a 2.0-liter turbo four with an electric motor and a battery you can charge at home.',
    checks: [
      'On a <strong>4xe plug-in hybrid</strong>, ask for the high-voltage battery recall history: several Wrangler and Grand Cherokee 4xe campaigns cover the traction battery (each vehicle page lists the model-year recalls from NHTSA).',
      'On a <strong>Wrangler</strong>, look under the car for trail damage (skid plates, rocker panels) and check that the soft or hard top seals without leaks.',
      'On a <strong>Grand Cherokee</strong>, try every screen function and the air suspension if fitted; electrical complaints top NHTSA\'s complaint counts for recent model years.',
    ],
    sources: [
      { label: 'NHTSA recalls by vehicle', url: 'https://www.nhtsa.gov/recalls' },
      { label: 'fueleconomy.gov: Jeep Wrangler 4xe', url: 'https://www.fueleconomy.gov/feg/PowerSearch.do?action=noform&path=1&year1=2021&year2=2025&make=Jeep&baseModel=Wrangler&srchtyp=ymm' },
    ],
  },
  ram: {
    h1: 'Used Ram Trucks for Sale in Simi Valley',
    about: 'Used Ram trucks here are a mix of half-ton 1500s for daily driving and towing a boat or camper, and heavy-duty 2500s for fifth-wheels, horse trailers and work. Because the dealership sells new Rams, trucks that come back in trade are usually local and often serviced on site.',
    checks: [
      'Match the truck to the trailer: look up the tow rating for the exact cab, bed, axle ratio and engine, not the headline figure for the model.',
      'On a <strong>1500 with the eTorque mild-hybrid</strong>, ask whether the 48-volt system has had any warranty work.',
      'On a <strong>2500 diesel</strong>, ask for the service record of the emissions system (DEF, DPF) and check for a fifth-wheel or gooseneck hitch, which tells you how it was used.',
    ],
    sources: [
      { label: 'NHTSA recalls by vehicle', url: 'https://www.nhtsa.gov/recalls' },
      { label: 'Ram towing guides (manufacturer)', url: 'https://www.ramtrucks.com/towing-guide.html' },
    ],
  },
  dodge: {
    h1: 'Used Dodge for Sale in Simi Valley',
    about: 'Used Dodges on this lot are mostly Chargers and, when they come in, Durango SUVs and Challengers. Dodge ended production of the V8 Charger and Challenger after the 2023 model year, so a clean used one with a HEMI is now the only way to buy that combination.',
    checks: [
      'Ask whether an R/T or Scat Pack has been modified (exhaust, tune); it affects warranty and smog.',
      'Check the tires: big-wheel Chargers and Challengers wear rear tires quickly, and a set is a real cost.',
      'On a Durango, confirm the third row and tow package match what you need before you test-drive.',
    ],
    sources: [
      { label: 'NHTSA recalls by vehicle', url: 'https://www.nhtsa.gov/recalls' },
      { label: 'fueleconomy.gov: Dodge Charger', url: 'https://www.fueleconomy.gov/feg/PowerSearch.do?action=noform&path=1&year1=2015&year2=2023&make=Dodge&baseModel=Charger&srchtyp=ymm' },
    ],
  },
  chrysler: {
    h1: 'Used Chrysler for Sale in Simi Valley',
    about: 'Nearly every used Chrysler here is a Pacifica minivan, either gas or the Pacifica Hybrid plug-in, which can cover short school and errand runs on battery alone. They come back as trade-ins from local families, which is why stock moves fast and is thin at times.',
    checks: [
      'On a <strong>Pacifica Hybrid</strong>, ask about the high-voltage battery recall history; NHTSA has issued battery-related campaigns on several model years.',
      'Test the power sliding doors and the Stow \'n Go seats; they are the parts families use most.',
      'Check for a rear entertainment system and confirm the screens and headphones work if you are paying for it.',
    ],
    sources: [
      { label: 'NHTSA recalls by vehicle', url: 'https://www.nhtsa.gov/recalls' },
      { label: 'fueleconomy.gov: Chrysler Pacifica Hybrid', url: 'https://www.fueleconomy.gov/feg/PowerSearch.do?action=noform&path=1&year1=2017&year2=2025&make=Chrysler&baseModel=Pacifica&srchtyp=ymm' },
    ],
  },
  other: {
    h1: 'Used Cars of Every Other Make in Simi Valley',
    about: 'A Chrysler Dodge Jeep Ram store takes trade-ins of every make, and the ones worth retailing end up on this lot: Hondas, Toyotas, Fords, Chevrolets, luxury SUVs and EVs among them. You buy them from the same dealership, at the same advertised-price rules and with the same 3-day right to cancel on cars priced at $50,000 or less.',
    checks: [
      'Ask whether any remaining factory warranty transfers; on many recent cars it does, and it is worth more than a dealer add-on.',
      'For a car from a brand this dealership doesn\'t sell new, ask where it will be serviced; recall repairs are done by that brand\'s dealers.',
      'On an EV, ask for the battery state-of-health reading if the car can show it, and check which charging connector it uses.',
    ],
    sources: [
      { label: 'NHTSA recalls by vehicle', url: 'https://www.nhtsa.gov/recalls' },
      { label: 'California DMV: CARS Act', url: 'https://www.dmv.ca.gov/portal/?p=340247' },
    ],
  },
};
