// What a typed sentence asks for, part by part: which coin, how much of it, buy or sell, how often, at which price.
// A part that is missing or not plain is left open here, and the bot asks for it.
import type { Shelf } from './coins.js';
import { type TokenInfo, CASH_SYMBOL } from './config.js';
import { type Topic, isAsking } from './questions.js';
import type { Kind, Said } from './said.js';
import type { Part } from './sentence.js';
import type { Later, PlanTime } from './schedule.js';

/** What can be ordered in one sentence. */
export type Wish =
  /** `bare`: the amount had no unit, and may have been meant as a number of coins. */
  | { kind: 'buy'; token: TokenInfo; spend: string; bare?: true }
  | { kind: 'sell'; token: TokenInfo; fraction: number }
  | { kind: 'plan'; token: TokenInfo; spend: string; time: PlanTime };

/** A line for the price. Without `when`, the bot compares with the price now. */
export interface Line {
  token: TokenInfo;
  price?: number;
  pct?: number;
  when?: 'above' | 'below';
  /** `pct` counts from what somebody has paid for the coin, and not from its price now. */
  ofCost?: true;
  /** "Rises 10 dollars": `price` is a distance, unless it is about as large as the price itself. */
  move?: boolean;
  /** Words that were not understood. An alert costs nothing, so it is set all the same, and they are named. */
  odd?: string[];
}

/** An unfinished wish: the parts that were said. The bot asks for the next one. */
export interface Question {
  purpose: 'buy' | 'sell' | 'alert' | 'plan';
  token?: TokenInfo;
  spend?: string;
  fraction?: number;
  /** "10%" for an alert, without up or down. */
  pct?: number;
  /** "One share", "0.1 BNB": so many, which is no amount of USDT. */
  many?: number;
  /** "Sell 20 dollars of PEPE": what a sale is to bring. The bot sells shares of what there is. */
  worth?: number;
  bare?: true;
  time?: PlanTime;
  /** "Buy some stocks": which shelf of the list to show. */
  shelf?: Shelf;
}

export type Screen = 'balance' | 'eye' | 'deposit' | 'withdraw' | 'rules' | 'alerts' | 'plans' | 'tokens' | 'help' | 'questions' | 'menu' | 'practice' | 'leave' | 'language' | 'forget' | 'thanks' | 'yes' | 'no';
export type Reason = 'no-token' | 'no-amount' | 'not-tradable' | 'cash-token' | 'one-at-a-time' | 'one-step' | 'only-usdt' | 'time' | 'alone' | 'word' | 'address' | 'link' | 'unclear';

export type Intent =
  | Wish
  | ({ kind: 'pick' } & Question)
  | ({ kind: 'alert' } & Line)
  /** A trade once a price is reached. The bot asks for a yes to it then. `limit`: "at 800" and not "when it is at 800", so a better price will do as well. */
  | ({ kind: 'when'; limit?: true } & Later & Line)
  /** All but `odd` was understood. */
  | { kind: 'unsure'; guess: Wish; odd: string[] }
  | { kind: 'cancel'; token?: TokenInfo }
  /** To hear of a coin once AnomaPay trades it. No word: whichever comes next. */
  | { kind: 'want'; word?: string }
  | { kind: Screen }
  /** A question about the bot itself. */
  | { kind: 'about'; topic: Topic }
  /** A question about a coin that asks for more than the bot can know. */
  | { kind: 'coin'; token: TokenInfo }
  /** `contract`: the whole address of the coin that nobody knows here. `word` holds no more than its ends. */
  | { kind: 'unknown'; reason: Reason; word?: string; contract?: string };

/** Nobody means an amount as long as this, and a button could not carry it. */
const LONGEST = 16;
/** Nor a smaller share of a holding: a hundredth of a percent. */
export const LEAST_SHARE = 0.0001;

export const ask = (reason: Reason, word?: string): Intent => ({ kind: 'unknown', reason, ...(word && { word }) });

/** Which coin, or what to say when there is none that can be traded. The question before may have named it. */
function coinIn(s: Said, known?: TokenInfo): { token?: TokenInfo; no?: Intent } {
  const token = s.coins[0] ?? (s.odd.length ? undefined : known);
  // "How do I buy?" names none.
  const names = s.odd.filter((w) => !isAsking(w));
  // The longest unknown word is the likeliest name: "that shiny dogecoin".
  if (!token) return names.length ? { no: ask('no-token', names.reduce((a, b) => (b.length > a.length ? b : a))) } : s.has('swap') || !s.named.length ? {} : { no: ask('cash-token') };
  return token.swapProviders.length ? { token } : { no: ask('not-tradable', token.symbol) };
}

/** The one amount of money that was named. A number with a unit beats a bare one, but then something is left over. */
function amountIn(s: Said): { spend?: string; sure: boolean } {
  const [cash, numbers] = [s.values('cash'), s.values('number')];
  const [n = 0, more] = cash.length ? cash : numbers;
  // "Buy 0.5 BNB" may well mean half a BNB. As an answer to "How much?" 0.5 is money. "How much are 1000000 PEPE?" names coins.
  const isMoney = cash.length > 0 || (!s.worth && (n >= 1 || (s.asked && !s.trade)));
  const typed = s.every(cash.length ? 'cash' : 'number')[0]?.n ?? '';
  if (!n || more !== undefined || !isMoney || typed.length > LONGEST || s.negative || s.has('percent', 'part', 'all', 'except', 'count')) return { sure: false };
  return { spend: typed, sure: cash.length + numbers.length === 1 };
}

/** The share of a holding, from 0 to 1. The bot sells shares, so any other number is a question. */
function shareIn(s: Said): number | undefined {
  const answers = s.asked?.purpose === 'sell' && !s.trade && !s.coins.length;
  const shares = [...new Set([...s.values('percent').map((n) => n / 100), ...s.every('part').map((p) => p.n), ...(answers ? s.values('number').map((n) => n / 100) : [])])];
  if (s.negative || s.has('cash', 'count') || (s.has('number') && !answers)) return undefined;
  // "Half of half" is neither.
  if (s.every('percent').length + s.every('part').length > 1) return undefined;
  if (s.has('all') && !s.has('except')) return shares.every((n) => n === 1) ? 1 : undefined;
  const [named = 0, more] = shares;
  const share = s.has('except') && named > 0 ? 1 - named : named;
  return more === undefined && share >= LEAST_SHARE && share <= 1 ? share : undefined;
}

/** The one number of coins that was named. */
function manyIn(s: Said): number | undefined {
  const [n = 0, more] = [...s.every('count').map((c) => c.n ?? 0), ...s.values('number')];
  return !s.has('cash') && more === undefined && !s.negative && n > 0 && n < 1e15 ? n : undefined;
}

/** `sure`: nothing in the sentence is left over. Otherwise it is said back as a question. */
const wish = ({ odd }: Said, guess: Wish, sure: boolean): Intent => (odd.length || !sure ? { kind: 'unsure', guess, odd } : guess);

/** `known`: what was said before, as an answer to the bot's questions. */
export function buy(s: Said, known?: Question): Intent {
  const { spend = s.trade ? undefined : known?.spend, sure } = amountIn(s);
  const { token, no } = coinIn(s, known?.token);
  // "Buy 10 USDT": they have named the money, and what it is to buy can be asked.
  if (no && !(spend && no.kind === 'unknown' && no.reason === 'cash-token')) return no;
  if (!token) return { kind: 'pick', purpose: 'buy', ...(spend && { spend }), ...(s.has('memes') ? { shelf: 'meme' as const } : s.has('stocks') ? { shelf: 'stock' as const } : {}) };
  const many = spend ? undefined : manyIn(s);
  if (!spend) return { kind: 'pick', purpose: 'buy', token, ...(many && { many }) };
  const bare = s.trade && s.coins.length > 0 && !s.has('cash');
  // "What for 25?" "PEPE, half": what is left over was meant for something.
  return wish(s, { kind: 'buy', token, spend, ...(bare && { bare }) }, sure || (known?.spend === spend && !s.has('cash', 'number', 'percent', 'part', 'all', 'except', 'count')));
}

export function sell(s: Said, known?: Question): Intent {
  const fraction = shareIn(s) ?? (s.trade || s.has('cash', 'number', 'percent', 'part', 'count') ? undefined : known?.fraction);
  // "Everything except PEPE" is several orders.
  if (s.has('except') && !s.has('percent', 'part', 'cash', 'number', 'count')) return ask('one-at-a-time');
  const { token, no } = coinIn(s, known?.token);
  if (no) return no;
  const [worth = 0, more] = s.values('cash');
  const [many, brings] = fraction || !token || s.has('percent', 'part', 'all') ? [] : [manyIn(s), more === undefined && !s.has('number', 'count') && !s.negative && worth < 1e15 ? worth : undefined];
  if (!token || !fraction) return { kind: 'pick', purpose: 'sell', ...(token && { token }), ...(fraction && { fraction }), ...(many && { many }), ...(brings && { worth: brings }) };
  return wish(s, { kind: 'sell', token, fraction }, true);
}

/** "Swap 10 USDT to PEPE", "페페 전부 USDT로 바꿔줘": what stands last is what they want to have. */
export function sideOf(s: Said): 'buy' | 'sell' {
  if (!s.has('swap')) return s.has('sell') ? 'sell' : 'buy';
  // "페페로 10달러 바꿔줘": what they want to have is marked.
  const wanted = s.parts.find((p, i): p is Kind<'coin'> => p.is === 'coin' && s.parts[i + 1]?.is === 'to' && s.korean(i + 1));
  if (wanted) return wanted.token.symbol === CASH_SYMBOL ? 'sell' : 'buy';
  // "Swap back to USDT", "convert everything to cash": which coin is asked.
  if (s.named.length && !s.coins.length && s.parts.some((p, i) => p.is === 'coin' && s.parts[i - 1]?.is === 'to')) return 'sell';
  // A share is one of what somebody has: "swap half my PEPE" names only what they give.
  if (s.named.length === 1 && s.coins.length === 1 && !s.has('cash', 'number') && s.has('percent', 'part', 'all')) return 'sell';
  const last = s.parts.filter((p) => p.is === 'coin' || p.is === 'cash').at(-1);
  return last && s.named.length + s.every('cash').length > 1 && (last.is === 'cash' || (last.is === 'coin' && last.token.symbol === CASH_SYMBOL)) ? 'sell' : 'buy';
}

export function plan(s: Said, known?: Question): Intent {
  const [rhythms, days, dates, times] = [new Set(s.every('every').map((p) => p.every)), new Set(s.every('weekday').map((p) => p.n)), new Set(s.every('monthday').map((p) => p.n)), s.every('time')];
  const [rate] = rhythms;
  // The 29th, 30th and 31st do not come every month.
  const fits = rhythms.size <= 1 && days.size <= (rate === 'week' ? 1 : 0) && dates.size <= (rate === 'month' ? 1 : 0) && [...dates].every((n) => n >= 1 && n <= 28) && (rate || !times.length);
  if (!fits || s.level || s.has('sell', 'later', 'oddtime')) return ask('time');
  const time: PlanTime | undefined = rate
    ? { every: rate, hour: times[0]?.hour ?? 9, minute: times[0]?.minute ?? 0, ...(rate === 'week' && { weekday: [...days][0] ?? 1 }), ...(rate === 'month' && { monthday: [...dates][0] ?? 1 }) }
    : known?.time;
  const { token, no } = coinIn(s, known?.token);
  if (no) return no;
  const named = amountIn(s);
  const spend = named.spend ?? known?.spend;
  if (!token || !spend || !time) return { kind: 'pick', purpose: 'plan', ...(token && { token }), ...(spend && { spend }), ...(time && { time }) };
  return wish(s, { kind: 'plan', token, spend, time }, named.sure || named.spend === undefined);
}

/** The price or the move that is waited for. In a sentence with an "if", the number that belongs to it: `used` is its place. */
export function lineIn(s: Said, known?: Question): { found: Line; used?: number } | { missing: Intent } {
  const { token, no } = coinIn(s, known?.token);
  if (no) return { missing: no };
  const again = { missing: { kind: 'pick', purpose: 'alert', ...(token && { token }) } as const };
  if (!token) return again;
  const { condition, odd } = s;
  const numbers = s.parts.flatMap((p, i) => (p.is === 'cash' || p.is === 'number' || p.is === 'percent' ? [{ ...p, i }] : []));
  // "비앤비 800달러 되면 10달러 사줘", "when LINK hits 20 buy 10": before a Korean "if", behind an English one.
  const [near, second] = condition === undefined || !s.trade ? numbers : s.korean(condition) ? numbers.filter((p) => p.i < condition).slice(-1) : numbers.filter((p) => p.i > condition).slice(0, 1);
  const down = s.has('down', 'below') || near?.sign === '-';
  const up = s.has('up', 'above') || near?.sign === '+';
  const when = down ? 'below' : up ? 'above' : undefined;
  // "Up", "내리면", after "10%: up or down?"
  if (!near && known?.pct && when && !(up && down) && !odd.length) return { found: { token, pct: known.pct, when } };
  const n = Number(near?.n);
  if (!near || second || !(n > 0) || (up && down)) return again;
  const used = near.i;
  const rest = odd.length ? { odd } : {};
  if (near.is === 'percent' && !when && !odd.length) return n < 100 ? { missing: { ...again.missing, pct: n } } : { found: { token, pct: n, when: 'above' }, used };
  if (near.is === 'percent') return when && !(down && n >= 100) ? { found: { token, pct: n, when, ...rest }, used } : again;
  const move = (s.has('by') || near.sign !== '' || s.has('up', 'down')) && !s.has('above', 'below', 'hit', 'to', 'at');
  return { found: { token, price: n, ...(when && { when }), ...(move && { move }), ...rest }, used };
}

export function alert(s: Said, known?: Question): Intent {
  const line = lineIn(s, known);
  return 'missing' in line ? line.missing : { kind: 'alert', ...line.found };
}

/** A number, or a share that has a name: "10", "half", "all". */
const isSum = (p: Part | undefined): boolean => !!p && ['cash', 'number', 'percent', 'part', 'all', 'count'].includes(p.is);
/** Where the numbers stand that are waited for. Each belongs to a word such as "if", "above" or "at": in Korean it is the last one before that word, in English the first one behind it. */
function levelsIn(s: Said): Set<number> {
  const found = new Set<number>();
  s.parts.forEach((p, i) => {
    if (!['if', 'up', 'down', 'above', 'below', 'hit', 'at'].includes(p.is)) return;
    const step = s.korean(i) ? -1 : 1;
    let at = i + step;
    while (s.parts[at] && !['cash', 'number', 'percent'].includes(s.parts[at]!.is)) at += step;
    if (s.parts[at]) found.add(at);
  });
  return found;
}
/** What stands between two numbers that are named side by side: "800 or 700", "1000달러나 1100달러", "2배, 3배". */
const NUMBERS = /([$+-]*)\d[\d.]*\s?(%|퍼센트|프로|x(?![a-z])|배|\$|달러|불|usdt?(?![a-z])|dollars?|bucks?)?/gi;
function namesSeveral(raw: string): boolean {
  const all = [...raw.replace(/(\d),(?=\d{3})/g, '$1').matchAll(NUMBERS)];
  const text = raw.replace(/(\d),(?=\d{3})/g, '$1');
  return all.some((a, i) => {
    const b = all[i + 1];
    if (!b) return false;
    const between = text.slice(a.index + a[0].length, b.index);
    // Of a list only when both are of one kind: "at 800, 10 dollars" is a price and an amount.
    const kind = ([, sign = '', unit = '']: RegExpMatchArray) => (/%|퍼센트|프로|x|배/i.test(unit) ? 'share' : sign.includes('$') || unit ? 'cash' : '');
    return /^\s*(?:에)?\s*(?:or|이?나|또는|혹은|아니면)(?: at)? *$/i.test(between) || (/^\s*(?:에)?\s*(?:,|\/|and|이랑|랑|하고) *$/i.test(between) && kind(a) === kind(b) && kind(a) !== '');
  });
}
const THE_REST = /\b(?:the |my )?(?:rest|remaining|remainder|other half)\b|나머지|남은 ?(?:것|거|절반)/i;
const KEPT = /\b(?:keep|hold|leave|hodl|let)\b.*\b(?:rest|remaining|remainder|other half)\b|(?:나머지|남은)\S* ?(?:\S+ )?(?:놔|두|둘|둬|남|보유|들고|가지고|그대로|유지|홀드|존버)/i;
/**
 * "Sell half at 2x and the rest at 5x", "at 0.00002 or 0.00003", "if it falls 10% or rises 50%", "sell half now and the rest at 2x": more than one
 * step. Each can be set, but one after the other, and none may be dropped without a word.
 */
export function severalSteps(s: Said): boolean {
  const levels = levelsIn(s);
  const free = s.parts.some((p, i) => isSum(p) && !levels.has(i));
  return levels.size > 1 || namesSeveral(s.raw) || (free && THE_REST.test(s.raw) && !KEPT.test(s.raw)) || (free && s.every('sell').length > 1 && !/싶/.test(s.raw));
}
/**
 * "Buy 10 PEPE and tell me when it doubles", "페페 10달러 사고 2배 되면 알려줘": two wishes, for what is waited for belongs to the one to be told. In Korean
 * it stands before its verb, in English behind it. "Remind me to buy 10 BNB at 800" is one, and so is "I want to buy PEPE, tell me when it is at 5".
 */
export function toldApart(s: Said): boolean {
  const [trade, told, waits] = [s.parts.findIndex((p) => p.is === 'buy' || p.is === 'sell' || p.is === 'swap'), s.parts.findIndex((p) => p.is === 'alert'), s.condition ?? -1];
  const levels = levelsIn(s);
  const wishes = /\b(?:want|wanna|like|need|plan(?:ning)?) (?:to )?|싶/i.test(s.raw);
  return told > trade && s.parts.some((p, i) => isSum(p) && !levels.has(i)) && !wishes && (s.korean(waits) ? trade < waits : told < waits);
}

/** What a sentence with a condition wants done once that is so: for how much, or how much of it. `used`: where the number of the condition stands. Where the rest is not plain, it is left open. */
export function laterIn(s: Said, side: Later['side'], used?: number): Later {
  const [rest, more] = s.parts.filter((p, i) => i !== used && ['cash', 'number', 'percent', 'part', 'all', 'count', 'except'].includes(p.is));
  if (!rest || more || ('sign' in rest && rest.sign)) return { side };
  const n = 'n' in rest ? Number(rest.n) : NaN;
  // "Buy 0.01 BNB at 800", "buy 1 Tesla share at 400": so many of the coin, and no amount of money.
  if (side === 'buy' && rest.is === 'number' && (n < 1 || /\bshares?\b|\d ?주(?![가-힣])/i.test(s.raw))) return { side };
  if (side === 'buy') return (rest.is === 'cash' || rest.is === 'number') && n > 0 && rest.n.length <= LONGEST ? { side, amount: n } : { side };
  const share = rest.is === 'all' ? 100 : rest.is === 'part' ? n * 100 : rest.is === 'percent' ? n : 0;
  return share >= 100 * LEAST_SHARE && share <= 100 ? { side, share } : { side };
}

/** "페페 -20% 손절", "take profit on PEPE at 50%": all of it is to be sold there. A loss and a profit are told from what one has paid. */
export function exit(s: Said): Intent | undefined {
  const [token, other] = s.coins;
  const [pct, more] = s.values('percent');
  const when = /손절|스탑|\b(?:stop|loss)\b/i.test(s.raw) ? 'below' : 'above';
  if (!token || other || s.odd.length || !pct || more || (when === 'below' && pct >= 100) || s.has('cash', 'number', 'part', 'count', 'except')) return undefined;
  return token.swapProviders.length ? { kind: 'when', side: 'sell', share: 100, token, pct, when, ofCost: true } : ask('not-tradable', token.symbol);
}
