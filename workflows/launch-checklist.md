# Launch checklist

- [ ] Installers signed (Apple Developer ID + notarized; Windows Authenticode/Azure Trusted Signing) and install without warnings.
- [ ] Update from the previous version works on all platforms; a halted release stops spreading (tested).
- [ ] Capabilities reviewed: no shell/fs-all permissions; CSP set; no remote URLs loaded with IPC access.
- [ ] IPC fuzz test: random command names and inputs never reach a handler unvalidated.
- [ ] Window restore works after undocking from an external monitor.
- [ ] Memory and startup measured: cold start < 1.5 s on a mid-range laptop.
- [ ] Every screen has loading, empty, error and content states. Keyboard and contrast are
      checked.
- [ ] Uptime check on the production URL; the deploy can be rolled back to the previous build.
- [ ] `guides/security.md` release checklist is done.
