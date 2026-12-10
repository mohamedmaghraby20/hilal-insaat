# specs/ — how this project is planned and built

This project uses **spec-driven development**: before any code is written, we write down *what* we are building and *why* (the spec), then *how* (the plan), then the small steps (the tasks). The AI assistant implements from those documents instead of from a one-line chat message.

**Why:** a chat message is forgotten after the session; a spec stays in the repo. It makes the AI's work predictable, lets you review the idea before any code exists, and leaves a record of every decision for whoever works on the site next (including future you).

## The loop

```text
 idea ──► /spec ──► spec.md (Draft) ──► you answer open questions, set Approved
                                              │
            /plan ──► plan.md ◄────────────────┘
                         │
            /tasks ──► tasks.md
                         │
         /implement ──► code, one task at a time, ticked and committed
                         │
                       Done: product.md updated, ADR written if a lasting decision was made
```

| Document | Answers | Written by | Changes how often |
| --- | --- | --- | --- |
| [constitution.md](constitution.md) | Rules that always apply | You (AI drafts) | Rarely; amendments dated |
| [product.md](product.md) | What the site is today | AI, after each feature | After each feature |
| [../DESIGN.md](../DESIGN.md) | How things look: tokens + rules (Google Labs DESIGN.md format) | AI, reviewed by you | When the design changes |
| [roadmap.md](roadmap.md) | Every remaining task, in order, to handoff | AI, ticked by you | Every working session |
| [client-inputs.md](client-inputs.md) | What we need from the owner (content, media, decisions, accounts) | AI, ticked by you | As answers arrive |
| [seo/audit.md](seo/audit.md) · [seo/playbook.md](seo/playbook.md) | SEO state today · steps to rank, with official sources | AI | Audit before launch; playbook monthly |
| `features/NNN/spec.md` | What and why | AI from your idea, approved by you | Until Approved |
| `features/NNN/plan.md` | How | AI | Before implementation |
| `features/NNN/tasks.md` | Steps, in order | AI | Ticked during implementation |
| `decisions/ADR-NNNN.md` | A lasting choice and its alternatives | AI | Once; superseded, never edited |

Templates are in [_templates/](_templates/).

## Slash commands (in Claude Code)

- `/spec <idea>` — create the next numbered feature spec from a description
- `/plan <NNN>` — write the plan for an approved spec
- `/tasks <NNN>` — break the plan into tasks
- `/implement <NNN>` — carry out the tasks, verifying and committing as it goes
- `/adr <decision>` — record a decision

## Status of every spec

| # | Feature | Status |
| --- | --- | --- |
| 001 | [Site foundation](features/001-site-foundation/spec.md) | Done |
| 002 | [Site design: grid + glass](features/002-site-design/spec.md) | Done |
| 003 | [EN/AR/RU home pages](features/003-multilingual-home/spec.md) | Done |
| 004 | [Launch readiness](features/004-launch-readiness/spec.md) | Draft — waiting for the owner's material |
| 005 | [Cam Rehberi blog](features/005-cam-rehberi-blog/spec.md) | Draft |
| 006 | [Inner pages in EN/AR/RU](features/006-inner-pages-i18n/spec.md) | Draft — decide after launch |
| 007 | [Conversion tracking](features/007-conversion-tracking/spec.md) | Draft — needs decision D7 |
| 008 | [Design system: DESIGN.md, layered CSS, token check](features/008-design-system/spec.md) | In progress |
| 009 | [Pre-launch SEO fixes](features/009-seo-fixes/spec.md) | In progress |

## Decisions

| ADR | Decision | Status |
| --- | --- | --- |
| [0001](decisions/ADR-0001-astro-static-site.md) | Astro static site | Accepted |
| [0002](decisions/ADR-0002-github-pages-actions.md) | GitHub Pages + Actions deploy | Accepted |
| [0003](decisions/ADR-0003-domain.md) | Web address: paid domain recommended, DigitalPlat fallback | Proposed — owner (D1) |
| [0004](decisions/ADR-0004-whatsapp-first-conversion.md) | WhatsApp as primary conversion | Accepted |
| [0005](decisions/ADR-0005-design-direction.md) | Design direction: grid + glass | Accepted |
| [0006](decisions/ADR-0006-languages.md) | Turkish site + EN/AR/RU home pages | Accepted |
| [0007](decisions/ADR-0007-owner-content-editing.md) | Owner edits prices/photos/posts via Pages CMS | Proposed — owner (D3) |
| [0008](decisions/ADR-0008-lead-capture.md) | WhatsApp + call; email form optional | Proposed — owner (D4) |
| [0009](decisions/ADR-0009-prices-on-site.md) | Show starting m² prices + calculator | Proposed — owner (D2) |
| [0010](decisions/ADR-0010-blog-content.md) | Blog: AI-assisted, sourced, owner-reviewed | Proposed — owner (D5) |
| [0011](decisions/ADR-0011-plain-css-with-tokens.md) | Plain CSS + tokens, not Tailwind | Accepted |
| [0012](decisions/ADR-0012-design-md.md) | Design system as root DESIGN.md | Accepted |
| [0013](decisions/ADR-0013-design-md-linter.md) | Official DESIGN.md linter for the token check | Proposed |
