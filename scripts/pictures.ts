// Makes every picture of this project from the real screens, so that none of them can go stale:
//   site/public/shots/*.webp   the four phone screens on the web page, in both languages
//   site/public/og.png         what a link to the page looks like in a chat or a post
//   docs/pictures/*.png        wide pictures for the README and the hackathon page
//     npm run pictures         takes about half a minute
// The phone runs on stand-ins (see scripts/walk/stage.ts), so no account in a picture is real. The
// page runs the bot's own code, as it does for a visitor. Needs Playwright with Chromium.
import { mkdirSync, writeFileSync } from 'node:fs';
import { renderSVG } from 'uqr';
import { createServer } from 'vite';
import { icon } from '../miniapp/src/marks.js';
import { EXAMPLE_SLIP, slip } from '../site/src/page.js';
import { message } from '../site/src/message.js';
import { WORDS } from '../src/bot/texts.js';
import { coinOf } from '../src/core/coins.js';
import type { Lang } from '../src/core/lang.js';
import type { Step } from '../src/core/trail.js';
import { ROOT, newWorld, openStage } from './walk/stage.js';

const PAGE = 'https://mycyi1994-hash.github.io/BinanceHACK/';
const SHOTS = `${ROOT}/site/public/shots`;
const WIDE = `${ROOT}/docs/pictures`;
for (const dir of [SHOTS, WIDE]) mkdirSync(dir, { recursive: true });

const stage = await openStage({ web: 5211, api: 8811 });

// ---------- the phone ----------

const DAY = 86_400_000;
const now = Date.now();
const hash = (n: number) => `0x${String(n).padStart(64, '0')}` as const;
const past: Step[] = [
  { kind: 'in', at: now - 3 * DAY, got: { symbol: 'USDT', amount: 60 }, hash: hash(1), seen: true },
  { kind: 'trade', at: now - 2 * DAY, paid: { symbol: 'USDT', amount: 3.75 }, got: { symbol: 'PEPE', amount: 1_000_000 }, hash: hash(2), seen: true },
  { kind: 'trade', at: now - DAY / 2, paid: { symbol: 'USDT', amount: 5.05 }, got: { symbol: 'TSLAB', amount: 0.0119 }, hash: hash(3), seen: true },
];

/** Goes through the app once and hands back a picture of each screen that is shown somewhere. */
async function phone(lang: Lang): Promise<Record<'open' | 'home' | 'deposit' | 'approve' | 'others', Buffer>> {
  const world = newWorld({ holds: [['USDT', '10'], ['USDT', '30'], ['USDT', '11.2'], ['PEPE', '1000000'], ['TSLAB', '0.0119']], past, costs: [['PEPE', 3.75], ['TSLAB', 5.05]] });
  const p = await stage.phone(world, { lang, scale: 2 });
  const shot = async () => (await p.waitForTimeout(700), p.screenshot());
  await p.goto(stage.web);
  await p.locator('#open').click();
  await p.locator('.stampmark').waitFor();
  const open = await shot();
  await p.locator('#words').click();
  await p.locator('#show').click();
  const words: string[] = await p.locator('.words li span').allInnerTexts();
  await p.locator('#wrote').click();
  await p.locator('.choices').waitFor();
  for (let i = 0; i < 3; i++) {
    const asked = Number((await p.locator('h1').innerText()).match(/\d+/)![0]);
    await p.locator(`.choices [data-with="${words[asked - 1]}"]`).click();
    await p.waitForTimeout(450);
  }
  await p.locator('.stampmark').waitFor();
  await p.locator('#home').click();
  await p.locator('[data-do=coin]').first().waitFor();
  const home = await shot();
  await p.locator('#eyes [data-at="1"]').click();
  await p.locator('.crowd').waitFor();
  const others = await shot();
  await p.locator('#eyes [data-at="0"]').click();
  await p.locator('[data-do=buy]').click();
  await p.locator('.chip[data-n="10"]').click();
  await p.locator('#see').click();
  await p.locator('#approve:not([disabled])').waitFor();
  const approve = await shot();
  await p.locator('#back').click();
  await p.locator('#back').click();
  await p.locator('[data-do=deposit]').click();
  await p.locator('.qr').waitFor();
  // Nobody has the key of an account made for a picture. Money sent to its address would be lost,
  // so the picture shows an address that is plainly an example and a code that opens the web page.
  await p.evaluate((code: string) => {
    const qr = document.querySelector('.qr')!;
    qr.innerHTML = code;
    qr.nextElementSibling!.innerHTML = '<b>0x12</b> 3456 7890 abcd ef12 3456 7890 abcd ef12 3456 <b>78</b>';
  }, renderSVG(PAGE, { border: 0, ecc: 'M' }));
  const deposit = await shot();
  if (world.errors.length) console.log(`phone ${lang}:`, world.errors);
  return { open, home, deposit, approve, others };
}

// ---------- the web page ----------

const site = await createServer({ configFile: `${ROOT}/site/vite.config.ts`, server: { port: 5212, strictPort: true }, logLevel: 'error' });
await site.listen();
const url = 'http://localhost:5212/';

/** One page at a time in one browser window of this size. */
const window_ = async (width: number, height: number, scale: number) => {
  const p = await stage.window({ lang: 'en', width, height, scale });
  await p.goto(url);
  await p.locator('.keys').first().waitFor();
  return p;
};
const css = (p: any, content: string) => p.addStyleTag({ content });

async function toWebp(p: any, png: Buffer): Promise<Buffer> {
  const data: string = await p.evaluate(async (b64: string) => {
    const picture = await createImageBitmap(await (await fetch(`data:image/png;base64,${b64}`)).blob());
    const canvas = Object.assign(document.createElement('canvas'), { width: picture.width, height: picture.height });
    canvas.getContext('2d')!.drawImage(picture, 0, 0);
    return canvas.toDataURL('image/webp', 0.9);
  }, png.toString('base64'));
  return Buffer.from(data.split(',')[1], 'base64');
}
const inline = (png: Buffer) => `data:image/png;base64,${png.toString('base64')}`;

/** Sections of the page, each one cut to a 16:9 picture. */
async function sections(): Promise<void> {
  const p = await window_(1440, 810, 4 / 3);
  await css(p, `
    html { scroll-behavior: auto !important; }
    main > section { height: 810px; padding: 0 !important; display: grid; align-content: center; overflow: hidden; }
    .copy, .whose, .shelf, .hide .small { display: none; }
    .find, .answers { margin-top: 34px; }
    .crowd-dots { width: 460px; }`);
  const take = async (selector: string, name: string) => {
    await p.locator(selector).evaluate((e: Element) => e.scrollIntoView({ block: 'start' }));
    await p.waitForTimeout(900);
    await p.screenshot({ path: `${WIDE}/${name}.png` });
  };
  await take('.look', '3-look-yourself-up');
  await p.locator('#wait').fill('4');
  await p.locator('#wait').blur();
  await take('.hide', '4-how-well-hidden');
  await take('.first', '5-it-speaks-first');
  await take('.who', '6-only-your-phone-can-pay');
  await p.context().close();
}

/** The first screen after a trade in the chat. */
async function cover(): Promise<void> {
  const p = await window_(1440, 810, 4 / 3);
  // Whether the server is running today does not belong in a picture that stays.
  await css(p, '.say-it .note { visibility: hidden; }');
  await p.locator('#chips button').first().click();
  await p.locator('.keys .go').click();
  await p.locator('#slips .paper').nth(1).waitFor();
  await p.waitForTimeout(2_200);
  await p.screenshot({ path: `${WIDE}/1-cover.png` });
  await p.context().close();
}

/** The same account twice: as its owner sees it, and as everybody else does. */
async function twoEyes(home: Buffer, others: Buffer): Promise<void> {
  const p = await window_(1440, 810, 4 / 3);
  await css(p, `
    .duo { display: grid; grid-template-columns: 1fr 1fr; height: 810px; }
    .duo > div { display: grid; grid-template-columns: 1fr 346px; gap: 36px; padding: 0 56px; align-items: center; }
    .duo > div:first-child { background: var(--mine); }
    .duo > div:last-child { background: #131417; color: #fff; grid-template-columns: 346px 1fr; }
    .duo h2 { font-size: 46px; }
    .duo p { font-size: 18px; line-height: 1.45; margin-top: 16px; }
    .duo img { width: 346px; border-radius: 36px; box-shadow: 0 34px 60px -30px rgba(0, 0, 0, .6); }`);
  await p.evaluate(
    ([a, b]: string[]) => {
      document.body.innerHTML = `<div class="duo"><div><div><h2>What<br>you see</h2><p>Your money, your coins, your profit.</p></div><img src="${a}"></div><div><img src="${b}"><div><h2>What<br>everyone<br>else sees</h2><p>The same account, the same moment. One switch in the app shows it.</p></div></div></div>`;
    },
    [inline(home), inline(others)],
  );
  await p.waitForTimeout(500);
  await p.screenshot({ path: `${WIDE}/2-two-pairs-of-eyes.png` });
  await p.context().close();
}

/** Who holds which key, and what goes from one to the other in a trade. */
async function keys(): Promise<void> {
  const p = await window_(1440, 810, 4 / 3);
  await css(p, `
    .map { display: grid; grid-template-columns: 566px 1fr; height: 810px; position: relative; overflow: hidden; }
    .map > .own { background: var(--mine); padding: 58px 70px 0 80px; font-weight: 400; }
    .map h2 { font-size: 46px; }
    .map h3 { font-size: 27px; letter-spacing: -.03em; }
    .map p { font-size: 18px; line-height: 1.45; margin-top: 7px; }
    .map .key { position: absolute; left: 80px; width: 400px; height: 116px; border-radius: 22px; padding: 0 26px; display: flex; align-items: center; gap: 20px; background: #fff; }
    .map .key b { display: block; font-size: 23px; letter-spacing: -.025em; }
    .map .key small { display: block; font-size: 17px; font-weight: 500; margin-top: 5px; color: #676b73; }
    .map .pays { background: #131417; color: #fff; }
    .map .pays small { color: #c9ccd1; }
    .map .row { position: absolute; left: 776px; right: 72px; display: grid; grid-template-columns: 1fr auto; gap: 32px; align-items: center; }
    .map .row p { color: var(--grey); max-width: 25em; }
    .map .no { font-size: 20px; font-weight: 700; letter-spacing: -.02em; white-space: nowrap; }
    .map svg.lines { position: absolute; inset: 0; width: 1440px; height: 810px; fill: none; stroke: #131417; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
    .map .slit { position: absolute; left: 562px; width: 8px; border-radius: 4px; background: #131417; }
    .map .step { position: absolute; display: flex; align-items: center; gap: 10px; font-size: 16px; font-weight: 600; line-height: 1.25; white-space: nowrap; }
    .map .step i { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: #131417; color: #fff; font-style: normal; font-size: 15px; font-weight: 700; }
    .map .try { position: absolute; left: 80px; bottom: 62px; }
    .map .try code { display: inline-block; background: #131417; color: #fff; border-radius: 9px; padding: 5px 13px; margin-bottom: 10px; font: 600 17px/1.4 ui-monospace, monospace; }
    .map .paper { width: 372px; transform: rotate(-1.6deg); padding-bottom: 8px; }
    .map .paper .kv { padding: 4px 0; }
    .map .paper small { display: none; }
    .map .paper .bar { animation: none; border-radius: 0; }`);
  const key = '<svg class="i" viewBox="0 0 24 24" style="width:40px;height:40px;stroke-width:2"><path d="M15.5 4a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM12.3 11.7 4.5 19.5M7 17l2.5 2.5M9.6 14.4l2 2"/></svg>';
  await p.evaluate(
    ([look, pay, paper]: string[]) => {
      document.body.innerHTML = `<div class="map">
        <div class="own"><h2>Your phone</h2><p>All of your keys are made here.</p><p class="try"><code>npm run prove:server</code><br>takes all that the bot’s server has<br>and tries to pay with it.</p></div><div></div>
        <div class="key" style="top:186px">${look}<div><b>Keys that only look</b><small>Find, open and count your records</small></div></div>
        <div class="key pays" style="top:380px">${pay}<div><b>The key that pays</b><small>Never leaves this phone</small></div></div>
        <svg class="lines"><path d="M480 223H744m-9-9 9 9-9 9M744 265H480m9-9-9 9 9 9M480 438H744m-9-9 9 9-9 9M790 510v50m-9-9 9 9 9-9"/></svg>
        <div class="slit" style="top:205px;height:78px"></div><div class="slit" style="top:414px;height:48px"></div>
        <div class="step" style="left:586px;top:186px"><i>1</i>“buy 3 PEPE”</div>
        <div class="step" style="left:586px;top:275px"><i>4</i>“Bought!”</div>
        <div class="step" style="left:586px;top:401px"><i>2</i>one signature</div>
        <div class="step" style="left:812px;top:520px"><i>3</i>a proof, without a name</div>
        <div class="row" style="top:168px"><div><h3>The bot’s server</h3><p>Has copies of the keys that only look. It writes the order down, watches and tells you. Telegram carries the chat and can read it.</p></div><span class="no">Cannot pay</span></div>
        <div class="row" style="top:362px"><div><h3>AnomaPay’s servers</h3><p>See each signed trade. They make the proof, put it on the chain and pay the gas.</p></div><span class="no">Cannot change it</span></div>
        <div class="row" style="top:576px"><div><h3>Everyone else</h3><p>Sees the trade, but not the name.</p></div>${paper}</div>
      </div>`;
    },
    [icon('eye', 40), key, slip('en', { ...EXAMPLE_SLIP, note: '' })],
  );
  await p.waitForTimeout(600);
  await p.screenshot({ path: `${WIDE}/7-who-holds-which-key.png` });
  await p.context().close();
}

/** 1200 × 630, read at the size of a stamp: a few big words, one slip of paper, one short talk. */
async function preview(): Promise<void> {
  const p = await window_(1200, 630, 1);
  const bot = WORDS.en;
  await css(p, `
    .og { display: grid; grid-template-columns: 700px 500px; height: 630px; overflow: hidden; }
    .og .out { padding: 40px 0 0 56px; }
    .og .name { font-size: 28px; }
    .og h1 { font-size: 76px; margin-top: 24px; }
    .og .struck .secret::after { transition: none; }
    .og .slips { position: absolute; right: 0; bottom: 30px; width: 460px; zoom: 1.12; clip-path: none; }
    .og .slips .paper, .og .slips .bar { animation: none; }
    .og .slips small { display: none; }
    .og .in { align-items: stretch; justify-content: center; gap: 14px; padding: 0 44px; }
    .og .in::before { bottom: 24px; height: 236px; }
    .og .m { font-size: 25px; line-height: 1.4; padding: 14px 22px 16px; border-radius: 28px; max-width: none; }
    .og .m.bot { background: #fff; }
    .og .in p { font-size: 23px; line-height: 1.35; font-weight: 650; margin-top: 20px; }`);
  await p.evaluate(
    ([name, paper, me, said]: string[]) => {
      document.body.innerHTML = `<div class="og"><div class="out"><span class="name">${name}</span><h1 class="struck">Everyone sees<br>the trade.<br>No one sees <span class="mine secret">you</span>.</h1><div class="slips">${paper}</div></div><div class="in"><div class="m me">${me}</div><div class="m bot">${said}</div><p>Private trading in Telegram,<br>on BNB Chain with AnomaPay</p></div></div>`;
    },
    [
      await p.locator('.name').first().innerHTML(),
      slip('en', { ...EXAMPLE_SLIP, note: '' }),
      'buy 3 PEPE',
      message(bot.bought(coinOf('PEPE', 'en'), 742_500, 3).split('\n')[0], 'hidden'),
    ],
  );
  await p.waitForTimeout(900);
  await p.screenshot({ path: `${ROOT}/site/public/og.png` });
  await p.context().close();
}

/** The mark on yellow, for places that want a square picture, and often cut it round. */
async function logo(): Promise<void> {
  const p = await window_(1024, 1024, 1);
  await p.evaluate(() => {
    document.body.innerHTML = '<div style="height: 1024px; background: #ffe11c; display: grid; place-items: center"><svg viewBox="0 0 64 64" width="600" height="600" style="margin-top: 28px"><path d="M12 6h40a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H30L16 60V50h-4a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z" fill="#fff"/><path d="M15 22l34-1 .4 13.4L15.4 35.4z" fill="#131417"/></svg></div>';
  });
  await p.screenshot({ path: `${WIDE}/logo.png` });
  await p.context().close();
}

const phones = await Promise.all((['en', 'ko'] as const).map(async (lang) => ({ lang, ...(await phone(lang)) })));
await Promise.all([sections(), cover(), twoEyes(phones[0].home, phones[0].others), keys(), preview(), logo()]);
const p = await window_(800, 600, 1);
for (const { lang, ...shots } of phones) for (const name of ['open', 'deposit', 'approve', 'others'] as const) writeFileSync(`${SHOTS}/${lang}-${name}.webp`, await toWebp(p, shots[name]));

await stage.close();
await site.close();
console.log('pictures made');
process.exit(0);
