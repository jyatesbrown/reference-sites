import type { APIRoute } from 'astro';
import { BRAND, SITE, SITE_URL } from '../config/site';
import { ROUTES } from '@site/routes';
import type { Route, RouteKind } from '../lib/types';

const HEAD: Record<RouteKind, string> = { tool: 'Calculators', record: 'Reference pages', post: 'Guides', hub: 'Indexes', page: 'About' };
const groups = (['tool', 'record', 'post', 'hub', 'page'] as RouteKind[]).map((kind) => {
  const items = (ROUTES as Route[]).filter((r) => r.kind === kind);
  return items.length ? [`## ${HEAD[kind]}`, ...items.map((r) => `- [${r.h1}](${SITE_URL}/${r.slug}/): ${r.blurb}`), ''] : [];
});

export const GET: APIRoute = () =>
  new Response([`# ${BRAND}`, '', `> ${SITE.tagline}. Every figure cites its source on the page.`, '', ...groups.flat()].join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
