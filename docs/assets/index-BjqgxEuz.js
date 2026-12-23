(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function n(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(s){if(s.ep)return;s.ep=!0;const a=n(s);fetch(s.href,a)}})();const Mn=[{chain:"bsc",chainId:56,caip2ChainId:"eip155:56",enabled:!0,testnet:!1,protocolAdapterAddress:"0x96F77C57a9fD3C3bD9fa249dEd3D81335BFD053b",trivialLogicVerifyingKey:"f89e46714963f36128f3954890e30e6c85212c3a33c57714664d85741e7cc78e",transferLogicVerifyingKey:"bcab4a348e091a47923a602d09d79077ff8a31f227355c9acdf628b6900db9f3",forwarderAddress:"0x4902fdf89caa9f5957892367fe6ef2fa65daa607",percentageFee:0,feeDiscoveryPk:"02fd2a878febe36d6f57169e690bcaf8a928c677e41c6e6217a605d6a4b89a960d",feeEncryptionPk:"023b99eaf171f57ff084294bdaf344b38b432a33b3e1398d750b3ce37ff3f269dd",feeAuthorityPk:"03686d8de6a67b1a968341f0905262a14390ed15fe3cd162ceb81b3d4fdf47fd5c",feeNullifierKeyCommitment:"74df491f5ab2a755887cb75e4c6d6562d237bd13a9ae72f9539e6cd290de994b",genericCallForwarderAddress:"0xd6809e7fee86a353986ddda268d081559b722bcc",genericCallLogicVerifyingKey:"3f3c5332e8a24ab34a30884f6761e1cb4eca8293f991e5a3a141b8e5a3ccf09f",tokens:[{symbol:"USDC",name:"USD Coin",decimals:18,address:"0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"ETH",name:"Ethereum Token",decimals:18,address:"0x2170ed0880ac9a755fd29b2688956bd959f933f8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USDT",name:"Tether USD",decimals:18,address:"0x55d398326f99059ff775485246999027b3197955",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"XAN",name:"Anoma",decimals:18,address:"0x7427bd9542e64d1ac207a540cfce194b7390a07f",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"XAUM",name:"Matrixdock Gold",decimals:18,address:"0x23ae4fd8e7844cdbc97775496ebd0e8248656028",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WBNB",name:"Wrapped BNB",decimals:18,address:"0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"LINK",name:"Chainlink",decimals:18,address:"0xf8a0bf9cf54bb92f17374d9e9a321e6a111a51bd",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"UNI",name:"Uniswap",decimals:18,address:"0xbf5140a22578168fd562dccf235e5d43a02ce9b1",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"AAVE",name:"Aave",decimals:18,address:"0xfb6115445bff7b52feb98650c87f44907e58f802",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"USDe",name:"Ethena USDe",decimals:18,address:"0x5d3a1ff2b6bab83b63cd9ad0787074081a52ef34",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WLFI",name:"World Liberty Financial",decimals:18,address:"0x47474747477b199288bf72a1d702f7fe0fb1deea",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USD1",name:"World Liberty Financial USD",decimals:18,address:"0x8d0d000ee44948fc98c9b98a4fa4921476f08b0d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"PEPE",name:"Pepe",decimals:18,address:"0x25d887ce7a35172c62febfd67a1856f20faebb00",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"币安人生",name:"BinanceLife",decimals:18,address:"0x924fa68a0fc644485b8df8abfa0a41c2e7744444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"FLOKI",name:"Floki",decimals:9,address:"0xfb5b838b6cfeedc2873ab27866079ac55363d37e",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"CHEEMS",name:"Cheems",decimals:18,address:"0x0df0587216a4a1bb7d5082fdc491d93d2dd4b413",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"$BANANA",name:"Banana For Scale",decimals:18,address:"0x3d4f0513e8a29669b960f9dbca61861548a9a760",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"BABYDOGE",name:"Baby Doge Coin",decimals:9,address:"0xc748673057861a797275cd8a068abb95a902e8de",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"MUBARAK",name:"Mubarak",decimals:18,address:"0x5c85d6c6825ab4032337f11ee92a72df936b46f6",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"TUT",name:"Tutorial",decimals:18,address:"0xcaae2a2f939f51d97cdfa9a86e79e3f085b799f3",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"BROCCOLI",name:"Broccoli",decimals:18,address:"0x6d5ad1592ed9d6d1df9b93c793ab759573ed6714",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"哈基米",name:"Hajimi",decimals:18,address:"0x82ec31d69b3c289e541b50e30681fd1acad24444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"龙虾",name:"Lobster",decimals:18,address:"0xeccbb861c0dda7efd964010085488b69317e4444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"QQQB",name:"Invesqo QQQ",decimals:18,address:"0x205812cdbed920aff76c6580abd681a46d11efc7",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPCXB",name:"SpaceX",decimals:18,address:"0xbe9d156892e55e7154bcd3cb0fea677f9d3103e1",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPYB",name:"S&P 500 ETF",decimals:18,address:"0x7138b48df7d98d7e3cc221bfe7192d0a178182d8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"CRCLB",name:"Circle",decimals:18,address:"0x80f3d493ebce97e343c53d29a137942416b4ffc0",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"MUB",name:"Micron",decimals:18,address:"0xcdf2f3e0fa43c47a6662a91c9e4a7c5f69762699",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"TSLAB",name:"Tesla",decimals:18,address:"0x5b1910eaad6450e50f816082aa078c41f10c292f",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"NVDAB",name:"NVIDIA",decimals:18,address:"0x02fca66c1d1afb4e2a7884261eb00f63598a7436",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SNDKB",name:"Sandisk",decimals:18,address:"0x3ee4df61bd4f867e349beae8bfe07bc31b4850fb",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"MSTRB",name:"Strategy",decimals:18,address:"0xe87afb3076aeb0f9b14e368de8145ae6a2826a14",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"GMEB",name:"GameStop",decimals:18,address:"0x46ceefda28dd7207059ed19b0acdc026955bb15c",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"AAPLB",name:"Apple",decimals:18,address:"0x431a3bee82e2ca41e49895cbece5bb0f76a89b7a",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"BNCB",name:"CEA Industries",decimals:18,address:"0x4902c5ebc598265ed2212b559b042de8a5eeec3f",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"}],settings:{maxResources:50}}],Nn={configurations:Mn},On="bsc",te="USDT",Cn=Nn;function Dn(e,t=On){const n=e.configurations.find(o=>o.chain===t&&o.enabled);if(!n)throw new Error(`AnomaPay does not list network "${t}" as enabled`);return n}function Qt(e){return e.tokens.filter(t=>t.swapProviders.length>0)}const Et={bnb:"WBNB",비앤비:"WBNB",비엔비:"WBNB",바이낸스코인:"WBNB",binancecoin:"WBNB",이더:"ETH",이더리움:"ETH",ether:"ETH",ethereum:"ETH",테더:"USDT",달러:"USDT",페페:"PEPE",플로키:"FLOKI",베이비도지:"BABYDOGE",침스:"CHEEMS",바나나:"$BANANA",banana:"$BANANA",무바라크:"MUBARAK",브로콜리:"BROCCOLI",튜토리얼:"TUT",하키미:"哈基米",hajimi:"哈基米",랍스터:"龙虾",lobster:"龙虾",바이낸스라이프:"币安人生",binancelife:"币安人生",금:"XAUM",골드:"XAUM",gold:"XAUM",아노마:"XAN",anoma:"XAN",월드리버티:"WLFI",worldliberty:"WLFI",체인링크:"LINK",링크:"LINK",유니스왑:"UNI",유니:"UNI",에이브:"AAVE",테슬라:"TSLAB",tesla:"TSLAB",엔비디아:"NVDAB",엔비:"NVDAB",nvidia:"NVDAB",애플:"AAPLB",apple:"AAPLB",스페이스x:"SPCXB",스페이스엑스:"SPCXB",spacex:"SPCXB",서클:"CRCLB",써클:"CRCLB",circle:"CRCLB",마이크론:"MUB",micron:"MUB",게임스탑:"GMEB",gamestop:"GMEB",샌디스크:"SNDKB",sandisk:"SNDKB",나스닥:"QQQB",nasdaq:"QQQB",에스앤피:"SPYB",sp500:"SPYB","s&p":"SPYB","s&p500":"SPYB",스트래티지:"MSTRB",마이크로스트래티지:"MSTRB",strategy:"MSTRB",microstrategy:"MSTRB",tsla:"TSLAB",nvda:"NVDAB",aapl:"AAPLB",spcx:"SPCXB",crcl:"CRCLB",mu:"MUB",gme:"GMEB",sndk:"SNDKB",qqq:"QQQB",spy:"SPYB",mstr:"MSTRB",bnc:"BNCB",cea:"BNCB",cea인더스트리:"BNCB"};function Ln(e,t){const n=t.trim().toLowerCase();if(!n)return;const o=s=>e.tokens.find(a=>a.symbol.toLowerCase()===s.toLowerCase());return o(n)??o(`$${n}`)??(Object.hasOwn(Et,n)?o(Et[n]):void 0)??e.tokens.find(s=>s.address.toLowerCase()===n)??e.tokens.find(s=>s.name.toLowerCase()===n)}const rt={USDT:{emoji:"💵",shelf:"cash"},USDC:{emoji:"💵",shelf:"cash"},USD1:{emoji:"💵",shelf:"cash"},USDe:{emoji:"💵",shelf:"cash"},WBNB:{emoji:"🔶",shelf:"coin",short:"BNB",name:"BNB",ko:"비앤비"},ETH:{emoji:"💎",shelf:"coin",name:"Ethereum",ko:"이더리움"},XAN:{emoji:"🕶️",shelf:"coin",name:"Anoma",ko:"아노마"},XAUM:{emoji:"🥇",shelf:"coin",name:"Gold",ko:"금"},LINK:{emoji:"🔗",shelf:"coin",name:"Chainlink",ko:"체인링크"},UNI:{emoji:"🦄",shelf:"coin",name:"Uniswap",ko:"유니스왑"},AAVE:{emoji:"👻",shelf:"coin",name:"Aave",ko:"에이브"},WLFI:{emoji:"🦅",shelf:"coin",name:"World Liberty",ko:"월드리버티"},PEPE:{emoji:"🐸",shelf:"meme",name:"Pepe",ko:"페페"},FLOKI:{emoji:"🐕",shelf:"meme",name:"Floki",ko:"플로키"},CHEEMS:{emoji:"🐶",shelf:"meme",name:"Cheems",ko:"침스"},BABYDOGE:{emoji:"🐾",shelf:"meme",name:"Baby Doge",ko:"베이비도지"},$BANANA:{emoji:"🍌",shelf:"meme",short:"BANANA",name:"Banana",ko:"바나나"},MUBARAK:{emoji:"🌙",shelf:"meme",name:"Mubarak",ko:"무바라크"},TUT:{emoji:"🎓",shelf:"meme",name:"Tutorial",ko:"튜토리얼"},BROCCOLI:{emoji:"🥦",shelf:"meme",name:"Broccoli",ko:"브로콜리"},币安人生:{emoji:"🌴",shelf:"meme",short:"BinanceLife",name:"BinanceLife (币安人生)",ko:"바이낸스라이프"},哈基米:{emoji:"🐱",shelf:"meme",short:"Hajimi",name:"Hajimi (哈基米)",ko:"하지미"},龙虾:{emoji:"🦞",shelf:"meme",short:"Lobster",name:"Lobster (龙虾)",ko:"랍스터"},QQQB:{emoji:"📊",shelf:"stock",name:"Nasdaq 100",ko:"나스닥 100"},SPYB:{emoji:"🏛️",shelf:"stock",name:"S&P 500",ko:"S&P 500"},TSLAB:{emoji:"🚗",shelf:"stock",name:"Tesla",ko:"테슬라"},NVDAB:{emoji:"🎮",shelf:"stock",name:"NVIDIA",ko:"엔비디아"},AAPLB:{emoji:"🍎",shelf:"stock",name:"Apple",ko:"애플"},SPCXB:{emoji:"🚀",shelf:"stock",name:"SpaceX",ko:"스페이스X"},CRCLB:{emoji:"⭕",shelf:"stock",name:"Circle",ko:"서클"},MUB:{emoji:"🧠",shelf:"stock",name:"Micron",ko:"마이크론"},SNDKB:{emoji:"💾",shelf:"stock",name:"Sandisk",ko:"샌디스크"},MSTRB:{emoji:"🟠",shelf:"stock",name:"Strategy",ko:"스트래티지"},GMEB:{emoji:"🕹️",shelf:"stock",name:"GameStop",ko:"게임스탑"},BNCB:{emoji:"🏦",shelf:"stock",name:"CEA Industries",ko:"CEA 인더스트리"}};function xe(e,t="en",n){const o=Object.hasOwn(rt,e)?rt[e]:void 0,s=o?.short??e,a=(t==="ko"?o?.ko:void 0)??o?.name??n?.name??e;return{symbol:e,emoji:o?.emoji??"🪙",shelf:o?.shelf??(n?.kind==="bstock"?"stock":"coin"),short:s,name:a}}const le=e=>e.shelf==="stock"?e.name:e.short;function it(e,t,n="en"){const o=Object.keys(rt),s=a=>o.includes(a)?o.indexOf(a):o.length;return Qt(e).map(a=>xe(a.symbol,n,a)).filter(a=>a.shelf===t).sort((a,r)=>s(a.symbol)-s(r.symbol))}class In extends Error{constructor(t){super(`No answer within ${Math.round(t/1e3)} seconds`),this.name="NoAnswer"}}async function Xt(e,t){const n=new AbortController;let o;const s=new Promise((a,r)=>{o=setTimeout(()=>{r(new In(e)),n.abort()},e)});try{return await Promise.race([t(n.signal),s])}finally{clearTimeout(o)}}const Un=["https://bsc.rpc.sentio.xyz","https://bsc.api.pocket.network"],jn="0xc44956d1",Ie=6e5;function Zt(e,t){const[n,o]=[Math.ceil(e/Ie)*Ie,Math.floor(t/Ie)*Ie];return n<o?{from:n,to:o}:void 0}class Rn{constructor(t,n=(a,r)=>fetch(a,r),o=Un,s=Date.now){this.adapter=t,this.fetchFn=n,this.nodes=o,this.now=s}last;async ask(t,n){let o;for(const s of this.nodes)try{const a=await Xt(8e3,async r=>await(await this.fetchFn(s,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({jsonrpc:"2.0",id:1,method:t,params:n}),signal:r})).json());if(a.result!==void 0&&a.result!==null)return a.result;o=new Error(a.error?.message??"no answer")}catch(a){o=a}throw o}countAt=async t=>Number(BigInt(await this.ask("eth_call",[{to:this.adapter,data:jn},`0x${t.toString(16)}`])));timeOf=async t=>Number(BigInt((await this.ask("eth_getBlockByNumber",[`0x${t.toString(16)}`,!1])).timestamp))*1e3;async read(){if(this.last&&this.now()-this.last.crowd.at<6e5)return this.last.crowd;const t=Number(BigInt(await this.ask("eth_blockNumber",[]))),[n,o]=await Promise.all([this.timeOf(t),this.timeOf(t-19e4)]),s=(n-o)/19e4,a=d=>t-Math.round(d/s),[r,i,l]=await Promise.all([this.countAt(t),this.countAt(a(864e5)),this.countAt(a(7*864e5))]),g={total:r,day:r-i,week:r-l,at:this.now()};return this.last={crowd:g,head:t,headAt:n,msPerBlock:s},g}async between(t,n){const o=Zt(t,n);if(!o)throw new Error("too short a time to count");await this.read();const[s,a]=await Promise.all([o.from,o.to].map(async r=>this.countAt(await this.blockAt(r))));return Math.max(0,a-s)}async blockAt(t){const{head:n,headAt:o,msPerBlock:s}=this.last,a=(g,d,k)=>Math.min(n,g+Math.round((t-d)/k));let r=a(n,o,s);if(o-t<864e5)return r;let[i,l]=[n,o];for(let g=0;g<4;g++){const d=await this.timeOf(r);if(Math.abs(d-t)<6e4||r===i)break;const k=(l-d)/(i-r);[i,l]=[r,d],r=a(r,d,k)}return r}}const De=e=>e.includes(".")?e.replace(/0+$/,"").replace(/\.$/,""):e,Be=e=>{const[t,n]=e.split(".");return t.replace(/\B(?=(\d{3})+(?!\d))/g,",")+(n?`.${n}`:"")},Mt=e=>e.toLocaleString("en-US",{useGrouping:!1,maximumFractionDigits:18}),Ge=(e,t)=>Math.floor(e*10**t*(1+1e-12))/10**t;function ke(e){return Be(De(e.toFixed(2)))}function Wn(e){return e>0&&e<.01?"<$0.01":`${e<0?"−":""}$${Be(Math.abs(e).toFixed(2))}`}function Te(e){return e>=1e3?Be(Math.floor(e).toString()):e>=1?Be(De(e.toFixed(4))):se(e)}const Jt=e=>Math.min(18,Math.max(2,3-Math.floor(Math.log10(e))));function se(e){return e<=0||!Number.isFinite(e)?"0":e>=1e3?Be(De(e.toFixed(2))):Be(De(e.toFixed(Jt(e))))}const ve={cash:e=>ke(Ge(e,2)),amount:e=>Te(e>=1e3||!(e>0)?e:Ge(e,e>=1?4:Jt(e))),dollars:e=>Wn(e>=.01?Ge(e,2):e)};function me(e){const t=De(Math.abs(e).toFixed(1));return t==="0"?"0%":`${e>0?"+":"−"}${t}%`}const I=e=>e.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),Hn={plus:"M12 5v14M5 12h14",minus:"M5 12h14",down:"M12 4v15m0 0 6.5-6.5M12 19l-6.5-6.5",out:"M6 18 18 6m0 0H8.5M18 6v9.5",back:"M15 5l-7 7 7 7",chev:"M9 6l6 6-6 6",dn:"M7 10l5 5 5-5",x:"M6 6l12 12M18 6 6 18",check:"M5 12.5l4.5 4.5L19 7.5",copy:"M9 9h10v10H9zM5 15V5h10",eye:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",bell:"M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2.2 2.2 0 0 0 4 0",dots:"M5 12h.01M12 12h.01M19 12h.01",del:"M9 6h11v12H9l-6-6zM12.5 9.5l4 5m0-5-4 5",swap:"M7 4v15m0 0-3.5-3.5M7 19l3.5-3.5M17 20V5m0 0-3.5 3.5M17 5l3.5 3.5",search:"M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM16 16l4 4",pen:"M5 19l1-4L16.5 4.5l3 3L9 18zM14 7l3 3",alert:"M12 4.5 21 19.5H3zM12 10v4.5M12 17h.01",wait:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4.5l3 2",up:"M12 20V5m0 0-6.5 6.5M12 5l6.5 6.5",again:"M19 12a7 7 0 1 1-2.2-5.1M19 4v4.5h-4.5",play:"M8 5.8v12.4L18 12z"},Se=(e,t=24,n=2)=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true" style="width:${t}px;height:${t}px;stroke-width:${n}"><path d="${Hn[e]}"/></svg>`,Ke=(e,t=9.2)=>`<i class="bar" role="img" aria-label="${e}" style="width:${t}em"></i>`,pe=(e,t,n="")=>`<div class="kv"${n?` id="${n}"`:""}><span>${e}</span><span>${t}</span></div>`,Fn=`abandon
ability
able
about
above
absent
absorb
abstract
absurd
abuse
access
accident
account
accuse
achieve
acid
acoustic
acquire
across
act
action
actor
actress
actual
adapt
add
addict
address
adjust
admit
adult
advance
advice
aerobic
affair
afford
afraid
again
age
agent
agree
ahead
aim
air
airport
aisle
alarm
album
alcohol
alert
alien
all
alley
allow
almost
alone
alpha
already
also
alter
always
amateur
amazing
among
amount
amused
analyst
anchor
ancient
anger
angle
angry
animal
ankle
announce
annual
another
answer
antenna
antique
anxiety
any
apart
apology
appear
apple
approve
april
arch
arctic
area
arena
argue
arm
armed
armor
army
around
arrange
arrest
arrive
arrow
art
artefact
artist
artwork
ask
aspect
assault
asset
assist
assume
asthma
athlete
atom
attack
attend
attitude
attract
auction
audit
august
aunt
author
auto
autumn
average
avocado
avoid
awake
aware
away
awesome
awful
awkward
axis
baby
bachelor
bacon
badge
bag
balance
balcony
ball
bamboo
banana
banner
bar
barely
bargain
barrel
base
basic
basket
battle
beach
bean
beauty
because
become
beef
before
begin
behave
behind
believe
below
belt
bench
benefit
best
betray
better
between
beyond
bicycle
bid
bike
bind
biology
bird
birth
bitter
black
blade
blame
blanket
blast
bleak
bless
blind
blood
blossom
blouse
blue
blur
blush
board
boat
body
boil
bomb
bone
bonus
book
boost
border
boring
borrow
boss
bottom
bounce
box
boy
bracket
brain
brand
brass
brave
bread
breeze
brick
bridge
brief
bright
bring
brisk
broccoli
broken
bronze
broom
brother
brown
brush
bubble
buddy
budget
buffalo
build
bulb
bulk
bullet
bundle
bunker
burden
burger
burst
bus
business
busy
butter
buyer
buzz
cabbage
cabin
cable
cactus
cage
cake
call
calm
camera
camp
can
canal
cancel
candy
cannon
canoe
canvas
canyon
capable
capital
captain
car
carbon
card
cargo
carpet
carry
cart
case
cash
casino
castle
casual
cat
catalog
catch
category
cattle
caught
cause
caution
cave
ceiling
celery
cement
census
century
cereal
certain
chair
chalk
champion
change
chaos
chapter
charge
chase
chat
cheap
check
cheese
chef
cherry
chest
chicken
chief
child
chimney
choice
choose
chronic
chuckle
chunk
churn
cigar
cinnamon
circle
citizen
city
civil
claim
clap
clarify
claw
clay
clean
clerk
clever
click
client
cliff
climb
clinic
clip
clock
clog
close
cloth
cloud
clown
club
clump
cluster
clutch
coach
coast
coconut
code
coffee
coil
coin
collect
color
column
combine
come
comfort
comic
common
company
concert
conduct
confirm
congress
connect
consider
control
convince
cook
cool
copper
copy
coral
core
corn
correct
cost
cotton
couch
country
couple
course
cousin
cover
coyote
crack
cradle
craft
cram
crane
crash
crater
crawl
crazy
cream
credit
creek
crew
cricket
crime
crisp
critic
crop
cross
crouch
crowd
crucial
cruel
cruise
crumble
crunch
crush
cry
crystal
cube
culture
cup
cupboard
curious
current
curtain
curve
cushion
custom
cute
cycle
dad
damage
damp
dance
danger
daring
dash
daughter
dawn
day
deal
debate
debris
decade
december
decide
decline
decorate
decrease
deer
defense
define
defy
degree
delay
deliver
demand
demise
denial
dentist
deny
depart
depend
deposit
depth
deputy
derive
describe
desert
design
desk
despair
destroy
detail
detect
develop
device
devote
diagram
dial
diamond
diary
dice
diesel
diet
differ
digital
dignity
dilemma
dinner
dinosaur
direct
dirt
disagree
discover
disease
dish
dismiss
disorder
display
distance
divert
divide
divorce
dizzy
doctor
document
dog
doll
dolphin
domain
donate
donkey
donor
door
dose
double
dove
draft
dragon
drama
drastic
draw
dream
dress
drift
drill
drink
drip
drive
drop
drum
dry
duck
dumb
dune
during
dust
dutch
duty
dwarf
dynamic
eager
eagle
early
earn
earth
easily
east
easy
echo
ecology
economy
edge
edit
educate
effort
egg
eight
either
elbow
elder
electric
elegant
element
elephant
elevator
elite
else
embark
embody
embrace
emerge
emotion
employ
empower
empty
enable
enact
end
endless
endorse
enemy
energy
enforce
engage
engine
enhance
enjoy
enlist
enough
enrich
enroll
ensure
enter
entire
entry
envelope
episode
equal
equip
era
erase
erode
erosion
error
erupt
escape
essay
essence
estate
eternal
ethics
evidence
evil
evoke
evolve
exact
example
excess
exchange
excite
exclude
excuse
execute
exercise
exhaust
exhibit
exile
exist
exit
exotic
expand
expect
expire
explain
expose
express
extend
extra
eye
eyebrow
fabric
face
faculty
fade
faint
faith
fall
false
fame
family
famous
fan
fancy
fantasy
farm
fashion
fat
fatal
father
fatigue
fault
favorite
feature
february
federal
fee
feed
feel
female
fence
festival
fetch
fever
few
fiber
fiction
field
figure
file
film
filter
final
find
fine
finger
finish
fire
firm
first
fiscal
fish
fit
fitness
fix
flag
flame
flash
flat
flavor
flee
flight
flip
float
flock
floor
flower
fluid
flush
fly
foam
focus
fog
foil
fold
follow
food
foot
force
forest
forget
fork
fortune
forum
forward
fossil
foster
found
fox
fragile
frame
frequent
fresh
friend
fringe
frog
front
frost
frown
frozen
fruit
fuel
fun
funny
furnace
fury
future
gadget
gain
galaxy
gallery
game
gap
garage
garbage
garden
garlic
garment
gas
gasp
gate
gather
gauge
gaze
general
genius
genre
gentle
genuine
gesture
ghost
giant
gift
giggle
ginger
giraffe
girl
give
glad
glance
glare
glass
glide
glimpse
globe
gloom
glory
glove
glow
glue
goat
goddess
gold
good
goose
gorilla
gospel
gossip
govern
gown
grab
grace
grain
grant
grape
grass
gravity
great
green
grid
grief
grit
grocery
group
grow
grunt
guard
guess
guide
guilt
guitar
gun
gym
habit
hair
half
hammer
hamster
hand
happy
harbor
hard
harsh
harvest
hat
have
hawk
hazard
head
health
heart
heavy
hedgehog
height
hello
helmet
help
hen
hero
hidden
high
hill
hint
hip
hire
history
hobby
hockey
hold
hole
holiday
hollow
home
honey
hood
hope
horn
horror
horse
hospital
host
hotel
hour
hover
hub
huge
human
humble
humor
hundred
hungry
hunt
hurdle
hurry
hurt
husband
hybrid
ice
icon
idea
identify
idle
ignore
ill
illegal
illness
image
imitate
immense
immune
impact
impose
improve
impulse
inch
include
income
increase
index
indicate
indoor
industry
infant
inflict
inform
inhale
inherit
initial
inject
injury
inmate
inner
innocent
input
inquiry
insane
insect
inside
inspire
install
intact
interest
into
invest
invite
involve
iron
island
isolate
issue
item
ivory
jacket
jaguar
jar
jazz
jealous
jeans
jelly
jewel
job
join
joke
journey
joy
judge
juice
jump
jungle
junior
junk
just
kangaroo
keen
keep
ketchup
key
kick
kid
kidney
kind
kingdom
kiss
kit
kitchen
kite
kitten
kiwi
knee
knife
knock
know
lab
label
labor
ladder
lady
lake
lamp
language
laptop
large
later
latin
laugh
laundry
lava
law
lawn
lawsuit
layer
lazy
leader
leaf
learn
leave
lecture
left
leg
legal
legend
leisure
lemon
lend
length
lens
leopard
lesson
letter
level
liar
liberty
library
license
life
lift
light
like
limb
limit
link
lion
liquid
list
little
live
lizard
load
loan
lobster
local
lock
logic
lonely
long
loop
lottery
loud
lounge
love
loyal
lucky
luggage
lumber
lunar
lunch
luxury
lyrics
machine
mad
magic
magnet
maid
mail
main
major
make
mammal
man
manage
mandate
mango
mansion
manual
maple
marble
march
margin
marine
market
marriage
mask
mass
master
match
material
math
matrix
matter
maximum
maze
meadow
mean
measure
meat
mechanic
medal
media
melody
melt
member
memory
mention
menu
mercy
merge
merit
merry
mesh
message
metal
method
middle
midnight
milk
million
mimic
mind
minimum
minor
minute
miracle
mirror
misery
miss
mistake
mix
mixed
mixture
mobile
model
modify
mom
moment
monitor
monkey
monster
month
moon
moral
more
morning
mosquito
mother
motion
motor
mountain
mouse
move
movie
much
muffin
mule
multiply
muscle
museum
mushroom
music
must
mutual
myself
mystery
myth
naive
name
napkin
narrow
nasty
nation
nature
near
neck
need
negative
neglect
neither
nephew
nerve
nest
net
network
neutral
never
news
next
nice
night
noble
noise
nominee
noodle
normal
north
nose
notable
note
nothing
notice
novel
now
nuclear
number
nurse
nut
oak
obey
object
oblige
obscure
observe
obtain
obvious
occur
ocean
october
odor
off
offer
office
often
oil
okay
old
olive
olympic
omit
once
one
onion
online
only
open
opera
opinion
oppose
option
orange
orbit
orchard
order
ordinary
organ
orient
original
orphan
ostrich
other
outdoor
outer
output
outside
oval
oven
over
own
owner
oxygen
oyster
ozone
pact
paddle
page
pair
palace
palm
panda
panel
panic
panther
paper
parade
parent
park
parrot
party
pass
patch
path
patient
patrol
pattern
pause
pave
payment
peace
peanut
pear
peasant
pelican
pen
penalty
pencil
people
pepper
perfect
permit
person
pet
phone
photo
phrase
physical
piano
picnic
picture
piece
pig
pigeon
pill
pilot
pink
pioneer
pipe
pistol
pitch
pizza
place
planet
plastic
plate
play
please
pledge
pluck
plug
plunge
poem
poet
point
polar
pole
police
pond
pony
pool
popular
portion
position
possible
post
potato
pottery
poverty
powder
power
practice
praise
predict
prefer
prepare
present
pretty
prevent
price
pride
primary
print
priority
prison
private
prize
problem
process
produce
profit
program
project
promote
proof
property
prosper
protect
proud
provide
public
pudding
pull
pulp
pulse
pumpkin
punch
pupil
puppy
purchase
purity
purpose
purse
push
put
puzzle
pyramid
quality
quantum
quarter
question
quick
quit
quiz
quote
rabbit
raccoon
race
rack
radar
radio
rail
rain
raise
rally
ramp
ranch
random
range
rapid
rare
rate
rather
raven
raw
razor
ready
real
reason
rebel
rebuild
recall
receive
recipe
record
recycle
reduce
reflect
reform
refuse
region
regret
regular
reject
relax
release
relief
rely
remain
remember
remind
remove
render
renew
rent
reopen
repair
repeat
replace
report
require
rescue
resemble
resist
resource
response
result
retire
retreat
return
reunion
reveal
review
reward
rhythm
rib
ribbon
rice
rich
ride
ridge
rifle
right
rigid
ring
riot
ripple
risk
ritual
rival
river
road
roast
robot
robust
rocket
romance
roof
rookie
room
rose
rotate
rough
round
route
royal
rubber
rude
rug
rule
run
runway
rural
sad
saddle
sadness
safe
sail
salad
salmon
salon
salt
salute
same
sample
sand
satisfy
satoshi
sauce
sausage
save
say
scale
scan
scare
scatter
scene
scheme
school
science
scissors
scorpion
scout
scrap
screen
script
scrub
sea
search
season
seat
second
secret
section
security
seed
seek
segment
select
sell
seminar
senior
sense
sentence
series
service
session
settle
setup
seven
shadow
shaft
shallow
share
shed
shell
sheriff
shield
shift
shine
ship
shiver
shock
shoe
shoot
shop
short
shoulder
shove
shrimp
shrug
shuffle
shy
sibling
sick
side
siege
sight
sign
silent
silk
silly
silver
similar
simple
since
sing
siren
sister
situate
six
size
skate
sketch
ski
skill
skin
skirt
skull
slab
slam
sleep
slender
slice
slide
slight
slim
slogan
slot
slow
slush
small
smart
smile
smoke
smooth
snack
snake
snap
sniff
snow
soap
soccer
social
sock
soda
soft
solar
soldier
solid
solution
solve
someone
song
soon
sorry
sort
soul
sound
soup
source
south
space
spare
spatial
spawn
speak
special
speed
spell
spend
sphere
spice
spider
spike
spin
spirit
split
spoil
sponsor
spoon
sport
spot
spray
spread
spring
spy
square
squeeze
squirrel
stable
stadium
staff
stage
stairs
stamp
stand
start
state
stay
steak
steel
stem
step
stereo
stick
still
sting
stock
stomach
stone
stool
story
stove
strategy
street
strike
strong
struggle
student
stuff
stumble
style
subject
submit
subway
success
such
sudden
suffer
sugar
suggest
suit
summer
sun
sunny
sunset
super
supply
supreme
sure
surface
surge
surprise
surround
survey
suspect
sustain
swallow
swamp
swap
swarm
swear
sweet
swift
swim
swing
switch
sword
symbol
symptom
syrup
system
table
tackle
tag
tail
talent
talk
tank
tape
target
task
taste
tattoo
taxi
teach
team
tell
ten
tenant
tennis
tent
term
test
text
thank
that
theme
then
theory
there
they
thing
this
thought
three
thrive
throw
thumb
thunder
ticket
tide
tiger
tilt
timber
time
tiny
tip
tired
tissue
title
toast
tobacco
today
toddler
toe
together
toilet
token
tomato
tomorrow
tone
tongue
tonight
tool
tooth
top
topic
topple
torch
tornado
tortoise
toss
total
tourist
toward
tower
town
toy
track
trade
traffic
tragic
train
transfer
trap
trash
travel
tray
treat
tree
trend
trial
tribe
trick
trigger
trim
trip
trophy
trouble
truck
true
truly
trumpet
trust
truth
try
tube
tuition
tumble
tuna
tunnel
turkey
turn
turtle
twelve
twenty
twice
twin
twist
two
type
typical
ugly
umbrella
unable
unaware
uncle
uncover
under
undo
unfair
unfold
unhappy
uniform
unique
unit
universe
unknown
unlock
until
unusual
unveil
update
upgrade
uphold
upon
upper
upset
urban
urge
usage
use
used
useful
useless
usual
utility
vacant
vacuum
vague
valid
valley
valve
van
vanish
vapor
various
vast
vault
vehicle
velvet
vendor
venture
venue
verb
verify
version
very
vessel
veteran
viable
vibrant
vicious
victory
video
view
village
vintage
violin
virtual
virus
visa
visit
visual
vital
vivid
vocal
voice
void
volcano
volume
vote
voyage
wage
wagon
wait
walk
wall
walnut
want
warfare
warm
warrior
wash
wasp
waste
water
wave
way
wealth
weapon
wear
weasel
weather
web
wedding
weekend
weird
welcome
west
wet
whale
what
wheat
wheel
when
where
whip
whisper
wide
width
wife
wild
will
win
window
wine
wing
wink
winner
winter
wire
wisdom
wise
wish
witness
wolf
woman
wonder
wood
wool
word
work
world
worry
worth
wrap
wreck
wrestle
wrist
write
wrong
yard
year
yellow
you
young
youth
zebra
zero
zone
zoo`.split(`
`),Yn=e=>e.toLowerCase().split(/[\s\d.,;:()-]+/).filter(Boolean),qn=new Set(Fn);function zn(e){if(/(?<![\w/])(?:0x)?[\da-f]{64}(?![\da-z])/i.test(e))return"key";const t=Yn(e),n=t.filter(o=>qn.has(o)).length;return t.length>=8&&n===t.length||t.length>=12&&n>=t.length*.8?"words":void 0}const _n=e=>e.split(/\s+/),en=e=>new Map(e.flatMap(([t,n])=>_n(n).map(o=>[o,t]))),Kn=en([["buy","buy buying get getting grab purchase ape invest spend put throw"],["sell","sell selling dump unload liquidate close exit"],["swap","swap convert exchange trade turn switch"],["alert","alert alerts notify ping remind watch warn inform"],["price","price prices quote"],["deposit","deposit"],["withdraw","withdraw send transfer"],["plan","schedule scheduled recurring regularly regular auto automatic automatically dca"],["not","dont cannot not never"],["off","cancel stop delete remove undo abort clear off nevermind"],["if","if when once whenever after until till unless"],["up","up rise rises rising gain gains climb climbs jump jumps pump pumps increase increases"],["down","down drop drops dropping fall falls falling lose loses crash crashes dips dumps decrease decreases"],["above","above over exceed exceeds higher"],["below","below under beneath lower"],["hit","hit hits reach reaches reached touch touches gets becomes equals"],["limit","limit"],["to","to"],["by","by"],["at","at"],["all","all everything entire whole"],["except","but except keep keeping leave leaving"],["foreign","won krw eur euro euros gbp pound pounds jpy yen cny yuan € £ ¥ ₩"],["later","tomorrow tonight later soon next"],["oddtime","hour hours minute minutes day days week weeks month months year years weekday weekdays weekend weekends biweekly hourly yearly twice every each last"],["memes","meme memes memecoin memecoins"],["stocks","stock stocks equity equities"],["filler",`of for worth with into in my mine me the a an please pls plz on some and i i'd i'll i'm i've im want wanna would like can could may will do or you u we us our let's lets go goes going gonna
     ahead just now right away today immediately asap quickly quick fast hey hi hello yo ok okay yes yeah yep sure thanks thank thx bot sir this that it its it's is be are amount order
     place make do give gimme from using use via coin coins token tokens share shares usd usdt dollar dollars buck bucks $ current currently market holding holdings position have has hold own got more
     another again only exactly about around extra back value then rest bag bags stack balance wallet account funds money am`]]),ye="(?:해|해요|해줘|해줘요|해줘라|해주세요|해주십시오|해주라|해줄래|해줄래요|해주실래요|해주시겠어요|해라|하자|하고|하기|하라고|할게|할게요|할께|할래|할래요|할까|할까요|합니다|하겠습니다|하려고|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|좀|요)?",he="(?:줘|줘요|줘라|주세요|주십시오|주라|주라고|줄래|줄래요|주실래요|주시겠어요|줄게|줄게요|주실|주면|주시면|주고|줄)",Vn=/(?:으로|이랑|에서|까지|부터|을|를|은|는|이|가|도|만|로|의|에|랑|하고|과|와|나|요)$/u,Gn=[[["buy"],new RegExp(`^(?:사(?:${he}|자|자고|라|라고|봐|봐요|보자|볼게|볼래|볼까|요|죠|고|기|게|다|다줘|면|두자|둬|놔)?|살(?:래|래요|게|게요|께|께요|까|까요|거야|거예요|겁니다)?|삽니다|산다|사겠습니다|(?:매수|구매|구입)${ye}|담아${he}?|담자|담을래)$`)],[["sell"],new RegExp(`^(?:팔(?:아(?:${he}|라|라고|요|봐|버려|버리자|치워|치우자)?|자|래|래요|게|게요|께|고|기|다|면|까|까요|거야|거예요|겁니다|겠습니다)|팝니다|판다|(?:매도|처분|청산|현금화)${ye}|던져|던지자)$`)],[["swap"],new RegExp(`^(?:바꿔${he}?|바꾸(?:자|고|기)|바꿀(?:래|게|까)요?|(?:환전|교환|스왑)${ye})$`)],[["alert"],new RegExp(`^(?:알려(?:${he}|라|요)?|(?:알림|알람)(?:을|이|도)?${ye}|울려${he}?|말해${he}?|얘기해${he}?|연락${ye})$`)],[["price"],/^(?:가격|가격은|가격이|가격을|시세|시세는|시세가|시세를|얼마|얼마야|얼마예요|얼마에요|얼마인가요|얼마임|얼마니|얼마지|얼마죠|얼마나)$/],[["deposit"],new RegExp(`^(?:입금|충전)${ye}$`)],[["withdraw"],new RegExp(`^(?:(?:출금|인출|송금|전송)${ye}|보내(?:${he}|기|자|고)?)$`)],[["line"],new RegExp(`^(?:(?:손절|익절|손절매|스탑로스)(?:선|가)?(?:을|를)?${ye})$`)],[["plan"],new RegExp(`^(?:정기|정기적으로|자동|자동으로|꾸준히|예약${ye})$`)],[["off"],new RegExp(`^(?:(?:취소|중지|중단|해제|삭제)${ye}|그만(?:해|둬|두자|하자|할래)?|지워${he}?|지우(?:기|자)|꺼${he}?|끄(?:기|자|고)|없애${he}?|멈춰${he}?|됐어|됐어요|관둬|관두자)$`)],[["not"],new RegExp(`^(?:안|안(?:돼|되|될|사|살|팔)[가-힣]*|ᄂ+|못|싫(?:어|어요|다|은데|은데요|습니다)|마|마라|마요|마세요|말자|말래|말아${he}?|않(?:아|을래|을게|고)|(?:사|팔)지(?:마|마라|마요|마세요|말고|말자|말아|않아|않을래)?)$`)],[["up","if"],/^(?:오르면|오르거든|오를때|올라가면|올라오면|올랐을때|상승하면|상승시|뛰면)$/],[["up"],/^(?:오르|오를|오르거나|올라|올라갈|올라가거나|상승|상승할|급등)$/],[["above","if"],/^(?:넘으면|넘어가면|넘어서면|넘기면|넘을때|이상이면|이상되면|이상일때|초과하면|초과면|돌파하면|돌파시|뚫으면|뚫리면)$/],[["above"],/^(?:이상|이상으로|초과|위|위로|돌파|넘을|넘어|넘게|넘어갈)$/],[["down","if"],/^(?:내리면|내리거든|내릴때|내려가면|내려오면|떨어지면|떨어질때|떨어졌을때|하락하면|하락시|빠지면)$/],[["down"],/^(?:내리|내릴|내리거나|내려|내려갈|떨어|떨어질|떨어져|떨어지거나|하락|하락할|급락)$/],[["below","if"],/^(?:이하면|이하이면|이하로가면|이하일때|미만이면|미만일때|밑돌면|깨지면|깨면)$/],[["below"],/^(?:이하|이하로|미만|미만으로|아래|아래로|밑|밑으로)$/],[["hit","if"],/^(?:되면|되거든|될때|됐을때|가면|오면|닿으면|도달하면|도달시|찍으면|찍을때|이면|일때|뜨면)$/],[["hit"],/^(?:될|도달|도달할|찍을)$/],[["limit"],/^(?:지정가|지정가로)$/],[["if"],/^(?:만약|만약에|만일|때|때에|때마다|경우|경우에)$/],[["all"],/^(?:전부|전부다|다|전량|모두|모두다|몽땅|싹|싹다|전체|죄다)(?:를|을|요)?$/],[["except"],/^(?:남기고|남겨|남겨두고|남겨놓고|빼고|제외|제외하고|제외한|놔두고)$/],[["foreign"],/^(?:원|원어치|만원|만원어치|천원|유로|엔|위안|파운드)$/],[["later"],/^(?:내일|모레|글피|이따|이따가|나중|나중에|다음|다음주|다음주에|다음달|다음달에|다음에|곧)$/],[["oddtime"],/^(?:매시간|매시|격주|격일|격월|매년|평일|평일에|주말|주말에|마다|말일|월말|월초|시간|하루|일주일)$/],[["memes"],/^(?:밈|밈코인|밈코인을|밈코인도)$/],[["stocks"],/^(?:주식|주식을|주식도)$/],["filler",/^(?:어치(?:만|를|씩)?|씩|치|좀|조금|조금만|약간|살짝|코인|코인을|토큰|종목|지금|바로|당장|그냥|일단|오늘|제발|빨리|얼른|어서|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|해|해줘|해줘요|해주세요|해줄래|해줄래요|해라|하자|할게|할게요|할래|할래요|합니다|하고|하기|하는|싶어|싶다|싶어요|싶은데|싶은데요|싶습니다|줘|줘요|주세요|줄래|줄래요|주라|주실래요|내|제|내가|제가|나|나는|저|저는|나의|저의|네|넵|예|응|어|음|야|봇|봇아|저기|저기요|혹시|한번|한번만|한|번|만큼|정도|정도만|쯤|가진|가지고|가지고있는|있는|보유|보유한|보유중인|갖고|거|것|걸|그거|이거|걸로|으로|로|을|를|은|는|이|가|도|만|의|에|에서|주문|주문해|주문해줘|주문할게|넣어줘|거래|거래해줘|시장가|시장가로|현재가|현재가로|현재|안녕|안녕하세요|고마워|감사|감사합니다|고고|돈|불|설정|설정해|설정해줘|맞춰|맞춰줘|걸어|걸어줘|켜|켜줘|가격에|시세로|그리고|나머지|나머지는|남은|산|샀던|모은|들고|들고있는|이제|그럼|그러면|자|아|오|와|님|봇님|수|있나요|있어요|있어|있을까요|있니|있을까|좋겠다|좋겠어|좋겠어요|좋겠습니다|고맙겠습니다|감사하겠습니다|다시|또|다른|다른거|아무|아무거나|뭐|뭐든|돼|돼요|되나요|될까요|받아|받아요|나와|나와요|[\u110f\u1112\u1172\u116e\u110b\u1100]+)$/]],Qn=en([["am","§am 오전 오전에"],["pm","§pm 오후 오후에"],["morning","morning mornings 아침 아침에 아침마다"],["noon","noon midday 정오 정오에 점심 점심에"],["afternoon","afternoon afternoons"],["evening","evening evenings 저녁 저녁에 저녁마다"],["night","night nights 밤 밤에 밤마다"],["midnight","midnight 자정 자정에"],["dawn","새벽 새벽에"],["day","낮 낮에"]]),Xn=[[/^(?:sun|sundays?|일요일.*|일욜)$/,0],[/^(?:mon|mondays?|월요일.*|월욜)$/,1],[/^(?:tues?|tuesdays?|화요일.*|화욜)$/,2],[/^(?:wed|wednesdays?|수요일.*|수욜)$/,3],[/^(?:thu|thurs?|thursdays?|목요일.*|목욜)$/,4],[/^(?:fri|fridays?|금요일.*|금욜)$/,5],[/^(?:sat|saturdays?|토요일.*|토욜)$/,6]],Zn="(?:sun|mon|tue|wed|thu|fri|sat)[a-z]*",Jn=[[/([a-z]{2,})\/usdt?\b/g,"$1"],[/(\d) ?\/ ?(day|week|month)\b/g,"$1 §$2 "],[/\$ (?=\d)/g,"$"],[/(\d) (?=(?:달러|달라|딸라|불|usdt|usd|dollars?|bucks?|테더|%|퍼센트|프로|percent|pct|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|위안|파운드|shares?|coins?|tokens?|pieces?|units?)(?![a-z\d]))/g,"$1"],[/(\d) (?=\$(?![\p{L}\d]))/gu,"$1"],[/(\d) (?=(?:개|주|원)(?=\s|어치|씩|만|을|를|으로|$))/g,"$1"],[/(\d) (?=(?:만|천|백)\s?(?:원|달러|불))/g,"$1"],[/(s&p|\bsp|에스앤피) ?500(?=\s|[를을은는이가도]|$)/g,"s&p"],[/(nasdaq|나스닥) ?100(?=\s|[를을은는이가도]|$)/g,"$1"],[/([가-힣])(?=[+-]?\$?\d)/g,"$1 "],[/(\d) ?분의 ?(\d)/g,"$2/$1"],[/\bstop[ -]?loss(?:es)?\b|\btake[ -]?profits?\b/g," §line "],[/\bget rid of\b|\bcash out\b/g," sell "],[/\b(?:to|into|for|in) cash\b/g," to usdt "],[/현금으로/g," usdt로 "],[/\bonce(?= *$)/g," "],[/\bbuy the dip\b/g," buy "],[/\b(?:let me know|tell me|message me|text me)\b/g," alert "],[/\b(?:alert|notify|ping|remind|warn) me\b/g," alert "],[/\bnever ?mind\b/g," nevermind "],[/\bas soon as\b/g," once "],[/\bhow (?:much|many)\b/g," price "],[/\b(?:do|does|did|can|could|should|would|will) not\b/g," don't "],[/\bof all\b/g," of "],[/올인|풀매수|몰빵/g," 사 전부 "],[/(?<![\d:])(\d{1,2}):(\d{2})(?: ?([ap]m)(?![a-z]))?(?:에)?(?![a-z\d])/g," §t$1:$2 §$3 "],[/\bhalf past (\d{1,2})(?: ?([ap]m)\b)?/g," §t$1:30 §$2 "],[/(?<![\d:])(\d{1,2}) ?o'?clock(?: ?([ap]m)\b)?/g," §t$1:00 §$2 "],[/(?<![\d:])(\d{1,2}) ?([ap]m)(?![a-z])/g," §t$1:00 §$2 "],[/(?<![\d:])(\d{1,2}) ?시 ?(\d{1,2}) ?분(?: ?(?:정도|쯤))?(?:에는|에|마다)?/g," §t$1:$2 "],[/(?<![\d:])(\d{1,2}) ?시 ?반(?: ?쯤)?(?:에는|에|마다)?(?=\s|$)/g," §t$1:30 "],[/(?<![\d:])(\d{1,2}) ?시(?: ?(?:정각|쯤))?(?:에는|에|마다)?(?=\s|$)/g," §t$1:00 "],[/(?<!§)\b([ap]m) (?=§t)/g," §$1 "],[/\bonce (?=(?:a|per|every) (?:day|week|month)\b)/g," "],[/\b(?:every|each|a|per) ?day\b|\beveryday\b|\bdaily\b/g," §day "],[/\b(?:every|each) (?=(?:morning|evening|night)s?\b)/g," §day "],[/\b(?:every|each) weekdays?\b|\b(?:every|each) weekends?\b/g," §odd "],[/\b(?:every|each|a|per) week\b|\bweekly\b/g," §week "],[/\b(?:every|each|a|per) month\b|\bmonthly\b/g," §month "],[new RegExp(`\\b(?:every|each) (?=${Zn}\\b)`,"g")," §week "],[/\b(?:on )?((?:sun|mon|tues|wednes|thurs|fri|satur)days)\b/g," §week $1 "],[/\b(?:\d+ times|\d+x|every other|every (?:\d+|two|three|few|second))\b/g," §odd "],[/하루(?= ?(?:한|1) ?번| ?\$?\d)/g," §day "],[/(?:(?:\d+|한|두|세|네|몇) ?(?:시간|분|초)|(?:[2-9]|\d{2,}|두|세|네|다섯|몇) ?(?:일|주일?|달|개월|년)) ?(?:마다|간격|에(?= ?(?:한|1) ?번))|(?:이틀|사흘|나흘|열흘|보름)(?:마다|에)?/g," §odd "],[/(?:1 ?주일?|일주일|주)마다|(?:1 ?주일?|일주일|한 ?주)에/g," §week "],[/1 ?일마다/g," §day "],[/(?:매일\s?){2}|매일(?:마다|에)?|날마다|하루마다|하루에/g," §day "],[/매주 ?[월화수목금토일]{2,}(?:에|마다)?(?=\s|$)/g," §odd "],[/매주 ([월화수목금토일])(?=\s|$)/g," §week $1요일 "],[/매주(?:에)?/g," §week "],[/매달(?:마다|에)?|매월(?:마다|에)?|(?:1 ?)?(?:달|개월)마다|(?:한|1) ?(?:달|개월)(?:마다|에)/g," §month "],[/([월화수목금토일]요일)마다/g," §week $1 "],[/(?<!\d)(?:한|1) ?번(?:씩|만)?(?=\s|$)/g," "],[/(?:두|세|네|\d+) ?번(?:씩|만)?(?=\s|$)|(?:주|월|일|하루에?) ?\d+ ?회/g," §odd "]];function eo(e){const t=e.normalize("NFKC").toLowerCase().replace(/[’‘`´]/g,"'").replace(/[−–—]/g,"-").replace(/\u2044/g,"/").replace(/^\s*\/(\w+)(?:@\w+)?/,"$1").replace(/(?<![\d.,])([1-9]\d{0,2}(?:,\d{3})+)(?![\d,])/g,a=>a.replace(/,/g,"")),n=/\d,\d/.test(t),o=t.replace(/\b([ap])\s?\.\s?m\b\.?/g,"$1m").replace(/(?<![\p{L}\d])\.(?=\d)/gu,"0.").replace(/@[a-z]\w*/g," ").replace(/@/g," at ").replace(/[^\p{L}\p{N}\s$%&'+\-.:/€£¥₩]/gu," ").replace(/(?<=\p{L})-(?=\$?\d)/gu," -").replace(/(?<!\d)[.:]|[.:](?!\d)|\/(?![\p{L}\d])|(?<![\p{L}\d])\/|[+-](?!\$?\d)|(?<=\d)-/gu," "),s=a=>a.replace(/\s+/g," ");return{text:s(Jn.reduce((a,[r,i])=>s(a.replace(r,i)),s(` ${o} `))).trim(),broken:n}}const to=[["cash","달러|달라|딸라|불|usdt|usd|dollars?|bucks?|테더|\\$"],["percent","%|퍼센트|퍼|프로|percent|pct"],["foreign","(?:만|천|백)*원|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|엔|위안|파운드|€|£|¥|₩"],["count","개|주|k|m|shares?|coins?|tokens?|pieces?|units?|만(?:달러|불)?|천(?:달러|불)?|백(?:달러|불)?"]],no=new RegExp(`^([+-]?)([$€£¥₩]?)([+-]?)(\\d+(?:\\.\\d+)?)(?:${to.map(([,e])=>`(${e})`).join("|")})?(?:어치|치|짜리|정도|쯤|가량|만큼|씩|만)*(로|으로|까지|에|이|가|을|를|은|는|의)?만?(?:이?요|예요|이에요)?$`,"u");function oo(e){const t=no.exec(e);if(!t)return;const[,n,o,s,a,r,i,l,g,d]=t,k=n||s;if(l||/[€£¥₩]/.test(o))return[{is:"foreign",text:e}];if(g)return[{is:"count",text:e}];const B=d==="에"?[{is:"at",text:d}]:d&&/^(?:로|으로|까지|이|가)$/.test(d)?[{is:"to",text:d}]:[];return[{is:i?"percent":r||o?"cash":"number",n:a,sign:k},...B]}const Nt=/[가-힣]/;function so(e){function t(s){const a=s.replace(/^[$#](?=\D)/,""),r=a.replace(Vn,"");for(const i of[s,a,r,r.replace(/(?:코인|토큰|주식)$/u,"")]){const l=i?Ln(e,i):void 0;if(l)return{is:"coin",token:l}}}function n(s){if(s==="§day"||s==="§week"||s==="§month")return[{is:"every",every:s.slice(1)}];if(s==="§")return[];if(s==="§odd")return[{is:"oddtime",text:""}];if(s==="§line")return[{is:"line",text:""}];const a=/^§t(\d+):(\d+)$/.exec(s);if(a)return[{is:"clock",hour:Number(a[1]),minute:Number(a[2])}];const r=t(s);if(r)return[r];const i=oo(s);if(i)return i;const l=/^(\d)\/(\d)(?:만|씩|을|를)?$/.exec(s);if(l&&Number(l[1])>0&&Number(l[1])<Number(l[2]))return[{is:"part",n:Number(l[1])/Number(l[2])}];if(/^(?:half|절반|반절|반)(?:만|을|은|정도|만요|이요|요)?$/.test(s))return[{is:"part",n:.5}];if(s==="quarter")return[{is:"part",n:.25}];if(s==="third")return[{is:"part",n:1/3}];const g=/^(\d{1,2})(?:st|nd|rd|th|일|일에|일날)$/.exec(s);if(g)return[{is:"monthday",n:Number(g[1])}];const d=Xn.find(([C])=>C.test(s));if(d)return[{is:"weekday",n:d[1]}];const k=Qn.get(s);if(k)return[{is:"half",half:k}];if(/^[a-z]+n't$/.test(s))return[{is:"not",text:s}];const B=Kn.get(s);if(B)return B==="filler"?[]:[{is:B,text:s}];const b=Gn.find(([,C])=>C.test(s));if(b)return b[0]==="filler"?[]:b[0].map(C=>({is:C,text:s}))}function o(s){const a=/^(\$?\d+(?:\.\d+)?)([a-z$][a-z\d$&]*)$/.exec(s)??/^([a-z]+)(\d+(?:\.\d+)?)$/.exec(s);if(a&&!Nt.test(s)){const r=[n(a[1]),n(a[2])];return r.every(i=>i?.some(l=>l.is==="coin"||l.is==="number"||l.is==="cash"))?r.flatMap(i=>i):void 0}if(!(!Nt.test(s)||s.length>24))for(let r=s.length-1;r>0;r--){const[i,l]=[s.slice(0,r),s.slice(r)];if(i.length===1&&!"다좀반금".includes(i))continue;const g=n(i);if(!g)continue;const k=(l.length>1||l==="사"&&g.some(B=>B.is==="coin"||B.is==="cash")?n(l):void 0)??o(l);if(k)return[...g,...k]}}return s=>{const{text:a,broken:r}=eo(s),i=a.split(" ").filter(Boolean),l=[];for(let g=0;g<i.length;){const d=[3,2].map(B=>({n:B,name:i.slice(g,g+B)})).filter(({n:B,name:b})=>b.length===B&&!b.some(C=>/^[§\d]/.test(C))).map(({n:B,name:b})=>({n:B,coin:t(b.join(" "))??t(b.join(""))})).find(({coin:B})=>B);if(d){l.push(d.coin),g+=d.n;continue}const k=i[g++];l.push(...n(k)??o(k)??[{is:"odd",text:k}])}return{parts:co(l),broken:r}}}function ao(e,t){if(e===24&&!t)return 0;if(!(e>23))switch(t){case void 0:return e;case"am":case"dawn":return e>12?void 0:e%12;case"morning":return e>12?void 0:e;case"pm":case"afternoon":return e<12?e+12:e;case"noon":case"day":return e<10?e+12:e;case"evening":return e===12?void 0:e<12?e+12:e;case"night":return e===12?0:e>=6&&e<12?e+12:e;case"midnight":return e===12||e===0?0:void 0}}const ro={morning:9,noon:12,evening:19,night:21,midnight:0},io=e=>e?.is==="at"?e.text:void 0;function co(e){const t=e.some(d=>d.is==="every"),n=e.map((d,k)=>t&&d.is==="number"&&(e[k-1]?.is==="at"||io(e[k+1])==="에")?{is:"clock",hour:Number(d.n),minute:0}:d),o=n.filter(d=>d.is==="clock"),s=[...new Set(n.flatMap(d=>d.is==="half"?[d.half]:[]))],a=n.filter(d=>d.is!=="clock"&&d.is!=="half");if(!o.length&&!s.length)return a;const[r]=o,i=s[0]&&ro[s[0]],l=r?ao(r.hour,s[0]):i,g=r?.minute??0;return o.length>1||s.length>1||l===void 0||g>59?[...a,{is:"oddtime",text:""}]:[...a,{is:"time",hour:l,minute:g}]}const lo=[[/^(잔고|잔액|내\s*잔고|내\s*계좌|지갑|손익|수익률?|(\S+\s+)?얼마나?\s*(있|남|벌|잃|가지고|갖고)\S*|(내\s*)?(손익|수익)(은|이)?\s*얼마\S*|(my\s+)?(balance|portfolio|holdings|wallet|profit|pnl)|what\s+do\s+i\s+have|(how\s+(much|many)|what)\b.*\bi\s+(have|own|hold))$/,"balance"],[/^(남의\s*눈|남의\s*눈으로\s*보기|남들\s*눈|남|누가\s*(봐|볼|보)\S*(\s*수\s*있\S*)?|who can see\b.*|(the\s+)?stranger|strangers?('s)?\s*view|what\s*(do\s*)?(others|strangers)\s*see|eye)$/,"eye"],[/^(입금|충전|입금\s*주소|돈\s*넣기|deposit(\s+address)?|add\s*(money|funds)|top\s*up)$/,"deposit"],[/^(출금|인출|송금|보내기|돈\s*빼기|withdraw(al)?|send|send\s*out|send\s*money)$/,"withdraw"],[/^(규칙|한도|내\s*한도|설정|rules|(my\s+)?limits|settings)$/,"rules"],[/^(알림|알람|가격\s*알림|(my\s+)?alerts?|price\s*alerts?)$/,"alerts"],[/^(예약|예약\s*매수|정기\s*매수|자동\s*매수|(my\s+)?plans?|schedules?|scheduled\s*buys?)$/,"plans"],[/^(목록|코인|종목|토큰|주식|(뭐|뭘|무엇을)\s*(살\s*수\s*있(어|나|어요|나요)|사지|살까|사야\s*\S+)|((코인|종목)\s*)?추천\S*|가격|시세|tokens|coins|stocks|list|prices?|what\s+(can|should)\s+i\s+(buy|trade)|recommend.*)$/,"tokens"],[/^(도움말|도움|도와\s*줘|사용법|어떻게\s*(써|쓰|사용|하)\S*|뭐\s*할\s*수\s*있\S*|help(\s+me)?|commands|how\s+do(es)?\s+(this|it|you)\s+work|what\s+can\s+(you|i)\s+do)$/,"help"],[/^(메뉴|시작|처음|안녕|안녕하세요|menu|start|hi|hello|hey|gm)$/,"menu"],[/^(연습\s*(그만|끝|끝내기|종료|나가기)(\s*할래|\s*해줘)?|(leave|stop|end|quit|exit)\s+(the\s+)?(practice|demo))$/,"leave"],[/^(연습(\s*모드)?(\s*(할래|할게|시작|해볼래|하고\s*싶어)\S*)?|(start\s+)?(the\s+)?(practice|demo)(\s+mode)?|try)$/,"practice"],[/^(언어(\s*(변경|바꾸기|바꿔\s*줘))?|(한국어|영어|한글)(로)?(\s*(해\s*줘|바꿔\s*줘|변경|말해\s*줘|할래))?|(change\s+)?(the\s+)?language|(switch\s+to\s+|in\s+)?(english|korean))$/,"language"],[/^(탈퇴|내?\s*(정보|기록|데이터)\s*(모두|전부|다)?\s*(지우기|지워\s*줘?|삭제)|forget(\s*me)?|delete\s*(my\s*)?(data|account|everything))$/,"forget"],[/^(고마워요?|감사합니다|감사해요|감사|수고(했어요?|하셨습니다)?|thanks?(\s+you)?(\s+(so|very)\s+much)?|thx|ty)$/,"thanks"]],uo=/^(?:please\s+)?(?:show|open|see|check)\s+(?:me\s+)?(?:my\s+|the\s+)?|\s*(?:좀\s*)?(?:보여\s*줘|보여\s*주세요|알려\s*줘|알려\s*주세요|열어\s*줘|확인|볼래|please)$/g,ho=/자동\s*(매매|거래)|알아서\s*(사|팔|매매|거래|투자)|\b(auto|copy)[- ]?trad(e|es|ing)\b|\b(trade|invest) for me\b/,po=/^(아니|아니요?|아뇨|안\s*해|안\s*할래|싫어|no|nope|nah)$/,mo=16,de=(e,t)=>({kind:"unknown",reason:e,...t&&{word:t}});function bo(e){const t=e.trim().toLowerCase().replace(/^\/(\w+)(@\w+)?/,"$1").replace(/[!?.~\s]+$/,"").replace(/\s+/g," ");if(e.trim()==="?")return{kind:"help"};if(po.test(t))return{kind:"cancel"};if(ho.test(t))return de("alone");for(const n of[t,t.replace(uo,"").trim()])for(const[o,s]of lo)if(o.test(n))return{kind:s}}const Qe=new WeakMap;function fo(e,t,n){const o=bo(t);if(o)return o;if(t.length>300)return de("unclear");Qe.has(e)||Qe.set(e,so(e));const{parts:s,broken:a}=Qe.get(e)(t),r=(...w)=>s.some(N=>w.includes(N.is)),i=w=>s.filter(N=>N.is===w),l=i("coin").map(w=>w.token),g=[...new Set(l)].filter(w=>w.symbol!==te),d=i("odd").map(w=>w.text),k=w=>[...new Set(i(w).map(N=>Number(N.n)))],B=r("buy","sell","swap"),b=r("every"),[C]=[["if"],["up","down","above","below","hit"],["at"]].map(w=>s.findIndex((N,A)=>w.includes(N.is)&&(N.is!=="at"||z(A)))).filter(w=>w>=0);function z(w){const N=s[Y(w)?w-1:w+1];return N?.is==="cash"||N?.is==="number"}function Y(w){const N=s[w];return"text"in N&&/[가-힣]/.test(N.text)}const _=C!==void 0||r("limit");if(a&&(B||b||r("alert")||n))return de("no-amount");if(r("off")||r("not")&&(B||g.length>0))return r("alert")?{kind:"alerts"}:b||r("plan")?{kind:"plans"}:g.length>1?de("one-at-a-time"):{kind:"cancel",...g[0]&&{token:g[0]}};if(r("line"))return{kind:"rules"};if(g.length>1&&(B||b||r("alert"))||r("buy")&&r("sell")||B&&r("deposit","withdraw"))return de("one-at-a-time");if(r("foreign")&&(B||b||r("alert")||g.length>0||n))return de("only-usdt");const v=s.some(w=>"sign"in w&&w.sign==="-"),y=w=>{const N=g[0]??(d.length?void 0:w);return N?N.swapProviders.length?{token:N}:{no:de("not-tradable",N.symbol)}:d.length?{no:de("no-token",d.reduce((A,P)=>P.length>A.length?P:A))}:r("swap")||!l.length?{}:{no:de("cash-token")}},D=()=>{const[w,N]=[k("cash"),k("number")],A=w.length===1?w[0]:w.length===0&&N.length===1&&(N[0]>=1||n&&!B)?N[0]:void 0,P=i(w.length?"cash":"number")[0]?.n;return!A||P.length>mo||v||r("percent","part","all","except","count")?{sure:!1}:{spend:P,sure:w.length+N.length===1}},U=()=>{const w=[...new Set([...k("percent").map(N=>N/100),...i("part").map(N=>N.n),...n?.purpose==="sell"&&!B?k("number").map(N=>N/100):[]])];if(!(v||r("cash","count")||r("number")&&(B||n?.purpose!=="sell")))return r("except")?w.length===1&&w[0]>0&&w[0]<1?1-w[0]:void 0:r("all")?w.every(N=>N===1)?1:void 0:w.length===1&&w[0]>0&&w[0]<=1?w[0]:void 0},M=(w,N)=>d.length||!N?{kind:"unsure",guess:w,odd:d}:w;function $(w){const{spend:N=B?void 0:w?.spend,sure:A}=D(),{token:P,no:T}=y(w?.token);return T||(P?N?M({kind:"buy",token:P,spend:N},A||w?.spend===N):{kind:"pick",purpose:"buy",token:P}:{kind:"pick",purpose:"buy",...N&&{spend:N},...r("memes")?{shelf:"meme"}:r("stocks")?{shelf:"stock"}:{}})}function O(w){const N=U()??(B?void 0:w?.fraction);if(r("except")&&!r("percent","part","cash","number","count"))return de("one-at-a-time");const{token:A,no:P}=y(w?.token);return P||(!A||!N?{kind:"pick",purpose:"sell",...A&&{token:A},...N&&{fraction:N}}:M({kind:"sell",token:A,fraction:N},!0))}function f(){if(!r("swap"))return r("sell")?"sell":"buy";const w=s.filter(N=>N.is==="coin"||N.is==="cash").at(-1);return w&&l.length+i("cash").length>1&&(w.is==="cash"||w.is==="coin"&&w.token.symbol===te)?"sell":"buy"}function L(w){const[N,A,P,T]=[new Set(i("every").map(p=>p.every)),new Set(i("weekday").map(p=>p.n)),new Set(i("monthday").map(p=>p.n)),i("time")],[c]=N;if(!(N.size<=1&&A.size<=(c==="week"?1:0)&&P.size<=(c==="month"?1:0)&&[...P].every(p=>p>=1&&p<=28)&&(c||!T.length))||_||r("sell","later","oddtime"))return de("time");const m=c?{every:c,hour:T[0]?.hour??9,minute:T[0]?.minute??0,...c==="week"&&{weekday:[...A][0]??1},...c==="month"&&{monthday:[...P][0]??1}}:w?.time,{token:S,no:H}=y(w?.token);if(H)return H;const X=D(),h=X.spend??w?.spend;return!S||!h||!m?{kind:"pick",purpose:"plan",...S&&{token:S},...h&&{spend:h},...m&&{time:m}}:M({kind:"plan",token:S,spend:h,time:m},X.sure||X.spend===void 0)}function R(w){const{token:N,no:A}=y(w?.token);if(A)return{missing:A};const P={missing:{kind:"pick",purpose:"alert",...N&&{token:N}}};if(!N)return P;const T=s.flatMap((p,E)=>p.is==="cash"||p.is==="number"||p.is==="percent"?[{...p,i:E}]:[]),c=C===void 0||!B?T:Y(C)?T.filter(p=>p.i<C).slice(-1):T.filter(p=>p.i>C).slice(0,1),u=r("down","below")||c[0]?.sign==="-",m=r("up","above")||c[0]?.sign==="+",S=Number(c[0]?.n);if(c.length!==1||!(S>0)||m&&u)return P;const H=u?"below":m?"above":void 0,X=d.length?{odd:d}:{};if(c[0].is==="percent")return H&&!(u&&S>=100)?{token:N,pct:S,when:H,...X}:P;const h=(r("by")||c[0].sign!==""||r("up","down"))&&!r("above","below","hit","to","at");return{token:N,price:S,...H&&{when:H},...h&&{move:h},...X}}const W=w=>{const{missing:N,...A}=R(w);return N??{kind:"alert",...A}};if(b&&r("alert")&&!B)return de("time");const K=r("cash","number","percent");if(b)return L(n?.purpose==="plan"&&!B?n:void 0);if(r("alert")&&!(B&&_))return B&&K?de("one-at-a-time"):!g.length&&!d.length&&!K?{kind:"pick",purpose:"alert"}:r("price")&&!_&&!K?$():W();if((B||g.length>0&&K)&&r("later","time","oddtime","weekday","monthday")||B&&r("at")&&s[0].is==="at"&&Number(s[1].n)<=24)return de("time");if(B&&_){const w=W();return w.kind==="alert"?{...w,kind:"when",side:f()}:w.kind==="unknown"&&w.reason!=="no-token"?w:de("alone")}if(r("plan"))return L();if(B)return f()==="sell"?O():$();if(r("deposit"))return{kind:"deposit"};if(r("withdraw"))return{kind:"withdraw"};const F=g.length>0||r("cash","number","percent","part","all","memes","stocks","count")||n?.purpose==="plan"&&r("time","weekday","monthday");if(n&&F&&g.length<=1)return{buy:$,sell:O,plan:L,alert:W}[n.purpose](n);if(g.length===1){if(_&&K)return W();if(r("cash","number")){const w=$();return w.kind==="buy"?{kind:"unsure",guess:w,odd:d}:w}if(!d.length||r("price"))return $()}return!d.length&&!g.length&&r("memes","stocks","cash")?$():de("unclear")}function yo(e){return/^ko\b/i.test(e??"")?"ko":"en"}const go=e=>e==="ko"?"Asia/Seoul":"UTC",wo=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];function ko(e){try{return new Intl.DateTimeFormat("en-US",{timeZone:e}),!0}catch{return!1}}function kt(e,t){const n=new Intl.DateTimeFormat("en-US",{timeZone:e,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",weekday:"short"}).formatToParts(t),o=s=>n.find(a=>a.type===s).value;return{year:+o("year"),month:+o("month"),day:+o("day"),hour:+o("hour"),minute:+o("minute"),weekday:wo.indexOf(o("weekday"))}}function Ue(e,t){const n=kt(e,t);return`${n.year}-${String(n.month).padStart(2,"0")}-${String(n.day).padStart(2,"0")}`}function $o(e,t,n,o,s,a){const r=Date.UTC(t,n-1,o,s,a),i=g=>{const d=kt(e,g);return r-Date.UTC(d.year,d.month-1,d.day,d.hour,d.minute)};let l=r;for(let g=0;g<2;g++)l+=i(l);return l+Math.max(0,i(l))}function ct(e,t,n){const o=kt(t,n);for(let s=0;s<=62;s++){const a=new Date(Date.UTC(o.year,o.month-1,o.day+s));if(e.every==="week"&&a.getUTCDay()!==(e.weekday??1)||e.every==="month"&&a.getUTCDate()!==(e.monthday??1))continue;const r=$o(t,a.getUTCFullYear(),a.getUTCMonth()+1,a.getUTCDate(),e.hour,e.minute);if(r>n)return r}throw new Error("no due date found")}function vo(e,t){return e.flatMap(n=>{if(n.hit!==void 0)return[{alert:n,price:n.hit}];const o=t(n.symbol);return o===void 0?[]:(n.when==="above"?o>=n.price:o<=n.price)?[{alert:n,price:o}]:[]})}const tn={maxPerTrade:100,maxPerDay:300,stopLossPct:10,takeProfitPct:50},Xe={maxPerTrade:[30,50,100,300],maxPerDay:[100,300,500,1e3],stopLossPct:[5,10,20,30],takeProfitPct:[20,50,100,200]};function Ot(e,t,n){if(e.maxPerTrade!==null&&t>e.maxPerTrade)return{rule:"maxPerTrade",limit:e.maxPerTrade};if(e.maxPerDay!==null&&n+t>e.maxPerDay)return{rule:"maxPerDay",limit:e.maxPerDay}}function xo(e,t,n){const o=[];for(const s of t){const a=n(s.symbol);if(a===void 0||s.amount<=0||s.cost<=0)continue;const r=s.amount*a,i=(r/s.cost-1)*100,l={symbol:s.symbol,cost:s.cost,value:r,changePct:i};e.stopLossPct!==null&&!s.alerted&&i<=-e.stopLossPct?o.push({line:"stop",...l}):e.takeProfitPct&&!s.cheered&&i>=e.takeProfitPct&&o.push({line:"profit",...l})}return o}function Ao(e,t,n){return t.flatMap(o=>{const s=n(o.symbol);if(s===void 0||o.cost<=0)return[];const a=(o.amount*s/o.cost-1)*100;return o.alerted&&a>-(e.stopLossPct??0)/2?[{symbol:o.symbol,line:"stop"}]:o.cheered&&a<(e.takeProfitPct??0)/2?[{symbol:o.symbol,line:"profit"}]:[]})}function We(e,t){const n=e.filter(a=>a.symbol!==t.symbol),o=e.find(a=>a.symbol===t.symbol)??{symbol:t.symbol,amount:0,cost:0};if(t.side==="buy")return[...n,{symbol:t.symbol,amount:o.amount+t.amount,cost:o.cost+t.cash,alerted:!1,cheered:!1}];const s=Math.max(0,o.amount-t.amount);return s<=o.amount*1e-9?n:[...n,{...o,amount:s,cost:o.cost*(s/o.amount)}]}const To=1,nn=4,He=e=>Math.round(e/nn),on=20,dt=[5,10,25,50];function sn(e,t,n){const o=t.filter(a=>a.at<=e.at).sort((a,r)=>r.at-a.at)[0];if(!o)return{level:"possible",why:"no-deposit",others:n};const s=Math.max(0,Math.round((e.at-o.at)/6e4));return n!==void 0&&n<5?{level:"easy",why:"nobody-else",minutes:s,others:n}:s<30?{level:"easy",why:"minutes-after",minutes:s,others:n}:e.cash>=o.amount*.9&&e.cash<=o.amount*1.1?{level:"possible",why:"same-amount",minutes:s,others:n}:n===void 0||n<on*5?{level:"possible",why:"few-others",minutes:s,others:n}:{level:"hard",why:"mixed-in",minutes:s,others:n}}const an=30;function Ve(e){const t=[...e].sort((s,a)=>s.at-a.at),n=t.slice(-an),o=n.some(s=>s.kind==="in")?void 0:t.findLast(s=>s.kind==="in");return o?[o,...n.slice(1)]:n}const $t=(e,t)=>Ve([...e??[],t]);function So(e,t){const n=new Set(e.map(s=>s.hash)),o=e.length<an?-1/0:e[1].at;return t.filter(s=>s.at>=o&&!n.has(s.hash))}const vt=e=>e.paid?.symbol===te?"buy":"sell",Me=e=>e.filter(t=>t.kind==="trade").at(-1),Po=e=>(vt(e)==="buy"?e.paid?.amount:e.got?.amount)??0,Bo=e=>e.flatMap(t=>t.kind==="in"&&t.got?.symbol===te?[{at:t.at,amount:t.got.amount}]:[]);async function Ze(e,t,n,o=!1){const s=Bo(e),a=Me(e);if(!a&&s.length===0)return;const r=s.at(-1),i=!o&&a&&!(r&&r.at>a.at)?"trade":"now",l=i==="trade"?a.at:t,g=s.filter(B=>B.at<=l).at(-1)?.at;let d;const k=g===void 0?void 0:Zt(g,l);if(k&&n){const B=e.filter(b=>b.at>k.from&&b.at<=k.to).reduce((b,C)=>b+(C.kind==="in"?To:nn),0);d=await n(k.from,k.to).then(b=>Math.max(0,b-B)).catch(()=>{})}return{about:i,hiding:sn({at:l,cash:i==="trade"?Po(a):0},s,d)}}function Eo(e){let t=[];const n=new Set;for(const o of e)if(o.kind==="trade"&&o.paid&&o.got){const s=vt(o)==="buy",[a,r]=s?[o.got,o.paid]:[o.paid,o.got];t=We(t,{side:s?"buy":"sell",symbol:a.symbol,amount:a.amount,cash:r.amount})}else o.kind==="in"&&o.got&&o.got.symbol!==te?n.add(o.got.symbol):o.kind==="out"&&o.paid&&o.paid.symbol!==te&&(t=We(t,{side:"sell",symbol:o.paid.symbol,amount:o.paid.amount,cash:0}));return t.filter(o=>!n.has(o.symbol)&&o.cost>0)}const Ct=(e,t)=>Math.abs(e-t)<=Math.max(Math.abs(e),Math.abs(t))*1e-6;function Mo(e,t,n,o){const s=new Map(Eo(n).map(a=>[a.symbol,a]));return Object.entries(t).flatMap(([a,r])=>{if(a===te||!(r>0))return[];const i=e.find(B=>B.symbol===a),l=s.get(a),g=i?.amount??0,d=r>g&&!Ct(r,g),k=d?(i?.cost??0)+(r-g)*(o(a)??0):(i?.cost??0)*Math.min(1,r/g);return[{symbol:a,amount:r,cost:l&&Ct(l.amount,r)?l.cost:k,alerted:!d&&i?.alerted===!0,cheered:!d&&i?.cheered===!0}]})}const rn=6e4,No={going:10*6e4,unknown:30*6e4,done:30*6e4},Oo={going:["lost"],unknown:["going"],done:["going","unknown","lost","failed"],failed:["going","unknown","lost"]},Co={going:"sent",unknown:"unknown",lost:"failed",failed:"failed",done:"filled",seen:"filled"},Dt=(e,t)=>Math.abs(e-t)<=Math.max(Math.abs(e),Math.abs(t))*1e-4;function lt(e,t){return t.hash&&e.hash?t.hash===e.hash:e.at<t.at-rn||e.paid?.symbol!==t.paid?.symbol||e.got?.symbol!==t.got?.symbol?!1:!e.paid||!t.paid?Dt(e.got?.amount??0,t.got?.amount??0):t.leaves?Dt(e.paid.amount,t.leaves):e.paid.amount>=t.paid.amount*.9999&&e.paid.amount<=t.paid.amount*1.25}const je=(e,t)=>({kind:e.paid?e.got?"trade":"out":"in",at:t?.at??e.at,paid:e.paid,got:t?.got??e.got,hash:t?.hash??e.hash,...e.open===void 0?{}:{open:e.open}}),Fe=e=>Ve([...e.trail??[],...(e.going??[]).filter(t=>t.state==="done").map(t=>je(t))]),ut=e=>{const[t,n]=e.side==="buy"?[te,e.symbol]:[e.symbol,te];return{id:e.id,order:e.id,at:e.createdAt,paid:{symbol:t,amount:Number(e.sellAmount)},got:{symbol:n,amount:Number(e.expected)}}};function Do({clock:e,countBuy:t,store:n}){const o=d=>d==="done"||d==="seen",s=d=>d===void 0||d==="lost"||d==="failed"?0:1;function a(d,k,B,b){k.paid&&k.got&&(k.paid.symbol===te&&s(B)!==s(b)&&t(d,d,(s(B)-s(b))*k.paid.amount,k.at),o(B)!==o(b)&&n.count("trades",o(B)?1:-1)),k.state=B,k.since=e(),d.going?.includes(k)||(d.going=[...d.going??[],k].slice(-20)),k.order&&n.updateOrder(k.order,C=>{C.status=Co[B],k.hash&&(C.txHash=k.hash)})}function r(d,{state:k,...B}){const b=d.going?.find(_=>_.id===B.id);if(b&&!Oo[k].includes(b.state))return;const C=Object.fromEntries(Object.entries(B).filter(([,_])=>_!==void 0)),z=Object.assign(b??{since:0,state:k},C);let Y;return n.update(d.id,_=>{const v=k==="failed"?void 0:_.going?.find(y=>y.unasked&&lt(je(y),z));if(v){Object.assign(v,{id:z.id,order:z.order,paid:z.paid,open:z.open,unasked:void 0}),_.trail=_.trail?.map(y=>y.hash===v.hash?je(v,y):y),b&&(_.going=_.going?.filter(y=>y!==b)),a(_,v,"seen","seen");return}z.hash&&_.trail?.some(y=>y.hash===z.hash)||(Y=b?.state??"new",a(_,z,k,b?.state))}),Y}function i(d,k){const B=b=>(b.state==="lost"?2:0)+(b.hash||b.leaves?0:1);return(d.going??[]).filter(b=>b.state!=="seen"&&b.state!=="failed"&&lt(k,b)).sort((b,C)=>B(b)-B(C))[0]}function l(d,k,B){const b=B?.state,C=Object.assign(B??{id:k.hash??String(k.at),at:k.at,paid:k.paid,got:k.got,unasked:!0},{since:0,state:b??"seen"});return n.update(d.id,z=>{C.hash=k.hash,a(z,C,"seen",b),z.trail=Ve([...z.trail??[],je(C,k)])}),b}function g(d){const k=(d.going??[]).flatMap(B=>{const b=No[B.state];return b!==void 0&&e()-B.since>b?[{g:B,from:B.state,minutes:b/6e4}]:[]});return k.length&&n.update(d.id,B=>k.forEach(({g:b,from:C})=>a(B,b,"lost",C))),k}return{hear:r,announced:i,see:l,giveUp:g}}const Lo=15e3,Io=2*6e4,Uo=10*6e4;function jo(e,{done:t},n){const{clock:o,coin:s,hasAccount:a,pricesOf:r,screen:i,store:l,toMenu:g,words:d}=e,k=(v,{symbol:y,amount:D})=>`${y===te?ke(D):Te(D)} ${s(v,y).short}`;function B(v,y,D,U){const M=d(v);if(y.kind==="in")return y.got.symbol!==te?{text:M.arrivedCoin(k(v,y.got)),buttons:[g(v)]}:{text:M.arrived(y.got.amount,v.cash,U),buttons:[[{text:M.b.buy,data:"buy",style:"success"}],[{text:M.b.waitCrowd,data:"wait"}]]};const $=i("");if(y.kind==="out")return D?{text:M.sentOut(k(v,D.paid),D.open===!0),buttons:[g(v)]}:{text:M.leftUnasked(k(v,y.paid)),buttons:$?[[{text:M.b.wallet,webApp:$,style:"primary"}]]:void 0};const O=vt(y);return O==="sell"&&y.got.symbol!==te?{text:M.swapped(k(v,y.paid),k(v,y.got)),buttons:[g(v)]}:t(v,O,(O==="buy"?y.got:y.paid).symbol,(D??y).paid.amount,y.got.amount,{first:U,hash:y.hash,onChain:!0,elsewhere:!D})}function b(v,y){const D=d(v).step;return y.paid?y.got?y.paid.symbol===te?D.buying(s(v,y.got.symbol)):D.selling(s(v,y.paid.symbol)):D.sending(k(v,y.paid)):D.adding(k(v,y.got))}function C(v,y){const D=n.announced(v,y),U=o()-y.at;if(D)return{g:D,wait:D.state==="going"&&!D.order&&y.kind!=="in"&&U<Lo};const M=l.openOrders(v.id).find($=>y.at<$.expiresAt+Uo&&lt(y,ut($)));return M?{g:ut(M)}:{wait:U<Io&&!(y.kind==="in"&&!l.awaits(v.id))}}function z(v,y){const D=So(v.trail??[],y),U=D.filter(M=>M.at<v.account.createdAt-rn);return U.length&&l.update(v.id,M=>M.trail=Ve([...M.trail??[],...U])),D.filter(M=>!U.includes(M)).flatMap(M=>{const{g:$,wait:O}=C(v,M);if(O)return[];const f=Fe(v),L=M.kind==="in"?!f.some(W=>W.kind==="in"):!Me(f),R=n.see(v,M,$);return R==="done"&&M.kind!=="in"?[]:[{...B(v,M,$,L),...$?.order&&!R?{replaces:$.order}:{}}]})}async function Y(v,y,D){const U=l.has(v)?l.user(v):void 0;if(!U||!a(U))return[];const M=U.account.payAddress,$=(F,w)=>F.positions.find(N=>N.symbol===w)?.amount??0,O=await r(Object.keys(y).filter(F=>F!==te&&y[F]>$(U,F)));if(!l.has(v))return[];const f=l.user(v);if(!a(f)||f.account.payAddress!==M)return[];const L=y[te]??0,R=Mo(f.positions,y,D,F=>O[F]);(f.syncedAt===void 0||f.cash!==L||JSON.stringify(f.positions)!==JSON.stringify(R))&&l.update(v,F=>Object.assign(F,{cash:L,positions:R})),f.syncedAt=o();const W=d(f),K=z(f,D);for(const{g:F,from:w,minutes:N}of n.giveUp(f))w!=="done"&&K.push({text:W.lost(b(f,F),N),buttons:[[{text:W.b.balance,data:"bal"},{text:W.b.menu,data:"menu"}]]});return K}function _(v,y){if(!l.has(v))return[];const D=l.user(v);if(!a(D))return[];const U=y.toFixed(4);if(D.waitingTold===U)return[];if(l.update(v,O=>O.waitingTold=U),y<.01)return[];const M=d(D),$=i("?screen=deposit");return[{text:M.waiting(y),buttons:$?[[{text:M.b.moveIn,webApp:$,style:"success"}]]:void 0}]}return{onBalances:Y,onDepositWaiting:_}}const ht=(e,t)=>Array.from({length:Math.ceil(e.length/t)},(n,o)=>e.slice(o*t,(o+1)*t)),Pe=(e,t)=>Promise.race([Promise.resolve(t).catch(()=>{}),new Promise(n=>void setTimeout(()=>n(void 0),e).unref?.())]),Ro=["PEPE","TSLAB","WBNB","NVDAB","FLOKI","XAUM","ETH","QQQB"],Lt=e=>String(e).padStart(2,"0"),cn=e=>e?`${e.every[0]}${(e.every==="week"?e.weekday:e.every==="month"?e.monthday:void 0)??""}-${Lt(e.hour)}${Lt(e.minute)}`:"";function It(e){const t=/^(?:(d)|(w)([0-6])|(m)([1-9]|1\d|2[0-8]))-([01]\d|2[0-3])([0-5]\d)$/.exec(e??"");if(!t)return;const n={hour:Number(t[6]),minute:Number(t[7])};return t[1]?{every:"day",...n}:t[2]?{every:"week",weekday:Number(t[3]),...n}:{every:"month",monthday:Number(t[5]),...n}}const Ne=(e,t,n,o)=>`plan:s:${e}:${t??""}:${cn(n)}:${o}`;function Wo(e){const{bookTag:t,chain:n,coin:o,lang:s,markOf:a,money:r,practising:i,priceOf:l,pricesOf:g,ready:d,spentToday:k,tokenOf:B,toMenu:b,words:C}=e;function z($){const{b:O,list:f}=C($),L=R=>it(n,R,s($)).map(W=>`${W.emoji} ${le(W).replace(/&/g,"&amp;")}`).join("  ");return{text:f(L("meme"),L("stock"),L("coin")),buttons:d($)?[[{text:O.buy,data:"buy",style:"success"},{text:O.menu,data:"menu"}]]:[b($)]}}function Y($,O){const f=C($),{purpose:L,shelf:R,spend:W,time:K}=O,F=a(i($)),w=R==="meme"||R==="stock"||R==="coin",N=w?it(n,R,s($)):Ro.filter(c=>B(c)).map(c=>o($,c)),A=[["meme",f.b.memes],["stock",f.b.stocks],["coin",f.b.coins]],P=c=>L==="plan"?Ne(c,W,K,F):L==="buy"&&W?`buy:a:${c}:${W}:${F}`:`${L}:c:${c}`,T=c=>`pick:${L}:${c}${W||K?`:${W??""}:${cn(K)}`:""}`;return{text:t($,i($))+(L==="buy"?f.pickCoin(W===void 0?void 0:Number(W)):L==="alert"?f.pickAlertCoin:f.pickPlanCoin),buttons:[...ht(N.map(c=>({text:`${c.emoji} ${le(c)}`,data:P(c.symbol)})),2),A.map(([c,u])=>({text:c===R?`• ${u}`:u,data:T(c)})),[w?{text:f.b.back,data:T("")}:{text:f.b.menu,data:L==="buy"?"menu":`${L}s`}]],asks:{purpose:L,...W&&{spend:W},...K&&{time:K}}}}function _($,O){const{maxPerTrade:f,maxPerDay:L}=$.rules,R=r($,O);return Math.min(R.cash,f??1/0,L===null?1/0:L-k($,R))}async function v($,O){const f=C($),L=i($),R=_($,L),W=P=>P.filter(T=>T<=R),K=W(dt).length?W(dt):W([1,2,3]),F=r($,L),{maxPerDay:w}=$.rules,N=K.length===0&&w!==null&&F.cash>=1,A=N?{text:f.b.limits,data:"rules"}:L?{text:f.b.topUp,data:"practice:top"}:{text:f.b.add,data:"dep"};return{text:t($,L)+(N?f.dayUsedUp(o($,O.symbol),w,k($,F)):f.pickAmount(o($,O.symbol),await l(O.symbol),F.cash)),buttons:[K.length?K.map(P=>({text:`${P} ${te}`,data:`buy:a:${O.symbol}:${P}:${a(L)}`})):[A],[{text:f.b.back,data:"pick:buy"},{text:f.b.alertMe,data:`alert:c:${O.symbol}`}]],asks:{purpose:"buy",token:O}}}async function y($,O){const f=C($),L=i($),{positions:R}=r($,L);if(R.length===0)return{text:t($,L)+f.nothingToSell,buttons:[[{text:f.b.buy,data:"buy",style:"success"},{text:f.b.menu,data:"menu"}]]};const W=await g(R.map(w=>w.symbol)),K=w=>(W[w.symbol]??0)*w.amount,F=[...R].sort((w,N)=>K(N)-K(w)).map(w=>{const N=o($,w.symbol);return[{text:`${N.emoji} ${le(N)}  ${W[w.symbol]===void 0?Te(w.amount):`${ke(K(w))} ${te}`}`,data:O?D(w.symbol,O,L):`sell:c:${w.symbol}`}]});return{text:t($,L)+f.pickSell(O),buttons:[...F,b($)],asks:{purpose:"sell",...O&&{fraction:O}}}}const D=($,O,f)=>`sell:f:${$}:${Number((O*100).toFixed(4))}:${a(f)}`;async function U($,O){const f=C($),L=i($),R=o($,O.symbol),W=r($,L).positions.find(F=>F.symbol===O.symbol);if(!W)return{text:t($,L)+f.notHeld(R),buttons:[[{text:f.b.balance,data:"bal"},{text:f.b.menu,data:"menu"}]]};const K=await l(O.symbol);return{text:t($,L)+f.pickShare(R,W.amount,K===void 0?void 0:W.amount*K),buttons:[[25,50,100].map(F=>({text:F===100?f.b.all:`${F}%`,data:D(O.symbol,F/100,L)})),[{text:f.b.back,data:"sell"}]],asks:{purpose:"sell",token:O}}}function M($,O,f,L=!1){const R=C($),W=i($),K=o($,O.token.symbol),[F,w]=O.kind==="buy"?[R.wish.buy(K,Number(O.spend)),`buy:a:${K.symbol}:${O.spend}:${a(W)}`]:O.kind==="sell"?[R.wish.sell(K,O.fraction),D(K.symbol,O.fraction,W)]:[R.planLine(K,Number(O.spend),R.when(O.time)),Ne(K.symbol,O.spend,O.time,a(W))];return{text:t($,W)+R.unsure(F)+(f.length?R.oddWords(f):"")+(L?R.readByClaude:""),buttons:[[{text:R.b.yes,data:w,style:"success"},{text:R.b.no,data:"drop"}]]}}return{list:z,pickCoin:Y,pickAmount:v,pickHolding:y,pickShare:U,confirm:M}}const ge="██████████",q=e=>`${ke(e)} USDT`,G=e=>I(e.shelf==="stock"?`${e.name} (${e.symbol})`:e.short===e.name?e.short:`${e.name} (${e.short})`),we=(e,t)=>`${Te(e)} ${I(t.short)}`,Ae=e=>`${ve.cash(e)} USDT`,Je=e=>`about as many as ${He(e)>1?`${He(e)} trades leave`:"one trade leaves"}`,et=e=>`거래 ${Math.max(1,He(e))}건쯤`,Ye=e=>String(e).padStart(2,"0"),Ho=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],Fo=["일요일","월요일","화요일","수요일","목요일","금요일","토요일"],Yo=e=>`${e}${e%10===1&&e!==11?"st":e%10===2&&e!==12?"nd":e%10===3&&e!==13?"rd":"th"}`;function pt(e,t,n){return new Intl.DateTimeFormat(n==="ko"?"ko-KR":"en-US",{timeZone:t,month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(e)}const qo={b:{tryIt:"🧪 Try it with pretend money",openReal:"Open a real account",otherLang:"한국어",buy:"Buy",sell:"Sell",balance:"💰 Balance",eye:"👁️ Stranger view",alerts:"🔔 Price alerts",plans:"🗓️ Scheduled buys",add:"➕ Add money",out:"📤 Send out",limits:"⚙️ My limits",help:"Help",wallet:"📱 Open my wallet",menu:"← Menu",back:"← Back",practiceOn:"🧪 Practice",practiceOff:"Leave practice",topUp:"+100 pretend USDT",approve:"Approve",approveOnPhone:"Approve on my phone",cancel:"Cancel",again:"Ask for a new price",words:"📝 Write down my 24 words",moveIn:"➡️ Move it into my hidden account",openDeposit:"Open the deposit screen",copyAddress:"📋 Copy the address",openSend:"Open the send screen",seeEye:"👁️ See it as a stranger does",eyeOnPhone:"📱 See it on my phone",publicRecord:"🔎 Open the public record",sellAll:"Sell all",sellHalf:"Sell half",keep:"Keep it",skip:"Skip this time",stopPlan:"Stop this plan",alertMe:"🔔 Alert me instead",newAlert:"+ New alert",newPlan:"+ New scheduled buy",memes:"Memecoins",stocks:"Stocks",coins:"Coins",all:"All",tradeList:"What can I trade?",perTrade:"Per buy",perDay:"Per day",fall:"When it falls",rise:"When it rises",noLimit:"No limit",off:"Off",waitCrowd:"🔔 Tell me when it is a better moment",forget:"Delete everything",yes:"Yes, that is right",no:"No"},practiceTag:`🧪 <i>Practice</i>

`,start:e=>`<b>Everyone sees the trade. No one sees you.</b>

Ordinary trading bots put your wallet address on every trade. Anyone can look it up, follow it and copy you.

Here you trade inside AnomaPay on BNB Chain: memecoins, stocks like Tesla and NVIDIA, BNB, ETH and gold. The public record shows what was traded, not who did it.

I watch prices and speak first, but I cannot move your money. Only your phone can.`+(e?`

<i>This copy of the bot runs in practice mode only.</i>`:""),noAccount:"You have no account here yet. Open a real one, or try it with pretend money first.",practiceOn:e=>`🧪 <b>Practice is on</b>

You have ${ve.cash(e)} pretend USDT. Prices are real, the money is not, and nothing goes on the chain.

Tap a coin to buy it, or type <code>buy 10 PEPE</code>.`,practiceToppedUp:e=>`You now have ${ve.cash(e)} pretend USDT.`,practiceOff:"Practice is off. Your practice money stays where it is: send <code>practice</code> to go back.",accountOpen:`✅ <b>Step 1 of 3 done: your account is open</b>

The key that moves money is on this phone and nowhere else. I hold see-only keys: I can read your balance to warn you in time, but I can never spend it.

<b>Step 2.</b> Write down your 24 words, then put in a little USDT.`,accountChanged:`🔄 <b>The account behind this chat was changed</b>

From now on I look after the account that was just chosen on your phone, and the deposit address has changed with it. The old account and its money are still there: its 24 words open it.

If this was not you, somebody else is using your Telegram. Do not deposit anything, and look at the list of devices in Telegram’s settings.`,languageSet:"English from now on.",menu:`<b>What would you like to do?</b>

Tap a button, or just type:
<code>buy 10 PEPE</code>
<code>sell half PEPE</code>
<code>alert BNB above 1000</code>
<code>buy 5 BNB every day at 9</code>`,help:`<b>What you can type</b>

<code>buy 10 PEPE</code>: spend 10 USDT on PEPE
<code>sell all PEPE</code>, <code>sell half</code>, <code>sell 30%</code>
<code>balance</code>: what you have and how it is doing
<code>stranger</code>: how you look from outside
<code>alert BNB above 1000</code>, <code>alert PEPE -10%</code>
<code>buy 5 BNB every day at 9</code>
<code>deposit</code>, <code>withdraw</code>, <code>limits</code>, <code>coins</code>, <code>practice</code>

<b>Who can do what</b>
I can look and ask. I cannot trade: every order waits for the yellow button on your phone. Telegram keeps chats with bots on its servers, so it could read this one.

<i>AnomaEASY is an independent, open-source project. It is not made by Anoma, AnomaPay, Binance or Telegram, and it takes no fee of its own.</i>`,unclear:`I did not understand that.

Try <code>buy 10 PEPE</code>, <code>sell all PEPE</code> or <code>balance</code>.`,noToken:e=>`${e?`“${I(e)}” is not`:"That is not"} on AnomaPay’s list, so it cannot be traded there.`,notTradable:e=>`${I(e)} can be held and sent inside AnomaPay, but not traded there right now.`,cashToken:"USDT is the money you trade with. Which coin would you like to buy or sell?",noAmount:"How much? For example <code>buy 10 PEPE</code> spends 10 USDT, and <code>alert PEPE -10%</code> waits for a 10% fall.",oneAtATime:`One order at a time, please: one coin, bought with USDT or sold for USDT.

For example <code>sell all PEPE</code>, and when that is done <code>buy 20 Tesla</code>.`,onlyUsdt:"I count in USDT. One USDT is about one dollar, so <code>buy 10 PEPE</code> spends about 10 dollars.",onlyTimes:`I can ask you to buy one coin for a fixed amount, every day, every week or every month (from the 1st to the 28th). Nothing else runs on a schedule.

<code>buy 5 BNB every day at 9</code>
<code>buy 20 Tesla every Monday at 8pm</code>
<code>buy 50 gold every month on the 15th</code>`,alone:"I never trade by myself. I can tell you when a price is reached, and then you decide. Type for example <code>alert BNB above 1000</code>.",notAlone:"I never trade by myself. I tell you as soon as the price is there, and then you decide.",unsure:e=>`<b>Did I read that right?</b>

${e}`,wish:{buy:(e,t)=>`Buy ${G(e)} for ${q(t)}`,sell:(e,t)=>`Sell ${t>=1?"all":`${Number((t*100).toFixed(1))}%`} of your ${G(e)}`},oddWords:e=>`

What I do not know: ${e.slice(0,5).map(t=>`“${I(t.slice(0,30))}”`).join(", ")}`,readByClaude:`

<i>I could not read your sentence, so Claude read it for me.</i>`,helpClaude:`

A sentence I cannot read goes to Claude, an AI made by Anthropic, which tells me what it means. Only that sentence is sent, without your name or account.`,nothingOpen:`No order is waiting, so nothing will be traded.

Price alerts and scheduled buys can be stopped in their lists.`,tooLate:"Your last order is already on its way and cannot be stopped. I will tell you here when it is done.",thanks:"You are welcome.",secret:(e,t)=>`🔒 <b>That looked like ${e==="words"?"the secret words of an account":"the secret key of an account"}. ${t?"I deleted your message":"Please delete your message now"}</b>

I kept nothing of it. But chats with bots pass through Telegram’s servers, so it may no longer be secret. If it belongs to your account, open a new one in the wallet’s settings and send your money there.${e==="key"?" If it was only the number of a transaction, all is well.":""}

Type it nowhere but in the wallet itself. I will never ask for it.`,oldButton:"That button no longer works.",tooFast:"That was a lot at once. Please try again in a few seconds.",onlyText:"I can only read text. Type for example <code>buy 10 PEPE</code>, or tap Menu.",yourId:e=>`Your Telegram number is <code>${e}</code>. Whoever runs this bot can put it into OPERATOR_CHAT_ID to be told when something breaks.`,list:(e,t,n)=>`<b>What you can trade</b>

<b>Memecoins</b>
${e}

<b>Binance stock tokens</b>
${t}

<b>Coins</b>
${n}

Everything is paid in USDT on BNB Chain.`,pickCoin:e=>`<b>What would you like to buy${e===void 0?"":` for ${q(e)}`}?</b>`,pickAlertCoin:"🔔 <b>Which coin should I watch?</b>",pickAlertLine:(e,t)=>`${e.emoji} <b>${G(e)}</b>
Price now ${se(t)} USDT

How far must it move before I tell you? Tap one, or type a price or a percentage.`,pickPlanCoin:"🗓️ <b>What would you like to buy regularly?</b>",pickPlanAmount:e=>`${e.emoji} <b>${G(e)}</b>

How much each time? Tap an amount, or type your own.`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${q(t)} of ${G(e)}</b>

How often should I ask? For another time, type for example <code>buy ${ke(t)} ${I(e.short)} every Friday at 21:30</code>.`,pickAmount:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>
${t===void 0?"":`Price now ${se(t)} USDT
`}You have ${Ae(n)}

How much would you like to spend? Tap an amount, or type your own. Round ones are common, so they stand out less.`,dayUsedUp:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>

You set a limit of ${q(t)} per day and have spent ${q(n)} today. You can buy again tomorrow, or change the limit.`,pickSell:e=>`<b>What would you like to sell${e===void 0?"":e>=1?" all of":` ${Number((e*100).toFixed(1))}% of`}?</b>`,nothingToSell:"You have nothing to sell yet.",pickShare:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>
You have ${we(t,e)}${n===void 0?"":`, worth ${q(n)}`}

How much would you like to sell? Tap one, or type for example 30%.`,notHeld:e=>`You have no ${G(e)}.`,buyCard:(e,t,n,o,s)=>`<b>Buy ${G(e)} with ${q(t)}</b>

${e.emoji} about ${we(n,e)}
Price ${se(o)} USDT

Nothing is bought until you approve${s?" on your phone":""}. You have 3 minutes, and the price is looked up again at that moment.`,sellCard:(e,t,n,o,s,a)=>`<b>Sell ${we(t,e)}</b>${n>=1?" (all of it)":` (${Math.round(n*100)}% of it)`}

💵 about ${q(o)}${s===void 0?"":`
That is ${me(s)} against what you paid`}

Nothing is sold until you approve${a?" on your phone":""}. You have 3 minutes, and the price is looked up again at that moment.`,noPrice:e=>`I could not get a price for ${G(e)} just now. Please try again in a moment.`,tooLittle:(e,t)=>`You have ${Ae(e)} to spend, and this order needs ${q(t)}.`,overTrade:(e,t)=>`You set a limit of ${q(e)} per buy, and this one is ${q(t)}.`,overDay:(e,t,n)=>`You set a limit of ${q(e)} per day. You have spent ${q(t)} today, and this buy would make it ${q(n)}.`,noOrder:" No order was made.",orderGone:"I cannot find that order.",orderClosed:"That order is already closed.",orderExpired:"The 3 minutes are over and the price may have moved. Ask for a new one.",orderChanged:"Your balance or your limits changed after I showed this order, so it was not made.",approveOnPhone:"Real orders are approved on your phone: press the button under the order.",cancelled:"Cancelled. Nothing was traded.",sent:(e,t)=>`📨 <b>Your order to ${t} ${G(e)} is on its way</b>

AnomaPay is making the proof that hides who traded. That takes about a minute.

You can close the phone screen. I will tell you here when it is done.`,unknownOutcome:e=>`⏳ <b>AnomaPay took your ${G(e)} order, but I cannot see how it ended yet</b>

Please do not order it again now, or it may happen twice. I will tell you here as soon as it shows on the chain.`,failed:e=>`⚠️ <b>The order did not go through</b>

${I(e)}

Send <code>balance</code> in a moment to see what the chain says you have.`,step:{buying:e=>`Buying ${G(e)}`,selling:e=>`Selling ${G(e)}`,sending:e=>`Sending ${I(e)}`,adding:e=>`Moving ${I(e)} into your hidden account`},lost:(e,t)=>`⚠️ <b>${e}: nothing of it on the chain after ${t} minutes</b>

I treat it as not done and have stopped waiting. Send <code>balance</code> to see what the chain says you have.`,bought:(e,t,n)=>`✅ <b>You bought ${we(t,e)}</b> for ${q(n)}`,sold:(e,t,n)=>`✅ <b>You sold ${we(t,e)}</b> for ${q(n)}`,cashLeft:e=>`
You have ${Ae(e)} left`,soonInBalance:`
Your balance follows as soon as the chain shows it, usually within a minute.`,elsewhere:e=>`${e==="buy"?", fee included":". The fee is part of what you gave"}.

This was done with your account but not through me, for example on another device.`,record:(e,t,n)=>`

👁️ ${t?"In a real trade, this is all everyone else would see":"This is all everyone else sees"}:
<blockquote>Paid  ${I(e.paid)}
Got  ${I(e.got)}
Trader  ${ge}</blockquote>`+(n?`
With an ordinary trading bot, your wallet address would stand where the black bar is.`:""),swapped:(e,t)=>`🔁 <b>${I(e)} became ${I(t)}</b>

This was done with your account but not through me, for example on another device.`,arrived:(e,t,n)=>`💵 <b>${q(e)} is in your hidden account</b>

You can use ${Ae(t)}.`+(n?`

<b>Step 3 of 3.</b> Make a first small trade, for example <code>buy 5 PEPE</code>.`:"")+`

👁️ A stranger can see that this money came in, but not what you do with it. If you trade right away, the two are easy to connect. Later, when others have traded too, it is harder.`,arrivedCoin:e=>`📥 <b>${I(e)} came into your hidden account</b>

To tell you about gain and loss, I count it as bought at the price of this moment.`,sentOut:(e,t)=>`✅ <b>${I(e)} has been sent</b>

👁️ ${t?"A stranger can see the amount and the address it went to, but not that it came from you.":"A stranger cannot see who paid whom."}`,leftUnasked:e=>`⚠️ <b>${I(e)} left your hidden account</b>

Your phone did not tell me about it. If you sent it yourself, all is well. If not, somebody else has your 24 words: open a new account in the wallet’s settings and send the rest there at once.`,waiting:e=>`📥 <b>${q(e)} has arrived at your deposit address</b>

It is still at an ordinary address that everyone can see. One tap moves it into your hidden account. Only your phone can sign that.`,deposit:e=>`➕ <b>Add money</b>

1. Send USDT on <b>BNB Chain (BEP20)</b> to this address, from an exchange or any wallet:
<code>${I(e)}</code>
2. I tell you here when it arrives.
3. One tap on your phone moves it into the hidden account.

The address is an ordinary one, so a stranger can see what arrives there and that it goes on into AnomaPay. The trades you make after that do not carry an address of yours.`,depositPractice:"In practice you get pretend money instead of making a deposit. In a real account, this is where your deposit address would be.",withdraw:`📤 <b>Send money out</b>

This happens on your phone, because only your phone can sign.

• To an ordinary address (0x…), a stranger can see the amount and that address.
• To another AnomaPay account, a stranger cannot see who paid whom.

Tip: do not send it back to the wallet you paid in from. That ties the two ends together.`,withdrawPractice:`📤 <b>Send money out</b>

Sending happens on the phone screen. With pretend money nothing leaves, but you can see what a stranger would see: the amount and the address if you send to an ordinary address, and nothing about you if you send to another AnomaPay account.`,balanceUnread:"I have not been able to read your balance yet. Please send <code>balance</code> again in a moment.",balance:(e,t,n)=>`💰 <b>${q(e)}</b>

${t.join(`
`)}

👁️ A stranger sees: ${ge}${n?`

<i>Read ${n} minutes ago</i>`:""}`,cashLine:e=>`💵 USDT  ${ve.cash(e)}`,holding:(e,t,n,o)=>`${e.emoji} ${I(le(e))}  ${ve.amount(t)} ${I(e.short)}${n===void 0?"  (no price right now)":`, ${q(n)}${o===void 0?"":`, ${me(o)}`}`}`,eye:{head:`👁️ <b>You, as a stranger sees you</b>

Balance  ${ge}
Coins  ${ge}
Name  ${ge}`,canFind:`

<b>What a stranger can find</b>`,nothing:`

There is nothing about you on the chain yet.`,in:(e,t)=>`
• ${e}: an address put ${I(t)} into AnomaPay`,out:(e,t)=>`
• ${e}: AnomaPay paid ${I(t)} out to an address`,trade:(e,t)=>`
• ${e}: someone swapped ${I(t.paid)} for ${I(t.got)}. No name.`,practice:`

Practice never reaches the chain, so there is nothing to find. <b>If this had been real money, a stranger could find:</b>`,checked:e=>e?`

🔎 I read your last trade from a public node, and your deposit address does stand in it.`:`

🔎 I read your last trade from a public node and searched all of it for your deposit address. It is not there.`,ask:e=>e==="trade"?`

<b>Could they put the money and the trade together?</b>
`:`

<b>If you traded right now, could they put the two together?</b>
`,level:{easy:"Easily. ",possible:"With some luck. ",hard:"Hardly. "},why:(e,t)=>{const n=Math.max(1,e.minutes??0),o=n<90?`${n} minute${n>1?"s":""}`:`${Math.round(n/60)} hours`,s=t==="trade";switch(e.why){case"nobody-else":return s?`The trade came ${o} after the money went in, and almost nobody else used AnomaPay in between.`:`The money went in ${o} ago, and almost nobody else has used AnomaPay since.`;case"minutes-after":return s?`The trade came only ${o} after the money went in.`:`The money went in only ${o} ago.`;case"same-amount":return"The trade was about as large as the deposit, and that is a hint.";case"few-others":return e.others===void 0?"I could not count how many others were active in between.":`Other people added only ${e.others} hidden records ${s?"in between":"since the money went in"}, ${Je(e.others)}.`;case"mixed-in":return`Other people added ${e.others} hidden records ${s?"in between":"since the money went in"}, ${Je(e.others)}. Any of those could be yours.`;case"no-deposit":return"I have not seen money come in, so I cannot compare."}},better:`

To hide better: wait a while after a deposit, use round amounts, and never send money back to the wallet it came from.`,crowd:(e,t)=>`

Hidden records in AnomaPay on BNB Chain: ${e.toLocaleString("en-US")}, ${t} of them from the last 24 hours.`,rule:`
<i>This is a rule of thumb, not a proof.</i>`},waitCrowdSet:e=>`🔔 I will tell you once enough other people have used AnomaPay since your money went in.${e===void 0?"":` In the last 24 hours they added ${e} hidden records, and I wait for 20, so this can take a while.`}`,goodMoment:e=>`👁️ <b>A better moment to trade</b>

Since your money went in, other people have added ${e} hidden records to AnomaPay, ${Je(e)}. A trade now is harder to connect with you.`,stop:(e,t,n,o,s)=>`📉 <b>${G(e)} is down ${me(t).slice(1)} since you bought it</b>

You paid ${q(n)}, now it is worth ${q(o)}. Your line is −${s}%.

Sell? Nothing is sold until you approve.`,profit:(e,t,n,o,s)=>`📈 <b>${G(e)} is up ${me(t).slice(1)} since you bought it</b>

You paid ${q(n)}, now it is worth ${q(o)}. Your line is +${s}%.

Take the profit? Nothing is sold until you approve.`,kept:e=>`${G(e)} stays. I will stay quiet about this line until the price has come halfway back, or you buy more.`,alerts:e=>`🔔 <b>Price alerts</b>

${e.length?`${e.join(`
`)}

Tap a number to delete it.`:"None yet."}

To add one, type <code>alert BNB above 1000</code> or <code>alert PEPE -10%</code>.`,alertLine:(e,t,n)=>`${e.emoji} ${I(le(e))} ${t} ${se(n)} USDT`,alertSet:(e,t,n)=>`🔔 I will tell you when it happens:
${e}

Now ${se(t)} USDT, so that is ${me(n)} away.`,alertPassed:(e,t)=>`${G(e)} is already there: ${se(t)} USDT.`,alertFar:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>

${se(t)} USDT is far away from the price now, ${se(n)} USDT. Is that the price you mean?`,alertHit:(e,t,n,o)=>`🔔 <b>${G(e)} reached ${se(t)} USDT</b>

Now ${se(n)} USDT, ${me(o)} since you set this alert.

Nothing was traded.`,tooManyAlerts:"I keep up to 20 alerts. Please delete one first.",when:e=>{const t=`${Ye(e.hour)}:${Ye(e.minute)}`;return e.every==="day"?`every day at ${t}`:e.every==="week"?`every ${Ho[e.weekday??1]} at ${t}`:`every month on the ${Yo(e.monthday??1)} at ${t}`},plans:e=>`🗓️ <b>Scheduled buys</b>

${e.length?`${e.join(`
`)}

Tap a number to stop it.`:"None yet."}

To add one, type <code>buy 5 BNB every day at 9</code> or <code>buy 20 Tesla every Monday at 8pm</code>.

I only ask. Every buy still needs your approval.`,planLine:(e,t,n)=>`${e.emoji} ${q(t)} of ${I(le(e))}, ${n}`,planSet:(e,t,n)=>`🗓️ I will ask you, and only ask:
${e}

First time: ${t} (${I(n)}). Every buy still needs your approval.`,planDue:(e,t,n,o)=>`🗓️ <b>Time for your scheduled buy</b>

${e.emoji} ${q(t)} of ${G(e)}, ${n}${o===void 0?"":`
Price now ${se(o)} USDT`}

Nothing is bought until you approve.`,planMissed:(e,t)=>`🗓️ <b>A scheduled buy was missed</b>

${e}

I could not ask you on ${t}. I will ask again next time.`,planSkipped:"Skipped. I will ask again next time.",planStopped:"Stopped. I will not ask for this one again.",tooManyPlans:"I keep up to 10 scheduled buys. Please stop one first.",limit:e=>e===null?"no limit":q(e),rules:e=>`⚙️ <b>My limits</b>

Most per buy: ${e.trade}
Most per day: ${e.day}
Tell me when a coin falls: ${e.fall}
Tell me when a coin rises: ${e.rise}

I take no order above your limits. When you buy in the wallet instead, it tells you and asks once more. Tap one to change it.`,offWord:"off",ruleAsk:{maxPerTrade:"What is the most one buy may spend? (USDT)",maxPerDay:"What is the most all buys of one day may spend? (USDT)",stopLossPct:"How far may a coin fall below what you paid before I tell you?",takeProfitPct:"How far must a coin rise above what you paid before I tell you?"},ruleSet:`Changed.

`,forgetAsk:`<b>Delete everything I know about you?</b>

That is the see-only keys of your account, your limits, alerts, scheduled buys and orders, and the list of your trades. After that I can no longer read your balance or warn you.

Your money is not touched. It stays in your account, and the key to it is on your phone. This chat itself is kept by Telegram, so delete it there if you want it gone.`,forgotten:`<b>Done. I know nothing about you any more.</b>

Your account and your money are still in your wallet. If you want me to watch over it again, open the wallet and switch that on in the settings.`,notWatching:`<b>I no longer watch your account</b>

I deleted its see-only keys, so I can neither read your balance nor warn you. You can switch it on again in the wallet’s settings.`,profile:{short:"Trade on BNB Chain without being watched. The record shows the trade, not you. Unofficial, open source.",about:`Everyone sees the trade. No one sees you.

• Trades run inside AnomaPay, so the chain never names you
• The key that moves money stays on your phone. The bot can only look
• It speaks first: price alerts, scheduled buys, stop and profit lines
• Try everything with pretend money

Independent open-source project, not made by Anoma, AnomaPay or Binance.`,commands:{start:"Menu",buy:"Buy",sell:"Sell",balance:"What I have",stranger:"How a stranger sees me",alerts:"Price alerts",plans:"Scheduled buys",limits:"My limits",practice:"Practice with pretend money",language:"English / 한국어",help:"What you can type",forget:"Delete what the bot knows about me"},menuButton:"Wallet"}},zo={b:{tryIt:"🧪 가짜 돈으로 해 보기",openReal:"진짜 계좌 만들기",otherLang:"English",buy:"사기",sell:"팔기",balance:"💰 잔고",eye:"👁️ 남의 눈으로 보기",alerts:"🔔 가격 알림",plans:"🗓️ 예약 매수",add:"➕ 입금",out:"📤 보내기",limits:"⚙️ 내 한도",help:"도움말",wallet:"📱 내 지갑 열기",menu:"← 메뉴",back:"← 뒤로",practiceOn:"🧪 연습",practiceOff:"연습 끝내기",topUp:"가짜 돈 100 USDT 더",approve:"승인",approveOnPhone:"폰에서 승인하기",cancel:"취소",again:"새 가격 받기",words:"📝 24개 단어 적어 두기",moveIn:"➡️ 숨은 계좌로 옮기기",openDeposit:"입금 화면 열기",copyAddress:"📋 주소 복사",openSend:"보내기 화면 열기",seeEye:"👁️ 남의 눈으로 보기",eyeOnPhone:"📱 폰 화면으로 보기",publicRecord:"🔎 공개 기록 열기",sellAll:"전부 팔기",sellHalf:"절반 팔기",keep:"그냥 두기",skip:"이번은 건너뛰기",stopPlan:"예약 끝내기",alertMe:"🔔 사지 말고 알림만",newAlert:"+ 알림 추가",newPlan:"+ 예약 추가",memes:"밈코인",stocks:"주식",coins:"코인",all:"전부",tradeList:"살 수 있는 것 보기",perTrade:"한 번에",perDay:"하루에",fall:"내릴 때",rise:"오를 때",noLimit:"제한 없음",off:"끄기",waitCrowd:"🔔 더 좋은 때 알려 주기",forget:"모두 지우기",yes:"네, 맞습니다",no:"아니요"},practiceTag:`🧪 <i>연습</i>

`,start:e=>`<b>거래는 보여도, 당신은 안 보입니다.</b>

보통 거래 봇은 거래마다 내 지갑 주소를 남깁니다. 그 주소만 알면 누구나 내 거래를 찾아보고 따라 살 수 있습니다.

여기서는 BNB Chain의 AnomaPay 안에서 사고팝니다. 밈코인, 테슬라·엔비디아 같은 주식, BNB, ETH, 금까지 됩니다. 공개 기록에는 무엇을 거래했는지만 남고, 누가 했는지는 남지 않습니다.

저는 가격을 지켜보다가 먼저 말을 걸지만, 돈은 못 움직입니다. 돈은 내 폰에서만 움직입니다.`+(e?`

<i>지금 이 봇은 연습 모드로만 돌고 있습니다.</i>`:""),noAccount:"아직 계좌가 없습니다. 진짜 계좌를 만들거나, 가짜 돈으로 먼저 해 보세요.",practiceOn:e=>`🧪 <b>연습을 시작합니다</b>

가짜 돈 ${ve.cash(e)} USDT가 있습니다. 가격은 진짜이고 돈은 가짜입니다. 체인에는 아무것도 올라가지 않습니다.

코인을 누르면 살 수 있습니다. <code>페페 10달러 사</code>라고 보내도 됩니다.`,practiceToppedUp:e=>`가짜 돈이 ${ve.cash(e)} USDT가 됐습니다.`,practiceOff:"연습을 끝냈습니다. 연습 돈은 그대로 두었습니다. <code>연습</code>이라고 보내면 돌아갑니다.",accountOpen:`✅ <b>3단계 중 1단계 끝: 계좌가 생겼습니다</b>

돈을 움직이는 열쇠는 이 폰에만 있습니다. 제가 가진 것은 보기 전용 열쇠입니다. 잔고를 보고 제때 알려 드릴 수는 있어도, 돈을 쓸 수는 없습니다.

<b>2단계.</b> 24개 단어를 적어 두고, USDT를 조금 넣어 보세요.`,accountChanged:`🔄 <b>이 대화에 연결된 계좌가 바뀌었습니다</b>

이제부터 방금 폰에서 고른 계좌를 지켜봅니다. 입금 주소도 함께 바뀌었습니다. 전에 쓰던 계좌와 그 돈은 그대로 있고, 그 계좌의 24개 단어로 다시 열 수 있습니다.

직접 바꾼 것이 아니라면 다른 사람이 내 텔레그램을 쓰고 있는 것입니다. 아무것도 입금하지 말고, 텔레그램 설정에서 기기 목록을 확인하세요.`,languageSet:"이제부터 한국어로 말하겠습니다.",menu:`<b>무엇을 할까요?</b>

버튼을 누르거나, 이렇게 보내세요.
<code>페페 10달러 사</code>
<code>페페 절반 팔아</code>
<code>비앤비 1000 넘으면 알려줘</code>
<code>매일 9시 비앤비 5달러 사줘</code>`,help:`<b>이렇게 보내면 됩니다</b>

<code>페페 10달러 사</code>: 10 USDT로 페페를 삽니다
<code>페페 전부 팔아</code>, <code>절반 팔아</code>, <code>30% 팔아</code>
<code>잔고</code>: 가진 것과 손익
<code>남의 눈</code>: 밖에서 내가 어떻게 보이는지
<code>비앤비 1000 넘으면 알려줘</code>, <code>페페 10% 내리면 알려줘</code>
<code>매일 9시 비앤비 5달러 사줘</code>
<code>입금</code>, <code>출금</code>, <code>한도</code>, <code>목록</code>, <code>연습</code>

<b>누가 무엇을 할 수 있나</b>
저는 보고 물어볼 수만 있습니다. 거래는 못 합니다. 모든 주문은 폰의 노란 버튼을 눌러야 나갑니다. 봇과의 대화는 텔레그램 서버에 남으므로, 텔레그램은 이 글을 볼 수 있습니다.

<i>AnomaEASY는 독립적으로 만든 공개 소스 프로젝트입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아니며, 따로 받는 수수료가 없습니다.</i>`,unclear:`무슨 뜻인지 모르겠습니다.

<code>페페 10달러 사</code>, <code>페페 전부 팔아</code>, <code>잔고</code>처럼 보내 보세요.`,noToken:e=>`${e?`“${I(e)}”: `:""}AnomaPay 목록에 없어서 거래할 수 없습니다.`,notTradable:e=>`${I(e)}: AnomaPay 안에 두거나 보낼 수는 있지만, 지금은 거래할 수 없습니다.`,cashToken:"USDT는 거래할 때 쓰는 돈입니다. 어떤 코인을 사거나 팔까요?",noAmount:"얼마나 할까요? <code>페페 10달러 사</code>는 10 USDT어치를 사고, <code>페페 10% 내리면 알려줘</code>는 10% 내리기를 기다립니다.",oneAtATime:`주문은 한 번에 하나씩만 받습니다. 코인 하나를 USDT로 사거나, 팔아서 USDT로 받습니다.

예: <code>페페 전부 팔아</code>, 끝나면 <code>테슬라 20달러 사</code>`,onlyUsdt:"저는 USDT로 셉니다. 1 USDT는 약 1달러라서, <code>페페 10달러 사</code>는 10달러쯤 쓰는 주문입니다.",onlyTimes:`코인 하나를 정한 금액만큼 매일, 매주, 매달(1일~28일) 사시겠냐고 물어봐 드릴 수 있습니다. 그 밖의 예약은 없습니다.

<code>매일 9시 비앤비 5달러 사줘</code>
<code>매주 월요일 저녁 8시 테슬라 20달러 사줘</code>
<code>매달 15일 금 50달러 사줘</code>`,alone:"저는 혼자서 사고팔지 않습니다. 가격이 되면 알려 드릴 수는 있습니다. 그때 직접 정하시면 됩니다. 예: <code>비앤비 1000 넘으면 알려줘</code>",notAlone:"저는 혼자서 사고팔지 않습니다. 그 가격이 되면 바로 알려 드리겠습니다. 살지 팔지는 그때 직접 정하시면 됩니다.",unsure:e=>`<b>이렇게 읽은 것이 맞나요?</b>

${e}`,wish:{buy:(e,t)=>`${G(e)} ${q(t)}어치 사기`,sell:(e,t)=>`${G(e)} ${t>=1?"전부":`${Number((t*100).toFixed(1))}%`} 팔기`},oddWords:e=>`

모르는 말: ${e.slice(0,5).map(t=>`“${I(t.slice(0,30))}”`).join(", ")}`,readByClaude:`

<i>제가 읽지 못한 문장이라 Claude가 대신 읽었습니다.</i>`,helpClaude:`

제가 읽지 못하는 문장은 Anthropic의 AI인 Claude에게 보내 뜻을 물어봅니다. 그 문장만 보내고, 이름이나 계좌는 보내지 않습니다.`,nothingOpen:`기다리는 주문이 없습니다. 아무것도 거래되지 않습니다.

가격 알림과 예약은 각 목록에서 지울 수 있습니다.`,tooLate:"마지막 주문은 이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.",thanks:"별말씀을요.",secret:(e,t)=>`🔒 <b>계좌의 ${e==="words"?"비밀 단어":"비밀 열쇠"}처럼 보입니다. ${t?"보내신 글을 지웠습니다":"보내신 글을 지금 지워 주세요"}</b>

저는 그 글을 남겨 두지 않았습니다. 하지만 봇과의 대화는 텔레그램 서버를 거치므로 이제 비밀이 아닐 수 있습니다. 내 계좌의 것이라면 지갑 설정에서 새 계좌를 만들고 돈을 그리로 보내세요.${e==="key"?" 거래 번호였다면 괜찮습니다.":""}

지갑 화면 말고는 어디에도 적지 마세요. 저는 절대 묻지 않습니다.`,oldButton:"이 버튼은 이제 쓸 수 없습니다.",tooFast:"한꺼번에 너무 많이 왔습니다. 몇 초 뒤에 다시 해 주세요.",onlyText:"저는 글자만 읽을 수 있습니다. <code>페페 10달러 사</code>처럼 적거나 메뉴를 눌러 주세요.",yourId:e=>`내 텔레그램 번호는 <code>${e}</code>입니다. 이 봇을 운영하는 사람은 이 번호를 OPERATOR_CHAT_ID에 넣으면 고장이 났을 때 알림을 받습니다.`,list:(e,t,n)=>`<b>거래할 수 있는 것</b>

<b>밈코인</b>
${e}

<b>바이낸스 주식 토큰</b>
${t}

<b>코인</b>
${n}

값은 모두 BNB Chain의 USDT로 치릅니다.`,pickCoin:e=>`<b>${e===void 0?"":`${q(e)}로 `}무엇을 살까요?</b>`,pickAlertCoin:"🔔 <b>어떤 코인을 지켜볼까요?</b>",pickAlertLine:(e,t)=>`${e.emoji} <b>${G(e)}</b>
지금 가격 ${se(t)} USDT

얼마나 움직이면 알려 드릴까요? 하나를 누르거나, 가격이나 %를 적어 주세요.`,pickPlanCoin:"🗓️ <b>무엇을 정기적으로 살까요?</b>",pickPlanAmount:e=>`${e.emoji} <b>${G(e)}</b>

한 번에 얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요.`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${G(e)} ${q(t)}어치</b>

얼마나 자주 물어볼까요? 다른 시간은 <code>매주 금요일 밤 9시 ${I(le(e))} ${ke(t)}달러 사줘</code>처럼 보내면 됩니다.`,pickAmount:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>
${t===void 0?"":`지금 가격 ${se(t)} USDT
`}가진 돈 ${Ae(n)}

얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요. 딱 떨어지는 금액은 남들도 많이 써서 덜 눈에 띕니다.`,dayUsedUp:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>

하루에 ${q(t)}까지만 사도록 정해 두셨고, 오늘 ${q(n)}를 썼습니다. 내일 다시 살 수 있고, 한도를 바꿔도 됩니다.`,pickSell:e=>`<b>무엇을 ${e===void 0?"":e>=1?"전부 ":`${Number((e*100).toFixed(1))}% `}팔까요?</b>`,nothingToSell:"아직 팔 것이 없습니다.",pickShare:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>
가진 양 ${we(t,e)}${n===void 0?"":`, 지금 ${q(n)}`}

얼마나 팔까요? 하나를 누르거나, 30%처럼 적어 주세요.`,notHeld:e=>`${G(e)}: 가지고 있지 않습니다.`,buyCard:(e,t,n,o,s)=>`<b>${q(t)}로 ${G(e)} 사기</b>

${e.emoji} 약 ${we(n,e)}
가격 ${se(o)} USDT

${s?"폰에서 ":""}승인해야 삽니다. 3분 안에 승인하면 되고, 가격은 그때 다시 확인합니다.`,sellCard:(e,t,n,o,s,a)=>`<b>${we(t,e)} 팔기</b>${n>=1?" (전부)":` (가진 것의 ${Math.round(n*100)}%)`}

💵 약 ${q(o)}${s===void 0?"":`
산 값보다 ${me(s)}`}

${a?"폰에서 ":""}승인해야 팝니다. 3분 안에 승인하면 되고, 가격은 그때 다시 확인합니다.`,noPrice:e=>`${G(e)} 가격을 지금 가져오지 못했습니다. 잠시 뒤 다시 해 주세요.`,tooLittle:(e,t)=>`쓸 수 있는 돈은 ${Ae(e)}인데 이 주문은 ${q(t)}입니다.`,overTrade:(e,t)=>`한 번에 ${q(e)}까지만 사도록 정해 두셨는데 이번에는 ${q(t)}입니다.`,overDay:(e,t,n)=>`하루에 ${q(e)}까지만 사도록 정해 두셨습니다. 오늘 이미 ${q(t)}를 썼고, 이번 것까지 하면 ${q(n)}가 됩니다.`,noOrder:" 주문을 넣지 않았습니다.",orderGone:"그 주문을 찾지 못했습니다.",orderClosed:"이미 끝난 주문입니다.",orderExpired:"3분이 지나 가격이 바뀌었을 수 있습니다. 새 가격을 받으세요.",orderChanged:"주문을 보여 드린 뒤에 잔고나 한도가 바뀌어서 이 주문은 넣지 않았습니다.",approveOnPhone:"진짜 주문은 폰에서 승인합니다. 주문 아래 버튼을 눌러 주세요.",cancelled:"취소했습니다. 아무것도 거래하지 않았습니다.",sent:(e,t)=>`📨 <b>${G(e)} ${t==="buy"?"사는":"파는"} 주문을 보냈습니다</b>

지금 AnomaPay가 누가 거래했는지 가리는 증명을 만들고 있습니다. 1분쯤 걸립니다.

폰 화면은 닫아도 됩니다. 끝나면 여기로 알려 드립니다.`,unknownOutcome:e=>`⏳ <b>AnomaPay가 ${G(e)} 주문을 받았는데, 어떻게 끝났는지 아직 안 보입니다</b>

지금 다시 주문하지 마세요. 같은 거래가 두 번 될 수 있습니다. 체인에 나타나는 대로 여기로 알려 드립니다.`,failed:e=>`⚠️ <b>주문이 끝까지 가지 못했습니다</b>

${I(e)}

잠시 뒤 <code>잔고</code>라고 보내면 체인에 실제로 있는 값을 보여 드립니다.`,step:{buying:e=>`${G(e)} 사기`,selling:e=>`${G(e)} 팔기`,sending:e=>`${I(e)} 보내기`,adding:e=>`숨은 계좌로 ${I(e)} 옮기기`},lost:(e,t)=>`⚠️ <b>${e}: ${t}분이 지나도 체인에 나타나지 않았습니다</b>

되지 않은 것으로 보고 더 기다리지 않습니다. <code>잔고</code>라고 보내면 체인에 실제로 있는 값을 보여 드립니다.`,bought:(e,t,n)=>`✅ <b>${we(t,e)} 샀습니다</b>
쓴 돈 ${q(n)}`,sold:(e,t,n)=>`✅ <b>${we(t,e)} 팔았습니다</b>
받은 돈 ${q(n)}`,cashLeft:e=>`, 남은 돈 ${Ae(e)}`,soonInBalance:`
잔고에는 체인에서 확인되는 대로 반영됩니다. 보통 1분 안입니다.`,elsewhere:e=>`${e==="buy"?" (수수료 포함)":`
판 양에는 수수료가 들어 있습니다.`}

이 봇을 거치지 않고 내 계좌로 한 거래입니다. 예를 들면 다른 기기에서 한 것입니다.`,record:(e,t,n)=>`

👁️ ${t?"진짜 거래였다면 남들에게는 이것만 보입니다":"남들에게는 이것만 보입니다"}
<blockquote>낸 것  ${I(e.paid)}
받은 것  ${I(e.got)}
거래한 사람  ${ge}</blockquote>`+(n?`
보통 거래 봇이었다면 검은 줄 자리에 내 지갑 주소가 적혔을 것입니다.`:""),swapped:(e,t)=>`🔁 <b>${I(e)} → ${I(t)}</b>

이 봇을 거치지 않고 내 계좌에서 바꾼 것입니다. 예를 들면 다른 기기에서 한 것입니다.`,arrived:(e,t,n)=>`💵 <b>숨은 계좌에 ${q(e)}가 들어왔습니다</b>

쓸 수 있는 돈은 ${Ae(t)}입니다.`+(n?`

<b>3단계 중 3단계.</b> 작은 거래를 한 번 해 보세요. 예: <code>페페 5달러 사</code>`:"")+`

👁️ 이 돈이 들어온 것은 남도 볼 수 있지만, 이 돈으로 무엇을 하는지는 못 봅니다. 다만 지금 바로 거래하면 둘을 짝짓기 쉽습니다. 남들도 거래한 뒤라면 어려워집니다.`,arrivedCoin:e=>`📥 <b>숨은 계좌에 들어왔습니다: ${I(e)}</b>

손익을 알려 드릴 때는 지금 가격에 산 것으로 셉니다.`,sentOut:(e,t)=>`✅ <b>${I(e)} 보냈습니다</b>

👁️ ${t?"금액과 받은 주소는 남에게 보이지만, 누가 보냈는지는 보이지 않습니다.":"누가 누구에게 보냈는지 남에게 보이지 않습니다."}`,leftUnasked:e=>`⚠️ <b>숨은 계좌에서 나갔습니다: ${I(e)}</b>

폰에서 알려 온 적이 없는 돈입니다. 직접 보냈다면 괜찮습니다. 아니라면 다른 사람이 내 24개 단어를 가지고 있는 것입니다. 지갑 설정에서 새 계좌를 만들고 남은 돈을 바로 그리로 보내세요.`,waiting:e=>`📥 <b>입금 주소에 ${q(e)}가 도착했습니다</b>

아직은 누구나 볼 수 있는 보통 주소에 있습니다. 한 번만 더 누르면 숨은 계좌로 옮겨집니다. 이 서명은 폰에서만 할 수 있습니다.`,deposit:e=>`➕ <b>입금</b>

1. 거래소나 지갑에서 USDT를 <b>BNB Chain(BEP20)</b>으로 이 주소에 보내세요.
<code>${I(e)}</code>
2. 도착하면 여기로 알려 드립니다.
3. 폰에서 한 번 누르면 숨은 계좌로 옮겨집니다.

이 주소는 보통 주소라서 무엇이 들어왔는지, 그 돈이 AnomaPay로 들어갔는지까지는 남도 봅니다. 그다음에 하는 거래에는 내 주소가 남지 않습니다.`,depositPractice:"연습에서는 입금 대신 가짜 돈을 받습니다. 진짜 계좌라면 이 자리에 입금 주소가 나옵니다.",withdraw:`📤 <b>보내기</b>

서명은 폰에서만 할 수 있어서 폰 화면에서 합니다.

• 보통 주소(0x…)로 보내면 금액과 그 주소가 남에게 보입니다.
• 다른 AnomaPay 계좌로 보내면 누가 누구에게 보냈는지 보이지 않습니다.

팁: 돈을 넣었던 그 지갑으로 되돌려 보내지 마세요. 처음과 끝이 이어져 버립니다.`,withdrawPractice:`📤 <b>보내기</b>

보내기는 폰 화면에서 합니다. 가짜 돈은 실제로 나가지 않지만, 남에게 무엇이 보이는지는 그대로 볼 수 있습니다. 보통 주소로 보내면 금액과 주소가 보이고, 다른 AnomaPay 계좌로 보내면 아무것도 보이지 않습니다.`,balanceUnread:"아직 잔고를 읽지 못했습니다. 잠시 뒤 <code>잔고</code>라고 다시 보내 주세요.",balance:(e,t,n)=>`💰 <b>${q(e)}</b>

${t.join(`
`)}

👁️ 남에게 보이는 것: ${ge}${n?`

<i>${n}분 전에 읽은 값입니다</i>`:""}`,cashLine:e=>`💵 USDT  ${ve.cash(e)}`,holding:(e,t,n,o)=>`${e.emoji} ${I(le(e))}  ${ve.amount(t)} ${I(e.short)}${n===void 0?"  (지금 가격 없음)":`, ${q(n)}${o===void 0?"":`, ${me(o)}`}`}`,eye:{head:`👁️ <b>남의 눈으로 본 나</b>

잔고  ${ge}
가진 코인  ${ge}
이름  ${ge}`,canFind:`

<b>남이 찾아낼 수 있는 것</b>`,nothing:`

아직 체인에 나에 대한 것은 아무것도 없습니다.`,in:(e,t)=>`
• ${e}: 어떤 주소가 AnomaPay에 ${I(t)} 넣음`,out:(e,t)=>`
• ${e}: AnomaPay에서 어떤 주소로 ${I(t)} 나감`,trade:(e,t)=>`
• ${e}: 누군가 ${I(t.paid)} → ${I(t.got)} 교환. 이름 없음.`,practice:`

연습은 체인에 올라가지 않으니 찾을 것이 없습니다. <b>진짜 돈이었다면 남이 찾아낼 수 있는 것:</b>`,checked:e=>e?`

🔎 마지막 거래의 공개 기록을 읽어 봤더니 내 입금 주소가 들어 있습니다.`:`

🔎 마지막 거래의 공개 기록을 통째로 읽고 내 입금 주소를 찾아봤습니다. 어디에도 없습니다.`,ask:e=>e==="trade"?`

<b>들어온 돈과 거래를 짝지을 수 있을까요?</b>
`:`

<b>지금 바로 거래하면 둘을 짝지을 수 있을까요?</b>
`,level:{easy:"쉽습니다. ",possible:"운이 좋으면 할 수 있습니다. ",hard:"어렵습니다. "},why:(e,t)=>{const n=Math.max(1,e.minutes??0),o=n<90?`${n}분`:`${Math.round(n/60)}시간`,s=t==="trade";switch(e.why){case"nobody-else":return s?`돈이 들어가고 ${o} 뒤에 거래가 있었는데, 그사이 AnomaPay를 쓴 다른 사람이 거의 없습니다.`:`돈이 들어간 지 ${o} 됐고, 그 뒤로 AnomaPay를 쓴 다른 사람이 거의 없습니다.`;case"minutes-after":return s?`돈이 들어가고 겨우 ${o} 뒤에 거래가 있었습니다.`:`돈이 들어간 지 겨우 ${o} 됐습니다.`;case"same-amount":return"거래 금액이 들어온 금액과 거의 같아서 단서가 됩니다.";case"few-others":return e.others===void 0?"그사이 다른 사람이 얼마나 썼는지 세지 못했습니다.":`${s?"그사이":"돈이 들어간 뒤로"} 다른 사람들이 남긴 숨은 기록이 ${e.others}개뿐입니다. ${et(e.others)}입니다.`;case"mixed-in":return`${s?"그사이":"돈이 들어간 뒤로"} 다른 사람들이 숨은 기록을 ${e.others}개 남겼습니다. ${et(e.others)}이고, 그중 어느 것이든 내 거래일 수 있습니다.`;case"no-deposit":return"들어온 돈을 본 적이 없어서 비교할 수 없습니다."}},better:`

더 잘 숨으려면: 입금하고 시간을 두고, 딱 떨어지는 금액을 쓰고, 돈이 온 지갑으로는 되돌려 보내지 마세요.`,crowd:(e,t)=>`

BNB Chain의 AnomaPay에 있는 숨은 기록: ${e.toLocaleString("en-US")}개, 그중 최근 24시간에 ${t}개.`,rule:`
<i>어림셈이지 증명은 아닙니다.</i>`},waitCrowdSet:e=>`🔔 돈이 들어간 뒤로 다른 사람들이 충분히 쓰면 알려 드리겠습니다.${e===void 0?"":` 최근 24시간에 늘어난 숨은 기록은 ${e}개이고 20개를 기다리니, 시간이 좀 걸릴 수 있습니다.`}`,goodMoment:e=>`👁️ <b>거래하기 더 좋은 때입니다</b>

돈이 들어온 뒤로 다른 사람들이 AnomaPay에 숨은 기록을 ${e}개 남겼습니다. ${et(e)}입니다. 지금 거래하면 나와 짝짓기가 더 어렵습니다.`,stop:(e,t,n,o,s)=>`📉 <b>${G(e)}, 산 값보다 ${me(t).slice(1)} 내렸습니다</b>

산 값 ${q(n)}, 지금 ${q(o)}. 정해 둔 선은 −${s}%입니다.

팔까요? 승인하기 전에는 아무것도 팔지 않습니다.`,profit:(e,t,n,o,s)=>`📈 <b>${G(e)}, 산 값보다 ${me(t).slice(1)} 올랐습니다</b>

산 값 ${q(n)}, 지금 ${q(o)}. 정해 둔 선은 +${s}%입니다.

이익을 챙길까요? 승인하기 전에는 아무것도 팔지 않습니다.`,kept:e=>`${G(e)}: 그대로 둡니다. 가격이 절반쯤 되돌아오거나 더 사기 전에는 같은 알림을 보내지 않습니다.`,alerts:e=>`🔔 <b>가격 알림</b>

${e.length?`${e.join(`
`)}

번호를 누르면 지워집니다.`:"아직 없습니다."}

<code>비앤비 1000 넘으면 알려줘</code>, <code>페페 10% 내리면 알려줘</code>처럼 보내면 추가됩니다.`,alertLine:(e,t,n)=>`${e.emoji} ${I(le(e))} ${se(n)} USDT ${t==="above"?"이상":"이하"}`,alertSet:(e,t,n)=>`🔔 이렇게 되면 알려 드리겠습니다.
${e}

지금은 ${se(t)} USDT라서 ${me(n)} 남았습니다.`,alertPassed:(e,t)=>`${G(e)}: 이미 그 가격입니다. 지금 ${se(t)} USDT입니다.`,alertFar:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>

지금 가격은 ${se(n)} USDT인데, ${se(t)} USDT는 많이 떨어져 있습니다. 이 가격이 맞나요?`,alertHit:(e,t,n,o)=>`🔔 <b>${G(e)}, ${se(t)} USDT에 닿았습니다</b>

지금 ${se(n)} USDT, 알림을 건 뒤로 ${me(o)}.

아무것도 거래하지 않았습니다.`,tooManyAlerts:"알림은 20개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.",when:e=>{const t=`${Ye(e.hour)}:${Ye(e.minute)}`;return e.every==="day"?`매일 ${t}`:e.every==="week"?`매주 ${Fo[e.weekday??1]} ${t}`:`매달 ${e.monthday??1}일 ${t}`},plans:e=>`🗓️ <b>예약 매수</b>

${e.length?`${e.join(`
`)}

번호를 누르면 끝납니다.`:"아직 없습니다."}

<code>매일 9시 비앤비 5달러 사줘</code>, <code>매주 월요일 저녁 8시 테슬라 20달러</code>처럼 보내면 추가됩니다.

저는 물어보기만 합니다. 살 때마다 승인이 필요합니다.`,planLine:(e,t,n)=>`${e.emoji} ${I(le(e))} ${q(t)}어치, ${n}`,planSet:(e,t,n)=>`🗓️ 때가 되면 물어보겠습니다. 물어보기만 합니다.
${e}

첫 번째: ${t} (${I(n)}). 살 때마다 승인이 필요합니다.`,planDue:(e,t,n,o)=>`🗓️ <b>예약한 매수 시간입니다</b>

${e.emoji} ${G(e)} ${q(t)}어치, ${n}${o===void 0?"":`
지금 가격 ${se(o)} USDT`}

승인하기 전에는 아무것도 사지 않습니다.`,planMissed:(e,t)=>`🗓️ <b>예약한 매수를 놓쳤습니다</b>

${e}

${t}에 물어봤어야 하는데 그러지 못했습니다. 다음 때에 다시 물어보겠습니다.`,planSkipped:"이번은 건너뜁니다. 다음 때에 다시 물어보겠습니다.",planStopped:"끝냈습니다. 이 예약은 다시 묻지 않습니다.",tooManyPlans:"예약은 10개까지 걸 수 있습니다. 먼저 하나를 끝내 주세요.",limit:e=>e===null?"제한 없음":q(e),rules:e=>`⚙️ <b>내 한도</b>

한 번에 최대: ${e.trade}
하루에 최대: ${e.day}
코인이 내릴 때 알림: ${e.fall}
코인이 오를 때 알림: ${e.rise}

한도를 넘는 주문은 받지 않습니다. 지갑에서 직접 살 때는 넘는다고 알려 드리고 한 번 더 묻습니다. 바꿀 것을 누르세요.`,offWord:"꺼짐",ruleAsk:{maxPerTrade:"한 번에 최대 얼마까지 살 수 있게 할까요? (USDT)",maxPerDay:"하루에 최대 얼마까지 살 수 있게 할까요? (USDT)",stopLossPct:"산 값보다 얼마나 내리면 알려 드릴까요?",takeProfitPct:"산 값보다 얼마나 오르면 알려 드릴까요?"},ruleSet:`바꿨습니다.

`,forgetAsk:`<b>제가 아는 것을 모두 지울까요?</b>

계좌를 보기만 하는 열쇠, 내 한도, 알림, 예약 매수, 주문, 거래 목록이 지워집니다. 그다음부터는 잔고를 읽거나 미리 알려 드릴 수 없습니다.

돈은 그대로입니다. 돈은 내 계좌에 있고 그 열쇠는 내 휴대폰에 있습니다. 이 대화는 텔레그램에 보관되니, 지우려면 텔레그램에서 지우세요.`,forgotten:`<b>모두 지웠습니다</b>

계좌와 돈은 지갑에 그대로 있습니다. 다시 지켜봐 주길 원하면 지갑의 설정에서 켜세요.`,notWatching:`<b>이제 이 계좌를 지켜보지 않습니다</b>

보기만 하는 열쇠를 지웠습니다. 그래서 잔고를 읽거나 미리 알려 드릴 수 없습니다. 지갑의 설정에서 다시 켤 수 있습니다.`,profile:{short:"남이 못 보는 BNB Chain 거래 봇. 기록에는 거래만 남고 나는 안 남습니다. 비공식, 공개 소스.",about:`거래는 보여도, 당신은 안 보입니다.

• AnomaPay 안에서 사고팔아 체인에 누가 했는지 남지 않습니다
• 돈을 움직이는 열쇠는 폰에만 있습니다. 봇은 볼 수만 있습니다
• 가격 알림, 예약 매수, 손절·익절 선에 닿으면 먼저 말을 겁니다
• 가짜 돈으로 전부 해 볼 수 있습니다

독립적으로 만든 공개 소스 프로젝트이며 Anoma, AnomaPay, Binance가 만든 것이 아닙니다.`,commands:{start:"메뉴",buy:"사기",sell:"팔기",balance:"내가 가진 것",stranger:"남의 눈으로 본 나",alerts:"가격 알림",plans:"예약 매수",limits:"내 한도",practice:"가짜 돈으로 연습",language:"한국어 / English",help:"쓸 수 있는 말",forget:"봇이 아는 내 정보 지우기"},menuButton:"지갑"}},xt={en:qo,ko:zo};function _o(e){const{store:t,sealer:n,chain:o,prices:s,mode:a}=e,r=e.miniAppUrl?.replace(/\/$/,""),i=e.now??Date.now,l=f=>f.lang??"en",g=f=>xt[l(f)],d=f=>f.tz??go(l(f)),k=(f,L)=>xe(L,l(f),o.tokens.find(R=>R.symbol===L)),B=f=>Qt(o).find(L=>L.symbol===f&&L.symbol!==te),b=f=>r?`${r}/${f}`:void 0,C=f=>a==="live"&&!!f.account?.payAddress,z=f=>!!f.practice&&(f.practising===!0||a==="practice"),Y=f=>z(f)||C(f),_=(f,L)=>L?f.practice:f,v=(f,L)=>L?g(f).practiceTag:"",y=f=>f?"p":"r",D=async f=>f.length?s.prices(f).catch(()=>({})):{},U=async f=>(await D([f]))[f],M=f=>[{text:g(f).b.menu,data:"menu"}];function $(f,L){return L.spent.day===Ue(d(f),i())?L.spent.amount:0}function O(f,L,R,W=i()){const K=Ue(d(f),i());Ue(d(f),W)===K&&(L.spent={day:K,amount:Math.max(0,$(f,L)+R)})}return{o:e,store:t,sealer:n,chain:o,mode:a,miniAppUrl:r,clock:i,lang:l,words:g,zone:d,coin:k,tokenOf:B,screen:b,hasAccount:C,practising:z,ready:Y,money:_,bookTag:v,markOf:y,pricesOf:D,priceOf:U,toMenu:M,spentToday:$,countBuy:O}}function Ko(e){const{bookTag:t,clock:n,coin:o,hasAccount:s,lang:a,o:r,practising:i,screen:l,store:g,toMenu:d,words:k,zone:B}=e,b=new Map;async function C(y){const D=g.user(y),U=i(D),M=U?D.practice?.trail??[]:s(D)?Fe(D):[],$=U?void 0:Me(M)?.hash,[O,f,L]=await Promise.all([Pe(7e3,r.crowd?.read()),Pe(7e3,Ze(M,n(),r.crowd?(R,W)=>r.crowd.between(R,W):void 0)),$?Pe(7e3,z($,D)):void 0]);return{practice:U,steps:M.filter(R=>R.open!==!1).reverse(),crowd:O,verdict:f??await Ze(M,n()),record:L&&$?{...L,hash:$}:void 0}}async function z(y,D){const U=D.account?.depositAddress;if(!U||!r.lookUp)return;const M=`${y} ${U}`,$=b.get(M);if($)return $;const O=await r.lookUp(y,[U]);return b.size>1e3&&b.clear(),b.set(M,O),O}async function Y(y){const D=k(y),U=D.eye,M=await C(y.id),$=F=>F?`${F.symbol===te?ke(F.amount):Te(F.amount)} ${o(y,F.symbol).short}`:"?",O=F=>pt(F,B(y),a(y)),f=F=>F.kind==="in"?U.in(O(F.at),$(F.got)):F.kind==="out"?U.out(O(F.at),$(F.paid)):U.trade(O(F.at),{paid:$(F.paid),got:$(F.got)}),L=M.steps.slice(0,6).map(f).join(""),R=M.verdict?U.ask(M.verdict.about)+U.level[M.verdict.hiding.level]+U.why(M.verdict.hiding,M.verdict.about)+(M.verdict.hiding.level==="hard"?"":U.better):"",W=l("?screen=eye"),K=!M.practice&&M.verdict&&M.verdict.hiding.level!=="hard"&&M.steps.some(F=>F.kind==="in")&&!y.waitForCrowd;return{text:t(y,M.practice)+U.head+(L?(M.practice?U.practice:U.canFind)+L:U.nothing)+(M.record?U.checked(M.record.mineFound):"")+R+(M.crowd?U.crowd(M.crowd.total,M.crowd.day):"")+(M.verdict?U.rule:""),buttons:[...W?[[{text:D.b.eyeOnPhone,webApp:W}]]:[],...K?[[{text:D.b.waitCrowd,data:"wait"}]]:[],...M.record?[[{text:D.b.publicRecord,url:`https://bscscan.com/tx/${M.record.hash}`}]]:[],d(y)]}}async function _(y){g.update(y.id,U=>U.waitForCrowd=!0);const D=await Pe(7e3,r.crowd?.read());return{text:k(y).waitCrowdSet(D?.day),buttons:[d(y)]}}async function v(y){const D=r.crowd&&(await Pe(7e3,Ze(Fe(y),n(),(M,$)=>r.crowd.between(M,$),!0)))?.hiding;if(!D?.others||D.others<on||D.level==="easy")return;const U=k(y);return{reply:{text:U.goodMoment(D.others),buttons:[[{text:U.b.buy,data:"buy",style:"success"},{text:U.b.seeEye,data:"eye"}]]},told:M=>M.waitForCrowd=void 0}}return{eyeData:C,eye:Y,waitForCrowd:_,betterMoment:v}}class Ut{constructor(t,n,o=Date.now){this.burst=t,this.perMs=n,this.now=o}left=new Map;take(t){const n=this.now(),o=this.left.get(t)??{n:this.burst,at:n},s=Math.min(this.burst,o.n+Math.max(0,n-o.at)/this.perMs*this.burst),a=s>=1;if(this.left.set(t,{n:a?s-1:s,at:n}),this.left.size>5e3)for(const[r,i]of this.left)n-i.at>this.perMs&&this.left.delete(r);return a}}const tt=100,Vo=.026;function Go(e){return dn({cash:0,positions:[],trail:[]},e)}function dn(e,t){return{...e,cash:e.cash+tt,given:(e.given??0)+tt,trail:$t(e.trail,{kind:"in",at:t,got:{symbol:te,amount:tt}})}}const ln=(e,t)=>t===te?e.cash:e.positions.find(n=>n.symbol===t)?.amount??0,un=e=>Vo/e;function hn(e,t,n){if(!(t>0)||!(n>=0)||t>e*(1+1e-9))throw new Error("not-enough");const o=Math.min(t,e-n);if(!(o>0))throw new Error("not-enough");return o}function jt(e,t,n,o,s,a){const r=t==="buy"?te:n,i=un(t==="buy"?1:s),l=hn(ln(e,r),o,i),g=t==="buy"?l/s:l*s,d=l+i;return{paid:l,received:g,book:{...e,cash:t==="buy"?Math.max(0,e.cash-d):e.cash+g,positions:We(e.positions,t==="buy"?{side:t,symbol:n,amount:g,cash:d}:{side:t,symbol:n,amount:d,cash:g}),trail:$t(e.trail,{kind:"trade",at:a,paid:{symbol:r,amount:l},got:{symbol:t==="buy"?n:te,amount:g}})}}}function Qo(e,t,n,o,s,a=1){const r=un(a),i=hn(ln(e,t),n,r),l=i+r;return{...e,cash:t===te?Math.max(0,e.cash-l):e.cash,positions:t===te?e.positions:We(e.positions,{side:"sell",symbol:t,amount:l,cash:0}),trail:$t(e.trail,{kind:"out",at:s,paid:{symbol:t,amount:i},open:o})}}function pn(e){e.account=void 0,e.cash=0,e.positions=[],e.trail=void 0,e.syncedAt=void 0,e.waitingTold=void 0,e.going=void 0,e.waitForCrowd=void 0}const Xo=50;class Zo{data={users:{},orders:{}};save(){}user(t){let n=this.has(t)?this.data.users[String(t)]:void 0;return n||(n={id:t,rules:{...tn},cash:0,positions:[],spent:{day:"",amount:0}},this.data.users[String(t)]=n,this.save()),n}update(t,n){const o=this.user(t);return n(o),this.save(),o}has(t){return Object.hasOwn(this.data.users,String(t))}remove(t){delete this.data.users[String(t)];for(const n of Object.values(this.data.orders))n.userId===t&&delete this.data.orders[n.id];this.save()}users(){return Object.values(this.data.users)}putOrder(t){this.data.orders[t.id]=t,Object.values(this.data.orders).filter(o=>o.userId===t.userId).sort((o,s)=>s.createdAt-o.createdAt).forEach((o,s)=>{(s>=Xo||t.createdAt-o.createdAt>7*864e5)&&delete this.data.orders[o.id]}),this.save()}order(t){return Object.hasOwn(this.data.orders,t)?this.data.orders[t]:void 0}count(t,n=1){this.data.counts={...this.data.counts,[t]:this.counted(t)+n}}counted(t){return this.data.counts?.[t]??0}awaits(t){return this.has(t)&&(this.user(t).going??[]).some(n=>n.state==="going"||n.state==="unknown")}pending(t){return Object.values(this.data.orders).filter(n=>n.userId===t&&n.status==="pending")}openOrders(t){return this.pending(t).filter(n=>!n.practice)}dropOrders(t){for(const n of Object.values(this.data.orders))n.userId===t&&!n.practice&&delete this.data.orders[n.id];this.save()}updateOrder(t,n){const o=this.order(t);if(o)return n(o),this.save(),o}}const mn=e=>Array.from(crypto.getRandomValues(new Uint8Array(e)),t=>t.toString(16).padStart(2,"0")).join(""),Jo=()=>mn(9),Rt=()=>mn(4);function es(e,{pickCoin:t}){const{bookTag:n,clock:o,coin:s,hasAccount:a,lang:r,mode:i,money:l,o:g,practising:d,pricesOf:k,ready:B,screen:b,store:C,toMenu:z,words:Y}=e;function _(c,u){C.update(c,m=>m.lang=u)}function v(c,u){const{b:m,start:S}=Y(c),H=i==="live"?b("?screen=create"):void 0;return{text:u??S(i==="practice"),buttons:[[{text:m.tryIt,data:"practice:on",style:"primary"}],...H?[[{text:m.openReal,webApp:H}]]:[],[{text:m.otherLang,data:"lang"}]]}}function y(c,u){return _(c.id,u??(r(c)==="ko"?"en":"ko")),B(c)?$(c,Y(c).languageSet):v(c)}function D(c){const u=C.update(c.id,h=>{h.practising=!0,h.practice??={...Go(o()),spent:{day:"",amount:0}}}),{b:m,practiceOn:S}=Y(c),H=t(u,{purpose:"buy"}),X=i==="live"&&a(c)?[{text:m.practiceOff,data:"practice:off"}]:[];return{...H,text:S(u.practice.cash),buttons:[...H.buttons.slice(0,-1),[{text:m.menu,data:"menu"},...X]]}}function U(c){const u=C.update(c.id,m=>m.practising=!1);return a(u)?$(u,Y(c).practiceOff):v(u)}function M(c){if(!d(c))return D(c);const u=C.update(c.id,m=>Object.assign(m.practice,dn(m.practice,o())));return $(u,Y(c).practiceToppedUp(u.practice.cash))}function $(c,u=""){const{b:m,menu:S}=Y(c),H=d(c),X=b(""),h=i==="live"?b("?screen=create"):void 0;return{text:`${n(c,H)}${u?`${u}

`:""}${S}`,buttons:[...X?[[{text:m.wallet,webApp:X,style:"primary"}]]:[],[{text:m.buy,data:"buy",style:"success"},{text:m.sell,data:"sell",style:"danger"}],[{text:m.balance,data:"bal"},{text:m.eye,data:"eye"}],[{text:m.alerts,data:"alerts"},{text:m.plans,data:"plans"}],[{text:m.add,data:"dep"},{text:m.out,data:"wd"}],[{text:m.limits,data:"rules"},{text:m.help,data:"help"},{text:m.otherLang,data:"lang"}],...H&&!a(c)?h?[[{text:m.openReal,webApp:h}]]:[]:[[H?{text:m.practiceOff,data:"practice:off"}:{text:m.practiceOn,data:"practice:on"}]]]}}function O(c){const u=Y(c);return{text:u.help+(g.understand?u.helpClaude:""),buttons:[z(c)]}}function f(c,u){const{secret:m}=Y(c);return{text:m(u,!0),wipe:m(u,!1)}}function L(c,u,m){const S=Y(c),H=[{text:S.b.tradeList,data:"tokens"}];switch(u){case"no-token":return{text:S.noToken(m),buttons:[H]};case"not-tradable":return{text:S.notTradable(m??""),buttons:[H]};case"cash-token":return{text:S.cashToken,buttons:[H]};case"no-amount":return{text:S.noAmount};case"one-at-a-time":return{text:S.oneAtATime};case"only-usdt":return{text:S.onlyUsdt};case"time":return{text:S.onlyTimes,buttons:[[{text:S.b.newPlan,data:"pick:plan"}]]};case"alone":return{text:S.alone,buttons:[[{text:S.b.newAlert,data:"pick:alert"},{text:S.b.newPlan,data:"pick:plan"}]]};case"unclear":return{text:S.unclear,buttons:[z(c)]}}}async function R(c){const u=Y(c),m=d(c);if(!m&&(await Pe(6e3,g.refresh?.(c.id)),!c.syncedAt))return{text:u.balanceUnread,buttons:[z(c)]};const S=l(c,m),H=await k(S.positions.map(x=>x.symbol)),X=S.positions.map(x=>({p:x,value:H[x.symbol]===void 0?void 0:x.amount*H[x.symbol]})).sort((x,j)=>(j.value??0)-(x.value??0)),h=X.reduce((x,j)=>x+(j.value??0),S.cash),p=[u.cashLine(S.cash),...X.map(({p:x,value:j})=>u.holding(s(c,x.symbol),x.amount,j,j!==void 0&&x.cost>0?(j/x.cost-1)*100:void 0))],E=m?0:Math.round((o()-c.syncedAt)/6e4);return{text:n(c,m)+u.balance(h,p,E>2?E:void 0),buttons:[[{text:u.b.buy,data:"buy",style:"success"},{text:u.b.sell,data:"sell",style:"danger"}],[{text:u.b.seeEye,data:"eye"}],z(c)]}}function W(c){const u=Y(c);if(d(c))return{text:n(c,!0)+u.depositPractice,buttons:[[{text:u.b.topUp,data:"practice:top",style:"primary"}],z(c)]};const m=c.account.depositAddress,S=b("?screen=deposit");return{text:u.deposit(m),buttons:[[{text:u.b.copyAddress,copy:m}],...S?[[{text:u.b.openDeposit,webApp:S}]]:[],z(c)]}}function K(c){const u=Y(c),m=d(c),S=b(`?screen=withdraw${m?"&practice=1":""}`);return{text:n(c,m)+(m?u.withdrawPractice:u.withdraw),buttons:[...S?[[{text:u.b.openSend,webApp:S}]]:[],z(c)]}}function F(c){const u=Y(c),m={...tn,...c.rules},S=(H,X)=>H===null?u.offWord:`${X}${H}%`;return{text:u.rules({trade:u.limit(m.maxPerTrade),day:u.limit(m.maxPerDay),fall:S(m.stopLossPct,"−"),rise:S(m.takeProfitPct,"+")}),buttons:[[{text:u.b.perTrade,data:"rule:maxPerTrade"},{text:u.b.perDay,data:"rule:maxPerDay"}],[{text:u.b.fall,data:"rule:stopLossPct"},{text:u.b.rise,data:"rule:takeProfitPct"}],z(c)]}}function w(c,u){const m=Y(c);if(!Object.hasOwn(Xe,u))return{text:m.oldButton};const S=Xe[u],H=u==="maxPerTrade"||u==="maxPerDay",X=h=>H?String(h):`${u==="stopLossPct"?"−":"+"}${h}%`;return{text:m.ruleAsk[u],buttons:[S.map(h=>({text:X(h),data:`set:${u}:${h}`})),[{text:H?m.b.noLimit:m.b.off,data:`set:${u}:off`}],[{text:m.b.back,data:"rules"}]]}}function N(c,u,m){return!Object.hasOwn(Xe,u)||m!==null&&!(m>0&&m<=1e6)?!1:(C.update(c.id,S=>{S.rules[u]=m;for(const H of[...S.positions,...S.practice?.positions??[]])u==="stopLossPct"&&(H.alerted=!1),u==="takeProfitPct"&&(H.cheered=!1)}),!0)}function A(c){const{b:u,forgetAsk:m}=Y(c);return{text:m,buttons:[[{text:u.forget,data:"forget:yes",style:"danger"}],[{text:u.keep,data:"menu"}]]}}function P(c){const{forgotten:u}=Y(c);return C.remove(c.id),{text:u}}function T(c){return a(c)?(C.dropOrders(c.id),C.update(c.id,u=>{pn(u),u.plans=u.plans?.filter(m=>m.practice)}),[{text:Y(c).notWatching}]):[]}return{setLang:_,welcome:v,changeLang:y,startPractice:D,leavePractice:U,addPretendMoney:M,menu:$,help:O,secretSeen:f,unknown:L,balance:R,deposit:W,withdraw:K,rules:F,ruleChoices:w,setRule:N,askForget:A,forget:P,stopWatching:T}}const ts=3*6e4;function ns(e){const{bookTag:t,clock:n,coin:o,countBuy:s,hasAccount:a,markOf:r,miniAppUrl:i,money:l,practising:g,priceOf:d,screen:k,spentToday:B,store:b,tokenOf:C,toMenu:z,words:Y}=e;function _(A,P,T){const c=Y(A),u=B(A,l(A,T)),m=Ot(A.rules,P,u);return m&&(m.rule==="maxPerTrade"?c.overTrade(m.limit,P):c.overDay(m.limit,u,u+P))}function v(A,P,T){const c=Y(A),u=_(A,P,T),{cash:m}=l(A,T);if(!u&&P<=m)return;const S=T?{text:c.b.topUp,data:"practice:top"}:{text:c.b.add,data:"dep"};return{text:t(A,T)+(u??c.tooLittle(m,P))+c.noOrder,buttons:[[u?{text:c.b.limits,data:"rules"}:S]]}}async function y(A,P,T,c){const u=Y(A),m=o(A,P.symbol),S=t(A,c);if(!(T>0))return{reply:{text:u.noAmount}};const H=v(A,T,c);if(H)return{reply:{...H,asks:{purpose:"buy",token:P}}};const X=await d(P.symbol);if(X===void 0)return{reply:{text:S+u.noPrice(m)}};const h=T/X,p=U(A.id,"buy",P.symbol,T,h,c);return{order:p,reply:M(A,p,u.buyCard(m,T,h,X,!!i))}}async function D(A,P,T,c){const u=Y(A),m=o(A,P.symbol),S=t(A,c),H=l(A,c).positions.find(j=>j.symbol===P.symbol);if(!H||H.amount<=0)return{reply:{text:S+u.notHeld(m)}};const X=await d(P.symbol);if(X===void 0)return{reply:{text:S+u.noPrice(m)}};const h=H.amount*T,p=h*X,E=H.cost*T,x=U(A.id,"sell",P.symbol,h,p,c);return{order:x,reply:M(A,x,u.sellCard(m,h,T,p,E>0?(p/E-1)*100:void 0,!!i))}}function U(A,P,T,c,u,m){const S=n(),H={id:Jo(),userId:A,side:P,symbol:T,sellAmount:Mt(c),expected:Mt(u),status:"pending",createdAt:S,expiresAt:S+ts,...m?{practice:m}:{}};return b.putOrder(H),H}function M(A,P,T){const{b:c}=Y(A),u=k(`?order=${P.id}`);return{text:t(A,P.practice===!0)+T,card:P.id,buttons:[[u?{text:c.approveOnPhone,webApp:u,style:"success"}:{text:c.approve,data:`ok:${P.id}`,style:"success"}],[{text:c.cancel,data:`no:${P.id}`}]]}}function $(A,{side:P,symbol:T,sellAmount:c,practice:u=!1}){if(P==="buy")return`buy:a:${T}:${c}:${r(u)}`;const m=(u?A.practice:A)?.positions.find(S=>S.symbol===T)?.amount??0;return`sell:f:${T}:${Number(Math.min(100,m>0?Number(c)/m*100:100).toFixed(4))}:${r(u)}`}function O(A,P){const T=Y(A),c=P?b.order(P):void 0;return!c||c.userId!==A.id?{text:T.orderGone}:c.status!=="pending"?{text:T.orderClosed}:n()>c.expiresAt?(b.updateOrder(c.id,u=>u.status="expired"),{text:T.orderExpired,buttons:[[{text:T.b.again,data:$(A,c)}]]}):c}function f(A,P){const T=b.order(P);if(!T||T.userId!==A)return;const c=b.user(A);if(!(T.practice?!c.practice:!a(c))){if(T.status==="pending"&&T.side==="buy"){const u=v(c,Number(T.sellAmount),T.practice===!0);if(u)return b.updateOrder(T.id,m=>m.status="cancelled"),{refused:u}}return{order:T,left:Math.max(0,T.expiresAt-n())}}}async function L(A,P){const T=b.user(A),c=Y(T),u=O(T,P);if("text"in u)return{ok:!1,reply:u};const m=await d(u.symbol),S=O(T,P);if("text"in S)return{ok:!1,reply:S};if(!S.practice||!T.practice)return{ok:!1,reply:{text:c.approveOnPhone}};if(m===void 0)return{ok:!1,reply:{text:c.noPrice(o(T,S.symbol))}};const H=Number(S.sellAmount);try{if(S.side==="buy"&&Ot(T.rules,H,B(T,T.practice)))throw new Error("changed");const{book:X,paid:h,received:p}=jt(T.practice,S.side,S.symbol,H,m,n()),E=!Me(T.practice.trail??[]);return b.updateOrder(S.id,x=>x.status="filled"),b.count("practiceTrades"),b.update(T.id,x=>{x.practice=X,S.side==="buy"&&s(x,x.practice,H)}),{ok:!0,received:p,reply:K(T,S.side,S.symbol,h,p,{practice:!0,first:E})}}catch{return b.updateOrder(S.id,X=>X.status="cancelled"),{ok:!1,reply:{text:t(T,!0)+c.orderChanged}}}}function R(A,P){const T=O(A,P);return"text"in T?T:(b.updateOrder(T.id,c=>c.status="cancelled"),{text:t(A,T.practice===!0)+Y(A).cancelled,buttons:[z(A)]})}function W(A,P){const T=Y(A),c=b.pending(A.id).filter(u=>n()<=u.expiresAt&&(!P||u.symbol===P));return c.length?[...c.flatMap(m=>{const{text:S}=R(A,m.id);return m.messageId===void 0?[]:[{text:S,replaces:m.id}]}),{text:T.cancelled,buttons:[z(A)]}]:[{text:b.awaits(A.id)?T.tooLate:T.nothingOpen,buttons:[[{text:T.b.alerts,data:"alerts"},{text:T.b.plans,data:"plans"}],z(A)]}]}function K(A,P,T,c,u,m){const S=Y(A),H=o(A,T),X=`${Te(P==="buy"?u:c)} ${H.short}`,h=`${ke(P==="buy"?c:u)} ${te}`,p=P==="buy"?{paid:h,got:X}:{paid:X,got:h};return{text:t(A,m.practice===!0)+(P==="buy"?S.bought(H,u,c):S.sold(H,c,u))+(m.practice?S.cashLeft(A.practice.cash):m.elsewhere?S.elsewhere(P):m.onChain?"":S.soonInBalance)+(m.elsewhere?"":S.record(p,m.practice===!0,m.first===!0)),buttons:[[{text:S.b.seeEye,data:"eye"}],...m.hash?[[{text:S.b.publicRecord,url:`https://bscscan.com/tx/${m.hash}`}]]:[],[{text:S.b.menu,data:"menu"}]]}}async function F(A,P,T,c){const u=b.user(A);if(!u.practice||!g(u)||!C(T))return{error:"not-practising"};const m=await d(T);if(m===void 0)return{error:"no-price"};try{const{book:S,received:H}=jt(u.practice,P,T,c,m,n());return b.count("practiceTrades"),b.update(A,X=>{X.practice=S,P==="buy"&&s(X,X.practice,c)}),{received:H}}catch{return{error:"not-enough"}}}async function w(A,P,T,c){const u=b.user(A);if(!u.practice||!g(u)||!(P===te||C(P)))return{error:"not-practising"};const m=P===te?1:await d(P);if(m===void 0)return{error:"no-price"};try{const S=Qo(u.practice,P,T,c,n(),m);return b.update(A,H=>H.practice=S),{ok:!0}}catch{return{error:"not-enough"}}}async function N(A,P){const T=Y(A),c=P.practice===!0,u=C(P.sell),m=P.share??100;return!u||!(m>0&&m<=100)?{reply:{text:T.oldButton}}:D(A,u,m/100,c)}return{overLimit:_,makeBuy:y,makeSell:D,openOrder:f,approvePractice:L,cancel:R,cancelOpen:W,done:K,offerSale:N,practiceTrade:F,practiceSend:w}}function os(e,{done:t},n){const{chain:o,clock:s,coin:a,hasAccount:r,screen:i,sealer:l,store:g,words:d}=e;function k(C,{viewKeys:z,...Y},_=!1){const v=g.user(C).account,y={...Y,sealedViewKeys:l.seal(JSON.stringify(z)),createdAt:s()};if(v?.payAddress===y.payAddress)return l.fits(v.sealedViewKeys)||g.update(C,()=>v.sealedViewKeys=y.sealedViewKeys),{known:!0};if(v&&!_)return{other:v.payAddress};g.dropOrders(C);const D=g.update(C,O=>{pn(O),O.account=y,O.practising=!1}),U=d(D),M=[{text:U.b.add,data:"dep"},{text:U.b.menu,data:"menu"}];if(v)return{say:[{text:U.accountChanged,buttons:[M]}]};const $=i("?screen=backup");return{say:[{text:U.accountOpen,buttons:[...$?[[{text:U.b.words,webApp:$,style:"primary"}]]:[],M]}]}}function B(C,z,{reason:Y="",..._}){const v=g.order(z);if(!v||v.userId!==C||v.practice)return[];const y=g.user(C),D=d(y),U=a(y,v.symbol),M=!Me(Fe(y)),O=["cancelled","expired"].includes(v.status),f=ut(v),L=_.paid?.symbol===f.paid.symbol?_.paid:f.paid,R=_.got?.symbol===f.got.symbol?_.got:f.got,W=n.hear(y,{...f,..._,paid:L,got:R});if(!W)return[];const K=W==="new"?{replaces:z}:{};switch(_.state){case"going":return W==="new"?[{text:D.sent(U,v.side),...K}]:[];case"unknown":return[{text:D.unknownOutcome(U),...K}];case"failed":return O||W==="lost"?[]:[{text:D.failed(Y),...K}];case"done":return[{...t(y,v.side,v.symbol,L.amount,R.amount,{first:M,hash:_.hash}),...K}]}}function b(C,{ago:z,...Y}){const _=g.user(C),v=[Y.paid,Y.got].every(y=>!y||o.tokens.some(D=>D.symbol===y.symbol));r(_)&&v&&(Y.paid||Y.got)&&n.hear(_,{...Y,at:s()-z})}return{onAccount:k,onOrder:B,onStep:b}}const ss=6*36e5,as=20,Wt=20,rs=10;function is(e,{makeBuy:t},n){const{bookTag:o,clock:s,coin:a,hasAccount:r,lang:i,markOf:l,money:g,practising:d,priceOf:k,pricesOf:B,ready:b,screen:C,store:z,tokenOf:Y,toMenu:_,words:v,zone:y}=e,D=(h,p,E)=>({userId:h.id,reply:p,told:()=>void(z.has(h.id)&&z.update(h.id,E))});async function U(){const h=[],p=s(),E=z.users().filter(V=>!V.blocked&&b(V)),x=V=>(V.plans??[]).filter(ae=>ae.nextAt<=p),j=V=>[...r(V)?[!1]:[],...d(V)?[!0]:[]],ee=new Set(E.flatMap(V=>[...j(V).flatMap(ae=>g(V,ae).positions.map(be=>be.symbol)),...(V.alerts??[]).map(ae=>ae.symbol),...x(V).map(ae=>ae.symbol)])),J=await B([...ee]);for(const V of E){const ae=(ne,ie)=>h.push(D(V,ne,ie)),be=(ne,ie,oe,ue)=>ce=>{const Bt=(ne?ce.practice:ce)?.positions.find(En=>En.symbol===ie);Bt&&(Bt[oe==="stop"?"alerted":"cheered"]=ue)};for(const ne of j(V)){const{positions:ie}=g(V,ne);for(const{symbol:oe,line:ue}of Ao(V.rules,ie,ce=>J[ce]))z.update(V.id,be(ne,oe,ue,!1));for(const oe of xo(V.rules,ie,ue=>J[ue]))ae($(V,oe,ne),be(ne,oe.symbol,oe.line,!0))}for(const{alert:ne,price:ie}of vo(V.alerts??[],oe=>J[oe]))ne.hit===void 0&&z.update(V.id,()=>ne.hit=ie),ae(w(V,ne,ie),oe=>oe.alerts=oe.alerts?.filter(ue=>ue.id!==ne.id));for(const ne of x(V)){const ie=oe=>{const ue=oe.plans?.find(ce=>ce.id===ne.id);ue&&(ue.nextAt=ct(ue,y(oe),p))};(ne.practice?d(V):r(V))?ae(p-ne.nextAt>ss?S(V,ne):H(V,ne,J[ne.symbol]),ie):z.update(V.id,ie)}}return h}async function M(){const h=z.users().filter(E=>!E.blocked&&E.waitForCrowd&&r(E));return(await Promise.all(h.map(async E=>({u:E,better:await n(E)})))).flatMap(({u:E,better:x})=>x?[D(E,x.reply,x.told)]:[])}function $(h,p,E){const x=v(h),j=a(h,p.symbol),ee=p.line==="stop"?h.rules.stopLossPct:h.rules.takeProfitPct,J=(V,ae,be)=>{const ne=C(`?sell=${encodeURIComponent(p.symbol)}&share=${ae}${E?"&practice=1":""}`);return ne?{text:V,webApp:ne,style:be}:{text:V,data:`sell:f:${p.symbol}:${ae}:${l(E)}`,style:be}};return{text:o(h,E)+(p.line==="stop"?x.stop:x.profit)(j,p.changePct,p.cost,p.value,ee),buttons:[[J(x.b.sellAll,100,"danger"),J(x.b.sellHalf,50)],[{text:x.b.keep,data:`keep:${p.symbol}`}]]}}function O(h){const p=v(h),E=h.alerts??[];return{text:p.alerts(E.map((x,j)=>`${j+1}. ${p.alertLine(a(h,x.symbol),x.when,x.price)}`)),buttons:[...ht(E.map((x,j)=>({text:`✕ ${j+1}`,data:`alert:del:${x.id}`})),5),[{text:p.b.newAlert,data:"pick:alert"}],_(h)]}}async function f(h,p){const E=v(h),x=await k(p.symbol),j=a(h,p.symbol);if(x===void 0)return{text:E.noPrice(j),buttons:[_(h)]};const ee=J=>({text:`${J>0?"+":"−"}${Math.abs(J)}%`,data:`alert:p:${p.symbol}:${J}`});return{text:E.pickAlertLine(j,x),buttons:[[-20,-10,-5].map(ee),[5,10,20].map(ee),[{text:E.b.back,data:"pick:alert"}]],asks:{purpose:"alert",token:p}}}function L({price:h,pct:p,when:E,move:x},j){const ee=E==="below"?-1:1;return h===void 0?j*(1+ee*p/100):x&&h<j/2?j+ee*h:h}const R=(h,p)=>h>p*Wt||h<p/Wt;async function W(h,p,E=!1){const x=v(h),{token:j}=p,ee=a(h,j.symbol);if((h.alerts??[]).length>=as)return{text:x.tooManyAlerts,buttons:[[{text:x.b.alerts,data:"alerts"}]]};const J=await k(j.symbol);if(J===void 0)return{text:x.noPrice(ee)};const V=L(p,J);if(!(V>0))return{text:x.noAmount};const ae=p.when??(V>=J?"above":"below");if(ae==="above"?J>=V:J<=V)return{text:x.alertPassed(ee,J),buttons:F(h,j.symbol)};if(!E&&R(V,J))return{text:x.alertFar(ee,V,J),buttons:[[{text:x.b.yes,data:`alert:x:${j.symbol}:${V}`,style:"success"},{text:x.b.no,data:`alert:c:${j.symbol}`}]]};const be=p.price===void 0?.005:1e-9,ne=h.alerts?.find(oe=>oe.symbol===j.symbol&&oe.when===ae&&Math.abs(oe.price/V-1)<be),ie=ne??{id:Rt(),symbol:j.symbol,when:ae,price:V,from:J,setAt:s()};return ne||z.update(h.id,oe=>oe.alerts=[...oe.alerts??[],ie]),{text:x.alertSet(x.alertLine(ee,ae,ie.price),J,(ie.price/J-1)*100)+(p.odd?x.oddWords(p.odd):""),buttons:[[{text:x.b.alerts,data:"alerts"},{text:x.b.menu,data:"menu"}]]}}async function K(h,p){const E=await k(p.token.symbol);if(p.side==="buy"&&E!==void 0&&p.price!==void 0&&!p.when&&R(p.price,E))return{guess:{kind:"buy",token:p.token,spend:String(p.price)}};const x=await W(h,p);return{...x,text:`${v(h).notAlone}

${x.text}`}}function F(h,p){const{b:E}=v(h),x=[h,h.practice].some(j=>j?.positions.some(ee=>ee.symbol===p));return[[{text:E.buy,data:`buy:c:${p}`,style:"success"},...x?[{text:E.sell,data:`sell:c:${p}`,style:"danger"}]:[]]]}function w(h,p,E){return{text:v(h).alertHit(a(h,p.symbol),p.price,E,(E/p.from-1)*100),buttons:F(h,p.symbol)}}function N(h){const p=v(h),E=h.plans??[];return{text:p.plans(E.map((x,j)=>`${j+1}. ${p.planLine(a(h,x.symbol),x.amount,p.when(x))}${x.practice?" 🧪":""}`)),buttons:[...ht(E.map((x,j)=>({text:`✕ ${j+1}`,data:`plan:del:${x.id}`})),5),[{text:p.b.newPlan,data:"pick:plan"}],_(h)]}}function A(h,p,E,x,j){return E?x?u(h,p,Number(E),x,j):c(h,p,E,j):P(h,p,x,j)}function P(h,p,E,x){const j=v(h),ee=dt.filter(J=>J<=(h.rules.maxPerTrade??1/0));return{text:o(h,x)+j.pickPlanAmount(a(h,p.symbol)),buttons:[ee.map(J=>({text:`${J} ${te}`,data:Ne(p.symbol,J,E,l(x))})),[{text:j.b.back,data:"pick:plan"}]],asks:{purpose:"plan",token:p,...E&&{time:E}}}}function T(h,p){const E=new Date(`${Ue(y(h),s())}T00:00:00Z`);return{every:p,hour:9,minute:0,...p==="week"?{weekday:E.getUTCDay()}:p==="month"?{monthday:Math.min(28,E.getUTCDate())}:{}}}function c(h,p,E,x){const j=v(h),ee=J=>{const V=T(h,J);return[{text:j.when(V),data:Ne(p.symbol,E,V,l(x))}]};return{text:o(h,x)+j.pickPlanEvery(a(h,p.symbol),Number(E)),buttons:[ee("day"),ee("week"),ee("month"),[{text:j.b.back,data:Ne(p.symbol,void 0,void 0,l(x))}]],asks:{purpose:"plan",token:p,spend:E}}}function u(h,p,E,x,j){const ee=v(h);if(!(E>0))return{text:ee.noAmount};const{every:J,hour:V,minute:ae,weekday:be,monthday:ne}=x,ie=(h.plans??[]).find(ce=>ce.symbol===p.symbol&&ce.amount===E&&ce.every===J&&ce.hour===V&&ce.minute===ae&&ce.weekday===be&&ce.monthday===ne&&ce.practice===!0===j);if(ie)return m(h,ie);if((h.plans??[]).length>=rs)return{text:ee.tooManyPlans,buttons:[[{text:ee.b.plans,data:"plans"}]]};if(h.rules.maxPerTrade!==null&&E>h.rules.maxPerTrade)return{text:ee.overTrade(h.rules.maxPerTrade,E),buttons:[[{text:ee.b.limits,data:"rules"}]]};const oe=ct(x,y(h),s()),ue={id:Rt(),symbol:p.symbol,amount:E,every:J,hour:V,minute:ae,weekday:be,monthday:ne,nextAt:oe,...j?{practice:j}:{}};return z.update(h.id,ce=>ce.plans=[...ce.plans??[],ue]),m(h,ue)}function m(h,p){const E=v(h);return{text:o(h,p.practice===!0)+E.planSet(E.planLine(a(h,p.symbol),p.amount,E.when(p)),pt(p.nextAt,y(h),i(h)),y(h)),buttons:[[{text:E.b.plans,data:"plans"},{text:E.b.menu,data:"menu"}]]}}function S(h,p){const E=v(h);return{text:o(h,p.practice===!0)+E.planMissed(E.planLine(a(h,p.symbol),p.amount,E.when(p)),pt(p.nextAt,y(h),i(h))),buttons:[[{text:E.b.plans,data:"plans"}]]}}function H(h,p,E){const x=v(h),j=p.practice===!0,ee=C(`?plan=${p.id}${j?"&practice=1":""}`);return{text:o(h,j)+x.planDue(a(h,p.symbol),p.amount,x.when(p),E),buttons:[[ee?{text:x.b.approveOnPhone,webApp:ee,style:"success"}:{text:x.b.buy,data:`plan:go:${p.id}`,style:"success"}],[{text:x.b.skip,data:`plan:skip:${p.id}`},{text:x.b.stopPlan,data:`plan:del:${p.id}:x`}]]}}async function X(h,p){const E=(h.plans??[]).find(j=>j.id===p),x=Y(E?.symbol);return!E||!x||!(E.practice?h.practice:r(h))?{reply:{text:v(h).oldButton}}:t(h,x,E.amount,E.practice===!0)}return{tick:U,moments:M,alerts:O,pickAlertLine:f,setAlert:W,instead:K,plans:N,planNext:A,offerPlan:X}}const Ht=10*6e4,Ft=864e5;class cs{desk;choose;menus;orders;look;standing;phone;chain;asked=new Map;helper;constructor(t){this.desk=_o(t),this.helper={one:new Ut(15,Ft,this.desk.clock),all:new Ut(500,Ft,this.desk.clock)},this.choose=Wo(this.desk),this.menus=es(this.desk,this.choose),this.orders=ns(this.desk),this.look=Ko(this.desk),this.standing=is(this.desk,this.orders,this.look.betterMoment);const n=Do(this.desk);this.phone=os(this.desk,this.orders,n),this.chain=jo(this.desk,this.orders,n)}hasAccount=t=>this.desk.hasAccount(t);practising=t=>this.desk.practising(t);see(t,n){const o=this.desk.store.user(t);o.lang&&!o.blocked||this.desk.store.update(t,s=>{s.lang??=yo(n),s.blocked=void 0})}setZone(t,n){const o=this.desk.store.user(t);n.length>60||o.tz===n||!ko(n)||this.desk.store.update(t,s=>{s.tz=n;for(const a of s.plans??[])a.nextAt=ct(a,n,this.desk.clock())})}setLang(t,n){this.menus.setLang(t,n)}async onStart(t,n=""){const o=this.desk.store.user(t);return this.asking(o,[n==="practice"&&!this.desk.practising(o)?this.menus.startPractice(o):this.home(o)])}async onText(t,n){const o=this.desk.store.user(t),s=zn(n);if(s)return this.asking(o,[this.menus.secretSeen(o,s)]);const a=fo(this.desk.chain,n,this.questionTo(o));return this.asking(o,await this.askHelper(o,n,a)??await this.answer(o,n,a))}home=t=>this.desk.ready(t)?this.menus.menu(t):this.menus.welcome(t);asking(t,n){const o=n.at(-1)?.asks;this.asked.delete(t.id),o&&this.asked.set(t.id,{question:o,at:this.desk.clock(),practice:this.desk.practising(t)});for(const[s,{at:a}]of this.asked){if(this.desk.clock()-a<=Ht)break;this.asked.delete(s)}return n}questionTo(t){const n=this.asked.get(t.id);return n&&this.desk.clock()-n.at<=Ht&&n.practice===this.desk.practising(t)?n.question:void 0}async askHelper(t,n,{kind:o,...s}){const{understand:a}=this.desk.o;if(!(o==="unknown"&&"reason"in s&&(s.reason==="unclear"||s.reason==="no-token"))||!a||!this.desk.ready(t)||!this.helper.one.take(t.id)||!this.helper.all.take("all"))return;const i=await a(n).catch(()=>null);if(i)return i.kind==="buy"||i.kind==="sell"?[this.choose.confirm(t,i,[],!0)]:this.answer(t,n,i)}async answer(t,n,o){const s=this.desk.words(t);switch(o.kind){case"menu":return[this.home(t)];case"thanks":return[{text:s.thanks}];case"help":return[this.menus.help(t)];case"tokens":return[this.choose.list(t)];case"practice":return[this.menus.startPractice(t)];case"forget":return[this.menus.askForget(t)];case"language":return[this.menus.changeLang(t,/한국어|한글|korean/i.test(n)?"ko":/english|영어/i.test(n)?"en":void 0)]}if(!this.desk.ready(t))return[this.menus.welcome(t,s.noAccount)];switch(o.kind){case"buy":case"sell":case"plan":return[await this.next(t,{...o,purpose:o.kind})];case"pick":return[await this.next(t,o)];case"unsure":return[this.choose.confirm(t,o.guess,o.odd)];case"alert":return[await this.standing.setAlert(t,o)];case"when":{const a=await this.standing.instead(t,o);return["guess"in a?this.choose.confirm(t,a.guess,o.odd??[]):a]}case"cancel":return this.orders.cancelOpen(t,o.token?.symbol);case"leave":return[this.desk.practising(t)&&this.desk.mode==="live"?this.menus.leavePractice(t):this.menus.menu(t)];case"balance":return[await this.menus.balance(t)];case"eye":return[await this.look.eye(t)];case"deposit":return[this.menus.deposit(t)];case"withdraw":return[this.menus.withdraw(t)];case"rules":return[this.menus.rules(t)];case"alerts":return[this.standing.alerts(t)];case"plans":return[this.standing.plans(t)];case"unknown":return[this.menus.unknown(t,o.reason,o.word)]}}async next(t,n,o=this.desk.practising(t)){const{purpose:s,token:a,spend:r,fraction:i}=n;switch(s){case"buy":return a?r?(await this.orders.makeBuy(t,a,Number(r),o)).reply:this.choose.pickAmount(t,a):this.choose.pickCoin(t,{...n,purpose:s});case"sell":{const l=this.desk.money(t,o).positions,g=a??(i&&l.length===1?this.desk.tokenOf(l[0].symbol):void 0);return g?i?(await this.orders.makeSell(t,g,i,o)).reply:this.choose.pickShare(t,g):this.choose.pickHolding(t,i)}case"alert":return a?this.standing.pickAlertLine(t,a):this.choose.pickCoin(t,{...n,purpose:s});case"plan":return a?this.standing.planNext(t,a,r,n.time,o):this.choose.pickCoin(t,{...n,purpose:s})}}async onButton(t,n){const o=this.desk.store.user(t),s=await this.press(o,n);return this.asking(o,[{...s,edit:!0}])}async press(t,n){const o=this.desk.words(t),[s,a,r,i,l,g]=n.split(":");switch(s){case"menu":return this.desk.ready(t)?this.menus.menu(t):this.menus.welcome(t);case"lang":return this.menus.changeLang(t,a==="ko"||a==="en"?a:void 0);case"practice":return a==="off"?this.menus.leavePractice(t):a==="top"?this.menus.addPretendMoney(t):this.menus.startPractice(t);case"help":return this.menus.help(t);case"tokens":return this.choose.list(t);case"forget":return a==="yes"?this.menus.forget(t):this.menus.askForget(t)}if(!this.desk.ready(t))return this.menus.welcome(t,o.noAccount);const d=this.desk.tokenOf(r),k=Number(i)>0?i:void 0,B=b=>b==="p"&&t.practice?!0:b==="r"&&this.desk.hasAccount(t)?!1:void 0;switch(s){case"bal":return this.menus.balance(t);case"eye":return this.look.eye(t);case"wait":return this.look.waitForCrowd(t);case"dep":return this.menus.deposit(t);case"wd":return this.menus.withdraw(t);case"pick":if(a==="buy"||a==="alert"||a==="plan")return this.choose.pickCoin(t,{purpose:a,shelf:r,spend:k,time:It(l)});break;case"buy":{const b=B(l);if(!a||a==="c"&&d)return this.next(t,{purpose:"buy",token:d});if(a==="a"&&d&&k&&b!==void 0)return this.next(t,{purpose:"buy",token:d,spend:k},b);break}case"sell":{const b=B(l);if(!a||a==="c"&&d)return this.next(t,{purpose:"sell",token:d});if(a==="f"&&d&&Number(k)<=100&&b!==void 0)return this.next(t,{purpose:"sell",token:d,fraction:Number(k)/100},b);break}case"drop":return{text:o.cancelled,buttons:[[{text:o.b.menu,data:"menu"}]]};case"keep":{const b=this.desk.tokenOf(a);return b?{text:o.kept(this.desk.coin(t,b.symbol))}:{text:o.oldButton}}case"alerts":return this.standing.alerts(t);case"alert":if(a==="c"&&d)return this.next(t,{purpose:"alert",token:d});if(a==="p"&&d&&Number(i))return this.standing.setAlert(t,{token:d,pct:Math.abs(Number(i)),when:Number(i)>0?"above":"below"});if(a==="x"&&d&&k)return this.standing.setAlert(t,{token:d,price:Number(k)},!0);if(a==="del")return this.desk.store.update(t.id,b=>b.alerts=b.alerts?.filter(C=>C.id!==r)),this.standing.alerts(t);break;case"plans":return this.standing.plans(t);case"plan":if(a==="s"&&d){const b=B(g);if(b!==void 0)return this.next(t,{purpose:"plan",token:d,spend:k,time:It(l)},b)}if(a==="go")return(await this.standing.offerPlan(t,r)).reply;if(a==="skip")return{text:o.planSkipped};if(a==="del")return this.desk.store.update(t.id,b=>b.plans=b.plans?.filter(C=>C.id!==r)),i?{text:o.planStopped}:this.standing.plans(t);break;case"rules":return this.menus.rules(t);case"rule":return this.menus.ruleChoices(t,a);case"set":return this.menus.setRule(t,a,r==="off"?null:Number(r))?{...this.menus.rules(t),text:o.ruleSet+this.menus.rules(t).text}:{text:o.oldButton};case"ok":return(await this.orders.approvePractice(t.id,a)).reply;case"no":return this.orders.cancel(t,a)}return{text:o.oldButton,buttons:[[{text:o.b.menu,data:"menu"}]]}}practice(t,n){const o=this.desk.store.user(t);n==="off"?this.menus.leavePractice(o):n==="top"?this.menus.addPretendMoney(o):this.menus.startPractice(o)}async offer(t,n){const o=this.desk.store.user(t);return(n.practice===!0?!o.practice:!this.desk.hasAccount(o))?{reply:{text:this.desk.words(o).noAccount}}:n.plan?this.standing.offerPlan(o,n.plan):this.orders.offerSale(o,n)}stopWatching=t=>this.menus.stopWatching(this.desk.store.user(t));setRule=(t,n,o)=>this.menus.setRule(t,n,o);openOrder=(t,n)=>this.orders.openOrder(t,n);approvePractice=(t,n)=>this.orders.approvePractice(t,n);overLimit(t,n,o){const s=this.desk.store.user(t);return o?s.practice&&this.orders.overLimit(s,n,!0):this.orders.overLimit(s,n,!1)}practiceTrade=(t,n,o,s)=>this.orders.practiceTrade(t,n,o,s);practiceSend=(t,n,o,s)=>this.orders.practiceSend(t,n,o,s);onAccount=(t,n,o)=>this.phone.onAccount(t,n,o);onOrder=(t,n,o)=>this.phone.onOrder(t,n,o);onStep=(t,n)=>this.phone.onStep(t,n);eyeData=t=>this.look.eyeData(t);onBalances=(t,n,o)=>this.chain.onBalances(t,n,o);onDepositWaiting=(t,n)=>this.chain.onDepositWaiting(t,n);tick=()=>this.standing.tick();moments=()=>this.standing.moments();totals(){const t=this.desk.store.users();return{accounts:t.filter(this.desk.hasAccount).length,trades:this.desk.store.counted("trades"),practising:t.filter(n=>n.practice).length,practiceTrades:this.desk.store.counted("practiceTrades")}}}const Yt=5*6e4,qt=1.5,zt=(e,t)=>e>t*qt||t>e*qt;class ds{constructor(t,n=(a,r)=>fetch(a,r),o=2e4,s=Date.now){this.chain=t,this.fetchFn=n,this.maxAgeMs=o,this.now=s}cache=new Map;doubted=new Map;readAt=-1/0;troubledSince;reading;async prices(t){return Object.fromEntries(Object.entries(await this.market(t)).map(([n,o])=>[n,o.price]))}async market(t){t.length&&this.readAt<this.now()-this.maxAgeMs&&await(this.reading??=this.readAll().finally(()=>this.reading=void 0));const n={};for(const o of t){const s=this.cache.get(o);s&&s.at>=this.now()-Yt&&(n[o]={price:s.price,day:s.day})}return n}async readAll(){const t=Array.from({length:Math.ceil(this.chain.tokens.length/30)},(o,s)=>this.chain.tokens.slice(s*30,s*30+30));(await Promise.all(t.map(o=>this.read(o).catch(()=>!1)))).every(Boolean)?(this.readAt=this.now(),this.troubledSince=void 0):this.troubledSince??=this.now()}async read(t){const n=await Xt(8e3,async s=>{const a=await this.fetchFn(`https://api.dexscreener.com/tokens/v1/bsc/${t.map(r=>r.address).join(",")}`,{signal:s});return a.ok?await a.json():void 0});if(!n)return!1;const o=new Map;for(const s of n){const a=s.baseToken.address.toLowerCase(),r=Number(s.priceUsd),i=s.liquidity?.usd??0;r>0&&i>=(o.get(a)?.liquidity??0)&&o.set(a,{price:r,liquidity:i,day:s.priceChange?.h24})}for(const s of t){const a=o.get(s.address.toLowerCase());a&&this.believes(s.symbol,a.price)&&this.cache.set(s.symbol,{price:a.price,day:a.day,at:this.now()})}return!0}believes(t,n){const o=this.cache.get(t),s=this.doubted.get(t);return o!==void 0&&o.at>=this.now()-Yt&&zt(n,o.price)&&(s===void 0||zt(n,s))?(this.doubted.set(t,n),!1):(this.doubted.delete(t),!0)}}const ls={USDT:1,USDC:1,USD1:1,USDe:1,WBNB:880,ETH:3900,XAN:.031,XAUM:4180,LINK:21.4,UNI:9.8,AAVE:265,WLFI:.19,PEPE:94e-7,FLOKI:71e-6,BABYDOGE:12e-10,CHEEMS:11e-7,$BANANA:.0062,MUBARAK:.027,TUT:.019,BROCCOLI:.024,哈基米:.0432,龙虾:.0118,币安人生:.152,QQQB:612,SPCXB:418,SPYB:688,CRCLB:121,MUB:141,TSLAB:402,NVDAB:188,SNDKB:96,MSTRB:334,GMEB:27.6,AAPLB:266,BNCB:14.2};class us{table;constructor(t=ls){this.table={...t}}set(t,n){this.table[t]=n}async prices(t){const n={};for(const o of t)this.table[o]!==void 0&&(n[o]=this.table[o]);return n}}const hs=/(<\/?[bi]>|<code>[\s\S]*?<\/code>|<blockquote>[\s\S]*?<\/blockquote>)/,_t=e=>e.replace(/^<\w+>|<\/\w+>$/g,""),Oe=(e,t)=>e.replace(/&(?!(?:amp|lt|gt);)/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/█+/g,n=>Ke(t,n.length*.62)),ps=e=>e.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&"),ms=(e,t)=>`<div class="paper s draw">${e.split(`
`).map(n=>n.split(/ {2,}/)).map(([n,...o])=>pe(Oe(n,t),Oe(o.join(" "),t))).join("")}</div>`;function bn(e,t,n=!1){let o="",s="";const a=()=>{s.trim()&&(o+=`<span class="t">${s.replace(/^\n+|\n+$/g,"")}</span>`),s=""};for(const r of e.split(hs))if(r.startsWith("<blockquote>"))a(),o+=ms(_t(r),t);else if(r.startsWith("<code>")){const i=_t(r);s+=n?`<button type="button" class="say" data-say="${I(ps(i))}">${Oe(i,t)}</button>`:`<code>${Oe(i,t)}</code>`}else s+=/^<\/?[bi]>$/.test(r)?r:Oe(r,t);return a(),o}const bs={title:"AnomaEASY: everyone sees the trade, no one sees you",about:"A Telegram bot for private trading on BNB Chain. The public record shows what was traded, never who did it. Try the real bot on this page with pretend money.",otherLang:"한국어",langLabel:"Change language",nav:{seen:"What others see",how:"How it works",limits:"What it cannot hide"},source:"Source code",wallet:{have:"Your wallet is in this browser.",open:"Open it"},paper:{cap:"BNB Chain public record",anyone:"anyone can read",time:"Time",paid:"Paid",got:"Got",trader:"Trader",hidden:"hidden"},eyes:{mine:"You see",others:"Others see"},film:{name:"The film about AnomaEASY",close:"Close",subtitles:{en:"English",ko:"Korean"}},hero:{one:"Everyone sees the trade.",two:["No one sees ","you","."],sub:"A Telegram bot that buys and sells memecoins, stocks and coins on BNB Chain. Other bots leave your wallet address on every trade. This one leaves a black bar.",telegram:"Open in Telegram",app:"Open the app",film:"Watch the film",length:"2:16",soon:"The bot’s server is not switched on yet. Its real code already runs in the chat on this page, and the app works on its own.",out:"This is all that gets out",outYours:"You just traded. With real money, this is all that would get out",outNote:"An ordinary bot writes your wallet address where the black bar is.",example:"example",now:"just now",own:"Only you see this side",shut:"Others see none of this side",real:"This is the bot’s real code, running inside this page."},chat:{label:"Try the bot",prices:{none:"pretend money",live:"live prices, pretend money",made:"example prices, pretend money"},madeUp:"The price source does not answer right now, so this page uses example prices.",again:"Start over",placeholder:"Type to the bot",send:"Send",typing:"The bot is typing",failed:"Something went wrong here. Please try that again.",first:["buy 10 PEPE","buy 25 Tesla","alert BNB +5%"],traded:["stranger","balance"],fallen:["stranger","buy 5 BNB every day at 9","limits"],fall:(e,t)=>`Make ${e} fall ${t}%`,fell:(e,t)=>`You made ${e} fall ${t}%, on this page only`},look:{head:"Now look yourself up",sub:"Anyone can search any address on BNB Chain. No login, no permission, and you never find out who did.",example:"This is an example. Make a trade in the chat above, and your own will be here.",yours:"These are the practice trades you just made above. With real money it would look like this.",address:"example address",ordinary:"With an ordinary trading bot",here:"With AnomaEASY",in:"Money in",bought:"Trades",holds:"Holds now",result:"Winning or losing",into:e=>`${e} USDT into AnomaPay`,came:e=>`${e} USDT`,ordinaryNote:"Whoever finds this address sees all of it, forever, and can copy each trade as it happens.",hereNote:"They see that money went into AnomaPay. The trail ends there.",copy:'Copying is automatic by now. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode’s public guide</a> builds a BNB Chain bot that repeats the purchases of any wallet you point it at.'},hide:{head:"How well hidden?<br>The bot tells you.",sub:"Hiding is not yes or no. If you put money in and trade a minute later, a stranger can guess that it was you. Wait, and others trade in the meantime.",put:"I put in 100 USDT and trade",later:"later",amounts:["10 USDT","100 USDT"],waits:["1 minute","10 minutes","1 hour","6 hours","1 day","3 days","1 week"],wait:"How long you wait",amount:"How much you trade",ask:"Could a stranger tell that it was me?",dots:(e,t,n)=>e==="0"?"Nobody else leaves a hidden record in that time.":t===0?"Other people leave about one hidden record in that time. A single trade leaves four.":`Other people leave about ${e} hidden records in that time, as many as ${t===1?"one trade does":`${t} trades do`}. Each dot is ${n>1?`${n} trades`:"one trade"}.`,find:"Which one is you?",counted:(e,t,n)=>`Counted on BNB Chain just now: ${e} hidden records, ${t} from the last 24 hours, ${n} from the last 7 days.`,older:(e,t,n)=>`Counted on BNB Chain on December 22, 2026: ${e} hidden records, ${t} from 24 hours, ${n} from 7 days.`,rule:"This is the same rule the bot uses. It is a rule of thumb, not a proof."},steps:{head:"From Start to your first trade",sub:"Five taps to a first practice trade. With real money it is sixteen, besides the steps at your exchange. Six of them are for writing down and proving your 24 words.",list:[["Open an account","One tap. No name, no email, no waiting. The key that moves money is made on your phone and stays there."],["Put in a little USDT","Send it to your own deposit address from an exchange or a wallet. The bot tells you when it is there, and one tap moves it in. The first time, that address also needs about a cent of BNB for the network fee."],["Order in the chat, approve on the phone","Type “buy 10 PEPE” or tap a button. The phone shows what you get, what it costs and what others will see. Only the yellow button moves money."],["Look back as a stranger","About a minute later the trade is done. One switch shows your account the way everyone else sees it."]],alt:["The screen after opening an account","The deposit screen","The approval screen with its yellow button","The account as others see it, with black bars"]},who:{head:"The bot can look.<br>Only your phone can pay.",sub:"The bot’s server keeps keys that open your balance, so it can warn you in time. The key that signs a payment is made on your phone and never leaves it.",cols:["What you have","What you trade","Who you are","Can spend it"],rows:[["You","all of it","all of it","only you know","Yes, with the yellow button"],["The bot’s server","sees it, to warn you in time","sees it","your Telegram number","No"],["Telegram","only what the chat says","only what the chat says","your Telegram account","No"],["AnomaPay’s servers","only what a trade uses","see it, to make the proof","an account without a name","No"],["Everyone else","#","the trade, without a name","#","No"]],prove:"Do not take our word for it",proveSub:"<code>npm run prove:server</code> opens an account the way a phone does, takes everything the server was given, and tries to spend with it. It cannot.",cases:'A bot that can sign for you can be made to sign for someone else. Attackers drained 3 million dollars from 11 users of <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a> in September 2024, and 953,000 dollars from 48 wallets of <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> users in October 2026. Both promised to pay it back.'},first:{head:"It speaks first.<br>It never trades alone.",sub:"Prices move while you work and while you sleep. The bot watches, tells you, and waits for your answer.",note:"Three of its real messages, with example numbers.",shelf:e=>`${e} things to trade`,shelfSub:"All paid in USDT, all inside AnomaPay. Tap one to try it in the chat.",memes:"Memecoins",stocks:"Stocks",coins:"Coins and gold"},limits:{head:"What it cannot hide",sub:"Better to hear it here than to find out later.",list:[["The trade itself","What was swapped, how much and when stands in the public record. Only the name is missing."],["Money going in and out","Your deposit address and the address you send to are ordinary ones. Everyone can see them, and the amounts."],["A small crowd","AnomaPay on BNB Chain is young. When few people trade, a guess is easier. That is why the bot counts them for you."],["AnomaPay’s own servers","They make the proof that hides you, so they see the trade and can tell that two trades belong to one account. They get no name, and no key that signs."],["The bot’s server","It can read your balance, and the app inside Telegram comes from it. Someone who breaks in cannot pay with what is there, but could show you a changed app the next time you open it."],["Telegram","It keeps chats with bots on its servers, so it could read your orders and the bot’s answers. If you use the app without the bot, neither Telegram nor the bot’s server sees anything. Then nobody warns you either."]]},ask:{head:"Questions",list:[["Did Anoma or Binance make this?","No. AnomaEASY is an independent, open-source project. It uses AnomaPay’s public servers and Anoma’s open-source toolkit. The stock tokens are Binance’s."],["What does it cost?","The bot takes nothing. AnomaPay charges a fee for putting a trade on the chain. It was about 0.03 USDT when we traded for real. The app shows the fee before you approve."],["How long does a trade take?","About a minute. That is how long AnomaPay needs for the proof that hides you, so this is not a tool for being first. You can close the app, and the bot tells you when it is done."],["What if I lose my phone?","Your 24 words bring everything back on a new one. Without the words nobody can do that: not the bot, and not us."],["What if the bot disappears?","Your money is in AnomaPay, not with the bot. The app works without it in any browser, and all of the code is public."],["Where does it work?","Wherever AnomaPay serves. It does not serve the United States, for example. Practice works everywhere."],["Should I use a lot of money?","No. This is new and nobody has audited it. A real deposit and a real trade have gone through, with very little money. Start like that."]]},end:{head:"Let them look.",sub:"The trade is there for everyone. You are not.",unofficial:"Independent and open source, with no fee of its own. Not made by Anoma, AnomaPay, Binance or Telegram. For adults (18+) and personal use.",entry:"An entry to the BNB Chain Privacy Hackathon, AnomaPay track.",licence:"MIT licence"}},fs={title:"AnomaEASY: 거래는 보여도, 당신은 안 보입니다",about:"BNB Chain에서 신원을 남기지 않고 거래하는 텔레그램 봇입니다. 공개 기록에는 무엇을 거래했는지만 남습니다. 이 페이지에서 가짜 돈으로 진짜 봇을 써 보세요.",otherLang:"English",langLabel:"언어 바꾸기",nav:{seen:"남에게 보이는 것",how:"쓰는 순서",limits:"숨겨 주지 못하는 것"},source:"소스 코드",wallet:{have:"이 브라우저에 내 지갑이 있습니다.",open:"지갑 열기"},paper:{cap:"BNB Chain 공개 기록",anyone:"누구나 봄",time:"시각",paid:"낸 것",got:"받은 것",trader:"거래한 사람",hidden:"가려짐"},eyes:{mine:"내 눈",others:"남의 눈"},film:{name:"AnomaEASY 소개 영상",close:"닫기",subtitles:{en:"영어",ko:"한국어"}},hero:{one:"거래는 보여도,",two:["","당신","은 안 보입니다."],sub:"BNB Chain에서 밈코인, 주식, 코인을 사고파는 텔레그램 봇입니다. 다른 봇은 거래마다 내 지갑 주소를 남깁니다. 이 봇이 남기는 것은 검은 줄뿐입니다.",telegram:"텔레그램에서 열기",app:"앱 열기",film:"영상 보기",length:"2분 16초",soon:"봇 서버는 아직 켜지 않았습니다. 진짜 봇 코드는 이 페이지의 대화창에서 이미 돌고 있고, 앱은 혼자서도 됩니다.",out:"밖으로 나가는 것은 이게 전부입니다",outYours:"방금 거래하셨습니다. 진짜 돈이었다면 밖으로 나가는 것은 이게 전부입니다",outNote:"보통 봇은 검은 줄 자리에 내 지갑 주소를 적습니다.",example:"예시",now:"방금",own:"이쪽은 나만 봅니다",shut:"남들은 이쪽을 전혀 못 봅니다",real:"진짜 봇 코드가 이 페이지 안에서 돌고 있습니다."},chat:{label:"봇 써 보기",prices:{none:"가짜 돈",live:"진짜 가격, 가짜 돈",made:"예시 가격, 가짜 돈"},madeUp:"지금 가격을 받아 오지 못해서, 이 페이지는 예시 가격을 씁니다.",again:"처음부터",placeholder:"봇에게 보내기",send:"보내기",typing:"봇이 쓰는 중",failed:"여기서 문제가 생겼습니다. 다시 한 번 해 주세요.",first:["페페 10달러 사","테슬라 25달러 사","비앤비 5% 오르면 알려줘"],traded:["남의 눈","잔고"],fallen:["남의 눈","매일 9시 비앤비 5달러 사줘","한도"],fall:(e,t)=>`${e} ${t}% 떨어뜨려 보기`,fell:(e,t)=>`${e} 가격을 ${t}% 떨어뜨렸습니다. 이 페이지에서만 그렇습니다`},look:{head:"이제 나를 검색해 보세요",sub:"BNB Chain에서는 누구나 아무 주소나 검색할 수 있습니다. 로그인도 허락도 필요 없고, 누가 봤는지 나는 알 수 없습니다.",example:"이것은 예시입니다. 위 대화창에서 거래해 보면 그 거래가 여기에 나옵니다.",yours:"위에서 방금 하신 연습 거래입니다. 진짜 돈이었다면 이렇게 보입니다.",address:"예시 주소",ordinary:"보통 거래 봇을 썼다면",here:"AnomaEASY를 썼다면",in:"들어온 돈",bought:"거래",holds:"지금 가진 것",result:"손익",into:e=>`AnomaPay에 ${e} USDT 넣음`,came:e=>`${e} USDT`,ordinaryNote:"이 주소를 찾은 사람은 전부를 계속 볼 수 있고, 거래할 때마다 따라 할 수 있습니다.",hereNote:"AnomaPay에 돈이 들어간 것까지는 보입니다. 흔적은 거기서 끝납니다.",copy:'따라 사기는 이미 자동입니다. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode의 공개 안내서</a>대로 하면, 정해 둔 지갑이 사는 것을 그대로 따라 사는 BNB Chain 봇이 만들어집니다.'},hide:{head:"얼마나 잘 숨었는지도<br>봇이 말해 줍니다",sub:"숨는다는 것은 되고 안 되고의 문제가 아닙니다. 돈을 넣고 1분 뒤에 거래하면 남이 나라고 짐작할 수 있습니다. 기다리면 그사이 다른 사람들도 거래합니다.",put:"100 USDT를 넣고, 거래는",later:"뒤에",amounts:["10 USDT","100 USDT"],waits:["1분","10분","1시간","6시간","하루","3일","일주일"],wait:"기다리는 시간",amount:"거래하는 금액",ask:"남이 나라는 것을 알 수 있을까요?",dots:(e,t,n)=>e==="0"?"그사이 숨은 기록을 남기는 다른 사람이 없습니다.":t===0?"그사이 다른 사람들이 숨은 기록을 1개쯤 남깁니다. 거래는 한 건에 4개를 남깁니다.":`그사이 다른 사람들이 숨은 기록을 ${e}개쯤 남깁니다. 거래 ${t}건쯤입니다. 점 하나가 거래 ${n>1?`${n}건`:"한 건"}입니다.`,find:"어느 것이 나일까요?",counted:(e,t,n)=>`방금 BNB Chain에서 센 숫자입니다. 숨은 기록 ${e}개, 그중 최근 24시간 ${t}개, 최근 7일 ${n}개.`,older:(e,t,n)=>`2026년 12월 22일에 BNB Chain에서 센 숫자입니다. 숨은 기록 ${e}개, 그중 24시간 ${t}개, 7일 ${n}개.`,rule:"봇이 쓰는 것과 같은 규칙입니다. 어림셈이지 증명은 아닙니다."},steps:{head:"시작부터 첫 거래까지",sub:"첫 연습 거래까지 다섯 번 누릅니다. 진짜 돈이면 거래소에서 누르는 것을 빼고 열여섯 번이고, 그중 여섯 번은 24개 단어를 적고 확인하는 데 씁니다.",list:[["계좌를 엽니다","한 번 누르면 됩니다. 이름도 이메일도 기다림도 없습니다. 돈을 움직이는 열쇠는 내 폰에서 만들어지고 거기에만 있습니다."],["USDT를 조금 넣습니다","거래소나 지갑에서 내 입금 주소로 보냅니다. 도착하면 봇이 알려 주고, 한 번 누르면 숨은 계좌로 옮겨집니다. 처음 한 번은 네트워크 수수료로 BNB도 1센트어치쯤 필요합니다."],["대화창에서 주문하고 폰에서 승인합니다","“페페 10달러 사”라고 보내거나 버튼을 누릅니다. 받을 것, 드는 돈, 남에게 보일 것이 폰에 나옵니다. 돈을 움직이는 것은 노란 버튼뿐입니다."],["남의 눈으로 돌아봅니다","1분쯤 뒤 거래가 끝납니다. 스위치를 한 번 누르면 내 계좌가 남들에게 보이는 모습 그대로 나옵니다."]],alt:["계좌를 연 뒤의 화면","입금 화면","노란 버튼이 있는 승인 화면","검은 줄로 가려진, 남에게 보이는 내 계좌"]},who:{head:"봇은 볼 수만 있습니다.<br>돈은 내 폰만 움직입니다.",sub:"봇 서버에는 잔고를 열어 보는 열쇠가 있습니다. 그래서 제때 알려 줄 수 있습니다. 돈을 보내는 서명 열쇠는 내 폰에서 만들어지고 밖으로 나가지 않습니다.",cols:["가진 것","거래 내용","내가 누구인지","돈을 쓸 수 있나"],rows:[["나","전부","전부","나만 압니다","예, 노란 버튼으로"],["봇 서버","제때 알리려고 봅니다","봅니다","텔레그램 번호","아니요"],["텔레그램","대화에 나온 만큼만","대화에 나온 만큼만","내 텔레그램 계정","아니요"],["AnomaPay 서버","거래에 쓰는 만큼만","증명을 만드느라 봅니다","이름 없는 계좌 하나","아니요"],["그 밖의 모두","#","이름 없는 거래만","#","아니요"]],prove:"말로만 믿지 마세요",proveSub:"<code>npm run prove:server</code>는 폰이 하는 그대로 계좌를 열고, 서버가 받은 것을 전부 꺼내 그것으로 돈을 써 보려 합니다. 쓸 수 없습니다.",cases:'나 대신 서명할 수 있는 봇은 남을 위해 서명하게 될 수도 있습니다. 2024년 9월에는 <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a> 이용자 11명에게서 300만 달러가, 2026년 10월에는 <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> 이용자의 지갑 48개에서 95만 3천 달러가 빠져나갔습니다. 두 곳 모두 돌려주겠다고 했습니다.'},first:{head:"먼저 말을 걸지만,<br>혼자 거래하지는 않습니다",sub:"가격은 일할 때도 잘 때도 움직입니다. 봇은 지켜보다가 알려 주고, 대답을 기다립니다.",note:"봇이 실제로 보내는 메시지 세 개입니다. 숫자는 예시입니다.",shelf:e=>`거래할 수 있는 것 ${e}가지`,shelfSub:"모두 USDT로 값을 치르고, 모두 AnomaPay 안에서 거래합니다. 누르면 대화창에서 바로 해 볼 수 있습니다.",memes:"밈코인",stocks:"주식",coins:"코인과 금"},limits:{head:"숨겨 주지 못하는 것",sub:"나중에 알게 되는 것보다 여기서 듣는 편이 낫습니다.",list:[["거래 자체","무엇을 얼마나 언제 바꿨는지는 공개 기록에 남습니다. 빠지는 것은 이름뿐입니다."],["들어오고 나가는 돈","입금 주소와 돈을 보내는 주소는 보통 주소입니다. 주소도 금액도 누구나 볼 수 있습니다."],["아직 적은 사람 수","BNB Chain의 AnomaPay는 나온 지 얼마 안 됐습니다. 거래하는 사람이 적으면 짐작하기 쉽습니다. 그래서 봇이 대신 세어 줍니다."],["AnomaPay 서버","나를 가리는 증명을 여기서 만들기 때문에 거래 내용을 보고, 두 거래가 한 계좌의 것임을 알 수 있습니다. 이름과 서명 열쇠는 받지 않습니다."],["봇 서버","내 잔고를 읽을 수 있고, 텔레그램 안의 앱도 여기서 옵니다. 누가 침입해도 거기 있는 것으로 돈을 보낼 수는 없지만, 다음에 열 때 가짜 앱을 보여 줄 수는 있습니다."],["텔레그램","봇과의 대화는 텔레그램 서버에 남으므로, 텔레그램은 내 주문과 봇의 대답을 볼 수 있습니다. 봇 없이 앱만 쓰면 봇 서버도 텔레그램도 아무것도 못 봅니다. 대신 제때 알려 주는 사람도 없습니다."]]},ask:{head:"자주 묻는 것",list:[["Anoma나 Binance가 만든 것인가요?","아닙니다. AnomaEASY는 독립적으로 만든 공개 소스 프로젝트입니다. AnomaPay의 공개 서버와 Anoma의 공개 도구를 씁니다. 주식 토큰은 Binance의 것입니다."],["비용은 얼마인가요?","봇은 아무것도 받지 않습니다. 거래를 체인에 올리는 수수료를 AnomaPay가 받습니다. 진짜 돈으로 거래해 봤을 때 0.03 USDT쯤이었습니다. 승인하기 전에 앱이 수수료를 보여 줍니다."],["거래는 얼마나 걸리나요?","1분쯤 걸립니다. 나를 가리는 증명을 AnomaPay가 만드는 시간입니다. 그래서 남보다 먼저 사는 용도로는 맞지 않습니다. 앱을 닫아도 되고, 끝나면 봇이 알려 줍니다."],["폰을 잃어버리면요?","24개 단어가 있으면 새 폰에서 전부 되찾습니다. 단어가 없으면 봇도, 만든 사람도 되찾아 줄 수 없습니다."],["봇이 사라지면요?","돈은 봇이 아니라 AnomaPay 안에 있습니다. 앱은 봇 없이도 아무 브라우저에서나 되고, 코드는 전부 공개되어 있습니다."],["어디서 쓸 수 있나요?","AnomaPay가 서비스하는 곳에서 됩니다. 예를 들어 미국에서는 안 됩니다. 연습은 어디서나 됩니다."],["큰돈을 넣어도 되나요?","아니요. 새로 만든 것이고 보안 감사를 받지 않았습니다. 아주 적은 돈으로 진짜 입금과 진짜 거래까지는 해 봤습니다. 그 정도로 시작하세요."]]},end:{head:"볼 테면 보라고 하세요.",sub:"거래는 누구에게나 보입니다. 당신은 안 보입니다.",unofficial:"독립적으로 만든 공개 소스이며, 따로 받는 수수료가 없습니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 성인(18세 이상)의 개인 용도로만 쓸 수 있습니다.",entry:"BNB Chain Privacy Hackathon, AnomaPay 트랙 출품작입니다.",licence:"MIT 라이선스"}},Z={en:bs,ko:fs},Ee=Dn(Cn),mt="https://github.com/mycyi1994-hash/BinanceHACK",ys="0x1234567890abcdef1234567890abcdef12345678",bt=e=>`<svg viewBox="0 0 64 64" width="${e}" height="${e}" aria-hidden="true"><path d="M12 6h40a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H30L16 60V50h-4a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z" fill="#ffe11c"/><path d="M15 22l34-1 .4 13.4L15.4 35.4z" fill="#131417"/></svg>`,fn=(e,t)=>`<div class="seg eyes" id="${t}" data-at="0">${[Z[e].eyes.mine,Z[e].eyes.others].map((n,o)=>`<button type="button" data-at="${o}" aria-pressed="${o===0}">${n}</button>`).join("")}</div>`,yn=(e,t)=>{const n=Z[e].hero,o=`<a class="pill${t.on?" soft":""}" href="./app/">${n.app}</a>`;return`${t.on?`<a class="pill" href="${I(t.link)}">${n.telegram}</a>`:""}${o}<a class="pill soft film" href="${Re}AnomaEASY.mp4">${Se("play",18)}${n.film}<small>${n.length}</small></a>`},Re="./film/",gs=e=>{const t=Z[e].film,n=o=>`<track kind="captions" srclang="${o}" label="${t.subtitles[o]}" src="${Re}${o}.vtt"${o===e?" default":""}>`;return`<button type="button" class="round" aria-label="${t.close}">${Se("x",22)}</button><video controls playsinline poster="${Re}poster.webp" src="${Re}AnomaEASY.mp4">${n("en")}${n("ko")}</video>`},gn={time:"18:42:07",paid:"3 USDT",got:"742,500 PEPE"},At=(e,t)=>{const n=Z[e].paper;return`<div class="paper draw"><div class="cap"><span>${n.cap}</span><span>${n.anyone}</span></div>${pe(n.time,`${I(t.time)}<small>${I(t.note)}</small>`)}${pe(n.paid,I(t.paid))}${pe(n.got,I(t.got))}${pe(n.trader,Ke(n.hidden))}</div>`},ws=(e,t)=>{const n=Z[e],[o,s,a]=n.hero.two;return`
<header class="hero">
  <div class="out">
    <div class="bar-top">
      <a class="name" href="./">${bt(34)}<b>AnomaEASY</b></a>
      <nav>${["seen","how","limits"].map(r=>`<a href="#${r}">${n.nav[r]}</a>`).join("")}</nav>
    </div>
    <div class="say-it">
      <h1>${n.hero.one}<br>${o}<span class="mine secret">${s}</span>${a}</h1>
      <p class="lead">${n.hero.sub}</p>
      <div class="ways">${yn(e,t)}</div>
      ${t.on?"":`<p class="small sub note">${n.hero.soon}</p>`}
    </div>
    <div class="slot">
      <p class="told"><b id="outcap">${n.hero.out}</b><small class="small sub">${n.hero.outNote}</small></p>
      <div class="slips" id="slips">${At(e,{...gn,note:n.hero.example})}</div>
    </div>
  </div>
  <div class="in" id="in">
    <div class="bar-top">
      <span class="own" id="own">${n.hero.own}</span>
      <span class="tools"><button type="button" id="lang" lang="${e==="ko"?"en":"ko"}" aria-label="${n.langLabel}">${n.otherLang}</button><a href="${mt}">${n.source}</a></span>
    </div>
    ${fn(e,"eyes")}
    <section class="chat" id="try" aria-label="${n.chat.label}">
      <div class="chat-top">${bt(38)}<span><b>AnomaEASY</b><small id="prices">${n.chat.prices.none}</small></span><button type="button" class="round" id="again" aria-label="${n.chat.again}" title="${n.chat.again}">${Se("again",20)}</button></div>
      <div class="log" id="log" role="log" aria-live="polite"><noscript><p class="m bot">The bot in this window needs JavaScript. Everything else on this page can be read without it.</p><p class="m bot" lang="ko">이 대화창은 자바스크립트를 켜야 움직입니다.</p></noscript></div>
      <div class="chips" id="chips"></div>
      <form id="ask" autocomplete="off"><input id="line" type="text" maxlength="200" enterkeyhint="send" autocapitalize="off" spellcheck="false" placeholder="${n.chat.placeholder}" aria-label="${n.chat.placeholder}"><button aria-label="${n.chat.send}">${Se("up",20,2.4)}</button></form>
    </section>
    <p class="small real">${n.hero.real}</p>
  </div>
</header>`},ks=e=>({own:!1,came:100,trades:[{at:"18:42",paid:"3 USDT",got:"742,500 PEPE"},{at:"09:15",paid:"25 USDT",got:`0.0621 ${le(xe("TSLAB",e))}`}],holds:["742,500 PEPE",`0.0621 ${le(xe("TSLAB",e))}`,"72 USDT"],change:"+4.2%"}),Tt=(e,t=ks(e))=>{const n=Z[e].look,o=l=>Ke(Z[e].paper.hidden,l),s=l=>l.map(g=>`<span class="open">${g}</span>`).join(""),a=t.trades.length>4?[`+${t.trades.length-4}`]:[],r=[...t.trades.slice(0,4).map(l=>`<small>${I(l.at)}</small>${I(l.paid)} → ${I(l.got)}`),...a],i=(l,g,d,k)=>`<div class="answer ${k}"><h3>${l}</h3><div class="paper">${g.join("")}</div><p>${d}</p></div>`;return i(n.ordinary,[pe(n.in,s([n.came(String(t.came))])),pe(n.bought,s(r)),pe(n.holds,s(t.holds.map(I))),pe(n.result,s([I(t.change)]))],n.ordinaryNote,"naked")+i(n.here,[pe(n.in,`<span>${n.into(String(t.came))}</span>`),pe(n.bought,o(12)),pe(n.holds,o(8)),pe(n.result,o(4))],n.hereNote,"hidden")},$s=e=>{const t=Z[e].look;return`
<section class="look night" id="seen">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <div class="find">${Se("search",26)}<span class="num">${ys}</span><small>${t.address}</small></div>
    <p class="whose" id="whose">${t.example}</p>
    <div class="answers" id="answers">${Tt(e)}</div>
    <p class="copy small">${t.copy}</p>
  </div>
</section>`},ft=[1,10,60,360,1440,4320,10080],vs=[10,100],xs=100,As={total:11659,day:18,week:280},Ts=(e,t)=>Math.round(e<=1440?t.day*e/1440:t.day+(t.week-t.day)*(e-1440)/8640);function Ss(e,t,n){const o=Math.ceil(e/t)+1,s=Math.min(12,94/Math.sqrt(o)),a=Math.floor(o*.42),r=Array.from({length:o},(i,l)=>{const g=s*Math.sqrt(l+.5)-(o===1?s*.7:0),d=l*2.399963;return`<circle cx="${(g*Math.cos(d)).toFixed(1)}" cy="${(g*Math.sin(d)).toFixed(1)}" r="${(s*.62).toFixed(2)}"${l===a?' class="you"':""}/>`});return`<svg viewBox="-100 -100 200 200" role="img" aria-label="${I(n)}">${r.join("")}</svg>`}function wn(e,t,n,o){const s=Z[e].hide,a=o??As,r=Ts(ft[t],a),i=ft[t]*6e4,l=sn({at:i,cash:vs[n]},[{at:0,amount:xs}],r),g=xt[e].eye,d=C=>C.toLocaleString("en-US"),k=He(r),B=Math.max(1,Math.ceil(k/900)),b=s.dots(d(r),k,B);return{say:`<p class="level" data-level="${l.level}">${g.level[l.level].trim()}</p><div class="meter" data-level="${l.level}"><i></i><i></i><i></i></div><p>${g.why(l,"trade")}</p>`,dots:b,crowd:Ss(k,B,b),counted:(o?s.counted:s.older)(d(a.total),d(a.day),d(a.week)),waited:s.waits[t]}}const qe=4,Ps=e=>{const t=Z[e].hide,n=wn(e,qe,0);return`
<section class="hide" id="hidden">
  <div class="wrap split">
    <div class="ask-it">
      <h2>${t.head}</h2>
      <p class="lead">${t.sub}</p>
      <div class="panel">
        <label for="wait">${t.put} <b id="waited">${n.waited}</b> ${t.later}</label>
        <input type="range" id="wait" min="0" max="${ft.length-1}" step="1" value="${qe}" aria-label="${t.wait}" aria-valuetext="${n.waited}">
        <div class="ends small sub"><span>${t.waits[0]}</span><span>${t.waits.at(-1)}</span></div>
        <div class="line-of"><span class="sub">${t.amount}</span><div class="seg" id="size" data-at="0">${t.amounts.map((o,s)=>`<button type="button" data-at="${s}" aria-pressed="${s===0}">${o}</button>`).join("")}</div></div>
        <div class="verdict"><p class="sub">${t.ask}</p><div id="verdict">${n.say}</div></div>
      </div>
      <p class="small sub">${t.rule}</p>
    </div>
    <div class="crowd-side">
      ${fn(e,"crowdeyes")}
      <div class="crowd-dots" id="crowd">${n.crowd}</div>
      <p class="which" id="which" aria-hidden="true">${t.find}</p>
      <p class="sub" id="dots">${n.dots}</p>
      <p class="small sub num" id="counted">${n.counted}</p>
    </div>
  </div>
</section>`},Bs=["open","deposit","approve","others"],Es=e=>{const t=Z[e].steps;return`
<section class="steps" id="how">
  <div class="wrap"><div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div></div>
  <ol class="phones">${t.list.map(([n,o],s)=>`<li><img src="./shots/${e}-${Bs[s]}.webp" width="390" height="844" loading="lazy" decoding="async" alt="${I(t.alt[s])}"><h3><i>${s+1}</i>${n}</h3><p>${o}</p></li>`).join("")}</ol>
</section>`},Ms=e=>{const t=Z[e].who,n=Ke(Z[e].paper.hidden,7),o=s=>s==="#"?n:s;return`
<section class="who">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <table><thead><tr><td></td>${t.cols.map(s=>`<th scope="col">${s}</th>`).join("")}</tr></thead>
    <tbody>${t.rows.map(([s,...a],r)=>`<tr><th scope="row">${s}</th>${a.map((i,l)=>`<td data-col="${I(t.cols[l])}">${r===0&&l===3?`<b class="mine">${i}</b>`:o(i)}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <div class="cards"><div><h3>${t.prove}</h3><p>${t.proveSub}</p></div><p>${t.cases}</p></div>
  </div>
</section>`},Ns=e=>{const t=Z[e].first,n=xt[e],o=i=>xe(i,e,Ee.tokens.find(l=>l.symbol===i)),s=[["03:12",n.stop(o("PEPE"),-11.4,10,8.86,10)],["09:00",n.planDue(o("WBNB"),5,n.when({every:"day",hour:9,minute:0}),871.2)],["14:26",n.alertHit(o("TSLAB"),440,440.6,4.6)]],r=[["meme",t.memes],["stock",t.stocks],["coin",t.coins]].map(([i,l])=>({title:l,coins:it(Ee,i,e)}));return`
<section class="first">
  <div class="wrap split">
    <div><h2>${t.head}</h2><p class="lead">${t.sub}</p><p class="small">${t.note}</p></div>
    <ul class="notes">${s.map(([i,l])=>`<li><span class="who-says">${bt(20)}AnomaEASY<time>${i}</time></span><p>${bn(l.replace(/\n+/g,`
`),Z[e].paper.hidden)}</p></li>`).join("")}</ul>
  </div>
  <div class="wrap shelf">
    <div class="two"><h3>${t.shelf(r.reduce((i,l)=>i+l.coins.length,0))}</h3><p>${t.shelfSub}</p></div>
    ${r.map(i=>`<div class="row"><b>${i.title}</b><span>${i.coins.map(l=>`<button type="button" data-coin="${I(l.symbol)}"><i aria-hidden="true">${l.emoji}</i>${I(le(l))}</button>`).join("")}</span></div>`).join("")}
  </div>
</section>`},Os=e=>{const t=Z[e].limits;return`
<section class="limits" id="limits">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <dl>${t.list.map(([n,o])=>`<div><dt>${n}</dt><dd>${o}</dd></div>`).join("")}</dl>
  </div>
</section>`},Cs=e=>{const t=Z[e].ask;return`
<section class="questions">
  <div class="wrap split">
    <h2>${t.head}</h2>
    <div>${t.list.map(([n,o])=>`<details><summary>${n}${Se("plus",22)}</summary><p>${o}</p></details>`).join("")}</div>
  </div>
</section>`},Ds=(e,t)=>{const n=Z[e];return`
<footer class="end night">
  <div class="wrap">
    <div class="last"><div><h2>${n.end.head}</h2><p class="lead">${n.end.sub}</p><div class="ways">${yn(e,t)}</div></div>${At(e,{...gn,note:""})}</div>
    <div class="fine small"><p>${n.end.unofficial}</p><p>${n.end.entry}</p><p><a href="${mt}">${n.source}</a> · <a href="${mt}/blob/HEAD/LICENSE">${n.end.licence}</a></p></div>
  </div>
</footer>`},Ls=(e,t)=>`<a class="strip gone" id="have" href="./app/"><span>${Z[e].wallet.have}</span><b>${Z[e].wallet.open}${Se("chev",16,2.4)}</b></a>`+ws(e,t)+`<main>${$s(e)}${Ps(e)}${Es(e)}${Ms(e)}${Ns(e)}${Os(e)}${Cs(e)}</main>`+Ds(e,t),$e=1,yt=e=>new Promise(t=>void setTimeout(t,e)),kn=matchMedia("(prefers-reduced-motion: reduce)");class Is{live=new ds(Ee);made=new us;last=new Map;example=new Set;pushed=new Map;reached=!1;get kind(){return this.example.size?"made":this.reached||this.last.size?"live":"none"}async warm(){const t=await this.live.prices(Ee.tokens.map(n=>n.symbol)).catch(()=>({}));this.reached=Object.keys(t).length>0}push(t,n){this.pushed.set(t,(this.pushed.get(t)??1)*n)}async prices(t){const n={},o=await Promise.race([this.live.prices(t).catch(()=>n),yt(4e3).then(()=>n)]),s=await this.made.prices(t),a={};for(const r of t){o[r]!==void 0&&!this.example.has(r)?this.last.set(r,o[r]):!this.last.has(r)&&s[r]!==void 0&&(this.example.add(r),this.last.set(r,s[r]));const i=this.last.get(r);i!==void 0&&(a[r]=i*(this.pushed.get(r)??1))}return a}}class Us{constructor(t,n,o,s,a){this.at=t,this.changed=s;const r=a?.used?a:void 0;a&&(a.over=r?"handed":"gone"),this.store=r?.store??new Zo,this.prices=r?.prices??new Is,this.pushed=r?.pushed??!1,this.used=r!==void 0,r&&(this.line=r.line),this.engine=new cs({store:this.store,sealer:{seal:i=>i,fits:()=>!0},chain:Ee,prices:this.prices,mode:"practice",crowd:o}),this.engine.setLang($e,n),this.engine.setZone($e,Intl.DateTimeFormat().resolvedOptions().timeZone),t.log.replaceChildren(),t.chips.replaceChildren()}store;prices;engine;line=Promise.resolve();waiting=0;pushed;over;last=0;used;warned=!1;get lang(){return this.store.user($e).lang??"en"}get book(){return this.store.user($e).practice}worth=t=>this.prices.prices(t);async start(){this.prices.warm().then(()=>this.tell()),this.own("/start"),await this.inTurn(()=>this.answer(()=>this.engine.onStart($e,"practice"),!1))}stop(){this.over="gone"}async say(t){const n=t.trim();if(!n)return;const o=this.own(n);await this.inTurn(()=>this.answer(async()=>{const s=await this.engine.onText($e,n);return s.some(a=>a.wipe)&&o.remove(),s}))}async pick(t){this.own(le(xe(t,this.lang))),await this.inTurn(()=>this.answer(async()=>(await this.engine.onButton($e,`buy:c:${t}`)).map(n=>({...n,edit:!1}))))}async tick(){this.waiting||await this.inTurn(()=>this.look())}inTurn(t){return this.waiting++,this.line=this.line.then(()=>this.over==="gone"?void 0:t()).catch(n=>console.error(n)).finally(()=>this.waiting--)}async look(){const t=await this.engine.tick().catch(()=>[]);if(!this.over){for(const{reply:n,told:o}of t)this.put(n),o();t.length&&this.after()}}own(t){t!=="/start"&&(this.used=!0);const n=document.createElement("div");return n.className="m me come",n.innerHTML=`<span class="t">${I(t)}</span>`,this.add(n),n}aside(t){const n=document.createElement("p");n.className="aside come",n.innerHTML=`<span class="t">${I(t)}</span>`,this.add(n)}add(t){const{log:n}=this.at;for(n.append(t);n.children.length>60;)n.firstElementChild.remove();this.show(t)}show(t){const{log:n}=this.at,o=t.offsetHeight>n.clientHeight-80;n.scrollTo({top:o?t.offsetTop-n.offsetTop-12:n.scrollHeight,behavior:n.children.length>2&&!kn.matches?"smooth":"instant"})}swap(t,n){const o=t.contains(document.activeElement),s=n();o&&s.querySelector("button")?.focus({preventScroll:!0})}async answer(t,n=!0,o){const s=document.createElement("div");!o&&n&&(s.className="m bot typing",s.setAttribute("aria-label",Z[this.lang].chat.typing),s.innerHTML="<i></i><i></i><i></i>",this.add(s));let a=[];try{[a]=await Promise.all([t(),n?yt(o?160:420):void 0])}catch(r){console.error(r),a=[{text:Z[this.lang].chat.failed}]}if(s.remove(),!this.over){for(const r of a)this.put(r,r.replaces?this.message(this.store.order(r.replaces)?.messageId):r.edit?o:void 0);this.after()}}message(t){return this.at.log.querySelector(`[data-id="${t}"]`)??void 0}put(t,n){const o=document.createElement("div");o.className="msg come",o.dataset.id=n?.dataset.id??String(++this.last),t.card&&this.store.updateOrder(t.card,a=>a.messageId=Number(o.dataset.id));const s=document.createElement("div");s.className="m bot",s.innerHTML=bn(t.text,Z[this.lang].paper.hidden,!0);for(const a of s.querySelectorAll(".say"))a.onclick=()=>void this.say(a.dataset.say);o.append(s),t.buttons?.length&&o.append(this.keys(t.buttons,o)),n?.isConnected?(this.swap(n,()=>(n.replaceWith(o),o)),o.nextElementSibling||this.show(o)):this.add(o)}keys(t,n){const o=document.createElement("div");o.className="keys";for(const s of t){const a=document.createElement("div");for(const r of s){const i=document.createElement("button");i.type="button",r.data?.startsWith("ok:")&&(i.className="go"),i.innerHTML=`<span class="t">${I(r.text)}</span>`,i.onclick=()=>{o.dataset.pressed||(o.dataset.pressed="1",this.used=!0,i.classList.add("pressed"),this.inTurn(()=>this.answer(()=>this.engine.onButton($e,r.data??"menu"),!0,n)).then(()=>{delete o.dataset.pressed,i.classList.remove("pressed")}))},a.append(i)}o.append(a)}return o}after(){this.suggest(),this.tell(),this.changed()}tell(){if(this.over)return;const t=Z[this.lang].chat,{kind:n}=this.prices;this.at.prices.textContent=t.prices[n],!(n!=="made"||this.warned)&&(this.warned=!0,this.aside(t.madeUp))}suggest(){const t=Z[this.lang].chat,n=Me(this.book?.trail??[]),o=(i,l,g=!1)=>{const d=document.createElement("button");return d.type="button",d.textContent=i,g&&(d.className="special"),d.onclick=l,d},s=i=>o(i,()=>void this.say(i)),a=this.canFall(),{chips:r}=this.at;this.swap(r,()=>(r.replaceChildren(...n?this.pushed?t.fallen.map(s):[...a?[o(t.fall(a.name,a.pct),()=>void this.push(a),!0)]:[],...t.traded.map(s)]:t.first.map(s)),r)),r.scrollLeft=0}canFall(){const t=this.store.user($e),n=[...t.practice?.positions??[]].reverse().find(o=>!o.alerted&&o.cost>0);if(!(!n||t.rules.stopLossPct===null))return{symbol:n.symbol,name:le(xe(n.symbol,this.lang)),pct:Math.round(t.rules.stopLossPct+2)}}push(t){return this.inTurn(async()=>{const n=this.book?.positions.find(s=>s.symbol===t.symbol),o=(await this.prices.prices([t.symbol]))[t.symbol];this.over||this.pushed||!n||o===void 0||(this.pushed=!0,this.prices.push(t.symbol,(1-t.pct/100)*n.cost/(n.amount*o)),this.aside(Z[this.lang].chat.fell(t.name,t.pct)),this.suggest(),await yt(700),this.over||await this.look())})}}const ze=document.documentElement,Q=e=>document.getElementById(e),Kt=document.querySelector("meta[name=bot]"),js={on:Kt.content==="yes",link:Kt.dataset.link},$n=new Rn(Ee.protocolAdapterAddress);let re=ze.lang==="ko"?"ko":"en",fe,vn,Le=qe,gt=0,St=!1;const nt=e=>String(e).padStart(2,"0"),xn=(e,t=!1)=>{const n=new Date(e);return`${nt(n.getHours())}:${nt(n.getMinutes())}${t?`:${nt(n.getSeconds())}`:""}`},_e=e=>e?`${e.symbol===te?ke(e.amount):Te(e.amount)} ${xe(e.symbol,re).short}`:"";function Pt(e,t){e.dataset.at=t;for(const n of e.querySelectorAll("button"))n.setAttribute("aria-pressed",String(n.dataset.at===t))}function ot(e,t){const n=Q(e);n.onclick=o=>{const s=o.target.closest("button");s&&(Pt(n,s.dataset.at),t(s.dataset.at))}}function st(e){Pt(Q("eyes"),e?"1":"0"),Q("in").classList.toggle("shut",e),Q("own").textContent=Z[re].hero[e?"shut":"own"];for(const t of["log","chips","ask"])Q(t).inert=e}function Rs(e,t=!0){const n=Z[re].hero,o=Q("slips");for(o.insertAdjacentHTML("beforeend",At(re,{time:xn(e.at,!0),note:t?n.now:"",paid:_e(e.paid),got:_e(e.got)}));o.children.length>3;)o.firstElementChild.remove();Q("outcap").textContent=n.outYours;const s=o.lastElementChild.querySelector("small");setTimeout(()=>s?.remove(),6e4)}const An=e=>(e.book?.trail??[]).filter(t=>t.kind==="trade");function Vt(e){let t;const n=o=>{const s=An(fe);for(const a of s.slice(s.indexOf(t)+1).slice(-3))Rs(a,o);t=s.at(-1)};fe=new Us({log:Q("log"),chips:Q("chips"),prices:Q("prices")},re,$n,()=>{n(!0),Ws()},e),n(!1),fe.start()}let wt=0;async function Ws(){const e=++wt,{book:t}=fe,n=An(fe).reverse();if(!t||!n.length)return;const o=await fe.worth(t.positions.map(i=>i.symbol));if(e!==wt)return;const s=t.given,a=t.cash+t.positions.reduce((i,l)=>i+l.amount*(o[l.symbol]??0),0),r={came:s,trades:n.map(i=>({at:xn(i.at),paid:_e(i.paid),got:_e(i.got)})),holds:[...t.positions.map(i=>`${Te(i.amount)} ${le(xe(i.symbol,re))}`),`${ke(t.cash)} USDT`],change:me((a/s-1)*100)};Q("answers").innerHTML=Tt(re,r),Q("whose").textContent=Z[re].look.yours}function Tn(e){const t=document.createElement("dialog");t.className="cinema",t.setAttribute("aria-label",Z[re].film.name),t.innerHTML=gs(re),t.onclick=n=>{(n.target===t||n.target.closest("button"))&&t.close()},t.onclose=()=>t.remove(),document.body.append(t),t.showModal(),e&&t.querySelector("video").play().catch(()=>{})}function Hs(){const e=Q("wait"),t=qe,n=o=>{!e.isConnected||St||kn.matches||(Le=o,e.value=String(o),Ce(),o<t&&setTimeout(n,620,o+1))};new IntersectionObserver((o,s)=>{o[0].isIntersecting&&(s.disconnect(),n(0))},{threshold:1}).observe(e)}function at(){St=!0,Q("verdict").setAttribute("aria-live","polite")}function Ce(){const e=wn(re,Le,gt,vn);Q("waited").textContent=e.waited,Q("wait").setAttribute("aria-valuetext",e.waited),Q("wait").style.setProperty("--at",String(Le/6)),Q("verdict").innerHTML=e.say,Q("crowd").innerHTML=e.crowd,Q("dots").textContent=e.dots,Q("counted").textContent=e.counted}const Sn=new IntersectionObserver(e=>{for(const t of e)t.isIntersecting&&(t.target.classList.replace("later","draw"),Sn.unobserve(t.target))},{rootMargin:"0px 0px -18% 0px"});function Fs(){try{return localStorage.getItem("seed-v1")!==null}catch{return!1}}function Pn(){Q("have").classList.toggle("gone",!Fs()),setTimeout(()=>document.querySelector("h1")?.classList.add("struck"),1100),ot("eyes",t=>st(t==="1"));for(const t of document.querySelectorAll("a.film"))t.onclick=n=>{n.preventDefault(),Tn(!0)};Q("try").onclick=()=>{Q("in").classList.contains("shut")&&st(!1)},Q("again").onclick=()=>{Q("slips").innerHTML="",Q("outcap").textContent=Z[re].hero.out,Q("answers").innerHTML=Tt(re),Q("whose").textContent=Z[re].look.example,wt++,fe.stop(),Vt()},Q("ask").onsubmit=t=>{t.preventDefault();const n=Q("line");fe.say(n.value),n.value=""},Q("lang").onclick=()=>{re=re==="ko"?"en":"ko";try{localStorage.setItem("lang-v1",re)}catch{}Bn(),Q("lang").focus({preventScroll:!0})};const e=Q("wait");e.value=String(Le),Pt(Q("size"),String(gt)),St&&at(),e.oninput=()=>{at(),Le=Number(e.value),Ce()},ot("size",t=>{at(),gt=Number(t),Ce()}),ot("crowdeyes",t=>{Q("hidden").classList.toggle("others",t==="1"),Q("which").setAttribute("aria-hidden",String(t!=="1"))}),Ce(),Hs();for(const t of document.querySelectorAll("[data-coin]"))t.onclick=()=>{st(!1),Q("try").scrollIntoView({block:"center"}),fe.pick(t.dataset.coin)};for(const t of document.querySelectorAll(".answers, .who table"))t.classList.add("later"),Sn.observe(t);Vt(fe)}function Bn(){ze.lang=re,document.title=Z[re].title,Q("page").innerHTML=Ls(re,js),ze.classList.remove("hold"),Pn()}const Gt=matchMedia("(prefers-color-scheme: dark)");Gt.addEventListener("change",()=>ze.dataset.theme=Gt.matches?"dark":"light");re==="en"&&Q("page").childElementCount?Pn():Bn();location.hash==="#film"&&Tn(!1);$n.read().then(e=>{vn=e,Ce()},()=>{});setInterval(()=>{document.hidden||fe.tick().catch(()=>{})},2e4);
