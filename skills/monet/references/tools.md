# Collect and compare evidence

Use the project's browser or native test tools when they can reproduce the state. Monet's command line is optional. It runs locally and never installs packages. Run it from the target project. Replace `<monet>` with the absolute path of this skill directory. Quote paths that contain spaces. Keep captures outside the source tree unless the user wants them checked in.

## Find project context

```sh
node "<monet>/scripts/monet.mjs" context .
node "<monet>/scripts/monet.mjs" contrast "#00685a" "#f5f7f5"
```

These commands and `compare` use Node.js built-ins. Use Node.js 20 or later. The first lists likely design documents, theme files, manifests, and stories within five directory levels. It skips hidden directories, dependency trees, and symlinks. If it reaches 350 folders, repeat it on the relevant package. Open the matching files before deciding which conventions to use.

The second accepts two opaque three- or six-digit hex colors. It computes relative luminance and compares the unrounded ratio against 4.5 and 3. A rounded number at the threshold can mislead. For overlays and images, sample the actual composite at the weakest point.

## Capture an interface

```sh
node "<monet>/scripts/monet.mjs" capture "http://localhost:3000/orders" before --sizes 320x720,1280x900 --wait "main table" --measure "tbody tr"
node "<monet>/scripts/monet.mjs" capture "./index.html" mobile --sizes 390x844 --full
```

Capture requires Playwright or playwright-core resolvable from the project or `NODE_PATH`, plus a Chromium browser. It uses `CHROME_PATH` if set, then Playwright's bundled Chromium if present, otherwise installed Chrome. Without these, use an available browser tool or ask for a representative image when the visual evidence matters. Keep the project's dependencies unchanged.

- Pass an existing local file or an authorized HTTP(S) page. Start a fresh output directory under an existing parent. Each viewport opens in a clean context with no saved login. Do not pass credentials in the URL. For private states, prefer approved fixtures or an existing authorized session with its own capture tools.
- The default sizes are 390×844 and 1440×900 in CSS pixels. Use `--theme dark` for a dark preference and `--reduced` for reduced motion. These emulate media preferences. They cannot force an app with its own overrides to switch themes. Width alone does not emulate a touch device.
- `--wait` waits for a visible selector. Use a selector for the final state. `--full` requests eager image loading and a full-page screenshot. For infinite lists, use the viewport and inspect additional states interactively.
- `--measure` records matching visible boxes, padding, and vertical gaps in CSS pixels. Select elements that serve the same role. Compare left edges in LTR, right edges in RTL, and the inner label positions when boxes align but text drifts. A null gap means the previous match in document order was absent, alongside, or overlapping. A target with no visible matches fails the capture.
- Use `--archive` only for a requested offline reference. It adds a Chromium MHTML snapshot. This may contain embedded resources or private page data. Treat it as a sensitive local artifact. It cannot reproduce backend behavior or replace the source project.

## Read the report

Open each PNG beside its JSON. Verify that the route, state, and theme are correct. Check `assetsSettled` and request errors first. The report counts rendered colors and type styles and lists candidate issues with structural CSS selectors. Re-query the selector before editing a dynamic list.

The checks include overflow, clipped text, missing document language or heading, small targets, possible unnamed controls, missing alt attributes, unavailable images, and low contrast for opaque RGB text on simple backgrounds. Counts include offscreen content. The accessibility tree, canvas, pseudo-elements, frames, shadow roots, gradients, layered backgrounds, and custom controls require manual review. A clean report cannot certify accessibility. A warning can be intentional.

## Compare and present

```sh
node "<monet>/scripts/monet.mjs" review before/320x720.json after/320x720.json
node "<monet>/scripts/monet.mjs" compare review.html before/320x720.png after/320x720.png
```

Use `review` to compare controls by role, warnings by category, [visual signals](signals.md), request errors, and contrast coverage. It checks the captured viewport, theme preference, motion preference, page mode, language, and direction. Confirm the underlying route and data yourself. A missing control deserves investigation. Matching counts cannot establish that the same handlers or accessible names survived. Repeat the [interaction](live-review.md).

Use two or more equal-size PNGs in chronological order. Supply intermediate screenshots between the original and final capture to tell a longer story. The standalone HTML embeds all frames. Compare the same viewport, content, and scroll position. Use viewport captures if page heights differ.

Move the split with the arrow keys or pick different frames. **Play steps** shows the sequence. **Save WebM** appears when the browser supports recording. Keep the tab visible during export. The recording presents static stages, so use a real interaction trace to assess timing. Review the result before sharing. Keep private data out of both the captures and the exported story.
