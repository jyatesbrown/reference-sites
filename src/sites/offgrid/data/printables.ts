// Printables sold on Gumroad, shown as a "Get the printable" box at the end of each guide.
// Keyed by guide slug. A guide with no entry shows only the kit box.

export interface PrintableLink { title: string; text: string; href: string }

const STORE = 'https://jyatesbrown.gumroad.com/l/';

export const KIT: PrintableLink = {
  title: 'Camper Starter Kit, all four printables ($14)',
  text: 'The power planner, first tow checklist, budget sheet and hookup cheat sheet in one download. 13 pages, US Letter.',
  href: `${STORE}camper-starter-kit`,
};

export const GUIDE_PRINTABLES: Record<string, PrintableLink> = {
  'camper-living-cost-vs-rent': {
    title: 'Camper Living vs Rent, printable ($5)',
    text: 'This worksheet on paper: monthly cash outflow next to housing, an ownership-cost box and a 12-month tracker.',
    href: `${STORE}camper-living-vs-rent`,
  },
  'power-laptop-and-air-conditioner-in-a-camper': {
    title: 'Camper Power Planner, printable ($7)',
    text: 'Work out your own loads, batteries, solar and inverter with pencil and paper. 5 pages with example values and a worked day.',
    href: `${STORE}camper-power-planner`,
  },
  '30-amp-vs-50-amp-rv-power': {
    title: 'Hookup and Campsite Cheat Sheet, printable ($5)',
    text: 'The pedestal numbers, what can share a 30 amp hookup, and what to ask before you book. 2 pages for the glovebox.',
    href: `${STORE}hookup-campsite-cheat-sheet`,
  },
  'finding-affordable-campsites-near-work': {
    title: 'Hookup and Campsite Cheat Sheet, printable ($5)',
    text: 'The questions to ask a park, stay limits by type of site, and a form to compare three sites with the commute. 2 pages.',
    href: `${STORE}hookup-campsite-cheat-sheet`,
  },
};
