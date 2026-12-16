---
name: comments-aside
description: Improves code comment quality and avoids hiding code issues with excuses or follow ups. Use while coding.
metadata:
  stack: foundations-stack
---

# Comments Aside

Code should explain what it does. Architecture decision records
should explain why decisions were made. Types, tests and validation
should enforce constraints.

## Classify Comments

Classify every comment before removing it:

- Redundant: Explains what the code already says. Delete it.
- Stale: Describes behavior that no longer exists. Delete it.
- Excuse: Justifies a workaround or poor implementation.
  Fix the root cause and delete the comment.
- Decision Record: Explains a significant engineering decision.
  Preserve the reasoning in an ADR and delete the comment.

## Fix Root Causes

Remove the need for the comment, not just the comment itself.
Implement the smallest root-cause fix within scope. Do not
introduce another workaround or expand the scope of the task.
If the root cause is outside scope, report it for future resolution.

## Enforce Rather Than Explain

Where possible, replace comments with expressive naming, types,
tests, runtime validation or lint rules. A constraint enforced
by code is more reliable than a constraint described in a comment.

## Exceptions

Preserve comments only when the information cannot reasonably
be expressed elsewhere, including:

- Required legal and license headers.
- Public API documentation.
- Unavoidable external constraints.
- Required tooling directives.

Do not remove information simply to achieve zero comments.
Do not introduce abstractions simply to avoid writing a comment.
