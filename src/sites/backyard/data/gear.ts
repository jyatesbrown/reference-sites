import type { GearItem } from '../../../lib/types';

export const INCUBATOR_GEAR: GearItem[] = [
  { name: 'Forced-air incubator with automatic turner', why: 'A fan keeps temperature even across the tray; the turner handles the four-plus turns a day.', query: 'forced air egg incubator automatic turner' },
  { name: 'Separate calibrated thermometer and hygrometer', why: 'Built-in displays drift. Check against a second reading at egg height.', query: 'digital thermometer hygrometer incubator' },
  { name: 'Bright LED egg candler', why: 'To spot clears and quitters on the candling days.', query: 'LED egg candler' },
  { name: 'Brooder heat plate', why: 'Ready before hatch day; chicks need about 95 °F at their level the first week.', query: 'brooder heating plate chicks' },
];

export const hatchGear = (name: string): GearItem[] => [
  INCUBATOR_GEAR[0],
  INCUBATOR_GEAR[1],
  INCUBATOR_GEAR[2],
  { name: `Brooder setup for ${name.toLowerCase()} young`, why: 'Heat plate, shallow waterer with marbles or stones, and starter feed, set up a day before hatch.', query: `${name.toLowerCase()} brooder starter kit` },
];
