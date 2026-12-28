import type { Source, GearItem } from '../../../lib/types';
import { VT_SOURCE } from './appliances';

export const SRC: Record<string, Source> = {
  vt: VT_SOURCE,
  pvwatts: { label: 'NREL. PVWatts Calculator (solar production by location).', url: 'https://pvwatts.nrel.gov/', note: 'Use it for your own peak sun hours by month.' },
  nrelSolar: { label: 'NREL. Solar resource maps and data.', url: 'https://www.nrel.gov/gis/solar-resource-maps' },
  nec: { label: 'NFPA 70, National Electrical Code: Table 310.16 (ampacity, 60 °C column) and 240.4(D) (small conductors).', url: 'https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70', note: 'Free read-only access with an NFPA account.' },
  abyc: { label: 'ABYC E-11, AC and DC Electrical Systems on Boats: 3% and 10% voltage-drop limits and K = 10.75 for copper.', url: 'https://abycinc.org/page/standards', note: 'Paid standard; the formula is reproduced widely in marine wiring guides.' },
  census: { label: 'U.S. Census Bureau. 2024 American Community Survey 1-year estimates: median gross rent $1,487 (rent plus utilities).', url: 'https://www.census.gov/newsroom/press-releases/2025/acs-1-year-estimates.html' },
  eia: { label: 'U.S. Energy Information Administration. Electric Power Monthly, Table 5.6.A: average residential price, September 2026 (18.17¢/kWh U.S. average).', url: 'https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a' },
  blm: { label: 'Bureau of Land Management. Camping on public lands (dispersed camping stay limits).', url: 'https://www.blm.gov/programs/recreation/camping', note: 'Generally 14 days in any 28-day period; local rules vary.' },
  doeBatt: { label: 'U.S. Department of Energy. Batteries, charge controllers and inverters for small renewable systems.', url: 'https://www.energy.gov/energysaver/batteries-charge-controllers-and-inverters-small-renewable-electric-systems' },
};

export const GEAR: Record<string, GearItem[]> = {
  battery: [
    { name: '12V 100Ah LiFePO4 battery with built-in BMS', why: 'About 1,000 Wh usable at 80% depth of discharge; check the BMS continuous current against your inverter.', query: '12v 100ah lifepo4 battery bms' },
    { name: 'Battery monitor with shunt', why: 'Counts amp-hours in and out. Voltage alone is a poor fuel gauge for lithium.', query: 'battery monitor shunt 500a' },
    { name: 'Class T or MRBF fuse at the battery', why: 'Lithium banks can deliver thousands of amps into a short. The main fuse goes as close to the positive post as you can mount it.', query: 'class t fuse holder' },
    { name: 'Hydraulic lug crimper', why: 'Battery cables are only as good as their crimps.', query: 'hydraulic cable lug crimper' },
  ],
  solar: [
    { name: 'MPPT charge controller', why: 'Rated for your array watts at your battery voltage, with headroom on input volts for cold mornings.', query: 'mppt solar charge controller' },
    { name: 'Rigid monocrystalline panels', why: 'Cheaper per watt and cooler-running than flexible panels when you have the mounting space.', query: 'monocrystalline solar panel 200w' },
    { name: 'MC4 connectors and crimp tool', why: 'Make cable runs to length instead of stacking extension leads.', query: 'mc4 crimp tool kit' },
    { name: 'PV disconnect or breaker', why: 'Lets you isolate the array before working on the controller.', query: 'solar pv dc breaker' },
  ],
  wire: [
    { name: 'Tinned marine-grade copper cable', why: 'Fine strands survive vibration; tinning resists corrosion in damp vans and boats.', query: 'tinned marine battery cable' },
    { name: 'Ratcheting crimper and heat-shrink terminals', why: 'Sealed connections for the small-gauge runs.', query: 'ratcheting crimper heat shrink terminals' },
    { name: 'Blade fuse block with negative bus', why: 'One fused circuit per load, sized to protect the wire.', query: '12 circuit blade fuse block negative bus' },
    { name: 'Busbars', why: 'Clean common points for positive and negative instead of stacked lugs on the battery post.', query: 'marine busbar 250a' },
  ],
  inverter: [
    { name: 'Pure sine wave inverter', why: 'Runs motors, chargers and CPAPs without the buzz and heat a modified sine wave causes.', query: 'pure sine wave inverter' },
    { name: 'Inverter-charger', why: 'Adds shore or generator charging and pass-through in one box.', query: 'inverter charger pure sine' },
    { name: 'ANL fuse and holder', why: 'On the inverter cable, sized to the cable, not the inverter.', query: 'anl fuse holder' },
    { name: 'Soft starter for air conditioners', why: 'Cuts compressor start surge so a smaller inverter can run it.', query: 'rv air conditioner soft start' },
  ],
  runtime: [
    { name: 'Battery monitor with shunt', why: 'Shows the run time actually left, based on current draw.', query: 'battery monitor shunt' },
    { name: '12V to USB-C PD charger', why: 'Charges laptops from DC and skips inverter losses.', query: '12v usb c pd car charger 100w' },
    { name: 'Low-voltage disconnect', why: 'Protects lead-acid banks from being drained past 50%.', query: 'low voltage disconnect 12v' },
  ],
};

// Camper-specific gear for the gear page and guides.
GEAR.shore = [
  { name: '30 amp surge protector or EMS', why: 'Sits between the pedestal and your cord. An EMS also cuts power on low voltage or miswired outlets, the faults that kill air conditioners and converters.', query: '30 amp rv surge protector ems' },
  { name: '30A to 15A and 50A to 30A adapters', why: 'Lets you plug into a house outlet or a 50 A pedestal. The adapter never adds capacity; you are limited to the smaller of the two.', query: 'rv dogbone adapter 30a 50a 15a' },
  { name: '30 amp extension cord', why: 'Pedestals are not always where you park. Use a 10 AWG cord rated for 30 A, not a household extension cord.', query: '30 amp rv extension cord 25 ft' },
  { name: 'Plug-in watt meter', why: 'Measures what an appliance actually draws, so you can replace the planning figures here with your own.', query: 'plug in watt meter kill a watt' },
];
GEAR.charging = [
  { name: 'Portable power station (LiFePO4)', why: 'A battery, inverter and charger in one box. The simplest start if you are not ready to wire a system, but check the inverter rating against your biggest load.', query: 'lifepo4 portable power station' },
  { name: 'DC-DC charger', why: 'Charges a house battery from the tow vehicle or van alternator while you drive, without overloading a modern smart alternator.', query: 'dc to dc battery charger 12v 30a' },
  { name: 'Lithium-compatible converter or charger', why: 'Many older RV converters charge at lead-acid voltages. A LiFePO4 profile charges a lithium bank fully and safely on shore power.', query: 'rv converter charger lithium lifepo4' },
];

export const applianceGear = (kind: 'dc' | 'ac'): GearItem[] => kind === 'ac'
  ? [GEAR.inverter[0], GEAR.battery[0], GEAR.battery[1]]
  : [GEAR.wire[2], GEAR.battery[0], GEAR.battery[1]];

import type { Faq } from '../../../lib/types';
import { applianceMath, sourceName, type Appliance } from './appliances';

const r = (n: number) => Math.round(n).toLocaleString('en-US');
export const wattsLabel = (a: Appliance) => (a.watts[0] === a.watts[1] ? `${r(a.watts[0])} W` : `${r(a.watts[0])}–${r(a.watts[1])} W`);
export const runLabel = (h: number) => (h >= 48 ? `${(h / 24).toFixed(1)} days` : h >= 1 ? `${h.toFixed(1)} hours` : `${Math.round(h * 60)} minutes`);

/** Battery current at the top of the rated range, for wire and fuse sizing. */
export const maxAmps = (a: Appliance) => (a.kind === 'ac' ? a.watts[1] / 0.9 : a.watts[1]) / 12;

export function applianceFaq(a: Appliance): Faq[] {
  const m = applianceMath(a);
  const lower = a.name.charAt(0).toLowerCase() + a.name.slice(1);
  const out: Faq[] = [
    { q: `How many watts does ${a.phrase} use?`, a: `Usually ${wattsLabel(a)} (${a.source === 'cited' ? 'see the sources on this page' : sourceName(a)}). Planning figure: ${r(a.typical)} W. Your own label or a plug-in meter is the better number.` },
    { q: `How long will a 100Ah battery run ${a.phrase}?`, a: `About ${runLabel(m.runHours)} on a 12 V 100 Ah LiFePO4 battery (roughly 1,020 Wh usable)${a.kind === 'ac' ? ', after 10% inverter loss' : ''}${a.duty < 1 ? `. That is clock time with it drawing power about ${Math.round(a.duty * 100)}% of the time; running nonstop it would last about ${runLabel(m.runHours * a.duty)}` : ''}.` },
    { q: `How many amps does ${a.phrase} draw on 12V?`, a: `About ${m.amps12.toFixed(1)} A from a 12 V battery${a.kind === 'ac' ? `. That is ${r(a.typical)} W on the AC side, which takes about ${r(m.dcWatts)} W from the battery once the inverter's 10% loss is counted` : ` at ${r(a.typical)} W`}. That is a planning figure. For wire and fuses, size for the top of the range (about ${maxAmps(a).toFixed(0)} A at ${r(a.watts[1])} W${a.kind === 'ac' ? ' through the inverter' : ''}), or the inverter's or appliance's maximum DC input current if the maker lists it.` },
  ];
  if (a.kind === 'ac') out.push({ q: `What size inverter for ${a.phrase}?`, a: `At least ${r(m.inverterW)} W continuous (the top of its range plus 25%)${m.surgeW > a.watts[1] ? `, with surge capacity of about ${r(m.surgeW)} W for start-up` : ''}. Pure sine wave.` });
  out.push({ q: `How much solar does ${lower} need?`, a: `At ${r(m.whDay)} Wh a day (${a.hours} h × ${Math.round(a.duty * 100)}% duty), about ${r(m.solarW)} W of panels with 4 peak sun hours and an MPPT controller.` });
  return out;
}
