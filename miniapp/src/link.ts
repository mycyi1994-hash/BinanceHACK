// The app and the bot behind it: what the bot says about the person, what it is told, and which account
// it may watch. The account works without the bot, so nothing here is waited for longer than it has to be.
import { tailOf } from '../../src/core/format';
import type { Rules } from '../../src/core/rules';
import { type No, api, ask, askMe, problemOf } from './bot';
import { log } from './log';
import { memory } from './memory';
import { forgetful } from './opened';
import { type Me, inBrowser, state } from './state';
import { inTelegram, telegramUser, withBot } from './telegram';
import { Trouble, raw } from './trouble';
import type { Wallet } from './wallet';

const CHECKED_KEY = 'words-checked-v1';
const LINKED_KEY = 'linked-v2';

/** Enough to tell this phone's accounts apart, and no address. */
export const tail = (w: Wallet): string => tailOf(w.payAddress);

// ---------- what the bot says, and what it is told ----------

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
/** Asks the bot for something, and takes over what it says about the person then. */
export async function learn(path: string, body?: unknown): Promise<void> {
  const take = inOrder();
  take(await askMe(path, body));
}

/** Asks the bot who this is. Without an answer everything stays as it was. */
export async function askBot(): Promise<void> {
  if (withBot) await learn('/api/me');
}

export const setRule = (rule: keyof Rules, value: number | null): Promise<void> => learn('/api/settings', { rules: { [rule]: value } });
export const setCovered = (covered: boolean): Promise<void> => learn('/api/settings', { covered });
/** To hear in the chat of a coin once AnomaPay trades it. `word`: its name or its contract. */
export const wantCoin = (word: string): Promise<void> => learn('/api/want', { word });
export const tellsOfCoins = (): boolean => withBot && state.me?.hearsOfCoins === true;
/** Whether the list of coins is the one of now. In practice only the bot can have read it, and a phone that AnomaPay does not answer goes by an older one. */
export const isListNew = (): boolean => (state.practice ? tellsOfCoins() : state.wallet?.settings.mute === false);
export const isWanted = (word: string): boolean => !!state.me?.wanted?.some((x) => x.word.toLowerCase() === word.toLowerCase());
/** A scheduled buy, a price alert or the wait for a coin is over. */
export const dropPlanned = (id: string): Promise<void> => learn('/api/planned', { drop: id });

/** "Tell me when it is a better moment": the bot counts and says so in the chat. `order`: the one from the chat that is dropped for it. `sum`: what the trade is worth that is held back. */
export const askToBeTold = (o: { order?: string; sum?: number } = {}): Promise<void> => learn('/api/wait', o);
export const stopWaiting = (): Promise<void> => learn('/api/wait', { stop: true });

// ---------- the 24 words ----------

/** The accounts whose 24 words were checked. Says nothing about the words. */
const checked = () => (memory.get(CHECKED_KEY) ?? '').split(',').filter(Boolean);
export const wordsChecked = () => !!state.wallet && checked().includes(tail(state.wallet));
export const setWordsChecked = () => state.wallet && memory.set(CHECKED_KEY, [...new Set([tail(state.wallet), ...checked()])].join(','));

// ---------- what the bot may watch ----------

/** For each account of this phone the person whose bot was given the view-only keys. `off`: they do not want it to watch. `told`: what of this the bot has heard. */
type Links = Record<string, { user: string; off: boolean; told?: string }>;
const links = () => (memory.read(LINKED_KEY) ?? {}) as Links;
const linkOf = (wallet: Wallet) => links()[tail(wallet)];
/** What the bot has to hear: to keep away, or at which addresses money comes in. */
const news = (wallet: Wallet, off: boolean): string => (off ? 'off' : [wallet.depositAddresses.length, wallet.depositNo].join());
const noteLink = (wallet: Wallet, off = false, told = news(wallet, off)) => memory.write(LINKED_KEY, { ...links(), [tail(wallet)]: { user: telegramUser()?.id ?? '', off, told } } satisfies Links);

/**
 * Whether the bot watches this very account for this very person. Where Telegram does not keep the
 * key, this page may have been opened by somebody else's link. So the bot's word is not enough
 * there: this phone must have given the keys to that person itself.
 */
export function botWatches(): boolean {
  const { me, wallet } = state;
  if (!withBot || !wallet || me?.payAddress !== wallet.payAddress) return false;
  const link = linkOf(wallet);
  return link ? link.user === telegramUser()?.id : !inBrowser();
}

/** The account the bot watches, if it is another one than the one on this phone. */
export function otherWatched(): string | undefined {
  const { me, wallet } = state;
  return me?.hasAccount && me.payAddress && wallet && me.payAddress !== wallet.payAddress ? me.payAddress : undefined;
}

/** `none`: there is no bot to tell. `other`: it watches another account already, see `otherWatched`. */
type Link = 'none' | 'linked' | 'other';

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
/**
 * The bot is to keep away from this account. If it has its keys, it takes them out. If not, it learns that there is an account
 * which it is not to look into, and nothing else about it: then its buttons open the wallet at the right place. False when it
 * has not heard so now. Then it is told at the next opening.
 */
export async function leaveUnlinked(): Promise<boolean> {
  const { wallet } = state;
  if (!wallet) return true;
  noteLink(wallet, true, '');
  await tellAgain();
  return linkOf(wallet)?.told !== '';
}
/** The bot hears no more than once an hour that somebody uses the app, and about which account. */
const HERE_MS = 3600_000;
let here = { of: '', at: 0 };
function tellOfUse(): void {
  const { wallet } = state;
  const link = wallet && linkOf(wallet);
  if (!link || link.user !== telegramUser()?.id || !inBrowser()) return;
  const of = `${tail(wallet)} ${link.off}`;
  if (here.of === of && Date.now() - here.at < HERE_MS) return;
  here = { of, at: Date.now() };
  ask('/api/here', {}).catch((e) => {
    log(`bot not told of a tap: ${raw(e)}`);
    here.at = 0;
  });
}
/** Where a browser may delete the key of whoever taps nothing for a week, the bot reminds its person in time. So it has to hear of a tap, and not of a look. */
export function tellOfTaps(): void {
  if (withBot && forgetful()) for (const kind of ['click', 'keydown']) addEventListener(kind, tellOfUse, { capture: true });
}

/** Whether the bot looks into this very account, whoever may have told it to. */
export const isLookedInto = (): boolean => !!state.wallet && state.me?.payAddress === state.wallet.payAddress;

/** Says to the bot what it has not heard yet, because it gave no answer then. At each opening. */
export async function tellAgain(): Promise<void> {
  const { me, wallet } = state;
  const link = wallet && linkOf(wallet);
  if (!withBot || !me || me.mode === 'practice' || !link || link.user !== telegramUser()?.id || link.told === news(wallet, link.off)) return;
  if (!link.off) return void (isLookedInto() && (await linkQuietly()));
  // Where it looks after another account, it knows nothing of this one, and need not.
  const word = isLookedInto() ? '/api/unwatch' : me.hasAccount ? undefined : '/api/apart';
  try {
    if (word) await learn(word, {});
    noteLink(wallet, true);
  } catch (e) {
    log(`bot not told to keep away: ${raw(e)}`);
  }
}

/** The bot could watch this account and does not: worth a word, unless the person wants it so. Nothing is given to it without them. */
export function notWatched(): boolean {
  const { me, wallet } = state;
  if (!withBot || !wallet || !me || me.mode === 'practice' || botWatches()) return false;
  const link = linkOf(wallet);
  return !(link?.off && link.user === telegramUser()?.id);
}

/** The account is taken off this phone, and with it what was noted here about its words and its bot. */
export function dropLink(wallet: Wallet): void {
  memory.set(CHECKED_KEY, checked().filter((x) => x !== tail(wallet)).join(','));
  const { [tail(wallet)]: _, ...rest } = links();
  memory.write(LINKED_KEY, rest);
}
