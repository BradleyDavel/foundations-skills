# Choose the required stages

Identify what the user supplied and what they want delivered. Capture the target version, available source, runtime access, required operations, environment, and compatibility expectations in the project's existing task or test document.

## Route by evidence and outcome

| Material available | Useful first step | What it establishes |
| --- | --- | --- |
| Complete source and tests | Inspect the entry points, implementation, and callers | Source behavior and existing expectations |
| Shipped JavaScript, Electron, or ASAR package | Regen application analysis | Static application structure and candidate boundaries |
| Native executable or packaged application | Regen artifact inventory and the selected analysis provider | Artifact structure and provider-specific findings |
| Running application or recorded traffic | A scoped observation or capture | Behavior observed in that environment |
| A feature specification with no implementation | Define externally checkable cases | The agreed behavior for the new application |

Use the strongest available evidence for each question. A complete repository does not need a reverse-engineering pass to explain its architecture. A packaged runtime may still need inspection when its shipped behavior differs from the source.

## Choose an implementation boundary

Prefer an existing stable API or CLI when it performs the requested operation. A new harness should make that operation reliably callable and observable. Reconstruct missing logic only when the task requires an implementation and the available backend cannot be reused.

For Rust work, identify the unit and its callers. Inspect the planner's `exports`, `bridgeable`, `platforms`, dependency notes, and `start_here`. A readiness score describes the inspected unit under the planner's rules. It does not prove that a useful port exists or that it will be faster.

Keep browser presentation code in its supported environment unless the requested end state includes a different frontend architecture. Measure bridge costs before moving small operations called repeatedly from a hot loop.

## Define the end state

Distinguish an investigation, a new command interface, a compatible reconstruction, an incremental port, and a standalone Rust replacement. Use an existing user decision where it answers the question. Clarify only the missing decisions that change the implementation or acceptance criteria.

For a Rust unit, establish whether its bindings remain public, act as temporary scaffolding, or lead to replacement. Record that choice through `bridge --end-state`. For a whole app, track remaining source-language fallbacks until lift succeeds.

Keep original implementations and supplied evidence intact while comparing candidates. A combined workflow earns its additional steps by preserving a useful contract across stages. Do not claim an improvement over the original workflows from file counts, successful tool startup, or the use of all three tools.

Continue with [investigation](investigation.md), [contracts](contracts.md), [CLI construction](cli.md), or [Rust migration](rust.md) according to the selected outcome.
