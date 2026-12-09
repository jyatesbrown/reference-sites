import { PUBLISHED } from './site';

/**
 * Last real content change per path (YYYY-MM-DD), used for sitemap <lastmod>.
 * Add a path here only when its content actually changes. Paths not listed use PUBLISHED.
 * Keys are per site: `${SITE_KEY}:${path}`.
 */
export const UPDATED: Record<string, string> = {};

export const lastUpdated = (siteKey: string, path: string) => UPDATED[`${siteKey}:${path}`] ?? PUBLISHED;
