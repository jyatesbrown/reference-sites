import type { Source } from '../../../lib/types';

export const SRC: Record<string, Source> = {
  psu: { label: 'Penn State Extension. Small-scale poultry housing.', url: 'https://extension.psu.edu/small-scale-poultry-housing', note: 'Floor and run space per bird, nest and roost space.' },
  usu: { label: 'Utah State University Extension. Housing backyard chickens.', url: 'https://extension.usu.edu/poultry/research/housing-backyard-chickens', note: 'Coop floor space, nest boxes, perch spacing.' },
  aces: { label: 'Alabama Cooperative Extension System. Feeding the laying hen (ANR-2913).', url: 'https://www.aces.edu/blog/topics/farming/backyard-small-poultry-flock-management-series-feeding-the-laying-hen/', note: 'A laying hen eats 100–150 g (about 0.25 lb) of feed per day.' },
  wisc: { label: 'University of Wisconsin–Madison Extension. Life cycle of a laying hen.', url: 'https://livestock.extension.wisc.edu/articles/life-cycle-of-a-laying-hen', note: 'First eggs at 18–22 weeks; 14–16 hours of light; flocks produce for 3–4 years.' },
  osu: { label: 'Hermes, J. Why did my chickens stop laying? (PNW 565). Oregon State University Extension.', url: 'https://extension.oregonstate.edu/catalog/pnw-565-why-did-my-chickens-stop-laying', note: 'Peak near 35 weeks, decline after 2–3 years, day length above 12 hours.' },
  msu: { label: 'Mississippi State University Extension. Important incubation factors.', url: 'https://extension.msstate.edu/agriculture/livestock/poultry/important-incubation-factors', note: 'Incubation period, temperature, wet-bulb humidity and last turning day by species.' },
  okstate: { label: 'Berry, J.G. Artificial incubation. Oklahoma State University Extension.', url: 'https://extension.okstate.edu/fact-sheets/artificial-incubation.html', note: 'Turn at least four times a day; stop one to three days before hatch.' },
};

/** Coop space per bird, sq ft. `min` = extension minimum (Penn State Table 1); `room` = roomier backyard target. */
export const COOP = {
  bantam: { label: 'Bantam', example: 'Silkie, Sebright, Dutch', min: { indoor: 1, run: 4 }, room: { indoor: 2, indoorCold: 3, run: 6 }, roostIn: 4 },
  layer: { label: 'Standard laying hen', example: 'Leghorn, Australorp, sex-link, Rhode Island Red', min: { indoor: 1.5, run: 8 }, room: { indoor: 4, indoorCold: 6, run: 10 }, roostIn: 6 },
  large: { label: 'Large or heavy breed', example: 'Brahma, Jersey Giant, Cochin, Orpington', min: { indoor: 2, run: 10 }, room: { indoor: 5, indoorCold: 7, run: 12 }, roostIn: 10 },
} as const;

/** Penn State: 2 nests for the first 4 hens, then 1 more for every 4 additional hens. */
export const nestsFor = (hens: number) => (hens <= 0 ? 0 : hens <= 4 ? Math.min(2, hens) : 2 + Math.ceil((hens - 4) / 4));

export const FOOTPRINTS: [number, number][] = [[3, 4], [4, 4], [4, 6], [4, 8], [6, 8], [6, 10], [8, 8], [8, 10], [8, 12], [10, 10], [10, 12], [12, 12], [12, 16], [16, 16]];

/** Typical eggs per hen per year at peak, by breed group. Planning figures; individual birds vary widely. */
export const BREEDS = [
  { key: 'high', label: 'Production layers', eggs: 270, examples: 'Leghorn, ISA Brown, Golden Comet and other sex-links' },
  { key: 'good', label: 'Good dual-purpose layers', eggs: 250, examples: 'Australorp, Plymouth Rock, Rhode Island Red, Delaware' },
  { key: 'moderate', label: 'Moderate layers', eggs: 200, examples: 'Orpington, Wyandotte, Sussex, Dominique' },
  { key: 'heritage', label: 'Heritage and heavy breeds', eggs: 150, examples: 'Brahma, Cochin, Buckeye, Java' },
  { key: 'bantam', label: 'Bantams (small eggs)', eggs: 150, examples: 'Bantam Cochin, Dutch, Serama' },
  { key: 'ornamental', label: 'Ornamental breeds', eggs: 100, examples: 'Polish, Silkie, Frizzle, Sebright' },
];

/** Production relative to the first laying year. Pattern from extension guidance (peak in year 1, decline from year 2–3). */
export const AGE = [
  { key: 'pullet', label: 'Under 18 weeks', mult: 0 },
  { key: 'y1', label: 'First laying year', mult: 1 },
  { key: 'y2', label: 'Second year', mult: 0.85 },
  { key: 'y3', label: 'Third year', mult: 0.7 },
  { key: 'y4', label: 'Fourth year and older', mult: 0.55 },
];

/** Seasonal factor without added light (northern U.S. day lengths). With 14–16 h of light, fall and winter hold near summer levels. */
export const SEASON = [
  { key: 'spring', label: 'Spring', mult: 1.1 },
  { key: 'summer', label: 'Summer', mult: 1.0 },
  { key: 'fall', label: 'Fall', mult: 0.7 },
  { key: 'winter', label: 'Winter', mult: 0.45 },
];

/** Feed per bird per day, lb. Layer adult figure from ACES; the rest are planning estimates scaled to body size and growth stage. */
export const FEED = {
  layer: { label: 'Standard hen', chick: 0.05, pullet: 0.17, adult: 0.25, molt: 0.27 },
  bantam: { label: 'Bantam', chick: 0.03, pullet: 0.08, adult: 0.12, molt: 0.13 },
  heavy: { label: 'Large or heavy breed', chick: 0.06, pullet: 0.2, adult: 0.32, molt: 0.34 },
  rooster: { label: 'Rooster', chick: 0.05, pullet: 0.18, adult: 0.28, molt: 0.29 },
} as const;

export const STAGE = {
  chick: { label: 'Chicks, 0–8 weeks', note: 'Chick starter, 18–20% protein, free choice. Intake climbs every week.' },
  pullet: { label: 'Pullets, 8–18 weeks', note: 'Grower feed around 16% protein. Switch to layer feed at the first egg, not before; extra calcium harms growing birds.' },
  adult: { label: 'Laying hens, 18+ weeks', note: 'Layer feed, 16–18% protein with calcium. Offer crushed oyster shell on the side.' },
  molt: { label: 'Molting', note: 'Feathers are protein. Many keepers switch to an 18–20% feed during molt and lighten treats.' },
} as const;
