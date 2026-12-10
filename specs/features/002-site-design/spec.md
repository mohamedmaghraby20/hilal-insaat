# 002 — Site design: grid + glass

**Status:** Done (retroactive record) · **Created:** 2026-12-09

## Problem
The first design looked like a generic tech/booking site, not a glass company.

## Goal
A glass-industry look that makes the owner's ordinary photos look premium and converts visitors. Decision recorded in ADR-0005; rules in [`DESIGN.md`](../../../DESIGN.md).

## What was delivered
- New tokens, fonts (Inter, Inter Tight), 3px corners, 4-column hairline grid
- Home page: stepped hero with quick price box, intro statement, service switcher, project slider, price band, steps, frosted reviews, FAQ, guide cards, contact split, outlined wordmark footer
- Hover and scroll motion; inner pages restyled through shared CSS
- Placeholder content in `site.ts`, marked with `.ph`

## Acceptance criteria
- [x] Matches the concept the owner approved, on desktop and phone
- [x] No edge shading on photos; one accent colour
- [x] Builds; checked at 375px and 1440px
