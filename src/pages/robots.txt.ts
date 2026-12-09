import type { APIRoute } from 'astro';
import { SITE_URL } from '../config/site';

// Search and user-fetch AI bots are named so a future blanket rule can't shut them out by accident.
// Training bots stay allowed under * (playbook default).
const NAMED = ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User'];

export const GET: APIRoute = () =>
  new Response(
    ['User-agent: *', 'Allow: /', '', ...NAMED.flatMap((bot) => [`User-agent: ${bot}`, 'Allow: /', '']), `Sitemap: ${SITE_URL}/sitemap-index.xml`, ''].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
