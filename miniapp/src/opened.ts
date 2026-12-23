// Who opened this page. Telegram says so in the address, and only then is Telegram's own script
// loaded: in an ordinary browser this page, which holds a key, runs nobody else's code.

/** Where that script is. The copy of this app that is served without a bot names none. */
const script = globalThis.document?.querySelector<HTMLMetaElement>('meta[name="telegram-script"]')?.content;
export const byTelegram = Boolean(script) && /[#&]tgWebAppData=/.test(location.hash);

/** Goes on after `ms` at the latest. Whether it worked shows in `cutOff` of telegram.ts. */
export async function loadTelegram(ms = 10_000): Promise<void> {
  if (!byTelegram || window.Telegram?.WebApp) return;
  await new Promise<void>((done) => {
    const tag = document.createElement('script');
    tag.src = script!;
    tag.onload = tag.onerror = () => done();
    setTimeout(done, ms);
    document.head.append(tag);
  });
}
