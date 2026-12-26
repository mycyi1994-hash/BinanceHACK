// The web page as HTML, one function per part. Nothing here touches the browser: the build writes
// the English page into the file, so link previews, search engines and slow connections get all of
// it, and main.ts draws the same parts again in Korean and for what the visitor does in the chat.
import { barOf, bound, discOf, esc, icon, logo, onPage, slogan, twoPages } from '../../miniapp/src/marks';
import { WORDS } from '../../src/bot/texts';
import { coinLabel, coinOf, shelfOf } from '../../src/core/coins';
import { company } from '../../src/core/company';
import { CASH_SYMBOL, SNAPSHOT, chainOf } from '../../src/core/config';
import type { Mark } from '../../src/core/crowd';
import { EXAMPLE_ADDRESS, EXAMPLE_TRADE, shortAddress } from '../../src/core/format';
import { type Level, USUAL } from '../../src/core/hiding';
import type { Lang } from '../../src/core/lang';
import { SOURCE } from '../../src/core/places';
import { PRACTICE_FEE } from '../../src/core/practice';
import { DEFAULT_RULES } from '../../src/core/rules';
import { type Step, type Verdict, follow } from '../../src/core/trail';
import { look } from './look';
import { message } from './message';
import { SITE } from './texts';

export const chain = chainOf(SNAPSHOT);

/** Is the bot's server running, and where does the button in Telegram lead? Set in index.html. */
export interface Bot {
  on: boolean;
  link: string;
}

/** A coin on offer, as the bot calls it in that language. */
const coin = (symbol: string, lang: Lang) => coinOf(symbol, lang, chain.tokens.find((t) => t.symbol === symbol));

const eyes = (lang: Lang, id: string) =>
  `<div class="seg eyes" id="${id}" role="group" aria-label="${SITE[lang].eyes.view}" data-at="0">${[SITE[lang].eyes.mine, SITE[lang].eyes.others].map((l, i) => `<button type="button" data-at="${i}" aria-pressed="${i === 0}">${l}</button>`).join('')}</div>`;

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
  return `<button type="button" class="round" aria-label="${w.close}">${icon('x', 22)}</button><video controls playsinline poster="${FILM}poster.webp" src="${FILM}AnomaEASY.mp4">${track('en')}${track('ko')}</video><p class="spoken" aria-hidden="true"></p>`;
};

// ---------- the first screen: what gets out, and what stays with you ----------

interface Slip {
  time: string;
  /** Under the time: where this slip comes from. */
  note: string;
  paid: string;
  got: string;
}
export const EXAMPLE_SLIP = { time: '18:42:07', ...EXAMPLE_TRADE };

/** One entry of the public record: a page of black glass, with a bar where a name would be. */
export const slip = (lang: Lang, s: Slip): string => {
  const w = SITE[lang].paper;
  const rows: Array<[string, string]> = [[w.time, `${esc(s.time)} <small>${esc(s.note)}</small>`], [w.paid, esc(s.paid)], [w.got, esc(s.got)]];
  const page = (head: string, other: string, name: string, who: string) => ({ same: onPage(head, w.anyone, rows, other), whose: w.trader, name, who });
  return bound(twoPages([page(w.cap, w.asOrdinary, w.here, barOf(w.hidden)), page(w.asOrdinary, w.cap, w.ordinary, `<span class="open">${shortAddress(EXAMPLE_ADDRESS)}</span>`)]));
};
/** What lies there before the visitor has traded, and says that it is an example. */
export const exampleSlip = (lang: Lang): string => slip(lang, { ...EXAMPLE_SLIP, note: SITE[lang].hero.example });

/** The three colours at the foot of the first screen, and the part of the page each leads to. Where they stand, the bar leaves these ways out. */
const IN_KEY = [['mine', 'who'], ['naked', 'seen'], ['glass', 'hidden']] as const;

/** It stays at the top. Once the buttons of the first screen are out of sight, it has them too: see `past` in main.ts. */
const bar = (lang: Lang, bot: Bot): string => {
  const w = SITE[lang];
  return `
<header class="bar-top" id="bar">
  <a class="name" href="#page">${logo(32)}<b>AnomaEASY</b></a>
  <nav id="links" popover>${(Object.keys(w.nav) as Array<keyof typeof w.nav>).map((k) => `<a href="#${k}"${IN_KEY.some(([, to]) => to === k) ? ' class="keyed"' : ''}>${w.nav[k]}</a>`).join('')}<a href="${SOURCE}">${w.source}</a></nav>
  <button type="button" class="pill soft later" id="back">${w.hero.bar.back}${icon('up', 17)}</button>
  <a class="pill later" href="${bot.on ? esc(bot.link) : './app/'}"><span>${bot.on ? w.hero.bar.telegram : w.hero.bar.app}</span></a>
  <button type="button" class="lang" id="lang" lang="${lang === 'ko' ? 'en' : 'ko'}">${w.otherLang}</button>
  <button type="button" class="round" id="menu" popovertarget="links" aria-label="${w.menu}">${icon('menu', 24)}</button>
</header>`;
};

/** The kinds of things that can be traded, in the order in which they are named. */
const KINDS = ['meme', 'stock', 'coin'] as const;
const goods = (lang: Lang) => KINDS.map((kind) => ({ kind, coins: shelfOf(chain, kind, lang) }));
const countOf = (lang: Lang) => goods(lang).reduce((n, { coins }) => n + coins.length, 0);

/** All of them. It opens over the page from its first sentence, without any script, too. */
const shelf = (lang: Lang): string => {
  const w = SITE[lang].shelf;
  const titles: Record<(typeof KINDS)[number], string> = { meme: w.memes, stock: w.stocks, coin: w.coins };
  const rows = goods(lang).map(({ kind, coins }) => `<h3>${titles[kind]}<small>${coins.length}</small></h3><div class="row">${coins.map((c) => `<button type="button" data-coin="${esc(c.symbol)}">${discOf(c.emoji)}<span>${esc(coinLabel(c))}</span></button>`).join('')}</div>`);
  return `<div class="shelf" id="shelf" popover role="dialog" aria-labelledby="shelfhead"><div class="shelf-top"><h2 id="shelfhead">${w.head(countOf(lang))}</h2><button type="button" class="round" popovertarget="shelf" popovertargetaction="hide" aria-label="${w.close}">${icon('x', 22)}</button></div><p>${w.sub}</p>${rows.join('')}</div>`;
};

const hero = (lang: Lang, bot: Bot): string => {
  const w = SITE[lang];
  const [before, struck, after] = w.hero.two;
  const frog = coin('PEPE', lang).emoji;
  return `
<div class="hero">
  <div class="sides">
  <div class="out">
    <div class="say-it">
      ${slogan(`${w.hero.one}<br>${before}<span class="mine secret">${struck}</span>${after}`)}
      <p class="lead what">${w.hero.what(countOf(lang))} <button type="button" popovertarget="shelf">${w.hero.all}${icon('chev', 17)}</button></p>
      <div class="sametrade">${exampleSlip(lang)}<p class="told"><b>${w.hero.out}</b></p></div>
      <p class="lead">${w.hero.sub}</p>
      <div class="begin"><div class="ways">${ways(lang, bot)}</div>${bot.on ? '' : `<p class="small sub note">${w.hero.soon}</p>`}</div>
    </div>
    <div class="slot">
      <p class="told"><b id="outcap">${w.hero.out}</b><small class="small sub" id="outnote"></small></p>
      <div class="slips" id="slips">${exampleSlip(lang)}</div>
    </div>
  </div>
  <div class="in" id="in">
    <div class="wall" aria-hidden="true">${discOf(frog)}</div>
    <div class="coins" aria-hidden="true">${['TSLAB', 'WBNB'].map((s) => discOf(coin(s, lang).emoji)).join('')}</div>
    <div class="in-top"><p class="own" id="own">${w.hero.own}</p>${eyes(lang, 'eyes')}</div>
    <section class="chat" id="try" aria-label="${w.chat.label}">
      <div class="chat-top">${logo(38)}<span><b>AnomaEASY</b><small id="prices">${w.chat.prices.none}</small></span><button type="button" class="round" id="again" aria-label="${w.chat.again}" title="${w.chat.again}">${icon('again', 20)}</button></div>
      <div class="log" id="log" role="log" aria-live="off"><noscript><p class="m bot">The bot in this window needs JavaScript. Everything else on this page can be read without it.</p><p class="m bot" lang="ko">이 채팅창은 자바스크립트를 켜야 움직입니다.</p></noscript></div>
      <p class="guide" id="guide" aria-live="off"></p>
      <div class="chips" id="chips"></div>
      <form id="ask" autocomplete="off"><input id="line" type="text" maxlength="200" enterkeyhint="send" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${w.chat.placeholder}" aria-label="${w.chat.placeholder}"><button aria-label="${w.chat.send}">${icon('up', 20)}</button></form>
    </section>
    ${bot.on ? `<p class="small real">${w.hero.real}</p>` : ''}
  </div>
  </div>
</div>
<ul class="key">${IN_KEY.map(([k, to]) => `<li><a class="${k}" href="#${to}">${w.key[k]}${icon('down', 18)}</a></li>`).join('')}</ul>
${shelf(lang)}`;
};

// ---------- how well hidden ----------

const MIN = 60_000;
const DEPOSIT = 100;
/** What is traded: a coffee's worth, a usual amount, or all but the few cents that AnomaPay keeps. */
const AMOUNTS = [1, USUAL, DEPOSIT - PRACTICE_FEE];
/**
 * The stops of the slider: so many minutes from the deposit to the trade. And for when no public node answers: how many times
 * others had put in or spent as much as each of the amounts within such a wait, up to December 26, 2026 on BNB Chain.
 */
const STOPS = [
  { minutes: 1, times: [0, 0, 0] }, { minutes: 60, times: [0, 0, 0] }, { minutes: 1440, times: [1, 0, 0] }, { minutes: 4320, times: [4, 1, 0] },
  { minutes: 10_080, times: [10, 2, 0] }, { minutes: 20_160, times: [18, 3, 0] }, { minutes: 40_320, times: [61, 22, 0] },
];
/** All that lay in AnomaPay then. */
const LAY = 1_827;
/** The same for the bot in the chat: whoever is quicker than the nodes, or has none that answers, is to hear from it what the slider says. */
export function countedThen(now: number): Mark[] {
  const marks: Mark[] = [{ at: now, total: 1, there: { [CASH_SYMBOL]: LAY } }];
  const older = (at: number, more: number) => marks.unshift({ at, total: 1, there: { [CASH_SYMBOL]: marks[0]!.there![CASH_SYMBOL]! + more } });
  let before = { minutes: 0, times: [0, 0, 0] };
  for (const stop of STOPS) {
    // Of every amount as many as came on top in this stretch of time, one after the other.
    const more = stop.times.map((n, i) => n - before.times[i]!);
    const spent = AMOUNTS.flatMap((amount, i) => Array<number>(more[i]! - (more[i + 1] ?? 0)).fill(amount));
    const from = before.minutes;
    spent.forEach((amount, i) => older(now - (from + ((stop.minutes - from) * (i + 1)) / (spent.length + 1)) * MIN, amount));
    older(now - stop.minutes * MIN, 0);
    before = stop;
  }
  return marks;
}

/** So often others have put in or spent as much in the time that somebody has waited. */
const othersIn = (marks: Mark[], minutes: number, amount: number): number | undefined => {
  const now = marks.at(-1)!.at;
  return company(marks, now - minutes * MIN, now, { symbol: CASH_SYMBOL, amount }, []);
};

/** The colours that light leaves on a rim of black glass. */
const RIM = [['0', '#63dcff'], ['.24', '#c4fc50'], ['.42', '#ff7f6a'], ['.56', '#2b2b2f'], ['.76', '#8c7bff'], ['1', '#59c8ff']]
  .map(([at, colour]) => `<stop offset="${at}" stop-color="${colour}"/>`).join('');

/**
 * The crowd as coins of black glass, laid out like a sunflower's seeds: one for each time that others have put in or spent as much, in
 * the order in which they came. Yours is the lime one and the last, so that it lies above whatever it passes.
 */
function crowd(others: number): string {
  const n = others + 1;
  const step = Math.min(19, 92 / Math.sqrt(n));
  const you = Math.floor(n * 0.42);
  const seat = (i: number) => {
    const r = step * Math.sqrt(i + 0.5) - (n === 1 ? step * 0.7 : 0);
    const a = i * 2.399963;
    return `style="transform:translate(${(r * Math.cos(a)).toFixed(1)}px,${(r * Math.sin(a)).toFixed(1)}px)" r="${(step * 0.6).toFixed(2)}"`;
  };
  const coins = [...Array.from({ length: n - 1 }, (_, i) => `<circle ${seat(i < you ? i : i + 1)}/>`), `<circle class="you" ${seat(you)}/>`];
  const rings = [36, 67, 98].map((r) => `<circle r="${r}"/>`).join('');
  return `<svg viewBox="-100 -100 200 200" aria-hidden="true"><linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">${RIM}</linearGradient><g class="rings">${rings}</g><g class="all" stroke="url(#rim)" stroke-width="${(step * 0.075).toFixed(2)}">${coins.join('')}</g></svg>`;
}

/** Everything in that section that changes when the slider or the amount moves, as HTML. `counted`: nothing as long as no node has answered. */
export function hiding(lang: Lang, wait: number, size: number, counted?: Mark[]): { level: Level; say: string; dots: string; crowd: string; counted: string; waited: string } {
  const w = SITE[lang].hide;
  const marks = counted ?? countedThen(Date.now());
  const { minutes } = STOPS[wait]!;
  const amount = AMOUNTS[size]!;
  const came: Step = { kind: 'in', at: 0, got: { symbol: CASH_SYMBOL, amount: DEPOSIT } };
  const trade: Step = { kind: 'trade', at: minutes * MIN, paid: { symbol: CASH_SYMBOL, amount } };
  const v: Verdict = { about: 'trade', unsure: [], ...follow([came, trade], trade, () => othersIn(marks, minutes, amount)) };
  const bot = WORDS[lang].eye;
  const others = othersIn(marks, minutes, amount) ?? 0;
  const month = (sum: number) => othersIn(marks, STOPS.at(-1)!.minutes, sum) ?? 0;
  return {
    level: v.level,
    say: bound(`<p class="level" data-level="${v.level}">${bot.level[v.level]}</p><p>${bot.why(v)}</p>`),
    dots: bound(w.dots(others, w.amounts[size]!)),
    crowd: crowd(others),
    counted: bound((counted ? w.counted : w.older)(Math.round(marks.at(-1)!.there![CASH_SYMBOL]!).toLocaleString('en-US'), month(USUAL), month(1))),
    waited: bound(w.waits[wait]!),
  };
}
/**
 * Everything that can stand in a place whose text changes with the slider. It lies there unseen, so
 * that the place is always as high as its longest text: the slider moves by itself, and nothing
 * below may jump.
 */
const unseen = (texts: string[], tag = 'div') => [...new Set(texts)].map((x) => `<${tag}>${x}</${tag}>`).join('');
export function rooms(lang: Lang, marks?: Mark[]): { verdict: string; dots: string } {
  const all = STOPS.flatMap((_, wait) => AMOUNTS.map((_, size) => hiding(lang, wait, size, marks)));
  return { verdict: unseen(all.map((h) => h.say)), dots: unseen(all.map((h) => h.dots)) };
}
const place = (id: string, now: string, room: string) => `<div class="place"><div id="${id}">${now}</div><div class="room" id="${id}-room" aria-hidden="true">${room}</div></div>`;
/** Where the slider and the amount stand when the page opens. */
export const START_WAIT = 6;
export const START_SIZE = 1;

const hide = (lang: Lang): string => {
  const w = SITE[lang].hide;
  const h = hiding(lang, START_WAIT, START_SIZE);
  const room = rooms(lang);
  return `
<section class="hide" id="hidden">
  <div class="wrap split">
    <div class="ask-it">
      <h2>${w.head}</h2>
      <p class="lead">${w.sub}</p>
      <div class="panel">
        <label for="wait" class="place"><span>${w.put} <b id="waited">${h.waited}</b> ${w.later}</span><span class="room" aria-hidden="true">${unseen(w.waits.map((x) => `${w.put} <b>${x}</b> ${w.later}`), 'span')}</span></label>
        <input type="range" id="wait" min="0" max="${STOPS.length - 1}" step="1" value="${START_WAIT}" aria-label="${w.wait}" aria-valuetext="${w.waits[START_WAIT]}">
        <div class="ends small sub" aria-hidden="true"><span>${w.waits[0]}</span><span>${w.waits.at(-1)}</span></div>
        <div class="line-of"><span class="sub" aria-hidden="true">${w.amount}</span><div class="seg three" id="size" role="group" aria-label="${w.amount}" data-at="${START_SIZE}">${w.amounts.map((l, i) => `<button type="button" data-at="${i}" aria-pressed="${i === START_SIZE}">${l}</button>`).join('')}</div></div>
        <div class="verdict"><p class="sub">${w.ask}</p>${place('verdict', h.say, room.verdict)}<div class="how-well" aria-hidden="true"><small class="sub">${w.meter}</small><div class="meter" id="meter" data-level="${h.level}"><i></i><i></i><i></i></div></div></div>
      </div>
      <p class="small sub">${w.rule}</p>
    </div>
    <div class="crowd-side">
      ${eyes(lang, 'crowdeyes')}
      <div class="crowd-dots" id="crowd">${h.crowd}</div>
      <div class="place tells"><p class="which">${w.find}</p><div class="sub">${place('dots', h.dots, room.dots)}</div></div>
      <p class="small sub num" id="counted">${h.counted}</p>
    </div>
  </div>
</section>`;
};

// ---------- the four steps ----------

/** Of each screen of the app the piece that its step is about, by day and by night. None is higher than this, and what is lower stands in the middle. */
export const PIECES = ['open', 'deposit', 'approve', 'others'] as const;
export const PIECE = { width: 340, height: 362 };
const steps = (lang: Lang): string => {
  const w = SITE[lang].steps;
  const shot = (name: string, alt: string) =>
    `<picture><source srcset="./shots/${lang}-${name}-dark.webp" media="(prefers-color-scheme: dark)"><img src="./shots/${lang}-${name}.webp" width="${PIECE.width}" height="${PIECE.height}" loading="lazy" decoding="async" alt="${esc(alt)}"></picture>`;
  return `
<section class="steps" id="how">
  <div class="wrap"><div class="two"><h2>${w.head}</h2><p class="lead">${w.sub}</p></div></div>
  <ol class="pieces wrap">${w.list.map(([title, text], i) => `<li><div><h3><i aria-hidden="true">${i + 1}</i>${title}</h3><p>${text}</p></div>${shot(PIECES[i]!, w.alt[i]!)}</li>`).join('')}</ol>
  <div class="wrap"><p class="care">${icon('alert', 24)}<span>${w.care}</span></p></div>
</section>`;
};

// ---------- who sees and who can do what ----------

const who = (lang: Lang): string => {
  const w = SITE[lang].who;
  const bar = barOf(SITE[lang].paper.hidden, 7);
  const cell = (text: string) => (text === '#' ? bar : text);
  const more = (to: string, text: string) => `<a href="${SOURCE}/${to}" rel="noopener" target="_blank">${text}${icon('out', 15)}</a>`;
  const cards = `<div class="cards">
      <div class="proof"><h3>${w.prove}</h3><p>${w.proveSub}</p><p>${more('blob/HEAD/scripts/prove-server.ts', w.proof.test)}${more('actions/workflows/checks.yml', w.proof.runs)}</p></div>
      <div class="cases"><h3>${w.cases.head}</h3><dl>${w.cases.list.map(([lost, whose]) => `<div><dt>${lost}</dt><dd>${whose}</dd></div>`).join('')}</dl><p>${w.cases.end}</p></div>
    </div>`;
  // Where the table has no room for its columns, a sentence under each name says what they say, and in the end a second one.
  return `
<section class="who" id="who">
  <div class="wrap">
    <div class="two"><h2>${w.head}</h2><p class="lead">${w.sub}</p></div>
    ${cards}
    <table><thead><tr><td><small>${w.sees}</small></td>${w.cols.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead>
    <tbody>${w.rows.map(([name, sees, ...cells], r) => `<tr><th scope="row">${name}<small>${sees}</small><small class="spend">${w.cols[3]}: <b>${cells[3]}</b></small></th>${cells.map((c, i) => `<td>${r === 0 && i === 3 ? `<b class="mine">${c}</b>` : cell(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>
    <div class="broken" id="broken"><h3>${w.broken.head}</h3><dl>${w.broken.list.map(([where, text]) => `<div><dt>${where}</dt><dd>${text}</dd></div>`).join('')}</dl></div>
    <details class="asked" id="keeps"><summary>${w.keepsHead}${icon('plus', 22)}</summary><p>${w.keeps}</p></details>
  </div>
</section>`;
};

// ---------- the bot speaks first ----------

/** A coin that falls in the chat, and by how much: a little further than the bot is told to wait for. */
export interface Fall {
  symbol: string;
  pct: number;
}
export const FALL: Fall = { symbol: 'PEPE', pct: DEFAULT_RULES.stopLossPct! + 2 };
/** What the button there says. Without a fall there is only the way back to the chat. */
export const fallText = (lang: Lang, fall: Fall | undefined): string => {
  const w = SITE[lang].first;
  return bound(fall ? w.fall(esc(coinLabel(coin(fall.symbol, lang))), fall.pct) : w.chat) + icon('up', 18);
};

/** Three of the bot's own messages on a locked phone, the newest on top. The numbers are examples. */
export const locked = (lang: Lang): string => {
  const w = SITE[lang].first;
  const bot = WORDS[lang];
  const said: Array<[when: string, text: string]> = [
    [w.now, bot.stop(coin('PEPE', lang), -11.4, 10, 8.86, 10)],
    [w.yesterday('14:26'), bot.alertHit(coin('TSLAB', lang), 440, 440.6, 4.6)],
    [w.yesterday('09:14'), bot.planDue(coin('WBNB', lang), 5, bot.when({ every: 'day', hour: 9, minute: 0 }), 871.2)],
  ];
  /** As much of it as a locked phone shows. */
  const start = (text: string) => text.split(/\n\n+/).slice(0, 2).join('\n');
  return `<div class="phone"><div>
      <p class="clock" aria-hidden="true">${icon('lock', 20)}<time>03:12</time></p>
      <ul class="notes">${said.map(([when, text]) => `<li><span class="who-says">${logo(20)}AnomaEASY<time>${when}</time></span><p>${message(start(text), SITE[lang].paper)}</p></li>`).join('')}</ul>
    </div></div>`;
};

const first = (lang: Lang): string => {
  const w = SITE[lang].first;
  return `
<section class="first">
  <div class="wrap split">
    <div class="says"><h2>${w.head}</h2><p class="lead">${w.sub}</p><button type="button" class="pill" id="fall">${fallText(lang, FALL)}</button><p class="small">${w.note}</p></div>
    ${locked(lang)}
  </div>
</section>`;
};

// ---------- limits, questions, the end ----------

/** How few they are, in the number of the last seven days. */
export const fewOthers = (lang: Lang, marks?: Mark[]): string => {
  const w = SITE[lang].limits;
  return bound((marks ? w.few : w.fewThen)(othersIn(marks ?? countedThen(Date.now()), 7 * 24 * 60, USUAL) ?? 0));
};

const limits = (lang: Lang): string => {
  const w = SITE[lang].limits;
  return `
<section class="limits" id="limits">
  <div class="wrap">
    <h2>${w.head}</h2>
    <dl>${w.list.map(([name, text]) => `<div><dt>${name}</dt><dd>${text.replace('#', `<span id="few">${fewOthers(lang)}</span>`)}</dd></div>`).join('')}</dl>
  </div>
</section>`;
};

const questions = (lang: Lang): string => {
  const w = SITE[lang].ask;
  return `
<section class="questions" id="questions">
  <div class="wrap split">
    <div><h2>${w.head}</h2>${discOf('?')}</div>
    <div>${w.list.map(([q, a], i) => `<details class="asked"${i ? '' : ' open'}><summary>${q}${icon('plus', 22)}</summary><p>${a}</p></details>`).join('')}<button type="button" class="else" id="askbot">${w.bot}${icon('up', 20)}</button><a class="else" href="${SOURCE}/issues" rel="noopener" target="_blank">${w.else}${icon('out', 20)}</a></div>
  </div>
</section>`;
};

const end = (lang: Lang, bot: Bot): string => {
  const w = SITE[lang];
  return `
<footer class="end night">
  <div class="wrap">
    <h2>${w.end.head}</h2>
    <div class="last"><div><p class="lead">${w.end.sub}</p><div class="ways">${ways(lang, bot)}</div></div>${slip(lang, { ...EXAMPLE_SLIP, note: '' })}</div>
    <div class="fine small"><p>${w.end.unofficial} ${w.end.entry}</p><p><a href="${SOURCE}">${w.source}</a><a href="${SOURCE}/blob/HEAD/LICENSE">${w.end.licence}</a><a href="./licences.txt">${w.end.others}</a></p></div>
  </div>
</footer>`;
};

export const page = (lang: Lang, bot: Bot): string =>
  bound(
    `<a class="strip gone" id="have" href="./app/"><span>${SITE[lang].wallet.have}</span><b>${SITE[lang].wallet.open}${icon('chev', 16)}</b></a>` +
      bar(lang, bot) + `<main>${hero(lang, bot)}${look(lang)}${steps(lang)}${hide(lang)}${first(lang)}${who(lang)}${limits(lang)}${questions(lang)}</main>` + end(lang, bot),
  );
