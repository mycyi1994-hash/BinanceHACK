(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))o(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function n(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(a){if(a.ep)return;a.ep=!0;const s=n(a);fetch(a.href,s)}})();const fn=[{chain:"bsc",chainId:56,caip2ChainId:"eip155:56",enabled:!0,testnet:!1,protocolAdapterAddress:"0x96F77C57a9fD3C3bD9fa249dEd3D81335BFD053b",trivialLogicVerifyingKey:"f89e46714963f36128f3954890e30e6c85212c3a33c57714664d85741e7cc78e",transferLogicVerifyingKey:"bcab4a348e091a47923a602d09d79077ff8a31f227355c9acdf628b6900db9f3",forwarderAddress:"0x4902fdf89caa9f5957892367fe6ef2fa65daa607",percentageFee:0,feeDiscoveryPk:"02fd2a878febe36d6f57169e690bcaf8a928c677e41c6e6217a605d6a4b89a960d",feeEncryptionPk:"023b99eaf171f57ff084294bdaf344b38b432a33b3e1398d750b3ce37ff3f269dd",feeAuthorityPk:"03686d8de6a67b1a968341f0905262a14390ed15fe3cd162ceb81b3d4fdf47fd5c",feeNullifierKeyCommitment:"74df491f5ab2a755887cb75e4c6d6562d237bd13a9ae72f9539e6cd290de994b",genericCallForwarderAddress:"0xd6809e7fee86a353986ddda268d081559b722bcc",genericCallLogicVerifyingKey:"3f3c5332e8a24ab34a30884f6761e1cb4eca8293f991e5a3a141b8e5a3ccf09f",tokens:[{symbol:"USDC",name:"USD Coin",decimals:18,address:"0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"ETH",name:"Ethereum Token",decimals:18,address:"0x2170ed0880ac9a755fd29b2688956bd959f933f8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USDT",name:"Tether USD",decimals:18,address:"0x55d398326f99059ff775485246999027b3197955",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"XAN",name:"Anoma",decimals:18,address:"0x7427bd9542e64d1ac207a540cfce194b7390a07f",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"XAUM",name:"Matrixdock Gold",decimals:18,address:"0x23ae4fd8e7844cdbc97775496ebd0e8248656028",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WBNB",name:"Wrapped BNB",decimals:18,address:"0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"LINK",name:"Chainlink",decimals:18,address:"0xf8a0bf9cf54bb92f17374d9e9a321e6a111a51bd",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"UNI",name:"Uniswap",decimals:18,address:"0xbf5140a22578168fd562dccf235e5d43a02ce9b1",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"AAVE",name:"Aave",decimals:18,address:"0xfb6115445bff7b52feb98650c87f44907e58f802",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"USDe",name:"Ethena USDe",decimals:18,address:"0x5d3a1ff2b6bab83b63cd9ad0787074081a52ef34",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WLFI",name:"World Liberty Financial",decimals:18,address:"0x47474747477b199288bf72a1d702f7fe0fb1deea",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USD1",name:"World Liberty Financial USD",decimals:18,address:"0x8d0d000ee44948fc98c9b98a4fa4921476f08b0d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"PEPE",name:"Pepe",decimals:18,address:"0x25d887ce7a35172c62febfd67a1856f20faebb00",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"币安人生",name:"BinanceLife",decimals:18,address:"0x924fa68a0fc644485b8df8abfa0a41c2e7744444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"FLOKI",name:"Floki",decimals:9,address:"0xfb5b838b6cfeedc2873ab27866079ac55363d37e",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"CHEEMS",name:"Cheems",decimals:18,address:"0x0df0587216a4a1bb7d5082fdc491d93d2dd4b413",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"$BANANA",name:"Banana For Scale",decimals:18,address:"0x3d4f0513e8a29669b960f9dbca61861548a9a760",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"BABYDOGE",name:"Baby Doge Coin",decimals:9,address:"0xc748673057861a797275cd8a068abb95a902e8de",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"MUBARAK",name:"Mubarak",decimals:18,address:"0x5c85d6c6825ab4032337f11ee92a72df936b46f6",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"TUT",name:"Tutorial",decimals:18,address:"0xcaae2a2f939f51d97cdfa9a86e79e3f085b799f3",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"BROCCOLI",name:"Broccoli",decimals:18,address:"0x6d5ad1592ed9d6d1df9b93c793ab759573ed6714",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"哈基米",name:"Hajimi",decimals:18,address:"0x82ec31d69b3c289e541b50e30681fd1acad24444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"龙虾",name:"Lobster",decimals:18,address:"0xeccbb861c0dda7efd964010085488b69317e4444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"QQQB",name:"Invesqo QQQ",decimals:18,address:"0x205812cdbed920aff76c6580abd681a46d11efc7",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPCXB",name:"SpaceX",decimals:18,address:"0xbe9d156892e55e7154bcd3cb0fea677f9d3103e1",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPYB",name:"S&P 500 ETF",decimals:18,address:"0x7138b48df7d98d7e3cc221bfe7192d0a178182d8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"CRCLB",name:"Circle",decimals:18,address:"0x80f3d493ebce97e343c53d29a137942416b4ffc0",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"MUB",name:"Micron",decimals:18,address:"0xcdf2f3e0fa43c47a6662a91c9e4a7c5f69762699",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"TSLAB",name:"Tesla",decimals:18,address:"0x5b1910eaad6450e50f816082aa078c41f10c292f",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"NVDAB",name:"NVIDIA",decimals:18,address:"0x02fca66c1d1afb4e2a7884261eb00f63598a7436",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SNDKB",name:"Sandisk",decimals:18,address:"0x3ee4df61bd4f867e349beae8bfe07bc31b4850fb",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"MSTRB",name:"Strategy",decimals:18,address:"0xe87afb3076aeb0f9b14e368de8145ae6a2826a14",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"GMEB",name:"GameStop",decimals:18,address:"0x46ceefda28dd7207059ed19b0acdc026955bb15c",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"AAPLB",name:"Apple",decimals:18,address:"0x431a3bee82e2ca41e49895cbece5bb0f76a89b7a",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"BNCB",name:"CEA Industries",decimals:18,address:"0x4902c5ebc598265ed2212b559b042de8a5eeec3f",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"}],settings:{maxResources:50}}],yn={configurations:fn},gn="bsc",te="USDT",wn=yn;function kn(e,t=gn){const n=e.configurations.find(o=>o.chain===t&&o.enabled);if(!n)throw new Error(`AnomaPay does not list network "${t}" as enabled`);return n}function Ut(e){return e.tokens.filter(t=>t.swapProviders.length>0)}const gt={bnb:"WBNB",비앤비:"WBNB",비엔비:"WBNB",바이낸스코인:"WBNB",binancecoin:"WBNB",이더:"ETH",이더리움:"ETH",ether:"ETH",ethereum:"ETH",테더:"USDT",달러:"USDT",페페:"PEPE",플로키:"FLOKI",베이비도지:"BABYDOGE",침스:"CHEEMS",바나나:"$BANANA",banana:"$BANANA",무바라크:"MUBARAK",브로콜리:"BROCCOLI",튜토리얼:"TUT",하키미:"哈基米",hajimi:"哈基米",랍스터:"龙虾",lobster:"龙虾",바이낸스라이프:"币安人生",binancelife:"币安人生",금:"XAUM",골드:"XAUM",gold:"XAUM",아노마:"XAN",anoma:"XAN",월드리버티:"WLFI",worldliberty:"WLFI",체인링크:"LINK",링크:"LINK",유니스왑:"UNI",유니:"UNI",에이브:"AAVE",테슬라:"TSLAB",tesla:"TSLAB",엔비디아:"NVDAB",엔비:"NVDAB",nvidia:"NVDAB",애플:"AAPLB",apple:"AAPLB",스페이스x:"SPCXB",스페이스엑스:"SPCXB",spacex:"SPCXB",서클:"CRCLB",써클:"CRCLB",circle:"CRCLB",마이크론:"MUB",micron:"MUB",게임스탑:"GMEB",gamestop:"GMEB",샌디스크:"SNDKB",sandisk:"SNDKB",나스닥:"QQQB",nasdaq:"QQQB",에스앤피:"SPYB",sp500:"SPYB","s&p":"SPYB","s&p500":"SPYB",스트래티지:"MSTRB",마이크로스트래티지:"MSTRB",strategy:"MSTRB",microstrategy:"MSTRB",tsla:"TSLAB",nvda:"NVDAB",aapl:"AAPLB",spcx:"SPCXB",crcl:"CRCLB",mu:"MUB",gme:"GMEB",sndk:"SNDKB",qqq:"QQQB",spy:"SPYB",mstr:"MSTRB",bnc:"BNCB",cea:"BNCB",cea인더스트리:"BNCB"};function $n(e,t){const n=t.trim().toLowerCase();if(!n)return;const o=a=>e.tokens.find(s=>s.symbol.toLowerCase()===a.toLowerCase());return o(n)??o(`$${n}`)??(Object.hasOwn(gt,n)?o(gt[n]):void 0)??e.tokens.find(a=>a.address.toLowerCase()===n)??e.tokens.find(a=>a.name.toLowerCase()===n)}const Je={USDT:{emoji:"💵",shelf:"cash"},USDC:{emoji:"💵",shelf:"cash"},USD1:{emoji:"💵",shelf:"cash"},USDe:{emoji:"💵",shelf:"cash"},WBNB:{emoji:"🔶",shelf:"coin",short:"BNB",name:"BNB",ko:"비앤비"},ETH:{emoji:"💎",shelf:"coin",name:"Ethereum",ko:"이더리움"},XAN:{emoji:"🕶️",shelf:"coin",name:"Anoma",ko:"아노마"},XAUM:{emoji:"🥇",shelf:"coin",name:"Gold",ko:"금"},LINK:{emoji:"🔗",shelf:"coin",name:"Chainlink",ko:"체인링크"},UNI:{emoji:"🦄",shelf:"coin",name:"Uniswap",ko:"유니스왑"},AAVE:{emoji:"👻",shelf:"coin",name:"Aave",ko:"에이브"},WLFI:{emoji:"🦅",shelf:"coin",name:"World Liberty",ko:"월드리버티"},PEPE:{emoji:"🐸",shelf:"meme",name:"Pepe",ko:"페페"},FLOKI:{emoji:"🐕",shelf:"meme",name:"Floki",ko:"플로키"},CHEEMS:{emoji:"🐶",shelf:"meme",name:"Cheems",ko:"침스"},BABYDOGE:{emoji:"🐾",shelf:"meme",name:"Baby Doge",ko:"베이비도지"},$BANANA:{emoji:"🍌",shelf:"meme",short:"BANANA",name:"Banana",ko:"바나나"},MUBARAK:{emoji:"🌙",shelf:"meme",name:"Mubarak",ko:"무바라크"},TUT:{emoji:"🎓",shelf:"meme",name:"Tutorial",ko:"튜토리얼"},BROCCOLI:{emoji:"🥦",shelf:"meme",name:"Broccoli",ko:"브로콜리"},币安人生:{emoji:"🌴",shelf:"meme",short:"BinanceLife",name:"BinanceLife (币安人生)",ko:"바이낸스라이프"},哈基米:{emoji:"🐱",shelf:"meme",short:"Hajimi",name:"Hajimi (哈基米)",ko:"하지미"},龙虾:{emoji:"🦞",shelf:"meme",short:"Lobster",name:"Lobster (龙虾)",ko:"랍스터"},QQQB:{emoji:"📊",shelf:"stock",name:"Nasdaq 100",ko:"나스닥 100"},SPYB:{emoji:"🏛️",shelf:"stock",name:"S&P 500",ko:"S&P 500"},TSLAB:{emoji:"🚗",shelf:"stock",name:"Tesla",ko:"테슬라"},NVDAB:{emoji:"🎮",shelf:"stock",name:"NVIDIA",ko:"엔비디아"},AAPLB:{emoji:"🍎",shelf:"stock",name:"Apple",ko:"애플"},SPCXB:{emoji:"🚀",shelf:"stock",name:"SpaceX",ko:"스페이스X"},CRCLB:{emoji:"⭕",shelf:"stock",name:"Circle",ko:"서클"},MUB:{emoji:"🧠",shelf:"stock",name:"Micron",ko:"마이크론"},SNDKB:{emoji:"💾",shelf:"stock",name:"Sandisk",ko:"샌디스크"},MSTRB:{emoji:"🟠",shelf:"stock",name:"Strategy",ko:"스트래티지"},GMEB:{emoji:"🕹️",shelf:"stock",name:"GameStop",ko:"게임스탑"},BNCB:{emoji:"🏦",shelf:"stock",name:"CEA Industries",ko:"CEA 인더스트리"}};function ve(e,t="en",n){const o=Object.hasOwn(Je,e)?Je[e]:void 0,a=o?.short??e,s=(t==="ko"?o?.ko:void 0)??o?.name??n?.name??e;return{symbol:e,emoji:o?.emoji??"🪙",shelf:o?.shelf??(n?.kind==="bstock"?"stock":"coin"),short:a,name:s}}const ue=e=>e.shelf==="stock"?e.name:e.short;function et(e,t,n="en"){const o=Object.keys(Je),a=s=>o.includes(s)?o.indexOf(s):o.length;return Ut(e).map(s=>ve(s.symbol,n,s)).filter(s=>s.shelf===t).sort((s,r)=>a(s.symbol)-a(r.symbol))}class vn extends Error{constructor(t){super(`No answer within ${Math.round(t/1e3)} seconds`),this.name="NoAnswer"}}async function jt(e,t){const n=new AbortController;let o;const a=new Promise((s,r)=>{o=setTimeout(()=>{r(new vn(e)),n.abort()},e)});try{return await Promise.race([t(n.signal),a])}finally{clearTimeout(o)}}const xn=["https://bsc.rpc.sentio.xyz","https://bsc.api.pocket.network"],An="0xc44956d1",De=6e5;function Rt(e,t){const[n,o]=[Math.ceil(e/De)*De,Math.floor(t/De)*De];return n<o?{from:n,to:o}:void 0}class Sn{constructor(t,n=(s,r)=>fetch(s,r),o=xn,a=Date.now){this.adapter=t,this.fetchFn=n,this.nodes=o,this.now=a}last;async ask(t,n){let o;for(const a of this.nodes)try{const s=await jt(8e3,async r=>await(await this.fetchFn(a,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({jsonrpc:"2.0",id:1,method:t,params:n}),signal:r})).json());if(s.result!==void 0&&s.result!==null)return s.result;o=new Error(s.error?.message??"no answer")}catch(s){o=s}throw o}countAt=async t=>Number(BigInt(await this.ask("eth_call",[{to:this.adapter,data:An},`0x${t.toString(16)}`])));timeOf=async t=>Number(BigInt((await this.ask("eth_getBlockByNumber",[`0x${t.toString(16)}`,!1])).timestamp))*1e3;async read(){if(this.last&&this.now()-this.last.crowd.at<6e5)return this.last.crowd;const t=Number(BigInt(await this.ask("eth_blockNumber",[]))),[n,o]=await Promise.all([this.timeOf(t),this.timeOf(t-19e4)]),a=(n-o)/19e4,s=l=>t-Math.round(l/a),[r,i,d]=await Promise.all([this.countAt(t),this.countAt(s(864e5)),this.countAt(s(7*864e5))]),y={total:r,day:r-i,week:r-d,at:this.now()};return this.last={crowd:y,head:t,headAt:n,msPerBlock:a},y}async between(t,n){const o=Rt(t,n);if(!o)throw new Error("too short a time to count");await this.read();const[a,s]=await Promise.all([o.from,o.to].map(async r=>this.countAt(await this.blockAt(r))));return Math.max(0,s-a)}async blockAt(t){const{head:n,headAt:o,msPerBlock:a}=this.last,s=(y,l,$)=>Math.min(n,y+Math.round((t-l)/$));let r=s(n,o,a);if(o-t<864e5)return r;let[i,d]=[n,o];for(let y=0;y<4;y++){const l=await this.timeOf(r);if(Math.abs(l-t)<6e4||r===i)break;const $=(d-l)/(i-r);[i,d]=[r,l],r=s(r,l,$)}return r}}const Ne=e=>e.includes(".")?e.replace(/0+$/,"").replace(/\.$/,""):e,Oe=e=>{const[t,n]=e.split(".");return t.replace(/\B(?=(\d{3})+(?!\d))/g,",")+(n?`.${n}`:"")},wt=e=>e.toLocaleString("en-US",{useGrouping:!1,maximumFractionDigits:18});function he(e){return Oe(Ne(e.toFixed(2)))}function Te(e){return e>=1e3?Oe(Math.floor(e).toString()):e>=1?Oe(Ne(e.toFixed(4))):ae(e)}const Tn=e=>Math.min(18,Math.max(2,3-Math.floor(Math.log10(e))));function ae(e){return e<=0||!Number.isFinite(e)?"0":e>=1e3?Oe(Ne(e.toFixed(2))):Oe(Ne(e.toFixed(Tn(e))))}function fe(e){const t=Ne(Math.abs(e).toFixed(1));return t==="0"?"0%":`${e>0?"+":"−"}${t}%`}const ce=e=>e.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),Pn={plus:"M12 5v14M5 12h14",minus:"M5 12h14",down:"M12 4v15m0 0 6.5-6.5M12 19l-6.5-6.5",out:"M6 18 18 6m0 0H8.5M18 6v9.5",back:"M15 5l-7 7 7 7",chev:"M9 6l6 6-6 6",dn:"M7 10l5 5 5-5",x:"M6 6l12 12M18 6 6 18",check:"M5 12.5l4.5 4.5L19 7.5",copy:"M9 9h10v10H9zM5 15V5h10",eye:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",bell:"M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2.2 2.2 0 0 0 4 0",dots:"M5 12h.01M12 12h.01M19 12h.01",del:"M9 6h11v12H9l-6-6zM12.5 9.5l4 5m0-5-4 5",swap:"M7 4v15m0 0-3.5-3.5M7 19l3.5-3.5M17 20V5m0 0-3.5 3.5M17 5l3.5 3.5",search:"M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM16 16l4 4",pen:"M5 19l1-4L16.5 4.5l3 3L9 18zM14 7l3 3",alert:"M12 4.5 21 19.5H3zM12 10v4.5M12 17h.01",wait:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4.5l3 2",up:"M12 20V5m0 0-6.5 6.5M12 5l6.5 6.5",again:"M19 12a7 7 0 1 1-2.2-5.1M19 4v4.5h-4.5",play:"M8 5.8v12.4L18 12z"},Se=(e,t=24,n=2)=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true" style="width:${t}px;height:${t}px;stroke-width:${n}"><path d="${Pn[e]}"/></svg>`,ze=(e,t=9.2)=>`<i class="bar" role="img" aria-label="${e}" style="width:${t}em"></i>`,be=(e,t,n="")=>`<div class="kv"${n?` id="${n}"`:""}><span>${e}</span><span>${t}</span></div>`,Bn=`abandon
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
`),En=e=>e.toLowerCase().split(/[\s\d.,;:()-]+/).filter(Boolean),Mn=new Set(Bn);function Nn(e){if(/(?<![\w/])(?:0x)?[\da-f]{64}(?![\da-z])/i.test(e))return"key";const t=En(e),n=t.filter(o=>Mn.has(o)).length;return t.length>=8&&n===t.length||t.length>=12&&n>=t.length*.8?"words":void 0}const On=e=>e.split(/\s+/),Wt=e=>new Map(e.flatMap(([t,n])=>On(n).map(o=>[o,t]))),Cn=Wt([["buy","buy buying get getting grab purchase ape invest spend put throw"],["sell","sell selling dump unload liquidate close exit"],["swap","swap convert exchange trade turn switch"],["alert","alert alerts notify ping remind watch warn inform"],["price","price prices quote"],["deposit","deposit"],["withdraw","withdraw send transfer"],["plan","schedule scheduled recurring regularly regular auto automatic automatically dca"],["not","dont cannot not never"],["off","cancel stop delete remove undo abort clear off nevermind"],["if","if when once whenever after until till unless"],["up","up rise rises rising gain gains climb climbs jump jumps pump pumps increase increases"],["down","down drop drops dropping fall falls falling lose loses crash crashes dips dumps decrease decreases"],["above","above over exceed exceeds higher"],["below","below under beneath lower"],["hit","hit hits reach reaches reached touch touches gets becomes equals"],["limit","limit"],["to","to"],["by","by"],["at","at"],["all","all everything entire whole"],["except","but except keep keeping leave leaving"],["foreign","won krw eur euro euros gbp pound pounds jpy yen cny yuan € £ ¥ ₩"],["later","tomorrow tonight later soon next"],["oddtime","hour hours minute minutes day days week weeks month months year years weekday weekdays weekend weekends biweekly hourly yearly twice every each last"],["memes","meme memes memecoin memecoins"],["stocks","stock stocks equity equities"],["filler",`of for worth with into in my mine me the a an please pls plz on some and i i'd i'll i'm i've im want wanna would like can could may will do or you u we us our let's lets go goes going gonna
     ahead just now right away today immediately asap quickly quick fast hey hi hello yo ok okay yes yeah yep sure thanks thank thx bot sir this that it its it's is be are amount order
     place make do give gimme from using use via coin coins token tokens share shares usd usdt dollar dollars buck bucks $ current currently market holding holdings position have has hold own got more
     another again only exactly about around extra back value then rest bag bags stack balance wallet account funds money am`]]),we="(?:해|해요|해줘|해줘요|해줘라|해주세요|해주십시오|해주라|해줄래|해줄래요|해주실래요|해주시겠어요|해라|하자|하고|하기|하라고|할게|할게요|할께|할래|할래요|할까|할까요|합니다|하겠습니다|하려고|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|좀|요)?",me="(?:줘|줘요|줘라|주세요|주십시오|주라|주라고|줄래|줄래요|주실래요|주시겠어요|줄게|줄게요|주실|주면|주시면|주고|줄)",Dn=/(?:으로|이랑|에서|까지|부터|을|를|은|는|이|가|도|만|로|의|에|랑|하고|과|와|나|요)$/u,In=[[["buy"],new RegExp(`^(?:사(?:${me}|자|자고|라|라고|봐|봐요|보자|볼게|볼래|볼까|요|죠|고|기|게|다|다줘|면|두자|둬|놔)?|살(?:래|래요|게|게요|께|께요|까|까요|거야|거예요|겁니다)?|삽니다|산다|사겠습니다|(?:매수|구매|구입)${we}|담아${me}?|담자|담을래)$`)],[["sell"],new RegExp(`^(?:팔(?:아(?:${me}|라|라고|요|봐|버려|버리자|치워|치우자)?|자|래|래요|게|게요|께|고|기|다|면|까|까요|거야|거예요|겁니다|겠습니다)|팝니다|판다|(?:매도|처분|청산|현금화)${we}|던져|던지자)$`)],[["swap"],new RegExp(`^(?:바꿔${me}?|바꾸(?:자|고|기)|바꿀(?:래|게|까)요?|(?:환전|교환|스왑)${we})$`)],[["alert"],new RegExp(`^(?:알려(?:${me}|라|요)?|(?:알림|알람)(?:을|이|도)?${we}|울려${me}?|말해${me}?|얘기해${me}?|연락${we})$`)],[["price"],/^(?:가격|가격은|가격이|가격을|시세|시세는|시세가|시세를|얼마|얼마야|얼마예요|얼마에요|얼마인가요|얼마임|얼마니|얼마지|얼마죠|얼마나)$/],[["deposit"],new RegExp(`^(?:입금|충전)${we}$`)],[["withdraw"],new RegExp(`^(?:(?:출금|인출|송금|전송)${we}|보내(?:${me}|기|자|고)?)$`)],[["line"],new RegExp(`^(?:(?:손절|익절|손절매|스탑로스)(?:선|가)?(?:을|를)?${we})$`)],[["plan"],new RegExp(`^(?:정기|정기적으로|자동|자동으로|꾸준히|예약${we})$`)],[["off"],new RegExp(`^(?:(?:취소|중지|중단|해제|삭제)${we}|그만(?:해|둬|두자|하자|할래)?|지워${me}?|지우(?:기|자)|꺼${me}?|끄(?:기|자|고)|없애${me}?|멈춰${me}?|됐어|됐어요|관둬|관두자)$`)],[["not"],new RegExp(`^(?:안|안(?:돼|되|될|사|살|팔)[가-힣]*|ᄂ+|못|싫(?:어|어요|다|은데|은데요|습니다)|마|마라|마요|마세요|말자|말래|말아${me}?|않(?:아|을래|을게|고)|(?:사|팔)지(?:마|마라|마요|마세요|말고|말자|말아|않아|않을래)?)$`)],[["up","if"],/^(?:오르면|오르거든|오를때|올라가면|올라오면|올랐을때|상승하면|상승시|뛰면)$/],[["up"],/^(?:오르|오를|오르거나|올라|올라갈|올라가거나|상승|상승할|급등)$/],[["above","if"],/^(?:넘으면|넘어가면|넘어서면|넘기면|넘을때|이상이면|이상되면|이상일때|초과하면|초과면|돌파하면|돌파시|뚫으면|뚫리면)$/],[["above"],/^(?:이상|이상으로|초과|위|위로|돌파|넘을|넘어|넘게|넘어갈)$/],[["down","if"],/^(?:내리면|내리거든|내릴때|내려가면|내려오면|떨어지면|떨어질때|떨어졌을때|하락하면|하락시|빠지면)$/],[["down"],/^(?:내리|내릴|내리거나|내려|내려갈|떨어|떨어질|떨어져|떨어지거나|하락|하락할|급락)$/],[["below","if"],/^(?:이하면|이하이면|이하로가면|이하일때|미만이면|미만일때|밑돌면|깨지면|깨면)$/],[["below"],/^(?:이하|이하로|미만|미만으로|아래|아래로|밑|밑으로)$/],[["hit","if"],/^(?:되면|되거든|될때|됐을때|가면|오면|닿으면|도달하면|도달시|찍으면|찍을때|이면|일때|뜨면)$/],[["hit"],/^(?:될|도달|도달할|찍을)$/],[["limit"],/^(?:지정가|지정가로)$/],[["if"],/^(?:만약|만약에|만일|때|때에|때마다|경우|경우에)$/],[["all"],/^(?:전부|전부다|다|전량|모두|모두다|몽땅|싹|싹다|전체|죄다)(?:를|을|요)?$/],[["except"],/^(?:남기고|남겨|남겨두고|남겨놓고|빼고|제외|제외하고|제외한|놔두고)$/],[["foreign"],/^(?:원|원어치|만원|만원어치|천원|유로|엔|위안|파운드)$/],[["later"],/^(?:내일|모레|글피|이따|이따가|나중|나중에|다음|다음주|다음주에|다음달|다음달에|다음에|곧)$/],[["oddtime"],/^(?:매시간|매시|격주|격일|격월|매년|평일|평일에|주말|주말에|마다|말일|월말|월초|시간|하루|일주일)$/],[["memes"],/^(?:밈|밈코인|밈코인을|밈코인도)$/],[["stocks"],/^(?:주식|주식을|주식도)$/],["filler",/^(?:어치(?:만|를|씩)?|씩|치|좀|조금|조금만|약간|살짝|코인|코인을|토큰|종목|지금|바로|당장|그냥|일단|오늘|제발|빨리|얼른|어서|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|해|해줘|해줘요|해주세요|해줄래|해줄래요|해라|하자|할게|할게요|할래|할래요|합니다|하고|하기|하는|싶어|싶다|싶어요|싶은데|싶은데요|싶습니다|줘|줘요|주세요|줄래|줄래요|주라|주실래요|내|제|내가|제가|나|나는|저|저는|나의|저의|네|넵|예|응|어|음|야|봇|봇아|저기|저기요|혹시|한번|한번만|한|번|만큼|정도|정도만|쯤|가진|가지고|가지고있는|있는|보유|보유한|보유중인|갖고|거|것|걸|그거|이거|걸로|으로|로|을|를|은|는|이|가|도|만|의|에|에서|주문|주문해|주문해줘|주문할게|넣어줘|거래|거래해줘|시장가|시장가로|현재가|현재가로|현재|안녕|안녕하세요|고마워|감사|감사합니다|고고|돈|불|설정|설정해|설정해줘|맞춰|맞춰줘|걸어|걸어줘|켜|켜줘|가격에|시세로|그리고|나머지|나머지는|남은|산|샀던|모은|들고|들고있는|이제|그럼|그러면|자|아|오|와|님|봇님|수|있나요|있어요|있어|있을까요|있니|있을까|좋겠다|좋겠어|좋겠어요|좋겠습니다|고맙겠습니다|감사하겠습니다|다시|또|다른|다른거|아무|아무거나|뭐|뭐든|돼|돼요|되나요|될까요|받아|받아요|나와|나와요|[\u110f\u1112\u1172\u116e\u110b\u1100]+)$/]],Ln=Wt([["am","§am 오전 오전에"],["pm","§pm 오후 오후에"],["morning","morning mornings 아침 아침에 아침마다"],["noon","noon midday 정오 정오에 점심 점심에"],["afternoon","afternoon afternoons"],["evening","evening evenings 저녁 저녁에 저녁마다"],["night","night nights 밤 밤에 밤마다"],["midnight","midnight 자정 자정에"],["dawn","새벽 새벽에"],["day","낮 낮에"]]),Un=[[/^(?:sun|sundays?|일요일.*|일욜)$/,0],[/^(?:mon|mondays?|월요일.*|월욜)$/,1],[/^(?:tues?|tuesdays?|화요일.*|화욜)$/,2],[/^(?:wed|wednesdays?|수요일.*|수욜)$/,3],[/^(?:thu|thurs?|thursdays?|목요일.*|목욜)$/,4],[/^(?:fri|fridays?|금요일.*|금욜)$/,5],[/^(?:sat|saturdays?|토요일.*|토욜)$/,6]],jn="(?:sun|mon|tue|wed|thu|fri|sat)[a-z]*",Rn=[[/([a-z]{2,})\/usdt?\b/g,"$1"],[/(\d) ?\/ ?(day|week|month)\b/g,"$1 §$2 "],[/\$ (?=\d)/g,"$"],[/(\d) (?=(?:달러|달라|딸라|불|usdt|usd|dollars?|bucks?|테더|%|퍼센트|프로|percent|pct|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|위안|파운드|shares?|coins?|tokens?|pieces?|units?)(?![a-z\d]))/g,"$1"],[/(\d) (?=\$(?![\p{L}\d]))/gu,"$1"],[/(\d) (?=(?:개|주|원)(?=\s|어치|씩|만|을|를|으로|$))/g,"$1"],[/(\d) (?=(?:만|천|백)\s?(?:원|달러|불))/g,"$1"],[/(s&p|\bsp|에스앤피) ?500(?=\s|[를을은는이가도]|$)/g,"s&p"],[/(nasdaq|나스닥) ?100(?=\s|[를을은는이가도]|$)/g,"$1"],[/([가-힣])(?=[+-]?\$?\d)/g,"$1 "],[/(\d) ?분의 ?(\d)/g,"$2/$1"],[/\bstop[ -]?loss(?:es)?\b|\btake[ -]?profits?\b/g," §line "],[/\bget rid of\b|\bcash out\b/g," sell "],[/\b(?:to|into|for|in) cash\b/g," to usdt "],[/현금으로/g," usdt로 "],[/\bonce(?= *$)/g," "],[/\bbuy the dip\b/g," buy "],[/\b(?:let me know|tell me|message me|text me)\b/g," alert "],[/\b(?:alert|notify|ping|remind|warn) me\b/g," alert "],[/\bnever ?mind\b/g," nevermind "],[/\bas soon as\b/g," once "],[/\bhow (?:much|many)\b/g," price "],[/\b(?:do|does|did|can|could|should|would|will) not\b/g," don't "],[/\bof all\b/g," of "],[/올인|풀매수|몰빵/g," 사 전부 "],[/(?<![\d:])(\d{1,2}):(\d{2})(?: ?([ap]m)(?![a-z]))?(?:에)?(?![a-z\d])/g," §t$1:$2 §$3 "],[/\bhalf past (\d{1,2})(?: ?([ap]m)\b)?/g," §t$1:30 §$2 "],[/(?<![\d:])(\d{1,2}) ?o'?clock(?: ?([ap]m)\b)?/g," §t$1:00 §$2 "],[/(?<![\d:])(\d{1,2}) ?([ap]m)(?![a-z])/g," §t$1:00 §$2 "],[/(?<![\d:])(\d{1,2}) ?시 ?(\d{1,2}) ?분(?: ?(?:정도|쯤))?(?:에는|에|마다)?/g," §t$1:$2 "],[/(?<![\d:])(\d{1,2}) ?시 ?반(?: ?쯤)?(?:에는|에|마다)?(?=\s|$)/g," §t$1:30 "],[/(?<![\d:])(\d{1,2}) ?시(?: ?(?:정각|쯤))?(?:에는|에|마다)?(?=\s|$)/g," §t$1:00 "],[/(?<!§)\b([ap]m) (?=§t)/g," §$1 "],[/\bonce (?=(?:a|per|every) (?:day|week|month)\b)/g," "],[/\b(?:every|each|a|per) ?day\b|\beveryday\b|\bdaily\b/g," §day "],[/\b(?:every|each) (?=(?:morning|evening|night)s?\b)/g," §day "],[/\b(?:every|each) weekdays?\b|\b(?:every|each) weekends?\b/g," §odd "],[/\b(?:every|each|a|per) week\b|\bweekly\b/g," §week "],[/\b(?:every|each|a|per) month\b|\bmonthly\b/g," §month "],[new RegExp(`\\b(?:every|each) (?=${jn}\\b)`,"g")," §week "],[/\b(?:on )?((?:sun|mon|tues|wednes|thurs|fri|satur)days)\b/g," §week $1 "],[/\b(?:\d+ times|\d+x|every other|every (?:\d+|two|three|few|second))\b/g," §odd "],[/하루(?= ?(?:한|1) ?번| ?\$?\d)/g," §day "],[/(?:(?:\d+|한|두|세|네|몇) ?(?:시간|분|초)|(?:[2-9]|\d{2,}|두|세|네|다섯|몇) ?(?:일|주일?|달|개월|년)) ?(?:마다|간격|에(?= ?(?:한|1) ?번))|(?:이틀|사흘|나흘|열흘|보름)(?:마다|에)?/g," §odd "],[/(?:1 ?주일?|일주일|주)마다|(?:1 ?주일?|일주일|한 ?주)에/g," §week "],[/1 ?일마다/g," §day "],[/(?:매일\s?){2}|매일(?:마다|에)?|날마다|하루마다|하루에/g," §day "],[/매주 ?[월화수목금토일]{2,}(?:에|마다)?(?=\s|$)/g," §odd "],[/매주 ([월화수목금토일])(?=\s|$)/g," §week $1요일 "],[/매주(?:에)?/g," §week "],[/매달(?:마다|에)?|매월(?:마다|에)?|(?:1 ?)?(?:달|개월)마다|(?:한|1) ?(?:달|개월)(?:마다|에)/g," §month "],[/([월화수목금토일]요일)마다/g," §week $1 "],[/(?<!\d)(?:한|1) ?번(?:씩|만)?(?=\s|$)/g," "],[/(?:두|세|네|\d+) ?번(?:씩|만)?(?=\s|$)|(?:주|월|일|하루에?) ?\d+ ?회/g," §odd "]];function Wn(e){const t=e.normalize("NFKC").toLowerCase().replace(/[’‘`´]/g,"'").replace(/[−–—]/g,"-").replace(/\u2044/g,"/").replace(/^\s*\/(\w+)(?:@\w+)?/,"$1").replace(/(?<![\d.,])([1-9]\d{0,2}(?:,\d{3})+)(?![\d,])/g,s=>s.replace(/,/g,"")),n=/\d,\d/.test(t),o=t.replace(/\b([ap])\s?\.\s?m\b\.?/g,"$1m").replace(/(?<![\p{L}\d])\.(?=\d)/gu,"0.").replace(/@[a-z]\w*/g," ").replace(/@/g," at ").replace(/[^\p{L}\p{N}\s$%&'+\-.:/€£¥₩]/gu," ").replace(/(?<=\p{L})-(?=\$?\d)/gu," -").replace(/(?<!\d)[.:]|[.:](?!\d)|\/(?![\p{L}\d])|(?<![\p{L}\d])\/|[+-](?!\$?\d)|(?<=\d)-/gu," "),a=s=>s.replace(/\s+/g," ");return{text:a(Rn.reduce((s,[r,i])=>a(s.replace(r,i)),a(` ${o} `))).trim(),broken:n}}const Hn=[["cash","달러|달라|딸라|불|usdt|usd|dollars?|bucks?|테더|\\$"],["percent","%|퍼센트|퍼|프로|percent|pct"],["foreign","(?:만|천|백)*원|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|엔|위안|파운드|€|£|¥|₩"],["count","개|주|k|m|shares?|coins?|tokens?|pieces?|units?|만(?:달러|불)?|천(?:달러|불)?|백(?:달러|불)?"]],Fn=new RegExp(`^([+-]?)([$€£¥₩]?)([+-]?)(\\d+(?:\\.\\d+)?)(?:${Hn.map(([,e])=>`(${e})`).join("|")})?(?:어치|치|짜리|정도|쯤|가량|만큼|씩|만)*(로|으로|까지|에|이|가|을|를|은|는|의)?만?(?:이?요|예요|이에요)?$`,"u");function Yn(e){const t=Fn.exec(e);if(!t)return;const[,n,o,a,s,r,i,d,y,l]=t,$=n||a;if(d||/[€£¥₩]/.test(o))return[{is:"foreign",text:e}];if(y)return[{is:"count",text:e}];const P=l==="에"?[{is:"at",text:l}]:l&&/^(?:로|으로|까지|이|가)$/.test(l)?[{is:"to",text:l}]:[];return[{is:i?"percent":r||o?"cash":"number",n:s,sign:$},...P]}const kt=/[가-힣]/;function qn(e){function t(a){const s=a.replace(/^[$#](?=\D)/,""),r=s.replace(Dn,"");for(const i of[a,s,r,r.replace(/(?:코인|토큰|주식)$/u,"")]){const d=i?$n(e,i):void 0;if(d)return{is:"coin",token:d}}}function n(a){if(a==="§day"||a==="§week"||a==="§month")return[{is:"every",every:a.slice(1)}];if(a==="§")return[];if(a==="§odd")return[{is:"oddtime",text:""}];if(a==="§line")return[{is:"line",text:""}];const s=/^§t(\d+):(\d+)$/.exec(a);if(s)return[{is:"clock",hour:Number(s[1]),minute:Number(s[2])}];const r=t(a);if(r)return[r];const i=Yn(a);if(i)return i;const d=/^(\d)\/(\d)(?:만|씩|을|를)?$/.exec(a);if(d&&Number(d[1])>0&&Number(d[1])<Number(d[2]))return[{is:"part",n:Number(d[1])/Number(d[2])}];if(/^(?:half|절반|반절|반)(?:만|을|은|정도|만요|이요|요)?$/.test(a))return[{is:"part",n:.5}];if(a==="quarter")return[{is:"part",n:.25}];if(a==="third")return[{is:"part",n:1/3}];const y=/^(\d{1,2})(?:st|nd|rd|th|일|일에|일날)$/.exec(a);if(y)return[{is:"monthday",n:Number(y[1])}];const l=Un.find(([I])=>I.test(a));if(l)return[{is:"weekday",n:l[1]}];const $=Ln.get(a);if($)return[{is:"half",half:$}];if(/^[a-z]+n't$/.test(a))return[{is:"not",text:a}];const P=Cn.get(a);if(P)return P==="filler"?[]:[{is:P,text:a}];const f=In.find(([,I])=>I.test(a));if(f)return f[0]==="filler"?[]:f[0].map(I=>({is:I,text:a}))}function o(a){const s=/^(\$?\d+(?:\.\d+)?)([a-z$][a-z\d$&]*)$/.exec(a)??/^([a-z]+)(\d+(?:\.\d+)?)$/.exec(a);if(s&&!kt.test(a)){const r=[n(s[1]),n(s[2])];return r.every(i=>i?.some(d=>d.is==="coin"||d.is==="number"||d.is==="cash"))?r.flatMap(i=>i):void 0}if(!(!kt.test(a)||a.length>24))for(let r=a.length-1;r>0;r--){const[i,d]=[a.slice(0,r),a.slice(r)];if(i.length===1&&!"다좀반금".includes(i))continue;const y=n(i);if(!y)continue;const $=(d.length>1||d==="사"&&y.some(P=>P.is==="coin"||P.is==="cash")?n(d):void 0)??o(d);if($)return[...y,...$]}}return a=>{const{text:s,broken:r}=Wn(a),i=s.split(" ").filter(Boolean),d=[];for(let y=0;y<i.length;){const l=[3,2].map(P=>({n:P,name:i.slice(y,y+P)})).filter(({n:P,name:f})=>f.length===P&&!f.some(I=>/^[§\d]/.test(I))).map(({n:P,name:f})=>({n:P,coin:t(f.join(" "))??t(f.join(""))})).find(({coin:P})=>P);if(l){d.push(l.coin),y+=l.n;continue}const $=i[y++];d.push(...n($)??o($)??[{is:"odd",text:$}])}return{parts:Vn(d),broken:r}}}function zn(e,t){if(e===24&&!t)return 0;if(!(e>23))switch(t){case void 0:return e;case"am":case"dawn":return e>12?void 0:e%12;case"morning":return e>12?void 0:e;case"pm":case"afternoon":return e<12?e+12:e;case"noon":case"day":return e<10?e+12:e;case"evening":return e===12?void 0:e<12?e+12:e;case"night":return e===12?0:e>=6&&e<12?e+12:e;case"midnight":return e===12||e===0?0:void 0}}const _n={morning:9,noon:12,evening:19,night:21,midnight:0},Kn=e=>e?.is==="at"?e.text:void 0;function Vn(e){const t=e.some(l=>l.is==="every"),n=e.map((l,$)=>t&&l.is==="number"&&(e[$-1]?.is==="at"||Kn(e[$+1])==="에")?{is:"clock",hour:Number(l.n),minute:0}:l),o=n.filter(l=>l.is==="clock"),a=[...new Set(n.flatMap(l=>l.is==="half"?[l.half]:[]))],s=n.filter(l=>l.is!=="clock"&&l.is!=="half");if(!o.length&&!a.length)return s;const[r]=o,i=a[0]&&_n[a[0]],d=r?zn(r.hour,a[0]):i,y=r?.minute??0;return o.length>1||a.length>1||d===void 0||y>59?[...s,{is:"oddtime",text:""}]:[...s,{is:"time",hour:d,minute:y}]}const Gn=[[/^(잔고|잔액|내\s*잔고|내\s*계좌|지갑|손익|수익률?|(\S+\s+)?얼마나?\s*(있|남|벌|잃|가지고|갖고)\S*|(내\s*)?(손익|수익)(은|이)?\s*얼마\S*|(my\s+)?(balance|portfolio|holdings|wallet|profit|pnl)|what\s+do\s+i\s+have|(how\s+(much|many)|what)\b.*\bi\s+(have|own|hold))$/,"balance"],[/^(남의\s*눈|남의\s*눈으로\s*보기|남들\s*눈|남|누가\s*(봐|볼|보)\S*(\s*수\s*있\S*)?|who can see\b.*|(the\s+)?stranger|strangers?('s)?\s*view|what\s*(do\s*)?(others|strangers)\s*see|eye)$/,"eye"],[/^(입금|충전|입금\s*주소|돈\s*넣기|deposit(\s+address)?|add\s*(money|funds)|top\s*up)$/,"deposit"],[/^(출금|인출|송금|보내기|돈\s*빼기|withdraw(al)?|send|send\s*out|send\s*money)$/,"withdraw"],[/^(규칙|한도|내\s*한도|설정|rules|(my\s+)?limits|settings)$/,"rules"],[/^(알림|알람|가격\s*알림|(my\s+)?alerts?|price\s*alerts?)$/,"alerts"],[/^(예약|예약\s*매수|정기\s*매수|자동\s*매수|(my\s+)?plans?|schedules?|scheduled\s*buys?)$/,"plans"],[/^(목록|코인|종목|토큰|주식|(뭐|뭘|무엇을)\s*(살\s*수\s*있(어|나|어요|나요)|사지|살까|사야\s*\S+)|((코인|종목)\s*)?추천\S*|가격|시세|tokens|coins|stocks|list|prices?|what\s+(can|should)\s+i\s+(buy|trade)|recommend.*)$/,"tokens"],[/^(도움말|도움|도와\s*줘|사용법|어떻게\s*(써|쓰|사용|하)\S*|뭐\s*할\s*수\s*있\S*|help(\s+me)?|commands|how\s+do(es)?\s+(this|it|you)\s+work|what\s+can\s+(you|i)\s+do)$/,"help"],[/^(메뉴|시작|처음|안녕|안녕하세요|menu|start|hi|hello|hey|gm)$/,"menu"],[/^(연습\s*(그만|끝|끝내기|종료|나가기)(\s*할래|\s*해줘)?|(leave|stop|end|quit|exit)\s+(the\s+)?(practice|demo))$/,"leave"],[/^(연습(\s*모드)?(\s*(할래|할게|시작|해볼래|하고\s*싶어)\S*)?|(start\s+)?(the\s+)?(practice|demo)(\s+mode)?|try)$/,"practice"],[/^(언어(\s*(변경|바꾸기|바꿔\s*줘))?|(한국어|영어|한글)(로)?(\s*(해\s*줘|바꿔\s*줘|변경|말해\s*줘|할래))?|(change\s+)?(the\s+)?language|(switch\s+to\s+|in\s+)?(english|korean))$/,"language"],[/^(탈퇴|내?\s*(정보|기록|데이터)\s*(모두|전부|다)?\s*(지우기|지워\s*줘?|삭제)|forget(\s*me)?|delete\s*(my\s*)?(data|account|everything))$/,"forget"],[/^(고마워요?|감사합니다|감사해요|감사|수고(했어요?|하셨습니다)?|thanks?(\s+you)?(\s+(so|very)\s+much)?|thx|ty)$/,"thanks"]],Qn=/^(?:please\s+)?(?:show|open|see|check)\s+(?:me\s+)?(?:my\s+|the\s+)?|\s*(?:좀\s*)?(?:보여\s*줘|보여\s*주세요|알려\s*줘|알려\s*주세요|열어\s*줘|확인|볼래|please)$/g,Xn=/자동\s*(매매|거래)|알아서\s*(사|팔|매매|거래|투자)|\b(auto|copy)[- ]?trad(e|es|ing)\b|\b(trade|invest) for me\b/,Zn=/^(아니|아니요?|아뇨|안\s*해|안\s*할래|싫어|no|nope|nah)$/,Jn=16,le=(e,t)=>({kind:"unknown",reason:e,...t&&{word:t}});function eo(e){const t=e.trim().toLowerCase().replace(/^\/(\w+)(@\w+)?/,"$1").replace(/[!?.~\s]+$/,"").replace(/\s+/g," ");if(e.trim()==="?")return{kind:"help"};if(Zn.test(t))return{kind:"cancel"};if(Xn.test(t))return le("alone");for(const n of[t,t.replace(Qn,"").trim()])for(const[o,a]of Gn)if(o.test(n))return{kind:a}}const Ke=new WeakMap;function to(e,t,n){const o=eo(t);if(o)return o;if(t.length>300)return le("unclear");Ke.has(e)||Ke.set(e,qn(e));const{parts:a,broken:s}=Ke.get(e)(t),r=(...k)=>a.some(u=>k.includes(u.is)),i=k=>a.filter(u=>u.is===k),d=i("coin").map(k=>k.token),y=[...new Set(d)].filter(k=>k.symbol!==te),l=i("odd").map(k=>k.text),$=k=>[...new Set(i(k).map(u=>Number(u.n)))],P=r("buy","sell","swap"),f=r("every"),[I]=[["if"],["up","down","above","below","hit"],["at"]].map(k=>a.findIndex((u,B)=>k.includes(u.is)&&(u.is!=="at"||q(B)))).filter(k=>k>=0);function q(k){const u=a[Y(k)?k-1:k+1];return u?.is==="cash"||u?.is==="number"}function Y(k){const u=a[k];return"text"in u&&/[가-힣]/.test(u.text)}const z=I!==void 0||r("limit");if(s&&(P||f||r("alert")||n))return le("no-amount");if(r("off")||r("not")&&(P||y.length>0))return r("alert")?{kind:"alerts"}:f||r("plan")?{kind:"plans"}:y.length>1?le("one-at-a-time"):{kind:"cancel",...y[0]&&{token:y[0]}};if(r("line"))return{kind:"rules"};if(y.length>1&&(P||f||r("alert"))||r("buy")&&r("sell")||P&&r("deposit","withdraw"))return le("one-at-a-time");if(r("foreign")&&(P||f||r("alert")||y.length>0||n))return le("only-usdt");const A=a.some(k=>"sign"in k&&k.sign==="-"),w=k=>{const u=y[0]??(l.length?void 0:k);return u?u.swapProviders.length?{token:u}:{no:le("not-tradable",u.symbol)}:l.length?{no:le("no-token",l.reduce((B,v)=>v.length>B.length?v:B))}:r("swap")||!d.length?{}:{no:le("cash-token")}},O=()=>{const[k,u]=[$("cash"),$("number")],B=k.length===1?k[0]:k.length===0&&u.length===1&&(u[0]>=1||n&&!P)?u[0]:void 0,v=i(k.length?"cash":"number")[0]?.n;return!B||v.length>Jn||A||r("percent","part","all","except","count")?{sure:!1}:{spend:v,sure:k.length+u.length===1}},L=()=>{const k=[...new Set([...$("percent").map(u=>u/100),...i("part").map(u=>u.n),...n?.purpose==="sell"&&!P?$("number").map(u=>u/100):[]])];if(!(A||r("cash","count")||r("number")&&(P||n?.purpose!=="sell")))return r("except")?k.length===1&&k[0]>0&&k[0]<1?1-k[0]:void 0:r("all")?k.every(u=>u===1)?1:void 0:k.length===1&&k[0]>0&&k[0]<=1?k[0]:void 0},E=(k,u)=>l.length||!u?{kind:"unsure",guess:k,odd:l}:k;function x(k){const{spend:u=P?void 0:k?.spend,sure:B}=O(),{token:v,no:M}=w(k?.token);return M||(v?u?E({kind:"buy",token:v,spend:u},B||k?.spend===u):{kind:"pick",purpose:"buy",token:v}:{kind:"pick",purpose:"buy",...u&&{spend:u},...r("memes")?{shelf:"meme"}:r("stocks")?{shelf:"stock"}:{}})}function C(k){const u=L()??(P?void 0:k?.fraction);if(r("except")&&!r("percent","part","cash","number","count"))return le("one-at-a-time");const{token:B,no:v}=w(k?.token);return v||(!B||!u?{kind:"pick",purpose:"sell",...B&&{token:B},...u&&{fraction:u}}:E({kind:"sell",token:B,fraction:u},!0))}function g(){if(!r("swap"))return r("sell")?"sell":"buy";const k=a.filter(u=>u.is==="coin"||u.is==="cash").at(-1);return k&&d.length+i("cash").length>1&&(k.is==="cash"||k.is==="coin"&&k.token.symbol===te)?"sell":"buy"}function D(k){const[u,B,v,M]=[new Set(i("every").map(m=>m.every)),new Set(i("weekday").map(m=>m.n)),new Set(i("monthday").map(m=>m.n)),i("time")],[c]=u;if(!(u.size<=1&&B.size<=(c==="week"?1:0)&&v.size<=(c==="month"?1:0)&&[...v].every(m=>m>=1&&m<=28)&&(c||!M.length))||z||r("sell","later","oddtime"))return le("time");const b=c?{every:c,hour:M[0]?.hour??9,minute:M[0]?.minute??0,...c==="week"&&{weekday:[...B][0]??1},...c==="month"&&{monthday:[...v][0]??1}}:k?.time,{token:N,no:F}=w(k?.token);if(F)return F;const J=O(),h=J.spend??k?.spend;return!N||!h||!b?{kind:"pick",purpose:"plan",...N&&{token:N},...h&&{spend:h},...b&&{time:b}}:E({kind:"plan",token:N,spend:h,time:b},J.sure||J.spend===void 0)}function R(k){const{token:u,no:B}=w(k?.token);if(B)return{missing:B};const v={missing:{kind:"pick",purpose:"alert",...u&&{token:u}}};if(!u)return v;const M=a.flatMap((m,S)=>m.is==="cash"||m.is==="number"||m.is==="percent"?[{...m,i:S}]:[]),c=I===void 0||!P?M:Y(I)?M.filter(m=>m.i<I).slice(-1):M.filter(m=>m.i>I).slice(0,1),p=r("down","below")||c[0]?.sign==="-",b=r("up","above")||c[0]?.sign==="+",N=Number(c[0]?.n);if(c.length!==1||!(N>0)||b&&p)return v;const F=p?"below":b?"above":void 0,J=l.length?{odd:l}:{};if(c[0].is==="percent")return F&&!(p&&N>=100)?{token:u,pct:N,when:F,...J}:v;const h=(r("by")||c[0].sign!==""||r("up","down"))&&!r("above","below","hit","to","at");return{token:u,price:N,...F&&{when:F},...h&&{move:h},...J}}const j=k=>{const{missing:u,...B}=R(k);return u??{kind:"alert",...B}};if(f&&r("alert")&&!P)return le("time");const _=r("cash","number","percent");if(f)return D(n?.purpose==="plan"&&!P?n:void 0);if(r("alert")&&!(P&&z))return P&&_?le("one-at-a-time"):!y.length&&!l.length&&!_?{kind:"pick",purpose:"alert"}:r("price")&&!z&&!_?x():j();if((P||y.length>0&&_)&&r("later","time","oddtime","weekday","monthday")||P&&r("at")&&a[0].is==="at"&&Number(a[1].n)<=24)return le("time");if(P&&z){const k=j();return k.kind==="alert"?{...k,kind:"when",side:g()}:k.kind==="unknown"&&k.reason!=="no-token"?k:le("alone")}if(r("plan"))return D();if(P)return g()==="sell"?C():x();if(r("deposit"))return{kind:"deposit"};if(r("withdraw"))return{kind:"withdraw"};const W=y.length>0||r("cash","number","percent","part","all","memes","stocks","count")||n?.purpose==="plan"&&r("time","weekday","monthday");if(n&&W&&y.length<=1)return{buy:x,sell:C,plan:D,alert:j}[n.purpose](n);if(y.length===1){if(z&&_)return j();if(r("cash","number")){const k=x();return k.kind==="buy"?{kind:"unsure",guess:k,odd:l}:k}if(!l.length||r("price"))return x()}return!l.length&&!y.length&&r("memes","stocks","cash")?x():le("unclear")}function no(e){return/^ko\b/i.test(e??"")?"ko":"en"}const oo=e=>e==="ko"?"Asia/Seoul":"UTC",ao=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];function so(e){try{return new Intl.DateTimeFormat("en-US",{timeZone:e}),!0}catch{return!1}}function ut(e,t){const n=new Intl.DateTimeFormat("en-US",{timeZone:e,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",weekday:"short"}).formatToParts(t),o=a=>n.find(s=>s.type===a).value;return{year:+o("year"),month:+o("month"),day:+o("day"),hour:+o("hour"),minute:+o("minute"),weekday:ao.indexOf(o("weekday"))}}function Ie(e,t){const n=ut(e,t);return`${n.year}-${String(n.month).padStart(2,"0")}-${String(n.day).padStart(2,"0")}`}function ro(e,t,n,o,a,s){const r=Date.UTC(t,n-1,o,a,s);let i=r;for(let d=0;d<2;d++){const y=ut(e,i);i+=r-Date.UTC(y.year,y.month-1,y.day,y.hour,y.minute)}return i}function tt(e,t,n){const o=ut(t,n);for(let a=0;a<=62;a++){const s=new Date(Date.UTC(o.year,o.month-1,o.day+a));if(e.every==="week"&&s.getUTCDay()!==(e.weekday??1)||e.every==="month"&&s.getUTCDate()!==(e.monthday??1))continue;const r=ro(t,s.getUTCFullYear(),s.getUTCMonth()+1,s.getUTCDate(),e.hour,e.minute);if(r>n)return r}throw new Error("no due date found")}function io(e,t){return e.flatMap(n=>{if(n.hit!==void 0)return[{alert:n,price:n.hit}];const o=t(n.symbol);return o===void 0?[]:(n.when==="above"?o>=n.price:o<=n.price)?[{alert:n,price:o}]:[]})}const Ht={maxPerTrade:100,maxPerDay:300,stopLossPct:10,takeProfitPct:50},Ve={maxPerTrade:[30,50,100,300],maxPerDay:[100,300,500,1e3],stopLossPct:[5,10,20,30],takeProfitPct:[20,50,100,200]};function $t(e,t,n,o){return e.maxPerTrade!==null&&t>e.maxPerTrade?{ok:!1,rule:"maxPerTrade",limit:e.maxPerTrade,wanted:t}:e.maxPerDay!==null&&n+t>e.maxPerDay?{ok:!1,rule:"maxPerDay",limit:e.maxPerDay,wanted:n+t}:t>o?{ok:!1,rule:"balance",limit:o,wanted:t}:{ok:!0}}function co(e,t,n){const o=[];for(const a of t){const s=n(a.symbol);if(s===void 0||a.amount<=0||a.cost<=0)continue;const r=a.amount*s,i=(r/a.cost-1)*100,d={symbol:a.symbol,amount:a.amount,cost:a.cost,value:r,changePct:i};e.stopLossPct!==null&&!a.alerted&&i<=-e.stopLossPct?o.push({line:"stop",...d}):e.takeProfitPct&&!a.cheered&&i>=e.takeProfitPct&&o.push({line:"profit",...d})}return o}function lo(e,t,n){return t.flatMap(o=>{const a=n(o.symbol);if(a===void 0||o.cost<=0)return[];const s=(o.amount*a/o.cost-1)*100;return o.alerted&&s>-(e.stopLossPct??0)/2?[{symbol:o.symbol,line:"stop"}]:o.cheered&&s<(e.takeProfitPct??0)/2?[{symbol:o.symbol,line:"profit"}]:[]})}function je(e,t){const n=e.filter(s=>s.symbol!==t.symbol),o=e.find(s=>s.symbol===t.symbol)??{symbol:t.symbol,amount:0,cost:0};if(t.side==="buy")return[...n,{symbol:t.symbol,amount:o.amount+t.amount,cost:o.cost+t.cash,alerted:!1,cheered:!1}];const a=Math.max(0,o.amount-t.amount);return a<=o.amount*1e-9?n:[...n,{...o,amount:a,cost:o.cost*(a/o.amount)}]}const uo=1,ho=4,Ft=20,nt=[5,10,25,50];function Yt(e,t,n){const o=t.filter(s=>s.at<=e.at).sort((s,r)=>r.at-s.at)[0];if(!o)return{level:"possible",why:"no-deposit",others:n};const a=Math.max(0,Math.round((e.at-o.at)/6e4));return n!==void 0&&n<5?{level:"easy",why:"nobody-else",minutes:a,others:n}:a<30?{level:"easy",why:"minutes-after",minutes:a,others:n}:e.cash>=o.amount*.9&&e.cash<=o.amount*1.1?{level:"possible",why:"same-amount",minutes:a,others:n}:n===void 0||n<Ft*5?{level:"possible",why:"few-others",minutes:a,others:n}:{level:"hard",why:"mixed-in",minutes:a,others:n}}const qt=30;function _e(e){const t=[...e].sort((a,s)=>a.at-s.at),n=t.slice(-qt),o=n.some(a=>a.kind==="in")?void 0:t.findLast(a=>a.kind==="in");return o?[o,...n.slice(1)]:n}const ht=(e,t)=>_e([...e??[],t]);function po(e,t){const n=new Set(e.map(a=>a.hash)),o=e.length<qt?-1/0:e[1].at;return t.filter(a=>a.at>=o&&!n.has(a.hash))}const pt=e=>e.paid?.symbol===te?"buy":"sell",xe=e=>e.filter(t=>t.kind==="trade").at(-1),mo=e=>(pt(e)==="buy"?e.paid?.amount:e.got?.amount)??0,bo=e=>e.flatMap(t=>t.kind==="in"&&t.got?.symbol===te?[{at:t.at,amount:t.got.amount}]:[]);async function Ge(e,t,n,o=!1){const a=bo(e),s=xe(e);if(!s&&a.length===0)return;const r=a.at(-1),i=!o&&s&&!(r&&r.at>s.at)?"trade":"now",d=i==="trade"?s.at:t,y=a.filter(P=>P.at<=d).at(-1)?.at;let l;const $=y===void 0?void 0:Rt(y,d);if($&&n){const P=e.filter(f=>f.at>$.from&&f.at<=$.to).reduce((f,I)=>f+(I.kind==="in"?uo:ho),0);l=await n($.from,$.to).then(f=>Math.max(0,f-P)).catch(()=>{})}return{about:i,hiding:Yt({at:d,cash:i==="trade"?mo(s):0},a,l)}}function fo(e){let t=[];const n=new Set;for(const o of e)if(o.kind==="trade"&&o.paid&&o.got){const a=pt(o)==="buy",[s,r]=a?[o.got,o.paid]:[o.paid,o.got];t=je(t,{side:a?"buy":"sell",symbol:s.symbol,amount:s.amount,cash:r.amount})}else o.kind==="in"&&o.got&&o.got.symbol!==te?n.add(o.got.symbol):o.kind==="out"&&o.paid&&o.paid.symbol!==te&&(t=je(t,{side:"sell",symbol:o.paid.symbol,amount:o.paid.amount,cash:0}));return t.filter(o=>!n.has(o.symbol)&&o.cost>0)}const vt=(e,t)=>Math.abs(e-t)<=Math.max(Math.abs(e),Math.abs(t))*1e-6;function yo(e,t,n,o){const a=new Map(fo(n).map(s=>[s.symbol,s]));return Object.entries(t).flatMap(([s,r])=>{if(s===te||!(r>0))return[];const i=e.find(P=>P.symbol===s),d=a.get(s),y=i?.amount??0,l=r>y&&!vt(r,y),$=l?(i?.cost??0)+(r-y)*(o(s)??0):(i?.cost??0)*Math.min(1,r/y);return[{symbol:s,amount:r,cost:d&&vt(d.amount,r)?d.cost:$,alerted:!l&&i?.alerted===!0,cheered:!l&&i?.cheered===!0}]})}const zt=6e4,go={going:10*6e4,unknown:30*6e4,done:30*6e4},wo={going:["lost"],unknown:["going"],done:["going","unknown","lost","failed"],failed:["going","unknown","lost"]},ko={going:"sent",unknown:"unknown",lost:"failed",failed:"failed",done:"filled",seen:"filled"},xt=(e,t)=>Math.abs(e-t)<=Math.max(Math.abs(e),Math.abs(t))*1e-4;function ot(e,t){return t.hash&&e.hash?t.hash===e.hash:e.at<t.at-zt||e.paid?.symbol!==t.paid?.symbol||e.got?.symbol!==t.got?.symbol?!1:!e.paid||!t.paid?xt(e.got?.amount??0,t.got?.amount??0):t.leaves?xt(e.paid.amount,t.leaves):e.paid.amount>=t.paid.amount*.9999&&e.paid.amount<=t.paid.amount*1.25}const Le=(e,t)=>({kind:e.paid?e.got?"trade":"out":"in",at:t?.at??e.at,paid:e.paid,got:t?.got??e.got,hash:t?.hash??e.hash,...e.open===void 0?{}:{open:e.open}}),Re=e=>_e([...e.trail??[],...(e.going??[]).filter(t=>t.state==="done").map(t=>Le(t))]),at=e=>{const[t,n]=e.side==="buy"?[te,e.symbol]:[e.symbol,te];return{id:e.id,order:e.id,at:e.createdAt,paid:{symbol:t,amount:Number(e.sellAmount)},got:{symbol:n,amount:Number(e.expected)}}};function $o({clock:e,countBuy:t,store:n}){const o=l=>l==="done"||l==="seen",a=l=>l===void 0||l==="lost"||l==="failed"?0:1;function s(l,$,P,f){$.paid&&$.got&&($.paid.symbol===te&&a(P)!==a(f)&&t(l,l,(a(P)-a(f))*$.paid.amount,$.at),o(P)!==o(f)&&n.count("trades",o(P)?1:-1)),$.state=P,$.since=e(),l.going?.includes($)||(l.going=[...l.going??[],$].slice(-20)),$.order&&n.updateOrder($.order,I=>{I.status=ko[P],$.hash&&(I.txHash=$.hash)})}function r(l,{state:$,...P}){const f=l.going?.find(z=>z.id===P.id);if(f&&!wo[$].includes(f.state))return;const I=Object.fromEntries(Object.entries(P).filter(([,z])=>z!==void 0)),q=Object.assign(f??{since:0,state:$},I);let Y;return n.update(l.id,z=>{const A=$==="failed"?void 0:z.going?.find(w=>w.unasked&&ot(Le(w),q));if(A){Object.assign(A,{id:q.id,order:q.order,paid:q.paid,open:q.open,unasked:void 0}),z.trail=z.trail?.map(w=>w.hash===A.hash?Le(A,w):w),f&&(z.going=z.going?.filter(w=>w!==f)),s(z,A,"seen","seen");return}q.hash&&z.trail?.some(w=>w.hash===q.hash)||(Y=f?.state??"new",s(z,q,$,f?.state))}),Y}function i(l,$){const P=f=>(f.state==="lost"?2:0)+(f.hash||f.leaves?0:1);return(l.going??[]).filter(f=>f.state!=="seen"&&f.state!=="failed"&&ot($,f)).sort((f,I)=>P(f)-P(I))[0]}function d(l,$,P){const f=P?.state,I=Object.assign(P??{id:$.hash??String($.at),at:$.at,paid:$.paid,got:$.got,unasked:!0},{since:0,state:f??"seen"});return n.update(l.id,q=>{I.hash=$.hash,s(q,I,"seen",f),q.trail=_e([...q.trail??[],Le(I,$)])}),f}function y(l){const $=(l.going??[]).flatMap(P=>{const f=go[P.state];return f!==void 0&&e()-P.since>f?[{g:P,from:P.state,minutes:f/6e4}]:[]});return $.length&&n.update(l.id,P=>$.forEach(({g:f,from:I})=>s(P,f,"lost",I))),$}return{hear:r,announced:i,see:d,giveUp:y}}const vo=15e3,xo=2*6e4,Ao=10*6e4;function So(e,{done:t},n){const{clock:o,coin:a,hasAccount:s,pricesOf:r,screen:i,store:d,toMenu:y,words:l}=e,$=(A,{symbol:w,amount:O})=>`${w===te?he(O):Te(O)} ${a(A,w).short}`;function P(A,w,O,L){const E=l(A);if(w.kind==="in")return w.got.symbol!==te?{text:E.arrivedCoin($(A,w.got)),buttons:[y(A)]}:{text:E.arrived(w.got.amount,A.cash,L),buttons:[[{text:E.b.buy,data:"buy",style:"success"}],[{text:E.b.waitCrowd,data:"wait"}]]};const x=i("");if(w.kind==="out")return O?{text:E.sentOut($(A,O.paid),O.open===!0),buttons:[y(A)]}:{text:E.leftUnasked($(A,w.paid)),buttons:x?[[{text:E.b.wallet,webApp:x,style:"primary"}]]:void 0};const C=pt(w);return C==="sell"&&w.got.symbol!==te?{text:E.swapped($(A,w.paid),$(A,w.got)),buttons:[y(A)]}:t(A,C,(C==="buy"?w.got:w.paid).symbol,(O??w).paid.amount,w.got.amount,{first:L,hash:w.hash,onChain:!0,elsewhere:!O})}function f(A,w){const O=l(A).step;return w.paid?w.got?w.paid.symbol===te?O.buying(a(A,w.got.symbol)):O.selling(a(A,w.paid.symbol)):O.sending($(A,w.paid)):O.adding($(A,w.got))}function I(A,w){const O=n.announced(A,w),L=o()-w.at;if(O)return{g:O,wait:O.state==="going"&&!O.order&&w.kind!=="in"&&L<vo};const E=d.openOrders(A.id).find(x=>w.at<x.expiresAt+Ao&&ot(w,at(x)));return E?{g:at(E)}:{wait:L<xo&&!(w.kind==="in"&&!d.awaits(A.id))}}function q(A,w){const O=po(A.trail??[],w),L=O.filter(E=>E.at<A.account.createdAt-zt);return L.length&&d.update(A.id,E=>E.trail=_e([...E.trail??[],...L])),O.filter(E=>!L.includes(E)).flatMap(E=>{const{g:x,wait:C}=I(A,E);if(C)return[];const g=Re(A),D=E.kind==="in"?!g.some(j=>j.kind==="in"):!xe(g),R=n.see(A,E,x);return R==="done"&&E.kind!=="in"?[]:[{...P(A,E,x,D),...x?.order&&!R?{replaces:x.order}:{}}]})}async function Y(A,w,O){const L=d.has(A)?d.user(A):void 0;if(!L||!s(L))return[];const E=L.account.payAddress,x=(W,k)=>W.positions.find(u=>u.symbol===k)?.amount??0,C=await r(Object.keys(w).filter(W=>W!==te&&w[W]>x(L,W)));if(!d.has(A))return[];const g=d.user(A);if(!s(g)||g.account.payAddress!==E)return[];const D=w[te]??0,R=yo(g.positions,w,O,W=>C[W]);(g.syncedAt===void 0||g.cash!==D||JSON.stringify(g.positions)!==JSON.stringify(R))&&d.update(A,W=>Object.assign(W,{cash:D,positions:R})),g.syncedAt=o();const j=l(g),_=q(g,O);for(const{g:W,from:k,minutes:u}of n.giveUp(g))k!=="done"&&_.push({text:j.lost(f(g,W),u),buttons:[[{text:j.b.balance,data:"bal"},{text:j.b.menu,data:"menu"}]]});return _}function z(A,w){if(!d.has(A))return[];const O=d.user(A);if(!s(O))return[];const L=w.toFixed(4);if(O.waitingTold===L)return[];if(d.update(A,C=>C.waitingTold=L),w<.01)return[];const E=l(O),x=i("?screen=deposit");return[{text:E.waiting(w),buttons:x?[[{text:E.b.moveIn,webApp:x,style:"success"}]]:void 0}]}return{onBalances:Y,onDepositWaiting:z}}const st=(e,t)=>Array.from({length:Math.ceil(e.length/t)},(n,o)=>e.slice(o*t,(o+1)*t)),Pe=(e,t)=>Promise.race([Promise.resolve(t).catch(()=>{}),new Promise(n=>void setTimeout(()=>n(void 0),e).unref?.())]),To=["PEPE","TSLAB","WBNB","NVDAB","FLOKI","XAUM","ETH","QQQB"],At=e=>String(e).padStart(2,"0"),_t=e=>e?`${e.every[0]}${(e.every==="week"?e.weekday:e.every==="month"?e.monthday:void 0)??""}-${At(e.hour)}${At(e.minute)}`:"";function St(e){const t=/^(?:(d)|(w)([0-6])|(m)([1-9]|1\d|2[0-8]))-([01]\d|2[0-3])([0-5]\d)$/.exec(e??"");if(!t)return;const n={hour:Number(t[6]),minute:Number(t[7])};return t[1]?{every:"day",...n}:t[2]?{every:"week",weekday:Number(t[3]),...n}:{every:"month",monthday:Number(t[5]),...n}}const Be=(e,t,n,o)=>`plan:s:${e}:${t??""}:${_t(n)}:${o}`;function Po(e){const{bookTag:t,chain:n,coin:o,lang:a,markOf:s,money:r,practising:i,priceOf:d,pricesOf:y,ready:l,spentToday:$,tokenOf:P,toMenu:f,words:I}=e;function q(x){const{b:C,list:g}=I(x),D=R=>et(n,R,a(x)).map(j=>`${j.emoji} ${ue(j).replace(/&/g,"&amp;")}`).join("  ");return{text:g(D("meme"),D("stock"),D("coin")),buttons:l(x)?[[{text:C.buy,data:"buy",style:"success"},{text:C.menu,data:"menu"}]]:[f(x)]}}function Y(x,C){const g=I(x),{purpose:D,shelf:R,spend:j,time:_}=C,W=s(i(x)),k=R==="meme"||R==="stock"||R==="coin",u=k?et(n,R,a(x)):To.filter(c=>P(c)).map(c=>o(x,c)),B=[["meme",g.b.memes],["stock",g.b.stocks],["coin",g.b.coins]],v=c=>D==="plan"?Be(c,j,_,W):D==="buy"&&j?`buy:a:${c}:${j}:${W}`:`${D}:c:${c}`,M=c=>`pick:${D}:${c}${j||_?`:${j??""}:${_t(_)}`:""}`;return{text:t(x,i(x))+(D==="buy"?g.pickCoin(j===void 0?void 0:Number(j)):D==="alert"?g.pickAlertCoin:g.pickPlanCoin),buttons:[...st(u.map(c=>({text:`${c.emoji} ${ue(c)}`,data:v(c.symbol)})),2),B.map(([c,p])=>({text:c===R?`• ${p}`:p,data:M(c)})),[k?{text:g.b.back,data:M("")}:{text:g.b.menu,data:D==="buy"?"menu":`${D}s`}]],asks:{purpose:D,...j&&{spend:j},..._&&{time:_}}}}function z(x,C){const{maxPerTrade:g,maxPerDay:D}=x.rules,R=r(x,C);return Math.min(R.cash,g??1/0,D===null?1/0:D-$(x,R))}async function A(x,C){const g=I(x),D=i(x),R=z(x,D),j=v=>v.filter(M=>M<=R),_=j(nt).length?j(nt):j([1,2,3]),W=r(x,D),{maxPerDay:k}=x.rules,u=_.length===0&&k!==null&&W.cash>=1,B=u?{text:g.b.limits,data:"rules"}:D?{text:g.b.topUp,data:"practice:top"}:{text:g.b.add,data:"dep"};return{text:t(x,D)+(u?g.dayUsedUp(o(x,C.symbol),k,$(x,W)):g.pickAmount(o(x,C.symbol),await d(C.symbol),W.cash)),buttons:[_.length?_.map(v=>({text:`${v} ${te}`,data:`buy:a:${C.symbol}:${v}:${s(D)}`})):[B],[{text:g.b.back,data:"pick:buy"},{text:g.b.alertMe,data:`alert:c:${C.symbol}`}]],asks:{purpose:"buy",token:C}}}async function w(x,C){const g=I(x),D=i(x),{positions:R}=r(x,D);if(R.length===0)return{text:t(x,D)+g.nothingToSell,buttons:[[{text:g.b.buy,data:"buy",style:"success"},{text:g.b.menu,data:"menu"}]]};const j=await y(R.map(k=>k.symbol)),_=k=>(j[k.symbol]??0)*k.amount,W=[...R].sort((k,u)=>_(u)-_(k)).map(k=>{const u=o(x,k.symbol);return[{text:`${u.emoji} ${ue(u)}  ${j[k.symbol]===void 0?Te(k.amount):`${he(_(k))} ${te}`}`,data:C?O(k.symbol,C,D):`sell:c:${k.symbol}`}]});return{text:t(x,D)+g.pickSell(C),buttons:[...W,f(x)],asks:{purpose:"sell",...C&&{fraction:C}}}}const O=(x,C,g)=>`sell:f:${x}:${Number((C*100).toFixed(4))}:${s(g)}`;async function L(x,C){const g=I(x),D=i(x),R=o(x,C.symbol),j=r(x,D).positions.find(W=>W.symbol===C.symbol);if(!j)return{text:t(x,D)+g.notHeld(R),buttons:[[{text:g.b.balance,data:"bal"},{text:g.b.menu,data:"menu"}]]};const _=await d(C.symbol);return{text:t(x,D)+g.pickShare(R,j.amount,_===void 0?void 0:j.amount*_),buttons:[[25,50,100].map(W=>({text:W===100?g.b.all:`${W}%`,data:O(C.symbol,W/100,D)})),[{text:g.b.back,data:"sell"}]],asks:{purpose:"sell",token:C}}}function E(x,C,g,D=!1){const R=I(x),j=i(x),_=o(x,C.token.symbol),[W,k]=C.kind==="buy"?[R.wish.buy(_,Number(C.spend)),`buy:a:${_.symbol}:${C.spend}:${s(j)}`]:C.kind==="sell"?[R.wish.sell(_,C.fraction),O(_.symbol,C.fraction,j)]:[R.planLine(_,Number(C.spend),R.when(C.time)),Be(_.symbol,C.spend,C.time,s(j))];return{text:t(x,j)+R.unsure(W)+(g.length?R.oddWords(g):"")+(D?R.readByClaude:""),buttons:[[{text:R.b.yes,data:k,style:"success"},{text:R.b.no,data:"drop"}]]}}return{list:q,pickCoin:Y,pickAmount:A,pickHolding:w,pickShare:L,confirm:E}}const V=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),ke="██████████",U=e=>`${he(e)} USDT`,G=e=>V(e.shelf==="stock"?`${e.name} (${e.symbol})`:e.short===e.name?e.short:`${e.name} (${e.short})`),ge=(e,t)=>`${Te(e)} ${V(t.short)}`,We=e=>String(e).padStart(2,"0"),Bo=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],Eo=["일요일","월요일","화요일","수요일","목요일","금요일","토요일"],Mo=e=>`${e}${e%10===1&&e!==11?"st":e%10===2&&e!==12?"nd":e%10===3&&e!==13?"rd":"th"}`;function rt(e,t,n){return new Intl.DateTimeFormat(n==="ko"?"ko-KR":"en-US",{timeZone:t,month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(e)}const No={b:{tryIt:"🧪 Try it with pretend money",openReal:"Open a real account",otherLang:"한국어",buy:"Buy",sell:"Sell",balance:"💰 Balance",eye:"👁️ Stranger view",alerts:"🔔 Price alerts",plans:"🗓️ Scheduled buys",add:"➕ Add money",out:"📤 Send out",limits:"⚙️ My limits",help:"Help",wallet:"📱 Open my wallet",menu:"← Menu",back:"← Back",practiceOn:"🧪 Practice",practiceOff:"Leave practice",topUp:"+100 pretend USDT",approve:"Approve",approveOnPhone:"Approve on my phone",cancel:"Cancel",again:"Ask for a new price",words:"📝 Write down my 24 words",moveIn:"➡️ Move it into my hidden account",openDeposit:"Open the deposit screen",copyAddress:"📋 Copy the address",openSend:"Open the send screen",seeEye:"👁️ See it as a stranger does",eyeOnPhone:"📱 See it on my phone",publicRecord:"🔎 Open the public record",sellAll:"Sell all",sellHalf:"Sell half",keep:"Keep it",skip:"Skip this time",stopPlan:"Stop this plan",alertMe:"🔔 Alert me instead",newAlert:"+ New alert",newPlan:"+ New scheduled buy",memes:"Memecoins",stocks:"Stocks",coins:"Coins",all:"All",tradeList:"What can I trade?",perTrade:"Per buy",perDay:"Per day",fall:"When it falls",rise:"When it rises",noLimit:"No limit",off:"Off",waitCrowd:"🔔 Tell me when it is a better moment",forget:"Delete everything",yes:"Yes, that is right",no:"No"},practiceTag:`🧪 <i>Practice</i>

`,start:e=>`<b>Everyone sees the trade. No one sees you.</b>

Ordinary trading bots put your wallet address on every trade. Anyone can look it up, follow it and copy you.

Here you trade inside AnomaPay on BNB Chain: memecoins, stocks like Tesla and NVIDIA, BNB, ETH and gold. The public record shows what was traded, not who did it.

I watch prices and speak first, but I cannot move your money. Only your phone can.`+(e?`

<i>This copy of the bot runs in practice mode only.</i>`:""),noAccount:"You have no account here yet. Open a real one, or try it with pretend money first.",practiceOn:e=>`🧪 <b>Practice is on</b>

You have ${he(e)} pretend USDT. Prices are real, the money is not, and nothing goes on the chain.

Tap a coin to buy it, or type <code>buy 10 PEPE</code>.`,practiceToppedUp:e=>`You now have ${he(e)} pretend USDT.`,practiceOff:"Practice is off. Your practice money stays where it is: send <code>practice</code> to go back.",accountOpen:`✅ <b>Step 1 of 3 done: your account is open</b>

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

Try <code>buy 10 PEPE</code>, <code>sell all PEPE</code> or <code>balance</code>.`,noToken:e=>`${e?`“${V(e)}” is not`:"That is not"} on AnomaPay’s list, so it cannot be traded there.`,notTradable:e=>`${V(e)} can be held and sent inside AnomaPay, but not traded there right now.`,cashToken:"USDT is the money you trade with. Which coin would you like to buy or sell?",noAmount:"How much? For example <code>buy 10 PEPE</code> spends 10 USDT, and <code>alert PEPE -10%</code> waits for a 10% fall.",oneAtATime:`One order at a time, please: one coin, bought with USDT or sold for USDT.

For example <code>sell all PEPE</code>, and when that is done <code>buy 20 Tesla</code>.`,onlyUsdt:"I count in USDT. One USDT is about one dollar, so <code>buy 10 PEPE</code> spends about 10 dollars.",onlyTimes:`I can ask you to buy one coin for a fixed amount, every day, every week or every month (from the 1st to the 28th). Nothing else runs on a schedule.

<code>buy 5 BNB every day at 9</code>
<code>buy 20 Tesla every Monday at 8pm</code>
<code>buy 50 gold every month on the 15th</code>`,alone:"I never trade by myself. I can tell you when a price is reached, and then you decide. Type for example <code>alert BNB above 1000</code>.",notAlone:"I never trade by myself. I tell you as soon as the price is there, and then you decide.",unsure:e=>`<b>Did I read that right?</b>

${e}`,wish:{buy:(e,t)=>`Buy ${G(e)} for ${U(t)}`,sell:(e,t)=>`Sell ${t>=1?"all":`${Number((t*100).toFixed(1))}%`} of your ${G(e)}`},oddWords:e=>`

What I do not know: ${e.slice(0,5).map(t=>`“${V(t.slice(0,30))}”`).join(", ")}`,readByClaude:`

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

Everything is paid in USDT on BNB Chain.`,pickCoin:e=>`<b>What would you like to buy${e===void 0?"":` for ${U(e)}`}?</b>`,pickAlertCoin:"🔔 <b>Which coin should I watch?</b>",pickAlertLine:(e,t)=>`${e.emoji} <b>${G(e)}</b>
Price now ${ae(t)} USDT

How far must it move before I tell you? Tap one, or type a price or a percentage.`,pickPlanCoin:"🗓️ <b>What would you like to buy regularly?</b>",pickPlanAmount:e=>`${e.emoji} <b>${G(e)}</b>

How much each time? Tap an amount, or type your own.`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${U(t)} of ${G(e)}</b>

How often should I ask? For another time, type for example <code>buy ${he(t)} ${V(e.short)} every Friday at 21:30</code>.`,pickAmount:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>
${t===void 0?"":`Price now ${ae(t)} USDT
`}You have ${U(n)}

How much would you like to spend? Tap an amount, or type your own. Round ones are common, so they stand out less.`,dayUsedUp:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>

You set a limit of ${U(t)} per day and have spent ${U(n)} today. You can buy again tomorrow, or change the limit.`,pickSell:e=>`<b>What would you like to sell${e===void 0?"":e>=1?" all of":` ${Number((e*100).toFixed(1))}% of`}?</b>`,nothingToSell:"You have nothing to sell yet.",pickShare:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>
You have ${ge(t,e)}${n===void 0?"":`, worth ${U(n)}`}

How much would you like to sell? Tap one, or type for example 30%.`,notHeld:e=>`You have no ${G(e)}.`,buyCard:(e,t,n,o,a)=>`<b>Buy ${G(e)} with ${U(t)}</b>

${e.emoji} about ${ge(n,e)}
Price ${ae(o)} USDT

Nothing is bought until you approve${a?" on your phone":""}. You have 3 minutes, and the price is looked up again at that moment.`,sellCard:(e,t,n,o,a,s)=>`<b>Sell ${ge(t,e)}</b>${n>=1?" (all of it)":` (${Math.round(n*100)}% of it)`}

💵 about ${U(o)}${a===void 0?"":`
That is ${fe(a)} against what you paid`}

Nothing is sold until you approve${s?" on your phone":""}. You have 3 minutes, and the price is looked up again at that moment.`,noPrice:e=>`I could not get a price for ${G(e)} just now. Please try again in a moment.`,refusedMoney:(e,t)=>`You have ${U(e)} to spend, and this order needs ${U(t)}. No order was made.`,refusedTrade:(e,t)=>`You set a limit of ${U(e)} per buy, and this order is ${U(t)}. No order was made.`,refusedDay:(e,t,n)=>`You set a limit of ${U(e)} per day. You have spent ${U(t)} today, and this order would make it ${U(n)}. No order was made.`,orderGone:"I cannot find that order.",orderClosed:"That order is already closed.",orderExpired:"The 3 minutes are over and the price may have moved. Ask for a new one.",orderChanged:"Your balance or your limits changed after I showed this order, so it was not made.",approveOnPhone:"Real orders are approved on your phone: press the button under the order.",cancelled:"Cancelled. Nothing was traded.",sent:(e,t)=>`📨 <b>Your order to ${t} ${G(e)} is on its way</b>

AnomaPay is making the proof that hides who traded. That takes about a minute.

You can close the phone screen. I will tell you here when it is done.`,unknownOutcome:e=>`⏳ <b>AnomaPay took your ${G(e)} order, but I cannot see how it ended yet</b>

Please do not order it again now, or it may happen twice. I will tell you here as soon as it shows on the chain.`,failed:e=>`⚠️ <b>The order did not go through</b>

${V(e)}

Send <code>balance</code> in a moment to see what the chain says you have.`,step:{buying:e=>`Buying ${G(e)}`,selling:e=>`Selling ${G(e)}`,sending:e=>`Sending ${V(e)}`,adding:e=>`Moving ${V(e)} into your hidden account`},lost:(e,t)=>`⚠️ <b>${e}: nothing of it on the chain after ${t} minutes</b>

I treat it as not done and have stopped waiting. Send <code>balance</code> to see what the chain says you have.`,bought:(e,t,n)=>`✅ <b>You bought ${ge(t,e)}</b> for ${U(n)}`,sold:(e,t,n)=>`✅ <b>You sold ${ge(t,e)}</b> for ${U(n)}`,cashLeft:e=>`
You have ${U(e)} left`,soonInBalance:`
Your balance follows as soon as the chain shows it, usually within a minute.`,elsewhere:e=>`${e==="buy"?", fee included":". The fee is part of what you gave"}.

This was done with your account but not through me, for example on another device.`,record:(e,t,n)=>`

👁️ ${t?"In a real trade, this is all everyone else would see":"This is all everyone else sees"}:
<blockquote>Paid  ${V(e.paid)}
Got  ${V(e.got)}
Trader  ${ke}</blockquote>`+(n?`
With an ordinary trading bot, your wallet address would stand where the black bar is.`:""),swapped:(e,t)=>`🔁 <b>${V(e)} became ${V(t)}</b>

This was done with your account but not through me, for example on another device.`,arrived:(e,t,n)=>`💵 <b>${U(e)} is in your hidden account</b>

You can use ${U(t)}.`+(n?`

<b>Step 3 of 3.</b> Make a first small trade, for example <code>buy 5 PEPE</code>.`:"")+`

👁️ A stranger can see that this money came in, but not what you do with it. If you trade right away, the two are easy to connect. Later, when others have traded too, it is harder.`,arrivedCoin:e=>`📥 <b>${V(e)} came into your hidden account</b>

To tell you about gain and loss, I count it as bought at the price of this moment.`,sentOut:(e,t)=>`✅ <b>${V(e)} has been sent</b>

👁️ ${t?"A stranger can see the amount and the address it went to, but not that it came from you.":"A stranger cannot see who paid whom."}`,leftUnasked:e=>`⚠️ <b>${V(e)} left your hidden account</b>

Your phone did not tell me about it. If you sent it yourself, all is well. If not, somebody else has your 24 words: open a new account in the wallet’s settings and send the rest there at once.`,waiting:e=>`📥 <b>${U(e)} has arrived at your deposit address</b>

It is still at an ordinary address that everyone can see. One tap moves it into your hidden account. Only your phone can sign that.`,deposit:e=>`➕ <b>Add money</b>

1. Send USDT on <b>BNB Chain (BEP20)</b> to this address, from an exchange or any wallet:
<code>${V(e)}</code>
2. I tell you here when it arrives.
3. One tap on your phone moves it into the hidden account.

The address is an ordinary one, so a stranger can see what arrives there. After step 3 nobody can see what you do with it.`,depositPractice:"In practice you get pretend money instead of making a deposit. In a real account, this is where your deposit address would be.",withdraw:`📤 <b>Send money out</b>

This happens on your phone, because only your phone can sign.

• To an ordinary address (0x…), a stranger can see the amount and that address.
• To another AnomaPay account, a stranger cannot see who paid whom.

Tip: do not send it back to the wallet you paid in from. That ties the two ends together.`,withdrawPractice:`📤 <b>Send money out</b>

Sending happens on the phone screen. With pretend money nothing leaves, but you can see what a stranger would see: the amount and the address if you send to an ordinary address, and nothing about you if you send to another AnomaPay account.`,balanceUnread:"I have not been able to read your balance yet. Please send <code>balance</code> again in a moment.",balance:(e,t,n)=>`💰 <b>${U(e)}</b>  only you see this

${t.join(`
`)}

👁️ A stranger sees: ${ke}${n?`

<i>Read ${n} minutes ago</i>`:""}`,cashLine:e=>`💵 USDT  ${he(e)}`,holding:(e,t,n,o)=>`${e.emoji} ${V(ue(e))}  ${ge(t,e)}${n===void 0?"  (no price right now)":`, ${U(n)}${o===void 0?"":`, ${fe(o)}`}`}`,eye:{head:`👁️ <b>You, as a stranger sees you</b>

Balance  ${ke}
Coins  ${ke}
Name  ${ke}`,canFind:`

<b>What a stranger can find</b>`,nothing:`

There is nothing about you on the chain yet.`,in:(e,t)=>`
• ${e}: an address put ${V(t)} into AnomaPay`,out:(e,t)=>`
• ${e}: AnomaPay paid ${V(t)} out to an address`,trade:(e,t)=>`
• ${e}: someone swapped ${V(t.paid)} for ${V(t.got)}. No name.`,practice:`

Practice never reaches the chain, so there is nothing to find. <b>If this had been real money, a stranger could find:</b>`,checked:e=>e?`

🔎 I read your last trade from a public node, and your deposit address does stand in it.`:`

🔎 I read your last trade from a public node and searched all of it for your deposit address. It is not there.`,ask:e=>e==="trade"?`

<b>Could they put the money and the trade together?</b>
`:`

<b>If you traded right now, could they put the two together?</b>
`,level:{easy:"Easily. ",possible:"With some luck. ",hard:"Hardly. "},why:(e,t)=>{const n=Math.max(1,e.minutes??0),o=n<90?`${n} minute${n>1?"s":""}`:`${Math.round(n/60)} hours`,a=t==="trade";switch(e.why){case"nobody-else":return a?`The trade came ${o} after the money went in, and almost nobody else used AnomaPay in between.`:`The money went in ${o} ago, and almost nobody else has used AnomaPay since.`;case"minutes-after":return a?`The trade came only ${o} after the money went in.`:`The money went in only ${o} ago.`;case"same-amount":return"The trade was about as large as the deposit, and that is a hint.";case"few-others":return e.others===void 0?"I could not count how many others were active in between.":`Other people added only ${e.others} hidden records ${a?"in between":"since the money went in"}.`;case"mixed-in":return`Other people added ${e.others} hidden records ${a?"in between":"since the money went in"}, and any of them could be the trader.`;case"no-deposit":return"I have not seen money come in, so I cannot compare."}},better:`

To hide better: wait a while after a deposit, use round amounts, and never send money back to the wallet it came from.`,crowd:(e,t)=>`

Hidden records in AnomaPay on BNB Chain: ${e.toLocaleString("en-US")}, ${t} of them from the last 24 hours.`,rule:`
<i>This is a rule of thumb, not a proof.</i>`},waitCrowdSet:e=>`🔔 I will tell you once enough other people have used AnomaPay since your money went in.${e===void 0?"":` In the last 24 hours they added ${e} hidden records, and I wait for 20, so this can take a while.`}`,goodMoment:e=>`👁️ <b>A better moment to trade</b>

Since your money went in, other people have added ${e} hidden records to AnomaPay. A trade now is harder to connect with you.`,stop:(e,t,n,o,a)=>`📉 <b>${G(e)} is down ${fe(t).slice(1)} since you bought it</b>

You paid ${U(n)}, now it is worth ${U(o)}. Your line is −${a}%.

Sell? Nothing is sold until you approve.`,profit:(e,t,n,o,a)=>`📈 <b>${G(e)} is up ${fe(t).slice(1)} since you bought it</b>

You paid ${U(n)}, now it is worth ${U(o)}. Your line is +${a}%.

Take the profit? Nothing is sold until you approve.`,kept:e=>`${G(e)} stays. I will stay quiet about this line until the price has come halfway back, or you buy more.`,alerts:e=>`🔔 <b>Price alerts</b>

${e.length?`${e.join(`
`)}

Tap a number to delete it.`:"None yet."}

To add one, type <code>alert BNB above 1000</code> or <code>alert PEPE -10%</code>.`,alertLine:(e,t,n)=>`${e.emoji} ${V(ue(e))} ${t} ${ae(n)} USDT`,alertSet:(e,t,n)=>`🔔 I will tell you when it happens:
${e}

Now ${ae(t)} USDT, so that is ${fe(n)} away.`,alertPassed:(e,t)=>`${G(e)} is already there: ${ae(t)} USDT.`,alertFar:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>

${ae(t)} USDT is far away from the price now, ${ae(n)} USDT. Is that the price you mean?`,alertHit:(e,t,n,o)=>`🔔 <b>${G(e)} reached ${ae(t)} USDT</b>

Now ${ae(n)} USDT, ${fe(o)} since you set this alert.

Nothing was traded.`,tooManyAlerts:"I keep up to 20 alerts. Please delete one first.",when:e=>{const t=`${We(e.hour)}:${We(e.minute)}`;return e.every==="day"?`every day at ${t}`:e.every==="week"?`every ${Bo[e.weekday??1]} at ${t}`:`every month on the ${Mo(e.monthday??1)} at ${t}`},plans:e=>`🗓️ <b>Scheduled buys</b>

${e.length?`${e.join(`
`)}

Tap a number to stop it.`:"None yet."}

To add one, type <code>buy 5 BNB every day at 9</code> or <code>buy 20 Tesla every Monday at 8pm</code>.

I only ask. Every buy still needs your approval.`,planLine:(e,t,n)=>`${e.emoji} ${U(t)} of ${V(ue(e))}, ${n}`,planSet:(e,t,n)=>`🗓️ I will ask you, and only ask:
${e}

First time: ${t} (${V(n)}). Every buy still needs your approval.`,planDue:(e,t,n,o)=>`🗓️ <b>Time for your scheduled buy</b>

${e.emoji} ${U(t)} of ${G(e)}, ${n}${o===void 0?"":`
Price now ${ae(o)} USDT`}

Nothing is bought until you approve.`,planMissed:(e,t)=>`🗓️ <b>A scheduled buy was missed</b>

${e}

I could not ask you on ${t}. I will ask again next time.`,planSkipped:"Skipped. I will ask again next time.",planStopped:"Stopped. I will not ask for this one again.",tooManyPlans:"I keep up to 10 scheduled buys. Please stop one first.",limit:e=>e===null?"no limit":U(e),rules:e=>`⚙️ <b>My limits</b>

Most per buy: ${e.trade}
Most per day: ${e.day}
Tell me when a coin falls: ${e.fall}
Tell me when a coin rises: ${e.rise}

I refuse orders above your limits. Tap one to change it.`,offWord:"off",ruleAsk:{maxPerTrade:"What is the most one buy may spend? (USDT)",maxPerDay:"What is the most all buys of one day may spend? (USDT)",stopLossPct:"How far may a coin fall below what you paid before I tell you?",takeProfitPct:"How far must a coin rise above what you paid before I tell you?"},ruleSet:`Changed.

`,forgetAsk:`<b>Delete everything I know about you?</b>

That is the see-only keys of your account, your limits, alerts, scheduled buys and orders, and the list of your trades. After that I can no longer read your balance or warn you.

Your money is not touched. It stays in your account, and the key to it is on your phone. This chat itself is kept by Telegram, so delete it there if you want it gone.`,forgotten:`<b>Done. I know nothing about you any more.</b>

Your account and your money are still in your wallet. If you want me to watch over it again, open the wallet and switch that on in the settings.`,notWatching:`<b>I no longer watch your account</b>

I deleted its see-only keys, so I can neither read your balance nor warn you. You can switch it on again in the wallet’s settings.`,profile:{short:"Trade on BNB Chain without being watched. The record shows the trade, not you. Unofficial, open source.",about:`Everyone sees the trade. No one sees you.

• Trades run inside AnomaPay, so the chain never names you
• The key that moves money stays on your phone. The bot can only look
• It speaks first: price alerts, scheduled buys, stop and profit lines
• Try everything with pretend money

Independent open-source project, not made by Anoma, AnomaPay or Binance.`,commands:{start:"Menu",buy:"Buy",sell:"Sell",balance:"What I have",stranger:"How a stranger sees me",alerts:"Price alerts",plans:"Scheduled buys",limits:"My limits",practice:"Practice with pretend money",language:"English / 한국어",help:"What you can type",forget:"Delete what the bot knows about me"},menuButton:"Wallet"}},Oo={b:{tryIt:"🧪 가짜 돈으로 해 보기",openReal:"진짜 계좌 만들기",otherLang:"English",buy:"사기",sell:"팔기",balance:"💰 잔고",eye:"👁️ 남의 눈으로 보기",alerts:"🔔 가격 알림",plans:"🗓️ 예약 매수",add:"➕ 입금",out:"📤 보내기",limits:"⚙️ 내 한도",help:"도움말",wallet:"📱 내 지갑 열기",menu:"← 메뉴",back:"← 뒤로",practiceOn:"🧪 연습",practiceOff:"연습 끝내기",topUp:"가짜 돈 100 USDT 더",approve:"승인",approveOnPhone:"폰에서 승인하기",cancel:"취소",again:"새 가격 받기",words:"📝 24개 단어 적어 두기",moveIn:"➡️ 숨은 계좌로 옮기기",openDeposit:"입금 화면 열기",copyAddress:"📋 주소 복사",openSend:"보내기 화면 열기",seeEye:"👁️ 남의 눈으로 보기",eyeOnPhone:"📱 폰 화면으로 보기",publicRecord:"🔎 공개 기록 열기",sellAll:"전부 팔기",sellHalf:"절반 팔기",keep:"그냥 두기",skip:"이번은 건너뛰기",stopPlan:"예약 끝내기",alertMe:"🔔 사지 말고 알림만",newAlert:"+ 알림 추가",newPlan:"+ 예약 추가",memes:"밈코인",stocks:"주식",coins:"코인",all:"전부",tradeList:"살 수 있는 것 보기",perTrade:"한 번에",perDay:"하루에",fall:"내릴 때",rise:"오를 때",noLimit:"제한 없음",off:"끄기",waitCrowd:"🔔 더 좋은 때 알려 주기",forget:"모두 지우기",yes:"네, 맞습니다",no:"아니요"},practiceTag:`🧪 <i>연습</i>

`,start:e=>`<b>거래는 보여도, 당신은 안 보입니다.</b>

보통 거래 봇은 거래마다 내 지갑 주소를 남깁니다. 그 주소만 알면 누구나 내 거래를 찾아보고 따라 살 수 있습니다.

여기서는 BNB Chain의 AnomaPay 안에서 사고팝니다. 밈코인, 테슬라·엔비디아 같은 주식, BNB, ETH, 금까지 됩니다. 공개 기록에는 무엇을 거래했는지만 남고, 누가 했는지는 남지 않습니다.

저는 가격을 지켜보다가 먼저 말을 걸지만, 돈은 못 움직입니다. 돈은 내 폰에서만 움직입니다.`+(e?`

<i>지금 이 봇은 연습 모드로만 돌고 있습니다.</i>`:""),noAccount:"아직 계좌가 없습니다. 진짜 계좌를 만들거나, 가짜 돈으로 먼저 해 보세요.",practiceOn:e=>`🧪 <b>연습을 시작합니다</b>

가짜 돈 ${he(e)} USDT가 있습니다. 가격은 진짜이고 돈은 가짜입니다. 체인에는 아무것도 올라가지 않습니다.

코인을 누르면 살 수 있습니다. <code>페페 10달러 사</code>라고 보내도 됩니다.`,practiceToppedUp:e=>`가짜 돈이 ${he(e)} USDT가 됐습니다.`,practiceOff:"연습을 끝냈습니다. 연습 돈은 그대로 두었습니다. <code>연습</code>이라고 보내면 돌아갑니다.",accountOpen:`✅ <b>3단계 중 1단계 끝: 계좌가 생겼습니다</b>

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

<code>페페 10달러 사</code>, <code>페페 전부 팔아</code>, <code>잔고</code>처럼 보내 보세요.`,noToken:e=>`${e?`“${V(e)}”: `:""}AnomaPay 목록에 없어서 거래할 수 없습니다.`,notTradable:e=>`${V(e)}: AnomaPay 안에 두거나 보낼 수는 있지만, 지금은 거래할 수 없습니다.`,cashToken:"USDT는 거래할 때 쓰는 돈입니다. 어떤 코인을 사거나 팔까요?",noAmount:"얼마나 할까요? <code>페페 10달러 사</code>는 10 USDT어치를 사고, <code>페페 10% 내리면 알려줘</code>는 10% 내리기를 기다립니다.",oneAtATime:`주문은 한 번에 하나씩만 받습니다. 코인 하나를 USDT로 사거나, 팔아서 USDT로 받습니다.

예: <code>페페 전부 팔아</code>, 끝나면 <code>테슬라 20달러 사</code>`,onlyUsdt:"저는 USDT로 셉니다. 1 USDT는 약 1달러라서, <code>페페 10달러 사</code>는 10달러쯤 쓰는 주문입니다.",onlyTimes:`코인 하나를 정한 금액만큼 매일, 매주, 매달(1일~28일) 사시겠냐고 물어봐 드릴 수 있습니다. 그 밖의 예약은 없습니다.

<code>매일 9시 비앤비 5달러 사줘</code>
<code>매주 월요일 저녁 8시 테슬라 20달러 사줘</code>
<code>매달 15일 금 50달러 사줘</code>`,alone:"저는 혼자서 사고팔지 않습니다. 가격이 되면 알려 드릴 수는 있습니다. 그때 직접 정하시면 됩니다. 예: <code>비앤비 1000 넘으면 알려줘</code>",notAlone:"저는 혼자서 사고팔지 않습니다. 그 가격이 되면 바로 알려 드리겠습니다. 살지 팔지는 그때 직접 정하시면 됩니다.",unsure:e=>`<b>이렇게 읽은 것이 맞나요?</b>

${e}`,wish:{buy:(e,t)=>`${G(e)} ${U(t)}어치 사기`,sell:(e,t)=>`${G(e)} ${t>=1?"전부":`${Number((t*100).toFixed(1))}%`} 팔기`},oddWords:e=>`

모르는 말: ${e.slice(0,5).map(t=>`“${V(t.slice(0,30))}”`).join(", ")}`,readByClaude:`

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

값은 모두 BNB Chain의 USDT로 치릅니다.`,pickCoin:e=>`<b>${e===void 0?"":`${U(e)}로 `}무엇을 살까요?</b>`,pickAlertCoin:"🔔 <b>어떤 코인을 지켜볼까요?</b>",pickAlertLine:(e,t)=>`${e.emoji} <b>${G(e)}</b>
지금 가격 ${ae(t)} USDT

얼마나 움직이면 알려 드릴까요? 하나를 누르거나, 가격이나 %를 적어 주세요.`,pickPlanCoin:"🗓️ <b>무엇을 정기적으로 살까요?</b>",pickPlanAmount:e=>`${e.emoji} <b>${G(e)}</b>

한 번에 얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요.`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${G(e)} ${U(t)}어치</b>

얼마나 자주 물어볼까요? 다른 시간은 <code>매주 금요일 밤 9시 ${V(ue(e))} ${he(t)}달러 사줘</code>처럼 보내면 됩니다.`,pickAmount:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>
${t===void 0?"":`지금 가격 ${ae(t)} USDT
`}가진 돈 ${U(n)}

얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요. 딱 떨어지는 금액은 남들도 많이 써서 덜 눈에 띕니다.`,dayUsedUp:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>

하루에 ${U(t)}까지만 사도록 정해 두셨고, 오늘 ${U(n)}를 썼습니다. 내일 다시 살 수 있고, 한도를 바꿔도 됩니다.`,pickSell:e=>`<b>무엇을 ${e===void 0?"":e>=1?"전부 ":`${Number((e*100).toFixed(1))}% `}팔까요?</b>`,nothingToSell:"아직 팔 것이 없습니다.",pickShare:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>
가진 양 ${ge(t,e)}${n===void 0?"":`, 지금 ${U(n)}`}

얼마나 팔까요? 하나를 누르거나, 30%처럼 적어 주세요.`,notHeld:e=>`${G(e)}: 가지고 있지 않습니다.`,buyCard:(e,t,n,o,a)=>`<b>${U(t)}로 ${G(e)} 사기</b>

${e.emoji} 약 ${ge(n,e)}
가격 ${ae(o)} USDT

${a?"폰에서 ":""}승인해야 삽니다. 3분 안에 승인하면 되고, 가격은 그때 다시 확인합니다.`,sellCard:(e,t,n,o,a,s)=>`<b>${ge(t,e)} 팔기</b>${n>=1?" (전부)":` (가진 것의 ${Math.round(n*100)}%)`}

💵 약 ${U(o)}${a===void 0?"":`
산 값보다 ${fe(a)}`}

${s?"폰에서 ":""}승인해야 팝니다. 3분 안에 승인하면 되고, 가격은 그때 다시 확인합니다.`,noPrice:e=>`${G(e)} 가격을 지금 가져오지 못했습니다. 잠시 뒤 다시 해 주세요.`,refusedMoney:(e,t)=>`쓸 수 있는 돈은 ${U(e)}인데 이 주문은 ${U(t)}입니다. 주문을 넣지 않았습니다.`,refusedTrade:(e,t)=>`한 번에 ${U(e)}까지만 사도록 정해 두셨는데 이 주문은 ${U(t)}입니다. 주문을 넣지 않았습니다.`,refusedDay:(e,t,n)=>`하루에 ${U(e)}까지만 사도록 정해 두셨습니다. 오늘 이미 ${U(t)}를 썼고, 이 주문까지 하면 ${U(n)}가 됩니다. 주문을 넣지 않았습니다.`,orderGone:"그 주문을 찾지 못했습니다.",orderClosed:"이미 끝난 주문입니다.",orderExpired:"3분이 지나 가격이 바뀌었을 수 있습니다. 새 가격을 받으세요.",orderChanged:"주문을 보여 드린 뒤에 잔고나 한도가 바뀌어서 이 주문은 넣지 않았습니다.",approveOnPhone:"진짜 주문은 폰에서 승인합니다. 주문 아래 버튼을 눌러 주세요.",cancelled:"취소했습니다. 아무것도 거래하지 않았습니다.",sent:(e,t)=>`📨 <b>${G(e)} ${t==="buy"?"사는":"파는"} 주문을 보냈습니다</b>

지금 AnomaPay가 누가 거래했는지 가리는 증명을 만들고 있습니다. 1분쯤 걸립니다.

폰 화면은 닫아도 됩니다. 끝나면 여기로 알려 드립니다.`,unknownOutcome:e=>`⏳ <b>AnomaPay가 ${G(e)} 주문을 받았는데, 어떻게 끝났는지 아직 안 보입니다</b>

지금 다시 주문하지 마세요. 같은 거래가 두 번 될 수 있습니다. 체인에 나타나는 대로 여기로 알려 드립니다.`,failed:e=>`⚠️ <b>주문이 끝까지 가지 못했습니다</b>

${V(e)}

잠시 뒤 <code>잔고</code>라고 보내면 체인에 실제로 있는 값을 보여 드립니다.`,step:{buying:e=>`${G(e)} 사기`,selling:e=>`${G(e)} 팔기`,sending:e=>`${V(e)} 보내기`,adding:e=>`숨은 계좌로 ${V(e)} 옮기기`},lost:(e,t)=>`⚠️ <b>${e}: ${t}분이 지나도 체인에 나타나지 않았습니다</b>

되지 않은 것으로 보고 더 기다리지 않습니다. <code>잔고</code>라고 보내면 체인에 실제로 있는 값을 보여 드립니다.`,bought:(e,t,n)=>`✅ <b>${ge(t,e)} 샀습니다</b>
쓴 돈 ${U(n)}`,sold:(e,t,n)=>`✅ <b>${ge(t,e)} 팔았습니다</b>
받은 돈 ${U(n)}`,cashLeft:e=>`, 남은 돈 ${U(e)}`,soonInBalance:`
잔고에는 체인에서 확인되는 대로 반영됩니다. 보통 1분 안입니다.`,elsewhere:e=>`${e==="buy"?" (수수료 포함)":`
판 양에는 수수료가 들어 있습니다.`}

이 봇을 거치지 않고 내 계좌로 한 거래입니다. 예를 들면 다른 기기에서 한 것입니다.`,record:(e,t,n)=>`

👁️ ${t?"진짜 거래였다면 남들에게는 이것만 보입니다":"남들에게는 이것만 보입니다"}
<blockquote>낸 것  ${V(e.paid)}
받은 것  ${V(e.got)}
거래한 사람  ${ke}</blockquote>`+(n?`
보통 거래 봇이었다면 검은 줄 자리에 내 지갑 주소가 적혔을 것입니다.`:""),swapped:(e,t)=>`🔁 <b>${V(e)} → ${V(t)}</b>

이 봇을 거치지 않고 내 계좌에서 바꾼 것입니다. 예를 들면 다른 기기에서 한 것입니다.`,arrived:(e,t,n)=>`💵 <b>숨은 계좌에 ${U(e)}가 들어왔습니다</b>

쓸 수 있는 돈은 ${U(t)}입니다.`+(n?`

<b>3단계 중 3단계.</b> 작은 거래를 한 번 해 보세요. 예: <code>페페 5달러 사</code>`:"")+`

👁️ 이 돈이 들어온 것은 남도 볼 수 있지만, 이 돈으로 무엇을 하는지는 못 봅니다. 다만 지금 바로 거래하면 둘을 짝짓기 쉽습니다. 남들도 거래한 뒤라면 어려워집니다.`,arrivedCoin:e=>`📥 <b>숨은 계좌에 들어왔습니다: ${V(e)}</b>

손익을 알려 드릴 때는 지금 가격에 산 것으로 셉니다.`,sentOut:(e,t)=>`✅ <b>${V(e)} 보냈습니다</b>

👁️ ${t?"금액과 받은 주소는 남에게 보이지만, 누가 보냈는지는 보이지 않습니다.":"누가 누구에게 보냈는지 남에게 보이지 않습니다."}`,leftUnasked:e=>`⚠️ <b>숨은 계좌에서 나갔습니다: ${V(e)}</b>

폰에서 알려 온 적이 없는 돈입니다. 직접 보냈다면 괜찮습니다. 아니라면 다른 사람이 내 24개 단어를 가지고 있는 것입니다. 지갑 설정에서 새 계좌를 만들고 남은 돈을 바로 그리로 보내세요.`,waiting:e=>`📥 <b>입금 주소에 ${U(e)}가 도착했습니다</b>

아직은 누구나 볼 수 있는 보통 주소에 있습니다. 한 번만 더 누르면 숨은 계좌로 옮겨집니다. 이 서명은 폰에서만 할 수 있습니다.`,deposit:e=>`➕ <b>입금</b>

1. 거래소나 지갑에서 USDT를 <b>BNB Chain(BEP20)</b>으로 이 주소에 보내세요.
<code>${V(e)}</code>
2. 도착하면 여기로 알려 드립니다.
3. 폰에서 한 번 누르면 숨은 계좌로 옮겨집니다.

이 주소는 보통 주소라서 무엇이 들어왔는지 남도 봅니다. 3번을 마치면 그 돈으로 무엇을 하는지는 아무도 못 봅니다.`,depositPractice:"연습에서는 입금 대신 가짜 돈을 받습니다. 진짜 계좌라면 이 자리에 입금 주소가 나옵니다.",withdraw:`📤 <b>보내기</b>

서명은 폰에서만 할 수 있어서 폰 화면에서 합니다.

• 보통 주소(0x…)로 보내면 금액과 그 주소가 남에게 보입니다.
• 다른 AnomaPay 계좌로 보내면 누가 누구에게 보냈는지 보이지 않습니다.

팁: 돈을 넣었던 그 지갑으로 되돌려 보내지 마세요. 처음과 끝이 이어져 버립니다.`,withdrawPractice:`📤 <b>보내기</b>

보내기는 폰 화면에서 합니다. 가짜 돈은 실제로 나가지 않지만, 남에게 무엇이 보이는지는 그대로 볼 수 있습니다. 보통 주소로 보내면 금액과 주소가 보이고, 다른 AnomaPay 계좌로 보내면 아무것도 보이지 않습니다.`,balanceUnread:"아직 잔고를 읽지 못했습니다. 잠시 뒤 <code>잔고</code>라고 다시 보내 주세요.",balance:(e,t,n)=>`💰 <b>${U(e)}</b>  나만 보는 숫자

${t.join(`
`)}

👁️ 남에게 보이는 것: ${ke}${n?`

<i>${n}분 전에 읽은 값입니다</i>`:""}`,cashLine:e=>`💵 USDT  ${he(e)}`,holding:(e,t,n,o)=>`${e.emoji} ${V(ue(e))}  ${ge(t,e)}${n===void 0?"  (지금 가격 없음)":`, ${U(n)}${o===void 0?"":`, ${fe(o)}`}`}`,eye:{head:`👁️ <b>남의 눈으로 본 나</b>

잔고  ${ke}
가진 코인  ${ke}
이름  ${ke}`,canFind:`

<b>남이 찾아낼 수 있는 것</b>`,nothing:`

아직 체인에 나에 대한 것은 아무것도 없습니다.`,in:(e,t)=>`
• ${e}: 어떤 주소가 AnomaPay에 ${V(t)} 넣음`,out:(e,t)=>`
• ${e}: AnomaPay에서 어떤 주소로 ${V(t)} 나감`,trade:(e,t)=>`
• ${e}: 누군가 ${V(t.paid)} → ${V(t.got)} 교환. 이름 없음.`,practice:`

연습은 체인에 올라가지 않으니 찾을 것이 없습니다. <b>진짜 돈이었다면 남이 찾아낼 수 있는 것:</b>`,checked:e=>e?`

🔎 마지막 거래의 공개 기록을 읽어 봤더니 내 입금 주소가 들어 있습니다.`:`

🔎 마지막 거래의 공개 기록을 통째로 읽고 내 입금 주소를 찾아봤습니다. 어디에도 없습니다.`,ask:e=>e==="trade"?`

<b>들어온 돈과 거래를 짝지을 수 있을까요?</b>
`:`

<b>지금 바로 거래하면 둘을 짝지을 수 있을까요?</b>
`,level:{easy:"쉽습니다. ",possible:"운이 좋으면 할 수 있습니다. ",hard:"어렵습니다. "},why:(e,t)=>{const n=Math.max(1,e.minutes??0),o=n<90?`${n}분`:`${Math.round(n/60)}시간`,a=t==="trade";switch(e.why){case"nobody-else":return a?`돈이 들어가고 ${o} 뒤에 거래가 있었는데, 그사이 AnomaPay를 쓴 다른 사람이 거의 없습니다.`:`돈이 들어간 지 ${o} 됐고, 그 뒤로 AnomaPay를 쓴 다른 사람이 거의 없습니다.`;case"minutes-after":return a?`돈이 들어가고 겨우 ${o} 뒤에 거래가 있었습니다.`:`돈이 들어간 지 겨우 ${o} 됐습니다.`;case"same-amount":return"거래 금액이 들어온 금액과 거의 같아서 단서가 됩니다.";case"few-others":return e.others===void 0?"그사이 다른 사람이 얼마나 썼는지 세지 못했습니다.":`${a?"그사이":"돈이 들어간 뒤로"} 다른 사람들이 남긴 숨은 기록이 ${e.others}개뿐입니다.`;case"mixed-in":return`${a?"그사이":"돈이 들어간 뒤로"} 다른 사람들이 숨은 기록을 ${e.others}개 남겼고, 그중 누구든 거래한 사람일 수 있습니다.`;case"no-deposit":return"들어온 돈을 본 적이 없어서 비교할 수 없습니다."}},better:`

더 잘 숨으려면: 입금하고 시간을 두고, 딱 떨어지는 금액을 쓰고, 돈이 온 지갑으로는 되돌려 보내지 마세요.`,crowd:(e,t)=>`

BNB Chain의 AnomaPay에 있는 숨은 기록: ${e.toLocaleString("en-US")}개, 그중 최근 24시간에 ${t}개.`,rule:`
<i>어림셈이지 증명은 아닙니다.</i>`},waitCrowdSet:e=>`🔔 돈이 들어간 뒤로 다른 사람들이 충분히 쓰면 알려 드리겠습니다.${e===void 0?"":` 최근 24시간에 늘어난 숨은 기록은 ${e}개이고 20개를 기다리니, 시간이 좀 걸릴 수 있습니다.`}`,goodMoment:e=>`👁️ <b>거래하기 더 좋은 때입니다</b>

돈이 들어온 뒤로 다른 사람들이 AnomaPay에 숨은 기록을 ${e}개 남겼습니다. 지금 거래하면 나와 짝짓기가 더 어렵습니다.`,stop:(e,t,n,o,a)=>`📉 <b>${G(e)}, 산 값보다 ${fe(t).slice(1)} 내렸습니다</b>

산 값 ${U(n)}, 지금 ${U(o)}. 정해 둔 선은 −${a}%입니다.

팔까요? 승인하기 전에는 아무것도 팔지 않습니다.`,profit:(e,t,n,o,a)=>`📈 <b>${G(e)}, 산 값보다 ${fe(t).slice(1)} 올랐습니다</b>

산 값 ${U(n)}, 지금 ${U(o)}. 정해 둔 선은 +${a}%입니다.

이익을 챙길까요? 승인하기 전에는 아무것도 팔지 않습니다.`,kept:e=>`${G(e)}: 그대로 둡니다. 가격이 절반쯤 되돌아오거나 더 사기 전에는 같은 알림을 보내지 않습니다.`,alerts:e=>`🔔 <b>가격 알림</b>

${e.length?`${e.join(`
`)}

번호를 누르면 지워집니다.`:"아직 없습니다."}

<code>비앤비 1000 넘으면 알려줘</code>, <code>페페 10% 내리면 알려줘</code>처럼 보내면 추가됩니다.`,alertLine:(e,t,n)=>`${e.emoji} ${V(ue(e))} ${ae(n)} USDT ${t==="above"?"이상":"이하"}`,alertSet:(e,t,n)=>`🔔 이렇게 되면 알려 드리겠습니다.
${e}

지금은 ${ae(t)} USDT라서 ${fe(n)} 남았습니다.`,alertPassed:(e,t)=>`${G(e)}: 이미 그 가격입니다. 지금 ${ae(t)} USDT입니다.`,alertFar:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>

지금 가격은 ${ae(n)} USDT인데, ${ae(t)} USDT는 많이 떨어져 있습니다. 이 가격이 맞나요?`,alertHit:(e,t,n,o)=>`🔔 <b>${G(e)}, ${ae(t)} USDT에 닿았습니다</b>

지금 ${ae(n)} USDT, 알림을 건 뒤로 ${fe(o)}.

아무것도 거래하지 않았습니다.`,tooManyAlerts:"알림은 20개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.",when:e=>{const t=`${We(e.hour)}:${We(e.minute)}`;return e.every==="day"?`매일 ${t}`:e.every==="week"?`매주 ${Eo[e.weekday??1]} ${t}`:`매달 ${e.monthday??1}일 ${t}`},plans:e=>`🗓️ <b>예약 매수</b>

${e.length?`${e.join(`
`)}

번호를 누르면 끝납니다.`:"아직 없습니다."}

<code>매일 9시 비앤비 5달러 사줘</code>, <code>매주 월요일 저녁 8시 테슬라 20달러</code>처럼 보내면 추가됩니다.

저는 물어보기만 합니다. 살 때마다 승인이 필요합니다.`,planLine:(e,t,n)=>`${e.emoji} ${V(ue(e))} ${U(t)}어치, ${n}`,planSet:(e,t,n)=>`🗓️ 때가 되면 물어보겠습니다. 물어보기만 합니다.
${e}

첫 번째: ${t} (${V(n)}). 살 때마다 승인이 필요합니다.`,planDue:(e,t,n,o)=>`🗓️ <b>예약한 매수 시간입니다</b>

${e.emoji} ${G(e)} ${U(t)}어치, ${n}${o===void 0?"":`
지금 가격 ${ae(o)} USDT`}

승인하기 전에는 아무것도 사지 않습니다.`,planMissed:(e,t)=>`🗓️ <b>예약한 매수를 놓쳤습니다</b>

${e}

${t}에 물어봤어야 하는데 그러지 못했습니다. 다음 때에 다시 물어보겠습니다.`,planSkipped:"이번은 건너뜁니다. 다음 때에 다시 물어보겠습니다.",planStopped:"끝냈습니다. 이 예약은 다시 묻지 않습니다.",tooManyPlans:"예약은 10개까지 걸 수 있습니다. 먼저 하나를 끝내 주세요.",limit:e=>e===null?"제한 없음":U(e),rules:e=>`⚙️ <b>내 한도</b>

한 번에 최대: ${e.trade}
하루에 최대: ${e.day}
코인이 내릴 때 알림: ${e.fall}
코인이 오를 때 알림: ${e.rise}

한도를 넘는 주문은 받지 않습니다. 바꿀 것을 누르세요.`,offWord:"꺼짐",ruleAsk:{maxPerTrade:"한 번에 최대 얼마까지 살 수 있게 할까요? (USDT)",maxPerDay:"하루에 최대 얼마까지 살 수 있게 할까요? (USDT)",stopLossPct:"산 값보다 얼마나 내리면 알려 드릴까요?",takeProfitPct:"산 값보다 얼마나 오르면 알려 드릴까요?"},ruleSet:`바꿨습니다.

`,forgetAsk:`<b>제가 아는 것을 모두 지울까요?</b>

계좌를 보기만 하는 열쇠, 내 한도, 알림, 예약 매수, 주문, 거래 목록이 지워집니다. 그다음부터는 잔고를 읽거나 미리 알려 드릴 수 없습니다.

돈은 그대로입니다. 돈은 내 계좌에 있고 그 열쇠는 내 휴대폰에 있습니다. 이 대화는 텔레그램에 보관되니, 지우려면 텔레그램에서 지우세요.`,forgotten:`<b>모두 지웠습니다</b>

계좌와 돈은 지갑에 그대로 있습니다. 다시 지켜봐 주길 원하면 지갑의 설정에서 켜세요.`,notWatching:`<b>이제 이 계좌를 지켜보지 않습니다</b>

보기만 하는 열쇠를 지웠습니다. 그래서 잔고를 읽거나 미리 알려 드릴 수 없습니다. 지갑의 설정에서 다시 켤 수 있습니다.`,profile:{short:"남이 못 보는 BNB Chain 거래 봇. 기록에는 거래만 남고 나는 안 남습니다. 비공식, 공개 소스.",about:`거래는 보여도, 당신은 안 보입니다.

• AnomaPay 안에서 사고팔아 체인에 누가 했는지 남지 않습니다
• 돈을 움직이는 열쇠는 폰에만 있습니다. 봇은 볼 수만 있습니다
• 가격 알림, 예약 매수, 손절·익절 선에 닿으면 먼저 말을 겁니다
• 가짜 돈으로 전부 해 볼 수 있습니다

독립적으로 만든 공개 소스 프로젝트이며 Anoma, AnomaPay, Binance가 만든 것이 아닙니다.`,commands:{start:"메뉴",buy:"사기",sell:"팔기",balance:"내가 가진 것",stranger:"남의 눈으로 본 나",alerts:"가격 알림",plans:"예약 매수",limits:"내 한도",practice:"가짜 돈으로 연습",language:"한국어 / English",help:"쓸 수 있는 말",forget:"봇이 아는 내 정보 지우기"},menuButton:"지갑"}},mt={en:No,ko:Oo};function Co(e){const{store:t,sealer:n,chain:o,prices:a,mode:s}=e,r=e.miniAppUrl?.replace(/\/$/,""),i=e.now??Date.now,d=g=>g.lang??"en",y=g=>mt[d(g)],l=g=>g.tz??oo(d(g)),$=(g,D)=>ve(D,d(g),o.tokens.find(R=>R.symbol===D)),P=g=>Ut(o).find(D=>D.symbol===g&&D.symbol!==te),f=g=>r?`${r}/${g}`:void 0,I=g=>s==="live"&&!!g.account?.payAddress,q=g=>!!g.practice&&(g.practising===!0||s==="practice"),Y=g=>q(g)||I(g),z=(g,D)=>D?g.practice:g,A=(g,D)=>D?y(g).practiceTag:"",w=g=>g?"p":"r",O=async g=>g.length?a.prices(g).catch(()=>({})):{},L=async g=>(await O([g]))[g],E=g=>[{text:y(g).b.menu,data:"menu"}];function x(g,D){return D.spent.day===Ie(l(g),i())?D.spent.amount:0}function C(g,D,R,j=i()){const _=Ie(l(g),i());Ie(l(g),j)===_&&(D.spent={day:_,amount:Math.max(0,x(g,D)+R)})}return{o:e,store:t,sealer:n,chain:o,mode:s,miniAppUrl:r,clock:i,lang:d,words:y,zone:l,coin:$,tokenOf:P,screen:f,hasAccount:I,practising:q,ready:Y,money:z,bookTag:A,markOf:w,pricesOf:O,priceOf:L,toMenu:E,spentToday:x,countBuy:C}}function Do(e){const{bookTag:t,clock:n,coin:o,hasAccount:a,lang:s,o:r,practising:i,screen:d,store:y,toMenu:l,words:$,zone:P}=e,f=new Map;async function I(w){const O=y.user(w),L=i(O),E=L?O.practice?.trail??[]:a(O)?Re(O):[],x=L?void 0:xe(E)?.hash,[C,g,D]=await Promise.all([Pe(7e3,r.crowd?.read()),Pe(7e3,Ge(E,n(),r.crowd?(R,j)=>r.crowd.between(R,j):void 0)),x?Pe(7e3,q(x,O)):void 0]);return{practice:L,steps:E.filter(R=>R.open!==!1).reverse(),crowd:C,verdict:g??await Ge(E,n()),record:D&&x?{...D,hash:x}:void 0}}async function q(w,O){const L=O.account?.depositAddress;if(!L||!r.lookUp)return;const E=`${w} ${L}`,x=f.get(E);if(x)return x;const C=await r.lookUp(w,[L]);return f.size>1e3&&f.clear(),f.set(E,C),C}async function Y(w){const O=$(w),L=O.eye,E=await I(w.id),x=W=>W?`${W.symbol===te?he(W.amount):Te(W.amount)} ${o(w,W.symbol).short}`:"?",C=W=>rt(W,P(w),s(w)),g=W=>W.kind==="in"?L.in(C(W.at),x(W.got)):W.kind==="out"?L.out(C(W.at),x(W.paid)):L.trade(C(W.at),{paid:x(W.paid),got:x(W.got)}),D=E.steps.slice(0,6).map(g).join(""),R=E.verdict?L.ask(E.verdict.about)+L.level[E.verdict.hiding.level]+L.why(E.verdict.hiding,E.verdict.about)+(E.verdict.hiding.level==="hard"?"":L.better):"",j=d("?screen=eye"),_=!E.practice&&E.verdict&&E.verdict.hiding.level!=="hard"&&E.steps.some(W=>W.kind==="in")&&!w.waitForCrowd;return{text:t(w,E.practice)+L.head+(D?(E.practice?L.practice:L.canFind)+D:L.nothing)+(E.record?L.checked(E.record.mineFound):"")+R+(E.crowd?L.crowd(E.crowd.total,E.crowd.day):"")+(E.verdict?L.rule:""),buttons:[...j?[[{text:O.b.eyeOnPhone,webApp:j}]]:[],..._?[[{text:O.b.waitCrowd,data:"wait"}]]:[],...E.record?[[{text:O.b.publicRecord,url:`https://bscscan.com/tx/${E.record.hash}`}]]:[],l(w)]}}async function z(w){y.update(w.id,L=>L.waitForCrowd=!0);const O=await Pe(7e3,r.crowd?.read());return{text:$(w).waitCrowdSet(O?.day),buttons:[l(w)]}}async function A(w){const O=r.crowd&&(await Pe(7e3,Ge(Re(w),n(),(E,x)=>r.crowd.between(E,x),!0)))?.hiding;if(!O?.others||O.others<Ft||O.level==="easy")return;const L=$(w);return{reply:{text:L.goodMoment(O.others),buttons:[[{text:L.b.buy,data:"buy",style:"success"},{text:L.b.seeEye,data:"eye"}]]},told:E=>E.waitForCrowd=void 0}}return{eyeData:I,eye:Y,waitForCrowd:z,betterMoment:A}}class Tt{constructor(t,n,o=Date.now){this.burst=t,this.perMs=n,this.now=o}left=new Map;take(t){const n=this.now(),o=this.left.get(t)??{n:this.burst,at:n},a=Math.min(this.burst,o.n+Math.max(0,n-o.at)/this.perMs*this.burst),s=a>=1;if(this.left.set(t,{n:s?a-1:a,at:n}),this.left.size>5e3)for(const[r,i]of this.left)n-i.at>this.perMs&&this.left.delete(r);return s}}const Pt=100,Io=.026;function Lo(e){return Kt({cash:0,positions:[],trail:[]},e)}function Kt(e,t){return{...e,cash:e.cash+Pt,trail:ht(e.trail,{kind:"in",at:t,got:{symbol:te,amount:Pt}})}}const Vt=(e,t)=>t===te?e.cash:e.positions.find(n=>n.symbol===t)?.amount??0,Gt=e=>Io/e;function Qt(e,t,n){if(!(t>0)||!(n>=0)||t>e*(1+1e-9))throw new Error("not-enough");const o=Math.min(t,e-n);if(!(o>0))throw new Error("not-enough");return o}function Bt(e,t,n,o,a,s){const r=t==="buy"?te:n,i=Gt(t==="buy"?1:a),d=Qt(Vt(e,r),o,i),y=t==="buy"?d/a:d*a,l=d+i;return{paid:d,received:y,book:{...e,cash:t==="buy"?Math.max(0,e.cash-l):e.cash+y,positions:je(e.positions,t==="buy"?{side:t,symbol:n,amount:y,cash:l}:{side:t,symbol:n,amount:l,cash:y}),trail:ht(e.trail,{kind:"trade",at:s,paid:{symbol:r,amount:d},got:{symbol:t==="buy"?n:te,amount:y}})}}}function Uo(e,t,n,o,a,s=1){const r=Gt(s),i=Qt(Vt(e,t),n,r),d=i+r;return{...e,cash:t===te?Math.max(0,e.cash-d):e.cash,positions:t===te?e.positions:je(e.positions,{side:"sell",symbol:t,amount:d,cash:0}),trail:ht(e.trail,{kind:"out",at:a,paid:{symbol:t,amount:i},open:o})}}function Xt(e){e.account=void 0,e.cash=0,e.positions=[],e.trail=void 0,e.syncedAt=void 0,e.waitingTold=void 0,e.going=void 0,e.waitForCrowd=void 0}const jo=50;class Ro{data={users:{},orders:{}};save(){}user(t){let n=this.has(t)?this.data.users[String(t)]:void 0;return n||(n={id:t,rules:{...Ht},cash:0,positions:[],spent:{day:"",amount:0}},this.data.users[String(t)]=n,this.save()),n}update(t,n){const o=this.user(t);return n(o),this.save(),o}has(t){return Object.hasOwn(this.data.users,String(t))}remove(t){delete this.data.users[String(t)];for(const n of Object.values(this.data.orders))n.userId===t&&delete this.data.orders[n.id];this.save()}users(){return Object.values(this.data.users)}putOrder(t){this.data.orders[t.id]=t,Object.values(this.data.orders).filter(o=>o.userId===t.userId).sort((o,a)=>a.createdAt-o.createdAt).forEach((o,a)=>{(a>=jo||t.createdAt-o.createdAt>7*864e5)&&delete this.data.orders[o.id]}),this.save()}order(t){return Object.hasOwn(this.data.orders,t)?this.data.orders[t]:void 0}count(t,n=1){this.data.counts={...this.data.counts,[t]:this.counted(t)+n}}counted(t){return this.data.counts?.[t]??0}awaits(t){return this.has(t)&&(this.user(t).going??[]).some(n=>n.state==="going"||n.state==="unknown")}pending(t){return Object.values(this.data.orders).filter(n=>n.userId===t&&n.status==="pending")}openOrders(t){return this.pending(t).filter(n=>!n.practice)}dropOrders(t){for(const n of Object.values(this.data.orders))n.userId===t&&!n.practice&&delete this.data.orders[n.id];this.save()}updateOrder(t,n){const o=this.order(t);if(o)return n(o),this.save(),o}}const Zt=e=>Array.from(crypto.getRandomValues(new Uint8Array(e)),t=>t.toString(16).padStart(2,"0")).join(""),Wo=()=>Zt(9),Et=()=>Zt(4);function Ho(e,{pickCoin:t}){const{bookTag:n,clock:o,coin:a,hasAccount:s,lang:r,mode:i,money:d,o:y,practising:l,pricesOf:$,ready:P,screen:f,store:I,toMenu:q,words:Y}=e;function z(c,p){I.update(c,b=>b.lang=p)}function A(c,p){const{b,start:N}=Y(c),F=i==="live"?f("?screen=create"):void 0;return{text:p??N(i==="practice"),buttons:[[{text:b.tryIt,data:"practice:on",style:"primary"}],...F?[[{text:b.openReal,webApp:F}]]:[],[{text:b.otherLang,data:"lang"}]]}}function w(c,p){return z(c.id,p??(r(c)==="ko"?"en":"ko")),P(c)?x(c,Y(c).languageSet):A(c)}function O(c){const p=I.update(c.id,h=>{h.practising=!0,h.practice??={...Lo(o()),spent:{day:"",amount:0}}}),{b,practiceOn:N}=Y(c),F=t(p,{purpose:"buy"}),J=i==="live"&&s(c)?[{text:b.practiceOff,data:"practice:off"}]:[];return{...F,text:N(p.practice.cash),buttons:[...F.buttons.slice(0,-1),[{text:b.menu,data:"menu"},...J]]}}function L(c){const p=I.update(c.id,b=>b.practising=!1);return s(p)?x(p,Y(c).practiceOff):A(p)}function E(c){if(!l(c))return O(c);const p=I.update(c.id,b=>Object.assign(b.practice,Kt(b.practice,o())));return x(p,Y(c).practiceToppedUp(p.practice.cash))}function x(c,p=""){const{b,menu:N}=Y(c),F=l(c),J=f(""),h=i==="live"?f("?screen=create"):void 0;return{text:`${n(c,F)}${p?`${p}

`:""}${N}`,buttons:[...J?[[{text:b.wallet,webApp:J,style:"primary"}]]:[],[{text:b.buy,data:"buy",style:"success"},{text:b.sell,data:"sell",style:"danger"}],[{text:b.balance,data:"bal"},{text:b.eye,data:"eye"}],[{text:b.alerts,data:"alerts"},{text:b.plans,data:"plans"}],[{text:b.add,data:"dep"},{text:b.out,data:"wd"}],[{text:b.limits,data:"rules"},{text:b.help,data:"help"},{text:b.otherLang,data:"lang"}],...F&&!s(c)?h?[[{text:b.openReal,webApp:h}]]:[]:[[F?{text:b.practiceOff,data:"practice:off"}:{text:b.practiceOn,data:"practice:on"}]]]}}function C(c){const p=Y(c);return{text:p.help+(y.understand?p.helpClaude:""),buttons:[q(c)]}}function g(c,p){const{secret:b}=Y(c);return{text:b(p,!0),wipe:b(p,!1)}}function D(c,p,b){const N=Y(c),F=[{text:N.b.tradeList,data:"tokens"}];switch(p){case"no-token":return{text:N.noToken(b),buttons:[F]};case"not-tradable":return{text:N.notTradable(b??""),buttons:[F]};case"cash-token":return{text:N.cashToken,buttons:[F]};case"no-amount":return{text:N.noAmount};case"one-at-a-time":return{text:N.oneAtATime};case"only-usdt":return{text:N.onlyUsdt};case"time":return{text:N.onlyTimes,buttons:[[{text:N.b.newPlan,data:"pick:plan"}]]};case"alone":return{text:N.alone,buttons:[[{text:N.b.newAlert,data:"pick:alert"},{text:N.b.newPlan,data:"pick:plan"}]]};case"unclear":return{text:N.unclear,buttons:[q(c)]}}}async function R(c){const p=Y(c),b=l(c);if(!b&&(await Pe(6e3,y.refresh?.(c.id)),!c.syncedAt))return{text:p.balanceUnread,buttons:[q(c)]};const N=d(c,b),F=await $(N.positions.map(T=>T.symbol)),J=N.positions.map(T=>({p:T,value:F[T.symbol]===void 0?void 0:T.amount*F[T.symbol]})).sort((T,H)=>(H.value??0)-(T.value??0)),h=J.reduce((T,H)=>T+(H.value??0),N.cash),m=[p.cashLine(N.cash),...J.map(({p:T,value:H})=>p.holding(a(c,T.symbol),T.amount,H,H!==void 0&&T.cost>0?(H/T.cost-1)*100:void 0))],S=b?0:Math.round((o()-c.syncedAt)/6e4);return{text:n(c,b)+p.balance(h,m,S>2?S:void 0),buttons:[[{text:p.b.buy,data:"buy",style:"success"},{text:p.b.sell,data:"sell",style:"danger"}],[{text:p.b.seeEye,data:"eye"}],q(c)]}}function j(c){const p=Y(c);if(l(c))return{text:n(c,!0)+p.depositPractice,buttons:[[{text:p.b.topUp,data:"practice:top",style:"primary"}],q(c)]};const b=c.account.depositAddress,N=f("?screen=deposit");return{text:p.deposit(b),buttons:[[{text:p.b.copyAddress,copy:b}],...N?[[{text:p.b.openDeposit,webApp:N}]]:[],q(c)]}}function _(c){const p=Y(c),b=l(c),N=f(`?screen=withdraw${b?"&practice=1":""}`);return{text:n(c,b)+(b?p.withdrawPractice:p.withdraw),buttons:[...N?[[{text:p.b.openSend,webApp:N}]]:[],q(c)]}}function W(c){const p=Y(c),b={...Ht,...c.rules},N=(F,J)=>F===null?p.offWord:`${J}${F}%`;return{text:p.rules({trade:p.limit(b.maxPerTrade),day:p.limit(b.maxPerDay),fall:N(b.stopLossPct,"−"),rise:N(b.takeProfitPct,"+")}),buttons:[[{text:p.b.perTrade,data:"rule:maxPerTrade"},{text:p.b.perDay,data:"rule:maxPerDay"}],[{text:p.b.fall,data:"rule:stopLossPct"},{text:p.b.rise,data:"rule:takeProfitPct"}],q(c)]}}function k(c,p){const b=Y(c);if(!Object.hasOwn(Ve,p))return{text:b.oldButton};const N=Ve[p],F=p==="maxPerTrade"||p==="maxPerDay",J=h=>F?String(h):`${p==="stopLossPct"?"−":"+"}${h}%`;return{text:b.ruleAsk[p],buttons:[N.map(h=>({text:J(h),data:`set:${p}:${h}`})),[{text:F?b.b.noLimit:b.b.off,data:`set:${p}:off`}],[{text:b.b.back,data:"rules"}]]}}function u(c,p,b){return!Object.hasOwn(Ve,p)||b!==null&&!(b>0&&b<=1e6)?!1:(I.update(c.id,N=>{N.rules[p]=b;for(const F of[...N.positions,...N.practice?.positions??[]])p==="stopLossPct"&&(F.alerted=!1),p==="takeProfitPct"&&(F.cheered=!1)}),!0)}function B(c){const{b:p,forgetAsk:b}=Y(c);return{text:b,buttons:[[{text:p.forget,data:"forget:yes",style:"danger"}],[{text:p.keep,data:"menu"}]]}}function v(c){const{forgotten:p}=Y(c);return I.remove(c.id),{text:p}}function M(c){return s(c)?(I.dropOrders(c.id),I.update(c.id,p=>{Xt(p),p.plans=p.plans?.filter(b=>b.practice)}),[{text:Y(c).notWatching}]):[]}return{setLang:z,welcome:A,changeLang:w,startPractice:O,leavePractice:L,addPretendMoney:E,menu:x,help:C,secretSeen:g,unknown:D,balance:R,deposit:j,withdraw:_,rules:W,ruleChoices:k,setRule:u,askForget:B,forget:v,stopWatching:M}}const Fo=3*6e4;function Yo(e){const{bookTag:t,clock:n,coin:o,countBuy:a,hasAccount:s,markOf:r,miniAppUrl:i,money:d,practising:y,priceOf:l,screen:$,spentToday:P,store:f,tokenOf:I,toMenu:q,words:Y}=e;function z(u,B,v){const M=Y(u),c=d(u,v),p=P(u,c),b=$t(u.rules,B,p,c.cash);if(b.ok)return;const N=v?{text:M.b.topUp,data:"practice:top"}:{text:M.b.add,data:"dep"},F={balance:M.refusedMoney(b.limit,B),maxPerTrade:M.refusedTrade(b.limit,B),maxPerDay:M.refusedDay(b.limit,p,b.wanted)}[b.rule];return{text:t(u,v)+F,buttons:[[b.rule==="balance"?N:{text:M.b.limits,data:"rules"}]]}}async function A(u,B,v,M){const c=Y(u),p=o(u,B.symbol),b=t(u,M);if(!(v>0))return{reply:{text:c.noAmount}};const N=z(u,v,M);if(N)return{reply:{...N,asks:{purpose:"buy",token:B}}};const F=await l(B.symbol);if(F===void 0)return{reply:{text:b+c.noPrice(p)}};const J=v/F,h=O(u.id,"buy",B.symbol,v,J,M);return{order:h,reply:L(u,h,c.buyCard(p,v,J,F,!!i))}}async function w(u,B,v,M){const c=Y(u),p=o(u,B.symbol),b=t(u,M),N=d(u,M).positions.find(T=>T.symbol===B.symbol);if(!N||N.amount<=0)return{reply:{text:b+c.notHeld(p)}};const F=await l(B.symbol);if(F===void 0)return{reply:{text:b+c.noPrice(p)}};const J=N.amount*v,h=J*F,m=N.cost*v,S=O(u.id,"sell",B.symbol,J,h,M);return{order:S,reply:L(u,S,c.sellCard(p,J,v,h,m>0?(h/m-1)*100:void 0,!!i))}}function O(u,B,v,M,c,p){const b=n(),N={id:Wo(),userId:u,side:B,symbol:v,sellAmount:wt(M),expected:wt(c),status:"pending",createdAt:b,expiresAt:b+Fo,...p?{practice:p}:{}};return f.putOrder(N),N}function L(u,B,v){const{b:M}=Y(u),c=$(`?order=${B.id}`);return{text:t(u,B.practice===!0)+v,card:B.id,buttons:[[c?{text:M.approveOnPhone,webApp:c,style:"success"}:{text:M.approve,data:`ok:${B.id}`,style:"success"}],[{text:M.cancel,data:`no:${B.id}`}]]}}function E(u,{side:B,symbol:v,sellAmount:M,practice:c=!1}){if(B==="buy")return`buy:a:${v}:${M}:${r(c)}`;const p=(c?u.practice:u)?.positions.find(b=>b.symbol===v)?.amount??0;return`sell:f:${v}:${Number(Math.min(100,p>0?Number(M)/p*100:100).toFixed(4))}:${r(c)}`}function x(u,B){const v=Y(u),M=B?f.order(B):void 0;return!M||M.userId!==u.id?{text:v.orderGone}:M.status!=="pending"?{text:v.orderClosed}:n()>M.expiresAt?(f.updateOrder(M.id,c=>c.status="expired"),{text:v.orderExpired,buttons:[[{text:v.b.again,data:E(u,M)}]]}):M}function C(u,B){const v=f.order(B);if(!v||v.userId!==u)return;const M=f.user(u);if(!(v.practice?!M.practice:!s(M))){if(v.status==="pending"&&v.side==="buy"){const c=z(M,Number(v.sellAmount),v.practice===!0);if(c)return f.updateOrder(v.id,p=>p.status="cancelled"),{refused:c}}return{order:v,left:Math.max(0,v.expiresAt-n())}}}async function g(u,B){const v=f.user(u),M=Y(v),c=x(v,B);if("text"in c)return{ok:!1,reply:c};const p=await l(c.symbol),b=x(v,B);if("text"in b)return{ok:!1,reply:b};if(!b.practice||!v.practice)return{ok:!1,reply:{text:M.approveOnPhone}};if(p===void 0)return{ok:!1,reply:{text:M.noPrice(o(v,b.symbol))}};const N=Number(b.sellAmount);try{if(b.side==="buy"&&!$t(v.rules,N,P(v,v.practice),v.practice.cash).ok)throw new Error("changed");const{book:F,paid:J,received:h}=Bt(v.practice,b.side,b.symbol,N,p,n()),m=!xe(v.practice.trail??[]);return f.updateOrder(b.id,S=>S.status="filled"),f.count("practiceTrades"),f.update(v.id,S=>{S.practice=F,b.side==="buy"&&a(S,S.practice,N)}),{ok:!0,received:h,reply:j(v,b.side,b.symbol,J,h,{practice:!0,first:m})}}catch{return f.updateOrder(b.id,F=>F.status="cancelled"),{ok:!1,reply:{text:t(v,!0)+M.orderChanged}}}}function D(u,B){const v=x(u,B);return"text"in v?v:(f.updateOrder(v.id,M=>M.status="cancelled"),{text:t(u,v.practice===!0)+Y(u).cancelled,buttons:[q(u)]})}function R(u,B){const v=Y(u),M=f.pending(u.id).filter(c=>n()<=c.expiresAt&&(!B||c.symbol===B));return M.length?[...M.flatMap(p=>{const{text:b}=D(u,p.id);return p.messageId===void 0?[]:[{text:b,replaces:p.id}]}),{text:v.cancelled,buttons:[q(u)]}]:[{text:f.awaits(u.id)?v.tooLate:v.nothingOpen,buttons:[[{text:v.b.alerts,data:"alerts"},{text:v.b.plans,data:"plans"}],q(u)]}]}function j(u,B,v,M,c,p){const b=Y(u),N=o(u,v),F=`${Te(B==="buy"?c:M)} ${N.short}`,J=`${he(B==="buy"?M:c)} ${te}`,h=B==="buy"?{paid:J,got:F}:{paid:F,got:J};return{text:t(u,p.practice===!0)+(B==="buy"?b.bought(N,c,M):b.sold(N,M,c))+(p.practice?b.cashLeft(u.practice.cash):p.elsewhere?b.elsewhere(B):p.onChain?"":b.soonInBalance)+(p.elsewhere?"":b.record(h,p.practice===!0,p.first===!0)),buttons:[[{text:b.b.seeEye,data:"eye"}],...p.hash?[[{text:b.b.publicRecord,url:`https://bscscan.com/tx/${p.hash}`}]]:[],[{text:b.b.menu,data:"menu"}]]}}async function _(u,B,v,M){const c=f.user(u);if(!c.practice||!y(c)||!I(v))return{error:"not-practising"};const p=await l(v);if(p===void 0)return{error:"no-price"};try{const{book:b,received:N}=Bt(c.practice,B,v,M,p,n());return f.count("practiceTrades"),f.update(u,F=>{F.practice=b,B==="buy"&&a(F,F.practice,M)}),{received:N}}catch{return{error:"not-enough"}}}async function W(u,B,v,M){const c=f.user(u);if(!c.practice||!y(c)||!(B===te||I(B)))return{error:"not-practising"};const p=B===te?1:await l(B);if(p===void 0)return{error:"no-price"};try{const b=Uo(c.practice,B,v,M,n(),p);return f.update(u,N=>N.practice=b),{ok:!0}}catch{return{error:"not-enough"}}}async function k(u,B){const v=Y(u),M=B.practice===!0,c=I(B.sell),p=B.share??100;return!c||!(p>0&&p<=100)?{reply:{text:v.oldButton}}:w(u,c,p/100,M)}return{makeBuy:A,makeSell:w,openOrder:C,approvePractice:g,cancel:D,cancelOpen:R,done:j,offerSale:k,practiceTrade:_,practiceSend:W}}function qo(e,{done:t},n){const{chain:o,clock:a,coin:s,hasAccount:r,screen:i,sealer:d,store:y,words:l}=e;function $(I,{viewKeys:q,...Y},z=!1){const A=y.user(I).account,w={...Y,sealedViewKeys:d.seal(JSON.stringify(q)),createdAt:a()};if(A?.payAddress===w.payAddress)return d.fits(A.sealedViewKeys)||y.update(I,()=>A.sealedViewKeys=w.sealedViewKeys),{known:!0};if(A&&!z)return{other:A.payAddress};y.dropOrders(I);const O=y.update(I,C=>{Xt(C),C.account=w,C.practising=!1}),L=l(O),E=[{text:L.b.add,data:"dep"},{text:L.b.menu,data:"menu"}];if(A)return{say:[{text:L.accountChanged,buttons:[E]}]};const x=i("?screen=backup");return{say:[{text:L.accountOpen,buttons:[...x?[[{text:L.b.words,webApp:x,style:"primary"}]]:[],E]}]}}function P(I,q,{reason:Y="",...z}){const A=y.order(q);if(!A||A.userId!==I||A.practice)return[];const w=y.user(I),O=l(w),L=s(w,A.symbol),E=!xe(Re(w)),C=["cancelled","expired"].includes(A.status),g=at(A),D=z.paid?.symbol===g.paid.symbol?z.paid:g.paid,R=z.got?.symbol===g.got.symbol?z.got:g.got,j=n.hear(w,{...g,...z,paid:D,got:R});if(!j)return[];const _=j==="new"?{replaces:q}:{};switch(z.state){case"going":return j==="new"?[{text:O.sent(L,A.side),..._}]:[];case"unknown":return[{text:O.unknownOutcome(L),..._}];case"failed":return C||j==="lost"?[]:[{text:O.failed(Y),..._}];case"done":return[{...t(w,A.side,A.symbol,D.amount,R.amount,{first:E,hash:z.hash}),..._}]}}function f(I,{ago:q,...Y}){const z=y.user(I),A=[Y.paid,Y.got].every(w=>!w||o.tokens.some(O=>O.symbol===w.symbol));r(z)&&A&&(Y.paid||Y.got)&&n.hear(z,{...Y,at:a()-q})}return{onAccount:$,onOrder:P,onStep:f}}const zo=6*36e5,_o=20,Mt=20,Ko=10;function Vo(e,{makeBuy:t},n){const{bookTag:o,clock:a,coin:s,hasAccount:r,lang:i,markOf:d,money:y,practising:l,priceOf:$,pricesOf:P,ready:f,screen:I,store:q,tokenOf:Y,toMenu:z,words:A,zone:w}=e,O=(h,m,S)=>({userId:h.id,reply:m,told:()=>void(q.has(h.id)&&q.update(h.id,S))});async function L(){const h=[],m=a(),S=q.users().filter(K=>!K.blocked&&f(K)),T=K=>(K.plans??[]).filter(se=>se.nextAt<=m),H=K=>[...r(K)?[!1]:[],...l(K)?[!0]:[]],ee=new Set(S.flatMap(K=>[...H(K).flatMap(se=>y(K,se).positions.map(ye=>ye.symbol)),...(K.alerts??[]).map(se=>se.symbol),...T(K).map(se=>se.symbol)])),Z=await P([...ee]);for(const K of S){const se=(ne,ie)=>h.push(O(K,ne,ie)),ye=(ne,ie,oe,pe)=>de=>{const yt=(ne?de.practice:de)?.positions.find(bn=>bn.symbol===ie);yt&&(yt[oe==="stop"?"alerted":"cheered"]=pe)};for(const ne of H(K)){const{positions:ie}=y(K,ne);for(const{symbol:oe,line:pe}of lo(K.rules,ie,de=>Z[de]))q.update(K.id,ye(ne,oe,pe,!1));for(const oe of co(K.rules,ie,pe=>Z[pe]))se(x(K,oe,ne),ye(ne,oe.symbol,oe.line,!0))}for(const{alert:ne,price:ie}of io(K.alerts??[],oe=>Z[oe]))ne.hit===void 0&&q.update(K.id,()=>ne.hit=ie),se(k(K,ne,ie),oe=>oe.alerts=oe.alerts?.filter(pe=>pe.id!==ne.id));for(const ne of T(K)){const ie=oe=>{const pe=oe.plans?.find(de=>de.id===ne.id);pe&&(pe.nextAt=tt(pe,w(oe),m))};(ne.practice?l(K):r(K))?se(m-ne.nextAt>zo?N(K,ne):F(K,ne,Z[ne.symbol]),ie):q.update(K.id,ie)}}return h}async function E(){const h=q.users().filter(S=>!S.blocked&&S.waitForCrowd&&r(S));return(await Promise.all(h.map(async S=>({u:S,better:await n(S)})))).flatMap(({u:S,better:T})=>T?[O(S,T.reply,T.told)]:[])}function x(h,m,S){const T=A(h),H=s(h,m.symbol),ee=m.line==="stop"?h.rules.stopLossPct:h.rules.takeProfitPct,Z=(K,se,ye)=>{const ne=I(`?sell=${encodeURIComponent(m.symbol)}&share=${se}${S?"&practice=1":""}`);return ne?{text:K,webApp:ne,style:ye}:{text:K,data:`sell:f:${m.symbol}:${se}:${d(S)}`,style:ye}};return{text:o(h,S)+(m.line==="stop"?T.stop:T.profit)(H,m.changePct,m.cost,m.value,ee),buttons:[[Z(T.b.sellAll,100,"danger"),Z(T.b.sellHalf,50)],[{text:T.b.keep,data:`keep:${m.symbol}`}]]}}function C(h){const m=A(h),S=h.alerts??[];return{text:m.alerts(S.map((T,H)=>`${H+1}. ${m.alertLine(s(h,T.symbol),T.when,T.price)}`)),buttons:[...st(S.map((T,H)=>({text:`✕ ${H+1}`,data:`alert:del:${T.id}`})),5),[{text:m.b.newAlert,data:"pick:alert"}],z(h)]}}async function g(h,m){const S=A(h),T=await $(m.symbol),H=s(h,m.symbol);if(T===void 0)return{text:S.noPrice(H),buttons:[z(h)]};const ee=Z=>({text:`${Z>0?"+":"−"}${Math.abs(Z)}%`,data:`alert:p:${m.symbol}:${Z}`});return{text:S.pickAlertLine(H,T),buttons:[[-20,-10,-5].map(ee),[5,10,20].map(ee),[{text:S.b.back,data:"pick:alert"}]],asks:{purpose:"alert",token:m}}}function D({price:h,pct:m,when:S,move:T},H){const ee=S==="below"?-1:1;return h===void 0?H*(1+ee*m/100):T&&h<H/2?H+ee*h:h}const R=(h,m)=>h>m*Mt||h<m/Mt;async function j(h,m,S=!1){const T=A(h),{token:H}=m,ee=s(h,H.symbol);if((h.alerts??[]).length>=_o)return{text:T.tooManyAlerts,buttons:[[{text:T.b.alerts,data:"alerts"}]]};const Z=await $(H.symbol);if(Z===void 0)return{text:T.noPrice(ee)};const K=D(m,Z);if(!(K>0))return{text:T.noAmount};const se=m.when??(K>=Z?"above":"below");if(se==="above"?Z>=K:Z<=K)return{text:T.alertPassed(ee,Z),buttons:W(h,H.symbol)};if(!S&&R(K,Z))return{text:T.alertFar(ee,K,Z),buttons:[[{text:T.b.yes,data:`alert:x:${H.symbol}:${K}`,style:"success"},{text:T.b.no,data:`alert:c:${H.symbol}`}]]};const ye=m.price===void 0?.005:1e-9,ne=h.alerts?.find(oe=>oe.symbol===H.symbol&&oe.when===se&&Math.abs(oe.price/K-1)<ye),ie=ne??{id:Et(),symbol:H.symbol,when:se,price:K,from:Z,setAt:a()};return ne||q.update(h.id,oe=>oe.alerts=[...oe.alerts??[],ie]),{text:T.alertSet(T.alertLine(ee,se,ie.price),Z,(ie.price/Z-1)*100)+(m.odd?T.oddWords(m.odd):""),buttons:[[{text:T.b.alerts,data:"alerts"},{text:T.b.menu,data:"menu"}]]}}async function _(h,m){const S=await $(m.token.symbol);if(m.side==="buy"&&S!==void 0&&m.price!==void 0&&!m.when&&R(m.price,S))return{guess:{kind:"buy",token:m.token,spend:String(m.price)}};const T=await j(h,m);return{...T,text:`${A(h).notAlone}

${T.text}`}}function W(h,m){const{b:S}=A(h),T=[h,h.practice].some(H=>H?.positions.some(ee=>ee.symbol===m));return[[{text:S.buy,data:`buy:c:${m}`,style:"success"},...T?[{text:S.sell,data:`sell:c:${m}`,style:"danger"}]:[]]]}function k(h,m,S){return{text:A(h).alertHit(s(h,m.symbol),m.price,S,(S/m.from-1)*100),buttons:W(h,m.symbol)}}function u(h){const m=A(h),S=h.plans??[];return{text:m.plans(S.map((T,H)=>`${H+1}. ${m.planLine(s(h,T.symbol),T.amount,m.when(T))}${T.practice?" 🧪":""}`)),buttons:[...st(S.map((T,H)=>({text:`✕ ${H+1}`,data:`plan:del:${T.id}`})),5),[{text:m.b.newPlan,data:"pick:plan"}],z(h)]}}function B(h,m,S,T,H){return S?T?p(h,m,Number(S),T,H):c(h,m,S,H):v(h,m,T,H)}function v(h,m,S,T){const H=A(h),ee=nt.filter(Z=>Z<=(h.rules.maxPerTrade??1/0));return{text:o(h,T)+H.pickPlanAmount(s(h,m.symbol)),buttons:[ee.map(Z=>({text:`${Z} ${te}`,data:Be(m.symbol,Z,S,d(T))})),[{text:H.b.back,data:"pick:plan"}]],asks:{purpose:"plan",token:m,...S&&{time:S}}}}function M(h,m){const S=new Date(`${Ie(w(h),a())}T00:00:00Z`);return{every:m,hour:9,minute:0,...m==="week"?{weekday:S.getUTCDay()}:m==="month"?{monthday:Math.min(28,S.getUTCDate())}:{}}}function c(h,m,S,T){const H=A(h),ee=Z=>{const K=M(h,Z);return[{text:H.when(K),data:Be(m.symbol,S,K,d(T))}]};return{text:o(h,T)+H.pickPlanEvery(s(h,m.symbol),Number(S)),buttons:[ee("day"),ee("week"),ee("month"),[{text:H.b.back,data:Be(m.symbol,void 0,void 0,d(T))}]],asks:{purpose:"plan",token:m,spend:S}}}function p(h,m,S,T,H){const ee=A(h);if(s(h,m.symbol),!(S>0))return{text:ee.noAmount};const{every:Z,hour:K,minute:se,weekday:ye,monthday:ne}=T,ie=(h.plans??[]).find(de=>de.symbol===m.symbol&&de.amount===S&&de.every===Z&&de.hour===K&&de.minute===se&&de.weekday===ye&&de.monthday===ne&&de.practice===!0===H);if(ie)return b(h,ie);if((h.plans??[]).length>=Ko)return{text:ee.tooManyPlans,buttons:[[{text:ee.b.plans,data:"plans"}]]};if(h.rules.maxPerTrade!==null&&S>h.rules.maxPerTrade)return{text:ee.refusedTrade(h.rules.maxPerTrade,S),buttons:[[{text:ee.b.limits,data:"rules"}]]};const oe=tt(T,w(h),a()),pe={id:Et(),symbol:m.symbol,amount:S,every:Z,hour:K,minute:se,weekday:ye,monthday:ne,nextAt:oe,...H?{practice:H}:{}};return q.update(h.id,de=>de.plans=[...de.plans??[],pe]),b(h,pe)}function b(h,m){const S=A(h);return{text:o(h,m.practice===!0)+S.planSet(S.planLine(s(h,m.symbol),m.amount,S.when(m)),rt(m.nextAt,w(h),i(h)),w(h)),buttons:[[{text:S.b.plans,data:"plans"},{text:S.b.menu,data:"menu"}]]}}function N(h,m){const S=A(h);return{text:o(h,m.practice===!0)+S.planMissed(S.planLine(s(h,m.symbol),m.amount,S.when(m)),rt(m.nextAt,w(h),i(h))),buttons:[[{text:S.b.plans,data:"plans"}]]}}function F(h,m,S){const T=A(h),H=m.practice===!0,ee=I(`?plan=${m.id}${H?"&practice=1":""}`);return{text:o(h,H)+T.planDue(s(h,m.symbol),m.amount,T.when(m),S),buttons:[[ee?{text:T.b.approveOnPhone,webApp:ee,style:"success"}:{text:T.b.buy,data:`plan:go:${m.id}`,style:"success"}],[{text:T.b.skip,data:`plan:skip:${m.id}`},{text:T.b.stopPlan,data:`plan:del:${m.id}:x`}]]}}async function J(h,m){const S=(h.plans??[]).find(H=>H.id===m),T=Y(S?.symbol);return!S||!T||!(S.practice?h.practice:r(h))?{reply:{text:A(h).oldButton}}:t(h,T,S.amount,S.practice===!0)}return{tick:L,moments:E,alerts:C,pickAlertLine:g,setAlert:j,instead:_,plans:u,planNext:B,offerPlan:J}}const Nt=10*6e4,Ot=864e5;class Go{desk;choose;menus;orders;look;standing;phone;chain;asked=new Map;helper;constructor(t){this.desk=Co(t),this.helper={one:new Tt(15,Ot,this.desk.clock),all:new Tt(500,Ot,this.desk.clock)},this.choose=Po(this.desk),this.menus=Ho(this.desk,this.choose),this.orders=Yo(this.desk),this.look=Do(this.desk),this.standing=Vo(this.desk,this.orders,this.look.betterMoment);const n=$o(this.desk);this.phone=qo(this.desk,this.orders,n),this.chain=So(this.desk,this.orders,n)}hasAccount=t=>this.desk.hasAccount(t);practising=t=>this.desk.practising(t);see(t,n){const o=this.desk.store.user(t);o.lang&&!o.blocked||this.desk.store.update(t,a=>{a.lang??=no(n),a.blocked=void 0})}setZone(t,n){const o=this.desk.store.user(t);n.length>60||o.tz===n||!so(n)||this.desk.store.update(t,a=>{a.tz=n;for(const s of a.plans??[])s.nextAt=tt(s,n,this.desk.clock())})}setLang(t,n){this.menus.setLang(t,n)}async onStart(t,n=""){const o=this.desk.store.user(t);return this.asking(o,[n==="practice"&&!this.desk.practising(o)?this.menus.startPractice(o):this.home(o)])}async onText(t,n){const o=this.desk.store.user(t),a=Nn(n);if(a)return this.asking(o,[this.menus.secretSeen(o,a)]);const s=to(this.desk.chain,n,this.questionTo(o));return this.asking(o,await this.askHelper(o,n,s)??await this.answer(o,n,s))}home=t=>this.desk.ready(t)?this.menus.menu(t):this.menus.welcome(t);asking(t,n){const o=n.at(-1)?.asks;this.asked.delete(t.id),o&&this.asked.set(t.id,{question:o,at:this.desk.clock(),practice:this.desk.practising(t)});for(const[a,{at:s}]of this.asked){if(this.desk.clock()-s<=Nt)break;this.asked.delete(a)}return n}questionTo(t){const n=this.asked.get(t.id);return n&&this.desk.clock()-n.at<=Nt&&n.practice===this.desk.practising(t)?n.question:void 0}async askHelper(t,n,{kind:o,...a}){const{understand:s}=this.desk.o;if(!(o==="unknown"&&"reason"in a&&(a.reason==="unclear"||a.reason==="no-token"))||!s||!this.desk.ready(t)||!this.helper.one.take(t.id)||!this.helper.all.take("all"))return;const i=await s(n).catch(()=>null);if(i)return i.kind==="buy"||i.kind==="sell"?[this.choose.confirm(t,i,[],!0)]:this.answer(t,n,i)}async answer(t,n,o){const a=this.desk.words(t);switch(o.kind){case"menu":return[this.home(t)];case"thanks":return[{text:a.thanks}];case"help":return[this.menus.help(t)];case"tokens":return[this.choose.list(t)];case"practice":return[this.menus.startPractice(t)];case"forget":return[this.menus.askForget(t)];case"language":return[this.menus.changeLang(t,/한국어|한글|korean/i.test(n)?"ko":/english|영어/i.test(n)?"en":void 0)]}if(!this.desk.ready(t))return[this.menus.welcome(t,a.noAccount)];switch(o.kind){case"buy":case"sell":case"plan":return[await this.next(t,{...o,purpose:o.kind})];case"pick":return[await this.next(t,o)];case"unsure":return[this.choose.confirm(t,o.guess,o.odd)];case"alert":return[await this.standing.setAlert(t,o)];case"when":{const s=await this.standing.instead(t,o);return["guess"in s?this.choose.confirm(t,s.guess,o.odd??[]):s]}case"cancel":return this.orders.cancelOpen(t,o.token?.symbol);case"leave":return[this.desk.practising(t)&&this.desk.mode==="live"?this.menus.leavePractice(t):this.menus.menu(t)];case"balance":return[await this.menus.balance(t)];case"eye":return[await this.look.eye(t)];case"deposit":return[this.menus.deposit(t)];case"withdraw":return[this.menus.withdraw(t)];case"rules":return[this.menus.rules(t)];case"alerts":return[this.standing.alerts(t)];case"plans":return[this.standing.plans(t)];case"unknown":return[this.menus.unknown(t,o.reason,o.word)]}}async next(t,n,o=this.desk.practising(t)){const{purpose:a,token:s,spend:r,fraction:i}=n;switch(a){case"buy":return s?r?(await this.orders.makeBuy(t,s,Number(r),o)).reply:this.choose.pickAmount(t,s):this.choose.pickCoin(t,{...n,purpose:a});case"sell":{const d=this.desk.money(t,o).positions,y=s??(i&&d.length===1?this.desk.tokenOf(d[0].symbol):void 0);return y?i?(await this.orders.makeSell(t,y,i,o)).reply:this.choose.pickShare(t,y):this.choose.pickHolding(t,i)}case"alert":return s?this.standing.pickAlertLine(t,s):this.choose.pickCoin(t,{...n,purpose:a});case"plan":return s?this.standing.planNext(t,s,r,n.time,o):this.choose.pickCoin(t,{...n,purpose:a})}}async onButton(t,n){const o=this.desk.store.user(t),a=await this.press(o,n);return this.asking(o,[{...a,edit:!0}])}async press(t,n){const o=this.desk.words(t),[a,s,r,i,d,y]=n.split(":");switch(a){case"menu":return this.desk.ready(t)?this.menus.menu(t):this.menus.welcome(t);case"lang":return this.menus.changeLang(t,s==="ko"||s==="en"?s:void 0);case"practice":return s==="off"?this.menus.leavePractice(t):s==="top"?this.menus.addPretendMoney(t):this.menus.startPractice(t);case"help":return this.menus.help(t);case"tokens":return this.choose.list(t);case"forget":return s==="yes"?this.menus.forget(t):this.menus.askForget(t)}if(!this.desk.ready(t))return this.menus.welcome(t,o.noAccount);const l=this.desk.tokenOf(r),$=Number(i)>0?i:void 0,P=f=>f==="p"&&t.practice?!0:f==="r"&&this.desk.hasAccount(t)?!1:void 0;switch(a){case"bal":return this.menus.balance(t);case"eye":return this.look.eye(t);case"wait":return this.look.waitForCrowd(t);case"dep":return this.menus.deposit(t);case"wd":return this.menus.withdraw(t);case"pick":if(s==="buy"||s==="alert"||s==="plan")return this.choose.pickCoin(t,{purpose:s,shelf:r,spend:$,time:St(d)});break;case"buy":{const f=P(d);if(!s||s==="c"&&l)return this.next(t,{purpose:"buy",token:l});if(s==="a"&&l&&$&&f!==void 0)return this.next(t,{purpose:"buy",token:l,spend:$},f);break}case"sell":{const f=P(d);if(!s||s==="c"&&l)return this.next(t,{purpose:"sell",token:l});if(s==="f"&&l&&Number($)<=100&&f!==void 0)return this.next(t,{purpose:"sell",token:l,fraction:Number($)/100},f);break}case"drop":return{text:o.cancelled,buttons:[[{text:o.b.menu,data:"menu"}]]};case"keep":{const f=this.desk.tokenOf(s);return f?{text:o.kept(this.desk.coin(t,f.symbol))}:{text:o.oldButton}}case"alerts":return this.standing.alerts(t);case"alert":if(s==="c"&&l)return this.next(t,{purpose:"alert",token:l});if(s==="p"&&l&&Number(i))return this.standing.setAlert(t,{token:l,pct:Math.abs(Number(i)),when:Number(i)>0?"above":"below"});if(s==="x"&&l&&$)return this.standing.setAlert(t,{token:l,price:Number($)},!0);if(s==="del")return this.desk.store.update(t.id,f=>f.alerts=f.alerts?.filter(I=>I.id!==r)),this.standing.alerts(t);break;case"plans":return this.standing.plans(t);case"plan":if(s==="s"&&l){const f=P(y);if(f!==void 0)return this.next(t,{purpose:"plan",token:l,spend:$,time:St(d)},f)}if(s==="go")return(await this.standing.offerPlan(t,r)).reply;if(s==="skip")return{text:o.planSkipped};if(s==="del")return this.desk.store.update(t.id,f=>f.plans=f.plans?.filter(I=>I.id!==r)),i?{text:o.planStopped}:this.standing.plans(t);break;case"rules":return this.menus.rules(t);case"rule":return this.menus.ruleChoices(t,s);case"set":return this.menus.setRule(t,s,r==="off"?null:Number(r))?{...this.menus.rules(t),text:o.ruleSet+this.menus.rules(t).text}:{text:o.oldButton};case"ok":return(await this.orders.approvePractice(t.id,s)).reply;case"no":return this.orders.cancel(t,s)}return{text:o.oldButton,buttons:[[{text:o.b.menu,data:"menu"}]]}}practice(t,n){const o=this.desk.store.user(t);n==="off"?this.menus.leavePractice(o):n==="top"?this.menus.addPretendMoney(o):this.menus.startPractice(o)}async offer(t,n){const o=this.desk.store.user(t);return(n.practice===!0?!o.practice:!this.desk.hasAccount(o))?{reply:{text:this.desk.words(o).noAccount}}:n.plan?this.standing.offerPlan(o,n.plan):this.orders.offerSale(o,n)}stopWatching=t=>this.menus.stopWatching(this.desk.store.user(t));setRule=(t,n,o)=>this.menus.setRule(t,n,o);openOrder=(t,n)=>this.orders.openOrder(t,n);approvePractice=(t,n)=>this.orders.approvePractice(t,n);practiceTrade=(t,n,o,a)=>this.orders.practiceTrade(t,n,o,a);practiceSend=(t,n,o,a)=>this.orders.practiceSend(t,n,o,a);onAccount=(t,n,o)=>this.phone.onAccount(t,n,o);onOrder=(t,n,o)=>this.phone.onOrder(t,n,o);onStep=(t,n)=>this.phone.onStep(t,n);eyeData=t=>this.look.eyeData(t);onBalances=(t,n,o)=>this.chain.onBalances(t,n,o);onDepositWaiting=(t,n)=>this.chain.onDepositWaiting(t,n);tick=()=>this.standing.tick();moments=()=>this.standing.moments();totals(){const t=this.desk.store.users();return{accounts:t.filter(this.desk.hasAccount).length,trades:this.desk.store.counted("trades"),practising:t.filter(n=>n.practice).length,practiceTrades:this.desk.store.counted("practiceTrades")}}}class Qo{constructor(t,n=(s,r)=>fetch(s,r),o=2e4,a=Date.now){this.chain=t,this.fetchFn=n,this.maxAgeMs=o,this.now=a}cache=new Map;readAt=-1/0;troubledSince;reading;async prices(t){return Object.fromEntries(Object.entries(await this.market(t)).map(([n,o])=>[n,o.price]))}async market(t){t.length&&this.readAt<this.now()-this.maxAgeMs&&await(this.reading??=this.readAll().finally(()=>this.reading=void 0));const n={};for(const o of t){const a=this.cache.get(o);a&&a.at>=this.now()-3e5&&(n[o]={price:a.price,day:a.day})}return n}async readAll(){const t=Array.from({length:Math.ceil(this.chain.tokens.length/30)},(o,a)=>this.chain.tokens.slice(a*30,a*30+30));(await Promise.all(t.map(o=>this.read(o).catch(()=>!1)))).every(Boolean)?(this.readAt=this.now(),this.troubledSince=void 0):this.troubledSince??=this.now()}async read(t){const n=await jt(8e3,async a=>{const s=await this.fetchFn(`https://api.dexscreener.com/tokens/v1/bsc/${t.map(r=>r.address).join(",")}`,{signal:a});return s.ok?await s.json():void 0});if(!n)return!1;const o=new Map;for(const a of n){const s=a.baseToken.address.toLowerCase(),r=Number(a.priceUsd),i=a.liquidity?.usd??0;r>0&&i>=(o.get(s)?.liquidity??0)&&o.set(s,{price:r,liquidity:i,day:a.priceChange?.h24})}for(const a of t){const s=o.get(a.address.toLowerCase());s&&this.cache.set(a.symbol,{price:s.price,day:s.day,at:this.now()})}return!0}}const Xo={USDT:1,USDC:1,USD1:1,USDe:1,WBNB:880,ETH:3900,XAN:.031,XAUM:4180,LINK:21.4,UNI:9.8,AAVE:265,WLFI:.19,PEPE:94e-7,FLOKI:71e-6,BABYDOGE:12e-10,CHEEMS:11e-7,$BANANA:.0062,MUBARAK:.027,TUT:.019,BROCCOLI:.024,哈基米:.0432,龙虾:.0118,币安人生:.152,QQQB:612,SPCXB:418,SPYB:688,CRCLB:121,MUB:141,TSLAB:402,NVDAB:188,SNDKB:96,MSTRB:334,GMEB:27.6,AAPLB:266,BNCB:14.2};class Zo{table;constructor(t=Xo){this.table={...t}}set(t,n){this.table[t]=n}async prices(t){const n={};for(const o of t)this.table[o]!==void 0&&(n[o]=this.table[o]);return n}}const Jo=/(<\/?[bi]>|<code>[\s\S]*?<\/code>|<blockquote>[\s\S]*?<\/blockquote>)/,Ct=e=>e.replace(/^<\w+>|<\/\w+>$/g,""),Ee=(e,t)=>e.replace(/&(?!(?:amp|lt|gt);)/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/█+/g,n=>ze(t,n.length*.62)),ea=e=>e.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&"),ta=(e,t)=>`<div class="paper s draw">${e.split(`
`).map(n=>n.split(/ {2,}/)).map(([n,...o])=>be(Ee(n,t),Ee(o.join(" "),t))).join("")}</div>`;function Jt(e,t,n=!1){let o="",a="";const s=()=>{a.trim()&&(o+=`<span class="t">${a.replace(/^\n+|\n+$/g,"")}</span>`),a=""};for(const r of e.split(Jo))if(r.startsWith("<blockquote>"))s(),o+=ta(Ct(r),t);else if(r.startsWith("<code>")){const i=Ct(r);a+=n?`<button type="button" class="say" data-say="${ce(ea(i))}">${Ee(i,t)}</button>`:`<code>${Ee(i,t)}</code>`}else a+=/^<\/?[bi]>$/.test(r)?r:Ee(r,t);return s(),o}const na={title:"AnomaEASY: everyone sees the trade, no one sees you",about:"A Telegram bot for private trading on BNB Chain. The public record shows what was traded, never who did it. Try the real bot on this page with pretend money.",otherLang:"한국어",langLabel:"Change language",nav:{seen:"What others see",how:"How it works",limits:"What it cannot hide"},source:"Source code",wallet:{have:"Your wallet is in this browser.",open:"Open it"},paper:{cap:"BNB Chain public record",anyone:"anyone can read",time:"Time",paid:"Paid",got:"Got",trader:"Trader",hidden:"hidden"},eyes:{mine:"You see",others:"Others see"},film:{name:"The film about AnomaEASY",close:"Close",subtitles:{en:"English",ko:"Korean"}},hero:{one:"Everyone sees the trade.",two:["No one sees ","you","."],sub:"A Telegram bot that buys and sells memecoins, stocks and coins on BNB Chain. Other bots leave your wallet address on every trade. This one leaves a black bar.",telegram:"Open in Telegram",app:"Open the app",film:"Watch the film",length:"2:16",soon:"The bot’s server is not switched on yet. Its real code already runs in the chat on this page, and the app works on its own.",out:"This is all that gets out",outYours:"You just traded. With real money, this is all that would get out",outNote:"An ordinary bot writes your wallet address where the black bar is.",example:"example",now:"just now",own:"Only you see this side",shut:"Others see none of this side",real:"This is the bot’s real code, running inside this page."},chat:{label:"Try the bot",bot:"bot",live:"live prices, pretend money",made:"example prices, pretend money",again:"Start over",placeholder:"Type to the bot",send:"Send",typing:"The bot is typing",failed:"Something went wrong here. Please try that again.",first:["buy 10 PEPE","buy 25 Tesla","alert BNB +5%"],traded:["stranger","balance"],fallen:["stranger","buy 5 BNB every day at 9","limits"],fall:(e,t)=>`Make ${e} fall ${t}%`,fell:(e,t)=>`You made ${e} fall ${t}%, on this page only`},look:{head:"Now look yourself up",sub:"Anyone can search any address on BNB Chain. No login, no permission, and you never find out who did.",example:"This is an example. Make a trade in the chat above, and your own will be here.",yours:"These are the practice trades you just made above. With real money it would look like this.",address:"example address",ordinary:"With an ordinary trading bot",here:"With AnomaEASY",in:"Money in",bought:"Trades",holds:"Holds now",result:"Winning or losing",into:e=>`${e} USDT into AnomaPay`,came:e=>`${e} USDT`,ordinaryNote:"Whoever finds this address sees all of it, forever, and can copy each trade as it happens.",hereNote:"They see that money went into AnomaPay. The trail ends there.",copy:'Copying is automatic by now. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode’s public guide</a> builds a BNB Chain bot that repeats the purchases of any wallet you point it at.'},hide:{head:"How well hidden?<br>The bot tells you.",sub:"Hiding is not yes or no. If you put money in and trade a minute later, a stranger can guess that it was you. Wait, and others trade in the meantime.",put:"I put in 100 USDT and trade",later:"later",amounts:["10 USDT","100 USDT"],waits:["1 minute","10 minutes","1 hour","6 hours","1 day","3 days","1 week"],wait:"How long you wait",amount:"How much you trade",ask:"Could a stranger tell that it was me?",dots:(e,t)=>e==="0"?"Nobody else leaves a hidden record in that time.":e==="1"?"Other people leave about one hidden record in that time.":`Other people leave about ${e} hidden records in that time. ${t>1?`Each dot stands for ${t}.`:"Each dot is one of them."}`,find:"Which one is you?",counted:(e,t,n)=>`Counted on BNB Chain just now: ${e} hidden records, ${t} from the last 24 hours, ${n} from the last 7 days.`,older:(e,t,n)=>`Counted on BNB Chain on December 22, 2026: ${e} hidden records, ${t} from 24 hours, ${n} from 7 days.`,rule:"This is the same rule the bot uses. It is a rule of thumb, not a proof."},steps:{head:"From Start to your first trade",sub:"Five taps to a first practice trade. With real money it is sixteen, besides the steps at your exchange. Six of them are for writing down and proving your 24 words.",list:[["Open an account","One tap. No name, no email, no waiting. The key that moves money is made on your phone and stays there."],["Put in a little USDT","Send it to your own deposit address from an exchange or a wallet. The bot tells you when it is there, and one tap moves it in. The first time, that address also needs about a cent of BNB for the network fee."],["Order in the chat, approve on the phone","Type “buy 10 PEPE” or tap a button. The phone shows what you get, what it costs and what others will see. Only the yellow button moves money."],["Look back as a stranger","About a minute later the trade is done. One switch shows your account the way everyone else sees it."]],alt:["The screen after opening an account","The deposit screen","The approval screen with its yellow button","The account as others see it, with black bars"]},who:{head:"The bot can look.<br>Only your phone can pay.",sub:"The bot’s server keeps keys that open your balance, so it can warn you in time. The key that signs a payment is made on your phone and never leaves it.",cols:["What you have","What you trade","Who you are","Can spend it"],rows:[["You","all of it","all of it","only you know","Yes, with the yellow button"],["The bot’s server","sees it, to warn you in time","sees it","your Telegram number","No"],["Telegram","only what the chat says","only what the chat says","your Telegram account","No"],["AnomaPay’s servers","only what a trade uses","see it, to make the proof","an account without a name","No"],["Everyone else","#","the trade, without a name","#","No"]],prove:"Do not take our word for it",proveSub:"<code>npm run prove:server</code> opens an account the way a phone does, takes everything the server was given, and tries to spend with it. It cannot.",cases:'A bot that can sign for you can be made to sign for someone else. Attackers drained 3 million dollars from 11 users of <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a> in September 2024, and 953,000 dollars from 48 wallets of <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> users in October 2026. Both promised to pay it back.'},first:{head:"It speaks first.<br>It never trades alone.",sub:"Prices move while you work and while you sleep. The bot watches, tells you, and waits for your answer.",note:"Three of its real messages, with example numbers.",shelf:e=>`${e} things to trade`,shelfSub:"All paid in USDT, all inside AnomaPay. Tap one to try it in the chat.",memes:"Memecoins",stocks:"Stocks",coins:"Coins and gold"},limits:{head:"What it cannot hide",sub:"Better to hear it here than to find out later.",list:[["The trade itself","What was swapped, how much and when stands in the public record. Only the name is missing."],["Money going in and out","Your deposit address and the address you send to are ordinary ones. Everyone can see them, and the amounts."],["A small crowd","AnomaPay on BNB Chain is young. When few people trade, a guess is easier. That is why the bot counts them for you."],["AnomaPay’s own servers","They make the proof that hides you, so they see the trade and can tell that two trades belong to one account. They get no name, and no key that signs."],["The bot’s server","It can read your balance, and the app inside Telegram comes from it. Someone who breaks in cannot pay with what is there, but could show you a changed app the next time you open it."],["Telegram","It keeps chats with bots on its servers, so it could read your orders and the bot’s answers. If you use the app without the bot, neither Telegram nor the bot’s server sees anything. Then nobody warns you either."]]},ask:{head:"Questions",list:[["Did Anoma or Binance make this?","No. AnomaEASY is an independent, open-source project. It uses AnomaPay’s public servers and Anoma’s open-source toolkit. The stock tokens are Binance’s."],["What does it cost?","The bot takes nothing. AnomaPay charges a fee for putting a trade on the chain. It was about 0.03 USDT when we traded for real. The app shows the fee before you approve."],["How long does a trade take?","About a minute. That is how long AnomaPay needs for the proof that hides you, so this is not a tool for being first. You can close the app, and the bot tells you when it is done."],["What if I lose my phone?","Your 24 words bring everything back on a new one. Without the words nobody can do that: not the bot, and not us."],["What if the bot disappears?","Your money is in AnomaPay, not with the bot. The app works without it in any browser, and all of the code is public."],["Where does it work?","Wherever AnomaPay serves. It does not serve the United States, for example. Practice works everywhere."],["Should I use a lot of money?","No. This is new and nobody has audited it. A real deposit and a real trade have gone through, with very little money. Start like that."]]},end:{head:"Let them look.",sub:"The trade is there for everyone. You are not.",unofficial:"Independent and open source, with no fee of its own. Not made by Anoma, AnomaPay, Binance or Telegram. For adults (18+) and personal use.",entry:"An entry to the BNB Chain Privacy Hackathon, AnomaPay track.",licence:"MIT licence"}},oa={title:"AnomaEASY: 거래는 보여도, 당신은 안 보입니다",about:"BNB Chain에서 신원을 남기지 않고 거래하는 텔레그램 봇입니다. 공개 기록에는 무엇을 거래했는지만 남습니다. 이 페이지에서 가짜 돈으로 진짜 봇을 써 보세요.",otherLang:"English",langLabel:"언어 바꾸기",nav:{seen:"남에게 보이는 것",how:"쓰는 순서",limits:"숨겨 주지 못하는 것"},source:"소스 코드",wallet:{have:"이 브라우저에 내 지갑이 있습니다.",open:"지갑 열기"},paper:{cap:"BNB Chain 공개 기록",anyone:"누구나 봄",time:"시각",paid:"낸 것",got:"받은 것",trader:"거래한 사람",hidden:"가려짐"},eyes:{mine:"내 눈",others:"남의 눈"},film:{name:"AnomaEASY 소개 영상",close:"닫기",subtitles:{en:"영어",ko:"한국어"}},hero:{one:"거래는 보여도,",two:["","당신","은 안 보입니다."],sub:"BNB Chain에서 밈코인, 주식, 코인을 사고파는 텔레그램 봇입니다. 다른 봇은 거래마다 내 지갑 주소를 남깁니다. 이 봇이 남기는 것은 검은 줄뿐입니다.",telegram:"텔레그램에서 열기",app:"앱 열기",film:"영상 보기",length:"2분 16초",soon:"봇 서버는 아직 켜지 않았습니다. 진짜 봇 코드는 이 페이지의 대화창에서 이미 돌고 있고, 앱은 혼자서도 됩니다.",out:"밖으로 나가는 것은 이게 전부입니다",outYours:"방금 거래하셨습니다. 진짜 돈이었다면 밖으로 나가는 것은 이게 전부입니다",outNote:"보통 봇은 검은 줄 자리에 내 지갑 주소를 적습니다.",example:"예시",now:"방금",own:"이쪽은 나만 봅니다",shut:"남들은 이쪽을 전혀 못 봅니다",real:"진짜 봇 코드가 이 페이지 안에서 돌고 있습니다."},chat:{label:"봇 써 보기",bot:"봇",live:"진짜 가격, 가짜 돈",made:"예시 가격, 가짜 돈",again:"처음부터",placeholder:"봇에게 보내기",send:"보내기",typing:"봇이 쓰는 중",failed:"여기서 문제가 생겼습니다. 다시 한 번 해 주세요.",first:["페페 10달러 사","테슬라 25달러 사","비앤비 5% 오르면 알려줘"],traded:["남의 눈","잔고"],fallen:["남의 눈","매일 9시 비앤비 5달러 사줘","한도"],fall:(e,t)=>`${e} ${t}% 떨어뜨려 보기`,fell:(e,t)=>`${e} 가격을 ${t}% 떨어뜨렸습니다. 이 페이지에서만 그렇습니다`},look:{head:"이제 나를 검색해 보세요",sub:"BNB Chain에서는 누구나 아무 주소나 검색할 수 있습니다. 로그인도 허락도 필요 없고, 누가 봤는지 나는 알 수 없습니다.",example:"이것은 예시입니다. 위 대화창에서 거래해 보면 그 거래가 여기에 나옵니다.",yours:"위에서 방금 하신 연습 거래입니다. 진짜 돈이었다면 이렇게 보입니다.",address:"예시 주소",ordinary:"보통 거래 봇을 썼다면",here:"AnomaEASY를 썼다면",in:"들어온 돈",bought:"거래",holds:"지금 가진 것",result:"손익",into:e=>`AnomaPay에 ${e} USDT 넣음`,came:e=>`${e} USDT`,ordinaryNote:"이 주소를 찾은 사람은 전부를 계속 볼 수 있고, 거래할 때마다 따라 할 수 있습니다.",hereNote:"AnomaPay에 돈이 들어간 것까지는 보입니다. 흔적은 거기서 끝납니다.",copy:'따라 사기는 이미 자동입니다. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode의 공개 안내서</a>대로 하면, 정해 둔 지갑이 사는 것을 그대로 따라 사는 BNB Chain 봇이 만들어집니다.'},hide:{head:"얼마나 잘 숨었는지도<br>봇이 말해 줍니다",sub:"숨는다는 것은 되고 안 되고의 문제가 아닙니다. 돈을 넣고 1분 뒤에 거래하면 남이 나라고 짐작할 수 있습니다. 기다리면 그사이 다른 사람들도 거래합니다.",put:"100 USDT를 넣고, 거래는",later:"뒤에",amounts:["10 USDT","100 USDT"],waits:["1분","10분","1시간","6시간","하루","3일","일주일"],wait:"기다리는 시간",amount:"거래하는 금액",ask:"남이 나라는 것을 알 수 있을까요?",dots:(e,t)=>e==="0"?"그사이 숨은 기록을 남기는 다른 사람이 없습니다.":`그사이 다른 사람들이 숨은 기록을 ${e}개쯤 남깁니다. 점 하나가 ${t>1?`${t}개`:"기록 하나"}입니다.`,find:"어느 것이 나일까요?",counted:(e,t,n)=>`방금 BNB Chain에서 센 숫자입니다. 숨은 기록 ${e}개, 그중 최근 24시간 ${t}개, 최근 7일 ${n}개.`,older:(e,t,n)=>`2026년 12월 22일에 BNB Chain에서 센 숫자입니다. 숨은 기록 ${e}개, 그중 24시간 ${t}개, 7일 ${n}개.`,rule:"봇이 쓰는 것과 같은 규칙입니다. 어림셈이지 증명은 아닙니다."},steps:{head:"시작부터 첫 거래까지",sub:"첫 연습 거래까지 다섯 번 누릅니다. 진짜 돈이면 거래소에서 누르는 것을 빼고 열여섯 번이고, 그중 여섯 번은 24개 단어를 적고 확인하는 데 씁니다.",list:[["계좌를 엽니다","한 번 누르면 됩니다. 이름도 이메일도 기다림도 없습니다. 돈을 움직이는 열쇠는 내 폰에서 만들어지고 거기에만 있습니다."],["USDT를 조금 넣습니다","거래소나 지갑에서 내 입금 주소로 보냅니다. 도착하면 봇이 알려 주고, 한 번 누르면 숨은 계좌로 옮겨집니다. 처음 한 번은 네트워크 수수료로 BNB도 1센트어치쯤 필요합니다."],["대화창에서 주문하고 폰에서 승인합니다","“페페 10달러 사”라고 보내거나 버튼을 누릅니다. 받을 것, 드는 돈, 남에게 보일 것이 폰에 나옵니다. 돈을 움직이는 것은 노란 버튼뿐입니다."],["남의 눈으로 돌아봅니다","1분쯤 뒤 거래가 끝납니다. 스위치를 한 번 누르면 내 계좌가 남들에게 보이는 모습 그대로 나옵니다."]],alt:["계좌를 연 뒤의 화면","입금 화면","노란 버튼이 있는 승인 화면","검은 줄로 가려진, 남에게 보이는 내 계좌"]},who:{head:"봇은 볼 수만 있습니다.<br>돈은 내 폰만 움직입니다.",sub:"봇 서버에는 잔고를 열어 보는 열쇠가 있습니다. 그래서 제때 알려 줄 수 있습니다. 돈을 보내는 서명 열쇠는 내 폰에서 만들어지고 밖으로 나가지 않습니다.",cols:["가진 것","거래 내용","내가 누구인지","돈을 쓸 수 있나"],rows:[["나","전부","전부","나만 압니다","예, 노란 버튼으로"],["봇 서버","제때 알리려고 봅니다","봅니다","텔레그램 번호","아니요"],["텔레그램","대화에 나온 만큼만","대화에 나온 만큼만","내 텔레그램 계정","아니요"],["AnomaPay 서버","거래에 쓰는 만큼만","증명을 만드느라 봅니다","이름 없는 계좌 하나","아니요"],["그 밖의 모두","#","이름 없는 거래만","#","아니요"]],prove:"말로만 믿지 마세요",proveSub:"<code>npm run prove:server</code>는 폰이 하는 그대로 계좌를 열고, 서버가 받은 것을 전부 꺼내 그것으로 돈을 써 보려 합니다. 쓸 수 없습니다.",cases:'나 대신 서명할 수 있는 봇은 남을 위해 서명하게 될 수도 있습니다. 2024년 9월에는 <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a> 이용자 11명에게서 300만 달러가, 2026년 10월에는 <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> 이용자의 지갑 48개에서 95만 3천 달러가 빠져나갔습니다. 두 곳 모두 돌려주겠다고 했습니다.'},first:{head:"먼저 말을 걸지만,<br>혼자 거래하지는 않습니다",sub:"가격은 일할 때도 잘 때도 움직입니다. 봇은 지켜보다가 알려 주고, 대답을 기다립니다.",note:"봇이 실제로 보내는 메시지 세 개입니다. 숫자는 예시입니다.",shelf:e=>`거래할 수 있는 것 ${e}가지`,shelfSub:"모두 USDT로 값을 치르고, 모두 AnomaPay 안에서 거래합니다. 누르면 대화창에서 바로 해 볼 수 있습니다.",memes:"밈코인",stocks:"주식",coins:"코인과 금"},limits:{head:"숨겨 주지 못하는 것",sub:"나중에 알게 되는 것보다 여기서 듣는 편이 낫습니다.",list:[["거래 자체","무엇을 얼마나 언제 바꿨는지는 공개 기록에 남습니다. 빠지는 것은 이름뿐입니다."],["들어오고 나가는 돈","입금 주소와 돈을 보내는 주소는 보통 주소입니다. 주소도 금액도 누구나 볼 수 있습니다."],["아직 적은 사람 수","BNB Chain의 AnomaPay는 나온 지 얼마 안 됐습니다. 거래하는 사람이 적으면 짐작하기 쉽습니다. 그래서 봇이 대신 세어 줍니다."],["AnomaPay 서버","나를 가리는 증명을 여기서 만들기 때문에 거래 내용을 보고, 두 거래가 한 계좌의 것임을 알 수 있습니다. 이름과 서명 열쇠는 받지 않습니다."],["봇 서버","내 잔고를 읽을 수 있고, 텔레그램 안의 앱도 여기서 옵니다. 누가 침입해도 거기 있는 것으로 돈을 보낼 수는 없지만, 다음에 열 때 가짜 앱을 보여 줄 수는 있습니다."],["텔레그램","봇과의 대화는 텔레그램 서버에 남으므로, 텔레그램은 내 주문과 봇의 대답을 볼 수 있습니다. 봇 없이 앱만 쓰면 봇 서버도 텔레그램도 아무것도 못 봅니다. 대신 제때 알려 주는 사람도 없습니다."]]},ask:{head:"자주 묻는 것",list:[["Anoma나 Binance가 만든 것인가요?","아닙니다. AnomaEASY는 독립적으로 만든 공개 소스 프로젝트입니다. AnomaPay의 공개 서버와 Anoma의 공개 도구를 씁니다. 주식 토큰은 Binance의 것입니다."],["비용은 얼마인가요?","봇은 아무것도 받지 않습니다. 거래를 체인에 올리는 수수료를 AnomaPay가 받습니다. 진짜 돈으로 거래해 봤을 때 0.03 USDT쯤이었습니다. 승인하기 전에 앱이 수수료를 보여 줍니다."],["거래는 얼마나 걸리나요?","1분쯤 걸립니다. 나를 가리는 증명을 AnomaPay가 만드는 시간입니다. 그래서 남보다 먼저 사는 용도로는 맞지 않습니다. 앱을 닫아도 되고, 끝나면 봇이 알려 줍니다."],["폰을 잃어버리면요?","24개 단어가 있으면 새 폰에서 전부 되찾습니다. 단어가 없으면 봇도, 만든 사람도 되찾아 줄 수 없습니다."],["봇이 사라지면요?","돈은 봇이 아니라 AnomaPay 안에 있습니다. 앱은 봇 없이도 아무 브라우저에서나 되고, 코드는 전부 공개되어 있습니다."],["어디서 쓸 수 있나요?","AnomaPay가 서비스하는 곳에서 됩니다. 예를 들어 미국에서는 안 됩니다. 연습은 어디서나 됩니다."],["큰돈을 넣어도 되나요?","아니요. 새로 만든 것이고 보안 감사를 받지 않았습니다. 아주 적은 돈으로 진짜 입금과 진짜 거래까지는 해 봤습니다. 그 정도로 시작하세요."]]},end:{head:"볼 테면 보라고 하세요.",sub:"거래는 누구에게나 보입니다. 당신은 안 보입니다.",unofficial:"독립적으로 만든 공개 소스이며, 따로 받는 수수료가 없습니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 성인(18세 이상)의 개인 용도로만 쓸 수 있습니다.",entry:"BNB Chain Privacy Hackathon, AnomaPay 트랙 출품작입니다.",licence:"MIT 라이선스"}},X={en:na,ko:oa},Ce=kn(wn),it="https://github.com/mycyi1994-hash/BinanceHACK",aa="0x1234567890abcdef1234567890abcdef12345678",ct=e=>`<svg viewBox="0 0 64 64" width="${e}" height="${e}" aria-hidden="true"><path d="M12 6h40a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H30L16 60V50h-4a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z" fill="#ffe11c"/><path d="M15 22l34-1 .4 13.4L15.4 35.4z" fill="#131417"/></svg>`,en=(e,t)=>`<div class="seg eyes" id="${t}" data-at="0">${[X[e].eyes.mine,X[e].eyes.others].map((n,o)=>`<button type="button" data-at="${o}" aria-pressed="${o===0}">${n}</button>`).join("")}</div>`,tn=(e,t)=>{const n=X[e].hero,o=`<a class="pill${t.on?" soft":""}" href="./app/">${n.app}</a>`;return`${t.on?`<a class="pill" href="${ce(t.link)}">${n.telegram}</a>`:""}${o}<a class="pill soft film" href="${Ue}AnomaEASY.mp4">${Se("play",18)}${n.film}<small>${n.length}</small></a>`},Ue="./film/",sa=e=>{const t=X[e].film,n=o=>`<track kind="captions" srclang="${o}" label="${t.subtitles[o]}" src="${Ue}${o}.vtt"${o===e?" default":""}>`;return`<button type="button" class="round" aria-label="${t.close}">${Se("x",22)}</button><video controls playsinline poster="${Ue}poster.webp" src="${Ue}AnomaEASY.mp4">${n("en")}${n("ko")}</video>`},nn={time:"18:42:07",paid:"3 USDT",got:"742,500 PEPE"},bt=(e,t)=>{const n=X[e].paper;return`<div class="paper draw"><div class="cap"><span>${n.cap}</span><span>${n.anyone}</span></div>${be(n.time,`${ce(t.time)}<small>${ce(t.note)}</small>`)}${be(n.paid,ce(t.paid))}${be(n.got,ce(t.got))}${be(n.trader,ze(n.hidden))}</div>`},ra=(e,t)=>{const n=X[e],[o,a,s]=n.hero.two;return`
<header class="hero">
  <div class="out">
    <div class="bar-top">
      <a class="name" href="./">${ct(34)}<b>AnomaEASY</b></a>
      <nav>${["seen","how","limits"].map(r=>`<a href="#${r}">${n.nav[r]}</a>`).join("")}</nav>
    </div>
    <div class="say-it">
      <h1>${n.hero.one}<br>${o}<span class="mine secret" id="secret">${a}</span>${s}</h1>
      <p class="lead">${n.hero.sub}</p>
      <div class="ways">${tn(e,t)}</div>
      ${t.on?"":`<p class="small sub note">${n.hero.soon}</p>`}
    </div>
    <div class="slot">
      <p class="told"><b id="outcap">${n.hero.out}</b><small class="small sub">${n.hero.outNote}</small></p>
      <div class="slips" id="slips">${bt(e,{...nn,note:n.hero.example})}</div>
    </div>
  </div>
  <div class="in" id="in">
    <div class="bar-top">
      <span class="own" id="own">${n.hero.own}</span>
      <span class="tools"><button type="button" id="lang" lang="${e==="ko"?"en":"ko"}" aria-label="${n.langLabel}">${n.otherLang}</button><a href="${it}">${n.source}</a></span>
    </div>
    ${en(e,"eyes")}
    <section class="chat" id="try" aria-label="${n.chat.label}">
      <div class="chat-top">${ct(38)}<span><b>AnomaEASY</b><small id="prices">${n.chat.live}</small></span><button type="button" class="round" id="again" aria-label="${n.chat.again}" title="${n.chat.again}">${Se("again",20)}</button></div>
      <div class="log" id="log" role="log" aria-live="polite"></div>
      <div class="chips" id="chips"></div>
      <form id="ask" autocomplete="off"><input id="line" type="text" maxlength="200" enterkeyhint="send" autocapitalize="off" spellcheck="false" placeholder="${n.chat.placeholder}" aria-label="${n.chat.placeholder}"><button aria-label="${n.chat.send}">${Se("up",20,2.4)}</button></form>
    </section>
    <p class="small real">${n.hero.real}</p>
  </div>
</header>`},ia=e=>({own:!1,came:100,trades:[{at:"18:42",paid:"3 USDT",got:"742,500 PEPE"},{at:"09:15",paid:"25 USDT",got:`0.0621 ${ue(ve("TSLAB",e))}`}],holds:["742,500 PEPE",`0.0621 ${ue(ve("TSLAB",e))}`,"72 USDT"],change:"+4.2%"}),ft=(e,t=ia(e))=>{const n=X[e].look,o=d=>ze(X[e].paper.hidden,d),a=d=>d.map(y=>`<span class="open">${y}</span>`).join(""),s=t.trades.length>4?[`+${t.trades.length-4}`]:[],r=[...t.trades.slice(0,4).map(d=>`<small>${ce(d.at)}</small>${ce(d.paid)} → ${ce(d.got)}`),...s],i=(d,y,l,$)=>`<div class="answer ${$}"><h3>${d}</h3><div class="paper">${y.join("")}</div><p>${l}</p></div>`;return i(n.ordinary,[be(n.in,a([n.came(String(t.came))])),be(n.bought,a(r)),be(n.holds,a(t.holds.map(ce))),be(n.result,a([ce(t.change)]))],n.ordinaryNote,"naked")+i(n.here,[be(n.in,`<span>${n.into(String(t.came))}</span>`),be(n.bought,o(12)),be(n.holds,o(8)),be(n.result,o(4))],n.hereNote,"hidden")},ca=e=>{const t=X[e].look;return`
<section class="look night" id="seen">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <div class="find">${Se("search",26)}<span class="num">${aa}</span><small>${t.address}</small></div>
    <p class="whose" id="whose">${t.example}</p>
    <div class="answers" id="answers">${ft(e)}</div>
    <p class="copy small">${t.copy}</p>
  </div>
</section>`},dt=[1,10,60,360,1440,4320,10080],da=[10,100],la=100,ua={total:11659,day:18,week:280},ha=(e,t)=>Math.round(e<=1440?t.day*e/1440:t.day+(t.week-t.day)*(e-1440)/8640);function pa(e,t){const n=Math.max(1,Math.ceil(e/900)),o=Math.ceil(e/n)+1,a=Math.min(12,94/Math.sqrt(o)),s=Math.floor(o*.42),r=Array.from({length:o},(i,d)=>{const y=a*Math.sqrt(d+.5)-(o===1?a*.7:0),l=d*2.399963;return`<circle cx="${(y*Math.cos(l)).toFixed(1)}" cy="${(y*Math.sin(l)).toFixed(1)}" r="${(a*.62).toFixed(2)}"${d===s?' class="you"':""}/>`});return`<svg viewBox="-100 -100 200 200" role="img" aria-label="${ce(t)}">${r.join("")}</svg>`}function on(e,t,n,o){const a=X[e].hide,s=o??ua,r=ha(dt[t],s),i=dt[t]*6e4,d=Yt({at:i,cash:da[n]},[{at:0,amount:la}],r),y=mt[e].eye,l=P=>P.toLocaleString("en-US"),$=a.dots(l(r),Math.max(1,Math.ceil(r/900)));return{say:`<p class="level" data-level="${d.level}">${y.level[d.level].trim()}</p><div class="meter" data-level="${d.level}"><i></i><i></i><i></i></div><p>${y.why(d,"trade")}</p>`,dots:$,crowd:pa(r,$),counted:(o?a.counted:a.older)(l(s.total),l(s.day),l(s.week)),waited:a.waits[t]}}const He=4,ma=e=>{const t=X[e].hide,n=on(e,He,0);return`
<section class="hide" id="hidden">
  <div class="wrap split">
    <div class="ask-it">
      <h2>${t.head}</h2>
      <p class="lead">${t.sub}</p>
      <div class="panel">
        <label for="wait">${t.put} <b id="waited">${n.waited}</b> ${t.later}</label>
        <input type="range" id="wait" min="0" max="${dt.length-1}" step="1" value="${He}" aria-label="${t.wait}" aria-valuetext="${n.waited}">
        <div class="ends small sub"><span>${t.waits[0]}</span><span>${t.waits.at(-1)}</span></div>
        <div class="line-of"><span class="sub">${t.amount}</span><div class="seg" id="size" data-at="0">${t.amounts.map((o,a)=>`<button type="button" data-at="${a}" aria-pressed="${a===0}">${o}</button>`).join("")}</div></div>
        <div class="verdict"><p class="sub">${t.ask}</p><div id="verdict" aria-live="polite">${n.say}</div></div>
      </div>
      <p class="small sub">${t.rule}</p>
    </div>
    <div class="crowd-side">
      ${en(e,"crowdeyes")}
      <div class="crowd-dots" id="crowd">${n.crowd}</div>
      <p class="which" id="which" aria-hidden="true">${t.find}</p>
      <p class="sub" id="dots">${n.dots}</p>
      <p class="small sub num" id="counted">${n.counted}</p>
    </div>
  </div>
</section>`},ba=["open","deposit","approve","others"],fa=e=>{const t=X[e].steps;return`
<section class="steps" id="how">
  <div class="wrap"><div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div></div>
  <ol class="phones">${t.list.map(([n,o],a)=>`<li><img src="./shots/${e}-${ba[a]}.webp" width="390" height="844" loading="lazy" decoding="async" alt="${ce(t.alt[a])}"><h3><i>${a+1}</i>${n}</h3><p>${o}</p></li>`).join("")}</ol>
</section>`},ya=e=>{const t=X[e].who,n=ze(X[e].paper.hidden,7),o=a=>a==="#"?n:a;return`
<section class="who">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <table><thead><tr><td></td>${t.cols.map(a=>`<th scope="col">${a}</th>`).join("")}</tr></thead>
    <tbody>${t.rows.map(([a,...s],r)=>`<tr><th scope="row">${a}</th>${s.map((i,d)=>`<td data-col="${ce(t.cols[d])}">${r===0&&d===3?`<b class="mine">${i}</b>`:o(i)}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <div class="cards"><div><h3>${t.prove}</h3><p>${t.proveSub}</p></div><p>${t.cases}</p></div>
  </div>
</section>`},ga=e=>{const t=X[e].first,n=mt[e],o=i=>ve(i,e,Ce.tokens.find(d=>d.symbol===i)),a=[["03:12",n.stop(o("PEPE"),-11.4,10,8.86,10)],["09:00",n.planDue(o("WBNB"),5,n.when({every:"day",hour:9,minute:0}),871.2)],["14:26",n.alertHit(o("TSLAB"),440,440.6,4.6)]],r=[["meme",t.memes],["stock",t.stocks],["coin",t.coins]].map(([i,d])=>({title:d,coins:et(Ce,i,e)}));return`
<section class="first">
  <div class="wrap split">
    <div><h2>${t.head}</h2><p class="lead">${t.sub}</p><p class="small">${t.note}</p></div>
    <ul class="notes">${a.map(([i,d])=>`<li><span class="who-says">${ct(20)}AnomaEASY<time>${i}</time></span><p>${Jt(d.replace(/\n+/g,`
`),X[e].paper.hidden)}</p></li>`).join("")}</ul>
  </div>
  <div class="wrap shelf">
    <div class="two"><h3>${t.shelf(r.reduce((i,d)=>i+d.coins.length,0))}</h3><p>${t.shelfSub}</p></div>
    ${r.map(i=>`<div class="row"><b>${i.title}</b><span>${i.coins.map(d=>`<button type="button" data-coin="${ce(d.symbol)}"><i aria-hidden="true">${d.emoji}</i>${ce(ue(d))}</button>`).join("")}</span></div>`).join("")}
  </div>
</section>`},wa=e=>{const t=X[e].limits;return`
<section class="limits" id="limits">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <dl>${t.list.map(([n,o])=>`<div><dt>${n}</dt><dd>${o}</dd></div>`).join("")}</dl>
  </div>
</section>`},ka=e=>{const t=X[e].ask;return`
<section class="questions">
  <div class="wrap split">
    <h2>${t.head}</h2>
    <div>${t.list.map(([n,o])=>`<details><summary>${n}${Se("plus",22)}</summary><p>${o}</p></details>`).join("")}</div>
  </div>
</section>`},$a=(e,t)=>{const n=X[e];return`
<footer class="end night">
  <div class="wrap">
    <div class="last"><div><h2>${n.end.head}</h2><p class="lead">${n.end.sub}</p><div class="ways">${tn(e,t)}</div></div>${bt(e,{...nn,note:""})}</div>
    <div class="fine small"><p>${n.end.unofficial}</p><p>${n.end.entry}</p><p><a href="${it}">${n.source}</a> · <a href="${it}/blob/HEAD/LICENSE">${n.end.licence}</a></p></div>
  </div>
</footer>`},va=(e,t)=>`<a class="strip gone" id="have" href="./app/"><span>${X[e].wallet.have}</span><b>${X[e].wallet.open}${Se("chev",16,2.4)}</b></a>`+ra(e,t)+`<main>${ca(e)}${ma(e)}${fa(e)}${ya(e)}${ga(e)}${wa(e)}${ka(e)}</main>`+$a(e,t),$e=1,lt=e=>new Promise(t=>void setTimeout(t,e));class xa{live=new Qo(Ce);made=new Zo;last=new Map;example=new Set;pushed=new Map;get invented(){return this.example.size>0}push(t,n){this.pushed.set(t,(this.pushed.get(t)??1)*n)}async prices(t){const n={},o=await Promise.race([this.live.prices(t).catch(()=>n),lt(4e3).then(()=>n)]),a=await this.made.prices(t),s={};for(const r of t){o[r]!==void 0&&!this.example.has(r)?this.last.set(r,o[r]):!this.last.has(r)&&a[r]!==void 0&&(this.example.add(r),this.last.set(r,a[r]));const i=this.last.get(r);i!==void 0&&(s[r]=i*(this.pushed.get(r)??1))}return s}}class Aa{constructor(t,n,o,a){this.at=t,this.changed=a,this.engine=new Go({store:this.store,sealer:{seal:s=>s,fits:()=>!0},chain:Ce,prices:this.prices,mode:"practice",crowd:o}),this.engine.see($e,n),this.engine.setZone($e,Intl.DateTimeFormat().resolvedOptions().timeZone),t.log.replaceChildren(),t.chips.replaceChildren()}store=new Ro;prices=new xa;engine;busy=!1;pushed=!1;over=!1;last=0;get lang(){return this.store.user($e).lang??"en"}get book(){return this.store.user($e).practice}worth=t=>this.prices.prices(t);async start(){this.own("/start"),await this.answer(()=>this.engine.onStart($e,"practice"),!1)}stop(){this.over=!0}async say(t){if(!t.trim()||this.busy)return;const n=this.own(t.trim());await this.answer(async()=>{const o=await this.engine.onText($e,t.trim());return o.some(a=>a.wipe)&&n.remove(),o})}async pick(t){this.busy||(this.own(ue(ve(t,this.lang))),await this.answer(async()=>(await this.engine.onButton($e,`buy:c:${t}`)).map(n=>({...n,edit:!1}))))}async tick(){if(this.busy)return;const t=await this.engine.tick().catch(()=>[]);if(!this.over){for(const{reply:n,told:o}of t)this.put(n),o();t.length&&this.after()}}own(t){const n=document.createElement("div");return n.className="m me come",n.innerHTML=`<span class="t">${ce(t)}</span>`,this.add(n),n}add(t){const{log:n}=this.at;for(n.append(t);n.children.length>60;)n.firstElementChild.remove();this.show(t)}show(t){const{log:n}=this.at,o=t.offsetHeight>n.clientHeight-80;n.scrollTo({top:o?t.offsetTop-n.offsetTop-12:n.scrollHeight,behavior:n.children.length>2?"smooth":"auto"})}async answer(t,n=!0,o){this.busy=!0;const a=xe(this.book?.trail??[]),s=document.createElement("div");!o&&n&&(s.className="m bot typing",s.setAttribute("aria-label",X[this.lang].chat.typing),s.innerHTML="<i></i><i></i><i></i>",this.add(s));let r=[];try{[r]=await Promise.all([t(),n?lt(o?160:420):void 0])}catch(d){console.error(d),r=[{text:X[this.lang].chat.failed}]}finally{s.remove(),this.busy=!1}if(this.over)return;for(const d of r)this.put(d,d.replaces?this.message(this.store.order(d.replaces)?.messageId):d.edit?o:void 0);const i=xe(this.book?.trail??[]);this.after(i&&i!==a?i:void 0)}message(t){return this.at.log.querySelector(`[data-id="${t}"]`)??void 0}put(t,n){const o=document.createElement("div");o.className="msg come",o.dataset.id=n?.dataset.id??String(++this.last),t.card&&this.store.updateOrder(t.card,s=>s.messageId=Number(o.dataset.id));const a=document.createElement("div");a.className="m bot",a.innerHTML=Jt(t.text,X[this.lang].paper.hidden,!0);for(const s of a.querySelectorAll(".say"))s.onclick=()=>void this.say(s.dataset.say);o.append(a),t.buttons?.length&&o.append(this.keys(t.buttons,o)),n?.isConnected?(n.replaceWith(o),o.nextElementSibling||this.show(o)):this.add(o)}keys(t,n){const o=document.createElement("div");o.className="keys";for(const a of t){const s=document.createElement("div");for(const r of a){const i=document.createElement("button");i.type="button",r.data?.startsWith("ok:")&&(i.className="go"),i.innerHTML=`<span class="t">${ce(r.text)}</span>`,i.onclick=()=>{this.busy||(i.classList.add("pressed"),this.answer(()=>this.engine.onButton($e,r.data??"menu"),!0,n))},s.append(i)}o.append(s)}return o}after(t){this.suggest(),this.at.prices.textContent=X[this.lang].chat[this.prices.invented?"made":"live"],this.changed(t)}suggest(){const t=X[this.lang].chat,n=xe(this.book?.trail??[]),o=(r,i,d=!1)=>{const y=document.createElement("button");return y.type="button",y.textContent=r,d&&(y.className="special"),y.onclick=i,y},a=r=>o(r,()=>void this.say(r)),s=this.canFall();this.at.chips.replaceChildren(...n?this.pushed?t.fallen.map(a):[...s?[o(t.fall(s.name,s.pct),()=>void this.push(s),!0)]:[],...t.traded.map(a)]:t.first.map(a)),this.at.chips.scrollLeft=0}canFall(){const t=this.store.user($e),n=[...t.practice?.positions??[]].reverse().find(o=>!o.alerted&&o.cost>0);if(!(!n||t.rules.stopLossPct===null))return{symbol:n.symbol,name:ue(ve(n.symbol,this.lang)),pct:Math.round(t.rules.stopLossPct+2)}}async push(t){if(this.busy)return;this.busy=!0,this.pushed=!0;const n=this.book.positions.find(s=>s.symbol===t.symbol),o=(await this.prices.prices([t.symbol]))[t.symbol];if(this.busy=!1,this.over||o===void 0)return;this.prices.push(t.symbol,(1-t.pct/100)*n.cost/(n.amount*o));const a=document.createElement("p");a.className="aside come",a.innerHTML=`<span class="t">${ce(X[this.lang].chat.fell(t.name,t.pct))}</span>`,this.add(a),this.suggest(),await lt(700),this.over||await this.tick()}}const Fe=document.documentElement,Q=e=>document.getElementById(e),Dt=document.querySelector("meta[name=bot]"),Sa={on:Dt.content==="yes",link:Dt.dataset.link},an=new Sn(Ce.protocolAdapterAddress);let re=Fe.lang==="ko"?"ko":"en",Ae,sn,Ye=He,rn=0;const Qe=e=>String(e).padStart(2,"0"),cn=(e,t=!1)=>{const n=new Date(e);return`${Qe(n.getHours())}:${Qe(n.getMinutes())}${t?`:${Qe(n.getSeconds())}`:""}`},qe=e=>e?`${e.symbol===te?he(e.amount):Te(e.amount)} ${ve(e.symbol,re).short}`:"";function dn(e,t){e.dataset.at=t;for(const n of e.querySelectorAll("button"))n.setAttribute("aria-pressed",String(n.dataset.at===t))}function Xe(e,t){const n=Q(e);n.onclick=o=>{const a=o.target.closest("button");a&&(dn(n,a.dataset.at),t(a.dataset.at))}}function Ze(e){dn(Q("eyes"),e?"1":"0"),Q("in").classList.toggle("shut",e),Q("own").textContent=X[re].hero[e?"shut":"own"];for(const t of["log","chips","ask"])Q(t).inert=e}function Ta(e){const t=X[re].hero,n=Q("slips");for(n.insertAdjacentHTML("beforeend",bt(re,{time:cn(e.at,!0),note:t.now,paid:qe(e.paid),got:qe(e.got)}));n.children.length>3;)n.firstElementChild.remove();Q("outcap").textContent=t.outYours}function It(){Ae?.stop(),Ae=new Aa({log:Q("log"),chips:Q("chips"),prices:Q("prices")},re,an,e=>{e&&Ta(e),Pa()}),Ae.start()}async function Pa(){const e=Ae,t=e.book,n=(t?.trail??[]).filter(i=>i.kind==="trade").reverse();if(!t||!n.length)return;const o=await e.worth(t.positions.map(i=>i.symbol));if(e!==Ae)return;const a=(t.trail??[]).filter(i=>i.kind==="in").reduce((i,d)=>i+(d.got?.amount??0),0),s=t.cash+t.positions.reduce((i,d)=>i+d.amount*(o[d.symbol]??0),0),r={came:a,trades:n.map(i=>({at:cn(i.at),paid:qe(i.paid),got:qe(i.got)})),holds:[...t.positions.map(i=>`${Te(i.amount)} ${ue(ve(i.symbol,re))}`),`${he(t.cash)} USDT`],change:fe((s/a-1)*100)};Q("answers").innerHTML=ft(re,r),Q("whose").textContent=X[re].look.yours}function ln(e){const t=document.createElement("dialog");t.className="cinema",t.setAttribute("aria-label",X[re].film.name),t.innerHTML=sa(re),t.onclick=n=>{(n.target===t||n.target.closest("button"))&&t.close()},t.onclose=()=>t.remove(),document.body.append(t),t.showModal(),e&&t.querySelector("video").play().catch(()=>{})}function Ba(){const e=Q("wait"),t=He,n=o=>{!e.isConnected||un||(Ye=o,e.value=String(o),Me(),o<t&&setTimeout(n,620,o+1))};new IntersectionObserver((o,a)=>{o[0].isIntersecting&&(a.disconnect(),n(0))},{threshold:1}).observe(e)}let un=matchMedia("(prefers-reduced-motion: reduce)").matches;function Me(){const e=on(re,Ye,rn,sn);Q("waited").textContent=e.waited,Q("wait").setAttribute("aria-valuetext",e.waited),Q("wait").style.setProperty("--at",String(Ye/6)),Q("verdict").innerHTML=e.say,Q("crowd").innerHTML=e.crowd,Q("dots").textContent=e.dots,Q("counted").textContent=e.counted}const hn=new IntersectionObserver(e=>{for(const t of e)t.isIntersecting&&(t.target.classList.replace("later","draw"),hn.unobserve(t.target))},{rootMargin:"0px 0px -18% 0px"});function Ea(){try{return localStorage.getItem("seed-v1")!==null}catch{return!1}}function pn(){Q("have").classList.toggle("gone",!Ea()),setTimeout(()=>document.querySelector("h1")?.classList.add("struck"),1100),Q("secret").onclick=()=>void document.querySelector("h1").classList.toggle("struck"),Xe("eyes",e=>Ze(e==="1"));for(const e of document.querySelectorAll("a.film"))e.onclick=t=>{t.preventDefault(),ln(!0)};Q("try").onclick=()=>{Q("in").classList.contains("shut")&&Ze(!1)},Q("again").onclick=()=>{Q("slips").innerHTML="",Q("outcap").textContent=X[re].hero.out,Q("answers").innerHTML=ft(re),Q("whose").textContent=X[re].look.example,It()},Q("ask").onsubmit=e=>{e.preventDefault();const t=Q("line");Ae.say(t.value),t.value=""},Q("lang").onclick=()=>{re=re==="ko"?"en":"ko";try{localStorage.setItem("lang-v1",re)}catch{}mn()},Q("wait").oninput=e=>{un=!0,Ye=Number(e.target.value),Me()},Xe("size",e=>{rn=Number(e),Me()}),Xe("crowdeyes",e=>{Q("hidden").classList.toggle("others",e==="1"),Q("which").setAttribute("aria-hidden",String(e!=="1"))}),Me(),Ba();for(const e of document.querySelectorAll("[data-coin]"))e.onclick=()=>{Ze(!1),Q("try").scrollIntoView({behavior:"smooth",block:"center"}),Ae.pick(e.dataset.coin)};for(const e of document.querySelectorAll(".answers, .who table"))e.classList.add("later"),hn.observe(e);It()}function mn(){Fe.lang=re,document.title=X[re].title,Q("page").innerHTML=va(re,Sa),Fe.classList.remove("hold"),pn()}const Lt=matchMedia("(prefers-color-scheme: dark)");Lt.addEventListener("change",()=>Fe.dataset.theme=Lt.matches?"dark":"light");re==="en"&&Q("page").childElementCount?pn():mn();location.hash==="#film"&&ln(!1);an.read().then(e=>{sn=e,Me()},()=>{});setInterval(()=>{document.hidden||Ae.tick().catch(()=>{})},2e4);
