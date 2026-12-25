(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function n(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(s){if(s.ep)return;s.ep=!0;const a=n(s);fetch(s.href,a)}})();const K=e=>e.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),Za={lt:"<",gt:">",amp:"&",quot:'"',nbsp:" "},ue=e=>`<tg-spoiler>${e}</tg-spoiler>`,Ja=e=>e.includes("<tg-spoiler>"),bs=e=>e.replace(/<\/?tg-spoiler>/g,""),er=e=>e.replace(/<br\s*\/?>/g," ").replace(/<[^>]*>/g,"").replace(/&(?:#(\d+)|(\w+));/g,(t,n,o)=>n?String.fromCodePoint(Number(n)):Za[o]??t),tr={plus:"M12 5v14M5 12h14",minus:"M5 12h14",down:"M12 4v15m0 0 6.5-6.5M12 19l-6.5-6.5",out:"M6 18 18 6m0 0H8.5M18 6v9.5",back:"M15 5l-7 7 7 7",chev:"M9 6l6 6-6 6",dn:"M7 10l5 5 5-5",x:"M6 6l12 12M18 6 6 18",check:"M5 12.5l4.5 4.5L19 7.5",copy:"M9 9h10v10H9zM5 15V5h10",eye:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",blind:"M9.8 5.8A8.7 8.7 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-2.5 3.2M6.2 7.7A15.4 15.4 0 0 0 2.5 12S6 18.5 12 18.5c1.8 0 3.3-.6 4.6-1.4M10.2 10.3a2.5 2.5 0 0 0 3.5 3.5M4 4l16 16",bell:"M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2.2 2.2 0 0 0 4 0",dots:"M5 12h.01M12 12h.01M19 12h.01",set:"M4 7.5h7.5M16.5 7.5H20M4 16.5h3.5M12.5 16.5H20M14 5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM10 14a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",lock:"M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3",key:"M15.5 4a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM12.3 11.7 4.5 19.5M7 17l2.5 2.5M9.6 14.4l2 2",del:"M9 6h11v12H9l-6-6zM12.5 9.5l4 5m0-5-4 5",swap:"M7 4v15m0 0-3.5-3.5M7 19l3.5-3.5M17 20V5m0 0-3.5 3.5M17 5l3.5 3.5",search:"M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM16 16l4 4",pen:"M5 19l1-4L16.5 4.5l3 3L9 18zM14 7l3 3",alert:"M12 4.5 21 19.5H3zM12 10v4.5M12 17h.01",wait:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4.5l3 2",up:"M12 20V5m0 0-6.5 6.5M12 5l6.5 6.5",again:"M19 12a7 7 0 1 1-2.2-5.1M19 4v4.5h-4.5",play:"M8 5.8v12.4L18 12z",menu:"M4 8.5h16M4 15.5h16",scan:"M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M4 12h16"},xo=/^(?:수(?:는|도|만)?|때(?:는|도|만|마다|까지)?|뒤(?:에|로)?|번(?:에|만|째)?|데|지|중|것\S*)[.,]?$/,nr=(e,t)=>xo.test(t)||/^[“‘(]?\p{Script=Hangul}$/u.test(e)&&!xo.test(e)&&(e==="만"||!/^\d/.test(t))||/\d$/.test(e)&&/^\p{L}/u.test(t),or=7,sr=e=>[...e].reduce((t,n)=>t+(/\p{Script=Hangul}/u.test(n)?.87:/\p{Lu}/u.test(n)?.72:/[\p{Ll}\d]/u.test(n)?.63:.3),0);function ar(e,t){const n=e.split(" ");let o=n[0];return n.reduce((s,a,r)=>{const i=nr(t&&r===1?"":n[r-1],a)&&sr(`${o} ${a}`)<=or;return o=i?`${o} ${a}`:a,`${s}${i?" ":" "}${a}`})}const Me=e=>e.replace(/(<[^>]*>|^)([^<]+)/g,(t,n,o)=>n+ar(o,n.startsWith("</")).replace(/([”’)%])(?=\p{Script=Hangul})/gu,"$1⁠")),Ne=(e,t=24,n=2)=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true" style="--i:${t};stroke-width:${n}"><path d="${tr[e]}"/></svg>`,$n=(e,t=9.2)=>`<i class="bar" role="img" aria-label="${e}" style="width:calc(${t}em * var(--zoom, 1))"></i>`,lt=(e,t,n="")=>`<div class="kv"${n?` id="${n}"`:""}><span>${e}</span><span>${t}</span></div>`,sn=(e="",t="")=>`<span class="disc${t?` ${t}`:""}" aria-hidden="true">${e?`<i>${e.replace(/\ufe0f/g,"")}</i>`:""}</span>`,rr="M12 6h40a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H30L16 60V50h-4a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z",ir="M17 22h30a5 5 0 0 1 5 5v2a5 5 0 0 1-5 5H17a5 5 0 0 1-5-5v-2a5 5 0 0 1 5-5z",lo=(e=30)=>`<svg viewBox="0 0 64 64" width="${e}" height="${e}" aria-hidden="true"><path d="${rr}" fill="#c4fc50"/><path d="${ir}" fill="#131313"/></svg>`,cr="seed-v1",dr="lang-v1",fs={get(e){try{return localStorage.getItem(e)}catch{return null}},set(e,t){try{return localStorage.setItem(e,t),!0}catch{return!1}},drop(e){try{localStorage.removeItem(e)}catch{}},dropAll(e){try{const t=Array.from({length:localStorage.length},(n,o)=>localStorage.key(o));for(const n of t)n.endsWith(e)&&this.drop(n)}catch{}},read(e){try{return JSON.parse(this.get(e)??"null")}catch{return null}},write(e,t){return this.set(e,JSON.stringify(t))}},lr=[{chain:"bsc",chainId:56,caip2ChainId:"eip155:56",enabled:!0,testnet:!1,protocolAdapterAddress:"0x96F77C57a9fD3C3bD9fa249dEd3D81335BFD053b",trivialLogicVerifyingKey:"f89e46714963f36128f3954890e30e6c85212c3a33c57714664d85741e7cc78e",transferLogicVerifyingKey:"bcab4a348e091a47923a602d09d79077ff8a31f227355c9acdf628b6900db9f3",forwarderAddress:"0x4902fdf89caa9f5957892367fe6ef2fa65daa607",percentageFee:0,feeDiscoveryPk:"02fd2a878febe36d6f57169e690bcaf8a928c677e41c6e6217a605d6a4b89a960d",feeEncryptionPk:"023b99eaf171f57ff084294bdaf344b38b432a33b3e1398d750b3ce37ff3f269dd",feeAuthorityPk:"03686d8de6a67b1a968341f0905262a14390ed15fe3cd162ceb81b3d4fdf47fd5c",feeNullifierKeyCommitment:"74df491f5ab2a755887cb75e4c6d6562d237bd13a9ae72f9539e6cd290de994b",genericCallForwarderAddress:"0xd6809e7fee86a353986ddda268d081559b722bcc",genericCallLogicVerifyingKey:"3f3c5332e8a24ab34a30884f6761e1cb4eca8293f991e5a3a141b8e5a3ccf09f",tokens:[{symbol:"USDC",name:"USD Coin",decimals:18,address:"0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"ETH",name:"Ethereum Token",decimals:18,address:"0x2170ed0880ac9a755fd29b2688956bd959f933f8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USDT",name:"Tether USD",decimals:18,address:"0x55d398326f99059ff775485246999027b3197955",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"XAN",name:"Anoma",decimals:18,address:"0x7427bd9542e64d1ac207a540cfce194b7390a07f",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"XAUM",name:"Matrixdock Gold",decimals:18,address:"0x23ae4fd8e7844cdbc97775496ebd0e8248656028",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WBNB",name:"Wrapped BNB",decimals:18,address:"0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"LINK",name:"Chainlink",decimals:18,address:"0xf8a0bf9cf54bb92f17374d9e9a321e6a111a51bd",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"UNI",name:"Uniswap",decimals:18,address:"0xbf5140a22578168fd562dccf235e5d43a02ce9b1",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"AAVE",name:"Aave",decimals:18,address:"0xfb6115445bff7b52feb98650c87f44907e58f802",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"USDe",name:"Ethena USDe",decimals:18,address:"0x5d3a1ff2b6bab83b63cd9ad0787074081a52ef34",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WLFI",name:"World Liberty Financial",decimals:18,address:"0x47474747477b199288bf72a1d702f7fe0fb1deea",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USD1",name:"World Liberty Financial USD",decimals:18,address:"0x8d0d000ee44948fc98c9b98a4fa4921476f08b0d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"PEPE",name:"Pepe",decimals:18,address:"0x25d887ce7a35172c62febfd67a1856f20faebb00",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"币安人生",name:"BinanceLife",decimals:18,address:"0x924fa68a0fc644485b8df8abfa0a41c2e7744444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"FLOKI",name:"Floki",decimals:9,address:"0xfb5b838b6cfeedc2873ab27866079ac55363d37e",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"CHEEMS",name:"Cheems",decimals:18,address:"0x0df0587216a4a1bb7d5082fdc491d93d2dd4b413",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"$BANANA",name:"Banana For Scale",decimals:18,address:"0x3d4f0513e8a29669b960f9dbca61861548a9a760",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"BABYDOGE",name:"Baby Doge Coin",decimals:9,address:"0xc748673057861a797275cd8a068abb95a902e8de",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"MUBARAK",name:"Mubarak",decimals:18,address:"0x5c85d6c6825ab4032337f11ee92a72df936b46f6",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"TUT",name:"Tutorial",decimals:18,address:"0xcaae2a2f939f51d97cdfa9a86e79e3f085b799f3",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"BROCCOLI",name:"Broccoli",decimals:18,address:"0x6d5ad1592ed9d6d1df9b93c793ab759573ed6714",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"哈基米",name:"Hajimi",decimals:18,address:"0x82ec31d69b3c289e541b50e30681fd1acad24444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"龙虾",name:"Lobster",decimals:18,address:"0xeccbb861c0dda7efd964010085488b69317e4444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"QQQB",name:"Invesqo QQQ",decimals:18,address:"0x205812cdbed920aff76c6580abd681a46d11efc7",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPCXB",name:"SpaceX",decimals:18,address:"0xbe9d156892e55e7154bcd3cb0fea677f9d3103e1",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPYB",name:"S&P 500 ETF",decimals:18,address:"0x7138b48df7d98d7e3cc221bfe7192d0a178182d8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"CRCLB",name:"Circle",decimals:18,address:"0x80f3d493ebce97e343c53d29a137942416b4ffc0",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"MUB",name:"Micron",decimals:18,address:"0xcdf2f3e0fa43c47a6662a91c9e4a7c5f69762699",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"TSLAB",name:"Tesla",decimals:18,address:"0x5b1910eaad6450e50f816082aa078c41f10c292f",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"NVDAB",name:"NVIDIA",decimals:18,address:"0x02fca66c1d1afb4e2a7884261eb00f63598a7436",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SNDKB",name:"Sandisk",decimals:18,address:"0x3ee4df61bd4f867e349beae8bfe07bc31b4850fb",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"MSTRB",name:"Strategy",decimals:18,address:"0xe87afb3076aeb0f9b14e368de8145ae6a2826a14",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"GMEB",name:"GameStop",decimals:18,address:"0x46ceefda28dd7207059ed19b0acdc026955bb15c",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"AAPLB",name:"Apple",decimals:18,address:"0x431a3bee82e2ca41e49895cbece5bb0f76a89b7a",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"BNCB",name:"CEA Industries",decimals:18,address:"0x4902c5ebc598265ed2212b559b042de8a5eeec3f",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"}],settings:{maxResources:50}}],ur={configurations:lr},hr="bsc",J="USDT",ys=ur;function ws(e,t=hr){const n=e.configurations.find(o=>o.chain===t&&o.enabled);if(!n)throw new Error(`AnomaPay does not list network "${t}" as enabled`);return n}const pr=/^0x[0-9a-f]{40}$/i,mr=(e,t)=>e.toLowerCase().replace(/^0x/,"")===t.toLowerCase().replace(/^0x/,""),br=(e,t)=>e.find(n=>mr(n.address,t)),dt=e=>pr.test(e);function fr(e){const t=ws(ys,e.chain).tokens;return e.tokens.filter(n=>{const o=br(t,n.address);return!o||!!o.swapProviders.length!=!!n.swapProviders.length})}function gs(e){return e.tokens.filter(t=>t.swapProviders.length>0)}function yr(e){const t=e.tokens.find(n=>n.symbol===J);if(!t)throw new Error(`${J} is not listed on ${e.chain}`);return t}const So={bnb:"WBNB",비앤비:"WBNB",비엔비:"WBNB",바이낸스코인:"WBNB",binancecoin:"WBNB",이더:"ETH",이더리움:"ETH",ether:"ETH",ethereum:"ETH",테더:"USDT",달러:"USDT",페페:"PEPE",플로키:"FLOKI",베이비도지:"BABYDOGE",침스:"CHEEMS",바나나:"$BANANA",바나나포스케일:"$BANANA",banana:"$BANANA",무바라크:"MUBARAK",브로콜리:"BROCCOLI",튜토리얼:"TUT",하지미:"哈基米",하키미:"哈基米",hajimi:"哈基米",랍스터:"龙虾",lobster:"龙虾",바이낸스라이프:"币安人生",binancelife:"币安人生",금:"XAUM",골드:"XAUM",gold:"XAUM",아노마:"XAN",anoma:"XAN",월드리버티:"WLFI",worldliberty:"WLFI",체인링크:"LINK",링크:"LINK",유니스왑:"UNI",유니:"UNI",에이브:"AAVE",테슬라:"TSLAB",tesla:"TSLAB",엔비디아:"NVDAB",엔비:"NVDAB",nvidia:"NVDAB",애플:"AAPLB",apple:"AAPLB",스페이스x:"SPCXB",스페이스엑스:"SPCXB",spacex:"SPCXB",서클:"CRCLB",써클:"CRCLB",circle:"CRCLB",마이크론:"MUB",micron:"MUB",게임스탑:"GMEB",gamestop:"GMEB",샌디스크:"SNDKB",sandisk:"SNDKB",나스닥:"QQQB",nasdaq:"QQQB",에스앤피:"SPYB",sp500:"SPYB","s&p":"SPYB","s&p500":"SPYB",스트래티지:"MSTRB",마이크로스트래티지:"MSTRB",strategy:"MSTRB",microstrategy:"MSTRB",tsla:"TSLAB",nvda:"NVDAB",aapl:"AAPLB",spcx:"SPCXB",crcl:"CRCLB",mu:"MUB",gme:"GMEB",sndk:"SNDKB",qqq:"QQQB",spy:"SPYB",mstr:"MSTRB",bnc:"BNCB",cea:"BNCB",cea인더스트리:"BNCB"};function It(e,t){const n=t.trim().toLowerCase();if(!n)return;const o=s=>e.tokens.find(a=>a.symbol.toLowerCase()===s.toLowerCase());return o(n)??o(`$${n}`)??(Object.hasOwn(So,n)?o(So[n]):void 0)??e.tokens.find(s=>s.address.toLowerCase()===n)??e.tokens.find(s=>s.name.toLowerCase()===n)}function wr(e,t){const n=10n**BigInt(t),o=(e%n).toString().padStart(t,"0").replace(/0+$/,"");return`${e/n}${o?`.${o}`:""}`}const jt=(e,t)=>Number(wr(e,t.decimals)),kn=e=>e.includes(".")?e.replace(/0+$/,"").replace(/\.$/,""):e,xt=e=>{const[t,n]=e.split(".");return t.replace(/\B(?=(\d{3})+(?!\d))/g,",")+(n===void 0?"":`.${n}`)},gr=new Intl.NumberFormat("en-US",{useGrouping:!1,maximumFractionDigits:18}),To=e=>gr.format(e),Pn=(e,t)=>Math.floor(e*10**t*(1+1e-12))/10**t;function Ge(e){return e>0&&e<.01?kn(e.toFixed(an(e,2))):xt(e.toFixed(2).replace(/\.00$/,""))}function $r(e){return e>0&&e<.01?"<$0.01":`${e<0?"−":""}$${xt(Math.abs(e).toFixed(2))}`}const an=(e,t=4)=>Math.min(18,Math.max(2,t-1-Math.floor(Math.log10(e)))),$s=e=>e>0&&Number.isFinite(e)?xt(kn(e.toFixed(an(e)))):"0";function Qe(e){return e>=1e3?xt(Math.floor(e).toString()):e>=1?xt(kn(e.toFixed(4))):$s(e)}const ke=e=>$s(e).replace(/\.\d$/,"$&0"),mt={cash:e=>Ge(Pn(e,e>0&&e<.01?an(e,2):2)),amount:e=>Qe(e>=1e3||!(e>0)?e:Pn(e,e>=1?4:an(e))),dollars:e=>$r(e>=.01?Pn(e,2):e)};function Xe(e){const t=xt(kn(Math.abs(e).toFixed(1)));return t==="0"?"0%":`${e>0?"+":"−"}${t}%`}const kr=e=>e.slice(-12),qt=e=>`${e.slice(0,e.startsWith("0x")?6:4)}…${e.slice(-4)}`,vr="0x1234567890abcdef1234567890abcdef12345678",ks=e=>e.replace(/[\s\u200B-\u200D\u2060\uFEFF]/g,""),Yn={USDT:{emoji:"💵",shelf:"cash"},USDC:{emoji:"💵",shelf:"cash"},USD1:{emoji:"💵",shelf:"cash"},USDe:{emoji:"💵",shelf:"cash"},WBNB:{emoji:"🔶",shelf:"coin",short:"BNB",name:"BNB",ko:"비앤비"},ETH:{emoji:"💎",shelf:"coin",name:"Ethereum",ko:"이더리움"},XAN:{emoji:"🕶️",shelf:"coin",name:"Anoma",ko:"아노마"},XAUM:{emoji:"🥇",shelf:"coin",name:"Gold",ko:"금",named:!0},LINK:{emoji:"🔗",shelf:"coin",name:"Chainlink",ko:"체인링크"},UNI:{emoji:"🦄",shelf:"coin",name:"Uniswap",ko:"유니스왑"},AAVE:{emoji:"👻",shelf:"coin",name:"Aave",ko:"에이브"},WLFI:{emoji:"🦅",shelf:"coin",name:"World Liberty",ko:"월드리버티"},PEPE:{emoji:"🐸",shelf:"meme",name:"Pepe",ko:"페페"},FLOKI:{emoji:"🐕",shelf:"meme",name:"Floki",ko:"플로키"},CHEEMS:{emoji:"🐶",shelf:"meme",name:"Cheems",ko:"침스"},BABYDOGE:{emoji:"🐾",shelf:"meme",name:"Baby Doge",ko:"베이비도지"},$BANANA:{emoji:"🍌",shelf:"meme",short:"BANANA",name:"Banana For Scale",ko:"바나나 포 스케일"},MUBARAK:{emoji:"🌙",shelf:"meme",name:"Mubarak",ko:"무바라크"},TUT:{emoji:"🎓",shelf:"meme",name:"Tutorial",ko:"튜토리얼"},BROCCOLI:{emoji:"🥦",shelf:"meme",name:"Broccoli",ko:"브로콜리"},币安人生:{emoji:"🌴",shelf:"meme",short:"BinanceLife",name:"BinanceLife (币安人生)",ko:"바이낸스라이프"},哈基米:{emoji:"🐱",shelf:"meme",short:"Hajimi",name:"Hajimi (哈基米)",ko:"하지미"},龙虾:{emoji:"🦞",shelf:"meme",short:"Lobster",name:"Lobster (龙虾)",ko:"랍스터"},QQQB:{emoji:"📊",shelf:"stock",name:"Nasdaq 100",ko:"나스닥 100"},SPYB:{emoji:"🏛️",shelf:"stock",name:"S&P 500",ko:"S&P 500"},TSLAB:{emoji:"🚗",shelf:"stock",name:"Tesla",ko:"테슬라"},NVDAB:{emoji:"🎮",shelf:"stock",name:"NVIDIA",ko:"엔비디아"},AAPLB:{emoji:"🍎",shelf:"stock",name:"Apple",ko:"애플"},SPCXB:{emoji:"🚀",shelf:"stock",name:"SpaceX",ko:"스페이스X"},CRCLB:{emoji:"⭕",shelf:"stock",name:"Circle",ko:"서클"},MUB:{emoji:"🧠",shelf:"stock",name:"Micron",ko:"마이크론"},SNDKB:{emoji:"💾",shelf:"stock",name:"Sandisk",ko:"샌디스크"},MSTRB:{emoji:"🟠",shelf:"stock",name:"Strategy",ko:"스트래티지"},GMEB:{emoji:"🕹️",shelf:"stock",name:"GameStop",ko:"게임스탑"},BNCB:{emoji:"🏦",shelf:"stock",name:"CEA Industries",ko:"CEA 인더스트리"}};function Je(e,t="en",n){if(dt(e))return{symbol:e,emoji:"🪙",shelf:"coin",short:qt(e),name:t==="ko"?"목록에 없는 코인":"a coin that is not on the list",named:!1};const o=Object.hasOwn(Yn,e)?Yn[e]:void 0,s=o?.short??e,a=(t==="ko"?o?.ko:void 0)??o?.name??n?.name??e,r=o?.shelf??(n?.kind==="bstock"?"stock":"coin");return{symbol:e,emoji:o?.emoji??"🪙",shelf:r,short:s,name:a,named:o?.named??r==="stock"}}const Te=e=>e.named?e.name:e.short,vs=(e,t)=>dt(t.symbol)?`${t.name} (${t.short})`:`${t.symbol===J?Ge(e):Qe(e)} ${t.short}`;function Hn(e,t,n="en"){const o=Object.keys(Yn),s=a=>o.includes(a)?o.indexOf(a):o.length;return gs(e).map(a=>Je(a.symbol,n,a)).filter(a=>a.shelf===t).sort((a,r)=>s(a.symbol)-s(r.symbol))}class Ar extends Error{constructor(t){super(`No answer within ${Math.round(t/1e3)} seconds`),this.name="NoAnswer"}}const yt=e=>new Promise(t=>void setTimeout(t,e));async function uo(e,t,n){const o=new AbortController,s=()=>o.abort();let a;const r=new Promise((i,d)=>{a=setTimeout(()=>{d(new Ar(e)),s()},e)});try{return await Promise.race([t(o.signal),r])}finally{clearTimeout(a)}}const xr=["https://bsc-rpc.publicnode.com","https://bsc-dataseed.bnbchain.org","https://bsc-dataseed1.binance.org"],Mn="https://bnb-mainnet.g.alchemy.com/public",Po=["https://bsc.rpc.sentio.xyz","https://bsc.api.pocket.network"];class qn extends Error{}async function _n(e,t,n){const o=await uo(8e3,async a=>{const r=JSON.stringify(t.map((d,c)=>({jsonrpc:"2.0",id:c,...d}))),i=await n(e,{method:"POST",headers:{"content-type":"application/json"},body:r,signal:a});if(i.status===429)throw new qn("a node refused: 429");if(!i.ok)throw new Error(`a node refused: ${i.status}`);return[await i.json()].flat()}),s=o.find(a=>a?.error&&(a.error.code===429||/rate.limit|header not found/i.test(String(a.error.message))));if(s)throw new qn(s.error.message);return t.map((a,r)=>{const i=o.find(d=>d?.id===r);if(!i?.result)throw new Error(i?.error?.message??"a node left an answer out");return i.result})}const Et="0xcA11bde05977b3631167028862bE2a173976CA11",As="0f28c97d",Sr="4d2301cc",tt=e=>(typeof e=="number"?e.toString(16):e.replace(/^0x/,"").toLowerCase()).padStart(64,"0"),xs=(e,t)=>[e,`70a08231${tt(t)}`];function Ss(e){const t=e.map(([s,a])=>tt(s)+tt(64)+tt(a.length/2)+a.padEnd(Math.ceil(a.length/64)*64,"0"));let n=32*t.length;const o=t.map(s=>{const a=tt(n);return n+=s.length/2,a});return`0x252dba42${tt(32)}${tt(t.length)}${o.join("")}${t.join("")}`}function Ts(e,t){const n=typeof e=="string"?e.slice(2):"",o=a=>{const r=n.slice(a*64,a*64+64);if(!/^[\da-f]{64}$/i.test(r))throw new Error("a node answered with something else");return Number(BigInt(`0x${r}`))};if(o(2)!==t)throw new Error("a node answered with something else");const s=Array.from({length:t},(a,r)=>{const i=3+o(3+r)/32,d=(i+1)*64,c=d+o(i)*2;if(!(c<=n.length))throw new Error("a node answered with something else");return n.slice(d,c)});return{block:o(0),said:s}}const Tr=[{url:Po[0],most:5},{url:Po[1],most:50}],Ps=192e3,Pr=[{every:4e3,times:48},{every:16e3,times:84},{every:Ps,times:35}],Mr=200;function Nr(e){const t=o=>Math.floor((e-Mr)/o),n=Pr.flatMap(({every:o,times:s})=>Array.from({length:s},(a,r)=>(t(o)-r)*o));return[...new Set(n)].filter(o=>o>0).sort((o,s)=>o-s)}const Mo=864e5;function ho(e){const{at:t,total:n}=e.at(-1),o=s=>n-e.find(a=>a.at>=t-s).total;return{total:n,day:o(Mo),week:o(7*Mo)}}function Br(e,t,n){const o=(s,a)=>s&&a&&s.at<a.at?[s,a]:void 0;return{inner:o(e.find(s=>s.at>=t),e.findLast(s=>s.at<=n)),outer:o(e.findLast(s=>s.at<=t),e.find(s=>s.at>=n))}}const Ms=(e,t)=>t==="latest"||t%Ps===0?e.tokens:[yr(e)],Ir=(e,t)=>Ss([[e.protocolAdapterAddress,"c44956d1"],[Et,As],...Ms(e,t).map(n=>xs(n.address,e.forwarderAddress))]);function Er(e,t,n){const o=Ms(t,n),{block:s,said:[a,r,...i]}=Ts(e,2+o.length);if(!a)return{block:s};if(a.length!==64||r.length!==64)throw new Error("a node answered with something else");const d=o.flatMap((c,u)=>i[u].length===64?[[c.symbol,Number(jt(BigInt(`0x${i[u]}`),c).toPrecision(5))]]:[]);return{block:s,mark:{at:+`0x${r}`*1e3,total:+`0x${a}`,there:Object.fromEntries(d)}}}const No=54e4,Or=36e5;class Cr{constructor(t,n={}){this.chain=t,this.o=n,this.fetchFn=n.fetchFn??((o,s)=>fetch(o,s)),this.nodes=n.nodes??Tr,this.now=n.now??Date.now,this.began=this.now()}known=new Map;of="";last;began;asking;fetchFn;nodes;now;within(t){return this.last&&Math.abs(this.now()-this.last.at)<t?this.last.marks:void 0}get marks(){return this.within(Or)}get countedAt(){return this.last?.at??this.began}async read(){const t=this.within(No);if(t)return t;this.asking??=this.count().finally(()=>this.asking=void 0);try{return await this.asking}catch(n){if(this.marks)return this.marks;throw n}}async quietly(){return this.within(No)??await this.handed()??this.marks}async handed(){const t=await this.o.first?.().catch(()=>{});if(t?.length)return this.last={marks:t,at:this.now()},t}async count(){const t=await this.handed();if(t)return t;const n=`${this.chain.protocolAdapterAddress} ${this.chain.forwarderAddress}`;this.of!==n&&this.known.clear(),this.of=n;const[{block:o,mark:s}]=await this.ask(["latest"]);if(!s)throw new Error("there is no such contract");this.o.onTime?.(s.at);const a=Nr(o),r=a.filter(c=>!this.known.has(c)),i=new Map([...this.known,...(await this.ask(r)).map(({block:c,mark:u})=>[c,u])]);this.known=new Map(a.map(c=>[c,i.get(c)]));const d=[...this.known.values(),s].filter(c=>c!==void 0);if(d.some((c,u)=>u>0&&(c.at<=d[u-1].at||c.total<d[u-1].total)))throw this.known.clear(),new Error("the counts do not fit together");return this.last={marks:d,at:this.now()},d}async ask(t){let n;for(const{url:o,most:s}of this.nodes){const a=Array.from({length:Math.ceil(t.length/s)},(r,i)=>t.slice(i*s,(i+1)*s));try{return(await Promise.all(a.map(r=>this.askNode(o,r)))).flat()}catch(r){n=r}}throw n}async askNode(t,n){const o=await _n(t,n.map(s=>({method:"eth_call",params:[{to:Et,data:Ir(this.chain,s)},s==="latest"?s:`0x${s.toString(16)}`]})),this.fetchFn);return n.map((s,a)=>{const r=Er(o[a],this.chain,s);if(s!=="latest"&&r.block!==s)throw new Error("a node answered for another block");return r})}}function Lr(e){return/^ko\b/i.test(e??"")?"ko":"en"}const Gt=new Map;function _t(e,t){const n=e+JSON.stringify(t),o=Gt.get(n);if(o)return o;Gt.size>=1e3&&Gt.clear();const s=new Intl.DateTimeFormat(e==="ko"?"ko-KR":"en-US",t);return Gt.set(n,s),s}const Bo=e=>e==="ko"?"Asia/Seoul":"UTC",rt="https://github.com/mycyi1994-hash/BinanceHACK",Ns=`${rt}/security`,rn=.97,Dr=1,Ur=4,jr=2,po=e=>Math.round(e/jr),Io=20,Bs=5,Is=100,Es=30,Wr=360,Fr=10,Rr=["most","number","soon","alone","size","coin","few","crowd"],Yr=(e,t)=>Math.floor(t/e+1e-9);function Hr(e){return e<Fr?{level:e?"possible":"easy",clue:"most",able:e}:void 0}function qr(e,t){const n=(o,s)=>({level:o,clue:s,minutes:e,others:t});return e<(t===void 0?Wr:Es)?n("easy","soon"):t!==void 0&&t<Bs?n("easy","alone"):t===void 0||t<Is?n("possible","few"):n("hard","crowd")}const Os=.1,Cs=e=>e?Math.min(.06,Os/e):.01,Ls=.005,Ds=(e,t,n,o)=>{const s=t===1?Ls:.001;return e/t>=1-Math.max(s,n)&&e/t<=1+Math.max(s,o)};function _r({amount:e,cash:t,coin:n,withFee:o},s){const a=e/s,r=Cs(t),i=[1,.75,.5,.25].find(c=>Ds(a,c,c===1&&!o?r:0,c<1&&o?r:0)),d=o?r:0;if(i&&!js(e,d)){if(!(n&&Math.abs(a-1)>Ls&&Ws(e,d)))return{level:"easy",clue:"number",part:i};if(o)return{level:"possible",clue:"number",part:i}}return Math.abs(a-1)<=.1?{level:"possible",clue:"size"}:void 0}function zr({amount:e,cash:t,coin:n,withFee:o},s,a){const r=Cs(t),i=Ds(e/s,1,Math.min(.06,r*(a+1)),0),d=js(e,o?r:0)||n&&!o&&Ws(e);return i&&!d?{level:"easy",clue:"number",part:"rest"}:void 0}const zn=[10,12,...Array.from({length:18},(e,t)=>15+5*t)],mo=e=>10**(Math.floor(Math.log10(e))-1),Us=(e,t,n)=>{const o=e/mo(e);return o>=t*(1-1e-9)&&o<=t*(1+n+1e-9)},js=(e,t=0)=>zn.some(n=>Us(e,n,t)),Ws=(e,t=0)=>Us(e,Math.floor(e/mo(e)+1e-6),t);function vn(e,t,n=!1){if(!(e>0))return 0;const o=mo(e),s=e/o+1e-9,a=t?n?Math.floor(s):Math.round(s):n?zn.findLast(r=>r<=s):zn.reduce((r,i)=>Math.abs(i-s)<Math.abs(r-s)?i:r);return Number((a*o).toPrecision(2))}const Fs=(e,t,n)=>vn(e*(1-Math.max(.03,n?Os/n:0)),t,!0),cn=[5,10,25,50],Rs=30,Ys=e=>e.kind==="in"?Dr:Ur;function bo(e,t=Rs){const n=[...e].sort((r,i)=>r.at-i.at),o=n.slice(-t),s=o.some(r=>r.kind==="in")?-1:n.findLastIndex(r=>r.kind==="in");if(s<0)return o;const a=n.slice(s+1,1-t).reduce((r,i)=>r+Ys(i),n[s].gone??0);return[{...n[s],...a&&{gone:a}},...o.slice(1)]}function zt(e,...t){const n=new Set(t.map(o=>o.hash));return bo([...(e??[]).filter(o=>!o.hash||!n.has(o.hash)),...t])}function Hs(e,t){const n=new Map(e.map(a=>[a.hash,a])),o=e.length<Rs?-1/0:e[1].at,s=(a,r)=>a.paid&&!r.paid||a.got&&!r.got;return t.filter(a=>a.at>o&&(!n.has(a.hash)||s(a,n.get(a.hash))))}const it=e=>e.paid?.symbol===J?"buy":"sell",bt=e=>e.findLast(t=>t.kind==="trade"),ut=e=>e.kind==="trade"||e.open!==!1,Kn=e=>e.kind!=="trade",qs=e=>Kn(e)&&e.open===void 0,Gn=12e4;function _s(e,t,n,o){const{inner:s,outer:a}=Br(e,t,Math.min(n,e.at(-1).at)),r=([c,u])=>u.total-c.total,i=([c,u],v)=>o.reduce((C,L)=>L.at>c.at-v&&L.at<=u.at+v?C+Ys(L):C,0),d=([c,u])=>o.reduce((v,C,L)=>C.gone&&u.at>C.at&&c.at<(o[L+1]?.at??1/0)?v+C.gone:v,0);return s?Math.max(0,r(s)-i(s,Gn)-d(s)):a&&r(a)-i(a,-Gn)<Bs?0:void 0}const zs=(e,t)=>(e.got?.symbol===t?e.got.amount:0)-(e.paid?.symbol===t?e.paid.amount:0),fo=e=>t=>e.reduce((n,o)=>n+zs(o,t),0);function Kr(e,t,n,o,s){const a=e.filter(i=>i.there?.[t]!==void 0),r=[a.findLast(i=>i.at<=n),a.find(i=>i.at>=n)].flatMap(i=>{if(!i)return[];const d=o.filter(v=>v.at-Gn>i.at||v.at>i.at&&zs(v,t)<0),c=s-fo(d)(t),u=i.there[t]-c;return u<-.01*c?[]:[Math.max(0,u)]});return r.length?Math.min(...r):void 0}const Ks=({paid:e,at:t},n)=>{const o=e&&n(e.symbol,t);return o===void 0?void 0:Yr(e.amount,o)},Qt=e=>e.reduce((t,n)=>t+(n?.amount??0),0),Gr=e=>[e.paid,e.got].find(t=>t?.symbol===J)?.amount;function Qr(e,t,n,o){const s=[],a=(O,ae)=>{if(!O||!ut(O))return;const _=Math.max(0,Math.round((e.at-O.at)/6e4)),Y=ae(_);Y&&s.push({later:e,earlier:O,tie:{minutes:_,...Y}})},r=t.filter(ut);a(r.at(-1),O=>O<Es?{level:"easy",clue:"soon",others:n(r.at(-1).at,e.at)}:void 0);const i=O=>a(O,ae=>qr(ae,n(O.at,e.at)));if(e.kind!=="in"&&i(r.findLast(O=>O.kind==="in")),e.kind==="out"&&i(r.findLast(O=>O.kind==="trade")),!e.paid)return s;const{symbol:d,amount:c}=e.paid,u={amount:c,cash:Gr(e),coin:d!==J,withFee:e.withFee},v=t.filter(O=>O.got?.symbol===d),C=t.filter(O=>O.paid?.symbol===d),L=v.filter(O=>O.at>(C.at(-1)?.at??-1/0));for(const O of[...v.map(ae=>[ae]),L]){const ae=_r(u,Qt(O.map(_=>_.got)));for(const _ of O)a(_,()=>ae)}const F=C.length?zr(u,Qt(v.map(O=>O.got))-Qt(C.map(O=>O.paid)),C.length):void 0;if(F)for(const O of[...v,...C])a(O,()=>({...F,level:d===J?"possible":"easy"}));if(d!==J)for(const O of v)a(O,()=>({level:"possible",clue:"coin"}));const Q=Ks(e,o),H=Q===void 0?void 0:Hr(Q);if(H){const O=v.filter(ut),ae=p=>p.length>0&&Qt(p.map(y=>y.got))>=Math.min(c,o(d,e.at)),[_,Y]=[O.filter(p=>p.kind==="in"),O.filter(p=>p.kind!=="in")],D=[_,...Y.map(p=>[p])].filter(ae);for(const p of(D.length?D:[O].filter(ae)).flat())a(p,()=>H)}return s}const Eo=({tie:e})=>({easy:0,possible:10,hard:20})[e.level]+Rr.indexOf(e.clue);function Gs(e,t,n,o=()=>{}){const s=e.flatMap((H,O)=>ut(H)?Qr(H,e.slice(0,O),n,o):[]).sort((H,O)=>Eo(H)-Eo(O)),a=new Map(e.map(H=>[H,[]]));for(const H of s)for(const O of[H.later,H.earlier])a.get(O).push(H);const r=(H,O)=>H.later===O?H.earlier:H.later,i=H=>{const O=new Set(H);for(const ae of O)for(const _ of a.get(ae))_.tie.level==="easy"&&O.add(r(_,ae));return O},d=H=>{const O=[{s:t,left:H,way:[]}],ae=[new Set,new Set];ae[H].add(t);for(const{s:_,left:Y,way:D}of O){if(_!==t&&Kn(_))return D;for(const p of a.get(_)){const[y,x]=[r(p,_),Y-{easy:0,possible:1,hard:2}[p.tie.level]];x<0||ae[x].has(y)||(ae[x].add(y),O.push({s:y,left:x,way:[...D,p]}))}}},c=i(e.filter(H=>ut(H)&&Kn(H))),u=new Map;for(const H of s)H.tie.level==="easy"&&c.has(H.later)&&!u.has(H.later)&&u.set(H.later,H);const v=(H,O)=>{for(const Y of O)Y.tie.level!=="hard"&&u.set(Y.later,Y);const ae=new Set([t,...O.flatMap(Y=>[Y.later,Y.earlier])]),_=a.get(t).find(Y=>Y.tie.level==="easy"&&(Y.tie.clue==="number"||Y.tie.clue==="most"));return{asked:t,level:H,way:O,clues:u,twin:_,more:[...c].filter(Y=>Y.kind==="trade"&&!ae.has(Y)).length,able:Ks(t,o)}},C=d(0);if(C)return v("easy",C);const L=d(1);if(L)return v("possible",L);const Q=[...i([t])].flatMap(H=>a.get(H)).filter(H=>H.tie.clue==="crowd").sort((H,O)=>H.tie.others-O.tie.others)[0];return Q?v("hard",[Q]):v("possible",[])}function Vr({level:e,way:t,twin:n}){const o=e==="easy"?t[0]:n;if(!o)return;const{clue:s,part:a}=o.tie;return s==="number"?a===1||a==="rest"?"less":void 0:s==="most"?void 0:"wait"}const Xr=300;function Zr(e,t,{marks:n,practice:o,plan:s,have:a=fo(e)}={}){const r=bo(e,Xr),i=r.filter(ut);if(!s&&i.length===0)return;const d=i.slice(i.findLastIndex(Y=>Y.kind==="in")+1),c=s?void 0:bt(d)??d.at(-1),u=c??{kind:"trade",...s,at:t},v=o?[]:r,C=(Y,D)=>n&&_s(n,Y,D,v),L=(Y,D)=>n&&Kr(n,Y,D,v,o?0:a(Y)),F=Gs(c?r:[...r,u],u,C,L),Q=[...F.way.flatMap(Y=>[Y.earlier,Y.later]),u].filter(Y=>Y!==u||c),H=o?[]:["in","out"].filter(Y=>Q.some(D=>D.kind===Y&&qs(D))),O=r.some(Y=>Y.kind==="in"&&Y.open===!1),ae=r.findLast(Y=>Y.kind==="in"&&Y.at<=u.at),_=ae&&!F.way.some(Y=>Y.tie.clue==="soon"&&Y.earlier===ae)?Math.round((u.at-ae.at)/6e4):void 0;return{about:c?c.kind==="trade"?"trade":"payment":"now",unsure:H,within:O,since:_,...F}}const ht=e=>Math.max(1,po(e)).toLocaleString("en-US"),Qn=e=>`about ${ht(e)==="1"?"one deposit, payment or trade":`${ht(e)} deposits, payments and trades`}`,Vt=e=>{const[t,n]=e<90?[Math.max(1,e),"minute"]:e<2880?[Math.round(e/60),"hour"]:[Math.round(e/1440),"day"];return`${t} ${n}${t>1?"s":""}`},Xt=e=>e<90?`${Math.max(1,e)}분`:e<2880?`${Math.round(e/60)}시간`:`${Math.round(e/1440)}일`,Qs=({earlier:e,later:t})=>t.kind==="out"?"sent":it(e)==="buy"&&it(t)==="sell"?"sold":"traded",wt=({asked:e,able:t,twin:n})=>t!==void 0&&t<Is&&!n?[e,t]:void 0,dn=({unsure:e,level:t})=>t==="hard"||!e.length?void 0:e.length>1?"both":e[0],nt=e=>e[0].toUpperCase()+e.slice(1),ct=e=>String(e).padStart(2,"0"),Vs=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],Xs=["일요일","월요일","화요일","수요일","목요일","금요일","토요일"],Zs=e=>`${e}${e%10===1&&e!==11?"st":e%10===2&&e!==12?"nd":e%10===3&&e!==13?"rd":"th"}`,Ee={b:{waitCrowd:"Tell me when I am better hidden",keepSome:"Sell nearly all instead"},shortened:"Practice is shortened. A real trade takes about a minute.",when:e=>{const t=`${ct(e.hour)}:${ct(e.minute)}`;return e.every==="day"?`every day around ${t}`:e.every==="week"?`every ${Vs[e.weekday??1]} around ${t}`:`every month on the ${Zs(e.monthday??1)} around ${t}`},eye:{able:({paid:e},t,n)=>{const o=e?.symbol===J;return t?`At most ${t} other ${t===1?"person":"people"} can have ${n?"had ":""}${o?`that much ${J}`:"this much of the coin"} in AnomaPay.`:o?`All other users together ${n?"had":"have"} less ${J} than this in AnomaPay.`:`Nobody else ${n?"had":"has"} this much of the coin in AnomaPay.`},verdict:{trade:{easy:"A stranger could easily link your last trade to you.",possible:"With a lucky guess, a stranger could link your last trade to you.",hard:"Going by time and amount, your last trade is hard to link to you."},payment:{easy:"A stranger could easily link your last payment to your deposit.",possible:"With a lucky guess, a stranger could link your last payment to your deposit.",hard:"Going by time and amount, your last payment is hard to link to your deposit."},now:{easy:"If you trade now, a stranger could easily link it to you.",possible:"If you trade now, a stranger could link it to you with a lucky guess.",hard:"If you trade now, time and amount alone would hardly give you away."}},ask:{trade:"Could a stranger link your last trade to you?",payment:"Could a stranger link your last payment to your deposit?",now:"If you traded right now, could a stranger link it to you?"},level:{easy:"Yes, easily.",possible:"With a lucky guess.",hard:"Hardly, going by time and amount."},clue:({earlier:e,tie:t})=>{const n=e.kind==="in"?"came in":it(e)==="buy"?"was bought":"the sale brought";switch(t.clue){case"most":return t.able?`at most ${t.able} other${t.able===1?"":"s"} can have had that much there`:"more than all others had there together";case"number":return t.part==="rest"?`all that was left ${e.kind==="in"?"of what came in":"after an earlier trade"}`:`${{1:"exactly as much as",.75:"three quarters of what",.5:"half of what",.25:"a quarter of what"}[t.part]} ${n}`;case"size":return`about as much as ${n}`;case"coin":return"the same coin as in an earlier trade";default:return`${Vt(t.minutes)} after ${{in:"the deposit",trade:"another trade",out:"a payment"}[e.kind]}${t.clue==="alone"?", almost no other users in between":""}`}},why:e=>{const t=dn(e);return Ee.eye.reason(e)+(t?` ${Ee.eye.inside[t]}`:"")},inside:{in:"If your money came from another AnomaPay account, a stranger cannot see that it came in.",out:"If the money went to another AnomaPay account, a stranger cannot see that it left.",both:"If the money only went between AnomaPay accounts, a stranger cannot see that."},reason:e=>{const{about:t,unsure:n,within:o,way:[s,...a]}=e,r=wt(e);if(!s)return o?"Your money came from another AnomaPay account. When it was put into that one cannot be seen from here.":"I have not seen money come in, so I cannot compare.";const{earlier:i,later:d,tie:c}=s,u=t!=="now",v=Vt(c.minutes),C=u?"In between, other users made":"Since the money went in, other users have made";if(c.clue==="crowd")return`${C} ${Qn(c.others)}. ${r?Ee.eye.able(...r,u):"Only those that could be mistaken for yours hide you."}`;if(i.kind==="trade"&&d.kind==="out"&&t==="trade")return c.clue==="number"||c.clue==="size"||c.clue==="most"?`What it brought was paid out${n.includes("out")?"":" to an address"} afterwards.`:`${v} later money was paid out${n.includes("out")?"":" to an address"}.`;if(a.length||i.kind!=="in"){const L=`that ${i.kind==="in"?"deposit":i.kind==="out"?"payment":it(i)==="buy"?"purchase":"sale"} ${a.every(F=>F.tie.level==="easy")?"is easy to link to you":"could be linked to you with a lucky guess"}`;return c.clue==="most"?`${Ee.eye.able(d,c.able,u)} ${c.able?nt(L):`So everyone can tell that ${Ee.eye.same(s)}, and ${L}`}.`:`It ${u?"was":"would be"} ${Ee.eye.clue(s)}, and ${L}.`}switch(c.clue){case"most":return`${Ee.eye.able(d,c.able,u)} Waiting does not help against that${d.paid?.symbol===J?", a smaller amount does":""}.`;case"number":return`It ${u?"took":"would take"} ${Ee.eye.clue(s)}. A number like that can be found again, however long you wait.`;case"soon":return u?`It came only ${v} after the money went in.`:`The money went in only ${v} ago.`;case"alone":return u?`It came ${v} after the money went in, and as far as I can count, almost nobody else used AnomaPay in between.`:`The money went in ${v} ago, and as far as I can count, almost nobody else has used AnomaPay since.`;case"few":return c.others===void 0?`How many other users ${u?"were active in between":"have been active since the money went in"} is not known right now.`:`${C} only ${Qn(c.others)}. That is not many.`;default:return`It ${u?"was":"would be"} ${Ee.eye.clue(s)}, and that is a hint.`}},more:e=>e===1?"One other trade is easy to link to you.":`${e} other trades are easy to link to you.`,same:e=>({sold:"buyer and seller are the same person",traded:"both trades are by the same person",sent:"the payment and that trade are by the same person"})[Qs(e)],twin:e=>`${e.tie.clue==="most"?Ee.eye.able(e.later,0,!1).slice(0,-1):`This is ${Ee.eye.clue(e)}`}, so everyone can tell that ${Ee.eye.same(e)}.`,short:e=>{const{level:t,way:n,twin:o}=e,s=o&&t!=="easy"?Ee.eye.twin(o):"";if(!n.length)return[s,""];const a={easy:"Easy to link to you.",possible:"A lucky guess could link it to you.",hard:"Hard to link to you."}[t];return t==="hard"?[a,s?`But ${s[0].toLowerCase()}${s.slice(1)}`:wt(e)?Ee.eye.able(...wt(e),!1):""]:[a,[Ee.eye.provided(e),s||Ee.eye.brief(n[0])].filter(Boolean).join(" ")]},provided:e=>{const t=dn(e);return t?{in:"That is if your money came from an ordinary address.",out:"That is if the money went to an ordinary address.",both:"That is if ordinary addresses were at the other end."}[t]:""},brief:e=>{const{earlier:t,later:n,tie:o}=e;return o.clue==="most"?Ee.eye.able(n,o.able,!1):t.kind!=="in"||o.clue==="number"||o.clue==="size"?`${nt(Ee.eye.clue(e))}.`:o.clue==="soon"?`The money went in only ${Vt(o.minutes)} ago.`:o.clue==="alone"?"Almost nobody else has used AnomaPay since the money went in.":o.others===void 0?"How many other users were active since is not known right now.":`Only about ${ht(o.others)} deposits, payments and trades by others since the money went in.`},unreal:e=>`If this were real money${e===void 0?"":`, put in ${Vt(e)} ago`}:`}},Oo=({paid:e},t)=>e?.symbol===J?`다른 이용자들이 AnomaPay에 넣어 둔 ${J}를 다 합쳐도 이보다 ${{now:"적습니다.",then:"적었습니다.",so:"적어서"}[t]}`:`이 코인을 이만큼 가진 다른 이용자가 AnomaPay에 ${{now:"없습니다.",then:"없었습니다.",so:"없어서"}[t]}`,Ce={b:{waitCrowd:"숨기 좋을 때 알려 주기",keepSome:"거의 전부만 팔기"},shortened:"연습이라 짧게 줄였습니다. 진짜 거래는 1분쯤 걸립니다.",when:e=>{const t=`${ct(e.hour)}:${ct(e.minute)}`;return e.every==="day"?`매일 ${t}쯤`:e.every==="week"?`매주 ${Xs[e.weekday??1]} ${t}쯤`:`매달 ${e.monthday??1}일 ${t}쯤`},eye:{able:(e,t,n)=>`${n?"그때 ":""}${t?`AnomaPay에 ${e.paid?.symbol===J?`${J}를`:"이 코인을"} 이만큼 ${n?"가지고 있던":"가진"} 다른 이용자는 많아야 ${t}명입니다.`:Oo(e,n?"then":"now")}`,verdict:{trade:{easy:"마지막 거래는 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"마지막 거래는 누가 했는지 남이 짐작으로 맞힐 수도 있습니다.",hard:"마지막 거래는 시각과 금액만으로는 누가 했는지 알기 어렵습니다."},payment:{easy:"마지막 송금은 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"마지막 송금은 누가 했는지 남이 짐작으로 맞힐 수도 있습니다.",hard:"마지막 송금은 시각과 금액만으로는 누가 했는지 알기 어렵습니다."},now:{easy:"지금 거래하면 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"지금 거래하면 누가 했는지 남이 짐작으로 맞힐 수도 있습니다.",hard:"지금 거래해도 시각과 금액만으로는 누가 했는지 알기 어렵습니다."}},ask:{trade:"마지막 거래를 누가 했는지 남이 알 수 있을까요?",payment:"마지막 송금을 누가 했는지 남이 알 수 있을까요?",now:"지금 거래하면 누가 했는지 남이 알 수 있을까요?"},level:{easy:"네, 쉽게 알 수 있습니다.",possible:"짐작으로 맞힐 수도 있습니다.",hard:"시각과 금액만으로는 알기 어렵습니다."},clue:({earlier:e,tie:t})=>{const n=e.kind==="in"?"들어온 금액":it(e)==="buy"?"산 수량":"판 돈",o=n==="산 수량"?"수량":"금액";switch(t.clue){case"most":return t.able?`이만큼 가진 다른 이용자는 많아야 ${t.able}명`:"다른 이용자들이 가진 것을 다 합친 것보다 많음";case"number":return t.part==="rest"?`${e.kind==="in"?"들어온 금액에서":"앞선 거래 뒤"} 남은 것 전부`:`${n}${{1:`과 똑같은 ${o}`,.75:"의 4분의 3",.5:"의 딱 절반",.25:"의 4분의 1"}[t.part]}`;case"size":return`${n}과 비슷한 ${o}`;case"coin":return"전에 거래한 것과 같은 코인";default:return`${{in:"입금",trade:"다른 거래",out:"송금"}[e.kind]} ${Xt(t.minutes)} 뒤${t.clue==="alone"?", 다른 이용자가 거의 없던 때":""}`}},why:e=>{const t=dn(e);return Ce.eye.reason(e)+(t?` ${Ce.eye.inside[t]}`:"")},inside:{in:"다른 AnomaPay 계좌에서 온 돈이라면, 들어온 것이 남에게 보이지 않습니다.",out:"다른 AnomaPay 계좌로 보낸 돈이라면, 나간 것이 남에게 보이지 않습니다.",both:"AnomaPay 계좌끼리 주고받은 돈이라면 남에게 보이지 않습니다."},reason:e=>{const{about:t,unsure:n,within:o,way:[s,...a]}=e,r=wt(e);if(!s)return o?"다른 AnomaPay 계좌에서 온 돈입니다. 그 계좌에 언제 들어갔는지는 여기서 알 수 없습니다.":"들어온 돈을 본 적이 없어서 비교할 수 없습니다.";const{earlier:i,later:d,tie:c}=s,u=t!=="now",v=Xt(c.minutes),C=u?"그사이":"돈이 들어간 뒤로";if(c.clue==="crowd")return`${C} 다른 이용자들의 입금, 송금, 거래가 ${ht(c.others)}건쯤 있었습니다. ${r?Ce.eye.able(...r,u):"그중 비슷해 보이는 것만 숨는 데 도움이 됩니다."}`;if(i.kind==="trade"&&d.kind==="out"&&t==="trade")return c.clue==="number"||c.clue==="size"||c.clue==="most"?`그 거래로 받은 돈이 그 뒤${n.includes("out")?"에":" 어떤 주소로"} 나갔습니다.`:`${v} 뒤에${n.includes("out")?"":" 어떤 주소로"} 돈이 나갔습니다.`;if(a.length||i.kind!=="in"){const L=`그 ${i.kind==="in"?"입금은":i.kind==="out"?"송금은":it(i)==="buy"?"구매는":"판매는"} 누가 했는지 ${a.every(F=>F.tie.level==="easy")?"쉽게 알 수 있습니다":"짐작으로 맞힐 수도 있습니다"}.`;return c.clue==="most"?`${Ce.eye.able(d,c.able,u)} ${c.able?"":`그래서 ${Ce.eye.same(s)}은 누구나 알 수 있고, `}${L}`:`${Ce.eye.clue(s)}입니다. ${L}`}switch(c.clue){case"most":return`${Ce.eye.able(d,c.able,u)} 기다려도 달라지지 않습니다.${d.paid?.symbol===J?" 금액을 줄여야 합니다.":""}`;case"number":return`${Ce.eye.clue(s)}입니다. 그런 숫자는 아무리 오래 기다려도 다시 찾아낼 수 있습니다.`;case"soon":return u?`돈이 들어가고 겨우 ${v} 뒤였습니다.`:`돈이 들어간 지 겨우 ${v} 됐습니다.`;case"alone":return u?`돈이 들어가고 ${v} 뒤였는데, 세어 보니 그사이 AnomaPay를 쓴 다른 이용자가 거의 없습니다.`:`돈이 들어간 지 ${v} 됐고, 세어 보니 그 뒤로 AnomaPay를 쓴 다른 이용자가 거의 없습니다.`;case"few":return c.others===void 0?`${C} 다른 이용자들이 얼마나 썼는지 지금은 알 수 없습니다.`:`${C} 다른 이용자들의 입금, 송금, 거래가 ${ht(c.others)}건쯤뿐이라 많지 않습니다.`;default:return`${Ce.eye.clue(s)}이라서 단서가 됩니다.`}},more:e=>`다른 거래 ${e}건은 누가 했는지 쉽게 알 수 있습니다.`,same:e=>({sold:"산 사람과 판 사람이 같다는 것",traded:"두 거래를 같은 사람이 했다는 것",sent:"그 거래를 한 사람이 보냈다는 것"})[Qs(e)],twin:e=>{const t=Ce.eye.clue(e);return`${e.tie.clue==="most"?Oo(e.later,"so"):`${t}${t.endsWith("전부")?"라서":"이라서"}`}, ${Ce.eye.same(e)}은 누구나 알 수 있습니다.`},short:e=>{const{level:t,way:n,twin:o}=e,s=o&&t!=="easy"?Ce.eye.twin(o):"";if(!n.length)return[s,""];const a={easy:"누가 했는지 쉽게 알 수 있습니다.",possible:"누가 했는지 짐작으로 맞힐 수도 있습니다.",hard:"누가 했는지 알기 어렵습니다."}[t];return t==="hard"?[a,s?`다만 ${s}`:wt(e)?Ce.eye.able(...wt(e),!1):""]:[a,[Ce.eye.provided(e),s||Ce.eye.brief(n[0])].filter(Boolean).join(" ")]},provided:e=>{const t=dn(e);return t?{in:"보통 주소에서 온 돈이라면 그렇습니다.",out:"보통 주소로 보낸 돈이라면 그렇습니다.",both:"보통 주소와 주고받은 돈이라면 그렇습니다."}[t]:""},brief:e=>{const{earlier:t,later:n,tie:o}=e;return o.clue==="most"?Ce.eye.able(n,o.able,!1):t.kind!=="in"||o.clue==="number"||o.clue==="size"?`${Ce.eye.clue(e)}입니다.`:o.clue==="soon"?`돈이 들어간 지 ${Xt(o.minutes)}밖에 안 됐습니다.`:o.clue==="alone"?"돈이 들어간 뒤로 다른 이용자가 거의 없습니다.":o.others===void 0?"그 뒤로 다른 이용자들이 얼마나 썼는지 지금은 알 수 없습니다.":`돈이 들어간 뒤로 다른 이용자들의 입금, 송금, 거래가 ${ht(o.others)}건쯤뿐입니다.`},unreal:e=>`${e===void 0?"":`${Xt(e)} 전에 넣은 `}진짜 돈이라면:`}},ot={en:Ee,ko:Ce},Js={maxPerTrade:100,maxPerDay:300,stopLossPct:10,takeProfitPct:50},Vn={maxPerTrade:[30,50,100,300],maxPerDay:[100,300,500,1e3],stopLossPct:[5,10,20,30],takeProfitPct:[20,50,100,200]},ea=(e,t)=>Object.hasOwn(Vn,e)&&(t===null||typeof t=="number"&&t>0&&(e==="stopLossPct"?t<100:t<=1e6));function Jr(e,t){const n=t.normalize("NFKC").trim().toLowerCase().replace(/(?<=\d),(?=\d{3}(?!\d))/g,""),[,o,s,a]=/^(?:[-+−]\s?)?(\$?)\s?(\d+(?:\.\d+)?)\s?(%|\$|usdt|usd|dollars?|bucks?|percent|pct|달러|불|퍼센트|프로)?$/.exec(n)??[];if(s===void 0)return;const r=a!==void 0&&/^(?:%|percent|pct|퍼센트|프로)$/.test(a);return(e==="maxPerTrade"||e==="maxPerDay"?r:o!==""||a!==void 0&&!r)?void 0:Number(s)}function Co(e,t,n){const o=(s,a)=>a!==null&&s-a>.001;if(o(t,e.maxPerTrade))return{rule:"maxPerTrade",limit:e.maxPerTrade};if(o(n+t,e.maxPerDay))return{rule:"maxPerDay",limit:e.maxPerDay}}const Lo=1e-9,ei=.05;function ti(e,t,n){const o=[];for(const s of t){const a=n(s.symbol);if(a===void 0||s.amount<=0||s.cost<ei)continue;const r=s.amount*a,i=(r/s.cost-1)*100,d={symbol:s.symbol,cost:s.cost,value:r,changePct:i};e.stopLossPct!==null&&!s.alerted&&i<=Lo-e.stopLossPct?o.push({line:"stop",...d}):e.takeProfitPct!==null&&!s.cheered&&i>=e.takeProfitPct-Lo&&o.push({line:"profit",...d})}return o}function ni(e,t,n){return t.flatMap(o=>{const s=n(o.symbol);if(s===void 0||o.cost<=0)return[];const a=(o.amount*s/o.cost-1)*100;return o.alerted&&a>-(e.stopLossPct??0)/2?[{symbol:o.symbol,line:"stop"}]:o.cheered&&a<(e.takeProfitPct??0)/2?[{symbol:o.symbol,line:"profit"}]:[]})}function Ot(e,t){const n=e.filter(a=>a.symbol!==t.symbol),o=e.find(a=>a.symbol===t.symbol)??{symbol:t.symbol,amount:0,cost:0};if(t.side==="buy")return[...n,{symbol:t.symbol,amount:o.amount+t.amount,cost:o.cost+t.cash,alerted:!1,cheered:!1}];const s=Math.max(0,o.amount-t.amount);return s<=o.amount*1e-9?n:[...n,{...o,amount:s,cost:o.cost*(s/o.amount)}]}const ta=10*6e4,oi={account:void 0,cash:0,trail:void 0,syncedAt:void 0,extent:void 0,waitingTold:void 0,going:void 0,waitForCrowd:void 0,unsaid:void 0},si=50,ai=7*864e5;class ri{data={users:{},orders:{}};leaving=[];save(){}erase(){return!0}meet(t){const n=this.user(t);return this.has(t)||(this.data.users[String(t)]=n,this.save()),n}user(t){return this.has(t)?this.data.users[String(t)]:{id:t,rules:{...Js},cash:0,positions:[],spent:[]}}update(t,n){const o=this.user(t);return n(o),this.has(t)&&this.save(),o}has(t){return Object.hasOwn(this.data.users,String(t))}whenLeaving(t){this.leaving.push(t)}remove(t){delete this.data.users[String(t)];for(const n of Object.values(this.data.orders))n.userId===t&&delete this.data.orders[n.id];for(const n of this.leaving)n(t);return this.erase()}dropAccount(t){for(const n of Object.values(this.data.orders))n.userId===t&&!n.practice&&delete this.data.orders[n.id];return Object.assign(this.user(t),oi,{positions:[]}),this.erase()}users(){return Object.values(this.data.users)}putOrder(t){if(!this.has(t.userId))return;this.data.orders[t.id]=t;const n=Object.values(this.data.orders).filter(o=>o.userId===t.userId).sort((o,s)=>s.createdAt-o.createdAt);for(const{id:o}of n.slice(si))delete this.data.orders[o];this.save()}dropOldOrders(t){const n=Object.values(this.data.orders).filter(o=>t-o.createdAt>ai);if(n.length){for(const{id:o}of n)delete this.data.orders[o];this.save()}}order(t){return Object.hasOwn(this.data.orders,t)?this.data.orders[t]:void 0}count(t,n=1){this.data.counts={...this.data.counts,[t]:this.counted(t)+n}}counted(t){return this.data.counts?.[t]??0}get settings(){return this.data.settings}keepSettings(t){this.data.settings=t,this.save()}awaits(t){return(this.user(t).going??[]).some(n=>n.state==="handed"||n.state==="going"||n.state==="unknown")}pending(t){return Object.values(this.data.orders).filter(n=>n.userId===t&&n.status==="pending")}updateOrder(t,n){const o=this.order(t);if(o)return n(o),this.save(),o}}const na=e=>Array.from(crypto.getRandomValues(new Uint8Array(e)),t=>t.toString(16).padStart(2,"0")).join(""),ii=()=>na(9),Do=()=>na(4),ze="+",yo=(e,t)=>({buttons:[[e,t]],yes:e.data,no:t.data}),oa=e=>[...e].reduce((t,n)=>t+(/\p{Script=Hangul}|\p{Extended_Pictographic}/u.test(n)?2:1),0);function Xn(e){const t=[];for(const n of e){const o=t.at(-1);o?.length===1&&[...o,n].every(s=>oa(s.text)<=18)?o.push(n):t.push([n])}return t}const ci=(e,t)=>Array.from({length:Math.ceil(e.length/t)},(n,o)=>e.slice(o*t,(o+1)*t)),sa=(e,t)=>Promise.race([Promise.resolve(t).catch(()=>{}),new Promise(n=>void setTimeout(()=>n(void 0),e).unref?.())]),gt=ta/6e4,$t=e=>`██████ (${e})`,se=e=>`${Ge(e)} USDT`,re=e=>K(e.shelf==="stock"?`${e.name} (${e.symbol})`:e.short===e.name?e.short:`${e.name} (${e.short})`),ln=(e,t)=>K(vs(e,t)),un=e=>oa(Te(e))>12?e.short:Te(e),aa=e=>e.slice(0,3).map(t=>K(Te(t))).join(", "),We=e=>`${mt.cash(e)} USDT`,hn=(e,t)=>K(`${mt.amount(e)} ${t.short}`),kt=e=>se(Math.ceil(e*100*(1-1e-12))/100),Wt=e=>e<.02?Number((e*100).toPrecision(2)):Math.round(e*100),st=e=>Xe(Math.abs(e)).replace("+",""),ra=(e,{symbol:t})=>/\d/.test(e)||["en","ko"].flatMap(n=>[t,Je(t,n).short,Je(t,n).name]).some(n=>e.toLowerCase().includes(n.toLowerCase())),pn={en:"My disk does not take the change at the moment, so an older copy still lies there. I try again every minute until it is gone.",ko:"지금 제 디스크에 쓸 수가 없어서 예전 사본이 아직 남아 있습니다. 지워질 때까지 1분마다 다시 해 보겠습니다."},vt={en:e=>`1. Open a new account in the wallet’s settings.
2. Open ${e?"the old one":"this one"} again, also in the settings.
3. Press “Send”, choose “My other account on this phone” and send everything, coin by coin.`,ko:e=>`1. 지갑 설정에서 새 계좌를 만드세요.
2. 설정에서 ${e?"전에 쓰던":"이"} 계좌를 다시 여세요.
3. “보내기”를 누르고 “이 폰의 내 다른 계좌”를 골라, 코인을 하나씩 전부 보내세요.`},di=300*864e5,Zn=(e,t,n,o=e)=>_t(n,{timeZone:t,...o-e>di&&{year:"numeric"},month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(e),li=(e,t,n,o)=>t?Zn(e,t,n,o):`<tg-time unix="${Math.floor(e/1e3)}" format="Dt">${Zn(e,"UTC",n,o)} UTC</tg-time>`,ui=(e,t,n)=>_t(n,{timeZone:t,timeZoneName:"long"}).formatToParts(e).find(o=>o.type==="timeZoneName").value,mn={en:`

Try <code>buy $10 PEPE</code>, <code>sell all PEPE</code> or <code>balance</code>.`,ko:`

<code>페페 10달러 사</code>, <code>페페 전부 팔아</code>, <code>잔고</code>처럼 보내 보세요.`},at=({paid:e,got:t})=>`${nt(K(e))} → ${K(t)}`,Tt={b:{...ot.en.b,tryIt:"🧪 Try it with pretend money",openReal:"Open a real account",otherLang:"한국어",buy:"Buy",sell:"Sell",balance:"Balance",eye:"What others see",alerts:"Price alerts",plans:"Scheduled buys",add:"Deposit",out:"Send",more:"More",settings:"Settings",help:"Help",wallet:"Open my wallet",menu:"← Menu",back:"← Back",practiceOn:"🧪 Practice",practiceOff:"Leave practice",topUp:"+100 pretend USDT",approve:"Approve",approveOnPhone:"Approve in my wallet",cancel:"Cancel",again:"Try again",words:"Write down my 24 words",moveIn:"Move it into my hidden account",openDeposit:"Open the deposit screen",openSend:"Open the send screen",eyeOnPhone:"Open in my wallet",search:"Find my address",publicRecord:"Public record",sellAll:"Sell all",sellHalf:"Sell half",keep:"Keep it",skip:"Skip this time",buyNow:"Buy now",onceMore:"Buy once more",stopPlan:"Stop these buys",alertMe:"Alert me instead",newAlert:"+ New alert",newPlan:"+ New scheduled buy",memes:"Memecoins",stocks:"Stocks",coins:"Coins",all:"All",most:"Nearly all",tradeList:"What can I trade?",changeLimit:"Change my limits",lines:"When a coin falls or rises",perTrade:"Per buy",perDay:"Per day",fall:"When it falls",rise:"When it rises",noLimit:"No limit",off:"Off",cover:"Cover amounts",uncover:"Show amounts openly",stopWaiting:"Stop waiting",wasMe:"It was me",notMe:"That was not me",forget:"Delete everything",myData:"Delete my data",yes:"Yes, that is right",no:"No",up:e=>`Up ${e}%`,down:e=>`Down ${e}%`,claudeNow:"Ask Claude",claudeNo:"No, thanks",claudeOn:"Let Claude help",claudeOff:"Stop asking Claude",questions:"Questions",moreQuestions:"More questions",history:"Open my history"},buyFor:e=>`Buy for ${se(e)}`,planFor:e=>`Schedule ${se(e)}`,practiceTag:`🧪 <i>Practice</i>

`,start:e=>`<b>Everyone sees the trade. Not who made it.</b>

You trade on BNB Chain inside AnomaPay, a private payment system. An ordinary trading bot puts your wallet address into the public record. This one does not.

• Memecoins, stock tokens, gold
• I tell you how well you are hidden
• I watch prices and speak first
• Nothing moves until you approve it`+(e?`

<i>This copy of the bot runs in practice mode only.</i>`:""),noAccount:"You have no account here yet. Open a real one, or try it with pretend money first.",practiceOn:e=>`🧪 <b>Practice is on</b>

You have ${mt.cash(e)} pretend USDT. Prices are real, the money is not, and nothing is really bought or sold.

Tap a coin to buy it, or type <code>buy $10 PEPE</code>.`,practiceToppedUp:e=>`You now have ${mt.cash(e)} pretend USDT.`,practiceOff:"Practice is off. Your practice money stays where it is: send <code>practice</code> to go back.",accountOpen:`✅ <b>Your account is open (step 1 of 3)</b>

The key that moves money is on this phone and nowhere else. I hold view-only keys. They show me everything that happens in this account, so I can warn you in time, but I can never spend your money.

<b>Next:</b> write down your 24 words. If this phone or this bot is ever gone, they are the only way back to your money. Then put in a little USDT.`,accountHere:`✅ <b>I am now watching this account</b>

It is the one that is open in your wallet. I hold view-only keys. They show me everything that happens in it, so I can warn you in time, but I can never spend your money.

If this was not you, somebody else is using your Telegram: look at the list of devices in Telegram’s settings.`,accountChanged:`🔄 <b>Did you switch accounts?</b>

I am now watching the one that was just opened in your wallet. It has a deposit address of its own. The old account and its money are still there: its 24 words open it.

If this was not you, somebody else is using your Telegram: look at the list of devices in Telegram’s settings.`,languageSet:"English from now on.",menu:`<b>What would you like to do?</b>

Tap a button, or just type:
<code>buy $10 PEPE</code>
<code>sell half PEPE</code>
<code>alert BNB above 1000</code>
<code>buy $5 BNB every day at 9</code>
<code>what are the fees?</code>`,more:e=>`<b>More</b>

The settings hold your limits and when I speak first.${e?"":" Practice runs on pretend money."}`,help:e=>`<b>What you can type</b>

<code>buy $10 PEPE</code>: for 10 USDT
<code>sell half PEPE</code>
<code>alert BNB above 1000</code>
<code>buy $5 BNB every day at 9</code>

Or just a word: <code>balance</code>, <code>others see</code>, <code>deposit</code>, <code>send</code>, <code>limits</code>, <code>coins</code>, <code>practice</code>

I can only look and ask. An order goes out when you approve it in your wallet.

Telegram keeps chats with bots on its servers, so it could read this one.`+e+`

<i>Unofficial and open source, not made by Anoma, AnomaPay, Binance or Telegram. The bot takes no fee; AnomaPay does.</i>`,unclear:`I did not understand that.${mn.en}`,noWord:e=>`“${K(e)}” is not a coin on AnomaPay’s list, and no word that I know.${mn.en}`,noAddress:(e,t)=>`${K(e)} is not the address of a coin on AnomaPay’s list, so there is nothing to trade there.${t?`

If it belongs to somebody you want to pay, open “Send” in your wallet and paste it.`:""}`,noLink:"I do not know the coin behind that link, so it is probably not on AnomaPay’s list. To be sure, type its name.",noToken:e=>`${e?`“${K(e)}” is not`:"That is not"} on AnomaPay’s list, so it cannot be traded there.`,notTradable:e=>`${K(e)} can be held and sent inside AnomaPay, but not traded there right now.`,cashToken:"USDT is the money you trade with. Which coin would you like to buy or sell?",noAmount:"How much? For example <code>buy $10 PEPE</code> spends 10 USDT, and <code>alert PEPE -10%</code> waits for a 10% fall.",oneAtATime:`One order at a time, please: one coin, bought with USDT or sold for USDT.

For example <code>sell all PEPE</code>, and when that is done <code>buy $20 Tesla</code>.`,onlyUsdt:"All amounts are in USDT. One USDT is about one dollar, so <code>buy $10 PEPE</code> spends about 10 dollars.",onlyTimes:`I can ask you to buy one coin for a fixed amount, every day, every week or every month (from the 1st to the 28th). Nothing else runs on a schedule.

<code>buy $5 BNB every day at 9</code>
<code>buy $20 Tesla every Monday at 8pm</code>
<code>buy $50 gold every month on the 15th</code>`,alone:"I never trade by myself. I can tell you when a price is reached, and then you decide. Type for example <code>alert BNB above 1000</code>.",notAlone:"I never trade by myself. I tell you as soon as the price is there, and then you decide.",unsure:e=>`<b>Did I read that right?</b>

${e}`,wish:{buy:(e,t)=>`Buy ${re(e)} for ${se(t)}`,sell:(e,t)=>`Sell ${t>=1?"all":`${Number((t*100).toFixed(1))}%`} of your ${re(e)}`},oddWords:e=>`

Words I do not know: ${e.slice(0,5).map(t=>`“${K(t.slice(0,30))}”`).join(", ")}`,readByClaude:`

<i>I could not read your sentence, so Claude read it for me.</i>`,claudeToo:`

<i>I asked Claude as well. That did not help.</i>`,claudeAsk:`

May I ask Claude, an AI made by Anthropic, when I cannot read a sentence? Only that sentence goes there, exactly as you typed it, without your name or account. You can change this under Help.`,claudeOn:e=>`From now on I ask Claude when I cannot read a sentence.${e?" Please type yours again.":""}`,claudeOff:"All right. Nothing you type goes to Claude.",helpClaude:e=>`

<blockquote expandable><b>${e?"A sentence I cannot read goes to Claude":"May a sentence I cannot read go to Claude?"}</b>
Claude is an AI made by Anthropic. ${e?"Only that sentence goes there":"If you allow it, only that sentence goes there"}, just as you typed it, without your name or account. What looks like secret words, a key or an address never does.</blockquote>`,typedYes:e=>`Please press “${e}” below. A typed yes does not count, so that nothing happens by mistake.`,typedYesTo:"If something is waiting for your yes, please press its button. A typed yes does not count, so that nothing happens by mistake.",nothingOpen:`No order is waiting, so nothing will be traded.

Price alerts and scheduled buys can be stopped in their lists.`,tooLate:"It is already on its way and cannot be stopped. I will tell you here when it is done.",thanks:"You are welcome.",secret:(e,t,n)=>`🔒 <b>That looked like ${e==="words"?"secret words":"a secret key"}. ${t?"I deleted your message":"Please delete your message"}${n?"s":""}${t?"":" now"}</b>

I kept nothing. But chats with bots pass through Telegram’s servers, so ${e==="words"?"they":"it"} may no longer be secret.${e==="key"?`

If it was only the number of a transaction, all is well.`:""}

<b>If ${e==="words"?"they belong":"it belongs"} to an account of yours, move your money to a new one:</b>
${vt.en(!0)}

Type such a secret only in the wallet itself. I never ask for it.`,maybeWords:`I did not understand that. Try <code>buy $10 PEPE</code> or <code>balance</code>.

If these were secret words of an account, delete your message now and type them only in the wallet itself. I passed nothing on.`,oldButton:"That button no longer works.",pressIt:"Please press this button. Typing it does not open anything.",tooFast:"That was a lot at once. Please try again in a few seconds.",onlyText:"I can only read text. Type for example <code>buy $10 PEPE</code>, or tap Menu.",yourId:e=>`Your Telegram ID is <code>${e}</code>. If you run this bot, put it into OPERATOR_CHAT_ID to be told when something breaks.`,questions:`<b>Questions</b>

Tap one, or just type yours.`,asks:{what:"What is this bot?",private:"Is it private?",safe:"Is my money safe?",words:"If I lose my phone",cost:"What does it cost?",time:"How long it takes",where:"Who can use it?",gone:"If it all stops",stocks:"Are stocks real?",advice:"What should I buy?",history:"My history"},answers:{what:`<b>What is this bot?</b>

A trading bot that does not give away who trades. Your trades run inside AnomaPay, a private payment system by Anoma: everyone can see them in the public record, but not whose they are. Each time I tell you how well you are hidden, and I speak first when a price moves.

I am unofficial and open source, not made by Anoma, AnomaPay, Binance or Telegram. All of the code is public:
${rt.replace("https://","")}`,private:`<b>Can others tell that it was me?</b>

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

If I stop: your money is in AnomaPay, not with me. Your 24 words open the same account in any browser, without me. Without them it would be out of reach, because inside Telegram only this bot can get at the key on your phone.

If AnomaPay stops: nobody can trade or take money out until it runs again. In November 2026 it froze accounts for a time while a fault was being repaired. Put in only what you can wait for.`,stocks:`<b>Are the stock tokens real shares?</b>

No. Each is a token made to follow the share price, not the share itself.

You buy and sell them here like any coin: for USDT, and without your address in the record.`,advice:`<b>What should I buy?</b>

That is for you to decide. I give no advice, and I do not know where a price goes.

I can show you what there is to trade, and tell you when a price moves.`,history:`<b>Where is my history?</b>

In the wallet, under “History”: every deposit, payment and trade, with its time.

For your own records, or for taxes, you can copy it there as a table.`},aboutCoin:(e,t)=>`${e.emoji} <b>${re(e)}</b>
${t===void 0?"No price at the moment":`Price now ${ke(t)} USDT`}

${e.shelf==="stock"?`A token made to follow the share price, not the share itself.

`:""}I can tell you the price, and when it moves. Whether it is worth buying is for you to decide.`,list:(e,t,n)=>`<b>What you can trade</b>

<b>Memecoins</b>
${e}

<b>Stock tokens</b>
${t}

<b>Coins</b>
${n}

You buy and sell everything with USDT on BNB Chain.`,pickCoin:e=>`<b>What would you like to buy${e===void 0?"":` for ${se(e)}`}?</b>`,pickAlertCoin:"🔔 <b>Which coin should I watch?</b>",pickWay:(e,t)=>`${e.emoji} <b>${re(e)}</b>

Shall I tell you when it has risen by ${t}%, or when it has fallen by ${t}%?`,pickAlertLine:(e,t)=>`${e.emoji} <b>${re(e)}</b>
Price now ${ke(t)} USDT

How far must it move before I tell you? Tap one, or type a price or a percentage.`,pickPlanCoin:"🗓️ <b>What would you like to buy regularly?</b>",pickPlanAmount:e=>`${e.emoji} <b>${re(e)}</b>

How much each time? Tap an amount, or type your own.`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${se(t)} of ${re(e)}</b>

How often should I ask? For another time, type for example <code>buy ${Ge(t)} ${K(e.short)} every Friday at 21:30</code>.`,orMany:(e,t,n)=>`

I read ${Qe(t)} as USDT. ${Qe(t)} ${K(e.short)} would cost about ${se(n)}.`,soMany:(e,t,n)=>`

${Qe(t)} ${K(e.short)} would cost about ${se(n)}. I take orders in USDT${n/t<5?"":", and you can buy less than one"}.`,pickAmount:(e,t,n,o="")=>`${e.emoji} <b>${re(e)}</b>
${t===void 0?"":`Price now ${ke(t)} USDT
`}You have ${We(n)} to spend${o}

How much would you like to spend? Tap an amount, or type your own. Round ones are common, so they stand out less.`,dayUsedUp:(e,t,n,o)=>`${e.emoji} <b>${re(e)}</b>${t===void 0?"":`
Price now ${ke(t)} USDT`}

Your limit is ${se(n)} per day, and you have spent ${se(o)} today. You can buy again tomorrow, or change the limit.`,pickSell:e=>`<b>What would you like to sell${e===void 0?"":e>=1?" all of":` ${Number((e*100).toFixed(1))}% of`}?</b>`,nothingToSell:"You have nothing to sell yet.",noneTraded:"What you have cannot be sold through me right now: it is not on my list of the coins that AnomaPay trades. It stays in your account. Your wallet has the newest list.",soMuch:(e,t)=>`

${e} is ${t>1?"more than you have":t<.001?"less than 0.1% of that":`about ${Wt(t)}% of that`}.`,pickShare:(e,t,n,o="")=>`${e.emoji} <b>${re(e)}</b>
You have ${hn(t,e)}${n===void 0?"":`, worth ${We(n)}`}${o}

How much would you like to sell? Tap one, or type for example 30%.

Exactly what you bought, or half of it, is easy to recognise, so I round the amount. Only “All” stays exact: to hide better, choose “Nearly all”.`,notHeld:e=>`You have no ${re(e)}.`,buyCard:(e,t,n,o,s)=>`<b>Buy ${re(e)} with ${se(t)}</b>

${e.emoji} about ${ln(n,e)}
Price ${ke(o)} USDT

Nothing is bought until you approve${s?" in your wallet":""}. You have ${gt} minutes, and the price is checked again when you approve.`,sellCard:(e,t,n,o,s,a)=>`<b>Sell ${n>=1?"all":`${Wt(n)}% of`} your ${re(e)}</b>

${e.emoji} ${ln(t,e)}${n>=1?"":" (rounded)"}
💵 about ${se(o)}${s===void 0?"":`
${Xe(s)} compared with what you paid`}

Nothing is sold until you approve${a?" in your wallet":""}. You have ${gt} minutes, and the price is checked again when you approve.`,paused:"AnomaPay has paused its service on BNB Chain for now. Your money is where it was. Please try again later.",noPrice:(e,t)=>t?`I have had no price for ${re(e)} since ${t}. Please try again later.`:`I could not get a price for ${re(e)} just now. Please try again in a moment.`,crumb:e=>`What you have of ${re(e)} is worth less than AnomaPay’s fee of about 0.03 USDT. A trade would leave nothing of it.`,tooLittle:(e,t)=>`You have ${We(e)} to spend, and this order needs ${kt(t)}.`,overTrade:(e,t)=>`Your limit is ${se(e)} per buy, and this one is ${kt(t)}.`,overDay:(e,t,n)=>`Your limit is ${se(e)} per day. You have spent ${se(t)} today, and this buy would make it ${kt(n)}.`,noOrder:"No order was made. ",noPlan:"Nothing was scheduled. ",orderGone:"I cannot find that order.",orderClosed:"That order is already closed.",orderExpired:`The ${gt} minutes are over and the price may have moved. Try again to get a new one.`,orderChanged:"Your balance or your limits changed after I showed this order, so it was not made.",approveOnPhone:"Real orders are approved in your wallet: press the button under the order.",cancelled:"Cancelled. Nothing was traded.",cancelledRest:"Cancelled. What you approved before that is already on its way, though, and cannot be stopped. I will tell you here when it is done.",sent:(e,t)=>`📨 <b>Your order is on its way</b>
${ue(Tt.step[t==="buy"?"buying":"selling"](e))}

AnomaPay is now hiding who traded. That takes about a minute. You can close the wallet: I will tell you here when it is done.`,unknownOutcome:(e,t,n)=>`⏳ <b>No result yet for your order</b>
${ue(Tt.step[t==="buy"?"buying":"selling"](e))}

<b>Please do not order it again.</b> It could happen twice. Your money is not lost: either the trade went through, or your account is as it was.

${n?"AnomaPay did take the order. I will tell you here as soon as I can see how it ended.":"The connection broke while the order was being sent to AnomaPay, so it may or may not have arrived. I keep checking and will tell you here how it turned out."}`,failed:(e,t,n)=>`⚠️ <b>Your ${t==="buy"?"purchase":"sale"} did not go through</b>
${ue(re(e))}${n?`

${ra(n,e)?ue(K(n)):K(n)}`:""}`,step:{buying:e=>`Buying ${re(e)}`,selling:e=>`Selling ${re(e)}`,sending:e=>`Sending ${K(e)}`,adding:e=>`Moving ${K(e)} into your hidden account`},lost:(e,t)=>`⚠️ <b>No sign of it after ${t} minutes</b>
${ue(e)}

I treat it as not done and have stopped waiting. Your balance shows what you really have.`,done:e=>`✅ <b>Your ${e==="buy"?"purchase":"sale"} is done</b>`,receipt:(e,t)=>ue(at(e)+(t===void 0?"":`, ${Xe(t)} compared with what you paid`)),cashLeft:(e,t)=>`
AnomaPay fee: ${ue(e)}
Left to spend: ${ue(We(t))}`,inPublic:(e,t=!1)=>`

👁️ ${e?"What others would see of a real trade":"What others see"}
<blockquote>Coin, amount, time: public
Trader: ${$t("hidden")}${t?`
An ordinary bot: your address`:""}</blockquote>${t&&e?`
<i>${ot.en.shortened}</i>`:""}`,recordNote:"<i>If you open the public record, BscScan sees your IP address and which trade you look at.</i>",elsewhere:(e,t)=>`❓ <b>A ${e==="buy"?"purchase":"sale"} was made. Was that you?</b>
${ue(at(t))} (fee included)

${Tt.notThroughMe}`,swapped:e=>`❓ <b>Coins were swapped. Was that you?</b>
${ue(at(e))} (fee included)

${Tt.notThroughMe}`,notThroughMe:"This was done with your account but not through me, perhaps on another device. If that was you, all is well. <b>If not, press the button below at once.</b>",wasMe:"All right. I keep watching.",notMe:`⚠️ <b>Then somebody else knows your 24 words. Move your money now.</b>

${vt.en()}`,arrived:(e,t,n,o)=>`💵 <b>Now in your hidden account</b>
${ue(se(e)+(Math.abs(t-e)<.01?"":`. You have ${We(t)} to spend.`))}

👁️ ${o?"A stranger can see that this money came in. If you trade right away, that trade is":"If it came from an ordinary address, a stranger can see that. A trade right away is then"} easy to link to you. Once other users have used AnomaPay too, it gets harder.`+(n?`

<b>Last of 3 steps:</b> make a first small trade in a few hours. Shall I tell you when you are better hidden?`:""),arrivedCoin:(e,t)=>`📥 <b>${t==="nothing"?"An unknown coin":"A coin"} has arrived</b>
${ue(nt(K(e)))}

`+{price:"To tell you about gain and loss, I count it as bought at the price of this moment.",name:"I could not get a price for it just now, so I cannot tell you about gain and loss.",nothing:"I cannot say what it is called, how much it is or what it is worth. If you do not know where it came from, leave it alone."}[t],sentOut:(e,t)=>`✅ <b>Your payment went through</b>
${ue(nt(K(e)))}

👁️ ${t?"A stranger can see the amount and the address it went to. No record says that it came from you, but if the amount matches a deposit or a sale of yours, they can guess.":"A stranger cannot see who paid whom, or how much."}`,leftUnasked:e=>`⚠️ <b>Did you send this money?</b>

${ue(nt(K(e)))} left your hidden account, and your wallet did not tell me about it. If you sent it yourself, all is well.

<b>If not, somebody else knows your 24 words. Move your money now.</b>
${vt.en()}`,waiting:e=>`📥 <b>Your deposit has arrived</b>

${ue(se(e))} is still at your deposit address, where everyone can see it. The next screen moves it into your hidden account.`,deposit:e=>`➕ <b>Deposit</b>

1. Open the deposit screen. Your deposit address is only there. Never trust one that is written in a chat.
2. Send USDT to it on <b>BNB Chain (BEP20)</b>, from an exchange or any wallet.${e?" <b>The first time only</b>, send a tiny bit of BNB there too: the network fee takes about a cent of it.":""}
3. I tell you here when it has arrived. One tap in the wallet then moves it into your hidden account.

👁️ A stranger can see what arrives at that address, and that it goes on into AnomaPay. Your trades after that carry no address.`,depositPractice:"In practice you get pretend money instead of making a deposit. In a real account, the deposit screen would open here.",withdraw:`📤 <b>Send money</b>

You do this in your wallet. I cannot move money.

• To an ordinary address (0x…), it goes out on <b>BNB Chain (BEP20)</b>. If it belongs to an exchange, first check that it takes the coin there. BNB arrives as WBNB, which is another coin to an exchange. A stranger can see the amount and that address.
• To another AnomaPay account, a stranger cannot see who paid whom, or how much.

Tip: do not send it back to the wallet you paid in from. That would show everyone that both are yours.`,withdrawPractice:`📤 <b>Send money</b>

You do this in your wallet. Pretend money does not really leave, but you can see what a stranger would see: the amount and the address if you send to an ordinary address; not who paid whom, or how much, if you send to another AnomaPay account.`,balanceUnread:"I have not been able to read your balance yet. Please try again in a moment.",balance:(e,t,n,o,s)=>`💰 <b>${We(e)}</b>${n?`
<i>without the coins that have no price right now</i>`:""}

${t.join(`
`)}${s?`

${s}`:""}

👁️ Others see: ${$t("hidden")}${o?`

<i>Read ${o} minutes ago</i>`:""}`,soonBought:e=>`What you just bought (${K(Te(e))}) usually shows up here within a minute.`,soonSold:"The money from your sale usually shows up here within a minute.",cashLine:e=>`💵 Cash: ${We(e)}`,holding:(e,t,n,o)=>`${e.emoji} ${K(Te(e))}: ${n===void 0?`${hn(t,e)} (no price right now)`:`${We(n)}${o===void 0?"":`, ${Xe(o)}`}`}`,nameless:e=>`${e.emoji} ${e.short}: not on my list of coins, so I cannot say how much it is`,eye:{...ot.en.eye,title:"👁️ <b>What others see</b>",nothing:"Nothing about you is public yet.",estimate:e=>`<i>${e?`A rule of thumb from ${e.toLocaleString("en-US")} hidden records of others`:"A rule of thumb"}. It can be wrong.</i>`,canFind:"What a stranger can find",couldFind:"With real money, a stranger could find",line:(e,t)=>`
• ${e}  ${t}`,in:(e,t)=>t?`${K(e)} came in`:`an address put in ${K(e)}`,out:(e,t)=>t?`${K(e)} went out`:`an address was paid ${K(e)}`,onlyIf:{in:"if from an ordinary address",out:"if to an ordinary address"},trade:(e,t)=>`${at(e)}${t?" (fee included)":""}`,now:"right now",atAddress:e=>`${se(e)} at your deposit address`,left:e=>`
… and ${e} more. The wallet shows them all.`,hidden:`

Trader, balance: ${$t("hidden")}`,practice:`

<i>The first pretend money counts as put in a week ago. Practice never reaches the public record.</i>`,better:`<blockquote expandable><b>To hide better</b>
• Wait a while after a deposit. Once is enough, not before every trade.
• Trade round amounts such as 5, 10, 25 or 50.
• Keep amounts small. Everyone sees how much of each coin lies in AnomaPay in all.
• Do not sell or send exactly what you bought, or exactly half of it.
• Choose coins that other users have in AnomaPay, too.
• Never send money back to the wallet it came from.

I count records, not people: one busy person can leave many.</blockquote>`},search:{result:e=>(e?`🔎 <b>Your address is in this record</b>

That should never happen: anyone can tell that your last trade was yours. Please stop trading here and tell us:
${Ns.replace("https://","")}`:`🔎 <b>Your address is not in this record</b>

I read the whole public record of your last trade, and your deposit address is not in it.`)+`

I got the record from a public server. It knows that somebody looked at this trade, not who. If you open the record yourself, BscScan sees your IP address.`,silent:`🔎 <b>I could not look just now</b>

No public server has answered. Please try again in a moment.`},waitCrowdSet:e=>`🔔 <b>I will tell you</b>

${e===void 0?"I cannot say yet how long that takes.":`That can take ${e<=15?"up to about 12 hours":e<=30?"up to about a day":e<=54?"up to about two days":"several days"}.`} I wait until enough other users have used AnomaPay, and then up to 12 hours more, so that nobody can work out when I told you.`,notWaiting:"All right. I am not waiting any more.",goodMoment:e=>`👁️ <b>You are better hidden now</b>

Since your money came in, other users have made ${Qn(e)}. A trade is harder to link to you from here on. There is no hurry: the longer you wait, the harder it gets.`,noCount:e=>`👁️ <b>I cannot tell yet when you will be better hidden</b>

Since ${e} no public server has answered me, so I cannot count how much other users have used AnomaPay. I keep trying and will tell you once I know.

If you do not want to wait for that: the more time between your deposit and a trade, the better. A day is much better than an hour.`,late:e=>`<i>That was on ${e}. I could not tell you sooner.</i>`,stop:(e,t,n,o,s)=>`📉 <b>A coin is down ${s}% or more</b>
${ue(`${re(e)} is down ${st(t)} since you bought it. You paid ${se(n)}, now it is worth ${se(o)}.`)}

Sell? Nothing is sold until you approve.

You can change the ${s}% in the settings.`,profit:(e,t,n,o,s)=>`📈 <b>A coin is up ${s}% or more</b>
${ue(`${re(e)} is up ${st(t)} since you bought it. You paid ${se(n)}, now it is worth ${se(o)}.`)}

Take the profit? Nothing is sold until you approve.

You can change the ${s}% in the settings.`,kept:e=>`${re(e)} stays. I will stay quiet about it until the price has come halfway back, or you buy more.`,alerts:(e,t,n)=>{const o=[t!==null&&`falls ${t}%`,n!==null&&`rises ${n}%`].filter(Boolean).join(" or ");return`🔔 <b>Price alerts</b>

${e.length?`${e.join(`
`)}

Tap one below to delete it.`:"None yet."}

To add one, type <code>alert BNB above 1000</code> or <code>alert PEPE -10%</code>.${o&&`

I also tell you when a coin you bought ${o}.`}`},alertLine:(e,t,n)=>`${e.emoji} ${K(Te(e))} ${t} ${ke(n)} USDT`,alertShort:(e,t,n)=>`${un(e)} ${t} ${ke(n)}`,alertHead:`🔔 <b>I will tell you when it happens</b>

`,alertSet:(e,t,n)=>`${e}

Now ${ke(t)} USDT. ${st(n)==="0%"?"It is almost there.":`It has to ${n>0?"rise":"fall"} another ${st(n)}.`}`,alertPassed:(e,t)=>`${re(e)} is already there: ${ke(t)} USDT.`,alertFar:(e,t,n)=>`${e.emoji} <b>${re(e)}</b>

${ke(t)} USDT is far away from the price now, ${ke(n)} USDT. Is that the price you mean?`,untraded:`

AnomaPay does not trade this coin at the moment.`,alertHit:(e,t,n,o)=>`🔔 <b>${K(Te(e))} reached ${ke(t)} USDT</b>

Now ${ke(n)} USDT, ${Xe(o)} since you set this alert.

Nothing was traded.`,blind:(e,t)=>`⚠️ <b>I cannot watch some prices</b>
${ue(`${aa(e)}${e.length>3?` and ${e.length-3} more`:""}`)}

No price has come in since ${t}. Until it is back, I cannot send you price alerts or tell you when a coin you bought has fallen or risen a lot. After that I go on watching by myself.`,tooManyAlerts:e=>`I keep up to ${e} alerts. Please delete one first.`,when:ot.en.when,plans:e=>`🗓️ <b>Scheduled buys</b>

${e.length?`${e.join(`
`)}

Tap one below to stop it.`:"None yet."}

To add one, type <code>buy $5 BNB every day at 9</code> or <code>buy $20 Tesla every Monday at 8pm</code>.

I only ask. Every buy still needs your approval.`,planLine:(e,t,n)=>`${e.emoji} ${se(t)} of ${K(Te(e))}, ${n}`,planShort:(e,t,n)=>`${un(e)} ${se(t)}, ${n.every==="day"?"daily":n.every==="week"?Vs[n.weekday??1].slice(0,3):Zs(n.monthday??1)} ${ct(n.hour)}:${ct(n.minute)}`,planSet:(e,t,n,o)=>`🗓️ <b>I will ask you when it is time</b>

${e}
First time: ${t}${n?` (${K(n)})`:""}, or up to an hour later.${o}

Every buy still needs your approval.

👁️ The same amount at the same time, again and again, can be recognised as one person’s. So I ask at another minute each time. Change the amount now and then, too.`,countInUtc:`

I count in UTC until you have opened the wallet once. After that I count in your own time.`,planDue:(e,t,n,o)=>`🗓️ <b>Time for your scheduled buy</b>
${ue(`${e.emoji} ${se(t)} of ${re(e)}${o===void 0?"":`. Price now ${ke(o)} USDT`}`)}
${nt(n)}

Nothing is bought until you approve.`,planUntraded:e=>`🗓️ <b>Time for your scheduled buy, but it is not possible right now</b>
${ue(e)}

AnomaPay does not trade this coin at the moment. I will ask again next time.`,planMissed:(e,t)=>`🗓️ <b>A scheduled buy was missed</b>
${ue(e)}

Nothing was bought. I could not ask you on ${t}. I will ask again next time.`,planSkipped:"Skipped. I will ask again next time.",planGoing:"This scheduled buy is already on its way. I will tell you here when it is done.",planDone:e=>`This scheduled buy is already done: ${e}. I will ask again next time.`,planStopped:"Stopped. I will not ask for this one again.",tooManyPlans:e=>`I keep up to ${e} scheduled buys. Please stop one first.`,limit:e=>e===null?"no limit":se(e),settings:e=>`⚙️ <b>Settings</b>

Most per buy: ${e.trade}
Most per day: ${e.day}
Tell me when a coin falls: ${e.fall}
Tell me when a coin rises: ${e.rise}
Cover coins and amounts: ${e.covered?"on":"off"}

I take no order above your limits. If you buy in the wallet itself, it asks you once more.

Covered: what I send by myself shows coins and amounts only after a tap, so that nobody reads them on your lock screen. Price alerts are not covered.`,covered:"<i>I cover coins and amounts, so that nobody reads them on your lock screen. Tap to see them. You can change this in the settings.</i>",offWord:"off",ruleAsk:{maxPerTrade:"What is the most one buy may spend? (USDT)",maxPerDay:"What is the most all buys of one day may spend? (USDT)",stopLossPct:"How far may a coin fall below what you paid before I tell you?",takeProfitPct:"How far must a coin rise above what you paid before I tell you?"},ruleOwn:"Tap one, or type your own number.",ruleSet:`Changed.

`,forgetAsk:`<b>Delete everything I know about you?</b>

• your Telegram ID, language and time zone
• the addresses and view-only keys of your account, and the list of your trades
• your settings, alerts, scheduled buys and orders, and your pretend money

After that I can neither read your balance nor warn you.

Your money is not touched: the key to it is on your phone. This chat is kept by Telegram, so delete it there if you want it gone.`,forgotten:e=>(e?"<b>Done. I know nothing about you any more.</b>":`<b>Forgotten, but not yet erased</b>

${pn.en}`)+`

Your account and your money are still in your wallet. If you want me to watch it again, switch that on in the wallet’s settings.`,notWatching:e=>`<b>I no longer watch your account</b>

I deleted its view-only keys, so I can neither read your balance nor warn you.${e?"":` ${pn.en}`}

These keys cannot be changed. If you think that somebody copied them before, open a new account in the wallet’s settings and move your money there. You can switch me on again there, too.`,profile:{short:"Trade on BNB Chain without your address on it. The record shows the trade, not who made it. Unofficial, open source.",about:`Everyone sees the trade. Not who made it.

• Trades run inside AnomaPay, so the public record never says who traded
• The key that moves money stays on your phone. The bot can only look
• It speaks first: price alerts, scheduled buys, and when a coin you bought falls or rises a lot
• Try everything with pretend money

Unofficial open-source project, not made by Anoma, AnomaPay or Binance.`,commands:{start:"Menu",buy:"Buy",sell:"Sell",balance:"What I have",stranger:"What others see",alerts:"Price alerts",plans:"Scheduled buys",settings:"Limits and other settings",practice:"Practice with pretend money",language:"English / 한국어",help:"What you can type",forget:"Delete what the bot knows about me"},menuButton:"Wallet"}},Pt={b:{...ot.ko.b,tryIt:"🧪 가짜 돈으로 해 보기",openReal:"진짜 계좌 만들기",otherLang:"English",buy:"구매",sell:"판매",balance:"잔고",eye:"남이 보는 것",alerts:"가격 알림",plans:"예약 구매",add:"입금",out:"보내기",more:"더 보기",settings:"설정",help:"도움말",wallet:"내 지갑 열기",menu:"← 메뉴",back:"← 뒤로",practiceOn:"🧪 연습",practiceOff:"연습 끝내기",topUp:"가짜 돈 100 USDT 더",approve:"승인",approveOnPhone:"지갑에서 승인하기",cancel:"취소",again:"다시 해 보기",words:"24개 단어 적어 두기",moveIn:"비공개 계좌로 옮기기",openDeposit:"입금 화면 열기",openSend:"보내기 화면 열기",eyeOnPhone:"지갑에서 보기",search:"내 주소 찾아보기",publicRecord:"공개 기록",sellAll:"전부 판매",sellHalf:"절반 판매",keep:"그냥 두기",skip:"이번은 건너뛰기",buyNow:"지금 사기",onceMore:"한 번 더 사기",stopPlan:"예약 지우기",alertMe:"사지 말고 알림만",newAlert:"+ 알림 추가",newPlan:"+ 예약 추가",memes:"밈코인",stocks:"주식 토큰",coins:"코인",all:"전부",most:"거의 전부",tradeList:"살 수 있는 것 보기",changeLimit:"한도 바꾸기",lines:"내릴 때·오를 때 알림",perTrade:"한 번에",perDay:"하루에",fall:"내릴 때",rise:"오를 때",noLimit:"제한 없음",off:"끄기",cover:"금액 가리기",uncover:"금액 그대로 보이기",stopWaiting:"기다리지 않기",wasMe:"제가 보냈습니다",notMe:"제가 한 것이 아닙니다",forget:"모두 지우기",myData:"내 정보 지우기",yes:"네, 맞습니다",no:"아니요",up:e=>`${e}% 오르면`,down:e=>`${e}% 내리면`,claudeNow:"Claude에게 묻기",claudeNo:"묻지 않기",claudeOn:"Claude 도움 켜기",claudeOff:"Claude 도움 끄기",questions:"자주 묻는 것",moreQuestions:"다른 질문",history:"거래 내역 열기"},buyFor:e=>`${se(e)}어치 사기`,planFor:e=>`${se(e)}로 예약하기`,practiceTag:`🧪 <i>연습</i>

`,start:e=>`<b>거래는 보여도, 누군지는 안 보입니다.</b>

거래한 사람을 가려 주는 결제 시스템 AnomaPay 안에서 BNB Chain의 코인을 사고팝니다. 보통 거래 봇과 달리, 공개 기록에 지갑 주소가 남지 않습니다.

• 밈코인, 테슬라 같은 주식 토큰, 금
• 얼마나 잘 숨었는지 알려 드립니다
• 가격을 지켜보다가 먼저 말을 겁니다
• 직접 승인하셔야만 돈이 움직입니다`+(e?`

<i>지금 이 봇은 연습 모드로만 돌고 있습니다.</i>`:""),noAccount:"아직 계좌가 없습니다. 진짜 계좌를 만들거나, 가짜 돈으로 먼저 해 보세요.",practiceOn:e=>`🧪 <b>연습을 시작합니다</b>

가짜 돈 ${mt.cash(e)} USDT가 있습니다. 가격은 진짜이고 돈은 가짜라서, 실제로는 아무것도 사고팔지 않습니다.

코인을 누르면 살 수 있습니다. <code>페페 10달러 사</code>라고 보내도 됩니다.`,practiceToppedUp:e=>`가짜 돈이 ${mt.cash(e)} USDT가 됐습니다.`,practiceOff:"연습을 끝냈습니다. 연습 돈은 그대로 두었습니다. <code>연습</code>이라고 보내면 돌아갑니다.",accountOpen:`✅ <b>계좌가 생겼습니다 (3단계 중 1단계)</b>

돈을 움직이는 열쇠는 이 폰에만 있습니다. 제가 가진 것은 보기 전용 열쇠입니다. 이 계좌에서 일어나는 일을 전부 보고 제때 알려 드릴 수 있지만, 돈을 움직일 수는 없습니다.

<b>다음:</b> 24개 단어를 적어 두세요. 폰이나 이 봇이 없어지면 이 단어로만 돈을 되찾을 수 있습니다. 그다음 USDT를 조금 넣어 보세요.`,accountHere:`✅ <b>이제부터 이 계좌를 지켜봅니다</b>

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

<i>비공식 오픈소스 프로젝트입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 이 봇이 받는 수수료는 없고, AnomaPay 수수료는 따로 있습니다.</i>`,unclear:`무슨 뜻인지 모르겠습니다.${mn.ko}`,noWord:e=>`“${K(e)}”: AnomaPay 목록에 있는 코인도 아니고, 제가 아는 말도 아닙니다.${mn.ko}`,noAddress:(e,t)=>`${K(e)}: AnomaPay 목록에 있는 코인의 주소가 아니라서 거래할 수 없습니다.${t?`

돈을 보낼 사람의 주소라면, 지갑에서 “보내기”를 열고 붙여 넣으세요.`:""}`,noLink:"그 링크가 어떤 코인인지 모르겠습니다. AnomaPay 목록에 없는 코인일 것입니다. 확실히 하려면 코인 이름을 적어 주세요.",noToken:e=>`${e?`“${K(e)}”: `:""}AnomaPay 목록에 없어서 거래할 수 없습니다.`,notTradable:e=>`${K(e)}: AnomaPay 안에 두거나 보낼 수는 있지만, 지금은 거래할 수 없습니다.`,cashToken:"USDT는 거래할 때 쓰는 돈입니다. 어떤 코인을 사거나 팔까요?",noAmount:"얼마나 할까요? <code>페페 10달러 사</code>는 10 USDT어치를 사고, <code>페페 10% 내리면 알려줘</code>는 10% 내리기를 기다립니다.",oneAtATime:`주문은 한 번에 하나씩만 받습니다. 코인 하나를 USDT로 사거나, 팔아서 USDT로 받습니다.

예: <code>페페 전부 팔아</code>, 끝나면 <code>테슬라 20달러 사</code>`,onlyUsdt:"금액은 모두 USDT입니다. 1 USDT는 약 1달러라서, <code>페페 10달러 사</code>는 10달러쯤 쓰는 주문입니다.",onlyTimes:`예약은 코인 하나를 정한 금액만큼 매일, 매주, 매달(1일~28일) 사는 것만 됩니다. 때가 되면 살지 물어봅니다.

<code>매일 9시 비앤비 5달러 사줘</code>
<code>매주 월요일 저녁 8시 테슬라 20달러 사줘</code>
<code>매달 15일 금 50달러 사줘</code>`,alone:"저는 혼자서 사고팔지 않습니다. 가격이 되면 알려 드릴 수는 있습니다. 그때 직접 정하시면 됩니다. 예: <code>비앤비 1000 넘으면 알려줘</code>",notAlone:"저는 혼자서 사고팔지 않습니다. 그 가격이 되면 바로 알려 드리겠습니다. 살지 팔지는 그때 직접 정하시면 됩니다.",unsure:e=>`<b>이렇게 읽은 것이 맞나요?</b>

${e}`,wish:{buy:(e,t)=>`${re(e)} ${se(t)}어치 구매`,sell:(e,t)=>`${re(e)} ${t>=1?"전부":`${Number((t*100).toFixed(1))}%`} 판매`},oddWords:e=>`

모르는 말: ${e.slice(0,5).map(t=>`“${K(t.slice(0,30))}”`).join(", ")}`,readByClaude:`

<i>제가 읽지 못한 문장이라 Claude가 대신 읽었습니다.</i>`,claudeToo:`

<i>Claude에게도 물어봤지만 알아내지 못했습니다.</i>`,claudeAsk:`

제가 못 읽는 문장은 Anthropic의 AI인 Claude에게 물어봐도 될까요? 그 문장만 쓰신 그대로 보내고, 이름이나 계좌는 보내지 않습니다. 도움말에서 언제든 바꿀 수 있습니다.`,claudeOn:e=>`이제 못 읽는 문장은 Claude에게 물어보겠습니다.${e?" 방금 쓰신 문장을 다시 보내 주세요.":""}`,claudeOff:"알겠습니다. 쓰신 글은 Claude에게 보내지 않습니다.",helpClaude:e=>`

<blockquote expandable><b>${e?"못 읽는 문장은 Claude에게 묻습니다":"못 읽는 문장을 Claude에게 물어봐도 될까요?"}</b>
Claude는 Anthropic의 AI입니다. ${e?"그 문장만":"허락하시면 그 문장만"} 쓰신 그대로 보내고, 이름이나 계좌는 보내지 않습니다. 비밀 단어, 열쇠, 주소처럼 보이는 글은 보내지 않습니다.</blockquote>`,typedYes:e=>`아래 “${e}” 버튼을 눌러 주세요. 실수로 일어나는 일이 없도록, 글로 쓴 대답은 승인으로 치지 않습니다.`,typedYesTo:"승인을 기다리는 것이 있으면 그 버튼을 눌러 주세요. 실수로 일어나는 일이 없도록, 글로 쓴 대답은 승인으로 치지 않습니다.",nothingOpen:`기다리는 주문이 없습니다. 아무것도 거래되지 않습니다.

가격 알림과 예약은 각 목록에서 지울 수 있습니다.`,tooLate:"이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.",thanks:"별말씀을요.",secret:(e,t)=>`🔒 <b>${e==="words"?"비밀 단어":"비밀 열쇠"}처럼 보입니다. ${t?"보내신 글을 지웠습니다":"보내신 글을 지금 지워 주세요"}</b>

저는 남겨 두지 않았습니다. 하지만 봇과의 대화는 텔레그램 서버를 거치기 때문에, 이제 비밀이 아닐 수 있습니다.${e==="key"?`

거래 번호였다면 괜찮습니다.`:""}

<b>쓰고 계신 계좌의 것이라면 돈을 새 계좌로 옮기세요.</b>
${vt.ko(!0)}

이런 비밀은 지갑 화면에만 적으세요. 저는 절대 묻지 않습니다.`,maybeWords:`무슨 뜻인지 모르겠습니다. <code>페페 10달러 사</code>나 <code>잔고</code>처럼 보내 보세요.

혹시 계좌의 비밀 단어였다면 지금 그 글을 지우고, 지갑 화면에만 적으세요. 저는 아무 데도 넘기지 않았습니다.`,oldButton:"이 버튼은 이제 쓸 수 없습니다.",pressIt:"이 버튼을 눌러 주세요. 글로 쓰면 열리지 않습니다.",tooFast:"한꺼번에 너무 많이 왔습니다. 몇 초 뒤에 다시 해 주세요.",onlyText:"저는 글자만 읽을 수 있습니다. <code>페페 10달러 사</code>처럼 적거나 메뉴를 눌러 주세요.",yourId:e=>`텔레그램 ID는 <code>${e}</code>입니다. 이 봇을 직접 운영한다면 이 ID를 OPERATOR_CHAT_ID에 넣으세요. 고장이 나면 알림을 받습니다.`,questions:`<b>자주 묻는 것</b>

하나를 누르거나, 그냥 적어서 물어보세요.`,asks:{what:"이 봇은 뭔가요?",private:"정말 안 보이나요?",safe:"돈은 안전한가요?",words:"폰을 잃어버리면?",cost:"수수료는 얼마?",time:"얼마나 걸리나요?",where:"누가 쓸 수 있나요?",gone:"서비스가 멈추면?",stocks:"진짜 주식인가요?",advice:"뭘 사면 좋나요?",history:"거래 내역"},answers:{what:`<b>이 봇은 무엇인가요?</b>

누가 거래했는지 드러내지 않는 거래 봇입니다. 거래는 Anoma가 만든 결제 시스템 AnomaPay 안에서 합니다. 공개 기록에서 거래는 누구나 볼 수 있지만, 누구의 거래인지는 볼 수 없습니다. 거래할 때마다 얼마나 잘 숨었는지 알려 드리고, 가격이 움직이면 먼저 말을 겁니다.

비공식 오픈소스입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 코드는 전부 공개되어 있습니다.
${rt.replace("https://","")}`,private:`<b>누가 했는지 정말 안 보이나요?</b>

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

제가 멈추면: 돈은 제가 아니라 AnomaPay 안에 있습니다. 24개 단어가 있으면 저 없이도 아무 브라우저에서나 같은 계좌를 엽니다. 단어가 없으면 돈을 꺼낼 수 없습니다. 텔레그램 안에서는 이 봇만 폰에 있는 열쇠를 꺼낼 수 있기 때문입니다.

AnomaPay가 멈추면: 다시 돌 때까지는 아무도 거래하거나 돈을 뺄 수 없습니다. 2026년 11월에는 고장을 고치는 동안 한동안 계좌를 멈춘 일이 있었습니다. 기다릴 수 있는 돈만 넣으세요.`,stocks:`<b>주식 토큰은 진짜 주식인가요?</b>

아닙니다. 주가를 따라가도록 만든 토큰이지, 주식 그 자체는 아닙니다.

여기서는 다른 코인처럼 USDT로 사고팝니다. 공개 기록에 주소가 남지 않는 것도 같습니다.`,advice:`<b>무엇을 사면 좋을까요?</b>

그건 직접 정하셔야 합니다. 저는 추천하지 않고, 가격이 어디로 갈지도 모릅니다.

거래할 수 있는 것을 보여 드리고, 가격이 움직이면 알려 드릴 수는 있습니다.`,history:`<b>거래 내역은 어디에 있나요?</b>

지갑의 “거래 내역”에 입금, 송금, 거래가 시각까지 모두 있습니다.

세금 신고처럼 기록이 필요할 때는 거기서 표로 복사할 수 있습니다.`},aboutCoin:(e,t)=>`${e.emoji} <b>${re(e)}</b>
${t===void 0?"지금 가격 없음":`지금 가격 ${ke(t)} USDT`}

${e.shelf==="stock"?`주가를 따라가도록 만든 토큰이지, 주식 그 자체는 아닙니다.

`:""}가격과 그 움직임은 알려 드릴 수 있지만, 사도 좋은지는 직접 정하셔야 합니다.`,list:(e,t,n)=>`<b>거래할 수 있는 것</b>

<b>밈코인</b>
${e}

<b>주식 토큰</b>
${t}

<b>코인</b>
${n}

모두 BNB Chain의 USDT로 사고팝니다.`,pickCoin:e=>`<b>${e===void 0?"":`${se(e)}로 `}무엇을 살까요?</b>`,pickAlertCoin:"🔔 <b>어떤 코인을 지켜볼까요?</b>",pickWay:(e,t)=>`${e.emoji} <b>${re(e)}</b>

${t}% 오르면 알려 드릴까요, ${t}% 내리면 알려 드릴까요?`,pickAlertLine:(e,t)=>`${e.emoji} <b>${re(e)}</b>
지금 가격 ${ke(t)} USDT

얼마나 움직이면 알려 드릴까요? 하나를 누르거나, 가격이나 %를 적어 주세요.`,pickPlanCoin:"🗓️ <b>무엇을 정기적으로 살까요?</b>",pickPlanAmount:e=>`${e.emoji} <b>${re(e)}</b>

한 번에 얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요.`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${re(e)} ${se(t)}어치</b>

얼마나 자주 물어볼까요? 다른 시간은 <code>매주 금요일 밤 9시 ${K(Te(e))} ${Ge(t)}달러 사줘</code>처럼 보내면 됩니다.`,orMany:(e,t,n)=>`

숫자만 적으셔서 USDT로 읽었습니다. ${K(e.short)} ${Qe(t)}개라면 약 ${se(n)}입니다.`,soMany:(e,t,n)=>`

${K(e.short)} ${Qe(t)}개는 약 ${se(n)}입니다. 주문은 USDT 금액으로 ${n/t<5?"받습니다":"받고, 1개보다 적게도 살 수 있습니다"}.`,pickAmount:(e,t,n,o="")=>`${e.emoji} <b>${re(e)}</b>
${t===void 0?"":`지금 가격 ${ke(t)} USDT
`}쓸 수 있는 돈 ${We(n)}${o}

얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요. 딱 떨어지는 금액은 다른 이용자들도 많이 써서 덜 눈에 띕니다.`,dayUsedUp:(e,t,n,o)=>`${e.emoji} <b>${re(e)}</b>${t===void 0?"":`
지금 가격 ${ke(t)} USDT`}

지금 한도는 하루에 ${se(n)}이고, 오늘 ${se(o)}를 썼습니다. 내일 다시 살 수 있고, 한도를 바꿔도 됩니다.`,pickSell:e=>`<b>무엇을 ${e===void 0?"":e>=1?"전부 ":`${Number((e*100).toFixed(1))}% `}팔까요?</b>`,nothingToSell:"아직 팔 것이 없습니다.",noneTraded:"가지고 계신 코인은 지금 저를 통해 팔 수 없습니다. 제가 아는 AnomaPay 거래 목록에 없는 코인입니다. 코인은 계좌에 그대로 있습니다. 가장 새로운 목록은 지갑에 있습니다.",soMuch:(e,t)=>`

${e}: ${t>1?"가진 것보다 많습니다":t<.001?"가진 것의 0.1%도 안 됩니다":`가진 것의 약 ${Wt(t)}%입니다`}.`,pickShare:(e,t,n,o="")=>`${e.emoji} <b>${re(e)}</b>
가진 양 ${hn(t,e)}${n===void 0?"":`, 지금 ${We(n)}`}${o}

얼마나 팔까요? 하나를 누르거나, 30%처럼 적어 주세요.

산 수량 그대로나 딱 절반을 팔면 남이 알아보기 쉬워서, 딱 떨어지는 수량으로 맞춰 드립니다. “전부”만은 맞출 수 없으니, 더 잘 숨으려면 “거의 전부”를 고르세요.`,notHeld:e=>`${re(e)}: 가지고 있지 않습니다.`,buyCard:(e,t,n,o,s)=>`<b>${se(t)}로 ${re(e)} 구매</b>

${e.emoji} 약 ${ln(n,e)}
가격 ${ke(o)} USDT

${s?"지갑에서 ":""}승인하셔야 삽니다. ${gt}분 안에 승인하면 되고, 가격은 그때 다시 확인합니다.`,sellCard:(e,t,n,o,s,a)=>`<b>${re(e)} ${n>=1?"전부":`${Wt(n)}%`} 판매</b>

${e.emoji} ${ln(t,e)}${n>=1?"":" (딱 떨어지게)"}
💵 약 ${se(o)}${s===void 0?"":`
산 값보다 ${Xe(s)}`}

${a?"지갑에서 ":""}승인하셔야 팝니다. ${gt}분 안에 승인하면 되고, 가격은 그때 다시 확인합니다.`,paused:"AnomaPay가 지금 BNB Chain 서비스를 멈춰 두었습니다. 돈은 그대로 있습니다. 나중에 다시 해 주세요.",noPrice:(e,t)=>t?`${re(e)}: ${t}부터 가격이 들어오지 않습니다. 나중에 다시 해 주세요.`:`${re(e)} 가격을 지금 가져오지 못했습니다. 잠시 뒤 다시 해 주세요.`,crumb:e=>`${re(e)}: 가진 것이 AnomaPay 수수료(0.03 USDT쯤)만큼도 안 됩니다. 거래해도 남는 것이 없습니다.`,tooLittle:(e,t)=>`쓸 수 있는 돈은 ${We(e)}인데 이 주문은 ${kt(t)}입니다.`,overTrade:(e,t)=>`지금 한도는 한 번에 ${se(e)}인데, 이번 주문은 ${kt(t)}입니다.`,overDay:(e,t,n)=>`지금 한도는 하루에 ${se(e)}입니다. 오늘 이미 ${se(t)}를 썼고, 이번 것까지 하면 ${kt(n)}가 됩니다.`,noOrder:"주문을 넣지 않았습니다. ",noPlan:"예약하지 않았습니다. ",orderGone:"그 주문을 찾지 못했습니다.",orderClosed:"이미 끝난 주문입니다.",orderExpired:`${gt}분이 지나 가격이 바뀌었을 수 있습니다. 다시 하면 새 가격으로 보여 드립니다.`,orderChanged:"주문을 보여 드린 뒤에 잔고나 한도가 바뀌어서 이 주문은 넣지 않았습니다.",approveOnPhone:"진짜 주문은 지갑에서 승인합니다. 주문 아래 버튼을 눌러 주세요.",cancelled:"취소했습니다. 아무것도 거래하지 않았습니다.",cancelledRest:"취소했습니다. 다만 그 전에 승인하신 것은 이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.",sent:(e,t)=>`📨 <b>주문이 나갔습니다</b>
${ue(Pt.step[t==="buy"?"buying":"selling"](e))}

지금 AnomaPay가 거래한 사람을 가리는 작업을 하고 있습니다. 1분쯤 걸립니다. 지갑은 닫아도 됩니다. 끝나면 여기로 알려 드립니다.`,unknownOutcome:(e,t,n)=>`⏳ <b>주문 결과를 기다립니다</b>
${ue(Pt.step[t==="buy"?"buying":"selling"](e))}

<b>다시 주문하지 마세요.</b> 같은 거래가 두 번 될 수 있습니다. 돈은 사라지지 않습니다. 거래가 됐거나, 아니면 계좌가 그대로입니다.

${n?"AnomaPay가 주문을 받은 것까지는 확인했습니다. 어떻게 끝났는지 보이는 대로 여기로 알려 드립니다.":"AnomaPay에 보내다가 연결이 끊겨서, 도착했을 수도 있고 아닐 수도 있습니다. 계속 확인하고, 어떻게 됐는지 여기로 알려 드립니다."}`,failed:(e,t,n)=>`⚠️ <b>${t==="buy"?"사지":"팔지"} 못했습니다</b>
${ue(re(e))}${n?`

${ra(n,e)?ue(K(n)):K(n)}`:""}`,step:{buying:e=>`${re(e)} 구매`,selling:e=>`${re(e)} 판매`,sending:e=>`${K(e)} 보내기`,adding:e=>`비공개 계좌로 ${K(e)} 옮기기`},lost:(e,t)=>`⚠️ <b>${t}분이 지나도 확인되지 않습니다</b>
${ue(e)}

안 된 것으로 보고 그만 기다립니다. 실제로 가진 것은 잔고에서 볼 수 있습니다.`,done:e=>`✅ <b>${e==="buy"?"구매":"판매"}가 끝났습니다</b>`,receipt:(e,t)=>ue(at(e)+(t===void 0?"":`, 산 값보다 ${Xe(t)}`)),cashLeft:(e,t)=>`
AnomaPay 수수료 ${ue(e)}
남은 돈 ${ue(We(t))}`,inPublic:(e,t=!1)=>`

👁️ ${e?"진짜 거래였다면 남이 볼 것":"남이 보는 것"}
<blockquote>코인, 금액, 시각: 누구나 볼 수 있음
거래한 사람: ${$t("가려짐")}${t?`
보통 봇이었다면: 내 지갑 주소`:""}</blockquote>${t&&e?`
<i>${ot.ko.shortened}</i>`:""}`,recordNote:"<i>공개 기록을 열면, 이 거래를 본 IP 주소를 BscScan이 알게 됩니다.</i>",elsewhere:(e,t)=>`❓ <b>${e==="buy"?"구매":"판매"}가 끝났습니다. 직접 하셨나요?</b>
${ue(at(t))} (수수료 포함)

${Pt.notThroughMe}`,swapped:e=>`❓ <b>코인을 바꿨습니다. 직접 하셨나요?</b>
${ue(at(e))} (수수료 포함)

${Pt.notThroughMe}`,notThroughMe:"저를 거치지 않고 이 계좌로 한 거래입니다. 다른 기기에서 하셨을 수 있습니다. 직접 하셨다면 괜찮습니다. <b>아니라면 바로 아래 버튼을 누르세요.</b>",wasMe:"알겠습니다. 계속 지켜보겠습니다.",notMe:`⚠️ <b>그렇다면 누군가 24개 단어를 알아낸 것입니다. 지금 돈을 옮기세요.</b>

${vt.ko()}`,arrived:(e,t,n,o)=>`💵 <b>돈이 비공개 계좌에 들어왔습니다</b>
${ue(se(e)+(Math.abs(t-e)<.01?"":`. 쓸 수 있는 돈은 모두 ${We(t)}입니다.`))}

👁️ ${o?"이 돈이 들어온 것은 남에게 보입니다.":"보통 주소에서 온 돈이라면 들어온 것이 남에게 보입니다. 그럴 때"} 지금 바로 거래하면 누가 했는지 남이 쉽게 알 수 있습니다. 다른 이용자들도 AnomaPay를 쓰고 나면 어려워집니다.`+(n?`

<b>3단계 중 마지막:</b> 몇 시간 뒤에 작은 거래를 한 번 해 보세요. 숨기 좋은 때가 되면 알려 드릴까요?`:""),arrivedCoin:(e,t)=>`📥 <b>${t==="nothing"?"모르는 코인이":"코인이"} 들어왔습니다</b>
${ue(K(e))}

`+{price:"손익을 알려 드릴 때는 지금 가격에 산 것으로 셉니다.",name:"지금 가격을 받지 못해서 손익은 알려 드리지 못합니다.",nothing:"이름과 수량, 가격을 제가 알 수 없습니다. 어디서 왔는지 모르는 것이면 그대로 두세요."}[t],sentOut:(e,t)=>`✅ <b>보내기가 끝났습니다</b>
${ue(K(e))}

👁️ ${t?"금액과 받은 주소는 남에게 보입니다. 누가 보냈는지는 기록에 없지만, 금액이 앞서 한 입금이나 판매와 맞으면 짐작할 수 있습니다.":"누가 누구에게 얼마를 보냈는지 남에게 보이지 않습니다."}`,leftUnasked:e=>`⚠️ <b>돈이 나갔습니다. 직접 보내셨나요?</b>

비공개 계좌에서 나간 것: ${ue(K(e))}. 지갑에서 보냈다는 연락을 받지 못했습니다. 직접 보내셨다면 괜찮습니다.

<b>아니라면 누군가 24개 단어를 알아낸 것입니다. 지금 돈을 옮기세요.</b>
${vt.ko()}`,waiting:e=>`📥 <b>입금한 돈이 도착했습니다</b>

${ue(se(e))}가 아직 입금 주소에 있습니다. 누구나 볼 수 있는 곳입니다. 다음 화면에서 비공개 계좌로 옮기세요.`,deposit:e=>`➕ <b>입금</b>

1. 입금 화면을 여세요. 입금 주소는 그 화면에만 있습니다. 채팅에 적힌 주소는 믿지 마세요.
2. 거래소나 지갑에서 그 주소로 USDT를 <b>BNB Chain(BEP20)</b>으로 보내세요.${e?" <b>처음 한 번만</b> BNB도 아주 조금 보내세요. 네트워크 수수료로 1센트어치쯤 씁니다.":""}
3. 도착하면 여기로 알려 드립니다. 그때 지갑에서 한 번 누르면 비공개 계좌로 옮겨집니다.

👁️ 그 주소로 들어온 돈과, 그 돈이 AnomaPay로 들어간 것까지는 남에게 보입니다. 그다음에 하는 거래에는 주소가 남지 않습니다.`,depositPractice:"연습에서는 입금 대신 가짜 돈을 받습니다. 진짜 계좌라면 이 자리에서 입금 화면이 열립니다.",withdraw:`📤 <b>보내기</b>

보내기는 지갑에서 직접 하셔야 합니다. 저는 돈을 움직일 수 없습니다.

• 보통 주소(0x…)로는 <b>BNB Chain(BEP20)</b>으로 나갑니다. 거래소로 보낸다면 그 코인을 BEP20으로 받는지 먼저 확인하세요. BNB는 WBNB로 도착하는데, 거래소에서는 다른 코인입니다. 금액과 그 주소는 남에게 보입니다.
• 다른 AnomaPay 계좌로 보내면 누가 누구에게 얼마를 보냈는지 보이지 않습니다.

팁: 돈을 넣었던 그 지갑으로 되돌려 보내지 마세요. 넣은 사람과 보낸 사람이 같다는 것을 누구나 알 수 있습니다.`,withdrawPractice:`📤 <b>보내기</b>

보내기는 지갑에서 합니다. 가짜 돈은 실제로 나가지 않지만, 남에게 무엇이 보이는지는 그대로 볼 수 있습니다. 보통 주소로 보내면 금액과 그 주소가 보이고, 다른 AnomaPay 계좌로 보내면 누가 누구에게 얼마를 보냈는지 보이지 않습니다.`,balanceUnread:"아직 잔고를 읽지 못했습니다. 잠시 뒤 다시 해 주세요.",balance:(e,t,n,o,s)=>`💰 <b>${We(e)}</b>${n?`
<i>지금 가격이 없는 코인은 뺀 값입니다</i>`:""}

${t.join(`
`)}${s?`

${s}`:""}

👁️ 남이 보는 것: ${$t("가려짐")}${o?`

<i>${o}분 전에 읽은 값입니다</i>`:""}`,soonBought:e=>`방금 산 것(${K(Te(e))})은 보통 1분 안에 여기 나옵니다.`,soonSold:"방금 판 돈은 보통 1분 안에 여기 나옵니다.",cashLine:e=>`💵 현금: ${We(e)}`,holding:(e,t,n,o)=>`${e.emoji} ${K(Te(e))}: ${n===void 0?`${hn(t,e)} (지금 가격 없음)`:`${We(n)}${o===void 0?"":`, ${Xe(o)}`}`}`,nameless:e=>`${e.emoji} ${e.short}: 제가 아는 목록에 없는 코인이라 수량을 알 수 없습니다`,eye:{...ot.ko.eye,title:"👁️ <b>남이 보는 것</b>",nothing:"아직 공개 기록에 남은 것이 없습니다.",estimate:e=>`<i>${e?`다른 이용자들의 숨은 기록 ${e.toLocaleString("en-US")}개로 `:""}어림짐작한 것이라 틀릴 수 있습니다.</i>`,canFind:"남이 찾아낼 수 있는 것",couldFind:"진짜 돈이었다면 남이 찾아낼 수 있는 것",line:(e,t)=>`
• ${e}  ${t}`,in:(e,t)=>t?`${K(e)} 들어옴`:`어떤 주소에서 ${K(e)} 들어옴`,out:(e,t)=>t?`${K(e)} 나감`:`어떤 주소로 ${K(e)} 나감`,onlyIf:{in:"보통 주소에서 왔다면",out:"보통 주소로 보냈다면"},trade:(e,t)=>`${at(e)}${t?" (수수료 포함)":""}`,now:"지금",atAddress:e=>`입금 주소에 ${se(e)}`,left:e=>`
… 그 밖에 ${e}개. 지갑에서 모두 볼 수 있습니다.`,hidden:`

거래한 사람과 잔고: ${$t("가려짐")}`,practice:`

<i>처음 받은 가짜 돈은 일주일 전에 넣은 것으로 쳤습니다. 연습은 공개 기록에 남지 않습니다.</i>`,better:`<blockquote expandable><b>더 잘 숨으려면</b>
• 입금하고 시간을 좀 두세요. 거래할 때마다가 아니라 한 번이면 됩니다.
• 5, 10, 25, 50처럼 딱 떨어지는 수로 거래하세요.
• 금액을 작게 하세요. AnomaPay에 코인마다 모두 얼마가 있는지는 누구나 봅니다.
• 산 수량 그대로나 딱 절반을 팔거나 보내지 마세요.
• 다른 이용자들도 AnomaPay에 가지고 있는 코인을 고르세요.
• 돈이 온 지갑으로는 되돌려 보내지 마세요.

사람 수가 아니라 기록 수를 셉니다. 한 사람이 여러 개를 남겼을 수도 있습니다.</blockquote>`},search:{result:e=>(e?`🔎 <b>공개 기록에 주소가 있습니다</b>

있어서는 안 되는 일입니다. 마지막 거래를 누가 했는지 누구나 알 수 있습니다. 거래를 멈추고 알려 주세요.
${Ns.replace("https://","")}`:`🔎 <b>공개 기록에 주소가 없습니다</b>

마지막 거래의 공개 기록을 전부 읽었지만 입금 주소는 없었습니다.`)+`

기록은 공개 서버에서 받았습니다. 그 서버는 누군가 이 거래를 봤다는 것만 알고, 누구인지는 모릅니다. 직접 열면 어느 IP 주소에서 봤는지 BscScan이 알게 됩니다.`,silent:`🔎 <b>지금은 찾아볼 수 없습니다</b>

답하는 공개 서버가 없습니다. 잠시 뒤 다시 눌러 주세요.`},waitCrowdSet:e=>`🔔 <b>숨기 좋을 때 알려 드리겠습니다</b>

${e===void 0?"얼마나 걸릴지는 아직 알 수 없습니다.":e<=54?`길면 ${e<=15?"12시간":e<=30?"하루":"이틀"}쯤 걸립니다.`:"며칠 걸릴 수 있습니다."} 다른 이용자들이 AnomaPay를 충분히 쓸 때까지 기다리고, 그 뒤로도 길게는 12시간을 더 둡니다. 언제 알렸는지 남이 계산해 낼 수 없게 하려는 것입니다.`,notWaiting:"알겠습니다. 기다리지 않겠습니다.",goodMoment:e=>`👁️ <b>숨기 좋은 때가 됐습니다</b>

돈이 들어온 뒤로 다른 이용자들의 입금, 송금, 거래가 ${ht(e)}건쯤 있었습니다. 이제는 거래해도 누가 했는지 남이 알기 더 어렵습니다. 서두를 필요는 없습니다. 기다릴수록 더 어려워집니다.`,noCount:e=>`👁️ <b>숨기 좋은 때를 지금은 알 수 없습니다</b>

${e}부터 답하는 공개 서버가 없어서, 다른 이용자들이 얼마나 썼는지 셀 수 없습니다. 계속 확인하고, 알게 되면 알려 드리겠습니다.

기다리지 않으실 거라면, 입금한 뒤 되도록 오래 있다가 거래하세요. 한 시간보다 하루가 훨씬 낫습니다.`,late:e=>`<i>${e}에 있었던 일입니다. 이제야 알려 드립니다.</i>`,stop:(e,t,n,o,s)=>`📉 <b>산 코인이 ${s}% 이상 내렸습니다</b>
${ue(`${re(e)}, 산 값보다 ${st(t)} 내림. 산 값 ${se(n)}, 지금 ${se(o)}`)}

팔까요? 승인하기 전에는 아무것도 팔지 않습니다.

${s}%라는 기준은 설정에서 바꿀 수 있습니다.`,profit:(e,t,n,o,s)=>`📈 <b>산 코인이 ${s}% 이상 올랐습니다</b>
${ue(`${re(e)}, 산 값보다 ${st(t)} 오름. 산 값 ${se(n)}, 지금 ${se(o)}`)}

이익을 챙길까요? 승인하기 전에는 아무것도 팔지 않습니다.

${s}%라는 기준은 설정에서 바꿀 수 있습니다.`,kept:e=>`${re(e)}: 그대로 둡니다. 가격이 절반쯤 되돌아오거나 더 사기 전에는 같은 알림을 보내지 않습니다.`,alerts:(e,t,n)=>{const o=[t!==null&&`${t}% 내리`,n!==null&&`${n}% 오르`].filter(Boolean).join("거나 ").replace(/내리$/,"내릴").replace(/오르$/,"오를");return`🔔 <b>가격 알림</b>

${e.length?`${e.join(`
`)}

지우려면 아래에서 누르세요.`:"아직 없습니다."}

<code>비앤비 1000 넘으면 알려줘</code>, <code>페페 10% 내리면 알려줘</code>처럼 보내면 추가됩니다.${o&&`

산 코인이 ${o} 때도 알려 드립니다.`}`},alertLine:(e,t,n)=>`${e.emoji} ${K(Te(e))} ${ke(n)} USDT ${t==="above"?"이상":"이하"}`,alertShort:(e,t,n)=>`${un(e)} ${ke(n)} ${t==="above"?"이상":"이하"}`,alertHead:`🔔 <b>이렇게 되면 알려 드리겠습니다</b>

`,alertSet:(e,t,n)=>`${e}

지금 ${ke(t)} USDT. ${st(n)==="0%"?"거의 다 왔습니다.":`${st(n)} 더 ${n>0?"올라야":"내려야"} 합니다.`}`,alertPassed:(e,t)=>`${re(e)}: 이미 그 가격입니다. 지금 ${ke(t)} USDT입니다.`,alertFar:(e,t,n)=>`${e.emoji} <b>${re(e)}</b>

지금 가격은 ${ke(n)} USDT인데, ${ke(t)} USDT는 많이 떨어져 있습니다. 이 가격이 맞나요?`,untraded:`

지금은 AnomaPay에서 이 코인을 거래할 수 없습니다.`,alertHit:(e,t,n,o)=>`🔔 <b>${K(Te(e))}, ${ke(t)} USDT에 닿았습니다</b>

지금 ${ke(n)} USDT, 알림을 건 뒤로 ${Xe(o)}.

아무것도 거래하지 않았습니다.`,blind:(e,t)=>`⚠️ <b>가격을 볼 수 없는 코인이 있습니다</b>
${ue(`${aa(e)}${e.length>3?` 외 ${e.length-3}개`:""}`)}

${t}부터 가격이 들어오지 않습니다. 다시 들어올 때까지는 가격 알림도, 산 코인이 많이 내리거나 올랐다는 알림도 보내 드리지 못합니다. 들어오면 이어서 지켜봅니다.`,tooManyAlerts:e=>`알림은 ${e}개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.`,when:ot.ko.when,plans:e=>`🗓️ <b>예약 구매</b>

${e.length?`${e.join(`
`)}

지우려면 아래에서 누르세요.`:"아직 없습니다."}

<code>매일 9시 비앤비 5달러 사줘</code>, <code>매주 월요일 저녁 8시 테슬라 20달러</code>처럼 보내면 추가됩니다.

저는 물어보기만 합니다. 살 때마다 승인이 필요합니다.`,planLine:(e,t,n)=>`${e.emoji} ${K(Te(e))} ${se(t)}어치, ${n}`,planShort:(e,t,n)=>`${un(e)} ${se(t)}, ${n.every==="day"?"매일":n.every==="week"?Xs[n.weekday??1]:`${n.monthday??1}일`} ${ct(n.hour)}:${ct(n.minute)}`,planSet:(e,t,n,o)=>`🗓️ <b>때가 되면 물어보겠습니다</b>

${e}
첫 번째: ${t}부터 한 시간 안${n?` (${K(n)})`:""}${o}

살 때마다 승인이 필요합니다.

👁️ 늘 같은 때에 같은 금액을 사면 한 사람이 사는 것임을 남이 알아챌 수 있습니다. 그래서 물어보는 시각을 매번 바꿉니다. 금액도 가끔 바꿔 보세요.`,countInUtc:`

지갑을 한 번 열기 전까지는 UTC로 셉니다. 그 뒤로는 계신 곳의 시간으로 셉니다.`,planDue:(e,t,n,o)=>`🗓️ <b>예약한 구매 시간입니다</b>
${ue(`${e.emoji} ${re(e)} ${se(t)}어치${o===void 0?"":`, 지금 가격 ${ke(o)} USDT`}`)}
${n}

승인하기 전에는 아무것도 사지 않습니다.`,planUntraded:e=>`🗓️ <b>예약한 구매 시간인데 지금은 살 수 없습니다</b>
${ue(e)}

지금은 AnomaPay에서 이 코인을 거래할 수 없습니다. 다음 예약 때 다시 물어보겠습니다.`,planMissed:(e,t)=>`🗓️ <b>예약한 구매를 놓쳤습니다</b>
${ue(e)}

아무것도 사지 않았습니다. ${t}에 물어봤어야 하는데 그러지 못했습니다. 다음 예약 때 다시 물어보겠습니다.`,planSkipped:"이번은 건너뜁니다. 다음 예약 때 다시 물어보겠습니다.",planGoing:"이 예약 구매는 이미 나갔습니다. 끝나면 여기로 알려 드립니다.",planDone:e=>`이 예약 구매는 이미 했습니다: ${e}. 다음 예약 때 다시 물어보겠습니다.`,planStopped:"예약을 지웠습니다. 다시 묻지 않습니다.",tooManyPlans:e=>`예약은 ${e}개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.`,limit:e=>e===null?"제한 없음":se(e),settings:e=>`⚙️ <b>설정</b>

한 번에 최대: ${e.trade}
하루에 최대: ${e.day}
코인이 내리면 알림: ${e.fall}
코인이 오르면 알림: ${e.rise}
코인과 금액 가리기: ${e.covered?"켜짐":"꺼짐"}

한도를 넘는 주문은 받지 않습니다. 지갑에서 직접 살 때는 한 번 더 묻습니다.

가리기: 제가 먼저 보내는 소식의 코인과 금액은 눌러야 보입니다. 잠긴 화면에서 남이 읽지 못하게 하려는 것입니다. 가격 알림은 가리지 않습니다.`,covered:"<i>잠긴 화면에서 남이 읽지 못하도록 코인과 금액을 가렸습니다. 누르면 보입니다. 설정에서 바꿀 수 있습니다.</i>",offWord:"꺼짐",ruleAsk:{maxPerTrade:"한 번에 최대 얼마까지 살 수 있게 할까요? (USDT)",maxPerDay:"하루에 최대 얼마까지 살 수 있게 할까요? (USDT)",stopLossPct:"산 값보다 얼마나 내리면 알려 드릴까요?",takeProfitPct:"산 값보다 얼마나 오르면 알려 드릴까요?"},ruleOwn:"하나를 누르거나, 원하는 숫자를 적어 주세요.",ruleSet:`바꿨습니다.

`,forgetAsk:`<b>제가 아는 것을 모두 지울까요?</b>

• 텔레그램 ID, 언어, 시간대
• 계좌의 주소와 보기 전용 열쇠, 거래 목록
• 설정, 알림, 예약 구매, 주문, 가짜 돈

그다음부터는 잔고를 읽거나 미리 알려 드릴 수 없습니다.

돈은 계좌에 그대로 있고, 그 열쇠는 폰에 있습니다. 이 대화는 텔레그램에 보관되니, 지우려면 텔레그램에서 지우세요.`,forgotten:e=>(e?"<b>모두 지웠습니다</b>":`<b>잊었지만, 아직 다 지우지는 못했습니다</b>

${pn.ko}`)+`

계좌와 돈은 지갑에 그대로 있습니다. 다시 지켜보게 하려면 지갑 설정에서 켜세요.`,notWatching:e=>`<b>이제 이 계좌를 지켜보지 않습니다</b>

보기 전용 열쇠를 지웠습니다. 그래서 잔고를 읽거나 미리 알려 드릴 수 없습니다.${e?"":` ${pn.ko}`}

이 열쇠는 바꿀 수 없습니다. 누가 전에 베껴 갔을 것 같으면 지갑 설정에서 새 계좌를 만들고 돈을 옮기세요. 저를 다시 켜는 것도 거기서 할 수 있습니다.`,profile:{short:"내 주소를 남기지 않는 BNB Chain 거래 봇. 기록에는 거래만 남고, 누가 했는지는 남지 않습니다. 비공식, 오픈소스.",about:`거래는 보여도, 누군지는 안 보입니다.

• AnomaPay 안에서 사고팔아서 공개 기록에 누가 했는지 남지 않습니다
• 돈을 움직이는 열쇠는 폰에만 있습니다. 봇은 볼 수만 있습니다
• 가격 알림, 예약 구매, 산 코인이 많이 내리거나 오를 때 먼저 말을 겁니다
• 가짜 돈으로 전부 해 볼 수 있습니다

비공식 오픈소스 프로젝트이며, Anoma, AnomaPay, Binance가 만든 것이 아닙니다.`,commands:{start:"메뉴",buy:"구매",sell:"판매",balance:"내가 가진 것",stranger:"남이 보는 것",alerts:"가격 알림",plans:"예약 구매",settings:"한도와 그 밖의 설정",practice:"가짜 돈으로 연습",language:"한국어 / English",help:"쓸 수 있는 말",forget:"봇이 아는 내 정보 지우기"},menuButton:"지갑"}},An={en:Tt,ko:Pt};function hi({openly:e,coverTold:t,lang:n},o){if(e)return{text:bs(o),explains:!1};const s=!t&&Ja(o);return{text:s?`${o}

${An[n??"en"].covered}`:o,explains:s}}const pi=`abandon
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
`),ia=e=>e.normalize("NFKC").toLowerCase().split(/[^\p{L}]+/u).filter(Boolean),ca=new Set(pi);function St(e){const t=[...new Set(ia(e))];return{words:t.length,known:t.filter(n=>ca.has(n)).length}}const mi=/(?<![\w/])(?:0x)?(?:[\da-f]\s?){63}[\da-f](?![\da-z])/i;function bi(e){if(mi.test(e))return"key";const{words:t,known:n}=St(e);if(t>=12&&n>=t*.8)return"words";let o=0;return ia(e).some(s=>(o=ca.has(s)?o+1:0)>=8)?"words":void 0}const fi=/(?:https?:\/\/|\bwww\.)\S+|\b[a-z\d-]+(?:\.[a-z\d-]+)*\.[a-z]{2,}\/\S+/gi,Uo=/0x(?:[\da-fA-F]{64}|[\da-fA-F]{40})(?![\da-zA-Z])|(?<![\da-zA-Z])(?=[A-Za-z]*[1-9])[1-9A-HJ-NP-Za-km-z]{32,}(?![\da-zA-Z])/g;function yi(e,t,n){const o=c=>{const u=It(e,c)??It(e,n?.(c)??"");return u?.symbol===J?void 0:u?.address};let s=!1,a;const r=new Set;return{text:t.replace(fi,c=>{const u=c.match(Uo)??[];if(!u.length)return c;const v=u.map(o).findLast(Boolean);return s||=!v,` ${v??""} `}).replace(Uo,c=>{const u=o(c);return u?r.add(u):It(e,c)||(a??=c),u??c}),lost:s,stranger:a,coin:r.size===1?[...r][0]:void 0}}const da=["what","private","safe","words","cost","time","where","gone","stocks","advice","history"],wi=e=>da.includes(e),gi=[["deposit",/\b(?:sent|deposit\w*|transferred|paid in)\b.*(?:n't|\b(?:not|never|nothing|missing|where))\b|\bnot (?:arrived?|showing|received)\b|\bwhere (?:do|can) i (?:get|find|buy) (?:some )?usdt\b/,/(?:입금|돈|송금|보냈)\S* (?:\S+ )?안 ?(?:와|왔|보여|보이|떠|뜨|나와|도착)|안 ?들어[왔와오]|어디로 ?(?:\S+ )?(?:보내|넣|입금)/],["words",/\b(?:seed|mnemonic|recovery|back ?up|restore|private keys?|secret (?:keys?|phrase|words?)|24 words|(?:lost|lose|losing|forgot|forget|find|where are|what are) (?:my |the )?words|password|log ?in|(?:lost|lose|losing|broke|change[ds]?|new|two|both|second|another|other|different) (?:my |a |the )?(?:phones?|devices?)|(?:phone|device) (?:is |was |got |gets )?(?:lost|stolen|broken|dies|died))\b/,/시드|니모닉|복구|복원|되찾|백업|(?:개인|비밀|프라이빗) ?키|단어|비밀 ?번호|비번|로그인|(?:폰|기기)[을를이가은는]? ?(?:잃|분실|잊|바꾸|바꿨|바뀌|고장|도난|훔|깨)|(?:새|다른|두) ?(?:폰|핸드폰|휴대폰|기기)|기기 ?변경/],["safe",/\b(?:safe|safety|safely|secure|security|hack(?:s|ed|ers?|ing)?|steal(?:s|ing)?|stolen|scam(?:s|mers?)?|legit|rug(?:pull)?|trust(?:ed|worthy)?|audit(?:s|ed)?|custody|(?:non-?)?custodial|risk(?:s|y)?|keys?|lose (?:my |all )*(?:money|funds)|a lot of money|is (?:this|it) (?:for )?real)\b/,/안전|보안|해킹|해커|훔쳐|훔치|먹튀|사기(?:야|인|예|이|임|냐|는|죠|꾼|아)|믿을|믿어도|믿고|위험|열쇠|(?:^| )키[는를가은] |떼먹|큰 ?돈|(?:가져|빼)(?:가|갈)|^(?:이거|이게|이건|여기) ?(?:진짜|실화|리얼)(?:야|예요|에요|인가|냐|임|입니까)/],["gone",/\b(?:disappears?|vanish(?:es)?|offline|(?:shuts?|goes) down|(?:is|are) (?:the |your )?(?:anoma ?pay|bot|servers?|service|app|wallet|site|it|this) down|goes (?:away|bankrupt)|stops? (?:working|running)|(?:if|when) .*(?:stops?|closes?|gone|dies|fails?))\b/,/(?:봇|서버|페이|서비스|회사|아노마)\S* ?(?:사라|없어|망하|망해|망할|멈추|멈춰|멈출|꺼지|꺼져|닫|중단|종료|죽|파산)|(?:사라지|없어지|망하|멈추)면/],["time",/\b(?:how (?:long|fast|quick|slow)|slow(?:er)?|fast(?:er)?|quick(?:er)?|speed|stuck|pending|takes? (?:so |too |this )?long|snip(?:e|er|ing)|did (?:it|that) (?:work|go through))\b/,/얼마나 ?걸|오래 ?걸|시간[이은]? ?(?:얼마나|오래|걸)|느려|느린|느리|빨라|빠르|빠른|속도|몇 ?(?:분|초)|언제 ?(?:끝|완료|체결)|안 ?끝나|멈췄|멈춘|스나이[핑퍼]/],["cost",/\b(?:fees?|gas|slippage|commissions?|costs?|charges?|expensive|free)\b|^how much(?: is (?:it|this))?\W*$/,/수수료|가스비|슬리피지|비용|공짜|무료|떼(?:가|어)|^(?:이거 ?|이건 ?)?얼마(?:야|예요|에요|죠|지|인가요?|입니까)?\W*$/],["private",/\b(?:private|privately|privacy|anonym\w*|track(?:s|ed|ing|able)?|trac(?:e|es|ed|eable|ing)|visible|hidden|hides?|public record|on-?chain|bscscan|(?:who|can|could|do|does|will) (?!i\b|you know\b).*\b(?:sees?|knows?|find out|read|tell (?:that|who|it)|find me|follow me))\b/,/익명|추적|프라이버시|사생활|공개|들키|(?:누가|남이|남들이|남한테|다른 ?사람|바이낸스|정부|국세청|경찰|텔레그램|친구).*(?:알|볼|봐|보|읽)|(?:숨|가려|감춰)\S* ?(?:지|져|줘|주|나|돼|되)|티 ?(?:나|안)|보이(?:나|냐|니|는|지|죠)|(?:안|진짜|정말|다) 보여|주소\S* 보여/],["stocks",/\b(?:real|actual) (?:shares?|stocks?)\b|\b(?:stocks?|shares?)\b.*\breal\b|\bdividends?\b/,/진짜 ?주식|주식.*(?:진짜|실제)|배당/],["advice",/\b(?:recommend\w*|suggest\w*|advice|gainers?|trending|predict\w*|(?:what|which)\b.*\b(?:buy|good|best)|(?:best|good) (?:coins?|tokens?|stocks?))\b/,/추천(?!인)|전망|유망|급등주|좋은 ?(?:코인|종목|주식)|뭐가 ?(?:좋|오를)|뜨는|뜰 ?(?:코인|종목)/],["history",/\b(?:history|transactions?|trades|past orders|statement|export|csv|tax(?:es)?)\b/,/내역|기록|세금|영수증|(?:내|지난|최근) ?거래/],["where",/\b(?:kyc|passport|id card|identity|verif\w+|sign ?up|regist\w+|e-?mail|phone number|how old|under ?age|minor|country|countries|(?:in|from) the us|usa|united states|america|region|available in|(?:il)?legal|allowed|banned|who can use|where (?:can i use|does (?:it|this) work))\b/,/신분증|인증|가입|이메일|전화번호|나이|미성년|몇 ?살|나라|국가|미국|한국|해외|외국|합법|불법|(?:누가|어디서?) ?(?:쓸|쓰|써|사용|돼|되)/],["what",/\b(?:what(?:'?s| is| are) (?:this|that|you|it|the bot|anoma\w*)|who (?:are you|made|makes|built|runs|owns|created|is behind)|are you (?:an? |the )?(?:bot|human|real|robot|person|ai|binance|anoma\w*|telegram)|official|unofficial|anoma ?pay|open ?source|source code|github|about (?:you|this bot)|different|why should i use|make this)\b/,/(?:너|넌|이거|이건|이게|봇)[은는이]? ?(?:대체 |도대체 )?(?:뭐|누구|뭔|무엇|무슨|정체)|공식|누가 ?만(?:들|든)|만든 ?(?:사람|곳|데|것|거)|소스|깃허브|아노마 ?페이|아노마[가는란]? ?(?:뭐|무엇|뭔|뭡)|사람(?:이야|이에요|이세요|인가| 있)|차이|뭐가 ?(?:달라|다르|다른)|왜 ?(?:써|쓰)/],["withdraw",/\b(?:withdraw\w*|(?:get|take|move|pull) (?:my |all |the )*(?:money|funds|usdt) (?:out|back))\b/,/출금|인출|돈\S* ?(?:\S+ )?(?:빼|뺄|뽑|꺼내)/],["deposit",/\b(?:deposit\w*|top ?up|(?:add|put in|fund) (?:my )?(?:money|funds|usdt|account|wallet)|bep-?20)\b/,/입금|충전|돈\S* ?(?:\S+ )?넣/]],$i=[["deposit",/\b(?:which|what) (?:network|chain)\b|(?:어느|무슨|어떤) ?(?:네트워크|체인|망)|(?:돈|입금)\S* ?(?:들어왔|왔|됐|되었)(?!으|을)/],["private",/\blink(?:s|ed|ing)? (?:(?:this|that|it|my) (?:\w+ )?)?(?:to|with) (?:me|my)\b/],["safe",/\bcan (?:you|it|the bot|this bot|anyone|anybody|somebody|someone|they|anoma\w*) (?:\w+ )?(?:spend|take|use|move|touch|access) (?:all )?(?:of )?my (?:money|funds|coins|usdt|crypto|balance)\b(?!.*\bto\b)|사기 ?(?:아니|아냐|맞)/],["time",/\b(?:trade|order|swap|it|this)(?:'s| is)? (?:still )?(?:stuck|pending)\b|\b(?:is|was) (?:it|my (?:trade|order|swap|payment)) (?:done|finished|completed?|filled|through)\b|(?:거래|주문|구매|판매|매수|매도|송금|체결|완료)\S* ?(?:됐|되었|된 ?거|끝났)(?!으|을)/],["cost",/(?<!\b(?:no|without) )\bfees?\??$|수수료[는가은]?\??$/]],jo=/\?|^(?:and |so |but |ok |hey |hi |please )?(?:how|what|what's|whats|why|which|who|where|when|is|are|am|can|could|do|does|did|should|will|would|tell me)\b|얼마|어떻|왜|뭐|뭘|뭔|무엇|무슨|언제|누가|누구|어디|어때|(?:나요|까요?|냐|니|죠|되나|돼|되|임)$|알려/,ki=/\bshould i (?:buy|sell|trade|invest|hold|get)\b|\bwhat to buy\b|\b(?:buy|get|pick|choose) (?:me )?(?:something|anything|the best|a good)\b|\b(?:is|are) .*\bgood (?:buy|investment|time|idea|coin|token)\b|^(?:will|is|are|does|do|can) (?!.*\b(?:alert|tell|notify|remind|if|when|buy|sell)\b).*\b(?:go(?:ing)?(?: to go)? (?:up|down)|pump|dump|moon|rise|crash)\b|(?:^|\s)(?:뭐|뭘|무엇을|어떤 ?거|어느 ?거) ?(?:사지|살까|사야|사면)|추천(?!인)|(?:살까|팔까) 말까|오를까|떨어질까|내릴까|(?:오를|떨어질|내릴) ?(?:것|거) ?같|(?:사|팔아)도 ?(?:돼|되|될|괜찮)/,vi=/^(?:how|what|what's|whats|which|where|why|who|should|어떻게|어떡해|어디|어디서|뭐|뭐야|뭐라고|뭘|뭐를|무엇을|무엇|무슨|어떤|왜|(?:방)?법[은이을]?)$/,xn=e=>e.normalize("NFKC").toLowerCase().replace(/[’‘`´]/g,"'").replace(/\s+/g," ").trim(),Wo=e=>vi.test(e),Jt=e=>{const t=xn(e);return jo.test(t)||jo.test(t.replace(/[!.~\s]+$/,""))},Ai=e=>ki.test(xn(e)),xi=e=>$i.find(([,t])=>t.test(xn(e)))?.[0];function la(e){const{words:t,known:n}=St(e);if(t>=3&&n===t)return;const o=xn(e);return gi.find(([,s,a])=>s.test(o)||a.test(o))?.[0]}const Si=e=>e.split(/\s+/),ua=e=>new Map(e.flatMap(([t,n])=>Si(n).map(o=>[o,t]))),Ti=ua([["buy","buy buying get getting grab purchase ape invest spend put throw"],["sell","sell selling dump unload liquidate close exit"],["swap","swap convert exchange trade turn switch"],["alert","alert alerts notify ping remind watch warn inform"],["price","price prices quote chart charts"],["deposit","deposit"],["withdraw","withdraw send transfer"],["plan","schedule scheduled recurring regularly regular auto automatic automatically dca"],["not","dont cannot not never"],["off","cancel stop delete remove undo abort clear off nevermind"],["if","if when once whenever after until till unless"],["up","up rise rises rising rose risen gain gains gained climb climbs climbed jump jumps jumped pump pumps pumped increase increases increased"],["down","down drop drops dropping dropped fall falls falling fell fallen lose loses lost crash crashes crashed dips dipped dumps decrease decreases decreased"],["above","above over exceed exceeds higher"],["below","below under beneath lower"],["hit","hit hits reach reaches reached touch touches gets becomes equals cross crosses costs moves moved"],["limit","limit"],["to","to"],["by","by"],["at","at"],["all","all everything entire whole"],["except","but except keep keeping leave leaving"],["foreign","won krw eur euro euros gbp pound pounds jpy yen cny yuan € £ ¥ ₩"],["later","tomorrow tonight later soon next"],["oddtime","hour hours minute minutes day days week weeks month months year years weekday weekdays weekend weekends biweekly hourly yearly twice every each last"],["memes","meme memes memecoin memecoins"],["stocks","stock stocks equity equities"],["filler",`of for worth with into in my mine me the a an please pls plz on some and i i'd i'll i'm i've im want wanna would like can could may will do or you u we us our let's lets go goes going gone went gonna
     ahead just now right away today immediately asap quickly quick fast hey hi hello yo ok okay yes yeah yep sure thanks thank thx ty bot sir this that it its it's is be are amount order
     place make do give gimme from using use via coin coins token tokens share shares etf etfs usd usdt dollar dollars buck bucks $ current currently market holding holdings position have has hold own got more
     another again only exactly about around extra back value then rest bag bags stack balance wallet account funds money am`]]),Ve="(?:해|해요|해줘|해줘요|해줘여|해주세여|해줘라|해주세요|해주십시오|해주라|해줄래|해줄래요|해주실래요|해주시겠어요|해라|하자|하고|하기|하라고|할게|할게요|할께|할래|할래요|할까|할까요|합니다|하겠습니다|하려고|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|좀|요)?",Ye="(?:줘|줘요|줘여|줘용|주세여|주세용|주셈|줘라|주세요|주십시오|주라|주라고|줄래|줄래요|주실래요|주시겠어요|줄게|줄게요|주실|주면|주시면|주고|줄)",Pi=/(?:으로|이랑|에서|까지|부터|을|를|은|는|이|가|도|만|로|의|에|랑|하고|과|와|나|요)$/u,Mi=[[["buy"],new RegExp(`^(?:사(?:${Ye}|자|자고|라|라고|봐|봐요|보자|볼게|볼래|볼까|요|죠|고|기|게|다|다줘|면|려고|려고요|두자|둬|놔|놔줘|놓자|는)?|살(?:래|래요|게|게요|께|께요|까|까요|거야|거예요|겁니다)?|삽니다|산다|사겠습니다|사(?:셈|쥬|십시오)|(?:매수|구매|구입|추매|추가매수)${Ve}|담아${Ye}?|담자|담을래)$`)],[["sell"],new RegExp(`^(?:팔(?:아(?:${Ye}|라|라고|요|봐|버려|버리자|치워|치우자)?|자|래|래요|게|게요|께|고|기|다|면|려고|려고요|까|까요|거야|거예요|겁니다|겠습니다)|팝니다|판다|파는|팔(?:셈|쥬|십시오)|털(?:어(?:${Ye}|버려|버리자)?|자)|(?:매도|판매|처분|청산|현금화|정리)${Ve}|던져|던지자)$`)],[["swap"],new RegExp(`^(?:바꿔${Ye}?|바꾸(?:자|고|기)|바꿀(?:래|게|까)요?|(?:환전|교환|스왑)${Ve})$`)],[["alert"],new RegExp(`^(?:알려(?:${Ye}|라|요)?|(?:알림|알람)(?:을|이|도)?${Ve}|울려${Ye}?|말해${Ye}?|얘기해${Ye}?|연락${Ve})$`)],[["price"],/^(?:가격|가격은|가격이|가격을|시세|시세는|시세가|시세를|얼마|얼마야|얼마예요|얼마에요|얼마인가요|얼마임|얼마니|얼마지|얼마죠|얼마나|차트|차트를)$/],[["deposit"],new RegExp(`^(?:입금|충전)${Ve}$`)],[["withdraw"],new RegExp(`^(?:(?:출금|인출|송금|전송)${Ve}|보내(?:${Ye}|기|자|고)?)$`)],[["line"],new RegExp(`^(?:(?:손절|익절|손절매|스탑로스)(?:선|가)?(?:을|를)?${Ve})$`)],[["plan"],new RegExp(`^(?:정기|정기적으로|자동|자동으로|꾸준히|예약${Ve})$`)],[["off"],new RegExp(`^(?:(?:취소|중지|중단|해제|삭제)${Ve}|그만(?:해|둬|두자|하자|할래)?|지워${Ye}?|지우(?:기|자)|꺼${Ye}?|끄(?:기|자|고)|없애${Ye}?|멈춰${Ye}?|됐어|됐어요|관둬|관두자)$`)],[["not"],new RegExp(`^(?:안|안(?:돼|되|될|사|살|팔)[가-힣]*|ᄂ+|못|싫(?:어|어요|다|은데|은데요|습니다)|마|마라|마요|마세요|말자|말래|말아${Ye}?|않(?:아|을래|을게|고)|(?:사|팔)지(?:마|마라|마요|마세요|말고|말자|말아|않아|않을래)?)$`)],[["up","if"],/^(?:오르면|오르거든|오를때|올라가면|올라오면|올랐으면|올랐을때|상승하면|상승시|상승했을때|뛰면|뛰었을때|급등하면|폭등하면|떡상하면|높아지면|높으면|비싸지면|비싸면)$/],[["up"],/^(?:오르|오를|오르거나|올라|올라갈|올라가거나|상승|상승할|급등)$/],[["above","if"],/^(?:넘으면|넘어가면|넘어서면|넘기면|넘을때|넘었을때|이상이면|이상되면|이상일때|초과하면|초과면|초과시|돌파하면|돌파시|돌파했을때|뚫으면|뚫리면|뚫었을때|위면|위로가면|위일때)$/],[["above"],/^(?:이상|이상으로|초과|위|위로|돌파|넘을|넘어|넘게|넘어갈)$/],[["down","if"],/^(?:내리면|내리거든|내릴때|내렸을때|내려가면|내려오면|떨어지면|떨어질때|떨어졌을때|하락하면|하락시|하락했을때|빠지면|빠졌을때|급락하면|폭락하면|떡락하면|낮아지면|낮으면|싸지면|싸면)$/],[["down"],/^(?:내리|내릴|내리거나|내려|내려갈|떨어|떨어질|떨어져|떨어지거나|하락|하락할|급락)$/],[["below","if"],/^(?:이하면|이하이면|이하로가면|이하일때|미만이면|미만일때|아래면|아래로가면|아래일때|밑이면|밑일때|밑돌면|깨지면|깨면|깨졌을때)$/],[["below"],/^(?:이하|이하로|미만|미만으로|아래|아래로|밑|밑으로)$/],[["hit","if"],/^(?:되면|되거든|될때|됐을때|되었을때|가면|오면|닿으면|닿았을때|도달하면|도달시|도달했을때|움직이면|변하면|찍으면|찍을때|찍었을때|이면|일때|뜨면)$/],[["hit"],/^(?:될|도달|도달할|찍을)$/],[["limit"],/^(?:지정가|지정가로)$/],[["if"],/^(?:만약|만약에|만일|때|때에|때마다|경우|경우에)$/],[["all"],/^(?:전부|전부다|다|전량|모두|모두다|몽땅|싹|싹다|전체|죄다)(?:를|을|요)?$/],[["except"],/^(?:남기고|남겨|남겨두고|남겨놓고|빼고|제외|제외하고|제외한|놔두고)$/],[["foreign"],/^(?:원|원어치|만원|만원어치|천원|유로|엔|위안|파운드)$/],[["later"],/^(?:내일|모레|글피|이따|이따가|나중|나중에|다음|다음주|다음주에|다음달|다음달에|다음에|곧)$/],[["oddtime"],/^(?:매시간|매시|격주|격일|격월|매년|평일|평일에|주말|주말에|마다|말일|월말|월초|시간|하루|일주일)$/],[["memes"],/^(?:밈|밈코인|밈코인을|밈코인도)$/],[["stocks"],/^(?:주식|주식을|주식도)$/],["filler",/^(?:어치(?:만|를|씩)?|씩|치|좀|조금|조금만|약간|살짝|코인|코인을|토큰|종목|etf[를을은는도]|지금|바로|당장|그냥|일단|오늘|제발|빨리|얼른|어서|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|해|해줘|해줘요|해주세요|해줄래|해줄래요|해라|하자|할게|할게요|할래|할래요|합니다|하고|하기|하는|싶어|싶다|싶어요|싶은데|싶은데요|싶습니다|줘|줘요|주세요|줄래|줄래요|주라|주실래요|내|제|내가|제가|나|나는|저|저는|나의|저의|네|넵|예|응|어|음|야|봇|봇아|저기|저기요|혹시|한번|한번만|한|번|만큼|정도|정도만|쯤|더|가진|가진거|가진것|가지고|가지고있는|있는|보유|보유한|보유중인|갖고|거|것|걸|그거|이거|걸로|으로|로|을|를|은|는|이|가|도|만|의|에|에서|주문|주문해|주문해줘|주문할게|넣어줘|거래|거래해줘|시장가|시장가로|현재가|현재가로|현재|안녕|안녕하세요|고마워|감사|감사합니다|고고|돈|불|설정|설정해|설정해줘|맞춰|맞춰줘|걸어|걸어줘|켜|켜줘|가격에|시세로|그리고|나머지|나머지는|남은|산|샀던|모은|들고|들고있는|이제|그럼|그러면|자|아|오|와|님|봇님|수|있나요|있어요|있어|있을까요|있니|있을까|좋겠다|좋겠어|좋겠어요|좋겠습니다|고맙겠습니다|감사하겠습니다|다시|또|다른|다른거|아무|아무거나|뭐|뭐든|돼|돼요|되나요|될까요|받아|받아요|나와|나와요|[\u110f\u1112\u1172\u116e\u110b\u1100]+)$/]],Ni=ua([["am","§am 오전 오전에"],["pm","§pm 오후 오후에"],["morning","morning mornings 아침 아침에 아침마다"],["noon","noon midday 정오 정오에 점심 점심에"],["afternoon","afternoon afternoons"],["evening","evening evenings 저녁 저녁에 저녁마다"],["night","night nights 밤 밤에 밤마다"],["midnight","midnight 자정 자정에"],["dawn","새벽 새벽에"],["day","낮 낮에"]]),Bi=[[/^(?:sun|sundays?|일요일.*|일욜)$/,0],[/^(?:mon|mondays?|월요일.*|월욜)$/,1],[/^(?:tues?|tuesdays?|화요일.*|화욜)$/,2],[/^(?:wed|wednesdays?|수요일.*|수욜)$/,3],[/^(?:thu|thurs?|thursdays?|목요일.*|목욜)$/,4],[/^(?:fri|fridays?|금요일.*|금욜)$/,5],[/^(?:sat|saturdays?|토요일.*|토욜)$/,6]],Ii="(?:sun|mon|tue|wed|thu|fri|sat)[a-z]*",Ei=[[/([a-z]{2,})\/usdt?\b/g,"$1"],[/(\d) ?\/ ?(day|week|month)\b/g,"$1 §$2 "],[/\b(?:a|one) share\b/g,"1 share"],[/\btwo shares\b/g,"2 shares"],[/(?<![가-힣])(?:한|하나) ?(주|개)(?=만|씩|를|을|\s|$)/g,"1$1"],[/(?<![가-힣])두 ?(주|개)(?=만|씩|를|을|\s|$)/g,"2$1"],[/(\p{Sc}) (?=\d)/gu,"$1"],[/(\d) (?=(?:달러|달라|딸라|불|usdt|usd|dollars?|bucks?|tether|테더|%|퍼센트|프로|percent|pct|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|위안|파운드|shares?|coins?|tokens?|pieces?|units?)(?![a-z\d]))/g,"$1"],[/(\d) (?=\$(?![\p{L}\d]))/gu,"$1"],[/(\d) (?=(?:개|주|원)(?=\s|어치|씩|만|을|를|으로|$))/g,"$1"],[/(\d) (?=(?:만|천|백)\s?(?:원|달러|불))/g,"$1"],[/(s&p|\bsp|에스앤피) ?-?500(?=\s|[를을은는이가도에의로]|으로|만(?! ?(?:원|달러|불))|$)/g,"s&p"],[/(nasdaq|나스닥) ?-?100(?=\s|[를을은는이가도에의로]|으로|만(?! ?(?:원|달러|불))|$)/g,"$1"],[/(\d(?:달러|달라|딸라|불|usdt|%|퍼센트|프로)?) ?(?:이?면|일 ?(?:때|경우)에?)(?=\s|$)(?!.*(?:얼마|몇|충분)| ?돼)/g,"$1 되면 "],[/(\d\S*) ?(?:이상|넘게|초과)(?:이?나)? (?=(?:더 )?(?:오르|오를|올라|올랐을|상승|뛰|급등|폭등|떨어지|떨어질|떨어졌을|내리|내릴|내려|내렸을|하락|빠지|빠질|빠졌을|급락|폭락))/g,"$1 "],[/(?<=\b(?:drop|fall|down|lose|crash|dip|decrease|rise|gain|up|climb|jump|pump|increase)[a-z]* (?:by )?)(?:more than|at least|over) (?=\$?\d)/g,""],[/(?<=\b(?:alert|notify|ping|remind|warn|tell me|let me know|if|when|once)\b.*)\b(?:(?:less|lower|cheaper) than|at most) (?=\$?\d)/g," below "],[/(?<=\b(?:alert|notify|ping|remind|warn|tell me|let me know|if|when|once)\b.*)\b(?:(?:more|higher|greater) than|at least) (?=\$?\d)/g," above "],[/([가-힣]*[랐렸졌었했됐])을 (?=때)/g,"$1을"],[/(상승|하락|돌파|도달|초과) (?=시(?:\s|$))/g,"$1"],[/([가-힣])(?=[+-]?\$?\d)/g,"$1 "],[/(?<![\p{L}\d])(buy|sell)(?=\$?\d)/gu,"$1 "],[/(?<=\d%)(?=[a-z])/g," "],[/(\d) ?분의 ?(\d)/g,"$2/$1"],[/삼 ?분의 ?일/g," 1/3 "],[/삼 ?분의 ?이(?=\s|$|만|를)/g," 2/3 "],[/사 ?분의 ?일/g," 1/4 "],[/\b(?:one|a) (?=(?:half|third|quarter)\b)/g,""],[/\btwo[ -]thirds\b/g," 2/3 "],[/\bthree[ -]quarters\b/g," 3/4 "],[/(?<=\b(?:buy|get|spend|invest|grab|purchase) )up to (?=\$?\d)/g,""],[/(사|팔아) (?=(?:놔|놓|두|둬|버려|버리)[가-힣]*(?:\s|$))/g,"$1"],[/\bstop[ -]?loss(?:es)?\b|\btake[ -]?profits?\b|\b(?:tp|sl)\b/g," §line "],[/(?:(?<![\p{L}\d])(?:ca|contract|token|address|contract address|token address|컨트랙트|컨트랙트 주소|토큰 주소|코인 주소|주소)) ?(?=0x[\da-f]{40}(?![\da-z]))/gu," "],[/\bget rid of\b|\bcash out\b/g," sell "],[/\b(?:to|into|for|in) (?:(?:cash|usdt?|dollars?|bucks|tether)\b|\$(?!\d))/g," to usdt "],[/\b(?:get|take|pull) (?=(?:(?:my|me|all(?: of)?|some|everything|half|money|profits?|\$?\d[\d.]*[a-z$]*|usdt|usd|dollars?|bucks?) )*(?:(?:back |out )?from|out of) (?!(?:my |the )?(?:wallet|balance|account|funds)\b))/g," sell "],[/^(?!.*\b(?:buy|get|sell)\b)(?=.* (?:back )?(?:to|into|in|for) usdt(?: (?:please|pls|plz|now|asap))? *$)(.*)\b(?:put|invest|spend|throw|move|turn)\b/,"$1 sell "],[/^(?!.*\b(?:buy|get|grab|purchase|sell|swap|convert|exchange|trade|switch|alert|send|withdraw)\b)(.*\p{L}.*?) (?:back )?(?:to|into) usdt(?= *(?:please|pls|plz|now|asap)? *$)/u,"$1 swap to usdt"],[/\b(?:buy|get|grab|purchase)(?: (?:me|back|some|my))* (?=\$?[\d.]*(?:usdt|usd|dollars?|bucks?|cash|\$)?(?: (?:of |in )?usdt)? (?:back )?(?:with|using|from|for(?= (?:all|half|some|my|\d))) (?:(?:all|half|some|of|my|the|\d[\d.]*%?) )*(?!usdt|usd|cash|wallet|balance|account|\d|\$)\p{L})(?=\$|[\d.]+(?:usdt|usd|dollars?|bucks?|\$)|usdt|cash)/gu," sell "],[/\b(?:buy|get|grab|purchase)(?: me| back)* (?=(?:\$[\d.]+|[\d.]+ ?(?:usdt|usd|dollars?|bucks?|\$)) for (?!usdt|usd|cash|\d|\$)\p{L})/gu," "],[/^ ?(?:i |i'm |im |i am )?(?:(?:want|wanna|need|get|going|to|be|all|go) )*out of (?=(?:my |all |this |that )*(?!money|cash|usdt|usd|funds|time|wallet|balance|account)\p{L})/u," sell "],[/\bout (?:of|from)\b/g," from "],[/현금으로/g," usdt로 "],[/^(?!.*(?:사|살|삽|매수|구매|구입|담|팔|팝|매도|판매|처분|청산|정리|던|바꿔|바꾸|바꿀|환전|교환|스왑|알려|알림|알람|입금|출금|송금|보내|이체))(.*\p{L}.*?) (?:usdt|달러|달라|테더|돈)(?:으로|로)(?= *(?:다시|좀|해 ?줘\S*|해 ?주세요|부탁\S*|요)? *$)/u,"$1 usdt로 바꿔줘"],[/([\p{L}&]+)로 (?:usdt|달러|테더) (?=(?:사|매수|구매))\S+/gu,"$1 usdt로 바꿔줘"],[/(?<!\p{L})(?!(?:계좌|지갑|잔고|은행|거래소|여기|거기)에서)([\p{L}&]+)에서 (.*?)(?:빼|꺼내)(?:줘|줘요|주세요|줄래|자|기|서)?(?= |$)/gu,"$1 $2 팔아줘"],[/\bonce(?= *$)/g," "],[/\bbuy the dip\b/g," buy "],[/\b(?:let me know|tell me|message me|text me)\b|\b(?:want|wanna|like|need) (?:to )?know (?=when|if|once)/g," alert "],[/\bset (?:up )?(?=.*\balerts?\b)|\b(?:breaks|trades) (?=above|over|below|under|at)/g,""],[/\b(?:alert|notify|ping|remind|warn) me\b/g," alert "],[/\bnever ?mind\b/g," nevermind "],[/\bas soon as\b/g," once "],[/\bhow (?:much|many)\b/g," price "],[/\b(?:do|does|did|can|could|should|would|will) not\b/g," don't "],[/\b(?:nearly|almost) (?:all|everything)\b|거의 ?(?:전부|모두|다)(?=\s|$)/g,` ${rn*100}% `],[/\bof all\b/g," of "],[/올인|풀매수|몰빵/g," 사 전부 "],[/(?<![\d:])(\d{1,2}):(\d{2})(?: ?([ap]m)(?![a-z]))?(?:에|마다)?(?![a-z\d])/g," §t$1:$2 §$3 "],[/\bhalf past (\d{1,2})(?: ?([ap]m)\b)?/g," §t$1:30 §$2 "],[/(?<![\d:])(\d{1,2}) ?o'?clock(?: ?([ap]m)\b)?/g," §t$1:00 §$2 "],[/(?<![\d:])(\d{1,2}) ?([ap]m)(?![a-z])/g," §t$1:00 §$2 "],[/(?<![\d:])(\d{1,2}) ?시 ?(\d{1,2}) ?분(?: ?(?:정도|쯤))?(?:에는|에|마다)?/g," §t$1:$2 "],[/(?<![\d:])(\d{1,2}) ?시 ?반(?: ?쯤)?(?:에는|에|마다)?(?=\s|$)/g," §t$1:30 "],[/(?<![\d:])(\d{1,2}) ?시(?: ?(?:정각|쯤))?(?:에는|에|마다)?(?=\s|$)/g," §t$1:00 "],[/(?<!§)\b([ap]m) (?=§t)/g," §$1 "],[/\bevery single (?=day|week|month)/g,"every "],[/\bevery (\d{1,2}(?:st|nd|rd|th)\b)(?: of (?:the|each|every) month\b)?/g," §month $1 "],[/((?:매달|매월) ?\d{1,2}일)(?:에|마다)/g,"$1"],[/\bonce (?=(?:a|per|every) (?:day|week|month)\b)/g," "],[/\b(?:every|each|a|per) ?day\b|\beveryday\b|\bdaily\b/g," §day "],[/\b(?:every|each) (?=(?:morning|evening|night)s?\b)/g," §day "],[/\b(?:every|each) weekdays?\b|\b(?:every|each) weekends?\b/g," §odd "],[/\b(?:every|each|a|per) week\b|\bweekly\b/g," §week "],[/\b(?:every|each|a|per) month\b|\bmonthly\b/g," §month "],[new RegExp(`\\b(?:every|each) (?=${Ii}\\b)`,"g")," §week "],[/\b(?:on )?((?:sun|mon|tues|wednes|thurs|fri|satur)days)\b/g," §week $1 "],[/\b(?:\d+ times|\d+x|every other|every (?:\d+|two|three|few|second))\b/g," §odd "],[/하루(?= ?(?:한|1) ?번| ?\$?\d)/g," §day "],[/(?:(?:\d+|한|두|세|네|몇) ?(?:시간|분|초)|(?:[2-9]|\d{2,}|두|세|네|다섯|몇) ?(?:일|주일?|달|개월|년)) ?(?:마다|간격|에(?= ?(?:한|1) ?번))|(?:이틀|사흘|나흘|열흘|보름)(?:마다|에)?/g," §odd "],[/(?:1 ?주일?|일주일|주)마다|(?:1 ?주일?|일주일|한 ?주)에/g," §week "],[/1 ?일마다/g," §day "],[/(?:매일\s?){2}|매일(?:마다|에)?|날마다|하루마다|하루에/g," §day "],[/매주 ?[월화수목금토일](?: ?[월화수목토일]| ?금(?! ?\$?\d))+(?:에|마다)?(?=\s|$)/g," §odd "],[/매주 ([월화수목금토일])(?=\s|$)/g," §week $1요일 "],[/매주(?:에)?/g," §week "],[/(?:매달|매월) ?(?:말일|마지막 ?날|말)(?:에|마다)?(?=\s|$)/g," §month §odd "],[/매달(?:마다|에)?|매월(?:마다|에)?|(?:1 ?)?(?:달|개월)마다|(?:한|1) ?(?:달|개월)(?:마다|에)/g," §month "],[/([월화수목금토일]요일)마다/g," §week $1 "],[/(?<!\d)(?:한|1) ?번(?:씩|만)?(?=\s|$)/g," "],[/(?:두|세|네|\d+) ?번(?:씩|만)?(?=\s|$)|(?:주|월|일|하루에?) ?\d+ ?회/g," §odd "]];function Oi(e){const t=e.normalize("NFKC").toLowerCase().replace(/[’‘`´]/g,"'").replace(/[−–—]/g,"-").replace(/\u2044/g,"/").replace(/^\s*\/(\w+)(?:@\w+)?/,"$1").replace(/(?<![\d.,])([1-9]\d{0,2}(?:,\d{3})+)(?!\d|,\d)/g,a=>a.replace(/,/g,"")),n=/\d,\d/.test(t)||/\d[\u00b2\u00b3\u00b9\u2070-\u2089]/.test(e)||/(?<![\d.,:]|(?:nasdaq|나스닥|s&p|\bsp|에스앤피) ?-?\d{0,2})[1-9]\d{0,2}(?: \d{3})+(?![\d.,:%$])(?! ?(?:usdt|usd|달러|불|dollars?|bucks?|%|퍼센트|프로)[^\d]*\d)/.test(t),o=t.replace(/\b([ap])\s?\.\s?m\b\.?/g,"$1m").replace(/(?<![\p{L}\d])\.(?=\d)/gu,"0.").replace(/@[a-z]\w*/g," ").replace(/@/g," at ").replace(/(?:[-=]+>|[→⇒])(?=\s*\p{L})/gu," swap to ").replace(/[-=]+>|[→⇒]/g," to ").replace(/(?<=\d.*)(?:<3+\s*)+$/," ").replace(/(?:<=?|[≤≦])(?= ?\$? ?\d)/g," below ").replace(/(?:>=?|[≥≧])(?= ?\$? ?\d)/g," above ").replace(/[^\p{L}\p{N}\p{Sc}\s%&'+\-.:/]/gu," ").replace(/(?<=\p{L})-(?=\$?\d)/gu," -").replace(/(?<!\d)[.:]|[.:](?!\d)|\/(?![\p{L}\d])|(?<![\p{L}\d])\/|[+-](?!\$?\d)|(?<=\d)-/gu," "),s=a=>a.replace(/\s+/g," ");return{text:s(Ei.reduce((a,[r,i])=>s(a.replace(r,i)),s(` ${o} `))).trim(),broken:n}}const Ci=[["cash","달러|달라|딸라|불|usdt|usd|dollars?|bucks?|tether|테더|\\$"],["percent","%|퍼센트|퍼|프로|percent|pct"],["foreign","(?:만|천|백)*원|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|엔|위안|파운드|(?!\\$)\\p{Sc}"],["count","(?:만|천|백)?(?:개|주)|k|m|shares?|coins?|tokens?|pieces?|units?|만(?:달러|불)?|천(?:달러|불)?|백(?:달러|불)?"]],Li=new RegExp(`^([+-]?)(\\p{Sc}?)([+-]?)(\\d+(?:\\.\\d+)?)(?:${Ci.map(([,e])=>`(${e})`).join("|")})?(?:어치|치|짜리|정도|쯤|가량|만큼|씩|만)*(로|으로|까지|보다|에|이|가|을|를|은|는|의)?만?(?:이?요|예요|이에요)?$`,"u"),Di={k:1e3,m:1e6,백:100,천:1e3,만:1e4},Ui=/[개주a-z]$/;function ji(e){const t=Li.exec(e);if(!t)return;const[,n,o,s,a,r,i,d,c,u]=t,v=n||s;if(d||o&&o!=="$")return[{is:"foreign",text:e}];if(c)return[{is:"count",text:e,...Ui.test(c)&&{n:Number(a)*(Di[c[0]]??1)}}];const C=u==="에"?[{is:"at",text:u}]:u&&/^(?:로|으로|까지|보다|이|가)$/.test(u)?[{is:"to",text:u}]:[];return[{is:i?"percent":r||o?"cash":"number",n:a,sign:v},...C]}const Fo=/[가-힣]/;function Wi(e){function t(a){const r=a.replace(/^[$#](?=\D)/,""),i=r.replace(Pi,"");for(const d of[a,r,i,i.replace(/(?:코인|토큰|주식)$/u,"")]){const c=d?It(e,d):void 0;if(c)return{is:"coin",token:c}}}function n(a){if(a==="§day"||a==="§week"||a==="§month")return[{is:"every",every:a.slice(1)}];if(a==="§")return[];if(a==="§odd")return[{is:"oddtime",text:""}];if(a==="§line")return[{is:"line",text:""}];const r=/^§t(\d+):(\d+)$/.exec(a);if(r)return[{is:"clock",hour:Number(r[1]),minute:Number(r[2])}];const i=t(a);if(i)return/로$/.test(a)&&!It(e,a)?[i,{is:"to",text:"로"}]:[i];const d=ji(a);if(d)return d;const c=/^(\d)\/(\d)(?:만|씩|을|를)?$/.exec(a);if(c&&Number(c[1])>0&&Number(c[1])<Number(c[2]))return[{is:"part",n:Number(c[1])/Number(c[2])}];if(/^(?:half|절반|반절|반)(?:만|을|은|정도|만요|이요|요)?$/.test(a))return[{is:"part",n:.5}];if(a==="quarter")return[{is:"part",n:.25}];if(a==="third")return[{is:"part",n:1/3}];const u=/^(\d{1,2})(?:st|nd|rd|th|일|일에|일날)$/.exec(a);if(u)return[{is:"monthday",n:Number(u[1])}];const v=Bi.find(([Q])=>Q.test(a));if(v)return[{is:"weekday",n:v[1]}];const C=Ni.get(a);if(C)return[{is:"half",half:C}];if(/^[a-z]+n't$/.test(a))return[{is:"not",text:a}];const L=Ti.get(a);if(L)return L==="filler"?[]:[{is:L,text:a}];const F=Mi.find(([,Q])=>Q.test(a));if(F)return F[0]==="filler"?[]:F[0].map(Q=>({is:Q,text:a}))}function o(a,r){return r.has(a)||r.set(a,s(a,r)),r.get(a)}function s(a,r){const i=/^(\$?\d+(?:\.\d+)?)([a-z$][a-z\d$&]*)$/.exec(a)??/^([a-z]+)(\d+(?:\.\d+)?)$/.exec(a);if(i&&!Fo.test(a)){const d=[n(i[1]),n(i[2])];return d.every(c=>c?.some(u=>u.is==="coin"||u.is==="number"||u.is==="cash"))?d.flatMap(c=>c):void 0}if(!(!Fo.test(a)||a.length>24))for(let d=a.length-1;d>0;d--){const[c,u]=[a.slice(0,d),a.slice(d)];if(/[\d.]$/.test(c)&&/^[\d.]/.test(u)||c.length===1&&!"다좀반금".includes(c))continue;const v=n(c);if(!v)continue;const L=(u.length>1||u==="사"&&v.some(F=>F.is==="coin"||F.is==="cash")?n(u):void 0)??o(u,r);if(L)return[...v,...L]}}return a=>{const{text:r,broken:i}=Oi(a),d=r.split(" ").filter(Boolean),c=[],u=new Map;for(let v=0;v<d.length;){const C=[4,3,2].map(F=>({n:F,name:d.slice(v,v+F)})).filter(({n:F,name:Q})=>Q.length===F&&!Q.some(H=>/^[§\d]/.test(H))).map(({n:F,name:Q})=>({n:F,coin:t(Q.join(" "))??t(Q.join(""))})).find(({coin:F})=>F);if(C){c.push(C.coin),v+=C.n;continue}const L=d[v++];c.push(...n(L)??o(L,u)??[{is:"odd",text:L}])}return{parts:Hi(c),broken:i}}}function Fi(e,t){if(e===24&&!t)return 0;if(!(e>23))switch(t){case void 0:return e;case"am":case"dawn":return e>12?void 0:e%12;case"morning":return e>12?void 0:e;case"pm":case"afternoon":return e<12?e+12:e;case"noon":case"day":return e<10?e+12:e;case"evening":return e===12?void 0:e<12?e+12:e;case"night":return e===12?0:e>=6&&e<12?e+12:e;case"midnight":return e===12||e===0?0:void 0}}const Ri={morning:9,noon:12,evening:19,night:21,midnight:0},Yi=e=>e?.is==="at"?e.text:void 0;function Hi(e){const t=e.some(u=>u.is==="every"),n=e.map((u,v)=>t&&u.is==="number"&&(e[v-1]?.is==="at"||Yi(e[v+1])==="에")?{is:"clock",hour:Number(u.n),minute:0}:u),o=n.filter(u=>u.is==="clock"),s=[...new Set(n.flatMap(u=>u.is==="half"?[u.half]:[]))],a=n.filter(u=>u.is!=="clock"&&u.is!=="half");if(!o.length&&!s.length)return a;const[r]=o,i=s[0]&&Ri[s[0]],d=r?Fi(r.hour,s[0]):i,c=r?.minute??0;return o.length>1||s.length>1||d===void 0||c>59?[...a,{is:"oddtime",text:""}]:[...a,{is:"time",hour:d,minute:c}]}const Jn=e=>e.kind==="unknown"&&["no-token","word","unclear"].includes(e.reason),qi=[[/^((내\s*)?(잔고|잔액|계좌|지갑|돈|손익|수익률?|보유\s*(코인|종목)|포지션)|(\S+\s+){0,3}얼마나?\s*(있|남|벌|잃|가지고|갖고)\S*|(내\s*)?(잔고|잔액|손익|수익|돈)(은|는|이|가)?\s*얼마\S*|(내\s*)?돈(은|이)?\s*어디\S*(\s*있\S*)?|(what('?s|\s+is)\s+)?((my|open)\s+)*(balance|portfolio|holdings|positions?|wallet|money|profits?|pnl)|where('?s|\s+is|\s+are)\s+my\s+(money|balance|funds|usdt|coins)|what('?s|\s+is)\s+in\s+(my|the)\s+(wallet|account)|is\s+(this|it)\s+(real|pretend|fake)\s+money|((이거|이건|이게|지금)\s*)?(진짜|가짜|실제)\s*돈(이야|이에요|인가요?|입니까|이냐|이죠|이지|맞\S*)|what\s+do\s+i\s+have|(how\s+(much|many)|what)\b.*\bi\s+(have|own|hold))$/,"balance"],[/^(남(이|들이)\s*보는\s*(것|거|걸|나|내\s*모습)|남에게\s*보이는\s*(것|거)|남(의|들)\s*눈(으로\s*보기)?|남|(누가|남(이|들이))\s*((뭐|뭘|무엇을)\s*)?(봐|볼|보)\S*(\s*수\s*있\S*)?|who (can see|sees)\b.*|(how\s+well\s+)?am\s+i(\s+(well|really|still|now))*\s+(hidden|private|anonymous|visible|exposed)(\s+now)?|how\s+(well\s+)?(hidden|private|anonymous)\s+am\s+i(\s+now)?|((나|저)(는|은)?\s*)?((지금|얼마나|잘|제대로)\s*)*(숨|들키|들켰)\S*(\s*있\S*)?|(the\s+)?stranger|strangers?('s)?\s*view|others(\s+see)?|what\s*(do\s*)?(others|strangers)\s*see(\s+of\s+me)?|eye)$/,"eye"],[/^(입금|충전|돈\s*넣기|(돈|입금)\s*어떻게\s*(넣|해|하)\S*|((내|입금|지갑|계좌)\s*)*주소(는|가)?(\s*(뭐|어디)\S*)?|deposit|add\s*(money|funds)|top\s*up|where\s+(do|should|can|must)\s+i\s+(send|transfer)\b.*|((what('?s|\s+is)|where('?s|\s+is))\s+)?((my|the|deposit|wallet)\s+)*address)$/,"deposit"],[/^(출금|인출|송금|보내기|돈\s*빼기|withdraw(al)?|send|send\s*out|send\s*money)$/,"withdraw"],[/^(규칙|((내|하루|오늘)\s*)*(한도|설정)(는|은|가|이|를|을)?(\s*얼마\S*|\s.*(바꿔|바꿀|변경|올려|올릴|높여|내려|낮춰|늘려|줄여)\S*(\s*줘\S*)?)?|rules|(my\s+)?limits?|(change|raise|lower|increase|reduce|set)\s+(my\s+|the\s+)?((daily|day)\s+)?limits?(\s+(to|at)\s.*)?|max(imum)?\s+(per\s+)?(day|trade|buy)\b.*|daily\s+max(imum)?\b.*|((change|open)\s+(my\s+|the\s+)?)?settings)$/,"rules"],[/^(알림|알람|가격\s*알림|(my\s+)?alerts?|price\s*alerts?)$/,"alerts"],[/^(예약|(예약|정기|자동)\s*(매수|구매)|(my\s+)?plans?|schedules?|scheduled\s*buys?)$/,"plans"],[/^(목록|((코인|종목|토큰|주식)\s*)?(코인|종목|토큰|주식|목록)|((뭐|뭘|무엇을)|(무슨|어떤|어느)\s*(코인|종목|토큰|주식)[을를이가은는]?)\s*(살\s*수\s*)?있\S*|가격|시세|(coin|token|stock)?\s*list|tokens|coins|stocks|prices?|(what|which)\s+((coins?|tokens?|stocks?)\s+)?(can\s+(i|you)\s+(buy|sell|trade)|do\s+you\s+(have|trade|support)|are\s+(there|listed|supported)))$/,"tokens"],[/^(도움말|도움|도와\s*(줘요?|주세요)|사용법|어떻게\s*(써|쓰|사용|하|작동|동작)\S*|뭐\s*할\s*수\s*있\S*|고객\s*센터|상담(원|사)?|문의(하기)?|(i\s+need\s+)?help(\s+me)?|support|contact|commands|how\s+do(es)?\s+(this|it|you|the)(\s+bot)?\s+work|how\s+(to|do\s+i|can\s+i)\s+use\s+(this|it|you|the)(\s+bot)?|what\s+can\s+(you|i)\s+do)$/,"help"],[/^((i\s+have\s+)?(a\s+|some\s+|more\s+)?questions?|faqs?|q\s*&\s*a|ask(\s+you)?(\s+(something|a\s+question|questions))?|what\s+can\s+i\s+ask(\s+you)?|((자주\s*묻는|다른)\s*)?질문(이|이요|요|들|\s*목록)?(\s*(있|할|하|좀)\S*)?|((뭐|뭘|무엇을|뭐든)\s*(좀\s*)?)?물어\s*(볼|봐)\S*(\s*(게|것|거|수|돼|되)\S*)?(\s*있\S*)?|궁금(해|한)\S*(\s*(게|것|거|점)\S*)?(\s*(있|많)\S*)?)$/,"questions"],[/^(메뉴|시작|(다시\s*)?처음(으로|부터)?(\s*(다시|시작|할래|하기)\S*)*|다시\s*시작\S*|초기화\S*|홈|메인|뒤로(\s*가기)?|안녕|안녕하세요|하이|헬로우?|ㅎㅇ+|좋은\s*(아침|저녁|하루)\S*|(main\s*)?menu|home|back|start(\s+(over|again|from\s+(scratch|the\s+beginning)))?|restart|reset|begin(\s+again)?|(hi|hello|hey)(\s+(there|bot))?|good\s+(morning|afternoon|evening|night)|gm|gn)$/,"menu"],[/^(연습\s*(그만|끝|끝내기|종료|나가기)(\s*할래|\s*해줘)?|(leave|stop|end|quit|exit)\s+(the\s+)?(practice|demo)|(진짜|실제)\s*(돈|계좌)\S*(\s*할래\S*)?|실전|real\s+(money|account))$/,"leave"],[/^(모의\s*(투자|거래)|paper\s*trad(e|ing)|연습(\s*모드)?(\s*(할래|할게|시작|해볼래|하고\s*싶어)\S*)?|(start\s+)?(the\s+)?(practice|demo)(\s+mode)?|try)$/,"practice"],[/^(언어(\s*(변경|바꾸기|바꿔\s*줘))?|(한국어|한국말|영어|한글)(로)?(\s*(해\s*줘|바꿔\s*줘|변경|말해\s*줘|할래))?|(change\s+)?(the\s+)?language|((switch|change)\s+to\s+|speak\s+|in\s+)?(english|korean))$/,"language"],[/^((회원\s*|계정\s*|계좌\s*)?탈퇴|(내\s*)?(정보|기록|데이터|계정|계좌)\s*(모두|전부|다)?\s*(지우기|지워\s*줘?|삭제)|forget(\s*me)?|(delete|remove|erase|close)\s*(all\s+)?(my\s*)?(data|account|everything|history)|stop\s+watching(\s+(me|my\s+account))?)$/,"forget"],[/^(고마워요?|고맙습니다|고맙다|감사합니다|감사해요|감사|땡큐|ㄱㅅ|ㄳ|수고(했어요?|하셨습니다)?|(thanks?(\s+you)?(\s+(so|very)\s+much|\s+a\s+lot)?|thx|ty)(\s+(bro|man|mate))?)$/,"thanks"],[/^(네+|넵|넹|예|응|ㅇㅇ|ㅇㅋ|오케이|오키|좋아요?|그래요?|맞(아요?|습니다|음)|확인|승인(\s*할게요?|\s*해\s*줘요?)?|해\s*줘요?|yes(\s+please)?|yeah|yep|yup|y|ok(ay)?|sure|(that'?s\s+)?(right|correct)|do\s+it|go(\s+ahead)?|confirm|approved?|👍|👌|✅|🆗)$/,"yes"],[/^(아니|아니요?|아뇨|ㄴㄴ+|노노|(안\s*(해|할래|사|살래)|싫어|(사지|하지)\s*마)(요|세요)?|나중에(\s*할게요?)?|no(\s+thanks?)?|nope|nah|((no|nope|nah),?\s+)?(don'?t|not\s+now|(maybe\s+)?later|forget\s+it|never\s*mind)|nvm|👎|❌)$/,"no"]],_i=/^(?:please\s+|i\s+(?:want|need|would\s+like)\s+to\s+|i'd\s+like\s+to\s+|(?:how|where)\s+(?:do|can)\s+i\s+|(?:can|could)\s+(?:i|you)\s+)?(?:(?:show|open|see|check)\s+(?:me\s+)?(?:my\s+|the\s+)?)?|\s*(?:좀\s*)?(?:보여\s*줘|보여\s*주세요|알려\s*줘|알려\s*주세요|열어\s*줘|확인|볼래|please)$/g,zi=/자동\s*(매매|거래)|알아서\s*(사|팔|매매|거래|투자)|\b(auto|copy)[- ]?trad(e|es|ing)\b|\b(trade|invest) for me\b/,Ki=16,bn=1e-4,xe=(e,t)=>({kind:"unknown",reason:e,...t&&{word:t}});function Gi(e){const t=e.trim().toLowerCase().replace(/^\/(\w+)(@\w+)?/,"$1").replace(/[!?.~\s]+$/,"").replace(/\s+/g," ").replace(/[’‘`´]/g,"'");if(e.trim()==="?")return{kind:"help"};if(zi.test(t))return xe("alone");for(const n of[t,t.replace(_i,"").trim()])for(const[o,s]of qi)if(o.test(n))return{kind:s}}const Nn=new WeakMap;function Qi(e,t,n,o){const s=Gi(t);if(s)return s;if(t.length>300)return xe("unclear");const{text:a,coin:r,lost:i,stranger:d}=yi(e,t,o);if(i)return xe("link");const c=Ro(e,a,n,r!==void 0);if(!Jn(c))return c;if(r)return Ro(e,r,n);const u=c.kind==="unknown"&&c.reason==="no-token";if(d)return xe(u?"no-token":"address",qt(d));const v=u&&!Jt(a)?void 0:la(a);if(v)return v==="deposit"||v==="withdraw"?{kind:v}:{kind:"about",topic:v};const{words:C,known:L}=St(a);return L===C?xe("unclear"):c}function Ro(e,t,n,o=!1){Nn.has(e)||Nn.set(e,Wi(e));const{parts:s,broken:a}=Nn.get(e)(t),r=(...f)=>s.some(S=>f.includes(S.is)),i=f=>s.filter(S=>S.is===f),d=i("coin").map(f=>f.token),c=[...new Set(d)].filter(f=>f.symbol!==J),u=i("odd").map(f=>f.text),v=f=>[...new Set(i(f).map(S=>Number(S.n)))],C=r("buy","sell","swap"),L=r("every"),[F]=[["if"],["up","down","above","below","hit"],["at"]].map(f=>s.findIndex((S,R)=>f.includes(S.is)&&(S.is!=="at"||Q(R)))).filter(f=>f>=0);function Q(f){const S=s[H(f)?f-1:f+1];return S?.is==="cash"||S?.is==="number"}function H(f){const S=s[f];return"text"in S&&/[가-힣]/.test(S.text)}const O=F!==void 0||r("limit"),ae=f=>f.swapProviders.length?{kind:"coin",token:f}:xe("not-tradable",f.symbol),_=r("cash","number","percent");if(Ai(t))return c.length===1?ae(c[0]):{kind:"about",topic:"advice"};const Y=C&&c.length===1&&_&&/^\s*(?:can|could|would|will) you\b|줘|줄/i.test(t),D=xi(t)??(u.length&&!Y&&Jt(t)?la(t):void 0);if(D==="deposit")return{kind:"deposit"};if(D&&D!=="withdraw"){const f=D==="cost"&&!_&&!/fee|gas|slippage|commission|charge|수수료|가스|슬리피지/i.test(t);return c.length===1&&(f||D==="safe")?ae(c[0]):{kind:"about",topic:D}}if(a&&(C||L||r("alert")||n))return xe("no-amount");if(r("off")||r("not")&&(C||c.length>0))return r("alert")?{kind:"alerts"}:L||r("plan")?{kind:"plans"}:c.length>1?xe("one-at-a-time"):{kind:"cancel",...c[0]&&{token:c[0]}};const p=r("line")&&c.length===1&&!r("cash","number","percent","alert","if")&&/(?:손절|익절)매?(?:해|하|할|쳐|치)|\btake (?:some )?profits?\b/i.test(t);if(r("line")&&!p)return{kind:"rules"};if(c.length>1&&(C||L||r("alert"))||r("buy")&&r("sell")||C&&r("deposit","withdraw"))return xe("one-at-a-time");if(r("foreign")&&(C||L||r("alert")||c.length>0||s.length===1||n))return xe("only-usdt");const y=s.some(f=>"sign"in f&&f.sign==="-"),x=f=>{const S=c[0]??(u.length?void 0:f),R=u.filter(V=>!Wo(V));return S?S.swapProviders.length?{token:S}:{no:xe("not-tradable",S.symbol)}:R.length?{no:xe("no-token",R.reduce((V,he)=>he.length>V.length?he:V))}:r("swap")||!d.length?{}:{no:xe("cash-token")}},A=()=>{const[f,S]=[v("cash"),v("number")],R=f.length===1?f[0]:f.length===0&&S.length===1&&(S[0]>=1||n&&!C)?S[0]:void 0,V=i(f.length?"cash":"number")[0]?.n;return!R||V.length>Ki||y||r("percent","part","all","except","count")?{sure:!1}:{spend:V,sure:f.length+S.length===1}},w=()=>{const f=[...new Set([...v("percent").map(S=>S/100),...i("part").map(S=>S.n),...n?.purpose==="sell"&&!C&&!c.length?v("number").map(S=>S/100):[]])];if(!(y||r("cash","count")||r("number")&&(C||c.length>0||n?.purpose!=="sell"))&&!(i("percent").length+i("part").length>1))return r("except")?f.length===1&&f[0]>0&&1-f[0]>=bn?1-f[0]:void 0:r("all")?f.every(S=>S===1)?1:void 0:f.length===1&&f[0]>=bn&&f[0]<=1?f[0]:void 0},P=(f,S)=>u.length||!S?{kind:"unsure",guess:f,odd:u}:f;function N(){const[f,S]=[...i("count").map(R=>R.n??0),...v("number")];return!r("cash")&&S===void 0&&!y&&f>0&&f<1e15?f:void 0}function g(f){const{spend:S=C?void 0:f?.spend,sure:R}=A(),{token:V,no:he}=x(f?.token);if(he&&!(S&&he.kind==="unknown"&&he.reason==="cash-token"))return he;if(!V)return{kind:"pick",purpose:"buy",...S&&{spend:S},...r("memes")?{shelf:"meme"}:r("stocks")?{shelf:"stock"}:{}};const ee=S?void 0:N(),le=C&&c.length>0&&!r("cash");return S?P({kind:"buy",token:V,spend:S,...le&&{bare:le}},R||f?.spend===S&&!r("cash","number","percent","part","all","except","count")):{kind:"pick",purpose:"buy",token:V,...ee&&{many:ee}}}function I(f){const S=w()??(C||r("cash","number","percent","part","count")?void 0:f?.fraction);if(r("except")&&!r("percent","part","cash","number","count"))return xe("one-at-a-time");const{token:R,no:V}=x(f?.token);if(V)return V;const[he,ee]=v("cash"),[le,me]=S||!R||r("percent","part","all")?[]:[N(),ee===void 0&&!r("number","count")&&!y&&he<1e15?he:void 0];return!R||!S?{kind:"pick",purpose:"sell",...R&&{token:R},...S&&{fraction:S},...le&&{many:le},...me&&{worth:me}}:P({kind:"sell",token:R,fraction:S},!0)}function M(){if(!r("swap"))return r("sell")?"sell":"buy";const f=s.find((R,V)=>R.is==="coin"&&s[V+1]?.is==="to"&&H(V+1));if(f)return f.token.symbol===J?"sell":"buy";if(d.length&&!c.length&&s.some((R,V)=>R.is==="coin"&&s[V-1]?.is==="to")||d.length===1&&c.length===1&&!r("cash","number")&&r("percent","part","all"))return"sell";const S=s.filter(R=>R.is==="coin"||R.is==="cash").at(-1);return S&&d.length+i("cash").length>1&&(S.is==="cash"||S.is==="coin"&&S.token.symbol===J)?"sell":"buy"}function j(f){const[S,R,V,he]=[new Set(i("every").map(de=>de.every)),new Set(i("weekday").map(de=>de.n)),new Set(i("monthday").map(de=>de.n)),i("time")],[ee]=S;if(!(S.size<=1&&R.size<=(ee==="week"?1:0)&&V.size<=(ee==="month"?1:0)&&[...V].every(de=>de>=1&&de<=28)&&(ee||!he.length))||O||r("sell","later","oddtime"))return xe("time");const me=ee?{every:ee,hour:he[0]?.hour??9,minute:he[0]?.minute??0,...ee==="week"&&{weekday:[...R][0]??1},...ee==="month"&&{monthday:[...V][0]??1}}:f?.time,{token:ve,no:Ae}=x(f?.token);if(Ae)return Ae;const Be=A(),Pe=Be.spend??f?.spend;return!ve||!Pe||!me?{kind:"pick",purpose:"plan",...ve&&{token:ve},...Pe&&{spend:Pe},...me&&{time:me}}:P({kind:"plan",token:ve,spend:Pe,time:me},Be.sure||Be.spend===void 0)}function q(f){const{token:S,no:R}=x(f?.token);if(R)return{missing:R};const V={missing:{kind:"pick",purpose:"alert",...S&&{token:S}}};if(!S)return V;const he=s.flatMap((de,T)=>de.is==="cash"||de.is==="number"||de.is==="percent"?[{...de,i:T}]:[]),ee=F===void 0||!C?he:H(F)?he.filter(de=>de.i<F).slice(-1):he.filter(de=>de.i>F).slice(0,1),le=r("down","below")||ee[0]?.sign==="-",me=r("up","above")||ee[0]?.sign==="+",ve=le?"below":me?"above":void 0;if(!ee.length&&f?.pct&&ve&&!(me&&le)&&!u.length)return{token:S,pct:f.pct,when:ve};const Ae=Number(ee[0]?.n);if(ee.length!==1||!(Ae>0)||me&&le)return V;const Be=u.length?{odd:u}:{};if(ee[0].is==="percent"&&!ve&&!u.length)return Ae<100?{missing:{...V.missing,pct:Ae}}:{token:S,pct:Ae,when:"above"};if(ee[0].is==="percent")return ve&&!(le&&Ae>=100)?{token:S,pct:Ae,when:ve,...Be}:V;const Pe=(r("by")||ee[0].sign!==""||r("up","down"))&&!r("above","below","hit","to","at");return{token:S,price:Ae,...ve&&{when:ve},...Pe&&{move:Pe},...Be}}const ne=f=>{const{missing:S,...R}=q(f);return S??{kind:"alert",...R}},Z=f=>n?.purpose===f&&!c.length&&r("cash","number","percent","part","all")?n:void 0;if(L&&r("alert")&&!C)return xe("time");if(L)return j(n?.purpose==="plan"&&!C?n:Z("plan")??Z("buy"));if(r("alert")&&!(C&&O))return C&&_?xe("one-at-a-time"):!c.length&&!u.length&&!_?{kind:"pick",purpose:"alert"}:r("price")&&!O&&!_?g():ne(Z("alert"));if((C||c.length>0&&_)&&r("later","time","oddtime","weekday","monthday")||C&&r("at")&&s[0].is==="at"&&Number(s[1].n)<=24)return xe("time");if(C&&O){const f=ne();return f.kind==="alert"?{...f,kind:"when",side:M()}:f.kind==="unknown"&&f.reason!=="no-token"?f:xe("alone")}if(p)return I();if(r("plan"))return j();if(C)return M()==="sell"?I(Z("sell")):g(Z("buy"));if(r("deposit"))return{kind:"deposit"};if(r("withdraw"))return{kind:"withdraw"};if(c.length===1&&u.length&&Jt(t))return ae(c[0]);if(o&&(u.length||O))return xe("unclear");const $=c.length>0||r("cash","number","percent","part","all","memes","stocks","count")||n?.purpose==="plan"&&r("time","weekday","monthday")||n?.pct!==void 0&&r("up","down","above","below");if(n&&$&&c.length<=1)return{buy:g,sell:I,plan:j,alert:ne}[n.purpose](n);if(c.length===1){if(O&&_)return ne();if(r("cash","number")){const f=g();return f.kind==="buy"?{kind:"unsure",guess:f,odd:u}:f}if(!u.length||r("price"))return g()}return!u.length&&!c.length&&r("memes","stocks","cash")?g():r("limit")&&!c.length&&!_?xe("alone"):d.length>0&&!c.length&&!_&&(s.length===1||Jt(t))?xe("cash-token"):u.length===1&&/^[^\s/]\S{0,29}$/.test(t.trim())&&!Wo(u[0])?xe(n&&!n.token?"no-token":"word",u[0]):xe("unclear")}const Vi=36e5,Yo=e=>e.nextAt+(e.late??0);function Xi(e){try{return new Intl.DateTimeFormat("en-US",{timeZone:e}),!0}catch{return!1}}function Sn(e,t){const n=_t("en",{timeZone:e,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).formatToParts(t),o=s=>n.find(a=>a.type===s).value;return{year:+o("year"),month:+o("month"),day:+o("day"),hour:+o("hour"),minute:+o("minute")}}function Zi(e,t){const n=Sn(e,t);return`${n.year}-${String(n.month).padStart(2,"0")}-${String(n.day).padStart(2,"0")}`}function ha(e,t,n,o,s,a){const r=Date.UTC(t,n-1,o,s,a),i=c=>{const u=Sn(e,c);return r-Date.UTC(u.year,u.month-1,u.day,u.hour,u.minute)};let d=r;for(let c=0;c<2;c++)d+=i(d);return d+Math.max(0,i(d))}function Ji(e,t){const{year:n,month:o,day:s}=Sn(e,t);return ha(e,n,o,s,0,0)}function pa(e,t,n){const o=Sn(t,n);for(let s=0;s<=62;s++){const a=new Date(Date.UTC(o.year,o.month-1,o.day+s));if(e.every==="week"&&a.getUTCDay()!==(e.weekday??1)||e.every==="month"&&a.getUTCDate()!==(e.monthday??1))continue;const r=ha(t,a.getUTCFullYear(),a.getUTCMonth()+1,a.getUTCDate(),e.hour,e.minute);if(r>n)return r}throw new Error("no due date found")}function ec(e,t){return e.flatMap(n=>{if(n.hit!==void 0)return[{alert:n,price:n.hit}];const o=t(n.symbol);return o===void 0?[]:(n.when==="above"?o>=n.price:o<=n.price)?[{alert:n,price:o}]:[]})}function ma(e){let t=[];for(const n of e)if(n.kind==="trade"&&n.paid&&n.got){const o=it(n)==="buy",[s,a]=o?[n.got,n.paid]:[n.paid,n.got];t=Ot(t,{side:o?"buy":"sell",symbol:s.symbol,amount:s.amount,cash:a.amount})}else n.kind==="in"&&n.got&&n.got.symbol!==J?t=Ot(t,{side:"buy",symbol:n.got.symbol,amount:n.got.amount,cash:NaN}):n.kind==="out"&&n.paid&&n.paid.symbol!==J&&(t=Ot(t,{side:"sell",symbol:n.paid.symbol,amount:n.paid.amount,cash:0}));return t.filter(n=>n.cost>0)}function tc(e,t){const n=ma(e).find(o=>o.symbol===t.symbol);return n&&t.amount<=n.amount*(1+1e-6)?n.cost*Math.min(1,t.amount/n.amount):void 0}const Ho=(e,t)=>Math.abs(e-t)<=Math.max(Math.abs(e),Math.abs(t))*1e-6;function nc(e,t,n,o){const{amount:s,cost:a}=e??{amount:0,cost:0};return n?o===void 0||e?.cost===0?0:a+(t-s)*o:a*Math.min(1,t/s)}function oc(e,t,n,o){const s=new Map(ma(n).map(a=>[a.symbol,a]));return Object.entries(t).flatMap(([a,r])=>{if(a===J||!(r>0))return[];const i=e.find(v=>v.symbol===a),d=s.get(a),c=i?.amount??0,u=r>c&&!Ho(r,c);return[{symbol:a,amount:r,cost:d&&Ho(d.amount,r)?d.cost:nc(i,r,u,o(a)),alerted:!u&&i?.alerted===!0,cheered:!u&&i?.cheered===!0}]})}const en=6e4,sc=20,ac=864e5,rc=10*6e4,ba={handed:10*6e4,going:10*6e4,unknown:30*6e4,done:30*6e4};function ic(e){const t=new Set(e.filter(n=>ba[n.state]===void 0).slice(0,Math.max(0,e.length-sc)));return e.filter(n=>!t.has(n))}const cc={handed:[],going:["handed","lost"],unknown:["handed","going"],done:["handed","going","unknown","lost","failed"],failed:["handed","going","unknown"]},dc={handed:"handed",going:"sent",unknown:"unknown",lost:"failed",failed:"failed",done:"filled",seen:"filled"},Bn=({paid:e,leaves:t})=>e&&{symbol:e.symbol,amount:t??e.amount},lc=(e,t)=>e?.symbol===t?.symbol&&Math.abs((e?.amount??0)-(t?.amount??0))<=(e?.amount??0)*1e-4,tn=(e,t)=>({kind:e.paid?e.got?"trade":"out":"in",at:t?.at??e.at,paid:e.paid,got:t?.got&&!(e.got&&dt(t.got.symbol))?t.got:e.got,hash:e.hash,...e.unasked&&e.paid?{withFee:!0}:{},...e.open!==void 0?{open:e.open}:!e.paid&&!e.unasked?{open:!0}:{}}),fa=e=>(e.going??[]).filter(t=>t.state==="done").map(t=>tn(t)),Ft=e=>bo([...e.trail??[],...fa(e)]),uc=e=>t=>(t===J?e.cash:e.positions.find(n=>n.symbol===t)?.amount??0)+fo(fa(e))(t);function hc({chain:e,clock:t,countBuy:n,store:o}){const s=(p,y)=>!!p&&!!y&&dt(p.symbol)&&!e.tokens.some(x=>x.symbol===y.symbol),a=(p,y)=>lc(p,y)||s(p,y),r=(p,y)=>p.hash&&y.hash?p.hash===y.hash:p.at>=y.at-en&&p.at<=y.at+ac&&a(p.paid,Bn(y))&&a(p.got,y.got),i=p=>p==="done"||p==="seen",d=p=>p===void 0||p==="lost"||p==="failed"?0:1;function c(p,y,x,A){y.paid&&y.got&&(y.paid.symbol===J&&n(p,(d(x)-d(A))*y.paid.amount,y.at),i(x)!==i(A)&&o.count("trades",i(x)?1:-1)),y.state=x,y.since=t(),p.going?.includes(y)||(p.going=ic([...p.going??[],y])),y.order&&o.updateOrder(y.order,w=>{w.status=dc[x],y.hash&&(w.txHash=y.hash)})}function u(p,y,x){y.hash=x.hash,c(p,y,"seen",p.going?.includes(y)?y.state:void 0);const A=tn(y,x);return p.trail=zt(p.trail,A),A}function v(p,y){const x=p.trail?.find(A=>A.hash===y.hash);return x&&{...x,paid:Bn(y)}}function C(p,y,x,A,w){y.unasked?(c(p,y,"failed","seen"),p.going=p.going?.filter(P=>P!==y)):(c(p,y,x,"seen"),y.hash=void 0,y.missed=A.missed),u(p,A,w)}function L(p,{state:y,...x}){const A=p.going?.find(j=>j.id===x.id);if(A?.state==="seen"&&y==="failed")return F(p,A);if(A&&!cc[y].includes(A.state))return;const w=Object.fromEntries(Object.entries(x).filter(([,j])=>j!==void 0)),P=A?.state,N=Object.assign(A??{since:0,state:y},w,A&&{at:A.at}),g=N.hash?p.trail?.find(j=>j.hash===N.hash):void 0,I=j=>j.unasked&&!A&&y!=="handed"&&y!=="failed"&&r(tn(j),N),M=p.going?.find(j=>j!==N&&(g?j.hash===N.hash:I(j)));if(!(g&&!M))return o.update(p.id,j=>{M?C(j,M,"unknown",N,v(j,M)??tn(M)):c(j,N,y,P)}),M?void 0:P??"new"}function F(p,y){const x=v(p,y),A=x&&H(p,x);if(!(!A||A.state==="failed"))return o.update(p.id,w=>C(w,y,"failed",A,x)),"seen"}function Q(p,y){const x=p.going?.find(A=>A.id===y&&A.state==="handed");if(x)return o.update(p.id,A=>{c(A,x,"failed","handed"),A.going=A.going?.filter(w=>w!==x)}),x}function H(p,y){const x=A=>A.hash?2:A.state==="failed"?0:1;return(p.going??[]).filter(A=>A.state!=="seen"&&r(y,A)).sort((A,w)=>x(A)-x(w)).at(-1)}function O(p,y,x){const A=Bn(x);if(!A)return!1;const w=x.state!=="seen"&&x.state!=="failed"&&t()-y.at<rc&&(H(p,y)??x)===x,P=r({...y,paid:A,got:y.got??x.got},x);if(!y.paid)return P||w&&!x.got&&y.got?.symbol===A.symbol&&y.at>=x.at-en;const N=!!x.got&&!y.got&&y.paid.amount>=A.amount*(1-1e-4),g=y.paid.amount>A.amount*(1+1e-4);return P&&w&&y.paid.symbol===A.symbol&&(N||g)}const ae=(p,y)=>Hs(p.trail??[],y).some(x=>(p.going??[]).some(A=>O(p,x,A)));function _(p,y,x){const A=x?.state;let w=y;return o.update(p.id,P=>{P.going=P.going?.filter(N=>!(N.unasked&&N.hash===y.hash)),w=u(P,x??{id:y.hash??String(y.at),at:y.at,paid:y.paid,got:y.got,unasked:!0,state:"seen",since:0},y)}),{from:A,step:w}}function Y(p){const y=(p.going??[]).flatMap(A=>{const w=ba[A.state];return w!==void 0&&t()-A.since>w?[{g:A,from:A.state,minutes:w/6e4}]:[]});if(!y.length)return[];const x=y.filter(({g:A,from:w})=>w!=="done"&&!A.missed);return o.update(p.id,A=>{for(const{g:w,from:P}of y)c(A,w,"lost",P);for(const{g:w}of x)w.missed=!0}),x}return{hear:L,drop:Q,announced:H,halfShown:ae,see:_,giveUp:Y,movingIn:p=>(p.going??[]).some(y=>!y.paid&&(["handed","going","unknown"].includes(y.state)||t()-y.since<en))}}const pc=15e3,mc=2*6e4;function bc(e,{done:t,receiptButtons:n},o){const{clock:s,coin:a,hasAccount:r,pricesOf:i,screen:d,some:c,store:u,words:v}=e,C=D=>[{text:v(D).b.menu,data:`${ze}menu`}];function L(D,p,y,x,A,w=p.paid){const P=v(D),[N,g]=[p.paid,p.got];if(p.kind==="in"){const j=D.positions.some(q=>q.symbol===g.symbol&&q.cost>0);return g.symbol!==J?{text:P.arrivedCoin(c(D,g),dt(g.symbol)?"nothing":j?"price":"name"),buttons:[C(D)],quiet:!0}:{text:P.arrived(g.amount,D.cash,x,y),buttons:[[{text:P.b.waitCrowd,data:`${ze}wait`,style:"primary"}],[{text:P.b.buy,data:`${ze}buy`}]]}}const I=d("");if(p.kind==="out")return y?{text:P.sentOut(c(D,N),p.open===!0),buttons:[C(D)],quiet:!0}:{text:P.leftUnasked(c(D,N)),buttons:[...I?[[{text:P.b.wallet,webApp:I,style:"primary"}]]:[],[{text:P.b.wasMe,data:`${ze}wasme`}]],quiet:!1};const M=it(p);return M==="sell"&&g.symbol!==J?{text:P.swapped({paid:c(D,N),got:c(D,g)}),buttons:n(D,p.hash,!0),quiet:!1}:t(D,M,(M==="buy"?g:N).symbol,N.amount,g.amount,{first:x,hash:p.hash,cost:tc(A,w??N),elsewhere:!y})}function F(D,p){const y=v(D).step;return p.paid?p.got?p.paid.symbol===J?y.buying(a(D,p.got.symbol)):y.selling(a(D,p.paid.symbol)):y.sending(c(D,p.paid)):y.adding(c(D,p.got))}const Q=(D,p)=>D?.order&&p==="handed"?{replaces:D.order}:{};function H(D,p){const y=o.announced(D,p),x=s()-p.at;return y?{g:y,wait:(y.state==="handed"||y.state==="going")&&!y.order&&p.kind!=="in"&&x<pc}:{wait:x<mc&&!(p.kind==="in"&&!u.awaits(D.id))}}function O(D,p){const y=Hs(D.trail??[],p),x=y.filter(A=>A.at<D.account.createdAt-en&&!o.announced(D,A));return x.length&&u.update(D.id,A=>A.trail=zt(A.trail,...x)),y.filter(A=>!x.includes(A)).flatMap(A=>{const{g:w,wait:P}=H(D,A);if(P)return[];const N=Ft(D),g=A.kind==="in"?!N.some(j=>j.kind==="in"):!bt(N),{from:I,step:M}=o.see(D,A,w);return w&&A.kind==="in"&&u.update(D.id,j=>j.waitingTold=void 0),I==="done"&&A.kind!=="in"?[]:[{...L(D,M,w!==void 0,g,p.slice(0,p.indexOf(A)),A.paid),...Q(w,I),happened:A.at}]})}async function ae(D,p,y){const x=u.has(D)?u.user(D):void 0;if(!x||!r(x))return[];const A=x.account.payAddress,w=(q,ne)=>q.positions.find(Z=>Z.symbol===ne)?.amount??0,P=await i(Object.keys(p).filter(q=>q!==J&&p[q]>w(x,q)));if(!u.has(D))return[];const N=u.user(D);if(!r(N)||N.account.payAddress!==A)return[];const g=p[J]??0,I=oc(N.positions,p,y,q=>P[q]);(N.syncedAt===void 0||N.cash!==g||JSON.stringify(N.positions)!==JSON.stringify(I))&&u.update(D,q=>Object.assign(q,{cash:g,positions:I})),N.syncedAt=s();const M=v(N),j=O(N,y);for(const{g:q,from:ne,minutes:Z}of o.giveUp(N))j.push({text:M.lost(F(N,q),Z),buttons:[[{text:M.b.balance,data:`${ze}bal`},...C(N)]],...Q(q,ne)});return j}function _(D,p){if(!u.has(D))return[];const y=u.user(D);if(!r(y)||o.movingIn(y))return[];const[x,A]=[p.toFixed(4),y.account.depositAddress];if(y.waitingTold===x)return[];const w=()=>void u.update(D,g=>{g.account?.depositAddress===A&&(g.waitingTold=x)});if(p<.01)return w(),[];const P=v(y),N=d("?screen=deposit");return[{userId:D,about:"deposit",told:w,reply:{text:P.waiting(p),buttons:N?[[{text:P.b.moveIn,webApp:N,style:"success"}]]:void 0}}]}return{onBalances:ae,onDepositWaiting:_,lacks:(D,p)=>o.halfShown(u.user(D),p)}}const fc=15*6e4,ya=10*6e4,yc=2*864e5,De=e=>e?"p":"r";function wc(e){const{store:t,sealer:n,chain:o,prices:s,mode:a}=e,r=e.miniAppUrl?.replace(/\/$/,""),i=e.now??Date.now,d=e.random??Math.random,c=$=>$.lang??"en",u=$=>An[c($)],v=$=>$.tz??Bo(c($)),C=$=>$.tz??(c($)==="ko"?Bo("ko"):void 0),L=($,f)=>li(f,C($),c($),i()),F=($,f)=>Je(f,c($),o.tokens.find(S=>S.symbol===f)),Q=($,f)=>vs(f.amount,F($,f.symbol)),H=$=>gs(o).find(f=>f.symbol===$&&f.symbol!==J),O=($,f)=>{const S=!H(f)&&o.tokens.find(R=>R.symbol===f&&R.symbol!==J);return{text:S?u($).notTradable(F($,S.symbol).short):u($).oldButton,buttons:[N($)]}},ae=$=>r?`${r}/${$}`:void 0,_=$=>a==="live"&&!!$.account?.payAddress,Y=$=>!!$.practice&&($.practising===!0||a==="practice"),D=$=>Y($)||_($),p=($,f)=>f?$.practice:$,y=($,f)=>f?u($).practiceTag:"",x=async $=>$.length?s.prices($).catch(()=>({})):{},A=async $=>(await x([$]))[$],w=($,f)=>{const S=s.noneSince?.($);return S!==void 0&&i()-S>=f?S:void 0},P=($,f)=>{const S=w(f,ya);return u($).noPrice(F($,f),S===void 0?void 0:L($,S))},N=$=>[{text:u($).b.menu,data:"menu"}],g=($,f,S)=>f||$.syncedAt?void 0:{text:u($).balanceUnread,buttons:[[{text:u($).b.again,data:S}],N($)]},I=$=>({text:u($).b.add,webApp:ae("?screen=deposit")}),M=$=>({text:u($).b.out,webApp:ae("?screen=withdraw")});function j($,f){const S=Ji(v($),i());return f.spent.reduce((R,V)=>V.at>=S?R+V.amount:R,0)}function q($,f){const{maxPerTrade:S,maxPerDay:R}=$.rules,V=p($,f);return Math.min(V.cash,S??1/0,R===null?1/0:R-j($,V))}function ne($,f){const{cash:S}=p($,f);return Math.min(vn(q($,f),!1,!0),Fs(S,!1,S))}function Z($,f,S=i()){const R=S-S%fc,V=($.spent.find(ee=>ee.at===R)?.amount??0)+f,he=$.spent.filter(ee=>ee.at!==R&&i()-ee.at<yc);$.spent=V>0?[...he,{at:R,amount:V}]:he}return{o:e,store:t,sealer:n,chain:o,mode:a,miniAppUrl:r,clock:i,random:d,lang:c,words:u,zone:v,knownZone:C,moment:L,coin:F,some:Q,tokenOf:H,leadsNowhere:O,screen:ae,hasAccount:_,practising:Y,ready:D,money:p,bookTag:y,pricesOf:x,priceOf:A,unpricedSince:w,noPrice:P,toMenu:N,unread:g,toDeposit:I,toSend:M,spentToday:j,roomFor:q,mostFor:ne,countBuy:Z}}const wa=["PEPE","TSLAB","WBNB","NVDAB","FLOKI","XAUM","ETH","QQQB"],qo=e=>String(e).padStart(2,"0");function ga(e){if(!e)return"";const t={day:"",week:e.weekday,month:e.monthday}[e.every]??"";return`${e.every[0]}${t}-${qo(e.hour)}${qo(e.minute)}`}function _o(e){const t=/^(?:d|w([0-6])|m([1-9]|1\d|2[0-8]))-([01]\d|2[0-3])([0-5]\d)$/.exec(e??"");if(!t)return;const[,n,o,s,a]=t,r={hour:Number(s),minute:Number(a)};return n?{every:"week",weekday:Number(n),...r}:o?{every:"month",monthday:Number(o),...r}:{every:"day",...r}}const ft=(e,t,n,o)=>`plan:s:${e}:${t??""}:${ga(n)}:${o}`,gc=.001;function $c(e){const{bookTag:t,chain:n,coin:o,lang:s,money:a,practising:r,priceOf:i,pricesOf:d,ready:c,roomFor:u,screen:v,spentToday:C,toDeposit:L,tokenOf:F,toMenu:Q,unread:H,words:O}=e;function ae(w){const{b:P,list:N}=O(w),g=I=>Hn(n,I,s(w)).map(M=>`${M.emoji} ${K(Te(M)).replaceAll(" "," ")}`).join("  ");return{text:N(g("meme"),g("stock"),g("coin")),buttons:c(w)?[[{text:P.buy,data:"buy"},{text:P.menu,data:"menu"}]]:[Q(w)]}}function _(w,P){const N=O(w),{purpose:g,shelf:I,spend:M,time:j}=P,q=De(r(w)),ne=I==="meme"||I==="stock"||I==="coin",Z=ne?Hn(n,I,s(w)):wa.filter(R=>F(R)).map(R=>o(w,R)),$=[["meme",N.b.memes],["stock",N.b.stocks],["coin",N.b.coins]],f=R=>g==="plan"?ft(R,M,j,q):g==="buy"&&M?`buy:a:${R}:${M}:${q}`:`${g}:c:${R}`,S=R=>`pick:${g}:${R}${M||j?`:${M??""}:${ga(j)}`:""}`;return{text:t(w,r(w))+(g==="buy"?N.pickCoin(M===void 0?void 0:Number(M)):g==="alert"?N.pickAlertCoin:N.pickPlanCoin),buttons:[...ci(Z.map(R=>({text:`${R.emoji} ${Te(R)}`,data:f(R.symbol)})),2),$.map(([R,V])=>({text:R===I?`✓ ${V}`:V,data:S(R)})),[ne?{text:N.b.back,data:S("")}:{text:N.b.menu,data:g==="buy"?"menu":`${g}s`}]],asks:{purpose:g,...M&&{spend:M},...j&&{time:j}}}}async function Y(w,{symbol:P}){const N=O(w),g=r(w),I=a(w,g).positions.some(M=>M.symbol===P);return{text:t(w,g)+N.aboutCoin(o(w,P),await i(P)),buttons:[[{text:N.b.buy,data:`buy:c:${P}`},...I?[{text:N.b.sell,data:`sell:c:${P}`}]:[],{text:N.b.newAlert,data:`alert:c:${P}`}],Q(w)]}}async function D(w,P,N){const g=O(w),I=r(w),M=H(w,I,`buy:c:${P.symbol}`);if(M)return M;const j=u(w,I),q=ee=>ee.filter(le=>le<=j),ne=q(cn).length?q(cn):q([1,2,3]),Z=a(w,I),{maxPerDay:$}=w.rules,f=ne.length===0&&$!==null&&Z.cash>=1,S=f?{text:g.b.changeLimit,data:"rules"}:I?{text:g.b.topUp,data:"practice:top"}:L(w),[R,V]=[o(w,P.symbol),await i(P.symbol)],he=N&&V?Math.round(N*V*100)/100:0;return{text:t(w,I)+(f?g.dayUsedUp(R,V,$,C(w,Z)):g.pickAmount(R,V,Z.cash,he>0?g.soMany(R,N,he):"")),buttons:[...he>=1&&he<=j?[[{text:`${Qe(N)} ${R.short} ≈ ${Ge(he)} ${J}`,data:`buy:a:${P.symbol}:${he}:${De(I)}`}]]:[],ne.length?ne.map(ee=>({text:`${ee} ${J}`,data:`buy:a:${P.symbol}:${ee}:${De(I)}`})):[S],[{text:g.b.back,data:"pick:buy"},{text:g.b.alertMe,data:`alert:c:${P.symbol}`}]],asks:{purpose:"buy",token:P}}}async function p(w,P){const N=O(w),g=r(w),I=H(w,g,"sell");if(I)return I;const M=a(w,g).positions,j=M.filter($=>F($.symbol));if(j.length===0){const $=M.length?v(""):void 0;return{text:t(w,g)+(M.length?N.noneTraded:N.nothingToSell),buttons:$?[[{text:N.b.wallet,webApp:$}],Q(w)]:[[{text:N.b.buy,data:"buy"},{text:N.b.menu,data:"menu"}]]}}const q=await d(j.map($=>$.symbol)),ne=$=>(q[$.symbol]??0)*$.amount,Z=[...j].sort(($,f)=>ne(f)-ne($)).map($=>{const f=o(w,$.symbol);return[{text:`${f.emoji} ${Te(f)}  ${q[$.symbol]===void 0?Qe($.amount):`${Ge(ne($))} ${J}`}`,data:P?y($.symbol,P,g):`sell:c:${$.symbol}`}]});return{text:t(w,g)+N.pickSell(P),buttons:[...Z,Q(w)],asks:{purpose:"sell",...P&&{fraction:P}}}}const y=(w,P,N)=>`sell:f:${w}:${Number((P*100).toFixed(4))}:${De(N)}`;async function x(w,P,{many:N,worth:g}={}){const I=O(w),M=r(w),j=o(w,P.symbol),q=H(w,M,`sell:c:${P.symbol}`);if(q)return q;const ne=a(w,M).positions.find(S=>S.symbol===P.symbol);if(!ne)return{text:t(w,M)+I.notHeld(j),buttons:[[{text:I.b.balance,data:"bal"},{text:I.b.menu,data:"menu"}]]};const Z=await i(P.symbol),$=N?N/ne.amount:g&&Z?g/(ne.amount*Z):void 0,f=N?`${Qe(N)} ${j.short}`:`${Ge(g??0)} ${J}`;return{text:t(w,M)+I.pickShare(j,ne.amount,Z===void 0?void 0:ne.amount*Z,$===void 0?"":I.soMuch(f,$)),buttons:[...$&&$>=gc&&$<=1?[[{text:`${Wt($)}% ≈ ${f}`,data:y(P.symbol,$,M)}]]:[],[25,50].map(S=>({text:`${S}%`,data:y(P.symbol,S/100,M)})),[{text:I.b.most,data:y(P.symbol,rn,M)},{text:I.b.all,data:y(P.symbol,1,M)}],[{text:I.b.back,data:"sell"}]],asks:{purpose:"sell",token:P}}}function A(w,P,N,g=!1){const I=O(w),M=r(w),j=o(w,P.token.symbol),[q,ne]=P.kind==="buy"?[I.wish.buy(j,Number(P.spend)),`buy:a:${j.symbol}:${P.spend}:${De(M)}`]:P.kind==="sell"?[I.wish.sell(j,P.fraction),y(j.symbol,P.fraction,M)]:[I.planLine(j,Number(P.spend),I.when(P.time)),ft(j.symbol,P.spend,P.time,De(M))];return{text:t(w,M)+I.unsure(q)+(N.length?I.oddWords(N):"")+(g?I.readByClaude:""),...yo({text:I.b.yes,data:ne,style:"primary"},{text:I.b.no,data:"drop"})}}return{list:ae,about:Y,pickCoin:_,pickAmount:D,pickHolding:p,pickShare:x,confirm:A}}const kc=5,vc={kind:"trade"},zo=12*36e5,Ac=864e5;function xc(e){const{bookTag:t,clock:n,hasAccount:o,moment:s,o:a,practising:r,random:i,screen:d,some:c,store:u,toDeposit:v,toMenu:C,unread:L,words:F}=e,Q=(g,I)=>I?g.practice?.trail??[]:o(g)?Ft(g):[],H=(g,I,M,j=Q(g,I))=>Zr(j,n(),{marks:a.crowd?.marks,practice:I,plan:M,have:uc(g)}),O=g=>a.lookUp&&!r(g)&&o(g)?bt(Ft(g))?.hash:void 0;function ae(g){const I=F(g),M=I.eye,j=r(g),q=o(g)?L(g,j,"eye"):void 0;if(q)return q;const ne=Q(g,j),Z=H(g,j,void 0,ne),$=ne.filter(ut),f=new Set([$.findLast(de=>de.kind==="in"),...(Z?.way??[]).flatMap(de=>[de.later,de.earlier])]),S=$.filter((de,T)=>T>=$.length-kc||f.has(de)).reverse(),R=j?0:Number(g.waitingTold??0),V=de=>de?c(g,de):"?",he=de=>{const T=Z?.clues.get(de),l=!j&&qs(de),h=de.kind==="in"?M.in(V(de.got),l):de.kind==="out"?M.out(V(de.paid),l):M.trade({paid:V(de.paid),got:V(de.got)},de.withFee===!0),m=[...l?[M.onlyIf[de.kind]]:[],...T?[M.clue(T)]:[]];return M.line(s(g,de.at),h+(m.length?` <i>(${m.join(", ")})</i>`:""))},ee=[...R>=.01?[M.line(M.now,M.atAddress(R))]:[],...S.map(he),...$.length>S.length?[M.left($.length-S.length)]:[]],le=t(g,j)+M.title;if(!ee.length)return{text:`${le}

${M.nothing}`,buttons:[[v(g)],C(g)]};const me=d("?screen=eye"),ve=Z?.way[0]?.tie,Ae=ve?.clue==="few"||ve?.clue==="crowd"?ve.others:void 0,Be=Z&&`<b>${M.verdict[Z.about][Z.level]}</b>
${M.why(Z)}${Z.more?` ${M.more(Z.more)}`:""}
${M.estimate(Ae)}

`,Pe=[...O(g)?[{text:I.b.search,data:"search"}]:[],...me?[{text:I.b.eyeOnPhone,webApp:me}]:[]];return{text:`${le}

${Be??""}<b>${j?M.couldFind:M.canFind}</b>${ee.join("")}${M.hidden}${j?M.practice:""}${Z&&Z.level!=="hard"?`
${M.better}`:""}`,buttons:[...j?[]:g.waitForCrowd?[[{text:I.b.stopWaiting,data:"unwait"}]]:w(g)?[[{text:I.b.waitCrowd,data:"wait",style:"primary"}]]:[],...Pe.length?[Pe]:[],C(g)]}}async function _(g){const I=O(g);if(!I)return;const M=await sa(12e3,a.lookUp(I,[g.account.depositAddress]));return M===void 0?void 0:{hash:I,found:M}}async function Y(g){const I=F(g),M=await _(g);return{text:M?I.search.result(M.found):I.search.silent,buttons:[[M?{text:I.b.publicRecord,url:`https://bscscan.com/tx/${M.hash}`}:{text:I.b.again,data:"search"}],[{text:I.b.back,data:"eye"}]]}}function D(g,{side:I,symbol:M,sellAmount:j,expected:q,practice:ne=!1}){const[Z,$]=I==="buy"?[J,M]:[M,J],[f,S]=[{symbol:Z,amount:Number(j)},{symbol:$,amount:Number(q)}],R=H(g,ne,{kind:"trade",paid:f,got:S});if(!R.way.length&&!R.twin)return;const V=F(g).eye,[he,ee]=V.short(R),le=Vr(R);return{text:`

👁️ ${ne?`${V.unreal(R.since)} `:""}<b>${he}</b>${ee&&` ${ee}`}`,better:le==="wait"&&(ne||g.waitForCrowd)?void 0:le}}function p(g){const{b:I,waitCrowdSet:M}=F(g);return u.update(g.id,j=>j.waitForCrowd=!0),{text:M(x(g)),buttons:[[{text:I.stopWaiting,data:"unwait"}],C(g)]}}function y(g){const{b:I,notWaiting:M}=F(g);return u.update(g.id,j=>j.waitForCrowd=void 0),{text:M,buttons:[[{text:I.eye,data:"eye"},...C(g)]]}}function x(g){const I=a.crowd?.marks&&ho(a.crowd.marks).day;return I?Math.max(0,Io-(A(g)?.way[0]?.tie.others??0))/I*24+zo/36e5:void 0}const A=g=>H(g,!1,vc);function w(g){const I=o(g)?A(g):void 0;return!!I?.way.length&&I.level!=="hard"}const P=new Map;u.whenLeaving(g=>P.delete(g));function N(g){if(!a.crowd?.marks){const q=a.crowd?.countedAt??n();return n()-q<Ac||P.get(g.id)===q?void 0:{reply:{text:F(g).noCount(s(g,q)),buttons:[[{text:F(g).b.stopWaiting,data:"unwait"}],C(g)],quiet:!0},told:()=>void P.set(g.id,q)}}const I=A(g),M=I?.way[0]?.tie.others;if(I?.level==="easy"||Number(M)<Io){g.waitForCrowd!==!0&&u.update(g.id,q=>q.waitForCrowd=!0);return}if(M===void 0||(g.waitForCrowd===!0&&u.update(g.id,q=>q.waitForCrowd=n()+Math.floor(i()*zo)),Number(g.waitForCrowd)>n()))return;const j=F(g);return{reply:{text:j.goodMoment(M),buttons:[[{text:j.b.buy,data:"buy"},{text:j.b.eye,data:"eye"}]],quiet:!0},told:q=>q.waitForCrowd=void 0}}return{eye:ae,ahead:D,search:_,searched:Y,waitForCrowd:p,stopWaiting:y,betterMoment:N}}class In{constructor(t,n=Date.now){this.ms=t,this.now=n}kept=new Map;of(t){const n=this.kept.get(t);return n&&this.now()-n.at<=this.ms?n.what:void 0}note(t,n){this.kept.delete(t),this.kept.set(t,{at:this.now(),what:n});for(const[o,{at:s}]of this.kept){if(this.now()-s<=this.ms)break;this.kept.delete(o)}}drop(t){this.kept.delete(t)}}class Ko{constructor(t,n,o=Date.now){this.burst=t,this.perMs=n,this.now=o}left=new Map;take(t){const n=this.now();for(const[r,{at:i}]of this.left){if(n-i<this.perMs)break;this.left.delete(r)}const o=this.left.get(t)??{n:this.burst,at:n},s=Math.min(this.burst,o.n+Math.max(0,n-o.at)/this.perMs*this.burst),a=s>=1;return this.left.delete(t),this.left.set(t,{n:a?s-1:s,at:n}),a}}class eo extends Error{}const En=100,wo=.026,Sc=7*864e5;function Tc(e){return $a({cash:0,positions:[],trail:[]},e-Sc)}function $a(e,t){return{...e,cash:e.cash+En,given:(e.given??0)+En,trail:zt(e.trail,{kind:"in",at:t,got:{symbol:J,amount:En}})}}const ka=(e,t)=>t===J?e.cash:e.positions.find(n=>n.symbol===t)?.amount??0,va=e=>wo/e;function Aa(e,t,n){if(!(t>0)||!(n>=0)||t>e*(1+1e-9))throw new eo("not-enough");const o=Math.min(t,e-n);if(!(o>0))throw new eo("not-enough");return o}function Go(e,t,n,o,s,a){const r=t==="buy"?J:n,i=va(t==="buy"?1:s),d=Aa(ka(e,r),o,i),c=t==="buy"?d/s:d*s,u=d+i,v=t==="sell"?e.positions.find(C=>C.symbol===n):void 0;return{paid:d,fee:i,received:c,book:{...e,cash:t==="buy"?Math.max(0,e.cash-u):e.cash+c,positions:Ot(e.positions,t==="buy"?{side:t,symbol:n,amount:c,cash:u}:{side:t,symbol:n,amount:u,cash:c}),trail:zt(e.trail,{kind:"trade",at:a,paid:{symbol:r,amount:d},got:{symbol:t==="buy"?n:J,amount:c},...v&&{cost:v.cost*Math.min(1,u/v.amount)}})}}}function Pc(e,t,n,o,s,a=1){const r=va(a),i=Aa(ka(e,t),n,r),d=i+r;return{...e,cash:t===J?Math.max(0,e.cash-d):e.cash,positions:t===J?e.positions:Ot(e.positions,{side:"sell",symbol:t,amount:d,cash:0}),trail:zt(e.trail,{kind:"out",at:s,paid:{symbol:t,amount:i},open:o})}}const Mc=10*6e4;function Nc(e,{pickCoin:t}){const{bookTag:n,clock:o,coin:s,hasAccount:a,lang:r,miniAppUrl:i,mode:d,money:c,o:u,practising:v,pricesOf:C,ready:L,screen:F,store:Q,toDeposit:H,toMenu:O,toSend:ae,unread:_,words:Y}=e;function D(l,h){Q.update(l,m=>m.lang=h)}const p=l=>({text:Y(l).b.otherLang,data:`lang:${r(l)==="ko"?"en":"ko"}`});function y(l,h){const{b:m,start:B}=Y(l),W=d==="live"?F("?screen=create"):void 0;return{text:h??B(d==="practice"),...h===void 0&&i&&{picture:`${i}/hello-${r(l)}.jpg`},buttons:[[{text:m.tryIt,data:"practice:on",style:"primary"}],...W?[[{text:m.openReal,webApp:W}]]:[],[p(l)]]}}function x(l,h){return D(l.id,h??(r(l)==="ko"?"en":"ko")),L(l)?N(l,Y(l).languageSet):y(l)}function A(l){const h=Q.update(l.id,te=>{te.practising=!0,te.practice??={...Tc(o()),spent:[]}}),{b:m,practiceOn:B}=Y(l),W=t(h,{purpose:"buy"}),z=d==="live"&&a(l)?[{text:m.practiceOff,data:"practice:off"}]:[];return{...W,text:B(h.practice.cash),buttons:[...W.buttons.slice(0,-1),[{text:m.menu,data:"menu"},...z]]}}function w(l){const h=Q.update(l.id,m=>m.practising=!1);return a(h)?N(h,Y(l).practiceOff):y(h)}function P(l){if(!v(l))return A(l);const h=Q.update(l.id,m=>Object.assign(m.practice,$a(m.practice,o())));return N(h,Y(l).practiceToppedUp(h.practice.cash))}function N(l,h=""){const{b:m,menu:B}=Y(l),W=v(l),z=F(""),te=d==="live"?F("?screen=create"):void 0,pe=a(l)?{text:m.practiceOff,data:"practice:off"}:te?{text:m.openReal,webApp:te}:void 0;return{text:`${n(l,W)}${h?`${h}

`:""}${B}`,buttons:[[{text:m.buy,data:"buy"},{text:m.sell,data:"sell"}],[{text:m.balance,data:"bal"},{text:m.eye,data:"eye"}],[{text:m.alerts,data:"alerts"},{text:m.plans,data:"plans"}],W?[{text:m.add,data:"dep"},{text:m.out,data:"wd"}]:[H(l),ae(l)],[...z?[{text:m.wallet,webApp:z}]:[],{text:m.more,data:"more"}],...W&&pe?[[pe]]:[]]}}function g(l){const{b:h,more:m}=Y(l),B=v(l);return{text:m(B),buttons:[[{text:h.settings,data:"rules"},{text:h.help,data:"help"}],[p(l),...B?[]:[{text:h.practiceOn,data:"practice:on"}]],[{text:h.myData,data:"forget"}],O(l)]}}function I(l){const h=Y(l),m=l.askClaude===!0,B=u.understand?[[{text:m?h.b.claudeOff:h.b.claudeOn,data:m?"claude:off":"claude:on"}]]:[];return{text:h.help(u.understand?h.helpClaude(m):""),buttons:[[{text:h.b.questions,data:"ask"}],...B,O(l)]}}function M(l){const{asks:h,b:m,questions:B}=Y(l);return{text:B,buttons:[...Xn(da.map(W=>({text:h[W],data:`ask:${W}`}))),[{text:m.back,data:"help"}]]}}function j(l,h){const{answers:m,b:B}=Y(l),W=v(l),z=F(`?screen=records${W?"&practice=1":""}`),te=L(l)?h==="private"?[{text:B.eye,data:"eye"}]:h==="words"?f(l).flat():h==="stocks"?[{text:B.stocks,data:"pick:buy:stock"}]:h==="advice"?[{text:B.tradeList,data:"tokens"},{text:B.newAlert,data:"pick:alert"}]:h==="history"&&z?[{text:B.history,webApp:z}]:[]:[{text:B.tryIt,data:"practice:on"}];return{text:m[h],buttons:[...Xn(te),[{text:B.moreQuestions,data:"ask"},...O(l)]]}}function q(l,h){const m=Y(l),B=yo({text:m.b.claudeNow,data:"claude:now"},{text:m.b.claudeNo,data:"claude:off"});return{...h,...B,text:h.text+m.claudeAsk,buttons:[...B.buttons,...h.buttons??[]]}}const ne=(l,h)=>({text:h==="off"?Y(l).claudeOff:Y(l).claudeOn(h==="now"),buttons:[O(l)]});function Z(l,h,m=[]){const{secret:B}=Y(l),W=m.length>0;return{text:B(h,!0,W),wipe:B(h,!1,W),wipeAlso:m,buttons:[...f(l,"primary"),O(l)]}}const $=l=>({text:Y(l).maybeWords,buttons:[...f(l),O(l)]});function f(l,h){const m=F("");return m?[[{text:Y(l).b.wallet,webApp:m,...h&&{style:h}}]]:[]}const S=l=>({text:Y(l).wasMe,buttons:[O(l)]}),R=l=>({text:Y(l).notMe,buttons:f(l,"primary")});function V(l,h,m){const B=Y(l),W=[{text:B.b.tradeList,data:"tokens"}],z=[[{text:B.b.help,data:"help"},{text:B.b.questions,data:"ask"}],O(l)];switch(h){case"no-token":return{text:B.noToken(m),buttons:[W]};case"not-tradable":return{text:B.notTradable(m??""),buttons:[W]};case"cash-token":return{text:B.cashToken,buttons:[W]};case"no-amount":return{text:B.noAmount,buttons:[O(l)]};case"one-at-a-time":return{text:B.oneAtATime,buttons:[O(l)]};case"only-usdt":return{text:B.onlyUsdt,buttons:[O(l)]};case"time":return{text:B.onlyTimes,buttons:[[{text:B.b.newPlan,data:"pick:plan"}]]};case"alone":return{text:B.alone,buttons:[[{text:B.b.newAlert,data:"pick:alert"},{text:B.b.newPlan,data:"pick:plan"}]]};case"word":return{text:B.noWord(m??""),buttons:[W,...z]};case"address":{const te=F("");return{text:B.noAddress(m??"",!!te),buttons:[W,...te?[[{text:B.b.out,data:"wd"}]]:[],O(l)]}}case"link":return{text:B.noLink,buttons:[W,O(l)]};case"unclear":return{text:B.unclear,buttons:z}}}async function he(l){const h=Y(l),m=v(l);if(!m){await sa(6e3,u.refresh?.(l.id));const fe=_(l,m,"bal");if(fe)return fe}const B=c(l,m),W=await C(B.positions.map(fe=>fe.symbol)),z=B.positions.map(fe=>({p:fe,value:W[fe.symbol]===void 0?void 0:fe.amount*W[fe.symbol]})).sort((fe,He)=>(He.value??0)-(fe.value??0)),te=z.reduce((fe,He)=>fe+(He.value??0),B.cash),pe=({p:fe,value:He})=>dt(fe.symbol)?h.nameless(s(l,fe.symbol)):h.holding(s(l,fe.symbol),fe.amount,He,He!==void 0&&fe.cost>0?(He/fe.cost-1)*100:void 0),be=[h.cashLine(B.cash),...z.map(pe)],$e=m?0:Math.round((o()-l.syncedAt)/6e4),Ue=m?void 0:l.going?.findLast(fe=>fe.state==="done"&&fe.paid&&fe.got&&o()-fe.since<Mc)?.got,Ke=Ue&&(Ue.symbol===J?h.soonSold:h.soonBought(s(l,Ue.symbol)));return{text:n(l,m)+h.balance(te,be,z.some(fe=>fe.value===void 0),$e>2?$e:void 0,Ke),buttons:[[{text:h.b.buy,data:"buy"},{text:h.b.sell,data:"sell"}],[{text:h.b.eye,data:"eye"},...O(l)]]}}function ee(l){const h=Y(l);return v(l)?{text:n(l,!0)+h.depositPractice,buttons:[[{text:h.b.topUp,data:"practice:top",style:"primary"}],O(l)]}:{text:h.deposit(!Ft(l).some(m=>m.kind==="in")),buttons:[[{...H(l),text:h.b.openDeposit,style:"primary"}],O(l)]}}function le(l){const h=Y(l),m=v(l),B=F(`?screen=withdraw${m?"&practice=1":""}`);return{text:n(l,m)+(m?h.withdrawPractice:h.withdraw),buttons:[...B?[[{text:h.b.openSend,webApp:B,style:"primary"}]]:[],O(l)]}}function me(l,h=""){const m=Y(l),B=l.rules,W=!l.openly,z=(te,pe)=>te===null?m.offWord:`${pe}${te}%`;return{text:h+m.settings({trade:m.limit(B.maxPerTrade),day:m.limit(B.maxPerDay),fall:z(B.stopLossPct,"−"),rise:z(B.takeProfitPct,"+"),covered:W}),buttons:[[{text:m.b.perTrade,data:"rule:maxPerTrade"},{text:m.b.perDay,data:"rule:maxPerDay"}],[{text:m.b.fall,data:"rule:stopLossPct"},{text:m.b.rise,data:"rule:takeProfitPct"}],[W?{text:m.b.uncover,data:"cover:off"}:{text:m.b.cover,data:"cover:on"}],O(l)]}}function ve(l,h){Q.update(l.id,m=>m.openly=h?void 0:!0)}function Ae(l,h){const m=Y(l);if(!Object.hasOwn(Vn,h))return{text:m.oldButton,buttons:[O(l)]};const B=Vn[h],W=h==="maxPerTrade"||h==="maxPerDay",z=be=>W?String(be):`${h==="stopLossPct"?"−":"+"}${be}%`,te=l.rules[h],pe=(be,$e)=>({text:be===te?`✓ ${$e}`:$e,data:`set:${h}:${be??"off"}`});return{text:`${m.ruleAsk[h]}

${m.ruleOwn}`,buttons:[B.map(be=>pe(be,z(be))),[pe(null,W?m.b.noLimit:m.b.off)],[{text:m.b.back,data:"rules"}]],rule:h}}function Be(l,h,m){return ea(h,m)?(Q.update(l.id,B=>{B.rules[h]=m;for(const W of[...B.positions,...B.practice?.positions??[]])h==="stopLossPct"&&(W.alerted=!1),h==="takeProfitPct"&&(W.cheered=!1)}),!0):!1}function Pe(l,h=!1){const{b:m,forgetAsk:B,typedYes:W}=Y(l);return{text:`${h?`${W(m.forget)}

`:""}${B}`,buttons:[[{text:m.forget,data:"forget:yes",style:"danger"}],[{text:m.keep,data:"menu"}]]}}function de(l){const{forgotten:h}=Y(l);return{text:h(Q.remove(l.id)),buttons:f(l)}}function T(l){return a(l)?(Q.update(l.id,h=>{h.hadAccount=!0,h.plans=h.plans?.filter(m=>m.practice)}),[{text:Y(l).notWatching(Q.dropAccount(l.id)),buttons:f(l)}]):[]}return{setLang:D,welcome:y,changeLang:x,startPractice:A,leavePractice:w,addPretendMoney:P,menu:N,more:g,help:I,questions:M,answer:j,offerClaude:q,claudeSet:ne,secretSeen:Z,maybeWords:$,wasMe:S,notMe:R,unknown:V,balance:he,deposit:ee,withdraw:le,settings:me,setCover:ve,ruleChoices:Ae,setRule:Be,askForget:Pe,forget:de,stopWatching:T}}function On(e){try{return e()}catch(t){if(t instanceof eo)return;throw t}}function Ct(e,{side:t,symbol:n,sellAmount:o,practice:s=!1}){if(t==="buy")return`buy:a:${n}:${o}:${De(s)}`;const a=(s?e.practice:e)?.positions.find(r=>r.symbol===n)?.amount??0;return`sell:f:${n}:${Number(Math.min(100,a>0?Number(o)/a*100:100).toFixed(4))}:${De(s)}`}function Bc(e,t){const{bookTag:n,chain:o,clock:s,coin:a,countBuy:r,hasAccount:i,leadsNowhere:d,miniAppUrl:c,money:u,mostFor:v,noPrice:C,practising:L,priceOf:F,roomFor:Q,screen:H,some:O,spentToday:ae,store:_,toDeposit:Y,tokenOf:D,toMenu:p,unread:y,words:x}=e;function A(T,l,h){const m=x(T),B=ae(T,u(T,h)),W=Co(T.rules,l,B);return W&&(W.rule==="maxPerTrade"?m.overTrade(W.limit,l):m.overDay(W.limit,B,B+l))}function w(T,l,h,m){const B=x(T),W=A(T,h,m),{cash:z}=u(T,m);if(!W&&h<=z)return;const te=!W||Q(T,m)===z,pe=te?B.tooLittle(z,h):W,be=v(T,m),$e=te?m?{text:B.b.topUp,data:"practice:top"}:Y(T):{text:B.b.changeLimit,data:"rules"};return{text:n(T,m)+B.noOrder+pe,why:pe,buttons:[...be>=1?[[{text:B.buyFor(be),data:`buy:a:${l}:${be}:${De(m)}`}]]:[],[$e,...p(T)]]}}const P=(T,l,h)=>({reply:{text:n(T,h.practice===!0)+l,buttons:[[{text:x(T).b.again,data:Ct(T,h)}],p(T)]}}),N=(T,l,h,m)=>m&&h<=wo?{reply:{text:n(T,m)+x(T).crumb(a(T,l)),buttons:[p(T)]}}:void 0,g=(T,l,h)=>l>=1?T:Math.min(vn(T*l,!0),Fs(T,!0,h)||1/0);async function I(T,l,h,m,B=!1){if(!(h>0))return{reply:{text:x(T).noAmount,buttons:[p(T)]}};const W={side:"buy",symbol:l.symbol,sellAmount:String(h),practice:m};if(!m&&!o.enabled)return P(T,x(T).paused,W);const z=y(T,m,Ct(T,W));if(z)return{reply:z};const te=w(T,l.symbol,h,m);if(te)return{reply:{...te,asks:{purpose:"buy",token:l}}};const pe=N(T,J,u(T,m).cash,m);if(pe)return pe;const be=await F(l.symbol);if(be===void 0)return P(T,C(T,l.symbol),W);const $e=Z(T.id,"buy",l.symbol,h,h/be,m),Ue=B&&h<cn[0]&&be>2?x(T).orMany(a(T,l.symbol),h,h*be):"";return{order:$e,reply:M(T,$e,"",Ue)}}function M(T,l,h="",m=""){const B=x(T),W=a(T,l.symbol),[z,te]=[Number(l.sellAmount),Number(l.expected)],pe=u(T,l.practice===!0).positions.find($e=>$e.symbol===l.symbol)?.amount??z,be=l.side==="buy"?B.buyCard(W,z,te,z/te,!!c):B.sellCard(W,z,z/pe,te,ne(te,l.cost),!!c);return S(T,l,h+be+m)}function j(T){const l=x(T),h=_.pending(T.id).findLast(m=>s()<=m.expiresAt);return h?M(T,h,`${l.typedYes(c?l.b.approveOnPhone:l.b.approve)}

`):{text:l.typedYesTo,buttons:[p(T)]}}async function q(T,l,h,m){const B=x(T),W=a(T,l.symbol),z=y(T,m,`sell:f:${l.symbol}:${Number((h*100).toFixed(4))}:${De(m)}`);if(z)return{reply:z};const te=u(T,m).positions.find(k=>k.symbol===l.symbol);if(!te||te.amount<=0)return{reply:{text:n(T,m)+B.notHeld(W),buttons:[[{text:B.b.balance,data:"bal"},{text:B.b.menu,data:"menu"}]]}};const pe=k=>({side:"sell",symbol:l.symbol,sellAmount:String(k),practice:m});if(!m&&!o.enabled)return P(T,B.paused,pe(te.amount*h));const be=await F(l.symbol),$e=be===void 0?void 0:te.amount*be,Ue=g(te.amount,h,$e),Ke=Ue/te.amount;if(be===void 0||$e===void 0)return P(T,C(T,l.symbol),pe(Ue));const fe=N(T,l.symbol,$e,m);if(fe)return fe;const He=Ue*be,Kt=te.cost*Ke,b=Z(T.id,"sell",l.symbol,Ue,He,m,Kt>0?Kt:void 0);return{order:b,reply:M(T,b)}}const ne=(T,l)=>l?(T/l-1)*100:void 0;function Z(T,l,h,m,B,W,z){const te=s(),pe={id:ii(),userId:T,side:l,symbol:h,sellAmount:To(m),expected:To(B),...z&&{cost:z},status:"pending",createdAt:te,expiresAt:te+ta,...W?{practice:W}:{}};return _.putOrder(pe),pe}async function $(T,l){const h=V(T,l);if("text"in h)return{reply:h};const m=D(h.symbol);if(!m||h.side!=="sell")return{reply:d(T,h.symbol)};const B=await q(T,m,rn,h.practice===!0);if(!B.order)return B;const W=V(T,l);return _.updateOrder("text"in W?B.order.id:W.id,z=>z.status="cancelled"),"text"in W?{reply:W}:B}function f(T,{symbol:l,sellAmount:h,expected:m,practice:B=!1}){const W=u(T,B).positions.find(te=>te.symbol===l)?.amount??0,z=Number(h);return g(W,rn,W*Number(m)/z)<z}function S(T,l,h){const{b:m}=x(T),B=H(`?order=${l.id}`),W=t(T,l);return{text:n(T,l.practice===!0)+h+(W?.text??""),card:l.id,buttons:[[B?{text:m.approveOnPhone,webApp:B,style:"success"}:{text:m.approve,data:`ok:${l.id}`,style:"success"}],...W?.better==="wait"?[[{text:m.waitCrowd,data:`wait:${l.id}`}]]:[],...W?.better==="less"&&l.side==="sell"&&f(T,l)?[[{text:m.keepSome,data:`less:${l.id}`}]]:[],[{text:m.cancel,data:`no:${l.id}`}]]}}const R=({status:T})=>T==="handed"||T==="sent"||T==="unknown";function V(T,l){const h=x(T),m=l?_.order(l):void 0;return!m||m.userId!==T.id?{text:h.orderGone,buttons:[p(T)]}:m.status!=="pending"?{text:R(m)?h.tooLate:h.orderClosed,buttons:[p(T)]}:s()>m.expiresAt?(_.updateOrder(m.id,B=>B.status="expired"),{text:h.orderExpired,buttons:[[{text:h.b.again,data:Ct(T,m),style:"primary"}],p(T)]}):m}function he(T,l){const h=_.order(l);if(!h||h.userId!==T)return;const m=_.user(T);if(!(h.practice?!m.practice:!i(m))){if(h.status==="pending"&&h.side==="buy"){const B=w(m,h.symbol,Number(h.sellAmount),h.practice===!0);if(B)return _.updateOrder(h.id,W=>W.status="cancelled"),{refused:B}}return{order:h,left:Math.max(0,h.expiresAt-s())}}}async function ee(T,l){const h=_.user(T),m=x(h),B=V(h,l);if("text"in B)return{ok:!1,reply:B};const W=await F(B.symbol),z=V(h,l);if("text"in z)return{ok:!1,reply:z};if(!z.practice||!h.practice)return{ok:!1,reply:{text:m.approveOnPhone}};if(W===void 0)return{ok:!1,reply:S(h,z,C(h,z.symbol))};const{practice:te}=h,pe=Number(z.sellAmount),$e=z.side==="buy"&&Co(h.rules,pe,ae(h,te))?void 0:On(()=>Go(te,z.side,z.symbol,pe,W,s()));if(!$e)return _.updateOrder(z.id,Ke=>Ke.status="cancelled"),{ok:!1,reply:{text:n(h,!0)+m.orderChanged,buttons:[p(h)]}};const Ue=!bt(te.trail??[]);return _.updateOrder(z.id,Ke=>Ke.status="filled"),_.count("practiceTrades"),_.update(h.id,Ke=>{Ke.practice=$e.book,z.side==="buy"&&r(Ke.practice,pe)}),{ok:!0,received:$e.received,reply:ve(h,z.side,z.symbol,$e.paid,$e.received,{fee:$e.fee,first:Ue,cost:z.cost})}}function le(T,l){const h=V(T,l);return"text"in h?h:(_.updateOrder(h.id,m=>m.status="cancelled"),{text:n(T,h.practice===!0)+x(T).cancelled,buttons:[p(T)]})}function me(T,l){const h=x(T),m=_.pending(T.id).filter(B=>s()<=B.expiresAt&&(!l||B.symbol===l));return m.length?[...m.flatMap(W=>{const{text:z}=le(T,W.id);return W.messageId===void 0?[]:[{text:z,replaces:W.id}]}),{text:_.awaits(T.id)?h.cancelledRest:h.cancelled,buttons:[p(T)]}]:[{text:_.awaits(T.id)?h.tooLate:h.nothingOpen,buttons:[[{text:h.b.alerts,data:"alerts"},{text:h.b.plans,data:"plans"}],p(T)]}]}function ve(T,l,h,m,B,W){const z=x(T),te=W.fee!==void 0,pe=O(T,{symbol:h,amount:l==="buy"?B:m}),be=O(T,{symbol:J,amount:l==="buy"?m:B}),$e=l==="buy"?{paid:be,got:pe}:{paid:pe,got:be},Ue=`${z.done(l)}
${z.receipt($e,ne(B,W.cost))}${te?z.cashLeft(O(T,{symbol:l==="buy"?J:h,amount:W.fee}),T.practice.cash):""}${z.inPublic(te,W.first)}`;return{text:n(T,te)+(W.elsewhere?z.elsewhere(l,$e):Ue)+(W.hash?`

${z.recordNote}`:""),buttons:Ae(T,W.hash,W.elsewhere),...W.elsewhere&&{quiet:!1}}}function Ae(T,l,h=!1){const{b:m}=x(T);return[...h?[[{text:m.notMe,data:`${ze}notme`}]]:[],[{text:m.eye,data:`${ze}eye`},...l?[{text:m.publicRecord,url:`https://bscscan.com/tx/${l}`}]:[]],[{text:m.menu,data:`${ze}menu`}]]}async function Be(T,l,h,m){const B=D(h)&&await F(h),W=_.user(T);if(!W.practice||!L(W))return{error:"not-practising"};if(!D(h))return{error:"not-traded"};if(B===void 0)return{error:"no-price"};const{practice:z}=W,te=On(()=>Go(z,l,h,m,B,s()));return te?(_.count("practiceTrades"),_.update(T,pe=>{pe.practice=te.book,l==="buy"&&r(pe.practice,m)}),{received:te.received}):{error:"not-enough"}}async function Pe(T,l,h,m){const B=l===J?1:await F(l),W=_.user(T);if(!W.practice||!L(W))return{error:"not-practising"};if(B===void 0)return{error:"no-price"};const{practice:z}=W,te=On(()=>Pc(z,l,h,m,s(),B));return te?(_.update(T,pe=>pe.practice=te),{ok:!0}):{error:"not-enough"}}async function de(T,l){const h=D(l.sell),m=(l.share??100)/100;return!h||!(m>=bn&&m<=1)?{reply:d(T,l.sell)}:q(T,h,m,l.practice===!0)}return{overLimit:A,makeBuy:I,cardOf:M,typedYes:j,makeSell:q,sellLess:$,isOnItsWay:R,openOrder:he,approvePractice:ee,cancel:le,cancelOpen:me,done:ve,receiptButtons:Ae,offerSale:de,practiceTrade:Be,practiceSend:Pe}}const Ic=2*6e4;function Ec(e,{done:t,overLimit:n},o){const{clock:s,coin:a,hasAccount:r,screen:i,sealer:d,store:c,toDeposit:u,toMenu:v,words:C}=e;function L(D,{viewKeys:p,...y},{swap:x=!1,backedUp:A=!1}={}){const{account:w,hadAccount:P}=c.meet(D),N={...y,sealedViewKeys:d.seal(JSON.stringify(p)),createdAt:s()};if(w?.payAddress===N.payAddress)return c.update(D,q=>{w.depositAddress!==N.depositAddress&&(q.waitingTold=void 0),q.account={...N,createdAt:w.createdAt}}),{known:!0};if(w&&!x)return{other:w.payAddress};w&&c.dropAccount(D);const g=c.update(D,q=>{q.account=N,q.practising=!1}),I=C(g),M=A?void 0:i("?screen=backup"),j=!w&&!P&&!A;return{say:[{text:w?I.accountChanged:j?I.accountOpen:I.accountHere,...j&&{quiet:!0},buttons:[...M?[[{text:I.b.words,webApp:M,style:"primary"}]]:[],[u(g),...v(g)]]}]}}function F(D,p){const y=c.user(D);return r(y)&&kr(y.account.payAddress)===p}const Q=({id:D},{ago:p,...y})=>({...y,order:D,at:s()-p}),H=({side:D,symbol:p},{paid:y,got:x})=>D==="buy"?y?.symbol===J&&x?.symbol===p:y?.symbol===p&&x?.symbol===J;function O(D,p,y){const x=c.order(p);if(!x||x.userId!==D||x.practice||!H(x,y))return"order-closed";const A=c.user(D),w=A.going?.find(g=>g.order===p);if(w?.state==="handed"&&w.id===y.id)return;const P=g=>c.updateOrder(p,I=>I.status=g);if(x.status==="pending"&&s()-Math.min(y.ago,Ic)>x.expiresAt&&P("expired"),x.status!=="pending")return x.status==="expired"?"order-old":w&&w.state!=="failed"&&w.state!=="lost"?"order-taken":"order-closed";const N=x.side==="buy"?n(A,Number(x.sellAmount),!1):void 0;return N?(P("cancelled"),{refused:{text:C(A).noOrder+N,why:N,buttons:[[{text:C(A).b.changeLimit,data:"rules"},...e.toMenu(A)]]}}):o.hear(A,{...Q(x,y),state:"handed"})?void 0:"order-taken"}function ae(D,p,y){const x=c.user(D);x.going?.find(A=>A.id===y)?.order===p&&o.drop(x,y)&&c.updateOrder(p,A=>A.status="pending")}function _(D,p,{reason:y="",arrived:x=!0,...A}){const w=c.order(p),P=c.user(D);if(!w||!P.going?.some($=>$.id===A.id&&$.order===p))return[];const N=C(P),g=a(P,w.symbol),I=!bt(Ft(P)),M=Q(w,A),j=o.hear(P,M);if(!j)return[];const q=j==="handed",ne=q?{replaces:p}:{},Z=[{text:N.b.balance,data:`${ze}bal`},{text:N.b.menu,data:`${ze}menu`}];switch(A.state){case"unknown":return[{text:N.unknownOutcome(g,w.side,x),buttons:[Z],...ne}];case"failed":return[{text:N.failed(g,w.side,y),buttons:[[{text:N.b.again,data:Ct(P,w),style:"primary"}],Z],...ne}];case"done":return[{...t(P,w.side,w.symbol,M.paid.amount,M.got.amount,{first:I,hash:A.hash,cost:w.cost&&w.cost*(M.leaves??M.paid.amount)/Number(w.sellAmount)}),...ne}];default:return q?[{text:N.sent(g,w.side),...ne}]:[]}}function Y(D,{ago:p,...y}){const x=c.user(D);r(x)&&(y.paid||y.got)&&o.hear(x,{...y,at:s()-p})}return{isWatched:F,onAccount:L,takeOrder:O,giveBack:ae,onOrder:_,onStep:Y}}const Oc=6*36e5,Qo=20,Vo=20,Xo=10,Cc=30*6e4;function Lc(e,{cardOf:t,isOnItsWay:n,makeBuy:o},s){const{bookTag:a,clock:r,coin:i,hasAccount:d,knownZone:c,lang:u,leadsNowhere:v,moment:C,money:L,noPrice:F,o:Q,practising:H,priceOf:O,pricesOf:ae,random:_,ready:Y,screen:D,store:p,tokenOf:y,toMenu:x,unpricedSince:A,words:w,zone:P}=e,N=(b,k,U,E)=>({userId:b.id,about:k,reply:U,told:()=>void p.update(b.id,E)}),g=b=>[...d(b)?[!1]:[],...H(b)?[!0]:[]],I=b=>(b.plans??[]).filter(k=>Yo(k)<=r());async function M(){const b=p.users().filter(E=>!E.blocked&&Y(E)),k=[...new Set(j(b,E=>[...g(E).flatMap(G=>L(E,G).positions),...E.alerts??[],...I(E)].map(G=>G.symbol)))],U=await ae(k);return S(k),j(b.filter(E=>p.user(E.id)===E),E=>q(E,U))}function j(b,k){return b.flatMap(U=>{try{return k(U)}catch(E){return Q.onTrouble?.("The alerts and schedules of one person could not be checked",E),[]}})}function q(b,k){const U=[],E=r(),G=(ie,we,ge)=>U.push(N(b,ie,we,ge)),X=(ie,we,ge,Ie)=>qe=>{const Re=(ie?qe.practice:qe)?.positions.find(Oe=>Oe.symbol===we);Re&&(Re[ge==="stop"?"alerted":"cheered"]=Ie)};for(const ie of g(b)){const{positions:we}=L(b,ie);for(const{symbol:ge,line:Ie}of ni(b.rules,we,qe=>k[qe]))p.update(b.id,X(ie,ge,Ie,!1));for(const ge of ti(b.rules,we,Ie=>k[Ie]))G(`line ${De(ie)} ${ge.symbol}`,ee(b,ge,ie),X(ie,ge.symbol,ge.line,!0))}for(const{alert:ie,price:we}of ec(b.alerts??[],ge=>k[ge]))ie.hit===void 0&&p.update(b.id,()=>ie.hit=we),G(`alert ${ie.id}`,l(b,ie,we),ge=>ge.alerts=ge.alerts?.filter(Ie=>Ie.id!==ie.id));for(const ie of I(b)){const we=`plan ${ie.id}`,ge=Ie=>qe=>{const Re=qe.plans?.find(Oe=>Oe.id===ie.id);Re&&Object.assign(Re,m(qe,Re),Ie&&{askedAt:E})};(ie.practice?H(b):d(b))?E-Yo(ie)>Oc?G(we,Ue(b,ie),ge(!1)):G(we,Ke(b,ie,k[ie.symbol]),ge(!0)):p.update(b.id,ge(!1))}const ye=$(R(b),Cc);return f(ye,Z.get(b.id))&&G("blind",V(b,ye),()=>void Z.set(b.id,ye)),U}let ne=[];const Z=new Map;p.whenLeaving(b=>Z.delete(b));const $=(b,k)=>b.flatMap(U=>{const E=A(U,k);return E===void 0?[]:[{symbol:U,since:E}]}),f=(b,k=[])=>b.some(U=>!k.some(E=>E.symbol===U.symbol&&E.since===U.since));function S(b){if(Q.prices.troubledSince!==void 0)return;const k=$(b,ya);f(k,ne)&&Q.onTrouble?.(`No price for ${k.map(U=>U.symbol).join(", ")} for ten minutes`,"Alerts and stop lines for that wait."),ne=k}function R(b){const k=b.rules.stopLossPct!==null||b.rules.takeProfitPct!==null,U=g(b).flatMap(E=>L(b,E).positions.filter(G=>G.cost>0));return[...new Set([...b.alerts??[],...k?U:[]].map(E=>E.symbol))]}function V(b,k){const U=w(b),E=Math.max(...k.map(G=>G.since));return{text:U.blind(k.map(G=>i(b,G.symbol)),C(b,E)),buttons:[[{text:U.b.alerts,data:"alerts"}],x(b)]}}function he(){const b=p.users().filter(k=>!k.blocked&&k.waitForCrowd&&d(k));return j(b,k=>{const U=s(k);return U?[N(k,"crowd",U.reply,U.told)]:[]})}function ee(b,k,U){const E=w(b),G=i(b,k.symbol),X=k.line==="stop"?b.rules.stopLossPct:b.rules.takeProfitPct,ye=(we,ge)=>{const Ie=D(`?sell=${encodeURIComponent(k.symbol)}&share=${ge}${U?"&practice=1":""}`);return Ie?{text:we,webApp:Ie}:{text:we,data:`sell:f:${k.symbol}:${ge}:${De(U)}`}},ie=a(b,U)+(k.line==="stop"?E.stop:E.profit)(G,k.changePct,k.cost,k.value,X);return y(k.symbol)?{text:ie,buttons:[[ye(E.b.sellAll,100),ye(E.b.sellHalf,50)],[{text:E.b.keep,data:`keep:${k.symbol}`}]]}:{text:ie+E.untraded,buttons:[x(b)]}}function le(b){const k=w(b),U=b.alerts??[],{stopLossPct:E,takeProfitPct:G}=b.rules;return{text:k.alerts(U.map(X=>k.alertLine(i(b,X.symbol),X.when,X.price)),E,G),buttons:[...Xn(U.map(X=>({text:`✕ ${k.alertShort(i(b,X.symbol),X.when,X.price)}`,data:`alert:del:${X.id}`}))),[{text:k.b.newAlert,data:"pick:alert"}],...E===null&&G===null?[]:[[{text:k.b.lines,data:"rules"}]],x(b)]}}async function me(b,k){const U=w(b),E=await O(k.symbol),G=i(b,k.symbol);if(E===void 0)return{text:F(b,k.symbol),buttons:[[{text:U.b.again,data:`alert:c:${k.symbol}`}],x(b)]};const X=ye=>({text:`${ye>0?"+":"−"}${Math.abs(ye)}%`,data:`alert:p:${k.symbol}:${ye}`});return{text:U.pickAlertLine(G,E),buttons:[[-20,-10,-5].map(X),[5,10,20].map(X),[{text:U.b.back,data:"pick:alert"}]],asks:{purpose:"alert",token:k}}}function ve(b,k,U){const E=w(b),G=X=>({text:X>0?E.b.up(U):E.b.down(U),data:`alert:p:${k.symbol}:${X}`});return{text:E.pickWay(i(b,k.symbol),U),buttons:[[G(U),G(-U)],[{text:E.b.back,data:`alert:c:${k.symbol}`}]],asks:{purpose:"alert",token:k,pct:U}}}function Ae({price:b,pct:k,when:U,move:E},G){const X=U==="below"?-1:1;return b===void 0?G*(1+X*k/100):E&&(b<G/2||X>0&&b<=G)?G+X*b:b}const Be=(b,k)=>b>k*Vo||b<k/Vo;async function Pe(b,k,U=!1,E=w(b).alertHead){const G=w(b),{token:X}=k,ye=i(b,X.symbol);if((b.alerts??[]).length>=Qo)return{text:G.tooManyAlerts(Qo),buttons:[[{text:G.b.alerts,data:"alerts"}]]};const ie=await O(X.symbol);if(ie===void 0)return{text:F(b,X.symbol),buttons:[[{text:G.b.again,data:`alert:c:${X.symbol}`}],x(b)]};const we=Ae(k,ie);if(!(we>0))return{text:G.noAmount,buttons:[x(b)]};const ge=k.when??(we>=ie?"above":"below");if(ge==="above"?ie>=we:ie<=we)return{text:G.alertPassed(ye,ie),buttons:T(b,X.symbol)};if(!U&&Be(we,ie))return{text:G.alertFar(ye,we,ie),...yo({text:G.b.yes,data:`alert:x:${X.symbol}:${we}`,style:"primary"},{text:G.b.no,data:`alert:c:${X.symbol}`})};const Ie=(Oe,Le,Xa=1e-9)=>Math.abs(Oe/Le-1)<Xa,qe=b.alerts?.find(Oe=>Oe.symbol===X.symbol&&Oe.when===ge&&(Ie(Oe.price,we)||Ie(Oe.from,ie,.005)&&Ie(Oe.price,Ae(k,Oe.from)))),Re=qe??{id:Do(),symbol:X.symbol,when:ge,price:we,from:ie};return qe||p.update(b.id,Oe=>Oe.alerts=[...Oe.alerts??[],Re]),{text:E+G.alertSet(G.alertLine(ye,ge,Re.price),ie,(Re.price/ie-1)*100)+(k.odd?G.oddWords(k.odd):""),buttons:[[{text:G.b.alerts,data:"alerts"},{text:G.b.menu,data:"menu"}]]}}async function de(b,k){const U=await O(k.token.symbol);if(k.side==="buy"&&U!==void 0&&k.price!==void 0&&!k.when&&Be(k.price,U))return{guess:{kind:"buy",token:k.token,spend:String(k.price)}};const E=await Pe(b,k,!1,"");return{...E,text:`${w(b).notAlone}

${E.text}`}}function T(b,k){const{b:U}=w(b);if(!y(k))return[x(b)];const E=[b,b.practice].some(G=>G?.positions.some(X=>X.symbol===k));return[[{text:U.buy,data:`buy:c:${k}`},...E?[{text:U.sell,data:`sell:c:${k}`}]:[]]]}function l(b,k,U){const E=w(b);return{text:E.alertHit(i(b,k.symbol),k.price,U,(U/k.from-1)*100)+(y(k.symbol)?"":E.untraded),buttons:T(b,k.symbol)}}function h(b,k){p.update(b.id,U=>{U.alerts=U.alerts?.filter(E=>E.id!==k),U.plans=U.plans?.filter(E=>E.id!==k)})}const m=(b,k)=>({nextAt:pa(k,P(b),r()),late:Math.floor(_()*Vi)});function B(b){const k=w(b),U=b.plans??[];return{text:k.plans(U.map(E=>`${k.planLine(i(b,E.symbol),E.amount,k.when(E))}${E.practice?" 🧪":""}`)),buttons:[...U.map(E=>[{text:`✕ ${k.planShort(i(b,E.symbol),E.amount,E)}`,data:`plan:del:${E.id}`}]),[{text:k.b.newPlan,data:"pick:plan"}],x(b)]}}function W(b,k,U,E,G){return U?E?be(b,k,Number(U),E,G):pe(b,k,U,G):z(b,k,E,G)}function z(b,k,U,E){const G=w(b),X=cn.filter(ye=>ye<=(b.rules.maxPerTrade??1/0));return{text:a(b,E)+G.pickPlanAmount(i(b,k.symbol)),buttons:[X.map(ye=>({text:`${ye} ${J}`,data:ft(k.symbol,ye,U,De(E))})),[{text:G.b.back,data:"pick:plan"}]],asks:{purpose:"plan",token:k,...U&&{time:U}}}}function te(b,k){const U=new Date(`${Zi(P(b),r())}T00:00:00Z`);return{every:k,hour:9,minute:0,...k==="week"?{weekday:U.getUTCDay()}:k==="month"?{monthday:Math.min(28,U.getUTCDate())}:{}}}function pe(b,k,U,E){const G=w(b),X=ye=>{const ie=te(b,ye),we=G.when(ie);return[{text:we[0].toUpperCase()+we.slice(1),data:ft(k.symbol,U,ie,De(E))}]};return{text:a(b,E)+G.pickPlanEvery(i(b,k.symbol),Number(U)),buttons:[X("day"),X("week"),X("month"),[{text:G.b.back,data:ft(k.symbol,void 0,void 0,De(E))}]],asks:{purpose:"plan",token:k,spend:U}}}function be(b,k,U,E,G){const X=w(b);if(!(U>0))return{text:X.noAmount,buttons:[x(b)]};const{every:ye,hour:ie,minute:we,weekday:ge,monthday:Ie}=E,qe=(b.plans??[]).find(Le=>Le.symbol===k.symbol&&Le.amount===U&&Le.every===ye&&Le.hour===ie&&Le.minute===we&&Le.weekday===ge&&Le.monthday===Ie&&Le.practice===!0===G);if(qe)return $e(b,qe);if((b.plans??[]).length>=Xo)return{text:X.tooManyPlans(Xo),buttons:[[{text:X.b.plans,data:"plans"}]]};const{maxPerTrade:Re}=b.rules;if(Re!==null&&U>Re){const Le=vn(Re,!1,!0);return{text:a(b,G)+X.noPlan+X.overTrade(Re,U),buttons:[...Le>=1?[[{text:X.planFor(Le),data:ft(k.symbol,Le,E,De(G))}]]:[],[{text:X.b.changeLimit,data:"rules"},...x(b)]]}}const Oe={id:Do(),symbol:k.symbol,amount:U,every:ye,hour:ie,minute:we,weekday:ge,monthday:Ie,...m(b,E),...G?{practice:G}:{}};return p.update(b.id,Le=>Le.plans=[...Le.plans??[],Oe]),$e(b,Oe)}function $e(b,k){const U=w(b),E=c(b);return{text:a(b,k.practice===!0)+U.planSet(U.planLine(i(b,k.symbol),k.amount,U.when(k)),C(b,k.nextAt),E&&ui(k.nextAt,E,u(b)),E||!D("")?"":U.countInUtc),buttons:[[{text:U.b.plans,data:"plans"},{text:U.b.menu,data:"menu"}]]}}function Ue(b,k){const U=w(b);return{text:a(b,k.practice===!0)+U.planMissed(U.planLine(i(b,k.symbol),k.amount,U.when(k)),C(b,k.nextAt)),buttons:[[{text:U.b.plans,data:"plans"}]],quiet:!0}}function Ke(b,k,U){const E=w(b),G=k.practice===!0,X={text:E.b.stopPlan,data:`plan:del:${k.id}:x`};if(!y(k.symbol))return{text:a(b,G)+E.planUntraded(E.planLine(i(b,k.symbol),k.amount,E.when(k))),buttons:[[X]]};const ye=D(`?plan=${k.id}${G?"&practice=1":""}`);return{text:a(b,G)+E.planDue(i(b,k.symbol),k.amount,E.when(k),U),buttons:[[ye?{text:E.b.approveOnPhone,webApp:ye,style:"success"}:{text:E.b.buyNow,data:`plan:go:${k.id}`,style:"success"}],[{text:E.b.skip,data:`plan:skip:${k.id}`},X]]}}async function fe(b,k){const U=w(b),E=b.plans?.find(ie=>ie.id===k),G=y(E?.symbol);if(!E||!G||!(E.practice?b.practice:d(b)))return{reply:v(b,E?.symbol)};const X=E.order===void 0?void 0:p.order(E.order);if(X&&X.createdAt>=(E.askedAt??0)){if(X.status==="pending"&&r()<=X.expiresAt)return{order:X,reply:t(b,X)};if(n(X))return{reply:{text:U.planGoing,buttons:[x(b)]}};const ie={text:U.b.onceMore,data:`buy:a:${E.symbol}:${E.amount}:${De(E.practice===!0)}`};if(X.status==="filled")return{reply:{text:a(b,E.practice===!0)+U.planDone(C(b,X.createdAt)),buttons:[[ie],x(b)]}}}const ye=await o(b,G,E.amount,E.practice===!0);return ye.order&&p.update(b.id,()=>E.order=ye.order.id),ye}const He=new Map;function Kt(b,k=""){const U=`${b.id}:${k}`,E=He.get(U)??fe(b,k).finally(()=>He.delete(U));return He.set(U,E),E}return{tick:M,moments:he,alerts:le,pickAlertLine:me,pickWay:ve,setAlert:Pe,instead:de,drop:h,plans:B,planNext:W,offerPlan:Kt}}const Cn=10*6e4,Zo=864e5,Dc=10,Jo=e=>e.toLowerCase().replace(/[^\p{L}\p{N}%]+/gu," ").trim();function Uc(e){const{words:t,known:n}=St(e);return e.length<=300&&!/\S{31}/.test(e)&&n<t*.8}class jc{desk;choose;menus;orders;look;standing;phone;chain;asked;pieces;unread;helper;constructor(t){this.desk=wc(t),this.helper={one:new Ko(15,Zo,this.desk.clock),all:new Ko(500,Zo,this.desk.clock)},this.asked=new In(Cn,this.desk.clock),this.pieces=new In(Cn,this.desk.clock),this.unread=new In(Cn,this.desk.clock),t.store.whenLeaving(o=>[this.asked,this.pieces,this.unread].forEach(s=>s.drop(o))),this.choose=$c(this.desk),this.menus=Nc(this.desk,this.choose),this.look=xc(this.desk),this.orders=Bc(this.desk,this.look.ahead),this.standing=Lc(this.desk,this.orders,this.look.betterMoment);const n=hc(this.desk);this.phone=Ec(this.desk,this.orders,n),this.chain=bc(this.desk,this.orders,n)}hasAccount=t=>this.desk.hasAccount(t);practising=t=>this.desk.practising(t);see(t,n,o=""){const s=this.desk.store.meet(t);(!s.lang||s.blocked)&&this.desk.store.update(t,a=>{a.lang??=Lr(n),a.blocked=void 0}),this.setZone(t,o)}setZone(t,n){const o=this.desk.store.user(t);n.length>60||o.tz===n||!Xi(n)||this.desk.store.update(t,s=>{s.tz=n;const a=this.desk.clock();for(const r of s.plans??[])r.nextAt>a&&(r.nextAt=pa(r,n,a))})}setLang(t,n){this.menus.setLang(t,n)}async onStart(t,n=""){const o=this.desk.store.meet(t);return this.asking(o,[n==="practice"&&!this.desk.practising(o)?this.menus.startPractice(o):this.home(o)])}async onText(t,n,o=0){const s=this.desk.store.meet(t),a=bi(n);if(a)return this.asking(s,[this.menus.secretSeen(s,a)]);const r=this.read(n,this.open(s).question),i=this.inPieces(s.id,n,r,o);if(i)return this.asking(s,[this.menus.secretSeen(s,"words",i)]);const d=await this.typedButton(s,n,r);return d?this.asking(s,[d]):this.asking(s,await this.askHelper(s,n,r)??await this.answer(s,n,r))}read=(t,n)=>Qi(this.desk.chain,t,n,o=>this.desk.o.prices.coinAt?.(o));inPieces(t,n,o,s){const{words:a,known:r}=St(n);if(r<a&&this.pieces.drop(t),r<a||a===0)return;const i=o.kind==="unknown",d=this.pieces.of(t)??{words:0,messages:[]},c=d.words+(i?a:0),u=i&&c>=Dc;return this.pieces.note(t,{words:c,messages:u?[]:[...d.messages,s]}),u?d.messages:void 0}home=t=>this.desk.ready(t)?this.menus.menu(t):this.menus.welcome(t);asking(t,n){const{asks:o,yes:s,no:a,rule:r,buttons:i=[]}=n.at(-1)??{};return this.asked.note(t.id,{question:o,yes:s,no:a,rule:r,buttons:i.flat(),practice:this.desk.practising(t)}),n}open(t){const n=this.asked.of(t.id);return n?.practice===this.desk.practising(t)?n:{buttons:[]}}async typedButton(t,n,o){const{buttons:s,rule:a}=this.open(t),r=a&&Jr(a,n);if(a&&r!==void 0)return ea(a,r)?this.press(t,`set:${a}:${r}`):this.menus.ruleChoices(t,a);const i=Jo(n),[d,c]=i?s.filter(u=>Jo(u.text)===i):[];if(!(!d||c||d.data?.startsWith("no:")))return d.style==="success"?this.orders.typedYes(t):d.style==="danger"?this.menus.askForget(t,!0):d.data?this.press(t,d.data):Jn(o)?{text:this.desk.words(t).pressIt,buttons:[[d]]}:void 0}async askHelper(t,n,o){const{understand:s}=this.desk.o;if(!Jn(o)||!s||t.askClaude===!1||!this.desk.ready(t)||!Uc(n))return;if(!t.askClaude)return this.unread.note(t.id,n),[this.menus.offerClaude(t,(await this.answer(t,n,o))[0])];if(!this.helper.one.take(t.id)||!this.helper.all.take("all"))return;const a=await s(n).catch(()=>null);if(a?.kind==="buy"||a?.kind==="sell")return[this.choose.confirm(t,a,[],!0)];const r=this.desk.words(t);return(await this.answer(t,n,a??o)).map(i=>({...i,text:i.text+(a?r.readByClaude:r.claudeToo)}))}async setClaude(t,n){const o=n==="now"?this.unread.of(t.id):void 0;if(this.unread.drop(t.id),this.desk.store.update(t.id,a=>a.askClaude=n!=="off"),!o)return this.menus.claudeSet(t,n);const s=this.read(o);return(await this.askHelper(t,o,s)??await this.answer(t,o,s))[0]}async answer(t,n,o){const s=this.desk.words(t);switch(o.kind){case"menu":return[this.home(t)];case"thanks":return[{text:s.thanks}];case"help":return[this.menus.help(t)];case"questions":return[this.menus.questions(t)];case"about":{const{question:a,yes:r,no:i,rule:d}=this.open(t);return[{...this.menus.answer(t,o.topic),asks:a,yes:r,no:i,rule:d}]}case"yes":{const{question:a,yes:r,buttons:i}=this.open(t);return i.some(d=>d.style==="danger")?[this.menus.askForget(t,!0)]:[r?await this.press(t,r):a?await this.next(t,a):this.orders.typedYes(t)]}case"no":{const{question:a,no:r=a&&"drop"}=this.open(t);return r?[await this.press(t,r)]:this.orders.cancelOpen(t)}case"tokens":return[this.choose.list(t)];case"practice":return[this.menus.startPractice(t)];case"forget":return[this.menus.askForget(t)];case"language":return[this.menus.changeLang(t,/한국|한글|korean/i.test(n)?"ko":/english|영어/i.test(n)?"en":void 0)];case"unknown":{const{words:a,known:r}=St(n);if(o.reason==="unclear"&&a>=3&&r===a)return[this.menus.maybeWords(t)];break}}if(!this.desk.ready(t))return[this.menus.welcome(t,s.noAccount)];switch(o.kind){case"buy":case"sell":case"plan":return[await this.next(t,{...o,purpose:o.kind})];case"pick":return[await this.next(t,o)];case"unsure":return[this.choose.confirm(t,o.guess,o.odd)];case"coin":return[await this.choose.about(t,o.token)];case"alert":return[await this.standing.setAlert(t,o)];case"when":{const a=await this.standing.instead(t,o);return["guess"in a?this.choose.confirm(t,a.guess,o.odd??[]):a]}case"cancel":return this.orders.cancelOpen(t,o.token?.symbol);case"leave":return[this.desk.practising(t)&&this.desk.mode==="live"?this.menus.leavePractice(t):this.menus.menu(t)];case"balance":return[await this.menus.balance(t)];case"eye":return[this.look.eye(t)];case"deposit":return[this.menus.deposit(t)];case"withdraw":return[this.menus.withdraw(t)];case"rules":return[this.menus.settings(t)];case"alerts":return[this.standing.alerts(t)];case"plans":return[this.standing.plans(t)];case"unknown":return[this.menus.unknown(t,o.reason,o.word)]}}async next(t,n,o=this.desk.practising(t)){const{purpose:s,token:a,spend:r,fraction:i}=n;switch(s){case"buy":return a?r?(await this.orders.makeBuy(t,a,Number(r),o,n.bare)).reply:this.choose.pickAmount(t,a,n.many):this.choose.pickCoin(t,{...n,purpose:s});case"sell":{const d=this.desk.money(t,o).positions,c=a??(i&&d.length===1?this.desk.tokenOf(d[0].symbol):void 0);return c?i?(await this.orders.makeSell(t,c,i,o)).reply:this.choose.pickShare(t,c,n):this.choose.pickHolding(t,i)}case"alert":return a&&n.pct?this.standing.pickWay(t,a,n.pct):a?this.standing.pickAlertLine(t,a):this.choose.pickCoin(t,{...n,purpose:s});case"plan":return a?this.standing.planNext(t,a,r,n.time,o):this.choose.pickCoin(t,{...n,purpose:s})}}async onButton(t,n){const o=this.desk.store.meet(t),s=await this.press(o,n);return this.asking(o,[{...s,...!n.startsWith(ze)&&{edit:!0}}])}async press(t,n){const o=this.desk.words(t),[s,a,r,i,d,c]=n.slice(n.startsWith(ze)?ze.length:0).split(":");switch(s){case"menu":return this.desk.ready(t)?this.menus.menu(t):this.menus.welcome(t);case"lang":return this.menus.changeLang(t,a==="ko"||a==="en"?a:void 0);case"practice":return a==="off"?this.menus.leavePractice(t):a==="top"?this.menus.addPretendMoney(t):this.menus.startPractice(t);case"help":return this.menus.help(t);case"ask":return wi(a)?this.menus.answer(t,a):this.menus.questions(t);case"tokens":return this.choose.list(t);case"forget":return a==="yes"?this.menus.forget(t):this.menus.askForget(t);case"claude":if(this.desk.o.understand)return this.setClaude(t,a);break;case"wasme":return this.menus.wasMe(t);case"notme":return this.menus.notMe(t)}if(!this.desk.ready(t))return this.menus.welcome(t,o.noAccount);const u=this.desk.tokenOf(r),v=Number(i)>0&&Number.isFinite(Number(i))?i:void 0,C=L=>L==="p"&&t.practice?!0:L==="r"&&this.desk.hasAccount(t)?!1:void 0;switch(s){case"more":return this.menus.more(t);case"bal":return this.menus.balance(t);case"eye":return this.look.eye(t);case"wait":if(!this.desk.hasAccount(t))break;return this.waitForCrowd(t.id,a);case"unwait":return this.look.stopWaiting(t);case"search":return this.look.searched(t);case"dep":return this.menus.deposit(t);case"wd":return this.menus.withdraw(t);case"pick":if(a==="buy"||a==="alert"||a==="plan")return this.choose.pickCoin(t,{purpose:a,shelf:r,spend:v,time:_o(d)});break;case"buy":{const L=C(d);if(!a||a==="c"&&u)return this.next(t,{purpose:"buy",token:u});if(a==="a"&&u&&v&&L!==void 0)return this.next(t,{purpose:"buy",token:u,spend:v},L);break}case"sell":{const L=C(d);if(!a||a==="c"&&u)return this.next(t,{purpose:"sell",token:u});if(a==="f"&&u&&Number(v)>=100*bn&&Number(v)<=100&&L!==void 0)return this.next(t,{purpose:"sell",token:u,fraction:Number(v)/100},L);break}case"drop":return{text:o.cancelled,buttons:[[{text:o.b.menu,data:"menu"}]]};case"keep":{const L=this.desk.tokenOf(a);if(L)return{text:o.kept(this.desk.coin(t,L.symbol)),buttons:[this.desk.toMenu(t)]};break}case"alerts":return this.standing.alerts(t);case"alert":if(a==="c"&&u)return this.next(t,{purpose:"alert",token:u});if(a==="p"&&u&&Number(i))return this.standing.setAlert(t,{token:u,pct:Math.abs(Number(i)),when:Number(i)>0?"above":"below"});if(a==="x"&&u&&v)return this.standing.setAlert(t,{token:u,price:Number(v)},!0);if(a==="del")return this.standing.drop(t,r),this.standing.alerts(t);break;case"plans":return this.standing.plans(t);case"plan":if(a==="s"&&u){const L=C(c);if(L!==void 0)return this.next(t,{purpose:"plan",token:u,spend:v,time:_o(d)},L)}if(a==="go")return(await this.standing.offerPlan(t,r)).reply;if(a==="skip")return{text:o.planSkipped,buttons:[this.desk.toMenu(t)]};if(a==="del")return this.standing.drop(t,r),i?{text:o.planStopped,buttons:[this.desk.toMenu(t)]}:this.standing.plans(t);break;case"rules":return this.menus.settings(t);case"rule":return this.menus.ruleChoices(t,a);case"set":if(this.menus.setRule(t,a,r==="off"?null:Number(r)))return this.menus.settings(t,o.ruleSet);break;case"cover":return this.menus.setCover(t,a!=="off"),this.menus.settings(t,o.ruleSet);case"ok":return(await this.orders.approvePractice(t.id,a)).reply;case"no":return this.orders.cancel(t,a);case"less":return(await this.orders.sellLess(t,a)).reply}return this.desk.leadsNowhere(t,r)}practice(t,n){const o=this.desk.store.user(t);n==="off"?this.menus.leavePractice(o):n==="top"?this.menus.addPretendMoney(o):this.menus.startPractice(o)}async offer(t,n){const o=this.desk.store.user(t);return(n.practice===!0?!o.practice:!this.desk.hasAccount(o))?{reply:{text:this.desk.words(o).noAccount}}:n.plan?this.standing.offerPlan(o,n.plan):n.less?this.orders.sellLess(o,n.less):this.orders.offerSale(o,n)}waitForCrowd(t,n){const o=this.desk.store.user(t);return n&&this.orders.cancel(o,n),this.look.waitForCrowd(o)}stopWatching=t=>this.menus.stopWatching(this.desk.store.user(t));dropPlanned=(t,n)=>this.standing.drop(this.desk.store.user(t),n);setRule=(t,n,o)=>this.menus.setRule(this.desk.store.user(t),n,o);setCover=(t,n)=>this.menus.setCover(this.desk.store.user(t),n);openOrder=(t,n)=>this.orders.openOrder(t,n);approvePractice=(t,n)=>this.orders.approvePractice(t,n);overLimit(t,n,o){const s=this.desk.store.user(t);return o?s.practice&&this.orders.overLimit(s,n,!0):this.orders.overLimit(s,n,!1)}practiceTrade=(t,n,o,s)=>this.orders.practiceTrade(t,n,o,s);practiceSend=(t,n,o,s)=>this.orders.practiceSend(t,n,o,s);onAccount=(t,n,o)=>this.phone.onAccount(t,n,o);isWatched=(t,n)=>this.phone.isWatched(t,n);takeOrder=(t,n,o)=>this.phone.takeOrder(t,n,o);giveBack=(t,n,o)=>this.phone.giveBack(t,n,o);onOrder=(t,n,o)=>this.phone.onOrder(t,n,o);onStep=(t,n)=>this.phone.onStep(t,n);search=t=>this.look.search(this.desk.store.user(t));coins=()=>fr(this.desk.chain);marks=()=>this.desk.o.crowd?.marks??[];onBalances=(t,n,o)=>this.chain.onBalances(t,n,o);onDepositWaiting=(t,n)=>this.chain.onDepositWaiting(t,n);lacks=(t,n)=>this.chain.lacks(t,n);tick=()=>this.standing.tick();moments=()=>this.standing.moments();totals(){const t=this.desk.store.users();return{accounts:t.filter(this.desk.hasAccount).length,trades:this.desk.store.counted("trades"),practising:t.filter(n=>n.practice).length,practiceTrades:this.desk.store.counted("practiceTrades")}}}const Ln=5*6e4,es=e=>Number.isFinite(e)?e:void 0,ts=1.5,ns=(e,t)=>e>t*ts||t>e*ts;class Wc{constructor(t,n=(a,r)=>fetch(a,r),o=2e4,s=Date.now){this.chain=t,this.fetchFn=n,this.maxAgeMs=o,this.now=s}cache=new Map;doubted=new Map;readAt=-1/0;troubledSince;gaps=new Map;pools=new Map;reading;async prices(t){return Object.fromEntries(Object.entries(await this.market(t)).map(([n,o])=>[n,o.price]))}noneSince(t){return this.gaps.get(t)}coinAt(t){const n=t.toLowerCase();return[...this.pools].find(([,o])=>o.has(n))?.[0]}age(t){return Math.abs(this.now()-t)}async market(t){t.length&&this.age(this.readAt)>this.maxAgeMs&&await(this.reading??=this.readAll().finally(()=>this.reading=void 0));const n={};for(const o of t){const s=this.cache.get(o);s&&this.age(s.at)<=Ln&&(n[o]={price:s.price,day:s.day,hour:s.hour})}return n}async readAll(){const t=Array.from({length:Math.ceil(this.chain.tokens.length/30)},(s,a)=>this.chain.tokens.slice(a*30,a*30+30)),n=await Promise.all(t.map(s=>this.read(s).catch(()=>{}))),o=this.now();n.every(s=>s!==void 0)&&n.some(Boolean)?(this.readAt=o,this.troubledSince=void 0):this.troubledSince??=o;for(const{symbol:s}of this.chain.tokens){const a=this.cache.get(s)?.at;a!==void 0&&this.age(a)<=Ln?this.gaps.delete(s):this.gaps.has(s)||this.gaps.set(s,a??o)}}async read(t){const n=await uo(8e3,async i=>{const d=await this.fetchFn(`https://api.dexscreener.com/tokens/v1/bsc/${t.map(c=>c.address).join(",")}`,{signal:i});return d.ok?await d.json():void 0});if(!Array.isArray(n))return;const o=new Map,s=new Map(t.map(i=>[i.address.toLowerCase(),i.symbol])),a=new Map;for(const i of n){const d=String(i?.baseToken?.address).toLowerCase(),c=Number(i?.priceUsd),u=Number(i?.liquidity?.usd)||0;c>0&&c<1/0&&u>=(o.get(d)?.liquidity??0)&&o.set(d,{price:c,liquidity:u,day:es(i?.priceChange?.h24),hour:es(i?.priceChange?.h1)});const v=s.get(d);v&&typeof i?.pairAddress=="string"&&a.set(v,(a.get(v)??new Set).add(i.pairAddress.toLowerCase()))}for(const[i,d]of a)this.pools.set(i,d);const r=[...o].flatMap(([i,d])=>s.has(i)?[{symbol:s.get(i),m:d}]:[]);for(const{symbol:i,m:d}of r)this.believes(i,d.price)&&this.cache.set(i,{price:d.price,day:d.day,hour:d.hour,at:this.now()});return r.length}believes(t,n){const o=this.cache.get(t),s=this.doubted.get(t);return o!==void 0&&this.age(o.at)<=Ln&&ns(n,o.price)&&(s===void 0||ns(n,s))?(this.doubted.set(t,n),!1):(this.doubted.delete(t),!0)}}const Fc={USDT:1,USDC:1,USD1:1,USDe:1,WBNB:880,ETH:3900,XAN:.031,XAUM:4180,LINK:21.4,UNI:9.8,AAVE:265,WLFI:.19,PEPE:94e-7,FLOKI:71e-6,BABYDOGE:12e-10,CHEEMS:11e-7,$BANANA:.0062,MUBARAK:.027,TUT:.019,BROCCOLI:.024,哈基米:.0432,龙虾:.0118,币安人生:.152,QQQB:612,SPCXB:418,SPYB:688,CRCLB:121,MUB:141,TSLAB:402,NVDAB:188,SNDKB:96,MSTRB:334,GMEB:27.6,AAPLB:266,BNCB:14.2};class Rc{table={...Fc};set(t,n){this.table[t]=n}async prices(t){const n={};for(const o of t)this.table[o]!==void 0&&(n[o]=this.table[o]);return n}}const Yc={success:"go",primary:"next",danger:"alarm",plain:""},Hc=/(<blockquote(?: expandable)?>[\s\S]*?<\/blockquote>)/,qc=/(<\/?(?:b|i|tg-spoiler)>|<\/?tg-time[^>]*>|<code>[\s\S]*?<\/code>)/,to=e=>e.replace(/^<[^>]*>|<\/[^>]*>$/g,""),Dn=(e,t)=>e.replace(/&(?!(?:amp|lt|gt|#\d+);)/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/(█+) \([^)]*\)/g,(n,o)=>$n(t.hidden,o.length));function Rt(e,t,n){const o=s=>{if(s==="<tg-spoiler>")return`<button type="button" class="veil" aria-label="${K(t.covered)}"><span>`;if(s==="</tg-spoiler>")return"</span></button>";if(/^<\/?tg-time/.test(s))return"";if(/^<\/?[bi]>$/.test(s))return s;if(!s.startsWith("<code>"))return Dn(s,t);const a=to(s);return n?`<button type="button" class="say" data-say="${K(er(a))}">${Dn(a,t)}</button>`:`<code>${Dn(a,t)}</code>`};return e.split(qc).map(o).join("")}const _c=(e,t)=>`<div class="paper s draw">${e.split(`
`).map(n=>n.split(/ {2,}|: /)).map(([n,...o])=>lt(Rt(n,t,!1),Rt(o.map(nt).join(" "),t,!1))).join("")}</div>`;function zc(e,t){const[n,...o]=e.split(`
`);return`<details class="fold"><summary><span class="t">${Rt(n,t,!1)}</span></summary><span class="t">${Rt(o.join(`
`),t,!1)}</span></details>`}const xa=(e,t,n=!1)=>Me(e.split(Hc).map(o=>{if(o.startsWith("<blockquote>"))return _c(to(o),t);if(o.startsWith("<blockquote"))return zc(to(o),t);const s=o.replace(/^\n+|\n+$/g,"");return s.trim()?`<span class="t">${Rt(s,t,n)}</span>`:""}).join(""));function Sa(e){const t=e.contains(document.activeElement);e.querySelectorAll(".veil").forEach((n,o)=>{const s=document.createElement("span");s.className="seen",s.append(...n.firstElementChild.childNodes),n.replaceWith(s),!(o||!t)&&(s.tabIndex=-1,s.focus({preventScroll:!0}))})}const Kc={title:"AnomaEASY: everyone sees the trade, not who made it",about:"A Telegram bot that trades on BNB Chain inside AnomaPay, a private payment system. The public record shows what was traded, how much and when, never who did it. Try the real bot on this page with pretend money.",otherLang:"한국어",menu:"Menu",nav:{seen:"What others see",hidden:"How well hidden",limits:"What it cannot hide"},source:"Source code",wallet:{have:"Your wallet is in this browser.",open:"Open it"},paper:{ordinary:"An ordinary bot",cap:"BNB Chain public record",anyone:"Anyone can read it",time:"Time",paid:"Paid",got:"Got",trader:"Trader",hidden:"hidden",covered:"Covered. Press to see it."},eyes:{view:"View",mine:"You see",others:"Others see"},key:{mine:"Only you can spend it",naked:"What other bots show",glass:"How well hidden? It tells you"},film:{name:"The film about AnomaEASY",close:"Close",subtitles:{en:"English",ko:"Korean"}},hero:{one:"Everyone sees the trade.",two:["Not ","who"," made it."],sub:'A Telegram bot for memecoins, stock tokens and coins on BNB Chain. <a href="https://anomapay.app/" rel="noopener" target="_blank">AnomaPay</a> takes your wallet address off the trade. The bot tells you, before you approve, if a stranger could still find you.',telegram:"Open in Telegram",app:"Open the app",film:"Film",length:"2:19",bar:{telegram:'Open<span class="more"> in Telegram</span>',app:'Open<span class="more"> the app</span>',back:"Try it"},soon:"The bot is not live on Telegram yet.<br>The same bot runs in the chat on this page.",out:"The same trade. Only your address is missing.",outYours:"You just traded. With real money, the public record would say this",outNote:"An ordinary bot writes your wallet address where this one covers it.",found:"See what a stranger finds",example:"Example",now:"Just now",own:"Not on the public record",shut:"Strangers see nothing of this",real:"This is the bot’s real code, running inside this page."},chat:{label:"Try the bot",prices:{none:"pretend money",live:"live prices, pretend money",made:"example prices, pretend money"},madeUp:"The price source does not answer right now, so this page uses example prices.",again:"Start over",placeholder:"Type to the bot",send:"Send",typing:"The bot is typing",failed:"Something went wrong here. Please try that again.",first:["buy $10 PEPE","can you take my money?","buy $25 Tesla","alert BNB +5%"],guide:{order:"Try it: press “buy $10 PEPE”",approve:"Now press “Approve”",need:"Something has to be bought before it can fall: press “Approve”",sell:"Press “Sell all” and read what the bot finds",read:"Read the line with the eye before you approve",others:"Done. Press “Others see” at the top",fall:"Now make the price fall: the bot speaks first",look:"See what a stranger finds about this"},traded:["what others see","balance"],fallen:["what others see","buy $5 BNB every day at 9","limits"],fall:(e,t)=>`Make ${e} fall ${t}%`,fell:(e,t)=>`You made ${e} fall ${t}%, on this page only`},look:{head:"Now look yourself up",sub:"Anyone can look up any address on BNB Chain: no login, no permission, and you never find out who did. Try it with yours.",label:"Your wallet address",placeholder:"Your wallet address, 0x…",go:"Look it up",told:"When you press, a public server (Alchemy’s, or another if it does not answer) gets this address and your IP address. Any other site does the same. This page keeps nothing.",odd:{words:"These look like the secret words of a wallet. Never paste them into a website. Nothing was sent, and the field is empty again.",key:"This is as long as a private key, or as the number of a transaction. Never paste a key into a website. Nothing was sent, and the field is empty again. An address is shorter: 0x and 40 characters.",nothing:"Paste an address first: 0x and 40 characters.",length:e=>`An address has 40 characters after 0x. This one has ${e}.`,name:"This page does not know names. Paste the address itself: 0x and 40 characters.",anomapay:"This is an AnomaPay address. It stands nowhere in the public record, so there is nothing to look up.",else:"This is not an address on BNB Chain. One of those is 0x and 40 characters."},example:{title:"An example",text:e=>`This is made up. ${e} and your own trade stands here.`,link:"Buy 10 PEPE in the chat"},own:{title:"Your practice trades",text:"You just made them in the chat above. With real money, this is what others would find."},found:{facts:(e,t,n)=>[e&&`In use since ${e}.`,t?`It has sent ${t===1?"one transaction":`${t.toLocaleString("en-US")} transactions`}.`:!n&&"Nothing was ever sent from there."].filter(Boolean).join(" "),reading:"What it did before is being read…",present:"The past cannot be read right now, so this is only what lies there today.",program:"This is the address of a program, a smart contract. So this is only what lies there now.",source:e=>`This was read from BNB Chain just now. ${e}`,link:"See all of it on BscScan"},never:{title:"Nothing there yet",text:e=>`${e} has never sent anything on BNB Chain, and none of AnomaPay’s coins lies there. Below is the example again.`},silent:{title:"No answer right now",text:e=>`No public server answers at the moment. The address can be seen by everyone all the same: ${e}. Below is the example again.`,link:"look on BscScan"},pot:{link:"No address at hand? Look up AnomaPay’s own.",title:"AnomaPay’s own address",text:(e,t)=>`The money of everybody who uses AnomaPay on BNB Chain lies at ${e}. This was read just now. ${t}`,whose:["Who owns how much now","Who made which trade"],openNote:"Everyone sees the sum, and every payment in and out.",note:"If you put money in, it lies there too, among all the rest. The public record does not say who owns which part of it."},anyone:"What anyone finds there",nowhere:"What is not written there",ordinary:"With an ordinary trading bot",here:"With AnomaEASY",in:"Money in",trades:"Trades",did:"Trades and payments",holds:"Holds now",result:"Profit or loss",worth:"Worth",into:(e="")=>e?`${e} into AnomaPay`:"Into AnomaPay",gone:e=>`${e} sent`,atLeast:e=>`At least ${e}`,more:e=>`And ${e} more`,andMore:e=>` and ${e} more`,looking:"Looking…",none:"None found",noneOf:e=>`None in the last ${e} transactions`,glance:"None where we looked",ordinaryNote:"Whoever finds this address sees all of it, forever, and can copy each trade as it happens.",hereNote:"They see that money went into AnomaPay. The trades after that do not carry this address.",sameNote:"Had this been done inside AnomaPay, they would see that money went in. The trades after that would not carry this address.",copy:'Copying is automatic by now. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode’s public guide</a> builds a BNB Chain bot that repeats the purchases of any wallet you point it at.'},hide:{head:"How well hidden?<br>The bot tells you.",sub:"If you put money in and trade a minute later, a stranger can guess that it was you. So you wait once, after you put money in, until enough other users have come in between. Not before every trade. The slider shows how long that takes right now.",put:"You put in 100 USDT and trade",later:"later",amounts:["10 USDT","All of it"],waits:["1 minute","10 minutes","1 hour","6 hours","1 day","3 days","1 week"],wait:"How long you wait",amount:"How much you trade",ask:"Could a stranger tell that it was you?",meter:"How well hidden",dots:(e,t)=>e?e===1?"The lime one is you. The other one is a deposit or payment by another user.":`The lime one is you. The others are deposits, payments and trades by other users.${t>1?` Each dot stands for ${t} of them.`:""}`:"Hardly anybody else uses AnomaPay in that time.",find:"Which one is you?",counted:(e,t)=>`Counted on BNB Chain just now: ${e} hidden records from the last 24 hours, ${t} from the last 7 days. On average, one deposit, payment or trade leaves about two.`,older:(e,t)=>`Counted on BNB Chain on December 22, 2026: ${e} hidden records from 24 hours, ${t} from 7 days. On average, one deposit, payment or trade leaves about two.`,rule:"This is the same rule the bot uses. It is a rule of thumb and can be wrong: it counts records, not people."},steps:{head:"From Start to your first trade",sub:"Five taps to a first trade with pretend money. With real money you also write down 24 words and put in USDT.",list:[["Open an account","One tap. Nobody asks for a name or an email. The key that moves money is made on your phone and stays there."],["Put in a little USDT","Send it to your own deposit address. The bot tells you when it is there, and one tap moves it in. The first time you also need about a cent of BNB."],["Order in the chat, approve in the app","Type “buy $10 PEPE”. The app shows what it costs and what others will see. Money moves only when you press “Approve”."],["Check what others see","About a minute later the trade is done. One switch shows your account the way others see it."]],alt:["The first screen of the app, with the button that opens an account","The deposit address as a QR code and as text, with the button that copies it","The approval screen: what others will see, the fee, and the button that moves the money","The account as others see it, covered with black glass. Behind it, in red, looks out what an ordinary bot would show: the address"]},who:{head:"The bot can look.<br>Only your phone can pay.",sub:"The bot’s server keeps view-only keys, so it can see your balance and warn you in time. The key that moves money is created on your phone and never leaves it.",cols:["What you have","What you trade","Who you are","Can spend it"],sees:"What each one sees",rows:[["You","Everything.","All of it","All of it","Only you know","Yes, by approving"],["The bot’s server","What you have and trade, and your Telegram account.","Sees it, to warn you in time","Sees it","Your Telegram account","No"],["Telegram","What the chat says, and your account.","Only what the chat says","Only what the chat says","Your Telegram account","Not from its servers"],["AnomaPay’s servers","Each trade with its amounts, your deposit address and your IP address. No name.","Can add it up from your trades","See it, to hide who did it","No name, but your deposit address and IP address","No"],["Public servers the app asks","Your IP address, and one of them your deposit address, too. Not which trades are yours.","Only what waits at your deposit address","The trade, not whose it is","Your IP address, and one of them your deposit address","No"],["Everyone else","The trades, not whose they are.","#","The trade, not whose it is","#","No"]],prove:"Do not take our word for it",proveSub:'On every change to the code, a test opens an account the way a phone does, takes everything the bot’s server has and tries to pay with it. It cannot. What somebody who breaks in could still do stands <a href="#limits">further down</a>.',proof:{test:"The test",runs:"Every run of it"},cases:{head:"What happens to bots that can pay",list:[["$3 million",'drained from 11 users of <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a>, September 2024'],["$953,000",'drained from 48 wallets of <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> users, October 2026']],end:"If a bot can send your money, so can whoever breaks into it. Both promised to pay it back."}},first:{head:"It speaks first.<br>It never trades alone.",sub:"Nobody can watch a hidden balance from outside, so apps that keep an eye on a wallet are blind here. This bot has a key that only looks. It warns you, and waits for your answer.",fall:(e,t)=>`Make ${e} fall ${t}% in the chat`,chat:"Back to the chat",note:"Three of its real messages on a locked phone, with example numbers. What tells of your coins comes covered. Tap to see it.",now:"Now",yesterday:e=>`Yesterday, ${e}`,shelf:e=>`${e} things to trade`,shelfSub:"All paid in USDT, all inside AnomaPay. Tap one to try it in the chat.",all:e=>`Show all ${e}`,memes:"Memecoins",stocks:"Stock tokens",coins:"Coins and gold"},limits:{head:"What it cannot hide",sub:"Better to hear it here than to find out later.",list:[["The trade itself","What was swapped, how much and when is in the public record. Only your address is missing."],["Money going in and out","Your deposit address and the address you send to are ordinary ones. Everyone can see them, and the amounts."],["A small crowd","AnomaPay on BNB Chain is young. # The smaller the crowd, the easier a guess. That is why the bot counts it for you."],["A large sum","Everyone can see how much lies in AnomaPay in all. Whoever trades a large part of it is easy to find, however long they wait."],["AnomaPay’s own servers","They do the work that hides you. So they see each trade with its amounts, and can add up what you have. They get no name, and no key that moves money."],["The bot’s server","Someone who breaks in could read your balance, but not pay with what is there. They could write to you as the bot and show you a changed app when you open it in Telegram, and that one could take your money."],["Telegram","It could read your orders and the bot’s answers. Its app on your phone also keeps your key, so you trust it the way you trust the phone. The app works without Telegram, too, but then nobody warns you."]],few:e=>`In the last 7 days other users made about ${e} deposits, payments and trades there.`,fewThen:e=>`In the 7 days up to December 22, 2026, other users made about ${e} deposits, payments and trades there.`},ask:{head:"Questions",bot:"Ask the bot in the chat",say:"questions",else:"Ask something else on GitHub",list:[["AnomaPay has an app of its own. What does this bot add?",'You can trade privately in their app, too. Here you also learn whether it worked: before you approve, the bot says how easily a stranger could tell that this trade is yours, and what would hide it better. It watches prices and your hidden balance, and speaks first. An order is one line of chat. Anoma describes its own Telegram bot as <a href="https://anoma.net/blog/anomapay-v1-is-live" rel="noopener" target="_blank">a way to pay your Telegram contacts and to manage what you have</a>.'],["What is AnomaPay?",'<a href="https://anomapay.app/" rel="noopener" target="_blank">A private payment system</a> by Anoma. You put money in from an ordinary address. What you do inside is written to the public record without saying who did it.'],["Did Anoma or Binance make this?","No. AnomaEASY is an independent, open-source project. It uses AnomaPay’s public servers and Anoma’s open-source toolkit."],["What does it cost?","The bot takes nothing. AnomaPay charges a fee for carrying out a trade. It was about 0.03 USDT when we traded for real. The price can also be a little worse than the market’s. The app shows both before you approve."],["How long does a trade take?",'About a minute. That is how long our deposit and our trade with real money took until they stood on the chain. Anoma names <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">13 seconds for a typical transaction</a>. The time goes into hiding who did it, so this is not a tool for being first. You can close the app, and the bot tells you when it is done.'],["Are the stock tokens real shares?","No. Each is a token made to follow the share price, not the share itself."],["What if I lose my phone?","Your 24 words bring everything back on a new one. Without the words nobody can do that: not the bot, and not us."],["What if the bot disappears?","Your money is in AnomaPay, not with the bot. Your 24 words open the same account in any browser, without the bot. Without them it would be out of reach, because inside Telegram only this bot can get at the key on your phone. So the app shows you where to send money only after you have written them down."],["What if AnomaPay stops?",'Then nobody can trade or take money out until it runs again, here or in any other app. In November 2026 AnomaPay <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">froze accounts for a time</a>, to protect the money in them while a fault was being repaired. Put in only what you can wait for.'],["Where does it work?","Wherever AnomaPay serves. It does not serve the United States, for example. Practice works everywhere."],["Should I use a lot of money?","No. This is new and nobody has audited it. With real money we have made one deposit and one trade in the app so far, both very small. Selling and sending money out were only tried against stand-ins for AnomaPay. So start with very little."]]},end:{head:"Let them look.",sub:"The trade is there for everyone. Who made it is not.",unofficial:"Unofficial and open source, not made by Anoma, AnomaPay, Binance or Telegram. It takes no fee itself; AnomaPay does. For adults (18+) and personal use.",entry:"An entry to the BNB Chain Privacy Hackathon, AnomaPay track.",licence:"MIT licence",others:"Open-source licences"}},Gc={title:"AnomaEASY: 거래는 보여도, 누군지는 안 보입니다",about:"거래한 사람을 가려 주는 결제 시스템 AnomaPay 안에서 거래하는 BNB Chain 텔레그램 봇입니다. 공개 기록에는 무엇을 얼마나 언제 거래했는지가 남고, 누가 했는지는 남지 않습니다. 이 페이지에서 가짜 돈으로 진짜 봇을 써 보세요.",otherLang:"English",menu:"메뉴",nav:{seen:"남이 보는 것",hidden:"얼마나 잘 숨었나",limits:"숨겨 주지 못하는 것"},source:"소스 코드",wallet:{have:"이 브라우저에 내 지갑이 있습니다.",open:"지갑 열기"},paper:{ordinary:"보통 봇이었다면",cap:"BNB Chain 공개 기록",anyone:"누구나 봄",time:"시각",paid:"낸 것",got:"받은 것",trader:"거래한 사람",hidden:"가려짐",covered:"가려짐. 누르면 보입니다."},eyes:{view:"보기",mine:"내가 보는 것",others:"남이 보는 것"},key:{mine:"돈은 나만 씁니다",naked:"보통 봇은 다 보입니다",glass:"얼마나 숨었는지 말해 줍니다"},film:{name:"AnomaEASY 소개 영상",close:"닫기",subtitles:{en:"영어",ko:"한국어"}},hero:{one:"거래는 보여도,",two:["","누군지","는 안 보입니다."],sub:'BNB Chain의 밈코인, 주식 토큰, 코인을 사고파는 텔레그램 봇입니다. 지갑 주소는 <a href="https://anomapay.app/" rel="noopener" target="_blank">AnomaPay</a>가 거래에서 지워 줍니다. 그래도 들킬 거래라면, 승인하기 전에 봇이 말해 줍니다.',telegram:"텔레그램에서 열기",app:"앱 열기",film:"영상",length:"2분 19초",bar:{telegram:'<span class="more">텔레그램에서 </span>열기',app:"앱 열기",back:"써 보기"},soon:"텔레그램 봇은 아직 열지 않았습니다.<br>같은 봇이 이 페이지 채팅창에서 돌고 있습니다.",out:"같은 거래입니다. 내 주소만 없습니다.",outYours:"방금 거래하셨습니다. 진짜 돈이었다면 공개 기록에 이렇게 남습니다",outNote:"보통 봇은 여기 가려진 자리에 내 지갑 주소를 적습니다.",found:"남이 무엇을 찾는지 보기",example:"예시",now:"방금",own:"이쪽은 공개 기록에 없습니다",shut:"이쪽은 남에게 보이지 않습니다",real:"진짜 봇 코드가 이 페이지 안에서 돌고 있습니다."},chat:{label:"봇 써 보기",prices:{none:"가짜 돈",live:"진짜 가격, 가짜 돈",made:"예시 가격, 가짜 돈"},madeUp:"지금 가격을 받아 오지 못해서, 이 페이지는 예시 가격을 씁니다.",again:"처음부터",placeholder:"봇에게 보내기",send:"보내기",typing:"봇이 쓰는 중",failed:"여기서 문제가 생겼습니다. 다시 한 번 해 주세요.",first:["페페 10달러 사","내 돈 가져갈 수 있어?","테슬라 25달러 사","비앤비 5% 오르면 알려줘"],guide:{order:"써 보세요. “페페 10달러 사”를 누르세요",approve:"이제 “승인”을 누르세요",need:"먼저 사야 떨어집니다. “승인”을 누르세요",sell:"“전부 판매”를 누르고, 봇이 무엇을 찾는지 읽어 보세요",read:"승인하기 전에 눈 표시가 있는 줄을 읽어 보세요",others:"끝났습니다. 맨 위 “남이 보는 것”을 누르세요",fall:"이제 가격을 떨어뜨려 보세요. 봇이 먼저 말을 겁니다",look:"남이 이 거래에서 무엇을 찾는지 보세요"},traded:["남이 보는 것","잔고"],fallen:["남이 보는 것","매일 9시 비앤비 5달러 사줘","한도"],fall:(e,t)=>`${e} ${t}% 떨어뜨려 보기`,fell:(e,t)=>`${e} 가격을 ${t}% 떨어뜨렸습니다. 이 페이지에서만 그렇습니다`},look:{head:"이제 나를 찾아보세요",sub:"BNB Chain에서는 누구나 아무 주소나 찾아볼 수 있습니다. 로그인도 허락도 필요 없고, 누가 봤는지 나는 알 수 없습니다. 내 주소로 해 보세요.",label:"내 지갑 주소",placeholder:"내 지갑 주소, 0x…",go:"찾아보기",told:"누르면 공개 서버(Alchemy, 답이 없으면 다른 곳)가 이 주소와 내 IP 주소를 받습니다. 다른 사이트도 마찬가지입니다. 이 페이지는 아무것도 저장하지 않습니다.",odd:{words:"지갑의 비밀 단어처럼 보입니다. 어떤 웹사이트에도 붙여 넣지 마세요. 아무 데도 보내지 않았고, 칸은 비웠습니다.",key:"지갑의 비밀 열쇠나 거래 번호와 길이가 같습니다. 열쇠는 어떤 웹사이트에도 붙여 넣지 마세요. 아무 데도 보내지 않았고, 칸은 비웠습니다. 주소는 더 짧습니다. 0x 뒤에 40자입니다.",nothing:"주소를 먼저 붙여 넣어 주세요. 0x 뒤에 40자입니다.",length:e=>`주소는 0x 뒤에 40자입니다. 지금은 ${e}자입니다.`,name:"이 페이지는 이름으로 찾지 못합니다. 주소를 그대로 붙여 넣어 주세요. 0x 뒤에 40자입니다.",anomapay:"AnomaPay 주소입니다. 공개 기록 어디에도 적히지 않으므로 찾을 것이 없습니다.",else:"BNB Chain 주소가 아닙니다. 주소는 0x 뒤에 40자입니다."},example:{title:"예시입니다",text:e=>`지어낸 거래입니다. ${e} 그 거래가 여기에 나옵니다.`,link:"채팅창에서 페페 10달러를 사 보세요"},own:{title:"방금 하신 연습 거래",text:"위 채팅창에서 하신 거래입니다. 진짜 돈이었다면 남이 이렇게 찾아냅니다."},found:{facts:(e,t,n)=>[e&&`${e}부터 쓰였습니다.`,t?`직접 남긴 기록은 ${t.toLocaleString("en-US")}건입니다.`:!n&&"여기서 나간 돈은 없습니다."].filter(Boolean).join(" "),reading:"지난 거래를 읽고 있습니다…",present:"지난 거래는 지금 읽을 수 없습니다. 그래서 오늘 가진 것만 보여 드립니다.",program:"프로그램(스마트 계약)의 주소입니다. 그래서 지금 가진 것만 보여 드립니다.",source:e=>`방금 BNB Chain에서 읽었습니다. ${e}`,link:"BscScan에서 전부 보기"},never:{title:"아직 아무것도 없습니다",text:e=>`${e} 주소는 BNB Chain에서 아무것도 보낸 적이 없고, AnomaPay에 있는 코인도 들어 있지 않습니다. 아래는 다시 예시입니다.`},silent:{title:"지금은 답이 없습니다",text:e=>`공개 서버가 지금 답하지 않습니다. 그래도 이 주소는 누구나 볼 수 있습니다. ${e} 아래는 다시 예시입니다.`,link:"BscScan에서 보기"},pot:{link:"넣을 주소가 없으면 AnomaPay의 주소를 찾아보세요",title:"AnomaPay의 주소",text:(e,t)=>`BNB Chain에서 AnomaPay를 쓰는 모든 사람의 돈이 ${e} 주소에 있습니다. 방금 읽은 내용입니다. ${t}`,whose:["지금 누구 돈이 얼마인지","어느 거래를 누가 했는지"],openNote:"합계는 누구나 봅니다. 돈이 들어오고 나가는 것도 하나하나 보입니다.",note:"내가 넣은 돈도 여기에 다른 돈과 함께 있습니다. 그중 어느 만큼이 누구 것인지는 공개 기록에 적혀 있지 않습니다."},anyone:"누구나 여기서 찾아내는 것",nowhere:"여기에 적혀 있지 않은 것",ordinary:"보통 거래 봇을 썼다면",here:"AnomaEASY를 썼다면",in:"들어온 돈",trades:"거래",did:"거래와 송금",holds:"지금 가진 것",result:"손익",worth:"모두 합쳐",into:e=>e?`AnomaPay에 ${e} 넣음`:"AnomaPay에 넣음",gone:e=>`${e} 보냄`,atLeast:e=>`${e} 이상`,more:e=>`외 ${e}가지`,andMore:e=>` 외 ${e}가지`,looking:"찾는 중…",none:"찾은 것 없음",noneOf:e=>`최근 기록 ${e}건에는 없음`,glance:"찾아본 곳에는 없음",ordinaryNote:"이 주소를 찾은 사람은 전부를 계속 볼 수 있고, 거래할 때마다 따라 할 수 있습니다.",hereNote:"AnomaPay에 돈이 들어간 것까지는 보입니다. 그다음 거래에는 이 주소가 남지 않습니다.",sameNote:"같은 일을 AnomaPay 안에서 했다면, 돈이 들어간 것까지만 보입니다. 그다음 거래에는 이 주소가 남지 않습니다.",copy:'따라 사는 일은 이미 자동입니다. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode의 공개 안내서</a>대로 하면, 정해 둔 지갑이 사는 것을 그대로 따라 사는 BNB Chain 봇이 만들어집니다.'},hide:{head:"얼마나 잘 숨었는지도<br>봇이 말해 줍니다",sub:"돈을 넣고 1분 뒤에 거래하면 내가 했다는 것을 남이 짐작할 수 있습니다. 그래서 돈을 넣은 뒤 한 번, 다른 이용자들이 충분히 끼어들 때까지 기다립니다. 거래할 때마다가 아닙니다. 지금은 얼마나 걸리는지, 기다리는 시간을 바꿔 가며 볼 수 있습니다.",put:"100 USDT를 넣고, 거래는",later:"뒤에",amounts:["10 USDT","전부"],waits:["1분","10분","1시간","6시간","하루","3일","일주일"],wait:"기다리는 시간",amount:"거래하는 금액",ask:"누가 했는지 남이 알 수 있을까요?",meter:"얼마나 잘 숨었나",dots:(e,t)=>e?e===1?"연두색이 나입니다. 다른 하나는 다른 이용자의 입금이나 송금입니다.":`연두색이 나입니다. 나머지는 다른 이용자들의 입금, 송금, 거래입니다.${t>1?` 점 하나가 ${t}건입니다.`:""}`:"그사이 AnomaPay를 쓰는 다른 이용자가 거의 없습니다.",find:"어느 것이 나일까요?",counted:(e,t)=>`방금 BNB Chain에서 센 숫자입니다. 숨은 기록이 최근 24시간에 ${e}개, 최근 7일에 ${t}개 생겼습니다. 입금, 송금, 거래 한 건에 평균 두 개쯤 생깁니다.`,older:(e,t)=>`2026년 12월 22일에 BNB Chain에서 센 숫자입니다. 숨은 기록이 24시간에 ${e}개, 7일에 ${t}개 생겼습니다. 입금, 송금, 거래 한 건에 평균 두 개쯤 생깁니다.`,rule:"봇도 같은 규칙을 씁니다. 사람 수가 아니라 기록 수를 센 어림짐작이라 틀릴 수 있습니다."},steps:{head:"시작부터 첫 거래까지",sub:"가짜 돈이면 다섯 번 눌러 첫 거래를 합니다. 진짜 돈이면 24개 단어를 적어 두고 USDT를 넣는 일이 더 있습니다.",list:[["계좌를 엽니다","한 번 누르면 됩니다. 이름도 이메일도 묻지 않습니다. 돈을 움직이는 열쇠는 내 폰에서 만들어지고 거기에만 있습니다."],["USDT를 조금 넣습니다","내 입금 주소로 보냅니다. 도착하면 봇이 알려 주고, 한 번 누르면 비공개 계좌로 옮겨집니다. 처음 한 번은 BNB도 1센트어치쯤 필요합니다."],["채팅에서 주문하고 앱에서 승인합니다","“페페 10달러 사”라고 보냅니다. 드는 돈과 남에게 보일 것이 앱에 나옵니다. 돈은 “승인”을 눌러야 움직입니다."],["남이 보는 것을 확인합니다","1분쯤 뒤 거래가 끝납니다. 스위치를 누르면 내 계좌가 남에게 보이는 모습 그대로 나옵니다."]],alt:["계좌 만들기 버튼이 있는 앱의 첫 화면","QR 코드와 글자로 나온 입금 주소. 그 아래에 복사 버튼","승인 화면. 남에게 보일 것, 수수료, 돈을 움직이는 버튼","검은 유리로 가려진, 남에게 보이는 내 계좌. 그 뒤로 보통 봇이었다면 보였을 주소가 빨갛게 나와 있음"]},who:{head:"봇은 볼 수만 있습니다.<br>돈은 내 폰만 움직입니다.",sub:"봇 서버에는 보기 전용 열쇠가 있습니다. 그래서 잔고를 보고 제때 알려 줄 수 있습니다. 돈을 움직이는 열쇠는 내 폰에서 만들어지고 밖으로 나가지 않습니다.",cols:["가진 것","거래 내용","내가 누구인지","돈을 쓸 수 있나"],sees:"무엇을 보나",rows:[["나","전부 봅니다.","전부","전부","나만 압니다","예, 승인하면"],["봇 서버","잔고와 거래, 내 텔레그램 계정을 봅니다.","제때 알리려고 봅니다","봅니다","내 텔레그램 계정","아니요"],["텔레그램","채팅에 나온 것과 내 계정을 봅니다.","채팅에 나온 만큼만","채팅에 나온 만큼만","내 텔레그램 계정","서버에서는 못 씁니다"],["AnomaPay 서버","거래와 금액, 입금 주소, IP 주소를 봅니다. 이름은 모릅니다.","거래를 더하면 알 수 있습니다","누가 했는지 가리느라 봅니다","이름은 모르고, 입금 주소와 IP 주소는 압니다","아니요"],["앱이 물어보는 공개 서버","IP 주소를 보고, 그중 한 곳은 입금 주소도 봅니다. 어느 거래가 내 것인지는 모릅니다.","입금 주소에 와 있는 돈만","거래만, 누구 것인지는 모름","IP 주소, 그중 한 곳은 입금 주소도","아니요"],["그 밖의 모두","거래만 봅니다. 누가 했는지는 모릅니다.","#","거래만, 누구 것인지는 모름","#","아니요"]],prove:"말로만 믿지 마세요",proveSub:'코드를 바꿀 때마다 시험이 하나 돕니다. 폰이 하는 그대로 계좌를 열고, 봇 서버에 있는 것을 전부 꺼내 그것으로 돈을 보내 봅니다. 보낼 수 없습니다. 그래도 침입한 사람이 할 수 있는 일은 <a href="#limits">아래</a>에 적었습니다.',proof:{test:"시험 코드",runs:"지금까지의 실행 기록"},cases:{head:"돈을 보낼 수 있는 봇에 생긴 일",list:[["300만 달러",'2024년 9월, <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a> 이용자 11명에게서 빠져나감'],["95만 3천 달러",'2026년 10월, <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> 이용자의 지갑 48개에서 빠져나감']],end:"봇이 내 돈을 보낼 수 있으면, 그 봇을 해킹한 사람도 보낼 수 있습니다. 두 곳 모두 돌려주겠다고 했습니다."}},first:{head:"먼저 말을 걸지만,<br>혼자 거래하지는 않습니다",sub:"비공개 계좌는 밖에서 볼 수 없습니다. 그래서 지갑을 지켜보다 알려 주는 앱도 여기서는 소용이 없습니다. 이 봇은 보기 전용 열쇠로 지켜보다가 알려 주고, 대답을 기다립니다.",fall:(e,t)=>`채팅창에서 ${e} ${t}% 떨어뜨려 보기`,chat:"채팅창으로 돌아가기",note:"봇이 실제로 보내는 메시지 세 개를 잠긴 폰에 띄운 모습입니다. 숫자는 예시입니다. 내 코인에 대한 내용은 가려져서 오고, 누르면 보입니다.",now:"지금",yesterday:e=>`어제 ${e}`,shelf:e=>`거래할 수 있는 것 ${e}가지`,shelfSub:"모두 AnomaPay 안에서 USDT로 사고팝니다. 누르면 채팅창에서 바로 해 볼 수 있습니다.",all:e=>`${e}가지 전부 보기`,memes:"밈코인",stocks:"주식 토큰",coins:"코인과 금"},limits:{head:"숨겨 주지 못하는 것",sub:"나중에 알게 되는 것보다 여기서 듣는 편이 낫습니다.",list:[["거래 자체","무엇을 얼마나 언제 바꿨는지는 공개 기록에 남습니다. 빠지는 것은 내 주소뿐입니다."],["들어오고 나가는 돈","입금 주소와 돈을 보내는 주소는 보통 주소입니다. 주소도 금액도 누구나 볼 수 있습니다."],["아직 적은 사람 수","BNB Chain의 AnomaPay는 나온 지 얼마 안 됐습니다. # 적을수록 짐작하기 쉽습니다. 그래서 봇이 대신 세어 줍니다."],["큰 금액","AnomaPay에 모두 얼마가 들어 있는지는 누구나 볼 수 있습니다. 그 가운데 큰 몫을 거래하면, 아무리 기다려도 눈에 띕니다."],["AnomaPay 서버","나를 가려 주는 일을 하는 곳입니다. 그래서 거래를 금액까지 하나하나 보고, 가진 돈도 더해 볼 수 있습니다. 이름과 돈을 움직이는 열쇠는 받지 않습니다."],["봇 서버","누가 침입하면 잔고를 읽을 수는 있어도, 거기 있는 것으로 돈을 보낼 수는 없습니다. 하지만 봇 이름으로 메시지를 보내고, 텔레그램에서 앱을 열 때 가짜 앱을 보여 줄 수 있습니다. 그 앱은 돈을 가져갈 수 있습니다."],["텔레그램","내 주문과 봇의 대답을 볼 수 있습니다. 내 열쇠도 폰의 텔레그램 앱이 보관하니, 폰을 믿는 만큼 그 앱도 믿는 셈입니다. 앱은 텔레그램 없이도 되지만, 그러면 제때 알려 주는 봇도 없습니다."]],few:e=>`최근 7일 동안 다른 이용자들의 입금, 송금, 거래는 ${e}건쯤이었습니다.`,fewThen:e=>`2026년 12월 22일까지 7일 동안 다른 이용자들의 입금, 송금, 거래는 ${e}건쯤이었습니다.`},ask:{head:"자주 묻는 것",bot:"채팅에서 봇에게 물어보기",say:"질문",else:"다른 질문은 GitHub에 남겨 주세요",list:[["AnomaPay에도 앱이 있는데, 이 봇은 무엇이 다른가요?",'거래한 사람을 가리는 것은 AnomaPay 앱에서도 됩니다. 이 봇은 정말로 가려졌는지까지 말해 줍니다. 승인하기 전에, 누가 했는지 남이 얼마나 쉽게 알 수 있는지와 어떻게 하면 더 잘 숨는지 알려 줍니다. 가격과 비공개 계좌의 잔고를 지켜보다가 먼저 말을 겁니다. 주문은 채팅 한 줄이면 됩니다. Anoma는 자기네 텔레그램 봇을 <a href="https://anoma.net/blog/anomapay-v1-is-live" rel="noopener" target="_blank">텔레그램 연락처와 돈을 주고받고 자산을 관리하는 봇</a>으로 소개합니다.'],["AnomaPay가 무엇인가요?",'Anoma가 만든, <a href="https://anomapay.app/" rel="noopener" target="_blank">거래한 사람을 가려 주는 결제 시스템</a>입니다. 보통 주소에서 돈을 넣습니다. 그 안에서 한 일은 공개 기록에 남지만, 누가 했는지는 적히지 않습니다.'],["Anoma나 Binance가 만든 것인가요?","아닙니다. AnomaEASY는 비공식 오픈소스 프로젝트입니다. AnomaPay의 공개 서버와 Anoma의 오픈소스 도구를 씁니다."],["비용은 얼마인가요?","봇은 아무것도 받지 않습니다. 거래를 처리하는 수수료를 AnomaPay가 받습니다. 진짜 돈으로 거래해 봤을 때 0.03 USDT쯤이었습니다. 가격이 시장보다 조금 나쁠 수도 있습니다. 둘 다 승인하기 전에 앱에 나옵니다."],["거래는 얼마나 걸리나요?",'1분쯤 걸립니다. 진짜 돈으로 입금하고 거래했을 때 체인에 올라가기까지 그만큼 걸렸습니다. Anoma는 <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">보통 13초</a>라고 소개합니다. 누가 했는지 가리는 데 드는 시간입니다. 그래서 남보다 먼저 사는 용도로는 맞지 않습니다. 앱을 닫아도 되고, 끝나면 봇이 알려 줍니다.'],["주식 토큰은 진짜 주식인가요?","아닙니다. 주가를 따라가도록 만든 토큰이지, 주식 그 자체는 아닙니다."],["폰을 잃어버리면요?","24개 단어가 있으면 새 폰에서 전부 되찾습니다. 단어가 없으면 봇도, 만든 사람도 되찾아 줄 수 없습니다."],["봇이 사라지면요?","돈은 봇이 아니라 AnomaPay 안에 있습니다. 24개 단어가 있으면 봇 없이도 아무 브라우저에서나 같은 계좌를 엽니다. 단어가 없으면 돈을 꺼낼 수 없습니다. 텔레그램 안에서는 이 봇만 폰에 있는 열쇠를 꺼낼 수 있기 때문입니다. 그래서 앱은 단어를 적어 둔 다음에야 입금 주소를 보여 줍니다."],["AnomaPay가 멈추면요?",'다시 돌 때까지는 이 앱에서도 다른 앱에서도 거래하거나 돈을 뺄 수 없습니다. 2026년 11월에는 고장을 고치는 동안 돈을 지키려고 <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">한동안 계좌를 멈춘 일</a>이 있었습니다. 기다릴 수 있는 돈만 넣으세요.'],["어디서 쓸 수 있나요?","AnomaPay가 서비스하는 곳에서 됩니다. 예를 들어 미국에서는 안 됩니다. 연습은 어디서나 됩니다."],["큰돈을 넣어도 되나요?","아니요. 새로 만든 것이고 보안 감사를 받지 않았습니다. 진짜 돈으로는 지금까지 앱에서 한 번 입금하고 한 번 거래해 봤고, 둘 다 아주 적은 돈이었습니다. 판매와 송금은 AnomaPay를 흉내 낸 서버로만 해 봤습니다. 그러니 아주 적은 돈으로 시작하세요."]]},end:{head:"볼 테면 보라고 하세요.",sub:"거래는 누구에게나 보입니다. 누군지는 안 보입니다.",unofficial:"비공식 오픈소스입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 봇이 받는 수수료는 없고, AnomaPay 수수료는 따로 있습니다. 만 18세 이상이 개인 용도로만 쓸 수 있습니다.",entry:"BNB Chain Privacy Hackathon, AnomaPay 트랙 출품작입니다.",licence:"MIT 라이선스",others:"오픈소스 라이선스"}},ce={en:Kc,ko:Gc},Lt=(e,t)=>{const n=Je(e.symbol,t);return dt(e.symbol)?`${n.name} (${n.short})`:`${e.symbol===J?Ge(e.amount):Qe(e.amount)} ${Te(n)}`},Zt=(e,t)=>{const n=o=>o.length>18?o:o.replaceAll(" "," ");return e.slice(0,3).map(o=>n(Lt(o,t))).join(" + ")+(e.length>3?ce[t].look.andMore(e.length-3):"")},Ta=(e,t)=>{const n=e.split(" ");return`${[...n.slice(0,-1),""].join(" ")}<span class="whole">${n.at(-1)}${Ne(t,15,2.6)}</span>`},Pa=e=>`<span class="whole">${qt(e)}</span>`,go=(e,t)=>`<a href="https://bscscan.com/address/${e}" rel="noopener noreferrer" target="_blank">${Ta(t,"out")}</a>`;function Yt(e){const t=ce[e].look,n=`0.0621 ${Te(Je("TSLAB",e))}`;return{title:t.example.title,text:t.example.text(`<button type="button" class="linky" id="tryit">${Ta(t.example.link,"up")}</button>`),heads:[t.ordinary,t.here],rows:[{label:t.holds,lines:["742,500 PEPE",n,"72 USDT"].map(o=>({text:o}))},{label:t.result,lines:[{text:"+4.2%"}],sum:!0},{label:t.in,lines:[{text:"100 USDT"}],left:t.into("100 USDT")},{label:t.trades,lines:[{at:"18:42",text:"3 USDT → 742,500 PEPE"},{at:"09:15",text:`25 USDT → ${n}`}]}],notes:[`<p>${t.ordinaryNote}</p><p class="small">${t.copy}</p>`,`<p>${t.hereNote}</p>`]}}const At=4;function Qc(e,t){const n=ce[e].look,o=t.trades.length>At?[{text:n.more(t.trades.length-At)}]:[];return{...Yt(e),title:n.own.title,text:n.own.text,rows:[{label:n.holds,lines:t.holds.filter(s=>s.amount>0).map(s=>({text:Lt(s,e)}))},{label:n.result,lines:[{text:t.change}],sum:!0},{label:n.in,lines:[{text:`${Ge(t.came)} USDT`}],left:n.into(`${Ge(t.came)} USDT`)},{label:n.trades,lines:[...t.trades.slice(0,At).map(s=>({at:s.at,text:`${Lt(s.paid,e)} → ${Lt(s.got,e)}`})),...o]}]}}const Vc=()=>Intl.DateTimeFormat().resolvedOptions().timeZone,Xc=(e,t)=>Date.now()-e<300*864e5?Zn(e,Vc(),t):_t(t,{year:"numeric",month:"short",day:"numeric"}).format(e);function Ma(e,t,n,o){const s=d=>(d.symbol===J&&Object.keys(t).length?1:t[d.symbol]??0)*d.amount,a=[...e.holds].sort((d,c)=>s(c)-s(d)),r=a.reduce((d,c)=>d+s(c),0),i=a.slice(0,At).map(d=>({text:Lt(d,o)}));return a.length>At&&i.push({text:n.more(a.length-At)}),[{label:n.holds,lines:i.length?i:[{text:n.none}]},...r>=.01?[{label:n.worth,lines:[{text:n.atLeast(mt.dollars(r))}],sum:!0}]:[]]}function os(e,t,n,o,s=!1){const a=ce[e].look,{past:r,sent:i}=n;if(i===0&&!n.holds.length)return Na(e,a.never.title,a.never.text(Pa(t)));const d=r?.since===void 0?void 0:_t(e,{year:"numeric",month:"long"}).format(r.since),c=r?a.found.facts(d,i,r.did.length>0):s?a.found.reading:i===void 0?a.found.program:a.found.present,u=(v,C,L)=>v?v.length?v.map(F=>({at:Xc(F.at,e),text:C(F)})):[{text:L}]:[{text:a.looking}];return{title:qt(t),text:`<span class="facts">${c}</span>${a.found.source(go(t,a.found.link))}`,heads:[a.anyone,a.here],rows:[...Ma(n,o,a,e),...r||s?[{label:a.in,lines:u(r?.came,v=>Zt(v.got,e),r?.glance?a.glance:a.none),left:a.into()},{label:a.did,lines:u(r?.did,v=>v.got.length?`${Zt(v.paid,e)} → ${Zt(v.got,e)}`:a.gone(Zt(v.paid,e)),r?.didOf?a.noneOf(r.didOf):a.none)}]:[]],notes:[`<p>${a.ordinaryNote}</p><p class="small">${a.copy}</p>`,`<p>${a.sameNote}</p>`]}}function Zc(e,t,n,o){const s=ce[e].look;return{title:s.pot.title,text:s.pot.text(Pa(t),go(t,s.found.link)),heads:[s.anyone,s.nowhere],rows:Ma(n,o,s,e),instead:s.pot.whose,notes:[`<p>${s.pot.openNote}</p>`,`<p>${s.pot.note}</p>`]}}const Na=(e,t,n)=>({...Yt(e),title:t,text:n}),Jc=(e,t)=>Na(e,ce[e].look.silent.title,ce[e].look.silent.text(go(t,ce[e].look.silent.link)));function Ba(e,t){const n=r=>$n(ce[e].paper.hidden,r),o=({lines:r,sum:i})=>r.map(d=>`<span class="open${i?" sum":""}">${d.at?`<small>${K(d.at)}</small> `:""}${K(d.text)}</span>`).join(""),s=r=>n(Math.min(15,Math.max(4,...r.map(i=>Math.round((i.text.length+(i.at?.length??0)*.8)*.56))))),a=(r,i,d,c)=>`<div class="answer ${r}"><h3>${i}</h3><div class="paper${r==="naked"?" naked":""}">${d.join("")}</div><div class="notes-of">${c}</div></div>`;return Me(a("naked",t.heads[0],t.rows.map(r=>lt(r.label,o(r))),t.notes[0])+a("hidden",t.heads[1],t.instead?.map(r=>lt(r,n(8)))??t.rows.map(r=>lt(r.label,r.left?`<span>${K(r.left)}</span>`:s(r.lines))),t.notes[1]))}const Ia=e=>Me(`<h3>${e.title}</h3><p>${e.text}</p>`),ed=e=>{const t=ce[e].look,n=Yt(e);return`
<section class="look night" id="seen">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <form class="find" id="find" role="search" autocomplete="off">
      <label class="field">${Ne("search",26)}<input id="address" type="search" maxlength="600" enterkeyhint="search" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${t.placeholder}" aria-label="${t.label}" aria-describedby="oops told"></label>
      <button class="pill" id="go">${t.go}</button>
    </form>
    <p class="oops" id="oops" role="alert"></p>
    <div class="under small"><p id="told">${t.told}</p><button type="button" class="linky" id="pot">${t.pot.link}</button></div>
    <div class="whose" id="whose">${Ia(n)}</div>
    <div class="answers" id="answers">${Ba(e,n)}</div>
  </div>
</section>`},Ze=ws(ys),pt=(e,t)=>Je(e,t,Ze.tokens.find(n=>n.symbol===e)),Ea=(e,t)=>`<div class="seg eyes" id="${t}" role="group" aria-label="${ce[e].eyes.view}" data-at="0">${[ce[e].eyes.mine,ce[e].eyes.others].map((n,o)=>`<button type="button" data-at="${o}" aria-pressed="${o===0}">${n}</button>`).join("")}</div>`,Oa=(e,t)=>{const n=ce[e].hero,o=`<a class="pill${t.on?" soft":""}" href="./app/">${n.app}</a>`;return`${t.on?`<a class="pill" href="${K(t.link)}">${n.telegram}</a>`:""}${o}<a class="pill soft film" href="${nn}AnomaEASY.mp4">${Ne("play",18)}${n.film}<small>${n.length}</small></a>`},nn="./film/",td=e=>{const t=ce[e].film,n=o=>`<track kind="captions" srclang="${o}" label="${t.subtitles[o]}" src="${nn}${o}.vtt"${o===e?" default":""}>`;return`<button type="button" class="round" aria-label="${t.close}">${Ne("x",22)}</button><video controls playsinline poster="${nn}poster.webp" src="${nn}AnomaEASY.mp4">${n("en")}${n("ko")}</video>`},no={time:"18:42:07",paid:"3 USDT",got:"742,500 PEPE"},fn=(e,t)=>{const n=ce[e].paper,o=[lt(n.time,`${K(t.time)}<small>${K(t.note)}</small>`),lt(n.paid,K(t.paid)),lt(n.got,K(t.got))].join(""),s=(a,r,i="")=>`<div class="paper${i}"><div class="same"${i&&' aria-hidden="true"'}><div class="cap"><span>${n.cap}</span><span>${n.anyone}</span></div>${o}</div><div class="apart"><span><span>${n.trader}</span><span>${a}</span></span>${r}</div></div>`;return Me(`<div class="twice draw" data-at="0">${s("",$n(n.hidden))}${s(n.ordinary,`<span class="open">${qt(vr)}</span>`," naked")}</div>`)},nd=(e,t)=>{const n=ce[e];return`
<header class="bar-top" id="bar">
  <a class="name" href="#page">${lo(32)}<b>AnomaEASY</b></a>
  <nav id="links" popover>${["seen","hidden","limits"].map(o=>`<a href="#${o}">${n.nav[o]}</a>`).join("")}<a href="${rt}">${n.source}</a></nav>
  <button type="button" class="pill soft later" id="back">${n.hero.bar.back}${Ne("up",17,2.6)}</button>
  <a class="pill later" href="${t.on?K(t.link):"./app/"}"><span>${t.on?n.hero.bar.telegram:n.hero.bar.app}</span></a>
  <button type="button" class="lang" id="lang" lang="${e==="ko"?"en":"ko"}">${n.otherLang}</button>
  <button type="button" class="round" id="menu" popovertarget="links" aria-label="${n.menu}">${Ne("menu",24)}</button>
</header>`},od=(e,t)=>{const n=ce[e],[o,s,a]=n.hero.two,r=pt("PEPE",e).emoji;return`
<div class="hero">
  <div class="sides">
  <div class="out">
    <div class="say-it">
      <h1>${n.hero.one}<br>${o}<span class="mine secret">${s}</span>${a}</h1>
      <div class="sametrade">${fn(e,{...no,note:n.hero.example})}<p class="told"><b>${n.hero.out}</b></p></div>
      <p class="lead">${n.hero.sub}</p>
      <div class="ways">${Oa(e,t)}</div>
      ${t.on?"":`<p class="small sub note">${n.hero.soon}</p>`}
    </div>
    <div class="slot">
      <p class="told"><b id="outcap">${n.hero.out}</b><small class="small sub" id="outnote"></small></p>
      <div class="slips" id="slips">${fn(e,{...no,note:n.hero.example})}</div>
    </div>
  </div>
  <div class="in" id="in">
    <div class="wall" aria-hidden="true">${sn(r)}</div>
    <div class="coins" aria-hidden="true">${["TSLAB","WBNB"].map(i=>sn(pt(i,e).emoji)).join("")}</div>
    <div class="in-top"><p class="own" id="own">${n.hero.own}</p>${Ea(e,"eyes")}</div>
    <section class="chat" id="try" aria-label="${n.chat.label}">
      <div class="chat-top">${lo(38)}<span><b>AnomaEASY</b><small id="prices">${n.chat.prices.none}</small></span><button type="button" class="round" id="again" aria-label="${n.chat.again}" title="${n.chat.again}">${Ne("again",20)}</button></div>
      <div class="log" id="log" role="log" aria-live="off"><noscript><p class="m bot">The bot in this window needs JavaScript. Everything else on this page can be read without it.</p><p class="m bot" lang="ko">이 채팅창은 자바스크립트를 켜야 움직입니다.</p></noscript></div>
      <p class="guide" id="guide" aria-live="off"></p>
      <div class="chips" id="chips"></div>
      <form id="ask" autocomplete="off"><input id="line" type="text" maxlength="200" enterkeyhint="send" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${n.chat.placeholder}" aria-label="${n.chat.placeholder}"><button aria-label="${n.chat.send}">${Ne("up",20,2.4)}</button></form>
    </section>
    <p class="small real">${n.hero.real}</p>
  </div>
  </div>
</div>
<ul class="key">${[["mine","who"],["naked","seen"],["glass","hidden"]].map(([i,d])=>`<li><a class="${i}" href="#${d}">${n.key[i]}${Ne("down",18,2.6)}</a></li>`).join("")}</ul>`},Tn=[1,10,60,360,1440,4320,10080],Ca=100,La=[10,Ca-wo],$o={day:18,week:280,within:[0,0,0,5,18,159,280]},sd=(e,t)=>{if(!t)return $o.within[e];const n=t.at(-1).at;return _s(t,n-Tn[e]*6e4,n,[])},ad=[["0","#7de2ff"],[".24","#c4fc50"],[".42","#ffb06a"],[".56","#3a3a40"],[".76","#c58bff"],["1","#59c8ff"]].map(([e,t])=>`<stop offset="${e}" stop-color="${t}"/>`).join("");function rd(e,t,n){const o=Math.ceil(e/t)+1,s=Math.min(19,92/Math.sqrt(o)),a=Math.floor(o*.42),r=Array.from({length:o},(d,c)=>{const u=s*Math.sqrt(c+.5)-(o===1?s*.7:0),v=c*2.399963;return`<circle cx="${(u*Math.cos(v)).toFixed(1)}" cy="${(u*Math.sin(v)).toFixed(1)}" r="${(s*.6).toFixed(2)}"${c===a?' class="you"':""}/>`}),i=[36,67,98].map(d=>`<circle r="${d}"/>`).join("");return`<svg viewBox="-100 -100 200 200" role="img" aria-label="${K(n)}"><linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">${ad}</linearGradient><g class="rings">${i}</g><g class="all" stroke="url(#rim)" stroke-width="${(s*.075).toFixed(2)}">${r.join("")}</g></svg>`}function ko(e,t,n,o){const s=ce[e].hide,a=o?ho(o):$o,r=sd(t,o),i={kind:"in",at:0,got:{symbol:J,amount:Ca}},d={kind:"trade",at:Tn[t]*6e4,paid:{symbol:J,amount:La[n]}},c={about:"trade",unsure:[],...Gs([i,d],d,()=>r)},u=An[e].eye,v=Q=>Q.toLocaleString("en-US"),C=po(r??0),L=Math.max(1,Math.ceil(C/900)),F=s.dots(C,L);return{level:c.level,say:Me(`<p class="level" data-level="${c.level}">${u.level[c.level]}</p><p>${u.why(c)}</p>`),dots:Me(F),crowd:rd(C,L,F),counted:Me((o?s.counted:s.older)(v(a.day),v(a.week))),waited:Me(s.waits[t])}}const oo=(e,t="div")=>[...new Set(e)].map(n=>`<${t}>${n}</${t}>`).join("");function Da(e,t){const n=Tn.flatMap((o,s)=>La.map((a,r)=>ko(e,s,r,t)));return{verdict:oo(n.map(o=>o.say)),dots:oo(n.map(o=>o.dots))}}const ss=(e,t,n)=>`<div class="place"><div id="${e}">${t}</div><div class="room" id="${e}-room" aria-hidden="true">${n}</div></div>`,yn=4,id=e=>{const t=ce[e].hide,n=ko(e,yn,0),o=Da(e);return`
<section class="hide" id="hidden">
  <div class="wrap split">
    <div class="ask-it">
      <h2>${t.head}</h2>
      <p class="lead">${t.sub}</p>
      <div class="panel">
        <label for="wait" class="place"><span>${t.put} <b id="waited">${n.waited}</b> ${t.later}</span><span class="room" aria-hidden="true">${oo(t.waits.map(s=>`${t.put} <b>${s}</b> ${t.later}`),"span")}</span></label>
        <input type="range" id="wait" min="0" max="${Tn.length-1}" step="1" value="${yn}" aria-label="${t.wait}" aria-valuetext="${n.waited}">
        <div class="ends small sub"><span>${t.waits[0]}</span><span>${t.waits.at(-1)}</span></div>
        <div class="line-of"><span class="sub">${t.amount}</span><div class="seg" id="size" role="group" aria-label="${t.amount}" data-at="0">${t.amounts.map((s,a)=>`<button type="button" data-at="${a}" aria-pressed="${a===0}">${s}</button>`).join("")}</div></div>
        <div class="verdict"><p class="sub">${t.ask}</p>${ss("verdict",n.say,o.verdict)}<div class="how-well" aria-hidden="true"><small class="sub">${t.meter}</small><div class="meter" id="meter" data-level="${n.level}"><i></i><i></i><i></i></div></div></div>
      </div>
      <p class="small sub">${t.rule}</p>
    </div>
    <div class="crowd-side">
      ${Ea(e,"crowdeyes")}
      <div class="crowd-dots" id="crowd">${n.crowd}</div>
      <div class="place tells"><p class="which">${t.find}</p><div class="sub">${ss("dots",n.dots,o.dots)}</div></div>
      <p class="small sub num" id="counted">${n.counted}</p>
    </div>
  </div>
</section>`},cd=["open","deposit","approve","others"],as={width:340,height:362},dd=e=>{const t=ce[e].steps,n=(o,s)=>`<picture><source srcset="./shots/${e}-${o}-dark.webp" media="(prefers-color-scheme: dark)"><img src="./shots/${e}-${o}.webp" width="${as.width}" height="${as.height}" loading="lazy" decoding="async" alt="${K(s)}"></picture>`;return`
<section class="steps" id="how">
  <div class="wrap"><div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div></div>
  <ol class="pieces wrap">${t.list.map(([o,s],a)=>`<li><div><h3><i>${a+1}</i>${o}</h3><p>${s}</p></div>${n(cd[a],t.alt[a])}</li>`).join("")}</ol>
</section>`},ld=e=>{const t=ce[e].who,n=$n(ce[e].paper.hidden,7),o=a=>a==="#"?n:a,s=(a,r)=>`<a href="${rt}/${a}" rel="noopener" target="_blank">${r}${Ne("out",15,2.6)}</a>`;return`
<section class="who" id="who">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <table><thead><tr><td><small>${t.sees}</small></td>${t.cols.map(a=>`<th scope="col">${a}</th>`).join("")}</tr></thead>
    <tbody>${t.rows.map(([a,r,...i],d)=>`<tr><th scope="row">${a}<small>${r}</small><small class="spend">${t.cols[3]}: <b>${i[3]}</b></small></th>${i.map((c,u)=>`<td>${d===0&&u===3?`<b class="mine">${c}</b>`:o(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <div class="cards">
      <div class="proof"><h3>${t.prove}</h3><p>${t.proveSub}</p><p>${s("blob/HEAD/scripts/prove-server.ts",t.proof.test)}${s("actions/workflows/checks.yml",t.proof.runs)}</p></div>
      <div class="cases"><h3>${t.cases.head}</h3><dl>${t.cases.list.map(([a,r])=>`<div><dt>${a}</dt><dd>${r}</dd></div>`).join("")}</dl><p>${t.cases.end}</p></div>
    </div>
  </div>
</section>`},Ua={symbol:"PEPE",pct:Js.stopLossPct+2},ja=(e,t)=>{const n=ce[e].first;return Me(t?n.fall(K(Te(pt(t.symbol,e))),t.pct):n.chat)+Ne("up",18,2.6)},ud=e=>{const t=ce[e].first,n=An[e],o=[[t.now,n.stop(pt("PEPE",e),-11.4,10,8.86,10)],[t.yesterday("14:26"),n.alertHit(pt("TSLAB",e),440,440.6,4.6)],[t.yesterday("09:14"),n.planDue(pt("WBNB",e),5,n.when({every:"day",hour:9,minute:0}),871.2)]],s=a=>a.split(/\n\n+/).slice(0,2).join(`
`);return`<div class="phone"><div>
      <p class="clock">${Ne("lock",20,2.4)}<time>03:12</time></p>
      <ul class="notes">${o.map(([a,r])=>`<li><span class="who-says">${lo(20)}AnomaEASY<time>${a}</time></span><p>${xa(s(r),ce[e].paper)}</p></li>`).join("")}</ul>
    </div></div>`},hd=e=>{const t=ce[e].first,n=r=>`<div>${r.map(i=>`<button type="button" data-coin="${K(i.symbol)}">${sn(i.emoji)}<span>${K(Te(i))}</span></button>`).join("")}</div>`,s=[["meme",t.memes],["stock",t.stocks],["coin",t.coins]].map(([r,i])=>({title:i,coins:Hn(Ze,r,e)})),a=s.reduce((r,i)=>r+i.coins.length,0);return`
<section class="first">
  <div class="wrap split">
    <div class="says"><h2>${t.head}</h2><p class="lead">${t.sub}</p><button type="button" class="pill" id="fall">${ja(e,Ua)}</button><p class="small">${t.note}</p></div>
    ${ud(e)}
  </div>
  <div class="wrap shelf">
    <div class="two"><h3>${t.shelf(a)}</h3><p>${t.shelfSub}</p></div>
    <div class="row few">${n(wa.map(r=>pt(r,e)))}</div>
    <details><summary>${t.all(a)}${Ne("dn",20,2.6)}</summary>${s.map(r=>`<div class="row"><h4>${r.title}</h4>${n(r.coins)}</div>`).join("")}</details>
  </div>
</section>`},Wa=(e,t)=>{const n=ce[e].limits;return Me((t?n.few:n.fewThen)(po((t?ho(t):$o).week).toLocaleString("en-US")))},pd=e=>{const t=ce[e].limits;return`
<section class="limits" id="limits">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <dl>${t.list.map(([n,o])=>`<div><dt>${n}</dt><dd>${o.replace("#",`<span id="few">${Wa(e)}</span>`)}</dd></div>`).join("")}</dl>
  </div>
</section>`},md=e=>{const t=ce[e].ask;return`
<section class="questions">
  <div class="wrap split">
    <div><h2>${t.head}</h2>${sn("?")}</div>
    <div>${t.list.map(([n,o],s)=>`<details${s?"":" open"}><summary>${n}${Ne("plus",22)}</summary><p>${o}</p></details>`).join("")}<button type="button" class="else" id="askbot">${t.bot}${Ne("up",20)}</button><a class="else" href="${rt}/issues" rel="noopener" target="_blank">${t.else}${Ne("out",20)}</a></div>
  </div>
</section>`},bd=(e,t)=>{const n=ce[e];return`
<footer class="end night">
  <div class="wrap">
    <h2>${n.end.head}</h2>
    <div class="last"><div><p class="lead">${n.end.sub}</p><div class="ways">${Oa(e,t)}</div></div>${fn(e,{...no,note:""})}</div>
    <div class="fine small"><p>${n.end.unofficial} ${n.end.entry}</p><p><a href="${rt}">${n.source}</a><a href="${rt}/blob/HEAD/LICENSE">${n.end.licence}</a><a href="./licences.txt">${n.end.others}</a></p></div>
  </div>
</footer>`},fd=(e,t)=>Me(`<a class="strip gone" id="have" href="./app/"><span>${ce[e].wallet.have}</span><b>${ce[e].wallet.open}${Ne("chev",16,2.4)}</b></a>`+nd(e,t)+`<main>${od(e,t)}${ed(e)}${id(e)}${hd(e)}${ld(e)}${pd(e)}${dd(e)}${md(e)}</main>`+bd(e,t)),on=new Wc(Ze),je=1,Un=e=>`<span class="t">${Me(K(e))}</span>`,Fa=matchMedia("(prefers-reduced-motion: reduce)");class yd{made=new Rc;last=new Map;example=new Set;pushed=new Map;reached=!1;get kind(){return this.example.size?"made":this.reached||this.last.size?"live":"none"}async warm(){const t=await on.prices(Ze.tokens.map(n=>n.symbol)).catch(()=>({}));this.reached=Object.keys(t).length>0}coinAt=t=>on.coinAt(t);push(t,n){this.pushed.set(t,(this.pushed.get(t)??1)*n)}get told(){return Object.fromEntries([...this.last].map(([t,n])=>[t,n*(this.pushed.get(t)??1)]))}async prices(t){const n={},o=await Promise.race([on.prices(t).catch(()=>n),yt(4e3).then(()=>n)]),s=await this.made.prices(t);for(const r of t)o[r]!==void 0&&!this.example.has(r)?this.last.set(r,o[r]):!this.last.has(r)&&s[r]!==void 0&&(this.example.add(r),this.last.set(r,s[r]));const{told:a}=this;return Object.fromEntries(t.filter(r=>r in a).map(r=>[r,a[r]]))}}const wd=new Set(["approve","need","sell","read","others"]);class gd{constructor(t,n,o,s,a){this.at=t,this.changed=s;const r=a?.used?a:void 0;a&&(a.over=r?"handed":"gone"),this.store=r?.store??new ri,this.prices=r?.prices??new yd,this.pushed=r?.pushed??!1,this.used=r!==void 0,this.looked=r?.looked??!1,this.wished=r?.wished??!1,r&&(this.line=r.line),this.engine=new jc({store:this.store,sealer:{seal:i=>i},chain:Ze,prices:this.prices,mode:"practice",crowd:o}),this.engine.see(je,n,Intl.DateTimeFormat().resolvedOptions().timeZone),this.engine.setLang(je,n);for(const i of[t.log,t.guide,t.chips])i.replaceChildren();r&&this.use()}store;prices;engine;line=Promise.resolve();waiting=0;pushed;over;last=0;typed=[];used;warned=!1;looked;wished;next;enough;get lang(){return this.store.user(je).lang??"en"}get book(){return this.store.user(je).practice}get rates(){return this.prices.told}async start(){this.prices.warm().then(()=>this.tell()),this.own("/start"),await this.inTurn(()=>this.answer(async()=>[...await this.engine.onStart(je,"practice"),...await this.anew()],!1))}async anew(){const t=[];for(const n of this.open())await this.engine.onButton(je,`no:${n.id}`),t.push(...await this.engine.onButton(je,Ct(this.store.user(je),n)));return t}stop(){this.over="gone"}async say(t){const n=t.trim();if(!n)return;const o=this.own(n);await this.inTurn(()=>this.answer(async()=>{const s=await this.engine.onText(je,n,this.typed.push(o)-1);for(const{wipe:a,wipeAlso:r=[]}of s)if(a)for(const i of[o,...r.map(d=>this.typed[d])])i.remove();return s}))}async pick(t){this.own(Te(Je(t,this.lang))),await this.inTurn(()=>this.answer(async()=>(await this.engine.onButton(je,`buy:c:${t}`)).map(n=>({...n,edit:!1}))))}get falls(){if(!(this.pushed||this.store.user(je).rules.stopLossPct===null))return this.canFall()??Ua}async drop(){const t=this.canFall();if(t)return this.push(t);if(!this.falls)return;const n=this.wished&&this.waiting>0;if(this.wished=!0,!n&&!this.open().length)return this.say(ce[this.lang].chat.first[0]);this.suggest(!1)}others(){this.looked=!0,this.suggest(!1)}async tick(){this.waiting||await this.inTurn(()=>this.look())}inTurn(t){return this.waiting++,this.line=this.line.then(()=>this.over==="gone"?void 0:t()).catch(n=>console.error(n)).finally(()=>this.waiting--)}async look(){const t=await this.engine.tick().catch(o=>(console.error(o),[]));if(this.over||!t.length)return;const n=t.map(({reply:o,told:s})=>{const{text:a,explains:r}=hi(this.store.user(je),o.text);r&&this.store.update(je,d=>d.coverTold=!0);const i=this.put({...o,text:a});return s(),i});this.after(!1,n)}use(){this.used=!0;for(const t of[this.at.log,this.at.guide])t.ariaLive="polite"}own(t){t!=="/start"&&this.use();const n=document.createElement("div");return n.className="m me come",n.innerHTML=Un(t),this.show(this.add(n)),n}aside(t){const n=document.createElement("p");return n.className="aside come",n.innerHTML=Un(t),this.add(n)}add(t){const{log:n}=this.at;for(n.append(t);n.children.length>60;)n.firstElementChild.remove();return t}show(t){const{log:n}=this.at,o=n.children.length<3,s=t.offsetHeight>n.clientHeight-80&&!t.querySelector(".go");n.scrollTo({top:o?0:s?t.offsetTop-n.offsetTop-26:n.scrollHeight,behavior:o||Fa.matches?"instant":"smooth"})}swap(t,n){const o=t.contains(document.activeElement),s=n();o&&s.querySelector("button")?.focus({preventScroll:!0})}async answer(t,n=!0,o){const s=document.createElement("div");!o&&n&&(s.className="m bot typing",s.setAttribute("aria-label",ce[this.lang].chat.typing),s.innerHTML="<i></i><i></i><i></i>",this.show(this.add(s)));let a=[];try{[a]=await Promise.all([t(),n?yt(o?160:420):void 0])}catch(r){console.error(r),a=[{text:ce[this.lang].chat.failed}]}s.remove(),!this.over&&this.after(!0,a.map(r=>this.put({...r,text:bs(r.text)},r.replaces?this.message(this.store.order(r.replaces)?.messageId):r.edit?o:void 0)))}message(t){return this.at.log.querySelector(`[data-id="${t}"]`)??void 0}put(t,n){const o=document.createElement("div");o.className="msg come",o.dataset.id=n?.dataset.id??String(++this.last),t.card&&this.store.updateOrder(t.card,a=>a.messageId=Number(o.dataset.id));const s=document.createElement("div");s.className="m bot",s.innerHTML=xa(t.text,ce[this.lang].paper,!0);for(const a of s.querySelectorAll(".veil"))a.onclick=()=>Sa(s);for(const a of s.querySelectorAll(".say"))a.onclick=()=>void this.say(a.dataset.say);return o.append(s),t.buttons?.length&&o.append(this.keys(t.buttons,o)),n?.isConnected?(this.swap(n,()=>(n.replaceWith(o),o)),o):this.add(o)}keys(t,n){const o=document.createElement("div");o.className="keys";for(const s of t){const a=document.createElement("div");for(const r of s){const i=document.createElement("button");i.type="button",i.className=Yc[r.style??"plain"],i.innerHTML=Un(r.text),i.onclick=()=>{o.dataset.pressed||(o.dataset.pressed="1",this.use(),i.classList.add("pressed"),this.inTurn(()=>this.answer(()=>this.engine.onButton(je,r.data??"menu"),!0,n)).then(()=>{delete o.dataset.pressed,i.classList.remove("pressed")}))},a.append(i)}o.append(a)}return o}after(t,n){this.suggest(t),this.tell();const o=n.find(a=>a.isConnected&&(!a.nextElementSibling||a.nextElementSibling.matches(".aside")));if(o&&this.show(o),this.changed(),!this.wished||this.open().length)return;this.wished=!1;const s=this.canFall();s&&yt(1600).then(()=>this.push(s))}tell(){if(this.over)return;const t=ce[this.lang].chat,{kind:n}=this.prices;this.at.prices.textContent=t.prices[n],!(n!=="made"||this.warned)&&(this.warned=!0,this.aside(t.madeUp))}open(){return this.store.pending(je).filter(t=>t.expiresAt>Date.now())}step(){const t=this.open().at(-1);return t?this.wished?"need":t.side==="sell"?"read":"approve":bt(this.book?.trail??[])?this.pushed&&this.book?.positions.some(n=>n.alerted)?"sell":this.looked?this.canFall()?"fall":"look":"others":"order"}suggest(t){const n=ce[this.lang].chat,{chips:o,guide:s}=this.at,a=this.step();t&&a===this.next&&(this.enough=a),this.next=a;const r=a===this.enough?void 0:a,i=r?`<span class="t">${Me(n.guide[r])}</span>`:"";s.innerHTML=r==="look"?`<a href="#seen">${i}${Ne("down",17,2.6)}</a>`:r&&wd.has(r)?i+Ne("up",17,2.6):i;const d=(v,C,L="")=>{const F=document.createElement("button");return F.type="button",F.textContent=Me(v),F.className=L,F.onclick=C,F},c=v=>d(v,()=>void this.say(v)),u=this.canFall();this.swap(o,()=>{const v=(bt(this.book?.trail??[])?this.pushed?n.fallen:n.traded:n.first).map(c);return u&&v.unshift(d(n.fall(this.nameOf(u),u.pct),()=>void this.push(u),"special")),(r==="order"||r==="fall")&&v[0].classList.add("now"),o.replaceChildren(...v),o}),o.scrollLeft=0}nameOf(t){return Te(Je(t.symbol,this.lang))}canFall(){if(this.pushed)return;const t=this.store.user(je),n=[...t.practice?.positions??[]].reverse().find(o=>!o.alerted&&o.cost>0);if(!(!n||t.rules.stopLossPct===null))return{symbol:n.symbol,pct:Math.round(t.rules.stopLossPct+2)}}push(t){return this.inTurn(async()=>{const n=this.book?.positions.find(s=>s.symbol===t.symbol),o=(await this.prices.prices([t.symbol]))[t.symbol];this.over||this.pushed||!n||o===void 0||(this.pushed=!0,this.prices.push(t.symbol,(1-t.pct/100)*n.cost/(n.amount*o)),this.after(!0,[this.aside(ce[this.lang].chat.fell(this.nameOf(t),t.pct))]),await yt(700),this.over||await this.look())})}}const $d={USDT:.1,USDC:.1,USD1:.1,USDe:.1,WBNB:2e-4},kd=e=>dt(e.symbol)||e.amount>0&&e.amount>=($d[e.symbol]??0),rs=6,et=3,vd=3,Ad=15921452,xd=192e3,Sd=64,Td=8,Mt=e=>`0x${e.toString(16)}`,so=(e,t,n)=>({method:"eth_call",params:[{to:Et,data:Ss([[Et,As],[Et,Sr+tt(e)],...t.map(o=>xs(o.address,e))])},n==="latest"?n:Mt(n)]});function ao(e,t){const{block:n,said:o}=Ts(e,t.length+2),[s,a,...r]=o.map(i=>BigInt(`0x${i||0}`));return{block:n,at:Number(s)*1e3,units:new Map(t.map((i,d)=>[i,r[d]+(i.symbol==="WBNB"?a:0n)]))}}function Ra(e){const t=n=>e.filter(o=>o.gave===n&&kd(o.leg)).map(o=>o.leg);return{paid:t(!0),got:t(!1)}}const is=(e,t)=>Ra([...t.units].flatMap(([n,o])=>{const s=o-(e.units.get(n)??o);return s?[{gave:s<0n,leg:{symbol:n.symbol,amount:jt(s<0n?-s:s,n)}}]:[]}));function Pd({from:e,to:t},n,o){const[s,a]=[t,e].map(i=>Math.log(o-i+1)),r=new Set([Math.floor((e+t)/2)]);for(let i=1;i<n;i++){const d=o+1-Math.round(Math.exp(s+(a-s)*i/n));d>e&&d<t&&r.add(d)}return[...r].sort((i,d)=>d-i)}async function jn(e,t,{differ:n,look:o,keep:s,many:a,fine:r}){const i=d=>s(d.filter(c=>n(c.was,c.is)).sort((c,u)=>u.to-c.to));for(let d=i(e);;){const c=d.filter(L=>L.to-L.from>r);if(!c.length)return d;const u=c.map(L=>Pd(L,Math.ceil(a/c.length),t)),v=await o(u.flat()),C=c.flatMap((L,F)=>{const Q=[{block:L.to,so:L.is},...u[F].map(H=>({block:H,so:v.shift()})),{block:L.from,so:L.was}];return Q.slice(1).map((H,O)=>({from:H.block,to:Q[O].block,was:H.so,is:Q[O].so}))});d=i([...d.filter(L=>!c.includes(L)),...C])}}const Md="0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef",Dt=e=>String(e).toLowerCase(),Nt=e=>BigInt(String(e??0));function Nd(e,t){if(!/^\$?([A-Za-z\d-]{1,12}|[\p{Script=Han}\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}\d]{1,12})$/u.test(e))return;const n=o=>o.replace("$","").toLowerCase();return["BNB",...t.tokens.map(o=>o.symbol)].some(o=>n(o)===n(e))?void 0:e}function Bd(e){const t=String(e).slice(2),[n,o]=t.length>64?[128,Number(BigInt(`0x${t.slice(64,128)}`))*2]:[0,64],s=(t.slice(n,n+Math.min(o,200)).match(/../g)??[]).map(a=>parseInt(a,16));return new TextDecoder().decode(Uint8Array.from(s)).replace(/\0+$/,"")}function Id(e,t,n){const{timestamp:o,transactions:s}=e,a=s.filter(r=>Dt(r.from)===t).reverse();return a.map(r=>({block:n,at:Number(o)*1e3,hash:String(r.hash),to:Dt(r.to),value:Nt(r.value),alone:a.length===1}))}async function Ed(e,t,n,o,s){const a=n.block,r=(A,w)=>A!==w,i=new Map([[0,0],[a,o]]),d=async A=>{const w=(await s(A.map(P=>({method:"eth_getTransactionCount",params:[e,Mt(P)]})))).map(Number);return A.forEach((P,N)=>i.set(P,w[N])),w},c=await jn([{from:0,to:a,was:0,is:o}],a,{differ:r,look:d,keep:A=>A.slice(0,rs),many:42,fine:1}),u=new Map,v=async A=>{const w=g=>({method:"eth_call",params:[{to:A,data:g},"latest"]}),[P,N]=await s([w("0x95d89b41"),w("0x313ce567")]).catch(()=>[]);return Number(N)<=36?{name:Nd(Bd(P),t),decimals:Number(N)}:{decimals:0}};async function C(A){if(!A.length)return[];const w=await s(A.flatMap(P=>[{method:"eth_getTransactionReceipt",params:[P.hash]},...[P.block-1,P.block].map(N=>({method:"eth_getBalance",params:[e,Mt(N)]}))]));return Promise.all(A.map(async({at:P,to:N,value:g,alone:I},M)=>{const[j,q,ne]=w.slice(3*M);if(Number(j.status)!==1)return{at:P,paid:[],got:[]};const Z=new Map;for(const{address:ee,topics:le,data:me}of j.logs){if(le[0]!==Md||!/^0x[\da-f]{64}$/i.test(me))continue;const[ve,Ae]=[1,2].map(Pe=>`0x${Dt(le[Pe]).slice(26)}`),Be=(Ae===e?1n:0n)-(ve===e?1n:0n);Z.set(Dt(ee),(Z.get(Dt(ee))??0n)+Be*BigInt(me))}const f=t.tokens.find(ee=>ee.symbol==="WBNB").address.toLowerCase();N!==f&&Z.set(f,(Z.get(f)??0n)-g+(I?Nt(ne)-Nt(q)+g+Nt(j.gasUsed)*Nt(j.effectiveGasPrice):0n));const S=ee=>t.tokens.find(le=>le.address.toLowerCase()===ee),R=[...Z].filter(([,ee])=>ee!==0n),V=R.flatMap(([ee,le])=>{const me=S(ee);return me?[{gave:le<0n,leg:{symbol:me.symbol,amount:jt(le<0n?-le:le,me)}}]:[]}),he=[!0,!1].flatMap(ee=>R.filter(([le,me])=>!S(le)&&me<0n===ee).map(async([le,me],ve)=>{const{name:Ae,decimals:Be}=ve<vd?await(u.get(le)??u.set(le,v(le)).get(le)):{name:void 0,decimals:0},Pe=jt(ee?-me:me,{decimals:Be});return{gave:ee,leg:Ae&&Pe<1e15?{symbol:Ae,amount:Pe}:{symbol:le,amount:0}}}));return{at:P,...Ra([...V,...await Promise.all(he)])}}))}async function L(){const A=[];let w=0;for(const P of[c.slice(0,et),c.slice(et)]){if(!P.length||A.filter(I=>I.paid.length).length>=et)break;const g=(await s(P.map(I=>({method:"eth_getBlockByNumber",params:[Mt(I.to),!0]})))).flatMap((I,M)=>Id(I,e,P[M].to)).slice(0,rs);A.push(...await C(g)),w+=g.length}return{read:w,deeds:A}}async function F(){const A=new Map;for(const[$,f]of i){const S=A.get(f)??{from:$,to:$};A.set(f,{from:Math.min(S.from,$),to:Math.max(S.to,$)})}const w=[...A.values()].map($=>({...$,from:Math.max($.from,Ad)})).filter($=>$.to>$.from).sort(($,f)=>f.to-$.to).slice(0,16),P=new Map([[a,n]]),N=async $=>{const f=[...new Set($.flatMap(S=>[S.to,S.from]))].filter(S=>!P.has(S));return f.length&&(await s(f.map(S=>so(e,t.tokens,S)))).forEach((S,R)=>P.set(f[R],ao(S,t.tokens))),$.map(({from:S,to:R})=>({from:S,to:R,was:P.get(S),is:P.get(R)}))},g=await N(w),I=$=>is($.was,$.is),M=t.tokens.filter($=>g.map(I).some(f=>[...f.paid,...f.got].some(S=>S.symbol===$.symbol)));let j=!0;const ne=await jn(g,a,{differ:($,f)=>Object.values(is($,f)).some(S=>S.length>0),look:async $=>(await s($.map(f=>so(e,M,f)))).map(f=>ao(f,M)),keep:$=>{let[f,S]=[0,0];const R=$.filter(V=>I(V).paid.length?f++<et||S<et:S++<et).slice(0,Td);return j&&=R.length===$.length,R},many:24,fine:Sd}),Z=(await N(ne)).map($=>({at:$.is.at,...I($)}));return j&&=Z.every($=>[...$.paid,...$.got].every(f=>M.some(S=>S.symbol===f.symbol))),j&&=c.reduce(($,f)=>$+f.is-f.was,0)===o&&![...g.at(-1)?.was.units.values()??[]].some($=>$>0n),{deeds:Z,whole:j}}async function Q(){if(!o)return;const A=[...i].sort(([q],[ne])=>q-ne),w=A.findIndex(([,q])=>q>0),[[P,N],[g,I]]=[A[w-1],A[w]],[M]=await jn([{from:P,to:g,was:N,is:I}],a,{differ:r,look:d,keep:q=>q.slice(-1),many:12,fine:xd}),[j]=await s([{method:"eth_getBlockByNumber",params:[Mt(M.to),!1]}]);return Number(j.timestamp)*1e3}const[{read:H,deeds:O},{deeds:ae,whole:_},Y]=await Promise.all([L(),F(),Q()]),D=[...O,...ae].sort((A,w)=>w.at-A.at),p=D.filter(A=>A.paid.length).slice(0,et),y=D.filter(A=>!A.paid.length&&A.got.length).slice(0,et),x=Y??(_?y.at(-1)?.at:void 0);return{...x!==void 0&&{since:x},did:p,came:y,...H<o&&{didOf:H},...!_&&{glance:!0}}}function Od(e){const t=ks(e),n=/^(0x[\da-f]*|[\da-f]{64})$/i.test(t)?t:e.trim();if(!n)return{is:"nothing"};if(/(^|[^\da-z])(0x)?[\da-f]{64}([^\da-z]|$)/i.test(n))return{is:"key"};const[,o]=/(?:^|[^\da-z])(0x[\da-f]{40})(?![\da-z])/i.exec(n)??[];return o?{is:"address",address:o.toLowerCase()}:n.split(/\s+/).filter(s=>/\p{L}/u.test(s)).length>=12?{is:"words"}:/^[1-9A-HJ-NP-Za-km-z]{150,200}$/.test(t)?{is:"anomapay"}:/^0x[\da-f]*$/i.test(n)?{is:"length"}:/^[\p{L}\p{N}-]+(\.[\p{L}\p{N}-]+)+$/u.test(n)?{is:"name"}:{is:"else"}}const Cd=3e4;async function Ld(e){for(let t=1;;t++)try{return await e()}catch(n){if(!(n instanceof qn)||t===4)throw n;await yt(350*t)}}async function Dd(e,t,n){const o=c=>({method:c,params:[e,"latest"]}),[s,a,r]=await n([so(e,t.tokens,"latest"),o("eth_getTransactionCount"),o("eth_getCode")]),i=ao(s,t.tokens),d=[...i.units].filter(([,c])=>c>0n).map(([c,u])=>({symbol:c.symbol,amount:jt(u,c)}));return{now:i,found:/^0x(ef0100.*)?$/i.test(String(r))?{holds:d,sent:Number(a)}:{holds:d}}}async function Ud(e,t,{past:n=!0,first:o,fetchFn:s=(a,r)=>fetch(a,r)}={}){const a=e.toLowerCase();let r;for(const i of[...n?[Mn]:[],...xr])try{const d=F=>i===Mn?Ld(()=>_n(i,F,s)):_n(i,F,s),{found:c,now:u}=await Dd(a,t,d),{sent:v,holds:C}=c;if(i!==Mn||v===void 0||!v&&!C.length)return c;o?.(c);const L=await uo(Cd,F=>Ed(a,t,u,v,async Q=>(F.throwIfAborted(),d(Q)))).catch(()=>{});return L?{...c,past:L}:c}catch(d){r=d}throw r}const cs=Ze.forwarderAddress.toLowerCase(),_e=e=>document.getElementById(e);class jd{constructor(t,n,o){this.prices=t,this.tryIt=n,this.drawn=o}lang="en";shown=Yt;address="";asked=0;busy=!1;last;own=!1;caption="";begin(t){this.lang=t,this.caption="";const n=_e("address");n.value=this.address,_e("find").onsubmit=o=>{o.preventDefault(),this.search(n.value)},n.onfocus=()=>n.select(),n.oninput=()=>this.complain(""),_e("pot").onclick=()=>{n.value=Ze.forwarderAddress,this.search(n.value)},_e("whose").onclick=o=>{o.target.closest("#tryit")&&this.tryIt()},this.asking(this.busy),this.show(this.shown,this.own)}asking(t){this.busy=t,_e("go").setAttribute("aria-busy",String(t))}forget(){this.last=void 0,this.own&&this.show(Yt)}traded(t,n,o){const s=(t.trail??[]).filter(d=>d.kind==="trade"&&!!d.paid&&!!d.got).reverse();if(!s.length||s[0].at===this.last&&!this.own)return;this.last=s[0].at;const a=t.given,r=t.cash+t.positions.reduce((d,c)=>d+c.amount*(n[c.symbol]??0),0),i=[...t.positions.map(({symbol:d,amount:c})=>({symbol:d,amount:c})),{symbol:J,amount:t.cash}];this.show(d=>Qc(d,{came:a,trades:s.map(c=>({...c,at:o(c.at)})),holds:i,change:Xe((r/a-1)*100)}),!0)}show(t,n=!1,o=!1){this.shown=t,this.own=n;const s=t(this.lang),a=Ia(s);this.caption&&(_e("whose").ariaLive="polite"),a!==this.caption&&(_e("whose").innerHTML=this.caption=a),_e("answers").innerHTML=Ba(this.lang,s),o||this.drawn()}complain(t){_e("oops").textContent=Me(t),_e("address").setAttribute("aria-invalid",String(!!t))}async search(t){const{odd:n}=ce[this.lang].look,o=_e("address"),s=Od(t);if(s.is!=="address"){(s.is==="words"||s.is==="key")&&(o.value=""),this.complain(s.is==="length"?n.length(ks(t).length-2):n[s.is]);return}const{address:a}=s,r=++this.asked;this.complain(""),o.value=this.address=a,matchMedia("(pointer: coarse)").matches&&o.blur(),this.asking(!0);const i=Promise.race([this.prices.prices(Ze.tokens.map(L=>L.symbol)),yt(3e3)]).then(L=>L??{},()=>({}));let d=!1;const c=L=>{this.show(L,!1,d);const{top:F,bottom:Q}=_e("find").getBoundingClientRect();!d&&Q>0&&F<innerHeight&&_e("find").scrollIntoView(),d=!0},u=L=>void i.then(F=>r===this.asked&&this.busy&&c(Q=>os(Q,a,L,F,!0))),[v,C]=await Promise.all([Ud(a,Ze,{past:a!==cs,first:u}).catch(()=>{}),i]);r===this.asked&&(this.asking(!1),c(L=>v?(a===cs?Zc:os)(L,a,v,C):Jc(L,a)))}}const wn=document.documentElement,oe=e=>document.getElementById(e),ds=document.querySelector("meta[name=bot]"),Wd={on:ds.content==="yes",link:ds.dataset.link},Ya=new Cr(Ze);let Se=wn.lang==="ko"?"ko":"en",Fe,gn,Ht=yn,ro=0,vo=!1;const Wn=e=>String(e).padStart(2,"0"),Ha=(e,t=!1)=>{const n=new Date(e);return`${Wn(n.getHours())}:${Wn(n.getMinutes())}${t?`:${Wn(n.getSeconds())}`:""}`},ls=e=>e?`${e.symbol===J?Ge(e.amount):Qe(e.amount)} ${Je(e.symbol,Se).short}`:"";function Ao(e,t){e.dataset.at=t;for(const n of e.querySelectorAll("button"))n.setAttribute("aria-pressed",String(n.dataset.at===t))}function Fn(e,t){const n=oe(e);n.onclick=o=>{const s=o.target.closest("button");s&&(Ao(n,s.dataset.at),t(s.dataset.at))}}function io(e){e&&Fe.others(),Ao(oe("eyes"),e?"1":"0"),oe("in").classList.toggle("shut",e),oe("own").textContent=Me(ce[Se].hero[e?"shut":"own"]);for(const t of["log","guide","chips","ask"])oe(t).inert=e}function Fd(e,t=!0){const n=ce[Se].hero,o=oe("slips");for(o.insertAdjacentHTML("beforeend",fn(Se,{time:Ha(e.at,!0),note:t?n.now:"",paid:ls(e.paid),got:ls(e.got)}));o.children.length>3;)o.firstElementChild.remove();oe("outcap").textContent=Me(n.outYours),oe("outnote").innerHTML=`<a href="#seen">${Me(n.found)}${Ne("down",16,2.6)}</a>`;const s=o.lastElementChild.querySelector("small");setTimeout(()=>s?.remove(),6e4)}const Rd=e=>(e.book?.trail??[]).filter(t=>t.kind==="trade");function us(e){let t;const n=o=>{const s=Rd(Fe);for(const a of s.slice(s.indexOf(t)+1).slice(-3))Fd(a,o);t=s.at(-1)};Fe=new gd({log:oe("log"),guide:oe("guide"),chips:oe("chips"),prices:oe("prices")},Se,Ya,()=>{n(!0),oe("fall").innerHTML=ja(Se,Fe.falls),Fe.book&&co.traded(Fe.book,Fe.rates,Ha)},e),n(!1),Fe.start()}function Bt(){io(!1);const e=oe("try");e.tabIndex=-1,e.focus({preventScroll:!0}),oe("in").scrollIntoView()}const co=new jd(on,()=>{Bt(),Fe.say(ce[Se].chat.first[0])},Hd);function qa(e){const t=document.createElement("dialog");t.className="cinema",t.setAttribute("aria-label",ce[Se].film.name),t.innerHTML=td(Se),t.onclick=n=>{(n.target===t||n.target.closest("button"))&&t.close()},t.onclose=()=>t.remove(),document.body.append(t),t.showModal(),e&&t.querySelector("video").play().catch(()=>{})}function Yd(){const e=oe("wait"),t=yn,n=o=>{!e.isConnected||vo||Fa.matches||(Ht=o,e.value=String(o),Ut(),o<t&&setTimeout(n,620,o+1))};new IntersectionObserver((o,s)=>{o[0].isIntersecting&&(s.disconnect(),n(0))},{threshold:1}).observe(e)}function Rn(){vo=!0,oe("verdict").setAttribute("aria-live","polite")}function Ut(){const e=ko(Se,Ht,ro,gn);oe("waited").textContent=e.waited,oe("wait").setAttribute("aria-valuetext",e.waited),oe("wait").style.setProperty("--at",String(Ht/6)),oe("verdict").innerHTML=e.say,oe("meter").dataset.level=e.level,oe("crowd").innerHTML=e.crowd,oe("dots").textContent=e.dots,oe("counted").textContent=e.counted}function _a(){for(const[e,t]of Object.entries(Da(Se,gn)))oe(`${e}-room`).innerHTML=t;oe("few").textContent=Wa(Se,gn)}const za=new IntersectionObserver(e=>{for(const t of e)t.isIntersecting&&(t.target.classList.add("draw"),za.unobserve(t.target))});function Hd(){for(const e of document.querySelectorAll(".answer.hidden, .who tr:last-child"))za.observe(e)}const qd=()=>fs.get(cr)!==null,hs=new IntersectionObserver(([e])=>oe("bar").classList.toggle("past",!e.isIntersecting&&e.boundingClientRect.top<innerHeight/2),{rootMargin:"-56px 0px 0px"});function ps(e,t){const n=()=>{const[o,s,a]=t?[e.scrollLeft,e.clientWidth,e.scrollWidth]:[e.scrollTop,e.clientHeight,e.scrollHeight];e.classList.toggle("before",o>2),e.classList.toggle("after",o+s<a-2)};e.onscroll=n,new ResizeObserver(n).observe(e),new MutationObserver(n).observe(e,{childList:!0,subtree:!0,attributeFilter:["open"]})}function Ka(){oe("have").classList.toggle("gone",!qd());const e=document.querySelector("h1");document.fonts.ready.then(()=>setTimeout(()=>e.classList.add("struck"),2600)),hs.disconnect(),hs.observe(document.querySelector(".hero .ways")),oe("back").onclick=Bt,ps(oe("log"),!1),ps(oe("chips"),!0);const t=oe("links");oe("menu").onclick=()=>t.style.setProperty("--y",`${oe("menu").getBoundingClientRect().bottom+6}px`),t.onclick=()=>{"popover"in t&&t.matches(":popover-open")&&t.hidePopover()},Fn("eyes",s=>io(s==="1"));for(const s of document.querySelectorAll("a.film"))s.onclick=a=>{a.preventDefault(),qa(!0)};oe("try").onclick=()=>{oe("in").classList.contains("shut")&&io(!1)},oe("again").onclick=()=>{oe("slips").innerHTML="",oe("outcap").textContent=Me(ce[Se].hero.out),oe("outnote").textContent=Me(ce[Se].hero.outNote),co.forget(),Fe.stop(),us()},oe("ask").onsubmit=s=>{s.preventDefault();const a=oe("line");Fe.say(a.value),a.value=""},oe("lang").onclick=()=>{Se=Se==="ko"?"en":"ko",fs.set(dr,Se),Ga(),oe("lang").focus({preventScroll:!0})};const n=oe("wait");n.value=String(Ht),Ao(oe("size"),String(ro)),vo&&Rn(),n.oninput=()=>{Rn(),Ht=Number(n.value),Ut()},Fn("size",s=>{Rn(),ro=Number(s),Ut()}),Fn("crowdeyes",s=>oe("hidden").classList.toggle("others",s==="1")),Ut(),_a(),Yd(),oe("fall").onclick=()=>{Bt(),Fe.drop()},oe("askbot").onclick=()=>{Bt(),Fe.say(ce[Se].ask.say)};for(const s of document.querySelectorAll(".notes .veil"))s.onclick=()=>Sa(s.closest("li"));for(const s of document.querySelectorAll("[data-coin]"))s.onclick=()=>{Bt(),Fe.pick(s.dataset.coin)};const o=document.querySelector(".shelf details");o.ontoggle=()=>o.open&&o.querySelector("[data-coin]").focus({preventScroll:!0}),co.begin(Se),us(Fe)}function Ga(){wn.lang=Se,document.title=ce[Se].title,oe("page").innerHTML=fd(Se,Wd),wn.classList.remove("hold"),Ka()}const ms=matchMedia("(prefers-color-scheme: dark)");ms.addEventListener("change",()=>wn.dataset.theme=ms.matches?"dark":"light");Se==="en"&&oe("page").childElementCount?Ka():Ga();location.hash==="#film"?qa(!1):location.hash&&performance.getEntriesByType("navigation").some(e=>e.type==="navigate")&&document.fonts.ready.then(()=>requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:"instant"})));async function Qa(){gn=await Ya.read(),Ut(),_a()}const Va=(e,t)=>setInterval(()=>void(document.hidden||t().catch(()=>{})),e);Qa().catch(()=>{});Va(6e5,Qa);Va(2e4,()=>Fe.tick());
