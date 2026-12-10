# ADR-0008 — Lead capture: WhatsApp and calls, form optional

**Status:** Proposed — owner decides (client input D4) · **Date:** 2026-12-10

## Context
ADR-0004 made WhatsApp the primary action. Some visitors (desktop, office hours, people who don't want to message first) prefer leaving their details. A static site cannot send email itself; it needs a form service.

## Options
1. **WhatsApp + call only** (today) — nothing to maintain, the owner already lives in WhatsApp, every lead arrives in one place.
2. **Short "keşif talebi" form → email** via a free form service (Web3Forms, Formspree) — name, phone, district, service, optional photo. Needs a spam guard and a **KVKK** notice (Turkey's data protection law) because it collects personal data; leads go to his email, which he must check.
3. **Form → WhatsApp** — the form only pre-fills a WhatsApp message (no data stored). Already how the price calculator works.

## Recommendation
Launch with 1 + 3. Add 2 only if he says he wants leads by email or misses leads outside WhatsApp hours. Whatever is chosen, each lead action is measured (spec 007) so the choice can be revisited with numbers.

## Consequences
No personal data stored by the site at launch, so KVKK needs only a short privacy note for analytics cookies. Adding a form later is a small feature spec.
