// Submits every URL in the live sitemap to IndexNow. Run after each production deploy:
//   SITE_KEY=keepersref npm run indexnow            submit
//   SITE_KEY=offgrid npm run indexnow -- --dry   list the URLs without submitting
import { readFile } from 'node:fs/promises';

const config = await readFile(new URL('../src/config/sites.ts', import.meta.url), 'utf8');
const siteKey = process.env.SITE_KEY || 'keepersref';
const block = config.split(/\nconst /).find((part) => part.startsWith(`${siteKey}: SiteDef`)) ?? '';
const read = (name) => block.match(new RegExp(`\\n  ${name}: '([^']*)'`))?.[1] ?? '';
const DOMAIN = read('domain');
const KEY = read('indexNowKey');
const dry = process.argv.includes('--dry');

if (!DOMAIN || !KEY) {
  console.error('Set DOMAIN and INDEXNOW_KEY in src/config/site.ts first.');
  process.exit(1);
}

const origin = `https://${DOMAIN}`;
const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());

async function fetchText(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} returned HTTP ${res.status}`);
  return res.text();
}

const sitemaps = locs(await fetchText(`${origin}/sitemap-index.xml`));
const urls = (await Promise.all(sitemaps.map(async (sitemap) => locs(await fetchText(sitemap))))).flat();

const keyFile = (await fetchText(`${origin}/${KEY}.txt`)).trim();
if (keyFile !== KEY) {
  console.error(`${origin}/${KEY}.txt does not contain the key. Deploy the site first.`);
  process.exit(1);
}

console.log(`${urls.length} URLs from ${origin}:\n${urls.join('\n')}`);
if (dry) process.exit(0);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: DOMAIN, key: KEY, keyLocation: `${origin}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow responded HTTP ${res.status} ${res.statusText}`);
if (res.status >= 300) process.exit(1);
