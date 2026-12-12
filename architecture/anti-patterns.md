# Anti-patterns

| Don't | Why it breaks | Do instead |
|---|---|---|
| `invoke(anyName, anyArgs)` from anywhere | Untyped, unvalidated surface | The contract (`ipc-contract.ts`) + one typed client |
| Path checks with `startsWith` on raw strings | `../` and `/NotesEvil` bypass it | Resolve, then compare against the root + separator |
| Returning error stacks to the UI | Leaks paths and internals | Error codes + human messages; log the details natively |
| Saving the window position as-is | Opens off-screen after undocking | `restoreWindow` (`window-state.ts`) |
| All users update at once | A bad release hits everyone | Staged rollout + halt (`updates.ts`) |
| Secrets in localStorage | Readable by any script in the webview | OS keychain via a command |
| A frameless window with no drag region/keyboard access | Can't move or close it | Native title bar or a proper drag region + shortcuts |
| One giant `App.tsx` | Unreadable | Screens compose components; features folders |
| Blocking the main thread with file I/O | UI freezes | Async commands; progress events |
