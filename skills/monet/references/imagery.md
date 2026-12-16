# Product imagery and art direction

Decide what the viewer should learn from the visual. If the image could accompany any product in the category, find a more specific subject or let the task itself take the space.

## Choose the medium

| Need | Useful material | Reason to change approach |
| --- | --- | --- |
| Understand a physical object | Actual product photograph with a scale cue | A render would imply an unverified finish or feature |
| Try a workflow | A working slice of the interface | A screenshot would make a visible control appear usable |
| Judge a result | A representative output and its input | The sample lacks permission or exposes private information |
| Understand a relationship | A diagram or a [data view](data.md) | An illustration obscures the comparison |
| Set the mood for discovery | A scene tied to the subject | The image competes with the work on display |

Use the supplied logo and brand assets as given. Match an existing series by studying perspective, edge treatment, lighting direction, and the relative size of the subject. Show real controls as UI. Keep labels, prices, and claims editable and localizable.

## Compose for the available space

Sketch the widest and narrowest slots. Mark the subject, the area needed for text, and what may be cropped. A ceramic studio might show one unfinished bowl on a wheel. The clay spiral gives the page a distinctive shape. On a phone, place the title above the bowl if keeping them side by side hides the rim.

When an image tool is available and an original image suits the task, describe the composition precisely. The studio brief can stay short.

> Photograph one freshly thrown stoneware bowl from above on a pale workbench. Place the whole rim in the right half. Use soft side light to reveal the tool marks. Leave the left third clear for live text. Wide 2:1 crop. Exclude lettering and logos.

Specify a separate mobile crop when moving the focal point alone would lose the subject. Use a real supplied photo for a product listing. Reserve generated scenes for contexts where an illustration is appropriate.

## Deliver the image

- Set intrinsic dimensions and reserve space before download. Match the chosen source to the slot width and device density.
- Use `object-fit: cover` when cropping is safe. For a diagram, fit the entire image. At narrow widths, offer a legible detail view.
- Describe the information the image contributes. Use empty alt text for purely decorative images. If a nearby caption already gives the full meaning, avoid reading it twice.
- Keep the first important visual discoverable during initial load. Lazy-load offscreen media. If an optional image fails, preserve the action and remove any empty decorative frame.

## Verify

Inspect both crops with real headlines and a slow connection. Check that text remains legible over every responsive crop, that the subject is recognizable, and that image failure leaves the main task intact.
