import { SITE } from './sites';

export { SITE };
export const BRAND = SITE.brand;
export const DOMAIN = SITE.domain;
export const SITE_URL = `https://${DOMAIN}`;
export const CONTACT_EMAIL = SITE.contactEmail;
/** Cloudflare Web Analytics token. The beacon is omitted while empty. */
export const CF_ANALYTICS_TOKEN = '';
export const INDEXNOW_KEY = SITE.indexNowKey;
export const ASSET = `/sites/${SITE.key}`;
/** First publication of the rebuilt sites, YYYY-MM-DD. */
export const PUBLISHED = '2026-12-09';
export const UPDATED_LABEL = 'December 2026';
export const YEAR = '2026';
export const IS_PRODUCTION = process.env.SITE_ENV === 'production';
export const img = (name: string) => `${ASSET}/img/${name}.webp`;
