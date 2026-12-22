// The app's dealings with the account behind it: the bot's picture of the person, the balance,
// prices, practice on and off, and telling the bot what the phone did.
import { bytesToHex } from 'viem';
import { type ChainSettings, CASH_SYMBOL } from '../../src/core/config';
import { CrowdReader } from '../../src/core/crowd';
import { type Lang, langOf } from '../../src/core/lang';
import { type Market, DexScreenerPrices } from '../../src/core/market';
import type { Leg } from '../../src/core/outside';
import type { Rules } from '../../src/core/rules';
import { type Picture, pictureOf } from './holdings';
import { BrowserBooks, PracticeWallet, ServerBooks } from './practice';
import type { Balances, Purse } from './purse';
import { type Me, purse, state } from './state';
import { api, inTelegram, keep, languageTag } from './telegram';
import { Wallet, log } from './wallet';

export const SEED_KEY = 'seed-v1';
const LANG_KEY = 'lang-v1';
const PRACTISING_KEY = 'practising-v1';
const CHECKED_KEY = 'words-checked-v1';

// ---------- the person ----------

function takeMe(me: Me): void {
  state.me = me;
  state.lang = me.lang;
  document.documentElement.lang = me.lang;
}

/** Inside Telegram: asks the bot who this is. In a browser: what this browser remembers. */
export async function meet(): Promise<void> {
  state.lang = langOf(localStorage.getItem(LANG_KEY) ?? languageTag());
  document.documentElement.lang = state.lang;
  if (inTelegram) {
    const { status, data } = await api<Me>('/api/me').catch(() => ({ status: 0, data: {} as Me }));
    if (status === 200) takeMe(data);
    if (state.me?.practising) state.practice = new PracticeWallet(new ServerBooks());
  } else if (localStorage.getItem(PRACTISING_KEY)) state.practice = new PracticeWallet(new BrowserBooks());
}

export async function setLang(lang: Lang): Promise<void> {
  state.lang = lang;
  document.documentElement.lang = lang;
  localStorage.setItem(LANG_KEY, lang);
  if (inTelegram) await api('/api/settings', { lang }).catch(() => undefined);
}

export async function setRule(rule: keyof Rules, value: number | null): Promise<void> {
  const { status, data } = await api<Me>('/api/settings', { rules: { [rule]: value } });
  if (status === 200) takeMe(data);
}

export async function setPractice(on: boolean): Promise<void> {
  if (inTelegram) {
    const { status, data } = await api<Me>('/api/practice', { do: on ? 'on' : 'off' });
    if (status !== 200) throw new Error(`HTTP ${status}`);
    takeMe(data);
    state.practice = on ? new PracticeWallet(new ServerBooks()) : null;
  } else {
    if (on) localStorage.setItem(PRACTISING_KEY, '1');
    else localStorage.removeItem(PRACTISING_KEY);
    state.practice = on ? new PracticeWallet(new BrowserBooks()) : null;
  }
}

// ---------- the account on this phone ----------

/** Keeps the key on this phone and opens the account it belongs to. */
export async function openWallet(seed: Uint8Array<ArrayBuffer>): Promise<Wallet> {
  const wallet = new Wallet(seed);
  state.kept = await keep(SEED_KEY, bytesToHex(seed));
  state.wallet = wallet;
  return wallet;
}

/**
 * Tells the bot which account this phone holds (its two addresses and see-only keys). When the bot
 * already watches another one, its address comes back and nothing is replaced: the person chooses.
 */
export async function linkBot(replace = false): Promise<string | undefined> {
  if (!inTelegram || !state.wallet || (!replace && state.me?.payAddress === state.wallet.payAddress)) return undefined;
  const { status, data } = await api<{ payAddress?: string }>('/api/account', { ...state.wallet.forServer(), replace }).catch(() => ({ status: 0, data: {} as { payAddress?: string } }));
  if (status === 409) return data.payAddress ?? '';
  if (status !== 200) log(`bot did not take the account: HTTP ${status}`);
  return undefined;
}

/**
 * Set while somebody was shown the deposit address and no money was moved in yet. Only then does
 * the home screen ask a public node about that address: whoever answers learns that this phone
 * cares about it, so it is not asked for nothing.
 */
const EXPECTING_KEY = 'expecting-v1';
export const expectMoney = (yes: boolean) => (yes ? localStorage.setItem(EXPECTING_KEY, String(Date.now())) : localStorage.removeItem(EXPECTING_KEY));
export const expectingMoney = () => Date.now() - Number(localStorage.getItem(EXPECTING_KEY) ?? 0) < 3 * 86_400_000;

/** Whether the 24 words of this very account were checked. Says nothing about the words. */
const mark = (w: Wallet) => w.payAddress.slice(-12);
export const wordsChecked = () => !!state.wallet && localStorage.getItem(CHECKED_KEY) === mark(state.wallet);
export const setWordsChecked = () => state.wallet && localStorage.setItem(CHECKED_KEY, mark(state.wallet));

// ---------- balance and prices ----------

const sources = new WeakMap<ChainSettings, { prices: DexScreenerPrices; crowd: CrowdReader }>();
export function sourcesOf(chain: ChainSettings) {
  let found = sources.get(chain);
  if (!found) sources.set(chain, (found = { prices: new DexScreenerPrices(chain), crowd: new CrowdReader(chain.protocolAdapterAddress) }));
  return found;
}
/** Prices are a help, not a condition: without them the screens show amounts only. */
export const marketOf = (chain: ChainSettings, symbols: string[]): Promise<Record<string, Market>> => sourcesOf(chain).prices.market(symbols).catch(() => ({}));

export interface Look {
  chain: ChainSettings;
  bal: Balances;
  picture: Picture;
}

let last: { purse: Purse; at: number; look: Promise<Look>; known?: Look } | undefined;

/** The balance with prices, read again when the last reading is older than `maxAge` milliseconds. */
export function look(maxAge = 0): Promise<Look> {
  const p = purse();
  if (last?.purse === p && Date.now() - last.at < maxAge) return last.look;
  const read = async (): Promise<Look> => {
    const chain = await p.chain();
    const bal = await p.balances();
    const market = await marketOf(chain, [...bal.bySymbol.keys()].filter((s) => s !== CASH_SYMBOL));
    return { chain, bal, picture: pictureOf(chain, bal, market) };
  };
  const entry: NonNullable<typeof last> = { purse: p, at: Date.now(), look: read(), known: last?.purse === p ? last.known : undefined };
  last = entry;
  entry.look.then((l) => (entry.known = l)).catch(() => (entry.at = 0));
  return entry.look;
}
/** Something was traded, sent or put in: the next look reads anew. */
export const balancesChanged = () => void (last && (last.at = 0));
/** The last balance that was read, to draw at once while a new one is on its way. */
export const lastLook = (): Look | undefined => (last?.purse === purse() ? last.known : undefined);

// ---------- telling the bot ----------

/**
 * The hidden balance changed, so the bot looks again. `moved`: money was traded or sent, not put
 * in. `trade` and `out`: what a stranger can find of it, for the stranger's view in the chat.
 */
export async function tellBot(did: { moved: boolean; trade?: { paid: Leg; got: Leg; hash?: string }; out?: Leg }): Promise<void> {
  if (inTelegram && !state.practice) await api('/api/sync', did).catch(() => undefined);
}
