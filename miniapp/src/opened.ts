// Who opened this page. Telegram says so in the address, and only then is Telegram's own script
// loaded: in an ordinary browser this page, which holds a key, runs nobody else's code.

/** Where that script is. The copy of this app that is served without a bot names none. */
const script = globalThis.document?.querySelector<HTMLMetaElement>('meta[name="telegram-script"]')?.content;

/**
 * Whether Telegram is around this page. Its script knows three ways to speak to it, and these are
 * they. The address proves nothing by itself: anybody can send a link that carries their own
 * sign-in, and in a browser this page would then do everything in the name of the sender.
 */
const telegramAround = () => window.TelegramWebviewProxy !== undefined || 'notify' in (window.external ?? {}) || window.parent !== window;

export const byTelegram = Boolean(script) && /[#&]tgWebAppData=/.test(location.hash) && telegramAround();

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
