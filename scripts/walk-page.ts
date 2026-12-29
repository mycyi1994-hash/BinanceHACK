// Walks the finished web page in a real browser, the way a visitor would: reading it, trading with
// pretend money in its chat, looking oneself up, changing the language, and going on to the app
// next door. It serves docs/ at the path GitHub Pages uses, so what is walked is what gets
// published, with its locks (Content-Security-Policy) in place.
//   npm run site:build && npm run walk:page     prints one line per check; exits 1 if any fails
//   npm run walk:page -- --shots DIR            also saves pictures
// Prices, the chain's counter and AnomaPay's servers are stand-ins: see scripts/walk/stage.ts.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname } from 'node:path';
import { type Bot, fewOthers, page, today } from '../site/src/page.js';
import { ORDER_LIFETIME_MS } from '../src/bot/records.js';
import { TRIED } from '../src/bot/texts.js';
import { findToken } from '../src/core/config.js';
import { textOf } from '../src/core/html.js';
import { PAST_NODE, RECORD_NODES } from '../src/core/nodes.js';
import { TOPICS } from '../src/core/questions.js';
import { heard, listen, listenAhead } from './walk/heard.js';
import { WIDEST, check, drawn, measure, pause, perform, shot, text, until } from './walk/report.js';
import { COARSE, type Known, type Look, ROOT, type World, chain, newWorld, openBrowser, poolOf } from './walk/stage.js';
import { inChromium, inFirefox, inWebkit } from './walk/windows.js';

const PORT = 5205;
const PATH = '/BinanceHACK/';
const HOME = `http://localhost:${PORT}${PATH}`;
const TYPES: Record<string, string> = { '.html': 'text/html; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.vtt': 'text/vtt' };
/** The published page as it would be built if site/index.html said the bot's server is on, or off. */
function asIf(html: string, on: boolean): string {
  const [, is, link] = /<meta name="bot" content="(yes|no)" data-link="([^"]+)"/.exec(html)!;
  const written = page('en', { on: is === 'yes', link });
  if (!html.includes(written)) throw new Error('docs/index.html does not hold the page this code writes. Build it first: npm run site:build');
  return html.replace(`name="bot" content="${is}"`, `name="bot" content="${on ? 'yes' : 'no'}"`).replace(written, () => page('en', { on, link } satisfies Bot));
}
const server = createServer((req, res) => {
  const [, state, path] = /^(on\/|off\/)?(.*)$/.exec(new URL(req.url!, HOME).pathname.slice(PATH.length))!;
  const file = `${ROOT}/docs/${path}${path === '' || path.endsWith('/') ? 'index.html' : ''}`;
  if (!req.url!.startsWith(PATH) || !existsSync(file)) return void res.writeHead(404).end();
  const body = readFileSync(file);
  res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(state && !path ? asIf(String(body), state === 'on/') : body);
});
await new Promise<void>((ok) => server.listen(PORT, ok));

const browser = await openBrowser(COARSE);
const worlds: World[] = [];
/** With plain spaces, whatever holds the words together. */
const plain = (x: string) => x.replace(/\s+/g, ' ').trim();
/** What the page says of the others as long as nobody has counted them today: the numbers of the day it was written. In one word, for a page puts a space between two boxes. */
const inOne = (x: string) => x.replace(/\s/g, '');
const [OF_THEN, FEW_THEN] = [today('en'), fewOthers('en')].map((html) => inOne(textOf(html)));
const saysThen = async (p: any): Promise<boolean> => inOne(await text(p, '#today')) === OF_THEN && inOne(await text(p, '#few')) === FEW_THEN;
/** Lies behind another tab until somebody looks at it. Then `look()`, and `leave()` once they are gone again. */
const behindATab = (p: any): Promise<void> =>
  p.addInitScript(() => {
    let behind = true;
    Object.defineProperty(document, 'hidden', { get: () => behind });
    const turn = (to: boolean) => () => document.dispatchEvent(new Event(((behind = to), 'visibilitychange')));
    Object.assign(window, { look: turn(false), leave: turn(true) });
  });
/** A visitor's browser window, and every host it talks to. `outside`: how the world there differs from the usual one. */
async function visitor(o: Look, outside: Partial<World> = {}): Promise<{ p: any; hosts: Set<string>; world: World }> {
  const world = newWorld(outside);
  worlds.push(world);
  const p = await browser.window({ width: 1440, height: 900, ...o }, world);
  const hosts = new Set<string>();
  p.on('request', (r: any) => /^http/.test(r.url()) && hosts.add(new URL(r.url()).host));
  return { p, hosts, world };
}
/** Until the bot has said hello. */
async function arrive(p: any, at = HOME): Promise<void> {
  await p.goto(at);
  await p.locator('#log .keys').first().waitFor();
}
/**
 * How the app has come into this window: the parts of it that were asked for late, because neither its page nor its first small program had
 * named them, the ones that were sent for more than once, and how far things have jumped by themselves.
 */
const opening = (p: any): Promise<{ late: string[]; twice: string[]; jumps: number[] }> =>
  p.evaluate(`new Promise((ok) => {
    const parts = performance.getEntriesByType('resource').filter((r) => r.name.includes('/app/assets/'));
    const first = parts.find((r) => r.name.includes('/index-')).responseEnd;
    // The first program has asked for the letters. What it has asked for beside them left at the same moment, and in WebKit all of it may leave a little later.
    const early = Math.max(...parts.filter((r) => r.name.endsWith('.woff2') && r.initiatorType === 'link').map((r) => r.startTime));
    const nameOf = (r) => r.name.split('/').pop().replace(/-[\\w-]{8}\\./, '.');
    const late = parts.filter((r) => (/[.](js|css)$/.test(r.name) ? r.startTime >= first + ${inWebkit ? 60 : 0} : r.initiatorType !== 'link' && r.startTime > early + ${inWebkit ? 60 : 5})).map(nameOf);
    const twice = parts.filter((r, i) => parts.findIndex((x) => x.name === r.name) !== i).map(nameOf);
    new PerformanceObserver((l) => ok({ late, twice, jumps: l.getEntries().filter((e) => !e.hadRecentInput && e.value > 0.01).map((e) => e.value) })).observe({ type: 'layout-shift', buffered: true });
    setTimeout(() => ok({ late, twice, jumps: [] }), 500);
  })`);
/** Goes down the whole page, one window after the other, and measures each. */
async function down(p: any, name: string): Promise<void> {
  await p.evaluate(() => (document.documentElement.style.scrollBehavior = 'auto'));
  for (let i = 0, last = -1; ; i++) {
    const at = await p.evaluate((n: number) => (scrollTo(0, n * innerHeight * 0.8), scrollY), i);
    if (at === last) break;
    last = at;
    await shot(p, `${name}-${String(i).padStart(2, '0')}`, false);
  }
  await p.evaluate(() => scrollTo(0, 0));
}
/** The way into the app. Once the bot is hosted, the way to the bot stands before it. */
const wallet = (p: any) => p.locator('.ways a[href="./app/"]').first();
const wide = (p: any): Promise<number> => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
/** How far below the upper edge of the window something stands. */
const top = (p: any, sel: string): Promise<number> => p.locator(sel).first().evaluate((e: Element) => Math.round(e.getBoundingClientRect().top));
/** Below the bar, which stays at the top. */
const underBar = (p: any, sel: string): Promise<boolean> => until(async () => Math.abs((await top(p, sel)) - 56) < 4);
/** Is all of it inside the window of the chat? */
const inLog = (p: any, sel: string): Promise<boolean> =>
  p.locator(sel).last().evaluate((e: Element) => {
    const [box, log] = [e.getBoundingClientRect(), document.getElementById('log')!.getBoundingClientRect()];
    return box.top >= log.top && box.bottom <= log.bottom;
  });
/** Types a line into the chat. */
const type = async (p: any, words: string): Promise<void> => {
  await p.locator('#line').fill(words);
  await p.locator('#line').press('Enter');
};
/**
 * Presses a button in the chat once it stands still. A message slides in with its buttons, and in the first quarter of a second a press
 * lands beside them. No person is that quick, but a walk is, and on a slow machine it then waited for a trade that nobody had approved.
 */
async function press(button: any): Promise<void> {
  const place = (): Promise<number> => button.evaluate((e: Element) => Math.round(e.getBoundingClientRect().top));
  for (let was = await place(), still = 0; still < 3; ) {
    await pause(60);
    const now = await place();
    still = now === was ? still + 1 : 0;
    was = now;
  }
  await button.click();
}
/** What the chat said last. */
const last = (p: any): Promise<string> => text(p, '#log .msg >> nth=-1');
/** Practice: the button that lets others put in as much, and what is said of an order once they have. */
const JOIN = /^Let\s10\sothers\sput\sin\sas\smuch$/;
const JOINED = /and 10 others had put in as much since: Hard to link to you\./;

/** Somebody with an ordinary wallet, an address that nobody uses, and the one where everybody's money in AnomaPay lies. */
const SOMEBODY = `0x${'a1'.repeat(20)}`;
const NOBODY = `0x${'c3'.repeat(20)}`;
const PROGRAM = `0x${'b2'.repeat(20)}`;
const POT = chain.forwarderAddress.toLowerCase();
const KNOWN: Record<string, Known> = {
  [SOMEBODY]: {
    holds: [['USDT', '215'], ['PEPE', '2500000'], ['BNB', '1.5'], ['TSLAB', '2'], ['XAN', '900'], ['FLOKI', '1000']], sent: 1284,
    deeds: [{ ago: 2, gave: ['USDT', '25'], got: ['TSLAB', '0.0591'] }, { ago: 26, gave: ['PEPE', '1000000'], got: ['BNB', '0.0045'] }, { ago: 50, gave: ['USDT', '300'] }, { ago: 75, got: ['USDT', '500'] }, { ago: 8_000, got: ['BNB', '1'] }, { ago: 9_000, got: ['XAN', '900'] }],
  },
  [PROGRAM]: { holds: [['USDT', '5']], deeds: [] },
  [POT]: { holds: [['USDT', '1800'], ['NVDAB', '3'], ['XAN', '30000']], deeds: [{ ago: 5, gave: ['USDT', '77'], got: ['XAN', '555'] }] },
};

/** Runs in the page: headings of which one short word is left over for a line of its own, and names in a slip of paper that take two lines. */
const leftOver = (): string[] => {
  const linesOf = (e: Element): Array<{ top: number; width: number; words: string[] }> => {
    const lines: Array<{ top: number; width: number; words: string[] }> = [];
    for (const walk = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); walk.nextNode(); )
      for (const m of (walk.currentNode as Text).data.matchAll(/\S+/g)) {
        const range = document.createRange();
        range.setStart(walk.currentNode, m.index);
        range.setEnd(walk.currentNode, m.index + m[0].length);
        const { top, width, height } = range.getBoundingClientRect();
        const line = lines.at(-1);
        if (!width) continue;
        if (line && Math.abs(line.top - top) < height / 2) (line.words.push(m[0]), (line.width += width));
        else lines.push({ top, width, words: [m[0]] });
      }
    return lines;
  };
  const out: string[] = [];
  const said = (lines: Array<{ words: string[] }>) => lines.map((l) => l.words.join(' ')).join(' / ');
  for (const e of document.querySelectorAll('h1, h2:not(:has(> span)), h2 > span, h3, dt, summary, .else')) {
    const lines = linesOf(e);
    if (lines.length > 1 && lines.at(-1)!.words.length === 1 && lines.at(-1)!.width < 0.45 * Math.max(...lines.map((l) => l.width))) out.push(`one word is left over, ${said(lines)}`);
  }
  for (const e of document.querySelectorAll('.kv > :first-child')) if (getComputedStyle(e.parentElement!).flexDirection === 'row' && linesOf(e).length > 1) out.push(`a name on two lines, ${said(linesOf(e))}`);
  return out;
};

const acts: Record<string, () => Promise<void>> = {
  async 'reading the page'() {
    const file = readFileSync(`${ROOT}/docs/index.html`, 'utf8');
    check('the file itself holds the whole English page, for link previews and slow connections', /Everyone sees the trade\./.test(file) && /What it cannot hide/.test(file) && /og:image" content="https:\/\//.test(file));
    const { p, hosts } = await visitor({ lang: 'en' });
    // Whoever opens many pages at once has this one lie behind another tab for a while.
    await behindATab(p);
    await arrive(p);
    check('first screen: what it is, and the bot already talking in practice', /Everyone sees the trade\./.test(await text(p, 'h1')) && /Practice is on/.test(await text(p, '#log')), (await text(p, '#log')).slice(0, 90));
    // Of the claim's own word and of the trader on the record: how much is still open, in percent.
    const open = (): Promise<number[]> => p.evaluate(() => [getComputedStyle(document.querySelector('h1 .secret')!, '::after'), getComputedStyle(document.querySelector('#slips .same ~ .apart .bar')!)].map((s) => Number(/(\d[\d.]*)%/.exec(s.clipPath)?.[1] ?? 0)));
    const apart: number[] = [];
    await pause(3_500);
    const waits = (await open()).join();
    await p.evaluate('look()');
    const closed = await until(async () => {
      const [word, trader] = await open();
      apart.push(Math.abs(word - trader));
      return !word && !trader;
    });
    check('first screen: once somebody looks at it, the word that nobody sees goes under the glass, and in the same moment the trader on the record', waits === '100,100' && closed && Math.max(...apart) < 25, `${waits} open before, then at most ${Math.round(Math.max(...apart))}% apart`);
    check('no wallet in this browser: nothing is said about one', !(await p.locator('#have').isVisible()));
    await until(async () => /just now/.test(await text(p, '#today')));
    const said = await p.locator('#today .sums').getAttribute('aria-label');
    check('how many others have put in as much comes from the chain, for five sums', /^On BNB Chain right now 32 \$1 14 \$2 14 \$5 14 \$10 0 \$25 .*just now\. AnomaPay holds 1,840 USDT, and other coins as well\./.test(await text(p, '#today')) && plain(said) === '1 USDT: 32 people. 2 USDT: 14 people. 5 USDT: 14 people. 10 USDT: 14 people. 25 USDT: nobody', `${await text(p, '#today')} | ${said}`);
    for (const img of await p.locator('img').all()) {
      await img.scrollIntoViewIfNeeded();
      await drawn(img);
    }
    const shown = await p.evaluate(() => [...document.images].map((i) => `${i.currentSrc.split('/').at(-1)} ${i.naturalWidth}`));
    check('each of the four steps shows its piece of the app', shown.join() === 'en-open.webp 680,en-deposit.webp 680,en-approve.webp 680,en-others.webp 680', shown.join(', '));
    check('the limits name how few others there are, in the number of now', /young\. In the last 4 weeks 32 people put in 1 USDT or more, only 14 of them as much as 10 USDT\. /.test(await text(p, '.limits')), await text(p, '#few'));
    // The page says that this test runs whenever the code changes, and links to it.
    const proof: string[] = await p.locator('.proof p:last-child a').evaluateAll((all: HTMLAnchorElement[]) => all.map((a) => a.href.replace(/^.*BinanceHACK\//, '')));
    const runs = readFileSync(`${ROOT}/.github/workflows/checks.yml`, 'utf8');
    check('"Do not take our word for it" leads to the test and to its runs, and it does run on every change', proof.join() === 'blob/HEAD/scripts/prove-server.ts,actions/workflows/checks.yml' && existsSync(`${ROOT}/scripts/prove-server.ts`) && /^on:\s*\n\s+push:/m.test(runs) && /npm run prove:server/.test(runs), proof.join(' '));
    // What an intruder could do lies folded. The card that names it leads there, and so does a link from somewhere else.
    const unfolds = (q: any): Promise<boolean> => until(() => q.locator('#broken').evaluate((e: HTMLDetailsElement) => {
      const { top, bottom } = e.querySelector('dl')!.getBoundingClientRect();
      return e.open && top > 56 && bottom < innerHeight;
    }), 4_000);
    const folded = await p.locator('#broken').evaluate((e: HTMLDetailsElement) => !e.open);
    await p.locator('.proof a[href="#broken"]').click();
    const below = await unfolds(p);
    const { p: sent } = await visitor({ lang: 'ko', width: 390, height: 844 });
    await arrive(sent, `${HOME}?lang=ko#broken`);
    check('"below" opens what an intruder could still do, which lies folded until then, and a link from outside to it does so, too', folded && below && (await unfolds(sent)) && /They could read your balance, but not pay\./.test(await text(p, '#broken')), `${folded} ${below} ${await sent.locator('#broken').evaluate((e: HTMLElement) => [scrollY, e.getBoundingClientRect().top, innerHeight].map(Math.round).join())}`);
    const rows = await p.evaluate(() => [...document.querySelectorAll('.questions .split > :last-child > *')].map((e) => (e.tagName === 'H3' ? e.textContent : (e as HTMLDetailsElement).open ? '+' : '-')).join(' '));
    check('the questions stand in groups, each below a line that says what it is about, and only the first answer lies open', rows === 'The bot + - - - - - Trading - - - - Safety - - - - - Not here? - -', rows);
    const dead = await p.evaluate(() => [...document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')].filter((a) => !document.querySelector(a.hash)).map((a) => a.hash));
    check('the links in the menu lead somewhere', dead.length === 0, dead.join(' '));
    const allowed = [new URL(HOME).host, 'api.dexscreener.com', 'bsc.rpc.sentio.xyz', 'bsc.api.pocket.network'];
    check('the page talks to the price source and the public nodes, and to nobody else', [...hosts].every((h) => allowed.includes(h)), [...hosts].join(' '));
  },

  async 'locks and lights out'() {
    // A window of its own that is not looked at for errors: here they are wanted.
    for (const place of ['', 'app/']) {
      const p = await browser.window({ lang: 'en' }, newWorld());
      await p.goto(HOME + place);
      const refused = await p.evaluate(
        () =>
          new Promise<string>((ok) => {
            document.addEventListener('securitypolicyviolation', (e) => ok(`${e.effectiveDirective} ${e.blockedURI}`), { once: true });
            void fetch('https://example.com/').catch(() => setTimeout(() => ok('nothing held it back'), 1000));
          }),
      );
      check(`${place || 'the page'}: a question to a foreign server is held back by the page's own locks`, refused === 'connect-src https://example.com/', refused);
      await p.context().close();
    }
    const dark = await browser.window({ lang: 'ko', script: false });
    await dark.goto(HOME);
    check('without JavaScript: the whole page can be read, and the chat says what it needs', /Everyone sees the trade/.test(await text(dark, 'h1')) && /needs JavaScript.*자바스크립트/.test(await text(dark, '#log')) && (await dark.locator('.questions details').count()) === 15, await text(dark, '#log'));
    // Safari before iOS 16.4 understands not a line of the page's program, and shows no word of what stands there for browsers without one.
    const old = await browser.window({ lang: 'en' }, newWorld());
    await old.route(/\/assets\/index-[^/]+\.js$/, (r: any) => r.fulfill({ contentType: 'text/javascript', body: 'const (' }));
    await old.goto(HOME);
    const before = await old.locator('#log .late').first().isVisible();
    // It comes after twelve seconds. Nobody waits for them here.
    for (const q of [old, dark]) await q.evaluate(() => document.getAnimations().forEach((a) => a.finish()));
    check('where the browser cannot read the program: the chat says after a while why it is empty', !before && (await old.locator('#log .late').first().isVisible()) && /iOS 16\.4 or later.*iOS 16\.4 이상/.test(await text(old, '#log')), await text(old, '#log'));
    check('without JavaScript: that is not said there as well', !(await dark.locator('#log .late').first().isVisible()));
    await dark.locator('.say-it [popovertarget=shelf]').click();
    check('without JavaScript: the list of all that can be traded still opens', (await dark.locator('#shelf [data-coin]').filter({ visible: true }).count()) === 31);
    await dark.goto(`${HOME}app/`);
    // With a single one of these in it, a program means nothing to Safari before iOS 16.4: not one line of it runs.
    const unread = readdirSync(`${ROOT}/docs/app/assets`).filter((f) => f.endsWith('.js') && /\(\?<[=!]/.test(readFileSync(`${ROOT}/docs/app/assets/${f}`, 'utf8')));
    check('the app holds nothing that an iPhone of some years ago could not even read', unread.length === 0, unread.join(' '));
    check('without JavaScript: the app says so at once, and nothing else', /^This app makes your keys.*자바스크립트가 필요합니다/.test(await text(dark)) && !/longer than usual/.test(await text(dark)), await text(dark));
  },

  async 'a count that is not of today'() {
    const WEEK = 7 * 86_400_000;
    // A node may stand still for days. It goes on answering, with what was so then.
    const { p: still, world: old } = await visitor({ lang: 'en' }, { now: () => Date.now() - WEEK });
    await arrive(still);
    const asked = () => old.requests.filter((r) => r.includes('sentio')).length;
    await until(async () => asked() > 5);
    await pause(3_000);
    check('a node that has stood still for a week: what it says is not called the count of right now', asked() > 5 && (await saysThen(still)), await text(still, '#today'));

    // Somebody leaves the page open behind another tab, and comes back a week later.
    let ahead = 0;
    const { p, world } = await visitor({ lang: 'en' }, { now: () => Date.now() + ahead });
    await behindATab(p);
    await p.clock.install();
    await arrive(p);
    await p.evaluate('look()');
    const [now, ofNow] = [() => text(p, '#today'), async () => /^On BNB Chain right now .*just now/.test(await text(p, '#today'))];
    const first = await until(ofNow);
    // Who put the money in may be told a little later than how much it was. By then that has been looked at, too.
    await p.clock.fastForward(20_000);
    await p.evaluate('leave()');
    ahead = WEEK;
    await p.clock.fastForward(WEEK);
    const [quiet, before] = [world.requests.length, await now()];
    let go!: () => void;
    world.late = [['eth_call', new Promise<void>((ok) => (go = ok))]];
    await p.evaluate('look()');
    const [back, now_] = [await saysThen(p), await now()];
    go();
    check('a page that was left open for a week: whoever comes back does not find the count of then called the one of right now', first && /right now/.test(before) && back, now_);
    check('and others are counted again at once, not at the next turn of the clock', (await until(ofNow)) && world.requests.length > quiet, await now());

    // Six people put money in again and again, 32 times in four weeks. The one node that knows who it was takes its time.
    const { p: early, world: slow } = await visitor({ lang: 'en' });
    slow.crowd = { ...slow.crowd, people: 3 };
    let answer!: () => void;
    slow.late = [['eth_getlogs', new Promise<void>((ok) => (answer = ok))]];
    await behindATab(early);
    await arrive(early);
    // By then the page has counted, and has waited for that node as long as it waits for it.
    const counted = await until(() => slow.requests.some((r) => /eth_getLogs/.test(r)), 30_000);
    await pause(7_500);
    const stays = await saysThen(early);
    answer();
    const [ofADollar, few] = [async () => (/^On BNB Chain right now (\d+) \$1/.exec(await text(early, '#today')) ?? [])[1], () => text(early, '#few')];
    // Where that node was silent too often in a row, the page leaves it alone for a minute, and then asks for the rest.
    const told = await until(async () => (await ofADollar()) !== undefined, 80_000);
    check('as long as nobody tells who put money in, the numbers of that one day stay, and are called so. Once it is told, the page puts it right by itself', counted && stays && told && (await ofADollar()) === '6' && /6 people/.test(await few()), `${stays ? 'as then' : 'not as then'}, and later ${await ofADollar()}: ${await few()}`);
    // Whoever marks a number to copy it looks away for a moment. What stands there is counted again, and is the same.
    const marked = (): Promise<string> => early.evaluate('String(getSelection())');
    await early.evaluate("getSelection().selectAllChildren(document.querySelector('#today .pace'))");
    const mine = await marked();
    await early.evaluate('leave(), look()');
    check('and what somebody has marked there stays marked when the others are counted again and are as many as before', mine.length > 20 && (await marked()) === mine, `${mine} -> ${await marked()}`);
  },

  async 'when nothing outside answers'() {
    const { p } = await visitor({ lang: 'en', dark: true, calm: true }, { down: true });
    await arrive(p);
    check('no prices yet: none are called live', (await text(p, '#prices')) === 'pretend money', await text(p, '#prices'));
    await p.locator('#chips button').first().click();
    await p.locator('.keys .go').waitFor();
    check('the price source is silent: it says that these are example prices, over the chat and in it', (await text(p, '#prices')) === 'example prices, pretend money' && (await p.locator('#log .aside', { hasText: 'example prices' }).count()) === 1);
    check('no chain node answers: the chart says from which day its numbers are', (await saysThen(p)) && /^On BNB Chain in December 2026 .* up to December \d+, 2026\. AnomaPay held /.test(await text(p, '#today')), await text(p, '#today'));
    await press(p.locator('#log .keys button', { hasText: JOIN }));
    check('no chain node answers: with ten others in between the bot finds the order well hidden all the same', await until(async () => JOINED.test(await last(p))), await last(p));
    const slider = p.locator('#others');
    await slider.scrollIntoViewIfNeeded();
    await p.waitForTimeout(900);
    check('as little movement as possible: the slider does not walk by itself, the page does not glide', (await slider.inputValue()) === '6' && (await p.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)) === 'auto');
    check('and the limits name how few others there were, in the number of that day', (await saysThen(p)) && /^In the 4 weeks up to December /.test(await text(p, '#few')), await text(p, '#few'));
    check('dark: the page follows the device', await p.evaluate(() => document.documentElement.dataset.theme === 'dark' && getComputedStyle(document.body).backgroundColor !== 'rgb(255, 255, 255)'));
    for (const img of await p.locator('img').all()) {
      await img.scrollIntoViewIfNeeded();
      await drawn(img);
    }
    const night: string[] = await p.evaluate(() => [...document.images].map((i) => i.currentSrc.split('/').at(-1)!));
    check('dark: the pieces of the app are dark too', night.length === 4 && night.every((name) => /^en-\w+-dark\.webp$/.test(name)), night.join(' '));
    // The page's program is held up: somebody who reads Korean must not be shown English for a blink, nor an empty page for ever.
    const slow = await browser.window({ lang: 'ko', calm: true });
    await slow.route('**/assets/*.js', (r: any) => r.abort());
    await slow.goto(HOME, { waitUntil: 'commit' });
    await slow.locator('h1').waitFor({ state: 'attached' });
    const seen = () => slow.evaluate(() => getComputedStyle(document.getElementById('page')!).visibility);
    const first = await seen();
    check('Korean: nothing English is shown while the Korean page is on its way, and the page if it never comes', first === 'hidden' && (await until(async () => (await seen()) === 'visible', 6_000)), first);
  },

  async 'with the bot switched on, and off'() {
    const { p } = await visitor({ lang: 'en' });
    const ways = async () => (await p.locator('.hero .ways a').evaluateAll((all: HTMLAnchorElement[]) => all.map((a) => `${a.innerText} ${a.getAttribute('href')}`))).map(plain).join(' | ');
    for (const lang of ['en', 'ko'] as const) {
      await arrive(p, `${HOME}on/?lang=${lang}`);
      const on = await ways();
      const bar = async () => plain(await p.locator('#bar a.later').evaluate((a: HTMLAnchorElement) => `${a.textContent} ${a.getAttribute('href')}`));
      const barOn = await bar();
      check(`${lang}, on: Telegram comes first, the app second, and nothing says that the server is off`, /^(Open in Telegram|텔레그램에서 열기) https:\/\/t\.me\/\w+\?start=practice \| (Open the app|앱 열기) \.\/app\/ \|/.test(on) && (await p.locator('.hero .note').count()) === 0, on);
      await arrive(p, `${HOME}off/?lang=${lang}`);
      const off = await ways();
      check(`${lang}, off: the app comes first, and it says that the server is off`, /^(Open the app|앱 열기) /.test(off) && !/t\.me/.test(off) && (await p.locator('.hero .note').count()) === 1, off);
      const barOff = await bar();
      await type(p, lang === 'en' ? 'Are you live on Telegram?' : '지금 텔레그램에서 되나요?');
      const live = lang === 'en' ? /Does it really work\? I am not in Telegram yet\. This chat on the web page runs my real code, with pretend money\./ : /정말 되는 건가요\? 텔레그램에는 아직 열지 않았습니다\./;
      check(`${lang}, off: asked whether it is live, the bot says that it is not, too, and what was done with real money`, (await until(async () => live.test(await last(p)))) && (await last(p)).includes(TRIED[lang]), await last(p));
      check(`${lang}: the bar at the top leads to the same place, on and off`, /^(Open in Telegram|텔레그램에서 열기) https:\/\/t\.me\/\w+\?start=practice$/.test(barOn) && /^(Open the app|앱 열기) \.\/app\/$/.test(barOff), `${barOn}, ${barOff}`);
    }
  },

  async 'trading in the chat'() {
    const { p } = await visitor({ lang: 'en' });
    await arrive(p);
    await p.locator('#chips button').first().click();
    await press(p.locator('.keys .go'));
    await p.locator('#slips > .twice').nth(1).waitFor();
    const paper = await text(p, '#slips > :last-child .paper:not(.naked)');
    check('a practice trade: a slip comes out with the trade and without the trader', /Paid 10 USDT Got 2,500,000 PEPE Trader/.test(paper) && !/0x/.test(paper), paper);
    // The slip has come all the way out.
    await p.waitForTimeout(1_200);
    await shot(p, 'traded');
    await until(async () => /Your practice trades/.test(await text(p, '#whose')));
    const [naked, hidden] = [await text(p, '.answer.naked .paper'), await text(p, '.answer.hidden .paper')];
    check('looked up: an ordinary bot would show this very trade, the balance and the result', /10 USDT → 2,500,000 PEPE/.test(naked) && /89\.97 USDT/.test(naked), naked);
    check('looked up: here only that money went into AnomaPay', /100 USDT into AnomaPay/.test(hidden) && !/PEPE/.test(hidden) && (await p.locator('.answer.hidden .bar').count()) === 3, hidden);

    const before = await p.locator('#log .msg').count();
    await p.locator('#chips .special').click();
    await p.locator('#log .msg').nth(before).waitFor();
    // What can be read without a tap, as somebody would who looks at the phone in passing.
    const open = () => p.locator('#log .msg').last().evaluate((e: HTMLElement) => {
      const seen = e.cloneNode(true) as HTMLElement;
      for (const veil of seen.querySelectorAll('.veil')) veil.remove();
      return seen.textContent!.replace(/\s+/g, ' ');
    });
    const alert = await open();
    check('the price falls: the bot speaks first, sells nothing by itself, and which coin it is lies under a cover', /A coin is down/.test(alert) && /Nothing is sold until you approve/.test(alert) && /I cover coins and amounts/.test(alert) && !/pepe|usdt/i.test(alert) && (await p.locator('#log .veil').count()) === 1, alert.slice(0, 160));
    // The trade is the same as before, but it is worth less now.
    const result = async () => /Profit or loss (\S+)/.exec(await text(p, '.answer.naked .paper'))?.[1] ?? '';
    check('looked up: the result there falls with the price', await until(async () => (await result()) === '−1.2%'), `${naked.slice(-22)}, then ${await result()}`);
    const tall = () => p.locator('#log .msg').last().evaluate((e: HTMLElement) => e.offsetHeight);
    const height = await tall();
    await p.locator('#log .veil').focus();
    await p.keyboard.press('Enter');
    check('one press takes the cover away, nothing else moves, and whoever goes by keyboard is there', /is down 12/.test(await open()) && (await p.locator('#log .veil').count()) === 0 && (await tall()) === height && (await p.evaluate(() => document.activeElement?.className === 'seen')), await open());

    await p.locator('#eyes [data-at="1"]').click();
    check('"Others see": that side is struck out and cannot be pressed', (await p.locator('#in.shut').count()) === 1 && (await p.locator('#log').evaluate((e: HTMLElement) => e.inert)) && /^Others do not see this\. Press to come back\.$/.test(await text(p, '#own')) && (await until(() => p.locator('#in .coins .disc > i').first().evaluate((e: Element) => getComputedStyle(e).opacity === '0'))));
    await shot(p, 'others');
    await p.locator('.say-it [popovertarget=shelf]').click();
    await p.locator('#shelf [data-coin="TSLAB"]').click();
    const asked = await until(async () => /Tesla/.test(await last(p)));
    check('a coin from the list of all opens that side again and is asked about in the chat', asked && (await p.locator('#in.shut').count()) === 0, (await last(p)).slice(0, 110));
    await type(p, 'buy 5 dollars of bnb');
    check('typed words are understood', await until(async () => /BNB/.test(await last(p)) && (await p.locator('#log .msg:last-child .go').count()) === 1), (await last(p)).slice(0, 110));
    const card = p.locator('#log .msg', { has: p.locator('.go') }).last();
    const id = await card.getAttribute('data-id');
    await type(p, 'cancel');
    check('typed "cancel": the order is closed, on its own card too', await until(async () => /Cancelled/.test(await last(p)) && /Cancelled/.test(await text(p, `#log .msg[data-id="${id}"]`))), await last(p));
    await type(p, 'buy 10 pepe pronto');
    check('a word it does not know: it asks, and makes no order', await until(async () => /Did I read that right\?/.test(await last(p))) && (await p.locator('#log .msg:last-child .go').count()) === 0, await last(p));
    await type(p, 'buy $10 WIF');
    check('a coin that is not on its list: it says of which day that list is, for it never reads a newer one', await until(async () => /is not on AnomaPay’s list of December 22, 2026, the newest I have\. It may have been added since\./.test(await last(p))), await last(p));
    await type(p, 'are you official?');
    check('a question: it is answered in the chat', await until(async () => /I am unofficial and open source/.test(await last(p))), await last(p));
    // The chat is still gliding there. What a press meets may be another button by then.
    await p.waitForTimeout(700);
    await press(p.locator('#log .msg:last-child .keys button', { hasText: 'More questions' }));
    check('and the others are a press away', await until(async () => (await p.locator('#log .msg:last-child .keys button').count()) === TOPICS.length + 1), await last(p));
    await type(p, `look at this! https://dexscreener.com/bsc/${poolOf(findToken(chain, 'PEPE')!.address)}`);
    check('a pasted link to a chart: it knows which coin is behind it, and asks how much', await until(async () => /Pepe \(PEPE\).*How much would you like to spend\?/.test(await last(p))), await last(p));
    await p.locator('#askbot').click();
    const asking = await until(async () => /Tap one, or just type yours/.test(await last(p)));
    await p.waitForTimeout(900);
    check('from the questions further down, one press leads to the bot itself', asking && (await p.locator('#log .msg:last-child .keys button').first().evaluate((b: Element) => b.getBoundingClientRect().top > 0 && b.getBoundingClientRect().bottom < innerHeight)), await last(p));
    const secret = 'abandon ability able about above absent absorb abstract absurd abuse access accident';
    await type(p, secret);
    check('an account\'s secret words are taken out of the chat at once', await until(async () => /I deleted your message/.test(await last(p))) && !(await text(p, '#log')).includes('abandon'), (await last(p)).slice(0, 90));
    // Two lines in one breath: neither is lost, and the answers come in order. Both are sent from
    // within the page, because on a slow machine the first answer would be there before the second line.
    const lines = p.locator('#log .m:not(.typing)');
    const already = await lines.count();
    await p.evaluate((words: string[]) => {
      const line = document.querySelector<HTMLInputElement>('#line')!;
      for (const word of words) {
        line.value = word;
        line.form!.requestSubmit();
      }
    }, ['limits', 'balance']);
    const spoken = async (): Promise<string[]> => (await lines.allInnerTexts()).slice(already);
    check('two lines in one breath: both are answered, one after the other', (await until(async () => (await spoken()).length === 4)) && /^limits\|balance\|.*Settings.*Cover coins and amounts: on.*\|.*USDT/s.test((await spoken()).join('|')), (await spoken()).join(' | ').replace(/\s+/g, ' '));
    await type(p, 'what others see');
    check('what others see: the answer first, then what a stranger can find', await until(async () => /What others see A stranger could easily link your last trade to you\. .* With real money, a stranger could find .*10 USDT → 2,500,000 PEPE/.test(await last(p))), await last(p));
    // By keyboard: a pressed button is replaced by the next ones, and the place is kept.
    await p.locator('#chips button').first().focus();
    await p.keyboard.press('Enter');
    await until(async () => (await spoken()).length === 8);
    check('by keyboard: after an answer one is still at the same place', await p.evaluate(() => document.activeElement?.parentElement?.id === 'chips'));

    // Another language in the middle of it: what was done stays done.
    await p.locator('#others').fill('4');
    await p.locator('#lang').click();
    await p.locator('#log .keys').first().waitFor();
    check('another language: the own trade is still there, on the slip and when looked up', (await until(async () => /방금 하신 연습 거래/.test(await text(p, '#whose')))) && /낸 것 10 USDT 받은 것 2,500,000 PEPE/.test(await text(p, '#slips > :last-child .paper:not(.naked)')) && !/방금/.test(await text(p, '#slips > :last-child .paper:not(.naked)')), await text(p, '#slips > :last-child .paper:not(.naked)'));
    check('another language: the slider stands where it was, and says the same', (await p.locator('#others').inputValue()) === '4' && /다른 5명이/.test(await text(p, '#since')) && (await p.locator('#crowd .all circle').count()) === 6, await text(p, '#since'));
    check('another language: by keyboard one is still at the button', await p.evaluate(() => document.activeElement?.id === 'lang'));
    // Approved, and in the same moment another language: the trade was made, so its slip has to come.
    await type(p, '비앤비 5달러 사줘');
    await p.locator('.keys .go').waitFor();
    await p.evaluate(() => {
      document.querySelector<HTMLElement>('.keys .go')!.click();
      document.getElementById('lang')!.click();
    });
    check('another language in the moment of a trade: it still gets its slip', await until(async () => /Got 0\.00\d+ BNB/.test(await text(p, '#slips > :last-child .paper:not(.naked)'))), await text(p, '#slips > :last-child .paper:not(.naked)'));
    check('and the bot greets once, after it', (await until(async () => (await p.locator('#log .keys').count()) === 1)) && (await p.locator('#log .m').count()) === 2, await text(p, '#log'));
    check('and no trade has two slips', (await p.locator('#slips .paper:not(.naked)').allInnerTexts()).join(' ').match(/0\.00\d+\sBNB/g)?.length === 1, await text(p, '#slips'));
    // More pretend money comes in, and others once more: what was traded before keeps the one slip it has.
    await type(p, 'deposit');
    await press(p.locator('#log .keys button', { hasText: '100' }).last());
    await type(p, 'buy $5 FLOKI');
    await press(p.locator('#log .keys button', { hasText: JOIN }).last());
    await until(async () => JOINED.test(await last(p)));
    check('others that come after a trade print nothing a second time', (await p.locator('#slips .paper:not(.naked)').allInnerTexts()).join(' ').match(/0\.00\d+\sBNB/g)?.length === 1 && !/FLOKI/.test(await text(p, '#slips')), await text(p, '#slips'));
    await p.locator('#again').click();
    // Under the headline about that slip there is one again, and it says that it is an example.
    const back = async () => (await p.locator('#slips > .twice').count()) === 1 && /18:42:07 ?Example/.test(await text(p, '#slips')) && /742,500 PEPE/.test(await text(p, '#slips')) && (await text(p, '#outnote')) === '';
    check('start over: a new chat and the example again', await until(async () => (await back()) && /An example/.test(await text(p, '#whose')) && (await p.locator('#log .msg').count()) === 1), await text(p, '#slips'));
  },

  async 'looking an address up'() {
    const { p, world } = await visitor({ lang: 'en' }, { known: KNOWN });
    await p.clock.install();
    await arrive(p);
    await p.locator('#tryit').click();
    await p.locator('#log .keys .go').waitFor();
    check('the example says how to get a trade of one\'s own there: one press, and the chat asks whether to buy', await until(() => p.evaluate(() => { const r = document.getElementById('try')!.getBoundingClientRect(); return r.top > -40 && r.bottom < innerHeight + 40; })), await last(p));
    const field = p.locator('#address');
    const [whose, naked, hidden, oops] = ['#whose', '.answer.naked .paper', '.answer.hidden .paper', '#oops'].map((sel) => () => text(p, sel));
    /** Who has heard of this address so far. */
    const heard = (what: string) => [...new Set(world.requests.filter((r) => r.toLowerCase().includes(what.toLowerCase())).map((r) => r.split('\n')[0]))];
    await field.fill(` ${SOMEBODY.toUpperCase().replace('0X', '0x')} `);
    await p.waitForTimeout(600);
    check('an address in the field: nobody is asked about it before the button is pressed', heard(SOMEBODY.slice(2)).length === 0 && !world.requests.some((r) => r.startsWith(PAST_NODE)), heard(SOMEBODY.slice(2)).join(' '));
    // What lies there now is known at once. The rest is held back here for a moment.
    let come!: () => void;
    const later = () => new Promise<void>((ok) => (come = ok));
    const busy = () => p.locator('#go').getAttribute('aria-busy');
    const places = (): Promise<string> => p.locator('.answer.naked .kv').evaluateAll((all: Element[]) => all.slice(0, 3).map((e) => Math.round(e.getBoundingClientRect().top + scrollY)).join());
    const HOLDS = /^Holds now 1\.5 BNB 2 Tesla 215 USDT 2,500,000 PEPE And 2 more Worth At least \$2,374\.05 /;
    world.late = [['eth_getblockbynumber', later()]];
    await p.locator('#go').click();
    await until(async () => /0xa1a1/.test(await whose()));
    const [soon, over, turning, stood] = [await naked(), await whose(), await busy(), await places()];
    check('looked up: what lies there now is told at once, the most valuable first, and what it is worth at least', HOLDS.test(soon) && / Money in Looking… Trades and payments Looking…$/.test(soon) && /What it did before is being read… This was read from BNB Chain just now\./.test(over) && turning === 'true', `${over} | ${soon}`);
    await p.waitForTimeout(1_200);
    come();
    await until(async () => /1,284/.test(await whose()));
    const drawn: number = await p.evaluate(() => document.querySelector('.answer.hidden')!.getAnimations({ subtree: true }).length);
    check('looked up: then comes the rest, and nothing moves that was there already', (await places()) === stood && drawn === 0 && (await busy()) === 'false', `${await places()} instead of ${stood}, ${drawn} moving`);
    check('looked up: the field shows what was read as the address', (await field.inputValue()) === SOMEBODY, await field.inputValue());
    check('looked up: since when it is in use, how often it was used, and where to read on', /In use since \w+ 202\d\. It has sent 1,284 transactions\. This was read from BNB Chain just now\./.test(await whose()) && (await p.locator('#whose a').getAttribute('href')) === `https://bscscan.com/address/${SOMEBODY}`, await whose());
    const all = await naked();
    check('looked up: what came in, what was traded and paid, also a sale for BNB, which is written down nowhere', HOLDS.test(all) && / Money in \S+ \d+, \d\d:\d\d 500 USDT Trades and payments .*25 USDT → 0\.0591 Tesla .*1,000,000 PEPE → 0\.0045 BNB .*300 USDT sent$/.test(all), all);
    check('next to it what would be left with AnomaEASY: that money went in, and nothing else', /Holds now Worth Money in Into AnomaPay Trades and payments$/.test(await hidden()) && (await p.locator('.answer.hidden .bar').count()) === 3, await hidden());
    /** How far below its card's upper edge each line begins, on the left and on the right. */
    const rows = (): Promise<string[]> => p.locator('.answer').evaluateAll((all: Element[]) => all.map((card) => [...card.querySelectorAll('.kv')].map((e) => Math.round(e.getBoundingClientRect().top - card.getBoundingClientRect().top)).join()));
    const [left, right] = await rows();
    check('line by line: each bar stands beside what it covers', left === right && left.split(',').length === 4, `${left} and ${right}`);
    check('one server heard of the address, and none of those that count the trades', heard(SOMEBODY.slice(2)).join() === PAST_NODE && !RECORD_NODES.some((url) => heard(SOMEBODY.slice(2)).includes(url)), heard(SOMEBODY.slice(2)).join(' '));
    await shot(p, 'looked-up');
    // Something else happens in the chat, and then the language changes: the answer stays.
    await type(p, 'balance');
    await until(async () => /100 USDT/.test(await last(p)));
    await p.locator('#lang').click();
    await p.locator('#log .keys').first().waitFor();
    check('another language: the address and what was found there are still there, in Korean', (await field.inputValue()) === SOMEBODY && /0xa1a1.*부터 쓰였습니다\. 직접 남긴 기록은 1,284건입니다/.test(await whose()) && /300 USDT 보냄/.test(await naked()), await whose());
    await p.locator('#lang').click();
    await p.locator('#log .keys').first().waitFor();

    // What is no address goes nowhere, and what looks like a secret does not stay in the field.
    const before = world.requests.length;
    const says: string[] = [];
    for (const [what, wants, stays] of [
      ['legal winner thank year wave sausage worth useful legal winner thank yellow', /secret words of a wallet.*Nothing was sent, and the field is empty again/, false],
      ['ab'.repeat(32), /as long as a private key.*Nothing was sent, and the field is empty again/, false],
      ['0x1234', /This one has 4\./, true],
      ['somebody.bnb', /does not know names/, true],
      ['4tFM'.repeat(46), /This is an AnomaPay address/, true],
      ['hello', /not an address on BNB Chain/, true],
      ['', /Paste an address first/, true],
    ] as const) {
      await field.fill(what);
      await field.press('Enter');
      const said = await oops();
      if (!wants.test(said) || (await field.inputValue()) !== (stays ? what : '') || (await field.getAttribute('aria-invalid')) !== 'true') says.push(`${what.slice(0, 12)}: ${said}`);
    }
    await field.fill('0x');
    const quiet = !(await p.locator('#oops').isVisible());
    const leaked = world.requests.slice(before).filter((r) => /legal|winner|(ab){8}|somebody\.bnb|4tFM/i.test(r) || r.startsWith(PAST_NODE));
    check('what is no address: it says what is wrong, sends nothing, and empties the field of a secret', says.length === 0 && leaked.length === 0 && quiet, [...says, ...leaked].join(' ; '));
    check('and what was found before is still there', /0xa1a1/.test(await whose()));

    // AnomaPay's own address: the sum, and no word about single trades. Those are other people's.
    await field.press('Enter');
    const wrong = await p.locator('#oops').isVisible();
    await p.locator('#pot').click();
    await until(async () => /AnomaPay’s own address/.test(await whose()));
    check('something that can be looked up: what was wrong before is not said any more', wrong && !(await p.locator('#oops').isVisible()), await oops());
    const [open, closed] = [await naked(), await hidden()];
    const two = await rows();
    check('two lines are enough there, and they stand side by side too', two[0] === two[1] && two[0].split(',').length === 2, two.join(' and '));
    check('AnomaPay\'s own address: how much lies there, and that nobody can say whose it is', /^Holds now 1,800 USDT 3 NVIDIA 30,000 XAN Money in and out Every payment, one by one$/.test(open) && /^Who owns how much now Who made which trade$/.test(closed) && (await p.locator('.answer.hidden .bar').count()) === 2, `${open} | ${closed}`);
    check('AnomaPay\'s own address: single payments are neither shown nor asked for', !/555|77/.test(open) && !heard(POT.slice(2)).includes(PAST_NODE), open);
    await field.fill(PROGRAM);
    await field.press('Enter');
    await until(async () => /0xb2b2/.test(await whose()));
    check('the address of a program: only what lies there now, and why', /This is the address of a program, a smart contract\./.test(await whose()) && /^Holds now 5 USDT Worth At least \$5(\.00)?$/.test(await naked()), `${await whose()} | ${await naked()}`);
    await field.fill(NOBODY);
    await field.press('Enter');
    await until(async () => /Nothing there yet/.test(await whose()));
    check('an address that nobody ever used: it says so, and shows the example again', /0xc3c3.*has never sent anything on BNB Chain, and holds none of AnomaPay’s coins/.test(await whose()) && /742,500 PEPE/.test(await naked()), await whose());

    await type(p, 'buy 10 pepe');
    // The new order. The one from above still waits for a yes, too.
    await press(p.locator('#log .msg:last-child .go'));
    check('a trade in the chat takes the place of what was looked up', await until(async () => /Your practice trades/.test(await whose()) && /10 USDT → 2,500,000 PEPE/.test(await naked())), `${await whose()} | ${await last(p)}`);
    await field.fill(SOMEBODY);
    await field.press('Enter');
    await until(async () => /0xa1a1/.test(await whose()));
    await type(p, 'balance');
    await until(async () => /PEPE/.test(await last(p)) && !/Practice trade/.test(await last(p)));
    await p.waitForTimeout(500);
    check('looked up after a trade: it stays, whatever else is said in the chat', /0xa1a1/.test(await whose()), await whose());

    // Answers that come late. What counts is what was asked last, and nobody waits long for prices.
    world.late = [[SOMEBODY.slice(2), later()]];
    await field.press('Enter');
    const looking = await busy();
    await field.fill(NOBODY);
    await field.press('Enter');
    await until(async () => /Nothing there yet/.test(await whose()));
    const found = await busy();
    come();
    await p.waitForTimeout(1_000);
    check('asked twice: the button turns until there is an answer, and the one to the first question comes too late', looking === 'true' && found === 'false' && /Nothing there yet/.test(await whose()) && (await busy()) === 'false', `${looking} ${found} ${await whose()}`);
    // The prices from before are old by now.
    world.late = [['/tokens/v1/bsc/', later()]];
    await p.clock.fastForward(60_000);
    await field.fill(SOMEBODY);
    await field.press('Enter');
    check('the price source does not answer: soon all the rest is told', (await until(async () => /0xa1a1/.test(await whose()), 5_000)) && /2,500,000 PEPE/.test(await naked()) && !/Worth/.test(await naked()), await naked());
    come();

    // On a small phone, where the numbers are long and the servers in trouble.
    const { p: q, world: far } = await visitor({ lang: 'ko', width: 320, height: 568 }, { known: KNOWN, forgetful: true });
    await arrive(q);
    // Whoever types there has gone there.
    await q.locator('#address').click();
    await q.locator('#address').fill(SOMEBODY);
    await q.locator('#address').press('Enter');
    await until(async () => /0xa1a1/.test(await text(q, '#whose')));
    const present = await text(q, '.answer.naked .paper');
    check('the server that knows the past is asked too much: another one tells what lies there now, and the page says so', /지난 거래는 지금 읽을 수 없습니다/.test(await text(q, '#whose')) && /^지금 가진 것 1\.5 BNB .* 모두 합쳐 \$[\d,.]+ 이상$/.test(present), present);
    // 56 pixels for the bar, and 24 to breathe.
    // The past is told now, and longer than what stood there meanwhile: the card below it stays where it is.
    const inSight = await until(async () => Math.abs((await top(q, '#find')) - 80) < 4);
    check('on a phone the keyboard goes, and the answer comes into sight', inSight && (await q.evaluate(() => document.activeElement?.id !== 'address')) && (await top(q, '#whose')) < 400, `the field at ${await top(q, '#find')}, the answer at ${await top(q, '#whose')}`);
    far.forgetful = false;
    await q.locator('#go').click();
    await until(async () => /1,284건/.test(await text(q, '#whose')));
    check('a small phone: whatever was found, nothing sticks out', (await wide(q)) <= 0, `${await wide(q)} px too wide`);
    await shot(q, 'looked-up-320');
    far.late = [[NOBODY.slice(2), later()]];
    await q.locator('#address').fill(NOBODY);
    await q.locator('#go').click();
    await q.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    come();
    await until(async () => /아직 아무것도 없습니다/.test(await text(q, '#whose')));
    await q.waitForTimeout(600);
    check('whoever has gone elsewhere in the meantime is not called back', (await q.evaluate(() => scrollY)) === 0, `${await q.evaluate(() => scrollY)} px down`);
    await q.locator('#address').fill(SOMEBODY);
    far.down = true;
    await q.locator('#go').click();
    await until(async () => /지금은 답이 없습니다/.test(await text(q, '#whose')));
    check('no server answers: it says so, and shows the way to BscScan and the example', (await q.locator('#whose a').getAttribute('href')) === `https://bscscan.com/address/${SOMEBODY}` && /742,500 PEPE/.test(await text(q, '.answer.naked .paper')), await text(q, '#whose'));
  },

  async 'a trade right after the money came in'() {
    const { p } = await visitor({ lang: 'en' });
    await arrive(p);
    const answer = p.locator('#log .msg').last();
    await type(p, 'add money');
    await press(answer.locator('button', { hasText: '+100 pretend' }));
    await type(p, 'buy 10 pepe');
    await press(answer.locator('.go'));
    await p.locator('#slips > .twice').first().waitFor();
    await type(p, 'what others see');
    // Now there is something to do better: it stands folded below the answer, and a press opens it.
    const advice = answer.locator('.fold');
    await advice.waitFor();
    const says = (await answer.innerText()).replace(/\s+/g, ' ');
    const folded = !(await advice.locator(':scope > .t').isVisible());
    const edges = () => p.locator('#log').evaluate((e: Element) => ['before', 'after'].filter((c) => e.classList.contains(c)).join());
    await p.waitForTimeout(700);
    await p.locator('#log').evaluate((e: Element) => e.scrollTo({ top: 99_999, behavior: 'instant' }));
    const atEnd = await until(async () => (await edges()) === 'before');
    await advice.locator('summary').click();
    check('unfolded, there is more below: the edge of the chat fades', atEnd && (await until(async () => (await edges()) === 'before,after')), await edges());
    check('a trade right after the money came in: the chat says that it is easy to guess, and how to hide better unfolds', folded && /could easily link your last trade to you/.test(says) && (await advice.locator(':scope > .t').isVisible()) && /Trade round amounts/.test(await advice.innerText()), says);
  },

  async 'the bot speaks first'() {
    const { p } = await visitor({ lang: 'en' });
    await arrive(p);
    const veils = () => p.locator('.notes li').evaluateAll((all: Element[]) => all.map((li) => li.querySelectorAll('.veil').length));
    const before = await veils();
    await p.locator('.notes .veil').first().click();
    const after = await veils();
    check('two of its three messages are about coins one has, and covered; a tap opens the one that was tapped', before.join() === '1,0,1' && after.join() === '0,0,1' && /Pepe \(PEPE\) is down 11\.4%/.test(await text(p, '.notes li:first-child')), `${before} then ${after}`);

    // The button that makes a coin fall. Whoever holds nothing has to buy first, and does that alone.
    const button = (q = p) => text(q, '#fall');
    const guide = (q = p) => text(q, '#guide');
    const slips = (q = p) => q.locator('#slips > .twice').count();
    check('nothing bought yet: the button names the coin and how far it falls', (await button()) === 'Make PEPE fall 12% in the chat', await button());
    // Pressed twice in one breath.
    await p.evaluate(() => (['', ''] as const).forEach(() => document.getElementById('fall')!.click()));
    await p.locator('#log .go').waitFor();
    const said = (await p.locator('#log .me').allInnerTexts()).map(plain).join('|');
    check('pressed twice, it leads to the chat and orders once; the line there says why, and nobody but the visitor can say yes', said === '/start|buy $10 PEPE' && (await underBar(p, '#in')) && /^Something has to be bought before it can fall: press “Approve”$/.test(await guide()) && (await p.waitForTimeout(2_500), await slips()) === 1, `${said}, ${await guide()}`);
    await p.locator('#fall').click();
    await p.waitForTimeout(700);
    check('pressed again while that order waits: no second one', (await p.locator('#log .me').count()) === 2 && (await p.locator('#log .go').count()) === 1, await text(p, '#log'));
    await p.locator('#lang').click();
    await p.locator('#log .go').waitFor();
    check('another language in the middle of it: the order is asked for again in Korean, and the wish is still known', /10 USDT로 페페 \(PEPE\) 구매/.test(await last(p)) && /^먼저 사야 떨어뜨려 볼 수 있습니다/.test(await guide()) && (await button()) === '채팅창에서 PEPE 12% 떨어뜨려 보기', `${await guide()} ${await last(p)}`);
    // The page and the chat are still moving there. A press on what moves away under it is none.
    await p.waitForTimeout(700);
    await press(p.locator('#log .go'));
    check('approved: the coin falls by itself, and the bot asks', (await until(async () => /산 코인이 10% 이상 내렸습니다/.test(await last(p)))) && (await slips()) === 2, await last(p));
    const lines = await p.locator('#log').locator('.msg, .me, .aside').count();
    await p.locator('#fall').click();
    await p.waitForTimeout(700);
    check('it falls once; from then on the button only leads back to the chat', (await button()) === '채팅창으로 돌아가기' && (await underBar(p, '#in')) && (await p.locator('#log').locator('.msg, .me, .aside').count()) === lines, await button());
    await p.locator('#lang').click();
    await p.locator('#log .keys').first().waitFor();
    check('another language after that: it stays so', (await button()) === 'Back to the chat', await button());

    const { p: q } = await visitor({ lang: 'en' });
    await arrive(q);
    await q.locator('#fall').click();
    await press(q.locator('#log .keys button', { hasText: 'Cancel' }));
    await until(async () => /Cancelled/.test(await last(q)));
    await q.waitForTimeout(2_500);
    check('the order is called off: nothing falls', (await q.locator('#log .aside').count()) === 0 && (await button(q)) === 'Make PEPE fall 12% in the chat', await text(q, '#log'));
    await type(q, 'buy 25 tesla');
    await press(q.locator('#log .go'));
    await until(async () => (await slips(q)) === 2);
    await q.waitForTimeout(2_500);
    check('something else bought, and nobody has asked for a fall since: nothing falls', (await q.locator('#log .aside').count()) === 0, await text(q, '#log'));
    check('that is what falls now, as soon as the button is pressed', (await until(async () => (await button(q)) === 'Make Tesla fall 12% in the chat')) && (await q.locator('#fall').click(), await until(async () => /A coin is down 10% or more/.test(await last(q)))) && (await text(q, '#log .aside')) === 'You made Tesla fall 12%, on this page only', await last(q));

    // Whoever tells the bot to say nothing when a coin falls is not promised that it does.
    const { p: r } = await visitor({ lang: 'en' });
    await arrive(r);
    await type(r, 'buy 10 pepe');
    await press(r.locator('#log .go'));
    const offers = async (q: any): Promise<string[]> => (await q.locator('#chips .special').allInnerTexts()).map(plain);
    const offered = await until(async () => (await offers(r)).join() === 'Make PEPE fall 12%');
    await type(r, 'limits');
    for (const name of ['When it falls', 'Off']) await press(r.locator('#log .msg').last().locator('button', { hasText: name }));
    check('the stop line switched off: neither the button nor a chip promises a warning', offered && (await until(async () => (await button(r)) === 'Back to the chat')) && !(await offers(r)).length, `${offered} ${await button(r)} ${await offers(r)}`);

    // Time goes by. A real price falls, and an order is left lying.
    const { p: s, world } = await visitor({ lang: 'en' });
    await s.clock.install();
    await arrive(s);
    await type(s, 'buy 25 tesla');
    await press(s.locator('#log .go'));
    await until(async () => (await offers(s)).join() === 'Make Tesla fall 12%');
    world.moved.TSLAB = 0.8;
    await s.clock.fastForward(21_000);
    check('a real price falls: the bot looks by itself and speaks up, and nobody is offered what has just happened', (await until(async () => /A coin is down 10% or more/.test(await last(s)))) && !(await offers(s)).length && (await s.locator('#log .aside').count()) === 0 && (await button(s)) === 'Make PEPE fall 12% in the chat', `${await button(s)} ${await offers(s)} ${await last(s)}`);
    await s.locator('#fall').click();
    await s.locator('#log .go').waitFor();
    await s.clock.fastForward(ORDER_LIFETIME_MS + 1_000);
    await type(s, 'balance');
    const forgotten = await until(async () => !/Approve/.test(await guide(s)));
    await s.locator('#fall').click();
    check('an order whose time is over waits for nobody: a new one comes when the button is pressed again', forgotten && (await until(async () => (await s.locator('#log .me').allInnerTexts()).filter((x: string) => plain(x) === 'buy $10 PEPE').length === 2)) && (await until(async () => /^Something has to be bought/.test(await guide(s)))), await guide(s));
    await press(s.locator('#log .go').last());
    // Bought. It will fall by itself in a moment, and somebody is faster, or just as fast.
    await s.locator('#chips .special').click({ timeout: 3_000 }).catch(() => undefined);
    await s.waitForTimeout(3_500);
    check('pressed in the moment in which it falls anyway: it falls once', (await s.locator('#log .aside').count()) === 1 && /A coin is down/.test(await last(s)), await text(s, '#log'));

    // All that can be traded, on demand.
    const coins = async () => (await r.locator('#shelf [data-coin]').evaluateAll((all: HTMLElement[]) => all.filter((b) => b.checkVisibility()).map((b) => b.dataset.coin!)));
    const none = await coins();
    await r.locator('.say-it [popovertarget=shelf]').click();
    const all = await coins();
    check('one press shows all that can be traded, as many as it says', none.length === 0 && all.includes('PEPE') && all.includes('TSLAB') && (await text(r, '#shelfhead')) === `${all.length} things to trade` && new Set(all).size === all.length, `${none.length}, then ${all.length}: ${await text(r, '#shelfhead')}`);
    await r.locator('#shelf [data-coin="XAUM"]').click();
    check('one of them is asked about in the chat, and the list is gone', (await until(async () => (await coins()).length === 0)) && (await underBar(r, '#in')) && (await until(async () => /Gold/.test(await last(r)))), await last(r));
  },

  async 'the first screen'() {
    const { p } = await visitor({ lang: 'en' });
    await arrive(p);
    const guide = (q = p) => text(q, '#guide');
    const later = async (q = p): Promise<string> => plain(await q.locator('#bar .later').evaluateAll((all: Element[]) => all.filter((e) => e.checkVisibility({ visibilityProperty: true })).map((e) => e.textContent!.trim()).join('|')));
    /** The first of the chips, if it is the one the line above them speaks of. */
    const offered = async (q = p): Promise<string[]> => (await q.locator('#chips button.now').allInnerTexts()).map(plain);
    const kinds: number[] = await p.locator('#shelf .row').evaluateAll((all: Element[]) => all.map((row) => row.querySelectorAll('[data-coin]').length));
    const all = await text(p, '.say-it [popovertarget=shelf]');
    check('the first screen says how many things there are to trade, as many as the list of them has', all === `${kinds.reduce((a, b) => a + b, 0)} memecoins, stock tokens and coins` && kinds.length === 3 && kinds.every((n) => n > 1), `${kinds.join()} | ${all}`);
    check('the line above the chips says what to try first, and that chip stands out', (await guide()) === 'Try it: press “buy $10 PEPE”' && (await offered()).join() === 'buy $10 PEPE', `${await guide()} ${await offered()}`);
    // As in the app: a press on the red line that looks out lays its page on top, and one on the black line puts it back.
    const newest = () => p.locator('#slips > .twice').last();
    const front = async () => `${await newest().getAttribute('data-at')}: ${await text(p, '#slips > .twice:last-child > .paper:nth-child(1) .apart')} | ${await text(p, '#slips > .twice:last-child > .paper:nth-child(2) .apart')}`;
    const lies = await front();
    // In a window that lies behind another one, Firefox moves nothing and hears no key.
    await p.bringToFront();
    await newest().locator('.apart:not([disabled])').click();
    const laid = await until(async () => /^1: This trade \| Trader 0x1234…5678$/.test(await front()), 3_000);
    // Whoever goes by keyboard is on the line that looks out now. A second press in the same breath would count as part of the first.
    await pause(600);
    await p.keyboard.press('Enter');
    check('the record on the first screen: one press shows what an ordinary bot would have left, and the next one takes it away', /^0: Trader \| An ordinary bot 0x1234…5678$/.test(lies) && laid && (await until(async () => (await front()) === lies, 3_000)), `${lies}, then ${await front()}`);
    await pause(600);
    await newest().locator('.apart:not([disabled])').click();
    await p.locator('#chips .now').click();
    await p.locator('#log .go').waitFor();
    // The first thing anybody meets here is what this is for: the bot warns, says why, and there is a way to be hidden.
    const [warns, join] = [await last(p), p.locator('#log .keys button', { hasText: JOIN })];
    check('ordered: the bot warns, the line sends one to the button that is right below the warning, and no chip stands out against it', /If this were real money: Easy to link to you\. The money went in only 1 minute ago\./.test(warns) && (await guide()) === 'Too soon: press “Let 10 others put in as much”' && (await join.count()) === 1 && !(await offered()).length, `${warns} | ${await guide()}`);
    // An answer comes in from where the chat is. In WebKit it went to its top each time and slid all the way down again, and a press on that way hit nothing.
    const chatAt = (): Promise<number> => p.locator('#log').evaluate(async (e: Element) => { for (let at = NaN; at !== e.scrollTop; ) ((at = e.scrollTop), await new Promise((ok) => setTimeout(ok, 500))); return e.scrollTop; });
    const before = await chatAt();
    await p.evaluate("(() => { const log = document.getElementById('log'), look = () => ((window.__top = Math.min(window.__top ?? Infinity, log.scrollTop)), requestAnimationFrame(look)); look(); })()");
    await join.click();
    await until(async () => (await join.count()) === 0);
    const [after, highest] = [await chatAt(), Math.round(await p.evaluate('window.__top'))];
    check('an answer leaves the chat where it is, and does not throw it back to its top', before > 100 && highest >= Math.min(before, after) - 2, `${[before, highest, after].map(Math.round)}`);
    check('ten others later: it is the same order, it is hard to link now, and the line says to approve it', JOINED.test(await last(p)) && /Buy Pepe \(PEPE\) with 10 USDT/.test(await last(p)) && (await p.locator('#log .go').count()) === 1 && (await guide()) === 'Now press “Approve”' && !(await offered()).length, `${await last(p)} | ${await guide()}`);
    await press(p.locator('#log .go'));
    await p.locator('#slips > .twice').nth(1).waitFor();
    check('traded: the older record goes under the new one, and is the black one again', (await p.locator('#slips > .twice').evaluateAll((all: HTMLElement[]) => all.map((x) => x.dataset.at).join())) === '0,0');
    // In the chat, too, what an ordinary bot would have written is no line of the black page: it looks out from behind, in red.
    const [black, red] = [await text(p, '#log .msg:last-child .twice .same'), await text(p, '#log .msg:last-child .twice .naked')];
    check('traded: the chat shows the same two pages, one behind the other', /^Coin, amount, time Public$/.test(black) && red === 'An ordinary bot Your address', `${black} | ${red}`);
    check('traded: it sends one to the other side', (await guide()) === 'Done. Press “Others see” at the top', await guide());
    check('traded: below the slip a link leads to what a stranger finds', (await p.locator('.told a').getAttribute('href')) === '#seen' && (await text(p, '.told a')) === 'See what a stranger finds');
    const edges = () => p.locator('#log').evaluate((e: Element) => ['before', 'after'].filter((c) => e.classList.contains(c)).join());
    // Until the chat has come to rest: it glides to what was said last.
    await until(() => p.locator('#log').evaluate(async (e: Element) => { const at = e.scrollTop; await new Promise((ok) => setTimeout(ok, 500)); return e.scrollTop === at; }));
    const fades: string[] = [];
    for (const [at, wants] of [[0, 'after'], [60, 'before,after'], [99_999, 'before']] as const) {
      await p.locator('#log').evaluate((e: Element, y: number) => e.scrollTo({ top: y, behavior: 'instant' }), at);
      if (!(await until(async () => (await edges()) === wants, 2_000))) fades.push(`${at}: ${await edges()}`);
    }
    // It stands at its end. In a lower window that end is out of sight.
    await p.setViewportSize({ width: 1440, height: 640 });
    if (!(await until(async () => (await edges()) === 'before,after', 2_000))) fades.push(`a lower window: ${await edges()}`);
    await p.setViewportSize({ width: 1440, height: 900 });
    check('where more of the chat can be scrolled to, its edge fades', !fades.length, fades.join(' '));

    // The whole chat is struck out, in the light and in the dark, and nothing in it can be read.
    const readable = (q: any): Promise<string> =>
      q.evaluate(() => {
        const out: string[] = [];
        for (const all = document.createTreeWalker(document.getElementById('try')!, NodeFilter.SHOW_TEXT); all.nextNode(); ) {
          const [words, e] = [all.currentNode.textContent!.replace(/\s+/g, ' ').trim(), all.currentNode.parentElement!];
          if (words && e.checkVisibility({ visibilityProperty: true }) && !/^(transparent|rgba\(.*, 0\))$/.test(getComputedStyle(e).color)) out.push(words);
        }
        const field = document.querySelector<HTMLInputElement>('#line')!;
        if (!/^(transparent|rgba\(.*, 0\))$/.test(getComputedStyle(field, '::placeholder').color)) out.push(field.placeholder);
        return out.join(' | ');
      });
    const inSight = await readable(p);
    await p.locator('#eyes [data-at="1"]').click();
    const byDay = await until(async () => !(await readable(p)), 4_000);
    await p.emulateMedia({ colorScheme: 'dark' });
    const byNight = await until(async () => (await p.evaluate(() => document.documentElement.dataset.theme === 'dark')) && !(await readable(p)), 4_000);
    check('"Others see": not one word of the chat can be read any more, by day or by night', /buy \$10 PEPE/.test(inSight) && byDay && byNight, `${byDay} ${byNight} ${await readable(p)}`);
    const shut = () => p.evaluate(() => ['log', 'guide', 'chips', 'ask'].filter((id) => document.getElementById(id)!.inert).join());
    const buttons = await p.locator('#again, #ask button, #guide').filter({ visible: true }).count();
    check('and nothing in it can be pressed, or looks as if it could', (await shut()) === 'log,guide,chips,ask' && !buttons, `${await shut()}, ${buttons} in sight`);
    await p.emulateMedia({ colorScheme: 'light' });
    await p.locator('#eyes [data-at="0"]').click();
    check('seen by others: next comes the fall of the price, and its chip stands out', (await guide()) === 'Now make the price fall: the bot speaks first' && (await offered()).join() === 'Make PEPE fall 12%' && !(await shut()), `${await guide()} ${await offered()}`);
    await p.locator('#lang').click();
    await p.locator('#log .keys').first().waitFor();
    await p.waitForTimeout(400);
    check('another language: the bar still leaves the ways in to the first screen', (await later()) === '', await later());
    check('another language: it goes on where it was', (await until(async () => (await guide()) === '이제 가격을 떨어뜨려 보세요. 봇이 먼저 말을 겁니다')) && (await offered()).join() === 'PEPE 12% 떨어뜨려 보기', `${await guide()} ${await offered()}`);
    await p.locator('#chips .now').click();
    await until(async () => /산 코인이/.test(await last(p)));
    // What the bot finds out about this sale is the best that there is to read here, so nobody should miss it.
    const asks = await until(async () => (await guide()) === '“전부 판매”를 누르고, 봇이 무엇을 알아내는지 읽어 보세요');
    await press(p.locator('#log .msg:last-child .keys button').first());
    const finds = await until(async () => /산 사람과 판 사람이 같다는/.test(await last(p)));
    check('fallen: it sends one to the sale that the bot offers, and there it says that buyer and seller are the same person', asks && finds && (await guide()) === '승인하기 전에 눈 표시가 있는 줄을 읽어 보세요' && !(await offered()).length, `${await last(p)} | ${await guide()}`);
    await press(p.locator('#log .msg:last-child .go'));
    await until(async () => /판매가 끝났습니다/.test(await last(p)));
    check('and at the end it leads on to what a stranger finds', (await p.locator('#guide a').getAttribute('href')) === '#seen' && !(await offered()).length, await guide());
    await p.locator('#guide a').click();
    check('which is right below', await underBar(p, '#seen'), `${await top(p, '#seen')} px from the top`);

    // The bar stays, and has the two ways in as soon as those of the first screen are out of sight.
    const further = await until(async () => (await later()) === '써 보기|앱 열기');
    const ways = (y: number) => p.evaluate((y: number) => scrollTo({ top: scrollY + document.querySelector('.hero .ways')!.getBoundingClientRect().bottom - y, behavior: 'instant' }), y);
    await ways(200);
    const near = await until(async () => (await later()) === '');
    await ways(30);
    check('as soon as the ways in of the first screen lie under the bar, the bar has them', further && near && (await until(async () => (await later()) === '써 보기|앱 열기')), `${further} ${near} ${await later()}`);
    await p.locator('#back').click();
    check('"Try it" leads back to the chat, and then the bar needs them no more', (await underBar(p, '#in')) && (await until(async () => (await later()) === '')), await later());
    await p.evaluate(() => document.getElementById('limits')!.scrollIntoView({ behavior: 'instant' }));
    await p.locator('#bar .name').click();
    check('the name leads to the top, and what was traded is still there', (await until(async () => (await p.evaluate(() => scrollY)) === 0)) && (await p.locator('#slips > .twice').count()) === 3 && /2,500,000 PEPE/.test(await text(p, '#slips')), await text(p, '#slips'));
    const strip: string[] = [];
    for (const link of await p.locator('.key a').all()) {
      await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
      const to = (await link.getAttribute('href')) as string;
      await link.click();
      strip.push(`${await link.getAttribute('class')} ${to} ${await underBar(p, to)}`);
    }
    check('the three colours lead to the part each of them stands for', strip.join() === 'mine #who true,naked #seen true,glass #hidden true', strip.join());

    // Whoever does something else than the line says knows their way: it says no more until something new is worth doing.
    const { p: q } = await visitor({ lang: 'ko', width: 390, height: 844 });
    await arrive(q);
    await type(q, '도움말');
    const quiet = await until(async () => (await guide(q)) === '');
    await type(q, '페페 10달러 사');
    check('whoever goes another way is left alone, until there is something to decide', quiet && (await until(async () => /^봇이 말립니다\. “다른 10명도 이만큼 넣게 하기”를 누르세요$/.test(await guide(q)))), await guide(q));
    const row = q.locator('#chips');
    const more = await row.getAttribute('class');
    await row.evaluate((e: Element) => e.scrollTo({ left: 9_999, behavior: 'instant' }));
    check('a phone: the row of suggestions fades where more of them can be pushed in', /after/.test(more) && !/before/.test(more) && (await until(async () => (await row.getAttribute('class')).trim().endsWith('before'))), `${more} then ${await row.getAttribute('class')}`);
    const order = [await top(q, 'h1'), await top(q, '.sametrade'), await top(q, '#in'), await top(q, '.wall')];
    check('a phone: first the words, then the same trade twice, then the chat, then the wall', order.every((y, i) => !i || y > order[i - 1]), order.join(' '));
    await press(q.locator('#log .go'));
    await until(async () => /^끝났습니다/.test(await guide(q)));
    // In the window of a phone's browser, what gets out stands below the chat. Whoever is sent to the other side came to see that.
    await q.setViewportSize({ width: 390, height: 664 });
    await q.locator('#eyes').scrollIntoViewIfNeeded();
    await q.locator('#eyes [data-at="1"]').click();
    const gone: number = await q.evaluate(`new Promise((ok) => { const from = scrollY; setTimeout(() => ok(Math.abs(scrollY - from)), 500); })`);
    check('a phone: the chat stays in sight until it is struck out', gone < 2, `${gone} px after half a second`);
    const slip = () => q.locator('#slips > :last-child').evaluate((e: Element) => { const r = e.getBoundingClientRect(); return [Math.round(r.top), Math.round(r.bottom), innerHeight]; });
    check('a phone: "Others see" brings the slip of one\'s own trade into the window', await until(async () => { const [from, to, high] = await slip(); return from > 60 && to < high; }, 4_000), (await slip()).join(' '));
    // A press on what lies under the glass leads back.
    await q.locator('#try').click({ position: { x: 40, y: 200 } });
    check('a phone: and one press on the chat opens it again', await until(async () => (await q.locator('#eyes').getAttribute('data-at')) === '0'));
    // The same in the second in which the slip is still behind the wall, on its way down.
    const behind = await q.addStyleTag({ content: '.slips > .twice { animation: none !important; transform: translateY(-103%) !important; }' });
    await q.locator('#eyes').scrollIntoViewIfNeeded();
    await q.locator('#eyes [data-at="1"]').click();
    const place = () => q.locator('#slips').evaluate((e: Element) => { const r = e.getBoundingClientRect(); return [Math.round(r.top), Math.round(r.bottom), innerHeight]; });
    check('a phone: that place comes into the window also for whoever is quicker than the slip', await until(async () => { const [from, to, high] = await place(); return from > 60 && to < high; }, 4_000), (await place()).join(' '));
    await behind.evaluate((e: Element) => e.remove());
    await q.locator('#try').click({ position: { x: 40, y: 200 } });
    await until(async () => (await q.locator('#eyes').getAttribute('data-at')) === '0');
    await q.setViewportSize({ width: 390, height: 844 });
    await q.locator('.told a').click();
    await underBar(q, '#seen');
    check('a phone: the bar has one way in, and the language gives way to it', (await until(async () => (await later(q)) === '앱 열기')) && !(await q.locator('#lang').isVisible()) && (await q.locator('#menu').isVisible()), await later(q));

    // A phone held sideways: the ways in are still to come, and the language can be changed.
    const { p: side } = await visitor({ lang: 'en', width: 844, height: 390 });
    await arrive(side);
    await side.waitForTimeout(400);
    check('a phone held sideways: what is still below is not offered in the bar yet', (await top(side, '.hero .ways')) > 390 && (await later(side)) === '' && (await side.locator('#lang').isVisible()), `${await top(side, '.hero .ways')} px down, ${await later(side)}`);

    // The window of a phone's browser, with its bars. Nobody scrolls to find out what this is.
    const unseen: string[] = [];
    for (const lang of ['en', 'ko'] as const) for (const [width, height] of [[390, 664], [360, 640]]) {
      const { p: small } = await visitor({ lang, width, height, calm: true });
      await arrive(small);
      const ends: number[] = await small.evaluate("['h1', '.say-it .what', '.ways .pill'].map((x) => Math.round(innerHeight - Math.max(...[...document.querySelectorAll('.say-it')].flatMap((e) => [...e.querySelectorAll(x)]).map((e) => e.getBoundingClientRect().bottom))))");
      if (!ends.every((left) => left > 0)) unseen.push(`${lang} ${width}×${height}: ${ends.join(' ')}`);
    }
    check('in the first window of a phone stand the claim, what this is, that it warns, and the way in', !unseen.length, unseen.join(', '));

    // Low windows: what is said begins at its beginning, and the button that approves must not lie below the edge of the chat.
    const hidden: string[] = [];
    const cut: string[] = [];
    for (const [lang, width, height] of [['en', 1366, 657], ['en', 1280, 600], ['en', 1024, 640], ['ko', 390, 600], ['ko', 320, 568]] as const) {
      const { p: low } = await visitor({ lang, width, height, calm: true });
      await arrive(low);
      if (await low.locator('#log').evaluate((e: Element) => e.scrollTop)) cut.push(`${width}×${height}: the greeting`);
      await low.locator('#chips .now').click();
      await low.locator('#log .go').waitFor();
      if (!(await until(() => inLog(low, '#log .go'), 2_000))) hidden.push(`${width}×${height}`);
      await press(low.locator('#log .go'));
      await until(async () => /^(Done|끝났습니다)/.test(await guide(low)));
      await shot(low, `low-${lang}-${width}`);
      const before = await low.locator('#log .msg').count();
      await type(low, lang === 'ko' ? '도움말' : 'help');
      await until(async () => (await low.locator('#log .msg').count()) > before);
      const begins = await low.locator('#log .msg').last().evaluate((e: Element) => Math.round(e.getBoundingClientRect().top - document.getElementById('log')!.getBoundingClientRect().top));
      if (begins < 0 || begins > 60) cut.push(`${width}×${height}: a long answer, ${begins} px`);
    }
    check('however low the window, the button that approves is in sight', !hidden.length, hidden.join(' '));
    check('and the greeting and long answers are read from their beginning', !cut.length, cut.join(', '));
  },

  async 'the film'() {
    const { p } = await visitor({ lang: 'en' });
    // Safari takes every subtitle away again that nobody has asked their whole device for, whatever the page says.
    await p.addInitScript(() => addEventListener('loadedmetadata', (e) => { for (const t of (e.target as HTMLVideoElement).textTracks) t.mode = 'disabled'; }, true));
    const asked: string[] = [];
    p.on('request', (r: any) => /film/.test(r.url()) && asked.push(r.url()));
    await arrive(p);
    check('the film is not loaded before somebody asks for it', asked.length === 0, asked.join(' '));
    await p.locator('.hero a.film').click();
    await p.locator('.cinema video').waitFor();
    // How long it is according to the page, and according to its subtitles.
    const said = (await text(p, '.hero a.film small')).split(':').map(Number);
    const last = readFileSync(`${ROOT}/docs/film/en.vtt`, 'utf8').match(/--> 00:(\d\d):(\d\d)/g)!.at(-1)!.match(/(\d\d):(\d\d)$/)!;
    const rest = said[0] * 60 + said[1] - (Number(last[1]) * 60 + Number(last[2]));
    check('it opens over the page, and the page says how long it is', rest >= 0 && rest < 6, `${said.join(':')}, last words at ${last[0]}`);
    /** The subtitles that are to be seen, once the film is there: their language, and how many lines they have. */
    const subtitles = async (): Promise<Array<[lang: string, lines: number]>> => {
      await p.locator('.cinema video[src]').evaluate((v: HTMLVideoElement) => v.readyState > 0 || new Promise((ok) => v.addEventListener('loadedmetadata', ok)));
      await until(() => p.locator('.cinema video').evaluate((v: HTMLVideoElement) => [...v.textTracks].some((t) => t.mode === 'showing' && t.cues?.length)), 5_000);
      return p.locator('.cinema video').evaluate((v: HTMLVideoElement) => [...v.textTracks].filter((t) => t.mode === 'showing').map((t) => [t.language, t.cues?.length ?? 0]));
    };
    const inEnglish = await subtitles();
    check('English subtitles are on, and only those', inEnglish.length === 1 && inEnglish[0][0] === 'en' && inEnglish[0][1] > 25, inEnglish.join(' '));
    const at = (): Promise<number> => p.evaluate(() => scrollY);
    const push = async () => (await p.mouse.move(20, 450), await p.mouse.wheel(0, 300));
    const lies = await at();
    await push();
    await pause(600);
    const below = await at();
    check('everything it needs is there', asked.length > 1 && asked.every((u) => existsSync(`${ROOT}/docs/film/${u.split('/').at(-1)}`)), asked.join(' '));
    await p.keyboard.press('Escape');
    const gone = () => until(async () => (await p.locator('.cinema').count()) === 0);
    check('Escape closes it, and it stops', await gone());
    await push();
    const free = await until(async () => (await at()) > lies, 5_000);
    check('the page below it stays where it is, and moves again afterwards', below === lies && free, `${lies}, ${below}, ${await at()}`);
    await p.locator('#lang').click();
    await p.locator('.end a.film').click();
    const inKorean = await subtitles();
    check('on the Korean page the subtitles are Korean', inKorean.length === 1 && inKorean[0][0] === 'ko' && inKorean[0][1] > 25, inKorean.join(' '));
    await p.locator('.cinema .round').click();
    check('the round button closes it too', await gone());
    await p.goto('about:blank');
    await arrive(p, `${HOME}#film`);
    check('a link can lead straight to the film', (await p.locator('.cinema video').count()) === 1);

    // Held upright, a phone shows it so low that its subtitles would lie over what it shows.
    const { p: phone } = await visitor({ lang: 'ko', width: 390, height: 844 });
    await arrive(phone);
    await phone.locator('.hero a.film').click();
    const spoken = () => phone.locator('.cinema').evaluate((c: Element) => {
      const [v, s] = [c.querySelector('video')!, c.querySelector('.spoken')!];
      return { below: s.textContent!, room: Math.round(s.getBoundingClientRect().top - v.getBoundingClientRect().bottom), over: [...v.textTracks].filter((t) => t.mode === 'showing').map((t) => t.language).join() };
    });
    const says = (what: RegExp) => until(async () => what.test((await spoken()).below), 12_000);
    const [one, other] = [await says(/보통 텔레그램 봇으로/), await says(/공개 기록에 남습니다/)];
    const upright = await spoken();
    check('on a phone what is said stands below the film and not over it, and goes on with it', one && other && upright.room >= 0 && upright.over === '', JSON.stringify(upright));
    // As an iPhone does it, whose own player then has the whole screen.
    const fills = async (event: string) => (await phone.locator('.cinema video').evaluate((v: HTMLVideoElement, event: string) => v.dispatchEvent(new Event(event)), event), spoken());
    const [filling, again] = [await fills('webkitbeginfullscreen'), await fills('webkitendfullscreen')];
    check('where the film fills the screen, it has its subtitles inside', filling.over === 'ko' && filling.below === '' && again.over === '', JSON.stringify([filling, again]));
  },

  async 'two languages'() {
    const { p } = await visitor({ lang: 'en' });
    await arrive(p);
    const english = (await text(p, '#page')).replace('한국어', '');
    check('English: no Korean anywhere on the page', !/[가-힣]/.test(english), /.{20}[가-힣].{20}/.exec(english)?.[0]);
    /** The letters that were sent for before anything was drawn with them, and those that came only then and made the page jump. */
    const letters = (w: any): Promise<string> =>
      w.evaluate(`((names) => names('link') + ' then ' + names('css'))((as) => performance.getEntriesByType('resource').filter((r) => r.name.endsWith('.woff2') && r.initiatorType === as).map((r) => r.name.split('/').pop().replace(/-[\\w-]{8}[.]woff2$/, '')).sort().join())`);
    await until(async () => (await letters(p)).includes('coin-faces'));
    const forEnglish = await letters(p);
    await p.locator('#lang').click();
    await p.locator('#log .keys').first().waitFor();
    check('one tap: page, title and bot are Korean', /거래는 보여도/.test(await text(p, 'h1')) && /거래는 보여도/.test(await p.title()) && /연습을 시작합니다/.test(await text(p, '#log')) && !/Everyone|You see/.test(await text(p, '#page')));
    await p.reload();
    await p.locator('#log .keys').first().waitFor();
    check('the choice is kept', (await p.locator('html').getAttribute('lang')) === 'ko' && /거래는 보여도/.test(await text(p, 'h1')));
    await wallet(p).click();
    await p.locator('#open').waitFor();
    check('the app next door opens in the same language', /계좌/.test(await text(p, '#app')), (await text(p, '#app')).slice(0, 90));
    // A link may name the language. Whoever changes it then is not overruled by that link.
    await arrive(p, `${HOME}?lang=en#how`);
    check('a language named in the link: it is taken, and gone from the address', /Everyone sees/.test(await text(p, 'h1')) && p.url() === `${HOME}#how`, p.url());
    await p.locator('#lang').click();
    await p.locator('#log .keys').first().waitFor();
    await p.reload();
    await p.locator('#log .keys').first().waitFor();
    check('and a later choice stands against it', /거래는 보여도/.test(await text(p, 'h1')));
    const { p: q } = await visitor({ lang: 'ko', width: 390, height: 844 });
    await arrive(q);
    check('a Korean browser gets Korean at once', /거래는 보여도/.test(await text(q, 'h1')));
    // On a phone the first coin to be seen is one in the list of all that can be traded.
    await q.locator('.say-it [popovertarget=shelf]').click();
    await until(async () => (await letters(q)).includes('coin-faces'));
    await q.keyboard.press('Escape');
    const forKorean = await letters(q);
    // Safari does not always tell whether it was the page that asked ahead or its style sheet. None is to be fetched twice.
    const once = (all: string) => (inWebkit ? all.split(/ then |,/).filter(Boolean).sort().join() : all);
    // Firefox does not tell of a file who has asked for it.
    if (!inFirefox) check('the letters are sent for ahead, the Korean ones only by whoever reads Korean', once(forEnglish) === once('nata-sans,wanted-few then coin-faces') && once(forKorean) === once('nata-sans,wanted-sans then coin-faces'), `${forEnglish} | ${forKorean}`);
    await q.locator('#chips button').first().click();
    await press(q.locator('.keys .go'));
    await q.locator('#slips > .twice').nth(1).waitFor({ state: 'attached' });
    check('Korean words are understood on a phone too', /낸 것 10 USDT/.test(await text(q, '#slips > :last-child .paper:not(.naked)')), await text(q, '#slips > :last-child .paper:not(.naked)'));
  },

  async 'how well hidden'() {
    const { p } = await visitor({ lang: 'en' });
    await arrive(p);
    const slider = p.locator('#others');
    const level = () => p.locator('#verdict .level').getAttribute('data-level');
    const dots = (): Promise<number> => p.locator('#crowd .all circle').count();
    await p.mouse.move(700, 400);
    await p.mouse.wheel(0, 40);
    await slider.scrollIntoViewIfNeeded();
    const walked = await until(async () => (await slider.inputValue()) === '1');
    check('the slider shows by itself what others do for one, and stops once there are enough of them', walked && (await until(async () => (await slider.inputValue()) === '6')) && /^Since you put money in, 10 others have put in as much as you trade now\.$/.test(await text(p, '#since')), await text(p, '#since'));
    // A screen reader goes down the page without a wheel and without a finger. While it reads, nothing may change.
    const { p: heardOnly } = await visitor({ lang: 'en' });
    await arrive(heardOnly);
    await heardOnly.locator('#others').scrollIntoViewIfNeeded();
    const stands: string[] = [];
    for (let i = 0; i < 4; i++) {
      await pause(300);
      stands.push(await heardOnly.locator('#others').inputValue());
    }
    check('and it stands still for whoever has the page read out', stands.join() === '6,6,6,6', stands.join());
    await slider.fill('0');
    const meter = () => p.locator('#meter').getAttribute('data-level');
    check('nobody else: easy to guess, and the bar below says so too', (await level()) === 'easy' && /You are anybody’s first guess\./.test(await text(p, '#verdict')) && (await meter()) === 'easy' && (await dots()) === 1, await text(p, '#verdict'));
    await slider.fill('3');
    check('three others: down to four people, one of them oneself', (await level()) === 'possible' && /down to 4 people, and you are one of them/.test(await text(p, '#verdict')) && (await meter()) === 'possible' && (await dots()) === 4, await text(p, '#verdict'));
    await slider.fill('8');
    check('twenty others: hard, and so is the bar', (await level()) === 'hard' && /any of these 21 people/.test(await text(p, '#verdict')) && (await meter()) === 'hard', await text(p, '#verdict'));
    const legend = await text(p, '.tells');
    const places = (): Promise<string[]> => p.locator('#crowd .all circle').evaluateAll((all: SVGElement[]) => all.map((c) => c.style.transform));
    const lay = await places();
    await p.locator('#crowdeyes [data-at="1"]').click();
    const lie = await places();
    check('seen by others, the own dot is one of many: in the place of its colour stands a question', /^The lime one is you\./.test(legend) && (await text(p, '.tells')) === 'Which one is you?', `${legend} then ${await text(p, '.tells')}`);
    const own = () => p.locator('#crowd .you').evaluate((e: Element) => getComputedStyle(e).fill === getComputedStyle(e.parentElement!.firstElementChild!).fill);
    const stayed = lie.filter((x, i) => x === lay[i]).length;
    check('and nothing about it is different any more. All of them have changed places as well, so that nobody knows it from before', (await until(own)) && [...lie].sort().join() === [...lay].sort().join() && stayed < lay.length / 2, `${stayed} of ${lay.length} where they were`);
    await p.locator('#crowdeyes [data-at="0"]').click();
    check('there is a dot for each of the others, and one for oneself', /^The lime one is you\. The 20 others have put in as much, too\.$/.test(await text(p, '#dots')) && (await dots()) === 21, `${await dots()} dots: ${await text(p, '#dots')}`);
    const worst = await text(p, '.worst');
    check('what the worst answer means stands right below the card, under the very words of that answer', /^What if it says “Yes, easily”\? Then a stranger gets as far as a deposit address that only you use\./.test(worst), worst);
    // What the chart below says of each sum is what the bot in the chat says of a trade for as much.
    const pace = async () => /At this pace, .*?\.(?= )/.exec(await text(p, '#today'))?.[0];
    await until(async () => /just now/.test(await text(p, '#today')));
    check('and how long it takes at the pace of the last four weeks, from the same count', (await pace()) === 'At this pace, trades up to 1 USDT are well hidden after about 9 days, up to 10 USDT after about 20 days.', await pace());
    const told = await p.locator('#today .sums > span').evaluateAll((all: HTMLElement[]) => all.map((x) => `${x.innerText.replace(/\s+/g, ' ')} ${x.dataset.level}`));
    check('the chart below: each sum with its number of others and what that means, black glass over those that are hidden', told.join(', ') === '32 $1 hard, 14 $2 hard, 14 $5 hard, 14 $10 hard, 0 $25 easy' && (await p.locator('#today .sums [data-level=hard] i').first().evaluate((e: Element) => getComputedStyle(e).backgroundImage.includes('conic-gradient'))), told.join(', '));
  },

  async 'the app next door'() {
    const { p, hosts } = await visitor({ lang: 'en', width: 390, height: 844 });
    await arrive(p);
    await wallet(p).click();
    await p.locator('#open').click();
    await p.locator('#show').waitFor();
    check('the published app opens an account', new URL(p.url()).pathname === `${PATH}app/`, p.url());
    const english = await opening(p);
    // The calculating part comes on its own, behind the first screen: whoever is new here needs it a little later. On a quick
    // machine that is so soon that WebKit, whose times are taken with some leeway, does not count it as late.
    // Firefox does not tell of a file who has asked for it.
    const behind = english.late.join() || (inWebkit ? 'index_bg.wasm' : '');
    if (!inFirefox) check('the published app: every part of it is asked for ahead, and nothing jumps while it opens', behind === 'index_bg.wasm' && english.twice.length + english.jumps.length === 0, JSON.stringify(english));
    check('without the bot, Telegram never hears of it', ![...hosts].some((h) => /telegram/.test(h)), [...hosts].join(' '));
    // Each of the two builds has written down whose code went into it.
    await p.locator('#later').click();
    await p.locator('[data-do=settings]').click();
    const [list] = await Promise.all([p.waitForEvent('popup'), p.locator('[data-do=licences]').click()]);
    const licences = async (at: string): Promise<string[]> => (await (await fetch(at)).text()).match(/^\S+ \d\S* \([^()\n]+\)/gm) ?? [];
    await list.waitForURL('**/licences.txt');
    const inApp = await licences(list.url());
    await list.close();
    const inPage = await licences(await p.goto(HOME).then(() => p.locator('.fine a[href$="licences.txt"]').evaluate((a: HTMLAnchorElement) => a.href)));
    check('the app and the page name the code of others in them, with its licences', ['@anomaorg/anoma-app-sdk', 'qr', 'viem'].every((name) => inApp.some((l) => l.startsWith(`${name} `))) && inPage.some((l) => l.startsWith('@scure/bip39 ')), `${inApp.length} and ${inPage.length}`);
    await arrive(p);
    check('back on the page: it says that a wallet is here', await p.locator('#have').isVisible(), await text(p, '#have'));
    // Under a lock its key stands under another name.
    const key = await p.evaluate("(() => { const key = localStorage.getItem('seed-v1'); localStorage.removeItem('seed-v1'); localStorage.setItem('locked-v1', '[]'); return key; })()");
    await arrive(p);
    check('back on the page: it says so of a locked one, too', await p.locator('#have').isVisible());
    await p.evaluate((key: string) => (localStorage.removeItem('locked-v1'), localStorage.setItem('seed-v1', key)), key);
    await arrive(p);
    await p.locator('#have').click();
    await p.locator('.homebar').waitFor();
    check('and one tap opens it', new URL(p.url()).pathname === `${PATH}app/`);
    // Now there is an account, and it wants to be opened: nothing at all comes late any more.
    await until(async () => /\d/.test(await text(p, '#total')));
    // On a machine that is busy with something else a moment may pass between two lines of a program. So it has three tries.
    let again = await opening(p);
    for (let i = 0; i < 2 && again.late.length; i++) {
      await p.reload();
      await until(async () => /\d/.test(await text(p, '#total')));
      again = await opening(p);
    }
    // What such a link has brought, Safari would load once more. Chromium does not, so here only the link itself can be seen.
    const links = await p.locator('link[rel=preload][as=fetch]').count();
    if (!inFirefox) check('with an account in it, the calculating part is asked for ahead as well, and only once', again.late.length + again.twice.length + again.jumps.length + links === 0, `${JSON.stringify(again)} ${links}`);
    // Where the app used to be: the page now stands there.
    await p.goto(`${HOME}?screen=deposit`);
    await p.getByText('First, write down 24 words').waitFor();
    check('an old link into the app still arrives, and is done with once it was followed', p.url() === `${HOME}app/`, p.url());
    // Only the address matters here: there is no bot server behind a static page.
    await p.route(`${HOME}app/**`, (r: any) => r.fulfill({ contentType: 'text/html', body: 'the app' }));
    await p.goto('about:blank');
    await p.goto(`${HOME}#tgWebAppData=x&tgWebAppVersion=8.0`);
    await p.waitForURL(`${HOME}app/**`);
    check('opened by Telegram at the old address: goes on to the app with what Telegram added', p.url().includes('/app/#tgWebAppData=x'), p.url());
  },

  async 'by keyboard, and for those who listen'() {
    const { p } = await visitor({ lang: 'en' });
    await listenAhead(p);
    await arrive(p);
    await p.waitForTimeout(1_500);
    check('heard: nothing by itself when the page opens, although its chat begins and its numbers come in', (await heard(p)).length === 0, (await heard(p)).join(' | '));

    // Several buttons lead up to the chat. The keyboard comes along, into the window and not to where the button was.
    const inChat = () => p.evaluate("document.activeElement.id === 'try' || !!document.activeElement.closest('#try')");
    const lost: string[] = [];
    for (const from of ['#tryit', '#fall', '#shelf [data-coin="TSLAB"]', '#back']) {
      if (from.startsWith('#shelf')) await p.locator('.say-it [popovertarget=shelf]').press('Enter');
      await p.locator(from).first().press('Enter');
      if (!(await until(inChat, 3_000))) lost.push(from);
      await p.waitForTimeout(900);
    }
    // The list opens over the page. The next stop of the keyboard is in it, and Escape leads back to the button that opened it.
    const opener = p.locator('.say-it [popovertarget=shelf]');
    await opener.press('Enter');
    await p.keyboard.press('Tab');
    const inside = await p.evaluate("!!document.activeElement.closest('#shelf')");
    await p.keyboard.press('Escape');
    const backAgain = await until(() => opener.evaluate((e: Element) => e === document.activeElement && !document.querySelector('#shelf:popover-open')), 3_000);
    check('by keyboard: whatever leads to the chat takes one there, and the list of all that can be traded takes one in and out again', lost.length === 0 && inside && backAgain, [...lost, inside ? '' : 'not into the list', backAgain ? '' : 'not out of it'].filter(Boolean).join(', '));

    const { p: q } = await visitor({ lang: 'en' });
    await arrive(q);
    await type(q, 'buy 10 pepe');
    await q.locator('#log .go').waitFor();
    await q.waitForTimeout(700);
    await listen(q);
    await q.locator('#log .go').press('Enter');
    await until(async () => /Your practice trades/.test(await text(q, '#whose')));
    await q.waitForTimeout(1_200);
    const traded = await heard(q);
    await listen(q);
    await type(q, 'balance');
    await until(async () => /Cash: 89\.97 USDT/.test(await last(q)));
    await q.waitForTimeout(1_200);
    const asked = await heard(q);
    const times = (what: RegExp, all: string[]) => all.filter((x) => what.test(x)).length;
    check('heard: what the bot answers, once each, and that a stranger looks at the trade, once', times(/Your practice trades/, traded) === 1 && times(/Cash: 89\.97 USDT/, asked) === 1 && times(/practice trades/, asked) === 0 && new Set(traded).size === traded.length, `${traded.join(' | ')} || ${asked.join(' | ')}`);
  },

  async 'larger text'() {
    // As "large" and "very large" in the settings of a browser, and twice as large, which WCAG 2 demands to stay whole. On an iPhone letters can be set to three times their size.
    const bad: string[] = [];
    const low = async (p: any, width: number, larger: number, lang: string) => {
      const bar = await p.locator('.bar-top').evaluate((e: Element) => e.getBoundingClientRect().height);
      if (bar > 60) bad.push(`${lang} ×${larger} ${width}: the bar at the top is ${Math.round(bar)} px high`);
    };
    await Promise.all(
      (['en', 'ko'] as const).flatMap((lang) =>
        [1.25, 1.5, 2, 3.1].map(async (larger) => {
          const { p } = await visitor({ lang, calm: true, text: larger }, { known: KNOWN });
          for (const [width, height] of larger > 3 ? [[320, 568], [390, 844], [430, 932]] : [[320, 568], [390, 844], [768, 1024], [1024, 768], [1440, 900]]) {
            await p.setViewportSize({ width, height });
            await arrive(p);
            await shot(p, `larger-${lang}-${larger}-${width}`, false);
            bad.push(...(await measure(p, false)).map((x) => `${lang} ×${larger} ${width}: ${x}`));
            await low(p, width, larger, lang);
          }
          // On a phone, what is found out about an address of wide letters.
          for (const width of [320, 360, 390]) {
            await p.setViewportSize({ width, height: 844 });
            await arrive(p);
            await p.locator('#address').fill(SOMEBODY);
            await p.locator('#address').press('Enter');
            await until(async () => /1,284/.test(await text(p, '#whose')));
            await p.evaluate(WIDEST);
            await shot(p, `larger-found-${lang}-${larger}-${width}`, false);
            bad.push(...(await measure(p, false)).map((x) => `${lang} ×${larger} ${width}, looked up: ${x}`));
            await low(p, width, larger, lang);
          }
        }),
      ),
    );
    check('up to twice as large from 320 to 1440 pixels, and three times on a phone, also with what was found: nothing sticks out, is torn, lies on something else or is too small', bad.length === 0, bad.join(' ; '));
  },

  async 'the newest iPhones'() {
    // What is written for them holds marks for the browser. Wherever one of them can be read, `shot` finds it.
    for (const lang of ['ko', 'en'] as const) {
      const { p } = await visitor({ lang, tearing: true, width: 390, height: 844 });
      await arrive(p);
      await until(async () => /1,840/.test(await text(p, '#today')));
      await p.locator('#others').scrollIntoViewIfNeeded();
      for (const key of ['Home', 'ArrowRight', 'ArrowRight', 'End']) await p.locator('#others').press(key);
      await type(p, lang === 'ko' ? '페페 10달러 사줘' : 'buy $10 pepe');
      await until(async () => /PEPE/.test(await last(p)));
      check(`${lang}: written as for the newest iPhones, numbers are held together, and nothing of what holds them can be read`, (await p.evaluate("document.querySelector('#today').innerHTML.includes('<!---->')")) && !/<!--/.test(await text(p, 'body')) && !/[<&]/.test(await p.locator('#others').getAttribute('aria-valuetext')), await text(p, '#today'));
      await down(p, `iphones-${lang}`);
    }
  },

  async 'from top to bottom'() {
    await Promise.all(
      ([['en', false, 1440, 900], ['ko', true, 1440, 900], ['ko', false, 390, 844], ['en', true, 320, 568]] as const).map(async ([lang, dark, width, height]) => {
        const { p } = await visitor({ lang, dark, width, height });
        await arrive(p);
        await down(p, `page-${lang}-${width}`);
      }),
    );
    // The links of a narrow window stand behind a button.
    const { p } = await visitor({ lang: 'en', width: 390, height: 844 });
    await arrive(p);
    const link = p.locator('#links a[href="#limits"]');
    check('a narrow window: the links open from a button', !(await link.isVisible()) && (await p.locator('#menu').click(), await until(() => link.isVisible())));
    await shot(p, 'page-menu');
    await link.click();
    check('and one of them leads there and closes them', (await underBar(p, '#limits')) && !(await link.isVisible()));
    // The Korean page is drawn only after the browser has looked for that part, and here the letters come later still.
    // Not every browser then holds the place by itself.
    for (const lang of ['ko', 'en'] as const) {
      const { p: q } = await visitor({ lang, width: 390, height: 844 });
      await q.addInitScript(() => addEventListener('DOMContentLoaded', () => (document.documentElement.style.overflowAnchor = 'none')));
      await q.route('**/*.woff2', (r: any) => setTimeout(() => void r.fallback(), 700));
      await arrive(q, `${HOME}#hidden`);
      await q.waitForTimeout(1_500);
      check(`${lang}: a link from outside leads straight to a part of the page`, await underBar(q, '#hidden'), `${await top(q, '#hidden')} px from the top`);
      await q.evaluate(() => document.getElementById('limits')!.scrollIntoView({ behavior: 'instant' }));
      await q.reload();
      await q.waitForTimeout(1_500);
      check(`${lang}: loaded anew, whoever was further down is there again`, Math.abs(await top(q, '#limits')) < 200, `${await top(q, '#limits')} px from the top`);
    }
  },

  async 'every window'() {
    const bad: string[] = [];
    await Promise.all(
      (['en', 'ko'] as const).map(async (lang) => {
        const { p } = await visitor({ lang, calm: true });
        for (const [width, height] of [[320, 568], [360, 740], [430, 932], [768, 1024], [960, 700], [1024, 768], [1280, 720], [1366, 657], [1440, 789], [1920, 1080], [2560, 1300]]) {
          await p.setViewportSize({ width, height });
          await arrive(p);
          if ((await wide(p)) > 0) bad.push(`${lang} ${width}: ${await wide(p)} px too wide`);
          bad.push(...(await measure(p, false)).map((x) => `${lang} ${width}: ${x}`));
          const slip = await p.locator('#slips > .twice').evaluate((e: Element) => e.getBoundingClientRect().bottom - innerHeight);
          // "Everyone sees / the trade. / Not who made it.", and one line less in Korean. No word is left over.
          const lines = await p.locator('h1').evaluate((e: Element) => Math.round(e.getBoundingClientRect().height / parseFloat(getComputedStyle(e).lineHeight)));
          if (lines > (lang === 'ko' ? 2 : 3)) bad.push(`${lang} ${width}: the headline takes ${lines} lines`);
          const [claim, name] = await p.evaluate(() => ['h1', 'main > section:not(.limits) h2'].map((s) => Math.max(...[...document.querySelectorAll(s)].map((h) => parseFloat(getComputedStyle(h).fontSize)))));
          if (name > claim * 0.96) bad.push(`${lang} ${width}: the claim stands in ${Math.round(claim)} px, and what a part is called in ${Math.round(name)}`);
          const last = await p.locator('.end h2').evaluate((e: Element) => Math.round(e.getBoundingClientRect().height / parseFloat(getComputedStyle(e).lineHeight)));
          if (last > 1) bad.push(`${lang} ${width}: the last words take ${last} lines`);
          bad.push(...(await p.evaluate(leftOver)).map((x: string) => `${lang} ${width}: ${x}`));
          const heights: number[] = await p.evaluate(() => {
            const slider = document.querySelector<HTMLInputElement>('#others')!;
            const seen = new Set<number>();
            for (let at = 0; at <= Number(slider.max); at++) {
              slider.value = String(at);
              slider.dispatchEvent(new Event('input'));
              seen.add(Math.round(document.querySelector('#hidden')!.getBoundingClientRect().height));
            }
            return [...seen];
          });
          if (heights.length > 1) bad.push(`${lang} ${width}: what stands below the slider jumps, ${heights.join(' ')}`);
          if (width > 960 && slip > 0) bad.push(`${lang} ${width}×${height}: the slip of paper is ${Math.round(slip)} px below the first screen`);
        }
      }),
    );
    check('from 320 to 2560 pixels: nothing sticks out, is torn or too small, nothing jumps while the slider moves, and on every wide window the slip of paper is on the first screen', bad.length === 0, bad.join(' ; '));

    // An iPhone that lies on its side: at one end the camera lies over the page, at the other the corners are round. Only Chromium can be told so.
    if (!inChromium) return;
    const CAMERA = 59;
    const { p: side } = await visitor({ lang: 'en', width: 844, height: 390 });
    await (await side.context().newCDPSession(side)).send('Emulation.setSafeAreaInsetsOverride', { insets: { left: CAMERA, right: CAMERA, bottom: 21 } });
    await arrive(side);
    const hidden: string[] = await side.evaluate((camera: number) => {
      const slides = (e: Element | null): boolean => !!e && e !== document.body && ((/auto|scroll/.test(getComputedStyle(e).overflowX) && e.scrollWidth > e.clientWidth + 1) || slides(e.parentElement));
      const out = new Set<string>();
      const walk = document.createTreeWalker(document.querySelector('#page')!, NodeFilter.SHOW_TEXT);
      while (walk.nextNode()) {
        const { data, parentElement: e } = walk.currentNode as Text;
        if (!data.trim() || !e!.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || e!.closest('.coins, .quiet') || slides(e)) continue;
        const range = document.createRange();
        range.selectNodeContents(walk.currentNode);
        // Large letters stand a little further out, so that they seem to stand in line with the small ones.
        const [left, right] = [camera - 8, innerWidth - camera + 8];
        if ([...range.getClientRects()].some((r) => r.width > 1 && (r.left < left || r.right > right))) out.add(data.trim().slice(0, 40));
      }
      return [...out];
    }, CAMERA);
    check('on an iPhone that lies on its side, no word lies under its camera or in its round corners', hidden.length === 0, hidden.join(' | '));
  },
};

await perform('walk:page', acts, worlds, async () => {
  await browser.close();
  server.close();
});
