import { liveModels, liveBudgets } from '../lib/inventory';
import { usd } from '../lib/format';

export const GUIDES = [
  { slug: 'how-to-buy-a-used-car-in-california', title: 'How to buy a used car in California' },
  { slug: 'used-car-checklist', title: 'Used car checklist' },
  { slug: 'used-jeep-wrangler-years-to-avoid', title: 'Used Jeep Wrangler years to avoid' },
  { slug: 'ram-1500-best-years', title: 'Ram 1500 best years' },
  { slug: 'jeep-grand-cherokee-best-years', title: 'Jeep Grand Cherokee best years' },
  { slug: 'how-much-down-payment-for-a-used-car', title: 'How much down payment for a used car' },
  { slug: 'lease-vs-buy-used', title: 'Lease vs buy used' },
];

export const HELP = [
  { href: '/trade-in-value', title: 'Value my trade' },
  { href: '/car-payment-calculator', title: 'Car payment calculator' },
  { href: '/bad-credit-car-loans-simi-valley', title: 'Bad credit car loans' },
  { href: '/certified-pre-owned', title: 'Certified pre-owned' },
  { href: '/areas', title: 'Areas we serve' },
  { href: '/blog', title: 'Blog' },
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
