# Motion and interaction feedback

Describe the change a person needs to perceive. A filter applies, a row moves, or a panel returns to its trigger. Keep the result understandable in a still frame. Use movement to connect the two states.

## Choose a transition

Check existing platform behavior and timing tokens first. For a new web interaction, start with these ranges.

| Change | Treatment | Starting duration |
| --- | --- | --- |
| Press or toggle | Change fill and show the resulting mark | 100–150 ms |
| Open a menu | Reveal from the trigger edge | 140–220 ms |
| Reorder a list | Move only the displaced items | 180–280 ms |
| Open a detail view | Keep visual continuity with the selected item | 220–350 ms |

A quick press needs immediate feedback. A longer transition can help the viewer follow an object across a larger distance. Let repeated actions interrupt an unfinished transition. Keep the target stationary under the pointer and move an inner element if needed.

## Make state authoritative

Change the underlying state and accessibility attributes when the interaction occurs. Let the animation follow that state. Keep business logic independent of animation completion. A user can disable motion, reverse a transition, or switch tabs halfway through it.

For a disclosure, let the button control visibility and expose its expanded state. The arrow still communicates the final state when motion is reduced.

```css
.disclosure[aria-expanded="true"] .chevron {
  transform: rotate(180deg);
}

@media (prefers-reduced-motion: no-preference) {
  .disclosure .chevron {
    transition: transform 160ms cubic-bezier(.2, .8, .2, 1);
  }
}
```

For a list reorder, match items by stable ID. Measure positions before and after the final layout. Translate each moved item by the difference, then animate its offset to zero. Leave focus on the same item. With reduced motion, update the order immediately and announce the new position.

## Control the cost

Reuse the existing motion API. Prefer transforms and opacity for frequent changes. Profile blur, masks, shadows, and large translucent surfaces on the slowest available target. Localize the effect if it repaints unrelated content. Pause optional loops offscreen and when the document is hidden.

A gallery can justify a single expressive transition between works. A tool used hundreds of times a day should let the next action start immediately. Avoid replaying entrances on every filter, resize, or return.

## Verify

Repeat the same interaction with normal and reduced motion. Inspect the start, midpoint, and settled state. Reverse it halfway through. Try keyboard input during the transition and check focus after closing. Use a recording or performance trace to investigate uneven pacing. A static screenshot can establish the final appearance only.
