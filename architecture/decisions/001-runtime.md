# 001: Runtime (Tauri vs Electron)

**Status:** accepted — Tauri 2 by default.

| | Tauri 2 | Electron |
|---|---|---|
| Installer size / memory | ~5–15 MB / low | ~80–150 MB / higher |
| Rendering engine | System webview (differs per OS) | Bundled Chromium (identical) |
| Native code | Rust | Node.js |
| Security model | Capabilities/permissions per window, scoped plugins | Manual hardening (checklist) |
| Mobile | Tauri 2 can target iOS/Android | No |

**Choose Electron** when: the identical rendering across the OSes matters (complex
canvas/WebGL/media), you depend on Node-only libraries, or the team has no Rust capacity.
The contract, the rules and the UI stay the same either way.
