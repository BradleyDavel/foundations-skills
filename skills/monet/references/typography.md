# Typography and real copy

Collect the actual title, longest action label, one paragraph, and the most difficult value on the screen. Render those samples together before choosing a scale. A heading that looks balanced in English can displace the only action in another language.

## Establish roles

Preserve the brand face and platform text styles. Start with the project’s existing family. Add a display face only when it carries a specific voice at the sizes available. Check the actual font used for numerals, punctuation, accented letters, and every supported script.

For an unstyled web screen, try these starting values. Tune them against the rendered face and text settings.

| Job | Size | Line height | What to inspect |
| --- | --- | --- | --- |
| Compact metadata | 0.875rem | 1.4 | Can the user read the date or unit without zooming? |
| Controls and reading text | 1rem | 1.4–1.65 | Can descenders and accents fit on adjacent lines? |
| Section heading | 1.25rem | 1.25 | Does it stay closer to its content than to the previous group? |
| Task title | 1.75rem | 1.2 | Can an identifier or status wrap beside it? |
| Display heading | 2.25–4.5rem | 1.05–1.2 | Does the intended phrase survive the narrow crop? |

Keep repeated UI roles stable across sidebars, dialogs, and full pages. Let an expressive headline respond to available space. For Latin prose, start near 65 characters per line. The `ch` unit measures the width of a zero, so inspect a real paragraph.

```css
.article { max-inline-size: 65ch; line-height: 1.6; }
.cover-title {
  font-size: clamp(2.25rem, 1.5rem + 3vw, 4.5rem);
  text-wrap: balance;
}
.quantity { font-variant-numeric: tabular-nums; }
```

## Fix the cause

- **A label wraps inside a fixed-height control.** Let the control grow. Move the optional icon or secondary action before reducing the text size.
- **Totals shift on each update.** Check that the chosen face supports equal-width digits. Reserve space for the longest formatted value, including the sign and currency.
- **A second typeface flashes during loading.** Compare fallback and loaded line breaks. Use a fallback with similar metrics. Load the weights actually used in the initial view.
- **The page feels loud.** Read the headings alone. Remove redundant labels where copy edits are in scope. Reduce competing emphasis before shrinking the main title.

## Verify

Inspect a cold load, a failed font request, and enlarged text. Check clipping on both lines of a wrapped button. Confirm that emphasis survives fallback, long localized copy, and the narrowest supported width. Check selected text against its highlight in each theme.
