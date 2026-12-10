# Client inputs — what we need from the owner

Everything the site is waiting for from the owner, in one list. Each item has an ID used in [roadmap.md](roadmap.md) to show which tasks it blocks.

**Privacy:** this file is in a public repo. It lists *what* we need, never the answers. Phone numbers, emails, addresses and account details go to `private/client/` and then into `src/data/site.ts` only when they are meant to be public on the site.

Status: `[ ]` waiting · `[x]` received · `[-]` not needed (owner decided)

---

## A. His words — content only he can give

| ID | Item | Why it matters | Blocks |
| --- | --- | --- | --- |
| A1 | Final **brand name** and **logo** (vector if he has it: SVG, AI, PDF) | Header, footer, titles, Google listing — must match his Google Business Profile exactly | R2, R3, launch |
| A2 | **Services he really offers** (cam balkon types, ısıcam, duşakabin, korkuluk, bölme, tamir, perde/sineklik, other) | We only build pages for real services; a page for a service he doesn't do hurts SEO and wastes ad money | R2 |
| A3 | **Districts he works in** | Service area on the site and in Google; district names in text must be true | R2 |
| A4 | **Business facts:** years in business, number of jobs (roughly), warranty, is the site visit (keşif) free, working hours, how fast he can come | Replaces the placeholder numbers bar and "why us"; Google rewards specific, true facts | R2 |
| A5 | **His story in his own words** — a voice note on WhatsApp is enough (how he started, what he's proud of, how he works) | The "about" and intro text; real experience is what Google's quality guidelines call E-E-A-T | R2 |
| A6 | **Brands and materials** he uses (profile system, glass maker, hardware) — only if he's allowed to name them | Trust line on service pages; brand names are searched ("… yetkili bayi") | R2 |

## B. Media

| ID | Item | Notes | Blocks |
| --- | --- | --- | --- |
| B1 | **Job photos**: 20–40 of his best finished jobs, with the district and system for each ("katlanır, Beylikdüzü") | Phone photos are fine; we clean them up (straighten, brighten, sky). Originals, not WhatsApp-compressed — send as *document* or by Google Drive | R4 |
| B2 | **Before / after pairs** if he has them | Strongest proof for cam balkon | R4 |
| B3 | **Short videos** (10–30 s): a panel folding, a sliding system, the team installing | Used on the site and his Google listing; hosted on YouTube or his Instagram, not in the repo (size) | R4 |
| B4 | Photo of the **team / van / workshop** | Shows a real local company | R4 |
| B5 | **Permission** to show photos of customers' homes (no faces, no door numbers) | Privacy — we blur house numbers and plates | R4 |

## C. Contact details (go to `private/`, then to `site.ts`)

| ID | Item | Blocks |
| --- | --- | --- |
| C1 | **Phone and WhatsApp** number for the site (same number everywhere, also on Google) | R2, R6 |
| C2 | **Address** to show (or "service area business" without a public address) — must match Google | R2, R7 |
| C3 | **Google Business Profile**: which listing is his, and *manager* access for you | R7 |
| C4 | **Social accounts** (Instagram, Facebook, YouTube, TikTok) | R2 (`sameAs` in structured data) |

## D. Decisions — he chooses, we recommend

Each decision has a record in `specs/decisions/` with the options, their trade-offs and our recommendation. Show him the short version; the ADR keeps the reasoning.

| ID | Question | Our recommendation | ADR |
| --- | --- | --- | --- |
| D1 | **Web address:** stay on GitHub Pages, free DigitalPlat domain, or a paid `.com.tr` / `.com`? | A paid domain in his name (small yearly cost, he's already paying for ads). Free DigitalPlat if he refuses to pay. github.io only as a temporary address | [0003](decisions/ADR-0003-domain.md) |
| D2 | **Prices on the site:** show "starting from" m² prices, only the calculator, or "call for price"? | Show *starting from* prices + calculator. People search "cam balkon m2 fiyatı" — a page that answers ranks and filters out bad leads | [0009](decisions/ADR-0009-prices-on-site.md) |
| D3 | **Editing the site himself:** does he want to change prices, text, photos and blog posts without you? | Yes, through a free editor (Pages CMS) for prices, photos and posts; layout and new pages stay with you | [0007](decisions/ADR-0007-owner-content-editing.md) |
| D4 | **Forms:** WhatsApp and calls only, or also a form that emails him? | WhatsApp + call at launch. Add a short "keşif talebi" form to email only if he wants leads outside WhatsApp; it needs a KVKK notice | [0008](decisions/ADR-0008-lead-capture.md) |
| D5 | **Blog content:** does he write, or do we write from real industry sources and he checks? | We write with AI from real sources, he adds his experience and photos, he approves each post | [0010](decisions/ADR-0010-blog-content.md) |
| D6 | **Languages:** keep EN/AR/RU home pages only, or translate service pages too? | Home pages only at launch; translate service pages if Search Console or WhatsApp shows foreign-language customers | [0006](decisions/ADR-0006-languages.md) |
| D7 | **Tracking:** may we measure calls and WhatsApp clicks (GA4 / Google Ads conversion) with a cookie notice? | Yes — without it he can't tell which ads bring customers | [007 spec](features/007-conversion-tracking/spec.md) |
| D8 | **Maintenance after launch:** one-time handoff, or a monthly plan (updates, posts, reports)? | Offer a small monthly plan; SEO is ongoing work | [roadmap §Handoff](roadmap.md#phase-6--handoff) |

## E. Accounts — created by him, in his name

The business must own its accounts. You get access; he keeps ownership. Never register them under your own email.

| ID | Account | What he needs to give | Blocks |
| --- | --- | --- | --- |
| E1 | **Business email** (a Gmail just for the business is fine) | The email + access to it for verification codes | E2–E6 |
| E2 | **GitHub** account | Created with E1; add you as collaborator; the repo is transferred to it at handoff | R8, D3 |
| E3 | **Domain** (DigitalPlat or registrar) | E1, his phone for verification; for `.com.tr` his TC kimlik / tax number | D1, R8 |
| E4 | **Google Search Console** | Ownership on E1; you as full user | R9 |
| E5 | **Google Analytics 4 / Google Ads** access | Who runs his ads? Give you access to link conversions | R10 |
| E6 | **Bing Webmaster Tools**, **Yandex Webmaster** | Can import from Search Console; Yandex matters for Russian speakers | R9 |

## F. Approvals

| ID | What he approves | When |
| --- | --- | --- |
| F1 | Design (done — he liked it) | ✓ 2026-12-09 |
| F2 | Final texts in Turkish (and the translations, by a native speaker if possible) | Before launch |
| F3 | Edited photos (that they still look like his real work) | Before launch |
| F4 | Each blog post | Before publishing |
| F5 | Go-live | Launch day |

## How to collect this

Send him one short WhatsApp message per section, not everything at once. Start with **A1–A4, C1–C3 and E1** — those unblock the most work. A Turkish version of this checklist for him can be generated on request.
