// Walks the phone app in a real browser, the way a person would: opening an account and proving
// the 24 words, putting money in, buying, selling, sending, closing the app in the middle, looking
// at oneself with a stranger's eyes, practising with pretend money, and approving orders that were
// made in the Telegram chat.
//   npm run walk:money                  prints one line per check; exits 1 if any fails
//   npm run walk:money -- --shots DIR   also saves pictures of the screens
//   npm run walk:money -- --only=WORD   only the acts whose name holds that word
//   BROWSER=webkit npm run walk:money   the same in the engine of iPhones, or with firefox in Firefox
//   SIGN_IN=browser npm run walk:money  whatever begins in the chat opens in the phone's browser, not inside Telegram
// What is real and what is a stand-in is written at the top of scripts/walk/stage.ts. No real
// money and no real AnomaPay transaction is involved.
// Needs Playwright with a Chromium browser on this machine: npm install --no-save playwright && npx playwright install chromium
import { readFileSync } from 'node:fs';
import { wordlist } from '@scure/bip39/wordlists/english';
import { parseTransaction } from 'viem';
import { privateKeyToAddress } from 'viem/accounts';
import { PHONE } from '../miniapp/src/texts.js';
import { depositAccountFromSeed, keyringFromSeed, newSeed, payAddressOf } from '../src/core/account.js';
import { seedToWords, wordsToSeed } from '../src/core/backup.js';
import { SNAPSHOT, tradableTokens } from '../src/core/config.js';
import { shortAddress, tailOf } from '../src/core/format.js';
import { HOME_PAGE, REPORT } from '../src/core/places.js';
import { SHARED } from '../src/core/shared-words.js';
import { hold, readOff, withCamera } from './walk/camera.js';
import { heard, heardAt, listen } from './walk/heard.js';
import { NEXT_FORWARDER } from './walk/records.js';
import { WIDEST, check, measure, pause, perform, shot, text, until } from './walk/report.js';
import { secretsOf, seeOnlyOf } from './walk/secrets.js';
import { type Look, type World, COARSE, PLAYED, chain, cutOff, goThrough, inPages, newWorld, openStage } from './walk/stage.js';
import { inChromium, inWebkit } from './walk/windows.js';

const stage = await openStage({ web: 5199, api: 8798 }, { browser: COARSE });
const { web, engine, store, sent, signedIn, loggedIn } = stage;
const said = (id: number) => sent.filter((m) => m.to === id).map((m) => m.text);
const bought = (u: { spent: ReadonlyArray<{ amount: number }> }) => u.spent.reduce((sum, s) => sum + s.amount, 0);
/** From here on `said` begins anew for this person. Others are talking with the bot at the same time. */
const turnPage = (id: number) => void sent.splice(0, sent.length, ...sent.filter((m) => m.to !== id));
/** One line of what the bot said, for the report. */
const flat = (x: string | string[]) => [x].flat().join(' | ').replace(/\s+/g, ' ');
const created = (b: any) => b.resources.filter((r: any) => r.created).length;
const consumed = (b: any) => b.resources.filter((r: any) => r.consumed).length;
const usdt = (n: number) => BigInt(n) * 10n ** 18n;

const worlds: World[] = [];
const DAY = 86_400_000;
/** What led to the 50 USDT and 1,000,000 PEPE that an account holds here at first. */
const usual = () => [
  { kind: 'in' as const, at: Date.now() - 3 * DAY, got: { symbol: 'USDT', amount: 53.8 } },
  { kind: 'trade' as const, at: Date.now() - 2 * DAY, paid: { symbol: 'USDT', amount: 3.8 }, got: { symbol: 'PEPE', amount: 1_000_000 } },
];
const newOne = (o: Parameters<typeof newWorld>[0] = {}): World => {
  const world = newWorld({ ...(o.holds ? {} : { past: usual() }), ...o });
  worlds.push(world);
  return world;
};
const ago = (hours: number) => Date.now() - hours * 3600_000;
const came = (hours: number) => ({ kind: 'in' as const, at: ago(hours), got: { symbol: 'USDT', amount: 80 } });
/** Four weeks ago somebody bought, minutes after the money came in. By now the deposit is hidden well from everything else. */
const WEEKS = 28 * 24;
const atOnce = () => [came(WEEKS), { kind: 'trade' as const, at: ago(WEEKS - 0.2), paid: { symbol: 'USDT', amount: 30.05 }, withFee: true, got: { symbol: 'PEPE', amount: 2_311_904 } }];
/** Somebody bought for a small sum that early, and has sold all of it since. Many have as much money there by now, but nobody has that coin: the way back to the address goes over two steps. */
const soldAgain = () => {
  const coins = { symbol: 'PEPE', amount: 1_237_526 };
  const trades = [{ at: ago(WEEKS - 0.2), paid: { symbol: 'USDT', amount: 5.05 }, got: coins }, { at: ago(6), paid: coins, got: { symbol: 'USDT', amount: 4.8 } }];
  return newOne({ holds: [['USDT', '74.95'], ['USDT', '4.8']], past: [came(WEEKS), ...trades.map((x) => ({ kind: 'trade' as const, withFee: true, ...x }))] });
};

// ---------- what a person does, in small steps ----------
/** Opens an address anew, also when it is the one that is open already. */
async function visit(p: any, at = web): Promise<void> {
  await p.goto('about:blank');
  await p.goto(at);
}
/** Where everything lies that a wait and its receipt both show, in windows of three sizes: the coin, the title, the page with its lines, and what the glass lies over. */
async function placesOf(p: any): Promise<number[][]> {
  const out: number[][] = [];
  // By then the coin has sprung into its place, and the other page has come out from behind.
  await pause(900);
  for (const [width, height] of [[390, 690], [320, 568], [390, 844]] as const) {
    await p.setViewportSize({ width, height });
    out.push(
      await p.evaluate(`(() => {
        const page = document.querySelector('.making .paper, .twice > .paper, #page > .paper');
        const at = (e, ...what) => what.map((x) => Math.round(e.getBoundingClientRect()[x]));
        return [
          ...at(document.querySelector('.gotten .disc'), 'left', 'top', 'width'), ...at(document.querySelector('.gotten h1'), 'top', 'height'), ...at(page, 'left', 'top', 'width'),
          ...[...page.querySelectorAll('.kv, .apart')].flatMap((e) => at(e, 'top')), ...[...page.querySelectorAll('.bar')].flatMap((e) => at(e, 'left', 'top', 'width', 'height')),
        ];
      })()`),
    );
  }
  return out;
}
/** What does not lie where it lay. Half a pixel may be rounded one way or the other. */
const moved = (was: number[][], is: number[][]): string =>
  was.map((x, i) => (x.length === is[i].length && x.every((n, k) => Math.abs(n - is[i][k]) <= 1) ? '' : `${x.join('/')} -> ${is[i].join('/')}`)).filter(Boolean).join(' | ');

/** What colour something is to the eye. The styles know colours only by name, and a wrong name would turn a warning into praise. */
const tint = (p: any, what: string, of: 'color' | 'backgroundColor' = 'color'): Promise<string> =>
  p.locator(what).first().evaluate(async (e: Element, of: 'color' | 'backgroundColor') => {
    // Not while it is still changing from one into another.
    await Promise.allSettled(e.getAnimations().map((a) => a.finished));
    const [r, g, b] = getComputedStyle(e)[of].match(/[\d.]+/g)!.map(Number);
    return Math.max(r, g, b) < 70 ? 'black' : r > 1.6 * g && r > 1.6 * b ? 'red' : g > 200 && b < 130 ? 'lime' : g > r && g > b ? 'green' : r > b && g > b ? 'amber' : `${r} ${g} ${b}`;
  }, of);
/** How clearly a surface stands out from what lies behind it. 1 is not at all. */
const standsOut = (p: any, what: string): Promise<number> =>
  p.locator(what).first().evaluate((e: Element) => {
    const layers: string[] = [];
    for (let x: Element | null = e; x; x = x.parentElement) layers.unshift(getComputedStyle(x).backgroundColor);
    const pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
    const light = (all: string[]) => {
      for (const colour of ['#fff', ...all]) {
        pen.fillStyle = colour;
        pen.fillRect(0, 0, 1, 1);
      }
      const [r = 0, g = 0, b = 0] = [...pen.getImageData(0, 0, 1, 1).data].map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const [a, b] = [light(layers), light(layers.slice(0, -1))];
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  });
/** Where the words of something stand in the window, and on how many lines. `box`: where it stands itself. */
interface Stands { left: number; right: number; top: number; bottom: number; lines: number; box: { left: number; right: number; top: number; bottom: number } }
const standsAt = (p: any, what: string, no = 0): Promise<Stands> =>
  p.locator(what).nth(no).evaluate((e: Element) => {
    const all = document.createRange();
    all.selectNodeContents(e);
    const parts = [...all.getClientRects()].filter((r) => r.width > 0.5).sort((a, b) => a.top - b.top);
    let [lines, end] = [0, -Infinity];
    // Letters of two fonts on one line are not of one height.
    for (const r of parts) if (r.top > end - 0.4 * r.height) [lines, end] = [lines + 1, r.bottom];
    const { left, right, top, bottom } = e.getBoundingClientRect();
    return { left: Math.min(...parts.map((r) => r.left)), right: Math.max(...parts.map((r) => r.right)), top: parts[0]!.top, bottom: Math.max(...parts.map((r) => r.bottom)), lines, box: { left, right, top, bottom } };
  });
/** Until everything that slides or fades in once has arrived. */
const still = (p: any): Promise<unknown> => p.waitForFunction("!document.getAnimations().some((a) => a.playState !== 'finished' && a.effect?.getTiming().iterations !== Infinity)");
/** Whether these buttons are in this window, all of each, before anybody scrolls. */
async function inSight(p: any, [width, height]: [number, number], ...buttons: string[]): Promise<boolean> {
  const before = p.viewportSize();
  await p.setViewportSize({ width, height });
  const lie = await p.evaluate((all: string[]) => {
    scrollTo(0, 0);
    return all.every((x) => ((r) => r.top >= 0 && r.bottom <= innerHeight)(document.querySelector(x)!.getBoundingClientRect()));
  }, buttons);
  await p.setViewportSize(before);
  return lie;
}
/** What a button is to the eye: 'main' is black, the next step, and 'go' is lime and moves money. */
const kindOf = (p: any, button: string): Promise<string> => p.locator(button).evaluate((e: Element) => e.className.replace('pill', '').trim() || 'main');

/** A new account, straight to the home screen. */
async function open(p: any, at = web): Promise<void> {
  await visit(p, at);
  await p.locator('#open').click();
  await notNow(p);
}
/** What comes with every new account: the digits from the chat, where the bot wants them, and then the 24 words. They are put off here. */
async function notNow(p: any): Promise<void> {
  await p.locator('#digits, #show').first().waitFor();
  await typeDigits(p);
  await p.locator('#later').click();
  await p.locator('.homebar').waitFor();
}
/** The message in which the bot has written digits into this person's chat, the last one. */
const lastDigits = (id: number) => sent.findLast((m) => m.to === id && /<code>\d{4}<\/code>/.test(m.text));
const digitsIn = (id: number) => /<code>(\d{4})<\/code>/.exec(lastDigits(id)?.text ?? '')?.[1];
/** The ones that were typed already. */
const typed = new Set<object>();
/** In the phone's browser the bot wants to hear them before it gets to see an account. Nothing where nobody asks for them. */
async function typeDigits(p: any): Promise<void> {
  if (!(await p.locator('#digits').count())) return;
  const id = Number(await p.evaluate(() => new URLSearchParams(sessionStorage.getItem('login-v1')!).get('id')));
  await until(() => lastDigits(id) !== undefined && !typed.has(lastDigits(id)!));
  typed.add(lastDigits(id)!);
  await p.locator('#digits').fill(digitsIn(id));
  await p.locator('#digits').waitFor({ state: 'detached' });
}
/** Holds back an answer, or else how the account is read, until what comes back from here is called. */
const heldBack = async (p: any, url = '**/walk?account=*'): Promise<() => void> => {
  let say = () => {};
  const free = new Promise<void>((ok) => (say = ok));
  await p.route(url, async (r: any) => (await free, r.fallback()));
  return say;
};
/** Whether somebody who closes the page right now is asked first: by the browser, and by Telegram. */
const asksFirst = (p: any): Promise<string> =>
  p.evaluate("(() => { const e = new Event('beforeunload', { cancelable: true }); dispatchEvent(e); return [e.defaultPrevented, window.__telegram?.asksBeforeClosing].join(); })()");
/** The home screen, with what is in the account, or with the glass that lies over it. */
const home = async (p: any) => {
  await p.locator('.homebar').waitFor();
  if (!(await until(async () => (await total(p)) !== '' || (await p.locator('#total .bar').count()) > 0, 30_000))) throw new Error('the home screen does not say what is in the account');
};
/** A screen reader is told what is new a second after the home screen has opened. Just before that, and once `there` stands on it, the glass slides over the amounts. What is it told from then on? */
async function toldWhenCovered(p: any, there: string): Promise<string> {
  await p.reload({ waitUntil: 'commit' });
  return flat(await p.evaluate(`new Promise((ok) => {
    const told = [];
    const cover = () => {
      const news = document.getElementById('news');
      new MutationObserver(() => news.textContent && told.push(news.textContent)).observe(news, { childList: true, subtree: true, characterData: true });
      document.querySelector('[data-do=cover]').click();
      setTimeout(() => ok(told), 800);
    };
    let opened;
    const look = () => {
      if (document.querySelector('#total')) opened ??= performance.now();
      if (!document.getElementById('body')?.textContent.includes(${JSON.stringify(there)})) return setTimeout(look, 10);
      setTimeout(cover, Math.max(0, opened + 850 - performance.now()));
    };
    look();
  })`));
}
/** The title of the screen, and whether it is whole: no word of it, and no amount with its coin, stands on two lines or runs out of its place. */
const titleOf = (p: any): Promise<{ said: string; whole: boolean }> =>
  p.evaluate(`(() => {
    const title = document.querySelector('h1'), lines = [];
    const texts = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
    while (texts.nextNode()) for (const { 0: word, index } of texts.currentNode.nodeValue.matchAll(/[^ ]+/g)) {
      const place = document.createRange();
      place.setStart(texts.currentNode, index);
      place.setEnd(texts.currentNode, index + word.length);
      lines.push(new Set([...place.getClientRects()].map((r) => Math.round(r.top))).size);
    }
    const inside = title.scrollWidth <= title.clientWidth && title.offsetWidth <= title.parentElement.clientWidth;
    return { said: title.innerText.replace(/\\s+/g, ' '), whole: inside && lines.every((n) => n === 1) };
  })()`);
/** What is shown of an AnomaPay address where the whole of it would be too much, without its gaps. */
const endsOf = (address: string) => `${address.slice(0, 8)}…${address.slice(-8)}`;
const total = async (p: any): Promise<string> => (await p.locator('#total').innerText()).trim();
/** Waits until the home screen shows this sum. It keeps reading by itself. */
const shows = (p: any, sum: string) => until(async () => (await total(p)) === sum, 20_000);
/** What the home screen says as long as something is still being written down, in both languages. */
const UNSETTLED = Object.values(PHONE).flatMap(({ home, pending }) => [...home.tied('|').split('|'), home.settling, pending.head]).map((said) => said.trim()).filter(Boolean);
/** Waits until it says so of nothing any more. */
const settled = (p: any) => until(async () => {
  const now = await text(p);
  return !UNSETTLED.some((said) => now.includes(said));
}, 20_000);
/** Turns the card on the home screen over, and waits for the answer to what a stranger could tell. */
async function throughOthers(p: any): Promise<void> {
  await p.locator('#eyes [data-at="1"]').click();
  await p.locator('.told [data-level]').first().waitFor();
}
/** Everything the home screen has to say, also what stands behind "more". */
async function notices(p: any): Promise<string> {
  const more = p.locator('[data-do=notices]');
  if (await more.count()) await more.click();
  return text(p, '#notices');
}
/** How much lies there, and how many others have put some in, stands on a sheet. */
async function countedThere(p: any): Promise<string> {
  await p.locator('[data-do=answer]').click();
  await p.locator('[data-do=counted]').click();
  const said = await text(p, '.sheet .group.below:last-of-type');
  await p.locator('#closesheet').click();
  await p.locator('.over').waitFor({ state: 'detached' });
  return said;
}
/** From the home screen to the amount: which side, which coin, which keys of the number pad. */
async function amount(p: any, side: 'buy' | 'sell', coin: string, keys: string): Promise<void> {
  await p.locator(`[data-do=${side}], #else`).first().click();
  await p.locator('#amount').waitFor();
  await choose(p, coin);
  if (keys === 'all') await p.locator('.chip[data-n="100"]').click();
  else for (const k of keys) await p.locator(`[data-key="${k}"]`).click();
}
/** The same, and on to the price. */
async function price(p: any, side: 'buy' | 'sell', coin: string, keys: string): Promise<void> {
  await amount(p, side, coin, keys);
  await p.locator('#see').click();
  await p.locator('#approve:not([disabled])').waitFor();
}
async function choose(p: any, coin: string): Promise<void> {
  if (!(await p.locator('#pick').isEnabled())) return;
  await p.locator('#pick').click();
  await p.locator(`[data-do=choose][data-with="${coin}"]`).click();
  await p.locator('.over').waitFor({ state: 'detached' });
}
/** So much time goes by at once, on both of the page's clocks. */
const later = (p: any, ms: number) =>
  p.evaluate((ms: number) => {
    const [now, run] = [Date.now, performance.now.bind(performance)];
    Date.now = () => now() + ms;
    performance.now = () => run() + ms;
  }, ms);
/** The way back: the arrow on the screen, or the one that Telegram draws above it. */
async function goBack(p: any): Promise<void> {
  if (await p.locator('#back').count()) await p.locator('#back').click();
  else await p.evaluate(() => (window as any).__telegram.pressBack());
}
/** Whether the last look shows in this window, before anybody scrolls, how easily a stranger could tell: above the button for the yes. */
async function saysInTime(p: any, yes: string, width: number, height: number): Promise<boolean> {
  const before = p.viewportSize();
  await p.setViewportSize({ width, height });
  const lies = await p.evaluate((yes: string) => {
    scrollTo(0, 0);
    const [said, button] = ['#tell b', yes].map((s) => document.querySelector(s)!.getBoundingClientRect());
    return said!.top > 0 && said!.bottom <= button!.top && button!.bottom <= innerHeight;
  }, yes);
  await p.setViewportSize(before);
  return lies;
}
/** What is seldom done with an account stands one step behind the settings. */
async function manage(p: any): Promise<void> {
  if (!(await p.locator('[data-do=manage]').count())) await p.locator('[data-do=settings]').click();
  await p.locator('[data-do=manage]').click();
  await p.locator('[data-do=second]').waitFor();
}
/** What the chat makes of these words: the order, and the address behind the button under it. */
async function ordered(id: number, words: string): Promise<{ id: string; open: string }> {
  const card = (await engine.onText(id, words)).pop()!;
  const { search, searchParams } = new URL(card.buttons!.flat().find((x) => x.webApp)!.webApp!);
  return { id: searchParams.get('order')!, open: `${web}${search}${signedIn(id)}` };
}
/** The AnomaPay address of the account that is open: of the key on this phone, and the same one in the settings. */
async function accountOf(p: any): Promise<string> {
  const { hidden } = addressesOf(keyOf(await keyIn(p)));
  await p.locator('[data-do=settings]').click();
  const said = await text(p, '[data-do=account]');
  await goBack(p);
  await home(p);
  return said.includes(shortAddress(hidden)) ? hidden : `another one in the settings: ${said}`;
}
/** Lays a finger on the phone, for its own lock. Only in Chromium one can be played. */
/** `prf`: whether its passkeys have a secret to give out. */
async function fingerOn(p: any, prf = true): Promise<{ knows: (yes: boolean | 'once') => Promise<void>; forget: () => Promise<unknown>; passkeys: () => Promise<number> }> {
  const tools = await p.context().newCDPSession(p);
  await tools.send('WebAuthn.enable');
  const { authenticatorId } = await tools.send('WebAuthn.addVirtualAuthenticator', {
    options: { protocol: 'ctap2', ctap2Version: 'ctap2_1', transport: 'internal', hasResidentKey: true, hasUserVerification: true, hasPrf: prf, isUserVerified: true, automaticPresenceSimulation: true },
  });
  // Once it was given a finger that it does not know, what plays the phone here knows no other either. So the browser is made to say so itself.
  await p.context().addInitScript(() => {
    // An empty window has no such thing.
    if (!('CredentialsContainer' in window)) return;
    for (const what of ['create', 'get'] as const) {
      const real = CredentialsContainer.prototype[what] as (o?: object) => Promise<Credential | null>;
      CredentialsContainer.prototype[what] = function (this: CredentialsContainer, o?: object) {
        const { stranger } = window as any;
        if (stranger === 'later' && what === 'get') (window as any).stranger = 'said no';
        return stranger === true || (stranger === 'later' && what === 'get') ? Promise.reject(new DOMException('The operation either timed out or was not allowed.', 'NotAllowedError')) : real.call(this, o);
      };
    }
  });
  return {
    /** Whether the phone knows whose it is, until the page is loaded anew. `once`: it makes a passkey, and the question after that is answered with no. */
    knows: (yes) => p.evaluate((no: boolean | string) => void ((window as any).stranger = no), yes === 'once' ? 'later' : !yes),
    forget: () => tools.send('WebAuthn.clearCredentials', { authenticatorId }),
    /** How many there are among the phone's passwords. */
    passkeys: async () => (await tools.send('WebAuthn.getCredentials', { authenticatorId })).credentials.length,
  };
}
/** What this browser keeps of keys: the one that lies open, whether there are locked ones and how many, and everything there is, to look for more. */
const keptIn = (p: any): Promise<{ open: string | null; locked: string | null; many: number; all: string }> =>
  p.evaluate(() => {
    const locked = localStorage.getItem('locked-v1');
    return { open: localStorage.getItem('seed-v1'), locked, many: locked ? JSON.parse(locked).length : 0, all: JSON.stringify(localStorage) };
  });
/** From the home screen, or from the settings: puts the lock on the account that is open. */
async function lockIt(p: any): Promise<void> {
  // In the settings already, the switch may still be on its way: the phone is asked first whether it can.
  if (await p.locator('[data-do=settings]').count()) await p.locator('[data-do=settings]').click();
  await p.locator('[data-do=lock]').click();
  await p.locator('.sheet #lock').click();
  await p.locator('.sheet').waitFor({ state: 'detached' });
}
/** Comes back to the page after so long with something else in front of it. */
const awayFor = (p: any, minutes: number) =>
  p.evaluate((ms: number) => {
    const turn = (hidden: boolean) => (Object.defineProperty(document, 'hidden', { value: hidden, configurable: true }), document.dispatchEvent(new Event('visibilitychange')));
    turn(true);
    const now = Date.now;
    Date.now = () => now() + ms;
    turn(false);
  }, minutes * 60_000);

/** The key on this phone, whichever of the three places it lies in. */
const keyIn = (p: any): Promise<{ browser: string | null; secure: string | null; device: string | null }> =>
  p.evaluate(() => {
    const [secure, device] = ['telegram-secure', 'telegram-device'].map((drawer) => JSON.parse(localStorage.getItem(drawer) ?? '{}')['seed-v1'] ?? null);
    return { browser: localStorage.getItem('seed-v1'), secure, device };
  });
const keyOf = ({ browser, secure, device }: Awaited<ReturnType<typeof keyIn>>) => secure ?? device ?? browser;
const seedOf = (key: string | null) => Uint8Array.from(Buffer.from(key!.slice(2), 'hex'));
const wordsOf = (key: string | null) => seedToWords(seedOf(key));
/** The two addresses of the account that a key opens: worked out here, not read off a screen. */
const addressesOf = (key: string | null) => ({ open: depositAccountFromSeed(seedOf(key)).address, hidden: payAddressOf(keyringFromSeed(seedOf(key))) });
/** Once the list of steps is drawn. The browser leaves out what lies outside of the screen, and before the first picture it does not know yet what that is. */
const listed = (p: any) => until(() => p.evaluate("Boolean(document.querySelector('#list .coin')?.checkVisibility({ contentVisibilityAuto: true }))"));
/** What a press on this puts on the clipboard. */
async function copied(p: any, what: string): Promise<string> {
  await p.evaluate("navigator.clipboard.writeText = async (x) => void (window.__copied = x); window.__copied = ''");
  await p.locator(what).click();
  return p.evaluate('window.__copied');
}

/** Shows the 24 words and answers the three questions. `press` does the pressing, so that it can be counted. */
async function proveWords(p: any, press: (what: string) => Promise<unknown> = (what) => p.locator(what).click()): Promise<string[]> {
  await p.locator('#show').waitFor();
  await press('#show');
  const words: string[] = await p.locator('.words li span').allInnerTexts();
  await press('#wrote');
  for (let i = 0; i < 3; i++) {
    await p.locator('.choices').waitFor();
    await press(`.choices [data-with="${words[(await asked(p)) - 1]}"]`);
    await pause(450);
  }
  await p.locator('.choices').waitFor({ state: 'detached' });
  return words;
}
/** Before the question stands, for whoever listens, how the last answer was. */
const asked = async (p: any) => Number((await p.locator('h1').innerText()).match(/\d+/g)!.at(-1));
/** From the home screen: the 24 words are written down and proved, so that a browser lets money in. */
async function wordsKept(p: any): Promise<void> {
  await home(p);
  await p.locator('[data-do=words]').click();
  await proveWords(p);
  await home(p);
}
/** The same in one step, for those with whom something else is looked at: what the app notes once the three words were right. */
async function wordsNoted(p: any): Promise<void> {
  const { hidden } = addressesOf(keyOf(await keyIn(p)));
  await p.evaluate((x: string) => localStorage.setItem('words-checked-v1', x), tailOf(hidden));
}

const acts: Record<string, () => Promise<void>> = {
  async 'a new account and its 24 words'() {
    const p = await stage.phone(newOne());
    await visit(p);
    await p.locator('#open').waitFor();
    // Seen, the picture stands above the claim. Heard, it would be a riddle there.
    const heardFirst: boolean = await p.evaluate("!!(document.querySelector('h1').compareDocumentPosition(document.querySelector('.hero')) & Node.DOCUMENT_POSITION_FOLLOWING)");
    const ends: number[] = await p.locator('.hero .paper:not(.naked) :is(.kv > :last-child, .cover)').evaluateAll((all: Element[]) => all.map((x) => x.getBoundingClientRect().right));
    check('welcome: the glass over the trader ends exactly below the values above it', ends.length > 2 && Math.max(...ends) - Math.min(...ends) < 0.6, ends.join(' '));
    check('welcome: shows the public record with the trader covered, and says it is unofficial', /거래한 사람/.test(await text(p)) && /만든 것이 아닙니다/.test(await text(p)) && heardFirst, `the claim is heard first: ${heardFirst}`);
    await p.locator('#lang').click();
    await p.getByText('Not who made it.').waitFor();
    check('language: one tap changes every word to English', /Open an account/.test(await text(p)) && !/[가-힣]/.test((await text(p)).replace('한국어', '')), (await text(p)).slice(0, 120));
    await p.locator('#lang').click();
    await p.locator('#open').click();
    await p.locator('#show').waitFor();
    const begins = await text(p);
    check('account opened in one tap: says where it lies, and leads to the 24 words at once', /계좌가 생겼습니다/.test(await text(p, '#toast')) && /먼저 24개 단어를 적으세요 이 계좌는 이 브라우저에만 있습니다\. /.test(begins), begins);
    check('account opened in a browser: there is no bot, so nothing is said of one', !/봇/.test(begins), begins);
    await p.locator('#later').click();
    await home(p);
    // Two taps in one breath: where the finger is, the button that uncovers the words has come up by then.
    await p.locator('[data-do=words]').dblclick();
    await p.locator('.words').waitFor();
    await pause(400);
    check('24 words: a second tap in the same breath does not uncover them', (await p.locator('#show').count()) === 1);
    const covered = await p.locator('.words').innerText();
    check('24 words: not even in the page before "show" is pressed', !/[a-z]{3,}/.test(covered), flat(covered).slice(0, 60));
    await shot(p, 'words');
    await p.locator('#show').click();
    const words: string[] = await p.locator('.words li span').allInnerTexts();
    const kept = (await keyIn(p)).browser;
    /** Whether a browser that translates pages would leave all of these alone. */
    const asTheyAre = (page: any, what: string): Promise<boolean> => page.locator(what).evaluateAll((all: HTMLElement[]) => all.length > 0 && all.every((e) => !e.translate));
    const left = [await asTheyAre(p, '.words li span')];
    check('24 words: they are the words of the key on this phone', words.length === 24 && words.join(' ') === wordsOf(kept));
    await p.locator('#wrote').click();
    await p.locator('.choices').waitFor();
    left.push(await asTheyAre(p, '.choices button'));
    const right = async () => words[(await asked(p)) - 1];
    const answers = async (): Promise<string[]> => p.locator('.choices button').allInnerTexts();
    const [n, wrong] = [await asked(p), await right().then(async (r) => (await answers()).find((x) => x !== r)!)];
    await p.locator(`.choices [data-with="${wrong}"]`).click();
    check('word check: a wrong answer is noticed', new RegExp(`${n}번 단어가 아니었습니다`).test(await text(p, '#hint')), await text(p, '#hint'));
    await pause(500);
    check('word check: after a wrong answer it starts over, so trying does not help', /3개 중 1번째/.test(await text(p)));
    // The colour of the button and the line below are for the eye. The title is what a screen reader says next.
    const titles = [await text(p, 'h1')];
    for (let i = 0; i < 3; i++) {
      await p.locator(`.choices [data-with="${await right()}"]`).click();
      await pause(450);
      titles.push(await text(p, 'h1'));
    }
    check('word check: whoever cannot see it hears how the answer was before the next question', new RegExp(`^${n}번 단어가 아니었습니다\\. .* \\d+번 단어는 무엇인가요\\?$`).test(titles[0]) && titles.slice(1, 3).every((x) => /^맞습니다\. \d+번 단어는 무엇인가요\?$/.test(x)), titles.join(' | '));
    await home(p);
    check('word check: three right answers finish it, and lead back to the account', (await text(p, '#toast')) === '맞습니다. 종이를 잘 보관하세요.', await text(p, '#toast'));
    check('home after the check: no more reminder about the words', (await p.locator('[data-do=words]').count()) === 0 && !/단어/.test(await text(p, '#body')), await text(p, '#body'));
    // What says so comes up over the arrow back. With a second line it would lie on the title of the next screen, which tells where one is.
    const over: string[] = [];
    await Promise.all((['ko', 'en'] as const).map(async (lang) => {
      const r = await stage.phone(newOne(), { lang, width: 320, height: 568 });
      await open(r);
      await home(r);
      await r.locator('[data-do=deposit]').click();
      await proveWords(r);
      await r.locator('.where .addr').waitFor();
      const [ends, begins]: [number, number] = await r.evaluate(() => [document.querySelector('#toast')!.getBoundingClientRect().bottom, document.querySelector('h1')!.getBoundingClientRect().top]);
      if (!(await r.locator('#toast.up').count()) || ends > begins) over.push(`${lang}: “${await text(r, '#toast')}” ends at ${ends}, the title begins at ${begins}`);
    }));
    check('word check: what says that it was right does not lie on the title of the next screen, on the narrowest phone either', !over.length, over.join(' ; '));

    // Another phone: the words bring the same account back.
    const q = await stage.phone(newOne());
    await visit(q);
    await q.locator('#words').waitFor();
    // The finger may still be where it was. So nothing on a screen that has just come can be pressed yet.
    const rests = await q.evaluate(`new Promise((ok) => {
      document.querySelector('#words').click();
      setTimeout(() => ok(getComputedStyle([...document.querySelectorAll('.screen')].at(-1)).pointerEvents), 60);
    })`);
    check('a screen that has just come takes no tap for a moment', rests === 'none', String(rests));
    const field = q.locator('textarea');
    // A slip of the pen is named while the words are still being typed, but not before its word is finished.
    await field.fill(`1. ${words[0]} 2. brigde`);
    const early = await text(q, '#hint');
    await field.press('Space');
    const near = () => q.locator('#near button').allInnerTexts();
    await q.locator('#near button').first().waitFor();
    left.push(await asTheyAre(q, '#near button'));
    check('24 words: a browser that translates the page leaves them as they are, where they are shown, asked for and offered', left.join() === 'true,true,true', left.join());
    check('the 24 words on another phone: a slip is named as soon as its word is finished, and the word that was meant is offered', early === '' && /2번 단어가 목록에 없습니다: “brigde”\. 혹시 이 단어인가요\?/.test(await text(q, '#hint')) && (await near())[0] === 'bridge', `${early} | ${await text(q, '#hint')} ${await near()}`);
    await q.locator('[data-do=take]').first().click();
    const mended = [await field.inputValue(), await text(q, '#hint'), ...(await near())];
    // The keyboard stays open, so the next word can be typed at once. It need not be typed to its end.
    await q.keyboard.type(words[2].slice(0, 4));
    const offers4 = await near();
    // A short word like "car" is finished with that, and what is offered then are the longer ones: "card", "cargo".
    const meant = q.locator(`[data-do=take][data-with="3 ${words[2]}"]`);
    if (await meant.count()) await meant.click();
    check('the 24 words on another phone: one press puts the word right, and four letters are enough for the next one', mended.join('|') === `1. ${words[0]} 2. bridge |` && (await field.inputValue()).trimEnd() === `1. ${words[0]} 2. bridge ${words[2]}`, `${mended.join('|')} -> ${offers4} -> ${(await field.inputValue()).split(' ').slice(2).join(' ').length} letters`);
    await shot(q, 'words-typed');
    // A slip further up: its word is put right where it stands, and what is typed next goes behind it.
    await field.fill(`${words[0]} brigde ${words[3]}`);
    await field.evaluate((e: HTMLElement) => e.addEventListener('blur', () => (e.dataset.left = 'yes'), { once: true }));
    await q.locator('[data-do=take]').first().click();
    await q.keyboard.type(`${words[2]} `);
    check('the 24 words on another phone: the keyboard stays open while a proposed word is taken', (await field.getAttribute('data-left')) === null);
    check('the 24 words on another phone: a word in the middle is put right there, and one can go on typing behind it', (await field.inputValue()).trimEnd().replace(/ +/g, ' ') === `${words[0]} bridge ${words[2]} ${words[3]}`, (await field.inputValue()).split(' ').map((x: string) => x.length).join());
    // The word in front of the cursor is the one that is being typed, also in the middle of the text.
    await field.fill(`act ${words[3]}`);
    await field.evaluate((e: HTMLTextAreaElement) => (e.setSelectionRange(3, 3), e.dispatchEvent(new Event('input'))));
    const middle = (await near()).join();
    check('the 24 words on another phone: longer words are proposed for the one in front of the cursor, wherever that is', middle === 'action,actor,actress', middle);
    await field.fill(`${words[0]} qqqqqqqq `);
    check('the 24 words on another phone: for a word that is like none of them, no other is named', /2번 단어가 목록에 없습니다: “qqqqqqqq”\./.test(await text(q, '#hint')) && !/혹시/.test(await text(q, '#hint')) && (await near()).length === 0, `${await text(q, '#hint')} ${await near()}`);
    await field.fill(words.slice(0, 23).join(' '));
    const short = await q.locator('#go').isDisabled();
    await field.fill(words.join(' '));
    check('the 24 words on another phone: the button works once all 24 are there', short && !(await q.locator('#go').isDisabled()), `${short}`);
    await field.fill([...words.slice(0, 23), 'zebraa'].join(' '));
    await q.locator('#go').click();
    const refused = await text(q, '#hint');
    check('the 24 words on another phone: a word that does not exist is named, also when it is the last one', /24번 단어가 목록에 없습니다: “zebraa”/.test(refused) && (await near()).join() === 'zebra' && (await keyIn(q)).browser === null, `${refused} ${await near()}`);
    // One order in 256 is a right one too, of another account.
    const mixed = words.map((w, i) => words.with(i, words[(i + 1) % 24]).with((i + 1) % 24, w).join(' ')).find((x) => !wordsToSeed(x))!;
    await field.fill(mixed);
    await q.locator('#go').click();
    check('the 24 words on another phone: the wrong order is refused', /순서/.test(await text(q, '#hint')) && (await keyIn(q)).browser === null, await text(q, '#hint'));
    // As somebody copies them from their paper, with the numbers.
    await field.fill(words.map((w, i) => `${i + 1}. ${w}`).join('\n'));
    await q.locator('#go').click();
    await q.locator('.stampmark').waitFor();
    check('the 24 words on another phone: the right ones bring back the same key', (await keyIn(q)).browser === kept);

    // Before the first answer this phone knows of an account that was typed in only that it is there. "Empty" would be a fright.
    const answer = await heldBack(q);
    await q.locator('#home').click();
    await q.locator('.acts').waitFor();
    check('home of an account that is new to this phone: it is not called empty before anybody has looked', (await q.locator('.empty').count()) === 0 && (await total(q)) === '', await text(q));
    answer();
    check('and then it shows what is in it', await shows(q, '$54.00'), await total(q));
    // Of one that was made here, or was empty the last time, it knows more. So nothing moves under a finger when the answer comes.
    const r = await stage.phone(newOne({ holds: [] }));
    await visit(r);
    await r.locator('#open').click();
    await r.locator('#later').waitFor();
    const places = (): Promise<string> => r.evaluate("[...document.querySelectorAll('#ways, #notices .note, #there > *')].map((x) => [x.innerText.split('\\n')[0].replace(/\\s+/g, ' '), Math.round(x.getBoundingClientRect().bottom)].join()).join(' | ')");
    for (const time of ['the first time', 'the next time']) {
      const say = await heldBack(r);
      if (time === 'the first time') await r.locator('#later').click();
      else await r.reload();
      await r.locator('.empty h2').waitFor();
      const early = [await places(), await total(r)];
      say();
      check(`home of an empty account, ${time}: the way in stands there at once, and nothing jumps when the balance comes`, early[1] === '' && (await shows(r, '$0.00')) && (await places()).startsWith(early[0]) && /24개 단어/.test(early[0]), `${early[0]} then ${await places()}`);
    }
  },

  async 'buying and selling'() {
    const world = newOne();
    const p = await stage.phone(world);
    await open(p);
    await home(p);
    const first = await text(p);
    check('home: total, coins at the live price, and what came of the last buy', /\$54\.00/.test(first) && /PEPE \$0\.000004/.test(first) && /1,000,000/.test(first) && /\+\$0\.20/.test(first), first.slice(0, 160));
    await p.locator('[data-do=offer]').first().waitFor();
    await shot(p, 'home');

    // Somebody else is looking on: one press covers what is one's own, and everything that is the same for everybody stays.
    const own = /54\.00|50\.00|\$4\.00|1,000,000|0\.20|53\.8|\b3\.8/;
    /** Presses the eye, and says at once which way the glass slides. */
    const slides = (): Promise<string> => p.evaluate("(document.querySelector('[data-do=cover]').click(), document.querySelector('#total .slide')?.className)");
    const over = await slides();
    // The glass takes a third of a second to slide over them.
    await pause(400);
    await until(async () => (await p.locator('.slide').count()) === 0, 3_000);
    const veiled = await text(p);
    // Not even below the glass is anything left of them then, nor in what a screen reader says instead.
    const beneath: string = await p.evaluate("document.getElementById('app').textContent + [...document.querySelectorAll('#app [aria-label]')].map((e) => e.ariaLabel).join(' ')");
    await p.reload();
    await home(p);
    await p.locator('[data-do=offer]').first().waitFor();
    const still = await text(p);
    await shot(p, 'covered');
    check('home: the glass slides over the amounts, and then nothing of them is left in the page below it', over === 'slide on' && !own.test(beneath), `${over} | ${beneath.slice(0, 200)}`);
    check('home: one press covers every amount of my own, and it stays that way', [veiled, still].every((x) => !own.test(x) && /PEPE \$0\.000004/.test(x) && /BANANA \$?/.test(x) && /\+5\.3%/.test(x)), still.slice(0, 260));
    const off = await slides();
    // Covered again, and on to the next screen in the same breath: nothing of them comes along, not even unseen.
    await pause(400);
    await p.evaluate("(document.querySelector('[data-do=cover]').click(), document.querySelector('[data-do=records]').click())");
    await listed(p);
    const along: string = await p.evaluate("document.getElementById('app').textContent");
    await goBack(p);
    await home(p);
    await slides();
    check('home: covered in the moment of leaving it, the amounts are not under the glass of the next screen either', !own.test(along) && !/\+1,000,000|−3\.8/.test(along), along.slice(0, 200));
    check('home: and the next one shows them again', off === 'slide off' && (await shows(p, '$54.00')) && /1,000,000/.test(await text(p)), off);
    const told = await toldWhenCovered(p, 'PEPE');
    check('home: covered in the moment in which a screen reader is told the sum, nothing is told', told === '', told);
    await slides();
    await shows(p, '$54.00');
    // What has moved most stands there with its price, and leads to buying just that.
    const offers = await p.locator('[data-do=offer]').allInnerTexts();
    await p.locator('[data-do=offer]').first().click();
    const about = await text(p, '.sheet');
    await p.locator('.sheet #right').click();
    await p.locator('#amount').waitFor();
    check('home: a coin on offer opens with its price, its last hour and its last day, and leads to buying it', offers.length === 3 && /BANANA 바나나 포 스케일 \$0\.0121 \+12\.4%/.test(flat(offers[0])) && /\$0\.0121 .*1시간 \+2\.1% · 24시간 \+12\.4%/.test(about) && /BANANA/.test(await text(p, '#pick')), `${flat(offers.join(' | '))} -> ${about} -> ${await text(p, '#pick')}`);
    await goBack(p);
    await home(p);

    // Looking for something that is not there says so, and one press brings the whole list back.
    await p.locator('[data-do="buy"]').click();
    await p.locator('#pick').click();
    const coins = p.locator('.sheet .coin');
    const offered = await coins.count();
    await p.locator('#find').fill('zzz');
    await p.locator('#shelves', { hasText: '그런 이름이 없습니다' }).waitFor();
    const nothing = [await text(p, '#shelves'), await coins.count()].join();
    await p.locator('#clear').click();
    const cleared = [await coins.count(), await p.locator('#find').inputValue(), await p.locator('#clear').isVisible()].join();
    await p.locator('#find').fill('zzz');
    await p.locator('[data-do=clear]').click();
    check('choosing a coin: a name that is not there says so and why, and one press clears the search, in the field or below it', /그런 이름이 없습니다 여기서는 AnomaPay가 거래하는/.test(nothing) && nothing.endsWith(',0') && offered > 6 && cleared === `${offered},,false` && (await coins.count()) === offered && (await p.locator('#find').inputValue()) === '', `${offered} | ${nothing} | ${cleared}`);
    // A contract is what many know a coin by, often with a link around it. One that is not on the list is no "name".
    const pepe = chain.tokens.find((x) => x.symbol === 'PEPE')!.address;
    const found: string[] = [];
    for (const [pasted, shows] of [[pepe.toUpperCase().replace('0X', '0x'), /PEPE/], [`https://dexscreener.com/bsc/${pepe}`, /PEPE/], [`0x${'7'.repeat(40)}`, /^AnomaPay 목록에 없는 코인입니다 여기서는/]] as const) {
      await p.locator('#find').fill(pasted);
      await until(async () => shows.test(await text(p, '#shelves')) && (await coins.count()) < 2, 3000);
      found.push(`${await coins.count()}: ${await text(p, '#shelves')}`);
    }
    await p.locator('#clear').click();
    check('choosing a coin: its contract finds it, too, and one that is not listed is said to be missing', found.slice(0, 2).every((x) => /^1: .*PEPE/.test(x)) && /^0: AnomaPay 목록에 없는 코인입니다 여기서는/.test(found[2]), found.join(' | '));
    // What one holds comes first. One press leaves one kind of them, and typing looks among all of them again.
    const allOfThem = await text(p, '#shelves');
    await p.locator('[data-do=kind][data-with=stock]').click();
    const stocks = [await text(p, '#shelves'), await coins.count()].join();
    await p.locator('#find').fill('페페');
    check('choosing a coin: first what one holds, one kind at a time, and typing looks among all of them', /^가진 것 24시간 PEPE/.test(allOfThem) && /^주식 토큰 /.test(stocks) && /,12$/.test(stocks) && !/PEPE|가진 것/.test(stocks) && /^\S+ 24시간 PEPE/.test(await text(p, '#shelves')) && (await p.locator('[data-do=kind][aria-pressed=true]').getAttribute('data-with')) === 'all', `${allOfThem.slice(0, 60)} | ${stocks.slice(0, 60)} … ${stocks.slice(-8)} | ${await text(p, '#shelves')}`);
    await p.locator('[data-do=kind][data-with=all]').click();
    check('choosing a coin: a kind shows all of its kind, whatever was typed before', (await coins.count()) === offered && (await p.locator('#find').inputValue()) === '', `${await coins.count()} of ${offered}`);
    check('choosing a coin: one without a price says that too', /가격 없음/.test(await text(p, '#shelves')), (await text(p, '#shelves')).slice(0, 120));
    await p.goBack();
    await p.locator('.over').waitFor({ state: 'detached' });
    check('choosing a coin: the browser\'s own way back closes the list, and nothing but the list', (await p.locator('#amount').count()) === 1);
    const slidIn = async () => (await p.goBack(), await p.locator('.homebar').waitFor(), p.locator('.screen').evaluate((e: Element) => e.classList.contains('back')));
    const slid = await slidIn();
    await p.locator('[data-do=buy]').click();
    await p.locator('#amount').waitFor();
    // An iPhone moves the screens itself while a finger wipes back from the edge, and says so.
    await p.evaluate(() => Object.defineProperty(PopStateEvent.prototype, 'hasUAVisualTransition', { configurable: true, get: () => true }));
    const wiped = await slidIn();
    await p.evaluate(() => Object.defineProperty(PopStateEvent.prototype, 'hasUAVisualTransition', { configurable: true, get: () => false }));
    check('the way back slides in, and not a second time after a finger that has wiped it in', slid && !wiped, `${slid}, ${wiped}`);
    await price(p, 'buy', 'PEPE', '3');
    const card = await text(p);
    check('buy: every number before approving, and how the price is next to the market', /^PEPE 구매 진짜 돈 내는 것 수수료 포함 3\.05 3 USDT 받는 것 시장보다 −1% 742,500 PEPE/.test(card) && / AnomaPay 수수료 0\.05 USDT · 1\.7% 걸리는 시간 1분쯤 최소로 받는 양 738,787 PEPE 이보다 적으면 거래하지 않고 다시 묻습니다\. /.test(card), card.slice(0, 330));
    check('buy: shows what others will see before the yes, and that the time is in it', /남이 보는 것 코인, 금액, 시각 거래한 사람 /.test(card) && !/0x/.test(card), card.slice(-150));
    await shot(p, 'review');
    // Changing the amount throws the price away: approve does not exist until a new price is there.
    await p.goBack();
    await p.locator('#amount').waitFor();
    check('the browser\'s own way back keeps what was typed', (await p.locator('#amount').inputValue()) === '3' && (await p.locator('#approve').count()) === 0);
    await p.locator('[data-key="del"]').click();
    await p.locator('[data-key="4"]').click();
    const quotes = world.asked.quotes;
    await p.locator('#see').click();
    await p.locator('#approve:not([disabled])').waitFor();
    check('another amount gets its own price', world.asked.quotes === quotes + 1 && world.quotedAmounts.at(-1) === usdt(4));
    // AnomaPay goes through its stages slowly: the screen must name the stage and count the seconds.
    world.stages = ['pending', 'validating', ...Array(6).fill('proofGeneration'), 'broadcast'];
    world.records.behind = true;
    const fees = world.asked.fees;
    // Looked at in every frame: how high the coin and the clock stand.
    await p.evaluate(`window.__heights = new Set(); (function look() {
      const high = (e) => (e ? e.offsetTop + high(e.offsetParent) : 0), [coin, clock] = ['.making .disc', '.making #clock'].map((x) => document.querySelector(x));
      if (clock?.textContent && innerHeight === 844) window.__heights.add([coin, clock].map(high).join('/'));
      window.__look = requestAnimationFrame(look);
    })()`);
    await p.locator('#approve').click();
    const named = await p.locator('#stage', { hasText: '누가 했는지 가리는 중' }).waitFor({ timeout: 20_000 }).then(() => true, () => false);
    const during = await text(p);
    const begin: number[] = await p.locator('#stage .one').evaluateAll((all: Element[]) => all.map((x) => Math.round(x.getBoundingClientRect().top)));
    check('while waiting: what is being done, and that this takes the longest, each on a line of its own', begin.length === 2 && begin[0]! < begin[1]!, begin.join(', '));
    const mine = shortAddress(addressesOf((await keyIn(p)).browser).open);
    check('while waiting: the glass closes over the very address that an ordinary bot would have left there', (await text(p, '.making .yours')) === mine, `${await text(p, '.making .yours')}, not ${mine}`);
    check('while waiting: says what is on its way, names the stage, counts the seconds, shows AnomaPay\'s own estimate', named && /990,000 PEPE 사는 중 \d+초 지남 · 보통 1분쯤 남이 보는 것 .*낸 것 4 USDT 받은 것 990,000 PEPE/.test(during) && world.asked.durations === 1, during.slice(0, 120));
    await shot(p, 'progress');
    const waited = await placesOf(p);
    await p.locator('.gotten ~ .twice').waitFor();
    const jumps = moved(waited, await placesOf(p));
    check('receipt: what was on the waiting screen already is where it was, in a window of any height', !jumps, jumps);
    check('receipt: it grows out of the screen that has waited for it, and does not slide in', (await p.locator('.screen').last().getAttribute('class'))!.trim() === 'screen grown', (await p.locator('.screen').last().getAttribute('class'))!);
    const heights: string[] = await p.evaluate('cancelAnimationFrame(window.__look), [...window.__heights]');
    check('while waiting: whatever the steps below say, long or short, the coin and the clock never move', heights.length === 1, heights.join(' '));
    const done = await text(p);
    check('receipt: what came in, what it cost, and the public page without the person', /^990,000 PEPE 샀습니다 4 USDT · 수수료 0\.05 USDT · \d+초 남이 보는 것/.test(done) && /처리한 곳 AnomaPay/.test(done) && !/0x[0-9a-f]{4}/i.test(await text(p, '.twice .paper:not(.naked)')), done.slice(0, 160));
    const [one] = world.submitted;
    check('one request sent, built from real records, with one fee question instead of two', world.submitted.length === 1 && consumed(one.body) >= 1 && created(one.body) >= 3 && world.asked.fees - fees === 1, `consumed ${consumed(one.body)}, created ${created(one.body)}`);
    await shot(p, 'receipt');
    const under = await text(p, '.twice');
    const strip: { off: number[]; high: number } = await p.evaluate(() => {
      const [front, back] = [...document.querySelector('.twice')!.children].map((x) => x.getBoundingClientRect());
      const button = document.querySelector('.twice .naked .apart')!;
      const said = [button.querySelector('span > span')!, button.lastElementChild!].map((x) => x.getBoundingClientRect());
      return { off: said.map((x) => Math.abs((x.top + x.bottom - front!.bottom - back!.bottom) / 2)), high: button.getBoundingClientRect().height };
    });
    check('receipt: what looks out of the other page is high enough for a finger, and its words stand in the middle of it', Math.max(...strip.off) < 0.6 && strip.high >= 44, `${strip.off.map((x) => x.toFixed(2)).join(' ')} off, ${strip.high} high`);
    const parts = "[...document.querySelectorAll('.twice .same')].map((x) => x.getAttribute('aria-hidden')).concat([...document.querySelectorAll('.twice .apart')].map((x) => x.disabled)).join()";
    const atFirst = await p.evaluate(parts);
    await p.locator('.twice .naked .apart').click();
    const turning = await p.evaluate("document.querySelector('.twice .naked').getAnimations().map((a) => a.animationName).join()");
    // The label of the line changes while the page is being drawn out.
    const drawn = await until(async () => /거래한 사람 0x[0-9a-fA-F]{4}/.test(await text(p, '#page')), 3_000);
    const means = await text(p, '.found[data-level=easy]');
    // Whoever listens gets the page that lies on top, and not the one behind it as well. Only what looks out can be
    // pressed, and whoever goes by keyboard is there now.
    const unheard = `${atFirst} | ${await p.evaluate(parts)} | ${await p.evaluate("document.activeElement === document.querySelector('.twice .apart:not(:disabled)')")}`;
    const theirs = await text(p, '.twice .naked .same');
    // Pressed twice in a hurry, it is one press: the black page comes back, and stays.
    await pause(600);
    await p.locator('.twice .paper:not(.naked) .apart').dblclick();
    await pause(200);
    check('receipt: the other page is drawn out from behind at a press, and a second press in the same breath does not turn it again', turning.split(',').includes('drawout') && (await p.locator('.twice').getAttribute('data-at')) === '0', `${turning} ${await p.locator('.twice').getAttribute('data-at')}`);
    check('receipt: the same trade by an ordinary bot shows the address, and the line below says what that means', drawn && unheard === 'false,true,true,false | true,false,false,true | true' && /네\. 주소 하나로 다 보입니다/.test(means), `${unheard} | ${means} | ${under}`);
    check('receipt: on the page of an ordinary bot the address itself has sent it, and no AnomaPay', theirs.endsWith(`보낸 곳 ${mine}`) && !/AnomaPay/.test(theirs) && (await tint(p, '.twice .naked', 'backgroundColor')) === 'red', theirs);
    await p.locator('#done').click();
    await home(p);
    const at = await text(p);
    check('home right after the trade: never the old sum without a word', /방금 한 일은 잠시 뒤에 나옵니다/.test(at), at.slice(0, 140));
    const aside = await until(async () => /USDT 현금 \$50\.00 40 쓸 수 있음/.test(await text(p)), 20_000);
    const settling = await text(p);
    check('home after the trade: nothing looks as if it were gone, the piece that was spent is set aside, and the screen says why', aside && /^\$54\.00$/.test(await total(p)) && /방금 한 일은 잠시 뒤에 나옵니다/.test(settling), settling.slice(0, 220));
    world.records.behind = false;
    check('home catches up by itself once the trade is written down', (await shows(p, '$53.91')) && (await settled(p)), await total(p));
    // The words and the arrows at the right of the titles: what is seen of them, not the boxes around it.
    const heads: number[] = await p.locator('.head > :last-child:not(h2)').evaluateAll((all: Element[]) => all.map((x) => {
      const arrow = x.querySelector<SVGPathElement>('svg path');
      const words = document.createRange();
      words.selectNodeContents(x);
      if (!arrow) return Math.round(words.getBoundingClientRect().right);
      // Firefox counts the thickness of a line into the box around it, and the others do not. So its middle is taken, and half the line added.
      const [{ x: left, width }, on] = [arrow.getBBox(), arrow.getScreenCTM()!];
      return Math.round(on.a * (left + width) + on.e + 1);
    }));
    check('home: what stands at the right of the titles ends in one line', heads.length > 1 && Math.max(...heads) - Math.min(...heads) <= 1, heads.join(' '));

    // A price that has nearly run out: approve fetches a new one by itself. Same price: goes through.
    world.expiryIn = 5;
    await price(p, 'buy', 'PEPE', '2');
    world.expiryIn = 60;
    const asks = world.asked.quotes;
    world.records.behind = true;
    await p.locator('#approve').click();
    await p.locator('.gotten ~ .twice').waitFor();
    check('a price about to run out is fetched again before signing', world.asked.quotes > asks && world.submitted.length === 2);
    await p.locator('#done').click();
    await home(p);
    // The balance changes at the very moment when the list of coins lies open.
    await p.locator('[data-do=buy], #else').first().click();
    await p.locator('#pick').click();
    const had = await text(p, '#have');
    world.records.behind = false;
    // Which records are used up is the last thing that a reading asks for.
    for (let i = 0; i < 2; i++) await p.waitForResponse(/\/nullifying-transactions$/);
    await p.waitForTimeout(500);
    const [lies, kept] = [await p.locator('.sheet #shelves').isVisible(), await text(p, '#have')];
    await p.locator('#closesheet').click();
    const follows = await until(async () => (await text(p, '#have')) !== had, 5000);
    check('a list that lies open does not close by itself when the balance changes; the screen under it follows afterwards, and the keyboard stays where it was', lies && kept === had && follows && (await p.evaluate('document.activeElement.id')) === 'pick', `${had} -> ${await text(p, '#have')}, ${await p.evaluate('document.activeElement.id || document.activeElement.tagName')}`);
    await goBack(p);
    await home(p);
    // Worse on the second look: stop and show it. This much worse needs a second yes.
    world.expiryIn = 5;
    await price(p, 'buy', 'PEPE', '2');
    Object.assign(world, { rate: 0.9, expiryIn: 60 });
    await p.locator('#approve').click();
    await p.getByText('가격이 움직였습니다').waitFor();
    const worse = await text(p);
    check('a price that got worse is shown again instead of signed', world.submitted.length === 2 && /받는 것 시장보다 −11% 445,500 PEPE/.test(worse), worse.slice(0, 160));
    const asked = `${await text(p, '#approve')} / ${await text(p, '#no')}`;
    check('far below the market price: said, and now the large button is the way out', /시장 가격보다 11% 적게/.test(worse) && asked === '그만두기 / 그래도 계속하기', asked);
    await p.locator('#no').click();
    await p.locator('#approve.go:not([disabled])').waitFor();
    check('far below the market price: the second yes only opens the way', /승인하고 구매/.test(await text(p, '#approve')) && world.submitted.length === 2);
    world.rate = 1;
    await p.locator('#back').click();
    await p.locator('#back').click();
    await home(p);

    // Everything: nothing may be left over, so the fee is taken from the amount itself.
    await price(p, 'sell', 'PEPE', 'all');
    const all = await text(p);
    check('sell all: the fee is counted in, nothing is left behind', / AnomaPay 수수료 12,500 PEPE 걸리는 시간 /.test(all) && /수수료 포함 2,485,000 /.test(all) && world.quotedAmounts.at(-1) === 2_472_500n * 10n ** 18n, all.slice(0, 170));
    // Bought for 3.80, 4.05 and 2.05 USDT, all fees included.
    const result = /손익 −\$0\.11 · −1\.1%/;
    check('sell all: what comes of it stands there before the yes', result.test(all), all.slice(170, 330));
    world.stages = Array(8).fill('proofGeneration');
    await p.locator('#approve').click();
    await p.locator('.making #clock:not(:empty)').waitFor();
    const making = await placesOf(p);
    await p.locator('.gotten ~ .twice').waitFor();
    const leaps = moved(making, await placesOf(p));
    check('sell all: with what comes of it, too, nothing moves when the wait becomes the receipt', !leaps, leaps);
    const got = await text(p, '.gotten');
    const longer: number = await p.evaluate('document.scrollingElement.scrollHeight - innerHeight');
    await shot(p, 'receipt-sale');
    check('sell all: the receipt, with what came of it, stands on one screen of a phone', longer <= 0, `${longer} px longer`);
    check('sell all: the receipt says what came in, what for in small, and what came of it', /^[\d.]+ USDT 받았습니다 2,472,500 PEPE · 수수료 12,500 PEPE · /.test(got) && result.test(got), got);
    await p.locator('#done').click();
    check('sell all: no crumb of the coin stays in the account', (await until(async () => !/PEPE \$0/.test(await text(p)), 20_000)) && /PEPE 판매/.test(await text(p)), (await text(p)).slice(0, 160));
    await p.locator('[data-do=record]').first().click();
    const sold = await text(p, '.sheet');
    const publicly = await text(p, '.sheet .paper:not(.naked) .same');
    check('sell all: later on, its record says the same, and the public page in it has the amount without the fee', /^PEPE 판매 /.test(sold) && result.test(sold) && /AnomaPay 수수료 12,500 PEPE/.test(sold) && /낸 것 2,472,500 PEPE 받은 것 [\d.]+ USDT 처리한 곳 AnomaPay$/.test(publicly), sold);
    await p.locator('#closesheet').click();
    await p.locator('.over').waitFor({ state: 'detached' });
    await p.locator('[data-do=records]').click();
    await listed(p);
    const table = (await copied(p, '#copyall')).split('\n').map((line) => line.split('\t'));
    check('records: copied as a whole they are a table to calculate with, one line for each step and the oldest first', table.length === (await p.locator('#list [data-do=record]').count()) + 1 && table.every((x) => x.length === table[0].length) && table[1][1] === '입금' && /^PEPE 판매 \(수수료 포함\) 2485000 PEPE [\d.]+ USDT -0\.1\d* 12500 PEPE \d+ https:\/\/bscscan\.com\/tx\/0x\w{64}$/.test(table.at(-1)!.slice(1).join(' ')), table.at(-1)!.join(' | '));
    await goBack(p);
    await home(p);
    await p.locator('[data-do=settings]').click();
    await p.locator('[data-do=log]').click();
    const written = await copied(p, '#copylog');
    const { browser: secret } = await keyIn(p);
    const tellTale = [secret!.slice(2), wordsOf(secret).split(' ').slice(0, 3).join(' ')];
    check('settings: the error log is copied as it is shown, with what was asked and answered, and without the key or its words', (await p.locator('.sheet .log').innerText()).split('\n').every((line: string) => flat(written).includes(flat(line))) && /(GET|POST) \w+\.v2\.prod\.heliax\.app\/\S+ -> 200/.test(written) && !tellTale.some((x) => written.includes(x)), written.slice(-200));
    await p.locator('#closesheet').click();
    await p.locator('.over').waitFor({ state: 'detached' });
    await goBack(p);
    await home(p);

    // The number pad and its limits.
    await p.locator('[data-do=buy], #else').first().click();
    await p.locator('#amount').waitFor();
    for (const k of '999') await p.locator(`[data-key="${k}"]`).click();
    check('more than there is: the button says so at once and stays off, and what there is turns red', (await text(p, '#see')) === '가진 것보다 많습니다' && (await text(p, '#hint')) === '가진 것보다 많습니다' && (await p.locator('#see').isDisabled()) && (await p.locator('.pair').getAttribute('data-wrong')) === 'much' && (await p.locator('#amount').getAttribute('aria-invalid')) === 'true', await text(p, '#see'));

    // Somebody who holds a stock.
    const holder = await stage.phone(newOne({ holds: [['USDT', '5'], ['TSLAB', '0.0238'], ['PEPE', '1250000']], past: [{ kind: 'in', at: Date.now() - 3 * DAY, got: { symbol: 'USDT', amount: 20 } }, { kind: 'trade', at: Date.now() - DAY, paid: { symbol: 'USDT', amount: 10 }, got: { symbol: 'TSLAB', amount: 0.0238 } }, { kind: 'trade', at: Date.now() - DAY / 2, paid: { symbol: 'USDT', amount: 5 }, got: { symbol: 'PEPE', amount: 1_250_000 } }] }));
    await open(holder);
    await holder.locator('[data-do=coin]', { hasText: '테슬라' }).click();
    const stock = await text(holder, '.sheet');
    check('a stock in the account: says that it is a token and not the share, and what Anoma says of the share behind it', /테슬라 TSLAB · 주식 토큰 \$421\.10 1시간 \+0\.3% · 24시간 −1\.2%/.test(stock) && /주식 그 자체가 아니라 토큰입니다\. Anoma의 설명으로는 토큰마다 진짜 주식 한 주를 수탁 기관이 보관합니다/.test(stock), stock);
    check('a coin: its chart is one press away, and it says who learns of that', /차트 DexScreener 사이트가 열립니다\. 그 사이트는 내 IP 주소와 내가 본 코인을 알게 됩니다/.test(stock) && (await holder.locator('.sheet [data-do=chart]').count()) === 1, stock);
    // What goes away has another name when it is sold than when it is paid with.
    await holder.locator('.sheet #left').click();
    await holder.locator('#amount').waitFor();
    const selling = await text(holder, '.pair');
    await holder.locator('[data-side=buy]').click();
    await holder.locator('.chip[data-n="25"]').waitFor();
    const buying = await text(holder, '.pair');
    // The other way round it is still about the same coin, not about the one of the last trade.
    check('a coin is sold, and money is paid; the switch turns the same trade around', /^파는 것 가진 양 0\.0238 테슬라 받는 것/.test(selling) && /^내는 것 가진 양 5 USDT 받는 것 .*테슬라$/.test(buying), `${selling} -> ${buying}`);
  },

  async 'things that go wrong'() {
    // AnomaPay says that it failed.
    const world = newOne({ outcome: 'failed' });
    const p = await stage.phone(world);
    await open(p);
    await home(p);
    await price(p, 'buy', 'PEPE', '3');
    await p.locator('#approve').click();
    await p.getByText('안 됐습니다').waitFor();
    check('failed: what did not work and that the money is still there come first, then the reason in plain words', /PEPE 구매가 안 됐습니다 돈은 그대로 있습니다\. 처리하는 사이에 가격이 달라져서 거래하지 않았습니다\./.test(await text(p)) && (await text(p, '#again')) === '새 가격 보기' && !/slippage/.test(await text(p)), await text(p));
    await shot(p, 'failed');
    const lead = await text(p, '.lead');
    check('failed: where the price was the reason, there is no log to look into', (await p.locator('[data-do=log]').count()) === 0);
    world.why = 'the proof could not be made';
    await p.locator('#home').click();
    await home(p);
    await price(p, 'buy', 'PEPE', '3');
    await p.locator('#approve').click();
    await p.locator('[data-do=log]').click();
    const kept = await text(p, '.sheet .log');
    await p.locator('#closesheet').click();
    check('failed: what has become of the money has a line of its own, and the error log is one small press away', lead === '돈은 그대로 있습니다.' && /slippage[^]*could not be made/.test(kept), `${lead} | ${kept.slice(-120)}`);
    world.outcome = 'completed';
    await p.locator('#again').click();
    await p.locator('#approve:not([disabled])').click();
    await p.locator('.gotten ~ .twice').waitFor();
    check('failed: the same money can be used again at once, at a new price', world.submitted.length === 3 && /742,500 PEPE 샀습니다/.test(await text(p)), `${world.submitted.length} handed over | ${(await text(p)).slice(0, 80)}`);
    await p.locator('#done').click();
    await home(p);
    // AnomaPay turns the next request away at the door.
    world.crowded = true;
    await price(p, 'buy', 'PEPE', '3');
    await p.locator('#approve').click();
    await p.getByText('안 됐습니다').waitFor();
    check('turned away at the door: what has become of the money comes first', /PEPE 구매가 안 됐습니다 돈은 그대로 있습니다\. AnomaPay 서버가 지금 너무 바쁩니다/.test(await text(p)) && world.submitted.length === 3, (await text(p)).slice(0, 160));
    await p.locator('#home').click();
    await home(p);
    check('failed: once that has been read, the first screen does not say it again', !/안 됐습니다/.test(await text(p)), (await text(p)).slice(0, 160));

    // AnomaPay accepts and then never says how it ended.
    const lost = newOne({ outcome: 'pending' });
    const q = await stage.phone(lost, { patience: { total: 2500, pause: 300 } });
    await open(q);
    await home(q);
    await price(q, 'buy', 'PEPE', '25');
    await q.locator('#approve').click();
    await q.getByText('결과를 기다리는 중').waitFor();
    check('no answer: its own screen, and nothing to press again', /다시 하지 마세요/.test(await text(q)) && lost.submitted.length === 1 && (await q.locator('#approve').count()) === 0, (await text(q)).slice(0, 130));
    await shot(q, 'pending');
    await q.locator('#home').click();
    await home(q);
    const known = await until(async () => /묶인 돈 \$30\.00, 처리가 끝나면 풀립니다/.test(await text(q, '#line')));
    const left = await text(q);
    check('no answer: the money in that request is set aside, and nobody has to think that it is gone', known && (await total(q)) === '$54.00' && /USDT 현금 \$50\.00 20 쓸 수 있음/.test(left) && /결과를 기다리는 중/.test(left), left.slice(0, 220));
    await price(q, 'buy', 'PEPE', '5');
    check('no answer: the next deal says that the last one may still go through', /결과를 아직 모릅니다/.test(await text(q, '#warn')), await text(q, '#warn'));
    await q.locator('#back').click();
    await q.locator('#back').click();
    await home(q);
    // It did go through after all. AnomaPay stays silent; the account itself shows it.
    const rolls = q.evaluate(() => new Promise<string>((ok) => {
      const look = () => { const r = document.querySelector('#total .roll'); if (r) ok(`${r.className} ${r.firstElementChild!.getAttribute('data-was')} ${document.getElementById('total')!.textContent}`); else requestAnimationFrame(look); };
      setTimeout(() => ok('never'), 25_000);
      look();
    }));
    goThrough(lost);
    lost.submitted[0].end = undefined;
    check('no answer: the account itself shows that it went through', await until(async () => /끝났습니다: PEPE 구매/.test(await q.locator('#toast').innerText()), 20_000));
    check('no answer: then the numbers are right again and nothing is open any more', (await shows(q, '$53.70')) && (await settled(q)), (await text(q)).slice(0, 140));
    const rolled = await rolls;
    check('a sum that becomes less rolls down, from the first figure that is another, and reads as the new one from its first moment', rolled === 'roll less 4.00 $53.70', rolled);

    // Something in front of the bot says yes to every question. The app opens all the same.
    const there = web + signedIn(8383);
    const h = await stage.phone(newOne());
    await open(h, there);
    await h.route(/\/api\//, (route: any) => route.fulfill({ json: {} }));
    await visit(h, there);
    await home(h);
    check('odd bot: the account opens and works without it, and the screen says so', (await shows(h, '$54.00')) && /봇이 지금 대답하지 않습니다/.test(await text(h)), (await text(h)).slice(0, 140));

    // A country AnomaPay does not serve: heard before any money is sent, and practice still works.
    const blocked = newOne({ blocked: true });
    const r = await stage.phone(blocked);
    await visit(r);
    await r.locator('#open').click();
    await r.locator('.sheet').waitFor();
    check('refused region: said before an account is opened, with practice as the way on', /가짜 돈으로 해 보기/.test(await text(r, '.sheet')) && (await keyIn(r)).browser === null, await text(r, '.sheet'));
    await r.locator('.sheet #anyway').click();
    await proveWords(r);
    await r.locator('#anyway').waitFor();
    check('refused region: whoever opens an account anyway is told not to send money now', /지금은 돈을 보내지 마세요/.test(await text(r)) && (await r.locator('.qr').count()) === 0, (await text(r)).slice(0, 120));
    // Whoever has not written them down yet hears that first, and the words come before the address all the same.
    await r.evaluate(() => localStorage.removeItem('words-checked-v1'));
    await visit(r, `${web}?screen=deposit`);
    await r.locator('#anyway').waitFor();
    const first = await text(r);
    await r.locator('#anyway').click();
    await r.locator('#show').waitFor();
    check('refused region: that comes before the 24 words, and those before the address', /지금은 돈을 보내지 마세요/.test(first) && !/24개 단어/.test(first) && /^먼저 24개 단어를 적으세요/.test(await text(r)), `${first.slice(0, 60)} | ${(await text(r)).slice(0, 60)}`);
    await goBack(r);
    await visit(r, `${web}?screen=deposit`);
    await r.locator('#try').waitFor();
    await r.locator('#try').click();
    await r.locator('.ribbon').waitFor();
    check('refused region: practice opens', /^연습 중 끝내기 .*첫 거래를 해 보세요/.test(await text(r)), (await text(r)).slice(0, 60));
  },

  async 'the line goes, and comes back'() {
    const world = newOne();
    const p = await stage.phone(world);
    // A phone that can make itself felt through its browser, as one with Android can.
    await p.addInitScript(() => { const felt: unknown[] = []; Object.assign(window, { felt }); Object.defineProperty(navigator, 'vibrate', { configurable: true, value: (x: unknown) => (felt.push(x), true) }); });
    await open(p);
    await home(p);
    /** What stands at the top because there is no line, how it lies there, and who it was said to. */
    const word = async () => ((await p.locator('.cut:not(.leaving)').count()) ? text(p, '.cut') : '');
    // While a screen is measured from outside, the browser forgets that it has no line.
    const look = async (name: string) => (await shot(p, name), cutOff(p, world));
    const cut = async () => until(async () => (await word()) === '인터넷이 끊겼습니다', 6_000);
    const back = async () => until(async () => (await p.locator('.cut').count()) === 0, 6_000);
    const asked = () => world.requests.filter((r) => /galileo/.test(r)).length;
    // The browser says that there is no line, and it is wrong: the app's own address answers.
    await p.evaluate(() => { Object.defineProperty(navigator, 'onLine', { configurable: true, get: () => false }); dispatchEvent(new Event('offline')); });
    await pause(1_200);
    check('no line, says the browser, but there are answers: then nobody is frightened', (await word()) === '', await word());
    await p.evaluate(() => { delete (navigator as any).onLine; });

    await cutOff(p, world);
    const told = await cut();
    const aloud = await text(p, '#aloud');
    check('no line: the first screen says so at once, also to those who listen, and keeps what it knew', told && aloud === '인터넷이 끊겼습니다' && (await total(p)) === '$54.00' && !/잔고를 읽지 못했습니다|AnomaPay 서버|봇이 지금/.test(await text(p)), `${aloud} | ${(await text(p)).slice(0, 160)}`);
    await look('no-line');
    await p.evaluate(() => scrollTo(0, 400));
    await pause(400);
    const lies = await p.locator('.cut > span').evaluate((e: Element) => `${Math.round(e.getBoundingClientRect().top)} of ${scrollY > 100}`);
    check('no line: that stays in sight while one scrolls', lies === '8 of true', lies);
    await p.evaluate(() => scrollTo(0, 0));

    await amount(p, 'buy', 'PEPE', '10');
    check('no line: it stands above every other screen, too', await cut());
    await p.locator('#see').click();
    await p.locator('#warn .bad').waitFor();
    check('no line: no price, and why; what was to be paid is still there', /연결이 안 됩니다\. 인터넷을 확인하고 다시 해 주세요\./.test(await text(p, '#warn')) && /내는 것 10 USDT 받는 것 — PEPE/.test(await text(p, '#deal')) && (await text(p, '#approve')) === '다시 하기' && (await cut()), `${await text(p, '#deal')} | ${await text(p, '#warn')}`);
    const felt: number[][] = await p.evaluate(() => (window as any).felt);
    check('no line: the hand feels it that there is no price, and has felt none of the presses before', felt.length === 1 && felt[0].length === 5, JSON.stringify(felt));
    await look('no-line-no-price');
    await cut();
    await cutOff(p, world, false);
    check('there is a line again: the word on it goes, and the price comes without a press', (await back()) && (await until(async () => /받는 것 시장보다 −1% 2,475,000 PEPE/.test(await text(p, '#deal')))) && (await until(async () => (await p.locator('#approve.go:not([disabled])').count()) === 1)) && (await p.locator('#warn .bad').count()) === 0, `${await text(p, '#deal')} | ${await text(p, '#warn')}`);
    check('but nothing is approved by itself', world.submitted.length === 0);

    // The line goes just when somebody says yes.
    await cutOff(p, world);
    await cut();
    await pause(700);
    const before = world.submitted.length;
    await p.locator('#approve').click();
    await p.getByText('안 됐습니다').or(p.locator('#warn .bad')).first().waitFor();
    check('no line at the moment of the yes: nothing went out, and it says so', world.submitted.length === before && /돈은 그대로 있습니다|돈에는 아무 일도 없습니다/.test(await text(p)), (await text(p)).slice(0, 220));
    await cutOff(p, world, false);
    await back();

    // What was on its way when the line went is asked for again as soon as there is one.
    const say = await heldBack(p);
    await visit(p, `${web}?screen=records`);
    await p.locator('#wait').waitFor();
    await cutOff(p, world);
    say();
    const unread = await until(async () => /거래 내역을 읽지 못했습니다 돈에는 아무 일도 없습니다\. 연결이 안 됩니다/.test(await text(p)));
    check('no line: the history says that it is the history that could not be read, and that the money is safe', unread && (await cut()), (await text(p)).slice(0, 200));
    await look('no-line-history');
    await cut();
    await cutOff(p, world, false);
    check('there is a line again: the history comes without a press', (await back()) && (await until(async () => (await p.locator('[data-do=record]').count()) > 0)), (await text(p)).slice(0, 200));
    await p.locator('#back').click();
    await home(p);
    // What was read a moment ago is not read again.
    await pause(3_200);
    await cutOff(p, world);
    await cut();
    const still = asked();
    await cutOff(p, world, false);
    check('there is a line again: the first screen asks at once, and not at its next turn', (await back()) && (await until(async () => asked() > still, 3_000)), `${asked()} after ${still}`);
  },

  async 'a high fee and a bad price'() {
    const world = newOne();
    const p = await stage.phone(world);
    await open(p);
    await home(p);
    await price(p, 'buy', 'PEPE', '0.5');
    const warned = await text(p, '#warn');
    check('a small trade: it says that the fee eats a tenth of it, and from what amount on it does not', /수수료가 거래 금액의 10%입니다\. 2 USDT 넘게 거래하면 3% 아래로 내려갑니다\./.test(warned), warned);
    await p.locator('#back').click();
    await p.locator('#back').click();
    await home(p);
    // When a coin is sold the fee is in that coin. What is told is money all the same.
    await price(p, 'sell', 'PEPE', '100000');
    const small = await text(p, '#warn');
    check('a small sale: told in money, not in the coin', /수수료가 거래 금액의 13%입니다\. 2 USDT 넘게 거래하면/.test(small), small);
    await p.locator('#back').click();
    await p.locator('#back').click();
    await home(p);

    // The other side offers a fifth less than the coin costs elsewhere.
    world.rate = 0.8;
    await price(p, 'buy', 'PEPE', '5');
    const dear = await text(p, '#warn');
    const ways = `${await text(p, '#approve')} / ${await text(p, '#no')}`;
    const wayOut = `${await kindOf(p, '#approve')} ${await tint(p, '#approve', 'backgroundColor')}`;
    check('a bad price: said in red, and the large button leads out of it', /시장 가격보다 21% 적게 받습니다/.test(dear) && (await p.locator('#warn .bad').count()) === 1 && (await text(p, '.pair .down')) === '시장보다 −21%' && ways === '그만두기 / 그래도 계속하기', `${dear} [${ways}]`);
    await p.locator('#approve').click();
    await p.locator('#amount').waitFor();
    check('a bad price: that button does not wear the lime of the yes, and pressed it leads back to the amount', wayOut === 'main black' && world.submitted.length === 0, wayOut);
    await p.locator('#see').click();
    await p.locator('#no', { hasText: '그래도 계속하기' }).waitFor();
    await p.locator('#no').click();
    await p.locator('#approve.go:not([disabled])').waitFor();
    check('a bad price: nothing has gone out before the second yes', world.submitted.length === 0);
    await p.locator('#approve').click();
    await p.locator('.gotten ~ .twice').waitFor();
    check('a bad price: whoever wants it all the same gets it', world.submitted.length === 1 && /990,000 PEPE 샀습니다/.test(await text(p)), (await text(p)).slice(0, 100));
    await p.locator('#done').click();
    await home(p);
    await settled(p);

    // Should AnomaPay take nothing one day, it is said so, and nobody reads of a fee of nothing.
    const free = newOne({ fee: 0 });
    const g = await stage.phone(free);
    await open(g);
    await home(g);
    await price(g, 'buy', 'PEPE', '5');
    const none = await text(g);
    await g.locator('#approve').click();
    await g.locator('.gotten ~ .twice').waitFor();
    const nothing = await text(g, '.gotten');
    check('no fee: it says so before the yes and after it, and names no fee of 0', / AnomaPay 수수료 없음 걸리는 시간 1분쯤 /.test(none) && !/수수료 포함|0 USDT/.test(none) && /5 USDT · AnomaPay 수수료 없음 · /.test(nothing) && free.submitted.length === 1, `${none.slice(0, 200)} | ${nothing}`);

    // Of coins that are worth a few cents the fee leaves no more than half. Nobody would call that nearly all.
    const few = await stage.phone(newOne({ holds: [['PEPE', '50000'], ['USDT', '20']] }));
    await open(few);
    await home(few);
    await few.locator('[data-do=send]').click();
    await few.locator('#to').fill(`0x${'1'.repeat(40)}`);
    await few.locator('#next').click();
    await choose(few, 'PEPE');
    const shares = (await few.locator('#chips .chip').allInnerTexts()).join();
    await few.locator('.chip', { hasText: '≈50%' }).click();
    await shot(few, 'part');
    check('a few cents: no button says "nearly all" where it would be half', shares === '≈25%,≈50%,전부' && (await few.locator('#amount').inputValue()) === '25,000' && (await few.locator('.chip[aria-pressed=true]').allInnerTexts()).join() === '≈50%', shares);

    // Whoever has said yes to a bad price has not said yes to one that is worse still.
    const falling = newOne({ rate: 0.85 });
    const f = await stage.phone(falling);
    await open(f);
    await home(f);
    await price(f, 'buy', 'PEPE', '5');
    await f.locator('#no', { hasText: '그래도 계속하기' }).click();
    await f.locator('#approve.go:not([disabled])').waitFor();
    falling.rate = 0.7;
    await later(f, 30_000);
    falling.now = () => Date.now() + 30_000;
    await f.locator('#approve').click();
    await f.getByText('가격이 움직였습니다').waitFor();
    await f.locator('#approve:not([disabled])').waitFor();
    const asksAgain = `${await text(f, '#approve')} / ${await text(f, '#no')}`;
    check('a bad price that gets worse still: the yes was to the other one, so it is asked for again', asksAgain === '그만두기 / 그래도 계속하기' && falling.submitted.length === 0, asksAgain);

    // Three in a hundred less is no bad price, but it is not the one that was approved either.
    const sinking = newOne();
    const n = await stage.phone(sinking);
    await open(n);
    await home(n);
    await price(n, 'buy', 'PEPE', '5');
    sinking.rate = 0.96;
    await later(n, 30_000);
    sinking.now = () => Date.now() + 30_000;
    await n.locator('#approve').click();
    await n.getByText('가격이 움직였습니다').waitFor();
    await n.locator('#approve:not([disabled])').waitFor();
    const lower = await text(n, '.pair');
    check('a price that got a little worse is shown and asked for once more, and nothing has gone out', /1,188,000/.test(lower) && (await text(n, '#approve')) === '승인하고 구매' && sinking.submitted.length === 0, `${lower} ${await text(n, '#approve')}`);

    // Nothing to compare with: it does not pretend that all is well.
    const alone = await stage.phone(newOne({ down: true }));
    await open(alone);
    await home(alone);
    await price(alone, 'buy', 'PEPE', '5');
    check('no market price to compare with: it says so', /비교할 시장 가격이 없습니다/.test(await text(alone, '#warn')), await text(alone, '#warn'));

    // The fee rises by almost a tenth when the price is asked anew, and by almost a tenth again before the signature.
    const rising = newOne();
    const r = await stage.phone(rising);
    await open(r);
    await home(r);
    await price(r, 'buy', 'PEPE', '30');
    const fees = [0.0549, 0.0602];
    Object.defineProperty(rising, 'fee', { get: () => (fees.length > 1 ? fees.shift() : fees[0]) });
    await later(r, 30_000);
    rising.now = () => Date.now() + 30_000;
    await r.locator('#approve').click();
    const kept = await until(async () => /10% 넘게 올랐습니다/.test(await text(r)), 20_000);
    check('a fee that rises twice by less than a tenth: the one that was shown stays the measure, and nothing goes out', kept && rising.submitted.length === 0, (await text(r)).slice(0, 160));

    // The fee has risen by more than that when the price is asked anew. That is said where the person is, before anything is signed.
    const risen = newOne();
    const q = await stage.phone(risen);
    await open(q);
    await home(q);
    await price(q, 'buy', 'PEPE', '30');
    risen.fee = 0.07;
    await later(q, 30_000);
    risen.now = () => Date.now() + 30_000;
    // While AnomaPay works out the new price, the deal it is about stays on the screen.
    await q.evaluate(`window.__bare = 0; new MutationObserver(() => {
      if (/10% 넘게 올랐습니다/.test(document.querySelector('#warn')?.textContent ?? '') && !document.querySelector('#deal .pair')) window.__bare++;
    }).observe(document.querySelector('#app'), { childList: true, subtree: true, characterData: true })`);
    await q.locator('#approve').click();
    const said = await until(async () => /10% 넘게 올랐습니다/.test(await text(q, '#warn')), 20_000);
    await q.locator('#approve:not([disabled])').waitFor();
    const anew = await text(q);
    check('a fee that has risen by more than a tenth at the yes: said on the last look, next to the new one, and nothing goes out', said && /AnomaPay 수수료 0\.07 USDT/.test(anew) && risen.submitted.length === 0 && (await q.evaluate('window.__bare')) === 0, anew.slice(0, 260));
    await q.locator('#approve').click();
    await q.locator('.gotten ~ .twice').waitFor();
    check('and with a second yes it goes through at the new fee', risen.submitted.length === 1 && /수수료 0\.07 USDT/.test(await text(q)), (await text(q)).slice(0, 120));

    // AnomaPay may take something for every hidden record in a request. Out of many small ones an amount costs more than out of a large one.
    const crumbs = newOne({ holds: [...Array.from({ length: 9 }, () => ['USDT', '2'] as [string, string]), ['PEPE', '100']], fee: 0.02, perRecord: 0.005 });
    const m = await stage.phone(crumbs);
    await open(m);
    await home(m);
    await price(m, 'buy', 'PEPE', '11');
    const shown = /AnomaPay 수수료 ([\d.]+) USDT/.exec(await text(m))?.[1];
    await m.locator('#approve').click();
    await m.locator('.gotten ~ .twice').waitFor();
    check('a fee that grows with every record: the one that is shown counts them all, and that one is taken', shown === '0.065' && crumbs.submitted.length === 1 && (await text(m)).includes(`수수료 ${shown} USDT`), `${shown} shown, ${(await text(m)).slice(0, 100)}`);

    // An AnomaPay that names its fee only for the finished, signed request. The person is asked before it is shown one, and
    // reads on the last look that it was.
    const strict = newOne({ insists: true });
    const s = await stage.phone(strict);
    await open(s);
    await home(s);
    await s.locator('[data-do=buy], #else').first().click();
    await choose(s, 'PEPE');
    await s.locator('[data-key="5"]').click();
    await s.locator('#see').click();
    await s.locator('#warn .bad').waitFor();
    const question = `${await text(s, '#warn')} [${await text(s, '#approve')} / ${await text(s, '#no')}]`;
    check('AnomaPay wants the finished request before it names its fee: the person is asked first, and until then it is shown none', /그러지 않는다고 믿어야 합니다/.test(question) && /\[그만두기 \/ 그래도 계속하기\]/.test(question) && strict.submitted.length === 0 && strict.asked.usable === 0, `${question} ${strict.asked.usable}`);
    await s.locator('#no').click();
    await s.locator('#approve.go:not([disabled])').waitFor();
    const early = /완성된 주문을 AnomaPay에 미리 보냈습니다/;
    const buying = early.test(await text(s, '#warn'));
    await s.locator('#approve').click();
    await s.locator('.gotten ~ .twice').waitFor();
    await s.locator('#done').click();
    await home(s);
    await s.locator('[data-do=send]').click();
    await s.locator('#to').fill(`0x${'1'.repeat(40)}`);
    await s.locator('#next').click();
    await s.locator('[data-key="5"]').click();
    await s.locator('#see').click();
    await s.locator('#go:not([disabled])').waitFor();
    check('AnomaPay wants the signature before the yes: it gets it, and every last look says so', buying && early.test(await text(s, '#warn')) && strict.submitted.length === 1 && !early.test(warned + dear), await text(s, '#warn'));
    // The browser notes AnomaPay's one no by itself. It was wanted.
    strict.errors.splice(0, Infinity, ...strict.errors.filter((e) => !/ 400 /.test(e)));
  },

  async 'new contracts, and a chain that is switched off'() {
    const said = (change: object) => ({ configurations: [{ ...SNAPSHOT.configurations[0], ...change }] });
    // The contract that does the exchanging. Money that lies there already does not depend on it.
    const world = newOne({ settings: said({ genericCallForwarderAddress: `0x${'66'.repeat(20)}` }) });
    const p = await stage.phone(world);
    await open(p);
    await wordsKept(p);
    check('new contracts: the balance is there as always', await shows(p, '$54.00'), await total(p));
    await price(p, 'buy', 'PEPE', '5');
    const unknown = /이 앱은 그 프로그램을 모릅니다/;
    await p.locator('#warn .bad').waitFor();
    check('new contracts: before a trade it asks, and AnomaPay has not been shown a thing', unknown.test(await text(p, '#warn')) && (await text(p, '#approve')) === '그만두기' && (await text(p, '#no')) === '그래도 계속하기' && world.asked.quotes + world.asked.fees === 0, `${await text(p, '#warn')} [${await text(p, '#approve')} / ${await text(p, '#no')}]`);
    await shot(p, 'new-contracts');
    await p.locator('#no').click();
    await p.locator('#approve.go:not([disabled])').click();
    await p.locator('.gotten ~ .twice').waitFor();
    await p.locator('#done').click();
    // Another one, this time the one that keeps the money, and before money is moved in.
    world.settings = said({ forwarderAddress: NEXT_FORWARDER });
    world.deposit = { token: usdt(3), gas: 10n ** 15n, allowance: 0n };
    await visit(p, `${web}?screen=deposit`);
    await p.locator('#agree').waitFor();
    check('new contracts: before a deposit it asks too, and the large button is the safe one', unknown.test(await text(p, '#state')) && (await text(p, '#foot')) === '나중에 하기 그래도 계속하기' && !(await p.locator('#move').count()) && !(await p.locator('.qr').isVisible()) && !world.rawSent.length, await text(p, '#state'));
    await shot(p, 'new-contracts-deposit');
    await p.locator('#later').click();
    await home(p);
    check('new contracts: "not now" leaves the money where it is', !world.rawSent.length && world.submitted.length === 1);
    await p.locator('[data-do=deposit]').first().click();
    await p.locator('#agree').click();
    await p.locator('#move').click({ timeout: 2500 });
    await p.locator('#stood').waitFor({ timeout: 60_000 });
    check('new contracts: after a yes the money goes in', world.submitted.length === 2);
    // And before money is sent out. The yes was to other contracts than these.
    world.settings = said({ genericCallForwarderAddress: `0x${'88'.repeat(20)}` });
    world.asked.fees = 0;
    await visit(p);
    await home(p);
    await p.locator('[data-do=send]').click();
    await p.locator('#to').fill('0x1111111111111111111111111111111111111111');
    await p.locator('#next').click();
    await p.locator('[data-key="1"]').click();
    await p.locator('#see').click();
    await p.locator('#warn .bad').waitFor();
    check('new contracts: before a payment it asks as well', unknown.test(await text(p, '#warn')) && (await text(p, '#go')) === '그만두기' && (await text(p, '#no')) === '그래도 계속하기' && world.asked.fees === 0, `${await text(p, '#go')} / ${await text(p, '#no')}`);
    await p.locator('#no').click();
    await p.locator('#go.go:not([disabled])').click();
    await p.getByText('보냈습니다').first().waitFor();
    check('new contracts: after a yes it is paid', world.submitted.length === 3);

    const off = newOne({ settings: said({ enabled: false }) });
    const q = await stage.phone(off);
    await open(q);
    await wordsKept(q);
    check('switched off: the money is still shown, and why nothing can be done with it', (await shows(q, '$54.00')) && /BNB Chain 서비스를 멈춰 두었습니다 돈은 그대로 있습니다/.test(await text(q, '#notices')), await text(q, '#notices'));
    await shot(q, 'switched-off');
    // An address that is there for a moment only has been copied, or its picture taken, by somebody quick.
    const watched = "window.__seen = 0; new MutationObserver(() => { if (document.querySelector('.qr')) window.__seen++; }).observe(document, { childList: true, subtree: true });";
    const neverThere = async () => (await q.evaluate('window.__seen')) === 0;
    await q.evaluate(watched);
    await q.locator('[data-do=deposit]').click();
    await q.locator('#anyway').waitFor();
    check('switched off: whoever wants to pay in is told to wait, and no address is there even for a moment', /지금은 돈을 보내지 마세요/.test(await text(q)) && (await neverThere()), await text(q));
    // By a button of the bot this is the first screen, and nothing has been read before it.
    await q.addInitScript(watched);
    await visit(q, `${web}?screen=deposit`);
    await q.locator('#anyway').waitFor();
    check('switched off: the same for whoever comes straight from the chat', /지금은 돈을 보내지 마세요 .*멈춰 두었습니다/.test(await text(q)) && (await neverThere()), await text(q));
    await goBack(q);
    await home(q);
    // It stops while somebody has the address in front of them.
    off.settings = said({});
    await visit(q, `${web}?screen=deposit`);
    await q.locator('.qr svg').waitFor();
    off.settings = said({ enabled: false });
    await later(q, 3600_000);
    check('switched off while the address is there: it goes from the screen, with the reason', await until(async () => /지금은 돈을 보내지 마세요 .*멈춰 두었습니다/.test(await text(q)) && (await q.locator('.qr').count()) === 0, 15_000), await text(q));
    await goBack(q);
    await home(q);
    await price(q, 'buy', 'PEPE', '5');
    check('switched off: a trade says so and signs nothing', /멈춰 두었습니다/.test(await text(q, '#warn')) && off.asked.fees === 0, await text(q, '#warn'));
  },

  async 'coins that cannot be traded, and AnomaPay in trouble'() {
    const [bsc] = SNAPSHOT.configurations;
    // PEPE is off AnomaPay's list. So is a coin that was bought while it was on it: of that one, this phone knows nothing any more.
    const contract = `0x${'5a'.repeat(20)}`;
    const [came, bought] = usual();
    const world = newOne({
      holds: [['USDT', '50'], ['PEPE', '1000000'], [contract, '7']],
      past: [{ ...came, got: { symbol: 'USDT', amount: 56.8 } }, bought, { kind: 'trade', at: Date.now() - DAY, paid: { symbol: 'USDT', amount: 3 }, got: { symbol: contract, amount: 7 } }],
      settings: { configurations: [{ ...bsc, tokens: bsc.tokens.filter((t) => t.symbol !== 'PEPE') }] },
    });
    const p = await stage.phone(world);
    await open(p);
    await wordsKept(p);
    const row = (address: string) => p.locator(`[data-do=coin][data-with="${address}" i]`);
    check('no list: the coin is there under its contract, without a number of it, and the sum says that something is missing', (await shows(p, '$54.00')) && /^\S* ?0x5a5a…5a5a AnomaPay 목록에 없음$/.test(await text(p, `[data-do=coin][data-with="${contract}"]`)) && (await text(p, '#line')) === '시세를 못 받은 코인은 뺐습니다', `${await text(p, `[data-do=coin][data-with="${contract}"]`)} | ${await text(p, '#line')}`);
    await shot(p, 'unlisted-home');
    await row(contract).click();
    const sheet = await text(p, '.sheet');
    check('no list: its page says what nobody knows, names the contract in full and what was paid, and offers nothing', /AnomaPay 목록에 없음.*이름도, 얼마나 있는지도 모릅니다/.test(sheet) && sheet.includes(contract) && /구매 금액 \$3\.00/.test(sheet) && !/—/.test(sheet) && !(await p.locator('.sheet .foot').count()), sheet);
    await shot(p, 'unlisted-sheet');
    await p.locator('#closesheet').click();
    await p.locator('[data-do=records]').click();
    await listed(p);
    check('no list: nor is there a number in the list of steps', /^0x5a5a…5a5a 구매 .*\+\? −3 USDT$/.test(await text(p, '#list .group .coin >> nth=0')) && !/\+7|0\.0000/.test(await text(p)), await text(p, '#list .group .coin >> nth=0'));
    await goBack(p);
    await home(p);

    const pepe = bsc.tokens.find((t) => t.symbol === 'PEPE')!.address;
    for (const side of ['sell', 'buy']) {
      await p.locator(`[data-do=${side}]`).click();
      if (side === 'sell') {
        await p.getByText('지금은 팔 수 있는 코인이 없습니다').waitFor();
        await shot(p, 'untraded-sell');
      } else {
        await p.locator('#pick').click();
        await p.locator('[data-do=choose][data-with="TSLAB"]').waitFor();
      }
      check(`not traded: it is not offered (${side})`, !(await p.locator('[data-do=choose][data-with="PEPE"]').count()) && !/PEPE/.test(await text(p)), (await text(p)).slice(0, 120));
      if (side === 'buy') await p.locator('#closesheet').click();
      await goBack(p);
      await home(p);
    }
    await row(pepe).click();
    check('not traded: its page says so and offers to send it, which is still possible', /거래할 수 없습니다/.test(await text(p, '.sheet')) && (await text(p, '.sheet .foot')) === '보내기', await text(p, '.sheet'));
    await shot(p, 'untraded-sheet');
    await p.locator('.sheet #only').click();
    await p.locator('#to').fill('0x1111111111111111111111111111111111111111');
    await p.locator('#next').click();
    await p.locator('#pick').click();
    check('no list: nor can such a coin be chosen to be sent', (await p.locator('.sheet [data-do=choose]').count()) === 2 && !/0x5a/.test(await text(p, '.sheet')), await text(p, '.sheet'));
    await p.locator('#closesheet').click();
    for (const k of '1000') await p.locator(`[data-key="${k}"]`).click();
    await p.locator('#see').click();
    await p.locator('#go:not([disabled])').click();
    await until(async () => /보냈습니다/.test(await text(p)));
    check('not traded: sending starts with that coin, and it goes out', world.submitted.length === 1 && /1,000 PEPE 보냈습니다/.test(await text(p)), (await text(p)).slice(0, 120));
    await p.locator('#done').click();
    await home(p);

    // The browser is full: it takes no note of a step any more.
    await p.evaluate(() => {
      const set = Storage.prototype.setItem;
      Storage.prototype.setItem = function (name: string, value: string) {
        if (name.startsWith('on-its-way')) throw new Error('QuotaExceededError');
        set.call(this, name, value);
      };
    });
    world.stages = Array(8).fill('proofGeneration');
    await price(p, 'buy', 'TSLAB', '5');
    await p.locator('#approve').click();
    check('full browser: whoever leaves now would never hear of this step, so it asks to stay', await until(async () => /끝날 때까지 이 페이지를 열어 두세요/.test(await text(p)), 10_000), await text(p));
    await shot(p, 'unkept');
    await p.locator('.gotten ~ .twice').waitFor({ timeout: 60_000 });

    // AnomaPay's payment server gets into trouble between the look at a deal and the yes to it.
    await p.locator('#done').click();
    await home(p);
    await price(p, 'buy', 'TSLAB', '5');
    world.unwell = true;
    await later(p, 40_000);
    await p.locator('#approve').click();
    await p.locator('#warn .bad').waitFor();
    check('payment server down at the yes: what has become of the money comes first', /아무것도 보내지 않았습니다\. 돈은 그대로 있습니다\..*503/.test(await text(p, '#warn')) && world.submitted.length === 2, await text(p, '#warn'));
    // What there is can still be read from the other one.
    await visit(p);
    await home(p);
    const now = await text(p, '#notices');
    check('payment server in trouble: the balance is there all the same, and it says what has to wait', /AnomaPay에 지금 문제가 있습니다/.test(now) && /잔고는 볼 수 있지만/.test(now) && (await shows(p, '$53.84')), `${await total(p)} ${now}`);
    await shot(p, 'payment-server-down');
    await p.locator('[data-do=buy], #else').first().click();
    await choose(p, 'TSLAB');
    await p.locator('[data-key="5"]').click();
    await p.locator('#see').click();
    await p.locator('#warn .bad').waitFor();
    check('payment server in trouble: a trade ends before the yes, with the reason', /503/.test(await text(p, '#warn')) && !/아무것도 보내지/.test(await text(p, '#warn')) && world.submitted.length === 2, await text(p, '#warn'));
    // Whoever sends money now would have it lie there for everybody to see.
    const waits = /^지금은 돈을 보내지 마세요 지금 AnomaPay가 되지 않습니다\. .*누구나 볼 수 있는 이 주소에 머뭅니다\. 이미 보낸 돈은 사라지지 않습니다\.$/;
    const invites = async () => /거래소에서/.test(await text(p, '#sub'));
    await visit(p, `${web}?screen=deposit`);
    await p.locator('.qr svg').waitFor();
    check('payment server in trouble: whoever wants to put money in is told to wait, before they send it', (await until(async () => waits.test(await text(p, '#state')))) && !(await invites()), await text(p, '#state'));
    await shot(p, 'payment-server-down-deposit');
    // It is well again, and an hour later it turns the whole region away.
    world.unwell = false;
    check('payment server well again: the deposit screen asks for money by itself', await until(async () => (await text(p, '#state')) === '' && (await invites()), 15_000), await text(p, '#state'));
    // It takes the question and says nothing. The browser would wait for a long time.
    const quiet = () => undefined;
    await p.route(/configuration\/all/, quiet);
    await visit(p, `${web}?screen=deposit`);
    await p.locator('.qr svg').waitFor();
    check('payment server that never answers: to wait is the first thing that stands there', waits.test(await text(p, '#state')) && !(await invites()), await text(p, '#state'));
    await p.unroute(/configuration\/all/, quiet);
    await visit(p);
    await home(p);
    // How well the last trade is hidden is another matter.
    check('payment server well again: nothing is said of it any more', (await shows(p, '$53.84')) && !(await p.locator('#notices .warn:not([data-do=why])').count()), await text(p, '#notices'));
    world.blocked = true;
    await later(p, 3600_000);
    check('region turned away in the meantime: said as what it is, not as a trouble that passes', await until(async () => /지금 계신 곳에서는 AnomaPay를 쓸 수 없습니다/.test(await text(p, '#notices')), 25_000), await text(p, '#notices'));
    // Opened anew, a screen that needs the balance has nothing to show, and to try again would lead nowhere.
    await visit(p);
    await p.locator('#notices .warn').waitFor();
    const away = /지금 계신 곳에서는 AnomaPay를 쓸 수 없습니다 돈은 안전하게 그대로 있습니다\..* 가짜 돈으로 해 보기$/;
    await p.locator('[data-do=buy], #else').first().click();
    await p.locator('#try').waitFor();
    check('region turned away: to buy, too, it says why not and leads on to pretend money', away.test(await text(p)) && !(await p.locator('#again').count()), await text(p));
    await goBack(p);
    await p.locator('#notices .warn').waitFor();
    await p.locator('[data-do=send]').click();
    check('region turned away: whoever wants to send hears it before they type an address', (await until(async () => (await p.locator('#try').count()) === 1, 10_000)) && away.test(await text(p)), await text(p));
    world.blocked = false;
    // The other one is in trouble.
    world.unread = true;
    await visit(p);
    await p.locator('#notices .bad').waitFor();
    check('reading server down: first of all that nothing has become of the money', /돈에는 아무 일도 없습니다\. .*503/.test(await text(p, '#notices')) && (await total(p)) === '—', `${await total(p)} ${await text(p, '#notices')}`);
    await p.locator('[data-do=buy], #else').first().click();
    await p.locator('#wait .bad').waitFor();
    const waiting = await text(p, '#wait');
    world.unread = false;
    await p.locator('#again').click();
    check('reading server down: a screen that needs the balance says the same, and goes on when it is there again', /돈에는 아무 일도 없습니다\. .*503/.test(waiting) && (await until(async () => /TSLAB|테슬라|있는 돈|USDT/.test(await text(p)) && !(await p.locator('#wait').count()), 10_000)), `${waiting} -> ${(await text(p)).slice(0, 120)}`);
    await goBack(p);
    // And then it has forgotten the account.
    world.records = newWorld({ holds: [] }).records;
    await visit(p);
    await p.locator('#notices .bad').waitFor();
    const forgotten = await text(p, '#notices');
    check('reading server that forgets: no zero is shown, and it says that the money is where it was', /지금 내역을 다 보여 주지 않습니다/.test(forgotten) && /돈은 그대로/.test(forgotten) && (await total(p)) === '—', `${await total(p)} ${forgotten}`);
    await shot(p, 'reading-server-forgets');

    // Its servers have moved, or a gateway answers in their place. A browser says of both only that nothing came back, and this phone has a line.
    const t = newOne();
    const r = await stage.phone(t);
    await open(r);
    await wordsKept(r);
    await r.context().route(/heliax\.app/, (route: any) => route.abort('connectionrefused'));
    await visit(r);
    await r.locator('#notices .bad').waitFor();
    const unreached = await text(r, '#notices');
    check('servers out of reach: nobody is sent to look after their internet, which works', /돈에는 아무 일도 없습니다\. 지금 AnomaPay 서버에 연결되지 않습니다\./.test(unreached) && !/인터넷을 확인/.test(unreached), unreached);
    await visit(r, `${web}?screen=deposit`);
    await r.locator('.qr svg').waitFor();
    check('servers out of reach: whoever wants to put money in is told to wait', /^지금은 돈을 보내지 마세요/.test(await text(r, '#state')), await text(r, '#state'));
    // The browser notes each of these questions by itself.
    t.errors.splice(0, Infinity, ...t.errors.filter((e) => !/ERR_CONNECTION_REFUSED|heliax/.test(e)));
    await r.context().unroute(/heliax\.app/);

    // A browser that keeps nothing at all cannot keep a key either.
    const q = await stage.phone(newOne());
    await q.addInitScript({ content: "if (location.protocol.startsWith('http')) Object.defineProperty(window, 'localStorage', { get() { throw new Error('denied'); } });" });
    await visit(q);
    await q.getByText('이 브라우저는 아무것도 저장하지 않습니다').waitFor();
    check('browser that keeps nothing: it says so before an account is made, and practice still opens', !(await q.locator('#open').count()), await text(q));
    await shot(q, 'keeps-nothing');
    await q.locator('#try').click();
    await q.locator('.ribbon').waitFor();
  },

  async 'looking up the own last trade'() {
    const [came, bought] = usual();
    const [one, two] = ['0x' + 'a1'.repeat(32), '0x' + 'b2'.repeat(32)] as Array<`0x${string}`>;
    const world = newOne({ past: [{ ...came, hash: one }, { ...bought, hash: two }] });
    const p = await stage.phone(world);
    await open(p);
    const others = async () => {
      await home(p);
      await throughOthers(p);
      await p.locator('#lookup').waitFor();
    };
    await others();
    const askedFor = () => world.requests.filter((r) => /eth_getTransactionByHash/.test(r));
    await pause(1500);
    check('looking up: this phone does not ask for its own trade by itself, and says what a node would learn', askedFor().length === 0 && /그 서버는 어떤 기록을 봤는지 알게 됩니다/.test(await text(p, '#eye')));
    await p.locator('#lookup').click();
    const answered = (words: RegExp) => until(async () => words.test(await text(p, '#eye')));
    check('looking up: the record of the last trade is read, and the own address is not in it', (await answered(/거래한 사람 (\S+ )*?내 입금 주소는 적혀 있지 않습니다 이 거래의 공개 기록을 통째로 읽고/)) && askedFor().every((r) => r.includes(two)), `${askedFor().length} asked`);
    // Now the address does stand in it. A search that never finds anything would prove nothing.
    const [key] = world.keys;
    world.written = `0x1234${depositAccountFromSeed(Uint8Array.from(Buffer.from(key.slice(2), 'hex'))).address.slice(2).toLowerCase()}5678`;
    await visit(p);
    await others();
    await p.locator('#lookup').click();
    check('looking up: when the address is in the record, it says so', await answered(/이 기록에 내 주소가 있습니다 있어서는 안 되는 일입니다/));
    await p.evaluate("window.__windows = []; window.open = (where) => void window.__windows.push(where)");
    await p.locator('#eye [data-do="report"]').click();
    const told = (await p.evaluate('window.__windows')) as string[];
    check('looking up: and that line leads to the page that says how to tell us', told.length === 1 && told[0] === REPORT, told.join(' '));
    world.down = true;
    await visit(p);
    await others();
    await p.locator('#lookup').click();
    check('looking up: no node answers, and one can try again', (await answered(/답이 오지 않았습니다/)) && (await p.locator('#lookup').isEnabled()));
    Object.assign(world, { down: false, written: '0x' });
    await p.locator('#lookup').click();
    check('looking up: the second try answers', await answered(/내 입금 주소는 적혀 있지 않습니다/));
  },

  async 'closing the app in the middle'() {
    const world = newOne({ stages: Array(500).fill('proofGeneration') });
    const p = await stage.phone(world);
    await open(p);
    await home(p);
    await price(p, 'buy', 'PEPE', '3');
    // Between the yes and the moment in which AnomaPay has it, whoever leaves would leave it half done.
    const take = await heldBack(p, '**/transactions/bsc');
    const atEase = await asksFirst(p);
    await p.locator('#approve').click();
    await p.locator('.making').waitFor();
    const halfDone = await asksFirst(p);
    await p.evaluate('history.back()');
    await pause(400);
    const stays = (await p.locator('.making').count()) === 1 && /몇 초만 이 화면에 있어 주세요/.test(await text(p, '#foot'));
    const lit = () => p.locator('#fill').evaluate((e: HTMLElement) => Number(e.style.getPropertyValue('--full')));
    take();
    await p.locator('#foot', { hasText: '이 화면은 닫아도 됩니다' }).waitFor();
    const begun = await lit();
    check('while waiting: the light round the coin goes on, and as fast as that the glass closes', begun >= 0.04 && begun < 0.9 && (await until(async () => (await lit()) > begun, 5000)), `${begun} -> ${await lit()}`);
    check('until AnomaPay has the trade, it asks to stay, closing the page asks first and the way back does nothing; afterwards one may go', [atEase, halfDone, await asksFirst(p)].join(' ') === 'false, true, false,' && stays, [atEase, halfDone, await asksFirst(p), stays].join(' '));
    // A second window of the same browser: the same account, and the same money.
    const q = await p.context().newPage();
    await q.goto(web);
    await home(q);
    check('a second window: knows of the trade on its way', /PEPE 사는 중/.test(await text(q, '#notices')), await text(q, '#notices'));
    const light = () => q.locator('#going').evaluate((row: HTMLElement) => Number(row.style.getPropertyValue('--full')));
    const early = await light();
    check('home: the light round the coin of a step on its way goes on', early > 0.04 && early < 0.9 && (await until(async () => (await light()) > early, 5000)), `${early.toFixed(3)} → ${(await light()).toFixed(3)}`);
    await price(q, 'buy', 'PEPE', '5');
    await q.locator('#approve').click();
    await q.locator('.note.bad').waitFor();
    check('a second window: cannot start another one meanwhile', /아직 진행 중입니다/.test(await text(q, '#warn')) && world.submitted.length === 1, await text(q, '#warn'));
    await q.close();
    await p.reload();
    await p.locator('[data-do=job]').waitFor();
    check('opened again: the trade on its way is taken up, with its seconds', /PEPE 사는 중 · \d+초째/.test(await text(p, '#notices')), await text(p, '#notices'));
    await p.locator('[data-do=job]').click();
    await p.locator('.making').waitFor();
    // On a low phone somebody has scrolled down while waiting.
    await p.setViewportSize({ width: 320, height: 568 });
    await pause(400);
    const down: number = await p.evaluate("(scrollTo({ top: 200, behavior: 'instant' }), scrollY)");
    world.stages = [];
    await p.locator('.gotten ~ .twice').waitFor();
    check('receipt: it begins at its headline, also for whoever has scrolled down while waiting', down > 40 && (await until(async () => (await p.evaluate('scrollY')) === 0, 2_000)), `${down} -> ${await p.evaluate('scrollY')}`);
    await p.setViewportSize({ width: 390, height: 844 });
    check('opened again: it ends in the same receipt', /742,500 PEPE 샀습니다/.test(await text(p)) && world.submitted.length === 1, (await text(p)).slice(0, 120));
    // What was said of it before the yes is forgotten with the page. So this question is answered where it is worked out anew.
    await p.locator('[data-do=why]').click();
    await p.locator('.purse.turned').waitFor();
    const anew = await until(async () => /3 USDT → 742,500 PEPE.*누군지 남이/.test(await text(p, '#body')), 20_000);
    check('opened again: how well the trade is hidden is worked out anew on the other side of the card', anew, (await text(p, '#body')).slice(0, 200));
    await p.locator('.eyes button').first().click();
    check('opened again: the balance is right', await shows(p, '$53.92'), await total(p));
    await p.reload();
    await home(p);
    check('opened once more: nothing is left on its way', !/사는 중|결과를 기다리는 중/.test(await text(p)));
  },

  async 'money that is only changing places'() {
    /** What "Buy", "Sell" and "Send" say while nobody can say yet how much there is. */
    const tries = async (p: any, name: string): Promise<string> => {
      const out: string[] = [];
      for (const way of ['buy', 'sell', 'send']) {
        await p.locator(`[data-do=${way}]`).click();
        if (way === 'send') {
          await p.locator('#to').fill(`0x${'1'.repeat(40)}`);
          await p.locator('#next').click();
        }
        if (way === 'buy') await p.locator('[data-key="5"]').click();
        else await p.locator('.word').waitFor();
        // Nobody has done anything wrong: no number turns red, and the button waits.
        const calm = async () => (await p.locator('.pair').getAttribute('data-wrong')) === '' && (await p.locator('#amount').getAttribute('aria-invalid')) === 'false' && (await p.locator('#see[data-busy]:disabled').count()) === 1;
        // The button says why it waits, and nothing else that can be seen says it as well. `#hint` is there for the ear.
        const why = await text(p, way === 'buy' ? '#see' : '.word');
        const often = (await text(p)).split(why).length - 1 - (way === 'buy' && (await text(p, '#hint')) === why ? 1 : 0);
        out.push(way === 'buy' ? `${often}× ${why}${(await calm()) ? '' : ' in red'}` : why);
        await shot(p, `${name}-${way}`);
        // The last one stays open.
        if (way !== 'send') await goBack(p);
      }
      return out.join(' | ');
    };
    // All there is lies in one record. Whoever spends a part of it has neither the money nor the coin for a moment:
    // AnomaPay's reading server knows what has been used up before it knows what was made of it.
    const world = newOne({ holds: [['USDT', '20']], past: [{ kind: 'in', at: ago(72), got: { symbol: 'USDT', amount: 20 } }] });
    const p = await stage.phone(world);
    await open(p);
    await home(p);
    world.records.behind = 'half';
    await price(p, 'buy', 'PEPE', '5');
    await p.locator('#approve').click();
    await p.locator('.gotten ~ .twice').waitFor();
    await p.locator('#done').click();
    const waits = /방금 한 일은 잠시 뒤에 나옵니다/;
    const kept = await until(async () => /묶인 돈 \$20\.00|USDT 현금 \$20\.00 0 쓸 수 있음|방금 한 일은 잠시 뒤에 나옵니다/.test(await text(p)), 20_000);
    check('between two readings: home goes on showing what was there last, and says that the rest shows up by itself', kept && (await total(p)) === '$20.00' && waits.test(await text(p)), await text(p));
    // Opened anew, it has nothing that it could go on showing. Until the answer comes, the coins have their places already,
    // and these move like all that is on its way: a grey circle that stands still would look like a coin without a sign.
    const read = await heldBack(p);
    await visit(p);
    const circles = (): Promise<string[]> => p.locator('[aria-hidden="true"] .coin > :first-child').evaluateAll((all: Element[]) => all.map((e) => { const { width, height } = e.getBoundingClientRect(); return `${Math.round(width)}×${Math.round(height)} ${getComputedStyle(e).borderRadius} ${e.getAnimations().map((a: any) => a.animationName).join()}`; }));
    check('opened anew, before anything is read: in place of the coins stand two lines on their way, circles and all', await until(async () => (await circles()).length === 2 && (await circles()).every((x) => /^(\d\d)×\1 50% shimmer$/.test(x)), 20_000), (await circles()).join(', '));
    await shot(p, 'before-the-answer');
    read();
    // What is on its way shimmers. A line there would look like a cover, or like nothing.
    const unread = await until(async () => (await p.locator('#total .wait').count()) === 1 && waits.test(await text(p)), 20_000);
    const between = await text(p);
    await shot(p, 'between-home');
    check('between two readings, opened anew: home does not call the account empty either', unread && waits.test(between) && !/비어 있습니다/.test(between), between.slice(0, 260));
    check('between two readings, opened anew: what is known by half does not look as if somebody had sent the money away', !/송금/.test(between), between.slice(-160));
    const tied = await tries(p, 'between');
    check('between two readings: "Buy", "Sell" and "Send" say that it is not free yet, and not that there is nothing', tied === '1× 아직 쓸 수 없습니다 | 아직 쓸 수 없습니다 방금 움직인 돈이라 아직 묶여 있습니다. 잠시 뒤 저절로 풀립니다. | 아직 쓸 수 없습니다 방금 움직인 돈이라 아직 묶여 있습니다. 잠시 뒤 저절로 풀립니다.' && !(await p.locator('#add').count()), tied);
    world.records.behind = false;
    check('between two readings: as soon as it is there, the open screen goes on by itself', (await until(() => p.locator('#amount').isVisible(), 20_000)) && /가진 양 14\.95$/.test(await text(p, '#have')), await text(p));

    // An account that AnomaPay's reading server sees for the first time: it reads its whole past, and lists nothing until then.
    const fresh = newOne();
    const q = await stage.phone(fresh);
    fresh.records.synced = false;
    await open(q);
    await until(async () => /불러오는 중입니다\. 20초쯤/.test(await text(q, '#line')) && (await q.locator('#total .wait').count()) === 1, 20_000);
    const first = await text(q);
    await shot(q, 'reading-home');
    const loading = await tries(q, 'reading');
    check('while the past is being read: home, "Buy", "Sell" and "Send" say so, and none says that there is nothing', /불러오는 중입니다\. 20초쯤 걸립니다/.test(first) && !/비어 있습니다/.test(first) && loading.split(' | ').every((x) => /^(1× )?불러오는 중입니다/.test(x)), `${first.slice(0, 160)} -> ${loading}`);
    fresh.records.synced = true;
    check('while the past is being read: the open screen goes on by itself here, too', (await until(() => q.locator('#amount').isVisible(), 20_000)) && /가진 양 (50|1,000,000)$/.test(await text(q, '#have')), await text(q));

    // Nothing in it, and all of it read: that is no reason to wait any longer.
    const bare = newOne({ holds: [], past: [] });
    const r = await stage.phone(bare);
    bare.records.synced = false;
    await open(r);
    await until(async () => /불러오는 중입니다\. 20초쯤/.test(await text(r, '#line')) && (await r.locator('#total .wait').count()) === 1, 20_000);
    await r.locator('#eyes [data-at="1"]').click();
    const seen = await text(r, '#eye');
    await shot(r, 'reading-others');
    await visit(r, `${web}?screen=records`);
    await r.locator('#list .sub').waitFor();
    const history = await text(r, '#list');
    await shot(r, 'reading-history');
    check('while the past is being read: neither the history nor "others see" says that there was nothing', [seen, history].every((x) => /AnomaPay에서 내 거래를 불러오는 중입니다/.test(x)) && !/움직인 돈이 없습니다/.test(seen), `${seen.slice(0, 200)} | ${history}`);
    await visit(r);
    await r.locator('[data-do=sell]').click();
    const still = await text(r, '.word');
    bare.records.synced = true;
    const known = (await until(async () => !/불러오는 중/.test(await text(r, '.word')), 20_000)) && (await text(r, '.word'));
    check('an empty account: "Sell" waits while it is being read, and then says by itself that there is nothing to sell', /불러오는 중/.test(still) && /^아직 팔 코인이 없습니다/.test(String(known)), `${still} -> ${known}`);
    await goBack(r);
    check('an account that is read and empty says $0.00', await shows(r, '$0.00'), await text(r));
  },

  async 'an address that the camera reads'() {
    const p = await stage.phone(newOne());
    await open(p);
    await home(p);
    const [to, scan] = [p.locator('#to'), p.locator('#scan')];
    await p.locator('[data-do=send]').click();
    await p.locator('#places p').waitFor();
    // The app has asked the browser before this does, and so it has its answer first.
    await p.evaluate(() => navigator.mediaDevices?.enumerateDevices?.());
    await pause(100);
    const without = await scan.isVisible();
    await goBack(p);
    // An engine that cannot make a film out of a drawing cannot be shown anything.
    if (!(await p.evaluate(() => 'mediaDevices' in navigator && 'captureStream' in HTMLCanvasElement.prototype))) return check('scan: no button where there is no camera', !without);
    await withCamera(p);
    await p.locator('[data-do=send]').click();
    check('scan: the button is there where there is a camera, and only there', !without && (await until(() => scan.isVisible(), 5000)));
    const on = (): Promise<number> => p.evaluate(() => (window as any).__camera.on());
    const over = p.locator('.over:not(.leaving)');
    await scan.click();
    await until(async () => (await on()) === 1, 5000);
    const asked = await p.evaluate(() => (window as any).__camera.asked);
    const words = await text(p, '.sheet');
    await until(() => p.evaluate(() => (document.querySelector('.sight video') as HTMLVideoElement).videoWidth > 0), 5000);
    check('scan: it asks for the camera at the back and for no sound, and says that what it sees stays on the phone', asked.length === 1 && JSON.parse(asked[0]).video.facingMode === 'environment' && !JSON.parse(asked[0]).audio && /^QR 찍기 받는 주소의 QR 코드를 카메라에 비춰 주세요\. 카메라에 비친 것은 이 폰에서만 읽습니다\. 저장하거나 보내지 않습니다\.$/.test(words), `${asked} | ${words}`);
    await shot(p, 'scan');
    // Held sideways, and on the smallest phone: whoever holds it over a code has no hand free to scroll.
    const cut: string[] = [];
    const usual = p.viewportSize();
    for (const [width, height] of [[844, 390], [320, 568]]) {
      await p.setViewportSize({ width, height });
      await still(p);
      const [end, low] = await p.locator('.sheet').evaluate((e: Element) => [Math.max(...[...e.querySelectorAll('h2, p, .sight')].map((x) => x.getBoundingClientRect().bottom)), innerHeight]);
      if (end > low) cut.push(`${width} × ${height}: ${Math.round(end - low)} px below the window`);
    }
    await p.setViewportSize(usual);
    check('scan: all of it is in sight without scrolling, held sideways and on the smallest phone, too', !cut.length, cut.join(' ; '));
    // Nobody types this one: the address of somebody else's account.
    const theirs = payAddressOf(keyringFromSeed(newSeed()));
    await hold(p, theirs);
    const read = await until(async () => (await to.inputValue()) === theirs, 10_000);
    check('scan: a code that comes into sight is read, the window goes, the camera is off, and it can go on', read && (await until(async () => (await over.count()) === 0 && (await on()) === 0, 5000)) && (await p.locator('#next').isEnabled()) && /^AnomaPay 주소입니다/.test(await text(p, '#kind')), `${(await to.inputValue()).slice(0, 60)} | ${await on()}`);
    await shot(p, 'scan-read');
    // Another chain's address is none here.
    await hold(p, `ethereum:0x${'1'.repeat(40)}@1`);
    await scan.click();
    await until(async () => (await to.inputValue()).startsWith('ethereum:'), 10_000);
    check('scan: a code that names another chain is not taken for an address, and the reason is said', (await p.locator('#next').isDisabled()) && (await text(p, '#kind')) === '다른 네트워크의 주소입니다. BNB Chain(BEP20) 주소나 AnomaPay 주소를 넣어 주세요.', await text(p, '#kind'));
    await shot(p, 'scan-elsewhere');
    await hold(p, '');
    await p.locator('.over').waitFor({ state: 'detached' });
    await scan.click();
    await until(async () => (await on()) === 1, 5000);
    await p.keyboard.press('Escape');
    const closed = await until(async () => (await on()) === 0, 5000);
    await p.locator('.over').waitFor({ state: 'detached' });
    // Closed while the browser was still asking. What it is allowed after that nobody waits for any more.
    await p.evaluate(() => { const c = (window as any).__camera; c.held = new Promise((ok) => (c.allow = ok)); });
    await scan.click();
    await over.waitFor();
    await p.locator('#closesheet').click();
    await p.locator('.over').waitFor({ state: 'detached' });
    await p.evaluate(() => (window as any).__camera.allow());
    await pause(700);
    check('scan: closed by hand, the camera goes off, also where the browser was still asking whether it may', closed && (await on()) === 0 && (await p.evaluate(() => (window as any).__camera.asked.length)) === 4, `${closed} ${await on()}`);
    // The browser gives the app nothing to look at the pictures with, or somebody withdraws the permission while the window is open, or never gives it.
    const wrong: string[] = [];
    for (const way of ['no paper', 'taken away', 'refused']) {
      await p.evaluate((what: string) => {
        const { prototype } = HTMLCanvasElement as any;
        prototype.given ??= prototype.getContext;
        prototype.getContext = what === 'no paper' ? () => null : prototype.given;
        (window as any).__camera.refuses = what === 'refused';
      }, way);
      await scan.click();
      if (way === 'taken away') {
        await until(() => p.evaluate(() => (document.querySelector('.sight video') as HTMLVideoElement)?.videoWidth > 0), 5000);
        await p.evaluate(() => (window as any).__camera.goesAway());
      }
      const said = await until(async () => /^QR 찍기 카메라를 쓸 수 없습니다 이 브라우저에 카메라를 허용해 주세요\. 주소를 붙여넣어도 됩니다\.$/.test(await text(p, '.sheet')), 5000);
      if (!said || (await on()) || (await p.locator('.sight').count())) wrong.push(`${way}: ${await text(p, '.sheet')}, ${await on()} on`);
      if (way === 'refused') await shot(p, 'scan-refused');
      await p.keyboard.press('Escape');
      await p.locator('.over').waitFor({ state: 'detached' });
    }
    check('scan: where the camera is refused, taken away or of no use, it is off, and the app says so and what to do instead', !wrong.length, wrong.join(' ; '));
  },
  async 'sending money out'() {
    const world = newOne();
    const p = await stage.phone(world);
    await open(p);
    await home(p);
    const own = await accountOf(p);
    // Somebody else, who holds an account of their own on the same chain.
    const other = await stage.phone(world);
    await open(other);
    await home(other);
    const theirs = await accountOf(other);

    await p.locator('[data-do=send]').click();
    const to = p.locator('#to');
    const kinds = await text(p, '#places');
    check('send: before anything is typed, it says which two kinds of address there are and what others see of each', /^AnomaPay 주소로 보내면 남에게 보이지 않습니다\(AnomaPay는 봅니다\)\. 보통 주소\(0x…\)로 보내면 금액과 그 주소가 보입니다\.$/.test(kinds) && (await p.locator('[data-do=to], #scan:visible').count()) === 0, kinds);
    await to.fill('0x12345678901234567890123456789012345678901');
    check('send: what is no address is refused', /주소.*아닙니다/.test(await text(p, '#kind')) && (await p.locator('#next').isDisabled()), await text(p, '#kind'));
    await to.fill(own);
    check('send: the own account is refused', /내 계좌 주소/.test(await text(p, '#kind')) && (await p.locator('#next').isDisabled()));
    await to.fill(chain.tokens.find((x) => x.symbol === 'USDT')!.address);
    check('send: an address that never gives money back is refused', /영영 되찾지 못합니다/.test(await text(p, '#kind')) && (await p.locator('#next').isDisabled()), await text(p, '#kind'));
    await to.fill('0x1111111111111111111111111111111111111111');
    const open1 = await text(p, '#kind');
    check('send: an ordinary address is said to be public, with a warning about the wallet the money came from', /금액과 이 주소는 누구나 볼 수 있습니다/.test(open1) && /돈을 넣었던 지갑은 피하세요/.test(open1) && /BEP20으로 받는 거래소여야/.test(open1), open1);
    await p.locator('#next').click();
    const amount = p.locator('#amount');
    check('send: who gets it stays in sight while the amount is typed', /^얼마나 보낼까요\? 받는 곳 0x1111…1111 /.test(await text(p)), (await text(p)).slice(0, 80));
    await choose(p, 'PEPE');
    for (const k of '100000') await p.locator(`[data-key="${k}"]`).click();
    await p.locator('#see').click();
    await p.locator('#go:not([disabled])').waitFor();
    const coin = await text(p);
    check('send: another coin can be chosen, and the last look is about that one', /PEPE 보내기 진짜 돈 받는 금액 수수료 포함 112,500 100,000 PEPE/.test(coin), coin.slice(0, 160));
    await goBack(p);
    await choose(p, 'USDT');
    await amount.fill('1,5');
    check('send: "1,5" is refused, not read as 1.5 or 15', /2\.5처럼 써 주세요/.test(await text(p, '#hint')) && (await p.locator('#see').isDisabled()), await text(p, '#hint'));
    await amount.fill('');
    // On a computer it is typed key by key, and goes in where the cursor is.
    await amount.pressSequentially('1234');
    for (const k of ['ArrowLeft', 'ArrowLeft', '5']) await p.keyboard.press(k);
    const between = await amount.inputValue();
    const cut = await amount.evaluate((f: HTMLInputElement) => f.scrollWidth - f.clientWidth);
    await p.keyboard.press('Backspace');
    const erased = await amount.inputValue();
    await amount.fill('');
    await amount.pressSequentially('1,5');
    check('send: on a keyboard, a digit goes in where the cursor is, all of the number can be seen, and "1,5" is refused there too', between === '12,534' && cut <= 1 && erased === '1,234' && /2\.5처럼/.test(await text(p, '#hint')) && (await p.locator('#see').isDisabled()), `${between} (${cut}) ${erased} ${await amount.inputValue()} ${await text(p, '#hint')}`);
    await amount.fill('');
    for (const k of '20') await p.locator(`[data-key="${k}"]`).click();
    await p.locator('#see').click();
    await p.locator('#go:not([disabled])').waitFor();
    const last = await text(p);
    check('send: one last look with the whole address, and nothing sent yet', world.submitted.length === 0 && /USDT 보내기 진짜 돈 받는 금액 수수료 포함 20\.05 20 USDT/.test(last) && last.replace(/[^0-9a-fx]/g, '').includes(`0x${'1'.repeat(40)}`) && /되돌릴 수 없습니다\. 이 폰에는 이 주소로 보낸 기록이 없습니다\. 앞뒤만 보지 말고 전부 비교하세요/.test(last) && /남이 보는 것 금액, 시각, 이 주소 보낸 사람 /.test(last), last);
    await shot(p, 'send-check');
    const early = [await saysInTime(p, '#go', 390, 690), await saysInTime(p, '#go', 360, 640)];
    check('send: how easy it is to tell stands above the button, also on a low phone and before anybody scrolls', early.every(Boolean), early.join());
    world.stages = Array(8).fill('proofGeneration');
    await p.locator('#go').click();
    const making = await until(async () => /^20 USDT 보내는 중 .*남이 보는 것 .*받는 주소 0x1111…1111 금액 20 USDT 처리한 곳 AnomaPay 보낸 사람 /.test(await text(p)), 10_000);
    const open20 = await placesOf(p);
    await p.getByText('보냈습니다').first().waitFor();
    const done = await text(p);
    const jumps = moved(open20, await placesOf(p));
    const [page, behind] = [await text(p, '.twice .paper:not(.naked) .same'), await text(p, '.twice .naked .apart')];
    check('send: while it is on its way and when it is done, the public page shows the payee but not the sender, whom an ordinary bot would show', making && world.submitted.length === 1 && /20 USDT 보냈습니다/.test(done) && /받는 주소 0x1111…1111 금액 20 USDT 처리한 곳 AnomaPay$/.test(page) && /보통 봇이었다면 0x(?!1111)[0-9a-fA-F]{4}…/.test(behind), `${making} ${page} | ${behind}`);

    const paid = world.submitted[0].body.resources.flatMap((r: any) => r.created?.witnessData?.TokenTransferEphemeralUnwrap?.receiverWalletAddress ?? []);
    check('send: and the request names the address that was typed', paid.join().toLowerCase() === `0x${'1'.repeat(40)}`, paid.join(' '));

    // To an AnomaPay account of somebody else: nothing about it is public.
    await p.locator('#done').click();
    check('send: the balance is right afterwards', await shows(p, '$33.95'), await total(p));
    await p.locator('[data-do=send]').click();
    const places = await text(p, '#places');
    await p.locator('[data-do=to]').click();
    await p.locator('.chip[data-n="5"]').click();
    await p.locator('#see').click();
    await p.locator('#go:not([disabled])').waitFor();
    const again = await text(p);
    check('send: a place where money went before can be pressed and needs no explaining any more, and the last look says that it is one', /^전에 보낸 곳 0x1111…1111 .*· 20 USDT$/.test(places) && again.replace(/[^0-9a-fx]/g, '').includes(`0x${'1'.repeat(40)}`) && /전에도 이 주소로 보냈습니다\(/.test(again) && !/보낸 기록이 없습니다/.test(again), `${places.slice(0, 70)} -> ${again.slice(0, 200)}`);
    for (let i = 0; i < 2; i++) await p.locator('#back').click();
    // Out of a message from the other person, with what came along at its ends.
    await p.evaluate((x: string) => void (navigator.clipboard.readText = async () => ` ${x}\n`), theirs);
    const full = [await to.inputValue(), await text(p, '#paste')];
    await p.locator('#paste').click();
    check('send: with an address in the field, the button there empties it', full.join() === `0x${'1'.repeat(40)},지우기` && [await to.inputValue(), await text(p, '#paste')].join() === ',붙여넣기', full.join());
    await p.locator('#paste').click();
    check('send: one press takes the address from the clipboard', await until(async () => (await to.inputValue()) === theirs, 3_000), (await to.inputValue()).slice(0, 60));
    // An ordinary address is short, so the button stays under the finger, and there it means the opposite now.
    await to.fill('');
    await p.evaluate(() => void (navigator.clipboard.readText = async () => `0x${'2'.repeat(40)}`));
    await p.locator('#paste').dblclick();
    await pause(700);
    check('send: a second press in the same breath does not throw it out again', (await to.inputValue()) === `0x${'2'.repeat(40)}`, await to.inputValue());
    await to.fill(theirs);
    const field = await to.evaluate((f: HTMLTextAreaElement) => ({ cut: f.scrollHeight - f.clientHeight, free: document.getElementById('paste')!.getBoundingClientRect().top - (f.getBoundingClientRect().bottom - parseFloat(getComputedStyle(f).paddingBottom)) }));
    check('send: all of a long address can be read in its field, above the button', field.cut <= 1 && field.free >= -1, JSON.stringify(field));
    check('send: an AnomaPay account is said to stay hidden from strangers, but not from AnomaPay', /남에게 보이지 않습니다\. AnomaPay는 볼 수 있습니다/.test(await text(p, '#kind')) && !/피하세요/.test(await text(p, '#kind')), await text(p, '#kind'));
    // Whoever leaves the field has it measured once more, in the middle of the press on the button below.
    await p.setViewportSize({ width: 320, height: 568 });
    await p.locator('#next').click();
    check('send: on a small phone, where the page is scrolled, one press on "Next" is enough', await until(() => amount.isVisible(), 3_000));
    await p.setViewportSize({ width: 390, height: 844 });
    await p.locator('[data-key="5"]').click();
    await p.locator('#see').click();
    await p.locator('#go:not([disabled])').waitFor();
    // Nor is any place kept for it.
    await pause(500);
    const nobody = (await p.locator('#tell').innerHTML()).trim();
    await p.locator('#go').click();
    const closing = await until(async () => /^5 USDT 보내는 중 .*남이 보는 것 .*보낸 주소 0x\w{4}…\w{4} 받는 주소 \w{4}…\w{4} 금액 5 USDT$/.test(await text(p, '.making')), 10_000);
    const glasses = await p.locator('.making .closing .bar').count();
    const hidden5 = await placesOf(p);
    await p.getByText('보냈습니다').first().waitFor();
    const jump = moved(hidden5, await placesOf(p));
    check('send: while a hidden payment is on its way, the glass closes over who, to whom and how much', closing && glasses === 3, `${glasses} ${(await text(p)).slice(0, 160)}`);
    check('send: where a stranger can read nothing, nothing is said of how easily one could tell', nobody === '' && (await p.locator('[data-do=why]').count()) === 0, nobody);
    check('send: both receipts grow out of the wait, and nothing that is on both of them moves', !jumps && !jump, `${jumps} || ${jump}`);
    world.stages = [];
    check('send: the public page of a hidden payment names neither person nor amount', !/0x|5 USDT/.test(await text(p, '#page')) && /남에게 보이지 않습니다/.test(await text(p, '#said')), await text(p, '#page'));
    await p.locator('#done').click();
    await home(p);
    await settled(p);
    await p.locator('[data-do=send]').click();
    const both = await p.locator('[data-do=to]').evaluateAll((all: HTMLElement[]) => all.map((x) => x.dataset.with));
    check('send: of an AnomaPay account the phone has kept all of the address, so money can go there again', both.join() === `${theirs},0x${'1'.repeat(40)}`, both.map((x: string) => shortAddress(x)).join(' '));
    await p.locator('#back').click();
    await home(p);
    await p.locator('[data-do=records]').click();
    await p.locator('#list [data-do=record]').first().click();
    const kept = await text(p, '.sheet');
    check('records: a payment says what was sent, how much of it was the fee, and to whom', /^송금 남이 보는 것 BNB Chain 공개 기록 .*\d\d:\d\d 보낸 주소 받는 주소 금액 보낸 것 5\.05 USDT 수수료 포함 AnomaPay 수수료 0\.05 USDT 걸린 시간 .* 받는 주소 /.test(kept) && (await p.locator('.sheet #page .bar').count()) === 3 && kept.replace(/\s/g, '').includes(endsOf(theirs)), kept);
    await p.locator('#closesheet').click();
    await p.locator('.sheet').waitFor({ state: 'detached' });
    await p.locator('#list [data-do=record]').nth(1).click();
    await p.locator('.sheet .twice').waitFor();
    const [seen, sheet] = [await text(p, '.sheet .paper:not(.naked) .same'), await text(p, '.sheet')];
    check('records: one to an ordinary address is shown the way the public record shows it, without the fee, and all of the address stands below', /받는 주소 0x1111…1111 금액 20 USDT 처리한 곳 AnomaPay$/.test(seen) && /보통 봇이었다면 0x(?!1111)/.test(sheet) && /AnomaPay 수수료 0\.05 USDT/.test(sheet) && sheet.replace(/\s/g, '').includes(`0x${'1'.repeat(40)}`), sheet);
    await p.locator('#closesheet').click();
    check('send: the other person has the money', await shows(other, '$59.00'), await total(other));
    await other.locator('[data-do=records]').click();
    await listed(other);
    check('send: the other person finds it in their records, which only their phone can make', /입금 .*\+5 USDT/.test(await text(other, '#list')) && /이 폰이 내 열쇠로 만든/.test(await text(other)) && !/봇도/.test(await text(other)), (await text(other, '#list')).slice(0, 80));

    // BNB inside AnomaPay is the wrapped kind. It leaves as BNB, or on wish as what it is.
    const holds = newOne({ holds: [['WBNB', '0.1'], ['USDT', '50']] });
    const wrapped = await stage.phone(holds);
    await open(wrapped);
    await home(wrapped);
    const lastLook = async (address: string, coin: string, keys: string) => {
      await wrapped.locator('[data-do=send]').click();
      await wrapped.locator('#to').fill(address);
      await wrapped.locator('#next').click();
      await choose(wrapped, coin);
      for (const k of keys) await wrapped.locator(`[data-key="${k}"]`).click();
      await wrapped.locator('#see').click();
      await wrapped.locator('#go:not([disabled])').waitFor();
      const all = await text(wrapped);
      if (coin === 'WBNB' && !address.startsWith('4')) await shot(wrapped, 'send-wrapped');
      for (let i = 0; i < 3; i++) await goBack(wrapped);
      await home(wrapped);
      return all;
    };
    // Should AnomaPay not take such a payment, the way to send it as it is stays open.
    holds.noUnwrapping = true;
    await wrapped.locator('[data-do=send]').click();
    await wrapped.locator('#to').fill(`0x${'1'.repeat(40)}`);
    await wrapped.locator('#next').click();
    await choose(wrapped, 'WBNB');
    for (const k of '0.05') await wrapped.locator(`[data-key="${k}"]`).click();
    await wrapped.locator('#see').click();
    await wrapped.locator('#warn .note, #warn .remark, #warn > *').first().waitFor();
    const refused = [await text(wrapped), await wrapped.locator('#go:not([disabled])').count()] as const;
    await wrapped.locator('[data-do=other]').click();
    await wrapped.locator('#go:not([disabled])').waitFor();
    check('send: when AnomaPay does not take BNB that has to be unwrapped, it can still be sent as WBNB', /WBNB로 보내기/.test(refused[0]) && /0\.05 WBNB/.test(await text(wrapped)), `${refused.join(' | ')}`);
    holds.noUnwrapping = false;
    for (let i = 0; i < 3; i++) await goBack(wrapped);
    await home(wrapped);
    const outside = await lastLook(`0x${'1'.repeat(40)}`, 'WBNB', '0.05');
    const inside = await lastLook(theirs, 'WBNB', '0.05');
    check('send: to an ordinary address BNB arrives as BNB, and the last look says what an exchange may make of it; between AnomaPay accounts nothing of that is said', /받는 금액 수수료 포함 [\d.]+ 0\.05 BNB/.test(outside) && /거래소로는 보내지 마세요\. 스마트 컨트랙트가 보낸 BNB는.*WBNB로 보내기/.test(outside) && /받는 금액 수수료 포함 [\d.]+ 0\.05 BNB/.test(inside) && !/WBNB|거래소로는/.test(inside), `${outside.slice(0, 320)} -> ${inside.slice(0, 120)}`);
    await wrapped.locator('[data-do=send]').click();
    await wrapped.locator('#to').fill(`0x${'1'.repeat(40)}`);
    await wrapped.locator('#next').click();
    await choose(wrapped, 'WBNB');
    for (const k of '0.05') await wrapped.locator(`[data-key="${k}"]`).click();
    await wrapped.locator('#see').click();
    const turned: string[] = [];
    for (const way of ['WBNB로 보내기', 'BNB로 보내기']) {
      await wrapped.locator('#go:not([disabled])').waitFor();
      await wrapped.locator('[data-do=other]', { hasText: new RegExp(`^${way}$`) }).click();
      await wrapped.locator('#go:not([disabled])').waitFor();
      turned.push(await text(wrapped));
    }
    check('send: on wish it goes out as WBNB, with a warning, and as BNB again', /^WBNB 보내기 .*0\.05 WBNB/.test(turned[0]!) && /BNB가 아니라 WBNB로 도착합니다.*BNB로 보내기.*AnomaPay 수수료 [\d.]+ WBNB/.test(turned[0]!) && /^BNB 보내기/.test(turned[1]!) && /0\.05 BNB/.test(turned[1]!) && !/BNB가 아니라/.test(turned[1]!), turned.map((x) => x.slice(0, 200)).join(' -> '));
    await wrapped.locator('#go').click();
    await wrapped.getByText('보냈습니다').first().waitFor();
    const legs = holds.submitted.at(-1)!.body.resources.flatMap((r: any) => r.consumed?.witnessData?.GenericCallEphemeral?.calls ?? []);
    check('send: AnomaPay is told to unwrap it and to send all of it on', legs.length === 2 && legs[1].to === `0x${'1'.repeat(40)}` && String(legs[1].value) === '50000000000000000' && /0\.05 BNB/.test(await text(wrapped)), JSON.stringify(legs).slice(0, 300));
    await shot(wrapped, 'sent-bnb');
    await wrapped.locator('#done').click();
    await home(wrapped);
    const [cents, tens] = [await lastLook(theirs, 'USDT', '0.5'), await lastLook(theirs, 'USDT', '10')];
    check('send: a fee that eats a tenth of a small payment is worth a word, one of half a percent is not', /수수료가 보내는 금액의 10%입니다/.test(cents) && !/수수료가 보내는 금액의/.test(tens), cents.slice(0, 200));
  },

  async 'the first money in'() {
    const world = newOne({ holds: [] });
    const p = await stage.phone(world);
    await open(p);
    await p.locator('.empty h2', { hasText: '먼저 24개 단어를 적어 두세요' }).waitFor();
    check('home with nothing in it: one thing to do, practice as the other way, and no way to sell nothing', (await p.locator('.empty button').count()) === 2 && /24개 단어 적어 두기 가짜 돈으로 먼저 해 보기$/.test(await text(p, '.empty')) && (await p.locator('.acts').count()) === 0, await text(p, '#ways'));
    await shot(p, 'empty');
    await p.locator('#practise').click();
    await p.locator('.ribbon').waitFor();
    await p.locator('#eyes [data-at="1"]').click();
    await p.locator('[data-do=leave]').click();
    await p.locator('.empty .pill').first().waitFor();
    check('home: whoever leaves practice from the side of the others is back on their own side', (await p.locator('#eyes').getAttribute('data-at')) === '0' && (await p.locator('.ribbon').count()) === 0);
    // Whoever has an address can be sent money. So none is given out before there is a way back to it, wherever somebody asks.
    await p.locator('[data-do=settings]').click();
    await p.locator('[data-do=account]').click();
    await p.locator('#show').waitFor();
    const gate = await text(p);
    await goBack(p);
    await goBack(p);
    check('settings: the address of the account is not given out before the 24 words are written down', /먼저 24개 단어를 적으세요/.test(gate) && !/0x[0-9a-f]{4}/i.test(gate), gate);
    // The one step that comes next stands on the empty home screen, and it leads through the words to the address.
    const next = await text(p, '.empty');
    await p.locator('.empty .pill').first().click();
    await p.locator('#show').waitFor();
    check('deposit: in a browser the 24 words come first', /^먼저 24개 단어를 적어 두세요/.test(next) && (await p.locator('.qr').count()) === 0, `${next} | ${(await text(p)).slice(0, 120)}`);
    await proveWords(p);
    await p.locator('.qr svg').waitFor();
    const [table, first] = [await text(p, '#which'), await text(p, '#first')];
    check('deposit: which coin on which chain, as an exchange asks for it, and what cannot be moved from there, stands above the address', table === '코인 USDT 네트워크 BNB Chain (BEP20) 수수료용 BNB 조금, 한 번만 다른 코인이나 다른 네트워크로 온 돈은 이 앱에서 옮길 수 없습니다.' && (await p.locator('.where p').innerText()).length > 40, table);
    check('deposit: the first time it says below the address that little is enough, and that a little BNB has to come, too', /^처음 보낼 때 아주 적은 돈으로 시작하세요 .* BNB도 조금 보내세요 같은 주소로, 거래소에서 보낼 수 있는 가장 적은 양이면/.test(first), first);
    check('deposit: that it should rest, and from where to send it, is told before anything is sent', /얼마나 두었다가 거래할까요\? .*바로 거래하면 누가 했는지 남이 쉽게 알 수 있고.* 왜 거래소에서 보내나요\? .*남이 아는 지갑에서 보내면, 그 지갑이 돈을 넣은 것을 누구나 봅니다/.test(await text(p, '#then')), await text(p, '#then'));
    // Whoever only wants the address has it in the window, also where Telegram leaves less of it.
    const ends: Array<[number, number]> = [];
    for (const [width, height] of [[390, 690], [360, 640], [320, 568]] as const) {
      await p.setViewportSize({ width, height });
      await p.evaluate(() => scrollTo(0, 0));
      const copy = (await p.locator('#copy').boundingBox())!;
      ends.push([Math.round(copy.y + copy.height), height]);
    }
    await p.setViewportSize({ width: 390, height: 690 });
    check('deposit: the button that copies the address is there before anybody scrolls, on small phones, too', ends.every(([end, height]) => end <= height), ends.map((x) => x.join(' of ')).join(', '));
    // Money that goes to another address is gone. So whatever leads there is held against the key on this phone.
    const mine = addressesOf((await keyIn(p)).browser);
    // Read as a camera reads them, off the screen as it is drawn there.
    const pictures = [await readOff(p, '.qr')];
    const ways = [(await p.locator('.where p').innerText()).replace(/\s/g, ''), await copied(p, '#copy')];
    await p.locator('[data-do=second]').click();
    ways.push(await copied(p, '.sheet #copy'));
    await still(p);
    pictures.push(await readOff(p, '.sheet .qr'));
    await p.locator('#closesheet').click();
    await p.locator('.over').waitFor({ state: 'detached' });
    check('deposit: in letters, as a picture and when copied it is the address that the key on this phone opens', ways.join() === [mine.open, mine.open, mine.hidden].join() && pictures.join() === [mine.open, mine.hidden].join(), [...ways, ...pictures].join(' '));
    const about = () => [...new Set(world.requests.flatMap((r) => [...r.matchAll(/0x70a082310{24}([0-9a-f]{40})/gi)].map((m) => `0x${m[1]}`.toLowerCase())))].join(' ');
    check('deposit: the chain is asked what lies there, and about no other address', (await until(() => about() !== '')) && about() === mine.open.toLowerCase(), about());
    await shot(p, 'deposit');
    world.deposit = { token: usdt(3), gas: 0n, allowance: 0n };
    await p.locator('#state .note').waitFor();
    check('deposit: arrived money is noticed by itself; without gas it asks for a little BNB and offers no button', /3 USDT가 도착했습니다/.test(await text(p)) && /BNB도 조금 보내 주세요/.test(await text(p, '#state')) && (await p.locator('#move').count()) === 0, await text(p, '#state'));
    world.deposit.gas = 10n ** 15n;
    await p.locator('#move').waitFor();
    check('deposit: before moving it in, shows what others will see', /남이 보는 것 시각 승인한 직후 보낸 주소 0x/.test(await text(p, '#state')));
    check('deposit: how much it is stands in the head and on that page, and what it costs right above the button', (await text(p)).split('3 USDT').length === 3 && / AnomaPay 수수료 없음 네트워크 수수료 BNB 1센트쯤 걸리는 시간 1분쯤 승인하고 옮기기$/.test(await text(p)), await text(p));
    await shot(p, 'deposit-move');
    // Home says it first of all, and only once. Pressing it leads back to the button that moves it.
    await visit(p, web);
    const lying = await until(async () => (await text(p, '.empty h2')) === '3 USDT가 도착했습니다');
    check('home with money waiting outside: says that instead of being empty, once, and leads to moving it in', lying && !/도착했습니다/.test(await text(p, '#notices')) && !/비어 있습니다/.test(await text(p)) && (await text(p, '#fill')) === '비공개 계좌로 옮기기', await text(p));
    const spoken = await toldWhenCovered(p, '도착했습니다');
    check('home: nor is a screen reader told how much has arrived, when the amounts are covered in that moment', spoken === '', spoken);
    await p.locator('[data-do=cover]').click();
    await until(async () => (await text(p, '.empty h2')) === '3 USDT가 도착했습니다');
    await p.locator('#fill').click();
    // While AnomaPay is at work on it, there is still nothing in the account. Nobody has to put anything in now.
    world.outcome = 'pending';
    world.stages = Array(500).fill('proofGeneration');
    await p.locator('#move').click();
    await until(() => world.submitted.length === 1);
    check('deposit: while it goes in, nothing says that anybody is being hidden, for this step is public', (await until(async () => /숨은 기록으로 바꾸는 중/.test(await text(p, '#stage')))) && !/가리는/.test(await text(p)), await text(p));
    const coming = await text(p, '.making');
    check('deposit: while it goes in, the page that everybody gets of it is there already, with the own address and nothing under glass', /^3 USDT 옮기는 중 .*남이 보는 것 .*보낸 주소 0x\w{4}…\w{4} 받는 주소 AnomaPay 금액 3 USDT$/.test(coming) && (await p.locator('.making .bar').count()) === 0, coming);
    const before = await placesOf(p);
    await p.locator('#home').click();
    await p.locator('[data-do=job]').waitFor();
    check('home while the very first money is moved in: says so, and does not ask for money', /비공개 계좌로 옮기는 중/.test(await text(p, '#notices')) && !/비어 있습니다|도착했습니다/.test(await text(p)) && (await p.locator('.empty, #fill').count()) === 0, await text(p));
    await p.locator('[data-do=job]').click();
    world.stages = [];
    world.outcome = 'completed';
    await p.locator('#stood').waitFor({ timeout: 60_000 });
    const jumps = moved(before, await placesOf(p));
    check('deposit: the receipt grows out of the wait, and nothing that is on both of them moves', !jumps, jumps);
    const approval = world.rawSent[0] ? parseTransaction(world.rawSent[0]) : undefined;
    const contract = chain.tokens.find((x) => x.symbol === 'USDT')!.address;
    check('deposit: one permission to the USDT contract, then one request', world.rawSent.length === 1 && approval?.to?.toLowerCase() === contract.toLowerCase() && approval.chainId === 56 && world.submitted.length === 1);
    check('deposit: the receipt says that this step was public and cost no fee', /3 USDT가 비공개 계좌에 들어갔습니다 AnomaPay 수수료 없음 · \d+초/.test(await text(p)) && /다음 거래부터는 주소가 남지 않습니다/.test(await text(p, '#said')) && /누군지 남이 쉽게 알 수 있음 \$1 \$2 오래 둘수록 잘 숨음$/.test(await text(p, '#stood')), await text(p));
    await p.locator('#done').click();
    check('deposit: the money is in the hidden account', await shows(p, '$3.00'), await total(p));
    // A later deposit needs no permission any more.
    world.deposit.token = usdt(5);
    await visit(p, `${web}?screen=deposit`);
    await p.locator('#move').click();
    await p.locator('#stood').waitFor({ timeout: 60_000 });
    check('deposit: a later one sends no second permission', world.rawSent.length === 1 && world.submitted.length === 2);
    await p.locator('[data-do=stand]').click();
    const askedNow = await text(p, '.sheet');
    check('deposit: from there one press leads to why a trade now would be easy to link, and to how to hide better', /^지금 거래하면 얼마나 잘 숨을까요\? 지금 거래하면 누가 했는지 남이 쉽게 알 수 있습니다\. .*더 잘 숨는 법$/.test(askedNow), askedNow);
    await p.locator('#closesheet').click();
    await p.locator('.over').waitFor({ state: 'detached' });
    await p.locator('#done').click();
    check('deposit: both are there', await shows(p, '$8.00'), await total(p));
    await p.locator('[data-do=settings]').click();
    await p.locator('[data-do=account]').click();
    const told = [(await p.locator('.sheet .long').innerText()).replace(/\s/g, ''), await copied(p, '#copy')];
    await p.locator('#closesheet').click();
    await p.locator('.over').waitFor({ state: 'detached' });
    check('settings: the address of the account, shown and copied, is the one that the key on this phone opens', told.join() === [mine.hidden, mine.hidden].join(), told.join(' '));
    await manage(p);
    await p.locator('[data-do=rescue]').click();
    await p.locator('.sheet #showkey').click();
    const spare = (await p.locator('.sheet .long').innerText()).trim();
    const beside = await text(p, '.sheet');
    await p.locator('#closesheet').click();
    await p.locator('.over').waitFor({ state: 'detached' });
    check('settings: the key that is shown for another wallet opens the deposit address there, and next to it stands what it can do', privateKeyToAddress(spare) === mine.open && /이 열쇠를 가진 사람은 이 주소의 돈을 가져갈 수 있습니다\. 아무에게도 보내지 마세요\. 열쇠 복사$/.test(beside), beside.replace(spare, 'THE KEY'));
    await goBack(p);
    await p.locator('[data-do=manage]').waitFor();
    await goBack(p);
    await home(p);

    // One more, and home while AnomaPay is at work on it: what is being moved in is not announced as something still to be moved.
    world.deposit.token = usdt(7);
    world.outcome = 'pending';
    await visit(p, `${web}?screen=deposit`);
    await p.locator('#move').click();
    await until(() => world.submitted.length === 3);
    // Home asks a node about the address then. Its answer comes when everything is over, and tells of the time before.
    let answer!: () => void;
    const late = new Promise<void>((ok) => (answer = ok));
    let asked = 0;
    await p.route(/^https:\/\/bsc-(rpc|dataseed)/, async (r: any) => (/"eth_call"/.test(r.request().postData() ?? '') && !asked++ ? await late : undefined, r.fallback()));
    await p.locator('#home').click();
    await p.locator('[data-do=job]').waitFor();
    await until(() => asked > 0);
    const began = Date.now();
    const meanwhile = await text(p, '#notices');
    world.outcome = 'completed';
    await shows(p, '$15.00');
    world.deposit.token = usdt(7);
    const held = Date.now() - began;
    answer();
    await pause(1500);
    world.deposit.token = 0n;
    const after = await text(p, '#notices');
    check('deposit: home does not say that something has arrived while it is moved in, nor afterwards because of a late answer', held < 5000 && /옮기는 중/.test(meanwhile) && !/도착했습니다/.test(meanwhile + after), `${meanwhile} | ${after} | answer after ${held} ms`);

    // Whoever has looked at the address is told at home when money comes. This account is not empty, so nobody asks a node about it otherwise.
    await visit(p, `${web}?screen=deposit`);
    await p.locator('.qr svg').waitFor();
    await until(async () => /아직 도착한 돈이 없습니다/.test(await text(p, '#looking')));
    const warned = `${await text(p, '#which')} ${await text(p, '#first')}`;
    check('deposit: once the permission is there, nobody is told to send BNB as well', /코인 USDT/.test(warned) && !/수수료|BNB도/.test(warned), warned);
    world.deposit.token = usdt(9);
    await visit(p, web);
    const come = await until(async () => /9 USDT가 도착했습니다/.test(await text(p, '#notices')));
    check('deposit: home says that money has come, once somebody has looked at the address', come, await text(p, '#notices'));
    world.outcome = 'pending';
    await p.locator('#notices [data-do=deposit]').click();
    await p.locator('#move').click();
    await until(() => world.submitted.length === 4);
    await p.locator('#home').click();
    await p.locator('[data-do=job]').waitFor();
    const under = await text(p, '#notices');
    check('deposit: and no longer calls for the next step while that very step is under way', /옮기는 중/.test(under) && !/도착했습니다/.test(under), under);
    world.outcome = 'completed';
    await shows(p, '$24.00');

    // Somebody who has been here before and has sent everything out needs no practice, and is not greeted like a newcomer.
    const former = await stage.phone(newOne({ holds: [], past: [{ kind: 'in', at: Date.now() - 6 * DAY, got: { symbol: 'USDT', amount: 80 } }, { kind: 'out', at: Date.now() - DAY, paid: { symbol: 'USDT', amount: 80 } }] }));
    await open(former);
    await until(async () => (await text(former, '.empty')) === '지금은 비어 있습니다 돈을 다시 넣기 전에 24개 단어를 적어 두세요. 24개 단어 적어 두기');
    const unwritten = await text(former, '.empty');
    await wordsNoted(former);
    await visit(former);
    const says = async () => (await former.locator('.empty').count()) === 1 && (await text(former, '.empty')) === '지금은 비어 있습니다 USDT를 넣으면 다시 거래할 수 있습니다. 입금하기';
    check('home of somebody who has sent everything out and never wrote the words down: that comes first now, and nothing speaks of a first coin', unwritten === '지금은 비어 있습니다 돈을 다시 넣기 전에 24개 단어를 적어 두세요. 24개 단어 적어 두기', unwritten);
    check('home of somebody who has sent everything out: it says so, and there is one way on', (await until(says)) && /최근 거래/.test(await text(former)), await text(former));
    // What the phone notes of such an account. The stand-in for AnomaPay knows only its steps, and not the record that was used up.
    await former.evaluate(() => localStorage.setItem(Object.keys(localStorage).find((k) => k.startsWith('seen-v1-'))!, '{"made":1,"used":1}'));
    const letGo = await heldBack(former);
    await visit(former);
    await former.locator('.homebar').waitFor();
    check('home of somebody who has sent everything out: the next time it says so before anybody has answered', (await says()) && !/최근 거래/.test(await text(former)), await text(former));
    letGo();
  },

  async 'money that somebody has only invented'() {
    // Anybody may write a record for this account that reads like any sum. What makes it money is that AnomaPay's contract has made it.
    const ID = 7979;
    const world = newOne({ holds: [['USDT', '25']], past: [{ kind: 'in', at: Date.now() - 9 * DAY, got: { symbol: 'USDT', amount: 25 } }] });
    const p = await stage.phone(world);
    await open(p, `${web}?screen=create${signedIn(ID)}`);
    await until(() => Boolean(store.user(ID).account));
    await shows(p, '$25.00');
    await stage.look(ID, world);
    turnPage(ID);
    const { hidden } = addressesOf(keyOf(await keyIn(p)));
    await world.records.invent(hidden, 'USDT', '500', Date.now() - 60_000);
    await visit(p, `${web}?${signedIn(ID)}`);
    const warned = await until(async () => /가짜 입금 기록이 있습니다: 500 USDT BNB Chain에는 그런 돈이 들어온 적이 없어서/.test(await notices(p)));
    check('a payment that somebody has only invented: it is not in the balance, and home says so', warned && (await total(p)) === '$25.00' && !/500/.test(await text(p, '#latest')), `${await total(p)} | ${await notices(p)}`);
    await shot(p, 'invented');
    const news = await stage.look(ID, world);
    check('a payment that somebody has only invented: the bot does not tell of any money', news.length === 0 && said(ID).length === 0 && store.user(ID).cash === 25, flat(news));
    await price(p, 'buy', 'PEPE', '20');
    await p.locator('#approve').click();
    await p.locator('.gotten ~ .twice').waitFor({ timeout: 60_000 });
    check('a payment that somebody has only invented: nothing of it goes into a trade, so the trade goes through', world.submitted.length === 1 && !world.errors.length, world.errors.join(' | '));
  },

  async 'the same payment once more, after the line broke'() {
    // Two records, of 60 and 50. Whatever becomes of the first payment, a second one just like it must not go out on top of it.
    const TO = `0x${'1'.repeat(40)}`;
    const holds: Array<[string, string]> = [['USDT', '60'], ['USDT', '50']];
    const past = [{ kind: 'in' as const, at: Date.now() - 40 * DAY, got: { symbol: 'USDT', amount: 110 } }];
    /** Sends 40, and the line breaks while it is handed over. Then the same again, from the screen that waits. */
    const twice = async (world: World) => {
      const p = await stage.phone(world);
      await open(p);
      await home(p);
      await p.locator('[data-do=send]').click();
      await p.locator('#to').fill(TO);
      await p.locator('#next').click();
      for (const k of '40') await p.locator(`[data-key="${k}"]`).click();
      await p.locator('#see').click();
      world.cut = 'broken';
      await p.locator('#go.go:not([disabled])').click();
      await p.getByText('결과를 기다리는 중').waitFor();
      world.cut = false;
      // The browser writes about a broken line, and that is no error of the app.
      world.errors.splice(0);
      return p;
    };
    const world = newOne({ holds, past });
    const p = await twice(world);
    check('a payment whose outcome nobody knows: it may be made again, and it says why that is safe', /같은 송금을 다시 보내도 됩니다\. 둘이 같은 돈을 쓰기 때문에 하나만 나갈 수 있습니다/.test(await text(p)) && !/다시 하지 마세요/.test(await text(p)), await text(p));
    await shot(p, 'repeat-offered');
    await p.locator('#repeat').click();
    await p.locator('#go.go:not([disabled])').waitFor();
    const look = await text(p);
    check('the same payment once more: the last look shows the same address and amount, and that only one of the two can go out', /20|40 USDT/.test(look) && look.replace(/[^0-9a-fx]/g, '').includes(TO) && /다시 보내도 됩니다\. 둘이 같은 돈을 쓰기 때문에 하나만 나갈 수 있습니다/.test(await text(p, '#warn')), look);
    // AnomaPay has got the first one after all, and does not take a second one with the same record.
    await p.locator('#go').click();
    await p.getByText('이번 것은 나가지 않았습니다').waitFor();
    check('the same payment once more: turned down, it does not call the money safe, for the first one may still go out', world.submitted.length === 1 && !/돈은 그대로 있습니다/.test(await text(p)) && /둘 다 나가는 일은 없습니다/.test(await text(p)), await text(p));
    world.errors.splice(0);
    await p.locator('#home').click();
    goThrough(world);
    check('the same payment once more: the first one goes out after all, and the money has left once', await shows(p, '$69.95'), await total(p));

    // This time the first one never got there. The second one goes out, and nothing is left to wait for.
    const lost = newOne({ holds, past });
    const q = await twice(lost);
    lost.submitted.splice(0);
    await q.locator('#repeat').click();
    await q.locator('#go.go:not([disabled])').click();
    await q.getByText('보냈습니다').first().waitFor({ timeout: 60_000 });
    await q.locator('#done').click();
    check('the same payment once more: where the first one was lost, it goes out, and nothing is left open', (await shows(q, '$69.95')) && lost.submitted.length === 1 && (await settled(q)) && !/결과를 기다리는 중/.test(await notices(q)), `${await total(q)} | ${await notices(q)}`);

    // And this time the first one goes through while the last look at the second one is on its way.
    const through = newOne({ holds, past });
    const r = await twice(through);
    through.unread = true;
    await r.locator('#repeat').click();
    await r.locator('#go:not([disabled])', { hasText: '다시' }).waitFor();
    goThrough(through);
    through.unread = false;
    through.errors.splice(0);
    await r.locator('#go').click();
    await r.getByText('이미 나갔습니다').waitFor();
    check('the same payment once more: where the first one is through, it says so, and no second one is made ready', /돈은 한 번만 나갔습니다/.test(await text(r)) && (await r.locator('#go').count()) === 0 && through.submitted.length === 1, await text(r));
    await shot(r, 'repeat-gone');
    await r.locator('#home').click();
    check('the same payment once more: and the account shows one payment, with nothing left open', (await shows(r, '$69.95')) && (await settled(r)) && !/결과를 기다리는 중/.test(await notices(r)), `${await total(r)} | ${await notices(r)}`);
  },

  async 'a part of the app that does not load'() {
    const world = newOne({ holds: [['USDT', '25']] });
    const p = await stage.phone(world);
    await open(p);
    await shows(p, '$25.00');
    const { browser: kept } = await keyIn(p);
    // Without its calculating part the app cannot open an account. It must not look as if there had never been one.
    await p.route(/\.wasm$/, (r: any) => r.abort());
    await p.reload();
    await p.locator('#again').waitFor();
    check('a part of the app does not load: it says that the account cannot be opened now and that the key is safe, and offers no new account', /지금은 계좌를 열 수 없습니다/.test(await text(p)) && /열쇠는 이 폰에 안전하게 있습니다/.test(await text(p)) && (await p.locator('#open').count()) === 0 && (await keyIn(p)).browser === kept, await text(p));
    await shot(p, 'not-loaded');
    await p.unroute(/\.wasm$/);
    await p.locator('#again').click();
    await shows(p, '$25.00');
    check('a part of the app does not load: one press tries again, and the account is there', (await keyIn(p)).browser === kept);

    // Inside Telegram the key may lie in Telegram's own storage. Without its script nobody can say whether there is one.
    const script = 'https://telegram.org/js/telegram-web-app.js';
    const inside = newOne();
    const q = await stage.phone(inside);
    await q.route(script, (r: any) => r.abort());
    await visit(q, `${web}${signedIn(8989)}`);
    await q.locator('#again').waitFor();
    check('Telegram\'s script does not come: it says what is missing, promises nobody an account, offers no new one, and one press tries again', /지금은 앱을 열 수 없습니다.*telegram\.org를 막는.*계좌가 있다면/s.test(await text(q)) && (await q.locator('#open, #try').count()) === 0, await text(q));
    await q.unroute(script);
    await q.locator('#again').click();
    await q.locator('#open').waitFor();
    // Not even the app itself comes. There are no words yet in any language, but a button that loads it again.
    const bare = newOne();
    const b = await stage.phone(bare);
    await b.route('**/src/main.ts*', (r: any) => r.abort());
    await b.goto(web);
    await b.locator('.splash.stuck .pill').waitFor();
    await b.unroute('**/src/main.ts*');
    await b.locator('.splash.stuck .pill').click();
    check('the app itself does not come: a button loads it again, and it is there', await until(async () => (await b.locator('#open').count()) === 1), await text(b));
    bare.errors.splice(0);
    // A browser that cannot read the app, or that has no WebAssembly, as an iPhone in Lockdown Mode: there it is no use to load it again.
    const old = newOne();
    const o = await stage.phone(old);
    await o.route('**/src/main.ts*', (r: any) => r.fulfill({ contentType: 'text/javascript', body: 'const (' }));
    await o.goto(web);
    await o.locator('.splash.old').waitFor();
    const tooOld = await text(o);
    await o.unroute('**/src/main.ts*');
    await o.addInitScript({ content: 'delete globalThis.WebAssembly;' });
    await visit(o);
    await o.locator('.splash.old').waitFor();
    check('a browser that is too old, or has a part switched off: it says so and what helps, and nothing of the connection', [tooOld, await text(o)].every((x) => /너무 오래됐거나 기능 일부가 꺼져/.test(x) && /iOS 16\.4/.test(x) && !/인터넷/.test(x)) && (await o.locator('.splash button').count()) === 0, tooOld);
    // The browser complains about what was taken from it here.
    for (const w of [world, inside]) w.errors.splice(0, Infinity, ...w.errors.filter((e) => !/ERR_FAILED/.test(e)));
    // Firefox only tells where something was noted, and not what.
    old.errors.splice(0, Infinity, ...old.errors.filter((e) => !/SyntaxError|WebAssembly|\/start\.ts:/.test(e)));
  },

  async 'the newest iPhones'() {
    // What is written for them holds marks for the browser. Wherever one of them can be read, `shot` finds it.
    for (const lang of ['ko', 'en'] as const) {
      const p = await stage.phone(newOne(), { lang, tearing: true });
      const look = (name: string) => shot(p, `iphones-${lang}-${name}`);
      await open(p);
      await home(p);
      await look('home');
      const held = await p.evaluate("document.querySelector('.screen').innerHTML.includes('<!---->')");
      await p.locator('#eyes [data-at="1"]').click();
      await p.locator('#eye > *').first().waitFor();
      await look('others');
      await p.locator('#eyes [data-at="0"]').click();
      await price(p, 'buy', 'PEPE', '5');
      await look('review');
      await p.locator('#approve').click();
      await p.locator('.gotten ~ .twice').waitFor();
      await look('receipt');
      await p.locator('#done').click();
      await home(p);
      for (const [name, there] of [['deposit', '.qr svg, #show'], ['records', '[data-do=record]'], ['backup', '#show']] as const) {
        await visit(p, `${web}?screen=${name}`);
        await p.locator(there).first().waitFor();
        await look(name);
      }
      await visit(p, web);
      await home(p);
      await p.locator('[data-do=settings]').click();
      await p.locator('[data-do=account]').waitFor();
      await look('settings');
      check(`${lang}: written as for the newest iPhones, numbers are held together, and nothing of what holds them can be read`, held && !/<!--/.test(await text(p, 'body')));
    }
  },

  async 'on an iPhone'() {
    // What Safari does otherwise, and with it every app there that shows a page, see walk/iphone.ts.
    const KEYS = 336;
    const p = await stage.phone(newOne(), { iphone: true, height: 690 });
    await open(p);
    await shows(p, '$54.00');
    check('on an iPhone: the page listens to touches, or no button would look pressed there', (await p.evaluate('__listens.join()')).includes('touchstart'), await p.evaluate('__listens.join()'));

    // A sheet: what lies below it stays where it is, and whoever has opened it is back there afterwards.
    const at = () => p.evaluate(() => Math.round(scrollY));
    const push = async () => (await p.mouse.move(195, 40), await p.mouse.wheel(0, -120));
    await p.evaluate(() => scrollTo(0, 240));
    // Pressed where it lies, once it has come to rest. A locator would scroll the page first to where it likes it, now and then to its top.
    const place = async () => Math.round((await p.locator('[data-do=coin]').first().boundingBox())!.y);
    await until(async () => (await place()) === (await pause(300), await place()));
    await p.mouse.click(195, (await place()) + 20);
    await p.locator('.sheet').waitFor();
    const lies = await at();
    await push();
    await pause(600);
    const below = await at();
    await p.locator('#closesheet').click();
    await p.locator('.over').waitFor({ state: 'detached' });
    const back = await p.evaluate(() => (document.activeElement as HTMLElement).dataset.do ?? document.activeElement!.localName);
    await push();
    const free = await until(async () => (await at()) < lies, 5_000);
    check('on an iPhone: a sheet that is closed again leads back to the button that has opened it, and not to the top of the screen', back === 'coin', back);
    check('a sheet: pushed at, the page below it does not move, and afterwards it does', lies > 0 && below === lies && free, `${lies}, ${below}, ${await at()}`);

    // Some iPhones end a line after any mark, also within "1,000,000", see `cut` in marks.ts. So on every width that a phone may have.
    const torn: string[] = [];
    const onAllWidths = async (where: string) => {
      for (let width = 320; width <= 430; width += 5) {
        await p.setViewportSize({ width, height: 690 });
        torn.push(...(await measure(p, false)).filter((x) => /^(torn|parted)/.test(x)).map((x) => `${where} at ${width}: ${x}`));
      }
      await p.setViewportSize({ width: 390, height: 690 });
    };
    await throughOthers(p);
    await onAllWidths('what others see');
    await visit(p);
    await p.locator('[data-do=buy]').click();
    await p.locator('.chip[data-n="10"]').click();
    await p.locator('#see').click();
    await p.locator('#approve:not([disabled])').waitFor();
    await onAllWidths('the last look');
    check('on an iPhone: a number stays in one piece, and so does what Korean adds to a word, on every width of a phone', !torn.length, torn.join(' ; '));

    // The keyboard lies over the lower half of the window, and nothing but `visualViewport` says so.
    const keyboard = (up: boolean) => p.evaluate((px: number) => (window as any).__keyboard(px), up ? KEYS : 0);
    const clear = (what: string) => p.locator(what).last().evaluate((e: Element, keys: number) => Math.round(innerHeight - keys - e.getBoundingClientRect().bottom), KEYS);
    await visit(p);
    await p.locator('[data-do=send]').click();
    await p.locator('#to').click();
    await keyboard(true);
    await p.locator('#to').fill('0x1111');
    await shot(p, 'keyboard-send');
    const partly = await p.evaluate(() => document.activeElement!.id);
    await p.locator('#to').fill('0x1111111111111111111111111111111111111111');
    await until(() => p.evaluate(() => !document.documentElement.hasAttribute('data-keys')));
    const said = await p.locator('#kind .fact').last().evaluate((e: Element) => innerHeight - e.getBoundingClientRect().bottom);
    check('on an iPhone: with a whole address in the field the keyboard goes by itself, and what that address means can be read', partly === 'to' && said > 0 && (await clear('#next')) < 0, `${partly}, ${Math.round(said)}`);
    await p.locator('#back').click();
    await p.locator('[data-do=buy]').click();
    await p.locator('#pick').click();
    await p.locator('#find').click();
    await keyboard(true);
    await shot(p, 'keyboard-find');
    // To the very end of the list.
    await p.locator('.sheet [data-do=choose]').last().scrollIntoViewIfNeeded();
    const last = await clear('.sheet [data-do=choose]');
    check('on an iPhone: with the keyboard up, the last coin of the list can still be reached', last >= 0, String(last));
    await keyboard(false);
    // The smallest one that is still sold, with its own keyboard.
    const [low, SMALL] = [560, 260];
    const q = await stage.phone(newOne(), { iphone: true, width: 375, height: low });
    await visit(q);
    await q.locator('#words').click();
    // Always the same ones: of all orders of 24 words, one in 256 fits together by chance.
    const right = seedToWords(Uint8Array.from({ length: 32 }, (_, i) => 7 * i + 1)).split(' ');
    await q.locator('textarea#words').click();
    await q.evaluate((px: number) => (window as any).__keyboard(px), SMALL);
    // The right words, but the first two in each other's place: only the last look at all of them can tell.
    const wrong = [right[1], right[0], ...right.slice(2)];
    await q.locator('textarea#words').fill(`${wrong.slice(0, 23).join(' ')} des`);
    await shot(q, 'keyboard-words');
    const words = await q.locator('#near .chip').evaluateAll((all: Element[], keys: number) => all.map((e) => {
      const { left, bottom, width } = e.getBoundingClientRect();
      return bottom <= innerHeight - keys && document.elementFromPoint(left + width / 2, bottom - 4) === e ? 'free' : 'covered';
    }), SMALL);
    check('on an iPhone: with the keyboard up, the words that are proposed can be pressed, also behind 23 others', words.join() === 'free,free,free', words.join());
    await q.locator('textarea#words').fill(wrong.join(' '));
    const go = await q.locator('#go').evaluate((e: Element, keys: number) => Math.round(innerHeight - keys - e.getBoundingClientRect().bottom), SMALL);
    const still = await q.evaluate(() => document.activeElement!.id);
    check('on an iPhone: 24 words that do not fit together: the keyboard stays, and the button stands right above it', go >= 0 && go < 40 && still === 'words', `${go}, ${still}`);
    await q.locator('textarea#words').fill(right.join(' '));
    check('and when they do fit, the keyboard goes by itself', await until(() => q.evaluate(() => !document.documentElement.hasAttribute('data-keys')), 3_000));
  },

  async 'opened from the home screen of an iPhone'() {
    // Since iOS 26 every page that is put there is an app of its own, and what Safari has stored for that page is not in it.
    const world = newOne();
    const there = await stage.phone(world);
    await open(there);
    const key = (await keyIn(there)).browser;
    const apart = async (look: object) => {
      const p = await stage.phone(world, look);
      await p.addInitScript(() => void Object.defineProperty(navigator, 'standalone', { value: true }));
      await visit(p);
      await p.locator('#words').waitFor();
      return p;
    };
    const p = await apart({});
    const said = await text(p);
    check('on the home screen: whoever misses their account hears first where it is, and how it opens here as well', /사파리에 만든 계좌가 있나요\? 홈 화면에 둔 앱은 사파리와 저장소가 따로입니다\. 그 계좌는 사파리에 그대로 있습니다\. .* 사파리 내 계좌 24개 단어 이 앱 아직 없음 .*24개 단어로 되찾기 새 계좌 만들기 가짜 돈으로 해 보기/.test(said), said.slice(0, 200));
    await shot(p, 'home-screen');
    await p.locator('#words').click();
    await p.locator('textarea#words').fill(wordsOf(key));
    await p.locator('#go').click();
    await p.locator('#home').click();
    await home(p);
    check('on the home screen: and with its 24 words it does', (await keyIn(p)).browser === key && (await shows(p, '$54.00')), await total(p));
    await visit(p);
    await home(p);
    check('on the home screen: from then on it opens there by itself', await shows(p, '$54.00'));
    const small = await apart({ lang: 'en', dark: true, width: 320, height: 568 });
    await shot(small, 'small-home-screen');
    check('on the home screen: in English, too', /^AnomaEASY 한국어 Do you have an account in Safari\? An app on the home screen keeps its things apart from Safari\./.test(await text(small)), (await text(small)).slice(0, 160));
    await small.locator('#open').click();
    await small.locator('#later').waitFor();
    check('on the home screen: whoever has none opens one there', !!(await keyIn(small)).browser && (await keyIn(small)).browser !== key);
  },

  async 'the keyboard inside Telegram'() {
    // Telegram makes room for it, and nowhere does it say how: the keyboard may lie over the page, Telegram may tell the page of a lower
    // height, or make the page itself lower, with a word or without one. Whatever it does, the keyboard must be taken off once and not twice.
    const [HIGH, KEYS] = [740, 336];
    const WAYS = {
      'over the page': async (p: any) => void (await p.evaluate((px: number) => (window as any).__keyboard(px), KEYS)),
      'over the page, and Telegram says so': async (p: any) => void (await p.evaluate(([px, left]: number[]) => ((window as any).__telegram.high(left), (window as any).__keyboard(px)), [KEYS, HIGH - KEYS])),
      'the page is made lower a moment later': async (p: any) => {
        await p.evaluate((px: number) => (window as any).__keyboard(px), KEYS);
        await pause(60);
        await p.evaluate((left: number) => ((window as any).__telegram.high(left), (window as any).__keyboard(0)), HIGH - KEYS);
        await p.setViewportSize({ width: 390, height: HIGH - KEYS });
      },
      'the page is made lower, and nobody says so': async (p: any) => void (await p.setViewportSize({ width: 390, height: HIGH - KEYS })),
    };
    let id = 9310;
    // Which window has a keyboard of its own shows by its finger, and WebKit has none here.
    for (const [way, up] of Object.entries(WAYS).slice(0, inWebkit ? 2 : undefined)) {
      const p = await stage.phone(newOne(), { iphone: true, height: HIGH, lang: 'en' });
      await visit(p, `${web}?screen=create${signedIn(id++, 'en', '9.6')}`);
      await p.locator('#open').click();
      await notNow(p);
      await p.locator('[data-do=coin]').first().waitFor();
      await p.locator('[data-do=buy]').click();
      await p.locator('#pick').click();
      await p.locator('#find').click();
      await up(p);
      await p.locator('#find').fill('e');
      const seen = () => p.evaluate((left: number) => {
        const top = document.querySelector('.sheet .stays')!.getBoundingClientRect().bottom;
        const [edge, shut, field] = ['.sheet', '#closesheet', '.find'].map((x) => document.querySelector(x)!.getBoundingClientRect());
        const rows = [...document.querySelectorAll('.sheet [data-do=choose]')].map((e) => e.getBoundingClientRect());
        return { rows: rows.filter((r) => r.top >= top - 1 && r.bottom <= left).length, top: Math.round(edge.top), gap: Math.round(left - edge.bottom), apart: Math.round(shut.left - field.right) };
      }, HIGH - KEYS);
      await until(async () => (await seen()).rows >= 3, 3_000);
      await shot(p, `keyboard-in-telegram-${id - 9310}`);
      const { rows, top, gap, apart } = await seen();
      check(`the keyboard inside Telegram, ${way}: three coins and more stand above it, right below the field`, rows >= 3 && top >= 30 && top <= 60 && Math.abs(gap) <= 1 && apart >= 0, JSON.stringify({ rows, top, gap, apart }));
    }

    if (inWebkit) return;
    // Where the page itself is lower, too, as on Android, the keyboard goes once an address is whole, and the button for the next step is in sight above it.
    const p = await stage.phone(newOne(), { height: HIGH, lang: 'en' });
    await visit(p, `${web}?screen=create${signedIn(id++, 'en', '9.6')}`);
    await p.locator('#open').click();
    await notNow(p);
    await p.locator('[data-do=coin]').first().waitFor();
    await p.locator('[data-do=send]').click();
    await p.locator('#to').click();
    await p.setViewportSize({ width: 390, height: HIGH - KEYS });
    await p.locator('#to').fill('0x1111');
    const typing = await p.evaluate(() => document.activeElement!.id);
    await p.locator('#to').fill('0x1111111111111111111111111111111111111111');
    const goes = await until(() => p.evaluate(() => document.activeElement!.id !== 'to'), 3_000);
    const next = await p.locator('#next').evaluate((e: Element) => Math.round(innerHeight - e.getBoundingClientRect().bottom));
    check('a phone that makes the page lower for its keyboard: it goes by itself once the address is whole', typing === 'to' && goes, `${typing}, ${goes}`);
    check('a phone that makes the page lower for its keyboard: the button for the next step is in sight above it', next >= 0, String(next));

    // Letters below 16 pixels in a field make an iPhone enlarge the whole page. Whoever has set small text has such ones everywhere else.
    await p.addStyleTag({ content: ':root { font-size: 14px !important; }' });
    const [small, field] = await p.evaluate(() => [document.querySelector('#to')!.parentElement!, document.querySelector('#to')!].map((e) => parseFloat(getComputedStyle(e).fontSize)));
    check('small text on the phone: what is typed stays large enough for the page not to jump', small < 16 && field >= 16, `${small}, ${field}`);
  },

  async 'a phone whose clock is wrong'() {
    // The permission to take a deposit is good for half an hour, that for a trade for a minute. AnomaPay's stand-in looks at the true time.
    const time = () => new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit' }).format(new Date());
    for (const [hours, which, id] of [[-3, 'three hours behind', 8484], [5, 'five hours ahead', 8585]] as const) {
      const world = newOne({ holds: [] });
      const p = await stage.phone(world, { clock: hours * 3600_000 });
      await visit(p);
      await p.locator('#open').click();
      world.deposit = { token: usdt(20), gas: 0n, allowance: usdt(1000) };
      await proveWords(p);
      await p.locator('#move').click();
      await p.locator('#stood').waitFor({ timeout: 60_000 });
      check(`a clock ${which}: money can be moved in`, world.submitted.length === 1 && /20 USDT가 비공개 계좌에 들어갔습니다/.test(await text(p)), (await text(p)).slice(0, 90));
      await p.locator('#done').click();
      await shows(p, '$20.00');
      await settled(p);
      await price(p, 'buy', 'PEPE', '5');
      const tells = await text(p, '#tell');
      await p.locator('#approve').click();
      await p.locator('.gotten ~ .twice').waitFor({ timeout: 60_000 });
      check(`a clock ${which}: a price that just came is new, and the trade goes through with it`, world.submitted.length === 2 && world.asked.quotes === 1 && /PEPE 샀습니다/.test(await text(p)), `${world.asked.quotes} prices asked`);
      const around = [time()];
      await p.locator('#done').click();
      await home(p);
      await p.locator('[data-do=records]').click();
      await listed(p);
      around.push(time(), new Date(Date.now() - 60_000).toLocaleTimeString('en-GB', { timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit' }));
      const row = await text(p);
      // On the phone that is behind, it may still be yesterday.
      check(`a clock ${which}: day and time of a record are the true ones`, (/오늘/.test(row) || around.includes('00:00')) && around.some((x) => row.includes(x)), `${row.slice(40, 130)} | ${around.join(' ')}`);
      check(`a clock ${which}: how soon this trade comes after the deposit is judged by the true time`, /누군지 남이 쉽게 알 수 있습니다\. 돈이 들어간 지 \d분밖에 안 됐습니다/.test(tells), tells);

      // An order from the chat is good for some minutes, and the phone counts them.
      const chat = newOne();
      const t = await stage.phone(chat, { clock: hours * 3600_000 });
      await open(t, `${web}?screen=create${signedIn(id)}`);
      await stage.look(id, chat);
      await visit(t, (await ordered(id, '페페 3달러 사')).open);
      await t.locator('#approve:not([disabled])').click();
      await t.locator('.gotten ~ .twice').waitFor({ timeout: 60_000 });
      check(`a clock ${which}: an order from the chat can be approved in the time the bot gives it`, chat.submitted.length === 1 && (await until(() => bought(store.user(id)) === 3)), (await text(t)).slice(0, 90));
    }
  },

  async 'who pays the one fee of a deposit address'() {
    // Each of them has an account and has just put money into its ordinary address, which has no BNB.
    const arrived = async (id: number, noted = true) => {
      const world = newOne({ holds: [] });
      const p = await stage.phone(world);
      await open(p, `${web}?screen=create${signedIn(id)}`);
      if (noted) await wordsNoted(p);
      world.deposit = { token: usdt(20), gas: 0n, allowance: 0n };
      const again = () => visit(p, `${web}?screen=deposit${signedIn(id)}`);
      await again();
      return { world, p, again };
    };
    const asked = (id: number) => stage.gas.asked.filter((x) => x === id).length;
    const { world, p, again } = await arrived(9494, false);
    await p.locator('#show').waitFor();
    const gate = await text(p);
    const inThere = /먼저 24개 단어를 적으세요 .*열쇠는 이 폰에 있고, 이 봇으로만 꺼낼 수 있습니다\. .*폰이나 봇이 없어져도/.test(gate) && !/브라우저/.test(gate);
    check('deposit: inside Telegram the 24 words come first as well, for only this bot reaches the key there', (inPages ? /먼저 24개 단어를 적으세요 이 계좌는 이 브라우저에만 있습니다/.test(gate) : inThere) && (await p.locator('.qr').count()) === 0, gate);
    await proveWords(p);
    await p.locator('#own').waitFor();
    check('fee: the bot offers to pay it and says what everybody can see then; it pays nothing by itself', /20 USDT가 도착했습니다/.test(await text(p)) && /수수료 낸 곳 AnomaEASY .*첫 네트워크 수수료\(1센트쯤\)는 봇이 냅니다\. 그래서 이 주소가 AnomaEASY를 쓴다는 것도 누구나 알 수 있습니다/.test(await text(p, '#state')) && (await text(p, '#own')) === '수수료는 내가 BNB로 내기' && asked(9494) === 0, `${await text(p, '#state')} [${await text(p, '#foot')}]`);
    await shot(p, 'fee-choice');
    await p.locator('#own').click();
    // At once, not only with the next look at the address.
    await until(async () => /보내 주세요/.test(await text(p, '#state')) && p.locator('.qr svg').isVisible(), 2500);
    check('fee: whoever would rather pay it sees the address and how much, best from where the money came', /^BNB도 조금 보내 주세요 네트워크 수수료로 쓸 BNB가 있어야 이 돈을 옮길 수 있습니다\. 같은 주소로 0\.0000\d+ BNB 이상 보내 주세요\..* 되도록 USDT를 보낸 곳에서 보내세요/.test(await text(p, '#state')) && !(await p.locator('#which').isVisible()) && (await p.locator('#own, #move').count()) === 0 && asked(9494) === 0, await text(p, '#state'));
    await shot(p, 'fee-own');
    await again();
    stage.gas.pays.set(9494, () => setTimeout(() => (world.deposit.gas = 10n ** 15n), 1500));
    // From here on the money can be moved in. A look that fails changes nothing about that.
    await p.locator('#own').waitFor();
    world.down = true;
    const looks = () => world.requests.filter((r) => /"eth_call"/.test(r)).length;
    const before = looks();
    await until(() => looks() > before + 3, 25_000);
    check('fee: once the money can be moved in, a node that is silent for a moment does not get in the way', (await p.locator('#move').isVisible()) && !/확인할 수 없습니다/.test(await text(p)), await text(p, '#state'));
    world.down = false;
    // One yes for both: the bot pays, and as soon as its BNB is there the money goes in.
    await p.locator('#move').click();
    await p.locator('#stood').waitFor({ timeout: 60_000 });
    check('fee: with one yes the bot pays it and the money goes in, and nothing has to be sent to the address any more', asked(9494) === 1 && world.rawSent.length === 1 && world.submitted.length === 1, `${asked(9494)} paid, ${world.rawSent.length} permission, ${world.submitted.length} request`);
    await again();
    await p.locator('.qr svg').waitFor();
    check('fee: an address that has paid it once says no more about it', !/수수료|BNB도/.test(`${await text(p, '#which')} ${await text(p, '#first')}`), `${await text(p, '#which')} ${await text(p, '#first')}`);

    // The bot has said yes, but nothing comes. After a while the own way is the better advice.
    const waiting = await arrived(9797);
    stage.gas.pays.set(9797, () => undefined);
    await waiting.p.locator('#own').waitFor();
    const told = waiting.p.waitForResponse(/\/api\/gas$/);
    await waiting.p.locator('#move').click();
    await told;
    // The minute begins when the page has that answer. From then on it looks for the BNB every other second.
    await waiting.p.waitForRequest((r: any) => /"eth_call"/.test(r.postData() ?? ''));
    await later(waiting.p, 60_000);
    check('fee: what the bot has paid never arrives, so after a minute the own way is offered', await until(async () => /지금은 봇이 낼 수 없습니다\. 직접 BNB를 조금 보내 주세요/.test(await text(waiting.p, '#state')) && waiting.p.locator('.qr svg').isVisible(), 8000), await text(waiting.p, '#state'));
    // A bot without a gas helper offers nothing it cannot do, and neither does one that does not know the account.
    const without = async (id: number, change: object) => {
      const there = await arrived(id);
      await there.p.route('**/api/me', async (route: any) => {
        const answer = await route.fetch();
        await route.fulfill({ json: { ...((await answer.json()) as object), ...change } });
      });
      await there.again();
      await until(async () => /BNB/.test(await text(there.p, '#state')));
      return !(await there.p.locator('#own').count()) && /^BNB도 조금 보내 주세요/.test(await text(there.p, '#state'));
    };
    check('fee: no such offer where the bot pays nobody', await without(9898, { paysGas: false }));
    check('fee: no such offer where the bot does not know this account', await without(9999, { payAddress: undefined, hasAccount: false }));
    // The node does not answer for a while. What is there stays there, and no word says that nothing came.
    const other = await arrived(9595);
    await other.p.locator('#own').waitFor();
    await other.p.locator('#move').click();
    check('fee: the bot cannot pay it, so the own way follows', await until(async () => /지금은 봇이 낼 수 없습니다\. 직접 BNB를 조금 보내 주세요/.test(await text(other.p, '#state'))) && (await other.p.locator('.qr svg').isVisible()) && asked(9595) === 1, await text(other.p, '#state'));
    other.world.down = true;
    check('deposit: a node that does not answer is named, and what was there still is', await until(async () => /지금은 도착했는지 확인할 수 없습니다/.test(await text(other.p, '#state')), 20_000) && /20 USDT가 도착했습니다/.test(await text(other.p)) && /BNB 이상/.test(await text(other.p, '#state')), await text(other.p));
    const quiet = newOne({ holds: [] });
    const empty = await stage.phone(quiet);
    await open(empty, `${web}?screen=create${signedIn(9696)}`);
    await wordsNoted(empty);
    await visit(empty, `${web}?screen=deposit${signedIn(9696)}`);
    await until(async () => /아직/.test(await text(empty, '#looking')) && (await text(empty, '#pace')) !== '');
    const newcomer = [await text(empty, '#first'), await text(empty, '#pace')];
    check('fee: where the bot can pay the first one, nobody is told to send BNB before the first money comes', /^처음 보낼 때 아주 적은 돈으로 시작하세요/.test(newcomer[0]!) && !/BNB/.test(newcomer[0]!), newcomer[0]);
    check('deposit: how long money should rest is told for three amounts, before anybody sends any', /^1 USDT까지 거래 9일쯤 10 USDT까지 거래 20일쯤 25 USDT 이상 거래 한 달 넘게 지금 속도로 어림잡은 것입니다/.test(newcomer[1]!), newcomer[1]);
    quiet.down = true;
    check('deposit: while nobody can look, it does not say that nothing has arrived', await until(async () => /지금은 도착했는지 확인할 수 없습니다/.test(await text(empty, '#state')), 20_000) && !/아직/.test(await text(empty, '#looking')) && (await empty.locator('.qr svg').isVisible()), await text(empty));
    await shot(empty, 'deposit-unseen');

    // The bot watches this one. From the first moment on no public node hears of its address from the phone: not before the bot has looked, and not after it.
    const calm = newOne({ holds: [] });
    const w = await stage.phone(calm);
    const looked = { ago: 1000, holding: [] as string[] };
    stage.botSees.set(9471, () => ({ seen: [], holding: [] }));
    await open(w, `${web}?screen=create${signedIn(9471)}`);
    await until(() => !!store.user(9471).account);
    await wordsNoted(w);
    const { depositAddress } = store.user(9471).account!;
    /** So often anybody but the bot was told of this address. */
    const about = (address: string, { requests } = calm, since = 0) => requests.slice(since).filter((r) => r.toLowerCase().includes(address.slice(2).toLowerCase()) && !/\/api\/account\b/.test(r)).length;
    await visit(w, `${web}?screen=deposit${signedIn(9471)}`);
    await w.locator('.qr svg').waitFor();
    await pause(6_000);
    const early = about(depositAddress);
    stage.botSees.set(9471, (known) => ({ ...looked, seen: known }));
    await until(async () => /아직 도착한 돈이 없습니다/.test(await text(w, '#looking')));
    await pause(9_000);
    check('deposit: as long as the bot says that nothing lies at the address, or has not come to it yet, no public node is asked about it by the phone', early === 0 && about(depositAddress) === 0 && /아직 도착한 돈이 없습니다/.test(await text(w, '#looking')) && (await w.locator('.qr svg').isVisible()), `${early} ${about(depositAddress)} times`);
    calm.deposit = { token: usdt(12), gas: 10n ** 15n, allowance: 0n };
    stage.botSees.set(9471, (known) => ({ ...looked, seen: known, holding: known }));
    await w.locator('#move').waitFor({ timeout: 20_000 });
    check('deposit: once the bot has seen something there, the phone looks for itself, and says how much it is', about(depositAddress) > 0 && /^12 USDT가 도착했습니다/.test(await text(w)), (await text(w)).slice(0, 80));

    // An account that has been in use, on a phone that does not remember it, as after the 24 words: whether the address still needs its one fee has to be asked once.
    const restored = newOne({ deposit: { token: 0n, gas: 0n, allowance: 2n ** 200n } });
    const x = await stage.phone(restored);
    stage.botSees.set(9472, (known) => ({ ...looked, seen: known }));
    await open(x, `${web}?screen=create${signedIn(9472)}`);
    await until(() => !!store.user(9472).account);
    await wordsNoted(x);
    const mine = store.user(9472).account!.depositAddress;
    await x.evaluate("Object.keys(localStorage).filter((k) => k.startsWith('addresses-v1-')).forEach((k) => localStorage.removeItem(k))");
    await visit(x, `${web}?${signedIn(9472)}`);
    await home(x);
    await x.locator('[data-do=deposit]').first().click();
    const knows = await until(async () => /아직 도착한 돈이 없습니다/.test(await text(x, '#looking')) && !/수수료용/.test(await text(x, '#what')));
    const atFirst = about(mine, restored);
    await pause(11_000);
    check('deposit: whether a restored account has paid the one fee before is asked of a node once, and then the bot is believed again', knows && atFirst > 0 && about(mine, restored) === atFirst, `${await text(x, '#what')} ${atFirst} ${about(mine, restored)}`);
    // A new address is there to keep deposits apart. So no node hears from this phone that it is in use, least of all together with the old one.
    const since = restored.requests.length;
    stage.botSees.set(9472, (known) => ({ ...looked, seen: known.filter((a) => a === mine) }));
    await x.locator('[data-do=address]').click();
    await x.locator('.sheet #new').click();
    await until(() => store.user(9472).account!.depositAddress !== mine);
    const second = store.user(9472).account!.depositAddress;
    await pause(6_000);
    stage.botSees.set(9472, (known) => ({ ...looked, seen: known }));
    await pause(6_000);
    const fresh = about(second, restored, since);
    // When the account came in, somebody had to be asked whether the next one was ever used. That was another node than the one that hears of those in use.
    const [first, next] = [mine, second].map((a) => [...new Set(restored.requests.slice(0, since).filter((r) => r.toLowerCase().includes(a.slice(2).toLowerCase()) && !/\/api\//.test(r)).map((r) => /https:\/\/[^/\s"]+/.exec(r)?.[0]))].join());
    check('deposit: after the 24 words were typed, no public node hears of two addresses', !!first && !!next && first !== next, `${first} | ${next}`);
    // Money comes to the old one once more, and the bot says where it lies.
    restored.depositAt = mine;
    restored.deposit = { token: usdt(8), gas: 10n ** 15n, allowance: 2n ** 200n };
    stage.botSees.set(9472, (known) => ({ ...looked, seen: known, holding: [mine] }));
    await x.locator('#move').waitFor({ timeout: 20_000 });
    check('deposit: of a new address no public node hears from the phone, and money at the one from before is found by looking there alone', fresh === 0 && about(second, restored, since) === 0 && /^8 USDT가 도착했습니다/.test(await text(x)), `${fresh} ${about(second, restored, since)} ${(await text(x)).slice(0, 80)}`);
    // Now it has been moved in, and the bot has not looked again since. The phone looks at the old one, sees that it is gone, and leaves it at that.
    restored.deposit = { token: 0n, gas: 0n, allowance: 2n ** 200n };
    const was = about(mine, restored);
    await visit(x, `${web}?screen=deposit${signedIn(9472)}`);
    const nothing = await until(async () => /아직 도착한 돈이 없습니다/.test(await text(x, '#looking')) && about(mine, restored) > was);
    await pause(6_000);
    check('deposit: as long as the bot speaks of money that has just been moved in, no node hears of the address in use for it', nothing && about(second, restored, since) === 0, `${about(second, restored, since)} ${about(mine, restored) - was} ${await text(x, '#looking')}`);
    // One answer does not come from the bot, as while a new version of it starts. Until the next one is there nobody knows whether something has come, and nobody else is asked.
    stage.botSees.set(9472, (known) => ({ ...looked, seen: known }));
    let [answers, meanwhile] = [0, ''];
    await x.route('**/api/arrived', async (r: any) => {
      if (!answers++) {
        restored.refused.add(`503 ${r.request().url()}`);
        return r.fulfill({ status: 503, body: 'Starting' });
      }
      if (answers === 2) meanwhile = await text(x, '#looking');
      return r.fallback();
    });
    const then = restored.requests.length;
    await visit(x, `${web}?screen=deposit${signedIn(9472)}`);
    const known = await until(async () => /아직 도착한 돈이 없습니다/.test(await text(x, '#looking')));
    const heard = [mine, second].map((a) => about(a, restored, then)).join();
    check('deposit: where one answer of the bot does not come it is asked again, and no node hears of an address for that', known && answers >= 2 && meanwhile === '' && heard === '0,0', `${answers} “${meanwhile}” ${heard}`);
  },

  async 'with a stranger\'s eyes'() {
    // Bought a few minutes after the money came in: the pair is easy to put together.
    const [came, bought] = usual();
    const world = newOne({ past: [{ ...came, at: Date.now() - 9 * 60_000 }, { ...bought, at: Date.now() - 4 * 60_000 }] });
    const p = await stage.phone(world);
    await open(p);
    await home(p);
    // It is said on the first side, too, until the other one was looked at.
    const row = p.locator('[data-do=why]');
    await row.waitFor();
    check('home: a last trade that a stranger can easily tell is said there, with the way to why', /마지막 거래는 누가 했는지 남이 쉽게 알 수 있습니다/.test(await text(p, '[data-do=why]')), await text(p, '#notices'));
    await p.locator('#there .coin').first().waitFor();
    const begin: number[] = await p.locator('#notices .note b, #there .coin b').evaluateAll((all: Element[]) => all.filter((b) => !b.closest('.r')).map((b) => Math.round(b.getBoundingClientRect().left)));
    check('home: the words of every notice begin exactly above those of the lists below', begin.length > 3 && new Set(begin).size === 1, begin.join(' '));
    // And now AnomaPay is in trouble, too. That is one more than fits.
    world.unwell = true;
    await p.reload();
    await p.locator('[data-do=notices]').waitFor();
    const heads = async (): Promise<string> => (await p.locator('#notices .note b').allInnerTexts()).join(' | ').replace(/\s+/g, ' ');
    const few = await heads();
    const link = await text(p, '[data-do=notices]');
    await p.locator('[data-do=notices]').click();
    const all = await heads();
    check('home: two notices at a time, the most pressing first, and one press shows the rest', /^AnomaPay에 지금 문제가 있습니다 \| 24개 단어를 적어 두세요$/.test(few) && link === '알림 1개 더 보기' && all.startsWith(`${few} | 마지막 거래는`) && (await p.locator('[data-do=notices]').count()) === 0, `${few} -> ${link} -> ${all}`);
    world.unwell = false;
    await row.click();
    await p.locator('.sheet').waitFor();
    const why = await text(p, '.sheet');
    await p.locator('#closesheet').click();
    await p.locator('.over').waitFor({ state: 'detached' });
    check('home: one press on it says why, right there, and then it is not brought up again', /^마지막 거래를 누가 했는지 남이 알 수 있을까요\? 네, 쉽게 알 수 있습니다\./.test(why) && (await row.count()) === 0 && (await p.locator('#eyes').getAttribute('data-at')) === '0', why.slice(0, 200));
    await p.locator('#eyes [data-at="1"]').click();
    await p.locator('.told [data-level]').first().waitFor();
    // The card has turned over.
    await until(() => p.evaluate("!document.querySelector('.purse').getAnimations({ subtree: true }).length"));
    // Turned back by hand, a hundredth of a second at a time: one of its faces is always there, but for the blink in which it stands on edge.
    const [turning, gone]: [number, number[]] = await p.evaluate(`(() => {
      const card = document.querySelector('.purse'), at = card.getBoundingClientRect(), gone = [];
      document.querySelector('#eyes [data-at="0"]').click();
      const all = card.getAnimations({ subtree: true });
      all.forEach((a) => a.pause());
      for (let t = 0; t <= 600; t += 10) {
        all.forEach((a) => (a.currentTime = t));
        if (!document.elementFromPoint(at.left + at.width / 2, at.top + at.height / 2)?.closest('.front, .back')) gone.push(t);
      }
      all.forEach((a) => a.play());
      return [all.length, gone];
    })()`);
    await p.locator('.purse .back').waitFor({ state: 'hidden' });
    const begins: string[] = await p.evaluate(`['[data-do=settings]', '#back', '#eyes [data-at="1"]'].map((what) => {
      document.querySelector(what).click();
      const [moves] = [...document.querySelectorAll('.screen, .swap')].flatMap((e) => e.getAnimations()).slice(-1);
      moves.currentTime = 0;
      return moves.animationName + ' ' + getComputedStyle(moves.effect.target).opacity;
    })`);
    check('what moves is there from its first picture to its last: the card that turns, and each screen that comes', turning > 0 && gone.length <= 1 && begins.length === 3 && begins.every((x) => Number(x.split(' ')[1]) >= 0.4), `gone at ${gone.join(' ')} ms; ${begins.join(', ')}`);
    await p.locator('.purse .front').waitFor({ state: 'hidden' });
    const hidden = await text(p);
    check('others see: what home has to say is not in the way there', (await text(p, '#notices')) === '' && (await p.locator('#ways button').count()) === 0);
    const front = await text(p, '#versus .paper:not(.naked)');
    check('others see: neither balance nor coins nor address', /^내 잔고 남에게 안 보임/.test(front) && !/\d/.test(front) && (await p.locator('#versus .paper:not(.naked) .bar').count()) === 3, front);
    check('others see: honest about a trade right after the deposit', (await p.locator('.told [data-level]').first().getAttribute('data-level')) === 'easy', await text(p, '.told'));
    const theirs = newOne();
    const patient = await stage.phone(theirs);
    await open(patient);
    await home(patient);
    await pause(1000);
    check('home: where it can only be narrowed down, nothing is said of the last trade on the first side', (await patient.locator('[data-do=why]').count()) === 0);
    // Without the bot nobody has counted the others, and no node is asked before the person wants to know.
    const counted = () => theirs.requests.filter((r: string) => /0x252dba42/.test(r)).length;
    const [unasked, before] = [await text(patient, '#hidden'), counted()];
    await patient.locator('[data-do=stand]').click();
    await patient.locator('.sheet').waitFor();
    const [asked, sheet] = [counted(), await text(patient, '.sheet')];
    await patient.locator('#closesheet').click();
    await patient.locator('.over').waitFor({ state: 'detached' });
    check('home: how well one would be hidden now is counted when somebody asks for it, and not before', unasked === '지금 거래하면 얼마나 잘 숨을까요?' && before === 0 && asked > 0 && /^지금 거래하면 얼마나 잘 숨을까요\? 지금 10 USDT까지는 거래해도 남이 몇 사람으로밖에 좁히지 못합니다\. 그보다 크면 누가 했는지 쉽게 알 수 있습니다\. 4 \$1 2 \$2 2 \$5 2 \$10 0 \$25 .*어림잡아 1 USDT는 (\d+일쯤|\d주쯤) 뒤면 잘 숨습니다/.test(sheet), `${unasked} | ${before} -> ${asked} | ${sheet}`);
    check('home: from then on it stands there, up to which sum, and when the next one will be hidden', /^지금 거래하면 10 USDT까지는 몇 사람 중 하나로 보임 \$1 \$2 \$5 \$10 \$25 .*1 USDT는 (\d+일쯤|\d주쯤) 뒤면 잘 숨음$/.test(await text(patient, '#hidden')), await text(patient, '#hidden'));
    const alone = await stage.phone(newOne({ past: [{ ...came, at: Date.now() - 3 * 3600_000 }, { ...bought, at: Date.now() - 3600_000 }] }));
    // Inside Telegram the bot knows how many others there were. Without it no node is asked on this side.
    await open(alone, `${web}?screen=create${signedIn(8686)}`);
    await home(alone);
    check('home: two hours between the two, but nobody else has put in as much in them: the bot has counted, so that is said there, too', await until(() => alone.locator('[data-do=why]').isVisible()), await text(alone, '#notices'));
    await throughOthers(patient);
    await patient.locator('[data-do=answer]').click();
    await patient.locator('.sheet').waitFor();
    const others = Number((await text(patient, '.sheet .legend')).match(/이만큼 넣은 다른 이용자 (\d+)명/)?.[1]);
    const day = await text(patient, '.sheet');
    check('others see: a day between the two makes it harder, and how many others have put in as much is said once', (await patient.locator('.told [data-level]').first().getAttribute('data-level')) === 'possible' && others > 0 && day.split(`다른 이용자 ${others}명`).length === 2 && /돈이 들어가고 .*뒤였습니다/.test(day), day);
    check('others see: as many of them as are counted stand in the picture, and then oneself', (await patient.locator('.sheet .places i').evaluateAll((all: Element[]) => all.map((x) => x.className).join())) === [...Array(others).fill('on'), 'me', ...Array(10 - others).fill('')].join(), `${others} others`);
    await shot(patient, 'others-counted');
    const crowd = await countedThere(p);
    check('others see: how much money lies there, and how many others have put in as much as four sums, from the chain', /^들어 있는 돈 1,8\d\d USDT 1 USDT 이상 넣은 사람 32명 2 USDT 이상 넣은 사람 14명 5 USDT 이상 넣은 사람 14명 10 USDT 이상 넣은 사람 14명$/.test(crowd), crowd);
    check('others see: without the bot, only AnomaPay and the public servers see more than a stranger', /남보다 더 많이 보는 곳 AnomaPay .* 공개 서버 /.test(hidden) && !/봇 서버|텔레그램/.test(hidden));
    await shot(p, 'others');
    /** Where the sum of the page in front lies, or the glass over it. */
    const sumAt = (page: string) => p.locator(`#versus .paper${page} .sum`).evaluate((e: Element) => { const { left, top, height } = e.getBoundingClientRect(); return [left, top, height].map(Math.round).join(); });
    // Read a little further down already: below the red page stands less, and still nothing may jump.
    await p.evaluate(() => scrollTo({ top: 120, behavior: 'instant' }));
    await pause(700);
    const glass = await sumAt(':not(.naked)');
    await p.locator('#versus .naked .apart').click();
    // The cards come in with the red ground: white ones would flash on the black one.
    const comes = await p.locator('#eye').evaluate((e: Element) => e.classList.contains('swap'));
    const red = `${await text(p, '#versus .naked')} ${await text(p, '#eye')}`;
    check('an ordinary bot: address, balance, coins and trades in the open', comes && /보통 봇이었다면 \$54\.00 .*0x\w{4}…\w{4} .*가진 것 누구나 봄 .*PEPE .*공개 기록에 있는 것 누구나 봄 .*거래한 사람 0x\w{4}…\w{4}/.test(red), red);
    check('an ordinary bot: the sum stands in the very place where the glass was', await until(async () => (await sumAt('.naked')) === glass, 3_000), `${glass} -> ${await sumAt('.naked')}`);
    const around = [
      await tint(p, 'body', 'backgroundColor'), /df0f1d|223, 15, 29/i.test((await p.locator('meta[name=theme-color]').first().getAttribute('content'))!),
      await p.evaluate("document.activeElement === document.querySelector('#versus .apart:not(:disabled)')"), await p.locator('#eye button.coin, #eye [data-do=coin]').count(),
    ].join();
    check('an ordinary bot: all around it is red as well, up to the bar of the browser; the keyboard is on the line that looks out now, and its coins are not to be pressed', around === 'red,true,true,0', around);
    // Whoever goes away from there and comes back begins with the black page.
    await p.locator('#eyes [data-at="0"]').click();
    const calm = await until(async () => (await tint(p, 'body', 'backgroundColor')) !== 'red', 3_000);
    await throughOthers(p);
    check('others see: whoever comes back to this side finds the black page in front', calm && (await p.locator('#versus #page').getAttribute('data-at')) === '0', `${await p.locator('#versus #page').getAttribute('data-at')}`);
    await p.locator('.purse .front').waitFor({ state: 'hidden' });
    const bars = await tint(p, '.told .meter i', 'backgroundColor');
    await p.locator('[data-do=answer]').click();
    const advice = await text(p, '.sheet');
    check('others see: easy to tell is said in red, and the bars next to it are red', bars === 'red' && (await tint(p, '.sheet .level')) === 'red' && (await tint(p, '.told :is(b, small)[data-level]')) === 'red', `${bars} ${await tint(p, '.sheet .level')} ${await tint(p, '.told :is(b, small)[data-level]')}`);
    const empty = await standsOut(p, '.told .meter i:last-child');
    check('others see: the bars that are empty can be seen as well, or nobody would know that there could be more', empty > 1.6, empty.toFixed(2));
    const helpful = await p.locator('.sheet .tips li').count();
    await p.locator('[data-do=tips]').click();
    const rules = await p.locator('.sheet .tips li').count();
    check('others see: what would have helped stands there, and all the rules are one press away', /다음에는 입금하면 다른 사람들도 돈을 넣을 때까지 두었다가 거래하세요/.test(advice) && helpful === 1 && rules === 9, `${advice} | ${helpful}, ${rules}`);
    await p.locator('#closesheet').click();
    await p.locator('.over').waitFor({ state: 'detached' });
    // The card itself turns back, too.
    await p.locator('#versus').click({ position: { x: 20, y: 20 } });
    await p.locator('.purse .back').waitFor({ state: 'hidden' });
    await p.reload();
    await home(p);
    await pause(1000);
    check('home: once the other side was looked at, the last trade is not brought up again', (await row.count()) === 0, await text(p, '#notices'));
    // A press that was meant for something on the card, and finds the card still turning.
    await p.evaluate(`(document.querySelector('#eyes [data-at="1"]').click(), document.querySelector('.purse .front').click())`);
    check('home: a press on the card while it turns does not turn it back', (await p.locator('#eyes').getAttribute('data-at')) === '1');
    await p.locator('.purse .front').waitFor({ state: 'hidden' });
    await p.locator('#eyes [data-at="0"]').click();
    await p.locator('[data-do=records]').click();
    await listed(p);
    check('records: the list is worked out from the own keys', /PEPE 구매/.test(await text(p, '#list')) && /입금/.test(await text(p, '#list')), (await text(p)).slice(0, 140));
    await shot(p, 'records');
    await p.locator('#list [data-do=record]').first().click();
    await p.locator('.sheet .twice .naked .apart').click();
    check('records: on the sheet of a trade, too, a press lays the page of an ordinary bot on top', (await until(async () => /거래한 사람 0x/.test(await text(p, '.sheet .twice .naked')), 3_000)) && (await p.locator('.sheet .twice').getAttribute('data-at')) === '1', await text(p, '.sheet .twice'));
  },

  async 'a step that a stranger could tie to me'() {
    const told = (p: any, words: RegExp) => until(async () => words.test(await text(p, '#tell')));
    /** How often a chain node was asked how many hidden records there are. */
    const counts = (world: World) => world.requests.filter((r) => /0x252dba42/.test(r)).length;

    // The money came in minutes ago. The bot can say later when it is a better moment.
    const ID = 6464;
    const fresh = newOne({ holds: [['USDT', '80']], past: [came(0.15)] });
    const t = await stage.phone(fresh);
    await open(t, `${web}?screen=create${signedIn(ID)}`);
    await until(() => Boolean(store.user(ID).account));
    await home(t);
    const card = () => text(t, '#hidden');
    check('home: minutes after the deposit it says that a trade now is easy to tie to me, and about how long that stays so', await until(async () => /^지금 거래하면 누군지 남이 쉽게 알 수 있음 \$1 \$2 \$5 \$10 \$25 \$50 1 USDT는 9일쯤 뒤면 잘 숨음$/.test(await card())), await card());
    await price(t, 'buy', 'PEPE', '10');
    check('last look: minutes after the deposit it says that this is easy to tie to me, and offers to tell me when it is better', (await told(t, /그래도 누군지 남이 쉽게 알 수 있습니다\. 보통 주소에서 온 돈일 때만 그렇습니다\. 돈이 들어간 지 \d+분밖에 안 됐습니다/)) && (await text(t, '#no')) === '더 잘 숨을 때 알림 받기' && (await kindOf(t, '#no')) === 'soft', `${await text(t, '#tell')} [${await text(t, '#no')}]`);
    await shot(t, 'soon');
    const windows = [[390, 690], [360, 640], [320, 568]] as const;
    const early = [];
    for (const [w, h] of windows) early.push(await saysInTime(t, '#approve', w, h));
    check('last look: how easy it is to tell stands above the button, also on a low phone and before anybody scrolls', early.every(Boolean), early.join());
    await t.locator('#no').click();
    await home(t);
    check('last look: whoever would rather wait has asked the bot for it, and nothing was traded', (await until(() => store.user(ID).waitForCrowd === true)) && fresh.submitted.length === 0 && /알려 줍니다/.test(await text(t, '#toast')), await text(t, '#toast'));
    await price(t, 'buy', 'PEPE', '10');
    check('last look: it is offered once, and a yes is still possible', (await told(t, /쉽게 알 수 있습니다/)) && (await text(t, '#no')) === '취소' && (await t.locator('#approve').isEnabled()));

    // "Alert me when better hidden", and then the person buys all the same. The bot's answer comes while the trade is being handed over.
    const late = newOne({ holds: [['USDT', '80']], past: [came(0.15)] });
    const u = await stage.phone(late);
    await open(u, `${web}?screen=create${signedIn(6467)}`);
    await until(() => Boolean(store.user(6467).account));
    await home(u);
    let word!: () => void;
    const answered = new Promise<void>((ok) => (word = ok));
    await u.route('**/api/wait', async (r: any) => (await answered, r.fallback()));
    late.stages = ['pending', ...Array(8).fill('proofGeneration')];
    await price(u, 'buy', 'PEPE', '3');
    const offers = await until(async () => (await text(u, '#no')) === '더 잘 숨을 때 알림 받기', 5_000);
    if (offers) await u.locator('#no').click();
    await u.locator('#approve').click();
    await u.locator('#clock').waitFor();
    word();
    await pause(1500);
    check('telegram: a late "I will tell you" does not take somebody away from the trade they have approved since', offers && (await u.locator('#clock').count()) === 1, (await text(u)).slice(0, 120));
    await u.unroute('**/api/wait');

    // Everything there is, for a purchase and for a payment: what is offered instead speaks of that, and not of a sale.
    const whole = newOne({ holds: [['USDT', '60']], past: [{ ...came(0.15), got: { symbol: 'USDT', amount: 60 } }] });
    const e = await stage.phone(whole);
    await open(e);
    await home(e);
    await e.locator('[data-do=buy], #else').first().click();
    await choose(e, 'PEPE');
    await e.locator('#have').click();
    await e.locator('#see').click();
    await e.locator('#approve:not([disabled])').waitFor();
    const spends = await until(async () => (await text(e, '#no')) === '대신 55 USDT로 구매', 5_000);
    await goBack(e);
    await goBack(e);
    await home(e);
    await e.locator('[data-do=send]').click();
    await e.locator('#to').fill(`0x${'1'.repeat(40)}`);
    await e.locator('#next').click();
    await e.locator('#have').click();
    await e.locator('#see, #next').first().click();
    await e.locator('#go:not([disabled])').waitFor();
    check('last look: with everything there is, a purchase and a payment offer to spend or to send a little less, not to sell', spends && (await until(async () => (await text(e, '#no')) === '대신 55 USDT 보내기', 5_000)), await text(e, '#no'));

    // Bought minutes after the deposit two days ago, and now all of it is to be sold.
    const all = newOne({ holds: [['USDT', '49.9'], ['PEPE', '2311904']], past: atOnce() });
    const p = await stage.phone(all);
    await open(p);
    await price(p, 'sell', 'PEPE', 'all');
    check('last look: a sale of just what was bought is easy to tie to me, and a little less is offered', (await told(p, /쉽게 알 수 있습니다\. 보통 주소에서 온 돈일 때만 그렇습니다\. 산 수량 그대로입니다/)) && (await text(p, '#no')) === '대신 거의 전부 판매' && (await kindOf(p, '#no')) === 'soft', `${await text(p, '#tell')} [${await text(p, '#no')}]`);
    await p.locator('[data-do=explain]').click();
    const reasons = await text(p, '.sheet');
    check('last look: one press on it tells the rest: the way back to the deposit, and what can be done about it', /누가 했는지 남이 알 수 있을까요\? 네, 쉽게 알 수 있습니다\..*지금 하는 거래 산 수량 그대로 PEPE 구매 입금 .* 뒤 입금 .*지금 할 수 있는 것 .*팔거나 보낼 때, 산 수량 그대로나 딱 절반은 피하세요/.test(reasons), reasons);
    await shot(p, 'judgement');
    // Why it is so, and on what it depends, are two thoughts: in one paragraph they were a wall of seven lines.
    const thoughts: Array<{ words: string; lines: number; from: number; to: number }> = await p.locator('.sheet .thought').evaluateAll((all: HTMLElement[]) =>
      all.map((e) => {
        const { height, top, bottom } = e.getBoundingClientRect();
        return { words: e.innerText.replace(/\s+/g, ' '), lines: Math.round(height / parseFloat(getComputedStyle(e).lineHeight)), from: Math.round(top), to: Math.round(bottom) };
      }),
    );
    const apart = thoughts.slice(1).map((x, i) => x.from - thoughts[i]!.to);
    check('last look: why it is so and on what that depends stand in a paragraph each, with room between them, and none is a wall', thoughts.length === 2 && /^산 수량 그대로입니다/.test(thoughts[0]!.words) && /^다른 AnomaPay 계좌에서 온 돈이라면/.test(thoughts[1]!.words) && apart.every((x) => x >= 10) && thoughts.every((x) => x.lines <= 5), JSON.stringify([apart, thoughts]));
    await p.locator('#closesheet').click();
    await p.locator('.over').waitFor({ state: 'detached' });
    await p.locator('#no').click();
    await until(async () => /2,200,000/.test(await text(p, '.pair')));
    await p.locator('#approve:not([disabled])').waitFor();
    // Nobody has counted the others here, so it leaves open how well that is hidden, and draws no bars that would say it.
    check('last look: most of it, as a number somebody could have typed, is not as easy', (await told(p, /^그래도 누군지 남이 알아낼 수도 있습니다\. .*몇 명인지 지금은 알 수 없습니다\.$/)) && !(await p.locator('#tell .meter').count()) && /파는 것 수수료 포함 2,212,500 2,200,000 PEPE/.test(await text(p)) && (await text(p, '#no')) === '취소', `${await text(p, '.pair')} ${await text(p, '#tell')}`);
    check('last look: with real money no chain node is asked for a count that would tell it of a trade to come', counts(all) === 0 && counts(fresh) === 0);
    await p.locator('#approve').click();
    await p.locator('.gotten ~ .twice').waitFor({ timeout: 60_000 });
    const again = await text(p, '[data-do=why]');
    await p.locator('[data-do=why]').click();
    const reason = await text(p, '.sheet');
    check('receipt: what was said before the yes stands there again, and leads to the reasons', /누가 했는지 남이 알 수 있을까요\? 알아낼 수도 있습니다\. 보통 주소에서 온 돈일 때만 그렇습니다\./.test(again) && /^누가 했는지 남이 알 수 있을까요\? 알아낼 수도 있습니다\./.test(reason), `${again} | ${reason}`);

    // Nearly all of two purchases is as much as the first one. To offer that again would lead round in circles.
    const twice = newOne({ holds: [['USDT', '27.9'], ['PEPE', '11491204']], past: [came(48), ...[[47.8, 50.05, 11_049_235], [40, 2.05, 441_969]].map(([h, paid, got]) => ({ kind: 'trade' as const, at: ago(h), paid: { symbol: 'USDT', amount: paid }, withFee: true, got: { symbol: 'PEPE', amount: got } }))] });
    const s = await stage.phone(twice);
    await open(s);
    await price(s, 'sell', 'PEPE', '11000000');
    check('last look: nearly all is not offered in place of what is just as much', (await told(s, /쉽게 알 수 있습니다\..*산 수량 그대로입니다/)) && (await text(s, '#no')) === '취소', `${await text(s, '#tell')} [${await text(s, '#no')}]`);

    // In four weeks enough others have put in ten dollars. That does not hide more than everybody else has there together.
    const rich = newOne({ holds: [['USDT', '4000']], past: [{ kind: 'in', at: ago(24 * 28), got: { symbol: 'USDT', amount: 4000 } }] });
    const large = await stage.phone(rich);
    await open(large, `${web}?screen=create${signedIn(6466)}`);
    await until(() => Boolean(store.user(6466).account));
    store.update(6466, (u) => Object.assign(u.rules, { maxPerTrade: null, maxPerDay: null }));
    await visit(large, `${web}?${signedIn(6466)}`);
    stage.countIn(6466);
    await stage.look(6466, rich);
    await price(large, 'buy', 'PEPE', '10');
    const ten = (await told(large, /알기 어렵습니다/)) && (await text(large, '#tell'));
    await large.locator('[data-do=explain]').click();
    await large.locator('.sheet').waitFor();
    const greens = [await tint(large, '.sheet .level'), await tint(large, '#tell b'), await tint(large, '#tell .meter i', 'backgroundColor')].join();
    await large.locator('#closesheet').click();
    await large.locator('.over').waitFor({ state: 'detached' });
    check('last look: hard to tell is said in green, and so are the bars next to it', greens === 'green,green,green', greens);
    await shot(large, 'well-hidden');
    for (let i = 0; i < 2; i++) await goBack(large);
    await home(large);
    await price(large, 'buy', 'PEPE', '3000');
    const most = (await told(large, /쉽게 알 수 있습니다/)) && (await text(large, '#tell'));
    const wayOut = await text(large, '#no');
    await shot(large, 'large-sum');
    await large.locator('[data-do=explain]').click();
    const because = await text(large, '.sheet');
    const unfilled = await standsOut(large, '.sheet .meter i:last-child');
    check('last look: the bars that are empty can be seen on the light ground, too', unfilled > 1.6, unfilled.toFixed(2));
    check('last look: a sum larger than all others have there together is easy to tell, and the largest one that is hidden now is offered instead', Boolean(ten) && /AnomaPay에 넣어 둔 USDT를 다 합쳐도 이보다 적습니다/.test(String(most)) && wayOut === '대신 10 USDT로 구매' && /금액을 줄이면 더 잘 숨습니다/.test(because), `${ten} -> ${most} [${wayOut}] ${because.slice(0, 200)}`);
    await large.locator('#closesheet').click();
    await large.locator('.over').waitFor({ state: 'detached' });
    await large.locator('#no').click();
    await until(async () => /10 USDT/.test(await text(large, '.pair')) && !/3,000/.test(await text(large, '.pair')));
    check('last look: one press on that shows the smaller purchase, which is hidden', (await told(large, /알기 어렵습니다/)) && (await text(large, '#no')) === '취소', `${await text(large, '.pair')} ${await text(large, '#tell')} [${await text(large, '#no')}]`);

    // The same coin for the same amount day after day, as a scheduled buy does it: hidden well, and one person's all the same.
    const daily = newOne({
      holds: [['USDT', '64.91'], ['PEPE', '3750000']],
      past: [
        { kind: 'in', at: ago(24 * 28), got: { symbol: 'USDT', amount: 80 } },
        ...[72, 48, 24].map((h) => ({ kind: 'trade' as const, at: ago(h), paid: { symbol: 'USDT', amount: 5.03 }, withFee: true, got: { symbol: 'PEPE', amount: 1_250_000 + h } })),
      ],
    });
    const d = await stage.phone(daily);
    await open(d, `${web}?screen=create${signedIn(6468)}`);
    await until(() => Boolean(store.user(6468).account));
    stage.countIn(6468);
    await stage.look(6468, daily);
    await price(d, 'buy', 'PEPE', '5');
    const fourth = await told(d, /알기 어렵습니다\. 다만 .*4번째라서, 같은 사람이라는 것은 누구나 알 수 있습니다/);
    await shot(d, 'habit');
    await d.locator('[data-do=explain]').click();
    const vary = await text(d, '.sheet');
    await shot(d, 'habit-why');
    check('last look: the fourth time for the same coin and the same amount is hidden well, but shows that it is one person, and one press tells what helps', fourth && /4번째라서.*지금 할 수 있는 것 금액을 가끔 바꾸세요/.test(vary), `${await text(d, '#tell')} | ${vary}`);

    // An hour between the two, and hardly anybody else was there. Only somebody who has counted can know that: the bot has.
    const hour = [came(2), { kind: 'trade' as const, at: ago(0.9), paid: { symbol: 'USDT', amount: 10.05 }, withFee: true, got: { symbol: 'PEPE', amount: 2_500_000 } }];
    const [told2, untold] = [0, 1].map(() => newOne({ holds: [['USDT', '69.95'], ['PEPE', '2500000']], past: hour }));
    const [inside, outside] = [await stage.phone(told2), await stage.phone(untold)];
    await open(inside, `${web}?screen=create${signedIn(6465)}`);
    await open(outside);
    await inside.locator('[data-do=why]').waitFor();
    check('home: that a trade was easy to tell because nobody else was there is said by the bot\'s count', /남이 쉽게 알 수 있습니다/.test(await text(inside, '[data-do=why]')), await text(inside, '#notices'));
    await home(outside);
    await pause(1500);
    check('home: without that count nothing is claimed, and no chain node is asked for it', (await outside.locator('[data-do=why]').count()) === 0 && counts(untold) === 0 && counts(told2) === 0, `${counts(untold)} and ${counts(told2)} asked`);

    // Whoever has sold all of it sees the way back from there to the address. A look with the eyes of others may ask a node.
    const sold = soldAgain();
    const q = await stage.phone(sold);
    await open(q);
    await home(q);
    await throughOthers(q);
    await q.locator('[data-do=answer]').click();
    const way = q.locator('ol.way li');
    await way.nth(2).waitFor();
    check('others see: the way back from the last trade to the address, one step below the other', /마지막 거래 이만큼 가진 다른 이용자가 없음 PEPE 구매 입금 12분 뒤 입금/.test(await text(q, 'ol.way')) && (await way.count()) === 3 && counts(sold) > 0, await text(q, 'ol.way'));
  },

  // Only one public node tells who put money in, and it may be silent for a while. Whoever is not known yet may be the same person each time, so nobody is called hidden because of them.
  async 'last look: before any node has told who the others are'() {
    let answer!: () => void;
    const late = new Promise<void>((ok) => (answer = ok));
    /** A phone without the bot. It counts by itself, once somebody asks how well they would be hidden now. */
    const asked = async (): Promise<[p: any, said: string]> => {
      const world = newOne({ holds: [['USDT', '74.95'], ['PEPE', '1104923']], past: [came(WEEKS), { kind: 'trade', at: ago(48), paid: { symbol: 'USDT', amount: 5.05 }, withFee: true, got: { symbol: 'PEPE', amount: 1_104_923 } }] });
      world.late.push(['eth_getlogs', late]);
      const p = await stage.phone(world);
      await open(p);
      await home(p);
      await wordsNoted(p);
      await p.locator('[data-do=stand]').click();
      await p.locator('.sheet').waitFor();
      const said = await text(p, '.sheet');
      await p.locator('#closesheet').click();
      await p.locator('.over').waitFor({ state: 'detached' });
      return [p, said];
    };
    const [[stays, sheet], [buys], [pays], [puts]] = await Promise.all([asked(), asked(), asked(), asked()]);
    const card = await text(stays, '#stand');
    check('nobody has told yet who the others are: the app says that it does not know, and calls them neither a few nor nobody', /지금 거래하면 누가 했는지 남이 알아낼 수도 있습니다\. 돈이 들어간 뒤로 이만큼 넣은 다른 이용자가 몇 명인지 지금은 알 수 없습니다\./.test(sheet) && !/몇 사람|아무도|어렵습니다/.test(sheet) && card === '지금 거래하면 얼마나 잘 숨을까요?', `${sheet} | ${card}`);
    await shot(stays, 'nobody-told-home');
    await Promise.all([
      price(buys, 'buy', 'PEPE', '10'),
      (async () => {
        await pays.locator('[data-do=send]').click();
        await pays.locator('#to').fill(`0x${'1'.repeat(40)}`);
        await pays.locator('#next').click();
        for (const k of '10') await pays.locator(`[data-key="${k}"]`).click();
        await pays.locator('#see').click();
        await pays.locator('#go:not([disabled])').waitFor();
      })(),
      puts.locator('[data-do=deposit]').click().then(() => puts.locator('#looking').waitFor()),
    ]);
    const says = () => Promise.all([text(stays, '#stand'), text(buys, '#tell'), text(pays, '#tell'), text(puts, '#pace')]);
    await until(async () => (await says()).slice(1, 3).every(Boolean));
    const where = async () => JSON.stringify([await buys.locator('#approve').boundingBox(), await pays.locator('#go').boundingBox()]);
    const [[, buying, paying, pace], stood] = [await says(), await where()];
    const open_ = /^그래도 누군지 남이 알아낼 수도 있습니다\./;
    check('nobody has told yet who the others are: nor does a last look claim anything, and how long it takes is said only of a sum that nobody has put in', open_.test(buying!) && /몇 명인지 지금은 알 수 없습니다\.$/.test(buying!) && open_.test(paying!) && /몇 번인지 지금은 알 수 없습니다\.$/.test(paying!) && /^25 USDT 이상 거래 한 달 넘게 /.test(pace!), `${pace} | ${buying} | ${paying}`);
    await shot(buys, 'nobody-told-buys');
    answer();
    // That node is asked again a minute later, and the home screen looks anew every quarter of a minute. Nobody touches these screens.
    const told = [/^지금 거래하면 10 USDT까지는 남이 알기 어려움/, /^누군지 남이 알기 어렵습니다/, /^누군지 남이 알기 어렵습니다/, /^1 USDT까지 거래 .*10 USDT까지 거래 .*25 USDT 이상 거래 한 달 넘게 /];
    const right = await until(async () => (await says()).every((x, i) => told[i]!.test(x)), 100_000);
    await stays.locator('[data-do=stand]').click();
    await stays.locator('.sheet').waitFor();
    const now_ = await text(stays, '.sheet');
    check('once a node has told it, every screen says so by itself, and no button moves', right && (await where()) === stood, `${(await says()).reverse().join(' | ')} | ${stood} ${await where()}`);
    check('and so does what the card opens then: it is not the count from before', now_.includes('지금 10 USDT까지는 거래해도 누가 했는지 남이 알기 어렵습니다.') && !now_.includes('알 수 없'), now_);
    await shot(stays, 'told-home');
    await shot(buys, 'told-buys');
    await puts.locator('#pace').scrollIntoViewIfNeeded();
    await shot(puts, 'told-puts');
  },

  // The yes hangs on one sentence: how easily others could tell who it was. What stays at the lower edge may hide anything but that.
  async 'last look: nothing lies on the answer'() {
    const fallen: string[] = [], ways: Record<string, string> = {};
    const look = async (p: any, what: string): Promise<string> => {
      await p.locator('#tell b[data-level]').waitFor();
      const now = await p.evaluate(() => {
        scrollTo(0, 0);
        const foot = document.querySelector('.foot')!;
        const into = document.querySelector('#tell b')!.getBoundingClientRect().bottom - foot.getBoundingClientRect().top;
        return { into: Math.round(into), stays: getComputedStyle(foot).position === 'sticky', hint: Boolean(document.querySelector('#early')?.getClientRects().length) };
      });
      // So far into the fading above the buttons it can still be read.
      if (now.into > 10) fallen.push(`${what}: ${now.into} px`);
      return `the buttons ${now.stays ? 'stay' : 'wait'}${now.hint ? ', with the hint' : ''}`;
    };
    const rich = async (o: object) => {
      const p = await stage.phone(newOne({ holds: [['USDT', '80']], past: [came(0.15)] }), o);
      await open(p);
      await home(p);
      return p;
    };
    const toSend = async (o: object) => {
      const p = await rich(o);
      await p.locator('[data-do=send]').click();
      await p.locator('#to').fill(`0x${'1'.repeat(40)}`);
      await p.locator('#next').click();
      for (const k of '20') await p.locator(`[data-key="${k}"]`).click();
      await p.locator('#see').click();
      await p.locator('#go:not([disabled])').waitFor();
      return p;
    };
    // Phones as their browsers leave them: an iPhone 13, an iPhone SE, a low Android phone, and an iPhone SE on which everything is larger. Then larger letters, step by step.
    for (const [text, width, height] of [[1, 390, 664], [1, 375, 548], [1, 360, 560], [1, 320, 568], [1.15, 360, 640], [1.3, 360, 640], [1.353, 390, 664], [1.941, 390, 664]] as const) {
      await Promise.all((['ko', 'en'] as const).flatMap((lang) => {
        const o = { lang, text, width, height };
        const measure = async (step: string, p: any) => {
          const what = `${step} ${lang} ${width}×${height}${text > 1 ? ` ×${text}` : ''}`;
          ways[what] = await look(p, what);
        };
        return [
          async () => {
            const p = await stage.phone(newOne({ blocked: true }), o);
            await visit(p, `${web}?screen=practice`);
            await p.locator('#first').click();
            await p.locator('#approve:not([disabled])').waitFor();
            await measure('practice', p);
          },
          async () => {
            const p = await rich(o);
            await price(p, 'buy', 'PEPE', '10');
            await measure('buy', p);
          },
          async () => measure('send', await toSend(o)),
        ].map((go) => go());
      }));
    }
    // What changes while somebody looks: another app beside this one makes the window lower, and a warning comes above the answer.
    // Between these heights nothing on the screen has another size, so only the window itself tells of it.
    const p = await toSend({ width: 390, height: 1000, text: 1.353 });
    const drawn = () => p.evaluate(() => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok))));
    const later: string[] = [];
    for (const height of [1000, 810, 1000]) {
      await p.setViewportSize({ width: 390, height });
      await drawn();
      later.push(await look(p, `send, the window made ${height} high`));
    }
    await p.evaluate(() => (document.querySelector('#warn')!.innerHTML = '<p class="note" style="height: 340px"></p>'));
    await drawn();
    later.push(await look(p, 'send, with a warning above'));
    check('last look: neither the hint nor a button lies on the answer, on low phones and with large letters either', !fallen.length, fallen.join(' ; '));
    check('last look: nor do they when the window gets lower or a warning comes above it later, and in a high window they stay again', later.map((x) => x.split(' ').at(-1)).join() === 'stay,wait,stay,wait', later.join(' ; '));
    // As long as the letters are as they come, there is room for all of it. After that the hint is the first to go.
    const odd = Object.entries(ways).filter(([what, how]) => !/ ×/.test(what) && how !== (what.startsWith('practice') ? 'the buttons stay, with the hint' : 'the buttons stay'));
    const first = ways['practice ko 360×640 ×1.15'];
    check('last look: the yes stays in the window for it, down to an iPhone SE, and what gives way first is the hint of the practice', !odd.length && first === 'the buttons stay', `${odd.map((x) => x.join(': ')).join(' ; ')} | ${first}`);
  },

  async 'copying where a page may not use the clipboard'() {
    const p = await stage.phone(newOne());
    await p.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: () => Promise.reject(new DOMException('Write permission denied.', 'NotAllowedError')) } }));
    await open(p);
    await wordsKept(p);
    await p.locator('[data-do=deposit]').first().click();
    await p.locator('#copy').waitFor();
    const address = addressesOf(keyOf(await keyIn(p))).open;
    // What the browser is about to copy is what is marked in that moment.
    await p.evaluate(() => {
      document.addEventListener('copy', () => {
        const field = document.activeElement as HTMLTextAreaElement;
        (window as any).__copied = field.value.slice(field.selectionStart, field.selectionEnd);
      });
    });
    await p.locator('#copy').click();
    const said = await until(async () => /복사했습니다/.test(await text(p, '#toast')));
    const [was, left] = [await p.evaluate('window.__copied'), await p.locator('textarea').count()];
    check('no clipboard for pages: the whole address is copied in the way from before, and nothing of that is left on the page', said && was === address && left === 0, `${was === address} | ${left} | ${await text(p, '#toast')}`);
    await p.evaluate('document.execCommand = () => false');
    await p.locator('#copy').click();
    const field = p.locator('#byhand');
    await field.waitFor();
    const marked = await field.evaluate((f: HTMLTextAreaElement) => f.value.slice(f.selectionStart, f.selectionEnd));
    check('neither way: the whole address stands there to be copied by hand, and is marked already', (await field.inputValue()) === address && marked === address, `${marked === address}`);
    await shot(p, 'copy-by-hand');
  },

  async 'every coin beside its amount'() {
    const all: string[] = tradableTokens(chain).map((x) => x.symbol).filter((x) => x !== 'USDT');
    const amounts = ['20000.5', '0.00000062', '12.5'];
    // Of the cheapest ones a few dollars buy that many.
    const holds: Array<[string, string]> = [['USDT', '1234567.89'], ...all.map((c, i): [string, string] => [c, /^(BABYDOGE|PEPE|CHEEMS|FLOKI)$/.test(c) ? '9876543210987.4' : amounts[i % amounts.length]])];
    const deals = [[70, 8_333_333_333, 10.05], [50, 41_666_666_666, 50.05]].map(([h, got, paid]) => ({ kind: 'trade' as const, at: ago(h), paid: { symbol: 'USDT', amount: paid }, got: { symbol: 'BABYDOGE', amount: got }, withFee: true }));
    for (const o of [{ lang: 'en', width: 320, height: 568 }, { lang: 'ko', text: 1.5 }] as const) {
      const p = await stage.phone(newOne({ holds, past: [came(80), ...deals] }), o);
      await open(p);
      await home(p);
      await shot(p, `${o.lang}-lots-home`);
      await p.locator('[data-do=sell]').click();
      await p.locator('#amount').waitFor();
      const odd: string[] = [];
      for (const coin of all) {
        await choose(p, coin);
        await p.locator('.chip[data-n="100"]').click();
        await pause(350);
        odd.push(...(await measure(p, false)).map((x) => `${coin}: ${x}`));
      }
      check(`${o.lang}: each coin on offer stands whole beside what one has of it, also with the longest name and the longest number`, all.length > 25 && odd.length === 0, odd.slice(0, 6).join(' ; '));
      await p.locator('#back').click();
      await home(p);
      await p.locator('[data-do=records]').first().click();
      await p.locator('[data-do=record]').first().waitFor();
      const [row] = await p.locator('[data-do=record]').allInnerTexts();
      check(`${o.lang}: in a list a very large number is short, and nothing runs out of its row`, (o.lang === 'en' ? /\+41\.6B/ : /\+416억/).test(row), row);
      await shot(p, `${o.lang}-lots-records`);
      await p.locator('[data-do=record]').first().click();
      await p.locator('.sheet').waitFor();
      check(`${o.lang}: whoever opens the row finds all of its digits`, /41,666,666,666/.test(await text(p, '.sheet')), await text(p, '.sheet'));
    }
  },

  async 'every screen: small, dark and in English'() {
    const small = { lang: 'en', dark: true, width: 320, height: 568 } as const;
    const world = newOne();
    const p = await everyScreen('small', small, world);
    const letters = new Set(world.requests.flatMap((r) => /[\w-]+(?=\.woff2(?!\?))/.exec(r) ?? []));
    check('whoever reads English never loads the Korean letters, which weigh more than all others together', letters.has('wanted-few') && !letters.has('wanted-sans'), [...letters].join());

    // What only stands there inside Telegram: limits, what the bot sees, and an order from the chat.
    const ID = 7373;
    const t = await stage.phone(newOne(), small);
    await open(t, `${web}?screen=create${signedIn(ID, 'en')}`);
    await t.locator('[data-do=settings]').click();
    await t.locator('[data-do=rule]').first().waitFor();
    await shot(t, 'small-settings-telegram');
    await t.locator('[data-do=rule]').first().click();
    await t.locator('.sheet').waitFor();
    await shot(t, 'small-rule');
    await t.locator('#closesheet').click();
    await t.locator('[data-do=watch]').click();
    await t.locator('.sheet #unwatch').click();
    await until(async () => (await t.locator('[data-do=watch]').getAttribute('aria-checked')) === 'false');
    await pause(700);
    await t.locator('[data-do=watch]').click();
    await t.locator('#yes').waitFor();
    await shot(t, 'small-watch-or-not');
    await t.locator('#yes').click();
    await until(async () => (await t.locator('[data-do=watch]').count()) === 1 || (await t.locator('.homebar').count()) === 1);
    await visit(t, `${web}?screen=eye${signedIn(ID, 'en')}`);
    await t.locator('.told [data-level]').first().waitFor();
    await shot(t, 'small-others-telegram');
    await engine.onText(ID, 'buy 3 dollars of pepe every monday at 21:00');
    await visit(t, `${web}?${signedIn(ID, 'en')}`);
    await home(t);
    await t.locator('[data-do=settings]').click();
    await t.locator('[data-do=planned]').click();
    await t.locator('.sheet').waitFor();
    await shot(t, 'small-planned');
    // How well a trade would be hidden. The two links above the button can be hit down to their lower edges.
    const fresh = await stage.phone(newOne({ past: [{ kind: 'in', at: ago(5), got: { symbol: 'USDT', amount: 50 } }], holds: [['USDT', '50']] }), small);
    await open(fresh, `${web}?screen=create${signedIn(7374, 'en')}`);
    await fresh.locator('[data-do=stand]').click();
    await fresh.locator('.sheet #better').waitFor();
    await shot(fresh, 'small-stand');

    // And what leads from the last trade back to the address.
    const back = await stage.phone(soldAgain(), small);
    await open(back);
    await home(back);
    await throughOthers(back);
    await back.locator('[data-do=answer]').click();
    await back.locator('ol.way li').nth(2).waitFor();
    const empty = await standsOut(back, '.told .meter i:last-child');
    check('others see: so they can in the dark', empty > 1.6, empty.toFixed(2));
    await shot(back, 'small-way');

    // Which 24 words somebody gets is chance. So the widest of all there are take their place.
    await visit(p);
    await home(p);
    for (const what of ['[data-do=settings]', '[data-do=words]', '#show']) await p.locator(what).click();
    await p.locator('.words ol:not([aria-hidden])').waitFor();
    const widest = await p.evaluate((all: string[]) => {
      const places = [...document.querySelectorAll('.words li span')];
      const style = getComputedStyle(places[0]);
      const pen = document.createElement('canvas').getContext('2d')!;
      pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      const wide = all.map((word) => ({ word, width: pen.measureText(word).width })).sort((a, b) => b.width - a.width);
      places.forEach((place, i) => (place.textContent = wide[(i % 8) * 3 + Math.floor(i / 8)].word));
      window.dispatchEvent(new Event('resize'));
      return wide.slice(0, 4).map((x) => x.word);
    }, wordlist);
    const broken = await measure(p);
    await p.locator('#wrote').click();
    await p.locator('.choices').waitFor();
    await p.locator('.choices .pill').evaluateAll((all: Element[], widest: string[]) => all.forEach((b, i) => (b.textContent = widest[i])), widest);
    broken.push(...(await measure(p)));
    check('the 24 widest of all 2,048 words: each stands whole on its line, and in the button to choose it, also on the smallest phone', broken.length === 0 && widest.includes('mushroom'), broken.join(' ; ') || widest.join(', '));

    // A long number, drawn in another font while its own is still on its way, on a phone that is then turned.
    const late = await stage.phone(newOne(), { lang: 'en', width: 844, height: 390 });
    let arrive = () => {};
    const arrived = new Promise<void>((ok) => (arrive = ok));
    await late.route('**/*.woff2', async (r: any) => (await arrived, r.fallback()));
    // For some browsers a page has not loaded as long as its font is still on its way.
    await late.goto(`${web}?screen=practice`, { waitUntil: 'commit' });
    await late.locator('[data-do=buy], #else').first().click();
    await late.locator('#amount').waitFor();
    await choose(late, 'PEPE');
    for (const k of '98.76543') await late.locator(`[data-key="${k}"]`).click();
    await late.locator('#about', { hasText: 'PEPE' }).or(late.locator('#about', { hasText: /\d,\d{3},\d{3}/ })).first().waitFor();
    await late.setViewportSize({ width: 320, height: 568 });
    arrive();
    await late.waitForFunction('document.fonts.status === "loaded" && document.fonts.check("900 20px \\"Nata Sans\\"")');
    // Latin letters come from another font than the Korean ones around them. Next to each other in a sentence they have to look equally dark.
    const dark: number[] = await late.evaluate(`(async () => {
      // An English screen does without the Korean one. Each is asked for by itself: of a list WebKit fetches only the first.
      const [latin, korean] = ['"Nata Sans"', '"Wanted Sans"'];
      const font = '500 160px ' + latin + ', ' + korean;
      const ink = async (words) => {
        for (const one of [latin, korean]) await document.fonts.load('500 160px ' + one, words.join(''));
        const c = Object.assign(document.createElement('canvas'), { width: 1700, height: 260 });
        const g = c.getContext('2d', { willReadFrequently: true });
        g.font = font;
        const [sum, area] = words.reduce(([sum, area], word) => {
          g.clearRect(0, 0, c.width, c.height);
          g.fillText(word, 10, 180);
          return [sum + g.getImageData(0, 0, c.width, c.height).data.reduce((n, x, i) => (i % 4 === 3 ? n + x / 255 : n), 0), area + g.measureText(word).width * 160];
        }, [0, 0]);
        return sum / area;
      };
      return [await ink(['AnomaPay', 'BNB', 'USDT', 'Telegram', 'PEPE']), await ink(['주소', '계좌', '보기', '설정', '알림', '입금', '거래'])];
    })()`);
    const share = dark[0]! / dark[1]!;
    check('Latin letters in a Korean sentence are as dark as the makers of the Korean font draw their own', share > 0.88 && share < 0.96, `${share.toFixed(3)} of the ink of the Korean ones`);
    const torn = (await measure(late)).filter((x) => /cut off|sideways/.test(x));
    check('a font that comes late and a phone that is turned: long numbers are made to fit again', torn.length === 0, torn.join(' ; '));

    // A measure that never finds anything would prove nothing.
    const bad = await stage.window({ width: 320 });
    // As in the app, whatever is pressed grows paler.
    const ANSWERS = '<style>button:active { opacity: .5 }</style>';
    await bad.setContent(`${ANSWERS}<body style="margin:0;font:16px sans-serif"><main class="screen" style="padding:20px">
      <p style="color:#bbb">Too faint</p><p style="font-size:9px">Too tiny</p><p style="margin-left:-18px">At the edge</p><p>in small letters</p>
      <p style="width:60px;overflow-wrap:anywhere">unbreakable</p><p style="width:60px;overflow:hidden;white-space:nowrap">cut off here</p>
      <p style="height:20px;margin:0">one</p><p style="margin:-18px 0 0">two</p><button style="width:20px;height:20px;padding:0">x</button>
      <p style="width:90px">three four · five</p><p class="cover">under a bar</p><button aria-label="0x1111111111111111111111111111111111111111">copy</button>
      <div><button aria-pressed="true">this</button><button aria-pressed="false">that</button></div>
      <button style="outline:none">none</button><button style="outline:3px solid #eee">pale</button><div style="overflow:hidden"><button style="outline:3px solid #000">cut</button></div><button style="opacity:1">deaf</button></main>`);
    const kinds = new Set((await measure(bad)).map((x) => x.replace(/^ring: (none|cut off|\d)?.*/s, 'ring $1').split(':')[0].replace(/\d$/, 'pale')));
    const meant = ['faint', 'tiny', 'edge', 'lower case', 'torn', 'cut off', 'overlap', 'small', 'dot', 'lost', 'title', 'endless', 'read out', 'same', ...(!inChromium ? [] : ['mute', 'ring none', 'ring cut off', 'ring pale'])];
    check('and the measure does find what is wrong with a page made for it', meant.every((x) => kinds.has(x)), `${[...kinds].join(', ')} | not found: ${meant.filter((x) => !kinds.has(x)).join(', ')}`);
    // What a finger hits can only be tried where one has scrolled to, in a page as well as in a sheet.
    const deep = '<p style="height:3000px;margin:0">Long</p><button style="width:20px;height:20px;margin:9px;padding:0;outline:3px solid #000">X</button>';
    const below: string[] = [];
    for (const page of [deep, `<div class="over"><div class="sheet" style="position:fixed;inset:0"><div class="inner" style="height:100%;overflow:auto;padding:20px;scroll-padding:20px">${deep}</div></div></div>`]) {
      await bad.setContent(`${ANSWERS}<body style="margin:0;font:16px sans-serif"><main class="screen" style="padding:20px"><h1 tabindex="-1">Title</h1>${page}</main>`);
      await bad.locator('h1').focus();
      below.push(`${(await measure(bad, false)).length} then ${(await measure(bad)).map((x) => x.split(':')[0])}`);
    }
    check('and it goes all the way down for that, in a page and in a sheet', below.join() === '0 then small,0 then small', below.join());
    // Each of these once as it must not be, and once as it may.
    const field = (over: string) => `<div style="position:relative;width:200px;height:120px"><textarea aria-label="field" style="box-sizing:border-box;width:200px;height:120px"></textarea>${over}</div>`;
    const arrow = (left: number) => `<div class="pair" style="position:relative"><p style="margin:0;width:50px">10</p><span class="flip" style="position:absolute;left:${left}px;top:0;width:20px;height:20px;box-shadow:0 0 0 4px #fff"></span></div>`;
    const dot = (width: number, drawn = 'linear-gradient(#000, #000)', last = 'Four') => `<p style="width:${width}px"><span class="dotted"><span>Three</span><i style="display:inline-block;overflow:hidden;width:6px;height:10px;background-image:${drawn}"><i style="font-size:0">·</i></i><span>${last}</span></span></p>`;
    const code = (white: number) => `<div class="qr" style="width:120px;padding:${white}px"><svg viewBox="0 0 29 29" style="display:block;width:116px;height:116px"><path d="M0 0h29v29H0z"/></svg></div>`;
    const pairs: Array<[kind: string, wrong: string, right: string]> = [
      ['code', code(8), code(16)],
      ['parted', '<p style="width:24px">한 번</p>', '<p style="width:90px">한 번</p>'],
      ['parted', '<p style="width:34px">10 abc</p>', '<p style="width:90px">10 abc</p>'],
      ['painted dot', dot(50), dot(90)],
      ['painted dot', dot(90, 'none'), dot(90, 'none').replace('font-size:0', 'font-size:16px')],
      ['lower case', '<p>since then</p>', '<p>Since <b>then</b></p>'],
      ['lower case', '<p><span style="display:inline-block">since then</span></p>', '<p><span style="display:inline-block"><b>Since</b> then</span></p>'],
      ['lower case', '<p>Bought<small style="display:block">since then</small></p>', '<p>Bought <small>since then</small></p>'],
      ['lower case', dot(90, undefined, 'four'), '<p>Three · four</p>'],
      ['lower case', '<button style="display:flex;gap:4px;height:50px"><span>open</span> it</button>', '<button style="display:flex;gap:4px;height:50px">Open <span>it</span></button>'],
      ['covered', arrow(20), arrow(30)],
      ['left over', '<p style="width:170px;font-weight:700">Internationalisation is on</p>', '<p style="width:170px;font-weight:700;text-wrap:balance">Internationalisation is on</p>'],
      ['glued', '<p>18:42<small style="margin-left:8px">Example</small></p>', '<p>18:42 <small>Example</small></p>'],
      ['glued', '<p><b>Two</b><i style="padding-left:9px">USDT</i></p>', '<p style="display:flex;gap:9px"><b>Two</b><i>USDT</i></p>'],
      ['small', field('<div style="position:absolute;inset:0 0 70px"></div><div style="position:absolute;inset:70px 0 0"></div>'), field('<button style="position:absolute;right:0;bottom:0;width:120px;height:50px">Ok</button>')],
    ];
    if (inChromium) pairs.push(
      ['mute', '<button style="width:90px;height:50px;opacity:1">Press</button>', '<button style="width:90px;height:50px">Press</button>'],
      ['ring', '<a href="#there" style="display:block;width:90px;height:50px">Press</a>', '<a href="#there" style="display:block;width:90px;height:50px;border-radius:8px">Press</a>'],
    );
    const told: string[] = [];
    for (const [, ...both] of pairs)
      for (const html of both) {
        await bad.setContent(`${ANSWERS}<body style="margin:0;font:16px sans-serif"><main class="screen" style="padding:20px"><h1 tabindex="-1">Title</h1>${html}</main>`);
        await bad.locator('h1').focus();
        told.push((await measure(bad)).map((x) => x.split(':')[0]).join('+') || 'nothing');
      }
    check('and it tells what is wrong from what only looks like it', told.join() === pairs.map(([kind]) => `${kind},nothing`).join(), told.join());
  },

  // The eye takes it for carelessness before it has read a word: one thing a little out of line with the next, or a word alone on a second line.
  async 'what stands in line, and what keeps to one line'() {
    const odd: string[] = [];
    const inLine = (what: string, ...at: number[]) => {
      if (Math.max(...at) - Math.min(...at) > 0.75) odd.push(`${what}: ${at.map((x) => x.toFixed(1)).join(' / ')}`);
    };
    const onOneLine = async (p: any, where: string, ...what: string[]) => {
      for (const x of what) for (let no = 0; no < (await p.locator(x).count()); no++) {
        const { lines } = await standsAt(p, x, no);
        if (lines !== 1) odd.push(`${where}: ${await text(p, `${x} >> nth=${no}`)} on ${lines} lines`);
      }
    };
    const all = () => odd.splice(0).join(' ; ');

    const p = await stage.phone(newOne());
    await open(p);
    // Below the notices of the home screen stands how well a trade would be hidden: one gap between all of them, and their signs below each other.
    await home(p);
    await p.locator('#hidden .stand.unasked').waitFor();
    const [note, stand] = [await standsAt(p, '#notices > .note:last-child'), await standsAt(p, '#hidden .stand')];
    const sign = (what: string): Promise<number> => p.locator(what).first().evaluate((e: Element) => ((r) => r.left + r.width / 2)(e.getBoundingClientRect()));
    inLine('the gap between two cards', stand.box.top - note.box.bottom, 8);
    inLine('their signs', await sign('#notices > .note:last-child > svg'), await sign('#hidden .stand > svg'));
    inLine('their words', note.left, stand.left);
    check('in line: the card about how well one is hidden stands like the notices above it', !odd.length, all());

    await amount(p, 'buy', 'PEPE', '');
    // WebKit does not tell how a placeholder looks. It answers with the field itself, and that is of another colour.
    const empties: string[] = await p.evaluate(`(() => {
      const field = document.querySelector('#amount'), nought = getComputedStyle(field, '::placeholder');
      return nought.color === getComputedStyle(field).color ? [] : [nought.fontWeight, getComputedStyle(document.querySelector('#about .none')).fontWeight];
    })()`);
    check('in line: as long as nothing is typed, both of the noughts are of one weight', (empties.length === 2 || !inChromium) && empties[0] === empties[1], empties.join());
    await p.locator('[data-key="5"]').click();
    await p.locator('#see').click();
    await p.locator('#approve:not([disabled])').waitFor();
    // The boxes, the black glass between them, and the small print: all of their words begin and end on the same two lines.
    const edges = async (where: string) => {
      const [box, glass, print] = [await standsAt(p, '.leg .label > :first-child'), await standsAt(p, '.glance h2'), await standsAt(p, '.group.print .kv > :first-child')];
      const [sum, bar, fee] = [await standsAt(p, '.leg .label > :last-child'), await p.locator('.glance .bar').evaluate((e: Element) => e.getBoundingClientRect().right), await standsAt(p, '.group.print .kv > :last-child')];
      inLine(`${where}, on the left`, box.left, glass.left, print.left);
      inLine(`${where}, on the right`, sum.right, bar, fee.right);
    };
    await edges('the last look');
    check('in line: the boxes of the last look, the black glass between them and the small print', !odd.length, all());

    // On its way the glass closes over what is lime: over all of it, and over nothing else.
    await p.locator('#approve').click();
    await p.locator('.making .yours').waitFor();
    const closes: Array<[number, number, number, number]> = await p.evaluate(`['.yours', '.closing .bar'].map((x) => ((r) => [r.left, r.right, r.top, r.bottom])(document.querySelector('.making ' + x).getBoundingClientRect()))`);
    closes[0]!.forEach((at, i) => inLine(`the glass and the lime, ${['left', 'right', 'top', 'bottom'][i]}`, at, closes[1]![i]!));
    check('in line: the glass that closes over the address is as large as the lime below it', !odd.length, all());

    // What is red on a page of the public record ends where the other values do, and so does the glass.
    const arrived = async (look: object) => {
      const q = await stage.phone(newOne({ deposit: { token: usdt(30), gas: 10n ** 15n, allowance: 0n } }), look);
      await open(q);
      await wordsNoted(q);
      await visit(q, `${web}?screen=deposit`);
      await q.locator('#move').waitFor();
      return q;
    };
    const d = await arrived({});
    const [time, red] = [await standsAt(d, '.paper .kv > :last-child'), await standsAt(d, '.paper .open')];
    inLine('a red address and the value above it', time.right, red.box.right);
    check('in line: a red address ends where the values above it do', !odd.length, all());
    // They were asked for BNB, so what that is for has a row of its own.
    check('deposit: whoever pays the network fee reads that there is one, next to what AnomaPay takes', /^AnomaPay 수수료 없음 네트워크 수수료 BNB 1센트쯤 걸리는 시간 1분쯤$/.test(await text(d, '.group.print')), await text(d, '.group.print'));

    // How a deposit address falls into lines, for a hundred that are made up here: the letters in it are not all as wide.
    const fallen: string[] = [];
    for (const [text, widths] of [[1, [320, 360, 390, 430]], [1.353, [360, 390, 430]]] as const) {
      const q = await stage.phone(newOne(), { text });
      await open(q);
      await wordsNoted(q);
      await visit(q, `${web}?screen=deposit`);
      await q.locator('.where .addr').waitFor();
      for (const width of widths) {
        await q.setViewportSize({ width, height: 844 });
        const ways: string[] = await q.locator('.where .addr').evaluate((e: Element) => {
          const pieces = [...e.querySelectorAll('i')];
          return Array.from({ length: 100 }, (_, n) => {
            pieces.forEach((x, i) => (x.textContent = (i ? '' : '0x') + [0, 1, 2, 3].map((k) => '0123456789abcdefABCDEF'[(n * 7 + i * 5 + k * 3 + n * i * k) % 22]).join('')));
            const tops = pieces.map((x) => Math.round(x.getBoundingClientRect().top));
            return [...new Set(tops)].map((y) => tops.filter((x) => x === y).length).join('/');
          });
        });
        const wrong = [...new Set(ways)].filter((x) => (text === 1 ? x !== '5/5' : x.endsWith('/1')));
        if (wrong.length) fallen.push(`×${text} on ${width}: ${wrong.join(', ')}`);
      }
    }
    check('in line: an address to compare is two lines of five on any phone, and in larger letters its last piece never stands alone', !fallen.length, fallen.join(' ; '));

    // An AnomaPay address is six lines long or more. Made up again, sixty for each width. Mostly in English:
    // in Korean words are never broken, which keeps the last letters together on top of the rule for that.
    const torn: string[] = [];
    for (const [lang, text, widths] of [['en', 1, [320, 360, 390, 430]], ['en', 1.353, [360, 390, 430]], ['ko', 1.353, [360]]] as const) {
      const q = await stage.phone(newOne(), { lang, text });
      await open(q);
      await wordsNoted(q);
      await visit(q);
      await q.locator('[data-do=settings]').click();
      await q.locator('[data-do=account]').click();
      await q.locator('.sheet .long').waitFor();
      for (const width of widths) {
        await q.setViewportSize({ width, height: 844 });
        const least: number = await q.locator('.sheet .long').evaluate((e: Element) => {
          const texts: Text[] = [];
          for (const walk = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); walk.nextNode(); ) texts.push(walk.currentNode as Text);
          const range = document.createRange();
          return Math.min(...Array.from({ length: 60 }, (_, n) => {
            texts.forEach((x, i) => (x.data = [...x.data].map((_c, k) => '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz'[(n * 11 + i * 17 + k * k * 7 + n * k * 3) % 58]).join('')));
            const tops = texts.flatMap((x) => [...x.data].map((_c, k) => (range.setStart(x, k), range.setEnd(x, k + 1), Math.round(range.getBoundingClientRect().top / 4))));
            return tops.filter((y) => y === tops.at(-1)).length;
          }));
        });
        if (least < 8) torn.push(`${lang} ×${text} on ${width}: ${least}`);
      }
    }
    check('in line: the last line of an AnomaPay address is never shorter than the eight letters that are compared', !torn.length, torn.join(' ; '));

    // On the phones that most people have, and on the narrowest, nothing is torn that belongs together.
    const review = async (look: object, what: 'buy' | 'send', practice = false) => {
      const q = await stage.phone(newOne(), look);
      if (practice) await visit(q, `${web}?screen=practice`);
      else await open(q);
      await home(q);
      if (what === 'buy') await price(q, 'buy', 'PEPE', '5');
      else {
        await q.locator('[data-do=send]').click();
        await q.locator('#to').fill(`0x${'1'.repeat(40)}`);
        await q.locator('#next').click();
        await q.locator('[data-key="5"]').click();
        await q.locator('#see').click();
        await q.locator('#go:not([disabled])').waitFor();
      }
      return q;
    };
    const GLASS = ['.glance h2', '.glance .both b', '.glance .both small'];
    const FEES = ['.group.print .kv > :first-child', '.group.print .kv > :last-child'];
    await onOneLine(await review({ lang: 'en', width: 360, height: 800 }, 'send'), 'a payment on 360', 'h1', ...GLASS, ...FEES);
    await onOneLine(await review({ lang: 'en', width: 360, height: 800 }, 'buy', true), 'pretend money on 360', 'h1');
    for (const lang of ['ko', 'en'] as const) {
      const narrow = { lang, width: 320, height: 568 };
      const buy = await review(narrow, 'buy');
      await onOneLine(buy, `a purchase on 320 (${lang})`, ...GLASS, ...FEES);
      const [market, ring] = [await standsAt(buy, '.leg:nth-child(2) .label > :last-child'), await standsAt(buy, '.flip')];
      if (market.left < ring.box.right + 4) odd.push(`${lang}: ${await text(buy, '.leg:nth-child(2) .label > :last-child')} begins under the ring of the arrow`);
      const pay = await review(narrow, 'send');
      await onOneLine(pay, `a payment on 320 (${lang})`, ...FEES);
      const rows: number[] = await pay.locator('.whom .addr i').evaluateAll((x: Element[]) => x.map((e) => Math.round(e.getBoundingClientRect().top)));
      if (rows.filter((y) => y === rows[0]).length !== 5 || new Set(rows).size !== 2) odd.push(`${lang}: the address to compare in rows of ${[...new Set(rows)].map((y) => rows.filter((x) => x === y).length).join('/')}`);
    }
    // A fee in BNB is a long number.
    const coins = await stage.phone(newOne({ holds: [['USDT', '40'], ['WBNB', '0.05']] }), { width: 360, height: 800 });
    await open(coins);
    await home(coins);
    await coins.locator('[data-do=send]').click();
    await coins.locator('#to').fill(`0x${'1'.repeat(40)}`);
    await coins.locator('#next').click();
    await choose(coins, 'WBNB');
    for (const k of '0.0031') await coins.locator(`[data-key="${k}"]`).click();
    await coins.locator('#see').click();
    await coins.locator('#go:not([disabled])').waitFor();
    await onOneLine(coins, 'a payment in BNB on 360', '.group.print .kv > :first-child', '.group.print .dotted > span');
    check('on one line: titles, what stands on the glass, and each fee with its name, also on narrow phones, and an address in two rows of five', !odd.length, all());

    // Next to the address its name would have no room there.
    const own = await stage.phone(newOne(), { lang: 'en', width: 320, height: 568 });
    await open(own);
    await home(own);
    await own.locator('[data-do=settings]').click();
    const addressed = '.row:has(> .value > .addr)';
    await own.locator(addressed).first().waitFor();
    await onOneLine(own, 'the settings on 320 (en)', `${addressed} > :first-child > *`, `${addressed} > .value`);
    check('on one line: a row of the settings with an address in it, the name and the address each', (await own.locator(addressed).count()) > 0 && !odd.length, all());

    // The bars of how well one is hidden begin and end where the words of their card do, on a phone of any width.
    for (const width of [320, 390]) {
      const fresh = await stage.phone(newOne(), { width, height: 700 });
      await visit(fresh, `${web}?screen=practice`);
      await home(fresh);
      await fresh.locator('#first').click();
      // With others there the last trade is no news on the home screen, and the bars have its place.
      await fresh.locator('#tell b[data-level=easy]').waitFor();
      await fresh.locator('#no').click();
      await fresh.locator('#tell b[data-level=hard]').waitFor();
      await fresh.locator('#approve:not([disabled])').click();
      await fresh.locator('.gotten ~ .twice').waitFor({ timeout: 40_000 });
      await fresh.locator('#done').click();
      await fresh.locator('#hidden .stand .sums').waitFor();
      await still(fresh);
      const [first, bars, arrow] = [await standsAt(fresh, '#hidden .stand .name'), await fresh.locator('#hidden .sums').evaluate((e: Element) => ((r) => [r.left, r.right])(e.getBoundingClientRect())), await fresh.locator('#hidden .stand > svg').evaluate((e: Element) => e.getBoundingClientRect().right)];
      inLine(`the bars on ${width}, on the left`, first.left, bars[0]!);
      const card = await fresh.locator('#hidden .stand').evaluate((e: Element) => ((r) => [r.left, r.right])(e.getBoundingClientRect()));
      inLine(`the bars on ${width}, on the right`, bars[1]!, arrow, card[1]! - (first.left - card[0]!));
    }
    check('in line: the bars on the home screen with the words and the arrow of their card', !odd.length, all());

    // In larger letters a value may take two lines: both end where all the others do. In the largest every value stands below its name.
    const big = await review({ text: 1.353 }, 'buy');
    const ends: number[] = await big.locator('.group.print .kv > :last-child').evaluateAll((x: Element[]) => x.flatMap((e) => [...e.querySelectorAll('.dotted > span'), ...(e.querySelector('.dotted') ? [] : [e])].map((part) => {
      const words = document.createRange();
      words.selectNodeContents(part);
      return words.getBoundingClientRect().right;
    })));
    inLine('the ends of the values in larger letters', ...ends);
    // So on the white card, and so on the black glass.
    let rows = 0;
    for (const [q, row] of [[await review({ text: 1.941 }, 'buy'), '.group.print .kv'], [await arrived({ text: 1.941 }), '.paper .kv']] as const)
      for (let no = 0; no < (await q.locator(row).count()); no++, rows++) {
        const [name, value] = [await standsAt(q, `${row} > :first-child`, no), await standsAt(q, `${row} > :last-child`, no)];
        // A red address has a ground of its own, and that begins where the name does.
        inLine('a name and its value in the largest letters', name.left, Math.min(value.left, value.box.left));
        if (value.top < name.bottom - 2) odd.push(`${await text(q, `${row} >> nth=${no}`)}: beside each other`);
      }
    check('in line: the small print in larger letters, too, and what stands on the glass', ends.length >= 4 && rows >= 7 && !odd.length, `${rows} rows; ${all()}`);

    // By night whatever can be pressed is lighter than what it lies on, and black glass lighter than what is empty.
    const night = await stage.phone(newOne(), { dark: true });
    await visit(night, `${web}?screen=practice`);
    await night.locator('.ribbon').waitFor();
    const leave = await standsOut(night, '.ribbon button');
    const lighter: boolean = await night.evaluate(`(() => { const [a, b] = ['.ribbon button', '.ribbon'].map((x) => getComputedStyle(document.querySelector(x)).backgroundColor.match(/\\d+/g).slice(0, 3).reduce((n, c) => n + Number(c), 0)); return a > b; })()`);
    check('by night: the button that ends practice stands out from its strip, and is no hole in it', leave > 1.2 && lighter, `${leave.toFixed(2)} ${lighter}`);
  },

  // Each phone has steps for its letters, and the screens are looked at in those: where they change their order, and where they hold the least.
  async 'larger text: every screen, in the steps of an Android phone'() {
    const android = { width: 360, height: 740 };
    await Promise.all(([[1.15, 'en'], [1.3, 'ko'], [1.5, 'en'], [2, 'ko']] as const).map(([text, lang]) => everyScreen(`android-${text}`, { ...android, lang, text })));
  },
  async 'larger text: every screen, in the steps of an iPhone'() {
    await Promise.all(([[1.353, 'ko'], [1.941, 'en'], [3.118, 'ko']] as const).map(([text, lang]) => everyScreen(`iphone-${text}`, { lang, text })));
    // Whoever needs large letters often makes everything larger, too, and then a small iPhone is 320 pixels wide.
    await Promise.all(([[0.824, 'ko'], [1.235, 'en'], [3.118, 'en']] as const).map(([text, lang]) => everyScreen(`small-iphone-${text}`, { width: 320, height: 568, lang, text })));
  },
  async 'every screen: on a phone that lies on its side'() {
    await everyScreen('sideways', { width: 844, height: 390 });
  },

  async 'larger text: what has to stay as it is'() {
    // On an ordinary phone, with letters twice as large, what one does next is still in the window.
    const seen: string[] = [];
    const inWindow = async (p: any, what: string) => {
      const below = await p.locator(what).first().evaluate((e: Element) => (scrollTo(0, 0), Math.round(e.getBoundingClientRect().bottom - innerHeight)));
      if (below > 0) seen.push(`${what} ${below} px below`);
    };
    for (const look of [{ lang: 'ko', text: 2 }, { lang: 'en', text: 2 }, { lang: 'ko', text: 1.5, width: 360, height: 740 }, { lang: 'en', text: 1.5, width: 360, height: 740 }] as const) {
      const [empty, full] = [await stage.phone(newOne({ holds: [], past: [] }), look), await stage.phone(newOne(), look)];
      await open(empty);
      await empty.locator('.empty .pill').first().waitFor();
      await inWindow(empty, '.empty .pill');
      await open(full);
      await home(full);
      // The card has a second side, and that one says more. The one in front is no higher for it.
      const air: number = await full.evaluate(`(() => { const at = (s) => document.querySelector('.front ' + s).getBoundingClientRect(); return Math.round(at('#total').top - at('.name').bottom); })()`);
      if (air > 60) seen.push(`${air} px of nothing in the card`);
      await full.locator('[data-do=buy]').first().click();
      // What is wrong with an amount is said in that button, too.
      for (const amount of ['5', '99999', '1,5']) {
        await full.locator('#amount').fill(amount);
        await inWindow(full, '#see');
      }
    }
    check('letters twice as large, or half as large again on a narrow phone: the button for the next step is in the window, in an empty account and below the number pad, whatever it says', !seen.length, seen.join(', '));

    // The web view of an Android phone draws every letter larger, and leaves all lengths as they are.
    const p = await stage.phone(newOne(), { lang: 'en' });
    await visit(p, `${web}?screen=practice`);
    await home(p);
    const told = () => p.evaluate("[document.documentElement.dataset.text ?? '', getComputedStyle(document.documentElement).getPropertyValue('--zoom')].join(' ')");
    const before = await told();
    await p.addStyleTag({ content: '#letter#letter i { width: 17px; font-size: 34px; }' });
    check('larger text on an Android phone, where only the letters grow, is noticed as well', before === ' 1' && (await until(async () => (await told()) === 'huge 2', 3000)), `${before} | ${await told()}`);
    await p.addStyleTag({ content: '.sheet .big { font-size: 76px !important; }' });
    await p.locator('[data-do=offer][data-with=PEPE]').click();
    const lines = await p.locator('#price').evaluate((e: HTMLElement) => {
      const all = document.createRange();
      all.selectNodeContents(e);
      return `${e.innerText} on ${all.getClientRects().length}, ${e.scrollWidth <= e.clientWidth ? 'in' : 'over'}`;
    });
    check('and the price on the sheet of a coin stays on one line, or it would be read as another one', lines === '$0.000004 on 1, in', lines);
    // The same for the titles, which name an amount and its coin.
    await p.locator('#closesheet').click();
    await p.addStyleTag({ content: ':root { --more: 60px !important; }' });
    await price(p, 'buy', 'WBNB', '10');
    const titles = [await titleOf(p)];
    await p.locator('#approve').click();
    await p.locator('.making').waitFor();
    titles.push(await titleOf(p));
    await p.locator('.gotten ~ .twice').waitFor({ timeout: 40_000 });
    titles.push(await titleOf(p));
    check('and no title is torn: it gives way by its size', titles.length === 3 && titles.every(({ whole }) => whole), titles.map(({ said, whole }) => said + (whole ? '' : ' (torn)')).join(' | '));
  },

  async 'on a computer'() {
    const [odd, called]: string[][] = [[], []];
    /** Where the frame stands, and what it is there for: the screen, and the sheet that lies on it. */
    const places = (p: any): Promise<{ frame: number[]; app: number[]; sheet?: number[]; desk: string }> =>
      p.evaluate(() => {
        const s = getComputedStyle(document.body, '::before');
        const sides = (e: Element) => (({ left, right, top, bottom }) => [left, right, top, bottom].map(Math.round))(e.getBoundingClientRect());
        const [left, top, width, height] = [s.left, s.top, s.width, s.height].map(parseFloat);
        const [sheet, desk] = [document.querySelector('.sheet'), document.querySelector<HTMLElement>('#desk')];
        return {
          frame: s.position === 'fixed' ? [left, left + width, top, top + height].map(Math.round) : [],
          app: sides(document.querySelector('#app')!), ...(sheet && { sheet: sides(sheet) }),
          desk: desk?.checkVisibility() ? desk.innerText.replace(/\s+/g, ' ').trim() : '',
        };
      });
    for (const [lang, width, height] of [['en', 1440, 789], ['ko', 1280, 720], ['ko', 1024, 768], ['en', 2560, 1300]] as const) {
      const p = await stage.phone(newOne(), { lang, width, height });
      await visit(p);
      await p.locator('#open').waitFor();
      odd.push(...(await measure(p)).map((x) => `${lang} ${width}, at first: ${x}`));
      await open(p);
      await home(p);
      await shot(p, `computer-${lang}-${width}`);
      const read = [await text(p)];
      await manage(p);
      read.push(await text(p));
      await goBack(p);
      await goBack(p);
      await home(p);
      if (!read.every((x) => /device|기기/.test(x)) || read.some((x) => /phone|폰/i.test(x))) called.push(`${lang} ${width}: ${read.map((x) => /.{0,30}(?:phone|폰|device|기기).{0,20}/i.exec(x)?.[0] ?? 'nothing').join(' / ')}`);
      const { frame, app, desk } = await places(p);
      if (frame.slice(0, 2).join() !== app.slice(0, 2).join() || frame[2] < 22 || height - frame[3] !== frame[2]) odd.push(`${lang} ${width}: the frame at ${frame}, the screen at ${app}`);
      if (/Made for your phone\./.test(desk) !== (lang === 'en' && width >= 1080) || /폰에서 쓰는 앱입니다\./.test(desk) !== (lang === 'ko' && width >= 1080)) odd.push(`${lang} ${width}: beside it stands “${desk.slice(0, 60)}”`);
      await p.locator('[data-do=coin]').first().click();
      await p.locator('.sheet').waitFor();
      await shot(p, `computer-sheet-${lang}-${width}`);
      const { sheet } = await places(p);
      if (sheet!.slice(0, 2).join() !== frame.slice(0, 2).join() || sheet![3] !== frame[3] || sheet![2] < frame[2]) odd.push(`${lang} ${width}: the sheet at ${sheet}`);
    }
    check('on a computer: the app stands in the shape of a phone, its sheets inside that, and beside it how to open it on one', !odd.length, odd.join(' | '));
    check('on a computer: the app speaks of this device, and nowhere of a phone', !called.length, called.join(' | '));
    const payer = await stage.phone(newOne(), { width: 1440, height: 789 });
    await open(payer);
    await home(payer);
    await wordsNoted(payer);
    const beside = () => payer.locator('#desk .code').isVisible();
    const before = await beside();
    await payer.locator('[data-do=deposit]').first().click();
    await payer.locator('.qr').waitFor();
    check('on a computer: beside the code that money is sent to there is no other one', before && !(await beside()), `${before} ${await beside()}`);
    const inside = await stage.phone(newOne(), { width: 1440, height: 789 });
    await open(inside, `${web}?screen=create${signedIn(9996)}`);
    const { frame, desk } = await places(inside);
    check('in the wide window of Telegram there is no phone around it', !frame.length && !desk, `${frame} ${desk}`);
  },

  async 'other windows, and other ways to look at it'() {
    // Letters differ in width, and an address is made of whichever come. These are the widest.
    const cards: string[] = [];
    for (const lang of ['en', 'ko'] as const) {
      const p = await stage.phone(newOne(), { lang, width: 360, height: 740 });
      await open(p);
      await home(p);
      await throughOthers(p);
      for (const width of [320, 360, 375, 390, 412]) {
        await p.setViewportSize({ width, height: 740 });
        await p.evaluate(() => (document.querySelector('#versus .naked .open')!.textContent = '0xAAAA…\u2060AAAA'));
        cards.push(...(await measure(p, false)).map((x) => `${lang} ${width}: ${x}`));
      }
    }
    check('what others see: the card fits on phones of every width, whatever letters the address is made of', cards.length === 0, cards.join(' ; '));

    // The next screen comes in from the side. Whatever stands out there meanwhile must not make the page wider.
    const slides = await stage.phone(newOne(), { lang: 'en', width: 360, height: 740 });
    await open(slides);
    await home(slides);
    const over: number = await slides.evaluate(`new Promise((ok) => {
      const { scrollingElement: page } = document;
      let [most, until] = [0, performance.now() + 700];
      const look = () => ((most = Math.max(most, page.scrollWidth - page.clientWidth)), performance.now() < until ? requestAnimationFrame(look) : ok(most));
      document.querySelector('[data-do=send]').click();
      requestAnimationFrame(look);
    })`);
    check('a screen that slides in never makes the page wider than the phone', over === 0 && (await slides.locator('#to').isVisible()), `${over} px`);

    // In the middle of its box a number floats, and the name of it as well.
    const floating: string[] = [];
    for (const [text, height] of [[1, 844], [1, 690], [1, 600], [1.35, 844]] as const) {
      const p = await stage.phone(newOne(), { text, height });
      const boxes = async (where: string) => {
        await p.locator('.chip[data-n="5"]').click();
        await pause(400);
        const far: number[] = await p.evaluate(`[...document.querySelectorAll('.leg')].flatMap((box) => {
          const [all, name, much] = [box, box.querySelector('.label'), box.querySelector('.figure')].map((e) => e.getBoundingClientRect());
          return [name.top - all.top, all.bottom - much.bottom].map(Math.round);
        })`);
        if (far.some((n) => n > (inWebkit ? 24 : 20))) floating.push(`${where}, ${height} high, text ${text}: ${far.join()}`);
      };
      await open(p);
      await home(p);
      // In a low window the arrow between two boxes would lie on the words, so there they do stay in the middle.
      if (height > 640) {
        await p.locator('[data-do=buy]').click();
        await boxes('buying');
        await goBack(p);
        await home(p);
      }
      await p.locator('[data-do=send]').click();
      await p.locator('#to').fill(`0x${'1'.repeat(40)}`);
      await p.locator('#next').click();
      await boxes('sending');
    }
    check('in a box for an amount the name stands at the top and the number at the foot, however high the window and however large the text', !floating.length, floating.join(' | '));

    // Where an amount is typed everything is on the window at once, so with its height everything else changes. The bars of a browser take what they like of it.
    const crowded: string[] = [];
    for (const [lang, text] of [['ko', 1], ['en', 1], ['ko', 1.35]] as const) {
      const p = await stage.phone(newOne(), { lang, text, height: 860 });
      const everywhere = async (where: string) => {
        for (const [width, step] of [[320, 20], [375, 60], [390, 20]])
          for (let height = 500; height <= 860; height += step) {
            await p.setViewportSize({ width, height });
            crowded.push(...(await measure(p, false)).map((x) => `${lang} ×${text} ${where}, ${width} × ${height}: ${x}`));
          }
        await p.setViewportSize({ width: 390, height: 860 });
      };
      await open(p);
      await home(p);
      await p.locator('[data-do=buy]').click();
      await p.locator('.chip[data-n="10"]').click();
      await everywhere('buying');
      await goBack(p);
      await home(p);
      await p.locator('[data-do=sell]').click();
      await p.locator('.chip').last().click();
      await everywhere('selling');
      await goBack(p);
      await home(p);
      await p.locator('[data-do=send]').click();
      await p.locator('#to').fill(`0x${'1'.repeat(40)}`);
      await p.locator('#next').click();
      await p.locator('.chip[data-n="10"]').click();
      await everywhere('sending');
    }
    check('where an amount is typed, in windows of every height: room for a finger on everything, and nothing lies on something else', !crowded.length, `${crowded.length}: ${crowded.join(' ; ')}`);

    // As low as a window gets at 400 % zoom, or a phone that is held sideways.
    const low = await stage.phone(newOne(), { lang: 'en', width: 320, height: 256 });
    await visit(low, `${web}?screen=practice`);
    await home(low);
    await low.locator('[data-do=buy], #else').first().click();
    await low.locator('#pick').click();
    await low.locator('[data-do=choose]').first().waitFor();
    await pause(600);
    const hidden: string[] = await low.evaluate(`[...document.querySelectorAll('[data-do=choose]')].filter((row) => {
      row.scrollIntoView({ block: 'center' });
      const r = row.getBoundingClientRect();
      return ![r.top + 2, r.bottom - 2].every((y) => row.contains(document.elementFromPoint(r.left + r.width / 2, y)));
    }).map((row) => row.dataset.with)`);
    await low.locator('[data-do=choose]').last().click();
    await low.locator('.over').waitFor({ state: 'detached' });
    check('a window as low as at 400 % zoom: every coin of the list can be seen and pressed', hidden.length === 0, hidden.join(', '));

    // Numbers are made to fit by measuring them, which must not wait for a movement that this person has switched off.
    const calm = await stage.phone(newOne(), { lang: 'en', width: 360, height: 740, calm: true });
    await visit(calm, `${web}?screen=practice`);
    await home(calm);
    await calm.locator('[data-do=buy], #else').first().click();
    await choose(calm, 'PEPE');
    const cut: string[] = [];
    for (const n of [10, 25, 10]) {
      await calm.locator(`.chip[data-n="${n}"]`).click();
      await calm.locator('#about', { hasText: /\d,\d{3},\d{3}/ }).waitFor();
      cut.push(...(await measure(calm, false)).map((x) => `${n}: ${x}`));
    }
    check('with as little movement as possible, long numbers are made to fit all the same', cut.length === 0, cut.join(' ; '));

    // Windows can put its own few colours over everything.
    const plain = await stage.phone(newOne(), { lang: 'en' });
    await plain.emulateMedia({ forcedColors: 'active' });
    await visit(plain, `${web}?screen=practice${signedIn(6767, 'en')}`);
    await home(plain);
    const same = async (where: string) => (await measure(plain)).filter((x) => /^(same|ring|painted dot)/.test(x)).map((x) => `${where}: ${x}`);
    const alike = await same('home');
    await plain.locator('[data-do=buy], #else').first().click();
    await plain.locator('.chip[data-n="10"]').click();
    alike.push(...(await same('buying')));
    await plain.locator('#see').click();
    await plain.locator('#approve:not([disabled])').waitFor();
    alike.push(...(await same('the last look')));
    for (const at of ['.chip[data-n="10"]', '[data-do=settings]']) {
      await goBack(plain);
      await plain.locator(at).waitFor();
    }
    await plain.locator('[data-do=settings]').click();
    alike.push(...(await same('settings')));
    /** How the switch over the amounts looks, and how it does once it has been pressed. */
    const cover = plain.locator('.row[data-do=cover] .switch');
    const looks = () => cover.evaluate((e: Element) => [getComputedStyle(e).backgroundColor, getComputedStyle(e).borderTopWidth].join(' '));
    const off = await looks();
    await cover.click();
    await until(async () => (await looks()) !== off, 5000);
    const on = await looks();
    check('in the few colours of a high-contrast theme one still sees what is chosen, and which switch is on', alike.length === 0 && on !== off && /1px$/.test(off), [...alike, off, on].join(' ; '));

    // Each screen begins at its top, and the way back leads to where one was.
    const slow = newOne();
    slow.stages = Array(8).fill('proofGeneration');
    const long = await stage.phone(slow, { height: 520 });
    await open(long);
    await home(long);
    const at = () => long.evaluate('Math.round(scrollY)');
    await long.locator('[data-do=records]').scrollIntoViewIfNeeded();
    // Where one was is what one pressed, and where it stood: until then, and until the next screen is there, what comes in
    // further up may still move the page, and the browser moves along with it.
    const stood = () => long.evaluate("Math.round(document.querySelector('[data-do=records]').getBoundingClientRect().top)");
    await long.evaluate("addEventListener('click', () => (window.__left = [Math.round(scrollY), Math.round(document.querySelector('[data-do=records]').getBoundingClientRect().top)]), { capture: true, once: true })");
    await long.locator('[data-do=records]').click();
    const [left, stands]: [number, number] = await long.evaluate('window.__left');
    await listed(long);
    const begins = await at();
    await long.locator('#back').click();
    await home(long);
    const [back, again] = [await at(), await stood()];
    /** What stood on the screen at that moment, should it ever have been too short to go back to where one was. */
    const high: string = again === stands ? '' : await long.evaluate("' with ' + [...document.querySelectorAll('#body > *')].map((e) => `${e.id} ${e.offsetHeight}`).join(', ')");
    // Then a trade. Once it is approved the browser's list is wound back to where the amount was typed, and the
    // browser remembers how far that screen had been moved. The new one must be high enough to be moved as far.
    await long.setViewportSize({ width: 390, height: 440 });
    const down = async () => (await long.evaluate("scrollTo({ top: 9999, behavior: 'instant' })"), await at());
    await long.locator('[data-do=buy], #else').first().click();
    await choose(long, 'PEPE');
    await long.locator('.chip[data-n="10"]').click();
    const typed = await down();
    await long.evaluate("document.querySelector('#see').click()");
    await long.locator('#approve:not([disabled])').waitFor();
    const read = await down();
    await long.locator('#approve').click();
    await long.locator('.making').waitFor();
    await pause(500);
    check('a new screen begins at its top, and the way back leads to where one was', left > 40 && begins === 0 && again === stands && typed > 40 && read > 40 && (await at()) === 0, `home ${left} (${stands}), history ${begins}, home ${back} (${again})${high}, amount ${typed}, last look ${read}, on its way ${await at()}`);
  },

  async 'what those hear who cannot see the screen'() {
    const world = newOne();
    const p = await stage.phone(world, { lang: 'en' });
    await visit(p);
    await p.locator('#open').click();
    await p.locator('#later').waitFor();
    await wordsNoted(p);
    await listen(p);
    /** How often something was said that holds these words. */
    const times = async (what: RegExp) => (await heard(p)).filter((x) => what.test(x)).length;
    const twice = async () => (await heard(p)).filter((x, i, all) => all.indexOf(x) !== i);
    /** Where the keyboard has gone since, and with it the voice, and when. */
    await p.evaluate("(window.went = []), document.addEventListener('focusin', (e) => went.push([e.target.localName, performance.now()]))");
    const went = (): Promise<Array<[string, number]>> => p.evaluate('went');
    await p.locator('#later').click();
    await home(p);
    await pause(1200);
    const [first, title] = [(await heardAt(p))[0], (await went()).at(-1)!];
    check('heard: the balance once it is there, and only once, and it does not cut off the title', (await times(/^Your balance: \$54\.00$/)) === 1 && title[0] === 'h1' && first - title[1] >= 500, `${Math.round(first - title[1])} ms after the ${title[0]}: ${(await heard(p)).join(' | ')}`);
    const named = await p.locator('[data-do=coin]', { hasText: 'PEPE' }).getAttribute('aria-label');
    check('heard: of a coin each number with its name, for the eye tells them apart by their place', named === 'PEPE $0.000004, Worth $4.00, You have 1,000,000, Since you bought +5.3%', named!);
    // A screen reader that loses the button it was on says the title of the new screen only if that comes a moment later.
    await p.evaluate('void (went.length = 0)');
    await p.locator('[data-do=settings]').press('Enter');
    await until(() => p.evaluate("document.activeElement.localName === 'h1'"));
    const ways = await went();
    check('heard: the title of a new screen, a moment after the button that was pressed is gone', ways.map(([what]) => what).join() === 'button,main,h1' && ways[2][1] - ways[1][1] >= 200, ways.map(([what, at]) => `${what} ${Math.round(at - ways[0][1])}`).join(', '));
    await p.locator('#back').click();
    await home(p);
    // What was read out of the two pages does not lie about any longer than it takes to hear it.
    const aloud = (): Promise<string> => p.evaluate("document.getElementById('aloud').textContent");
    await p.locator('#eyes [data-at="1"]').click();
    await p.locator('#versus .naked .apart').click();
    await until(async () => (await aloud()) !== '');
    const readOut = await aloud();
    await p.locator('#eyes [data-at="0"]').click();
    const afterwards = await aloud();
    check('heard: what an ordinary bot would have shown is read out, and gone as soon as one turns back', /With an ordinary bot\. \$54\.00\. Your coins 2 kinds\. Address 0x/.test(readOut) && afterwards === '', `${readOut} | ${afterwards}`);
    if (inChromium) {
      // Whatever listens for a press itself makes Firefox tell a screen reader that all in it can be clicked, each title and each word.
      await p.locator('[data-do=coin]').first().click();
      await p.locator('.sheet').waitFor();
      const cdp = await p.context().newCDPSession(p);
      const listening: string[] = [];
      for (const what of ['body', '#app', '.screen', '#body', '.over', '.sheet', '.inner']) {
        const { result } = await cdp.send('Runtime.evaluate', { expression: `document.querySelector('${what}')` });
        const { listeners } = await cdp.send('DOMDebugger.getEventListeners', { objectId: result.objectId });
        if (listeners.some((l: { type: string }) => l.type === 'click')) listening.push(what);
      }
      check('heard: no title and no text is called something that can be pressed', !listening.length, listening.join());
      await p.locator('#closesheet').click();
      await p.locator('.over').waitFor({ state: 'detached' });
    }

    await p.locator('[data-do=buy], #else').first().click();
    await p.locator('#pick').click();
    await listen(p);
    await p.locator('#find').fill('dog');
    await until(async () => (await times(/^\d+ found$/)) > 0, 3000);
    await p.locator('#find').fill('dogzz');
    await until(async () => (await times(/^Nothing/)) > 0, 3000);
    const search = await heard(p);
    check('heard: how many coins a search has found, and that there is none', /^\d+ found \| Nothing has that name\.?$/.test(search.join(' | ')), search.join(' | '));
    await p.locator('#clear').click();
    await p.locator('[data-do=choose][data-with="PEPE"]').click();
    await p.locator('.over').waitFor({ state: 'detached' });
    await p.locator('#about', { hasText: '0' }).waitFor();
    await listen(p);
    // In one go, however busy this machine is.
    await p.evaluate(`for (const k of '10') document.querySelector('[data-key="' + k + '"]').click()`);
    await pause(1200);
    const typed = await heard(p);
    check('heard: the sum that was typed on the pad, once the finger rests', typed.length === 1 && /^10 USDT, ≈\s?2,\d{3},\d{3} PEPE$/.test(typed[0]), typed.join(' | '));

    await listen(p);
    await p.locator('#see').click();
    await p.locator('#approve:not([disabled])').waitFor();
    await p.locator('[data-do=explain]').waitFor();
    await pause(300);
    const review = await heard(p);
    check('heard: the last look with its numbers, and nothing of it before they are there', review.filter((x) => /2,\d{3},\d{3} PEPE/.test(x)).length === 2 && /You pay 10\.05 with fee 10 USDT You get .*2,\d{3},\d{3} PEPE AnomaPay’s fee 0\.05 USDT Duration About a minute You get at least 2,\d{3},\d{3} PEPE/.test(review.join(' ')) && (await twice()).length === 0, review.join(' | '));

    world.stages = Array(8).fill('proofGeneration');
    await listen(p);
    await p.locator('#approve').click();
    await p.locator('.making').waitFor();
    await until(async () => (await times(/hiding who did it/)) > 0);
    await until(async () => (await times(/slow part/)) > 0 && (await times(/leave this screen/)) > 0);
    const steps = await heard(p);
    /** What was said although it had been said before, on its own or in a longer sentence. */
    const again = steps.filter((x, i) => steps.slice(0, i).some((y) => y.includes(x)));
    check('heard: each step on its way once, by itself, and never that the money is there before it is', again.length === 0 && steps.filter((x) => /hiding who did it/.test(x)).join() === 'AnomaPay is hiding who did it. This is the slow part.' && (await times(/leave this screen/)) === 1 && !steps.some((x) => /In your account/.test(x)) && (await twice()).length === 0, steps.join(' | '));
    await p.locator('.gotten ~ .twice').waitFor({ timeout: 60_000 });
    await p.locator('#done').click();
    await home(p);

    // It fails while its owner is back at the balance already.
    world.outcome = 'failed';
    world.stages = Array(4).fill('proofGeneration');
    await price(p, 'buy', 'PEPE', '5');
    await p.locator('#approve').click();
    await p.locator('.making').waitFor();
    await p.locator('#home').click();
    await home(p);
    await listen(p);
    await until(async () => (await times(/not bought/)) > 0, 30_000);
    await pause(1500);
    check('heard: that a trade has failed, without being asked, once and nothing else with it', /^PEPE was not bought$/.test((await heard(p)).join(' | ')), (await heard(p)).join(' | '));
    world.outcome = 'completed';

    await p.locator('[data-do=send]').click();
    await p.locator('#to').fill(`0x${'1'.repeat(40)}`);
    await p.locator('#next').click();
    for (const k of '20') await p.locator(`[data-key="${k}"]`).click();
    await listen(p);
    await p.locator('#see').click();
    await p.locator('#go:not([disabled])').waitFor();
    await pause(600);
    const payment = (await heard(p)).filter((x) => /AnomaPay’s fee/.test(x));
    check('heard: what a payment costs, once, and not before that is known', payment.length === 1 && /AnomaPay’s fee 0\.05 USDT Duration About a minute/.test(payment[0]!), payment.join(' | '));
    await visit(p);
    await home(p);

    await p.locator('[data-do=deposit]').click();
    await p.locator('.qr svg').waitFor();
    await listen(p);
    world.deposit.token = usdt(30);
    await until(async () => (await times(/30 USDT/)) > 0, 30_000);
    check('heard: that money has arrived at the deposit address', (await times(/30 USDT has arrived/)) >= 1, (await heard(p)).join(' | '));
    // With large text, a title that is written anew is made to fit again.
    const large = await p.addStyleTag({ content: ':root { --more: 60px !important; }' });
    world.deposit.token = usdt(1_234_567);
    await until(async () => /1,234,567/.test(await text(p, 'h1')), 30_000);
    const longer = await titleOf(p);
    check('large text: a title that changes by itself is not torn either', longer.said === '1,234,567 USDT has arrived' && longer.whole, `${longer.said}${longer.whole ? '' : ' (torn)'}`);
    await large.evaluate((e: Element) => e.remove());
    world.deposit.token = usdt(30);

    // Whoever goes by keyboard stays where they were, or comes to what stands there instead.
    const place = () => p.evaluate("(document.activeElement === document.body ? 'nowhere' : [document.activeElement.localName, document.activeElement.id, document.activeElement.innerText].join(' ')).replace(/\\s+/g, ' ')");
    await p.locator('#back').click();
    await home(p);
    await settled(p);
    await p.locator('[data-do=coin]').first().focus();
    const row = await place();
    // A price that changes is written into what stands there. Nothing is put in its place. The list of
    // prices is kept for 20 seconds, and this screen looks every 15, so it may take three looks.
    await p.evaluate('window.__had = document.activeElement');
    const worth = await total(p);
    world.moved.PEPE = 1.4;
    const changed = await until(async () => (await total(p)) !== worth, 60_000);
    check('by keyboard: a new price changes a number and nothing around it', changed && (await p.evaluate('document.activeElement === window.__had')), `${worth} | ${await total(p)}`);
    await p.locator('[data-do=coin]').first().press('Enter');
    await p.locator('.sheet').waitFor();
    await p.keyboard.press('Escape');
    await p.locator('.over').waitFor({ state: 'detached' });
    const after = await place();
    await p.locator('[data-do=settings]').click();
    await p.locator('[data-do=words]').click();
    await p.locator('#show').press('Enter');
    await p.locator('#wrote').press('Enter');
    const quiz = await place();
    check('by keyboard: a sheet that closes and a part that is drawn anew leave nobody behind', /^button/.test(row) && /^button/.test(after) && after.split(' ')[1] === row.split(' ')[1] && quiz !== 'nowhere', `${row} | ${after} | ${quiz}`);
  },

  /** Every one of these can be pressed, and no other act does it. A window that the app would open is only written down. */
  async 'what is pressed only now and then'() {
    const world = newOne();
    const p = await stage.phone(world);
    await open(p);
    await home(p);

    /** Pulls a sheet by its edge, and tells how far it came along and whether it was gone afterwards. */
    const pull = async (far: number, slowly: boolean): Promise<string> => {
      await p.locator('[data-do=coin]').first().click();
      const sheet = p.locator('.sheet');
      await sheet.waitFor();
      await until(async () => (await sheet.evaluate((e: HTMLElement) => e.getAnimations().length)) === 0);
      const edge = await p.locator('.grab').boundingBox();
      const [x, y] = [edge.x + edge.width / 2, edge.y + 8];
      await p.mouse.move(x, y);
      await p.mouse.down();
      await p.mouse.move(x, y + far, { steps: slowly ? 6 : 1 });
      if (slowly) await pause(500);
      const along: string = await sheet.evaluate((e: HTMLElement) => e.style.translate);
      await p.mouse.up();
      const gone = await until(async () => (await p.locator('.over').count()) === 0, 900);
      const rests: string = gone ? '' : await sheet.evaluate((e: HTMLElement) => e.style.translate || 'where it was');
      if (!gone) await p.locator('#closesheet').click();
      await until(async () => (await p.locator('.over').count()) === 0);
      return `${along}: ${gone ? 'gone' : rests}`;
    };
    const slow = [await pull(40, true), await pull(130, true)];
    // How short a moment is depends on the machine, so a flick has three tries.
    let flicked = '';
    for (let i = 0; i < 3 && !/gone/.test(flicked); i++) flicked = await pull(60, false);
    check('a sheet follows the finger that pulls it by its edge: a little and it comes back, far or fast and it is gone', [...slow, flicked].join(', ') === '0px 40px: where it was, 0px 130px: gone, 0px 60px: gone', [...slow, flicked].join(', '));

    await p.evaluate("window.__windows = []; window.open = (...what) => void window.__windows.push(what.join(' '))");
    const opened = async (press: string): Promise<string> => {
      await p.locator(press).first().click();
      return p.evaluate("window.__windows.splice(0).join(' and ')");
    };
    await price(p, 'buy', 'PEPE', '3');
    await p.locator('#approve').click();
    await p.locator('.gotten ~ .twice').waitFor({ timeout: 40_000 });
    const record = `https://bscscan.com/tx/${world.submitted[0].hash} _blank noopener,noreferrer`;
    const saysFirst = await text(p, '#open');
    const onReceipt = await opened('#open');
    await p.locator('#done').click();
    await home(p);
    await p.locator('[data-do=record]').first().click();
    const saysThen = await text(p, '.sheet');
    const inHistory = await opened('.sheet #open');
    check('who sees that somebody looks at a public record is said before the first time, and not again', /BscScan/.test(saysFirst) && !/BscScan/.test(saysThen) && /공개 기록 열기/.test(saysThen), `${saysFirst} | ${saysThen}`);
    check('the public record of a trade opens in a window of its own, from the receipt and from the history', [onReceipt, inHistory].every((x) => x === record), [onReceipt, inHistory].join(' | '));
    await p.locator('#closesheet').click();
    await p.locator('[data-do=settings]').click();
    const others = [await opened('[data-do=source]'), await opened('[data-do=licences]'), await opened('[data-do=page]')];
    // To tell a friend: the phone's own window for that, with nothing in it but the web page. Without one it is copied.
    await p.evaluate("navigator.share = async (x) => void (window.__shared = JSON.stringify(x))");
    await p.locator('[data-do=share]').click();
    const shared = await until(async () => !!(await p.evaluate('window.__shared')));
    const passed: string = await p.evaluate('window.__shared');
    await p.evaluate("navigator.share = async () => { throw new DOMException('closed again', 'AbortError') }");
    const closed = await copied(p, '[data-do=share]');
    await p.evaluate('navigator.share = undefined');
    const written = await copied(p, '[data-do=share]');
    check('settings: a friend is told of the web page and of nothing else, over the phone\'s own window or by copying it', shared && passed === JSON.stringify({ text: SHARED.ko.tellOthers, url: HOME_PAGE }) && closed === '' && written === `${SHARED.ko.tellOthers} ${HOME_PAGE}` && /붙여 넣으세요/.test(await text(p, '#toast')), `${passed} | ${closed} | ${written}`);
    check('and so do the source code, the licences and the page about all this', /^https:\/\/github\.com\/.* https?:\/\/\S+\/licences\.txt .* https:\/\/\S+#hidden /.test(others.join(' ')) && others.every((x) => x.endsWith('_blank noopener,noreferrer')), others.join(' | '));

    // Whoever wants another account is sent to the words of this one first, as long as nobody has checked them.
    await manage(p);
    await p.locator('[data-do=second]').click();
    await p.locator('.sheet #check').click();
    check('another account: first the 24 words of this one', await until(async () => /24개 단어/.test(await text(p, 'h1'))), await text(p, 'h1'));
    await p.evaluate("location.href = location.pathname");
    await home(p);

    // The address from the clipboard, by one press. A second tap in the same breath does not take it away again.
    const [to, field] = ['0x1111111111111111111111111111111111111111', p.locator('#to')];
    await p.locator('[data-do=send]').click();
    await field.waitFor();
    await p.evaluate(`Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { readText: async () => ' ${to}\\n' } })`);
    await p.locator('#paste').click();
    const pasted = await until(async () => (await field.inputValue()) === to);
    await p.locator('#paste').click();
    const stays = await field.inputValue();
    await pause(1200);
    await p.locator('#paste').click();
    check('sending: an address is pasted by one press, two quick ones do not undo it, and a later one empties the field', pasted && stays === to && (await field.inputValue()) === '', `${stays} | ${await field.inputValue()}`);
    await field.fill(to);
    await p.locator('#next').click();
    await p.locator('.chip[data-n="5"]').click();
    await p.locator('#see').click();
    world.stages = Array(500).fill('proofGeneration');
    await p.locator('#go:not([disabled])').click();
    await p.locator('#foot', { hasText: '이 화면은 닫아도 됩니다' }).waitFor();
    await p.locator('#way .pill').click();
    await home(p);
    check('sending: on the home screen it says what is on its way', await until(async () => /USDT 보내는 중/.test(await text(p, '#notices'))), await text(p, '#notices'));
    world.stages = [];
    await until(async () => !/보내는 중/.test(await text(p, '#notices')), 20_000);

    // A screen that cannot be drawn. The button leads on, and what went wrong stands in the log.
    await p.evaluate(`window.__hours = Date.prototype.getHours; Date.prototype.getHours = () => { throw new Error('${PLAYED}') }`);
    await p.locator('[data-do=records]').first().click();
    await p.locator('.word').waitFor();
    const broken = await text(p);
    await p.evaluate('Date.prototype.getHours = window.__hours');
    await p.locator('.pill', { hasText: '내 계좌로 가기' }).click();
    check('a screen that cannot be drawn says so, and one press leads back to the account', /문제가 생겼습니다|열지 못했습니다|안 됐습니다/.test(broken) && (await until(async () => (await p.locator('#total').count()) === 1)), broken);
  },

  async 'practice, and what is pressed only now and then'() {
    // From practice to real money: from the home screen, from the settings, and where one with real money would put some in.
    const led: string[] = [];
    for (const from of ['home', 'settings', 'deposit'] as const) {
      const p = await stage.phone(newOne());
      await visit(p, `${web}?screen=practice`);
      await p.locator('.ribbon').waitFor();
      await home(p);
      if (from !== 'settings') {
        // These two are there once somebody has seen a trade.
        await price(p, 'buy', 'PEPE', '10');
        await p.locator('#approve').click();
        await p.locator('.gotten ~ .twice').waitFor({ timeout: 40_000 });
        await p.locator('#done').click();
        await home(p);
      }
      if (from !== 'home') await p.locator(`[data-do=${from}]`).click();
      await p.locator({ home: '[data-do=real]', settings: '[data-do=open]', deposit: '#real' }[from]).click();
      await p.locator('#open').waitFor();
      led.push(`${from}: ${await text(p, 'h1')} ${await p.locator('.ribbon').count()} ${(await keyIn(p)).browser}`);
      await p.close();
    }
    check('from practice three ways lead to a real account, and none of them makes one before it is wanted', led.every((x) => / 0 null$/.test(x)) && new Set(led.map((x) => x.replace(/^\w+: /, ''))).size === 1, led.join(' | '));

    const q = await stage.phone(newOne());
    await visit(q, `${web}?screen=practice`);
    await home(q);
    for (const first of [true, false, false]) {
      await price(q, 'buy', 'PEPE', '5');
      // Ten others at once, so that the last trade is no news on the home screen.
      if (first) {
        await q.locator('#tell b[data-level=easy]').waitFor();
        await q.locator('#no').click();
        await q.locator('#tell b[data-level=hard]').waitFor();
      }
      await q.locator('#approve:not([disabled])').click();
      await q.locator('.gotten ~ .twice').waitFor({ timeout: 40_000 });
      await q.locator('#done').click();
      await home(q);
    }
    // The card says up to which sum a trade would be hidden, and there the others can be asked to come.
    await q.locator('[data-do=stand]').click();
    await q.locator('.sheet #better').waitFor();
    const offers = await text(q, '.sheet #better');
    await q.locator('.sheet #better').click();
    await until(async () => (await q.locator('.over').count()) === 0);
    check('practice: from the card on the home screen, too, others put in as much at a press', offers === '다른 10명이 10 USDT씩 넣게 하기' && (await until(async () => /10 USDT까지는 남이 알기 어려움/.test(await text(q, '#stand')))), `${offers} | ${await text(q, '#stand')}`);
    // More than three lines are in the open: the rest at a press.
    await q.locator('.eyes button').last().click();
    const more = q.locator('[data-do=traces]');
    await more.waitFor();
    const lines = async () => (await text(q, '#body')).split(/USDT → |USDT 넣음/).length - 1;
    const [before, said_] = [await lines(), await text(q, '[data-do=traces]')];
    await more.click();
    const gone = await until(async () => (await more.count()) === 0);
    const all = await lines();
    // A coin can be sent as well, at its price of the moment.
    await visit(q, `${web}?screen=withdraw&practice=1`);
    await q.locator('#to').fill('0x1111111111111111111111111111111111111111');
    await q.locator('#next').click();
    await choose(q, 'PEPE');
    await q.locator('.chip[data-n="50"]').click();
    await q.locator('#see').click();
    await q.locator('#go:not([disabled])').click();
    await q.locator('#done').waitFor({ timeout: 40_000 });
    check('practice: half of a coin is sent, and its fee is taken in that coin', /[\d,]+ PEPE 보냈습니다 수수료 [\d,.]+ PEPE · 연습/.test(await text(q)), (await text(q)).slice(0, 120));
    check('what others see: the newest three, and all of them at a press', gone && said_ === '1개 더 보기' && before === 3 && all === 4, `${before}, “${said_}”, ${all}`);

    // Once all the money is spent, new money has come in after the others, and they do not hide it. They are offered again. By now one has seen what that is good for, so nobody is told any more to do it first.
    await q.locator('#done').click();
    await home(q);
    await amount(q, 'buy', 'PEPE', '');
    await q.locator('#have').click();
    await q.locator('#see').click();
    await q.locator('#approve:not([disabled])').click();
    await q.locator('.gotten ~ .twice').waitFor({ timeout: 40_000 });
    await q.locator('#done').click();
    await home(q);
    await q.locator('[data-do=deposit]').click();
    await q.locator('#more').click();
    await home(q);
    await price(q, 'buy', 'PEPE', '5');
    await q.locator('#tell b[data-level=easy]').waitFor();
    const [again, guide] = [await text(q, '#no'), await q.locator('#early').innerText()];
    check('practice: money that comes in after the others needs them once more, but what to do first is said only the first time', again === '다른 10명도 이만큼 넣게 하기' && guide === '', `${again} | ${guide}`);
  },

  async 'being told when others have come'() {
    const ID = 4545;
    const world = newOne({ past: [{ kind: 'in', at: ago(5), got: { symbol: 'USDT', amount: 50 } }], holds: [['USDT', '50']] });
    const t = await stage.phone(world);
    const at = (query: string) => `${web}?${query}${signedIn(ID)}`;
    await open(t, at('screen=create'));
    await shows(t, '$50.00');
    await stage.look(ID, world);
    const waits = () => store.user(ID).waitForCrowd !== undefined;
    /** Not any more, and the app is opened again. */
    const forgetIt = async (then = 'screen=home') => {
      store.update(ID, (u) => void (u.waitForCrowd = undefined));
      await visit(t, at(then));
    };
    if (inPages) await t.context().route('https://t.me/**', (r: any) => r.fulfill({ contentType: 'text/html', body: 'the chat' }));
    /** Whether the screen has given way to the chat. */
    const inChat = () => until(async () => (inPages ? t.url() === 'https://t.me/AnomaEASYbot' : (await t.evaluate('window.__telegram.closed')) === 1));

    // From the card on the home screen.
    await t.locator('[data-do=stand]').click();
    await t.locator('.sheet #better').waitFor();
    await pause(400);
    check('telegram: what this sheet is there for is in sight on low phones, too', (await inSight(t, [360, 640], '.sheet #better')) && (await inSight(t, [320, 568], '.sheet #better')));
    await t.locator('.sheet #better').click();
    const [asks, wish] = [await until(waits), await until(async () => /^더 잘 숨을 때 봇이 알려 줍니다$/.test(await text(t, '#toast')))];
    check('telegram: from the home screen the bot can be asked to tell when others have put in as much', asks && wish && (await t.locator('#toast svg').count()) === 1, await text(t, '#toast'));
    await until(async () => (await t.locator('.over').count()) === 0);
    await t.locator('[data-do=stand]').click();
    const again = await text(t, '.sheet');
    check('telegram: where that was asked for, it says that it is, and where it can be taken back', /알림을 설정했습니다 더 잘 숨을 때 봇이 채팅으로 알려 줍니다\. 알림은 설정에서 지울 수 있습니다\./.test(again) && !(await t.locator('#better').count()), again.slice(-160));
    await still(t);
    check('telegram: that it is stands where the button was, in sight without scrolling on low phones, too', (await inSight(t, [360, 640], '.sheet .foot .note')) && (await inSight(t, [320, 568], '.sheet .foot .note')));
    await t.locator('#closesheet').click();
    await t.locator('.over').waitFor({ state: 'detached' });
    await t.locator('[data-do=settings]').click();
    const wait = t.locator('#rules [data-do=waiting]');
    const row = (await wait.innerText().then(flat)).trim();
    await wait.click();
    const about = await text(t, '.sheet');
    await shot(t, 'waiting-sheet');
    await t.locator('.sheet #drop').click();
    await t.locator('.over').waitFor({ state: 'detached' });
    check('settings: that the bot waits for a better moment stands among the alerts, and one press ends it', row === '1 USDT 거래 더 잘 숨을 때 알림' && /^더 잘 숨을 때 알림 1 USDT 이상을 넣은 다른 이용자가 충분히 많아지면 .* 알림 지우기$/.test(about) && !waits() && !(await wait.count()), `${row} ; ${about}`);
    await goBack(t);
    await home(t);

    // From the receipt of a deposit, where it is the one question left.
    await wordsNoted(t);
    await forgetIt('screen=deposit');
    world.deposit = { token: usdt(3), gas: 10n ** 15n, allowance: 0n };
    await t.locator('#move').click();
    await t.locator('#stood').waitFor({ timeout: 60_000 });
    await t.locator('#tellme').click();
    const home_ = await until(async () => (await t.locator('#total').count()) === 1);
    check('telegram: and from the receipt of a deposit, which leads home with that', home_ && (await until(waits)) && /^더 잘 숨을 때 봇이 알려 줍니다$/.test(await text(t, '#toast')), await text(t, '#toast'));

    // From the last look at a trade. That one is not made then, and nobody should have to guess it.
    await forgetIt();
    const before = world.submitted.length;
    await price(t, 'buy', 'PEPE', '3');
    await t.locator('#no', { hasText: '알림 받기' }).click();
    check('telegram: from the last look it says that nothing was bought, and what the bot is going to tell', (await until(async () => /^구매하지 않았습니다\. 더 잘 숨을 때 봇이 알려 줍니다\.$/.test(await text(t, '#toast')))) && (await until(waits)) && store.user(ID).waitSum === 3 && world.submitted.length === before, `${await text(t, '#toast')} ${store.user(ID).waitSum}`);

    // From an order in the chat. It is put off, and the press leads back into the chat.
    await forgetIt();
    turnPage(ID);
    const order = await ordered(ID, '페페 3달러 사');
    await visit(t, order.open);
    await t.locator('#tell b[data-level]').waitFor();
    const says = await text(t, '#no');
    await t.locator('#no').click();
    check('telegram: an order from the chat can wait for the others, and the press leads back into the chat', says === '더 잘 숨을 때 알림 받기' && (await until(waits)) && (await inChat()), `${says}, ${t.url()}`);

    // A window of its own is Telegram's to open.
    if (inPages) return;
    await visit(t, at('screen=home'));
    await t.locator('[data-do=settings]').click();
    await t.locator('[data-do=source]').click();
    const links: string[] = await t.evaluate('window.__telegram.links');
    check('telegram: what lies outside opens in Telegram\'s own browser', links.length === 1 && /^https:\/\/github\.com\//.test(links[0]), links.join());
  },

  async 'practice before anybody has counted the others'() {
    const world = newOne({ blocked: true });
    // On a first visit it takes the public nodes up to a quarter of a minute. Here they never answer.
    for (const asked of ['0x252dba42', '0x82ad56cb']) world.late.push([asked, new Promise(() => undefined)]);
    const p = await stage.phone(world);
    await visit(p, `${web}?screen=practice`);
    await p.locator('#first').click();
    await p.locator('#approve:not([disabled])').waitFor();
    await p.locator('#no').click();
    const sure = await until(async () => /누군지 남이 알기 어렵습니다\.$/.test(await text(p, '#tell')), 1_000);
    check('practice: with ten others it is certain without any count, and stands there at once', sure, await text(p, '#tell'));
    await p.locator('#approve:not([disabled])').click();
    await p.locator('.gotten ~ .twice').waitFor({ timeout: 40_000 });
    const answered = await until(async () => /누가 했는지 남이 알 수 있을까요\? 진짜 돈이고, .*알기 어렵습니다\./.test(await text(p)), 2_000);
    check('practice: and whoever was quick finds the answer on the receipt, too', answered, (await text(p)).slice(-200));
  },

  async 'practice without a bot'() {
    const world = newOne({ blocked: true });
    const p = await stage.phone(world);
    await visit(p, `${web}?screen=practice`);
    await p.locator('.ribbon').waitFor();
    await home(p);
    check('practice: 100 pretend dollars at once, no account, no key', /\$100\.00/.test(await text(p)) && (await keyIn(p)).browser === null, (await text(p)).slice(0, 100));
    // The others are counted while the first try is still being offered, so that whoever is quick reads how well they are hidden, too.
    const early = await until(() => world.requests.some((r) => /0x252dba42|0x82ad56cb/.test(r)), 5_000);
    await p.locator('#first').click();
    await p.locator('#approve:not([disabled])').waitFor();
    const verdict = await until(async () => (await p.locator('#tell [data-level]').count()) > 0, 1_000);
    check('practice: how well one is hidden stands there before the yes can be pressed by somebody quick', early && verdict, await text(p, '#tell'));
    // The pretend money has only just come in, as real money would have. So the first thing anybody sees is what this is for: a warning, and what others change about it.
    const red = [await text(p, '#tell'), await text(p, '#no')];
    const guide = () => p.locator('#early').innerText();
    const led = [await guide()];
    await p.locator('#no').click();
    const green = await until(async () => /^진짜 돈이고, 그 뒤로 다른 10명이 이만큼 넣었다면: 누군지 남이 알기 어렵습니다\.$/.test(await text(p, '#tell')) && (await text(p, '#no')) === '취소');
    check('practice: the first order is easy to tie to me, ten others put in as much at one press, and then it is hard', /^진짜 돈이라면: 누군지 남이 쉽게 알 수 있습니다\. 돈이 들어간 지 1분밖에 안 됐습니다\.$/.test(red[0]) && red[1] === '다른 10명도 이만큼 넣게 하기' && green, `${red.join(' [')}] -> ${await text(p, '#tell')} [${await text(p, '#no')}]`);
    led.push(await guide());
    check('practice: whoever sees the warning for the first time is told what to do first, and only until it is done', led[0] === '아직 이릅니다. 다른 10명이 넣은 뒤를 먼저 보세요' && led[1] === '', led.join(' -> '));
    await p.locator('#approve:not([disabled])').waitFor();
    check('practice: the last look says that the money is pretend', /가짜 돈/.test(await text(p)), (await text(p)).slice(0, 80));
    await p.locator('#approve').click();
    await p.locator('.making').waitFor();
    const waited = await placesOf(p);
    await p.locator('.gotten ~ .twice').waitFor({ timeout: 40_000 });
    const jumps = moved(waited, await placesOf(p));
    check('practice: what was on the waiting screen already is where it was, here too', !jumps, jumps);
    const done = await text(p);
    check('practice: a trade at the live price, said to be practice', /[\d,]+ PEPE 샀습니다 10 USDT · 수수료 [\d.]+ USDT · 연습 남이 보는 것/.test(done) && /공개 기록 예시/.test(done) && /연습이라/.test(done) && world.submitted.length === 0, done.slice(0, 150));
    await p.locator('#done').click();
    await home(p);
    await price(p, 'sell', 'PEPE', 'all');
    await p.locator('#approve').click();
    check('practice: while it is on its way, it says that a real trade takes longer than this', await until(async () => (await p.locator('#clock', { hasText: '진짜 거래는 1분쯤 걸립니다' }).count()) > 0, 5_000));
    await p.locator('.gotten ~ .twice').waitFor({ timeout: 40_000 });
    await p.locator('#done').click();
    await home(p);
    const after = await text(p);
    check('practice: selling everything leaves only cash', /\$99\.\d\d/.test(after) && !/PEPE \$0\.000004/.test(after), after.slice(0, 120));
    await p.locator('[data-do=sell]').click();
    await p.locator('#other').waitFor();
    const nothing = await text(p);
    await p.locator('#other').click();
    await p.locator('#amount').waitFor();
    check('nothing to sell: it says so, and one press leads to buying', /아직 팔 코인이 없습니다 첫 코인을 사 보세요/.test(nothing) && /^내는 것 /.test(await text(p, '.pair')), `${nothing} / ${await text(p, '.pair')}`);
    await goBack(p);
    await home(p);
    await p.reload();
    await home(p);
    check('practice: still there after closing the page', /\$99\.\d\d/.test(await text(p)));
    await p.locator('[data-do=send]').click();
    await p.locator('#to').fill('0x1111111111111111111111111111111111111111');
    await p.locator('#next').click();
    await p.locator('.chip[data-n="100"]').click();
    await p.locator('#see').click();
    await p.locator('#go:not([disabled])').click();
    await p.locator('#done').waitFor({ timeout: 40_000 });
    check('practice: a payment is said to be practice too', /연습이라/.test(await text(p, '#said')) && /^공개 기록 예시 .*받는 주소 0x1111/.test(await text(p, '.twice')), `${await text(p, '#said')} ${await text(p, '.twice')}`);
    await p.locator('#done').click();
    check('practice: sending everything leaves nothing behind', await shows(p, '$0.00'), await total(p));
    await p.locator('.empty').waitFor();
    const gone = await text(p, '#body');
    await p.locator('.empty #top').click();
    check('practice: with nothing left there is one thing to do, and it needs no real money', /^지금은 비어 있습니다 가짜 돈을 더 받아 계속해 보세요\. 가짜 돈 100 USDT 받기 /.test(gone) && !/입금하기/.test(gone) && (await shows(p, '$100.00')), `${gone.slice(0, 80)} -> ${await total(p)}`);
    await p.locator('[data-do=records]').first().click();
    await p.locator('[data-do=record]').first().waitFor();
    const list = await text(p);
    check('practice: the records are not said to come from a key, there is none', /거래 내역 모두 연습이라/.test(list) && !/열쇠/.test(list), list.slice(0, 160));

    // Who looks for more where one with real money would.
    await goBack(p);
    await p.locator('[data-do=deposit]').click();
    await p.locator('#more').click();
    check('practice: the way in brings another hundred, and leads home', await shows(p, '$200.00'), await text(p));
    await p.locator('[data-do=records]').first().click();
    await p.locator('[data-do=record]').first().waitFor();

    // A slow browser arrives late when the app goes back in its list. Nobody has pressed "back" then.
    await p.evaluate('{ const go = history.go.bind(history); history.go = (n) => void setTimeout(() => go(n), 1500); }');
    const choose = p.locator('[data-do=choose]');
    await goBack(p);
    await p.locator('[data-do=buy], #else').first().click();
    await p.locator('#pick').click();
    await choose.first().waitFor();
    await pause(1500);
    const once = await choose.count();
    await choose.first().click();
    await p.locator('#amount').waitFor();
    await p.locator('#pick').click();
    await choose.first().waitFor();
    await pause(2500);
    check('a browser that is slow to go back: a list that was opened meanwhile stays open', once > 0 && (await choose.count()) > 0 && (await p.locator('#amount').count()) === 1, `${once}, then ${await choose.count()}`);

    // The practice counts at the contracts that this version of the app knows. AnomaPay may have moved to others since.
    const howCounted = async (still: number): Promise<string> => {
      const q = await stage.phone(newOne({ blocked: true, still }));
      await visit(q, `${web}?screen=practice`);
      await q.locator('#first').click();
      await q.locator('#approve:not([disabled])').click();
      await q.locator('#done').waitFor({ timeout: 40_000 });
      await q.locator('#done').click();
      await home(q);
      await throughOthers(q);
      await q.locator('[data-do=answer]').click();
      await q.locator('[data-do=counted]').click();
      return text(q, '.sheet');
    };
    const [goesOn, left] = [await howCounted(0), await howCounted(30 * 24)];
    check('practice: what others have put in lately is told, but not of contracts at which nothing happens any more', /최근 4주 들어 있는 돈 1,8\d\d USDT/.test(goesOn) && /^어떻게/.test(left) && !/최근 4주|들어 있는 돈/.test(left), `${goesOn} | ${left}`);
  },

  async 'practice where no real price comes'() {
    // A blocker that knows the price source, or an office address from which too many ask. AnomaPay does not open there either, so practice is all there is to try.
    const world = newOne({ blocked: true, unpriced: true });
    const p = await stage.phone(world);
    await visit(p, `${web}?screen=practice`);
    await p.locator('.ribbon').waitFor();
    await p.locator('#first').click();
    await p.locator('#approve:not([disabled])').waitFor();
    const says = '실제 가격을 받지 못할 때 쓰는 예시 가격입니다.';
    check('no real price: the first try goes on with an example, and says so before the yes', (await text(p, '#warn')) === says, await text(p));
    await shot(p, 'example-price');
    await p.locator('#approve').click();
    await p.locator('#done').waitFor({ timeout: 40_000 });
    await p.locator('#done').click();
    await home(p);
    const row = () => text(p, '[data-do=coin]');
    const at = /^PEPE \$0\.0000094 /;
    check('no real price: what was bought is worth what it cost, and at the top it says at which prices one practises', at.test(await row()) && (await shows(p, '$99.97')) && /^예시 가격으로 연습 중/.test(await text(p, '.ribbon')), `${await text(p, '.ribbon')} | ${await total(p)} | ${await row()}`);
    await shot(p, 'example-home');
    /** The list to choose from, and what stands beside the amount. */
    const offered = async () => {
      await p.locator('[data-do=buy]').click();
      await p.locator('#pick').waitFor();
      await until(async () => !/^$/.test(await text(p, '#rate')));
      const rate = await text(p, '#rate');
      await p.locator('#pick').click();
      await p.locator('[data-do=choose]').first().waitFor();
      await until(async () => /\$/.test(await text(p, '#shelves')));
      const rows: string[] = (await p.locator('[data-do=choose]').allInnerTexts()).map((x: string) => x.replace(/\s+/g, ' '));
      await p.locator('#closesheet').click();
      await p.locator('.sheet').waitFor({ state: 'detached' });
      await goBack(p);
      await home(p);
      const of = (symbol: string) => rows.find((x) => new RegExp(`(^|\\s)${symbol}\\s`).test(x)) ?? '';
      return { rate, pepe: of('PEPE'), floki: of('FLOKI') };
    };
    const without = await offered();
    check('no real price: the list and the amount call it an example, too', without.rate === '예시 가격 $0.0000094' && [without.pepe, without.floki].every((x) => /예시 가격$/.test(x)), JSON.stringify(without));
    await p.locator('[data-do=coin]').click();
    await p.locator('.sheet .big').waitFor();
    check('no real price: and so does the coin by itself', /^\$0\.0000094 예시 가격$/.test(await text(p, '.sheet .big')), await text(p, '.sheet'));
    await p.locator('#closesheet').click();
    // The list of coins is as old as this version of the app, for nobody has read a newer one.
    await p.locator('[data-do=buy]').click();
    await p.locator('#pick').click();
    await p.locator('#find').fill(`0x${'7'.repeat(40)}`);
    const none = /^이 앱이 가진 목록에 없는 코인입니다 여기서는 .*사고팔 수 있습니다\. AnomaPay가 최근에 추가한 것은 여기에 아직 없을 수 있습니다\./;
    check('an old list of coins: what is not on it may have been added since, and it says so', await until(async () => none.test(await text(p, '#shelves'))), await text(p, '#shelves'));
    await shot(p, 'not-on-old-list');
    await p.locator('#closesheet').click();
    await p.locator('.sheet').waitFor({ state: 'detached' });
    await goBack(p);
    await home(p);
    // Now the source answers again. What was bought at an example price keeps it, or half of it would be gone at once.
    world.unpriced = false;
    await p.reload();
    await home(p);
    const back = await offered();
    check('real prices are back: they stand in the list, and only what was bought at an example price keeps it', at.test(await row()) && (await shows(p, '$99.97')) && /예시 가격$/.test(back.pepe) && /FLOKI .*%$/.test(back.floki), `${await row()} | ${await total(p)} | ${JSON.stringify(back)}`);
    await price(p, 'sell', 'PEPE', 'all');
    const sold = await text(p, '#warn');
    await p.locator('#approve').click();
    await p.locator('#done').waitFor({ timeout: 40_000 });
    await p.locator('#done').click();
    await home(p);
    const after = await offered();
    check('real prices are back: once it is sold, the coin has its real price as well', sold === says && /^연습 중/.test(await text(p, '.ribbon')) && /PEPE .*%$/.test(after.pepe) && !/예시/.test(after.rate), `${sold} | ${JSON.stringify(after)}`);
    // Bought at a real price, and then the source is gone: nobody knows what it is worth now, and nothing is made up.
    await price(p, 'buy', 'PEPE', '10');
    await p.locator('#approve').click();
    await p.locator('#done').waitFor({ timeout: 40_000 });
    await p.locator('#done').click();
    world.unpriced = true;
    await p.reload();
    await home(p);
    check('no real price: what was bought at one gets no example in its place', await until(async () => /^PEPE 지금 가격 없음/.test(await row())), await row());

    // With the bot behind it, the bot books at the real prices, and tells them to a phone that gets none.
    const ID = 5353;
    const t = await stage.phone(newOne({ blocked: true, unpriced: true }));
    await visit(t, `${web}?screen=practice${signedIn(ID)}`);
    await t.locator('.ribbon').waitFor();
    await t.locator('#first').click();
    await t.locator('#approve:not([disabled])').waitFor();
    const [shown, words] = [await text(t, '#deal'), await text(t, '#warn')];
    await t.locator('#approve').click();
    await t.locator('#done').waitFor({ timeout: 40_000 });
    const booked = store.user(ID).practice!.positions[0];
    const got = Number(shown.match(/받는 것.*? ([\d,]+)/)![1].replaceAll(',', ''));
    check('no real price, with the bot: the price that the bot books at is the one that was shown, and it is no example', words === '' && booked.symbol === 'PEPE' && Math.abs(got / booked.amount - 1) < 1e-3, `${shown} | ${words} | ${JSON.stringify(booked)}`);
  },

  async 'orders from the chat'() {
    const ID = 4242;
    const world = newOne();
    const t = await stage.phone(world, { patience: { total: 2500, pause: 300 } });
    const at = (query: string) => `${web}?${query}${signedIn(ID)}`;
    await open(t, at('screen=create'));
    const key = (await keyIn(t))[inPages ? 'browser' : 'secure'];
    check('telegram: the view-only keys reached the bot, the signing key did not', Boolean(store.user(ID).account?.payAddress) && Boolean(key) && !JSON.stringify([store.user(ID), sent]).includes(key!.slice(2)));
    await visit(t, at('screen=eye'));
    await t.getByText('남보다 더 많이 보는 곳').waitFor();
    check('telegram: the stranger view also names the ones that see more, the bot itself first', /남보다 더 많이 보는 곳 봇 서버 .*텔레그램 .*AnomaPay /.test(await text(t)), (await text(t)).split('남보다 더 많이 보는 곳')[1]?.slice(0, 160));
    const old = await stage.look(ID, world);
    check('telegram: what the account did before the bot came is taken over without a word', old.length === 0 && store.user(ID).cash === 50 && store.user(ID).trail?.length === 2, flat(old));
    turnPage(ID);
    const o1 = await ordered(ID, '페페 3달러 사');
    await visit(t, o1.open);
    await t.locator('#approve:not([disabled])').waitFor();
    check('order: AnomaPay\'s own numbers on the phone', /내는 것 수수료 포함 3\.05 3 USDT/.test(await text(t)) && /742,500 PEPE/.test(await text(t)), (await text(t)).slice(0, 140));
    await shot(t, 'order');
    world.stages = ['pending', 'validating', 'proofGeneration', 'proofGeneration', 'broadcast'];
    const closeable = t.locator('#foot', { hasText: '이 화면은 닫아도 됩니다' }).waitFor().then(() => true, () => false);
    const take = await heldBack(t, '**/transactions/bsc');
    await t.locator('#approve').click();
    // In a browser it is the browser that asks.
    const [asks, lets] = inPages ? ['true,', 'false,'] : ['true,true', 'false,false'];
    const held = await until(async () => (await asksFirst(t)) === asks);
    take();
    const told = await until(() => said(ID).length > 0);
    check('order: as soon as AnomaPay takes it, the chat is told and the screen may be closed', told && store.order(o1.id)?.status !== 'pending' && /주문이 나갔습니다/.test(said(ID)[0]) && (await closeable), flat(said(ID)[0] ?? '').slice(0, 90));
    await t.locator('.gotten ~ .twice').waitFor();
    await until(() => store.order(o1.id)?.status === 'filled');
    check('order: Telegram asks before it closes the screen until AnomaPay has the order, and no longer', held && (await asksFirst(t)) === lets, await asksFirst(t));
    const record = `bscscan.com/tx/${world.submitted[0].hash}`;
    check('order done: the chat is told once more, with the public record, and the order is closed', store.order(o1.id)?.status === 'filled' && said(ID).length === 2 && sent.some((m) => m.links.some((x) => x.includes(record))), flat(said(ID)).slice(0, 200));
    check('order done: the way back leads to the chat', /채팅으로 돌아가기/.test(await text(t)));
    check('the bot\'s balance did not move on the phone\'s word, and the buy counts once against today\'s limit', store.user(ID).cash === 50 && bought(store.user(ID)) === 3, `cash ${store.user(ID).cash}, spent today ${bought(store.user(ID))}`);
    const again = await stage.look(ID, world);
    check('order done: the chain shows it, the balance follows, and nothing is told twice', again.length === 0 && store.user(ID).cash === 46.95 && bought(store.user(ID)) === 3, `cash ${store.user(ID).cash} ${flat(again)}`);

    // "Show me my trades", typed into the chat: the list is in the wallet, and the button of the answer opens it.
    const list = (await engine.onText(ID, '내 거래 내역 보여줘'))[0].buttons![0][0].webApp!;
    await visit(t, `${web}${new URL(list).search}${signedIn(ID)}`);
    await listed(t);
    check('asked in the chat for the history: the answer opens it in the wallet', (await text(t, 'h1')) === '거래 내역' && /PEPE/.test(await text(t, '#list')), `${list} ${await text(t, 'h1')}`);

    // With a stranger's eyes. What there is to ask about it, the bot asks.
    await visit(t, at('screen=eye'));
    await t.locator('#lookup').waitFor();
    await t.locator('.told [data-level]').first().waitFor();
    const nodesHear = () => world.requests.filter((r) => /0x252dba42|eth_getTransactionByHash/.test(r)).length;
    const counted = await countedThere(t);
    check('telegram: how much lies there and how others move it, this phone hears from the bot', /^들어 있는 돈 \d,\d{3} USDT /.test(counted) && nodesHear() === 0 && stage.lookedUp.length === 0, counted);
    await t.locator('#lookup').click();
    check('telegram: the last trade is looked up only when asked for, by the bot, for the own address', (await until(async () => /내 입금 주소는 적혀 있지 않습니다/.test(await text(t, '#eye')))) && nodesHear() === 0 && JSON.stringify(stage.lookedUp) === JSON.stringify([[world.submitted[0].hash, store.user(ID).account!.depositAddress]]), `${stage.lookedUp.length} looked up`);

    // The phone is closed right after AnomaPay took the order. The bot reports it from the chain.
    turnPage(ID);
    world.stages = Array(200).fill('proofGeneration');
    const oc = await ordered(ID, '페페 2달러 사');
    await visit(t, oc.open);
    await t.locator('#approve').click();
    await until(() => store.order(oc.id)?.status === 'sent');
    await t.goto('about:blank');
    world.stages = [];
    check('closed screen: on its way, nothing is called done or failed yet', store.order(oc.id)?.status === 'sent' && said(ID).length === 1 && !/끝났습니다|되지 않았습니다/.test(flat(said(ID))), `order ${store.order(oc.id)?.status}`);
    goThrough(world);
    const news = await stage.look(ID, world);
    check('closed screen: the bot itself reports the trade once the chain shows it', store.order(oc.id)?.status === 'filled' && news.length === 1 && /구매가 끝났습니다/.test(news[0]), flat(news).slice(0, 140));
    await visit(t, at(''));
    await home(t);
    check('closed screen: opened again, the phone finds out too, and the chat hears nothing twice', (await until(async () => !/사는 중/.test(await text(t)))) && said(ID).length === 2 && bought(store.user(ID)) === 5, `${said(ID).length} messages, spent today ${bought(store.user(ID))}`);

    // The chat's picture is out of date: it thinks there are 6,000,000 PEPE, the account has 2,237,500.
    store.update(ID, (u: any) => (u.positions = [{ symbol: 'PEPE', amount: 6_000_000, cost: 24 }]));
    const o2 = await ordered(ID, '페페 절반 팔아');
    await visit(t, o2.open);
    await t.locator('.note.bad').waitFor();
    check('a sell larger than the account holds is refused, not turned into "everything"', !/승인/.test(await text(t, '#approve')) && /2,237,500/.test(await text(t, '.note.bad')), await text(t, '.note.bad'));
    await stage.look(ID, world);

    // No answer on a chat order.
    world.outcome = 'pending';
    turnPage(ID);
    const o3 = await ordered(ID, '페페 5달러 사');
    await visit(t, o3.open);
    await t.locator('#approve').click();
    await t.getByText('결과를 기다리는 중').waitFor();
    await until(() => store.order(o3.id)?.status === 'unknown');
    check('no answer on a chat order: the chat says not to order again, and never calls it failed', store.order(o3.id)?.status === 'unknown' && /다시 주문하지 마세요/.test(flat(said(ID))) && !/못했습니다/.test(flat(said(ID))), flat(said(ID)).slice(0, 120));
    world.outcome = 'completed';
    // The screen asks again by itself.
    await t.locator('.gotten ~ .twice').waitFor({ timeout: 40_000 });
    check('no answer on a chat order: asked again, it has gone through, and the chat hears that', (await until(() => store.order(o3.id)?.status === 'filled')) && /구매가 끝났습니다/.test(said(ID).at(-1) ?? ''), flat(said(ID).at(-1) ?? '').slice(0, 90));

    // Cancelled in the chat while the phone screen was open.
    const o4 = await ordered(ID, '페페 2달러 사');
    await visit(t, o4.open);
    await t.locator('#approve:not([disabled])').waitFor();
    await engine.onText(ID, '취소');
    const m = world.submitted.length;
    await t.locator('#approve').click();
    const over = async () => /취소했거나 이미 끝난 주문/.test(await text(t));
    check('an order cancelled in the chat cannot be approved from an open screen', (await until(over)) && world.submitted.length === m, (await text(t)).slice(0, 120));
    await visit(t, o4.open);
    check('opening an old order again says that it is over', (await until(over)) && (await t.locator('#approve').count()) === 0, (await text(t)).slice(0, 110));

    // AnomaPay offers much less than the chat has shown, and nobody names a market price to hold it against.
    const o5 = await ordered(ID, '페페 3달러 사');
    Object.assign(world, { rate: 0.8, down: true });
    await visit(t, o5.open);
    await t.locator('#no:not([disabled])').waitFor();
    check('an order that brings much less than the chat has shown: said in red, and one yes is not enough', /채팅에서 본 것보다 \d+% 적게 받습니다/.test(await text(t, '#warn .bad')) && /그래도 계속하기/.test(await text(t, '#no')) && world.submitted.length === m, `${await text(t, '#warn')} [${await text(t, '#approve')} / ${await text(t, '#no')}]`);
    Object.assign(world, { rate: 1, down: false });
    world.errors.splice(0, Infinity, ...world.errors.filter((e) => !/ 503 /.test(e)));
    await engine.onText(ID, '취소');

    // A button under one of the bot's own messages makes the order at that moment.
    goThrough(world);
    await stage.look(ID, world);
    await visit(t, at('sell=PEPE&share=50'));
    await t.locator('#approve:not([disabled])').waitFor();
    check('the button under a price alert: sells half, at the price of now', /1,7\d\d,\d{3} PEPE/.test(await text(t)), (await text(t)).slice(0, 140));
  },

  async 'an order that is no good any more'() {
    const ID = 7676;
    const world = newOne();
    const p = await stage.phone(world);
    await open(p, `${web}?screen=create${signedIn(ID)}`);
    await until(() => Boolean(store.user(ID).account));
    await stage.look(ID, world);
    /** What stands there instead of the last look, and which way leads on. */
    const says = async (at: string) => {
      await visit(p, at);
      await p.locator('#chat').waitFor();
      return `${await text(p, '.word')} / ${await text(p, '.foot')}`;
    };
    const told: string[] = [];
    told.push(await says(`${web}?order=${'a'.repeat(18)}${signedIn(ID)}`));
    const late = await ordered(ID, '페페 3달러 사');
    store.updateOrder(late.id, (o) => (o.expiresAt = Date.now() - 1000));
    told.push(await says(late.open));
    // A limit was lowered after the order was made.
    const much = await ordered(ID, '페페 4달러 사');
    store.update(ID, (u) => (u.rules.maxPerTrade = 2));
    told.push(await says(much.open));
    store.update(ID, (u) => (u.rules.maxPerTrade = 100));
    // Telegram's word on who this is was given a day ago.
    const { open: at } = await ordered(ID, '페페 5달러 사');
    told.push(await says(at.split('#')[0] + signedIn(ID, 'ko', '9.1', undefined, 'T', 25 * 3600)));
    const wanted = [
      /^이 주문은 이제 없습니다 채팅에서 다시 주문해 주세요\. /,
      /^지난 주문입니다 가격이 바뀌었을 수 있습니다\. 채팅에서 다시 주문해 주세요\. /,
      /^주문을 넣지 않았습니다 .*2 USDT/,
      /^열지 못했습니다 이 화면을 연 지 너무 오래됐습니다\. 닫고 채팅에서 다시 열어 주세요\. /,
      /^이 주문은 이제 없습니다 채팅에서 다시 주문해 주세요\. /,
    ];
    // A link of which nobody can say what is to be bought for how much.
    told.push(await says(`${web}?buy=PEPE&amount=0${signedIn(ID)}`));
    check('an order that is gone, too old, over a limit by now, opened a day ago, or none at all: each says why, and all lead back to the chat', wanted.every((x, i) => x.test(told[i]) && told[i].endsWith('/ 채팅으로 돌아가기')) && world.submitted.length === 0, told.join(' | '));
    if (inPages) await p.context().route('https://t.me/**', (r: any) => r.fulfill({ contentType: 'text/html', body: 'the chat' }));
    await p.locator('#chat').click();
    check('and the way back closes the screen, with the chat behind it', inPages ? await until(() => p.url() === 'https://t.me/AnomaEASYbot') : (await p.evaluate('__telegram.closed')) === 1);
    // The browser notes the bot's four answers by itself. They were wanted.
    world.errors.splice(0, Infinity, ...world.errors.filter((e) => !/ (401|404|409) /.test(e)));
  },

  async 'one order, and never two of it'() {
    const ID = 7474;
    const world = newOne();
    const phone = await stage.phone(world);
    await open(phone, `${web}?screen=create${signedIn(ID)}`);
    await home(phone);
    await stage.look(ID, world);
    // The same account on a computer, as after bringing it there with the 24 words.
    const desk = await stage.phone(world);
    await visit(desk);
    await desk.evaluate((all: string) => Object.entries(JSON.parse(all)).forEach(([k, v]) => localStorage.setItem(k, String(v))), await phone.evaluate(() => JSON.stringify(localStorage)));
    const last = (n: number) => said(ID).slice(-n);

    const o1 = await ordered(ID, '페페 3달러 사');
    const both = [phone, desk];
    const chats = said(ID).length;
    await Promise.all(both.map((p) => visit(p, o1.open)));
    await Promise.all(both.map((p) => p.locator('#approve:not([disabled])').waitFor()));
    await Promise.all(both.map((p) => p.locator('#approve').click()));
    const screens = () => Promise.all(both.map((p) => text(p)));
    const ended = await until(async () => {
      const shown = (await screens()).join();
      return /이미 승인한 주문입니다/.test(shown) && /742,500 PEPE 샀습니다/.test(shown);
    });
    check('approved on two devices at the same moment: one of them trades, the other one says that it is approved already', ended && world.submitted.length === 1, (await screens()).map((x) => x.slice(0, 80)).join(' | '));
    await until(() => said(ID).length === chats + 2);
    check('approved on two devices: the chat hears of one order, and of nothing that failed', /주문이 나갔습니다/.test(last(2)[0]) && /구매가 끝났습니다/.test(last(1)[0]) && said(ID).length === chats + 2 && bought(store.user(ID)) === 3, flat(last(2)).slice(0, 160));
    // The browser notes the bot's no by itself. One was wanted, and only one.
    const noted = world.errors.findIndex((e) => / 409 /.test(e));
    if (noted >= 0) world.errors.splice(noted, 1);

    // The bot is started anew in the very moment of the yes. Without its word nothing goes out.
    const o2 = await ordered(ID, '페페 4달러 사');
    await visit(phone, o2.open);
    await phone.locator('#approve:not([disabled])').waitFor();
    world.away = true;
    await phone.locator('#approve').click();
    await phone.getByText('봇이 대답하지 않아 주문을 넘기지 않았습니다').waitFor();
    check('the bot does not answer at the yes: nothing is handed over, and the screen says so', world.submitted.length === 1 && store.order(o2.id)?.status === 'pending', (await text(phone)).slice(0, 160));
    // The button rests for a moment before it means something else.
    await phone.locator('#approve:not([disabled])').waitFor();
    await shot(phone, 'bot-away');
    world.away = false;
    await phone.getByRole('button', { name: '다시 하기' }).click();
    await phone.getByRole('button', { name: '승인하고 구매' }).click();
    await phone.locator('.gotten ~ .twice').waitFor();
    check('the bot is back: the same order is approved after all, once', world.submitted.length === 2 && (await until(() => store.order(o2.id)?.status === 'filled')) && bought(store.user(ID)) === 7, `order ${store.order(o2.id)?.status}, spent today ${bought(store.user(ID))}`);

    // The same silence when a limit is set: one that was not taken must not look as if it were.
    await visit(phone, `${web}${signedIn(ID)}`);
    await home(phone);
    await phone.locator('[data-do=settings]').click();
    await phone.locator('[data-do=rule]').first().click();
    const limits = [JSON.stringify(store.user(ID).rules)];
    world.away = true;
    await phone.locator('.sheet [data-do=set]').first().click();
    const silent = await until(async () => /봇 서버가 지금 대답하지 않습니다/.test(await text(phone, '#toast')));
    limits.push(JSON.stringify(store.user(ID).rules));
    check('the bot does not answer when a limit is set: the screen says so, and nothing has changed', silent && limits[0] === limits[1] && (await phone.locator('.sheet [data-do=set]').count()) > 0, limits.join(' '));
    world.away = false;

    // The app is closed in the second in which the order is handed in: AnomaPay has it, and the phone never heard so.
    const o3 = await ordered(ID, '페페 5달러 사');
    await visit(phone, o3.open);
    world.cut = 'silent';
    await phone.locator('#approve:not([disabled])').click();
    await until(() => world.submitted.length === 3);
    await phone.goto('about:blank');
    world.cut = false;
    await Promise.all(both.map((p) => visit(p, o3.open)));
    await phone.getByText('결과를 기다리는 중').waitFor();
    await desk.getByText('이미 승인한 주문입니다').waitFor();
    check('closed while it was handed in: opened again, it cannot be approved once more, on no device', /도착했을 수도 있고 아닐 수도 있습니다/.test(await text(phone)) && (await phone.locator('#approve').count()) === 0 && (await desk.locator('#approve').count()) === 0, (await text(phone)).slice(0, 120));
    check('closed while it was handed in: the chat does not claim to know either', (await until(() => /도착했을 수도|도착했는지/.test(last(1)[0] ?? ''))) && !/못했습니다/.test(flat(last(1))), flat(last(1)).slice(0, 160));
    goThrough(world);
    // The screen asks again by itself.
    await phone.locator('.gotten ~ .twice').waitFor({ timeout: 40_000 });
    check('closed while it was handed in: the account itself shows how it ended, and the chat hears it', (await until(() => store.order(o3.id)?.status === 'filled')) && world.submitted.length === 3 && /구매가 끝났습니다/.test(last(1)[0]), `${(await text(phone)).slice(0, 60)} | ${flat(last(1)).slice(0, 80)}`);
    check('three orders, three purchases: nothing is told twice', (await stage.look(ID, world)).length === 0 && bought(store.user(ID)) === 12 && store.user(ID).cash === 37.85, `cash ${store.user(ID).cash}, spent today ${bought(store.user(ID))}`);
  },

  async 'the account is in another browser'() {
    // Telegram, X and others open links in browsers of their own, and what is kept in one of them is not in the next.
    const p = await stage.phone(newOne());
    await visit(p);
    await p.locator('#words').click();
    const lost = /단어가 지금 없나요\? 계좌는 처음 만든 브라우저에 있습니다\. 텔레그램이나 X 같은 앱에는 브라우저가 따로 있습니다\. 그 브라우저에서 열면 설정에 24개 단어가 있습니다\.$/;
    await p.locator('textarea#words').waitFor();
    check('in another browser: whoever says that they have an account hears where it is, below the place for the words', lost.test(await text(p)), await text(p));
    await shot(p, 'restore');
    // The words are what most have come for, so the place for them is in sight, with its button.
    check('in another browser: and the place for the words with its button stands in the window, also in a small one', await inSight(p, [320, 568], 'textarea#words', '#go'));
    // Here there is one already: then nobody has to be told where it is.
    const q = await stage.phone(newOne());
    await open(q);
    await wordsKept(q);
    await q.locator('[data-do=settings]').click();
    await q.locator('[data-do=manage]').click();
    await q.locator('[data-do=restore]').click();
    await q.locator('textarea#words').waitFor();
    check('another account beside this one: only the words are asked for', !/처음 만든 브라우저/.test(await text(q)), await text(q));
  },

  async 'a browser that deletes what nobody taps'() {
    // Safari, and every browser on an iPhone: after a week in which nobody has tapped anything the key is gone, however often the page was looked at.
    /** The first account in such a browser, by a button of the bot. `told`: how often the bot has heard from there that somebody uses the app. */
    const begin = async (id: number, vendor: string, onHomeScreen = false) => {
      engine.see(id, 'ko');
      const p = await stage.phone(newOne(), { telegram: 'none' });
      await p.addInitScript(([name, alone]: [string, boolean]) => {
        Object.defineProperty(navigator, 'vendor', { value: name });
        Object.defineProperty(navigator, 'standalone', { value: alone });
      }, [vendor, onHomeScreen]);
      const told: string[] = [];
      p.on('request', (r: any) => void (r.url().endsWith('/api/here') && told.push(r.method())));
      await visit(p, `${web}?screen=create&${loggedIn(id)}`);
      await p.locator('#open').click();
      await p.locator('#digits').waitFor();
      await typeDigits(p);
      await p.locator('#show').waitFor();
      const why = await text(p, '#say');
      await p.locator('#later').click();
      await shows(p, '$54.00');
      await wordsNoted(p);
      return { p, told, why };
    };
    /** Two taps: one leads to the deposit screen, and one copies the address there, or shows it for copying by hand. */
    const twoTaps = async (p: any) => {
      await p.locator('[data-do=deposit]').first().click();
      await p.locator('.qr svg').waitFor();
      await p.locator('#copy').click();
      await pause(600);
      if (await p.locator('#closesheet').count()) await p.locator('#closesheet').click();
    };
    const ME = 8121;
    const { p, told, why } = await begin(ME, 'Apple Computer, Inc.');
    check('a browser that forgets: before the 24 words it says that a week without a tap may cost the account', /시크릿 창은 닫는 순간 지우고, 보통 창도 일주일 동안 아무것도 누르지 않으면 지울 수 있습니다/.test(why), why);
    await until(() => store.user(ME).tappedAt !== undefined);
    const first = store.user(ME).tappedAt;
    check('a browser that forgets: the bot has heard of the taps with which the account was opened', told.length === 1 && first !== undefined, `${told.length}×`);
    // An hour ago, for the bot. What the page remembers of it is gone when it is loaded again.
    store.update(ME, (u) => (u.tappedAt = first! - 7200_000));
    told.length = 0;
    await p.reload();
    await shows(p, '$54.00');
    await p.evaluate(() => scrollBy(0, 300));
    await pause(900);
    check('a browser that forgets: to open the app and to scroll in it counts for nothing, as in that browser', told.length === 0 && store.user(ME).tappedAt === first! - 7200_000);
    await twoTaps(p);
    check('a browser that forgets: a tap counts, and the bot hears of it once an hour at most', told.join() === 'POST' && store.user(ME).tappedAt! >= first!, `${told.length}×`);
    const rest = await text(p, '#then');
    await p.locator('#then .notices').scrollIntoViewIfNeeded();
    await shot(p, 'deposit-tap');
    check('a browser that forgets: where money is to rest, it says what to do in the meantime', /두는 동안 일주일에 한 번은 이 앱을 열어 아무거나 눌러 주세요\. 그러지 않으면 이 브라우저가 열쇠를 지울 수 있습니다\. 지워져도 24개 단어로 되찾습니다\. 잊지 않게 봇이 알려 드립니다\./.test(rest), rest);
    for (const [name, id, vendor, onHomeScreen] of [['any other browser', 8122, 'Google Inc.', false], ['an app on the home screen', 8123, 'Apple Computer, Inc.', true]] as const) {
      const other = await begin(id, vendor, onHomeScreen);
      await twoTaps(other.p);
      const then = await text(other.p, '#then');
      check(`${name}: nobody is told of a week that means nothing there`, /얼마나 두었다가/.test(then) && !/일주일/.test(then + other.why) && !other.told.length && store.user(id).tappedAt === undefined, `${other.told.length}× | ${other.why.slice(0, 90)}`);
    }
  },

  async 'from the chat into the browser of the phone'() {
    // The bot as an ordinary bot, without a Mini App: Telegram opens the browser, and adds to the address who has pressed the button.
    const [ME, OTHER] = [8101, 8102];
    const arrive = (id: number, times = 1) => until(() => said(id).filter((x) => /입력할 숫자/.test(x)).length >= times);
    const tiles = (p: any) => p.locator('#tiles i').allInnerTexts().then((all: string[]) => all.join(''));
    /** Four wrong digits, whatever the right ones are. */
    const not = (digits: string) => String((Number(digits) + 1) % 10_000).padStart(4, '0');
    engine.see(ME, 'ko');
    engine.see(OTHER, 'ko');
    const world = newOne();
    const p = await stage.phone(world, { telegram: 'none' });
    await visit(p, `${web}?screen=create&${loggedIn(ME, 'Mina')}`);
    await p.locator('#open').waitFor();
    check('in the browser: the sign-in is gone from the address at once, so nobody passes it on with the page', !/hash|auth_date|Mina/i.test(p.url()), p.url());
    check('in the browser: it says before the account is opened what the bot gets to see', /볼 수만 있고 돈은 못 쓰는 열쇠를 받습니다\. 다음 화면에서 봇 없이/.test(await text(p)), (await text(p)).slice(-320, -120));
    await p.locator('#open').click();
    await p.locator('#digits').waitFor();
    await arrive(ME);
    const asks = await text(p);
    await shot(p, 'digits');
    const right = digitsIn(ME)!;
    check('in the browser: a new account is there, and to connect it the page asks for four digits that stand in the chat', /^계좌가 생겼습니다 채팅에 온 숫자 4개를 입력하세요/.test(asks) && /다른 사람이 보낸 링크로 연 화면입니다/.test(asks) && /^\d{4}$/.test(right), `${right} | ${asks}`);
    check('in the browser: until then the bot has got nothing of the account', !store.user(ME).account && keyOf(await keyIn(p)) !== null);
    await p.locator('#digits').pressSequentially(`${not(right).slice(0, 2)}x`);
    check('in the browser: only digits are taken', (await tiles(p)) === not(right).slice(0, 2), await tiles(p));
    await p.locator('#digits').fill(not(right));
    await until(async () => (await text(p, '#hint')) !== '');
    check('in the browser: wrong digits connect nothing, and the tiles are empty again', /채팅에 온 숫자와 다릅니다/.test(await text(p, '#hint')) && (await tiles(p)) === '' && !store.user(ME).account, await text(p, '#hint'));
    await shot(p, 'digits-wrong');
    await p.locator('#digits').fill(right);
    await p.locator('#show').waitFor();
    const mine = keyOf(await keyIn(p));
    check('in the browser: with the right digits the bot watches this account, and the chat says so', store.user(ME).account?.payAddress === addressesOf(mine).hidden && /계좌가 생겼습니다/.test(said(ME).at(-1)!), said(ME).at(-1)!);
    check('in the browser: and then comes where the key lies, and what the 24 words are for', /먼저 24개 단어를 적으세요 이 계좌는 이 브라우저에만 있습니다/.test(await text(p)), await text(p));
    await p.locator('#later').click();
    await shows(p, '$54.00');
    await p.reload();
    await shows(p, '$54.00');
    const [w, known] = [PHONE.ko.home, await notices(p)];
    check('in the browser: loaded again, the page still knows whose it is', ![w.botSilent, w.unlinked].some((x) => known.includes(x)), known);

    // An order from the chat opens there, too, and from its receipt a press leads back into the chat.
    await stage.look(ME, world);
    turnPage(ME);
    const order = await ordered(ME, '페페 3달러 사');
    await visit(p, `${web}?order=${order.id}&${loggedIn(ME, 'Mina')}`);
    await p.locator('#approve:not([disabled])').click();
    await p.locator('.gotten ~ .twice').waitFor({ timeout: 60_000 });
    check('in the browser: an order from the chat is approved there, and the bot hears of it', world.submitted.length === 1 && (await until(() => bought(store.user(ME)) === 3)), (await text(p)).slice(0, 90));
    await p.context().route('https://t.me/**', (r: any) => r.fulfill({ contentType: 'text/html', body: 'the chat' }));
    await p.locator('#chat').click();
    check('in the browser: a press leads back to the chat', await until(() => p.url() === 'https://t.me/AnomaEASYbot'), p.url());

    // The smallest phone that is still sold, with its keyboard, and the same with everything on it enlarged: what is typed stands above it, and nothing lies over that.
    const small = await stage.phone(newOne(), { telegram: 'none', iphone: true, width: 375, height: 560, lang: 'en' });
    engine.see(8103, 'en');
    await visit(small, `${web}?screen=create&${loggedIn(8103)}`);
    await small.locator('#open').click();
    await small.locator('#digits').click();
    for (const [width, height] of [[375, 560], [320, 568]]) {
      await small.setViewportSize({ width, height });
      await small.evaluate(() => (window as any).__keyboard(260));
      await pause(300);
      const { head, foot, free } = await small.evaluate(() => {
        const tiles = [...document.querySelectorAll('.digits i')].map((e) => e.getBoundingClientRect());
        return {
          head: Math.round(document.querySelector('.part')!.getBoundingClientRect().top),
          foot: Math.round(tiles[3].bottom),
          free: tiles.filter((r) => document.elementFromPoint(r.x + r.width / 2, r.bottom - 4)?.id === 'digits').length,
        };
      });
      await shot(small, `digits-keyboard-${width}`);
      check(`in the browser of a phone ${width} wide: what is asked for and the four tiles stand above the keyboard, and nothing lies over them`, head >= 0 && foot <= height - 260 && free === 4, `${head} to ${foot}, of ${height - 260}, ${free} free`);
    }

    // Somebody sends a link that carries their own sign-in. Whoever opens an account there does not show it to them.
    const theirs = newOne();
    const q = await stage.phone(theirs, { telegram: 'none' });
    await visit(q, `${web}?screen=create&${loggedIn(OTHER, 'Eve')}`);
    await q.locator('#open').click();
    await q.locator('#digits').waitFor();
    await arrive(OTHER);
    const once = digitsIn(OTHER);
    await q.locator('#anew').click();
    const anew = (await arrive(OTHER, 2)) && (await until(async () => /숫자를 다시|다시 보냈습니다|보냈습니다/.test(await text(q, '#toast'))));
    check('in the browser: digits that did not come are sent once more at a press', anew && digitsIn(OTHER) !== undefined, `${once}, ${digitsIn(OTHER)}, ${await text(q, '#toast')}`);
    await q.locator('#no').click();
    await q.locator('#later').click();
    await shows(q, '$54.00');
    check('somebody else\'s link in the browser: the account opens, and the sender gets to see nothing of it', !store.user(OTHER).account && (await notices(q)).includes(w.unlinked), await notices(q));
    // Asked for once more, and guessed at: after three wrong ones even the right ones are good no more.
    await q.locator('[data-do=watch]').click();
    await q.locator('#yes').click();
    await arrive(OTHER, 3);
    const last = digitsIn(OTHER)!;
    for (const guess of [not(last), not(last), not(last)]) {
      await q.locator('#digits').fill(guess);
      await until(async () => (await tiles(q)) === '' && (await text(q, '#hint')) !== '');
      await pause(100);
    }
    const over = await text(q, '#hint');
    await arrive(OTHER, 4);
    const fresh = digitsIn(OTHER);
    await q.locator('#digits').fill(last === fresh ? not(last) : last);
    await until(async () => (await tiles(q)) === '');
    check('in the browser: whoever guesses three times gets new digits, and the old ones are good no more', /이제 쓸 수 없습니다/.test(over) && !store.user(OTHER).account, over);

    // Whoever does not agree to the sign-in is told what that means for an order. And an old sign-in is good no more.
    const none = await ordered(ME, '페페 3달러 사');
    await visit(q, `${web}?order=${none.id}`);
    await q.evaluate(() => sessionStorage.clear());
    await visit(q, `${web}?order=${none.id}`);
    await q.locator('.word').waitFor();
    check('in the browser without a sign-in: an order says what is missing, and how to get there', /로그인 칸의 체크를 그대로 두세요/.test(await text(q)), await text(q));
    await visit(q, `${web}?order=${none.id}&${loggedIn(ME, 'Mina', undefined, 25 * 3600)}`);
    await q.locator('.word').waitFor();
    check('in the browser: a sign-in of yesterday is good no more, and it says what to do and leads there', /너무 오래됐습니다\. 닫고 채팅에서 다시/.test(await text(q)) && (await q.locator('#chat').count()) === 1, await text(q));
    await visit(q, `${web}?${loggedIn(ME, 'Mina', '1:OTHER')}`);
    await q.locator('.word').waitFor();
    const foreign = await text(q);
    await q.reload();
    await shows(q, '$54.00');
    check('in the browser: a sign-in that this bot has not signed locks the page, and loaded again the app does without a bot', /다른 봇이 연 화면입니다/.test(foreign), foreign);
    for (const w of [world, theirs]) w.errors.splice(0, Infinity, ...w.errors.filter((e) => !/status of 40[139]/.test(e)));
  },

  async 'practice inside Telegram'() {
    const ID = 5151;
    const world = newOne({ blocked: true });
    const t = await stage.phone(world, { lang: 'en' });
    const at = (query: string) => `${web}?${query}${signedIn(ID, 'en')}`;
    await visit(t, at(''));
    await t.locator('#try').click();
    await t.locator('.ribbon').waitFor();
    await home(t);
    check('telegram practice: the bot keeps the pretend money, so chat and phone agree', store.user(ID).practising === true && /\$100\.00/.test(await text(t)), (await text(t)).slice(0, 90));
    const card = (await engine.onText(ID, 'buy 5 usdt of pepe')).pop()!;
    const link = card.buttons?.flat().find((x: any) => x.webApp)?.webApp as string;
    await visit(t, at(new URL(link).search.slice(1)));
    await t.locator('#approve:not([disabled])').waitFor();
    await until(async () => (await text(t, '#no')) === 'Let 10 others put in as much');
    const warned = await text(t, '#tell');
    await t.locator('#no').click();
    await until(async () => /10 others/.test(await text(t, '#tell')));
    check('telegram practice: others come for the order from the chat as well, and it is still the same one', /^If this were real money: Easy to link to you\./.test(warned) && /^If this were real money, and 10 others had put in as much since: Hard to link to you\.$/.test(await text(t, '#tell')) && store.order(card.card!)?.status === 'pending', `${warned} -> ${await text(t, '#tell')}`);
    await t.locator('#approve:not([disabled])').click();
    await t.locator('.gotten ~ .twice').waitFor({ timeout: 40_000 });
    check('telegram practice: an order from the chat is approved on the phone like a real one', /You bought/.test(await text(t)) && /practice/i.test(await text(t)) && /If this were real money, and 10 others had put in as much since: [a-z]/.test(await text(t)) && world.submitted.length === 0, (await text(t)).slice(0, 140));
    check('telegram practice: the chat has the same balance', Math.abs((store.user(ID).practice?.cash ?? 0) - 95) < 0.2, `cash ${store.user(ID).practice?.cash}`);
    await visit(t, at('screen=deposit&practice=1'));
    await t.locator('#more').click();
    await home(t);
    check('telegram practice: more pretend money comes from the bot, too', (await until(async () => /^\$199\.\d\d$/.test(await total(t)))) && Math.abs((store.user(ID).practice?.cash ?? 0) - 195) < 0.2, `${await total(t)}, cash ${store.user(ID).practice?.cash}`);

    // The bot does not answer when a link leads into the practice. There, only the bot has the pretend money.
    const deaf = newOne({ away: true });
    const d = await stage.phone(deaf);
    await visit(d, `${web}?screen=practice${signedIn(ID + 1)}`);
    await d.locator('#open').waitFor();
    check('telegram practice: a link into it says when the bot does not answer, and one stands where everybody begins', /봇 서버가 지금 대답하지 않습니다/.test(await text(d, '#toast')) && (await d.locator('.ribbon').count()) === 0, await text(d));

    // Somebody with real money asks for the practice, the bot takes its time, and the person goes home before it has answered.
    const [LATE, real] = [9090, newOne()];
    const p = await stage.phone(real);
    await open(p, `${web}?screen=create${signedIn(LATE)}`);
    await home(p);
    let answer!: () => void;
    const slow = new Promise<void>((ok) => (answer = ok));
    await p.route('**/api/practice', async (r: any) => (await slow, r.fallback()));
    await p.locator('[data-do=settings]').click();
    await p.locator('[data-do=practice]').click();
    await goBack(p);
    await home(p);
    const before = await total(p);
    answer();
    const told = () => real.requests.filter((r) => r.includes('/api/practice'));
    const back = await until(() => told().length === 2 && store.user(LATE).practising === false);
    await pause(3500);
    check('telegram practice: a yes that comes after the person has gone home brings no pretend money onto the screen for real money', back && before === '$54.00' && (await total(p)) === before && (await p.locator('.ribbon').count()) === 0, `${before} | ${await total(p)} | ${told().length} requests | practising ${store.user(LATE).practising}`);
  },

  async 'how many taps the first trade takes'() {
    // Every press counts, in the chat and on the phone, and so does every word that is typed there.
    // Typing "buy 10 PEPE" instead of pressing its buttons would save two or three.
    let taps = 0;
    const lap = () => { const n = taps; taps = 0; return n; };
    /** Presses a button of the bot's last answer: the chat's next answer, or the phone screen it opens. */
    const press = async (id: number, replies: any[], label: string): Promise<{ replies: any[]; opens: string }> => {
      const all = replies.flatMap((r) => r.buttons ?? []).flat();
      const b = all.find((x: any) => x.text.includes(label));
      if (!b) throw new Error(`no button "${label}" in: ${all.map((x: any) => x.text).join(' | ')}`);
      taps++;
      return { replies: b.data ? await engine.onButton(id, b.data) : [], opens: b.webApp ? `${web}?${new URL(b.webApp).search.slice(1)}${signedIn(id, 'en')}` : '' };
    };
    const tap = async (p: any, what: string) => {
      await p.locator(what).click();
      taps++;
    };
    const order = async (p: any, id: number, start: any[]) => {
      const coin = await press(id, start, 'PEPE');
      await visit(p, (await press(id, coin.replies, '10 USDT')).opens);
      await p.locator('#approve:not([disabled])').waitFor();
      await tap(p, '#approve');
      await p.locator('.gotten ~ .twice').waitFor({ timeout: 40_000 });
    };

    const [A, B] = [7171, 7272];
    engine.see(A, 'en');
    const a = await stage.phone(newOne({ blocked: true }), { lang: 'en' });
    await order(a, A, (await press(A, await engine.onStart(A), 'pretend money')).replies);
    const practice = lap();
    check('taps: from Start to a first practice trade, four', practice === 4 && store.user(A).practice!.positions.length === 1, String(practice));

    engine.see(B, 'en');
    const world = newOne({ holds: [] });
    const p = await stage.phone(world, { lang: 'en' });
    await visit(p, (await press(B, await engine.onStart(B), 'real account')).opens);
    await tap(p, '#open');
    await p.locator('#digits, #show').first().waitFor();
    await typeDigits(p);
    const account = lap();
    await proveWords(p, (what) => tap(p, what));
    const proof = lap();
    await until(() => sent.some((m) => m.to === B));
    await tap(p, '#copy');
    await until(async () => /Copied/.test(await text(p, '#toast')));
    world.deposit = { token: usdt(100), gas: 10n ** 15n, allowance: 0n };
    await visit(p, (await press(B, engine.onDepositWaiting(B, 100).map((w) => w.reply), 'Move it in')).opens);
    await tap(p, '#move');
    await p.locator('#tellme').waitFor({ timeout: 60_000 });
    const money = lap();
    await order(p, B, (await press(B, await stage.news(B, world), 'Buy')).replies);
    const trade = lap();
    const said = /With real money it is \*\*(\w+)\*\*, besides the steps at your exchange: (\w+) for the account, (\w+) to\s+write down and prove the 24 words, (\w+) to put money in and (\w+) for the trade/.exec(readFileSync(new URL('../README.md', import.meta.url), 'utf8'))?.slice(1);
    const names = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen'];
    const each = [account, proof, money, trade];
    check('taps: with real money as many for the account, the 24 words, the deposit and the trade as the README says', said?.join() === [each.reduce((n, x) => n + x, 0), ...each].map((n) => names[n]).join(), `${each.join(' + ')}, there ${said}`);
  },

  async 'a second phone'() {
    const ID = 6161;
    const at = (query: string) => `${web}?${query}${signedIn(ID)}`;
    const p = await stage.phone(newOne());
    await open(p, at('screen=create'));
    const first = store.user(ID).account!.payAddress;
    const q = await stage.phone(newOne());
    await visit(q, at('screen=create'));
    await q.locator('#fresh').waitFor();
    check('a new phone: the bot knows an account, so it first offers to bring that one back', /되찾기/.test(await text(q)) && store.user(ID).account!.payAddress === first, (await text(q)).slice(0, 150));
    check('a new phone: what a new account would mean stands with the account the bot watches so far', /봇이 보는 계좌 \S{8,20} 24개 단어 여기 열쇠 없음 새 계좌를 만들면 봇은 새 계좌만 봅니다/.test(await text(q)), (await text(q)).slice(0, 220));
    await shot(q, 'known');
    await q.locator('#fresh').click();
    await notNow(q);
    check('a new phone: only a clear choice switches the bot over', await until(() => store.user(ID).account!.payAddress !== first));
    // The first phone still holds its own key and is asked, not overruled.
    await visit(p, at(''));
    await home(p);
    check('the old phone: its account opens as ever, and it says that the bot watches another one', /봇이 다른 계좌를 보고 있습니다/.test(await text(p, '#notices')) && store.user(ID).account!.payAddress !== first, await text(p, '#notices'));
    await p.locator('[data-do=watch]').click();
    await p.locator('#use').click();
    await typeDigits(p);
    await home(p);
    check('the old phone: one yes, and the bot watches its account again', store.user(ID).account!.payAddress === first && !/다른 계좌/.test(await text(p)));
  },

  async 'over my own limit'() {
    const ID = 6363;
    const world = newOne();
    const p = await stage.phone(world);
    await open(p, `${web}?screen=create${signedIn(ID)}`);
    await until(() => Boolean(store.user(ID).account));
    store.update(ID, (u) => (u.rules.maxPerTrade = 5));
    await price(p, 'buy', 'PEPE', '6').catch(() => undefined);
    await until(async () => /지금 한도는 한 번에 5 USDT/.test(await text(p, '#warn')));
    check('my own limit: the phone says that this buy goes over it, and that it can be changed', /이번 주문은 6 USDT/.test(await text(p, '#warn')) && /설정에서 바꿀 수/.test(await text(p, '#warn')), await text(p, '#warn'));
    await until(async () => (await p.locator('#no').isEnabled()) && /그래도/.test(await p.locator('#no').innerText()));
    check('my own limit: both answers are in sight on low phones, too', (await inSight(p, [360, 640], '#approve', '#no')) && (await inSight(p, [390, 664], '#approve', '#no')) && (await inSight(p, [320, 568], '#approve', '#no')));
    await p.locator('#no').click();
    check('my own limit: one press more is needed, and nothing has been sent by the first', world.submitted.length === 0 && (await until(async () => /승인하고 구매/.test(await p.locator('#approve').innerText()))), await p.locator('#approve').innerText());
    // While the person thinks it over, the price gets much worse.
    await later(p, 30_000);
    world.now = () => Date.now() + 30_000;
    world.rate = 0.8;
    await p.locator('#approve').click();
    const dear = await until(async () => /시장 가격보다 21% 적게 받습니다/.test(await text(p, '#warn')), 20_000);
    await p.locator('#no:not([disabled])', { hasText: '그래도' }).waitFor();
    check('my own limit: whoever goes over it all the same has not said yes to a much worse price', dear && world.submitted.length === 0 && /그만두기/.test(await text(p, '#approve')), `${await text(p, '#warn')} [${await text(p, '#approve')} / ${await text(p, '#no')}]`);
    world.rate = 1;

    // The bot does not answer. The phone knows the limit, and what was spent today.
    await visit(p, `${web}?${signedIn(ID)}`);
    await home(p);
    world.away = true;
    await price(p, 'buy', 'PEPE', '7');
    check('my own limit: when the bot is silent, the phone holds the purchase against it by itself', (await until(async () => /지금 한도는 한 번에 5 USDT인데, 이번 주문은 7 USDT/.test(await text(p, '#warn')), 9_000)) && (await until(async () => (await text(p, '#approve')) === '그만두기')), `${await text(p, '#warn')} [${await text(p, '#approve')}]`);
    world.away = false;

    // The other half of these settings: whether the bot covers coins and amounts in what it says by itself.
    await visit(p, `${web}?${signedIn(ID)}`);
    await home(p);
    await p.locator('[data-do=settings]').click();
    const cover = p.locator('[data-do=cover]');
    await cover.waitFor();
    const [asBefore, atFirst] = [await cover.getAttribute('aria-checked'), store.user(ID).openly];
    await cover.click();
    check('settings: nothing is planned, so nothing is said of it', !/예약 구매|가격 알림/.test(await text(p)));
    check('settings: one switch takes the covers off what the bot says by itself, and the bot knows', asBefore === 'true' && !atFirst && (await until(() => store.user(ID).openly === true)) && (await until(async () => (await cover.getAttribute('aria-checked')) === 'false')), `${asBefore} -> ${await cover.getAttribute('aria-checked')}`);

    // What was asked for in the chat and is still ahead stands here as well, and can be called off.
    await engine.onText(ID, '매일 21시 페페 3달러 사줘');
    await engine.onText(ID, '비앤비 1000 넘으면 알려줘');
    await visit(p, `${web}?${signedIn(ID)}`);
    await home(p);
    await p.locator('[data-do=settings]').click();
    const planned = p.locator('[data-do=planned]');
    await planned.first().waitFor();
    const ahead = await text(p, '#rules');
    check('settings: a scheduled buy and a price alert from the chat stand there', (await planned.count()) === 2 && /걸어 둔 예약과 알림 PEPE 매일 21:00쯤 3 USDT BNB 이 가격 이상이 되면 알림 1,000 USDT /.test(ahead), ahead.slice(-170));
    await shot(p, 'settings-planned');
    const arrows: string[] = await p.locator('#rules :is(.row, .coin) > svg:last-child').evaluateAll((all: Element[]) => all.map((e) => `${Math.round(e.getBoundingClientRect().right)} ${getComputedStyle(e).color}`));
    check('settings: each row that opens something has its arrow, all of them of one colour and below each other', arrows.length === 6 && new Set(arrows).size === 1, arrows.join(' | '));
    await planned.first().click();
    const plan = await text(p, '.sheet');
    await p.locator('.sheet #drop').click();
    await p.locator('.over').waitFor({ state: 'detached' });
    check('settings: a scheduled buy opens with when it asks next, and one press calls it off, here and at the bot', /^예약 구매: PEPE .*금액 3 USDT 언제 매일 21:00쯤 다음 .*부터 한 시간 안 /.test(plan) && (await until(() => !store.user(ID).plans?.length)) && store.user(ID).alerts?.length === 1 && (await planned.count()) === 1, `${plan} -> ${await planned.count()}`);
    await planned.first().click();
    const line = await text(p, '.sheet');
    await p.locator('.sheet #drop').click();
    await p.locator('.over').waitFor({ state: 'detached' });
    check('settings: a price alert opens with its price, and with the last of them the heading goes, too', /^가격 알림: BNB .* 가격 1,000 USDT 이상 알림 지우기$/.test(line) && !store.user(ID).alerts?.length && !/예약 구매|가격 알림/.test(await text(p)));
  },

  async 'what is set on the phone, at the bot'() {
    const ID = 8787;
    const p = await stage.phone(newOne());
    await open(p, `${web}?screen=create${signedIn(ID)}`);
    await home(p);
    await until(() => !!store.user(ID).account);
    // Whatever has two sides, and glides from one to the other. A thumb that is on the other side at once was not moved, but exchanged.
    await p.evaluate("addEventListener('transitionrun', (e) => e.propertyName === 'transform' && e.pseudoElement && (window.glided ??= []).push(e.target.id || e.target.closest('[data-do]').dataset.do))");
    const over = async (id: string, side: string) => {
      await p.locator(`#${id} [data-${side}]:not([aria-pressed=true])`).click();
      await until(async () => (await p.locator(`#${id} [data-${side}]`).getAttribute('aria-pressed')) === 'true');
      // Pressed again before the browser has drawn it once, there would be nothing to glide from.
      await p.evaluate(() => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok))));
    };
    for (const n of [1, 0]) await over('eyes', `at="${n}"`);
    await p.locator('[data-do=buy]').first().click();
    for (const s of ['sell', 'buy']) await over('side', `side=${s}`);
    // A balance that comes in draws the screen anew. While the switch is on its way that would put it at its goal at once.
    const drawn = await p.evaluate(`import('/src/nav.ts').then(async ({ anew }) => {
      const drawn = [];
      const comesIn = () => anew(() => (drawn.push(document.querySelector('#side').dataset.at), { root: document.body }));
      document.querySelector('#side [data-side=sell]').click();
      comesIn();
      const atOnce = drawn.length;
      await new Promise((ok) => setTimeout(ok, 400));
      comesIn();
      return [atOnce, ...drawn].join();
    })`);
    check('what comes in while something moves waits until it has arrived', drawn === '0,1', String(drawn));
    await goBack(p);
    await p.locator('[data-do=settings]').click();
    for (const n of [0, 1]) await over('lang', `at="${n}"`);
    await p.locator('[data-do=cover]').click();
    await until(() => store.user(ID).openly === true);
    await p.locator('[data-do=rule]').first().click();
    const choice = p.locator('.sheet [data-do=set][aria-pressed=false]').first();
    const wanted = Number(await choice.getAttribute('data-with'));
    await choice.click();
    await p.locator('.over').waitFor({ state: 'detached' });
    check('settings: a limit that is set here is the one that the bot holds to', wanted > 0 && store.user(ID).rules.maxPerTrade === wanted && (await text(p, '#rules')).includes(String(wanted)), `${wanted} ${JSON.stringify(store.user(ID).rules)}`);

    // A coin that AnomaPay does not trade: where the search finds nothing, the bot offers to tell once it does.
    await goBack(p);
    await p.locator('[data-do=buy]').first().click();
    await p.locator('#pick').click();
    const shelves = () => text(p, '#shelves');
    const looked: string[] = [];
    for (const name of ['$wif', `0x${'7a'.repeat(20)}`]) {
      await p.locator('#find').fill(name);
      const offer = p.locator('#shelves [data-do=want]');
      await offer.waitFor();
      looked.push(await text(p, '#shelves [data-do=want]'));
      if (name === '$wif') await shot(p, 'coin-offered');
      await offer.click();
      await p.locator('#shelves', { hasText: '알림을 설정했습니다' }).waitFor();
      looked.push(await shelves());
    }
    await shot(p, 'coin-wanted');
    const [tick, words]: Array<{ middle: number; top: number; bottom: number }> = await p.locator('.nothing b > *').evaluateAll((all: Element[]) => all.map((e) => ((r) => ({ middle: r.left + r.width / 2, top: r.top, bottom: r.bottom }))(e.getBoundingClientRect())));
    check('choosing a coin: that this is done is said by a sign in the middle above the words', Math.abs(tick!.middle - words!.middle) < 1 && tick!.bottom <= words!.top, JSON.stringify([tick, words]));
    const names = store.user(ID).wanted!.map((x: { word: string }) => x.word).join();
    check('choosing a coin: one that is not there can be waited for by its name or its contract, and is named before and after', looked[0] === 'WIF 들어오면 알림 받기' && /^WIF 알림을 설정했습니다 봇이 AnomaPay 목록을 10분마다 확인하고, .* 검색 지우기$/.test(looked[1]!) && /^0x7a7a…\S?7a7a 알림을 설정했습니다/.test(looked[3]!) && names === `WIF,0x${'7a'.repeat(20)}`, `${looked.join(' | ')} ${names}`);
    // By another name that people have for it, it is the same. A Korean name that nobody has written down would never be recognised, and the money itself is no coin to wait for.
    const says: string[] = [];
    for (const [typed, sign] of [['위프', /^WIF 알림을 설정했습니다/], ['고트', /영어 약자\(예: WIF\)나 컨트랙트 주소로 검색하면/], ['wif: 5', /영어 약자\(예: WIF\)나 컨트랙트 주소로 검색하면/], ['usdt', /^USDT는 거래할 때 쓰는 돈입니다/]] as const) {
      await p.locator('#find').fill(typed);
      await until(async () => sign.test(await shelves()) && (await p.locator('[data-do=want]').count()) === 0);
      says.push(`${sign.test(await shelves())} ${await p.locator('#shelves [data-do=clear]').count()} ${await p.locator('[data-do=want]').count()}`);
    }
    check('choosing a coin: nothing is promised that could not be kept, and the way back is there each time', says.every((x) => x === 'true 1 0'), says.join(' | '));
    // What goes by a nickname is found by it, also with the sign that people put in front of a ticker.
    await p.locator('#find').fill('$pepe');
    const nick = await until(async () => /PEPE/.test(await shelves()) && (await p.locator('.sheet .coin').count()) === 1);
    check('choosing a coin: "$PEPE" is PEPE', nick, await shelves());
    await p.locator('#closesheet').click();
    await goBack(p);
    await p.locator('[data-do=settings]').click();
    const waits = p.locator('#rules [data-do=planned]');
    const listed = (await waits.allInnerTexts()).map(flat);
    await waits.last().click();
    const about = await text(p, '.sheet');
    await p.locator('.sheet #drop').click();
    await p.locator('.over').waitFor({ state: 'detached' });
    check('settings: what the bot waits for stands among what was asked of it, and one press takes it off', /^\S* ?WIF 살 수 있게 되면 알림,\S* ?0x7a7a…\S?7a7a 살 수 있게 되면 알림$/.test(listed.join()) && /^새 코인 알림: 0x7a7a…7a7a 봇이 AnomaPay 목록을/.test(about) && (await waits.count()) === 1 && store.user(ID).wanted!.length === 1, `${listed.join(' | ')} ; ${about}`);
    await p.locator('[data-do=watch]').click();
    await p.locator('.sheet #unwatch').click();
    await p.locator('.over').waitFor({ state: 'detached' });
    const glided: string = await p.evaluate('String(window.glided)');
    check('every switch glides over to its other side, also one that is drawn anew', glided === 'eyes,eyes,side,side,side,lang,lang,cover,watch', glided);
    check('settings: a bot that is to watch no more has forgotten the account', !store.user(ID).account && (await p.locator('[data-do=watch]').getAttribute('aria-checked')) === 'false', JSON.stringify(store.user(ID).account ?? null).slice(0, 80));
  },

  async 'two windows of one browser'() {
    const p = await stage.phone(newOne());
    await open(p);
    await home(p);
    await p.evaluate('void (window.__before = true)');
    // In the other window somebody brings back another account. What this one shows is then about a key that is not here any more.
    const key = `0x${Buffer.from(newSeed()).toString('hex')}`;
    const beside = await p.context().newPage();
    await beside.goto(web);
    await beside.evaluate((k: string) => localStorage.setItem('seed-v1', k), key);
    const anew = await until(() => p.evaluate('!window.__before').catch(() => false), 30_000);
    await home(p);
    const now = await accountOf(p);
    check('two windows: when another account is opened in one of them, the other one goes over to it by itself', anew && now === addressesOf(key).hidden, `${anew ? 'loaded anew' : 'not loaded anew'}, ${now}`);
  },

  async 'an account that the bot does not look into'() {
    const ID = 5252;
    const world = newOne({ holds: [['USDT', '50'], ['PEPE', '1000000']] });
    const p = await stage.phone(world);
    await open(p, `${web}?screen=create${signedIn(ID)}`);
    await home(p);
    const mine = await accountOf(p);
    await until(() => store.user(ID).account?.payAddress === mine);
    // Switched off in the settings, and once more asked about it: no.
    await p.locator('[data-do=settings]').click();
    const watch = p.locator('[data-do=watch]');
    await watch.click();
    await p.locator('.sheet #unwatch').click();
    await until(async () => (await watch.getAttribute('aria-checked')) === 'false');
    await pause(700);
    await watch.click();
    await p.locator('#yes').waitFor();
    const asks = await text(p);
    await shot(p, 'watch-or-not');
    await p.locator('#no').click();
    await p.locator('#yes').waitFor({ state: 'detached' });
    const apart = await until(() => store.user(ID).apart === true);
    check('not looked into: what a no means is said before it, and the bot knows nothing any more but that there is an account', apart && /“아니요”를 누르면 봇은 열쇠도 주소도 받지 않습니다\. 채팅 주문은 그대로 할 수 있고, 설정에서 언제든 바꿀 수 있습니다/.test(asks) && store.user(ID).account === undefined && !JSON.stringify(store.user(ID)).includes(mine.slice(0, 12)), asks);
    // What the chat's buttons lead to then.
    const told: string[] = [];
    p.on('request', (r: any) => /\/api\//.test(r.url()) && told.push(new URL(r.url()).pathname));
    await p.goto(`${web}?buy=PEPE&amount=10${signedIn(ID)}`);
    await p.locator('#approve:not([disabled])').waitFor();
    const buy = await text(p);
    await p.locator('#approve').click();
    await p.locator('#done').waitFor();
    const [bought] = world.submitted;
    check('not looked into: a button in the chat opens the wallet at the last look for just that trade, and the wallet carries it out alone', /PEPE 구매/.test(buy) && /10 USDT/.test(buy) && !!bought && store.pending(ID).length === 0, buy.slice(0, 200));
    await p.goto(`${web}?sell=PEPE&share=50${signedIn(ID)}`);
    await p.locator('#approve:not([disabled])').waitFor();
    const sell = await text(p);
    check('not looked into: half of a coin is worked out by the phone, as a number that could have been typed', /PEPE 판매/.test(sell) && / 1,700,000 PEPE/.test(sell), sell.slice(0, 200));
    await p.goto(`${web}?sell=ETH&share=50${signedIn(ID)}`);
    await p.locator('.word h1').waitFor();
    check('not looked into: of a coin that is not there nothing is sold', (await p.locator('#approve').count()) === 0, (await text(p)).slice(0, 200));
    check('not looked into: the bot heard nothing of the trade, not even how much it was', told.length > 0 && !told.some((x) => /limit|sync|offer/.test(x)), told.join());

    // The same button on a phone that does not have the key.
    const q = await stage.phone(newOne());
    const asked: string[] = [];
    q.on('request', (r: any) => asked.push(new URL(r.url()).pathname));
    await q.goto(`${web}?buy=PEPE&amount=10${signedIn(ID)}`);
    await q.locator('.word h1').waitFor();
    check('not looked into: on a phone without the key that button says so, and orders nothing', /^여기에는 계좌가 없습니다/.test(await text(q)) && !asked.some((x) => /offer/.test(x)), `${await text(q)} | ${asked.join()}`);
  },

  async 'a no to a bot that looks already'() {
    const ID = 5353;
    const world = newOne({ holds: [['USDT', '50']] });
    const p = await stage.phone(world);
    await open(p, `${web}?screen=create${signedIn(ID)}`);
    await home(p);
    const mine = await accountOf(p);
    await until(() => store.user(ID).account?.payAddress === mine);
    // Another browser of the same person, who types the 24 words there.
    const q = await stage.phone(world, { width: 320, height: 568 });
    await q.goto(`${web}?screen=create${signedIn(ID)}`);
    await q.locator('#restore').click();
    await q.locator('textarea#words').fill(wordsOf(keyOf(await keyIn(p))));
    await q.locator('#go').click();
    // Telegram keeps the key for this very person. So the bot goes on there, and that is said.
    if (!inPages) {
      await q.locator('#home').waitFor();
      return check('looked into already, inside Telegram: another phone of the same person says so', /봇은 보기 전용 열쇠를 갖고 있습니다/.test(await text(q)), await text(q));
    }
    await q.locator('#yes').waitFor();
    const asks = await text(q);
    await shot(q, 'watch-still');
    await q.locator('#no').click();
    await home(q);
    const gone = await until(() => !store.user(ID).account && store.user(ID).apart === true);
    check('looked into already: the question says so and whose Telegram it is, and with a no the bot takes out the keys that it has', gone && /^봇이 이 계좌를 계속 지켜보게 할까요\? 다른 폰이나 브라우저에서 이미 켜 두었습니다\. 지금 텔레그램 계정 T에서 이 계좌를 보고 있습니다/.test(asks), asks);
  },

  async 'a no of AnomaPay that comes late'() {
    const world = newOne({ holds: [] });
    const p = await stage.phone(world);
    await open(p);
    await home(p);
    await wordsNoted(p);
    world.blocked = true;
    const say = await heldBack(p, '**/configuration/all');
    await p.goto(`${web}?screen=deposit`);
    // Nobody waits for it for ever.
    await p.locator('.qr svg').waitFor();
    say();
    await p.locator('#anyway').waitFor();
    const said = await text(p);
    await p.locator('#anyway').click();
    await p.locator('.qr svg').waitFor();
    await pause(8_000);
    check('deposit: when AnomaPay says late that it does not open here, the address goes from the screen, and stays there for whoever wants to see it all the same', /지금은 돈을 보내지 마세요/.test(said) && (await p.locator('.qr svg').count()) === 1, said);
  },

  async 'another deposit address'() {
    const fresh = await stage.phone(newOne({ holds: [] }));
    await open(fresh);
    await fresh.goto(`${web}?screen=deposit`);
    await proveWords(fresh);
    await fresh.locator('.qr svg').waitFor();
    const early = await fresh.locator('[data-do=address]').count();

    const world = newOne();
    const p = await stage.phone(world);
    await open(p);
    await home(p);
    await p.goto(`${web}?screen=deposit`);
    await proveWords(p);
    const address = async (): Promise<string> => (await p.locator('#where p').innerText()).replace(/\s/g, '');
    await p.locator('.qr svg').waitFor();
    const first = await address();
    await p.locator('[data-do=address]').click();
    await p.locator('.sheet #new').waitFor();
    const sheet = await text(p, '.sheet');
    check('deposit: a new address is there for whoever has put something in, and says what it is good for and what it costs', early === 0 && /이전 입금과 이어지지 않습니다/.test(sheet) && /새 주소로 BNB도 조금 보내세요/.test(sheet) && /이전 주소도 계속 내 것입니다/.test(sheet) && (await p.locator('.sheet [data-do=use]').count()) === 0, sheet);
    await shot(p, 'new-address');
    await p.locator('.sheet #new').click();
    await until(async () => (await address()) !== first);
    const second = await address();
    const newcomer = await text(p, '#first');
    check('deposit: to a new address of somebody who has put money in before, only the BNB is told, and not what a beginner has to know', /^이 주소로 처음 보낼 때 BNB도 조금 보내세요 .*주소마다 한 번만 씁니다\.$/.test(newcomer) && /새 주소로 바꿨습니다/.test(await text(p, '#toast')), newcomer);
    await p.goto(`${web}?screen=deposit`);
    await p.locator('.qr svg').waitFor();
    check('deposit: from then on it is the one that is shown, also the next time', /^0x[0-9a-fA-F]{40}$/.test(second) && second !== first && (await address()) === second, `${first} → ${second}`);
    await p.locator('[data-do=address]').click();
    await p.locator('.sheet [data-do=use]').first().waitFor();
    const both = await text(p, '.sheet .group');
    await shot(p, 'addresses');
    const chosen = await p.locator('.sheet [data-do=use]').count();
    await p.locator('.sheet [data-do=use][data-with="0"]').click();
    const back = await until(async () => (await address()) === first);
    await p.locator('.sheet').waitFor({ state: 'detached' });
    check('deposit: the old one can be chosen again, for money that still comes to it, and the one in use is no button', back && chosen === 1 && /^지금 쓰는 주소 \S+ 전에 쓰던 주소 \S+ 이 주소 쓰기$/.test(both) && /전에 쓰던 주소로 바꿨습니다/.test(await text(p, '#toast')), both);
    await p.locator('[data-do=address]').click();
    await p.locator('.sheet [data-do=use][data-with="1"]').click();
    await until(async () => (await address()) === second);

    // Money that has come to the new one moves in from there.
    world.deposit = { token: usdt(7), gas: 10n ** 15n, allowance: usdt(1000) };
    await p.locator('#move').click();
    await p.locator('#done').waitFor();
    const from = world.submitted.at(-1)!.body.resources.flatMap((r: any) => r.consumed?.witnessData?.TokenTransferEphemeralWrap?.senderWalletAddress ?? []);
    check('deposit: what has arrived at the new address moves in from there', from.join().toLowerCase() === second.toLowerCase(), from.join());
    await p.locator('#done').click();
    await home(p);

    // The exchange still has the address from before.
    world.depositAt = first;
    world.deposit = { token: usdt(9), gas: 10n ** 15n, allowance: usdt(1000) };
    await p.goto(`${web}?screen=deposit`);
    await p.locator('#move').waitFor();
    const found = await text(p);
    await p.setViewportSize({ width: 320, height: 568 });
    await shot(p, 'address-from-before');
    const yes = (await p.locator('#move').boundingBox())!;
    check('deposit: what has come can be moved in without scrolling, also on the smallest phone', yes.y >= 0 && yes.y + yes.height <= 568, `${Math.round(yes.y)} to ${Math.round(yes.y + yes.height)}`);
    await p.setViewportSize({ width: 390, height: 844 });
    await p.locator('#move').click();
    await p.locator('#done').waitFor();
    const receipt = await text(p);
    const left = world.submitted.at(-1)!.body.resources.flatMap((r: any) => r.consumed?.witnessData?.TokenTransferEphemeralWrap?.senderWalletAddress ?? []);
    check('deposit: money that comes to an address from before is noticed, called that, and moved in from there; the receipt names the right one', /^9 USDT가 도착했습니다 전에 쓰던 주소/.test(found) && found.includes(shortAddress(first)) && left.join().toLowerCase() === first.toLowerCase() && receipt.includes(`보낸 주소 ${shortAddress(first)}`), `${found.slice(0, 90)} | ${receipt.slice(0, 200)}`);
    await p.goto(`${web}?screen=deposit`);
    await p.locator('.qr svg').waitFor();
    check('deposit: after that it is again about the one in use', (await address()) === second, await address());

    // Another phone with the same words: the address that was in use here has been used.
    world.known[second.toLowerCase()] = { holds: [], deeds: [], sent: 1 };
    const q = await stage.phone(world);
    await open(q);
    await q.evaluate((key: string) => (localStorage.clear(), localStorage.setItem('seed-v1', key)), keyOf(await keyIn(p))!);
    await q.goto(`${web}?screen=deposit`);
    await proveWords(q);
    const other = async () => (await q.locator('#where p').innerText()).replace(/\s/g, '');
    check('deposit: on another phone with the same words the address that was in use last is found', await until(async () => (await other().catch(() => '')) === second), await other());
    await q.locator('[data-do=address]').click();
    const there = await text(q, '.sheet');
    await q.locator('.sheet #new').click();
    await until(async () => ![first, second].includes(await other()));
    check('deposit: and a new one is new there, too', /전에 쓰던 주소/.test(there) && ![first, second].includes(await other()), there);

    // Other coins that were sent there by mistake: each address has a key of its own.
    await p.goto(web);
    await home(p);
    await manage(p);
    await p.locator('[data-do=rescue]').click();
    await p.locator('.sheet [data-do=key]').first().waitFor();
    const keys: string[] = [];
    const offers = await text(p, '.sheet');
    for (const no of [0, 1]) {
      await p.locator(`.sheet [data-do=key][data-with="${no}"]`).click();
      await p.locator('.sheet .long').waitFor();
      keys.push(`${privateKeyToAddress((await p.locator('.sheet .long').innerText()).trim())} ${(await text(p, '.sheet')).includes(shortAddress([first, second][no]!))}`);
      await p.locator('#closesheet').click();
      await p.locator('.over').waitFor({ state: 'detached' });
      if (!no) await p.locator('[data-do=rescue]').click();
    }
    check('settings: with several deposit addresses it is asked which one, no key is shown before somebody presses "show key", and it opens just that address', keys.join() === [first, second].map((x) => `${x} true`).join() && /어느 주소의 열쇠를 볼까요\? 지금 쓰는 주소 \S+ 열쇠 보기 전에 쓰던 주소 \S+ 열쇠 보기$/.test(offers) && !/0x[0-9a-f]{64}/i.test(offers), `${keys.join()} | ${offers.slice(-120)}`);
    await goBack(p);
    await goBack(p);
    await home(p);
    await p.locator('[data-do=send]').click();
    const own: string[] = [];
    for (const to of [first, second]) {
      await p.locator('#to').fill(to);
      own.push(await text(p, '#kind'));
    }
    check('send: none of the own addresses is taken for somebody else’s', own.every((x) => /내 계좌 주소입니다/.test(x)), own.join(' | '));
  },

  async 'a lock on the account'() {
    // Only in this engine a finger can be played.
    if (!inChromium) return;
    const p = await stage.phone(newOne({ holds: [['USDT', '50']] }));
    const { knows, forget, passkeys } = await fingerOn(p);
    const keeps = () => keptIn(p);
    await open(p);
    await home(p);
    const { open: key } = await keeps();
    await p.locator('[data-do=settings]').click();
    const theSwitch = p.locator('[data-do=lock]');
    await theSwitch.click();
    await p.locator('.sheet #check').waitFor();
    check('lock: it is offered in the settings, and asks for the 24 words first, for they open the account if the lock does not', (await theSwitch.getAttribute('aria-checked')) === 'false' && /24개 단어로는 언제나 열립니다.*단어를 확인하면 여기로 돌아와 잠급니다/.test(await text(p, '.sheet')) && (await p.locator('.sheet #lock').count()) === 0, await text(p, '.sheet'));
    await p.locator('.sheet #check').click();
    const words = await proveWords(p);
    await p.locator('.sheet #lock').waitFor();
    const under = (await theSwitch.count()) === 1;
    await p.keyboard.press('Escape');
    await p.locator('.sheet').waitFor({ state: 'detached' });
    check('lock: with the words proved it goes on where it was asked for, and nobody is left to believe that the lock is on', under && (await theSwitch.getAttribute('aria-checked')) === 'false' && (await keeps()).open === key, `${under}`);
    await theSwitch.click();
    await p.locator('.sheet #lock').waitFor();
    await shot(p, 'lock-sheet');
    await knows(false);
    await p.locator('.sheet #lock').click();
    const refused = await until(async () => /잠그지 않았습니다/.test(await text(p, '#toast')));
    check('lock: whoever is not known to the phone locks nothing, and nothing has changed', refused && (await keeps()).open === key && (await keeps()).locked === null, await text(p, '#toast'));
    await knows('once');
    await p.locator('.sheet #lock').click();
    const halfway = await until(async () => (await p.evaluate('window.stranger')) === 'said no' && (await p.locator('.sheet #lock:not([disabled])').count()) === 1);
    const taken = await until(async () => (await passkeys()) === 0);
    check('lock: a no to the second question locks nothing either, and leaves no passkey behind that opens nothing', halfway && taken && (await keeps()).open === key && (await keeps()).locked === null, `${await passkeys()} passkeys, ${await p.evaluate('window.stranger')}`);
    await knows(true);
    await p.locator('.sheet #lock').click();
    await p.locator('.sheet').waitFor({ state: 'detached' });
    const after = await keeps();
    check('lock: put on, the key lies nowhere open any more', after.open === null && !after.all.includes(key!.slice(2)) && after.locked !== null && (await until(async () => (await theSwitch.getAttribute('aria-checked')) === 'true')), after.all.replace(key!.slice(2), 'THE KEY').slice(0, 300));
    await shot(p, 'lock-on');

    await p.goto(`${web}?screen=deposit`);
    await p.locator('#unlock').waitFor();
    const closed = await text(p);
    check('lock: opened again, the app says whose it is and that it is locked, and shows nothing of what is in it', /^AnomaEASY 계좌가 잠겨 있습니다/.test(closed) && !/50|0x|USDT/.test(closed) && (await p.locator('.homebar').count()) === 0, closed);
    await shot(p, 'locked');
    const buttons = () => p.evaluate(() => ['unlock', 'words'].map((id) => Math.round(document.getElementById(id)!.getBoundingClientRect().top)).join());
    const before = await buttons();
    await knows(false);
    await p.locator('#unlock').click();
    check('lock: it does not open for anybody else, and says so on the screen without moving a button', (await until(async () => /^폰이 본인인지 확인하지 못했습니다\. 다시 하거나 24개 단어로 여세요\.$/.test(await text(p, '#why')))) && (await p.locator('#unlock:not([disabled])').count()) === 1 && (await buttons()) === before, `${await text(p, '#why')} ${before} ${await buttons()}`);
    await knows(true);
    await p.locator('#unlock').click();
    await p.locator('.qr svg').waitFor();
    check('lock: for its owner it opens, and leads to where the link had led', (await keeps()).open === null, (await text(p)).slice(0, 80));
    await goBack(p);
    await home(p);
    check('lock: the money is there', /50/.test(await total(p)), await total(p));

    // Left lying open, with another app in front of it.
    await awayFor(p, 4);
    await pause(400);
    const still = await p.locator('.homebar').count();
    await awayFor(p, 6);
    await p.locator('#unlock').waitFor();
    check('lock: after a short look elsewhere it is still open, after more than five minutes it is not', still === 1);

    // Off again, everything is as it was. And where the passkey is gone, the words open it.
    await p.locator('#unlock').click();
    await home(p);
    await p.locator('[data-do=settings]').click();
    await knows(false);
    await theSwitch.click();
    const stays = await until(async () => /끄지 않았습니다\. 잠금은 그대로입니다/.test(await text(p, '#toast')));
    check('lock: whoever has picked up the open phone does not get it off', stays && (await theSwitch.getAttribute('aria-checked')) === 'true' && (await keeps()).open === null, await text(p, '#toast'));
    await knows(true);
    await theSwitch.click();
    const off = await until(async () => (await theSwitch.getAttribute('aria-checked')) === 'false');
    const without = await keeps();
    check('lock: taken off, the key is kept as before, and the passkey stays, for a new phone may need it that has got everything from this one', off && without.open === key && without.locked === null && (await passkeys()) === 1, `${await passkeys()} passkeys`);
    // Not in the same breath: that would be a finger that has hit the switch twice.
    await pause(700);
    await theSwitch.click();
    await p.locator('.sheet #lock').click();
    await p.locator('.sheet').waitFor({ state: 'detached' });
    await forget();
    await p.reload();
    await p.locator('#unlock').waitFor();
    // The browser says that it finds none, and the person presses "Cancel".
    await knows(false);
    await p.locator('#unlock').click();
    await until(async () => /24개 단어로 여세요/.test(await text(p, '#why')));
    await p.locator('#words').click();
    await p.locator('textarea#words').fill(words.join(' '));
    await p.locator('#go').click();
    const said = await until(async () => /계좌를 되찾았습니다\. 잠금은 꺼졌으니 설정에서 다시 켜세요/.test(await text(p, '#toast')));
    await home(p);
    const last = await keeps();
    check('lock: with the passkey gone the 24 words open the account, no lock is left that nobody can open, and that is said', said && last.open === key && last.locked === null && /50/.test(await total(p)), await total(p));

    // Nobody has to find the lock in the settings: right after the words it is offered, before the first money comes.
    const r = await stage.phone(newOne());
    await fingerOn(r);
    await open(r);
    const toOffer = async () => {
      await r.locator('[data-do=deposit]').first().click();
      await proveWords(r);
      await r.locator('#lock').waitFor();
    };
    await toOffer();
    const offered = await text(r);
    await shot(r, 'lock-offered');
    await r.locator('#later').click();
    await r.locator('.qr svg').waitFor();
    check('lock: it is offered right after the 24 words, and whoever wants it later goes on to the deposit, with the key as it was', /이 계좌를 잠글까요\?.*잠그지 않으면 이 폰을 든 사람은 누구나 돈을 보고 쓸 수 있습니다/.test(offered) && (await keptIn(r)).open !== null, offered);
    await goBack(r);
    await home(r);
    await r.evaluate("localStorage.removeItem('words-checked-v1')");
    await toOffer();
    await r.locator('#lock').click();
    await r.locator('.qr svg').waitFor();
    const now = await keptIn(r);
    check('lock: one press there puts it on, and the deposit comes next all the same', now.open === null && now.many === 1 && /이제부터 잠깁니다/.test(await text(r, '#toast')), JSON.stringify([now.open === null, now.many]));

    // This phone finds out that it cannot do it only when it has made a passkey, and somebody tries again.
    const q = await stage.phone(newOne({ holds: [['USDT', '50']] }));
    const other = await fingerOn(q, false);
    await open(q);
    await home(q);
    await wordsNoted(q);
    await q.locator('[data-do=settings]').click();
    await q.locator('[data-do=lock]').click();
    const tries: string[] = [];
    for (let i = 0; i < 2; i++) {
      await q.locator('.sheet #lock:not([disabled])').click();
      tries.push((await until(async () => /이 브라우저로는 지문이나 얼굴로 잠글 수 없습니다/.test(await text(q, '#toast')))) ? 'said' : await text(q, '#toast'));
      await q.locator('.sheet #lock:not([disabled])').waitFor();
    }
    const [none, seen] = [await until(async () => (await other.passkeys()) === 0), await keptIn(q)];
    check('lock: a phone that cannot do it says so, and no passkey is left behind, however often somebody tries', tries.join() === 'said,said' && none && seen.open !== null && seen.locked === null, `${tries.join()} | ${await other.passkeys()} passkeys`);
  },

  async 'a locked door, and what stands before and behind it'() {
    if (!inChromium) return;
    const p = await stage.phone(newOne({ holds: [['USDT', '50']] }));
    const { knows } = await fingerOn(p);
    await open(p);
    await home(p);
    const { open: first } = await keptIn(p);
    const door = () => p.locator('#unlock').waitFor();
    await wordsNoted(p);
    await lockIt(p);

    // A link leads somewhere, and the door is opened with the words.
    await p.goto(`${web}?screen=records`);
    await door();
    await p.locator('#words').click();
    await p.locator('textarea#words').fill(wordsOf(first).split(' ').join('\n'));
    await p.locator('#go').click();
    await p.locator('h1', { hasText: '거래 내역' }).waitFor();
    check('locked door: opened with the words it leads to where the link had led, and the address is a plain one again', new URL(p.url()).search === '', p.url());
    await goBack(p);
    await home(p);

    // Practice has no door. The way out of it leads to one.
    await lockIt(p);
    await p.locator('[data-do=practice]').click();
    await home(p);
    await p.reload();
    await home(p);
    const pretend = await text(p);
    await p.locator('[data-do=settings]').click();
    const named = (await p.locator('[data-do=open]').count()) ? await text(p, '[data-do=open]') : '';
    await p.locator('[data-do=practice]').click();
    await door();
    check('locked door: practice is open to everybody, and whoever leaves it stands before the locked account, not before an offer of a new one', /연습/.test(pretend) && /잠긴 계좌 열기/.test(named) && /^AnomaEASY 계좌가 잠겨 있습니다/.test(await text(p)), `${pretend.slice(0, 80)} | ${named} | ${await text(p)}`);
    await p.locator('#unlock').click();
    await home(p);
    check('locked door: behind it is the money', /50/.test(await total(p)), await total(p));

    // The phone does not know whoever stands there.
    await p.reload();
    await door();
    const early = await p.locator('#other').isVisible();
    await knows(false);
    await p.locator('#unlock').click();
    await p.locator('#other').waitFor();
    await shot(p, 'locked-refused');
    await p.locator('#other').click();
    await p.locator('#open').click();
    await notNow(p);
    await home(p);
    const { open: second, many } = await keptIn(p);
    check('locked door: whoever cannot open it finds a way past it to another account, and the locked one stays', !early && many === 1 && second !== null && second !== first, `${many}`);

    // That one gets a lock of its own.
    await knows(true);
    await wordsNoted(p);
    await p.locator('[data-do=settings]').click();
    await p.locator('[data-do=beside]').waitFor();
    await lockIt(p);
    const both = await keptIn(p);
    check('two locks: each account has its own, and no key lies open', both.open === null && both.many === 2 && [first, second].every((key) => !both.all.includes(key!.slice(2))), both.all.replace(/0x[0-9a-f]+/g, '0x…').slice(0, 200));
    await p.locator('[data-do=beside]').click();
    await p.locator('#home').click();
    await home(p);
    const after = await keptIn(p);
    check('two locks: the other account opens with the finger, and stays locked', /50/.test(await total(p)) && after.open === null && after.many === 2, await total(p));

    // Another window of the same browser stands before the door, and here the lock is taken off.
    const q = await p.context().newPage();
    await q.goto(web);
    await q.locator('#unlock').waitFor();
    await p.locator('[data-do=settings]').click();
    await p.locator('[data-do=lock]').click();
    check('two windows: with the lock taken off in one of them, the other one opens by itself', await until(async () => (await q.locator('.homebar').count()) === 1), await text(q));
    await q.close();

    // Something is on its way, and the phone lies somewhere for longer than five minutes.
    const slow = newOne({ stages: Array(8).fill('proofGeneration') });
    const r = await stage.phone(slow);
    await fingerOn(r);
    await open(r);
    await home(r);
    await wordsNoted(r);
    await lockIt(r);
    await goBack(r);
    await price(r, 'buy', 'PEPE', '5');
    await r.locator('#approve').click();
    await until(() => slow.submitted.length === 1);
    await awayFor(r, 6);
    await r.locator('#unlock').waitFor();
    const covered = await text(r);
    await until(() => slow.submitted.every((x) => x.end), 60_000);
    await pause(2500);
    const quiet = `${await text(r)} ${await text(r, '#toast')}`;
    await r.locator('#unlock').click();
    await r.locator('.gotten').waitFor();
    check('locked door: it closes also while something is on its way, which goes on behind it, says nothing of itself there, and is shown to whoever opens it', !/PEPE|USDT/.test(covered + quiet) && /PEPE 샀습니다/.test(await text(r)), `${quiet} | ${(await text(r)).slice(0, 80)}`);
  },

  async 'two accounts on one phone'() {
    // Somebody may have seen the 24 words: a new account, and the money of the old one moved over.
    const ID = 6262;
    const p = await stage.phone(newOne());
    await open(p, `${web}?screen=create${signedIn(ID)}`);
    const first = await accountOf(p);
    await until(() => store.user(ID).account?.payAddress === first);
    await manage(p);
    await p.locator('[data-do=second]').click();
    check('another account: the words of the present one are asked for first, but nobody is forced', /24개 단어부터 확인/.test(await text(p, '.sheet')) && (await p.locator('.sheet #second').count()) === 1, await text(p, '.sheet'));
    await p.locator('.sheet #second').click();
    await notNow(p);
    await home(p);
    const second = await accountOf(p);
    check('another account: a new one is open, and the bot watches it', second !== first && (await until(() => store.user(ID).account!.payAddress === second)), `${first.slice(0, 10)} → ${second.slice(0, 10)}`);
    const paidIn = store.user(ID).account!.depositAddress;
    await p.locator('[data-do=settings]').click();
    // Two accounts whose addresses mean nothing to anybody: when each was open tells them apart.
    await p.locator('[data-do=other]').waitFor();
    const lies = await text(p, '#others');
    check('another account: it stands in the settings with the day it was open last', lies.includes(`${first.slice(0, 4)}…${first.slice(-4)}`) && /마지막으로 연 날: 오늘|마지막으로 연 날: \d+월 \d+일/.test(lies), lies);
    await p.locator('[data-do=other]').click();
    await p.locator('#yes').waitFor();
    const asks = await text(p);
    check('another account: opened again, it asks which of the two the bot is to watch, and names both', /다른 계좌를 열었습니다/.test(await text(p, '#toast')) && /한 번에 한 계좌만/.test(asks) && [first, second].every((x) => asks.includes(shortAddress(x))) && store.user(ID).account!.payAddress === second, asks.slice(0, 220));
    await shot(p, 'other-open');
    await p.locator('#no').click();
    await home(p);
    await p.locator('[data-do=settings]').click();
    await p.locator('[data-do=other]').waitFor();
    const marked = await text(p, '#others');
    check('another account: after a no, the settings say which of them the bot watches', marked.includes(`${second.slice(0, 4)}…${second.slice(-4)}`) && /봇이 지켜봄/.test(marked) && (await p.locator('[data-do=watch]').getAttribute('aria-checked')) === 'false', marked);
    await p.locator('[data-do=watch]').click();
    await p.locator('#use').click();
    await typeDigits(p);
    await p.locator('[data-do=settings], [data-do=manage]').first().waitFor();
    await goBack(p);
    await home(p);
    check('another account: opened again, it is the same as before, and after a yes the bot watches it', (await accountOf(p)) === first && store.user(ID).account!.payAddress === first);

    // The money goes over. Nobody has to copy an address for that, or could take the public one by mistake.
    await p.locator('[data-do=send]').click();
    const mine = p.locator('[data-do=to]');
    await mine.waitFor();
    const offered = await text(p, '#places');
    check('two accounts: the other one is offered as the place to send to, by itself', (await mine.count()) === 1 && /^이 폰의 내 다른 계좌 /.test(offered) && offered.includes(second.slice(-4)), offered);
    await shot(p, 'send-mine');
    await p.locator('#to').fill('0x1');
    check('two accounts: and is out of the way as soon as an address is typed', (await mine.count()) === 0);
    // Copied from its deposit screen, as somebody would who knows no other address of it: everybody can see what arrives there.
    await p.locator('#to').fill(paidIn.toLowerCase());
    const public_ = await text(p, '#kind');
    await shot(p, 'send-mine-public');
    await mine.click();
    await p.locator('#amount').waitFor();
    check('two accounts: the public address of the other one is known as such, and one press leads to its hidden one', /^내 다른 계좌의 입금 주소입니다 .*누구나 볼 수 있습니다.* 이 폰의 내 다른 계좌 /.test(public_) && !/거래소/.test(public_) && (await text(p)).includes(`${second.slice(0, 4)}…${second.slice(-4)}`), public_);
    await goBack(p);
    await p.locator('#to').fill('');

    // Inside Telegram the camera can read an address, so nobody has to type one off another screen. For a browser see 'an address that the camera reads'.
    if (inPages) return check('two accounts, in the browser: no button for a camera that is not there', !(await p.locator('#scan').isVisible()));
    await p.locator('#scan').click();
    const hint = await p.evaluate(() => (window as any).__telegram.scanning);
    /** Holds a code in front of the camera. */
    const seen = async (code: string) => (await p.evaluate((x: string) => (window as any).__telegram.show(x), code), p.locator('#to').inputValue());
    const there = `0x${'1'.repeat(40)}`;
    const read = [await seen(`ethereum:${there}@56`), await p.locator('#next').isEnabled(), await p.evaluate(() => (window as any).__telegram.scanning === undefined)].join();
    // Closed by hand instead: an older Telegram says nothing of it, and its script believes that the camera is still on.
    await p.evaluate(() => { (window as any).__telegram.scanning = 'still on'; });
    await p.locator('#scan').click();
    const again = await p.evaluate(() => (window as any).__telegram.scanning);
    check('send: the camera comes on again after somebody has closed it by hand', again === hint, String(again));
    await seen('');
    await p.locator('#to').fill(there);
    check('send: a code that the camera sees is read, the address stands in the field, and the camera is off', /^받는 주소의 QR 코드/.test(hint) && hint.length <= 64 && read === `${there},true,true`, `${hint} | ${read}`);
    await p.locator('#scan').click();
    await seen(`ethereum:${there}@1`);
    check('send: a code that names another chain is not taken for an address here', (await p.locator('#next').isDisabled()) && /^다른 네트워크의 주소입니다/.test(await text(p, '#kind')), await text(p, '#kind'));
    await p.locator('#to').fill('');
    await mine.click();
    await p.locator('[data-key="5"]').click();
    await p.locator('#see').click();
    await p.locator('#go:not([disabled])').waitFor();
    const before = await text(p);
    await p.locator('[data-do=whole]').click();
    const whole = await text(p, '#whole');
    check('two accounts: the last look says that it goes to my own account, and one press shows the whole address', /이 폰의 내 다른 계좌/.test(before) && !/보낸 기록이 없습니다/.test(before) && before.replace(/\s/g, '').includes(endsOf(second)) && whole === second, before.slice(0, 200));
    await p.locator('#go').click();
    await p.getByText('보냈습니다').first().waitFor();
    await p.locator('#done').click();
    await home(p);
    await settled(p);
    await p.locator('[data-do=send]').click();
    await mine.first().waitFor();
    check('two accounts: money went to my own account, which still stands there only once', (await mine.count()) === 1 && !/전에 보낸 곳/.test(await text(p, '#places')), await text(p, '#places'));
    await goBack(p);
    await home(p);
    await p.locator('[data-do=records]').click();
    await listed(p);
    check('two accounts: the list of records says that the bot can make it as well, because it watches this one', /봇도 보기 전용 열쇠로 같은 목록/.test(await text(p)), (await text(p)).slice(0, 160));
    await goBack(p);
    await home(p);

    // One of the two is taken off the phone. The other one is not out of sight then: it opens.
    await manage(p);
    await p.locator('[data-do=remove]').click();
    await p.locator('.sheet #check').click();
    await proveWords(p);
    await p.locator('.sheet #forget').waitFor();
    const leaves = await text(p, '.sheet');
    check('two accounts: before one is taken off the phone, it says which one, what is in it, and that the bot goes on watching it', leaves.includes(`${first.slice(0, 4)}…${first.slice(-4)}`) && /지금 들어 있는 돈 \$48\.95/.test(leaves) && /계속 지켜봅니다/.test(leaves), leaves);
    await p.locator('.sheet #forget').click();
    await p.locator('#no').waitFor();
    check('two accounts: when one is taken off the phone, the other one opens', /다른 계좌를 열었습니다/.test(await text(p, '#toast')), (await text(p)).slice(0, 90));
    await p.locator('#no').click();
    await home(p);
    check('two accounts: and it is the right one, and after a no the bot watches what it watched before', (await accountOf(p)) === second && (await shows(p, '$59.00')) && store.user(ID).account!.payAddress === first && !/다른 계좌/.test(await notices(p)));
    await p.locator('[data-do=settings]').click();
    await p.locator('[data-do=manage]').waitFor();
    await pause(500);
    check('two accounts: the one that was taken off is nowhere on this phone', !(await text(p)).includes(first.slice(-4)) && (await p.locator('[data-do=other]').count()) === 0);
    // This account is not watched. So the next one is not, either, before the person has said so.
    await manage(p);
    await p.locator('[data-do=second]').click();
    const tells = await text(p, '.sheet');
    await p.locator('.sheet #second').click();
    await notNow(p);
    await home(p);
    await pause(700);
    check('another account: whoever has said no to the bot is not watched with the next account, either', !/봇/.test(tells) && store.user(ID).account!.payAddress === first && /봇이 다른 계좌를 보고 있습니다/.test(await notices(p)), `${tells.slice(-120)} -> ${await notices(p)}`);
  },

  async 'the key in Telegram\'s own storage'() {
    const ID = 8181;
    const at = `${web}?screen=create${signedIn(ID, 'ko', '9.0')}`;
    const world = newOne();
    const t = await stage.phone(world);
    /** From the next opening on, Telegram's storage behaves like this. */
    const now = (telegram: object) => t.context().addInitScript({ content: `window.__walk.telegram = ${JSON.stringify(telegram)}` });
    await visit(t, at);
    await t.locator('#open').click();
    await t.locator('#show').waitFor();
    const { browser, secure } = await keyIn(t);
    check('telegram: the key lies in the phone\'s secure storage and nowhere else', secure !== null && browser === null && /열쇠는 이 폰에 있고, 이 봇으로만 꺼낼 수 있습니다/.test(await text(t)), await text(t));
    check('telegram: the bot is told the address that this key opens, and watches no other', (await until(() => !!store.user(ID).account)) && store.user(ID).account!.depositAddress === addressesOf(secure).open, String(store.user(ID).account?.depositAddress));
    await now({ secure: 'silent' });
    await visit(t, at);
    await t.locator('.warnmark').waitFor();
    check('a storage that gives no answer: said so, and no new account is offered over the old one', /지금 응답이 없습니다/.test(await text(t)) && (await t.locator('#open, #fresh').count()) === 0, (await text(t)).slice(0, 150));
    await shot(t, 'silent');
    // Neither does the bot. Then nobody can say whether there ever was one, and the person may.
    world.away = true;
    await visit(t, at);
    await t.locator('#fresh').click();
    await t.locator('#open').waitFor();
    check('neither the storage nor the bot answers: whoever says that they are new here gets to the beginning', /계좌 만들기 .*이미 계좌가 있습니다/.test(await text(t, '.foot')) && (await keyIn(t)).browser === null, await text(t, '.foot'));
    world.away = false;
    await now({ secure: 'withheld' });
    /** What Telegram kept for the app is asleep until the person lets it wake. */
    const installAgain = () => t.evaluate(() => sessionStorage.clear());
    /** From this moment on, while the app is open. */
    const storage = (how?: string) => t.evaluate((x?: string) => void ((window as any).__walk.telegram.secure = x), how);
    await installAgain();
    await visit(t, at);
    await t.locator('#wake').click();
    check('the app was installed again: when Telegram does not give the key back, it says so, and the 24 words are a way', (await until(async () => /텔레그램이 열쇠를 돌려주지 않았습니다/.test(await text(t, '#toast')))) && (await t.locator('#restore').count()) === 1, await text(t));
    await now({ secure: 'asleep' });
    await storage('asleep');
    await t.locator('#wake').click();
    await t.locator('.stampmark').waitFor();
    check('the app was installed again: Telegram brings the key back', /되찾았습니다/.test(await text(t)) && (await keyIn(t)).secure === secure);
    await t.locator('#home').click();
    await home(t);
    check('the app was installed again: the same account as before', (await accountOf(t)) === store.user(ID).account!.payAddress);

    // Another account was put aside there before. It comes back as well, once the person says so.
    const before = store.user(ID).account!.payAddress;
    await manage(t);
    await t.locator('[data-do=second]').click();
    await t.locator('.sheet #second').click();
    await t.locator('#show').waitFor();
    await installAgain();
    await visit(t, at);
    await t.locator('#wake').click();
    await t.locator('.stampmark').waitFor();
    await t.locator('#home').click();
    await home(t);
    await t.locator('[data-do=settings]').click();
    await t.locator('[data-do=wake]').waitFor();
    const hidden = await t.locator('[data-do=other]').count();
    await storage('withheld');
    await t.locator('[data-do=wake]').click();
    check('the app was installed again: nor does it hide that the other accounts did not come back', (await until(async () => /텔레그램이 열쇠를 돌려주지 않았습니다/.test(await text(t, '#toast')))) && (await t.locator('[data-do=other]').count()) === 0, await text(t, '#toast'));
    await storage('asleep');
    await t.locator('[data-do=wake]').click();
    await t.locator('[data-do=other]').waitFor();
    check('the app was installed again: accounts that were put aside come back too', hidden === 0 && (await text(t, '[data-do=other]')).includes(shortAddress(before)), await text(t, '[data-do=other]'));

    // Now that storage falls silent while the app is open. Nobody knows then what else lies in it.
    await storage('silent');
    await t.evaluate(() => (window as any).__telegram.pressBack());
    await home(t);
    await t.locator('[data-do=settings]').click();
    await t.locator('[data-do=reread]').waitFor();
    const missing = [await text(t, '[data-do=reread]'), await t.locator('[data-do=other]').count()].join();
    await shot(t, 'settings-silent');
    await storage();
    await t.locator('[data-do=reread]').click();
    await t.locator('[data-do=other]').waitFor();
    check('a storage that falls silent later: the settings say that accounts may be missing, and one press asks again', /^이 폰에 계좌가 더 있을 수 있습니다 /.test(missing) && missing.endsWith(',0') && (await t.locator('[data-do=reread]').count()) === 0, missing);

    // An older Telegram without such storages: the browser's own has to do. A page that somebody
    // else's link has opened in some app looks just like that. So here the bot is given nothing
    // before a yes, not even a new account.
    const NEW = ID + 1;
    engine.see(NEW, 'ko');
    const older = `${web}?screen=create${signedIn(NEW, 'ko', '7.0')}`;
    const old = await stage.phone(newOne());
    await visit(old, older);
    await old.locator('#open').click();
    await old.locator('#show').waitFor();
    check('an older Telegram: the key goes where it can be kept, and the screen says where', (await keyIn(old)).browser !== null && /이 계좌는 이 브라우저에만 있습니다\. /.test(await text(old)), await text(old));
    await old.locator('#later').click();
    await home(old);
    await until(async () => /보고 있지 않습니다/.test(await notices(old)));
    check('an older Telegram: a new account is not given to the bot by itself, and the first screen says so', !store.user(NEW).account && /봇이 이 계좌를 보고 있지 않습니다/.test(await notices(old)), await notices(old));
    await old.locator('[data-do=watch]').click();
    await old.locator('#yes').waitFor();
    const question = await text(old);
    check('an older Telegram: before a yes, it says who would see the account and what, and what to do if that is somebody else', /“네”를 누르면 텔레그램 계정 T에서 이 계좌를 볼 수 있습니다\. 내 계정이 아니라면 “아니요”를 누르세요/.test(question) && /지난 거래와 보낸 돈까지, 이 계좌의 일을 전부 봅니다/.test(question), question.slice(0, 260));
    await shot(old, 'ask-watch');
    await old.locator('#no').click();
    await home(old);
    check('an older Telegram: a no leads back to the new account, and nothing asks for the bot there any more', !store.user(NEW).account && !/보고 있지 않습니다/.test(await notices(old)), await notices(old));
    await visit(old, older);
    await home(old);
    check('an older Telegram: a no is kept, and not asked again', !store.user(NEW).account && !/보고 있지 않습니다/.test(await text(old)));
    await old.locator('[data-do=settings]').click();
    await old.locator('[data-do=watch]').click();
    await old.locator('#yes').click();
    await old.locator('[data-do=watch][aria-checked=true]').waitFor();
    check('an older Telegram: whoever changes their mind finds it in the settings', store.user(NEW).account?.payAddress !== undefined && said(NEW).some((x) => /계좌가 생겼습니다/.test(x)), flat(said(NEW)).slice(0, 120));
  },

  async 'the 24 words, typed inside Telegram'() {
    // An account that comes back has a past. The bot sees all of it once it has the view-only keys, so it gets them only after a yes.
    const ID = 9292;
    const at = (query: string) => `${web}?${query}${signedIn(ID)}`;
    const world = newOne();
    const before = await stage.phone(newOne());
    await open(before);
    const words = wordsOf((await keyIn(before)).browser);
    const typed = async (p: any) => {
      await visit(p, at('screen=create'));
      await p.locator('#words').click();
      await p.locator('textarea').fill(words);
      await p.locator('#go').click();
      await p.locator('#yes').waitFor();
    };
    engine.see(ID, 'ko');
    const p = await stage.phone(world);
    await visit(p, at('screen=create'));
    await p.locator('#open').waitFor();
    check('telegram: what the bot gets of a new account stands beside the button that opens one', /볼 수만 있고 돈은 못 쓰는 열쇠/.test(await text(p)), (await text(p)).slice(-220));
    await typed(p);
    check('telegram: the 24 words bring the account back, and the bot is told only after a yes', /^계좌를 되찾았습니다$/.test(await text(p, '#toast')) && /^봇이 이 계좌를 지켜보게 할까요\?/.test(await text(p)) && /텔레그램 계정 T에서 이 계좌를 볼 수 있습니다/.test(await text(p)) && !store.user(ID).account && said(ID).length === 0 && !world.requests.some((r) => r.includes('viewKeys')), (await text(p)).slice(0, 200));
    await shot(p, 'back-ask');
    await p.locator('#no').click();
    await home(p);
    check('telegram: after a no the account is open and the bot knows nothing of it', !store.user(ID).account && !world.requests.some((r) => r.includes('viewKeys')) && !/보고 있지 않습니다/.test(await text(p)));
    const q = await stage.phone(newOne());
    await typed(q);
    await q.locator('#yes').click();
    await home(q);
    const chat = sent.filter((m) => m.to === ID).at(-1);
    check('telegram: after a yes the bot watches it, and sends nobody to words that they have just typed', Boolean(store.user(ID).account) && /이제부터 이 계좌를 지켜봅니다/.test(chat?.text ?? '') && !chat!.links.some((x) => x.includes('screen=backup')), flat(chat?.text ?? '').slice(0, 120));
    check('telegram: and the settings say so', await (async () => {
      await q.locator('[data-do=settings]').click();
      return (await q.locator('[data-do=watch][aria-checked=true]').count()) === 1;
    })());
  },

  async 'a link from somebody else'() {
    // Anybody can send a link that carries their own sign-in. Opened in a browser, nothing that is
    // done there may reach the sender: no account, no words, not even that somebody was there.
    const EVIL = 9191;
    engine.see(EVIL, 'ko');
    const link = (query: string) => `${web}?${query}${signedIn(EVIL)}`;
    const [mine, fresh, back] = [newOne(), newOne(), newOne()];
    const p = await stage.phone(mine, { telegram: 'none' });
    await open(p);
    const words = wordsOf((await keyIn(p)).browser);
    await visit(p, link(''));
    await home(p);
    await pause(500);
    check('somebody else\'s link: a wallet that is open in this browser stays a wallet without a bot', !/봇/.test(await text(p)) && /다른 누구에게도|24개 단어/.test(await text(p)), (await text(p)).slice(0, 120));
    check('somebody else\'s link: their sign-in is gone from the address, so nobody passes it on', !(await p.evaluate(() => location.href)).includes('tgWebAppData'));
    const q = await stage.phone(fresh, { telegram: 'none' });
    await visit(q, link('screen=create'));
    await q.locator('#open').click();
    await q.locator('#show').waitFor();
    check('somebody else\'s link: a new account opened there has nobody watching it, and no bot is spoken of', !/봇/.test(await text(q)) && /이 계좌는 이 브라우저에만 있습니다/.test(await text(q)), await text(q));
    const r = await stage.phone(back, { telegram: 'none' });
    await visit(r, link('screen=create'));
    await r.locator('#words').click();
    await r.locator('textarea').fill(words);
    await r.locator('#go').click();
    await r.locator('.stampmark').waitFor();
    await r.locator('#home').click();
    await home(r);
    await pause(500);
    check('somebody else\'s link: words typed there stay there, too', !store.user(EVIL).account && said(EVIL).length === 0);
    check('somebody else\'s link: not one request went to their bot', [mine, fresh, back].every((w) => w.requests.length > 0 && !w.requests.some((x) => /\/api\/|tgWebAppData|user%22|init-data/i.test(x))), [mine, fresh, back].flatMap((w) => w.requests.filter((x) => /\/api\//.test(x))).slice(0, 2).join(' '));

    // A stranger's bot has this very page behind its own button. Telegram keeps the drawers of each
    // bot apart, so what lies there comes from that bot, and what is laid there goes to it.
    const foreign = newOne();
    const g = await stage.phone(foreign);
    await g.context().addInitScript((drawer: string) => void (location.protocol === 'http:' && localStorage.setItem('telegram-secure', drawer)), JSON.stringify({ 'seed-v1': (await keyIn(p)).browser }));
    await visit(g, `${web}?screen=deposit${signedIn(9393, 'ko', '9.1', 'a stranger:TOKEN')}`);
    await g.locator('#shut').waitFor();
    await pause(500);
    check('opened by a stranger\'s bot: said so, and there is nothing to press but "close"', /다른 봇이 연 화면/.test(await text(g)) && (await g.locator('#app button').count()) === 1 && !foreign.requests.some((x) => x.includes('galileo')), await text(g));
    await g.locator('#shut').click();
    check('opened by a stranger\'s bot: the page closes, and the bot has never met this person', (await g.evaluate(() => (window as any).__telegram.closed)) === 1 && !store.has(9393));
    // The browser notes the bot's no by itself. It was wanted.
    foreign.errors.splice(0, Infinity, ...foreign.errors.filter((e) => !/ 401 /.test(e)));

    // Another page has put the wallet inside itself.
    const f = await stage.phone(newOne());
    await f.setContent(`<iframe src="${web}" style="width:390px;height:700px"></iframe>`);
    const inside = f.frameLocator('iframe');
    await inside.locator('#alone').waitFor();
    check('inside a foreign page: nothing of the wallet can be pressed', /다른 페이지 안에/.test(await inside.locator('#app').innerText()) && (await inside.locator('#open').count()) === 0);
  },
};

/** One whole life of an account on a phone that is set up like this, with every screen of it measured on the way. */
async function everyScreen(as: string, look: Look, world = newOne()): Promise<any> {
  const p = await stage.phone(world, look);
  // Its phone can ask who is there, so that the app offers a lock.
  await p.addInitScript(() => void Object.assign(((globalThis as any).PublicKeyCredential ??= {}), { isUserVerifyingPlatformAuthenticatorAvailable: async () => true }));
  const see = async (name: string) => {
    await p.evaluate(WIDEST);
    await shot(p, `${as}-${name}`);
  };
  const press = (what: string) =>
    p.locator(what).first().click().catch(async (e: Error) => {
      throw new Error(`${e.message} ${as}: ${(await text(p)).slice(0, 300)}`);
    });
  /** Opens a sheet, looks at it and closes it again. */
  const sheet = async (what: string, name: string) => {
    await press(what);
    await p.locator('.sheet').waitFor();
    await see(name);
    await press('#closesheet');
    await p.locator('.over').waitFor({ state: 'detached' });
  };
  await visit(p);
  await p.locator('#open').waitFor();
  await see('welcome');
  await press('#open');
  await p.locator('#show').waitFor();
  await see('words-covered');
  await proveWords(p, async (what) => {
    if (what !== '#show') await see(what === '#wrote' ? 'words' : 'question');
    await press(what);
  });
  await p.locator('#lock').waitFor();
  await see('lock-offered');
  await press('#later');
  await p.locator('.qr svg').waitFor();
  await see('words-right');
  await press('#back');
  await home(p);
  await p.locator('[data-do=offer]').first().waitFor();
  await see('home');
  await sheet('[data-do=coin]', 'coin');
  await sheet('[data-do=offer]', 'offer');
  await sheet('[data-do=offers]', 'offers');
  await press('[data-do=cover]');
  await see('covered');
  await throughOthers(p);
  await p.locator('.purse .front').waitFor({ state: 'hidden' });
  await see('others');
  await press('#versus .naked .apart');
  await see('others-ordinary');
  await press('#versus .apart:not(:disabled)');
  await sheet('[data-do=answer]', 'answer');
  await press('#eyes [data-at="0"]');
  // As long as the card turns, a press for the eye on it could land beside it.
  await p.locator('.purse .back').waitFor({ state: 'hidden' });
  await press('[data-do=cover]');

  await press('[data-do=buy]');
  await p.locator('#amount').waitFor();
  await see('buy-empty');
  await sheet('#pick', 'coins');
  await press('#pick');
  await p.locator('#find').fill('zzz');
  await see('coins-nothing');
  await press('#closesheet');
  await p.locator('.over').waitFor({ state: 'detached' });
  await choose(p, 'PEPE');
  for (const k of '999') await press(`[data-key="${k}"]`);
  await see('buy-too-much');
  for (let i = 0; i < 2; i++) await press('[data-key="del"]');
  await see('buy');
  // For a second or two, or longer, there is no price yet.
  const say = await heldBack(p, '**/swap/bsc/quote?*');
  await press('#see');
  await p.locator('#approve[data-busy]').waitFor();
  await see('review-waiting');
  say();
  await p.locator('#approve:not([disabled])').waitFor();
  await p.locator('[data-do=explain]').waitFor();
  await see('review');
  await sheet('[data-do=explain]', 'judgement');
  world.stages = Array(12).fill('proofGeneration');
  await press('#approve');
  await p.locator('.making').waitFor();
  await see('under-way');
  await p.locator('.gotten ~ .twice').waitFor({ timeout: 60_000 });
  await see('receipt');
  await press('.twice .naked .apart');
  await see('receipt-ordinary');
  await press('#done');
  await home(p);

  await press('[data-do=send]');
  // The longest of the red sentences that can stand below the field.
  await p.locator('#to').fill(`ethereum:0x${'1'.repeat(40)}@1`);
  await p.locator('.hint').waitFor();
  await see('send-elsewhere');
  await p.locator('#to').fill('0x1111111111111111111111111111111111111111');
  await see('send-to');
  await press('#next');
  await press('[data-key="2"]');
  await see('send-amount');
  await press('#see');
  await p.locator('#go:not([disabled])').waitFor();
  await see('send-check');
  await press('#go');
  await p.locator('#done').waitFor({ timeout: 60_000 });
  await see('sent');
  await press('#done');
  await home(p);

  await press('[data-do=deposit]');
  await p.locator('.qr svg').waitFor();
  await see('deposit');
  // With a new address in use there are two to choose from.
  await press('[data-do=address]');
  await press('.sheet #new');
  await p.locator('.over').waitFor({ state: 'detached' });
  await sheet('[data-do=address]', 'addresses');
  await press('#back');
  await press('[data-do=records]');
  await listed(p);
  await see('records');
  await sheet('#list [data-do=record]', 'record');
  await press('#back');
  await press('[data-do=settings]');
  await p.locator('[data-do=account]').waitFor();
  await p.locator('[data-do=lock]').waitFor();
  await see('settings');
  await sheet('[data-do=lock]', 'lock');
  await sheet('[data-do=account]', 'address');
  await press('[data-do=manage]');
  await p.locator('[data-do=second]').waitFor();
  await see('manage');
  await sheet('[data-do=second]', 'another-account');
  await sheet('[data-do=remove]', 'remove');
  // Locked, and open again.
  const kept = await p.evaluate(`((seed) => (localStorage.setItem('locked-v1', JSON.stringify([{ v: 1, of: 'abcd', id: '0x01', salt: '0x02', iv: '0x03', box: '0x04' }])), localStorage.removeItem('seed-v1'), seed))(localStorage.getItem('seed-v1'))`);
  await visit(p);
  await p.locator('#unlock').waitFor();
  await see('locked');
  // The way past it, once it did not open.
  await p.evaluate(() => Object.defineProperty(navigator, 'credentials', { configurable: true, value: { get: () => Promise.reject(new DOMException('The operation was not allowed.', 'NotAllowedError')) } }));
  await press('#unlock');
  await p.locator('#other:not([disabled])').waitFor();
  await see('locked-refused');
  await p.evaluate(`(localStorage.setItem('seed-v1', '${kept}'), localStorage.removeItem('locked-v1'))`);
  await visit(p);
  await home(p);
  // BNB going out, as what it is called.
  const q = await stage.phone(newOne({ holds: [['WBNB', '0.5'], ['USDT', '50'], ['PEPE', '2311904000']] }), look);
  await open(q);
  await home(q);
  await q.locator('[data-do=send]').click();
  await q.locator('#to').fill(`0x${'1'.repeat(40)}`);
  await q.locator('#next').click();
  await choose(q, 'WBNB');
  await q.locator('.chip').nth(1).click();
  await q.locator('#see').click();
  await q.locator('#go:not([disabled])').waitFor();
  await q.evaluate(WIDEST);
  await shot(q, `${as}-send-bnb`);
  // A receipt with as many figures on its small line as there can be.
  await q.goto(web);
  await home(q);
  await q.locator('[data-do=sell]').first().click();
  await choose(q, 'PEPE');
  await q.locator('.chip').last().click();
  await q.locator('#see').click();
  await q.locator('#approve:not([disabled])').waitFor();
  await q.locator('#approve').click();
  await q.locator('.gotten ~ .twice').waitFor({ timeout: 60_000 });
  await q.evaluate(WIDEST);
  await shot(q, `${as}-receipt-sale`);
  return p;
}

/** What only Telegram itself can do for a page: a storage for keys, a frame, and the sign-in of a Mini App. */
const INSIDE = ['a part of the app that does not load', 'on a computer', 'the keyboard inside Telegram', 'the key in Telegram\'s own storage', 'the 24 words, typed inside Telegram', 'a link from somebody else'];
/** What can begin in the chat in both ways: inside Telegram, and in the phone's browser. */
const FROM_THE_CHAT = [
  'an account that the bot does not look into', 'a no to a bot that looks already',
  'things that go wrong', 'money that somebody has only invented', 'a phone whose clock is wrong', 'who pays the one fee of a deposit address', 'with a stranger\'s eyes', 'a step that a stranger could tie to me',
  'every screen: small, dark and in English', 'other windows, and other ways to look at it', 'orders from the chat', 'an order that is no good any more', 'one order, and never two of it', 'practice inside Telegram', 'practice where no real price comes',
  'how many taps the first trade takes', 'a second phone', 'over my own limit', 'what is set on the phone, at the bot', 'two accounts on one phone', 'being told when others have come',
];
const unlisted = Object.entries(acts).filter(([name, act]) => String(act).includes('signedIn(') !== [...INSIDE, ...FROM_THE_CHAT].includes(name)).map(([name]) => name);
if (unlisted.length) throw new Error(`INSIDE or FROM_THE_CHAT has to name just the acts that open the app from the chat. Look at: ${unlisted.join('; ')}`);

await perform(inPages ? 'part of walk:money' : 'walk:money', inPages ? Object.fromEntries(Object.entries(acts).filter(([name]) => FROM_THE_CHAT.includes(name))) : acts, worlds, stage.close, { anew: stage.anew, after: (all) => {
  const [fees, usable] = (['fees', 'usable'] as const).map((k) => worlds.filter((w) => !w.insists).reduce((n, w) => n + w.asked[k], 0));
  check('no question about a fee held anything that AnomaPay could have carried out', usable === 0 && (fees > 0 || !all), `${fees} questions looked at`);
  const kept = worlds.flatMap((w) => [...w.keys].map((key) => ({ key, sent: w.requests })));
  const told = kept.filter(({ key, sent }) => seeOnlyOf(key).every((x) => sent.some((r) => r.includes(x))));
  const leaks = kept.flatMap(({ key, sent }) => Object.entries(secretsOf(key)).filter(([, forms]) => forms.some((form) => sent.some((r) => r.includes(form)))).map(([name]) => name));
  const looked = worlds.reduce((n, w) => n + w.requests.length, 0);
  check('no request of any phone, to whomever, held its key, its signing keys or its words', (kept.length > 0 || !all) && leaks.length === 0, leaks.join(', ') || `${looked} requests of ${kept.length} accounts searched`);
  // Not every act has a bot in it.
  if (all) check('and the search does find what was sent: the view-only keys that the bot is given', told.length > 0, `${told.length} accounts`);
  return ` | requests handed to the stand-in: ${worlds.reduce((n, w) => n + w.submitted.length, 0)}`;
} });
