import { DEALER, SITE, OPERATOR } from '../config/site';
import type { Vehicle } from './inventory';
import { title, vdpPath } from './inventory';
import type { OffSaleVehicle } from './inventory';

export const abs = (p: string) => (p === '/' ? SITE.url + '/' : SITE.url + p);

export function dealerSchema() {
  if (!DEALER.authorized) {
    return { '@context': 'https://schema.org', '@type': 'Organization', name: OPERATOR.name, url: SITE.url };
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoDealer',
    '@id': `${SITE.url}/#dealer`,
    name: DEALER.name,
    url: SITE.url,
    sameAs: [DEALER.website, ...DEALER.reviewProfiles.filter((p) => p.name !== 'Google').map((p) => p.url)],
    telephone: DEALER.salesPhoneE164,
    image: `${SITE.url}/android-chrome-512x512.png`,
    address: { '@type': 'PostalAddress', streetAddress: DEALER.street, addressLocality: DEALER.city,
      addressRegion: DEALER.region, postalCode: DEALER.postal, addressCountry: 'US' },
    geo: { '@type': 'GeoCoordinates', latitude: DEALER.geo.lat, longitude: DEALER.geo.lng },
    openingHoursSpecification: DEALER.salesHours.map((h) => ({
      '@type': 'OpeningHoursSpecification', dayOfWeek: h.schemaDays, opens: h.opens, closes: h.closes })),
    areaServed: ['Simi Valley', 'Ventura County', 'Thousand Oaks', 'Moorpark'],
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') } })),
  };
}

export function vehicleListSchema(all: Vehicle[], name: string, max = 30) {
  // Compact on purpose: each car's full Car + Offer markup is on its own page.
  const list = all.slice(0, max);
  return {
    '@context': 'https://schema.org', '@type': 'ItemList', name, numberOfItems: list.length,
    itemListElement: list.map((v, i) => ({
      '@type': 'ListItem', position: i + 1, url: abs(vdpPath(v)),
      item: {
        '@type': 'Car', name: title(v), url: abs(vdpPath(v)), vehicleIdentificationNumber: v.vin,
        mileageFromOdometer: { '@type': 'QuantitativeValue', value: v.miles, unitCode: 'SMI' },
        offers: { '@type': 'Offer', price: v.price, priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
      },
    })),
  };
}

export function calculatorSchema(name: string, path: string) {
  return {
    '@context': 'https://schema.org', '@type': 'WebApplication', name, url: abs(path),
    applicationCategory: 'FinanceApplication', operatingSystem: 'Any', isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
  };
}

const fuelSchema = (f: string) => f || undefined;

/** Vehicle page: Car + Offer (in stock), or Car with no Offer once it is off sale. */
export function carSchema(v: Vehicle | OffSaleVehicle, onSale: boolean) {
  const d = v.decoded || {};
  const images = 'images' in v ? v.images.map((im) => SITE.url + im.w960) : [];
  return {
    '@context': 'https://schema.org',
    '@type': 'Car',
    '@id': abs(vdpPath(v)) + '#car',
    name: title(v as Vehicle),
    url: abs(vdpPath(v)),
    vehicleIdentificationNumber: v.vin,
    sku: v.stock,
    brand: { '@type': 'Brand', name: v.make },
    manufacturer: d.Manufacturer ? { '@type': 'Organization', name: d.Manufacturer } : undefined,
    model: v.model,
    vehicleConfiguration: v.trim || undefined,
    vehicleModelDate: String(v.year),
    bodyType: v.bodyStyle || v.body || undefined,
    color: v.extColor || undefined,
    vehicleInteriorColor: v.intColor || undefined,
    driveWheelConfiguration: d.DriveType || v.drivetrain || undefined,
    vehicleTransmission: v.transmission || undefined,
    fuelType: fuelSchema(v.fuel),
    vehicleEngine: v.engine ? { '@type': 'EngineSpecification', name: v.engine } : undefined,
    numberOfDoors: d.Doors ? Number(d.Doors) : undefined,
    itemCondition: 'https://schema.org/UsedCondition',
    mileageFromOdometer: { '@type': 'QuantitativeValue', value: v.miles, unitCode: 'SMI' },
    image: images.length ? images : undefined,
    offers: onSale ? {
      '@type': 'Offer', price: v.price, priceCurrency: 'USD', availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/UsedCondition', url: abs(vdpPath(v)),
      seller: DEALER.authorized ? { '@id': `${SITE.url}/#dealer` } : undefined,
    } : undefined,
  };
}

/** The site as an entity, with the dealer as publisher (home page). */
export function websiteSchema() {
  return {
    '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${SITE.url}/#website`,
    name: SITE.brand, url: SITE.url + '/', inLanguage: ['en-US', 'es-US'],
    publisher: DEALER.authorized ? { '@id': `${SITE.url}/#dealer` } : { '@type': 'Organization', name: OPERATOR.name, url: SITE.url },
  };
}

/** Publisher block that stands on its own (other pages can't resolve the home page's @id). */
const publisher = () => ({
  '@type': DEALER.authorized ? 'AutoDealer' : 'Organization', '@id': DEALER.authorized ? `${SITE.url}/#dealer` : undefined,
  name: DEALER.authorized ? DEALER.name : OPERATOR.name, url: SITE.url,
  logo: { '@type': 'ImageObject', url: `${SITE.url}/android-chrome-512x512.png`, width: 512, height: 512 },
});

/**
 * Guide pages: a complete Article (headline, description, both dates, author,
 * publisher, image, the page it is the main entity of). The author is the named
 * reviewer when the owner has supplied one, otherwise the dealership itself.
 */
export function articleSchema(a: {
  path: string; headline: string; description: string; published: string; modified: string;
  reviewer?: { name: string; role: string } | null; about?: string[];
}) {
  const url = abs(a.path);
  return {
    '@context': 'https://schema.org', '@type': 'Article', '@id': `${url}#article`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url, url, isPartOf: { '@id': `${SITE.url}/#website` } },
    headline: a.headline.slice(0, 110), description: a.description,
    datePublished: a.published, dateModified: a.modified, inLanguage: 'en-US',
    image: [`${SITE.url}/android-chrome-512x512.png`],
    author: a.reviewer ? { '@type': 'Person', name: a.reviewer.name, jobTitle: a.reviewer.role, worksFor: publisher() } : publisher(),
    publisher: publisher(),
    about: a.about?.length ? a.about.map((name) => ({ '@type': 'Thing', name })) : undefined,
  };
}
