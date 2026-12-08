import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';

// One host: https://usedcarssimivalley.com (non-www). www is 301'd to it in
// vercel.json and in the Vercel domain settings.
export default defineConfig({
  site: 'https://usedcarssimivalley.com',
  output: 'static',
  trailingSlash: 'never',
  build: { inlineStylesheets: 'always' },
  adapter: vercel({ webAnalytics: { enabled: false } }),
  compressHTML: true,
  prefetch: false,
  redirects: {
    // URLs from the previous site, so old links and ads keep landing somewhere useful.
    '/ram-jeep-dodge-chrysler': '/',
    '/gracias': '/es/thank-you',
    // Replaced by one page per town under /areas (the moesbarbershop.ca structure).
    '/serving-ventura-county': '/areas',
  },
  vite: { plugins: [tailwindcss()] },
});
