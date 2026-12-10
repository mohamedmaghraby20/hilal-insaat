# Roadmap — from today to handoff

Every remaining task in the order it should happen. **Who:** `Dev` = you (with Claude), `Owner` = the client. **Needs** = client inputs from [client-inputs.md](client-inputs.md) or earlier tasks. Code tasks go through the spec loop (`/spec → approve → /plan → /tasks → /implement`); the others are checklists.

Tick a box when it's done and verified. Last reviewed: 2026-12-10.

---

## Phase 0 — Now, without the owner (Dev)

| ✓ | ID | Task | Needs | Spec / source |
| --- | --- | --- | --- | --- |
| [x] | R0.1 | Spec-driven setup, client checklist, decisions, SEO audit, this roadmap | — | this folder |
| [ ] | R0.2 | Design system in `DESIGN.md`; split CSS into tokens/base/layout/components; token check script | — | [008](features/008-design-system/spec.md) |
| [ ] | R0.3 | SEO fixes P1–P4 (titles, descriptions, alt text, robots.txt) | — | [009](features/009-seo-fixes/spec.md) · S1 |
| [ ] | R0.4 | Blog structure with 2–3 sample posts (placeholders), so the owner sees it | D5 can wait | [005](features/005-cam-rehberi-blog/spec.md) |
| [ ] | R0.5 | Blog question list (S5) | — | [playbook](seo/playbook.md) |
| [ ] | R0.6 | Turkish version of the client checklist + one-page decision sheet for the meeting | — | client-inputs.md |

## Phase 1 — Meeting with the owner (Owner + Dev)

| ✓ | ID | Task | Needs |
| --- | --- | --- | --- |
| [ ] | R1.1 | Walk him through the live preview on his phone | R0.2–R0.4 |
| [ ] | R1.2 | Get the decisions D1–D8 (use the decision sheet) | — |
| [ ] | R1.3 | Create the business email (E1) and GitHub account (E2) together; add you as collaborator | — |
| [ ] | R1.4 | Collect A1–A6, C1–C4; agree how photos are sent (B1–B5) | — |
| [ ] | R1.5 | Keyword Planner check in his Ads account (S2, S3) | E5 |

## Phase 2 — Build with his material (Dev)

| ✓ | ID | Task | Needs | Spec |
| --- | --- | --- | --- | --- |
| [ ] | R2 | Replace placeholders: brand, services, districts, facts, contact, structured data | A1–A6, C1–C4 | [004](features/004-launch-readiness/spec.md) |
| [ ] | R3 | Logo in header, footer, favicon, share image | A1 | 004 |
| [ ] | R4 | Photo pipeline: select, AI clean-up (straighten, light, sky; never change the work itself), rename, alt text; owner approves (F3) | B1–B5 | 004 |
| [ ] | R5 | Prices: starting prices and calculator estimate, if chosen | D2 + his prices | new spec |
| [ ] | R6 | Owner editing (Pages CMS), if chosen: move prices/photos/FAQ/posts into data files, `.pages.yml` | D3, E2 | new spec |
| [ ] | R6b | Lead form to email, if chosen (with KVKK notice) | D4 | new spec |
| [ ] | R7 | First 6–8 blog posts, owner-approved | D5, F4 | 005 |
| [ ] | R7b | Inner pages in EN/AR/RU, if chosen | D6 | [006](features/006-inner-pages-i18n/spec.md) |
| [ ] | R7c | Privacy / KVKK and cookie notice pages | D4, D7 | new spec |
| [ ] | R7d | Native-speaker check of AR/RU/EN texts | F2 | — |

## Phase 3 — Launch (Dev + Owner)

| ✓ | ID | Task | Needs | Source |
| --- | --- | --- | --- | --- |
| [ ] | R8 | Transfer the repo to his GitHub account; connect the domain; HTTPS; `SITE_URL`, `BASE=/` | D1, E2, E3 | ADR-0003 |
| [ ] | R8b | Pre-launch check: no `.ph` left, Lighthouse ≥ 90, Rich Results Test, links, 375/1440px | R2–R7 | 004 |
| [ ] | R8c | Owner approves go-live (F5); remove `noindex` and the draft ribbon | F5 | S8 |
| [ ] | R9 | Search Console, sitemap, Bing, Yandex | E4, E6 | S9, S10 |
| [ ] | R10 | Conversion tracking live; test one call and one WhatsApp click | D7, E5 | [007](features/007-conversion-tracking/spec.md) · S13 |
| [ ] | R11 | Google Business Profile updated; NAP everywhere | C3 | S11, S12 |
| [ ] | R12 | Point his Google Ads to the matching service pages (not only the home page) | E5 | — |
| [ ] | R13 | Retire the old Cloudflare preview link | — | — |

## Phase 4 — First 90 days (Owner weekly, Dev monthly)

| ✓ | ID | Task | Who | Source |
| --- | --- | --- | --- | --- |
| [ ] | R14 | Review request after every job (link + QR card); reply to all reviews | Owner | S14 |
| [ ] | R15 | One Google profile post/photo per week | Owner | S15 |
| [ ] | R16 | One blog post per week | Dev + Owner | S16 |
| [ ] | R17 | Monthly report: Search Console, Google profile, WhatsApp clicks, what changed and why | Dev | S17, S19 |
| [ ] | R18 | Local links and mentions | Dev + Owner | S18 |
| [ ] | R19 | After 2 months: adjust keywords and titles from real queries | Dev | S17 |

## Phase 5 — Improvements worth offering

Ranked by value for this kind of business. Each one is a separate spec when the owner agrees.

1. **Ad landing pages** — one focused page per ad group (e.g. "katlanır cam balkon fiyatları") with the calculator and nothing to distract. Usually the biggest win for someone paying for ads.
2. **Project gallery with filters** (system, district) — proof of work; feeds district pages later (S20).
3. **Before/after slider** on cam balkon pages.
4. **WhatsApp Business setup** for him: catalogue, quick replies, away message, labels for leads.
5. **Review QR cards / stickers** for the van and invoices.
6. **District pages** once there are ≥ 5 real jobs in a district (S20).
7. **Video** on the home and cam balkon pages (YouTube embed, loads only on click).

## Phase 6 — Handoff

What professional freelancers hand over, so the client is never stuck:

| ✓ | ID | Item |
| --- | --- | --- |
| [ ] | H1 | **He owns everything:** domain, GitHub, Google accounts, Search Console, Ads, Business Profile — all on his email; you keep collaborator access only as long as agreed |
| [ ] | H2 | **Handoff document** (Turkish, short): logins list (stored by him, not in the doc), how to edit prices/photos/posts, who to call, what not to touch |
| [ ] | H3 | **Short screen-recorded videos** (2–3 min each): change a price, add a job photo, publish a post |
| [ ] | H4 | **Backups:** the GitHub repo is the backup of the site; photos originals in his Google Drive |
| [ ] | H5 | **Maintenance agreement** (D8): what's included monthly (report, posts, updates, fixes), response time, price; what's extra |
| [ ] | H6 | **Uptime monitor** (free, e.g. UptimeRobot) alerting his email if the site goes down |
| [ ] | H7 | **Portfolio rights**: ask permission to show the site (and before/after numbers) in your CV and portfolio |
| [ ] | H8 | **Final report**: what was built, decisions (link the ADRs), baseline numbers at launch for later comparison |
