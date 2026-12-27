// Money at the ordinary deposit address: whether some has arrived there that was not moved in yet.
import { type TokenInfo, cashToken, toUnits } from '../../src/core/config';
import type { Look } from './balance-now';
import { ago, now } from './clock';
import { memory, ofAccount } from './memory';
import { state } from './state';

/**
 * Set while somebody was shown the deposit address of an account and no money was moved in yet.
 * Only then, or when the account is empty, does the home screen ask a public node about that
 * address: whoever answers learns that this phone cares about it, so it is not asked for nothing,
 * and never about one account because of another.
 */
const expectingName = (account: string) => ofAccount('expecting', account);
export const expectMoney = (account: string): void => void memory.set(expectingName(account), String(now()));
const expecting = (account: string) => ago(Number(memory.get(expectingName(account)) ?? 0)) < 3 * 86_400_000;

/** Less than a cent is not worth a word: moving it would cost more. */
export const isDust = (units: bigint, cash: TokenInfo): boolean => units < toUnits('0.01', cash.decimals);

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

export async function lookForMoney({ chain, picture }: Look): Promise<void> {
  const { wallet, practice } = state;
  if (practice || !wallet) return;
  const account = wallet.payAddress;
  // Another window may have moved it in: then what was seen here before is no longer true.
  if (picture.holdings.length > 0 && !expecting(account)) return void arrivals.delete(account);
  const before = arrivals.get(account);
  if (before && ago(before.asked) < 60_000) return;
  const question = { ...before, asked: now(), units: before?.units ?? 0n };
  arrivals.set(account, question);
  const token = cashToken(chain);
  await wallet.findAddresses(token);
  const found = await wallet.moneyAt(token, (units) => isDust(units, token));
  // It was moved in while the node was answering. What the node says is older.
  if (arrivals.get(account) === question) arrivals.set(account, { asked: now(), units: found?.units ?? 0n, at: found && wallet.depositAddresses[found.no] });
}
