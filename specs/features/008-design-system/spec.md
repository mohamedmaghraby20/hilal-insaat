# 008 — Design system: DESIGN.md, layered CSS, token check

**Status:** Done · **Created:** 2026-12-10 · **Owner:** project lead

## Problem
The design rules are now written in `DESIGN.md` (ADR-0012), but the code still has one single 500-line `global.css` with a "v2" label, and nothing stops the CSS values and `DESIGN.md` from drifting apart. An AI agent or a new developer has to read the whole stylesheet to find a token.

## Goal
`DESIGN.md` and the stylesheet always agree, and styles are easy to find. No visible change to the site.

## User stories
- As a developer (or Claude), I read `DESIGN.md` and know which token and class to use, without opening the CSS.
- As the project lead, I'm warned if someone changes a colour in CSS without updating `DESIGN.md`.

## Acceptance criteria
- [x] `src/styles/` split into `tokens.css`, `base.css`, `layout.css`, `components.css`, imported in that order; no "v2" labels left in code
- [x] Every `DESIGN.md` front-matter token has a matching CSS custom property with the same value
- [x] `npm run check:design` fails if a token differs or is missing; it runs in the deploy workflow before the build
- [x] Site looks identical before and after (screenshots at 1440px and 375px, TR and AR) — checked as a computed-style fingerprint of every element on 8 pages × 2 widths
- [x] `npm run build` succeeds; CSS grows by no more than the new token declarations (≤ +2 KB raw); no other rule grows — 36 522 → 37 859 bytes (+1.3 KB raw, +0.3 KB gzip) *(amended 2026-12-10: the token criterion above adds ~50 properties)*

## Out of scope
New components or visual changes; Tailwind (ADR-0011); dark mode.

## Open questions
- [x] Use the official `@google/design.md` linter as a dev dependency, or a small script of our own? → **The official linter** (decided 2026-12-10), pinned. It cannot read CSS, so a small compare script checks its token export against `tokens.css` (ADR-0013).
