// Town pages (/near/{slug}), brief §4: at most 5 towns, each with at least 400
// words written for that town: the route, the drive time, what buyers there
// tend to need, and stock picked for that need. Reviews naming the town appear
// only when a real review is supplied (reviews: []); none are invented.
import type { Vehicle } from '../lib/inventory';

export interface Town {
  slug: string; name: string; county: string;
  title: string; h1: string; description: string;
  intro: string;              // answer-first, {n} = cars in stock, {min} = minutes, {miles}
  routeNote: string;          // after the computed route steps
  needs: { h: string; html: string }[];
  picks: { h: string; why: string; match: (v: Vehicle) => boolean; sort?: (a: Vehicle, b: Vehicle) => number }[];
  paperwork: string;
  faq: { q: string; a: string }[];
  reviews: { text: string; author: string; source: string; url: string; date: string }[];
}

const isHybrid = (v: Vehicle) => /hybrid|electric/i.test(v.fuel);
const isTruck = (v: Vehicle) => /truck/i.test(v.body);
const isFamily = (v: Vehicle) => /van/i.test(v.body) || /telluride|pathfinder|suburban|yukon|escalade|durango|grand cherokee l|odyssey|pacifica/i.test(v.model);
const is4x4 = (v: Vehicle) => /wrangler|gladiator|bronco|4runner|tacoma|frontier|ranger/i.test(v.model) || /4wd|4x4/i.test(v.drivetrain);

export const TOWNS: Town[] = [
  {
    slug: 'thousand-oaks', name: 'Thousand Oaks', county: 'Ventura',
    title: 'Used Cars Near Thousand Oaks, CA: {n} in Stock, {min} Minutes Away',
    h1: 'Used Cars for Thousand Oaks Buyers',
    description: '{n} used cars, trucks and SUVs {min} minutes from Thousand Oaks at Simi Valley Chrysler Dodge Jeep Ram. Route via the 23 and Madera Road, commuter hybrids, family SUVs and Jeeps.',
    intro: 'The used lot at Simi Valley Chrysler Dodge Jeep Ram is {miles} miles from central Thousand Oaks, about {min} minutes up the 23 without traffic, and has {n} used cars, trucks and SUVs in stock today. This page is built around three common reasons to make the drive from the Conejo Valley: a cheaper 101 commute, room for a family, and a Jeep for the weekend.',
    routeNote: 'The quickest way skips the 118 entirely: leave the 23 at Olsen Road and follow Madera Road through Wood Ranch, which drops you onto Los Angeles Avenue a short hop from First Street. Sales stays open until 8pm Monday to Saturday, so an after-work visit is easy.',
    needs: [
      { h: 'The 101 commute', html: '<p>If you drive the 101 toward Westlake Village, Calabasas or the Valley each day, much of that time can be stop-and-go, which is where a hybrid earns its keep and where a plug-in hybrid can run on electricity for the whole round trip if the commute is short. The picks below start with every hybrid, plug-in and EV on the lot.</p>' },
      { h: 'Room for a family', html: '<p>Conejo Valley school runs and weekend sports mean car seats, gear and other people\'s kids. A minivan or a three-row SUV is the practical answer; we list those second. Bring the car seats with you and fit them on the test drive.</p>' },
      { h: 'A Jeep for the weekend', html: '<p>Thousand Oaks sits between the coast and the backcountry, so a Wrangler or another body-on-frame 4x4 gets used: beach days via Kanan Road, dirt roads further out. This is a Jeep store, so there are usually more used Wranglers here than at a general used-car lot.</p>' },
    ],
    picks: [
      { h: 'Hybrids, plug-ins and EVs for the 101', why: 'Lowest running cost in commute traffic.', match: isHybrid },
      { h: 'Family haulers', why: 'Minivans and three-row SUVs.', match: isFamily },
      { h: 'Jeeps and 4x4s', why: 'For the weekend.', match: is4x4 },
    ],
    paperwork: 'Buying in Simi Valley doesn\'t change your paperwork: the dealer files the DMV registration to your Thousand Oaks address, and California charges sales tax at the rate for the address where the car is registered, not where the dealer is.',
    faq: [
      { q: 'How long is the drive from Thousand Oaks to the dealership?', a: 'About 12 miles and 18 minutes from central Thousand Oaks without traffic, via the 23, Olsen Road and Madera Road. Allow longer at weekday rush hour.' },
      { q: 'Is it worth driving from Thousand Oaks instead of buying locally?', a: 'If you want a used Jeep, Ram, Dodge or Chrysler, usually yes: as the area\'s CDJR dealership, this lot gets those models back as trade-ins. Check the car\'s page first and call to confirm it is still here before you set off.' },
      { q: 'Do I pay Simi Valley sales tax if I live in Thousand Oaks?', a: 'No. California charges sales tax on a car at the rate for the address where it is registered, so you pay the Thousand Oaks rate.' },
    ],
    reviews: [],
  },
  {
    slug: 'moorpark', name: 'Moorpark', county: 'Ventura',
    title: 'Used Cars Near Moorpark, CA: {n} in Stock, {min} Minutes Away',
    h1: 'Used Cars for Moorpark Buyers',
    description: '{n} used cars, trucks and SUVs {min} minutes from Moorpark on the 118. Budget cars for Moorpark College students, and trucks that tow to Lake Piru.',
    intro: 'From Moorpark the used lot is one freeway away: {miles} miles east on the 118 to the First Street exit, about {min} minutes, with {n} used vehicles in stock today. Two needs shape this page: an inexpensive, reliable first car, and a truck or SUV that can pull a trailer up Grimes Canyon.',
    routeNote: 'It is the simplest drive of any nearby town: join the 118 east (the 23 merges into it at the west end of Moorpark), and take the First Street exit in Simi Valley. Because the whole trip is one freeway, it is the most predictable drive of any nearby town.',
    needs: [
      { h: 'A first car or a student car', html: '<p>Moorpark College students and first-time buyers usually have a hard ceiling on price and need a car that won\'t surprise them with a repair bill. The first picks below are the cars on the lot at or under $20,000, cheapest first. Pair one with the <a href="/guides/used-car-checklist">used car checklist</a> and the <a href="/car-payment-calculator">payment calculator</a>.</p>' },
      { h: 'Towing to Lake Piru and beyond', html: '<p>Route 23 north of Moorpark is Grimes Canyon Road to Fillmore, and the 126 east from there leads to Lake Piru: a short run, but a steep and winding one with a boat or camper behind you. That calls for a truck or SUV whose tow rating covers the trailer with a margin, so check the figures for the exact truck, not the brochure maximum.</p>' },
      { h: 'Ranch and canyon roads', html: '<p>Some of Moorpark sits on unpaved ranch roads and canyon lanes. A pickup or a 4x4 with real ground clearance copes with that daily without wear on a low crossover\'s underbody.</p>' },
    ],
    picks: [
      { h: 'At or under $20,000', why: 'Cheapest first.', match: (v) => v.price <= 20000, sort: (a, b) => a.price - b.price },
      { h: 'Trucks and tow-ready SUVs', why: 'For trailers on the 23 and 126.', match: (v) => isTruck(v) || /durango|grand cherokee|tahoe|suburban|yukon|telluride|pathfinder|expedition|escalade/i.test(v.model) },
    ],
    paperwork: 'Moorpark and Simi Valley are both in Ventura County, so the DMV paperwork is routine: the dealer registers the car to your Moorpark address and sales tax is charged at the rate for that address.',
    faq: [
      { q: 'How far is the dealership from Moorpark?', a: 'About 8 miles and 12 minutes from central Moorpark, all on the 118 east to the First Street exit.' },
      { q: 'What can I tow up Grimes Canyon Road?', a: 'It depends on the exact truck: its engine, axle ratio, cab and tow package. Each vehicle page lists the VIN-decoded weight rating; ask the dealer for the door-jamb and tow-rating figures before you hitch up.' },
      { q: 'Are there used cars under $15,000?', a: 'Sometimes. The <a href="/used-cars-under-15000">under $15,000 page</a> lists whatever is on the lot at that price today.' },
    ],
    reviews: [],
  },
  {
    slug: 'camarillo', name: 'Camarillo', county: 'Ventura',
    title: 'Used Cars Near Camarillo, CA: {n} in Stock, {min} Minutes via Somis',
    h1: 'Used Cars for Camarillo Buyers',
    description: '{n} used cars, trucks and SUVs {min} minutes from Camarillo via Route 34 through Somis and the 118. Commuter hybrids, pickups and what to check before you make the drive.',
    intro: 'From Camarillo the dealership is {miles} miles away, about {min} minutes without traffic, and the fastest route avoids the 101: north on Route 34 through Somis, then east on the 118 through Moorpark. There are {n} used vehicles on the lot today. This page covers two common needs in Camarillo: an economical car for the 101 and a pickup for work.',
    routeNote: 'Route 34 (Lewis Road, then Somis Road) is a two-lane road through farmland, so expect slow tractors in harvest season and allow a few extra minutes. If you prefer freeways, the 101 east to the 23 north and then the 118 east is a little longer but avoids the farm roads.',
    needs: [
      { h: 'Economy for the 101', html: '<p>Whether you commute toward Oxnard and Naval Base Ventura County or east toward Thousand Oaks, the 101 is where Camarillo drivers spend their time. A hybrid sedan or crossover cuts the fuel bill most in that traffic, and a plug-in hybrid can do a short commute on battery alone if you can charge at home.</p>' },
      { h: 'Pickups for work', html: '<p>Farm, nursery and trade work around Camarillo and the Oxnard Plain calls for a pickup. Midsize trucks are easier on fuel and parking; half-ton and heavy-duty trucks are for real payloads and trailers. The truck picks below cover both, lowest price first.</p>' },
      { h: 'Make the 28-minute trip once', html: '<p>Check the car\'s own page first: it has the advertised price, photos, the VIN and its recalls. Then call to confirm it is still on the lot and ask for it to be pulled up, so the visit is a test drive and paperwork, not a search.</p>' },
    ],
    picks: [
      { h: 'Hybrids, plug-ins and EVs', why: 'For the 101.', match: isHybrid },
      { h: 'Pickups', why: 'Lowest price first.', match: isTruck, sort: (a, b) => a.price - b.price },
    ],
    paperwork: 'Camarillo is in Ventura County like Simi Valley, so registration is routine: the dealer files it to your Camarillo address, and sales tax is charged at the rate where the car is registered, not where it was bought.',
    faq: [
      { q: 'What is the fastest way from Camarillo to the dealership?', a: 'Usually Route 34 north through Somis to the 118, then east to the First Street exit: about 18.5 miles and 28 minutes without traffic.' },
      { q: 'Can I buy a car here if I am stationed at Naval Base Ventura County?', a: 'Yes. Ask the sales team about registration if your home of record is outside California; the DMV rules for nonresident service members differ.' },
      { q: 'Is a hybrid worth it for a Camarillo commute?', a: 'In 101 traffic, often yes. Compare the combined mpg on fueleconomy.gov for the cars you are considering and your yearly miles.' },
    ],
    reviews: [],
  },
  {
    slug: 'porter-ranch', name: 'Porter Ranch', county: 'Los Angeles',
    title: 'Used Cars Near Porter Ranch: {n} in Stock, {min} Minutes on the 118',
    h1: 'Used Cars for Porter Ranch Buyers',
    description: '{n} used cars, trucks and SUVs {min} minutes west of Porter Ranch on the 118. Large family SUVs, luxury trade-ins, and Los Angeles County registration explained.',
    intro: 'Porter Ranch is {min} minutes from the used lot in Simi Valley, {miles} miles west on the 118 without traffic, and there are {n} used vehicles in stock today. This page is for north San Fernando Valley buyers weighing a large family SUV or a well-equipped trade-in; for Porter Ranch, Simi Valley can be quicker to reach than a dealership across the Valley.',
    routeNote: 'From Porter Ranch take Tampa Avenue down to the 118 and head west over the hill into Simi Valley. Leave at the Erringer Road exit and use Cochran Street to reach the lot.',
    needs: [
      { h: 'Large family SUVs', html: '<p>Hillside streets, school runs and weekend trips out of the Valley suit a three-row SUV. The picks below start with the largest SUVs and minivans on the lot. Fit the car seats and fold the third row on the test drive, and check the turning circle on a tight driveway.</p>' },
      { h: 'Luxury and near-new trade-ins', html: '<p>A Chrysler Dodge Jeep Ram store takes in trade-ins of every make, so this lot often has luxury SUVs and recent-model cars from other brands. Ask whether any factory warranty is left and transfers to you; on a near-new car it often does.</p>' },
    ],
    picks: [
      { h: 'Three-row SUVs and minivans', why: 'Largest first.', match: isFamily, sort: (a, b) => b.price - a.price },
      { h: 'Recent models, 2023 and newer', why: 'Newest first.', match: (v) => v.year >= 2023 && !isFamily(v), sort: (a, b) => b.year - a.year || b.price - a.price },
    ],
    paperwork: 'Porter Ranch is in Los Angeles County, and that matters for one number: California charges sales tax on a car at the rate for the address where it is registered, so you pay the Los Angeles rate rather than Simi Valley\'s. The dealer files the registration to your Porter Ranch address; nothing else changes.',
    faq: [
      { q: 'How far is Simi Valley from Porter Ranch?', a: 'About 15 miles and 23 minutes to the dealership without traffic, west on the 118 to the Erringer Road exit.' },
      { q: 'Do I pay Ventura County sales tax if I buy in Simi Valley?', a: 'No. Sales tax on a car is charged at the rate for the address where it is registered, so a Porter Ranch buyer pays the Los Angeles rate.' },
      { q: 'Is Chatsworth closer?', a: 'Slightly: central Chatsworth is about 18 minutes away on the 118.' },
    ],
    reviews: [],
  },
];
