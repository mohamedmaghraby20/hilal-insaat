# ADR-0012 — Design system as `DESIGN.md` at the repo root

**Status:** Accepted · **Date:** 2026-12-10

## Context
The design rules lived in `specs/design-system.md` as prose and tables. AI coding tools now read a root `DESIGN.md` the way they read `CLAUDE.md`. Google Labs published an open DESIGN.md format: YAML design tokens (colors, typography, rounded, spacing, motion, components) in front matter plus prose sections in a fixed order. Its tokens follow the W3C Design Tokens format and can be exported to `tokens.json` or a Tailwind theme.

## Decision
Move the design system to `DESIGN.md` at the root, in that format. Its tokens are the documented values; the CSS custom properties in the stylesheet must equal them. Spec 008 adds a check so the two cannot drift.

## Alternatives considered
- Keep `specs/design-system.md` — works, but not where tools look and not machine-readable.
- Separate `tokens.json` + Style Dictionary build — the professional choice for multi-platform systems; over-built for one website.

## Consequences
One file tells a person or an AI how anything should look. `CLAUDE.md` points to it; the constitution names it as the design reference.
