# Right-to-left interfaces

For Arabic, Persian, Hebrew, or Urdu, separate three decisions. The page has a reading direction. Each piece of content has a language. An embedded value can have its own direction. Fix these before tuning alignment or spacing.

## Set direction at the right level

Declare the language and direction on the document for a fully localized page. For a translated passage inside another language, scope them to that passage. Let the document order follow the reading sequence. Use logical properties so the browser places the leading edge.

```html
<section lang="ar" dir="rtl">
  <p>تم حفظ الملف <bdi dir="ltr">report-2026-09.pdf</bdi>.</p>
  <p>أضافه <bdi>Sam Lee</bdi></p>
</section>
```

Use a known direction for filenames, codes, and signed numeric strings. Isolate user-supplied names with `<bdi>` so the first strong character determines direction. Keep sentence punctuation outside the isolated value. Use `dir="auto"` for free-text entry when users may start in either script. Keep the field label in the interface language.

For long values, let the flex or grid item shrink with `min-inline-size: 0`. Use `overflow-wrap: anywhere` on the value where necessary. Keep the underlying text intact for selection, copying, and assistive technology.

## Mirror by meaning

- Use `padding-inline-start`, `inset-inline-end`, and `text-align: start` for layout. Check whether the framework already mirrors the component before adding overrides.
- Flip icons that indicate reading order or navigation. Preserve logos, physical directions on maps, and familiar media controls. Test that the actual action still matches its icon.
- Preserve data order in memory. Check the visual order of step indicators, keyboard traversal, and screen reader announcements separately.

## Check language and type

Keep connected Arabic-script letters together. Reset inherited display tracking. Give marks above and below the baseline enough room, especially in Urdu and pointed Hebrew. Preserve Persian half-spaces and the exact spelling of names. Check that the rendered font includes the intended script and weights.

Use locale-aware formatters for dates, currency, and signs. Keep machine identifiers unchanged. A display preference for localized digits should leave codes suitable for copying into another system.

## Verify with mixed content

Test a line that starts with a number, a Latin name in parentheses, a negative amount, and a long identifier next to punctuation. Narrow the view until a line wraps. Copy the identifier into a plain text field and compare it with the original. Switch back to LTR and check for double mirroring, clipped focus rings, and physical offsets left behind.
