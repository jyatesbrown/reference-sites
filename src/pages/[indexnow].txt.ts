import type { APIRoute, GetStaticPaths } from 'astro';
import { INDEXNOW_KEY } from '../config/site';

export const getStaticPaths: GetStaticPaths = () => (INDEXNOW_KEY ? [{ params: { indexnow: INDEXNOW_KEY } }] : []);
export const GET: APIRoute = () => new Response(INDEXNOW_KEY, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
