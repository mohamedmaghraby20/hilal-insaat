# ADR-0003 — Web address (domain)

**Status:** Proposed — owner decides (client input D1) · **Date:** 2026-12-08 · **Revised:** 2026-12-10

## Context
The owner first asked for no paid domain. He will spend on Google Ads from day one, so the address appears in every ad, on his Google listing, his van and business cards. A domain does not rank higher just because it is paid, but people trust and remember a clean address, and it must never change once Google has indexed it.

## Options

| | GitHub Pages address | Free DigitalPlat domain | Paid domain (`.com.tr` / `.com`) |
| --- | --- | --- | --- |
| Example | `kullanici.github.io/cam-sitesi` | `markaadi.dpdns.org` | `markaadi.com.tr` |
| Cost | Free | Free | Small yearly fee |
| Looks like a business | No | Partly | Yes |
| Needs | His GitHub account (E2) | His email + phone to register (E1, E3) | Registrar account; `.com.tr` needs Turkish ID or tax number |
| Risk | URL tied to a GitHub username | Free-domain service can change rules (its `.us.kg` extension stopped being free); some filters distrust free domains | Must renew every year |
| Business email (`info@…`) | No | Possible, awkward | Yes |

## Recommendation
A **paid domain in his name**, registered by him (we guide). If he refuses: **DigitalPlat `.dpdns.org`**, registered with his business email. Stay on `github.io` only as a temporary preview — never launch (remove `noindex`) on it, because moving after indexing loses ranking time.

## Consequences
Whatever he picks, the switch is the same few steps: `public/CNAME`, `SITE_URL` in `site.ts`, `BASE=/`, DNS records, HTTPS in the Pages settings. Done in spec 004 before `noindex` is removed.
