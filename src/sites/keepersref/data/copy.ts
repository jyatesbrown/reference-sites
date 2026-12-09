import type { Faq, Source } from '../../../lib/types';
import { minEnclosure, ZONE_UVI, ZONES, type Species, stdSentence } from './species';

export const CORE_SOURCES: Record<string, Source> = {
  baines: { label: 'Baines, F.M. et al. (2016). How much UV-B does my reptile need? The UV-Tool. Journal of Zoo and Aquarium Research 4(1), 42–63.', url: 'https://doi.org/10.19227/jzar.v4i1.150', note: 'Peer-reviewed, open access. Source of Ferguson zone assignments and UVI ranges.' },
  ferguson: { label: 'Ferguson, G.W., Brinker, A.M., Gehrmann, W.H. et al. (2010). Voluntary exposure of some western-hemisphere snake and lizard species to ultraviolet-B radiation in the field: how much ultraviolet-B should a lizard or snake receive in captivity? Zoo Biology 29(3), 317–334.', url: 'https://doi.org/10.1002/zoo.20255', note: 'Peer-reviewed field study behind the four-zone UVB system.' },
  wunderlich: { label: 'Wunderlich, S., Griffiths, T. & Baines, F. (2024). UVB-emitting LEDs for reptile lighting: identifying the risks of nonsolar UV spectra. Zoo Biology 43(1), 61–74.', url: 'https://doi.org/10.1002/zoo.21806', note: 'Why this reference recommends T5 fluorescent UVB over UVB-LEDs.' },
  biaza: { label: 'BIAZA Reptile and Amphibian Working Group. UV-Tool microhabitat database.', url: 'https://www.biaza.org.uk/', note: 'Institutional. Enclosure-sizing practice in the zoo sector.' },
  reptifiles: { label: 'ReptiFiles species care guides (M. Healey).', url: 'https://reptifiles.com/', note: 'Specialist practitioner reference; cites primary literature per species. Temperatures and humidity cross-checked here.' },
};

const SOURCE_URLS: [RegExp, string][] = [
  [/NC State/i, 'https://hospital.cvm.ncsu.edu/'],
  [/ReptiFiles/i, 'https://reptifiles.com/'],
  [/Zilla/i, 'https://zillarules.com/'],
];

export function sourcesFor(sp: Species): Source[] {
  const stageSources = [...new Set(sp.feeding.map((s) => s.source))].map((label) => ({
    label: `Feeding: ${label}`,
    url: SOURCE_URLS.find(([re]) => re.test(label))?.[1],
  }));
  const list: Source[] = [];
  if (sp.fergusonZone) list.push(CORE_SOURCES.baines, CORE_SOURCES.ferguson);
  list.push(CORE_SOURCES.biaza, CORE_SOURCES.reptifiles, ...stageSources);
  if (sp.substrateDepth) list.push({ label: `Substrate: ${sp.substrateDepth.source}` });
  return list;
}

export function faqFor(sp: Species): Faq[] {
  const e = minEnclosure(sp);
  const name = sp.common.toLowerCase();
  const adult = sp.feeding[sp.feeding.length - 1];
  const out: Faq[] = [
    { q: `What size enclosure does an adult ${name} need?`, a: `At least ${e.L} × ${e.D} × ${e.H} inches for a ${sp.adultLength}-inch adult; ${stdSentence(sp).charAt(0).toLowerCase()}${stdSentence(sp).slice(1, -1)}. Bigger is better as long as the heat and UVB gradient still reach the far end.` },
    { q: `How often should you feed an adult ${name}?`, a: `${adult.frequency}. Portion: ${adult.portion.charAt(0).toLowerCase()}${adult.portion.slice(1)}.` },
    { q: `What temperatures does a ${name} need?`, a: `${sp.temps}. Humidity: ${sp.humidity}.` },
  ];
  if (sp.fergusonZone) {
    const [gen, bask] = ZONE_UVI[sp.fergusonZone];
    out.push({ q: `What UVB does a ${name} need?`, a: `It's a ${ZONES[sp.fergusonZone]}. Aim for a UV index of ${bask} at the basking spot and ${gen} across the rest of the gradient (Baines et al. 2016). Measure it with a UV index meter rather than trusting the bulb percentage.` });
  }
  if (sp.substrateDepth) out.push({ q: `How deep should ${name} substrate be?`, a: `${sp.substrateDepth.depthNote} Good choices: ${sp.substrateDepth.rec}` });
  return out;
}
