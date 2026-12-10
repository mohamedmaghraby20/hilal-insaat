# 004 — Launch readiness

**Status:** Draft · **Created:** 2026-12-10 · **Owner:** project lead

## Problem
The site is a public draft: brand, numbers, prices, reviews and photos are placeholders, and every page is `noindex`. It cannot rank or be shared widely in this state.

## Goal
Replace every placeholder with the owner's real material, move to the final address, and open the site to Google. Done when the site is indexed and contains no placeholder.

## User stories
- As a searcher, I find the business on Google and see its real name, work and reviews.
- As the owner, I can share one stable link on WhatsApp and in ads.

## Acceptance criteria
- [ ] No element with `class="ph"` remains; draft ribbon removed
- [ ] Sample reviews removed or replaced by real Google reviews used with permission
- [ ] Brand name and logo in all four languages; `business.name` set
- [ ] Owner's own photos replace every stock photo
- [ ] Final domain connected (`public/CNAME`, `SITE_URL`, `BASE=/`), HTTPS works
- [ ] `noindex` removed; sitemap submitted in Google Search Console and Bing Webmaster Tools
- [ ] Rich Results Test passes on home, one service page and FAQ
- [ ] Lighthouse mobile ≥ 90 in all four categories on home and /cam-balkon/
- [ ] Old Cloudflare preview link updated or removed

## Content and data needed
Everything in [`specs/client-inputs.md`](../../client-inputs.md); order of work in [`specs/roadmap.md`](../../roadmap.md) phases 2–3.

## Out of scope
Google Business Profile setup (owner's task, guided separately), blog posts (005), inner page translations (006).

## Open questions
- [ ] Show starting m² prices publicly, or only the calculator? — owner
- [ ] Final brand name and domain — owner
- [ ] Is the site visit free? — owner
