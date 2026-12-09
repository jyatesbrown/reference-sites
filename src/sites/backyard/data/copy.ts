import type { Faq } from '../../../lib/types';
import { hatchFacts, type HatchSpecies } from './hatch';

export function hatchFaq(sp: HatchSpecies): Faq[] {
  const f = hatchFacts(sp);
  const n = sp.plural;
  return [
    { q: `How long do ${n} take to hatch?`, a: `${f.daysLabel} at ${sp.forcedF} °F in a forced-air incubator (Mississippi State Extension). Cooler or unsteady temperatures make hatches late and uneven.` },
    { q: `What temperature should the incubator be for ${n}?`, a: `${sp.forcedF} °F with a fan, or ${sp.stillF[0]}–${sp.stillF[1]} °F at the top of the eggs in a still-air incubator.` },
    { q: `What humidity do ${n} need?`, a: `A wet bulb of ${sp.wetBulb[0]}–${sp.wetBulb[1]} °F (about ${f.rh[0]}–${f.rh[1]}% relative humidity) until day ${sp.stopTurning}, then about ${sp.wetBulbHatch} °F wet bulb (~${f.rhHatch}%) for the hatch.` },
    { q: `When do you stop turning ${n}?`, a: `After day ${sp.stopTurning}. From then until hatch is lockdown: no turning, higher humidity, lid closed.` },
  ];
}
