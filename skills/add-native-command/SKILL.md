---
name: add-native-command
description: Add a native command to the desktop app (e.g. export PDF, watch a folder, read EXIF, print) - contract entry with zod input/output, Rust (or Electron main) handler with validation, capability permission, grants check for files, progress events and cancellation for long work, typed UI client and tests.
---

# Add a native command

1. **Contract:** add `'<group>.<action>'` to `shared/contract.ts` with the input/output
   schemas (strict: the max lengths, the enums, the UUIDs).
2. **Handler:**
   - Tauri: `#[tauri::command] async fn` in `commands/<group>.rs` with the typed args, the
     validation and `Result<T, CommandError>` (the error codes, no internal messages);
   - Electron: a handler in the `dispatch` map.
3. **Permissions:** add the command to the capability of the windows that need it (and
   only those); the file commands check `grants` after resolving the paths.
4. **Long work:** return an operation id; emit the progress events; support the cancellation;
   never block the main thread.
5. **UI:** the typed client method; the loading/progress/error states in the screen.
6. **Tests:** the handler unit tests (the invalid input, the paths outside the grants, the
   cancellation); an e2e calling it through the UI.
