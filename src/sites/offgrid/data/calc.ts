import { APPLIANCES, DOD, INVERTER_EFF, NOMINAL_V } from './appliances';
import wire from './wire.json';

const pick = (slugs: string[]) => APPLIANCES.filter((a) => slugs.includes(a.slug)).map(({ slug, name, kind, watts, typical, hours, duty, surge }) => ({ slug, name, kind, watts, typical, hours, duty, surge }));

export const VAN = ['12v-compressor-fridge', 'led-lighting', 'roof-vent-fan', 'laptop', 'phone-charging', '12v-water-pump', 'diesel-heater', 'cpap', 'satellite-internet-dish', 'tv', 'induction-cooktop', 'coffee-maker', 'microwave', 'electric-kettle', 'hair-dryer'];
export const AC_SURGE = ['microwave', 'coffee-maker', 'electric-kettle', 'induction-cooktop', 'toaster', 'hair-dryer', 'vacuum-cleaner', 'well-pump', 'washing-machine', 'dehumidifier', 'ceiling-fan', 'laptop', 'tv', 'portable-electric-heater'];

export const COMMON = { dod: DOD, nominal: NOMINAL_V, inv: INVERTER_EFF };
export const loadData = (slugs: string[], start: string[]) => ({ ...COMMON, presets: pick(slugs), start });

// Ampacity: NEC Table 310.16, 60 °C copper column; 18 and 16 AWG limited by NEC 240.4(D).
export const AMPACITY: Record<string, number> = { '18': 7, '16': 10, '14': 15, '12': 20, '10': 30, '8': 40, '6': 55, '4': 70, '2': 95, '1': 110, '1/0': 125, '2/0': 145, '3/0': 165, '4/0': 195 };
export const AWG = wire.AWG_TABLE as { awg: string; cm: number }[];
export const K_COPPER = 10.75;
/** Max one-way length in feet for a gauge at a current, system voltage and allowed drop fraction. */
export const maxRun = (cm: number, amps: number, v: number, drop: number) => (cm * v * drop) / (K_COPPER * amps * 2);

/** Run time label for a 12 V LiFePO4 bank of `ah` at a steady draw of `w` watts. */
export function runTime12(ah: number, w: number) {
  const h = (ah * 12.8 * 0.8) / w;
  return h >= 48 ? `${(h / 24).toFixed(1)} d` : `${h.toFixed(1)} h`;
}
