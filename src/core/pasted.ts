// What people paste into a trading bot instead of typing a name: the address of a coin, or a link
// to its chart. If a coin of the list is behind it, the address of that coin takes its place.
import { type ChainSettings, CASH_SYMBOL, findToken } from './config.js';

/** Names a coin by the address of a pool in which it is traded: a link to a chart holds that one, not the coin's own. */
export type CoinAt = (pool: string) => string | undefined;

const LINK = /(?:https?:\/\/|\bwww\.)\S+|\b[a-z\d-]+(?:\.[a-z\d-]+)*\.[a-z]{2,}\/\S+/gi;
/** Of a coin or a person on BNB Chain; with 64 signs, of a pool in its newest exchanges; then those of other chains, and of AnomaPay. */
const ADDRESS = /0x(?:[\da-fA-F]{64}|[\da-fA-F]{40})(?![\da-zA-Z])|(?<![\da-zA-Z])(?=[A-Za-z]*[1-9])[1-9A-HJ-NP-Za-km-z]{32,}(?![\da-zA-Z])/g;

export interface Unpacked {
  text: string;
  /** The one coin that was pasted, by its address. */
  coin?: string;
  /** A link to something with an address that belongs to no coin of the list. */
  lost?: boolean;
  /** An address that belongs to no coin of the list, letter for letter. */
  stranger?: string;
}

export function unpack(chain: ChainSettings, raw: string, coinAt?: CoinAt): Unpacked {
  const coinBehind = (address: string): string | undefined => {
    const token = findToken(chain, address) ?? findToken(chain, coinAt?.(address) ?? '');
    // Money is on the other side of every trade: "?inputCurrency=USDT&outputCurrency=PEPE".
    return token?.symbol === CASH_SYMBOL ? undefined : token?.address;
  };
  let lost = false;
  let stranger: string | undefined;
  const coins = new Set<string>();
  const linkless = raw.replace(LINK, (link) => {
    const addresses = link.match(ADDRESS) ?? [];
    if (!addresses.length) return link;
    const coin = addresses.map(coinBehind).findLast(Boolean);
    lost ||= !coin;
    return ` ${coin ?? ''} `;
  });
  const text = linkless.replace(ADDRESS, (address) => {
    const coin = coinBehind(address);
    if (coin) coins.add(coin);
    else if (!findToken(chain, address)) stranger ??= address;
    return coin ?? address;
  });
  return { text, lost, stranger, coin: coins.size === 1 ? [...coins][0] : undefined };
}
