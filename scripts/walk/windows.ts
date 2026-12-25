// Which windows an act of a walk has opened. Acts run side by side, and when one of them stops, what its own
// windows showed at that moment says more than the line it stopped at.
import { AsyncLocalStorage } from 'node:async_hooks';

/**
 * The engine that a walk goes through: Chromium, or with `BROWSER=webkit` the one of Safari, which every app on an iPhone
 * shows its pages with. What is only to be had from Chromium's tools for programmers is left out there.
 */
export const inWebkit = process.env.BROWSER === 'webkit';
export const engine = inWebkit ? 'webkit' : 'chromium';

/**
 * No act needs this long. A window can stand still for ever (seen on December 25, 2026: its main thread waited for
 * something inside the browser, and nothing in it ran any more), and most questions to it have no end of their own.
 */
const LONGEST_MS = 5 * 60_000;

const ofTheAct = new AsyncLocalStorage<any[]>();
/** To be told of every window that is opened. */
export const opened = (page: any): void => void ofTheAct.getStore()?.push(page);

/** Runs an act. If it stops, `stopped` hears why, and what each of its windows showed. */
export const watching = (act: () => Promise<void>, stopped: (why: unknown, showed: string[]) => void): Promise<void> =>
  ofTheAct.run([], async () => {
    const windows = ofTheAct.getStore()!;
    let limit: ReturnType<typeof setTimeout> | undefined;
    const tooLong = new Promise<never>((_, no) => (limit = setTimeout(() => no(new Error(`not over after ${LONGEST_MS / 60_000} minutes`)), LONGEST_MS)));
    await Promise.race([act(), tooLong]).catch(async (e) => stopped(e, await Promise.all(windows.map(shownIn))));
    clearTimeout(limit);
  });

const shownIn = async (page: any): Promise<string> => {
  if (page.isClosed()) return 'closed';
  const said: string = await page.locator('body').innerText({ timeout: 2000 }).catch(() => 'no answer: it stands still');
  return `${new URL(page.url()).search.slice(0, 60)} ${said.replace(/\s+/g, ' ').trim().slice(0, 400)}`.trim();
};
