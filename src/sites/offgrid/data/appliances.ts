// Appliance power planning data. `source` says where each wattage range comes from:
//   vt     Virginia Cooperative Extension, "Estimating Appliance and Home Electronic Energy Use" (2901-9014, 2020)
//   cited  the sources in `refs` (shown on the page)
//   label  typical label ranges for the product type; the page tells the reader to check their own label
// Checked against the VT table on 2026-12-28: only ranges that match it exactly are marked vt.
// `use` is a planning default for daily run time, and `duty` the share of that time the appliance actually draws power.

import type { Source } from '../../../lib/types';

export type Kind = 'dc' | 'ac';

export interface Appliance {
  slug: string;
  name: string;
  /** Plural/phrase for headlines, e.g. "a 12V fridge". */
  phrase: string;
  kind: Kind;
  watts: [number, number];
  /** Planning default, watts. */
  typical: number;
  /** Hours per day switched on. */
  hours: number;
  /** Fraction of on-time actually drawing typical watts (compressors, thermostats). */
  duty: number;
  /** Starting surge multiple, for inverter sizing (AC motors and compressors). */
  surge: number;
  source: 'vt' | 'label' | 'cited';
  /** Sources for a `cited` range. */
  refs?: Source[];
  note: string;
  group: 'Kitchen' | 'Climate' | 'Electronics' | 'Water and lighting' | 'Household';
}

export const VT_SOURCE = {
  label: 'Virginia Cooperative Extension. Estimating appliance and home electronic energy use (2901-9014), 2020.',
  url: 'https://www.pubs.ext.vt.edu/content/pubs_ext_vt_edu/en/2901/2901-9014/2901-9014.html',
};

export const APPLIANCES: Appliance[] = [
  { slug: '12v-compressor-fridge', name: '12V compressor fridge', phrase: 'a 12V compressor fridge', kind: 'dc', watts: [35, 60], typical: 45, hours: 24, duty: 0.35, surge: 1, source: 'label', group: 'Kitchen', note: 'The compressor cycles on and off. In mild weather it may run a third of the time; in a hot van in summer, half or more. The duty cycle is the number that matters, not the label watts.' },
  { slug: 'microwave', name: 'Microwave', phrase: 'a microwave', kind: 'ac', watts: [750, 1100], typical: 1000, hours: 0.25, duty: 1, surge: 1.3, source: 'vt', group: 'Kitchen', note: 'The label "cooking power" is lower than what it draws from the outlet; a 700 W microwave often pulls 1,000–1,200 W. Counting inverter loss, a 1,000 W draw takes about 1,110 W and 93 A from a 12 V battery. Short use keeps daily energy small, but the inverter has to handle the full draw.' },
  { slug: 'coffee-maker', name: 'Drip coffee maker', phrase: 'a coffee maker', kind: 'ac', watts: [900, 1200], typical: 1000, hours: 0.25, duty: 1, surge: 1, source: 'vt', group: 'Kitchen', note: 'The warming plate keeps drawing power after brewing. Pour into a thermos and switch it off.' },
  { slug: 'electric-kettle', name: 'Electric kettle', phrase: 'an electric kettle', kind: 'ac', watts: [1000, 1500], typical: 1500, hours: 0.1, duty: 1, surge: 1, source: 'label', group: 'Kitchen', note: 'Very high draw for a few minutes. A 1,500 W kettle pulls about 1,670 W from the battery once inverter loss is counted, which is roughly 139 A at 12 V, so it needs a large inverter and heavy cable. Boil only what you need; a low-watt travel kettle (600–800 W) is easier on a small system.' },
  { slug: 'induction-cooktop', name: 'Induction cooktop (single burner)', phrase: 'an induction cooktop', kind: 'ac', watts: [1200, 1800], typical: 1500, hours: 0.5, duty: 0.7, surge: 1, source: 'label', group: 'Kitchen', note: 'Most portable burners top out at 1,800 W; lower power settings pulse the element, so average draw is below the maximum.' },
  { slug: 'toaster', name: 'Toaster', phrase: 'a toaster', kind: 'ac', watts: [800, 1400], typical: 1100, hours: 0.1, duty: 1, surge: 1, source: 'vt', group: 'Kitchen', note: 'Short run time, high draw.' },
  { slug: 'toaster-oven', name: 'Toaster oven', phrase: 'a toaster oven', kind: 'ac', watts: [1225, 1225], typical: 1225, hours: 0.3, duty: 0.8, surge: 1, source: 'vt', group: 'Kitchen', note: 'Thermostat cycling lowers the average after preheat.' },
  { slug: 'diesel-heater', name: 'Diesel air heater', phrase: 'a diesel heater', kind: 'dc', watts: [10, 40], typical: 25, hours: 8, duty: 1, surge: 1, source: 'label', group: 'Climate', note: 'Running draw is only the fan and pump. The glow plug pulls far more for the first few minutes of each start, so wire and fuse for the start-up current.' },
  { slug: 'portable-electric-heater', name: 'Portable electric heater', phrase: 'a space heater', kind: 'ac', watts: [750, 1500], typical: 1500, hours: 4, duty: 0.6, surge: 1, source: 'vt', group: 'Climate', note: 'Resistive heat is the most battery-hungry load you can run. Off grid, a fuel-fired heater almost always makes more sense.' },
  { slug: 'rv-air-conditioner', name: 'RV rooftop air conditioner (13,500 BTU)', phrase: 'an RV air conditioner', kind: 'ac', watts: [1150, 1500], typical: 1400, hours: 8, duty: 0.6, surge: 2.5, source: 'cited', group: 'Climate', refs: [
    { label: 'etrailer. Will the SoftStartUp run a 13.5K BTU AC on 15 amp shore power? (running current of a typical 13,500 BTU unit).', url: 'https://www.etrailer.com/question-867520.html', note: 'Gives 10–13 A running at about 115 V, which is 1,150–1,500 W.' },
    { label: 'Camping World. RV AC soft start benefits (generator size for a 13,500 BTU unit).', url: 'https://blog.campingworld.com/gear-and-accessories/rv-ac-soft-start/', note: 'Recommends a generator of at least 3,500 W without a soft starter.' },
  ], note: 'The compressor cycles with the thermostat, so 60% of an 8-hour day is a planning guess; on a hot afternoon it can run nonstop. Start-up current is several times the running draw, which is why a soft starter is the usual fix when the power source is a small generator, an inverter or a weak pedestal. This is the load that decides whether batteries alone can carry you; for most rigs they cannot, and the AC runs on shore power or a generator. The range is running amps times volts, which slightly overstates real watts because a compressor’s power factor is below 1, so energy figures here lean high.' },
  { slug: 'roof-vent-fan', name: '12V roof vent fan', phrase: 'a roof vent fan', kind: 'dc', watts: [5, 40], typical: 18, hours: 8, duty: 1, surge: 1, source: 'label', group: 'Climate', note: 'Draw rises steeply with speed; low speed often uses a quarter of high.' },
  { slug: 'ceiling-fan', name: 'Ceiling fan', phrase: 'a ceiling fan', kind: 'ac', watts: [65, 175], typical: 75, hours: 8, duty: 1, surge: 1.5, source: 'vt', group: 'Climate', note: 'DC-motor ceiling fans draw far less than the older AC figures here.' },
  { slug: 'dehumidifier', name: 'Dehumidifier', phrase: 'a dehumidifier', kind: 'ac', watts: [785, 785], typical: 785, hours: 6, duty: 0.6, surge: 2, source: 'vt', group: 'Climate', note: 'Compressor units have a start-up surge. Small Peltier units use far less but remove far less water.' },
  { slug: 'laptop', name: 'Laptop', phrase: 'a laptop', kind: 'ac', watts: [30, 65], typical: 50, hours: 4, duty: 0.7, surge: 1, source: 'label', group: 'Electronics', note: 'Virginia Extension lists 50 W for a laptop; most chargers are rated 45–65 W and draw less once the battery is full. A 12V or USB-C car charger skips the inverter and its 10–15% conversion loss.' },
  { slug: 'phone-charging', name: 'Phone charging', phrase: 'phone charging', kind: 'dc', watts: [5, 20], typical: 10, hours: 2, duty: 1, surge: 1, source: 'label', group: 'Electronics', note: 'About 15–25 Wh for a full charge of most phones.' },
  { slug: 'tv', name: 'Flat-screen TV', phrase: 'a TV', kind: 'ac', watts: [30, 120], typical: 60, hours: 3, duty: 1, surge: 1, source: 'label', group: 'Electronics', note: 'Virginia Extension lists 120 W for flat screens; modern 24–32 inch LED sets usually draw 30–60 W.' },
  { slug: 'satellite-internet-dish', name: 'Satellite internet dish', phrase: 'a satellite internet dish', kind: 'ac', watts: [25, 75], typical: 50, hours: 8, duty: 1, surge: 1, source: 'label', group: 'Electronics', note: 'Compact dishes draw less than standard ones; snow-melt modes add a lot. Check your model and run it from 12V where the maker supports it.' },
  { slug: 'cpap', name: 'CPAP machine', phrase: 'a CPAP', kind: 'dc', watts: [30, 60], typical: 40, hours: 8, duty: 1, surge: 1, source: 'label', group: 'Electronics', note: 'Turning off the heated humidifier cuts draw sharply. Many machines take a 12V adapter, skipping the inverter.' },
  { slug: 'led-lighting', name: 'LED lighting', phrase: 'LED lights', kind: 'dc', watts: [5, 30], typical: 15, hours: 5, duty: 1, surge: 1, source: 'label', group: 'Water and lighting', note: 'A whole van of LED puck lights rarely tops 20 W.' },
  { slug: '12v-water-pump', name: '12V water pump', phrase: 'a 12V water pump', kind: 'dc', watts: [40, 100], typical: 60, hours: 0.3, duty: 1, surge: 1.5, source: 'label', group: 'Water and lighting', note: 'Runs only while a tap is open, so daily energy is small even at high watts.' },
  { slug: 'well-pump', name: 'Deep well pump', phrase: 'a deep well pump', kind: 'ac', watts: [250, 1100], typical: 800, hours: 1, duty: 1, surge: 3, source: 'vt', group: 'Water and lighting', note: 'Submersible pumps can surge to three times running watts or more at start. Size the inverter to the surge, or use a soft-start pump.' },
  { slug: 'hair-dryer', name: 'Hair dryer', phrase: 'a hair dryer', kind: 'ac', watts: [1200, 1875], typical: 1500, hours: 0.15, duty: 1, surge: 1, source: 'vt', group: 'Household', note: 'Use the low setting; many travel dryers have a 600–800 W mode.' },
  { slug: 'vacuum-cleaner', name: 'Vacuum cleaner', phrase: 'a vacuum cleaner', kind: 'ac', watts: [1000, 1440], typical: 1200, hours: 0.2, duty: 1, surge: 2, source: 'vt', group: 'Household', note: 'Motor start surge. A cordless stick vacuum charged during peak sun is the easy fix.' },
  { slug: 'washing-machine', name: 'Washing machine', phrase: 'a washing machine', kind: 'ac', watts: [350, 500], typical: 450, hours: 1, duty: 0.8, surge: 2.5, source: 'vt', group: 'Household', note: 'Cold-water washes only; heating water electrically is a different (huge) load.' },
  { slug: 'electric-blanket', name: 'Electric blanket', phrase: 'an electric blanket', kind: 'ac', watts: [60, 100], typical: 80, hours: 8, duty: 0.5, surge: 1, source: 'vt', group: 'Household', note: 'Virginia Extension: 60 W single, 100 W double. 12V heated blankets skip the inverter.' },
];

/** Date the table was last checked against its sources. */
export const APPLIANCES_REVIEWED = '2026-12-28';

export const sourceName = (a: Appliance) => (a.source === 'vt' ? 'Virginia Cooperative Extension' : a.source === 'cited' ? 'Cited below' : 'Typical product labels');
export const sourceShort = (a: Appliance) => (a.source === 'vt' ? 'VCE' : a.source === 'cited' ? 'Cited' : 'Label');

export const GROUPS = ['Kitchen', 'Climate', 'Electronics', 'Water and lighting', 'Household'] as const;

/** Inverter efficiency used for AC loads drawn from a DC bank. */
export const INVERTER_EFF = 0.9;
/** Usable fraction of nominal capacity: LiFePO4 80%, lead-acid 50%. */
export const DOD = { lifepo4: 0.8, agm: 0.5, flooded: 0.5 };
export const NOMINAL_V = { 12: 12.8, 24: 25.6, 48: 51.2 } as const;

export function applianceMath(a: Appliance) {
  const dcWatts = a.kind === 'ac' ? a.typical / INVERTER_EFF : a.typical;
  const whDay = dcWatts * a.hours * a.duty;
  const amps12 = dcWatts / 12;
  const bank100 = 100 * 12.8 * DOD.lifepo4; // usable Wh in a 100 Ah 12 V LiFePO4
  const runHours = bank100 / (dcWatts * a.duty);
  const solarW = Math.ceil(whDay / (4 * 0.95 * 0.97 * 0.8) / 10) * 10; // 4 peak sun hours, MPPT, LiFePO4, 0.8 derate
  const inverterW = a.kind === 'ac' ? Math.ceil((a.watts[1] * 1.25) / 100) * 100 : 0;
  const surgeW = a.kind === 'ac' ? Math.round(a.watts[1] * a.surge) : 0;
  return { dcWatts, whDay, amps12, runHours, solarW, inverterW, surgeW, ahDay12: whDay / 12.8 };
}
