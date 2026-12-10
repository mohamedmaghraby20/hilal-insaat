# Product spec — what the site is today

The living description of the whole site. Feature specs change it; when a feature is `Done`, this file is updated to match.

**Last updated:** 2026-12-10 · **Live (draft):** https://mohamedmaghraby20.github.io/cam-sitesi/

## Purpose

A local glass company on Istanbul's European side needs to be found on Google for glass searches in its districts and to turn visitors into WhatsApp messages and calls. The owner runs Google Ads himself, so the site must also convert paid traffic.

**Success looks like:** the business appears in the map pack and first page for "cam balkon + district" searches; WhatsApp and phone clicks per week grow; ad landing pages convert better than a generic page.

## Audiences

| Audience | Comes from | Wants |
| --- | --- | --- |
| Homeowner in Esenyurt / Beylikdüzü / Avcılar … | Google search, Maps, ads | A price, proof the firm is local and reliable, a quick way to ask |
| Someone comparing firms | "… cam balkon firmaları / yorumlar" | Real work, reviews, clear process |
| Arabic, Russian, English speakers living locally | Search in their language, word of mouth | The same, in their language |
| Shop / office owners | Search for cam bölme, korkuluk | Proof of commercial work |

## Pages

| URL | Purpose | Main search phrase | Languages |
| --- | --- | --- | --- |
| `/` | Home: hero + quick price, services, projects, prices, steps, reviews, FAQ, guide, contact | cam firması Esenyurt | TR, EN `/en/`, AR `/ar/`, RU `/ru/` |
| `/cam-balkon/` | Glass balcony systems (katlanır, sürme, giyotin) | cam balkon Esenyurt | TR |
| `/isicam/` | Double glazing, window glass | ısıcam fiyatları / değişimi | TR |
| `/dusakabin/` | Shower enclosures | duşakabin Esenyurt | TR |
| `/cam-balkon-tamiri/` | Repair and service | cam balkon tamiri Esenyurt | TR |
| `/cam-korkuluk-cam-bolme/` | Glass railings and partitions | cam korkuluk / cam bölme ofis | TR |
| `/cam-balkon-fiyatlari/` | Price factors + full price calculator | cam balkon fiyatları hesaplama 2026 | TR |
| `/hizmet-bolgeleri/` | Districts served | İstanbul Avrupa yakası cam firması | TR |
| `/sss/` | FAQ | ısıcam nedir, su alır mı … | TR |
| `/iletisim/` | Contact, WhatsApp message builder | — | TR |
| `/404/` | Not found | — | TR |
| `/robots.txt`, `/llms.txt`, sitemap | Crawlers and AI assistants | — | — |

## Features

- **Quick price box** (home hero): system + width + height → m² → opens WhatsApp with a pre-filled message in the page language. No prices shown until the owner provides them.
- **Price calculator** (`/cam-balkon-fiyatlari/`): adds district and balcony shape; shows a price range only if `priceSystems[].pricePerM2` is set.
- **Service switcher**: hovering a service swaps the large photo.
- **Project slider**: horizontal, arrow buttons, RTL-aware.
- **Reviews**: frosted cards over a photo. Currently samples (placeholder).
- **FAQ** with FAQPage structured data.
- **Language switcher** TR/EN/AR/RU; Arabic right-to-left.
- **Mobile bottom bar**: Call, WhatsApp, Get a price.
- **Draft mode**: ribbon at the top, `noindex` on every page, placeholders underlined.

## State of content

| Content | State |
| --- | --- |
| Brand name and logo | Placeholder ("Marka Adı" in four languages) |
| Phones, WhatsApp, address, hours | From the owner, to be re-confirmed |
| Districts, services list | Proposed, to be confirmed |
| Years, job count, starting prices | Placeholder |
| Reviews | Sample, must be replaced or removed before launch |
| Photos | Stock (Unsplash), to be replaced with the owner's work |
| Blog (Cam Rehberi) | Four topics listed as "coming soon"; no posts |

## Not in scope (for now)

Online payment, booking calendar, customer accounts, CMS, inner pages in EN/AR/RU (see spec 006), blog posts (see spec 005).
