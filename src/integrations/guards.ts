import type { AstroIntegration } from 'astro';
import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, IS_PRODUCTION } from '../config/site';
import { SITE_KEYS } from '../config/sites';

const UNFINISHED = ['[verify]', '{{', 'TODO'];

async function listFiles(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((e) => (e.isDirectory() ? listFiles(join(dir, e.name)) : Promise.resolve([join(dir, e.name)]))),
  );
  return nested.flat();
}

function csp(): string {
  return [
    "default-src 'self'",
    "script-src 'self' https://static.cloudflareinsights.com",
    "style-src 'self'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self' https://cloudflareinsights.com",
    "form-action 'self'",
    "base-uri 'self'",
    "frame-ancestors 'none'",
    "object-src 'none'",
  ].join('; ');
}

const headers = () => `/*
  Content-Security-Policy: ${csp()}
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()

/_astro/*
  Cache-Control: public, max-age=31536000, immutable

/sites/*
  Cache-Control: public, max-age=604800
`;

export default function guards(): AstroIntegration {
  return {
    name: 'site-guards',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        for (const key of SITE_KEYS) if (key !== SITE.key) await rm(join(out, 'sites', key), { recursive: true, force: true });
        await writeFile(join(out, '_headers'), headers());
        // Per-site redirects (old .html URLs, retired pages) live in src/sites/<key>/redirects.txt.
        const redirects = await readFile(new URL(`../sites/${SITE.key}/redirects.txt`, import.meta.url), 'utf8').catch(() => '');
        await writeFile(join(out, '_redirects'), redirects);
        if (!IS_PRODUCTION) return;
        const problems: string[] = [];
        for (const file of await listFiles(out)) {
          if (!/\.(html|xml|txt)$/.test(file)) continue;
          const text = await readFile(file, 'utf8');
          for (const marker of UNFINISHED) if (text.includes(marker)) problems.push(`${file.slice(out.length)}: ${marker}`);
        }
        if (problems.length) {
          logger.error(`Unfinished copy:\n${problems.join('\n')}`);
          throw new Error('Production build: clear unfinished markers first.');
        }
      },
    },
  };
}
