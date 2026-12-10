---
description: Create the next numbered feature spec (what and why, no code)
argument-hint: <short description of the feature or change>
---

Create a new feature spec for: $ARGUMENTS

1. Read `specs/README.md`, `specs/constitution.md` and `specs/product.md`.
2. Find the highest number in `specs/features/` and use the next one (three digits). Make a short kebab-case slug from the idea.
3. Copy `specs/_templates/spec.md` to `specs/features/NNN-slug/spec.md` and fill it: problem, goal with a measurable outcome, user stories, testable acceptance criteria, content needed, out of scope, open questions. Status `Draft`, today's date.
4. Describe *what* and *why* only. No file names, components or code in the spec.
5. Never invent business facts; anything that must come from the owner goes under "Content and data needed" or "Open questions".
6. Add the spec to the status table in `specs/README.md`.
7. Do not write code. Reply with the spec's path, a two-line summary, and the open questions the user must answer before setting the status to `Approved`.
