import type { JsonLd } from './schema';

export interface Source {
  label: string;
  url?: string;
  note?: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface GearItem {
  name: string;
  why: string;
  /** Amazon search terms. */
  query: string;
}

export interface Crumb {
  name: string;
  path: string;
}

export type RouteKind = 'tool' | 'record' | 'post' | 'hub' | 'page';

export interface Route {
  /** Path without slashes, e.g. "species/bearded-dragon". */
  slug: string;
  title: string;
  description: string;
  h1: string;
  /** One-line summary for hubs and llms.txt. */
  blurb: string;
  kind: RouteKind;
  /** Breadcrumb trail between Home and this page. */
  parents?: Crumb[];
  crumb: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  component: any;
  props?: Record<string, unknown>;
  schema?: JsonLd[];
  scripts?: string[];
  ogImage?: string;
}
