// The stage of the film, in the browser: one picture of 1440 × 810 with the scenes of the film in
// it. The papers, the crowd and the chat are drawn by the web page's own code, the phone holds the
// real app. Nothing here moves by itself: camera.ts turns the time forward one frame at a time.
import '../../site/src/style.css';
import './film.css';
import { barOf, discOf, esc, icon, kv, logo } from '../../miniapp/src/marks';
import { KEY, message, uncoverAll } from '../../site/src/message';
import { chain, hiding, locked, slip } from '../../site/src/page';
import { SITE } from '../../site/src/texts';
import type { Reply } from '../../src/bot/engine';
import { coinOf } from '../../src/core/coins';
import { uncover } from '../../src/core/html';
import { EXAMPLE, showExample } from '../walk/example';

const el = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;

/** Something that comes in at one cue and, if `out` is given, leaves at another. `i` is its place in a row of things. */
const at = (cue: string, o: { out?: string; how?: string; i?: number } = {}) =>
  `data-in="${cue}"${o.out ? ` data-out="${o.out}"` : ''}${o.how ? ` data-how="${o.how}"` : ''}${o.i ? ` style="--i:${o.i}"` : ''}`;
/** Big words at the left. Their lines come in one after the other. */
const big = (cue: string, lines: string[], o: { out?: string; sub?: string } = {}) =>
  `<div class="big-words">${lines.map((l, i) => `<h2 ${at(cue, { out: o.out, i })}>${l}</h2>`).join('')}${o.sub ? `<p ${at(cue, { out: o.out, i: lines.length + 1 })}>${o.sub}</p>` : ''}</div>`;

const open = (text: string) => `<span class="open">${text}</span>`;
const row = (label: string, value: string, cue: string) => `<div ${at(cue, { how: 'row' })}>${kv(label, value)}</div>`;

/** Trades that repeat yours, moments later. */
const COPIES: Array<[time: string, paid: string, got: string, who: string]> = [
  ['18:42:08', '900 USDT', '222.7M PEPE', '0xabcd…0001'],
  ['18:42:08', '1,500 USDT', '371.1M PEPE', '0xabcd…0002'],
  ['18:42:09', '400 USDT', '98.9M PEPE', '0xabcd…0003'],
  ['18:42:10', '2,000 USDT', '494.6M PEPE', '0xabcd…0004'],
];

const coin = (symbol: string) => coinOf(symbol, 'en', chain.tokens.find((t) => t.symbol === symbol));

const CANNOT = [
  ['in', 'down', 'Money going in', 'Your deposit is public.'],
  ['out', 'out', 'Money going out', 'So is a payment to an ordinary address.'],
  // Counted in December 2026.
  ['small', 'eye', 'A small crowd', 'About 140 deposits, payments and trades a week. Every trade here adds to it.'],
] as const;

/** An entry of the public record: with the address of whoever traded, or with glass over it. */
const entry = (who: string, className = '') =>
  `<div class="paper${className}"><div class="cap"><span>BNB Chain public record</span><span>Anyone can read it</span></div>${kv('Time', '18:42:07')}${kv('Paid', '3 USDT')}${kv('Got', '742,500 PEPE')}${kv('Trader', who, 'who')}</div>`;

/** The colours a scene can stand on, and the wall that passes before it has that colour behind it. */
export type Ground = 'night' | 'cream' | 'mine' | 'naked' | 'end';
const SCENES: Record<string, { on: Ground; html: string | (() => string) }> = {
  record: {
    on: 'night',
    html: `
      ${big('start', ['An ordinary bot', 'puts <em>your address</em>', 'on every trade.'], { out: 'anyone' })}
      ${big('anyone', ['Anyone can', 'look you up.'], { out: 'copy' })}
      ${big('copy', ['And copy you,', 'trade by trade.'])}
      <div class="talk"><p class="m me" ${at('asked', { out: 'anyone', how: 'pop' })}>buy 3 USDT of PEPE</p><p class="m bot" ${at('bought', { out: 'anyone', how: 'pop' })}>Bought 742,500 PEPE</p></div>
      <div class="note-of" ${at('public', { out: 'anyone', how: 'print' })}>${entry(open(EXAMPLE.short), ' naked')}</div>
      <div class="search" ${at('anyone', { out: 'copy' })}>${icon('search', 28)}<span class="num" id="typed"></span></div>
      <div class="found" ${at('found', { out: 'copy' })}><div class="paper naked">
        ${row('Holds now', open('742,500 PEPE<br>0.0621 Tesla<br>72 USDT'), 'hold')}
        ${row('Trades', `${open('3 USDT → 742,500 PEPE')}${open('25 USDT → 0.0621 Tesla')}`, 'paid')}
        ${row('Profit or loss', open('+4.2%'), 'winning')}</div></div>
      <div class="copies">
        <div class="paper naked you" ${at('copy', { how: 'pop' })}>${kv('18:42:07', open(EXAMPLE.short))}${kv('3 USDT', '742,500 PEPE')}</div>
        ${COPIES.map(([time, paid, got, who], i) => `<div class="paper" ${at('copies', { how: 'pop', i: i * 2.4 })}>${kv(time, who)}${kv(paid, got)}</div>`).join('')}
      </div>
      <p class="fine-print" ${at('start')}>Example</p>`,
  },
  glass: {
    on: 'cream',
    html: `
      <div class="papers">
        <div class="one-paper" ${at('start', { how: 'print' })}>${entry(open(EXAMPLE.short), ' naked')}</div>
        <div class="layer" ${at('strike', { how: 'cover' })}><div class="one-paper">${entry(barOf('hidden', 7))}</div></div>
      </div>
      <i class="the-wall" ${at('strike', { how: 'pass' })}></i>
      <div class="slogan"><h1><span ${at('everyone')}>Everyone sees<br>the trade.</span><br><span ${at('noone')}>Not <span class="mine secret">who</span> made it.</span></h1></div>
      <div class="lime-side" ${at('name', { how: 'side' })}><div class="wall">${discOf()}${discOf('🐸')}</div><div>${logo(96)}<h2>AnomaEASY</h2><p>Private trading in Telegram,<br>inside AnomaPay<br>on BNB Chain</p>
        <div class="saysit" ${at('tells', { how: 'pop' })}><span class="meter" data-level="easy"><i></i><i></i><i></i></span><b>Easy to link to you.</b><small>It says so before you trade.</small></div></div></div>`,
  },
  phone: {
    on: 'mine',
    html: `
      ${big('open', ['One tap', 'opens an account.'], { out: 'deposit', sub: 'The key that moves your money is made<br>on your phone, and it stays there.' })}
      ${big('deposit', ['Put in USDT.'], { out: 'write', sub: 'Best from an exchange.<br>This step is public, and the app says so.' })}
      ${big('write', ['Then just', 'write it.'], { out: 'warn', sub: 'Memecoins, stock tokens, coins, gold.<br>31 things to trade.' })}
      <div class="faces">${(['pepe', 'tesla', 'gold'] as const).map((cue) => `<span ${at(cue, { out: 'warn', how: 'pop' })}>${discOf(coin({ pepe: 'PEPE', tesla: 'TSLAB', gold: 'XAUM' }[cue]).emoji)}</span>`).join('')}</div>
      ${big('warn', ['Too soon?', 'It says so.'], { out: 'wait', sub: 'The money went in minutes ago.<br>That gives you away.' })}
      ${big('wait', ['Let it tell', 'you when.'], { out: 'approve', sub: 'It counts the others on BNB Chain,<br>and brings your order back.' })}
      ${big('approve', ['A week later:', 'well hidden.'], { out: 'yes', sub: 'The same order,<br>brought back by the bot.' })}
      ${big('yes', ['You approve', 'on your phone.'], { out: 'proof', sub: 'And you see what others will see,<br>before you say yes.' })}
      ${big('proof', ['Good money.', 'No name on it.'], { out: 'done', sub: 'AnomaPay shows that the money is good,<br>not whose it is. That can take a minute.' })}
      ${big('done', ['The public record', 'says just this.'], { out: 'flip', sub: 'In red: what an ordinary bot writes.' })}
      ${big('flip', ['One switch:', 'what others see.'], { out: 'ordinary' })}
      ${big('ordinary', ['An ordinary bot', 'would show', 'all of this.'])}
      <p class="speed" ${at('fast', { out: 'done' })}>${icon('wait', 22)}shown 8 times faster</p>
      <p class="fine-print" ${at('open')}>The real app and the real bot code. AnomaPay’s servers are played by <span class="whole">stand-ins</span> here, so no money moves. With real money, the app has made one deposit and one trade on BNB Chain. Left out: writing down 24 words.</p>
      <div id="phone">
        <div class="chat"><div class="chat-top">${logo(38)}<span><b>AnomaEASY</b><small>bot</small></span></div><div class="log" id="log"></div><form id="ask"><input id="line" placeholder="Message" readonly tabindex="-1"><button type="button" id="send">${icon('up', 20, 2.4)}</button></form></div>
        <div class="mini" id="mini"><div class="mini-top"><span id="way">${icon('x', 20)}Close</span><b>AnomaEASY</b><span>${icon('dots', 22)}</span></div><iframe id="app"></iframe></div>
      </div>`,
  },
  crowd: {
    on: 'cream',
    html: () => {
      const h = hiding('en', 0, 0);
      return `
      ${big('start', ['Hiding needs', 'a crowd.'], { out: 'which' })}
      ${big('which', ['Which one', 'is you?'])}
      <div class="panel"><p class="put">I put in 100 USDT and trade <b id="waited">${h.waited}</b> later</p><input type="range" id="wait" min="0" max="6" value="0" tabindex="-1"><p class="sub">Could a stranger tell that it was me?</p><div id="verdict">${h.say}</div></div>
      <div class="crowd-dots hide" id="crowd">${h.crowd}</div>
      <p class="fine-print" id="counted">${h.counted}</p>`;
    },
  },
  watch: {
    on: 'mine',
    html: `
      ${big('start', ['Nobody can watch', 'from outside.'], { out: 'phone' })}
      ${big('phone', ['This bot can.'], { out: 'speaks', sub: 'With a key that only looks.' })}
      <div class="unseen" ${at('start', { out: 'phone', how: 'print', i: 2 })}><p>Your balance</p>${barOf('hidden', 17)}</div>
      <div class="first-says">${big('speaks', ['It speaks first.'])}</div><div class="second">${big('alone', ['It never', 'trades alone.'])}</div>
      <div class="bedside" ${at('phone', { how: 'print' })}>${locked('en').replace('<li>', `<li id="woke" ${at('fall', { how: 'pop' })}>`)}</div>
      <p class="fine-print" ${at('start')}>Real messages of the bot, with example numbers.</p>`,
  },
  prove: {
    on: 'night',
    html: `
      ${big('start', ['The bot can look.', 'Only your phone', 'can pay.'], { out: 'command' })}
      <div class="holders">
        <div ${at('server', { out: 'command', how: 'pop' })}><small>The bot’s server</small>${icon('eye', 54)}<b>View-only keys</b></div>
        <div class="pays" ${at('pays', { out: 'command', how: 'pop' })}><small>Your phone</small>${icon('key', 54)}<b>The key that moves money</b></div>
      </div>
      <div class="lost" ${at('server', { out: 'command' })}><p>Drained from the users of bots that could pay</p><div><span><b>$3 million</b>of one bot, September 2024</span><span><b>$953,000</b>of another, October 2026</span></div></div>
      <div class="terminal" ${at('command')}><div class="lights"><i></i><i></i><i></i></div><pre id="screen"><div>$ <b id="typed"></b></div></pre></div>
      <p class="fine-print" ${at('command')}>Shortened: it makes 14 checks. The app that opens from the chat comes from this server, too. What that means stands on the web page.</p>`,
  },
  limits: {
    on: 'naked',
    html: `
      ${big('start', ['What it cannot hide,', 'it tells you.'])}
      <dl class="cannot">
        ${CANNOT.map(([cue, sign, head, text], i) => `<div ${at('start', { i: 3 + i * 1.5 })}><span ${at(cue)}><dt>${head}</dt><dd>${icon(sign, 44)}${text}</dd></span></div>`).join('')}
      </dl>
      <p class="fine-print" ${at('small', { i: 6 })}>The bot’s server sees what you have and trade, to warn you. AnomaPay’s servers see each trade with its amounts and can add up what you have, but get no name. Telegram can read the chat.</p>`,
  },
  end: {
    on: 'end',
    html: `
      ${big('start', ['Try it now,', 'in your browser.'], { out: 'look', sub: 'Pretend money, real prices, no account.<br>Or look up your own wallet address.' })}
      <div class="qr-card" ${at('start', { out: 'look', how: 'pop', i: 5 })}><div id="qr"></div><p>mycyi1994-hash.github.io/BinanceHACK</p></div>
      <div class="let"><p ${at('there')}>The trade is there for everyone.</p><p ${at('not')}>Who made it is not.</p><h1 ${at('look')}>Let them look.</h1></div>
      <div class="lean" ${at('look', { how: 'print', i: 3 })}>${slip('en', { time: '18:42:07', paid: '3 USDT', got: '742,500 PEPE', note: '' })}</div>
      <div class="last-line" ${at('look', { i: 6 })}><span>${logo(40)}<b>AnomaEASY</b></span><span>mycyi1994-hash.github.io/BinanceHACK</span><span>Open source, MIT. Independent:<br>not made by Anoma, AnomaPay, Binance or Telegram.</span></div>`,
  },
};

// ---------- time ----------

/** Something changed since the last picture. */
let dirty = true;
const watch = new MutationObserver(() => (dirty = true));
const EVERYTHING = { subtree: true, childList: true, attributes: true, characterData: true };

const clocks = new WeakMap<Animation, number>();
/** Moves every animation of a document forward. One that is new starts at its beginning. */
function run(doc: Document, ms: number): boolean {
  let moved = false;
  for (const a of doc.getAnimations()) {
    const before = clocks.get(a);
    const end = Number(a.effect?.getComputedTiming().endTime ?? 0);
    if (before !== undefined && before >= end) continue;
    const now = before === undefined ? 0 : before + ms;
    clocks.set(a, now);
    if (before === undefined) a.pause();
    if (now >= end) a.finish();
    else a.currentTime = now;
    moved = true;
  }
  return moved;
}

const tweens = new Set<{ at: number; ms: number; draw: (part: number) => void }>();
const ease = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
const tween = (ms: number, draw: (part: number) => void) => void tweens.add({ at: 0, ms, draw });
/** What the page itself would leave to the browser's smooth scrolling. */
function scroll(box: Element | Window, to: number, ms: number): void {
  const from = 'scrollY' in box ? box.scrollY : box.scrollTop;
  tween(ms, (part) => box.scrollTo({ top: from + (to - from) * ease(part), behavior: 'instant' }));
}

// ---------- the phone ----------

const frame = () => document.getElementById('app') as HTMLIFrameElement | null;
const inside = () => frame()!.contentDocument!;
const find = (selector: string, inApp: boolean) => (inApp ? (frame()?.contentDocument ?? null) : document)?.querySelector<HTMLElement>(selector) ?? null;

const safe = new Map<string, string>();
/** Telegram around the app: a way back, closing, and the phone's safe place for a secret. */
window.addEventListener('message', (e) => {
  if (typeof e.data !== 'string' || !e.data.startsWith('{"eventType"')) return;
  const { eventType, eventData } = JSON.parse(e.data);
  const answer = (type: string, data: object) => frame()!.contentWindow!.postMessage(JSON.stringify({ eventType: type, eventData: { req_id: eventData.req_id, ...data } }), '*');
  if (eventType === 'web_app_close') el('mini').classList.remove('shown');
  if (eventType === 'web_app_setup_back_button') el('way').innerHTML = eventData.is_visible ? `${icon('back', 20)}Back` : `${icon('x', 20)}Close`;
  const [, store, what] = /^web_app_(secure|device)_storage_(save|get)_key$/.exec(eventType) ?? [];
  if (what === 'save') safe.set(store + eventData.key, eventData.value), answer(`${store}_storage_key_saved`, {});
  if (what === 'get') answer(`${store}_storage_key_received`, { value: safe.get(store + eventData.key) ?? null });
});

/** Puts a message at the end of the chat in the phone, or in the place of an older one. */
function put(html: string, className: string, card = '', over = ''): void {
  const log = el('log');
  const div = document.createElement('div');
  div.className = `${className} come`;
  div.innerHTML = html;
  div.dataset.card = card;
  const old = over && log.querySelector(`[data-card="${over}"]`);
  if (old) old.replaceWith(div);
  else log.append(div);
  const tall = div.offsetHeight > log.clientHeight - 60;
  scroll(log, tall ? div.offsetTop - log.offsetTop - 12 : log.scrollHeight, 320);
}

const film = {
  open(name: string) {
    const scene = SCENES[name];
    el('film').dataset.on = scene.on;
    el('film').style.transition = '';
    el('scene').innerHTML = typeof scene.html === 'string' ? scene.html : scene.html();
    el('scene').className = `s-${name}`;
    el('wipe').className = '';
  },
  /** Turns the time forward, and says whether anything looks different now. */
  step(ms: number, story: number): boolean {
    let moved = tweens.size > 0;
    film.turn(story);
    for (const t of tweens) {
      t.at = Math.min(t.ms, t.at + ms);
      t.draw(t.at / t.ms);
      if (t.at === t.ms) tweens.delete(t);
    }
    moved = run(document, ms) || moved;
    const app = frame()?.contentDocument;
    // What the app itself moves belongs to the story: when that is shown faster, so is this.
    if (app) moved = run(app, story) || moved;
    moved ||= dirty || watch.takeRecords().length > 0;
    dirty = false;
    return moved;
  },
  /** Stops what has begun to move by itself, at its beginning. */
  hold: (): boolean => [document, frame()?.contentDocument].some((doc) => doc && doc.getAnimations().some((a) => !clocks.has(a)) && run(doc, 0)),
  /** Only the clocks: what was asked of the page and the app for later happens now. */
  turn(ms: number) {
    for (const w of [window, frame()?.contentWindow] as any[]) w?.__turn?.(ms);
  },
  cue(name: string) {
    const leaving = document.querySelectorAll(`[data-out~="${name}"]`);
    for (const e of leaving) e.classList.add('went');
    for (const e of document.querySelectorAll<HTMLElement>(`[data-in~="${name}"]`)) {
      // What takes the place of something waits until that has gone.
      if (leaving.length) e.style.setProperty('--wait', '240ms');
      e.classList.add('came');
    }
  },
  /** The ground changes its colour while the scene goes on. */
  on(kind: Ground) {
    el('film').style.transition = 'background .5s cubic-bezier(.6, 0, .2, 1), color .3s';
    el('film').dataset.on = kind;
  },
  wipe: (kind: Ground) => void (el('wipe').className = kind),
  /** Where something is in the picture. */
  where(selector: string, inApp: boolean): { x: number; y: number } {
    const r = find(selector, inApp)!.getBoundingClientRect();
    if (!inApp) return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
    const f = frame()!.getBoundingClientRect();
    const s = f.width / frame()!.offsetWidth;
    return { x: f.x + (r.x + r.width / 2) * s, y: f.y + (r.y + r.height / 2) * s };
  },
  /** Whoever taps a message sees what lay under its cover. */
  reveal: (selector: string) => uncoverAll(document.querySelector(selector)!),
  text: (inApp: boolean) => ((inApp ? inside() : document).body.innerText || '').replace(/\u00a0/g, ' ').slice(0, 600),
  there: (selector: string, inApp: boolean) => Boolean(find(selector, inApp)?.getClientRects().length),
  click: (selector: string, inApp: boolean) => find(selector, inApp)!.click(),
  write(selector: string, text: string) {
    const e = document.querySelector<HTMLInputElement>(selector)!;
    if (e.tagName === 'INPUT') e.value = text;
    else e.textContent = text;
    dirty = true;
  },
  html: (selector: string, html: string, inApp = false) => void (find(selector, inApp)!.innerHTML = html),
  /** One more line in the terminal. */
  print(html: string) {
    const div = document.createElement('div');
    div.innerHTML = html;
    el('screen').append(div);
    scroll(el('screen'), el('screen').scrollHeight, 120);
  },
  toggle: (selector: string, name: string, yes = true) => void document.querySelector(selector)!.classList.toggle(name, yes),

  /** The phone, so that the point (x, y) of its own 390 × 764 lies at (toX, toY) of the picture. */
  look(scale: number, x: number, y: number, toX: number, toY: number, ms: number) {
    const p = el('phone');
    p.style.transition = `transform ${ms}ms cubic-bezier(.6, 0, .2, 1)`;
    p.style.transform = `translate(${toX - x * scale}px, ${toY - y * scale}px) scale(${scale})`;
  },
  me: (text: string) => put(`<span class="t">${esc(text)}</span>`, 'm me'),
  bot: (r: Reply) => put(`<div class="m bot">${message(uncover(r.text), SITE.en.paper)}</div>${r.buttons?.length ? `<div class="keys">${r.buttons.map((line) => `<div>${line.map((b) => `<button${b.webApp ? ' data-app="yes"' : ''} data-does="${esc(b.data ?? '')}" class="${KEY[b.style ?? 'plain']}"><span class="t">${esc(b.text)}</span></button>`).join('')}</div>`).join('')}</div>` : ''}`, 'msg', r.card ?? r.replaces, r.replaces),
  /** A day between two messages, as Telegram writes it. */
  day: (text: string) => put(`<span>${esc(text)}</span>`, 'day'),
  /** What a button of the bot asks for. */
  does: (selector: string) => document.querySelector<HTMLElement>(selector)!.dataset.does!,
  /** Only the newest message can still be answered: the buttons of the ones before it are not looked for any more. */
  answered: () => {
    for (const b of document.querySelectorAll<HTMLElement>('#log .keys button')) delete b.dataset.app;
  },
  /** Draws the eye to what the bot says about this order. */
  mark(word: string, how: 'bad' | 'good') {
    const said = [...document.querySelectorAll('#log .m.bot')].at(-1)!;
    [...said.querySelectorAll('b')].find((b) => b.textContent!.includes(word))!.classList.add('marked', how);
  },
  /** Something that the app has noted before the film shows it. */
  keep: (name: string, value: string) => localStorage.setItem(name, value),
  /** The app is closed, so that nothing in it runs while days go by. */
  shut: () =>
    new Promise<void>((ok) => {
      const f = frame();
      if (!f?.src || f.src === 'about:blank') return ok();
      f.onload = () => ok();
      f.src = 'about:blank';
    }),
  typing(yes: boolean) {
    if (yes) put('<i></i><i></i><i></i>', 'm bot typing');
    else document.querySelector('.typing')?.remove();
  },
  load(address: string) {
    const f = frame()!;
    el('way').innerHTML = `${icon('x', 20)}Close`;
    return new Promise<void>((ok) => {
      f.onload = () => {
        const doc = inside();
        new MutationObserver(() => showExample(doc, EXAMPLE)).observe(doc, EVERYTHING);
        showExample(doc, EXAMPLE);
        watch.observe(doc, EVERYTHING);
        // The film presses with a finger, and no ring is drawn around what a finger has pressed.
        doc.head.append(Object.assign(doc.createElement('style'), { textContent: ':focus-visible { outline: 0 !important }' }));
        ok();
      };
      f.src = address;
    });
  },
  /** The slider of "how well hidden", and the crowd that comes with it. */
  wait(step: number, ms: number) {
    const slider = el<HTMLInputElement>('wait');
    const from = Number(slider.style.getPropertyValue('--at')) || 0;
    slider.step = 'any';
    tween(ms, (part) => {
      const now = from + (step / 6 - from) * ease(part);
      slider.value = String(now * 6);
      slider.style.setProperty('--at', String(now));
    });
    const h = hiding('en', step, 0);
    el('waited').textContent = h.waited;
    el('verdict').innerHTML = h.say;
    el('crowd').innerHTML = h.crowd;
  },
  finger(x: number, y: number, ms: number) {
    const f = el('finger');
    f.style.transition = `transform ${ms}ms cubic-bezier(.4, 0, .2, 1), opacity .2s`;
    f.style.transform = `translate(${x}px, ${y}px)`;
    f.style.opacity = '1';
  },
  press: (down: boolean) => void el('finger').classList.toggle('down', down),
  lift: () => void (el('finger').style.opacity = '0'),
};
document.body.innerHTML = '<div id="film"><div id="scene"></div><i id="finger"></i><i id="wipe"></i></div>';
watch.observe(document, EVERYTHING);
declare global {
  interface Window {
    film: typeof film;
  }
}
window.film = film;
export type Film = typeof film;
