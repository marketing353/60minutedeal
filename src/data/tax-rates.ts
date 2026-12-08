// Sales and use tax rates for the towns on the area pages. Filled from CDTFA's
// published rate list only; a town without a verified rate is left out and its
// page simply skips the tax question.
export interface TaxRate { slug: string; label: string; rate: string; asOf: string }

// Source: CDTFA California City & County Sales & Use Tax Rates, https://cdtfa.ca.gov/taxes-and-fees/rates.aspx
// ("Last Updated 10/1/2026"), read 2026-12-08. Re-check each quarter.
export const TAX_RATES: TaxRate[] = [
  { slug: 'simi-valley', label: 'Simi Valley', rate: '7.25', asOf: 'October 1, 2026' },
  { slug: 'moorpark', label: 'Moorpark', rate: '7.25', asOf: 'October 1, 2026' },
  { slug: 'thousand-oaks', label: 'Thousand Oaks', rate: '7.25', asOf: 'October 1, 2026' },
  { slug: 'newbury-park', label: 'the City of Thousand Oaks (which includes Newbury Park)', rate: '7.25', asOf: 'October 1, 2026' },
  { slug: 'westlake-village', label: 'the City of Westlake Village', rate: '10.25', asOf: 'October 1, 2026' },
  { slug: 'agoura-hills', label: 'Agoura Hills', rate: '10.25', asOf: 'October 1, 2026' },
  { slug: 'calabasas', label: 'Calabasas', rate: '11.25', asOf: 'October 1, 2026' },
  { slug: 'chatsworth', label: 'the City of Los Angeles (which includes Chatsworth)', rate: '10.25', asOf: 'October 1, 2026' },
  { slug: 'porter-ranch', label: 'the City of Los Angeles (which includes Porter Ranch)', rate: '10.25', asOf: 'October 1, 2026' },
  { slug: 'northridge', label: 'the City of Los Angeles (which includes Northridge)', rate: '10.25', asOf: 'October 1, 2026' },
  { slug: 'canoga-park', label: 'the City of Los Angeles (which includes Canoga Park)', rate: '10.25', asOf: 'October 1, 2026' },
  { slug: 'camarillo', label: 'Camarillo', rate: '7.25', asOf: 'October 1, 2026' },
  { slug: 'oxnard', label: 'Oxnard', rate: '9.25', asOf: 'October 1, 2026' },
  { slug: 'port-hueneme', label: 'Port Hueneme', rate: '8.75', asOf: 'October 1, 2026' },
  { slug: 'ventura', label: 'the City of Ventura', rate: '7.75', asOf: 'October 1, 2026' },
  { slug: 'santa-paula', label: 'Santa Paula', rate: '9.25', asOf: 'October 1, 2026' },
  { slug: 'fillmore', label: 'Fillmore', rate: '7.25', asOf: 'October 1, 2026' },
  { slug: 'santa-clarita', label: 'Santa Clarita', rate: '10.25', asOf: 'October 1, 2026' },
];
