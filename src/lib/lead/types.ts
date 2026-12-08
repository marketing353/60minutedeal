export type Lang = 'en' | 'es';
export type LeadType = 'brief' | 'trade';

export interface Lead {
  id: string;
  type: LeadType;
  lang: Lang;
  // what they want
  body: string;
  condition: string;
  interest: string;         // free text make/model, or the vehicle title from "Check availability"
  vin: string;
  stock: string;
  vehicleTitle: string;
  vehiclePrice: string;
  // money
  budgetMode: string;       // monthly | total
  budget: string;
  down: string;
  // trade-in
  hasTrade: boolean;
  tradeYear: string;
  tradeMake: string;
  tradeModel: string;
  tradeMiles: string;
  tradeCondition: string;
  // contact
  timing: string;
  name: string;
  phone: string;
  email: string;
  contactPref: string;      // call | text | email
  language: string;         // English | Español
  comments: string;
  consent: boolean;
  consentText: string;
  // attribution (owner copy + analytics only; never in the ADF)
  page: string;
  source: string;           // google | bing | direct | other
  submittedAt: Date;
}
