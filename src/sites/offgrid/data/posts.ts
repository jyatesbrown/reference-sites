// Guides: plain-language posts for people living in or setting up a camper, van or small boat.
// Each one ends in the calculators. Figures come from the appliance table (applianceMath), so a change
// to the table flows through. Text is inline markdown (see lib/md.ts): **bold**, [link](/path/), `code`.
import type { Faq, GearItem, Source } from '../../../lib/types';
import { APPLIANCES, applianceMath, INVERTER_EFF } from './appliances';
import { GEAR, SRC } from './copy';

export type Block =
  | { p: string }
  | { ul: string[] }
  | { ol: string[] }
  | { callout: string }
  | { table: { head: string[]; rows: string[][]; num?: number[] } };

export interface Section { h: string; blocks: Block[] }

export interface Post {
  slug: string;
  h1: string;
  title: string;
  description: string;
  blurb: string;
  lede: string;
  published: string;
  updated: string;
  sections: Section[];
  /** Calculator slugs to link at the end. */
  tools: string[];
  /** Appliance slugs to link in the sidebar. */
  appliances: string[];
  gear: GearItem[];
  gearTitle: string;
  sources: Source[];
  faq?: Faq[];
}

const r = (n: number) => Math.round(n).toLocaleString('en-US');
const app = (slug: string) => { const a = APPLIANCES.find((x) => x.slug === slug)!; return { a, m: applianceMath(a) }; };

const ac = app('rv-air-conditioner');
const laptop = app('laptop');
const fridge = app('12v-compressor-fridge');
const fan = app('roof-vent-fan');
const lights = app('led-lighting');
const phone = app('phone-charging');
const micro = app('microwave');
const kettle = app('electric-kettle');
const coffee = app('coffee-maker');
const heater = app('portable-electric-heater');
const hair = app('hair-dryer');

const USABLE_100AH = 100 * 12.8 * 0.8; // Wh
const RENT = 1487; // Census ACS 2024 median gross rent
const CENTS = 18.17; // EIA U.S. average residential, Sept 2026

// Shore-power AC energy skips the inverter.
const acShoreWh = ac.a.typical * ac.a.hours * ac.a.duty;
const smallDailyWh = fridge.m.whDay + laptop.m.whDay + fan.m.whDay + lights.m.whDay + phone.m.whDay;
const monthKwh = Math.round(((acShoreWh + smallDailyWh + micro.m.whDay * INVERTER_EFF) * 30) / 1000);
const electric = Math.round((monthKwh * CENTS) / 100);
// Same loads with the AC switched on all day at the same 60% duty.
const monthKwh24 = Math.round(((acShoreWh * (24 / ac.a.hours) + smallDailyWh + micro.m.whDay * INVERTER_EFF) * 30) / 1000);
const electric24 = Math.round((monthKwh24 * CENTS) / 100);
const example = [
  ['Site, monthly rate', 650],
  ['Electricity, metered', electric],
  ['Propane (stove, water heater)', 25],
  ['Camper insurance and registration', 40],
  ['Maintenance set-aside (tires, roof sealant, bearings)', 60],
  ['Phone plan with hotspot', 55],
  ['Laundry', 25],
  ['Mail forwarding service', 15],
] as const;
const exampleTotal = example.reduce((s, [, v]) => s + v, 0);

const baseLoads = smallDailyWh;
const withAc = baseLoads + ac.m.whDay;
const banksForAc = ac.m.whDay / USABLE_100AH;
const solarFor = (wh: number) => Math.ceil(wh / (4 * 0.95 * 0.97 * 0.8) / 10) * 10;

export const POSTS: Post[] = [
  {
    slug: 'camper-living-cost-vs-rent',
    h1: 'Camper living vs rent: a monthly cost worksheet',
    title: 'Camper Living vs Rent: Monthly Cost Worksheet',
    description: `What a month in a camper really costs, line by line, against the $${r(RENT)} U.S. median rent. Site fees, metered power, propane, insurance and the costs people forget.`,
    blurb: 'Line-by-line monthly costs of camper living against median rent.',
    lede: `The U.S. median gross rent, rent plus utilities, was $${r(RENT)} a month in 2024. A camper parked at a monthly site can come in well under that, or end up costing more. The difference is in a handful of lines you can price yourself before you commit.`,
    published: '2026-12-28',
    updated: '2026-12-28',
    sections: [
      {
        h: 'The lines that make up a month',
        blocks: [
          { p: 'Rent bundles a lot into one payment. Living in a camper splits it back out. These are the lines to price, roughly in order of size for someone staying put near work:' },
          { table: { head: ['Line', 'What drives it', 'How to price it'], rows: [
            ['Site fee', 'Nightly, weekly or monthly rate; season; hookups', 'Call parks and ask for the monthly rate. It is usually far below 30 nights at the nightly price.'],
            ['Electricity', 'Air conditioning and electric heat, mostly', 'Ask whether monthly stays are metered and at what rate. Estimate kWh from your loads (below).'],
            ['Propane', 'Furnace, water heater, stove', 'Refill price per gallon or per tank swap, times how often you refill.'],
            ['Insurance and registration', 'Value of the camper, your state', 'Get a quote. Full-time use can need a different policy than weekend use.'],
            ['Maintenance', 'Tires, roof sealant, bearings, appliances', 'Set aside a fixed amount each month.'],
            ['Internet and phone', 'Hotspot data, park Wi-Fi, satellite', 'Use your real plan; park Wi-Fi is rarely enough for remote work.'],
            ['Laundry, showers, dump fees', 'Park amenities', 'Ask what is included in the site fee.'],
            ['Mail', 'Need for a fixed address', 'A mail forwarding service, a PO box or a friend’s address.'],
          ] } },
          { p: 'Two lines sit outside the monthly bill but still count: the camper itself (loan payment or the value it loses each year) and the vehicle that tows it. Rent has no equivalent, so add them if you are buying the camper to save money.' },
        ],
      },
      {
        h: 'A worked example',
        blocks: [
          { callout: 'The inputs below are placeholders to show the math, not averages. Replace each one with a real quote for your area.' },
          { table: { head: ['Line', 'Example per month'], num: [1], rows: [...example.map(([k, v]) => [k, `$${r(v)}`]), ['**Total**', `**$${r(exampleTotal)}**`]] } },
          { p: `The electricity line is the one people guess wrong, so it is worked out here rather than assumed. A 13,500 BTU rooftop air conditioner at about ${r(ac.a.typical)} W, running 60% of an 8-hour day, uses about ${r(acShoreWh / 1000 * 10) / 10} kWh a day on shore power. A 12V fridge, laptop, roof fan, lights and phone add about ${r(smallDailyWh)} Wh. With a little microwave use that is roughly ${monthKwh} kWh a month, or about $${electric} at the U.S. average residential price of ${CENTS}¢ per kWh. Leave the AC on around the clock at the same 60% duty and it comes to about ${monthKwh24} kWh, or $${electric24}. These figures multiply running amps by volts, which slightly overstates an AC compressor's real watts, so treat them as an upper estimate.` },
          { p: `In this example the month comes to $${r(exampleTotal)}, against $${r(RENT)} for median rent. The gap is real, but it is smaller than the site fee alone suggests, and a nightly-rate park or a move every week can erase it.` },
        ],
      },
      {
        h: 'Where it stops being cheaper',
        blocks: [
          { ul: [
            '**Moving often.** Nightly rates and fuel for towing add up fast. Staying at one monthly site is where the savings are.',
            '**Financing a new trailer.** A loan payment plus depreciation can match a rent check on its own.',
            '**Peak season.** Monthly rates in popular areas rise in winter or summer, and some parks stop offering them.',
            '**A storage unit.** If the stuff that does not fit goes into storage, add that bill.',
            '**Running the AC off a generator.** Fuel for a generator costs far more per kWh than shore power.',
          ] },
        ],
      },
      {
        h: 'Before you commit',
        blocks: [
          { ul: [
            'Ask each park about minimum stays, electricity metering, rules on the age of the camper, and whether mail is accepted.',
            'Check local rules. Some towns limit living in an RV outside a licensed park.',
            'Size the power side before you rely on it. The [battery calculator](/battery-sizing/) and [solar calculator](/solar-sizing/) show what it takes to cover your loads on days without hookups.',
          ] },
        ],
      },
    ],
    tools: ['battery-sizing', 'solar-sizing', 'run-time'],
    appliances: ['rv-air-conditioner', '12v-compressor-fridge', 'laptop', 'microwave'],
    gear: [GEAR.shore[0], GEAR.shore[3], GEAR.battery[1]],
    gearTitle: 'Worth having from day one',
    sources: [SRC.census, SRC.eia, ...(ac.a.refs ?? [])],
    faq: [
      { q: 'Is living in a camper cheaper than renting?', a: `It can be. The 2024 U.S. median gross rent was $${r(RENT)} a month. A camper at one monthly site with modest power use often costs less, but frequent moves, nightly rates, a trailer loan or generator use can close the gap.` },
      { q: 'How much does electricity cost in a camper per month?', a: `Mostly it depends on air conditioning. Running a 13,500 BTU unit part of the day plus a fridge, laptop and lights is roughly ${monthKwh} kWh a month, about $${electric} at the U.S. average price of ${CENTS}¢ per kWh. Metered rates at parks vary.` },
    ],
  },
  {
    slug: 'power-laptop-and-air-conditioner-in-a-camper',
    h1: 'How much power to run a laptop and air conditioner in a camper',
    title: 'Power for a Laptop and AC in a Camper',
    description: 'What a laptop, fridge and 13,500 BTU air conditioner draw in a camper, how many batteries and solar watts each needs, and why AC usually runs on shore power.',
    blurb: 'Battery, solar and inverter needs for remote work plus air conditioning.',
    lede: 'Working from a camper means two very different loads. The laptop, fridge, lights and fan are small and easy to run from batteries. The air conditioner is a different scale entirely. Size them separately and the decisions get simple.',
    published: '2026-12-28',
    updated: '2026-12-28',
    sections: [
      {
        h: 'The small loads: a workday on batteries',
        blocks: [
          { table: { head: ['Load', 'Planning watts', 'Per day', 'Wh / day'], num: [1, 3], rows: [
            [`[Laptop](/appliances/laptop/)`, `${laptop.a.typical} W (AC)`, '4 h, 70% of the time', r(laptop.m.whDay)],
            [`[12V fridge](/appliances/12v-compressor-fridge/)`, `${fridge.a.typical} W`, '24 h, cycling 35%', r(fridge.m.whDay)],
            [`[Roof vent fan](/appliances/roof-vent-fan/)`, `${fan.a.typical} W`, '8 h', r(fan.m.whDay)],
            [`[LED lights](/appliances/led-lighting/)`, `${lights.a.typical} W`, '5 h', r(lights.m.whDay)],
            [`[Phone](/appliances/phone-charging/)`, `${phone.a.typical} W`, '2 h', r(phone.m.whDay)],
            ['**Total**', '', '', `**${r(baseLoads)}**`],
          ] } },
          { p: `About ${r(baseLoads)} Wh a day. One 12V 100 Ah LiFePO4 battery holds about ${r(USABLE_100AH)} Wh usable, so a single battery covers a full workday with room to spare, and roughly ${r(solarFor(baseLoads))} W of solar refills it on a day with 4 peak sun hours. Charging the laptop from a 12V USB-C charger instead of the inverter saves another 10% or so on that line.` },
        ],
      },
      {
        h: 'The big load: a rooftop air conditioner',
        blocks: [
          { p: `A typical 13,500 BTU RV air conditioner draws about 10 to 13 A at 115 V while running, or roughly 1,150 to 1,500 W. Through an inverter that is about ${r(ac.m.dcWatts)} W from the battery, or ${r(ac.m.amps12)} A at 12 V.` },
          { table: { head: ['', 'Small loads only', 'Small loads plus AC'], num: [1, 2], rows: [
            ['Energy per day', `${r(baseLoads)} Wh`, `${r(withAc)} Wh`],
            ['100 Ah LiFePO4 batteries for one day', (baseLoads / USABLE_100AH).toFixed(1), (withAc / USABLE_100AH).toFixed(1)],
            ['Solar to refill it (4 sun hours)', `${r(solarFor(baseLoads))} W`, `${r(solarFor(withAc))} W`],
          ] } },
          { p: `Running the AC for 8 hours at a 60% duty cycle takes about ${r(ac.m.whDay)} Wh, which is ${banksForAc.toFixed(1)} batteries' worth for the AC alone, and about ${r(solarFor(ac.m.whDay))} W of panels to replace it each day. Few trailers have the roof space or the budget for that.` },
          { callout: 'The usual answer: run the AC on shore power or a generator, and size the batteries for everything else.' },
        ],
      },
      {
        h: 'Starting the compressor',
        blocks: [
          { p: 'The air conditioner draws several times its running current for a moment when the compressor starts. Camping World recommends a generator of at least 3,500 W for a 13,500 BTU unit without help. A soft starter ramps the compressor up instead, and vendors claim it cuts the start-up surge by roughly half or more. That is how many owners start a 13,500 BTU unit on a 2,000 to 2,500 W inverter generator or a large inverter.' },
          { p: 'If you do plan to run the AC from batteries for an hour or two, the [inverter calculator](/inverter-sizing/) gives the continuous and surge ratings, and the [wire gauge calculator](/wire-gauge/) sizes the cable for well over 100 A at 12 V.' },
        ],
      },
      {
        h: 'A setup that fits most remote workers',
        blocks: [
          { ol: [
            'One or two 100 Ah LiFePO4 batteries, or a portable power station of similar size, for the laptop, fridge, fan and lights.',
            'Solar sized to refill that bank, often 200 to 400 W.',
            'A soft starter on the AC, so a site with weak power or a modest generator can still start it.',
            'A 30 amp hookup whenever it is hot. See [what 30 amp service can run](/guides/30-amp-vs-50-amp-rv-power/).',
          ] },
        ],
      },
    ],
    tools: ['run-time', 'battery-sizing', 'inverter-sizing', 'solar-sizing'],
    appliances: ['rv-air-conditioner', 'laptop', '12v-compressor-fridge', 'roof-vent-fan'],
    gear: [GEAR.inverter[3], GEAR.runtime[1], GEAR.battery[0], GEAR.charging[0]],
    gearTitle: 'Gear for a remote-work camper',
    sources: [...(ac.a.refs ?? []), SRC.vt, SRC.pvwatts],
    faq: [
      { q: 'Can I run an RV air conditioner on batteries?', a: `For short periods, with a large inverter and bank. Eight hours at a 60% duty cycle is about ${r(ac.m.whDay)} Wh, or ${banksForAc.toFixed(1)} 12V 100 Ah LiFePO4 batteries, so most people run the AC on shore power or a generator.` },
      { q: 'How many batteries do I need to work from a laptop in a camper?', a: `A laptop, 12V fridge, fan, lights and phone use about ${r(baseLoads)} Wh a day, which one 12V 100 Ah LiFePO4 battery covers.` },
    ],
  },
  {
    slug: '30-amp-vs-50-amp-rv-power',
    h1: '30 amp vs 50 amp RV hookups: what you can run',
    title: '30 Amp vs 50 Amp RV Hookups: What You Can Run',
    description: 'How many watts a 30 amp and 50 amp RV hookup supply, which appliance combinations trip the breaker, and how adapters and surge protectors fit in.',
    blurb: 'Watts available on 15, 30 and 50 amp shore power and what trips them.',
    lede: 'A campground pedestal is a fixed amount of power, and every appliance you switch on comes out of it. Knowing the number in watts makes it easy to see which combinations will trip the breaker.',
    published: '2026-12-28',
    updated: '2026-12-28',
    sections: [
      {
        h: 'The numbers',
        blocks: [
          { table: { head: ['Hookup', 'How it is wired', 'Total watts', 'Comfortable continuous load (80%)'], num: [2, 3], rows: [
            ['15 A household outlet', 'One 120 V circuit', '1,800 W', '1,440 W'],
            ['20 A household outlet', 'One 120 V circuit', '2,400 W', '1,920 W'],
            ['30 A RV (TT-30)', 'One 120 V leg', '3,600 W', '2,880 W'],
            ['50 A RV (14-50)', 'Two 120 V legs, 50 A each', '12,000 W', '9,600 W'],
          ] } },
          { p: 'Watts are volts times amps: 120 V × 30 A = 3,600 W. A 50 amp hookup has two separate 120 V legs, so it supplies more than three times as much as a 30 amp hookup, not two thirds more. Breakers are meant to carry loads that run for hours at about 80% of their rating, which is the last column.' },
        ],
      },
      {
        h: 'What fits on 30 amps',
        blocks: [
          { p: 'Planning watts from the [appliance table](/appliances/), on shore power (no inverter loss):' },
          { table: { head: ['Running at the same time', 'Watts', 'On 30 A'], num: [1], rows: [
            [`Air conditioner + fridge, laptop, lights`, r(ac.a.typical + 150), 'Fine'],
            [`Air conditioner + microwave`, r(ac.a.typical + micro.a.typical), 'Fine'],
            [`Air conditioner + microwave + coffee maker`, r(ac.a.typical + micro.a.typical + coffee.a.typical), 'Under 3,600 W, but with little headroom; a compressor restart or one more load can trip it'],
            [`Air conditioner + electric kettle`, r(ac.a.typical + kettle.a.typical), 'Fine for a few minutes; over the 80% line'],
            [`Air conditioner + space heater`, r(ac.a.typical + heater.a.typical), 'Over the 80% line for hours; run one or the other'],
            [`Air conditioner + hair dryer + microwave`, r(ac.a.typical + hair.a.typical + micro.a.typical), 'Over 3,600 W; expect the breaker to trip'],
          ] } },
          { p: 'The breaker responds to current, so these totals are a guide; a compressor starting up adds a brief spike on top. The rule of thumb on 30 amps: the air conditioner plus one high-wattage appliance at a time. Switch the AC off for a few minutes while the kettle or hair dryer runs if anything else is on.' },
        ],
      },
      {
        h: 'Adapters, and what they cannot do',
        blocks: [
          { ul: [
            '**30 A camper on a 50 A pedestal.** A 50-to-30 adapter works, but you still get 30 A. The camper’s own main breaker sets the limit.',
            '**30 A camper on a house outlet.** A 30-to-15 adapter lets you plug in, but you are now limited to 1,800 W. That runs a fridge and a laptop, and maybe the AC with nothing else on.',
            '**Long or thin extension cords** drop voltage, and low voltage is hard on air conditioner compressors. Use a cord rated for the full 30 A.',
          ] },
        ],
      },
      {
        h: 'Protecting the camper',
        blocks: [
          { p: 'Pedestals are not always wired correctly, and voltage can sag on a busy summer evening. A surge protector guards against spikes. An EMS (electrical management system) also checks the wiring and cuts power when voltage drops too low, the fault that most often damages air conditioners. Either one plugs in between the pedestal and your cord.' },
        ],
      },
    ],
    tools: ['inverter-sizing', 'run-time'],
    appliances: ['rv-air-conditioner', 'microwave', 'electric-kettle', 'hair-dryer'],
    gear: [GEAR.shore[0], GEAR.shore[1], GEAR.shore[2], GEAR.inverter[3]],
    gearTitle: 'Shore power gear',
    sources: [SRC.nec, SRC.vt, ...(ac.a.refs ?? [])],
    faq: [
      { q: 'How many watts is a 30 amp RV hookup?', a: '3,600 W: one 120 V leg at 30 A. Keep loads that run for hours to about 2,880 W, or 80%.' },
      { q: 'How many watts is a 50 amp RV hookup?', a: '12,000 W, because it has two 120 V legs at 50 A each.' },
      { q: 'Can I run my RV air conditioner and microwave at the same time on 30 amps?', a: `Usually yes. About ${r(ac.a.typical)} W plus ${r(micro.a.typical)} W is ${r(ac.a.typical + micro.a.typical)} W, under 3,600 W. Adding a coffee maker on top leaves almost no headroom, and a hair dryer on top puts you over 3,600 W, which will trip the breaker.` },
    ],
  },
  {
    slug: 'finding-affordable-campsites-near-work',
    h1: 'How to find affordable camper sites near work',
    title: 'How to Find Affordable Camper Sites Near Work',
    description: 'Where to look for monthly RV sites and low-cost camping close to a job, what to ask before booking, and how commute fuel and power needs change the math.',
    blurb: 'Monthly parks, public land and private spots near a job, and what to ask.',
    lede: 'Living in a camper to save on rent only works if the site is close enough to work that the commute does not eat the savings. Here is where to look, roughly from most to least predictable, and what to check at each.',
    published: '2026-12-28',
    updated: '2026-12-28',
    sections: [
      {
        h: 'Monthly rates at RV parks',
        blocks: [
          { p: 'The most dependable option. Many private parks have monthly rates that work out far cheaper per night than their nightly price, but they are often not listed online. Call and ask.' },
          { ul: [
            'Is electricity metered on monthly stays, and at what rate?',
            'Is there a minimum stay, a waiting list, or a limit on months?',
            'Any rules on the age or type of camper?',
            'Do they accept mail and packages?',
            'Is the Wi-Fi good enough for video calls? (Assume not, and plan on a hotspot.)',
          ] },
        ],
      },
      {
        h: 'County, city and state parks',
        blocks: [
          { p: 'Public campgrounds are often cheaper per night than private parks and sometimes have the best scenery, but most have stay limits, commonly around two weeks, and book up early. They work well for a short stretch near a job or between monthly sites. Check each park system’s rules, because limits vary by park and season.' },
        ],
      },
      {
        h: 'Public land',
        blocks: [
          { p: 'Bureau of Land Management land allows dispersed camping for free in many areas, generally up to 14 days in any 28-day period, after which you move on, often 25 to 30 miles. National forests have similar limits set locally. There are no hookups, so this is where your battery and solar sizing matters most. Run your loads through the [battery calculator](/battery-sizing/) before you count on it.' },
        ],
      },
      {
        h: 'Private land and host networks',
        blocks: [
          { ul: [
            '**Hipcamp and similar listings** cover farms and private land, some with power and water, some with weekly rates.',
            '**Host memberships** such as Harvest Hosts offer stays at farms, wineries and breweries, usually one night at a time. Useful on the road, not for living near work.',
            '**Local listings** on Craigslist or Facebook Marketplace sometimes offer long-term spots on private land. Ask whether the owner is allowed to rent the spot, get the terms in writing, and confirm what power is available.',
          ] },
        ],
      },
      {
        h: 'Do the commute math',
        blocks: [
          { p: 'A cheaper site farther out is not always cheaper. Compare the monthly difference in site fees with the extra driving:' },
          { callout: '`extra miles per day × workdays per month ÷ mpg × fuel price per gallon`' },
          { p: 'Say a site is $150 a month cheaper but 15 miles farther each way. That is 30 extra miles a day, about 660 miles over 22 workdays. At 18 mpg and $3.25 a gallon, that is about $119 in fuel, so the cheaper site saves only about $31, before the extra time behind the wheel.' },
        ],
      },
      {
        h: 'Power changes which sites work',
        blocks: [
          { p: 'A site with 30 amp hookups lets you run the air conditioner and cook without thinking about it. A site without hookups means everything runs from batteries and solar, and air conditioning mostly is not an option. See [how much power a laptop and AC need](/guides/power-laptop-and-air-conditioner-in-a-camper/) before deciding how much you need hookups.' },
        ],
      },
    ],
    tools: ['battery-sizing', 'solar-sizing', 'run-time'],
    appliances: ['12v-compressor-fridge', 'laptop', 'rv-air-conditioner'],
    gear: [GEAR.charging[0], GEAR.solar[0], GEAR.shore[0]],
    gearTitle: 'Gear for sites with and without hookups',
    sources: [SRC.blm],
    faq: [
      { q: 'How long can you camp on BLM land?', a: 'Generally 14 days within any 28-day period, then you move, often 25 to 30 miles away. Local field offices can set different limits.' },
      { q: 'How do I find monthly RV sites?', a: 'Call private parks near your work and ask for the monthly rate, which is often not listed online. Ask about metered electricity, minimum stays and rules on the age of the camper.' },
    ],
  },
];
