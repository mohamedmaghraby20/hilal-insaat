// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_URL } from './src/data/site.ts';

// BASE: '/' locally; '/cam-sitesi/' for GitHub Pages (npm run build:pages, used by the deploy workflow).
const base = process.env.BASE || '/';

export default defineConfig({
  site: SITE_URL,
  base,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: [sitemap()],
  image: { responsiveStyles: true },
});
