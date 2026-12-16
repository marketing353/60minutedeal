import { liveModels, liveBudgets, MAKES, BODIES, stockForMake, stockForBody } from '../lib/inventory';
import { TOWNS } from './towns';
import { usd } from '../lib/format';

// Every guide: title (nav and "Keep reading"), blurb (guides index and "Keep reading"),
// the date it went live (Article datePublished; from git history) and the guides
// it links to under "Keep reading", closest topic first.
export interface GuideMeta { slug: string; title: string; blurb: string; published: string; related: string[] }
export const GUIDES: GuideMeta[] = [
  { slug: 'how-to-buy-a-used-car-in-california', title: 'How to buy a used car in California', published: '2026-12-02',
    blurb: 'Smog rules, DMV deadlines, fees and the new 3-day cancellation right, in order.',
    related: ['car-sales-tax-ventura-county', 'california-cars-act-used-car-buyers', 'used-car-checklist'] },
  { slug: 'california-cars-act-used-car-buyers', title: 'The CARS Act for used-car buyers', published: '2026-12-08',
    blurb: 'Total price in every ad, optional add-ons, and the 3-day right to cancel on cars up to $50,000.',
    related: ['how-to-buy-a-used-car-in-california', 'used-car-checklist', 'lease-vs-buy-used'] },
  { slug: 'car-sales-tax-ventura-county', title: 'Car sales tax in Ventura County by city', published: '2026-12-10',
    blurb: 'Simi Valley is 7.25%; Oxnard and Santa Paula 9.25%. Why your address sets the rate, and what a trade-in does.',
    related: ['how-to-buy-a-used-car-in-california', 'how-much-down-payment-for-a-used-car', 'california-cars-act-used-car-buyers'] },
  { slug: 'how-many-miles-is-too-many-for-a-used-car', title: 'How many miles is too many for a used car', published: '2026-12-10',
    blurb: 'A mileage-by-age chart, what counts as high, and how to check the odometer is real.',
    related: ['used-car-checklist', 'ram-1500-best-years', 'used-jeep-wrangler-years-to-avoid'] },
  { slug: 'japanese-car-brands', title: 'Japanese car brands and who owns them', published: '2026-12-16',
    blurb: 'Lexus is Toyota, Acura is Honda, Infiniti is Nissan; Toyota owns 21% of Subaru. Plants and 2025 sales.',
    related: ['where-are-toyotas-made', 'where-are-hondas-made', 'how-long-do-toyotas-last'] },
  { slug: 'how-long-do-toyotas-last', title: 'How long do Toyotas last', published: '2026-12-16',
    blurb: 'Chance of reaching 250,000 miles by model: Sequoia 42%, Tacoma 25%, Camry 8.8%, against a 5.4% average.',
    related: ['how-long-do-hondas-last', 'where-are-toyotas-made', 'how-many-miles-is-too-many-for-a-used-car'] },
  { slug: 'how-long-do-hondas-last', title: 'How long do Hondas last', published: '2026-12-16',
    blurb: 'Accord Hybrid 18.5%, Civic 15%, CR-V 12.7% chance of 250,000 miles, plus the head gasket question.',
    related: ['how-long-do-toyotas-last', 'where-are-hondas-made', 'how-many-miles-is-too-many-for-a-used-car'] },
  { slug: 'where-are-toyotas-made', title: 'Where are Toyotas made', published: '2026-12-16',
    blurb: 'Plant by model: Camry in Kentucky, Tundra in Texas, Corolla in Mississippi, Tacoma in Mexico.',
    related: ['where-are-hondas-made', 'japanese-car-brands', 'how-long-do-toyotas-last'] },
  { slug: 'where-are-hondas-made', title: 'Where are Hondas made', published: '2026-12-16',
    blurb: 'Accord in Ohio, Pilot and Odyssey in Alabama, CR-V in three plants; 62% of US sales built in America.',
    related: ['where-are-toyotas-made', 'japanese-car-brands', 'how-long-do-hondas-last'] },
  { slug: 'toyota-towing-capacity', title: 'Toyota towing capacity by model', published: '2026-12-16',
    blurb: 'Tundra up to 12,000 lb, Sequoia 9,520, Tacoma 6,800 or 6,500, 4Runner 5,000–6,000, RAV4 1,500–3,500.',
    related: ['honda-towing-capacity', 'ram-1500-towing-capacity-by-year', 'how-long-do-toyotas-last'] },
  { slug: 'honda-towing-capacity', title: 'Honda towing capacity by model', published: '2026-12-16',
    blurb: 'Pilot, Passport and Ridgeline 5,000 lb with AWD, Odyssey 3,500, CR-V 1,500; Civic and HR-V not rated.',
    related: ['toyota-towing-capacity', 'jeep-grand-cherokee-towing-capacity', 'how-long-do-hondas-last'] },
  { slug: 'used-car-checklist', title: 'Used car checklist', published: '2026-12-02',
    blurb: 'A printable walk-around, test-drive and paperwork checklist.',
    related: ['how-many-miles-is-too-many-for-a-used-car', 'how-to-buy-a-used-car-in-california', 'california-cars-act-used-car-buyers'] },
  { slug: 'used-jeep-wrangler-years-to-avoid', title: 'Used Jeep Wrangler years to avoid', published: '2026-12-02',
    blurb: 'JK vs JL, the recalls that matter, and what to inspect.',
    related: ['jeep-grand-cherokee-best-years', 'used-car-checklist', 'ram-1500-best-years'] },
  { slug: 'ram-1500-best-years', title: 'Ram 1500 best years', published: '2026-12-02',
    blurb: 'Which generation and engine to target, and the recalls to check.',
    related: ['ram-1500-towing-capacity-by-year', 'how-many-miles-is-too-many-for-a-used-car', 'used-car-checklist'] },
  { slug: 'ram-1500-towing-capacity-by-year', title: 'Ram 1500 towing capacity by year', published: '2026-12-10',
    blurb: 'Every year from Ram\'s own charts: up to 12,750 lb on 2019–2024 HEMI trucks, and why yours may be lower.',
    related: ['ram-1500-best-years', 'how-many-miles-is-too-many-for-a-used-car', 'used-car-checklist'] },
  { slug: 'jeep-gladiator-towing-capacity', title: 'Jeep Gladiator towing capacity', published: '2026-12-10',
    blurb: 'Up to 7,700 lb, but only on a Sport or Sport S with the 4.10 axle. Every year and trim from Jeep\'s sheets.',
    related: ['ram-1500-towing-capacity-by-year', 'jeep-wrangler-towing-capacity', 'how-many-miles-is-too-many-for-a-used-car'] },
  { slug: 'dodge-durango-towing-capacity', title: 'Dodge Durango towing capacity', published: '2026-12-10',
    blurb: '6,200 lb V6, 7,200–7,400 lb HEMI, 8,700 lb with Tow N Go or an SRT, by year from Dodge\'s sheets.',
    related: ['jeep-grand-cherokee-towing-capacity', 'ram-1500-towing-capacity-by-year', 'used-car-checklist'] },
  { slug: 'jeep-wrangler-towing-capacity', title: 'Jeep Wrangler towing capacity', published: '2026-12-10',
    blurb: '2,000 lb 2-door, 3,500 lb 4-door, 5,000 lb for a 2024+ Rubicon automatic with the 4.10 axle.',
    related: ['jeep-gladiator-towing-capacity', 'used-jeep-wrangler-years-to-avoid', 'used-car-checklist'] },
  { slug: 'jeep-grand-cherokee-towing-capacity', title: 'Jeep Grand Cherokee towing capacity', published: '2026-12-10',
    blurb: '6,200 lb V6, 6,000 lb 4xe, 7,200 lb HEMI 4x4, SRT and Trackhawk, by year and body.',
    related: ['dodge-durango-towing-capacity', 'jeep-grand-cherokee-best-years', 'used-car-checklist'] },
  { slug: 'jeep-grand-cherokee-best-years', title: 'Jeep Grand Cherokee best years', published: '2026-12-02',
    blurb: 'WK2 vs WL, the 4xe, and the shifter recall.',
    related: ['used-jeep-wrangler-years-to-avoid', 'used-car-checklist', 'ram-1500-best-years'] },
  { slug: 'how-much-down-payment-for-a-used-car', title: 'How much down payment for a used car', published: '2026-12-02',
    blurb: 'What 0%, 10% and 20% down do to the payment and the interest.',
    related: ['car-sales-tax-ventura-county', 'lease-vs-buy-used', 'how-to-buy-a-used-car-in-california'] },
  { slug: 'lease-vs-buy-used', title: 'Lease vs buy used', published: '2026-12-02',
    blurb: 'When a lease beats a used car, and when it doesn\'t, with the numbers.',
    related: ['how-much-down-payment-for-a-used-car', 'how-to-buy-a-used-car-in-california', 'used-car-checklist'] },
];
export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);

export const HELP = [
  { href: '/trade-in-value', title: 'Value my trade' },
  { href: '/car-payment-calculator', title: 'Car payment calculator' },
  { href: '/bad-credit-car-loans-simi-valley', title: 'Bad credit car loans' },
  { href: '/certified-pre-owned', title: 'Certified pre-owned' },
  { href: '/serving-ventura-county', title: 'Serving Ventura County' },
];

export const townLinks = () => TOWNS.map((t) => ({ href: `/near/${t.slug}`, title: `Near ${t.name}` }));
export const typeLinks = () => [
  ...MAKES.filter((m) => stockForMake(m.slug).length).map((m) => ({ href: `/used/${m.slug}`, title: m.slug === 'other' ? 'Other makes' : `Used ${m.label}` })),
  ...BODIES.filter((b) => stockForBody(b.slug).length).map((b) => ({ href: `/${b.slug}`, title: b.label })),
];

export const TRUST = [
  { href: '/about', title: 'About' },
  { href: '/reviews', title: 'Reviews' },
  { href: '/contact', title: 'Contact' },
  { href: '/privacy', title: 'Privacy' },
  { href: '/terms', title: 'Terms' },
  { href: '/accessibility', title: 'Accessibility' },
];

export const modelLinks = () => liveModels().map((m) => ({ href: `/used/${m.slug}`, title: `Used ${m.label}` }));
export const budgetLinks = () => liveBudgets().map((b) => ({ href: `/used-cars-under-${b}`, title: `Used cars under ${usd(b)}` }));
