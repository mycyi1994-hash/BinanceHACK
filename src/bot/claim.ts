// Only one copy of the bot may work with a data file. Each keeps all of it in its own memory and
// writes the whole, so of two copies the one would write over what the other has learned. It happens
// easily: a host starts the new version while the old one is still at its last messages, or somebody
// starts the bot twice.
import { randomBytes } from 'node:crypto';
import { mkdirSync, readFileSync, rmSync, statSync, utimesSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { setTimeout as pause } from 'node:timers/promises';

export interface Claim {
  /** Told once, if another copy is at work. */
  onWait?: () => void;
  /** Another copy has taken over, because this one gave no sign of life for so long. It must not write any more. */
  onLost: () => void;
  /** So often the copy at work gives a sign of life. */
  signMs?: number;
  /** After so long without one it counts as gone: it was killed. */
  silentMs?: number;
  /** So often one that waits looks whether its turn has come. */
  lookMs?: number;
}

/**
 * Waits until no other copy works with this file, and keeps others from it from then on. Returns
 * what gives the file free again, and with it `mine`: whether it still is this copy's, and `cutOff`:
 * the one before did not end in order, it was killed. The sign is a small file next to it whose time
 * of change moves on.
 */
export async function claim(file: string, { onWait, onLost, signMs = 3_000, silentMs = 12_000, lookMs = 250 }: Claim): Promise<(() => void) & { mine: () => boolean; cutOff: boolean }> {
  const sign = `${file}.lock`;
  const me = randomBytes(8).toString('hex');
  /** Puts the sign up, unless there is one. The disk sees to it that only one can. */
  const putUp = (): boolean => {
    try {
      writeFileSync(sign, me, { flag: 'wx', mode: 0o600 });
      return true;
    } catch (e) {
      if ((e as { code?: string }).code === 'EEXIST') return false;
      throw e;
    }
  };
  /** Whose sign it is. Nothing if there is none, or the disk does not say. */
  const whose = (): string | undefined => {
    try {
      return readFileSync(sign, 'utf8');
    } catch {
      return undefined;
    }
  };

  mkdirSync(dirname(file), { recursive: true });
  /** How long the sign has not moved. Not compared with the clock: the other copy may run on a machine whose clock is wrong. */
  let last = { change: NaN, since: 0 };
  let cutOff = false;
  while (!putUp()) {
    const change = statSync(sign, { throwIfNoEntry: false })?.mtimeMs ?? 0;
    if (change !== last.change) last = { change, since: performance.now() };
    const gone = performance.now() - last.since > silentMs;
    if (gone) rmSync(sign, { force: true });
    else onWait?.();
    onWait = undefined;
    cutOff ||= gone;
    const mine = gone && putUp();
    await pause(lookMs);
    // Two that waited may both have found the old copy gone, and the one taken the other's sign away.
    if (mine && whose() === me) break;
  }

  const beat = (): void => {
    const now = whose();
    if (now === me) return utimesSync(sign, new Date(), new Date());
    // Somebody tidied up.
    if (now === undefined) return void putUp();
    clearInterval(alive);
    onLost();
  };
  const alive = setInterval(() => {
    try {
      beat();
    } catch {
      // A disk that takes nothing is noticed where the data is written.
    }
  }, signMs).unref();

  const release = (): void => {
    clearInterval(alive);
    if (whose() === me) rmSync(sign, { force: true });
  };
  return Object.assign(release, { mine: () => (whose() ?? me) === me, cutOff });
}
