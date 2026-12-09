import type { Route } from '../../lib/types';
import { article, dataset, faqPage, itemList, tool } from '../../lib/schema';
import { HATCH, hatchFacts } from './data/hatch';
import { hatchFaq } from './data/copy';
import CoopCalc from './CoopCalc.astro';
import EggCalc from './EggCalc.astro';
import FeedCalc from './FeedCalc.astro';
import IncubationCalc from './IncubationCalc.astro';
import HatchIndex from './HatchIndex.astro';
import HatchPage from './HatchPage.astro';
import About from './About.astro';
import Privacy from '../../components/Privacy.astro';

const JS = (name: string) => [`/sites/backyard/js/${name}.js`];
const B = 'Backyard Provisioner';

export const HOME = {
  title: `${B}: Coop, Egg, Feed and Hatch Calculators for Backyard Flocks`,
  description: 'Coop and run size, egg production, feed cost and hatch dates for backyard chickens, ducks, quail and more, from university extension guidance.',
};

const tools: Route[] = [
  { slug: 'coop-sizing', h1: 'Chicken coop size calculator', crumb: 'Coop size', title: `Chicken Coop Size Calculator: Coop, Run, Nest Boxes | ${B}`, description: 'How big a coop and run your flock needs, plus nest boxes and roost length. Extension minimums and a roomier backyard target, side by side.', blurb: 'Coop floor, run, nest boxes and roost length for a flock.', kind: 'tool', component: CoopCalc, scripts: JS('coop') },
  { slug: 'egg-estimator', h1: 'Egg production calculator', crumb: 'Egg production', title: `How Many Eggs Will My Chickens Lay? Egg Calculator | ${B}`, description: 'Estimate eggs per week, month and year by breed group, hen age, season and added light, based on extension guidance on laying.', blurb: 'Eggs per week and year by breed, age, season and light.', kind: 'tool', component: EggCalc, scripts: JS('eggs') },
  { slug: 'feed-calculator', h1: 'Chicken feed calculator', crumb: 'Feed', title: `Chicken Feed Calculator: Pounds per Day and Monthly Cost | ${B}`, description: 'How much feed your flock eats per day, week and month, how many bags you need and what it costs, by bird type and stage.', blurb: 'Daily and monthly feed and cost for a flock.', kind: 'tool', component: FeedCalc, scripts: JS('feed') },
  { slug: 'incubation', h1: 'Egg hatching calendar', crumb: 'Hatch calendar', title: `Egg Hatch Date Calculator: Lockdown and Hatch Calendar | ${B}`, description: 'Enter a set date for chicken, duck, quail, turkey, goose or guinea eggs: candling days, lockdown, hatch date, temperature and humidity.', blurb: 'Hatch date, lockdown and incubator settings from a set date.', kind: 'tool', component: IncubationCalc, scripts: JS('incubation') },
];
for (const t of tools) t.schema = [tool(`/${t.slug}/`, t.h1, t.description)];

const HUB = { name: 'Hatch guides', path: '/hatching/' };
const hatch: Route[] = HATCH.map((sp) => {
  const f = hatchFacts(sp);
  const h1 = `How long do ${sp.plural} take to hatch?`;
  return {
    slug: `hatching/${sp.slug}`,
    h1,
    crumb: sp.name,
    parents: [HUB],
    title: `${sp.name} Eggs: ${f.daysLabel} to Hatch, Temperature and Humidity | ${B}`,
    description: `${sp.plural.charAt(0).toUpperCase() + sp.plural.slice(1)} hatch in ${f.daysLabel} at ${sp.forcedF} °F. Humidity ${f.rh[0]}–${f.rh[1]}%, lockdown after day ${sp.stopTurning} at ~${f.rhHatch}%. Day-by-day schedule.`,
    blurb: `Incubation period, settings and schedule for ${sp.plural}.`,
    kind: 'record',
    component: HatchPage,
    props: { sp },
    schema: [article(`/hatching/${sp.slug}/`, h1, `Incubation guide for ${sp.plural}.`), faqPage(hatchFaq(sp))],
    ogImage: sp.photo ? `/sites/backyard/img/${sp.photo}.webp` : undefined,
  } satisfies Route;
});

const hubs: Route[] = [
  { slug: 'hatching', h1: 'Incubation periods and settings by species', crumb: 'Hatch guides', title: `Incubation Chart: Days to Hatch for ${HATCH.length} Species | ${B}`, description: 'Days to hatch, incubator temperature, humidity and lockdown day for chickens, ducks, Muscovies, turkeys, geese, quail, guineas, pheasants and peafowl.', blurb: 'Incubation chart for poultry and game birds.', kind: 'hub', component: HatchIndex, schema: [itemList('Hatching guides', HATCH.map((h) => ({ name: h.name, path: `/hatching/${h.slug}/` }))), dataset('/hatching/', 'Incubation parameters by species', 'Incubation period, forced- and still-air temperature, wet-bulb humidity converted to RH, and last turning day.', ['incubation period', 'temperature', 'humidity', 'stop turning day'])] },
];

const pages: Route[] = [
  { slug: 'about', h1: 'Sources and method', crumb: 'About', title: `About and Sources | ${B}`, description: 'Which extension publications Backyard Provisioner uses, which numbers are estimates, and how the site is paid for.', blurb: 'Sources and how the site is funded.', kind: 'page', component: About },
  { slug: 'privacy', h1: 'Privacy and disclosures', crumb: 'Privacy', title: `Privacy and Disclosures | ${B}`, description: 'What Backyard Provisioner does and does not collect, and how affiliate links work.', blurb: 'Privacy notice and affiliate disclosure.', kind: 'page', component: Privacy },
];

export const ROUTES: Route[] = [...tools, ...hubs, ...hatch, ...pages];
