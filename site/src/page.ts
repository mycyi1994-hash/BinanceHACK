// The web page as HTML, one function per part. Nothing here touches the browser: the build writes
// the English page into the file, so link previews, search engines and slow connections get all of
// it, and main.ts draws the same parts again in Korean and for what the visitor does in the chat.
import { barOf, discOf, esc, icon, kv, logo } from '../../miniapp/src/marks';
import { WORDS } from '../../src/bot/texts';
import { type Shelf, coinLabel, coinOf, shelfOf } from '../../src/core/coins';
import { CASH_SYMBOL, SNAPSHOT, chainOf } from '../../src/core/config';
import type { Crowd } from '../../src/core/crowd';
import { stepsIn } from '../../src/core/hiding';
import type { Lang } from '../../src/core/lang';
import { PRACTICE_FEE } from '../../src/core/practice';
import { type Step, type Verdict, follow } from '../../src/core/trail';
import { message } from './message';
import { SITE } from './texts';

export const chain = chainOf(SNAPSHOT);
export const SOURCE = 'https://github.com/mycyi1994-hash/BinanceHACK';
/** Nobody's address. */
const EXAMPLE_ADDRESS = '0x1234567890abcdef1234567890abcdef12345678';

/** Is the bot's server running, and where does the button in Telegram lead? Set in index.html. */
export interface Bot {
  on: boolean;
  link: string;
}

/** A coin on offer, as the bot calls it in that language. */
const coin = (symbol: string, lang: Lang) => coinOf(symbol, lang, chain.tokens.find((t) => t.symbol === symbol));

const eyes = (lang: Lang, id: string) =>
  `<div class="seg eyes" id="${id}" data-at="0">${[SITE[lang].eyes.mine, SITE[lang].eyes.others].map((l, i) => `<button type="button" data-at="${i}" aria-pressed="${i === 0}">${l}</button>`).join('')}</div>`;

/** The way in: Telegram once the bot's server runs, until then the app, which works on its own. */
const ways = (lang: Lang, bot: Bot) => {
  const h = SITE[lang].hero;
  const app = `<a class="pill${bot.on ? ' soft' : ''}" href="./app/">${h.app}</a>`;
  return `${bot.on ? `<a class="pill" href="${esc(bot.link)}">${h.telegram}</a>` : ''}${app}<a class="pill soft film" href="${FILM}AnomaEASY.mp4">${icon('play', 18)}${h.film}<small>${h.length}</small></a>`;
};

/** Where `npm run film` puts what the page shows of the film. */
const FILM = './film/';
/** The film, with subtitles in the language of the page. */
export const film = (lang: Lang): string => {
  const w = SITE[lang].film;
  const track = (l: Lang) => `<track kind="captions" srclang="${l}" label="${w.subtitles[l]}" src="${FILM}${l}.vtt"${l === lang ? ' default' : ''}>`;
  return `<button type="button" class="round" aria-label="${w.close}">${icon('x', 22)}</button><video controls playsinline poster="${FILM}poster.webp" src="${FILM}AnomaEASY.mp4">${track('en')}${track('ko')}</video>`;
};

// ---------- the first screen: what gets out, and what stays with you ----------

export interface Slip {
  time: string;
  /** Under the time: where this slip comes from. */
  note: string;
  paid: string;
  got: string;
}
export const EXAMPLE_SLIP = { time: '18:42:07', paid: '3 USDT', got: '742,500 PEPE' };

/** One entry of the public record: a page of black glass, with a bar where a name would be. */
export const slip = (lang: Lang, s: Slip): string => {
  const w = SITE[lang].paper;
  return `<div class="paper draw"><div class="cap"><span>${w.cap}</span><span>${w.anyone}</span></div>${kv(w.time, `${esc(s.time)}<small>${esc(s.note)}</small>`)}${kv(w.paid, esc(s.paid))}${kv(w.got, esc(s.got))}${kv(w.trader, barOf(w.hidden))}</div>`;
};

const hero = (lang: Lang, bot: Bot): string => {
  const w = SITE[lang];
  const [before, struck, after] = w.hero.two;
  const frog = coin('PEPE', lang).emoji;
  return `
<header class="hero">
  <div class="bar-top">
    <a class="name" href="./">${logo(34)}<b>AnomaEASY</b></a>
    <nav id="links" popover>${(['seen', 'how', 'limits'] as const).map((k) => `<a href="#${k}">${w.nav[k]}</a>`).join('')}<a href="${SOURCE}">${w.source}</a></nav>
    <button type="button" class="lang" id="lang" lang="${lang === 'ko' ? 'en' : 'ko'}" aria-label="${w.langLabel}">${w.otherLang}</button>
    <button type="button" class="round" id="menu" popovertarget="links" aria-label="${w.menu}">${icon('menu', 24)}</button>
  </div>
  <div class="sides">
  <div class="out">
    <div class="say-it">
      <h1>${w.hero.one}<br>${before}<span class="mine secret">${struck}</span>${after}</h1>
      <p class="lead">${w.hero.sub}</p>
      <div class="ways">${ways(lang, bot)}</div>
      ${bot.on ? '' : `<p class="small sub note">${w.hero.soon}</p>`}
    </div>
    <div class="slot">
      <p class="told"><b id="outcap">${w.hero.out}</b><small class="small sub">${w.hero.outNote}</small></p>
      <div class="slips" id="slips">${slip(lang, { ...EXAMPLE_SLIP, note: w.hero.example })}</div>
    </div>
  </div>
  <div class="in" id="in">
    <div class="wall" aria-hidden="true">${discOf()}${discOf(frog)}</div>
    <div class="coins" aria-hidden="true">${['TSLAB', 'WBNB'].map((s) => discOf(coin(s, lang).emoji)).join('')}</div>
    <div class="in-top"><p class="own" id="own">${w.hero.own}</p>${eyes(lang, 'eyes')}</div>
    <section class="chat" id="try" aria-label="${w.chat.label}">
      <div class="chat-top">${logo(38)}<span><b>AnomaEASY</b><small id="prices">${w.chat.prices.none}</small></span><button type="button" class="round" id="again" aria-label="${w.chat.again}" title="${w.chat.again}">${icon('again', 20)}</button></div>
      <div class="log" id="log" role="log" aria-live="polite"><noscript><p class="m bot">The bot in this window needs JavaScript. Everything else on this page can be read without it.</p><p class="m bot" lang="ko">이 대화창은 자바스크립트를 켜야 움직입니다.</p></noscript></div>
      <div class="chips" id="chips"></div>
      <form id="ask" autocomplete="off"><input id="line" type="text" maxlength="200" enterkeyhint="send" autocapitalize="off" spellcheck="false" placeholder="${w.chat.placeholder}" aria-label="${w.chat.placeholder}"><button aria-label="${w.chat.send}">${icon('up', 20, 2.4)}</button></form>
    </section>
    <p class="small real">${w.hero.real}</p>
  </div>
  </div>
</header>
<ul class="key bleed">${(['mine', 'naked', 'glass'] as const).map((k) => `<li class="${k}">${w.key[k]}</li>`).join('')}</ul>`;
};

// ---------- the same trades, looked up by a stranger ----------

export interface Seen {
  /** The visitor's own practice trades, not the example. */
  own: boolean;
  came: number;
  /** Newest first. */
  trades: Array<{ at: string; paid: string; got: string }>;
  holds: string[];
  change: string;
}
const EXAMPLE_SEEN = (lang: Lang): Seen => ({
  own: false,
  came: 100,
  trades: [
    { at: '18:42', paid: '3 USDT', got: '742,500 PEPE' },
    { at: '09:15', paid: '25 USDT', got: `0.0621 ${coinLabel(coinOf('TSLAB', lang))}` },
  ],
  holds: ['742,500 PEPE', `0.0621 ${coinLabel(coinOf('TSLAB', lang))}`, '72 USDT'],
  change: '+4.2%',
});

/** Two answers to the same search: an ordinary bot's, and this one's. */
export const answers = (lang: Lang, s: Seen = EXAMPLE_SEEN(lang)): string => {
  const w = SITE[lang].look;
  const bar = (width: number) => barOf(SITE[lang].paper.hidden, width);
  const open = (lines: string[]) => lines.map((l) => `<span class="open">${l}</span>`).join('');
  const more = s.trades.length > 4 ? [`+${s.trades.length - 4}`] : [];
  const trades = [...s.trades.slice(0, 4).map((t) => `<small>${esc(t.at)}</small>${esc(t.paid)} → ${esc(t.got)}`), ...more];
  const sheet = (head: string, rows: string[], note: string, kind: 'naked' | 'hidden') =>
    `<div class="answer ${kind}"><h3>${head}</h3><div class="paper${kind === 'naked' ? ' naked' : ''}">${rows.join('')}</div>${note}</div>`;
  return (
    sheet(w.ordinary, [kv(w.in, open([w.came(String(s.came))])), kv(w.bought, open(trades)), kv(w.holds, open(s.holds.map(esc))), kv(w.result, open([esc(s.change)]))], `<p>${w.ordinaryNote}</p><p class="small">${w.copy}</p>`, 'naked') +
    sheet(w.here, [kv(w.in, `<span>${w.into(String(s.came))}</span>`), kv(w.bought, bar(12)), kv(w.holds, bar(8)), kv(w.result, bar(4))], `<p>${w.hereNote}</p>`, 'hidden')
  );
};

const look = (lang: Lang): string => {
  const w = SITE[lang].look;
  return `
<section class="look night" id="seen">
  <div class="wrap">
    <div class="two"><h2>${w.head}</h2><p class="lead">${w.sub}</p></div>
    <div class="find">${icon('search', 26)}<span class="num">${EXAMPLE_ADDRESS}</span><small>${w.address}</small></div>
    <p class="whose" id="whose">${w.example}</p>
    <div class="answers" id="answers">${answers(lang)}</div>
  </div>
</section>`;
};

// ---------- how well hidden ----------

/** Minutes from the deposit to the trade, one per stop of the slider. */
const WAITS = [1, 10, 60, 360, 1440, 4320, 10080];
const DEPOSIT = 100;
/** What is traded: a part of it, or all but the few cents that AnomaPay keeps. */
const AMOUNTS = [10, DEPOSIT - PRACTICE_FEE];
/** The hidden records on BNB Chain as counted on 2026-12-22, for when no public node answers. */
const COUNTED: Crowd = { total: 11_659, day: 18, week: 280 };

/** About how many records other people add in that time, going by the last day and the last week. */
export const othersIn = (minutes: number, c: Crowd): number => Math.round(minutes <= 1440 ? (c.day * minutes) / 1440 : c.day + ((c.week - c.day) * (minutes - 1440)) / 8640);

/** The colours that light leaves on a rim of black glass, as in marks.css. */
const RIM = [['0', '#7de2ff'], ['.24', '#c4fc50'], ['.42', '#ffb06a'], ['.56', '#3a3a40'], ['.76', '#c58bff'], ['1', '#59c8ff']]
  .map(([at, colour]) => `<stop offset="${at}" stop-color="${colour}"/>`).join('');

/** The crowd as coins of black glass, laid out like a sunflower's seeds: one for each step others made, or for `each` of them. Yours is the lime one. */
function crowd(made: number, each: number, label: string): string {
  const n = Math.ceil(made / each) + 1;
  const step = Math.min(19, 92 / Math.sqrt(n));
  const you = Math.floor(n * 0.42);
  const coins = Array.from({ length: n }, (_, i) => {
    const r = step * Math.sqrt(i + 0.5) - (n === 1 ? step * 0.7 : 0);
    const a = i * 2.399963;
    return `<circle cx="${(r * Math.cos(a)).toFixed(1)}" cy="${(r * Math.sin(a)).toFixed(1)}" r="${(step * 0.6).toFixed(2)}"${i === you ? ' class="you"' : ''}/>`;
  });
  const rings = [36, 67, 98].map((r) => `<circle r="${r}"/>`).join('');
  return `<svg viewBox="-100 -100 200 200" role="img" aria-label="${esc(label)}"><linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">${RIM}</linearGradient><g class="rings">${rings}</g><g class="all" stroke="url(#rim)" stroke-width="${(step * 0.075).toFixed(2)}">${coins.join('')}</g></svg>`;
}

/** Everything in that section that changes when the slider or the amount moves. */
export function hiding(lang: Lang, wait: number, size: number, counted?: Crowd): { say: string; dots: string; crowd: string; counted: string; waited: string } {
  const w = SITE[lang].hide;
  const c = counted ?? COUNTED;
  const others = othersIn(WAITS[wait], c);
  const came: Step = { kind: 'in', at: 0, got: { symbol: CASH_SYMBOL, amount: DEPOSIT } };
  const trade: Step = { kind: 'trade', at: WAITS[wait] * 60_000, paid: { symbol: CASH_SYMBOL, amount: AMOUNTS[size] } };
  const v: Verdict = { about: 'trade', ...follow([came, trade], trade, () => others) };
  const bot = WORDS[lang].eye;
  const many = (n: number) => n.toLocaleString('en-US');
  const made = stepsIn(others);
  const each = Math.max(1, Math.ceil(made / 900));
  const text = w.dots(many(others), made, each);
  return {
    say: `<p class="level" data-level="${v.level}">${bot.level[v.level]}</p><div class="meter" data-level="${v.level}"><i></i><i></i><i></i></div><p>${bot.why(v, true)}</p>`,
    dots: text,
    crowd: crowd(made, each, text),
    counted: (counted ? w.counted : w.older)(many(c.total), many(c.day), many(c.week)),
    waited: w.waits[wait],
  };
}
/**
 * Everything that can stand in a place whose text changes with the slider. It lies there unseen, so
 * that the place is always as high as its longest text: the slider moves by itself, and nothing
 * below may jump.
 */
const unseen = (texts: string[], tag = 'div') => [...new Set(texts)].map((x) => `<${tag}>${x}</${tag}>`).join('');
export function rooms(lang: Lang, counted?: Crowd): { verdict: string; dots: string } {
  const all = WAITS.flatMap((_, wait) => AMOUNTS.map((_, size) => hiding(lang, wait, size, counted)));
  return { verdict: unseen(all.map((h) => h.say)), dots: unseen(all.map((h) => h.dots)) };
}
const place = (id: string, now: string, room: string) => `<div class="place"><div id="${id}">${now}</div><div class="room" id="${id}-room" aria-hidden="true">${room}</div></div>`;
/** Where the slider stands when the page opens: one day. */
export const START_WAIT = 4;

const hide = (lang: Lang): string => {
  const w = SITE[lang].hide;
  const h = hiding(lang, START_WAIT, 0);
  const room = rooms(lang);
  return `
<section class="hide" id="hidden">
  <div class="wrap split">
    <div class="ask-it">
      <h2>${w.head}</h2>
      <p class="lead">${w.sub}</p>
      <div class="panel">
        <label for="wait" class="place"><span>${w.put} <b id="waited">${h.waited}</b> ${w.later}</span><span class="room" aria-hidden="true">${unseen(w.waits.map((x) => `${w.put} <b>${x}</b> ${w.later}`), 'span')}</span></label>
        <input type="range" id="wait" min="0" max="${WAITS.length - 1}" step="1" value="${START_WAIT}" aria-label="${w.wait}" aria-valuetext="${h.waited}">
        <div class="ends small sub"><span>${w.waits[0]}</span><span>${w.waits.at(-1)}</span></div>
        <div class="line-of"><span class="sub">${w.amount}</span><div class="seg" id="size" data-at="0">${w.amounts.map((l, i) => `<button type="button" data-at="${i}" aria-pressed="${i === 0}">${l}</button>`).join('')}</div></div>
        <div class="verdict"><p class="sub">${w.ask}</p>${place('verdict', h.say, room.verdict)}</div>
      </div>
      <p class="small sub">${w.rule}</p>
    </div>
    <div class="crowd-side">
      ${eyes(lang, 'crowdeyes')}
      <div class="crowd-dots" id="crowd">${h.crowd}</div>
      <p class="which" id="which" aria-hidden="true">${w.find}</p>
      <div class="sub">${place('dots', h.dots, room.dots)}</div>
      <p class="small sub num" id="counted">${h.counted}</p>
    </div>
  </div>
</section>`;
};

// ---------- the four steps ----------

const SHOTS = ['open', 'deposit', 'approve', 'others'];
const steps = (lang: Lang): string => {
  const w = SITE[lang].steps;
  return `
<section class="steps" id="how">
  <div class="wrap"><div class="two"><h2>${w.head}</h2><p class="lead">${w.sub}</p></div></div>
  <ol class="phones wrap">${w.list
    .map(([title, text], i) => `<li><img src="./shots/${lang}-${SHOTS[i]}.webp" width="390" height="844" loading="lazy" decoding="async" alt="${esc(w.alt[i])}"><div><h3><i>${i + 1}</i>${title}</h3><p>${text}</p></div></li>`)
    .join('')}</ol>
</section>`;
};

// ---------- who sees and who can do what ----------

const who = (lang: Lang): string => {
  const w = SITE[lang].who;
  const bar = barOf(SITE[lang].paper.hidden, 7);
  const cell = (text: string) => (text === '#' ? bar : text);
  return `
<section class="who">
  <div class="wrap">
    <div class="two"><h2>${w.head}</h2><p class="lead">${w.sub}</p></div>
    <table><thead><tr><td></td>${w.cols.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead>
    <tbody>${w.rows.map(([name, ...cells], r) => `<tr><th scope="row">${name}</th>${cells.map((c, i) => `<td data-col="${esc(w.cols[i])}">${r === 0 && i === 3 ? `<b class="mine">${c}</b>` : cell(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>
    <div class="cards">
      <div class="proof"><h3>${w.prove}</h3><p>${w.proveSub}</p></div>
      <div class="cases"><h3>${w.cases.head}</h3><dl>${w.cases.list.map(([lost, whose]) => `<div><dt>${lost}</dt><dd>${whose}</dd></div>`).join('')}</dl><p>${w.cases.end}</p></div>
    </div>
  </div>
</section>`;
};

// ---------- the bot speaks first ----------

const first = (lang: Lang): string => {
  const w = SITE[lang].first;
  const bot = WORDS[lang];
  // Three of the bot's own messages, at three times of a day. The numbers are examples.
  const said: Array<[time: string, text: string]> = [
    ['03:12', bot.stop(coin('PEPE', lang), -11.4, 10, 8.86, 10)],
    ['09:14', bot.planDue(coin('WBNB', lang), 5, bot.when({ every: 'day', hour: 9, minute: 0 }), 871.2)],
    ['14:26', bot.alertHit(coin('TSLAB', lang), 440, 440.6, 4.6)],
  ];
  const shelves: Array<[Shelf, string]> = [['meme', w.memes], ['stock', w.stocks], ['coin', w.coins]];
  const all = shelves.map(([s, title]) => ({ title, coins: shelfOf(chain, s, lang) }));
  return `
<section class="first">
  <div class="wrap split">
    <div><h2>${w.head}</h2><p class="lead">${w.sub}</p><p class="small">${w.note}</p></div>
    <ul class="notes">${said.map(([time, text]) => `<li><span class="who-says">${logo(20)}AnomaEASY<time>${time}</time></span><p>${message(text.replace(/\n+/g, '\n'), SITE[lang].paper.hidden)}</p></li>`).join('')}</ul>
  </div>
  <div class="wrap shelf">
    <div class="two"><h3>${w.shelf(all.reduce((n, s) => n + s.coins.length, 0))}</h3><p>${w.shelfSub}</p></div>
    ${all.map((s) => `<div class="row"><h4>${s.title}</h4><div>${s.coins.map((c) => `<button type="button" data-coin="${esc(c.symbol)}">${discOf(c.emoji)}<span>${esc(coinLabel(c))}</span></button>`).join('')}</div></div>`).join('')}
  </div>
</section>`;
};

// ---------- limits, questions, the end ----------

const limits = (lang: Lang): string => {
  const w = SITE[lang].limits;
  return `
<section class="limits" id="limits">
  <div class="wrap">
    <div class="two"><h2>${w.head}</h2><p class="lead">${w.sub}</p></div>
    <dl>${w.list.map(([name, text]) => `<div><dt>${name}</dt><dd>${text}</dd></div>`).join('')}</dl>
  </div>
</section>`;
};

const questions = (lang: Lang): string => {
  const w = SITE[lang].ask;
  return `
<section class="questions">
  <div class="wrap split">
    <div><h2>${w.head}</h2>${discOf('?')}</div>
    <div>${w.list.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}${icon('plus', 22)}</summary><p>${a}</p></details>`).join('')}</div>
  </div>
</section>`;
};

const end = (lang: Lang, bot: Bot): string => {
  const w = SITE[lang];
  return `
<footer class="end night">
  <div class="wrap">
    <div class="last"><div><p class="lead">${w.end.sub}</p><div class="ways">${ways(lang, bot)}</div></div>${slip(lang, { ...EXAMPLE_SLIP, note: '' })}</div>
    <h2>${w.end.head}</h2>
    <div class="fine small"><p>${w.end.unofficial} ${w.end.entry}</p><p><a href="${SOURCE}">${w.source}</a><a href="${SOURCE}/blob/HEAD/LICENSE">${w.end.licence}</a></p></div>
  </div>
</footer>`;
};

export const page = (lang: Lang, bot: Bot): string =>
  `<a class="strip gone" id="have" href="./app/"><span>${SITE[lang].wallet.have}</span><b>${SITE[lang].wallet.open}${icon('chev', 16, 2.4)}</b></a>` +
  hero(lang, bot) + `<main>${look(lang)}${hide(lang)}${steps(lang)}${who(lang)}${first(lang)}${limits(lang)}${questions(lang)}</main>` + end(lang, bot);
