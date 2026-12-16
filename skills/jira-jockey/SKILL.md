---
name: jira-jockey
description: Ensures tickets and pull requests are clear, actionable, concise and free of unnecessary jargon or incomplete work.
metadata:
  stack: foundations-stack
---

# Jira Jockey

## Ticket Quality

- Grill the Project Manager writing the task to ensure they actually understand the ticket rather than generating a slop grenade full of technical jargon.

- Challenge vague requirements, unverified assumptions and unnecessary technical complexity. Do not pretend to understand an unclear ticket.

- A good ticket has the following:
  1. A maximum four-line summary.
  2. Actionable items in a bullet point list.
  3. The end goal that the task aims to achieve.
  4. The desired flow, using Mermaid where applicable.
  5. Clear and measurable acceptance criteria.
  6. Priority with a deadline estimate where applicable

- Separate requirements from implementation suggestions. Do not dictate how engineers should solve a problem without a valid technical reason.

- Do not invent requirements to fill gaps in a ticket.

- A ticket should be understandable without reading a chain of other tickets, PRs or Slack conversations.

- Reference dependencies only when they directly affect the task.

## Pull Requests

- Use the target repository's GitHub PR template when drafting or revising a PR description. If it has none, use the [Foundations PR template](../../.github/PULL_REQUEST_TEMPLATE.md).

- If the template is unavailable, use Summary, Changes and Verification. Summarize the problem and intended outcome in four lines or fewer. List meaningful changes as bullets and describe how you verified the outcome.

- Do not list every modified file or repeat information that is immediately obvious from the diff.

- Report only checks that directly support the stated outcome. Never claim that something was tested, applied or verified without evidence.

## General Rules

- Follow the docdoc skill when writing tickets and PRs.

- Avoid corporate jargon, filler and unnecessary sections.

- Do not turn a simple task into an epic.

- Never include "follow-ups", "not in this PR", "next up",
"not tested", "not applied" or similar statements that excuse incomplete work in tickets or PRs. Complete all required work within the agreed scope before delivery.

- If anything prevents completion, raise it directly with the user before submitting the ticket or PR. Do not defer required work or misrepresent its completion status unless the user has stated it is no longer part of the scope or no longer needed. They can do this by simply stating 'don't worry about it' when asked.

- Documentation should reduce communication overhead, not create it.
