# ADR-0006 — Turkish site plus EN/AR/RU home pages

**Status:** Accepted · **Date:** 2026-12-09

## Context
Searches are mostly Turkish, but Esenyurt and Beylikdüzü have large Arabic- and Russian-speaking communities, plus English-speaking residents.

## Decision
Turkish is the full site. English, Arabic (right-to-left) and Russian get a full home page each, from one `Home` component and a dictionary per language in `src/i18n/home.ts`, linked with `hreflang`. Inner pages stay Turkish until spec 006.

## Alternatives considered
- Turkish only — misses those customers.
- Every page in every language — four times the content to write and keep correct.

## Consequences
Cheap to maintain. Every home page text change must be made in four languages. Non-Turkish visitors who open an inner page see Turkish.
