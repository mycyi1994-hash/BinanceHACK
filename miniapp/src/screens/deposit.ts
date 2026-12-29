// Adding money. USDT first arrives at an ordinary address of this account, in the open; one tap
// moves it into the hidden account. Whoever already uses AnomaPay can send it in hidden at once.
import { encodeQR } from 'qr';
import { ApiError } from '../../../src/core/anomapay';
import { FORESEEN, daysFor } from '../../../src/core/company';
import { type ChainSettings, type TokenInfo, CASH_SYMBOL, atLeast, cashToken, fromUnits, numberOf } from '../../../src/core/config';
import { shortAddress, tailOf } from '../../../src/core/format';
import { FEW, SCALE } from '../../../src/core/hiding';
import { pause } from '../../../src/core/patience';
import { SHARED, cap } from '../../../src/core/shared-words';
import { botSays, expectMoney, hasLooked, isDust, knownToBot } from '../arrivals';
import { lastLook, whenCounted } from '../balance-now';
import { ask } from '../bot';
import { ago, now } from '../clock';
import { job, start, underWay } from '../job';
import { botWatches, linkQuietly, wordsChecked } from '../link';
import { log } from '../log';
import { type Screen, back, copyText, needsArrow, repeat, sheet, show, toast, turnInto } from '../nav';
import { movedIn } from '../notes';
import { forgetful } from '../opened';
import { inBrowser, state, t } from '../state';
import { buzz } from '../telegram';
import { Trouble, contractsIn, raw } from '../trouble';
import { coin, disc, facts, group, grouped, icon, kv, note, open, paperToBe, pill, remark, sentences, topRow, wait } from '../ui';
import type { Wallet } from '../wallet';
import { addressList, addressSheet } from './address';
import { failure, topUp } from './answers';
import { words } from './backup';
import { logSheet, message } from './message';
import { smallPrint } from './price-words';
import { goHome, hasReal, openAccount, openWords, outcome, startForReal, toPractice } from './ways';

/** What the bot pays is there within seconds. After so long it is better to say how else it can go on. */
const BOT_PAYS_MS = 45_000;

export async function deposit(): Promise<void> {
  if (state.practice) return pretend();
  if (underWay() && job()?.what.kind === 'add') return turnInto(outcome);
  const w = t().deposit;
  const { settings } = state.wallet!;
  /** Better to hear that before sending money than after. */
  const next = (chain?: ChainSettings): Screen => (!chain ? blocked(w.blockedSub) : chain.enabled ? address() : blocked(w.pausedSub));
  // The balance was read a moment ago. That says nothing about AnomaPay's door as long as only its other server has answered.
  const known = settings.heard ? lastLook()?.chain : undefined;
  if (known) return next(known)();
  const page = show(`${topRow({ back: needsArrow() })}<h1>${w.head}</h1><div class="waiting">${wait(14)}</div>`);
  // It only fails where AnomaPay turns the whole region away.
  const chain = await settings.forLooking().catch(() => undefined);
  if (page.live) next(chain)();
}
/** The key can get lost, see `words`. So nobody gets an address to send money to before there is another way back. */
const address = (anyway = false): Screen => (wordsChecked() ? where(undefined, anyway) : words(true));

function pretend(): void {
  const w = t().deposit;
  const page = show(`${topRow({ back: needsArrow() })}<div class="word">${disc(coin(CASH_SYMBOL), 'l')}<h1>${w.head}</h1><p class="sub">${sentences(w.practice)}</p></div><div class="foot">${pill('more', w.more)}${state.wallet || !hasReal() ? '' : pill('real', openWords(), 'bare')}</div>`, 'saying');
  page.on('real', () => {
    startForReal();
    turnInto(openAccount);
  });
  page.on('more', async () => {
    await topUp();
    if (page.live) back();
  });
}

/** Nothing can be moved in from here right now, or nothing at all. */
const blocked = (why: string): Screen => () => {
  const w = t().deposit;
  message({ head: w.blocked, sub: why, mark: ['alert', 'warn'], ways: [{ id: 'try', text: t().welcome.tryIt, go: toPractice }, { id: 'anyway', text: w.showAnyway, go: () => turnInto(address(true)) }] })();
};

const line = (act: string, title: string) => `<button class="row" data-do="${act}"><span><b>${title}</b></span>${icon('chev', 18)}</button>`;

/**
 * The deposit addresses of the account, and a new one. Whoever knows an address sees all that ever came to it. The first
 * time it says what a new one is good for and what it costs; later the addresses themselves are what somebody comes for.
 * `changed`: called once another one is in use, with what to say of that.
 */
function addressesSheet(wallet: Wallet, changed: (said: string) => unknown): void {
  const w = t().deposit;
  const several = wallet.depositAddresses.length > 1;
  const s = sheet(`<h2>${w.other}</h2>${several
    ? `${addressList(wallet, 'use', w.useThis, true)}<p class="said below">${sentences(`${w.oldAgain}${botWatches() ? ` ${w.oldTold}` : ''}`)}</p>`
    : facts([['blind', ...w.apart], ...(botPays() ? [] : [['plus', ...w.feeAgain] as const]), ['down', ...w.oldOnes]])}
    <div class="foot">${pill('new', w.newOne)}${several && !botPays() ? `<p class="said center tiny">${w.eachCosts}</p>` : ''}</div>`, w.other);
  const use = async (take: () => unknown, said: string): Promise<void> => {
    if (underWay()) throw new Trouble({ code: 'busy' });
    await take();
    // The bot says when money arrives, so it has to know where.
    if (botWatches()) void linkQuietly();
    buzz('pick');
    s.close();
    changed(said);
  };
  s.acts({ use: (no) => use(() => wallet.useAddress(Number(no)), w.oldInUse) });
  s.on('new', () => use(async () => wallet.newAddress(cashToken(await wallet.chain()), await knownToBot(wallet)), w.newInUse));
}

/** The bot can pay the first fee, if the person wants that. */
const botPays = (): boolean => botWatches() && !!state.me?.paysGas;

/** What has to be known before the first money comes to an address. Where the bot cannot pay the fee, it needs some BNB. `known`: this person has put money in before, by another address. */
const firstTime = (known: boolean): string => {
  const w = t().deposit;
  const rows = [...(known ? [] : [['alert', ...w.little] as const]), ...(botPays() ? [] : [['plus', w.fee, known ? w.feeEach : w.feeOnce] as const])];
  return rows.length ? `<h2 class="part">${known ? w.firstHere : w.firstTime}</h2>${facts(rows)}` : '';
};

/** How often the addresses from before are looked at, while nothing comes to the one in use. */
const OTHERS_MS = 60_000;
/**
 * The address in use, and what has arrived there. `found`: an address from before to which money has come, and how much.
 * `anyway`: AnomaPay does not open here, and the person wants to see it all the same.
 */
const where = (found?: { no: number; arrived: string }, anyway = false): Screen => () => {
  const w = t().deposit;
  const wallet = state.wallet!;
  const at = found?.no ?? wallet.depositNo;
  const address = wallet.depositAddresses[at]!;
  // What decides comes before the address, and what happens afterwards behind it.
  const page = show(`${topRow({ back: needsArrow() })}
    <h1 id="head" aria-live="polite">${w.head}</h1><p id="sub" class="sub"></p>
    <div id="state" class="state" aria-live="polite"></div>
    <div id="which" class="which"><div id="what"></div><div class="notices">${remark('alert', w.only, 'warn')}</div></div>
    <div id="where" class="where">
      <p>${grouped(address)}</p>
      ${pill('copy', w.copy)}
      <div class="qr" role="img" aria-label="${w.code}">${encodeQR(address, 'svg', { border: 4, ecc: 'medium' })}</div>
    </div>
    <p id="looking" class="looking said" aria-live="polite" aria-atomic="true"></p>
    <div id="then"><div id="first"></div><h2 class="part">${w.rest}</h2><p class="said">${w.then}</p><div id="pace"></div>
      ${forgetful() && inBrowser() ? `<div class="notices">${remark('alert', botWatches() ? `${w.tap} ${w.reminded}` : w.tap)}</div>` : ''}
      <h2 class="part">${w.from}</h2><p class="said">${w.fromSub}</p>
      <div id="ways" class="stack"></div></div>
    <div class="foot" id="foot"></div>`);
  // How long that takes changes from day to day, and with the amount. Said only where the others are counted already.
  whenCounted(wallet, page, (marks) => {
    const all = SCALE.flatMap((amount) => {
      const days = marks && daysFor(FEW, marks, { symbol: CASH_SYMBOL, amount }, lastLook()?.seen.past ?? []);
      return days === undefined ? [] : [{ sum: `${amount} ${CASH_SYMBOL}`, days }];
    });
    // The larger the sum, the longer it takes. Of those that take as long, the largest says enough.
    const upTo = new Map(all.filter((x) => x.days <= FORESEEN).map((x) => [SHARED[state.lang].span(x.days), x.sum]));
    const paces = [...upTo].map(([span, sum]) => kv(w.toTrade(sum), cap(span)));
    // From the first one on that takes too long to be foretold, the same is true of all larger ones.
    const long = all.find((x) => x.days > FORESEEN);
    if (long) paces.push(kv(w.toTradeMore(long.sum), cap(w.overMonth)));
    page.fill('pace', paces.length ? `${group(paces)}<p class="said below">${sentences(w.guess)}</p>` : '');
  });
  page.on('copy', () => copyText(address));
  let move: (() => unknown) | undefined;
  /** Set when AnomaPay names contracts that the person has to say yes to first. */
  let contracts: string | undefined;
  /** Something still has to be sent to the address: the money, or the BNB for its fee. */
  let needed = !found;
  /** Whether the permission is there that costs a fee. The next look says it for certain. */
  let given: boolean | undefined;
  /**
   * A coin is moved out of an ordinary address only with its permission, and giving that costs a
   * fee once, in BNB. A bot with a gas helper can pay it. But then everybody can see that this
   * address belongs to one of its users, so that is said before the yes, with the other way next to it.
   */
  let fee: 'bot' | 'own' | 'refused' = botPays() ? 'bot' : 'own';
  /** The bot is paying: until its BNB is there, nothing on this screen changes. */
  let paying = false;
  page.acts({
    move: () => move?.(),
    later: back,
    agree: () => (wallet.settings.agree(contracts!), again()),
    log: logSheet,
    own: () => ((fee = 'own'), again()),
    second: () => addressSheet(t().settings.account, w.secondSub, wallet.payAddress),
    // From the top, where the new address stands.
    address: () => addressesSheet(wallet, (said) => {
      if (!page.live) return;
      turnInto(where(undefined, anyway));
      toast(`${icon('check', 18, true)} ${said}`);
    }),
  });
  expectMoney(wallet.payAddress);
  /** One yes for both: the bot pays, its BNB is there within seconds, and then the money moves. */
  const moveOnBot = async (token: TokenInfo, units: bigint): Promise<void> => {
    paying = true;
    try {
      const paid = await ask<{ ok?: boolean }>('/api/gas', { address, proof: wallet.proof }).then((x) => x.ok === true, (e) => (log(`bot: ${raw(e)}`), false));
      for (const from = now(); paid && page.live && ago(from) < BOT_PAYS_MS; await pause(1500)) {
        const s = await wallet.waiting(token, at).catch(() => undefined);
        if (s && s.gasBalance >= s.approvalCost) return page.live ? moveIn(token, units, true, at) : undefined;
      }
    } finally {
      paying = false;
    }
    fee = 'refused';
    if (page.live) await again();
  };
  /** How much it is stands in the head. This is who sees it, and what it costs and how long it takes. */
  const lastWord = (sum: string, byBot: boolean, byOwn: boolean): string => {
    const p = t().paper;
    const rows: Array<[string, string]> = [[p.from, open(shortAddress(address))], [p.to, 'AnomaPay'], [p.amount, sum], ...(byBot ? [[w.gasBy, open('AnomaEASY')] as [string, string]] : [])];
    return `<h2 class="part">${p.seen}</h2>${paperToBe(rows)}<p class="said below">${w.moveNote}</p>${byBot ? `<p class="said below">${w.gasNote}</p>` : ''}<div class="after">${smallPrint({ fee: 0, given: 0, symbol: CASH_SYMBOL, network: byBot ? w.botPays : byOwn ? w.aCent : '' })}</div>`;
  };

  /** What the last look that got through has shown: how much is there, and what was said about it. */
  let seen = { arrived: found?.arrived ?? '', html: '' };
  const draw = ({ arrived, html }: typeof seen, trouble = '') => {
    if (arrived && arrived !== seen.arrived) buzz('success');
    seen = { arrived, html };
    const of = tailOf(wallet.payAddress);
    const first = !(given ?? wallet.allowed(at) ?? movedIn(of, address));
    // As long as nothing has come in, there is nothing that a new address would keep apart.
    const used = wallet.depositAddresses.length > 1 || (wallet.extent?.made ?? 0) > 0 || !!given || movedIn(of);
    // While AnomaPay does not work nothing can be moved in from here. Better to hear that before sending, and nothing else asks for money then.
    const mute = !arrived && wallet.settings.mute;
    // In this order they are read out, too.
    page.fill('head', arrived ? w.arrived(arrived) : w.head);
    // As long as the BNB is missing it cannot be moved, and the note below says what to do instead.
    page.fill('sub', mute ? '' : sentences(arrived ? (found ? w.stillOld(shortAddress(address)) : needed ? w.stillThere : w.still) : w.how));
    page.fill('state', (mute ? note('alert', w.blocked, { sub: w.downSub, kind: 'warn' }) : trouble) + html);
    page.hide('which', !!arrived);
    page.fill('what', group([kv(w.coin, CASH_SYMBOL), kv(w.network, 'BNB Chain (BEP20)'), ...(first && !botPays() ? [kv(w.forFee, w.someOnce)] : [])]));
    page.fill('first', first ? firstTime(used) : '');
    page.fill('ways', group([line('second', w.second), used ? line('address', w.other) : '']));
    page.hide('where', !needed);
    page.hide('then', !!arrived);
    page.el('foot').classList.toggle('stick', !!move);
    page.fill('foot', move ? `${pill('move', w.approve, 'go')}${move === onBot ? pill('own', w.gasOwn, 'bare') : ''}` : contracts ? pill('later', t().review.stop.add) + pill('agree', t().review.sure, 'bare') : '');
  };
  let onBot: typeof move;
  // With all of them in one question a public node learns that they belong together. Where the bot can tell, that is put off.
  let lookedElsewhere = botWatches() ? now() : -Infinity;
  const look = async (): Promise<number> => {
    if (paying) return 1000;
    try {
      const chain = await wallet.chain();
      // It may have stopped since this screen was opened.
      if (!chain.enabled && !anyway && !seen.arrived && page.live) return turnInto(blocked(w.pausedSub)), 1000;
      const token = cashToken(chain);
      const sumOf = (units: bigint) => fromUnits(units, token.decimals, 2);
      if (!found && !wallet.knowsAddresses && (await wallet.findAddresses(token, await knownToBot(wallet))) && page.live) {
        if (botWatches()) void linkQuietly();
        return turnInto(where(undefined, anyway)), 1000;
      }
      // The bot looks at these addresses together with everybody's. As long as nothing lies there, no public node has to hear of them from this phone. But the bot
      // does not know whether this one was ever used. Where the phone cannot know it either, after the account was restored, a node is asked that once.
      const forgotten = (given ?? wallet.allowed(at)) === undefined && !movedIn(tailOf(wallet.payAddress), address) && (wallet.extent?.made ?? 0) > 0;
      const bot = found || seen.arrived || contracts || forgotten ? undefined : await botSays(wallet);
      if (bot && bot.says !== 'look') {
        // Whether something has come nobody knows yet, so what stands there stays.
        if (!page.live || bot.says === 'slow') return 1000;
        page.fill('looking', `<i></i>${w.nothing}`);
        draw(seen);
        return 5000;
      }
      // The bot says at which of them it lies. If that is one from before, it is looked at, and no other.
      if (bot?.no !== undefined && bot.no !== at) {
        const lies = await wallet.moneyAt(token, (units) => isDust(units, token), bot.no);
        hasLooked();
        if (!page.live) return 1000;
        if (lies) return turnInto(where({ no: lies.no, arrived: sumOf(lies.units) }, anyway), 'none'), 1000;
        // It was moved in a moment ago, and the bot has not looked again since.
        page.fill('looking', `<i></i>${w.nothing}`);
        draw(seen);
        return 5000;
      }
      const s = await wallet.waiting(token, at);
      if (bot) hasLooked();
      const there = !isDust(s.tokenBalance, token);
      // All that lay at an older one is moved in. If there is more at another, the bot says so.
      if (!there && found && botWatches() && page.live) return turnInto(where(undefined, anyway), 'none'), 1000;
      if (!there && bot?.no === undefined && wallet.depositAddresses.length > 1 && now() - lookedElsewhere > OTHERS_MS) {
        lookedElsewhere = now();
        const other = await wallet.moneyAt(token, (units) => isDust(units, token));
        // An exchange may still have an address from before. And once all of that is moved in, this is again about the one in use.
        if (page.live && (other || found)) return turnInto(where(other && other.no !== wallet.depositNo ? { no: other.no, arrived: sumOf(other.units) } : undefined, anyway), 'none'), 1000;
      }
      const arrived = there ? sumOf(s.tokenBalance) : '';
      const permission = s.allowance < s.tokenBalance;
      const short = there && permission && s.gasBalance < s.approvalCost;
      const no = there ? wallet.settings.objection(chain) : undefined;
      if (!page.live || paying) return 1000;
      const byBot = short && fee === 'bot';
      const html = !there ? '' : no ? failure(no) : short && !byBot
        ? note('wait', fee === 'refused' ? w.gasNot : w.gasHead, { sub: w.gas(atLeast(s.approvalCost * 2n, 18, 6)), kind: 'warn' })
        : lastWord(`${arrived} ${CASH_SYMBOL}`, byBot, permission && !byBot);
      contracts = contractsIn(no);
      given = s.allowance > 0n;
      wallet.noteAllowed(at, given);
      needed = !there || (short && !byBot && !no);
      page.fill('looking', needed ? `<i></i>${there ? w.awaited : w.nothing}` : '');
      onBot = byBot ? () => moveOnBot(token, s.tokenBalance) : undefined;
      move = !there || no ? undefined : byBot ? onBot : short ? undefined : () => moveIn(token, s.tokenBalance, permission, at);
      draw({ arrived, html });
    } catch (e) {
      log(`failed: ${raw(e)}`);
      // It may have taken its time to say so.
      if (!anyway && page.live && e instanceof ApiError && e.regionBlocked) return turnInto(blocked(w.blockedSub)), 1000;
      // What was there a moment ago is still there: only the look at it failed. But whether nothing
      // has arrived is not known then, and it is what somebody reads who has just sent money.
      if (page.live && !move) {
        page.fill('looking', '');
        draw(seen, note('alert', w.unseen, { sub: w.unseenSub, kind: 'bad' }));
      }
    }
    return 7000;
  };
  draw(seen);
  const again = repeat(page, look);
};

/** `no`: from which of the deposit addresses. */
function moveIn(token: TokenInfo, units: bigint, permission: boolean, no: number): void {
  const wallet = state.wallet!;
  const what = { kind: 'add', amount: { symbol: token.symbol, amount: numberOf(units, token) }, permission, from: wallet.depositAddresses[no] } as const;
  start({ what, practice: false, account: wallet.payAddress, again: deposit }, (step, options) => wallet.deposit(token, units, step, options, no));
  goHome(outcome, 'forward');
}
