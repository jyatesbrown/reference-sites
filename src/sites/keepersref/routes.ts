import type { Route } from '../../lib/types';
import { article, dataset, faqPage, itemList, tool } from '../../lib/schema';
import { SPECIES, minEnclosure } from './data/species';
import { faqFor } from './data/copy';
import EnclosureCalc from './EnclosureCalc.astro';
import FeedingCalc from './FeedingCalc.astro';
import SubstrateCalc from './SubstrateCalc.astro';
import ElectricCalc from './ElectricCalc.astro';
import SpeciesIndex from './SpeciesIndex.astro';
import SpeciesPage from './SpeciesPage.astro';
import About from './About.astro';
import Post from './Post.astro';
import GuidesHub from './GuidesHub.astro';
import { POSTS } from './data/posts';
import Privacy from '../../components/Privacy.astro';

const JS = (name: string) => [`/sites/keepersref/js/${name}.js`];
const SPECIES_HUB = { name: 'Care sheets', path: '/species/' };

export const HOME = {
  title: "Keeper's Reference: Reptile Care Sheets and Calculators",
  description: `Source-cited care sheets for ${SPECIES.length} reptiles plus enclosure, feeding, substrate and electricity calculators. Every figure traced to zoo, veterinary or peer-reviewed sources.`,
};

const tools: Route[] = [
  { slug: 'reptile-enclosure-calculator', h1: 'Reptile enclosure size calculator', crumb: 'Enclosure size', title: "Reptile Enclosure Size Calculator (18 Species) | Keeper's Reference", description: 'Minimum enclosure length, depth and height for bearded dragons, ball pythons, leopard geckos, tortoises and more, from adult length and zoo husbandry standards.', blurb: 'Minimum enclosure dimensions from adult length and habitat type.', kind: 'tool', component: EnclosureCalc, scripts: JS('enclosure') },
  { slug: 'reptile-feeding-calculator', h1: 'Reptile feeding schedule', crumb: 'Feeding schedule', title: "Reptile Feeding Schedule by Species and Age | Keeper's Reference", description: 'How often to feed your reptile, how much, what prey size and when to use calcium, by species and life stage, with veterinary sources.', blurb: 'Feeding frequency, portion, prey size and supplements by life stage.', kind: 'tool', component: FeedingCalc, scripts: JS('feeding') },
  { slug: 'reptile-substrate-calculator', h1: 'Reptile substrate calculator', crumb: 'Substrate', title: "Reptile Substrate Calculator: Liters and Bags | Keeper's Reference", description: 'How much substrate your enclosure needs in liters, quarts and bags, at the depth your species burrows to. Coir, cypress, topsoil, sand and bioactive mixes.', blurb: 'Substrate volume and bag count from enclosure size and depth.', kind: 'tool', component: SubstrateCalc, scripts: JS('substrate') },
  { slug: 'reptile-electricity-calculator', h1: 'Reptile tank electricity cost calculator', crumb: 'Electricity cost', title: "Reptile Tank Electricity Cost by State (2026 Rates) | Keeper's Reference", description: 'What heat lamps, UVB and heaters add to your power bill each month, at your state’s September 2026 EIA residential rate. With a 50-state cost table.', blurb: 'Monthly and yearly running cost of reptile heat and lighting by state.', kind: 'tool', component: ElectricCalc, scripts: JS('electric') },
];

const species: Route[] = SPECIES.map((sp) => {
  const e = minEnclosure(sp);
  const h1 = `${sp.common} care sheet`;
  const description = `${sp.common} (${sp.latin}) setup: minimum enclosure ${e.L}×${e.D}×${e.H} in, ${sp.temps.split('·')[0].trim()}, humidity ${sp.humidity.split('(')[0].trim()}${sp.fergusonZone ? `, UVB zone ${sp.fergusonZone}` : ''}, feeding by age. Sourced.`;
  return {
    slug: `species/${sp.slug}`,
    h1,
    crumb: sp.common,
    parents: [SPECIES_HUB],
    title: `${sp.common} Care Sheet: Enclosure, Heat, UVB, Feeding | Keeper's Reference`,
    description: description.length > 160 ? description.slice(0, 157).replace(/[ ,]+\S*$/, '') + '…' : description,
    blurb: `Enclosure, temperatures, UVB, substrate and feeding for the ${sp.common.toLowerCase()}.`,
    kind: 'record',
    component: SpeciesPage,
    props: { sp },
    schema: [article(`/species/${sp.slug}/`, h1, `Husbandry reference for ${sp.common} (${sp.latin}).`), faqPage(faqFor(sp))],
    ogImage: `/sites/keepersref/img/${sp.slug}.webp`,
  } satisfies Route;
});

const hubs: Route[] = [
  { slug: 'species', h1: 'Reptile care sheets', crumb: 'Care sheets', title: `Reptile Care Sheets: ${SPECIES.length} Species Compared | Keeper's Reference`, description: `Enclosure size, temperatures, UVB zone, humidity and feeding for ${SPECIES.length} commonly kept lizards, snakes, tortoises and turtles, with a comparison table.`, blurb: 'Index of species care sheets with a comparison table.', kind: 'hub', component: SpeciesIndex, schema: [itemList('Reptile care sheets', SPECIES.map((s) => ({ name: s.common, path: `/species/${s.slug}/` }))), dataset('/species/', 'Reptile husbandry parameters', `Enclosure multipliers, temperatures, humidity, Ferguson UVB zones and feeding schedules for ${SPECIES.length} reptile species.`, ['enclosure size', 'temperature', 'humidity', 'UVB zone', 'feeding frequency'])] },
];

const pages: Route[] = [
  { slug: 'about', h1: 'Sources and method', crumb: 'About', title: "About and Sources | Keeper's Reference", description: "How Keeper's Reference ranks its sources, handles disagreements and is paid for.", blurb: 'How sources are ranked and how the site is funded.', kind: 'page', component: About },
  { slug: 'privacy', h1: 'Privacy and disclosures', crumb: 'Privacy', title: "Privacy and Disclosures | Keeper's Reference", description: "What Keeper's Reference does and doesn't collect, and how affiliate links work.", blurb: 'Privacy notice and affiliate disclosure.', kind: 'page', component: Privacy },
];

for (const t of tools) t.schema = [tool(`/${t.slug}/`, t.h1, t.description)];

const B = "Keeper's Reference";
const GUIDES = { name: 'Guides', path: '/guides/' };
const toolLinks = tools.map((t) => ({ slug: t.slug, crumb: t.crumb, blurb: t.blurb }));
const posts: Route[] = POSTS.map((p) => ({
  slug: `guides/${p.slug}`,
  h1: p.h1,
  crumb: p.h1.length > 40 ? p.h1.replace(/:.*$/, '') : p.h1,
  parents: [GUIDES],
  title: p.title.length + B.length + 3 <= 60 ? `${p.title} | ${B}` : p.title,
  description: p.description,
  blurb: p.blurb,
  kind: 'post',
  component: Post,
  props: { post: p, tools: toolLinks },
  schema: [article(`/guides/${p.slug}/`, p.h1, p.description, p.updated, p.published), ...(p.faq ? [faqPage(p.faq)] : [])],
} satisfies Route));

hubs.push({ slug: 'guides', h1: 'Reptile buying and setup guides', crumb: 'Guides', title: `Reptile Buying and Setup Guides | ${B}`, description: 'What reptiles cost to set up and keep, and what size enclosure they need at each age, with every figure linked to its source.', blurb: 'Costs and enclosure sizes for people choosing or setting up a reptile.', kind: 'hub', component: GuidesHub, schema: [itemList('Guides', POSTS.map((p) => ({ name: p.h1, path: `/guides/${p.slug}/` })))] });

export const ROUTES: Route[] = [...tools, ...hubs, ...species, ...posts, ...pages];
