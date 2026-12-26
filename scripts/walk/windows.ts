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
export const inFirefox = engine === 'firefox';
/** Some things are only to be had from Chromium's tools for programmers. Elsewhere they are left out. */
export const inChromium = engine === 'chromium';

/**
 * No act needs this long. A window can stand still for ever (seen twice on December 25, 2026: its main thread waited for
 * something inside the browser, and nothing in it ran any more), and most questions to it have no end of their own.
 */
const LONGEST_MS = 5 * 60_000;

/** A window, and Chromium's way of breaking off whatever runs in it. It has to be there before something runs for ever. */
interface Window {
  page: any;
  tools: Promise<any>;
}
const ofTheAct = new AsyncLocalStorage<Window[]>();
/** To be told of every window that is opened. */
export const opened = (page: any): void => void ofTheAct.getStore()?.push({ page, tools: inChromium ? page.context().newCDPSession(page).catch(() => undefined) : Promise.resolve() });

/** The browser itself is stuck. Nothing can be said about the page then, neither good nor bad. */
export const STUCK = 'the browser stands still: nothing runs in this window any more, and nothing in it can be broken off';

/**
 * Runs an act. If it stops, `stopped` hears why, and what each of its windows showed; `keep` may take a picture of them.
 * A window that nobody needs any more would go on asking for prices, drawing and keeping its memory, and in the end there
 * are a hundred of them.
 */
export const watching = (act: () => Promise<void>, stopped: (why: unknown, showed: string[]) => void, keep?: (page: any, no: number) => Promise<unknown>): Promise<void> =>
  ofTheAct.run([], async () => {
    const windows = ofTheAct.getStore()!;
    let limit: ReturnType<typeof setTimeout> | undefined;
    const tooLong = new Promise<never>((_, no) => (limit = setTimeout(() => no(new Error(`not over after ${LONGEST_MS / 60_000} minutes`)), LONGEST_MS)));
    await Promise.race([act(), tooLong]).catch(async (e) => {
      stopped(e, await Promise.all(windows.map(shownIn)));
      await Promise.all(windows.map(({ page }, i) => keep?.(page, i + 1).catch(() => undefined)));
    });
    clearTimeout(limit);
    // One that stands still does not close either.
    await Promise.race([Promise.all(windows.map(({ page }) => page.context().close().catch(() => undefined))), pause(5_000)]);
  });

const shownIn = async ({ page, tools }: Window): Promise<string> => {
  if (page.isClosed()) return 'closed';
  const said = (): Promise<string | undefined> => page.locator('body').innerText({ timeout: 2000 }).catch(() => undefined);
  const now = await said();
  if (now !== undefined) return `${new URL(page.url()).search.slice(0, 60)} ${now.replace(/\s+/g, ' ').trim().slice(0, 400)}`.trim();
  if (!inChromium) return 'no answer';
  // A loop in the page can be broken off, and then the page answers again.
  await Promise.race([tools.then((t) => t?.send('Runtime.terminateExecution')).catch(() => undefined), pause(3_000)]);
  return (await said()) === undefined ? STUCK : 'no answer: something in the page never came to its end';
};
