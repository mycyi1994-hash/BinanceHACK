// Walks the finished web page in a real browser, the way a visitor would: reading it, trading with
// pretend money in its chat, looking oneself up, changing the language, and going on to the app
// next door. It serves docs/ at the path GitHub Pages uses, so what is walked is what gets
// published, with its locks (Content-Security-Policy) in place.
//   npm run site:build && npm run walk:page     prints one line per check; exits 1 if any fails
//   npm run walk:page -- --shots DIR            also saves pictures
// Prices, the chain's counter and AnomaPay's servers are stand-ins: see scripts/walk/stage.ts.
import { existsSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname } from 'node:path';
import { type Bot, page } from '../site/src/page.js';
import { PAST_NODE, RECORD_NODES } from '../src/core/nodes.js';
import { check, measure, perform, shot, text, until } from './walk/report.js';
import { COARSE, type Known, type Look, ROOT, type World, chain, newWorld, openBrowser } from './walk/stage.js';

const PORT = 5205;
const PATH = '/BinanceHACK/';
const HOME = `http://localhost:${PORT}${PATH}`;
const TYPES: Record<string, string> = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.vtt': 'text/vtt' };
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
/** Goes down the whole page, one window after the other, and measures each. */
async function down(p: any, name: string): Promise<void> {
  await p.evaluate(() => (document.documentElement.style.scrollBehavior = 'auto'));
  for (let i = 0, last = -1; ; i++) {
    const at = await p.evaluate((n: number) => (scrollTo(0, n * innerHeight * 0.8), scrollY), i);
    if (at === last) break;
    last = at;
    await shot(p, `${name}-${String(i).padStart(2, '0')}`);
  }
  await p.evaluate(() => scrollTo(0, 0));
}
/** The way into the app. Once the bot is hosted, the way to the bot stands before it. */
const wallet = (p: any) => p.locator('.ways a[href="./app/"]').first();
const wide = (p: any): Promise<number> => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);

/** Somebody with an ordinary wallet, and the one address where everybody's money in AnomaPay lies. */
const SOMEBODY = `0x${'a1'.repeat(20)}`;
const POT = chain.forwarderAddress.toLowerCase();
const KNOWN: Record<string, Known> = {
  [SOMEBODY]: {
    holds: [['USDT', '40'], ['PEPE', '2500000'], ['BNB', '1.5'], ['TSLAB', '2'], ['XAN', '900'], ['FLOKI', '1000']], sent: 1284,
    deeds: [{ ago: 2, gave: ['USDT', '25'], got: ['TSLAB', '0.0591'] }, { ago: 26, gave: ['PEPE', '1000000'], got: ['BNB', '0.0045'] }, { ago: 50, gave: ['USDT', '300'] }, { ago: 75, got: ['USDT', '500'] }, { ago: 20_000, got: ['BNB', '1'] }, { ago: 20_001, got: ['USDC', '20'] }],
  },
  [POT]: { holds: [['USDT', '1800'], ['NVDAB', '3'], ['XAN', '30000']], deeds: [{ ago: 5, gave: ['USDT', '77'], got: ['PEPE', '19000000'] }] },
};

const acts: Record<string, () => Promise<void>> = {
  async 'reading the page'() {
    const file = readFileSync(`${ROOT}/docs/index.html`, 'utf8');
    check('the file itself holds the whole English page, for link previews and slow connections', /Everyone sees the trade\./.test(file) && /What it cannot hide/.test(file) && /og:image" content="https:\/\//.test(file));
    const { p, hosts } = await visitor({ lang: 'en' });
    await arrive(p);
    check('first screen: what it is, and the bot already talking in practice', /Everyone sees the trade\./.test(await text(p, 'h1')) && /Practice is on/.test(await text(p, '#log')), (await text(p, '#log')).slice(0, 90));
    check('first screen: the word that nobody sees goes under the glass', await until(() => p.locator('h1.struck').count()));
    check('no wallet in this browser: nothing is said about one', !(await p.locator('#have').isVisible()));
    await until(async () => /just now/.test(await text(p, '#counted')));
    check('the counter comes from the chain', /just now: 11,659 hidden records, 18 from the last 24 hours/.test(await text(p, '#counted')), await text(p, '#counted'));
    for (const img of await p.locator('img').all()) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate((i: HTMLImageElement) => i.decode());
    }
    check('all four phone screens load', (await p.locator('img').count()) === 4 && (await p.evaluate(() => [...document.images].every((i) => i.naturalWidth > 300))));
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
    check('without JavaScript: the whole page can be read, and the chat says what it needs', /Everyone sees the trade/.test(await text(dark, 'h1')) && /needs JavaScript.*자바스크립트/.test(await text(dark, '#log')) && (await dark.locator('.questions details').count()) === 7, await text(dark, '#log'));
    await dark.goto(`${HOME}app/`);
    check('without JavaScript: the app says so at once, and nothing else', /^This wallet makes its keys.*자바스크립트가 필요합니다/.test(await text(dark)) && !/longer than usual/.test(await text(dark)), await text(dark));
  },

  async 'when nothing outside answers'() {
    const { p } = await visitor({ lang: 'en', dark: true, calm: true }, { down: true });
    await arrive(p);
    check('no prices yet: none are called live', (await text(p, '#prices')) === 'pretend money', await text(p, '#prices'));
    await p.locator('#chips button').first().click();
    await p.locator('.keys .go').waitFor();
    check('the price source is silent: it says that these are example prices, over the chat and in it', (await text(p, '#prices')) === 'example prices, pretend money' && (await p.locator('#log .aside', { hasText: 'example prices' }).count()) === 1);
    check('no chain node answers: the counter says from which day its numbers are', /on December 22, 2026: 11,659 hidden records/.test(await text(p, '#counted')) && !/just now/.test(await text(p, '#counted')), await text(p, '#counted'));
    const slider = p.locator('#wait');
    await slider.scrollIntoViewIfNeeded();
    await p.waitForTimeout(900);
    check('as little movement as possible: the slider does not walk by itself, the page does not glide', (await slider.inputValue()) === '4' && (await p.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)) === 'auto');
    check('dark: the page follows the device', await p.evaluate(() => document.documentElement.dataset.theme === 'dark' && getComputedStyle(document.body).backgroundColor !== 'rgb(255, 255, 255)'));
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
    const ways = async () => (await p.locator('.hero .ways a').evaluateAll((all: HTMLAnchorElement[]) => all.map((a) => `${a.innerText.trim()} ${a.getAttribute('href')}`))).join(' | ');
    for (const lang of ['en', 'ko']) {
      await arrive(p, `${HOME}on/?lang=${lang}`);
      const on = await ways();
      check(`${lang}, on: Telegram comes first, the app second, and nothing says that the server is off`, /^(Open in Telegram|텔레그램에서 열기) https:\/\/t\.me\/\w+\?start=practice \| (Open the app|앱 열기) \.\/app\/ \|/.test(on) && (await p.locator('.hero .note').count()) === 0, on);
      await arrive(p, `${HOME}off/?lang=${lang}`);
      const off = await ways();
      check(`${lang}, off: the app comes first, and it says that the server is off`, /^(Open the app|앱 열기) /.test(off) && !/t\.me/.test(off) && (await p.locator('.hero .note').count()) === 1, off);
    }
  },

  async 'trading in the chat'() {
    const { p } = await visitor({ lang: 'en' });
    await arrive(p);
    await p.locator('#chips button').first().click();
    await p.locator('.keys .go').click();
    await p.locator('#slips .paper').nth(1).waitFor();
    const paper = await text(p, '#slips .paper:last-child');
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
    const tall = () => p.locator('#log .msg').last().evaluate((e: HTMLElement) => e.offsetHeight);
    const height = await tall();
    await p.locator('#log .veil').focus();
    await p.keyboard.press('Enter');
    check('one press takes the cover away, nothing else moves, and whoever goes by keyboard is there', /is down 12/.test(await open()) && (await p.locator('#log .veil').count()) === 0 && (await tall()) === height && (await p.evaluate(() => document.activeElement?.className === 'seen')), await open());

    await p.locator('#eyes [data-at="1"]').click();
    check('"Others see": that side is struck out and cannot be pressed', (await p.locator('#in.shut').count()) === 1 && (await p.locator('#log').evaluate((e: HTMLElement) => e.inert)) && /see nothing of this side/.test(await text(p, '#own')) && (await until(() => p.locator('#in .disc > i').first().evaluate((e: Element) => getComputedStyle(e).opacity === '0'))));
    await shot(p, 'others');
    await p.locator('[data-coin="TSLAB"]').click();
    const asked = await until(async () => /Tesla/.test(await text(p, '#log .msg:last-child')));
    check('a coin from the shelf opens that side again and is asked about in the chat', asked && (await p.locator('#in.shut').count()) === 0, (await text(p, '#log .msg:last-child')).slice(0, 110));
    await p.locator('#line').fill('buy 5 dollars of bnb');
    await p.locator('#line').press('Enter');
    check('typed words are understood', await until(async () => /BNB/.test(await text(p, '#log .msg:last-child')) && (await p.locator('#log .msg:last-child .go').count()) === 1), (await text(p, '#log .msg:last-child')).slice(0, 110));
    const type = async (words: string) => {
      await p.locator('#line').fill(words);
      await p.locator('#line').press('Enter');
    };
    const last = () => text(p, '#log .msg:last-child');
    const card = p.locator('#log .msg', { has: p.locator('.go') }).last();
    const id = await card.getAttribute('data-id');
    await type('cancel');
    check('typed "cancel": the order is closed, on its own card too', await until(async () => /Cancelled/.test(await last()) && /Cancelled/.test(await text(p, `#log .msg[data-id="${id}"]`))), await last());
    await type('buy 10 pepe pronto');
    check('a word it does not know: it asks, and makes no order', await until(async () => /Did I read that right\?/.test(await last())) && (await p.locator('#log .msg:last-child .go').count()) === 0, await last());
    const secret = 'abandon ability able about above absent absorb abstract absurd abuse access accident';
    await type(secret);
    check('an account\'s secret words are taken out of the chat at once', await until(async () => /I deleted your message/.test(await last())) && !(await text(p, '#log')).includes('abandon'), (await last()).slice(0, 90));
    // Two lines in one breath: neither is lost, and the answers come in order.
    const lines = p.locator('#log .m:not(.typing)');
    const already = await lines.count();
    await type('limits');
    await type('balance');
    const spoken = async (): Promise<string[]> => (await lines.allInnerTexts()).slice(already);
    check('two lines in one breath: both are answered, one after the other', (await until(async () => (await spoken()).length === 4)) && /^limits\|balance\|.*Settings.*Cover coins and amounts: on.*\|.*USDT/s.test((await spoken()).join('|')), (await spoken()).join(' | ').replace(/\s+/g, ' '));
    await type('what others see');
    check('what others see: the answer first, then what a stranger can find', await until(async () => /What others see .*your last trade is hard to link to you\. .* With real money, a stranger could find .*10 USDT → 2,500,000 PEPE/.test(await last())), await last());
    // By keyboard: a pressed button is replaced by the next ones, and the place is kept.
    await p.locator('#chips button').first().focus();
    await p.keyboard.press('Enter');
    await until(async () => (await spoken()).length === 8);
    check('by keyboard: after an answer one is still at the same place', await p.evaluate(() => document.activeElement?.parentElement?.id === 'chips'));

    // Another language in the middle of it: what was done stays done.
    await p.locator('#wait').fill('6');
    await p.locator('#size [data-at="1"]').click();
    await p.locator('#lang').click();
    await p.locator('#log .keys').first().waitFor();
    check('another language: the own trade is still there, on the slip and when looked up', (await until(async () => /방금 하신 연습 거래/.test(await text(p, '#whose')))) && /낸 것 10 USDT 받은 것 2,500,000 PEPE/.test(await text(p, '#slips .paper:last-child')) && !/방금/.test(await text(p, '#slips .paper:last-child')), await text(p, '#slips .paper:last-child'));
    check('another language: slider and amount stand where they were, and say the same', (await p.locator('#wait').inputValue()) === '6' && (await p.locator('#size').getAttribute('data-at')) === '1' && /일주일/.test(await text(p, '#waited')), await text(p, '#waited'));
    check('another language: by keyboard one is still at the button', await p.evaluate(() => document.activeElement?.id === 'lang'));
    // Approved, and in the same moment another language: the trade was made, so its slip has to come.
    await type('비앤비 5달러 사줘');
    await p.locator('.keys .go').waitFor();
    await p.evaluate(() => {
      document.querySelector<HTMLElement>('.keys .go')!.click();
      document.getElementById('lang')!.click();
    });
    check('another language in the moment of a trade: it still gets its slip', await until(async () => /Got 0\.00\d+ BNB/.test(await text(p, '#slips .paper:last-child'))), await text(p, '#slips .paper:last-child'));
    check('and the bot greets once, after it', (await until(async () => (await p.locator('#log .keys').count()) === 1)) && (await p.locator('#log .m').count()) === 2, await text(p, '#log'));
    check('and no trade has two slips', (await text(p, '#slips')).match(/0\.00\d+ BNB/g)?.length === 1, await text(p, '#slips'));
    await p.locator('#again').click();
    check('start over: a new chat and the example again', await until(async () => (await p.locator('#slips .paper').count()) === 0 && /An example/.test(await text(p, '#whose')) && (await p.locator('#log .msg').count()) === 1));
  },

  async 'looking an address up'() {
    const { p, world } = await visitor({ lang: 'en' }, { known: KNOWN });
    await arrive(p);
    await p.locator('#tryit').click();
    await p.locator('#log .keys .go').waitFor();
    check('the example says how to get a trade of one\'s own there: one press, and the chat asks whether to buy', await until(() => p.evaluate(() => { const r = document.getElementById('try')!.getBoundingClientRect(); return r.top > -40 && r.bottom < innerHeight + 40; })), await text(p, '#log .msg:last-child'));
    const field = p.locator('#address');
    const [whose, naked, hidden, oops] = ['#whose', '.answer.naked .paper', '.answer.hidden .paper', '#oops'].map((sel) => () => text(p, sel));
    /** Who has heard of this address so far. */
    const heard = (what: string) => [...new Set(world.requests.filter((r) => r.toLowerCase().includes(what.toLowerCase())).map((r) => r.split('\n')[0]))];
    await field.fill(` ${SOMEBODY.toUpperCase().replace('0X', '0x')} `);
    await p.waitForTimeout(600);
    check('an address in the field: nobody is asked about it before the button is pressed', heard(SOMEBODY.slice(2)).length === 0 && !world.requests.some((r) => r.startsWith(PAST_NODE)), heard(SOMEBODY.slice(2)).join(' '));
    await p.locator('#go').click();
    await until(async () => /0xa1a1/.test(await whose()));
    check('looked up: since when it is in use, how often it was used, and where to read on', /In use since \w+ 202\d\. It has sent 1,284 transactions\. This was read from BNB Chain just now\./.test(await whose()) && (await p.locator('#whose a').getAttribute('href')) === `https://bscscan.com/address/${SOMEBODY}`, await whose());
    const all = await naked();
    check('looked up: what came in, what was traded and paid, also a sale for BNB that leaves no transfer', /Money in .*500 USDT/.test(all) && /25 USDT → 0\.0591 Tesla .*1,000,000 PEPE → 0\.0045 BNB .*300 USDT sent/.test(all), all);
    check('looked up: what lies there, the most valuable first, and what it is worth at least', /Holds now 1\.5 BNB 2 Tesla 40 USDT 2,500,000 PEPE and 2 more Worth at least \$2,199\.05$/.test(all), all.slice(-120));
    check('next to it what would be left with AnomaEASY: that money went in, and nothing else', /Money in into AnomaPay Trades and payments Holds now Worth$/.test(await hidden()) && (await p.locator('.answer.hidden .bar').count()) === 3, await hidden());
    check('one server heard of the address, and none of those that count the trades', heard(SOMEBODY.slice(2)).join() === PAST_NODE && !RECORD_NODES.some((url) => heard(SOMEBODY.slice(2)).includes(url)), heard(SOMEBODY.slice(2)).join(' '));
    await shot(p, 'looked-up');
    // Something else happens in the chat, and then the language changes: the answer stays.
    await p.locator('#line').fill('balance');
    await p.locator('#line').press('Enter');
    await until(async () => /100 USDT/.test(await text(p, '#log .msg:last-child')));
    await p.locator('#lang').click();
    await p.locator('#log .keys').first().waitFor();
    check('another language: the address and what was found there are still there, in Korean', (await field.inputValue()) === SOMEBODY && /0xa1a1.*부터 쓰인 주소입니다\. 이 주소가 직접 남긴 기록은 1,284건입니다/.test(await whose()) && /300 USDT 보냄/.test(await naked()), await whose());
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
      if (!wants.test(said) || (await field.inputValue()) !== (stays ? what : '') || (await field.getAttribute('aria-invalid')) === null) says.push(`${what.slice(0, 12)}: ${said}`);
    }
    await field.fill('0x');
    const quiet = !(await p.locator('#oops').isVisible());
    const leaked = world.requests.slice(before).filter((r) => /legal|winner|(ab){8}|somebody\.bnb|4tFM/i.test(r) || r.startsWith(PAST_NODE));
    check('what is no address: it says what is wrong, sends nothing, and empties the field of a secret', says.length === 0 && leaked.length === 0 && quiet, [...says, ...leaked].join(' ; '));
    check('and what was found before is still there', /0xa1a1/.test(await whose()));

    // AnomaPay's own address: the sum, and no word about single trades. Those are other people's.
    await p.locator('#pot').click();
    await until(async () => /AnomaPay’s own address/.test(await whose()));
    const [open, closed] = [await naked(), await hidden()];
    check('AnomaPay\'s own address: how much lies there, and that nobody can say whose it is', /^Holds now 1,800 USDT 3 NVIDIA 30,000 XAN Worth at least \$2,344\.20$/.test(open) && /^Who owns how much now Who made which trade$/.test(closed) && (await p.locator('.answer.hidden .bar').count()) === 2, `${open} | ${closed}`);
    check('AnomaPay\'s own address: single payments are neither shown nor asked for', !/PEPE|77/.test(open) && !world.requests.some((r) => r.includes('alchemy_getAssetTransfers') && r.toLowerCase().includes(POT.slice(2))), open);
    await field.fill(`0x${'c3'.repeat(20)}`);
    await field.press('Enter');
    await until(async () => /Nothing there yet/.test(await whose()));
    check('an address that nobody ever used: it says so, and shows the example again', /0xc3c3.*has never been used on BNB Chain/.test(await whose()) && /742,500 PEPE/.test(await naked()), await whose());

    await p.locator('#line').fill('buy 10 pepe');
    await p.locator('#line').press('Enter');
    await p.locator('#log .keys .go').click();
    check('a trade in the chat takes the place of what was looked up', await until(async () => /Your practice trades/.test(await whose()) && /10 USDT → 2,500,000 PEPE/.test(await naked())), await whose());

    // On a small phone, where the numbers are long and the servers in trouble.
    const { p: q, world: far } = await visitor({ lang: 'ko', width: 320, height: 568 }, { known: KNOWN, forgetful: true });
    await arrive(q);
    await q.locator('#address').fill(SOMEBODY);
    await q.locator('#go').click();
    await until(async () => /0xa1a1/.test(await text(q, '#whose')));
    const present = await text(q, '.answer.naked .paper');
    check('the server that knows the past is asked too much: another one tells what lies there now, and the page says so', /지난 거래를 아는 서버가 지금 답하지 않습니다/.test(await text(q, '#whose')) && /^지금 가진 것 1\.5 BNB .* 모두 합쳐 \$[\d,.]+ 이상$/.test(present), present);
    await until(() => q.evaluate(() => Math.abs(document.getElementById('find')!.getBoundingClientRect().top) < 90));
    check('on a phone the answer comes into sight', await q.evaluate(() => document.getElementById('whose')!.getBoundingClientRect().top < innerHeight), String(await q.evaluate(() => document.getElementById('whose')!.getBoundingClientRect().top)));
    far.forgetful = false;
    await q.locator('#go').click();
    await until(async () => /1,284건/.test(await text(q, '#whose')));
    check('a small phone: whatever was found, nothing sticks out', (await wide(q)) <= 0, `${await wide(q)} px too wide`);
    await shot(q, 'looked-up-320');
    far.down = true;
    await q.locator('#go').click();
    await until(async () => /지금은 답이 없습니다/.test(await text(q, '#whose')));
    check('no server answers: it says so, and shows the way to BscScan and the example', (await q.locator('#whose a').getAttribute('href')) === `https://bscscan.com/address/${SOMEBODY}` && /742,500 PEPE/.test(await text(q, '.answer.naked .paper')), await text(q, '#whose'));
  },

  async 'a trade right after the money came in'() {
    const { p } = await visitor({ lang: 'en' });
    await arrive(p);
    const type = async (words: string) => {
      await p.locator('#line').fill(words);
      await p.locator('#line').press('Enter');
    };
    const last = p.locator('#log .msg').last();
    await type('add money');
    await last.locator('button', { hasText: '+100 pretend' }).click();
    await type('buy 10 pepe');
    await last.locator('.go').click();
    await p.locator('#slips .paper').first().waitFor();
    await type('what others see');
    // Now there is something to do better: it stands folded below the answer, and a press opens it.
    const advice = last.locator('.fold');
    await advice.waitFor();
    const says = (await last.innerText()).replace(/\s+/g, ' ');
    const folded = !(await advice.locator(':scope > .t').isVisible());
    await advice.locator('summary').click();
    check('a trade right after the money came in: the chat says that it is easy to guess, and how to hide better unfolds', folded && /could easily link your last trade to you/.test(says) && (await advice.locator(':scope > .t').isVisible()) && /Trade round amounts/.test(await advice.innerText()), says);
  },

  async 'the three messages'() {
    const { p } = await visitor({ lang: 'en' });
    await arrive(p);
    const veils = () => p.locator('.notes li').evaluateAll((all: Element[]) => all.map((li) => li.querySelectorAll('.veil').length));
    const before = await veils();
    await p.locator('.notes .veil').first().click();
    const after = await veils();
    check('two of its three messages are about coins one has, and covered; a tap opens the one that was tapped', before.join() === '1,1,0' && after.join() === '0,1,0' && /Pepe \(PEPE\) is down 11\.4%/.test(await text(p, '.notes li:first-child')), `${before} then ${after}`);
  },

  async 'the film'() {
    const { p } = await visitor({ lang: 'en' });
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
    const cues = () => p.locator('.cinema track[srclang=en]').evaluate((t: HTMLTrackElement) => (t.track.mode === 'showing' ? t.track.cues?.length ?? 0 : 0));
    check('English subtitles are on', await until(async () => (await cues()) > 25), String(await cues()));
    check('everything it needs is there', asked.length > 1 && asked.every((u) => existsSync(`${ROOT}/docs/film/${u.split('/').at(-1)}`)), asked.join(' '));
    await p.keyboard.press('Escape');
    const gone = () => until(async () => (await p.locator('.cinema').count()) === 0);
    check('Escape closes it, and it stops', await gone());
    await p.locator('#lang').click();
    await p.locator('.end a.film').click();
    check('on the Korean page the subtitles are Korean', (await p.locator('.cinema track[default]').getAttribute('srclang')) === 'ko');
    await p.locator('.cinema .round').click();
    check('the round button closes it too', await gone());
    await p.goto('about:blank');
    await arrive(p, `${HOME}#film`);
    check('a link can lead straight to the film', (await p.locator('.cinema video').count()) === 1);
  },

  async 'two languages'() {
    const { p } = await visitor({ lang: 'en' });
    await arrive(p);
    const english = (await text(p, '#page')).replace('한국어', '');
    check('English: no Korean anywhere on the page', !/[가-힣]/.test(english), /.{20}[가-힣].{20}/.exec(english)?.[0]);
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
    await q.locator('#chips button').first().click();
    await q.locator('.keys .go').click();
    await q.locator('#slips .paper').nth(1).waitFor({ state: 'attached' });
    check('Korean words are understood on a phone too', /낸 것 10 USDT/.test(await text(q, '#slips .paper:last-child')), await text(q, '#slips .paper:last-child'));
  },

  async 'how well hidden'() {
    const { p } = await visitor({ lang: 'en' });
    await arrive(p);
    const wait = p.locator('#wait');
    const level = () => p.locator('#verdict .level').getAttribute('data-level');
    await wait.scrollIntoViewIfNeeded();
    const walked = await until(async () => (await wait.inputValue()) === '1');
    check('the slider shows by itself what waiting does, and stops at one day', walked && (await until(async () => (await wait.inputValue()) === '4')), await text(p, '#waited'));
    await wait.fill('0');
    check('a minute after the deposit: easy to guess', (await level()) === 'easy' && /minute/.test(await text(p, '#verdict')), await text(p, '#verdict'));
    await wait.fill('6');
    check('a week later: hard', (await level()) === 'hard', await text(p, '#verdict'));
    await p.locator('#size [data-at="1"]').click();
    check('all of the deposit gives it away, however long the wait', (await level()) === 'easy' && /as much as came in/.test(await text(p, '#verdict')), await text(p, '#verdict'));
    await p.locator('#crowdeyes [data-at="1"]').click();
    check('seen by others, the own dot is one of many', (await p.locator('.hide.others').count()) === 1 && (await p.locator('#which').getAttribute('aria-hidden')) === 'false');
    // What others do leaves about two records each time: 18 a day are 126 in a week, and those are 63 steps. One more dot is the own one.
    check('the dots are what others did, not their records', /about 126 hidden records in that time, with some 63 deposits, payments and trades\. Each dot is one of them/.test(await text(p, '#dots')) && (await p.locator('#crowd .all circle').count()) === 64, await text(p, '#dots'));
  },

  async 'the app next door'() {
    const { p, hosts } = await visitor({ lang: 'en', width: 390, height: 844 });
    await arrive(p);
    await wallet(p).click();
    await p.locator('#open').click();
    await p.locator('.stampmark').waitFor();
    check('the published app opens an account', new URL(p.url()).pathname === `${PATH}app/`, p.url());
    check('without the bot, Telegram never hears of it', ![...hosts].some((h) => /telegram/.test(h)), [...hosts].join(' '));
    await arrive(p);
    check('back on the page: it says that a wallet is here', await p.locator('#have').isVisible(), await text(p, '#have'));
    await p.locator('#have').click();
    await p.locator('.homebar').waitFor();
    check('and one tap opens it', new URL(p.url()).pathname === `${PATH}app/`);
    // Where the app used to be: the page now stands there.
    await p.goto(`${HOME}?screen=deposit`);
    await p.getByText('First, your 24 words').waitFor();
    check('an old link into the app still arrives, and is done with once it was followed', p.url() === `${HOME}app/`, p.url());
    // Only the address matters here: there is no bot server behind a static page.
    await p.route(`${HOME}app/**`, (r: any) => r.fulfill({ contentType: 'text/html', body: 'the app' }));
    await p.goto('about:blank');
    await p.goto(`${HOME}#tgWebAppData=x&tgWebAppVersion=8.0`);
    await p.waitForURL(`${HOME}app/**`);
    check('opened by Telegram at the old address: goes on to the app with what Telegram added', p.url().includes('/app/#tgWebAppData=x'), p.url());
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
    check('and one of them leads there and closes them', (await until(async () => Math.abs(await p.locator('#limits').evaluate((e: Element) => e.getBoundingClientRect().top)) < 4)) && !(await link.isVisible()));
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
          bad.push(...(await measure(p)).map((x) => `${lang} ${width}: ${x}`));
          const slip = await p.locator('#slips .paper').evaluate((e: Element) => e.getBoundingClientRect().bottom - innerHeight);
          // "Everyone sees / the trade. / Not who made it.", and one line less in Korean. No word is left over.
          const lines = await p.locator('h1').evaluate((e: Element) => Math.round(e.getBoundingClientRect().height / parseFloat(getComputedStyle(e).lineHeight)));
          if (lines > (lang === 'ko' ? 2 : 3)) bad.push(`${lang} ${width}: the headline takes ${lines} lines`);
          const heights: number[] = await p.evaluate(() => {
            const wait = document.querySelector<HTMLInputElement>('#wait')!;
            const seen = new Set<number>();
            for (const size of document.querySelectorAll<HTMLButtonElement>('#size button')) {
              size.click();
              for (let at = 0; at <= Number(wait.max); at++) {
                wait.value = String(at);
                wait.dispatchEvent(new Event('input'));
                seen.add(Math.round(document.querySelector('#hidden')!.getBoundingClientRect().height));
              }
            }
            return [...seen];
          });
          if (heights.length > 1) bad.push(`${lang} ${width}: what stands below the slider jumps, ${heights.join(' ')}`);
          if (width > 960 && slip > 0) bad.push(`${lang} ${width}×${height}: the slip of paper is ${Math.round(slip)} px below the first screen`);
        }
      }),
    );
    check('from 320 to 2560 pixels: nothing sticks out, is torn or too small, nothing jumps while the slider moves, and on every wide window the slip of paper is on the first screen', bad.length === 0, bad.join(' ; '));
  },
};

await perform('walk:page', acts, worlds, async () => {
  await browser.close();
  server.close();
});
