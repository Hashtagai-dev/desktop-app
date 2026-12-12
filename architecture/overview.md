# Overview

```
 UI (webview: React/Angular) ─► src/ipc (typed invoke) ─► Tauri command / Electron ipcMain
                                                            │ contract check (name, zod input)
                                                            │ capability + grants check
                                                            └► handler (Rust / Node): fs (granted), SQLite, keychain, OS APIs
 core events (file changed, update ready, deep link) ─► UI listeners
 updater ─► release feed (signed) ─► staged rollout decision ─► download → verify signature → install on restart
```

## Concepts

| Concept | Meaning |
|---|---|
| **Command** | A named native operation in the contract with validated input and typed output |
| **Capability** | The permissions a window has (which commands/plugins, which scopes) |
| **Grant** | A folder/file the user chose in a native dialog; the scope for the file access |
| **Channel** | stable / beta release streams |
| **Runtime vs UI** | The native core (Rust/Node) vs the web UI; the UI never holds secrets |
