---
name: monet
description: Design, build, critique, and refine web and native interfaces. Use for new screens, redesigns, UI audits, design systems, or removing generic AI styling. Covers visual direction, typography, charts, motion, UX copy, accessibility, localization, and responsive behavior.
metadata:
  stack: foundations-stack
---

# Monet

Start with the task a person came to complete. Give the strongest visual emphasis to the content or control that helps them do it.

Every element must serve a purpose. Look at what the surrounding content, controls, placement and visual treatment already communicate before adding a heading, title, subtitle, description, badge, icon or decoration. When the same meaning is already evident, omit the repeated element. Use text to provide information the person still needs to orient, decide or act. Use visual treatment to express deliberate hierarchy or product identity. A launcher with a recognizable app grid, search, active category and result count has sufficient context already; an extra “Applications” heading repeats it. Use a visually hidden heading when document structure needs one and the visible context is sufficient.

## Set the scope

Inspect the target screen, its components, and nearby examples. Use existing product guidance, design tokens, assets, and platform conventions. If the design already meets the brief, leave it intact. Read the playbook for the requested outcome, then open only the references that affect the work. Consult the [UX laws](references/laws.md) when making or evaluating design decisions; apply only those relevant to the task without compromising accessibility, product identity, or usability.

| Request | What to do |
| --- | --- |
| Review or audit | Use the [critique rubric](references/critique.md). Report evidence, location, impact, and the smallest useful fix. Edit only if the request includes repairs. |
| Remove generic styling | [Identify visual signals](references/signals.md) and trace them to their source. Keep deliberate brand choices. |
| Fix, polish, simplify, or add emphasis | [Calibrate the change](references/polish.md). Reproduce the issue and protect unaffected content, order, and behavior. |
| Inspect a live interaction or present a change | [Reproduce the state](references/live-review.md), check the controls, and compare the same task before and after. |
| Plan, redesign, or create a screen | [Choose a direction](references/direction.md). Preserve product facts and required behavior. For a brief, stop at the plan. For a build, implement the primary path and its states. |
| Work from a mockup or explore variants | [Map the reference](references/implementation.md). Compare the same content and state across options. |
| Extract components or document a system | [Trace the design rules](references/systems.md). Distinguish inventory, specification, and migration. |
| Diagnose a slow interface | [Measure the affected interaction](references/performance.md) before changing it. |

With only a screenshot, assess what is visible. Mark interaction and accessibility questions as unverified. With a live URL, distinguish a local prototype from a change to the deployed product. Ask only when a missing fact would change the work.

## Choose a direction

For a new design or redesign, identify the audience, the decision or action, and one detail that belongs to this product. Use that detail to shape the layout. A route planner might open on the actual journey, with transfers and departure times aligned along the route. A list of feature cards would bury the decision.

Choose the priority for each screen, even when several screens belong to the same product.

| User goal | Design priority |
| --- | --- |
| Decide | Show the offer and credible evidence together. Let the visitor try the core action where the product supports it. |
| Work | Keep controls predictable. Align comparable values and keep the current state and next action visible. |
| Read | Make the argument easy to follow. Use descriptive headings, a comfortable line length, and clear navigation. |
| Explore | Let the work itself lead. Keep navigation easy to find without competing with the subject. |

Honor requested styles. Treat repeated cards, badges, gradients, glows, and decorative icons as clues to inspect. Keep a treatment when it carries meaning or expresses the brief. If it hides content, change its placement or contrast first.

For a visual redesign, compare the composition at the intended working size before refining small details. Identify what the previous design did well and what the new composition improves in visual character, balance and task hierarchy. Keep the stronger treatment for each region. A working interface with a clean diagnostic report still needs a deliberate visual judgment.

## Refine the screen

Start with the largest obstacle to the task. For a narrow request, use only the relevant checks. For a full pass, work through these in order.

1. **[Group and align](references/layout.md).** Give related items less space than separate groups. Align labels, icons, and numeric columns. Reuse the spacing scale.
2. **[Assign color and shape](references/tokens.md).** Pair color with text or a symbol. Match the existing icon family and distinguish selected, focused, and disabled states.
3. **[Write the copy](references/copy.md) before sizing it.** Name the action and its object. Preserve facts and legal text. Never invent metrics, testimonials, features, or causes of failure.
4. **[Set the type](references/typography.md) and [adapt the layout](references/adaptive.md).** Fit real labels and long values. Reflow in reading order. Keep essential controls reachable at larger text sizes.
5. **[Check interaction](references/accessibility.md) and [recovery](references/recovery.md).** Move focus away from a selected item. Verify both states. Give gestures keyboard and single-tap alternatives. Preserve input after failures.
6. **Use real material.** Choose a working product view, [purposeful imagery](references/imagery.md), or a [chart that answers a question](references/data.md). Label illustrative data.
7. **[Use motion for feedback](references/motion.md).** Show what changed and where it went. Respect reduced motion. Keep the task usable if animation or media fails.

Apply [native platform conventions](references/native.md) before translating a web pattern to iOS or Android. For localized screens, read the relevant [RTL](references/rtl.md) or [CJK](references/cjk.md) guidance before choosing type and layout. Isolate mixed-direction values and test real line breaks.

## Verify the outcome

Use the project's test tools or the [Monet command line](references/tools.md) to locate design files, measure contrast, capture screens, inspect rendered styles, and compare stages. Keep review artifacts separate from product code. The skill works without a browser for source and screenshot reviews.

- Repeat the original task with the same data, theme, and viewport. Compare the result with the original problem. Check narrow and wide layouts when the change affects both.
- Exercise the affected states. Give empty views a useful next action. On failure, preserve valid input and announce what happened. If a submission timed out, check whether it succeeded before offering a retry. Test repeated activation for duplicate submissions.
- Check keyboard order and visible focus. Measure contrast against the rendered background, including the weakest part of a gradient. Aim for at least 4.5:1 for normal text and 3:1 for large text and essential control boundaries.
- For a new design, mentally remove the logo. Identify what still tells the visitor which product this is and what they can do. If the answer is unclear, strengthen the content or interaction before adding decoration.

Report the outcome and the checks you ran. Separate observed behavior from proposed checks. If you could only inspect source or screenshots, say which behavior remains unverified.
