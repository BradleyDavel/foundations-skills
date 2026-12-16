# Diagnose generic styling

A visual pattern can be appropriate in one place and distracting in another. Use the rendered screen to decide. First identify the action or information a person needs to find. Then cover the logo and look again. If the strongest remaining element says little about that action, identify what took its place.

## Read a capture

The [capture report](tools.md) keeps style signals separate from defects. Each signal contains a count and up to three example selectors. A large count can come from a single shared rule. Trace it to its source before changing instances.

| Signal | Inspect | Keep it when | Try first |
| --- | --- | --- | --- |
| `gradient-text` | Contrast at the lightest and darkest glyphs | The brief requires it and the words stay legible | Give the text a stable foreground or move the color behind the subject |
| `gradient-surface` | Which element gets more attention than the action | It describes a real material, a scale, or the requested identity | Narrow the effect to the relevant region |
| `backdrop-filter` | Contrast over content as it scrolls, plus paint cost | A floating layer needs context beneath it | Try an opaque surface and compare |
| `text-shadow` | Whether the edge stays clear across crops | It protects text against variable imagery | Reposition the label or give it a local backing |
| `loop` | Whether the movement corresponds to a real change | It explains progress or an intentional experience | Stop at a meaningful resting state |
| `transition-all` | Width, position, focus, and color during a state change | All changing values genuinely require interpolation | List only properties that convey the change |
| `tight-small-type` | Joined glyphs, numerals, and fallback fonts | A specific typeface has been optically tested | Restore natural tracking on labels |
| `tracked-capitals` | Whether small headings repeat a nearby label | A short code or established mark needs this treatment | Use normal casing for sentences and localize the string |

## Look beyond the detector

- **Repeated tiles.** Remove the borders in a temporary preview. If the reading order falls apart, group by the question each section answers. Comparable records may still deserve a regular grid.
- **Competing labels.** Read the column of badges without the surrounding content. Ordinary metadata should not draw the same attention as a failed payment or an expiring session.
- **Unclear icons.** Hide decoration. Identify which remaining symbols change state, navigate, or add meaning. Give ambiguous controls visible labels. Align the icon boxes before compensating for optical differences.
- **Empty polish.** Ask what a visitor can try, compare, or inspect. Replace a promise with the corresponding product interaction when that feature exists.
- **False uniformity.** Check whether the same forced row height hides wrapping, whether every section received the same padding, and whether a hero style leaked into a dense tool.

## Resolve conflicting evidence

When a scan flags contrast, check the computed text color against the background rendered behind it. If a label moves to a different surface at a breakpoint, measure contrast on both sides of that breakpoint.

Before consolidating typography tokens, check where each font appears and what role it serves. Exclude user content and font previews from the count of interface styles.
