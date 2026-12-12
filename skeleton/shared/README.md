# shared/

`contract.ts`: the IPC contract (command names, zod input/output schemas, event types). The UI
client is typed from it; the Rust types mirror it (specta/ts-rs keeps them in sync, checked in CI).
