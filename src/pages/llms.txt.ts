// /llms.txt: a plain-text summary for AI assistants, as moesbarbershop.ca publishes.
// Built from the same owner inputs as the pages, so it never says anything they don't.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE, DEALER, RATING } from '../config/site';
import { AREAS } from '../data/areas';
import { GUIDES } from '../data/nav';
import { liveModels } from '../lib/inventory';
import { to12h } from '../lib/format';

export const prerender = true;

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog')).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  const u = (p: string) => `${SITE.url}${p}`;
  const body = `# ${SITE.brand} (${SITE.domain})

> Used-car site of ${DEALER.name}, ${DEALER.street}, ${DEALER.city}, ${DEALER.region} ${DEALER.postal}.
> Used Jeep, Ram, Dodge and Chrysler vehicles plus trade-ins of other makes, serving
> Simi Valley, Ventura County and the west San Fernando Valley. Shoppers send a
> 60-second brief and the used-car desk replies with real stock numbers and prices.

## Key facts

- Dealer: ${DEALER.name}
- Address: ${DEALER.street}, ${DEALER.city}, ${DEALER.region} ${DEALER.postal}, USA
- Sales phone: ${DEALER.salesPhone}
- Dealer website and full inventory: ${DEALER.searchUsedUrl}
- Map: ${DEALER.mapUrl}
${RATING ? `- Rating: ${RATING.rating} out of 5 from ${RATING.count} ${RATING.source} reviews (as of ${RATING.asOf})\n` : ''}
## Sales hours

${DEALER.salesHours.map((h) => `- ${h.days}: ${to12h(h.opens)} to ${to12h(h.closes)}`).join('\n')}

## Main pages

- Home and 60-second brief: ${u('/')}
- Trade-in value: ${u('/trade-in-value')}
- Car payment calculator: ${u('/car-payment-calculator')}
- Bad credit car loans: ${u('/bad-credit-car-loans-simi-valley')}
- Certified pre-owned: ${u('/certified-pre-owned')}
- Spanish: ${u('/es')}

## Used models in stock now

${liveModels().map((m) => `- Used ${m.label}: ${u(`/used/${m.slug}`)}`).join('\n')}

## Areas served

${AREAS.map((a) => `- ${a.town} (${a.county} County, ${a.miles} mi): ${u(`/areas/${a.slug}`)}`).join('\n')}

## Blog (charts and answers; every figure is sourced on the page)

${posts.map((p) => `- ${p.data.title}: ${u(`/blog/${p.id}`)}`).join('\n')}

## Buying guides

${GUIDES.map((g) => `- ${g.title}: ${u(`/guides/${g.slug}`)}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
