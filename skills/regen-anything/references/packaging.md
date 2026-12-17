# Install the command and its agent skill

Use the project's established packaging conventions. For a Regen Python harness, preserve its PEP 420 namespace layout so independently installed harnesses can coexist.

```text
agent-harness/
  setup.py
  regen_cli/
    software/
      __init__.py
      __main__.py
      software_cli.py
      core/
      utils/
      skills/SKILL.md
      tests/
```

The shared `regen_cli/` directory has no `__init__.py`. Each application package does. Discover packages with `find_namespace_packages(include=["regen_cli.*"])`, declare runtime dependencies actually used by the application, include the packaged skill, and expose the command through a console entry point.

Install into the requested environment and run the installed command as a subprocess. Verify command discovery, help, JSON output, a representative backend operation, and a declared failure. Importing the source module alone does not test the installed entry point.

## Generate discoverable instructions

Use the bundled `scripts/skill_generator.py` and `scripts/templates/SKILL.md.template` to extract the harness's command metadata. Supply an explicit canonical output path.

```sh
python "<regen>/scripts/skill_generator.py" "<repo>/agent-harness" --output "<repo>/skills/regen-cli-software/SKILL.md"
```

The generator also writes the compatibility copy under the harness package's `skills/` directory. Its default repository-root assumption comes from a multi-application layout. An explicit output path keeps a standalone project's skill inside that project.

Read the generated file. Check its name, activation description, prerequisites, command examples, error behavior, and real capabilities. Remove unsupported examples. Document the producer and consumer interfaces separately when previews exist. Verify that canonical and packaged copies match.

The generator can use Jinja2 when installed and has a plain-Python fallback. Validate the produced frontmatter in the environment actually used for generation.

## Preserve replacement compatibility

A Rust-backed Python harness can keep its public command and package layout while replacing a selected implementation unit. Test distribution of the native component on supported platforms and verify the installed command against the same original cases.

A standalone Rust command uses its Rust package and binary conventions. Preserve the agreed external command contract during a whole-app migration. Generate agent instructions for the executable that is actually shipped, with its real installation prerequisites.

Local installation and publication are separate actions. Publish only when the user's task authorizes the destination and release. Preserve applicable bundled license notices when copying helper code into generated projects.
