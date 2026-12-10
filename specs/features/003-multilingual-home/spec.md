# 003 — English, Arabic and Russian home pages

**Status:** Done (retroactive record) · **Created:** 2026-12-09

## Problem
Many residents of the service area search in Arabic, Russian or English.

## Goal
A full home page in each language, Arabic right-to-left, linked to the Turkish site. Decision recorded in ADR-0006.

## What was delivered
- `src/i18n/home.ts` with tr/en/ar/ru dictionaries; `Home.astro` renders any language
- `/en/`, `/ar/`, `/ru/`; language switcher; `hreflang` links
- RTL via logical CSS properties, mirrored arrows, Noto Sans Arabic
- Brand name replaced by a placeholder in all languages

## Acceptance criteria
- [x] All four home pages build and share the same sections
- [x] Arabic layout mirrors correctly; no horizontal scroll at 375px
- [x] WhatsApp messages are pre-filled in the page language
