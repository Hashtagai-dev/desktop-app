# Workflow: new project from this Blueprint

1. **Questionnaire** (`start/questionnaire.md`). Record the answers in
   `specs/000-foundation/spec.md`.
2. **Foundation:**
   - Pick the stack (`start/stack.md`).
   - Scaffold with the official generators.
   - Copy the skeleton READMEs (skill `folder-readmes`).
   - Set up lint, format, tests and CI.
3. **Content and fixtures:** realistic sample content for every screen.
4. **Slices, in order.** Each one is a spec, then tasks, then verification (`start/spec-driven.md`):
   1. Workspace: Tauri 2 + Vite + React (or Angular), lint, tests, CI matrix building unsigned artifacts.
   2. Shell: window, title bar, sidebar, native menu, shortcuts, window state restore, single instance.
   3. IPC contract + first commands; capabilities per window.
   4. Files: open/save dialogs, grants, recent files, drag and drop.
   5. Local data: SQLite with migrations, settings, keychain secrets.
   6. Auto-updates (signed) with channels and staged rollout.
   7. Tray, notifications, deep links, autostart (if needed).
   8. Signing, notarization, installers, release pipeline, crash reporting.
5. **Verify each slice:**
   - lint, test, build;
   - open every screen in its four states;
   - check it on a phone, in dark mode and with the keyboard only.
6. Then `launch-checklist.md`.
