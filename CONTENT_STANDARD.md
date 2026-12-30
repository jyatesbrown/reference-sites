# Content standard for the reference sites

Last updated Dec 28, 2026. The editable version of this standard is a Claude Doc; this copy lives with the code so every new page can be checked against it.

## What this covers

Every page on the reference and calculator sites follows one standard: a plain answer first, first-hand numbers, a short FAQ, a credentials-only author box, and a monthly check of whether AI tools cite us. It applies to Keeper’s Reference, OffGrid Reference, Backyard Provisioner, the Strata Vitae calculators, and any calculator site built later.

Google says optimizing for AI Overviews and AI Mode is still ordinary SEO, and that original, accurate, useful content matters more than any trick. So nothing here is a hack. Most of it is making each page easy to quote and hard to copy.

## Page template

Every calculator, reference page and guide uses the same order, top to bottom. The codebase already has slots for most of it (lede, sections, FAQ, sources, updated date).

1. **Title and H1:** the question or task in the reader’s words, like “What size inverter do I need?” One page per real question, never a near-copy for a slightly different phrase.
2. **Answer first:** one or two plain sentences that answer the question outright, with a number where there is one. Example: “A 2,000 W inverter covers a microwave and a coffee maker run one at a time. Size up only if they run together.” This is the line an AI tool lifts.
3. **The tool or the data:** the calculator, table or chart. A calculator page also shows one worked example in the page’s own HTML, so a crawler that runs no scripts still sees a real result.
4. **First-hand section:** what we measured or saw ourselves, with the numbers. “My trailer’s rooftop AC pulled \[X\] A on shore power on a \[Y\] °F afternoon” beats any general advice, because nobody else can copy it.
5. **How it works:** the formula, the assumptions and the limits, in short sections with plain headings.
6. **FAQ:** three to five questions, phrased the way people type them, each answered in two or three sentences.
7. **Sources and updated date:** every figure links to where it came from. The date changes only when the content really does.
8. **Author box and next steps:** the author box, then links to two or three related calculators or pages.

## Checklist before a page goes live

- [ ] The first one or two sentences answer the question on their own, with a number if there is one.
- [ ] The page has at least one fact, measurement or photo of our own that no other page has.
- [ ] Every figure links to its source, and the source page was actually opened.
- [ ] Calculator pages show a worked example in plain HTML, and the inputs and units are labeled.
- [ ] Headings are plain and say what the section holds. No clever headings.
- [ ] FAQ has three to five real questions, taken from Search Console queries, Google’s “People also ask”, Reddit or forum threads.
- [ ] Title under about 60 characters and description under about 155, each unique on the site (the build’s SEO check flags repeats).
- [ ] Links to two or three related pages on the same site, and at least one older page now links to this one.
- [ ] Author box is on the page. Updated date is set only if the content changed.
- [ ] Read it aloud once. Cut anything that sounds like filler or like it was written by a machine.
- [ ] After it deploys, the URL is submitted in Search Console and Bing Webmaster Tools (IndexNow covers Bing automatically on deploy).

## Author box

Every page carries the same author: **Jonathan B.**, first name and last initial, the same on every site. Since October 2026, Google’s guidance calls made-up names and false credentials deception and a sign of a low-quality page, so the byline is a real person with real credentials, just not a full name.

**Bio (use as written, or trim to fit):**

> Jonathan B. has a master’s in marine biology and a career in marine science and marine survey technology. He’s a PADI scuba instructor with years of vessel operations behind him, and he lives full time in a camper trailer.

**Per-site lead line.** The bio stays the same. Only the first line under the name changes, to put the most relevant credential first:

| Site | Lead line |
| --- | --- |
| OffGrid Reference | Lives full time in a camper trailer, with years of vessel operations |
| Keeper’s Reference | Biologist with a master’s in marine biology |
| Backyard Provisioner | Biologist with a master’s in marine biology |
| Strata Vitae calculators | Field scientist with a master’s in marine biology |

**Never on any page, in schema, or in an About page:**

- His full last name, employer, or any current client or project
- His town, the campground, where he parks, or travel dates
- A photo of his face, the camper’s plate, or anything that shows a location
- Income, savings, prices he paid, or anything else about his money
- Specifics of his day-job field work or instrument setups

**In schema:** article pages name a Person author, `Jonathan B.`, with the bio as `description` and `knowsAbout` listing the credential topics. No `sameAs` links to personal social accounts. The Organization stays the publisher.

## Technical rules

The codebase already does most of this. These rules keep it that way as pages are added.

- **Structured data:** keep the current markup (Organization, WebSite, BreadcrumbList, Article, SoftwareApplication for calculators, Dataset for data tables). Google says no special schema is needed for AI search, but it still helps machines tell what a page is. Markup must match what’s visible on the page.
- **FAQ markup:** Google stopped showing FAQ rich results on May 7, 2026. The FAQPage markup does no harm, so leave it, but the FAQ is there for readers and for AI answers, not for a search feature.
- **Calculators:** the worked example and the formula sit in the page’s HTML, not only in JavaScript output. Every input has a label and a unit.
- **Internal links:** each site works as one connected cluster. Hubs link to every page under them, guides link to the calculators they use, and every page is reachable within three clicks of the home page.
- **No near-duplicates:** no batch of pages that differ only by a swapped name or number. The build’s SEO check warns on pages that are too similar. Treat that warning as a stop.
- **Crawlers:** robots.txt keeps search and AI answer bots allowed (Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot and their user-fetch bots). Don’t add blanket blocks.
- **llms.txt:** the sites already generate one automatically. Keep it, since it costs nothing, but expect nothing from it. Google says Search ignores the file, and no major AI tool has said it reads one.
- **Bing matters:** ChatGPT search and Copilot lean on Bing’s index. Every site stays verified in Bing Webmaster Tools, and IndexNow runs on every deploy.

## Getting mentioned elsewhere

AI tools recommend what people already talk about, so the goal is a few genuine mentions a month in the places each audience gathers. Google itself warns that chasing inauthentic mentions doesn’t help, and fake ones can sink a site.

**Ground rules:**

- Jonathan posts himself, from one account per platform, and says plainly that he made the site when he links it.
- Answer the question in the thread first. Link only when the page adds something the reply can’t, like the calculator or the data table.
- No fake reviews, no second accounts, no paid posts, no asking friends to upvote, no comment spam.
- Follow each community’s self-promotion rules. Many subreddits want most of your posts to be unrelated to your own links.

**Where to look, by site:**

| Site | Places to answer and get mentioned |
| --- | --- |
| OffGrid Reference | r/GoRVing, r/vandwellers, r/SolarDIY, r/RVLiving, RV and van-build forums, YouTube comments on build videos |
| Keeper’s Reference | r/reptiles, r/BeardedDragons, r/leopardgeckos, species forums and keeper Facebook groups |
| Backyard Provisioner | r/BackYardChickens, BackYardChickens.com forum, local extension and 4-H resource lists |
| Strata Vitae calculators | Teacher forums and subreddits, university field-methods course pages that list free tools |

**Other honest ways in:**

- Ask small, curated resource lists and directories to include a free tool, with a short note on what it does.
- Offer a data table or chart to a blogger who writes on the topic, free to use with credit.
- Keep a log of every mention (date, place, link) so the monthly test can be checked against it.

## Monthly AI-visibility test

On the first weekend of each month, ask the same fixed questions in four places and record whether each site shows up. This is the scoreboard for everything else in this standard.

**How to run it:**

1. Keep a fixed list of 5 questions per site, the ones its main pages answer, worded the way a person would ask. Change the list only once a quarter, so months compare.
2. Ask each question in Google (note the AI Overview and the top 10), ChatGPT with search on, Perplexity, and Bing Copilot. Use a logged-out or private window.
3. Record the best result per place: cited with a link, named without a link, or not shown.
4. Score each site: 2 points for a cited link, 1 for a named mention, 0 for not shown. Five questions in four places gives a maximum of 40.
5. Add Search Console’s numbers for the month: clicks, impressions, and any queries that came from AI features.
6. Write one line on what changed since last month and one thing to try next.

**Scorecard (one row per question per month):**

| Month | Site | Question | Google | ChatGPT | Perplexity | Copilot |
| --- | --- | --- | --- | --- | --- | --- |
| Example | OffGrid Reference | What size inverter do I need for a camper? | Not shown | Not shown | Not shown | Not shown |

A site’s score going up over three months means the standard is working. Flat at zero after three months means the page needs more first-hand content or more genuine mentions, not more pages.

## Weekly posts as SEO practice

Each weekly post follows the template above and also tests one SEO change, so the content work builds the skill at the same time.

- Pick one thing to try per post, like a question-style H1, a new first-hand table, or an extra internal link from an older page.
- Note the change and the date in a simple log next to the post’s URL.
- Four weeks later, check the page’s clicks and impressions in Search Console and its showing in the monthly test.
- Keep what moved the numbers and add it to this standard. Drop what didn’t.

Change one thing at a time per page, or there’s no way to tell what worked.

## Sources

- [Optimizing your website for generative AI features on Google Search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), Google Search Central
- [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features), Google Search Central (updated Dec 2, 2026)
- [Google drops FAQ rich results](https://www.searchenginejournal.com/google-drops-faq-rich-results/574429/), Search Engine Journal, May 2026
- [Google adds fake author warning to helpful content guidance](https://www.searchenginejournal.com/google-adds-fake-author-warning-to-helpful-content-guidance/591806/), Search Engine Journal, Oct 2026
- [Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), Google Search Central
