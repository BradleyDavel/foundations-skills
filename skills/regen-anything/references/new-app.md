# Build a new Rust CLI from a specification

Use this path when there is no original implementation and the user wants a new Rust command-line tool. Establish a behavior specification and representative cases. An investigation may supply useful constraints, but a different application's observed results are not automatically the new application's contract.

## Define the externally visible behavior

Describe commands, arguments, stdin, stdout, stderr, exit status, formats, file effects, configuration, and supported environments. Include valid cases, useful failures, and the difficult domain boundaries. Resolve missing decisions that change the application before encoding them as expected results.

Create the project with the installed tool.

```sh
regen migrate new "<new-project>" --json
```

Inspect the generated `spec/` layout and initial failing implementation. Put concrete cases in the tool's supported specification format. They should fail for a meaningful missing behavior before the implementation is complete.

## Preserve approval ownership

`regen migrate spec approve` is the user's approval step. Do not invoke it or modify its approval records on the user's behalf. The tool keeps this separate from MCP so an implementing agent cannot certify its own acceptance cases.

Prepare the concrete cases for review and explain unresolved choices. Continue independent implementation work that does not depend on an undecided behavior. Changed approved cases need their required user approval again before they can count toward completion.

## Implement and verify

Build from the agreed command contract. Use existing libraries for supported formats and platform behavior. Keep machine-readable output separate from terminal presentation. Apply the relevant [CLI](cli.md), [session](sessions.md), and [packaging](packaging.md) guidance to the chosen Rust interface.

```sh
regen migrate spec check "<project>"
```

Check the installed command help for the exact project argument and options. `spec check` runs the specification cases and the tool's Rust quality checks. A passing compilation does not substitute for passing approved cases.

For an existing original, use [migration](rust.md) or [whole-app migration](whole-app.md) instead. Recordings and approved new-application cases establish different forms of acceptance. Report which one supports the delivered application.
