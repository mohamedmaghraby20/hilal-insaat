# ADR-0001 — Build with Astro as a static site

**Status:** Accepted · **Date:** 2026-12-08

## Context
A small local business site that must rank on Google, load fast on phones, cost nothing to host, and grow to 30–40 blog posts. The first preview was a single hand-written HTML file.

## Decision
Use Astro (static output): pages are built to plain HTML at build time, shared components keep pages consistent, Markdown can hold blog posts later.

## Alternatives considered
- Plain HTML — hard to keep 10+ pages consistent.
- WordPress — needs paid hosting, plugins and security updates; slower.
- Next.js — built for web apps; ships more JavaScript than needed.
- Wix / Webflow — monthly cost, less control over SEO details.

## Consequences
Fast pages and free hosting. Editing needs a developer (no CMS); acceptable while the developer manages the site.
