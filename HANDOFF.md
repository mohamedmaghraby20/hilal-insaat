# Project Handoff — Glass Company Website

> **Source of truth for this project.** Anyone taking over (a developer, the owner, or an AI assistant) starts here.
> It is updated at the end of every piece of work (see *Maintaining This Document*). Last updated: **2026-12-10**.

---

## Executive Summary

A marketing website for a glass company (cam balkon, ısıcam, duşakabin, cam korkuluk) based in Esenyurt, on Istanbul's European side. Its purpose is to **win local Google searches and turn visitors from search and paid ads into WhatsApp messages and phone calls**.

The site is built, designed and published as a **public preview**. It is not yet open to search engines (`noindex`), because the brand name, photos, prices, numbers and reviews are still placeholders waiting for the owner. Launch depends on the owner's material and decisions.

| | |
| --- | --- |
| **Status** | Preview — design approved by the owner, content pending |
| **Live preview** | https://mohamedmaghraby20.github.io/cam-sitesi/ (Turkish) · `/en/` · `/ar/` · `/ru/` |
| **Repository** | https://github.com/mohamedmaghraby20/cam-sitesi (public) |
| **Stack** | Astro static site · plain CSS with design tokens · GitHub Pages via GitHub Actions |
| **Cost to run** | Free (hosting, build, SSL). Only the domain may cost money, depending on the owner's choice |

---

## Current Status

| Area | State |
| --- | --- |
| Design | Approved by the owner. Documented in `DESIGN.md`; the stylesheet is split into tokens, base, layout and components, and an automatic check keeps the CSS tokens equal to `DESIGN.md` |
| Turkish site (11 pages) | Built; content partly placeholder |
| English, Arabic, Russian | Home pages built; inner pages Turkish only |
| SEO foundations | Done (structured data, sitemap, canonical, hreflang, speed, short titles, alt text, robots.txt). An automatic SEO check runs on every deploy |
| Blog ("Cam Rehberi") | Planned; topics shown as "coming soon" |
| Owner content | Waiting: brand, logo, photos, facts, prices, reviews |
| Domain | Not chosen |
| Search engines | Blocked on purpose (`noindex`) until launch |
| Analytics / conversion tracking | Not set up; needs the owner's agreement |

---

## Environments & Links

| Environment | Address | Notes |
| --- | --- | --- |
| Local development | `http://localhost:4321` | `npm run dev`; preview config "dev" in `.claude/launch.json` |
| Private research files | `http://localhost:5173` | preview config "private"; serves the git-ignored `private/` folder |
| Public preview | https://mohamedmaghraby20.github.io/cam-sitesi/ | Deployed on every push to `main` |
| Production | *Not yet* | Final domain decided at launch |

Retired: the original construction-site preview on Cloudflare Workers (deleted 2026-12-10) and its claude.ai artifact (deleted 2026-12-10).

---

## Accounts & Ownership

The business must own every account in its own name; the developer is given access only. Credentials are **never** stored in this repository.

| Account | Current owner | Target owner at handoff |
| --- | --- | --- |
| GitHub repository | Developer | Owner's GitHub account (transfer) |
| GitHub Pages hosting | Developer | Follows the repository |
| Domain | — | Owner |
| Google Business Profile | Owner (to confirm which listing) | Owner; developer as manager |
| Google Search Console, Analytics, Ads | — | Owner; developer as user |
| Bing / Yandex Webmaster | — | Owner |

---

## Technology & Architecture

- **Astro** generates plain HTML pages at build time: fast, nearly no JavaScript, cheap to host. Chosen over WordPress and site builders for speed and zero running cost (decision record: *Astro static site*).
- **Styling:** one design system with plain CSS and tokens, not Tailwind (decision: *Plain CSS with tokens*).
- **Images:** Astro's image pipeline makes responsive WebP files; every photo goes through the `Photo` component.
- **Fonts:** Inter, Inter Tight and Noto Sans Arabic, self-hosted.
- **Languages:** one `Home` component renders the home page from a dictionary per language; Arabic uses right-to-left layout with logical CSS properties.
- **Data:** every business fact and placeholder lives in `src/data/site.ts`; home page text in `src/i18n/home.ts`. Structured data (JSON-LD) is generated from that data.
- **Hosting:** GitHub Actions builds the site and publishes it to GitHub Pages. The base path (`/cam-sitesi/`) is set by the `BASE` environment variable; a post-build script prefixes hand-written links.

---

## Repository Structure

```text
cam-sitesi/
├── HANDOFF.md            this document: the project's source of truth
├── DESIGN.md             design system: tokens + rules
├── CLAUDE.md             instructions for the AI assistant
├── README.md             quick start for developers
├── specs/                how the project is planned and decided
│   ├── constitution.md   rules every change must follow
│   ├── product.md        what the site is today
│   ├── roadmap.md        every remaining task, in order
│   ├── client-inputs.md  what is waiting on the owner
│   ├── seo/              SEO audit and ranking playbook
│   ├── features/         one folder per feature: spec, plan, tasks
│   └── decisions/        decision records (context, options, choice)
├── src/
│   ├── data/site.ts      business facts and placeholders
│   ├── i18n/home.ts      home page text in tr/en/ar/ru
│   ├── components/       page sections (Home, PriceTool, Faq, Photo…)
│   ├── layouts/          page shell (head, header, footer), service page
│   ├── pages/            one file per URL, plus robots.txt and llms.txt
│   └── styles/       tokens, base, layout, components (global.css imports them)
├── public/               favicon, share image
├── scripts/              GitHub Pages build helpers
├── .github/workflows/    automatic deploy
└── private/              NOT in git: client files, research, design drafts
```

Branches: `main` (the site, deployed) and `construction-site` (archive of the original construction preview, not deployed).

---

## Development Workflow

**Commands**

```sh
npm install
npm run dev          # local preview at http://localhost:4321
npm run build        # production build at the domain root
npm run build:pages  # build under /cam-sitesi/ (what the deploy uses)
npm run check:design # DESIGN.md and the CSS tokens agree (runs before every deploy)
npm run check:seo    # after a build: every page meets the SEO rules (runs in the deploy)
```

**Spec-driven process.** No feature is coded without an approved specification:

1. **Specify** — `/spec <idea>`: problem, user stories, acceptance criteria.
2. **Approve** — open questions answered; status set to *Approved*.
3. **Plan** — `/plan <feature>`: how it will be built and which rules apply.
4. **Break down** — `/tasks <feature>`: small, verifiable steps.
5. **Implement** — `/implement <feature>`: one step at a time, verified and committed.
6. **Close** — status *Done*, product description updated, decision recorded if lasting, **this document updated**.

Exempt from a spec: typo fixes, dependency updates, replacing a placeholder with the owner's real data, and fixes that restore specified behaviour.

**Verification** (there is no test suite): the build succeeds, the page is checked at 1440px and 375px with no horizontal scrolling, and the feature's acceptance criteria are met.

---

## Content & Placeholders

Unconfirmed content is never presented as fact. It is marked with a dashed amber underline (`.ph`) and stored in `src/data/site.ts` or `src/i18n/home.ts`.

| Placeholder | Replaced by |
| --- | --- |
| Brand name ("Marka Adı" / "Brand Name" / "اسم العلامة" / "Название бренда") and generic logo | Owner's brand and logo |
| Numbers bar (years, installations) | Owner's real figures |
| Starting m² prices | Owner's prices, or removed (his decision) |
| Sample reviews | Real Google reviews with permission, or removed. **Must never be published on an indexed site** |
| Project names and stock photos | Owner's own job photos with district and system |
| Blog topics marked "coming soon" | Real posts |

---

## Design System

Approved by the owner on 2026-12-09 and fully documented in `DESIGN.md` (the Google Labs DESIGN.md format, readable by people and AI tools).

In code: `src/styles/tokens.css` holds every token, each tagged with its `DESIGN.md` name; `base.css`, `layout.css` and `components.css` hold the rules. `npm run check:design` (the official DESIGN.md linter plus a small compare script) runs before every deploy and stops it if the two disagree.

In short: a calm 4-column grid with faint hairlines, light stone background, blue-black text, one glass-aqua accent, 3px corners, Inter Tight and Inter fonts, frosted-glass panels over photos and a light streak across photos on hover. Avoid: green with light brown, large rounded corners, dark washes over photos, "tech product" proportions, more than one accent colour.

---

## SEO & Marketing

**In place:** unique titles and descriptions, one H1 per page, canonical URLs, hreflang between languages, LocalBusiness / Service / FAQ / Breadcrumb structured data, sitemap, robots.txt, `llms.txt`, responsive WebP images, mobile-first layout, tap-to-call and WhatsApp everywhere.

**Fixed 2026-12-10 (pre-launch SEO fixes):** English, Russian and Arabic titles and descriptions shortened; home page photos described in each language; robots.txt sitemap line keeps the base path. `npm run check:seo` checks every built page on every deploy (title ≤ 60, description ≤ 160, one H1, canonical, alt).

**Still to do with the owner's photos:** alt text with system and district; the service-page photo descriptions say "enclosed glass balcony" but two stock photos show glass railings (audit item P8).

**Keywords:** a first map from Google Autocomplete (what people search). Not final until volumes are checked in Google Ads Keyword Planner, Arabic/Russian phrases are researched, and real queries arrive from Search Console after launch.

**Ranking plan:** Google Business Profile (category, services, photos, reviews) is the biggest local factor; the website converts those visitors. Full step-by-step plan with official sources in `specs/seo/playbook.md`; findings in `specs/seo/audit.md`.

---

## Decisions Log

Full reasoning, alternatives and consequences are in `specs/decisions/`.

| Decision | Status |
| --- | --- |
| Astro static site | Accepted |
| GitHub Pages with GitHub Actions deploy | Accepted |
| Web address — paid domain recommended, free DigitalPlat domain as fallback | Awaiting owner |
| WhatsApp as the primary conversion | Accepted |
| Design direction: grid + glass | Accepted |
| Turkish site with English, Arabic and Russian home pages | Accepted |
| Owner edits prices, photos and posts through Pages CMS | Awaiting owner |
| Lead capture: WhatsApp and calls, email form optional | Awaiting owner |
| Show starting m² prices with the calculator | Awaiting owner |
| Blog written with AI from real sources, reviewed by the owner | Awaiting owner |
| Plain CSS with tokens, not Tailwind | Accepted |
| Design system kept in `DESIGN.md` | Accepted |
| Official DESIGN.md linter (pinned) plus a compare script keeps CSS tokens equal to `DESIGN.md` | Accepted |
| Constitution amended: design tokens live in `src/styles/tokens.css` and the token check must pass | Accepted |

---

## Project History

| Date | Milestone |
| --- | --- |
| 2026-12-07 | First preview built as a construction / real-estate site ("Hilal İnşaat Gayrimenkul"), dark and gold, plain HTML; hosted on Cloudflare Workers and GitHub Pages |
| 2026-12-08 | Owner clarified the business is a **glass company**. Keyword research from Google Autocomplete; first plan written; site rebuilt in Astro with service pages, price tool, FAQ and structured data |
| 2026-12-08 | Research board of 14 glass company websites (international and Turkish), grouped into four style directions |
| 2026-12-08 – 09 | Two style concepts built on a design canvas; the second (grid + glass) chosen and refined after feedback on colour, size, corners and photo overlays |
| 2026-12-09 | Approved design ported into the Astro site; homepage filled with marked placeholders |
| 2026-12-09 | English, Arabic (right-to-left) and Russian home pages added; brand name replaced by a placeholder; site published on GitHub Pages, replacing the construction preview |
| 2026-12-09 | Educational project report and SEO guide written for the developer |
| 2026-12-10 | Repository reorganised as a professional project: source on `main`, automatic deploy with GitHub Actions, repository renamed to `cam-sitesi`, construction preview archived on its own branch, old local folder removed |
| 2026-12-10 | `private/` folder reorganised (client, research, design, archive); spec-driven development adopted (constitution, product spec, feature specs, decision records, slash commands) |
| 2026-12-10 | Roadmap to handoff, owner-input checklist, SEO audit and ranking playbook written; design system moved to `DESIGN.md`; styling approach decided (plain CSS) |
| 2026-12-10 | Old Cloudflare Worker and old construction-site artifact deleted; this handoff document created |
| 2026-12-10 | Design system in code: stylesheet split into tokens / base / layout / components with no visible change (checked element by element); token check against `DESIGN.md` added to the deploy |
| 2026-12-10 | Pre-launch SEO fixes: shorter EN/AR/RU titles and descriptions, alt text in four languages, robots.txt fixed; automatic SEO check added to the deploy |

---

## Open Items & Next Steps

**Ready to start now (no owner input needed)**
1. Push the design-system and SEO-fix commits, and confirm the two new checks pass in GitHub Actions.
2. Blog structure with sample posts, and the list of blog questions ranked by demand.
3. A Turkish version of the owner checklist and a one-page decision sheet for the meeting.

**Waiting on the owner** (full list in `specs/client-inputs.md`): brand and logo, services and districts, business facts, job photos and videos, contact details, Google Business Profile access, a business email and GitHub account, and decisions on domain, prices, self-editing, forms, blog, languages, tracking and maintenance.

**Launch sequence:** move the repository to the owner's account → connect the domain → final checks → owner approves → remove `noindex` → Search Console, Bing, Yandex → conversion tracking → Google Business Profile → point ads at matching service pages.

The detailed, ordered task list is `specs/roadmap.md`.

---

## Known Issues & Risks

| Issue | Impact | Plan |
| --- | --- | --- |
| Placeholders on a public preview link | Could mislead if shared widely | Draft banner and dashed markers; share only with the owner until launch |
| Real brand name longer than about 15 characters | Home page titles could pass 60 characters | `npm run check:seo` fails the deploy and points to the page; shorten then |
| DESIGN.md linter is an alpha tool | An upgrade could change its output | Version pinned; the check falls back to reading `DESIGN.md` directly |
| Inner pages Turkish only | Non-Turkish visitors land on Turkish pages | Translate if demand shows (decision on languages) |
| Preview address contains the developer's username | Not the final brand address | Resolved by the domain decision |
| Free domain services can change terms | Address could stop working | Paid domain recommended |

---

## Handoff Checklist

To complete before the project is handed to the owner:

- [ ] All accounts (domain, GitHub, Google, Search Console, Ads, Business Profile) owned by the business
- [ ] Short handoff guide in Turkish: how to change prices, add photos, publish posts, who to contact
- [ ] Two or three short screen recordings of those tasks
- [ ] Original photos backed up in the owner's Google Drive
- [ ] Maintenance agreement agreed (scope, response time, price)
- [ ] Uptime monitoring alerting the owner's email
- [ ] Permission to show the project in the developer's portfolio
- [ ] Final report with launch-day baseline numbers

---

## Document Map

| Need | Read |
| --- | --- |
| The whole picture | `HANDOFF.md` (this file) |
| What to do next | `specs/roadmap.md` |
| What the owner still has to provide | `specs/client-inputs.md` |
| Rules every change follows | `specs/constitution.md` |
| How the site looks | `DESIGN.md` |
| Why something was decided | `specs/decisions/` |
| SEO state and ranking steps | `specs/seo/audit.md`, `specs/seo/playbook.md` |
| Running the code | `README.md` |
| Educational report for the developer | claude.ai doc "Glass Company Website — Project Report & SEO Learning Guide" (private to the developer) |

---

## Maintaining This Document

Update this file at the end of every piece of work, in the same commit:

1. **Current Status** and **Open Items** reflect the new state.
2. Add a row to **Project History** (date + what changed, in plain words).
3. Add or update the row in **Decisions Log** if a decision was made.
4. Update **Last updated** at the top.
5. Then update the project report (claude.ai doc) with anything a learner should know.

Section names stay descriptive; refer to features and decisions by name, not by number.
