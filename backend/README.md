# backend/ (the native core)

**Read when:** adding a native command, a plugin, or changing permissions/updates.

```
src-tauri/src/
├── lib.rs          builder: plugins, managed state (db pool, grants), setup (window state, tray, menu, deep links)
├── commands/       one module per group; each fn: validate → check grants/capability → do → typed result
├── db/             SQLite pool + migrations
├── grants.rs       granted folders (persisted), fs scope updates
├── updates.rs      feed fetch, rollout decision (examples/updates.ts), install
├── tray.rs  menu.rs  window_state.rs
capabilities/       main.json (main window), settings.json …
```

## Examples (the hard parts; type-checked and tested)

| File | Shows |
|---|---|
| `examples/ipc-contract.ts` | One typed contract; unknown commands rejected (including prototype names), zod validation, file access only inside granted folders (traversal and prefix tricks), https-only external links, no internal errors leaked |
| `examples/updates.ts` | Staged rollout with a stable per-install bucket, channels, halted releases, skip vs mandatory, pre-release aware version order |
| `../frontend/examples/window-state.ts` | Restoring window bounds on the right display, shrinking to fit, keeping the title bar reachable |

The examples are TypeScript (the Electron main process, or the UI-side mirror); in Tauri the
same rules are written in Rust in `commands/`, `grants.rs` and `updates.rs`.
