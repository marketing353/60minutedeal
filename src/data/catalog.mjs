// The model catalog. Shared by the inventory script (stock history) and the
// pages, so it is plain JS. Order = search demand order from the brief.
//
// A model page is BUILT only when the feed has stock now, or had stock in the
// last 30 days (public/stock-history.json). Pages appear and disappear on the
// daily rebuild without anyone touching the code.

export const MODELS = [
  { slug: 'jeep-grand-cherokee', make: 'Jeep', name: 'Grand Cherokee', label: 'Jeep Grand Cherokee',
    match: (v) => v.make === 'Jeep' && /^grand cherokee/i.test(v.model) },
  { slug: 'jeep-wrangler', make: 'Jeep', name: 'Wrangler', label: 'Jeep Wrangler',
    match: (v) => v.make === 'Jeep' && /^wrangler/i.test(v.model) },
  { slug: 'jeep-wagoneer', make: 'Jeep', name: 'Wagoneer', label: 'Jeep Wagoneer & Grand Wagoneer',
    match: (v) => (v.make === 'Jeep' || v.make === 'Wagoneer') && /wagoneer/i.test(v.model) },
  { slug: 'jeep-compass', make: 'Jeep', name: 'Compass', label: 'Jeep Compass',
    match: (v) => v.make === 'Jeep' && /^compass/i.test(v.model) },
  { slug: 'ram-1500', make: 'Ram', name: '1500', label: 'Ram 1500',
    match: (v) => (v.make === 'Ram' || v.make === 'Dodge') && /^(ram )?1500/i.test(v.model) },
  { slug: 'chrysler-pacifica', make: 'Chrysler', name: 'Pacifica', label: 'Chrysler Pacifica',
    match: (v) => v.make === 'Chrysler' && /^pacifica/i.test(v.model) },
  { slug: 'dodge-durango', make: 'Dodge', name: 'Durango', label: 'Dodge Durango',
    match: (v) => v.make === 'Dodge' && /^durango/i.test(v.model) },
  { slug: 'dodge-charger', make: 'Dodge', name: 'Charger', label: 'Dodge Charger',
    match: (v) => v.make === 'Dodge' && /^charger/i.test(v.model) },
  { slug: 'dodge-challenger', make: 'Dodge', name: 'Challenger', label: 'Dodge Challenger',
    match: (v) => v.make === 'Dodge' && /^challenger/i.test(v.model) },
  { slug: 'jeep-gladiator', make: 'Jeep', name: 'Gladiator', label: 'Jeep Gladiator',
    match: (v) => v.make === 'Jeep' && /^gladiator/i.test(v.model) },
  { slug: 'ram-2500', make: 'Ram', name: '2500', label: 'Ram 2500',
    match: (v) => (v.make === 'Ram' || v.make === 'Dodge') && /^(ram )?2500/i.test(v.model) },
  { slug: 'jeep-cherokee', make: 'Jeep', name: 'Cherokee', label: 'Jeep Cherokee',
    match: (v) => v.make === 'Jeep' && /^cherokee/i.test(v.model) },
];

// Budget bands. A band is built only if the feed has stock at or under it.
export const BUDGETS = [15000, 20000, 25000, 30000];

// A model or budget page with no stock is kept (noindex, with a notify-me form)
// for this many days after the last car sold, then 301s to its make hub.
export const HISTORY_WINDOW_DAYS = 60;

export const modelFor = (v) => MODELS.find((m) => m.match(v)) || null;

// ---------------------------------------------------------------------------
// Vehicle detail pages: /cars/{year}-{make}-{model}-{trim}-{last 8 of VIN}
export const slugify = (s) => String(s || '').normalize('NFKD').replace(/[̀-ͯ]/g, '')
  .toLowerCase().replace(/[®™]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

export function vehicleSlug(v) {
  const model = String(v.model || '').replace(new RegExp(`^${v.make}\\s+`, 'i'), ''); // "Mazda CX-5" -> "CX-5"
  return slugify([v.year, v.make, model, v.trim, String(v.vin || '').slice(-8)].filter(Boolean).join(' '));
}

// A sold car's page stays up this long (saying Sold, no offer), then 301s.
export const SOLD_PAGE_DAYS = 30;
// Model/make pages with no stock this long 301 to their make hub (brief §4).
export const EMPTY_PAGE_DAYS = 60;
// Indexing floors (brief §4): below these a page stays live but is noindex.
export const INDEX_FLOOR = { model: 3, make: 3, budget: 5, body: 3, year: 3 };

// Make hubs: /used/{slug}. "other" collects every non-CDJR make.
export const CDJR = ['Jeep', 'Ram', 'Dodge', 'Chrysler'];
export const MAKES = [
  { slug: 'jeep', label: 'Jeep', match: (v) => v.make === 'Jeep' || (v.make === 'Wagoneer') },
  { slug: 'ram', label: 'Ram', match: (v) => v.make === 'Ram' },
  { slug: 'dodge', label: 'Dodge', match: (v) => v.make === 'Dodge' },
  { slug: 'chrysler', label: 'Chrysler', match: (v) => v.make === 'Chrysler' },
  { slug: 'other', label: 'Other makes', match: (v) => !CDJR.includes(v.make) && v.make !== 'Wagoneer' },
];
export const makeFor = (v) => MAKES.find((m) => m.match(v));

// Japanese makes, matched case-insensitively against the feed's make field.
export const JAPANESE = ['toyota', 'lexus', 'scion', 'honda', 'acura', 'nissan', 'infiniti', 'mazda', 'subaru', 'mitsubishi', 'suzuki'];

// Body-type hubs. Matching uses the dealer feed's body / fuel fields.
export const BODIES = [
  { slug: 'used-trucks', label: 'Used Trucks', short: 'trucks', match: (v) => /truck|pickup/i.test(v.body) },
  { slug: 'used-suvs', label: 'Used SUVs', short: 'SUVs', match: (v) => /suv|sport utility/i.test(v.body + ' ' + v.bodyStyle) },
  { slug: 'used-minivans', label: 'Used Minivans', short: 'minivans', match: (v) => /^van$|minivan|passenger van/i.test(v.body + ' ' + v.bodyStyle) },
  { slug: 'used-hybrids-phevs', label: 'Used Hybrids, Plug-in Hybrids & EVs', short: 'hybrids, plug-ins and EVs', match: (v) => /hybrid|electric/i.test(v.fuel) },
  // Not a body type but a make group; it reuses the body hub (stock list + copy).
  { slug: 'used-japanese-cars', label: 'Used Japanese Cars', short: 'Japanese cars', match: (v) => JAPANESE.includes(String(v.make || '').toLowerCase()) },
];
