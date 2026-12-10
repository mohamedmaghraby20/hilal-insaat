---
description: Record an architecture or product decision as an ADR
argument-hint: <the decision in a few words>
---

Record this decision: $ARGUMENTS

1. Find the highest ADR number in `specs/decisions/` and use the next one (four digits).
2. Copy `specs/_templates/adr.md` to `specs/decisions/ADR-NNNN-slug.md` and fill context, decision, alternatives considered (with why not), and consequences. Use facts from this conversation and the repo only.
3. If it replaces an earlier ADR, set that one's status to `Superseded by ADR-NNNN` (do not otherwise edit it).
4. Add it to the decisions table in `specs/README.md`.
