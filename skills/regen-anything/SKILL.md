---
name: regen-anything
description: Investigate software, expose its real capabilities through an agent-usable CLI, and rebuild or migrate selected parts to Rust while checking behavior against the original. Use for Regen requests, shipped-app investigation, CLI harness creation or refinement, evidence-backed reconstruction, Rust migrations, or new Rust CLI applications. Route ordinary source analysis directly to repository tools and use only the stages needed for the requested outcome.
metadata:
  stack: foundations-stack
---

# Regen Anything

Regen includes its investigation implementation, migration implementation, and CLI-building helpers. Establish what the software does, make the required operations callable, and replace implementation where the task calls for it. Carry the evidence and acceptance cases across each change.

## Run Regen

Use the Regen MCP connection when it is loaded. Investigation tools use the `inspect_` prefix, migration tools use `migrate_`, and `cli_generate_skill` produces instructions for generated CLI applications. These tools execute the implementations bundled in this skill.

The same implementation is available through the local entry point. Replace `<regen>` with this skill's absolute directory.

```sh
node "<regen>/scripts/regen.mjs" doctor --json
node "<regen>/scripts/regen.mjs" inspect --help
node "<regen>/scripts/regen.mjs" migrate --help
node "<regen>/scripts/regen.mjs" capabilities --json
```

Use `node "<regen>/scripts/regen.mjs" mcp` for the server. An installed `regen` command can replace the `node` invocation. No other agent skill or separately installed investigation or migration application is required. Node.js, Python, the Rust compiler for builds, and task-specific analysis providers or target applications remain runtime prerequisites.

## Select the work

Identify the target, available source or runtime, requested result, and behavior that must remain compatible. Read [scope and routing](references/scope.md) before choosing a tool.

| Requested outcome | Start here | Completion evidence |
| --- | --- | --- |
| Explain a shipped app, package, or binary | [Investigation](references/investigation.md) | Findings linked to evidence, coverage, and remaining unknowns |
| Understand a complete source repository | Source files and existing tests | A source-backed account of the relevant behavior |
| Make software operable through commands | [CLI construction](references/cli.md) | Installed commands complete real workflows against the backend |
| Reconstruct behavior from a shipped product | [Evidence](references/evidence.md), then [contracts](references/contracts.md) | The implementation passes the observed external behavior cases |
| Port a unit or accelerate a workload with Rust | [Rust migration](references/rust.md) | Matching recorded cases, a passing gate, and relevant caller measurements |
| Replace an entire application with Rust | [Whole-app migration](references/whole-app.md) | Application replay, unit gates, obligation coverage, and a successful lift |
| Create a new Rust command-line application | [New applications](references/new-app.md) | User-approved specification cases pass against the built application |

An investigation can finish with findings. A CLI can keep its original backend. A Rust migration can retain an existing command interface. Complete the stages that serve the request without adding the others as prerequisites.

## Establish the behavior contract

Use the [contract guide](references/contracts.md) to connect the requested operations to their current implementation, inputs, results, errors, and side effects. Preserve version and artifact identity. State which claims come from source, static analysis, runtime observations, and inference.

- Keep investigation Evidence IDs, exported bundles, original source, and application recordings as separate artifacts with explicit relationships.
- A static call edge can identify a place to inspect. Expected runtime results must come from observed behavior or an explicitly approved specification.
- A CLI wrapper adds a command interface to the real backend. A Rust port changes implementation behind a contract. Check each boundary independently.
- Keep the original available during comparison. After a change to the original, establish a fresh baseline before accepting the replacement.

## Investigate when evidence requires it

Use Regen's `inspect_` tools or its `inspect` command family for shipped artifacts and requested runtime evidence. Use the available schemas and the [target routing guide](references/investigation.md). Complete source repositories can usually be inspected with normal repository tools.

Start with the result that answers the question. For large graphs, request a summary, retain the complete bundle, and inspect selected modules or evidence pages. Distinguish a summary view's ID from its complete parent's ID. Export needed evidence before ending its owning session. Read [evidence handling](references/evidence.md), [runtime observation](references/runtime.md), and [recovery](references/recovery.md) when those paths apply.

## Build the command interface

Follow [CLI construction](references/cli.md). Identify and invoke the real engine, API, or executable. Keep one-shot commands and the interactive interface on the same operations.

- Define stdout, stderr, exit status, JSON output, and input behavior in [contracts](references/contracts.md).
- Make [session mutations](references/sessions.md) consistent across processes. Commit successful changes once and preserve valid state on failure.
- Add [previews](references/previews.md) when rendered or inspectable output helps complete the task. Keep them tied to the actual backend and state.
- [Package and install](references/packaging.md) the command, then test the installed entry point and generate its agent skill.

The bundled [REPL, preview, and skill-generation helpers](references/tooling.md) support this work. Use them where they fit the generated application.

## Rebuild or migrate deliberately

For Rust work, use [migration](references/rust.md) and the [language semantics guide](references/semantics.md). Inspect exports, bridgeable operations, platform constraints, and dependency fit. A file marked ready by a planner can still expose no bridgeable operations.

Record the original before implementing the port. Preserve its behavior through `bridge`, `record`, `build`, `diff`, and `gate`. Measure the real caller when speed is the objective. Retain the original implementation where a port fails the agreed behavior or performance criteria.

For a CLI backed by a migrated unit, replay the installed command contract after the unit passes its own gate. Function comparisons do not establish command output, file effects, interactive behavior, or deployment compatibility. A whole-app replacement also needs application replay and obligation checks.

Honor existing authorization for the requested build or migration. Ask when a new behavior difference, relaxed comparison, destructive cutover, publication, or other consequential action needs a decision that the user has not already made. Keep specification approval and obligation waivers with the user. Continue independent work when one decision is pending.

## Verify and deliver

Use [verification](references/verification.md) for the relevant stage. Match versions, inputs, state, workload, and environment when comparing alternatives. Report actual test results and measured performance separately.

Explain what changed, how the original behavior was established, which backend the final command uses, and which checks passed. Include remaining coverage limits and accepted differences. If a required engine or compiler is absent, identify the affected checks precisely and complete the work supported by the available tools.

The [tooling guide](references/tooling.md) describes Regen's bundled code, native capability namespaces, supported build, and runtime prerequisites.
