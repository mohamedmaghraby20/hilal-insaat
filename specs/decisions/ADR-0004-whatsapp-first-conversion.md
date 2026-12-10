# ADR-0004 — WhatsApp as the primary conversion

**Status:** Accepted · **Date:** 2026-12-08

## Context
Customers in Turkey usually message a tradesperson on WhatsApp before calling. Forms feel slow and are often ignored.

## Decision
Every primary action opens WhatsApp with a pre-filled message in the page's language (the quick price box includes system and measurements). Phone is the secondary action. No contact form submission to a server.

## Alternatives considered
- Contact form with email — needs a backend or third-party service; lower response rate.
- Phone only — loses people who cannot call at work.

## Consequences
No server, no spam handling. Leads arrive on the owner's phone. Conversion tracking must count WhatsApp and phone link clicks.
