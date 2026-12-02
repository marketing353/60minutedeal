#!/usr/bin/env node
// Renders the favicon set from public/favicon.svg (navy #0F2A44, amber #F2A900).
// Run once after changing the SVG: npm run favicons. Outputs are committed.
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
// Uses the project's Playwright if installed, else a global one.
let pw;
try { pw = await import('playwright'); } catch {
  pw = createRequire(execSync('npm root -g').toString().trim() + '/')('playwright');
}
const { chromium } = pw;
import { readFile, writeFile } from 'node:fs/promises';

const svg = await readFile('public/favicon.svg', 'utf8');
const browser = await chromium.launch();
const page = await browser.newPage();
async function png(size, { maskable = false } = {}) {
  // Maskable icons need the art inside the safe zone: pad with the brand navy.
  const pad = maskable ? Math.round(size * 0.1) : 0;
  const html = `<html><body style="margin:0;background:${maskable ? '#0F2A44' : 'transparent'}">
    <div style="width:${size}px;height:${size}px;padding:${pad}px;box-sizing:border-box">
    ${svg.replace('<svg ', `<svg width="${size - 2 * pad}" height="${size - 2 * pad}" `)}</div></body></html>`;
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(html);
  return page.screenshot({ omitBackground: !maskable, clip: { x: 0, y: 0, width: size, height: size } });
}
const out = {
  'favicon-16x16.png': await png(16),
  'favicon-32x32.png': await png(32),
  'apple-touch-icon.png': await png(180, { maskable: true }),
  'android-chrome-192x192.png': await png(192),
  'android-chrome-512x512.png': await png(512),
};
for (const [f, b] of Object.entries(out)) await writeFile(`public/${f}`, b);

// favicon.ico with PNG-compressed 16, 32 and 48 px entries.
const entries = [out['favicon-16x16.png'], out['favicon-32x32.png'], await png(48)];
const sizes = [16, 32, 48];
const header = Buffer.alloc(6); header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(entries.length, 4);
let offset = 6 + 16 * entries.length;
const dir = entries.map((b, i) => {
  const d = Buffer.alloc(16);
  d.writeUInt8(sizes[i], 0); d.writeUInt8(sizes[i], 1); d.writeUInt8(0, 2); d.writeUInt8(0, 3);
  d.writeUInt16LE(1, 4); d.writeUInt16LE(32, 6); d.writeUInt32LE(b.length, 8); d.writeUInt32LE(offset, 12);
  offset += b.length; return d;
});
await writeFile('public/favicon.ico', Buffer.concat([header, ...dir, ...entries]));

await writeFile('public/site.webmanifest', JSON.stringify({
  name: 'Used Cars Simi Valley',
  short_name: 'Used Cars SV',
  icons: [
    { src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
    { src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
  ],
  theme_color: '#0F2A44',
  background_color: '#0F2A44',
  display: 'browser',
  start_url: '/',
}, null, 2) + '\n');
await browser.close();
console.log('favicons written to public/');
