# Screens (starter)

Every screen lists its components (`guides/components.md`) and its states.

| Screen | Components | Loading | Empty | Error |
|---|---|---|---|---|
| Window shell | `TitleBar` (native or custom with drag region), `Sidebar` (sections, recent files), `StatusBar` (sync/update status), native `AppMenu` + shortcuts | — | — | — |
| Welcome | `WelcomeHero`, `OpenFolderButton` (native dialog), `RecentList` → `RecentItem` (missing files marked) | — | First launch state | "Folder not found" with locate/remove |
| Notes list (example) | `ListToolbar` (search, sort), `NoteList` (virtualized) → `NoteRow`, `NewNoteButton` | Skeleton rows | "No notes in this folder" | Permission error with "Open folder again" |
| Note editor | `EditorHeader` (title, save state "Saved · just now"), `Editor`, `ConflictBanner` (file changed on disk) | Skeleton | — | Save error with retry |
| Settings | `SettingsNav`, `GeneralSettings` (theme, language, start at login), `UpdateSettings` (channel, check now), `AboutPanel` (version, licenses) | — | — | — |
| Update prompt | `UpdateDialog` (notes, Restart now / Later / Skip this version) | Download progress | — | Verification failed → "Try again later" |
