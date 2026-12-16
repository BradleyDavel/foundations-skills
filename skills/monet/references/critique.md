# Review a screen or flow

For review requests, leave the implementation untouched. Start with the outcome the user cares about. Name the screen, state, and evidence available. A screenshot can show that a button overlaps a label. It cannot establish the tab order or what the button does.

## Trace the task twice

1. **First visit.** Identify what draws the eye, what the person can do, and what they need to decide. Record each place that requires a guess, a remembered value, or a detour.
2. **Return visit.** Repeat the frequent action with realistic data. Change one condition that exposes risk, such as keyboard input, a long name, a rejected save, or an interrupted connection. Check whether the person can resume.

When two actions compete, trace the consequence of each. On a review screen, a large “Publish” button above a barely visible unresolved warning can invite a costly mistake. A second prominent choice may be appropriate when both outcomes require equal consideration.

## Evaluate the evidence

| Question | Useful evidence |
| --- | --- |
| Can people orient themselves? | The current item, scope, and applied filters remain visible after navigation. |
| Can they decide? | Alternatives share units and labels. Costs and consequences appear before commitment. |
| Can they act? | The control can be discovered, reached, and operated with the intended input. |
| Can they trust the result? | Pending, saved, failed, and partially completed states are distinguishable. |
| Can they recover? | Cancel, back, correction, and retry preserve valid work where appropriate. |
| Does the design fit? | The most distinctive element helps explain this product or complete this task. |

Check automated warnings against the actual state. Combine symptoms when one cause explains them. Keep separate failures distinct even when they affect the same control.

## Prioritize by consequence

| Priority | Effect | Example |
| --- | --- | --- |
| P0 | A supported path is blocked or work is lost | Keyboard users cannot leave a dialog |
| P1 | Serious risk or substantial difficulty | Two accounts share a label and the transfer screen hides their identifiers |
| P2 | Recoverable friction | A comparison requires repeatedly reopening a drawer |
| P3 | A visible inconsistency with little task impact | Icons shift a few pixels between equivalent rows |

State the affected group. A barrier can be blocking even when most people never encounter it. Mark uncertain consequences as hypotheses and name a check that would resolve them.

## Write a finding

> **P1 · Transfer confirmation.** Both destinations display “Savings” after selection. The account suffix visible in the picker disappears. Keep that suffix beside the selected name through confirmation. Test with two identically named accounts and verify the chosen suffix before submitting.

Lead with the highest-impact finding. Preserve strengths that a fix might disturb. If no defect is supported, state what you examined and where the evidence ends. For a later review, retest the same conditions before marking a finding resolved.
