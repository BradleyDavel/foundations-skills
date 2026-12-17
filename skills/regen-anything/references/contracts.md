# Preserve the contract across interfaces

Describe the required operations before choosing their implementation. Use the project's existing task, `TEST.md`, application cases, and recording files. Add a new manifest only when a real consumer needs one.

## Define externally visible behavior

For each required operation, identify the current backend entry point, input shape, preconditions, output, error behavior, persistent changes, and a check that can establish the result. Link the supporting source or evidence.

For command-line behavior include argv, stdin, stdout, stderr, exit status, working directory, file outputs, ordering, encoding, and overwrite policy. For an HTTP surface include method, path, status, headers that affect consumers, response body, and relevant state transitions.

For a stateful operation, include the sequence leading to the state and what a later read must observe. Equal return values can conceal incompatible state. Keep failures, partial writes, repeated activation, and retry behavior in the same contract.

## Move between stages

| Handoff | Preserve | Verify |
| --- | --- | --- |
| Investigation to implementation | Evidence provenance, confidence, scope, and unresolved claims | Expected behavior comes from observation or an agreed specification |
| Backend to CLI | Operation arguments, data formats, errors, and effects | The installed command invokes the real backend and exposes its result truthfully |
| CLI to Rust unit | The relevant original functions and callers, input corpus, and unit end state | Recordings represent the operation the command actually needs |
| Rust unit to CLI | Public API, error mapping, units, ordering, and lifetime expectations | Replay the installed command after the unit passes its own gate |
| Incremental app to standalone Rust | Entry points, packaging, external behavior, and remaining obligations | Application replay passes with zero fallback and lift succeeds |

Keep the CLI's canonical implementation on the original backend until the replacement has earned activation under the requested scope. Use a separate implementation change for a deliberate bug fix or behavior difference so its acceptance remains visible.

## JSON and interactive behavior

Machine-readable mode writes the declared JSON result to stdout. Put diagnostics and progress on stderr and return a meaningful nonzero status on failure. Preserve machine-readable errors where the command contract provides them. Disable decorative output in JSON mode.

Keep one-shot commands and REPL commands on the same core operations. An interactive shell can provide convenient formatting and history. It must not maintain a different version of the data model or mutation semantics.

Define what no arguments mean. An interactive default must remain usable on a terminal and must not hang a non-interactive agent waiting for input. Test stdin handling and EOF. Preserve existing invocation behavior when modifying a published command.

## Cover difficult cases

Select cases that exercise the contract's actual boundaries. Include empty and long input, invalid syntax, missing files, Unicode, order-sensitive data, expected errors, and supported state transitions. Add domain cases such as timestamps, coordinate systems, lossless exports, or numerical limits where the operation uses them.

Reconstruction coverage is limited to the observed surface and declared cases. A passing unit recording does not establish every application feature. Carry those limits into [verification](verification.md).
