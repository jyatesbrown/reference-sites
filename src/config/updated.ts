import { PUBLISHED } from './site';

/**
 * Last real content change per path (YYYY-MM-DD), used for sitemap <lastmod>.
 * Add a path here only when its content actually changes. Paths not listed use PUBLISHED.
 * Keys are per site: `${SITE_KEY}:${path}`.
 */
const OFFGRID_2026_12_28 = ['/', '/appliances/', '/about/', '/privacy/', '/guides/', '/gear/'];
export const UPDATED: Record<string, string> = {
  ...Object.fromEntries(OFFGRID_2026_12_28.map((p) => [`offgrid:${p}`, '2026-12-28'])),
  // Shared privacy page gained a line on how product suggestions are chosen.
  // Starlink Mini guide added; the laptop and AC guide now links to it, and the guides index lists it.
  'offgrid:/guides/': '2026-12-30',
  'offgrid:/guides/starlink-mini-power-use-in-a-camper/': '2026-12-30',
  'offgrid:/guides/power-laptop-and-air-conditioner-in-a-camper/': '2026-12-30',
  'keepersref:/privacy/': '2026-12-28',
  'backyard:/privacy/': '2026-12-28',
};

/** Whole sections whose pages changed on one date: `${SITE_KEY}:${path prefix}`. */
const UPDATED_PREFIX: [string, string][] = [
  ['offgrid:/appliances/', '2026-12-28'],
  ['offgrid:/guides/', '2026-12-28'],
];

export const lastUpdated = (siteKey: string, path: string) =>
  UPDATED[`${siteKey}:${path}`] ?? UPDATED_PREFIX.find(([prefix]) => `${siteKey}:${path}`.startsWith(prefix))?.[1] ?? PUBLISHED;
