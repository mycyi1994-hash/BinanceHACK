// Who opened this page. Telegram says so in the address, in one of two ways: it has opened the page
// inside itself, or in the phone's browser and with a sign-in. Only inside Telegram is Telegram's own
// script loaded: in a browser this page, which holds a key, runs nobody else's code.

import { OURS } from '../../src/core/links';

/** Where that script is. The copy of this app that is served without a bot names none. */
const script = globalThis.document?.querySelector<HTMLMetaElement>('meta[name="telegram-script"]')?.content;

/**
 * Whether Telegram is around this page. Its script knows three ways to speak to it, and these are
 * they. The address proves nothing by itself: anybody can send a link that carries their own
 * sign-in, and in a browser this page would then do everything in the name of the sender.
 */
const telegramAround = () => window.TelegramWebviewProxy !== undefined || 'notify' in (window.external ?? {}) || window.parent !== window;

export const byTelegram = Boolean(script) && /[#&]tgWebAppData=/.test(location.hash) && telegramAround();

/**
 * Opened with a sign on the home screen of an iPhone. Since iOS 26 every page that is put there becomes an app of its own,
 * and that has a storage of its own as well: what this page keeps in Safari is not there.
 */
export const fromHomeScreen = (): boolean => (navigator as { standalone?: boolean }).standalone === true;

/**
 * Whether this browser may delete what a page has stored, and the key with it, once nobody has tapped or typed anything there for
 * a week. Safari does, and so does every browser on an iPhone, but not an app on the home screen. Opening the page or scrolling in
 * it changes nothing about that: https://webkit.org/tracking-prevention/ . The three kinds of browsers name themselves in `vendor`.
 */
export const forgetful = (): boolean => navigator.vendor.startsWith('Apple') && !fromHomeScreen();

const LOGIN_KEY = 'login-v1';

/**
 * In the phone's browser: a button of the bot was pressed, and Telegram has added who did that. It leaves the address
 * at once, so that nobody passes it on with the page, and is kept as long as this window is open. Only the bot's server
 * can check it. This link, too, may have come from somebody else. So before the bot is shown an account, it wants to
 * hear what it has just written into the chat, see `linkBot` in link.ts.
 */
function takeLogin(): string | undefined {
  if (!script || byTelegram) return undefined;
  const all = [...new URLSearchParams(location.search)];
  // It signs every field that it adds.
  const theirs = all.filter(([name]) => !OURS.has(name));
  const found = theirs.some(([name]) => name === 'hash') ? String(new URLSearchParams(theirs)) : undefined;
  try {
    if (!found) return sessionStorage.getItem(LOGIN_KEY) ?? undefined;
    const rest = String(new URLSearchParams(all.filter(([name]) => OURS.has(name))));
    history.replaceState(history.state, '', `${location.pathname}${rest && `?${rest}`}${location.hash}`);
    sessionStorage.setItem(LOGIN_KEY, found);
  } catch {
    // A browser that keeps nothing. After a reload the bot does not know this window any more.
  }
  return found;
}
export const login = takeLogin();
/** The bot does not take it, or no longer. Loaded again, the app does without the bot. */
export function forgetLogin(): void {
  try {
    sessionStorage.removeItem(LOGIN_KEY);
  } catch {
    // Then it was not kept either.
  }
}

/** Goes on after ten seconds at the latest. Whether it worked shows in `cutOff` of telegram.ts. */
export async function loadTelegram(): Promise<void> {
  if (!byTelegram || window.Telegram?.WebApp) return;
  await new Promise<void>((done) => {
    const tag = document.createElement('script');
    tag.src = script!;
    tag.onload = tag.onerror = () => done();
    setTimeout(done, 10_000);
    document.head.append(tag);
  });
}
