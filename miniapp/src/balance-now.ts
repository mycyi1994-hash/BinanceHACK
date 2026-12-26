// The balance on the screen, with its prices, and the count of what others do. What was read a moment ago is
// good for a while, so screens that follow each other do not ask for the same thing again.
import { type ChainSettings, CASH_SYMBOL, isNameless } from '../../src/core/config';
import { CrowdReader, type Mark } from '../../src/core/crowd';
import { type Market, DexScreenerPrices } from '../../src/core/market';
import { pause } from '../../src/core/patience';
import { askSoon } from './bot';
import { ago, now } from './clock';
import { type Picture, pictureOf } from './holdings';
import { keptCrowd } from './memory';
import type { Balances, Purse } from './purse';
import { purse } from './state';
import { withBot } from './telegram';

/** The bot has counted the hidden records already and hands everybody the same list. So this phone need not ask a public node. */
const countedByBot = async (): Promise<Mark[] | undefined> => (await askSoon<{ marks?: Mark[] }>('/api/crowd'))?.data.marks;

const sources = new WeakMap<ChainSettings, { prices: DexScreenerPrices; crowd: CrowdReader }>();
export function sourcesOf(chain: ChainSettings) {
  let found = sources.get(chain);
  if (!found) sources.set(chain, (found = { prices: new DexScreenerPrices(chain), crowd: new CrowdReader(chain, { first: withBot ? countedByBot : undefined, keep: keptCrowd }) }));
  return found;
}

/**
 * The count for a last look before a step. With real money no public node is asked here: it would
 * learn that somebody at this internet address is about to do something, and a minute later the
 * step stands on the chain. So it is the bot's count, or what this phone has counted before.
 */
export const countedFor = async (chain: ChainSettings, practice: boolean): Promise<Mark[] | undefined> => {
  const { crowd } = sourcesOf(chain);
  const marks = await (practice ? crowd.read().catch(() => undefined) : crowd.quietly());
  answered.set(practice, marks);
  return marks;
};
const answered = new Map<boolean, Mark[] | undefined>();
/** What came of it the last time, for a screen that is drawn again: it is to look at once the way it will look. Nothing as long as it was never asked. */
export const lastCount = (practice: boolean): { marks: Mark[] | undefined } | undefined => (answered.has(practice) ? { marks: answered.get(practice) } : undefined);

/** The same for a step that is about to be made with this money. */
export const countFor = (money: Purse): Promise<Mark[] | undefined> => money.chain().then((chain) => countedFor(chain, money.practice)).catch(() => undefined);

/** Prices are a help, not a condition: without them the screens show amounts only. */
export const marketOf = (chain: ChainSettings, symbols: string[]): Promise<Record<string, Market>> => sourcesOf(chain).prices.market(symbols).catch(() => ({}));
/** The same for somebody who does not want to wait: what is there after `ms`. The rest is there the next time. */
export const marketSoon = (chain: ChainSettings, symbols: string[], ms = 1500): Promise<Record<string, Market>> => Promise.race([marketOf(chain, symbols), pause(ms).then(() => ({}))]);

export interface Look {
  chain: ChainSettings;
  /** As it was read a moment ago. */
  bal: Balances;
  /** What the person is shown: the same, or, while that one is torn, the last reading that was whole. */
  seen: Balances;
  /** The figures of `seen`, with what a step on its way has tied up. */
  picture: Picture;
  /** Only what can be used now, for whoever trades or sends. */
  usable: Picture;
}

let last: { purse: Purse; at: number; look: Promise<Look>; known?: Look; whole?: Balances } | undefined;

/** The balance with prices, read again when the last reading is older than `maxAge` milliseconds. */
export function look(maxAge = 0): Promise<Look> {
  const p = purse();
  if (last?.purse === p && ago(last.at) < maxAge) return last.look;
  const read = async (): Promise<Look> => {
    // What the coins cost is known elsewhere, and need not wait until it is known how many there are.
    if (p.likely) void marketOf(p.likely, [CASH_SYMBOL]);
    const bal = await p.balances();
    const { chain, bySymbol, costs } = bal;
    if (!bal.torn) entry.whole = bal;
    const seen = entry.whole ?? bal;
    // A coin that is on no list has no price either.
    const coins = [...new Set([...seen.owned.keys(), ...bySymbol.keys()])].filter((s) => s !== CASH_SYMBOL && !isNameless(s));
    // Asked for in any case, or the price source could tell when somebody holds a coin and when not. Only nobody waits for it then.
    const market = await (coins.length ? marketSoon(chain, coins) : (void marketOf(chain, [CASH_SYMBOL]), {}));
    return { chain, bal, seen, picture: pictureOf(chain, seen, market, bySymbol), usable: pictureOf(chain, { owned: bySymbol, costs }, market) };
  };
  const before = last?.purse === p ? last : undefined;
  const entry: NonNullable<typeof last> = { purse: p, at: now(), look: read(), known: before?.known, whole: before?.whole };
  last = entry;
  entry.look.then((l) => (entry.known = l)).catch(() => (entry.at = 0));
  return entry.look;
}
/** Something was traded, sent or put in: the next look reads anew. Until then the last one is behind, and says so. */
export function balancesChanged(): void {
  if (!last) return;
  last.at = 0;
  const { known, purse: p } = last;
  if (known && !p.practice) last.known = { ...known, bal: { ...known.bal, settling: true, torn: true } };
}
/** The newest balance that was read, to draw at once while another one is on its way. */
export const lastLook = (): Look | undefined => (last?.purse === purse() ? last.known : undefined);
