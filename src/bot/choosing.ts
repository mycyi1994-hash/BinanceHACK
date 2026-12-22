// Choosing a coin and an amount with buttons, without typing.
import { type Shelf, coinLabel, shelfOf } from '../core/coins.js';
import { type TokenInfo, CASH_SYMBOL } from '../core/config.js';
import { amount, cash } from '../core/format.js';
import type { Desk } from './desk.js';
import type { UserRecord } from './records.js';
import { type Reply, rowsOf } from './reply.js';

/** First page of the coin list. */
const POPULAR = ['PEPE', 'TSLAB', 'WBNB', 'NVDAB', 'FLOKI', 'XAUM', 'ETH', 'QQQB'];
/** Amounts many people use: a trade of 10 says less about you than one of 13.37. */
export const COMMON_AMOUNTS = [5, 10, 25, 50];

type Purpose = 'buy' | 'alert' | 'plan';

export function choosing(desk: Desk) {
  const { bookTag, chain, coin, lang, money, practising, priceOf, pricesOf, ready, spentToday, tokenOf, toMenu, words } = desk;

  function list(u: UserRecord): Reply {
    const { b, list } = words(u);
    const shelf = (s: Shelf) => shelfOf(chain, s, lang(u)).map((c) => `${c.emoji} ${coinLabel(c).replace(/&/g, '&amp;')}`).join('  ');
    return { text: list(shelf('meme'), shelf('stock'), shelf('coin')), buttons: ready(u) ? [[{ text: b.buy, data: 'buy', style: 'success' }, { text: b.menu, data: 'menu' }]] : [toMenu(u)] };
  }

  function pickCoin(u: UserRecord, purpose: Purpose, shelf?: Shelf): Reply {
    const w = words(u);
    const inShelf = shelf === 'meme' || shelf === 'stock' || shelf === 'coin';
    const coins = inShelf ? shelfOf(chain, shelf, lang(u)) : POPULAR.filter((s) => tokenOf(s)).map((s) => coin(u, s));
    const shelves: Array<[Shelf, string]> = [['meme', w.b.memes], ['stock', w.b.stocks], ['coin', w.b.coins]];
    const title = { buy: w.pickCoin, alert: w.pickAlertCoin, plan: w.pickPlanCoin }[purpose];
    return {
      text: bookTag(u, practising(u)) + title,
      buttons: [
        ...rowsOf(coins.map((c) => ({ text: `${c.emoji} ${coinLabel(c)}`, data: `${purpose}:c:${c.symbol}` })), 2),
        shelves.map(([s, text]) => ({ text: s === shelf ? `• ${text}` : text, data: `pick:${purpose}:${s}` })),
        [inShelf ? { text: w.b.back, data: `pick:${purpose}` } : { text: w.b.menu, data: purpose === 'buy' ? 'menu' : `${purpose}s` }],
      ],
    };
  }

  /** The most a buy may spend right now: what is there, and what the limits still allow. */
  function roomFor(u: UserRecord, practice: boolean): number {
    const { maxPerTrade, maxPerDay } = u.rules;
    const m = money(u, practice);
    return Math.min(m.cash, maxPerTrade ?? Infinity, maxPerDay === null ? Infinity : maxPerDay - spentToday(u, m));
  }

  async function pickAmount(u: UserRecord, token: TokenInfo): Promise<Reply> {
    const w = words(u);
    const practice = practising(u);
    const room = roomFor(u, practice);
    const fits = (list: number[]) => list.filter((n) => n <= room);
    const amounts = fits(COMMON_AMOUNTS).length ? fits(COMMON_AMOUNTS) : fits([1, 2, 3]);
    // With money there but no room, it is the person's own limit for today that is used up.
    const m = money(u, practice);
    const { maxPerDay } = u.rules;
    const usedUp = amounts.length === 0 && maxPerDay !== null && m.cash >= 1;
    const more = usedUp ? { text: w.b.limits, data: 'rules' } : practice ? { text: w.b.topUp, data: 'practice:top' } : { text: w.b.add, data: 'dep' };
    return {
      text: bookTag(u, practice) + (usedUp ? w.dayUsedUp(coin(u, token.symbol), maxPerDay, spentToday(u, m)) : w.pickAmount(coin(u, token.symbol), await priceOf(token.symbol), m.cash)),
      buttons: [
        amounts.length ? amounts.map((n) => ({ text: `${n} ${CASH_SYMBOL}`, data: `buy:a:${token.symbol}:${n}` })) : [more],
        [{ text: w.b.back, data: 'pick:buy' }, { text: w.b.alertMe, data: `alert:c:${token.symbol}` }],
      ],
    };
  }

  async function pickHolding(u: UserRecord): Promise<Reply> {
    const w = words(u);
    const practice = practising(u);
    const { positions } = money(u, practice);
    if (positions.length === 0) return { text: bookTag(u, practice) + w.nothingToSell, buttons: [[{ text: w.b.buy, data: 'buy', style: 'success' }, { text: w.b.menu, data: 'menu' }]] };
    const prices = await pricesOf(positions.map((p) => p.symbol));
    const value = (p: { symbol: string; amount: number }) => (prices[p.symbol] ?? 0) * p.amount;
    const rows = [...positions].sort((x, y) => value(y) - value(x)).map((p) => {
      const c = coin(u, p.symbol);
      return [{ text: `${c.emoji} ${coinLabel(c)}  ${prices[p.symbol] === undefined ? amount(p.amount) : `${cash(value(p))} ${CASH_SYMBOL}`}`, data: `sell:c:${p.symbol}` }];
    });
    return { text: bookTag(u, practice) + w.pickSell, buttons: [...rows, toMenu(u)] };
  }

  async function pickShare(u: UserRecord, token: TokenInfo): Promise<Reply> {
    const w = words(u);
    const practice = practising(u);
    const c = coin(u, token.symbol);
    const held = money(u, practice).positions.find((p) => p.symbol === token.symbol);
    if (!held) return { text: bookTag(u, practice) + w.notHeld(c), buttons: [[{ text: w.b.balance, data: 'bal' }, { text: w.b.menu, data: 'menu' }]] };
    const px = await priceOf(token.symbol);
    return {
      text: bookTag(u, practice) + w.pickShare(c, held.amount, px === undefined ? undefined : held.amount * px),
      buttons: [
        [25, 50].map((n) => ({ text: `${n}%`, data: `sell:f:${token.symbol}:${n}` })).concat({ text: w.b.all, data: `sell:f:${token.symbol}:100` }),
        [{ text: w.b.back, data: 'sell' }],
      ],
    };
  }

  return { list, pickCoin, pickAmount, pickHolding, pickShare };
}
