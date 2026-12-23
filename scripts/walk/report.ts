// What the scripts that check something share: one printed line for each check, how a walk through
// the screens runs, and how they end.
import { mkdirSync, readFileSync } from 'node:fs';
import type { World } from './stage.js';

const shotsAt = process.argv.indexOf('--shots');
const SHOTS = shotsAt > 0 ? process.argv[shotsAt + 1] : undefined;
if (SHOTS) mkdirSync(SHOTS, { recursive: true });

export const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));
export const text = async (p: any, sel = '#app'): Promise<string> => (await p.locator(sel).innerText()).replace(/\s+/g, ' ').trim();
export const shot = async (p: any, name: string) => void (SHOTS && (await p.waitForTimeout(400), await p.screenshot({ path: `${SHOTS}/${name}.png` })));
export async function until(is: () => boolean | Promise<boolean>, ms = 15_000): Promise<boolean> {
  for (const end = Date.now() + ms; Date.now() < end; await pause(100)) if (await is()) return true;
  return false;
}

let failed = 0;
let passed = 0;
export const check = (label: string, ok: boolean, detail = '') => {
  if (ok) passed++;
  else failed++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}${detail ? `: ${detail.slice(0, 200)}` : ''}`);
};

/** How many checks a command makes, as the README has it. A number that nobody looks after is soon a wrong one. */
export const inReadme = (command: string): number =>
  Number(new RegExp(`\`npm run ${command}\`[^|]*?\\b(\\d+) checks`).exec(readFileSync(new URL('../../README.md', import.meta.url), 'utf8'))?.[1]);

export function asTheReadmeSays(command: string): void {
  const made = passed + failed;
  if (inReadme(command) !== made) check('the README gives the right number of checks', false, `there ${inReadme(command)}, here ${made}`);
}

/** Prints the result and ends the program: 1 if anything failed. */
export function conclude(more = '', alsoWrong = false): never {
  console.log(`\n${failed ? `${failed} check(s) FAILED` : 'all checks passed'} (${passed})${more}`);
  process.exit(failed || alsoWrong ? 1 : 0);
}

/**
 * Runs all acts of the walk `command` side by side and ends the program.
 * `after`: looks at all of it once more, and may add a word to the last line. It is told whether every act has run.
 */
export async function perform(command: string, acts: Record<string, () => Promise<void>>, worlds: World[], close: () => Promise<void>, after: (all: boolean) => string = () => ''): Promise<never> {
  const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7);
  const chosen = Object.entries(acts).filter(([name]) => !only || name.includes(only));
  if (!chosen.length) check(`an act with "${only}" in its name`, false, Object.keys(acts).join(', '));
  await Promise.all(
    chosen.map(([name, act]) =>
      act().catch((e) => {
        failed++;
        console.log(`FAIL ${name} stopped: ${String(e).slice(0, 600)}`);
      }),
    ),
  );
  const more = after(!only);
  if (!only) asTheReadmeSays(command);
  const errors = worlds.flatMap((w) => w.errors);
  await close();
  conclude(`${more} | browser errors: ${errors.length ? errors.join(' ; ') : 'none'}`, errors.length > 0);
}
