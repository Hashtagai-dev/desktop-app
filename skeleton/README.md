# skeleton/

The folder tree of the **project you will create**, with the README of each folder at the same
path (`skeleton/src-tauri/src/commands/README.md` → `src-tauri/src/commands/README.md`). `PROJECT_README.md` becomes the
root `README.md`. Skill: `folder-readmes`.

The default stack is shown. For other stacks, keep the same folders and rules
(`start/stack.md` maps them).

```
<project>/
├── README.md                    ← PROJECT_README.md
├── src/                         web UI (React + Vite, or Angular)
│   ├── app/                     routes/screens, layout (title bar, sidebar)
│   ├── components/  features/   same rules as the web Blueprints
│   ├── ipc/                     typed client for the contract (invoke wrappers, events)
│   └── styles/
├── src-tauri/                   Tauri core (Rust)
│   ├── src/
│   │   ├── main.rs  lib.rs      builder: plugins, state, setup, single instance, deep links
│   │   ├── commands/            one module per command group (notes, files, settings)
│   │   ├── db/                  SQLite (sqlx/rusqlite) + migrations
│   │   ├── grants.rs            folders the user granted
│   │   └── updates.rs  tray.rs  menu.rs  window_state.rs
│   ├── capabilities/            per-window permissions (JSON)
│   ├── icons/
│   └── tauri.conf.json          bundle ids, updater endpoints + public key, CSP
├── shared/contract.ts           the IPC contract (zod) → TS types; Rust types generated/mirrored (specta/ts-rs)
├── e2e/
├── .github/workflows/           build matrix: macOS (arm64/x64), Windows, Linux; sign; release
└── specs/
```
