# SEO audit — is the site ready?

**Date:** 2026-12-10 · Checked on the built site (`npm run build`, all 14 pages) and the live preview.

## Verdict

**The technical base is ready; the site is not.** The structure, speed and markup are what Google asks for. What's missing is what only the owner can give (real name, photos, facts, reviews) and the work that only starts after launch (Search Console, Google Business Profile, reviews, posts). Nothing ranks while `noindex` is on — that's intended until launch.

## What is already done (keep it)

| Area | State | Google guidance |
| --- | --- | --- |
| Static HTML, real text in the page | ✓ every page | [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) |
| One H1 per page, unique titles and descriptions (Turkish pages) | ✓ titles 48–59 chars, descriptions 128–154 | [Title links](https://developers.google.com/search/docs/appearance/title-link), [Snippets](https://developers.google.com/search/docs/appearance/snippet) |
| Canonical URL on every page | ✓ | [Canonicalization](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) |
| `hreflang` between TR/EN/AR/RU home pages | ✓ | [Localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions) |
| Structured data: LocalBusiness (HomeAndConstructionBusiness), Service, Offer, FAQPage, BreadcrumbList | ✓ generated from `site.ts` | [LocalBusiness](https://developers.google.com/search/docs/appearance/structured-data/local-business) |
| Sitemap with correct URLs, robots.txt | ✓ sitemap; robots has one bug (below) | [Sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) |
| Fast pages: WebP responsive images, self-hosted fonts, almost no JavaScript | ✓ | [Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals) |
| Mobile layout, tap-to-call and WhatsApp everywhere | ✓ checked at 375px | [Mobile-first indexing](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing) |
| Keyword map: one main phrase per page | ✓ (see keywords below) | |
| `llms.txt` for AI search | ✓ (low impact, cheap) | |

## Problems found (P1–P4 fixed 2026-12-10 by the pre-launch SEO fixes, spec 009)

| # | Problem | Where | Fix |
| --- | --- | --- | --- |
| P1 | Titles too long: EN 84, RU 81, AR 71 characters (rule: ≤ 60) — Google cuts them | `/en/ /ru/ /ar/` | **Fixed:** EN 56, RU 58, AR 47 with the placeholder brand; `npm run check:seo` guards it on every deploy |
| P2 | Descriptions too long: EN 169, RU 163 (rule: ≤ 160) | `/en/ /ru/` | **Fixed:** EN 154, RU 156 |
| P3 | 12 of 18 home page photos have empty `alt` — invisible to Google Images | home, all languages | **Fixed:** 17 of 18 photos describe what they show, in the page's language; the reviews backdrop stays decorative. No districts: the photos are stock, so a district would be an invented fact. Add system + district with the owner's photos (R4) |
| P4 | `robots.txt` points to `/sitemap-index.xml` at the domain root, which is a 404 on the preview address | `src/pages/robots.txt.ts` | **Fixed:** built from the base path; `/cam-sitesi/sitemap-index.xml` returns 200 |
| P5 | All photos are stock | everywhere | Owner's photos (client input B1) |
| P6 | Brand, numbers, prices, reviews are placeholders | everywhere | Client inputs A1–A4, D2 |
| P7 | Structured data has placeholder name, phone, address; no `sameAs`, no `geo` | `site.ts` | Fill from C1–C4 |
| P8 | Service-page photo alts say "camla kapatılmış balkon" (enclosed glass balcony) but the stock photos `cam-balkon-cephe` and `cam-balkon-daire` show balconies with **glass railings** | `site.ts` services, `/cam-balkon/` | Correct the alts, or better, replace the photos with the owner's cam balkon work (R4) |

## Keywords — final or not?

**Not final. They are a good first map, validated only for *what* people search, not *how many*.**

| What we have | What's missing | How to get it |
| --- | --- | --- |
| Turkish Google Autocomplete phrases (2026-12-08): district + camcı, cam balkon + district, prices, repair, "nedir" questions, phrases to avoid | **Search volume and ad cost** per phrase | **Google Ads Keyword Planner** in the owner's Ads account (free) — task S2 |
| One main phrase per page | **Real queries** that show his pages | **Search Console** → Performance, 4–8 weeks after launch — task S10 |
| — | **Arabic, Russian, English** search phrases (not researched yet) | Keyword Planner per language + Yandex Wordstat for Russian — task S3 |
| — | Competitor gaps (what Karadeniz Mimari etc. rank for) | Manual check of top 10 results for each main phrase — task S4 |
| — | Blog topics list ranked by demand | "People also ask" + Autocomplete questions — task S5 |

Rule for later: **keywords are adjusted from Search Console data, not guessed.** After launch, a title or section is changed only when the data shows a phrase with impressions but few clicks.

## Off-site factors (outside the code, biggest impact on local ranking)

Google ranks local results on **relevance, distance and prominence** ([How Google ranks local results](https://support.google.com/business/answer/7091)). Distance we can't change. Relevance and prominence come mostly from the **Google Business Profile** (category, services, photos, reviews) and consistent listings elsewhere. Today: the owner's profile is unverified by us, category unknown, no review routine. See the playbook.
