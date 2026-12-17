# Translate behavior across languages

Match the source language's behavior at the selected boundary. Choose Rust types and libraries from that behavior and the application's domain. Keep the callable surface, errors, data representation, and state observable to existing callers.

| Source | Important differences | Cases to retain |
| --- | --- | --- |
| JavaScript and TypeScript | UTF-16 strings, surrogate values, `undefined`, coercion, negative zero, property order, Number precision, and regular expressions | Non-ASCII input, missing values, order-sensitive serialization, numeric limits, thrown errors |
| Python | Unbounded integers, truthiness, negative indexing, slicing, exceptions, regex flags, and object identity | Large integers, empty containers, negative ranges, shared mutation, exception type and relevant wording |
| C | Width and signedness, ABI layout, pointers, ownership, strings, and error conventions | Boundary integers, null inputs where valid, buffer sizes, lifetime and layout checks |
| Go | Byte strings and rune iteration, nil versus empty collections, map order, error text and sentinels | Unicode byte offsets, nil results, explicit errors, deterministic output order where required |
| Ruby | Truthiness, symbols, string encodings, coercion, collection order, and raised exceptions | False and nil, empty values, mixed keys, invalid encodings, reachable errors |
| Java | UTF-16 indexing, integer overflow, null, ordered collections, exception types, and locale-sensitive formatting | Surrogate input, overflow, null results, map iteration, formatting and exception behavior |
| Kotlin | JVM value behavior, nullable values, default arguments, collections, and coroutines | Nullable branches, defaulted calls, ordering, asynchronous failure and cancellation |
| PHP | Dynamic types, numeric strings, array keys and ordering, null, warnings, and exceptions | Numeric-looking keys, mixed arrays, coercion, missing values, expected errors |
| C# | UTF-16 strings, checked arithmetic, nullable values, dictionary order dependencies, and exceptions | Surrogates, overflow modes, null, culture-sensitive comparison, error types |
| PowerShell | Pipeline enumeration, scalar versus array output, case rules, streams, and terminating errors | Empty, singleton and multiple results, object property shape, stderr and error behavior |
| Swift | Value and reference behavior, optionals, Unicode graphemes, integer overflow, errors, and traps | Combined characters, missing values, mutation aliasing, thrown errors versus traps |

Use `regen migrate explain types <lang>` and `explain status <lang>` for the installed tool's supported types and bridge limits. Check language-specific options through command help. This table identifies comparison work and does not establish support for every language construct.

Read the bundled guide for the language being ported: [TypeScript and JavaScript](languages/typescript.md), [Python](languages/python.md), [C](languages/c.md), [Go](languages/go.md), [Ruby](languages/ruby.md), [Java](languages/java.md), [Kotlin](languages/kotlin.md), [PHP](languages/php.md), [C#](languages/csharp.md), [PowerShell](languages/powershell.md), or [Swift](languages/swift.md). These cover the implementation's bridge types, generated bindings, and language-specific comparison traps.

## Keep errors intentional

A Rust panic does not generally match an error returned by the original. Return the corresponding error shape where the original rejects input. Preserve messages when they are part of the contract and use the recording mode that compares them. Keep source-language distinctions such as a Swift trap separate from ordinary thrown errors.

Avoid `unwrap_or_default`, arbitrary clamping, character replacement, and catch-all conversions that conceal differences. A plausible result is still incompatible when the original rejects or produces another value.

## Preserve text and numbers

Rust byte offsets, Unicode scalar values, grapheme clusters, and UTF-16 code units count different things. Determine which one the operation exposes. Use data representations that preserve its inputs, including malformed text where the public contract allows it.

Check regex semantics beyond syntax compatibility. Character classes, case folding, word boundaries, replacement syntax, and lookaround can differ. Feed actual domain strings and adversarial boundary cases into the original recording.

Keep integer width and floating-point behavior explicit. Accept numerical tolerances only when justified by the domain and approved for the contract. A tolerance does not authorize string, ordering, error, or integer differences.

## Preserve state and dependency behavior

Record aliasing and mutation through the same references that callers use. A copied collection can preserve one return value while losing a later shared-state change. For classes, exercise transitions and reads that distinguish states. Report exploration bounds.

Use compatible library behavior for paths, dates, parsing, encodings, and formats. Inspect dependency fit before replacing a standard-library call with a handwritten approximation. Do not claim parity for domains the recording did not reach.
