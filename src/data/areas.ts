// Area pages, one per town buyers drive in from: the moesbarbershop.ca /areas/[town]
// structure (every town within ~50 km of the shop, each with its own copy).
//
// Miles, minutes and roads: OSRM routing on OpenStreetMap data, free-flow (no
// traffic), from the city centre to 2350 1st Street. The first eight towns reuse
// src/data/drive-times.json (computed 2026-12-02); the rest were computed the same
// way on 2026-12-08. Keep every town's copy specific to that town: the build fails
// if two pages share more than 20% of their text.

export interface Area {
  slug: string;
  town: string;
  county: 'Ventura' | 'Los Angeles';
  miles: number;
  minutes: number;
  /** The way OSRM routes it, in words. */
  route: string;
  /** Neighbourhoods and nearby communities, for local relevance. */
  nearby: string[];
  /** Two short paragraphs written for this town only. */
  intro: [string, string];
  /** One extra town-specific question for the FAQ. */
  faq: { q: string; a: string };
}

export const HOME_TOWN = 'simi-valley';

export const AREAS: Area[] = [
  {
    slug: 'simi-valley', town: 'Simi Valley', county: 'Ventura', miles: 0.8, minutes: 2,
    route: 'on 1st Street, just south of the 118',
    nearby: ['Wood Ranch', 'Big Sky', 'Santa Susana Knolls', 'Arroyo Simi'],
    intro: [
      'The used lot is on 1st Street in Simi Valley, a minute off the Ronald Reagan Freeway (the 118) at the 1st Street exit. If you live in Wood Ranch, Big Sky or anywhere along Los Angeles Avenue, it is a short hop rather than a trip.',
      'Being local means you can do the boring parts on separate short visits: a test drive at lunch, a trade appraisal another evening, and the paperwork when you are ready. Sales is open until 8pm Monday to Saturday.',
    ],
    faq: { q: 'Where exactly is the used lot in Simi Valley?', a: 'At 2350 1st Street, Simi Valley, CA 93065, on the same site as the new Chrysler, Dodge, Jeep and Ram showroom, a short drive south of the 118.' },
  },
  {
    slug: 'moorpark', town: 'Moorpark', county: 'Ventura', miles: 7.8, minutes: 11,
    route: 'east on the 118',
    nearby: ['Downtown Moorpark', 'Moorpark College', 'Mountain Meadows', 'Tierra Rejada Valley'],
    intro: [
      'From Moorpark it is a straight run east on the 118 and off at 1st Street, about 11 minutes with no traffic. That makes Simi Valley the closest Chrysler Dodge Jeep Ram used lot for most of Moorpark.',
      'Being that close, you can split the visit in two: drive two or three cars back to back one evening, sleep on it, and come back to sign. If the car sells in between, ask to be told when a similar one is traded in.',
    ],
    faq: { q: 'What is the quickest way from Moorpark?', a: 'Take the 118 east toward Simi Valley and exit at 1st Street. It is about 7.8 miles, roughly 11 minutes outside rush hour.' },
  },
  {
    slug: 'thousand-oaks', town: 'Thousand Oaks', county: 'Ventura', miles: 12.5, minutes: 19,
    route: 'north on the 23, then Madera Road or the 118',
    nearby: ['Conejo Valley', 'Lang Ranch', 'Newbury Park', 'Westlake Village'],
    intro: [
      'Thousand Oaks buyers come up the 23 (the Moorpark Freeway) and cut across on Madera Road or the 118, about 19 minutes from the city centre. Lang Ranch and the north side of the Conejo Valley are closer still.',
      'As the area\'s Chrysler Dodge Jeep Ram store, the lot usually has more Pacificas, Grand Cherokees and Wranglers than a general used lot, so a Conejo Valley family can compare several in one visit. Send what you want first.',
    ],
    faq: { q: 'Is Simi Valley the nearest Jeep and Ram used lot to Thousand Oaks?', a: 'It is one of the nearest. From central Thousand Oaks it is about 12.5 miles on the 23 and Madera Road or the 118, roughly 19 minutes without traffic.' },
  },
  {
    slug: 'newbury-park', town: 'Newbury Park', county: 'Ventura', miles: 13.4, minutes: 20,
    route: 'the 101 east to the 23 north, then Madera Road',
    nearby: ['Dos Vientos', 'Rancho Conejo', 'Casa Conejo', 'Wildwood'],
    intro: [
      'From Newbury Park the route is the 101 east to the 23, then north to Madera Road, around 20 minutes outside the rush. Dos Vientos and Rancho Conejo drivers can be at the lot in under half an hour.',
      'Newbury Park sits at the west end of the Conejo Valley, so the 101 is the slow part at peak times. A weekday mid-morning or a Sunday visit (open 10am to 7pm) usually means an easy drive and a quieter showroom.',
    ],
    faq: { q: 'When is the easiest time to drive over from Newbury Park?', a: 'Outside the weekday rush on the 101. The store is open 9am to 8pm Monday to Saturday and 10am to 7pm on Sunday; the drive is about 20 minutes in free-flowing traffic.' },
  },
  {
    slug: 'westlake-village', town: 'Westlake Village', county: 'Los Angeles', miles: 14.6, minutes: 21,
    route: 'the 101 west to the 23 north, then Madera Road',
    nearby: ['North Ranch', 'Westlake Lake', 'Lake Sherwood', 'Oak Park'],
    intro: [
      'Westlake Village straddles the Los Angeles and Ventura county line. From the city centre it is about 21 minutes: the 101 to the 23, then up Madera Road into Simi Valley.',
      'If you are after something specific from North Ranch or around the lake, such as a Grand Cherokee in one trim or a low-mile Wagoneer, put the trim and colour in the brief. The used-car desk will tell you straight whether it is on the lot.',
    ],
    faq: { q: 'Westlake Village is in two counties. Does that change anything?', a: 'Only the paperwork details. Registration and the sales tax rate follow the address where you register the car, so give your home address and the dealer applies the right rate.' },
  },
  {
    slug: 'agoura-hills', town: 'Agoura Hills', county: 'Los Angeles', miles: 16.9, minutes: 25,
    route: 'the 101 west to the 23 north, then Madera Road',
    nearby: ['Old Agoura', 'Oak Park', 'Chesebro', 'Malibu Lake'],
    intro: [
      'From Agoura Hills it is roughly 25 minutes: west on the 101 to the 23, north to Madera Road, then into Simi Valley. Oak Park sits right between the two and is closer still.',
      'If you tow a trailer or boat out of Agoura Hills, check the rating before you shop. The towing charts on our blog show what each Wrangler, Gladiator and Ram 1500 configuration is rated to pull.',
    ],
    faq: { q: 'Can I check towing ratings before I drive from Agoura Hills?', a: 'Yes. The blog has towing charts for the Wrangler, Gladiator, Grand Cherokee, Durango and Ram 1500, and the exact rating for a given truck is on its door-jamb label and in its owner\'s manual.' },
  },
  {
    slug: 'calabasas', town: 'Calabasas', county: 'Los Angeles', miles: 24.5, minutes: 34,
    route: 'the 101 west to the 23 north, then Madera Road',
    nearby: ['Hidden Hills', 'Old Town Calabasas', 'Mulholland Highway', 'Monte Nido'],
    intro: [
      'Calabasas is about 34 minutes away in free-flowing traffic, west along the 101 past Agoura Hills, then north on the 23. Hidden Hills and the west end of the Valley are on the same route.',
      'At that distance it is worth settling the numbers before you set off: what you want, a budget, and your trade. The payment calculator shows the real monthly cost, and the trade form gets you an appraisal range to compare.',
    ],
    faq: { q: 'Is it worth the drive from Calabasas?', a: 'If the car is right, yes; it is about 24.5 miles. Confirm the car is still on the lot the same day, and bring the title or payoff details for any trade so everything can be finished in one visit.' },
  },
  {
    slug: 'chatsworth', town: 'Chatsworth', county: 'Los Angeles', miles: 12.5, minutes: 17,
    route: 'west on the 118 through the Santa Susana Pass',
    nearby: ['West Hills', 'Santa Susana Pass', 'Porter Ranch', 'Twin Lakes'],
    intro: [
      'Chatsworth is the closest part of the San Fernando Valley: about 17 minutes west on the 118 over the Santa Susana Pass, and you are in Simi Valley. Topanga Canyon Boulevard gets you onto the freeway from most of Chatsworth.',
      'If you commute between the Valley and Ventura County, a test drive on the way home is easy to fit in: sales stays open until 8pm on weekdays.',
    ],
    faq: { q: 'How long is the drive from Chatsworth?', a: 'About 12.5 miles and 17 minutes without traffic, almost all of it on the 118 west through the Santa Susana Pass.' },
  },
  {
    slug: 'porter-ranch', town: 'Porter Ranch', county: 'Los Angeles', miles: 14.4, minutes: 19,
    route: 'west on the 118 the whole way',
    nearby: ['Granada Hills', 'Northridge', 'Chatsworth', 'Aliso Canyon'],
    intro: [
      'Porter Ranch sits right on the 118, so the drive is one freeway: west for about 12 miles, off at 1st Street, about 19 minutes in light traffic.',
      'For Porter Ranch and Granada Hills buyers, that makes Simi Valley an easy alternative to the busier Valley dealer rows. Send the brief from home and the used-car desk replies with matching stock numbers and prices.',
    ],
    faq: { q: 'Which freeway do I take from Porter Ranch?', a: 'Just the 118 (Ronald Reagan Freeway) west to the 1st Street exit in Simi Valley. It is about 14.4 miles, roughly 19 minutes.' },
  },
  {
    slug: 'northridge', town: 'Northridge', county: 'Los Angeles', miles: 17.4, minutes: 26,
    route: 'north on Tampa Avenue to the 118, then west',
    nearby: ['CSUN', 'Granada Hills', 'North Hills', 'Reseda'],
    intro: [
      'From central Northridge, head north on Tampa Avenue to the 118 and go west; it is about 26 minutes in free-flowing traffic. The area around CSUN is a few minutes further.',
      'If you are shopping on a student or first-car budget, start with the price, not the model: the budget pages show what is on the lot now, and the bad credit page explains what the finance office needs to see.',
    ],
    faq: { q: 'How long is the drive from Northridge?', a: 'About 17.4 miles and 26 minutes without traffic: Tampa Avenue north to the 118, then west to 1st Street in Simi Valley.' },
  },
  {
    slug: 'canoga-park', town: 'Canoga Park', county: 'Los Angeles', miles: 16.7, minutes: 27,
    route: 'north on Canoga Avenue and Topanga Canyon Boulevard to the 118',
    nearby: ['Warner Center', 'West Hills', 'Winnetka', 'Woodland Hills'],
    intro: [
      'Canoga Park buyers go north on Canoga Avenue or Topanga Canyon Boulevard to the 118 and then west over the pass, about 27 minutes in total without traffic. Warner Center is on the same route.',
      'Coming from the west Valley, a weekday evening visit avoids the weekend crowd. If you are trading in, an appraisal before you leave Canoga Park gives you a number to hold the dealer to.',
    ],
    faq: { q: 'How do I get to the lot from Canoga Park?', a: 'Take Canoga Avenue or Topanga Canyon Boulevard north to the 118, then west to 1st Street in Simi Valley. It is about 16.7 miles and 27 minutes without traffic.' },
  },
  {
    slug: 'camarillo', town: 'Camarillo', county: 'Ventura', miles: 18.3, minutes: 27,
    route: 'the 34 and Santa Rosa Road to the 118, then east',
    nearby: ['Somis', 'Mission Oaks', 'Leisure Village', 'Spanish Hills'],
    intro: [
      'From Camarillo the quickest way is usually inland: the 34 toward Somis, then the 118 east through Moorpark into Simi Valley, about 27 minutes. Mission Oaks and the east side of town have the shortest trip.',
      'If you are comparing used Jeeps and Rams with the dealers along the 101 in Oxnard and Ventura, send the brief with the trim you want and your budget so you can compare like for like before you drive.',
    ],
    faq: { q: 'Should I take the 101 or the 118 from Camarillo?', a: 'Route planners usually send you inland on the 34 through Somis and then east on the 118, about 18 miles and 27 minutes without traffic. Check live traffic before you leave.' },
  },
  {
    slug: 'oxnard', town: 'Oxnard', county: 'Ventura', miles: 27.7, minutes: 40,
    route: 'the 118 east through Saticoy, Somis and Moorpark',
    nearby: ['El Rio', 'Channel Islands Harbor', 'Port Hueneme', 'Saticoy'],
    intro: [
      'Oxnard is about 40 minutes away. Most of the drive is the 118 (Los Angeles Avenue) east through Saticoy, Somis and Moorpark into Simi Valley; El Rio is a few minutes closer.',
      'At that distance, one well-planned trip beats several short ones. Call ahead to confirm the car, have it pulled up, and bring your licence, insurance details and any trade paperwork so you can drive home in it.',
    ],
    faq: { q: 'Is it worth driving from Oxnard?', a: 'It is about 27.7 miles. Send the brief first so you only make the trip for cars that match your budget, and call the same day to confirm the car is still there.' },
  },
  {
    slug: 'port-hueneme', town: 'Port Hueneme', county: 'Ventura', miles: 29.0, minutes: 45,
    route: 'Hueneme Road, Lewis Road and Santa Rosa Road, then Tierra Rejada Road',
    nearby: ['Silver Strand', 'Naval Base Ventura County', 'Oxnard', 'Hollywood Beach'],
    intro: [
      'Port Hueneme is one of the farthest towns we serve, about 45 minutes. The route runs inland on Hueneme Road and Lewis Road, up Santa Rosa Road and over Tierra Rejada Road into Simi Valley.',
      'With a 45-minute drive each way, get your questions answered by phone first: confirm the car, the out-the-door figure and what to bring, so the visit is the only one you need.',
    ],
    faq: { q: 'How far is Port Hueneme from the dealership?', a: 'About 29 miles, around 45 minutes without traffic, via Hueneme Road, Lewis Road, Santa Rosa Road and Tierra Rejada Road.' },
  },
  {
    slug: 'ventura', town: 'Ventura', county: 'Ventura', miles: 33.6, minutes: 46,
    route: 'the 126 and Los Angeles Avenue to the 118, then east',
    nearby: ['Downtown Ventura', 'Montalvo', 'Saticoy', 'Pierpont'],
    intro: [
      'From Ventura (San Buenaventura) the lot is about 46 minutes away: out past Saticoy on the 126 and Los Angeles Avenue, then east on the 118 through Somis and Moorpark.',
      'Ventura buyers usually want the whole deal done in one visit. Get pre-qualified online, send your trade details for an appraisal, and confirm the car on the morning you drive over.',
    ],
    faq: { q: 'Can I do part of the deal before I leave Ventura?', a: 'Yes. You can send the brief, value your trade and fill in the dealer\'s finance application online. Signing and taking delivery happen at the store.' },
  },
  {
    slug: 'santa-paula', town: 'Santa Paula', county: 'Ventura', miles: 24.2, minutes: 35,
    route: 'South Mountain Road and Balcom Canyon Road to the 118',
    nearby: ['Saticoy', 'Santa Clara River Valley', 'Fillmore', 'Somis'],
    intro: [
      'Santa Paula buyers have a back-road option: South Mountain Road and Balcom Canyon Road down to the 118, then east through Moorpark, about 35 minutes. The 126 to Saticoy and the 118 is the main-road alternative.',
      'If your truck or Jeep has to work on ranch roads or haul a trailer, tell the used-car desk what you tow and how much, and they can point you to the configurations rated for it.',
    ],
    faq: { q: 'What is the route from Santa Paula?', a: 'About 24 miles: South Mountain Road and Balcom Canyon Road to the 118, then east through Moorpark, roughly 35 minutes. The 126 and the 118 via Saticoy is the main-road option.' },
  },
  {
    slug: 'fillmore', town: 'Fillmore', county: 'Ventura', miles: 18.5, minutes: 30,
    route: 'the 23 south through Grimes Canyon to Moorpark, then the 118 east',
    nearby: ['Piru', 'Bardsdale', 'Santa Clara River Valley', 'Moorpark'],
    intro: [
      'From Fillmore the 23 runs south through Grimes Canyon to Moorpark, where you pick up the 118 east, about 30 minutes in all. Piru and Bardsdale buyers use the same route.',
      'For a small town, a lot with dozens of used Jeeps, Rams and Dodges in one place saves trips around the county. Check what is in stock online first, then make the drive once.',
    ],
    faq: { q: 'How long does it take from Fillmore?', a: 'About 18.5 miles and 30 minutes without traffic: the 23 south through Grimes Canyon to Moorpark, then the 118 east to 1st Street.' },
  },
  {
    slug: 'santa-clarita', town: 'Santa Clarita', county: 'Los Angeles', miles: 29.6, minutes: 39,
    route: 'south to the 118, then west through Porter Ranch',
    nearby: ['Valencia', 'Saugus', 'Newhall', 'Canyon Country', 'Stevenson Ranch'],
    intro: [
      'Santa Clarita is about 39 minutes away: south out of Newhall toward the Valley, onto the 118 and west past Porter Ranch and Chatsworth into Simi Valley. Stevenson Ranch and Valencia are on the near side.',
      'Santa Clarita has dealers of its own, so the reason to come is choice: this lot specialises in Jeep, Ram, Dodge and Chrysler. Compare trims and prices from home first, then drive over for the one that fits.',
    ],
    faq: { q: 'Why would a Santa Clarita buyer come to Simi Valley?', a: 'For choice on Jeep, Ram, Dodge and Chrysler models, which this lot carries in depth. It is about 29.6 miles and 39 minutes without traffic, mostly on the 118.' },
  },
];
