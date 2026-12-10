---
description: Break a feature plan into small, ordered, verifiable tasks
argument-hint: <spec number, e.g. 005>
---

Create the task list for spec $ARGUMENTS.

1. Read `specs/features/$ARGUMENTS-*/spec.md` and `plan.md`. If there is no plan, stop and suggest `/plan $ARGUMENTS`.
2. Copy `specs/_templates/tasks.md` next to them and write tasks: each one small enough to finish and verify in one go, in dependency order, each with "verify:" saying how to check it (build, a page at 375px and 1440px, a structured data test, a specific acceptance criterion).
3. Every acceptance criterion in the spec must be covered by at least one task. Include the final task (criteria ticked, `product.md` updated, status `Done`).
4. Set the spec status to `In progress` only when the user says to start. Do not write code.
