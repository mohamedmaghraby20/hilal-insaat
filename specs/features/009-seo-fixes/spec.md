# 009 — Pre-launch SEO fixes

**Status:** In progress · **Created:** 2026-12-10 · **Owner:** project lead

## Problem
The SEO audit (`specs/seo/audit.md`, problems P1–P4) found issues that break constitution article 2: English, Russian and Arabic titles longer than 60 characters, two descriptions longer than 160, 12 home page photos without alt text, and a `robots.txt` sitemap line that points to a missing URL on the preview address.

## Goal
Every page passes the constitution's SEO rules before the owner's content arrives, so launch only needs content.

## Acceptance criteria
- [ ] All `<title>` ≤ 60 characters and descriptions ≤ 160 in all four languages (counted on the built pages)
- [ ] Every content photo has a descriptive alt text in the page's language; decorative images keep `alt=""`
- [ ] `robots.txt` sitemap URL includes the base path and returns 200 on the preview
- [ ] A small script `npm run check:seo` reports title/description length, H1 count, missing alt and canonical for every built page; used in the deploy workflow
- [ ] Four languages changed together

## Out of scope
Real content (004), keyword changes (wait for Keyword Planner and Search Console data).
