// Turns a typed sentence into what the person wants. No guessing: an order is made only when every
// word of the sentence was understood (see sentence.ts). When a word was not, the bot says what it
// did understand and asks. When a part is missing, it offers buttons for that part, and a typed
// answer to that question is read as one.
import { listed } from './backup.js';
import type { Shelf } from './coins.js';
import { type ChainSettings, type TokenInfo, CASH_SYMBOL } from './config.js';
import { shortAddress } from './format.js';
import { type CoinAt, unpack } from './pasted.js';
import { type Topic, isAsking, isNoOrder, isQuestion, topicOf, wantsOpinion } from './questions.js';
import type { Later, PlanTime } from './schedule.js';
import { type Part, reader } from './sentence.js';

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

type Screen = 'balance' | 'eye' | 'deposit' | 'withdraw' | 'rules' | 'alerts' | 'plans' | 'tokens' | 'help' | 'questions' | 'menu' | 'practice' | 'leave' | 'language' | 'forget' | 'thanks' | 'yes' | 'no';
export type Reason = 'no-token' | 'no-amount' | 'not-tradable' | 'cash-token' | 'one-at-a-time' | 'only-usdt' | 'time' | 'alone' | 'word' | 'address' | 'link' | 'unclear';
/** For these somebody else may still find out what was meant. */
export const isLost = (i: Intent): boolean => i.kind === 'unknown' && ['no-token', 'word', 'unclear'].includes(i.reason);

export type Intent =
  | Wish
  | ({ kind: 'pick' } & Question)
  | ({ kind: 'alert' } & Line)
  /** A trade once a price is reached. The bot asks for a yes to it then. `limit`: "at 800" and not "when it is at 800", so a better price will do as well. */
  | ({ kind: 'when'; limit?: true } & Later & Line)
  /** All but `odd` was understood. */
  | { kind: 'unsure'; guess: Wish; odd: string[] }
  | { kind: 'cancel'; token?: TokenInfo }
  | { kind: Screen }
  /** A question about the bot itself. */
  | { kind: 'about'; topic: Topic }
  /** A question about a coin that asks for more than the bot can know. */
  | { kind: 'coin'; token: TokenInfo }
  | { kind: 'unknown'; reason: Reason; word?: string };

const SCREENS: Array<[RegExp, Screen]> = [
  [/^((내\s*)?(잔고|잔액|계좌|지갑|돈|손익|수익률?|보유\s*(코인|종목)|포지션)|(\S+\s+){0,3}얼마나?\s*(있|남|벌|잃|가지고|갖고)\S*|(내\s*)?(잔고|잔액|손익|수익|돈)(은|는|이|가)?\s*얼마\S*|(내\s*)?돈(은|이)?\s*어디\S*(\s*있\S*)?|(what('?s|\s+is)\s+)?((my|open)\s+)*(balance|portfolio|holdings|positions?|wallet|money|profits?|pnl)|where('?s|\s+is|\s+are)\s+my\s+(money|balance|funds|usdt|coins)|what('?s|\s+is)\s+in\s+(my|the)\s+(wallet|account)|is\s+(this|it)\s+(real|pretend|fake)\s+money|((이거|이건|이게|지금)\s*)?(진짜|가짜|실제)\s*돈(이야|이에요|인가요?|입니까|이냐|이죠|이지|맞\S*)|what\s+do\s+i\s+have|(how\s+(much|many)|what)\b.*\bi\s+(have|own|hold))$/, 'balance'],
  [/^(남(이|들이)\s*보는\s*(것|거|걸|나|내\s*모습)|남에게\s*보이는\s*(것|거)|남(의|들)\s*눈(으로\s*보기)?|남|(누가|남(이|들이))\s*((뭐|뭘|무엇을)\s*)?(봐|볼|보)\S*(\s*수\s*있\S*)?|who (can see|sees)\b.*|(how\s+well\s+)?am\s+i(\s+(well|really|still|now))*\s+(hidden|private|anonymous|visible|exposed)(\s+now)?|how\s+(well\s+)?(hidden|private|anonymous)\s+am\s+i(\s+now)?|((나|저)(는|은)?\s*)?((지금|얼마나|잘|제대로)\s*)*(숨|들키|들켰)\S*(\s*있\S*)?|(the\s+)?stranger|strangers?('s)?\s*view|others(\s+see)?|what\s*(do\s*)?(others|strangers)\s*see(\s+of\s+me)?|eye)$/, 'eye'],
  [/^(입금|충전|돈\s*넣기|(돈|입금)\s*어떻게\s*(넣|해|하)\S*|((내|입금|지갑|계좌)\s*)*주소(는|가)?(\s*(뭐|어디)\S*)?|deposit|add\s*(money|funds)|top\s*up|where\s+(do|should|can|must)\s+i\s+(send|transfer)\b.*|((what('?s|\s+is)|where('?s|\s+is))\s+)?((my|the|deposit|wallet)\s+)*address)$/, 'deposit'],
  [/^(출금|인출|송금|보내기|돈\s*빼기|withdraw(al)?|send|send\s*out|send\s*money)$/, 'withdraw'],
  [/^(규칙|((내|하루|오늘|한\s*번)\s*)*(한도|설정)(는|은|가|이|를|을)?(\s*얼마\S*|\s*[\d.,]+\s*(달러|불|usdt)?(으로|로)?(\s*(해|바꿔|올려|내려|설정)\S*(\s*줘\S*)?)?|\s.*(바꿔|바꿀|변경|올려|올릴|높여|내려|낮춰|늘려|줄여)\S*(\s*줘\S*)?)?|rules|(my\s+)?limits?|((daily|day)\s+)?limit\s+(to\s+)?\$?[\d.,]+(\s*(usdt|dollars?))?|(change|raise|lower|increase|reduce|set)\s+(my\s+|the\s+)?((daily|day)\s+)?limits?(\s+(to|at)\s.*)?|max(imum)?\s+(per\s+)?(day|trade|buy)\b.*|daily\s+max(imum)?\b.*|((change|open)\s+(my\s+|the\s+)?)?settings)$/, 'rules'],
  [/^((가격\s*)?(알림|알람)(\s*(추가|설정)(하기)?)?|새\s*알림|(my\s+)?alerts?|price\s*alerts?|(new|add)\s+(an\s+)?alert)$/, 'alerts'],
  [/^(예약|(예약|정기|자동)\s*(매수|구매)|(my\s+)?plans?|schedules?|scheduled\s*buys?)$/, 'plans'],
  [/^(목록|((코인|종목|토큰|주식)\s*)?(코인|종목|토큰|주식|목록)|((뭐|뭘|무엇을)|(무슨|어떤|어느)\s*(코인|종목|토큰|주식)[을를이가은는]?)\s*(살\s*수\s*)?있\S*|가격|시세|(coin|token|stock)?\s*list|tokens|coins|stocks|prices?|(what|which)\s+((coins?|tokens?|stocks?)\s+)?(can\s+(i|you)\s+(buy|sell|trade)|do\s+you\s+(have|trade|support)|are\s+(there|listed|supported)))$/, 'tokens'],
  [/^(도움말|도움|도와\s*(줘요?|주세요)|사용법|어떻게\s*(써|쓰|사용|하|작동|동작)\S*|뭐\s*할\s*수\s*있\S*|고객\s*센터|상담(원|사)?|문의(하기)?|(i\s+need\s+)?help(\s+me)?|support|contact|commands|how\s+do(es)?\s+(this|it|you|the)(\s+bot)?\s+work|how\s+(to|do\s+i|can\s+i)\s+use\s+(this|it|you|the)(\s+bot)?|what\s+can\s+(you|i)\s+do)$/, 'help'],
  [/^((i\s+have\s+)?(a\s+|some\s+|more\s+)?questions?|faqs?|q\s*&\s*a|ask(\s+you)?(\s+(something|a\s+question|questions))?|what\s+can\s+i\s+ask(\s+you)?|자주\s*묻는\s*(것|거)|((자주\s*묻는|다른)\s*)?질문(이|이요|요|들|\s*목록)?(\s*(있|할|하|좀)\S*)?|((뭐|뭘|무엇을|뭐든)\s*(좀\s*)?)?물어\s*(볼|봐)\S*(\s*(게|것|거|수|돼|되)\S*)?(\s*있\S*)?|궁금(해|한)\S*(\s*(게|것|거|점)\S*)?(\s*(있|많)\S*)?)$/, 'questions'],
  [/^(메뉴|더\s*보기|시작|(다시\s*)?처음(으로|부터)?(\s*(다시|시작|할래|하기)\S*)*|다시\s*시작\S*|초기화\S*|홈|메인|뒤로(\s*가기)?|안녕|안녕하세요|하이|헬로우?|ㅎㅇ+|좋은\s*(아침|저녁|하루)\S*|(main\s*)?menu|home|back|start(\s+(over|again|from\s+(scratch|the\s+beginning)))?|restart|reset|begin(\s+again)?|(hi|hello|hey)(\s+(there|bot))?|good\s+(morning|afternoon|evening|night)|gm|gn)$/, 'menu'],
  [/^(연습\s*(그만|끝|끝내기|종료|나가기)(\s*할래|\s*해줘)?|(leave|stop|end|quit|exit)\s+(the\s+)?(practice|demo)|(진짜|실제)\s*(돈|계좌)\S*(\s*할래\S*)?|실전|real\s+(money|account))$/, 'leave'],
  [/^(모의\s*(투자|거래)|paper\s*trad(e|ing)|연습(\s*모드)?(\s*(할래|할게|시작|해볼래|하고\s*싶어)\S*)?|(start\s+)?(the\s+)?(practice|demo)(\s+mode)?|try)$/, 'practice'],
  [/^(언어(\s*(변경|바꾸기|바꿔\s*줘))?|(한국어|한국말|영어|한글)(로)?(\s*(해\s*줘|바꿔\s*줘|변경|말해\s*줘|할래))?|(change\s+)?(the\s+)?language|((switch|change)\s+to\s+|speak\s+|in\s+)?(english|korean))$/, 'language'],
  [/^((회원\s*|계정\s*|계좌\s*)?탈퇴|(내\s*)?(정보|기록|데이터|계정|계좌)\s*(모두|전부|다)?\s*(지우기|지워\s*줘?|삭제)|forget(\s*me)?|(delete|remove|erase|close)\s*(all\s+)?(my\s*)?(data|account|everything|history)|stop\s+watching(\s+(me|my\s+account))?)$/, 'forget'],
  [/^(고마워요?|고맙습니다|고맙다|감사합니다|감사해요|감사|땡큐|ㄱㅅ|ㄳ|수고(했어요?|하셨습니다)?|(thanks?(\s+you)?(\s+(so|very)\s+much|\s+a\s+lot)?|thx|ty)(\s+(bro|man|mate))?)$/, 'thanks'],
  [/^(네+|넵|넹|예|응|ㅇㅇ|ㅇㅋ|오케이|오키|좋아요?|그래요?|맞(아요?|습니다|음)|확인|승인(\s*할게요?|\s*해\s*줘요?)?|해\s*줘요?|yes(\s+please)?|yeah|yep|yup|y|ok(ay)?|sure|(that'?s\s+)?(right|correct)|do\s+it|go(\s+ahead)?|confirm|approved?|👍|👌|✅|🆗)$/, 'yes'],
  [/^(아니요?|아뇨|ㄴㄴ+|노노|(안\s*(해|할래|사|살래)|싫어|(사지|하지)\s*마)(요|세요)?|나중에(\s*할게요?)?|no(\s+thanks?)?|nope|nah|((no|nope|nah),?\s+)?(don'?t|not\s+now|(maybe\s+)?later|forget\s+it|never\s*mind)|nvm|👎|❌)$/, 'no'],
];
/** "Show me my balance", "How do I delete my data?", "잔고 보여줘": the wish is in the middle. */
const POLITE = /^(?:please\s+|i\s+(?:want|need|would\s+like)\s+to\s+|i'd\s+like\s+to\s+|(?:how|where)\s+(?:do|can)\s+i\s+|(?:can|could)\s+(?:i|you)\s+)?(?:(?:show|open|see|check)\s+(?:me\s+)?(?:my\s+|the\s+)?)?|\s*(?:좀\s*)?(?:보여\s*줘|보여\s*주세요|알려\s*줘|알려\s*주세요|열어\s*줘|확인|볼래|please)$/g;
/** "Can you trade for me?" It never does. */
const BY_ITSELF = /자동\s*(매매|거래)|알아서\s*(사|팔|매매|거래|투자)|\b(auto|copy)[- ]?trad(e|es|ing)\b|\b(trade|invest) for me\b/;

/** The parts of this kind. */
type Kind<K extends Part['is'], P = Part> = P extends { is: infer S } ? (K extends S ? P : never) : never;

/** Nobody means an amount as long as this, and a button could not carry it. */
const LONGEST = 16;
/** Nor a smaller share of a holding: a hundredth of a percent. */
export const LEAST_SHARE = 0.0001;
const LONGEST_TEXT = 300;

const ask = (reason: Reason, word?: string): Intent => ({ kind: 'unknown', reason, ...(word && { word }) });

function screenOf(raw: string): Intent | undefined {
  const text = raw.trim().toLowerCase().replace(/^\/(\w+)(@\w+)?/, '$1').replace(/[!?.~\s]+$/, '').replace(/\s+/g, ' ').replace(/[’‘`´]/g, "'");
  if (raw.trim() === '?') return { kind: 'help' };
  if (BY_ITSELF.test(text)) return ask('alone');
  for (const said of [text, text.replace(POLITE, '').trim()]) for (const [re, kind] of SCREENS) if (re.test(said)) return { kind };
  return undefined;
}

const readers = new WeakMap<ChainSettings, ReturnType<typeof reader>>();

/**
 * `asked`: what the bot asked last, if it did. "15" then answers "How much?".
 * `coinAt`: which coin is traded in a pool, for links to its chart.
 */
export function parseIntent(chain: ChainSettings, raw: string, asked?: Question, coinAt?: CoinAt): Intent {
  // An order, a question and the name of a screen are one short sentence. A long text is something else, and is not even looked
  // through: some of the patterns below take seconds for one that was made for it, and the bot would answer nobody meanwhile.
  if (raw.length > LONGEST_TEXT) return ask('unclear');
  const screen = screenOf(raw);
  if (screen) return screen;
  const { text, coin, lost, stranger } = unpack(chain, raw, coinAt);
  if (lost) return ask('link');
  const intent = order(chain, text, asked, coin !== undefined);
  if (!isLost(intent)) return intent;
  // Of what stands around it, nothing more is needed.
  if (coin) return order(chain, coin, asked);
  const trade = intent.kind === 'unknown' && intent.reason === 'no-token';
  if (stranger) return ask(trade ? 'no-token' : 'address', shortAddress(stranger));
  // "Buy 10 GAS" is an order for a coin that nobody knows here. "Do I pay gas when I buy?" asks.
  const topic = trade && !isQuestion(text) ? undefined : topicOf(text);
  if (topic) return topic === 'deposit' || topic === 'withdraw' ? { kind: topic } : { kind: 'about', topic };
  // Nothing but words of the list that the 24 words come from: none of them is said back, for it may be somebody's secret.
  const { words, known } = listed(text);
  return known === words ? ask('unclear') : intent;
}

/** `pasted`: a coin's address or a link to it stands in the text, and somebody else's words may stand around it. */
function order(chain: ChainSettings, raw: string, asked?: Question, pasted = false): Intent {
  if (!readers.has(chain)) readers.set(chain, reader(chain));
  const { parts, broken } = readers.get(chain)!(raw);

  const has = (...signs: Part['is'][]) => parts.some((p) => signs.includes(p.is));
  const every = <K extends Part['is']>(is: K) => parts.filter((p) => p.is === is) as Array<Kind<K>>;
  const named = every('coin').map((p) => p.token);
  const coins = [...new Set(named)].filter((t) => t.symbol !== CASH_SYMBOL);
  /** The coin, if there is one and no other. */
  const only = coins.length === 1 ? coins[0] : undefined;
  const odd = every('odd').map((p) => p.text);
  const values = (is: 'cash' | 'number' | 'percent') => [...new Set(every(is).map((p) => Number(p.n)))];
  const trade = has('buy', 'sell', 'swap');
  const rhythm = has('every');
  /** Where the words that make a condition of the sentence begin: "if", "above", "at 800". */
  const [condition] = [['if'], ['up', 'down', 'above', 'below', 'hit'], ['at']]
    .map((signs) => parts.findIndex((p, i) => signs.includes(p.is) && (p.is !== 'at' || priced(i))))
    .filter((i) => i >= 0);
  /** "At 800", "800에", "sell at +50%": a number belongs to this word, and it is no share of what is there. "Buy 10 and alert me at +5%" is two wishes. */
  function priced(i: number): boolean {
    const by = parts[korean(i) ? i - 1 : i + 1];
    return by?.is === 'cash' || by?.is === 'number' || (by?.is === 'percent' && by.sign !== '' && !has('alert'));
  }
  function korean(i: number): boolean {
    const part = parts[i];
    return !!part && 'text' in part && /[가-힣]/.test(part.text);
  }
  const level = condition !== undefined || has('limit');
  const about = (token: TokenInfo): Intent => (token.swapProviders.length ? { kind: 'coin', token } : ask('not-tradable', token.symbol));

  // ---------- what must not become an order ----------

  const amounts = has('cash', 'number', 'percent');
  if (wantsOpinion(raw)) return only ? about(only) : { kind: 'about', topic: topicOf(raw) === 'wait' ? 'wait' : 'advice' };
  // "How long does it take to buy PEPE?" names a trade and wants none. "Can you buy 10 PEPE privately?" wants one.
  const request = trade && only && amounts && /^\s*(?:can|could|would|will) you\b|줘|줄/i.test(raw);
  const topic = isNoOrder(raw) ?? (odd.length && !request && isQuestion(raw) ? topicOf(raw) : undefined);
  if (topic === 'deposit') return { kind: 'deposit' };
  if (topic && topic !== 'withdraw') {
    // "Is it safe to buy PEPE?" and "How much does PEPE cost?" are about the coin.
    const price = topic === 'cost' && !amounts && !/fee|gas|slippage|commission|charge|수수료|가스|슬리피지/i.test(raw);
    return only && (price || topic === 'safe') ? about(only) : { kind: 'about', topic };
  }

  if (broken && (trade || rhythm || has('alert') || asked)) return ask('no-amount');
  if (has('off') || (has('not') && (trade || coins.length > 0))) {
    if (has('alert')) return { kind: 'alerts' };
    if (rhythm || has('plan')) return { kind: 'plans' };
    return coins.length > 1 ? ask('one-at-a-time') : { kind: 'cancel', ...(coins[0] && { token: coins[0] }) };
  }
  /** "테슬라 손절해줘", "페페 익절", "take profit on PEPE": sell it. With a number it is a line to be told of. */
  const leaving = has('line') && only && !has('cash', 'number', 'percent', 'alert', 'if') && /(?:손절|익절)매?(?:해|하|할|쳐|치|[\s.!~ㅠㅜ]*$)|\btake (?:some )?profits?\b/i.test(raw);
  if (has('line') && !leaving) return exit() ?? { kind: 'rules' };
  if ((coins.length > 1 && (trade || rhythm || has('alert'))) || (has('buy') && has('sell')) || (trade && has('deposit', 'withdraw'))) return ask('one-at-a-time');
  if (has('foreign') && (trade || rhythm || has('alert') || coins.length > 0 || parts.length === 1 || asked)) return ask('only-usdt');

  // ---------- the parts of an order ----------

  const negative = parts.some((p) => 'sign' in p && p.sign === '-');
  /** Which coin, or what to say when there is none that can be traded. The question before may have named it. */
  const coin = (known?: TokenInfo): { token?: TokenInfo; no?: Intent } => {
    const token = coins[0] ?? (odd.length ? undefined : known);
    // "How do I buy?" names none.
    const names = odd.filter((w) => !isAsking(w));
    // The longest unknown word is the likeliest name: "that shiny dogecoin".
    if (!token) return names.length ? { no: ask('no-token', names.reduce((a, b) => (b.length > a.length ? b : a))) } : has('swap') || !named.length ? {} : { no: ask('cash-token') };
    return token.swapProviders.length ? { token } : { no: ask('not-tradable', token.symbol) };
  };
  /** The one amount of money that was named. A number with a unit beats a bare one, but then something is left over. */
  const amount = (): { spend?: string; sure: boolean } => {
    const [cash, numbers] = [values('cash'), values('number')];
    const [n = 0, more] = cash.length ? cash : numbers;
    // "Buy 0.5 BNB" may well mean half a BNB. As an answer to "How much?" 0.5 is money.
    const isMoney = cash.length > 0 || n >= 1 || (asked && !trade);
    const said = every(cash.length ? 'cash' : 'number')[0]?.n ?? '';
    if (!n || more !== undefined || !isMoney || said.length > LONGEST || negative || has('percent', 'part', 'all', 'except', 'count')) return { sure: false };
    return { spend: said, sure: cash.length + numbers.length === 1 };
  };
  /** The share of a holding, from 0 to 1. The bot sells shares, so any other number is a question. */
  const share = (): number | undefined => {
    const shares = [...new Set([...values('percent').map((n) => n / 100), ...every('part').map((p) => p.n), ...(asked?.purpose === 'sell' && !trade && !coins.length ? values('number').map((n) => n / 100) : [])])];
    if (negative || has('cash', 'count') || (has('number') && (trade || coins.length > 0 || asked?.purpose !== 'sell'))) return undefined;
    // "Half of half" is neither.
    if (every('percent').length + every('part').length > 1) return undefined;
    if (has('all') && !has('except')) return shares.every((n) => n === 1) ? 1 : undefined;
    const [said = 0, more] = shares;
    const part = has('except') && said > 0 ? 1 - said : said;
    return more === undefined && part >= LEAST_SHARE && part <= 1 ? part : undefined;
  };
  const sureOf = (guess: Wish, sure: boolean): Intent => (odd.length || !sure ? { kind: 'unsure', guess, odd } : guess);

  /** The one number of coins that was named. */
  function howMany(): number | undefined {
    const [n = 0, more] = [...every('count').map((c) => c.n ?? 0), ...values('number')];
    return !has('cash') && more === undefined && !negative && n > 0 && n < 1e15 ? n : undefined;
  }

  function buy(known?: Question): Intent {
    const { spend = trade ? undefined : known?.spend, sure } = amount();
    const { token, no } = coin(known?.token);
    // "Buy 10 USDT": they have named the money, and what it is to buy can be asked.
    if (no && !(spend && no.kind === 'unknown' && no.reason === 'cash-token')) return no;
    if (!token) return { kind: 'pick', purpose: 'buy', ...(spend && { spend }), ...(has('memes') ? { shelf: 'meme' as const } : has('stocks') ? { shelf: 'stock' as const } : {}) };
    const many = spend ? undefined : howMany();
    const bare = trade && coins.length > 0 && !has('cash');
    // "What for 25?" "PEPE, half": what is left over was meant for something.
    return spend ? sureOf({ kind: 'buy', token, spend, ...(bare && { bare }) }, sure || (known?.spend === spend && !has('cash', 'number', 'percent', 'part', 'all', 'except', 'count'))) : { kind: 'pick', purpose: 'buy', token, ...(many && { many }) };
  }

  function sell(known?: Question): Intent {
    const fraction = share() ?? (trade || has('cash', 'number', 'percent', 'part', 'count') ? undefined : known?.fraction);
    // "Everything except PEPE" is several orders.
    if (has('except') && !has('percent', 'part', 'cash', 'number', 'count')) return ask('one-at-a-time');
    const { token, no } = coin(known?.token);
    if (no) return no;
    const [worth = 0, more] = values('cash');
    const [many, brings] = fraction || !token || has('percent', 'part', 'all') ? [] : [howMany(), more === undefined && !has('number', 'count') && !negative && worth < 1e15 ? worth : undefined];
    if (!token || !fraction) return { kind: 'pick', purpose: 'sell', ...(token && { token }), ...(fraction && { fraction }), ...(many && { many }), ...(brings && { worth: brings }) };
    return sureOf({ kind: 'sell', token, fraction }, true);
  }

  /** "Swap 10 USDT to PEPE", "페페 전부 USDT로 바꿔줘": what stands last is what they want to have. */
  function side(): 'buy' | 'sell' {
    if (!has('swap')) return has('sell') ? 'sell' : 'buy';
    // "페페로 10달러 바꿔줘": what they want to have is marked.
    const wanted = parts.find((p, i): p is Kind<'coin'> => p.is === 'coin' && parts[i + 1]?.is === 'to' && korean(i + 1));
    if (wanted) return wanted.token.symbol === CASH_SYMBOL ? 'sell' : 'buy';
    // "Swap back to USDT", "convert everything to cash": which coin is asked.
    if (named.length && !coins.length && parts.some((p, i) => p.is === 'coin' && parts[i - 1]?.is === 'to')) return 'sell';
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

  /** The price or the move that is waited for. In a sentence with an "if", the number that belongs to it: `used` is its place. */
  function line(known?: Question): { found: Line; used?: number } | { missing: Intent } {
    const { token, no } = coin(known?.token);
    if (no) return { missing: no };
    const again = { missing: { kind: 'pick', purpose: 'alert', ...(token && { token }) } as const };
    if (!token) return again;
    const numbers = parts.flatMap((p, i) => (p.is === 'cash' || p.is === 'number' || p.is === 'percent' ? [{ ...p, i }] : []));
    // "비앤비 800달러 되면 10달러 사줘", "when LINK hits 20 buy 10": before a Korean "if", behind an English one.
    const [near, second] = condition === undefined || !trade ? numbers : korean(condition) ? numbers.filter((p) => p.i < condition).slice(-1) : numbers.filter((p) => p.i > condition).slice(0, 1);
    const down = has('down', 'below') || near?.sign === '-';
    const up = has('up', 'above') || near?.sign === '+';
    const when = down ? 'below' : up ? 'above' : undefined;
    // "Up", "내리면", after "10%: up or down?"
    if (!near && known?.pct && when && !(up && down) && !odd.length) return { found: { token, pct: known.pct, when } };
    const n = Number(near?.n);
    if (!near || second || !(n > 0) || (up && down)) return again;
    const used = near.i;
    const rest = odd.length ? { odd } : {};
    if (near.is === 'percent' && !when && !odd.length) return n < 100 ? { missing: { ...again.missing, pct: n } } : { found: { token, pct: n, when: 'above' }, used };
    if (near.is === 'percent') return when && !(down && n >= 100) ? { found: { token, pct: n, when, ...rest }, used } : again;
    const move = (has('by') || near.sign !== '' || has('up', 'down')) && !has('above', 'below', 'hit', 'to', 'at');
    return { found: { token, price: n, ...(when && { when }), ...(move && { move }), ...rest }, used };
  }
  const alert = (known?: Question): Intent => {
    const read = line(known);
    return 'missing' in read ? read.missing : { kind: 'alert', ...read.found };
  };

  /** What else a sentence with a condition says: for how much, or how much of it. `used`: where the number of the condition stands. Where the rest is not plain, it is left open. */
  function later(side: Later['side'], used?: number): Later {
    const [said, more] = parts.filter((p, i) => i !== used && ['cash', 'number', 'percent', 'part', 'all', 'count', 'except'].includes(p.is));
    if (!said || more || ('sign' in said && said.sign)) return { side };
    const n = 'n' in said ? Number(said.n) : NaN;
    if (side === 'buy') return (said.is === 'cash' || said.is === 'number') && n > 0 && said.n.length <= LONGEST ? { side, amount: n } : { side };
    const share = said.is === 'all' ? 100 : said.is === 'part' ? n * 100 : said.is === 'percent' ? n : 0;
    return share >= 100 * LEAST_SHARE && share <= 100 ? { side, share } : { side };
  }

  /** "페페 -20% 손절", "take profit on PEPE at 50%": all of it is to be sold there. A loss and a profit are told from what one has paid. */
  function exit(): Intent | undefined {
    const [token, other] = coins;
    const [pct, more] = values('percent');
    const when = /손절|스탑|\b(?:stop|loss)\b/i.test(raw) ? 'below' : 'above';
    if (!token || other || odd.length || !pct || more || (when === 'below' && pct >= 100) || has('cash', 'number', 'part', 'count', 'except')) return undefined;
    return token.swapProviders.length ? { kind: 'when', side: 'sell', share: 100, token, pct, when, ofCost: true } : ask('not-tradable', token.symbol);
  }

  /** "Buy 10", "다 팔아줘" after "How much?": the wish is said once more, and the coin is the one that was asked about. */
  const still = (purpose: Question['purpose']): Question | undefined =>
    asked?.purpose === purpose && !coins.length && has('cash', 'number', 'percent', 'part', 'all') ? asked : undefined;

  // ---------- what is wanted ----------

  // "Remind me every day at 9 to buy 5 BNB" is a scheduled buy too. A regular look at a price is not on offer.
  if (rhythm && has('alert') && !trade) return ask('time');
  if (rhythm) return plan(asked?.purpose === 'plan' && !trade ? asked : still('plan') ?? still('buy'));
  if (has('alert') && !(trade && level)) {
    // "Buy 10 PEPE and tell me about BNB" is two wishes.
    if (trade && amounts) return ask('one-at-a-time');
    if (!coins.length && !odd.length && !amounts) return { kind: 'pick', purpose: 'alert' };
    return has('price') && !level && !amounts ? buy() : alert(still('alert'));
  }
  if ((trade || (coins.length > 0 && amounts)) && has('later', 'time', 'oddtime', 'weekday', 'monthday')) return ask('time');
  // "At 9 buy 10 PEPE": the hour. "Buy LINK at 18": the price.
  const [first, next] = parts;
  if (trade && first?.is === 'at' && next && 'n' in next && Number(next.n) <= 24) return ask('time');
  if (trade && level) {
    const read = line();
    if ('found' in read) {
      const limit = read.found.price !== undefined && !has('if', 'up', 'down', 'above', 'below', 'hit');
      // "Sell half at 2x", "at +50%": more than one has paid. "If it rises 20%": from now.
      const ofCost = side() === 'sell' && read.found.pct !== undefined && ((condition !== undefined && parts[condition]?.is === 'at') || /\d ?x\b|\bx\d|\bdoubles\b|[두세네섯열\d] ?배/i.test(raw));
      return { kind: 'when', ...later(side(), read.used), ...(limit && { limit }), ...read.found, ...(ofCost && { ofCost }) };
    }
    return read.missing.kind === 'unknown' && read.missing.reason !== 'no-token' ? read.missing : ask('alone');
  }
  if (leaving) return sell();
  if (has('plan')) return plan();
  if (trade) return side() === 'sell' ? sell(still('sell')) : buy(still('buy'));
  if (has('deposit')) return { kind: 'deposit' };
  if (has('withdraw')) return { kind: 'withdraw' };

  // ---------- no wish of its own: an answer to the question before, or a coin's name ----------

  // "What is Tesla?", also when the bot has just asked for a coin.
  if (only && odd.length && isQuestion(raw)) return about(only);
  // "Look at this one!! Up 40% today" is no alert at 40%, and "PEPE $0.0000094 - PEPE / USDT" no amount.
  if (pasted && (odd.length || level)) return ask('unclear');
  const says = coins.length > 0 || has('cash', 'number', 'percent', 'part', 'all', 'memes', 'stocks', 'count') || (asked?.purpose === 'plan' && has('time', 'weekday', 'monthday')) || (asked?.pct !== undefined && has('up', 'down', 'above', 'below'));
  if (asked && says && coins.length <= 1) {
    return { buy, sell, plan, alert }[asked.purpose](asked);
  }
  if (only) {
    if (level && amounts) return alert();
    if (has('cash', 'number')) {
      const guess = buy();
      return guess.kind === 'buy' ? { kind: 'unsure', guess, odd } : guess;
    }
    if (!odd.length || has('price')) return buy();
  }
  // A shelf of the list, or an amount with its unit: the coin is asked for.
  if (!odd.length && !coins.length && has('memes', 'stocks', 'cash')) return buy();
  // "At 10", "limit order": a price to trade at. The bot can only tell when it is there.
  if (has('limit') && !coins.length && !amounts) return ask('alone');
  // "USDT", or its address.
  if (named.length > 0 && !coins.length && !amounts && (parts.length === 1 || isQuestion(raw))) return ask('cash-token');
  // One word by itself is a name more often than not. "/stats" is none, and nothing long is said back.
  const [name, another] = odd;
  if (name && !another && /^[^\s/]\S{0,29}$/.test(raw.trim()) && !isAsking(name)) return ask(asked && !asked.token ? 'no-token' : 'word', name);
  return ask('unclear');
}
