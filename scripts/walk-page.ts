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
import { check, perform, shot, text, until } from './walk/report.js';
import { type Look, ROOT, type World, newWorld, openBrowser } from './walk/stage.js';

const PORT = 5205;
const PATH = '/BinanceHACK/';
const HOME = `http://localhost:${PORT}${PATH}`;
const TYPES: Record<string, string> = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.vtt': 'text/vtt' };
const server = createServer((req, res) => {
  const { pathname } = new URL(req.url!, HOME);
  const file = `${ROOT}/docs/${pathname.slice(PATH.length)}${pathname.endsWith('/') ? 'index.html' : ''}`;
  if (!pathname.startsWith(PATH) || !existsSync(file)) return void res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file));
});
await new Promise<void>((ok) => server.listen(PORT, ok));

const browser = await openBrowser();
const worlds: World[] = [];
/** A visitor's browser window, and every host it talks to. */
async function visitor(o: Look): Promise<{ p: any; hosts: Set<string> }> {
  const world = newWorld();
  worlds.push(world);
  const p = await browser.window({ width: 1440, height: 900, ...o }, world);
  const hosts = new Set<string>();
  p.on('request', (r: any) => /^http/.test(r.url()) && hosts.add(new URL(r.url()).host));
  return { p, hosts };
}
/** Until the bot has said hello. */
async function arrive(p: any, at = HOME): Promise<void> {
  await p.goto(at);
  await p.locator('#log .keys').first().waitFor();
}
/** The way into the app. Once the bot is hosted, the way to the bot stands before it. */
const wallet = (p: any) => p.locator('.ways a[href="./app/"]').first();
const wide = (p: any): Promise<number> => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);

const acts: Record<string, () => Promise<void>> = {
  async 'reading the page'() {
    const file = readFileSync(`${ROOT}/docs/index.html`, 'utf8');
    check('the file itself holds the whole English page, for link previews and slow connections', /Everyone sees the trade\./.test(file) && /What it cannot hide/.test(file) && /og:image" content="https:\/\//.test(file));
    const { p, hosts } = await visitor({ lang: 'en' });
    await arrive(p);
    check('first screen: what it is, and the bot already talking in practice', /Everyone sees the trade\./.test(await text(p, 'h1')) && /Practice is on/.test(await text(p, '#log')), (await text(p, '#log')).slice(0, 90));
    check('first screen: the word that nobody sees gets its black bar', await until(() => p.locator('h1.struck').count()));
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

  async 'trading in the chat'() {
    const { p } = await visitor({ lang: 'en' });
    await arrive(p);
    await p.locator('#chips button').first().click();
    await p.locator('.keys .go').click();
    await p.locator('#slips .paper').nth(1).waitFor();
    const paper = await text(p, '#slips .paper:last-child');
    check('a practice trade: a slip comes out with the trade and without the trader', /Paid 10 USDT Got 2,500,000 PEPE Trader/.test(paper) && !/0x/.test(paper), paper);
    await shot(p, 'traded');
    await until(async () => /practice trades you just made/.test(await text(p, '#whose')));
    const [naked, hidden] = [await text(p, '.answer.naked .paper'), await text(p, '.answer.hidden .paper')];
    check('looked up: an ordinary bot would show this very trade, the balance and the result', /10 USDT → 2,500,000 PEPE/.test(naked) && /89\.97 USDT/.test(naked), naked);
    check('looked up: here only that money went into AnomaPay', /100 USDT into AnomaPay/.test(hidden) && !/PEPE/.test(hidden) && (await p.locator('.answer.hidden .bar').count()) === 3, hidden);

    const before = await p.locator('#log .msg').count();
    await p.locator('#chips .special').click();
    await p.locator('#log .msg').nth(before).waitFor();
    const alert = await text(p, '#log .msg:last-child');
    check('the price falls: the bot speaks first, and sells nothing by itself', /is down 12/.test(alert) && /Nothing is sold until you approve/.test(alert), alert.slice(0, 160));

    await p.locator('#eyes [data-at="1"]').click();
    check('"Others see": that side is struck out and cannot be pressed', (await p.locator('#in.shut').count()) === 1 && (await p.locator('#log').evaluate((e: HTMLElement) => e.inert)) && /Others see none/.test(await text(p, '#own')));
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
    await p.locator('#again').click();
    check('start over: a new chat and the example again', await until(async () => (await p.locator('#slips .paper').count()) === 0 && /This is an example/.test(await text(p, '#whose')) && (await p.locator('#log .msg').count()) === 1));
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
    check('the same amount as the deposit gives it away again', (await level()) === 'possible', await text(p, '#verdict'));
    await p.locator('#crowdeyes [data-at="1"]').click();
    check('seen by others, the own dot is one of many', (await p.locator('.hide.others').count()) === 1 && (await p.locator('#which').getAttribute('aria-hidden')) === 'false' && (await p.locator('#crowd circle').count()) > 100);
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

  async 'every window'() {
    const bad: string[] = [];
    await Promise.all(
      (['en', 'ko'] as const).map(async (lang) => {
        const { p } = await visitor({ lang });
        for (const [width, height] of [[320, 568], [360, 740], [430, 932], [768, 1024], [960, 700], [1024, 768], [1280, 720], [1366, 768], [1440, 790], [1920, 1080], [2560, 1300]]) {
          await p.setViewportSize({ width, height });
          await arrive(p);
          if ((await wide(p)) > 0) bad.push(`${lang} ${width}: ${await wide(p)} px too wide`);
          const slip = await p.locator('#slips .paper').evaluate((e: Element) => e.getBoundingClientRect().bottom - innerHeight);
          if (width > 960 && slip > 0) bad.push(`${lang} ${width}×${height}: the slip of paper is ${Math.round(slip)} px below the first screen`);
        }
      }),
    );
    check('from 320 to 2560 pixels: nothing sticks out sideways, and the slip of paper is on the first screen', bad.length === 0, bad.join(' ; '));
  },
};

await perform(acts, worlds, async () => {
  await browser.close();
  server.close();
});
