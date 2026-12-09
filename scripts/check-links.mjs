// Checks every internal link, script, stylesheet and asset reference in the built site resolves to a file in dist/.
import { readdir, readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';

const DIST = join(process.cwd(), process.argv[2] || 'dist') + '/';
const ATTR = /\s(?:href|src)="([^"]+)"/g;

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(path)));
    else if (entry.name.endsWith('.html')) out.push(path);
  }
  return out;
}

async function exists(path) {
  try {
    return (await stat(path)).isFile();
  } catch {
    return false;
  }
}

async function resolves(url) {
  const path = decodeURIComponent(url.split(/[?#]/)[0]);
  if (path.endsWith('/')) return exists(join(DIST, path, 'index.html'));
  return exists(join(DIST, path));
}

const broken = [];
const ids = new Map();
const pages = await walk(DIST);

for (const page of pages) {
  const html = await readFile(page, 'utf8');
  ids.set(page, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}

for (const page of pages) {
  const html = await readFile(page, 'utf8');
  const from = page.slice(DIST.length - 1);
  for (const [, raw] of html.matchAll(ATTR)) {
    if (/^(https?:|mailto:|tel:|data:)/.test(raw)) continue;
    if (raw.startsWith('#')) {
      if (raw.length > 1 && !ids.get(page).has(raw.slice(1))) broken.push(`${from} → ${raw} (missing id)`);
      continue;
    }
    if (!raw.startsWith('/')) {
      broken.push(`${from} → ${raw} (use a root-relative URL)`);
      continue;
    }
    const path = raw.split(/[?#]/)[0];
    if (!path.includes('.') && !path.endsWith('/')) {
      broken.push(`${from} → ${raw} (missing trailing slash)`);
      continue;
    }
    if (!(await resolves(raw))) broken.push(`${from} → ${raw}`);
  }
}

if (broken.length) {
  console.error(`Broken internal links:\n${broken.join('\n')}`);
  process.exit(1);
}
console.log(`Checked ${pages.length} pages: no broken internal links.`);
