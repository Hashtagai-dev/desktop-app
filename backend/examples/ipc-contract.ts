// Reference: the bridge between the web UI (renderer) and the privileged side (Tauri commands / Electron
// main). The UI is treated like an untrusted client: only commands in this contract exist, every argument
// is validated, and file paths must stay inside folders the user granted. One contract types both sides.
import { z } from 'zod';
import path from 'node:path';

export const contract = {
  'notes.list': { input: z.object({ folderId: z.string().uuid() }), output: z.array(z.object({ id: z.string(), title: z.string() })) },
  'notes.save': { input: z.object({ id: z.string().uuid(), title: z.string().max(200), body: z.string().max(1_000_000) }), output: z.object({ savedAt: z.string() }) },
  'file.read': { input: z.object({ path: z.string().min(1) }), output: z.object({ text: z.string() }) },
  'app.openExternal': { input: z.object({ url: z.string().url() }), output: z.object({ opened: z.boolean() }) },
} as const;

export type Command = keyof typeof contract;
export type Input<C extends Command> = z.infer<(typeof contract)[C]['input']>;
export type Output<C extends Command> = z.infer<(typeof contract)[C]['output']>;
export type Handlers = { [C in Command]: (input: Input<C>) => Promise<Output<C>> };

export type IpcResult<T> = { ok: true; value: T } | { ok: false; error: { code: 'UNKNOWN_COMMAND' | 'INVALID_INPUT' | 'FORBIDDEN' | 'FAILED'; message: string } };

/** Folders the user picked in a native dialog this session (or persisted grants). */
export class FileGrants {
  private readonly roots = new Set<string>();
  grant(folder: string) { this.roots.add(path.resolve(folder)); }
  allows(file: string): boolean {
    const resolved = path.resolve(file);
    return [...this.roots].some((root) => resolved === root || resolved.startsWith(root + path.sep));
  }
}

const isCommand = (name: string): name is Command => Object.hasOwn(contract, name);

/** The single entry point on the privileged side. */
export async function dispatch(name: string, rawInput: unknown, handlers: Handlers, grants: FileGrants): Promise<IpcResult<unknown>> {
  if (!isCommand(name)) return { ok: false, error: { code: 'UNKNOWN_COMMAND', message: `No command "${name}"` } };
  const parsed = contract[name].input.safeParse(rawInput);
  if (!parsed.success) return { ok: false, error: { code: 'INVALID_INPUT', message: parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ') } };

  if (name === 'file.read' && !grants.allows((parsed.data as Input<'file.read'>).path)) {
    return { ok: false, error: { code: 'FORBIDDEN', message: 'That file is outside the folders you opened' } };
  }
  if (name === 'app.openExternal' && !/^https:\/\//.test((parsed.data as Input<'app.openExternal'>).url)) {
    return { ok: false, error: { code: 'FORBIDDEN', message: 'Only https links can be opened' } };
  }
  try {
    const handler = handlers[name] as (input: unknown) => Promise<unknown>;
    return { ok: true, value: contract[name].output.parse(await handler(parsed.data)) };
  } catch (error) {
    // Never leak stack traces or system paths to the UI.
    return { ok: false, error: { code: 'FAILED', message: 'The operation failed. Please try again.' } };
  }
}
