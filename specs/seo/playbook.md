# SEO playbook — how this site will rank

The steps, in order, each tied to an official source and a task ID in [roadmap.md](../roadmap.md). Written to be followed by you (or an AI agent) without guessing.

**Principle from Google:** make the site for people first, accurate and useful; technical SEO only helps Google understand it ([Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)). There are no shortcuts, and nobody can guarantee a #1 position ([Do you need an SEO?](https://developers.google.com/search/docs/fundamentals/do-i-need-seo)).

---

## Stage 1 — Before launch (site and research)

| ID | Step | Source |
| --- | --- | --- |
| S1 | Fix audit problems P1–P4 (titles, descriptions, alt text, robots.txt) | [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) |
| S2 | Get volume and cost for every keyword in the map with **Keyword Planner**; reorder page priorities by demand | [Google Ads: Keyword Planner](https://support.google.com/google-ads/answer/7337243) |
| S3 | Research AR/RU/EN phrases; for Russian also **Yandex Wordstat** | [Yandex Wordstat](https://wordstat.yandex.com/) |
| S4 | Check the top 10 results for each main phrase: what do they answer that we don't? | — |
| S5 | List 30–40 blog questions from Autocomplete and "People also ask", ranked by S2 volume | — |
| S6 | Fill structured data with real name, phone, address, hours, `sameAs` (his social and Maps links); test in the **Rich Results Test** | [LocalBusiness structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business), [Rich Results Test](https://search.google.com/test/rich-results) |
| S7 | Real photos with descriptive file names and alt text; one image per job with district + system | [Image SEO](https://developers.google.com/search/docs/appearance/google-images) |
| S8 | Launch on the **final domain** only, then remove `noindex` | [Site moves](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) (avoid needing one) |

## Stage 2 — Launch week

| ID | Step | Source |
| --- | --- | --- |
| S9 | Add the site to **Google Search Console** (domain property, owner's account), submit the sitemap, request indexing for home + main service pages | [Get started with Search Console](https://support.google.com/webmasters/answer/10267942), [Submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap#addsitemap) |
| S10 | **Bing Webmaster Tools** (import from Search Console; Bing also feeds ChatGPT search) and **Yandex Webmaster** | [Bing Webmaster Tools](https://www.bing.com/webmasters), [Yandex Webmaster](https://webmaster.yandex.com/) |
| S11 | **Google Business Profile**: correct primary category (glass / cam balkon trade), all real services, service area districts, hours, website link to the home page, 10+ real photos, business description | [Tips to improve your local ranking](https://support.google.com/business/answer/7091), [Guidelines for representing your business](https://support.google.com/business/answer/3038177) |
| S12 | **Same name, address, phone (NAP)** everywhere: website, Google, Yandex Maps, Apple Business Connect, Bing Places, Facebook, Instagram | [Guidelines for representing your business](https://support.google.com/business/answer/3038177) |
| S13 | Turn on conversion measurement (calls, WhatsApp clicks) — spec 007 | [Google Ads conversion tracking](https://support.google.com/google-ads/answer/1722022) |

## Stage 3 — First 90 days (ongoing)

| ID | Step | Cadence | Source |
| --- | --- | --- | --- |
| S14 | **Reviews:** after every job, the owner sends the review link on WhatsApp (and a QR card). Ask every customer — never only happy ones, never pay or offer discounts for reviews, never write fake ones. Reply to every review | Every job | [Prohibited content: fake engagement](https://support.google.com/contributionpolicy/answer/7400114), [Read & reply to reviews](https://support.google.com/business/answer/3474050) |
| S15 | **Google Business Profile posts and photos**: a finished job with district and system | Weekly | [Add photos](https://support.google.com/business/answer/6103862) |
| S16 | **Blog posts** (spec 005), one question per post, his photos, sources | Weekly | [Using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content), [Spam policies: scaled content abuse](https://developers.google.com/search/docs/essentials/spam-policies#scaled-content) |
| S17 | **Search Console review**: queries with impressions but low clicks → improve that page's title/description or answer; check Page indexing errors | Monthly | [Performance report](https://support.google.com/webmasters/answer/7576553) |
| S18 | **Local links and mentions**: building managers (site yönetimi), local directories, suppliers' dealer pages, neighbourhood Facebook groups — real relationships only, no bought links | Monthly | [Spam policies: link spam](https://developers.google.com/search/docs/essentials/spam-policies#link-spam) |
| S19 | **Speed and health check**: PageSpeed Insights on home + top service page; broken links | Monthly | [PageSpeed Insights](https://pagespeed.web.dev/) |
| S20 | **District pages** only where there's real content (jobs done there, local photos). No copied pages with only the district name swapped | When ≥ 5 jobs in a district | [Spam policies: doorway abuse](https://developers.google.com/search/docs/essentials/spam-policies#doorways) |

## What to expect

- Google Business Profile and Ads bring the first customers; organic results build over **3–6 months** for local phrases with low competition, longer for "cam balkon fiyatları".
- The strongest single signal we can influence is **reviews + photos on the Google profile**. The website's job is to turn that visit into a WhatsApp message.
- Measure monthly: Search Console clicks and impressions, Google profile calls and direction requests, WhatsApp clicks from the site.
