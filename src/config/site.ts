// OWNER INPUTS. Every fact on the site about the dealership comes from here.
// docs/owner-inputs.md records where each value came from and what is still open.
//
// Rule: never invent a value. Unknown = null. Anything rendered through todo()
// prints "TODO: ..." and scripts/check-build.mjs fails the build on it.

export const todo = (what: string) => `TODO: ${what}`;

export const SITE = {
  url: 'https://usedcarssimivalley.com',
  domain: 'usedcarssimivalley.com',
  brand: 'Used Cars Simi Valley',
  // ADF <provider> and UTM source.
  provider: 'usedcarssimivalley.com',
  utmSource: 'usedcarssimivalley',
  themeColor: '#0F2A44',
};

// Authorisation: the dealer (the site owner) confirmed in writing on 2026-12-02
// that they are the dealership and authorised pulling inventory from their own
// website. See docs/owner-inputs.md §0. If this is ever withdrawn, set
// authorized=false: the brand falls back to "where to buy" mentions only,
// AutoDealer schema is replaced by Organization, and leads go to the copy address only.
export const DEALER = {
  authorized: true,
  name: 'Simi Valley Chrysler Dodge Jeep Ram',
  shortName: 'Simi Valley CDJR',
  legalName: null as string | null, // not shown anywhere until supplied
  street: '2350 1st Street',
  city: 'Simi Valley',
  region: 'CA',
  postal: '93065',
  geo: { lat: 34.27795, lng: -118.77803 },
  salesPhone: '805-507-0334',
  salesPhoneE164: '+18055070334',
  // Click-to-text shows only when the dealer confirms an SMS-capable number.
  smsNumber: null as string | null,
  smsNumberE164: null as string | null,
  // DMV dealer licence number: shown only if the dealer wants it shown.
  dmvLicense: null as string | null,
  website: 'https://www.simivalleychryslerdodgejeepram.com',
  searchUsedUrl: 'https://www.simivalleychryslerdodgejeepram.com/searchused.aspx',
  preApprovalUrl: 'https://www.simivalleychryslerdodgejeepram.com/apply-for-financing',
  financePageUrl: 'https://www.simivalleychryslerdodgejeepram.com/finance.aspx',
  hoursPageUrl: 'https://www.simivalleychryslerdodgejeepram.com/hours.aspx',
  privacyUrl: 'https://www.simivalleychryslerdodgejeepram.com/privacy-policy',
  contactUrl: 'https://www.simivalleychryslerdodgejeepram.com/contactus.aspx',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Simi+Valley+Chrysler+Dodge+Jeep+Ram+2350+1st+Street+Simi+Valley+CA+93065',
  // Sales hours, from the dealer's hours page (hours.aspx), 2026-12-02.
  salesHours: [
    { days: 'Monday–Saturday', daysEs: 'Lunes a sábado', opens: '09:00', closes: '20:00', schemaDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] },
    { days: 'Sunday', daysEs: 'Domingo', opens: '10:00', closes: '19:00', schemaDays: ['Sunday'] },
  ],
  // Public review profiles listed in the dealer's own structured data.
  reviewProfiles: [
    { name: 'Google', url: 'https://www.google.com/maps/search/?api=1&query=Simi+Valley+Chrysler+Dodge+Jeep+Ram' },
    { name: 'DealerRater', url: 'https://www.dealerrater.com/dealer/Simi-Valley-Chrysler-Jeep-Dodge-Ram-review-12712/' },
    { name: 'Yelp', url: 'https://www.yelp.com/biz/simi-valley-chrysler-dodge-jeep-ram-simi-valley' },
    { name: 'Facebook', url: 'https://www.facebook.com/SimiValleyCDJR/' },
  ],
};

// The site operator, shown in the footer and on /about. The dealer operates the
// site itself (owner, 2026-12-02).
export const OPERATOR = {
  name: DEALER.name,
  statement: `usedcarssimivalley.com is operated by ${DEALER.name}, ${DEALER.street}, ${DEALER.city}, ${DEALER.region} ${DEALER.postal}.`,
  statementEs: `usedcarssimivalley.com es operado por ${DEALER.name}, ${DEALER.street}, ${DEALER.city}, ${DEALER.region} ${DEALER.postal}.`,
  privacyEmail: null as string | null, // falls back to the sales phone + contact form
};

// Real public rating numbers. Only filled from a source the dealer can show,
// with the date it was read. Until then /reviews links to the profiles only.
export const RATING: null | { source: string; url: string; rating: number; count: number; asOf: string } = null;

// Consent wording (owner's draft; final approval from the dealer's compliance
// contact is tracked in docs/owner-inputs.md).
export const CONSENT = {
  en: `By submitting, I agree that ${DEALER.name} may contact me by call, text or email about my request, including with automated technology. Consent isn't a condition of purchase. Msg & data rates may apply. Reply STOP to opt out.`,
  es: `Al enviar, acepto que ${DEALER.name} me contacte por llamada, mensaje de texto o correo electrónico sobre mi solicitud, incluso con tecnología automatizada. El consentimiento no es condición de compra. Pueden aplicarse tarifas de mensajes y datos. Responda STOP para cancelar.`,
};

// Payment examples. Illustrative only; every table states these assumptions.
export const PAYMENT_ASSUMPTIONS = {
  apr: 11.19, // Experian, average used-vehicle APR, Q2 2026
  downPct: 10,
  terms: [36, 48, 60, 72],
  defaultTerm: 72,
};

// CARS Act 3-day right to cancel (used cars priced at $50,000 or less), from the
// DMV's CARS Act page and OLIN 2026-10. Shown on every qualifying vehicle page.
// The exact wording needs the dealer's compliance sign-off: docs/owner-inputs.md §4.
export const RETURN_RIGHT = {
  maxPrice: 50000,
  badge: '3-day right to cancel',
  short: 'California\'s CARS Act gives you three days to cancel the purchase of this used car, for any reason. Conditions apply, including a mileage limit (about 400 miles) and a restocking fee of $200 to $600. Ask for the written cancellation terms before you sign.',
  sourceUrl: 'https://www.dmv.ca.gov/portal/?p=340247',
};

// The person who checks the buying-guide content on model pages and guides
// (brief §5.2). Shown only when filled in; nothing is invented.
export const REVIEWER: null | { name: string; role: string; yearsAtStore: number } = null;
