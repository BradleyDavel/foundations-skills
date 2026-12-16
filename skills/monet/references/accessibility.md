# Accessibility review

Trace one complete task with the pointer put aside. Include entry, an error or interruption, recovery, and exit. For a review, report the first point where the task breaks. For a repair, repeat that exact sequence after the change.

## Follow the interaction

| Test | Failure to look for | Repair |
| --- | --- | --- |
| Tab forward and backward | Focus jumps across columns or lands behind a sticky bar | Match source order to reading order. Reserve scroll space for fixed controls. |
| Select an item, then move focus | The user loses the selection or mistakes it for focus | Keep a persistent marker and a separate focus outline. Expose the state through the control. |
| Open a modal and dismiss it | Focus escapes, disappears, or returns to a removed element | Name the dialog. Put focus inside, keep background content inert, and return focus to the opener or its logical successor. |
| Operate without hovering or dragging | An action appears only under a pointer or requires a precise path | Provide a visible command. For reordering, offer move controls and announce the new position. |
| Submit an incomplete form | The only feedback is a red border | Associate the explanation with the field and give a recovery action. See [recovery](recovery.md). |

Use a checkbox for independent choices, radio buttons for one choice in a set, and a pressed button for a persistent toggle. A regular data table can contain those controls. Converting it to an interactive grid adds obligations for arrow navigation and focus management.

## Inspect the rendered result

Keep the surrounding style when adding focus. A two-color indicator can cross light and dark surfaces. Test its actual colors, including the selected background.

```css
.action:focus-visible {
  outline: 3px solid var(--focus-ring);
  outline-offset: 3px;
  box-shadow: 0 0 0 3px var(--focus-gap);
}
@media (forced-colors: active) {
  .action:focus-visible { outline-color: Highlight; }
}
```

Check the outline near clipped edges. Measure contrast where letters actually land after transparency and imagery blend. Use 4.5:1 for ordinary text and 3:1 for large text and essential non-text cues as review targets. Retest other supported themes. With reduced motion enabled, check that feedback still appears.

Inspect the accessibility tree for name, role, value, and state. Keep visible labels in accessible names. Hide redundant icons. Include the meaning of informative images and a readable equivalent for visual data. Verify announcements with a screen reader when available. A tree inspection alone cannot establish what someone hears.

Record the input method, the failing step, the observed behavior, and the successful retest or remaining uncertainty. A screenshot can establish clipping. It cannot establish keyboard reachability.
