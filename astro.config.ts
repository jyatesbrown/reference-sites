import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { fileURLToPath } from 'node:url';
import { SITE_URL } from './src/config/site';
import { SITE } from './src/config/sites';
import guards from './src/integrations/guards';
import { lastUpdated } from './src/config/updated';

const EXCLUDED = ['/404/'];

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'always',
  outDir: process.env.OUT_DIR || './dist',
  build: { format: 'directory', inlineStylesheets: 'never' },
  vite: {
    resolve: {
      alias: { '@site': fileURLToPath(new URL(`./src/sites/${SITE.key}`, import.meta.url)) },
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !EXCLUDED.some((path) => page.endsWith(path)),
      serialize: (item) => ({ ...item, lastmod: lastUpdated(SITE.key, new URL(item.url).pathname) }),
    }),
    guards(),
  ],
});
