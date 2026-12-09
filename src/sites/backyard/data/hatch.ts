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
}

export const MSU_URL = 'https://extension.msstate.edu/agriculture/livestock/poultry/important-incubation-factors';
export const OSU_URL = 'https://extension.okstate.edu/fact-sheets/artificial-incubation.html';

export const HATCH: HatchSpecies[] = [
  { slug: 'chicken', name: 'Chicken', plural: 'chicken eggs', days: [21, 21], forcedF: 100, stillF: [102, 103], wetBulb: [85, 87], wetBulbHatch: 90, stopTurning: 18, photo: 'chicken', note: 'Bantam eggs often pip half a day to a day early. Eggs stored more than a week before setting can run a day late.' },
  { slug: 'duck', name: 'Duck', plural: 'duck eggs', days: [28, 28], forcedF: 100, stillF: [102, 103], wetBulb: [85, 86], wetBulbHatch: 90, stopTurning: 25, photo: 'duck', note: 'Applies to Mallard-derived breeds such as Pekin, Runner, Rouen and Khaki Campbell. Muscovies take about a week longer.' },
  { slug: 'muscovy-duck', name: 'Muscovy duck', plural: 'Muscovy duck eggs', days: [35, 37], forcedF: 100, stillF: [102, 103], wetBulb: [85, 86], wetBulbHatch: 90, stopTurning: 31, photo: 'muscovy', note: 'Muscovies are a separate species from Mallard-type ducks and need the longest incubation of common poultry.' },
  { slug: 'turkey', name: 'Turkey', plural: 'turkey eggs', days: [28, 28], forcedF: 99, stillF: [101, 102], wetBulb: [84, 86], wetBulbHatch: 90, stopTurning: 25, photo: 'turkey', note: 'Turkeys run about a degree cooler than chickens in a forced-air incubator.' },
  { slug: 'guinea-fowl', name: 'Guinea fowl', plural: 'guinea fowl eggs', days: [28, 28], forcedF: 100, stillF: [102, 103], wetBulb: [85, 87], wetBulbHatch: 90, stopTurning: 25, photo: 'guinea', note: 'Guinea shells are thick and hard; keets often take longer from pip to hatch than chicks.' },
  { slug: 'coturnix-quail', name: 'Coturnix quail', plural: 'Coturnix quail eggs', days: [17, 17], forcedF: 100, stillF: [102, 103], wetBulb: [85, 86], wetBulbHatch: 90, stopTurning: 15, photo: 'coturnix', note: 'Japanese (Coturnix) quail only. Bobwhite quail take about a week longer.' },
  { slug: 'goose', name: 'Goose', plural: 'goose eggs', days: [28, 34], forcedF: 99, stillF: [101, 102], wetBulb: [86, 88], wetBulbHatch: 90, stopTurning: 25, photo: 'goose', note: 'Period varies by breed: lighter breeds near 28 days, heavy breeds such as Toulouse and Embden up to 34.' },
  { slug: 'pheasant', name: 'Pheasant', plural: 'pheasant eggs', days: [23, 28], forcedF: 100, stillF: [102, 103], wetBulb: [86, 88], wetBulbHatch: 92, stopTurning: 21, photo: 'pheasant', note: 'Ring-necked pheasants hatch near 23–24 days; some ornamental species take longer.' },
  { slug: 'peafowl', name: 'Peafowl', plural: 'peafowl eggs', days: [28, 30], forcedF: 99, stillF: [101, 102], wetBulb: [84, 86], wetBulbHatch: 90, stopTurning: 25, photo: 'peafowl', note: 'Large eggs with thick shells; keep the hatch humidity up and give chicks time.' },
  { slug: 'bobwhite-quail', name: 'Bobwhite quail', plural: 'bobwhite quail eggs', days: [23, 24], forcedF: 100, stillF: [102, 103], wetBulb: [84, 87], wetBulbHatch: 90, stopTurning: 20, note: 'Northern bobwhite. Check state rules before hatching or releasing native game birds.' },
  { slug: 'chukar', name: 'Chukar partridge', plural: 'chukar eggs', days: [23, 24], forcedF: 100, stillF: [102, 103], wetBulb: [81, 83], wetBulbHatch: 90, stopTurning: 20, note: 'Chukars want the driest incubation in the table.' },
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
