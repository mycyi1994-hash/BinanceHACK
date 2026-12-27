// Takes a typed sentence apart, in English or in Korean. Every word either has a meaning here or
// ends up as `odd`. intent.ts makes an order only of a sentence without odd words, so a word the bot
// does not know is never passed over in silence, whatever it was meant to say.
import { type ChainSettings, type TokenInfo, CASH_SYMBOL, findNewToken, findToken } from './config.js';
import { MOST } from './hiding.js';
import type { Every } from './schedule.js';

/** What a word stands for when it is no amount, no coin and no time. */
type Sign =
  | 'buy' | 'sell' | 'swap' | 'alert' | 'price' | 'deposit' | 'withdraw' | 'line'
  /** Regularly, without saying how often. */
  | 'plan'
  | 'not' | 'off' | 'if'
  // `up` and `down` are moves, `above` and `below` are levels, `hit` is a level from either side.
  | 'up' | 'down' | 'above' | 'below' | 'hit' | 'to' | 'by' | 'at' | 'limit'
  | 'all' | 'except'
  /** Money that is not dollars. Orders are in USDT. */
  | 'foreign'
  /** Once, some other day. And a rhythm other than every day, week or month. */
  | 'later' | 'oddtime'
  | 'memes' | 'stocks';

type Half = 'am' | 'pm' | 'morning' | 'noon' | 'afternoon' | 'evening' | 'night' | 'midnight' | 'dawn' | 'day';

export type Part =
  | { is: Sign; text: string }
  | { is: 'odd'; text: string }
  | { is: 'coin'; token: TokenInfo }
  /** "Two shares", "0.1개". Orders are in USDT, so it is told what so many cost. */
  | { is: 'count'; text: string; n?: number }
  /** `cash` names its unit ("10 USDT", "$10"), `number` does not. */
  | { is: 'cash' | 'number' | 'percent'; n: string; sign: '' | '+' | '-' }
  /** Half, a third: the share of a whole. */
  | { is: 'part'; n: number }
  | { is: 'every'; every: Every }
  | { is: 'time'; hour: number; minute: number }
  | { is: 'weekday' | 'monthday'; n: number };

/** What the first pass leaves for the second to put together. */
type Raw = Part | { is: 'clock'; hour: number; minute: number } | { is: 'half'; half: Half };

// ---------- the words ----------

const list = (words: string) => words.split(/\s+/);
const table = <T>(rows: Array<[T, string]>) => new Map(rows.flatMap(([what, words]) => list(words).map((w): [string, T] => [w, what])));

const ENGLISH = table<Sign | 'filler'>([
  ['buy', 'buy buying get getting grab purchase ape invest spend put throw'],
  ['sell', 'sell selling dump unload liquidate close exit'],
  ['swap', 'swap convert exchange trade turn switch'],
  ['alert', 'alert alerts notify ping remind watch warn inform'],
  ['price', 'price prices quote chart charts'],
  ['deposit', 'deposit'],
  ['withdraw', 'withdraw send transfer'],
  ['plan', 'schedule scheduled recurring regularly regular auto automatic automatically dca'],
  ['not', 'dont cannot not never'],
  ['off', 'cancel stop delete remove undo abort clear off nevermind'],
  ['if', 'if when once whenever after until till unless'],
  ['up', 'up rise rises rising rose risen gain gains gained climb climbs climbed jump jumps jumped pump pumps pumped increase increases increased'],
  ['down', 'down drop drops dropping dropped fall falls falling fell fallen lose loses lost crash crashes crashed dips dipped dumps decrease decreases decreased'],
  ['above', 'above over exceed exceeds higher'],
  ['below', 'below under beneath lower'],
  ['hit', 'hit hits reach reaches reached touch touches gets becomes equals cross crosses costs moves moved'],
  ['limit', 'limit'],
  ['to', 'to'],
  ['by', 'by'],
  ['at', 'at'],
  ['all', 'all everything entire whole max'],
  ['except', 'but except keep keeping leave leaving'],
  ['foreign', 'won krw eur euro euros gbp pound pounds jpy yen cny yuan € £ ¥ ₩'],
  ['later', 'tomorrow tonight later soon next'],
  ['oddtime', 'hour hours minute minutes day days week weeks month months year years weekday weekdays weekend weekends biweekly hourly yearly twice every each last'],
  ['memes', 'meme memes memecoin memecoins'],
  ['stocks', 'stock stocks equity equities'],
  [
    'filler',
    `of for worth with into in my mine me the a an please pls plz on some and i i'd i'll i'm i've im want wanna would like can could may will do or you u we us our let's lets go goes going gone went gonna
     ahead just now right away today immediately asap quickly quick fast hey hi hello yo ok okay yes yeah yep sure thanks thank thx ty bot sir this that it its it's is be are amount order
     place make do give gimme from using use via coin coins token tokens share shares etf etfs usd usdt dollar dollars buck bucks $ current currently market holding holdings position have has hold own got more
     another again only exactly about around extra back value then rest bag bags stack balance wallet account funds money am`,
  ],
]);

// Letters that stand alone, such as those of a typed laugh, come out of the tidying as U+11xx.
/** Endings that turn a Korean noun into "do it": 매수해줘, 매도합니다, 취소할게요. */
const DO = '(?:해|해요|해줘|해줘요|해줘여|해주세여|해줘라|해주세요|해주십시오|해주라|해줄래|해줄래요|해주실래요|해주시겠어요|해라|하자|하고|하기|하라고|할게|할게요|할께|할래|할래요|할까|할까요|합니다|하겠습니다|하려고|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|좀|요)?';
/** Endings that ask for it as a favour: 사줘, 팔아주세요. */
const GIVE = '(?:줘|줘요|줘여|줘용|주세여|주세용|주셈|줘라|주세요|주십시오|주라|주라고|줄래|줄래요|주실래요|주시겠어요|줄게|줄게요|주실|주면|주시면|주고|줄)';
/** What may stand behind a Korean noun without changing what is meant. */
const PARTICLE = /(?:으로|이랑|에서|까지|부터|을|를|은|는|이|가|도|만|로|의|에|랑|하고|과|와|나|요)$/u;

const KOREAN: Array<[Sign[] | 'filler', RegExp]> = [
  [['buy'], new RegExp(`^(?:사(?:${GIVE}|자|자고|라|라고|봐|봐요|보자|볼게|볼래|볼까|요|죠|고|기|게|다|다줘|면|려고|려고요|두자|둬|놔|놔줘|놓자|는)?|살(?:래|래요|게|게요|께|께요|까|까요|거야|거예요|겁니다)?|삽니다|산다|사겠습니다|사(?:셈|쥬|십시오)|(?:매수|구매|구입|추매|추가매수)${DO}|담아${GIVE}?|담자|담을래)$`)],
  [['sell'], new RegExp(`^(?:팔(?:아(?:${GIVE}|라|라고|요|봐|버려|버리자|치워|치우자)?|자|래|래요|게|게요|께|고|기|다|면|려고|려고요|까|까요|거야|거예요|겁니다|겠습니다)|팝니다|판다|파는|팔(?:셈|쥬|십시오)|털(?:어(?:${GIVE}|버려|버리자)?|자)|(?:매도|판매|처분|청산|현금화|정리)${DO}|던져|던지자)$`)],
  [['swap'], new RegExp(`^(?:바꿔${GIVE}?|바꾸(?:자|고|기)|바꿀(?:래|게|까)요?|(?:환전|교환|스왑)${DO})$`)],
  [['alert'], new RegExp(`^(?:알려(?:${GIVE}|라|요)?|(?:알림|알람)(?:을|이|도)?${DO}|울려${GIVE}?|말해${GIVE}?|얘기해${GIVE}?|연락${DO})$`)],
  [['price'], /^(?:(?:가격|시세|값|차트)(?:은|는|이|가|을|를|도)?|얼마(?:야|예요|에요|인가요?|인지|인데|인데요|임|니|냐|지|죠|나|쯤|정도)?|얼만(?:지|데|데요|가|가요)?)$/],
  [['deposit'], new RegExp(`^(?:입금|충전)${DO}$`)],
  [['withdraw'], new RegExp(`^(?:(?:출금|인출|송금|전송)${DO}|보내(?:${GIVE}|기|자|고)?|빼${GIVE})$`)],
  [['line'], new RegExp(`^(?:(?:손절|익절|손절매|스탑로스)(?:선|가)?(?:을|를)?${DO})$`)],
  [['plan'], new RegExp(`^(?:정기|정기적으로|자동|자동으로|꾸준히|예약${DO})$`)],
  [['off'], new RegExp(`^(?:(?:취소|중지|중단|해제|삭제)${DO}|그만(?:해|둬|두자|하자|할래)?|지워${GIVE}?|지우(?:기|자)|꺼${GIVE}?|끄(?:기|자|고)|없애${GIVE}?|멈춰${GIVE}?|됐어|됐어요|관둬|관두자)$`)],
  // "사지 마", "안 사". Not 말고 or 아니: "그거 말고 페페 사줘" does ask for PEPE.
  [['not'], new RegExp(`^(?:안|안(?:돼|되|될|사|살|팔)[가-힣]*|\u1102+|못|싫(?:어|어요|다|은데|은데요|습니다)|마|마라|마요|마세요|말자|말래|말아${GIVE}?|않(?:아|을래|을게|고)|(?:사|팔)지(?:마|마라|마요|마세요|말고|말자|말아|않아|않을래)?)$`)],
  [['up', 'if'], /^(?:오르면|오르거든|오를때|올라가면|올라오면|올랐으면|올랐을때|상승하면|상승시|상승했을때|뛰면|뛰었을때|급등하면|폭등하면|떡상하면|높아지면|높으면|비싸지면|비싸면)$/],
  [['up'], /^(?:오르|오를|오르거나|올라|올라갈|올라가거나|상승|상승할|급등)$/],
  [['above', 'if'], /^(?:넘으면|넘어가면|넘어서면|넘기면|넘을때|넘었을때|이상이면|이상되면|이상일때|초과하면|초과면|초과시|돌파하면|돌파시|돌파했을때|뚫으면|뚫리면|뚫었을때|위면|위로가면|위일때)$/],
  [['above'], /^(?:이상|이상으로|초과|위|위로|돌파|넘을|넘어|넘게|넘어갈)$/],
  [['down', 'if'], /^(?:내리면|내리거든|내릴때|내렸을때|내려가면|내려오면|떨어지면|떨어질때|떨어졌을때|하락하면|하락시|하락했을때|빠지면|빠졌을때|급락하면|폭락하면|떡락하면|낮아지면|낮으면|싸지면|싸면)$/],
  [['down'], /^(?:내리|내릴|내리거나|내려|내려갈|떨어|떨어질|떨어져|떨어지거나|하락|하락할|급락)$/],
  [['below', 'if'], /^(?:이하면|이하이면|이하로가면|이하일때|미만이면|미만일때|아래면|아래로가면|아래일때|밑이면|밑일때|밑돌면|깨지면|깨면|깨졌을때)$/],
  [['below'], /^(?:이하|이하로|미만|미만으로|아래|아래로|밑|밑으로)$/],
  [['hit', 'if'], /^(?:되면|되거든|될때|됐을때|되었을때|가면|오면|닿으면|닿았을때|도달하면|도달시|도달했을때|움직이면|변하면|찍으면|찍을때|찍었을때|이면|일때|뜨면)$/],
  [['hit'], /^(?:될|도달|도달할|찍을)$/],
  [['limit'], /^(?:지정가|지정가로)$/],
  [['if'], /^(?:때|때에|때마다|경우|경우에)$/],
  [['all'], /^(?:전부|전부다|다|전량|모두|모두다|몽땅|싹|싹다|전체|죄다|최대|최대한|최대로)(?:를|을|요)?$/],
  [['except'], /^(?:남기고|남겨|남겨두고|남겨놓고|빼고|제외|제외하고|제외한|놔두고)$/],
  [['foreign'], /^(?:원|원어치|만원|만원어치|천원|유로|엔|위안|파운드)$/],
  [['later'], /^(?:내일|모레|글피|이따|이따가|나중|나중에|다음|다음주|다음주에|다음달|다음달에|다음에|곧)$/],
  [['oddtime'], /^(?:매시간|매시|격주|격일|격월|매년|평일|평일에|주말|주말에|마다|말일|월말|월초|시간|하루|일주일)$/],
  [['memes'], /^(?:밈|밈코인|밈코인을|밈코인도)$/],
  [['stocks'], /^(?:주식|주식을|주식도)$/],
  // "만약" only announces the "-면" that follows, and what is waited for stands before that one.
  [
    'filler',
    /^(?:만약|만약에|만일|어치(?:만|를|씩)?|씩|치|좀|조금|조금만|약간|살짝|코인|코인을|토큰|종목|etf[를을은는도]|지금|바로|당장|그냥|일단|오늘|제발|빨리|얼른|어서|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|해|해줘|해줘요|해주세요|해줄래|해줄래요|해라|하자|할게|할게요|할래|할래요|합니다|하고|하기|하는|싶어|싶다|싶어요|싶은데|싶은데요|싶습니다|줘|줘요|주세요|줄래|줄래요|주라|주실래요|내|제|내가|제가|나|나는|저|저는|나의|저의|네|넵|예|응|어|음|야|봇|봇아|저기|저기요|혹시|한번|한번만|한|번|만큼|정도|정도만|쯤|더|가진|가진거|가진것|가지고|가지고있는|있는|보유|보유한|보유중인|갖고|거|것|걸|그거|이거|걸로|으로|로|을|를|은|는|이|가|도|만|의|에|에서|주문|주문해|주문해줘|주문할게|넣어줘|거래|거래해줘|시장가|시장가로|현재가|현재가로|현재|안녕|안녕하세요|고마워|감사|감사합니다|고고|돈|불|설정|설정해|설정해줘|맞춰|맞춰줘|걸어|걸어줘|켜|켜줘|가격에|시세로|그리고|나머지|나머지는|남은|산|샀던|모은|들고|들고있는|이제|그럼|그러면|자|아|오|와|님|봇님|수|있나요|있어요|있어|있을까요|있니|있을까|좋겠다|좋겠어|좋겠어요|좋겠습니다|고맙겠습니다|감사하겠습니다|다시|또|다른|다른거|아무|아무거나|뭐|뭐든|돼|돼요|되나요|될까요|받아|받아요|나와|나와요|[\u110f\u1112\u1172\u116e\u110b\u1100]+)$/,
  ],
];

const HALVES = table<Half>([
  ['am', '§am 오전 오전에'],
  ['pm', '§pm 오후 오후에'],
  ['morning', 'morning mornings 아침 아침에 아침마다'],
  ['noon', 'noon midday 정오 정오에 점심 점심에'],
  ['afternoon', 'afternoon afternoons'],
  ['evening', 'evening evenings 저녁 저녁에 저녁마다'],
  ['night', 'night nights 밤 밤에 밤마다'],
  ['midnight', 'midnight 자정 자정에'],
  ['dawn', '새벽 새벽에'],
  ['day', '낮 낮에'],
]);

const WEEKDAYS: Array<[RegExp, number]> = [
  [/^(?:sun|sundays?|일요일.*|일욜)$/, 0], [/^(?:mon|mondays?|월요일.*|월욜)$/, 1], [/^(?:tues?|tuesdays?|화요일.*|화욜)$/, 2], [/^(?:wed|wednesdays?|수요일.*|수욜)$/, 3],
  [/^(?:thu|thurs?|thursdays?|목요일.*|목욜)$/, 4], [/^(?:fri|fridays?|금요일.*|금욜)$/, 5], [/^(?:sat|saturdays?|토요일.*|토욜)$/, 6],
];

// ---------- putting the text in order ----------

const DAY_EN = '(?:sun|mon|tue|wed|thu|fri|sat)[a-z]*';
/** Phrases of several words become one mark. "§" cannot come from the person: it is taken out first. */
const PHRASES: Array<[RegExp, string]> = [
  // USDC by its full name: "buy 10 USD Coin" are no 10 dollars.
  [/\busd coin\b/g, 'usdc'],
  // Pairs as exchanges write them: PEPE/USDT. And "$5/day".
  [/([a-z]{2,})\/usdt?\b/g, '$1'],
  [/(\d) ?\/ ?(day|week|month)\b/g, '$1 §$2 '],
  [/\b(?:a|one) share\b/g, '1 share'],
  [/\btwo shares\b/g, '2 shares'],
  [/(?<![가-힣])(?:한|하나) ?(주|개)(?=만|씩|를|을|\s|$)/g, '1$1'],
  [/(?<![가-힣])두 ?(주|개)(?=만|씩|를|을|\s|$)/g, '2$1'],
  // A number and its unit are one word.
  [/(\p{Sc}) (?=\d)/gu, '$1'],
  [/(\d) (?=(?:달러|달라|딸라|불|usdt|usd|dollars?|bucks?|tether|테더|%|퍼센트|프로|percent|pct|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|위안|파운드|shares?|coins?|tokens?|pieces?|units?)(?![a-z\d]))/g, '$1'],
  [/(\d) (?=\$(?![\p{L}\d]))/gu, '$1'],
  [/(\d) (?=(?:개|주|원)(?=\s|어치|씩|만|을|를|으로|$))/g, '$1'],
  [/(\d) (?=(?:만|천|백)\s?(?:원|달러|불))/g, '$1'],
  // The number in an index's name is no amount, unless it has a unit of its own.
  [/(s&p|\bsp|에스앤피) ?-?500(?=\s|[를을은는이가도에의로]|으로|만(?! ?(?:원|달러|불))|$)/g, 's&p'],
  [/(nasdaq|나스닥) ?-?100(?=\s|[를을은는이가도에의로]|으로|만(?! ?(?:원|달러|불))|$)/g, '$1'],
  // "1000일 때", "800달러면": it is to become that.
  [/(\d(?:달러|달라|딸라|불|usdt|%|퍼센트|프로)?) ?(?:이?면|일 ?(?:때|경우)에?)(?=\s|$)(?!.*(?:얼마|몇|충분)| ?돼)/g, '$1 되면 '],
  // "10% 이상 떨어지면": it says so when that much is reached, and does not stop there.
  [/(\d\S*) ?(?:이상|넘게|초과)(?:이?나)? (?=(?:더 )?(?:오르|오를|올라|올랐을|상승|뛰|급등|폭등|떨어지|떨어질|떨어졌을|내리|내릴|내려|내렸을|하락|빠지|빠질|빠졌을|급락|폭락))/g, '$1 '],
  [/(?<=\b(?:drop|fall|down|lose|crash|dip|decrease|rise|gain|up|climb|jump|pump|increase)[a-z]* (?:by )?)(?:more than|at least|over) (?=\$?\d)/g, ''],
  [/(?<=\b(?:alert|notify|ping|remind|warn|tell me|let me know|if|when|once)\b.*)\b(?:(?:less|lower|cheaper) than|at most) (?=\$?\d)/g, ' below '],
  [/(?<=\b(?:alert|notify|ping|remind|warn|tell me|let me know|if|when|once)\b.*)\b(?:(?:more|higher|greater) than|at least) (?=\$?\d)/g, ' above '],
  [/([가-힣]*[랐렸졌었했됐])을 (?=때)/g, '$1을'],
  [/(상승|하락|돌파|도달|초과) (?=시(?:\s|$))/g, '$1'],
  // "페페10달러사줘" is three words written as one. So are "buy10pepe" and "sell50%pepe".
  [/([가-힣])(?=[+-]?\$?\d)/g, '$1 '],
  [/(?<![\p{L}\d])(buy|sell)(?=\$?\d)/gu, '$1 '],
  [/(?<=\d%)(?=[a-z])/g, ' '],
  [/(\d) ?분의 ?(\d)/g, '$2/$1'],
  [/삼 ?분의 ?일/g, ' 1/3 '],
  [/삼 ?분의 ?이(?=\s|$|만|를)/g, ' 2/3 '],
  [/사 ?분의 ?일/g, ' 1/4 '],
  [/\b(?:one|a) (?=(?:half|third|quarter)\b)/g, ''],
  [/\btwo[ -]thirds\b/g, ' 2/3 '],
  [/\bthree[ -]quarters\b/g, ' 3/4 '],
  // Somebody corrects themselves, see `corrected`: "20, make it 10", "20, I meant 10", "20달러말고 10달러".
  [/(?<=\d.*)\b(?:i (?:mean|meant)|make (?:it|that)|change (?:it|that) to)(?= \$?\d)/g, ' actually '],
  [/\b(?:instead of|rather than)\b/g, ' instead '],
  [/(?<=[\d%$][가-힣]*)말고(?=\s|$)/g, ' 말고'],
  // "Buy up to 10 USDT of PEPE" is an amount.
  [/(?<=\b(?:buy|get|spend|invest|grab|purchase) )up to (?=\$?\d)/g, ''],
  [/(사|팔아) (?=(?:놔|놓|두|둬|버려|버리)[가-힣]*(?:\s|$))/g, '$1'],
  [/\bstop[ -]?loss(?:es)?\b|\btake[ -]?profits?\b|\b(?:tp|sl)\b/g, ' §line '],
  // "ca: 0x…", as channels write it.
  [/(?:(?<![\p{L}\d])(?:ca|contract|token|address|contract address|token address|컨트랙트|컨트랙트 주소|토큰 주소|코인 주소|주소)) ?(?=0x[\da-f]{40}(?![\da-z]))/gu, ' '],
  [/\bget rid of\b|\bcash out\b/g, ' sell '],
  [/\b(?:to|into|for|in) (?:(?:cash|usdt?|dollars?|bucks|tether)\b|\$(?!\d))/g, ' to usdt '],
  // "Get 10 dollars back from PEPE", "take everything out of PEPE". But not "out of my wallet".
  [/\b(?:get|take|pull) (?=(?:(?:my|me|all(?: of)?|some|everything|half|money|profits?|\$?\d[\d.]*[a-z$]*|usdt|usd|dollars?|bucks?) )*(?:(?:back |out )?from|out of) (?!(?:my |the )?(?:wallet|balance|account|funds)\b))/g, ' sell '],
  // "Put 20 dollars of PEPE back into USDT", "all PEPE to cash": what stands last is what they want to have.
  [/^(?!.*\b(?:buy|get|sell)\b)(?=.* (?:back )?(?:to|into|in|for) usdt(?: (?:please|pls|plz|now|asap))? *$)(.*)\b(?:put|invest|spend|throw|move|turn)\b/, '$1 sell '],
  [/^(?!.*\b(?:buy|get|grab|purchase|sell|swap|convert|exchange|trade|switch|alert|send|withdraw)\b)(.*\p{L}.*?) (?:back )?(?:to|into) usdt(?= *(?:please|pls|plz|now|asap)? *$)/u, '$1 swap to usdt'],
  // "Get me 50 USDT for my BNB", "buy 50 USDT with BNB": money is what they want to have.
  [/\b(?:buy|get|grab|purchase)(?: (?:me|back|some|my))* (?=\$?[\d.]*(?:usdt|usd|dollars?|bucks?|cash|\$)?(?: (?:of |in )?usdt)? (?:back )?(?:with|using|from|for(?= (?:all|half|some|my|\d))) (?:(?:all|half|some|of|my|the|\d[\d.]*%?) )*(?!usdt|usd|cash|wallet|balance|account|\d|\$)\p{L})(?=\$|[\d.]+(?:usdt|usd|dollars?|bucks?|\$)|usdt|cash)/gu, ' sell '],
  // "Get 50 USDT for BNB" may be meant either way. Without the verb it is asked back.
  [/\b(?:buy|get|grab|purchase)(?: me| back)* (?=(?:\$[\d.]+|[\d.]+ ?(?:usdt|usd|dollars?|bucks?|\$)) for (?!usdt|usd|cash|\d|\$)\p{L})/gu, ' '],
  // "I want out of PEPE", "I'm out of Tesla". But not "out of money".
  [/^ ?(?:i |i'm |im |i am )?(?:(?:want|wanna|need|get|going|to|be|all|go) )*out of (?=(?:my |all |this |that )*(?!money|cash|usdt|usd|funds|time|wallet|balance|account)\p{L})/u, ' sell '],
  [/\bout (?:of|from)\b/g, ' from '],
  [/현금으로/g, ' usdt로 '],
  // "페페 전부 달러로": where it goes stands last, and nothing else says what is to be done.
  [/^(?!.*(?:사|살|삽|매수|구매|구입|담|팔|팝|매도|판매|처분|청산|정리|던|바꿔|바꾸|바꿀|환전|교환|스왑|알려|알림|알람|입금|출금|송금|보내|이체))(.*\p{L}.*?) (?:usdt|달러|달라|테더|돈)(?:으로|로)(?= *(?:다시|좀|해 ?줘\S*|해 ?주세요|부탁\S*|요)? *$)/u, '$1 usdt로 바꿔줘'],
  // "페페로 USDT 사줘": with what somebody has they want to have money.
  [/([\p{L}&]+)로 (?:usdt|달러|테더) (?=(?:사|매수|구매))\S+/gu, '$1 usdt로 바꿔줘'],
  // "페페에서 10달러 빼줘"
  [/(?<!\p{L})(?!(?:계좌|지갑|잔고|은행|거래소|여기|거기)에서)([\p{L}&]+)에서 (.*?)(?:빼|꺼내)(?:줘|줘요|주세요|줄래|자|기|서)?(?= |$)/gu, '$1 $2 팔아줘'],
  // "Buy it once" is no condition.
  [/\bonce(?= *$)/g, ' '],
  [/\bbuy the dip\b/g, ' buy '],
  [/\b(?:let me know|tell me|message me|text me)\b|\b(?:want|wanna|like|need) (?:to )?know (?=when|if|once)/g, ' alert '],
  [/\bset (?:up )?(?=.*\balerts?\b)|\b(?:breaks|trades) (?=above|over|below|under|at)/g, ''],
  [/\b(?:alert|notify|ping|remind|warn) me\b/g, ' alert '],
  [/\bnever ?mind\b/g, ' nevermind '],
  [/\bas soon as\b/g, ' once '],
  [/\bhow (?:much|many)\b|\bworth(?= *(?:$|(?:right )?now\b|today\b|at the moment\b))/g, ' price '],
  [/\b(?:do|does|did|can|could|should|would|will) not\b/g, " don't "],
  // As the button says it.
  [/\b(?:nearly|almost) (?:all|everything)\b|거의 ?(?:전부|모두|다)(?=\s|$)/g, ` ${MOST * 100}% `],
  // "10% of all my PEPE" is a tenth, not everything.
  [/\bof all\b/g, ' of '],
  [/올인|풀매수|몰빵/g, ' 사 전부 '],
  [/풀매도/g, ' 전부 팔아 '],
  [/\bdoubles\b/g, ' rises 100% '],
  // What time. A "§t" is done with and not looked at again.
  [/(?<![\d:])(\d{1,2}):(\d{2})(?: ?([ap]m))?(?:에|마다)?(?![a-z\d])/g, ' §t$1:$2 §$3 '],
  [/\bhalf past (\d{1,2})(?: ?([ap]m)\b)?/g, ' §t$1:30 §$2 '],
  [/(?<![\d:])(\d{1,2}) ?o'?clock(?: ?([ap]m)\b)?/g, ' §t$1:00 §$2 '],
  [/(?<![\d:])(\d{1,2}) ?([ap]m)(?![a-z])/g, ' §t$1:00 §$2 '],
  [/(?<![\d:])(\d{1,2}) ?시 ?(\d{1,2}) ?분(?: ?(?:정도|쯤))?(?:에는|에|마다)?/g, ' §t$1:$2 '],
  [/(?<![\d:])(\d{1,2}) ?시 ?반(?: ?쯤)?(?:에는|에|마다)?(?=\s|$)/g, ' §t$1:30 '],
  // Not the 시 of 시간, 시장가 or 시세.
  [/(?<![\d:])(\d{1,2}) ?시(?: ?(?:정각|쯤))?(?:에는|에|마다)?(?=\s|$)/g, ' §t$1:00 '],
  [/(?<!§)\b([ap]m) (?=§t)/g, ' §$1 '],
  // How often.
  [/\bevery single (?=day|week|month)/g, 'every '],
  [/\bevery (\d{1,2}(?:st|nd|rd|th)\b)(?: of (?:the|each|every) month\b)?/g, ' §month $1 '],
  [/((?:매달|매월) ?\d{1,2}일)(?:에|마다)/g, '$1'],
  [/\bonce (?=(?:a|per|every) (?:day|week|month)\b)/g, ' '],
  [/\b(?:every|each|a|per) ?day\b|\beveryday\b|\bdaily\b/g, ' §day '],
  [/\b(?:every|each) (?=(?:morning|evening|night)s?\b)/g, ' §day '],
  [/\b(?:every|each) weekdays?\b|\b(?:every|each) weekends?\b/g, ' §odd '],
  [/\b(?:every|each|a|per) week\b|\bweekly\b/g, ' §week '],
  [/\b(?:every|each|a|per) month\b|\bmonthly\b/g, ' §month '],
  [new RegExp(`\\b(?:every|each) (?=${DAY_EN}\\b)`, 'g'), ' §week '],
  [/\b(?:on )?((?:sun|mon|tues|wednes|thurs|fri|satur)days)\b/g, ' §week $1 '],
  [/\b(?:\d+ times|\d+x|every other|every (?:\d+|two|three|few|second))\b/g, ' §odd '],
  [/하루(?= ?(?:한|1) ?번| ?\$?\d)/g, ' §day '],
  // "25일에" is a date, "2일에 한 번" is a rhythm.
  [/(?:(?:\d+|한|두|세|네|몇) ?(?:시간|분|초)|(?:[2-9]|\d{2,}|두|세|네|다섯|몇) ?(?:일|주일?|달|개월|년)) ?(?:마다|간격|에(?= ?(?:한|1) ?번))|(?:이틀|사흘|나흘|열흘|보름)(?:마다|에)?/g, ' §odd '],
  // "30분 뒤에": once, and later.
  [/(?:\d+|한|두|세|네|몇) ?(?:시간|분|초|일|주일?|달|개월) ?(?:뒤|후|있다가)(?:에)?(?=\s|$)/g, ' 나중에 '],
  [/(?:1 ?주일?|일주일|주)마다|(?:1 ?주일?|일주일|한 ?주)에/g, ' §week '],
  [/1 ?일마다/g, ' §day '],
  [/(?:매일\s?){2}|매일(?:마다|에)?|날마다|하루마다|하루에/g, ' §day '],
  // "월, 수", "월 수". Behind one day alone, 금 with an amount is gold.
  [/매주 ?[월화수목금토일](?: ?[월화수목토일]| ?금(?! ?\$?\d))+(?:에|마다)?(?=\s|$)/g, ' §odd '],
  [/매주 ([월화수목금토일])(?=\s|$)/g, ' §week $1요일 '],
  [/매주(?:에)?/g, ' §week '],
  [/(?:매달|매월) ?(?:말일|마지막 ?날|말)(?:에|마다)?(?=\s|$)/g, ' §month §odd '],
  [/매달(?:마다|에)?|매월(?:마다|에)?|(?:1 ?)?(?:달|개월)마다|(?:한|1) ?(?:달|개월)(?:마다|에)/g, ' §month '],
  [/([월화수목금토일]요일)마다/g, ' §week $1 '],
  [/(?<!\d)(?:한|1) ?번(?:씩|만)?(?=\s|$)/g, ' '],
  [/(?:두|세|네|\d+) ?번(?:씩|만)?(?=\s|$)|(?:주|월|일|하루에?) ?\d+ ?회/g, ' §odd '],
];

const TIMES_OF: Record<string, number> = { 두: 2, 세: 3, 네: 4, 다섯: 5, 열: 10 };
/** "3배에 팔아", "sell half at 2x": by how much a price has risen then. "Buy it 2x" would be with borrowed money, and that is not on offer. */
function multiples(text: string): string {
  const selling = /\b(?:sell|exit|tp|profits?)\b|팔|익절|매도|처분/.test(text);
  const risen = (times: number) => (times > 1 ? `${Math.round((times - 1) * 100)}%` : undefined);
  return text
    .replace(/(?<![\d.])(?:(두|세|네|다섯|열)|(\d{1,3}(?:\.\d{1,2})?)) ?배(?:로|가|까지|쯤)?(?=에?(?:\s|$))/g, (all, word: string | undefined, n: string) => {
      const pct = risen(word ? (TIMES_OF[word] ?? 0) : Number(n));
      return pct ? ` +${pct}` : all;
    })
    .replace(/(?:\b(goes|is|hits|does|reaches|at|it) )?(?:\bup )?\b(?:(\d{1,3}(?:\.\d{1,2})?)x|x(\d{1,3}(?:\.\d{1,2})?))\b/g, (all, before: string | undefined, n: string | undefined, behind: string) => {
      const pct = selling || (before && !/^(?:at|it)$/.test(before)) ? risen(Number(n ?? behind)) : undefined;
      return pct ? ` rises ${pct} ` : all;
    });
}

/** Lower case, one space between words, and nothing left that is neither a letter, a number nor a sign with a meaning. */
function tidy(raw: string): { text: string; broken: boolean } {
  const plain = raw
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/[−–—]/g, '-')
    .replace(/\u2044/g, '/')
    // "/buy 10 pepe", "/balance@AnomaEASYbot"
    .replace(/^\s*\/(\w+)(?:@\w+)?/, '$1')
    // "1,000" is one thousand. Any other comma inside a number is unclear.
    .replace(/(?<![\d.,])([1-9]\d{0,2}(?:,\d{3})+)(?!\d|,\d)/g, (n) => n.replace(/,/g, ''));
  // Nor is it clear whether "10 010" or "10²" is one number.
  const broken = /\d,\d/.test(plain) || /\d[\u00b2\u00b3\u00b9\u2070-\u2089]/.test(raw) || /(?<![\d.,:]|(?:nasdaq|나스닥|s&p|\bsp|에스앤피) ?-?\d{0,2})[1-9]\d{0,2}(?: \d{3})+(?![\d.,:%$])(?! ?(?:usdt|usd|달러|불|dollars?|bucks?|%|퍼센트|프로)[^\d]*\d)/.test(plain);
  const text = plain
    .replace(/\b([ap])\s?\.\s?m\b\.?/g, '$1m')
    .replace(/(?<![\p{L}\d])\.(?=\d)/gu, '0.')
    // A name such as @AnomaEASYbot. "@ 18" is the word "at".
    .replace(/@[a-z]\w*/g, ' ')
    .replace(/@/g, ' at ')
    // "10 USDT -> PEPE", "BNB < 800", and a heart behind an order.
    .replace(/(?:[-=]+>|[→⇒])(?=\s*\p{L})/gu, ' swap to ')
    .replace(/[-=]+>|[→⇒]/g, ' to ')
    .replace(/(?<=\d.*)(?:<3+\s*)+$/, ' ')
    .replace(/(?:<=?|[≤≦])(?= ?\$? ?\d)/g, ' below ')
    .replace(/(?:>=?|[≥≧])(?= ?\$? ?\d)/g, ' above ')
    .replace(/[^\p{L}\p{N}\p{Sc}\s%&'+\-.:/]/gu, ' ')
    .replace(/(?<=\p{L})-(?=\$?\d)/gu, ' -')
    // These say something only inside a number, or in front of one.
    .replace(/(?<!\d)[.:]|[.:](?!\d)|\/(?![\p{L}\d])|(?<![\p{L}\d])\/|[+-](?!\$?\d)|(?<=\d)-/gu, ' ');
  const oneSpace = (t: string) => t.replace(/\s+/g, ' ');
  return { text: oneSpace(PHRASES.reduce((t, [from, to]) => oneSpace(t.replace(from, to)), oneSpace(multiples(` ${text} `)))).trim(), broken };
}

// ---------- one word ----------

const UNITS: Array<['cash' | 'percent' | 'count' | 'foreign', string]> = [
  ['cash', '달러|달라|딸라|불|usdt|usd|dollars?|bucks?|tether|테더|\\$'],
  ['percent', '%|퍼센트|퍼|프로|percent|pct'],
  ['foreign', '(?:만|천|백)*원|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|엔|위안|파운드|(?!\\$)\\p{Sc}'],
  ['count', '(?:만|천|백)?(?:개|주)|k|m|shares?|coins?|tokens?|pieces?|units?|만(?:달러|불)?|천(?:달러|불)?|백(?:달러|불)?'],
];
const NUMBER = new RegExp(`^(?<before>[+-]?)(?<money>\\p{Sc}?)(?<inside>[+-]?)(?<n>\\d+(?:\\.\\d+)?)(?:${UNITS.map(([unit, words]) => `(?<${unit}>${words})`).join('|')})?(?:어치|치|짜리|정도|쯤|가량|만큼|씩|만)*(?<ending>로|으로|까지|보다|에|이|가|을|를|은|는|의)?만?(?:이?요|예요|이에요)?$`, 'u');

const TIMES: Record<string, number> = { k: 1e3, m: 1e6, 백: 100, 천: 1e3, 만: 1e4 };
/** "10만" alone may be won, and "10만달러" is money. */
const OF_COINS = /[개주a-z]$/;
function numberIn(w: string): Raw[] | undefined {
  const { before, money, inside, n, cash, percent, foreign, count, ending } = NUMBER.exec(w)?.groups ?? {};
  if (!n) return undefined;
  const sign = (before || inside) as '' | '+' | '-';
  if (foreign || (money && money !== '$')) return [{ is: 'foreign', text: w }];
  // "$1k", "$1.5m": the sign says that it is money, and the letter how much of it.
  if (count && money && /^[km]$/.test(count)) return [{ is: 'cash', n: String(Number(n) * TIMES[count]!), sign }];
  if (count) return [{ is: 'count', text: w, ...(OF_COINS.test(count) && { n: Number(n) * (TIMES[count.slice(0, 1)] ?? 1) }) }];
  // "800달러로", "1000이 되면": a level, not a distance. "800달러에 사줘" names a price as "at 800" does.
  const to: Raw[] = ending === '에' ? [{ is: 'at', text: ending }] : ending && /^(?:로|으로|까지|보다|이|가)$/.test(ending) ? [{ is: 'to', text: ending }] : [];
  return [{ is: percent ? 'percent' : cash || money ? 'cash' : 'number', n, sign }, ...to];
}

const HANGUL = /[가-힣]/;

/** Reads sentences about the coins of one network. */
export function reader(chain: ChainSettings) {
  function coinIn(w: string, find = findToken): Part | undefined {
    const bare = w.replace(/^[$#](?=\D)/, '');
    const root = bare.replace(PARTICLE, '');
    for (const name of [w, bare, root, root.replace(/(?:코인|토큰|주식)$/u, '')]) {
      const token = find(chain, name);
      if (token) return { is: 'coin', token };
    }
    return undefined;
  }

  /** What this word means, or nothing when it is not known. */
  function meaning(w: string): Raw[] | undefined {
    if (w === '§day' || w === '§week' || w === '§month') return [{ is: 'every', every: w.slice(1) as Every }];
    if (w === '§') return [];
    if (w === '§odd') return [{ is: 'oddtime', text: '' }];
    if (w === '§line') return [{ is: 'line', text: '' }];
    const clock = /^§t(\d+):(\d+)$/.exec(w);
    if (clock) return [{ is: 'clock', hour: Number(clock[1]), minute: Number(clock[2]) }];
    const coin = coinIn(w);
    // "페페로 10달러 바꿔줘": what they want to have.
    if (coin) return /로$/.test(w) && !findToken(chain, w) ? [coin, { is: 'to', text: '로' }] : [coin];
    const number = numberIn(w);
    if (number) return number;
    const fraction = /^(\d)\/(\d)(?:만|씩|을|를)?$/.exec(w);
    if (fraction && Number(fraction[1]) > 0 && Number(fraction[1]) < Number(fraction[2])) return [{ is: 'part', n: Number(fraction[1]) / Number(fraction[2]) }];
    if (/^(?:half|절반|반절|반)(?:만|을|은|정도|만요|이요|요)?$/.test(w)) return [{ is: 'part', n: 0.5 }];
    if (w === 'quarter') return [{ is: 'part', n: 0.25 }];
    if (w === 'third') return [{ is: 'part', n: 1 / 3 }];
    const day = /^(\d{1,2})(?:st|nd|rd|th|일|일에|일날)$/.exec(w);
    if (day) return [{ is: 'monthday', n: Number(day[1]) }];
    const weekday = WEEKDAYS.find(([re]) => re.test(w));
    if (weekday) return [{ is: 'weekday', n: weekday[1] }];
    const half = HALVES.get(w);
    if (half) return [{ is: 'half', half }];
    if (/^[a-z]+n't$/.test(w)) return [{ is: 'not', text: w }];
    const english = ENGLISH.get(w);
    if (english) return english === 'filler' ? [] : [{ is: english, text: w }];
    const korean = KOREAN.find(([, re]) => re.test(w));
    if (korean) return korean[0] === 'filler' ? [] : korean[0].map((is) => ({ is, text: w }));
    return undefined;
  }

  /**
   * "페페전부팔아줘", "10pepe": known words written as one. `tried`: what came of each rest of a word
   * so far in this sentence, so that none is cut up in all possible ways a second time.
   */
  function apart(w: string, tried: Map<string, Raw[] | undefined>): Raw[] | undefined {
    if (!tried.has(w)) tried.set(w, cut(w, tried));
    return tried.get(w);
  }

  function cut(w: string, tried: Map<string, Raw[] | undefined>): Raw[] | undefined {
    const [, left, right] = /^(\$?\d+(?:\.\d+)?)([a-z$][a-z\d$&]*)$/.exec(w) ?? /^([a-z]+)(\d+(?:\.\d+)?)$/.exec(w) ?? [];
    if (left && right && !HANGUL.test(w)) {
      const both = [meaning(left), meaning(right)];
      return both.every((p) => p?.some((x) => x.is === 'coin' || x.is === 'number' || x.is === 'cash')) ? both.flatMap((p) => p!) : undefined;
    }
    if (!HANGUL.test(w) || w.length > 24) return undefined;
    for (let i = w.length - 1; i > 0; i--) {
      const [left, right] = [w.slice(0, i), w.slice(i)];
      // A number is one word: "1000일" is no 100 before a "0일".
      if (/[\d.]$/.test(left) && /^[\d.]/.test(right)) continue;
      // A single syllable is part of too many other words. These few may stand at the front, and 사 or 값 at the end.
      if (left.length === 1 && !'다좀반금'.includes(left)) continue;
      const first = meaning(left);
      if (!first) continue;
      const last = right.length > 1 || right === '값' || (right === '사' && first.some((p) => p.is === 'coin' || p.is === 'cash')) ? meaning(right) : undefined;
      const rest = last ?? apart(right, tried);
      if (rest) return [...first, ...rest];
    }
    return undefined;
  }

  /** `broken`: a comma stands inside a number where it says nothing clear, as in "2,5". */
  return (raw: string): { parts: Part[]; broken: boolean } => {
    const { text, broken } = tidy(raw);
    const words = text.split(' ').filter(Boolean);
    const found: Placed[] = [];
    const tried = new Map<string, Raw[] | undefined>();
    for (let i = 0; i < words.length; ) {
      // Names of several words first, and of these the longest: "baby doge", "베이비 도지". "World Liberty
      // Financial USD" is not "World Liberty Financial".
      const wide = [4, 3, 2].map((n) => ({ n, name: words.slice(i, i + n) })).filter(({ n, name }) => name.length === n && !name.some((x) => /^[§\d]/.test(x)))
        .map(({ n, name }) => ({ n, coin: coinIn(name.join(' ')) ?? coinIn(name.join('')) })).find(({ coin }) => coin);
      if (wide) {
        found.push({ p: wide.coin!, from: i, to: i + wide.n - 1 });
        i += wide.n;
        continue;
      }
      const w = words[i] ?? '';
      found.push(...(meaning(w) ?? apart(w, tried) ?? [{ is: 'odd' as const, text: w }]).map((p) => ({ p, from: i, to: i })));
      i++;
    }
    // A word that was not understood may be a coin that has come to the list since this version was made. Where another one is named for certain it is taken for none: "how much does PEPE cost".
    const isCertain = found.some(({ p }) => p.is === 'coin' && p.token.symbol !== CASH_SYMBOL);
    const all = isCertain ? found : found.map((x) => (x.p.is === 'odd' ? { ...x, p: coinIn(x.p.text, findNewToken) ?? x.p } : x));
    return { parts: withTimes(corrected(all)), broken };
  };
}

// ---------- what somebody takes back ----------

const SUMS = new Set<Raw['is']>(['number', 'cash', 'percent', 'count', 'part', 'all']);
/** What stands behind it is not meant: "10, not 20", "10 instead of 20", "not 20 but 10". */
const NOT_THIS = /^(?:not|instead)$/;
/** What stands in front of it is not meant: "20 말고 10". */
const NOT_THAT = /^말고요?$/;
/** What stands behind it is meant in place of what was said before: "20, no, 10", "20달러 아니 10달러". */
const RATHER = /^(?:no|nope|sorry|oops|actually|아니(?:고|라|다|야|요|지)?|아냐|정정)$/;
/** In front of a coin it may as well say that this one is not wanted: "10 PEPE, no BNB". */
const NONE_OF = /^no(?:pe)?$/;
/** A pause, and next to one of those a part of it: "no wait 10". */
const PAUSE = /^(?:wait|잠깐만?|아|앗)$/;

/** From which word of the sentence to which one it stands. */
type Placed = { p: Raw; from: number; to: number };

const markOf = (x?: Placed): string => (x && (x.p.is === 'odd' || x.p.is === 'not') ? x.p.text : '');
const isNext = (a?: Placed, b?: Placed): boolean => !!a && !!b && b.from - a.to <= 1;
const isMark = (x?: Placed): boolean => RATHER.test(markOf(x)) || PAUSE.test(markOf(x));
/** Only a sum is taken back for a sum, and a coin for a coin. */
const kindOf = (x?: Placed): 'sum' | 'coin' | undefined => (!x ? undefined : SUMS.has(x.p.is) ? 'sum' : x.p.is === 'coin' ? 'coin' : undefined);
const valueOf = ({ p }: Placed) => (p.is === 'coin' ? p.token.symbol : 'n' in p ? Number(p.n) : p.is);
/** "10" is the same as "10 USDT", and as "10%". Those two are not the same. */
const isSame = (a: Placed, b: Placed): boolean => valueOf(a) === valueOf(b) && (a.p.is === b.p.is || a.p.is === 'number' || b.p.is === 'number');

/**
 * "10, not 20" is an order for 10. Only what stands directly next to such a word is taken back. A sum may be, also when
 * no other one is named: then it is asked for. "Not PEPE" alone wants nothing, and "10, not 10" makes no sense. Whatever
 * can be meant in two ways is left as it is: the bot does not know such a word anywhere else, and asks.
 */
function corrected(found: Placed[]): Raw[] {
  /** What stands next to this place in the sentence and is of that kind, on the one side or the other. */
  const near = (at: Placed, kind: 'sum' | 'coin' | undefined) => ({
    before: found.findLast((x) => x.to < at.from && kindOf(x) === kind),
    after: found.find((x) => x.from > at.to && kindOf(x) === kind),
  });
  const nextTo = (at: Placed | undefined, by: 1 | -1): Placed | undefined => (at ? found[found.indexOf(at) + by] : undefined);
  /** A "but" that leads over to the correction: "30%, but not all", "not all but 30%". Left standing, it would say "all but 30%". */
  const leadsOver = (at: Placed | undefined): Placed | undefined => {
    const before = nextTo(at, -1);
    return before?.p.is === 'except' && before.p.text === 'but' ? before : undefined;
  };
  /** Nothing where it cannot be taken back. `right`: what is meant in its place. */
  const without = (wrong: Placed | undefined, right: Placed | undefined, more: Array<Placed | undefined>): Raw[] | undefined => {
    if (!wrong || !kindOf(wrong) || (right ? isSame(right, wrong) : wrong.p.is === 'coin')) return undefined;
    // "10달러로 말고": its ending is a part of its own.
    const rest = found.filter((x) => x !== wrong && !more.includes(x) && !(x.from === wrong.from && !kindOf(x)));
    // "10, not 20 USDT": what is meant has the unit that was said with the other one. But "100 PEPE, not 50%" counts coins.
    const { is } = wrong.p;
    const lends = nextTo(right, 1)?.p.is !== 'coin';
    return corrected(rest.map((x) => (x === right && lends && x.p.is === 'number' && (is === 'cash' || is === 'percent') ? { ...x, p: { ...x.p, is } } : x)));
  };
  for (const [i, x] of found.entries()) {
    const next = found[i + 1];
    let left: Raw[] | undefined;
    if (NOT_THIS.test(markOf(x)) && next && isNext(x, next)) {
      const { before, after } = near(next, kindOf(next));
      const [but, instead] = [leadsOver(x), leadsOver(after)];
      const right = instead ? after : before ?? after;
      // "All, but not 10%" may want to keep 10%.
      if (but && right?.p.is === 'all') continue;
      left = without(next, right, [x, but, instead]);
    } else if (NOT_THAT.test(markOf(x))) {
      const wrong = found.slice(0, i).findLast((y) => kindOf(y));
      if (wrong && isNext(wrong, x)) left = without(wrong, near(wrong, kindOf(wrong)).after ?? near(wrong, kindOf(wrong)).before, [x]);
    } else {
      const marks: Placed[] = [];
      for (let k = i; isMark(found[k]) && (k === i || isNext(found[k - 1], found[k])); k++) marks.push(found[k]!);
      const right = found[i + marks.length];
      if (!marks.some((m) => RATHER.test(markOf(m))) || !right || !kindOf(right) || !isNext(marks.at(-1), right)) continue;
      if (kindOf(right) === 'coin' && marks.every((m) => NONE_OF.test(markOf(m)))) continue;
      left = without(near(x, kindOf(right)).before, right, [...marks, leadsOver(x)]);
      // "No, 20", as an answer to what the bot has just written.
      if (!left && i === 0 && kindOf(right) === 'sum') left = corrected(found.slice(marks.length));
    }
    if (left) return left;
  }
  return found.map((x) => x.p);
}

// ---------- the time of day ----------

/** The hour on a clock of 24, or nothing when the two do not fit together. */
function hourOf(hour: number, half: Half | undefined): number | undefined {
  if (hour === 24 && !half) return 0;
  if (hour > 23) return undefined;
  switch (half) {
    case undefined: return hour;
    case 'am': case 'dawn': return hour > 12 ? undefined : hour % 12;
    case 'morning': return hour > 12 ? undefined : hour;
    case 'pm': case 'afternoon': return hour < 12 ? hour + 12 : hour;
    // Eleven at noon is still before twelve.
    case 'noon': case 'day': return hour < 10 ? hour + 12 : hour;
    case 'evening': return hour === 12 ? undefined : hour < 12 ? hour + 12 : hour;
    // Ten at night is 22, twelve is midnight, one is an hour later.
    case 'night': return hour === 12 ? 0 : hour >= 6 && hour < 12 ? hour + 12 : hour;
    case 'midnight': return hour === 12 || hour === 0 ? 0 : undefined;
  }
}
/** When only the part of the day was named. */
const USUAL: Partial<Record<Half, number>> = { morning: 9, noon: 12, evening: 19, night: 21, midnight: 0 };

const said = (p: Raw | undefined) => (p?.is === 'at' ? p.text : undefined);

/** Puts "오후" and "3시", "9" and "in the evening" together. */
function withTimes(found: Raw[]): Part[] {
  const every = found.some((p) => p.is === 'every');
  // "every day at 9": only next to a rhythm is a bare number behind "at" an hour.
  const parts = found.map((p, i): Raw => (every && p.is === 'number' && (found[i - 1]?.is === 'at' || said(found[i + 1]) === '에') ? { is: 'clock', hour: Number(p.n), minute: 0 } : p));
  const clocks = parts.filter((p) => p.is === 'clock');
  const halves = [...new Set(parts.flatMap((p) => (p.is === 'half' ? [p.half] : [])))];
  const rest = parts.filter((p): p is Part => p.is !== 'clock' && p.is !== 'half');
  if (!clocks.length && !halves.length) return rest;
  const [clock] = clocks;
  const usual = halves[0] && USUAL[halves[0]];
  const hour = clock ? hourOf(clock.hour, halves[0]) : usual;
  const minute = clock?.minute ?? 0;
  if (clocks.length > 1 || halves.length > 1 || hour === undefined || minute > 59) return [...rest, { is: 'oddtime', text: '' }];
  return [...rest, { is: 'time', hour, minute }];
}
