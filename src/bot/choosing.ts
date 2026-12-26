// Choosing a coin and an amount: with buttons, or by typing the answer.
import { type Shelf, coinLabel, shelfOf } from '../core/coins.js';
import { type TokenInfo, CASH_SYMBOL } from '../core/config.js';
import { amount, cash, pad } from '../core/format.js';
import { MOST, ROUND_AMOUNTS } from '../core/hiding.js';
import { esc } from '../core/html.js';
import type { Question, Wish } from '../core/orders.js';
import type { PlanTime } from '../core/schedule.js';
import { type Desk, markOf } from './desk.js';
import type { UserRecord } from './records.js';
import { type Reply, rowsOf, yesOrNo } from './reply.js';
import { partOf } from './texts.js';

/** First page of the coin list, and the first row of coins on the web page. */
export const POPULAR = ['PEPE', 'TSLAB', 'WBNB', 'NVDAB', 'FLOKI', 'XAUM', 'ETH', 'QQQB'];

/** A time in a button: "d-0900" is every day at nine, "w1-2000" every Monday at eight in the evening, "m15-0900" the 15th. */
function codeOf(t: PlanTime | undefined): string {
  if (!t) return '';
  const on = { day: '', week: t.weekday, month: t.monthday }[t.every] ?? '';
  return `${t.every[0]}${on}-${pad(t.hour)}${pad(t.minute)}`;
}

export function timeOf(code: string | undefined): PlanTime | undefined {
  const m = /^(?:d|w([0-6])|m([1-9]|1\d|2[0-8]))-([01]\d|2[0-3])([0-5]\d)$/.exec(code ?? '');
  if (!m) return undefined;
  const [, weekday, monthday, hour, minute] = m;
  const at = { hour: Number(hour), minute: Number(minute) };
  if (weekday) return { every: 'week', weekday: Number(weekday), ...at };
  if (monthday) return { every: 'month', monthday: Number(monthday), ...at };
  return { every: 'day', ...at };
}

/** The button that adds this much to a scheduled buy. Whatever is still missing is asked next. */
export const planButton = (symbol: string, spend: string | number | undefined, time: PlanTime | undefined, mark: 'p' | 'r'): string => `plan:s:${symbol}:${spend ?? ''}:${codeOf(time)}:${mark}`;

/** Less than this of a holding is told as "less than 0.1%". */
const TOLD_FROM = 0.001;

export function choosing(desk: Desk) {
  const { bookTag, chain, coin, lang, money, practising, priceOf, pricesOf, ready, roomFor, screen, spentToday, toDeposit, tokenOf, toMenu, tradeButton, unread, words } = desk;

  function list(u: UserRecord): Reply {
    const { b, list } = words(u);
    // No line may end between a coin's picture and its name.
    const shelf = (s: Shelf) => shelfOf(chain, s, lang(u)).map((c) => `${c.emoji}\u00a0${esc(coinLabel(c)).replaceAll(' ', '\u00a0')}`).join('  ');
    return { text: list(shelf('meme'), shelf('stock'), shelf('coin')), buttons: ready(u) ? [[{ text: b.buy, data: 'buy' }, { text: b.menu, data: 'menu' }]] : [toMenu(u)] };
  }

  /** What is already known of the wish, such as "for 10 USDT", goes into every button and is not asked again. */
  function pickCoin(u: UserRecord, wish: Question & { purpose: 'buy' | 'alert' | 'plan' }): Reply {
    const w = words(u);
    const { purpose, shelf, spend, time } = wish;
    const mark = markOf(practising(u));
    const inShelf = shelf === 'meme' || shelf === 'stock' || shelf === 'coin';
    const coins = inShelf ? shelfOf(chain, shelf, lang(u)) : POPULAR.filter((s) => tokenOf(s)).map((s) => coin(u, s));
    const shelves: Array<[Shelf, string]> = [['meme', w.b.memes], ['stock', w.b.stocks], ['coin', w.b.coins]];
    const choice = (symbol: string) => (purpose === 'plan' ? planButton(symbol, spend, time, mark) : purpose === 'buy' && spend ? `buy:a:${symbol}:${spend}:${mark}` : `${purpose}:c:${symbol}`);
    const same = (to: string) => `pick:${purpose}:${to}${spend || time ? `:${spend ?? ''}:${codeOf(time)}` : ''}`;
    return {
      text: bookTag(u, practising(u)) + (purpose === 'buy' ? w.pickCoin(spend === undefined ? undefined : Number(spend)) : purpose === 'alert' ? w.pickAlertCoin : w.pickPlanCoin),
      buttons: [
        ...rowsOf(coins.map((c) => ({ text: `${c.emoji} ${coinLabel(c)}`, data: choice(c.symbol) })), 2),
        shelves.map(([s, text]) => ({ text: s === shelf ? `✓ ${text}` : text, data: same(s) })),
        [inShelf ? { text: w.b.back, data: same('') } : { text: w.b.menu, data: purpose === 'buy' ? 'menu' : `${purpose}s` }],
      ],
      asks: { purpose, ...(spend && { spend }), ...(time && { time }) },
    };
  }

  /** "Is PEPE safe?", "What is Tesla?": what can be said about a coin, which is its price and where its chart is, and no advice. */
  async function about(u: UserRecord, { symbol }: TokenInfo): Promise<Reply> {
    const w = words(u);
    const practice = practising(u);
    const held = money(u, practice).positions.some((p) => p.symbol === symbol);
    const px = await priceOf(symbol);
    const chart = desk.o.prices.chartOf?.(symbol);
    return {
      text: bookTag(u, practice) + w.aboutCoin(coin(u, symbol), px) + (chart ? `\n\n${w.chartNote}` : ''),
      buttons: [[{ text: w.b.buy, data: `buy:c:${symbol}` }, ...(held ? [{ text: w.b.sell, data: `sell:c:${symbol}` }] : []), { text: w.b.newAlert, data: `alert:c:${symbol}` }], ...(chart ? [[{ text: w.b.chart, url: chart }]] : []), toMenu(u)],
    };
  }

  /** `many`: a number of coins was named. What so many cost is told, and offered. */
  async function pickAmount(u: UserRecord, token: TokenInfo, many?: number): Promise<Reply> {
    const w = words(u);
    const practice = practising(u);
    const none = unread(u, practice, `buy:c:${token.symbol}`);
    if (none) return none;
    const room = roomFor(u, practice);
    const fits = (list: readonly number[]) => list.filter((n) => n <= room);
    const amounts = fits(ROUND_AMOUNTS).length ? fits(ROUND_AMOUNTS) : fits([1, 2, 3]);
    // With money there but no room, it is the person's own limit for today that is used up.
    const m = money(u, practice);
    const { maxPerDay } = u.rules;
    const usedUp = amounts.length === 0 && maxPerDay !== null && m.cash >= 1;
    const more = usedUp ? { text: w.b.changeLimit, data: 'rules' } : practice ? { text: w.b.topUp, data: 'practice:top' } : toDeposit(u);
    const [c, px] = [coin(u, token.symbol), await priceOf(token.symbol)];
    const cost = many && px ? Math.round(many * px * 100) / 100 : 0;
    return {
      text: bookTag(u, practice) + (usedUp ? w.dayUsedUp(c, px, maxPerDay, spentToday(u, m)) : w.pickAmount(c, px, m.cash, cost > 0 ? w.soMany(c, many!, cost) : '')),
      buttons: [
        ...(cost >= 1 && cost <= room ? [[tradeButton(`${amount(many!)} ${c.short} ≈ ${cash(cost)} ${CASH_SYMBOL}`, token.symbol, { side: 'buy', amount: cost }, practice)]] : []),
        amounts.length ? amounts.map((n) => tradeButton(`${n} ${CASH_SYMBOL}`, token.symbol, { side: 'buy', amount: n }, practice)) : [more],
        [{ text: w.b.back, data: 'pick:buy' }, { text: w.b.alertMe, data: `alert:c:${token.symbol}` }],
      ],
      asks: { purpose: 'buy', token },
    };
  }

  /** `share`: said already, as in "sell half". */
  async function pickHolding(u: UserRecord, share?: number): Promise<Reply> {
    const w = words(u);
    const practice = practising(u);
    const none = unread(u, practice, 'sell');
    if (none) return none;
    const held = money(u, practice).positions;
    const positions = held.filter((p) => tokenOf(p.symbol));
    if (positions.length === 0) {
      const wallet = held.length ? screen('') : undefined;
      return {
        text: bookTag(u, practice) + (held.length ? w.noneTraded : w.nothingToSell),
        buttons: wallet ? [[{ text: w.b.wallet, webApp: wallet }], toMenu(u)] : [[{ text: w.b.buy, data: 'buy' }, { text: w.b.menu, data: 'menu' }]],
      };
    }
    const prices = await pricesOf(positions.map((p) => p.symbol));
    const value = (p: { symbol: string; amount: number }) => (prices[p.symbol] ?? 0) * p.amount;
    const rows = [...positions].sort((x, y) => value(y) - value(x)).map((p) => {
      const c = coin(u, p.symbol);
      const text = `${c.emoji} ${coinLabel(c)}  ${prices[p.symbol] === undefined ? amount(p.amount) : `${cash(value(p))} ${CASH_SYMBOL}`}`;
      return [share ? shareButton(text, p.symbol, share, practice) : { text, data: `sell:c:${p.symbol}` }];
    });
    return { text: bookTag(u, practice) + w.pickSell(share), buttons: [...rows, toMenu(u)], asks: { purpose: 'sell', ...(share && { fraction: share }) } };
  }

  const inPercent = (share: number) => Number((share * 100).toFixed(4));
  const shareButton = (text: string, symbol: string, share: number, practice: boolean) => tradeButton(text, symbol, { side: 'sell', share: inPercent(share) }, practice);

  /** `many`, `worth`: they have named a number of coins, or an amount. What share that is gets told, and offered. */
  async function pickShare(u: UserRecord, token: TokenInfo, { many, worth }: Pick<Question, 'many' | 'worth'> = {}): Promise<Reply> {
    const w = words(u);
    const practice = practising(u);
    const c = coin(u, token.symbol);
    const none = unread(u, practice, `sell:c:${token.symbol}`);
    if (none) return none;
    const held = money(u, practice).positions.find((p) => p.symbol === token.symbol);
    if (!held) return { text: bookTag(u, practice) + w.notHeld(c), buttons: [[{ text: w.b.balance, data: 'bal' }, { text: w.b.menu, data: 'menu' }]] };
    const px = await priceOf(token.symbol);
    const share = many ? many / held.amount : worth && px ? worth / (held.amount * px) : undefined;
    const what = many ? `${amount(many)} ${c.short}` : `${cash(worth ?? 0)} ${CASH_SYMBOL}`;
    return {
      text: bookTag(u, practice) + w.pickShare(c, held.amount, px === undefined ? undefined : held.amount * px, share === undefined ? '' : w.soMuch(what, share)),
      buttons: [
        ...(share && share >= TOLD_FROM && share <= 1 ? [[shareButton(`${partOf(share)}% ≈ ${what}`, token.symbol, share, practice)]] : []),
        [25, 50].map((n) => shareButton(`${n}%`, token.symbol, n / 100, practice)),
        [shareButton(w.b.most, token.symbol, MOST, practice), shareButton(w.b.all, token.symbol, 1, practice)],
        [{ text: w.b.back, data: 'sell' }],
      ],
      asks: { purpose: 'sell', token },
    };
  }

  /** "Did I read that right?" One press makes the order, if it was. `odd`: the words that were not understood. */
  function confirm(u: UserRecord, wish: Wish, odd: string[], byClaude = false): Reply {
    const w = words(u);
    const practice = practising(u);
    const c = coin(u, wish.token.symbol);
    const [what, data] =
      wish.kind === 'buy' ? [w.wish.buy(c, Number(wish.spend)), `buy:a:${c.symbol}:${wish.spend}:${markOf(practice)}`]
      : wish.kind === 'sell' ? [w.wish.sell(c, wish.fraction), `sell:f:${c.symbol}:${inPercent(wish.fraction)}:${markOf(practice)}`]
      : [w.planLine(c, Number(wish.spend), w.when(wish.time)), planButton(c.symbol, wish.spend, wish.time, markOf(practice))];
    return {
      text: bookTag(u, practice) + w.unsure(what) + (odd.length ? w.oddWords(odd) : '') + (byClaude ? w.readByClaude : ''),
      ...yesOrNo({ text: w.b.yes, data, style: 'primary' }, { text: w.b.no, data: 'drop' }),
    };
  }

  return { list, about, pickCoin, pickAmount, pickHolding, pickShare, confirm };
}
