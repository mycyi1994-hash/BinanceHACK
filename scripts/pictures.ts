// Makes every picture of this project from the real screens, so that none of them can go stale:
//   site/public/shots/*.webp   the pieces of the app on the web page's four steps, in both languages, by
//                              day and by night
//   site/public/og.png         what a link to the page looks like in a chat or a post
//   docs/pictures/*.png        wide pictures for the README and the hackathon page
//   docs/film/poster.webp      one of these, in the place of the film until somebody starts it
//   miniapp/public/*.jpg       what the bot's server hands to Telegram: the bot's own picture, and the
//                              one over its first message
//   miniapp/public/touch.png   the app's and the page's sign on a phone's home screen
//     npm run pictures         takes about half a minute
// The phone runs on stand-ins (see scripts/walk/stage.ts), so no account in a picture is real. The
// page runs the bot's own code, as it does for a visitor. Needs Playwright with Chromium.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { encodeQR } from 'qr';
import { createServer } from 'vite';
import { BUBBLE, LINE, icon, logo as logoMark } from '../miniapp/src/marks.js';
import { EXAMPLE_SLIP, PIECE, PIECES, slip } from '../site/src/page.js';
import { SITE } from '../site/src/texts.js';
import type { Lang } from '../src/core/lang.js';
import { HOME_PAGE } from '../src/core/places.js';
import type { Step } from '../src/core/trail.js';
import { EXAMPLE, showExample } from './walk/example.js';
import { type Look, type World, ROOT, newWorld, openStage } from './walk/stage.js';

const SHOTS = `${ROOT}/site/public/shots`;
const WIDE = `${ROOT}/docs/pictures`;
const CHAT = `${ROOT}/miniapp/public`;
for (const dir of [SHOTS, WIDE, CHAT]) mkdirSync(dir, { recursive: true });

const stage = await openStage({ web: 5211, api: 8811 });

// ---------- the phone ----------

const DAY = 86_400_000;
const now = Date.now();
const hash = (n: number) => `0x${String(n).padStart(64, '0')}` as const;
const past: Step[] = [
  // Put in long enough ago to be well hidden by now, as somebody is who waits once.
  { kind: 'in', at: now - 30 * DAY, got: { symbol: 'USDT', amount: 60 }, hash: hash(1) },
  { kind: 'trade', at: now - 2 * DAY, paid: { symbol: 'USDT', amount: 3.75 }, got: { symbol: 'PEPE', amount: 1_000_000 }, hash: hash(2) },
  { kind: 'trade', at: now - DAY / 2, paid: { symbol: 'USDT', amount: 5.03 }, got: { symbol: 'TSLAB', amount: 0.0119 }, hash: hash(3) },
];

/** Opens the app before an account with this past and writes its 24 words down, up to its home screen. `first`: called at the very first screen. */
async function enter(world: World, look: Look, first?: (p: any) => Promise<unknown>): Promise<any> {
  const p = await stage.phone(world, { scale: 2, ...look });
  await p.goto(stage.web);
  // First the glass goes over the address on the record.
  await p.locator('#open').waitFor();
  await p.waitForTimeout(2_400);
  await first?.(p);
  await p.locator('#open').click();
  await p.locator('#show').click();
  const words: string[] = await p.locator('.words li span').allInnerTexts();
  await p.locator('#wrote').click();
  await p.locator('.choices').waitFor();
  for (let i = 0; i < 3; i++) {
    const asked = Number((await p.locator('h1').innerText()).match(/\d+/g)!.at(-1));
    await p.locator(`.choices [data-with="${words[asked - 1]}"]`).click();
    await p.waitForTimeout(450);
  }
  // With the words written down, putting money in comes next. Here there is some already.
  await p.locator('.qr').waitFor();
  await p.locator('#back').click();
  await p.locator('[data-do=buy], #else').first().waitFor();
  // The word that the words were right lies over the top of the screen for a moment.
  await p.waitForFunction("!document.querySelector('#toast')?.textContent");
  await p.waitForTimeout(400);
  return p;
}
/** The screen has come to rest, and shows the example address in the place of the made-up one. */
const settled = async (p: any) => {
  await p.waitForTimeout(700);
  await p.evaluate(`(${showExample})(document, ${JSON.stringify(EXAMPLE)})`);
};
/** Up to the last look before the yes. */
const lastLook = async (p: any, side: 'buy' | 'sell', chip: number) => {
  // Whoever has not traded yet finds one next step there, in the place of the four ways on.
  await p.locator(`[data-do=${side}], #else`).first().click();
  await p.locator(`.chip[data-n="${chip}"]`).click();
  await p.locator('#see').click();
  await p.locator('#approve:not([disabled])').waitFor();
  await p.locator('#tell b[data-level]').waitFor();
};

type Screen = 'open' | 'home' | 'deposit' | 'approve' | 'others' | 'ordinary';
/** Goes through the app once and hands over each screen that is shown somewhere, still open. */
async function phone(look: Look & { lang: Lang }, take: (screen: Screen, p: any) => Promise<unknown>): Promise<void> {
  const world = newWorld({ holds: [['USDT', '10'], ['USDT', '30'], ['USDT', '11.2'], ['PEPE', '1000000'], ['TSLAB', '0.0119']], past, fee: 0.03 });
  const p = await enter(world, look, (p) => settled(p).then(() => take('open', p)));
  const shot = (screen: Screen) => settled(p).then(() => take(screen, p));
  // Once asked for, how well a trade would be hidden stays on the card.
  await p.locator('#stand').click();
  await p.locator('.sheet .sums').waitFor();
  await p.keyboard.press('Escape');
  await p.locator('.sheet').waitFor({ state: 'detached' });
  await p.locator('#stand .sums').waitFor();
  // The ring that says where the keys are does not belong in a picture.
  await p.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
  await shot('home');
  await p.locator('#eyes [data-at="1"]').click();
  await p.locator('[data-do=answer]').waitFor();
  await shot('others');
  await p.locator('#versus .naked .apart').click();
  await p.waitForTimeout(700);
  await shot('ordinary');
  await p.locator('#eyes [data-at="0"]').click();
  await lastLook(p, 'buy', 10);
  await shot('approve');
  await p.locator('#back').click();
  await p.locator('#back').click();
  await p.locator('[data-do=deposit]').click();
  await p.locator('.qr').waitFor();
  // An example, as the address below it, so this code opens the web page.
  await p.evaluate((code: string) => void (document.querySelector('.qr')!.innerHTML = code), encodeQR(HOME_PAGE, 'svg', { border: 4, ecc: 'medium' }));
  await shot('deposit');
  if (world.errors.length) console.log(`phone ${look.lang}:`, world.errors);
  await p.context().close();
}

/** The same order minutes after the deposit and once more than ten others have put in as much, and between them how a stranger would go from a sale back to the address. */
async function warned(): Promise<Buffer[]> {
  const came = (ago: number): Step => ({ kind: 'in', at: now - ago, got: { symbol: 'USDT', amount: 100 }, hash: hash(1) });
  const bought: Step = { kind: 'trade', at: now - 2 * DAY + 11 * 60_000, paid: { symbol: 'USDT', amount: 10.03 }, withFee: true, got: { symbol: 'PEPE', amount: 2_475_000 }, hash: hash(2) };
  const look = async (past: Step[], holds: Array<[string, string]>, go: (p: any) => Promise<unknown>): Promise<Buffer> => {
    const world = newWorld({ holds: holds as never, past, fee: 0.03 });
    const p = await enter(world, { lang: 'en', height: 760 });
    // The money was put in with this phone, so nothing about it is unsure.
    await p.evaluate((name: string) => localStorage.setItem('notes-v1', JSON.stringify({ [name]: { kind: 'deposit', at: Date.now() } })), hash(1).slice(2));
    await go(p);
    await settled(p);
    const picture = await p.screenshot();
    if (world.errors.length) console.log('warned:', world.errors);
    await p.context().close();
    return picture;
  };
  return Promise.all([
    look([came(3 * 60_000)], [['USDT', '100']], (p) => lastLook(p, 'buy', 10)),
    look([came(2 * DAY), bought], [['USDT', '89.97'], ['PEPE', '2475000']], async (p) => {
      await lastLook(p, 'sell', 100);
      await p.locator('[data-do=explain]').click();
      await p.locator('.sheet .way').waitFor();
    }),
    look([came(28 * DAY)], [['USDT', '100']], async (p) => {
      // Without the bot nobody has counted the others yet. Whoever asks how well hidden they would be now has them counted.
      await p.locator('#stand').click();
      await p.locator('.sheet [data-do=counted]').first().waitFor();
      await p.locator('#closesheet').click();
      await p.locator('.over').waitFor({ state: 'detached' });
      await lastLook(p, 'buy', 10);
    }),
  ]);
}

/** What each piece on the web page begins and ends with. */
const CUT: Record<(typeof PIECES)[number], [from: string, to: string]> = { open: ['h1', '#open'], deposit: ['#where', '#where'], approve: ['#paper', '#approve'], others: ['.homebar', '#versus .naked'] };
const isPiece = (screen: string): screen is keyof typeof CUT => screen in CUT;

/** Those pieces, each from the narrowest phone on which there is room for it on its card, so that its words are as large as they can be there. */
async function pieces(lang: Lang, dark: boolean): Promise<Record<string, Buffer>> {
  const cut: Record<string, Buffer> = {};
  const taken = async (screen: keyof typeof CUT, p: any, width: number): Promise<Buffer | undefined> => {
    // As high as its content and no higher: what stands at the foot of a screen follows at once.
    await p.setViewportSize({ width, height: 100 });
    await p.setViewportSize({ width, height: await p.evaluate(() => document.documentElement.scrollHeight) });
    await p.waitForTimeout(300);
    const edge = async (selector: string, side: 'top' | 'bottom') => Math.round(await p.locator(selector).first().evaluate((e: Element, s: 'top' | 'bottom') => e.getBoundingClientRect()[s], side));
    // Its button stays in sight on every phone. Here it is a phone so low that the button lies right below the small print.
    // The second time because the foot of a low phone is a lower one.
    if (screen === 'approve')
      for (let i = 0; i < 2; i++) {
        const over = (await edge('#approve', 'top')) - (await edge('#rows', 'bottom')) - 11;
        await p.setViewportSize({ width, height: p.viewportSize().height - over });
        await p.waitForTimeout(300);
      }
    // What stands above it is not in the picture, and so its shadow should not be either.
    if (screen === 'open') await p.addStyleTag({ content: '.hero { visibility: hidden; }' });
    const [from, to] = CUT[screen];
    const y = await edge(from, 'top');
    // Right below the card with the address the next line begins.
    const height = (await edge(to, 'bottom')) + (screen === 'deposit' ? 0 : 8) - y;
    return (height * PIECE.width) / width > PIECE.height ? undefined : p.screenshot({ clip: { x: 0, y, width, height } });
  };
  await phone({ lang, dark, width: PIECE.width }, async (screen, p) => {
    if (!isPiece(screen)) return;
    let piece: Buffer | undefined;
    for (const width of [PIECE.width, 360, 375, 390]) piece ??= await taken(screen, p, width);
    if (!piece) throw new Error(`${lang}-${screen} is too high for its card on every phone`);
    cut[`${lang}-${screen}${dark ? '-dark' : ''}`] = piece;
    await p.setViewportSize({ width: PIECE.width, height: 844 });
  });
  return cut;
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

async function toWebp(p: any, png: Buffer, across = 2 * PIECE.width): Promise<Buffer> {
  const data: string = await p.evaluate(async ([b64, width]: [string, number]) => {
    const picture = await createImageBitmap(await (await fetch(`data:image/png;base64,${b64}`)).blob());
    const canvas = Object.assign(document.createElement('canvas'), { width, height: Math.round((picture.height * width) / picture.width) });
    const pen = canvas.getContext('2d')!;
    pen.imageSmoothingQuality = 'high';
    pen.drawImage(picture, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/webp', 0.9);
  }, [png.toString('base64'), across]);
  return Buffer.from(data.split(',')[1], 'base64');
}
const inline = (png: Buffer) => `data:image/png;base64,${png.toString('base64')}`;

/** Sections of the page, each one cut to a 16:9 picture. */
async function sections(): Promise<void> {
  const p = await window_(1440, 810, 4 / 3);
  await css(p, `
    html { scroll-behavior: auto !important; scroll-padding: 0 !important; }
    /* A little higher than the picture, so that its last line of dots does not mix with the section below. */
    main > section { height: 822px; padding: 0 !important; display: grid; align-content: center; overflow: hidden; }
    main > .first { align-content: end; }
    .first .split { zoom: 1.24; }
    .bar-top, .hero, .whose, .answer .small, .shelf, .hide .ask-it .small, .worst, .cards { display: none; }
    .find, .answers { margin-top: 36px; }
    .room { display: none; }
    .crowd-dots { width: 264px; }
    .today { margin-top: 20px; }`);
  const take = async (selector: string, name: string) => {
    const above = await p.locator(selector).evaluate((e: Element) => (e.scrollIntoView({ block: 'start' }), e.firstElementChild!.getBoundingClientRect().top - e.getBoundingClientRect().top));
    // Too much of it stands out at the upper end, where the title is, and a title needs air above it.
    if (above < 24) throw new Error(`${selector} leaves ${Math.round(above)} pixels above its title`);
    await p.waitForTimeout(1_600);
    await p.screenshot({ path: `${WIDE}/${name}.png` });
  };
  await take('.look', '4-look-yourself-up');
  await p.locator('#others').fill('6');
  await p.locator('#others').blur();
  await take('.hide', '5-how-well-hidden');
  await take('.first', '6-it-speaks-first');
  await p.context().close();
}

/** The first screen after a trade in the chat. */
async function cover(): Promise<void> {
  const p = await window_(1440, 810, 4 / 3);
  // Whether the server is running today does not belong in a picture that stays.
  await css(p, '.say-it .note { visibility: hidden; }');
  await p.locator('#chips button').first().click();
  // Not with the mouse: while the chat is still growing, that scrolls the window until the button stands still.
  const others = p.locator('.keys button', { hasText: /^Let\s10\sothers\sput\sin\sas\smuch$/ });
  await others.evaluate((e: HTMLElement) => e.click());
  await others.waitFor({ state: 'detached' });
  await p.locator('.keys .go').evaluate((e: HTMLElement) => e.click());
  await p.locator('#slips > .twice').nth(1).waitFor();
  await p.waitForTimeout(2_200);
  if (await p.evaluate(() => scrollY)) throw new Error('the cover does not begin at the top of the page');
  await p.screenshot({ path: `${WIDE}/1-cover.png` });
  await p.context().close();
}

/** Whoever sees such a picture alone cannot know it otherwise: on BNB Chain fewer others put money in than here. */
const MADE_UP = '<p class="made-up">The real app. The others and the money are made up.</p>';

/** Three phones side by side, each on a ground of its own. */
async function three(name: string, phones: Array<[head: string, ground: 'mine' | 'night' | 'naked', shot: Buffer]>): Promise<void> {
  const p = await window_(1440, 810, 4 / 3);
  await css(p, `
    .three { display: grid; grid-template-columns: repeat(3, 1fr); height: 810px; overflow: hidden; }
    .three section { display: grid; justify-items: center; align-content: start; padding-top: 24px; color: #fff; }
    .made-up { position: absolute; inset: auto 0 0; padding: 8px; background: #131313; color: #fff; font-size: 17px; font-weight: 600; text-align: center; }
    .three .mine { background: var(--mine); color: #131313; }
    .three .night { background: #000; }
    .three .naked { background: var(--naked); }
    .three h2 { display: grid; align-content: end; min-height: 80px; margin-bottom: 26px; font-size: 40px; line-height: 1; letter-spacing: -.04em; text-align: center; }
    .three img { width: 352px; border: 9px solid #131313; border-radius: 54px; }
    .three .night img { border-color: #1b1b1e; box-shadow: 0 0 0 1.5px #3f3f46; }`);
  await p.evaluate((all: string[][]) => {
    document.body.innerHTML = `<div class="three">${all.map(([head, ground, shot]) => `<section class="${ground}"><h2>${head}</h2><img src="${shot}"></section>`).join('')}</div>`;
  }, phones.map(([head, ground, shot]) => [head, ground, inline(shot)]));
  await p.evaluate((note: string) => document.body.insertAdjacentHTML('beforeend', note), MADE_UP);
  await p.waitForTimeout(500);
  await p.screenshot({ path: `${WIDE}/${name}.png` });
  await p.context().close();
}

/** The way to a first trade, one whole screen for each of its four steps. */
async function way(): Promise<void> {
  const p = await window_(1440, 810, 4 / 3);
  await css(p, `
    .way { height: 810px; display: grid; grid-template-columns: repeat(4, 300px); justify-content: space-between; align-content: center; gap: 14px 0; padding: 0 72px; background: var(--panel); }
    .way h3 { display: flex; gap: 10px; align-self: end; font-size: 22px; }
    .way i { flex: none; display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: #131313; color: #fff; font-size: 14px; }
    .way img { display: block; width: 300px; border: 7px solid #131313; border-radius: 42px; }
    .made-up { position: absolute; left: 72px; bottom: 16px; font-size: 17px; font-weight: 600; color: var(--grey); }`);
  await p.evaluate(
    ([titles, shots]: string[][]) => {
      document.body.innerHTML = `<div class="way">${titles.map((t, i) => `<h3><i>${i + 1}</i>${t}</h3>`).join('')}${shots.map((s) => `<img src="${s}">`).join('')}</div>`;
    },
    [SITE.en.steps.list.map(([title]) => title), PIECES.map((name) => inline(whole[name]!))],
  );
  await p.evaluate((note: string) => document.body.insertAdjacentHTML('beforeend', note), MADE_UP);
  await p.waitForTimeout(500);
  await p.screenshot({ path: `${WIDE}/9-from-start-to-trade.png` });
  await p.context().close();
}

/** Who holds which key, and what goes from one to the other in a trade. */
async function keys(): Promise<void> {
  const p = await window_(1440, 810, 4 / 3);
  await css(p, `
    .map { position: relative; height: 810px; overflow: hidden; background: linear-gradient(90deg, var(--mine) 566px, var(--bg) 0); }
    .map h2 { font-size: 54px; line-height: 1; letter-spacing: -.04em; }
    .map h3 { font-size: 28px; font-weight: 900; letter-spacing: -.03em; }
    .map p { font-size: 18px; line-height: var(--read); margin-top: 7px; }
    .map .yours { position: absolute; left: 72px; top: 60px; }
    .map .yours p { margin-top: 12px; }
    .map .key-card { position: absolute; left: 72px; width: 408px; height: 116px; border-radius: 20px; padding: 0 22px; display: flex; align-items: center; gap: 16px; background: #fff; }
    .map .key-card b { display: block; font-size: 23px; font-weight: 900; letter-spacing: -.02em; }
    .map .key-card small { display: block; font-size: 16.5px; margin-top: 5px; color: #635a5b; }
    .map .pays { background: #131313; color: #fff; }
    .map .pays small { color: #d8cbcb; }
    .map .wall { left: 558px; }
    .map .slit { position: absolute; z-index: 3; left: 557px; width: 18px; background: linear-gradient(90deg, var(--mine) 50%, var(--bg) 0); }
    .map .party { position: absolute; left: 776px; right: 72px; margin: 0; display: grid; grid-template-columns: 1fr auto; gap: 32px; align-items: center; }
    .map .party p { color: var(--grey); max-width: 25em; text-wrap: pretty; }
    .map .no { padding: 10px 18px; border-radius: 15px; background: #131313; color: #fff; font-size: 18px; font-weight: 700; letter-spacing: -.02em; white-space: nowrap; }
    .map svg.lines { position: absolute; z-index: 4; inset: 0; width: 1440px; height: 810px; fill: none; stroke: #131313; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
    .map .step { position: absolute; display: flex; align-items: center; gap: 10px; font-size: 16px; font-weight: 700; line-height: var(--one); white-space: nowrap; }
    .map .step i { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: #131313; color: #fff; font-size: 15px; font-weight: 900; }
    .map .try { position: absolute; left: 72px; bottom: 56px; }
    .map .try code { display: inline-block; background: #131313; color: #fff; border-radius: 9px; padding: 5px 13px; margin-bottom: 10px; font: 700 17px/1.4 'Nata Sans', sans-serif; }
    .map .twice { padding-bottom: 0; }
    .map .naked { display: none; }
    .map .paper { width: 372px; padding-bottom: 8px; }
    .map .paper .kv { padding: 4px 0; }
    .map .paper small { display: none; }
    .map .paper .bar { animation: none; }`);
  await p.evaluate(
    ([look, pay, paper]: string[]) => {
      document.body.innerHTML = `<div class="map">
        <div class="yours"><h2>Your phone</h2><p>All of your keys are made here.</p></div>
        <p class="try"><code>npm run prove:server</code><br>takes all that the bot’s server has<br>and tries to pay with it.</p>
        <div class="key-card" style="top:186px">${look}<div><b>View-only keys</b><small>Find, open and count your records</small></div></div>
        <div class="key-card pays" style="top:374px;height:128px">${pay}<div><b>The key that moves money</b><small>Never leaves this phone</small></div></div>
        <div class="wall"></div>
        <div class="slit" style="top:206px;height:76px"></div><div class="slit" style="top:415px;height:46px"></div>
        <svg class="lines"><path d="M480 223H744m-9-9 9 9-9 9M744 265H480m9-9-9 9 9 9M480 438H744m-9-9 9 9-9 9M790 510v50m-9-9 9 9 9-9"/></svg>
        <div class="step" style="left:590px;top:184px"><i>1</i>“buy $3 PEPE”</div>
        <div class="step" style="left:590px;top:277px"><i>4</i>“Bought!”</div>
        <div class="step" style="left:590px;top:399px"><i>2</i>your approval</div>
        <div class="step" style="left:812px;top:520px"><i>3</i>the trade, without your address</div>
        <div class="party" style="top:166px"><div><h3>The bot’s server</h3><p>Has copies of the view-only keys. It writes the order down, watches and tells you. Telegram carries the chat and can read it.</p></div><span class="no">Cannot pay</span></div>
        <div class="party" style="top:360px"><div><h3>AnomaPay’s servers</h3><p>See each trade with its amounts, so they can add up what you have. They hide who did it and pay the network fee.</p></div><span class="no">Cannot change it</span></div>
        <div class="party" style="top:574px"><div><h3>Everyone else</h3><p>Sees the trade, but not who made it.</p></div>${paper}</div>
      </div>`;
    },
    [icon('eye', 40), icon('key', 40), slip('en', { ...EXAMPLE_SLIP, note: '' })],
  );
  await p.waitForTimeout(600);
  await p.screenshot({ path: `${WIDE}/8-who-holds-which-key.png` });
  await p.context().close();
}

/** 1200 × 630, read at the size of a stamp: the claim, and the same trade twice, with and without a name. */
async function preview(): Promise<void> {
  const p = await window_(1200, 630, 1);
  await css(p, `
    .og { position: relative; height: 630px; overflow: hidden; background: linear-gradient(90deg, var(--bg) 560px, var(--mine) 0); }
    .og > * { position: absolute; }
    .og .name { left: 52px; top: 44px; font-size: 28px; }
    .og h1 { left: 52px; top: 132px; font-size: 54px; line-height: var(--huge); }
    .og .struck .secret::after { transition: none; }
    .og .twice { left: 311px; top: 44px; width: 414px; zoom: 1.6; }
    .og .twice * { animation: none; }
    .og .twice small { display: none; }
    .og p { left: 52px; bottom: 44px; font-size: 25px; line-height: var(--one); font-weight: 700; letter-spacing: -.02em; }
    .og .out { left: 610px; bottom: 40px; font-size: 36px; line-height: var(--huge); font-weight: 900; letter-spacing: -.03em; }`);
  await p.evaluate(
    ([name, both, out]: string[]) => {
      document.body.innerHTML = `<div class="og"><span class="name">${name}</span><h1 class="struck">Everyone<br>sees the trade.<br>Not <span class="mine secret">who</span><br>made it.</h1><p>Private trading in Telegram,<br>on BNB Chain with AnomaPay</p>${both}<p class="out">${out}</p></div>`;
    },
    [await p.locator('.name').first().innerHTML(), slip('en', { ...EXAMPLE_SLIP, note: '' }), SITE.en.hero.out.replace('. ', '.<br>')],
  );
  await p.waitForTimeout(900);
  await p.screenshot({ path: `${ROOT}/site/public/og.png` });
  await p.context().close();
}

/** The mark as the face of a coin, for places that want a square picture, and often cut it round. */
async function logo(): Promise<void> {
  const p = await window_(1024, 1024, 1);
  await css(p, `
    .coin { height: 1024px; display: grid; place-items: center; background: #0a0a0b; }
    .coin .disc { --s: 976px; }
    .coin .disc > svg { width: 560px !important; height: 560px !important; margin-top: 26px; }`);
  await p.evaluate(([bubble, line]: string[]) => {
    document.body.innerHTML = `<div class="coin"><span class="disc"><svg viewBox="0 0 64 64"><path d="${bubble}" fill="#c4fc50"/><path d="${line}" fill="#131313"/></svg></span></div>`;
  }, [BUBBLE, LINE]);
  await p.screenshot({ path: `${WIDE}/logo.png` });
  await p.screenshot({ path: `${CHAT}/logo.jpg`, type: 'jpeg', quality: 90 });
  await p.context().close();
}

/** The sign on a phone's home screen. The phone rounds its corners itself. */
async function touch(): Promise<void> {
  const p = await window_(180, 180, 1);
  await css(p, `
    .touch { height: 180px; display: grid; place-items: center; background: radial-gradient(110% 80% at 50% 0, #56545a, #232225 48%, #131313 78%); }
    .touch svg { width: 124px; height: 124px; margin-top: 9px; }`);
  await p.evaluate((mark: string) => void (document.body.innerHTML = `<div class="touch">${mark}</div>`), logoMark(124));
  await p.screenshot({ path: `${CHAT}/touch.png` });
  await p.context().close();
}

/** Over the bot's first message, about 330 pixels wide there: the same trade twice, and nothing else. */
async function hello(lang: Lang): Promise<void> {
  const p = await window_(1200, 675, 1);
  await css(p, `
    .hello { display: grid; place-items: center; height: 675px; background: var(--mine); }
    .hello .twice { --peek: 134px; width: 1000px; }
    .hello .twice * { animation: none; }
    .hello .paper { padding: 34px 54px 0; border-width: 5px; border-radius: 58px; font-size: 66px; line-height: var(--one); }
    .hello .paper .kv { padding: 13px 0; }
    .hello .paper .kv > :first-child, .hello .apart { white-space: nowrap; }
    .hello .cap, .hello .cap + .kv { display: none; }
    .hello .bar { width: 7em !important; border-width: 4px; }
    .hello .apart { font-size: inherit; padding-bottom: 14px; }
    .hello .naked .apart { font-size: ${lang === 'en' ? 51 : 56}px; }
    .hello .open { border-radius: 14px; }`);
  await p.evaluate((both: string) => void (document.body.innerHTML = `<div class="hello">${both}</div>`), slip(lang, { time: '', paid: '10 USDT', got: '2,500,000 PEPE', note: '' }));
  await p.waitForTimeout(700);
  await p.screenshot({ path: `${CHAT}/hello-${lang}.jpg`, type: 'jpeg', quality: 88 });
  await p.context().close();
}

const whole: Partial<Record<Screen, Buffer>> = {};
const cut = await Promise.all((['en', 'ko'] as const).flatMap((lang) => [false, true].map((dark) => pieces(lang, dark))));
await phone({ lang: 'en' }, async (screen, p) => (whole[screen] = await p.screenshot()));
const [soon, found, later] = await warned();
const p = await window_(800, 600, 1);
for (const [name, png] of cut.flatMap((c) => Object.entries(c))) writeFileSync(`${SHOTS}/${name}.webp`, await toWebp(p, png));
await Promise.all([
  sections(), cover(),
  three('2-too-soon-ten-others-later', [['Too soon:<br>it warns you', 'naked', soon], ['How a stranger<br>would find you', 'night', found], ['Ten others later:<br>well hidden', 'mine', later]]),
  // The same account three times: as its owner sees it, as everybody else does, and as an ordinary bot would show it to them.
  three('3-three-pairs-of-eyes', [['What you see', 'mine', whole.home!], ['What everyone<br>else sees', 'night', whole.others!], ['What an ordinary<br>bot shows them', 'naked', whole.ordinary!]]),
  way(), keys(), preview(), logo(), touch(), hello('en'), hello('ko'),
]);
// What the film is about, before anybody starts it.
writeFileSync(`${ROOT}/docs/film/poster.webp`, await toWebp(p, readFileSync(`${WIDE}/3-three-pairs-of-eyes.png`), 1280));

await stage.close();
await site.close();
console.log('pictures made');
process.exit(0);
