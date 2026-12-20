# Write the interaction

Read the sequence from entry through completion or recovery. For each state, identify what the product knows, what the person needs to decide, and what the next control actually does. Keep the product's established vocabulary. Preserve legal language, factual claims, and domain terms unless a change is authorized and supported.

## Give each string a job

Before writing a string, check whether the current screen already answers its question through the surrounding content or a clearly labeled control. Omit repeated visible copy when the existing context is enough. Keep the labels needed to identify controls and distinguish their targets.

| Element | Question it answers | Example |
| --- | --- | --- |
| Heading | Where am I? | Team access |
| Field label | What belongs here? | Work email |
| Hint | What constraint affects my entry? | Use the address associated with your organization. |
| Action | What will happen? | Send invitation |
| Confirmation | What changed? | Invitation sent to Lee |
| Recovery | What can I do now? | This invitation expired. Request a new one. |

Use examples only when the underlying behavior is true. An invitation queued for delivery can be “Queued” before it is “Sent.” Keep a visible field label after typing starts. Give repeated controls enough context to distinguish their targets when read out of sequence.

## Shorten the path to first use

Choose a concrete first result, such as comparing two saved routes. Work backward from that result. Request only the information required at each step. Place unfamiliar instructions beside the first control that needs them. Keep optional guidance dismissible and provide a route back to it when the product supports one.

A blank list has several possible causes. Use the actual state to choose a response.

- **First visit.** Explain what will appear here and offer the first available action.
- **Filtered list.** Show the active filter and a way to clear it without discarding unrelated work.
- **Restricted access.** Explain the restriction and point to an available access path. Avoid disclosing private item names.
- **Load failure.** Preserve the last known content when safe, mark its age, and explain how to refresh.

## Handle consequences precisely

Replace “Are you sure?” with the action, affected object, and consequence. For a shared folder, distinguish leaving the folder from deleting it for everyone. Match the final button to that distinction. Offer undo only when the system can restore the original state.

When the cause is uncertain, name the uncertainty. “We couldn’t confirm your booking” is accurate after a timeout. Offer a booking lookup if available. Do not encourage a second purchase while the first may have succeeded.

## Read it in context

Check the flow with no existing items, one item, and several. Use complete translatable messages with structured variables. Test long names, plural forms, and text enlargement. Confirm that spoken labels include the visible wording, inline errors identify the affected field, and confirmation messages match the result. For a copy-only request, flag missing behavior separately.
