# Build a CLI over the working backend

Use the behavior contract to expose the operations the user needs. Reuse the real software's engine, library, API, or command-line interface. Inspect its backend and data model before designing a replacement interface.

## Map the software

Locate entry points, domain operations, file formats, configuration, state, undo or transaction support, and existing commands. Connect each requested operation to the backend capability that performs it. Where only a shipped application is available, retain the relevant [investigation findings](investigation.md) and mark unresolved behavior.

Prefer direct library calls or a supported backend executable. Keep subprocess invocation in a backend module with explicit executable discovery, argv, working directory, timeout behavior, and error mapping. Preserve arguments as separate values. Avoid constructing shell command strings from user input.

For an MCP-backed application, inspect the available schemas and map operations explicitly. Establish connection ownership, initialization, timeouts, and cleanup. A transport error is separate from an application error or a completed remote mutation.

## Design one operation layer

Use a Python Click harness for the Regen package format unless the requested interface has another established language or format. Group commands around the software's actual operations. Share core operations between one-shot commands and the REPL.

Define inspection commands before mutation commands. Specify output format, error status, file effects, overwrite behavior, and state persistence. Use `--json` for the machine interface. Read [contracts](contracts.md) and [sessions](sessions.md) before implementing stateful operations.

Build an export or render path through the actual backend. Check the produced file's format and useful content. An intermediate document alone cannot establish that the application's renderer can consume it.

## Implement and test the requested workflows

1. Map the backend operations, data formats, and missing capabilities.
2. Define command groups, JSON output, state ownership, and interactive behavior.
3. Implement inspection, mutation, backend integration, and required export paths.
4. Record the representative success, failure, and recovery scenarios in `TEST.md`.
5. Test core logic and real backend workflows, including installed-command subprocesses.
6. Record actual verification results and coverage limits.
7. Generate the CLI's agent skill, install locally, and repeat its core task.

Scale the test plan to the workflow. Keep expected behavior explicit before implementing its tests. Do not manufacture estimated test counts or add placeholder suites to satisfy a format.

Use the bundled `repl_skin.py` when a REPL serves the task. Copy it into the generated package's utilities, preserve its notices, and keep its formatting out of JSON mode. A non-interactive command must not unexpectedly wait for terminal input.

## Refine an existing harness

Inventory its commands, data model, tests, packaging, and supported backend version. Compare requested behavior against the real application. Preserve published names and behavior unless the request includes a compatibility change. Add operations at the narrowest useful layer and rerun their affected workflows.

Use [previews](previews.md) for meaningful visual output, [packaging](packaging.md) for installation and skill generation, and [verification](verification.md) before delivering.

If a Rust implementation is also requested, establish a passing CLI baseline first. Port a suitable backend unit using [Rust migration](rust.md), then replay the same installed command cases against the changed backend.
