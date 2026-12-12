# Stack: what can be used, and when

## Default: Tauri 2 + Vite + React (or Angular) + SQLite

| Part | Choice | Notes |
|---|---|---|
| Runtime | **Tauri 2** (Rust core, system webview: WKWebView / WebView2 / WebKitGTK) | ~10 MB installers, low memory |
| UI | **React 19 + Vite** (or Angular 20+) | Same component/state rules as the web Blueprints |
| IPC | Tauri commands + events; types shared with **specta**/**ts-rs** or the zod contract (`examples/ipc-contract.ts`) | |
| Plugins | `dialog`, `fs` (scoped), `store`, `sql` or `rusqlite`, `updater`, `window-state`, `single-instance`, `deep-link`, `notification`, `global-shortcut`, `autostart` | Each needs explicit permissions |
| Data | SQLite (migrations), OS keychain (`keyring` crate) for secrets | |
| Tests | Vitest (UI), `cargo test` (core), WebdriverIO/Playwright with `tauri-driver` | |

## Track B: Electron

Electron + electron-vite + React; main/preload/renderer split; `contextIsolation: true`,
`sandbox: true`, `nodeIntegration: false`; a preload exposing only the contract via
`contextBridge`; `electron-updater` + electron-builder. Choose it when you need the same
Chromium on every platform (rendering consistency, WebGPU/media features) or Node APIs.

## Not recommended

| Option | Why |
|---|---|
| Exposing `ipcRenderer` or Node to the renderer | Any XSS becomes full system access |
| Tauri `fs` with `**` scope / `shell` open-all | Same |
| Loading remote websites in a window with IPC | Remote code gets native access |
| Unsigned builds for public distribution | OS warnings, users can't install, no safe updates |
