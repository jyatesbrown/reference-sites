// Builds every site into dist-<key>/ and runs the HTML, link and SEO checks on each.
import { execSync } from 'node:child_process';
const KEYS = ['keepersref', 'backyard', 'offgrid'];
const run = (cmd, env = {}) => execSync(cmd, { stdio: 'inherit', env: { ...process.env, ...env } });
for (const key of KEYS) {
  const out = `dist-${key}`;
  console.log(`\n== ${key}`);
  run('npx astro build', { SITE_KEY: key, OUT_DIR: `./${out}` });
  run(`npx html-validate "${out}/**/*.html"`);
  run(`node scripts/check-links.mjs ${out}`);
  run(`node scripts/check-seo.mjs ${out}`);
}
