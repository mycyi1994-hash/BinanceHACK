// Reads what a person typed in the chat, in English or Korean, and names what they want. No
// guessing: when the sentence is unclear the answer is "unknown" and the bot asks again, and
// when only a part is missing (which coin, how much) the bot offers buttons for that part.
import { type ChainSettings, type TokenInfo, CASH_SYMBOL, findToken } from './config.js';
import type { PlanTime } from './schedule.js';

export type Intent =
  | { kind: 'buy'; token: TokenInfo; spend: string }
  | { kind: 'sell'; token: TokenInfo; fraction: number }
  /** Wants to buy or sell but left out the coin or the amount: offer buttons. */
  | { kind: 'pick'; side: 'buy' | 'sell'; token?: TokenInfo }
  /** `price` is absolute; `pct` is a move from now. Without `when`, the bot compares with the price now. */
  | { kind: 'alert'; token: TokenInfo; price?: number; pct?: number; when?: 'above' | 'below' }
  | ({ kind: 'plan'; token: TokenInfo; spend: string } & PlanTime)
  | { kind: Simple }
  | { kind: 'unknown'; reason: 'no-token' | 'no-amount' | 'not-tradable' | 'cash-token' | 'unclear'; word?: string };

// "사" alone is a buy only where it stands by itself or after an amount ("10달러사"), not inside
// words such as 감사 or 회사.
const BUY = /(사줘|사자|살래|살게|사고\s*싶|사\s*주세요|매수|(?:^|\s)사기(?=$|\s)|(?:^|\s|\d|달러|불|어치|씩|usdt)사(?![가-힣])|(?:^|[^a-z])(?:buy|get|grab|purchase|ape))(?![a-z])/i;
const SELL = /(팔아|팔자|팔래|팔게|팔고\s*싶|매도|(?:^|\s)팔기(?=$|\s)|(?:^|[^a-z])(?:sell|dump))(?![a-z])/i;
/** "Don't buy", "사지 마", "PEPE 말고": what is wanted is unclear, and an order would be the wrong answer. */
const NOT = /(사지|팔지)\s*(마|말|않)|(?:^|\s)안\s*(사|팔)|말고|취소|(?:^|[^a-z])(?:don['’]?t|do\s+not|never|not|cancel|instead\s+of)(?![a-z])/i;
/** "All but 10%", "10%만 남기고": the share that stays. */
const EXCEPT = /(남기고|남겨|빼고|제외|(?:^|[^a-z])(?:but|except|leave|keep))(?![a-z])/i;
const ALERT = /(알려|알림|알람|(?:^|[^a-z])(?:alert|notify|tell me|let me know|ping me))/i;
const EVERY_DAY = /(매일|날마다|(?:^|[^a-z])(?:every\s*day|daily|each day))/i;
const EVERY_WEEK = /(매주|(?:^|[^a-z])(?:every\s*week|weekly|every\s+(?:sun|mon|tues?|wed|wednes|thurs?|fri|satur|sat)(?:day)?s?))/i;
const EVERY_MONTH = /(매달|매월|(?:^|[^a-z])(?:every\s*month|monthly))/i;
const UP = /(오르|올라|올랐|상승|넘|이상|위로|\+|(?:^|[^a-z])(?:above|over|rises?|up|gains?|climbs?|reaches))/i;
const DOWN = /(내리|내려|떨어|하락|아래|이하|밑|(?:^|\s)-\s*\d|(?:^|[^a-z])(?:below|under|drops?|falls?|down|dips?|loses))/i;

/** A word that states an amount of cash: "30", "30달러", "$30", "30달러어치", "12.5usdt". */
const CASH_WORD = /^\$?(\d+(?:\.\d+)?)(달러|불|usdt|usd|bucks?|어치|달러어치|불어치|달러씩|불씩|usdt씩|씩|\$)?$/i;
/** Any word that is only a number with a unit, so it is never taken for a coin's name. */
const NUMBER_WORD = /^[+-]?\$?[\d.,:]+(달러|불|usdt|usd|bucks?|개|%|퍼센트|프로|만|어치|달러어치|불어치|달러씩|불씩|usdt씩|씩|시|시에|분|분에|일|am|pm|\$)*$/i;

type Simple = 'balance' | 'eye' | 'deposit' | 'withdraw' | 'rules' | 'alerts' | 'plans' | 'tokens' | 'help' | 'menu' | 'practice' | 'language' | 'forget';
const SIMPLE: Array<[RegExp, Simple]> = [
  [/^(잔고|잔액|내\s*잔고|내\s*계좌|(my\s+)?(balance|portfolio|holdings|wallet)|what\s+do\s+i\s+have)\??$/i, 'balance'],
  [/^(남의\s*눈|남의\s*눈으로\s*보기|남들\s*눈|남|stranger|strangers?\s*view|what\s*(do\s*)?(others|strangers)\s*see|eye|spy)\??$/i, 'eye'],
  [/^(입금|충전|deposit|add\s*money|top\s*up)$/i, 'deposit'],
  [/^(출금|인출|보내기|withdraw|send|send\s*out)$/i, 'withdraw'],
  [/^(규칙|한도|설정|rules|limits|settings)$/i, 'rules'],
  [/^(알림|알람|가격\s*알림|alerts?|price\s*alerts?)$/i, 'alerts'],
  [/^(예약|예약\s*매수|정기\s*매수|자동\s*매수|plans?|schedules?|scheduled\s*buys?)$/i, 'plans'],
  [/^(목록|코인|종목|토큰|주식|tokens|coins|stocks|list)$/i, 'tokens'],
  [/^(도움말|도움|help|\?)$/i, 'help'],
  [/^(메뉴|시작|처음|안녕|안녕하세요|menu|start|hi|hello|hey|gm)[!.]*$/i, 'menu'],
  [/^(연습|연습\s*모드|practice|demo|try)$/i, 'practice'],
  [/^(언어|한국어|영어|한글|language|english|korean)$/i, 'language'],
  [/^(탈퇴|내?\s*(정보|기록|데이터)\s*(모두|전부|다)?\s*(지우기|지워\s*줘?|삭제)|forget(\s*me)?|delete\s*(my\s*)?(data|account|everything))$/i, 'forget'],
];
/** "Show me my balance", "잔고 보여줘": the wish is in the middle. */
const POLITE = /^(?:please\s+)?(?:show|open|see|check)\s+(?:me\s+)?(?:my\s+|the\s+)?|\s*(?:좀\s*)?(?:보여\s*줘|보여\s*주세요|열어\s*줘|확인|볼래|please)[.!?]*$/gi;

/** Words that are never a coin's name. */
const FILLER = new Set([
  '사', '사줘', '사자', '살래', '살게', '사기', '사고', '싶어', '싶다', '주세요', '매수', '팔기', '팔게', '팔고', '남기고', '남겨', '빼고', '제외하고', '나머지', '만', 'but', 'except', 'keep', 'leave', 'rest', 'buy', 'get', 'grab', 'purchase', 'ape', '팔아', '팔아줘', '팔자', '팔래', '매도', 'sell', 'dump',
  'of', 'for', 'worth', 'with', 'into', 'in', 'my', 'me', 'the', 'a', 'please', 'at', 'on', 'to', 'some', 'and', 'if', 'it', 'is', 'goes',
  '달러어치', '불', '불어치', '어치', '씩', 'usd', '$', 'dollar', 'dollars', 'buck', 'bucks',
  '전부', '다', '전량', '모두', 'all', 'everything', '절반', '반', 'half', 'quarter', '좀', '코인',
  'alert', 'notify', 'tell', 'let', 'know', 'ping', 'when', 'hits', 'hit', 'reaches', 'above', 'over', 'below', 'under', 'up', 'down', 'rises', 'rise', 'drops', 'drop', 'falls', 'fall', 'by', 'price',
  '알려줘', '알려', '알림', '되면', '오르면', '내리면', '넘으면', '떨어지면', '이상', '이하', '가격', '위로', '아래로', '가면',
  '매일', '매주', '매달', '매월', 'every', 'each', 'day', 'daily', 'week', 'weekly', 'month', 'monthly', '오전', '오후', '아침', '아침에', '저녁', '저녁에', '밤', '밤에', '새벽', '낮', '정오',
]);

const wordsOf = (text: string) => text.split(/[\s,]+/).filter(Boolean);

function tokenIn(chain: ChainSettings, text: string): { token?: TokenInfo; word?: string } {
  const words = wordsOf(text).map((w) => w.replace(/[!?.]+$/, '')).filter((w) => w && !FILLER.has(w.toLowerCase()) && !NUMBER_WORD.test(w));
  let cash: TokenInfo | undefined;
  // Longest words first, so "베이비도지" is tried before a shorter word that is part of it.
  for (const w of [...words].sort((a, b) => b.length - a.length)) {
    const bare = w.replace(/(을|를|은|는|이|가|도|로|으로)$/u, '');
    for (const candidate of [w, bare, bare.replace(/(코인|토큰|주식)$/u, '')]) {
      const t = candidate ? findToken(chain, candidate) : undefined;
      // "usdt" or "달러" next to another coin is the unit of the amount, not the thing to trade.
      if (t?.symbol === CASH_SYMBOL) cash = t;
      else if (t) return { token: t };
    }
  }
  return cash ? { token: cash } : { word: words[0] };
}

/** Takes the time of day out of a sentence. Nine in the morning when none is given. */
function timeIn(text: string): { hour: number; minute: number; rest: string } | undefined {
  const ko = /(오전|오후|아침|저녁|밤|새벽|낮)?\s*(\d{1,2})\s*시\s*(?:(\d{1,2})\s*분|(반))?\s*에?/.exec(text);
  const en = ko ? null : (/(?:\bat\s+)?\b(\d{1,2}):(\d{2})\s*(am|pm)?\b/i.exec(text) ?? /\bat\s+(\d{1,2})()\s*(am|pm)?\b/i.exec(text) ?? /\b(\d{1,2})()\s*(am|pm)\b/i.exec(text));
  const found = ko ?? en;
  if (!found) return { hour: 9, minute: 0, rest: text };
  let hour = Number(ko ? ko[2] : en![1]);
  const minute = ko ? (ko[4] ? 30 : Number(ko[3] ?? 0)) : Number(en![2] || 0);
  const half = (ko ? ko[1] : en![3])?.toLowerCase();
  if ((half === 'pm' || half === '오후' || half === '저녁' || half === '낮') && hour < 12) hour += 12;
  // "밤 10시" is 22, "밤 12시" is midnight.
  if (half === '밤') hour = hour === 12 ? 0 : hour >= 6 && hour < 12 ? hour + 12 : hour;
  if ((half === 'am' || half === '오전' || half === '새벽') && hour === 12) hour = 0;
  if (hour > 23 || minute > 59) return undefined;
  return { hour, minute, rest: text.replace(found[0], ' ') };
}

const DAYS: Array<[RegExp, number]> = [
  [/일요일|\bsun(day)?s?\b/i, 0], [/월요일|\bmon(day)?s?\b/i, 1], [/화요일|\btue(s|sday)?s?\b/i, 2], [/수요일|\bwed(nesday)?s?\b/i, 3],
  [/목요일|\bthu(r|rs|rsday)?s?\b/i, 4], [/금요일|\bfri(day)?s?\b/i, 5], [/토요일|\bsat(urday)?s?\b/i, 6],
];

function planTime(text: string): { time: PlanTime; rest: string } | undefined {
  const every = EVERY_MONTH.test(text) ? 'month' : EVERY_WEEK.test(text) ? 'week' : EVERY_DAY.test(text) ? 'day' : undefined;
  if (!every) return undefined;
  const t = timeIn(text);
  if (!t) return undefined;
  let rest = t.rest;
  const time: PlanTime = { every, hour: t.hour, minute: t.minute };
  if (every === 'week') {
    const day = DAYS.find(([re]) => re.test(rest));
    time.weekday = day ? day[1] : 1;
    for (const [re] of DAYS) rest = rest.replace(re, ' ');
  }
  if (every === 'month') {
    const day = /(\d{1,2})\s*일/.exec(rest) ?? /\b(?:on\s+)?(?:the\s+)?(\d{1,2})(?:st|nd|rd|th)\b/i.exec(rest);
    // The 29th and later do not exist in every month.
    time.monthday = Math.min(28, Math.max(1, day ? Number(day[1]) : 1));
    if (day) rest = rest.replace(day[0], ' ');
  }
  return { time, rest: rest.replace(EVERY_MONTH, ' ').replace(EVERY_WEEK, ' ').replace(EVERY_DAY, ' ') };
}

/** "2,5": a decimal comma or two numbers? The bot asks rather than taking the first digit. */
const HALF_NUMBER = /\d,\d/;

/** The one amount of cash named in the sentence. With two different ones it is unclear which is meant. */
function cashIn(text: string): string | undefined {
  const found = wordsOf(text).map((w) => CASH_WORD.exec(w)).filter((m) => m !== null);
  // "10 dollars of pepe" and "$10 pepe" both name ten. A number with its unit beats a bare one.
  const said = found.filter((m) => m[2] || m[0].startsWith('$'));
  const numbers = new Set((said.length ? said : found).map((m) => m[1]));
  return numbers.size === 1 ? [...numbers][0] : undefined;
}

/** `ok` when the coin can be traded; otherwise the answer to give. */
function tradable(token: TokenInfo): Intent | undefined {
  if (token.symbol === CASH_SYMBOL) return { kind: 'unknown', reason: 'cash-token' };
  if (token.swapProviders.length === 0) return { kind: 'unknown', reason: 'not-tradable', word: token.symbol };
  return undefined;
}

function readAlert(chain: ChainSettings, text: string): Intent {
  const { token, word } = tokenIn(chain, text);
  if (!token) return { kind: 'unknown', reason: 'no-token', word };
  if (token.symbol === CASH_SYMBOL) return { kind: 'unknown', reason: 'cash-token' };
  if (HALF_NUMBER.test(text)) return { kind: 'unknown', reason: 'no-amount' };
  const down = DOWN.test(text);
  const when = down ? 'below' : UP.test(text) ? 'above' : undefined;
  const pct = /(\d+(?:\.\d+)?)\s*(%|퍼센트|프로|percent)/i.exec(text);
  if (pct) {
    const n = Number(pct[1]);
    if (!(n > 0) || (down && n >= 100) || !when) return { kind: 'unknown', reason: 'no-amount' };
    return { kind: 'alert', token, pct: n, when };
  }
  const price = wordsOf(text).map((w) => /^\$?(\d+(?:\.\d+)?)(달러|불|usdt|usd|\$)?(?:이|가|에|을|를)?$/i.exec(w)).find(Boolean);
  if (!price || !(Number(price[1]) > 0)) return { kind: 'unknown', reason: 'no-amount' };
  return { kind: 'alert', token, price: Number(price[1]), when };
}

export function parseIntent(chain: ChainSettings, raw: string): Intent {
  // "1,000" is one thousand. Any other comma inside a number is unclear, so the bot asks again.
  const text = raw
    .trim()
    .replace(/^\/(\w+)(@\w+)?/, '$1')
    .replace(/(\d),(?=\d{3}(?!\d))/g, '$1')
    // The number in an index's name is not an amount.
    .replace(/(s&p)\s*500/gi, '$1')
    .replace(/(nasdaq|나스닥)\s*100/gi, '$1')
    // "페페10달러사줘" is three words written as one.
    .replace(/([가-힣])(?=\d)/g, '$1 ')
    .replace(/(달러|불|어치|씩|usdt|%|퍼센트|프로)(?=(?:사|살|팔|매수|매도)(?!람|과))/gi, '$1 ')
    .replace(/다(?=팔)/g, ' 다 ');
  for (const said of [text, text.replace(POLITE, '').trim()]) for (const [re, kind] of SIMPLE) if (re.test(said)) return { kind };

  if (NOT.test(text)) return { kind: 'unknown', reason: 'unclear' };
  if (ALERT.test(text)) return readAlert(chain, text);

  const wantsSell = SELL.test(text);
  const wantsBuy = !wantsSell && BUY.test(text);

  const plan = wantsSell ? undefined : planTime(text);
  if (plan) {
    const { token, word } = tokenIn(chain, plan.rest);
    if (!token) return { kind: 'unknown', reason: 'no-token', word };
    const no = tradable(token);
    if (no) return no;
    const spend = HALF_NUMBER.test(plan.rest) ? undefined : cashIn(plan.rest);
    if (!spend || !(Number(spend) > 0)) return { kind: 'unknown', reason: 'no-amount' };
    return { kind: 'plan', token, spend, ...plan.time };
  }

  if (!wantsBuy && !wantsSell) return { kind: 'unknown', reason: 'unclear' };

  const { token, word } = tokenIn(chain, text);
  if (!token) return word ? { kind: 'unknown', reason: 'no-token', word } : { kind: 'pick', side: wantsBuy ? 'buy' : 'sell' };
  const no = tradable(token);
  if (no) return no;

  if (wantsBuy) {
    if (HALF_NUMBER.test(text)) return { kind: 'unknown', reason: 'no-amount' };
    const spend = cashIn(text);
    return spend && Number(spend) > 0 ? { kind: 'buy', token, spend } : { kind: 'pick', side: 'buy', token };
  }

  const share = shareIn(text);
  return share ? { kind: 'sell', token, fraction: share } : { kind: 'pick', side: 'sell', token };
}

/** "다" is the word "all" only where it stands by itself: "매도합니다" ends the same way and says nothing of how much. */
const ALL = /(전부|전량|모두|(?:^|\s)다(?=\s|$)|\ball\b|everything)/i;
const HALF = /(절반|(?:^|\s)반(?=\s|$|만|팔)|\bhalf\b)/i;

/** How much of a holding is to be sold, from 0 to 1. Nothing when the sentence does not say it clearly. */
function shareIn(text: string): number | undefined {
  const pct = /(\d+(?:\.\d+)?)\s*(%|퍼센트|프로|percent)/i.exec(text);
  const part = pct ? Number(pct[1]) / 100 : HALF.test(text) ? 0.5 : /\bquarter\b/i.test(text) ? 0.25 : undefined;
  if (HALF_NUMBER.test(text)) return undefined;
  if (EXCEPT.test(text)) return part !== undefined && part < 1 ? 1 - part : undefined;
  if (part !== undefined) return part > 0 && part <= 1 ? part : undefined;
  // "10달러어치", "1000개": the bot sells shares of a holding, so with any other number it asks how much.
  const counted = wordsOf(text).some((w) => /^[$+-]?\d/.test(w) && !/^0x/i.test(w));
  return !counted && ALL.test(text) ? 1 : undefined;
}
