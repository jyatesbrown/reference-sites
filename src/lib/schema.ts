import { ASSET, BRAND, PUBLISHED, SITE, SITE_URL } from '../config/site';
import type { Crumb, Faq } from './types';

export type JsonLd = Record<string, unknown>;

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;

export const absolute = (path: string) => new URL(path, SITE_URL).href;
export const plain = (s: string) => s.replace(/\*\*|__|\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/<[^>]+>/g, '');

export function organization(): JsonLd {
  return { '@context': 'https://schema.org', '@type': 'Organization', '@id': ORG_ID, name: BRAND, url: `${SITE_URL}/`, description: SITE.tagline, logo: absolute(`${ASSET}/og.png`) };
}

export function website(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': SITE_ID,
    name: BRAND,
    description: SITE.tagline,
    url: `${SITE_URL}/`,
    publisher: { '@id': ORG_ID },
    inLanguage: 'en-US',
  };
}

export function breadcrumbs(path: string, name: string, parents: Crumb[] = []): JsonLd {
  const trail = [{ name: 'Home', path: '/' }, ...parents, ...(path === '/' ? [] : [{ name, path }])];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: absolute(c.path) })),
  };
}

export function article(path: string, headline: string, description: string, modified = PUBLISHED, published = PUBLISHED): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    mainEntityOfPage: absolute(path),
    datePublished: published,
    dateModified: modified,
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
  };
}

export function tool(path: string, name: string, description: string): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name,
    description,
    url: absolute(path),
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any (web browser)',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@id': ORG_ID },
  };
}

export function faqPage(faq: Faq[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })),
  };
}

export function dataset(path: string, name: string, description: string, variables: string[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name,
    description,
    url: absolute(path),
    variableMeasured: variables,
    creator: { '@id': ORG_ID },
    license: 'https://creativecommons.org/licenses/by/4.0/',
    isAccessibleForFree: true,
  };
}

export function itemList(name: string, items: { name: string; path: string }[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: absolute(it.path) })),
  };
}
