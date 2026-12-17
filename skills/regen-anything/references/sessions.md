# Keep command state consistent

Decide whether the operation needs persisted session state. A stateless conversion can usually operate on explicit inputs and outputs. Add sessions for real workflows that need continuity across commands.

## Own the state once

Use one serialization format and one mutation path for one-shot commands and the REPL. Keep durable project data separate from interactive selection and temporary render artifacts. Show which project or session an operation will change.

Load the current state, validate the operation, perform the backend work, and commit the successful result once. If backend work fails, preserve the last valid session. A timeout can leave backend completion uncertain. Reconcile the effect before offering a retry.

Implement undo and redo only when the operation and backend can restore the required state. A snapshot of session metadata does not undo an external send, upload, or irreversible operation.

## Coordinate processes

Protect the entire read-modify-write transaction against competing writers. Locking only the final write allows two processes to derive changes from the same stale state.

When saves replace the session file atomically, coordinate through a stable companion lock file. Replacing a locked data file can leave a later process locking another file identity. Every writer must honor the same lock owner and path.

Use the project's supported locking primitive. Match it to the target operating systems. POSIX `fcntl` code does not establish Windows compatibility. Flush and close a completed temporary file before replacing the destination, retain the existing file on failure, and clean up only temporary files owned by the operation.

Define a useful failure when the lock cannot be acquired. Preserve the user's data and explain which operation to retry. Test interruption, competing writers, a missing initial file, and malformed existing state.

## Make dry runs truthful

An operation marked `--dry-run` can inspect input and report its planned effects. It must not change the session, invoke a mutating backend call, create an external resource, or move the undo cursor. Keep any optional local report path explicit.

Repeated activation must either perform a documented repeated operation or return the already established result. Do not describe an ordinary repeated mutation as idempotent without a real key or state check.

Carry session transition cases into [verification](verification.md). If a Rust unit changes state, record the transitions and the later reads that distinguish them as described in [Rust migration](rust.md).
