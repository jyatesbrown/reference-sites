# Reference sites

One Astro codebase that builds three static reference sites. `SITE_KEY` picks the site.

| SITE_KEY | Site | Domain |
|---|---|---|
| `keepersref` | Keeper's Reference | keepersref.com |
| `backyard` | Backyard Provisioner | backyardprovisioner.com |
| `offgrid` | OffGrid Reference | offgridreference.com |

## Build

```
npm install
SITE_KEY=offgrid npm run build      # → dist/
npm run build:all                    # all three into dist-<key>/, plus HTML, link and SEO checks
```

## Layout

- `src/sites/<key>/` holds each site's theme, header, footer, home page, pages, data and `routes.ts` (imported as `@site/...`).
- `public/sites/<key>/` holds each site's JS, images, favicon and og.png. The build drops the other sites' folders.
- `src/sites/<key>/redirects.txt` becomes `_redirects`; the guards integration writes `_headers` with a strict CSP (no inline scripts or style attributes).
- `src/config/sites.ts` holds per-site settings. Earning hooks stay off until set: `amazonTag` (affiliate links and disclosure), `shopUrl` (printables), `adsEnabled` (ad slots), `contactEmail`.
- Sitemap lastmod comes from `src/config/updated.ts`. Bump it only when the content really changes.

## Cloudflare Pages

One Pages project per site, all on `main`. Build command `npm run build`, output `dist`, env `SITE_KEY=<key>`.
After each production deploy: `SITE_KEY=<key> npm run indexnow`.
