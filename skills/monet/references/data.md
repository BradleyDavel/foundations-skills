# Tables, charts, and dashboards

Write the decision the data should support. “Which depots need more vehicles today?” calls for ranked shortfalls and a way to inspect the affected routes. An aggregate fleet total cannot answer that question.

## Match the display to the question

| Question | Starting display | Guardrail |
| --- | --- | --- |
| What is the exact value? | Table with units in headers | Align comparable figures and keep identifiers intact |
| Which items differ most? | Sorted bars or labeled dots | Start bars at zero and keep a meaningful sort order |
| How did this change? | Line with a time axis | Preserve elapsed time and break the line at missing intervals |
| What makes up the total? | Stacked bar or ranked shares | Define the denominator and account for any omitted categories |
| Did the value cross a limit? | Current value and a labeled threshold | Show direction and distance from the limit |

Give the main comparison enough room for its labels. Place filters next to the region they affect. Keep comparable panels on the same scale when viewers need to compare heights. If the ranges are incompatible, label them separately or split the questions.

## Example with illustrative data

A depot has 17 available vehicles and 20 assigned routes. If each route needs one vehicle, show **3 vehicles short** and the two source counts. Sort depots by shortfall. Provide a route list when the product supports it. If vehicles can cover multiple routes, check schedule overlap before presenting a shortage. The arithmetic depends on the operating rule.

## Encode meaning

- Use the same color for the same category across views. Emphasize an exception with a direct label and a mark. Keep reference lines visually distinct from observations.
- State the time zone, measurement unit, and comparison period where they affect interpretation. Compare a partial period with the equivalent elapsed period.
- A rate moving from 20% to 25% rose by 5 percentage points, or 25% relative to its starting value. If the starting value was zero, show the absolute change.
- Distinguish a measured zero, a missing observation, a hidden value, and a failed load. Show the timestamp if a refresh fails while previous data remains visible.

## Keep exploration usable

Use native table headers and place sorting controls inside them. Expose the current sort direction on the sorted header. Keep keyboard focus independent of row selection. Support touch and keyboard access to details that appear on hover. Provide a text summary and an accessible way to retrieve exact chart values.

On small screens, reduce tick density before dropping observations. Keep a wide comparison table in its own labeled scrolling region if stacking rows would destroy column relationships.

## Verify

Check the rendered summary against source rows after filtering. Test ties, a negative value, no matches, a missing interval, and one unusually long label. Confirm that data, accessible descriptions, and selection update together.
