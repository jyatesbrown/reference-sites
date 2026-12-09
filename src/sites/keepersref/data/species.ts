import raw from './keepers.json';
import photos from './photos.json';
import type { GearItem } from '../../../lib/types';

export interface Stage {
  label: string; age: string; frequency: string; portion: string; diet: string; prey: string; supplements: string; notes: string; source: string;
}
export interface SubstrateDepth { name: string; depthIn: number; depthNote: string; rec: string; avoid: string; source: string }
export interface Species {
  key: string; slug: string; common: string; latin: string; group: 'lizard' | 'snake' | 'turtle';
  habitat: 'terrestrial' | 'arboreal' | 'semi-aquatic'; adultLength: number;
  lengthMultL: number; lengthMultD: number; lengthMultH: number; fergusonZone: 1 | 2 | 3 | 4 | null;
  temps: string; humidity: string; substrate: string; notes: string; stdSize: string;
  feeding: Stage[]; substrateDepth: SubstrateDepth | null;
}

export const SPECIES = raw.species as Species[];
export const ZONES = raw.zones as Record<string, string>;
export const PHOTOS = photos as Record<string, [string, string]>;
export const bySlug = (slug: string) => SPECIES.find((s) => s.slug === slug)!;

export const GROUP_LABEL = { lizard: 'Lizards', snake: 'Snakes', turtle: 'Tortoises and turtles' } as const;

/** Minimum enclosure in inches from adult length and the species multipliers (same formula as the calculator). */
export function minEnclosure(sp: Species) {
  const r = (n: number) => Math.round(n * 10) / 10;
  const L = r(sp.adultLength * sp.lengthMultL), D = r(sp.adultLength * sp.lengthMultD), H = r(sp.adultLength * sp.lengthMultH);
  return { L, D, H, gallons: Math.round((L * D * H) / 231) };
}

/** Parses a common size like "4 × 2 × 2 ft" or "36 × 18 × 18 in" into inches; null for pens, ponds and floor areas. */
export function stdInches(std: string): [number, number, number] | null {
  const m = std.match(/^(\d+(?:\.\d+)?) × (\d+(?:\.\d+)?) × (\d+(?:\.\d+)?) (ft|in)\b/);
  if (!m) return null;
  const k = m[4] === 'ft' ? 12 : 1;
  return [+m[1] * k, +m[2] * k, +m[3] * k];
}

/** How the common size compares with the formula minimum: 'fits', a list of short dimensions, or 'other' (not a box). */
export function stdFit(sp: Species): { fit: 'fits' | 'short' | 'other'; short: string[] } {
  const d = stdInches(sp.stdSize);
  if (!d) return { fit: 'other', short: [] };
  const e = minEnclosure(sp);
  const short = (['length', 'depth', 'height'] as const).filter((_, i) => d[i] < [e.L, e.D, e.H][i]);
  return { fit: short.length ? 'short' : 'fits', short: [...short] };
}

export function stdSentence(sp: Species): string {
  const f = stdFit(sp);
  if (f.fit === 'fits') return `The common standard size that meets it is ${sp.stdSize}.`;
  if (f.fit === 'short') return `Keepers often use ${sp.stdSize}, which is smaller than this minimum on ${f.short.length > 1 ? `${f.short.slice(0, -1).join(', ')} and ${f.short[f.short.length - 1]}` : f.short[0]}. Go bigger where you can.`;
  return `Common guidance for this species: ${sp.stdSize}.`;
}

/** Baines et al. (2016) UV-Tool zone ranges: [general UVI range in the gradient, max UVI at the basking spot]. */
export const ZONE_UVI: Record<number, [string, string]> = {
  1: ['0–0.7', '0.6–1.4'],
  2: ['0.7–1.0', '1.1–3.0'],
  3: ['1.0–2.6', '2.9–7.4'],
  4: ['2.6–3.5', '4.5–9.5'],
};

const UVB: Record<number, GearItem> = {
  1: { name: 'Low-output UVB (T5 HO 5–7% or a shade-method fixture)', why: 'Zone 1 animals need a gentle gradient they can retreat from.', query: 'T5 HO 6% UVB reptile fixture' },
  2: { name: 'T5 HO 6–7% UVB fixture', why: 'Zone 2 partial-sun baskers; mount over the warm end so there is a shaded retreat.', query: 'T5 HO 6% UVB reptile fixture' },
  3: { name: 'T5 HO 10–12% UVB fixture', why: 'Zone 3 open-sun baskers; aim for the basking UVI range below, measured with a meter.', query: 'T5 HO 12% UVB reptile fixture' },
  4: { name: 'T5 HO 12–14% UVB fixture', why: 'Zone 4 desert baskers need the highest output; distance matters as much as the bulb.', query: 'T5 HO 14% desert UVB fixture' },
};

/** Product types each species needs, from its own husbandry numbers. Generic types, never brands. */
export function gearFor(sp: Species): GearItem[] {
  const items: GearItem[] = [];
  const e = minEnclosure(sp);
  if (sp.habitat === 'semi-aquatic') {
    items.push({ name: `Tank or pond: ${sp.stdSize}`, why: 'Water depth and swimming length matter more than glass height.', query: `${sp.stdSize.split(' ')[0]} gallon turtle tank` });
    items.push({ name: 'Canister filter rated for 2–3× the water volume', why: 'Turtles produce heavy waste; over-size the filter.', query: 'canister filter turtle tank' });
    items.push({ name: 'Basking platform with a dry haul-out', why: `Needed to reach ${sp.temps.split('·')[1]?.trim() ?? 'basking temperatures'}.`, query: 'turtle basking platform above tank' });
  } else {
    const fit = stdFit(sp).fit;
    const dims = `${Math.ceil(e.L)} × ${Math.ceil(e.D)} × ${Math.ceil(e.H)}`;
    items.push({ name: `${sp.habitat === 'arboreal' ? 'Tall' : 'Front-opening'} enclosure, at least ${dims} in`, why: fit === 'fits' ? `Standard size that meets it: ${sp.stdSize}.` : 'Shop by the minimum above; check every dimension against the listing.', query: `${sp.habitat === 'arboreal' ? 'screen hybrid tall' : 'PVC front opening'} reptile enclosure ${fit === 'fits' ? sp.stdSize.split('(')[0].trim() : `${dims} inches`}` });
  }
  if (sp.fergusonZone) items.push(UVB[sp.fergusonZone]);
  if (sp.group === 'snake') items.push({ name: 'Radiant heat panel or deep heat projector', why: 'Overhead heat without visible light, for a warm-hide gradient.', query: 'reptile radiant heat panel' });
  else if (sp.habitat !== 'semi-aquatic') items.push({ name: 'Halogen basking flood', why: `Hits the basking target: ${sp.temps.split('·')[0].trim()}.`, query: 'halogen flood basking bulb reptile' });
  items.push({ name: 'Proportional (dimming or pulse) thermostat', why: 'Every heat source on a thermostat. Non-negotiable.', query: 'dimming thermostat reptile' });
  items.push({ name: 'Digital thermometer with probe, plus an infrared temperature gun', why: 'Probe for air, IR gun for the basking surface.', query: 'infrared thermometer gun reptile' });
  if (sp.fergusonZone && sp.fergusonZone >= 3) items.push({ name: 'Solarmeter 6.5 UV index meter', why: 'The only way to confirm the basking UVI below.', query: 'Solarmeter 6.5 UV index meter' });
  if (sp.substrateDepth) items.push({ name: `Substrate, ${sp.substrateDepth.depthIn}+ in deep`, why: sp.substrateDepth.rec, query: `${sp.substrateDepth.rec.split(/[,.]/)[0]} reptile substrate` });
  return items;
}
