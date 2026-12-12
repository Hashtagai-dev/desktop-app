# Security model

The baseline is in `guides/security.md`. Desktop apps run with the user's rights, so the
webview must be contained.

- **Contract:** only the commands in `shared/contract.ts`; inputs validated with zod in the
  UI and **again in the core** (serde + validation in Rust, zod in Electron main).
- **Tauri capabilities:**
  - one capability file per window;
  - only the needed permissions (`dialog:allow-open`, `fs:allow-read-text-file` with a
    scope…);
  - `fs` scopes set at runtime to the granted folders;
  - no `shell:allow-execute`.
- **Electron:**
  - `contextIsolation`, `sandbox`, no `nodeIntegration`, no `remote`;
  - `webSecurity` on;
  - validate the `event.senderFrame` origin on every `ipcMain.handle`;
  - `setWindowOpenHandler` → deny + open the https links externally;
  - block navigation to the remote origins.
- **CSP:** a strict `default-src 'self'`; no `unsafe-eval`; the remote APIs listed explicitly
  in `connect-src`.
- **External links:** only https, opened in the default browser (never inside the app
  window).
- **Updates:** signed (the Tauri updater key pair; the private key in CI secrets only);
  HTTPS feed; verify before install.
- **Deep links:** parse with an allowlist (same approach as `mobile-app`'s `deep-link.ts`);
  single instance forwards the link to the running app.
- **Secrets:** the OS keychain; never in the SQLite or the settings files.
