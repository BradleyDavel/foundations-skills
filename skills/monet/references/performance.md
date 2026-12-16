# Measure a slow interface

Start with a reproducible symptom. Name the action, the state that proves completion, and the conditions where the delay appears. A faster first paint can still leave a picker unusable. Measure the point where someone can act.

## Establish a baseline

Use a representative build and the same route, dataset, viewport, device class, and browser or OS version for both runs. Record cache state and any throttling. Separate a cold launch from repeat use. Avoid mixing development instrumentation with release measurements.

| Symptom | Measure | Inspect first |
| --- | --- | --- |
| The main content arrives late | Largest Contentful Paint on the web, or time to the first useful native screen | The actual content element, resource discovery, transfer, decoding, and render delay |
| Typing stalls | Input to the next visible update | Event handling, filtering work, repeated rendering, and forced layout |
| The target moves during loading | Layout shift events and their affected elements | Missing media dimensions, font changes, or late inserts above the target |
| Scrolling stutters | Frame durations and missed frames on the target device | Expensive paints, oversized layers, image decoding, and repeated allocation |
| Each visit gets slower | Memory after repeated open and close cycles | Retained views, event listeners, timers, and detached elements |

Inspect a trace before choosing an intervention. A large image can finish loading early and still wait behind a long task. In that case, reducing transfer size alone may leave the visible delay unchanged.

## Test one cause at a time

For a slow search field, record a fixed sequence of keystrokes with a representative list. Separate delay before the handler starts, time inside the handler, and work before paint. If each keystroke rebuilds the entire list, restrict updates to changed rows or defer expensive matching. Keep typed text responsive. Check that a stale result cannot replace a newer query.

For a decorative effect, temporarily disable only that effect and replay the same scroll. If frame times improve, reduce its painted area, cache static work, or stop updates offscreen. Retest reduced motion and confirm that meaningful feedback remains available.

## Decide whether to keep the change

Repeat the same scenario several times on each build. Report the run count, median, and spread. If the difference falls within normal variation, call it inconclusive. A single interaction trace can diagnose a delay. It cannot establish a population-wide Interaction to Next Paint result.

Check for costs moved elsewhere. A smaller initial bundle may delay the first click. Virtualized rows can disrupt search, focus, or screen-reader navigation. Verify the original task and those adjacent behaviors before retaining the optimization. If measurements are unavailable, give a specific hypothesis and the trace needed to test it.
