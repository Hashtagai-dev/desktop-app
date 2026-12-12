# 003: Updates and releases

**Status:** accepted

- **Feed:**
  - a JSON per channel/platform (`latest.json` for Tauri, `latest.yml` for electron-updater)
    on the HTTPS storage/CDN;
  - the entries carry the version, the notes, the signature, the URL, plus our
    `rolloutPercent`, `halted`, `mandatory`.
- **Decision** (`examples/updates.ts`):
  - a stable per-install bucket (hash of the install id + the version) < `rolloutPercent`;
  - the beta channel sees the betas;
  - the halted releases are ignored;
  - the user may skip a non-mandatory version.
- **Flow:**
  1. Check at launch and every 6 h.
  2. Download in the background.
  3. Verify the signature.
  4. "Restart to update" (or on quit).
  5. Mandatory → a blocking prompt.
- **Rollout:** 5 % → 25 % → 100 % over days, watching the crash reports; halt by flipping
  `halted` in the feed.
- **Signing:**
  - **macOS:** Developer ID Application + hardened runtime + notarization (notarytool) +
    stapling.
  - **Windows:** Authenticode (EV cert or Azure Trusted Signing).
  - **Linux:** the AppImage/deb/rpm with the checksums (and a GPG signature for the repos).
- **CI:** a matrix build per OS/arch on tag; the artifacts signed in CI with the secrets from
  the CI store; the release draft with the feed update as the last step.
