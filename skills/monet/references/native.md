# Native interfaces

Identify the runtime, the operating systems the app ships on, and the screen that owns navigation. Follow the app's existing conventions within each platform. Keep the product's hierarchy, copy, and brand cues across platforms. Translate gestures, focus, and navigation for each target.

## Choose the control by intent

| Intent | iOS and iPadOS | Android |
| --- | --- | --- |
| Switch between main areas | Tab bar or sidebar | Navigation bar, rail, or drawer |
| Inspect an item | Push onto the navigation stack or show a detail pane | Navigate to a detail destination or use a list and detail layout |
| Complete a short, separate task | Sheet with clear dismissal and completion | Modal bottom sheet or dedicated screen, depending on length |
| Adjust a preference | Labeled switch or system picker | Material switch or relevant picker |
| Go back | Preserve the system back affordance and edge gesture | Respect system Back, including gesture navigation and predictive Back where supported |

A tab represents a destination. Put actions such as creating or sharing content inside the current destination. Keep common actions reachable outside swipe menus.

## Implement for the available window

Use the dimensions of the app window and its usable regions. A tablet in split view may need a single pane. On foldables, keep important content clear of an occluding hinge.

For a list with a selected item, keep the selected ID and draft outside either pane's rendering logic. Show the list alongside the selected item when both fit. On collapse, keep the active detail visible. Back should return to the same row. Expanding again should leave one selection and one editor.

- **Apple platforms.** Prefer system text styles with Dynamic Type, semantic colors, and built-in controls. Aim for a 44 × 44 pt hit area. An icon can stay small inside a larger button. Check the home indicator and keyboard safe areas.
- **Android.** Use scalable text in sp and theme color roles. Aim for a 48 × 48 dp hit area. Account for system bars, cutouts, and the keyboard. Check for duplicated inset padding when the app shell already handles it.

## Verify on the target

Run the affected route with larger text, dark appearance, and reduced motion. Check a short screen with the keyboard visible. Use VoiceOver or TalkBack to verify the reading order, action names, and state changes. Test the hardware keyboard if supported.

Attempt dismissal with unsaved input. Cancel it once, then complete the task. Confirm that the prior view reflects the change exactly once. Check [recovery](recovery.md) for interruptions. Separate simulator evidence from physical device observations. A browser rendering can demonstrate a proposed layout but cannot verify platform gestures.
