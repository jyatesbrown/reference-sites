// Incubation parameters: Mississippi State University Extension, "Important Incubation Factors" (table of
// incubation period, forced-air and still-air temperature, wet-bulb humidity, last turning day).
// Relative humidity is derived from the wet-bulb readings with the psychrometric equation at sea-level pressure.

export interface HatchSpecies {
  slug: string;
  name: string;
  plural: string;
  /** Incubation period in days as [min, max]. */
  days: [number, number];
  forcedF: number;
  /** Still-air range at the top of the egg. */
  stillF: [number, number];
  /** Wet-bulb °F from setting to 3 days before hatch. */
  wetBulb: [number, number];
  /** Wet-bulb °F for the last 3 days. */
  wetBulbHatch: number;
  stopTurning: number;
  photo?: string;
  note: string;
  /** After the hatch: young, brooder and first feed. General husbandry guidance. */
  young: { called: string; feed: string; tips: string };
}

export const MSU_URL = 'https://extension.msstate.edu/agriculture/livestock/poultry/important-incubation-factors';
export const OSU_URL = 'https://extension.okstate.edu/fact-sheets/artificial-incubation.html';

export const HATCH: HatchSpecies[] = [
  { slug: 'chicken', name: 'Chicken', plural: 'chicken eggs', days: [21, 21], forcedF: 100, stillF: [102, 103], wetBulb: [85, 87], wetBulbHatch: 90, stopTurning: 18, photo: 'chicken', note: 'Bantam eggs often pip half a day to a day early. Eggs stored more than a week before setting can run a day late.' , young: { called: 'chicks', feed: 'Chick starter, about 18–20% protein, from day one.', tips: 'Start the brooder at about 95 °F at chick height and lower it about 5 °F a week until they are feathered, around 6 weeks. Chicks huddled under the heat are cold; chicks pressed against the walls are too hot.' } },
  { slug: 'duck', name: 'Duck', plural: 'duck eggs', days: [28, 28], forcedF: 100, stillF: [102, 103], wetBulb: [85, 86], wetBulbHatch: 90, stopTurning: 25, photo: 'duck', note: 'Applies to Mallard-derived breeds such as Pekin, Runner, Rouen and Khaki Campbell. Muscovies take about a week longer.' , young: { called: 'ducklings', feed: "Waterfowl or chick starter; many keepers add brewer's yeast for niacin, which ducklings need more of than chicks.", tips: 'Ducklings need water deep enough to dunk their whole bill to clear their nostrils, but not deep enough to swim in unsupervised. They are messy: plan on changing bedding daily.' } },
  { slug: 'muscovy-duck', name: 'Muscovy duck', plural: 'Muscovy duck eggs', days: [35, 37], forcedF: 100, stillF: [102, 103], wetBulb: [85, 86], wetBulbHatch: 90, stopTurning: 31, photo: 'muscovy', note: 'Muscovies are a separate species from Mallard-type ducks and need the longest incubation of common poultry.' , young: { called: 'ducklings', feed: "Waterfowl or chick starter, with extra niacin from brewer's yeast as for other ducks.", tips: 'Muscovy ducklings grow fast and feather out sooner than chicks. Give them a waterer they can dunk their bills in and keep it away from the heat source so the bedding stays dry.' } },
  { slug: 'turkey', name: 'Turkey', plural: 'turkey eggs', days: [28, 28], forcedF: 99, stillF: [101, 102], wetBulb: [84, 86], wetBulbHatch: 90, stopTurning: 25, photo: 'turkey', note: 'Turkeys run about a degree cooler than chickens in a forced-air incubator.' , young: { called: 'poults', feed: 'Turkey or game bird starter, around 26–30% protein; chick starter is too low.', tips: 'Poults can be slow to find food and water. Dip each beak in the waterer as you move them to the brooder, and scatter starter on a paper towel for the first day so they see it.' } },
  { slug: 'guinea-fowl', name: 'Guinea fowl', plural: 'guinea fowl eggs', days: [28, 28], forcedF: 100, stillF: [102, 103], wetBulb: [85, 87], wetBulbHatch: 90, stopTurning: 25, photo: 'guinea', note: 'Guinea shells are thick and hard; keets often take longer from pip to hatch than chicks.' , young: { called: 'keets', feed: 'Turkey or game bird starter, around 24–28% protein.', tips: 'Keets are tiny and chill fast. Keep the brooder warm and draft-free for the first weeks, and put marbles or pebbles in the waterer so they cannot drown.' } },
  { slug: 'coturnix-quail', name: 'Coturnix quail', plural: 'Coturnix quail eggs', days: [17, 17], forcedF: 100, stillF: [102, 103], wetBulb: [85, 86], wetBulbHatch: 90, stopTurning: 15, photo: 'coturnix', note: 'Japanese (Coturnix) quail only. Bobwhite quail take about a week longer.' , young: { called: 'chicks', feed: 'Game bird starter, around 26–30% protein, crumbled fine.', tips: 'Coturnix chicks are bumblebee-sized and drown easily: use a quail waterer or fill the trough with pebbles. They mature fast, often laying by 7–8 weeks.' } },
  { slug: 'goose', name: 'Goose', plural: 'goose eggs', days: [28, 34], forcedF: 99, stillF: [101, 102], wetBulb: [86, 88], wetBulbHatch: 90, stopTurning: 25, photo: 'goose', note: 'Period varies by breed: lighter breeds near 28 days, heavy breeds such as Toulouse and Embden up to 34.' , young: { called: 'goslings', feed: "Waterfowl starter, or chick starter with brewer's yeast; goslings start grazing tender grass within days.", tips: 'Goslings need heat for a shorter time than chicks and can go outside on mild days once they are a couple of weeks old. Supervised grazing on short grass is good for them.' } },
  { slug: 'pheasant', name: 'Pheasant', plural: 'pheasant eggs', days: [23, 28], forcedF: 100, stillF: [102, 103], wetBulb: [86, 88], wetBulbHatch: 92, stopTurning: 21, photo: 'pheasant', note: 'Ring-necked pheasants hatch near 23–24 days; some ornamental species take longer.' , young: { called: 'chicks', feed: 'Game bird starter, around 28% protein.', tips: 'Pheasant chicks are prone to pecking each other when crowded or bored. Give them room, hang greens to pick at, and use a red heat source or dim light to calm them.' } },
  { slug: 'peafowl', name: 'Peafowl', plural: 'peafowl eggs', days: [28, 30], forcedF: 99, stillF: [101, 102], wetBulb: [84, 86], wetBulbHatch: 90, stopTurning: 25, photo: 'peafowl', note: 'Large eggs with thick shells; keep the hatch humidity up and give chicks time.' , young: { called: 'peachicks', feed: 'Game bird or turkey starter, around 26–30% protein.', tips: 'Peachicks grow slowly and stay delicate longer than chicks. Like poults, they may need help finding food at first; some keepers brood one with a chicken chick to show them.' } },
  { slug: 'bobwhite-quail', name: 'Bobwhite quail', plural: 'bobwhite quail eggs', days: [23, 24], forcedF: 100, stillF: [102, 103], wetBulb: [84, 87], wetBulbHatch: 90, stopTurning: 20, note: 'Northern bobwhite. Check state rules before hatching or releasing native game birds.' , young: { called: 'chicks', feed: 'Game bird starter, around 26–30% protein, crumbled fine.', tips: 'Bobwhite chicks are tiny and flighty. Use a pebble-filled waterer, a fine-mesh brooder lid, and keep the brooder somewhere quiet.' } },
  { slug: 'chukar', name: 'Chukar partridge', plural: 'chukar eggs', days: [23, 24], forcedF: 100, stillF: [102, 103], wetBulb: [81, 83], wetBulbHatch: 90, stopTurning: 20, note: 'Chukars want the driest incubation in the table.' , young: { called: 'chicks', feed: 'Game bird starter, around 26–28% protein.', tips: 'Chukar chicks are hardy once dry but like other game birds can pick at each other in crowded brooders. Give space and something to forage in.' } },
];

/** Relative humidity (%) from dry-bulb and wet-bulb °F, psychrometric equation at 101.325 kPa. */
export function rhFromWetBulb(dryF: number, wetF: number): number {
  const c = (f: number) => ((f - 32) * 5) / 9;
  const T = c(dryF), Tw = c(wetF);
  const es = (t: number) => 0.6108 * Math.exp((17.27 * t) / (t + 237.3));
  const e = es(Tw) - 0.000662 * 101.325 * (T - Tw);
  return Math.round((e / es(T)) * 100);
}

export const fToC = (f: number) => Math.round((((f - 32) * 5) / 9) * 10) / 10;

export function hatchFacts(sp: HatchSpecies) {
  const rh: [number, number] = [rhFromWetBulb(sp.forcedF, sp.wetBulb[0]), rhFromWetBulb(sp.forcedF, sp.wetBulb[1])];
  const rhHatch = rhFromWetBulb(sp.forcedF, sp.wetBulbHatch);
  const daysLabel = sp.days[0] === sp.days[1] ? `${sp.days[0]} days` : `${sp.days[0]}–${sp.days[1]} days`;
  return { rh, rhHatch, daysLabel, lockdown: sp.stopTurning };
}
