# 005 — Cam Rehberi (blog)

**Status:** Draft · **Created:** 2026-12-10

## Problem
Many searches are questions ("ısıcam nedir", "katlanır mı sürme mi", "cam balkon için yönetim izni") that service pages do not answer in depth. The home page lists four guide topics as "coming soon".

## Goal
A Turkish blog of 30–40 useful articles over time that brings in question searches and links readers to the matching service page. Success: guide pages receive search impressions in Search Console within three months of launch.

## User stories
- As a homeowner researching, I get a clear answer and a way to ask for a price.
- As the developer, I add a post by writing one Markdown file.

## Acceptance criteria
- [ ] Posts are Markdown files in an Astro content collection with typed front matter (title, description, date, category, cover photo, related service)
- [ ] `/rehber/` lists posts by date and category; each post at `/rehber/<slug>/`
- [ ] Each post: Article JSON-LD, breadcrumb, one H1, cover via `Photo`, a call-to-action to WhatsApp and a link to the related service page
- [ ] Home page guide cards link to real posts; "coming soon" removed for published ones
- [ ] Posts appear in the sitemap
- [ ] First four posts written from the keyword research topics

## Out of scope
Comments, author pages, newsletter, translations of posts.

## Open questions
- [ ] Who reviews technical accuracy of posts (the owner)? — owner
- [ ] Publishing rhythm — project lead
