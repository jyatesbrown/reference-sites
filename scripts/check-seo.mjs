// Post-build search checks. Run after `astro build`:
//   node scripts/check-seo.mjs                       check dist/
//   node scripts/check-seo.mjs dist --compare ../other-dist   also compare same-path pages with another build
// Errors (exit 1): missing title/description/canonical/h1, duplicate titles or descriptions,
// JSON-LD that doesn't parse, sitemap URLs without <lastmod>, indexable pages missing from the sitemap.
// Warnings: near-duplicate pages (doorway risk), long titles/descriptions.
import { readdir, readFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';

const args = process.argv.slice(2);
const dist = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--compare') ?? 'dist';
const compareIdx = args.indexOf('--compare');
const compareDir = compareIdx >= 0 ? args[compareIdx + 1] : '';
const SIMILAR = 0.6; // Jaccard on 5-word shingles of <main> text

const errors = [];
const warnings = [];

async function htmlFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await htmlFiles(path)));
    else if (entry.name.endsWith('.html')) out.push(path);
  }
  return out;
}

const urlPath = (root, file) => {
  const rel = relative(root, file).split(sep).join('/');
  return '/' + rel.replace(/index\.html$/, '').replace(/\.html$/, '/');
};

const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

function mainText(html) {
  const main = html.match(/<main[\s\S]*?<\/main>/i)?.[0] ?? html;
  return decode(
    main
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' '),
  )
    .toLowerCase()
    .replace(/[^a-z0-9$.' ]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

function shingles(words, n = 5) {
  const set = new Set();
  for (let i = 0; i + n <= words.length; i++) set.add(words.slice(i, i + n).join(' '));
  return set;
}

function jaccard(a, b) {
  if (!a.size || !b.size) return 0;
  let inter = 0;
  for (const s of a) if (b.has(s)) inter++;
  return inter / (a.size + b.size - inter);
}

async function load(root) {
  const pages = [];
  for (const file of await htmlFiles(root)) {
    const html = await readFile(file, 'utf8');
    const path = urlPath(root, file);
    const noindex = /<meta name="robots" content="[^"]*noindex/i.test(html);
    pages.push({
      path,
      html,
      noindex,
      title: decode(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? ''),
      description: decode(html.match(/<meta name="description" content="([^"]*)"/i)?.[1] ?? ''),
      canonical: html.match(/<link rel="canonical" href="([^"]*)"/i)?.[1] ?? '',
      h1s: (html.match(/<h1[\s>]/gi) ?? []).length,
      jsonld: [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)].map((m) => m[1]),
      shingles: shingles(mainText(html)),
    });
  }
  return pages;
}

const pages = await load(dist);
const indexable = pages.filter((p) => !p.noindex);

// The site's origin comes from the sitemap index, which robots.txt and IndexNow both start from.
let origin = '';
let sitemapFiles = [];
try {
  const index = await readFile(join(dist, 'sitemap-index.xml'), 'utf8');
  const locs = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1].trim()));
  if (!locs.length) errors.push('sitemap-index.xml lists no sitemaps');
  origin = locs[0]?.origin ?? '';
  for (const loc of locs) {
    if (loc.origin !== origin) errors.push(`sitemap-index.xml: ${loc.href} is on another host`);
    sitemapFiles.push(loc.pathname.replace(/^\//, ''));
  }
} catch {
  errors.push('no sitemap-index.xml in the build');
}

for (const p of pages) {
  if (!p.title) errors.push(`${p.path}: no <title>`);
  else if (p.title.length > 65) warnings.push(`${p.path}: title is ${p.title.length} characters (Google shows about 60)`);
  for (const [i, block] of p.jsonld.entries()) {
    try {
      JSON.parse(block);
    } catch {
      errors.push(`${p.path}: JSON-LD block ${i + 1} does not parse`);
    }
  }
  if (p.noindex) continue;
  if (!p.description) errors.push(`${p.path}: no meta description`);
  else if (p.description.length > 170) warnings.push(`${p.path}: description is ${p.description.length} characters`);
  if (!p.canonical) errors.push(`${p.path}: no canonical link`);
  else if (origin && p.canonical !== origin + p.path) errors.push(`${p.path}: canonical points to ${p.canonical}`);
  if (p.h1s !== 1) errors.push(`${p.path}: ${p.h1s} <h1> elements (want 1)`);
}

for (const field of ['title', 'description']) {
  const seen = new Map();
  for (const p of indexable) {
    if (!p[field]) continue;
    if (seen.has(p[field])) errors.push(`duplicate ${field} on ${seen.get(p[field])} and ${p.path}`);
    else seen.set(p[field], p.path);
  }
}

// Sitemap: only files the index lists count; every URL is on this site and has lastmod;
// every indexable page is listed.
const listed = new Set();
for (const f of sitemapFiles) {
  let xml = '';
  try {
    xml = await readFile(join(dist, f), 'utf8');
  } catch {
    errors.push(`sitemap-index.xml lists ${f}, which is not in the build`);
    continue;
  }
  for (const m of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = m[1].match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim() ?? '';
    const url = new URL(loc);
    if (url.origin !== origin) errors.push(`sitemap: ${loc} is not on ${origin}`);
    else listed.add(url.pathname);
    if (!/<lastmod>/.test(m[1])) errors.push(`sitemap: ${loc} has no <lastmod>`);
  }
}
if (origin) {
  for (const p of indexable) {
    if (p.path === '/404/' || p.path.startsWith('/request/thanks')) continue;
    if (!listed.has(p.path)) errors.push(`sitemap: ${p.path} is indexable but not listed`);
  }
}

// Near-duplicates within this build.
const similar = [];
for (let i = 0; i < indexable.length; i++) {
  for (let j = i + 1; j < indexable.length; j++) {
    const score = jaccard(indexable[i].shingles, indexable[j].shingles);
    if (score >= SIMILAR) similar.push(`${indexable[i].path} ~ ${indexable[j].path}: ${(score * 100).toFixed(0)}% shared text`);
  }
}
if (similar.length) warnings.push(`near-duplicate pages in ${dist} (doorway risk):\n    ${similar.join('\n    ')}`);

// Same-path pages across two builds (sister sites).
if (compareDir) {
  const other = new Map((await load(compareDir)).map((p) => [p.path, p]));
  const rows = [];
  for (const p of indexable) {
    const q = other.get(p.path);
    if (!q || q.noindex) continue;
    rows.push([p.path, jaccard(p.shingles, q.shingles)]);
  }
  rows.sort((a, b) => b[1] - a[1]);
  console.log(`\nShared text with ${compareDir}, same path (5-word shingles):`);
  for (const [path, score] of rows) console.log(`  ${(score * 100).toFixed(0).padStart(3)}%  ${path}`);
}

for (const w of warnings) console.warn(`warn: ${w}`);
for (const e of errors) console.error(`error: ${e}`);
console.log(`\n${pages.length} pages checked in ${dist}: ${errors.length} errors, ${warnings.length} warnings.`);
process.exit(errors.length ? 1 : 0);
