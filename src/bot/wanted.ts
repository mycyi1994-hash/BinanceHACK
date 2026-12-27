// Coins that AnomaPay does not trade, or not yet. Whoever asks for one may hear of it once it does, and so may
// whoever wants to know of every new one. Like all news of the bot it ends in a question, never in a trade.
import { CASH_SYMBOL, SNAPSHOT, chainOf, comingAs, isContract, tokenNamed, tradableTokens } from '../core/config.js';
import { shortAddress } from '../core/format.js';
import type { Intent } from '../core/wishes.js';
import type { Desk } from './desk.js';
import { press } from './presses.js';
import { type UserData, type UserRecord, type Wanted, newShortId } from './records.js';
import type { Button, Reply } from './reply.js';

/** So many one person may wait for. */
const MOST = 10;
/** So many new coins are named in one message. */
const NAMED = 5;

export function wantedOf(desk: Desk) {
  const { chain, coin, mode, o, store, tokenOf, toMenu, tradeButtons, words } = desk;

  /** A copy of the bot that knows pretend money only never hears of a new coin, nor does one that AnomaPay does not answer. They promise nothing. */
  const hears = (): boolean => mode === 'live' && (o.hearsOfCoins?.() ?? true);

  const sold = () => tradableTokens(chain).filter((t) => t.symbol !== CASH_SYMBOL).map((t) => t.symbol);
  /** The coin of this name or contract, if it can be traded now. */
  const here = (word: string) => tokenOf(tokenNamed(chain, word)?.symbol);
  const nameOf = (u: UserRecord, word: string): string => (!word ? words(u).anyNew : isContract(word) ? shortAddress(word) : word);
  const waitsFor = (u: UserRecord, word: string): boolean => !!u.wanted?.some((x) => x.word.toLowerCase() === word.toLowerCase());

  /** The button that starts the wait. Not for what could never be recognised, nor for what is waited for already. `typed`: a name or a contract. Nothing: any new coin. */
  function offer(u: UserRecord, typed?: string): Button[] {
    const { b } = words(u);
    const word = typed === undefined ? '' : comingAs(typed);
    return !hears() || word === undefined || waitsFor(u, word) ? [] : [{ text: word ? b.want(nameOf(u, word)) : b.wantAny, data: press.want(word) }];
  }

  /** The same below a "no" to something that was typed. One odd word may be anything, so only what looks like a ticker is taken for a coin. */
  function offerFor(u: UserRecord, { reason, word, contract }: Extract<Intent, { kind: 'unknown' }>): Button[] {
    const isOne = reason === 'no-token' || reason === 'not-tradable' || (reason === 'address' && contract) || (reason === 'word' && /^\$?[a-z][a-z\d]{1,9}$/i.test(word ?? ''));
    return isOne && (contract ?? word) ? offer(u, contract ?? word) : [];
  }

  /** What somebody waits for, for the list of alerts. */
  const list = (u: UserRecord): Array<{ id: string; name: string }> => (u.wanted ?? []).map((x) => ({ id: x.id, name: nameOf(u, x.word) }));

  /** `typed`: the name or the contract of a coin. Nothing: whichever comes next. */
  function want(u: UserRecord, typed = ''): Reply {
    const w = words(u);
    const all = [{ text: w.b.tradeList, data: press.tokens }];
    if (tokenNamed(chain, typed)?.symbol === CASH_SYMBOL) return { text: w.cashToken, buttons: [toMenu(u)] };
    const now = typed && here(typed);
    if (now) return { text: w.wantHere(coin(u, now.symbol)), buttons: [...tradeButtons(u, now.symbol), toMenu(u)] };
    if (!hears()) return { text: w.wantDeaf(mode === 'practice'), buttons: [all, toMenu(u)] };
    const word = typed && comingAs(typed);
    if (word === undefined) return { text: w.wantByTicker(typed), buttons: [offer(u), toMenu(u)].filter((row) => row.length) };
    const waiting = u.wanted ?? [];
    if (!waitsFor(u, word)) {
      if (waiting.length >= MOST) return { text: w.tooManyWanted(MOST), why: w.tooManyWantedThere(MOST), buttons: [[{ text: w.b.alerts, data: press.alerts }]] };
      // One that was traded before and is only off the list for a while is no new coin when it is back.
      const known = [...new Set([...sold(), ...tradableTokens(chainOf(SNAPSHOT, chain.chain)).map((t) => t.symbol)])];
      const wanted: Wanted = { id: newShortId(), word, ...(!word && { known }) };
      store.update(u.id, (x) => (x.wanted = [...(x.wanted ?? []), wanted]));
    }
    // By its contract it is found for certain. By a name only if it has the same one there.
    const byName = word !== '' && !isContract(word);
    return { text: w.wantSet(nameOf(u, word), byName), buttons: [...(byName ? [offer(u)] : []), [{ text: w.b.alerts, data: press.alerts }, { text: w.b.menu, data: press.menu }]].filter((row) => row.length) };
  }

  /** What there is to tell this person now, and what is noted once it is told. */
  function news(u: UserRecord): Array<{ about: string; reply: Reply; told: (x: UserData) => void }> {
    const w = words(u);
    /** They have heard of these now, however they waited for them. */
    const heardOf = (symbols: readonly string[]) => (x: UserData): void => {
      x.wanted = x.wanted
        ?.filter((y) => !y.word || !symbols.includes(here(y.word)?.symbol ?? ''))
        .map((y) => (y.known ? { ...y, known: [...new Set([...y.known, ...symbols])] } : y));
    };
    const symbols = [...new Set((u.wanted ?? []).flatMap((x) => (x.word && here(x.word)?.symbol) || []))];
    const named = symbols.map((symbol) => {
      const those = u.wanted!.filter((x) => x.word && here(x.word)?.symbol === symbol);
      // By its contract it is that very coin. A name may be another one's as well.
      const text = w.wantCame(coin(u, symbol), those.some((x) => isContract(x.word)) ? undefined : tokenOf(symbol)!.address);
      return { about: `want ${those[0]!.id}`, reply: { text, buttons: [...tradeButtons(u, symbol), toMenu(u)] }, told: heardOf([symbol]) };
    });
    const any = u.wanted?.find((x) => !x.word);
    const fresh = any ? sold().filter((s) => !any.known?.includes(s) && !symbols.includes(s)) : [];
    if (!any || !fresh.length) return named;
    const [only, more] = fresh;
    const buttons = more ? [[{ text: w.b.tradeList, data: press.tokens }]] : tradeButtons(u, only!);
    const text = w.newCoins(fresh.slice(0, NAMED).map((s) => coin(u, s)), fresh.length);
    return [...named, { about: `want ${any.id}`, reply: { text, buttons: [...buttons, toMenu(u)] }, told: heardOf(fresh) }];
  }

  return { hears, offer, offerFor, list, want, waitsFor, news };
}
