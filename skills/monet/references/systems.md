# Extract and document a design system

Match the deliverable to the request. An inventory describes current practice. A design specification defines intended use. A migration changes consumers. Keep these separate when the user asks for only one.

## Trace the existing rules

Start with the theme entry point, shared components, and representative screens. Inspect both the declaration and the rendered result. A button may inherit a theme variable, override it in a variant, and change again when disabled.

Record the source, role, resolved value, and exceptions. Compare the same component across themes, densities, platforms, and interaction states that the project actually supports. Separate differences caused by platform behavior from accidental drift.

| Observation | Decision |
| --- | --- |
| Several unrelated values happen to be 16 px | Keep separate roles for text size, gutters, and icon dimensions. |
| Save and invite actions use the same emphasis and states | Reuse the existing primary action component. |
| A destructive action currently shares the brand color | Preserve an independent destructive role so themes can distinguish it. |
| One campaign uses a special illustration crop | Keep the crop local unless other placements need the same behavior. |

## Select an abstraction

Reuse the project's naming and storage conventions. Where layers already exist, trace from the underlying value to intent and then to the component. For example, a light theme might map `indigo-700` to `action-primary-background`. The button consumes the latter. The dark theme can change the mapping without changing button markup.

Pair foreground and background roles. Verify them together on each supported surface. Keep focus, selection, error, and disabled behavior explicit. Before extracting a component, compare its semantics, event behavior, focus handling, loading state, and content limits. Two controls can look alike while one navigates and the other submits.

## Document an actionable rule

For each pattern, give its purpose, the implementation location, one real use, and the boundary where another pattern fits. For example, a filter chip represents an active condition and exposes removal. A status label describes a fact and has no remove control. Include the selected and focused states when they are easy to confuse.

When asked for a design document, summarize the evidence behind each decision. Distinguish existing rules from proposed conventions. Keep token values in their maintained source and link to that source when possible.

## Migrate safely

For an authorized migration, move one representative use first. Compare states, computed styles, reading order, and interaction results. Check a contrasting use before extending the change. Search for remaining consumers, including overrides and stories, before retiring an old token. Keep public names compatible unless an API change is part of the brief.
