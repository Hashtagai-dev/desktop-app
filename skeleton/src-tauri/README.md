# src-tauri/

The native core (Rust). `src/lib.rs` wires plugins, state and setup; `src/commands/` holds one
module per command group; `capabilities/` holds per-window permissions; `tauri.conf.json` holds
bundle ids, CSP and updater endpoints + public key.

**Rules:** every command validates its input and returns typed errors; file access goes through
`grants.rs`; no `shell` or unscoped `fs` permissions.
