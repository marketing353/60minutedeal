// Prints the launch page table (URL | title | H1 | target query | stock shown | words)
// from the built site and .cache/check-report.json. Run after `npm run build`.
import { readFileSync, existsSync } from 'node:fs';
import { parse } from 'node-html-parser';

const rep = JSON.parse(readFileSync('.cache/check-report.json', 'utf8'));
const QUERY = {
  '/': 'used cars simi valley',
  '/es': 'autos usados simi valley',
  '/trade-in-value': 'trade in value simi valley',
  '/car-payment-calculator': 'car payment calculator',
  '/bad-credit-car-loans-simi-valley': 'bad credit car loans simi valley',
  '/certified-pre-owned': 'certified pre-owned jeep ram simi valley',
  '/serving-ventura-county': 'used cars ventura county',
  '/guides': 'used car buying guides',
};
const rows = [];
for (const [p, words] of Object.entries(rep.words)) {
  const file = `.vercel/output/static${p === '/' ? '' : p}/index.html`;
  if (!existsSync(file)) continue;
  const d = parse(readFileSync(file, 'utf8'));
  const title = d.querySelector('title')?.text.trim() ?? '';
  const h1 = (d.querySelector('h1')?.text ?? '').trim().replace(/\s+/g, ' ');
  const cards = d.querySelectorAll('[data-inventory] [data-price]').length;
  let q = QUERY[p];
  if (!q && p.startsWith('/used/')) q = `used ${h1.replace(/^Used (.*?) for Sale.*$/, '$1').toLowerCase()} simi valley`;
  if (!q && p.startsWith('/used-cars-under-')) q = `used cars under ${Number(p.split('-').pop()).toLocaleString('en-US')} simi valley`;
  if (!q && p.startsWith('/guides/')) q = p.slice(8).replace(/-/g, ' ');
  if (!q) q = 'n/a (trust/legal)';
  const shows = p.startsWith('/used') || ['/', '/es', '/certified-pre-owned'].includes(p);
  const esc = (s) => s.replace(/\|/g, "\\|");
  rows.push(`| ${p} | ${esc(title)} | ${esc(h1)} | ${q} | ${shows ? cards : '–'} | ${words} |`);
}
console.log('| URL | Title | H1 | Target query | Stock shown | Words |\n|---|---|---|---|---|---|\n' + rows.join('\n'));
