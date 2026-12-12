# commands/

One module per group (`notes.rs`, `files.rs`, `settings.rs`, `updates.rs`). Each command:
validate → check grants/capability → do the work (async) → `Result<T, CommandError>`.
How to add one: the skill `add-native-command`.
