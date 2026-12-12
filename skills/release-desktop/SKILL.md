---
name: release-desktop
description: Release a new version of the desktop app - version bump, changelog, signed and notarized builds for macOS/Windows/Linux in CI, update feed with staged rollout, smoke tests on each OS, monitoring and halting a bad release.
---

# Release the desktop app

1. **Version:** bump in `package.json`, `tauri.conf.json` and `Cargo.toml` (one script);
   write the changelog/release notes.
2. **Tag** → CI builds the matrix, signs (macOS Developer ID + notarize + staple; Windows
   Authenticode), produces the updater artifacts and the signatures.
3. **Smoke test** the installers on each OS (a fresh install + an update from the previous
   version).
4. **Feed:** publish with `rolloutPercent: 5`; the beta channel first if you use it.
5. **Monitor:** the crash-free rate, the update errors; raise to 25 % → 100 % over days.
6. **Halt** (`halted: true`) on regressions; fix forward with a new version (the users can't
   downgrade automatically).
