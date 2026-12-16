# Adaptive layout

Start at the width where the task becomes hard. Narrow the component until something collides, wraps badly, or leaves the viewport. Check both sides of that point. A component inside a drawer may run out of room on a wide monitor.

## Diagnose before moving content

1. Identify the primary information, the action that depends on it, and what can move farther down. Preserve their relationship across sizes.
2. Locate the first element wider than its container. Inspect its computed minimum size, intrinsic image size, grid tracks, long strings, and fixed offsets. Hiding horizontal overflow at the page root can hide the action too.
3. Check whether width or height caused the failure. A toolbar can fit in landscape while leaving too little height for the focused field and its error.

## Choose the smallest structural change

| Symptom | Response |
| --- | --- |
| Side-by-side labels collide with values | Stack each label with its value. Keep units and signs attached. |
| Navigation crowds content | Collapse secondary destinations into an accessible menu. Keep the current location visible. |
| Comparison loses meaning when rows become cards | Keep table semantics and allow local horizontal scrolling. Label the region and verify keyboard access. |
| A detailed image becomes unreadable | Crop to a meaningful subject or offer a detail view. Keep meaningful labels as real text. |
| A list and detail view separate | Preserve selection and scroll position on return. Use stable item IDs across layout changes. |

Let a component respond to its available space. This example keeps the action beside the content until its label needs another row. Replace the threshold with one measured from the project.

```css
.record { container-type: inline-size; }
.record-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 1rem;
}
.record-id { overflow-wrap: anywhere; }
@container (width < 24rem) {
  .record-body { grid-template-columns: minmax(0, 1fr); }
  .record-action { justify-self: start; }
}
```

Apply the container to the parent. Keep DOM order useful when the children stack. Let buttons grow vertically as labels wrap.

## Test the transitions

- At a narrow width such as 320 CSS pixels, inspect the longest translated label, an unbroken identifier, and the primary action. Repeat at a typical desktop width and at 200% zoom.
- Open the virtual keyboard and reach the last field. Check persistent bars, safe areas, and the scroll position after dismissal.
- Resize with a menu open and a draft in progress. Confirm that only one copy of each control receives focus. Try touch on a large display and keyboard on a small one.
- Use [native guidance](native.md) for platform navigation. Check [RTL](rtl.md) and [CJK](cjk.md) with real localized content where relevant.
