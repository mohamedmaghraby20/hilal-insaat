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
| [design-system.md](design-system.md) | How things look | AI, reviewed by you | When the design changes |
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
| 002 | [Design v2 "Delio grid + glass"](features/002-v2-design/spec.md) | Done |
| 003 | [EN/AR/RU home pages](features/003-multilingual-home/spec.md) | Done |
| 004 | [Launch readiness](features/004-launch-readiness/spec.md) | Draft — waiting for the owner's material |
| 005 | [Cam Rehberi blog](features/005-cam-rehberi-blog/spec.md) | Draft |
| 006 | [Inner pages in EN/AR/RU](features/006-inner-pages-i18n/spec.md) | Draft — decide after launch |
| 007 | [Conversion tracking](features/007-conversion-tracking/spec.md) | Draft |

## Decisions

| ADR | Decision | Status |
| --- | --- | --- |
| [0001](decisions/ADR-0001-astro-static-site.md) | Astro static site | Accepted |
| [0002](decisions/ADR-0002-github-pages-actions.md) | GitHub Pages + Actions deploy | Accepted |
| [0003](decisions/ADR-0003-free-domain.md) | Free DigitalPlat domain at launch | Proposed |
| [0004](decisions/ADR-0004-whatsapp-first-conversion.md) | WhatsApp as primary conversion | Accepted |
| [0005](decisions/ADR-0005-design-v2-delio-grid.md) | Design v2 | Accepted |
| [0006](decisions/ADR-0006-languages.md) | Turkish site + EN/AR/RU home pages | Accepted |
