# 001 — Site foundation (Astro, pages, SEO base)

**Status:** Done (retroactive record) · **Created:** 2026-12-08

## Problem
The business needed a fast, search-friendly site for its glass services; the earlier construction preview did not fit.

## Goal
A Turkish site with one page per service, built for local SEO and WhatsApp conversion.

## What was delivered
- Astro static site; pages listed in `specs/product.md`
- Business facts centralised in `src/data/site.ts`; JSON-LD from `src/data/schema.ts` (LocalBusiness, Service, FAQPage, BreadcrumbList)
- Sitemap, robots.txt, llms.txt, canonical URLs, `noindex` draft mode
- Price calculator (m² + WhatsApp message), contact message builder, FAQ from keyword research
- Responsive WebP images, self-hosted fonts

## Acceptance criteria
- [x] Every page has a unique title, description and one H1
- [x] Structured data parses
- [x] Builds without errors; no horizontal scroll at 375px
