// The names of the bot's screens, the way people type them: "balance", "내 돈 어디 있어", "how do I delete my data?".

import { type Intent, type Screen, ask } from './wishes.js';
const SCREENS: Array<[RegExp, Screen]> = [
  [/^((내\s*)?(잔고|잔액|계좌|지갑|돈|손익|수익률?|보유\s*(코인|종목)|포지션)|(\S+\s+){0,3}얼마나?\s*(있|남|벌|잃|가지고|갖고)\S*|(내\s*)?(잔고|잔액|손익|수익|돈)(은|는|이|가)?\s*얼마\S*|(내\s*)?돈(은|이)?\s*어디\S*(\s*있\S*)?|(what('?s|\s+is)\s+)?((my|open)\s+)*(balance|portfolio|holdings|positions?|wallet|money|profits?|pnl)|where('?s|\s+is|\s+are)\s+my\s+(money|balance|funds|usdt|coins)|what('?s|\s+is)\s+in\s+(my|the)\s+(wallet|account)|is\s+(this|it)\s+(real|pretend|fake)\s+money|((이거|이건|이게|지금)\s*)?(진짜|가짜|실제)\s*돈(이야|이에요|인가요?|입니까|이냐|이죠|이지|맞\S*)|what\s+do\s+i\s+have|(how\s+(much|many)|what)\b.*\bi\s+(have|own|hold)|((내가|나|오늘|어제|지금)\s*)*(뭐|뭘|무엇을)\s*(좀\s*)?(샀|가지고|갖고|들고)\S*(\s*있\S*)?|내(가\s*(가진|산|갖고\s*있는|가지고\s*있는)\s*(거|것|코인|주식|종목)|\s*(코인|주식|종목|토큰|자산))\S*|how\s+much\s+(did|have)\s+i\s+(ma[dk]e|earn(ed)?|gain(ed)?|los[et]|w[io]n)\b.*|(did|have)\s+i\s+(ma[dk]e|los[et])\s+(any\s+)?(money|profits?)\b.*|am\s+i\s+(up|down|in\s+(the\s+)?(profit|plus|green|red))\b.*|what\s+(did|have)\s+i\s+(buy|bought)\b.*|my\s+(coins|tokens|stocks|bags?))$/, 'balance'],
  [/^(남(이|들이)\s*보는\s*(것|거|걸|나|내\s*모습)|남에게\s*보이는\s*(것|거)|남(의|들)\s*눈(으로\s*보기)?|남|(누가|남(이|들이))\s*((뭐|뭘|무엇을)\s*)?(봐|볼|보)\S*(\s*수\s*있\S*)?|who (can see|sees)\b.*|(how\s+well\s+)?am\s+i(\s+(well|really|still|now))*\s+(hidden|private|anonymous|visible|exposed)(\s+now)?|how\s+(well\s+)?(hidden|private|anonymous)\s+am\s+i(\s+now)?|((나|저)(는|은)?\s*)?((지금|얼마나|잘|제대로)\s*)*(숨|들키|들켰)\S*(\s*있\S*)?|(the\s+)?proof|prove\s+(it|that)|증거\S*(\s*있\S*)?|증명\S*(\s*(해|할)\S*)?|(the\s+)?stranger|strangers?('s)?\s*view|others(\s+see)?|what\s*(do\s*)?(others|strangers)\s*see(\s+of\s+me)?|eye)$/, 'eye'],
  [/^(입금|충전|돈\s*넣기|(돈|입금)\s*어떻게\s*(넣|해|하)\S*|((내|입금|지갑|계좌)\s*)*주소(는|가)?(\s*(뭐|어디)\S*)?|deposit|add\s*(money|funds)|top\s*up|where\s+(do|should|can|must)\s+i\s+(send|transfer)\b.*|((what('?s|\s+is)|where('?s|\s+is))\s+)?((my|the|deposit|wallet)\s+)*address)$/, 'deposit'],
  [/^(출금|인출|송금|보내기|돈\s*빼기|withdraw(al)?|send|send\s*out|send\s*money)$/, 'withdraw'],
  [/^(규칙|((내|하루|오늘|한\s*번)\s*)*(한도|설정)(는|은|가|이|를|을)?(\s*(얼마|있)\S*|\s*[\d.,]+\s*(달러|불|usdt)?(으로|로)?(\s*(해|바꿔|올려|내려|설정)\S*(\s*줘\S*)?)?|\s.*(바꿔|바꿀|변경|올려|올릴|높여|내려|낮춰|늘려|줄여)\S*(\s*줘\S*)?)?|rules|(my\s+)?limits?|((daily|day)\s+)?limit\s+(to\s+)?\$?[\d.,]+(\s*(usdt|dollars?))?|(change|raise|lower|increase|reduce|set)\s+(my\s+|the\s+)?((daily|day)\s+)?limits?(\s+(to|at)\s.*)?|max(imum)?\s+(per\s+)?(day|trade|buy)\b.*|daily\s+max(imum)?\b.*|((하루|오늘|한\s*번)(에)?\s*)*얼마까지\s*(살|사|쓸|써|거래|구매|매수|넣|돼|되|가능)\S*(\s*수\s*있\S*)?|how\s+much\s+can\s+i\s+(buy|spend|trade)(\s+(with|for))?(\s+(per|a|each|every|at|in)\s+(day|once|time|one\s+\w+|trade))?|((change|open)\s+(my\s+|the\s+)?)?settings)$/, 'rules'],
  [/^((내\s*)?(가격\s*)?(알림|알람)(\s*((추가|설정)(하기)?|목록|리스트|빼\S*|((뭐|뭘)\s*)?있\S*))?|새\s*알림|((my|price)\s+)*alerts?(\s+list)?|(new|add)\s+(an\s+)?alert)$/, 'alerts'],
  [/^((내\s*)?(예약|(예약|정기|자동)\s*(매수|구매))(\s*(목록|리스트|((뭐|뭘)\s*)?있\S*))?|(my\s+)?(plans?|schedules?|scheduled\s*buys?))$/, 'plans'],
  [/^(목록|((코인|종목|토큰|주식)\s*)?(코인|종목|토큰|주식|목록)|((뭐|뭘|무엇을)|(무슨|어떤|어느)\s*(코인|종목|토큰|주식)[을를이가은는]?)\s*(살\s*수\s*)?있\S*|가격|시세|(coin|token|stock)?\s*list|tokens|coins|stocks|prices?|(what|which)\s+((coins?|tokens?|stocks?)\s+)?(can\s+(i|you)\s+(buy|sell|trade)|do\s+you\s+(have|trade|support)|are\s+(there|listed|supported)))$/, 'tokens'],
  [/^(도움말|도움|도와\s*(줘요?|주세요)|사용법|어떻게\s*(써|쓰|사용|하|작동|동작)\S*|뭐\s*할\s*수\s*있\S*|고객\s*센터|상담(원|사)?|문의(하기)?|(i\s+need\s+)?help(\s+me)?|support|contact|commands|how\s+do(es)?\s+(this|it|you|the)(\s+bot)?\s+work|how\s+(to|do\s+i|can\s+i)\s+use\s+(this|it|you|the)(\s+bot)?|what\s+can\s+(you|i)\s+do)$/, 'help'],
  [/^((i\s+have\s+)?(a\s+|some\s+|more\s+)?questions?|faqs?|q\s*&\s*a|ask(\s+you)?(\s+(something|a\s+question|questions))?|what\s+can\s+i\s+ask(\s+you)?|자주\s*묻는\s*(것|거)|((자주\s*묻는|다른)\s*)?질문(이|이요|요|들|\s*목록)?(\s*(있|할|하|좀)\S*)?|((뭐|뭘|무엇을|뭐든)\s*(좀\s*)?)?물어\s*(볼|봐)\S*(\s*(게|것|거|수|돼|되)\S*)?(\s*있\S*)?|궁금(해|한)\S*(\s*(게|것|거|점)\S*)?(\s*(있|많)\S*)?)$/, 'questions'],
  [/^(메뉴|더\s*보기|시작|((진짜|실제|새|내)\s*)*(계좌|지갑|계정)[을를]?\s*(어떻게\s*)?(만들|개설)\S*(\s*싶\S*)?|((create|make|set\s+up|get)\s+(me\s+)?)?((an?|my|new)\s+)*(real\s+)?(new\s+)?account|(다시\s*)?처음(으로|부터)?(\s*(다시|시작|할래|하기)\S*)*|다시(\s*시작\S*)?|이전(으로)?|초기화\S*|홈|메인|뒤로(\s*가기)?|안녕|안녕하세요|하이|헬로우?|ㅎㅇ+|좋은\s*(아침|저녁|하루)\S*|(main\s*)?menu|home|back|start(\s+(over|again|from\s+(scratch|the\s+beginning)))?|restart|reset|begin(\s+again)?|(hi|hello|hey)(\s+(there|bot))?|good\s+(morning|afternoon|evening|night)|gm|gn)$/, 'menu'],
  [/^(연습\s*(그만|끝|끝내기|종료|나가기)(\s*할래|\s*해줘)?|(leave|stop|end|quit|exit)\s+(the\s+)?(practice|demo)|(진짜|실제)\s*(돈|계좌)\S*(\s*할래\S*)?|(진짜|실제)로\s*(할\S*|하고\s*싶\S*|해\s*볼\S*|시작\S*|거래\S*)|실전|real\s+(money|account))$/, 'leave'],
  [/^(모의\s*(투자|거래)|paper\s*trad(e|ing)|연습(\s*모드)?(\s*(할래|할게|시작|해볼래|하고\s*싶어)\S*)?|(start\s+)?(the\s+)?(practice|demo)(\s+mode)?|try(\s+(it|this)(\s+out)?)?|test(\s+(it|this|mode)(\s+out)?)?|테스트(\s*(해|할|하)\S*)?(\s*싶\S*)?)$/, 'practice'],
  [/^(언어(\s*(변경|바꾸기|바꿔\s*줘))?|(한국어|한국말|영어|한글)(로)?(\s*(해\s*줘|바꿔\s*줘|변경|말해\s*줘|할래))?|(change\s+)?(the\s+)?language|((switch|change)\s+to\s+|speak\s+|in\s+)?(english|korean))$/, 'language'],
  [/^((회원\s*|계정\s*|계좌\s*)?탈퇴\S*(\s*싶\S*)?|(내\s*)?(정보|기록|데이터|계정|계좌)[을를]?\s*(모두|전부|다)?\s*(지우|지워|지울|삭제|없애)\S*(\s*(줘|주세요|싶\S*)|(?<=면)\s.*)?|forget(\s*me)?|(delete|remove|erase|close)\s*(all\s+)?(my\s*)?(data|account|everything|history)|stop\s+watching(\s+(me|my\s+account))?)$/, 'forget'],
  [/^(고마워요?|고맙습니다|고맙다|감사합니다|감사해요|감사|땡큐|ㄱㅅ|ㄳ|수고(했어요?|하셨습니다)?|(thanks?(\s+you)?(\s+(so|very)\s+much|\s+a\s+lot)?|thx|ty)(\s+(bro|man|mate))?)$/, 'thanks'],
  [/^(네+|넵|넹|예|응|ㅇㅇ|ㅇㅋ|오케이|오키|좋아요?|그래요?|맞(아요?|습니다|음)|확인|승인(\s*할게요?|\s*해\s*줘요?)?|해\s*줘요?|yes(\s+please)?|yeah|yep|yup|y|ok(ay)?|sure|(that'?s\s+)?(right|correct)|do\s+it|go(\s+ahead)?|confirm|approved?|👍|👌|✅|🆗)$/, 'yes'],
  [/^(아니요?|아뇨|ㄴㄴ+|노노|(안\s*(해|할래|사|살래)|싫어|(사지|하지)\s*마)(요|세요)?|나중에(\s*할게요?)?|no(\s+thanks?)?|nope|nah|((no|nope|nah),?\s+)?(don'?t|not\s+now|(maybe\s+)?later|forget\s+it|never\s*mind)|nvm|👎|❌)$/, 'no'],
];
/** "Show me my balance", "How do I delete my data?", "잔고 보여줘": the wish is in the middle. */
const POLITE = /^(?:please\s+|i\s+(?:want|need|would\s+like)\s+to\s+|i'd\s+like\s+to\s+|(?:how|where)\s+(?:do|can)\s+i\s+|(?:can|could)\s+(?:i|you)\s+)?(?:(?:show|open|see|check)\s+(?:me\s+)?(?:my\s+|the\s+)?)?|\s*(?:좀\s*)?(?:보여\s*줘|보여\s*주세요|알려\s*줘|알려\s*주세요|열어\s*줘|확인|볼래|please)$/g;
/** "Can you trade for me?" It never does. */
const BY_ITSELF = /자동\s*(매매|거래)|알아서\s*(사|팔|매매|거래|투자)|\b(auto|copy)[- ]?trad(e|es|ing)\b|\b(trade|invest) for me\b/;

/** The screen that a sentence asks for, if it does no more than that. */
export function screenOf(raw: string): Intent | undefined {
  const text = raw.trim().toLowerCase().replace(/^\/(\w+)(@\w+)?/, '$1').replace(/[!?.~\s]+$/, '').replace(/\s+/g, ' ').replace(/[’‘`´]/g, "'");
  if (raw.trim() === '?') return { kind: 'help' };
  if (BY_ITSELF.test(text)) return ask('alone');
  for (const said of [text, text.replace(POLITE, '').trim()]) for (const [re, kind] of SCREENS) if (re.test(said)) return { kind };
  return undefined;
}
