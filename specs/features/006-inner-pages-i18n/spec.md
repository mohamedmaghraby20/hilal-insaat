# 006 — Inner pages in English, Arabic and Russian

**Status:** Draft · **Created:** 2026-12-10

## Problem
EN/AR/RU visitors reach a translated home page, but every service page, the price calculator and the contact page are Turkish only.

## Goal
Translate the service pages, prices page and contact page, so a non-Turkish visitor can go from search to WhatsApp in their language. Start only if the EN/AR/RU home pages bring enquiries (check after launch).

## Acceptance criteria
- [ ] `/en/`, `/ar/`, `/ru/` versions of the five service pages, prices and contact
- [ ] Shared page text moves into dictionaries; one component renders every language
- [ ] `hreflang` links between all language versions of each page
- [ ] Navigation in each language points to that language's pages
- [ ] Arabic pages pass the RTL checks in constitution 6.3

## Out of scope
Blog translations, FAQ page translation unless asked.

## Open questions
- [ ] Is there demand? Decide from enquiries per language after launch — project lead
