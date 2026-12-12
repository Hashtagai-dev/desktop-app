# <Product name>

<One sentence: what this desktop app does and for whom.>

## Run locally

```bash
pnpm install
pnpm tauri dev                 # needs Rust (rustup) and the platform prerequisites
pnpm test && pnpm tauri build  # unsigned local build
```

## Map

| Folder | What it is |
|---|---|
| `src/` | Web UI |
| `src/ipc` | Typed IPC client |
| `src-tauri/src/commands` | Native commands |
| `src-tauri/capabilities` | Per-window permissions |
| `shared/contract.ts` | The IPC contract |
| `e2e/` | End-to-end tests |
| `specs/` | What we build and why |

Each folder has its own README. Read it before changing that folder.

## Rules

- UI is untrusted; typed, validated contract.
- Least privilege per window.
- Files only in granted folders.
- Signed, staged updates.
- Web UI rules plus native menus and shortcuts.
- All platforms in CI.
- Pages compose components. Every screen has loading, empty, error and content states.
