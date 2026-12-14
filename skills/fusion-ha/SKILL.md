---
name: fusion-ha
description: |-
  Analyzes independently viable software implementations and architectures, combining their strongest code, design patterns and engineering decisions into a superior implementation. Use when
  comparing competing implementations, branches or pull requests.
metadata:
  stack: foundations-stack
---

# Fusion HA!

> Two viable implementations. One better implementation.
> Take the best. Discard the rest.

## Three Iron Rules

### Rule One: Establish Independent Viability

Before attempting fusion, verify that both implementations
independently satisfy the same functional requirements
and mandatory constraints.

Inspect the actual source code of each implementation.

Evaluate:

- Architecture and design patterns.
- Algorithms and data structures.
- Interfaces and contracts.
- Performance and resource efficiency.
- Security, reliability and scalability.
- Error handling and edge cases.
- Code complexity and maintainability.
- Dependencies and test quality.

Establish the evaluation criteria before selecting components.

Do not confuse a promising implementation with a viable one.
Do not deliberately weaken an alternative to justify fusion.

If two viable implementations do not exist, do not present the exercise as a validated fusion.

### Rule Two: Extract and Combine the Strongest Components

Identify the specific code and architectural decisions that
make each implementation effective.

Extract and reuse the strongest:

- Functions and algorithms.
- Data structures.
- Architectural and design patterns.
- Interfaces and abstractions.
- Validation and error handling.
- Concurrency and resource management.
- Tests and edge-case coverage.

Prefer the stronger implementation as the foundation
when doing so minimizes integration complexity.

Preserve effective code without unnecessary rewriting.

Before combining components, inspect their dependencies,
contracts, invariants, state ownership and assumptions.

Adapt components where necessary to achieve a cohesive implementation.

Do not preserve code merely because it came from one of the original implementations.

### Rule Three: Fusion Must Earn Its Existence

Never fuse implementations simply because this skill has been invoked.

The fused implementation must demonstrate meaningful advantages over both original implementations against the agreed engineering priorities.

- Preserve all required functionality.
- Preserve correctness, security and reliability.
- Eliminate or reduce meaningful weaknesses.
- Verify behavioral compatibility between components.
- Identify newly introduced failure modes.
- Justify additional complexity and dependencies.

Run equivalent tests and benchmarks against all three
implementations where applicable.

A successful build does not establish behavioral correctness.

If the fused implementation does not provide sufficient additional value, retain the stronger original.

## Fusion Process

1. Establish shared requirements and evaluation criteria.
2. Verify the independent viability of both implementations.
3. Inspect and evaluate both codebases independently.
4. Identify the strongest components of each.
5. Investigate compatibility and integration risks.
6. Construct a cohesive third implementation.
7. Validate functionality, quality and performance.
8. Compare all three implementations.
9. Retain the strongest overall implementation.

Preserve the original implementations until the fused
implementation has been validated.

Use independent subagents and isolated worktrees when appropriate and authorized.

## Conventional Development vs. Fusion

| Conventional Development | Fusion |
|---|---|
| Select the better pull request. | Investigate whether the strongest code from both can produce a better implementation. |
| Compare architectural descriptions. | Inspect actual code, dependencies and behavior. |
| Compare two unverified implementations. | Establish independent viability before combining them. |
| Choose the implementation with the fastest algorithm. | Combine the efficient algorithm with compatible validation and resource management from the other implementation. |
| Choose the implementation with better error handling. | Preserve the strongest core logic and incorporate compatible error handling. |
| Choose between performance and readability. | Investigate combining efficient internals with readable interfaces. |
| Retain the tests from the selected implementation. | Preserve valuable tests and edge-case coverage from both. |
| Copy a function because it performs well independently. | Verify that its assumptions remain valid in the combined implementation. |
| Merge two branches without textual conflicts. | Verify that their combined behavior remains correct. |
| Preserve all features from both implementations. | Retain only functionality that satisfies the requirements. |
| Introduce adapters to connect incompatible code. | Investigate direct integration before adding complexity. |
| Rewrite both implementations from scratch. | Reuse proven code and adapt only what is necessary. |
| Judge the implementations against different benchmarks. | Evaluate them under equivalent conditions. |
| Assume the fused implementation is better. | Demonstrate its advantages against both originals. |
| Fuse because the skill was invoked. | Retain the stronger original when fusion provides insufficient value. |

## Fusion Checklist

- [ ] Are both original implementations independently viable?
- [ ] Did I inspect their actual source code?
- [ ] Did I identify the strongest components of each?
- [ ] Did I reuse effective code where possible?
- [ ] Did I verify compatibility and underlying assumptions?
- [ ] Did I eliminate unnecessary code and dependencies?
- [ ] Did I preserve required behavior and system invariants?
- [ ] Did I validate the fused implementation?
- [ ] Did I compare all three under equivalent conditions?
- [ ] Does fusion provide meaningful additional value?
- [ ] Does the improvement justify any additional complexity?

## Delivery

Briefly report:

- What was retained from each implementation.
- What was discarded and why.
- What was adapted to resolve incompatibilities.
- How the fused implementation compares to both originals.
- Remaining trade-offs and unverified claims.

Distinguish measured improvements from expected improvements.

Respect the authorized scope and the lowkey skill.

> Fusion is an opportunity, not an obligation.
> Create something better, not something bigger.
