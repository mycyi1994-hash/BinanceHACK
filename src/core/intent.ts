// Turns a typed sentence into what the person wants. No guessing: an order is made only when every
// word of the sentence was understood (see sentence.ts). When a word was not, the bot says what it
// did understand and asks. When a part is missing, it offers buttons for that part, and a typed
// answer to that question is read as one.
import { listed } from './backup.js';
import { type ChainSettings, type TokenInfo } from './config.js';
import { shortAddress } from './format.js';
import { type CoinAt, unpack } from './pasted.js';
import { isAsking, isNoOrder, isQuestion, topicOf, wantsOpinion } from './questions.js';
import { Said } from './said.js';
import { screenOf } from './screen-names.js';
import { reader } from './sentence.js';
import { type Intent, type Question, alert, ask, buy, exit, laterIn, lineIn, plan, sell, sideOf } from './wishes.js';

const LONGEST_TEXT = 300;

/** For these somebody else may still find out what was meant. */
export const isLost = (i: Intent): boolean => i.kind === 'unknown' && ['no-token', 'word', 'unclear'].includes(i.reason);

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
  const intent = order(takeApart(chain, text, asked), coin !== undefined);
  if (!isLost(intent)) return intent;
  // Of what stands around it, nothing more is needed.
  if (coin) return order(takeApart(chain, coin, asked));
  const trade = intent.kind === 'unknown' && intent.reason === 'no-token';
  if (stranger) return ask(trade ? 'no-token' : 'address', shortAddress(stranger));
  // "Buy 10 GAS" is an order for a coin that nobody knows here. "Do I pay gas when I buy?" asks.
  const topic = trade && !isQuestion(text) ? undefined : topicOf(text);
  if (topic) return topic === 'deposit' || topic === 'withdraw' ? { kind: topic } : { kind: 'about', topic };
  // Nothing but words of the list that the 24 words come from: none of them is said back, for it may be somebody's secret.
  const { words, known } = listed(text);
  return known === words ? ask('unclear') : intent;
}

const readers = new WeakMap<ChainSettings, ReturnType<typeof reader>>();
function takeApart(chain: ChainSettings, raw: string, asked?: Question): Said {
  if (!readers.has(chain)) readers.set(chain, reader(chain));
  return new Said(raw, readers.get(chain)!(raw), asked);
}

/** `pasted`: a coin's address or a link to it stands in the text, and somebody else's words may stand around it. */
const order = (s: Said, pasted = false): Intent => noOrder(s) ?? wanted(s) ?? answerOrName(s, pasted);

const about = (token: TokenInfo): Intent => (token.swapProviders.length ? { kind: 'coin', token } : ask('not-tradable', token.symbol));

/** "테슬라 손절해줘", "페페 익절", "take profit on PEPE": sell it. With a number it is a line to be told of. */
const leaves = (s: Said): boolean =>
  s.has('line') && !!s.only && !s.has('cash', 'number', 'percent', 'alert', 'if') && /(?:손절|익절)매?(?:해|하|할|쳐|치|[\s.!~ㅠㅜ]*$)|\btake (?:some )?profits?\b/i.test(s.raw);

/** "PEPE or FLOKI?", "페페랑 플로키 중에 뭐가 나아": which of them is not for the bot to say. */
const WHICH_OF_THEM = /\b(?:or|vs|versus|better)\b|중에|아니면|나아|나은|나을/i;

/** What must not become an order, although it may name a coin and an amount: a question, a no, several wishes at once, somebody else's money. */
function noOrder(s: Said): Intent | undefined {
  const { raw, only, coins, odd, trade, rhythm, amounts, asked } = s;
  if (wantsOpinion(raw)) return only ? about(only) : { kind: 'about', topic: topicOf(raw) === 'wait' ? 'wait' : 'advice' };
  if (coins.length > 1 && !(amounts || trade || rhythm || s.has('alert')) && WHICH_OF_THEM.test(raw)) return { kind: 'about', topic: 'advice' };
  // "How long does it take to buy PEPE?" names a trade and wants none. "Can you buy 10 PEPE privately?" wants one.
  const request = trade && only && amounts && /^\s*(?:can|could|would|will) you\b|줘|줄/i.test(raw);
  const topic = isNoOrder(raw) ?? (odd.length && !request && isQuestion(raw) ? topicOf(raw) : undefined);
  if (topic === 'deposit') return { kind: 'deposit' };
  if (topic && topic !== 'withdraw') {
    // "Is it safe to buy PEPE?" and "How much does PEPE cost?" are about the coin.
    const price = topic === 'cost' && !amounts && !/fee|gas|slippage|commission|charge|수수료|가스|슬리피지/i.test(raw);
    return only && (price || topic === 'safe') ? about(only) : { kind: 'about', topic };
  }

  if (s.broken && (trade || rhythm || s.has('alert') || asked)) return ask('no-amount');
  if (s.has('off') || (s.has('not') && (trade || coins.length > 0))) {
    if (s.has('alert')) return { kind: 'alerts' };
    if (rhythm || s.has('plan')) return { kind: 'plans' };
    return coins.length > 1 ? ask('one-at-a-time') : { kind: 'cancel', ...(coins[0] && { token: coins[0] }) };
  }
  if (s.has('line') && !leaves(s)) return exit(s) ?? { kind: 'rules' };
  if ((coins.length > 1 && (trade || rhythm || s.has('alert'))) || (s.has('buy') && s.has('sell')) || (trade && s.has('deposit', 'withdraw'))) return ask('one-at-a-time');
  if (s.has('foreign') && (trade || rhythm || s.has('alert') || coins.length > 0 || s.parts.length === 1 || asked)) return ask('only-usdt');
  return undefined;
}

/** What the sentence wants, if it has a wish of its own. */
function wanted(s: Said): Intent | undefined {
  const { raw, parts, coins, odd, trade, rhythm, amounts, level, asked } = s;
  /** "Buy 10", "다 팔아줘" after "How much?": the wish is said once more, and the coin is the one that was asked about. */
  const still = (purpose: Question['purpose']): Question | undefined =>
    asked?.purpose === purpose && !coins.length && s.has('cash', 'number', 'percent', 'part', 'all') ? asked : undefined;

  // "Remind me every day at 9 to buy 5 BNB" is a scheduled buy too. A regular look at a price is not on offer.
  if (rhythm && s.has('alert') && !trade) return ask('time');
  if (rhythm) return plan(s, asked?.purpose === 'plan' && !trade ? asked : still('plan') ?? still('buy'));
  if (s.has('alert') && !(trade && level)) {
    // "Buy 10 PEPE and tell me about BNB" is two wishes.
    if (trade && amounts) return ask('one-at-a-time');
    // "Tell me how much a million PEPE are", "페페 얼마인지 알려줘": now, and not some day.
    if (s.worth && !s.has('cash', 'percent')) return asked?.token && !coins.length ? { kind: 'pick', ...asked } : buy(s);
    if (!coins.length && !odd.length && !amounts) return { kind: 'pick', purpose: 'alert' };
    return s.has('price') && !level && !amounts ? buy(s) : alert(s, still('alert'));
  }
  if ((trade || (coins.length > 0 && amounts)) && s.has('later', 'time', 'oddtime', 'weekday', 'monthday')) return ask('time');
  // "At 9 buy 10 PEPE": the hour. "Buy LINK at 18": the price.
  const [first, next] = parts;
  if (trade && first?.is === 'at' && next && 'n' in next && Number(next.n) <= 24) return ask('time');
  if (trade && level) {
    const line = lineIn(s);
    if ('missing' in line) return line.missing.kind === 'unknown' && line.missing.reason !== 'no-token' ? line.missing : ask('alone');
    const side = sideOf(s);
    const limit = line.found.price !== undefined && !s.has('if', 'up', 'down', 'above', 'below', 'hit');
    // "Sell half at 2x", "at +50%": more than one has paid. "If it rises 20%": from now.
    const ofCost = side === 'sell' && line.found.pct !== undefined && ((s.condition !== undefined && parts[s.condition]?.is === 'at') || /\d ?x\b|\bx\d|\bdoubles\b|[두세네섯열\d] ?배/i.test(raw));
    return { kind: 'when', ...laterIn(s, side, line.used), ...(limit && { limit }), ...line.found, ...(ofCost && { ofCost }) };
  }
  if (leaves(s)) return sell(s);
  if (s.has('plan')) return plan(s);
  if (trade) return sideOf(s) === 'sell' ? sell(s, still('sell')) : buy(s, still('buy'));
  if (s.has('deposit')) return { kind: 'deposit' };
  return s.has('withdraw') ? { kind: 'withdraw' } : undefined;
}

/** What has become of a coin that somebody has: "내 페페 얼마야", "페페 평단", "how is my PEPE doing". */
const OWN = /(?:^|\s)(?:내|제) |평단|물렸|샀(?:지|나|더라)|수익(?! ?(?:날|나|낼|내|볼))|손익|벌었|잃었|\bmy (?!usdt|money|cash|dollars?|funds)|\b(?:did|have|am) i\b/i;
/** What else is asked of a coin. Its price stands on its card, and next to it the way to its chart, where all of this is: "PEPE market cap", "페페 컨트랙트 주소". */
const MORE_OF_IT = /\b(?:contract|address|ca|market ?cap|mcap|liquidity|holders?|volume|supply|news|info|details?|ath|atl|all[- ]time (?:high|low))\b|컨트랙트|계약|주소|시총|시가 ?총액|유동성|홀더|거래량|발행량|뉴스|소식|정보|호재|악재|고점|저점|최고가|최저가|신고가/i;
/** Not said back. */
const RUDE = /[시씨]발|ㅅㅂ|ㅂㅅ|병신|좆|개새|\b(?:fuck\w*|shit\w*|bitch|asshole|wtf)\b/i;
/** "Do you have DOGE?", "도지 있어?": whether a coin is to be had here, and its name as far as it looks like one. */
const NO_NAME = '(?!(?:it|this|that|any\\w+|some\\w+|every\\w+|my|your|the|an?|here|there|help|support|apps?|fees?|refunds?|limits?|charts?|alerts?|news|proof|docs?|kyc|time|questions?|website|discord|twitter)\\b)';
const HAD_HERE = [
  new RegExp(`^(?:do you (?:have|support|list|offer)|(?:have )?you got|got (?:any|some)|can i trade)(?: any| some)? ${NO_NAME}(\\$?[a-z][a-z\\d.]{1,14})(?: (?:coins?|tokens?|stocks?|here|there|too))*$`, 'i'),
  /^(?:is|are) (\$?[a-z][a-z\d.]{1,14}) (?:(?:coins?|tokens?|stocks?) )?(?:available|listed|supported)(?: here)?$/i,
  new RegExp(`^((?:비트|이더|도지|시바|솔라나|리플|트론|에이다|폴리곤|아발란|수이|앱토스|월드|삼성|하이닉스)[가-힣]*?|[가-힣]+?(?:코인|토큰|주식)|${NO_NAME}\\$?[a-z][a-z\\d.]{1,14})(?:은|는|이|가|도)? ?(?:있|없|되|돼|가능)[가-힣]*$`, 'i'),
];

/** The sentence has no wish of its own. So it may answer the question before, or be nothing but the name of a coin. */
function answerOrName(s: Said, pasted: boolean): Intent {
  const { raw, only, coins, named, odd, amounts, level, asked } = s;
  // "Not 20" is no answer yet. The question still stands.
  if (asked && !s.parts.length && /\d/.test(raw)) return { kind: 'pick', ...asked };
  // As an answer, "my PEPE" is the coin that was asked for.
  if (only && !amounts && !s.has('all', 'part', 'count') && OWN.test(raw) && (!asked || s.has('price') || isQuestion(raw))) return { kind: 'balance' };
  // "How much is it?" The question is shown once more, and in it stands what the coin is worth now.
  if (s.worth && asked?.token && !coins.length && !amounts && !odd.length) return { kind: 'pick', ...asked };
  // "What is Tesla?", also when the bot has just asked for a coin.
  if (only && odd.length && (isQuestion(raw) || (!amounts && MORE_OF_IT.test(raw)))) return about(only);
  // "Look at this one!! Up 40% today" is no alert at 40%, and "PEPE $0.0000094 - PEPE / USDT" no amount.
  if (pasted && (odd.length || level)) return ask('unclear');
  const says = coins.length > 0 || s.has('cash', 'number', 'percent', 'part', 'all', 'memes', 'stocks', 'count') || (asked?.purpose === 'plan' && s.has('time', 'weekday', 'monthday')) || (asked?.purpose === 'alert' && s.has('up', 'down', 'above', 'below'));
  if (asked && says && coins.length <= 1) return { buy, sell, plan, alert }[asked.purpose](s, asked);
  if (only) {
    if (level && amounts) return alert(s);
    if (s.has('cash', 'number')) {
      const guess = buy(s);
      return guess.kind === 'buy' ? { kind: 'unsure', guess, odd } : guess;
    }
    if (!odd.length || s.has('price')) return buy(s);
  }
  // A shelf of the list, or an amount with its unit: the coin is asked for.
  if (!odd.length && !coins.length && s.has('memes', 'stocks', 'cash')) return buy(s);
  // "At 10", "limit order": a price to trade at. The bot can only tell when it is there.
  if (s.has('limit') && !coins.length && !amounts) return ask('alone');
  // "USDT", or its address.
  if (named.length > 0 && !coins.length && !amounts && (s.parts.length === 1 || isQuestion(raw))) return ask('cash-token');
  const said = raw.trim().replace(/[?!.~\s]+$/, '');
  const wantsToHave = HAD_HERE.map((re) => re.exec(said)?.[1]).find(Boolean);
  if (wantsToHave && !coins.length && !amounts && !topicOf(raw)) return ask('no-token', wantsToHave);
  if (RUDE.test(raw)) return ask('unclear');
  // "BTC price", "비트 얼마야": there is one name in it, and it stands on no list.
  const names = odd.filter((w) => !isAsking(w));
  if ((s.has('price') || /환율/.test(raw)) && names.length === 1 && !coins.length && !amounts && /^\$?[\p{L}\d]{2,20}$/u.test(names[0]!) && !topicOf(raw)) return /환율|exchange/i.test(raw) ? ask('only-usdt') : ask('no-token', names[0]);
  // One word by itself is a name more often than not. "/stats" is none, and nothing long is said back.
  const [name, another] = odd;
  if (name && !another && /^[^\s/]\S{0,29}$/.test(raw.trim()) && !isAsking(name)) return ask(asked && !asked.token ? 'no-token' : 'word', name);
  return ask('unclear');
}
