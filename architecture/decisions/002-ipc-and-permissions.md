# 002: IPC and permissions

**Status:** accepted

- **One contract** (`shared/contract.ts`, `examples/ipc-contract.ts`): the command names, the
  zod input/output schemas.
  - The UI client (`src/ipc`) is generated/typed from it: `call('notes.save', input)` →
    `Promise<IpcResult<Output>>`.
  - The core validates again (Rust: serde types + validation; Electron main: `dispatch`).
- **Results:** `{ ok: true, value } | { ok: false, error: { code, message } }` — no exceptions
  across the bridge; the UI maps the codes to the messages and the states.
- **Files:**
  - the native dialog → the path(s) → `grants.grant(folder)` (persisted with a security-scoped
    bookmark on macOS when sandboxed) → the `fs` scope updated;
  - every file command checks `grants.allows(path)` after resolving.
- **Events** from the core (the file watcher, the update progress, the deep links) are typed
  in the same contract.
- **Long operations** return an operation id; the progress via events; cancellable.
