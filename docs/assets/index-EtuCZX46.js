(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function n(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(s){if(s.ep)return;s.ep=!0;const a=n(s);fetch(s.href,a)}})();const Y=e=>e.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),Pa={lt:"<",gt:">",amp:"&",quot:'"',nbsp:" "},re=e=>`<tg-spoiler>${e}</tg-spoiler>`,Ma=e=>e.includes("<tg-spoiler>"),Vo=e=>e.replace(/<\/?tg-spoiler>/g,""),Na=e=>e.replace(/<br\s*\/?>/g," ").replace(/<[^>]*>/g,"").replace(/&(?:#(\d+)|(\w+));/g,(t,n,o)=>n?String.fromCodePoint(Number(n)):Pa[o]??t),Ba={plus:"M12 5v14M5 12h14",minus:"M5 12h14",down:"M12 4v15m0 0 6.5-6.5M12 19l-6.5-6.5",out:"M6 18 18 6m0 0H8.5M18 6v9.5",back:"M15 5l-7 7 7 7",chev:"M9 6l6 6-6 6",dn:"M7 10l5 5 5-5",x:"M6 6l12 12M18 6 6 18",check:"M5 12.5l4.5 4.5L19 7.5",copy:"M9 9h10v10H9zM5 15V5h10",eye:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",blind:"M9.8 5.8A8.7 8.7 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-2.5 3.2M6.2 7.7A15.4 15.4 0 0 0 2.5 12S6 18.5 12 18.5c1.8 0 3.3-.6 4.6-1.4M10.2 10.3a2.5 2.5 0 0 0 3.5 3.5M4 4l16 16",bell:"M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2.2 2.2 0 0 0 4 0",dots:"M5 12h.01M12 12h.01M19 12h.01",set:"M4 7.5h7.5M16.5 7.5H20M4 16.5h3.5M12.5 16.5H20M14 5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM10 14a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",lock:"M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3",key:"M15.5 4a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM12.3 11.7 4.5 19.5M7 17l2.5 2.5M9.6 14.4l2 2",del:"M9 6h11v12H9l-6-6zM12.5 9.5l4 5m0-5-4 5",swap:"M7 4v15m0 0-3.5-3.5M7 19l3.5-3.5M17 20V5m0 0-3.5 3.5M17 5l3.5 3.5",search:"M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM16 16l4 4",pen:"M5 19l1-4L16.5 4.5l3 3L9 18zM14 7l3 3",alert:"M12 4.5 21 19.5H3zM12 10v4.5M12 17h.01",wait:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4.5l3 2",up:"M12 20V5m0 0-6.5 6.5M12 5l6.5 6.5",again:"M19 12a7 7 0 1 1-2.2-5.1M19 4v4.5h-4.5",play:"M8 5.8v12.4L18 12z",menu:"M4 8.5h16M4 15.5h16",scan:"M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M4 12h16"},so=/^(?:수(?:는|도|만)?|때(?:는|도|만|마다|까지)?|뒤(?:에|로)?|번(?:에|만|째)?|데|지|중|것\S*)[.,]?$/,Ia=(e,t)=>so.test(t)||/^[“‘(]?\p{Script=Hangul}$/u.test(e)&&!so.test(e)&&(e==="만"||!/^\d/.test(t))||/\d$/.test(e)&&/^\p{L}/u.test(t),Ea=7,Oa=e=>[...e].reduce((t,n)=>t+(/\p{Script=Hangul}/u.test(n)?.87:/\p{Lu}/u.test(n)?.72:/[\p{Ll}\d]/u.test(n)?.63:.3),0);function Ca(e,t){const n=e.split(" ");let o=n[0];return n.reduce((s,a,r)=>{const i=Ia(t&&r===1?"":n[r-1],a)&&Oa(`${o} ${a}`)<=Ea;return o=i?`${o} ${a}`:a,`${s}${i?" ":" "}${a}`})}const ve=e=>e.replace(/(<[^>]*>|^)([^<]+)/g,(t,n,o)=>n+Ca(o,n.startsWith("</")).replace(/([”’)%])(?=\p{Script=Hangul})/gu,"$1⁠")),xe=(e,t=24,n=2)=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true" style="--i:${t};stroke-width:${n}"><path d="${Ba[e]}"/></svg>`,on=(e,t=9.2)=>`<i class="bar" role="img" aria-label="${e}" style="width:calc(${t}em * var(--zoom, 1))"></i>`,Ze=(e,t,n="")=>`<div class="kv"${n?` id="${n}"`:""}><span>${e}</span><span>${t}</span></div>`,Tt=(e="",t="")=>`<span class="disc${t?` ${t}`:""}" aria-hidden="true">${e?`<i>${e.replace(/\ufe0f/g,"")}</i>`:""}</span>`,La="M12 6h40a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H30L16 60V50h-4a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z",Da="M17 22h30a5 5 0 0 1 5 5v2a5 5 0 0 1-5 5H17a5 5 0 0 1-5-5v-2a5 5 0 0 1 5-5z",Kn=(e=30)=>`<svg viewBox="0 0 64 64" width="${e}" height="${e}" aria-hidden="true"><path d="${La}" fill="#c4fc50"/><path d="${Da}" fill="#131313"/></svg>`,Ua="seed-v1",ja="lang-v1",Qo={get(e){try{return localStorage.getItem(e)}catch{return null}},set(e,t){try{return localStorage.setItem(e,t),!0}catch{return!1}},drop(e){try{localStorage.removeItem(e)}catch{}},dropAll(e){try{const t=Array.from({length:localStorage.length},(n,o)=>localStorage.key(o));for(const n of t)n.endsWith(e)&&this.drop(n)}catch{}},read(e){try{return JSON.parse(this.get(e)??"null")}catch{return null}},write(e,t){return this.set(e,JSON.stringify(t))}},Wa=[{chain:"bsc",chainId:56,caip2ChainId:"eip155:56",enabled:!0,testnet:!1,protocolAdapterAddress:"0x96F77C57a9fD3C3bD9fa249dEd3D81335BFD053b",trivialLogicVerifyingKey:"f89e46714963f36128f3954890e30e6c85212c3a33c57714664d85741e7cc78e",transferLogicVerifyingKey:"bcab4a348e091a47923a602d09d79077ff8a31f227355c9acdf628b6900db9f3",forwarderAddress:"0x4902fdf89caa9f5957892367fe6ef2fa65daa607",percentageFee:0,feeDiscoveryPk:"02fd2a878febe36d6f57169e690bcaf8a928c677e41c6e6217a605d6a4b89a960d",feeEncryptionPk:"023b99eaf171f57ff084294bdaf344b38b432a33b3e1398d750b3ce37ff3f269dd",feeAuthorityPk:"03686d8de6a67b1a968341f0905262a14390ed15fe3cd162ceb81b3d4fdf47fd5c",feeNullifierKeyCommitment:"74df491f5ab2a755887cb75e4c6d6562d237bd13a9ae72f9539e6cd290de994b",genericCallForwarderAddress:"0xd6809e7fee86a353986ddda268d081559b722bcc",genericCallLogicVerifyingKey:"3f3c5332e8a24ab34a30884f6761e1cb4eca8293f991e5a3a141b8e5a3ccf09f",tokens:[{symbol:"USDC",name:"USD Coin",decimals:18,address:"0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"ETH",name:"Ethereum Token",decimals:18,address:"0x2170ed0880ac9a755fd29b2688956bd959f933f8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USDT",name:"Tether USD",decimals:18,address:"0x55d398326f99059ff775485246999027b3197955",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"XAN",name:"Anoma",decimals:18,address:"0x7427bd9542e64d1ac207a540cfce194b7390a07f",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"XAUM",name:"Matrixdock Gold",decimals:18,address:"0x23ae4fd8e7844cdbc97775496ebd0e8248656028",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WBNB",name:"Wrapped BNB",decimals:18,address:"0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"LINK",name:"Chainlink",decimals:18,address:"0xf8a0bf9cf54bb92f17374d9e9a321e6a111a51bd",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"UNI",name:"Uniswap",decimals:18,address:"0xbf5140a22578168fd562dccf235e5d43a02ce9b1",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"AAVE",name:"Aave",decimals:18,address:"0xfb6115445bff7b52feb98650c87f44907e58f802",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"USDe",name:"Ethena USDe",decimals:18,address:"0x5d3a1ff2b6bab83b63cd9ad0787074081a52ef34",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WLFI",name:"World Liberty Financial",decimals:18,address:"0x47474747477b199288bf72a1d702f7fe0fb1deea",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USD1",name:"World Liberty Financial USD",decimals:18,address:"0x8d0d000ee44948fc98c9b98a4fa4921476f08b0d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"PEPE",name:"Pepe",decimals:18,address:"0x25d887ce7a35172c62febfd67a1856f20faebb00",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"币安人生",name:"BinanceLife",decimals:18,address:"0x924fa68a0fc644485b8df8abfa0a41c2e7744444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"FLOKI",name:"Floki",decimals:9,address:"0xfb5b838b6cfeedc2873ab27866079ac55363d37e",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"CHEEMS",name:"Cheems",decimals:18,address:"0x0df0587216a4a1bb7d5082fdc491d93d2dd4b413",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"$BANANA",name:"Banana For Scale",decimals:18,address:"0x3d4f0513e8a29669b960f9dbca61861548a9a760",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"BABYDOGE",name:"Baby Doge Coin",decimals:9,address:"0xc748673057861a797275cd8a068abb95a902e8de",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"MUBARAK",name:"Mubarak",decimals:18,address:"0x5c85d6c6825ab4032337f11ee92a72df936b46f6",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"TUT",name:"Tutorial",decimals:18,address:"0xcaae2a2f939f51d97cdfa9a86e79e3f085b799f3",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"BROCCOLI",name:"Broccoli",decimals:18,address:"0x6d5ad1592ed9d6d1df9b93c793ab759573ed6714",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"哈基米",name:"Hajimi",decimals:18,address:"0x82ec31d69b3c289e541b50e30681fd1acad24444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"龙虾",name:"Lobster",decimals:18,address:"0xeccbb861c0dda7efd964010085488b69317e4444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"QQQB",name:"Invesqo QQQ",decimals:18,address:"0x205812cdbed920aff76c6580abd681a46d11efc7",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPCXB",name:"SpaceX",decimals:18,address:"0xbe9d156892e55e7154bcd3cb0fea677f9d3103e1",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPYB",name:"S&P 500 ETF",decimals:18,address:"0x7138b48df7d98d7e3cc221bfe7192d0a178182d8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"CRCLB",name:"Circle",decimals:18,address:"0x80f3d493ebce97e343c53d29a137942416b4ffc0",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"MUB",name:"Micron",decimals:18,address:"0xcdf2f3e0fa43c47a6662a91c9e4a7c5f69762699",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"TSLAB",name:"Tesla",decimals:18,address:"0x5b1910eaad6450e50f816082aa078c41f10c292f",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"NVDAB",name:"NVIDIA",decimals:18,address:"0x02fca66c1d1afb4e2a7884261eb00f63598a7436",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SNDKB",name:"Sandisk",decimals:18,address:"0x3ee4df61bd4f867e349beae8bfe07bc31b4850fb",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"MSTRB",name:"Strategy",decimals:18,address:"0xe87afb3076aeb0f9b14e368de8145ae6a2826a14",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"GMEB",name:"GameStop",decimals:18,address:"0x46ceefda28dd7207059ed19b0acdc026955bb15c",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"AAPLB",name:"Apple",decimals:18,address:"0x431a3bee82e2ca41e49895cbece5bb0f76a89b7a",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"BNCB",name:"CEA Industries",decimals:18,address:"0x4902c5ebc598265ed2212b559b042de8a5eeec3f",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"}],settings:{maxResources:50}}],Fa={configurations:Wa},Ra="bsc",ne="USDT",Xo=Fa;function Zo(e,t=Ra){const n=e.configurations.find(o=>o.chain===t&&o.enabled);if(!n)throw new Error(`AnomaPay does not list network "${t}" as enabled`);return n}const qa=/^0x[0-9a-f]{40}$/i,Ha=(e,t)=>e.toLowerCase().replace(/^0x/,"")===t.toLowerCase().replace(/^0x/,""),Ya=(e,t)=>e.find(n=>Ha(n.address,t)),Qe=e=>qa.test(e);function za(e){const t=Zo(Xo,e.chain).tokens;return e.tokens.filter(n=>{const o=Ya(t,n.address);return!o||!!o.swapProviders.length!=!!n.swapProviders.length})}function Jo(e){return e.tokens.filter(t=>t.swapProviders.length>0)}const ao={bnb:"WBNB",비앤비:"WBNB",비엔비:"WBNB",바이낸스코인:"WBNB",binancecoin:"WBNB",이더:"ETH",이더리움:"ETH",ether:"ETH",ethereum:"ETH",테더:"USDT",달러:"USDT",페페:"PEPE",플로키:"FLOKI",베이비도지:"BABYDOGE",침스:"CHEEMS",바나나:"$BANANA",banana:"$BANANA",무바라크:"MUBARAK",브로콜리:"BROCCOLI",튜토리얼:"TUT",하지미:"哈基米",하키미:"哈基米",hajimi:"哈基米",랍스터:"龙虾",lobster:"龙虾",바이낸스라이프:"币安人生",binancelife:"币安人生",금:"XAUM",골드:"XAUM",gold:"XAUM",아노마:"XAN",anoma:"XAN",월드리버티:"WLFI",worldliberty:"WLFI",체인링크:"LINK",링크:"LINK",유니스왑:"UNI",유니:"UNI",에이브:"AAVE",테슬라:"TSLAB",tesla:"TSLAB",엔비디아:"NVDAB",엔비:"NVDAB",nvidia:"NVDAB",애플:"AAPLB",apple:"AAPLB",스페이스x:"SPCXB",스페이스엑스:"SPCXB",spacex:"SPCXB",서클:"CRCLB",써클:"CRCLB",circle:"CRCLB",마이크론:"MUB",micron:"MUB",게임스탑:"GMEB",gamestop:"GMEB",샌디스크:"SNDKB",sandisk:"SNDKB",나스닥:"QQQB",nasdaq:"QQQB",에스앤피:"SPYB",sp500:"SPYB","s&p":"SPYB","s&p500":"SPYB",스트래티지:"MSTRB",마이크로스트래티지:"MSTRB",strategy:"MSTRB",microstrategy:"MSTRB",tsla:"TSLAB",nvda:"NVDAB",aapl:"AAPLB",spcx:"SPCXB",crcl:"CRCLB",mu:"MUB",gme:"GMEB",sndk:"SNDKB",qqq:"QQQB",spy:"SPYB",mstr:"MSTRB",bnc:"BNCB",cea:"BNCB",cea인더스트리:"BNCB"};function Pt(e,t){const n=t.trim().toLowerCase();if(!n)return;const o=s=>e.tokens.find(a=>a.symbol.toLowerCase()===s.toLowerCase());return o(n)??o(`$${n}`)??(Object.hasOwn(ao,n)?o(ao[n]):void 0)??e.tokens.find(s=>s.address.toLowerCase()===n)??e.tokens.find(s=>s.name.toLowerCase()===n)}function _a(e,t){const n=10n**BigInt(t),o=(e%n).toString().padStart(t,"0").replace(/0+$/,"");return`${e/n}${o?`.${o}`:""}`}const es=(e,t)=>Number(_a(e,t.decimals)),sn=e=>e.includes(".")?e.replace(/0+$/,"").replace(/\.$/,""):e,gt=e=>{const[t,n]=e.split(".");return t.replace(/\B(?=(\d{3})+(?!\d))/g,",")+(n===void 0?"":`.${n}`)},Ka=new Intl.NumberFormat("en-US",{useGrouping:!1,maximumFractionDigits:18}),ro=e=>Ka.format(e),un=(e,t)=>Math.floor(e*10**t*(1+1e-12))/10**t;function Ke(e){return e>0&&e<.01?sn(e.toFixed(Yt(e)-2)):gt(e.toFixed(2).replace(/\.00$/,""))}function Ga(e){return e>0&&e<.01?"<$0.01":`${e<0?"−":""}$${gt(Math.abs(e).toFixed(2))}`}const Yt=e=>Math.min(18,Math.max(2,3-Math.floor(Math.log10(e)))),ts=e=>e>0&&Number.isFinite(e)?gt(sn(e.toFixed(Yt(e)))):"0";function Ct(e){return e>=1e3?gt(Math.floor(e).toString()):e>=1?gt(sn(e.toFixed(4))):ts(e)}const me=e=>ts(e).replace(/\.\d$/,"$&0"),it={cash:e=>Ke(un(e,e>0&&e<.01?Yt(e)-2:2)),amount:e=>Ct(e>=1e3||!(e>0)?e:un(e,e>=1?4:Yt(e))),dollars:e=>Ga(e>=.01?un(e,2):e)};function ze(e){const t=gt(sn(Math.abs(e).toFixed(1)));return t==="0"?"0%":`${e>0?"+":"−"}${t}%`}const Va=e=>e.slice(-12),an=e=>`${e.slice(0,e.startsWith("0x")?6:4)}…${e.slice(-4)}`,ns=e=>e.replace(/[\s\u200B-\u200D\u2060\uFEFF]/g,""),Mn={USDT:{emoji:"💵",shelf:"cash"},USDC:{emoji:"💵",shelf:"cash"},USD1:{emoji:"💵",shelf:"cash"},USDe:{emoji:"💵",shelf:"cash"},WBNB:{emoji:"🔶",shelf:"coin",short:"BNB",name:"BNB",ko:"비앤비"},ETH:{emoji:"💎",shelf:"coin",name:"Ethereum",ko:"이더리움"},XAN:{emoji:"🕶️",shelf:"coin",name:"Anoma",ko:"아노마"},XAUM:{emoji:"🥇",shelf:"coin",name:"Gold",ko:"금",named:!0},LINK:{emoji:"🔗",shelf:"coin",name:"Chainlink",ko:"체인링크"},UNI:{emoji:"🦄",shelf:"coin",name:"Uniswap",ko:"유니스왑"},AAVE:{emoji:"👻",shelf:"coin",name:"Aave",ko:"에이브"},WLFI:{emoji:"🦅",shelf:"coin",name:"World Liberty",ko:"월드리버티"},PEPE:{emoji:"🐸",shelf:"meme",name:"Pepe",ko:"페페"},FLOKI:{emoji:"🐕",shelf:"meme",name:"Floki",ko:"플로키"},CHEEMS:{emoji:"🐶",shelf:"meme",name:"Cheems",ko:"침스"},BABYDOGE:{emoji:"🐾",shelf:"meme",name:"Baby Doge",ko:"베이비도지"},$BANANA:{emoji:"🍌",shelf:"meme",short:"BANANA",name:"Banana",ko:"바나나"},MUBARAK:{emoji:"🌙",shelf:"meme",name:"Mubarak",ko:"무바라크"},TUT:{emoji:"🎓",shelf:"meme",name:"Tutorial",ko:"튜토리얼"},BROCCOLI:{emoji:"🥦",shelf:"meme",name:"Broccoli",ko:"브로콜리"},币安人生:{emoji:"🌴",shelf:"meme",short:"BinanceLife",name:"BinanceLife (币安人生)",ko:"바이낸스라이프"},哈基米:{emoji:"🐱",shelf:"meme",short:"Hajimi",name:"Hajimi (哈基米)",ko:"하지미"},龙虾:{emoji:"🦞",shelf:"meme",short:"Lobster",name:"Lobster (龙虾)",ko:"랍스터"},QQQB:{emoji:"📊",shelf:"stock",name:"Nasdaq 100",ko:"나스닥 100"},SPYB:{emoji:"🏛️",shelf:"stock",name:"S&P 500",ko:"S&P 500"},TSLAB:{emoji:"🚗",shelf:"stock",name:"Tesla",ko:"테슬라"},NVDAB:{emoji:"🎮",shelf:"stock",name:"NVIDIA",ko:"엔비디아"},AAPLB:{emoji:"🍎",shelf:"stock",name:"Apple",ko:"애플"},SPCXB:{emoji:"🚀",shelf:"stock",name:"SpaceX",ko:"스페이스X"},CRCLB:{emoji:"⭕",shelf:"stock",name:"Circle",ko:"서클"},MUB:{emoji:"🧠",shelf:"stock",name:"Micron",ko:"마이크론"},SNDKB:{emoji:"💾",shelf:"stock",name:"Sandisk",ko:"샌디스크"},MSTRB:{emoji:"🟠",shelf:"stock",name:"Strategy",ko:"스트래티지"},GMEB:{emoji:"🕹️",shelf:"stock",name:"GameStop",ko:"게임스탑"},BNCB:{emoji:"🏦",shelf:"stock",name:"CEA Industries",ko:"CEA 인더스트리"}};function Ge(e,t="en",n){if(Qe(e))return{symbol:e,emoji:"🪙",shelf:"coin",short:an(e),name:t==="ko"?"목록에 없는 코인":"a coin that is not on the list",named:!1};const o=Object.hasOwn(Mn,e)?Mn[e]:void 0,s=o?.short??e,a=(t==="ko"?o?.ko:void 0)??o?.name??n?.name??e,r=o?.shelf??(n?.kind==="bstock"?"stock":"coin");return{symbol:e,emoji:o?.emoji??"🪙",shelf:r,short:s,name:a,named:o?.named??r==="stock"}}const we=e=>e.named?e.name:e.short,os=(e,t)=>Qe(t.symbol)?`${t.name} (${t.short})`:`${t.symbol===ne?Ke(e):Ct(e)} ${t.short}`;function Nn(e,t,n="en"){const o=Object.keys(Mn),s=a=>o.includes(a)?o.indexOf(a):o.length;return Jo(e).map(a=>Ge(a.symbol,n,a)).filter(a=>a.shelf===t).sort((a,r)=>s(a.symbol)-s(r.symbol))}class Qa extends Error{constructor(t){super(`No answer within ${Math.round(t/1e3)} seconds`),this.name="NoAnswer"}}const ht=e=>new Promise(t=>void setTimeout(t,e));async function ss(e,t,n){const o=new AbortController,s=()=>o.abort();let a;const r=new Promise((i,l)=>{a=setTimeout(()=>{l(new Qa(e)),s()},e)});try{return await Promise.race([t(o.signal),r])}finally{clearTimeout(a)}}const Xa=["https://bsc-rpc.publicnode.com","https://bsc-dataseed.bnbchain.org","https://bsc-dataseed1.binance.org"],Za="https://bnb-mainnet.g.alchemy.com/public",io=["https://bsc.rpc.sentio.xyz","https://bsc.api.pocket.network"];class Bn extends Error{}async function Gn(e,t,n){const o=await ss(8e3,async s=>{const a=JSON.stringify(t.map((i,l)=>({jsonrpc:"2.0",id:l,...i}))),r=await n(e,{method:"POST",headers:{"content-type":"application/json"},body:a,signal:s});if(r.status===429)throw new Bn("a node refused: 429");if(!r.ok)throw new Error(`a node refused: ${r.status}`);return[await r.json()].flat()});if(o.some(s=>s?.error&&(s.error.code===429||/rate.limit/i.test(String(s.error.message)))))throw new Bn("a node refused: 429");return t.map((s,a)=>{const r=o.find(i=>i?.id===a);if(!r?.result)throw new Error(r?.error?.message??"a node left an answer out");return r.result})}const zt="0xcA11bde05977b3631167028862bE2a173976CA11",Ja="0f28c97d",er="4d2301cc",Xe=e=>(typeof e=="number"?e.toString(16):e.replace(/^0x/,"").toLowerCase()).padStart(64,"0");function as(e){const t=e.map(([s,a])=>Xe(s)+Xe(64)+Xe(a.length/2)+a.padEnd(Math.ceil(a.length/64)*64,"0"));let n=32*t.length;const o=t.map(s=>{const a=Xe(n);return n+=s.length/2,a});return`0x252dba42${Xe(32)}${Xe(t.length)}${o.join("")}${t.join("")}`}function rs(e,t){const n=typeof e=="string"?e.slice(2):"",o=a=>{const r=n.slice(a*64,a*64+64);if(!/^[\da-f]{64}$/i.test(r))throw new Error("a node answered with something else");return Number(BigInt(`0x${r}`))};if(o(2)!==t)throw new Error("a node answered with something else");const s=Array.from({length:t},(a,r)=>{const i=3+o(3+r)/32,l=(i+1)*64,d=l+o(i)*2;if(!(d<=n.length))throw new Error("a node answered with something else");return n.slice(l,d)});return{block:o(0),said:s}}const tr=[{url:io[0],most:5},{url:io[1],most:50}],nr=[{every:4e3,times:48},{every:16e3,times:84},{every:192e3,times:35}],or=200;function sr(e){const t=o=>Math.floor((e-or)/o),n=nr.flatMap(({every:o,times:s})=>Array.from({length:s},(a,r)=>(t(o)-r)*o));return[...new Set(n)].filter(o=>o>0).sort((o,s)=>o-s)}const co=864e5;function is(e){const{at:t,total:n}=e.at(-1),o=s=>n-e.find(a=>a.at>=t-s).total;return{total:n,day:o(co),week:o(7*co)}}function ar(e,t,n){const o=(s,a)=>s&&a&&s.at<a.at?[s,a]:void 0;return{inner:o(e.find(s=>s.at>=t),e.findLast(s=>s.at<=n)),outer:o(e.findLast(s=>s.at<=t),e.find(s=>s.at>=n))}}const rr=e=>as([[e,"c44956d1"],[zt,Ja]]);function ir(e){const{block:t,said:[n,o]}=rs(e,2);if(!n)return{block:t};if(n.length!==64||o.length!==64)throw new Error("a node answered with something else");return{block:t,mark:{at:+`0x${o}`*1e3,total:+`0x${n}`}}}const lo=54e4,cr=36e5;class dr{constructor(t,n={}){this.chain=t,this.o=n,this.fetchFn=n.fetchFn??((o,s)=>fetch(o,s)),this.nodes=n.nodes??tr,this.now=n.now??Date.now,this.began=this.now()}known=new Map;of="";last;began;asking;fetchFn;nodes;now;within(t){return this.last&&Math.abs(this.now()-this.last.at)<t?this.last.marks:void 0}get marks(){return this.within(cr)}get countedAt(){return this.last?.at??this.began}async read(){const t=this.within(lo);if(t)return t;this.asking??=this.count().finally(()=>this.asking=void 0);try{return await this.asking}catch(n){if(this.marks)return this.marks;throw n}}async quietly(){return this.within(lo)??await this.handed()??this.marks}async handed(){const t=await this.o.first?.().catch(()=>{});if(t?.length)return this.last={marks:t,at:this.now()},t}async count(){const t=await this.handed();if(t)return t;this.of!==this.chain.protocolAdapterAddress&&this.known.clear(),this.of=this.chain.protocolAdapterAddress;const[{block:n,mark:o}]=await this.ask(["latest"]);if(!o)throw new Error("there is no such contract");this.o.onTime?.(o.at);const s=sr(n),a=s.filter(l=>!this.known.has(l)),r=new Map([...this.known,...(await this.ask(a)).map(({block:l,mark:d})=>[l,d])]);this.known=new Map(s.map(l=>[l,r.get(l)]));const i=[...this.known.values(),o].filter(l=>l!==void 0);if(i.some((l,d)=>d>0&&(l.at<=i[d-1].at||l.total<i[d-1].total)))throw this.known.clear(),new Error("the counts do not fit together");return this.last={marks:i,at:this.now()},i}async ask(t){let n;for(const{url:o,most:s}of this.nodes){const a=Array.from({length:Math.ceil(t.length/s)},(r,i)=>t.slice(i*s,(i+1)*s));try{return(await Promise.all(a.map(r=>this.askNode(o,r)))).flat()}catch(r){n=r}}throw n}async askNode(t,n){const o=rr(this.chain.protocolAdapterAddress),s=await Gn(t,n.map(a=>({method:"eth_call",params:[{to:zt,data:o},a==="latest"?a:`0x${a.toString(16)}`]})),this.fetchFn);return n.map((a,r)=>{const i=ir(s[r]);if(a!=="latest"&&i.block!==a)throw new Error("a node answered for another block");return i})}}function lr(e){return/^ko\b/i.test(e??"")?"ko":"en"}const jt=new Map;function Lt(e,t){const n=e+JSON.stringify(t),o=jt.get(n);if(o)return o;jt.size>=1e3&&jt.clear();const s=new Intl.DateTimeFormat(e==="ko"?"ko-KR":"en-US",t);return jt.set(n,s),s}const uo=e=>e==="ko"?"Asia/Seoul":"UTC",ct="https://github.com/mycyi1994-hash/BinanceHACK",ur=1,hr=4,pr=2,Vn=e=>Math.round(e/pr),ho=20,cs=5,mr=100,ds=30,br=360,fr=["number","soon","alone","size","coin","few","crowd"];function yr(e,t){const n=(o,s)=>({level:o,clue:s,minutes:e,others:t});return e<(t===void 0?br:ds)?n("easy","soon"):t!==void 0&&t<cs?n("easy","alone"):t===void 0||t<mr?n("possible","few"):n("hard","crowd")}const ls=.1,us=e=>e?Math.min(.06,ls/e):.01,hs=.005,ps=(e,t,n,o)=>{const s=t===1?hs:.001;return e/t>=1-Math.max(s,n)&&e/t<=1+Math.max(s,o)};function wr({amount:e,cash:t,coin:n,withFee:o},s){const a=e/s,r=us(t),i=[1,.75,.5,.25].find(d=>ps(a,d,d===1&&!o?r:0,d<1&&o?r:0)),l=o?r:0;if(i&&!bs(e,l)){if(!(n&&Math.abs(a-1)>hs&&fs(e,l)))return{level:"easy",clue:"number",part:i};if(o)return{level:"possible",clue:"number",part:i}}return Math.abs(a-1)<=.1?{level:"possible",clue:"size"}:void 0}function gr({amount:e,cash:t,coin:n,withFee:o},s,a){const r=us(t),i=ps(e/s,1,Math.min(.06,r*(a+1)),0),l=bs(e,o?r:0)||n&&!o&&fs(e);return i&&!l?{level:"easy",clue:"number",part:"rest"}:void 0}const In=[10,12,...Array.from({length:18},(e,t)=>15+5*t)],Qn=e=>10**(Math.floor(Math.log10(e))-1),ms=(e,t,n)=>{const o=e/Qn(e);return o>=t*(1-1e-9)&&o<=t*(1+n+1e-9)},bs=(e,t=0)=>In.some(n=>ms(e,n,t)),fs=(e,t=0)=>ms(e,Math.floor(e/Qn(e)+1e-6),t);function rn(e,t,n=!1){if(!(e>0))return 0;const o=Qn(e),s=e/o+1e-9,a=t?n?Math.floor(s):Math.round(s):n?In.findLast(r=>r<=s):In.reduce((r,i)=>Math.abs(i-s)<Math.abs(r-s)?i:r);return Number((a*o).toPrecision(2))}const ys=(e,t,n)=>rn(e*(1-Math.max(.03,n?ls/n:0)),t,!0),En=[5,10,25,50],ws=30,gs=e=>e.kind==="in"?ur:hr;function Dt(e,t=ws){const n=[...e].sort((r,i)=>r.at-i.at),o=n.slice(-t),s=o.some(r=>r.kind==="in")?-1:n.findLastIndex(r=>r.kind==="in");if(s<0)return o;const a=n.slice(s+1,1-t).reduce((r,i)=>r+gs(i),n[s].gone??0);return[{...n[s],...a&&{gone:a}},...o.slice(1)]}const Xn=(e,t)=>Dt([...e??[],t]);function ks(e,t){const n=new Map(e.map(s=>[s.hash,s])),o=e.length<ws?-1/0:e[1].at;return t.filter(s=>s.at>o&&(!n.has(s.hash)||s.paid&&!n.get(s.hash).paid))}const kt=e=>e.paid?.symbol===ne?"buy":"sell",dt=e=>e.findLast(t=>t.kind==="trade"),$t=e=>e.kind==="trade"||e.open!==!1,On=e=>e.kind!=="trade",$s=e=>On(e)&&e.open===void 0,po=12e4;function kr(e,t,n,o){const{inner:s,outer:a}=ar(e,t,Math.min(n,e.at(-1).at)),r=([d,u])=>u.total-d.total,i=([d,u],g)=>o.reduce((E,O)=>O.at>d.at-g&&O.at<=u.at+g?E+gs(O):E,0),l=([d,u])=>o.reduce((g,E,O)=>E.gone&&u.at>E.at&&d.at<(o[O+1]?.at??1/0)?g+E.gone:g,0);return s?Math.max(0,r(s)-i(s,po)-l(s)):a&&r(a)-i(a,-po)<cs?0:void 0}const hn=e=>e.reduce((t,n)=>t+(n?.amount??0),0),$r=e=>[e.paid,e.got].find(t=>t?.symbol===ne)?.amount;function vr(e,t,n){const o=[],s=(B,N)=>{if(!B||!$t(B))return;const H=Math.max(0,Math.round((e.at-B.at)/6e4)),W=N(H);W&&o.push({later:e,earlier:B,tie:{minutes:H,...W}})},a=t.filter($t);s(a.at(-1),B=>B<ds?{level:"easy",clue:"soon",others:n(a.at(-1).at,e.at)}:void 0);const r=B=>s(B,N=>yr(N,n(B.at,e.at)));if(e.kind!=="in"&&r(a.findLast(B=>B.kind==="in")),e.kind==="out"&&r(a.findLast(B=>B.kind==="trade")),!e.paid)return o;const{symbol:i,amount:l}=e.paid,d={amount:l,cash:$r(e),coin:i!==ne,withFee:e.withFee},u=t.filter(B=>B.got?.symbol===i),g=t.filter(B=>B.paid?.symbol===i),E=u.filter(B=>B.at>(g.at(-1)?.at??-1/0));for(const B of[...u.map(N=>[N]),E]){const N=wr(d,hn(B.map(H=>H.got)));for(const H of B)s(H,()=>N)}const O=g.length?gr(d,hn(u.map(B=>B.got))-hn(g.map(B=>B.paid)),g.length):void 0;if(O)for(const B of[...u,...g])s(B,()=>({...O,level:i===ne?"possible":"easy"}));if(i!==ne)for(const B of u)s(B,()=>({level:"possible",clue:"coin"}));return o}const mo=({tie:e})=>({easy:0,possible:10,hard:20})[e.level]+fr.indexOf(e.clue);function vs(e,t,n){const o=e.flatMap((N,H)=>$t(N)?vr(N,e.slice(0,H),n):[]).sort((N,H)=>mo(N)-mo(H)),s=new Map(e.map(N=>[N,[]]));for(const N of o)for(const H of[N.later,N.earlier])s.get(H).push(N);const a=(N,H)=>N.later===H?N.earlier:N.later,r=N=>{const H=new Set(N);for(const W of H)for(const ie of s.get(W))ie.tie.level==="easy"&&H.add(a(ie,W));return H},i=N=>{const H=[{s:t,left:N,way:[]}],W=[new Set,new Set];W[N].add(t);for(const{s:ie,left:C,way:fe}of H){if(ie!==t&&On(ie))return fe;for(const w of s.get(ie)){const[b,A]=[a(w,ie),C-{easy:0,possible:1,hard:2}[w.tie.level]];A<0||W[A].has(b)||(W[A].add(b),H.push({s:b,left:A,way:[...fe,w]}))}}},l=r(e.filter(N=>$t(N)&&On(N))),d=new Map;for(const N of o)N.tie.level==="easy"&&l.has(N.later)&&!d.has(N.later)&&d.set(N.later,N);const u=(N,H)=>{for(const C of H)C.tie.level!=="hard"&&d.set(C.later,C);const W=new Set([t,...H.flatMap(C=>[C.later,C.earlier])]),ie=s.get(t).find(C=>C.tie.level==="easy"&&C.tie.clue==="number");return{asked:t,level:N,way:H,clues:d,twin:ie,more:[...l].filter(C=>C.kind==="trade"&&!W.has(C)).length}},g=i(0);if(g)return u("easy",g);const E=i(1);if(E)return u("possible",E);const B=[...r([t])].flatMap(N=>s.get(N)).filter(N=>N.tie.clue==="crowd").sort((N,H)=>N.tie.others-H.tie.others)[0];return B?u("hard",[B]):u("possible",[])}function xr({level:e,way:t,twin:n}){const o=e==="easy"?t[0]:n;if(!o)return;const{clue:s,part:a}=o.tie;return s==="number"?a===1||a==="rest"?"less":void 0:"wait"}const Ar=300;function pn(e,t,{marks:n,practice:o,plan:s}={}){const a=Dt(e,Ar),r=a.filter($t);if(!s&&r.length===0)return;const i=r.slice(r.findLastIndex(N=>N.kind==="in")+1),l=s?void 0:dt(i)??i.at(-1),d=l??{kind:"trade",...s,at:t},u=(N,H)=>n&&kr(n,N,H,o?[]:a),g=vs(l?a:[...a,d],d,u),E=[...g.way.flatMap(N=>[N.earlier,N.later]),d].filter(N=>N!==d||l),O=o?[]:["in","out"].filter(N=>E.some(H=>H.kind===N&&$s(H))),B=a.some(N=>N.kind==="in"&&N.open===!1);return{about:l?l.kind==="trade"?"trade":"payment":"now",unsure:O,within:B,...g}}const at=e=>Math.max(1,Vn(e)).toLocaleString("en-US"),Cn=e=>`about ${at(e)==="1"?"one deposit, payment or trade":`${at(e)} deposits, payments and trades`}`,mn=e=>{const[t,n]=e<90?[Math.max(1,e),"minute"]:e<2880?[Math.round(e/60),"hour"]:[Math.round(e/1440),"day"];return`${t} ${n}${t>1?"s":""}`},bn=e=>e<90?`${Math.max(1,e)}분`:e<2880?`${Math.round(e/60)}시간`:`${Math.round(e/1440)}일`,_t=({unsure:e,level:t})=>t==="hard"||!e.length?void 0:e.length>1?"both":e[0],ot=e=>e[0].toUpperCase()+e.slice(1),tt=e=>String(e).padStart(2,"0"),xs=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],As=["일요일","월요일","화요일","수요일","목요일","금요일","토요일"],Ss=e=>`${e}${e%10===1&&e!==11?"st":e%10===2&&e!==12?"nd":e%10===3&&e!==13?"rd":"th"}`,qe={b:{waitCrowd:"Tell me when I am better hidden",keepSome:"Sell nearly all instead"},when:e=>{const t=`${tt(e.hour)}:${tt(e.minute)}`;return e.every==="day"?`every day around ${t}`:e.every==="week"?`every ${xs[e.weekday??1]} around ${t}`:`every month on the ${Ss(e.monthday??1)} around ${t}`},eye:{verdict:{trade:{easy:"A stranger could easily link your last trade to you.",possible:"With a lucky guess, a stranger could link your last trade to you.",hard:"Going by time and amount, your last trade is hard to link to you."},payment:{easy:"A stranger could easily link your last payment to your deposit.",possible:"With a lucky guess, a stranger could link your last payment to your deposit.",hard:"Going by time and amount, your last payment is hard to link to your deposit."},now:{easy:"If you trade now, a stranger could easily link it to you.",possible:"If you trade now, a stranger could link it to you with a lucky guess.",hard:"If you trade now, time and amount alone hardly tell that it was you."}},ask:{trade:"Could a stranger link your last trade to you?",payment:"Could a stranger link your last payment to your deposit?",now:"If you traded right now, could a stranger link it to you?"},level:{easy:"Yes, easily.",possible:"With a lucky guess.",hard:"Hardly, going by time and amount."},clue:({earlier:e,tie:t})=>{const n=e.kind==="in"?"came in":kt(e)==="buy"?"was bought":"the sale brought";switch(t.clue){case"number":return t.part==="rest"?`all that was left ${e.kind==="in"?"of what came in":"after an earlier trade"}`:`${{1:"exactly as much as",.75:"three quarters of what",.5:"half of what",.25:"a quarter of what"}[t.part]} ${n}`;case"size":return`about as much as ${n}`;case"coin":return"the same coin as in an earlier trade";default:return`${mn(t.minutes)} after ${{in:"the deposit",trade:"another trade",out:"a payment"}[e.kind]}${t.clue==="alone"?", almost no other users in between":""}`}},why:e=>{const t=_t(e);return qe.eye.reason(e)+(t?` ${qe.eye.inside[t]}`:"")},inside:{in:"If your money came from another AnomaPay account, a stranger cannot see that it came in.",out:"If the money went to another AnomaPay account, a stranger cannot see that it left.",both:"If the money only went between AnomaPay accounts, a stranger cannot see that."},reason:({about:e,unsure:t,within:n,way:[o,...s]})=>{if(!o)return n?"Your money came from another AnomaPay account. When it was put into that one cannot be seen from here.":"I have not seen money come in, so I cannot compare.";const{earlier:a,later:r,tie:i}=o,l=e!=="now",d=mn(i.minutes),u=l?"In between, other users made":"Since the money went in, other users have made";if(i.clue==="crowd")return`${u} ${Cn(i.others)}. Only those that could be mistaken for yours hide you.`;if(a.kind==="trade"&&r.kind==="out"&&e==="trade")return i.clue==="number"||i.clue==="size"?`What it brought was paid out${t.includes("out")?"":" to an address"} afterwards.`:`${d} later money was paid out${t.includes("out")?"":" to an address"}.`;if(s.length||a.kind!=="in")return`It ${l?"was":"would be"} ${qe.eye.clue(o)}, and that ${a.kind==="in"?"deposit":a.kind==="out"?"payment":kt(a)==="buy"?"purchase":"sale"} ${s.every(g=>g.tie.level==="easy")?"is easy to link to you":"could be linked to you with a lucky guess"}.`;switch(i.clue){case"number":return`It ${l?"took":"would take"} ${qe.eye.clue(o)}. A number like that can be found again, however long you wait.`;case"soon":return l?`It came only ${d} after the money went in.`:`The money went in only ${d} ago.`;case"alone":return l?`It came ${d} after the money went in, and as far as I can count, almost nobody else used AnomaPay in between.`:`The money went in ${d} ago, and as far as I can count, almost nobody else has used AnomaPay since.`;case"few":return i.others===void 0?`How many other users ${l?"were active in between":"have been active since the money went in"} is not known right now.`:`${u} only ${Cn(i.others)}. That is not many.`;default:return`It ${l?"was":"would be"} ${qe.eye.clue(o)}, and that is a hint.`}},more:e=>e===1?"One other trade is easy to link to you.":`${e} other trades are easy to link to you.`,twin:e=>`This is ${qe.eye.clue(e)}, so a stranger can match the two records.`,short:e=>{const{level:t,way:n,twin:o}=e,s=o&&t!=="easy"?qe.eye.twin(o):"";return n.length?[{easy:"Easy to link to you.",possible:"A lucky guess could link it to you.",hard:"Hard to link to you."}[t],[qe.eye.provided(e),s||(t==="hard"?"":qe.eye.brief(n[0]))].filter(Boolean).join(" ")]:[s,""]},provided:e=>{const t=_t(e);return t?{in:"That is if your money came from an ordinary address.",out:"That is if the money went to an ordinary address.",both:"That is if ordinary addresses were at the other end."}[t]:""},brief:e=>{const{earlier:t,tie:n}=e;return t.kind!=="in"||n.clue==="number"||n.clue==="size"?`${ot(qe.eye.clue(e))}.`:n.clue==="soon"?`The money went in only ${mn(n.minutes)} ago.`:n.clue==="alone"?"Almost nobody else has used AnomaPay since the money went in.":n.others===void 0?"How many other users were active since is not known right now.":`Only about ${at(n.others)} deposits, payments and trades by others since the money went in.`},unreal:"If this were real money:"}},He={b:{waitCrowd:"숨기 좋을 때 알려 주기",keepSome:"거의 전부만 팔기"},when:e=>{const t=`${tt(e.hour)}:${tt(e.minute)}`;return e.every==="day"?`매일 ${t}쯤`:e.every==="week"?`매주 ${As[e.weekday??1]} ${t}쯤`:`매달 ${e.monthday??1}일 ${t}쯤`},eye:{verdict:{trade:{easy:"마지막 거래는 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"마지막 거래는 누가 했는지 남이 짐작으로 맞힐 수도 있습니다.",hard:"마지막 거래는 시각과 금액만으로는 누가 했는지 알기 어렵습니다."},payment:{easy:"마지막 송금은 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"마지막 송금은 누가 했는지 남이 짐작으로 맞힐 수도 있습니다.",hard:"마지막 송금은 시각과 금액만으로는 누가 했는지 알기 어렵습니다."},now:{easy:"지금 거래하면 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"지금 거래하면 누가 했는지 남이 짐작으로 맞힐 수도 있습니다.",hard:"지금 거래해도 시각과 금액만으로는 누가 했는지 알기 어렵습니다."}},ask:{trade:"마지막 거래를 누가 했는지 남이 알 수 있을까요?",payment:"마지막 송금을 누가 했는지 남이 알 수 있을까요?",now:"지금 거래하면 누가 했는지 남이 알 수 있을까요?"},level:{easy:"네, 쉽게 알 수 있습니다.",possible:"짐작으로 맞힐 수도 있습니다.",hard:"시각과 금액만으로는 알기 어렵습니다."},clue:({earlier:e,tie:t})=>{const n=e.kind==="in"?"들어온 금액":kt(e)==="buy"?"산 수량":"판 돈",o=n==="산 수량"?"수량":"금액";switch(t.clue){case"number":return t.part==="rest"?`${e.kind==="in"?"들어온 금액에서":"앞선 거래 뒤"} 남은 것 전부`:`${n}${{1:`과 똑같은 ${o}`,.75:"의 4분의 3",.5:"의 딱 절반",.25:"의 4분의 1"}[t.part]}`;case"size":return`${n}과 비슷한 ${o}`;case"coin":return"전에 거래한 것과 같은 코인";default:return`${{in:"입금",trade:"다른 거래",out:"송금"}[e.kind]} ${bn(t.minutes)} 뒤${t.clue==="alone"?", 다른 이용자가 거의 없던 때":""}`}},why:e=>{const t=_t(e);return He.eye.reason(e)+(t?` ${He.eye.inside[t]}`:"")},inside:{in:"다른 AnomaPay 계좌에서 온 돈이라면, 들어온 것이 남에게 보이지 않습니다.",out:"다른 AnomaPay 계좌로 보낸 돈이라면, 나간 것이 남에게 보이지 않습니다.",both:"AnomaPay 계좌끼리 주고받은 돈이라면 남에게 보이지 않습니다."},reason:({about:e,unsure:t,within:n,way:[o,...s]})=>{if(!o)return n?"다른 AnomaPay 계좌에서 온 돈입니다. 그 계좌에 언제 들어갔는지는 여기서 알 수 없습니다.":"들어온 돈을 본 적이 없어서 비교할 수 없습니다.";const{earlier:a,later:r,tie:i}=o,l=e!=="now",d=bn(i.minutes),u=l?"그사이":"돈이 들어간 뒤로";if(i.clue==="crowd")return`${u} 다른 이용자들의 입금, 송금, 거래가 ${at(i.others)}건쯤 있었습니다. 그중 비슷해 보이는 것만 숨는 데 도움이 됩니다.`;if(a.kind==="trade"&&r.kind==="out"&&e==="trade")return i.clue==="number"||i.clue==="size"?`그 거래로 받은 돈이 그 뒤${t.includes("out")?"에":" 어떤 주소로"} 나갔습니다.`:`${d} 뒤에${t.includes("out")?"":" 어떤 주소로"} 돈이 나갔습니다.`;if(s.length||a.kind!=="in")return`${He.eye.clue(o)}입니다. 그 ${a.kind==="in"?"입금은":a.kind==="out"?"송금은":kt(a)==="buy"?"구매는":"판매는"} 누가 했는지 ${s.every(g=>g.tie.level==="easy")?"쉽게 알 수 있습니다":"짐작으로 맞힐 수도 있습니다"}.`;switch(i.clue){case"number":return`${He.eye.clue(o)}입니다. 그런 숫자는 아무리 오래 기다려도 다시 찾아낼 수 있습니다.`;case"soon":return l?`돈이 들어가고 겨우 ${d} 뒤였습니다.`:`돈이 들어간 지 겨우 ${d} 됐습니다.`;case"alone":return l?`돈이 들어가고 ${d} 뒤였는데, 세어 보니 그사이 AnomaPay를 쓴 다른 이용자가 거의 없습니다.`:`돈이 들어간 지 ${d} 됐고, 세어 보니 그 뒤로 AnomaPay를 쓴 다른 이용자가 거의 없습니다.`;case"few":return i.others===void 0?`${u} 다른 이용자들이 얼마나 썼는지 지금은 알 수 없습니다.`:`${u} 다른 이용자들의 입금, 송금, 거래가 ${at(i.others)}건쯤뿐이라 많지 않습니다.`;default:return`${He.eye.clue(o)}이라서 단서가 됩니다.`}},more:e=>`다른 거래 ${e}건은 누가 했는지 쉽게 알 수 있습니다.`,twin:e=>`${He.eye.clue(e)}입니다. 그래서 남이 두 기록을 맞춰 볼 수 있습니다.`,short:e=>{const{level:t,way:n,twin:o}=e,s=o&&t!=="easy"?He.eye.twin(o):"";return n.length?[{easy:"누가 했는지 쉽게 알 수 있습니다.",possible:"누가 했는지 짐작으로 맞힐 수도 있습니다.",hard:"누가 했는지 알기 어렵습니다."}[t],[He.eye.provided(e),s||(t==="hard"?"":He.eye.brief(n[0]))].filter(Boolean).join(" ")]:[s,""]},provided:e=>{const t=_t(e);return t?{in:"보통 주소에서 온 돈이라면 그렇습니다.",out:"보통 주소로 보낸 돈이라면 그렇습니다.",both:"보통 주소와 주고받은 돈이라면 그렇습니다."}[t]:""},brief:e=>{const{earlier:t,tie:n}=e;return t.kind!=="in"||n.clue==="number"||n.clue==="size"?`${He.eye.clue(e)}입니다.`:n.clue==="soon"?`돈이 들어간 지 ${bn(n.minutes)}밖에 안 됐습니다.`:n.clue==="alone"?"돈이 들어간 뒤로 다른 이용자가 거의 없습니다.":n.others===void 0?"그 뒤로 다른 이용자들이 얼마나 썼는지 지금은 알 수 없습니다.":`돈이 들어간 뒤로 다른 이용자들의 입금, 송금, 거래가 ${at(n.others)}건쯤뿐입니다.`},unreal:"진짜 돈이라면:"}},pt={en:qe,ko:He},Ts={maxPerTrade:100,maxPerDay:300,stopLossPct:10,takeProfitPct:50},Ln={maxPerTrade:[30,50,100,300],maxPerDay:[100,300,500,1e3],stopLossPct:[5,10,20,30],takeProfitPct:[20,50,100,200]},Sr=(e,t)=>Object.hasOwn(Ln,e)&&(t===null||typeof t=="number"&&t>0&&(e==="stopLossPct"?t<100:t<=1e6));function bo(e,t,n){const o=(s,a)=>a!==null&&s-a>.001;if(o(t,e.maxPerTrade))return{rule:"maxPerTrade",limit:e.maxPerTrade};if(o(n+t,e.maxPerDay))return{rule:"maxPerDay",limit:e.maxPerDay}}const fo=1e-9,Tr=.05;function Pr(e,t,n){const o=[];for(const s of t){const a=n(s.symbol);if(a===void 0||s.amount<=0||s.cost<Tr)continue;const r=s.amount*a,i=(r/s.cost-1)*100,l={symbol:s.symbol,cost:s.cost,value:r,changePct:i};e.stopLossPct!==null&&!s.alerted&&i<=fo-e.stopLossPct?o.push({line:"stop",...l}):e.takeProfitPct!==null&&!s.cheered&&i>=e.takeProfitPct-fo&&o.push({line:"profit",...l})}return o}function Mr(e,t,n){return t.flatMap(o=>{const s=n(o.symbol);if(s===void 0||o.cost<=0)return[];const a=(o.amount*s/o.cost-1)*100;return o.alerted&&a>-(e.stopLossPct??0)/2?[{symbol:o.symbol,line:"stop"}]:o.cheered&&a<(e.takeProfitPct??0)/2?[{symbol:o.symbol,line:"profit"}]:[]})}function Mt(e,t){const n=e.filter(a=>a.symbol!==t.symbol),o=e.find(a=>a.symbol===t.symbol)??{symbol:t.symbol,amount:0,cost:0};if(t.side==="buy")return[...n,{symbol:t.symbol,amount:o.amount+t.amount,cost:o.cost+t.cash,alerted:!1,cheered:!1}];const s=Math.max(0,o.amount-t.amount);return s<=o.amount*1e-9?n:[...n,{...o,amount:s,cost:o.cost*(s/o.amount)}]}const Ps=10*6e4,Nr={account:void 0,cash:0,trail:void 0,syncedAt:void 0,extent:void 0,waitingTold:void 0,going:void 0,waitForCrowd:void 0,unsaid:void 0},Br=50,Ir=7*864e5;class Er{data={users:{},orders:{}};leaving=[];save(){}erase(){return!0}meet(t){const n=this.user(t);return this.has(t)||(this.data.users[String(t)]=n,this.save()),n}user(t){return this.has(t)?this.data.users[String(t)]:{id:t,rules:{...Ts},cash:0,positions:[],spent:[]}}update(t,n){const o=this.user(t);return n(o),this.has(t)&&this.save(),o}has(t){return Object.hasOwn(this.data.users,String(t))}whenLeaving(t){this.leaving.push(t)}remove(t){delete this.data.users[String(t)];for(const n of Object.values(this.data.orders))n.userId===t&&delete this.data.orders[n.id];for(const n of this.leaving)n(t);return this.erase()}dropAccount(t){for(const n of Object.values(this.data.orders))n.userId===t&&!n.practice&&delete this.data.orders[n.id];return Object.assign(this.user(t),Nr,{positions:[]}),this.erase()}users(){return Object.values(this.data.users)}putOrder(t){if(!this.has(t.userId))return;this.data.orders[t.id]=t;const n=Object.values(this.data.orders).filter(o=>o.userId===t.userId).sort((o,s)=>s.createdAt-o.createdAt);for(const{id:o}of n.slice(Br))delete this.data.orders[o];this.save()}dropOldOrders(t){const n=Object.values(this.data.orders).filter(o=>t-o.createdAt>Ir);if(n.length){for(const{id:o}of n)delete this.data.orders[o];this.save()}}order(t){return Object.hasOwn(this.data.orders,t)?this.data.orders[t]:void 0}count(t,n=1){this.data.counts={...this.data.counts,[t]:this.counted(t)+n}}counted(t){return this.data.counts?.[t]??0}get settings(){return this.data.settings}keepSettings(t){this.data.settings=t,this.save()}awaits(t){return(this.user(t).going??[]).some(n=>n.state==="handed"||n.state==="going"||n.state==="unknown")}pending(t){return Object.values(this.data.orders).filter(n=>n.userId===t&&n.status==="pending")}updateOrder(t,n){const o=this.order(t);if(o)return n(o),this.save(),o}}const Ms=e=>Array.from(crypto.getRandomValues(new Uint8Array(e)),t=>t.toString(16).padStart(2,"0")).join(""),Or=()=>Ms(9),yo=()=>Ms(4),Fe="+",Ns=e=>[...e].reduce((t,n)=>t+(/\p{Script=Hangul}|\p{Extended_Pictographic}/u.test(n)?2:1),0);function Dn(e){const t=[];for(const n of e){const o=t.at(-1);o?.length===1&&[...o,n].every(s=>Ns(s.text)<=18)?o.push(n):t.push([n])}return t}const Cr=(e,t)=>Array.from({length:Math.ceil(e.length/t)},(n,o)=>e.slice(o*t,(o+1)*t)),Bs=(e,t)=>Promise.race([Promise.resolve(t).catch(()=>{}),new Promise(n=>void setTimeout(()=>n(void 0),e).unref?.())]),mt=Ps/6e4,bt=e=>`██████ (${e})`,te=e=>`${Ke(e)} USDT`,Z=e=>Y(e.shelf==="stock"?`${e.name} (${e.symbol})`:e.short===e.name?e.short:`${e.name} (${e.short})`),Kt=(e,t)=>Y(os(e,t)),Gt=e=>Ns(we(e))>12?e.short:we(e),Is=e=>e.slice(0,3).map(t=>Y(we(t))).join(", "),Ie=e=>`${it.cash(e)} USDT`,Vt=(e,t)=>Y(`${it.amount(e)} ${t.short}`),ft=e=>te(Math.ceil(e*100*(1-1e-12))/100),Es=e=>e<.02?Number((e*100).toPrecision(2)):Math.round(e*100),Je=e=>ze(Math.abs(e)).replace("+",""),Os=(e,{symbol:t})=>/\d/.test(e)||["en","ko"].flatMap(n=>[t,Ge(t,n).short,Ge(t,n).name]).some(n=>e.toLowerCase().includes(n.toLowerCase())),Qt={en:"My disk does not take the change at the moment, so an older copy still lies there. I try again every minute until it is gone.",ko:"지금 제 디스크에 쓸 수가 없어서 예전 사본이 아직 남아 있습니다. 지워질 때까지 1분마다 다시 해 보겠습니다."},yt={en:e=>`1. Open a new account in the wallet’s settings.
2. Open ${e?"the old one":"this one"} again, also in the settings.
3. Press “Send”, choose “My other account on this phone” and send everything, coin by coin.`,ko:e=>`1. 지갑 설정에서 새 계좌를 만드세요.
2. 설정에서 ${e?"전에 쓰던":"이"} 계좌를 다시 여세요.
3. “보내기”를 누르고 “이 폰의 내 다른 계좌”를 골라, 코인을 하나씩 전부 보내세요.`},Lr=300*864e5,Un=(e,t,n,o=e)=>Lt(n,{timeZone:t,...o-e>Lr&&{year:"numeric"},month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(e),Dr=(e,t,n,o)=>t?Un(e,t,n,o):`<tg-time unix="${Math.floor(e/1e3)}" format="Dt">${Un(e,"UTC",n,o)} UTC</tg-time>`,Ur=(e,t,n)=>Lt(n,{timeZone:t,timeZoneName:"long"}).formatToParts(e).find(o=>o.type==="timeZoneName").value,Xt={en:`

Try <code>buy 10 PEPE</code>, <code>sell all PEPE</code> or <code>balance</code>.`,ko:`

<code>페페 10달러 사</code>, <code>페페 전부 팔아</code>, <code>잔고</code>처럼 보내 보세요.`},et=({paid:e,got:t})=>`${ot(Y(e))} → ${Y(t)}`,xt={b:{...pt.en.b,tryIt:"🧪 Try it with pretend money",openReal:"Open a real account",otherLang:"한국어",buy:"Buy",sell:"Sell",balance:"Balance",eye:"What others see",alerts:"Price alerts",plans:"Scheduled buys",add:"Add money",out:"Send",more:"More",settings:"Settings",help:"Help",wallet:"Open my wallet",menu:"← Menu",back:"← Back",practiceOn:"🧪 Practice",practiceOff:"Leave practice",topUp:"+100 pretend USDT",approve:"Approve",approveOnPhone:"Approve in my wallet",cancel:"Cancel",again:"Try again",words:"Write down my 24 words",moveIn:"Move it into my hidden account",openDeposit:"Open the deposit screen",openSend:"Open the send screen",eyeOnPhone:"Open in my wallet",search:"Find my address",publicRecord:"Public record",sellAll:"Sell all",sellHalf:"Sell half",keep:"Keep it",skip:"Skip this time",buyNow:"Buy now",onceMore:"Buy once more",stopPlan:"Stop these buys",alertMe:"Alert me instead",newAlert:"+ New alert",newPlan:"+ New scheduled buy",memes:"Memecoins",stocks:"Stocks",coins:"Coins",all:"All",most:"Nearly all",tradeList:"What can I trade?",changeLimit:"Change my limits",lines:"When a coin falls or rises",perTrade:"Per buy",perDay:"Per day",fall:"When it falls",rise:"When it rises",noLimit:"No limit",off:"Off",cover:"Cover amounts",uncover:"Show amounts openly",stopWaiting:"Stop waiting",wasMe:"It was me",notMe:"That was not me",forget:"Delete everything",myData:"Delete my data",yes:"Yes, that is right",no:"No",claudeNow:"Ask Claude",claudeNo:"No, thanks",claudeOn:"Let Claude help",claudeOff:"Stop asking Claude",questions:"Questions",moreQuestions:"More questions",history:"Open my history"},buyFor:e=>`Buy for ${te(e)}`,planFor:e=>`Schedule ${te(e)}`,practiceTag:`🧪 <i>Practice</i>

`,start:e=>`<b>Everyone sees the trade. Not who made it.</b>

You trade on BNB Chain inside AnomaPay, a private payment system. An ordinary trading bot puts your wallet address into the public record. This one does not.

• Memecoins, stock tokens, gold
• I tell you how well you are hidden
• I watch prices and speak first
• Nothing moves until you approve it`+(e?`

<i>This copy of the bot runs in practice mode only.</i>`:""),noAccount:"You have no account here yet. Open a real one, or try it with pretend money first.",practiceOn:e=>`🧪 <b>Practice is on</b>

You have ${it.cash(e)} pretend USDT. Prices are real, the money is not, and nothing is really bought or sold.

Tap a coin to buy it, or type <code>buy 10 PEPE</code>.`,practiceToppedUp:e=>`You now have ${it.cash(e)} pretend USDT.`,practiceOff:"Practice is off. Your practice money stays where it is: send <code>practice</code> to go back.",accountOpen:`✅ <b>Your account is open (step 1 of 3)</b>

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
<code>buy 5 BNB every day at 9</code>
<code>what are the fees?</code>`,more:e=>`<b>More</b>

The settings hold your limits and when I speak first.${e?"":" Practice runs on pretend money."}`,help:e=>`<b>What you can type</b>

<code>buy 10 PEPE</code>: for 10 USDT
<code>sell half PEPE</code>
<code>alert BNB above 1000</code>
<code>buy 5 BNB every day at 9</code>

Or just a word: <code>balance</code>, <code>others see</code>, <code>deposit</code>, <code>send</code>, <code>limits</code>, <code>coins</code>, <code>practice</code>

I can only look and ask. An order goes out when you approve it in your wallet.

Telegram keeps chats with bots on its servers, so it could read this one.`+e+`

<i>Unofficial and open source, not made by Anoma, AnomaPay, Binance or Telegram. The bot takes no fee; AnomaPay does.</i>`,unclear:`I did not understand that.${Xt.en}`,noWord:e=>`“${Y(e)}” is not a coin on AnomaPay’s list, and no word that I know.${Xt.en}`,noAddress:(e,t)=>`${Y(e)} is not the address of a coin on AnomaPay’s list, so there is nothing to trade there.${t?`

If it belongs to somebody you want to pay, open “Send” in your wallet and paste it.`:""}`,noLink:"I do not know the coin behind that link, so it is probably not on AnomaPay’s list. To be sure, type its name.",noToken:e=>`${e?`“${Y(e)}” is not`:"That is not"} on AnomaPay’s list, so it cannot be traded there.`,notTradable:e=>`${Y(e)} can be held and sent inside AnomaPay, but not traded there right now.`,cashToken:"USDT is the money you trade with. Which coin would you like to buy or sell?",noAmount:"How much? For example <code>buy 10 PEPE</code> spends 10 USDT, and <code>alert PEPE -10%</code> waits for a 10% fall.",oneAtATime:`One order at a time, please: one coin, bought with USDT or sold for USDT.

For example <code>sell all PEPE</code>, and when that is done <code>buy 20 Tesla</code>.`,onlyUsdt:"All amounts are in USDT. One USDT is about one dollar, so <code>buy 10 PEPE</code> spends about 10 dollars.",onlyTimes:`I can ask you to buy one coin for a fixed amount, every day, every week or every month (from the 1st to the 28th). Nothing else runs on a schedule.

<code>buy 5 BNB every day at 9</code>
<code>buy 20 Tesla every Monday at 8pm</code>
<code>buy 50 gold every month on the 15th</code>`,alone:"I never trade by myself. I can tell you when a price is reached, and then you decide. Type for example <code>alert BNB above 1000</code>.",notAlone:"I never trade by myself. I tell you as soon as the price is there, and then you decide.",unsure:e=>`<b>Did I read that right?</b>

${e}`,wish:{buy:(e,t)=>`Buy ${Z(e)} for ${te(t)}`,sell:(e,t)=>`Sell ${t>=1?"all":`${Number((t*100).toFixed(1))}%`} of your ${Z(e)}`},oddWords:e=>`

Words I do not know: ${e.slice(0,5).map(t=>`“${Y(t.slice(0,30))}”`).join(", ")}`,readByClaude:`

<i>I could not read your sentence, so Claude read it for me.</i>`,claudeToo:`

<i>I asked Claude as well. That did not help.</i>`,claudeAsk:`

May I ask Claude, an AI made by Anthropic, when I cannot read a sentence? Only that sentence goes there, exactly as you typed it, without your name or account. You can change this under Help.`,claudeOn:e=>`From now on I ask Claude when I cannot read a sentence.${e?" Please type yours again.":""}`,claudeOff:"All right. Nothing you type goes to Claude.",helpClaude:e=>`

<blockquote expandable><b>${e?"A sentence I cannot read goes to Claude":"May a sentence I cannot read go to Claude?"}</b>
Claude is an AI made by Anthropic. ${e?"Only that sentence goes there":"If you allow it, only that sentence goes there"}, just as you typed it, without your name or account. What looks like secret words, a key or an address never does.</blockquote>`,typedYes:e=>`Please press “${e}” below. A typed yes does not count, so that nothing is traded by mistake.`,typedYesTo:"If something is waiting for your yes, please press its button. A typed yes does not count, so that nothing happens by mistake.",nothingOpen:`No order is waiting, so nothing will be traded.

Price alerts and scheduled buys can be stopped in their lists.`,tooLate:"It is already on its way and cannot be stopped. I will tell you here when it is done.",thanks:"You are welcome.",secret:(e,t,n)=>`🔒 <b>That looked like ${e==="words"?"secret words":"a secret key"}. ${t?"I deleted your message":"Please delete your message"}${n?"s":""}${t?"":" now"}</b>

I kept nothing. But chats with bots pass through Telegram’s servers, so ${e==="words"?"they":"it"} may no longer be secret.${e==="key"?`

If it was only the number of a transaction, all is well.`:""}

<b>If ${e==="words"?"they belong":"it belongs"} to an account of yours, move your money to a new one:</b>
${yt.en(!0)}

Type such a secret only in the wallet itself. I never ask for it.`,maybeWords:`I did not understand that. Try <code>buy 10 PEPE</code> or <code>balance</code>.

If these were secret words of an account, delete your message now and type them only in the wallet itself. I passed nothing on.`,oldButton:"That button no longer works.",tooFast:"That was a lot at once. Please try again in a few seconds.",onlyText:"I can only read text. Type for example <code>buy 10 PEPE</code>, or tap Menu.",yourId:e=>`Your Telegram ID is <code>${e}</code>. If you run this bot, put it into OPERATOR_CHAT_ID to be told when something breaks.`,questions:`<b>Questions</b>

Tap one, or just type yours.`,asks:{what:"What is this bot?",private:"Is it private?",safe:"Is my money safe?",words:"If I lose my phone",cost:"What does it cost?",time:"How long it takes",where:"Who can use it?",gone:"If it all stops",stocks:"Are stocks real?",advice:"What should I buy?",history:"My history"},answers:{what:`<b>What is this bot?</b>

A trading bot that does not give away who trades. Your trades run inside AnomaPay, a private payment system by Anoma: everyone can see them in the public record, but not whose they are. Each time I tell you how well you are hidden, and I speak first when a price moves.

I am unofficial and open source, not made by Anoma, AnomaPay, Binance or Telegram. All of the code is public:
${ct.replace("https://","")}`,private:`<b>Can others tell that it was me?</b>

Not from the public record. It shows which coin, how much and when, but not who.

They can still guess, for example when you trade right after your money came in. “What others see” tells you how easy that is.

AnomaPay’s servers see each trade, but get no name. I see your balance and your trades, to warn you in time. Telegram could read this chat.`,safe:`<b>Can you take my money?</b>

No. The key that moves money is on your phone. I only have view-only keys: I can look, but not pay.

Still, start with very little. This is new and nobody has audited it. And someone who breaks into my server could show you a false wallet the next time you open it here, and that one could take your money.`,words:`<b>What if I lose my phone?</b>

Your 24 words bring everything back: open the wallet on a new phone and press “Restore with 24 words”. Without them nobody can do that, not even I.

You find them in the wallet’s settings. Write them on paper, and never type them into a chat.`,cost:`<b>What does it cost?</b>

I take nothing. AnomaPay takes a fee for carrying out a trade: about 0.03 USDT when we traded for real. The price can also be a little worse than the market’s. The wallet shows both before you approve.

Your first deposit also needs about a cent of BNB.`,time:`<b>How long does a trade take?</b>

About a minute. That is how long AnomaPay needs to hide who did it, so I am no tool for being first.

You can close the wallet meanwhile. I tell you here when it is done.`,where:`<b>Who can use it?</b>

Adults (18+), for personal use, wherever AnomaPay serves. It does not serve the United States, for example. Practice works everywhere.

Nobody asks for a name, an email or papers.`,gone:`<b>What if it all stops?</b>

If I stop: your money is in AnomaPay, not with me. With your 24 words the wallet opens in any browser, without me.

If AnomaPay stops: nobody can trade or take money out until it runs again. In November 2026 it froze accounts for a time while a fault was being repaired. Put in only what you can wait for.`,stocks:`<b>Are the stock tokens real shares?</b>

No. Each is a token made to follow the share price, not the share itself.

You buy and sell them here like any coin: for USDT, and without your address in the record.`,advice:`<b>What should I buy?</b>

That is for you to decide. I give no advice, and I do not know where a price goes.

I can show you what there is to trade, and tell you when a price moves.`,history:`<b>Where is my history?</b>

In the wallet, under “History”: every deposit, payment and trade, with its time.

For your own records, or for taxes, you can copy it there as a table.`},aboutCoin:(e,t)=>`${e.emoji} <b>${Z(e)}</b>
${t===void 0?"No price at the moment":`Price now ${me(t)} USDT`}

${e.shelf==="stock"?`A token made to follow the share price, not the share itself.

`:""}I can tell you the price, and when it moves. Whether it is worth buying is for you to decide.`,list:(e,t,n)=>`<b>What you can trade</b>

<b>Memecoins</b>
${e}

<b>Stock tokens</b>
${t}

<b>Coins</b>
${n}

You buy and sell everything with USDT on BNB Chain.`,pickCoin:e=>`<b>What would you like to buy${e===void 0?"":` for ${te(e)}`}?</b>`,pickAlertCoin:"🔔 <b>Which coin should I watch?</b>",pickAlertLine:(e,t)=>`${e.emoji} <b>${Z(e)}</b>
Price now ${me(t)} USDT

How far must it move before I tell you? Tap one, or type a price or a percentage.`,pickPlanCoin:"🗓️ <b>What would you like to buy regularly?</b>",pickPlanAmount:e=>`${e.emoji} <b>${Z(e)}</b>

How much each time? Tap an amount, or type your own.`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${te(t)} of ${Z(e)}</b>

How often should I ask? For another time, type for example <code>buy ${Ke(t)} ${Y(e.short)} every Friday at 21:30</code>.`,pickAmount:(e,t,n)=>`${e.emoji} <b>${Z(e)}</b>
${t===void 0?"":`Price now ${me(t)} USDT
`}You have ${Ie(n)} to spend

How much would you like to spend? Tap an amount, or type your own. Round ones are common, so they stand out less.`,dayUsedUp:(e,t,n)=>`${e.emoji} <b>${Z(e)}</b>

Your limit is ${te(t)} per day, and you have spent ${te(n)} today. You can buy again tomorrow, or change the limit.`,pickSell:e=>`<b>What would you like to sell${e===void 0?"":e>=1?" all of":` ${Number((e*100).toFixed(1))}% of`}?</b>`,nothingToSell:"You have nothing to sell yet.",noneTraded:"What you have cannot be sold through me right now: it is not on my list of the coins that AnomaPay trades. It stays in your account. Your wallet has the newest list.",pickShare:(e,t,n)=>`${e.emoji} <b>${Z(e)}</b>
You have ${Vt(t,e)}${n===void 0?"":`, worth ${Ie(n)}`}

How much would you like to sell? Tap one, or type for example 30%.

Exactly what you bought, or half of it, is easy to recognise, so I round the amount. Only “All” stays exact: to hide better, choose “Nearly all”.`,notHeld:e=>`You have no ${Z(e)}.`,buyCard:(e,t,n,o,s)=>`<b>Buy ${Z(e)} with ${te(t)}</b>

${e.emoji} about ${Kt(n,e)}
Price ${me(o)} USDT

Nothing is bought until you approve${s?" in your wallet":""}. You have ${mt} minutes, and the price is checked again when you approve.`,sellCard:(e,t,n,o,s,a)=>`<b>Sell ${n>=1?"all":`${Es(n)}% of`} your ${Z(e)}</b>

${e.emoji} ${Kt(t,e)}${n>=1?"":" (rounded)"}
💵 about ${te(o)}${s===void 0?"":`
${ze(s)} compared with what you paid`}

Nothing is sold until you approve${a?" in your wallet":""}. You have ${mt} minutes, and the price is checked again when you approve.`,paused:"AnomaPay has paused its service on BNB Chain for now. Your money is where it was. Please try again later.",noPrice:(e,t)=>t?`I have had no price for ${Z(e)} since ${t}. Please try again later.`:`I could not get a price for ${Z(e)} just now. Please try again in a moment.`,crumb:e=>`What you have of ${Z(e)} is worth less than AnomaPay’s fee of about 0.03 USDT. A trade would leave nothing of it.`,tooLittle:(e,t)=>`You have ${Ie(e)} to spend, and this order needs ${ft(t)}.`,overTrade:(e,t)=>`Your limit is ${te(e)} per buy, and this one is ${ft(t)}.`,overDay:(e,t,n)=>`Your limit is ${te(e)} per day. You have spent ${te(t)} today, and this buy would make it ${ft(n)}.`,noOrder:"No order was made. ",noPlan:"Nothing was scheduled. ",orderGone:"I cannot find that order.",orderClosed:"That order is already closed.",orderExpired:`The ${mt} minutes are over and the price may have moved. Try again to get a new one.`,orderChanged:"Your balance or your limits changed after I showed this order, so it was not made.",approveOnPhone:"Real orders are approved in your wallet: press the button under the order.",cancelled:"Cancelled. Nothing was traded.",cancelledRest:"Cancelled. What you approved before that is already on its way, though, and cannot be stopped. I will tell you here when it is done.",sent:(e,t)=>`📨 <b>Your order is on its way</b>
${re(xt.step[t==="buy"?"buying":"selling"](e))}

AnomaPay is now hiding who traded. That takes about a minute. You can close the wallet: I will tell you here when it is done.`,unknownOutcome:(e,t,n)=>`⏳ <b>No result yet for your order</b>
${re(xt.step[t==="buy"?"buying":"selling"](e))}

<b>Please do not order it again.</b> It could happen twice. Your money is not lost: either the trade went through, or your account is as it was.

${n?"AnomaPay did take the order. I will tell you here as soon as I can see how it ended.":"The connection broke while the order was being sent to AnomaPay, so it may or may not have arrived. I keep checking and will tell you here how it turned out."}`,failed:(e,t,n)=>`⚠️ <b>Your ${t==="buy"?"purchase":"sale"} did not go through</b>
${re(Z(e))}${n?`

${Os(n,e)?re(Y(n)):Y(n)}`:""}`,step:{buying:e=>`Buying ${Z(e)}`,selling:e=>`Selling ${Z(e)}`,sending:e=>`Sending ${Y(e)}`,adding:e=>`Moving ${Y(e)} into your hidden account`},lost:(e,t)=>`⚠️ <b>No sign of it after ${t} minutes</b>
${re(e)}

I treat it as not done and have stopped waiting. Your balance shows what you really have.`,done:e=>`✅ <b>Your ${e==="buy"?"purchase":"sale"} is done</b>`,receipt:(e,t)=>re(et(e)+(t===void 0?"":`, ${ze(t)} compared with what you paid`)),cashLeft:e=>`
Left to spend: ${re(Ie(e))}`,inPublic:e=>`

👁️ ${e?"What the public record would show of a real trade":"What the public record shows"}
<blockquote>Coin, amount, time: public
Trader: ${bt("hidden")}</blockquote>`,whoseBar:"With an ordinary trading bot, your wallet address would be where the black bar is.",recordNote:"<i>If you open the public record, BscScan sees your IP address and which trade you look at.</i>",elsewhere:(e,t)=>`❓ <b>A ${e==="buy"?"purchase":"sale"} was made. By you?</b>
${re(et(t))} (fee included)

${xt.notThroughMe}`,swapped:e=>`❓ <b>Coins were swapped. By you?</b>
${re(et(e))} (fee included)

${xt.notThroughMe}`,notThroughMe:"This was done with your account but not through me, perhaps on another device. If that was you, all is well. <b>If not, press the button below at once.</b>",wasMe:"All right. I keep watching.",notMe:`⚠️ <b>Then somebody else knows your 24 words. Move your money now.</b>

${yt.en()}`,arrived:(e,t,n,o)=>`💵 <b>Now in your hidden account</b>
${re(te(e)+(Math.abs(t-e)<.01?"":`. You have ${Ie(t)} to spend.`))}

👁️ ${o?"A stranger can see that this money came in. If you trade right away, that trade is":"If it came from an ordinary address, a stranger can see that. A trade right away is then"} easy to link to you. Once other users have used AnomaPay too, it gets harder.`+(n?`

<b>Last of 3 steps:</b> make a first small trade in a few hours. Shall I tell you when you are better hidden?`:""),arrivedCoin:(e,t)=>`📥 <b>${t==="nothing"?"An unknown coin":"A coin"} has arrived</b>
${re(ot(Y(e)))}

`+{price:"To tell you about gain and loss, I count it as bought at the price of this moment.",name:"I could not get a price for it just now, so I cannot tell you about gain and loss.",nothing:"I cannot say what it is called, how much it is or what it is worth. If you do not know where it came from, leave it alone."}[t],sentOut:(e,t)=>`✅ <b>Your payment went through</b>
${re(ot(Y(e)))}

👁️ ${t?"A stranger can see the amount and the address it went to. No record says that it came from you, but if the amount matches a deposit or a sale of yours, they can guess.":"A stranger cannot see who paid whom, or how much."}`,leftUnasked:e=>`⚠️ <b>Did you send this money?</b>

${re(ot(Y(e)))} left your hidden account, and your wallet did not tell me about it. If you sent it yourself, all is well.

<b>If not, somebody else knows your 24 words. Move your money now.</b>
${yt.en()}`,waiting:e=>`📥 <b>Your deposit has arrived</b>

${re(te(e))} is still at your deposit address, where everyone can see it. The next screen moves it into your hidden account.`,deposit:e=>`➕ <b>Add money</b>

1. Open the deposit screen. Your deposit address is only there. Never trust one that is written in a chat.
2. Send USDT to it on <b>BNB Chain (BEP20)</b>, from an exchange or any wallet.${e?" <b>The first time only</b>, send a tiny bit of BNB there too: the network fee takes about a cent of it.":""}
3. I tell you here when it has arrived. One tap in the wallet then moves it into your hidden account.

👁️ A stranger can see what arrives at that address, and that it goes on into AnomaPay. Your trades after that carry no address.`,depositPractice:"In practice you get pretend money instead of making a deposit. In a real account, the deposit screen would open here.",withdraw:`📤 <b>Send money</b>

You do this in your wallet. I cannot move money.

• To an ordinary address (0x…), it goes out on <b>BNB Chain (BEP20)</b>. If it belongs to an exchange, first check that it takes the coin there. A stranger can see the amount and that address.
• To another AnomaPay account, a stranger cannot see who paid whom, or how much.

Tip: do not send it back to the wallet you paid in from. That would show everyone that both are yours.`,withdrawPractice:`📤 <b>Send money</b>

You do this in your wallet. Pretend money does not really leave, but you can see what a stranger would see: the amount and the address if you send to an ordinary address; not who paid whom, or how much, if you send to another AnomaPay account.`,balanceUnread:"I have not been able to read your balance yet. Please try again in a moment.",balance:(e,t,n,o,s)=>`💰 <b>${Ie(e)}</b>${n?`
<i>without the coins that have no price right now</i>`:""}

${t.join(`
`)}${s?`

${s}`:""}

👁️ Others see: ${bt("hidden")}${o?`

<i>Read ${o} minutes ago</i>`:""}`,soonBought:e=>`What you just bought (${Y(we(e))}) usually shows up here within a minute.`,soonSold:"The money from your sale usually shows up here within a minute.",cashLine:e=>`💵 Cash: ${Ie(e)}`,holding:(e,t,n,o)=>`${e.emoji} ${Y(we(e))}: ${n===void 0?`${Vt(t,e)} (no price right now)`:`${Ie(n)}${o===void 0?"":`, ${ze(o)}`}`}`,nameless:e=>`${e.emoji} ${e.short}: not on my list of coins, so I cannot say how much it is`,eye:{...pt.en.eye,title:"👁️ <b>What others see</b>",nothing:"Nothing about you is public yet.",estimate:e=>`<i>${e?`A rule of thumb from ${e.toLocaleString("en-US")} hidden records of others`:"A rule of thumb"}. It can be wrong.</i>`,canFind:"What a stranger can find",couldFind:"With real money, a stranger could find",line:(e,t)=>`
• ${e}  ${t}`,in:(e,t)=>t?`${Y(e)} came in`:`an address put in ${Y(e)}`,out:(e,t)=>t?`${Y(e)} went out`:`an address was paid ${Y(e)}`,onlyIf:{in:"if from an ordinary address",out:"if to an ordinary address"},trade:(e,t)=>`${et(e)}${t?" (fee included)":""}`,now:"right now",atAddress:e=>`${te(e)} at your deposit address`,left:e=>`
… and ${e} more. The wallet shows them all.`,hidden:`

Trader, balance: ${bt("hidden")}`,practice:`

<i>The first pretend money counts as put in a week ago. Practice never reaches the public record.</i>`,ahead:"A stranger could easily link this to you.",better:`<blockquote expandable><b>To hide better</b>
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

Since your money came in, other users have made ${Cn(e)}. A trade is harder to link to you from here on. There is no hurry: the longer you wait, the harder it gets.`,noCount:e=>`👁️ <b>I cannot tell yet when you will be better hidden</b>

Since ${e} no public server has answered me, so I cannot count how much other users have used AnomaPay. I keep trying and will tell you once I know.

If you do not want to wait for that: the more time between your deposit and a trade, the better. A day is much better than an hour.`,late:e=>`<i>That was on ${e}. I could not tell you sooner.</i>`,stop:(e,t,n,o,s)=>`📉 <b>A coin is down ${s}% or more</b>
${re(`${Z(e)} is down ${Je(t)} since you bought it. You paid ${te(n)}, now it is worth ${te(o)}.`)}

Sell? Nothing is sold until you approve.

You can change the ${s}% in the settings.`,profit:(e,t,n,o,s)=>`📈 <b>A coin is up ${s}% or more</b>
${re(`${Z(e)} is up ${Je(t)} since you bought it. You paid ${te(n)}, now it is worth ${te(o)}.`)}

Take the profit? Nothing is sold until you approve.

You can change the ${s}% in the settings.`,kept:e=>`${Z(e)} stays. I will stay quiet about it until the price has come halfway back, or you buy more.`,alerts:(e,t,n)=>{const o=[t!==null&&`falls ${t}%`,n!==null&&`rises ${n}%`].filter(Boolean).join(" or ");return`🔔 <b>Price alerts</b>

${e.length?`${e.join(`
`)}

Tap one below to delete it.`:"None yet."}

To add one, type <code>alert BNB above 1000</code> or <code>alert PEPE -10%</code>.${o&&`

I also tell you when a coin you bought ${o}.`}`},alertLine:(e,t,n)=>`${e.emoji} ${Y(we(e))} ${t} ${me(n)} USDT`,alertShort:(e,t,n)=>`${Gt(e)} ${t} ${me(n)}`,alertHead:`🔔 <b>I will tell you when it happens</b>

`,alertSet:(e,t,n)=>`${e}

Now ${me(t)} USDT. ${Je(n)==="0%"?"It is almost there.":`It has to ${n>0?"rise":"fall"} another ${Je(n)}.`}`,alertPassed:(e,t)=>`${Z(e)} is already there: ${me(t)} USDT.`,alertFar:(e,t,n)=>`${e.emoji} <b>${Z(e)}</b>

${me(t)} USDT is far away from the price now, ${me(n)} USDT. Is that the price you mean?`,untraded:`

AnomaPay does not trade this coin at the moment.`,alertHit:(e,t,n,o)=>`🔔 <b>${Y(we(e))} reached ${me(t)} USDT</b>

Now ${me(n)} USDT, ${ze(o)} since you set this alert.

Nothing was traded.`,blind:(e,t)=>`⚠️ <b>I cannot watch some prices</b>
${re(`${Is(e)}${e.length>3?` and ${e.length-3} more`:""}`)}

No price has come in since ${t}. Until it is back, I cannot send you price alerts or tell you when a coin you bought has fallen or risen a lot. After that I go on watching by myself.`,tooManyAlerts:e=>`I keep up to ${e} alerts. Please delete one first.`,when:pt.en.when,plans:e=>`🗓️ <b>Scheduled buys</b>

${e.length?`${e.join(`
`)}

Tap one below to stop it.`:"None yet."}

To add one, type <code>buy 5 BNB every day at 9</code> or <code>buy 20 Tesla every Monday at 8pm</code>.

I only ask. Every buy still needs your approval.`,planLine:(e,t,n)=>`${e.emoji} ${te(t)} of ${Y(we(e))}, ${n}`,planShort:(e,t,n)=>`${Gt(e)} ${te(t)}, ${n.every==="day"?"daily":n.every==="week"?xs[n.weekday??1].slice(0,3):Ss(n.monthday??1)} ${tt(n.hour)}:${tt(n.minute)}`,planSet:(e,t,n,o)=>`🗓️ <b>I will ask you when it is time</b>

${e}
First time: ${t}${n?` (${Y(n)})`:""}, or up to an hour later.${o}

Every buy still needs your approval.

👁️ The same amount at the same time, again and again, can be recognised as one person’s. So I ask at another minute each time. Change the amount now and then, too.`,countInUtc:`

I count in UTC until you have opened the wallet once. After that I count in your own time.`,planDue:(e,t,n,o)=>`🗓️ <b>Time for your scheduled buy</b>
${re(`${e.emoji} ${te(t)} of ${Z(e)}${o===void 0?"":`. Price now ${me(o)} USDT`}`)}
${ot(n)}

Nothing is bought until you approve.`,planUntraded:e=>`🗓️ <b>Time for your scheduled buy, but it is not possible right now</b>
${re(e)}

AnomaPay does not trade this coin at the moment. I will ask again next time.`,planMissed:(e,t)=>`🗓️ <b>A scheduled buy was missed</b>
${re(e)}

Nothing was bought. I could not ask you on ${t}. I will ask again next time.`,planSkipped:"Skipped. I will ask again next time.",planGoing:"This scheduled buy is already on its way. I will tell you here when it is done.",planDone:e=>`This scheduled buy is already done: ${e}. I will ask again next time.`,planStopped:"Stopped. I will not ask for this one again.",tooManyPlans:e=>`I keep up to ${e} scheduled buys. Please stop one first.`,limit:e=>e===null?"no limit":te(e),settings:e=>`⚙️ <b>Settings</b>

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

${Qt.en}`)+`

Your account and your money are still in your wallet. If you want me to watch it again, switch that on in the wallet’s settings.`,notWatching:e=>`<b>I no longer watch your account</b>

I deleted its view-only keys, so I can neither read your balance nor warn you.${e?"":` ${Qt.en}`}

These keys cannot be changed. If you think that somebody copied them before, open a new account in the wallet’s settings and move your money there. You can switch me on again there, too.`,profile:{short:"Trade on BNB Chain without your address on it. The record shows the trade, not who made it. Unofficial, open source.",about:`Everyone sees the trade. Not who made it.

• Trades run inside AnomaPay, so the public record never says who traded
• The key that moves money stays on your phone. The bot can only look
• It speaks first: price alerts, scheduled buys, and when a coin you bought falls or rises a lot
• Try everything with pretend money

Unofficial open-source project, not made by Anoma, AnomaPay or Binance.`,commands:{start:"Menu",buy:"Buy",sell:"Sell",balance:"What I have",stranger:"What others see",alerts:"Price alerts",plans:"Scheduled buys",settings:"Limits and other settings",practice:"Practice with pretend money",language:"English / 한국어",help:"What you can type",forget:"Delete what the bot knows about me"},menuButton:"Wallet"}},At={b:{...pt.ko.b,tryIt:"🧪 가짜 돈으로 해 보기",openReal:"진짜 계좌 만들기",otherLang:"English",buy:"구매",sell:"판매",balance:"잔고",eye:"남이 보는 것",alerts:"가격 알림",plans:"예약 구매",add:"입금",out:"보내기",more:"더 보기",settings:"설정",help:"도움말",wallet:"내 지갑 열기",menu:"← 메뉴",back:"← 뒤로",practiceOn:"🧪 연습",practiceOff:"연습 끝내기",topUp:"가짜 돈 100 USDT 더",approve:"승인",approveOnPhone:"지갑에서 승인하기",cancel:"취소",again:"다시 해 보기",words:"24개 단어 적어 두기",moveIn:"비공개 계좌로 옮기기",openDeposit:"입금 화면 열기",openSend:"보내기 화면 열기",eyeOnPhone:"지갑에서 보기",search:"내 주소 찾아보기",publicRecord:"공개 기록",sellAll:"전부 판매",sellHalf:"절반 판매",keep:"그냥 두기",skip:"이번은 건너뛰기",buyNow:"지금 사기",onceMore:"한 번 더 사기",stopPlan:"예약 지우기",alertMe:"사지 말고 알림만",newAlert:"+ 알림 추가",newPlan:"+ 예약 추가",memes:"밈코인",stocks:"주식 토큰",coins:"코인",all:"전부",most:"거의 전부",tradeList:"살 수 있는 것 보기",changeLimit:"한도 바꾸기",lines:"내릴 때·오를 때 알림",perTrade:"한 번에",perDay:"하루에",fall:"내릴 때",rise:"오를 때",noLimit:"제한 없음",off:"끄기",cover:"금액 가리기",uncover:"금액 그대로 보이기",stopWaiting:"기다리지 않기",wasMe:"제가 보냈습니다",notMe:"제가 한 것이 아닙니다",forget:"모두 지우기",myData:"내 정보 지우기",yes:"네, 맞습니다",no:"아니요",claudeNow:"Claude에게 묻기",claudeNo:"묻지 않기",claudeOn:"Claude 도움 켜기",claudeOff:"Claude 도움 끄기",questions:"자주 묻는 것",moreQuestions:"다른 질문",history:"거래 내역 열기"},buyFor:e=>`${te(e)}어치 사기`,planFor:e=>`${te(e)}로 예약하기`,practiceTag:`🧪 <i>연습</i>

`,start:e=>`<b>거래는 보여도, 누군지는 안 보입니다.</b>

거래한 사람을 가려 주는 결제 시스템 AnomaPay 안에서 BNB Chain의 코인을 사고팝니다. 보통 거래 봇과 달리, 공개 기록에 지갑 주소가 남지 않습니다.

• 밈코인, 테슬라 같은 주식 토큰, 금
• 얼마나 잘 숨었는지 알려 드립니다
• 가격을 지켜보다가 먼저 말을 겁니다
• 직접 승인하셔야만 돈이 움직입니다`+(e?`

<i>지금 이 봇은 연습 모드로만 돌고 있습니다.</i>`:""),noAccount:"아직 계좌가 없습니다. 진짜 계좌를 만들거나, 가짜 돈으로 먼저 해 보세요.",practiceOn:e=>`🧪 <b>연습을 시작합니다</b>

가짜 돈 ${it.cash(e)} USDT가 있습니다. 가격은 진짜이고 돈은 가짜라서, 실제로는 아무것도 사고팔지 않습니다.

코인을 누르면 살 수 있습니다. <code>페페 10달러 사</code>라고 보내도 됩니다.`,practiceToppedUp:e=>`가짜 돈이 ${it.cash(e)} USDT가 됐습니다.`,practiceOff:"연습을 끝냈습니다. 연습 돈은 그대로 두었습니다. <code>연습</code>이라고 보내면 돌아갑니다.",accountOpen:`✅ <b>계좌가 생겼습니다 (3단계 중 1단계)</b>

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
<code>매일 9시 비앤비 5달러 사줘</code>
<code>수수료 얼마야?</code>`,more:e=>`<b>더 보기</b>

설정에서는 한도와, 제가 언제 먼저 말을 걸지 정합니다.${e?"":" 연습은 가짜 돈으로 합니다."}`,help:e=>`<b>이렇게 보내면 됩니다</b>

<code>페페 10달러 사</code>: 10 USDT어치
<code>페페 절반 팔아</code>
<code>비앤비 1000 넘으면 알려줘</code>
<code>매일 9시 비앤비 5달러 사줘</code>

한마디만 보내도 됩니다: <code>잔고</code>, <code>남이 보는 것</code>, <code>입금</code>, <code>보내기</code>, <code>한도</code>, <code>목록</code>, <code>연습</code>

저는 보고 묻기만 합니다. 주문은 지갑에서 직접 승인하셔야 나갑니다.

봇과의 대화는 텔레그램 서버에 남으므로 텔레그램은 볼 수 있습니다.`+e+`

<i>비공식 오픈소스 프로젝트입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 이 봇이 받는 수수료는 없고, AnomaPay 수수료는 따로 있습니다.</i>`,unclear:`무슨 뜻인지 모르겠습니다.${Xt.ko}`,noWord:e=>`“${Y(e)}”: AnomaPay 목록에 있는 코인도 아니고, 제가 아는 말도 아닙니다.${Xt.ko}`,noAddress:(e,t)=>`${Y(e)}: AnomaPay 목록에 있는 코인의 주소가 아니라서 거래할 수 없습니다.${t?`

돈을 보낼 사람의 주소라면, 지갑에서 “보내기”를 열고 붙여 넣으세요.`:""}`,noLink:"그 링크가 어떤 코인인지 모르겠습니다. AnomaPay 목록에 없는 코인일 것입니다. 확실히 하려면 코인 이름을 적어 주세요.",noToken:e=>`${e?`“${Y(e)}”: `:""}AnomaPay 목록에 없어서 거래할 수 없습니다.`,notTradable:e=>`${Y(e)}: AnomaPay 안에 두거나 보낼 수는 있지만, 지금은 거래할 수 없습니다.`,cashToken:"USDT는 거래할 때 쓰는 돈입니다. 어떤 코인을 사거나 팔까요?",noAmount:"얼마나 할까요? <code>페페 10달러 사</code>는 10 USDT어치를 사고, <code>페페 10% 내리면 알려줘</code>는 10% 내리기를 기다립니다.",oneAtATime:`주문은 한 번에 하나씩만 받습니다. 코인 하나를 USDT로 사거나, 팔아서 USDT로 받습니다.

예: <code>페페 전부 팔아</code>, 끝나면 <code>테슬라 20달러 사</code>`,onlyUsdt:"금액은 모두 USDT입니다. 1 USDT는 약 1달러라서, <code>페페 10달러 사</code>는 10달러쯤 쓰는 주문입니다.",onlyTimes:`예약은 코인 하나를 정한 금액만큼 매일, 매주, 매달(1일~28일) 사는 것만 됩니다. 때가 되면 살지 물어봅니다.

<code>매일 9시 비앤비 5달러 사줘</code>
<code>매주 월요일 저녁 8시 테슬라 20달러 사줘</code>
<code>매달 15일 금 50달러 사줘</code>`,alone:"저는 혼자서 사고팔지 않습니다. 가격이 되면 알려 드릴 수는 있습니다. 그때 직접 정하시면 됩니다. 예: <code>비앤비 1000 넘으면 알려줘</code>",notAlone:"저는 혼자서 사고팔지 않습니다. 그 가격이 되면 바로 알려 드리겠습니다. 살지 팔지는 그때 직접 정하시면 됩니다.",unsure:e=>`<b>이렇게 읽은 것이 맞나요?</b>

${e}`,wish:{buy:(e,t)=>`${Z(e)} ${te(t)}어치 구매`,sell:(e,t)=>`${Z(e)} ${t>=1?"전부":`${Number((t*100).toFixed(1))}%`} 판매`},oddWords:e=>`

모르는 말: ${e.slice(0,5).map(t=>`“${Y(t.slice(0,30))}”`).join(", ")}`,readByClaude:`

<i>제가 읽지 못한 문장이라 Claude가 대신 읽었습니다.</i>`,claudeToo:`

<i>Claude에게도 물어봤지만 알아내지 못했습니다.</i>`,claudeAsk:`

제가 못 읽는 문장은 Anthropic의 AI인 Claude에게 물어봐도 될까요? 그 문장만 쓰신 그대로 보내고, 이름이나 계좌는 보내지 않습니다. 도움말에서 언제든 바꿀 수 있습니다.`,claudeOn:e=>`이제 못 읽는 문장은 Claude에게 물어보겠습니다.${e?" 방금 쓰신 문장을 다시 보내 주세요.":""}`,claudeOff:"알겠습니다. 쓰신 글은 Claude에게 보내지 않습니다.",helpClaude:e=>`

<blockquote expandable><b>${e?"못 읽는 문장은 Claude에게 묻습니다":"못 읽는 문장을 Claude에게 물어봐도 될까요?"}</b>
Claude는 Anthropic의 AI입니다. ${e?"그 문장만":"허락하시면 그 문장만"} 쓰신 그대로 보내고, 이름이나 계좌는 보내지 않습니다. 비밀 단어, 열쇠, 주소처럼 보이는 글은 보내지 않습니다.</blockquote>`,typedYes:e=>`아래 “${e}” 버튼을 눌러 주세요. 실수로 거래되지 않도록, 글로 쓴 대답은 승인으로 치지 않습니다.`,typedYesTo:"승인을 기다리는 것이 있으면 그 버튼을 눌러 주세요. 실수로 일어나는 일이 없도록, 글로 쓴 대답은 승인으로 치지 않습니다.",nothingOpen:`기다리는 주문이 없습니다. 아무것도 거래되지 않습니다.

가격 알림과 예약은 각 목록에서 지울 수 있습니다.`,tooLate:"이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.",thanks:"별말씀을요.",secret:(e,t)=>`🔒 <b>${e==="words"?"비밀 단어":"비밀 열쇠"}처럼 보입니다. ${t?"보내신 글을 지웠습니다":"보내신 글을 지금 지워 주세요"}</b>

저는 남겨 두지 않았습니다. 하지만 봇과의 대화는 텔레그램 서버를 거치기 때문에, 이제 비밀이 아닐 수 있습니다.${e==="key"?`

거래 번호였다면 괜찮습니다.`:""}

<b>쓰고 계신 계좌의 것이라면 돈을 새 계좌로 옮기세요.</b>
${yt.ko(!0)}

이런 비밀은 지갑 화면에만 적으세요. 저는 절대 묻지 않습니다.`,maybeWords:`무슨 뜻인지 모르겠습니다. <code>페페 10달러 사</code>나 <code>잔고</code>처럼 보내 보세요.

혹시 계좌의 비밀 단어였다면 지금 그 글을 지우고, 지갑 화면에만 적으세요. 저는 아무 데도 넘기지 않았습니다.`,oldButton:"이 버튼은 이제 쓸 수 없습니다.",tooFast:"한꺼번에 너무 많이 왔습니다. 몇 초 뒤에 다시 해 주세요.",onlyText:"저는 글자만 읽을 수 있습니다. <code>페페 10달러 사</code>처럼 적거나 메뉴를 눌러 주세요.",yourId:e=>`텔레그램 ID는 <code>${e}</code>입니다. 이 봇을 직접 운영한다면 이 ID를 OPERATOR_CHAT_ID에 넣으세요. 고장이 나면 알림을 받습니다.`,questions:`<b>자주 묻는 것</b>

하나를 누르거나, 그냥 적어서 물어보세요.`,asks:{what:"이 봇은 뭔가요?",private:"정말 안 보이나요?",safe:"돈은 안전한가요?",words:"폰을 잃어버리면?",cost:"수수료는 얼마?",time:"얼마나 걸리나요?",where:"누가 쓸 수 있나요?",gone:"서비스가 멈추면?",stocks:"진짜 주식인가요?",advice:"뭘 사면 좋나요?",history:"거래 내역"},answers:{what:`<b>이 봇은 무엇인가요?</b>

누가 거래했는지 드러내지 않는 거래 봇입니다. 거래는 Anoma가 만든 결제 시스템 AnomaPay 안에서 합니다. 공개 기록에서 거래는 누구나 볼 수 있지만, 누구의 거래인지는 볼 수 없습니다. 거래할 때마다 얼마나 잘 숨었는지 알려 드리고, 가격이 움직이면 먼저 말을 겁니다.

비공식 오픈소스입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 코드는 전부 공개되어 있습니다.
${ct.replace("https://","")}`,private:`<b>누가 했는지 정말 안 보이나요?</b>

공개 기록에는 안 보입니다. 어떤 코인을 얼마나 언제 거래했는지만 남습니다.

그래도 짐작은 할 수 있습니다. 돈이 들어온 직후에 거래하면 그렇습니다. 얼마나 쉬운지는 “남이 보는 것”에서 알려 드립니다.

AnomaPay 서버는 거래를 하나하나 보지만 이름은 모릅니다. 저는 제때 알려 드리려고 잔고와 거래를 봅니다. 텔레그램은 이 채팅을 볼 수 있습니다.`,safe:`<b>봇이 돈을 가져갈 수 있나요?</b>

아니요. 돈을 움직이는 열쇠는 폰에 있습니다. 저에게는 보기 전용 열쇠만 있어서, 볼 수는 있어도 보낼 수는 없습니다.

그래도 아주 적은 돈으로 시작하세요. 새로 만든 것이고 보안 감사를 받지 않았습니다. 누가 제 서버에 침입하면, 다음에 여기서 지갑을 열 때 가짜 지갑을 보여 주고 돈을 가져갈 수도 있습니다.`,words:`<b>폰을 잃어버리면요?</b>

24개 단어가 있으면 전부 되찾습니다. 새 폰에서 지갑을 열고 “24개 단어로 되찾기”를 누르세요. 단어가 없으면 저도, 다른 누구도 되찾아 드릴 수 없습니다.

단어는 지갑 설정에 있습니다. 종이에 적어 두고, 채팅에는 절대 적지 마세요.`,cost:`<b>수수료는 얼마인가요?</b>

저는 아무것도 받지 않습니다. 거래를 처리하는 수수료를 AnomaPay가 받습니다. 진짜 돈으로 거래해 봤을 때 0.03 USDT쯤이었습니다. 가격이 시장보다 조금 나쁠 수도 있습니다. 둘 다 승인하기 전에 지갑에 나옵니다.

처음 입금할 때는 BNB도 1센트어치쯤 필요합니다.`,time:`<b>거래는 얼마나 걸리나요?</b>

1분쯤 걸립니다. AnomaPay가 누가 했는지 가리는 데 걸리는 시간입니다. 그래서 남보다 먼저 사는 용도로는 맞지 않습니다.

그동안 지갑을 닫아도 됩니다. 끝나면 여기로 알려 드립니다.`,where:`<b>누가 쓸 수 있나요?</b>

만 18세 이상이 개인 용도로 쓸 수 있고, AnomaPay가 서비스하는 곳이어야 합니다. 예를 들어 미국에서는 안 됩니다. 연습은 어디서나 됩니다.

이름도, 이메일도, 신분증도 묻지 않습니다.`,gone:`<b>서비스가 멈추면요?</b>

제가 멈추면: 돈은 제가 아니라 AnomaPay 안에 있습니다. 24개 단어가 있으면 저 없이도 아무 브라우저에서나 지갑을 열 수 있습니다.

AnomaPay가 멈추면: 다시 돌 때까지는 아무도 거래하거나 돈을 뺄 수 없습니다. 2026년 11월에는 고장을 고치는 동안 한동안 계좌를 멈춘 일이 있었습니다. 기다릴 수 있는 돈만 넣으세요.`,stocks:`<b>주식 토큰은 진짜 주식인가요?</b>

아닙니다. 주가를 따라가도록 만든 토큰이지, 주식 그 자체는 아닙니다.

여기서는 다른 코인처럼 USDT로 사고팝니다. 공개 기록에 주소가 남지 않는 것도 같습니다.`,advice:`<b>무엇을 사면 좋을까요?</b>

그건 직접 정하셔야 합니다. 저는 추천하지 않고, 가격이 어디로 갈지도 모릅니다.

거래할 수 있는 것을 보여 드리고, 가격이 움직이면 알려 드릴 수는 있습니다.`,history:`<b>거래 내역은 어디에 있나요?</b>

지갑의 “거래 내역”에 입금, 송금, 거래가 시각까지 모두 있습니다.

세금 신고처럼 기록이 필요할 때는 거기서 표로 복사할 수 있습니다.`},aboutCoin:(e,t)=>`${e.emoji} <b>${Z(e)}</b>
${t===void 0?"지금 가격 없음":`지금 가격 ${me(t)} USDT`}

${e.shelf==="stock"?`주가를 따라가도록 만든 토큰이지, 주식 그 자체는 아닙니다.

`:""}가격과 그 움직임은 알려 드릴 수 있지만, 사도 좋은지는 직접 정하셔야 합니다.`,list:(e,t,n)=>`<b>거래할 수 있는 것</b>

<b>밈코인</b>
${e}

<b>주식 토큰</b>
${t}

<b>코인</b>
${n}

모두 BNB Chain의 USDT로 사고팝니다.`,pickCoin:e=>`<b>${e===void 0?"":`${te(e)}로 `}무엇을 살까요?</b>`,pickAlertCoin:"🔔 <b>어떤 코인을 지켜볼까요?</b>",pickAlertLine:(e,t)=>`${e.emoji} <b>${Z(e)}</b>
지금 가격 ${me(t)} USDT

얼마나 움직이면 알려 드릴까요? 하나를 누르거나, 가격이나 %를 적어 주세요.`,pickPlanCoin:"🗓️ <b>무엇을 정기적으로 살까요?</b>",pickPlanAmount:e=>`${e.emoji} <b>${Z(e)}</b>

한 번에 얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요.`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${Z(e)} ${te(t)}어치</b>

얼마나 자주 물어볼까요? 다른 시간은 <code>매주 금요일 밤 9시 ${Y(we(e))} ${Ke(t)}달러 사줘</code>처럼 보내면 됩니다.`,pickAmount:(e,t,n)=>`${e.emoji} <b>${Z(e)}</b>
${t===void 0?"":`지금 가격 ${me(t)} USDT
`}쓸 수 있는 돈 ${Ie(n)}

얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요. 딱 떨어지는 금액은 다른 이용자들도 많이 써서 덜 눈에 띕니다.`,dayUsedUp:(e,t,n)=>`${e.emoji} <b>${Z(e)}</b>

지금 한도는 하루에 ${te(t)}이고, 오늘 ${te(n)}를 썼습니다. 내일 다시 살 수 있고, 한도를 바꿔도 됩니다.`,pickSell:e=>`<b>무엇을 ${e===void 0?"":e>=1?"전부 ":`${Number((e*100).toFixed(1))}% `}팔까요?</b>`,nothingToSell:"아직 팔 것이 없습니다.",noneTraded:"가지고 계신 코인은 지금 저를 통해 팔 수 없습니다. 제가 아는 AnomaPay 거래 목록에 없는 코인입니다. 코인은 계좌에 그대로 있습니다. 가장 새로운 목록은 지갑에 있습니다.",pickShare:(e,t,n)=>`${e.emoji} <b>${Z(e)}</b>
가진 양 ${Vt(t,e)}${n===void 0?"":`, 지금 ${Ie(n)}`}

얼마나 팔까요? 하나를 누르거나, 30%처럼 적어 주세요.

산 수량 그대로나 딱 절반을 팔면 남이 알아보기 쉬워서, 딱 떨어지는 수량으로 맞춰 드립니다. “전부”만은 맞출 수 없으니, 더 잘 숨으려면 “거의 전부”를 고르세요.`,notHeld:e=>`${Z(e)}: 가지고 있지 않습니다.`,buyCard:(e,t,n,o,s)=>`<b>${te(t)}로 ${Z(e)} 구매</b>

${e.emoji} 약 ${Kt(n,e)}
가격 ${me(o)} USDT

${s?"지갑에서 ":""}승인하셔야 삽니다. ${mt}분 안에 승인하면 되고, 가격은 그때 다시 확인합니다.`,sellCard:(e,t,n,o,s,a)=>`<b>${Z(e)} ${n>=1?"전부":`${Es(n)}%`} 판매</b>

${e.emoji} ${Kt(t,e)}${n>=1?"":" (딱 떨어지게)"}
💵 약 ${te(o)}${s===void 0?"":`
산 값보다 ${ze(s)}`}

${a?"지갑에서 ":""}승인하셔야 팝니다. ${mt}분 안에 승인하면 되고, 가격은 그때 다시 확인합니다.`,paused:"AnomaPay가 지금 BNB Chain 서비스를 멈춰 두었습니다. 돈은 그대로 있습니다. 나중에 다시 해 주세요.",noPrice:(e,t)=>t?`${Z(e)}: ${t}부터 가격이 들어오지 않습니다. 나중에 다시 해 주세요.`:`${Z(e)} 가격을 지금 가져오지 못했습니다. 잠시 뒤 다시 해 주세요.`,crumb:e=>`${Z(e)}: 가진 것이 AnomaPay 수수료(0.03 USDT쯤)만큼도 안 됩니다. 거래해도 남는 것이 없습니다.`,tooLittle:(e,t)=>`쓸 수 있는 돈은 ${Ie(e)}인데 이 주문은 ${ft(t)}입니다.`,overTrade:(e,t)=>`지금 한도는 한 번에 ${te(e)}인데, 이번 주문은 ${ft(t)}입니다.`,overDay:(e,t,n)=>`지금 한도는 하루에 ${te(e)}입니다. 오늘 이미 ${te(t)}를 썼고, 이번 것까지 하면 ${ft(n)}가 됩니다.`,noOrder:"주문을 넣지 않았습니다. ",noPlan:"예약하지 않았습니다. ",orderGone:"그 주문을 찾지 못했습니다.",orderClosed:"이미 끝난 주문입니다.",orderExpired:`${mt}분이 지나 가격이 바뀌었을 수 있습니다. 다시 하면 새 가격으로 보여 드립니다.`,orderChanged:"주문을 보여 드린 뒤에 잔고나 한도가 바뀌어서 이 주문은 넣지 않았습니다.",approveOnPhone:"진짜 주문은 지갑에서 승인합니다. 주문 아래 버튼을 눌러 주세요.",cancelled:"취소했습니다. 아무것도 거래하지 않았습니다.",cancelledRest:"취소했습니다. 다만 그 전에 승인하신 것은 이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.",sent:(e,t)=>`📨 <b>주문이 나갔습니다</b>
${re(At.step[t==="buy"?"buying":"selling"](e))}

지금 AnomaPay가 거래한 사람을 가리는 작업을 하고 있습니다. 1분쯤 걸립니다. 지갑은 닫아도 됩니다. 끝나면 여기로 알려 드립니다.`,unknownOutcome:(e,t,n)=>`⏳ <b>주문 결과를 기다립니다</b>
${re(At.step[t==="buy"?"buying":"selling"](e))}

<b>다시 주문하지 마세요.</b> 같은 거래가 두 번 될 수 있습니다. 돈은 사라지지 않습니다. 거래가 됐거나, 아니면 계좌가 그대로입니다.

${n?"AnomaPay가 주문을 받은 것까지는 확인했습니다. 어떻게 끝났는지 보이는 대로 여기로 알려 드립니다.":"AnomaPay에 보내다가 연결이 끊겨서, 도착했을 수도 있고 아닐 수도 있습니다. 계속 확인하고, 어떻게 됐는지 여기로 알려 드립니다."}`,failed:(e,t,n)=>`⚠️ <b>${t==="buy"?"사지":"팔지"} 못했습니다</b>
${re(Z(e))}${n?`

${Os(n,e)?re(Y(n)):Y(n)}`:""}`,step:{buying:e=>`${Z(e)} 구매`,selling:e=>`${Z(e)} 판매`,sending:e=>`${Y(e)} 보내기`,adding:e=>`비공개 계좌로 ${Y(e)} 옮기기`},lost:(e,t)=>`⚠️ <b>${t}분이 지나도 확인되지 않습니다</b>
${re(e)}

안 된 것으로 보고 그만 기다립니다. 실제로 가진 것은 잔고에서 볼 수 있습니다.`,done:e=>`✅ <b>${e==="buy"?"구매":"판매"}가 끝났습니다</b>`,receipt:(e,t)=>re(et(e)+(t===void 0?"":`, 산 값보다 ${ze(t)}`)),cashLeft:e=>`
남은 돈 ${re(Ie(e))}`,inPublic:e=>`

👁️ ${e?"진짜 거래였다면 공개 기록에 남을 것":"공개 기록에 남은 것"}
<blockquote>코인, 금액, 시각: 누구나 볼 수 있음
거래한 사람: ${bt("가려짐")}</blockquote>`,whoseBar:"보통 거래 봇이었다면 검은 줄 자리에 지갑 주소가 적혔을 것입니다.",recordNote:"<i>공개 기록을 열면, 이 거래를 본 IP 주소를 BscScan이 알게 됩니다.</i>",elsewhere:(e,t)=>`❓ <b>${e==="buy"?"구매":"판매"}가 끝났습니다. 직접 하셨나요?</b>
${re(et(t))} (수수료 포함)

${At.notThroughMe}`,swapped:e=>`❓ <b>코인을 바꿨습니다. 직접 하셨나요?</b>
${re(et(e))} (수수료 포함)

${At.notThroughMe}`,notThroughMe:"저를 거치지 않고 이 계좌로 한 거래입니다. 다른 기기에서 하셨을 수 있습니다. 직접 하셨다면 괜찮습니다. <b>아니라면 바로 아래 버튼을 누르세요.</b>",wasMe:"알겠습니다. 계속 지켜보겠습니다.",notMe:`⚠️ <b>그렇다면 누군가 24개 단어를 알아낸 것입니다. 지금 돈을 옮기세요.</b>

${yt.ko()}`,arrived:(e,t,n,o)=>`💵 <b>돈이 비공개 계좌에 들어왔습니다</b>
${re(te(e)+(Math.abs(t-e)<.01?"":`. 쓸 수 있는 돈은 모두 ${Ie(t)}입니다.`))}

👁️ ${o?"이 돈이 들어온 것은 남에게 보입니다.":"보통 주소에서 온 돈이라면 들어온 것이 남에게 보입니다. 그럴 때"} 지금 바로 거래하면 누가 했는지 남이 쉽게 알 수 있습니다. 다른 이용자들도 AnomaPay를 쓰고 나면 어려워집니다.`+(n?`

<b>3단계 중 마지막:</b> 몇 시간 뒤에 작은 거래를 한 번 해 보세요. 숨기 좋은 때가 되면 알려 드릴까요?`:""),arrivedCoin:(e,t)=>`📥 <b>${t==="nothing"?"모르는 코인이":"코인이"} 들어왔습니다</b>
${re(Y(e))}

`+{price:"손익을 알려 드릴 때는 지금 가격에 산 것으로 셉니다.",name:"지금 가격을 받지 못해서 손익은 알려 드리지 못합니다.",nothing:"이름과 수량, 가격을 제가 알 수 없습니다. 어디서 왔는지 모르는 것이면 그대로 두세요."}[t],sentOut:(e,t)=>`✅ <b>보내기가 끝났습니다</b>
${re(Y(e))}

👁️ ${t?"금액과 받은 주소는 남에게 보입니다. 누가 보냈는지는 기록에 없지만, 금액이 앞서 한 입금이나 판매와 맞으면 짐작할 수 있습니다.":"누가 누구에게 얼마를 보냈는지 남에게 보이지 않습니다."}`,leftUnasked:e=>`⚠️ <b>돈이 나갔습니다. 직접 보내셨나요?</b>

비공개 계좌에서 나간 것: ${re(Y(e))}. 지갑에서 보냈다는 연락을 받지 못했습니다. 직접 보내셨다면 괜찮습니다.

<b>아니라면 누군가 24개 단어를 알아낸 것입니다. 지금 돈을 옮기세요.</b>
${yt.ko()}`,waiting:e=>`📥 <b>입금한 돈이 도착했습니다</b>

${re(te(e))}가 아직 입금 주소에 있습니다. 누구나 볼 수 있는 곳입니다. 다음 화면에서 비공개 계좌로 옮기세요.`,deposit:e=>`➕ <b>입금</b>

1. 입금 화면을 여세요. 입금 주소는 그 화면에만 있습니다. 채팅에 적힌 주소는 믿지 마세요.
2. 거래소나 지갑에서 그 주소로 USDT를 <b>BNB Chain(BEP20)</b>으로 보내세요.${e?" <b>처음 한 번만</b> BNB도 아주 조금 보내세요. 네트워크 수수료로 1센트어치쯤 씁니다.":""}
3. 도착하면 여기로 알려 드립니다. 그때 지갑에서 한 번 누르면 비공개 계좌로 옮겨집니다.

👁️ 그 주소로 들어온 돈과, 그 돈이 AnomaPay로 들어간 것까지는 남에게 보입니다. 그다음에 하는 거래에는 주소가 남지 않습니다.`,depositPractice:"연습에서는 입금 대신 가짜 돈을 받습니다. 진짜 계좌라면 이 자리에서 입금 화면이 열립니다.",withdraw:`📤 <b>보내기</b>

보내기는 지갑에서 직접 하셔야 합니다. 저는 돈을 움직일 수 없습니다.

• 보통 주소(0x…)로는 <b>BNB Chain(BEP20)</b>으로 나갑니다. 거래소로 보낸다면 그 코인을 BEP20으로 받는지 먼저 확인하세요. 금액과 그 주소는 남에게 보입니다.
• 다른 AnomaPay 계좌로 보내면 누가 누구에게 얼마를 보냈는지 보이지 않습니다.

팁: 돈을 넣었던 그 지갑으로 되돌려 보내지 마세요. 넣은 사람과 보낸 사람이 같다는 것을 누구나 알 수 있습니다.`,withdrawPractice:`📤 <b>보내기</b>

보내기는 지갑에서 합니다. 가짜 돈은 실제로 나가지 않지만, 남에게 무엇이 보이는지는 그대로 볼 수 있습니다. 보통 주소로 보내면 금액과 그 주소가 보이고, 다른 AnomaPay 계좌로 보내면 누가 누구에게 얼마를 보냈는지 보이지 않습니다.`,balanceUnread:"아직 잔고를 읽지 못했습니다. 잠시 뒤 다시 해 주세요.",balance:(e,t,n,o,s)=>`💰 <b>${Ie(e)}</b>${n?`
<i>지금 가격이 없는 코인은 뺀 값입니다</i>`:""}

${t.join(`
`)}${s?`

${s}`:""}

👁️ 남이 보는 것: ${bt("가려짐")}${o?`

<i>${o}분 전에 읽은 값입니다</i>`:""}`,soonBought:e=>`방금 산 것(${Y(we(e))})은 보통 1분 안에 여기 나옵니다.`,soonSold:"방금 판 돈은 보통 1분 안에 여기 나옵니다.",cashLine:e=>`💵 현금: ${Ie(e)}`,holding:(e,t,n,o)=>`${e.emoji} ${Y(we(e))}: ${n===void 0?`${Vt(t,e)} (지금 가격 없음)`:`${Ie(n)}${o===void 0?"":`, ${ze(o)}`}`}`,nameless:e=>`${e.emoji} ${e.short}: 제가 아는 목록에 없는 코인이라 수량을 알 수 없습니다`,eye:{...pt.ko.eye,title:"👁️ <b>남이 보는 것</b>",nothing:"아직 공개 기록에 남은 것이 없습니다.",estimate:e=>`<i>${e?`다른 이용자들의 숨은 기록 ${e.toLocaleString("en-US")}개로 `:""}어림짐작한 것이라 틀릴 수 있습니다.</i>`,canFind:"남이 찾아낼 수 있는 것",couldFind:"진짜 돈이었다면 남이 찾아낼 수 있는 것",line:(e,t)=>`
• ${e}  ${t}`,in:(e,t)=>t?`${Y(e)} 들어옴`:`어떤 주소에서 ${Y(e)} 들어옴`,out:(e,t)=>t?`${Y(e)} 나감`:`어떤 주소로 ${Y(e)} 나감`,onlyIf:{in:"보통 주소에서 왔다면",out:"보통 주소로 보냈다면"},trade:(e,t)=>`${et(e)}${t?" (수수료 포함)":""}`,now:"지금",atAddress:e=>`입금 주소에 ${te(e)}`,left:e=>`
… 그 밖에 ${e}개. 지갑에서 모두 볼 수 있습니다.`,hidden:`

거래한 사람과 잔고: ${bt("가려짐")}`,practice:`

<i>처음 받은 가짜 돈은 일주일 전에 넣은 것으로 쳤습니다. 연습은 공개 기록에 남지 않습니다.</i>`,ahead:"이대로 하면 누가 했는지 남이 쉽게 알 수 있습니다.",better:`<blockquote expandable><b>더 잘 숨으려면</b>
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

돈이 들어온 뒤로 다른 이용자들의 입금, 송금, 거래가 ${at(e)}건쯤 있었습니다. 이제는 거래해도 누가 했는지 남이 알기 더 어렵습니다. 서두를 필요는 없습니다. 기다릴수록 더 어려워집니다.`,noCount:e=>`👁️ <b>숨기 좋은 때를 지금은 알 수 없습니다</b>

${e}부터 답하는 공개 서버가 없어서, 다른 이용자들이 얼마나 썼는지 셀 수 없습니다. 계속 확인하고, 알게 되면 알려 드리겠습니다.

기다리지 않으실 거라면, 입금한 뒤 되도록 오래 있다가 거래하세요. 한 시간보다 하루가 훨씬 낫습니다.`,late:e=>`<i>${e}에 있었던 일입니다. 이제야 알려 드립니다.</i>`,stop:(e,t,n,o,s)=>`📉 <b>산 코인이 ${s}% 이상 내렸습니다</b>
${re(`${Z(e)}, 산 값보다 ${Je(t)} 내림. 산 값 ${te(n)}, 지금 ${te(o)}`)}

팔까요? 승인하기 전에는 아무것도 팔지 않습니다.

${s}%라는 기준은 설정에서 바꿀 수 있습니다.`,profit:(e,t,n,o,s)=>`📈 <b>산 코인이 ${s}% 이상 올랐습니다</b>
${re(`${Z(e)}, 산 값보다 ${Je(t)} 오름. 산 값 ${te(n)}, 지금 ${te(o)}`)}

이익을 챙길까요? 승인하기 전에는 아무것도 팔지 않습니다.

${s}%라는 기준은 설정에서 바꿀 수 있습니다.`,kept:e=>`${Z(e)}: 그대로 둡니다. 가격이 절반쯤 되돌아오거나 더 사기 전에는 같은 알림을 보내지 않습니다.`,alerts:(e,t,n)=>{const o=[t!==null&&`${t}% 내리`,n!==null&&`${n}% 오르`].filter(Boolean).join("거나 ").replace(/내리$/,"내릴").replace(/오르$/,"오를");return`🔔 <b>가격 알림</b>

${e.length?`${e.join(`
`)}

지우려면 아래에서 누르세요.`:"아직 없습니다."}

<code>비앤비 1000 넘으면 알려줘</code>, <code>페페 10% 내리면 알려줘</code>처럼 보내면 추가됩니다.${o&&`

산 코인이 ${o} 때도 알려 드립니다.`}`},alertLine:(e,t,n)=>`${e.emoji} ${Y(we(e))} ${me(n)} USDT ${t==="above"?"이상":"이하"}`,alertShort:(e,t,n)=>`${Gt(e)} ${me(n)} ${t==="above"?"이상":"이하"}`,alertHead:`🔔 <b>이렇게 되면 알려 드리겠습니다</b>

`,alertSet:(e,t,n)=>`${e}

지금 ${me(t)} USDT. ${Je(n)==="0%"?"거의 다 왔습니다.":`${Je(n)} 더 ${n>0?"올라야":"내려야"} 합니다.`}`,alertPassed:(e,t)=>`${Z(e)}: 이미 그 가격입니다. 지금 ${me(t)} USDT입니다.`,alertFar:(e,t,n)=>`${e.emoji} <b>${Z(e)}</b>

지금 가격은 ${me(n)} USDT인데, ${me(t)} USDT는 많이 떨어져 있습니다. 이 가격이 맞나요?`,untraded:`

지금은 AnomaPay에서 이 코인을 거래할 수 없습니다.`,alertHit:(e,t,n,o)=>`🔔 <b>${Y(we(e))}, ${me(t)} USDT에 닿았습니다</b>

지금 ${me(n)} USDT, 알림을 건 뒤로 ${ze(o)}.

아무것도 거래하지 않았습니다.`,blind:(e,t)=>`⚠️ <b>가격을 볼 수 없는 코인이 있습니다</b>
${re(`${Is(e)}${e.length>3?` 외 ${e.length-3}개`:""}`)}

${t}부터 가격이 들어오지 않습니다. 다시 들어올 때까지는 가격 알림도, 산 코인이 많이 내리거나 올랐다는 알림도 보내 드리지 못합니다. 들어오면 이어서 지켜봅니다.`,tooManyAlerts:e=>`알림은 ${e}개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.`,when:pt.ko.when,plans:e=>`🗓️ <b>예약 구매</b>

${e.length?`${e.join(`
`)}

지우려면 아래에서 누르세요.`:"아직 없습니다."}

<code>매일 9시 비앤비 5달러 사줘</code>, <code>매주 월요일 저녁 8시 테슬라 20달러</code>처럼 보내면 추가됩니다.

저는 물어보기만 합니다. 살 때마다 승인이 필요합니다.`,planLine:(e,t,n)=>`${e.emoji} ${Y(we(e))} ${te(t)}어치, ${n}`,planShort:(e,t,n)=>`${Gt(e)} ${te(t)}, ${n.every==="day"?"매일":n.every==="week"?As[n.weekday??1]:`${n.monthday??1}일`} ${tt(n.hour)}:${tt(n.minute)}`,planSet:(e,t,n,o)=>`🗓️ <b>때가 되면 물어보겠습니다</b>

${e}
첫 번째: ${t}부터 한 시간 안${n?` (${Y(n)})`:""}${o}

살 때마다 승인이 필요합니다.

👁️ 늘 같은 때에 같은 금액을 사면 한 사람이 사는 것임을 남이 알아챌 수 있습니다. 그래서 물어보는 시각을 매번 바꿉니다. 금액도 가끔 바꿔 보세요.`,countInUtc:`

지갑을 한 번 열기 전까지는 UTC로 셉니다. 그 뒤로는 계신 곳의 시간으로 셉니다.`,planDue:(e,t,n,o)=>`🗓️ <b>예약한 구매 시간입니다</b>
${re(`${e.emoji} ${Z(e)} ${te(t)}어치${o===void 0?"":`, 지금 가격 ${me(o)} USDT`}`)}
${n}

승인하기 전에는 아무것도 사지 않습니다.`,planUntraded:e=>`🗓️ <b>예약한 구매 시간인데 지금은 살 수 없습니다</b>
${re(e)}

지금은 AnomaPay에서 이 코인을 거래할 수 없습니다. 다음 예약 때 다시 물어보겠습니다.`,planMissed:(e,t)=>`🗓️ <b>예약한 구매를 놓쳤습니다</b>
${re(e)}

아무것도 사지 않았습니다. ${t}에 물어봤어야 하는데 그러지 못했습니다. 다음 예약 때 다시 물어보겠습니다.`,planSkipped:"이번은 건너뜁니다. 다음 예약 때 다시 물어보겠습니다.",planGoing:"이 예약 구매는 이미 나갔습니다. 끝나면 여기로 알려 드립니다.",planDone:e=>`이 예약 구매는 이미 했습니다: ${e}. 다음 예약 때 다시 물어보겠습니다.`,planStopped:"예약을 지웠습니다. 다시 묻지 않습니다.",tooManyPlans:e=>`예약은 ${e}개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.`,limit:e=>e===null?"제한 없음":te(e),settings:e=>`⚙️ <b>설정</b>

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

${Qt.ko}`)+`

계좌와 돈은 지갑에 그대로 있습니다. 다시 지켜보게 하려면 지갑 설정에서 켜세요.`,notWatching:e=>`<b>이제 이 계좌를 지켜보지 않습니다</b>

보기 전용 열쇠를 지웠습니다. 그래서 잔고를 읽거나 미리 알려 드릴 수 없습니다.${e?"":` ${Qt.ko}`}

이 열쇠는 바꿀 수 없습니다. 누가 전에 베껴 갔을 것 같으면 지갑 설정에서 새 계좌를 만들고 돈을 옮기세요. 저를 다시 켜는 것도 거기서 할 수 있습니다.`,profile:{short:"내 주소를 남기지 않는 BNB Chain 거래 봇. 기록에는 거래만 남고, 누가 했는지는 남지 않습니다. 비공식, 오픈소스.",about:`거래는 보여도, 누군지는 안 보입니다.

• AnomaPay 안에서 사고팔아서 공개 기록에 누가 했는지 남지 않습니다
• 돈을 움직이는 열쇠는 폰에만 있습니다. 봇은 볼 수만 있습니다
• 가격 알림, 예약 구매, 산 코인이 많이 내리거나 오를 때 먼저 말을 겁니다
• 가짜 돈으로 전부 해 볼 수 있습니다

비공식 오픈소스 프로젝트이며, Anoma, AnomaPay, Binance가 만든 것이 아닙니다.`,commands:{start:"메뉴",buy:"구매",sell:"판매",balance:"내가 가진 것",stranger:"남이 보는 것",alerts:"가격 알림",plans:"예약 구매",settings:"한도와 그 밖의 설정",practice:"가짜 돈으로 연습",language:"한국어 / English",help:"쓸 수 있는 말",forget:"봇이 아는 내 정보 지우기"},menuButton:"지갑"}},cn={en:xt,ko:At};function jr({openly:e,coverTold:t,lang:n},o){if(e)return{text:Vo(o),explains:!1};const s=!t&&Ma(o);return{text:s?`${o}

${cn[n??"en"].covered}`:o,explains:s}}const Wr=`abandon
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
`),Cs=e=>e.normalize("NFKC").toLowerCase().split(/[^\p{L}]+/u).filter(Boolean),Ls=new Set(Wr);function vt(e){const t=[...new Set(Cs(e))];return{words:t.length,known:t.filter(n=>Ls.has(n)).length}}const Fr=/(?<![\w/])(?:0x)?(?:[\da-f]\s?){63}[\da-f](?![\da-z])/i;function Rr(e){if(Fr.test(e))return"key";const{words:t,known:n}=vt(e);if(t>=12&&n>=t*.8)return"words";let o=0;return Cs(e).some(s=>(o=Ls.has(s)?o+1:0)>=8)?"words":void 0}const qr=/(?:https?:\/\/|\bwww\.)\S+|\b[a-z\d-]+(?:\.[a-z\d-]+)*\.[a-z]{2,}\/\S+/gi,wo=/0x(?:[\da-fA-F]{64}|[\da-fA-F]{40})(?![\da-zA-Z])|(?<![\da-zA-Z])(?=[A-Za-z]*[1-9])[1-9A-HJ-NP-Za-km-z]{32,}(?![\da-zA-Z])/g;function Hr(e,t,n){const o=d=>{const u=Pt(e,d)??Pt(e,n?.(d)??"");return u?.symbol===ne?void 0:u?.address};let s=!1,a;const r=new Set;return{text:t.replace(qr,d=>{const u=d.match(wo)??[];if(!u.length)return d;const g=u.map(o).findLast(Boolean);return s||=!g,` ${g??""} `}).replace(wo,d=>{const u=o(d);return u?r.add(u):Pt(e,d)||(a??=d),u??d}),lost:s,stranger:a,coin:r.size===1?[...r][0]:void 0}}const Ds=["what","private","safe","words","cost","time","where","gone","stocks","advice","history"],Yr=e=>Ds.includes(e),zr=[["deposit",/\b(?:sent|deposit\w*|transferred|paid in)\b.*(?:n't|\b(?:not|never|nothing|missing|where))\b|\bnot (?:arrived?|showing|received)\b|\bwhere (?:do|can) i (?:get|find|buy) (?:some )?usdt\b/,/(?:입금|돈|송금|보냈)\S* (?:\S+ )?안 ?(?:와|왔|보여|보이|떠|뜨|나와|도착)|안 ?들어[왔와오]/],["words",/\b(?:seed|mnemonic|recovery|back ?up|restore|private keys?|secret (?:keys?|phrase|words?)|24 words|(?:lost|lose|losing|forgot|forget|find|where are|what are) (?:my |the )?words|password|log ?in|(?:lost|lose|losing|broke|change[ds]?|new|two|both|second|another|other|different) (?:my |a |the )?(?:phones?|devices?)|(?:phone|device) (?:is |was |got |gets )?(?:lost|stolen|broken|dies|died))\b/,/시드|니모닉|복구|복원|되찾|백업|(?:개인|비밀|프라이빗) ?키|단어|비밀 ?번호|비번|로그인|(?:폰|기기)[을를이가은는]? ?(?:잃|분실|잊|바꾸|바꿨|바뀌|고장|도난|훔|깨)|(?:새|다른|두) ?(?:폰|핸드폰|휴대폰|기기)|기기 ?변경/],["safe",/\b(?:safe|safety|safely|secure|security|hack(?:s|ed|ers?|ing)?|steal(?:s|ing)?|stolen|scam(?:s|mers?)?|legit|rug(?:pull)?|trust(?:ed|worthy)?|audit(?:s|ed)?|custody|(?:non-?)?custodial|risk(?:s|y)?|keys?|lose (?:my |all )*(?:money|funds)|a lot of money)\b/,/안전|보안|해킹|해커|훔쳐|훔치|먹튀|사기(?:야|인|예|이|임|냐|는|죠|꾼|아)|믿을|믿어도|믿고|위험|열쇠|(?:^| )키[는를가은] |떼먹|큰 ?돈|(?:가져|빼)(?:가|갈)/],["gone",/\b(?:disappears?|vanish(?:es)?|offline|(?:shuts?|goes) down|(?:is|are) (?:the |your )?(?:anoma ?pay|bot|servers?|service|app|wallet|site|it|this) down|goes (?:away|bankrupt)|stops? (?:working|running)|(?:if|when) .*(?:stops?|closes?|gone|dies|fails?))\b/,/(?:봇|서버|페이|서비스|회사|아노마)\S* ?(?:사라|없어|망하|망해|망할|멈추|멈춰|멈출|꺼지|꺼져|닫|중단|종료|죽|파산)|(?:사라지|없어지|망하|멈추)면/],["time",/\b(?:how (?:long|fast|quick|slow)|slow(?:er)?|fast(?:er)?|quick(?:er)?|speed|stuck|pending|takes? (?:so |too |this )?long|snip(?:e|er|ing))\b/,/얼마나 ?걸|오래 ?걸|시간[이은]? ?(?:얼마나|오래|걸)|느려|느린|느리|빨라|빠르|빠른|속도|몇 ?(?:분|초)|언제 ?(?:끝|완료|체결)|안 ?끝나|멈췄|멈춘|스나이[핑퍼]/],["cost",/\b(?:fees?|gas|slippage|commissions?|costs?|charges?|expensive|free)\b/,/수수료|가스비|슬리피지|비용|공짜|무료|떼(?:가|어)/],["private",/\b(?:private|privately|privacy|anonym\w*|track(?:s|ed|ing|able)?|trac(?:e|es|ed|eable|ing)|visible|hidden|hides?|public record|on-?chain|bscscan|(?:who|can|could|do|does|will) (?!i\b|you know\b).*\b(?:sees?|knows?|find out|read|tell (?:that|who|it)))\b/,/익명|추적|프라이버시|사생활|공개|들키|(?:누가|남이|남들이|남한테|다른 ?사람|바이낸스|정부|국세청|경찰|텔레그램|친구).*(?:알|볼|봐|보|읽)|(?:숨|가려|감춰)\S* ?(?:지|져|줘|주|나|돼|되)|티 ?(?:나|안)|보이(?:나|냐|니|는|지|죠)|(?:안|진짜|정말|다) 보여|주소\S* 보여/],["stocks",/\b(?:real|actual) (?:shares?|stocks?)\b|\b(?:stocks?|shares?)\b.*\breal\b|\bdividends?\b/,/진짜 ?주식|주식.*(?:진짜|실제)|배당/],["advice",/\b(?:recommend\w*|suggest\w*|advice|gainers?|trending|predict\w*|(?:what|which)\b.*\b(?:buy|good|best)|(?:best|good) (?:coins?|tokens?|stocks?))\b/,/추천(?!인)|전망|유망|급등주|좋은 ?(?:코인|종목|주식)|뭐가 ?(?:좋|오를)|뜨는|뜰 ?(?:코인|종목)/],["history",/\b(?:history|transactions?|trades|past orders|statement|export|csv|tax(?:es)?)\b/,/내역|기록|세금|영수증|(?:내|지난|최근) ?거래/],["where",/\b(?:kyc|passport|id card|identity|verif\w+|sign ?up|regist\w+|e-?mail|phone number|how old|under ?age|minor|country|countries|(?:in|from) the us|usa|united states|america|region|available in|(?:il)?legal|allowed|banned|who can use|where (?:can i use|does (?:it|this) work))\b/,/신분증|인증|가입|이메일|전화번호|나이|미성년|몇 ?살|나라|국가|미국|한국|해외|외국|합법|불법|(?:누가|어디서?) ?(?:쓸|쓰|써|사용|돼|되)/],["what",/\b(?:what(?:'?s| is| are) (?:this|that|you|it|the bot|anoma\w*)|who (?:are you|made|makes|built|runs|owns|created|is behind)|are you (?:an? |the )?(?:bot|human|real|robot|person|ai|binance|anoma\w*|telegram)|official|unofficial|anoma ?pay|open ?source|source code|github|about (?:you|this bot)|different|why should i use|make this)\b/,/(?:너|넌|이거|이건|이게|봇)[은는이]? ?(?:대체 |도대체 )?(?:뭐|누구|뭔|무엇|무슨|정체)|공식|누가 ?만(?:들|든)|만든 ?(?:사람|곳|데|것|거)|소스|깃허브|아노마 ?페이|아노마[가는란]? ?(?:뭐|무엇|뭔|뭡)|사람(?:이야|이에요|이세요|인가| 있)|차이|뭐가 ?(?:달라|다르|다른)|왜 ?(?:써|쓰)/],["withdraw",/\b(?:withdraw\w*|(?:get|take|move|pull) (?:my |all |the )*(?:money|funds|usdt) (?:out|back))\b/,/출금|인출|돈\S* ?(?:\S+ )?(?:빼|뺄|뽑|꺼내)/],["deposit",/\b(?:deposit\w*|top ?up|(?:add|put in|fund) (?:my )?(?:money|funds|usdt|account|wallet)|bep-?20)\b/,/입금|충전|돈\S* ?(?:\S+ )?넣/]],_r=[["deposit",/\b(?:which|what) (?:network|chain)\b|(?:어느|무슨|어떤) ?(?:네트워크|체인|망)/],["safe",/\bcan (?:you|it|the bot|this bot|anyone|anybody|somebody|someone|they|anoma\w*) (?:\w+ )?(?:spend|take|use|move|touch|access) (?:all )?(?:of )?my (?:money|funds|coins|usdt|crypto|balance)\b(?!.*\bto\b)|사기 ?(?:아니|아냐|맞)/],["time",/\b(?:trade|order|swap|it|this)(?:'s| is)? (?:still )?(?:stuck|pending)\b/],["cost",/(?<!\b(?:no|without) )\bfees?\??$|수수료[는가은]?\??$/]],go=/\?|^(?:and |so |but |ok |hey |hi |please )?(?:how|what|what's|whats|why|which|who|where|when|is|are|am|can|could|do|does|did|should|will|would|tell me)\b|얼마|어떻|왜|뭐|뭘|뭔|무엇|무슨|언제|누가|누구|어디|어때|(?:나요|까요?|냐|니|죠|되나|돼|되|임)$|알려/,Kr=/\bshould i (?:buy|sell|trade|invest|hold|get)\b|\bwhat to buy\b|\b(?:buy|get|pick|choose) (?:me )?(?:something|anything|the best|a good)\b|\b(?:is|are) .*\bgood (?:buy|investment|time|idea|coin|token)\b|^(?:will|is|are|does|do|can) (?!.*\b(?:alert|tell|notify|remind|if|when|buy|sell)\b).*\b(?:go(?:ing)?(?: to go)? (?:up|down)|pump|dump|moon|rise|crash)\b|(?:^|\s)(?:뭐|뭘|무엇을|어떤 ?거|어느 ?거) ?(?:사지|살까|사야|사면)|추천(?!인)|(?:살까|팔까) 말까|오를까|떨어질까|내릴까|(?:오를|떨어질|내릴) ?(?:것|거) ?같|(?:사|팔아)도 ?(?:돼|되|될|괜찮)/,Gr=/^(?:how|what|what's|whats|which|where|why|who|should|어떻게|어떡해|어디|어디서|뭐|뭐야|뭐라고|뭘|뭐를|무엇을|무엇|무슨|어떤|왜|(?:방)?법[은이을]?)$/,dn=e=>e.normalize("NFKC").toLowerCase().replace(/[’‘`´]/g,"'").replace(/\s+/g," ").trim(),ko=e=>Gr.test(e),Ft=e=>{const t=dn(e);return go.test(t)||go.test(t.replace(/[!.~\s]+$/,""))},Vr=e=>Kr.test(dn(e)),Qr=e=>_r.find(([,t])=>t.test(dn(e)))?.[0];function Us(e){const{words:t,known:n}=vt(e);if(t>=3&&n===t)return;const o=dn(e);return zr.find(([,s,a])=>s.test(o)||a.test(o))?.[0]}const Xr=e=>e.split(/\s+/),js=e=>new Map(e.flatMap(([t,n])=>Xr(n).map(o=>[o,t]))),Zr=js([["buy","buy buying get getting grab purchase ape invest spend put throw"],["sell","sell selling dump unload liquidate close exit"],["swap","swap convert exchange trade turn switch"],["alert","alert alerts notify ping remind watch warn inform"],["price","price prices quote chart charts"],["deposit","deposit"],["withdraw","withdraw send transfer"],["plan","schedule scheduled recurring regularly regular auto automatic automatically dca"],["not","dont cannot not never"],["off","cancel stop delete remove undo abort clear off nevermind"],["if","if when once whenever after until till unless"],["up","up rise rises rising rose risen gain gains gained climb climbs climbed jump jumps jumped pump pumps pumped increase increases increased"],["down","down drop drops dropping dropped fall falls falling fell fallen lose loses lost crash crashes crashed dips dipped dumps decrease decreases decreased"],["above","above over exceed exceeds higher"],["below","below under beneath lower"],["hit","hit hits reach reaches reached touch touches gets becomes equals cross crosses costs"],["limit","limit"],["to","to"],["by","by"],["at","at"],["all","all everything entire whole"],["except","but except keep keeping leave leaving"],["foreign","won krw eur euro euros gbp pound pounds jpy yen cny yuan € £ ¥ ₩"],["later","tomorrow tonight later soon next"],["oddtime","hour hours minute minutes day days week weeks month months year years weekday weekdays weekend weekends biweekly hourly yearly twice every each last"],["memes","meme memes memecoin memecoins"],["stocks","stock stocks equity equities"],["filler",`of for worth with into in my mine me the a an please pls plz on some and i i'd i'll i'm i've im want wanna would like can could may will do or you u we us our let's lets go goes going gone went gonna
     ahead just now right away today immediately asap quickly quick fast hey hi hello yo ok okay yes yeah yep sure thanks thank thx ty bot sir this that it its it's is be are amount order
     place make do give gimme from using use via coin coins token tokens share shares etf etfs usd usdt dollar dollars buck bucks $ current currently market holding holdings position have has hold own got more
     another again only exactly about around extra back value then rest bag bags stack balance wallet account funds money am`]]),Ye="(?:해|해요|해줘|해줘요|해줘라|해주세요|해주십시오|해주라|해줄래|해줄래요|해주실래요|해주시겠어요|해라|하자|하고|하기|하라고|할게|할게요|할께|할래|할래요|할까|할까요|합니다|하겠습니다|하려고|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|좀|요)?",De="(?:줘|줘요|줘라|주세요|주십시오|주라|주라고|줄래|줄래요|주실래요|주시겠어요|줄게|줄게요|주실|주면|주시면|주고|줄)",Jr=/(?:으로|이랑|에서|까지|부터|을|를|은|는|이|가|도|만|로|의|에|랑|하고|과|와|나|요)$/u,ei=[[["buy"],new RegExp(`^(?:사(?:${De}|자|자고|라|라고|봐|봐요|보자|볼게|볼래|볼까|요|죠|고|기|게|다|다줘|면|려고|려고요|두자|둬|놔|놔줘|놓자|는)?|살(?:래|래요|게|게요|께|께요|까|까요|거야|거예요|겁니다)?|삽니다|산다|사겠습니다|(?:매수|구매|구입)${Ye}|담아${De}?|담자|담을래)$`)],[["sell"],new RegExp(`^(?:팔(?:아(?:${De}|라|라고|요|봐|버려|버리자|치워|치우자)?|자|래|래요|게|게요|께|고|기|다|면|려고|려고요|까|까요|거야|거예요|겁니다|겠습니다)|팝니다|판다|파는|(?:매도|판매|처분|청산|현금화|정리)${Ye}|던져|던지자)$`)],[["swap"],new RegExp(`^(?:바꿔${De}?|바꾸(?:자|고|기)|바꿀(?:래|게|까)요?|(?:환전|교환|스왑)${Ye})$`)],[["alert"],new RegExp(`^(?:알려(?:${De}|라|요)?|(?:알림|알람)(?:을|이|도)?${Ye}|울려${De}?|말해${De}?|얘기해${De}?|연락${Ye})$`)],[["price"],/^(?:가격|가격은|가격이|가격을|시세|시세는|시세가|시세를|얼마|얼마야|얼마예요|얼마에요|얼마인가요|얼마임|얼마니|얼마지|얼마죠|얼마나|차트|차트를)$/],[["deposit"],new RegExp(`^(?:입금|충전)${Ye}$`)],[["withdraw"],new RegExp(`^(?:(?:출금|인출|송금|전송)${Ye}|보내(?:${De}|기|자|고)?)$`)],[["line"],new RegExp(`^(?:(?:손절|익절|손절매|스탑로스)(?:선|가)?(?:을|를)?${Ye})$`)],[["plan"],new RegExp(`^(?:정기|정기적으로|자동|자동으로|꾸준히|예약${Ye})$`)],[["off"],new RegExp(`^(?:(?:취소|중지|중단|해제|삭제)${Ye}|그만(?:해|둬|두자|하자|할래)?|지워${De}?|지우(?:기|자)|꺼${De}?|끄(?:기|자|고)|없애${De}?|멈춰${De}?|됐어|됐어요|관둬|관두자)$`)],[["not"],new RegExp(`^(?:안|안(?:돼|되|될|사|살|팔)[가-힣]*|ᄂ+|못|싫(?:어|어요|다|은데|은데요|습니다)|마|마라|마요|마세요|말자|말래|말아${De}?|않(?:아|을래|을게|고)|(?:사|팔)지(?:마|마라|마요|마세요|말고|말자|말아|않아|않을래)?)$`)],[["up","if"],/^(?:오르면|오르거든|오를때|올라가면|올라오면|올랐으면|올랐을때|상승하면|상승시|상승했을때|뛰면|뛰었을때|급등하면|폭등하면|높아지면|높으면|비싸지면|비싸면)$/],[["up"],/^(?:오르|오를|오르거나|올라|올라갈|올라가거나|상승|상승할|급등)$/],[["above","if"],/^(?:넘으면|넘어가면|넘어서면|넘기면|넘을때|넘었을때|이상이면|이상되면|이상일때|초과하면|초과면|초과시|돌파하면|돌파시|돌파했을때|뚫으면|뚫리면|뚫었을때|위면|위로가면|위일때)$/],[["above"],/^(?:이상|이상으로|초과|위|위로|돌파|넘을|넘어|넘게|넘어갈)$/],[["down","if"],/^(?:내리면|내리거든|내릴때|내렸을때|내려가면|내려오면|떨어지면|떨어질때|떨어졌을때|하락하면|하락시|하락했을때|빠지면|빠졌을때|급락하면|폭락하면|낮아지면|낮으면|싸지면|싸면)$/],[["down"],/^(?:내리|내릴|내리거나|내려|내려갈|떨어|떨어질|떨어져|떨어지거나|하락|하락할|급락)$/],[["below","if"],/^(?:이하면|이하이면|이하로가면|이하일때|미만이면|미만일때|아래면|아래로가면|아래일때|밑이면|밑일때|밑돌면|깨지면|깨면|깨졌을때)$/],[["below"],/^(?:이하|이하로|미만|미만으로|아래|아래로|밑|밑으로)$/],[["hit","if"],/^(?:되면|되거든|될때|됐을때|되었을때|가면|오면|닿으면|닿았을때|도달하면|도달시|도달했을때|찍으면|찍을때|찍었을때|이면|일때|뜨면)$/],[["hit"],/^(?:될|도달|도달할|찍을)$/],[["limit"],/^(?:지정가|지정가로)$/],[["if"],/^(?:만약|만약에|만일|때|때에|때마다|경우|경우에)$/],[["all"],/^(?:전부|전부다|다|전량|모두|모두다|몽땅|싹|싹다|전체|죄다)(?:를|을|요)?$/],[["except"],/^(?:남기고|남겨|남겨두고|남겨놓고|빼고|제외|제외하고|제외한|놔두고)$/],[["foreign"],/^(?:원|원어치|만원|만원어치|천원|유로|엔|위안|파운드)$/],[["later"],/^(?:내일|모레|글피|이따|이따가|나중|나중에|다음|다음주|다음주에|다음달|다음달에|다음에|곧)$/],[["oddtime"],/^(?:매시간|매시|격주|격일|격월|매년|평일|평일에|주말|주말에|마다|말일|월말|월초|시간|하루|일주일)$/],[["memes"],/^(?:밈|밈코인|밈코인을|밈코인도)$/],[["stocks"],/^(?:주식|주식을|주식도)$/],["filler",/^(?:어치(?:만|를|씩)?|씩|치|좀|조금|조금만|약간|살짝|코인|코인을|토큰|종목|etf[를을은는도]|지금|바로|당장|그냥|일단|오늘|제발|빨리|얼른|어서|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|해|해줘|해줘요|해주세요|해줄래|해줄래요|해라|하자|할게|할게요|할래|할래요|합니다|하고|하기|하는|싶어|싶다|싶어요|싶은데|싶은데요|싶습니다|줘|줘요|주세요|줄래|줄래요|주라|주실래요|내|제|내가|제가|나|나는|저|저는|나의|저의|네|넵|예|응|어|음|야|봇|봇아|저기|저기요|혹시|한번|한번만|한|번|만큼|정도|정도만|쯤|가진|가지고|가지고있는|있는|보유|보유한|보유중인|갖고|거|것|걸|그거|이거|걸로|으로|로|을|를|은|는|이|가|도|만|의|에|에서|주문|주문해|주문해줘|주문할게|넣어줘|거래|거래해줘|시장가|시장가로|현재가|현재가로|현재|안녕|안녕하세요|고마워|감사|감사합니다|고고|돈|불|설정|설정해|설정해줘|맞춰|맞춰줘|걸어|걸어줘|켜|켜줘|가격에|시세로|그리고|나머지|나머지는|남은|산|샀던|모은|들고|들고있는|이제|그럼|그러면|자|아|오|와|님|봇님|수|있나요|있어요|있어|있을까요|있니|있을까|좋겠다|좋겠어|좋겠어요|좋겠습니다|고맙겠습니다|감사하겠습니다|다시|또|다른|다른거|아무|아무거나|뭐|뭐든|돼|돼요|되나요|될까요|받아|받아요|나와|나와요|[\u110f\u1112\u1172\u116e\u110b\u1100]+)$/]],ti=js([["am","§am 오전 오전에"],["pm","§pm 오후 오후에"],["morning","morning mornings 아침 아침에 아침마다"],["noon","noon midday 정오 정오에 점심 점심에"],["afternoon","afternoon afternoons"],["evening","evening evenings 저녁 저녁에 저녁마다"],["night","night nights 밤 밤에 밤마다"],["midnight","midnight 자정 자정에"],["dawn","새벽 새벽에"],["day","낮 낮에"]]),ni=[[/^(?:sun|sundays?|일요일.*|일욜)$/,0],[/^(?:mon|mondays?|월요일.*|월욜)$/,1],[/^(?:tues?|tuesdays?|화요일.*|화욜)$/,2],[/^(?:wed|wednesdays?|수요일.*|수욜)$/,3],[/^(?:thu|thurs?|thursdays?|목요일.*|목욜)$/,4],[/^(?:fri|fridays?|금요일.*|금욜)$/,5],[/^(?:sat|saturdays?|토요일.*|토욜)$/,6]],oi="(?:sun|mon|tue|wed|thu|fri|sat)[a-z]*",si=[[/([a-z]{2,})\/usdt?\b/g,"$1"],[/(\d) ?\/ ?(day|week|month)\b/g,"$1 §$2 "],[/(\p{Sc}) (?=\d)/gu,"$1"],[/(\d) (?=(?:달러|달라|딸라|불|usdt|usd|dollars?|bucks?|tether|테더|%|퍼센트|프로|percent|pct|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|위안|파운드|shares?|coins?|tokens?|pieces?|units?)(?![a-z\d]))/g,"$1"],[/(\d) (?=\$(?![\p{L}\d]))/gu,"$1"],[/(\d) (?=(?:개|주|원)(?=\s|어치|씩|만|을|를|으로|$))/g,"$1"],[/(\d) (?=(?:만|천|백)\s?(?:원|달러|불))/g,"$1"],[/(s&p|\bsp|에스앤피) ?-?500(?=\s|[를을은는이가도에의로]|으로|만(?! ?(?:원|달러|불))|$)/g,"s&p"],[/(nasdaq|나스닥) ?-?100(?=\s|[를을은는이가도에의로]|으로|만(?! ?(?:원|달러|불))|$)/g,"$1"],[/(\d(?:달러|달라|딸라|불|usdt|%|퍼센트|프로)?) ?(?:이?면|일 ?(?:때|경우)에?)(?=\s|$)(?!.*(?:얼마|몇|충분)| ?돼)/g,"$1 되면 "],[/(\d\S*) ?(?:이상|넘게|초과)(?:이?나)? (?=(?:더 )?(?:오르|오를|올라|올랐을|상승|뛰|급등|폭등|떨어지|떨어질|떨어졌을|내리|내릴|내려|내렸을|하락|빠지|빠질|빠졌을|급락|폭락))/g,"$1 "],[/(?<=\b(?:drop|fall|down|lose|crash|dip|decrease|rise|gain|up|climb|jump|pump|increase)[a-z]* (?:by )?)(?:more than|at least|over) (?=\$?\d)/g,""],[/(?<=\b(?:alert|notify|ping|remind|warn|tell me|let me know|if|when|once)\b.*)\b(?:(?:less|lower|cheaper) than|at most) (?=\$?\d)/g," below "],[/(?<=\b(?:alert|notify|ping|remind|warn|tell me|let me know|if|when|once)\b.*)\b(?:(?:more|higher|greater) than|at least) (?=\$?\d)/g," above "],[/([가-힣]*[랐렸졌었했됐])을 (?=때)/g,"$1을"],[/(상승|하락|돌파|도달|초과) (?=시(?:\s|$))/g,"$1"],[/([가-힣])(?=[+-]?\$?\d)/g,"$1 "],[/(\d) ?분의 ?(\d)/g,"$2/$1"],[/삼 ?분의 ?일/g," 1/3 "],[/삼 ?분의 ?이(?=\s|$|만|를)/g," 2/3 "],[/사 ?분의 ?일/g," 1/4 "],[/\b(?:one|a) (?=(?:half|third|quarter)\b)/g,""],[/\btwo[ -]thirds\b/g," 2/3 "],[/\bthree[ -]quarters\b/g," 3/4 "],[/(?<=\b(?:buy|get|spend|invest|grab|purchase) )up to (?=\$?\d)/g,""],[/(사|팔아) (?=(?:놔|놓|두|둬|버려|버리)[가-힣]*(?:\s|$))/g,"$1"],[/\bstop[ -]?loss(?:es)?\b|\btake[ -]?profits?\b|\b(?:tp|sl)\b/g," §line "],[/(?:(?<![\p{L}\d])(?:ca|contract|token|address|contract address|token address|컨트랙트|컨트랙트 주소|토큰 주소|코인 주소|주소)) ?(?=0x[\da-f]{40}(?![\da-z]))/gu," "],[/\bget rid of\b|\bcash out\b/g," sell "],[/\b(?:to|into|for|in) (?:(?:cash|usd|dollars?|bucks)\b|\$(?!\d))/g," to usdt "],[/\b(?:get|take|pull) (?=(?:(?:my|me|all(?: of)?|some|everything|half|money|profits?|\$?\d[\d.]*[a-z$]*|usdt|usd|dollars?|bucks?) )*(?:(?:back |out )?from|out of) (?!(?:my |the )?(?:wallet|balance|account|funds)\b))/g," sell "],[/\bout (?:of|from)\b/g," from "],[/현금으로/g," usdt로 "],[/\bonce(?= *$)/g," "],[/\bbuy the dip\b/g," buy "],[/\b(?:let me know|tell me|message me|text me)\b|\b(?:want|wanna|like|need) (?:to )?know (?=when|if|once)/g," alert "],[/\bset (?:up )?(?=.*\balerts?\b)|\b(?:breaks|trades) (?=above|over|below|under|at)/g,""],[/\b(?:alert|notify|ping|remind|warn) me\b/g," alert "],[/\bnever ?mind\b/g," nevermind "],[/\bas soon as\b/g," once "],[/\bhow (?:much|many)\b/g," price "],[/\b(?:do|does|did|can|could|should|would|will) not\b/g," don't "],[/\bof all\b/g," of "],[/올인|풀매수|몰빵/g," 사 전부 "],[/(?<![\d:])(\d{1,2}):(\d{2})(?: ?([ap]m)(?![a-z]))?(?:에|마다)?(?![a-z\d])/g," §t$1:$2 §$3 "],[/\bhalf past (\d{1,2})(?: ?([ap]m)\b)?/g," §t$1:30 §$2 "],[/(?<![\d:])(\d{1,2}) ?o'?clock(?: ?([ap]m)\b)?/g," §t$1:00 §$2 "],[/(?<![\d:])(\d{1,2}) ?([ap]m)(?![a-z])/g," §t$1:00 §$2 "],[/(?<![\d:])(\d{1,2}) ?시 ?(\d{1,2}) ?분(?: ?(?:정도|쯤))?(?:에는|에|마다)?/g," §t$1:$2 "],[/(?<![\d:])(\d{1,2}) ?시 ?반(?: ?쯤)?(?:에는|에|마다)?(?=\s|$)/g," §t$1:30 "],[/(?<![\d:])(\d{1,2}) ?시(?: ?(?:정각|쯤))?(?:에는|에|마다)?(?=\s|$)/g," §t$1:00 "],[/(?<!§)\b([ap]m) (?=§t)/g," §$1 "],[/\bevery single (?=day|week|month)/g,"every "],[/\bevery (\d{1,2}(?:st|nd|rd|th)\b)(?: of (?:the|each|every) month\b)?/g," §month $1 "],[/((?:매달|매월) ?\d{1,2}일)(?:에|마다)/g,"$1"],[/\bonce (?=(?:a|per|every) (?:day|week|month)\b)/g," "],[/\b(?:every|each|a|per) ?day\b|\beveryday\b|\bdaily\b/g," §day "],[/\b(?:every|each) (?=(?:morning|evening|night)s?\b)/g," §day "],[/\b(?:every|each) weekdays?\b|\b(?:every|each) weekends?\b/g," §odd "],[/\b(?:every|each|a|per) week\b|\bweekly\b/g," §week "],[/\b(?:every|each|a|per) month\b|\bmonthly\b/g," §month "],[new RegExp(`\\b(?:every|each) (?=${oi}\\b)`,"g")," §week "],[/\b(?:on )?((?:sun|mon|tues|wednes|thurs|fri|satur)days)\b/g," §week $1 "],[/\b(?:\d+ times|\d+x|every other|every (?:\d+|two|three|few|second))\b/g," §odd "],[/하루(?= ?(?:한|1) ?번| ?\$?\d)/g," §day "],[/(?:(?:\d+|한|두|세|네|몇) ?(?:시간|분|초)|(?:[2-9]|\d{2,}|두|세|네|다섯|몇) ?(?:일|주일?|달|개월|년)) ?(?:마다|간격|에(?= ?(?:한|1) ?번))|(?:이틀|사흘|나흘|열흘|보름)(?:마다|에)?/g," §odd "],[/(?:1 ?주일?|일주일|주)마다|(?:1 ?주일?|일주일|한 ?주)에/g," §week "],[/1 ?일마다/g," §day "],[/(?:매일\s?){2}|매일(?:마다|에)?|날마다|하루마다|하루에/g," §day "],[/매주 ?[월화수목금토일](?: ?[월화수목토일]| ?금(?! ?\$?\d))+(?:에|마다)?(?=\s|$)/g," §odd "],[/매주 ([월화수목금토일])(?=\s|$)/g," §week $1요일 "],[/매주(?:에)?/g," §week "],[/(?:매달|매월) ?(?:말일|마지막 ?날|말)(?:에|마다)?(?=\s|$)/g," §month §odd "],[/매달(?:마다|에)?|매월(?:마다|에)?|(?:1 ?)?(?:달|개월)마다|(?:한|1) ?(?:달|개월)(?:마다|에)/g," §month "],[/([월화수목금토일]요일)마다/g," §week $1 "],[/(?<!\d)(?:한|1) ?번(?:씩|만)?(?=\s|$)/g," "],[/(?:두|세|네|\d+) ?번(?:씩|만)?(?=\s|$)|(?:주|월|일|하루에?) ?\d+ ?회/g," §odd "]];function ai(e){const t=e.normalize("NFKC").toLowerCase().replace(/[’‘`´]/g,"'").replace(/[−–—]/g,"-").replace(/\u2044/g,"/").replace(/^\s*\/(\w+)(?:@\w+)?/,"$1").replace(/(?<![\d.,])([1-9]\d{0,2}(?:,\d{3})+)(?!\d|,\d)/g,a=>a.replace(/,/g,"")),n=/\d,\d/.test(t),o=t.replace(/\b([ap])\s?\.\s?m\b\.?/g,"$1m").replace(/(?<![\p{L}\d])\.(?=\d)/gu,"0.").replace(/@[a-z]\w*/g," ").replace(/@/g," at ").replace(/(?:[-=]+>|[→⇒])(?=\s*\p{L})/gu," swap to ").replace(/[-=]+>|[→⇒]/g," to ").replace(/(?<=\d.*)(?:<3+\s*)+$/," ").replace(/(?:<=?|[≤≦])(?= ?\$? ?\d)/g," below ").replace(/(?:>=?|[≥≧])(?= ?\$? ?\d)/g," above ").replace(/[^\p{L}\p{N}\p{Sc}\s%&'+\-.:/]/gu," ").replace(/(?<=\p{L})-(?=\$?\d)/gu," -").replace(/(?<!\d)[.:]|[.:](?!\d)|\/(?![\p{L}\d])|(?<![\p{L}\d])\/|[+-](?!\$?\d)|(?<=\d)-/gu," "),s=a=>a.replace(/\s+/g," ");return{text:s(si.reduce((a,[r,i])=>s(a.replace(r,i)),s(` ${o} `))).trim(),broken:n}}const ri=[["cash","달러|달라|딸라|불|usdt|usd|dollars?|bucks?|tether|테더|\\$"],["percent","%|퍼센트|퍼|프로|percent|pct"],["foreign","(?:만|천|백)*원|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|엔|위안|파운드|(?!\\$)\\p{Sc}"],["count","개|주|k|m|shares?|coins?|tokens?|pieces?|units?|만(?:달러|불)?|천(?:달러|불)?|백(?:달러|불)?"]],ii=new RegExp(`^([+-]?)(\\p{Sc}?)([+-]?)(\\d+(?:\\.\\d+)?)(?:${ri.map(([,e])=>`(${e})`).join("|")})?(?:어치|치|짜리|정도|쯤|가량|만큼|씩|만)*(로|으로|까지|보다|에|이|가|을|를|은|는|의)?만?(?:이?요|예요|이에요)?$`,"u");function ci(e){const t=ii.exec(e);if(!t)return;const[,n,o,s,a,r,i,l,d,u]=t,g=n||s;if(l||o&&o!=="$")return[{is:"foreign",text:e}];if(d)return[{is:"count",text:e}];const E=u==="에"?[{is:"at",text:u}]:u&&/^(?:로|으로|까지|보다|이|가)$/.test(u)?[{is:"to",text:u}]:[];return[{is:i?"percent":r||o?"cash":"number",n:a,sign:g},...E]}const $o=/[가-힣]/;function di(e){function t(a){const r=a.replace(/^[$#](?=\D)/,""),i=r.replace(Jr,"");for(const l of[a,r,i,i.replace(/(?:코인|토큰|주식)$/u,"")]){const d=l?Pt(e,l):void 0;if(d)return{is:"coin",token:d}}}function n(a){if(a==="§day"||a==="§week"||a==="§month")return[{is:"every",every:a.slice(1)}];if(a==="§")return[];if(a==="§odd")return[{is:"oddtime",text:""}];if(a==="§line")return[{is:"line",text:""}];const r=/^§t(\d+):(\d+)$/.exec(a);if(r)return[{is:"clock",hour:Number(r[1]),minute:Number(r[2])}];const i=t(a);if(i)return/로$/.test(a)&&!Pt(e,a)?[i,{is:"to",text:"로"}]:[i];const l=ci(a);if(l)return l;const d=/^(\d)\/(\d)(?:만|씩|을|를)?$/.exec(a);if(d&&Number(d[1])>0&&Number(d[1])<Number(d[2]))return[{is:"part",n:Number(d[1])/Number(d[2])}];if(/^(?:half|절반|반절|반)(?:만|을|은|정도|만요|이요|요)?$/.test(a))return[{is:"part",n:.5}];if(a==="quarter")return[{is:"part",n:.25}];if(a==="third")return[{is:"part",n:1/3}];const u=/^(\d{1,2})(?:st|nd|rd|th|일|일에|일날)$/.exec(a);if(u)return[{is:"monthday",n:Number(u[1])}];const g=ni.find(([N])=>N.test(a));if(g)return[{is:"weekday",n:g[1]}];const E=ti.get(a);if(E)return[{is:"half",half:E}];if(/^[a-z]+n't$/.test(a))return[{is:"not",text:a}];const O=Zr.get(a);if(O)return O==="filler"?[]:[{is:O,text:a}];const B=ei.find(([,N])=>N.test(a));if(B)return B[0]==="filler"?[]:B[0].map(N=>({is:N,text:a}))}function o(a,r){return r.has(a)||r.set(a,s(a,r)),r.get(a)}function s(a,r){const i=/^(\$?\d+(?:\.\d+)?)([a-z$][a-z\d$&]*)$/.exec(a)??/^([a-z]+)(\d+(?:\.\d+)?)$/.exec(a);if(i&&!$o.test(a)){const l=[n(i[1]),n(i[2])];return l.every(d=>d?.some(u=>u.is==="coin"||u.is==="number"||u.is==="cash"))?l.flatMap(d=>d):void 0}if(!(!$o.test(a)||a.length>24))for(let l=a.length-1;l>0;l--){const[d,u]=[a.slice(0,l),a.slice(l)];if(/[\d.]$/.test(d)&&/^[\d.]/.test(u)||d.length===1&&!"다좀반금".includes(d))continue;const g=n(d);if(!g)continue;const O=(u.length>1||u==="사"&&g.some(B=>B.is==="coin"||B.is==="cash")?n(u):void 0)??o(u,r);if(O)return[...g,...O]}}return a=>{const{text:r,broken:i}=ai(a),l=r.split(" ").filter(Boolean),d=[],u=new Map;for(let g=0;g<l.length;){const E=[4,3,2].map(B=>({n:B,name:l.slice(g,g+B)})).filter(({n:B,name:N})=>N.length===B&&!N.some(H=>/^[§\d]/.test(H))).map(({n:B,name:N})=>({n:B,coin:t(N.join(" "))??t(N.join(""))})).find(({coin:B})=>B);if(E){d.push(E.coin),g+=E.n;continue}const O=l[g++];d.push(...n(O)??o(O,u)??[{is:"odd",text:O}])}return{parts:pi(d),broken:i}}}function li(e,t){if(e===24&&!t)return 0;if(!(e>23))switch(t){case void 0:return e;case"am":case"dawn":return e>12?void 0:e%12;case"morning":return e>12?void 0:e;case"pm":case"afternoon":return e<12?e+12:e;case"noon":case"day":return e<10?e+12:e;case"evening":return e===12?void 0:e<12?e+12:e;case"night":return e===12?0:e>=6&&e<12?e+12:e;case"midnight":return e===12||e===0?0:void 0}}const ui={morning:9,noon:12,evening:19,night:21,midnight:0},hi=e=>e?.is==="at"?e.text:void 0;function pi(e){const t=e.some(u=>u.is==="every"),n=e.map((u,g)=>t&&u.is==="number"&&(e[g-1]?.is==="at"||hi(e[g+1])==="에")?{is:"clock",hour:Number(u.n),minute:0}:u),o=n.filter(u=>u.is==="clock"),s=[...new Set(n.flatMap(u=>u.is==="half"?[u.half]:[]))],a=n.filter(u=>u.is!=="clock"&&u.is!=="half");if(!o.length&&!s.length)return a;const[r]=o,i=s[0]&&ui[s[0]],l=r?li(r.hour,s[0]):i,d=r?.minute??0;return o.length>1||s.length>1||l===void 0||d>59?[...a,{is:"oddtime",text:""}]:[...a,{is:"time",hour:l,minute:d}]}const Ws=e=>e.kind==="unknown"&&["no-token","word","unclear"].includes(e.reason),mi=[[/^((내\s*)?(잔고|잔액|계좌|지갑|돈|손익|수익률?|보유\s*(코인|종목)|포지션)|(\S+\s+)?얼마나?\s*(있|남|벌|잃|가지고|갖고)\S*|(내\s*)?(잔고|잔액|손익|수익)(은|는|이|가)?\s*얼마\S*|(내\s*)?돈(은|이)?\s*어디\S*(\s*있\S*)?|((my|open)\s+)*(balance|portfolio|holdings|positions?|wallet|money|profits?|pnl)|where('?s|\s+is|\s+are)\s+my\s+(money|balance|funds|usdt|coins)|what\s+do\s+i\s+have|(how\s+(much|many)|what)\b.*\bi\s+(have|own|hold))$/,"balance"],[/^(남(이|들이)\s*보는\s*(것|거|걸|나|내\s*모습)|남에게\s*보이는\s*(것|거)|남(의|들)\s*눈(으로\s*보기)?|남|누가\s*(봐|볼|보)\S*(\s*수\s*있\S*)?|who can see\b.*|(how\s+(well\s+)?(hidden|private|anonymous)\s+)?am\s+i(\s+(hidden|private|anonymous|visible|exposed))?|(the\s+)?stranger|strangers?('s)?\s*view|others(\s+see)?|what\s*(do\s*)?(others|strangers)\s*see(\s+of\s+me)?|eye)$/,"eye"],[/^(입금|충전|돈\s*넣기|((내|입금|지갑|계좌)\s*)*주소(는|가)?(\s*(뭐|어디)\S*)?|deposit|add\s*(money|funds)|top\s*up|((what('?s|\s+is)|where('?s|\s+is))\s+)?((my|the|deposit|wallet)\s+)*address)$/,"deposit"],[/^(출금|인출|송금|보내기|돈\s*빼기|withdraw(al)?|send|send\s*out|send\s*money)$/,"withdraw"],[/^(규칙|((내|하루|오늘)\s*)*(한도|설정)(는|은|가|이|를|을)?(\s*얼마\S*|\s.*(바꿔|바꿀|변경|올려|올릴|높여|내려|낮춰|늘려|줄여)\S*(\s*줘\S*)?)?|rules|(my\s+)?limits?|(change|raise|lower|increase|reduce|set)\s+(my\s+|the\s+)?((daily|day)\s+)?limits?(\s+(to|at)\s.*)?|max(imum)?\s+(per\s+)?(day|trade|buy)\b.*|daily\s+max(imum)?\b.*|((change|open)\s+(my\s+|the\s+)?)?settings)$/,"rules"],[/^(알림|알람|가격\s*알림|(my\s+)?alerts?|price\s*alerts?)$/,"alerts"],[/^(예약|(예약|정기|자동)\s*(매수|구매)|(my\s+)?plans?|schedules?|scheduled\s*buys?)$/,"plans"],[/^(목록|((코인|종목|토큰|주식)\s*)?(코인|종목|토큰|주식|목록)|((뭐|뭘|무엇을)|(무슨|어떤|어느)\s*(코인|종목|토큰|주식)[을를이가은는]?)\s*(살\s*수\s*)?있\S*|가격|시세|(coin|token|stock)?\s*list|tokens|coins|stocks|prices?|(what|which)\s+((coins?|tokens?|stocks?)\s+)?(can\s+(i|you)\s+(buy|sell|trade)|do\s+you\s+(have|trade|support)|are\s+(there|listed|supported)))$/,"tokens"],[/^(도움말|도움|도와\s*(줘요?|주세요)|사용법|어떻게\s*(써|쓰|사용|하)\S*|뭐\s*할\s*수\s*있\S*|고객\s*센터|상담(원|사)?|문의(하기)?|(i\s+need\s+)?help(\s+me)?|support|contact|commands|how\s+do(es)?\s+(this|it|you)\s+work|what\s+can\s+(you|i)\s+do)$/,"help"],[/^((i\s+have\s+)?(a\s+|some\s+|more\s+)?questions?|faqs?|q\s*&\s*a|ask(\s+you)?(\s+(something|a\s+question|questions))?|what\s+can\s+i\s+ask(\s+you)?|((자주\s*묻는|다른)\s*)?질문(이|이요|요|들|\s*목록)?(\s*(있|할|하|좀)\S*)?|((뭐|뭘|무엇을|뭐든)\s*(좀\s*)?)?물어\s*(볼|봐)\S*(\s*(게|것|거|수|돼|되)\S*)?(\s*있\S*)?|궁금(해|한)\S*(\s*(게|것|거|점)\S*)?(\s*(있|많)\S*)?)$/,"questions"],[/^(메뉴|시작|처음|안녕|안녕하세요|하이|헬로우?|ㅎㅇ+|좋은\s*(아침|저녁|하루)\S*|menu|start|(hi|hello|hey)(\s+(there|bot))?|good\s+(morning|afternoon|evening|night)|gm|gn)$/,"menu"],[/^(연습\s*(그만|끝|끝내기|종료|나가기)(\s*할래|\s*해줘)?|(leave|stop|end|quit|exit)\s+(the\s+)?(practice|demo)|(진짜|실제)\s*(돈|계좌)\S*(\s*할래\S*)?|실전|real\s+(money|account))$/,"leave"],[/^(모의\s*(투자|거래)|paper\s*trad(e|ing)|연습(\s*모드)?(\s*(할래|할게|시작|해볼래|하고\s*싶어)\S*)?|(start\s+)?(the\s+)?(practice|demo)(\s+mode)?|try)$/,"practice"],[/^(언어(\s*(변경|바꾸기|바꿔\s*줘))?|(한국어|한국말|영어|한글)(로)?(\s*(해\s*줘|바꿔\s*줘|변경|말해\s*줘|할래))?|(change\s+)?(the\s+)?language|((switch|change)\s+to\s+|speak\s+|in\s+)?(english|korean))$/,"language"],[/^((회원\s*|계정\s*|계좌\s*)?탈퇴|(내\s*)?(정보|기록|데이터|계정|계좌)\s*(모두|전부|다)?\s*(지우기|지워\s*줘?|삭제)|forget(\s*me)?|(delete|remove|erase|close)\s*(all\s+)?(my\s*)?(data|account|everything|history)|stop\s+watching(\s+(me|my\s+account))?)$/,"forget"],[/^(고마워요?|감사합니다|감사해요|감사|땡큐|ㄱㅅ|ㄳ|수고(했어요?|하셨습니다)?|thanks?(\s+you)?(\s+(so|very)\s+much|\s+a\s+lot)?|thx|ty)$/,"thanks"],[/^(네+|넵|넹|예|응|ㅇㅇ|ㅇㅋ|오케이|오키|좋아요?|그래요?|맞아요?|승인(\s*할게요?)?|yes(\s+please)?|yeah|yep|yup|y|ok(ay)?|sure|correct|that'?s\s+right|do\s+it|go(\s+ahead)?|confirm|approved?|👍|👌|✅|🆗)$/,"yes"]],bi=/^(?:please\s+|i\s+(?:want|need|would\s+like)\s+to\s+|i'd\s+like\s+to\s+|(?:how|where)\s+(?:do|can)\s+i\s+|(?:can|could)\s+(?:i|you)\s+)?(?:(?:show|open|see|check)\s+(?:me\s+)?(?:my\s+|the\s+)?)?|\s*(?:좀\s*)?(?:보여\s*줘|보여\s*주세요|알려\s*줘|알려\s*주세요|열어\s*줘|확인|볼래|please)$/g,fi=/자동\s*(매매|거래)|알아서\s*(사|팔|매매|거래|투자)|\b(auto|copy)[- ]?trad(e|es|ing)\b|\b(trade|invest) for me\b/,yi=/^(아니|아니요?|아뇨|안\s*해|안\s*할래|싫어|ㄴㄴ+|no|nope|nah|👎|❌)$/,wi=16,be=(e,t)=>({kind:"unknown",reason:e,...t&&{word:t}});function gi(e){const t=e.trim().toLowerCase().replace(/^\/(\w+)(@\w+)?/,"$1").replace(/[!?.~\s]+$/,"").replace(/\s+/g," ");if(e.trim()==="?")return{kind:"help"};if(yi.test(t))return{kind:"cancel"};if(fi.test(t))return be("alone");for(const n of[t,t.replace(bi,"").trim()])for(const[o,s]of mi)if(o.test(n))return{kind:s}}const fn=new WeakMap;function ki(e,t,n,o){const s=gi(t);if(s)return s;if(t.length>300)return be("unclear");const{text:a,coin:r,lost:i,stranger:l}=Hr(e,t,o);if(i)return be("link");const d=vo(e,a,n,r!==void 0);if(!Ws(d))return d;if(r)return vo(e,r,n);const u=d.kind==="unknown"&&d.reason==="no-token";if(l)return be(u?"no-token":"address",an(l));const g=u&&!Ft(a)?void 0:Us(a);if(g)return g==="deposit"||g==="withdraw"?{kind:g}:{kind:"about",topic:g};const{words:E,known:O}=vt(a);return O===E?be("unclear"):d}function vo(e,t,n,o=!1){fn.has(e)||fn.set(e,di(e));const{parts:s,broken:a}=fn.get(e)(t),r=(...T)=>s.some(y=>T.includes(y.is)),i=T=>s.filter(y=>y.is===T),l=i("coin").map(T=>T.token),d=[...new Set(l)].filter(T=>T.symbol!==ne),u=i("odd").map(T=>T.text),g=T=>[...new Set(i(T).map(y=>Number(y.n)))],E=r("buy","sell","swap"),O=r("every"),[B]=[["if"],["up","down","above","below","hit"],["at"]].map(T=>s.findIndex((y,j)=>T.includes(y.is)&&(y.is!=="at"||N(j)))).filter(T=>T>=0);function N(T){const y=s[H(T)?T-1:T+1];return y?.is==="cash"||y?.is==="number"}function H(T){const y=s[T];return"text"in y&&/[가-힣]/.test(y.text)}const W=B!==void 0||r("limit"),ie=T=>T.swapProviders.length?{kind:"coin",token:T}:be("not-tradable",T.symbol),C=r("cash","number","percent");if(Vr(t))return d.length===1?ie(d[0]):{kind:"about",topic:"advice"};const fe=E&&d.length===1&&C&&/^\s*(?:can|could|would|will) you\b|줘|줄/i.test(t),w=Qr(t)??(u.length&&!fe&&Ft(t)?Us(t):void 0);if(w==="deposit")return{kind:"deposit"};if(w&&w!=="withdraw"){const T=w==="cost"&&!C&&!/fee|gas|slippage|commission|charge|수수료|가스|슬리피지/i.test(t);return d.length===1&&(T||w==="safe")?ie(d[0]):{kind:"about",topic:w}}if(a&&(E||O||r("alert")||n))return be("no-amount");if(r("off")||r("not")&&(E||d.length>0))return r("alert")?{kind:"alerts"}:O||r("plan")?{kind:"plans"}:d.length>1?be("one-at-a-time"):{kind:"cancel",...d[0]&&{token:d[0]}};if(r("line"))return{kind:"rules"};if(d.length>1&&(E||O||r("alert"))||r("buy")&&r("sell")||E&&r("deposit","withdraw"))return be("one-at-a-time");if(r("foreign")&&(E||O||r("alert")||d.length>0||s.length===1||n))return be("only-usdt");const b=s.some(T=>"sign"in T&&T.sign==="-"),A=T=>{const y=d[0]??(u.length?void 0:T),j=u.filter(_=>!ko(_));return y?y.swapProviders.length?{token:y}:{no:be("not-tradable",y.symbol)}:j.length?{no:be("no-token",j.reduce((_,V)=>V.length>_.length?V:_))}:r("swap")||!l.length?{}:{no:be("cash-token")}},P=()=>{const[T,y]=[g("cash"),g("number")],j=T.length===1?T[0]:T.length===0&&y.length===1&&(y[0]>=1||n&&!E)?y[0]:void 0,_=i(T.length?"cash":"number")[0]?.n;return!j||_.length>wi||b||r("percent","part","all","except","count")?{sure:!1}:{spend:_,sure:T.length+y.length===1}},x=()=>{const T=[...new Set([...g("percent").map(y=>y/100),...i("part").map(y=>y.n),...n?.purpose==="sell"&&!E?g("number").map(y=>y/100):[]])];if(!(b||r("cash","count")||r("number")&&(E||n?.purpose!=="sell")))return r("except")?T.length===1&&T[0]>0&&T[0]<1?1-T[0]:void 0:r("all")?T.every(y=>y===1)?1:void 0:T.length===1&&T[0]>0&&T[0]<=1?T[0]:void 0},h=(T,y)=>u.length||!y?{kind:"unsure",guess:T,odd:u}:T;function S(T){const{spend:y=E?void 0:T?.spend,sure:j}=P(),{token:_,no:V}=A(T?.token);return V&&!(y&&V.kind==="unknown"&&V.reason==="cash-token")?V:_?y?h({kind:"buy",token:_,spend:y},j||T?.spend===y):{kind:"pick",purpose:"buy",token:_}:{kind:"pick",purpose:"buy",...y&&{spend:y},...r("memes")?{shelf:"meme"}:r("stocks")?{shelf:"stock"}:{}}}function v(T){const y=x()??(E?void 0:T?.fraction);if(r("except")&&!r("percent","part","cash","number","count"))return be("one-at-a-time");const{token:j,no:_}=A(T?.token);return _||(!j||!y?{kind:"pick",purpose:"sell",...j&&{token:j},...y&&{fraction:y}}:h({kind:"sell",token:j,fraction:y},!0))}function U(){if(!r("swap"))return r("sell")?"sell":"buy";const T=s.find((j,_)=>j.is==="coin"&&s[_+1]?.is==="to"&&H(_+1));if(T)return T.token.symbol===ne?"sell":"buy";if(l.length===1&&d.length===1&&!r("cash","number")&&r("percent","part","all"))return"sell";const y=s.filter(j=>j.is==="coin"||j.is==="cash").at(-1);return y&&l.length+i("cash").length>1&&(y.is==="cash"||y.is==="coin"&&y.token.symbol===ne)?"sell":"buy"}function D(T){const[y,j,_,V]=[new Set(i("every").map(pe=>pe.every)),new Set(i("weekday").map(pe=>pe.n)),new Set(i("monthday").map(pe=>pe.n)),i("time")],[oe]=y;if(!(y.size<=1&&j.size<=(oe==="week"?1:0)&&_.size<=(oe==="month"?1:0)&&[..._].every(pe=>pe>=1&&pe<=28)&&(oe||!V.length))||W||r("sell","later","oddtime"))return be("time");const ge=oe?{every:oe,hour:V[0]?.hour??9,minute:V[0]?.minute??0,...oe==="week"&&{weekday:[...j][0]??1},...oe==="month"&&{monthday:[..._][0]??1}}:T?.time,{token:Te,no:Oe}=A(T?.token);if(Oe)return Oe;const Ne=P(),ce=Ne.spend??T?.spend;return!Te||!ce||!ge?{kind:"pick",purpose:"plan",...Te&&{token:Te},...ce&&{spend:ce},...ge&&{time:ge}}:h({kind:"plan",token:Te,spend:ce,time:ge},Ne.sure||Ne.spend===void 0)}function F(T){const{token:y,no:j}=A(T?.token);if(j)return{missing:j};const _={missing:{kind:"pick",purpose:"alert",...y&&{token:y}}};if(!y)return _;const V=s.flatMap((pe,We)=>pe.is==="cash"||pe.is==="number"||pe.is==="percent"?[{...pe,i:We}]:[]),oe=B===void 0||!E?V:H(B)?V.filter(pe=>pe.i<B).slice(-1):V.filter(pe=>pe.i>B).slice(0,1),Ae=r("down","below")||oe[0]?.sign==="-",ge=r("up","above")||oe[0]?.sign==="+",Te=Number(oe[0]?.n);if(oe.length!==1||!(Te>0)||ge&&Ae)return _;const Oe=Ae?"below":ge?"above":void 0,Ne=u.length?{odd:u}:{};if(oe[0].is==="percent")return Oe&&!(Ae&&Te>=100)?{token:y,pct:Te,when:Oe,...Ne}:_;const ce=(r("by")||oe[0].sign!==""||r("up","down"))&&!r("above","below","hit","to","at");return{token:y,price:Te,...Oe&&{when:Oe},...ce&&{move:ce},...Ne}}const G=T=>{const{missing:y,...j}=F(T);return y??{kind:"alert",...j}};if(O&&r("alert")&&!E)return be("time");if(O)return D(n?.purpose==="plan"&&!E?n:void 0);if(r("alert")&&!(E&&W))return E&&C?be("one-at-a-time"):!d.length&&!u.length&&!C?{kind:"pick",purpose:"alert"}:r("price")&&!W&&!C?S():G();if((E||d.length>0&&C)&&r("later","time","oddtime","weekday","monthday")||E&&r("at")&&s[0].is==="at"&&Number(s[1].n)<=24)return be("time");if(E&&W){const T=G();return T.kind==="alert"?{...T,kind:"when",side:U()}:T.kind==="unknown"&&T.reason!=="no-token"?T:be("alone")}if(r("plan"))return D();if(E)return U()==="sell"?v():S();if(r("deposit"))return{kind:"deposit"};if(r("withdraw"))return{kind:"withdraw"};if(d.length===1&&u.length&&Ft(t))return ie(d[0]);if(o&&(u.length||W))return be("unclear");const ee=d.length>0||r("cash","number","percent","part","all","memes","stocks","count")||n?.purpose==="plan"&&r("time","weekday","monthday");if(n&&ee&&d.length<=1)return{buy:S,sell:v,plan:D,alert:G}[n.purpose](n);if(d.length===1){if(W&&C)return G();if(r("cash","number")){const T=S();return T.kind==="buy"?{kind:"unsure",guess:T,odd:u}:T}if(!u.length||r("price"))return S()}return!u.length&&!d.length&&r("memes","stocks","cash")?S():r("limit")&&!d.length&&!C?be("alone"):l.length>0&&!d.length&&!C&&(s.length===1||Ft(t))?be("cash-token"):u.length===1&&/^[^\s/]\S{0,29}$/.test(t.trim())&&!ko(u[0])?be(n&&!n.token?"no-token":"word",u[0]):be("unclear")}const $i=36e5,xo=e=>e.nextAt+(e.late??0);function vi(e){try{return new Intl.DateTimeFormat("en-US",{timeZone:e}),!0}catch{return!1}}function ln(e,t){const n=Lt("en",{timeZone:e,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).formatToParts(t),o=s=>n.find(a=>a.type===s).value;return{year:+o("year"),month:+o("month"),day:+o("day"),hour:+o("hour"),minute:+o("minute")}}function xi(e,t){const n=ln(e,t);return`${n.year}-${String(n.month).padStart(2,"0")}-${String(n.day).padStart(2,"0")}`}function Fs(e,t,n,o,s,a){const r=Date.UTC(t,n-1,o,s,a),i=d=>{const u=ln(e,d);return r-Date.UTC(u.year,u.month-1,u.day,u.hour,u.minute)};let l=r;for(let d=0;d<2;d++)l+=i(l);return l+Math.max(0,i(l))}function Ai(e,t){const{year:n,month:o,day:s}=ln(e,t);return Fs(e,n,o,s,0,0)}function Rs(e,t,n){const o=ln(t,n);for(let s=0;s<=62;s++){const a=new Date(Date.UTC(o.year,o.month-1,o.day+s));if(e.every==="week"&&a.getUTCDay()!==(e.weekday??1)||e.every==="month"&&a.getUTCDate()!==(e.monthday??1))continue;const r=Fs(t,a.getUTCFullYear(),a.getUTCMonth()+1,a.getUTCDate(),e.hour,e.minute);if(r>n)return r}throw new Error("no due date found")}function Si(e,t){return e.flatMap(n=>{if(n.hit!==void 0)return[{alert:n,price:n.hit}];const o=t(n.symbol);return o===void 0?[]:(n.when==="above"?o>=n.price:o<=n.price)?[{alert:n,price:o}]:[]})}function qs(e){let t=[];for(const n of e)if(n.kind==="trade"&&n.paid&&n.got){const o=kt(n)==="buy",[s,a]=o?[n.got,n.paid]:[n.paid,n.got];t=Mt(t,{side:o?"buy":"sell",symbol:s.symbol,amount:s.amount,cash:a.amount})}else n.kind==="in"&&n.got&&n.got.symbol!==ne?t=Mt(t,{side:"buy",symbol:n.got.symbol,amount:n.got.amount,cash:NaN}):n.kind==="out"&&n.paid&&n.paid.symbol!==ne&&(t=Mt(t,{side:"sell",symbol:n.paid.symbol,amount:n.paid.amount,cash:0}));return t.filter(n=>n.cost>0)}function Ti(e,t){const n=qs(e).find(o=>o.symbol===t.symbol);return n&&t.amount<=n.amount*(1+1e-6)?n.cost*Math.min(1,t.amount/n.amount):void 0}const Ao=(e,t)=>Math.abs(e-t)<=Math.max(Math.abs(e),Math.abs(t))*1e-6;function Pi(e,t,n,o){const{amount:s,cost:a}=e??{amount:0,cost:0};return n?o===void 0||e?.cost===0?0:a+(t-s)*o:a*Math.min(1,t/s)}function Mi(e,t,n,o){const s=new Map(qs(n).map(a=>[a.symbol,a]));return Object.entries(t).flatMap(([a,r])=>{if(a===ne||!(r>0))return[];const i=e.find(g=>g.symbol===a),l=s.get(a),d=i?.amount??0,u=r>d&&!Ao(r,d);return[{symbol:a,amount:r,cost:l&&Ao(l.amount,r)?l.cost:Pi(i,r,u,o(a)),alerted:!u&&i?.alerted===!0,cheered:!u&&i?.cheered===!0}]})}const jn=6e4,Ni=864e5,Bi={handed:10*6e4,going:10*6e4,unknown:30*6e4,done:30*6e4},Ii={handed:[],going:["handed","lost"],unknown:["handed","going"],done:["handed","going","unknown","lost","failed"],failed:["handed","going","unknown"]},Ei={handed:"handed",going:"sent",unknown:"unknown",lost:"failed",failed:"failed",done:"filled",seen:"filled"},yn=({paid:e,leaves:t})=>e&&{symbol:e.symbol,amount:t??e.amount},Oi=(e,t)=>e?.symbol===t?.symbol&&Math.abs((e?.amount??0)-(t?.amount??0))<=(e?.amount??0)*1e-4,Rt=(e,t)=>({kind:e.paid?e.got?"trade":"out":"in",at:t?.at??e.at,paid:e.paid,got:t?.got&&!(e.got&&Qe(t.got.symbol))?t.got:e.got,hash:e.hash,...e.unasked&&e.paid?{withFee:!0}:{},...e.open!==void 0?{open:e.open}:!e.paid&&!e.unasked?{open:!0}:{}}),st=e=>Dt([...e.trail??[],...(e.going??[]).filter(t=>t.state==="done").map(t=>Rt(t))]);function Ci({chain:e,clock:t,countBuy:n,store:o}){const s=(w,b)=>!!w&&!!b&&Qe(w.symbol)&&!e.tokens.some(A=>A.symbol===b.symbol),a=(w,b)=>Oi(w,b)||s(w,b),r=(w,b)=>w.hash&&b.hash?w.hash===b.hash:w.at>=b.at-jn&&w.at<=b.at+Ni&&a(w.paid,yn(b))&&a(w.got,b.got),i=w=>w==="done"||w==="seen",l=w=>w===void 0||w==="lost"||w==="failed"?0:1;function d(w,b,A,P){b.paid&&b.got&&(b.paid.symbol===ne&&n(w,(l(A)-l(P))*b.paid.amount,b.at),i(A)!==i(P)&&o.count("trades",i(A)?1:-1)),b.state=A,b.since=t(),w.going?.includes(b)||(w.going=[...w.going??[],b].slice(-20)),b.order&&o.updateOrder(b.order,x=>{x.status=Ei[A],b.hash&&(x.txHash=b.hash)})}function u(w,b,A){b.hash=A.hash,d(w,b,"seen",w.going?.includes(b)?b.state:void 0);const P=Rt(b,A);return w.trail=Dt([...(w.trail??[]).filter(x=>x.hash!==A.hash),P]),P}function g(w,b){const A=w.trail?.find(P=>P.hash===b.hash);return A&&{...A,paid:yn(b)}}function E(w,b,A,P,x){b.unasked?(d(w,b,"failed","seen"),w.going=w.going?.filter(h=>h!==b)):(d(w,b,A,"seen"),b.hash=void 0,b.missed=P.missed),u(w,P,x)}function O(w,{state:b,...A}){const P=w.going?.find(F=>F.id===A.id);if(P?.state==="seen"&&b==="failed")return B(w,P);if(P&&!Ii[b].includes(P.state))return;const x=Object.fromEntries(Object.entries(A).filter(([,F])=>F!==void 0)),h=P?.state,S=Object.assign(P??{since:0,state:b},x,P&&{at:P.at}),v=S.hash?w.trail?.find(F=>F.hash===S.hash):void 0,U=F=>F.unasked&&!P&&b!=="handed"&&b!=="failed"&&r(Rt(F),S),D=w.going?.find(F=>F!==S&&(v?F.hash===S.hash:U(F)));if(!(v&&!D))return o.update(w.id,F=>{D?E(F,D,"unknown",S,g(F,D)??Rt(D)):d(F,S,b,h)}),D?void 0:h??"new"}function B(w,b){const A=g(w,b),P=A&&H(w,A);if(!(!P||P.state==="failed"))return o.update(w.id,x=>E(x,b,"failed",P,A)),"seen"}function N(w,b){const A=w.going?.find(P=>P.id===b&&P.state==="handed");if(A)return o.update(w.id,P=>{d(P,A,"failed","handed"),P.going=P.going?.filter(x=>x!==A)}),A}function H(w,b){const A=P=>P.hash?2:P.state==="failed"?0:1;return(w.going??[]).filter(P=>P.state!=="seen"&&r(b,P)).sort((P,x)=>A(P)-A(x)).at(-1)}const W=(w,b)=>ks(w.trail??[],b).some(A=>!A.paid&&(w.going??[]).some(P=>P.paid&&r({...A,paid:yn(P)},P)));function ie(w,b,A){const P=A?.state;let x=b;return o.update(w.id,h=>{h.going=h.going?.filter(S=>!(S.unasked&&S.hash===b.hash)),x=u(h,A??{id:b.hash??String(b.at),at:b.at,paid:b.paid,got:b.got,unasked:!0,state:"seen",since:0},b)}),{from:P,step:x}}function C(w){const b=(w.going??[]).flatMap(P=>{const x=Bi[P.state];return x!==void 0&&t()-P.since>x?[{g:P,from:P.state,minutes:x/6e4}]:[]});if(!b.length)return[];const A=b.filter(({g:P,from:x})=>x!=="done"&&!P.missed);return o.update(w.id,P=>{for(const{g:x,from:h}of b)d(P,x,"lost",h);for(const{g:x}of A)x.missed=!0}),A}return{hear:O,drop:N,announced:H,halfShown:W,see:ie,giveUp:C,movingIn:w=>(w.going??[]).some(b=>!b.paid&&(["handed","going","unknown"].includes(b.state)||t()-b.since<jn))}}const Li=15e3,Di=2*6e4;function Ui(e,{done:t,receiptButtons:n},o){const{clock:s,coin:a,hasAccount:r,pricesOf:i,screen:l,some:d,store:u,words:g}=e,E=w=>[{text:g(w).b.menu,data:`${Fe}menu`}];function O(w,b,A,P,x){const h=g(w),[S,v]=[b.paid,b.got];if(b.kind==="in"){const F=w.positions.some(G=>G.symbol===v.symbol&&G.cost>0);return v.symbol!==ne?{text:h.arrivedCoin(d(w,v),Qe(v.symbol)?"nothing":F?"price":"name"),buttons:[E(w)],quiet:!0}:{text:h.arrived(v.amount,w.cash,P,A),buttons:[[{text:h.b.waitCrowd,data:`${Fe}wait`,style:"primary"}],[{text:h.b.buy,data:`${Fe}buy`}]]}}const U=l("");if(b.kind==="out")return A?{text:h.sentOut(d(w,S),b.open===!0),buttons:[E(w)],quiet:!0}:{text:h.leftUnasked(d(w,S)),buttons:[...U?[[{text:h.b.wallet,webApp:U,style:"primary"}]]:[],[{text:h.b.wasMe,data:`${Fe}wasme`}]],quiet:!1};const D=kt(b);return D==="sell"&&v.symbol!==ne?{text:h.swapped({paid:d(w,S),got:d(w,v)}),buttons:n(w,b.hash,!0),quiet:!1}:t(w,D,(D==="buy"?v:S).symbol,S.amount,v.amount,{first:P,hash:b.hash,cost:Ti(x,S),elsewhere:!A})}function B(w,b){const A=g(w).step;return b.paid?b.got?b.paid.symbol===ne?A.buying(a(w,b.got.symbol)):A.selling(a(w,b.paid.symbol)):A.sending(d(w,b.paid)):A.adding(d(w,b.got))}const N=(w,b)=>w?.order&&b==="handed"?{replaces:w.order}:{};function H(w,b){const A=o.announced(w,b),P=s()-b.at;return A?{g:A,wait:(A.state==="handed"||A.state==="going")&&!A.order&&b.kind!=="in"&&P<Li}:{wait:P<Di&&!(b.kind==="in"&&!u.awaits(w.id))}}function W(w,b){const A=ks(w.trail??[],b),P=A.filter(x=>x.at<w.account.createdAt-jn&&!o.announced(w,x));return P.length&&u.update(w.id,x=>x.trail=Dt([...x.trail??[],...P])),A.filter(x=>!P.includes(x)).flatMap(x=>{const{g:h,wait:S}=H(w,x);if(S)return[];const v=st(w),U=x.kind==="in"?!v.some(G=>G.kind==="in"):!dt(v),{from:D,step:F}=o.see(w,x,h);return h&&x.kind==="in"&&u.update(w.id,G=>G.waitingTold=void 0),D==="done"&&x.kind!=="in"?[]:[{...O(w,F,h!==void 0,U,b.slice(0,b.indexOf(x))),...N(h,D),happened:x.at}]})}async function ie(w,b,A){const P=u.has(w)?u.user(w):void 0;if(!P||!r(P))return[];const x=P.account.payAddress,h=(ee,T)=>ee.positions.find(y=>y.symbol===T)?.amount??0,S=await i(Object.keys(b).filter(ee=>ee!==ne&&b[ee]>h(P,ee)));if(!u.has(w))return[];const v=u.user(w);if(!r(v)||v.account.payAddress!==x)return[];const U=b[ne]??0,D=Mi(v.positions,b,A,ee=>S[ee]);(v.syncedAt===void 0||v.cash!==U||JSON.stringify(v.positions)!==JSON.stringify(D))&&u.update(w,ee=>Object.assign(ee,{cash:U,positions:D})),v.syncedAt=s();const F=g(v),G=W(v,A);for(const{g:ee,from:T,minutes:y}of o.giveUp(v))G.push({text:F.lost(B(v,ee),y),buttons:[[{text:F.b.balance,data:`${Fe}bal`},...E(v)]],...N(ee,T)});return G}function C(w,b){if(!u.has(w))return[];const A=u.user(w);if(!r(A)||o.movingIn(A))return[];const[P,x]=[b.toFixed(4),A.account.depositAddress];if(A.waitingTold===P)return[];const h=()=>void u.update(w,U=>{U.account?.depositAddress===x&&(U.waitingTold=P)});if(b<.01)return h(),[];const S=g(A),v=l("?screen=deposit");return[{userId:w,about:"deposit",told:h,reply:{text:S.waiting(b),buttons:v?[[{text:S.b.moveIn,webApp:v,style:"success"}]]:void 0}}]}return{onBalances:ie,onDepositWaiting:C,lacks:(w,b)=>o.halfShown(u.user(w),b)}}const ji=15*6e4,Hs=10*6e4,Wi=2*864e5,Le=e=>e?"p":"r";function Fi(e){const{store:t,sealer:n,chain:o,prices:s,mode:a}=e,r=e.miniAppUrl?.replace(/\/$/,""),i=e.now??Date.now,l=e.random??Math.random,d=y=>y.lang??"en",u=y=>cn[d(y)],g=y=>y.tz??uo(d(y)),E=y=>y.tz??(d(y)==="ko"?uo("ko"):void 0),O=(y,j)=>Dr(j,E(y),d(y),i()),B=(y,j)=>Ge(j,d(y),o.tokens.find(_=>_.symbol===j)),N=(y,j)=>os(j.amount,B(y,j.symbol)),H=y=>Jo(o).find(j=>j.symbol===y&&j.symbol!==ne),W=(y,j)=>{const _=!H(j)&&o.tokens.find(V=>V.symbol===j&&V.symbol!==ne);return{text:_?u(y).notTradable(B(y,_.symbol).short):u(y).oldButton,buttons:[v(y)]}},ie=y=>r?`${r}/${y}`:void 0,C=y=>a==="live"&&!!y.account?.payAddress,fe=y=>!!y.practice&&(y.practising===!0||a==="practice"),w=y=>fe(y)||C(y),b=(y,j)=>j?y.practice:y,A=(y,j)=>j?u(y).practiceTag:"",P=async y=>y.length?s.prices(y).catch(()=>({})):{},x=async y=>(await P([y]))[y],h=(y,j)=>{const _=s.noneSince?.(y);return _!==void 0&&i()-_>=j?_:void 0},S=(y,j)=>{const _=h(j,Hs);return u(y).noPrice(B(y,j),_===void 0?void 0:O(y,_))},v=y=>[{text:u(y).b.menu,data:"menu"}],U=y=>({text:u(y).b.add,webApp:ie("?screen=deposit")}),D=y=>({text:u(y).b.out,webApp:ie("?screen=withdraw")});function F(y,j){const _=Ai(g(y),i());return j.spent.reduce((V,oe)=>oe.at>=_?V+oe.amount:V,0)}function G(y,j){const{maxPerTrade:_,maxPerDay:V}=y.rules,oe=b(y,j);return Math.min(oe.cash,_??1/0,V===null?1/0:V-F(y,oe))}function ee(y,j){const{cash:_}=b(y,j);return Math.min(rn(G(y,j),!1,!0),ys(_,!1,_))}function T(y,j,_=i()){const V=_-_%ji,oe=(y.spent.find(ge=>ge.at===V)?.amount??0)+j,Ae=y.spent.filter(ge=>ge.at!==V&&i()-ge.at<Wi);y.spent=oe>0?[...Ae,{at:V,amount:oe}]:Ae}return{o:e,store:t,sealer:n,chain:o,mode:a,miniAppUrl:r,clock:i,random:l,lang:d,words:u,zone:g,knownZone:E,moment:O,coin:B,some:N,tokenOf:H,leadsNowhere:W,screen:ie,hasAccount:C,practising:fe,ready:w,money:b,bookTag:A,pricesOf:P,priceOf:x,unpricedSince:h,noPrice:S,toMenu:v,toDeposit:U,toSend:D,spentToday:F,roomFor:G,mostFor:ee,countBuy:T}}class Wn extends Error{}const wn=100,Zn=.026,Ri=7*864e5;function qi(e){return Ys({cash:0,positions:[],trail:[]},e-Ri)}function Ys(e,t){return{...e,cash:e.cash+wn,given:(e.given??0)+wn,trail:Xn(e.trail,{kind:"in",at:t,got:{symbol:ne,amount:wn}})}}const zs=(e,t)=>t===ne?e.cash:e.positions.find(n=>n.symbol===t)?.amount??0,_s=e=>Zn/e;function Ks(e,t,n){if(!(t>0)||!(n>=0)||t>e*(1+1e-9))throw new Wn("not-enough");const o=Math.min(t,e-n);if(!(o>0))throw new Wn("not-enough");return o}function So(e,t,n,o,s,a){const r=t==="buy"?ne:n,i=_s(t==="buy"?1:s),l=Ks(zs(e,r),o,i),d=t==="buy"?l/s:l*s,u=l+i,g=t==="sell"?e.positions.find(E=>E.symbol===n):void 0;return{paid:l,received:d,book:{...e,cash:t==="buy"?Math.max(0,e.cash-u):e.cash+d,positions:Mt(e.positions,t==="buy"?{side:t,symbol:n,amount:d,cash:u}:{side:t,symbol:n,amount:u,cash:d}),trail:Xn(e.trail,{kind:"trade",at:a,paid:{symbol:r,amount:l},got:{symbol:t==="buy"?n:ne,amount:d},...g&&{cost:g.cost*Math.min(1,u/g.amount)}})}}}function Hi(e,t,n,o,s,a=1){const r=_s(a),i=Ks(zs(e,t),n,r),l=i+r;return{...e,cash:t===ne?Math.max(0,e.cash-l):e.cash,positions:t===ne?e.positions:Mt(e.positions,{side:"sell",symbol:t,amount:l,cash:0}),trail:Xn(e.trail,{kind:"out",at:s,paid:{symbol:t,amount:i},open:o})}}const Fn=.97;function gn(e){try{return e()}catch(t){if(t instanceof Wn)return;throw t}}function Zt(e,{side:t,symbol:n,sellAmount:o,practice:s=!1}){if(t==="buy")return`buy:a:${n}:${o}:${Le(s)}`;const a=(s?e.practice:e)?.positions.find(r=>r.symbol===n)?.amount??0;return`sell:f:${n}:${Number(Math.min(100,a>0?Number(o)/a*100:100).toFixed(4))}:${Le(s)}`}function Yi(e,t){const{bookTag:n,chain:o,clock:s,coin:a,countBuy:r,hasAccount:i,leadsNowhere:l,miniAppUrl:d,money:u,mostFor:g,noPrice:E,practising:O,priceOf:B,roomFor:N,screen:H,some:W,spentToday:ie,store:C,toDeposit:fe,tokenOf:w,toMenu:b,words:A}=e;function P(c,p,m){const $=A(c),L=ie(c,u(c,m)),R=bo(c.rules,p,L);return R&&(R.rule==="maxPerTrade"?$.overTrade(R.limit,p):$.overDay(R.limit,L,L+p))}function x(c,p,m,$){const L=A(c),R=P(c,m,$),{cash:q}=u(c,$);if(!R&&m<=q)return;const se=!R||N(c,$)===q,ae=se?L.tooLittle(q,m):R,$e=g(c,$),ke=se?$?{text:L.b.topUp,data:"practice:top"}:fe(c):{text:L.b.changeLimit,data:"rules"};return{text:n(c,$)+L.noOrder+ae,why:ae,buttons:[...$e>=1?[[{text:L.buyFor($e),data:`buy:a:${p}:${$e}:${Le($)}`}]]:[],[ke,...b(c)]]}}const h=(c,p,m)=>({reply:{text:n(c,m.practice===!0)+p,buttons:[[{text:A(c).b.again,data:Zt(c,m)}],b(c)]}}),S=(c,p,m,$)=>$&&m<=Zn?{reply:{text:n(c,$)+A(c).crumb(a(c,p)),buttons:[b(c)]}}:void 0,v=(c,p,m)=>p>=1?c:Math.min(rn(c*p,!0),ys(c,!0,m)||1/0);async function U(c,p,m,$){if(!(m>0))return{reply:{text:A(c).noAmount,buttons:[b(c)]}};const L={side:"buy",symbol:p.symbol,sellAmount:String(m),practice:$};if(!$&&!o.enabled)return h(c,A(c).paused,L);const R=x(c,p.symbol,m,$);if(R)return{reply:{...R,asks:{purpose:"buy",token:p}}};const q=S(c,ne,u(c,$).cash,$);if(q)return q;const se=await B(p.symbol);if(se===void 0)return h(c,E(c,p.symbol),L);const ae=T(c.id,"buy",p.symbol,m,m/se,$);return{order:ae,reply:D(c,ae)}}function D(c,p,m=""){const $=A(c),L=a(c,p.symbol),[R,q]=[Number(p.sellAmount),Number(p.expected)],se=u(c,p.practice===!0).positions.find($e=>$e.symbol===p.symbol)?.amount??R,ae=p.side==="buy"?$.buyCard(L,R,q,R/q,!!d):$.sellCard(L,R,R/se,q,ee(q,p.cost),!!d);return _(c,p,m+ae)}function F(c){const p=A(c),m=C.pending(c.id).findLast($=>s()<=$.expiresAt);return m?D(c,m,`${p.typedYes(d?p.b.approveOnPhone:p.b.approve)}

`):{text:p.typedYesTo,buttons:[b(c)]}}async function G(c,p,m,$){const L=A(c),R=a(c,p.symbol),q=u(c,$).positions.find(f=>f.symbol===p.symbol);if(!q||q.amount<=0)return{reply:{text:n(c,$)+L.notHeld(R),buttons:[[{text:L.b.balance,data:"bal"},{text:L.b.menu,data:"menu"}]]}};const se=f=>({side:"sell",symbol:p.symbol,sellAmount:String(f),practice:$});if(!$&&!o.enabled)return h(c,L.paused,se(q.amount*m));const ae=await B(p.symbol),$e=ae===void 0?void 0:q.amount*ae,ke=v(q.amount,m,$e),Ve=ke/q.amount;if(ae===void 0||$e===void 0)return h(c,E(c,p.symbol),se(ke));const de=S(c,p.symbol,$e,$);if(de)return de;const Re=ke*ae,lt=q.cost*Ve,Ut=T(c.id,"sell",p.symbol,ke,Re,$,lt>0?lt:void 0);return{order:Ut,reply:D(c,Ut)}}const ee=(c,p)=>p?(c/p-1)*100:void 0;function T(c,p,m,$,L,R,q){const se=s(),ae={id:Or(),userId:c,side:p,symbol:m,sellAmount:ro($),expected:ro(L),...q&&{cost:q},status:"pending",createdAt:se,expiresAt:se+Ps,...R?{practice:R}:{}};return C.putOrder(ae),ae}async function y(c,p){const m=oe(c,p);if("text"in m)return{reply:m};const $=w(m.symbol);return $?(C.updateOrder(m.id,L=>L.status="cancelled"),G(c,$,Fn,m.practice===!0)):{reply:l(c,m.symbol)}}function j(c,{symbol:p,sellAmount:m,expected:$,practice:L=!1}){const R=u(c,L).positions.find(se=>se.symbol===p)?.amount??0,q=Number(m);return v(R,Fn,R*Number($)/q)<q}function _(c,p,m){const{b:$}=A(c),L=H(`?order=${p.id}`),R=t(c,p);return{text:n(c,p.practice===!0)+m+(R?.text??""),card:p.id,buttons:[[L?{text:$.approveOnPhone,webApp:L,style:"success"}:{text:$.approve,data:`ok:${p.id}`,style:"success"}],...R?.better==="wait"?[[{text:$.waitCrowd,data:`wait:${p.id}`}]]:[],...R?.better==="less"&&p.side==="sell"&&j(c,p)?[[{text:$.keepSome,data:`less:${p.id}`}]]:[],[{text:$.cancel,data:`no:${p.id}`}]]}}const V=({status:c})=>c==="handed"||c==="sent"||c==="unknown";function oe(c,p){const m=A(c),$=p?C.order(p):void 0;return!$||$.userId!==c.id?{text:m.orderGone,buttons:[b(c)]}:$.status!=="pending"?{text:V($)?m.tooLate:m.orderClosed,buttons:[b(c)]}:s()>$.expiresAt?(C.updateOrder($.id,L=>L.status="expired"),{text:m.orderExpired,buttons:[[{text:m.b.again,data:Zt(c,$),style:"primary"}],b(c)]}):$}function Ae(c,p){const m=C.order(p);if(!m||m.userId!==c)return;const $=C.user(c);if(!(m.practice?!$.practice:!i($))){if(m.status==="pending"&&m.side==="buy"){const L=x($,m.symbol,Number(m.sellAmount),m.practice===!0);if(L)return C.updateOrder(m.id,R=>R.status="cancelled"),{refused:L}}return{order:m,left:Math.max(0,m.expiresAt-s())}}}async function ge(c,p){const m=C.user(c),$=A(m),L=oe(m,p);if("text"in L)return{ok:!1,reply:L};const R=await B(L.symbol),q=oe(m,p);if("text"in q)return{ok:!1,reply:q};if(!q.practice||!m.practice)return{ok:!1,reply:{text:$.approveOnPhone}};if(R===void 0)return{ok:!1,reply:_(m,q,E(m,q.symbol))};const{practice:se}=m,ae=Number(q.sellAmount),ke=q.side==="buy"&&bo(m.rules,ae,ie(m,se))?void 0:gn(()=>So(se,q.side,q.symbol,ae,R,s()));if(!ke)return C.updateOrder(q.id,de=>de.status="cancelled"),{ok:!1,reply:{text:n(m,!0)+$.orderChanged,buttons:[b(m)]}};const Ve=!dt(se.trail??[]);return C.updateOrder(q.id,de=>de.status="filled"),C.count("practiceTrades"),C.update(m.id,de=>{de.practice=ke.book,q.side==="buy"&&r(de.practice,ae)}),{ok:!0,received:ke.received,reply:Ne(m,q.side,q.symbol,ke.paid,ke.received,{practice:!0,first:Ve,cost:q.cost})}}function Te(c,p){const m=oe(c,p);return"text"in m?m:(C.updateOrder(m.id,$=>$.status="cancelled"),{text:n(c,m.practice===!0)+A(c).cancelled,buttons:[b(c)]})}function Oe(c,p){const m=A(c),$=C.pending(c.id).filter(L=>s()<=L.expiresAt&&(!p||L.symbol===p));return $.length?[...$.flatMap(R=>{const{text:q}=Te(c,R.id);return R.messageId===void 0?[]:[{text:q,replaces:R.id}]}),{text:C.awaits(c.id)?m.cancelledRest:m.cancelled,buttons:[b(c)]}]:[{text:C.awaits(c.id)?m.tooLate:m.nothingOpen,buttons:[[{text:m.b.alerts,data:"alerts"},{text:m.b.plans,data:"plans"}],b(c)]}]}function Ne(c,p,m,$,L,R){const q=A(c),se=R.practice===!0,ae=W(c,{symbol:m,amount:p==="buy"?L:$}),$e=W(c,{symbol:ne,amount:p==="buy"?$:L}),ke=p==="buy"?{paid:$e,got:ae}:{paid:ae,got:$e},Ve=[`${q.done(p)}
${q.receipt(ke,ee(L,R.cost))}${se?q.cashLeft(c.practice.cash):""}${q.inPublic(se)}`,...R.first?[q.whoseBar]:[]].join(`
`);return{text:n(c,se)+(R.elsewhere?q.elsewhere(p,ke):Ve)+(R.hash?`

${q.recordNote}`:""),buttons:ce(c,R.hash,R.elsewhere),...R.elsewhere&&{quiet:!1}}}function ce(c,p,m=!1){const{b:$}=A(c);return[...m?[[{text:$.notMe,data:`${Fe}notme`}]]:[],[{text:$.eye,data:`${Fe}eye`},...p?[{text:$.publicRecord,url:`https://bscscan.com/tx/${p}`}]:[]],[{text:$.menu,data:`${Fe}menu`}]]}async function pe(c,p,m,$){const L=w(m)&&await B(m),R=C.user(c);if(!R.practice||!O(R))return{error:"not-practising"};if(!w(m))return{error:"not-traded"};if(L===void 0)return{error:"no-price"};const{practice:q}=R,se=gn(()=>So(q,p,m,$,L,s()));return se?(C.count("practiceTrades"),C.update(c,ae=>{ae.practice=se.book,p==="buy"&&r(ae.practice,$)}),{received:se.received}):{error:"not-enough"}}async function We(c,p,m,$){const L=p===ne?1:await B(p),R=C.user(c);if(!R.practice||!O(R))return{error:"not-practising"};if(L===void 0)return{error:"no-price"};const{practice:q}=R,se=gn(()=>Hi(q,p,m,$,s(),L));return se?(C.update(c,ae=>ae.practice=se),{ok:!0}):{error:"not-enough"}}async function nt(c,p){const m=w(p.sell),$=p.share??100;return!m||!($>0&&$<=100)?{reply:l(c,p.sell)}:G(c,m,$/100,p.practice===!0)}return{overLimit:P,makeBuy:U,cardOf:D,typedYes:F,makeSell:G,sellLess:y,isOnItsWay:V,openOrder:Ae,approvePractice:ge,cancel:Te,cancelOpen:Oe,done:Ne,receiptButtons:ce,offerSale:nt,practiceTrade:pe,practiceSend:We}}const Gs=["PEPE","TSLAB","WBNB","NVDAB","FLOKI","XAUM","ETH","QQQB"],To=e=>String(e).padStart(2,"0");function Vs(e){if(!e)return"";const t={day:"",week:e.weekday,month:e.monthday}[e.every]??"";return`${e.every[0]}${t}-${To(e.hour)}${To(e.minute)}`}function Po(e){const t=/^(?:d|w([0-6])|m([1-9]|1\d|2[0-8]))-([01]\d|2[0-3])([0-5]\d)$/.exec(e??"");if(!t)return;const[,n,o,s,a]=t,r={hour:Number(s),minute:Number(a)};return n?{every:"week",weekday:Number(n),...r}:o?{every:"month",monthday:Number(o),...r}:{every:"day",...r}}const ut=(e,t,n,o)=>`plan:s:${e}:${t??""}:${Vs(n)}:${o}`;function zi(e){const{bookTag:t,chain:n,coin:o,lang:s,money:a,practising:r,priceOf:i,pricesOf:l,ready:d,roomFor:u,screen:g,spentToday:E,toDeposit:O,tokenOf:B,toMenu:N,words:H}=e;function W(x){const{b:h,list:S}=H(x),v=U=>Nn(n,U,s(x)).map(D=>`${D.emoji} ${Y(we(D)).replaceAll(" "," ")}`).join("  ");return{text:S(v("meme"),v("stock"),v("coin")),buttons:d(x)?[[{text:h.buy,data:"buy"},{text:h.menu,data:"menu"}]]:[N(x)]}}function ie(x,h){const S=H(x),{purpose:v,shelf:U,spend:D,time:F}=h,G=Le(r(x)),ee=U==="meme"||U==="stock"||U==="coin",T=ee?Nn(n,U,s(x)):Gs.filter(V=>B(V)).map(V=>o(x,V)),y=[["meme",S.b.memes],["stock",S.b.stocks],["coin",S.b.coins]],j=V=>v==="plan"?ut(V,D,F,G):v==="buy"&&D?`buy:a:${V}:${D}:${G}`:`${v}:c:${V}`,_=V=>`pick:${v}:${V}${D||F?`:${D??""}:${Vs(F)}`:""}`;return{text:t(x,r(x))+(v==="buy"?S.pickCoin(D===void 0?void 0:Number(D)):v==="alert"?S.pickAlertCoin:S.pickPlanCoin),buttons:[...Cr(T.map(V=>({text:`${V.emoji} ${we(V)}`,data:j(V.symbol)})),2),y.map(([V,oe])=>({text:V===U?`✓ ${oe}`:oe,data:_(V)})),[ee?{text:S.b.back,data:_("")}:{text:S.b.menu,data:v==="buy"?"menu":`${v}s`}]],asks:{purpose:v,...D&&{spend:D},...F&&{time:F}}}}async function C(x,{symbol:h}){const S=H(x),v=r(x),U=a(x,v).positions.some(D=>D.symbol===h);return{text:t(x,v)+S.aboutCoin(o(x,h),await i(h)),buttons:[[{text:S.b.buy,data:`buy:c:${h}`},...U?[{text:S.b.sell,data:`sell:c:${h}`}]:[],{text:S.b.newAlert,data:`alert:c:${h}`}],N(x)]}}async function fe(x,h){const S=H(x),v=r(x),U=u(x,v),D=j=>j.filter(_=>_<=U),F=D(En).length?D(En):D([1,2,3]),G=a(x,v),{maxPerDay:ee}=x.rules,T=F.length===0&&ee!==null&&G.cash>=1,y=T?{text:S.b.changeLimit,data:"rules"}:v?{text:S.b.topUp,data:"practice:top"}:O(x);return{text:t(x,v)+(T?S.dayUsedUp(o(x,h.symbol),ee,E(x,G)):S.pickAmount(o(x,h.symbol),await i(h.symbol),G.cash)),buttons:[F.length?F.map(j=>({text:`${j} ${ne}`,data:`buy:a:${h.symbol}:${j}:${Le(v)}`})):[y],[{text:S.b.back,data:"pick:buy"},{text:S.b.alertMe,data:`alert:c:${h.symbol}`}]],asks:{purpose:"buy",token:h}}}async function w(x,h){const S=H(x),v=r(x),U=a(x,v).positions,D=U.filter(T=>B(T.symbol));if(D.length===0){const T=U.length?g(""):void 0;return{text:t(x,v)+(U.length?S.noneTraded:S.nothingToSell),buttons:T?[[{text:S.b.wallet,webApp:T}],N(x)]:[[{text:S.b.buy,data:"buy"},{text:S.b.menu,data:"menu"}]]}}const F=await l(D.map(T=>T.symbol)),G=T=>(F[T.symbol]??0)*T.amount,ee=[...D].sort((T,y)=>G(y)-G(T)).map(T=>{const y=o(x,T.symbol);return[{text:`${y.emoji} ${we(y)}  ${F[T.symbol]===void 0?Ct(T.amount):`${Ke(G(T))} ${ne}`}`,data:h?b(T.symbol,h,v):`sell:c:${T.symbol}`}]});return{text:t(x,v)+S.pickSell(h),buttons:[...ee,N(x)],asks:{purpose:"sell",...h&&{fraction:h}}}}const b=(x,h,S)=>`sell:f:${x}:${Number((h*100).toFixed(4))}:${Le(S)}`;async function A(x,h){const S=H(x),v=r(x),U=o(x,h.symbol),D=a(x,v).positions.find(G=>G.symbol===h.symbol);if(!D)return{text:t(x,v)+S.notHeld(U),buttons:[[{text:S.b.balance,data:"bal"},{text:S.b.menu,data:"menu"}]]};const F=await i(h.symbol);return{text:t(x,v)+S.pickShare(U,D.amount,F===void 0?void 0:D.amount*F),buttons:[[25,50].map(G=>({text:`${G}%`,data:b(h.symbol,G/100,v)})),[{text:S.b.most,data:b(h.symbol,Fn,v)},{text:S.b.all,data:b(h.symbol,1,v)}],[{text:S.b.back,data:"sell"}]],asks:{purpose:"sell",token:h}}}function P(x,h,S,v=!1){const U=H(x),D=r(x),F=o(x,h.token.symbol),[G,ee]=h.kind==="buy"?[U.wish.buy(F,Number(h.spend)),`buy:a:${F.symbol}:${h.spend}:${Le(D)}`]:h.kind==="sell"?[U.wish.sell(F,h.fraction),b(F.symbol,h.fraction,D)]:[U.planLine(F,Number(h.spend),U.when(h.time)),ut(F.symbol,h.spend,h.time,Le(D))];return{text:t(x,D)+U.unsure(G)+(S.length?U.oddWords(S):"")+(v?U.readByClaude:""),buttons:[[{text:U.b.yes,data:ee,style:"primary"},{text:U.b.no,data:"drop"}]],yes:ee}}return{list:W,about:C,pickCoin:ie,pickAmount:fe,pickHolding:w,pickShare:A,confirm:P}}const _i=5,Ki={kind:"trade"},Mo=12*36e5,Gi=864e5;function Vi(e){const{bookTag:t,clock:n,hasAccount:o,moment:s,o:a,practising:r,random:i,screen:l,some:d,store:u,toDeposit:g,toMenu:E,words:O}=e,B=h=>a.lookUp&&!r(h)&&o(h)?dt(st(h))?.hash:void 0;function N(h){const S=O(h),v=S.eye,U=r(h),D=U?h.practice?.trail??[]:o(h)?st(h):[],F=pn(D,n(),{marks:a.crowd?.marks,practice:U}),G=D.filter($t),ee=new Set([G.findLast(ce=>ce.kind==="in"),...(F?.way??[]).flatMap(ce=>[ce.later,ce.earlier])]),T=G.filter((ce,pe)=>pe>=G.length-_i||ee.has(ce)).reverse(),y=U?0:Number(h.waitingTold??0),j=ce=>ce?d(h,ce):"?",_=ce=>{const pe=F?.clues.get(ce),We=!U&&$s(ce),nt=ce.kind==="in"?v.in(j(ce.got),We):ce.kind==="out"?v.out(j(ce.paid),We):v.trade({paid:j(ce.paid),got:j(ce.got)},ce.withFee===!0),c=[...We?[v.onlyIf[ce.kind]]:[],...pe?[v.clue(pe)]:[]];return v.line(s(h,ce.at),nt+(c.length?` <i>(${c.join(", ")})</i>`:""))},V=[...y>=.01?[v.line(v.now,v.atAddress(y))]:[],...T.map(_),...G.length>T.length?[v.left(G.length-T.length)]:[]],oe=t(h,U)+v.title;if(!V.length)return{text:`${oe}

${v.nothing}`,buttons:[[g(h)],E(h)]};const Ae=l("?screen=eye"),ge=F?.way[0]?.tie,Te=ge?.clue==="few"||ge?.clue==="crowd"?ge.others:void 0,Oe=F&&`<b>${v.verdict[F.about][F.level]}</b>
${v.why(F)}${F.more?` ${v.more(F.more)}`:""}
${v.estimate(Te)}

`,Ne=[...B(h)?[{text:S.b.search,data:"search"}]:[],...Ae?[{text:S.b.eyeOnPhone,webApp:Ae}]:[]];return{text:`${oe}

${Oe??""}<b>${U?v.couldFind:v.canFind}</b>${V.join("")}${v.hidden}${U?v.practice:""}${F&&F.level!=="hard"?`
${v.better}`:""}`,buttons:[...U?[]:h.waitForCrowd?[[{text:S.b.stopWaiting,data:"unwait"}]]:A(h)?[[{text:S.b.waitCrowd,data:"wait",style:"primary"}]]:[],...Ne.length?[Ne]:[],E(h)]}}async function H(h){const S=B(h);if(!S)return;const v=await Bs(12e3,a.lookUp(S,[h.account.depositAddress]));return v===void 0?void 0:{hash:S,found:v}}async function W(h){const S=O(h),v=await H(h);return{text:v?S.search.result(v.found):S.search.silent,buttons:[[v?{text:S.b.publicRecord,url:`https://bscscan.com/tx/${v.hash}`}:{text:S.b.again,data:"search"}],[{text:S.b.back,data:"eye"}]]}}function ie(h,{side:S,symbol:v,sellAmount:U,expected:D,practice:F=!1}){const[G,ee]=S==="buy"?[ne,v]:[v,ne],[T,y]=[{symbol:G,amount:Number(U)},{symbol:ee,amount:Number(D)}],j=pn(F?h.practice?.trail??[]:st(h),n(),{marks:a.crowd?.marks,practice:F,plan:{kind:"trade",paid:T,got:y}}),{level:_,twin:V}=j;if(_!=="easy"&&!V)return;const oe=O(h).eye,Ae=xr(j);return{text:`

👁️ ${F?`${oe.unreal} `:""}${_==="easy"?`<b>${oe.ahead}</b> ${oe.why(j)}`:`<b>${oe.twin(V)}</b>`}`,better:Ae==="wait"&&(F||h.waitForCrowd)?void 0:Ae}}function C(h){const{b:S,waitCrowdSet:v}=O(h);return u.update(h.id,U=>U.waitForCrowd=!0),{text:v(w(h)),buttons:[[{text:S.stopWaiting,data:"unwait"}],E(h)]}}function fe(h){const{b:S,notWaiting:v}=O(h);return u.update(h.id,U=>U.waitForCrowd=void 0),{text:v,buttons:[[{text:S.eye,data:"eye"},...E(h)]]}}function w(h){const S=a.crowd?.marks&&is(a.crowd.marks).day;return S?Math.max(0,ho-(b(h)?.way[0]?.tie.others??0))/S*24+Mo/36e5:void 0}const b=h=>pn(st(h),n(),{marks:a.crowd?.marks,plan:Ki});function A(h){const S=o(h)?b(h):void 0;return!!S?.way.length&&S.level!=="hard"}const P=new Map;u.whenLeaving(h=>P.delete(h));function x(h){if(!a.crowd?.marks){const D=a.crowd?.countedAt??n();return n()-D<Gi||P.get(h.id)===D?void 0:{reply:{text:O(h).noCount(s(h,D)),buttons:[[{text:O(h).b.stopWaiting,data:"unwait"}],E(h)],quiet:!0},told:()=>void P.set(h.id,D)}}const S=b(h),v=S?.way[0]?.tie.others;if(S?.level==="easy"||Number(v)<ho){h.waitForCrowd!==!0&&u.update(h.id,D=>D.waitForCrowd=!0);return}if(v===void 0||(h.waitForCrowd===!0&&u.update(h.id,D=>D.waitForCrowd=n()+Math.floor(i()*Mo)),Number(h.waitForCrowd)>n()))return;const U=O(h);return{reply:{text:U.goodMoment(v),buttons:[[{text:U.b.buy,data:"buy"},{text:U.b.eye,data:"eye"}]],quiet:!0},told:D=>D.waitForCrowd=void 0}}return{eye:N,ahead:ie,search:H,searched:W,waitForCrowd:C,stopWaiting:fe,betterMoment:x}}class kn{constructor(t,n=Date.now){this.ms=t,this.now=n}kept=new Map;of(t){const n=this.kept.get(t);return n&&this.now()-n.at<=this.ms?n.what:void 0}note(t,n){this.kept.delete(t),this.kept.set(t,{at:this.now(),what:n});for(const[o,{at:s}]of this.kept){if(this.now()-s<=this.ms)break;this.kept.delete(o)}}drop(t){this.kept.delete(t)}}class No{constructor(t,n,o=Date.now){this.burst=t,this.perMs=n,this.now=o}left=new Map;take(t){const n=this.now();for(const[r,{at:i}]of this.left){if(n-i<this.perMs)break;this.left.delete(r)}const o=this.left.get(t)??{n:this.burst,at:n},s=Math.min(this.burst,o.n+Math.max(0,n-o.at)/this.perMs*this.burst),a=s>=1;return this.left.delete(t),this.left.set(t,{n:a?s-1:s,at:n}),a}}const Qi=10*6e4;function Xi(e,{pickCoin:t}){const{bookTag:n,clock:o,coin:s,hasAccount:a,lang:r,miniAppUrl:i,mode:l,money:d,o:u,practising:g,pricesOf:E,ready:O,screen:B,store:N,toDeposit:H,toMenu:W,toSend:ie,words:C}=e;function fe(c,p){N.update(c,m=>m.lang=p)}function w(c,p){const{b:m,start:$}=C(c),L=l==="live"?B("?screen=create"):void 0;return{text:p??$(l==="practice"),...p===void 0&&i&&{picture:`${i}/hello-${r(c)}.jpg`},buttons:[[{text:m.tryIt,data:"practice:on",style:"primary"}],...L?[[{text:m.openReal,webApp:L}]]:[],[{text:m.otherLang,data:"lang"}]]}}function b(c,p){return fe(c.id,p??(r(c)==="ko"?"en":"ko")),O(c)?h(c,C(c).languageSet):w(c)}function A(c){const p=N.update(c.id,q=>{q.practising=!0,q.practice??={...qi(o()),spent:[]}}),{b:m,practiceOn:$}=C(c),L=t(p,{purpose:"buy"}),R=l==="live"&&a(c)?[{text:m.practiceOff,data:"practice:off"}]:[];return{...L,text:$(p.practice.cash),buttons:[...L.buttons.slice(0,-1),[{text:m.menu,data:"menu"},...R]]}}function P(c){const p=N.update(c.id,m=>m.practising=!1);return a(p)?h(p,C(c).practiceOff):w(p)}function x(c){if(!g(c))return A(c);const p=N.update(c.id,m=>Object.assign(m.practice,Ys(m.practice,o())));return h(p,C(c).practiceToppedUp(p.practice.cash))}function h(c,p=""){const{b:m,menu:$}=C(c),L=g(c),R=B(""),q=l==="live"?B("?screen=create"):void 0,se=a(c)?{text:m.practiceOff,data:"practice:off"}:q?{text:m.openReal,webApp:q}:void 0;return{text:`${n(c,L)}${p?`${p}

`:""}${$}`,buttons:[[{text:m.buy,data:"buy"},{text:m.sell,data:"sell"}],[{text:m.balance,data:"bal"},{text:m.eye,data:"eye"}],[{text:m.alerts,data:"alerts"},{text:m.plans,data:"plans"}],L?[{text:m.add,data:"dep"},{text:m.out,data:"wd"}]:[H(c),ie(c)],[...R?[{text:m.wallet,webApp:R}]:[],{text:m.more,data:"more"}],...L&&se?[[se]]:[]]}}function S(c){const{b:p,more:m}=C(c),$=g(c);return{text:m($),buttons:[[{text:p.settings,data:"rules"},{text:p.help,data:"help"}],[{text:p.otherLang,data:"lang"},...$?[]:[{text:p.practiceOn,data:"practice:on"}]],[{text:p.myData,data:"forget"}],W(c)]}}function v(c){const p=C(c),m=c.askClaude===!0,$=u.understand?[[{text:m?p.b.claudeOff:p.b.claudeOn,data:m?"claude:off":"claude:on"}]]:[];return{text:p.help(u.understand?p.helpClaude(m):""),buttons:[[{text:p.b.questions,data:"ask"}],...$,W(c)]}}function U(c){const{asks:p,b:m,questions:$}=C(c);return{text:$,buttons:[...Dn(Ds.map(L=>({text:p[L],data:`ask:${L}`}))),[{text:m.back,data:"help"}]]}}function D(c,p){const{answers:m,b:$}=C(c),L=g(c),R=B(`?screen=records${L?"&practice=1":""}`),q=O(c)?p==="private"?[{text:$.eye,data:"eye"}]:p==="words"?y(c).flat():p==="stocks"?[{text:$.stocks,data:"pick:buy:stock"}]:p==="advice"?[{text:$.tradeList,data:"tokens"},{text:$.newAlert,data:"pick:alert"}]:p==="history"&&R?[{text:$.history,webApp:R}]:[]:[{text:$.tryIt,data:"practice:on"}];return{text:m[p],buttons:[...Dn(q),[{text:$.moreQuestions,data:"ask"},...W(c)]]}}function F(c,p){const m=C(c);return{...p,text:p.text+m.claudeAsk,buttons:[[{text:m.b.claudeNow,data:"claude:now"},{text:m.b.claudeNo,data:"claude:off"}],...p.buttons??[]],yes:"claude:now"}}const G=(c,p)=>({text:p==="off"?C(c).claudeOff:C(c).claudeOn(p==="now"),buttons:[W(c)]});function ee(c,p,m=[]){const{secret:$}=C(c),L=m.length>0;return{text:$(p,!0,L),wipe:$(p,!1,L),wipeAlso:m,buttons:[...y(c,"primary"),W(c)]}}const T=c=>({text:C(c).maybeWords,buttons:[...y(c),W(c)]});function y(c,p){const m=B("");return m?[[{text:C(c).b.wallet,webApp:m,...p&&{style:p}}]]:[]}const j=c=>({text:C(c).wasMe,buttons:[W(c)]}),_=c=>({text:C(c).notMe,buttons:y(c,"primary")});function V(c,p,m){const $=C(c),L=[{text:$.b.tradeList,data:"tokens"}],R=[[{text:$.b.help,data:"help"},{text:$.b.questions,data:"ask"}],W(c)];switch(p){case"no-token":return{text:$.noToken(m),buttons:[L]};case"not-tradable":return{text:$.notTradable(m??""),buttons:[L]};case"cash-token":return{text:$.cashToken,buttons:[L]};case"no-amount":return{text:$.noAmount,buttons:[W(c)]};case"one-at-a-time":return{text:$.oneAtATime,buttons:[W(c)]};case"only-usdt":return{text:$.onlyUsdt,buttons:[W(c)]};case"time":return{text:$.onlyTimes,buttons:[[{text:$.b.newPlan,data:"pick:plan"}]]};case"alone":return{text:$.alone,buttons:[[{text:$.b.newAlert,data:"pick:alert"},{text:$.b.newPlan,data:"pick:plan"}]]};case"word":return{text:$.noWord(m??""),buttons:[L,...R]};case"address":{const q=B("");return{text:$.noAddress(m??"",!!q),buttons:[L,...q?[[{text:$.b.out,data:"wd"}]]:[],W(c)]}}case"link":return{text:$.noLink,buttons:[L,W(c)]};case"unclear":return{text:$.unclear,buttons:R}}}async function oe(c){const p=C(c),m=g(c);if(!m&&(await Bs(6e3,u.refresh?.(c.id)),!c.syncedAt))return{text:p.balanceUnread,buttons:[[{text:p.b.again,data:"bal"}],W(c)]};const $=d(c,m),L=await E($.positions.map(de=>de.symbol)),R=$.positions.map(de=>({p:de,value:L[de.symbol]===void 0?void 0:de.amount*L[de.symbol]})).sort((de,Re)=>(Re.value??0)-(de.value??0)),q=R.reduce((de,Re)=>de+(Re.value??0),$.cash),se=({p:de,value:Re})=>Qe(de.symbol)?p.nameless(s(c,de.symbol)):p.holding(s(c,de.symbol),de.amount,Re,Re!==void 0&&de.cost>0?(Re/de.cost-1)*100:void 0),ae=[p.cashLine($.cash),...R.map(se)],$e=m?0:Math.round((o()-c.syncedAt)/6e4),ke=m?void 0:c.going?.findLast(de=>de.state==="done"&&de.paid&&de.got&&o()-de.since<Qi)?.got,Ve=ke&&(ke.symbol===ne?p.soonSold:p.soonBought(s(c,ke.symbol)));return{text:n(c,m)+p.balance(q,ae,R.some(de=>de.value===void 0),$e>2?$e:void 0,Ve),buttons:[[{text:p.b.buy,data:"buy"},{text:p.b.sell,data:"sell"}],[{text:p.b.eye,data:"eye"},...W(c)]]}}function Ae(c){const p=C(c);return g(c)?{text:n(c,!0)+p.depositPractice,buttons:[[{text:p.b.topUp,data:"practice:top",style:"primary"}],W(c)]}:{text:p.deposit(!st(c).some(m=>m.kind==="in")),buttons:[[{...H(c),text:p.b.openDeposit,style:"primary"}],W(c)]}}function ge(c){const p=C(c),m=g(c),$=B(`?screen=withdraw${m?"&practice=1":""}`);return{text:n(c,m)+(m?p.withdrawPractice:p.withdraw),buttons:[...$?[[{text:p.b.openSend,webApp:$,style:"primary"}]]:[],W(c)]}}function Te(c,p=""){const m=C(c),$=c.rules,L=!c.openly,R=(q,se)=>q===null?m.offWord:`${se}${q}%`;return{text:p+m.settings({trade:m.limit($.maxPerTrade),day:m.limit($.maxPerDay),fall:R($.stopLossPct,"−"),rise:R($.takeProfitPct,"+"),covered:L}),buttons:[[{text:m.b.perTrade,data:"rule:maxPerTrade"},{text:m.b.perDay,data:"rule:maxPerDay"}],[{text:m.b.fall,data:"rule:stopLossPct"},{text:m.b.rise,data:"rule:takeProfitPct"}],[L?{text:m.b.uncover,data:"cover:off"}:{text:m.b.cover,data:"cover:on"}],W(c)]}}function Oe(c,p){N.update(c.id,m=>m.openly=p?void 0:!0)}function Ne(c,p){const m=C(c);if(!Object.hasOwn(Ln,p))return{text:m.oldButton,buttons:[W(c)]};const $=Ln[p],L=p==="maxPerTrade"||p==="maxPerDay",R=ae=>L?String(ae):`${p==="stopLossPct"?"−":"+"}${ae}%`,q=c.rules[p],se=(ae,$e)=>({text:ae===q?`✓ ${$e}`:$e,data:`set:${p}:${ae??"off"}`});return{text:m.ruleAsk[p],buttons:[$.map(ae=>se(ae,R(ae))),[se(null,L?m.b.noLimit:m.b.off)],[{text:m.b.back,data:"rules"}]]}}function ce(c,p,m){return Sr(p,m)?(N.update(c.id,$=>{$.rules[p]=m;for(const L of[...$.positions,...$.practice?.positions??[]])p==="stopLossPct"&&(L.alerted=!1),p==="takeProfitPct"&&(L.cheered=!1)}),!0):!1}function pe(c){const{b:p,forgetAsk:m}=C(c);return{text:m,buttons:[[{text:p.forget,data:"forget:yes",style:"danger"}],[{text:p.keep,data:"menu"}]]}}function We(c){const{forgotten:p}=C(c);return{text:p(N.remove(c.id)),buttons:y(c)}}function nt(c){return a(c)?(N.update(c.id,p=>{p.hadAccount=!0,p.plans=p.plans?.filter(m=>m.practice)}),[{text:C(c).notWatching(N.dropAccount(c.id)),buttons:y(c)}]):[]}return{setLang:fe,welcome:w,changeLang:b,startPractice:A,leavePractice:P,addPretendMoney:x,menu:h,more:S,help:v,questions:U,answer:D,offerClaude:F,claudeSet:G,secretSeen:ee,maybeWords:T,wasMe:j,notMe:_,unknown:V,balance:oe,deposit:Ae,withdraw:ge,settings:Te,setCover:Oe,ruleChoices:Ne,setRule:ce,askForget:pe,forget:We,stopWatching:nt}}const Zi=2*6e4;function Ji(e,{done:t,overLimit:n},o){const{clock:s,coin:a,hasAccount:r,screen:i,sealer:l,store:d,toDeposit:u,toMenu:g,words:E}=e;function O(w,{viewKeys:b,...A},{swap:P=!1,backedUp:x=!1}={}){const{account:h,hadAccount:S}=d.meet(w),v={...A,sealedViewKeys:l.seal(JSON.stringify(b)),createdAt:s()};if(h?.payAddress===v.payAddress)return d.update(w,ee=>{h.depositAddress!==v.depositAddress&&(ee.waitingTold=void 0),ee.account={...v,createdAt:h.createdAt}}),{known:!0};if(h&&!P)return{other:h.payAddress};h&&d.dropAccount(w);const U=d.update(w,ee=>{ee.account=v,ee.practising=!1}),D=E(U),F=x?void 0:i("?screen=backup"),G=!h&&!S&&!x;return{say:[{text:h?D.accountChanged:G?D.accountOpen:D.accountHere,...G&&{quiet:!0},buttons:[...F?[[{text:D.b.words,webApp:F,style:"primary"}]]:[],[u(U),...g(U)]]}]}}function B(w,b){const A=d.user(w);return r(A)&&Va(A.account.payAddress)===b}const N=({id:w},{ago:b,...A})=>({...A,order:w,at:s()-b}),H=({side:w,symbol:b},{paid:A,got:P})=>w==="buy"?A?.symbol===ne&&P?.symbol===b:A?.symbol===b&&P?.symbol===ne;function W(w,b,A){const P=d.order(b);if(!P||P.userId!==w||P.practice||!H(P,A))return"order-closed";const x=d.user(w),h=x.going?.find(U=>U.order===b);if(h?.state==="handed"&&h.id===A.id)return;const S=U=>d.updateOrder(b,D=>D.status=U);if(P.status==="pending"&&s()-Math.min(A.ago,Zi)>P.expiresAt&&S("expired"),P.status!=="pending")return P.status==="expired"?"order-old":h&&h.state!=="failed"&&h.state!=="lost"?"order-taken":"order-closed";const v=P.side==="buy"?n(x,Number(P.sellAmount),!1):void 0;return v?(S("cancelled"),{refused:{text:E(x).noOrder+v,why:v,buttons:[[{text:E(x).b.changeLimit,data:"rules"},...e.toMenu(x)]]}}):o.hear(x,{...N(P,A),state:"handed"})?void 0:"order-taken"}function ie(w,b,A){const P=d.user(w);P.going?.find(x=>x.id===A)?.order===b&&o.drop(P,A)&&d.updateOrder(b,x=>x.status="pending")}function C(w,b,{reason:A="",arrived:P=!0,...x}){const h=d.order(b),S=d.user(w);if(!h||!S.going?.some(j=>j.id===x.id&&j.order===b))return[];const v=E(S),U=a(S,h.symbol),D=!dt(st(S)),F=N(h,x),G=o.hear(S,F);if(!G)return[];const ee=G==="handed",T=ee?{replaces:b}:{},y=[{text:v.b.balance,data:`${Fe}bal`},{text:v.b.menu,data:`${Fe}menu`}];switch(x.state){case"unknown":return[{text:v.unknownOutcome(U,h.side,P),buttons:[y],...T}];case"failed":return[{text:v.failed(U,h.side,A),buttons:[[{text:v.b.again,data:Zt(S,h),style:"primary"}],y],...T}];case"done":return[{...t(S,h.side,h.symbol,F.paid.amount,F.got.amount,{first:D,hash:x.hash,cost:h.cost}),...T}];default:return ee?[{text:v.sent(U,h.side),...T}]:[]}}function fe(w,{ago:b,...A}){const P=d.user(w);r(P)&&(A.paid||A.got)&&o.hear(P,{...A,at:s()-b})}return{isWatched:B,onAccount:O,takeOrder:W,giveBack:ie,onOrder:C,onStep:fe}}const ec=6*36e5,Bo=20,Io=20,Eo=10,tc=30*6e4;function nc(e,{cardOf:t,isOnItsWay:n,makeBuy:o},s){const{bookTag:a,clock:r,coin:i,hasAccount:l,knownZone:d,lang:u,leadsNowhere:g,moment:E,money:O,noPrice:B,o:N,practising:H,priceOf:W,pricesOf:ie,random:C,ready:fe,screen:w,store:b,tokenOf:A,toMenu:P,unpricedSince:x,words:h,zone:S}=e,v=(f,k,I,M)=>({userId:f.id,about:k,reply:I,told:()=>void b.update(f.id,M)}),U=f=>[...l(f)?[!1]:[],...H(f)?[!0]:[]],D=f=>(f.plans??[]).filter(k=>xo(k)<=r());async function F(){const f=b.users().filter(M=>!M.blocked&&fe(M)),k=[...new Set(G(f,M=>[...U(M).flatMap(z=>O(M,z).positions),...M.alerts??[],...D(M)].map(z=>z.symbol)))],I=await ie(k);return V(k),G(f.filter(M=>b.user(M.id)===M),M=>ee(M,I))}function G(f,k){return f.flatMap(I=>{try{return k(I)}catch(M){return N.onTrouble?.("The alerts and schedules of one person could not be checked",M),[]}})}function ee(f,k){const I=[],M=r(),z=(X,le,he)=>I.push(v(f,X,le,he)),K=(X,le,he,Se)=>Ue=>{const Ce=(X?Ue.practice:Ue)?.positions.find(Pe=>Pe.symbol===le);Ce&&(Ce[he==="stop"?"alerted":"cheered"]=Se)};for(const X of U(f)){const{positions:le}=O(f,X);for(const{symbol:he,line:Se}of Mr(f.rules,le,Ue=>k[Ue]))b.update(f.id,K(X,he,Se,!1));for(const he of Pr(f.rules,le,Se=>k[Se]))z(`line ${Le(X)} ${he.symbol}`,Te(f,he,X),K(X,he.symbol,he.line,!0))}for(const{alert:X,price:le}of Si(f.alerts??[],he=>k[he]))X.hit===void 0&&b.update(f.id,()=>X.hit=le),z(`alert ${X.id}`,p(f,X,le),he=>he.alerts=he.alerts?.filter(Se=>Se.id!==X.id));for(const X of D(f)){const le=`plan ${X.id}`,he=Se=>Ue=>{const Ce=Ue.plans?.find(Pe=>Pe.id===X.id);Ce&&Object.assign(Ce,$(Ue,Ce),Se&&{askedAt:M})};(X.practice?H(f):l(f))?M-xo(X)>ec?z(le,Ve(f,X),he(!1)):z(le,de(f,X,k[X.symbol]),he(!0)):b.update(f.id,he(!1))}const ue=j(oe(f),tc);return _(ue,y.get(f.id))&&z("blind",Ae(f,ue),()=>void y.set(f.id,ue)),I}let T=[];const y=new Map;b.whenLeaving(f=>y.delete(f));const j=(f,k)=>f.flatMap(I=>{const M=x(I,k);return M===void 0?[]:[{symbol:I,since:M}]}),_=(f,k=[])=>f.some(I=>!k.some(M=>M.symbol===I.symbol&&M.since===I.since));function V(f){if(N.prices.troubledSince!==void 0)return;const k=j(f,Hs);_(k,T)&&N.onTrouble?.(`No price for ${k.map(I=>I.symbol).join(", ")} for ten minutes`,"Alerts and stop lines for that wait."),T=k}function oe(f){const k=f.rules.stopLossPct!==null||f.rules.takeProfitPct!==null,I=U(f).flatMap(M=>O(f,M).positions.filter(z=>z.cost>0));return[...new Set([...f.alerts??[],...k?I:[]].map(M=>M.symbol))]}function Ae(f,k){const I=h(f),M=Math.max(...k.map(z=>z.since));return{text:I.blind(k.map(z=>i(f,z.symbol)),E(f,M)),buttons:[[{text:I.b.alerts,data:"alerts"}],P(f)]}}function ge(){const f=b.users().filter(k=>!k.blocked&&k.waitForCrowd&&l(k));return G(f,k=>{const I=s(k);return I?[v(k,"crowd",I.reply,I.told)]:[]})}function Te(f,k,I){const M=h(f),z=i(f,k.symbol),K=k.line==="stop"?f.rules.stopLossPct:f.rules.takeProfitPct,ue=(le,he)=>{const Se=w(`?sell=${encodeURIComponent(k.symbol)}&share=${he}${I?"&practice=1":""}`);return Se?{text:le,webApp:Se}:{text:le,data:`sell:f:${k.symbol}:${he}:${Le(I)}`}},X=a(f,I)+(k.line==="stop"?M.stop:M.profit)(z,k.changePct,k.cost,k.value,K);return A(k.symbol)?{text:X,buttons:[[ue(M.b.sellAll,100),ue(M.b.sellHalf,50)],[{text:M.b.keep,data:`keep:${k.symbol}`}]]}:{text:X+M.untraded,buttons:[P(f)]}}function Oe(f){const k=h(f),I=f.alerts??[],{stopLossPct:M,takeProfitPct:z}=f.rules;return{text:k.alerts(I.map(K=>k.alertLine(i(f,K.symbol),K.when,K.price)),M,z),buttons:[...Dn(I.map(K=>({text:`✕ ${k.alertShort(i(f,K.symbol),K.when,K.price)}`,data:`alert:del:${K.id}`}))),[{text:k.b.newAlert,data:"pick:alert"}],...M===null&&z===null?[]:[[{text:k.b.lines,data:"rules"}]],P(f)]}}async function Ne(f,k){const I=h(f),M=await W(k.symbol),z=i(f,k.symbol);if(M===void 0)return{text:B(f,k.symbol),buttons:[[{text:I.b.again,data:`alert:c:${k.symbol}`}],P(f)]};const K=ue=>({text:`${ue>0?"+":"−"}${Math.abs(ue)}%`,data:`alert:p:${k.symbol}:${ue}`});return{text:I.pickAlertLine(z,M),buttons:[[-20,-10,-5].map(K),[5,10,20].map(K),[{text:I.b.back,data:"pick:alert"}]],asks:{purpose:"alert",token:k}}}function ce({price:f,pct:k,when:I,move:M},z){const K=I==="below"?-1:1;return f===void 0?z*(1+K*k/100):M&&(f<z/2||K>0&&f<=z)?z+K*f:f}const pe=(f,k)=>f>k*Io||f<k/Io;async function We(f,k,I=!1,M=h(f).alertHead){const z=h(f),{token:K}=k,ue=i(f,K.symbol);if((f.alerts??[]).length>=Bo)return{text:z.tooManyAlerts(Bo),buttons:[[{text:z.b.alerts,data:"alerts"}]]};const X=await W(K.symbol);if(X===void 0)return{text:B(f,K.symbol),buttons:[[{text:z.b.again,data:`alert:c:${K.symbol}`}],P(f)]};const le=ce(k,X);if(!(le>0))return{text:z.noAmount,buttons:[P(f)]};const he=k.when??(le>=X?"above":"below");if(he==="above"?X>=le:X<=le)return{text:z.alertPassed(ue,X),buttons:c(f,K.symbol)};if(!I&&pe(le,X))return{text:z.alertFar(ue,le,X),buttons:[[{text:z.b.yes,data:`alert:x:${K.symbol}:${le}`,style:"primary"},{text:z.b.no,data:`alert:c:${K.symbol}`}]],yes:`alert:x:${K.symbol}:${le}`};const Se=(Pe,Me,Ta=1e-9)=>Math.abs(Pe/Me-1)<Ta,Ue=f.alerts?.find(Pe=>Pe.symbol===K.symbol&&Pe.when===he&&(Se(Pe.price,le)||Se(Pe.from,X,.005)&&Se(Pe.price,ce(k,Pe.from)))),Ce=Ue??{id:yo(),symbol:K.symbol,when:he,price:le,from:X};return Ue||b.update(f.id,Pe=>Pe.alerts=[...Pe.alerts??[],Ce]),{text:M+z.alertSet(z.alertLine(ue,he,Ce.price),X,(Ce.price/X-1)*100)+(k.odd?z.oddWords(k.odd):""),buttons:[[{text:z.b.alerts,data:"alerts"},{text:z.b.menu,data:"menu"}]]}}async function nt(f,k){const I=await W(k.token.symbol);if(k.side==="buy"&&I!==void 0&&k.price!==void 0&&!k.when&&pe(k.price,I))return{guess:{kind:"buy",token:k.token,spend:String(k.price)}};const M=await We(f,k,!1,"");return{...M,text:`${h(f).notAlone}

${M.text}`}}function c(f,k){const{b:I}=h(f);if(!A(k))return[P(f)];const M=[f,f.practice].some(z=>z?.positions.some(K=>K.symbol===k));return[[{text:I.buy,data:`buy:c:${k}`},...M?[{text:I.sell,data:`sell:c:${k}`}]:[]]]}function p(f,k,I){const M=h(f);return{text:M.alertHit(i(f,k.symbol),k.price,I,(I/k.from-1)*100)+(A(k.symbol)?"":M.untraded),buttons:c(f,k.symbol)}}function m(f,k){b.update(f.id,I=>{I.alerts=I.alerts?.filter(M=>M.id!==k),I.plans=I.plans?.filter(M=>M.id!==k)})}const $=(f,k)=>({nextAt:Rs(k,S(f),r()),late:Math.floor(C()*$i)});function L(f){const k=h(f),I=f.plans??[];return{text:k.plans(I.map(M=>`${k.planLine(i(f,M.symbol),M.amount,k.when(M))}${M.practice?" 🧪":""}`)),buttons:[...I.map(M=>[{text:`✕ ${k.planShort(i(f,M.symbol),M.amount,M)}`,data:`plan:del:${M.id}`}]),[{text:k.b.newPlan,data:"pick:plan"}],P(f)]}}function R(f,k,I,M,z){return I?M?$e(f,k,Number(I),M,z):ae(f,k,I,z):q(f,k,M,z)}function q(f,k,I,M){const z=h(f),K=En.filter(ue=>ue<=(f.rules.maxPerTrade??1/0));return{text:a(f,M)+z.pickPlanAmount(i(f,k.symbol)),buttons:[K.map(ue=>({text:`${ue} ${ne}`,data:ut(k.symbol,ue,I,Le(M))})),[{text:z.b.back,data:"pick:plan"}]],asks:{purpose:"plan",token:k,...I&&{time:I}}}}function se(f,k){const I=new Date(`${xi(S(f),r())}T00:00:00Z`);return{every:k,hour:9,minute:0,...k==="week"?{weekday:I.getUTCDay()}:k==="month"?{monthday:Math.min(28,I.getUTCDate())}:{}}}function ae(f,k,I,M){const z=h(f),K=ue=>{const X=se(f,ue),le=z.when(X);return[{text:le[0].toUpperCase()+le.slice(1),data:ut(k.symbol,I,X,Le(M))}]};return{text:a(f,M)+z.pickPlanEvery(i(f,k.symbol),Number(I)),buttons:[K("day"),K("week"),K("month"),[{text:z.b.back,data:ut(k.symbol,void 0,void 0,Le(M))}]],asks:{purpose:"plan",token:k,spend:I}}}function $e(f,k,I,M,z){const K=h(f);if(!(I>0))return{text:K.noAmount,buttons:[P(f)]};const{every:ue,hour:X,minute:le,weekday:he,monthday:Se}=M,Ue=(f.plans??[]).find(Me=>Me.symbol===k.symbol&&Me.amount===I&&Me.every===ue&&Me.hour===X&&Me.minute===le&&Me.weekday===he&&Me.monthday===Se&&Me.practice===!0===z);if(Ue)return ke(f,Ue);if((f.plans??[]).length>=Eo)return{text:K.tooManyPlans(Eo),buttons:[[{text:K.b.plans,data:"plans"}]]};const{maxPerTrade:Ce}=f.rules;if(Ce!==null&&I>Ce){const Me=rn(Ce,!1,!0);return{text:a(f,z)+K.noPlan+K.overTrade(Ce,I),buttons:[...Me>=1?[[{text:K.planFor(Me),data:ut(k.symbol,Me,M,Le(z))}]]:[],[{text:K.b.changeLimit,data:"rules"},...P(f)]]}}const Pe={id:yo(),symbol:k.symbol,amount:I,every:ue,hour:X,minute:le,weekday:he,monthday:Se,...$(f,M),...z?{practice:z}:{}};return b.update(f.id,Me=>Me.plans=[...Me.plans??[],Pe]),ke(f,Pe)}function ke(f,k){const I=h(f),M=d(f);return{text:a(f,k.practice===!0)+I.planSet(I.planLine(i(f,k.symbol),k.amount,I.when(k)),E(f,k.nextAt),M&&Ur(k.nextAt,M,u(f)),M||!w("")?"":I.countInUtc),buttons:[[{text:I.b.plans,data:"plans"},{text:I.b.menu,data:"menu"}]]}}function Ve(f,k){const I=h(f);return{text:a(f,k.practice===!0)+I.planMissed(I.planLine(i(f,k.symbol),k.amount,I.when(k)),E(f,k.nextAt)),buttons:[[{text:I.b.plans,data:"plans"}]],quiet:!0}}function de(f,k,I){const M=h(f),z=k.practice===!0,K={text:M.b.stopPlan,data:`plan:del:${k.id}:x`};if(!A(k.symbol))return{text:a(f,z)+M.planUntraded(M.planLine(i(f,k.symbol),k.amount,M.when(k))),buttons:[[K]]};const ue=w(`?plan=${k.id}${z?"&practice=1":""}`);return{text:a(f,z)+M.planDue(i(f,k.symbol),k.amount,M.when(k),I),buttons:[[ue?{text:M.b.approveOnPhone,webApp:ue,style:"success"}:{text:M.b.buyNow,data:`plan:go:${k.id}`,style:"success"}],[{text:M.b.skip,data:`plan:skip:${k.id}`},K]]}}async function Re(f,k){const I=h(f),M=f.plans?.find(X=>X.id===k),z=A(M?.symbol);if(!M||!z||!(M.practice?f.practice:l(f)))return{reply:g(f,M?.symbol)};const K=M.order===void 0?void 0:b.order(M.order);if(K&&K.createdAt>=(M.askedAt??0)){if(K.status==="pending"&&r()<=K.expiresAt)return{order:K,reply:t(f,K)};if(n(K))return{reply:{text:I.planGoing,buttons:[P(f)]}};const X={text:I.b.onceMore,data:`buy:a:${M.symbol}:${M.amount}:${Le(M.practice===!0)}`};if(K.status==="filled")return{reply:{text:a(f,M.practice===!0)+I.planDone(E(f,K.createdAt)),buttons:[[X],P(f)]}}}const ue=await o(f,z,M.amount,M.practice===!0);return ue.order&&b.update(f.id,()=>M.order=ue.order.id),ue}const lt=new Map;function Ut(f,k=""){const I=`${f.id}:${k}`,M=lt.get(I)??Re(f,k).finally(()=>lt.delete(I));return lt.set(I,M),M}return{tick:F,moments:ge,alerts:Oe,pickAlertLine:Ne,setAlert:We,instead:nt,drop:m,plans:L,planNext:R,offerPlan:Ut}}const $n=10*6e4,Oo=864e5,oc=10;function sc(e){const{words:t,known:n}=vt(e);return e.length<=300&&!/\S{31}/.test(e)&&n<t*.8}class ac{desk;choose;menus;orders;look;standing;phone;chain;asked;pieces;unread;helper;constructor(t){this.desk=Fi(t),this.helper={one:new No(15,Oo,this.desk.clock),all:new No(500,Oo,this.desk.clock)},this.asked=new kn($n,this.desk.clock),this.pieces=new kn($n,this.desk.clock),this.unread=new kn($n,this.desk.clock),t.store.whenLeaving(o=>[this.asked,this.pieces,this.unread].forEach(s=>s.drop(o))),this.choose=zi(this.desk),this.menus=Xi(this.desk,this.choose),this.look=Vi(this.desk),this.orders=Yi(this.desk,this.look.ahead),this.standing=nc(this.desk,this.orders,this.look.betterMoment);const n=Ci(this.desk);this.phone=Ji(this.desk,this.orders,n),this.chain=Ui(this.desk,this.orders,n)}hasAccount=t=>this.desk.hasAccount(t);practising=t=>this.desk.practising(t);see(t,n,o=""){const s=this.desk.store.meet(t);(!s.lang||s.blocked)&&this.desk.store.update(t,a=>{a.lang??=lr(n),a.blocked=void 0}),this.setZone(t,o)}setZone(t,n){const o=this.desk.store.user(t);n.length>60||o.tz===n||!vi(n)||this.desk.store.update(t,s=>{s.tz=n;const a=this.desk.clock();for(const r of s.plans??[])r.nextAt>a&&(r.nextAt=Rs(r,n,a))})}setLang(t,n){this.menus.setLang(t,n)}async onStart(t,n=""){const o=this.desk.store.meet(t);return this.asking(o,[n==="practice"&&!this.desk.practising(o)?this.menus.startPractice(o):this.home(o)])}async onText(t,n,o=0){const s=this.desk.store.meet(t),a=Rr(n);if(a)return this.asking(s,[this.menus.secretSeen(s,a)]);const r=this.read(n,this.open(s).question),i=this.inPieces(s.id,n,r,o);return i?this.asking(s,[this.menus.secretSeen(s,"words",i)]):this.asking(s,await this.askHelper(s,n,r)??await this.answer(s,n,r))}read=(t,n)=>ki(this.desk.chain,t,n,o=>this.desk.o.prices.coinAt?.(o));inPieces(t,n,o,s){const{words:a,known:r}=vt(n);if(r<a&&this.pieces.drop(t),r<a||a===0)return;const i=o.kind==="unknown",l=this.pieces.of(t)??{words:0,messages:[]},d=l.words+(i?a:0),u=i&&d>=oc;return this.pieces.note(t,{words:d,messages:u?[]:[...l.messages,s]}),u?l.messages:void 0}home=t=>this.desk.ready(t)?this.menus.menu(t):this.menus.welcome(t);asking(t,n){const{asks:o,yes:s}=n.at(-1)??{};return o||s?this.asked.note(t.id,{question:o,yes:s,practice:this.desk.practising(t)}):this.asked.drop(t.id),n}open(t){const n=this.asked.of(t.id);return n?.practice===this.desk.practising(t)?n:{}}async askHelper(t,n,o){const{understand:s}=this.desk.o;if(!Ws(o)||!s||t.askClaude===!1||!this.desk.ready(t)||!sc(n))return;if(!t.askClaude)return this.unread.note(t.id,n),[this.menus.offerClaude(t,(await this.answer(t,n,o))[0])];if(!this.helper.one.take(t.id)||!this.helper.all.take("all"))return;const a=await s(n).catch(()=>null);if(a?.kind==="buy"||a?.kind==="sell")return[this.choose.confirm(t,a,[],!0)];const r=this.desk.words(t);return(await this.answer(t,n,a??o)).map(i=>({...i,text:i.text+(a?r.readByClaude:r.claudeToo)}))}async setClaude(t,n){const o=n==="now"?this.unread.of(t.id):void 0;if(this.unread.drop(t.id),this.desk.store.update(t.id,a=>a.askClaude=n!=="off"),!o)return this.menus.claudeSet(t,n);const s=this.read(o);return(await this.askHelper(t,o,s)??await this.answer(t,o,s))[0]}async answer(t,n,o){const s=this.desk.words(t);switch(o.kind){case"menu":return[this.home(t)];case"thanks":return[{text:s.thanks}];case"help":return[this.menus.help(t)];case"questions":return[this.menus.questions(t)];case"about":{const{question:a,yes:r}=this.open(t);return[{...this.menus.answer(t,o.topic),asks:a,yes:r}]}case"yes":{const{question:a,yes:r}=this.open(t);return[r?await this.press(t,r):a?await this.next(t,a):this.orders.typedYes(t)]}case"tokens":return[this.choose.list(t)];case"practice":return[this.menus.startPractice(t)];case"forget":return[this.menus.askForget(t)];case"language":return[this.menus.changeLang(t,/한국|한글|korean/i.test(n)?"ko":/english|영어/i.test(n)?"en":void 0)];case"unknown":{const{words:a,known:r}=vt(n);if(o.reason==="unclear"&&a>=3&&r===a)return[this.menus.maybeWords(t)];break}}if(!this.desk.ready(t))return[this.menus.welcome(t,s.noAccount)];switch(o.kind){case"buy":case"sell":case"plan":return[await this.next(t,{...o,purpose:o.kind})];case"pick":return[await this.next(t,o)];case"unsure":return[this.choose.confirm(t,o.guess,o.odd)];case"coin":return[await this.choose.about(t,o.token)];case"alert":return[await this.standing.setAlert(t,o)];case"when":{const a=await this.standing.instead(t,o);return["guess"in a?this.choose.confirm(t,a.guess,o.odd??[]):a]}case"cancel":return this.orders.cancelOpen(t,o.token?.symbol);case"leave":return[this.desk.practising(t)&&this.desk.mode==="live"?this.menus.leavePractice(t):this.menus.menu(t)];case"balance":return[await this.menus.balance(t)];case"eye":return[this.look.eye(t)];case"deposit":return[this.menus.deposit(t)];case"withdraw":return[this.menus.withdraw(t)];case"rules":return[this.menus.settings(t)];case"alerts":return[this.standing.alerts(t)];case"plans":return[this.standing.plans(t)];case"unknown":return[this.menus.unknown(t,o.reason,o.word)]}}async next(t,n,o=this.desk.practising(t)){const{purpose:s,token:a,spend:r,fraction:i}=n;switch(s){case"buy":return a?r?(await this.orders.makeBuy(t,a,Number(r),o)).reply:this.choose.pickAmount(t,a):this.choose.pickCoin(t,{...n,purpose:s});case"sell":{const l=this.desk.money(t,o).positions,d=a??(i&&l.length===1?this.desk.tokenOf(l[0].symbol):void 0);return d?i?(await this.orders.makeSell(t,d,i,o)).reply:this.choose.pickShare(t,d):this.choose.pickHolding(t,i)}case"alert":return a?this.standing.pickAlertLine(t,a):this.choose.pickCoin(t,{...n,purpose:s});case"plan":return a?this.standing.planNext(t,a,r,n.time,o):this.choose.pickCoin(t,{...n,purpose:s})}}async onButton(t,n){const o=this.desk.store.meet(t),s=n.startsWith(Fe),a=await this.press(o,s?n.slice(Fe.length):n);return this.asking(o,[{...a,...!s&&{edit:!0}}])}async press(t,n){const o=this.desk.words(t),[s,a,r,i,l,d]=n.split(":");switch(s){case"menu":return this.desk.ready(t)?this.menus.menu(t):this.menus.welcome(t);case"lang":return this.menus.changeLang(t,a==="ko"||a==="en"?a:void 0);case"practice":return a==="off"?this.menus.leavePractice(t):a==="top"?this.menus.addPretendMoney(t):this.menus.startPractice(t);case"help":return this.menus.help(t);case"ask":return Yr(a)?this.menus.answer(t,a):this.menus.questions(t);case"tokens":return this.choose.list(t);case"forget":return a==="yes"?this.menus.forget(t):this.menus.askForget(t);case"claude":if(this.desk.o.understand)return this.setClaude(t,a);break;case"wasme":return this.menus.wasMe(t);case"notme":return this.menus.notMe(t)}if(!this.desk.ready(t))return this.menus.welcome(t,o.noAccount);const u=this.desk.tokenOf(r),g=Number(i)>0?i:void 0,E=O=>O==="p"&&t.practice?!0:O==="r"&&this.desk.hasAccount(t)?!1:void 0;switch(s){case"more":return this.menus.more(t);case"bal":return this.menus.balance(t);case"eye":return this.look.eye(t);case"wait":return this.waitForCrowd(t.id,a);case"unwait":return this.look.stopWaiting(t);case"search":return this.look.searched(t);case"dep":return this.menus.deposit(t);case"wd":return this.menus.withdraw(t);case"pick":if(a==="buy"||a==="alert"||a==="plan")return this.choose.pickCoin(t,{purpose:a,shelf:r,spend:g,time:Po(l)});break;case"buy":{const O=E(l);if(!a||a==="c"&&u)return this.next(t,{purpose:"buy",token:u});if(a==="a"&&u&&g&&O!==void 0)return this.next(t,{purpose:"buy",token:u,spend:g},O);break}case"sell":{const O=E(l);if(!a||a==="c"&&u)return this.next(t,{purpose:"sell",token:u});if(a==="f"&&u&&Number(g)<=100&&O!==void 0)return this.next(t,{purpose:"sell",token:u,fraction:Number(g)/100},O);break}case"drop":return{text:o.cancelled,buttons:[[{text:o.b.menu,data:"menu"}]]};case"keep":{const O=this.desk.tokenOf(a);if(O)return{text:o.kept(this.desk.coin(t,O.symbol)),buttons:[this.desk.toMenu(t)]};break}case"alerts":return this.standing.alerts(t);case"alert":if(a==="c"&&u)return this.next(t,{purpose:"alert",token:u});if(a==="p"&&u&&Number(i))return this.standing.setAlert(t,{token:u,pct:Math.abs(Number(i)),when:Number(i)>0?"above":"below"});if(a==="x"&&u&&g)return this.standing.setAlert(t,{token:u,price:Number(g)},!0);if(a==="del")return this.standing.drop(t,r),this.standing.alerts(t);break;case"plans":return this.standing.plans(t);case"plan":if(a==="s"&&u){const O=E(d);if(O!==void 0)return this.next(t,{purpose:"plan",token:u,spend:g,time:Po(l)},O)}if(a==="go")return(await this.standing.offerPlan(t,r)).reply;if(a==="skip")return{text:o.planSkipped,buttons:[this.desk.toMenu(t)]};if(a==="del")return this.standing.drop(t,r),i?{text:o.planStopped,buttons:[this.desk.toMenu(t)]}:this.standing.plans(t);break;case"rules":return this.menus.settings(t);case"rule":return this.menus.ruleChoices(t,a);case"set":if(this.menus.setRule(t,a,r==="off"?null:Number(r)))return this.menus.settings(t,o.ruleSet);break;case"cover":return this.menus.setCover(t,a!=="off"),this.menus.settings(t,o.ruleSet);case"ok":return(await this.orders.approvePractice(t.id,a)).reply;case"no":return this.orders.cancel(t,a);case"less":return(await this.orders.sellLess(t,a)).reply}return this.desk.leadsNowhere(t,r)}practice(t,n){const o=this.desk.store.user(t);n==="off"?this.menus.leavePractice(o):n==="top"?this.menus.addPretendMoney(o):this.menus.startPractice(o)}async offer(t,n){const o=this.desk.store.user(t);return(n.practice===!0?!o.practice:!this.desk.hasAccount(o))?{reply:{text:this.desk.words(o).noAccount}}:n.plan?this.standing.offerPlan(o,n.plan):n.less?this.orders.sellLess(o,n.less):this.orders.offerSale(o,n)}waitForCrowd(t,n){const o=this.desk.store.user(t);return n&&this.orders.cancel(o,n),this.look.waitForCrowd(o)}stopWatching=t=>this.menus.stopWatching(this.desk.store.user(t));dropPlanned=(t,n)=>this.standing.drop(this.desk.store.user(t),n);setRule=(t,n,o)=>this.menus.setRule(this.desk.store.user(t),n,o);setCover=(t,n)=>this.menus.setCover(this.desk.store.user(t),n);openOrder=(t,n)=>this.orders.openOrder(t,n);approvePractice=(t,n)=>this.orders.approvePractice(t,n);overLimit(t,n,o){const s=this.desk.store.user(t);return o?s.practice&&this.orders.overLimit(s,n,!0):this.orders.overLimit(s,n,!1)}practiceTrade=(t,n,o,s)=>this.orders.practiceTrade(t,n,o,s);practiceSend=(t,n,o,s)=>this.orders.practiceSend(t,n,o,s);onAccount=(t,n,o)=>this.phone.onAccount(t,n,o);isWatched=(t,n)=>this.phone.isWatched(t,n);takeOrder=(t,n,o)=>this.phone.takeOrder(t,n,o);giveBack=(t,n,o)=>this.phone.giveBack(t,n,o);onOrder=(t,n,o)=>this.phone.onOrder(t,n,o);onStep=(t,n)=>this.phone.onStep(t,n);search=t=>this.look.search(this.desk.store.user(t));coins=()=>za(this.desk.chain);marks=()=>this.desk.o.crowd?.marks??[];onBalances=(t,n,o)=>this.chain.onBalances(t,n,o);onDepositWaiting=(t,n)=>this.chain.onDepositWaiting(t,n);lacks=(t,n)=>this.chain.lacks(t,n);tick=()=>this.standing.tick();moments=()=>this.standing.moments();totals(){const t=this.desk.store.users();return{accounts:t.filter(this.desk.hasAccount).length,trades:this.desk.store.counted("trades"),practising:t.filter(n=>n.practice).length,practiceTrades:this.desk.store.counted("practiceTrades")}}}const vn=5*6e4,Co=e=>Number.isFinite(e)?e:void 0,Lo=1.5,Do=(e,t)=>e>t*Lo||t>e*Lo;class rc{constructor(t,n=(a,r)=>fetch(a,r),o=2e4,s=Date.now){this.chain=t,this.fetchFn=n,this.maxAgeMs=o,this.now=s}cache=new Map;doubted=new Map;readAt=-1/0;troubledSince;gaps=new Map;pools=new Map;reading;async prices(t){return Object.fromEntries(Object.entries(await this.market(t)).map(([n,o])=>[n,o.price]))}noneSince(t){return this.gaps.get(t)}coinAt(t){const n=t.toLowerCase();return[...this.pools].find(([,o])=>o.has(n))?.[0]}age(t){return Math.abs(this.now()-t)}async market(t){t.length&&this.age(this.readAt)>this.maxAgeMs&&await(this.reading??=this.readAll().finally(()=>this.reading=void 0));const n={};for(const o of t){const s=this.cache.get(o);s&&this.age(s.at)<=vn&&(n[o]={price:s.price,day:s.day,hour:s.hour})}return n}async readAll(){const t=Array.from({length:Math.ceil(this.chain.tokens.length/30)},(s,a)=>this.chain.tokens.slice(a*30,a*30+30)),n=await Promise.all(t.map(s=>this.read(s).catch(()=>{}))),o=this.now();n.every(s=>s!==void 0)&&n.some(Boolean)?(this.readAt=o,this.troubledSince=void 0):this.troubledSince??=o;for(const{symbol:s}of this.chain.tokens){const a=this.cache.get(s)?.at;a!==void 0&&this.age(a)<=vn?this.gaps.delete(s):this.gaps.has(s)||this.gaps.set(s,a??o)}}async read(t){const n=await ss(8e3,async i=>{const l=await this.fetchFn(`https://api.dexscreener.com/tokens/v1/bsc/${t.map(d=>d.address).join(",")}`,{signal:i});return l.ok?await l.json():void 0});if(!Array.isArray(n))return;const o=new Map,s=new Map(t.map(i=>[i.address.toLowerCase(),i.symbol])),a=new Map;for(const i of n){const l=String(i?.baseToken?.address).toLowerCase(),d=Number(i?.priceUsd),u=Number(i?.liquidity?.usd)||0;d>0&&d<1/0&&u>=(o.get(l)?.liquidity??0)&&o.set(l,{price:d,liquidity:u,day:Co(i?.priceChange?.h24),hour:Co(i?.priceChange?.h1)});const g=s.get(l);g&&typeof i?.pairAddress=="string"&&a.set(g,(a.get(g)??new Set).add(i.pairAddress.toLowerCase()))}for(const[i,l]of a)this.pools.set(i,l);const r=[...o].flatMap(([i,l])=>s.has(i)?[{symbol:s.get(i),m:l}]:[]);for(const{symbol:i,m:l}of r)this.believes(i,l.price)&&this.cache.set(i,{price:l.price,day:l.day,hour:l.hour,at:this.now()});return r.length}believes(t,n){const o=this.cache.get(t),s=this.doubted.get(t);return o!==void 0&&this.age(o.at)<=vn&&Do(n,o.price)&&(s===void 0||Do(n,s))?(this.doubted.set(t,n),!1):(this.doubted.delete(t),!0)}}const ic={USDT:1,USDC:1,USD1:1,USDe:1,WBNB:880,ETH:3900,XAN:.031,XAUM:4180,LINK:21.4,UNI:9.8,AAVE:265,WLFI:.19,PEPE:94e-7,FLOKI:71e-6,BABYDOGE:12e-10,CHEEMS:11e-7,$BANANA:.0062,MUBARAK:.027,TUT:.019,BROCCOLI:.024,哈基米:.0432,龙虾:.0118,币安人生:.152,QQQB:612,SPCXB:418,SPYB:688,CRCLB:121,MUB:141,TSLAB:402,NVDAB:188,SNDKB:96,MSTRB:334,GMEB:27.6,AAPLB:266,BNCB:14.2};class cc{table={...ic};set(t,n){this.table[t]=n}async prices(t){const n={};for(const o of t)this.table[o]!==void 0&&(n[o]=this.table[o]);return n}}const dc={success:"go",primary:"next",danger:"alarm",plain:""},lc=/(<blockquote(?: expandable)?>[\s\S]*?<\/blockquote>)/,uc=/(<\/?(?:b|i|tg-spoiler)>|<\/?tg-time[^>]*>|<code>[\s\S]*?<\/code>)/,Rn=e=>e.replace(/^<[^>]*>|<\/[^>]*>$/g,""),xn=(e,t)=>e.replace(/&(?!(?:amp|lt|gt|#\d+);)/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/(█+) \([^)]*\)/g,(n,o)=>on(t.hidden,o.length));function It(e,t,n){const o=s=>{if(s==="<tg-spoiler>")return`<button type="button" class="veil" aria-label="${Y(t.covered)}"><span>`;if(s==="</tg-spoiler>")return"</span></button>";if(/^<\/?tg-time/.test(s))return"";if(/^<\/?[bi]>$/.test(s))return s;if(!s.startsWith("<code>"))return xn(s,t);const a=Rn(s);return n?`<button type="button" class="say" data-say="${Y(Na(a))}">${xn(a,t)}</button>`:`<code>${xn(a,t)}</code>`};return e.split(uc).map(o).join("")}const hc=(e,t)=>`<div class="paper s draw">${e.split(`
`).map(n=>n.split(/ {2,}|: /)).map(([n,...o])=>Ze(It(n,t,!1),It(o.map(ot).join(" "),t,!1))).join("")}</div>`;function pc(e,t){const[n,...o]=e.split(`
`);return`<details class="fold"><summary><span class="t">${It(n,t,!1)}</span></summary><span class="t">${It(o.join(`
`),t,!1)}</span></details>`}const Qs=(e,t,n=!1)=>ve(e.split(lc).map(o=>{if(o.startsWith("<blockquote>"))return hc(Rn(o),t);if(o.startsWith("<blockquote"))return pc(Rn(o),t);const s=o.replace(/^\n+|\n+$/g,"");return s.trim()?`<span class="t">${It(s,t,n)}</span>`:""}).join(""));function Xs(e){const t=e.contains(document.activeElement);e.querySelectorAll(".veil").forEach((n,o)=>{const s=document.createElement("span");s.className="seen",s.append(...n.firstElementChild.childNodes),n.replaceWith(s),!(o||!t)&&(s.tabIndex=-1,s.focus({preventScroll:!0}))})}const mc={title:"AnomaEASY: everyone sees the trade, not who made it",about:"A Telegram bot that trades on BNB Chain inside AnomaPay, a private payment system. The public record shows what was traded, how much and when, never who did it. Try the real bot on this page with pretend money.",otherLang:"한국어",menu:"Menu",nav:{seen:"What others see",hidden:"How well hidden",limits:"What it cannot hide"},source:"Source code",wallet:{have:"Your wallet is in this browser.",open:"Open it"},paper:{cap:"BNB Chain public record",anyone:"Anyone can read it",time:"Time",paid:"Paid",got:"Got",trader:"Trader",hidden:"hidden",covered:"Covered. Press to see it."},eyes:{view:"View",mine:"You see",others:"Others see"},key:{mine:"Only you can spend it",naked:"What other bots show",glass:"How well hidden? It tells you"},film:{name:"The film about AnomaEASY",close:"Close",subtitles:{en:"English",ko:"Korean"}},hero:{one:"Everyone sees the trade.",two:["Not ","who"," made it."],sub:'A Telegram bot for memecoins, stock tokens and coins on BNB Chain. It trades inside <a href="https://anomapay.app/" rel="noopener" target="_blank">AnomaPay</a>, a private payment system, so your wallet address is on none of your trades.',telegram:"Open in Telegram",app:"Open the app",film:"Film",length:"2:19",bar:{telegram:'Open<span class="more"> in Telegram</span>',app:'Open<span class="more"> the app</span>',back:"Try it"},soon:"The bot is not live on Telegram yet.<br>The same bot runs in the chat on this page.",out:"This is what the public record says",outYours:"You just traded. With real money, the public record would say this",outNote:"An ordinary bot writes your wallet address where this one covers it.",found:"See what a stranger finds",example:"Example",now:"Just now",own:"Not on the public record",shut:"Strangers see nothing of this",real:"This is the bot’s real code, running inside this page."},chat:{label:"Try the bot",prices:{none:"pretend money",live:"live prices, pretend money",made:"example prices, pretend money"},madeUp:"The price source does not answer right now, so this page uses example prices.",again:"Start over",placeholder:"Type to the bot",send:"Send",typing:"The bot is typing",failed:"Something went wrong here. Please try that again.",first:["buy 10 PEPE","can you take my money?","buy 25 Tesla","alert BNB +5%"],guide:{order:"Try it: press “buy 10 PEPE”",approve:"Now press “Approve”",need:"Something has to be bought before it can fall: press “Approve”",others:"Done. Press “Others see” at the top",fall:"Now make the price fall: the bot speaks first",look:"See what a stranger finds about this"},traded:["what others see","balance"],fallen:["what others see","buy 5 BNB every day at 9","limits"],fall:(e,t)=>`Make ${e} fall ${t}%`,fell:(e,t)=>`You made ${e} fall ${t}%, on this page only`},look:{head:"Now look yourself up",sub:"Anyone can look up any address on BNB Chain: no login, no permission, and you never find out who did. Try it with yours.",label:"Your wallet address",placeholder:"Your wallet address, 0x…",go:"Look it up",told:"When you press, a public server (Alchemy’s, or another if it does not answer) gets this address and your IP address. Any other site does the same. This page keeps nothing.",odd:{words:"These look like the secret words of a wallet. Never paste them into a website. Nothing was sent, and the field is empty again.",key:"This is as long as a private key, or as the number of a transaction. Never paste a key into a website. Nothing was sent, and the field is empty again. An address is shorter: 0x and 40 characters.",nothing:"Paste an address first: 0x and 40 characters.",length:e=>`An address has 40 characters after 0x. This one has ${e}.`,name:"This page does not know names. Paste the address itself: 0x and 40 characters.",anomapay:"This is an AnomaPay address. It stands nowhere in the public record, so there is nothing to look up.",else:"This is not an address on BNB Chain. One of those is 0x and 40 characters."},example:{title:"An example",text:e=>`This is made up. ${e} and your own trade stands here.`,link:"Buy 10 PEPE in the chat"},own:{title:"Your practice trades",text:"You just made them in the chat above. With real money, this is what others would find."},found:{text:(e,t,n)=>`${[e&&`In use since ${e}.`,t&&(t==="1"?"It has sent one transaction.":t!=="0"&&`It has sent ${t} transactions.`)].filter(Boolean).join(" ")} This was read from BNB Chain just now. ${n}`.trim(),present:e=>`The server that knows the past does not answer right now. Another public one was asked instead, so this is only what lies there today. ${e}`,link:"See all of it on BscScan"},never:{title:"Nothing there yet",text:e=>`${e} has never been used on BNB Chain. Below is the example again.`},silent:{title:"No answer right now",text:e=>`No public server answers at the moment. The address can be seen by everyone all the same: ${e}. Below is the example again.`,link:"look on BscScan"},pot:{link:"No address at hand? Look up AnomaPay’s own.",title:"AnomaPay’s own address",text:(e,t)=>`The money of everybody who uses AnomaPay on BNB Chain lies at ${e}. This was read just now. ${t}`,whose:["Who owns how much now","Who made which trade"],openNote:"Everyone sees the sum, and every payment in and out.",note:"If you put money in, it lies there too, among all the rest. The public record does not say who owns which part of it."},anyone:"What anyone finds there",nowhere:"What is not written there",ordinary:"With an ordinary trading bot",here:"With AnomaEASY",in:"Money in",trades:"Trades",did:"Trades and payments",holds:"Holds now",result:"Profit or loss",worth:"Worth",into:(e="")=>e?`${e} into AnomaPay`:"Into AnomaPay",gone:e=>`${e} sent`,atLeast:e=>`At least ${e}`,more:e=>`And ${e} more`,none:"None found",ordinaryNote:"Whoever finds this address sees all of it, forever, and can copy each trade as it happens.",hereNote:"They see that money went into AnomaPay. The trades after that do not carry this address.",sameNote:"Had this been done inside AnomaPay, they would see that money went in. The trades after that would not carry this address.",copy:'Copying is automatic by now. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode’s public guide</a> builds a BNB Chain bot that repeats the purchases of any wallet you point it at.'},hide:{head:"How well hidden?<br>The bot tells you.",sub:"How well you are hidden varies. If you put money in and trade a minute later, a stranger can guess that it was you. Wait, and other users come in between, which makes it harder.",put:"You put in 100 USDT and trade",later:"later",amounts:["10 USDT","All of it"],waits:["1 minute","10 minutes","1 hour","6 hours","1 day","3 days","1 week"],wait:"How long you wait",amount:"How much you trade",ask:"Could a stranger tell that it was you?",meter:"How well hidden",dots:(e,t)=>e?e===1?"The lime one is you. The other one is a deposit or payment by another user.":`The lime one is you. The others are deposits, payments and trades by other users.${t>1?` Each dot stands for ${t} of them.`:""}`:"Hardly anybody else uses AnomaPay in that time.",find:"Which one is you?",counted:(e,t)=>`Counted on BNB Chain just now: ${e} hidden records from the last 24 hours, ${t} from the last 7 days. On average, one deposit, payment or trade leaves about two.`,older:(e,t)=>`Counted on BNB Chain on December 22, 2026: ${e} hidden records from 24 hours, ${t} from 7 days. On average, one deposit, payment or trade leaves about two.`,rule:"This is the same rule the bot uses. It is a rule of thumb and can be wrong: it counts records, not people."},steps:{head:"From Start to your first trade",sub:"Five taps to a first trade with pretend money. With real money you also write down 24 words and put in USDT.",list:[["Open an account","One tap. Nobody asks for a name or an email. The key that moves money is made on your phone and stays there."],["Put in a little USDT","Send it to your own deposit address. The bot tells you when it is there, and one tap moves it in. The first time you also need about a cent of BNB."],["Order in the chat, approve in the app","Type “buy 10 PEPE”. The app shows what it costs and what others will see. Money moves only when you press “Approve”."],["Check what others see","About a minute later the trade is done. One switch shows your account the way others see it."]],alt:["The first screen of the app, with the button that opens an account","The deposit address as a QR code and as text, with the button that copies it","The end of the approval screen: what others will see, and the button that moves the money","The account as others see it, covered with black glass, and next to it what an ordinary bot would show"]},who:{head:"The bot can look.<br>Only your phone can pay.",sub:"The bot’s server keeps view-only keys, so it can see your balance and warn you in time. The key that moves money is created on your phone and never leaves it.",cols:["What you have","What you trade","Who you are","Can spend it"],sees:"What each one sees",rows:[["You","Everything.","All of it","All of it","Only you know","Yes, by approving"],["The bot’s server","What you have and trade, and your Telegram account.","Sees it, to warn you in time","Sees it","Your Telegram account","No"],["Telegram","What the chat says, and your account.","Only what the chat says","Only what the chat says","Your Telegram account","Not from its servers"],["AnomaPay’s servers","Each trade with its amounts, your deposit address and your IP address. No name.","Can add it up from your trades","See it, to hide who did it","No name, but your deposit address and IP address","No"],["Public servers the app asks","Your IP address, and one of them your deposit address, too. Not which trades are yours.","Only what waits at your deposit address","The trade, not whose it is","Your IP address, and one of them your deposit address","No"],["Everyone else","The trades, not whose they are.","#","The trade, not whose it is","#","No"]],prove:"Do not take our word for it",proveSub:"On every change to the code, a test opens an account the way a phone does, takes everything the bot’s server has and tries to pay with it. It cannot.",proof:{test:"The test",runs:"Every run of it"},cases:{head:"What happens to bots that can pay",list:[["$3 million",'drained from 11 users of <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a>, September 2024'],["$953,000",'drained from 48 wallets of <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> users, October 2026']],end:"If a bot can send your money, so can whoever breaks into it. Both promised to pay it back."}},first:{head:"It speaks first.<br>It never trades alone.",sub:"Nobody can watch a hidden balance from outside, so apps that keep an eye on a wallet are blind here. This bot has a key that only looks. It warns you, and waits for your answer.",fall:(e,t)=>`Make ${e} fall ${t}% in the chat`,chat:"Back to the chat",note:"Three of its real messages on a locked phone, with example numbers. What tells of your coins comes covered. Tap to see it.",now:"Now",yesterday:e=>`Yesterday, ${e}`,shelf:e=>`${e} things to trade`,shelfSub:"All paid in USDT, all inside AnomaPay. Tap one to try it in the chat.",all:e=>`Show all ${e}`,memes:"Memecoins",stocks:"Stock tokens",coins:"Coins and gold"},limits:{head:"What it cannot hide",sub:"Better to hear it here than to find out later.",list:[["The trade itself","What was swapped, how much and when is in the public record. Only your address is missing."],["Money going in and out","Your deposit address and the address you send to are ordinary ones. Everyone can see them, and the amounts."],["A small crowd","AnomaPay on BNB Chain is young. # The smaller the crowd, the easier a guess. That is why the bot counts it for you."],["AnomaPay’s own servers","They do the work that hides you. So they see each trade with its amounts, and can add up what you have. They get no name, and no key that moves money."],["The bot’s server","Someone who breaks in could read your balance, but not pay with what is there. They could show you a changed app the next time you open it in Telegram, and that one could take your money."],["Telegram","It could read your orders and the bot’s answers. Its app on your phone also keeps your key, so you trust it the way you trust the phone. The app works without Telegram, too, but then nobody warns you."]],few:e=>`In the last 7 days other users made about ${e} deposits, payments and trades there.`,fewThen:e=>`In the 7 days up to December 22, 2026, other users made about ${e} deposits, payments and trades there.`},ask:{head:"Questions",bot:"Ask the bot in the chat",say:"questions",else:"Ask something else on GitHub",list:[["What is AnomaPay?",'<a href="https://anomapay.app/" rel="noopener" target="_blank">A private payment system</a> by Anoma. You put money in from an ordinary address. What you do inside is written to the public record without saying who did it.'],["AnomaPay has an app of its own. What does this bot add?",'You can trade privately in their app, too. This bot tells you before and after each trade how well you are hidden. It watches prices and your scheduled buys, and speaks first. An order is one line of chat. Anoma describes its own Telegram bot as <a href="https://anoma.net/blog/anomapay-v1-is-live" rel="noopener" target="_blank">a way to pay your Telegram contacts and to manage what you have</a>.'],["Did Anoma or Binance make this?","No. AnomaEASY is an independent, open-source project. It uses AnomaPay’s public servers and Anoma’s open-source toolkit."],["What does it cost?","The bot takes nothing. AnomaPay charges a fee for carrying out a trade. It was about 0.03 USDT when we traded for real. The price can also be a little worse than the market’s. The app shows both before you approve."],["How long does a trade take?","About a minute. That is how long AnomaPay needs to hide who did it, so this is not a tool for being first. You can close the app, and the bot tells you when it is done."],["Are the stock tokens real shares?","No. Each is a token made to follow the share price, not the share itself."],["What if I lose my phone?","Your 24 words bring everything back on a new one. Without the words nobody can do that: not the bot, and not us."],["What if the bot disappears?","Your money is in AnomaPay, not with the bot. The app works without it in any browser, and all of the code is public."],["What if AnomaPay stops?",'Then nobody can trade or take money out until it runs again, here or in any other app. In November 2026 AnomaPay <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">froze accounts for a time</a>, to protect the money in them while a fault was being repaired. Put in only what you can wait for.'],["Where does it work?","Wherever AnomaPay serves. It does not serve the United States, for example. Practice works everywhere."],["Should I use a lot of money?","No. This is new and nobody has audited it. A real deposit and a real trade have gone through, with very little money. Start like that."]]},end:{head:"Let them look.",sub:"The trade is there for everyone. Who made it is not.",unofficial:"Unofficial and open source, not made by Anoma, AnomaPay, Binance or Telegram. It takes no fee itself; AnomaPay does. For adults (18+) and personal use.",entry:"An entry to the BNB Chain Privacy Hackathon, AnomaPay track.",licence:"MIT licence",others:"Open-source licences"}},bc={title:"AnomaEASY: 거래는 보여도, 누군지는 안 보입니다",about:"거래한 사람을 가려 주는 결제 시스템 AnomaPay 안에서 거래하는 BNB Chain 텔레그램 봇입니다. 공개 기록에는 무엇을 얼마나 언제 거래했는지가 남고, 누가 했는지는 남지 않습니다. 이 페이지에서 가짜 돈으로 진짜 봇을 써 보세요.",otherLang:"English",menu:"메뉴",nav:{seen:"남이 보는 것",hidden:"얼마나 잘 숨었나",limits:"숨겨 주지 못하는 것"},source:"소스 코드",wallet:{have:"이 브라우저에 내 지갑이 있습니다.",open:"지갑 열기"},paper:{cap:"BNB Chain 공개 기록",anyone:"누구나 봄",time:"시각",paid:"낸 것",got:"받은 것",trader:"거래한 사람",hidden:"가려짐",covered:"가려짐. 누르면 보입니다."},eyes:{view:"보기",mine:"내가 보는 것",others:"남이 보는 것"},key:{mine:"돈은 나만 씁니다",naked:"보통 봇은 다 보입니다",glass:"얼마나 숨었는지 말해 줍니다"},film:{name:"AnomaEASY 소개 영상",close:"닫기",subtitles:{en:"영어",ko:"한국어"}},hero:{one:"거래는 보여도,",two:["","누군지","는 안 보입니다."],sub:'BNB Chain의 밈코인, 주식 토큰, 코인을 사고파는 텔레그램 봇입니다. 거래한 사람을 가려 주는 결제 시스템 <a href="https://anomapay.app/" rel="noopener" target="_blank">AnomaPay</a> 안에서 거래해서, 어느 거래에도 내 지갑 주소가 남지 않습니다.',telegram:"텔레그램에서 열기",app:"앱 열기",film:"영상",length:"2분 19초",bar:{telegram:'<span class="more">텔레그램에서 </span>열기',app:"앱 열기",back:"써 보기"},soon:"텔레그램 봇은 아직 열지 않았습니다.<br>같은 봇이 이 페이지 채팅창에서 돌고 있습니다.",out:"공개 기록에는 이렇게 남습니다",outYours:"방금 거래하셨습니다. 진짜 돈이었다면 공개 기록에 이렇게 남습니다",outNote:"보통 봇은 여기 가려진 자리에 내 지갑 주소를 적습니다.",found:"남이 무엇을 찾는지 보기",example:"예시",now:"방금",own:"이쪽은 공개 기록에 없습니다",shut:"이쪽은 남에게 보이지 않습니다",real:"진짜 봇 코드가 이 페이지 안에서 돌고 있습니다."},chat:{label:"봇 써 보기",prices:{none:"가짜 돈",live:"진짜 가격, 가짜 돈",made:"예시 가격, 가짜 돈"},madeUp:"지금 가격을 받아 오지 못해서, 이 페이지는 예시 가격을 씁니다.",again:"처음부터",placeholder:"봇에게 보내기",send:"보내기",typing:"봇이 쓰는 중",failed:"여기서 문제가 생겼습니다. 다시 한 번 해 주세요.",first:["페페 10달러 사","내 돈 가져갈 수 있어?","테슬라 25달러 사","비앤비 5% 오르면 알려줘"],guide:{order:"써 보세요. “페페 10달러 사”를 누르세요",approve:"이제 “승인”을 누르세요",need:"먼저 사야 떨어집니다. “승인”을 누르세요",others:"끝났습니다. 맨 위 “남이 보는 것”을 누르세요",fall:"이제 가격을 떨어뜨려 보세요. 봇이 먼저 말을 겁니다",look:"남이 이 거래에서 무엇을 찾는지 보세요"},traded:["남이 보는 것","잔고"],fallen:["남이 보는 것","매일 9시 비앤비 5달러 사줘","한도"],fall:(e,t)=>`${e} ${t}% 떨어뜨려 보기`,fell:(e,t)=>`${e} 가격을 ${t}% 떨어뜨렸습니다. 이 페이지에서만 그렇습니다`},look:{head:"이제 나를 찾아보세요",sub:"BNB Chain에서는 누구나 아무 주소나 찾아볼 수 있습니다. 로그인도 허락도 필요 없고, 누가 봤는지 나는 알 수 없습니다. 내 주소로 해 보세요.",label:"내 지갑 주소",placeholder:"내 지갑 주소, 0x…",go:"찾아보기",told:"누르면 공개 서버(Alchemy, 답이 없으면 다른 곳)가 이 주소와 내 IP 주소를 받습니다. 다른 사이트도 마찬가지입니다. 이 페이지는 아무것도 저장하지 않습니다.",odd:{words:"지갑의 비밀 단어처럼 보입니다. 어떤 웹사이트에도 붙여 넣지 마세요. 아무 데도 보내지 않았고, 칸은 비웠습니다.",key:"지갑의 비밀 열쇠나 거래 번호와 길이가 같습니다. 열쇠는 어떤 웹사이트에도 붙여 넣지 마세요. 아무 데도 보내지 않았고, 칸은 비웠습니다. 주소는 더 짧습니다. 0x 뒤에 40자입니다.",nothing:"주소를 먼저 붙여 넣어 주세요. 0x 뒤에 40자입니다.",length:e=>`주소는 0x 뒤에 40자입니다. 지금은 ${e}자입니다.`,name:"이 페이지는 이름으로 찾지 못합니다. 주소를 그대로 붙여 넣어 주세요. 0x 뒤에 40자입니다.",anomapay:"AnomaPay 주소입니다. 공개 기록 어디에도 적히지 않으므로 찾을 것이 없습니다.",else:"BNB Chain 주소가 아닙니다. 주소는 0x 뒤에 40자입니다."},example:{title:"예시입니다",text:e=>`지어낸 거래입니다. ${e} 그 거래가 여기에 나옵니다.`,link:"채팅창에서 페페 10달러를 사 보세요"},own:{title:"방금 하신 연습 거래",text:"위 채팅창에서 하신 거래입니다. 진짜 돈이었다면 남이 이렇게 찾아냅니다."},found:{text:(e,t,n)=>`${[e&&`${e}부터 쓰인 주소입니다.`,t&&t!=="0"&&`이 주소가 직접 남긴 기록은 ${t}건입니다.`].filter(Boolean).join(" ")} 방금 BNB Chain에서 읽었습니다. ${n}`.trim(),present:e=>`지난 거래를 아는 서버가 지금 답하지 않아 다른 공개 서버에 물었습니다. 그래서 오늘 가진 것만 보여 드립니다. ${e}`,link:"BscScan에서 전부 보기"},never:{title:"아직 아무것도 없습니다",text:e=>`${e} 주소는 BNB Chain에서 쓰인 적이 없습니다. 아래는 다시 예시입니다.`},silent:{title:"지금은 답이 없습니다",text:e=>`공개 서버가 지금 답하지 않습니다. 그래도 이 주소는 누구나 볼 수 있습니다. ${e} 아래는 다시 예시입니다.`,link:"BscScan에서 보기"},pot:{link:"넣을 주소가 없으면 AnomaPay의 주소를 찾아보세요",title:"AnomaPay의 주소",text:(e,t)=>`BNB Chain에서 AnomaPay를 쓰는 모든 사람의 돈이 ${e} 주소에 있습니다. 방금 읽은 내용입니다. ${t}`,whose:["지금 누구 돈이 얼마인지","어느 거래를 누가 했는지"],openNote:"합계는 누구나 봅니다. 돈이 들어오고 나가는 것도 하나하나 보입니다.",note:"내가 넣은 돈도 여기에 다른 돈과 함께 있습니다. 그중 어느 만큼이 누구 것인지는 공개 기록에 적혀 있지 않습니다."},anyone:"누구나 여기서 찾아내는 것",nowhere:"여기에 적혀 있지 않은 것",ordinary:"보통 거래 봇을 썼다면",here:"AnomaEASY를 썼다면",in:"들어온 돈",trades:"거래",did:"거래와 송금",holds:"지금 가진 것",result:"손익",worth:"모두 합쳐",into:e=>e?`AnomaPay에 ${e} 넣음`:"AnomaPay에 넣음",gone:e=>`${e} 보냄`,atLeast:e=>`${e} 이상`,more:e=>`외 ${e}가지`,none:"찾은 것 없음",ordinaryNote:"이 주소를 찾은 사람은 전부를 계속 볼 수 있고, 거래할 때마다 따라 할 수 있습니다.",hereNote:"AnomaPay에 돈이 들어간 것까지는 보입니다. 그다음 거래에는 이 주소가 남지 않습니다.",sameNote:"같은 일을 AnomaPay 안에서 했다면, 돈이 들어간 것까지만 보입니다. 그다음 거래에는 이 주소가 남지 않습니다.",copy:'따라 사는 일은 이미 자동입니다. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode의 공개 안내서</a>대로 하면, 정해 둔 지갑이 사는 것을 그대로 따라 사는 BNB Chain 봇이 만들어집니다.'},hide:{head:"얼마나 잘 숨었는지도<br>봇이 말해 줍니다",sub:"얼마나 잘 숨는지는 그때그때 다릅니다. 돈을 넣고 1분 뒤에 거래하면 내가 했다는 것을 남이 짐작할 수 있습니다. 기다리면 그사이 다른 이용자들도 AnomaPay를 써서 짐작하기 어려워집니다.",put:"100 USDT를 넣고, 거래는",later:"뒤에",amounts:["10 USDT","전부"],waits:["1분","10분","1시간","6시간","하루","3일","일주일"],wait:"기다리는 시간",amount:"거래하는 금액",ask:"누가 했는지 남이 알 수 있을까요?",meter:"얼마나 잘 숨었나",dots:(e,t)=>e?e===1?"연두색이 나입니다. 다른 하나는 다른 이용자의 입금이나 송금입니다.":`연두색이 나입니다. 나머지는 다른 이용자들의 입금, 송금, 거래입니다.${t>1?` 점 하나가 ${t}건입니다.`:""}`:"그사이 AnomaPay를 쓰는 다른 이용자가 거의 없습니다.",find:"어느 것이 나일까요?",counted:(e,t)=>`방금 BNB Chain에서 센 숫자입니다. 숨은 기록이 최근 24시간에 ${e}개, 최근 7일에 ${t}개 생겼습니다. 입금, 송금, 거래 한 건에 평균 두 개쯤 생깁니다.`,older:(e,t)=>`2026년 12월 22일에 BNB Chain에서 센 숫자입니다. 숨은 기록이 24시간에 ${e}개, 7일에 ${t}개 생겼습니다. 입금, 송금, 거래 한 건에 평균 두 개쯤 생깁니다.`,rule:"봇도 같은 규칙을 씁니다. 사람 수가 아니라 기록 수를 센 어림짐작이라 틀릴 수 있습니다."},steps:{head:"시작부터 첫 거래까지",sub:"가짜 돈이면 다섯 번 눌러 첫 거래를 합니다. 진짜 돈이면 24개 단어를 적어 두고 USDT를 넣는 일이 더 있습니다.",list:[["계좌를 엽니다","한 번 누르면 됩니다. 이름도 이메일도 묻지 않습니다. 돈을 움직이는 열쇠는 내 폰에서 만들어지고 거기에만 있습니다."],["USDT를 조금 넣습니다","내 입금 주소로 보냅니다. 도착하면 봇이 알려 주고, 한 번 누르면 비공개 계좌로 옮겨집니다. 처음 한 번은 BNB도 1센트어치쯤 필요합니다."],["채팅에서 주문하고 앱에서 승인합니다","“페페 10달러 사”라고 보냅니다. 드는 돈과 남에게 보일 것이 앱에 나옵니다. 돈은 “승인”을 눌러야 움직입니다."],["남이 보는 것을 확인합니다","1분쯤 뒤 거래가 끝납니다. 스위치를 누르면 내 계좌가 남에게 보이는 모습 그대로 나옵니다."]],alt:["계좌 만들기 버튼이 있는 앱의 첫 화면","QR 코드와 글자로 나온 입금 주소. 그 아래에 복사 버튼","승인 화면의 아래쪽. 남에게 보일 것과, 돈을 움직이는 버튼","검은 유리로 가려진, 남에게 보이는 내 계좌. 그 옆은 보통 봇을 썼을 때 보이는 것"]},who:{head:"봇은 볼 수만 있습니다.<br>돈은 내 폰만 움직입니다.",sub:"봇 서버에는 보기 전용 열쇠가 있습니다. 그래서 잔고를 보고 제때 알려 줄 수 있습니다. 돈을 움직이는 열쇠는 내 폰에서 만들어지고 밖으로 나가지 않습니다.",cols:["가진 것","거래 내용","내가 누구인지","돈을 쓸 수 있나"],sees:"무엇을 보나",rows:[["나","전부 봅니다.","전부","전부","나만 압니다","예, 승인하면"],["봇 서버","잔고와 거래, 내 텔레그램 계정을 봅니다.","제때 알리려고 봅니다","봅니다","내 텔레그램 계정","아니요"],["텔레그램","채팅에 나온 것과 내 계정을 봅니다.","채팅에 나온 만큼만","채팅에 나온 만큼만","내 텔레그램 계정","서버에서는 못 씁니다"],["AnomaPay 서버","거래와 금액, 입금 주소, IP 주소를 봅니다. 이름은 모릅니다.","거래를 더하면 알 수 있습니다","누가 했는지 가리느라 봅니다","이름은 모르고, 입금 주소와 IP 주소는 압니다","아니요"],["앱이 물어보는 공개 서버","IP 주소를 보고, 그중 한 곳은 입금 주소도 봅니다. 어느 거래가 내 것인지는 모릅니다.","입금 주소에 와 있는 돈만","거래만, 누구 것인지는 모름","IP 주소, 그중 한 곳은 입금 주소도","아니요"],["그 밖의 모두","거래만 봅니다. 누가 했는지는 모릅니다.","#","거래만, 누구 것인지는 모름","#","아니요"]],prove:"말로만 믿지 마세요",proveSub:"코드를 바꿀 때마다 시험이 하나 돕니다. 폰이 하는 그대로 계좌를 열고, 봇 서버에 있는 것을 전부 꺼내 그것으로 돈을 보내 봅니다. 보낼 수 없습니다.",proof:{test:"시험 코드",runs:"지금까지의 실행 기록"},cases:{head:"돈을 보낼 수 있는 봇에 생긴 일",list:[["300만 달러",'2024년 9월, <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a> 이용자 11명에게서 빠져나감'],["95만 3천 달러",'2026년 10월, <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> 이용자의 지갑 48개에서 빠져나감']],end:"봇이 내 돈을 보낼 수 있으면, 그 봇을 해킹한 사람도 보낼 수 있습니다. 두 곳 모두 돌려주겠다고 했습니다."}},first:{head:"먼저 말을 걸지만,<br>혼자 거래하지는 않습니다",sub:"비공개 계좌는 밖에서 볼 수 없습니다. 그래서 지갑을 지켜보다 알려 주는 앱도 여기서는 소용이 없습니다. 이 봇은 보기 전용 열쇠로 지켜보다가 알려 주고, 대답을 기다립니다.",fall:(e,t)=>`채팅창에서 ${e} ${t}% 떨어뜨려 보기`,chat:"채팅창으로 돌아가기",note:"봇이 실제로 보내는 메시지 세 개를 잠긴 폰에 띄운 모습입니다. 숫자는 예시입니다. 내 코인에 대한 내용은 가려져서 오고, 누르면 보입니다.",now:"지금",yesterday:e=>`어제 ${e}`,shelf:e=>`거래할 수 있는 것 ${e}가지`,shelfSub:"모두 AnomaPay 안에서 USDT로 사고팝니다. 누르면 채팅창에서 바로 해 볼 수 있습니다.",all:e=>`${e}가지 전부 보기`,memes:"밈코인",stocks:"주식 토큰",coins:"코인과 금"},limits:{head:"숨겨 주지 못하는 것",sub:"나중에 알게 되는 것보다 여기서 듣는 편이 낫습니다.",list:[["거래 자체","무엇을 얼마나 언제 바꿨는지는 공개 기록에 남습니다. 빠지는 것은 내 주소뿐입니다."],["들어오고 나가는 돈","입금 주소와 돈을 보내는 주소는 보통 주소입니다. 주소도 금액도 누구나 볼 수 있습니다."],["아직 적은 사람 수","BNB Chain의 AnomaPay는 나온 지 얼마 안 됐습니다. # 적을수록 짐작하기 쉽습니다. 그래서 봇이 대신 세어 줍니다."],["AnomaPay 서버","나를 가려 주는 일을 하는 곳입니다. 그래서 거래를 금액까지 하나하나 보고, 가진 돈도 더해 볼 수 있습니다. 이름과 돈을 움직이는 열쇠는 받지 않습니다."],["봇 서버","누가 침입하면 잔고를 읽을 수는 있어도, 거기 있는 것으로 돈을 보낼 수는 없습니다. 하지만 다음에 텔레그램에서 앱을 열 때 가짜 앱을 보여 줄 수 있고, 그 앱은 돈을 가져갈 수 있습니다."],["텔레그램","내 주문과 봇의 대답을 볼 수 있습니다. 내 열쇠도 폰의 텔레그램 앱이 보관하니, 폰을 믿는 만큼 그 앱도 믿는 셈입니다. 앱은 텔레그램 없이도 되지만, 그러면 제때 알려 주는 봇도 없습니다."]],few:e=>`최근 7일 동안 다른 이용자들의 입금, 송금, 거래는 ${e}건쯤이었습니다.`,fewThen:e=>`2026년 12월 22일까지 7일 동안 다른 이용자들의 입금, 송금, 거래는 ${e}건쯤이었습니다.`},ask:{head:"자주 묻는 것",bot:"채팅에서 봇에게 물어보기",say:"질문",else:"다른 질문은 GitHub에 남겨 주세요",list:[["AnomaPay가 무엇인가요?",'Anoma가 만든, <a href="https://anomapay.app/" rel="noopener" target="_blank">거래한 사람을 가려 주는 결제 시스템</a>입니다. 보통 주소에서 돈을 넣습니다. 그 안에서 한 일은 공개 기록에 남지만, 누가 했는지는 적히지 않습니다.'],["AnomaPay에도 앱이 있는데, 이 봇은 무엇이 다른가요?",'거래한 사람을 가리는 것은 AnomaPay 앱에서도 됩니다. 이 봇은 거래하기 전과 뒤에 내가 얼마나 잘 숨었는지 알려 줍니다. 가격과 예약 구매를 지켜보다가 먼저 말을 겁니다. 주문은 채팅 한 줄이면 됩니다. Anoma는 자기네 텔레그램 봇을 <a href="https://anoma.net/blog/anomapay-v1-is-live" rel="noopener" target="_blank">텔레그램 연락처와 돈을 주고받고 자산을 관리하는 봇</a>으로 소개합니다.'],["Anoma나 Binance가 만든 것인가요?","아닙니다. AnomaEASY는 비공식 오픈소스 프로젝트입니다. AnomaPay의 공개 서버와 Anoma의 오픈소스 도구를 씁니다."],["비용은 얼마인가요?","봇은 아무것도 받지 않습니다. 거래를 처리하는 수수료를 AnomaPay가 받습니다. 진짜 돈으로 거래해 봤을 때 0.03 USDT쯤이었습니다. 가격이 시장보다 조금 나쁠 수도 있습니다. 둘 다 승인하기 전에 앱에 나옵니다."],["거래는 얼마나 걸리나요?","1분쯤 걸립니다. AnomaPay가 누가 했는지 가리는 데 걸리는 시간입니다. 그래서 남보다 먼저 사는 용도로는 맞지 않습니다. 앱을 닫아도 되고, 끝나면 봇이 알려 줍니다."],["주식 토큰은 진짜 주식인가요?","아닙니다. 주가를 따라가도록 만든 토큰이지, 주식 그 자체는 아닙니다."],["폰을 잃어버리면요?","24개 단어가 있으면 새 폰에서 전부 되찾습니다. 단어가 없으면 봇도, 만든 사람도 되찾아 줄 수 없습니다."],["봇이 사라지면요?","돈은 봇이 아니라 AnomaPay 안에 있습니다. 앱은 봇 없이도 아무 브라우저에서나 되고, 코드는 전부 공개되어 있습니다."],["AnomaPay가 멈추면요?",'다시 돌 때까지는 이 앱에서도 다른 앱에서도 거래하거나 돈을 뺄 수 없습니다. 2026년 11월에는 고장을 고치는 동안 돈을 지키려고 <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">한동안 계좌를 멈춘 일</a>이 있었습니다. 기다릴 수 있는 돈만 넣으세요.'],["어디서 쓸 수 있나요?","AnomaPay가 서비스하는 곳에서 됩니다. 예를 들어 미국에서는 안 됩니다. 연습은 어디서나 됩니다."],["큰돈을 넣어도 되나요?","아니요. 새로 만든 것이고 보안 감사를 받지 않았습니다. 아주 적은 돈으로 진짜 입금과 진짜 거래까지는 해 봤습니다. 그 정도로 시작하세요."]]},end:{head:"볼 테면 보라고 하세요.",sub:"거래는 누구에게나 보입니다. 누군지는 안 보입니다.",unofficial:"비공식 오픈소스입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 봇이 받는 수수료는 없고, AnomaPay 수수료는 따로 있습니다. 만 18세 이상이 개인 용도로만 쓸 수 있습니다.",entry:"BNB Chain Privacy Hackathon, AnomaPay 트랙 출품작입니다.",licence:"MIT 라이선스",others:"오픈소스 라이선스"}},J={en:mc,ko:bc},Nt=(e,t)=>{const n=Ge(e.symbol,t);return Qe(e.symbol)?`${n.name} (${n.short})`:`${e.symbol===ne?Ke(e.amount):Ct(e.amount)} ${we(n)}`},Wt=(e,t)=>e.map(n=>Nt(n,t)).join(" + "),Zs=(e,t)=>{const n=e.split(" ");return`${[...n.slice(0,-1),""].join(" ")}<span class="whole">${n.at(-1)}${xe(t,15,2.6)}</span>`},Js=e=>`<span class="whole">${an(e)}</span>`,Jn=(e,t)=>`<a href="https://bscscan.com/address/${e}" rel="noopener noreferrer" target="_blank">${Zs(t,"out")}</a>`;function Et(e){const t=J[e].look,n=`0.0621 ${we(Ge("TSLAB",e))}`;return{title:t.example.title,text:t.example.text(`<button type="button" class="linky" id="tryit">${Zs(t.example.link,"up")}</button>`),heads:[t.ordinary,t.here],rows:[{label:t.in,lines:[{text:"100 USDT"}],left:t.into("100 USDT")},{label:t.trades,lines:[{at:"18:42",text:"3 USDT → 742,500 PEPE"},{at:"09:15",text:`25 USDT → ${n}`}]},{label:t.holds,lines:["742,500 PEPE",n,"72 USDT"].map(o=>({text:o}))},{label:t.result,lines:[{text:"+4.2%"}]}],notes:[`<p>${t.ordinaryNote}</p><p class="small">${t.copy}</p>`,`<p>${t.hereNote}</p>`]}}const wt=4;function fc(e,t){const n=J[e].look,o=t.trades.length>wt?[{text:n.more(t.trades.length-wt)}]:[];return{...Et(e),title:n.own.title,text:n.own.text,rows:[{label:n.in,lines:[{text:`${Ke(t.came)} USDT`}],left:n.into(`${Ke(t.came)} USDT`)},{label:n.trades,lines:[...t.trades.slice(0,wt).map(s=>({at:s.at,text:`${Nt(s.paid,e)} → ${Nt(s.got,e)}`})),...o]},{label:n.holds,lines:t.holds.filter(s=>s.amount>0).map(s=>({text:Nt(s,e)}))},{label:n.result,lines:[{text:t.change}]}]}}const yc=()=>Intl.DateTimeFormat().resolvedOptions().timeZone,Uo=(e,t)=>Date.now()-e<300*864e5?Un(e,yc(),t):Lt(t,{year:"numeric",month:"short",day:"numeric"}).format(e);function ea(e,t,n,o){const s=l=>(l.symbol===ne&&Object.keys(t).length?1:t[l.symbol]??0)*l.amount,a=[...e.holds].sort((l,d)=>s(d)-s(l)),r=a.reduce((l,d)=>l+s(d),0),i=a.slice(0,wt).map(l=>({text:Nt(l,o)}));return a.length>wt&&i.push({text:n.more(a.length-wt)}),[{label:n.holds,lines:i.length?i:[{text:n.none}]},...r>=.01?[{label:n.worth,lines:[{text:n.atLeast(it.dollars(r))}]}]:[]]}function wc(e,t,n,o){const s=J[e].look,{past:a,sent:r}=n;if(a&&a.since===void 0&&r===0&&!n.holds.length)return ta(e,s.never.title,s.never.text(Js(t)));const i=Jn(t,s.found.link),l=a?.since===void 0?void 0:Lt(e,{year:"numeric",month:"long"}).format(a.since),d=(a?.came??[]).map(g=>({at:Uo(g.at,e),text:Wt(g.got,e)})),u=(a?.did??[]).map(g=>({at:Uo(g.at,e),text:g.got.length?`${Wt(g.paid,e)} → ${Wt(g.got,e)}`:s.gone(Wt(g.paid,e))}));return{title:an(t),text:a?s.found.text(l,r?.toLocaleString("en-US"),i):s.found.present(i),heads:[s.anyone,s.here],rows:[...a?[{label:s.in,lines:d.length?d:[{text:s.none}],left:s.into()},{label:s.did,lines:u.length?u:[{text:s.none}]}]:[],...ea(n,o,s,e)],notes:[`<p>${s.ordinaryNote}</p><p class="small">${s.copy}</p>`,`<p>${s.sameNote}</p>`]}}function gc(e,t,n,o){const s=J[e].look;return{title:s.pot.title,text:s.pot.text(Js(t),Jn(t,s.found.link)),heads:[s.anyone,s.nowhere],rows:ea(n,o,s,e),instead:s.pot.whose,notes:[`<p>${s.pot.openNote}</p>`,`<p>${s.pot.note}</p>`]}}const ta=(e,t,n)=>({...Et(e),title:t,text:n}),kc=(e,t)=>ta(e,J[e].look.silent.title,J[e].look.silent.text(Jn(t,J[e].look.silent.link)));function na(e,t){const n=r=>on(J[e].paper.hidden,r),o=r=>r.map(i=>`<span class="open">${i.at?`<small>${Y(i.at)}</small> `:""}${Y(i.text)}</span>`).join(""),s=r=>n(Math.min(15,Math.max(4,...r.map(i=>Math.round((i.text.length+(i.at?.length??0)*.8)*.56))))),a=(r,i,l,d)=>`<div class="answer ${r}"><h3>${i}</h3><div class="paper${r==="naked"?" naked":""}">${l.join("")}</div><div class="notes-of">${d}</div></div>`;return ve(a("naked",t.heads[0],t.rows.map(r=>Ze(r.label,o(r.lines))),t.notes[0])+a("hidden",t.heads[1],t.instead?.map(r=>Ze(r,n(8)))??t.rows.map(r=>Ze(r.label,r.left?`<span>${Y(r.left)}</span>`:s(r.lines))),t.notes[1]))}const oa=e=>ve(`<h3>${e.title}</h3><p>${e.text}</p>`),$c=e=>{const t=J[e].look,n=Et(e);return`
<section class="look night" id="seen">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <form class="find" id="find" role="search" autocomplete="off">
      <label class="field">${xe("search",26)}<input id="address" type="search" maxlength="600" enterkeyhint="search" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${t.placeholder}" aria-label="${t.label}" aria-describedby="oops told"></label>
      <button class="pill" id="go">${t.go}</button>
    </form>
    <p class="oops" id="oops" role="alert"></p>
    <div class="under small"><p id="told">${t.told}</p><button type="button" class="linky" id="pot">${t.pot.link}</button></div>
    <div class="whose" id="whose">${oa(n)}</div>
    <div class="answers" id="answers">${na(e,n)}</div>
  </div>
</section>`},_e=Zo(Xo),rt=(e,t)=>Ge(e,t,_e.tokens.find(n=>n.symbol===e)),sa=(e,t)=>`<div class="seg eyes" id="${t}" role="group" aria-label="${J[e].eyes.view}" data-at="0">${[J[e].eyes.mine,J[e].eyes.others].map((n,o)=>`<button type="button" data-at="${o}" aria-pressed="${o===0}">${n}</button>`).join("")}</div>`,aa=(e,t)=>{const n=J[e].hero,o=`<a class="pill${t.on?" soft":""}" href="./app/">${n.app}</a>`;return`${t.on?`<a class="pill" href="${Y(t.link)}">${n.telegram}</a>`:""}${o}<a class="pill soft film" href="${qt}AnomaEASY.mp4">${xe("play",18)}${n.film}<small>${n.length}</small></a>`},qt="./film/",vc=e=>{const t=J[e].film,n=o=>`<track kind="captions" srclang="${o}" label="${t.subtitles[o]}" src="${qt}${o}.vtt"${o===e?" default":""}>`;return`<button type="button" class="round" aria-label="${t.close}">${xe("x",22)}</button><video controls playsinline poster="${qt}poster.webp" src="${qt}AnomaEASY.mp4">${n("en")}${n("ko")}</video>`},ra={time:"18:42:07",paid:"3 USDT",got:"742,500 PEPE"},eo=(e,t)=>{const n=J[e].paper,o=[Ze(n.time,`${Y(t.time)}<small>${Y(t.note)}</small>`),Ze(n.paid,Y(t.paid)),Ze(n.got,Y(t.got)),Ze(n.trader,on(n.hidden))];return ve(`<div class="paper draw"><div class="cap"><span>${n.cap}</span><span>${n.anyone}</span></div>${o.join("")}</div>`)},xc=(e,t)=>{const n=J[e];return`
<header class="bar-top" id="bar">
  <a class="name" href="#page">${Kn(32)}<b>AnomaEASY</b></a>
  <nav id="links" popover>${["seen","hidden","limits"].map(o=>`<a href="#${o}">${n.nav[o]}</a>`).join("")}<a href="${ct}">${n.source}</a></nav>
  <button type="button" class="pill soft later" id="back">${n.hero.bar.back}${xe("up",17,2.6)}</button>
  <a class="pill later" href="${t.on?Y(t.link):"./app/"}"><span>${t.on?n.hero.bar.telegram:n.hero.bar.app}</span></a>
  <button type="button" class="lang" id="lang" lang="${e==="ko"?"en":"ko"}">${n.otherLang}</button>
  <button type="button" class="round" id="menu" popovertarget="links" aria-label="${n.menu}">${xe("menu",24)}</button>
</header>`},Ac=(e,t)=>{const n=J[e],[o,s,a]=n.hero.two,r=rt("PEPE",e).emoji;return`
<div class="hero">
  <div class="sides">
  <div class="out">
    <div class="say-it">
      <h1>${n.hero.one}<br>${o}<span class="mine secret">${s}</span>${a}</h1>
      <p class="lead">${n.hero.sub}</p>
      <div class="ways">${aa(e,t)}</div>
      ${t.on?"":`<p class="small sub note">${n.hero.soon}</p>`}
    </div>
    <div class="slot">
      <p class="told"><b id="outcap">${n.hero.out}</b><small class="small sub" id="outnote">${n.hero.outNote}</small></p>
      <div class="slips" id="slips">${eo(e,{...ra,note:n.hero.example})}</div>
    </div>
  </div>
  <div class="in" id="in">
    <div class="wall" aria-hidden="true">${Tt()}${Tt(r)}</div>
    <div class="coins" aria-hidden="true">${["TSLAB","WBNB"].map(i=>Tt(rt(i,e).emoji)).join("")}</div>
    <div class="in-top"><p class="own" id="own">${n.hero.own}</p>${sa(e,"eyes")}</div>
    <section class="chat" id="try" aria-label="${n.chat.label}">
      <div class="chat-top">${Kn(38)}<span><b>AnomaEASY</b><small id="prices">${n.chat.prices.none}</small></span><button type="button" class="round" id="again" aria-label="${n.chat.again}" title="${n.chat.again}">${xe("again",20)}</button></div>
      <div class="log" id="log" role="log" aria-live="off"><noscript><p class="m bot">The bot in this window needs JavaScript. Everything else on this page can be read without it.</p><p class="m bot" lang="ko">이 채팅창은 자바스크립트를 켜야 움직입니다.</p></noscript></div>
      <p class="guide" id="guide" aria-live="off"></p>
      <div class="chips" id="chips"></div>
      <form id="ask" autocomplete="off"><input id="line" type="text" maxlength="200" enterkeyhint="send" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${n.chat.placeholder}" aria-label="${n.chat.placeholder}"><button aria-label="${n.chat.send}">${xe("up",20,2.4)}</button></form>
    </section>
    <p class="small real">${n.hero.real}</p>
  </div>
  </div>
</div>
<ul class="key">${[["mine","who"],["naked","seen"],["glass","hidden"]].map(([i,l])=>`<li><a class="${i}" href="#${l}">${n.key[i]}${xe("down",18,2.6)}</a></li>`).join("")}</ul>`},Jt=[1,10,60,360,1440,4320,10080],ia=100,ca=[10,ia-Zn],da={day:18,week:280},Sc=(e,t)=>Math.round(e<=1440?t.day*e/1440:t.day+(t.week-t.day)*(e-1440)/8640),Tc=[["0","#7de2ff"],[".24","#c4fc50"],[".42","#ffb06a"],[".56","#3a3a40"],[".76","#c58bff"],["1","#59c8ff"]].map(([e,t])=>`<stop offset="${e}" stop-color="${t}"/>`).join("");function Pc(e,t,n){const o=Math.ceil(e/t)+1,s=Math.min(19,92/Math.sqrt(o)),a=Math.floor(o*.42),r=Array.from({length:o},(l,d)=>{const u=s*Math.sqrt(d+.5)-(o===1?s*.7:0),g=d*2.399963;return`<circle cx="${(u*Math.cos(g)).toFixed(1)}" cy="${(u*Math.sin(g)).toFixed(1)}" r="${(s*.6).toFixed(2)}"${d===a?' class="you"':""}/>`}),i=[36,67,98].map(l=>`<circle r="${l}"/>`).join("");return`<svg viewBox="-100 -100 200 200" role="img" aria-label="${Y(n)}"><linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">${Tc}</linearGradient><g class="rings">${i}</g><g class="all" stroke="url(#rim)" stroke-width="${(s*.075).toFixed(2)}">${r.join("")}</g></svg>`}function to(e,t,n,o){const s=J[e].hide,a=o??da,r=Sc(Jt[t],a),i={kind:"in",at:0,got:{symbol:ne,amount:ia}},l={kind:"trade",at:Jt[t]*6e4,paid:{symbol:ne,amount:ca[n]}},d={about:"trade",unsure:[],...vs([i,l],l,()=>r)},u=cn[e].eye,g=N=>N.toLocaleString("en-US"),E=Vn(r),O=Math.max(1,Math.ceil(E/900)),B=s.dots(E,O);return{level:d.level,say:ve(`<p class="level" data-level="${d.level}">${u.level[d.level]}</p><p>${u.why(d)}</p>`),dots:ve(B),crowd:Pc(E,O,B),counted:ve((o?s.counted:s.older)(g(a.day),g(a.week))),waited:ve(s.waits[t])}}const qn=(e,t="div")=>[...new Set(e)].map(n=>`<${t}>${n}</${t}>`).join("");function la(e,t){const n=Jt.flatMap((o,s)=>ca.map((a,r)=>to(e,s,r,t)));return{verdict:qn(n.map(o=>o.say)),dots:qn(n.map(o=>o.dots))}}const jo=(e,t,n)=>`<div class="place"><div id="${e}">${t}</div><div class="room" id="${e}-room" aria-hidden="true">${n}</div></div>`,en=4,Mc=e=>{const t=J[e].hide,n=to(e,en,0),o=la(e);return`
<section class="hide" id="hidden">
  <div class="wrap split">
    <div class="ask-it">
      <h2>${t.head}</h2>
      <p class="lead">${t.sub}</p>
      <div class="panel">
        <label for="wait" class="place"><span>${t.put} <b id="waited">${n.waited}</b> ${t.later}</span><span class="room" aria-hidden="true">${qn(t.waits.map(s=>`${t.put} <b>${s}</b> ${t.later}`),"span")}</span></label>
        <input type="range" id="wait" min="0" max="${Jt.length-1}" step="1" value="${en}" aria-label="${t.wait}" aria-valuetext="${n.waited}">
        <div class="ends small sub"><span>${t.waits[0]}</span><span>${t.waits.at(-1)}</span></div>
        <div class="line-of"><span class="sub">${t.amount}</span><div class="seg" id="size" role="group" aria-label="${t.amount}" data-at="0">${t.amounts.map((s,a)=>`<button type="button" data-at="${a}" aria-pressed="${a===0}">${s}</button>`).join("")}</div></div>
        <div class="verdict"><p class="sub">${t.ask}</p>${jo("verdict",n.say,o.verdict)}<div class="how-well" aria-hidden="true"><small class="sub">${t.meter}</small><div class="meter" id="meter" data-level="${n.level}"><i></i><i></i><i></i></div></div></div>
      </div>
      <p class="small sub">${t.rule}</p>
    </div>
    <div class="crowd-side">
      ${sa(e,"crowdeyes")}
      <div class="crowd-dots" id="crowd">${n.crowd}</div>
      <div class="place tells"><p class="which">${t.find}</p><div class="sub">${jo("dots",n.dots,o.dots)}</div></div>
      <p class="small sub num" id="counted">${n.counted}</p>
    </div>
  </div>
</section>`},Nc=["open","deposit","approve","others"],Wo={width:340,height:362},Bc=e=>{const t=J[e].steps,n=(o,s)=>`<picture><source srcset="./shots/${e}-${o}-dark.webp" media="(prefers-color-scheme: dark)"><img src="./shots/${e}-${o}.webp" width="${Wo.width}" height="${Wo.height}" loading="lazy" decoding="async" alt="${Y(s)}"></picture>`;return`
<section class="steps" id="how">
  <div class="wrap"><div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div></div>
  <ol class="pieces wrap">${t.list.map(([o,s],a)=>`<li><div><h3><i>${a+1}</i>${o}</h3><p>${s}</p></div>${n(Nc[a],t.alt[a])}</li>`).join("")}</ol>
</section>`},Ic=e=>{const t=J[e].who,n=on(J[e].paper.hidden,7),o=a=>a==="#"?n:a,s=(a,r)=>`<a href="${ct}/${a}" rel="noopener" target="_blank">${r}${xe("out",15,2.6)}</a>`;return`
<section class="who" id="who">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <table><thead><tr><td><small>${t.sees}</small></td>${t.cols.map(a=>`<th scope="col">${a}</th>`).join("")}</tr></thead>
    <tbody>${t.rows.map(([a,r,...i],l)=>`<tr><th scope="row">${a}<small>${r}</small><small class="spend">${t.cols[3]}: <b>${i[3]}</b></small></th>${i.map((d,u)=>`<td>${l===0&&u===3?`<b class="mine">${d}</b>`:o(d)}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <div class="cards">
      <div class="proof"><h3>${t.prove}</h3><p>${t.proveSub}</p><p>${s("blob/HEAD/scripts/prove-server.ts",t.proof.test)}${s("actions/workflows/checks.yml",t.proof.runs)}</p></div>
      <div class="cases"><h3>${t.cases.head}</h3><dl>${t.cases.list.map(([a,r])=>`<div><dt>${a}</dt><dd>${r}</dd></div>`).join("")}</dl><p>${t.cases.end}</p></div>
    </div>
  </div>
</section>`},ua={symbol:"PEPE",pct:Ts.stopLossPct+2},ha=(e,t)=>{const n=J[e].first;return ve(t?n.fall(Y(we(rt(t.symbol,e))),t.pct):n.chat)+xe("up",18,2.6)},Ec=e=>{const t=J[e].first,n=cn[e],o=[[t.now,n.stop(rt("PEPE",e),-11.4,10,8.86,10)],[t.yesterday("14:26"),n.alertHit(rt("TSLAB",e),440,440.6,4.6)],[t.yesterday("09:14"),n.planDue(rt("WBNB",e),5,n.when({every:"day",hour:9,minute:0}),871.2)]],s=a=>a.split(/\n\n+/).slice(0,2).join(`
`);return`<div class="phone"><div>
      <p class="clock">${xe("lock",20,2.4)}<time>03:12</time></p>
      <ul class="notes">${o.map(([a,r])=>`<li><span class="who-says">${Kn(20)}AnomaEASY<time>${a}</time></span><p>${Qs(s(r),J[e].paper)}</p></li>`).join("")}</ul>
    </div></div>`},Oc=e=>{const t=J[e].first,n=r=>`<div>${r.map(i=>`<button type="button" data-coin="${Y(i.symbol)}">${Tt(i.emoji)}<span>${Y(we(i))}</span></button>`).join("")}</div>`,s=[["meme",t.memes],["stock",t.stocks],["coin",t.coins]].map(([r,i])=>({title:i,coins:Nn(_e,r,e)})),a=s.reduce((r,i)=>r+i.coins.length,0);return`
<section class="first">
  <div class="wrap split">
    <div class="says"><h2>${t.head}</h2><p class="lead">${t.sub}</p><button type="button" class="pill" id="fall">${ha(e,ua)}</button><p class="small">${t.note}</p></div>
    ${Ec(e)}
  </div>
  <div class="wrap shelf">
    <div class="two"><h3>${t.shelf(a)}</h3><p>${t.shelfSub}</p></div>
    <div class="row few">${n(Gs.map(r=>rt(r,e)))}</div>
    <details><summary>${t.all(a)}${xe("dn",20,2.6)}</summary>${s.map(r=>`<div class="row"><h4>${r.title}</h4>${n(r.coins)}</div>`).join("")}</details>
  </div>
</section>`},pa=(e,t)=>{const n=J[e].limits;return ve((t?n.few:n.fewThen)(Vn((t??da).week).toLocaleString("en-US")))},Cc=e=>{const t=J[e].limits;return`
<section class="limits" id="limits">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <dl>${t.list.map(([n,o])=>`<div><dt>${n}</dt><dd>${o.replace("#",`<span id="few">${pa(e)}</span>`)}</dd></div>`).join("")}</dl>
  </div>
</section>`},Lc=e=>{const t=J[e].ask;return`
<section class="questions">
  <div class="wrap split">
    <div><h2>${t.head}</h2>${Tt("?")}</div>
    <div>${t.list.map(([n,o],s)=>`<details${s?"":" open"}><summary>${n}${xe("plus",22)}</summary><p>${o}</p></details>`).join("")}<button type="button" class="else" id="askbot">${t.bot}${xe("up",20)}</button><a class="else" href="${ct}/issues" rel="noopener" target="_blank">${t.else}${xe("out",20)}</a></div>
  </div>
</section>`},Dc=(e,t)=>{const n=J[e];return`
<footer class="end night">
  <div class="wrap">
    <h2>${n.end.head}</h2>
    <div class="last"><div><p class="lead">${n.end.sub}</p><div class="ways">${aa(e,t)}</div></div>${eo(e,{...ra,note:""})}</div>
    <div class="fine small"><p>${n.end.unofficial} ${n.end.entry}</p><p><a href="${ct}">${n.source}</a><a href="${ct}/blob/HEAD/LICENSE">${n.end.licence}</a><a href="./licences.txt">${n.end.others}</a></p></div>
  </div>
</footer>`},Uc=(e,t)=>ve(`<a class="strip gone" id="have" href="./app/"><span>${J[e].wallet.have}</span><b>${J[e].wallet.open}${xe("chev",16,2.4)}</b></a>`+xc(e,t)+`<main>${Ac(e,t)}${$c(e)}${Mc(e)}${Oc(e)}${Ic(e)}${Cc(e)}${Bc(e)}${Lc(e)}</main>`+Dc(e,t)),Ht=new rc(_e),Be=1,An=e=>`<span class="t">${ve(Y(e))}</span>`,ma=matchMedia("(prefers-reduced-motion: reduce)");class jc{made=new cc;last=new Map;example=new Set;pushed=new Map;reached=!1;get kind(){return this.example.size?"made":this.reached||this.last.size?"live":"none"}async warm(){const t=await Ht.prices(_e.tokens.map(n=>n.symbol)).catch(()=>({}));this.reached=Object.keys(t).length>0}coinAt=t=>Ht.coinAt(t);push(t,n){this.pushed.set(t,(this.pushed.get(t)??1)*n)}get told(){return Object.fromEntries([...this.last].map(([t,n])=>[t,n*(this.pushed.get(t)??1)]))}async prices(t){const n={},o=await Promise.race([Ht.prices(t).catch(()=>n),ht(4e3).then(()=>n)]),s=await this.made.prices(t);for(const r of t)o[r]!==void 0&&!this.example.has(r)?this.last.set(r,o[r]):!this.last.has(r)&&s[r]!==void 0&&(this.example.add(r),this.last.set(r,s[r]));const{told:a}=this;return Object.fromEntries(t.filter(r=>r in a).map(r=>[r,a[r]]))}}class Wc{constructor(t,n,o,s,a){this.at=t,this.changed=s;const r=a?.used?a:void 0;a&&(a.over=r?"handed":"gone"),this.store=r?.store??new Er,this.prices=r?.prices??new jc,this.pushed=r?.pushed??!1,this.used=r!==void 0,this.looked=r?.looked??!1,this.wished=r?.wished??!1,r&&(this.line=r.line),this.engine=new ac({store:this.store,sealer:{seal:i=>i},chain:_e,prices:this.prices,mode:"practice",crowd:o}),this.engine.see(Be,n,Intl.DateTimeFormat().resolvedOptions().timeZone),this.engine.setLang(Be,n);for(const i of[t.log,t.guide,t.chips])i.replaceChildren();r&&this.use()}store;prices;engine;line=Promise.resolve();waiting=0;pushed;over;last=0;typed=[];used;warned=!1;looked;wished;next;enough;get lang(){return this.store.user(Be).lang??"en"}get book(){return this.store.user(Be).practice}get rates(){return this.prices.told}async start(){this.prices.warm().then(()=>this.tell()),this.own("/start"),await this.inTurn(()=>this.answer(async()=>[...await this.engine.onStart(Be,"practice"),...await this.anew()],!1))}async anew(){const t=[];for(const n of this.open())await this.engine.onButton(Be,`no:${n.id}`),t.push(...await this.engine.onButton(Be,Zt(this.store.user(Be),n)));return t}stop(){this.over="gone"}async say(t){const n=t.trim();if(!n)return;const o=this.own(n);await this.inTurn(()=>this.answer(async()=>{const s=await this.engine.onText(Be,n,this.typed.push(o)-1);for(const{wipe:a,wipeAlso:r=[]}of s)if(a)for(const i of[o,...r.map(l=>this.typed[l])])i.remove();return s}))}async pick(t){this.own(we(Ge(t,this.lang))),await this.inTurn(()=>this.answer(async()=>(await this.engine.onButton(Be,`buy:c:${t}`)).map(n=>({...n,edit:!1}))))}get falls(){if(!(this.pushed||this.store.user(Be).rules.stopLossPct===null))return this.canFall()??ua}async drop(){const t=this.canFall();if(t)return this.push(t);if(!this.falls)return;const n=this.wished&&this.waiting>0;if(this.wished=!0,!n&&!this.open().length)return this.say(J[this.lang].chat.first[0]);this.suggest(!1)}others(){this.looked=!0,this.suggest(!1)}async tick(){this.waiting||await this.inTurn(()=>this.look())}inTurn(t){return this.waiting++,this.line=this.line.then(()=>this.over==="gone"?void 0:t()).catch(n=>console.error(n)).finally(()=>this.waiting--)}async look(){const t=await this.engine.tick().catch(o=>(console.error(o),[]));if(this.over||!t.length)return;const n=t.map(({reply:o,told:s})=>{const{text:a,explains:r}=jr(this.store.user(Be),o.text);r&&this.store.update(Be,l=>l.coverTold=!0);const i=this.put({...o,text:a});return s(),i});this.after(!1,n)}use(){this.used=!0;for(const t of[this.at.log,this.at.guide])t.ariaLive="polite"}own(t){t!=="/start"&&this.use();const n=document.createElement("div");return n.className="m me come",n.innerHTML=An(t),this.show(this.add(n)),n}aside(t){const n=document.createElement("p");return n.className="aside come",n.innerHTML=An(t),this.add(n)}add(t){const{log:n}=this.at;for(n.append(t);n.children.length>60;)n.firstElementChild.remove();return t}show(t){const{log:n}=this.at,o=n.children.length<3,s=t.offsetHeight>n.clientHeight-80&&!t.querySelector(".go");n.scrollTo({top:o?0:s?t.offsetTop-n.offsetTop-26:n.scrollHeight,behavior:o||ma.matches?"instant":"smooth"})}swap(t,n){const o=t.contains(document.activeElement),s=n();o&&s.querySelector("button")?.focus({preventScroll:!0})}async answer(t,n=!0,o){const s=document.createElement("div");!o&&n&&(s.className="m bot typing",s.setAttribute("aria-label",J[this.lang].chat.typing),s.innerHTML="<i></i><i></i><i></i>",this.show(this.add(s)));let a=[];try{[a]=await Promise.all([t(),n?ht(o?160:420):void 0])}catch(r){console.error(r),a=[{text:J[this.lang].chat.failed}]}s.remove(),!this.over&&this.after(!0,a.map(r=>this.put({...r,text:Vo(r.text)},r.replaces?this.message(this.store.order(r.replaces)?.messageId):r.edit?o:void 0)))}message(t){return this.at.log.querySelector(`[data-id="${t}"]`)??void 0}put(t,n){const o=document.createElement("div");o.className="msg come",o.dataset.id=n?.dataset.id??String(++this.last),t.card&&this.store.updateOrder(t.card,a=>a.messageId=Number(o.dataset.id));const s=document.createElement("div");s.className="m bot",s.innerHTML=Qs(t.text,J[this.lang].paper,!0);for(const a of s.querySelectorAll(".veil"))a.onclick=()=>Xs(s);for(const a of s.querySelectorAll(".say"))a.onclick=()=>void this.say(a.dataset.say);return o.append(s),t.buttons?.length&&o.append(this.keys(t.buttons,o)),n?.isConnected?(this.swap(n,()=>(n.replaceWith(o),o)),o):this.add(o)}keys(t,n){const o=document.createElement("div");o.className="keys";for(const s of t){const a=document.createElement("div");for(const r of s){const i=document.createElement("button");i.type="button",i.className=dc[r.style??"plain"],i.innerHTML=An(r.text),i.onclick=()=>{o.dataset.pressed||(o.dataset.pressed="1",this.use(),i.classList.add("pressed"),this.inTurn(()=>this.answer(()=>this.engine.onButton(Be,r.data??"menu"),!0,n)).then(()=>{delete o.dataset.pressed,i.classList.remove("pressed")}))},a.append(i)}o.append(a)}return o}after(t,n){this.suggest(t),this.tell();const o=n.find(a=>a.isConnected&&(!a.nextElementSibling||a.nextElementSibling.matches(".aside")));if(o&&this.show(o),this.changed(),!this.wished||this.open().length)return;this.wished=!1;const s=this.canFall();s&&ht(1600).then(()=>this.push(s))}tell(){if(this.over)return;const t=J[this.lang].chat,{kind:n}=this.prices;this.at.prices.textContent=t.prices[n],!(n!=="made"||this.warned)&&(this.warned=!0,this.aside(t.madeUp))}open(){return this.store.pending(Be).filter(t=>t.expiresAt>Date.now())}step(){return this.open().length?this.wished?"need":"approve":dt(this.book?.trail??[])?this.looked?this.canFall()?"fall":"look":"others":"order"}suggest(t){const n=J[this.lang].chat,{chips:o,guide:s}=this.at,a=this.step();t&&a===this.next&&(this.enough=a),this.next=a;const r=a===this.enough?void 0:a,i=r?`<span class="t">${ve(n.guide[r])}</span>`:"";s.innerHTML=r==="look"?`<a href="#seen">${i}${xe("down",17,2.6)}</a>`:r==="approve"||r==="need"||r==="others"?i+xe("up",17,2.6):i;const l=(g,E,O="")=>{const B=document.createElement("button");return B.type="button",B.textContent=ve(g),B.className=O,B.onclick=E,B},d=g=>l(g,()=>void this.say(g)),u=this.canFall();this.swap(o,()=>{const g=(dt(this.book?.trail??[])?this.pushed?n.fallen:n.traded:n.first).map(d);return u&&g.unshift(l(n.fall(this.nameOf(u),u.pct),()=>void this.push(u),"special")),(r==="order"||r==="fall")&&g[0].classList.add("now"),o.replaceChildren(...g),o}),o.scrollLeft=0}nameOf(t){return we(Ge(t.symbol,this.lang))}canFall(){if(this.pushed)return;const t=this.store.user(Be),n=[...t.practice?.positions??[]].reverse().find(o=>!o.alerted&&o.cost>0);if(!(!n||t.rules.stopLossPct===null))return{symbol:n.symbol,pct:Math.round(t.rules.stopLossPct+2)}}push(t){return this.inTurn(async()=>{const n=this.book?.positions.find(s=>s.symbol===t.symbol),o=(await this.prices.prices([t.symbol]))[t.symbol];this.over||this.pushed||!n||o===void 0||(this.pushed=!0,this.prices.push(t.symbol,(1-t.pct/100)*n.cost/(n.amount*o)),this.after(!0,[this.aside(J[this.lang].chat.fell(this.nameOf(t),t.pct))]),await ht(700),this.over||await this.look())})}}function Fc(e){const t=ns(e),n=/^(0x[\da-f]*|[\da-f]{64})$/i.test(t)?t:e.trim();if(!n)return{is:"nothing"};if(/(^|[^\da-z])(0x)?[\da-f]{64}([^\da-z]|$)/i.test(n))return{is:"key"};const[,o]=/(?:^|[^\da-z])(0x[\da-f]{40})(?![\da-z])/i.exec(n)??[];return o?{is:"address",address:o.toLowerCase()}:n.split(/\s+/).filter(s=>/\p{L}/u.test(s)).length>=12?{is:"words"}:/^[1-9A-HJ-NP-Za-km-z]{150,200}$/.test(t)?{is:"anomapay"}:/^0x[\da-f]*$/i.test(n)?{is:"length"}:/^[\p{L}\p{N}-]+(\.[\p{L}\p{N}-]+)+$/u.test(n)?{is:"name"}:{is:"else"}}const Hn={USDT:.1,USDC:.1,USD1:.1,USDe:.1,WBNB:2e-4},Rc=60,Fo=3,Ro=e=>`0x${e.toString(16)}`;async function qc(e){for(let t=1;;t++)try{return await e()}catch(n){if(!(n instanceof Bn)||t===4)throw n;await ht(350*t)}}const Hc=e=>{const{transfers:t}=e;if(!Array.isArray(t))throw new Error("a node answered with something else");return t.filter(n=>n&&typeof n=="object")},ba=e=>Date.parse(String(e?.metadata?.blockTimestamp));function Yc(e,t){const n=String(e);if(!/^\$?([A-Za-z\d-]{1,12}|[\p{Script=Han}\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}\d]{1,12})$/u.test(n))return;const o=s=>s.replace("$","").toLowerCase();return["BNB",...t.tokens.map(s=>s.symbol)].some(s=>o(s)===o(n))?void 0:n}function zc(e,t){const n=String(e.rawContract?.address).toLowerCase(),o=typeof e.value=="number"&&e.value>0?e.value:0;if(e.category==="external"){const r=[e.from,e.to].some(i=>t.tokens.some(l=>l.symbol==="WBNB"&&l.address.toLowerCase()===String(i).toLowerCase()));return o&&!r?{symbol:"WBNB",amount:o,listed:!0}:void 0}const s=t.tokens.find(r=>r.address.toLowerCase()===n);if(s){const r=String(e.rawContract?.value);return/^0x[\da-f]{1,64}$/i.test(r)?{symbol:s.symbol,amount:es(BigInt(r),s),listed:!0}:void 0}if(!Qe(n))return;const a=o&&o<1e15?Yc(e.asset,t):void 0;return{symbol:a??n,amount:a?o:1,listed:!1}}function _c(e,t,n,o){const s=new Map;for(const[a,r]of[[e,-1],[t,1]])for(const i of a){const[l,d,u]=[String(i.hash),ba(i),zc(i,o)];if(!u||!Number.isFinite(d))continue;const g=s.get(l)??{at:d,block:Number(i.blockNum),real:n.has(l),moved:new Map};g.moved.set(u.symbol,(g.moved.get(u.symbol)??0)+r*u.amount),u.listed&&u.amount>=(Hn[u.symbol]??0)&&(g.real=!0),s.set(l,g)}return[...s.values()].flatMap(({at:a,block:r,real:i,moved:l})=>{const d=E=>[...l].map(([O,B])=>({symbol:O,amount:E*B})).filter(O=>O.amount>0&&O.amount>=(Hn[O.symbol]??0)).map(O=>Qe(O.symbol)?{...O,amount:0}:O),[u,g]=[d(-1),d(1)];return i&&(u.length||g.length)?[{at:a,block:r,paid:u,got:g}]:[]})}function fa(e,t){const n=t.tokens.map(a=>[a.address,`70a08231${Xe(e)}`]);return{questions:[{method:"eth_call",params:[{to:zt,data:as([[zt,er+Xe(e)],...n])},"latest"]},{method:"eth_getTransactionCount",params:[e,"latest"]},{method:"eth_getCode",params:[e,"latest"]}],read:([a,r,i])=>{const[l,...d]=rs(a,n.length+1).said.map(g=>BigInt(`0x${g||0}`)),u=t.tokens.map((g,E)=>({symbol:g.symbol,amount:es(d[E]+(g.symbol==="WBNB"?l:0n),g)})).filter(g=>g.amount>0);return/^0x(ef0100.*)?$/i.test(String(i))?{holds:u,sent:Number(r)}:{holds:u}}}}async function Kc(e,t,n){const o=fa(e,t),s=W=>qc(()=>Gn(Za,W,n)),a=W=>({method:"alchemy_getAssetTransfers",params:[{fromBlock:"0x0",toBlock:"latest",withMetadata:!0,excludeZeroValue:!0,order:"desc",maxCount:Ro(Rc),category:["external","erc20"],...W}]}),r=await s([...o.questions,a({fromAddress:e}),a({toAddress:e}),a({fromAddress:e,category:["external"],excludeZeroValue:!1}),a({fromAddress:e,order:"asc",maxCount:"0x1"}),a({toAddress:e,order:"asc",maxCount:"0x1"})]),[i,l,d,...u]=r.slice(o.questions.length).map(Hc),g=_c(i,l,new Set(d.map(W=>String(W.hash))),t),E=g.filter(W=>W.paid.length).slice(0,Fo),O=E.filter(W=>!W.got.length&&W.block>0),B=O.length?await s(O.flatMap(W=>[W.block-1,W.block]).map(W=>({method:"eth_getBalance",params:[e,Ro(W)]}))).catch(()=>[]):[];O.forEach((W,ie)=>{const[C,fe]=[Number(B[2*ie]),Number(B[2*ie+1])],w=(fe-C)/1e18;w>=Hn.WBNB&&W.got.push({symbol:"WBNB",amount:w})});const N=Math.min(...u.map(W=>ba(W[0])).filter(Number.isFinite)),H=({at:W,paid:ie,got:C})=>({at:W,paid:ie,got:C});return{...o.read(r),past:{...Number.isFinite(N)&&{since:N},did:E.map(H),came:g.filter(W=>!W.paid.length).slice(0,Fo).map(H)}}}async function Gc(e,t,{past:n=!0,fetchFn:o=(s,a)=>fetch(s,a)}={}){const s=e.toLowerCase(),a=n?await Kc(s,t,o).catch(()=>{}):void 0;if(a)return a;const r=fa(s,t);let i;for(const l of Xa)try{return r.read(await Gn(l,r.questions,o))}catch(d){i=d}throw i}const qo=_e.forwarderAddress.toLowerCase(),je=e=>document.getElementById(e);class Vc{constructor(t,n,o){this.prices=t,this.tryIt=n,this.drawn=o}lang="en";shown=Et;address="";asked=0;busy=!1;last;own=!1;caption="";begin(t){this.lang=t,this.caption="";const n=je("address");n.value=this.address,je("find").onsubmit=o=>{o.preventDefault(),this.search(n.value)},n.onfocus=()=>n.select(),n.oninput=()=>this.complain(""),je("pot").onclick=()=>{n.value=_e.forwarderAddress,this.search(n.value)},je("whose").onclick=o=>{o.target.closest("#tryit")&&this.tryIt()},this.asking(this.busy),this.show(this.shown,this.own)}asking(t){this.busy=t,je("go").setAttribute("aria-busy",String(t))}forget(){this.last=void 0,this.own&&this.show(Et)}traded(t,n,o){const s=(t.trail??[]).filter(l=>l.kind==="trade"&&!!l.paid&&!!l.got).reverse();if(!s.length||s[0].at===this.last&&!this.own)return;this.last=s[0].at;const a=t.given,r=t.cash+t.positions.reduce((l,d)=>l+d.amount*(n[d.symbol]??0),0),i=[...t.positions.map(({symbol:l,amount:d})=>({symbol:l,amount:d})),{symbol:ne,amount:t.cash}];this.show(l=>fc(l,{came:a,trades:s.map(d=>({...d,at:o(d.at)})),holds:i,change:ze((r/a-1)*100)}),!0)}show(t,n=!1){this.shown=t,this.own=n;const o=t(this.lang),s=oa(o);this.caption&&(je("whose").ariaLive="polite"),s!==this.caption&&(je("whose").innerHTML=this.caption=s),je("answers").innerHTML=na(this.lang,o),this.drawn()}complain(t){je("oops").textContent=ve(t),je("address").setAttribute("aria-invalid",String(!!t))}async search(t){const{odd:n}=J[this.lang].look,o=je("address"),s=Fc(t);if(s.is!=="address"){(s.is==="words"||s.is==="key")&&(o.value=""),this.complain(s.is==="length"?n.length(ns(t).length-2):n[s.is]);return}const{address:a}=s,r=++this.asked;this.complain(""),o.value=this.address=a,matchMedia("(pointer: coarse)").matches&&o.blur(),this.asking(!0);const[i,l]=await Promise.all([Gc(a,_e,{past:a!==qo}).catch(()=>{}),Promise.race([this.prices.prices(_e.tokens.map(g=>g.symbol)),ht(3e3)]).then(g=>g??{},()=>({}))]);if(r!==this.asked)return;this.asking(!1),this.show(g=>i?(a===qo?gc:wc)(g,a,i,l):kc(g,a));const{top:d,bottom:u}=je("find").getBoundingClientRect();u>0&&d<innerHeight&&je("find").scrollIntoView()}}const tn=document.documentElement,Q=e=>document.getElementById(e),Ho=document.querySelector("meta[name=bot]"),Qc={on:Ho.content==="yes",link:Ho.dataset.link},ya=new dr(_e);let ye=tn.lang==="ko"?"ko":"en",Ee,nn,Ot=en,Yn=0,no=!1;const Sn=e=>String(e).padStart(2,"0"),wa=(e,t=!1)=>{const n=new Date(e);return`${Sn(n.getHours())}:${Sn(n.getMinutes())}${t?`:${Sn(n.getSeconds())}`:""}`},Yo=e=>e?`${e.symbol===ne?Ke(e.amount):Ct(e.amount)} ${Ge(e.symbol,ye).short}`:"";function oo(e,t){e.dataset.at=t;for(const n of e.querySelectorAll("button"))n.setAttribute("aria-pressed",String(n.dataset.at===t))}function Tn(e,t){const n=Q(e);n.onclick=o=>{const s=o.target.closest("button");s&&(oo(n,s.dataset.at),t(s.dataset.at))}}function zn(e){e&&Ee.others(),oo(Q("eyes"),e?"1":"0"),Q("in").classList.toggle("shut",e),Q("own").textContent=ve(J[ye].hero[e?"shut":"own"]);for(const t of["log","guide","chips","ask"])Q(t).inert=e}function Xc(e,t=!0){const n=J[ye].hero,o=Q("slips");for(o.insertAdjacentHTML("beforeend",eo(ye,{time:wa(e.at,!0),note:t?n.now:"",paid:Yo(e.paid),got:Yo(e.got)}));o.children.length>3;)o.firstElementChild.remove();Q("outcap").textContent=ve(n.outYours),Q("outnote").innerHTML=`<a href="#seen">${ve(n.found)}${xe("down",16,2.6)}</a>`;const s=o.lastElementChild.querySelector("small");setTimeout(()=>s?.remove(),6e4)}const Zc=e=>(e.book?.trail??[]).filter(t=>t.kind==="trade");function zo(e){let t;const n=o=>{const s=Zc(Ee);for(const a of s.slice(s.indexOf(t)+1).slice(-3))Xc(a,o);t=s.at(-1)};Ee=new Wc({log:Q("log"),guide:Q("guide"),chips:Q("chips"),prices:Q("prices")},ye,ya,()=>{n(!0),Q("fall").innerHTML=ha(ye,Ee.falls),Ee.book&&_n.traded(Ee.book,Ee.rates,wa)},e),n(!1),Ee.start()}function St(){zn(!1);const e=Q("try");e.tabIndex=-1,e.focus({preventScroll:!0}),Q("in").scrollIntoView()}const _n=new Vc(Ht,()=>{St(),Ee.say(J[ye].chat.first[0])},ed);function ga(e){const t=document.createElement("dialog");t.className="cinema",t.setAttribute("aria-label",J[ye].film.name),t.innerHTML=vc(ye),t.onclick=n=>{(n.target===t||n.target.closest("button"))&&t.close()},t.onclose=()=>t.remove(),document.body.append(t),t.showModal(),e&&t.querySelector("video").play().catch(()=>{})}function Jc(){const e=Q("wait"),t=en,n=o=>{!e.isConnected||no||ma.matches||(Ot=o,e.value=String(o),Bt(),o<t&&setTimeout(n,620,o+1))};new IntersectionObserver((o,s)=>{o[0].isIntersecting&&(s.disconnect(),n(0))},{threshold:1}).observe(e)}function Pn(){no=!0,Q("verdict").setAttribute("aria-live","polite")}function Bt(){const e=to(ye,Ot,Yn,nn);Q("waited").textContent=e.waited,Q("wait").setAttribute("aria-valuetext",e.waited),Q("wait").style.setProperty("--at",String(Ot/6)),Q("verdict").innerHTML=e.say,Q("meter").dataset.level=e.level,Q("crowd").innerHTML=e.crowd,Q("dots").textContent=e.dots,Q("counted").textContent=e.counted}function ka(){for(const[e,t]of Object.entries(la(ye,nn)))Q(`${e}-room`).innerHTML=t;Q("few").textContent=pa(ye,nn)}const $a=new IntersectionObserver(e=>{for(const t of e)t.isIntersecting&&(t.target.classList.add("draw"),$a.unobserve(t.target))});function ed(){for(const e of document.querySelectorAll(".answer.hidden, .who tr:last-child"))$a.observe(e)}const td=()=>Qo.get(Ua)!==null,_o=new IntersectionObserver(([e])=>Q("bar").classList.toggle("past",!e.isIntersecting&&e.boundingClientRect.top<innerHeight/2),{rootMargin:"-56px 0px 0px"});function Ko(e,t){const n=()=>{const[o,s,a]=t?[e.scrollLeft,e.clientWidth,e.scrollWidth]:[e.scrollTop,e.clientHeight,e.scrollHeight];e.classList.toggle("before",o>2),e.classList.toggle("after",o+s<a-2)};e.onscroll=n,new ResizeObserver(n).observe(e),new MutationObserver(n).observe(e,{childList:!0,subtree:!0,attributeFilter:["open"]})}function va(){Q("have").classList.toggle("gone",!td());const e=document.querySelector("h1");document.fonts.ready.then(()=>setTimeout(()=>e.classList.add("struck"),2600)),_o.disconnect(),_o.observe(document.querySelector(".hero .ways")),Q("back").onclick=St,Ko(Q("log"),!1),Ko(Q("chips"),!0);const t=Q("links");Q("menu").onclick=()=>t.style.setProperty("--y",`${Q("menu").getBoundingClientRect().bottom+6}px`),t.onclick=()=>{"popover"in t&&t.matches(":popover-open")&&t.hidePopover()},Tn("eyes",s=>zn(s==="1"));for(const s of document.querySelectorAll("a.film"))s.onclick=a=>{a.preventDefault(),ga(!0)};Q("try").onclick=()=>{Q("in").classList.contains("shut")&&zn(!1)},Q("again").onclick=()=>{Q("slips").innerHTML="",Q("outcap").textContent=ve(J[ye].hero.out),Q("outnote").textContent=ve(J[ye].hero.outNote),_n.forget(),Ee.stop(),zo()},Q("ask").onsubmit=s=>{s.preventDefault();const a=Q("line");Ee.say(a.value),a.value=""},Q("lang").onclick=()=>{ye=ye==="ko"?"en":"ko",Qo.set(ja,ye),xa(),Q("lang").focus({preventScroll:!0})};const n=Q("wait");n.value=String(Ot),oo(Q("size"),String(Yn)),no&&Pn(),n.oninput=()=>{Pn(),Ot=Number(n.value),Bt()},Tn("size",s=>{Pn(),Yn=Number(s),Bt()}),Tn("crowdeyes",s=>Q("hidden").classList.toggle("others",s==="1")),Bt(),ka(),Jc(),Q("fall").onclick=()=>{St(),Ee.drop()},Q("askbot").onclick=()=>{St(),Ee.say(J[ye].ask.say)};for(const s of document.querySelectorAll(".notes .veil"))s.onclick=()=>Xs(s.closest("li"));for(const s of document.querySelectorAll("[data-coin]"))s.onclick=()=>{St(),Ee.pick(s.dataset.coin)};const o=document.querySelector(".shelf details");o.ontoggle=()=>o.open&&o.querySelector("[data-coin]").focus({preventScroll:!0}),_n.begin(ye),zo(Ee)}function xa(){tn.lang=ye,document.title=J[ye].title,Q("page").innerHTML=Uc(ye,Qc),tn.classList.remove("hold"),va()}const Go=matchMedia("(prefers-color-scheme: dark)");Go.addEventListener("change",()=>tn.dataset.theme=Go.matches?"dark":"light");ye==="en"&&Q("page").childElementCount?va():xa();location.hash==="#film"?ga(!1):location.hash&&performance.getEntriesByType("navigation").some(e=>e.type==="navigate")&&document.fonts.ready.then(()=>requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:"instant"})));async function Aa(){nn=is(await ya.read()),Bt(),ka()}const Sa=(e,t)=>setInterval(()=>void(document.hidden||t().catch(()=>{})),e);Aa().catch(()=>{});Sa(6e5,Aa);Sa(2e4,()=>Ee.tick());
