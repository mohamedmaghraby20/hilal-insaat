---
description: Implement a feature from its tasks.md, one verified task at a time
argument-hint: <spec number, e.g. 005>
---

Implement spec $ARGUMENTS.

1. Read `CLAUDE.md`, `specs/constitution.md`, `DESIGN.md`, and the feature's `spec.md`, `plan.md` and `tasks.md`. If tasks.md is missing, stop and suggest `/tasks $ARGUMENTS`.
2. Set the spec status to `In progress`.
3. Take the first unticked task. Make only that change. Verify it as the task says (at minimum `npm run build`; for anything visible, check the page in the browser preview at 375px and 1440px, and the Arabic page if layout changed). Tick it in tasks.md.
4. Commit after each task or small group of related tasks, with a message that names the spec (`spec $ARGUMENTS: ...`).
5. If something in the spec or plan turns out wrong or unclear, stop and ask; do not quietly change the spec to fit the code.
6. When every task is ticked: tick the spec's acceptance criteria you verified, update `specs/product.md` if the site's scope changed, set status `Done`, update the table in `specs/README.md`, accept or write the ADRs the plan called for. Then apply the end-of-work rule in `CLAUDE.md`: update `HANDOFF.md`, the roadmap and the project report doc. Push only when the user asks.
