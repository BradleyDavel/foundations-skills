# Turn a reference into working UI

A screenshot supplies visual evidence. A working interface also needs content rules, state, and interaction. Keep those decisions distinct so an inferred behavior never displaces an explicit requirement.

## Map the reference

Establish the viewport and pixel density when known. Measure the major edges and the first baseline, then break the page into regions. For each region identify the content owner, alignment anchor, what can grow, and what can disappear. Use proportional measurements when the source image may have been scaled.

| Visible region | Implementation decision | Check |
| --- | --- | --- |
| A photograph behind a headline | Separate the source image, focal point, overlay, and live heading | Crop on a phone and increase text size |
| A navigation row over artwork | Keep the navigation independent of the artwork | Focus every item on both light and dark areas |
| A panel that shows a live value | Bind the label, value, and unit to the same data | Change the value, load slowly, and test an unavailable result |
| An object crossing two areas | Identify the parent responsible for clipping and stacking | Check the seam as the viewport changes |

For example, if a 1440 px reference has 120 px margins, the content spans 1200 px at that size. A second image with 24 px margins at 768 px suggests a capped fluid container. Test that hypothesis at an intermediate width. A single screenshot cannot prove a breakpoint.

## Build in layers

Start with the reading order, actual controls, labels, and content. Fit the broad regions and repeated tracks before correcting individual gaps. Match font, weight, and line height before adjusting line breaks. Confirm that the intended face loaded. A substitute font can move the whole layout.

Separate moving parts from static artwork. If a control changes a diagram, drive both from the same state. Keep selectable text and actionable regions out of a flattened image. Use provided assets where available. When a reference has no corresponding asset, distinguish a visual approximation from a match.

## Resolve differences

Match viewport, theme, content, scroll position, and open controls. Compare the largest silhouette first, then the baseline of the first action, wrapping, crops, and state indicators. A vertical shift that starts at one heading often comes from a font or line-height mismatch above it. Correct the earliest divergence and recheck before compensating downstream.

For variants, keep one baseline and compare each candidate with it. Change the composition or interaction model when exploring alternatives. Keep all other conditions fixed when debugging a single defect. Commit only the selected treatment to the production path. Remove temporary overlays, alternate routes, and measurement styles after evaluation.

Finish on a different viewport and a difficult state. Report what matches, what was inferred, and which behaviors the supplied evidence could not establish.
