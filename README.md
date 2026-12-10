# cam-sitesi

Website for a glass company (cam balkon, ısıcam, duşakabin, cam korkuluk) on Istanbul's European side. Static site built with [Astro](https://astro.build), in Turkish, with English, Arabic and Russian home pages.

**Live preview:** https://mohamedmaghraby20.github.io/cam-sitesi/ (draft: `noindex`, brand name and some content are placeholders)

## Quick start

Requires Node 22 or newer (`.nvmrc` pins 24).

```sh
npm install
npm run dev          # http://localhost:4321
npm run build        # production build in dist/ (site at the domain root)
npm run build:pages  # build for GitHub Pages under /cam-sitesi/
npm run preview      # serve the last build
npm run check:design # DESIGN.md lint + tokens equal src/styles/tokens.css (runs before every deploy)
npm run check:seo    # after a build: title ≤ 60, description ≤ 160, one h1, canonical, alt (runs in the deploy)
```

## How work is done: spec-driven

Every feature starts as a spec in [`specs/`](specs/README.md): *what and why* (`spec.md`), then *how* (`plan.md`), then ordered steps (`tasks.md`), and only then code. Rules that always apply are in [`specs/constitution.md`](specs/constitution.md); the current state of the site is in [`specs/product.md`](specs/product.md); lasting decisions are ADRs in [`specs/decisions/`](specs/decisions/). In Claude Code the loop is `/spec` → `/plan` → `/tasks` → `/implement` (commands in `.claude/commands/`); `CLAUDE.md` tells the assistant how to work in this repo.

## Project structure

```text
.
├── CLAUDE.md                      # instructions for the AI assistant (read every session)
├── HANDOFF.md                     # project source of truth: status, history, decisions, next steps
├── DESIGN.md                      # design system: tokens + rules (read before any visual change)
├── specs/                         # constitution, roadmap, client inputs, SEO, feature specs, ADRs
├── .claude/
│   ├── commands/                  # /spec /plan /tasks /implement /adr
│   └── launch.json                # preview servers: dev (4321), private (5173)
├── .github/workflows/deploy.yml   # builds and publishes to GitHub Pages on push to main
├── public/                        # copied as-is: favicon, social share image
├── scripts/
│   ├── build-pages.mjs            # build with the GitHub Pages base path
│   └── prefix-base.mjs            # prefixes hand-written links with the base path
├── src/
│   ├── assets/photos/             # photos, converted to WebP in several sizes at build
│   ├── components/                # Home, PriceTool, Faq, Photo, Icon, Logo, ...
│   ├── data/
│   │   ├── site.ts                # all business facts + placeholder content (one place to edit)
│   │   └── schema.ts              # structured data (LocalBusiness, Service, FAQPage, Breadcrumb)
│   ├── i18n/home.ts               # home page text in tr / en / ar / ru
│   ├── layouts/                   # Layout (head, header, footer), ServicePage
│   ├── pages/                     # one folder per URL; en/ ar/ ru/ home pages; robots.txt, llms.txt
│   └── styles/                    # tokens.css · base.css · layout.css · components.css (global.css imports them)
├── private/                       # NOT in git: client files, research, design drafts (see private/README.md)
└── astro.config.mjs
```

## Branches and deployment

| Branch | Holds |
| --- | --- |
| `main` | The site's source. Every push builds and deploys to GitHub Pages. |
| `construction-site` | Archive of the earlier construction-company preview (plain HTML). Not deployed. |

Pages source must be set to **GitHub Actions** (Settings → Pages). The workflow builds with `BASE=/<repo name>/`. When a custom domain is connected, add `public/CNAME`, set `SITE_URL` in `src/data/site.ts`, and change `BASE` in the workflow to `/`.

## Editing content

- **Business facts** (name, phones, WhatsApp, address, hours, districts, services, FAQ): `src/data/site.ts`.
- **Home page text in all four languages**: `src/i18n/home.ts`. Keep the four language blocks in step.
- **Inner pages** (Turkish only for now): `src/pages/<page>/index.astro`.
- **Photos**: put them in `src/assets/photos/` with descriptive Turkish file names and reference them by name.
- Text marked with a dashed orange underline (`class="ph"`) is a placeholder awaiting the owner.

### Placeholder content

| In `src/data/site.ts` / `src/i18n/home.ts` | What it stands in for |
| --- | --- |
| `business.name`, `brand` | Brand name and logo (all four languages) |
| `stats` | Years in business, number of jobs |
| `startingPrices`, `prices.values` | "From" m² prices |
| `sampleReviews`, `reviews.items` | **Sample reviews, not real customers.** Replace with real Google reviews or remove before launch. |
| `projects`, `projects.items` | Sample project names (photos are stock) |
| `guidePosts`, `guide.items` | Cam Rehberi blog topics; posts not written yet |

## Launch checklist

- [ ] Replace every placeholder and `TODO owner` value; remove the draft ribbon in `Layout.astro`
- [ ] Owner's own job photos instead of stock photos
- [ ] Final domain: `public/CNAME`, `SITE_URL`, `BASE=/` in the workflow
- [ ] Set the `noindex` default to `false` in `src/layouts/Layout.astro`
- [ ] Google Search Console and Bing verification; submit `sitemap-index.xml`
- [ ] Google Business Profile: glass-trade category, service area, photos, reviews

## SEO built in

Per-page titles and descriptions, one H1 per page, JSON-LD structured data, sitemap, robots.txt, `llms.txt`, canonical URLs, hreflang between language versions, optimised responsive images, self-hosted fonts, almost no client-side JavaScript, mobile-first layout.
