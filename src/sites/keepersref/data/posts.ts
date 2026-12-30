// Guides: buying-stage posts for people choosing or setting up a reptile.
// Each one opens with a two-sentence answer, then the numbers behind it, then links to the care sheet and calculators.
// Figures come from the care-sheet data (species.ts / keepers.json) and the EIA rate table where possible,
// so a change there flows through. Prices are spot checks with the date they were read; they change often.
// Text is inline markdown (see lib/md.ts): **bold**, [link](/path/), `code`.
import type { Faq, GearItem, Source } from '../../../lib/types';
import { bySlug, gearFor, minEnclosure } from './species';
import { CORE_SOURCES } from './copy';
import eia from '../../../data/eia-residential-2026-09.json';

export type Block =
  | { p: string }
  | { ul: string[] }
  | { ol: string[] }
  | { callout: string }
  | { table: { head: string[]; rows: string[][]; num?: number[] } };

export interface Section { h: string; blocks: Block[] }

export interface Post {
  slug: string;
  h1: string;
  title: string;
  description: string;
  blurb: string;
  /** The answer, in one or two sentences. Shown first on the page. */
  lede: string;
  published: string;
  updated: string;
  sections: Section[];
  /** Calculator slugs to link at the end. */
  tools: string[];
  /** Care sheet slugs this guide is about (linked in the sidebar, and back from those care sheets). */
  species: string[];
  gear: GearItem[];
  gearTitle: string;
  sources: Source[];
  faq?: Faq[];
}

const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
const usd2 = (n: number) => `$${n.toFixed(2)}`;

// ---------- Bearded dragon cost ----------
const bd = bySlug('bearded-dragon');
const bdE = minEnclosure(bd);

// Spot prices, read Dec 30, 2026.
const PRICE = {
  dragon: [60, 100], // The Vet Desk: regular dragon at a pet store
  enclosure: [299, 329], // Dubia.com 4x2x2 PVC enclosure V2, by color
  uvb: 82.99, // Dubia.com: Arcadia ProT5 24" kit with 12% bulb
  lamps: [40, 60], // The Vet Desk: light and heat lamps
  thermostat: 59.99, // Chewy: Zoo Med ReptiTemp dimming thermostat
  thermometer: 10, // Hepper: thermometer from $10
  substrate: [15, 60], // Hepper
  decor: [23, 115], // Hepper: decor $20–100+, bowls $3–15
  cricket: 0.1, // The Vet Desk: 40 crickets for about $4
  dubia: 0.38, // Chewy: Fluker's medium dubia, 100 for $37.99
  vetExam: 107.62, // Gentle Vet, Green Bay WI: exotics wellness exam from $107.62 (Feb 2026)
};
const lo = (v: number | number[]) => (Array.isArray(v) ? v[0] : v);
const hi = (v: number | number[]) => (Array.isArray(v) ? v[1] : v);
const setupItems = [PRICE.dragon, PRICE.enclosure, PRICE.uvb, PRICE.lamps, PRICE.thermostat, PRICE.thermometer, PRICE.substrate, PRICE.decor];
const setupLo = setupItems.reduce((s: number, v) => s + lo(v), 0);
const setupHi = setupItems.reduce((s: number, v) => s + hi(v), 0);
const round10 = (n: number) => Math.round(n / 10) * 10;

// Insects per month from the feeding schedule on the care sheet (sessions × insects per session).
const WEEKS = 30 / 7;
const stages = [
  { label: 'Baby (0–4 months)', per: [2 * 10 * 30, 3 * 20 * 30] }, // 2–3× daily, 10–20 per session
  { label: 'Juvenile (4–12 months)', per: [1 * 20 * 30, 2 * 50 * 30] }, // 1–2× daily, 20–50 per session
  { label: 'Adult (12+ months)', per: [Math.round(2 * 10 * WEEKS), Math.round(3 * 20 * WEEKS)] }, // 2–3× weekly, 10–20 per session
];
const adultInsects = stages[2].per;

// Electricity: ReptiFiles' 90–100 W basking advice (use 100 W) plus the 24 W T5 HO kit above, both 12 h a day.
const cents = eia.centsPerKwh as Record<string, number>;
const US = cents['U.S. average'];
const ranked = Object.entries(cents).filter(([s]) => s !== 'U.S. average').sort((a, b) => a[1] - b[1]);
const [cheapState, cheapC] = ranked[0];
const [dearState, dearC] = ranked[ranked.length - 1];
const BASK_W = 100;
const UVB_W = 24;
const kwhMonth = ((BASK_W + UVB_W) * 12 * 30) / 1000;
const elec = (c: number) => (kwhMonth * c) / 100;

const adultMonthLo = adultInsects[0] * PRICE.cricket + elec(cheapC);
const adultMonthHi = adultInsects[1] * PRICE.dubia + elec(dearC);

const SRC_BD: Record<string, Source> = {
  vetdesk: { label: 'The Vet Desk. How much does a bearded dragon cost? (updated Jan 5, 2026).', url: 'https://thevetdesk.com/pet-lifestyle/reptiles/bearded-dragon-cost/', note: 'Pet store and breeder prices, lamp costs, and feeder prices (40 crickets for about $4).' },
  hepper: { label: 'Hepper. How much does a bearded dragon cost? (updated Jan 5, 2026).', url: 'https://articles.hepper.com/bearded-dragon-cost/', note: 'Setup supply ranges: thermometer, substrate, decor and bowls.' },
  dubiaEnc: { label: 'Dubia.com. 4x2x2 (120 gallon) PVC enclosure V2, product page (read Dec 30, 2026).', url: 'https://dubiaroaches.com/products/4x2x2-120-gallon-ball-python-enclosure-v2', note: '$299 to $329 depending on color.' },
  dubiaUvb: { label: 'Dubia.com. Arcadia ProT5 UVB kit 24" with 12% bulb, product page (read Dec 30, 2026).', url: 'https://dubiaroaches.com/products/copy-of-arcadia-14-uvb-t5-ho-bulb-22', note: '$82.99; fixture, reflector and 24 W lamp.' },
  chewyStat: { label: 'Chewy. Zoo Med ReptiTemp dimming reptile thermostat, product page (read Dec 30, 2026).', url: 'https://www.chewy.com/zoo-med-reptitemp-dimming-reptile/dp/2214870', note: '$59.99.' },
  chewyDubia: { label: 'Chewy. Fluker’s live dubia roaches, medium, 100 count, product page (read Dec 30, 2026).', url: 'https://www.chewy.com/flukers-dubia-roaches-live-feed/dp/1515870', note: '$37.99, or $0.38 each.' },
  reptifilesUvb: { label: 'ReptiFiles. Bearded dragon lighting, heating and humidity requirements (M. Healey).', url: 'https://reptifiles.com/bearded-dragon-care/bearded-dragon-temperatures-uvb/', note: '90–100 W of basking heat for a 4 × 2 or 6 × 2 ft enclosure; most T5 HO tubes last 12 months.' },
  reptifilesBd: { label: 'ReptiFiles. Bearded dragon care: habitat and health (M. Healey).', url: 'https://reptifiles.com/bearded-dragon', note: 'Lifespan 10–15+ years.' },
  vca: { label: 'Rich, G., Hess, L. & Axelson, R. Annual veterinary visit for reptiles. VCA Animal Hospitals (updated Mar 5, 2024).', url: 'https://vcahospitals.com/know-your-pet/veterinary-care---annual-reptile-visit', note: 'All reptiles need an annual exam; some vets advise twice a year.' },
  gentle: { label: 'Gentle Vet Animal Hospital (Green Bay, WI). Exotics pricing (current as of Feb 2026).', url: 'https://www.thegentlevets.com/exotics-pricing', note: 'Avian, reptile and exotics wellness exam from $107.62. One clinic; prices vary by area.' },
  eia: { label: eia.source, url: eia.url, note: `Checked ${eia.checked}.` },
};

// ---------- Ball python enclosure by age ----------
const bp = bySlug('ball-python');
const bpCalc = (len: number) => ({ L: Math.round(len * bp.lengthMultL), D: Math.round(len * bp.lengthMultD), H: Math.round(len * bp.lengthMultH) });
const gal = (l: number, d: number, h: number) => Math.round((l * d * h) / 231);

const SRC_BP: Record<string, Source> = {
  reptifilesSize: { label: 'ReptiFiles. Ball python enclosure size: terrarium guidelines (M. Healey).', url: 'https://reptifiles.com/ball-python/care-guide/ball-python-terrarium-size', note: 'Hatchlings up to 300 g: 10 gallon (about 20 × 11 × 13 in). Juveniles under 3 ft: 36 × 18 × 18 in. Over 3 ft: 48 × 24 × 24 in, or about 8 sq ft of floor and 2 ft of height. Enclosure at least as long as the snake.' },
  vetdesk: { label: 'The Vet Desk. Ball python size, weight and growth chart (reviewed by Dr. Ashley Darby, BVSc; Jan 27, 2026).', url: 'https://thevetdesk.com/pet-health-wellness/snakes/ball-python-size-weight-growth-chart/', note: 'Weight by age; females 4–5 ft, males 3–4 ft; length doubles or triples in the first year.' },
  adw: { label: 'Graf, A. (2011). Python regius. Animal Diversity Web, University of Michigan Museum of Zoology.', url: 'https://animaldiversity.org/accounts/python/p._regius$narrative.html', note: '25–43 cm (10–17 in) at hatching; adults 0.9–1.5 m; females larger than males.' },
  dubiaEnc: SRC_BD.dubiaEnc,
};

export const POSTS: Post[] = [
  {
    slug: 'bearded-dragon-cost',
    h1: 'How much does a bearded dragon cost to own?',
    title: 'How Much Does a Bearded Dragon Cost?',
    description: `A bearded dragon costs about ${usd(round10(setupLo))}–${usd(round10(setupHi))} to set up and ${usd(adultMonthLo)}–${usd(adultMonthHi)} a month as an adult. Line-by-line prices, insect counts by age, and electricity by state.`,
    blurb: 'Setup, monthly and yearly costs, with insect counts and power bills worked out.',
    lede: `Expect to spend about ${usd(round10(setupLo))} to ${usd(round10(setupHi))} setting up a bearded dragon properly, most of it on a 4 × 2 × 2 ft enclosure and lighting, while the dragon itself costs ${usd(PRICE.dragon[0])} to ${usd(PRICE.dragon[1])}. After that, an adult costs roughly ${usd(adultMonthLo)} to ${usd(adultMonthHi)} a month in insects and electricity, plus a new UVB tube and a vet exam each year.`,
    published: '2026-12-30',
    updated: '2026-12-30',
    sections: [
      {
        h: 'Setup costs',
        blocks: [
          { p: `The [care sheet](/species/bearded-dragon/) puts the minimum for an adult at ${bdE.L} × ${bdE.D} × ${bdE.H} inches, and the accepted standard is a 4 × 2 × 2 ft enclosure. That enclosure, the UVB and the heat control make up most of the bill. Prices below were read on December 30, 2026.` },
          { table: { head: ['Item', 'Price', 'Where the price comes from'], num: [1], rows: [
            ['Bearded dragon (standard color)', `${usd(PRICE.dragon[0])}–${usd(PRICE.dragon[1])}`, 'Pet store range, The Vet Desk. Color morphs run $500 and up.'],
            ['4 × 2 × 2 ft PVC enclosure', `${usd(PRICE.enclosure[0])}–${usd(PRICE.enclosure[1])}`, 'Dubia.com, by color'],
            ['24 in T5 HO 12% UVB kit', usd2(PRICE.uvb), 'Dubia.com (Arcadia ProT5 kit)'],
            ['Basking lamps and fixture', `${usd(PRICE.lamps[0])}–${usd(PRICE.lamps[1])}`, 'The Vet Desk'],
            ['Dimming thermostat', usd2(PRICE.thermostat), 'Chewy (Zoo Med ReptiTemp)'],
            ['Thermometer', `from ${usd(PRICE.thermometer)}`, 'Hepper'],
            ['Substrate', `${usd(PRICE.substrate[0])}–${usd(PRICE.substrate[1])}`, 'Hepper'],
            ['Hides, decor and bowls', `${usd(PRICE.decor[0])}–${usd(PRICE.decor[1])}`, 'Hepper'],
            ['**Total**', `**${usd(setupLo)}–${usd(setupHi)}**`, ''],
          ] } },
        ],
      },
      {
        h: 'Insects: why the first year costs the most',
        blocks: [
          { p: `Young dragons eat far more insects than adults. These counts come straight from the [feeding schedule](/reptile-feeding-calculator/) (feedings per day or week times insects per feeding), priced at about ${usd2(PRICE.cricket)} per cricket and ${usd2(PRICE.dubia)} per retail dubia roach.` },
          { table: { head: ['Age', 'Insects per month', 'At $0.10 (crickets)', 'At $0.38 (dubia)'], num: [1, 2, 3], rows: stages.map((s) => [
            s.label,
            `${s.per[0].toLocaleString('en-US')}–${s.per[1].toLocaleString('en-US')}`,
            `${usd(s.per[0] * PRICE.cricket)}–${usd(s.per[1] * PRICE.cricket)}`,
            `${usd(s.per[0] * PRICE.dubia)}–${usd(s.per[1] * PRICE.dubia)}`,
          ]) } },
          { p: 'Few keepers pay retail by the hundred for a growing dragon. Buying feeders in bulk, or keeping a small dubia colony, brings the per-insect price well below these figures. Greens, which make up most of an adult’s diet, are not priced here.' },
        ],
      },
      {
        h: 'Electricity',
        blocks: [
          { p: `ReptiFiles recommends 90 to 100 W of basking heat for a 4 × 2 ft enclosure. With a ${BASK_W} W basking setup and the ${UVB_W} W UVB tube above, both on 12 hours a day, the enclosure uses about ${kwhMonth.toFixed(1)} kWh a month.` },
          { table: { head: ['Rate', '¢ per kWh', 'Per month', 'Per year'], num: [1, 2, 3], rows: [
            [`Cheapest state (${cheapState})`, cheapC.toFixed(2), usd2(elec(cheapC)), usd(elec(cheapC) * 12)],
            ['U.S. average', US.toFixed(2), usd2(elec(US)), usd(elec(US) * 12)],
            [`Most expensive state (${dearState})`, dearC.toFixed(2), usd2(elec(dearC)), usd(elec(dearC) * 12)],
          ] } },
          { p: 'A thermostat dims the basking lamp once the spot is warm, so the real figure is usually lower. The [electricity cost calculator](/reptile-electricity-calculator/) works it out for your state and your own bulbs.' },
        ],
      },
      {
        h: 'Yearly costs',
        blocks: [
          { ul: [
            '**UVB tube.** Most good T5 HO tubes last about 12 months before they need replacing (ReptiFiles).',
            `**Vet exam.** VCA advises an exam every year for every reptile, and some vets advise two. An exotics wellness exam starts at ${usd2(PRICE.vetExam)} at one Wisconsin clinic; fecal tests and bloodwork cost extra, and prices vary by area.`,
            '**Basking bulbs** burn out and need replacing as they go.',
          ] },
          { p: 'Bearded dragons live 10 to 15 years or more, so the monthly and yearly lines add up over a long time.' },
        ],
      },
    ],
    tools: ['reptile-enclosure-calculator', 'reptile-feeding-calculator', 'reptile-electricity-calculator'],
    species: ['bearded-dragon'],
    gear: gearFor(bd),
    gearTitle: 'What a bearded dragon setup needs',
    sources: [SRC_BD.vetdesk, SRC_BD.hepper, SRC_BD.dubiaEnc, SRC_BD.dubiaUvb, SRC_BD.chewyStat, SRC_BD.chewyDubia, SRC_BD.reptifilesUvb, SRC_BD.reptifilesBd, SRC_BD.vca, SRC_BD.gentle, SRC_BD.eia],
    faq: [
      { q: 'How much is a bearded dragon?', a: `A standard bearded dragon costs about ${usd(PRICE.dragon[0])} to ${usd(PRICE.dragon[1])} at a pet store. Color morphs from breeders often cost $500 or more.` },
      { q: 'How much does a bearded dragon cost per month?', a: `An adult costs roughly ${usd(adultMonthLo)} to ${usd(adultMonthHi)} a month for insects and electricity, before greens. A baby or juvenile eats several times as many insects, so the first year costs more.` },
      { q: 'What does a bearded dragon setup cost?', a: `About ${usd(round10(setupLo))} to ${usd(round10(setupHi))} for a 4 × 2 × 2 ft enclosure, a T5 HO UVB kit, basking lamps, a thermostat, a thermometer, substrate and decor, plus the dragon.` },
      { q: 'How much electricity does a bearded dragon tank use?', a: `A ${BASK_W} W basking setup and a ${UVB_W} W UVB tube on 12 hours a day use about ${kwhMonth.toFixed(0)} kWh a month, which is about ${usd2(elec(US))} at the U.S. average rate.` },
      { q: 'Does a bearded dragon need to see a vet every year?', a: `Yes. VCA advises a yearly exam for every reptile, and some vets advise two. An exotics wellness exam starts at ${usd2(PRICE.vetExam)} at one Wisconsin clinic, and prices vary by area.` },
    ],
  },
  {
    slug: 'ball-python-enclosure-size-by-age',
    h1: 'Ball python enclosure size by age',
    title: 'Ball Python Enclosure Size by Age',
    description: 'What size enclosure a ball python needs at each age: a 10 gallon tub for hatchlings, 36 × 18 × 18 in for juveniles, and 4 × 2 × 2 ft or more for adults.',
    blurb: 'Minimum enclosure for hatchlings, juveniles and adults, and when to move up.',
    lede: 'A ball python under about 300 grams, which is usually its first six months, can live in a 10 gallon tub of about 20 × 11 × 13 inches, and a juvenile under 3 feet long needs at least 36 × 18 × 18 inches. Once it passes 3 feet it needs at least 48 × 24 × 24 inches (4 × 2 × 2 ft), and a large female nearing 5 feet does better in an enclosure 5 feet long.',
    published: '2026-12-30',
    updated: '2026-12-30',
    sections: [
      {
        h: 'Minimum size at each stage',
        blocks: [
          { table: { head: ['Stage', 'Typical age', 'Size', 'Minimum enclosure', 'About'], num: [4], rows: [
            ['Hatchling', 'Hatch to about 6 months', '10–17 in long, up to 300 g', '20 × 11 × 13 in (tub)', '10 gal'],
            ['Juvenile', 'About 6 months to 2 years', 'Under 3 ft', '36 × 18 × 18 in', `${gal(36, 18, 18)} gal`],
            ['Adult', '2 years and up', 'Over 3 ft (males 3–4 ft, females 4–5 ft)', '48 × 24 × 24 in', `${gal(48, 24, 24)} gal`],
          ] } },
          { p: 'The enclosure sizes are ReptiFiles’ minimums. The ages are a rough guide only: a typical ball python weighs 270 to 360 grams at six months (The Vet Desk), but growth depends on feeding, so go by length and weight rather than birthday. The age bands match the [feeding schedule](/reptile-feeding-calculator/?species=ball_python).' },
        ],
      },
      {
        h: 'The length rule',
        blocks: [
          { p: 'A snake should have an enclosure at least as long as it is, so it can stretch out fully. ReptiFiles also asks for about 8 square feet of floor and at least 2 feet of height for adults, more for males, since ball pythons do climb.' },
          { p: 'The [enclosure calculator](/reptile-enclosure-calculator/?species=ball_python) applies the same rule: length equal to the snake, and depth and height half of it.' },
          { table: { head: ['Snake length', 'Calculator minimum (L × D × H)', 'About'], num: [2], rows: [36, 48, 60].map((len) => {
            const c = bpCalc(len);
            return [`${len} in (${len / 12} ft)`, `${c.L} × ${c.D} × ${c.H} in`, `${gal(c.L, c.D, c.H)} gal`];
          }) } },
          { callout: 'Past 3 feet, use the larger of the two: 48 × 24 × 24 inches, or an enclosure as long as the snake.' },
        ],
      },
      {
        h: 'Going straight to the adult enclosure',
        blocks: [
          { p: `ReptiFiles says a juvenile can go straight into its long-term adult enclosure as long as there is enough cover and enough places to hide. That saves buying a middle-size enclosure for a year or so; a 4 × 2 × 2 ft PVC enclosure cost $299 to $329 at Dubia.com on December 30, 2026.` },
          { ul: [
            'Fill the open floor with hides and cover, so the snake can move from one sheltered spot to the next.',
            'Put a snug, closed hide on both the warm side and the cool side, so it never has to choose between security and temperature.',
            'Expect a missed meal or two. Ball pythons often refuse food after a change of enclosure, and a healthy juvenile can safely fast for 4 to 6 weeks (see the feeding notes on the care sheet).',
          ] },
        ],
      },
      {
        h: 'Do ball pythons prefer small enclosures?',
        blocks: [
          { p: 'No. ReptiFiles calls the idea that snakes prefer tight spaces a myth, and says keeping them in undersized enclosures is a welfare problem. The security they look for comes from snug hides, so give them a large enclosure with plenty of hides inside it.' },
          { p: `The [care sheet](/species/ball-python/) has the temperatures, humidity (${bp.humidity}) and substrate depth that go with these sizes.` },
        ],
      },
    ],
    tools: ['reptile-enclosure-calculator', 'reptile-substrate-calculator', 'reptile-feeding-calculator'],
    species: ['ball-python'],
    gear: gearFor(bp),
    gearTitle: 'What a ball python enclosure needs',
    sources: [SRC_BP.reptifilesSize, SRC_BP.vetdesk, SRC_BP.adw, SRC_BP.dubiaEnc, CORE_SOURCES.reptifiles],
    faq: [
      { q: 'What size tank does a baby ball python need?', a: 'A hatchling up to about 300 grams can live in a 10 gallon enclosure or tub of about 20 × 11 × 13 inches, with snug hides on both ends.' },
      { q: 'Can a baby ball python live in a 4 × 2 × 2 enclosure?', a: 'Yes, once it is a juvenile, as long as the enclosure has plenty of cover and hides. Fill the open floor so the snake always has somewhere to tuck into.' },
      { q: 'What size enclosure does an adult ball python need?', a: 'At least 48 × 24 × 24 inches (4 × 2 × 2 ft), or about 8 square feet of floor and 2 feet of height. A snake longer than 4 feet needs an enclosure at least as long as it is.' },
      { q: 'When should I move my ball python to a bigger enclosure?', a: 'Move up when it passes about 300 grams, and again when it passes 3 feet long. Go by weight and length rather than age, because growth depends on feeding.' },
    ],
  },
];
