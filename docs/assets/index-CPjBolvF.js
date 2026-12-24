(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function n(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(s){if(s.ep)return;s.ep=!0;const a=n(s);fetch(s.href,a)}})();const q=e=>e.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),Js={lt:"<",gt:">",amp:"&",quot:'"',nbsp:" "},ne=e=>`<tg-spoiler>${e}</tg-spoiler>`,ea=e=>e.includes("<tg-spoiler>"),xo=e=>e.replace(/<\/?tg-spoiler>/g,""),ta=e=>e.replace(/<br\s*\/?>/g," ").replace(/<[^>]*>/g,"").replace(/&(?:#(\d+)|(\w+));/g,(t,n,o)=>n?String.fromCodePoint(Number(n)):Js[o]??t),na={plus:"M12 5v14M5 12h14",minus:"M5 12h14",down:"M12 4v15m0 0 6.5-6.5M12 19l-6.5-6.5",out:"M6 18 18 6m0 0H8.5M18 6v9.5",back:"M15 5l-7 7 7 7",chev:"M9 6l6 6-6 6",dn:"M7 10l5 5 5-5",x:"M6 6l12 12M18 6 6 18",check:"M5 12.5l4.5 4.5L19 7.5",copy:"M9 9h10v10H9zM5 15V5h10",eye:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",blind:"M9.8 5.8A8.7 8.7 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-2.5 3.2M6.2 7.7A15.4 15.4 0 0 0 2.5 12S6 18.5 12 18.5c1.8 0 3.3-.6 4.6-1.4M10.2 10.3a2.5 2.5 0 0 0 3.5 3.5M4 4l16 16",bell:"M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2.2 2.2 0 0 0 4 0",dots:"M5 12h.01M12 12h.01M19 12h.01",set:"M4 7.5h7.5M16.5 7.5H20M4 16.5h3.5M12.5 16.5H20M14 5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM10 14a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",lock:"M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3",key:"M15.5 4a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM12.3 11.7 4.5 19.5M7 17l2.5 2.5M9.6 14.4l2 2",del:"M9 6h11v12H9l-6-6zM12.5 9.5l4 5m0-5-4 5",swap:"M7 4v15m0 0-3.5-3.5M7 19l3.5-3.5M17 20V5m0 0-3.5 3.5M17 5l3.5 3.5",search:"M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM16 16l4 4",pen:"M5 19l1-4L16.5 4.5l3 3L9 18zM14 7l3 3",alert:"M12 4.5 21 19.5H3zM12 10v4.5M12 17h.01",wait:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4.5l3 2",up:"M12 20V5m0 0-6.5 6.5M12 5l6.5 6.5",again:"M19 12a7 7 0 1 1-2.2-5.1M19 4v4.5h-4.5",play:"M8 5.8v12.4L18 12z",menu:"M4 8.5h16M4 15.5h16",scan:"M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M4 12h16"},xn=e=>e.replace(/([”’)%])(?=\p{Script=Hangul})/gu,"$1⁠"),ke=(e,t=24,n=2)=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true" style="--i:${t};stroke-width:${n}"><path d="${na[e]}"/></svg>`,Wt=(e,t=9.2)=>`<i class="bar" role="img" aria-label="${e}" style="width:${t}em"></i>`,Ge=(e,t,n="")=>`<div class="kv"${n?` id="${n}"`:""}><span>${e}</span><span>${t}</span></div>`,ht=(e="",t="")=>`<span class="disc${t?` ${t}`:""}" aria-hidden="true">${e?`<i>${e.replace(/\ufe0f/g,"")}</i>`:""}</span>`,oa="M12 6h40a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H30L16 60V50h-4a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z",sa="M17 22h30a5 5 0 0 1 5 5v2a5 5 0 0 1-5 5H17a5 5 0 0 1-5-5v-2a5 5 0 0 1 5-5z",An=(e=30)=>`<svg viewBox="0 0 64 64" width="${e}" height="${e}" aria-hidden="true"><path d="${oa}" fill="#c4fc50"/><path d="${sa}" fill="#131313"/></svg>`,aa=[{chain:"bsc",chainId:56,caip2ChainId:"eip155:56",enabled:!0,testnet:!1,protocolAdapterAddress:"0x96F77C57a9fD3C3bD9fa249dEd3D81335BFD053b",trivialLogicVerifyingKey:"f89e46714963f36128f3954890e30e6c85212c3a33c57714664d85741e7cc78e",transferLogicVerifyingKey:"bcab4a348e091a47923a602d09d79077ff8a31f227355c9acdf628b6900db9f3",forwarderAddress:"0x4902fdf89caa9f5957892367fe6ef2fa65daa607",percentageFee:0,feeDiscoveryPk:"02fd2a878febe36d6f57169e690bcaf8a928c677e41c6e6217a605d6a4b89a960d",feeEncryptionPk:"023b99eaf171f57ff084294bdaf344b38b432a33b3e1398d750b3ce37ff3f269dd",feeAuthorityPk:"03686d8de6a67b1a968341f0905262a14390ed15fe3cd162ceb81b3d4fdf47fd5c",feeNullifierKeyCommitment:"74df491f5ab2a755887cb75e4c6d6562d237bd13a9ae72f9539e6cd290de994b",genericCallForwarderAddress:"0xd6809e7fee86a353986ddda268d081559b722bcc",genericCallLogicVerifyingKey:"3f3c5332e8a24ab34a30884f6761e1cb4eca8293f991e5a3a141b8e5a3ccf09f",tokens:[{symbol:"USDC",name:"USD Coin",decimals:18,address:"0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"ETH",name:"Ethereum Token",decimals:18,address:"0x2170ed0880ac9a755fd29b2688956bd959f933f8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USDT",name:"Tether USD",decimals:18,address:"0x55d398326f99059ff775485246999027b3197955",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"XAN",name:"Anoma",decimals:18,address:"0x7427bd9542e64d1ac207a540cfce194b7390a07f",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"XAUM",name:"Matrixdock Gold",decimals:18,address:"0x23ae4fd8e7844cdbc97775496ebd0e8248656028",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WBNB",name:"Wrapped BNB",decimals:18,address:"0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"LINK",name:"Chainlink",decimals:18,address:"0xf8a0bf9cf54bb92f17374d9e9a321e6a111a51bd",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"UNI",name:"Uniswap",decimals:18,address:"0xbf5140a22578168fd562dccf235e5d43a02ce9b1",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"AAVE",name:"Aave",decimals:18,address:"0xfb6115445bff7b52feb98650c87f44907e58f802",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"USDe",name:"Ethena USDe",decimals:18,address:"0x5d3a1ff2b6bab83b63cd9ad0787074081a52ef34",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WLFI",name:"World Liberty Financial",decimals:18,address:"0x47474747477b199288bf72a1d702f7fe0fb1deea",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USD1",name:"World Liberty Financial USD",decimals:18,address:"0x8d0d000ee44948fc98c9b98a4fa4921476f08b0d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"PEPE",name:"Pepe",decimals:18,address:"0x25d887ce7a35172c62febfd67a1856f20faebb00",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"币安人生",name:"BinanceLife",decimals:18,address:"0x924fa68a0fc644485b8df8abfa0a41c2e7744444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"FLOKI",name:"Floki",decimals:9,address:"0xfb5b838b6cfeedc2873ab27866079ac55363d37e",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"CHEEMS",name:"Cheems",decimals:18,address:"0x0df0587216a4a1bb7d5082fdc491d93d2dd4b413",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"$BANANA",name:"Banana For Scale",decimals:18,address:"0x3d4f0513e8a29669b960f9dbca61861548a9a760",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"BABYDOGE",name:"Baby Doge Coin",decimals:9,address:"0xc748673057861a797275cd8a068abb95a902e8de",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"MUBARAK",name:"Mubarak",decimals:18,address:"0x5c85d6c6825ab4032337f11ee92a72df936b46f6",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"TUT",name:"Tutorial",decimals:18,address:"0xcaae2a2f939f51d97cdfa9a86e79e3f085b799f3",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"BROCCOLI",name:"Broccoli",decimals:18,address:"0x6d5ad1592ed9d6d1df9b93c793ab759573ed6714",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"哈基米",name:"Hajimi",decimals:18,address:"0x82ec31d69b3c289e541b50e30681fd1acad24444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"龙虾",name:"Lobster",decimals:18,address:"0xeccbb861c0dda7efd964010085488b69317e4444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"QQQB",name:"Invesqo QQQ",decimals:18,address:"0x205812cdbed920aff76c6580abd681a46d11efc7",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPCXB",name:"SpaceX",decimals:18,address:"0xbe9d156892e55e7154bcd3cb0fea677f9d3103e1",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPYB",name:"S&P 500 ETF",decimals:18,address:"0x7138b48df7d98d7e3cc221bfe7192d0a178182d8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"CRCLB",name:"Circle",decimals:18,address:"0x80f3d493ebce97e343c53d29a137942416b4ffc0",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"MUB",name:"Micron",decimals:18,address:"0xcdf2f3e0fa43c47a6662a91c9e4a7c5f69762699",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"TSLAB",name:"Tesla",decimals:18,address:"0x5b1910eaad6450e50f816082aa078c41f10c292f",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"NVDAB",name:"NVIDIA",decimals:18,address:"0x02fca66c1d1afb4e2a7884261eb00f63598a7436",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SNDKB",name:"Sandisk",decimals:18,address:"0x3ee4df61bd4f867e349beae8bfe07bc31b4850fb",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"MSTRB",name:"Strategy",decimals:18,address:"0xe87afb3076aeb0f9b14e368de8145ae6a2826a14",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"GMEB",name:"GameStop",decimals:18,address:"0x46ceefda28dd7207059ed19b0acdc026955bb15c",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"AAPLB",name:"Apple",decimals:18,address:"0x431a3bee82e2ca41e49895cbece5bb0f76a89b7a",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"BNCB",name:"CEA Industries",decimals:18,address:"0x4902c5ebc598265ed2212b559b042de8a5eeec3f",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"}],settings:{maxResources:50}}],ra={configurations:aa},ia="bsc",oe="USDT",Ao=ra;function So(e,t=ia){const n=e.configurations.find(o=>o.chain===t&&o.enabled);if(!n)throw new Error(`AnomaPay does not list network "${t}" as enabled`);return n}const ca=/^0x[0-9a-f]{40}$/i,da=(e,t)=>e.toLowerCase().replace(/^0x/,"")===t.toLowerCase().replace(/^0x/,""),la=(e,t)=>e.find(n=>da(n.address,t)),ze=e=>ca.test(e);function ua(e){const t=So(Ao,e.chain).tokens;return e.tokens.filter(n=>{const o=la(t,n.address);return!o||!!o.swapProviders.length!=!!n.swapProviders.length})}function To(e){return e.tokens.filter(t=>t.swapProviders.length>0)}const Dn={bnb:"WBNB",비앤비:"WBNB",비엔비:"WBNB",바이낸스코인:"WBNB",binancecoin:"WBNB",이더:"ETH",이더리움:"ETH",ether:"ETH",ethereum:"ETH",테더:"USDT",달러:"USDT",페페:"PEPE",플로키:"FLOKI",베이비도지:"BABYDOGE",침스:"CHEEMS",바나나:"$BANANA",banana:"$BANANA",무바라크:"MUBARAK",브로콜리:"BROCCOLI",튜토리얼:"TUT",하키미:"哈基米",hajimi:"哈基米",랍스터:"龙虾",lobster:"龙虾",바이낸스라이프:"币安人生",binancelife:"币安人生",금:"XAUM",골드:"XAUM",gold:"XAUM",아노마:"XAN",anoma:"XAN",월드리버티:"WLFI",worldliberty:"WLFI",체인링크:"LINK",링크:"LINK",유니스왑:"UNI",유니:"UNI",에이브:"AAVE",테슬라:"TSLAB",tesla:"TSLAB",엔비디아:"NVDAB",엔비:"NVDAB",nvidia:"NVDAB",애플:"AAPLB",apple:"AAPLB",스페이스x:"SPCXB",스페이스엑스:"SPCXB",spacex:"SPCXB",서클:"CRCLB",써클:"CRCLB",circle:"CRCLB",마이크론:"MUB",micron:"MUB",게임스탑:"GMEB",gamestop:"GMEB",샌디스크:"SNDKB",sandisk:"SNDKB",나스닥:"QQQB",nasdaq:"QQQB",에스앤피:"SPYB",sp500:"SPYB","s&p":"SPYB","s&p500":"SPYB",스트래티지:"MSTRB",마이크로스트래티지:"MSTRB",strategy:"MSTRB",microstrategy:"MSTRB",tsla:"TSLAB",nvda:"NVDAB",aapl:"AAPLB",spcx:"SPCXB",crcl:"CRCLB",mu:"MUB",gme:"GMEB",sndk:"SNDKB",qqq:"QQQB",spy:"SPYB",mstr:"MSTRB",bnc:"BNCB",cea:"BNCB",cea인더스트리:"BNCB"};function ha(e,t){const n=t.trim().toLowerCase();if(!n)return;const o=s=>e.tokens.find(a=>a.symbol.toLowerCase()===s.toLowerCase());return o(n)??o(`$${n}`)??(Object.hasOwn(Dn,n)?o(Dn[n]):void 0)??e.tokens.find(s=>s.address.toLowerCase()===n)??e.tokens.find(s=>s.name.toLowerCase()===n)}function pa(e,t){const n=10n**BigInt(t),o=(e%n).toString().padStart(t,"0").replace(/0+$/,"");return`${e/n}${o?`.${o}`:""}`}const Po=(e,t)=>Number(pa(e,t.decimals)),Sn=e=>e.includes(".")?e.replace(/0+$/,"").replace(/\.$/,""):e,bt=e=>{const[t,n]=e.split(".");return t.replace(/\B(?=(\d{3})+(?!\d))/g,",")+(n?`.${n}`:"")},Un=e=>e.toLocaleString("en-US",{useGrouping:!1,maximumFractionDigits:18}),qt=(e,t)=>Math.floor(e*10**t*(1+1e-12))/10**t;function Ze(e){return bt(e.toFixed(2).replace(/\.00$/,""))}function Mo(e){return e>0&&e<.01?"<$0.01":`${e<0?"−":""}$${bt(Math.abs(e).toFixed(2))}`}const Bo=e=>Math.min(18,Math.max(2,3-Math.floor(Math.log10(e)))),No=e=>e>0&&Number.isFinite(e)?bt(Sn(e.toFixed(Bo(e)))):"0";function kt(e){return e>=1e3?bt(Math.floor(e).toString()):e>=1?bt(Sn(e.toFixed(4))):No(e)}const fe=e=>No(e).replace(/\.\d$/,"$&0"),tt={cash:e=>Ze(qt(e,2)),amount:e=>kt(e>=1e3||!(e>0)?e:qt(e,e>=1?4:Bo(e))),dollars:e=>Mo(e>=.01?qt(e,2):e)};function Ye(e){const t=Sn(Math.abs(e).toFixed(1));return t==="0"?"0%":`${e>0?"+":"−"}${t}%`}const ma=e=>e.slice(-12);function Tn(e){return e.length>16?`${e.slice(0,6)}…${e.slice(-6)}`:e}const rn={USDT:{emoji:"💵",shelf:"cash"},USDC:{emoji:"💵",shelf:"cash"},USD1:{emoji:"💵",shelf:"cash"},USDe:{emoji:"💵",shelf:"cash"},WBNB:{emoji:"🔶",shelf:"coin",short:"BNB",name:"BNB",ko:"비앤비"},ETH:{emoji:"💎",shelf:"coin",name:"Ethereum",ko:"이더리움"},XAN:{emoji:"🕶️",shelf:"coin",name:"Anoma",ko:"아노마"},XAUM:{emoji:"🥇",shelf:"coin",name:"Gold",ko:"금",named:!0},LINK:{emoji:"🔗",shelf:"coin",name:"Chainlink",ko:"체인링크"},UNI:{emoji:"🦄",shelf:"coin",name:"Uniswap",ko:"유니스왑"},AAVE:{emoji:"👻",shelf:"coin",name:"Aave",ko:"에이브"},WLFI:{emoji:"🦅",shelf:"coin",name:"World Liberty",ko:"월드리버티"},PEPE:{emoji:"🐸",shelf:"meme",name:"Pepe",ko:"페페"},FLOKI:{emoji:"🐕",shelf:"meme",name:"Floki",ko:"플로키"},CHEEMS:{emoji:"🐶",shelf:"meme",name:"Cheems",ko:"침스"},BABYDOGE:{emoji:"🐾",shelf:"meme",name:"Baby Doge",ko:"베이비도지"},$BANANA:{emoji:"🍌",shelf:"meme",short:"BANANA",name:"Banana",ko:"바나나"},MUBARAK:{emoji:"🌙",shelf:"meme",name:"Mubarak",ko:"무바라크"},TUT:{emoji:"🎓",shelf:"meme",name:"Tutorial",ko:"튜토리얼"},BROCCOLI:{emoji:"🥦",shelf:"meme",name:"Broccoli",ko:"브로콜리"},币安人生:{emoji:"🌴",shelf:"meme",short:"BinanceLife",name:"BinanceLife (币安人生)",ko:"바이낸스라이프"},哈基米:{emoji:"🐱",shelf:"meme",short:"Hajimi",name:"Hajimi (哈基米)",ko:"하지미"},龙虾:{emoji:"🦞",shelf:"meme",short:"Lobster",name:"Lobster (龙虾)",ko:"랍스터"},QQQB:{emoji:"📊",shelf:"stock",name:"Nasdaq 100",ko:"나스닥 100"},SPYB:{emoji:"🏛️",shelf:"stock",name:"S&P 500",ko:"S&P 500"},TSLAB:{emoji:"🚗",shelf:"stock",name:"Tesla",ko:"테슬라"},NVDAB:{emoji:"🎮",shelf:"stock",name:"NVIDIA",ko:"엔비디아"},AAPLB:{emoji:"🍎",shelf:"stock",name:"Apple",ko:"애플"},SPCXB:{emoji:"🚀",shelf:"stock",name:"SpaceX",ko:"스페이스X"},CRCLB:{emoji:"⭕",shelf:"stock",name:"Circle",ko:"서클"},MUB:{emoji:"🧠",shelf:"stock",name:"Micron",ko:"마이크론"},SNDKB:{emoji:"💾",shelf:"stock",name:"Sandisk",ko:"샌디스크"},MSTRB:{emoji:"🟠",shelf:"stock",name:"Strategy",ko:"스트래티지"},GMEB:{emoji:"🕹️",shelf:"stock",name:"GameStop",ko:"게임스탑"},BNCB:{emoji:"🏦",shelf:"stock",name:"CEA Industries",ko:"CEA 인더스트리"}};function _e(e,t="en",n){if(ze(e))return{symbol:e,emoji:"🪙",shelf:"coin",short:Tn(e),name:t==="ko"?"목록에 없는 코인":"a coin that is not on the list",named:!1};const o=Object.hasOwn(rn,e)?rn[e]:void 0,s=o?.short??e,a=(t==="ko"?o?.ko:void 0)??o?.name??n?.name??e,r=o?.shelf??(n?.kind==="bstock"?"stock":"coin");return{symbol:e,emoji:o?.emoji??"🪙",shelf:r,short:s,name:a,named:o?.named??r==="stock"}}const be=e=>e.named?e.name:e.short,Eo=(e,t)=>ze(t.symbol)?`${t.name} (${t.short})`:`${t.symbol===oe?Ze(e):kt(e)} ${t.short}`;function cn(e,t,n="en"){const o=Object.keys(rn),s=a=>o.includes(a)?o.indexOf(a):o.length;return To(e).map(a=>_e(a.symbol,n,a)).filter(a=>a.shelf===t).sort((a,r)=>s(a.symbol)-s(r.symbol))}class fa extends Error{constructor(t){super(`No answer within ${Math.round(t/1e3)} seconds`),this.name="NoAnswer"}}async function Io(e,t,n){const o=new AbortController,s=()=>o.abort();let a;const r=new Promise((i,l)=>{a=setTimeout(()=>{l(new fa(e)),s()},e)});try{return await Promise.race([t(o.signal),r])}finally{clearTimeout(a)}}const ba=["https://bsc-rpc.publicnode.com","https://bsc-dataseed.bnbchain.org","https://bsc-dataseed1.binance.org"],ya="https://bnb-mainnet.g.alchemy.com/public",jn=["https://bsc.rpc.sentio.xyz","https://bsc.api.pocket.network"];class dn extends Error{}async function Pn(e,t,n){const o=await Io(8e3,async s=>{const a=JSON.stringify(t.map((i,l)=>({jsonrpc:"2.0",id:l,...i}))),r=await n(e,{method:"POST",headers:{"content-type":"application/json"},body:a,signal:s});if(r.status===429)throw new dn("a node refused: 429");if(!r.ok)throw new Error(`a node refused: ${r.status}`);return[await r.json()].flat()});if(o.some(s=>s?.error&&(s.error.code===429||/rate.limit/i.test(String(s.error.message)))))throw new dn("a node refused: 429");return t.map((s,a)=>{const r=o.find(i=>i?.id===a);if(!r?.result)throw new Error(r?.error?.message??"a node left an answer out");return r.result})}const Mt="0xcA11bde05977b3631167028862bE2a173976CA11",wa="0f28c97d",ga="4d2301cc",Ke=e=>(typeof e=="number"?e.toString(16):e.replace(/^0x/,"").toLowerCase()).padStart(64,"0");function Co(e){const t=e.map(([s,a])=>Ke(s)+Ke(64)+Ke(a.length/2)+a.padEnd(Math.ceil(a.length/64)*64,"0"));let n=32*t.length;const o=t.map(s=>{const a=Ke(n);return n+=s.length/2,a});return`0x252dba42${Ke(32)}${Ke(t.length)}${o.join("")}${t.join("")}`}function Oo(e,t){const n=typeof e=="string"?e.slice(2):"",o=a=>{const r=n.slice(a*64,a*64+64);if(!/^[\da-f]{64}$/i.test(r))throw new Error("a node answered with something else");return Number(BigInt(`0x${r}`))};if(o(2)!==t)throw new Error("a node answered with something else");const s=Array.from({length:t},(a,r)=>{const i=3+o(3+r)/32,l=(i+1)*64,d=l+o(i)*2;if(!(d<=n.length))throw new Error("a node answered with something else");return n.slice(l,d)});return{block:o(0),said:s}}const $a=[{url:jn[0],most:5},{url:jn[1],most:50}],ka=[{every:4e3,times:48},{every:16e3,times:84},{every:192e3,times:35}],va=200;function xa(e){const t=o=>Math.floor((e-va)/o),n=ka.flatMap(({every:o,times:s})=>Array.from({length:s},(a,r)=>(t(o)-r)*o));return[...new Set(n)].filter(o=>o>0).sort((o,s)=>o-s)}const Wn=864e5;function Lo(e){const{at:t,total:n}=e.at(-1),o=s=>n-e.find(a=>a.at>=t-s).total;return{total:n,day:o(Wn),week:o(7*Wn)}}function Aa(e,t,n){const o=(s,a)=>s&&a&&s.at<a.at?[s,a]:void 0;return{inner:o(e.find(s=>s.at>=t),e.findLast(s=>s.at<=n)),outer:o(e.findLast(s=>s.at<=t),e.find(s=>s.at>=n))}}const Sa=e=>Co([[e,"c44956d1"],[Mt,wa]]);function Ta(e){const{block:t,said:[n,o]}=Oo(e,2);if(!n)return{block:t};if(n.length!==64||o.length!==64)throw new Error("a node answered with something else");return{block:t,mark:{at:+`0x${o}`*1e3,total:+`0x${n}`}}}const Fn=54e4,Pa=36e5;class Ma{constructor(t,n={}){this.chain=t,this.o=n,this.fetchFn=n.fetchFn??((o,s)=>fetch(o,s)),this.nodes=n.nodes??$a,this.now=n.now??Date.now,this.began=this.now()}known=new Map;of="";last;began;asking;fetchFn;nodes;now;within(t){return this.last&&Math.abs(this.now()-this.last.at)<t?this.last.marks:void 0}get marks(){return this.within(Pa)}get countedAt(){return this.last?.at??this.began}async read(){const t=this.within(Fn);if(t)return t;this.asking??=this.count().finally(()=>this.asking=void 0);try{return await this.asking}catch(n){if(this.marks)return this.marks;throw n}}async quietly(){return this.within(Fn)??await this.handed()??this.marks}async handed(){const t=await this.o.first?.().catch(()=>{});if(t?.length)return this.last={marks:t,at:this.now()},t}async count(){const t=await this.handed();if(t)return t;this.of!==this.chain.protocolAdapterAddress&&this.known.clear(),this.of=this.chain.protocolAdapterAddress;const[{block:n,mark:o}]=await this.ask(["latest"]);if(!o)throw new Error("there is no such contract");this.o.onTime?.(o.at);const s=xa(n),a=s.filter(l=>!this.known.has(l)),r=new Map([...this.known,...(await this.ask(a)).map(({block:l,mark:d})=>[l,d])]);this.known=new Map(s.map(l=>[l,r.get(l)]));const i=[...this.known.values(),o].filter(l=>l!==void 0);if(i.some((l,d)=>d>0&&(l.at<=i[d-1].at||l.total<i[d-1].total)))throw this.known.clear(),new Error("the counts do not fit together");return this.last={marks:i,at:this.now()},i}async ask(t){let n;for(const{url:o,most:s}of this.nodes){const a=Array.from({length:Math.ceil(t.length/s)},(r,i)=>t.slice(i*s,(i+1)*s));try{return(await Promise.all(a.map(r=>this.askNode(o,r)))).flat()}catch(r){n=r}}throw n}async askNode(t,n){const o=Sa(this.chain.protocolAdapterAddress),s=await Pn(t,n.map(a=>({method:"eth_call",params:[{to:Mt,data:o},a==="latest"?a:`0x${a.toString(16)}`]})),this.fetchFn);return n.map((a,r)=>{const i=Ta(s[r]);if(a!=="latest"&&i.block!==a)throw new Error("a node answered for another block");return i})}}const Ba=1,Na=4,Ea=2,Mn=e=>Math.round(e/Ea),Rn=20,Do=5,Ia=100,Uo=30,Ca=360,Oa=["number","soon","alone","size","coin","few","crowd"];function La(e,t){const n=(o,s)=>({level:o,clue:s,minutes:e,others:t});return e<(t===void 0?Ca:Uo)?n("easy","soon"):t!==void 0&&t<Do?n("easy","alone"):t===void 0||t<Ia?n("possible","few"):n("hard","crowd")}const jo=.1,Wo=e=>e?Math.min(.06,jo/e):.01,Fo=.005,Ro=(e,t,n,o)=>{const s=t===1?Fo:.001;return e/t>=1-Math.max(s,n)&&e/t<=1+Math.max(s,o)};function Da({amount:e,cash:t,coin:n,withFee:o},s){const a=e/s,r=Wo(t),i=[1,.75,.5,.25].find(d=>Ro(a,d,d===1&&!o?r:0,d<1&&o?r:0)),l=o?r:0;if(i&&!Yo(e,l)){if(!(n&&Math.abs(a-1)>Fo&&qo(e,l)))return{level:"easy",clue:"number",part:i};if(o)return{level:"possible",clue:"number",part:i}}return Math.abs(a-1)<=.1?{level:"possible",clue:"size"}:void 0}function Ua({amount:e,cash:t,coin:n,withFee:o},s,a){const r=Wo(t),i=Ro(e/s,1,Math.min(.06,r*(a+1)),0),l=Yo(e,o?r:0)||n&&!o&&qo(e);return i&&!l?{level:"easy",clue:"number",part:"rest"}:void 0}const ln=[10,12,...Array.from({length:18},(e,t)=>15+5*t)],Bn=e=>10**(Math.floor(Math.log10(e))-1),Ho=(e,t,n)=>{const o=e/Bn(e);return o>=t*(1-1e-9)&&o<=t*(1+n+1e-9)},Yo=(e,t=0)=>ln.some(n=>Ho(e,n,t)),qo=(e,t=0)=>Ho(e,Math.floor(e/Bn(e)+1e-6),t);function Ft(e,t,n=!1){if(!(e>0))return 0;const o=Bn(e),s=e/o+1e-9,a=t?n?Math.floor(s):Math.round(s):n?ln.findLast(r=>r<=s):ln.reduce((r,i)=>Math.abs(i-s)<Math.abs(r-s)?i:r);return Number((a*o).toPrecision(2))}const _o=(e,t,n)=>Ft(e*(1-Math.max(.03,n?jo/n:0)),t,!0),un=[5,10,25,50],zo=30,Ko=e=>e.kind==="in"?Ba:Na;function vt(e,t=zo){const n=[...e].sort((r,i)=>r.at-i.at),o=n.slice(-t),s=o.some(r=>r.kind==="in")?-1:n.findLastIndex(r=>r.kind==="in");if(s<0)return o;const a=n.slice(s+1,1-t).reduce((r,i)=>r+Ko(i),n[s].gone??0);return[{...n[s],...a&&{gone:a}},...o.slice(1)]}const Nn=(e,t)=>vt([...e??[],t]);function Go(e,t){const n=new Map(e.map(s=>[s.hash,s])),o=e.length<zo?-1/0:e[1].at;return t.filter(s=>s.at>o&&(!n.has(s.hash)||s.paid&&!n.get(s.hash).paid))}const lt=e=>e.paid?.symbol===oe?"buy":"sell",ot=e=>e.findLast(t=>t.kind==="trade"),ut=e=>e.kind==="trade"||e.open!==!1,hn=e=>e.kind!=="trade",Vo=e=>hn(e)&&e.open===void 0,Hn=12e4;function ja(e,t,n,o){const{inner:s,outer:a}=Aa(e,t,Math.min(n,e.at(-1).at)),r=([d,h])=>h.total-d.total,i=([d,h],$)=>o.reduce((C,L)=>L.at>d.at-$&&L.at<=h.at+$?C+Ko(L):C,0),l=([d,h])=>o.reduce(($,C,L)=>C.gone&&h.at>C.at&&d.at<(o[L+1]?.at??1/0)?$+C.gone:$,0);return s?Math.max(0,r(s)-i(s,Hn)-l(s)):a&&r(a)-i(a,-Hn)<Do?0:void 0}const _t=e=>e.reduce((t,n)=>t+(n?.amount??0),0),Wa=e=>[e.paid,e.got].find(t=>t?.symbol===oe)?.amount;function Fa(e,t,n){const o=[],s=(E,B)=>{if(!E||!ut(E))return;const _=Math.max(0,Math.round((e.at-E.at)/6e4)),R=B(_);R&&o.push({later:e,earlier:E,tie:{minutes:_,...R}})},a=t.filter(ut);s(a.at(-1),E=>E<Uo?{level:"easy",clue:"soon",others:n(a.at(-1).at,e.at)}:void 0);const r=E=>s(E,B=>La(B,n(E.at,e.at)));if(e.kind!=="in"&&r(a.findLast(E=>E.kind==="in")),e.kind==="out"&&r(a.findLast(E=>E.kind==="trade")),!e.paid)return o;const{symbol:i,amount:l}=e.paid,d={amount:l,cash:Wa(e),coin:i!==oe,withFee:e.withFee},h=t.filter(E=>E.got?.symbol===i),$=t.filter(E=>E.paid?.symbol===i),C=h.filter(E=>E.at>($.at(-1)?.at??-1/0));for(const E of[...h.map(B=>[B]),C]){const B=Da(d,_t(E.map(_=>_.got)));for(const _ of E)s(_,()=>B)}const L=$.length?Ua(d,_t(h.map(E=>E.got))-_t($.map(E=>E.paid)),$.length):void 0;if(L)for(const E of[...h,...$])s(E,()=>({...L,level:i===oe?"possible":"easy"}));if(i!==oe)for(const E of h)s(E,()=>({level:"possible",clue:"coin"}));return o}const Yn=({tie:e})=>({easy:0,possible:10,hard:20})[e.level]+Oa.indexOf(e.clue);function Qo(e,t,n){const o=e.flatMap((B,_)=>ut(B)?Fa(B,e.slice(0,_),n):[]).sort((B,_)=>Yn(B)-Yn(_)),s=new Map(e.map(B=>[B,[]]));for(const B of o)for(const _ of[B.later,B.earlier])s.get(_).push(B);const a=(B,_)=>B.later===_?B.earlier:B.later,r=B=>{const _=new Set(B);for(const R of _)for(const se of s.get(R))se.tie.level==="easy"&&_.add(a(se,R));return _},i=B=>{const _=[{s:t,left:B,way:[]}],R=[new Set,new Set];R[B].add(t);for(const{s:se,left:j,way:pe}of _){if(se!==t&&hn(se))return pe;for(const y of s.get(se)){const[p,v]=[a(y,se),j-{easy:0,possible:1,hard:2}[y.tie.level]];v<0||R[v].has(p)||(R[v].add(p),_.push({s:p,left:v,way:[...pe,y]}))}}},l=r(e.filter(B=>ut(B)&&hn(B))),d=new Map;for(const B of o)B.tie.level==="easy"&&l.has(B.later)&&!d.has(B.later)&&d.set(B.later,B);const h=(B,_)=>{for(const j of _)j.tie.level!=="hard"&&d.set(j.later,j);const R=new Set([t,..._.flatMap(j=>[j.later,j.earlier])]),se=s.get(t).find(j=>j.tie.level==="easy"&&j.tie.clue==="number");return{asked:t,level:B,way:_,clues:d,twin:se,more:[...l].filter(j=>j.kind==="trade"&&!R.has(j)).length}},$=i(0);if($)return h("easy",$);const C=i(1);if(C)return h("possible",C);const E=[...r([t])].flatMap(B=>s.get(B)).filter(B=>B.tie.clue==="crowd").sort((B,_)=>B.tie.others-_.tie.others)[0];return E?h("hard",[E]):h("possible",[])}function Ra({level:e,way:t,twin:n}){const o=e==="easy"?t[0]:n;if(!o)return;const{clue:s,part:a}=o.tie;return s==="number"?a===1||a==="rest"?"less":void 0:"wait"}const Ha=300;function zt(e,t,{marks:n,practice:o,plan:s}={}){const a=vt(e,Ha),r=a.filter(ut);if(!s&&r.length===0)return;const i=r.slice(r.findLastIndex(B=>B.kind==="in")+1),l=s?void 0:ot(i)??i.at(-1),d=l??{kind:"trade",...s,at:t},h=(B,_)=>n&&ja(n,B,_,o?[]:a),$=Qo(l?a:[...a,d],d,h),C=[...$.way.flatMap(B=>[B.earlier,B.later]),d].filter(B=>B!==d||l),L=o?[]:["in","out"].filter(B=>C.some(_=>_.kind===B&&Vo(_))),E=a.some(B=>B.kind==="in"&&B.open===!1);return{about:l?l.kind==="trade"?"trade":"payment":"now",unsure:L,within:E,...$}}const We="+",Xo=e=>[...e].reduce((t,n)=>t+(/\p{Script=Hangul}|\p{Extended_Pictographic}/u.test(n)?2:1),0);function Ya(e){const t=[];for(const n of e){const o=t.at(-1);o?.length===1&&[...o,n].every(s=>Xo(s.text)<=18)?o.push(n):t.push([n])}return t}const qa=(e,t)=>Array.from({length:Math.ceil(e.length/t)},(n,o)=>e.slice(o*t,(o+1)*t)),Zo=(e,t)=>Promise.race([Promise.resolve(t).catch(()=>{}),new Promise(n=>void setTimeout(()=>n(void 0),e).unref?.())]),Bt="██████████",Jo="██████",G=e=>`${Ze(e)} USDT`,ee=e=>q(e.shelf==="stock"?`${e.name} (${e.symbol})`:e.short===e.name?e.short:`${e.name} (${e.short})`),it=(e,t)=>q(Eo(e,t)),Nt=e=>Xo(be(e))>12?e.short:be(e),es=e=>e.slice(0,3).map(t=>q(be(t))).join(", "),He=e=>`${tt.cash(e)} USDT`,Je=e=>Math.max(1,Mn(e)).toLocaleString("en-US"),Kt=e=>`about ${Je(e)==="1"?"one deposit, payment or trade":`${Je(e)} deposits, payments and trades`}`,Gt=e=>{const[t,n]=e<90?[Math.max(1,e),"minute"]:e<2880?[Math.round(e/60),"hour"]:[Math.round(e/1440),"day"];return`${t} ${n}${t>1?"s":""}`},Vt=e=>e<90?`${Math.max(1,e)}분`:e<2880?`${Math.round(e/60)}시간`:`${Math.round(e/1440)}일`,Ve=e=>String(e).padStart(2,"0"),Et=({unsure:e,level:t})=>t==="hard"||!e.length?void 0:e.length>1?"both":e[0],at=e=>e[0].toUpperCase()+e.slice(1),Qe=e=>Ye(Math.abs(e)).replace("+",""),ts=(e,{symbol:t})=>/\d/.test(e)||["en","ko"].flatMap(n=>[t,_e(t,n).short,_e(t,n).name]).some(n=>e.toLowerCase().includes(n.toLowerCase())),It={en:"My disk does not take the change at the moment, so an older copy still lies there. I try again every minute until it is gone.",ko:"지금 제 디스크에 쓸 수가 없어서 예전 사본이 아직 남아 있습니다. 지워질 때까지 1분마다 다시 해 보겠습니다."},ct={en:e=>`1. Open a new account in the wallet’s settings.
2. Open ${e?"the old one":"this one"} again, also in the settings.
3. Press “Send”, choose “My other account on this phone” and send everything, coin by coin.`,ko:e=>`1. 지갑 설정에서 새 계좌를 만드세요.
2. 설정에서 ${e?"전에 쓰던":"이"} 계좌를 다시 여세요.
3. “보내기”를 누르고 “이 폰의 내 다른 계좌”를 골라, 코인을 하나씩 전부 보내세요.`},qn=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],_n=["일요일","월요일","화요일","수요일","목요일","금요일","토요일"],zn=e=>`${e}${e%10===1&&e!==11?"st":e%10===2&&e!==12?"nd":e%10===3&&e!==13?"rd":"th"}`;function pn(e,t,n){return new Intl.DateTimeFormat(n==="ko"?"ko-KR":"en-US",{timeZone:t,month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(e)}const _a=(e,t,n)=>t?pn(e,t,n):`<tg-time unix="${Math.floor(e/1e3)}" format="Dt">${pn(e,"UTC",n)} UTC</tg-time>`,za=(e,t,n)=>new Intl.DateTimeFormat(n==="ko"?"ko-KR":"en-US",{timeZone:t,timeZoneName:"long"}).formatToParts(e).find(o=>o.type==="timeZoneName").value,Xe=({paid:e,got:t})=>`${at(q(e))} → ${q(t)}`,Me={b:{tryIt:"🧪 Try it with pretend money",openReal:"Open a real account",otherLang:"한국어",buy:"Buy",sell:"Sell",balance:"Balance",eye:"What others see",alerts:"Price alerts",plans:"Scheduled buys",add:"Add money",out:"Send",more:"More",settings:"Settings",help:"Help",wallet:"Open my wallet",menu:"← Menu",back:"← Back",practiceOn:"🧪 Practice",practiceOff:"Leave practice",topUp:"+100 pretend USDT",approve:"Approve",approveOnPhone:"Approve in my wallet",cancel:"Cancel",again:"Try again",words:"Write down my 24 words",moveIn:"Move it into my hidden account",openDeposit:"Open the deposit screen",openSend:"Open the send screen",eyeOnPhone:"Open in my wallet",search:"Find my address",publicRecord:"Public record",sellAll:"Sell all",sellHalf:"Sell half",keep:"Keep it",skip:"Skip this time",buyNow:"Buy now",onceMore:"Buy once more",stopPlan:"Stop these buys",alertMe:"Alert me instead",newAlert:"+ New alert",newPlan:"+ New scheduled buy",memes:"Memecoins",stocks:"Stocks",coins:"Coins",all:"All",most:"Nearly all",tradeList:"What can I trade?",changeLimit:"Change my limits",lines:"When a coin falls or rises",perTrade:"Per buy",perDay:"Per day",fall:"When it falls",rise:"When it rises",noLimit:"No limit",off:"Off",cover:"Cover amounts",uncover:"Show amounts openly",waitCrowd:"Tell me when I am better hidden",stopWaiting:"Stop waiting",keepSome:"Sell nearly all instead",wasMe:"It was me",notMe:"That was not me",forget:"Delete everything",myData:"Delete my data",yes:"Yes, that is right",no:"No",claudeNow:"Ask Claude",claudeNo:"No, thanks",claudeOn:"Let Claude help",claudeOff:"Stop asking Claude"},buyFor:e=>`Buy for ${G(e)}`,planFor:e=>`Schedule ${G(e)}`,practiceTag:`🧪 <i>Practice</i>

`,start:e=>`<b>Everyone sees the trade. Not who made it.</b>

You trade on BNB Chain inside AnomaPay, a private payment system. An ordinary trading bot puts your wallet address into the public record. This one does not.

• Memecoins, stock tokens, gold
• I tell you how well you are hidden
• I watch prices and speak first
• Nothing moves until you approve it`+(e?`

<i>This copy of the bot runs in practice mode only.</i>`:""),noAccount:"You have no account here yet. Open a real one, or try it with pretend money first.",practiceOn:e=>`🧪 <b>Practice is on</b>

You have ${tt.cash(e)} pretend USDT. Prices are real, the money is not, and nothing is really bought or sold.

Tap a coin to buy it, or type <code>buy 10 PEPE</code>.`,practiceToppedUp:e=>`You now have ${tt.cash(e)} pretend USDT.`,practiceOff:"Practice is off. Your practice money stays where it is: send <code>practice</code> to go back.",accountOpen:`✅ <b>Your account is open (step 1 of 3)</b>

The key that moves money is on this phone and nowhere else. I hold view-only keys. They show me everything that happens in this account, so I can warn you in time, but I can never spend your money.

<b>Next:</b> write down your 24 words. If you lose this phone, they are the only way back to your money. Then put in a little USDT.`,accountHere:`✅ <b>I am now watching this account</b>

It is the one that is open in your wallet. I hold view-only keys. They show me everything that happens in it, so I can warn you in time, but I can never spend your money.

If this was not you, somebody else is using your Telegram: look at the list of devices in Telegram’s settings.`,accountChanged:`🔄 <b>Did you switch accounts?</b>

I am now watching the one that was just opened in your wallet. It has a deposit address of its own. The old account and its money are still there: its 24 words open it.

If this was not you, somebody else is using your Telegram: look at the list of devices in Telegram’s settings.`,languageSet:"English from now on.",menu:`<b>What would you like to do?</b>

Tap a button, or just type:
<code>buy 10 PEPE</code>
<code>sell half PEPE</code>
<code>alert BNB above 1000</code>
<code>buy 5 BNB every day at 9</code>`,more:e=>`<b>More</b>

The settings hold your limits and when I speak first.${e?"":" Practice runs on pretend money."}`,help:e=>`<b>What you can type</b>

<code>buy 10 PEPE</code>: for 10 USDT
<code>sell half PEPE</code>
<code>alert BNB above 1000</code>
<code>buy 5 BNB every day at 9</code>

Or just a word: <code>balance</code>, <code>others see</code>, <code>deposit</code>, <code>send</code>, <code>limits</code>, <code>coins</code>, <code>practice</code>

I can only look and ask. An order goes out when you approve it in your wallet.

Telegram keeps chats with bots on its servers, so it could read this one.`+e+`

<i>Unofficial and open source, not made by Anoma, AnomaPay, Binance or Telegram. The bot takes no fee; AnomaPay does.</i>`,unclear:`I did not understand that.

Try <code>buy 10 PEPE</code>, <code>sell all PEPE</code> or <code>balance</code>.`,noToken:e=>`${e?`“${q(e)}” is not`:"That is not"} on AnomaPay’s list, so it cannot be traded there.`,notTradable:e=>`${q(e)} can be held and sent inside AnomaPay, but not traded there right now.`,cashToken:"USDT is the money you trade with. Which coin would you like to buy or sell?",noAmount:"How much? For example <code>buy 10 PEPE</code> spends 10 USDT, and <code>alert PEPE -10%</code> waits for a 10% fall.",oneAtATime:`One order at a time, please: one coin, bought with USDT or sold for USDT.

For example <code>sell all PEPE</code>, and when that is done <code>buy 20 Tesla</code>.`,onlyUsdt:"All amounts are in USDT. One USDT is about one dollar, so <code>buy 10 PEPE</code> spends about 10 dollars.",onlyTimes:`I can ask you to buy one coin for a fixed amount, every day, every week or every month (from the 1st to the 28th). Nothing else runs on a schedule.

<code>buy 5 BNB every day at 9</code>
<code>buy 20 Tesla every Monday at 8pm</code>
<code>buy 50 gold every month on the 15th</code>`,alone:"I never trade by myself. I can tell you when a price is reached, and then you decide. Type for example <code>alert BNB above 1000</code>.",notAlone:"I never trade by myself. I tell you as soon as the price is there, and then you decide.",unsure:e=>`<b>Did I read that right?</b>

${e}`,wish:{buy:(e,t)=>`Buy ${ee(e)} for ${G(t)}`,sell:(e,t)=>`Sell ${t>=1?"all":`${Number((t*100).toFixed(1))}%`} of your ${ee(e)}`},oddWords:e=>`

Words I do not know: ${e.slice(0,5).map(t=>`“${q(t.slice(0,30))}”`).join(", ")}`,readByClaude:`

<i>I could not read your sentence, so Claude read it for me.</i>`,claudeToo:`

<i>I asked Claude as well. That did not help.</i>`,claudeAsk:`

May I ask Claude, an AI made by Anthropic, when I cannot read a sentence? Only that sentence goes there, exactly as you typed it, without your name or account. You can change this under Help.`,claudeOn:e=>`From now on I ask Claude when I cannot read a sentence.${e?" Please type yours again.":""}`,claudeOff:"All right. Nothing you type goes to Claude.",helpClaude:e=>`

<blockquote expandable><b>${e?"A sentence I cannot read goes to Claude":"May a sentence I cannot read go to Claude?"}</b>
Claude is an AI made by Anthropic. ${e?"Only that sentence goes there":"If you allow it, only that sentence goes there"}, just as you typed it, without your name or account. What looks like secret words, a key or an address never does.</blockquote>`,nothingOpen:`No order is waiting, so nothing will be traded.

Price alerts and scheduled buys can be stopped in their lists.`,tooLate:"It is already on its way and cannot be stopped. I will tell you here when it is done.",thanks:"You are welcome.",secret:(e,t,n)=>`🔒 <b>That looked like ${e==="words"?"secret words":"a secret key"}. ${t?"I deleted your message":"Please delete your message"}${n?"s":""}${t?"":" now"}</b>

I kept nothing. But chats with bots pass through Telegram’s servers, so ${e==="words"?"they":"it"} may no longer be secret.${e==="key"?`

If it was only the number of a transaction, all is well.`:""}

<b>If ${e==="words"?"they belong":"it belongs"} to an account of yours, move your money to a new one:</b>
${ct.en(!0)}

Type such a secret only in the wallet itself. I never ask for it.`,maybeWords:`I did not understand that. Try <code>buy 10 PEPE</code> or <code>balance</code>.

If these were secret words of an account, delete your message now and type them only in the wallet itself. I passed nothing on.`,oldButton:"That button no longer works.",tooFast:"That was a lot at once. Please try again in a few seconds.",onlyText:"I can only read text. Type for example <code>buy 10 PEPE</code>, or tap Menu.",yourId:e=>`Your Telegram ID is <code>${e}</code>. If you run this bot, put it into OPERATOR_CHAT_ID to be told when something breaks.`,list:(e,t,n)=>`<b>What you can trade</b>

<b>Memecoins</b>
${e}

<b>Binance stock tokens</b>
${t}

<b>Coins</b>
${n}

You buy and sell everything with USDT on BNB Chain.`,pickCoin:e=>`<b>What would you like to buy${e===void 0?"":` for ${G(e)}`}?</b>`,pickAlertCoin:"🔔 <b>Which coin should I watch?</b>",pickAlertLine:(e,t)=>`${e.emoji} <b>${ee(e)}</b>
Price now ${fe(t)} USDT

How far must it move before I tell you? Tap one, or type a price or a percentage.`,pickPlanCoin:"🗓️ <b>What would you like to buy regularly?</b>",pickPlanAmount:e=>`${e.emoji} <b>${ee(e)}</b>

How much each time? Tap an amount, or type your own.`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${G(t)} of ${ee(e)}</b>

How often should I ask? For another time, type for example <code>buy ${Ze(t)} ${q(e.short)} every Friday at 21:30</code>.`,pickAmount:(e,t,n)=>`${e.emoji} <b>${ee(e)}</b>
${t===void 0?"":`Price now ${fe(t)} USDT
`}You have ${He(n)} to spend

How much would you like to spend? Tap an amount, or type your own. Round ones are common, so they stand out less.`,dayUsedUp:(e,t,n)=>`${e.emoji} <b>${ee(e)}</b>

Your limit is ${G(t)} per day, and you have spent ${G(n)} today. You can buy again tomorrow, or change the limit.`,pickSell:e=>`<b>What would you like to sell${e===void 0?"":e>=1?" all of":` ${Number((e*100).toFixed(1))}% of`}?</b>`,nothingToSell:"You have nothing to sell yet.",noneTraded:"What you have cannot be sold through me right now: it is not on my list of the coins that AnomaPay trades. It stays in your account. Your wallet has the newest list.",pickShare:(e,t,n)=>`${e.emoji} <b>${ee(e)}</b>
You have ${it(t,e)}${n===void 0?"":`, worth ${G(n)}`}

How much would you like to sell? Tap one, or type for example 30%.

Exactly what you bought, or half of it, is easy to recognise, so I round the amount. Only “All” stays exact: to hide better, choose “Nearly all”.`,notHeld:e=>`You have no ${ee(e)}.`,buyCard:(e,t,n,o,s)=>`<b>Buy ${ee(e)} with ${G(t)}</b>

${e.emoji} about ${it(n,e)}
Price ${fe(o)} USDT

Nothing is bought until you approve${s?" in your wallet":""}. You have 3 minutes, and the price is checked again when you approve.`,sellCard:(e,t,n,o,s,a)=>`<b>Sell ${n>=1?"all":`${Math.round(n*100)}% of`} your ${ee(e)}</b>

${e.emoji} ${it(t,e)}${n>=1?"":" (rounded)"}
💵 about ${G(o)}${s===void 0?"":`
${Ye(s)} compared with what you paid`}

Nothing is sold until you approve${a?" in your wallet":""}. You have 3 minutes, and the price is checked again when you approve.`,paused:"AnomaPay has paused its service on BNB Chain for now. Your money is where it was. Please try again later.",noPrice:(e,t)=>t?`I have had no price for ${ee(e)} since ${t}. Please try again later.`:`I could not get a price for ${ee(e)} just now. Please try again in a moment.`,tooLittle:(e,t)=>`You have ${He(e)} to spend, and this order needs ${G(t)}.`,overTrade:(e,t)=>`Your limit is ${G(e)} per buy, and this one is ${G(t)}.`,overDay:(e,t,n)=>`Your limit is ${G(e)} per day. You have spent ${G(t)} today, and this buy would make it ${G(n)}.`,noOrder:"No order was made. ",noPlan:"Nothing was scheduled. ",orderGone:"I cannot find that order.",orderClosed:"That order is already closed.",orderExpired:"The 3 minutes are over and the price may have moved. Try again to get a new one.",orderChanged:"Your balance or your limits changed after I showed this order, so it was not made.",approveOnPhone:"Real orders are approved in your wallet: press the button under the order.",cancelled:"Cancelled. Nothing was traded.",cancelledRest:"Cancelled. What you approved before that is already on its way, though, and cannot be stopped. I will tell you here when it is done.",sent:(e,t)=>`📨 <b>Your order is on its way</b>
${ne(Me.step[t==="buy"?"buying":"selling"](e))}

AnomaPay is now hiding who traded. That takes about a minute. You can close the wallet: I will tell you here when it is done.`,unknownOutcome:(e,t,n)=>`⏳ <b>No result yet for your order</b>
${ne(Me.step[t==="buy"?"buying":"selling"](e))}

<b>Please do not order it again.</b> It could happen twice. Your money is not lost: either the trade went through, or your account is as it was.

${n?"AnomaPay did take the order. I will tell you here as soon as I can see how it ended.":"The connection broke while the order was being sent to AnomaPay, so it may or may not have arrived. I keep checking and will tell you here how it turned out."}`,failed:(e,t,n)=>`⚠️ <b>Your ${t==="buy"?"purchase":"sale"} did not go through</b>
${ne(ee(e))}${n?`

${ts(n,e)?ne(q(n)):q(n)}`:""}`,step:{buying:e=>`Buying ${ee(e)}`,selling:e=>`Selling ${ee(e)}`,sending:e=>`Sending ${q(e)}`,adding:e=>`Moving ${q(e)} into your hidden account`},lost:(e,t)=>`⚠️ <b>No sign of it after ${t} minutes</b>
${ne(e)}

I treat it as not done and have stopped waiting. Your balance shows what you really have.`,done:e=>`✅ <b>Your ${e==="buy"?"purchase":"sale"} is done</b>`,receipt:(e,t)=>ne(Xe(e)+(t===void 0?"":`, ${Ye(t)} compared with what you paid`)),cashLeft:e=>`
Left to spend: ${ne(He(e))}`,inPublic:e=>`

👁️ ${e?"What the public record would show of a real trade":"What the public record shows"}
<blockquote>Coin, amount, time: public
Trader: ${Bt}</blockquote>`,whoseBar:"With an ordinary trading bot, your wallet address would be where the black bar is.",recordNote:"<i>If you open the public record, BscScan sees your IP address and which trade you look at.</i>",elsewhere:(e,t)=>`❓ <b>A ${e==="buy"?"purchase":"sale"} was made. By you?</b>
${ne(Xe(t))} (fee included)

${Me.notThroughMe}`,swapped:e=>`❓ <b>Coins were swapped. By you?</b>
${ne(Xe(e))} (fee included)

${Me.notThroughMe}`,notThroughMe:"This was done with your account but not through me, perhaps on another device. If that was you, all is well. <b>If not, press the button below at once.</b>",wasMe:"All right. I keep watching.",notMe:`⚠️ <b>Then somebody else knows your 24 words. Move your money now.</b>

${ct.en()}`,arrived:(e,t,n,o)=>`💵 <b>Now in your hidden account</b>
${ne(G(e)+(Math.abs(t-e)<.01?"":`. You have ${He(t)} to spend.`))}

👁️ ${o?"A stranger can see that this money came in. If you trade right away, that trade is":"If it came from an ordinary address, a stranger can see that. A trade right away is then"} easy to link to you. Once other users have used AnomaPay too, it gets harder.`+(n?`

<b>Last of 3 steps:</b> make a first small trade in a few hours. Shall I tell you when you are better hidden?`:""),arrivedCoin:(e,t)=>`📥 <b>${t==="nothing"?"An unknown coin":"A coin"} has arrived</b>
${ne(at(q(e)))}

`+{price:"To tell you about gain and loss, I count it as bought at the price of this moment.",name:"I could not get a price for it just now, so I cannot tell you about gain and loss.",nothing:"I cannot say what it is called, how much it is or what it is worth. If you do not know where it came from, leave it alone."}[t],sentOut:(e,t)=>`✅ <b>Your payment went through</b>
${ne(at(q(e)))}

👁️ ${t?"A stranger can see the amount and the address it went to. No record says that it came from you, but if the amount matches a deposit or a sale of yours, they can guess.":"A stranger cannot see who paid whom, or how much."}`,leftUnasked:e=>`⚠️ <b>Did you send this money?</b>

${ne(at(q(e)))} left your hidden account, and your wallet did not tell me about it. If you sent it yourself, all is well.

<b>If not, somebody else knows your 24 words. Move your money now.</b>
${ct.en()}`,waiting:e=>`📥 <b>Your deposit has arrived</b>

${ne(G(e))} is still at your deposit address, where everyone can see it. The next screen moves it into your hidden account.`,deposit:e=>`➕ <b>Add money</b>

1. Open the deposit screen. Your deposit address is only there. Never trust one that is written in a chat.
2. Send USDT to it on <b>BNB Chain (BEP20)</b>, from an exchange or any wallet.${e?" <b>The first time only</b>, send a tiny bit of BNB there too: the network fee takes about a cent of it.":""}
3. I tell you here when it has arrived. One tap in the wallet then moves it into your hidden account.

👁️ A stranger can see what arrives at that address, and that it goes on into AnomaPay. Your trades after that carry no address.`,depositPractice:"In practice you get pretend money instead of making a deposit. In a real account, the deposit screen would open here.",withdraw:`📤 <b>Send money</b>

You do this in your wallet. I cannot move money.

• To an ordinary address (0x…), it goes out on <b>BNB Chain (BEP20)</b>. If it belongs to an exchange, first check that it takes the coin there. A stranger can see the amount and that address.
• To another AnomaPay account, a stranger cannot see who paid whom, or how much.

Tip: do not send it back to the wallet you paid in from. That links the two ends.`,withdrawPractice:`📤 <b>Send money</b>

You do this in your wallet. Pretend money does not really leave, but you can see what a stranger would see: the amount and the address if you send to an ordinary address; not who paid whom, or how much, if you send to another AnomaPay account.`,balanceUnread:"I have not been able to read your balance yet. Please try again in a moment.",balance:(e,t,n,o,s)=>`💰 <b>${G(e)}</b>${n?`
<i>without the coins that have no price right now</i>`:""}

${t.join(`
`)}${s?`

${s}`:""}

👁️ Others see: ${Bt}${o?`

<i>Read ${o} minutes ago</i>`:""}`,soonBought:e=>`What you just bought (${q(be(e))}) usually shows up here within a minute.`,soonSold:"The money from your sale usually shows up here within a minute.",cashLine:e=>`💵 Cash: ${He(e)}`,holding:(e,t,n,o)=>`${e.emoji} ${q(be(e))}: ${n===void 0?`${tt.amount(t)} ${q(e.short)} (no price right now)`:`${G(n)}${o===void 0?"":`, ${Ye(o)}`}`}`,nameless:e=>`${e.emoji} ${e.short}: not on my list of coins, so I cannot say how much it is`,eye:{title:"👁️ <b>What others see</b>",nothing:"Nothing about you is public yet.",verdict:{trade:{easy:"A stranger could easily link your last trade to you.",possible:"With a lucky guess, a stranger could link your last trade to you.",hard:"Going by time and amount, your last trade is hard to link to you."},payment:{easy:"A stranger could easily link your last payment to your deposit.",possible:"With a lucky guess, a stranger could link your last payment to your deposit.",hard:"Going by time and amount, your last payment is hard to link to your deposit."},now:{easy:"If you trade now, a stranger could easily link it to you.",possible:"If you trade now, a stranger could link it to you with a lucky guess.",hard:"If you trade now, time and amount alone hardly tell that it was you."}},estimate:e=>`<i>${e?`A rule of thumb from ${e.toLocaleString("en-US")} hidden records of others`:"A rule of thumb"}. It can be wrong.</i>`,canFind:"What a stranger can find",couldFind:"With real money, a stranger could find",line:(e,t)=>`
• ${e}  ${t}`,in:(e,t)=>t?`${q(e)} came in`:`an address put in ${q(e)}`,out:(e,t)=>t?`${q(e)} went out`:`an address was paid ${q(e)}`,onlyIf:{in:"if from an ordinary address",out:"if to an ordinary address"},trade:(e,t)=>`${Xe(e)}${t?" (fee included)":""}`,now:"right now",atAddress:e=>`${G(e)} at your deposit address`,left:e=>`
… and ${e} more. The wallet shows them all.`,hidden:`

Trader, balance, coins: ${Jo}`,practice:`

<i>The first pretend money counts as put in a week ago. Practice never reaches the public record.</i>`,ask:{trade:"Could a stranger link your last trade to you?",payment:"Could a stranger link your last payment to your deposit?",now:"If you traded right now, could a stranger link it to you?"},level:{easy:"Yes, easily.",possible:"With a lucky guess.",hard:"Hardly, going by time and amount."},clue:({earlier:e,tie:t})=>{const n=e.kind==="in"?"came in":lt(e)==="buy"?"was bought":"the sale brought";switch(t.clue){case"number":return t.part==="rest"?`all that was left ${e.kind==="in"?"of what came in":"after an earlier trade"}`:`${{1:"exactly as much as",.75:"three quarters of what",.5:"half of what",.25:"a quarter of what"}[t.part]} ${n}`;case"size":return`about as much as ${n}`;case"coin":return"the same coin as in an earlier trade";default:return`${Gt(t.minutes)} after ${{in:"the deposit",trade:"another trade",out:"a payment"}[e.kind]}${t.clue==="alone"?", almost no other users in between":""}`}},why:e=>{const t=Et(e);return Me.eye.reason(e)+(t?` ${Me.eye.inside[t]}`:"")},inside:{in:"If your money came from another AnomaPay account, a stranger cannot see that it came in.",out:"If the money went to another AnomaPay account, a stranger cannot see that it left.",both:"If the money only went between AnomaPay accounts, a stranger cannot see that."},reason:({about:e,unsure:t,within:n,way:[o,...s]})=>{if(!o)return n?"Your money came from another AnomaPay account. When it was put into that one cannot be seen from here.":"I have not seen money come in, so I cannot compare.";const{earlier:a,later:r,tie:i}=o,l=e!=="now",d=Gt(i.minutes),h=l?"In between, other users made":"Since the money went in, other users have made";if(i.clue==="crowd")return`${h} ${Kt(i.others)}. Only those that could be mistaken for yours hide you.`;if(a.kind==="trade"&&r.kind==="out"&&e==="trade")return i.clue==="number"||i.clue==="size"?`What it brought was paid out${t.includes("out")?"":" to an address"} afterwards.`:`${d} later money was paid out${t.includes("out")?"":" to an address"}.`;if(s.length||a.kind!=="in")return`It ${l?"was":"would be"} ${Me.eye.clue(o)}, and that ${a.kind==="in"?"deposit":a.kind==="out"?"payment":lt(a)==="buy"?"purchase":"sale"} ${s.every($=>$.tie.level==="easy")?"is easy to link to you":"could be linked to you with a lucky guess"}.`;switch(i.clue){case"number":return`It ${l?"took":"would take"} ${Me.eye.clue(o)}. A number like that can be found again, however long you wait.`;case"soon":return l?`It came only ${d} after the money went in.`:`The money went in only ${d} ago.`;case"alone":return l?`It came ${d} after the money went in, and as far as I can count, almost nobody else used AnomaPay in between.`:`The money went in ${d} ago, and as far as I can count, almost nobody else has used AnomaPay since.`;case"few":return i.others===void 0?`How many other users ${l?"were active in between":"have been active since the money went in"} is not known right now.`:`${h} only ${Kt(i.others)}. That is not many.`;default:return`It ${l?"was":"would be"} ${Me.eye.clue(o)}, and that is a hint.`}},more:e=>e===1?"One other trade is easy to link to you.":`${e} other trades are easy to link to you.`,ahead:{easy:"A stranger could easily link this to you.",possible:"With a lucky guess, a stranger could link this to you.",hard:"Hard for a stranger to link this to you."},twin:e=>`This is ${Me.eye.clue(e)}, so a stranger can match the two records.`,short:e=>{const{level:t,way:n,twin:o}=e,s=o&&t!=="easy"?Me.eye.twin(o):"";return n.length?[{easy:"Easy to link to you.",possible:"A lucky guess could link it to you.",hard:"Hard to link to you."}[t],[Me.eye.provided(e),s||(t==="hard"?"":Me.eye.brief(n[0]))].filter(Boolean).join(" ")]:[s,""]},provided:e=>{const t=Et(e);return t?{in:"That is if your money came from an ordinary address.",out:"That is if the money went to an ordinary address.",both:"That is if ordinary addresses were at the other end."}[t]:""},brief:e=>{const{earlier:t,tie:n}=e;return t.kind!=="in"||n.clue==="number"||n.clue==="size"?`${at(Me.eye.clue(e))}.`:n.clue==="soon"?`The money went in only ${Gt(n.minutes)} ago.`:n.clue==="alone"?"Almost nobody else has used AnomaPay since the money went in.":n.others===void 0?"How many other users were active since is not known right now.":`Only about ${Je(n.others)} deposits, payments and trades by others since the money went in.`},unreal:"If this were real money:",better:`<blockquote expandable><b>To hide better</b>
• Wait a while after you add money.
• Trade round amounts such as 5, 10, 25 or 50.
• Do not sell or send exactly what you bought, or exactly half of it.
• Never send money back to the wallet it came from.

I count records, not people: one busy person can leave many.</blockquote>`},search:{result:e=>(e?`🔎 <b>Your address is there</b>

The public record of your last trade contains your deposit address.`:`🔎 <b>Your address is not there</b>

I read the whole public record of your last trade, and your deposit address is not in it.`)+`

I got the record from a public server. It knows that somebody looked at this trade, not who. If you open the record yourself, BscScan sees your IP address.`,silent:`🔎 <b>I could not look just now</b>

No public server has answered. Please try again in a moment.`},waitCrowdSet:e=>`🔔 <b>I will tell you</b>

${e===void 0?"I cannot say yet how long that takes.":`That can take ${e<=15?"up to about 12 hours":e<=30?"up to about a day":e<=54?"up to about two days":"several days"}.`} I wait until enough other users have used AnomaPay, and then up to 12 hours more, so that nobody can work out when I told you.`,notWaiting:"All right. I am not waiting any more.",goodMoment:e=>`👁️ <b>You are better hidden now</b>

Since your money came in, other users have made ${Kt(e)}. A trade is harder to link to you from here on. There is no hurry: the longer you wait, the harder it gets.`,noCount:e=>`👁️ <b>I cannot tell yet when you will be better hidden</b>

Since ${e} no public server has answered me, so I cannot count how much other users have used AnomaPay. I keep trying and will tell you once I know.

If you do not want to wait for that: the more time between your deposit and a trade, the better. A day is much better than an hour.`,late:e=>`<i>That was on ${e}. I could not tell you sooner.</i>`,stop:(e,t,n,o,s)=>`📉 <b>A coin is down ${s}% or more</b>
${ne(`${ee(e)} is down ${Qe(t)} since you bought it. You paid ${G(n)}, now it is worth ${G(o)}.`)}

Sell? Nothing is sold until you approve.

You can change the ${s}% in the settings.`,profit:(e,t,n,o,s)=>`📈 <b>A coin is up ${s}% or more</b>
${ne(`${ee(e)} is up ${Qe(t)} since you bought it. You paid ${G(n)}, now it is worth ${G(o)}.`)}

Take the profit? Nothing is sold until you approve.

You can change the ${s}% in the settings.`,kept:e=>`${ee(e)} stays. I will stay quiet about it until the price has come halfway back, or you buy more.`,alerts:(e,t,n)=>{const o=[t!==null&&`falls ${t}%`,n!==null&&`rises ${n}%`].filter(Boolean).join(" or ");return`🔔 <b>Price alerts</b>

${e.length?`${e.join(`
`)}

Tap one below to delete it.`:"None yet."}

To add one, type <code>alert BNB above 1000</code> or <code>alert PEPE -10%</code>.${o&&`

I also tell you when a coin you bought ${o}.`}`},alertLine:(e,t,n)=>`${e.emoji} ${q(be(e))} ${t} ${fe(n)} USDT`,alertShort:(e,t,n)=>`${Nt(e)} ${t} ${fe(n)}`,alertHead:`🔔 <b>I will tell you when it happens</b>

`,alertSet:(e,t,n)=>`${e}

Now ${fe(t)} USDT. ${Qe(n)==="0%"?"It is almost there.":`It has to ${n>0?"rise":"fall"} another ${Qe(n)}.`}`,alertPassed:(e,t)=>`${ee(e)} is already there: ${fe(t)} USDT.`,alertFar:(e,t,n)=>`${e.emoji} <b>${ee(e)}</b>

${fe(t)} USDT is far away from the price now, ${fe(n)} USDT. Is that the price you mean?`,untraded:`

AnomaPay does not trade this coin at the moment.`,alertHit:(e,t,n,o)=>`🔔 <b>${q(be(e))} reached ${fe(t)} USDT</b>

Now ${fe(n)} USDT, ${Ye(o)} since you set this alert.

Nothing was traded.`,blind:(e,t)=>`⚠️ <b>I cannot watch some prices</b>
${ne(`${es(e)}${e.length>3?` and ${e.length-3} more`:""}`)}

No price has come in since ${t}. Until it is back, I cannot send you price alerts or tell you when a coin you bought has fallen or risen a lot. After that I go on watching by myself.`,tooManyAlerts:"I keep up to 20 alerts. Please delete one first.",when:e=>{const t=`${Ve(e.hour)}:${Ve(e.minute)}`;return e.every==="day"?`every day around ${t}`:e.every==="week"?`every ${qn[e.weekday??1]} around ${t}`:`every month on the ${zn(e.monthday??1)} around ${t}`},plans:e=>`🗓️ <b>Scheduled buys</b>

${e.length?`${e.join(`
`)}

Tap one below to stop it.`:"None yet."}

To add one, type <code>buy 5 BNB every day at 9</code> or <code>buy 20 Tesla every Monday at 8pm</code>.

I only ask. Every buy still needs your approval.`,planLine:(e,t,n)=>`${e.emoji} ${G(t)} of ${q(be(e))}, ${n}`,planShort:(e,t,n)=>`${Nt(e)} ${G(t)}, ${n.every==="day"?"daily":n.every==="week"?qn[n.weekday??1].slice(0,3):zn(n.monthday??1)} ${Ve(n.hour)}:${Ve(n.minute)}`,planSet:(e,t,n,o)=>`🗓️ <b>I will ask you when it is time</b>

${e}
First time: ${t}${n?` (${q(n)})`:""}, or up to an hour later.${o}

Every buy still needs your approval.

👁️ The same amount at the same time, again and again, can be recognised as one person’s. So I ask at another minute each time. Change the amount now and then, too.`,countInUtc:`

I count in UTC until you have opened the wallet once. After that I count in your own time.`,planDue:(e,t,n,o)=>`🗓️ <b>Time for your scheduled buy</b>
${ne(`${e.emoji} ${G(t)} of ${ee(e)}${o===void 0?"":`. Price now ${fe(o)} USDT`}`)}
${at(n)}

Nothing is bought until you approve.`,planUntraded:e=>`🗓️ <b>Time for your scheduled buy, but it is not possible right now</b>
${ne(e)}

AnomaPay does not trade this coin at the moment. I will ask again next time.`,planMissed:(e,t)=>`🗓️ <b>A scheduled buy was missed</b>
${ne(e)}

Nothing was bought. I could not ask you on ${t}. I will ask again next time.`,planSkipped:"Skipped. I will ask again next time.",planGoing:"This scheduled buy is already on its way. I will tell you here when it is done.",planDone:e=>`This scheduled buy is already done: ${e}. I will ask again next time.`,planStopped:"Stopped. I will not ask for this one again.",tooManyPlans:"I keep up to 10 scheduled buys. Please stop one first.",limit:e=>e===null?"no limit":G(e),settings:e=>`⚙️ <b>Settings</b>

Most per buy: ${e.trade}
Most per day: ${e.day}
Tell me when a coin falls: ${e.fall}
Tell me when a coin rises: ${e.rise}
Cover coins and amounts: ${e.covered?"on":"off"}

I take no order above your limits. If you buy in the wallet itself, it asks you once more.

Covered: what I send by myself shows coins and amounts only after a tap, so that nobody reads them on your lock screen. Price alerts are not covered.`,covered:"<i>I cover coins and amounts, so that nobody reads them on your lock screen. Tap to see them. You can change this in the settings.</i>",offWord:"off",ruleAsk:{maxPerTrade:"What is the most one buy may spend? (USDT)",maxPerDay:"What is the most all buys of one day may spend? (USDT)",stopLossPct:"How far may a coin fall below what you paid before I tell you?",takeProfitPct:"How far must a coin rise above what you paid before I tell you?"},ruleSet:`Changed.

`,forgetAsk:`<b>Delete everything I know about you?</b>

• your Telegram ID, language and time zone
• the addresses and view-only keys of your account, and the list of your trades
• your settings, alerts, scheduled buys and orders, and your pretend money

After that I can neither read your balance nor warn you.

Your money is not touched: the key to it is on your phone. This chat is kept by Telegram, so delete it there if you want it gone.`,forgotten:e=>(e?"<b>Done. I know nothing about you any more.</b>":`<b>Forgotten, but not yet erased</b>

${It.en}`)+`

Your account and your money are still in your wallet. If you want me to watch it again, switch that on in the wallet’s settings.`,notWatching:e=>`<b>I no longer watch your account</b>

I deleted its view-only keys, so I can neither read your balance nor warn you.${e?"":` ${It.en}`}

These keys cannot be changed. If you think that somebody copied them before, open a new account in the wallet’s settings and move your money there. You can switch me on again there, too.`,profile:{short:"Trade on BNB Chain without your address on it. The record shows the trade, not who made it. Unofficial, open source.",about:`Everyone sees the trade. Not who made it.

• Trades run inside AnomaPay, so the public record never says who traded
• The key that moves money stays on your phone. The bot can only look
• It speaks first: price alerts, scheduled buys, and when a coin you bought falls or rises a lot
• Try everything with pretend money

Unofficial open-source project, not made by Anoma, AnomaPay or Binance.`,commands:{start:"Menu",buy:"Buy",sell:"Sell",balance:"What I have",stranger:"What others see",alerts:"Price alerts",plans:"Scheduled buys",settings:"Limits and other settings",practice:"Practice with pretend money",language:"English / 한국어",help:"What you can type",forget:"Delete what the bot knows about me"},menuButton:"Wallet"}},Be={b:{tryIt:"🧪 가짜 돈으로 해 보기",openReal:"진짜 계좌 만들기",otherLang:"English",buy:"구매",sell:"판매",balance:"잔고",eye:"남이 보는 것",alerts:"가격 알림",plans:"예약 구매",add:"입금",out:"보내기",more:"더 보기",settings:"설정",help:"도움말",wallet:"내 지갑 열기",menu:"← 메뉴",back:"← 뒤로",practiceOn:"🧪 연습",practiceOff:"연습 끝내기",topUp:"가짜 돈 100 USDT 더",approve:"승인",approveOnPhone:"지갑에서 승인하기",cancel:"취소",again:"다시 해 보기",words:"24개 단어 적어 두기",moveIn:"비공개 계좌로 옮기기",openDeposit:"입금 화면 열기",openSend:"보내기 화면 열기",eyeOnPhone:"지갑에서 보기",search:"내 주소 찾아보기",publicRecord:"공개 기록",sellAll:"전부 판매",sellHalf:"절반 판매",keep:"그냥 두기",skip:"이번은 건너뛰기",buyNow:"지금 사기",onceMore:"한 번 더 사기",stopPlan:"예약 지우기",alertMe:"사지 말고 알림만",newAlert:"+ 알림 추가",newPlan:"+ 예약 추가",memes:"밈코인",stocks:"주식 토큰",coins:"코인",all:"전부",most:"거의 전부",tradeList:"살 수 있는 것 보기",changeLimit:"한도 바꾸기",lines:"내릴 때·오를 때 알림",perTrade:"한 번에",perDay:"하루에",fall:"내릴 때",rise:"오를 때",noLimit:"제한 없음",off:"끄기",cover:"금액 가리기",uncover:"금액 그대로 보이기",waitCrowd:"숨기 좋을 때 알려 주기",stopWaiting:"기다리지 않기",keepSome:"거의 전부만 팔기",wasMe:"제가 보냈습니다",notMe:"제가 한 것이 아닙니다",forget:"모두 지우기",myData:"내 정보 지우기",yes:"네, 맞습니다",no:"아니요",claudeNow:"Claude에게 묻기",claudeNo:"묻지 않기",claudeOn:"Claude 도움 켜기",claudeOff:"Claude 도움 끄기"},buyFor:e=>`${G(e)}어치 사기`,planFor:e=>`${G(e)}로 예약하기`,practiceTag:`🧪 <i>연습</i>

`,start:e=>`<b>거래는 보여도, 누군지는 안 보입니다.</b>

거래한 사람을 가려 주는 결제 시스템 AnomaPay 안에서 BNB Chain의 코인을 사고팝니다. 보통 거래 봇과 달리, 공개 기록에 지갑 주소가 남지 않습니다.

• 밈코인, 테슬라 같은 주식 토큰, 금
• 얼마나 잘 숨었는지 알려 드립니다
• 가격을 지켜보다가 먼저 말을 겁니다
• 직접 승인하셔야만 돈이 움직입니다`+(e?`

<i>지금 이 봇은 연습 모드로만 돌고 있습니다.</i>`:""),noAccount:"아직 계좌가 없습니다. 진짜 계좌를 만들거나, 가짜 돈으로 먼저 해 보세요.",practiceOn:e=>`🧪 <b>연습을 시작합니다</b>

가짜 돈 ${tt.cash(e)} USDT가 있습니다. 가격은 진짜이고 돈은 가짜라서, 실제로는 아무것도 사고팔지 않습니다.

코인을 누르면 살 수 있습니다. <code>페페 10달러 사</code>라고 보내도 됩니다.`,practiceToppedUp:e=>`가짜 돈이 ${tt.cash(e)} USDT가 됐습니다.`,practiceOff:"연습을 끝냈습니다. 연습 돈은 그대로 두었습니다. <code>연습</code>이라고 보내면 돌아갑니다.",accountOpen:`✅ <b>계좌가 생겼습니다 (3단계 중 1단계)</b>

돈을 움직이는 열쇠는 이 폰에만 있습니다. 제가 가진 것은 보기 전용 열쇠입니다. 이 계좌에서 일어나는 일을 전부 보고 제때 알려 드릴 수 있지만, 돈을 움직일 수는 없습니다.

<b>다음:</b> 24개 단어를 적어 두세요. 폰을 잃어버리면 이 단어로만 돈을 되찾을 수 있습니다. 그다음 USDT를 조금 넣어 보세요.`,accountHere:`✅ <b>이제부터 이 계좌를 지켜봅니다</b>

지금 지갑에 열려 있는 계좌입니다. 제가 가진 것은 보기 전용 열쇠입니다. 이 계좌에서 일어나는 일을 전부 보고 제때 알려 드릴 수 있지만, 돈을 움직일 수는 없습니다.

직접 켠 것이 아니라면 누군가 이 텔레그램 계정을 쓰고 있는 것입니다. 텔레그램 설정에서 기기 목록을 확인하세요.`,accountChanged:`🔄 <b>계좌를 바꾸셨나요?</b>

이제 지갑에서 방금 연 계좌를 지켜봅니다. 입금 주소도 이 계좌의 것으로 바뀌었습니다. 전에 쓰던 계좌와 그 돈은 그대로 있고, 그 계좌의 24개 단어로 다시 열 수 있습니다.

직접 바꾼 것이 아니라면 누군가 이 텔레그램 계정을 쓰고 있는 것입니다. 텔레그램 설정에서 기기 목록을 확인하세요.`,languageSet:"이제부터 한국어로 말하겠습니다.",menu:`<b>무엇을 할까요?</b>

버튼을 누르거나, 이렇게 보내세요.
<code>페페 10달러 사</code>
<code>페페 절반 팔아</code>
<code>비앤비 1000 넘으면 알려줘</code>
<code>매일 9시 비앤비 5달러 사줘</code>`,more:e=>`<b>더 보기</b>

설정에서는 한도와, 제가 언제 먼저 말을 걸지 정합니다.${e?"":" 연습은 가짜 돈으로 합니다."}`,help:e=>`<b>이렇게 보내면 됩니다</b>

<code>페페 10달러 사</code>: 10 USDT어치
<code>페페 절반 팔아</code>
<code>비앤비 1000 넘으면 알려줘</code>
<code>매일 9시 비앤비 5달러 사줘</code>

한마디만 보내도 됩니다: <code>잔고</code>, <code>남이 보는 것</code>, <code>입금</code>, <code>보내기</code>, <code>한도</code>, <code>목록</code>, <code>연습</code>

저는 보고 묻기만 합니다. 주문은 지갑에서 직접 승인하셔야 나갑니다.

봇과의 대화는 텔레그램 서버에 남으므로 텔레그램은 볼 수 있습니다.`+e+`

<i>비공식 오픈소스 프로젝트입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 이 봇이 받는 수수료는 없고, AnomaPay 수수료는 따로 있습니다.</i>`,unclear:`무슨 뜻인지 모르겠습니다.

<code>페페 10달러 사</code>, <code>페페 전부 팔아</code>, <code>잔고</code>처럼 보내 보세요.`,noToken:e=>`${e?`“${q(e)}”: `:""}AnomaPay 목록에 없어서 거래할 수 없습니다.`,notTradable:e=>`${q(e)}: AnomaPay 안에 두거나 보낼 수는 있지만, 지금은 거래할 수 없습니다.`,cashToken:"USDT는 거래할 때 쓰는 돈입니다. 어떤 코인을 사거나 팔까요?",noAmount:"얼마나 할까요? <code>페페 10달러 사</code>는 10 USDT어치를 사고, <code>페페 10% 내리면 알려줘</code>는 10% 내리기를 기다립니다.",oneAtATime:`주문은 한 번에 하나씩만 받습니다. 코인 하나를 USDT로 사거나, 팔아서 USDT로 받습니다.

예: <code>페페 전부 팔아</code>, 끝나면 <code>테슬라 20달러 사</code>`,onlyUsdt:"금액은 모두 USDT입니다. 1 USDT는 약 1달러라서, <code>페페 10달러 사</code>는 10달러쯤 쓰는 주문입니다.",onlyTimes:`예약은 코인 하나를 정한 금액만큼 매일, 매주, 매달(1일~28일) 사는 것만 됩니다. 때가 되면 살지 물어봅니다.

<code>매일 9시 비앤비 5달러 사줘</code>
<code>매주 월요일 저녁 8시 테슬라 20달러 사줘</code>
<code>매달 15일 금 50달러 사줘</code>`,alone:"저는 혼자서 사고팔지 않습니다. 가격이 되면 알려 드릴 수는 있습니다. 그때 직접 정하시면 됩니다. 예: <code>비앤비 1000 넘으면 알려줘</code>",notAlone:"저는 혼자서 사고팔지 않습니다. 그 가격이 되면 바로 알려 드리겠습니다. 살지 팔지는 그때 직접 정하시면 됩니다.",unsure:e=>`<b>이렇게 읽은 것이 맞나요?</b>

${e}`,wish:{buy:(e,t)=>`${ee(e)} ${G(t)}어치 구매`,sell:(e,t)=>`${ee(e)} ${t>=1?"전부":`${Number((t*100).toFixed(1))}%`} 판매`},oddWords:e=>`

모르는 말: ${e.slice(0,5).map(t=>`“${q(t.slice(0,30))}”`).join(", ")}`,readByClaude:`

<i>제가 읽지 못한 문장이라 Claude가 대신 읽었습니다.</i>`,claudeToo:`

<i>Claude에게도 물어봤지만 알아내지 못했습니다.</i>`,claudeAsk:`

제가 못 읽는 문장은 Anthropic의 AI인 Claude에게 물어봐도 될까요? 그 문장만 쓰신 그대로 보내고, 이름이나 계좌는 보내지 않습니다. 도움말에서 언제든 바꿀 수 있습니다.`,claudeOn:e=>`이제 못 읽는 문장은 Claude에게 물어보겠습니다.${e?" 방금 쓰신 문장을 다시 보내 주세요.":""}`,claudeOff:"알겠습니다. 쓰신 글은 Claude에게 보내지 않습니다.",helpClaude:e=>`

<blockquote expandable><b>${e?"못 읽는 문장은 Claude에게 묻습니다":"못 읽는 문장을 Claude에게 물어봐도 될까요?"}</b>
Claude는 Anthropic의 AI입니다. ${e?"그 문장만":"허락하시면 그 문장만"} 쓰신 그대로 보내고, 이름이나 계좌는 보내지 않습니다. 비밀 단어, 열쇠, 주소처럼 보이는 글은 보내지 않습니다.</blockquote>`,nothingOpen:`기다리는 주문이 없습니다. 아무것도 거래되지 않습니다.

가격 알림과 예약은 각 목록에서 지울 수 있습니다.`,tooLate:"이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.",thanks:"별말씀을요.",secret:(e,t)=>`🔒 <b>${e==="words"?"비밀 단어":"비밀 열쇠"}처럼 보입니다. ${t?"보내신 글을 지웠습니다":"보내신 글을 지금 지워 주세요"}</b>

저는 남겨 두지 않았습니다. 하지만 봇과의 대화는 텔레그램 서버를 거치기 때문에, 이제 비밀이 아닐 수 있습니다.${e==="key"?`

거래 번호였다면 괜찮습니다.`:""}

<b>쓰고 계신 계좌의 것이라면 돈을 새 계좌로 옮기세요.</b>
${ct.ko(!0)}

이런 비밀은 지갑 화면에만 적으세요. 저는 절대 묻지 않습니다.`,maybeWords:`무슨 뜻인지 모르겠습니다. <code>페페 10달러 사</code>나 <code>잔고</code>처럼 보내 보세요.

혹시 계좌의 비밀 단어였다면 지금 그 글을 지우고, 지갑 화면에만 적으세요. 저는 아무 데도 넘기지 않았습니다.`,oldButton:"이 버튼은 이제 쓸 수 없습니다.",tooFast:"한꺼번에 너무 많이 왔습니다. 몇 초 뒤에 다시 해 주세요.",onlyText:"저는 글자만 읽을 수 있습니다. <code>페페 10달러 사</code>처럼 적거나 메뉴를 눌러 주세요.",yourId:e=>`텔레그램 ID는 <code>${e}</code>입니다. 이 봇을 직접 운영한다면 이 ID를 OPERATOR_CHAT_ID에 넣으세요. 고장이 나면 알림을 받습니다.`,list:(e,t,n)=>`<b>거래할 수 있는 것</b>

<b>밈코인</b>
${e}

<b>바이낸스 주식 토큰</b>
${t}

<b>코인</b>
${n}

모두 BNB Chain의 USDT로 사고팝니다.`,pickCoin:e=>`<b>${e===void 0?"":`${G(e)}로 `}무엇을 살까요?</b>`,pickAlertCoin:"🔔 <b>어떤 코인을 지켜볼까요?</b>",pickAlertLine:(e,t)=>`${e.emoji} <b>${ee(e)}</b>
지금 가격 ${fe(t)} USDT

얼마나 움직이면 알려 드릴까요? 하나를 누르거나, 가격이나 %를 적어 주세요.`,pickPlanCoin:"🗓️ <b>무엇을 정기적으로 살까요?</b>",pickPlanAmount:e=>`${e.emoji} <b>${ee(e)}</b>

한 번에 얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요.`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${ee(e)} ${G(t)}어치</b>

얼마나 자주 물어볼까요? 다른 시간은 <code>매주 금요일 밤 9시 ${q(be(e))} ${Ze(t)}달러 사줘</code>처럼 보내면 됩니다.`,pickAmount:(e,t,n)=>`${e.emoji} <b>${ee(e)}</b>
${t===void 0?"":`지금 가격 ${fe(t)} USDT
`}쓸 수 있는 돈 ${He(n)}

얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요. 딱 떨어지는 금액은 다른 이용자들도 많이 써서 덜 눈에 띕니다.`,dayUsedUp:(e,t,n)=>`${e.emoji} <b>${ee(e)}</b>

지금 한도는 하루에 ${G(t)}이고, 오늘 ${G(n)}를 썼습니다. 내일 다시 살 수 있고, 한도를 바꿔도 됩니다.`,pickSell:e=>`<b>무엇을 ${e===void 0?"":e>=1?"전부 ":`${Number((e*100).toFixed(1))}% `}팔까요?</b>`,nothingToSell:"아직 팔 것이 없습니다.",noneTraded:"가지고 계신 코인은 지금 저를 통해 팔 수 없습니다. 제가 아는 AnomaPay 거래 목록에 없는 코인입니다. 코인은 계좌에 그대로 있습니다. 가장 새로운 목록은 지갑에 있습니다.",pickShare:(e,t,n)=>`${e.emoji} <b>${ee(e)}</b>
가진 양 ${it(t,e)}${n===void 0?"":`, 지금 ${G(n)}`}

얼마나 팔까요? 하나를 누르거나, 30%처럼 적어 주세요.

산 수량 그대로나 딱 절반을 팔면 남이 알아보기 쉬워서, 딱 떨어지는 수량으로 맞춰 드립니다. “전부”만은 맞출 수 없으니, 더 잘 숨으려면 “거의 전부”를 고르세요.`,notHeld:e=>`${ee(e)}: 가지고 있지 않습니다.`,buyCard:(e,t,n,o,s)=>`<b>${G(t)}로 ${ee(e)} 구매</b>

${e.emoji} 약 ${it(n,e)}
가격 ${fe(o)} USDT

${s?"지갑에서 ":""}승인하셔야 삽니다. 3분 안에 승인하면 되고, 가격은 그때 다시 확인합니다.`,sellCard:(e,t,n,o,s,a)=>`<b>${ee(e)} ${n>=1?"전부":`${Math.round(n*100)}%`} 판매</b>

${e.emoji} ${it(t,e)}${n>=1?"":" (딱 떨어지게)"}
💵 약 ${G(o)}${s===void 0?"":`
산 값보다 ${Ye(s)}`}

${a?"지갑에서 ":""}승인하셔야 팝니다. 3분 안에 승인하면 되고, 가격은 그때 다시 확인합니다.`,paused:"AnomaPay가 지금 BNB Chain 서비스를 멈춰 두었습니다. 돈은 그대로 있습니다. 나중에 다시 해 주세요.",noPrice:(e,t)=>t?`${ee(e)}: ${t}부터 가격이 들어오지 않습니다. 나중에 다시 해 주세요.`:`${ee(e)} 가격을 지금 가져오지 못했습니다. 잠시 뒤 다시 해 주세요.`,tooLittle:(e,t)=>`쓸 수 있는 돈은 ${He(e)}인데 이 주문은 ${G(t)}입니다.`,overTrade:(e,t)=>`지금 한도는 한 번에 ${G(e)}인데, 이번 주문은 ${G(t)}입니다.`,overDay:(e,t,n)=>`지금 한도는 하루에 ${G(e)}입니다. 오늘 이미 ${G(t)}를 썼고, 이번 것까지 하면 ${G(n)}가 됩니다.`,noOrder:"주문을 넣지 않았습니다. ",noPlan:"예약하지 않았습니다. ",orderGone:"그 주문을 찾지 못했습니다.",orderClosed:"이미 끝난 주문입니다.",orderExpired:"3분이 지나 가격이 바뀌었을 수 있습니다. 다시 하면 새 가격으로 보여 드립니다.",orderChanged:"주문을 보여 드린 뒤에 잔고나 한도가 바뀌어서 이 주문은 넣지 않았습니다.",approveOnPhone:"진짜 주문은 지갑에서 승인합니다. 주문 아래 버튼을 눌러 주세요.",cancelled:"취소했습니다. 아무것도 거래하지 않았습니다.",cancelledRest:"취소했습니다. 다만 그 전에 승인하신 것은 이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.",sent:(e,t)=>`📨 <b>주문이 나갔습니다</b>
${ne(Be.step[t==="buy"?"buying":"selling"](e))}

지금 AnomaPay가 거래한 사람을 가리는 작업을 하고 있습니다. 1분쯤 걸립니다. 지갑은 닫아도 됩니다. 끝나면 여기로 알려 드립니다.`,unknownOutcome:(e,t,n)=>`⏳ <b>주문 결과를 기다립니다</b>
${ne(Be.step[t==="buy"?"buying":"selling"](e))}

<b>다시 주문하지 마세요.</b> 같은 거래가 두 번 될 수 있습니다. 돈은 사라지지 않습니다. 거래가 됐거나, 아니면 계좌가 그대로입니다.

${n?"AnomaPay가 주문을 받은 것까지는 확인했습니다. 어떻게 끝났는지 보이는 대로 여기로 알려 드립니다.":"AnomaPay에 보내다가 연결이 끊겨서, 도착했을 수도 있고 아닐 수도 있습니다. 계속 확인하고, 어떻게 됐는지 여기로 알려 드립니다."}`,failed:(e,t,n)=>`⚠️ <b>${t==="buy"?"사지":"팔지"} 못했습니다</b>
${ne(ee(e))}${n?`

${ts(n,e)?ne(q(n)):q(n)}`:""}`,step:{buying:e=>`${ee(e)} 구매`,selling:e=>`${ee(e)} 판매`,sending:e=>`${q(e)} 보내기`,adding:e=>`비공개 계좌로 ${q(e)} 옮기기`},lost:(e,t)=>`⚠️ <b>${t}분이 지나도 확인되지 않습니다</b>
${ne(e)}

안 된 것으로 보고 그만 기다립니다. 실제로 가진 것은 잔고에서 볼 수 있습니다.`,done:e=>`✅ <b>${e==="buy"?"구매":"판매"}가 끝났습니다</b>`,receipt:(e,t)=>ne(Xe(e)+(t===void 0?"":`, 산 값보다 ${Ye(t)}`)),cashLeft:e=>`
남은 돈 ${ne(He(e))}`,inPublic:e=>`

👁️ ${e?"진짜 거래였다면 공개 기록에 남을 것":"공개 기록에 남은 것"}
<blockquote>코인, 금액, 시각: 누구나 볼 수 있음
거래한 사람: ${Bt}</blockquote>`,whoseBar:"보통 거래 봇이었다면 검은 줄 자리에 지갑 주소가 적혔을 것입니다.",recordNote:"<i>공개 기록을 열면, 이 거래를 본 IP 주소를 BscScan이 알게 됩니다.</i>",elsewhere:(e,t)=>`❓ <b>${e==="buy"?"구매":"판매"}가 끝났습니다. 직접 하셨나요?</b>
${ne(Xe(t))} (수수료 포함)

${Be.notThroughMe}`,swapped:e=>`❓ <b>코인을 바꿨습니다. 직접 하셨나요?</b>
${ne(Xe(e))} (수수료 포함)

${Be.notThroughMe}`,notThroughMe:"저를 거치지 않고 이 계좌로 한 거래입니다. 다른 기기에서 하셨을 수 있습니다. 직접 하셨다면 괜찮습니다. <b>아니라면 바로 아래 버튼을 누르세요.</b>",wasMe:"알겠습니다. 계속 지켜보겠습니다.",notMe:`⚠️ <b>그렇다면 누군가 24개 단어를 알아낸 것입니다. 지금 돈을 옮기세요.</b>

${ct.ko()}`,arrived:(e,t,n,o)=>`💵 <b>돈이 비공개 계좌에 들어왔습니다</b>
${ne(G(e)+(Math.abs(t-e)<.01?"":`. 쓸 수 있는 돈은 모두 ${He(t)}입니다.`))}

👁️ ${o?"이 돈이 들어온 것은 남에게 보입니다.":"보통 주소에서 온 돈이라면 들어온 것이 남에게 보입니다. 그럴 때"} 지금 바로 거래하면 누가 했는지 남이 쉽게 알 수 있습니다. 다른 이용자들도 AnomaPay를 쓰고 나면 어려워집니다.`+(n?`

<b>3단계 중 마지막:</b> 몇 시간 뒤에 작은 거래를 한 번 해 보세요. 숨기 좋은 때가 되면 알려 드릴까요?`:""),arrivedCoin:(e,t)=>`📥 <b>${t==="nothing"?"모르는 코인이":"코인이"} 들어왔습니다</b>
${ne(q(e))}

`+{price:"손익을 알려 드릴 때는 지금 가격에 산 것으로 셉니다.",name:"지금 가격을 받지 못해서 손익은 알려 드리지 못합니다.",nothing:"이름과 수량, 가격을 제가 알 수 없습니다. 어디서 왔는지 모르는 것이면 그대로 두세요."}[t],sentOut:(e,t)=>`✅ <b>보내기가 끝났습니다</b>
${ne(q(e))}

👁️ ${t?"금액과 받은 주소는 남에게 보입니다. 누가 보냈는지는 기록에 없지만, 금액이 앞서 한 입금이나 판매와 맞으면 짐작할 수 있습니다.":"누가 누구에게 얼마를 보냈는지 남에게 보이지 않습니다."}`,leftUnasked:e=>`⚠️ <b>돈이 나갔습니다. 직접 보내셨나요?</b>

비공개 계좌에서 나간 것: ${ne(q(e))}. 지갑에서 보냈다는 연락을 받지 못했습니다. 직접 보내셨다면 괜찮습니다.

<b>아니라면 누군가 24개 단어를 알아낸 것입니다. 지금 돈을 옮기세요.</b>
${ct.ko()}`,waiting:e=>`📥 <b>입금한 돈이 도착했습니다</b>

${ne(G(e))}가 아직 입금 주소에 있습니다. 누구나 볼 수 있는 곳입니다. 다음 화면에서 비공개 계좌로 옮기세요.`,deposit:e=>`➕ <b>입금</b>

1. 입금 화면을 여세요. 입금 주소는 그 화면에만 있습니다. 채팅에 적힌 주소는 믿지 마세요.
2. 거래소나 지갑에서 그 주소로 USDT를 <b>BNB Chain(BEP20)</b>으로 보내세요.${e?" <b>처음 한 번만</b> BNB도 아주 조금 보내세요. 네트워크 수수료로 1센트어치쯤 씁니다.":""}
3. 도착하면 여기로 알려 드립니다. 그때 지갑에서 한 번 누르면 비공개 계좌로 옮겨집니다.

👁️ 그 주소로 들어온 돈과, 그 돈이 AnomaPay로 들어간 것까지는 남에게 보입니다. 그다음에 하는 거래에는 주소가 남지 않습니다.`,depositPractice:"연습에서는 입금 대신 가짜 돈을 받습니다. 진짜 계좌라면 이 자리에서 입금 화면이 열립니다.",withdraw:`📤 <b>보내기</b>

보내기는 지갑에서 직접 하셔야 합니다. 저는 돈을 움직일 수 없습니다.

• 보통 주소(0x…)로는 <b>BNB Chain(BEP20)</b>으로 나갑니다. 거래소로 보낸다면 그 코인을 BEP20으로 받는지 먼저 확인하세요. 금액과 그 주소는 남에게 보입니다.
• 다른 AnomaPay 계좌로 보내면 누가 누구에게 얼마를 보냈는지 보이지 않습니다.

팁: 돈을 넣었던 그 지갑으로 되돌려 보내지 마세요. 처음과 끝이 연결됩니다.`,withdrawPractice:`📤 <b>보내기</b>

보내기는 지갑에서 합니다. 가짜 돈은 실제로 나가지 않지만, 남에게 무엇이 보이는지는 그대로 볼 수 있습니다. 보통 주소로 보내면 금액과 그 주소가 보이고, 다른 AnomaPay 계좌로 보내면 누가 누구에게 얼마를 보냈는지 보이지 않습니다.`,balanceUnread:"아직 잔고를 읽지 못했습니다. 잠시 뒤 다시 해 주세요.",balance:(e,t,n,o,s)=>`💰 <b>${G(e)}</b>${n?`
<i>지금 가격이 없는 코인은 뺀 값입니다</i>`:""}

${t.join(`
`)}${s?`

${s}`:""}

👁️ 남이 보는 것: ${Bt}${o?`

<i>${o}분 전에 읽은 값입니다</i>`:""}`,soonBought:e=>`방금 산 것(${q(be(e))})은 보통 1분 안에 여기 나옵니다.`,soonSold:"방금 판 돈은 보통 1분 안에 여기 나옵니다.",cashLine:e=>`💵 현금: ${He(e)}`,holding:(e,t,n,o)=>`${e.emoji} ${q(be(e))}: ${n===void 0?`${tt.amount(t)} ${q(e.short)} (지금 가격 없음)`:`${G(n)}${o===void 0?"":`, ${Ye(o)}`}`}`,nameless:e=>`${e.emoji} ${e.short}: 제가 아는 목록에 없는 코인이라 수량을 알 수 없습니다`,eye:{title:"👁️ <b>남이 보는 것</b>",nothing:"아직 공개 기록에 남은 것이 없습니다.",verdict:{trade:{easy:"마지막 거래는 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"마지막 거래는 누가 했는지 남이 짐작으로 맞힐 수도 있습니다.",hard:"마지막 거래는 시각과 금액만으로는 누가 했는지 알기 어렵습니다."},payment:{easy:"마지막 송금은 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"마지막 송금은 누가 했는지 남이 짐작으로 맞힐 수도 있습니다.",hard:"마지막 송금은 시각과 금액만으로는 누가 했는지 알기 어렵습니다."},now:{easy:"지금 거래하면 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"지금 거래하면 누가 했는지 남이 짐작으로 맞힐 수도 있습니다.",hard:"지금 거래해도 시각과 금액만으로는 누가 했는지 알기 어렵습니다."}},estimate:e=>`<i>${e?`다른 이용자들의 숨은 기록 ${e.toLocaleString("en-US")}개로 `:""}어림짐작한 것이라 틀릴 수 있습니다.</i>`,canFind:"남이 찾아낼 수 있는 것",couldFind:"진짜 돈이었다면 남이 찾아낼 수 있는 것",line:(e,t)=>`
• ${e}  ${t}`,in:(e,t)=>t?`${q(e)} 들어옴`:`어떤 주소에서 ${q(e)} 들어옴`,out:(e,t)=>t?`${q(e)} 나감`:`어떤 주소로 ${q(e)} 나감`,onlyIf:{in:"보통 주소에서 왔다면",out:"보통 주소로 보냈다면"},trade:(e,t)=>`${Xe(e)}${t?" (수수료 포함)":""}`,now:"지금",atAddress:e=>`입금 주소에 ${G(e)}`,left:e=>`
… 그 밖에 ${e}개. 지갑에서 모두 볼 수 있습니다.`,hidden:`

거래한 사람, 잔고, 가진 코인: ${Jo}`,practice:`

<i>처음 받은 가짜 돈은 일주일 전에 넣은 것으로 쳤습니다. 연습은 공개 기록에 남지 않습니다.</i>`,ask:{trade:"마지막 거래를 누가 했는지 남이 알 수 있을까요?",payment:"마지막 송금을 누가 했는지 남이 알 수 있을까요?",now:"지금 거래하면 누가 했는지 남이 알 수 있을까요?"},level:{easy:"네, 쉽게 알 수 있습니다.",possible:"짐작으로 맞힐 수도 있습니다.",hard:"시각과 금액만으로는 알기 어렵습니다."},clue:({earlier:e,tie:t})=>{const n=e.kind==="in"?"들어온 금액":lt(e)==="buy"?"산 수량":"판 돈",o=n==="산 수량"?"수량":"금액";switch(t.clue){case"number":return t.part==="rest"?`${e.kind==="in"?"들어온 금액에서":"앞선 거래 뒤"} 남은 것 전부`:`${n}${{1:`과 똑같은 ${o}`,.75:"의 4분의 3",.5:"의 딱 절반",.25:"의 4분의 1"}[t.part]}`;case"size":return`${n}과 비슷한 ${o}`;case"coin":return"전에 거래한 것과 같은 코인";default:return`${{in:"입금",trade:"다른 거래",out:"송금"}[e.kind]} ${Vt(t.minutes)} 뒤${t.clue==="alone"?", 다른 이용자가 거의 없던 때":""}`}},why:e=>{const t=Et(e);return Be.eye.reason(e)+(t?` ${Be.eye.inside[t]}`:"")},inside:{in:"다른 AnomaPay 계좌에서 온 돈이라면, 들어온 것이 남에게 보이지 않습니다.",out:"다른 AnomaPay 계좌로 보낸 돈이라면, 나간 것이 남에게 보이지 않습니다.",both:"AnomaPay 계좌끼리 주고받은 돈이라면 남에게 보이지 않습니다."},reason:({about:e,unsure:t,within:n,way:[o,...s]})=>{if(!o)return n?"다른 AnomaPay 계좌에서 온 돈입니다. 그 계좌에 언제 들어갔는지는 여기서 알 수 없습니다.":"들어온 돈을 본 적이 없어서 비교할 수 없습니다.";const{earlier:a,later:r,tie:i}=o,l=e!=="now",d=Vt(i.minutes),h=l?"그사이":"돈이 들어간 뒤로";if(i.clue==="crowd")return`${h} 다른 이용자들의 입금, 송금, 거래가 ${Je(i.others)}건쯤 있었습니다. 그중 비슷해 보이는 것만 숨는 데 도움이 됩니다.`;if(a.kind==="trade"&&r.kind==="out"&&e==="trade")return i.clue==="number"||i.clue==="size"?`그 거래로 받은 돈이 그 뒤${t.includes("out")?"에":" 어떤 주소로"} 나갔습니다.`:`${d} 뒤에${t.includes("out")?"":" 어떤 주소로"} 돈이 나갔습니다.`;if(s.length||a.kind!=="in")return`${Be.eye.clue(o)}입니다. 그 ${a.kind==="in"?"입금은":a.kind==="out"?"송금은":lt(a)==="buy"?"구매는":"판매는"} 누가 했는지 ${s.every($=>$.tie.level==="easy")?"쉽게 알 수 있습니다":"짐작으로 맞힐 수도 있습니다"}.`;switch(i.clue){case"number":return`${Be.eye.clue(o)}입니다. 그런 숫자는 아무리 오래 기다려도 다시 찾아낼 수 있습니다.`;case"soon":return l?`돈이 들어가고 겨우 ${d} 뒤였습니다.`:`돈이 들어간 지 겨우 ${d} 됐습니다.`;case"alone":return l?`돈이 들어가고 ${d} 뒤였는데, 세어 보니 그사이 AnomaPay를 쓴 다른 이용자가 거의 없습니다.`:`돈이 들어간 지 ${d} 됐고, 세어 보니 그 뒤로 AnomaPay를 쓴 다른 이용자가 거의 없습니다.`;case"few":return i.others===void 0?`${h} 다른 이용자들이 얼마나 썼는지 지금은 알 수 없습니다.`:`${h} 다른 이용자들의 입금, 송금, 거래가 ${Je(i.others)}건쯤뿐이라 많지 않습니다.`;default:return`${Be.eye.clue(o)}이라서 단서가 됩니다.`}},more:e=>`다른 거래 ${e}건은 누가 했는지 쉽게 알 수 있습니다.`,ahead:{easy:"이대로 하면 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"이대로 하면 누가 했는지 남이 짐작으로 맞힐 수도 있습니다.",hard:"이대로 해도 누가 했는지 남이 알기 어렵습니다."},twin:e=>`${Be.eye.clue(e)}입니다. 그래서 남이 두 기록을 맞춰 볼 수 있습니다.`,short:e=>{const{level:t,way:n,twin:o}=e,s=o&&t!=="easy"?Be.eye.twin(o):"";return n.length?[{easy:"누가 했는지 쉽게 알 수 있습니다.",possible:"누가 했는지 짐작으로 맞힐 수도 있습니다.",hard:"누가 했는지 알기 어렵습니다."}[t],[Be.eye.provided(e),s||(t==="hard"?"":Be.eye.brief(n[0]))].filter(Boolean).join(" ")]:[s,""]},provided:e=>{const t=Et(e);return t?{in:"보통 주소에서 온 돈이라면 그렇습니다.",out:"보통 주소로 보낸 돈이라면 그렇습니다.",both:"보통 주소와 주고받은 돈이라면 그렇습니다."}[t]:""},brief:e=>{const{earlier:t,tie:n}=e;return t.kind!=="in"||n.clue==="number"||n.clue==="size"?`${Be.eye.clue(e)}입니다.`:n.clue==="soon"?`돈이 들어간 지 ${Vt(n.minutes)}밖에 안 됐습니다.`:n.clue==="alone"?"돈이 들어간 뒤로 다른 이용자가 거의 없습니다.":n.others===void 0?"그 뒤로 다른 이용자들이 얼마나 썼는지 지금은 알 수 없습니다.":`돈이 들어간 뒤로 다른 이용자들의 입금, 송금, 거래가 ${Je(n.others)}건쯤뿐입니다.`},unreal:"진짜 돈이라면:",better:`<blockquote expandable><b>더 잘 숨으려면</b>
• 입금하고 시간을 좀 두세요.
• 5, 10, 25, 50처럼 딱 떨어지는 수로 거래하세요.
• 산 수량 그대로나 딱 절반을 팔거나 보내지 마세요.
• 돈이 온 지갑으로는 되돌려 보내지 마세요.

사람 수가 아니라 기록 수를 셉니다. 한 사람이 여러 개를 남겼을 수도 있습니다.</blockquote>`},search:{result:e=>(e?`🔎 <b>공개 기록에 주소가 있습니다</b>

마지막 거래의 공개 기록에 입금 주소가 들어 있습니다.`:`🔎 <b>공개 기록에 주소가 없습니다</b>

마지막 거래의 공개 기록을 전부 읽었지만 입금 주소는 없었습니다.`)+`

기록은 공개 서버에서 받았습니다. 그 서버는 누군가 이 거래를 봤다는 것만 알고, 누구인지는 모릅니다. 직접 열면 어느 IP 주소에서 봤는지 BscScan이 알게 됩니다.`,silent:`🔎 <b>지금은 찾아볼 수 없습니다</b>

답하는 공개 서버가 없습니다. 잠시 뒤 다시 눌러 주세요.`},waitCrowdSet:e=>`🔔 <b>숨기 좋을 때 알려 드리겠습니다</b>

${e===void 0?"얼마나 걸릴지는 아직 알 수 없습니다.":e<=54?`길면 ${e<=15?"12시간":e<=30?"하루":"이틀"}쯤 걸립니다.`:"며칠 걸릴 수 있습니다."} 다른 이용자들이 AnomaPay를 충분히 쓸 때까지 기다리고, 그 뒤로도 길게는 12시간을 더 둡니다. 언제 알렸는지 남이 계산해 낼 수 없게 하려는 것입니다.`,notWaiting:"알겠습니다. 기다리지 않겠습니다.",goodMoment:e=>`👁️ <b>숨기 좋은 때가 됐습니다</b>

돈이 들어온 뒤로 다른 이용자들의 입금, 송금, 거래가 ${Je(e)}건쯤 있었습니다. 이제는 거래해도 누가 했는지 남이 알기 더 어렵습니다. 서두를 필요는 없습니다. 기다릴수록 더 어려워집니다.`,noCount:e=>`👁️ <b>숨기 좋은 때를 지금은 알 수 없습니다</b>

${e}부터 답하는 공개 서버가 없어서, 다른 이용자들이 얼마나 썼는지 셀 수 없습니다. 계속 확인하고, 알게 되면 알려 드리겠습니다.

기다리지 않으실 거라면, 입금한 뒤 되도록 오래 있다가 거래하세요. 한 시간보다 하루가 훨씬 낫습니다.`,late:e=>`<i>${e}에 있었던 일입니다. 이제야 알려 드립니다.</i>`,stop:(e,t,n,o,s)=>`📉 <b>산 코인이 ${s}% 이상 내렸습니다</b>
${ne(`${ee(e)}, 산 값보다 ${Qe(t)} 내림. 산 값 ${G(n)}, 지금 ${G(o)}`)}

팔까요? 승인하기 전에는 아무것도 팔지 않습니다.

${s}%라는 기준은 설정에서 바꿀 수 있습니다.`,profit:(e,t,n,o,s)=>`📈 <b>산 코인이 ${s}% 이상 올랐습니다</b>
${ne(`${ee(e)}, 산 값보다 ${Qe(t)} 오름. 산 값 ${G(n)}, 지금 ${G(o)}`)}

이익을 챙길까요? 승인하기 전에는 아무것도 팔지 않습니다.

${s}%라는 기준은 설정에서 바꿀 수 있습니다.`,kept:e=>`${ee(e)}: 그대로 둡니다. 가격이 절반쯤 되돌아오거나 더 사기 전에는 같은 알림을 보내지 않습니다.`,alerts:(e,t,n)=>{const o=[t!==null&&`${t}% 내리`,n!==null&&`${n}% 오르`].filter(Boolean).join("거나 ").replace(/내리$/,"내릴").replace(/오르$/,"오를");return`🔔 <b>가격 알림</b>

${e.length?`${e.join(`
`)}

지우려면 아래에서 누르세요.`:"아직 없습니다."}

<code>비앤비 1000 넘으면 알려줘</code>, <code>페페 10% 내리면 알려줘</code>처럼 보내면 추가됩니다.${o&&`

산 코인이 ${o} 때도 알려 드립니다.`}`},alertLine:(e,t,n)=>`${e.emoji} ${q(be(e))} ${fe(n)} USDT ${t==="above"?"이상":"이하"}`,alertShort:(e,t,n)=>`${Nt(e)} ${fe(n)} ${t==="above"?"이상":"이하"}`,alertHead:`🔔 <b>이렇게 되면 알려 드리겠습니다</b>

`,alertSet:(e,t,n)=>`${e}

지금 ${fe(t)} USDT. ${Qe(n)==="0%"?"거의 다 왔습니다.":`${Qe(n)} 더 ${n>0?"올라야":"내려야"} 합니다.`}`,alertPassed:(e,t)=>`${ee(e)}: 이미 그 가격입니다. 지금 ${fe(t)} USDT입니다.`,alertFar:(e,t,n)=>`${e.emoji} <b>${ee(e)}</b>

지금 가격은 ${fe(n)} USDT인데, ${fe(t)} USDT는 많이 떨어져 있습니다. 이 가격이 맞나요?`,untraded:`

지금은 AnomaPay에서 이 코인을 거래할 수 없습니다.`,alertHit:(e,t,n,o)=>`🔔 <b>${q(be(e))}, ${fe(t)} USDT에 닿았습니다</b>

지금 ${fe(n)} USDT, 알림을 건 뒤로 ${Ye(o)}.

아무것도 거래하지 않았습니다.`,blind:(e,t)=>`⚠️ <b>가격을 볼 수 없는 코인이 있습니다</b>
${ne(`${es(e)}${e.length>3?` 외 ${e.length-3}개`:""}`)}

${t}부터 가격이 들어오지 않습니다. 다시 들어올 때까지는 가격 알림도, 산 코인이 많이 내리거나 올랐다는 알림도 보내 드리지 못합니다. 들어오면 이어서 지켜봅니다.`,tooManyAlerts:"알림은 20개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.",when:e=>{const t=`${Ve(e.hour)}:${Ve(e.minute)}`;return e.every==="day"?`매일 ${t}쯤`:e.every==="week"?`매주 ${_n[e.weekday??1]} ${t}쯤`:`매달 ${e.monthday??1}일 ${t}쯤`},plans:e=>`🗓️ <b>예약 구매</b>

${e.length?`${e.join(`
`)}

지우려면 아래에서 누르세요.`:"아직 없습니다."}

<code>매일 9시 비앤비 5달러 사줘</code>, <code>매주 월요일 저녁 8시 테슬라 20달러</code>처럼 보내면 추가됩니다.

저는 물어보기만 합니다. 살 때마다 승인이 필요합니다.`,planLine:(e,t,n)=>`${e.emoji} ${q(be(e))} ${G(t)}어치, ${n}`,planShort:(e,t,n)=>`${Nt(e)} ${G(t)}, ${n.every==="day"?"매일":n.every==="week"?_n[n.weekday??1]:`${n.monthday??1}일`} ${Ve(n.hour)}:${Ve(n.minute)}`,planSet:(e,t,n,o)=>`🗓️ <b>때가 되면 물어보겠습니다</b>

${e}
첫 번째: ${t}부터 한 시간 안${n?` (${q(n)})`:""}${o}

살 때마다 승인이 필요합니다.

👁️ 늘 같은 때에 같은 금액을 사면 한 사람이 사는 것임을 남이 알아챌 수 있습니다. 그래서 물어보는 시각을 매번 바꿉니다. 금액도 가끔 바꿔 보세요.`,countInUtc:`

지갑을 한 번 열기 전까지는 UTC로 셉니다. 그 뒤로는 계신 곳의 시간으로 셉니다.`,planDue:(e,t,n,o)=>`🗓️ <b>예약한 구매 시간입니다</b>
${ne(`${e.emoji} ${ee(e)} ${G(t)}어치${o===void 0?"":`, 지금 가격 ${fe(o)} USDT`}`)}
${n}

승인하기 전에는 아무것도 사지 않습니다.`,planUntraded:e=>`🗓️ <b>예약한 구매 시간인데 지금은 살 수 없습니다</b>
${ne(e)}

지금은 AnomaPay에서 이 코인을 거래할 수 없습니다. 다음 예약 때 다시 물어보겠습니다.`,planMissed:(e,t)=>`🗓️ <b>예약한 구매를 놓쳤습니다</b>
${ne(e)}

아무것도 사지 않았습니다. ${t}에 물어봤어야 하는데 그러지 못했습니다. 다음 예약 때 다시 물어보겠습니다.`,planSkipped:"이번은 건너뜁니다. 다음 예약 때 다시 물어보겠습니다.",planGoing:"이 예약 구매는 이미 나갔습니다. 끝나면 여기로 알려 드립니다.",planDone:e=>`이 예약 구매는 이미 했습니다: ${e}. 다음 예약 때 다시 물어보겠습니다.`,planStopped:"예약을 지웠습니다. 다시 묻지 않습니다.",tooManyPlans:"예약은 10개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.",limit:e=>e===null?"제한 없음":G(e),settings:e=>`⚙️ <b>설정</b>

한 번에 최대: ${e.trade}
하루에 최대: ${e.day}
코인이 내리면 알림: ${e.fall}
코인이 오르면 알림: ${e.rise}
코인과 금액 가리기: ${e.covered?"켜짐":"꺼짐"}

한도를 넘는 주문은 받지 않습니다. 지갑에서 직접 살 때는 한 번 더 묻습니다.

가리기: 제가 먼저 보내는 소식의 코인과 금액은 눌러야 보입니다. 잠긴 화면에서 남이 읽지 못하게 하려는 것입니다. 가격 알림은 가리지 않습니다.`,covered:"<i>잠긴 화면에서 남이 읽지 못하도록 코인과 금액을 가렸습니다. 누르면 보입니다. 설정에서 바꿀 수 있습니다.</i>",offWord:"꺼짐",ruleAsk:{maxPerTrade:"한 번에 최대 얼마까지 살 수 있게 할까요? (USDT)",maxPerDay:"하루에 최대 얼마까지 살 수 있게 할까요? (USDT)",stopLossPct:"산 값보다 얼마나 내리면 알려 드릴까요?",takeProfitPct:"산 값보다 얼마나 오르면 알려 드릴까요?"},ruleSet:`바꿨습니다.

`,forgetAsk:`<b>제가 아는 것을 모두 지울까요?</b>

• 텔레그램 ID, 언어, 시간대
• 계좌의 주소와 보기 전용 열쇠, 거래 목록
• 설정, 알림, 예약 구매, 주문, 가짜 돈

그다음부터는 잔고를 읽거나 미리 알려 드릴 수 없습니다.

돈은 계좌에 그대로 있고, 그 열쇠는 폰에 있습니다. 이 대화는 텔레그램에 보관되니, 지우려면 텔레그램에서 지우세요.`,forgotten:e=>(e?"<b>모두 지웠습니다</b>":`<b>잊었지만, 아직 다 지우지는 못했습니다</b>

${It.ko}`)+`

계좌와 돈은 지갑에 그대로 있습니다. 다시 지켜보게 하려면 지갑 설정에서 켜세요.`,notWatching:e=>`<b>이제 이 계좌를 지켜보지 않습니다</b>

보기 전용 열쇠를 지웠습니다. 그래서 잔고를 읽거나 미리 알려 드릴 수 없습니다.${e?"":` ${It.ko}`}

이 열쇠는 바꿀 수 없습니다. 누가 전에 베껴 갔을 것 같으면 지갑 설정에서 새 계좌를 만들고 돈을 옮기세요. 저를 다시 켜는 것도 거기서 할 수 있습니다.`,profile:{short:"내 주소를 남기지 않는 BNB Chain 거래 봇. 기록에는 거래만 남고, 누가 했는지는 남지 않습니다. 비공식, 오픈소스.",about:`거래는 보여도, 누군지는 안 보입니다.

• AnomaPay 안에서 사고팔아서 공개 기록에 누가 했는지 남지 않습니다
• 돈을 움직이는 열쇠는 폰에만 있습니다. 봇은 볼 수만 있습니다
• 가격 알림, 예약 구매, 산 코인이 많이 내리거나 오를 때 먼저 말을 겁니다
• 가짜 돈으로 전부 해 볼 수 있습니다

비공식 오픈소스 프로젝트이며, Anoma, AnomaPay, Binance가 만든 것이 아닙니다.`,commands:{start:"메뉴",buy:"구매",sell:"판매",balance:"내가 가진 것",stranger:"남이 보는 것",alerts:"가격 알림",plans:"예약 구매",settings:"한도와 그 밖의 설정",practice:"가짜 돈으로 연습",language:"한국어 / English",help:"쓸 수 있는 말",forget:"봇이 아는 내 정보 지우기"},menuButton:"지갑"}},Rt={en:Me,ko:Be};function Ka({openly:e,coverTold:t,lang:n},o){if(e)return{text:xo(o),explains:!1};const s=!t&&ea(o);return{text:s?`${o}

${Rt[n??"en"].covered}`:o,explains:s}}const Ga=`abandon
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
`),ns=e=>e.normalize("NFKC").toLowerCase().split(/[^\p{L}]+/u).filter(Boolean),os=new Set(Ga);function Ct(e){const t=[...new Set(ns(e))];return{words:t.length,known:t.filter(n=>os.has(n)).length}}const Va=/(?<![\w/])(?:0x)?(?:[\da-f]\s?){63}[\da-f](?![\da-z])/i;function Qa(e){if(Va.test(e))return"key";const{words:t,known:n}=Ct(e);if(t>=12&&n>=t*.8)return"words";let o=0;return ns(e).some(s=>(o=os.has(s)?o+1:0)>=8)?"words":void 0}const Xa=e=>e.split(/\s+/),ss=e=>new Map(e.flatMap(([t,n])=>Xa(n).map(o=>[o,t]))),Za=ss([["buy","buy buying get getting grab purchase ape invest spend put throw"],["sell","sell selling dump unload liquidate close exit"],["swap","swap convert exchange trade turn switch"],["alert","alert alerts notify ping remind watch warn inform"],["price","price prices quote"],["deposit","deposit"],["withdraw","withdraw send transfer"],["plan","schedule scheduled recurring regularly regular auto automatic automatically dca"],["not","dont cannot not never"],["off","cancel stop delete remove undo abort clear off nevermind"],["if","if when once whenever after until till unless"],["up","up rise rises rising gain gains climb climbs jump jumps pump pumps increase increases"],["down","down drop drops dropping fall falls falling lose loses crash crashes dips dumps decrease decreases"],["above","above over exceed exceeds higher"],["below","below under beneath lower"],["hit","hit hits reach reaches reached touch touches gets becomes equals"],["limit","limit"],["to","to"],["by","by"],["at","at"],["all","all everything entire whole"],["except","but except keep keeping leave leaving"],["foreign","won krw eur euro euros gbp pound pounds jpy yen cny yuan € £ ¥ ₩"],["later","tomorrow tonight later soon next"],["oddtime","hour hours minute minutes day days week weeks month months year years weekday weekdays weekend weekends biweekly hourly yearly twice every each last"],["memes","meme memes memecoin memecoins"],["stocks","stock stocks equity equities"],["filler",`of for worth with into in my mine me the a an please pls plz on some and i i'd i'll i'm i've im want wanna would like can could may will do or you u we us our let's lets go goes going gonna
     ahead just now right away today immediately asap quickly quick fast hey hi hello yo ok okay yes yeah yep sure thanks thank thx bot sir this that it its it's is be are amount order
     place make do give gimme from using use via coin coins token tokens share shares usd usdt dollar dollars buck bucks $ current currently market holding holdings position have has hold own got more
     another again only exactly about around extra back value then rest bag bags stack balance wallet account funds money am`]]),Re="(?:해|해요|해줘|해줘요|해줘라|해주세요|해주십시오|해주라|해줄래|해줄래요|해주실래요|해주시겠어요|해라|하자|하고|하기|하라고|할게|할게요|할께|할래|할래요|할까|할까요|합니다|하겠습니다|하려고|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|좀|요)?",Oe="(?:줘|줘요|줘라|주세요|주십시오|주라|주라고|줄래|줄래요|주실래요|주시겠어요|줄게|줄게요|주실|주면|주시면|주고|줄)",Ja=/(?:으로|이랑|에서|까지|부터|을|를|은|는|이|가|도|만|로|의|에|랑|하고|과|와|나|요)$/u,er=[[["buy"],new RegExp(`^(?:사(?:${Oe}|자|자고|라|라고|봐|봐요|보자|볼게|볼래|볼까|요|죠|고|기|게|다|다줘|면|두자|둬|놔)?|살(?:래|래요|게|게요|께|께요|까|까요|거야|거예요|겁니다)?|삽니다|산다|사겠습니다|(?:매수|구매|구입)${Re}|담아${Oe}?|담자|담을래)$`)],[["sell"],new RegExp(`^(?:팔(?:아(?:${Oe}|라|라고|요|봐|버려|버리자|치워|치우자)?|자|래|래요|게|게요|께|고|기|다|면|까|까요|거야|거예요|겁니다|겠습니다)|팝니다|판다|(?:매도|판매|처분|청산|현금화)${Re}|던져|던지자)$`)],[["swap"],new RegExp(`^(?:바꿔${Oe}?|바꾸(?:자|고|기)|바꿀(?:래|게|까)요?|(?:환전|교환|스왑)${Re})$`)],[["alert"],new RegExp(`^(?:알려(?:${Oe}|라|요)?|(?:알림|알람)(?:을|이|도)?${Re}|울려${Oe}?|말해${Oe}?|얘기해${Oe}?|연락${Re})$`)],[["price"],/^(?:가격|가격은|가격이|가격을|시세|시세는|시세가|시세를|얼마|얼마야|얼마예요|얼마에요|얼마인가요|얼마임|얼마니|얼마지|얼마죠|얼마나)$/],[["deposit"],new RegExp(`^(?:입금|충전)${Re}$`)],[["withdraw"],new RegExp(`^(?:(?:출금|인출|송금|전송)${Re}|보내(?:${Oe}|기|자|고)?)$`)],[["line"],new RegExp(`^(?:(?:손절|익절|손절매|스탑로스)(?:선|가)?(?:을|를)?${Re})$`)],[["plan"],new RegExp(`^(?:정기|정기적으로|자동|자동으로|꾸준히|예약${Re})$`)],[["off"],new RegExp(`^(?:(?:취소|중지|중단|해제|삭제)${Re}|그만(?:해|둬|두자|하자|할래)?|지워${Oe}?|지우(?:기|자)|꺼${Oe}?|끄(?:기|자|고)|없애${Oe}?|멈춰${Oe}?|됐어|됐어요|관둬|관두자)$`)],[["not"],new RegExp(`^(?:안|안(?:돼|되|될|사|살|팔)[가-힣]*|ᄂ+|못|싫(?:어|어요|다|은데|은데요|습니다)|마|마라|마요|마세요|말자|말래|말아${Oe}?|않(?:아|을래|을게|고)|(?:사|팔)지(?:마|마라|마요|마세요|말고|말자|말아|않아|않을래)?)$`)],[["up","if"],/^(?:오르면|오르거든|오를때|올라가면|올라오면|올랐을때|상승하면|상승시|뛰면)$/],[["up"],/^(?:오르|오를|오르거나|올라|올라갈|올라가거나|상승|상승할|급등)$/],[["above","if"],/^(?:넘으면|넘어가면|넘어서면|넘기면|넘을때|이상이면|이상되면|이상일때|초과하면|초과면|돌파하면|돌파시|뚫으면|뚫리면)$/],[["above"],/^(?:이상|이상으로|초과|위|위로|돌파|넘을|넘어|넘게|넘어갈)$/],[["down","if"],/^(?:내리면|내리거든|내릴때|내려가면|내려오면|떨어지면|떨어질때|떨어졌을때|하락하면|하락시|빠지면)$/],[["down"],/^(?:내리|내릴|내리거나|내려|내려갈|떨어|떨어질|떨어져|떨어지거나|하락|하락할|급락)$/],[["below","if"],/^(?:이하면|이하이면|이하로가면|이하일때|미만이면|미만일때|밑돌면|깨지면|깨면)$/],[["below"],/^(?:이하|이하로|미만|미만으로|아래|아래로|밑|밑으로)$/],[["hit","if"],/^(?:되면|되거든|될때|됐을때|가면|오면|닿으면|도달하면|도달시|찍으면|찍을때|이면|일때|뜨면)$/],[["hit"],/^(?:될|도달|도달할|찍을)$/],[["limit"],/^(?:지정가|지정가로)$/],[["if"],/^(?:만약|만약에|만일|때|때에|때마다|경우|경우에)$/],[["all"],/^(?:전부|전부다|다|전량|모두|모두다|몽땅|싹|싹다|전체|죄다)(?:를|을|요)?$/],[["except"],/^(?:남기고|남겨|남겨두고|남겨놓고|빼고|제외|제외하고|제외한|놔두고)$/],[["foreign"],/^(?:원|원어치|만원|만원어치|천원|유로|엔|위안|파운드)$/],[["later"],/^(?:내일|모레|글피|이따|이따가|나중|나중에|다음|다음주|다음주에|다음달|다음달에|다음에|곧)$/],[["oddtime"],/^(?:매시간|매시|격주|격일|격월|매년|평일|평일에|주말|주말에|마다|말일|월말|월초|시간|하루|일주일)$/],[["memes"],/^(?:밈|밈코인|밈코인을|밈코인도)$/],[["stocks"],/^(?:주식|주식을|주식도)$/],["filler",/^(?:어치(?:만|를|씩)?|씩|치|좀|조금|조금만|약간|살짝|코인|코인을|토큰|종목|지금|바로|당장|그냥|일단|오늘|제발|빨리|얼른|어서|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|해|해줘|해줘요|해주세요|해줄래|해줄래요|해라|하자|할게|할게요|할래|할래요|합니다|하고|하기|하는|싶어|싶다|싶어요|싶은데|싶은데요|싶습니다|줘|줘요|주세요|줄래|줄래요|주라|주실래요|내|제|내가|제가|나|나는|저|저는|나의|저의|네|넵|예|응|어|음|야|봇|봇아|저기|저기요|혹시|한번|한번만|한|번|만큼|정도|정도만|쯤|가진|가지고|가지고있는|있는|보유|보유한|보유중인|갖고|거|것|걸|그거|이거|걸로|으로|로|을|를|은|는|이|가|도|만|의|에|에서|주문|주문해|주문해줘|주문할게|넣어줘|거래|거래해줘|시장가|시장가로|현재가|현재가로|현재|안녕|안녕하세요|고마워|감사|감사합니다|고고|돈|불|설정|설정해|설정해줘|맞춰|맞춰줘|걸어|걸어줘|켜|켜줘|가격에|시세로|그리고|나머지|나머지는|남은|산|샀던|모은|들고|들고있는|이제|그럼|그러면|자|아|오|와|님|봇님|수|있나요|있어요|있어|있을까요|있니|있을까|좋겠다|좋겠어|좋겠어요|좋겠습니다|고맙겠습니다|감사하겠습니다|다시|또|다른|다른거|아무|아무거나|뭐|뭐든|돼|돼요|되나요|될까요|받아|받아요|나와|나와요|[\u110f\u1112\u1172\u116e\u110b\u1100]+)$/]],tr=ss([["am","§am 오전 오전에"],["pm","§pm 오후 오후에"],["morning","morning mornings 아침 아침에 아침마다"],["noon","noon midday 정오 정오에 점심 점심에"],["afternoon","afternoon afternoons"],["evening","evening evenings 저녁 저녁에 저녁마다"],["night","night nights 밤 밤에 밤마다"],["midnight","midnight 자정 자정에"],["dawn","새벽 새벽에"],["day","낮 낮에"]]),nr=[[/^(?:sun|sundays?|일요일.*|일욜)$/,0],[/^(?:mon|mondays?|월요일.*|월욜)$/,1],[/^(?:tues?|tuesdays?|화요일.*|화욜)$/,2],[/^(?:wed|wednesdays?|수요일.*|수욜)$/,3],[/^(?:thu|thurs?|thursdays?|목요일.*|목욜)$/,4],[/^(?:fri|fridays?|금요일.*|금욜)$/,5],[/^(?:sat|saturdays?|토요일.*|토욜)$/,6]],or="(?:sun|mon|tue|wed|thu|fri|sat)[a-z]*",sr=[[/([a-z]{2,})\/usdt?\b/g,"$1"],[/(\d) ?\/ ?(day|week|month)\b/g,"$1 §$2 "],[/\$ (?=\d)/g,"$"],[/(\d) (?=(?:달러|달라|딸라|불|usdt|usd|dollars?|bucks?|tether|테더|%|퍼센트|프로|percent|pct|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|위안|파운드|shares?|coins?|tokens?|pieces?|units?)(?![a-z\d]))/g,"$1"],[/(\d) (?=\$(?![\p{L}\d]))/gu,"$1"],[/(\d) (?=(?:개|주|원)(?=\s|어치|씩|만|을|를|으로|$))/g,"$1"],[/(\d) (?=(?:만|천|백)\s?(?:원|달러|불))/g,"$1"],[/(s&p|\bsp|에스앤피) ?500(?=\s|[를을은는이가도]|$)/g,"s&p"],[/(nasdaq|나스닥) ?100(?=\s|[를을은는이가도]|$)/g,"$1"],[/([가-힣])(?=[+-]?\$?\d)/g,"$1 "],[/(\d) ?분의 ?(\d)/g,"$2/$1"],[/\bstop[ -]?loss(?:es)?\b|\btake[ -]?profits?\b/g," §line "],[/\bget rid of\b|\bcash out\b/g," sell "],[/\b(?:to|into|for|in) cash\b/g," to usdt "],[/현금으로/g," usdt로 "],[/\bonce(?= *$)/g," "],[/\bbuy the dip\b/g," buy "],[/\b(?:let me know|tell me|message me|text me)\b/g," alert "],[/\b(?:alert|notify|ping|remind|warn) me\b/g," alert "],[/\bnever ?mind\b/g," nevermind "],[/\bas soon as\b/g," once "],[/\bhow (?:much|many)\b/g," price "],[/\b(?:do|does|did|can|could|should|would|will) not\b/g," don't "],[/\bof all\b/g," of "],[/올인|풀매수|몰빵/g," 사 전부 "],[/(?<![\d:])(\d{1,2}):(\d{2})(?: ?([ap]m)(?![a-z]))?(?:에)?(?![a-z\d])/g," §t$1:$2 §$3 "],[/\bhalf past (\d{1,2})(?: ?([ap]m)\b)?/g," §t$1:30 §$2 "],[/(?<![\d:])(\d{1,2}) ?o'?clock(?: ?([ap]m)\b)?/g," §t$1:00 §$2 "],[/(?<![\d:])(\d{1,2}) ?([ap]m)(?![a-z])/g," §t$1:00 §$2 "],[/(?<![\d:])(\d{1,2}) ?시 ?(\d{1,2}) ?분(?: ?(?:정도|쯤))?(?:에는|에|마다)?/g," §t$1:$2 "],[/(?<![\d:])(\d{1,2}) ?시 ?반(?: ?쯤)?(?:에는|에|마다)?(?=\s|$)/g," §t$1:30 "],[/(?<![\d:])(\d{1,2}) ?시(?: ?(?:정각|쯤))?(?:에는|에|마다)?(?=\s|$)/g," §t$1:00 "],[/(?<!§)\b([ap]m) (?=§t)/g," §$1 "],[/\bonce (?=(?:a|per|every) (?:day|week|month)\b)/g," "],[/\b(?:every|each|a|per) ?day\b|\beveryday\b|\bdaily\b/g," §day "],[/\b(?:every|each) (?=(?:morning|evening|night)s?\b)/g," §day "],[/\b(?:every|each) weekdays?\b|\b(?:every|each) weekends?\b/g," §odd "],[/\b(?:every|each|a|per) week\b|\bweekly\b/g," §week "],[/\b(?:every|each|a|per) month\b|\bmonthly\b/g," §month "],[new RegExp(`\\b(?:every|each) (?=${or}\\b)`,"g")," §week "],[/\b(?:on )?((?:sun|mon|tues|wednes|thurs|fri|satur)days)\b/g," §week $1 "],[/\b(?:\d+ times|\d+x|every other|every (?:\d+|two|three|few|second))\b/g," §odd "],[/하루(?= ?(?:한|1) ?번| ?\$?\d)/g," §day "],[/(?:(?:\d+|한|두|세|네|몇) ?(?:시간|분|초)|(?:[2-9]|\d{2,}|두|세|네|다섯|몇) ?(?:일|주일?|달|개월|년)) ?(?:마다|간격|에(?= ?(?:한|1) ?번))|(?:이틀|사흘|나흘|열흘|보름)(?:마다|에)?/g," §odd "],[/(?:1 ?주일?|일주일|주)마다|(?:1 ?주일?|일주일|한 ?주)에/g," §week "],[/1 ?일마다/g," §day "],[/(?:매일\s?){2}|매일(?:마다|에)?|날마다|하루마다|하루에/g," §day "],[/매주 ?[월화수목금토일]{2,}(?:에|마다)?(?=\s|$)/g," §odd "],[/매주 ([월화수목금토일])(?=\s|$)/g," §week $1요일 "],[/매주(?:에)?/g," §week "],[/매달(?:마다|에)?|매월(?:마다|에)?|(?:1 ?)?(?:달|개월)마다|(?:한|1) ?(?:달|개월)(?:마다|에)/g," §month "],[/([월화수목금토일]요일)마다/g," §week $1 "],[/(?<!\d)(?:한|1) ?번(?:씩|만)?(?=\s|$)/g," "],[/(?:두|세|네|\d+) ?번(?:씩|만)?(?=\s|$)|(?:주|월|일|하루에?) ?\d+ ?회/g," §odd "]];function ar(e){const t=e.normalize("NFKC").toLowerCase().replace(/[’‘`´]/g,"'").replace(/[−–—]/g,"-").replace(/\u2044/g,"/").replace(/^\s*\/(\w+)(?:@\w+)?/,"$1").replace(/(?<![\d.,])([1-9]\d{0,2}(?:,\d{3})+)(?![\d,])/g,a=>a.replace(/,/g,"")),n=/\d,\d/.test(t),o=t.replace(/\b([ap])\s?\.\s?m\b\.?/g,"$1m").replace(/(?<![\p{L}\d])\.(?=\d)/gu,"0.").replace(/@[a-z]\w*/g," ").replace(/@/g," at ").replace(/[^\p{L}\p{N}\s$%&'+\-.:/€£¥₩]/gu," ").replace(/(?<=\p{L})-(?=\$?\d)/gu," -").replace(/(?<!\d)[.:]|[.:](?!\d)|\/(?![\p{L}\d])|(?<![\p{L}\d])\/|[+-](?!\$?\d)|(?<=\d)-/gu," "),s=a=>a.replace(/\s+/g," ");return{text:s(sr.reduce((a,[r,i])=>s(a.replace(r,i)),s(` ${o} `))).trim(),broken:n}}const rr=[["cash","달러|달라|딸라|불|usdt|usd|dollars?|bucks?|tether|테더|\\$"],["percent","%|퍼센트|퍼|프로|percent|pct"],["foreign","(?:만|천|백)*원|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|엔|위안|파운드|€|£|¥|₩"],["count","개|주|k|m|shares?|coins?|tokens?|pieces?|units?|만(?:달러|불)?|천(?:달러|불)?|백(?:달러|불)?"]],ir=new RegExp(`^([+-]?)([$€£¥₩]?)([+-]?)(\\d+(?:\\.\\d+)?)(?:${rr.map(([,e])=>`(${e})`).join("|")})?(?:어치|치|짜리|정도|쯤|가량|만큼|씩|만)*(로|으로|까지|에|이|가|을|를|은|는|의)?만?(?:이?요|예요|이에요)?$`,"u");function cr(e){const t=ir.exec(e);if(!t)return;const[,n,o,s,a,r,i,l,d,h]=t,$=n||s;if(l||/[€£¥₩]/.test(o))return[{is:"foreign",text:e}];if(d)return[{is:"count",text:e}];const C=h==="에"?[{is:"at",text:h}]:h&&/^(?:로|으로|까지|이|가)$/.test(h)?[{is:"to",text:h}]:[];return[{is:i?"percent":r||o?"cash":"number",n:a,sign:$},...C]}const Kn=/[가-힣]/;function dr(e){function t(a){const r=a.replace(/^[$#](?=\D)/,""),i=r.replace(Ja,"");for(const l of[a,r,i,i.replace(/(?:코인|토큰|주식)$/u,"")]){const d=l?ha(e,l):void 0;if(d)return{is:"coin",token:d}}}function n(a){if(a==="§day"||a==="§week"||a==="§month")return[{is:"every",every:a.slice(1)}];if(a==="§")return[];if(a==="§odd")return[{is:"oddtime",text:""}];if(a==="§line")return[{is:"line",text:""}];const r=/^§t(\d+):(\d+)$/.exec(a);if(r)return[{is:"clock",hour:Number(r[1]),minute:Number(r[2])}];const i=t(a);if(i)return[i];const l=cr(a);if(l)return l;const d=/^(\d)\/(\d)(?:만|씩|을|를)?$/.exec(a);if(d&&Number(d[1])>0&&Number(d[1])<Number(d[2]))return[{is:"part",n:Number(d[1])/Number(d[2])}];if(/^(?:half|절반|반절|반)(?:만|을|은|정도|만요|이요|요)?$/.test(a))return[{is:"part",n:.5}];if(a==="quarter")return[{is:"part",n:.25}];if(a==="third")return[{is:"part",n:1/3}];const h=/^(\d{1,2})(?:st|nd|rd|th|일|일에|일날)$/.exec(a);if(h)return[{is:"monthday",n:Number(h[1])}];const $=nr.find(([B])=>B.test(a));if($)return[{is:"weekday",n:$[1]}];const C=tr.get(a);if(C)return[{is:"half",half:C}];if(/^[a-z]+n't$/.test(a))return[{is:"not",text:a}];const L=Za.get(a);if(L)return L==="filler"?[]:[{is:L,text:a}];const E=er.find(([,B])=>B.test(a));if(E)return E[0]==="filler"?[]:E[0].map(B=>({is:B,text:a}))}function o(a,r){return r.has(a)||r.set(a,s(a,r)),r.get(a)}function s(a,r){const i=/^(\$?\d+(?:\.\d+)?)([a-z$][a-z\d$&]*)$/.exec(a)??/^([a-z]+)(\d+(?:\.\d+)?)$/.exec(a);if(i&&!Kn.test(a)){const l=[n(i[1]),n(i[2])];return l.every(d=>d?.some(h=>h.is==="coin"||h.is==="number"||h.is==="cash"))?l.flatMap(d=>d):void 0}if(!(!Kn.test(a)||a.length>24))for(let l=a.length-1;l>0;l--){const[d,h]=[a.slice(0,l),a.slice(l)];if(d.length===1&&!"다좀반금".includes(d))continue;const $=n(d);if(!$)continue;const L=(h.length>1||h==="사"&&$.some(E=>E.is==="coin"||E.is==="cash")?n(h):void 0)??o(h,r);if(L)return[...$,...L]}}return a=>{const{text:r,broken:i}=ar(a),l=r.split(" ").filter(Boolean),d=[],h=new Map;for(let $=0;$<l.length;){const C=[3,2].map(E=>({n:E,name:l.slice($,$+E)})).filter(({n:E,name:B})=>B.length===E&&!B.some(_=>/^[§\d]/.test(_))).map(({n:E,name:B})=>({n:E,coin:t(B.join(" "))??t(B.join(""))})).find(({coin:E})=>E);if(C){d.push(C.coin),$+=C.n;continue}const L=l[$++];d.push(...n(L)??o(L,h)??[{is:"odd",text:L}])}return{parts:pr(d),broken:i}}}function lr(e,t){if(e===24&&!t)return 0;if(!(e>23))switch(t){case void 0:return e;case"am":case"dawn":return e>12?void 0:e%12;case"morning":return e>12?void 0:e;case"pm":case"afternoon":return e<12?e+12:e;case"noon":case"day":return e<10?e+12:e;case"evening":return e===12?void 0:e<12?e+12:e;case"night":return e===12?0:e>=6&&e<12?e+12:e;case"midnight":return e===12||e===0?0:void 0}}const ur={morning:9,noon:12,evening:19,night:21,midnight:0},hr=e=>e?.is==="at"?e.text:void 0;function pr(e){const t=e.some(h=>h.is==="every"),n=e.map((h,$)=>t&&h.is==="number"&&(e[$-1]?.is==="at"||hr(e[$+1])==="에")?{is:"clock",hour:Number(h.n),minute:0}:h),o=n.filter(h=>h.is==="clock"),s=[...new Set(n.flatMap(h=>h.is==="half"?[h.half]:[]))],a=n.filter(h=>h.is!=="clock"&&h.is!=="half");if(!o.length&&!s.length)return a;const[r]=o,i=s[0]&&ur[s[0]],l=r?lr(r.hour,s[0]):i,d=r?.minute??0;return o.length>1||s.length>1||l===void 0||d>59?[...a,{is:"oddtime",text:""}]:[...a,{is:"time",hour:l,minute:d}]}const mr=[[/^(잔고|잔액|내\s*잔고|내\s*계좌|지갑|손익|수익률?|(\S+\s+)?얼마나?\s*(있|남|벌|잃|가지고|갖고)\S*|(내\s*)?(손익|수익)(은|이)?\s*얼마\S*|(my\s+)?(balance|portfolio|holdings|wallet|profit|pnl)|what\s+do\s+i\s+have|(how\s+(much|many)|what)\b.*\bi\s+(have|own|hold))$/,"balance"],[/^(남(이|들이)\s*보는\s*(것|거|걸|나|내\s*모습)|남에게\s*보이는\s*(것|거)|남(의|들)\s*눈(으로\s*보기)?|남|누가\s*(봐|볼|보)\S*(\s*수\s*있\S*)?|who can see\b.*|(the\s+)?stranger|strangers?('s)?\s*view|others(\s+see)?|what\s*(do\s*)?(others|strangers)\s*see(\s+of\s+me)?|eye)$/,"eye"],[/^(입금|충전|입금\s*주소|돈\s*넣기|deposit(\s+address)?|add\s*(money|funds)|top\s*up)$/,"deposit"],[/^(출금|인출|송금|보내기|돈\s*빼기|withdraw(al)?|send|send\s*out|send\s*money)$/,"withdraw"],[/^(규칙|한도|내\s*한도|설정|rules|(my\s+)?limits|settings)$/,"rules"],[/^(알림|알람|가격\s*알림|(my\s+)?alerts?|price\s*alerts?)$/,"alerts"],[/^(예약|(예약|정기|자동)\s*(매수|구매)|(my\s+)?plans?|schedules?|scheduled\s*buys?)$/,"plans"],[/^(목록|코인|종목|토큰|주식|(뭐|뭘|무엇을)\s*(살\s*수\s*있(어|나|어요|나요)|사지|살까|사야\s*\S+)|((코인|종목)\s*)?추천\S*|가격|시세|tokens|coins|stocks|list|prices?|what\s+(can|should)\s+i\s+(buy|trade)|recommend.*)$/,"tokens"],[/^(도움말|도움|도와\s*줘|사용법|어떻게\s*(써|쓰|사용|하)\S*|뭐\s*할\s*수\s*있\S*|help(\s+me)?|commands|how\s+do(es)?\s+(this|it|you)\s+work|what\s+can\s+(you|i)\s+do)$/,"help"],[/^(메뉴|시작|처음|안녕|안녕하세요|menu|start|hi|hello|hey|gm)$/,"menu"],[/^(연습\s*(그만|끝|끝내기|종료|나가기)(\s*할래|\s*해줘)?|(leave|stop|end|quit|exit)\s+(the\s+)?(practice|demo))$/,"leave"],[/^(연습(\s*모드)?(\s*(할래|할게|시작|해볼래|하고\s*싶어)\S*)?|(start\s+)?(the\s+)?(practice|demo)(\s+mode)?|try)$/,"practice"],[/^(언어(\s*(변경|바꾸기|바꿔\s*줘))?|(한국어|영어|한글)(로)?(\s*(해\s*줘|바꿔\s*줘|변경|말해\s*줘|할래))?|(change\s+)?(the\s+)?language|(switch\s+to\s+|in\s+)?(english|korean))$/,"language"],[/^(탈퇴|내?\s*(정보|기록|데이터)\s*(모두|전부|다)?\s*(지우기|지워\s*줘?|삭제)|forget(\s*me)?|delete\s*(my\s*)?(data|account|everything))$/,"forget"],[/^(고마워요?|감사합니다|감사해요|감사|수고(했어요?|하셨습니다)?|thanks?(\s+you)?(\s+(so|very)\s+much)?|thx|ty)$/,"thanks"]],fr=/^(?:please\s+)?(?:show|open|see|check)\s+(?:me\s+)?(?:my\s+|the\s+)?|\s*(?:좀\s*)?(?:보여\s*줘|보여\s*주세요|알려\s*줘|알려\s*주세요|열어\s*줘|확인|볼래|please)$/g,br=/자동\s*(매매|거래)|알아서\s*(사|팔|매매|거래|투자)|\b(auto|copy)[- ]?trad(e|es|ing)\b|\b(trade|invest) for me\b/,yr=/^(아니|아니요?|아뇨|안\s*해|안\s*할래|싫어|no|nope|nah)$/,wr=16,xe=(e,t)=>({kind:"unknown",reason:e,...t&&{word:t}});function gr(e){const t=e.trim().toLowerCase().replace(/^\/(\w+)(@\w+)?/,"$1").replace(/[!?.~\s]+$/,"").replace(/\s+/g," ");if(e.trim()==="?")return{kind:"help"};if(yr.test(t))return{kind:"cancel"};if(br.test(t))return xe("alone");for(const n of[t,t.replace(fr,"").trim()])for(const[o,s]of mr)if(o.test(n))return{kind:s}}const Qt=new WeakMap;function Gn(e,t,n){const o=gr(t);if(o)return o;if(t.length>300)return xe("unclear");Qt.has(e)||Qt.set(e,dr(e));const{parts:s,broken:a}=Qt.get(e)(t),r=(...g)=>s.some(N=>g.includes(N.is)),i=g=>s.filter(N=>N.is===g),l=i("coin").map(g=>g.token),d=[...new Set(l)].filter(g=>g.symbol!==oe),h=i("odd").map(g=>g.text),$=g=>[...new Set(i(g).map(N=>Number(N.n)))],C=r("buy","sell","swap"),L=r("every"),[E]=[["if"],["up","down","above","below","hit"],["at"]].map(g=>s.findIndex((N,W)=>g.includes(N.is)&&(N.is!=="at"||B(W)))).filter(g=>g>=0);function B(g){const N=s[_(g)?g-1:g+1];return N?.is==="cash"||N?.is==="number"}function _(g){const N=s[g];return"text"in N&&/[가-힣]/.test(N.text)}const R=E!==void 0||r("limit");if(a&&(C||L||r("alert")||n))return xe("no-amount");if(r("off")||r("not")&&(C||d.length>0))return r("alert")?{kind:"alerts"}:L||r("plan")?{kind:"plans"}:d.length>1?xe("one-at-a-time"):{kind:"cancel",...d[0]&&{token:d[0]}};if(r("line"))return{kind:"rules"};if(d.length>1&&(C||L||r("alert"))||r("buy")&&r("sell")||C&&r("deposit","withdraw"))return xe("one-at-a-time");if(r("foreign")&&(C||L||r("alert")||d.length>0||n))return xe("only-usdt");const se=s.some(g=>"sign"in g&&g.sign==="-"),j=g=>{const N=d[0]??(h.length?void 0:g);return N?N.swapProviders.length?{token:N}:{no:xe("not-tradable",N.symbol)}:h.length?{no:xe("no-token",h.reduce((W,Q)=>Q.length>W.length?Q:W))}:r("swap")||!l.length?{}:{no:xe("cash-token")}},pe=()=>{const[g,N]=[$("cash"),$("number")],W=g.length===1?g[0]:g.length===0&&N.length===1&&(N[0]>=1||n&&!C)?N[0]:void 0,Q=i(g.length?"cash":"number")[0]?.n;return!W||Q.length>wr||se||r("percent","part","all","except","count")?{sure:!1}:{spend:Q,sure:g.length+N.length===1}},y=()=>{const g=[...new Set([...$("percent").map(N=>N/100),...i("part").map(N=>N.n),...n?.purpose==="sell"&&!C?$("number").map(N=>N/100):[]])];if(!(se||r("cash","count")||r("number")&&(C||n?.purpose!=="sell")))return r("except")?g.length===1&&g[0]>0&&g[0]<1?1-g[0]:void 0:r("all")?g.every(N=>N===1)?1:void 0:g.length===1&&g[0]>0&&g[0]<=1?g[0]:void 0},p=(g,N)=>h.length||!N?{kind:"unsure",guess:g,odd:h}:g;function v(g){const{spend:N=C?void 0:g?.spend,sure:W}=pe(),{token:Q,no:M}=j(g?.token);return M&&!(N&&M.kind==="unknown"&&M.reason==="cash-token")?M:Q?N?p({kind:"buy",token:Q,spend:N},W||g?.spend===N):{kind:"pick",purpose:"buy",token:Q}:{kind:"pick",purpose:"buy",...N&&{spend:N},...r("memes")?{shelf:"meme"}:r("stocks")?{shelf:"stock"}:{}}}function f(g){const N=y()??(C?void 0:g?.fraction);if(r("except")&&!r("percent","part","cash","number","count"))return xe("one-at-a-time");const{token:W,no:Q}=j(g?.token);return Q||(!W||!N?{kind:"pick",purpose:"sell",...W&&{token:W},...N&&{fraction:N}}:p({kind:"sell",token:W,fraction:N},!0))}function S(){if(!r("swap"))return r("sell")?"sell":"buy";const g=s.filter(N=>N.is==="coin"||N.is==="cash").at(-1);return g&&l.length+i("cash").length>1&&(g.is==="cash"||g.is==="coin"&&g.token.symbol===oe)?"sell":"buy"}function u(g){const[N,W,Q,M]=[new Set(i("every").map(me=>me.every)),new Set(i("weekday").map(me=>me.n)),new Set(i("monthday").map(me=>me.n)),i("time")],[Y]=N;if(!(N.size<=1&&W.size<=(Y==="week"?1:0)&&Q.size<=(Y==="month"?1:0)&&[...Q].every(me=>me>=1&&me<=28)&&(Y||!M.length))||R||r("sell","later","oddtime"))return xe("time");const ae=Y?{every:Y,hour:M[0]?.hour??9,minute:M[0]?.minute??0,...Y==="week"&&{weekday:[...W][0]??1},...Y==="month"&&{monthday:[...Q][0]??1}}:g?.time,{token:ue,no:ye}=j(g?.token);if(ye)return ye;const we=pe(),Se=we.spend??g?.spend;return!ue||!Se||!ae?{kind:"pick",purpose:"plan",...ue&&{token:ue},...Se&&{spend:Se},...ae&&{time:ae}}:p({kind:"plan",token:ue,spend:Se,time:ae},we.sure||we.spend===void 0)}function P(g){const{token:N,no:W}=j(g?.token);if(W)return{missing:W};const Q={missing:{kind:"pick",purpose:"alert",...N&&{token:N}}};if(!N)return Q;const M=s.flatMap((me,Fe)=>me.is==="cash"||me.is==="number"||me.is==="percent"?[{...me,i:Fe}]:[]),Y=E===void 0||!C?M:_(E)?M.filter(me=>me.i<E).slice(-1):M.filter(me=>me.i>E).slice(0,1),V=r("down","below")||Y[0]?.sign==="-",ae=r("up","above")||Y[0]?.sign==="+",ue=Number(Y[0]?.n);if(Y.length!==1||!(ue>0)||ae&&V)return Q;const ye=V?"below":ae?"above":void 0,we=h.length?{odd:h}:{};if(Y[0].is==="percent")return ye&&!(V&&ue>=100)?{token:N,pct:ue,when:ye,...we}:Q;const Se=(r("by")||Y[0].sign!==""||r("up","down"))&&!r("above","below","hit","to","at");return{token:N,price:ue,...ye&&{when:ye},...Se&&{move:Se},...we}}const x=g=>{const{missing:N,...W}=P(g);return N??{kind:"alert",...W}};if(L&&r("alert")&&!C)return xe("time");const D=r("cash","number","percent");if(L)return u(n?.purpose==="plan"&&!C?n:void 0);if(r("alert")&&!(C&&R))return C&&D?xe("one-at-a-time"):!d.length&&!h.length&&!D?{kind:"pick",purpose:"alert"}:r("price")&&!R&&!D?v():x();if((C||d.length>0&&D)&&r("later","time","oddtime","weekday","monthday")||C&&r("at")&&s[0].is==="at"&&Number(s[1].n)<=24)return xe("time");if(C&&R){const g=x();return g.kind==="alert"?{...g,kind:"when",side:S()}:g.kind==="unknown"&&g.reason!=="no-token"?g:xe("alone")}if(r("plan"))return u();if(C)return S()==="sell"?f():v();if(r("deposit"))return{kind:"deposit"};if(r("withdraw"))return{kind:"withdraw"};const H=d.length>0||r("cash","number","percent","part","all","memes","stocks","count")||n?.purpose==="plan"&&r("time","weekday","monthday");if(n&&H&&d.length<=1)return{buy:v,sell:f,plan:u,alert:x}[n.purpose](n);if(d.length===1){if(R&&D)return x();if(r("cash","number")){const g=v();return g.kind==="buy"?{kind:"unsure",guess:g,odd:h}:g}if(!h.length||r("price"))return v()}return!h.length&&!d.length&&r("memes","stocks","cash")?v():xe("unclear")}function $r(e){return/^ko\b/i.test(e??"")?"ko":"en"}const Vn=e=>e==="ko"?"Asia/Seoul":"UTC",kr=36e5,Qn=e=>e.nextAt+(e.late??0),vr=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];function xr(e){try{return new Intl.DateTimeFormat("en-US",{timeZone:e}),!0}catch{return!1}}function Ht(e,t){const n=new Intl.DateTimeFormat("en-US",{timeZone:e,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",weekday:"short"}).formatToParts(t),o=s=>n.find(a=>a.type===s).value;return{year:+o("year"),month:+o("month"),day:+o("day"),hour:+o("hour"),minute:+o("minute"),weekday:vr.indexOf(o("weekday"))}}function Ar(e,t){const n=Ht(e,t);return`${n.year}-${String(n.month).padStart(2,"0")}-${String(n.day).padStart(2,"0")}`}function as(e,t,n,o,s,a){const r=Date.UTC(t,n-1,o,s,a),i=d=>{const h=Ht(e,d);return r-Date.UTC(h.year,h.month-1,h.day,h.hour,h.minute)};let l=r;for(let d=0;d<2;d++)l+=i(l);return l+Math.max(0,i(l))}function Sr(e,t){const{year:n,month:o,day:s}=Ht(e,t);return as(e,n,o,s,0,0)}function rs(e,t,n){const o=Ht(t,n);for(let s=0;s<=62;s++){const a=new Date(Date.UTC(o.year,o.month-1,o.day+s));if(e.every==="week"&&a.getUTCDay()!==(e.weekday??1)||e.every==="month"&&a.getUTCDate()!==(e.monthday??1))continue;const r=as(t,a.getUTCFullYear(),a.getUTCMonth()+1,a.getUTCDate(),e.hour,e.minute);if(r>n)return r}throw new Error("no due date found")}function Tr(e,t){return e.flatMap(n=>{if(n.hit!==void 0)return[{alert:n,price:n.hit}];const o=t(n.symbol);return o===void 0?[]:(n.when==="above"?o>=n.price:o<=n.price)?[{alert:n,price:o}]:[]})}const is={maxPerTrade:100,maxPerDay:300,stopLossPct:10,takeProfitPct:50},mn={maxPerTrade:[30,50,100,300],maxPerDay:[100,300,500,1e3],stopLossPct:[5,10,20,30],takeProfitPct:[20,50,100,200]},Pr=(e,t)=>Object.hasOwn(mn,e)&&(t===null||typeof t=="number"&&t>0&&(e==="stopLossPct"?t<100:t<=1e6));function Xn(e,t,n){const o=(s,a)=>a!==null&&s-a>.001;if(o(t,e.maxPerTrade))return{rule:"maxPerTrade",limit:e.maxPerTrade};if(o(n+t,e.maxPerDay))return{rule:"maxPerDay",limit:e.maxPerDay}}function Mr(e,t,n){const o=[];for(const s of t){const a=n(s.symbol);if(a===void 0||s.amount<=0||s.cost<=0)continue;const r=s.amount*a,i=(r/s.cost-1)*100,l={symbol:s.symbol,cost:s.cost,value:r,changePct:i};e.stopLossPct!==null&&!s.alerted&&i<=-e.stopLossPct?o.push({line:"stop",...l}):e.takeProfitPct!==null&&!s.cheered&&i>=e.takeProfitPct&&o.push({line:"profit",...l})}return o}function Br(e,t,n){return t.flatMap(o=>{const s=n(o.symbol);if(s===void 0||o.cost<=0)return[];const a=(o.amount*s/o.cost-1)*100;return o.alerted&&a>-(e.stopLossPct??0)/2?[{symbol:o.symbol,line:"stop"}]:o.cheered&&a<(e.takeProfitPct??0)/2?[{symbol:o.symbol,line:"profit"}]:[]})}function pt(e,t){const n=e.filter(a=>a.symbol!==t.symbol),o=e.find(a=>a.symbol===t.symbol)??{symbol:t.symbol,amount:0,cost:0};if(t.side==="buy")return[...n,{symbol:t.symbol,amount:o.amount+t.amount,cost:o.cost+t.cash,alerted:!1,cheered:!1}];const s=Math.max(0,o.amount-t.amount);return s<=o.amount*1e-9?n:[...n,{...o,amount:s,cost:o.cost*(s/o.amount)}]}function cs(e){let t=[];for(const n of e)if(n.kind==="trade"&&n.paid&&n.got){const o=lt(n)==="buy",[s,a]=o?[n.got,n.paid]:[n.paid,n.got];t=pt(t,{side:o?"buy":"sell",symbol:s.symbol,amount:s.amount,cash:a.amount})}else n.kind==="in"&&n.got&&n.got.symbol!==oe?t=pt(t,{side:"buy",symbol:n.got.symbol,amount:n.got.amount,cash:NaN}):n.kind==="out"&&n.paid&&n.paid.symbol!==oe&&(t=pt(t,{side:"sell",symbol:n.paid.symbol,amount:n.paid.amount,cash:0}));return t.filter(n=>n.cost>0)}function Nr(e,t){const n=cs(e).find(o=>o.symbol===t.symbol);return n&&t.amount<=n.amount*(1+1e-6)?n.cost*Math.min(1,t.amount/n.amount):void 0}const Zn=(e,t)=>Math.abs(e-t)<=Math.max(Math.abs(e),Math.abs(t))*1e-6;function Er(e,t,n,o){const s=new Map(cs(n).map(a=>[a.symbol,a]));return Object.entries(t).flatMap(([a,r])=>{if(a===oe||!(r>0))return[];const i=e.find(L=>L.symbol===a),l=s.get(a),d=i?.amount??0,h=r>d&&!Zn(r,d),$=o(a),C=h?$===void 0||i?.cost===0?0:(i?.cost??0)+(r-d)*$:(i?.cost??0)*Math.min(1,r/d);return[{symbol:a,amount:r,cost:l&&Zn(l.amount,r)?l.cost:C,alerted:!h&&i?.alerted===!0,cheered:!h&&i?.cheered===!0}]})}const fn=6e4,Ir=864e5,Cr={handed:10*6e4,going:10*6e4,unknown:30*6e4,done:30*6e4},Or={handed:[],going:["handed","lost"],unknown:["handed","going"],done:["handed","going","unknown","lost","failed"],failed:["handed","going","unknown"]},Lr={handed:"handed",going:"sent",unknown:"unknown",lost:"failed",failed:"failed",done:"filled",seen:"filled"},Xt=({paid:e,leaves:t})=>e&&{symbol:e.symbol,amount:t??e.amount},Dr=(e,t)=>e?.symbol===t?.symbol&&Math.abs((e?.amount??0)-(t?.amount??0))<=(e?.amount??0)*1e-4,At=(e,t)=>({kind:e.paid?e.got?"trade":"out":"in",at:t?.at??e.at,paid:e.paid,got:t?.got&&!(e.got&&ze(t.got.symbol))?t.got:e.got,hash:e.hash,...e.unasked&&e.paid?{withFee:!0}:{},...e.open!==void 0?{open:e.open}:!e.paid&&!e.unasked?{open:!0}:{}}),et=e=>vt([...e.trail??[],...(e.going??[]).filter(t=>t.state==="done").map(t=>At(t))]);function Ur({chain:e,clock:t,countBuy:n,store:o}){const s=(y,p)=>!!y&&!!p&&ze(y.symbol)&&!e.tokens.some(v=>v.symbol===p.symbol),a=(y,p)=>Dr(y,p)||s(y,p),r=(y,p)=>y.hash&&p.hash?y.hash===p.hash:y.at>=p.at-fn&&y.at<=p.at+Ir&&a(y.paid,Xt(p))&&a(y.got,p.got),i=y=>y==="done"||y==="seen",l=y=>y===void 0||y==="lost"||y==="failed"?0:1;function d(y,p,v,f){p.paid&&p.got&&(p.paid.symbol===oe&&n(y,(l(v)-l(f))*p.paid.amount,p.at),i(v)!==i(f)&&o.count("trades",i(v)?1:-1)),p.state=v,p.since=t(),y.going?.includes(p)||(y.going=[...y.going??[],p].slice(-20)),p.order&&o.updateOrder(p.order,S=>{S.status=Lr[v],p.hash&&(S.txHash=p.hash)})}function h(y,p,v){p.hash=v.hash,d(y,p,"seen",y.going?.includes(p)?p.state:void 0);const f=At(p,v);return y.trail=vt([...(y.trail??[]).filter(S=>S.hash!==v.hash),f]),f}function $(y,p){const v=y.trail?.find(f=>f.hash===p.hash);return v&&{...v,paid:Xt(p)}}function C(y,p,v,f,S){p.unasked?(d(y,p,"failed","seen"),y.going=y.going?.filter(u=>u!==p)):(d(y,p,v,"seen"),p.hash=void 0,p.missed=f.missed),h(y,f,S)}function L(y,{state:p,...v}){const f=y.going?.find(g=>g.id===v.id);if(f?.state==="seen"&&p==="failed")return E(y,f);if(f&&!Or[p].includes(f.state))return;const S=Object.fromEntries(Object.entries(v).filter(([,g])=>g!==void 0)),u=f?.state,P=Object.assign(f??{since:0,state:p},S,f&&{at:f.at}),x=P.hash?y.trail?.find(g=>g.hash===P.hash):void 0,D=g=>g.unasked&&!f&&p!=="handed"&&p!=="failed"&&r(At(g),P),H=y.going?.find(g=>g!==P&&(x?g.hash===P.hash:D(g)));if(!(x&&!H))return o.update(y.id,g=>{H?C(g,H,"unknown",P,$(g,H)??At(H)):d(g,P,p,u)}),H?void 0:u??"new"}function E(y,p){const v=$(y,p),f=v&&_(y,v);if(!(!f||f.state==="failed"))return o.update(y.id,S=>C(S,p,"failed",f,v)),"seen"}function B(y,p){const v=y.going?.find(f=>f.id===p&&f.state==="handed");if(v)return o.update(y.id,f=>{d(f,v,"failed","handed"),f.going=f.going?.filter(S=>S!==v)}),v}function _(y,p){const v=f=>f.hash?2:f.state==="failed"?0:1;return(y.going??[]).filter(f=>f.state!=="seen"&&r(p,f)).sort((f,S)=>v(f)-v(S)).at(-1)}const R=(y,p)=>Go(y.trail??[],p).some(v=>!v.paid&&(y.going??[]).some(f=>f.paid&&r({...v,paid:Xt(f)},f)));function se(y,p,v){const f=v?.state;let S=p;return o.update(y.id,u=>{u.going=u.going?.filter(P=>!(P.unasked&&P.hash===p.hash)),S=h(u,v??{id:p.hash??String(p.at),at:p.at,paid:p.paid,got:p.got,unasked:!0,state:"seen",since:0},p)}),{from:f,step:S}}function j(y){const p=(y.going??[]).flatMap(f=>{const S=Cr[f.state];return S!==void 0&&t()-f.since>S?[{g:f,from:f.state,minutes:S/6e4}]:[]});if(!p.length)return[];const v=p.filter(({g:f,from:S})=>S!=="done"&&!f.missed);return o.update(y.id,f=>{for(const{g:S,from:u}of p)d(f,S,"lost",u);for(const{g:S}of v)S.missed=!0}),v}return{hear:L,drop:B,announced:_,halfShown:R,see:se,giveUp:j,movingIn:y=>(y.going??[]).some(p=>!p.paid&&(["handed","going","unknown"].includes(p.state)||t()-p.since<fn))}}const jr=15e3,Wr=2*6e4;function Fr(e,{done:t,receiptButtons:n},o){const{clock:s,coin:a,hasAccount:r,pricesOf:i,screen:l,some:d,store:h,words:$}=e,C=y=>[{text:$(y).b.menu,data:`${We}menu`}];function L(y,p,v,f,S){const u=$(y),[P,x]=[p.paid,p.got];if(p.kind==="in"){const g=y.positions.some(N=>N.symbol===x.symbol&&N.cost>0);return x.symbol!==oe?{text:u.arrivedCoin(d(y,x),ze(x.symbol)?"nothing":g?"price":"name"),buttons:[C(y)],quiet:!0}:{text:u.arrived(x.amount,y.cash,f,v),buttons:[[{text:u.b.waitCrowd,data:`${We}wait`,style:"primary"}],[{text:u.b.buy,data:`${We}buy`}]]}}const D=l("");if(p.kind==="out")return v?{text:u.sentOut(d(y,P),p.open===!0),buttons:[C(y)],quiet:!0}:{text:u.leftUnasked(d(y,P)),buttons:[...D?[[{text:u.b.wallet,webApp:D,style:"primary"}]]:[],[{text:u.b.wasMe,data:`${We}wasme`}]],quiet:!1};const H=lt(p);return H==="sell"&&x.symbol!==oe?{text:u.swapped({paid:d(y,P),got:d(y,x)}),buttons:n(y,p.hash,!0),quiet:!1}:t(y,H,(H==="buy"?x:P).symbol,P.amount,x.amount,{first:f,hash:p.hash,cost:Nr(S,P),elsewhere:!v})}function E(y,p){const v=$(y).step;return p.paid?p.got?p.paid.symbol===oe?v.buying(a(y,p.got.symbol)):v.selling(a(y,p.paid.symbol)):v.sending(d(y,p.paid)):v.adding(d(y,p.got))}const B=(y,p)=>y?.order&&p==="handed"?{replaces:y.order}:{};function _(y,p){const v=o.announced(y,p),f=s()-p.at;return v?{g:v,wait:(v.state==="handed"||v.state==="going")&&!v.order&&p.kind!=="in"&&f<jr}:{wait:f<Wr&&!(p.kind==="in"&&!h.awaits(y.id))}}function R(y,p){const v=Go(y.trail??[],p),f=v.filter(S=>S.at<y.account.createdAt-fn&&!o.announced(y,S));return f.length&&h.update(y.id,S=>S.trail=vt([...S.trail??[],...f])),v.filter(S=>!f.includes(S)).flatMap(S=>{const{g:u,wait:P}=_(y,S);if(P)return[];const x=et(y),D=S.kind==="in"?!x.some(N=>N.kind==="in"):!ot(x),{from:H,step:g}=o.see(y,S,u);return u&&S.kind==="in"&&h.update(y.id,N=>N.waitingTold=void 0),H==="done"&&S.kind!=="in"?[]:[{...L(y,g,u!==void 0,D,p.slice(0,p.indexOf(S))),...B(u,H),happened:S.at}]})}async function se(y,p,v){const f=h.has(y)?h.user(y):void 0;if(!f||!r(f))return[];const S=f.account.payAddress,u=(W,Q)=>W.positions.find(M=>M.symbol===Q)?.amount??0,P=await i(Object.keys(p).filter(W=>W!==oe&&p[W]>u(f,W)));if(!h.has(y))return[];const x=h.user(y);if(!r(x)||x.account.payAddress!==S)return[];const D=p[oe]??0,H=Er(x.positions,p,v,W=>P[W]);(x.syncedAt===void 0||x.cash!==D||JSON.stringify(x.positions)!==JSON.stringify(H))&&h.update(y,W=>Object.assign(W,{cash:D,positions:H})),x.syncedAt=s();const g=$(x),N=R(x,v);for(const{g:W,from:Q,minutes:M}of o.giveUp(x))N.push({text:g.lost(E(x,W),M),buttons:[[{text:g.b.balance,data:`${We}bal`},...C(x)]],...B(W,Q)});return N}function j(y,p){if(!h.has(y))return[];const v=h.user(y);if(!r(v)||o.movingIn(v))return[];const[f,S]=[p.toFixed(4),v.account.depositAddress];if(v.waitingTold===f)return[];const u=()=>void h.update(y,D=>{D.account?.depositAddress===S&&(D.waitingTold=f)});if(p<.01)return u(),[];const P=$(v),x=l("?screen=deposit");return[{userId:y,about:"deposit",told:u,reply:{text:P.waiting(p),buttons:x?[[{text:P.b.moveIn,webApp:x,style:"success"}]]:void 0}}]}return{onBalances:se,onDepositWaiting:j,lacks:(y,p)=>o.halfShown(h.user(y),p)}}const Rr=15*6e4,ds=10*6e4,Hr=2*864e5,Ne=e=>e?"p":"r";function Yr(e){const{store:t,sealer:n,chain:o,prices:s,mode:a}=e,r=e.miniAppUrl?.replace(/\/$/,""),i=e.now??Date.now,l=e.random??Math.random,d=M=>M.lang??"en",h=M=>Rt[d(M)],$=M=>M.tz??Vn(d(M)),C=M=>M.tz??(d(M)==="ko"?Vn("ko"):void 0),L=(M,Y)=>_a(Y,C(M),d(M)),E=(M,Y)=>_e(Y,d(M),o.tokens.find(V=>V.symbol===Y)),B=(M,Y)=>Eo(Y.amount,E(M,Y.symbol)),_=M=>To(o).find(Y=>Y.symbol===M&&Y.symbol!==oe),R=(M,Y)=>{const V=!_(Y)&&o.tokens.find(ae=>ae.symbol===Y&&ae.symbol!==oe);return{text:V?h(M).notTradable(E(M,V.symbol).short):h(M).oldButton,buttons:[x(M)]}},se=M=>r?`${r}/${M}`:void 0,j=M=>a==="live"&&!!M.account?.payAddress,pe=M=>!!M.practice&&(M.practising===!0||a==="practice"),y=M=>pe(M)||j(M),p=(M,Y)=>Y?M.practice:M,v=(M,Y)=>Y?h(M).practiceTag:"",f=async M=>M.length?s.prices(M).catch(()=>({})):{},S=async M=>(await f([M]))[M],u=(M,Y)=>{const V=s.noneSince?.(M);return V!==void 0&&i()-V>=Y?V:void 0},P=(M,Y)=>{const V=u(Y,ds);return h(M).noPrice(E(M,Y),V===void 0?void 0:L(M,V))},x=M=>[{text:h(M).b.menu,data:"menu"}],D=M=>({text:h(M).b.add,webApp:se("?screen=deposit")}),H=M=>({text:h(M).b.out,webApp:se("?screen=withdraw")});function g(M,Y){const V=Sr($(M),i());return Y.spent.reduce((ae,ue)=>ue.at>=V?ae+ue.amount:ae,0)}function N(M,Y){const{maxPerTrade:V,maxPerDay:ae}=M.rules,ue=p(M,Y);return Math.min(ue.cash,V??1/0,ae===null?1/0:ae-g(M,ue))}function W(M,Y){const{cash:V}=p(M,Y);return Math.min(Ft(N(M,Y),!1,!0),_o(V,!1,V))}function Q(M,Y,V=i()){const ae=V-V%Rr,ue=(M.spent.find(we=>we.at===ae)?.amount??0)+Y,ye=M.spent.filter(we=>we.at!==ae&&i()-we.at<Hr);M.spent=ue>0?[...ye,{at:ae,amount:ue}]:ye}return{o:e,store:t,sealer:n,chain:o,mode:a,miniAppUrl:r,clock:i,random:l,lang:d,words:h,zone:$,knownZone:C,moment:L,coin:E,some:B,tokenOf:_,leadsNowhere:R,screen:se,hasAccount:j,practising:pe,ready:y,money:p,bookTag:v,pricesOf:f,priceOf:S,unpricedSince:u,noPrice:P,toMenu:x,toDeposit:D,toSend:H,spentToday:g,roomFor:N,mostFor:W,countBuy:Q}}const Zt=100,ls=.026,qr=7*864e5;function _r(e){return us({cash:0,positions:[],trail:[]},e-qr)}function us(e,t){return{...e,cash:e.cash+Zt,given:(e.given??0)+Zt,trail:Nn(e.trail,{kind:"in",at:t,got:{symbol:oe,amount:Zt}})}}const hs=(e,t)=>t===oe?e.cash:e.positions.find(n=>n.symbol===t)?.amount??0,ps=e=>ls/e;function ms(e,t,n){if(!(t>0)||!(n>=0)||t>e*(1+1e-9))throw new Error("not-enough");const o=Math.min(t,e-n);if(!(o>0))throw new Error("not-enough");return o}function Jn(e,t,n,o,s,a){const r=t==="buy"?oe:n,i=ps(t==="buy"?1:s),l=ms(hs(e,r),o,i),d=t==="buy"?l/s:l*s,h=l+i,$=t==="sell"?e.positions.find(C=>C.symbol===n):void 0;return{paid:l,received:d,book:{...e,cash:t==="buy"?Math.max(0,e.cash-h):e.cash+d,positions:pt(e.positions,t==="buy"?{side:t,symbol:n,amount:d,cash:h}:{side:t,symbol:n,amount:h,cash:d}),trail:Nn(e.trail,{kind:"trade",at:a,paid:{symbol:r,amount:l},got:{symbol:t==="buy"?n:oe,amount:d},...$&&{cost:$.cost*Math.min(1,h/$.amount)}})}}}function zr(e,t,n,o,s,a=1){const r=ps(a),i=ms(hs(e,t),n,r),l=i+r;return{...e,cash:t===oe?Math.max(0,e.cash-l):e.cash,positions:t===oe?e.positions:pt(e.positions,{side:"sell",symbol:t,amount:l,cash:0}),trail:Nn(e.trail,{kind:"out",at:s,paid:{symbol:t,amount:i},open:o})}}const Kr={account:void 0,cash:0,trail:void 0,syncedAt:void 0,extent:void 0,waitingTold:void 0,going:void 0,waitForCrowd:void 0,unsaid:void 0},Gr=50,Vr=7*864e5;class Qr{data={users:{},orders:{}};leaving=[];save(){}erase(){return!0}meet(t){const n=this.user(t);return this.has(t)||(this.data.users[String(t)]=n,this.save()),n}user(t){return this.has(t)?this.data.users[String(t)]:{id:t,rules:{...is},cash:0,positions:[],spent:[]}}update(t,n){const o=this.user(t);return n(o),this.has(t)&&this.save(),o}has(t){return Object.hasOwn(this.data.users,String(t))}whenLeaving(t){this.leaving.push(t)}remove(t){delete this.data.users[String(t)];for(const n of Object.values(this.data.orders))n.userId===t&&delete this.data.orders[n.id];for(const n of this.leaving)n(t);return this.erase()}dropAccount(t){for(const n of Object.values(this.data.orders))n.userId===t&&!n.practice&&delete this.data.orders[n.id];return Object.assign(this.user(t),Kr,{positions:[]}),this.erase()}users(){return Object.values(this.data.users)}putOrder(t){if(!this.has(t.userId))return;this.data.orders[t.id]=t;const n=Object.values(this.data.orders).filter(o=>o.userId===t.userId).sort((o,s)=>s.createdAt-o.createdAt);for(const{id:o}of n.slice(Gr))delete this.data.orders[o];this.save()}dropOldOrders(t){const n=Object.values(this.data.orders).filter(o=>t-o.createdAt>Vr);if(n.length){for(const{id:o}of n)delete this.data.orders[o];this.save()}}order(t){return Object.hasOwn(this.data.orders,t)?this.data.orders[t]:void 0}count(t,n=1){this.data.counts={...this.data.counts,[t]:this.counted(t)+n}}counted(t){return this.data.counts?.[t]??0}get settings(){return this.data.settings}keepSettings(t){this.data.settings=t,this.save()}awaits(t){return(this.user(t).going??[]).some(n=>n.state==="handed"||n.state==="going"||n.state==="unknown")}pending(t){return Object.values(this.data.orders).filter(n=>n.userId===t&&n.status==="pending")}updateOrder(t,n){const o=this.order(t);if(o)return n(o),this.save(),o}}const fs=e=>Array.from(crypto.getRandomValues(new Uint8Array(e)),t=>t.toString(16).padStart(2,"0")).join(""),Xr=()=>fs(9),eo=()=>fs(4),bs=.97;function Ot(e,{side:t,symbol:n,sellAmount:o,practice:s=!1}){if(t==="buy")return`buy:a:${n}:${o}:${Ne(s)}`;const a=(s?e.practice:e)?.positions.find(r=>r.symbol===n)?.amount??0;return`sell:f:${n}:${Number(Math.min(100,a>0?Number(o)/a*100:100).toFixed(4))}:${Ne(s)}`}const Zr=3*6e4;function Jr(e,t){const{bookTag:n,chain:o,clock:s,coin:a,countBuy:r,hasAccount:i,leadsNowhere:l,miniAppUrl:d,money:h,mostFor:$,noPrice:C,practising:L,priceOf:E,roomFor:B,screen:_,some:R,spentToday:se,store:j,toDeposit:pe,tokenOf:y,toMenu:p,words:v}=e;function f(A,U,c){const b=v(A),k=se(A,h(A,c)),O=Xn(A.rules,U,k);return O&&(O.rule==="maxPerTrade"?b.overTrade(O.limit,U):b.overDay(O.limit,k,k+U))}function S(A,U,c,b){const k=v(A),O=f(A,c,b),{cash:F}=h(A,b);if(!O&&c<=F)return;const te=!O||B(A,b)===F,re=te?k.tooLittle(F,c):O,ge=$(A,b),he=te?b?{text:k.b.topUp,data:"practice:top"}:pe(A):{text:k.b.changeLimit,data:"rules"};return{text:n(A,b)+k.noOrder+re,why:re,buttons:[...ge>=1?[[{text:k.buyFor(ge),data:`buy:a:${U}:${ge}:${Ne(b)}`}]]:[],[he,...p(A)]]}}const u=(A,U,c)=>({reply:{text:n(A,c.practice===!0)+U,buttons:[[{text:v(A).b.again,data:Ot(A,c)}],p(A)]}});async function P(A,U,c,b){if(!(c>0))return{reply:{text:v(A).noAmount,buttons:[p(A)]}};const k={side:"buy",symbol:U.symbol,sellAmount:String(c),practice:b};if(!b&&!o.enabled)return u(A,v(A).paused,k);const O=S(A,U.symbol,c,b);if(O)return{reply:{...O,asks:{purpose:"buy",token:U}}};const F=await E(U.symbol);if(F===void 0)return u(A,C(A,U.symbol),k);const te=g(A.id,"buy",U.symbol,c,c/F,b);return{order:te,reply:x(A,te)}}function x(A,U){const[c,b]=[Number(U.sellAmount),Number(U.expected)];return W(A,U,v(A).buyCard(a(A,U.symbol),c,b,c/b,!!d))}async function D(A,U,c,b){const k=v(A),O=a(A,U.symbol),F=h(A,b).positions.find(Le=>Le.symbol===U.symbol);if(!F||F.amount<=0)return{reply:{text:n(A,b)+k.notHeld(O),buttons:[[{text:k.b.balance,data:"bal"},{text:k.b.menu,data:"menu"}]]}};const te=Le=>({side:"sell",symbol:U.symbol,sellAmount:String(Le),practice:b});if(!b&&!o.enabled)return u(A,k.paused,te(F.amount*c));const re=await E(U.symbol),ge=re===void 0?void 0:F.amount*re,he=c>=1?F.amount:Math.min(Ft(F.amount*c,!0),_o(F.amount,!0,ge)||1/0),Ie=he/F.amount;if(re===void 0)return u(A,C(A,U.symbol),te(he));const Ce=he*re,st=F.cost*Ie,ie=g(A.id,"sell",U.symbol,he,Ce,b,st>0?st:void 0);return{order:ie,reply:W(A,ie,k.sellCard(O,he,Ie,Ce,H(Ce,ie.cost),!!d))}}const H=(A,U)=>U?(A/U-1)*100:void 0;function g(A,U,c,b,k,O,F){const te=s(),re={id:Xr(),userId:A,side:U,symbol:c,sellAmount:Un(b),expected:Un(k),...F&&{cost:F},status:"pending",createdAt:te,expiresAt:te+Zr,...O?{practice:O}:{}};return j.putOrder(re),re}async function N(A,U){const c=M(A,U);if("text"in c)return{reply:c};const b=y(c.symbol);return b?(j.updateOrder(c.id,k=>k.status="cancelled"),D(A,b,bs,c.practice===!0)):{reply:l(A,c.symbol)}}function W(A,U,c){const{b}=v(A),k=_(`?order=${U.id}`),O=t(A,U);return{text:n(A,U.practice===!0)+c+(O?.text??""),card:U.id,buttons:[[k?{text:b.approveOnPhone,webApp:k,style:"success"}:{text:b.approve,data:`ok:${U.id}`,style:"success"}],...O?.better==="wait"?[[{text:b.waitCrowd,data:`wait:${U.id}`}]]:[],...O?.better==="less"&&U.side==="sell"?[[{text:b.keepSome,data:`less:${U.id}`}]]:[],[{text:b.cancel,data:`no:${U.id}`}]]}}const Q=({status:A})=>A==="handed"||A==="sent"||A==="unknown";function M(A,U){const c=v(A),b=U?j.order(U):void 0;return!b||b.userId!==A.id?{text:c.orderGone,buttons:[p(A)]}:b.status!=="pending"?{text:Q(b)?c.tooLate:c.orderClosed,buttons:[p(A)]}:s()>b.expiresAt?(j.updateOrder(b.id,k=>k.status="expired"),{text:c.orderExpired,buttons:[[{text:c.b.again,data:Ot(A,b),style:"primary"}],p(A)]}):b}function Y(A,U){const c=j.order(U);if(!c||c.userId!==A)return;const b=j.user(A);if(!(c.practice?!b.practice:!i(b))){if(c.status==="pending"&&c.side==="buy"){const k=S(b,c.symbol,Number(c.sellAmount),c.practice===!0);if(k)return j.updateOrder(c.id,O=>O.status="cancelled"),{refused:k}}return{order:c,left:Math.max(0,c.expiresAt-s())}}}async function V(A,U){const c=j.user(A),b=v(c),k=M(c,U);if("text"in k)return{ok:!1,reply:k};const O=await E(k.symbol),F=M(c,U);if("text"in F)return{ok:!1,reply:F};if(!F.practice||!c.practice)return{ok:!1,reply:{text:b.approveOnPhone}};if(O===void 0)return{ok:!1,reply:W(c,F,C(c,F.symbol))};const te=Number(F.sellAmount);try{if(F.side==="buy"&&Xn(c.rules,te,se(c,c.practice)))throw new Error("changed");const{book:re,paid:ge,received:he}=Jn(c.practice,F.side,F.symbol,te,O,s()),Ie=!ot(c.practice.trail??[]);return j.updateOrder(F.id,Ce=>Ce.status="filled"),j.count("practiceTrades"),j.update(c.id,Ce=>{Ce.practice=re,F.side==="buy"&&r(Ce.practice,te)}),{ok:!0,received:he,reply:ye(c,F.side,F.symbol,ge,he,{practice:!0,first:Ie,cost:F.cost})}}catch{return j.updateOrder(F.id,re=>re.status="cancelled"),{ok:!1,reply:{text:n(c,!0)+b.orderChanged,buttons:[p(c)]}}}}function ae(A,U){const c=M(A,U);return"text"in c?c:(j.updateOrder(c.id,b=>b.status="cancelled"),{text:n(A,c.practice===!0)+v(A).cancelled,buttons:[p(A)]})}function ue(A,U){const c=v(A),b=j.pending(A.id).filter(k=>s()<=k.expiresAt&&(!U||k.symbol===U));return b.length?[...b.flatMap(O=>{const{text:F}=ae(A,O.id);return O.messageId===void 0?[]:[{text:F,replaces:O.id}]}),{text:j.awaits(A.id)?c.cancelledRest:c.cancelled,buttons:[p(A)]}]:[{text:j.awaits(A.id)?c.tooLate:c.nothingOpen,buttons:[[{text:c.b.alerts,data:"alerts"},{text:c.b.plans,data:"plans"}],p(A)]}]}function ye(A,U,c,b,k,O){const F=v(A),te=O.practice===!0,re=R(A,{symbol:c,amount:U==="buy"?k:b}),ge=R(A,{symbol:oe,amount:U==="buy"?b:k}),he=U==="buy"?{paid:ge,got:re}:{paid:re,got:ge},Ie=[`${F.done(U)}
${F.receipt(he,H(k,O.cost))}${te?F.cashLeft(A.practice.cash):""}${F.inPublic(te)}`,...O.first?[F.whoseBar]:[]].join(`
`);return{text:n(A,te)+(O.elsewhere?F.elsewhere(U,he):Ie)+(O.hash?`

${F.recordNote}`:""),buttons:we(A,O.hash,O.elsewhere),...O.elsewhere&&{quiet:!1}}}function we(A,U,c=!1){const{b}=v(A);return[...c?[[{text:b.notMe,data:`${We}notme`}]]:[],[{text:b.eye,data:`${We}eye`},...U?[{text:b.publicRecord,url:`https://bscscan.com/tx/${U}`}]:[]],[{text:b.menu,data:`${We}menu`}]]}async function Se(A,U,c,b){const k=y(c)&&await E(c),O=j.user(A);if(!O.practice||!L(O))return{error:"not-practising"};if(!y(c))return{error:"not-traded"};if(k===void 0)return{error:"no-price"};try{const{book:F,received:te}=Jn(O.practice,U,c,b,k,s());return j.count("practiceTrades"),j.update(A,re=>{re.practice=F,U==="buy"&&r(re.practice,b)}),{received:te}}catch{return{error:"not-enough"}}}async function me(A,U,c,b){const k=U===oe?1:await E(U),O=j.user(A);if(!O.practice||!L(O))return{error:"not-practising"};if(k===void 0)return{error:"no-price"};try{const F=zr(O.practice,U,c,b,s(),k);return j.update(A,te=>te.practice=F),{ok:!0}}catch{return{error:"not-enough"}}}async function Fe(A,U){const c=y(U.sell),b=U.share??100;return!c||!(b>0&&b<=100)?{reply:l(A,U.sell)}:D(A,c,b/100,U.practice===!0)}return{overLimit:f,makeBuy:P,buyCard:x,makeSell:D,sellLess:N,isOnItsWay:Q,openOrder:Y,approvePractice:V,cancel:ae,cancelOpen:ue,done:ye,receiptButtons:we,offerSale:Fe,practiceTrade:Se,practiceSend:me}}const ys=["PEPE","TSLAB","WBNB","NVDAB","FLOKI","XAUM","ETH","QQQB"],to=e=>String(e).padStart(2,"0"),ws=e=>e?`${e.every[0]}${(e.every==="week"?e.weekday:e.every==="month"?e.monthday:void 0)??""}-${to(e.hour)}${to(e.minute)}`:"";function no(e){const t=/^(?:(d)|(w)([0-6])|(m)([1-9]|1\d|2[0-8]))-([01]\d|2[0-3])([0-5]\d)$/.exec(e??"");if(!t)return;const n={hour:Number(t[6]),minute:Number(t[7])};return t[1]?{every:"day",...n}:t[2]?{every:"week",weekday:Number(t[3]),...n}:{every:"month",monthday:Number(t[5]),...n}}const rt=(e,t,n,o)=>`plan:s:${e}:${t??""}:${ws(n)}:${o}`;function ei(e){const{bookTag:t,chain:n,coin:o,lang:s,money:a,practising:r,priceOf:i,pricesOf:l,ready:d,roomFor:h,screen:$,spentToday:C,toDeposit:L,tokenOf:E,toMenu:B,words:_}=e;function R(f){const{b:S,list:u}=_(f),P=x=>cn(n,x,s(f)).map(D=>`${D.emoji} ${q(be(D)).replaceAll(" "," ")}`).join("  ");return{text:u(P("meme"),P("stock"),P("coin")),buttons:d(f)?[[{text:S.buy,data:"buy"},{text:S.menu,data:"menu"}]]:[B(f)]}}function se(f,S){const u=_(f),{purpose:P,shelf:x,spend:D,time:H}=S,g=Ne(r(f)),N=x==="meme"||x==="stock"||x==="coin",W=N?cn(n,x,s(f)):ys.filter(V=>E(V)).map(V=>o(f,V)),Q=[["meme",u.b.memes],["stock",u.b.stocks],["coin",u.b.coins]],M=V=>P==="plan"?rt(V,D,H,g):P==="buy"&&D?`buy:a:${V}:${D}:${g}`:`${P}:c:${V}`,Y=V=>`pick:${P}:${V}${D||H?`:${D??""}:${ws(H)}`:""}`;return{text:t(f,r(f))+(P==="buy"?u.pickCoin(D===void 0?void 0:Number(D)):P==="alert"?u.pickAlertCoin:u.pickPlanCoin),buttons:[...qa(W.map(V=>({text:`${V.emoji} ${be(V)}`,data:M(V.symbol)})),2),Q.map(([V,ae])=>({text:V===x?`✓ ${ae}`:ae,data:Y(V)})),[N?{text:u.b.back,data:Y("")}:{text:u.b.menu,data:P==="buy"?"menu":`${P}s`}]],asks:{purpose:P,...D&&{spend:D},...H&&{time:H}}}}async function j(f,S){const u=_(f),P=r(f),x=h(f,P),D=M=>M.filter(Y=>Y<=x),H=D(un).length?D(un):D([1,2,3]),g=a(f,P),{maxPerDay:N}=f.rules,W=H.length===0&&N!==null&&g.cash>=1,Q=W?{text:u.b.changeLimit,data:"rules"}:P?{text:u.b.topUp,data:"practice:top"}:L(f);return{text:t(f,P)+(W?u.dayUsedUp(o(f,S.symbol),N,C(f,g)):u.pickAmount(o(f,S.symbol),await i(S.symbol),g.cash)),buttons:[H.length?H.map(M=>({text:`${M} ${oe}`,data:`buy:a:${S.symbol}:${M}:${Ne(P)}`})):[Q],[{text:u.b.back,data:"pick:buy"},{text:u.b.alertMe,data:`alert:c:${S.symbol}`}]],asks:{purpose:"buy",token:S}}}async function pe(f,S){const u=_(f),P=r(f),x=a(f,P).positions,D=x.filter(W=>E(W.symbol));if(D.length===0){const W=x.length?$(""):void 0;return{text:t(f,P)+(x.length?u.noneTraded:u.nothingToSell),buttons:W?[[{text:u.b.wallet,webApp:W}],B(f)]:[[{text:u.b.buy,data:"buy"},{text:u.b.menu,data:"menu"}]]}}const H=await l(D.map(W=>W.symbol)),g=W=>(H[W.symbol]??0)*W.amount,N=[...D].sort((W,Q)=>g(Q)-g(W)).map(W=>{const Q=o(f,W.symbol);return[{text:`${Q.emoji} ${be(Q)}  ${H[W.symbol]===void 0?kt(W.amount):`${Ze(g(W))} ${oe}`}`,data:S?y(W.symbol,S,P):`sell:c:${W.symbol}`}]});return{text:t(f,P)+u.pickSell(S),buttons:[...N,B(f)],asks:{purpose:"sell",...S&&{fraction:S}}}}const y=(f,S,u)=>`sell:f:${f}:${Number((S*100).toFixed(4))}:${Ne(u)}`;async function p(f,S){const u=_(f),P=r(f),x=o(f,S.symbol),D=a(f,P).positions.find(g=>g.symbol===S.symbol);if(!D)return{text:t(f,P)+u.notHeld(x),buttons:[[{text:u.b.balance,data:"bal"},{text:u.b.menu,data:"menu"}]]};const H=await i(S.symbol);return{text:t(f,P)+u.pickShare(x,D.amount,H===void 0?void 0:D.amount*H),buttons:[[25,50].map(g=>({text:`${g}%`,data:y(S.symbol,g/100,P)})),[{text:u.b.most,data:y(S.symbol,bs,P)},{text:u.b.all,data:y(S.symbol,1,P)}],[{text:u.b.back,data:"sell"}]],asks:{purpose:"sell",token:S}}}function v(f,S,u,P=!1){const x=_(f),D=r(f),H=o(f,S.token.symbol),[g,N]=S.kind==="buy"?[x.wish.buy(H,Number(S.spend)),`buy:a:${H.symbol}:${S.spend}:${Ne(D)}`]:S.kind==="sell"?[x.wish.sell(H,S.fraction),y(H.symbol,S.fraction,D)]:[x.planLine(H,Number(S.spend),x.when(S.time)),rt(H.symbol,S.spend,S.time,Ne(D))];return{text:t(f,D)+x.unsure(g)+(u.length?x.oddWords(u):"")+(P?x.readByClaude:""),buttons:[[{text:x.b.yes,data:N,style:"primary"},{text:x.b.no,data:"drop"}]]}}return{list:R,pickCoin:se,pickAmount:j,pickHolding:pe,pickShare:p,confirm:v}}const ti=5,ni={kind:"trade"},oo=12*36e5,oi=864e5;function si(e){const{bookTag:t,clock:n,hasAccount:o,moment:s,o:a,practising:r,random:i,screen:l,some:d,store:h,toDeposit:$,toMenu:C,words:L}=e,E=u=>a.lookUp&&!r(u)&&o(u)?ot(et(u))?.hash:void 0;function B(u){const P=L(u),x=P.eye,D=r(u),H=D?u.practice?.trail??[]:o(u)?et(u):[],g=zt(H,n(),{marks:a.crowd?.marks,practice:D}),N=H.filter(ut),W=new Set([N.findLast(A=>A.kind==="in"),...(g?.way??[]).flatMap(A=>[A.later,A.earlier])]),Q=N.filter((A,U)=>U>=N.length-ti||W.has(A)).reverse(),M=D?0:Number(u.waitingTold??0),Y=A=>A?d(u,A):"?",V=A=>{const U=g?.clues.get(A),c=!D&&Vo(A),b=A.kind==="in"?x.in(Y(A.got),c):A.kind==="out"?x.out(Y(A.paid),c):x.trade({paid:Y(A.paid),got:Y(A.got)},A.withFee===!0),k=[...c?[x.onlyIf[A.kind]]:[],...U?[x.clue(U)]:[]];return x.line(s(u,A.at),b+(k.length?` <i>(${k.join(", ")})</i>`:""))},ae=[...M>=.01?[x.line(x.now,x.atAddress(M))]:[],...Q.map(V),...N.length>Q.length?[x.left(N.length-Q.length)]:[]],ue=t(u,D)+x.title;if(!ae.length)return{text:`${ue}

${x.nothing}`,buttons:[[$(u)],C(u)]};const ye=l("?screen=eye"),we=g?.way[0]?.tie,Se=we?.clue==="few"||we?.clue==="crowd"?we.others:void 0,me=g&&`<b>${x.verdict[g.about][g.level]}</b>
${x.why(g)}${g.more?` ${x.more(g.more)}`:""}
${x.estimate(Se)}

`,Fe=[...E(u)?[{text:P.b.search,data:"search"}]:[],...ye?[{text:P.b.eyeOnPhone,webApp:ye}]:[]];return{text:`${ue}

${me??""}<b>${D?x.couldFind:x.canFind}</b>${ae.join("")}${x.hidden}${D?x.practice:""}${g&&g.level!=="hard"?`
${x.better}`:""}`,buttons:[...D?[]:u.waitForCrowd?[[{text:P.b.stopWaiting,data:"unwait"}]]:v(u)?[[{text:P.b.waitCrowd,data:"wait",style:"primary"}]]:[],...Fe.length?[Fe]:[],C(u)]}}async function _(u){const P=E(u),x=P&&await Zo(12e3,a.lookUp(P,[u.account.depositAddress]));return x?{hash:P,found:x.mineFound}:void 0}async function R(u){const P=L(u),x=await _(u);return{text:x?P.search.result(x.found):P.search.silent,buttons:[[x?{text:P.b.publicRecord,url:`https://bscscan.com/tx/${x.hash}`}:{text:P.b.again,data:"search"}],[{text:P.b.back,data:"eye"}]]}}function se(u,{side:P,symbol:x,sellAmount:D,expected:H,practice:g=!1}){const[N,W]=[Number(D),Number(H)].map((ue,ye)=>({symbol:P==="buy"==(ye===0)?oe:x,amount:ue})),Q=zt(g?u.practice?.trail??[]:et(u),n(),{marks:a.crowd?.marks,practice:g,plan:{kind:"trade",paid:N,got:W}}),{level:M,twin:Y}=Q;if(M!=="easy"&&!Y)return;const V=L(u).eye,ae=Ra(Q);return{text:`

👁️ ${g?`${V.unreal} `:""}${M==="easy"?`<b>${V.ahead.easy}</b> ${V.why(Q)}`:`<b>${V.twin(Y)}</b>`}`,better:ae==="wait"&&(g||u.waitForCrowd)?void 0:ae}}function j(u){const{b:P,waitCrowdSet:x}=L(u);return h.update(u.id,D=>D.waitForCrowd=!0),{text:x(y(u)),buttons:[[{text:P.stopWaiting,data:"unwait"}],C(u)]}}function pe(u){const{b:P,notWaiting:x}=L(u);return h.update(u.id,D=>D.waitForCrowd=void 0),{text:x,buttons:[[{text:P.eye,data:"eye"},...C(u)]]}}function y(u){const P=a.crowd?.marks&&Lo(a.crowd.marks).day;return P?Math.max(0,Rn-(p(u)?.way[0]?.tie.others??0))/P*24+oo/36e5:void 0}const p=u=>zt(et(u),n(),{marks:a.crowd?.marks,plan:ni});function v(u){const P=o(u)?p(u):void 0;return!!P?.way.length&&P.level!=="hard"}const f=new Map;h.whenLeaving(u=>f.delete(u));function S(u){if(!a.crowd?.marks){const H=a.crowd?.countedAt??n();return n()-H<oi||f.get(u.id)===H?void 0:{reply:{text:L(u).noCount(s(u,H)),buttons:[[{text:L(u).b.stopWaiting,data:"unwait"}],C(u)],quiet:!0},told:()=>void f.set(u.id,H)}}const P=p(u),x=P?.way[0]?.tie.others;if(P?.level==="easy"||Number(x)<Rn){u.waitForCrowd!==!0&&h.update(u.id,H=>H.waitForCrowd=!0);return}if(x===void 0||(u.waitForCrowd===!0&&h.update(u.id,H=>H.waitForCrowd=n()+Math.floor(i()*oo)),Number(u.waitForCrowd)>n()))return;const D=L(u);return{reply:{text:D.goodMoment(x),buttons:[[{text:D.b.buy,data:"buy"},{text:D.b.eye,data:"eye"}]],quiet:!0},told:H=>H.waitForCrowd=void 0}}return{eye:B,ahead:se,search:_,searched:R,waitForCrowd:j,stopWaiting:pe,betterMoment:S}}class Jt{constructor(t,n=Date.now){this.ms=t,this.now=n}kept=new Map;of(t){const n=this.kept.get(t);return n&&this.now()-n.at<=this.ms?n.what:void 0}note(t,n){this.kept.delete(t),this.kept.set(t,{at:this.now(),what:n});for(const[o,{at:s}]of this.kept){if(this.now()-s<=this.ms)break;this.kept.delete(o)}}drop(t){this.kept.delete(t)}}class so{constructor(t,n,o=Date.now){this.burst=t,this.perMs=n,this.now=o}left=new Map;take(t){const n=this.now();for(const[r,{at:i}]of this.left){if(n-i<this.perMs)break;this.left.delete(r)}const o=this.left.get(t)??{n:this.burst,at:n},s=Math.min(this.burst,o.n+Math.max(0,n-o.at)/this.perMs*this.burst),a=s>=1;return this.left.delete(t),this.left.set(t,{n:a?s-1:s,at:n}),a}}const ai=10*6e4;function ri(e,{pickCoin:t}){const{bookTag:n,clock:o,coin:s,hasAccount:a,lang:r,miniAppUrl:i,mode:l,money:d,o:h,practising:$,pricesOf:C,ready:L,screen:E,store:B,toDeposit:_,toMenu:R,toSend:se,words:j}=e;function pe(c,b){B.update(c,k=>k.lang=b)}function y(c,b){const{b:k,start:O}=j(c),F=l==="live"?E("?screen=create"):void 0;return{text:b??O(l==="practice"),...b===void 0&&i&&{picture:`${i}/hello-${r(c)}.jpg`},buttons:[[{text:k.tryIt,data:"practice:on",style:"primary"}],...F?[[{text:k.openReal,webApp:F}]]:[],[{text:k.otherLang,data:"lang"}]]}}function p(c,b){return pe(c.id,b??(r(c)==="ko"?"en":"ko")),L(c)?u(c,j(c).languageSet):y(c)}function v(c){const b=B.update(c.id,re=>{re.practising=!0,re.practice??={..._r(o()),spent:[]}}),{b:k,practiceOn:O}=j(c),F=t(b,{purpose:"buy"}),te=l==="live"&&a(c)?[{text:k.practiceOff,data:"practice:off"}]:[];return{...F,text:O(b.practice.cash),buttons:[...F.buttons.slice(0,-1),[{text:k.menu,data:"menu"},...te]]}}function f(c){const b=B.update(c.id,k=>k.practising=!1);return a(b)?u(b,j(c).practiceOff):y(b)}function S(c){if(!$(c))return v(c);const b=B.update(c.id,k=>Object.assign(k.practice,us(k.practice,o())));return u(b,j(c).practiceToppedUp(b.practice.cash))}function u(c,b=""){const{b:k,menu:O}=j(c),F=$(c),te=E(""),re=l==="live"?E("?screen=create"):void 0,ge=a(c)?{text:k.practiceOff,data:"practice:off"}:re?{text:k.openReal,webApp:re}:void 0;return{text:`${n(c,F)}${b?`${b}

`:""}${O}`,buttons:[[{text:k.buy,data:"buy"},{text:k.sell,data:"sell"}],[{text:k.balance,data:"bal"},{text:k.eye,data:"eye"}],[{text:k.alerts,data:"alerts"},{text:k.plans,data:"plans"}],F?[{text:k.add,data:"dep"},{text:k.out,data:"wd"}]:[_(c),se(c)],[...te?[{text:k.wallet,webApp:te}]:[],{text:k.more,data:"more"}],...F&&ge?[[ge]]:[]]}}function P(c){const{b,more:k}=j(c),O=$(c);return{text:k(O),buttons:[[{text:b.settings,data:"rules"},{text:b.help,data:"help"}],[{text:b.otherLang,data:"lang"},...O?[]:[{text:b.practiceOn,data:"practice:on"}]],[{text:b.myData,data:"forget"}],R(c)]}}function x(c){const b=j(c),k=c.askClaude===!0,O=h.understand?[[{text:k?b.b.claudeOff:b.b.claudeOn,data:k?"claude:off":"claude:on"}]]:[];return{text:b.help(h.understand?b.helpClaude(k):""),buttons:[...O,R(c)]}}function D(c,b){const k=j(c);return{...b,text:b.text+k.claudeAsk,buttons:[[{text:k.b.claudeNow,data:"claude:now"},{text:k.b.claudeNo,data:"claude:off"}],...b.buttons??[]]}}const H=(c,b)=>({text:b==="off"?j(c).claudeOff:j(c).claudeOn(b==="now"),buttons:[R(c)]});function g(c,b,k=[]){const{secret:O}=j(c),F=k.length>0;return{text:O(b,!0,F),wipe:O(b,!1,F),wipeAlso:k,buttons:[...W(c,"primary"),R(c)]}}const N=c=>({text:j(c).maybeWords,buttons:[...W(c),R(c)]});function W(c,b){const k=E("");return k?[[{text:j(c).b.wallet,webApp:k,...b&&{style:b}}]]:[]}const Q=c=>({text:j(c).wasMe,buttons:[R(c)]}),M=c=>({text:j(c).notMe,buttons:W(c,"primary")});function Y(c,b,k){const O=j(c),F=[{text:O.b.tradeList,data:"tokens"}];switch(b){case"no-token":return{text:O.noToken(k),buttons:[F]};case"not-tradable":return{text:O.notTradable(k??""),buttons:[F]};case"cash-token":return{text:O.cashToken,buttons:[F]};case"no-amount":return{text:O.noAmount,buttons:[R(c)]};case"one-at-a-time":return{text:O.oneAtATime,buttons:[R(c)]};case"only-usdt":return{text:O.onlyUsdt,buttons:[R(c)]};case"time":return{text:O.onlyTimes,buttons:[[{text:O.b.newPlan,data:"pick:plan"}]]};case"alone":return{text:O.alone,buttons:[[{text:O.b.newAlert,data:"pick:alert"},{text:O.b.newPlan,data:"pick:plan"}]]};case"unclear":return{text:O.unclear,buttons:[R(c)]}}}async function V(c){const b=j(c),k=$(c);if(!k&&(await Zo(6e3,h.refresh?.(c.id)),!c.syncedAt))return{text:b.balanceUnread,buttons:[[{text:b.b.again,data:"bal"}],R(c)]};const O=d(c,k),F=await C(O.positions.map(ie=>ie.symbol)),te=O.positions.map(ie=>({p:ie,value:F[ie.symbol]===void 0?void 0:ie.amount*F[ie.symbol]})).sort((ie,Le)=>(Le.value??0)-(ie.value??0)),re=te.reduce((ie,Le)=>ie+(Le.value??0),O.cash),ge=({p:ie,value:Le})=>ze(ie.symbol)?b.nameless(s(c,ie.symbol)):b.holding(s(c,ie.symbol),ie.amount,Le,Le!==void 0&&ie.cost>0?(Le/ie.cost-1)*100:void 0),he=[b.cashLine(O.cash),...te.map(ge)],Ie=k?0:Math.round((o()-c.syncedAt)/6e4),Ce=k?void 0:c.going?.findLast(ie=>ie.state==="done"&&ie.paid&&ie.got&&o()-ie.since<ai)?.got,st=Ce&&(Ce.symbol===oe?b.soonSold:b.soonBought(s(c,Ce.symbol)));return{text:n(c,k)+b.balance(re,he,te.some(ie=>ie.value===void 0),Ie>2?Ie:void 0,st),buttons:[[{text:b.b.buy,data:"buy"},{text:b.b.sell,data:"sell"}],[{text:b.b.eye,data:"eye"},...R(c)]]}}function ae(c){const b=j(c);return $(c)?{text:n(c,!0)+b.depositPractice,buttons:[[{text:b.b.topUp,data:"practice:top",style:"primary"}],R(c)]}:{text:b.deposit(!et(c).some(k=>k.kind==="in")),buttons:[[{..._(c),text:b.b.openDeposit,style:"primary"}],R(c)]}}function ue(c){const b=j(c),k=$(c),O=E(`?screen=withdraw${k?"&practice=1":""}`);return{text:n(c,k)+(k?b.withdrawPractice:b.withdraw),buttons:[...O?[[{text:b.b.openSend,webApp:O,style:"primary"}]]:[],R(c)]}}function ye(c,b=""){const k=j(c),O=c.rules,F=!c.openly,te=(re,ge)=>re===null?k.offWord:`${ge}${re}%`;return{text:b+k.settings({trade:k.limit(O.maxPerTrade),day:k.limit(O.maxPerDay),fall:te(O.stopLossPct,"−"),rise:te(O.takeProfitPct,"+"),covered:F}),buttons:[[{text:k.b.perTrade,data:"rule:maxPerTrade"},{text:k.b.perDay,data:"rule:maxPerDay"}],[{text:k.b.fall,data:"rule:stopLossPct"},{text:k.b.rise,data:"rule:takeProfitPct"}],[F?{text:k.b.uncover,data:"cover:off"}:{text:k.b.cover,data:"cover:on"}],R(c)]}}function we(c,b){B.update(c.id,k=>k.openly=b?void 0:!0)}function Se(c,b){const k=j(c);if(!Object.hasOwn(mn,b))return{text:k.oldButton,buttons:[R(c)]};const O=mn[b],F=b==="maxPerTrade"||b==="maxPerDay",te=he=>F?String(he):`${b==="stopLossPct"?"−":"+"}${he}%`,re=c.rules[b],ge=(he,Ie)=>({text:he===re?`✓ ${Ie}`:Ie,data:`set:${b}:${he??"off"}`});return{text:k.ruleAsk[b],buttons:[O.map(he=>ge(he,te(he))),[ge(null,F?k.b.noLimit:k.b.off)],[{text:k.b.back,data:"rules"}]]}}function me(c,b,k){return Pr(b,k)?(B.update(c.id,O=>{O.rules[b]=k;for(const F of[...O.positions,...O.practice?.positions??[]])b==="stopLossPct"&&(F.alerted=!1),b==="takeProfitPct"&&(F.cheered=!1)}),!0):!1}function Fe(c){const{b,forgetAsk:k}=j(c);return{text:k,buttons:[[{text:b.forget,data:"forget:yes",style:"danger"}],[{text:b.keep,data:"menu"}]]}}function A(c){const{forgotten:b}=j(c);return{text:b(B.remove(c.id)),buttons:W(c)}}function U(c){return a(c)?(B.update(c.id,b=>{b.hadAccount=!0,b.plans=b.plans?.filter(k=>k.practice)}),[{text:j(c).notWatching(B.dropAccount(c.id)),buttons:W(c)}]):[]}return{setLang:pe,welcome:y,changeLang:p,startPractice:v,leavePractice:f,addPretendMoney:S,menu:u,more:P,help:x,offerClaude:D,claudeSet:H,secretSeen:g,maybeWords:N,wasMe:Q,notMe:M,unknown:Y,balance:V,deposit:ae,withdraw:ue,settings:ye,setCover:we,ruleChoices:Se,setRule:me,askForget:Fe,forget:A,stopWatching:U}}const ii=2*6e4;function ci(e,{done:t,overLimit:n},o){const{clock:s,coin:a,hasAccount:r,screen:i,sealer:l,store:d,toDeposit:h,toMenu:$,words:C}=e;function L(y,{viewKeys:p,...v},{swap:f=!1,backedUp:S=!1}={}){const{account:u,hadAccount:P}=d.meet(y),x={...v,sealedViewKeys:l.seal(JSON.stringify(p)),createdAt:s()};if(u?.payAddress===x.payAddress)return d.update(y,W=>{u.depositAddress!==x.depositAddress&&(W.waitingTold=void 0),W.account={...x,createdAt:u.createdAt}}),{known:!0};if(u&&!f)return{other:u.payAddress};u&&d.dropAccount(y);const D=d.update(y,W=>{W.account=x,W.practising=!1}),H=C(D),g=S?void 0:i("?screen=backup"),N=!u&&!P&&!S;return{say:[{text:u?H.accountChanged:N?H.accountOpen:H.accountHere,...N&&{quiet:!0},buttons:[...g?[[{text:H.b.words,webApp:g,style:"primary"}]]:[],[h(D),...$(D)]]}]}}function E(y,p){const v=d.user(y);return r(v)&&ma(v.account.payAddress)===p}const B=({id:y},{ago:p,...v})=>({...v,order:y,at:s()-p}),_=({side:y,symbol:p},{paid:v,got:f})=>y==="buy"?v?.symbol===oe&&f?.symbol===p:v?.symbol===p&&f?.symbol===oe;function R(y,p,v){const f=d.order(p);if(!f||f.userId!==y||f.practice||!_(f,v))return"order-closed";const S=d.user(y),u=S.going?.find(D=>D.order===p);if(u?.state==="handed"&&u.id===v.id)return;const P=D=>d.updateOrder(p,H=>H.status=D);if(f.status==="pending"&&s()-Math.min(v.ago,ii)>f.expiresAt&&P("expired"),f.status!=="pending")return f.status==="expired"?"order-old":u&&u.state!=="failed"&&u.state!=="lost"?"order-taken":"order-closed";const x=f.side==="buy"?n(S,Number(f.sellAmount),!1):void 0;return x?(P("cancelled"),{refused:{text:C(S).noOrder+x,why:x,buttons:[[{text:C(S).b.changeLimit,data:"rules"},...e.toMenu(S)]]}}):o.hear(S,{...B(f,v),state:"handed"})?void 0:"order-taken"}function se(y,p,v){const f=d.user(y);f.going?.find(S=>S.id===v)?.order===p&&o.drop(f,v)&&d.updateOrder(p,S=>S.status="pending")}function j(y,p,{reason:v="",arrived:f=!0,...S}){const u=d.order(p),P=d.user(y);if(!u||!P.going?.some(Y=>Y.id===S.id&&Y.order===p))return[];const x=C(P),D=a(P,u.symbol),H=!ot(et(P)),g=B(u,S),N=o.hear(P,g);if(!N)return[];const W=N==="handed",Q=W?{replaces:p}:{},M=[{text:x.b.balance,data:`${We}bal`},{text:x.b.menu,data:`${We}menu`}];switch(S.state){case"unknown":return[{text:x.unknownOutcome(D,u.side,f),buttons:[M],...Q}];case"failed":return[{text:x.failed(D,u.side,v),buttons:[[{text:x.b.again,data:Ot(P,u),style:"primary"}],M],...Q}];case"done":return[{...t(P,u.side,u.symbol,g.paid.amount,g.got.amount,{first:H,hash:S.hash,cost:u.cost}),...Q}];default:return W?[{text:x.sent(D,u.side),...Q}]:[]}}function pe(y,{ago:p,...v}){const f=d.user(y);r(f)&&(v.paid||v.got)&&o.hear(f,{...v,at:s()-p})}return{isWatched:E,onAccount:L,takeOrder:R,giveBack:se,onOrder:j,onStep:pe}}const di=6*36e5,li=20,ao=20,ui=10,hi=30*6e4;function pi(e,{buyCard:t,isOnItsWay:n,makeBuy:o},s){const{bookTag:a,clock:r,coin:i,hasAccount:l,knownZone:d,lang:h,leadsNowhere:$,moment:C,money:L,noPrice:E,o:B,practising:_,priceOf:R,pricesOf:se,random:j,ready:pe,screen:y,store:p,tokenOf:v,toMenu:f,unpricedSince:S,words:u,zone:P}=e,x=(m,w,I,T)=>({userId:m.id,about:w,reply:I,told:()=>void p.update(m.id,T)}),D=m=>[...l(m)?[!1]:[],..._(m)?[!0]:[]],H=m=>(m.plans??[]).filter(w=>Qn(w)<=r());async function g(){const m=p.users().filter(T=>!T.blocked&&pe(T)),w=[...new Set(N(m,T=>[...D(T).flatMap(z=>L(T,z).positions),...T.alerts??[],...H(T)].map(z=>z.symbol)))],I=await se(w);return ae(w),N(m.filter(T=>p.user(T.id)===T),T=>W(T,I))}function N(m,w){return m.flatMap(I=>{try{return w(I)}catch(T){return B.onTrouble?.("The alerts and schedules of one person could not be checked",T),[]}})}function W(m,w){const I=[],T=r(),z=(Z,de,le)=>I.push(x(m,Z,de,le)),K=(Z,de,le,ve)=>De=>{const Te=(Z?De.practice:De)?.positions.find(Ue=>Ue.symbol===de);Te&&(Te[le==="stop"?"alerted":"cheered"]=ve)};for(const Z of D(m)){const{positions:de}=L(m,Z);for(const{symbol:le,line:ve}of Br(m.rules,de,De=>w[De]))p.update(m.id,K(Z,le,ve,!1));for(const le of Mr(m.rules,de,ve=>w[ve]))z(`line ${Ne(Z)} ${le.symbol}`,Se(m,le,Z),K(Z,le.symbol,le.line,!0))}for(const{alert:Z,price:de}of Tr(m.alerts??[],le=>w[le]))Z.hit===void 0&&p.update(m.id,()=>Z.hit=de),z(`alert ${Z.id}`,O(m,Z,de),le=>le.alerts=le.alerts?.filter(ve=>ve.id!==Z.id));for(const Z of H(m)){const de=`plan ${Z.id}`,le=ve=>De=>{const Te=De.plans?.find(Ue=>Ue.id===Z.id);Te&&Object.assign(Te,te(De,Te),ve&&{askedAt:T})};(Z.practice?_(m):l(m))?T-Qn(Z)>di?z(de,Le(m,Z),le(!1)):z(de,Qs(m,Z,w[Z.symbol]),le(!0)):p.update(m.id,le(!1))}const ce=Y(ue(m),hi);return V(ce,M.get(m.id))&&z("blind",ye(m,ce),()=>void M.set(m.id,ce)),I}let Q=[];const M=new Map;p.whenLeaving(m=>M.delete(m));const Y=(m,w)=>m.flatMap(I=>{const T=S(I,w);return T===void 0?[]:[{symbol:I,since:T}]}),V=(m,w=[])=>m.some(I=>!w.some(T=>T.symbol===I.symbol&&T.since===I.since));function ae(m){if(B.prices.troubledSince!==void 0)return;const w=Y(m,ds);V(w,Q)&&B.onTrouble?.(`No price for ${w.map(I=>I.symbol).join(", ")} for ten minutes`,"Alerts and stop lines for that wait."),Q=w}function ue(m){const w=m.rules.stopLossPct!==null||m.rules.takeProfitPct!==null,I=D(m).flatMap(T=>L(m,T).positions.filter(z=>z.cost>0));return[...new Set([...m.alerts??[],...w?I:[]].map(T=>T.symbol))]}function ye(m,w){const I=u(m),T=Math.max(...w.map(z=>z.since));return{text:I.blind(w.map(z=>i(m,z.symbol)),C(m,T)),buttons:[[{text:I.b.alerts,data:"alerts"}],f(m)]}}function we(){const m=p.users().filter(w=>!w.blocked&&w.waitForCrowd&&l(w));return N(m,w=>{const I=s(w);return I?[x(w,"crowd",I.reply,I.told)]:[]})}function Se(m,w,I){const T=u(m),z=i(m,w.symbol),K=w.line==="stop"?m.rules.stopLossPct:m.rules.takeProfitPct,ce=(de,le)=>{const ve=y(`?sell=${encodeURIComponent(w.symbol)}&share=${le}${I?"&practice=1":""}`);return ve?{text:de,webApp:ve}:{text:de,data:`sell:f:${w.symbol}:${le}:${Ne(I)}`}},Z=a(m,I)+(w.line==="stop"?T.stop:T.profit)(z,w.changePct,w.cost,w.value,K);return v(w.symbol)?{text:Z,buttons:[[ce(T.b.sellAll,100),ce(T.b.sellHalf,50)],[{text:T.b.keep,data:`keep:${w.symbol}`}]]}:{text:Z+T.untraded,buttons:[f(m)]}}function me(m){const w=u(m),I=m.alerts??[],{stopLossPct:T,takeProfitPct:z}=m.rules;return{text:w.alerts(I.map(K=>w.alertLine(i(m,K.symbol),K.when,K.price)),T,z),buttons:[...Ya(I.map(K=>({text:`✕ ${w.alertShort(i(m,K.symbol),K.when,K.price)}`,data:`alert:del:${K.id}`}))),[{text:w.b.newAlert,data:"pick:alert"}],...T===null&&z===null?[]:[[{text:w.b.lines,data:"rules"}]],f(m)]}}async function Fe(m,w){const I=u(m),T=await R(w.symbol),z=i(m,w.symbol);if(T===void 0)return{text:E(m,w.symbol),buttons:[[{text:I.b.again,data:`alert:c:${w.symbol}`}],f(m)]};const K=ce=>({text:`${ce>0?"+":"−"}${Math.abs(ce)}%`,data:`alert:p:${w.symbol}:${ce}`});return{text:I.pickAlertLine(z,T),buttons:[[-20,-10,-5].map(K),[5,10,20].map(K),[{text:I.b.back,data:"pick:alert"}]],asks:{purpose:"alert",token:w}}}function A({price:m,pct:w,when:I,move:T},z){const K=I==="below"?-1:1;return m===void 0?z*(1+K*w/100):T&&m<z/2?z+K*m:m}const U=(m,w)=>m>w*ao||m<w/ao;async function c(m,w,I=!1,T=u(m).alertHead){const z=u(m),{token:K}=w,ce=i(m,K.symbol);if((m.alerts??[]).length>=li)return{text:z.tooManyAlerts,buttons:[[{text:z.b.alerts,data:"alerts"}]]};const Z=await R(K.symbol);if(Z===void 0)return{text:E(m,K.symbol),buttons:[[{text:z.b.again,data:`alert:c:${K.symbol}`}],f(m)]};const de=A(w,Z);if(!(de>0))return{text:z.noAmount,buttons:[f(m)]};const le=w.when??(de>=Z?"above":"below");if(le==="above"?Z>=de:Z<=de)return{text:z.alertPassed(ce,Z),buttons:k(m,K.symbol)};if(!I&&U(de,Z))return{text:z.alertFar(ce,de,Z),buttons:[[{text:z.b.yes,data:`alert:x:${K.symbol}:${de}`,style:"primary"},{text:z.b.no,data:`alert:c:${K.symbol}`}]]};const ve=w.price===void 0?.005:1e-9,De=m.alerts?.find(Ue=>Ue.symbol===K.symbol&&Ue.when===le&&Math.abs(Ue.price/de-1)<ve),Te=De??{id:eo(),symbol:K.symbol,when:le,price:de,from:Z,setAt:r()};return De||p.update(m.id,Ue=>Ue.alerts=[...Ue.alerts??[],Te]),{text:T+z.alertSet(z.alertLine(ce,le,Te.price),Z,(Te.price/Z-1)*100)+(w.odd?z.oddWords(w.odd):""),buttons:[[{text:z.b.alerts,data:"alerts"},{text:z.b.menu,data:"menu"}]]}}async function b(m,w){const I=await R(w.token.symbol);if(w.side==="buy"&&I!==void 0&&w.price!==void 0&&!w.when&&U(w.price,I))return{guess:{kind:"buy",token:w.token,spend:String(w.price)}};const T=await c(m,w,!1,"");return{...T,text:`${u(m).notAlone}

${T.text}`}}function k(m,w){const{b:I}=u(m);if(!v(w))return[f(m)];const T=[m,m.practice].some(z=>z?.positions.some(K=>K.symbol===w));return[[{text:I.buy,data:`buy:c:${w}`},...T?[{text:I.sell,data:`sell:c:${w}`}]:[]]]}function O(m,w,I){const T=u(m);return{text:T.alertHit(i(m,w.symbol),w.price,I,(I/w.from-1)*100)+(v(w.symbol)?"":T.untraded),buttons:k(m,w.symbol)}}function F(m,w){p.update(m.id,I=>{I.alerts=I.alerts?.filter(T=>T.id!==w),I.plans=I.plans?.filter(T=>T.id!==w)})}const te=(m,w)=>({nextAt:rs(w,P(m),r()),late:Math.floor(j()*kr)});function re(m){const w=u(m),I=m.plans??[];return{text:w.plans(I.map(T=>`${w.planLine(i(m,T.symbol),T.amount,w.when(T))}${T.practice?" 🧪":""}`)),buttons:[...I.map(T=>[{text:`✕ ${w.planShort(i(m,T.symbol),T.amount,T)}`,data:`plan:del:${T.id}`}]),[{text:w.b.newPlan,data:"pick:plan"}],f(m)]}}function ge(m,w,I,T,z){return I?T?st(m,w,Number(I),T,z):Ce(m,w,I,z):he(m,w,T,z)}function he(m,w,I,T){const z=u(m),K=un.filter(ce=>ce<=(m.rules.maxPerTrade??1/0));return{text:a(m,T)+z.pickPlanAmount(i(m,w.symbol)),buttons:[K.map(ce=>({text:`${ce} ${oe}`,data:rt(w.symbol,ce,I,Ne(T))})),[{text:z.b.back,data:"pick:plan"}]],asks:{purpose:"plan",token:w,...I&&{time:I}}}}function Ie(m,w){const I=new Date(`${Ar(P(m),r())}T00:00:00Z`);return{every:w,hour:9,minute:0,...w==="week"?{weekday:I.getUTCDay()}:w==="month"?{monthday:Math.min(28,I.getUTCDate())}:{}}}function Ce(m,w,I,T){const z=u(m),K=ce=>{const Z=Ie(m,ce),de=z.when(Z);return[{text:de[0].toUpperCase()+de.slice(1),data:rt(w.symbol,I,Z,Ne(T))}]};return{text:a(m,T)+z.pickPlanEvery(i(m,w.symbol),Number(I)),buttons:[K("day"),K("week"),K("month"),[{text:z.b.back,data:rt(w.symbol,void 0,void 0,Ne(T))}]],asks:{purpose:"plan",token:w,spend:I}}}function st(m,w,I,T,z){const K=u(m);if(!(I>0))return{text:K.noAmount,buttons:[f(m)]};const{every:ce,hour:Z,minute:de,weekday:le,monthday:ve}=T,De=(m.plans??[]).find(Pe=>Pe.symbol===w.symbol&&Pe.amount===I&&Pe.every===ce&&Pe.hour===Z&&Pe.minute===de&&Pe.weekday===le&&Pe.monthday===ve&&Pe.practice===!0===z);if(De)return ie(m,De);if((m.plans??[]).length>=ui)return{text:K.tooManyPlans,buttons:[[{text:K.b.plans,data:"plans"}]]};const{maxPerTrade:Te}=m.rules;if(Te!==null&&I>Te){const Pe=Ft(Te,!1,!0);return{text:a(m,z)+K.noPlan+K.overTrade(Te,I),buttons:[...Pe>=1?[[{text:K.planFor(Pe),data:rt(w.symbol,Pe,T,Ne(z))}]]:[],[{text:K.b.changeLimit,data:"rules"},...f(m)]]}}const Ue={id:eo(),symbol:w.symbol,amount:I,every:ce,hour:Z,minute:de,weekday:le,monthday:ve,...te(m,T),...z?{practice:z}:{}};return p.update(m.id,Pe=>Pe.plans=[...Pe.plans??[],Ue]),ie(m,Ue)}function ie(m,w){const I=u(m),T=d(m);return{text:a(m,w.practice===!0)+I.planSet(I.planLine(i(m,w.symbol),w.amount,I.when(w)),C(m,w.nextAt),T&&za(w.nextAt,T,h(m)),T||!y("")?"":I.countInUtc),buttons:[[{text:I.b.plans,data:"plans"},{text:I.b.menu,data:"menu"}]]}}function Le(m,w){const I=u(m);return{text:a(m,w.practice===!0)+I.planMissed(I.planLine(i(m,w.symbol),w.amount,I.when(w)),C(m,w.nextAt)),buttons:[[{text:I.b.plans,data:"plans"}]],quiet:!0}}function Qs(m,w,I){const T=u(m),z=w.practice===!0,K={text:T.b.stopPlan,data:`plan:del:${w.id}:x`};if(!v(w.symbol))return{text:a(m,z)+T.planUntraded(T.planLine(i(m,w.symbol),w.amount,T.when(w))),buttons:[[K]]};const ce=y(`?plan=${w.id}${z?"&practice=1":""}`);return{text:a(m,z)+T.planDue(i(m,w.symbol),w.amount,T.when(w),I),buttons:[[ce?{text:T.b.approveOnPhone,webApp:ce,style:"success"}:{text:T.b.buyNow,data:`plan:go:${w.id}`,style:"success"}],[{text:T.b.skip,data:`plan:skip:${w.id}`},K]]}}async function Xs(m,w){const I=u(m),T=m.plans?.find(Z=>Z.id===w),z=v(T?.symbol);if(!T||!z||!(T.practice?m.practice:l(m)))return{reply:$(m,T?.symbol)};const K=T.order===void 0?void 0:p.order(T.order);if(K&&K.createdAt>=(T.askedAt??0)){if(K.status==="pending"&&r()<=K.expiresAt)return{order:K,reply:t(m,K)};if(n(K))return{reply:{text:I.planGoing,buttons:[f(m)]}};const Z={text:I.b.onceMore,data:`buy:a:${T.symbol}:${T.amount}:${Ne(T.practice===!0)}`};if(K.status==="filled")return{reply:{text:a(m,T.practice===!0)+I.planDone(C(m,K.createdAt)),buttons:[[Z],f(m)]}}}const ce=await o(m,z,T.amount,T.practice===!0);return ce.order&&p.update(m.id,()=>T.order=ce.order.id),ce}const Yt=new Map;function Zs(m,w=""){const I=`${m.id}:${w}`,T=Yt.get(I)??Xs(m,w).finally(()=>Yt.delete(I));return Yt.set(I,T),T}return{tick:g,moments:we,alerts:me,pickAlertLine:Fe,setAlert:c,instead:b,drop:F,plans:re,planNext:ge,offerPlan:Zs}}const en=10*6e4,ro=864e5,mi=10;function fi(e){const{words:t,known:n}=Ct(e);return e.length<=300&&!/\S{31}/.test(e)&&n<t*.8}class bi{desk;choose;menus;orders;look;standing;phone;chain;asked;pieces;unread;helper;constructor(t){this.desk=Yr(t),this.helper={one:new so(15,ro,this.desk.clock),all:new so(500,ro,this.desk.clock)},this.asked=new Jt(en,this.desk.clock),this.pieces=new Jt(en,this.desk.clock),this.unread=new Jt(en,this.desk.clock),t.store.whenLeaving(o=>[this.asked,this.pieces,this.unread].forEach(s=>s.drop(o))),this.choose=ei(this.desk),this.menus=ri(this.desk,this.choose),this.look=si(this.desk),this.orders=Jr(this.desk,this.look.ahead),this.standing=pi(this.desk,this.orders,this.look.betterMoment);const n=Ur(this.desk);this.phone=ci(this.desk,this.orders,n),this.chain=Fr(this.desk,this.orders,n)}hasAccount=t=>this.desk.hasAccount(t);practising=t=>this.desk.practising(t);see(t,n,o=""){const s=this.desk.store.meet(t);(!s.lang||s.blocked)&&this.desk.store.update(t,a=>{a.lang??=$r(n),a.blocked=void 0}),this.setZone(t,o)}setZone(t,n){const o=this.desk.store.user(t);n.length>60||o.tz===n||!xr(n)||this.desk.store.update(t,s=>{s.tz=n;const a=this.desk.clock();for(const r of s.plans??[])r.nextAt>a&&(r.nextAt=rs(r,n,a))})}setLang(t,n){this.menus.setLang(t,n)}async onStart(t,n=""){const o=this.desk.store.meet(t);return this.asking(o,[n==="practice"&&!this.desk.practising(o)?this.menus.startPractice(o):this.home(o)])}async onText(t,n,o=0){const s=this.desk.store.meet(t),a=Qa(n);if(a)return this.asking(s,[this.menus.secretSeen(s,a)]);const r=Gn(this.desk.chain,n,this.questionTo(s)),i=this.inPieces(s.id,n,r,o);return i?this.asking(s,[this.menus.secretSeen(s,"words",i)]):this.asking(s,await this.askHelper(s,n,r)??await this.answer(s,n,r))}inPieces(t,n,o,s){const{words:a,known:r}=Ct(n);if(r<a&&this.pieces.drop(t),r<a||a===0)return;const i=o.kind==="unknown",l=this.pieces.of(t)??{words:0,messages:[]},d=l.words+(i?a:0),h=i&&d>=mi;return this.pieces.note(t,{words:d,messages:h?[]:[...l.messages,s]}),h?l.messages:void 0}home=t=>this.desk.ready(t)?this.menus.menu(t):this.menus.welcome(t);asking(t,n){const o=n.at(-1)?.asks;return o?this.asked.note(t.id,{question:o,practice:this.desk.practising(t)}):this.asked.drop(t.id),n}questionTo(t){const n=this.asked.of(t.id);return n?.practice===this.desk.practising(t)?n.question:void 0}async askHelper(t,n,o){const{understand:s}=this.desk.o;if(!(o.kind==="unknown"&&(o.reason==="unclear"||o.reason==="no-token"))||!s||t.askClaude===!1||!this.desk.ready(t)||!fi(n))return;if(!t.askClaude)return this.unread.note(t.id,n),[this.menus.offerClaude(t,(await this.answer(t,n,o))[0])];if(!this.helper.one.take(t.id)||!this.helper.all.take("all"))return;const r=await s(n).catch(()=>null);if(r?.kind==="buy"||r?.kind==="sell")return[this.choose.confirm(t,r,[],!0)];const i=this.desk.words(t);return(await this.answer(t,n,r??o)).map(l=>({...l,text:l.text+(r?i.readByClaude:i.claudeToo)}))}async setClaude(t,n){const o=n==="now"?this.unread.of(t.id):void 0;if(this.unread.drop(t.id),this.desk.store.update(t.id,a=>a.askClaude=n!=="off"),!o)return this.menus.claudeSet(t,n);const s=Gn(this.desk.chain,o);return(await this.askHelper(t,o,s)??await this.answer(t,o,s))[0]}async answer(t,n,o){const s=this.desk.words(t);switch(o.kind){case"menu":return[this.home(t)];case"thanks":return[{text:s.thanks}];case"help":return[this.menus.help(t)];case"tokens":return[this.choose.list(t)];case"practice":return[this.menus.startPractice(t)];case"forget":return[this.menus.askForget(t)];case"language":return[this.menus.changeLang(t,/한국어|한글|korean/i.test(n)?"ko":/english|영어/i.test(n)?"en":void 0)];case"unknown":{const{words:a,known:r}=Ct(n);if(o.reason==="unclear"&&a>=3&&r===a)return[this.menus.maybeWords(t)];break}}if(!this.desk.ready(t))return[this.menus.welcome(t,s.noAccount)];switch(o.kind){case"buy":case"sell":case"plan":return[await this.next(t,{...o,purpose:o.kind})];case"pick":return[await this.next(t,o)];case"unsure":return[this.choose.confirm(t,o.guess,o.odd)];case"alert":return[await this.standing.setAlert(t,o)];case"when":{const a=await this.standing.instead(t,o);return["guess"in a?this.choose.confirm(t,a.guess,o.odd??[]):a]}case"cancel":return this.orders.cancelOpen(t,o.token?.symbol);case"leave":return[this.desk.practising(t)&&this.desk.mode==="live"?this.menus.leavePractice(t):this.menus.menu(t)];case"balance":return[await this.menus.balance(t)];case"eye":return[this.look.eye(t)];case"deposit":return[this.menus.deposit(t)];case"withdraw":return[this.menus.withdraw(t)];case"rules":return[this.menus.settings(t)];case"alerts":return[this.standing.alerts(t)];case"plans":return[this.standing.plans(t)];case"unknown":return[this.menus.unknown(t,o.reason,o.word)]}}async next(t,n,o=this.desk.practising(t)){const{purpose:s,token:a,spend:r,fraction:i}=n;switch(s){case"buy":return a?r?(await this.orders.makeBuy(t,a,Number(r),o)).reply:this.choose.pickAmount(t,a):this.choose.pickCoin(t,{...n,purpose:s});case"sell":{const l=this.desk.money(t,o).positions,d=a??(i&&l.length===1?this.desk.tokenOf(l[0].symbol):void 0);return d?i?(await this.orders.makeSell(t,d,i,o)).reply:this.choose.pickShare(t,d):this.choose.pickHolding(t,i)}case"alert":return a?this.standing.pickAlertLine(t,a):this.choose.pickCoin(t,{...n,purpose:s});case"plan":return a?this.standing.planNext(t,a,r,n.time,o):this.choose.pickCoin(t,{...n,purpose:s})}}async onButton(t,n){const o=this.desk.store.meet(t),s=n.startsWith(We),a=await this.press(o,s?n.slice(We.length):n);return this.asking(o,[{...a,...!s&&{edit:!0}}])}async press(t,n){const o=this.desk.words(t),[s,a,r,i,l,d]=n.split(":");switch(s){case"menu":return this.desk.ready(t)?this.menus.menu(t):this.menus.welcome(t);case"lang":return this.menus.changeLang(t,a==="ko"||a==="en"?a:void 0);case"practice":return a==="off"?this.menus.leavePractice(t):a==="top"?this.menus.addPretendMoney(t):this.menus.startPractice(t);case"help":return this.menus.help(t);case"tokens":return this.choose.list(t);case"forget":return a==="yes"?this.menus.forget(t):this.menus.askForget(t);case"claude":if(this.desk.o.understand)return this.setClaude(t,a);break;case"wasme":return this.menus.wasMe(t);case"notme":return this.menus.notMe(t)}if(!this.desk.ready(t))return this.menus.welcome(t,o.noAccount);const h=this.desk.tokenOf(r),$=Number(i)>0?i:void 0,C=L=>L==="p"&&t.practice?!0:L==="r"&&this.desk.hasAccount(t)?!1:void 0;switch(s){case"more":return this.menus.more(t);case"bal":return this.menus.balance(t);case"eye":return this.look.eye(t);case"wait":return this.waitForCrowd(t.id,a);case"unwait":return this.look.stopWaiting(t);case"search":return this.look.searched(t);case"dep":return this.menus.deposit(t);case"wd":return this.menus.withdraw(t);case"pick":if(a==="buy"||a==="alert"||a==="plan")return this.choose.pickCoin(t,{purpose:a,shelf:r,spend:$,time:no(l)});break;case"buy":{const L=C(l);if(!a||a==="c"&&h)return this.next(t,{purpose:"buy",token:h});if(a==="a"&&h&&$&&L!==void 0)return this.next(t,{purpose:"buy",token:h,spend:$},L);break}case"sell":{const L=C(l);if(!a||a==="c"&&h)return this.next(t,{purpose:"sell",token:h});if(a==="f"&&h&&Number($)<=100&&L!==void 0)return this.next(t,{purpose:"sell",token:h,fraction:Number($)/100},L);break}case"drop":return{text:o.cancelled,buttons:[[{text:o.b.menu,data:"menu"}]]};case"keep":{const L=this.desk.tokenOf(a);if(L)return{text:o.kept(this.desk.coin(t,L.symbol)),buttons:[this.desk.toMenu(t)]};break}case"alerts":return this.standing.alerts(t);case"alert":if(a==="c"&&h)return this.next(t,{purpose:"alert",token:h});if(a==="p"&&h&&Number(i))return this.standing.setAlert(t,{token:h,pct:Math.abs(Number(i)),when:Number(i)>0?"above":"below"});if(a==="x"&&h&&$)return this.standing.setAlert(t,{token:h,price:Number($)},!0);if(a==="del")return this.standing.drop(t,r),this.standing.alerts(t);break;case"plans":return this.standing.plans(t);case"plan":if(a==="s"&&h){const L=C(d);if(L!==void 0)return this.next(t,{purpose:"plan",token:h,spend:$,time:no(l)},L)}if(a==="go")return(await this.standing.offerPlan(t,r)).reply;if(a==="skip")return{text:o.planSkipped,buttons:[this.desk.toMenu(t)]};if(a==="del")return this.standing.drop(t,r),i?{text:o.planStopped,buttons:[this.desk.toMenu(t)]}:this.standing.plans(t);break;case"rules":return this.menus.settings(t);case"rule":return this.menus.ruleChoices(t,a);case"set":if(this.menus.setRule(t,a,r==="off"?null:Number(r)))return this.menus.settings(t,o.ruleSet);break;case"cover":return this.menus.setCover(t,a!=="off"),this.menus.settings(t,o.ruleSet);case"ok":return(await this.orders.approvePractice(t.id,a)).reply;case"no":return this.orders.cancel(t,a);case"less":return(await this.orders.sellLess(t,a)).reply}return this.desk.leadsNowhere(t,r)}practice(t,n){const o=this.desk.store.user(t);n==="off"?this.menus.leavePractice(o):n==="top"?this.menus.addPretendMoney(o):this.menus.startPractice(o)}async offer(t,n){const o=this.desk.store.user(t);return(n.practice===!0?!o.practice:!this.desk.hasAccount(o))?{reply:{text:this.desk.words(o).noAccount}}:n.plan?this.standing.offerPlan(o,n.plan):n.less?this.orders.sellLess(o,n.less):this.orders.offerSale(o,n)}waitForCrowd(t,n){const o=this.desk.store.user(t);return n&&this.orders.cancel(o,n),this.look.waitForCrowd(o)}stopWatching=t=>this.menus.stopWatching(this.desk.store.user(t));dropPlanned=(t,n)=>this.standing.drop(this.desk.store.user(t),n);setRule=(t,n,o)=>this.menus.setRule(this.desk.store.user(t),n,o);setCover=(t,n)=>this.menus.setCover(this.desk.store.user(t),n);openOrder=(t,n)=>this.orders.openOrder(t,n);approvePractice=(t,n)=>this.orders.approvePractice(t,n);overLimit(t,n,o){const s=this.desk.store.user(t);return o?s.practice&&this.orders.overLimit(s,n,!0):this.orders.overLimit(s,n,!1)}practiceTrade=(t,n,o,s)=>this.orders.practiceTrade(t,n,o,s);practiceSend=(t,n,o,s)=>this.orders.practiceSend(t,n,o,s);onAccount=(t,n,o)=>this.phone.onAccount(t,n,o);isWatched=(t,n)=>this.phone.isWatched(t,n);takeOrder=(t,n,o)=>this.phone.takeOrder(t,n,o);giveBack=(t,n,o)=>this.phone.giveBack(t,n,o);onOrder=(t,n,o)=>this.phone.onOrder(t,n,o);onStep=(t,n)=>this.phone.onStep(t,n);search=t=>this.look.search(this.desk.store.user(t));coins=()=>ua(this.desk.chain);marks=()=>this.desk.o.crowd?.marks??[];onBalances=(t,n,o)=>this.chain.onBalances(t,n,o);onDepositWaiting=(t,n)=>this.chain.onDepositWaiting(t,n);lacks=(t,n)=>this.chain.lacks(t,n);tick=()=>this.standing.tick();moments=()=>this.standing.moments();totals(){const t=this.desk.store.users();return{accounts:t.filter(this.desk.hasAccount).length,trades:this.desk.store.counted("trades"),practising:t.filter(n=>n.practice).length,practiceTrades:this.desk.store.counted("practiceTrades")}}}const tn=5*6e4,io=e=>Number.isFinite(e)?e:void 0,co=1.5,lo=(e,t)=>e>t*co||t>e*co;class yi{constructor(t,n=(a,r)=>fetch(a,r),o=2e4,s=Date.now){this.chain=t,this.fetchFn=n,this.maxAgeMs=o,this.now=s}cache=new Map;doubted=new Map;readAt=-1/0;troubledSince;gaps=new Map;reading;async prices(t){return Object.fromEntries(Object.entries(await this.market(t)).map(([n,o])=>[n,o.price]))}noneSince(t){return this.gaps.get(t)}age(t){return Math.abs(this.now()-t)}async market(t){t.length&&this.age(this.readAt)>this.maxAgeMs&&await(this.reading??=this.readAll().finally(()=>this.reading=void 0));const n={};for(const o of t){const s=this.cache.get(o);s&&this.age(s.at)<=tn&&(n[o]={price:s.price,day:s.day,hour:s.hour})}return n}async readAll(){const t=Array.from({length:Math.ceil(this.chain.tokens.length/30)},(s,a)=>this.chain.tokens.slice(a*30,a*30+30)),n=await Promise.all(t.map(s=>this.read(s).catch(()=>{}))),o=this.now();n.every(s=>s!==void 0)&&n.some(Boolean)?(this.readAt=o,this.troubledSince=void 0):this.troubledSince??=o;for(const{symbol:s}of this.chain.tokens){const a=this.cache.get(s)?.at;a!==void 0&&this.age(a)<=tn?this.gaps.delete(s):this.gaps.has(s)||this.gaps.set(s,a??o)}}async read(t){const n=await Io(8e3,async a=>{const r=await this.fetchFn(`https://api.dexscreener.com/tokens/v1/bsc/${t.map(i=>i.address).join(",")}`,{signal:a});return r.ok?await r.json():void 0});if(!Array.isArray(n))return;const o=new Map;for(const a of n){const r=String(a?.baseToken?.address).toLowerCase(),i=Number(a?.priceUsd),l=Number(a?.liquidity?.usd)||0;i>0&&i<1/0&&l>=(o.get(r)?.liquidity??0)&&o.set(r,{price:i,liquidity:l,day:io(a?.priceChange?.h24),hour:io(a?.priceChange?.h1)})}const s=t.flatMap(a=>{const r=o.get(a.address.toLowerCase());return r?[{symbol:a.symbol,m:r}]:[]});for(const{symbol:a,m:r}of s)this.believes(a,r.price)&&this.cache.set(a,{price:r.price,day:r.day,hour:r.hour,at:this.now()});return s.length}believes(t,n){const o=this.cache.get(t),s=this.doubted.get(t);return o!==void 0&&this.age(o.at)<=tn&&lo(n,o.price)&&(s===void 0||lo(n,s))?(this.doubted.set(t,n),!1):(this.doubted.delete(t),!0)}}const wi={USDT:1,USDC:1,USD1:1,USDe:1,WBNB:880,ETH:3900,XAN:.031,XAUM:4180,LINK:21.4,UNI:9.8,AAVE:265,WLFI:.19,PEPE:94e-7,FLOKI:71e-6,BABYDOGE:12e-10,CHEEMS:11e-7,$BANANA:.0062,MUBARAK:.027,TUT:.019,BROCCOLI:.024,哈基米:.0432,龙虾:.0118,币安人生:.152,QQQB:612,SPCXB:418,SPYB:688,CRCLB:121,MUB:141,TSLAB:402,NVDAB:188,SNDKB:96,MSTRB:334,GMEB:27.6,AAPLB:266,BNCB:14.2};class gi{table;constructor(t=wi){this.table={...t}}set(t,n){this.table[t]=n}async prices(t){const n={};for(const o of t)this.table[o]!==void 0&&(n[o]=this.table[o]);return n}}const $i={success:"go",primary:"next",danger:"alarm",plain:""},ki=/(<blockquote(?: expandable)?>[\s\S]*?<\/blockquote>)/,vi=/(<\/?(?:b|i|tg-spoiler)>|<\/?tg-time[^>]*>|<code>[\s\S]*?<\/code>)/,bn=e=>e.replace(/^<[^>]*>|<\/[^>]*>$/g,""),nn=(e,t)=>xn(e).replace(/&(?!(?:amp|lt|gt|#\d+);)/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/█+/g,n=>Wt(t.hidden,n.length*.62));function yt(e,t,n){const o=s=>{if(s==="<tg-spoiler>")return`<button type="button" class="veil" aria-label="${q(t.covered)}"><span>`;if(s==="</tg-spoiler>")return"</span></button>";if(/^<\/?tg-time/.test(s))return"";if(/^<\/?[bi]>$/.test(s))return s;if(!s.startsWith("<code>"))return nn(s,t);const a=bn(s);return n?`<button type="button" class="say" data-say="${q(ta(a))}">${nn(a,t)}</button>`:`<code>${nn(a,t)}</code>`};return e.split(vi).map(o).join("")}const xi=(e,t)=>`<div class="paper s draw">${e.split(`
`).map(n=>n.split(/ {2,}|: /)).map(([n,...o])=>Ge(yt(n,t,!1),yt(o.join(" "),t,!1))).join("")}</div>`;function Ai(e,t){const[n,...o]=e.split(`
`);return`<details class="fold"><summary><span class="t">${yt(n,t,!1)}</span></summary><span class="t">${yt(o.join(`
`),t,!1)}</span></details>`}const gs=(e,t,n=!1)=>e.split(ki).map(o=>{if(o.startsWith("<blockquote>"))return xi(bn(o),t);if(o.startsWith("<blockquote"))return Ai(bn(o),t);const s=o.replace(/^\n+|\n+$/g,"");return s.trim()?`<span class="t">${yt(s,t,n)}</span>`:""}).join("");function $s(e){const t=e.contains(document.activeElement);e.querySelectorAll(".veil").forEach((n,o)=>{const s=document.createElement("span");s.className="seen",s.append(...n.firstElementChild.childNodes),n.replaceWith(s),!(o||!t)&&(s.tabIndex=-1,s.focus({preventScroll:!0}))})}const Si={title:"AnomaEASY: everyone sees the trade, not who made it",about:"A Telegram bot that trades on BNB Chain inside AnomaPay, a private payment system. The public record shows what was traded, how much and when, never who did it. Try the real bot on this page with pretend money.",otherLang:"한국어",langLabel:"Change language",menu:"Menu",nav:{seen:"What others see",hidden:"How well hidden",limits:"What it cannot hide"},source:"Source code",wallet:{have:"Your wallet is in this browser.",open:"Open it"},paper:{cap:"BNB Chain public record",anyone:"anyone can read",time:"Time",paid:"Paid",got:"Got",trader:"Trader",hidden:"hidden",covered:"Covered. Press to see it."},eyes:{mine:"You see",others:"Others see"},key:{mine:"Only you can spend it",naked:"What other bots show",glass:"How well hidden? It tells you"},film:{name:"The film about AnomaEASY",close:"Close",subtitles:{en:"English",ko:"Korean"}},hero:{one:"Everyone sees the trade.",two:["Not ","who"," made it."],sub:'A Telegram bot for memecoins, stock tokens and coins on BNB Chain. It trades inside <a href="https://anomapay.app/" rel="noopener" target="_blank">AnomaPay</a>, a private payment system, so your wallet address is on none of your trades.',telegram:"Open in Telegram",app:"Open the app",film:"Film",length:"2:19",bar:{telegram:'Open<span class="more"> in Telegram</span>',app:'Open<span class="more"> the app</span>',back:"Try it"},soon:"The bot is not live on Telegram yet. The same bot runs in the chat on this page.",out:"This is what the public record says",outYours:"You just traded. With real money, the public record would say this",outNote:"An ordinary bot writes your wallet address where this one covers it.",found:"See what a stranger finds",example:"example",now:"just now",own:"Not on the public record",shut:"Strangers see nothing of this",real:"This is the bot’s real code, running inside this page."},chat:{label:"Try the bot",prices:{none:"pretend money",live:"live prices, pretend money",made:"example prices, pretend money"},madeUp:"The price source does not answer right now, so this page uses example prices.",again:"Start over",placeholder:"Type to the bot",send:"Send",typing:"The bot is typing",failed:"Something went wrong here. Please try that again.",first:["buy 10 PEPE","buy 25 Tesla","alert BNB +5%"],guide:{order:"Try it: press “buy 10 PEPE”",approve:"Now press “Approve”",need:"Something has to be bought before it can fall: press “Approve”",others:"Done. Press “Others see” at the top",fall:"Now make the price fall: the bot speaks first",look:"See what a stranger finds about this"},traded:["what others see","balance"],fallen:["what others see","buy 5 BNB every day at 9","limits"],fall:(e,t)=>`Make ${e} fall ${t}%`,fell:(e,t)=>`You made ${e} fall ${t}%, on this page only`},look:{head:"Now look yourself up",sub:"Anyone can look up any address on BNB Chain: no login, no permission, and you never find out who did. Try it with yours.",label:"Your wallet address",placeholder:"Your wallet address, 0x…",go:"Look it up",told:"When you press, a public server run by Alchemy gets this address and your IP address. It would be no different on any other site. This page keeps nothing.",odd:{words:"These look like the secret words of a wallet. Never paste them into a website. Nothing was sent, and the field is empty again.",key:"This is as long as a private key, or as the number of a transaction. Never paste a key into a website. Nothing was sent, and the field is empty again. An address is shorter: 0x and 40 characters.",nothing:"Paste an address first: 0x and 40 characters.",length:e=>`An address has 40 characters after 0x. This one has ${e}.`,name:"This page does not know names. Paste the address itself: 0x and 40 characters.",anomapay:"This is an AnomaPay address. It stands nowhere in the public record, so there is nothing to look up.",else:"This is not an address on BNB Chain. One of those is 0x and 40 characters."},example:{title:"An example",text:e=>`This is made up. ${e} and your own trade stands here.`,link:"Buy 10 PEPE in the chat"},own:{title:"Your practice trades",text:"You just made them in the chat above. With real money, this is what others would find."},found:{text:(e,t,n)=>`${[e&&`In use since ${e}.`,t&&(t==="1"?"It has sent one transaction.":t!=="0"&&`It has sent ${t} transactions.`)].filter(Boolean).join(" ")} This was read from BNB Chain just now. ${n}`.trim(),present:e=>`The server that knows the past does not answer right now, so this is only what lies there today. ${e}`,link:"See all of it on BscScan"},never:{title:"Nothing there yet",text:e=>`${e} has never been used on BNB Chain. Below is the example again.`},silent:{title:"No answer right now",text:e=>`No public server answers at the moment. The address can be seen by everyone all the same: ${e}. Below is the example again.`,link:"look on BscScan"},pot:{link:"No address at hand? Look up AnomaPay’s own.",title:"AnomaPay’s own address",text:(e,t)=>`The money of everybody who uses AnomaPay on BNB Chain lies at ${e}. This was read just now. ${t}`,whose:["Who owns how much now","Who made which trade"],openNote:"Everyone sees the sum, and every payment in and out.",note:"If you put money in, it lies there too, among all the rest. The public record does not say who owns which part of it."},anyone:"What anyone finds there",nowhere:"What is not written there",ordinary:"With an ordinary trading bot",here:"With AnomaEASY",in:"Money in",trades:"Trades",did:"Trades and payments",holds:"Holds now",result:"Profit or loss",worth:"Worth",into:(e="")=>`${e} into AnomaPay`.trim(),gone:e=>`${e} sent`,atLeast:e=>`at least ${e}`,more:e=>`and ${e} more`,none:"none found",ordinaryNote:"Whoever finds this address sees all of it, forever, and can copy each trade as it happens.",hereNote:"They see that money went into AnomaPay. The trades after that do not carry this address.",sameNote:"Had this been done inside AnomaPay, they would see that money went in. The trades after that would not carry this address.",copy:'Copying is automatic by now. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode’s public guide</a> builds a BNB Chain bot that repeats the purchases of any wallet you point it at.'},hide:{head:"How well hidden?<br>The bot tells you.",sub:"How well you are hidden varies. If you put money in and trade a minute later, a stranger can guess that it was you. Wait, and other users come in between, which makes it harder.",put:"You put in 100 USDT and trade",later:"later",amounts:["10 USDT","All of it"],waits:["1 minute","10 minutes","1 hour","6 hours","1 day","3 days","1 week"],wait:"How long you wait",amount:"How much you trade",ask:"Could a stranger tell that it was you?",meter:"How well hidden",dots:(e,t)=>e?e===1?"The lime one is you. The other one is a deposit or payment by another user.":`The lime one is you. The others are deposits, payments and trades by other users.${t>1?` Each dot stands for ${t} of them.`:""}`:"Hardly anybody else uses AnomaPay in that time.",find:"Which one is you?",counted:(e,t)=>`Counted on BNB Chain just now: ${e} hidden records from the last 24 hours, ${t} from the last 7 days. One deposit, payment or trade leaves about two.`,older:(e,t)=>`Counted on BNB Chain on December 22, 2026: ${e} hidden records from 24 hours, ${t} from 7 days. One deposit, payment or trade leaves about two.`,rule:"This is the same rule the bot uses. It is a rule of thumb and can be wrong: it counts records, not people."},steps:{head:"From Start to your first trade",sub:"Five taps to a first trade with pretend money. With real money you also write down 24 words and put in USDT.",list:[["Open an account","One tap. Nobody asks for a name or an email. The key that moves money is made on your phone and stays there."],["Put in a little USDT","Send it to your own deposit address. The bot tells you when it is there, and one tap moves it in. The first time you also need about a cent of BNB."],["Order in the chat, approve in the app","Type “buy 10 PEPE”. The app shows what it costs and what others will see. Money moves only when you press “Approve”."],["Check what others see","About a minute later the trade is done. One switch shows your account the way others see it."]],alt:["The first screen of the app, with the button that opens an account","The deposit address as a QR code and as text, with the button that copies it","The end of the approval screen: what others will see, and the button that moves the money","The account as others see it, covered with black glass, and next to it what an ordinary bot would show"]},who:{head:"The bot can look.<br>Only your phone can pay.",sub:"The bot’s server keeps view-only keys, so it can see your balance and warn you in time. The key that moves money is created on your phone and never leaves it.",cols:["What you have","What you trade","Who you are","Can spend it"],sees:"What each one sees",rows:[["You","Everything.","all of it","all of it","only you know","Yes, by approving"],["The bot’s server","What you have and trade, and your Telegram account.","sees it, to warn you in time","sees it","your Telegram account","No"],["Telegram","What the chat says, and your account.","only what the chat says","only what the chat says","your Telegram account","Not from its servers"],["AnomaPay’s servers","Each trade with its amounts, your deposit address and your IP address. No name.","can add it up from your trades","see it, to hide who did it","no name, but your deposit address and IP address","No"],["Public servers the app asks","Your IP address, and one of them your deposit address, too. Not which trades are yours.","only what waits at your deposit address","the trade, not whose it is","your IP address, and one of them your deposit address","No"],["Everyone else","The trades, not whose they are.","#","the trade, not whose it is","#","No"]],prove:"Do not take our word for it",proveSub:"On every change to the code, a test opens an account the way a phone does, takes everything the bot’s server has and tries to pay with it. It cannot.",proof:{test:"The test",runs:"Every run of it"},cases:{head:"What happens to bots that can pay",list:[["$3 million",'drained from 11 users of <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a>, September 2024'],["$953,000",'drained from 48 wallets of <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> users, October 2026']],end:"If a bot can send your money, so can whoever breaks into it. Both promised to pay it back."}},first:{head:"It speaks first.<br>It never trades alone.",sub:"Nobody can watch a hidden balance from outside, so apps that keep an eye on a wallet are blind here. This bot has a key that only looks. It warns you, and waits for your answer.",fall:(e,t)=>`Make ${e} fall ${t}% in the chat`,chat:"Back to the chat",note:"Three of its real messages on a locked phone, with example numbers. What tells of your coins comes covered. Tap to see it.",now:"now",yesterday:e=>`yesterday, ${e}`,shelf:e=>`${e} things to trade`,shelfSub:"All paid in USDT, all inside AnomaPay. Tap one to try it in the chat.",all:e=>`Show all ${e}`,memes:"Memecoins",stocks:"Stock tokens",coins:"Coins and gold"},limits:{head:"What it cannot hide",sub:"Better to hear it here than to find out later.",list:[["The trade itself","What was swapped, how much and when is in the public record. Only your address is missing."],["Money going in and out","Your deposit address and the address you send to are ordinary ones. Everyone can see them, and the amounts."],["A small crowd","AnomaPay on BNB Chain is young. # The smaller the crowd, the easier a guess. That is why the bot counts it for you."],["AnomaPay’s own servers","They do the work that hides you. So they see each trade with its amounts, and can add up what you have. They get no name, and no key that moves money."],["The bot’s server","Someone who breaks in could read your balance, but not pay with what is there. They could show you a changed app the next time you open it in Telegram, and that one could take your money."],["Telegram","It could read your orders and the bot’s answers. Its app on your phone also keeps your key, so you trust it the way you trust the phone. The app works without Telegram, too, but then nobody warns you."]],few:e=>`In the last 7 days other users made about ${e} deposits, payments and trades there.`,fewThen:e=>`In the 7 days up to December 22, 2026, other users made about ${e} deposits, payments and trades there.`},ask:{head:"Questions",else:"Ask something else on GitHub",list:[["What is AnomaPay?",'<a href="https://anomapay.app/" rel="noopener" target="_blank">A private payment system</a> by Anoma. You put money in from an ordinary address. What you do inside is written to the public record without saying who did it.'],["AnomaPay has an app of its own. What does this bot add?",'You can trade privately in their app, too. This bot tells you before and after each trade how well you are hidden. It watches prices and your scheduled buys, and speaks first. An order is one line of chat. Anoma describes its own Telegram bot as <a href="https://anoma.net/blog/anomapay-v1-is-live" rel="noopener" target="_blank">a way to pay your Telegram contacts and to manage what you have</a>.'],["Did Anoma or Binance make this?","No. AnomaEASY is an independent, open-source project. It uses AnomaPay’s public servers and Anoma’s open-source toolkit."],["What does it cost?","The bot takes nothing. AnomaPay charges a fee for carrying out a trade. It was about 0.03 USDT when we traded for real. The price can also be a little worse than the market’s. The app shows both before you approve."],["How long does a trade take?","About a minute. That is how long AnomaPay needs to hide who did it, so this is not a tool for being first. You can close the app, and the bot tells you when it is done."],["Are the stock tokens real shares?","No. Each is a token made to follow the share price, not the share itself."],["What if I lose my phone?","Your 24 words bring everything back on a new one. Without the words nobody can do that: not the bot, and not us."],["What if the bot disappears?","Your money is in AnomaPay, not with the bot. The app works without it in any browser, and all of the code is public."],["What if AnomaPay stops?",'Then nobody can trade or take money out until it runs again, here or in any other app. In November 2026 AnomaPay <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">froze accounts for a time</a>, to protect the money in them while a fault was being repaired. Put in only what you can wait for.'],["Where does it work?","Wherever AnomaPay serves. It does not serve the United States, for example. Practice works everywhere."],["Should I use a lot of money?","No. This is new and nobody has audited it. A real deposit and a real trade have gone through, with very little money. Start like that."]]},end:{head:"Let them look.",sub:"The trade is there for everyone. Who made it is not.",unofficial:"Unofficial and open source, not made by Anoma, AnomaPay, Binance or Telegram. It takes no fee itself; AnomaPay does. For adults (18+) and personal use.",entry:"An entry to the BNB Chain Privacy Hackathon, AnomaPay track.",licence:"MIT licence"}},Ti={title:"AnomaEASY: 거래는 보여도, 누군지는 안 보입니다",about:"거래한 사람을 가려 주는 결제 시스템 AnomaPay 안에서 거래하는 BNB Chain 텔레그램 봇입니다. 공개 기록에는 무엇을 얼마나 언제 거래했는지가 남고, 누가 했는지는 남지 않습니다. 이 페이지에서 가짜 돈으로 진짜 봇을 써 보세요.",otherLang:"English",langLabel:"언어 바꾸기",menu:"메뉴",nav:{seen:"남이 보는 것",hidden:"얼마나 잘 숨었나",limits:"숨겨 주지 못하는 것"},source:"소스 코드",wallet:{have:"이 브라우저에 내 지갑이 있습니다.",open:"지갑 열기"},paper:{cap:"BNB Chain 공개 기록",anyone:"누구나 봄",time:"시각",paid:"낸 것",got:"받은 것",trader:"거래한 사람",hidden:"가려짐",covered:"가려짐. 누르면 보입니다."},eyes:{mine:"내가 보는 것",others:"남이 보는 것"},key:{mine:"돈은 나만 씁니다",naked:"보통 봇은 다 보입니다",glass:"얼마나 숨었는지 말해 줍니다"},film:{name:"AnomaEASY 소개 영상",close:"닫기",subtitles:{en:"영어",ko:"한국어"}},hero:{one:"거래는 보여도,",two:["","누군지","는 안 보입니다."],sub:'BNB Chain의 밈코인, 주식 토큰, 코인을 사고파는 텔레그램 봇입니다. 거래한 사람을 가려 주는 결제 시스템 <a href="https://anomapay.app/" rel="noopener" target="_blank">AnomaPay</a> 안에서 거래해서, 어느 거래에도 내 지갑 주소가 남지 않습니다.',telegram:"텔레그램에서 열기",app:"앱 열기",film:"영상",length:"2분 19초",bar:{telegram:'<span class="more">텔레그램에서 </span>열기',app:"앱 열기",back:"써 보기"},soon:"텔레그램 봇은 아직 열지 않았습니다. 같은 봇이 이 페이지 채팅창에서 돌고 있습니다.",out:"공개 기록에는 이렇게 남습니다",outYours:"방금 거래하셨습니다. 진짜 돈이었다면 공개 기록에 이렇게 남습니다",outNote:"보통 봇은 여기 가려진 자리에 내 지갑 주소를 적습니다.",found:"남이 무엇을 찾는지 보기",example:"예시",now:"방금",own:"이쪽은 공개 기록에 없습니다",shut:"이쪽은 남에게 보이지 않습니다",real:"진짜 봇 코드가 이 페이지 안에서 돌고 있습니다."},chat:{label:"봇 써 보기",prices:{none:"가짜 돈",live:"진짜 가격, 가짜 돈",made:"예시 가격, 가짜 돈"},madeUp:"지금 가격을 받아 오지 못해서, 이 페이지는 예시 가격을 씁니다.",again:"처음부터",placeholder:"봇에게 보내기",send:"보내기",typing:"봇이 쓰는 중",failed:"여기서 문제가 생겼습니다. 다시 한 번 해 주세요.",first:["페페 10달러 사","테슬라 25달러 사","비앤비 5% 오르면 알려줘"],guide:{order:"써 보세요. “페페 10달러 사”를 누르세요",approve:"이제 “승인”을 누르세요",need:"먼저 사야 떨어집니다. “승인”을 누르세요",others:"끝났습니다. 맨 위 “남이 보는 것”을 누르세요",fall:"이제 가격을 떨어뜨려 보세요. 봇이 먼저 말을 겁니다",look:"남이 이 거래에서 무엇을 찾는지 보세요"},traded:["남이 보는 것","잔고"],fallen:["남이 보는 것","매일 9시 비앤비 5달러 사줘","한도"],fall:(e,t)=>`${e} ${t}% 떨어뜨려 보기`,fell:(e,t)=>`${e} 가격을 ${t}% 떨어뜨렸습니다. 이 페이지에서만 그렇습니다`},look:{head:"이제 나를 찾아보세요",sub:"BNB Chain에서는 누구나 아무 주소나 찾아볼 수 있습니다. 로그인도 허락도 필요 없고, 누가 봤는지 나는 알 수 없습니다. 내 주소로 해 보세요.",label:"내 지갑 주소",placeholder:"내 지갑 주소, 0x…",go:"찾아보기",told:"누르면 Alchemy가 운영하는 공개 서버가 이 주소와 내 IP 주소를 받습니다. 다른 사이트에서 찾아봐도 마찬가지입니다. 이 페이지는 아무것도 저장하지 않습니다.",odd:{words:"지갑의 비밀 단어처럼 보입니다. 어떤 웹사이트에도 붙여 넣지 마세요. 아무 데도 보내지 않았고, 칸은 비웠습니다.",key:"지갑의 비밀 열쇠나 거래 번호와 길이가 같습니다. 열쇠는 어떤 웹사이트에도 붙여 넣지 마세요. 아무 데도 보내지 않았고, 칸은 비웠습니다. 주소는 더 짧습니다. 0x 뒤에 40자입니다.",nothing:"주소를 먼저 붙여 넣어 주세요. 0x 뒤에 40자입니다.",length:e=>`주소는 0x 뒤에 40자입니다. 지금은 ${e}자입니다.`,name:"이 페이지는 이름으로 찾지 못합니다. 주소를 그대로 붙여 넣어 주세요. 0x 뒤에 40자입니다.",anomapay:"AnomaPay 주소입니다. 공개 기록 어디에도 적히지 않으므로 찾을 것이 없습니다.",else:"BNB Chain 주소가 아닙니다. 주소는 0x 뒤에 40자입니다."},example:{title:"예시입니다",text:e=>`지어낸 거래입니다. ${e} 그 거래가 여기에 나옵니다.`,link:"채팅창에서 페페 10달러를 사 보세요"},own:{title:"방금 하신 연습 거래",text:"위 채팅창에서 하신 거래입니다. 진짜 돈이었다면 남이 이렇게 찾아냅니다."},found:{text:(e,t,n)=>`${[e&&`${e}부터 쓰인 주소입니다.`,t&&t!=="0"&&`이 주소가 직접 남긴 기록은 ${t}건입니다.`].filter(Boolean).join(" ")} 방금 BNB Chain에서 읽었습니다. ${n}`.trim(),present:e=>`지난 거래를 아는 서버가 지금 답하지 않습니다. 그래서 오늘 가진 것만 보여 드립니다. ${e}`,link:"BscScan에서 전부 보기"},never:{title:"아직 아무것도 없습니다",text:e=>`${e} 주소는 BNB Chain에서 쓰인 적이 없습니다. 아래는 다시 예시입니다.`},silent:{title:"지금은 답이 없습니다",text:e=>`공개 서버가 지금 답하지 않습니다. 그래도 이 주소는 누구나 볼 수 있습니다. ${e} 아래는 다시 예시입니다.`,link:"BscScan에서 보기"},pot:{link:"넣을 주소가 없으면 AnomaPay의 주소를 찾아보세요",title:"AnomaPay의 주소",text:(e,t)=>`BNB Chain에서 AnomaPay를 쓰는 모든 사람의 돈이 ${e} 주소에 있습니다. 방금 읽은 내용입니다. ${t}`,whose:["지금 누구 돈이 얼마인지","어느 거래를 누가 했는지"],openNote:"합계는 누구나 봅니다. 돈이 들어오고 나가는 것도 하나하나 보입니다.",note:"내가 넣은 돈도 여기에 다른 돈과 함께 있습니다. 그중 어느 만큼이 누구 것인지는 공개 기록에 적혀 있지 않습니다."},anyone:"누구나 여기서 찾아내는 것",nowhere:"여기에 적혀 있지 않은 것",ordinary:"보통 거래 봇을 썼다면",here:"AnomaEASY를 썼다면",in:"들어온 돈",trades:"거래",did:"거래와 송금",holds:"지금 가진 것",result:"손익",worth:"모두 합쳐",into:e=>e?`AnomaPay에 ${e} 넣음`:"AnomaPay에 넣음",gone:e=>`${e} 보냄`,atLeast:e=>`${e} 이상`,more:e=>`외 ${e}가지`,none:"찾은 것 없음",ordinaryNote:"이 주소를 찾은 사람은 전부를 계속 볼 수 있고, 거래할 때마다 따라 할 수 있습니다.",hereNote:"AnomaPay에 돈이 들어간 것까지는 보입니다. 그다음 거래에는 이 주소가 남지 않습니다.",sameNote:"같은 일을 AnomaPay 안에서 했다면, 돈이 들어간 것까지만 보입니다. 그다음 거래에는 이 주소가 남지 않습니다.",copy:'따라 사는 일은 이미 자동입니다. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode의 공개 안내서</a>대로 하면, 정해 둔 지갑이 사는 것을 그대로 따라 사는 BNB Chain 봇이 만들어집니다.'},hide:{head:"얼마나 잘 숨었는지도<br>봇이 말해 줍니다",sub:"얼마나 잘 숨는지는 그때그때 다릅니다. 돈을 넣고 1분 뒤에 거래하면 남이 나라고 짐작할 수 있습니다. 기다리면 그사이 다른 이용자들도 AnomaPay를 써서 짐작하기 어려워집니다.",put:"100 USDT를 넣고, 거래는",later:"뒤에",amounts:["10 USDT","전부"],waits:["1분","10분","1시간","6시간","하루","3일","일주일"],wait:"기다리는 시간",amount:"거래하는 금액",ask:"누가 했는지 남이 알 수 있을까요?",meter:"얼마나 잘 숨었나",dots:(e,t)=>e?e===1?"연두색이 나입니다. 다른 하나는 다른 이용자의 입금이나 송금입니다.":`연두색이 나입니다. 나머지는 다른 이용자들의 입금, 송금, 거래입니다.${t>1?` 점 하나가 ${t}건입니다.`:""}`:"그사이 AnomaPay를 쓰는 다른 이용자가 거의 없습니다.",find:"어느 것이 나일까요?",counted:(e,t)=>`방금 BNB Chain에서 센 숫자입니다. 숨은 기록이 최근 24시간에 ${e}개, 최근 7일에 ${t}개 생겼습니다. 입금, 송금, 거래 한 건에 두 개쯤 생깁니다.`,older:(e,t)=>`2026년 12월 22일에 BNB Chain에서 센 숫자입니다. 숨은 기록이 24시간에 ${e}개, 7일에 ${t}개 생겼습니다. 입금, 송금, 거래 한 건에 두 개쯤 생깁니다.`,rule:"봇도 같은 규칙을 씁니다. 사람 수가 아니라 기록 수를 센 어림짐작이라 틀릴 수 있습니다."},steps:{head:"시작부터 첫 거래까지",sub:"가짜 돈이면 다섯 번 눌러 첫 거래를 합니다. 진짜 돈이면 24개 단어를 적어 두고 USDT를 넣는 일이 더 있습니다.",list:[["계좌를 엽니다","한 번 누르면 됩니다. 이름도 이메일도 묻지 않습니다. 돈을 움직이는 열쇠는 내 폰에서 만들어지고 거기에만 있습니다."],["USDT를 조금 넣습니다","내 입금 주소로 보냅니다. 도착하면 봇이 알려 주고, 한 번 누르면 비공개 계좌로 옮겨집니다. 처음 한 번은 BNB도 1센트어치쯤 필요합니다."],["채팅에서 주문하고 앱에서 승인합니다","“페페 10달러 사”라고 보냅니다. 드는 돈과 남에게 보일 것이 앱에 나옵니다. 돈은 “승인”을 눌러야 움직입니다."],["남이 보는 것을 확인합니다","1분쯤 뒤 거래가 끝납니다. 스위치를 누르면 내 계좌가 남에게 보이는 모습 그대로 나옵니다."]],alt:["계좌 만들기 버튼이 있는 앱의 첫 화면","QR 코드와 글자로 나온 입금 주소. 그 아래에 복사 버튼","승인 화면의 아래쪽. 남에게 보일 것과, 돈을 움직이는 버튼","검은 유리로 가려진, 남에게 보이는 내 계좌. 그 옆은 보통 봇을 썼을 때 보이는 것"]},who:{head:"봇은 볼 수만 있습니다.<br>돈은 내 폰만 움직입니다.",sub:"봇 서버에는 보기 전용 열쇠가 있습니다. 그래서 잔고를 보고 제때 알려 줄 수 있습니다. 돈을 움직이는 열쇠는 내 폰에서 만들어지고 밖으로 나가지 않습니다.",cols:["가진 것","거래 내용","내가 누구인지","돈을 쓸 수 있나"],sees:"무엇을 보나",rows:[["나","전부 봅니다.","전부","전부","나만 압니다","예, 승인하면"],["봇 서버","잔고와 거래, 내 텔레그램 계정을 봅니다.","제때 알리려고 봅니다","봅니다","내 텔레그램 계정","아니요"],["텔레그램","채팅에 나온 것과 내 계정을 봅니다.","채팅에 나온 만큼만","채팅에 나온 만큼만","내 텔레그램 계정","서버에서는 못 씁니다"],["AnomaPay 서버","거래와 금액, 입금 주소, IP 주소를 봅니다. 이름은 모릅니다.","거래를 더하면 알 수 있습니다","누가 했는지 가리느라 봅니다","이름은 모르고, 입금 주소와 IP 주소는 압니다","아니요"],["앱이 물어보는 공개 서버","IP 주소를 보고, 그중 한 곳은 입금 주소도 봅니다. 어느 거래가 내 것인지는 모릅니다.","입금 주소에 와 있는 돈만","거래만, 누구 것인지는 모름","IP 주소, 그중 한 곳은 입금 주소도","아니요"],["그 밖의 모두","거래만 봅니다. 누가 했는지는 모릅니다.","#","거래만, 누구 것인지는 모름","#","아니요"]],prove:"말로만 믿지 마세요",proveSub:"코드를 바꿀 때마다 시험이 하나 돕니다. 폰이 하는 그대로 계좌를 열고, 봇 서버에 있는 것을 전부 꺼내 그것으로 돈을 보내 봅니다. 보낼 수 없습니다.",proof:{test:"시험 코드",runs:"지금까지의 실행 기록"},cases:{head:"돈을 보낼 수 있는 봇에 생긴 일",list:[["300만 달러",'2024년 9월, <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a> 이용자 11명에게서 빠져나감'],["95만 3천 달러",'2026년 10월, <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> 이용자의 지갑 48개에서 빠져나감']],end:"봇이 내 돈을 보낼 수 있으면, 그 봇을 해킹한 사람도 보낼 수 있습니다. 두 곳 모두 돌려주겠다고 했습니다."}},first:{head:"먼저 말을 걸지만,<br>혼자 거래하지는 않습니다",sub:"비공개 계좌는 밖에서 볼 수 없습니다. 그래서 지갑을 지켜보다 알려 주는 앱도 여기서는 소용이 없습니다. 이 봇은 보기 전용 열쇠로 지켜보다가 알려 주고, 대답을 기다립니다.",fall:(e,t)=>`채팅창에서 ${e} ${t}% 떨어뜨려 보기`,chat:"채팅창으로 돌아가기",note:"봇이 실제로 보내는 메시지 세 개를 잠긴 폰에 띄운 모습입니다. 숫자는 예시입니다. 내 코인에 대한 내용은 가려져서 오고, 누르면 보입니다.",now:"지금",yesterday:e=>`어제 ${e}`,shelf:e=>`거래할 수 있는 것 ${e}가지`,shelfSub:"모두 AnomaPay 안에서 USDT로 사고팝니다. 누르면 채팅창에서 바로 해 볼 수 있습니다.",all:e=>`${e}가지 전부 보기`,memes:"밈코인",stocks:"주식 토큰",coins:"코인과 금"},limits:{head:"숨겨 주지 못하는 것",sub:"나중에 알게 되는 것보다 여기서 듣는 편이 낫습니다.",list:[["거래 자체","무엇을 얼마나 언제 바꿨는지는 공개 기록에 남습니다. 빠지는 것은 내 주소뿐입니다."],["들어오고 나가는 돈","입금 주소와 돈을 보내는 주소는 보통 주소입니다. 주소도 금액도 누구나 볼 수 있습니다."],["아직 적은 사람 수","BNB Chain의 AnomaPay는 나온 지 얼마 안 됐습니다. # 적을수록 짐작하기 쉽습니다. 그래서 봇이 대신 세어 줍니다."],["AnomaPay 서버","나를 가려 주는 일을 하는 곳입니다. 그래서 거래를 금액까지 하나하나 보고, 가진 돈도 더해 볼 수 있습니다. 이름과 돈을 움직이는 열쇠는 받지 않습니다."],["봇 서버","누가 침입하면 잔고를 읽을 수는 있어도, 거기 있는 것으로 돈을 보낼 수는 없습니다. 하지만 다음에 텔레그램에서 앱을 열 때 가짜 앱을 보여 줄 수 있고, 그 앱은 돈을 가져갈 수 있습니다."],["텔레그램","내 주문과 봇의 대답을 볼 수 있습니다. 내 열쇠도 폰의 텔레그램 앱이 보관하니, 폰을 믿는 만큼 그 앱도 믿는 셈입니다. 앱은 텔레그램 없이도 되지만, 그러면 제때 알려 주는 봇도 없습니다."]],few:e=>`최근 7일 동안 다른 이용자들의 입금, 송금, 거래는 ${e}건쯤이었습니다.`,fewThen:e=>`2026년 12월 22일까지 7일 동안 다른 이용자들의 입금, 송금, 거래는 ${e}건쯤이었습니다.`},ask:{head:"자주 묻는 것",else:"다른 질문은 GitHub에 남겨 주세요",list:[["AnomaPay가 무엇인가요?",'Anoma가 만든, <a href="https://anomapay.app/" rel="noopener" target="_blank">거래한 사람을 가려 주는 결제 시스템</a>입니다. 보통 주소에서 돈을 넣습니다. 그 안에서 한 일은 공개 기록에 남지만, 누가 했는지는 적히지 않습니다.'],["AnomaPay에도 앱이 있는데, 이 봇은 무엇이 다른가요?",'거래한 사람을 가리는 것은 AnomaPay 앱에서도 됩니다. 이 봇은 거래하기 전과 뒤에 내가 얼마나 잘 숨었는지 알려 줍니다. 가격과 예약 구매를 지켜보다가 먼저 말을 겁니다. 주문은 채팅 한 줄이면 됩니다. Anoma는 자기네 텔레그램 봇을 <a href="https://anoma.net/blog/anomapay-v1-is-live" rel="noopener" target="_blank">텔레그램 연락처와 돈을 주고받고 자산을 관리하는 봇</a>으로 소개합니다.'],["Anoma나 Binance가 만든 것인가요?","아닙니다. AnomaEASY는 비공식 오픈소스 프로젝트입니다. AnomaPay의 공개 서버와 Anoma의 오픈소스 도구를 씁니다."],["비용은 얼마인가요?","봇은 아무것도 받지 않습니다. 거래를 처리하는 수수료를 AnomaPay가 받습니다. 진짜 돈으로 거래해 봤을 때 0.03 USDT쯤이었습니다. 가격이 시장보다 조금 나쁠 수도 있습니다. 둘 다 승인하기 전에 앱에 나옵니다."],["거래는 얼마나 걸리나요?","1분쯤 걸립니다. AnomaPay가 누가 했는지 가리는 데 걸리는 시간입니다. 그래서 남보다 먼저 사는 용도로는 맞지 않습니다. 앱을 닫아도 되고, 끝나면 봇이 알려 줍니다."],["주식 토큰은 진짜 주식인가요?","아닙니다. 주가를 따라가도록 만든 토큰이지, 주식 그 자체는 아닙니다."],["폰을 잃어버리면요?","24개 단어가 있으면 새 폰에서 전부 되찾습니다. 단어가 없으면 봇도, 만든 사람도 되찾아 줄 수 없습니다."],["봇이 사라지면요?","돈은 봇이 아니라 AnomaPay 안에 있습니다. 앱은 봇 없이도 아무 브라우저에서나 되고, 코드는 전부 공개되어 있습니다."],["AnomaPay가 멈추면요?",'다시 돌 때까지는 이 앱에서도 다른 앱에서도 거래하거나 돈을 뺄 수 없습니다. 2026년 11월에는 고장을 고치는 동안 돈을 지키려고 <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">한동안 계좌를 멈춘 일</a>이 있었습니다. 기다릴 수 있는 돈만 넣으세요.'],["어디서 쓸 수 있나요?","AnomaPay가 서비스하는 곳에서 됩니다. 예를 들어 미국에서는 안 됩니다. 연습은 어디서나 됩니다."],["큰돈을 넣어도 되나요?","아니요. 새로 만든 것이고 보안 감사를 받지 않았습니다. 아주 적은 돈으로 진짜 입금과 진짜 거래까지는 해 봤습니다. 그 정도로 시작하세요."]]},end:{head:"볼 테면 보라고 하세요.",sub:"거래는 누구에게나 보입니다. 누군지는 안 보입니다.",unofficial:"비공식 오픈소스입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 봇이 받는 수수료는 없고, AnomaPay 수수료는 따로 있습니다. 만 18세 이상이 개인 용도로만 쓸 수 있습니다.",entry:"BNB Chain Privacy Hackathon, AnomaPay 트랙 출품작입니다.",licence:"MIT 라이선스"}},J={en:Si,ko:Ti},mt=(e,t)=>{const n=_e(e.symbol,t);return ze(e.symbol)?`${n.name} (${n.short})`:`${e.symbol===oe?Ze(e.amount):kt(e.amount)} ${be(n)}`},xt=(e,t)=>e.map(n=>mt(n,t)).join(" + "),ks=(e,t)=>{const n=e.split(" ");return`${[...n.slice(0,-1),""].join(" ")}<span class="whole">${n.at(-1)}${ke(t,15,2.6)}</span>`},vs=e=>`<span class="whole">${Tn(e)}</span>`,En=(e,t)=>`<a href="https://bscscan.com/address/${e}" rel="noopener noreferrer" target="_blank">${ks(t,"out")}</a>`;function wt(e){const t=J[e].look,n=`0.0621 ${be(_e("TSLAB",e))}`;return{title:t.example.title,text:t.example.text(`<button type="button" class="linky" id="tryit">${ks(t.example.link,"up")}</button>`),heads:[t.ordinary,t.here],rows:[{label:t.in,lines:[{text:"100 USDT"}],left:t.into("100 USDT")},{label:t.trades,lines:[{at:"18:42",text:"3 USDT → 742,500 PEPE"},{at:"09:15",text:`25 USDT → ${n}`}]},{label:t.holds,lines:["742,500 PEPE",n,"72 USDT"].map(o=>({text:o}))},{label:t.result,lines:[{text:"+4.2%"}]}],notes:[`<p>${t.ordinaryNote}</p><p class="small">${t.copy}</p>`,`<p>${t.hereNote}</p>`]}}const dt=4;function Pi(e,t){const n=J[e].look,o=t.trades.length>dt?[{text:n.more(t.trades.length-dt)}]:[];return{...wt(e),title:n.own.title,text:n.own.text,rows:[{label:n.in,lines:[{text:`${t.came} USDT`}],left:n.into(`${t.came} USDT`)},{label:n.trades,lines:[...t.trades.slice(0,dt).map(s=>({at:s.at,text:`${mt(s.paid,e)} → ${mt(s.got,e)}`})),...o]},{label:n.holds,lines:t.holds.map(s=>({text:mt(s,e)}))},{label:n.result,lines:[{text:t.change}]}]}}const Mi=()=>Intl.DateTimeFormat().resolvedOptions().timeZone,xs=(e,t,n)=>new Intl.DateTimeFormat(t==="ko"?"ko-KR":"en-US",n).format(e),uo=(e,t)=>Date.now()-e<300*864e5?pn(e,Mi(),t):xs(e,t,{year:"numeric",month:"short",day:"numeric"});function As(e,t,n,o){const s=l=>(l.symbol===oe&&Object.keys(t).length?1:t[l.symbol]??0)*l.amount,a=[...e.holds].sort((l,d)=>s(d)-s(l)),r=a.reduce((l,d)=>l+s(d),0),i=a.slice(0,dt).map(l=>({text:mt(l,o)}));return a.length>dt&&i.push({text:n.more(a.length-dt)}),[{label:n.holds,lines:i.length?i:[{text:n.none}]},...r>=.01?[{label:n.worth,lines:[{text:n.atLeast(Mo(r))}]}]:[]]}function Bi(e,t,n,o){const s=J[e].look,{past:a,sent:r}=n;if(a&&a.since===void 0&&r===0&&!n.holds.length)return Ss(e,s.never.title,s.never.text(vs(t)));const i=En(t,s.found.link),l=a?.since===void 0?void 0:xs(a.since,e,{year:"numeric",month:"long"}),d=(a?.came??[]).map($=>({at:uo($.at,e),text:xt($.got,e)})),h=(a?.did??[]).map($=>({at:uo($.at,e),text:$.got.length?`${xt($.paid,e)} → ${xt($.got,e)}`:s.gone(xt($.paid,e))}));return{title:Tn(t),text:a?s.found.text(l,r?.toLocaleString("en-US"),i):s.found.present(i),heads:[s.anyone,s.here],rows:[...a?[{label:s.in,lines:d.length?d:[{text:s.none}],left:s.into()},{label:s.did,lines:h.length?h:[{text:s.none}]}]:[],...As(n,o,s,e)],notes:[`<p>${s.ordinaryNote}</p><p class="small">${s.copy}</p>`,`<p>${s.sameNote}</p>`]}}function Ni(e,t,n,o){const s=J[e].look;return{title:s.pot.title,text:s.pot.text(vs(t),En(t,s.found.link)),heads:[s.anyone,s.nowhere],rows:As(n,o,s,e),instead:s.pot.whose,notes:[`<p>${s.pot.openNote}</p>`,`<p>${s.pot.note}</p>`]}}const Ss=(e,t,n)=>({...wt(e),title:t,text:n}),Ei=(e,t)=>Ss(e,J[e].look.silent.title,J[e].look.silent.text(En(t,J[e].look.silent.link)));function Ts(e,t){const n=r=>Wt(J[e].paper.hidden,r),o=r=>r.map(i=>`<span class="open">${i.at?`<small>${q(i.at)}</small> `:""}${q(i.text)}</span>`).join(""),s=r=>n(Math.min(15,Math.max(4,...r.map(i=>Math.round((i.text.length+(i.at?.length??0)*.8)*.56))))),a=(r,i,l,d)=>`<div class="answer ${r}"><h3>${i}</h3><div class="paper${r==="naked"?" naked":""}">${l.join("")}</div><div class="notes-of">${d}</div></div>`;return a("naked",t.heads[0],t.rows.map(r=>Ge(r.label,o(r.lines))),t.notes[0])+a("hidden",t.heads[1],t.instead?.map(r=>Ge(r,n(8)))??t.rows.map(r=>Ge(r.label,r.left?`<span>${q(r.left)}</span>`:s(r.lines))),t.notes[1])}const Ps=e=>`<h3>${e.title}</h3><p>${e.text}</p>`,Ii=e=>{const t=J[e].look,n=wt(e);return`
<section class="look night" id="seen">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <form class="find" id="find" role="search" autocomplete="off">
      <label class="field">${ke("search",26)}<input id="address" type="search" maxlength="600" enterkeyhint="search" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="${t.placeholder}" aria-label="${t.label}" aria-describedby="oops told"></label>
      <button class="pill" id="go">${t.go}</button>
    </form>
    <p class="oops" id="oops" role="alert"></p>
    <div class="under small"><p id="told">${t.told}</p><button type="button" class="linky" id="pot">${t.pot.link}</button></div>
    <div class="whose" id="whose" aria-live="polite">${Ps(n)}</div>
    <div class="answers" id="answers">${Ts(e,n)}</div>
  </div>
</section>`},qe=So(Ao),gt="https://github.com/mycyi1994-hash/BinanceHACK",nt=(e,t)=>_e(e,t,qe.tokens.find(n=>n.symbol===e)),Ms=(e,t)=>`<div class="seg eyes" id="${t}" data-at="0">${[J[e].eyes.mine,J[e].eyes.others].map((n,o)=>`<button type="button" data-at="${o}" aria-pressed="${o===0}">${n}</button>`).join("")}</div>`,Bs=(e,t)=>{const n=J[e].hero,o=`<a class="pill${t.on?" soft":""}" href="./app/">${n.app}</a>`;return`${t.on?`<a class="pill" href="${q(t.link)}">${n.telegram}</a>`:""}${o}<a class="pill soft film" href="${St}AnomaEASY.mp4">${ke("play",18)}${n.film}<small>${n.length}</small></a>`},St="./film/",Ci=e=>{const t=J[e].film,n=o=>`<track kind="captions" srclang="${o}" label="${t.subtitles[o]}" src="${St}${o}.vtt"${o===e?" default":""}>`;return`<button type="button" class="round" aria-label="${t.close}">${ke("x",22)}</button><video controls playsinline poster="${St}poster.webp" src="${St}AnomaEASY.mp4">${n("en")}${n("ko")}</video>`},Ns={time:"18:42:07",paid:"3 USDT",got:"742,500 PEPE"},In=(e,t)=>{const n=J[e].paper;return`<div class="paper draw"><div class="cap"><span>${n.cap}</span><span>${n.anyone}</span></div>${Ge(n.time,`${q(t.time)}<small>${q(t.note)}</small>`)}${Ge(n.paid,q(t.paid))}${Ge(n.got,q(t.got))}${Ge(n.trader,Wt(n.hidden))}</div>`},Oi=(e,t)=>{const n=J[e];return`
<header class="bar-top" id="bar">
  <a class="name" href="#page">${An(32)}<b>AnomaEASY</b></a>
  <nav id="links" popover>${["seen","hidden","limits"].map(o=>`<a href="#${o}">${n.nav[o]}</a>`).join("")}<a href="${gt}">${n.source}</a></nav>
  <button type="button" class="pill soft later" id="back">${n.hero.bar.back}${ke("up",17,2.6)}</button>
  <a class="pill later" href="${t.on?q(t.link):"./app/"}"><span>${t.on?n.hero.bar.telegram:n.hero.bar.app}</span></a>
  <button type="button" class="lang" id="lang" lang="${e==="ko"?"en":"ko"}" aria-label="${n.langLabel}">${n.otherLang}</button>
  <button type="button" class="round" id="menu" popovertarget="links" aria-label="${n.menu}">${ke("menu",24)}</button>
</header>`},Li=(e,t)=>{const n=J[e],[o,s,a]=n.hero.two,r=nt("PEPE",e).emoji;return`
<div class="hero">
  <div class="sides">
  <div class="out">
    <div class="say-it">
      <h1>${n.hero.one}<br>${o}<span class="mine secret">${s}</span>${a}</h1>
      <p class="lead">${n.hero.sub}</p>
      <div class="ways">${Bs(e,t)}</div>
      ${t.on?"":`<p class="small sub note">${n.hero.soon}</p>`}
    </div>
    <div class="slot">
      <p class="told"><b id="outcap">${n.hero.out}</b><small class="small sub" id="outnote">${n.hero.outNote}</small></p>
      <div class="slips" id="slips">${In(e,{...Ns,note:n.hero.example})}</div>
    </div>
  </div>
  <div class="in" id="in">
    <div class="wall" aria-hidden="true">${ht()}${ht(r)}</div>
    <div class="coins" aria-hidden="true">${["TSLAB","WBNB"].map(i=>ht(nt(i,e).emoji)).join("")}</div>
    <div class="in-top"><p class="own" id="own">${n.hero.own}</p>${Ms(e,"eyes")}</div>
    <section class="chat" id="try" aria-label="${n.chat.label}">
      <div class="chat-top">${An(38)}<span><b>AnomaEASY</b><small id="prices">${n.chat.prices.none}</small></span><button type="button" class="round" id="again" aria-label="${n.chat.again}" title="${n.chat.again}">${ke("again",20)}</button></div>
      <div class="log" id="log" role="log" aria-live="polite"><noscript><p class="m bot">The bot in this window needs JavaScript. Everything else on this page can be read without it.</p><p class="m bot" lang="ko">이 채팅창은 자바스크립트를 켜야 움직입니다.</p></noscript></div>
      <p class="guide" id="guide" aria-live="polite"></p>
      <div class="chips" id="chips"></div>
      <form id="ask" autocomplete="off"><input id="line" type="text" maxlength="200" enterkeyhint="send" autocapitalize="off" spellcheck="false" placeholder="${n.chat.placeholder}" aria-label="${n.chat.placeholder}"><button aria-label="${n.chat.send}">${ke("up",20,2.4)}</button></form>
    </section>
    <p class="small real">${n.hero.real}</p>
  </div>
  </div>
</div>
<ul class="key">${[["mine","who"],["naked","seen"],["glass","hidden"]].map(([i,l])=>`<li><a class="${i}" href="#${l}">${n.key[i]}${ke("down",18,2.6)}</a></li>`).join("")}</ul>`},Lt=[1,10,60,360,1440,4320,10080],Es=100,Is=[10,Es-ls],Cs={day:18,week:280},Di=(e,t)=>Math.round(e<=1440?t.day*e/1440:t.day+(t.week-t.day)*(e-1440)/8640),Ui=[["0","#7de2ff"],[".24","#c4fc50"],[".42","#ffb06a"],[".56","#3a3a40"],[".76","#c58bff"],["1","#59c8ff"]].map(([e,t])=>`<stop offset="${e}" stop-color="${t}"/>`).join("");function ji(e,t,n){const o=Math.ceil(e/t)+1,s=Math.min(19,92/Math.sqrt(o)),a=Math.floor(o*.42),r=Array.from({length:o},(l,d)=>{const h=s*Math.sqrt(d+.5)-(o===1?s*.7:0),$=d*2.399963;return`<circle cx="${(h*Math.cos($)).toFixed(1)}" cy="${(h*Math.sin($)).toFixed(1)}" r="${(s*.6).toFixed(2)}"${d===a?' class="you"':""}/>`}),i=[36,67,98].map(l=>`<circle r="${l}"/>`).join("");return`<svg viewBox="-100 -100 200 200" role="img" aria-label="${q(n)}"><linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">${Ui}</linearGradient><g class="rings">${i}</g><g class="all" stroke="url(#rim)" stroke-width="${(s*.075).toFixed(2)}">${r.join("")}</g></svg>`}function Cn(e,t,n,o){const s=J[e].hide,a=o??Cs,r=Di(Lt[t],a),i={kind:"in",at:0,got:{symbol:oe,amount:Es}},l={kind:"trade",at:Lt[t]*6e4,paid:{symbol:oe,amount:Is[n]}},d={about:"trade",unsure:[],...Qo([i,l],l,()=>r)},h=Rt[e].eye,$=B=>B.toLocaleString("en-US"),C=Mn(r),L=Math.max(1,Math.ceil(C/900)),E=s.dots(C,L);return{level:d.level,say:`<p class="level" data-level="${d.level}">${h.level[d.level]}</p><p>${h.why(d)}</p>`,dots:E,crowd:ji(C,L,E),counted:(o?s.counted:s.older)($(a.day),$(a.week)),waited:s.waits[t]}}const yn=(e,t="div")=>[...new Set(e)].map(n=>`<${t}>${n}</${t}>`).join("");function Os(e,t){const n=Lt.flatMap((o,s)=>Is.map((a,r)=>Cn(e,s,r,t)));return{verdict:yn(n.map(o=>o.say)),dots:yn(n.map(o=>o.dots))}}const ho=(e,t,n)=>`<div class="place"><div id="${e}">${t}</div><div class="room" id="${e}-room" aria-hidden="true">${n}</div></div>`,Dt=4,Wi=e=>{const t=J[e].hide,n=Cn(e,Dt,0),o=Os(e);return`
<section class="hide" id="hidden">
  <div class="wrap split">
    <div class="ask-it">
      <h2>${t.head}</h2>
      <p class="lead">${t.sub}</p>
      <div class="panel">
        <label for="wait" class="place"><span>${t.put} <b id="waited">${n.waited}</b> ${t.later}</span><span class="room" aria-hidden="true">${yn(t.waits.map(s=>`${t.put} <b>${s}</b> ${t.later}`),"span")}</span></label>
        <input type="range" id="wait" min="0" max="${Lt.length-1}" step="1" value="${Dt}" aria-label="${t.wait}" aria-valuetext="${n.waited}">
        <div class="ends small sub"><span>${t.waits[0]}</span><span>${t.waits.at(-1)}</span></div>
        <div class="line-of"><span class="sub">${t.amount}</span><div class="seg" id="size" data-at="0">${t.amounts.map((s,a)=>`<button type="button" data-at="${a}" aria-pressed="${a===0}">${s}</button>`).join("")}</div></div>
        <div class="verdict"><p class="sub">${t.ask}</p>${ho("verdict",n.say,o.verdict)}<div class="how-well" aria-hidden="true"><small class="sub">${t.meter}</small><div class="meter" id="meter" data-level="${n.level}"><i></i><i></i><i></i></div></div></div>
      </div>
      <p class="small sub">${t.rule}</p>
    </div>
    <div class="crowd-side">
      ${Ms(e,"crowdeyes")}
      <div class="crowd-dots" id="crowd">${n.crowd}</div>
      <div class="place tells"><p class="which">${t.find}</p><div class="sub">${ho("dots",n.dots,o.dots)}</div></div>
      <p class="small sub num" id="counted">${n.counted}</p>
    </div>
  </div>
</section>`},Fi=["open","deposit","approve","others"],po={width:340,height:362},Ri=e=>{const t=J[e].steps,n=(o,s)=>`<picture><source srcset="./shots/${e}-${o}-dark.webp" media="(prefers-color-scheme: dark)"><img src="./shots/${e}-${o}.webp" width="${po.width}" height="${po.height}" loading="lazy" decoding="async" alt="${q(s)}"></picture>`;return`
<section class="steps" id="how">
  <div class="wrap"><div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div></div>
  <ol class="pieces wrap">${t.list.map(([o,s],a)=>`<li><div><h3><i>${a+1}</i>${o}</h3><p>${s}</p></div>${n(Fi[a],t.alt[a])}</li>`).join("")}</ol>
</section>`},Hi=e=>{const t=J[e].who,n=Wt(J[e].paper.hidden,7),o=a=>a==="#"?n:a,s=(a,r)=>`<a href="${gt}/${a}" rel="noopener" target="_blank">${r}${ke("out",15,2.6)}</a>`;return`
<section class="who" id="who">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <table><thead><tr><td><small>${t.sees}</small></td>${t.cols.map(a=>`<th scope="col">${a}</th>`).join("")}</tr></thead>
    <tbody>${t.rows.map(([a,r,...i],l)=>`<tr><th scope="row">${a}<small>${r}</small></th>${i.map((d,h)=>`<td>${l===0&&h===3?`<b class="mine">${d}</b>`:o(d)}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <div class="cards">
      <div class="proof"><h3>${t.prove}</h3><p>${t.proveSub}</p><p>${s("blob/HEAD/scripts/prove-server.ts",t.proof.test)}${s("actions/workflows/checks.yml",t.proof.runs)}</p></div>
      <div class="cases"><h3>${t.cases.head}</h3><dl>${t.cases.list.map(([a,r])=>`<div><dt>${a}</dt><dd>${r}</dd></div>`).join("")}</dl><p>${t.cases.end}</p></div>
    </div>
  </div>
</section>`},Ls={symbol:"PEPE",pct:is.stopLossPct+2},Ds=(e,t)=>{const n=J[e].first;return(t?n.fall(q(be(nt(t.symbol,e))),t.pct):n.chat)+ke("up",18,2.6)},Yi=e=>{const t=J[e].first,n=Rt[e],o=[[t.now,n.stop(nt("PEPE",e),-11.4,10,8.86,10)],[t.yesterday("14:26"),n.alertHit(nt("TSLAB",e),440,440.6,4.6)],[t.yesterday("09:14"),n.planDue(nt("WBNB",e),5,n.when({every:"day",hour:9,minute:0}),871.2)]],s=a=>a.split(/\n\n+/).slice(0,2).join(`
`);return`<div class="phone"><div>
      <p class="clock">${ke("lock",20,2.4)}<time>03:12</time></p>
      <ul class="notes">${o.map(([a,r])=>`<li><span class="who-says">${An(20)}AnomaEASY<time>${a}</time></span><p>${gs(s(r),J[e].paper)}</p></li>`).join("")}</ul>
    </div></div>`},qi=e=>{const t=J[e].first,n=r=>`<div>${r.map(i=>`<button type="button" data-coin="${q(i.symbol)}">${ht(i.emoji)}<span>${q(be(i))}</span></button>`).join("")}</div>`,s=[["meme",t.memes],["stock",t.stocks],["coin",t.coins]].map(([r,i])=>({title:i,coins:cn(qe,r,e)})),a=s.reduce((r,i)=>r+i.coins.length,0);return`
<section class="first">
  <div class="wrap split">
    <div class="says"><h2>${t.head}</h2><p class="lead">${t.sub}</p><button type="button" class="pill" id="fall">${Ds(e,Ls)}</button><p class="small">${t.note}</p></div>
    ${Yi(e)}
  </div>
  <div class="wrap shelf">
    <div class="two"><h3>${t.shelf(a)}</h3><p>${t.shelfSub}</p></div>
    <div class="row few">${n(ys.map(r=>nt(r,e)))}</div>
    <details><summary>${t.all(a)}${ke("dn",20,2.6)}</summary>${s.map(r=>`<div class="row"><h4>${r.title}</h4>${n(r.coins)}</div>`).join("")}</details>
  </div>
</section>`},Us=(e,t)=>{const n=J[e].limits;return(t?n.few:n.fewThen)(Mn((t??Cs).week).toLocaleString("en-US"))},_i=e=>{const t=J[e].limits;return`
<section class="limits" id="limits">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <dl>${t.list.map(([n,o])=>`<div><dt>${n}</dt><dd>${o.replace("#",`<span id="few">${Us(e)}</span>`)}</dd></div>`).join("")}</dl>
  </div>
</section>`},zi=e=>{const t=J[e].ask;return`
<section class="questions">
  <div class="wrap split">
    <div><h2>${t.head}</h2>${ht("?")}</div>
    <div>${t.list.map(([n,o],s)=>`<details${s?"":" open"}><summary>${n}${ke("plus",22)}</summary><p>${o}</p></details>`).join("")}<a class="else" href="${gt}/issues" rel="noopener" target="_blank">${t.else}${ke("out",20)}</a></div>
  </div>
</section>`},Ki=(e,t)=>{const n=J[e];return`
<footer class="end night">
  <div class="wrap">
    <h2>${n.end.head}</h2>
    <div class="last"><div><p class="lead">${n.end.sub}</p><div class="ways">${Bs(e,t)}</div></div>${In(e,{...Ns,note:""})}</div>
    <div class="fine small"><p>${n.end.unofficial} ${n.end.entry}</p><p><a href="${gt}">${n.source}</a><a href="${gt}/blob/HEAD/LICENSE">${n.end.licence}</a></p></div>
  </div>
</footer>`},Gi=(e,t)=>xn(`<a class="strip gone" id="have" href="./app/"><span>${J[e].wallet.have}</span><b>${J[e].wallet.open}${ke("chev",16,2.4)}</b></a>`+Oi(e,t)+`<main>${Li(e,t)}${Ii(e)}${Wi(e)}${qi(e)}${Hi(e)}${_i(e)}${Ri(e)}${zi(e)}</main>`+Ki(e,t)),wn=new yi(qe),Ae=1,Tt=e=>new Promise(t=>void setTimeout(t,e)),js=matchMedia("(prefers-reduced-motion: reduce)");class Vi{made=new gi;last=new Map;example=new Set;pushed=new Map;reached=!1;get kind(){return this.example.size?"made":this.reached||this.last.size?"live":"none"}async warm(){const t=await wn.prices(qe.tokens.map(n=>n.symbol)).catch(()=>({}));this.reached=Object.keys(t).length>0}push(t,n){this.pushed.set(t,(this.pushed.get(t)??1)*n)}get told(){return Object.fromEntries([...this.last].map(([t,n])=>[t,n*(this.pushed.get(t)??1)]))}async prices(t){const n={},o=await Promise.race([wn.prices(t).catch(()=>n),Tt(4e3).then(()=>n)]),s=await this.made.prices(t);for(const r of t)o[r]!==void 0&&!this.example.has(r)?this.last.set(r,o[r]):!this.last.has(r)&&s[r]!==void 0&&(this.example.add(r),this.last.set(r,s[r]));const{told:a}=this;return Object.fromEntries(t.filter(r=>r in a).map(r=>[r,a[r]]))}}class Qi{constructor(t,n,o,s,a){this.at=t,this.changed=s;const r=a?.used?a:void 0;a&&(a.over=r?"handed":"gone"),this.store=r?.store??new Qr,this.prices=r?.prices??new Vi,this.pushed=r?.pushed??!1,this.used=r!==void 0,this.looked=r?.looked??!1,this.wished=r?.wished??!1,r&&(this.line=r.line),this.engine=new bi({store:this.store,sealer:{seal:i=>i},chain:qe,prices:this.prices,mode:"practice",crowd:o}),this.engine.see(Ae,n,Intl.DateTimeFormat().resolvedOptions().timeZone),this.engine.setLang(Ae,n);for(const i of[t.log,t.guide,t.chips])i.replaceChildren()}store;prices;engine;line=Promise.resolve();waiting=0;pushed;over;last=0;typed=[];used;warned=!1;looked;wished;next;enough;get lang(){return this.store.user(Ae).lang??"en"}get book(){return this.store.user(Ae).practice}get rates(){return this.prices.told}async start(){this.prices.warm().then(()=>this.tell()),this.own("/start"),await this.inTurn(()=>this.answer(async()=>[...await this.engine.onStart(Ae,"practice"),...await this.anew()],!1))}async anew(){const t=[];for(const n of this.open())await this.engine.onButton(Ae,`no:${n.id}`),t.push(...await this.engine.onButton(Ae,Ot(this.store.user(Ae),n)));return t}stop(){this.over="gone"}async say(t){const n=t.trim();if(!n)return;const o=this.own(n);await this.inTurn(()=>this.answer(async()=>{const s=await this.engine.onText(Ae,n,this.typed.push(o)-1);for(const{wipe:a,wipeAlso:r=[]}of s)if(a)for(const i of[o,...r.map(l=>this.typed[l])])i.remove();return s}))}async pick(t){this.own(be(_e(t,this.lang))),await this.inTurn(()=>this.answer(async()=>(await this.engine.onButton(Ae,`buy:c:${t}`)).map(n=>({...n,edit:!1}))))}get falls(){if(!(this.pushed||this.store.user(Ae).rules.stopLossPct===null))return this.canFall()??Ls}async drop(){const t=this.canFall();if(t)return this.push(t);if(!this.falls)return;const n=this.wished&&this.waiting>0;if(this.wished=!0,!n&&!this.open().length)return this.say(J[this.lang].chat.first[0]);this.suggest(!1)}others(){this.looked=!0,this.suggest(!1)}async tick(){this.waiting||await this.inTurn(()=>this.look())}inTurn(t){return this.waiting++,this.line=this.line.then(()=>this.over==="gone"?void 0:t()).catch(n=>console.error(n)).finally(()=>this.waiting--)}async look(){const t=await this.engine.tick().catch(o=>(console.error(o),[]));if(this.over||!t.length)return;const n=t.map(({reply:o,told:s})=>{const{text:a,explains:r}=Ka(this.store.user(Ae),o.text);r&&this.store.update(Ae,l=>l.coverTold=!0);const i=this.put({...o,text:a});return s(),i});this.after(!1,n)}own(t){t!=="/start"&&(this.used=!0);const n=document.createElement("div");return n.className="m me come",n.innerHTML=`<span class="t">${q(t)}</span>`,this.show(this.add(n)),n}aside(t){const n=document.createElement("p");return n.className="aside come",n.innerHTML=`<span class="t">${q(t)}</span>`,this.add(n)}add(t){const{log:n}=this.at;for(n.append(t);n.children.length>60;)n.firstElementChild.remove();return t}show(t){const{log:n}=this.at,o=n.children.length<3,s=t.offsetHeight>n.clientHeight-80&&!t.querySelector(".go");n.scrollTo({top:o?0:s?t.offsetTop-n.offsetTop-26:n.scrollHeight,behavior:o||js.matches?"instant":"smooth"})}swap(t,n){const o=t.contains(document.activeElement),s=n();o&&s.querySelector("button")?.focus({preventScroll:!0})}async answer(t,n=!0,o){const s=document.createElement("div");!o&&n&&(s.className="m bot typing",s.setAttribute("aria-label",J[this.lang].chat.typing),s.innerHTML="<i></i><i></i><i></i>",this.show(this.add(s)));let a=[];try{[a]=await Promise.all([t(),n?Tt(o?160:420):void 0])}catch(r){console.error(r),a=[{text:J[this.lang].chat.failed}]}s.remove(),!this.over&&this.after(!0,a.map(r=>this.put({...r,text:xo(r.text)},r.replaces?this.message(this.store.order(r.replaces)?.messageId):r.edit?o:void 0)))}message(t){return this.at.log.querySelector(`[data-id="${t}"]`)??void 0}put(t,n){const o=document.createElement("div");o.className="msg come",o.dataset.id=n?.dataset.id??String(++this.last),t.card&&this.store.updateOrder(t.card,a=>a.messageId=Number(o.dataset.id));const s=document.createElement("div");s.className="m bot",s.innerHTML=gs(t.text,J[this.lang].paper,!0);for(const a of s.querySelectorAll(".veil"))a.onclick=()=>$s(s);for(const a of s.querySelectorAll(".say"))a.onclick=()=>void this.say(a.dataset.say);return o.append(s),t.buttons?.length&&o.append(this.keys(t.buttons,o)),n?.isConnected?(this.swap(n,()=>(n.replaceWith(o),o)),o):this.add(o)}keys(t,n){const o=document.createElement("div");o.className="keys";for(const s of t){const a=document.createElement("div");for(const r of s){const i=document.createElement("button");i.type="button",i.className=$i[r.style??"plain"],i.innerHTML=`<span class="t">${q(r.text)}</span>`,i.onclick=()=>{o.dataset.pressed||(o.dataset.pressed="1",this.used=!0,i.classList.add("pressed"),this.inTurn(()=>this.answer(()=>this.engine.onButton(Ae,r.data??"menu"),!0,n)).then(()=>{delete o.dataset.pressed,i.classList.remove("pressed")}))},a.append(i)}o.append(a)}return o}after(t,n){this.suggest(t),this.tell();const o=n.find(a=>a.isConnected&&(!a.nextElementSibling||a.nextElementSibling.matches(".aside")));if(o&&this.show(o),this.changed(),!this.wished||this.open().length)return;this.wished=!1;const s=this.canFall();s&&Tt(1600).then(()=>this.push(s))}tell(){if(this.over)return;const t=J[this.lang].chat,{kind:n}=this.prices;this.at.prices.textContent=t.prices[n],!(n!=="made"||this.warned)&&(this.warned=!0,this.aside(t.madeUp))}open(){return this.store.pending(Ae).filter(t=>t.expiresAt>Date.now())}step(){return this.open().length?this.wished?"need":"approve":ot(this.book?.trail??[])?this.looked?this.canFall()?"fall":"look":"others":"order"}suggest(t){const n=J[this.lang].chat,{chips:o,guide:s}=this.at,a=this.step();t&&a===this.next&&(this.enough=a),this.next=a;const r=a===this.enough?void 0:a,i=r?`<span class="t">${xn(n.guide[r])}</span>`:"";s.innerHTML=r==="look"?`<a href="#seen">${i}${ke("down",17,2.6)}</a>`:r==="approve"||r==="need"||r==="others"?i+ke("up",17,2.6):i;const l=($,C,L="")=>{const E=document.createElement("button");return E.type="button",E.textContent=$,E.className=L,E.onclick=C,E},d=$=>l($,()=>void this.say($)),h=this.canFall();this.swap(o,()=>{const $=(ot(this.book?.trail??[])?this.pushed?n.fallen:n.traded:n.first).map(d);return h&&$.unshift(l(n.fall(this.nameOf(h),h.pct),()=>void this.push(h),"special")),(r==="order"||r==="fall")&&$[0].classList.add("now"),o.replaceChildren(...$),o}),o.scrollLeft=0}nameOf(t){return be(_e(t.symbol,this.lang))}canFall(){if(this.pushed)return;const t=this.store.user(Ae),n=[...t.practice?.positions??[]].reverse().find(o=>!o.alerted&&o.cost>0);if(!(!n||t.rules.stopLossPct===null))return{symbol:n.symbol,pct:Math.round(t.rules.stopLossPct+2)}}push(t){return this.inTurn(async()=>{const n=this.book?.positions.find(s=>s.symbol===t.symbol),o=(await this.prices.prices([t.symbol]))[t.symbol];this.over||this.pushed||!n||o===void 0||(this.pushed=!0,this.prices.push(t.symbol,(1-t.pct/100)*n.cost/(n.amount*o)),this.after(!0,[this.aside(J[this.lang].chat.fell(this.nameOf(t),t.pct))]),await Tt(700),this.over||await this.look())})}}function Xi(e){const t=e.trim();if(!t)return{is:"nothing"};if(/(^|[^\da-z])(0x)?[\da-f]{64}([^\da-z]|$)/i.test(t))return{is:"key"};const[,n]=/(?:^|[^\da-z])(0x[\da-f]{40})(?![\da-z])/i.exec(t)??[];return n?{is:"address",address:n.toLowerCase()}:t.split(/\s+/).filter(o=>/\p{L}/u.test(o)).length>=12?{is:"words"}:/^[1-9A-HJ-NP-Za-km-z]{150,200}$/.test(t.replace(/\s/g,""))?{is:"anomapay"}:/^0x[\da-f]*$/i.test(t)?{is:"length"}:/^[\p{L}\p{N}-]+(\.[\p{L}\p{N}-]+)+$/u.test(t)?{is:"name"}:{is:"else"}}const gn={USDT:.1,USDC:.1,USD1:.1,USDe:.1,WBNB:2e-4},Zi=60,mo=3,fo=e=>`0x${e.toString(16)}`,Ji=e=>new Promise(t=>void setTimeout(t,e));async function ec(e){for(let t=1;;t++)try{return await e()}catch(n){if(!(n instanceof dn)||t===4)throw n;await Ji(350*t)}}const tc=e=>{const{transfers:t}=e;if(!Array.isArray(t))throw new Error("a node answered with something else");return t.filter(n=>n&&typeof n=="object")},Ws=e=>Date.parse(String(e?.metadata?.blockTimestamp));function nc(e,t){const n=String(e);if(!/^\$?([A-Za-z\d-]{1,12}|[\p{Script=Han}\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}\d]{1,12})$/u.test(n))return;const o=s=>s.replace("$","").toLowerCase();return["BNB",...t.tokens.map(s=>s.symbol)].some(s=>o(s)===o(n))?void 0:n}function oc(e,t){const n=String(e.rawContract?.address).toLowerCase(),o=typeof e.value=="number"&&e.value>0?e.value:0;if(e.category==="external"){const r=[e.from,e.to].some(i=>t.tokens.some(l=>l.symbol==="WBNB"&&l.address.toLowerCase()===String(i).toLowerCase()));return o&&!r?{symbol:"WBNB",amount:o,listed:!0}:void 0}const s=t.tokens.find(r=>r.address.toLowerCase()===n);if(s){const r=String(e.rawContract?.value);return/^0x[\da-f]{1,64}$/i.test(r)?{symbol:s.symbol,amount:Po(BigInt(r),s),listed:!0}:void 0}if(!ze(n))return;const a=o&&o<1e15?nc(e.asset,t):void 0;return{symbol:a??n,amount:a?o:1,listed:!1}}function sc(e,t,n,o){const s=new Map;for(const[a,r]of[[e,-1],[t,1]])for(const i of a){const[l,d,h]=[String(i.hash),Ws(i),oc(i,o)];if(!h||!Number.isFinite(d))continue;const $=s.get(l)??{at:d,block:Number(i.blockNum),real:n.has(l),moved:new Map};$.moved.set(h.symbol,($.moved.get(h.symbol)??0)+r*h.amount),h.listed&&h.amount>=(gn[h.symbol]??0)&&($.real=!0),s.set(l,$)}return[...s.values()].flatMap(({at:a,block:r,real:i,moved:l})=>{const d=C=>[...l].map(([L,E])=>({symbol:L,amount:C*E})).filter(L=>L.amount>0&&L.amount>=(gn[L.symbol]??0)).map(L=>ze(L.symbol)?{...L,amount:0}:L),[h,$]=[d(-1),d(1)];return i&&(h.length||$.length)?[{at:a,block:r,paid:h,got:$}]:[]})}function Fs(e,t){const n=t.tokens.map(a=>[a.address,`70a08231${Ke(e)}`]);return{questions:[{method:"eth_call",params:[{to:Mt,data:Co([[Mt,ga+Ke(e)],...n])},"latest"]},{method:"eth_getTransactionCount",params:[e,"latest"]},{method:"eth_getCode",params:[e,"latest"]}],read:([a,r,i])=>{const[l,...d]=Oo(a,n.length+1).said.map($=>BigInt(`0x${$||0}`)),h=t.tokens.map(($,C)=>({symbol:$.symbol,amount:Po(d[C]+($.symbol==="WBNB"?l:0n),$)})).filter($=>$.amount>0);return/^0x(ef0100.*)?$/i.test(String(i))?{holds:h,sent:Number(r)}:{holds:h}}}}async function ac(e,t,n){const o=Fs(e,t),s=R=>ec(()=>Pn(ya,R,n)),a=R=>({method:"alchemy_getAssetTransfers",params:[{fromBlock:"0x0",toBlock:"latest",withMetadata:!0,excludeZeroValue:!0,order:"desc",maxCount:fo(Zi),category:["external","erc20"],...R}]}),r=await s([...o.questions,a({fromAddress:e}),a({toAddress:e}),a({fromAddress:e,category:["external"],excludeZeroValue:!1}),a({fromAddress:e,order:"asc",maxCount:"0x1"}),a({toAddress:e,order:"asc",maxCount:"0x1"})]),[i,l,d,...h]=r.slice(o.questions.length).map(tc),$=sc(i,l,new Set(d.map(R=>String(R.hash))),t),C=$.filter(R=>R.paid.length).slice(0,mo),L=C.filter(R=>!R.got.length&&R.block>0),E=L.length?await s(L.flatMap(R=>[R.block-1,R.block]).map(R=>({method:"eth_getBalance",params:[e,fo(R)]}))).catch(()=>[]):[];L.forEach((R,se)=>{const[j,pe]=[Number(E[2*se]),Number(E[2*se+1])],y=(pe-j)/1e18;y>=gn.WBNB&&R.got.push({symbol:"WBNB",amount:y})});const B=Math.min(...h.map(R=>Ws(R[0])).filter(Number.isFinite)),_=({at:R,paid:se,got:j})=>({at:R,paid:se,got:j});return{...o.read(r),past:{...Number.isFinite(B)&&{since:B},did:C.map(_),came:$.filter(R=>!R.paid.length).slice(0,mo).map(_)}}}async function rc(e,t,{past:n=!0,fetchFn:o=(s,a)=>fetch(s,a)}={}){const s=e.toLowerCase(),a=n?await ac(s,t,o).catch(()=>{}):void 0;if(a)return a;const r=Fs(s,t);let i;for(const l of ba)try{return r.read(await Pn(l,r.questions,o))}catch(d){i=d}throw i}const bo=qe.forwarderAddress.toLowerCase(),je=e=>document.getElementById(e),ic=e=>new Promise(t=>void setTimeout(t,e));class cc{constructor(t,n,o){this.prices=t,this.tryIt=n,this.drawn=o}lang="en";shown=wt;address="";asked=0;busy=!1;last;own=!1;begin(t){this.lang=t;const n=je("address");n.value=this.address,je("find").onsubmit=o=>{o.preventDefault(),this.search(n.value)},n.onfocus=()=>n.select(),n.oninput=()=>this.complain(""),je("pot").onclick=()=>{n.value=qe.forwarderAddress,this.search(n.value)},je("whose").onclick=o=>{o.target.closest("#tryit")&&this.tryIt()},this.asking(this.busy),this.show(this.shown,this.own)}asking(t){this.busy=t,je("go").setAttribute("aria-busy",String(t))}forget(){this.last=void 0,this.own&&this.show(wt)}traded(t,n,o){const s=(t.trail??[]).filter(l=>l.kind==="trade"&&!!l.paid&&!!l.got).reverse();if(!s.length||s[0].at===this.last&&!this.own)return;this.last=s[0].at;const a=t.given,r=t.cash+t.positions.reduce((l,d)=>l+d.amount*(n[d.symbol]??0),0),i=[...t.positions.map(({symbol:l,amount:d})=>({symbol:l,amount:d})),{symbol:oe,amount:t.cash}];this.show(l=>Pi(l,{came:a,trades:s.map(d=>({...d,at:o(d.at)})),holds:i,change:Ye((r/a-1)*100)}),!0)}show(t,n=!1){this.shown=t,this.own=n;const o=t(this.lang);je("whose").innerHTML=Ps(o),je("answers").innerHTML=Ts(this.lang,o),this.drawn()}complain(t){je("oops").textContent=t,je("address").toggleAttribute("aria-invalid",!!t)}async search(t){const{odd:n}=J[this.lang].look,o=je("address"),s=Xi(t);if(s.is!=="address"){(s.is==="words"||s.is==="key")&&(o.value=""),this.complain(s.is==="length"?n.length(t.trim().length-2):n[s.is]);return}const{address:a}=s,r=++this.asked;this.complain(""),o.value=this.address=a,matchMedia("(pointer: coarse)").matches&&o.blur(),this.asking(!0);const[i,l]=await Promise.all([rc(a,qe,{past:a!==bo}).catch(()=>{}),Promise.race([this.prices.prices(qe.tokens.map($=>$.symbol)),ic(3e3)]).then($=>$??{},()=>({}))]);if(r!==this.asked)return;this.asking(!1),this.show($=>i?(a===bo?Ni:Bi)($,a,i,l):Ei($,a));const{top:d,bottom:h}=je("find").getBoundingClientRect();h>0&&d<innerHeight&&je("find").scrollIntoView()}}const Ut=document.documentElement,X=e=>document.getElementById(e),yo=document.querySelector("meta[name=bot]"),dc={on:yo.content==="yes",link:yo.dataset.link},Rs=new Ma(qe);let $e=Ut.lang==="ko"?"ko":"en",Ee,jt,$t=Dt,$n=0,On=!1;const on=e=>String(e).padStart(2,"0"),Hs=(e,t=!1)=>{const n=new Date(e);return`${on(n.getHours())}:${on(n.getMinutes())}${t?`:${on(n.getSeconds())}`:""}`},wo=e=>e?`${e.symbol===oe?Ze(e.amount):kt(e.amount)} ${_e(e.symbol,$e).short}`:"";function Ln(e,t){e.dataset.at=t;for(const n of e.querySelectorAll("button"))n.setAttribute("aria-pressed",String(n.dataset.at===t))}function sn(e,t){const n=X(e);n.onclick=o=>{const s=o.target.closest("button");s&&(Ln(n,s.dataset.at),t(s.dataset.at))}}function kn(e){e&&Ee.others(),Ln(X("eyes"),e?"1":"0"),X("in").classList.toggle("shut",e),X("own").textContent=J[$e].hero[e?"shut":"own"];for(const t of["log","guide","chips","ask"])X(t).inert=e}function lc(e,t=!0){const n=J[$e].hero,o=X("slips");for(o.insertAdjacentHTML("beforeend",In($e,{time:Hs(e.at,!0),note:t?n.now:"",paid:wo(e.paid),got:wo(e.got)}));o.children.length>3;)o.firstElementChild.remove();X("outcap").textContent=n.outYours,X("outnote").innerHTML=`<a href="#seen">${n.found}${ke("down",16,2.6)}</a>`;const s=o.lastElementChild.querySelector("small");setTimeout(()=>s?.remove(),6e4)}const uc=e=>(e.book?.trail??[]).filter(t=>t.kind==="trade");function go(e){let t;const n=o=>{const s=uc(Ee);for(const a of s.slice(s.indexOf(t)+1).slice(-3))lc(a,o);t=s.at(-1)};Ee=new Qi({log:X("log"),guide:X("guide"),chips:X("chips"),prices:X("prices")},$e,Rs,()=>{n(!0),X("fall").innerHTML=Ds($e,Ee.falls),Ee.book&&vn.traded(Ee.book,Ee.rates,Hs)},e),n(!1),Ee.start()}function Pt(){kn(!1),X("in").scrollIntoView()}const vn=new cc(wn,()=>{Pt(),Ee.say(J[$e].chat.first[0])},pc);function Ys(e){const t=document.createElement("dialog");t.className="cinema",t.setAttribute("aria-label",J[$e].film.name),t.innerHTML=Ci($e),t.onclick=n=>{(n.target===t||n.target.closest("button"))&&t.close()},t.onclose=()=>t.remove(),document.body.append(t),t.showModal(),e&&t.querySelector("video").play().catch(()=>{})}function hc(){const e=X("wait"),t=Dt,n=o=>{!e.isConnected||On||js.matches||($t=o,e.value=String(o),ft(),o<t&&setTimeout(n,620,o+1))};new IntersectionObserver((o,s)=>{o[0].isIntersecting&&(s.disconnect(),n(0))},{threshold:1}).observe(e)}function an(){On=!0,X("verdict").setAttribute("aria-live","polite")}function ft(){const e=Cn($e,$t,$n,jt);X("waited").textContent=e.waited,X("wait").setAttribute("aria-valuetext",e.waited),X("wait").style.setProperty("--at",String($t/6)),X("verdict").innerHTML=e.say,X("meter").dataset.level=e.level,X("crowd").innerHTML=e.crowd,X("dots").textContent=e.dots,X("counted").textContent=e.counted}function qs(){for(const[e,t]of Object.entries(Os($e,jt)))X(`${e}-room`).innerHTML=t;X("few").textContent=Us($e,jt)}const _s=new IntersectionObserver(e=>{for(const t of e)t.isIntersecting&&(t.target.classList.add("draw"),_s.unobserve(t.target))});function pc(){for(const e of document.querySelectorAll(".answer.hidden, .who tr:last-child"))_s.observe(e)}function mc(){try{return localStorage.getItem("seed-v1")!==null}catch{return!1}}const $o=new IntersectionObserver(([e])=>X("bar").classList.toggle("past",!e.isIntersecting&&e.boundingClientRect.top<innerHeight/2),{rootMargin:"-56px 0px 0px"});function ko(e,t){const n=()=>{const[o,s,a]=t?[e.scrollLeft,e.clientWidth,e.scrollWidth]:[e.scrollTop,e.clientHeight,e.scrollHeight];e.classList.toggle("before",o>2),e.classList.toggle("after",o+s<a-2)};e.onscroll=n,new ResizeObserver(n).observe(e),new MutationObserver(n).observe(e,{childList:!0,subtree:!0,attributeFilter:["open"]})}function zs(){X("have").classList.toggle("gone",!mc());const e=document.querySelector("h1");document.fonts.ready.then(()=>setTimeout(()=>e.classList.add("struck"),2600)),$o.disconnect(),$o.observe(document.querySelector(".hero .ways")),X("back").onclick=Pt,ko(X("log"),!1),ko(X("chips"),!0);const t=X("links");X("menu").onclick=()=>t.style.setProperty("--y",`${X("menu").getBoundingClientRect().bottom+6}px`),t.onclick=()=>{"popover"in t&&t.matches(":popover-open")&&t.hidePopover()},sn("eyes",o=>kn(o==="1"));for(const o of document.querySelectorAll("a.film"))o.onclick=s=>{s.preventDefault(),Ys(!0)};X("try").onclick=()=>{X("in").classList.contains("shut")&&kn(!1)},X("again").onclick=()=>{X("slips").innerHTML="",X("outcap").textContent=J[$e].hero.out,X("outnote").textContent=J[$e].hero.outNote,vn.forget(),Ee.stop(),go()},X("ask").onsubmit=o=>{o.preventDefault();const s=X("line");Ee.say(s.value),s.value=""},X("lang").onclick=()=>{$e=$e==="ko"?"en":"ko";try{localStorage.setItem("lang-v1",$e)}catch{}Ks(),X("lang").focus({preventScroll:!0})};const n=X("wait");n.value=String($t),Ln(X("size"),String($n)),On&&an(),n.oninput=()=>{an(),$t=Number(n.value),ft()},sn("size",o=>{an(),$n=Number(o),ft()}),sn("crowdeyes",o=>X("hidden").classList.toggle("others",o==="1")),ft(),qs(),hc(),X("fall").onclick=()=>{Pt(),Ee.drop()};for(const o of document.querySelectorAll(".notes .veil"))o.onclick=()=>$s(o.closest("li"));for(const o of document.querySelectorAll("[data-coin]"))o.onclick=()=>{Pt(),Ee.pick(o.dataset.coin)};vn.begin($e),go(Ee)}function Ks(){Ut.lang=$e,document.title=J[$e].title,X("page").innerHTML=Gi($e,dc),Ut.classList.remove("hold"),zs()}const vo=matchMedia("(prefers-color-scheme: dark)");vo.addEventListener("change",()=>Ut.dataset.theme=vo.matches?"dark":"light");$e==="en"&&X("page").childElementCount?zs():Ks();location.hash==="#film"?Ys(!1):location.hash&&performance.getEntriesByType("navigation").some(e=>e.type==="navigate")&&document.fonts.ready.then(()=>requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:"instant"})));async function Gs(){jt=Lo(await Rs.read()),ft(),qs()}const Vs=(e,t)=>setInterval(()=>void(document.hidden||t().catch(()=>{})),e);Gs().catch(()=>{});Vs(6e5,Gs);Vs(2e4,()=>Ee.tick());
