# Replace an application with a standalone Rust build

Use this path when the requested end state is a pure Rust application or library. Keep its public interface and original behavior available as the comparison baseline throughout the migration.

## Establish the application surface

Inventory executable entry points, subcommands, HTTP routes, library exports, data formats, startup behavior, external dependencies, and persistent state. Use source, documentation, existing tests, and relevant shipped-artifact evidence. Keep undecided capabilities visible.

Run whole-app analysis and review dependency fit. Inspect the installed command's schema and output for scope exclusions, retained source-language pieces, blocked units, and external requirements.

```sh
regen migrate analyze "<repo>" --whole-app --json
regen migrate obligations "<repo>" --json
```

Use `app record` to capture the original CLI or server with representative cases. Read its command help for the target shape and input format. The original must be reproducible enough to establish the behavior the new build will preserve.

## Migrate through a working front door

Use `app front-door` to scaffold the Rust entry point while preserving original fallback behavior. At this stage, passing replay with complete fallback establishes the front door's behavior. It does not establish a migrated application.

Port suitable units through [the unit workflow](rust.md). After a unit passes its gate, use `app wire` to connect the operation and rerun application replay. Keep public CLI, HTTP, file, or library contracts stable while moving implementation.

A Python CLI harness can remain the interface during an incremental backend port. A pure Rust end state eventually needs the actual public operations served by the Rust front door. Make that architectural choice explicit and preserve the same acceptance cases.

## Account for what the recording misses

Use the obligation ledger and supported source mappings to identify undocumented or unexercised operations. Inspect stored fallback observations when they reveal original behavior outside the current recording.

User waivers, behavior decisions, and completeness attestations remain user decisions. Do not write them to conceal missing implementation or to make lift pass. A successful replay over a small case set cannot establish coverage of every operation the original offers.

When several contributors work on the migration, give each unit and its generated paths one active owner. Keep claims and integration checkpoints in the project's existing map. Do not allow two workers to change the same recording or generated bindings independently.

## Lift and verify the shipped result

Before `app lift`, require passing application replay, passing unit gates, zero fallback, and resolved obligations under the agreed end state.

```sh
regen migrate obligations "<repo>" --check
regen migrate app lift "<repo>"
```

Use the installed command's actual arguments when it needs a selected executable or environment. Verify the final standalone binary or crate through its installed public interface. Check required output files, packaging, dependencies, supported platforms, and startup behavior.

Use `app drift` after relevant upstream changes to compare the recording with both the original and the replacement. Report remaining coverage limits and user-accepted differences. Preserve the original until the authorized cutover permits its removal.
