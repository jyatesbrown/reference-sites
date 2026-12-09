import { SITE } from '../config/site';

/** Amazon search link for a product type; carries the Associates tag once SITE.amazonTag is set. */
export function amazon(query: string): string {
  const url = new URL('https://www.amazon.com/s');
  url.searchParams.set('k', query);
  if (SITE.amazonTag) url.searchParams.set('tag', SITE.amazonTag);
  return url.href;
}

export const AFFILIATE_ON = Boolean(SITE.amazonTag);
export const GEAR_REL = AFFILIATE_ON ? 'sponsored nofollow noopener' : 'nofollow noopener';
