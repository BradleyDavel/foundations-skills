# Investigate the supplied software

Start with the question and the target identity. Record the supplied path or endpoint, version, platform, and artifact digest when available. Use Regen's MCP schemas or `regen inspect --help`. MCP operation names in this guide use the `inspect_` prefix. CLI operation names use the `regen inspect` command family.

## Select the application layer

| Target | Initial Regen path | Important boundary |
| --- | --- | --- |
| Extracted JavaScript or Electron application | `inspect_analyze_javascript_application` | Select inventoried paths and inspect application relationships |
| ASAR | Application analysis, or `inspect_open_binary` followed by `inspect_inspect_artifact` to select members | Unpacked companions and integrity findings remain part of the evidence |
| ZIP, APK, IPA, MSIX, AppX, DMG, or packaged Python executable | `inspect_open_binary`, then `inspect_inspect_artifact` | A bootloader or launcher can hide the actual application payload |
| Native executable or library | `inspect_open_binary`, then the provider's relevant analysis tools | Native decompilation depends on an available provider |
| Managed assembly | The managed-analysis tools advertised by the connection | Metadata, IL, and reconstructed control flow have different coverage |
| Android application | Package inventory, declarations, then focused class or method inspection | Platform declarations do not prove that a feature executes |
| Browser, Electron, or native runtime behavior | The matching capture or observation tools | The declared runtime action and its scope must match the request |

For unfamiliar formats, inspect returned format facts and supported routes. A generic native prefix is insufficient reason to ignore an embedded JavaScript, managed, archive, or firmware layer. Preserve uncertainty when no supported route recognizes the supplied material.

## Answer one question at a time

Inventory relevant entry points, resources, configuration, IPC or network boundaries, state stores, and backend invocations. Use format-aware inventory and parsing. Trace a feature from an observed entry point or returned graph node rather than guessing identities from filenames.

For large application graphs, request a summary and retain complete evidence. Select a returned module or node ID before drilling into that item. Scope follow-up traces to the relevant relationship types and directions. A broad containment trace can expand much more of the graph than the feature requires.

Keep static observations separate from execution. A process creation expression identifies a candidate boundary. It does not establish which executable ran, whether it succeeded, or what output it produced.

## Retain usable findings

Link each conclusion to its Evidence ID, target identity, analysis scope, confidence, limitations, and relevant source location. Treat missing coverage as unknown. A negative search applies only to the searched material and conditions.

When a later implementation needs expected outputs, collect runtime observations or use an approved specification. Do not convert inferred constants or decompiled pseudocode into claimed recordings of the original.

Use [evidence handling](evidence.md) to export and transfer findings. Use [runtime observation](runtime.md) when the question requires actual behavior. Use [recovery](recovery.md) for an unavailable engine or connection.
