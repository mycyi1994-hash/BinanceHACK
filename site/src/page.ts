// The web page as HTML, one function per part. Nothing here touches the browser: the build writes
// the English page into the file, so link previews, search engines and slow connections get all of
// it, and main.ts draws the same parts again in Korean and for what the visitor does in the chat.
import { barOf, bound, chart, discOf, esc, icon, logo, onPage, slogan, twoPages } from '../../miniapp/src/marks';
import { WORDS } from '../../src/bot/texts';
import { coinLabel, coinOf, shelfOf } from '../../src/core/coins';
import { FORESEEN, daysFor, inFourWeeks } from '../../src/core/company';
import { CASH_SYMBOL, SNAPSHOT, chainOf } from '../../src/core/config';
import type { Mark } from '../../src/core/crowd';
import { EXAMPLE_ADDRESS, EXAMPLE_TRADE, shortAddress } from '../../src/core/format';
import { FEW, type Level, timeTie } from '../../src/core/hiding';
import { textOf } from '../../src/core/html';
import type { Lang } from '../../src/core/lang';
import { SOURCE } from '../../src/core/places';
import { DEFAULT_RULES } from '../../src/core/rules';
import { SHARED } from '../../src/core/shared-words';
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

/** Each sentence can have a line of its own. */
const apart = (text: string): string => text.split('. ').map((x, i, all) => `<span>${x}${i < all.length - 1 ? '.' : ''}</span>`).join(' ');

/** What a part is called. Two sentences are balanced each on its own: across a forced break no browser does it, and one word would be left alone. */
const headOf = (head: string): string => `<h2>${head.split('<br>').map((x, _i, all) => (all.length > 1 ? `<span>${x}</span>` : x)).join(' ')}</h2>`;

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
      <p class="lead what">${apart(w.hero.what)}</p>
      <div class="sametrade">${exampleSlip(lang)}<p class="told"><b>${w.hero.out}</b></p></div>
      <p class="lead">${apart(w.hero.sub)} <button type="button" class="all" popovertarget="shelf">${w.hero.all(countOf(lang))}${icon('chev', 17)}</button></p>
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
      <div class="log" id="log" role="log" aria-live="off"><noscript><p class="m bot">The bot in this window needs JavaScript. Everything else on this page can be read without it.</p><p class="m bot" lang="ko">이 채팅창은 자바스크립트를 켜야 움직입니다.</p></noscript><p class="m bot late">The bot in this window has not started yet. The connection may be slow, or this browser too old: on an iPhone it takes iOS 16.4 or later. Everything else on this page can be read without it.</p><p class="m bot late" lang="ko">이 채팅창이 아직 열리지 않았습니다. 인터넷이 느리거나 브라우저가 오래된 것일 수 있습니다. 아이폰은 iOS 16.4 이상이어야 합니다.</p></div>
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

/** The stops of the slider: so many others have put in as much since. */
const OTHERS = [0, 1, 2, 3, 5, 7, 10, 14, 20];
/** Where it stands when the page opens. */
export const START = 6;
/** Any time that is long enough not to give anybody away by itself. */
const DAYS = 3 * 1440;

const FOUR_WEEKS_MS = 28 * 86_400_000;
/** What was put into AnomaPay on BNB Chain in four weeks is told for trades of these sums. */
const SUMS = [1, 2, 5, 10, 25];
interface Lately {
  /** How many people have put in as much in four weeks, in how many days ten more will have at that pace, and how much lies there. */
  people: number[];
  days: Array<number | undefined>;
  cash: number;
  /** It is what is so today. */
  now: boolean;
}
/** For when no public node answers, and until one has told who put the money in: what was so on December 28, 2026. */
const THEN: Lately = { people: [28, 17, 9, 4, 0], days: [10, 16.5, Infinity, Infinity, Infinity], cash: 1_837, now: false };
function lately(marks: Mark[] = []): Lately {
  const people = inFourWeeks(marks, SUMS, []);
  return people ? { people, days: SUMS.map((amount) => daysFor(FEW, marks, { symbol: CASH_SYMBOL, amount }, [])), cash: marks.at(-1)!.there![CASH_SYMBOL]!, now: true } : THEN;
}

/** The colours that light leaves on a rim of black glass. */
const RIM = [['0', '#63dcff'], ['.24', '#c4fc50'], ['.42', '#ff7f6a'], ['.56', '#2b2b2f'], ['.76', '#8c7bff'], ['1', '#59c8ff']]
  .map(([at, colour]) => `<stop offset="${at}" stop-color="${colour}"/>`).join('');

/** Their faces, lit from above like those of all other coins, see `--face` in marks.css. */
const LIT = [['0', '#85858e'], ['.34', '#38383d'], ['.72', '#17171a'], ['1', '#0b0b0c']].map(([at, colour]) => `<stop offset="${at}" stop-color="${colour}"/>`).join('');

/**
 * The crowd as coins of black glass, laid out like a sunflower's seeds: one for each of the others who have put in as much, in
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
  return `<svg viewBox="-100 -100 200 200" aria-hidden="true"><linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">${RIM}</linearGradient><radialGradient id="lit" cx=".5" cy="0" r=".8">${LIT}</radialGradient><g class="rings">${rings}</g><g class="all" stroke="url(#rim)" stroke-width="${(step * 0.075).toFixed(2)}">${coins.join('')}</g></svg>`;
}

/** Everything in that section that changes when the slider moves, as HTML. */
export function hiding(lang: Lang, at: number): { level: Level; since: string; say: string; dots: string; crowd: string } {
  const w = SITE[lang].hide;
  const others = OTHERS[at]!;
  const { level } = timeTie(DAYS, others);
  return {
    level,
    since: bound(w.since(others)),
    say: bound(`<p class="level" data-level="${level}">${WORDS[lang].eye.level[level]}</p><p>${w.says(others)}</p>`),
    dots: bound(w.dots(others)),
    crowd: crowd(others),
  };
}
/** How well trades of some sums would be hidden today by whoever put money in four weeks ago. As long as nobody can tell, it is what was so on an earlier day. */
export function today(lang: Lang, marks?: Mark[]): string {
  const w = SITE[lang].hide;
  const { people, days, cash, now } = lately(marks);
  const columns = SUMS.map((amount, i) => ({ amount, others: people[i]!, level: timeTie(FOUR_WEEKS_MS / 60_000, people[i]).level }));
  const said = columns.map(({ amount, others }) => `${amount} ${CASH_SYMBOL}: ${w.people(others)}`).join('. ');
  // Of sums that take as long, the largest says enough. As in the app, see deposit.ts.
  const soon = new Map(SUMS.flatMap((amount, i): Array<[string, string]> => (days[i] !== undefined && days[i] <= FORESEEN ? [[SHARED[lang].span(days[i]), `${amount} ${CASH_SYMBOL}`]] : [])));
  // More than a month is said only where that is known of the smallest one: as long as no node has told who the last ones were, it may be shorter.
  const spans = soon.size || days[0] !== undefined ? [...soon].map(([span, sum]): [string, string] => [sum, span]) : undefined;
  return bound(`<h3>${now ? w.today : w.then}</h3>${chart(columns, said)}<p class="pace">${w.pace(spans)}</p><p class="small sub">${(now ? w.counted : w.older)(Math.round(cash).toLocaleString('en-US'))}</p>`);
}
/**
 * Everything that can stand in a place whose text changes with the slider. It lies there unseen, so
 * that the place is always as high as its longest text: the slider moves by itself, and nothing
 * below may jump.
 */
const unseen = (texts: string[]) => [...new Set(texts)].map((x) => `<div>${x}</div>`).join('');
const place = (id: string, now: string, all: string[]) => `<div class="place"><div id="${id}">${now}</div><div class="room" aria-hidden="true">${unseen(all)}</div></div>`;

const hide = (lang: Lang): string => {
  const w = SITE[lang].hide;
  const all = OTHERS.map((_, at) => hiding(lang, at));
  const h = all[START]!;
  return `
<section class="hide" id="hidden">
  <div class="wrap split">
    <div class="ask-it">
      ${headOf(w.head)}
      <p class="lead">${w.sub}</p>
      <div class="panel">
        <label for="others">${place('since', h.since, all.map((x) => x.since))}</label>
        <input type="range" id="others" min="0" max="${OTHERS.length - 1}" step="1" value="${START}" aria-label="${w.slider}" aria-valuetext="${textOf(h.since)}">
        <div class="ends small sub" aria-hidden="true"><span>${w.ends[0]}</span><span>${w.ends[1]}</span></div>
        <div class="verdict"><p class="sub">${w.ask}</p>${place('verdict', h.say, all.map((x) => x.say))}<div class="how-well" aria-hidden="true"><small class="sub">${w.meter}</small><div class="meter" id="meter" data-level="${h.level}"><i></i><i></i><i></i></div></div></div>
      </div>
      <div class="worst"><h3>${w.worst(WORDS[lang].eye.level.easy.replace(/\.$/, ''))}</h3><p>${w.worstSub}</p></div>
      <p class="small sub">${w.rule}</p>
    </div>
    <div class="crowd-side">
      ${eyes(lang, 'crowdeyes')}
      <div class="crowd-dots" id="crowd">${h.crowd}</div>
      <div class="place tells"><p class="which">${w.find}</p><div class="sub">${place('dots', h.dots, all.map((x) => x.dots))}</div></div>
      <div class="today" id="today">${today(lang)}</div>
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
  <div class="wrap"><div class="two">${headOf(w.head)}<p class="lead">${w.sub}</p></div></div>
  <ol class="pieces wrap">${w.list.map(([title, text], i) => `<li><div><h3><i aria-hidden="true">${i + 1}</i>${title}</h3><p>${text}</p></div>${shot(PIECES[i]!, w.alt[i]!)}</li>`).join('')}</ol>
  <div class="wrap"><p class="care">${icon('alert', 24)}<span>${apart(w.care)}</span></p></div>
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
    <div class="two">${headOf(w.head)}<p class="lead">${w.sub}</p></div>
    ${cards}
    <table><thead><tr><td><small>${w.sees}</small></td>${w.cols.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead>
    <tbody>${w.rows.map(([name, sees, ...cells], r) => `<tr><th scope="row">${name}<small>${sees}</small><small class="spend">${w.cols[3]}: <b>${cells[3]}</b></small></th>${cells.map((c, i) => `<td>${r === 0 && i === 3 ? `<b class="mine">${c}</b>` : cell(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>
    <details class="asked" id="broken"><summary>${w.broken.head}${icon('plus', 22)}</summary><dl>${w.broken.list.map(([where, text]) => `<div><dt>${where}</dt><dd>${text}</dd></div>`).join('')}</dl></details>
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
    <div class="says">${headOf(w.head)}<p class="lead">${w.sub}</p><button type="button" class="pill" id="fall">${fallText(lang, FALL)}</button><p class="small">${w.note}</p></div>
    ${locked(lang)}
  </div>
</section>`;
};

// ---------- limits, questions, the end ----------

/** How few they are, in the number of the last seven days. */
export const fewOthers = (lang: Lang, marks?: Mark[]): string => {
  const w = SITE[lang].limits;
  const { people, now } = lately(marks);
  return bound((now ? w.few : w.fewThen)(people[SUMS.indexOf(1)]!, people[SUMS.indexOf(10)]!));
};

const limits = (lang: Lang): string => {
  const w = SITE[lang].limits;
  return `
<section class="limits" id="limits">
  <div class="wrap">
    ${headOf(w.head)}
    <dl>${w.list.map(([name, text]) => `<div><dt>${name}</dt><dd>${text.replace('#', `<span id="few">${fewOthers(lang)}</span>`)}</dd></div>`).join('')}</dl>
  </div>
</section>`;
};

const questions = (lang: Lang): string => {
  const w = SITE[lang].ask;
  return `
<section class="questions" id="questions">
  <div class="wrap split">
    <div>${headOf(w.head)}${discOf('?')}</div>
    <div>${w.list.map(([about, all], no) => `<h3>${about}</h3>${all.map(([q, a], i) => `<details class="asked"${no + i ? '' : ' open'}><summary>${q}${icon('plus', 22)}</summary><p>${a}</p></details>`).join('')}`).join('')}
      <h3>${w.not}</h3><button type="button" class="else" id="askbot">${w.bot}${icon('up', 20)}</button><a class="else" href="${SOURCE}/issues" rel="noopener" target="_blank">${w.else}${icon('out', 20)}</a></div>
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
      bar(lang, bot) + `<main>${hero(lang, bot)}${look(lang)}${hide(lang)}${steps(lang)}${first(lang)}${who(lang)}${limits(lang)}${questions(lang)}</main>` + end(lang, bot),
  );
