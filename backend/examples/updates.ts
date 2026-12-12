// Reference: deciding whether this installation should take an update from the release feed. Releases go
// out in stages (5% → 25% → 100%) using a stable per-install bucket, so the same machine doesn't flip in and
// out; users on the beta channel see betas; a release can be pulled (halted) and the user may skip one.
// The update itself must be signed (Tauri updater keys / Electron code signing) and verified before install.
import { createHash } from 'node:crypto';

export interface Release { version: string; channel: 'stable' | 'beta'; rolloutPercent: number; halted: boolean; mandatory?: boolean }
export interface Install { installId: string; version: string; channel: 'stable' | 'beta'; skippedVersion?: string }

export const rolloutBucket = (installId: string, version: string) =>
  parseInt(createHash('sha256').update(`${installId}:${version}`).digest('hex').slice(0, 8), 16) % 100;

/** Semver order for "major.minor.patch[-pre]": a pre-release sorts before its release (2.3.0-beta < 2.3.0). */
export function compareVersions(a: string, b: string): number {
  const parse = (v: string) => {
    const [core, pre = null] = v.split('-', 2) as [string, string?];
    return { parts: core.split('.').map((n) => Number.parseInt(n, 10) || 0), pre };
  };
  const x = parse(a), y = parse(b);
  for (let i = 0; i < 3; i++) {
    const diff = (x.parts[i] ?? 0) - (y.parts[i] ?? 0);
    if (diff !== 0) return Math.sign(diff);
  }
  if (x.pre === y.pre) return 0;
  if (x.pre === null) return 1;
  if (y.pre === null) return -1;
  return x.pre < y.pre ? -1 : 1;
}
const newer = (a: string, b: string) => compareVersions(a, b) > 0;

export function pickUpdate(install: Install, releases: Release[]): { release: Release; prompt: 'ask' | 'mandatory' } | null {
  const eligible = releases
    .filter((r) => !r.halted)
    .filter((r) => r.channel === 'stable' || install.channel === 'beta')
    .filter((r) => newer(r.version, install.version))
    .filter((r) => rolloutBucket(install.installId, r.version) < r.rolloutPercent)
    .sort((a, b) => compareVersions(b.version, a.version));
  const best = eligible[0];
  if (!best) return null;
  if (best.mandatory) return { release: best, prompt: 'mandatory' };
  if (install.skippedVersion === best.version) return null;
  return { release: best, prompt: 'ask' };
}
