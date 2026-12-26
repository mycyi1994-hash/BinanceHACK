// The web page as HTML, one function per part. Nothing here touches the browser: the build writes
// the English page into the file, so link previews, search engines and slow connections get all of
// it, and main.ts draws the same parts again in Korean and for what the visitor does in the chat.
import { barOf, bound, claim, discOf, esc, icon, logo, onPage, twoPages } from '../../miniapp/src/marks';
import { POPULAR } from '../../src/bot/choosing';
import { WORDS } from '../../src/bot/texts';
import { type Coin, coinLabel, coinOf, shelfOf } from '../../src/core/coins';
import { CASH_SYMBOL, SNAPSHOT, chainOf } from '../../src/core/config';
import { type Mark, crowdOf } from '../../src/core/crowd';
import { EXAMPLE_ADDRESS, EXAMPLE_TRADE, shortAddress } from '../../src/core/format';
import { type Level, stepsIn } from '../../src/core/hiding';
import type { Lang } from '../../src/core/lang';
import { SOURCE } from '../../src/core/places';
import { PRACTICE_FEE } from '../../src/core/practice';
import { DEFAULT_RULES } from '../../src/core/rules';
import { type Step, type Verdict, company, follow } from '../../src/core/trail';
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
  return `<button type="button" class="round" aria-label="${w.close}">${icon('x', 22)}</button><video controls playsinline poster="${FILM}poster.webp" src="${FILM}AnomaEASY.mp4">${track('en')}${track('ko')}</video>`;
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
  const page = (head: string, name: string, who: string) => ({ same: onPage(head, w.anyone, rows), whose: w.trader, name, who });
  return bound(twoPages([page(w.cap, w.here, barOf(w.hidden)), page(w.asOrdinary, w.ordinary, `<span class="open">${shortAddress(EXAMPLE_ADDRESS)}</span>`)]));
};
/** What lies there before the visitor has traded, and says that it is an example. */
export const exampleSlip = (lang: Lang): string => slip(lang, { ...EXAMPLE_SLIP, note: SITE[lang].hero.example });

/** It stays at the top. Once the buttons of the first screen are out of sight, it has them too: see `past` in main.ts. */
const bar = (lang: Lang, bot: Bot): string => {
  const w = SITE[lang];
  return `
<header class="bar-top" id="bar">
  <a class="name" href="#page">${logo(32)}<b>AnomaEASY</b></a>
  <nav id="links" popover>${(['seen', 'hidden', 'limits'] as const).map((k) => `<a href="#${k}">${w.nav[k]}</a>`).join('')}<a href="${SOURCE}">${w.source}</a></nav>
  <button type="button" class="pill soft later" id="back">${w.hero.bar.back}${icon('up', 17)}</button>
  <a class="pill later" href="${bot.on ? esc(bot.link) : './app/'}"><span>${bot.on ? w.hero.bar.telegram : w.hero.bar.app}</span></a>
  <button type="button" class="lang" id="lang" lang="${lang === 'ko' ? 'en' : 'ko'}">${w.otherLang}</button>
  <button type="button" class="round" id="menu" popovertarget="links" aria-label="${w.menu}">${icon('menu', 24)}</button>
</header>`;
};

/** The kinds of things that can be traded, in the order in which they are named. */
const KINDS = ['meme', 'stock', 'coin'] as const;

const hero = (lang: Lang, bot: Bot): string => {
  const w = SITE[lang];
  const [before, struck, after] = w.hero.two;
  const frog = coin('PEPE', lang).emoji;
  return `
<div class="hero">
  <div class="sides">
  <div class="out">
    <div class="say-it">
      ${claim(`${w.hero.one}<br>${before}<span class="mine secret">${struck}</span>${after}`)}
      <div class="sametrade">${exampleSlip(lang)}<p class="told"><b>${w.hero.out}</b></p></div>
      <p class="lead">${w.hero.sub(...KINDS.map((s) => shelfOf(chain, s, lang).length) as [number, number, number])}</p>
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
<ul class="key">${([['mine', 'who'], ['naked', 'seen'], ['glass', 'hidden']] as const).map(([k, to]) => `<li><a class="${k}" href="#${to}">${w.key[k]}${icon('down', 18)}</a></li>`).join('')}</ul>`;
};

// ---------- how well hidden ----------

/** The stops of the slider: how many minutes from the deposit to the trade, and how many hidden records others had added on BNB Chain within such a wait by 2026-12-22, 20:00 UTC. For when no public node answers. */
const STOPS = [
  { minutes: 1, others: 0 }, { minutes: 10, others: 0 }, { minutes: 60, others: 0 }, { minutes: 360, others: 5 },
  { minutes: 1440, others: 18 }, { minutes: 4320, others: 159 }, { minutes: 10080, others: 280 },
];
const DEPOSIT = 100;
/** What is traded: a part of it, or all but the few cents that AnomaPay keeps. */
const AMOUNTS = [10, DEPOSIT - PRACTICE_FEE];
/** All that there were then, and how many of them from the last day and the last week. */
const COUNTED = { total: 11_659, day: 18, week: 280 };
/** The same for the bot in the chat: whoever is quicker than the nodes, or has none that answers, is to hear from it what the slider says. */
export const countedThen = (now: number): Mark[] => [...STOPS.map(({ minutes, others }) => ({ at: now - minutes * 60_000, total: COUNTED.total - others })).reverse(), { at: now, total: COUNTED.total }];

/** The same up to now, counted as the bot counts them. A share of the week would not do: most of a week can come on one day. */
const othersIn = ({ minutes, others }: (typeof STOPS)[number], marks?: Mark[]): number | undefined => {
  if (!marks) return others;
  const now = marks.at(-1)!.at;
  return company(marks, now - minutes * 60_000, now, []);
};

/** The colours that light leaves on a rim of black glass. */
const RIM = [['0', '#63dcff'], ['.24', '#c4fc50'], ['.42', '#ff7f6a'], ['.56', '#2b2b2f'], ['.76', '#8c7bff'], ['1', '#59c8ff']]
  .map(([at, colour]) => `<stop offset="${at}" stop-color="${colour}"/>`).join('');

/**
 * The crowd as coins of black glass, laid out like a sunflower's seeds: one for each step others made, or for `each` of them, in
 * the order in which they came. Yours is the lime one and the last, so that it lies above whatever it passes.
 */
function crowd(made: number, each: number): string {
  const n = Math.ceil(made / each) + 1;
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

/** Everything in that section that changes when the slider or the amount moves. */
export function hiding(lang: Lang, wait: number, size: number, marks?: Mark[]): { level: Level; say: string; dots: string; crowd: string; counted: string; waited: string } {
  const w = SITE[lang].hide;
  const c = marks ? crowdOf(marks) : COUNTED;
  const stop = STOPS[wait]!;
  const others = othersIn(stop, marks);
  const came: Step = { kind: 'in', at: 0, got: { symbol: CASH_SYMBOL, amount: DEPOSIT } };
  const trade: Step = { kind: 'trade', at: stop.minutes * 60_000, paid: { symbol: CASH_SYMBOL, amount: AMOUNTS[size]! } };
  const v: Verdict = { about: 'trade', unsure: [], ...follow([came, trade], trade, () => others) };
  const bot = WORDS[lang].eye;
  const many = (n: number) => n.toLocaleString('en-US');
  const made = stepsIn(others ?? 0);
  const each = Math.max(1, Math.ceil(made / 900));
  const text = w.dots(made, each);
  return {
    level: v.level,
    say: bound(`<p class="level" data-level="${v.level}">${bot.level[v.level]}</p><p>${bot.why(v)}</p>`),
    dots: bound(text),
    crowd: crowd(made, each),
    counted: bound((marks ? w.counted : w.older)(many(c.day), many(c.week))),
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
        <input type="range" id="wait" min="0" max="${STOPS.length - 1}" step="1" value="${START_WAIT}" aria-label="${w.wait}" aria-valuetext="${h.waited}">
        <div class="ends small sub" aria-hidden="true"><span>${w.waits[0]}</span><span>${w.waits.at(-1)}</span></div>
        <div class="line-of"><span class="sub" aria-hidden="true">${w.amount}</span><div class="seg" id="size" role="group" aria-label="${w.amount}" data-at="0">${w.amounts.map((l, i) => `<button type="button" data-at="${i}" aria-pressed="${i === 0}">${l}</button>`).join('')}</div></div>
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
    <p class="keeps">${w.keeps}</p>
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
  const row = (coins: Coin[]) => `<div>${coins.map((c) => `<button type="button" data-coin="${esc(c.symbol)}">${discOf(c.emoji)}<span>${esc(coinLabel(c))}</span></button>`).join('')}</div>`;
  const titles: Record<(typeof KINDS)[number], string> = { meme: w.memes, stock: w.stocks, coin: w.coins };
  const all = KINDS.map((s) => ({ title: titles[s], coins: shelfOf(chain, s, lang) }));
  const many = all.reduce((n, s) => n + s.coins.length, 0);
  return `
<section class="first">
  <div class="wrap split">
    <div class="says"><h2>${w.head}</h2><p class="lead">${w.sub}</p><button type="button" class="pill" id="fall">${fallText(lang, FALL)}</button><p class="small">${w.note}</p></div>
    ${locked(lang)}
  </div>
  <div class="wrap shelf">
    <div class="two"><h3>${w.shelf(many)}</h3><p>${w.shelfSub}</p></div>
    <div class="row few">${row(POPULAR.map((s) => coin(s, lang)))}</div>
    <details><summary>${w.all(many)}${icon('dn', 20)}</summary>${all.map((s) => `<div class="row"><h4>${s.title}</h4>${row(s.coins)}</div>`).join('')}</details>
  </div>
</section>`;
};

// ---------- limits, questions, the end ----------

/** How few they are, in the number of the last seven days. */
export const fewOthers = (lang: Lang, marks?: Mark[]): string => {
  const w = SITE[lang].limits;
  return bound((marks ? w.few : w.fewThen)(stepsIn((marks ? crowdOf(marks) : COUNTED).week).toLocaleString('en-US')));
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
<section class="questions">
  <div class="wrap split">
    <div><h2>${w.head}</h2>${discOf('?')}</div>
    <div>${w.list.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}${icon('plus', 22)}</summary><p>${a}</p></details>`).join('')}<button type="button" class="else" id="askbot">${w.bot}${icon('up', 20)}</button><a class="else" href="${SOURCE}/issues" rel="noopener" target="_blank">${w.else}${icon('out', 20)}</a></div>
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
