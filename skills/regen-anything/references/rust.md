# Migrate a unit against its original behavior

Use the installed Regen CLI or its advertised MCP tools. Select a source unit with a real callable boundary and an original implementation that can be exercised. Investigation findings help locate that unit. They cannot replace its recording.

## Establish fit

```sh
regen migrate analyze "<repo>" --json
```

Read the actual plan's units, dependency order, risks, `exports`, `bridgeable`, platforms, and `start_here`. Ready files with zero bridgeable exports are insufficient reason to scaffold a port. Check excluded files and dependencies before accepting the plan's coverage.

When the objective is speed, profile the user's real workload before choosing a unit. Include calls across the bridge in the performance question. An operation that already delegates to native code may have little useful work to move.

For a user request limited to accelerating a supported workload, `regen migrate go -- <workload>` can prepare the hottest suitable unit. Inspect its stage and proposed scope. Do not delegate the port through `--agent` unless that delegation is part of the authorized task.

## Record the agreed boundary

Establish the unit's end state from the request or clarify it when missing. `replace` leads to replacement, `bindings` retains the public bridge, and `scaffold` uses temporary bindings.

```sh
regen migrate bridge "<repo>" "<unit>" --end-state bindings
regen migrate record "<crate>"
regen migrate cases "<crate>"
regen migrate contract "<crate>" --json
```

Use the actual end state in place of the example. Keep `cases.jsonl`, recording metadata, and the contract digest. Add relevant real inputs through the documented `--inputs` format. Record reachable errors and state transitions. Preserve the recording while changing the port.

Read [language semantics](semantics.md) before translating code. Write the implementation in `src/port.rs`; preserve generated glue. Use `refresh` when a changed signature needs regenerated bindings. Do not add defaults, coercions, error replacements, or bug fixes that the original does not perform.

## Prove the unit and the caller

```sh
regen migrate build "<crate>"
regen migrate diff "<crate>"
regen migrate bench "<crate>"
regen migrate gate "<crate>"
```

Run the benchmark when speed or an existing performance budget is part of acceptance. Report the original, port, bridge cost, workload, environment, and verdict. A slower caller needs optimization, a larger batch boundary, or retention of the original according to the task's priorities.

A passing gate includes the tool's formatting, lint, test, recording, and compatibility checks. A built binary alone establishes none of those comparisons. Use `contract --check <digest>` against a built bridge for the independent strict contract check when it applies.

Fix mismatches in the port. Do not edit recordings, suppress failures, raise a size or performance allowance, ignore ordering, or widen tolerances to obtain a pass. A deliberate accepted difference needs a user decision and the tool's explicit representation. Report any weakening with its effect on the verdict.

## Activate within the authorized end state

Use shadow mode where supported to retain original results while observing mismatches. Check the installed version's language support before promising shadow or partial enable behavior. `enable` edits source, and `disable` restores the managed change. Honor the user's existing cutover authorization and preserve a working rollback until the end state allows its removal.

After activation, repeat the original caller workload and [CLI contract](contracts.md). Keep unrelated units in the original implementation. For a whole-app replacement, continue with [whole-app migration](whole-app.md).
