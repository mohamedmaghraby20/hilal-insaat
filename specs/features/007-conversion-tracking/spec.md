# 007 — Conversion tracking

**Status:** Draft · **Created:** 2026-12-10

## Problem
Nobody can see which pages, languages or ads lead to WhatsApp messages and calls, so the owner cannot judge his ad spend.

## Goal
Count clicks on WhatsApp and phone links (and quick price use) per page and language, visible in Google Analytics and usable as Google Ads conversions.

## Acceptance criteria
- [ ] Analytics loads only after consent, or a cookieless option is chosen (decide in the plan)
- [ ] Events: `whatsapp_click`, `phone_click`, `quick_price_used`, with page and language
- [ ] Events importable as Google Ads conversions
- [ ] Lighthouse Performance stays ≥ 90 (constitution 3.4); justification recorded for the third-party script (constitution 3.3)

## Out of scope
Heatmaps, A/B testing, CRM.

## Open questions
- [ ] Google Analytics 4 or a privacy-friendly alternative (Plausible, Cloudflare Web Analytics)? — project lead
- [ ] Does the owner's Google Ads account already have conversion tags? — owner
