# Layout and density

Identify what a person needs to see together. Preserve those relationships as the available space changes.

## Map the task

Trace the first decision, the evidence it needs, and its action. A dispatcher assigning a vehicle needs the vehicle, driver, capacity, and availability in the same reading path. Four separate summary cards force the dispatcher to remember values between regions.

| Relationship | Starting structure | Failure to watch for |
| --- | --- | --- |
| Compare the same attributes | Rows with shared columns | Each row invents its own alignment |
| Choose an item, then inspect it | List and detail pane | Selection disappears when detail opens |
| Follow a sequence | One ordered column | Side sections interrupt the next step |
| Browse visual alternatives | Repeated image cells | Unequal crops distort comparison |
| Understand an offer | Evidence beside the action | Proof moves below unrelated content |

## Find the spacing problem

Measure the distances between an icon and its label, a label and its field, adjacent field groups, and separate sections. Reuse established steps. On a new screen, try 4–8 px within a pair, 12–24 px between groups, and 32–64 px between sections. Adjust for the actual density and input method.

If a border is the only sign that two items belong together, first move them closer. If repeated groups merge, increase the space between them or add a shared heading. Reserve a separate panel for an independent job, selection, or action.

Align repeated content to the same leading edge. Give numbers a shared trailing edge. Check the visible glyph rather than trusting the icon box. Correct a misleading optical shift inside that icon without moving the whole row.

### Align visible content

Give each region one intended leading line. A list row that already includes its own inset needs less surrounding padding than a plain heading or paragraph. If the heading starts 24 px from the region edge and the row has 8 px of internal padding, an inset of 16 px outside the row aligns their content. A divider or selection background can still extend to the edge where that treatment belongs. Apply the same relationship to the trailing edge and in right-to-left layouts.

In a toolbar, align the visible height and text baseline of fields, buttons, segmented controls and icon actions. Tune their internal padding together. Keep touch targets generous even when the glyph or visible boundary is compact. At narrow widths, the resulting rows should preserve their own alignment and the order of the primary task.

For comparable records, try shared rows or columns before making individually framed cards. For independent visual objects, an image or app-icon grid may be exactly the right structure. Keep the visual object and its label together. Use a container when it expresses an independent interaction, a meaningful boundary or deliberate product character.

## Choose the point to reflow

Measure minimum usable widths with real content. A list that needs 18rem and a detail view that needs 27rem require 46rem together with a 1rem gap. Use the width of the parent that actually hosts both.

```css
.dispatch { container-type: inline-size; }
.dispatch-body { display: grid; gap: 1rem; }
.dispatch-body > * { min-inline-size: 0; }

@container (min-width: 46rem) {
  .dispatch-body { grid-template-columns: 18rem minmax(0, 1fr); }
}
```

Below that width, stack short sections. For long lists, open the detail as a separate view and restore the selection, scroll position, and keyboard focus on return. Keep source order consistent with the task.

## Verify

Resize through the transition in both directions. Check one entry, many entries, an empty result, and the longest permitted label. Open a menu on the last row. Confirm that sticky controls leave room for the focused element and that no unrelated region starts scrolling horizontally.
