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
- `CONTENT_STANDARD.md` is the standard every new page follows: page template, checklist, author box rules and the monthly AI-visibility test.
- Sitemap lastmod comes from `src/config/updated.ts`. Bump it only when the content really changes.

## Cloudflare Pages

Projects: `keepersref-pages`, `backyard-provisioner`, `offgrid-reference` (direct upload, production branch `main`).
`.github/workflows/deploy.yml` builds, checks and deploys all three on every push to main, then submits URLs to IndexNow.
It needs repo secrets `CLOUDFLARE_API_TOKEN` (Cloudflare Pages: Edit) and `CLOUDFLARE_ACCOUNT_ID`.
Manual deploy: `SITE_KEY=<key> OUT_DIR=./dist-<key> npx astro build && npx wrangler pages deploy ./dist-<key> --project-name <project> --branch main`.
