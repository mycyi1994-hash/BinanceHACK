// The buttons under the bot's messages: what each of them sends back when it is pressed, and what that
// means. Both ways stand here next to each other. A message with its buttons stays in a chat for years, so
// whatever has been sent once has to be understood for good.
import { type Shelf, SHELVES } from '../core/coins.js';
import { pad } from '../core/format.js';
import type { Lang } from '../core/lang.js';
import { type Topic, isTopic } from '../core/questions.js';
import { type Rules, isRuleName } from '../core/rules.js';
import type { Later, PlanTime } from '../core/schedule.js';

/** Put before what a button sends back: the answer then comes below the message the button is on, instead of taking its place. */
const BELOW = '+';
/** For messages that tell what has happened to the money: they stay to be read again. */
export const below = (data: string): string => BELOW + data;
export const answersBelow = (data: string): boolean => data.startsWith(BELOW);

/** The buttons that say all with one word. */
const PLAIN = {
  menu: 'menu',
  more: 'more',
  help: 'help',
  tokens: 'tokens',
  balance: 'bal',
  eye: 'eye',
  search: 'search',
  stopWaiting: 'unwait',
  deposit: 'dep',
  withdraw: 'wd',
  alerts: 'alerts',
  plans: 'plans',
  rules: 'rules',
  drop: 'drop',
  wasMe: 'wasme',
  notMe: 'notme',
} as const;
type Plain = keyof typeof PLAIN;
const plainOf = new Map(Object.entries(PLAIN).map(([kind, word]) => [word as string, kind as Plain]));

type Purpose = 'buy' | 'alert' | 'plan';
/** What is known already of what somebody wants, such as "for 10 USDT". It goes into every button and is not asked again. */
interface Known {
  spend?: string;
  time?: PlanTime;
}

/**
 * What a pressed button asks for. `practice`: a button that leads to an order says which money it is about, and keeps to
 * that, whatever the person has switched to since.
 */
export type Press =
  | { kind: Plain }
  | { kind: 'language'; lang?: Lang }
  | { kind: 'practice'; what: 'on' | 'off' | 'top' }
  | { kind: 'questions'; topic?: Topic }
  | { kind: 'forget'; sure: boolean }
  | { kind: 'claude'; wish: 'on' | 'off' | 'now' }
  | ({ kind: 'pick'; purpose: Purpose; shelf?: Shelf } & Known)
  | { kind: 'alertFor'; symbol: string }
  | { kind: 'alertBy'; symbol: string; pct: number }
  | { kind: 'alertAt'; symbol: string; price: number; then?: Later }
  | { kind: 'dropAlert' | 'planNow' | 'skipPlan' | 'dropPlan' | 'stopPlan'; id: string }
  | { kind: 'want'; word?: string }
  | { kind: 'buy' | 'sell'; symbol?: string }
  | { kind: 'buyFor'; symbol: string; spend: string; practice: boolean }
  | { kind: 'sellShare'; symbol: string; share: number; practice: boolean }
  | { kind: 'keep'; symbol: string }
  | ({ kind: 'planFor'; symbol: string; practice: boolean } & Known)
  | { kind: 'wait' | 'othersJoin'; order?: string }
  | { kind: 'waitOn' }
  | { kind: 'rule'; rule: keyof Rules }
  | { kind: 'setRule'; rule: keyof Rules; to: number | null }
  | { kind: 'cover'; on: boolean }
  | { kind: 'approve' | 'cancel'; order: string }
  | { kind: 'less'; order: string; sum?: string };

/** Pretend money, or real. */
const markOf = (practice: boolean): string => (practice ? 'p' : 'r');

/** A time in a button: "d-0900" is every day at nine, "w1-2000" every Monday at eight in the evening, "m15-0900" the 15th. */
function codeOf(t: PlanTime | undefined): string {
  if (!t) return '';
  const on = { day: '', week: t.weekday, month: t.monthday }[t.every] ?? '';
  return `${t.every[0]}${on}-${pad(t.hour)}${pad(t.minute)}`;
}
function timeOf(code: string | undefined): PlanTime | undefined {
  const m = /^(?:d|w([0-6])|m([1-9]|1\d|2[0-8]))-([01]\d|2[0-3])([0-5]\d)$/.exec(code ?? '');
  if (!m) return undefined;
  const [, weekday, monthday, hour, minute] = m;
  const at = { hour: Number(hour), minute: Number(minute) };
  if (weekday) return { every: 'week', weekday: Number(weekday), ...at };
  if (monthday) return { every: 'month', monthday: Number(monthday), ...at };
  return { every: 'day', ...at };
}

/** What is to be done at a price: "b10" is a purchase for 10, "s50" the sale of a half, "s" of what is asked then. */
const wishOf = ({ side, amount = 0, share = 0 }: Later): string => `${side[0]}${short(amount || share) || ''}`;
function laterOf(wish = ''): Later | undefined {
  const [, side, n] = /^([bs])([\d.]*)$/.exec(wish) ?? [];
  return side === 'b' ? { side: 'buy', ...(Number(n) > 0 && { amount: Number(n) }) } : side === 's' ? { side: 'sell', ...(Number(n) > 0 && { share: Number(n) }) } : undefined;
}

/** A share of a holding in percent, as a button carries it: with four places, and never nothing, for of nothing a button cannot speak. */
export const inPercent = (share: number): number => Math.max(0.0001, Number((share * 100).toFixed(4)));
/** Ten figures of a number are plenty, and leave room for the rest. */
const short = (n: number): number => Number(n.toPrecision(10));
/** What a button sends back. Telegram takes no more than 64 bytes of it. */
export const press = {
  ...PLAIN,
  language: (lang: Lang) => `lang:${lang}`,
  practice: (what: 'on' | 'off' | 'top') => `practice:${what}`,
  questions: (topic?: Topic) => (topic ? `ask:${topic}` : 'ask'),
  forget: (sure = false) => (sure ? 'forget:yes' : 'forget'),
  claude: (wish: 'on' | 'off' | 'now') => `claude:${wish}`,
  pick: (purpose: Purpose, { shelf, spend, time }: { shelf?: Shelf } & Known = {}) => `pick:${purpose}${shelf || spend || time ? `:${shelf ?? ''}` : ''}${spend || time ? `:${spend ?? ''}:${codeOf(time)}` : ''}`,
  alertFor: (symbol: string) => `alert:c:${symbol}`,
  alertBy: (symbol: string, pct: number) => `alert:p:${symbol}:${pct}`,
  alertAt: (symbol: string, price: number, then?: Later) => `alert:x:${symbol}:${short(price)}${then ? `:${wishOf(then)}` : ''}`,
  /** Out of the list of alerts: a price, or a coin that somebody waits for. */
  dropAlert: (id: string) => `alert:del:${id}`,
  /** To hear of a coin once AnomaPay trades it. `word`: its name or its contract. Nothing: whichever comes next. */
  want: (word?: string) => (word ? `want:${word}` : 'want'),
  buy: (symbol?: string) => (symbol ? `buy:c:${symbol}` : 'buy'),
  sell: (symbol?: string) => (symbol ? `sell:c:${symbol}` : 'sell'),
  buyFor: (symbol: string, spend: string | number, practice: boolean) => `buy:a:${symbol}:${spend}:${markOf(practice)}`,
  /** `share`: in percent. */
  sellShare: (symbol: string, share: number, practice: boolean) => `sell:f:${symbol}:${share}:${markOf(practice)}`,
  /** A coin whose stop or profit line was reached is kept all the same. */
  keep: (symbol: string) => `keep:${symbol}`,
  /** Adds this much to a scheduled buy. Whatever is still missing is asked next. */
  planFor: (symbol: string, practice: boolean, { spend, time }: Known = {}) => `plan:s:${symbol}:${spend ?? ''}:${codeOf(time)}:${markOf(practice)}`,
  planNow: (id: string) => `plan:go:${id}`,
  skipPlan: (id: string) => `plan:skip:${id}`,
  /** Out of the list of scheduled buys, or out of the question that one of them asks. */
  dropPlan: (id: string) => `plan:del:${id}`,
  stopPlan: (id: string) => `plan:del:${id}:x`,
  /** To be told when a trade would be hidden better. An order that waits for a yes is put off until then. */
  wait: (order?: string) => (order ? `wait:${order}` : 'wait'),
  /** Asked again below the news that this waited for: what was put off stays put off. */
  waitOn: 'wait:on',
  /** Practice: lets others put in as much, and shows the same order as it looks then. */
  othersJoin: (order?: string) => (order ? `skip:${order}` : 'skip'),
  rule: (rule: keyof Rules) => `rule:${rule}`,
  setRule: (rule: keyof Rules, to: number | null) => `set:${rule}:${to ?? 'off'}`,
  cover: (on: boolean) => `cover:${on ? 'on' : 'off'}`,
  approve: (order: string) => `ok:${order}`,
  cancel: (order: string) => `no:${order}`,
  /** A smaller order in place of this one: a purchase for `sum`, or the sale of nearly all. */
  less: (order: string, sum?: number) => `less:${order}${sum === undefined ? '' : `:${sum}`}`,
};

/** A number above nothing, as it stands there. */
const some = (text: string | undefined): string | undefined => (Number(text) > 0 && Number.isFinite(Number(text)) ? text : undefined);
const oneOf = <T extends string>(all: readonly T[], x: string | undefined): T | undefined => all.find((y) => y === x);

/** What a button that sends this back asks for. Nothing if that is not from this bot. */
export function readPress(data: string): Press | undefined {
  const [word = '', a, b, c, d, e] = (answersBelow(data) ? data.slice(BELOW.length) : data).split(':');
  const plain = plainOf.get(word);
  if (plain) return { kind: plain };
  const real = { p: true, r: false }[`${(word === 'plan' ? e : d) ?? ''}`];
  const known = { ...(some(c) && { spend: c }), ...(timeOf(d) && { time: timeOf(d) }) };
  switch (word) {
    case 'lang':
      return { kind: 'language', lang: oneOf(['ko', 'en'], a) };
    case 'practice':
      return { kind: 'practice', what: oneOf(['off', 'top'], a) ?? 'on' };
    case 'ask':
      return { kind: 'questions', ...(isTopic(a) && { topic: a }) };
    case 'forget':
      return { kind: 'forget', sure: a === 'yes' };
    case 'claude':
      return { kind: 'claude', wish: oneOf(['off', 'now'], a) ?? 'on' };
    case 'pick': {
      const [purpose, shelf] = [oneOf(['buy', 'alert', 'plan'], a), oneOf(SHELVES, b)];
      return purpose && { kind: 'pick', purpose, ...(shelf && { shelf }), ...known };
    }
    case 'alert':
      if (!b) return undefined;
      if (a === 'c') return { kind: 'alertFor', symbol: b };
      if (a === 'p' && Number(c) && Number.isFinite(Number(c))) return { kind: 'alertBy', symbol: b, pct: Number(c) };
      if (a === 'x' && some(c)) return { kind: 'alertAt', symbol: b, price: Number(c), ...(laterOf(d) && { then: laterOf(d) }) };
      return a === 'del' ? { kind: 'dropAlert', id: b } : undefined;
    case 'want':
      return { kind: 'want', ...(a && { word: a }) };
    case 'buy':
      if (!a || (a === 'c' && b)) return { kind: 'buy', ...(b && { symbol: b }) };
      return a === 'a' && b && c && some(c) && real !== undefined ? { kind: 'buyFor', symbol: b, spend: c, practice: real } : undefined;
    case 'sell':
      if (!a || (a === 'c' && b)) return { kind: 'sell', ...(b && { symbol: b }) };
      return a === 'f' && b && some(c) && real !== undefined ? { kind: 'sellShare', symbol: b, share: Number(c), practice: real } : undefined;
    case 'keep':
      return a ? { kind: 'keep', symbol: a } : undefined;
    case 'plan': {
      if (!b) return undefined;
      if (a === 's') return real === undefined ? undefined : { kind: 'planFor', symbol: b, practice: real, ...known };
      const kind = a === 'go' ? 'planNow' : a === 'skip' ? 'skipPlan' : a === 'del' ? (c ? 'stopPlan' : 'dropPlan') : undefined;
      return kind && { kind, id: b };
    }
    case 'wait':
      return a === 'on' ? { kind: 'waitOn' } : { kind: 'wait', ...(a && { order: a }) };
    case 'skip':
      return { kind: 'othersJoin', ...(a && { order: a }) };
    case 'rule':
      return isRuleName(a) ? { kind: 'rule', rule: a } : undefined;
    case 'set': {
      const to = b === 'off' ? null : Number(some(b));
      return isRuleName(a) && !Number.isNaN(to) ? { kind: 'setRule', rule: a, to } : undefined;
    }
    case 'cover':
      return { kind: 'cover', on: a !== 'off' };
    case 'ok':
      return a ? { kind: 'approve', order: a } : undefined;
    case 'no':
      return a ? { kind: 'cancel', order: a } : undefined;
    case 'less':
      return a ? { kind: 'less', order: a, ...(some(b) && { sum: b }) } : undefined;
    default:
      return undefined;
  }
}
