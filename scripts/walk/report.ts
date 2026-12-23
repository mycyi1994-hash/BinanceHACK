// What the browser walks share: checks that print one line each, and how a walk runs and ends.
import { mkdirSync } from 'node:fs';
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

/**
 * Runs all acts side by side, prints the result and ends the program: 1 if anything failed.
 * `after`: looks at all of it once more, and may add a word to the last line.
 */
export async function perform(acts: Record<string, () => Promise<void>>, worlds: World[], close: () => Promise<void>, after: () => string = () => ''): Promise<never> {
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
  const more = after();
  const errors = worlds.flatMap((w) => w.errors);
  console.log(`\n${failed ? `${failed} check(s) FAILED` : 'all checks passed'} (${passed})${more} | browser errors: ${errors.length ? errors.join(' ; ') : 'none'}`);
  await close();
  process.exit(failed || errors.length ? 1 : 0);
}
