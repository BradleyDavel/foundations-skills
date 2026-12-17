# Regen's implementation and commands

The skill contains the implementation it runs. Investigation code, parsers, evidence services, provider adapters, and dependencies live in `engine/investigation/`. Migration code, language adapters, recording and comparison logic, gates, and a Windows x64 executable live in `engine/migration/`. CLI-building helpers live in `scripts/`.

The entry point is `scripts/regen.mjs`. It selects bundled implementations using paths relative to this skill. It does not discover or execute separately installed source applications or load another skill.

## Command families

| Command | Purpose |
| --- | --- |
| `regen inspect <command>` | Artifact inventory, binary and application investigation, runtime observation, evidence, and reconstruction support |
| `regen migrate <command>` | Planning, bridging, recording, comparison, benchmarking, gates, whole-app migration, and specification-driven Rust applications |
| `regen cli-skill <harness> --output <path>` | Generate canonical and packaged instructions for a Python CLI harness |
| `regen capabilities --json` | Describe the available bundled tool catalog |
| `regen doctor --json` | Inspect bundled files, the current platform, and interpreter selection |
| `regen mcp` | Expose the integrated implementation through one stdio MCP server |
| `regen build-migration` | Build the bundled Rust source with Cargo |

If `regen` is not installed as a command, use `node "<regen>/scripts/regen.mjs"` in its place. Use the bundled entry point explicitly when PATH could select another installation.

## MCP interface

The Regen server owns investigation and migration process lifetimes. Investigation tools use `inspect_<operation>` and migration tools use `migrate_<operation>`. Inputs, output schemas, evidence identities, retained state, and errors remain attached to their owning implementation.

Use `regen_status` for loaded capability counts and unavailable components. `cli_generate_skill` exposes the bundled CLI skill generator. Investigation and migration prompts use the same `inspect_` and `migrate_` prefixes. Regen's guides are readable under `regen://guides/`; investigation evidence resources keep the identities returned by their producer. A failing component is reported without hiding capabilities from a component that started successfully.

Cancellation is passed to the executing component. Closing the connection closes its owned transports. Long requests use a one-hour transport timeout by default. `REGEN_REQUEST_TIMEOUT_MS` configures that timeout independently of the implementation's own limits.

## Runtime prerequisites

The investigation runtime needs a supported Node.js version. Python is required for Python helpers and generated Python harnesses. `REGEN_PYTHON` selects an explicit Python executable when PATH would select the wrong one.

The bundled migration executable supports Windows x64 and is checked against its recorded digest before launch. The Rust source is included for local builds and other platforms. `regen build-migration` requires a compatible Rust toolchain and ordinary native build dependencies. A successful local release build takes precedence over the bundled executable.

Native decompilers, mobile runtimes, browser targets, external applications, and compilers remain task-specific prerequisites. A bundled adapter does not establish that its target or provider is installed.

## CLI helpers

| File | Use |
| --- | --- |
| [repl_skin.py](../scripts/repl_skin.py) | Terminal presentation and interactive prompts |
| [preview_bundle.py](../scripts/preview_bundle.py) | Preview manifests, artifact records, cache identity, and live trajectories |
| [skill_generator.py](../scripts/skill_generator.py) | Harness metadata extraction and agent instruction generation |
| [SKILL.md.template](../scripts/templates/SKILL.md.template) | Optional Jinja2 template for generated instructions |

Generated Python harnesses use `regen_cli` and `regen-cli-<software>` names. Preserve an existing application's public interface when extending it. Pass an explicit canonical output path to skill generation.

Copy helpers into generated projects only when needed. Preserve applicable notices. The preview helper uses Python's standard library. Interactive prompts can use `prompt_toolkit`. The skill generator supports Jinja2 and a standard-library fallback.

Code and bundled dependency notices remain in `engine/` and `scripts/LICENSE`. Those files preserve distribution terms and provenance. They are not skill dependencies or workflow entry points.
