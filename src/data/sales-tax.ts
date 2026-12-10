// Sales and use tax rates for vehicle buyers near Simi Valley.
// Source: CDTFA "Tax Rates Effective October 1, 2026" (SalesTaxRates10-1-26.xlsx),
// read 2026-12-10. CDTFA's table for January 1, 2027 has the same rate for every
// place below. Rates can change on the first day of any calendar quarter: re-check
// the CDTFA table before changing RATES_AS_OF.
export const RATES_AS_OF = '2026-10-01';
export const RATES_CHECKED = '2026-12-10';
export const RATES_SOURCE = 'https://www.cdtfa.ca.gov/taxes-and-fees/sales-use-tax-rates.htm';
export const RATES_TABLE = 'https://www.cdtfa.ca.gov/taxes-and-fees/SalesTaxRates10-1-26.xlsx';

export interface TaxPlace { place: string; county: 'Ventura' | 'Los Angeles'; rate: number; note?: string }

export const VENTURA: TaxPlace[] = [
  { place: 'Simi Valley', county: 'Ventura', rate: 7.25 },
  { place: 'Thousand Oaks (incl. Newbury Park)', county: 'Ventura', rate: 7.25 },
  { place: 'Moorpark', county: 'Ventura', rate: 7.25 },
  { place: 'Camarillo', county: 'Ventura', rate: 7.25 },
  { place: 'Fillmore', county: 'Ventura', rate: 7.25 },
  { place: 'Ojai', county: 'Ventura', rate: 7.25 },
  { place: 'Unincorporated Ventura County (e.g. Oak Park, Somis)', county: 'Ventura', rate: 7.25 },
  { place: 'Ventura (San Buenaventura)', county: 'Ventura', rate: 7.75 },
  { place: 'Port Hueneme', county: 'Ventura', rate: 8.75 },
  { place: 'Oxnard', county: 'Ventura', rate: 9.25 },
  { place: 'Santa Paula', county: 'Ventura', rate: 9.25, note: 'rose from 8.25% on April 1, 2025' },
];

// Los Angeles County places our buyers come from (see /near/porter-ranch).
export const LA_NEARBY: TaxPlace[] = [
  { place: 'Los Angeles city (Porter Ranch, Chatsworth, Northridge)', county: 'Los Angeles', rate: 10.25 },
  { place: 'Unincorporated Los Angeles County', county: 'Los Angeles', rate: 10.25 },
  { place: 'Santa Clarita', county: 'Los Angeles', rate: 10.25 },
  { place: 'Agoura Hills', county: 'Los Angeles', rate: 10.25 },
  { place: 'Westlake Village', county: 'Los Angeles', rate: 10.25 },
  { place: 'Calabasas', county: 'Los Angeles', rate: 11.25 },
];

export const STATE_MIN = 7.25;
