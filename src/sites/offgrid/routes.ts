import type { Route } from '../../lib/types';
import { article, dataset, faqPage, itemList, tool } from '../../lib/schema';
import { APPLIANCES, APPLIANCES_REVIEWED } from './data/appliances';
import { applianceFaq, wattsLabel } from './data/copy';
import BatteryCalc from './BatteryCalc.astro';
import SolarCalc from './SolarCalc.astro';
import WireCalc from './WireCalc.astro';
import WireChart from './WireChart.astro';
import InverterCalc from './InverterCalc.astro';
import RunTimeCalc from './RunTimeCalc.astro';
import AppliancesHub from './AppliancesHub.astro';
import AppliancePage from './AppliancePage.astro';
import About from './About.astro';
import Post from './Post.astro';
import GuidesHub from './GuidesHub.astro';
import GearHub from './GearHub.astro';
import { POSTS } from './data/posts';
import Privacy from '../../components/Privacy.astro';

const JS = (name: string) => ['/sites/offgrid/js/loads.js', `/sites/offgrid/js/${name}.js`];
const B = 'OffGrid Reference';

export const HOME = {
  title: `${B}: Battery, Solar, Wire and Inverter Tools`,
  description: 'Size battery banks, solar arrays, DC wire and inverters for camper, van, boat and cabin power, with guides to camper living. Formula and source on every result.',
};

const tools: Route[] = [
  { slug: 'battery-sizing', h1: 'Battery bank sizing calculator', crumb: 'Battery bank', title: `Battery Bank Size Calculator (12V, 24V, 48V) | ${B}`, description: 'List your loads and get battery bank size in amp-hours for LiFePO4, AGM or flooded batteries, with days of autonomy and a battery layout.', blurb: 'Bank size in Ah from daily loads, chemistry and autonomy.', kind: 'tool', component: BatteryCalc, scripts: JS('battery') },
  { slug: 'solar-sizing', h1: 'Solar panel sizing calculator', crumb: 'Solar array', title: `Solar Panel Size Calculator for Batteries | ${B}`, description: 'How many watts of solar panels you need for your daily watt-hours and peak sun hours, with controller and battery losses and a panel count.', blurb: 'Array watts and panel count from daily Wh and sun hours.', kind: 'tool', component: SolarCalc, scripts: JS('solar') },
  { slug: 'wire-gauge', h1: 'DC wire gauge calculator', crumb: 'Wire gauge', title: `12V DC Wire Gauge Calculator: Voltage Drop | ${B}`, description: 'Smallest copper wire for a 12, 24 or 48 V DC circuit by current and run length, checked for 3% or 10% voltage drop and ampacity.', blurb: 'Minimum AWG from amps, length and allowed voltage drop.', kind: 'tool', component: WireCalc, scripts: ['/sites/offgrid/js/wire.js'] },
  { slug: 'inverter-sizing', h1: 'Inverter size calculator', crumb: 'Inverter', title: `What Size Inverter Do I Need? Calculator | ${B}`, description: 'Continuous and surge inverter rating for the AC appliances you run at once, plus the DC current it draws at 12, 24 or 48 V.', blurb: 'Continuous and surge rating for simultaneous AC loads.', kind: 'tool', component: InverterCalc, scripts: JS('inverter') },
  { slug: 'run-time', h1: 'Battery run-time calculator', crumb: 'Run time', title: `Battery Run Time Calculator: Hours by Load | ${B}`, description: 'How long a battery bank lasts at your current load, for LiFePO4, AGM or flooded batteries, with a per-appliance breakdown.', blurb: 'Hours of run time from bank size and running loads.', kind: 'tool', component: RunTimeCalc, scripts: JS('runtime') },
];
for (const t of tools) t.schema = [tool(`/${t.slug}/`, t.h1, t.description)];

const HUB = { name: 'Appliance watts', path: '/appliances/' };
const records: Route[] = APPLIANCES.map((a) => {
  const h1 = `How many watts does ${a.phrase} use?`;
  return {
    slug: `appliances/${a.slug}`,
    h1,
    crumb: a.name,
    parents: [HUB],
    title: `${a.name.replace(/ \(.*\)/, '')} Watts, Amps and Run Time | ${B}`,
    description: `${a.name}: ${wattsLabel(a)}. Daily energy, 12V amps, how long a 100Ah battery runs it, and the solar${a.kind === 'ac' ? ' and inverter' : ''} size to match.`,
    blurb: `Power use and battery run time for ${a.phrase}.`,
    kind: 'record',
    component: AppliancePage,
    props: { a },
    schema: [article(`/appliances/${a.slug}/`, h1, `Power planning figures for ${a.phrase}.`, APPLIANCES_REVIEWED), faqPage(applianceFaq(a))],
  } satisfies Route;
});

const hubs: Route[] = [
  { slug: 'appliances', h1: 'Appliance wattage chart for off-grid power', crumb: 'Appliance watts', title: `Appliance Wattage Chart for Off-Grid Power | ${B}`, description: `Watts, daily watt-hours, 12V amps and 100Ah battery run time for ${APPLIANCES.length} appliances, from fridges and microwaves to CPAPs and well pumps.`, blurb: 'Watts, Wh/day and run time for common appliances.', kind: 'hub', component: AppliancesHub, schema: [itemList('Appliance power guides', APPLIANCES.map((a) => ({ name: a.name, path: `/appliances/${a.slug}/` }))), dataset('/appliances/', 'Appliance power use for off-grid planning', 'Wattage range, planning watts, daily hours, duty cycle and derived daily energy and 12V current for common appliances.', ['watts', 'daily watt-hours', 'amps at 12 V', 'duty cycle'])] },
  { slug: '12v-wire-gauge-chart', h1: '12V wire gauge chart by amps and length', crumb: '12V wire chart', title: `12V Wire Gauge Chart by Amps and Length | ${B}`, description: 'Maximum one-way run in feet for 16 to 4/0 AWG copper wire at 5 to 200 amps on 12V DC, at 3% and 10% voltage drop.', blurb: 'Max run length by AWG and amps at 3% and 10% drop.', kind: 'hub', component: WireChart, schema: [dataset('/12v-wire-gauge-chart/', '12V DC wire gauge chart', 'Maximum one-way copper run length by AWG and current at 3% and 10% voltage drop, limited by NEC 60 °C ampacity.', ['AWG', 'amps', 'length', 'voltage drop'])] },
];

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

hubs.push(
  { slug: 'guides', h1: 'Camper living and off-grid power guides', crumb: 'Guides', title: `Camper Living and Off-Grid Power Guides | ${B}`, description: 'Guides to living in a camper, van or boat: monthly costs against rent, running a laptop and air conditioner, 30 vs 50 amp hookups and finding sites near work.', blurb: 'Camper living costs, power and site guides.', kind: 'hub', component: GuidesHub, schema: [itemList('Guides', POSTS.map((p) => ({ name: p.h1, path: `/guides/${p.slug}/` })))] },
  { slug: 'gear', h1: 'Off-grid and camper power gear, by job', crumb: 'Gear', title: `Camper and Off-Grid Power Gear Guide | ${B}`, description: 'The parts a camper, van or boat power system needs, by job: shore power protection, batteries, solar, inverters, soft starters and wiring, with what to check on each.', blurb: 'What to buy for each part of the system, and what to check.', kind: 'hub', component: GearHub },
);

const pages: Route[] = [
  { slug: 'about', h1: 'Sources and method', crumb: 'About', title: `About, Sources and Assumptions | ${B}`, description: 'Where OffGrid Reference gets its numbers, the efficiencies every calculator assumes, how guides are checked and how the site is paid for.', blurb: 'Sources, assumptions and funding.', kind: 'page', component: About },
  { slug: 'privacy', h1: 'Privacy and disclosures', crumb: 'Privacy', title: `Privacy and Disclosures | ${B}`, description: 'What OffGrid Reference does and does not collect, how its affiliate links work, and how product suggestions are chosen.', blurb: 'Privacy notice and affiliate disclosure.', kind: 'page', component: Privacy },
];

export const ROUTES: Route[] = [...tools, ...hubs, ...records, ...posts, ...pages];
