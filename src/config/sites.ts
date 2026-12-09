// One codebase, three reference sites. SITE_KEY (keepersref | backyard | offgrid) picks which one a build produces.
// Each Cloudflare Pages project sets SITE_KEY in its environment variables.
// Page content, homepage, header, footer, theme and data for each site live in src/sites/<key>/ (imported as @site/...).

export type SiteKey = 'keepersref' | 'backyard' | 'offgrid';
export const SITE_KEYS: SiteKey[] = ['keepersref', 'backyard', 'offgrid'];

export interface SiteDef {
  key: SiteKey;
  brand: string;
  domain: string;
  /** One line under the brand and in llms.txt. */
  tagline: string;
  /** Who the site is for, plain words. */
  audience: string;
  themeColor: string;
  indexNowKey: string;
  /**
   * Amazon Associates tracking ID, e.g. "keepersref-20". While empty, gear picks link to plain
   * Amazon searches with no tag and no affiliate disclosure is shown.
   */
  amazonTag: string;
  /** Shop URL for printables (Etsy/TPT). While empty, printable blocks are hidden. */
  shopUrl: string;
  /** Public address for corrections. Shown only once Email Routing delivers it. */
  contactEmail: string;
  /** Turn on only after an ad network approves the site and its script is added to the CSP. */
  adsEnabled: boolean;
  /** Unsplash License photos used on the site: [file in public/sites/<key>/img, photographer, photo URL]. */
  credits: [string, string, string][];
}

const keepersref: SiteDef = {
  key: 'keepersref',
  brand: "Keeper's Reference",
  domain: 'keepersref.com',
  tagline: 'Source-cited husbandry calculators and care sheets for reptile keepers',
  audience: 'reptile keepers',
  themeColor: '#1f2a1c',
  indexNowKey: '50b47d134a708af21e7e43b4356ffb37',
  amazonTag: '',
  shopUrl: '',
  contactEmail: '',
  adsEnabled: false,
  credits: [],
};

const backyard: SiteDef = {
  key: 'backyard',
  brand: 'Backyard Provisioner',
  domain: 'backyardprovisioner.com',
  tagline: 'Extension-sourced calculators and hatch guides for backyard flocks',
  audience: 'backyard poultry keepers',
  themeColor: '#7a2e1d',
  indexNowKey: '500c1676175111e08227b20597b9b0c2',
  amazonTag: '',
  shopUrl: '',
  contactEmail: '',
  adsEnabled: false,
  credits: [],
};

const offgrid: SiteDef = {
  key: 'offgrid',
  brand: 'OffGrid Reference',
  domain: 'offgridreference.com',
  tagline: '12V, 24V and 48V power calculators and appliance data for vans, boats and cabins',
  audience: 'van, boat and cabin builders',
  themeColor: '#14181c',
  indexNowKey: 'ef9bb277bf0a14cc3da2ea71d6b68495',
  amazonTag: '',
  shopUrl: '',
  contactEmail: '',
  adsEnabled: false,
  credits: [],
};

const SITES: Record<SiteKey, SiteDef> = { keepersref, backyard, offgrid };

const key = (process.env.SITE_KEY || 'keepersref') as SiteKey;
if (!SITES[key]) throw new Error(`Unknown SITE_KEY "${key}". Use one of: ${SITE_KEYS.join(', ')}.`);

export const SITE: SiteDef = SITES[key];
