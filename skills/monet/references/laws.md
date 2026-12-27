# UX laws and principles

Use these principles to explain design choices, diagnose friction, and select the smallest improvement that helps the user complete a task. They are context-dependent heuristics, not a mandatory checklist. Preserve accessibility, product identity, established workflows, and verified behavior.

## 1. Aesthetic-Usability Effect

Users tend to perceive visually appealing designs as easier to use. Polish typography, spacing, and composition to build a positive first impression. Aesthetic quality can make minor friction more tolerable, but it never excuses a usability or accessibility defect.

## 2. Hick's Law

Decision time tends to increase with the number and complexity of alternatives. Prioritize relevant choices, group related actions, and make meaningful differences clear. Keep frequent expert actions accessible rather than hiding useful options simply to reduce the count.

## 3. Fitts's Law

Larger and nearer targets are generally faster and easier to acquire. Place important controls within natural reach and provide generous hit areas without unnecessarily enlarging their visible icons or labels. On the web, [WCAG target size minimum](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) is 24 × 24 CSS pixels with exceptions; aim for 44 × 44 CSS pixels where practical, especially for important touch targets. Follow the [native platform guidance](native.md) for iOS and Android.

## 4. Jakob's Law

People transfer expectations from products they already use. Reuse familiar navigation, control behavior, icons, and platform conventions unless a deliberate alternative makes the task easier. Preserve the product's distinctive visual identity.

## 5. Miller's Law

Working memory is limited, and capacity varies by person, information, and task. Group related content into meaningful chunks. Keep information needed for the current decision visible rather than imposing an arbitrary item limit.

## 6. Doherty Threshold

Responsive interaction helps people maintain their attention and pace. Treat the historical 400 ms threshold as a heuristic, not a universal performance target. Acknowledge input promptly, show honest pending states for longer work, and use optimistic updates only when errors can be reconciled. Measure actual responsiveness with [performance](performance.md), not just perceived speed.

## 7. Law of Proximity

People tend to perceive nearby elements as a group. Place labels close to their controls, keep related content together, and use whitespace to separate unrelated groups. Prefer spacing to unnecessary dividers and borders.

## 8. Law of Similarity

Elements with similar visual traits tend to be perceived as related. Use consistent color, shape, typography, and states for related roles and behaviors. Make interactive controls recognizable; do not rely on color alone.

## 9. Law of Common Region

Elements inside a shared boundary tend to be perceived as a unit. Use a container when it communicates a meaningful boundary, independent task, or selection. Prefer spacing or shared alignment when a card would add no useful information.

## 10. Visual Hierarchy

Scale, contrast, weight, placement, and spacing guide attention. Establish the most important information or action first, then give secondary elements proportionate emphasis. Test the reading order at the actual working size.

## 11. Progressive Disclosure

Show essential information and controls first. Reveal advanced or secondary options when relevant, using accessible disclosures or other familiar patterns. Keep important actions, costs, consequences, and frequent expert controls discoverable.

## 12. Recognition over Recall

Recognizing a visible cue usually requires less effort than remembering information without one. Make current selections, recent items, examples, labels, previews, and relevant context visible when appropriate. Do not make people memorize information across screens unnecessarily.

## 13. Von Restorff Effect

An element that differs meaningfully from similar surrounding elements is more likely to attract attention and be remembered. Reserve distinct emphasis for the primary action, important information, or a genuine warning. Avoid making everything prominent or using color as the only cue.

## 14. Peak-End Rule

People's retrospective judgments can be influenced by emotionally significant moments and the end of an experience. Design critical decisions, errors, recovery, and completion states with care. Give truthful confirmation and a useful next step without neglecting the rest of the flow.

## 15. Goal-Gradient Effect

Motivation can increase as people perceive themselves approaching a goal. Show meaningful milestones or accurate progress during multi-step tasks. Keep the remaining effort clear and never inflate or fabricate progress to pressure completion.

## 16. Serial Position Effect

People often recall the first and last items in a sequence better than the middle items. Place important information or destinations in memorable positions when that fits the task and existing navigation conventions. Do not reorder familiar controls solely to exploit this effect.

## 17. Tesler's Law

Some complexity is inherent to a task. Absorb avoidable user effort through safe defaults, reusable choices, normalization, and appropriate automation. Keep consequential decisions transparent and under user control.

## 18. Postel's Law

Accept safe variations in human input, such as incidental whitespace or equivalent phone-number formats, and produce consistent results. Normalize only when meaning is preserved, validate at the appropriate boundary, and clearly explain invalid or ambiguous input. Never relax security, integrity, or authorization checks.

## 19. Occam's Razor

Prefer the simplest design that meets the actual requirements. Remove redundant decoration, controls, and assumptions before introducing complexity. Keep meaningful visual character, useful warnings, and necessary affordances.

## 20. Feedback Loops

Every meaningful interaction should provide timely, clear, proportional feedback. Communicate pending, confirmed, failed, and partially completed states distinctly. Keep feedback accessible, preserve valid input on failure, and verify actual persistence before claiming success.
