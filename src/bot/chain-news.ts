// What the chain shows of an account, read with its view-only keys, and what the bot makes of it.
// Every step of the account comes from its own records, one transaction each, so nothing has to be
// guessed from how a balance changed.
import { CASH_SYMBOL, DUST, isNameless } from '../core/config.js';
import { costOfSold } from '../core/history.js';
import { holdingsOf } from '../core/ledger.js';
import type { Stand } from '../core/stages.js';
import { type Step, lastTrade, missingIn, remember, sideOf } from '../core/trail.js';
import type { Desk } from './desk.js';
import type { Done } from './done.js';
import { below, press } from './presses.js';
import type { Going, UserRecord } from './records.js';
import type { Reply, Word } from './reply.js';
import { CLOCKS_MS, type UnderWay, pastOf } from './under-way.js';

/** The phone is about to say itself how its step ended, and shows it there. This long the chat waits for that. */
const PHONE_FIRST_MS = 15_000;
/** A step nobody has announced: the phone may only be late with its word. */
const UNASKED_MS = 2 * 60_000;

export function chainNews(desk: Desk, { done, receiptButtons }: Done, way: UnderWay) {
  const { clock, coin, hasAccount, pricesOf, screen, some, store, words } = desk;

  /** What happened to the money stays in the chat: the menu comes below it. */
  const menuBelow = (u: UserRecord) => [{ text: words(u).b.menu, data: below(press.menu) }];

  /**
   * What there is to say about a step the chain has shown. `announced`: the phone has told of it. `before`: what the account did until then.
   * `left`: what has left the account by the chain. Coins that went for the fee had cost something, too.
   */
  function sayStep(u: UserRecord, step: Step, announced: boolean, first: boolean, before: Step[], left = step.paid): Reply {
    const w = words(u);
    const [paid, got] = [step.paid!, step.got!];
    if (step.kind === 'in') {
      const counted = u.positions.some((p) => p.symbol === got.symbol && p.cost > 0);
      if (got.symbol !== CASH_SYMBOL) return { text: w.arrivedCoin(some(u, got), isNameless(got.symbol) ? 'nothing' : counted ? 'price' : 'name'), buttons: [menuBelow(u)], quiet: true };
      return { text: w.arrived(got.amount, u.cash, first, announced), buttons: [[{ text: w.b.waitCrowd, data: below(press.wait()), style: 'primary' }], [{ text: w.b.buy, data: below(press.buy()) }]] };
    }
    const wallet = screen();
    if (step.kind === 'out') {
      if (announced) return { text: w.sentOut(some(u, paid), step.open === true), buttons: [menuBelow(u)], quiet: true };
      return { text: w.leftUnasked(some(u, paid), store.wasOff(step.at)), buttons: [...(wallet ? [[{ text: w.b.wallet, webApp: wallet, style: 'primary' as const }]] : []), [{ text: w.b.wasMe, data: below(press.wasMe) }]], quiet: false };
    }
    const side = sideOf(step);
    if (side === 'sell' && got.symbol !== CASH_SYMBOL) return { text: w.swapped({ paid: some(u, paid), got: some(u, got) }, store.wasOff(step.at)), buttons: receiptButtons(u, step.hash, true), quiet: false };
    return done(u, side, (side === 'buy' ? got : paid).symbol, paid.amount, got.amount, { first, hash: step.hash, cost: costOfSold(before, left ?? paid), elsewhere: announced ? undefined : store.wasOff(step.at) ? 'off' : 'unheard' });
  }

  /** "Buying PEPE", "Sending 5 USDT", "Moving 20 USDT into your hidden account" */
  function nameOf(u: UserRecord, g: Going): string {
    const w = words(u).step;
    if (!g.paid) return w.adding(some(u, g.got!));
    if (!g.got) return w.sending(some(u, g.paid));
    return g.paid.symbol === CASH_SYMBOL ? w.buying(coin(u, g.got.symbol)) : w.selling(coin(u, g.paid.symbol));
  }

  /** The phone never got to say that AnomaPay has this order, so its card in the chat still asks for an approval. */
  const cardOf = (g: Going | undefined, from: Stand | undefined) => (g?.order && from === 'handed' ? { replaces: g.order } : {});

  /** Whose step this is, and whether it is time to speak of it. */
  function whose(u: UserRecord, s: Step): { g?: Going; wait?: boolean } {
    const g = way.announced(u, s);
    const age = clock() - s.at;
    if (g) return { g, wait: (g.state === 'handed' || g.state === 'going') && !g.order && s.kind !== 'in' && age < PHONE_FIRST_MS };
    // Money that comes in is told at once, unless a trade is on its way that might bring it.
    return { wait: age < UNASKED_MS && !(s.kind === 'in' && !store.awaits(u.id)) };
  }

  /** Tells apart what is new in the account's own past. What cannot be told yet is new again next time. */
  function hearSteps(u: UserRecord, steps: Step[]): Reply[] {
    const fresh = missingIn(u.trail ?? [], steps);
    // Whatever was done before the bot looked after this account is taken over without a word,
    // unless the phone has told of it since.
    const older = fresh.filter((s) => s.at < u.account!.createdAt - CLOCKS_MS && !way.announced(u, s));
    if (older.length) store.update(u.id, (x) => (x.trail = remember(x.trail, ...older)));
    return fresh.filter((s) => !older.includes(s)).flatMap((s) => {
      const { g, wait } = whose(u, s);
      if (wait) return [];
      const past = pastOf(u);
      // Of a deposit the phone has told already, and nobody has heard of it here yet.
      const first = s.kind === 'in' ? !(u.trail ?? []).some((p) => p.kind === 'in') : !lastTrade(past);
      const { from, step } = way.see(u, s, g);
      // The money has left the ordinary address. If just as much arrives there again, that is news.
      if (g && s.kind === 'in') store.update(u.id, (x) => (x.waitingTold = undefined));
      // The person knows already that this is done. Money coming in is always worth a word.
      if (from === 'done' && s.kind !== 'in') return [];
      return [{ ...sayStep(u, step, g !== undefined, first, steps.slice(0, steps.indexOf(s)), s.paid), ...cardOf(g, from), happened: s.at }];
    });
  }

  /**
   * Called with the hidden account as just read from the chain: what it holds, and everything it
   * did to get there. This picture takes the place of whatever the bot believed before. Returns
   * what there is to tell.
   */
  async function onBalances(userId: number, seen: Record<string, number>, steps: Step[]): Promise<Reply[]> {
    const before = store.has(userId) ? store.user(userId) : undefined;
    if (!before || !hasAccount(before)) return [];
    const address = before.account!.payAddress;
    const held = (u: UserRecord, symbol: string) => u.positions.find((p) => p.symbol === symbol)?.amount ?? 0;
    const prices = await pricesOf(Object.entries(seen).flatMap(([s, n]) => (s !== CASH_SYMBOL && n > held(before, s) ? [s] : [])));
    // While the prices were being looked up, the person may have changed the account or left.
    if (!store.has(userId)) return [];
    const u = store.user(userId);
    if (!hasAccount(u) || u.account!.payAddress !== address) return [];

    const money = seen[CASH_SYMBOL] ?? 0;
    const positions = holdingsOf(u.positions, seen, steps, (s) => prices[s]);
    if (u.syncedAt === undefined || u.cash !== money || JSON.stringify(u.positions) !== JSON.stringify(positions)) store.update(userId, (x) => Object.assign(x, { cash: money, positions }));
    // Only how fresh the picture is.
    store.touch(userId, (x) => (x.syncedAt = clock()));

    const w = words(u);
    const news = hearSteps(u, steps);
    for (const { g, from, minutes } of way.giveUp(u)) {
      news.push({ text: w.lost(nameOf(u, g), minutes, !!g.paid && !g.got), buttons: [[{ text: w.b.balance, data: below(press.balance) }, ...menuBelow(u)]], ...cardOf(g, from) });
    }
    return news;
  }

  /** Called with the amount of cash sitting at the ordinary deposit addresses. Speaks once per arrival. */
  function onDepositWaiting(userId: number, waiting: number): Word[] {
    if (!store.has(userId)) return [];
    const u = store.user(userId);
    // While the phone is moving it in, it lies there for about a minute longer. That is no news.
    if (!hasAccount(u) || way.movingIn(u)) return [];
    const [there, address] = [waiting.toFixed(4), u.account!.depositAddress];
    if (u.waitingTold === there) return [];
    // The account may have been replaced before Telegram has taken the message.
    const told = () =>
      void store.update(userId, (x) => {
        if (x.account?.depositAddress === address) x.waitingTold = there;
      });
    if (waiting < DUST) {
      told();
      return [];
    }
    const w = words(u);
    const webApp = screen({ place: 'deposit' });
    return [{ userId, about: 'deposit', told, reply: { text: w.waiting(waiting), buttons: webApp ? [[{ text: w.b.moveIn, webApp, style: 'success' }]] : undefined } }];
  }

  /** Whether these steps cannot be all there is: the phone has told of more. */
  const lacks = (userId: number, steps: Step[]): boolean => way.halfShown(store.user(userId), steps);

  return { onBalances, onDepositWaiting, lacks };
}
