# ADR-0002 — Host on GitHub Pages, deploy with GitHub Actions

**Status:** Accepted · **Date:** 2026-12-10

## Context
The owner wants no hosting cost. The first preview used Cloudflare Workers, but `workers.dev` may be blocked in Turkey. Initially built files were copied to `main` by hand.

## Decision
`main` holds the source. `.github/workflows/deploy.yml` builds with `BASE=/<repo>/` and publishes to GitHub Pages on every push. Pages source = GitHub Actions. Repo renamed to `cam-sitesi` (temporary until the brand is known); the old construction preview is archived on branch `construction-site`.

## Alternatives considered
- Built files committed to `main` — mixes source and output, easy to forget a step.
- Cloudflare Pages / Netlify / Vercel — equally good and free; GitHub Pages chosen to keep everything in one place and avoid the workers.dev concern.

## Consequences
Every push to `main` goes live, so `main` must always build. The site lives under `/cam-sitesi/` until a custom domain is connected (then `BASE=/`).
