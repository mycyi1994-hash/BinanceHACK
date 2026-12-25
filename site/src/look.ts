// The part "Now look yourself up" as HTML: what everybody finds at an address, and next to it what
// is left of that with AnomaEASY. Like page.ts it touches no browser; stranger.ts fills it.
import { barOf, bound, esc, icon, kv } from '../../miniapp/src/marks';
import { dateText } from '../../src/bot/texts';
import { type Coin, coinLabel, coinOf } from '../../src/core/coins';
import { type Leg, CASH_SYMBOL, isNameless } from '../../src/core/config';
import { EXAMPLE_TRADE, amount, cash, held, shortAddress } from '../../src/core/format';
import { type Lang, datesIn } from '../../src/core/lang';
import type { Found } from '../../src/core/onlooker';
import type { Deed } from '../../src/core/past';
import { addressPage } from '../../src/core/places';
import { SITE } from './texts';

/** One line of a row: "Dec 24, 07:18", and then what happened. */
interface Line {
  at?: string;
  text: string;
}
/** What it is about, what everybody reads there, and what is left of it with AnomaEASY: nothing, unless `left` says so. */
interface Row {
  label: string;
  lines: Line[];
  left?: string;
  /** What it all comes to, in large letters. */
  sum?: true;
}
/** What stands in this part at the moment. */
export interface Seen {
  /** Over both cards: whose this is. Both are HTML. */
  title: string;
  text: string;
  heads: [open: string, hidden: string];
  rows: Row[];
  /** Rows that the hidden card has instead of those. */
  instead?: string[];
  notes: [open: string, hidden: string];
}

/** "0.0621 Tesla", "3 USDT": the coin the way people call it. */
const some = (l: Leg, lang: Lang): string => {
  const c: Coin = coinOf(l.symbol, lang);
  return isNameless(l.symbol) ? `${c.name} (${c.short})` : `${l.symbol === CASH_SYMBOL ? cash(l.amount) : amount(l.amount)} ${coinLabel(c)}`;
};
/** A company sometimes sweeps a hundred coins together in one go. Three of them say enough. A line breaks between two coins, not between a coin and its amount. */
const all = (legs: Leg[], lang: Lang): string => {
  const inOne = (text: string) => (text.length > 18 ? text : text.replaceAll(' ', '\u00a0'));
  return legs.slice(0, 3).map((l) => inOne(some(l, lang))).join(' + ') + (legs.length > 3 ? SITE[lang].look.andMore(legs.length - 3) : '');
};

/** A link that leads somewhere else, or up to the chat. The arrow never stands alone in a new line. */
const withArrow = (text: string, arrow: 'out' | 'up'): string => {
  const words = text.split(' ');
  return `${[...words.slice(0, -1), ''].join(' ')}<span class="whole">${words.at(-1)}${icon(arrow, 15, 2.6)}</span>`;
};
/** The short form of an address, never torn in two. */
const inOne = (address: string) => `<span class="whole">${shortAddress(address)}</span>`;
const explorer = (address: string, text: string) => `<a href="${addressPage(address)}" rel="noopener noreferrer" target="_blank">${withArrow(text, 'out')}</a>`;

// ---------- what can stand there ----------

export function example(lang: Lang): Seen {
  const w = SITE[lang].look;
  const tesla = `0.0621 ${coinLabel(coinOf('TSLAB', lang))}`;
  return {
    title: w.example.title,
    text: w.example.text(`<button type="button" class="linky" id="tryit">${withArrow(w.example.link, 'up')}</button>`),
    heads: [w.ordinary, w.here],
    rows: [
      { label: w.holds, lines: [EXAMPLE_TRADE.got, tesla, '72 USDT'].map((text) => ({ text })) },
      { label: w.result, lines: [{ text: '+4.2%' }], sum: true },
      { label: w.in, lines: [{ text: '100 USDT' }], left: w.into('100 USDT') },
      { label: w.trades, lines: [{ at: '18:42', text: `${EXAMPLE_TRADE.paid} → ${EXAMPLE_TRADE.got}` }, { at: '09:15', text: `25 USDT → ${tesla}` }] },
    ],
    notes: [`<p>${w.ordinaryNote}</p><p class="small">${w.copy}</p>`, `<p>${w.hereNote}</p>`],
  };
}

/** The visitor's own practice trades, newest first. */
export interface Own {
  came: number;
  trades: Array<{ at: string; paid: Leg; got: Leg }>;
  holds: Leg[];
  change: string;
}
const MOST = 4;
export function ownTrades(lang: Lang, own: Own): Seen {
  const w = SITE[lang].look;
  const more = own.trades.length > MOST ? [{ text: w.more(own.trades.length - MOST) }] : [];
  return {
    ...example(lang),
    title: w.own.title,
    text: w.own.text,
    rows: [
      { label: w.holds, lines: own.holds.filter((l) => l.amount > 0).map((l) => ({ text: some(l, lang) })) },
      { label: w.result, lines: [{ text: own.change }], sum: true },
      { label: w.in, lines: [{ text: `${cash(own.came)} USDT` }], left: w.into(`${cash(own.came)} USDT`) },
      { label: w.trades, lines: [...own.trades.slice(0, MOST).map((t) => ({ at: t.at, text: `${some(t.paid, lang)} → ${some(t.got, lang)}` })), ...more] },
    ],
  };
}

const zone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;
/** "Dec 24, 07:18" in the last months, "Mar 3, 2023" before that. */
const dayOf = (at: number, lang: Lang): string => (Date.now() - at < 300 * 86_400_000 ? dateText(at, zone(), lang) : datesIn(lang, { year: 'numeric', month: 'short', day: 'numeric' }).format(at));

/** The largest first; what has no price stands at the end, in the order of the list. */
function holding(found: Found, prices: Record<string, number>, w: (typeof SITE)[Lang]['look'], lang: Lang): Row[] {
  // Prices are in USDT. Without any, the USDT alone would pass for all there is.
  const worth = (l: Leg) => (l.symbol === CASH_SYMBOL && Object.keys(prices).length ? 1 : (prices[l.symbol] ?? 0)) * l.amount;
  const holds = [...found.holds].sort((a, b) => worth(b) - worth(a));
  const sum = holds.reduce((n, l) => n + worth(l), 0);
  const lines = holds.slice(0, MOST).map((l) => ({ text: some(l, lang) }));
  if (holds.length > MOST) lines.push({ text: w.more(holds.length - MOST) });
  return [
    { label: w.holds, lines: lines.length ? lines : [{ text: w.none }] },
    // Coins that are not on AnomaPay's list are not counted, so it is this much or more.
    ...(sum >= 0.01 ? [{ label: w.worth, lines: [{ text: w.atLeast(held.dollars(sum)) }], sum: true as const }] : []),
  ];
}

/** An address that somebody has put in, and what BNB Chain says about it. `reading`: what it did before is still being read. */
export function whatIsThere(lang: Lang, address: string, found: Found, prices: Record<string, number>, reading = false): Seen {
  const w = SITE[lang].look;
  const { past, sent } = found;
  // Whoever has never sent anything still has whatever came. So where nothing lies, nothing ever was.
  if (sent === 0 && !found.holds.length) return nothing(lang, w.never.title, w.never.text(inOne(address)));
  const since = past?.since === undefined ? undefined : datesIn(lang, { year: 'numeric', month: 'long' }).format(past.since);
  /** Its own line, which keeps its place: this is known last, and what stands below it is being read already. */
  const facts = past ? w.found.facts(since, sent, past.did.length > 0) : reading ? w.found.reading : sent === undefined ? w.found.program : w.found.present;
  /** What was found, or a word that says how far it was looked for: nothing found is not the same as none. */
  const lines = (deeds: Deed[] | undefined, say: (d: Deed) => string, none: string): Line[] => (!deeds ? [{ text: w.looking }] : deeds.length ? deeds.map((d) => ({ at: dayOf(d.at, lang), text: say(d) })) : [{ text: none }]);
  return {
    title: shortAddress(address),
    text: `<span class="facts">${facts}</span>${w.found.source(explorer(address, w.found.link))}`,
    heads: [w.anyone, w.here],
    // What is known first stands first. So nothing that is being read moves when the rest arrives.
    rows: [
      ...holding(found, prices, w, lang),
      ...(past || reading
        ? [
            { label: w.in, lines: lines(past?.came, (d) => all(d.got, lang), past?.glance ? w.glance : w.none), left: w.into() },
            { label: w.did, lines: lines(past?.did, (d) => (d.got.length ? `${all(d.paid, lang)} → ${all(d.got, lang)}` : w.gone(all(d.paid, lang))), past?.didOf ? w.noneOf(past.didOf) : w.none) },
          ]
        : []),
    ],
    notes: [`<p>${w.ordinaryNote}</p><p class="small">${w.copy}</p>`, `<p>${w.sameNote}</p>`],
  };
}

/** The one address where the money of everybody lies who uses AnomaPay. Only the sum is shown: single payments would be other people's. */
export function commonPot(lang: Lang, address: string, found: Found, prices: Record<string, number>): Seen {
  const w = SITE[lang].look;
  return {
    title: w.pot.title,
    text: w.pot.text(inOne(address), explorer(address, w.found.link)),
    heads: [w.anyone, w.nowhere],
    // What all of it is worth stands on other sites, too. In red and large it would look like somebody's loss.
    rows: [...holding(found, prices, w, lang).filter((r) => !r.sum), { label: w.pot.flow[0], lines: [{ text: w.pot.flow[1] }] }],
    instead: w.pot.whose,
    notes: [`<p>${w.pot.openNote}</p>`, `<p>${w.pot.note}</p>`],
  };
}

/** There is nothing to show: this says why, and the example stands below it. */
const nothing = (lang: Lang, title: string, text: string): Seen => ({ ...example(lang), title, text });
export const noAnswer = (lang: Lang, address: string): Seen => nothing(lang, SITE[lang].look.silent.title, SITE[lang].look.silent.text(explorer(address, SITE[lang].look.silent.link)));

// ---------- drawing it ----------

/** Two answers to the same search, line by line next to each other. */
export function cards(lang: Lang, s: Seen): string {
  const bar = (width: number) => barOf(SITE[lang].paper.hidden, width);
  const open = ({ lines, sum }: Row) => lines.map((l) => `<span class="open${sum ? ' sum' : ''}">${l.at ? `<small>${esc(l.at)}</small> ` : ''}${esc(l.text)}</span>`).join('');
  /** About as wide as what it covers. Side by side it is as high as well: nobody learns how many lines there are. */
  const over = (lines: Line[]) => bar(Math.min(15, Math.max(4, ...lines.map((l) => Math.round((l.text.length + (l.at?.length ?? 0) * 0.8) * 0.56)))));
  const card = (kind: 'naked' | 'hidden', head: string, rows: string[], note: string) =>
    `<div class="answer ${kind}"><h3>${head}</h3><div class="paper${kind === 'naked' ? ' naked' : ''}">${rows.join('')}</div><div class="notes-of">${note}</div></div>`;
  return bound(
    card('naked', s.heads[0], s.rows.map((r) => kv(r.label, open(r))), s.notes[0]) +
    card('hidden', s.heads[1], s.instead?.map((label) => kv(label, bar(8))) ?? s.rows.map((r) => kv(r.label, r.left ? `<span>${esc(r.left)}</span>` : over(r.lines))), s.notes[1]),
  );
}
export const caption = (s: Seen): string => bound(`<h3>${s.title}</h3><p>${s.text}</p>`);

export const look = (lang: Lang): string => {
  const w = SITE[lang].look;
  const first = example(lang);
  return `
<section class="look night" id="seen">
  <div class="wrap">
    <div class="two"><h2>${w.head}</h2><p class="lead">${w.sub}</p></div>
    <form class="find" id="find" role="search" autocomplete="off">
      <label class="field">${icon('search', 26)}<input id="address" type="search" maxlength="600" enterkeyhint="search" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${w.placeholder}" aria-label="${w.label}" aria-describedby="oops told"></label>
      <button class="pill" id="go">${w.go}</button>
    </form>
    <p class="oops" id="oops" aria-live="assertive" aria-atomic="true"></p>
    <div class="under small"><p id="told">${w.told}</p><button type="button" class="linky" id="pot">${w.pot.link}</button></div>
    <div class="whose" id="whose">${caption(first)}</div>
    <div class="answers" id="answers">${cards(lang, first)}</div>
  </div>
</section>`;
};
