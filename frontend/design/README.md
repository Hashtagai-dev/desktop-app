# Design

The tokens and general rules are in `guides/frontend.md`. Desktop specifics:

- **Native feel:**
  - the system font stack;
  - respect the OS light/dark and the accent colour where possible;
  - the macOS traffic lights / Windows caption buttons in their native places.
- **Density:** more information per screen than on mobile; the hover states; the context
  menus (right-click) for the common actions.
- **Keyboard first:**
  - every action in the native menu with a shortcut (`Cmd` on macOS, `Ctrl` elsewhere);
  - a command palette (`Cmd/Ctrl+K`);
  - the focus visible.
- **Windows:** a minimum size (480×360); the layouts responsive to the narrow widths; the
  window state restored (`examples/window-state.ts`).
- **Feedback:**
  - the save state always visible;
  - the long operations show the progress with cancel;
  - no modal for the non-blocking info (use the status bar/toasts).
