# Blueprint: desktop-app

A clean starting point for a desktop app for macOS, Windows and Linux:
- **Tauri 2** (small, fast, Rust core, the system webview) by default; **Electron** when you
  need Chromium everywhere or Node APIs in the main process;
- **web UI** in React (or Angular) with the same component and state rules as a web app;
- **IPC:** one **typed contract** for every command; arguments validated; the UI treated as
  untrusted (`examples/ipc-contract.ts`);
- **least privilege:** Tauri capabilities/permissions per window; Electron with
  `contextIsolation`, sandbox, no `nodeIntegration`;
- **files:** native open/save dialogs; access only inside the **folders the user granted**;
  recent files; drag and drop;
- **local data:** SQLite (migrations), settings store, OS keychain for secrets;
- **auto-updates:** signed, **staged rollout**, beta channel, mandatory/skip
  (`examples/updates.ts`);
- **desktop polish:** window state restored safely across monitors (`examples/window-state.ts`),
  native menus and shortcuts, tray, notifications, deep links (`myapp://`), single instance;
- **release:** code signing and notarization, installers (DMG, MSI/NSIS, AppImage/deb/rpm), CI
  for all three platforms.

> **You are the agent.** Read `start/how-to-work.md` once. It says how to read this Blueprint
> without wasting tokens, what you may decide alone and how to verify.

## Start here

| The request is… | Read, in this order |
|---|---|
| **A new desktop app** | `start/questionnaire.md` (ask) → `start/spec-driven.md` → `start/stack.md` → `architecture/` → `skeleton/README.md` → `frontend/` → `backend/` |
| Tauri or Electron? | `start/stack.md` → `architecture/decisions/001-runtime.md` |
| Talking to the system safely | `architecture/decisions/002-ipc-and-permissions.md` → `backend/examples/ipc-contract.ts` |
| Updates and releases | `architecture/decisions/003-updates-and-release.md` → `backend/examples/updates.ts` |
| Window position, monitors | `frontend/examples/window-state.ts` |
| A new native command | `skills/add-native-command/` |

Always read `architecture/overview.md` and `architecture/anti-patterns.md` first.

## Map

```
desktop-app/
├── start/          how to work · questionnaire · stack choices · spec-driven process
├── architecture/   overview · anti-patterns · security · references · decisions/
├── frontend/       screens · design · examples
├── backend/        native side: commands, permissions, updates · examples of the hard parts
├── infra/          signing, installers, CI, release
├── skeleton/       the folder tree of the project you will create, with a README per folder
├── guides/         shared engineering guides (UI states, components…)
├── skills/         tasks the agent can run (installed into .claude/skills)
└── workflows/      new project · launch checklist
```

## Non-negotiable rules

1. **The UI is untrusted:** every native command is in the typed contract, validates its input, and checks permissions; nothing else is callable.
2. **Least privilege:** each window gets only the capabilities it needs; no shell, no arbitrary file system, no remote content with native access.
3. **Files only where the user said yes:** access is limited to folders or files picked in native dialogs (or persisted grants).
4. **Updates are signed and staged;** a bad release can be halted, and the app never auto-installs an unsigned binary.
5. **The UI follows web rules:** components, four states, tokens, accessibility — plus native menus and keyboard shortcuts.
6. **Every platform is built and tested in CI;** releases are signed and notarized.
7. **Every screen has loading, empty, error and content states** (`guides/ui-states.md`).
8. **Componentize every screen and write human-readable code** (`guides/components.md`):
   - a page composes;
   - repeated items and named UI concepts are components;
   - full names, small functions, no clever one-liners.
9. **If no stack is requested**, use the defaults in `start/stack.md`.
