import { DEALER, SITE, OPERATOR } from '../config/site';
import type { Vehicle } from './inventory';
import { title } from './inventory';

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

export function vehicleListSchema(list: Vehicle[], name: string) {
  return {
    '@context': 'https://schema.org', '@type': 'ItemList', name, numberOfItems: list.length,
    itemListElement: list.map((v, i) => ({
      '@type': 'ListItem', position: i + 1,
      item: {
        '@type': 'Car',
        name: title(v),
        vehicleIdentificationNumber: v.vin,
        sku: v.stock,
        brand: { '@type': 'Brand', name: v.make },
        model: v.model,
        vehicleModelDate: String(v.year),
        itemCondition: 'https://schema.org/UsedCondition',
        mileageFromOdometer: { '@type': 'QuantitativeValue', value: v.miles, unitCode: 'SMI' },
        ...(v.photos[0] ? { image: v.photos[0] } : {}),
        ...(v.extColor ? { color: v.extColor } : {}),
        offers: {
          '@type': 'Offer', price: v.price, priceCurrency: 'USD', availability: 'https://schema.org/InStock',
          url: v.vdpUrl, seller: DEALER.authorized ? { '@id': `${SITE.url}/#dealer` } : undefined,
        },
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
