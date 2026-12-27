// Money at the ordinary deposit address: whether some has arrived there that was not moved in yet.
import { type TokenInfo, DUST, cashToken, toUnits } from '../../src/core/config';
import type { Look } from './balance-now';
import { ask } from './bot';
import { ago, now } from './clock';
import { botWatches, linkQuietly } from './link';
import { memory, ofAccount } from './memory';
import { state } from './state';
import type { Wallet } from './wallet';

/**
 * Set while somebody was shown the deposit address of an account and no money was moved in yet.
 * Only then, or when the account is empty, does the home screen ask a public node about that
 * address: whoever answers learns that this phone cares about it, so it is not asked for nothing,
 * and never about one account because of another.
 */
const expectingName = (account: string) => ofAccount('expecting', account);
export const expectMoney = (account: string): void => void memory.set(expectingName(account), String(now()));
const expecting = (account: string) => ago(Number(memory.get(expectingName(account)) ?? 0)) < 3 * 86_400_000;

export const isDust = (units: bigint, cash: TokenInfo): boolean => units < toUnits(String(DUST), cash.decimals);

/** So old the bot's look at the addresses may be. It takes one every 15 seconds. */
const FRESH_MS = 90_000;
/** So long it may take until it has come to an address that was made a moment ago. */
const SOON_MS = 45_000;
/** So long the bot may give no answer before the phone looks for itself. A line can be slow for a moment, and a new version of the bot takes one to start. */
const SILENT_MS = 12_000;
/** So long the bot's word is enough that nothing has come. Then this phone looks for itself once: the bot may be wrong. */
const TRUSTED_MS = 10 * 60_000;
/** Since when its word has been enough, and since when it is waited for, each for these addresses. */
let [trusted, awaited]: Array<{ of: string; since: number } | undefined> = [];
/** The addresses that the bot was told of from here, because it did not know all of them. */
let told = '';
/** When it was asked the first question that it has not answered, and none since. */
let silent: number | undefined;

/** What the bot has seen at the deposit addresses of this account, see `Lying` in the bot. Nothing: there is none that watches it, or it cannot say. `null`: no answer has come in time. */
async function askBot(wallet: Wallet): Promise<{ known: string[]; seen: string[]; holding: string[]; ago?: number } | undefined | null> {
  if (!botWatches()) return undefined;
  const told = await ask<Partial<Record<'known' | 'seen' | 'holding', unknown>> & { ago?: unknown }>('/api/arrived', { proof: wallet.proof }, 4_000).catch(() => null);
  if (told === null) return null;
  const lists = [told.known, told.seen, told.holding];
  if (!lists.every((x) => Array.isArray(x) && x.every((y) => typeof y === 'string'))) return undefined;
  const [known, seen, holding] = lists as [string[], string[], string[]];
  return { known, seen, holding, ...(typeof told.ago === 'number' && { ago: told.ago }) };
}

/**
 * Which deposit addresses of this account the bot looks after. An address that another phone has made is among them, if that one has a bot.
 * Without its answer a node hears of the address, so it is asked once more when none has come.
 */
export async function knownToBot(wallet: Wallet): Promise<string[] | undefined> {
  const bot = await askBot(wallet);
  return (bot === null ? await askBot(wallet) : bot)?.known;
}

/**
 * Whether money has come, as far as the bot can say. It looks at the addresses together with those of everybody else. A public node that this phone
 * asked would learn that they belong together, and from which IP address. So as long as nothing has come, no node is asked. What has come is seen by
 * the phone itself, before anything is signed.
 * `nothing`: nothing lies there. `soon`: the bot has not come to all of the addresses yet. `slow`: no answer has come, but not for long yet. `look`:
 * the phone has to look for itself, but only at the address `no`. Without that number the bot cannot tell, and the phone has to look at all of them.
 */
export async function botSays(wallet: Wallet): Promise<{ says: 'nothing' | 'soon' | 'slow' | 'look'; no?: number }> {
  if (trusted?.of === wallet.depositAddresses.join() && ago(trusted.since) > TRUSTED_MS) return { says: 'look', no: wallet.depositNo };
  const at = now();
  const bot = await askBot(wallet);
  silent = bot === null ? (silent ?? at) : undefined;
  if (silent !== undefined && ago(silent) < SILENT_MS) return { says: 'slow' };
  if (!bot) return { says: 'look' };
  // Another phone with the same words may have made some that this one does not know, and this one some that the bot does not know.
  wallet.learnOf(bot.known);
  const of = wallet.depositAddresses.join();
  const every = (list: string[]): boolean => wallet.depositAddresses.every((x) => list.includes(x));
  if (!every(bot.known) && told !== of) {
    told = of;
    void linkQuietly();
  }
  const no = wallet.depositAddresses.findIndex((x) => bot.holding.includes(x));
  if (no >= 0) return { says: 'look', no };
  if (!every(bot.seen)) {
    if (awaited?.of !== of) awaited = { of, since: now() };
    return { says: ago(awaited.since) < SOON_MS ? 'soon' : 'look' };
  }
  // The next time that it has not come to them yet, as after it was started anew, it is waited for again.
  awaited = undefined;
  if (!(bot.ago !== undefined && bot.ago < FRESH_MS)) return { says: 'look' };
  if (trusted?.of !== of) trusted = { of, since: now() };
  return { says: 'nothing' };
}
/** The phone has looked for itself, and a node has answered. From now on the bot is believed again. */
export const hasLooked = (): void => void (trusted = undefined);

/** What was last seen there, for each account by itself. `at`: the address where it lies. */
const arrivals = new Map<string, { asked: number; units: bigint; at?: string }>();
const seenHere = () => (state.wallet ? arrivals.get(state.wallet.payAddress) : undefined);
export const arrived = (): bigint => seenHere()?.units ?? 0n;
export const arrivedAt = (): string | undefined => seenHere()?.at;
/** The deposit screen has moved it into the hidden account. */
export function moneyMovedIn(account: string): void {
  memory.drop(expectingName(account));
  arrivals.set(account, { asked: now(), units: 0n });
}

/** Not looked for more often than this. */
const AGAIN_MS = 60_000;
export async function lookForMoney({ chain, picture }: Look): Promise<void> {
  const { wallet, practice } = state;
  if (practice || !wallet) return;
  const account = wallet.payAddress;
  // Another window may have moved it in: then what was seen here before is no longer true.
  if (picture.holdings.length > 0 && !expecting(account)) return void arrivals.delete(account);
  const before = arrivals.get(account);
  if (before && ago(before.asked) < AGAIN_MS) return;
  const question = { ...before, asked: now(), units: before?.units ?? 0n };
  arrivals.set(account, question);
  const token = cashToken(chain);
  if (!wallet.knowsAddresses) await wallet.findAddresses(token, await knownToBot(wallet));
  // What this phone has seen itself does not go away because of an older look of the bot's. It looks there again, and nowhere else.
  const there = wallet.depositAddresses.findIndex((x) => x === before?.at);
  const { says, no } = before?.units ? { says: 'look' as const, no: there < 0 ? undefined : there } : await botSays(wallet);
  if (says === 'soon' || says === 'slow') return void (arrivals.get(account) === question && arrivals.set(account, { ...question, asked: now() - AGAIN_MS + 15_000 }));
  const found = says === 'nothing' ? undefined : await wallet.moneyAt(token, (units) => isDust(units, token), no);
  if (says === 'look') hasLooked();
  // It was moved in while the node was answering. What the node says is older.
  if (arrivals.get(account) === question) arrivals.set(account, { asked: now(), units: found?.units ?? 0n, at: found && wallet.depositAddresses[found.no] });
}
