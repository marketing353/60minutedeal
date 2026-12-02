// Debug helper: print the shared 5-word shingles between two built pages.
import { readFile } from 'node:fs/promises';
import { parse } from 'node-html-parser';
const OUT = '.vercel/output/static';
const f = (u) => `${OUT}${u === '/' ? '/index.html' : u + '/index.html'}`;
function text(html) {
  const main = parse(html).querySelector('main');
  for (const sel of ['[data-shared]', '[data-inventory]', 'nav', 'script', 'style', 'template', 'form']) for (const el of main.querySelectorAll(sel)) el.remove();
  return main.text.replace(/\s+/g, ' ').toLowerCase().replace(/[^a-z0-9$%.' ]/g, ' ').replace(/\s+/g, ' ').trim();
}
const sh = (t) => { const w = t.split(' '); const s = new Set(); for (let i = 0; i + 5 <= w.length; i++) s.add(w.slice(i, i + 5).join(' ')); return s; };
const [a, b] = await Promise.all(process.argv.slice(2).map(async (u) => sh(text(await readFile(f(u), 'utf8')))));
const common = [...a].filter((x) => b.has(x));
console.log(common.length, a.size, b.size);
console.log(common.join('\n'));
