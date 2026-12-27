// Turns a typed sentence into what the person wants. No guessing: an order is made only when every
// word of the sentence was understood (see sentence.ts). When a word was not, the bot says what it
// did understand and asks. When a part is missing, it offers buttons for that part, and a typed
// answer to that question is read as one.
import { listed } from './backup.js';
import { type ChainSettings, type TokenInfo, comingAs, isContract, isKnownElsewhere, namesInOneWord, tokenNamed } from './config.js';
import { shortAddress } from './format.js';
import { type CoinAt, unpack } from './pasted.js';
import { type Topic, isAsking, isNoOrder, isQuestion, topicOf, wantsOpinion } from './questions.js';
import { Said } from './said.js';
import { screenOf } from './screen-names.js';
import { reader } from './sentence.js';
import { type Intent, type Question, alert, ask, buy, exit, laterIn, lineIn, plan, sell, severalSteps, sideOf, toldApart } from './wishes.js';

const LONGEST_TEXT = 300;

// ---------- "Tell me when it is there" ----------

const TELL_ME = '^(?:(?:can|could|would) you )?(?:please )?(?:(?:tell|notify|alert|ping|message|text) me|let me know|remind me|i (?:want|would like) to (?:know|hear))';
const WHENEVER = '(?: as soon as| when(?:ever)?| once| if)';
const HERE = '(?: (?:here|there|now|on|to|in|at|anoma ?pay))*';
const IS_LISTED = `(?:ever )?(?:(?:is|are|gets?|becomes?|has been|have been|will be|was|goes)(?: (?:now|finally|also|actually|ever))? (?:listed|added|supported|available|live|tradable|tradeable|buyable|traded|out|here|there|on anoma ?pay)|can (?:now |finally )?be (?:bought|traded))${HERE}`;
const COMES_HERE = '(?:comes?|lands?|arrives?|goes live) (?:to|on|at) anoma ?pay';
/** Of a price, or of money that somebody sends, this may be said as well. So it counts only next to "coin", "token", "stock" or "$". */
const IS_THERE = `(?:is|are|gets?|comes?|becomes?|lands?|arrives?|goes)(?: (?:here|there|live|available|out|in|on|to|now|anoma ?pay|listed|added))*`;
const NO_MORE_WORDS = '(?: (?:please|pls|thanks|thank you))?[.!? ]*$';
const NAME = '[a-z\\d.]{2,42}';
const KIND = '(?:coin|token|stock|share)s?';
const OF_IT = '(?:이|가|은|는|도|을|를)?';
const AT_ANOMAPAY = '(?:(?:여기|anoma ?pay|아노마 ?페이)(?:에|에도|에서|에서도)? ?)';
const IF_IT_COMES = '(?:(?:들어 ?오|나오|올라오|생기|(?:상장|추가|거래|등록|지원|취급) ?(?:되|하)|(?:거래|구매|매수) ?가능(?:해지|하)|(?:살|거래 ?할|구매 ?할) ?수 ?있(?:게 ?되|어지)?)(?:으?면|거든|는 ?대로|자마자)|(?:들어올|나올|올라올|생길|(?:상장|추가|거래) ?될) ?때(?:마다)?)';
const SAY_SO = ' ?(?:(?:좀|바로|꼭|나한테|저한테|제게|나에게|저에게) ?)*(?:알려|말해|얘기해|연락|알림|귀띔|문자|메시지)[가-힣]{0,4}(?: ?(?:줘|줄|주|달라|부탁|받|보내|해|수|있|좋겠|고마|감사)[가-힣]{0,5}){0,4}[.!?~ㅎㅋ ]*$';
const YOU_HAVE = '(?:you|they|anoma ?pay)(?: (?:finally|also|ever))? (?:supports?|ha(?:ve|s)|lists?|adds?|gets?|offers?)';
const I_CAN = '(?:i|we|you|one|people|any(?:one|body)|some(?:one|body)) can (?:finally |also )?';
/** Its name or its contract. */
const WANTED = [
  new RegExp(`${TELL_ME}${WHENEVER} (?:${I_CAN}(?:buy|purchase)|${YOU_HAVE}) (?:the )?\\$?(${NAME})(?: ${KIND})?${HERE}${NO_MORE_WORDS}`, 'i'),
  new RegExp(`${TELL_ME}${WHENEVER} (?:the )?\\$?(${NAME})(?: ${KIND})? (?:${IS_LISTED}|${COMES_HERE})${NO_MORE_WORDS}`, 'i'),
  new RegExp(`${TELL_ME}${WHENEVER} (?:the )?(?:\\$(${NAME})|(${NAME}) ${KIND}) ${IS_THERE}${NO_MORE_WORDS}`, 'i'),
  new RegExp(`^\\$?([가-힣a-z\\d.]{1,42}?)(?:\\s?(?:코인|토큰|주식))?${OF_IT} ?${AT_ANOMAPAY}?${IF_IT_COMES}${SAY_SO}`, 'i'),
];
/** "Tell me when WIF arrives", "when I can get WIF": without a word that calls it a coin, only what is known to be one, or is written like a ticker. "When I can get rich" waits for none. */
const MAYBE = [
  new RegExp(`${TELL_ME}${WHENEVER} (?:the )?(${NAME}) (?:${IS_THERE}|launches|drops)${NO_MORE_WORDS}`, 'i'),
  new RegExp(`${TELL_ME}${WHENEVER} ${I_CAN}(?:get|trade) (?:the )?\\$?(${NAME})(?: ${KIND})?${HERE}${NO_MORE_WORDS}`, 'i'),
];
const NEW_ONES = '(?:meme ?)?(?:coins?|tokens?|stocks?|listings?)';
/** Whichever comes next: "tell me about new coins", "새 코인 나오면 알려줘". */
const ANY_NEW = [
  new RegExp(`${TELL_ME}(?:${WHENEVER}| about| of)(?: (?:there (?:is|are)|anoma ?pay (?:has|adds|lists|gets)|any|an?|some|the|all|every))* new ${NEW_ONES}(?: (?:${IS_THERE}|${IS_LISTED}|(?:on|at) anoma ?pay))?${NO_MORE_WORDS}`, 'i'),
  new RegExp(`^(?:새|새로운|신규|신상|(?:새로|막|갓|방금) ?(?:나온|들어온|나오는|들어오는|상장된)) ?(?:밈 ?)?(?:코인|토큰|종목|주식)${OF_IT} ?${AT_ANOMAPAY}?(?:${IF_IT_COMES}|있으면|소식(?:을|를)?|알림(?:을|를)?)?${SAY_SO}`, 'i'),
  new RegExp(`${TELL_ME}${WHENEVER} (?:(?:an?|any|some|more|other|new) )*(?:${NEW_ONES}|ones?|(?:something|anything)(?: new)?) (?:${IS_LISTED}|${COMES_HERE})${NO_MORE_WORDS}`, 'i'),
  new RegExp(`${TELL_ME}${WHENEVER} there(?:'s| is| are) (?:something|anything) new${HERE}${NO_MORE_WORDS}`, 'i'),
  // Not "들어오면": a coin that comes in is one that somebody sends.
  new RegExp(`^(?:밈 ?(?:코인|토큰)|주식(?: ?토큰)?|코인|토큰|종목)${OF_IT} ?${AT_ANOMAPAY}?(?:나오|올라오|생기|(?:상장|추가) ?(?:되|하))(?:면|거든|는 ?대로|자마자)${SAY_SO}`, 'i'),
  new RegExp(`^(?:새|신규|새로) ?(?:상장|추가)(?:되면|하면|(?:될|할) ?때(?:마다)?| ?소식(?:을|를)?| ?알림(?:을|를)?)?${SAY_SO}`, 'i'),
];
/** Money of one's own, and the end of a trade: of both the bot tells by itself, and the screens that this leads to say so. */
const AS_SOON = '(?:면|거든|는 ?대로|자마자)';
const MONEY = [
  new RegExp(`${TELL_ME}${WHENEVER} (?:my |the |any |a |an )?(?:[$]?\\d[\\d.,]* ?)?(?:money|cash|funds?|deposits?|payments?|transfers?|usdt) (?:arrives?|comes?(?: in)?|lands?|(?:is|are|has|have|gets?)(?: been)? (?:here|there|in|arrived|landed|credited|received|confirmed))(?: (?:at|in|on|to) (?:my |the )?(?:address|account|wallet|anoma ?pay))?${NO_MORE_WORDS}`, 'i'),
  new RegExp(`^(?:내 ?)?(?:돈|현금|자금|입금|송금|usdt|테더|달러)${OF_IT} ?(?:다 ?)?(?:들어 ?오|도착 ?(?:하|되)|입금 ?되|확인 ?되|완료 ?되|되|오)${AS_SOON}${SAY_SO}`, 'i'),
  new RegExp(`^(?:내 ?)?(?:코인|토큰|뭐|뭔가|무엇|누가 ?(?:돈|코인)?)${OF_IT} ?(?:다 ?)?(?:들어 ?오|도착 ?(?:하|되)|입금 ?되|보내)${AS_SOON}${SAY_SO}`, 'i'),
];
const TRADE = [
  new RegExp(`${TELL_ME}${WHENEVER} (?:it|this|that|(?:my |the )?(?:trade|order|buy|sale|purchase|swap|payment|transfer))(?:'?s)? (?:(?:is|has|gets?|goes|went)(?: been)? )?(?:done|finished|completed?|completes|finishes|through|filled|executed|over|sent)${NO_MORE_WORDS}`, 'i'),
  new RegExp(`^(?:내 ?)?(?:거래|주문|구매|판매|매수|매도|이거|이것)${OF_IT} ?(?:다 ?)?(?:끝나|(?:완료|체결|처리) ?되|되)${AS_SOON}${SAY_SO}`, 'i'),
];
/** Anything else that is to be told of when it comes. */
const TO_BE_TOLD = [new RegExp(`${TELL_ME}${WHENEVER} (?:the |my )?`, 'i'), new RegExp(`(?:면|거든|는 ?대로|자마자|때(?:마다)?)${SAY_SO}`)];
/** "Stop telling me of new coins", "새 코인 알림 꺼줘": the list of alerts is the place for that. */
const NO_MORE = /\b(?:don'?t|do not|stop|no more|no longer|never|cancel|delete|remove|disable|unsubscribe|off|not)\b|꺼|끄|껐|그만|취소|지워|지우|삭제|해제|해지|중단|말아|말고|말라|마세|마라|마요|않|싫|필요 ?없|안 ?(?:받|해|알려|보내|줘)/i;
/** What else may come in or be listed, or how somebody wants to trade: no coin can be meant. */
const NO_COIN = /^(?:it|this|that|they|these|those|there|here|my|your|the|an?|any\w*|some\w*|every\w*|all|new|more|again|back|better|money|cash|funds?|deposits?|payments?|transfers?|orders?|trades?|trading|traded|tradable|prices?|fees?|news|support(?:ed|s)?|crypto|coins?|tokens?|stocks?|shares?|memes?|memecoins?|markets?|results?|anoma|anomapay|binance|telegram|airdrops?|refunds?|you|he|she|we|listed|listings?|available|live|out|in|up|down|on|off|added|arrives?|arrived|comes?|came|lands?|landed|bought|buyable|done|finished|ready|possible|open|when|now|soon|later|today|tomorrow|first|next|dips?|bottom|top|low(?:er)?|high(?:er)?|cheap(?:er)?|hidden|\w+ly|(?:밈 ?)?코인|토큰|주식|종목|(?:들어 ?오|나오|생기|끝나|오|되)면)$/i;
/** What somebody waits for: a coin by its name or its contract, or whichever comes next. `else`: something that the bot knows nothing of. */
function wantedIn(chain: ChainSettings, raw: string): { word?: string } | 'money' | 'trade' | 'else' | undefined {
  const text = raw.trim().replace(/\s+/g, ' ');
  if (NO_MORE.test(text)) return undefined;
  if (MONEY.some((re) => re.test(text))) return 'money';
  if (TRADE.some((re) => re.test(text))) return 'trade';
  if (ANY_NEW.some((re) => re.test(text))) return {};
  const maybe = MAYBE.map((re) => re.exec(text)?.[1]).find(Boolean) ?? '';
  const word = WANTED.map((re) => re.exec(text)?.slice(1).find(Boolean)).find(Boolean) ?? (isKnownElsewhere(maybe) || tokenNamed(chain, maybe) || /^[A-Z][A-Z\d]{1,9}$/.test(maybe) ? maybe : undefined);
  // Nor is "leverage" one, or "staking": of these there is something to say.
  if (!word || NO_COIN.test(word) || (!isKnownElsewhere(word) && topicOf(word))) return TO_BE_TOLD.some((re) => re.test(text)) ? 'else' : undefined;
  const isHere = tokenNamed(chain, word) !== undefined;
  // One that is here comes in when somebody sends it, and comes up when its price does.
  if (isHere && /들어 ?[오올]|\b(?:arrives?|lands?)\b(?! (?:to|on|at) anoma)/i.test(text)) return 'money';
  if (isHere && /올라 ?[오올]/.test(text)) return undefined;
  // "결과 나오면 알려줘" may be about anything. A Korean word counts where it is known to be a coin, or is called one.
  return isHere || comingAs(word) !== undefined || new RegExp(`코인|토큰|상장|${AT_ANOMAPAY}`, 'i').test(text) ? { word } : 'else';
}

const leadsTo = (topic: Topic | 'deposit' | 'withdraw'): Intent => (topic === 'deposit' || topic === 'withdraw' ? { kind: topic } : { kind: 'about', topic });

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
  // "새 코인 알려줘" wants to be told. The list as it stands does not say which of them are new.
  if (screen && !(screen.kind === 'tokens' && wantedIn(chain, raw))) return screen;
  const { text: said, coin, lost, stranger } = unpack(chain, raw, coinAt);
  if (lost) return ask('link');
  const text = namesInOneWord(chain, said);
  const wanted = wantedIn(chain, text);
  if (wanted === 'money') return { kind: 'deposit' };
  if (wanted === 'trade') return { kind: 'about', topic: 'time' };
  if (wanted && wanted !== 'else') return { kind: 'want', ...wanted };
  const intent = order(takeApart(chain, text, asked), coin !== undefined);
  if (!isLost(intent)) return intent;
  if (wanted === 'else' && intent.kind === 'unknown') {
    const asks = topicOf(text);
    if (asks) return leadsTo(asks);
    // A verb is no name of a coin: "tell me when the results are out".
    if (!intent.word || NO_COIN.test(intent.word) || /[가-힣](?:면|때|대로)$/.test(intent.word)) return ask('unclear');
  }
  // Of what stands around it, nothing more is needed.
  if (coin) return order(takeApart(chain, coin, asked));
  const trade = intent.kind === 'unknown' && intent.reason === 'no-token';
  if (stranger) return { kind: 'unknown', reason: trade ? 'no-token' : 'address', word: shortAddress(stranger), ...(isContract(stranger) && { contract: stranger }) };
  // "Buy 10 GAS" is an order for a coin that nobody knows here. "Do I pay gas when I buy?" asks.
  const topic = trade && !isQuestion(text) ? undefined : topicOf(text);
  if (topic) return leadsTo(topic);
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
  const says = isNoOrder(raw);
  // "사람들이 페페 많이 사는 거 같던데 10달러만 사줘": whatever others do, this names a coin, a trade and how much. And what somebody sells is their own.
  const orders = says === 'others' && trade && (s.has('sell') || (only && s.has('cash', 'number', 'percent', 'part', 'all', 'count')));
  const topic = (orders ? undefined : says) ?? (odd.length && !request && isQuestion(raw) ? topicOf(raw) : undefined);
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
    if (toldApart(s)) return ask('one-at-a-time');
    if (severalSteps(s)) return ask('one-step');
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
