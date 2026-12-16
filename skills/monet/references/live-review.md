# Review an interactive change

Use this when the user points to a live element, asks for alternatives, or wants a before-and-after demonstration. Use an authorized browser session for interactions. Work with a fixture for writes, purchases, sends, or destructive actions.

## Locate the exact state

Record the route, viewport, color scheme, locale, zoom, input method, selected item, and open overlays. Identify the element by role and accessible name when possible. In a repeating list include the row or group. A selector based on child position can point to a different record after sorting.

Before changing a shared component, find a second consumer with different content. Reproduce the issue in the first and record the expected behavior in the second. A fix for a long label can accidentally widen every toolbar.

## Try a change

Use a temporary style override to answer one question at a time. Change spacing to test grouping or disable an overlay to test contrast. Avoid editing live customer data to create a state. Keep a path back to the original. A preview in developer tools disappears on reload.

For alternative compositions, hold the data and visible task constant. Compare where the eye starts, how many decisions precede the action, and what happens with a long value. If the user asked to choose, label the alternatives by the trade-off and stop at the requested decision. Otherwise apply the strongest fit within the brief.

## Carry the decision into code

Find the actual component, token, or layout rule. Change the narrowest owner and remove experiment-only styles. Reload from source. Repeat the input sequence from the same initial state. Confirm the chosen behavior and check the other consumer.

For a change to filtering, select a non-default value, inspect the result count, open a result, then return. Verify that the filter, selection, and focus make sense. Repeat with no matches. A screenshot of a populated list proves little about this path.

## Build a review sequence

1. Capture the original state, a meaningful intermediate step if needed, and the result. Use the same viewport and data for a design comparison. For an interaction demonstration keep the interaction as the only variable.
2. Compare the [JSON reports and screenshots](tools.md). Investigate missing controls, changed error counts, and skipped contrast checks. A reduction in warnings can come from hiding part of the page.
3. Pick frames that explain a decision. For a navigation fix, show the opened menu at the same focus position before and after. For a date picker, show the selected range and the return to the trigger.
4. Review each frame at delivery size. Remove private data, test overlays, and unrelated browser UI. Use the HTML viewer for side-by-side inspection or export the sequence when requested. Do not present a sequence of stills as evidence of smooth interaction.

A review-only request ends with findings. A live prototype is a separate deliverable from a production change. Describe which one you made.
