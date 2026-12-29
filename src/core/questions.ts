// Questions, as people type them into a chat: "fees?", "is this official?", "수수료 얼마야".
// intent.ts asks here only for sentences that are no order and name no screen, and for those that
// name a trade without wanting one.
import { listed } from './backup.js';

export const TOPICS = ['what', 'real', 'instead', 'private', 'others', 'wait', 'connect', 'safe', 'words', 'cost', 'time', 'where', 'law', 'gone', 'stocks', 'none', 'advice', 'history'] as const;
export type Topic = (typeof TOPICS)[number];
export const isTopic = (x: string | undefined): x is Topic => TOPICS.includes(x as Topic);

/** With what somebody pays in who comes from elsewhere: another wallet, an exchange, a card. */
const CONNECT: [RegExp, RegExp] = [
  /\b(?:connect(?:ing)?|import(?:ing)?) (?:\w+ ){0,2}wallet\b|\bwallet ?connect\b|^(?:bsc|bnb (?:smart )?chain)\W*$|(?<!\bto (?:my |a |the )?)\bmeta ?mask\b|\b(?:credit|debit|bank) (?:card|transfer|account)s?\b|\b(?:pay|buy|fund|deposit)\b.* (?:with|by|using|via) (?:a |my )?(?:card|bank|visa|paypal|apple pay|fiat)\b|\b(?:send|transfer|deposit|pay|buy)\b.* from (?:an? |my )?(?:exchange|binance|upbit|coinbase|bybit|okx|kraken)\b(?!.* to 0x)/,
  /(?:지갑|월렛)\S* ?(?:연결|연동|가져오)|메타 ?마스크(?!로 (?:\S+ )?(?:보내|출금|송금|빼))|(?:카드|원화|현금|계좌 ?이체|토스|페이팔|(?:카카오|네이버|애플) ?페이)(?:로|으로)? ?(?:\S+ )?(?:사|살|산|결제|충전|입금|돼|되|가능)|(?:업비트|빗썸|코인원|바이낸스|바이비트|거래소)에서\S* ?(?:\S+ )?(?:보내|입금|옮|넣|출금|송금)/,
];
/** What others have and this bot has not. */
const NONE: [RegExp, RegExp] = [
  /\b(?:leverage\w*|margin|futures|perps?|perpetuals?|shorting|airdrops?|referrals?|refer a friend|invite (?:codes?|links?|friends?)|promo ?codes?|staking|apy|presale|not on offer|(?:have|has|is there|got) (?:a|an|your own|its own) (?:own )?(?:token|coin))\b|^(?:can i |i want to |let'?s )?(?:go )?(?:long|short) (?:on )?(?!time|ago|term|answer|version|story)\$?[a-z]/,
  /레버리지|마진 ?거래|선물(?! ?(?:하|줄|주|받|로))|공매도|숏(?=$| |치|잡|포지션)|롱(?=$| |치|잡|포지션)|에어 ?드[랍롭]|추천인|초대 ?(?:코드|링크)|친구 ?초대|레퍼럴|스테이킹|(?:자체|너네|니네) ?(?:토큰|코인)|안 ?되는 ?(?:것|거|기능)/,
];

const anyOf = (...signs: RegExp[]) => new RegExp(signs.map((s) => s.source).join('|'));
/** Whether it is there to be used or only to be shown, and whether anybody has: "are you live?", "진짜 돈으로 해 봤어?". */
const REAL: [RegExp, RegExp] = [
  anyOf(
    // "Is it live yet?", "is this for real?". Not "are you real?", which asks for a person.
    /\b(?:are you|is (?:it|this|that|the (?:telegram )?(?:bot|app|page|server)|anomaeasy)) (?:(?:already|now|really|actually|just|only|still|even|all|currently|an?|in|on) )*(?:live|launched|released|deployed|hosted|online|running|working|demo|prototype|mock-?up|beta|production)\b(?! prices?\b)/,
    /\bis (?:it|this|that|the (?:bot|app)) (?:(?:really|actually|even|for) )*real\b|\b(?:test|main)-?net\b/,
    // "When do you launch?"
    /\bwhen (?:does|do|will|is|are) (?:it|this|you|the (?:bot|app)) (?:(?:go|going|be) )?(?:live|launch\w*|out|released?|available)\b|\b(?:launch|release) date\b/,
    // "Can I find you on Telegram?"
    /\b(?:find|use|reach|try|open|start|available|live) (?:(?:it|this|you|the bot|already|now) )*(?:on|in) telegram\b|\bwhere(?:'s| is| can i find) the (?:telegram )?bot\b|\bcan (?:i|we|anyone|people) (?:already |really )?use (?:it|this|you|the (?:bot|app)) (?:now|yet|already|today)\b/,
    // "Did you test this with real money?"
    /\b(?:has|have|was|were|did|is) (?:it|this|that|you|any(?:one|body)|some(?:one|body)|the (?:bot|app))\b.*\b(?:tested|test (?:it|this|that)|(?:tried|used) (?:it|this|that)|been (?:used|tried)|proven)\b|\b(?:works?|tested|tried|used?) (?:\w+ ){0,2}with (?:real|actual) (?:money|funds|usdt)\b/,
    /\bhow many (?:real |actual )?(?:trades|swaps) (?:have|has|did) (?:you|it|the bot|any(?:one|body))\b|\bare (?:these|those|they) real trades\b/,
    // "Does it really work?" How it works is another question.
    /^(?:so |and |but |ok )?does (?:it|this|that|the (?:bot|app)) (?:(?:really|actually|even) )?work(?: (?:now|yet|already|for real|at all|(?:on|in) telegram))?\W*$/,
  ),
  anyOf(
    /데모(?:야|예|인|임|지|죠|\?|$)|시제품|프로토타입|베타(?:야|예|인|임|버전| |테스트|\?|$)|(?:테스트|메인) ?넷/,
    // A coin may come out, too.
    /(?:출시|런칭|론칭|오픈(?! ?소스))(?!\S* ?(?:코인|종목|주식|토큰))|언제 ?(?:쯤 ?)?열|열려 ?있|열렸|아직 ?안 ?열/,
    /텔레그램에서?(?:도|는)? ?(?:(?:이미|벌써|지금|진짜|정말) ?)*(?:돼|되(?:나|는|니)|됩|열|있|쓸 ?수|써 ?볼)|(?:봇|서버)\S* ?(?:어디 ?있|켜져|켜 ?있|돌아가|열려)|^(?:지금|이제|벌써|바로) ?(?:바로 ?)?(?:쓸|써 ?볼|사용할) ?수 ?있(?!는)/,
    // "진짜 돈으로 해 봤어?" asks. "진짜 돈으로 할래" is a wish.
    /(?:진짜|실제) ?(?:돈|거래)\S*(?: \S+)? ?(?:해 ?봤|해 ?본|써 ?봤|써 ?본|돌려 ?봤|테스트|시험|검증|했어|했나|했습|한 ?적)|테스트\S* ?(?:해 ?봤|했|됐|된|해 ?본)/,
    /(?:실제로|정말|진짜(?:로)?) ?(?:\S+ )?(?:돼|되(?:나|는|니|냐|지|요|죠)|됩|작동|동작|돌아가|써 ?봤|거래해 ?봤)|^(?:이거|이게|이건|여기) ?(?:진짜|실화|리얼)(?:야|예요|에요|인가|냐|임|입니까)/,
  ),
];
/** What everybody else does, and whether one may do the same: "what are others buying", "고래 따라 사고 싶어". */
const OTHERS: [RegExp, RegExp] = [
  /\bcopy ?trad(?:e|es|er|ers|ing)\b|\b(?:copy|copies|copying|mirror|mirroring|follow|following) (?!(?:\w+ ){0,2}(?:address|account|order|hash|link|id)\b|my wallet\b)(?:(?:a|the|an?other|other|some|smart|big|my|someone'?s?|somebody'?s?|people'?s|what) )*(?:trad(?:e|es|er|ers|ing)|whales?|wallets?|people|others|money|influencers?|kols?|me)\b|\bwhat (?:are|do|did|is|have) (?:the )?(?:other(?:s| people| users| traders)?|people|whales?|every(?:one|body)|smart money|most (?:people|users|traders))\b(?!.*\b(?:see|sees|seeing|seen|know|knows|learn|find|tell|think|notice|read|say|view)\b).*\b(?:buy|buying|bought|sell|selling|sold|trad(?:e|es|ed|ing)|hold|holding)\b|\b(?:most|top|highest)[- ](?:traded|held|bought) (?:coins?|tokens?|stocks?)\b/,
  /(?:^|\s)(?:남|남들|다른 ?(?:사람|이용자)(?:들)?|고래(?:들)?|다들|사람들)(?:은|는|이|가)? ?(?:지금 |요즘 |주로 |보통 )?(?:뭐|뭘|무엇|무슨|어떤|어느)\S* ?(?:\S+ )?(?:사(?:$|[?\s는나요고])|샀|산|거래|보유|갖|가지)|(?:남|남들|고래|지갑|거래|매매|트레이더|사람)\S* (?:\S+ )?따라 ?(?:사|살|하|할|해|거래|매매|투자)|카피 ?(?:트레이딩|트레이드|매매)|(?<!(?:^|\s)(?:내|제|나|저|너무)\S* (?:.* )?)(?:제일|가장|많이) ?(?:많이 )?(?:거래(?:되|돼|된|하)|산|사는|사고 ?있는|보유한|들고 ?있는)\S* ?(?:코인|종목|거|것|토큰|주식|$)/,
];

/** What gives a question away, in English and in Korean. The first that fits counts: "I lost my phone, is my money safe?" is about the phone. */
const SIGNS: Array<[Topic | 'deposit' | 'withdraw', RegExp, RegExp]> = [
  ['connect', ...CONNECT],
  ['none', ...NONE],
  [
    'instead',
    /\b(?:instead of|rather than|why not|better than|different from|difference|have (?:its|their) own|my (?:own |existing )?anoma ?pay account)\b.*(?:anoma|app|bot|here|$)|\banoma\w* .*\b(?:own (?:app|bot)|telegram bot)\b/,
    /(?:아노마 ?페이|anoma ?pay).*(?:앱|계좌|계정|봇|차이|말고|대신|있는데|되지)/,
  ],
  // Money that did not come: its screen says how it goes, and what has arrived.
  [
    'deposit',
    /\b(?:sent|deposit\w*|transferred|paid in)\b.*(?:n't|\b(?:not|never|nothing|missing|where))\b|\bnot (?:arrived?|showing|received)\b|\bwhere (?:do|can) i (?:get|find|buy) (?:some )?usdt\b/,
    /(?:입금|돈|송금|보냈)\S* (?:\S+ )?안 ?(?:와|왔|보여|보이|떠|뜨|나와|도착)|안 ?들어[왔와오]|어디로 ?(?:\S+ )?(?:보내|넣|입금)/,
  ],
  [
    'wait',
    /\b(?:how (?:long|many (?:days|hours))|when|why|do i|should i|must i|have to|need to)\b.*\bwait(?:ing)?\b(?!.*\b(?:finish\w*|done|complet\w*|arriv\w*|confirm\w*|go through)\b)|\b(?:how (?:long|soon)|when)\b.*\bafter (?:a |the |my |i )?(?:deposit\w*|put\w*|pay\w*)|\bwhen (?:should|can|do|may|must) i (?:start |make )?(?:a |my |the )?(?:first )?trad(?:e|ing)\b|\b(?:well|better) hidden\b|\bhide better\b|\b(?:until|when|how long)\b.* hidden\b|\b(?:hard|hardly|easy|easily)\b.*\blink(?:ed)?\b|\blucky guess\b|\bnarrow\w*\b|\bcount\w* (?:the )?other|\bcrowd\b|\banonymity set\b|\bhow many (?:people|users|others|traders)\b/,
    /쉽게 ?알 ?수|짐작(?:으로)?|좁(?:힌|힐|혀|아|은)|어떻게 ?(?:세|셌|셉)|언제(?:쯤)? ?숨|왜 ?기다|며칠|몇 ?일(?!전)|얼마나 ?(?:오래 ?)?기다|기다려야|언제(?:쯤|부터)? ?(?:거래|매매)(?!.*(?:끝|완료|체결))|지금 ?(?:바로 ?)?(?:거래|매매)\S* ?(?:돼|되|괜찮|될까)|(?:입금|넣)\S* (?:\S+ )?(?:바로|곧바로|곧장|언제|얼마나(?! ?걸))|잘? ?숨[기을] ?(?:좋을 ?)?때|몇 ?명|(?:사용자|이용자|유저) ?수/,
  ],
  [
    'words',
    /\b(?:seed|mnemonic|recovery|back ?up|restore|private keys?|secret (?:keys?|phrase|words?)|24 words|(?:lost|lose|losing|forgot|forget|find|where are|what are) (?:my |the )?words|password|log ?in|(?:lost|lose|losing|broke|change[ds]?|new|two|both|second|another|other|different) (?:my |a |the )?(?:phones?|devices?)|(?:phone|device) (?:is |was |got |gets )?(?:lost|stolen|broken|dies|died))\b/,
    /시드|니모닉|복구|복원|되찾|백업|(?:개인|비밀|프라이빗) ?키|단어|비밀 ?번호|비번|로그인|(?:폰|기기)[을를이가은는]? ?(?:잃|분실|잊|바꾸|바꿨|바뀌|고장|도난|훔|깨)|(?:새|다른|두) ?(?:폰|핸드폰|휴대폰|기기)|기기 ?변경/,
  ],
  [
    'safe',
    /\b(?:safe|safety|safely|secure|security|hack(?:s|ed|ers?|ing)?|steal(?:s|ing)?|stolen|scam\w*|legit|rug(?:pull)?|trust(?:ed|worthy)?|audit(?:s|ed)?|why (?:do|does|can|should|must) .*\b(?:see|know|watch|read|look at)\b.*\b(?:my (?:balance|account|money|trades|coins)|everything)|custody|(?:non-?)?custodial|risk(?:s|y)?|keys?|lose (?:my |all )*(?:money|funds)|a lot of money|run(?:s|ning)? away|exit scam|rug me|can you (?:really )?not (?:take|touch|spend|move) my)\b/,
    /왜 ?(?:\S+ )*(?:잔고|계좌|거래|돈)\S*(?: (?:\S+ )?)?(?:보|봐|볼|아는|알)|(?:잔고|계좌|거래|돈)\S* ?왜 ?(?:보|봐|볼|아는|알)|안전|보안|해킹|해커|훔쳐|훔치|먹튀|사기(?:야|인|예|이|임|냐|는|죠|꾼|아)|믿을|믿어도|믿고|위험|열쇠|(?:^| )키[는를가은] |떼먹|튀면|도망|큰 ?돈|(?:가져|빼)(?:가|갈)/,
  ],
  ['real', ...REAL],
  [
    'law',
    /\b(?:(?:around|evad\w*|avoid\w*|bypass\w*|break\w*) (?:the |any )?(?:rules?|laws?|regulations?|sanctions?|kyc|taxes)|(?:money )?launder\w*|aml|sanction(?:s|ed)|regulat\w+|complian\w+|criminals?|tax evasion|mixer|tornado(?: cash)?)\b/,
    /규제|(?:자금 ?)?세탁|탈세|범죄|(?:규칙|법)[을이]? ?(?:피|어기)|믹서|토네이도/,
  ],
  [
    'gone',
    /\b(?:disappears?|vanish(?:es)?|offline|(?:shuts?|goes) down|(?:is|are) (?:the |your )?(?:anoma ?pay|bot|servers?|service|app|wallet|site|it|this) down|goes (?:away|bankrupt)|stops? (?:working|running)|(?:if|when) .*(?:stops?|closes?|gone|dies|fails?))\b/,
    /(?:봇|서버|페이|서비스|회사|아노마)\S* ?(?:사라|없어|망하|망해|망할|멈추|멈춰|멈출|꺼지|꺼져|닫|중단|종료|죽|파산)|(?:사라지|없어지|망하|멈추)면/,
  ],
  [
    'time',
    /\b(?:how (?:long|fast|quick|slow)|slow(?:er)?|fast(?:er)?|quick(?:er)?|speed|stuck|pending|takes? (?:so |too |this )?long|snip(?:e|er|ing)|did (?:it|that) (?:work|go through))\b/,
    /얼마나 ?걸|오래 ?걸|시간[이은]? ?(?:얼마나|오래|걸)|느려|느린|느리|빨라|빠르|빠른|속도|몇 ?(?:분|초)|언제 ?(?:끝|완료|체결)|안 ?끝나|멈췄|멈춘|스나이[핑퍼]/,
  ],
  ['cost', /\b(?:fees?|gas|slippage|commissions?|costs?|charges?|expensive|free|minimum|mev|front[- ]?run\w*|sandwich\w*|business model|revenue|how do (?:you|they) (?:make|earn) money)\b|^how much(?: is (?:it|this))?\W*$/, /수수료|가스비|슬리피지|비용|공짜|무료|떼(?:가|어)|최소 ?(?:금액|주문|거래|얼마|몇)|수익 ?모델|돈 ?(?:은 |을 )?어떻게 ?벌|프론트 ?러닝|샌드위치|^(?:이거 ?|이건 ?)?얼마(?:야|예요|에요|죠|지|인가요?|입니까)?\W*$/],
  [
    'private',
    /\b(?:private|privately|privacy|anonym\w*|track(?:s|ed|ing|able)?|trac(?:e|es|ed|eable|ing)|visible|hidden|hides?|public(?:ly)?(?: record)?|on-?chain|bscscan|zk|zero[- ]knowledge|gdpr|(?:my |log(?:s|ging)? (?:my )?)ip(?: address)?|(?:who|can|could|do|does|will) (?!i\b|you know\b).*\b(?:sees?|knows?|find out|read|tell (?:that|who|it)|find me|follow me))\b/,
    /익명|영지식|(?:^| )zk|아이피|개인 ?정보|추적|프라이버시|사생활|공개|들키|(?:주소|정보|이름)\S* (?:다 )?(?:보여|보이|봐|보나)|(?:누가|남이|남들이|남한테|다른 ?사람|바이낸스|정부|국세청|경찰|텔레그램|친구).*(?:알|볼|봐|보|읽)|(?:숨|가려|감춰)\S* ?(?:지|져|졌|줘|주|나|돼|되)|티 ?(?:나|안)|보이(?:나|냐|니|는|지|죠)|(?:안|진짜|정말|다) 보여|주소\S* 보여/,
  ],
  ['stocks', /\b(?:real|actual) (?:shares?|stocks?)\b|\b(?:stocks?|shares?)\b.*\breal\b|\bdividends?\b/, /진짜 ?주식|주식.*(?:진짜|실제)|배당/],
  ['advice', /\b(?:recommend\w*|suggest\w*|advice|gainers?|trending|predict\w*|(?:what|which)\b.*\b(?:buy|good|best)|(?:best|good|hot|popular) (?:coins?|tokens?|stocks?)|what(?:'?s| is) (?:hot|popular|pumping|mooning)|(?:the|bull|bear) market|w(?:h)?en moon)\b/, /추천(?!인)|전망|유망|급등주|좋은 ?(?:코인|종목|주식)|뭐가 ?(?:좋|오를)|뜨는|뜰 ?(?:코인|종목)|(?:많이|제일|가장) ?(?:오른|올랐|떨어진|내린)|핫한|인기|잘 ?나가|시장(?!가)|장 ?(?:어때|분위기)|떡상|\d+ ?배 ?갈/],
  ['history', /\b(?:history|transactions?|trades|(?:last|recent) trade|past orders|statement|export|csv|tax(?:es)?)\b/, /내역|기록|세금|영수증|(?:내|지난|최근|마지막) ?거래/],
  [
    'where',
    /\b(?:kyc|passport|id card|identity|verif\w+|sign ?up|regist\w+|e-?mail|phone number|how old|under ?age|minor|country|countries|(?:in|from) the us|usa|united states|america|region|available in|(?:il)?legal|allow(?:s|ed)?|banned|who can use|where (?:can i use|does (?:it|this) work))\b/,
    /신분증|(?<!수익 ?)인증|가입|이메일|전화번호|나이|미성년|몇 ?살|나라|국가|미국|한국|해외|외국|합법|불법|허용|금지|(?:누가|어디서?) ?(?:쓸|쓰|써|사용|돼|되)/,
  ],
  [
    'what',
    /\b(?:what(?:'?s| is| are) (?:this|that|you|it|the bot|anoma\w*)|who (?:are you|made|makes|built|runs|owns|created|is behind)|are you (?:an? |the )?(?:bot|human|real|robot|person|ai|binance|anoma\w*|telegram)|official|unofficial|anoma ?pay|open ?source|source code|github|about (?:you|this bot)|different|why should i use|make this|the team|roadmap|hackathon|how (?:does|do) anoma\w* work)\b/,
    /(?:너|넌|이거|이건|이게|봇)[은는이]? ?(?:대체 |도대체 )?(?:뭐|누구|뭔|무엇|무슨|정체)|공식|누가 ?만(?:들|든)|만든 ?(?:사람|곳|데|것|거)|(?:개발|운영|제작)자|해커톤|로드맵|소스|깃허브|아노마 ?페이|아노마[가는란]? ?(?:뭐|무엇|뭔|뭡)|사람(?:이야|이에요|이세요|인가| 있)|차이|뭐가 ?(?:달라|다르|다른)|왜 ?(?:써|쓰)/,
  ],
  ['withdraw', /\b(?:withdraw\w*|(?:get|take|move|pull) (?:my |all |the )*(?:money|funds|usdt) (?:out|back))\b/, /출금|인출|돈\S*(?: (?:\S+ )?)?(?:빼|뺄|뽑|꺼내)/],
  ['deposit', /\b(?:deposit\w*|top ?up|(?:add|put in|fund) (?:my )?(?:money|funds|usdt|account|wallet)|bep-?20)\b/, /입금|충전|돈\S*(?: (?:\S+ )?)?넣/],
];

/** Sentences with a word of a trade in them that ask for none: "Can you spend my money?", "My trade is stuck". */
const NO_ORDER: Array<[Topic | 'deposit', RegExp]> = [
  ...CONNECT.map((sign): [Topic, RegExp] => ['connect', sign]),
  ...NONE.map((sign): [Topic, RegExp] => ['none', sign]),
  ...OTHERS.map((sign): [Topic, RegExp] => ['others', sign]),
  ['cost', /\bminimum (?:amount|trade|order|buy|purchase)\b|최소 ?(?:금액|주문|거래|얼마|몇)|얼마부터/],
  ['history', /\b(?:my|the) (?:last|recent|past|previous) trades?\b/],
  ['instead', /\banoma\w*\b.*\b(?:own (?:app|bot)|telegram bot)\b/],
  ['deposit', /\b(?:which|what) (?:network|chain)\b|(?:어느|무슨|어떤) ?(?:네트워크|체인|망)|(?:돈|입금)\S* ?(?:들어왔|왔|됐|되었)(?!으|을)|들어온 ?(?:거|것|돈)(?! ?(?:사|팔))/],
  // The bot itself calls a trade "hard to link". LINK is a coin, too.
  ['wait', /\b(?:hard|hardly|easy|easily)\b.*\blink(?:ed)?\b(?!.*\b(?:me|my)\b)|\blucky guess\b|\bnarrow\w*\b/],
  ['private', /\blink(?:s|ed|ing)? (?:(?:this|that|it|my) (?:\w+ )?)?(?:to|with) (?:me|my)\b/],
  ['safe', /\bcan (?:you|it|the bot|this bot|anyone|anybody|somebody|someone|they|anoma\w*) (?:\w+ )?(?:spend|take|use|move|touch|access) (?:all )?(?:of )?my (?:money|funds|coins|usdt|crypto|balance)\b(?!.*\bto\b)|사기 ?(?:아니|아냐|맞)/],
  ['time', /\b(?:trade|order|swap|it|this)(?:'s| is)? (?:still )?(?:stuck|pending)\b|\bis (?:my|the) (?:trade|order|swap|payment) (?:still )?(?:live|open|active|pending|on its way)\b|\b(?:is|was) (?:it|my (?:trade|order|swap|payment)) (?:done|finished|completed?|filled|through)\b|(?:거래|주문|구매|판매|매수|매도|송금|체결|완료)\S* ?(?:됐|되었|된 ?거|끝났)(?!으|을)/],
  ['cost', /(?<!\b(?:no|without) )\bfees?\??$|수수료[는가은]?\??$/],
];

const ASKS = /\?|^(?:and |so |but |ok |hey |hi |please )?(?:how|what|what's|whats|why|which|who|where|when|is|are|am|can|could|do|does|did|should|will|would|tell me)\b|얼마|어떻|왜|뭐|뭘|뭔|무엇|무슨|언제|누가|누구|어디|어때|(?:나요|까요?|냐|니|죠|되나|돼|되|임)$|알려/;
/** "Should I buy PEPE?", "페페 오를까?": whoever asks this wants an opinion, and must not be handed an order. */
const OPINION = /\bshould i (?:buy|sell|trade|invest|hold|get)\b|\bwhen (?:do|can|to) (?:i )?(?:buy|sell|trade)\b|언제 ?(?:\S+ )?(?:사|팔)(?:아?야|면) ?(?:좋|돼|되|할|하)|\bwhat to buy\b|\b(?:buy|get|pick|choose) (?:me )?(?:something|anything|the best|a good)\b|\b(?:is|are) .*\bgood (?:buy|investment|time|idea|coin|token)\b|^(?:will|is|are|does|do|can) (?!.*\b(?:alert|tell|notify|remind|if|when|buy|sell)\b).*\b(?:go(?:ing)?(?: to go)? (?:up|down)|pump|dump|moon|rise|crash)\b|(?:^|\s)(?:뭐|뭘|무엇을|어떤 ?거|어느 ?거) ?(?:사지|살까|사야|사면)|추천(?!인)|(?:사면|팔면) ?(?:\S+ )?(?:(?:돈 ?)?벌|돈 ?(?:버|돼|되)|이득|이익|손해|수익)|(?:살까|팔까) 말까|오를까|떨어질까|내릴까|(?:오를|떨어질|내릴) ?(?:것|거) ?같|(?:사|팔아)도 ?(?:돼|되|될|괜찮)/;
/** Words that ask. They are no name of a coin: "How do I buy?" */
const ASKING = /^(?:how|what|what's|whats|which|where|why|who|should|어떻게|어떡해|어디|어디서|뭐|뭐야|뭐라고|뭘|뭐를|무엇을|무엇|무슨|어떤|왜|(?:방)?법[은이을]?)$/;

const tidied = (raw: string) => raw.normalize('NFKC').toLowerCase().replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').trim();

export const isAsking = (word: string): boolean => ASKING.test(word);
export const isQuestion = (raw: string): boolean => {
  const text = tidied(raw);
  return ASKS.test(text) || ASKS.test(text.replace(/[!.~\s]+$/, ''));
};
export const wantsOpinion = (raw: string): boolean => OPINION.test(tidied(raw));
export const isNoOrder = (raw: string): Topic | 'deposit' | undefined => NO_ORDER.find(([, sign]) => sign.test(tidied(raw)))?.[0];

/** What somebody wants to know, as far as a word gives it away. */
export function topicOf(raw: string): Topic | 'deposit' | 'withdraw' | undefined {
  // Nothing but words of the list that the 24 words come from may be somebody's secret, whatever it seems to ask.
  const { words, known } = listed(raw);
  if (words >= 3 && known === words) return undefined;
  const text = tidied(raw);
  return SIGNS.find(([, english, korean]) => english.test(text) || korean.test(text))?.[0];
}
