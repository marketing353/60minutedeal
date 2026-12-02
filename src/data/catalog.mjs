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

export const HISTORY_WINDOW_DAYS = 30;

export const modelFor = (v) => MODELS.find((m) => m.match(v)) || null;
