// Turns a typed sentence into what the person wants. No guessing: an order is made only when every
// word of the sentence was understood (see sentence.ts). When a word was not, the bot says what it
// did understand and asks. When a part is missing, it offers buttons for that part, and a typed
// answer to that question is read as one.
import type { Shelf } from './coins.js';
import { type ChainSettings, type TokenInfo, CASH_SYMBOL } from './config.js';
import type { PlanTime } from './schedule.js';
import { type Part, reader } from './sentence.js';

/** What can be ordered in one sentence. */
export type Wish =
  | { kind: 'buy'; token: TokenInfo; spend: string }
  | { kind: 'sell'; token: TokenInfo; fraction: number }
  | { kind: 'plan'; token: TokenInfo; spend: string; time: PlanTime };

/** A line for the price. Without `when`, the bot compares with the price now. */
export interface Line {
  token: TokenInfo;
  price?: number;
  pct?: number;
  when?: 'above' | 'below';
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
  time?: PlanTime;
  /** "Buy some stocks": which shelf of the list to show. */
  shelf?: Shelf;
}

type Screen = 'balance' | 'eye' | 'deposit' | 'withdraw' | 'rules' | 'alerts' | 'plans' | 'tokens' | 'help' | 'menu' | 'practice' | 'leave' | 'language' | 'forget' | 'thanks';
export type Reason = 'no-token' | 'no-amount' | 'not-tradable' | 'cash-token' | 'one-at-a-time' | 'only-usdt' | 'time' | 'alone' | 'unclear';

export type Intent =
  | Wish
  | ({ kind: 'pick' } & Question)
  | ({ kind: 'alert' } & Line)
  /** Wants a trade made without being asked, once a price is reached. The bot can only tell them then. */
  | ({ kind: 'when'; side: 'buy' | 'sell' } & Line)
  /** All but `odd` was understood. */
  | { kind: 'unsure'; guess: Wish; odd: string[] }
  | { kind: 'cancel'; token?: TokenInfo }
  | { kind: Screen }
  | { kind: 'unknown'; reason: Reason; word?: string };

const SCREENS: Array<[RegExp, Screen]> = [
  [/^(잔고|잔액|내\s*잔고|내\s*계좌|지갑|손익|수익률?|(\S+\s+)?얼마나?\s*(있|남|벌|잃|가지고|갖고)\S*|(내\s*)?(잔고|잔액|손익|수익)(은|는|이|가)?\s*얼마\S*|(my\s+)?(balance|portfolio|holdings|wallet|profit|pnl)|what\s+do\s+i\s+have|(how\s+(much|many)|what)\b.*\bi\s+(have|own|hold))$/, 'balance'],
  [/^(남(이|들이)\s*보는\s*(것|거|걸|나|내\s*모습)|남에게\s*보이는\s*(것|거)|남(의|들)\s*눈(으로\s*보기)?|남|누가\s*(봐|볼|보)\S*(\s*수\s*있\S*)?|who can see\b.*|(the\s+)?stranger|strangers?('s)?\s*view|others(\s+see)?|what\s*(do\s*)?(others|strangers)\s*see(\s+of\s+me)?|eye)$/, 'eye'],
  [/^(입금|충전|입금\s*주소|돈\s*넣기|deposit(\s+address)?|add\s*(money|funds)|top\s*up)$/, 'deposit'],
  [/^(출금|인출|송금|보내기|돈\s*빼기|withdraw(al)?|send|send\s*out|send\s*money)$/, 'withdraw'],
  [/^(규칙|((내|하루|오늘)\s*)*(한도|설정)(는|은|가|이|를|을)?(\s*얼마\S*|\s.*(바꿔|바꿀|변경|올려|올릴|높여|내려|낮춰|늘려|줄여)\S*(\s*줘\S*)?)?|rules|(my\s+)?limits?|(change|raise|lower|increase|reduce|set)\s+(my\s+|the\s+)?((daily|day)\s+)?limits?(\s+(to|at)\s.*)?|((change|open)\s+(my\s+|the\s+)?)?settings)$/, 'rules'],
  [/^(알림|알람|가격\s*알림|(my\s+)?alerts?|price\s*alerts?)$/, 'alerts'],
  [/^(예약|(예약|정기|자동)\s*(매수|구매)|(my\s+)?plans?|schedules?|scheduled\s*buys?)$/, 'plans'],
  [/^(목록|코인|종목|토큰|주식|(뭐|뭘|무엇을)\s*(살\s*수\s*있(어|나|어요|나요)|사지|살까|사야\s*\S+)|((코인|종목)\s*)?추천\S*|가격|시세|tokens|coins|stocks|list|prices?|what\s+(can|should)\s+i\s+(buy|trade)|recommend.*)$/, 'tokens'],
  [/^(도움말|도움|도와\s*줘|(봇\s*)?수수료(는|가)?(\s*(얼마|있)\S*)?|안전\s*(해|한가|하)\S*|(the\s+)?fees?|how\s+(much|high)\s+(is|are)\s+the\s+fees?|is\s+(this|it)\s+safe|사용법|어떻게\s*(써|쓰|사용|하)\S*|뭐\s*할\s*수\s*있\S*|help(\s+me)?|commands|how\s+do(es)?\s+(this|it|you)\s+work|what\s+can\s+(you|i)\s+do)$/, 'help'],
  [/^(메뉴|시작|처음|안녕|안녕하세요|menu|start|hi|hello|hey|gm)$/, 'menu'],
  [/^(연습\s*(그만|끝|끝내기|종료|나가기)(\s*할래|\s*해줘)?|(leave|stop|end|quit|exit)\s+(the\s+)?(practice|demo))$/, 'leave'],
  [/^(연습(\s*모드)?(\s*(할래|할게|시작|해볼래|하고\s*싶어)\S*)?|(start\s+)?(the\s+)?(practice|demo)(\s+mode)?|try)$/, 'practice'],
  [/^(언어(\s*(변경|바꾸기|바꿔\s*줘))?|(한국어|영어|한글)(로)?(\s*(해\s*줘|바꿔\s*줘|변경|말해\s*줘|할래))?|(change\s+)?(the\s+)?language|(switch\s+to\s+|in\s+)?(english|korean))$/, 'language'],
  [/^(탈퇴|내?\s*(정보|기록|데이터)\s*(모두|전부|다)?\s*(지우기|지워\s*줘?|삭제)|forget(\s*me)?|delete\s*(my\s*)?(data|account|everything))$/, 'forget'],
  [/^(고마워요?|감사합니다|감사해요|감사|수고(했어요?|하셨습니다)?|thanks?(\s+you)?(\s+(so|very)\s+much)?|thx|ty)$/, 'thanks'],
];
/** "Show me my balance", "잔고 보여줘": the wish is in the middle. */
const POLITE = /^(?:please\s+)?(?:show|open|see|check)\s+(?:me\s+)?(?:my\s+|the\s+)?|\s*(?:좀\s*)?(?:보여\s*줘|보여\s*주세요|알려\s*줘|알려\s*주세요|열어\s*줘|확인|볼래|please)$/g;
/** "Can you trade for me?" It never does. */
const BY_ITSELF = /자동\s*(매매|거래)|알아서\s*(사|팔|매매|거래|투자)|\b(auto|copy)[- ]?trad(e|es|ing)\b|\b(trade|invest) for me\b/;
/** A single "no" is meant for the order that is waiting. */
const NO = /^(아니|아니요?|아뇨|안\s*해|안\s*할래|싫어|no|nope|nah)$/;

/** The parts of this kind. */
type Kind<K extends Part['is'], P = Part> = P extends { is: infer S } ? (K extends S ? P : never) : never;

/** Nobody means an amount as long as this, and a button could not carry it. */
const LONGEST = 16;

const ask = (reason: Reason, word?: string): Intent => ({ kind: 'unknown', reason, ...(word && { word }) });

function screenOf(raw: string): Intent | undefined {
  const text = raw.trim().toLowerCase().replace(/^\/(\w+)(@\w+)?/, '$1').replace(/[!?.~\s]+$/, '').replace(/\s+/g, ' ');
  if (raw.trim() === '?') return { kind: 'help' };
  if (NO.test(text)) return { kind: 'cancel' };
  if (BY_ITSELF.test(text)) return ask('alone');
  for (const said of [text, text.replace(POLITE, '').trim()]) for (const [re, kind] of SCREENS) if (re.test(said)) return { kind };
  return undefined;
}

const readers = new WeakMap<ChainSettings, ReturnType<typeof reader>>();

/** `asked`: what the bot asked last, if it did. "15" then answers "How much?". */
export function parseIntent(chain: ChainSettings, raw: string, asked?: Question): Intent {
  const screen = screenOf(raw);
  if (screen) return screen;
  // An order is one short sentence. A long text is something else.
  if (raw.length > 300) return ask('unclear');
  if (!readers.has(chain)) readers.set(chain, reader(chain));
  const { parts, broken } = readers.get(chain)!(raw);

  const has = (...signs: Part['is'][]) => parts.some((p) => signs.includes(p.is));
  const every = <K extends Part['is']>(is: K) => parts.filter((p) => p.is === is) as Array<Kind<K>>;
  const named = every('coin').map((p) => p.token);
  const coins = [...new Set(named)].filter((t) => t.symbol !== CASH_SYMBOL);
  const odd = every('odd').map((p) => p.text);
  const values = (is: 'cash' | 'number' | 'percent') => [...new Set(every(is).map((p) => Number(p.n)))];
  const trade = has('buy', 'sell', 'swap');
  const rhythm = has('every');
  /** Where the words that make a condition of the sentence begin: "if", "above", "at 800". */
  const [condition] = [['if'], ['up', 'down', 'above', 'below', 'hit'], ['at']]
    .map((signs) => parts.findIndex((p, i) => signs.includes(p.is) && (p.is !== 'at' || priced(i))))
    .filter((i) => i >= 0);
  /** "At 800", "800에": a number belongs to this word. */
  function priced(i: number): boolean {
    const by = parts[korean(i) ? i - 1 : i + 1];
    return by?.is === 'cash' || by?.is === 'number';
  }
  function korean(i: number): boolean {
    const part = parts[i];
    return 'text' in part && /[가-힣]/.test(part.text);
  }
  const level = condition !== undefined || has('limit');

  // ---------- what must not become an order ----------

  if (broken && (trade || rhythm || has('alert') || asked)) return ask('no-amount');
  if (has('off') || (has('not') && (trade || coins.length > 0))) {
    if (has('alert')) return { kind: 'alerts' };
    if (rhythm || has('plan')) return { kind: 'plans' };
    return coins.length > 1 ? ask('one-at-a-time') : { kind: 'cancel', ...(coins[0] && { token: coins[0] }) };
  }
  if (has('line')) return { kind: 'rules' };
  if ((coins.length > 1 && (trade || rhythm || has('alert'))) || (has('buy') && has('sell')) || (trade && has('deposit', 'withdraw'))) return ask('one-at-a-time');
  if (has('foreign') && (trade || rhythm || has('alert') || coins.length > 0 || asked)) return ask('only-usdt');

  // ---------- the parts of an order ----------

  const negative = parts.some((p) => 'sign' in p && p.sign === '-');
  /** Which coin, or what to say when there is none that can be traded. The question before may have named it. */
  const coin = (known?: TokenInfo): { token?: TokenInfo; no?: Intent } => {
    const token = coins[0] ?? (odd.length ? undefined : known);
    // The longest unknown word is the likeliest name: "that shiny dogecoin".
    if (!token) return odd.length ? { no: ask('no-token', odd.reduce((a, b) => (b.length > a.length ? b : a))) } : has('swap') || !named.length ? {} : { no: ask('cash-token') };
    return token.swapProviders.length ? { token } : { no: ask('not-tradable', token.symbol) };
  };
  /** The one amount of money that was named. A number with a unit beats a bare one, but then something is left over. */
  const amount = (): { spend?: string; sure: boolean } => {
    const [cash, numbers] = [values('cash'), values('number')];
    // "Buy 0.5 BNB" may well mean half a BNB. As an answer to "How much?" 0.5 is money.
    const n = cash.length === 1 ? cash[0] : cash.length === 0 && numbers.length === 1 && (numbers[0] >= 1 || (asked && !trade)) ? numbers[0] : undefined;
    const said = every(cash.length ? 'cash' : 'number')[0]?.n;
    if (!n || said.length > LONGEST || negative || has('percent', 'part', 'all', 'except', 'count')) return { sure: false };
    return { spend: said, sure: cash.length + numbers.length === 1 };
  };
  /** The share of a holding, from 0 to 1. The bot sells shares, so any other number is a question. */
  const share = (): number | undefined => {
    const shares = [...new Set([...values('percent').map((n) => n / 100), ...every('part').map((p) => p.n), ...(asked?.purpose === 'sell' && !trade ? values('number').map((n) => n / 100) : [])])];
    if (negative || has('cash', 'count') || (has('number') && (trade || asked?.purpose !== 'sell'))) return undefined;
    if (has('except')) return shares.length === 1 && shares[0] > 0 && shares[0] < 1 ? 1 - shares[0] : undefined;
    if (has('all')) return shares.every((n) => n === 1) ? 1 : undefined;
    return shares.length === 1 && shares[0] > 0 && shares[0] <= 1 ? shares[0] : undefined;
  };
  const sureOf = (guess: Wish, sure: boolean): Intent => (odd.length || !sure ? { kind: 'unsure', guess, odd } : guess);

  function buy(known?: Question): Intent {
    const { spend = trade ? undefined : known?.spend, sure } = amount();
    const { token, no } = coin(known?.token);
    // "Buy 10 USDT": they have named the money, and what it is to buy can be asked.
    if (no && !(spend && no.kind === 'unknown' && no.reason === 'cash-token')) return no;
    if (!token) return { kind: 'pick', purpose: 'buy', ...(spend && { spend }), ...(has('memes') ? { shelf: 'meme' as const } : has('stocks') ? { shelf: 'stock' as const } : {}) };
    return spend ? sureOf({ kind: 'buy', token, spend }, sure || known?.spend === spend) : { kind: 'pick', purpose: 'buy', token };
  }

  function sell(known?: Question): Intent {
    const fraction = share() ?? (trade ? undefined : known?.fraction);
    // "Everything except PEPE" is several orders.
    if (has('except') && !has('percent', 'part', 'cash', 'number', 'count')) return ask('one-at-a-time');
    const { token, no } = coin(known?.token);
    if (no) return no;
    if (!token || !fraction) return { kind: 'pick', purpose: 'sell', ...(token && { token }), ...(fraction && { fraction }) };
    return sureOf({ kind: 'sell', token, fraction }, true);
  }

  /** "Swap 10 USDT to PEPE", "페페 전부 USDT로 바꿔줘": what stands last is what they want to have. */
  function side(): 'buy' | 'sell' {
    if (!has('swap')) return has('sell') ? 'sell' : 'buy';
    // "페페로 10달러 바꿔줘": what they want to have is marked.
    const wanted = parts.find((p, i): p is Kind<'coin'> => p.is === 'coin' && parts[i + 1]?.is === 'to' && korean(i + 1));
    if (wanted) return wanted.token.symbol === CASH_SYMBOL ? 'sell' : 'buy';
    // A share is one of what somebody has: "swap half my PEPE" names only what they give.
    if (named.length === 1 && coins.length === 1 && !has('cash', 'number') && has('percent', 'part', 'all')) return 'sell';
    const last = parts.filter((p) => p.is === 'coin' || p.is === 'cash').at(-1);
    return last && named.length + every('cash').length > 1 && (last.is === 'cash' || (last.is === 'coin' && last.token.symbol === CASH_SYMBOL)) ? 'sell' : 'buy';
  }

  function plan(known?: Question): Intent {
    const [rhythms, days, dates, times] = [new Set(every('every').map((p) => p.every)), new Set(every('weekday').map((p) => p.n)), new Set(every('monthday').map((p) => p.n)), every('time')];
    const [rate] = rhythms;
    // The 29th, 30th and 31st do not come every month.
    const fits = rhythms.size <= 1 && days.size <= (rate === 'week' ? 1 : 0) && dates.size <= (rate === 'month' ? 1 : 0) && [...dates].every((n) => n >= 1 && n <= 28) && (rate || !times.length);
    if (!fits || level || has('sell', 'later', 'oddtime')) return ask('time');
    const time: PlanTime | undefined = rate
      ? { every: rate, hour: times[0]?.hour ?? 9, minute: times[0]?.minute ?? 0, ...(rate === 'week' && { weekday: [...days][0] ?? 1 }), ...(rate === 'month' && { monthday: [...dates][0] ?? 1 }) }
      : known?.time;
    const { token, no } = coin(known?.token);
    if (no) return no;
    const said = amount();
    const spend = said.spend ?? known?.spend;
    if (!token || !spend || !time) return { kind: 'pick', purpose: 'plan', ...(token && { token }), ...(spend && { spend }), ...(time && { time }) };
    return sureOf({ kind: 'plan', token, spend, time }, said.sure || said.spend === undefined);
  }

  /** The price or the move that is waited for. In a sentence with an "if", the number that belongs to it. */
  function line(known?: Question): (Line & { missing?: undefined }) | { missing: Intent } {
    const { token, no } = coin(known?.token);
    if (no) return { missing: no };
    const again = { missing: { kind: 'pick', purpose: 'alert', ...(token && { token }) } as const };
    if (!token) return again;
    const numbers = parts.flatMap((p, i) => (p.is === 'cash' || p.is === 'number' || p.is === 'percent' ? [{ ...p, i }] : []));
    // "비앤비 800달러 되면 10달러 사줘", "when LINK hits 20 buy 10": before a Korean "if", behind an English one.
    const near = condition === undefined || !trade ? numbers : korean(condition) ? numbers.filter((p) => p.i < condition).slice(-1) : numbers.filter((p) => p.i > condition).slice(0, 1);
    const down = has('down', 'below') || near[0]?.sign === '-';
    const up = has('up', 'above') || near[0]?.sign === '+';
    const n = Number(near[0]?.n);
    if (near.length !== 1 || !(n > 0) || (up && down)) return again;
    const when = down ? 'below' : up ? 'above' : undefined;
    const rest = odd.length ? { odd } : {};
    if (near[0].is === 'percent') return when && !(down && n >= 100) ? { token, pct: n, when, ...rest } : again;
    const move = (has('by') || near[0].sign !== '' || has('up', 'down')) && !has('above', 'below', 'hit', 'to', 'at');
    return { token, price: n, ...(when && { when }), ...(move && { move }), ...rest };
  }
  const alert = (known?: Question): Intent => {
    const { missing, ...found } = line(known);
    return missing ?? { kind: 'alert', ...(found as Line) };
  };

  // ---------- what is wanted ----------

  // "Remind me every day at 9 to buy 5 BNB" is a scheduled buy too. A regular look at a price is not on offer.
  if (rhythm && has('alert') && !trade) return ask('time');
  const amounts = has('cash', 'number', 'percent');
  if (rhythm) return plan(asked?.purpose === 'plan' && !trade ? asked : undefined);
  if (has('alert') && !(trade && level)) {
    // "Buy 10 PEPE and tell me about BNB" is two wishes.
    if (trade && amounts) return ask('one-at-a-time');
    if (!coins.length && !odd.length && !amounts) return { kind: 'pick', purpose: 'alert' };
    return has('price') && !level && !amounts ? buy() : alert();
  }
  if ((trade || (coins.length > 0 && amounts)) && has('later', 'time', 'oddtime', 'weekday', 'monthday')) return ask('time');
  // "At 9 buy 10 PEPE": the hour. "Buy LINK at 18": the price.
  if (trade && has('at') && parts[0].is === 'at' && Number((parts[1] as { n?: string }).n) <= 24) return ask('time');
  if (trade && level) {
    const wanted = alert();
    if (wanted.kind === 'alert') return { ...wanted, kind: 'when', side: side() };
    return wanted.kind === 'unknown' && wanted.reason !== 'no-token' ? wanted : ask('alone');
  }
  if (has('plan')) return plan();
  if (trade) return side() === 'sell' ? sell() : buy();
  if (has('deposit')) return { kind: 'deposit' };
  if (has('withdraw')) return { kind: 'withdraw' };

  // ---------- no wish of its own: an answer to the question before, or a coin's name ----------

  const says = coins.length > 0 || has('cash', 'number', 'percent', 'part', 'all', 'memes', 'stocks', 'count') || (asked?.purpose === 'plan' && has('time', 'weekday', 'monthday'));
  if (asked && says && coins.length <= 1) {
    return { buy, sell, plan, alert }[asked.purpose](asked);
  }
  if (coins.length === 1) {
    if (level && amounts) return alert();
    if (has('cash', 'number')) {
      const guess = buy();
      return guess.kind === 'buy' ? { kind: 'unsure', guess, odd } : guess;
    }
    if (!odd.length || has('price')) return buy();
  }
  // A shelf of the list, or an amount with its unit: the coin is asked for.
  if (!odd.length && !coins.length && has('memes', 'stocks', 'cash')) return buy();
  return ask('unclear');
}
