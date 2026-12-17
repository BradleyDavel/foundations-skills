# Carry evidence across stages

Regen evidence, CLI workflow cases, and Rust recordings have distinct owners and formats. Connect them through the behavior they establish. Preserve the original files and identifiers.

| Artifact | What it can support | What the next stage still needs |
| --- | --- | --- |
| Static Regen analysis | Candidate operations, implementation boundaries, and uncertainty | Runtime observations for claims about execution |
| Regen runtime observation | Behavior seen on a particular target and state | Repeatable acceptance cases with the same preconditions |
| Exported Evidence bundle | Portable evidence records and their provenance | A consumer that supports that bundle and the relevant evidence role |
| CLI workflow cases | Command behavior, output, and state transitions | Unit-level inputs and an original implementation for Rust recording |
| Rust `cases.jsonl` and recording metadata | Recorded function or state behavior | A built bridge, comparison, gate, and caller-level checks |

An Evidence ID is a reference to a record. It is not a Rust input file or a substitute for executing the original. Avoid introducing a conversion that invents expected results or loses errors, state, units, or ordering.

## Read the right record

Use complete inline evidence when it answers the question. When a result is a summary view, inspect `normalized_result.parent_evidence_id` before passing the complete source to another analysis tool. The view's own `evidence_id` identifies only that view.

Retained references belong to their owning connection and ledger. Where the tool supports it, use a `retained-evidence` reference instead of resending the full record. Preserve source role, target identity, and coverage. A retained native function record cannot stand in for a managed-method record.

Inspect selected evidence pages or views when more detail matters. Do not repeat the producer merely because a client preview was truncated. Export required evidence before resetting its investigation or ending the session.

## Portable CLI analysis

Regen can analyze a JavaScript package while retaining complete evidence and returning a compact result.

```sh
regen inspect analyze-javascript-application "<application>" --detail summary --evidence_output "<new-bundle.json>" --json
```

The saved CLI result can wrap the view under `summary` and report the bundle under `evidence_bundle`. Read the actual response shape before selecting fields. A summary's coverage describes its view. Preserve limitations about unselected sources and unresolved relationships from the complete analysis.

Commands advertising `--evidence-bundle` can resolve supported references from an explicitly selected exported bundle. Use their actual schemas. Do not assume arbitrary file selectors or evidence roles are interchangeable.

## Keep baselines stable

Record the target artifact digest or source revision beside each claim and scenario. Keep runtime inputs, command argv, working directory, environment settings relevant to behavior, expected output, and side effects with the scenario. Avoid storing unrelated ambient environment values.

A change to the source, backend, recording options, or target version can invalidate the comparison. Re-establish the relevant baseline and rerun affected checks before treating the replacement as compatible.

Continue with [contracts](contracts.md) to turn supported findings into acceptance criteria.
