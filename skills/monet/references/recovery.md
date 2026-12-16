# Recoverable interactions

Start with what the user has already invested. Identify the draft, the selected item, the last confirmed result, and the action currently in progress. Keep enough context to recover without repeating work.

## Distinguish the states

| Evidence | Show | Next action |
| --- | --- | --- |
| First visit with no content | Explain what belongs here and why | Offer the first permitted action |
| Existing filters match nothing | Keep the query and explain the empty result | Adjust or clear filters |
| Refresh fails while old data remains | Keep useful prior data visible and mark it stale | Retry the read without clearing the view |
| A field fails validation | Name the field, the issue, and the accepted format if known | Focus or link to the field and retain the other values |
| Permission is missing | State which action is unavailable | Offer a valid route back or an existing access request |
| A write times out | State that the outcome is unknown | Look up the operation before inviting another submission |
| Another editor saved first | Preserve both versions where possible | Compare changes and resolve the conflict explicitly |

Avoid sending users to a generic error page when only one panel failed. Keep essential feedback visible long enough to act on it. A transient message can confirm a successful save. It should never be the only route to recover a draft.

## Make failure actionable

On the web, associate inline feedback with its field. Set the invalid state after validation and clear it when the error is resolved. Preserve useful instructions alongside the error.

```html
<label for="alias">Alias</label>
<input id="alias" value="my team" aria-invalid="true"
       aria-describedby="alias-hint alias-error">
<p id="alias-hint">Use letters, numbers and hyphens.</p>
<p id="alias-error">Replace the space with a hyphen.</p>
```

For multiple errors, offer a focused summary with links. Use a live status region for asynchronous updates when focus stays put. Avoid repeating the same message through both a focus change and a live announcement.

## Handle interrupted actions

Guard repeated activation while a write is pending. Reuse the operation ID if the service supports safe retries. If the outcome cannot be determined, give an honest way to check it. Disabling a button alone cannot prevent duplicate writes across reloads.

For competing reads, let only the response for the current query update the view. When a drag loses pointer capture, clear the preview and retain the last confirmed order. On dismissal, preserve unsaved work within the product's existing privacy rules.

## Verify

Use a fixture or a safe test environment. Submit twice in quick succession. Force a rejection and a delayed response separately. Change the query before its first response arrives. Check the final data, input values, focus, announcements, and number of actual writes. Distinguish observed UI feedback from confirmed persistence.
