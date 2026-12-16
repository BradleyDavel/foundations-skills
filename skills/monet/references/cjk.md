# Chinese, Japanese, and Korean interfaces

Review the actual translation at its intended size. A Latin string of equal length cannot reveal the shape of a shared Han character, the position of a closing mark, or the line height needed for pronunciation guides.

## Select the correct glyphs

Declare the content language on the page or passage. Use the product's actual locale, such as `zh-Hans`, `zh-Hant`, `ja`, or `ko`. Regional glyph forms can differ even when the code point is identical. Use the existing script-specific font when it provides the right forms. Inspect the rendered font on a heading, a dense label, a number, and a mixed-script line.

If a font loads late, compare the fallback and final layout. Look for a button changing rows or a clipped heading. Prefer a compatible installed fallback over loading additional weights to solve a spacing issue. Check actual glyphs before changing the entire type scale.

## Make wrapping deliberate

| Content | Start here | Inspect |
| --- | --- | --- |
| Chinese | Allow normal character breaks and use localized punctuation | Opening and closing quotes, full-width marks, names, and units |
| Japanese | Use stricter line breaking for short titles where useful | Small kana, long vowel marks, closing brackets, and punctuation at line starts |
| Korean | Preserve word groups when the column permits it | Long words in narrow cells and awkward single-syllable lines |

Scope the rule to the language and surface. These are starting points for narrow labels.

```css
.label:lang(ja), .label:lang(zh) { line-break: strict; }
.label:lang(ko) { word-break: keep-all; overflow-wrap: anywhere; }
.label .identifier { word-break: normal; overflow-wrap: anywhere; }
```

Allow enough vertical space for a second line. Try a body line height around 1.6 when the project has no suitable style. Keep default tracking for dense text. Prefer an available weight to synthetic slant. Where ruby annotations are part of the content, preserve them and verify space above the base characters.

## Protect editing and comprehension

Account for input method composition. A person may press Enter to accept a candidate before submitting. Check the framework's composition state before firing shortcuts, validation, or search. Avoid replacing the field or moving its caret during composition.

Test the same control with a short value, a mixed-script phrase, an unbroken URL, and an enlarged font. Use a real input method to select a candidate, edit it, and submit once. Record visual checks and input checks separately. If only a translated screenshot is available, leave composition behavior unverified.
