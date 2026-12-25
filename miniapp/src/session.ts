// The app's dealings with the account behind it: which key lies on this phone, the balance and
// its prices, practice on and off, and what the bot knows of all this. The account works without
// the bot, so nothing here waits for the bot longer than it has to.
import { initSdk } from '@anomaorg/anoma-app-sdk';
import { type Hex, bytesToHex, hexToBytes } from 'viem';
import { newSeed } from '../../src/core/account';
import { AnomaPayBackend, ApiError } from '../../src/core/anomapay';
import { type ChainSettings, type TokenInfo, CASH_SYMBOL, cashToken, isNameless, toUnits } from '../../src/core/config';
import { CrowdReader, type Mark } from '../../src/core/crowd';
import { tailOf } from '../../src/core/format';
import { type Lang, langOf } from '../../src/core/lang';
import { type Market, DexScreenerPrices } from '../../src/core/market';
import { inTime, pause } from '../../src/core/patience';
import type { Rules } from '../../src/core/rules';
import { type No, api, ask, askMe, askSoon, problemOf } from './bot';
import { ago, now } from './clock';
import { type Picture, pictureOf } from './holdings';
import { letGo, resume, underWay } from './job';
import { forget, keep, others, recall, wake, wakeOthers } from './keys';
import { log, loggedFetch } from './log';
import { LANG_KEY, SEED_KEY, memory } from './memory';
import { dropNotes } from './notes';
import { BrowserBooks, PracticeWallet, ServerBooks } from './practice';
import type { Balances, Purse } from './purse';
import { type Me, purse, state } from './state';
import { inTelegram, languageTag, telegramUser, withBot } from './telegram';
import { Trouble, raw } from './trouble';
import { Wallet } from './wallet';

/** The language was changed while the bot did not answer: it is told the next time. */
const LANG_LEFT_KEY = 'lang-untold-v1';
const PRACTISING_KEY = 'practising-v1';
/** Practice was left while the bot did not answer: it is told the next time. */
const LEFT_KEY = 'left-practice-v1';
const CHECKED_KEY = 'words-checked-v1';
const LINKED_KEY = 'linked-v2';
const ASIDE_KEY = 'put-aside-v1';

type Seed = Uint8Array<ArrayBuffer>;
const isSeed = (text: string) => /^0x[0-9a-f]{64}$/.test(text);
const seedOf = (text: string) => hexToBytes(text as Hex) as Seed;
/** Enough to tell this phone's accounts apart, and no address. */
const tail = (w: Wallet) => tailOf(w.payAddress);

// ---------- the person ----------

function speak(lang: Lang): void {
  state.lang = lang;
  document.documentElement.lang = lang;
}

/** The language chosen here before, or the one this device is set to. */
export const ownLang = () => speak(langOf(memory.get(LANG_KEY) ?? languageTag()));

const practising = () => new PracticeWallet(withBot ? new ServerBooks() : new BrowserBooks(), (chain) => sourcesOf(chain).prices);

let asked = 0;
let heard = 0;
/**
 * Takes over what the bot says about the person. To be called before the question: an answer that
 * comes after one to a newer question changes nothing any more.
 */
function inOrder(): (me: Me) => void {
  const no = ++asked;
  return (me) => {
    if (no < heard) return;
    heard = no;
    state.me = me;
  };
}
async function learn(path: string, body?: unknown): Promise<void> {
  const take = inOrder();
  take(await askMe(path, body));
}

/** Asks the bot who this is. Without an answer everything stays as it was. */
export async function askBot(): Promise<void> {
  if (withBot) await learn('/api/me');
}

/** At the opening: what this phone remembers, and what the bot says, if there is one and it answers soon. */
export async function meet(): Promise<void> {
  await Promise.race([askBot().catch((e) => log(`bot: ${raw(e)}`)), pause(withBot ? 4_000 : 0)]);
  const { me } = state;
  if (memory.get(LANG_LEFT_KEY) !== null) tellLang();
  else if (me?.lang) speak(me.lang);
  const left = memory.get(LEFT_KEY) !== null;
  if (left && me?.practising) tellLeft();
  if (!left && (me ? me.practising : memory.get(PRACTISING_KEY) !== null)) state.practice = practising();
}

/** The money that a deal is made with. The deal itself says which; it may not be the one on the screen now. */
export const purseFor = (practice: boolean): Purse | null => (practice ? (state.practice ?? practising()) : state.wallet);

export function setLang(lang: Lang): void {
  speak(lang);
  memory.set(LANG_KEY, lang);
  tellLang();
}

/** The chat follows. The screen does not wait for it, and if the bot does not hear it now, it is told the next time. */
function tellLang(): void {
  if (!withBot) return;
  const { lang } = state;
  memory.set(LANG_LEFT_KEY, '1');
  ask('/api/settings', { lang }).then(
    () => state.lang === lang && memory.drop(LANG_LEFT_KEY),
    (e) => log(`bot: ${raw(e)}`),
  );
}

export const setRule = (rule: keyof Rules, value: number | null): Promise<void> => learn('/api/settings', { rules: { [rule]: value } });
export const setCovered = (covered: boolean): Promise<void> => learn('/api/settings', { covered });
/** A scheduled buy or a price alert is no longer wanted. */
export const dropPlanned = (id: string): Promise<void> => learn('/api/planned', { drop: id });

let wishes = 0;
/**
 * Changes over to pretend money, once the bot does so too. `still`: whether the person is still
 * where they asked for it. If not, pretend money would turn up on a screen for real money, so
 * nothing changes here and the bot is told to change back. False then.
 */
export async function startPractising(still = () => true): Promise<boolean> {
  const wish = ++wishes;
  if (withBot) await learn('/api/practice', { do: 'on' });
  if (!still()) {
    // Unless they have asked for it again somewhere else by now.
    if (withBot && wish === wishes) tellLeft();
    return false;
  }
  memory.set(PRACTISING_KEY, '1');
  memory.drop(LEFT_KEY);
  state.practice = practising();
  return true;
}

/** If the bot does not hear it now, it is told the next time. */
function tellLeft(): void {
  memory.set(LEFT_KEY, '1');
  learn('/api/practice', { do: 'off' }).then(
    () => memory.drop(LEFT_KEY),
    (e) => log(`bot: ${raw(e)}`),
  );
}

/** Real money must be in reach also while the bot is not, so this happens at once. */
export function stopPractising(): void {
  if (!state.practice) return;
  state.practice = null;
  memory.drop(PRACTISING_KEY);
  if (withBot) tellLeft();
}

// ---------- the account on this phone ----------

let toolkit: Promise<unknown> | undefined;
/** Loads the calculating part of AnomaPay's toolkit. Without it there are no keys and no accounts, only practice. */
function loadToolkit(): Promise<unknown> {
  toolkit ??= inTime(30_000, () => Promise.resolve(initSdk())).catch((e) => {
    toolkit = undefined;
    log(`toolkit: ${raw(e)}`);
    throw new Trouble({ code: 'notLoaded' });
  });
  return toolkit;
}

/** Looks for this phone's key and opens its account. When it does not find one, `state.missing` says why. */
export async function findAccount(): Promise<void> {
  // Practice works without it, so a failure only matters if there is an account at all.
  const loaded = loadToolkit().then(() => true, () => false);
  const found = await recall(SEED_KEY, isSeed);
  state.missing = found.value ? undefined : found.asleep ? 'asleep' : found.silent.length ? 'silent' : undefined;
  if (!found.value) return;
  if (!(await loaded)) {
    state.missing = 'notLoaded';
    return;
  }
  state.kept = found.kept!;
  state.wallet = new Wallet(seedOf(found.value));
}

/** A step on its way belongs to the account it was made with, so until it has ended there is no changing over. */
function settled(): void {
  if (state.wallet && underWay()) throw new Trouble({ code: 'busy' });
}

/**
 * Keeps a key on this phone and opens its account. Another key that lies there is put aside, not
 * overwritten. Telegram has a drawer of its own for each bot, and this page may have been opened by
 * another one. So nothing is laid into it before our own server has known the sign-in for its own.
 */
export async function openWallet(seed: Seed): Promise<Wallet> {
  settled();
  if (!state.me) await askBot();
  await loadToolkit();
  const wallet = new Wallet(seed);
  const kept = await keep(SEED_KEY, bytesToHex(seed)).catch(async (e) => {
    log(`key not kept: ${raw(e)}`);
    // Only where a storage of Telegram's gives no answer may there be a key that cannot be read right now.
    const { asleep, silent } = await recall(SEED_KEY, isSeed);
    throw new Trouble({ code: !inTelegram ? 'noStorage' : asleep || silent.some((x) => x !== 'browser') ? 'keySilent' : 'noStorageHere' });
  });
  if (state.wallet) memory.write(ASIDE_KEY, { ...putAside(), [tail(state.wallet)]: now() });
  state.kept = kept;
  state.missing = undefined;
  state.wallet = wallet;
  letGo();
  resume();
  return wallet;
}

/**
 * Opens a new account, or the one that turns out to lie here already: a second press or another
 * window may have been faster, and its key must not make way for a fresh one.
 */
export async function newAccount(): Promise<Wallet> {
  const { value } = await recall(SEED_KEY, isSeed);
  return value ? openWallet(seedOf(value)) : secondAccount();
}

/** A fresh account next to the present one, whose key is put aside (see otherAccounts). */
export const secondAccount = async (): Promise<Wallet> => (await openWallet(newSeed())).isNew();

/** Lets Telegram bring back the key of an earlier installation. False when it does not. */
export async function wakeAccount(): Promise<boolean> {
  const found = await wake(SEED_KEY, isSeed);
  if (found) await openWallet(seedOf(found.value));
  return Boolean(found);
}

/** The accounts whose keys were put aside on this phone. `asleep`: Telegram holds more of an earlier installation. */
export async function otherAccounts(): Promise<{ wallets: Wallet[]; asleep: boolean; silent: boolean }> {
  await loadToolkit();
  const { keys, ...more } = await others(SEED_KEY, state.wallet ? bytesToHex(state.wallet.seed) : '', isSeed);
  return { wallets: keys.map((x) => new Wallet(seedOf(x))), ...more };
}

/** When each of them was open last, by this phone's clock: it tells them apart. */
const putAside = () => (memory.read(ASIDE_KEY) ?? {}) as Record<string, unknown>;
export function lastOpen(wallet: Wallet): number | undefined {
  const at = putAside()[tail(wallet)];
  return typeof at === 'number' ? at : undefined;
}

/** Lets Telegram bring back those too. False when it does not. */
export async function wakeOtherAccounts(): Promise<boolean> {
  await wakeOthers(SEED_KEY);
  return !(await otherAccounts()).asleep;
}

/** Takes the account's key off this phone, and everything that was noted about it here. Other accounts stay. */
export async function removeAccount(wallet: Wallet): Promise<void> {
  settled();
  await forget(SEED_KEY, bytesToHex(wallet.seed)).catch((e) => {
    log(`key not removed: ${raw(e)}`);
    throw new Trouble({ code: 'keySilent' });
  });
  memory.set(CHECKED_KEY, checked().filter((x) => x !== tail(wallet)).join(','));
  dropNotes(tail(wallet));
  const { [tail(wallet)]: _, ...rest } = links();
  memory.write(LINKED_KEY, rest);
  const { [tail(wallet)]: __, ...others } = putAside();
  memory.write(ASIDE_KEY, others);
  memory.dropAll(`-${tail(wallet)}`);
  state.wallet = null;
  letGo();
}

/** The accounts whose 24 words were checked. Says nothing about the words. */
const checked = () => (memory.get(CHECKED_KEY) ?? '').split(',').filter(Boolean);
export const wordsChecked = () => !!state.wallet && checked().includes(tail(state.wallet));
export const setWordsChecked = () => state.wallet && memory.set(CHECKED_KEY, [...new Set([tail(state.wallet), ...checked()])].join(','));

// ---------- what the bot may watch ----------

/** For each account of this phone the person whose bot was given the view-only keys. `off`: they do not want it to watch. */
type Links = Record<string, { user: string; off: boolean }>;
const links = () => (memory.read(LINKED_KEY) ?? {}) as Links;
const linkOf = (wallet: Wallet) => links()[tail(wallet)];
const noteLink = (wallet: Wallet, off = false) => memory.write(LINKED_KEY, { ...links(), [tail(wallet)]: { user: telegramUser()?.id ?? '', off } } satisfies Links);

/**
 * Whether the bot watches this very account for this very person. Where Telegram does not keep the
 * key, this page may have been opened by somebody else's link. So the bot's word is not enough
 * there: this phone must have given the keys to that person itself.
 */
export function botWatches(): boolean {
  const { me, wallet } = state;
  if (!withBot || !wallet || me?.payAddress !== wallet.payAddress) return false;
  const link = linkOf(wallet);
  return link ? link.user === telegramUser()?.id : state.kept !== 'browser';
}

/** The account the bot watches, if it is another one than the one on this phone. */
export function otherWatched(): string | undefined {
  const { me, wallet } = state;
  return me?.hasAccount && me.payAddress && wallet && me.payAddress !== wallet.payAddress ? me.payAddress : undefined;
}

/** `none`: there is no bot to tell. `other`: it watches another account already, see `otherWatched`. */
export type Link = 'none' | 'linked' | 'other';

/**
 * In the phone's browser this page may have been opened by somebody else's link, and it would show the account to that
 * person. So the bot writes four digits into the chat of whoever Telegram has named, and wants to hear them from here.
 */
export const needsDigits = withBot && !inTelegram;
export const askForDigits = (): Promise<unknown> => ask('/api/code', {});

/**
 * Gives the bot what it needs to watch this account: its two addresses and the view-only keys.
 * Whoever this Telegram belongs to sees everything that happens in it from then on, so it is only
 * called where the person was told that before, or has said yes to it. When the bot already watches
 * another account, nothing is replaced unless `replace` says so. `code`: the digits, see `needsDigits`. Throws when the
 * bot did not take it.
 */
export async function linkBot(replace = false, code?: string): Promise<Link> {
  const { wallet } = state;
  if (!withBot || !wallet || state.me?.mode === 'practice') return 'none';
  // Known already: then this account's keys need not leave the phone just to be refused.
  if (!replace && otherWatched()) return 'other';
  const take = inOrder();
  const { status, data } = await api<No & { payAddress?: string }>('/api/account', { ...wallet.forServer(), replace, code, backedUp: wordsChecked() });
  const watched = status === 200 ? wallet.payAddress : status === 409 ? data.payAddress : undefined;
  if (!watched) throw new Trouble(problemOf(status, data));
  noteLink(wallet);
  if (state.me) take({ ...state.me, hasAccount: true, payAddress: watched });
  return status === 200 ? 'linked' : 'other';
}

/** The same on the side, where nobody waits for it. Whether it worked shows in `botWatches`. */
export const linkQuietly = (replace = false): Promise<unknown> => linkBot(replace).catch((e) => log(`bot did not take the account: ${raw(e)}`));

export async function unlinkBot(): Promise<void> {
  const { wallet } = state;
  await learn('/api/unwatch', {});
  if (wallet) noteLink(wallet, true);
}
export const leaveUnlinked = () => state.wallet && noteLink(state.wallet, true);

/** The bot could watch this account and does not: worth a word, unless the person wants it so. Nothing is given to it without them. */
export function notWatched(): boolean {
  const { me, wallet } = state;
  if (!withBot || !wallet || !me || me.mode === 'practice' || botWatches()) return false;
  const link = linkOf(wallet);
  return !(link?.off && link.user === telegramUser()?.id);
}

// ---------- where AnomaPay opens ----------

/**
 * Whether AnomaPay turns this place away. Better to hear that before sending money than after.
 * No answer within four seconds counts as no.
 */
export const turnedAway = (): Promise<boolean> =>
  Promise.race([new AnomaPayBackend(undefined, loggedFetch).settings().then(() => false, (e: unknown) => e instanceof ApiError && e.regionBlocked), pause(4_000).then(() => false)]);

// ---------- balance and prices ----------

/** The bot has counted the hidden records already and hands everybody the same list. So this phone need not ask a public node. */
const countedByBot = async (): Promise<Mark[] | undefined> => (await askSoon<{ marks?: Mark[] }>('/api/crowd'))?.data.marks;

const sources = new WeakMap<ChainSettings, { prices: DexScreenerPrices; crowd: CrowdReader }>();
export function sourcesOf(chain: ChainSettings) {
  let found = sources.get(chain);
  if (!found) sources.set(chain, (found = { prices: new DexScreenerPrices(chain), crowd: new CrowdReader(chain, { first: withBot ? countedByBot : undefined }) }));
  return found;
}

/**
 * The count for a last look before a step. With real money no public node is asked here: it would
 * learn that somebody at this internet address is about to do something, and a minute later the
 * step stands on the chain. So it is the bot's count, or what this phone has counted before.
 */
export const countedFor = (chain: ChainSettings, practice: boolean): Promise<Mark[] | undefined> => {
  const { crowd } = sourcesOf(chain);
  return practice ? crowd.read().catch(() => undefined) : crowd.quietly();
};

/** The same for a step that is about to be made with this money. */
export const countFor = (money: Purse): Promise<Mark[] | undefined> => money.chain().then((chain) => countedFor(chain, money.practice)).catch(() => undefined);

/** "Tell me when it is a better moment": the bot counts and says so in the chat. `order`: the one from the chat that is dropped for it. */
export const askToBeTold = (order?: string): Promise<void> => learn('/api/wait', { order });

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

// ---------- money at the ordinary deposit address ----------

/**
 * Set while somebody was shown the deposit address of an account and no money was moved in yet.
 * Only then, or when the account is empty, does the home screen ask a public node about that
 * address: whoever answers learns that this phone cares about it, so it is not asked for nothing,
 * and never about one account because of another.
 */
const expectingName = (account: string) => `expecting-v1-${tailOf(account)}`;
export const expectMoney = (account: string): void => void memory.set(expectingName(account), String(now()));
const expecting = (account: string) => ago(Number(memory.get(expectingName(account)) ?? 0)) < 3 * 86_400_000;

/** Less than a cent is not worth a word: moving it would cost more. */
export const isDust = (units: bigint, cash: TokenInfo): boolean => units < toUnits('0.01', cash.decimals);

/** What was last seen there, for each account by itself. */
const arrivals = new Map<string, { asked: number; units: bigint }>();
export const arrived = (): bigint => (state.wallet && arrivals.get(state.wallet.payAddress)?.units) ?? 0n;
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
  const question = { asked: now(), units: before?.units ?? 0n };
  arrivals.set(account, question);
  const token = cashToken(chain);
  const { tokenBalance } = await wallet.waiting(token);
  // It was moved in while the node was answering. What the node says is older.
  if (arrivals.get(account) === question) arrivals.set(account, { asked: now(), units: isDust(tokenBalance, token) ? 0n : tokenBalance });
}
