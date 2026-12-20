# Color, shape, and component tokens

Start with the control that matters most. Inspect it at rest, on focus, during a request, and after failure. Trace each computed value to its source. A local override can explain why one button looks wrong while the rest of the system works.

## Choose the right level

- **One instance** — Remove the override or apply the existing variant.
- **One component** — Change its local role, such as the border of an invalid input. Inspect every state that inherits it.
- **One theme** — Change the mapping between a role and a palette value. Check its consumers before adjusting a shared primitive.
- **New system** — Name the roles the current interface needs. Two identical colors may serve different jobs. A link may change with the brand while a success message must retain its meaning.

## Calibrate a palette

Use these example pairs to check a new theme or diagnose a weak one. Keep an established palette. Ratios use opaque sRGB values, rounded to two decimals. Each pair lists foreground first.

| Role | Light pair | Ratio | Dark pair | Ratio |
| --- | --- | ---: | --- | ---: |
| Body | `#192D31 / #F5F7F5` | 13.35 | `#E4F0ED / #132022` | 14.30 |
| Secondary text | `#536567 / #F5F7F5` | 5.69 | `#A6BBB8 / #132022` | 8.29 |
| Link or focus ring | `#00685A / #F5F7F5` | 6.24 | `#72DFC8 / #132022` | 10.42 |
| Button label | `#FFFFFF / #00685A` | 6.71 | `#132022 / #72DFC8` | 10.42 |
| Error text | `#B12233 / #F5F7F5` | 6.20 | `#FF9EAA / #132022` | 8.53 |
| Input edge | `#667C7A / #F5F7F5` | 4.12 | `#799591 / #132022` | 5.19 |

The light input edge works for a boundary and falls short for ordinary text. Give a focus ring that shares the button fill a visible gap. Underline links inside prose. Include an error message alongside a red border.

Keep a requested gradient. If a white label disappears across its bright end, move the gradient to the outer surface and give the label a solid backing. Measure the weakest actual background under the letters. Repeat the measurement when overlays or hover states change it.

## Match shape to function

Use one corner treatment for controls with the same purpose. For closely nested shapes, subtract the inset from the outer radius. A 16 px outer curve with 6 px of inset gives a 10 px inner curve. Stop applying this relationship once the surfaces no longer share a contour.

In a dark theme, try a lighter surface for a raised menu. Add a boundary if the menu still merges with its surroundings. Keep the same icon box and stroke within a row. Let icons inherit the label color unless the icon communicates a separate state.

### Give depth a purpose

Decide which surface is the base plane, which is a self-contained object, and which floats above other content. Quiet inline groups can share the base surface. Give an independent object a defined edge or restrained shadow appropriate to its material. Reserve stronger depth for a layer that actually overlaps content, such as a menu or dialog. A focus or selection ring belongs to its control and should remain recognizable independently of depth.

Use one dominant boundary treatment for an ordinary surface. A strong border plus a strong shadow plus a contrasting background can make secondary content look as important as the main action. Keep deliberate material treatments such as tactile launcher icons, and tune their depth as a family if refinement is needed.

## Verify

Compare the same component across actual backgrounds and supported themes. Check selected plus focused, invalid plus focused, and busy plus disabled. Inspect with color removed. If state disappears, add a visible mark or text before changing the palette again.
