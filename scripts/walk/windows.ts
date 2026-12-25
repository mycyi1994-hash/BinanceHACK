// Which windows an act of a walk has opened. Acts run side by side, and when one of them stops, what its own
// windows showed at that moment says more than the line it stopped at. Afterwards they are closed.
import { AsyncLocalStorage } from 'node:async_hooks';
import { setTimeout as pause } from 'node:timers/promises';

/**
 * The engine that a walk goes through: Chromium, or with `BROWSER=webkit` the one of Safari, which every app on an iPhone
 * shows its pages with, or with `BROWSER=firefox` that of Firefox. `FIREFOX=` where a Firefox lies that was installed
 * without Playwright.
 */
export const engine = process.env.BROWSER ?? 'chromium';
export const inWebkit = engine === 'webkit';
/** Some things are only to be had from Chromium's tools for programmers. Elsewhere they are left out. */
export const inChromium = engine === 'chromium';

/**
 * No act needs this long. A window can stand still for ever (seen on December 25, 2026: its main thread waited for
 * something inside the browser, and nothing in it ran any more), and most questions to it have no end of their own.
 */
const LONGEST_MS = 5 * 60_000;

const ofTheAct = new AsyncLocalStorage<any[]>();
/** To be told of every window that is opened. */
export const opened = (page: any): void => void ofTheAct.getStore()?.push(page);

/**
 * Runs an act. If it stops, `stopped` hears why, and what each of its windows showed. A window that nobody needs any more
 * would go on asking for prices, drawing and keeping its memory, and in the end there are a hundred of them.
 */
export const watching = (act: () => Promise<void>, stopped: (why: unknown, showed: string[]) => void): Promise<void> =>
  ofTheAct.run([], async () => {
    const windows = ofTheAct.getStore()!;
    let limit: ReturnType<typeof setTimeout> | undefined;
    const tooLong = new Promise<never>((_, no) => (limit = setTimeout(() => no(new Error(`not over after ${LONGEST_MS / 60_000} minutes`)), LONGEST_MS)));
    await Promise.race([act(), tooLong]).catch(async (e) => stopped(e, await Promise.all(windows.map(shownIn))));
    clearTimeout(limit);
    // One that stands still does not close either.
    await Promise.race([Promise.all(windows.map((page) => page.context().close().catch(() => undefined))), pause(5_000)]);
  });

const shownIn = async (page: any): Promise<string> => {
  if (page.isClosed()) return 'closed';
  const said: string = await page.locator('body').innerText({ timeout: 2000 }).catch(() => 'no answer: it stands still');
  return `${new URL(page.url()).search.slice(0, 60)} ${said.replace(/\s+/g, ' ').trim().slice(0, 400)}`.trim();
};
