---
description: Write the technical plan for an approved feature spec
argument-hint: <spec number, e.g. 005>
---

Write the plan for spec $ARGUMENTS.

1. Open `specs/features/$ARGUMENTS-*/spec.md`. If its status is not `Approved`, stop and list what blocks approval (usually open questions).
2. Read `specs/constitution.md`, `specs/design-system.md`, `specs/product.md` and the code the feature touches.
3. Copy `specs/_templates/plan.md` next to the spec and fill it: approach (with alternatives and why not), the constitution check table (every article, honestly), files to add or change, risks, and how each acceptance criterion will be verified.
4. If the plan needs a lasting decision (new dependency, third-party service, architecture change), draft an ADR in `specs/decisions/` with status `Proposed`.
5. Do not write code. Reply with a short summary of the approach and anything the user should decide.
