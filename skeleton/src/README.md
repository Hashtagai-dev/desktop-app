# src/ (web UI)

React + Vite (or Angular). Same rules as the web Blueprints: screens compose components,
features never import features, four states, tokens only.

- `app/`: routes/screens and the window layout (title bar, sidebar, status bar).
- `ipc/`: the typed client for `shared/contract.ts` (`call()`, `on()` for events). The only place
  that talks to the core.
- `components/`, `features/<domain>/`, `styles/`.
