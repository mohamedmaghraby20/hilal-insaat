# ADR-0011 — Plain CSS with design tokens, not Tailwind

**Status:** Accepted · **Date:** 2026-12-10

## Context
The site is styled with one hand-written stylesheet (`src/styles/global.css`) using CSS custom properties as tokens. The question was whether to move to Tailwind CSS, which many developers and AI tools default to.

## Options
1. **Plain CSS + tokens** (current) — semantic class names (`.btn-accent`, `.svc-row`), tokens in `:root`, modern CSS (grid, `clamp()`, logical properties for Arabic).
2. **Tailwind CSS** — utility classes in the markup; fast for building many screens, strong AI familiarity.
3. **CSS Modules / scoped Astro styles** — styles per component.

## Decision
Stay with plain CSS + tokens. Split it into files by layer (tokens, base, layout, components) when spec 008 runs, and use Astro scoped styles for one-off component details.

## Why
- **Small, finished design system:** about 20 components already exist; Tailwind's speed advantage is for building lots of new UI.
- **Performance:** the CSS is already small; Tailwind would not make the page faster.
- **Right-to-left Arabic** is handled with logical properties in one place; Tailwind can do it but spreads `rtl:` variants through every template.
- **Readable for the next developer and for AI:** `DESIGN.md` maps each component to one class; markup stays short for four languages.
- **No migration risk** on a design the owner already approved.

## When to revisit
If the site grows into many new page types or a team joins that works in Tailwind. `DESIGN.md` tokens can be exported to a Tailwind theme, so the door stays open.
