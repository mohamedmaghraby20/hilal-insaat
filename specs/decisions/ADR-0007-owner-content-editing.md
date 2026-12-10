# ADR-0007 — How the owner edits prices, text, photos and posts

**Status:** Proposed — owner decides (client input D3) · **Date:** 2026-12-10

## Context
Today every text and price lives in `src/data/site.ts` and `src/i18n/home.ts`: only a developer can change them. The owner may want to update prices or add a job photo himself. The site is static on GitHub Pages, so there is no server or database for a classic admin panel.

## Options
1. **Developer edits on request** (status quo) — free, safe, but every change waits for you.
2. **Git-based CMS — Pages CMS** (recommended) — a free, open-source web editor that signs in with GitHub and edits files in the repo; each save is a commit and GitHub Actions republishes the site in about a minute. Fields, labels and allowed values are set in one `.pages.yml`. No server for us to run.
3. **Decap / Sveltia CMS** — similar, but on GitHub Pages they need a separate login service (OAuth proxy) that we would host and maintain.
4. **Custom dashboard** (own backend + database) — most flexible, but needs paid hosting, security updates and turns a static site into an app. Over-built for prices and photos.

## Recommendation
Option 2, limited to what is safe for him to change: m² prices, numbers bar, contact details, job photos (with district and system), FAQ answers and blog posts. Layout, new pages and translations stay with the developer. Requires his GitHub account (E2) and moving editable content from `site.ts` into data files (JSON/Markdown) that the CMS can read — a feature spec once decided.

## Consequences
He can update prices the same day without calling you. Every change is versioned and can be undone. A wrong edit still publishes, so fields get validation (numbers only for prices) and you review the history monthly if he takes the maintenance plan.
