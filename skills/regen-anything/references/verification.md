# Verify the requested outcome

Choose checks that can establish the result being delivered. Keep the original version, inputs, starting state, workload, and environment constant across comparisons.

| Stage | Required evidence for its claim |
| --- | --- |
| Investigation | Target identity, relevant Evidence IDs, examined scope, limitations, and unresolved questions |
| CLI construction | The installed command completes the requested workflow with the actual backend and validates useful output |
| Reconstruction | Observed or specified external cases pass, with coverage stated explicitly |
| Unit migration | The original recording is intact, the built port matches it, and its gate passes |
| Performance improvement | Comparable caller measurements include bridge costs and the relevant workload |
| Whole-app migration | Application replay, unit gates, obligation coverage, zero fallback, and successful lift |
| New Rust application | User-approved cases pass under `spec check` against the built command |

## Test the handoffs

Check the operation at each changed boundary. A unit test can prove a parser rule while an installed-command test catches changed exit status, output encoding, or packaging. A Rust function gate can pass while a CLI wrapper still changes errors or units.

For commands, test actual subprocess invocation, JSON validity, expected stderr and status, invalid inputs, and file effects. For state, include a successful sequence, failure preservation, repeated mutation, and competing writers where supported. For visual exports, inspect the generated format and meaningful content through the real renderer or its consumers.

Run the same contract cases against the original backend and the replacement. Keep test doubles for isolated logic where they help. A simulated backend does not establish that the real application works.

## Inspect difficult success claims

Planner readiness is separate from bridgeable exports and measured benefit. A static feature trace is separate from observed execution. A cached preview is separate from a regenerated frame. Passing application replay with fallback is separate from a standalone Rust implementation.

When a tool reports a partial result, record the partial coverage and decide whether it blocks the requested outcome. Preserve complete evidence and inspect only the missing details that matter.

## Report without weakening the comparison

Report actual pass and failure counts, test scope, versions, relevant environment details, accepted differences, and remaining unknowns. Keep raw review artifacts outside the skill or product source unless the user requests them in the repository.

Do not infer improved correctness or speed from a composed workflow, successful startup, or a larger reference bundle. For a fusion comparison, use the same task and criteria for all candidates. Complementary tools can integrate successfully without establishing that one independently replaces the others.

If an engine, application, runtime, or Rust toolchain is missing, complete checks supported by the available tools and identify exactly which result remains unverified. Avoid claiming a native decompilation, a compiled Rust port, or a successful gate from static inspection alone.
