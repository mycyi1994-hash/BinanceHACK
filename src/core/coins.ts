// How each listed coin is shown to people: a small picture, a short name used next to amounts, a
// full name, and the shelf it stands on. AnomaPay's own list decides what can be traded; a coin
// that is not described here still works and is shown by its symbol.
import { type ChainSettings, type TokenInfo, CASH_SYMBOL, isNameless, tradableTokens } from './config.js';
import { amount, cash, shortAddress } from './format.js';
import type { Lang } from './lang.js';

export type Shelf = 'meme' | 'stock' | 'coin' | 'cash';
/** Those that people choose from. */
export const SHELVES = ['meme', 'stock', 'coin'] as const satisfies readonly Shelf[];

interface Look {
  emoji: string;
  shelf: Shelf;
  /** Written after an amount: "742,500 PEPE". */
  short?: string;
  name?: string;
  ko?: string;
  /** Goes by its name, as every stock does: few people know what this ticker stands for. */
  named?: true;
  /** One token of a stock stands for so many shares, where that is not one. Its contract says so, and `npm run check:chain` asks it. */
  shares?: number;
}

const LOOKS: Record<string, Look> = {
  USDT: { emoji: '💵', shelf: 'cash' },
  USDC: { emoji: '💵', shelf: 'cash' },
  USD1: { emoji: '💵', shelf: 'cash' },
  USDe: { emoji: '💵', shelf: 'cash' },
  WBNB: { emoji: '🔶', shelf: 'coin', short: 'BNB', name: 'BNB', ko: '비앤비' },
  ETH: { emoji: '💎', shelf: 'coin', name: 'Ethereum', ko: '이더리움' },
  XAN: { emoji: '🕶️', shelf: 'coin', name: 'Anoma', ko: '아노마' },
  XAUM: { emoji: '🥇', shelf: 'coin', name: 'Gold', ko: '금', named: true },
  LINK: { emoji: '🔗', shelf: 'coin', name: 'Chainlink', ko: '체인링크' },
  UNI: { emoji: '🦄', shelf: 'coin', name: 'Uniswap', ko: '유니스왑' },
  AAVE: { emoji: '👻', shelf: 'coin', name: 'Aave', ko: '에이브' },
  WLFI: { emoji: '🦅', shelf: 'coin', name: 'World Liberty', ko: '월드리버티' },
  PEPE: { emoji: '🐸', shelf: 'meme', name: 'Pepe', ko: '페페' },
  FLOKI: { emoji: '🐕', shelf: 'meme', name: 'Floki', ko: '플로키' },
  CHEEMS: { emoji: '🐶', shelf: 'meme', name: 'Cheems', ko: '침스' },
  BABYDOGE: { emoji: '🐾', shelf: 'meme', name: 'Baby Doge', ko: '베이비도지' },
  $BANANA: { emoji: '🍌', shelf: 'meme', short: 'BANANA', name: 'Banana For Scale', ko: '바나나 포 스케일' },
  MUBARAK: { emoji: '🌙', shelf: 'meme', name: 'Mubarak', ko: '무바라크' },
  TUT: { emoji: '🎓', shelf: 'meme', name: 'Tutorial', ko: '튜토리얼' },
  BROCCOLI: { emoji: '🥦', shelf: 'meme', name: 'Broccoli', ko: '브로콜리' },
  币安人生: { emoji: '🌴', shelf: 'meme', short: 'BinanceLife', name: 'BinanceLife (币安人生)', ko: '바이낸스라이프' },
  哈基米: { emoji: '🐱', shelf: 'meme', short: 'Hajimi', name: 'Hajimi (哈基米)', ko: '하지미' },
  龙虾: { emoji: '🦞', shelf: 'meme', short: 'Lobster', name: 'Lobster (龙虾)', ko: '랍스터' },
  QQQB: { emoji: '📊', shelf: 'stock', name: 'Nasdaq 100', ko: '나스닥 100' },
  SPYB: { emoji: '🏛️', shelf: 'stock', name: 'S&P 500', ko: 'S&P 500' },
  TSLAB: { emoji: '🚗', shelf: 'stock', name: 'Tesla', ko: '테슬라' },
  NVDAB: { emoji: '🎮', shelf: 'stock', name: 'NVIDIA', ko: '엔비디아' },
  AAPLB: { emoji: '🍎', shelf: 'stock', name: 'Apple', ko: '애플' },
  SPCXB: { emoji: '🚀', shelf: 'stock', name: 'SpaceX', ko: '스페이스X' },
  CRCLB: { emoji: '⭕', shelf: 'stock', name: 'Circle', ko: '서클' },
  MUB: { emoji: '🧠', shelf: 'stock', name: 'Micron', ko: '마이크론' },
  SNDKB: { emoji: '💾', shelf: 'stock', name: 'Sandisk', ko: '샌디스크', shares: 8 },
  MSTRB: { emoji: '🟠', shelf: 'stock', name: 'Strategy', ko: '스트래티지' },
  GMEB: { emoji: '🕹️', shelf: 'stock', name: 'GameStop', ko: '게임스탑' },
  BNCB: { emoji: '🏦', shelf: 'stock', name: 'CEA Industries', ko: 'CEA 인더스트리' },
};

export interface Coin {
  symbol: string;
  emoji: string;
  shelf: Shelf;
  short: string;
  name: string;
  named: boolean;
  /** Of a stock: so many shares one token stands for. */
  shares: number;
}

export function coinOf(symbol: string, lang: Lang = 'en', token?: TokenInfo): Coin {
  if (isNameless(symbol)) return { symbol, emoji: '🪙', shelf: 'coin', short: shortAddress(symbol), name: lang === 'ko' ? '목록에 없는 코인' : 'a coin that is not on the list', named: false, shares: 1 };
  const look = Object.hasOwn(LOOKS, symbol) ? LOOKS[symbol] : undefined;
  const short = look?.short ?? symbol;
  const name = (lang === 'ko' ? look?.ko : undefined) ?? look?.name ?? token?.name ?? symbol;
  const shelf = look?.shelf ?? (token?.kind === 'bstock' ? 'stock' : 'coin');
  return { symbol, emoji: look?.emoji ?? '🪙', shelf, short, name, named: look?.named ?? shelf === 'stock', shares: look?.shares ?? 1 };
}

/** What a button or a list row calls the coin: stocks and gold by their name, everything else by its ticker. */
export const coinLabel = (c: Coin): string => (c.named ? c.name : c.short);

/** "10 USDT", "1,063,000 PEPE". Of a coin that goes by its contract nobody here knows how much it is. */
export const quantity = (n: number, c: Coin, name = c.short): string => (isNameless(c.symbol) ? `${c.name} (${c.short})` : `${c.symbol === CASH_SYMBOL ? cash(n) : amount(n)} ${name}`);

/** Everything that can be bought, shelf by shelf, in the order of the table above. */
export function shelfOf(chain: ChainSettings, shelf: Shelf, lang: Lang = 'en'): Coin[] {
  const order = Object.keys(LOOKS);
  const rank = (s: string) => (order.includes(s) ? order.indexOf(s) : order.length);
  return tradableTokens(chain)
    .map((t) => coinOf(t.symbol, lang, t))
    .filter((c) => c.shelf === shelf)
    .sort((a, b) => rank(a.symbol) - rank(b.symbol));
}
