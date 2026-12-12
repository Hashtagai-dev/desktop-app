# infra/

General rules are in `guides/deploy.md`.

- **CI matrix** (GitHub Actions): `macos-latest` (arm64 + x64 or universal), `windows-latest`,
  `ubuntu-22.04`; cache the Rust and the pnpm; build on every PR (unsigned), sign on tags.
- **Secrets** (CI only): the Apple certificate + the API key for notarization, the Windows
  signing credentials, the Tauri updater private key. Never in the repo.
- **Artifacts:** DMG (+ app.tar.gz for the updater), MSI/NSIS (+ the signature),
  AppImage/deb/rpm; checksums.
- **Release:**
  1. Draft a GitHub Release (or the S3/R2 bucket + CDN).
  2. Upload the artifacts.
  3. Publish the feed JSON last (with `rolloutPercent`).
- **Crash reporting:** Sentry (the Rust panics via `sentry` crate; the UI via the browser SDK)
  with the release versions.
- **Telemetry:** opt-in only; documented in the privacy page.
