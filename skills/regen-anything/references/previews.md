# Show output produced by the real software

Add a preview when a person or agent needs to inspect a rendered or structured result. Choose a backend output that answers the task. A screenshot, proxy image, metadata summary, and full export have different meanings.

## Produce and consume separately

The harness produces a preview bundle. A viewer or CLI-Hub consumer reads it. Keep both interfaces explicit in the generated command's help and agent skill. Do not claim that a backend can render a preview merely because a consumer can display an image.

Use the bundled `scripts/preview_bundle.py` for `preview-bundle/v1` output. Copy the helper into the generated package's utilities when needed. Its helper functions are ordinary Python APIs.

1. Compute a source fingerprint and capture the recipe, backend version, and options that affect output.
2. Call `prepare_bundle` with the software, recipe, bundle kind, source fingerprint, and options.
3. On a valid cache hit, return the existing manifest and clearly mark reuse.
4. Otherwise write the actual artifacts in the returned bundle directory.
5. Build records with `artifact_record` and call `finalize_bundle` with the source, generator, summary, and result status.

The manifest identifies its protocol, bundle, software, recipe, source, generator, cache key, summary, and artifact records. Artifact paths are relative to the bundle. Verify that each advertised artifact exists and is usable by its declared consumer.

## Separate content identity from capture identity

A cache key describes equivalent inputs to the rendering recipe. A bundle ID identifies one output occurrence. Repeated forced captures of the same input must get distinct output directories, including captures in the same second.

Include every output-affecting input in the cache key. A filename or file size alone cannot establish unchanged content. The helper's file fingerprint uses file metadata, so compute a content-based source digest where metadata cannot guarantee freshness.

Render-affecting state, project version, backend version, harness version, and options can all invalidate a preview. Keep persistent project state, cached preview bundles, and a live preview trajectory as separate layers.

## Be precise about live output

Report whether a frame was reused or regenerated and which project state it represents. Give a live-status command a cheap, read-only description of the current preview. An interaction history of still frames does not establish smooth motion or a functioning live backend.

Keep preview generation failure visible. Preserve valid project state, return actionable backend errors, and avoid emitting a success manifest for missing or fabricated artifacts.

Check cold generation, cache reuse, state changes, forced regeneration, a missing backend, and a failed render. Use [contracts](contracts.md) to keep previews from changing the semantics of the operation being inspected.
