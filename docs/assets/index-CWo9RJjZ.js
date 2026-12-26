(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function o(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=o(s);fetch(s.href,a)}})();const Z=e=>e.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),kr={lt:"<",gt:">",amp:"&",quot:'"',nbsp:" "},he=e=>`<tg-spoiler>${e}</tg-spoiler>`,vr=e=>e.includes("<tg-spoiler>"),Ps=e=>e.replace(/<\/?tg-spoiler>/g,""),Ms=e=>e.replace(/<br\s*\/?>/g," ").replace(/<[^>]*>/g,"").replace(/&(?:#(\d+)|(\w+));/g,(t,o,n)=>o?String.fromCodePoint(Number(o)):kr[n]??t),Ar={plus:"M12 5v14M5 12h14",minus:"M5 12h14",down:"M12 4v15m0 0 6.5-6.5M12 19l-6.5-6.5",out:"M6 18 18 6m0 0H8.5M18 6v9.5",back:"M15 5l-7 7 7 7",chev:"M9 6l6 6-6 6",dn:"M7 10l5 5 5-5",x:"M6 6l12 12M18 6 6 18",check:"M5 12.5l4.5 4.5L19 7.5",copy:"M9 9h10v10H9zM5 15V5h10",eye:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",blind:"M9.8 5.8A8.7 8.7 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-2.5 3.2M6.2 7.7A15.4 15.4 0 0 0 2.5 12S6 18.5 12 18.5c1.8 0 3.3-.6 4.6-1.4M10.2 10.3a2.5 2.5 0 0 0 3.5 3.5M4 4l16 16",bell:"M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2.2 2.2 0 0 0 4 0",dots:"M5 12h.01M12 12h.01M19 12h.01",set:"M4 7.5h7.5M16.5 7.5H20M4 16.5h3.5M12.5 16.5H20M14 5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM10 14a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",lock:"M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3",key:"M15.5 4a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM12.3 11.7 4.5 19.5M7 17l2.5 2.5M9.6 14.4l2 2",del:"M9 6h11v12H9l-6-6zM12.5 9.5l4 5m0-5-4 5",search:"M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM16 16l4 4",pen:"M5 19l1-4L16.5 4.5l3 3L9 18zM14 7l3 3",alert:"M12 4.5 21 19.5H3zM12 10v4.5M12 17h.01",wait:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4.5l3 2",up:"M12 20V5m0 0-6.5 6.5M12 5l6.5 6.5",again:"M19 12a7 7 0 1 1-2.2-5.1M19 4v4.5h-4.5",play:"M8 5.8v12.4L18 12z",menu:"M4 8.5h16M4 15.5h16",scan:"M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M4 12h16"},jn=/^(?:수(?:는|도|만)?|때(?:는|도|만|마다|까지)?|뒤(?:에|로)?|번(?:에|만|째)?|데|지|중|것\S*)[.,]?$/,xr=(e,t)=>jn.test(t)||/^[“‘(]?\p{Script=Hangul}$/u.test(e)&&!jn.test(e)&&(e==="만"||!/^\d/.test(t))||/\d$/.test(e)&&/^\p{L}/u.test(t),Sr=7,Tr=e=>[...e].reduce((t,o)=>t+(/\p{Script=Hangul}/u.test(o)?.87:/\p{Lu}/u.test(o)?.72:/[\p{Ll}\d]/u.test(o)?.63:.3),0);function Pr(e,t){const o=e.split(" ");let n=o[0];return o.reduce((s,a,r)=>{const c=xr(t&&r===1?"":o[r-1],a)&&Tr(`${n} ${a}`)<=Sr;return n=c?`${n} ${a}`:a,`${s}${c?" ":" "}${a}`})}function Mr(e){const t="<!---->",o=/[\p{Ps}\p{Pe}\p{Pi}\p{Pf}\p{Po}](?=[^ \n])/u,n=e.match(/[\n -\xff]+|[^\n -\xff]+/g)??[];return n.reduce((s,a,r)=>{const c=a[0]<="ÿ",i=c&&o.test(a)||r>0&&(o.test(n[r-1].at(-1)+a[0])||!c&&o.test(n[r-1]));return`${s}${i?t:""}${c?a:a.replace(new RegExp(o,"gu"),`$&${t}`)}`},"")}let Wo;function Ns(){if(typeof document>"u")return!1;if(Wo===void 0){const e=document.body.appendChild(document.createElement("p"));e.style.cssText="position: absolute; width: 0; word-break: keep-all; overflow-wrap: normal";const t=o=>(e.textContent=o,e.offsetHeight);Wo=t("0,0→")>t("0o0→"),e.remove()}return Wo}const Le=e=>e.replace(/(<[^>]*>|^)([^<]+)/g,(t,o,n)=>{const s=Pr(n,o.startsWith("</")).replace(/[”’)%](?=\p{Script=Hangul})|…(?=[\p{L}\d])/gu,"$&⁠");return o+(Ns()?Mr(s):s)}),Nr=(e,t="")=>`<h1${t&&` class="${t}"`} aria-label="${Z(Ms(e))}">${e}</h1>`,Ee=(e,t=24,o=2)=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true" style="--i:${t};stroke-width:${o}"><path d="${Ar[e]}"/></svg>`,Oo=(e,t=9.2)=>`<i class="bar" role="img" aria-label="${e}" style="width:calc(${t}em * var(--zoom, 1))"></i>`,jt=(e,t,o="")=>`<div class="kv"${o?` id="${o}"`:""}><span>${e}</span><span>${t}</span></div>`,wo=(e="",t="")=>`<span class="disc${t?` ${t}`:""}" aria-hidden="true">${e?`<i>${e.replace(/\ufe0f/g,"")}</i>`:""}</span>`,Ir=(e,t,o)=>`<div class="cap"><span>${e}</span><span class="num">${t}</span></div>${o.map(([n,s])=>jt(n,s)).join("")}`;function Or(e,{at:t=0,as:o="draw",id:n="",press:s=()=>""}={}){const a=({same:r,whose:c,name:d,who:i},l)=>`<div class="paper${l?" naked":""}"><div class="same" aria-hidden="${l!==t}">${r}</div>
      <button type="button" class="apart" data-at="${l}"${s(l)}${l===t?" disabled":""}><span><span>${c}</span><span>${d}</span></span>${i}</button></div>`;return`<div class="${["twice",o].filter(Boolean).join(" ")}"${n&&` id="${n}"`} data-at="${t}">${e.map(a).join("")}</div>`}const Is=450;let Wn=-Is;function Br(){return performance.now()-Wn<Is?!1:(Wn=performance.now(),!0)}function Os(e){const t=e.closest(".twice"),o=e.dataset.at,n=t.contains(document.activeElement);t.classList.add("swapped"),t.dataset.at=o,t.querySelectorAll(".same").forEach((a,r)=>a.setAttribute("aria-hidden",String(String(r)!==o)));const s=[...t.querySelectorAll(".apart")].find(a=>a!==e);s.disabled=!1,n&&s.focus({preventScroll:!0}),e.disabled=!0,Cr(t)}const uo=e=>(e.getAttribute("aria-label")??[...e.childNodes].map(t=>t instanceof Element?` ${uo(t)} `:t.textContent).join("")).replace(/\s+/g," ").trim();let Fn;function Er(e){const t=document.getElementById("aloud");clearTimeout(Fn),t.textContent=e,e&&(Fn=setTimeout(()=>t.textContent="",5e3))}function Cr(e){const[t,o]=e.children[Number(e.dataset.at)].children,[n,s]=o.children;Er([...[...t.children].map(uo),`${uo(n.children[0])} ${uo(s)}`].join(". "))}const Lr="M12 6h40a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H30L16 60V50h-4a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z",Dr="M17 22h30a5 5 0 0 1 5 5v2a5 5 0 0 1-5 5H17a5 5 0 0 1-5-5v-2a5 5 0 0 1 5-5z",Sn=(e=30)=>`<svg viewBox="0 0 64 64" width="${e}" height="${e}" aria-hidden="true"><path d="${Lr}" fill="#c4fc50"/><path d="${Dr}" fill="#131313"/></svg>`,Ur="seed-v1",jr="lang-v1",Bs={get(e){try{return localStorage.getItem(e)}catch{return null}},set(e,t){try{return localStorage.setItem(e,t),!0}catch{return!1}},drop(e){try{localStorage.removeItem(e)}catch{}},dropAll(e){try{const t=Array.from({length:localStorage.length},(o,n)=>localStorage.key(n));for(const o of t)o.endsWith(e)&&this.drop(o)}catch{}},read(e){try{return JSON.parse(this.get(e)??"null")}catch{return null}},write(e,t){return this.set(e,JSON.stringify(t))}};function Wr(){document.addEventListener("touchstart",()=>{},{passive:!0}),document.addEventListener("click",e=>{const t=e.target.closest("button, a[href]"),o=document.activeElement;t&&t!==o&&!o?.matches("input, textarea")&&t.focus({preventScroll:!0})},!0)}const Fr=[{chain:"bsc",chainId:56,caip2ChainId:"eip155:56",enabled:!0,testnet:!1,protocolAdapterAddress:"0x96F77C57a9fD3C3bD9fa249dEd3D81335BFD053b",trivialLogicVerifyingKey:"f89e46714963f36128f3954890e30e6c85212c3a33c57714664d85741e7cc78e",transferLogicVerifyingKey:"bcab4a348e091a47923a602d09d79077ff8a31f227355c9acdf628b6900db9f3",forwarderAddress:"0x4902fdf89caa9f5957892367fe6ef2fa65daa607",percentageFee:0,feeDiscoveryPk:"02fd2a878febe36d6f57169e690bcaf8a928c677e41c6e6217a605d6a4b89a960d",feeEncryptionPk:"023b99eaf171f57ff084294bdaf344b38b432a33b3e1398d750b3ce37ff3f269dd",feeAuthorityPk:"03686d8de6a67b1a968341f0905262a14390ed15fe3cd162ceb81b3d4fdf47fd5c",feeNullifierKeyCommitment:"74df491f5ab2a755887cb75e4c6d6562d237bd13a9ae72f9539e6cd290de994b",genericCallForwarderAddress:"0xd6809e7fee86a353986ddda268d081559b722bcc",genericCallLogicVerifyingKey:"3f3c5332e8a24ab34a30884f6761e1cb4eca8293f991e5a3a141b8e5a3ccf09f",tokens:[{symbol:"USDC",name:"USD Coin",decimals:18,address:"0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"ETH",name:"Ethereum Token",decimals:18,address:"0x2170ed0880ac9a755fd29b2688956bd959f933f8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USDT",name:"Tether USD",decimals:18,address:"0x55d398326f99059ff775485246999027b3197955",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"XAN",name:"Anoma",decimals:18,address:"0x7427bd9542e64d1ac207a540cfce194b7390a07f",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"XAUM",name:"Matrixdock Gold",decimals:18,address:"0x23ae4fd8e7844cdbc97775496ebd0e8248656028",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WBNB",name:"Wrapped BNB",decimals:18,address:"0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"LINK",name:"Chainlink",decimals:18,address:"0xf8a0bf9cf54bb92f17374d9e9a321e6a111a51bd",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"UNI",name:"Uniswap",decimals:18,address:"0xbf5140a22578168fd562dccf235e5d43a02ce9b1",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"AAVE",name:"Aave",decimals:18,address:"0xfb6115445bff7b52feb98650c87f44907e58f802",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"USDe",name:"Ethena USDe",decimals:18,address:"0x5d3a1ff2b6bab83b63cd9ad0787074081a52ef34",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WLFI",name:"World Liberty Financial",decimals:18,address:"0x47474747477b199288bf72a1d702f7fe0fb1deea",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USD1",name:"World Liberty Financial USD",decimals:18,address:"0x8d0d000ee44948fc98c9b98a4fa4921476f08b0d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"PEPE",name:"Pepe",decimals:18,address:"0x25d887ce7a35172c62febfd67a1856f20faebb00",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"币安人生",name:"BinanceLife",decimals:18,address:"0x924fa68a0fc644485b8df8abfa0a41c2e7744444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"FLOKI",name:"Floki",decimals:9,address:"0xfb5b838b6cfeedc2873ab27866079ac55363d37e",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"CHEEMS",name:"Cheems",decimals:18,address:"0x0df0587216a4a1bb7d5082fdc491d93d2dd4b413",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"$BANANA",name:"Banana For Scale",decimals:18,address:"0x3d4f0513e8a29669b960f9dbca61861548a9a760",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"BABYDOGE",name:"Baby Doge Coin",decimals:9,address:"0xc748673057861a797275cd8a068abb95a902e8de",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"MUBARAK",name:"Mubarak",decimals:18,address:"0x5c85d6c6825ab4032337f11ee92a72df936b46f6",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"TUT",name:"Tutorial",decimals:18,address:"0xcaae2a2f939f51d97cdfa9a86e79e3f085b799f3",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"BROCCOLI",name:"Broccoli",decimals:18,address:"0x6d5ad1592ed9d6d1df9b93c793ab759573ed6714",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"哈基米",name:"Hajimi",decimals:18,address:"0x82ec31d69b3c289e541b50e30681fd1acad24444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"龙虾",name:"Lobster",decimals:18,address:"0xeccbb861c0dda7efd964010085488b69317e4444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"QQQB",name:"Invesqo QQQ",decimals:18,address:"0x205812cdbed920aff76c6580abd681a46d11efc7",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPCXB",name:"SpaceX",decimals:18,address:"0xbe9d156892e55e7154bcd3cb0fea677f9d3103e1",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPYB",name:"S&P 500 ETF",decimals:18,address:"0x7138b48df7d98d7e3cc221bfe7192d0a178182d8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"CRCLB",name:"Circle",decimals:18,address:"0x80f3d493ebce97e343c53d29a137942416b4ffc0",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"MUB",name:"Micron",decimals:18,address:"0xcdf2f3e0fa43c47a6662a91c9e4a7c5f69762699",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"TSLAB",name:"Tesla",decimals:18,address:"0x5b1910eaad6450e50f816082aa078c41f10c292f",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"NVDAB",name:"NVIDIA",decimals:18,address:"0x02fca66c1d1afb4e2a7884261eb00f63598a7436",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SNDKB",name:"Sandisk",decimals:18,address:"0x3ee4df61bd4f867e349beae8bfe07bc31b4850fb",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"MSTRB",name:"Strategy",decimals:18,address:"0xe87afb3076aeb0f9b14e368de8145ae6a2826a14",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"GMEB",name:"GameStop",decimals:18,address:"0x46ceefda28dd7207059ed19b0acdc026955bb15c",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"AAPLB",name:"Apple",decimals:18,address:"0x431a3bee82e2ca41e49895cbece5bb0f76a89b7a",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"BNCB",name:"CEA Industries",decimals:18,address:"0x4902c5ebc598265ed2212b559b042de8a5eeec3f",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"}],settings:{maxResources:50}}],Rr={configurations:Fr},Yr="bsc",ae="USDT",Es=Rr;function Cs(e,t=Yr){const o=e.configurations.find(n=>n.chain===t&&n.enabled);if(!o)throw new Error(`AnomaPay does not list network "${t}" as enabled`);return o}const Hr=/^0x[0-9a-f]{40}$/i,qr=(e,t)=>e.toLowerCase().replace(/^0x/,"")===t.toLowerCase().replace(/^0x/,""),_r=(e,t)=>e.find(o=>qr(o.address,t)),mt=e=>Hr.test(e);function zr(e){const t=Cs(Es,e.chain).tokens;return e.tokens.filter(o=>{const n=_r(t,o.address);return!n||!!n.swapProviders.length!=!!o.swapProviders.length})}function Ls(e){return e.tokens.filter(t=>t.swapProviders.length>0)}function Kr(e){const t=e.tokens.find(o=>o.symbol===ae);if(!t)throw new Error(`${ae} is not listed on ${e.chain}`);return t}const Rn={bnb:"WBNB",비앤비:"WBNB",비엔비:"WBNB",바이낸스코인:"WBNB",binancecoin:"WBNB",이더:"ETH",이더리움:"ETH",ether:"ETH",ethereum:"ETH",테더:"USDT",달러:"USDT",페페:"PEPE",플로키:"FLOKI",베이비도지:"BABYDOGE",침스:"CHEEMS",바나나:"$BANANA",바나나포스케일:"$BANANA",banana:"$BANANA",무바라크:"MUBARAK",브로콜리:"BROCCOLI",튜토리얼:"TUT",하지미:"哈基米",하키미:"哈基米",hajimi:"哈基米",랍스터:"龙虾",lobster:"龙虾",바이낸스라이프:"币安人生",binancelife:"币安人生",금:"XAUM",골드:"XAUM",gold:"XAUM",아노마:"XAN",anoma:"XAN",월드리버티:"WLFI",worldliberty:"WLFI",체인링크:"LINK",링크:"LINK",유니스왑:"UNI",유니:"UNI",에이브:"AAVE",테슬라:"TSLAB",tesla:"TSLAB",엔비디아:"NVDAB",엔비:"NVDAB",nvidia:"NVDAB",애플:"AAPLB",apple:"AAPLB",스페이스x:"SPCXB",스페이스엑스:"SPCXB",spacex:"SPCXB",서클:"CRCLB",써클:"CRCLB",circle:"CRCLB",마이크론:"MUB",micron:"MUB",게임스탑:"GMEB",gamestop:"GMEB",샌디스크:"SNDKB",sandisk:"SNDKB",나스닥:"QQQB",nasdaq:"QQQB",에스앤피:"SPYB",sp500:"SPYB","s&p":"SPYB","s&p500":"SPYB",스트래티지:"MSTRB",마이크로스트래티지:"MSTRB",strategy:"MSTRB",microstrategy:"MSTRB",tsla:"TSLAB",nvda:"NVDAB",aapl:"AAPLB",spcx:"SPCXB",crcl:"CRCLB",mu:"MUB",gme:"GMEB",sndk:"SNDKB",qqq:"QQQB",spy:"SPYB",mstr:"MSTRB",bnc:"BNCB",cea:"BNCB",cea인더스트리:"BNCB"};function Wt(e,t){const o=t.trim().toLowerCase();if(!o)return;const n=s=>e.tokens.find(a=>a.symbol.toLowerCase()===s.toLowerCase());return n(o)??n(`$${o}`)??(Object.hasOwn(Rn,o)?n(Rn[o]):void 0)??e.tokens.find(s=>s.address.toLowerCase()===o)??e.tokens.find(s=>s.name.toLowerCase()===o)}function Gr(e,t){const o=10n**BigInt(t),n=(e%o).toString().padStart(t,"0").replace(/0+$/,"");return`${e/o}${n?`.${n}`:""}`}const Gt=(e,t)=>Number(Gr(e,t.decimals)),Qr=e=>Array.from(e,t=>t.toString(16).padStart(2,"0")).join(""),Ds=e=>Qr(crypto.getRandomValues(new Uint8Array(e))),Bo=e=>e.replace(/(\.\d*?)0+$/,"$1").replace(/\.$/,""),Ot=e=>{const[t,o]=e.split(".");return t.replace(/\B(?=(\d{3})+(?!\d))/g,",")+(o===void 0?"":`.${o}`)},Vr=new Intl.NumberFormat("en-US",{useGrouping:!1,maximumFractionDigits:18}),go=e=>Vr.format(e),Fo=(e,t)=>Math.floor(e*10**t*(1+1e-12))/10**t,_e=e=>String(e).padStart(2,"0");function Ke(e){return e>0&&e<.01?Bo(e.toFixed($o(e,2))):Ot(e.toFixed(2).replace(/\.00$/,""))}function Xr(e){return e>0&&e<.01?"<$0.01":`${e<0?"−":""}$${Ot(Math.abs(e).toFixed(2))}`}const $o=(e,t=4)=>Math.min(18,Math.max(2,t-1-Math.floor(Math.log10(e)))),Us=e=>e>0&&Number.isFinite(e)?Ot(Bo(e.toFixed($o(e)))):"0";function Ze(e){return e>=1e3?Ot(Math.floor(e).toString()):e>=1?Ot(Bo(e.toFixed(4))):Us(e)}const $e=e=>Us(e).replace(/\.\d$/,"$&0"),gt={cash:e=>Ke(Fo(e,e>0&&e<.01?$o(e,2):2)),amount:e=>Ze(e>=1e3||!(e>0)?e:Fo(e,e>=1?4:$o(e))),dollars:e=>Xr(e>=.01?Fo(e,2):e)};function Xe(e){const t=Ot(Bo(Math.abs(e).toFixed(1)));return t==="0"?"0%":`${e>0?"+":"−"}${t}%`}const Zr=e=>e.slice(-12),eo=e=>`${e.slice(0,e.startsWith("0x")?6:4)}…${e.slice(-4)}`,Jr="0x1234567890abcdef1234567890abcdef12345678",ho={paid:"3 USDT",got:"742,500 PEPE"},js=e=>e.replace(/[\s\u200B-\u200D\u2060\uFEFF]/g,""),on={USDT:{emoji:"💵",shelf:"cash"},USDC:{emoji:"💵",shelf:"cash"},USD1:{emoji:"💵",shelf:"cash"},USDe:{emoji:"💵",shelf:"cash"},WBNB:{emoji:"🔶",shelf:"coin",short:"BNB",name:"BNB",ko:"비앤비"},ETH:{emoji:"💎",shelf:"coin",name:"Ethereum",ko:"이더리움"},XAN:{emoji:"🕶️",shelf:"coin",name:"Anoma",ko:"아노마"},XAUM:{emoji:"🥇",shelf:"coin",name:"Gold",ko:"금",named:!0},LINK:{emoji:"🔗",shelf:"coin",name:"Chainlink",ko:"체인링크"},UNI:{emoji:"🦄",shelf:"coin",name:"Uniswap",ko:"유니스왑"},AAVE:{emoji:"👻",shelf:"coin",name:"Aave",ko:"에이브"},WLFI:{emoji:"🦅",shelf:"coin",name:"World Liberty",ko:"월드리버티"},PEPE:{emoji:"🐸",shelf:"meme",name:"Pepe",ko:"페페"},FLOKI:{emoji:"🐕",shelf:"meme",name:"Floki",ko:"플로키"},CHEEMS:{emoji:"🐶",shelf:"meme",name:"Cheems",ko:"침스"},BABYDOGE:{emoji:"🐾",shelf:"meme",name:"Baby Doge",ko:"베이비도지"},$BANANA:{emoji:"🍌",shelf:"meme",short:"BANANA",name:"Banana For Scale",ko:"바나나 포 스케일"},MUBARAK:{emoji:"🌙",shelf:"meme",name:"Mubarak",ko:"무바라크"},TUT:{emoji:"🎓",shelf:"meme",name:"Tutorial",ko:"튜토리얼"},BROCCOLI:{emoji:"🥦",shelf:"meme",name:"Broccoli",ko:"브로콜리"},币安人生:{emoji:"🌴",shelf:"meme",short:"BinanceLife",name:"BinanceLife (币安人生)",ko:"바이낸스라이프"},哈基米:{emoji:"🐱",shelf:"meme",short:"Hajimi",name:"Hajimi (哈基米)",ko:"하지미"},龙虾:{emoji:"🦞",shelf:"meme",short:"Lobster",name:"Lobster (龙虾)",ko:"랍스터"},QQQB:{emoji:"📊",shelf:"stock",name:"Nasdaq 100",ko:"나스닥 100"},SPYB:{emoji:"🏛️",shelf:"stock",name:"S&P 500",ko:"S&P 500"},TSLAB:{emoji:"🚗",shelf:"stock",name:"Tesla",ko:"테슬라"},NVDAB:{emoji:"🎮",shelf:"stock",name:"NVIDIA",ko:"엔비디아"},AAPLB:{emoji:"🍎",shelf:"stock",name:"Apple",ko:"애플"},SPCXB:{emoji:"🚀",shelf:"stock",name:"SpaceX",ko:"스페이스X"},CRCLB:{emoji:"⭕",shelf:"stock",name:"Circle",ko:"서클"},MUB:{emoji:"🧠",shelf:"stock",name:"Micron",ko:"마이크론"},SNDKB:{emoji:"💾",shelf:"stock",name:"Sandisk",ko:"샌디스크"},MSTRB:{emoji:"🟠",shelf:"stock",name:"Strategy",ko:"스트래티지"},GMEB:{emoji:"🕹️",shelf:"stock",name:"GameStop",ko:"게임스탑"},BNCB:{emoji:"🏦",shelf:"stock",name:"CEA Industries",ko:"CEA 인더스트리"}};function rt(e,t="en",o){if(mt(e))return{symbol:e,emoji:"🪙",shelf:"coin",short:eo(e),name:t==="ko"?"목록에 없는 코인":"a coin that is not on the list",named:!1};const n=Object.hasOwn(on,e)?on[e]:void 0,s=n?.short??e,a=(t==="ko"?n?.ko:void 0)??n?.name??o?.name??e,r=n?.shelf??(o?.kind==="bstock"?"stock":"coin");return{symbol:e,emoji:n?.emoji??"🪙",shelf:r,short:s,name:a,named:n?.named??r==="stock"}}const Te=e=>e.named?e.name:e.short,Ws=(e,t)=>mt(t.symbol)?`${t.name} (${t.short})`:`${t.symbol===ae?Ke(e):Ze(e)} ${t.short}`;function Bt(e,t,o="en"){const n=Object.keys(on),s=a=>n.includes(a)?n.indexOf(a):n.length;return Ls(e).map(a=>rt(a.symbol,o,a)).filter(a=>a.shelf===t).sort((a,r)=>s(a.symbol)-s(r.symbol))}class ei extends Error{constructor(t){super(`No answer within ${Math.round(t/1e3)} seconds`),this.name="NoAnswer"}}const At=e=>new Promise(t=>void setTimeout(t,e));async function Tn(e,t,o){const n=new AbortController,s=()=>n.abort();let a;const r=new Promise((c,d)=>{a=setTimeout(()=>{d(new ei(e)),s()},e)});try{return await Promise.race([t(n.signal),r])}finally{clearTimeout(a)}}const ti=["https://bsc-rpc.publicnode.com","https://bsc-dataseed.bnbchain.org","https://bsc-dataseed1.binance.org"],Ro="https://bnb-mainnet.g.alchemy.com/public",Yn=["https://bsc.rpc.sentio.xyz","https://bsc.api.pocket.network"];class nn extends Error{}async function sn(e,t,o){const n=await Tn(8e3,async a=>{const r=JSON.stringify(t.map((d,i)=>({jsonrpc:"2.0",id:i,...d}))),c=await o(e,{method:"POST",headers:{"content-type":"application/json"},body:r,signal:a});if(c.status===429)throw new nn("a node refused: 429");if(!c.ok)throw new Error(`a node refused: ${c.status}`);return[await c.json()].flat()}),s=n.find(a=>a?.error&&(a.error.code===429||/rate.limit|header not found/i.test(String(a.error.message))));if(s)throw new nn(s.error.message);return t.map((a,r)=>{const c=n.find(d=>d?.id===r);if(!c?.result)throw new Error(c?.error?.message??"a node left an answer out");return c.result})}const Ft="0xcA11bde05977b3631167028862bE2a173976CA11",Fs="0f28c97d",oi="4d2301cc",dt=e=>(typeof e=="number"?e.toString(16):e.replace(/^0x/,"").toLowerCase()).padStart(64,"0"),Rs=(e,t)=>[e,`70a08231${dt(t)}`];function Ys(e){const t=e.map(([s,a])=>dt(s)+dt(64)+dt(a.length/2)+a.padEnd(Math.ceil(a.length/64)*64,"0"));let o=32*t.length;const n=t.map(s=>{const a=dt(o);return o+=s.length/2,a});return`0x252dba42${dt(32)}${dt(t.length)}${n.join("")}${t.join("")}`}function Hs(e,t){const o=typeof e=="string"?e.slice(2):"",n=a=>{const r=o.slice(a*64,a*64+64);if(!/^[\da-f]{64}$/i.test(r))throw new Error("a node answered with something else");return Number(BigInt(`0x${r}`))};if(n(2)!==t)throw new Error("a node answered with something else");const s=Array.from({length:t},(a,r)=>{const c=3+n(3+r)/32,d=(c+1)*64,i=d+n(c)*2;if(!(i<=o.length))throw new Error("a node answered with something else");return o.slice(d,i)});return{block:n(0),said:s}}const ni=[{url:Yn[0],most:5},{url:Yn[1],most:50}],qs=192e3,si=[{every:4e3,times:48},{every:16e3,times:84},{every:qs,times:35}],ai=200;function ri(e){const t=n=>Math.floor((e-ai)/n),o=si.flatMap(({every:n,times:s})=>Array.from({length:s},(a,r)=>(t(n)-r)*n));return[...new Set(o)].filter(n=>n>0).sort((n,s)=>n-s)}const Hn=864e5,ii=30,ci=(e,{day:t})=>t>0?Math.max(0,e)/Math.sqrt(t*ii):void 0;function Pn(e){const{at:t,total:o}=e.at(-1),n=s=>o-e.find(a=>a.at>=t-s).total;return{total:o,day:n(Hn),week:n(7*Hn)}}function di(e,t,o){const n=(s,a)=>s&&a&&s.at<a.at?[s,a]:void 0;return{inner:n(e.find(s=>s.at>=t),e.findLast(s=>s.at<=o)),outer:n(e.findLast(s=>s.at<=t),e.find(s=>s.at>=o))}}const _s=(e,t)=>t==="latest"||t%qs===0?e.tokens:[Kr(e)],li=(e,t)=>Ys([[e.protocolAdapterAddress,"c44956d1"],[Ft,Fs],..._s(e,t).map(o=>Rs(o.address,e.forwarderAddress))]);function ui(e,t,o){const n=_s(t,o),{block:s,said:[a,r,...c]}=Hs(e,2+n.length);if(!a)return{block:s};if(a.length!==64||r.length!==64)throw new Error("a node answered with something else");const d=n.flatMap((i,l)=>c[l].length===64?[[i.symbol,Number(Gt(BigInt(`0x${c[l]}`),i).toPrecision(5))]]:[]);return{block:s,mark:{at:+`0x${r}`*1e3,total:+`0x${a}`,there:Object.fromEntries(d)}}}const qn=54e4,hi=36e5;class pi{constructor(t,o={}){this.chain=t,this.o=o,this.fetchFn=o.fetchFn??((n,s)=>fetch(n,s)),this.nodes=o.nodes??ni,this.now=o.now??Date.now,this.began=this.now()}known=new Map;of="";last;began;asking;fetchFn;nodes;now;within(t){return this.last&&Math.abs(this.now()-this.last.at)<t?this.last.marks:void 0}get marks(){return this.within(hi)}get countedAt(){return this.last?.at??this.began}async read(){const t=this.within(qn);if(t)return t;this.asking??=this.count().finally(()=>this.asking=void 0);try{return await this.asking}catch(o){if(this.marks)return this.marks;throw o}}async quietly(){return this.within(qn)??await this.handed()??this.marks}async handed(){const t=await this.o.first?.().catch(()=>{});if(t?.length)return this.last={marks:t,at:this.now()},t}async count(){const t=await this.handed();if(t)return t;const o=`${this.chain.protocolAdapterAddress} ${this.chain.forwarderAddress}`;this.of!==o&&this.known.clear(),this.of=o;const[{block:n,mark:s}]=await this.ask(["latest"]);if(!s)throw new Error("there is no such contract");this.o.onTime?.(s.at);const a=ri(n),r=a.filter(i=>!this.known.has(i)),c=new Map([...this.known,...(await this.ask(r)).map(({block:i,mark:l})=>[i,l])]);this.known=new Map(a.map(i=>[i,c.get(i)]));const d=[...this.known.values(),s].filter(i=>i!==void 0);if(d.some((i,l)=>l>0&&(i.at<=d[l-1].at||i.total<d[l-1].total)))throw this.known.clear(),new Error("the counts do not fit together");return this.last={marks:d,at:this.now()},d}async ask(t){let o;for(const{url:n,most:s}of this.nodes){const a=Array.from({length:Math.ceil(t.length/s)},(r,c)=>t.slice(c*s,(c+1)*s));try{return(await Promise.all(a.map(r=>this.askNode(n,r)))).flat()}catch(r){o=r}}throw o}async askNode(t,o){const n=await sn(t,o.map(s=>({method:"eth_call",params:[{to:Ft,data:li(this.chain,s)},s==="latest"?s:`0x${s.toString(16)}`]})),this.fetchFn);return o.map((s,a)=>{const r=ui(n[a],this.chain,s);if(s!=="latest"&&r.block!==s)throw new Error("a node answered for another block");return r})}}function mi(e){return/^ko\b/i.test(e??"")?"ko":"en"}const ao=new Map;function to(e,t){const o=e+JSON.stringify(t),n=ao.get(o);if(n)return n;ao.size>=1e3&&ao.clear();const s=new Intl.DateTimeFormat(e==="ko"?"ko-KR":"en-US",t);return ao.set(o,s),s}const _n=e=>e==="ko"?"Asia/Seoul":"UTC",ht="https://github.com/mycyi1994-hash/BinanceHACK",zs=`${ht}/security`,Ks=e=>`https://bscscan.com/tx/${e}`,bi=e=>`https://bscscan.com/address/${e}`,ko=.97,fi=1,yi=4,wi=2,Mn=e=>Math.round(e/wi),Yo=20,Gs=5,Rt=100,Qs=30,gi=360,$i=10,ki=["most","number","soon","alone","size","coin","few","crowd"],vi=(e,t)=>Math.floor(t/e+1e-9);function Ai(e){return e<$i?{level:e?"possible":"easy",clue:"most",able:e}:void 0}function xi(e,t){const o=(n,s)=>({level:n,clue:s,minutes:e,others:t});return e<(t===void 0?gi:Qs)?o("easy","soon"):t!==void 0&&t<Gs?o("easy","alone"):t===void 0||t<Rt?o("possible","few"):o("hard","crowd")}const Vs=.1,Xs=e=>e?Math.min(.06,Vs/e):.01,Zs=.005,Js=(e,t,o,n)=>{const s=t===1?Zs:.001;return e/t>=1-Math.max(s,o)&&e/t<=1+Math.max(s,n)};function Si({amount:e,cash:t,coin:o,withFee:n},s){const a=e/s,r=Xs(t),c=[1,.75,.5,.25].find(i=>Js(a,i,i===1&&!n?r:0,i<1&&n?r:0)),d=n?r:0;if(c&&!ta(e,d)){if(!(o&&Math.abs(a-1)>Zs&&oa(e,d)))return{level:"easy",clue:"number",part:c};if(n)return{level:"possible",clue:"number",part:c}}return Math.abs(a-1)<=.1?{level:"possible",clue:"size"}:void 0}function Ti({amount:e,cash:t,coin:o,withFee:n},s,a){const r=Xs(t),c=Js(e/s,1,Math.min(.06,r*(a+1)),0),d=ta(e,n?r:0)||o&&!n&&oa(e);return c&&!d?{level:"easy",clue:"number",part:"rest"}:void 0}const an=[10,12,...Array.from({length:18},(e,t)=>15+5*t)],Nn=e=>10**(Math.floor(Math.log10(e))-1),ea=(e,t,o)=>{const n=e/Nn(e);return n>=t*(1-1e-9)&&n<=t*(1+o+1e-9)},ta=(e,t=0)=>an.some(o=>ea(e,o,t)),oa=(e,t=0)=>ea(e,Math.floor(e/Nn(e)+1e-6),t);function Eo(e,t,o=!1){if(!(e>0))return 0;const n=Nn(e),s=e/n+1e-9,a=t?o?Math.floor(s):Math.round(s):o?an.findLast(r=>r<=s):an.reduce((r,c)=>Math.abs(c-s)<Math.abs(r-s)?c:r);return Number((a*n).toPrecision(2))}const na=(e,t,o)=>Eo(e*(1-Math.max(.03,o?Vs/o:0)),t,!0),vo=[5,10,25,50],sa=30,aa=e=>e.kind==="in"?fi:yi;function In(e,t=sa){const o=[...e].sort((r,c)=>r.at-c.at),n=o.slice(-t),s=n.some(r=>r.kind==="in")?-1:o.findLastIndex(r=>r.kind==="in");if(s<0)return n;const a=o.slice(s+1,1-t).reduce((r,c)=>r+aa(c),o[s].gone??0);return[{...o[s],...a&&{gone:a}},...n.slice(1)]}function oo(e,...t){const o=new Set(t.map(n=>n.hash));return In([...(e??[]).filter(n=>!n.hash||!o.has(n.hash)),...t])}function ra(e,t){const o=new Map(e.map(a=>[a.hash,a])),n=e.length<sa?-1/0:e[1].at,s=(a,r)=>a.paid&&!r.paid||a.got&&!r.got;return t.filter(a=>a.at>n&&(!o.has(a.hash)||s(a,o.get(a.hash))))}const pt=e=>e.paid?.symbol===ae?"buy":"sell",$t=e=>e.findLast(t=>t.kind==="trade"),bt=e=>e.kind==="trade"||e.open!==!1,rn=e=>e.kind!=="trade",ia=e=>rn(e)&&e.open===void 0,cn=12e4;function ca(e,t,o,n){const{inner:s,outer:a}=di(e,t,Math.min(o,e.at(-1).at)),r=([i,l])=>l.total-i.total,c=([i,l],k)=>n.reduce((E,B)=>B.at>i.at-k&&B.at<=l.at+k?E+aa(B):E,0),d=([i,l])=>n.reduce((k,E,B)=>E.gone&&l.at>E.at&&i.at<(n[B+1]?.at??1/0)?k+E.gone:k,0);return s?Math.max(0,r(s)-c(s,cn)-d(s)):a&&r(a)-c(a,-cn)<Gs?0:void 0}const da=(e,t)=>(e.got?.symbol===t?e.got.amount:0)-(e.paid?.symbol===t?e.paid.amount:0),On=e=>t=>e.reduce((o,n)=>o+da(n,t),0);function Pi(e,t,o,n,s){const a=e.filter(c=>c.there?.[t]!==void 0),r=[a.findLast(c=>c.at<=o),a.find(c=>c.at>=o)].flatMap(c=>{if(!c)return[];const d=n.filter(k=>k.at-cn>c.at||k.at>c.at&&da(k,t)<0),i=s-On(d)(t),l=c.there[t]-i;return l<-.01*i?[]:[Math.max(0,l)]});return r.length?Math.min(...r):void 0}const la=({paid:e,at:t},o)=>{const n=e&&o(e.symbol,t);return n===void 0?void 0:vi(e.amount,n)},ro=e=>e.reduce((t,o)=>t+(o?.amount??0),0),Mi=e=>[e.paid,e.got].find(t=>t?.symbol===ae)?.amount;function Ni(e,t,o,n){const s=[],a=(q,K)=>{if(!q||!bt(q))return;const re=Math.max(0,Math.round((e.at-q.at)/6e4)),z=K(re);z&&s.push({later:e,earlier:q,tie:{minutes:re,...z}})},r=t.filter(bt);a(r.at(-1),q=>q<Qs?{level:"easy",clue:"soon",others:o(r.at(-1).at,e.at)}:void 0);const c=q=>a(q,K=>xi(K,o(q.at,e.at)));if(e.kind!=="in"&&c(r.findLast(q=>q.kind==="in")),e.kind==="out"&&c(r.findLast(q=>q.kind==="trade")),!e.paid)return s;const{symbol:d,amount:i}=e.paid,l={amount:i,cash:Mi(e),coin:d!==ae,withFee:e.withFee},k=t.filter(q=>q.got?.symbol===d),E=t.filter(q=>q.paid?.symbol===d),B=k.filter(q=>q.at>(E.at(-1)?.at??-1/0));for(const q of[...k.map(K=>[K]),B]){const K=Si(l,ro(q.map(re=>re.got)));for(const re of q)a(re,()=>K)}const G=E.length?Ti(l,ro(k.map(q=>q.got))-ro(E.map(q=>q.paid)),E.length):void 0;if(G)for(const q of[...k,...E])a(q,()=>({...G,level:d===ae?"possible":"easy"}));if(d!==ae)for(const q of k)a(q,()=>({level:"possible",clue:"coin"}));const te=la(e,n),Y=te===void 0?void 0:Ai(te);if(Y){const q=k.filter(bt),K=g=>g.length>0&&ro(g.map(f=>f.got))>=Math.min(i,n(d,e.at)),[re,z]=[q.filter(g=>g.kind==="in"),q.filter(g=>g.kind!=="in")],C=[re,...z.map(g=>[g])].filter(K);for(const g of(C.length?C:[q].filter(K)).flat())a(g,()=>Y)}return s}const zn=({tie:e})=>({easy:0,possible:10,hard:20})[e.level]+ki.indexOf(e.clue);function ua(e,t,o,n=()=>{}){const s=e.flatMap((Y,q)=>bt(Y)?Ni(Y,e.slice(0,q),o,n):[]).sort((Y,q)=>zn(Y)-zn(q)),a=new Map(e.map(Y=>[Y,[]]));for(const Y of s)for(const q of[Y.later,Y.earlier])a.get(q).push(Y);const r=(Y,q)=>Y.later===q?Y.earlier:Y.later,c=Y=>{const q=new Set(Y);for(const K of q)for(const re of a.get(K))re.tie.level==="easy"&&q.add(r(re,K));return q},d=Y=>{const q=[{s:t,left:Y,way:[]}],K=[new Set,new Set];K[Y].add(t);for(const{s:re,left:z,way:C}of q){if(re!==t&&rn(re))return C;for(const g of a.get(re)){const[f,N]=[r(g,re),z-{easy:0,possible:1,hard:2}[g.tie.level]];N<0||K[N].has(f)||(K[N].add(f),q.push({s:f,left:N,way:[...C,g]}))}}},i=c(e.filter(Y=>bt(Y)&&rn(Y))),l=new Map;for(const Y of s)Y.tie.level==="easy"&&i.has(Y.later)&&!l.has(Y.later)&&l.set(Y.later,Y);const k=(Y,q)=>{for(const z of q)z.tie.level!=="hard"&&l.set(z.later,z);const K=new Set([t,...q.flatMap(z=>[z.later,z.earlier])]),re=a.get(t).find(z=>z.tie.level==="easy"&&(z.tie.clue==="number"||z.tie.clue==="most"));return{asked:t,level:Y,way:q,clues:l,twin:re,more:[...i].filter(z=>z.kind==="trade"&&!K.has(z)).length,able:la(t,n)}},E=d(0);if(E)return k("easy",E);const B=d(1);if(B)return k("possible",B);const te=[...c([t])].flatMap(Y=>a.get(Y)).filter(Y=>Y.tie.clue==="crowd").sort((Y,q)=>Y.tie.others-q.tie.others)[0];return te?k("hard",[te]):k("possible",[])}function Ii({level:e,way:t,twin:o}){const n=e==="easy"?t[0]:o;if(!n)return;const{clue:s,part:a}=n.tie;return s==="number"?a===1||a==="rest"?"less":void 0:s==="most"?void 0:"wait"}const Oi=300;function Bi(e,t,{marks:o,practice:n,plan:s,have:a=On(e)}={}){const r=In(e,Oi),c=r.filter(bt);if(!s&&c.length===0)return;const d=c.slice(c.findLastIndex(z=>z.kind==="in")+1),i=s?void 0:$t(d)??d.at(-1),l=i??{kind:"trade",...s,at:t},k=n?[]:r,E=(z,C)=>o&&ca(o,z,C,k),B=(z,C)=>o&&Pi(o,z,C,k,n?0:a(z)),G=ua(i?r:[...r,l],l,E,B),te=[...G.way.flatMap(z=>[z.earlier,z.later]),l].filter(z=>z!==l||i),Y=n?[]:["in","out"].filter(z=>te.some(C=>C.kind===z&&ia(C))),q=r.some(z=>z.kind==="in"&&z.open===!1),K=r.findLast(z=>z.kind==="in"&&z.at<=l.at),re=K&&!G.way.some(z=>z.tie.clue==="soon"&&z.earlier===K)?Math.round((l.at-K.at)/6e4):void 0;return{about:i?i.kind==="trade"?"trade":"payment":"now",unsure:Y,within:q,since:re,...G}}const ft=e=>Math.max(1,Mn(e)).toLocaleString("en-US"),dn=e=>`about ${ft(e)==="1"?"one deposit, payment or trade":`${ft(e)} deposits, payments and trades`}`,io=e=>{const[t,o]=e<90?[Math.max(1,e),"minute"]:e<2880?[Math.round(e/60),"hour"]:[Math.round(e/1440),"day"];return`${t} ${o}${t>1?"s":""}`},co=e=>e<90?`${Math.max(1,e)}분`:e<2880?`${Math.round(e/60)}시간`:`${Math.round(e/1440)}일`,ha=({earlier:e,later:t})=>t.kind==="out"?"sent":pt(e)==="buy"&&pt(t)==="sell"?"sold":"traded",xt=({asked:e,able:t,twin:o})=>t!==void 0&&t<Rt&&!o?[e,t]:void 0,Ao=({unsure:e,level:t})=>t==="hard"||!e.length?void 0:e.length>1?"both":e[0],it=e=>e[0].toUpperCase()+e.slice(1),pa=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],ma=["일요일","월요일","화요일","수요일","목요일","금요일","토요일"],ba=e=>`${e}${e%10===1&&e!==11?"st":e%10===2&&e!==12?"nd":e%10===3&&e!==13?"rd":"th"}`,Ne={b:{waitCrowd:"Tell me when I am better hidden",keepSome:"Sell nearly all instead",week:"Let a week pass"},over:{trade:(e,t)=>`Your limit is ${e} per buy, and this one is ${t}.`,day:(e,t,o)=>`Your limit is ${e} per day. You have spent ${t} today, and this buy would make it ${o}.`},later:({side:e,amount:t,share:o})=>e==="buy"?`buy${t===void 0?"":` for ${Ke(t)} ${ae}`}`:`sell${o===void 0?"":` ${o>=100?"all":o===50?"half":`${Number(o.toFixed(2))}%`} of it`}`,span:e=>e<.25?"a few hours":e<.75?"about half a day":e<1.5?"about a day":`about ${Math.round(e)} days`,shortened:"Practice is shortened. A real trade takes about a minute.",when:e=>{const t=`${_e(e.hour)}:${_e(e.minute)}`;return e.every==="day"?`every day around ${t}`:e.every==="week"?`every ${pa[e.weekday??1]} around ${t}`:`every month on the ${ba(e.monthday??1)} around ${t}`},eye:{able:({paid:e},t,o)=>{const n=e?.symbol===ae;return t?`At most ${t} other ${t===1?"person":"people"} can have ${o?"had ":""}${n?`that much ${ae}`:"this much of the coin"} in AnomaPay.`:n?`All other users together ${o?"had":"have"} less ${ae} than this in AnomaPay.`:`Nobody else ${o?"had":"has"} this much of the coin in AnomaPay.`},tips:["Wait two days to a week after each deposit, not before every trade.","Trade round amounts such as 5, 10, 25 or 50.","Keep amounts small. Everyone can see how much of each coin is in AnomaPay, so a large amount stands out.","Do not sell or send exactly what you bought, or exactly half of it.","Choose coins that other users have in AnomaPay, too.","Never send money back to the wallet it came from."],verdict:{trade:{easy:"A stranger could easily link your last trade to you.",possible:"A stranger could narrow your last trade down to a few people.",hard:"Going by time and amount, your last trade is hard to link to you."},payment:{easy:"A stranger could easily link your last payment to your deposit.",possible:"A stranger could narrow your last payment down to a few deposits.",hard:"Going by time and amount, your last payment is hard to link to your deposit."},now:{easy:"If you trade now, a stranger could easily link it to you.",possible:"If you trade now, a stranger could narrow it down to a few people.",hard:"If you trade now, time and amount alone would hardly give you away."}},ask:{trade:"Could a stranger link your last trade to you?",payment:"Could a stranger link your last payment to your deposit?",now:"If you traded now, could a stranger link it to you?"},level:{easy:"Yes, easily.",possible:"They could narrow it down to a few people.",hard:"Hardly, going by time and amount."},head:{easy:"Easy to link to you.",possible:"It can be narrowed down to a few people.",hard:"Hard to link to you."},clue:({earlier:e,tie:t})=>{const o=e.kind==="in"?"came in":pt(e)==="buy"?"you bought":"the sale brought";switch(t.clue){case"most":return t.able?`at most ${t.able} other${t.able===1?"":"s"} there could have had this much`:"nobody else there had this much";case"number":return t.part==="rest"?`all that was left ${e.kind==="in"?"of what came in":"after an earlier trade"}`:`${{1:"exactly as much as",.75:"three quarters of what",.5:"half of what",.25:"a quarter of what"}[t.part]} ${o}`;case"size":return`about as much as ${o}`;case"coin":return"the same coin as in an earlier trade";default:return`${io(t.minutes)} after ${{in:"the deposit",trade:"another trade",out:"a payment"}[e.kind]}${t.clue==="alone"?", almost no other users in between":""}`}},why:e=>{const t=Ao(e);return Ne.eye.reason(e)+(t?` ${Ne.eye.inside[t]}`:"")},inside:{in:"If your money came from another AnomaPay account, a stranger cannot see that it came in.",out:"If the money went to another AnomaPay account, a stranger cannot see that it left.",both:"If the money only went between AnomaPay accounts, a stranger cannot see that."},reason:e=>{const{about:t,unsure:o,within:n,way:[s,...a]}=e,r=xt(e);if(!s)return n?"Your money came from another AnomaPay account. When it was put into that one cannot be seen from here.":"I have not seen money come in, so I cannot compare.";const{earlier:c,later:d,tie:i}=s,l=t!=="now",k=io(i.minutes),E=l?"In between, other users made":"Since the money went in, other users have made";if(i.clue==="crowd")return`${E} ${dn(i.others)}. ${r?Ne.eye.able(...r,l):"Only those that could be mistaken for yours hide you."}`;if(c.kind==="trade"&&d.kind==="out"&&t==="trade")return i.clue==="number"||i.clue==="size"||i.clue==="most"?`What it brought was paid out${o.includes("out")?"":" to an address"} afterwards.`:`${k} later money was paid out${o.includes("out")?"":" to an address"}.`;if(a.length||c.kind!=="in"){const B=`that ${c.kind==="in"?"deposit":c.kind==="out"?"payment":pt(c)==="buy"?"purchase":"sale"} ${a.every(G=>G.tie.level==="easy")?"is easy to link to you":"can be narrowed down to a few people"}`;return i.clue==="most"?`${Ne.eye.able(d,i.able,l)} ${i.able?it(B):`So everyone can tell that ${Ne.eye.same(s)}, and ${B}`}.`:`It ${l?"was":"would be"} ${Ne.eye.clue(s)}, and ${B}.`}switch(i.clue){case"most":return`${Ne.eye.able(d,i.able,l)} Waiting does not help against that${d.paid?.symbol===ae?", a smaller amount does":""}.`;case"number":return`It ${l?"took":"would take"} ${Ne.eye.clue(s)}. A number like that can be found again, however long you wait.`;case"soon":return l?`It came only ${k} after the money went in.`:`The money went in only ${k} ago.`;case"alone":return l?`It came ${k} after the money went in, and as far as I can count, almost nobody else used AnomaPay in between.`:`The money went in ${k} ago, and as far as I can count, almost nobody else has used AnomaPay since.`;case"few":return i.others===void 0?`How many other users ${l?"were active in between":"have been active since the money went in"} is not known right now.`:`${E} only ${dn(i.others)}. That is not many.`;default:return`It ${l?"was":"would be"} ${Ne.eye.clue(s)}, and that is a hint.`}},more:e=>e===1?"One other trade is easy to link to you.":`${e} other trades are easy to link to you.`,same:e=>({sold:"buyer and seller are the same person",traded:"both trades are by the same person",sent:"the payment and that trade are by the same person"})[ha(e)],twin:e=>`${e.tie.clue==="most"?Ne.eye.able(e.later,0,!1).slice(0,-1):`This is ${Ne.eye.clue(e)}`}, so everyone can tell that ${Ne.eye.same(e)}.`,short:e=>{const{level:t,way:o,twin:n}=e,s=n&&t!=="easy"?Ne.eye.twin(n):"";if(!o.length)return[s,""];const a=Ne.eye.head[t];return t==="hard"?[a,s?`But ${s[0].toLowerCase()}${s.slice(1)}`:xt(e)?Ne.eye.able(...xt(e),!1):""]:[a,[Ne.eye.provided(e),s||Ne.eye.brief(o[0])].filter(Boolean).join(" ")]},provided:e=>{const t=Ao(e);return t?{in:"Only if your money came from an ordinary address.",out:"Only if the money went to an ordinary address.",both:"Only if ordinary addresses were at the other end."}[t]:""},brief:e=>{const{earlier:t,later:o,tie:n}=e;return n.clue==="most"?Ne.eye.able(o,n.able,!1):t.kind!=="in"||n.clue==="number"||n.clue==="size"?`${it(Ne.eye.clue(e))}.`:n.clue==="soon"?`The money went in only ${io(n.minutes)} ago.`:n.clue==="alone"?"Almost nobody else has used AnomaPay since the money went in.":n.others===void 0?"Other users since then cannot be counted right now.":`Only about ${ft(n.others)} deposits, payments and trades by others since the money went in.`},unreal:e=>`If this were real money${e===void 0?"":`, put in ${io(e)} ago`}:`,supposed:(e,t)=>`${Ne.eye.unreal(t)} ${e[0].toLowerCase()}${e.slice(1)}`}},Kn=({paid:e},t)=>e?.symbol===ae?`다른 이용자들이 AnomaPay에 넣어 둔 ${ae}를 다 합쳐도 이보다 ${{now:"적습니다.",then:"적었습니다.",so:"적어서"}[t]}`:`이 코인을 이만큼 가진 다른 이용자가 AnomaPay에 ${{now:"없습니다.",then:"없었습니다.",so:"없어서"}[t]}`,Oe={b:{waitCrowd:"더 잘 숨을 때 알림 받기",keepSome:"거의 전부 팔기",week:"일주일 뒤로 건너뛰기"},over:{trade:(e,t)=>`지금 한도는 한 번에 ${e}인데, 이번 주문은 ${t}입니다.`,day:(e,t,o)=>`지금 한도는 하루에 ${e}입니다. 오늘 이미 ${t}를 썼고, 이번 것까지 하면 ${o}가 됩니다.`},later:({side:e,amount:t,share:o})=>e==="buy"?`${t===void 0?"":`${Ke(t)} ${ae}로 `}구매`:`${o===void 0?"":`${o>=100?"전부":o===50?"절반":`${Number(o.toFixed(2))}%`} `}판매`,span:e=>e<.25?"몇 시간":e<.75?"12시간쯤":e<1.5?"하루쯤":`${Math.round(e)}일쯤`,shortened:"연습이라 짧게 줄였습니다. 진짜 거래는 1분쯤 걸립니다.",when:e=>{const t=`${_e(e.hour)}:${_e(e.minute)}`;return e.every==="day"?`매일 ${t}쯤`:e.every==="week"?`매주 ${ma[e.weekday??1]} ${t}쯤`:`매달 ${e.monthday??1}일 ${t}쯤`},eye:{able:(e,t,o)=>`${o?"그때 ":""}${t?`AnomaPay에 ${e.paid?.symbol===ae?`${ae}를`:"이 코인을"} 이만큼 ${o?"가지고 있던":"가진"} 다른 이용자는 많아야 ${t}명입니다.`:Kn(e,o?"then":"now")}`,tips:["입금하면 이틀에서 일주일쯤 두었다가 거래하세요. 입금할 때마다 한 번만 기다리면 됩니다.","5, 10, 25, 50처럼 딱 떨어지는 수로 거래하세요.","금액을 작게 하세요. AnomaPay에 있는 돈은 누구나 볼 수 있어서, 큰 금액은 눈에 띕니다.","팔거나 보낼 때, 산 수량 그대로나 딱 절반은 피하세요.","다른 이용자들도 AnomaPay에 가지고 있는 코인을 고르세요.","돈이 온 지갑으로는 되돌려 보내지 마세요."],verdict:{trade:{easy:"마지막 거래는 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"마지막 거래는 누가 했는지 남이 몇 사람으로 좁힐 수 있습니다.",hard:"마지막 거래는 시각과 금액만으로는 누가 했는지 알기 어렵습니다."},payment:{easy:"마지막 송금은 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"마지막 송금은 누가 했는지 남이 몇 사람으로 좁힐 수 있습니다.",hard:"마지막 송금은 시각과 금액만으로는 누가 했는지 알기 어렵습니다."},now:{easy:"지금 거래하면 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"지금 거래하면 누가 했는지 남이 몇 사람으로 좁힐 수 있습니다.",hard:"지금 거래해도 시각과 금액만으로는 누가 했는지 알기 어렵습니다."}},ask:{trade:"마지막 거래를 누가 했는지 남이 알 수 있을까요?",payment:"마지막 송금을 누가 했는지 남이 알 수 있을까요?",now:"지금 거래하면 누가 했는지 남이 알 수 있을까요?"},level:{easy:"네, 쉽게 알 수 있습니다.",possible:"몇 사람으로 좁힐 수 있습니다.",hard:"시각과 금액만으로는 알기 어렵습니다."},head:{easy:"누군지 남이 쉽게 알 수 있습니다.",possible:"누군지 남이 몇 사람으로 좁힐 수 있습니다.",hard:"누군지 남이 알기 어렵습니다."},clue:({earlier:e,tie:t})=>{const o=e.kind==="in"?"들어온 금액":pt(e)==="buy"?"산 수량":"판매 금액",n=o==="산 수량"?"수량":"금액";switch(t.clue){case"most":return t.able?`이만큼 가진 다른 이용자는 많아야 ${t.able}명`:"이만큼 가진 다른 이용자가 없음";case"number":return t.part==="rest"?`${e.kind==="in"?"들어온 금액에서":"앞선 거래 뒤"} 남은 것 전부`:`${o}${{1:" 그대로",.75:"의 4분의 3",.5:"의 딱 절반",.25:"의 4분의 1"}[t.part]}`;case"size":return`${o}과 비슷한 ${n}`;case"coin":return"전에 거래한 것과 같은 코인";default:return`${{in:"입금",trade:"다른 거래",out:"송금"}[e.kind]} ${co(t.minutes)} 뒤${t.clue==="alone"?", 다른 이용자가 거의 없던 때":""}`}},why:e=>{const t=Ao(e);return Oe.eye.reason(e)+(t?` ${Oe.eye.inside[t]}`:"")},inside:{in:"다른 AnomaPay 계좌에서 온 돈이라면, 들어온 것이 남에게 보이지 않습니다.",out:"다른 AnomaPay 계좌로 보낸 돈이라면, 나간 것이 남에게 보이지 않습니다.",both:"AnomaPay 계좌끼리 주고받은 돈이라면 남에게 보이지 않습니다."},reason:e=>{const{about:t,unsure:o,within:n,way:[s,...a]}=e,r=xt(e);if(!s)return n?"다른 AnomaPay 계좌에서 온 돈입니다. 그 계좌에 언제 들어갔는지는 여기서 알 수 없습니다.":"들어온 돈을 본 적이 없어서 비교할 수 없습니다.";const{earlier:c,later:d,tie:i}=s,l=t!=="now",k=co(i.minutes),E=l?"그사이":"돈이 들어간 뒤로";if(i.clue==="crowd")return`${E} 다른 이용자들의 입금, 송금, 거래가 ${ft(i.others)}건쯤 있었습니다. ${r?Oe.eye.able(...r,l):"그중 비슷해 보이는 것만 숨는 데 도움이 됩니다."}`;if(c.kind==="trade"&&d.kind==="out"&&t==="trade")return i.clue==="number"||i.clue==="size"||i.clue==="most"?`그 거래로 받은 돈이 그 뒤${o.includes("out")?"에":" 어떤 주소로"} 나갔습니다.`:`${k} 뒤에${o.includes("out")?"":" 어떤 주소로"} 돈이 나갔습니다.`;if(a.length||c.kind!=="in"){const B=`그 ${c.kind==="in"?"입금은":c.kind==="out"?"송금은":pt(c)==="buy"?"구매는":"판매는"} 누가 했는지 남이 ${a.every(G=>G.tie.level==="easy")?"쉽게 알 수 있습니다":"몇 사람으로 좁힐 수 있습니다"}.`;return i.clue==="most"?`${Oe.eye.able(d,i.able,l)} ${i.able?"":`그래서 ${Oe.eye.same(s)}은 누구나 알 수 있고, `}${B}`:`${Oe.eye.clue(s)}입니다. ${B}`}switch(i.clue){case"most":return`${Oe.eye.able(d,i.able,l)} 기다려도 달라지지 않습니다.${d.paid?.symbol===ae?" 금액을 줄여야 합니다.":""}`;case"number":return`${Oe.eye.clue(s)}입니다. 그런 숫자는 아무리 오래 기다려도 다시 찾아낼 수 있습니다.`;case"soon":return l?`돈이 들어가고 겨우 ${k} 뒤였습니다.`:`돈이 들어간 지 겨우 ${k} 됐습니다.`;case"alone":return l?`돈이 들어가고 ${k} 뒤였는데, 세어 보니 그사이 AnomaPay를 쓴 다른 이용자가 거의 없습니다.`:`돈이 들어간 지 ${k} 됐고, 세어 보니 그 뒤로 AnomaPay를 쓴 다른 이용자가 거의 없습니다.`;case"few":return i.others===void 0?`${E} 다른 이용자가 얼마나 있었는지 지금은 알 수 없습니다.`:`${E} 다른 이용자들의 입금, 송금, 거래는 ${ft(i.others)}건쯤밖에 없었습니다.`;default:return`${Oe.eye.clue(s)}이라서 단서가 됩니다.`}},more:e=>`다른 거래 ${e}건은 누가 했는지 남이 쉽게 알 수 있습니다.`,same:e=>({sold:"산 사람과 판 사람이 같다는 것",traded:"두 거래를 같은 사람이 했다는 것",sent:"그 거래를 한 사람이 보냈다는 것"})[ha(e)],twin:e=>{const t=Oe.eye.clue(e);return`${e.tie.clue==="most"?Kn(e.later,"so"):`${t}${/전부$|그대로$/.test(t)?"라서":"이라서"}`}, ${Oe.eye.same(e)}은 누구나 알 수 있습니다.`},short:e=>{const{level:t,way:o,twin:n}=e,s=n&&t!=="easy"?Oe.eye.twin(n):"";if(!o.length)return[s,""];const a=Oe.eye.head[t];return t==="hard"?[a,s?`다만 ${s}`:xt(e)?Oe.eye.able(...xt(e),!1):""]:[a,[Oe.eye.provided(e),s||Oe.eye.brief(o[0])].filter(Boolean).join(" ")]},provided:e=>{const t=Ao(e);return t?{in:"보통 주소에서 온 돈일 때만 그렇습니다.",out:"보통 주소로 보낸 돈일 때만 그렇습니다.",both:"보통 주소와 주고받은 돈일 때만 그렇습니다."}[t]:""},brief:e=>{const{earlier:t,later:o,tie:n}=e;return n.clue==="most"?Oe.eye.able(o,n.able,!1):t.kind!=="in"||n.clue==="number"||n.clue==="size"?`${Oe.eye.clue(e)}입니다.`:n.clue==="soon"?`돈이 들어간 지 ${co(n.minutes)}밖에 안 됐습니다.`:n.clue==="alone"?"돈이 들어간 뒤로 다른 이용자가 거의 없습니다.":n.others===void 0?"그 뒤로 다른 이용자가 얼마나 있었는지 지금은 알 수 없습니다.":`돈이 들어간 뒤로 다른 이용자들의 입금, 송금, 거래는 ${ft(n.others)}건쯤밖에 없었습니다.`},unreal:e=>`${e===void 0?"":`${co(e)} 전에 넣은 `}진짜 돈이라면:`,supposed:(e,t)=>`${Oe.eye.unreal(t)} ${e}`}},Be={en:Ne,ko:Oe},fa={maxPerTrade:100,maxPerDay:300,stopLossPct:10,takeProfitPct:50},ln={maxPerTrade:[30,50,100,300],maxPerDay:[100,300,500,1e3],stopLossPct:[5,10,20,30],takeProfitPct:[20,50,100,200]},ya=(e,t)=>Object.hasOwn(ln,e)&&(t===null||typeof t=="number"&&t>0&&(e==="stopLossPct"?t<100:t<=1e6));function Ei(e,t){const o=t.normalize("NFKC").trim().toLowerCase().replace(/(?<=\d),(?=\d{3}(?!\d))/g,""),[,n,s,a]=/^(?:[-+−]\s?)?(\$?)\s?(\d+(?:\.\d+)?)\s?(%|\$|usdt|usd|dollars?|bucks?|percent|pct|달러|불|퍼센트|프로)?$/.exec(o)??[];if(s===void 0)return;const r=a!==void 0&&/^(?:%|percent|pct|퍼센트|프로)$/.test(a);return(e==="maxPerTrade"||e==="maxPerDay"?r:n!==""||a!==void 0&&!r)?void 0:Number(s)}function Gn(e,t,o){const n=(s,a)=>a!==null&&s-a>.001;if(n(t,e.maxPerTrade))return{rule:"maxPerTrade",limit:e.maxPerTrade};if(n(o+t,e.maxPerDay))return{rule:"maxPerDay",limit:e.maxPerDay}}const Qn=1e-9,Ci=.05;function Li(e,t,o){const n=[];for(const s of t){const a=o(s.symbol);if(a===void 0||s.amount<=0||s.cost<Ci)continue;const r=s.amount*a,c=(r/s.cost-1)*100,d={symbol:s.symbol,cost:s.cost,value:r,changePct:c};e.stopLossPct!==null&&!s.alerted&&c<=Qn-e.stopLossPct?n.push({line:"stop",...d}):e.takeProfitPct!==null&&!s.cheered&&c>=e.takeProfitPct-Qn&&n.push({line:"profit",...d})}return n}function Di(e,t,o){return t.flatMap(n=>{const s=o(n.symbol);if(s===void 0||n.cost<=0)return[];const a=(n.amount*s/n.cost-1)*100;return n.alerted&&a>-(e.stopLossPct??0)/2?[{symbol:n.symbol,line:"stop"}]:n.cheered&&a<(e.takeProfitPct??0)/2?[{symbol:n.symbol,line:"profit"}]:[]})}function Yt(e,t){const o=e.filter(a=>a.symbol!==t.symbol),n=e.find(a=>a.symbol===t.symbol)??{symbol:t.symbol,amount:0,cost:0};if(t.side==="buy")return[...o,{symbol:t.symbol,amount:n.amount+t.amount,cost:n.cost+t.cash,alerted:!1,cheered:!1}];const s=Math.max(0,n.amount-t.amount);return s<=n.amount*1e-9?o:[...o,{...n,amount:s,cost:n.cost*(s/n.amount)}]}const wa=10*6e4,Ui={account:void 0,cash:0,trail:void 0,syncedAt:void 0,extent:void 0,waitingTold:void 0,going:void 0,waitForCrowd:void 0,waitLonger:void 0,putOff:void 0,unsaid:void 0},ji=50,Wi=7*864e5;class Fi{data={users:{},orders:{}};leaving=[];save(){}settle(){}wasOff(t){return!1}erase(){return!0}meet(t){const o=this.user(t);return this.has(t)||(this.data.users[String(t)]=o,this.save()),o}user(t){return this.has(t)?this.data.users[String(t)]:{id:t,rules:{...fa},cash:0,positions:[],spent:[]}}update(t,o){const n=this.user(t);return o(n),this.has(t)&&this.save(),n}has(t){return Object.hasOwn(this.data.users,String(t))}whenLeaving(t){this.leaving.push(t)}remove(t){delete this.data.users[String(t)];for(const o of Object.values(this.data.orders))o.userId===t&&delete this.data.orders[o.id];for(const o of this.leaving)o(t);return this.erase()}dropAccount(t){for(const o of Object.values(this.data.orders))o.userId===t&&!o.practice&&delete this.data.orders[o.id];return Object.assign(this.user(t),Ui,{positions:[]}),this.erase()}users(){return Object.values(this.data.users)}putOrder(t){if(!this.has(t.userId))return;this.data.orders[t.id]=t;const o=Object.values(this.data.orders).filter(n=>n.userId===t.userId&&n.id!==t.id).sort((n,s)=>s.createdAt-n.createdAt);for(const{id:n}of o.slice(ji-1))delete this.data.orders[n];this.save()}dropOldOrders(t){const o=Object.values(this.data.orders).filter(n=>t-n.createdAt>Wi);if(o.length){for(const{id:n}of o)delete this.data.orders[n];this.save()}}order(t){return Object.hasOwn(this.data.orders,t)?this.data.orders[t]:void 0}count(t,o=1){this.data.counts={...this.data.counts,[t]:this.counted(t)+o}}counted(t){return this.data.counts?.[t]??0}get settings(){return this.data.settings}keepSettings(t){this.data.settings=t,this.save()}awaits(t){return(this.user(t).going??[]).some(o=>o.state==="handed"||o.state==="going"||o.state==="unknown")}pending(t){return Object.values(this.data.orders).filter(o=>o.userId===t&&o.status==="pending")}updateOrder(t,o){const n=this.order(t);n&&(o(n),this.save())}}const Ri=()=>Ds(9),Vn=()=>Ds(4),ze="+",Bn=(e,t)=>({buttons:[[e,t]],yes:e.data,no:t.data}),ga=e=>[...e].reduce((t,o)=>t+(/\p{Script=Hangul}|\p{Extended_Pictographic}/u.test(o)?2:1),0);function un(e){const t=[];for(const o of e){const n=t.at(-1);n?.length===1&&[...n,o].every(s=>ga(s.text)<=18)?n.push(o):t.push([o])}return t}const Yi=(e,t)=>Array.from({length:Math.ceil(e.length/t)},(o,n)=>e.slice(n*t,(n+1)*t)),$a=(e,t)=>Promise.race([Promise.resolve(t).catch(()=>{}),new Promise(o=>void setTimeout(()=>o(void 0),e).unref?.())]),St=wa/6e4,Tt=e=>`██████ (${e})`,ce=e=>`${Ke(e)} USDT`,le=e=>Z(e.shelf==="stock"?`${e.name} (${e.symbol})`:e.short===e.name?e.short:`${e.name} (${e.short})`),xo=(e,t)=>Z(Ws(e,t)),So=e=>ga(Te(e))>12?e.short:Te(e),ka=e=>e.slice(0,3).map(t=>Z(Te(t))).join(", "),Re=e=>`${gt.cash(e)} USDT`,To=(e,t)=>Z(`${gt.amount(e)} ${t.short}`),Pt=e=>ce(Math.ceil(e*100*(1-1e-12))/100),Qt=e=>e<.02?Number((e*100).toPrecision(2)):Math.round(e*100),lt=e=>Xe(Math.abs(e)).replace("+",""),va=(e,{symbol:t})=>/\d/.test(e)||["en","ko"].flatMap(o=>[t,rt(t,o).short,rt(t,o).name]).some(o=>e.toLowerCase().includes(o.toLowerCase())),Po={en:"My disk does not take the change at the moment, so an older copy is still there. I try again every minute until it is gone.",ko:"지금 제 디스크에 쓸 수가 없어서 예전 사본이 아직 남아 있습니다. 지워질 때까지 1분마다 다시 해 보겠습니다."},Mt={en:e=>`1. In the wallet: Settings → Manage accounts → Open another account.
2. Open ${e?"the old one":"this one"} again: Settings → Other accounts on this phone.
3. Press “Send”, choose “My other account on this phone” and send everything, coin by coin.`,ko:e=>`1. 지갑에서 설정 → 계좌 관리 → 새 계좌 하나 더 만들기를 누르세요.
2. 설정 → 이 폰의 다른 계좌에서 ${e?"전에 쓰던":"이"} 계좌를 다시 여세요.
3. “보내기”를 누르고 “이 폰의 내 다른 계좌”를 골라, 코인을 하나씩 전부 보내세요.`},Hi=300*864e5,hn=(e,t,o,n=e)=>to(o,{timeZone:t,...n-e>Hi&&{year:"numeric"},month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(e),qi=(e,t,o,n)=>t?hn(e,t,o,n):`<tg-time unix="${Math.floor(e/1e3)}" format="Dt">${hn(e,"UTC",o,n)} UTC</tg-time>`,_i=(e,t,o)=>to(o,{timeZone:t,timeZoneName:"long"}).formatToParts(e).find(n=>n.type==="timeZoneName").value,Mo={en:`

Try <code>buy $10 PEPE</code>, <code>sell all PEPE</code> or <code>balance</code>.`,ko:`

<code>페페 10달러 사</code>, <code>페페 전부 팔아</code>, <code>잔고</code>처럼 보내 보세요.`},ut=({paid:e,got:t})=>`${it(Z(e))} → ${Z(t)}`,st={b:{...Be.en.b,tryIt:"🧪 Try it with pretend money",openReal:"Open a real account",otherLang:"한국어",buy:"Buy",sell:"Sell",balance:"Balance",eye:"What others see",alerts:"Price alerts",plans:"Scheduled buys",add:"Deposit",out:"Send",more:"More",settings:"Settings",help:"Help",wallet:"Open my wallet",menu:"← Menu",back:"← Back",practiceOn:"🧪 Practice",practiceOff:"Leave practice",topUp:"+100 pretend USDT",approve:"Approve",approveOnPhone:"Approve in my wallet",cancel:"Cancel",again:"Try again",words:"Write down my 24 words",moveIn:"Move it into my hidden account",openDeposit:"Open the deposit screen",openSend:"Open the send screen",eyeOnPhone:"Open in my wallet",search:"Find my address",publicRecord:"Public record",chart:"Chart",sellAll:"Sell all",sellHalf:"Sell half",keep:"Keep it",skip:"Skip this time",buyNow:"Buy now",onceMore:"Buy once more",stopPlan:"Delete this schedule",alertMe:"Alert me instead",newAlert:"+ New alert",newPlan:"+ New scheduled buy",memes:"Memecoins",stocks:"Stocks",coins:"Coins",all:"All",most:"Nearly all",tradeList:"What can I trade?",changeLimit:"Change my limits",lines:"When a coin falls or rises",perTrade:"Per buy",perDay:"Per day",fall:"When it falls",rise:"When it rises",noLimit:"No limit",off:"Off",cover:"Cover amounts",uncover:"Show amounts openly",stopWaiting:"Stop waiting",waitMore:"Tell me again then",putOff:"Open the order I put off",notNow:"Not now",wasMe:"It was me",notMe:"That was not me",forget:"Delete everything",myData:"Delete my data",yes:"Yes, that is right",no:"No",up:e=>`Up ${e}%`,down:e=>`Down ${e}%`,claudeNow:"Ask Claude",claudeNo:"No, thanks",claudeOn:"Let Claude help",claudeOff:"Stop asking Claude",questions:"Questions",moreQuestions:"More questions",history:"Open my history"},buyFor:e=>`Buy for ${ce(e)}`,planFor:e=>`Schedule ${ce(e)}`,practiceTag:`🧪 <i>Practice</i>

`,start:(e,t,o)=>`<b>Everyone sees the trade. Not who made it.</b>

You trade on BNB Chain inside AnomaPay, a private payment system. An ordinary trading bot puts your wallet address into the public record. This one does not.

• ${t} memecoins, ${o} stock tokens, gold and other coins
• I tell you how well you are hidden
• I watch prices and speak first
• Nothing moves until you approve it
• What it costs you is time: a minute per trade, and new money should rest for two days to a week`+(e?`

<i>This copy of the bot runs in practice mode only.</i>`:""),noAccount:"You have no account here yet. Open a real one, or try it with pretend money first.",practiceOn:e=>`🧪 <b>Practice is on</b>

You have ${gt.cash(e)} pretend USDT. Prices are real, the money is not, and nothing is really bought or sold.

Tap a coin to buy it, or type <code>buy $10 PEPE</code>.`,weekPassed:`⏩ <b>A week has passed</b>, in practice only.

`,practiceToppedUp:e=>`You now have ${gt.cash(e)} pretend USDT.`,practiceOff:"Practice is off. Your pretend money stays where it is: send <code>practice</code> to go back.",code:e=>`🔗 <b>Your number</b>: <code>${e}</code>

Type it on the page that you have just opened from this chat. That connects the account there with this chat. The number is good for ten minutes.

If you have not opened a page just now, do nothing.`,accountOpen:`✅ <b>Your account is open (step 1 of 3)</b>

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
<code>sell half PEPE at 2x</code>: I will ask you when the price is there
<code>alert BNB above 1000</code>
<code>buy $5 BNB every day at 9</code>

Or just a word: <code>balance</code>, <code>others see</code>, <code>deposit</code>, <code>send</code>, <code>limits</code>, <code>coins</code>, <code>practice</code>

I can only look and ask. An order goes out when you approve it in your wallet.

Telegram keeps chats with bots on its servers, so it could read this one.`+e+`

<i>Unofficial and open source, not made by Anoma, AnomaPay, Binance or Telegram. The bot takes no fee; AnomaPay does.</i>`,unclear:`I did not understand that.${Mo.en}`,noWord:e=>`“${Z(e)}” is not a coin on AnomaPay’s list, and not a word I know.${Mo.en}`,noAddress:(e,t)=>`${Z(e)} is not the address of a coin on AnomaPay’s list, so there is nothing to trade there.${t?`

If it belongs to somebody you want to pay, open “Send” in your wallet and paste it.`:""}`,noLink:"I do not know the coin behind that link, so it is probably not on AnomaPay’s list. To be sure, type its name.",noToken:e=>`${e?`“${Z(e)}” is not`:"That is not"} on AnomaPay’s list, so it cannot be traded there.`,notTradable:e=>`${Z(e)} can be held and sent inside AnomaPay, but not traded there right now.`,cashToken:"USDT is the money you trade with. Which coin would you like to buy or sell?",noAmount:"How much? For example <code>buy $10 PEPE</code> spends 10 USDT, and <code>alert PEPE -10%</code> waits for a 10% fall.",oneAtATime:`One order at a time, please: one coin, bought with USDT or sold for USDT.

For example <code>sell all PEPE</code>, and when that is done <code>buy $20 Tesla</code>.`,onlyUsdt:"All amounts are in USDT. One USDT is about one dollar, so <code>buy $10 PEPE</code> spends about 10 dollars.",onlyTimes:`I can ask you to buy one coin for a fixed amount, every day, every week or every month (from the 1st to the 28th). Nothing else runs on a schedule.

<code>buy $5 BNB every day at 9</code>
<code>buy $20 Tesla every Monday at 8pm</code>
<code>buy $50 gold every month on the 15th</code>`,alone:"I never trade by myself. I can tell you when a price is reached, and then you decide. Type for example <code>alert BNB above 1000</code>.",unsure:e=>`<b>Did I read that right?</b>

${e}`,wish:{buy:(e,t)=>`Buy ${le(e)} for ${ce(t)}`,sell:(e,t)=>`Sell ${t>=1?"all":`${Number((t*100).toFixed(1))}%`} of your ${le(e)}`},oddWords:e=>`

Words I do not know: ${e.slice(0,5).map(t=>`“${Z(t.slice(0,30))}”`).join(", ")}`,readByClaude:`

<i>I could not read your sentence, so Claude read it for me.</i>`,claudeToo:`

<i>I asked Claude as well. That did not help.</i>`,claudeAsk:`

May I ask Claude, an AI made by Anthropic, when I cannot read a sentence? Only that sentence goes there, exactly as you typed it, without your name or account. You can change this under Help.`,claudeOn:e=>`From now on I ask Claude when I cannot read a sentence.${e?" Please type yours again.":""}`,claudeOff:"All right. Nothing you type goes to Claude.",helpClaude:e=>`

<blockquote expandable><b>${e?"A sentence I cannot read goes to Claude":"May a sentence I cannot read go to Claude?"}</b>
Claude is an AI made by Anthropic. ${e?"Only that sentence goes there":"If you allow it, only that sentence goes there"}, just as you typed it, without your name or account. What looks like secret words, a key or an address never does.</blockquote>`,typedYes:e=>`Please press “${e}” below. A typed yes does not count, so that nothing happens by mistake.`,typedYesTo:"If something is waiting for your yes, please press its button. A typed yes does not count, so that nothing happens by mistake.",nothingOpen:`No order is waiting, so nothing will be traded.

Price alerts and scheduled buys can be stopped in their lists.`,tooLate:"It is already on its way and cannot be stopped. I will tell you here when it is done.",thanks:"You are welcome.",secret:(e,t,o)=>`🔒 <b>That looked like ${e==="words"?"secret words":"a secret key"}. ${t?"I deleted your message":"Please delete your message"}${o?"s":""}${t?"":" now"}</b>

I kept nothing. But chats with bots pass through Telegram’s servers, so ${e==="words"?"they":"it"} may no longer be secret.${e==="key"?`

If it was only the number of a transaction, all is well.`:""}

<b>If ${e==="words"?"they belong":"it belongs"} to an account of yours, move your money to a new one:</b>
${Mt.en(!0)}

Type such a secret only in the wallet itself. I never ask for it.`,maybeWords:`I did not understand that. Try <code>buy $10 PEPE</code> or <code>balance</code>.

If these were secret words of an account, delete your message now and type them only in the wallet itself. I passed nothing on.`,oldButton:"That button no longer works.",pressIt:"Please press this button. Typing it does not open anything.",tooFast:"That was a lot at once. Please try again in a few seconds.",onlyText:"I can only read text. Type for example <code>buy $10 PEPE</code>, or tap Menu.",yourId:e=>`Your Telegram ID is <code>${e}</code>. If you run this bot, put it into OPERATOR_CHAT_ID to be told when something breaks.`,questions:`<b>Questions</b>

Tap one, or just type yours.`,asks:{what:"What is this bot?",instead:"Why not AnomaPay’s app?",private:"Is it private?",wait:"When should I trade?",safe:"Is my money safe?",words:"If I lose my phone",cost:"What does it cost?",time:"How long it takes",where:"Who can use it?",gone:"If it all stops",stocks:"Are stocks real?",advice:"What should I buy?",history:"My history"},answers:{what:`<b>What is this bot?</b>

A trading bot that does not give away who trades. Your trades run inside AnomaPay, a private payment system by Anoma: everyone can see them in the public record, but not whose they are. Each time I tell you how well you are hidden, and I speak first when a price moves.

I am unofficial and open source, not made by Anoma, AnomaPay, Binance or Telegram. All of the code is public:
${ht.replace("https://","")}`,instead:`<b>Why not AnomaPay’s own app?</b>

You can trade privately there, too. Here you also hear, before you approve, how easily a stranger could tell that the trade is yours, and what would hide you better. I watch your hidden balance and speak first. And an order is one line of chat.

Your account from there does not open here. But you can send money from it to your AnomaPay address here (in the wallet’s settings), and a stranger sees nothing of that.`,private:`<b>Can others tell that it was me?</b>

Not from the public record. It shows which coin, how much and when, but not who.

They can still guess, for example when you trade right after your money came in. “What others see” tells you how easy that is.

AnomaPay’s servers see each trade and your IP address, but get no name. I see your balance and your trades, to warn you in time. Telegram could read this chat.`,wait:`<b>Why wait, and how long?</b>

Everyone can see your deposit and its time. A trade minutes later looks like yours. Once other users have been active in between, it could be one of theirs, too. At the moment it takes two days to a week until that is hard to tell.

You wait once per deposit, not before every trade. You can also trade at once: then I say before you approve that it is easy to link to you.`,safe:`<b>Can you take my money?</b>

No. The key that moves money is on your phone. I only have view-only keys: I can look, but not pay. I look because I could not warn you by myself otherwise. If you would rather not have that, use the wallet alone, in a browser. It still warns you before each trade.

Still, start with very little. This is new and nobody has audited it. And someone who breaks into my server could show you a false wallet the next time you open it here, and that one could take your money.`,words:`<b>What if I lose my phone?</b>

Your 24 words bring everything back: open the wallet on a new phone and press “Restore with 24 words”. Without them nobody can do that, not even I.

You find them in the wallet’s settings. Write them on paper, and never type them into a chat.`,cost:`<b>What does it cost?</b>

I take nothing. AnomaPay takes a fee for carrying out a trade: about 0.03 USDT when we traded for real. The price can also be a little worse than the market’s. The wallet shows both before you approve. After that you get what it says, at most half a percent less, or nothing is traded and your money stays.

Your first deposit also costs a network fee: about a cent, in BNB.`,time:`<b>How long does a trade take?</b>

About a minute. That is how long AnomaPay needs to hide who did it, so I am not for racing others to a coin.

You can close the wallet meanwhile. I will tell you here when it is done.`,where:`<b>Who can use it?</b>

Adults (18+), for personal use, wherever AnomaPay serves. It does not serve the United States, for example. Practice works everywhere.

Nobody asks for a name, an email or papers.

Telegram allows bots like me as long as their screens open in the phone’s browser and not inside Telegram.`,gone:`<b>What if it all stops?</b>

If I stop: your money is in AnomaPay, not with me. Your 24 words open the same account in any browser, without me. Without them it would be out of reach, because only a page that I open can get at the key on your phone.

If AnomaPay stops: nobody can trade or take money out until it runs again. In November 2026 it froze accounts for a time while a fault was being repaired. Put in only what you can wait for.`,stocks:`<b>Are the stock tokens real shares?</b>

Not the share itself: what you hold is a token. Anoma says that each is backed by one real share, kept by a custodian.

You buy and sell them here like any coin: for USDT, and without your address in the record.`,advice:`<b>What should I buy?</b>

That is for you to decide. I give no advice, and I do not know where a price goes.

I can show you what there is to trade, and tell you when a price moves.`,history:`<b>Where is my history?</b>

In the wallet, under “History”: every deposit, payment and trade, with its time.

For your own records, or for taxes, you can copy it there as a table.`},aboutCoin:(e,t)=>`${e.emoji} <b>${le(e)}</b>
${t===void 0?"No price at the moment":`Price now ${$e(t)} USDT`}

${e.shelf==="stock"?`A token, not the share itself. Anoma says that each is backed by one real share, kept by a custodian.

`:""}I can tell you the price, and when it moves. Whether it is worth buying is for you to decide.`,list:(e,t,o)=>`<b>What you can trade</b>

<b>Memecoins</b>
${e}

<b>Stock tokens</b>
${t}

<b>Coins</b>
${o}

You buy and sell everything with USDT on BNB Chain.`,pickCoin:e=>`<b>What would you like to buy${e===void 0?"":` for ${ce(e)}`}?</b>
Tap one, or paste the contract address of a coin.`,pickAlertCoin:"🔔 <b>Which coin should I watch?</b>",pickWay:(e,t)=>`${e.emoji} <b>${le(e)}</b>

Shall I tell you when it has risen by ${t}%, or when it has fallen by ${t}%?`,pickAlertLine:(e,t)=>`${e.emoji} <b>${le(e)}</b>
Price now ${$e(t)} USDT

How far must it move before I tell you? Tap one, or type a price or a percentage.`,pickPlanCoin:"🗓️ <b>What would you like to buy regularly?</b>",pickPlanAmount:e=>`${e.emoji} <b>${le(e)}</b>

How much each time? Tap an amount, or type your own.`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${ce(t)} of ${le(e)}</b>

How often should I ask? For another time, type for example <code>buy $${Ke(t)} ${Z(e.short)} every Friday at 21:30</code>.`,orMany:(e,t,o)=>`

I read ${Ze(t)} as USDT. ${Ze(t)} ${Z(e.short)} would cost about ${ce(o)}.`,soMany:(e,t,o)=>`

${Ze(t)} ${Z(e.short)} would cost about ${ce(o)}. I take orders in USDT${o/t<5?"":", and you can buy less than one"}.`,pickAmount:(e,t,o,n="")=>`${e.emoji} <b>${le(e)}</b>
${t===void 0?"":`Price now ${$e(t)} USDT
`}You have ${Re(o)} to spend${n}

How much would you like to spend? Tap an amount, or type your own. Round ones are common, so they stand out less.`,dayUsedUp:(e,t,o,n)=>`${e.emoji} <b>${le(e)}</b>${t===void 0?"":`
Price now ${$e(t)} USDT`}

Your limit is ${ce(o)} per day, and you have spent ${ce(n)} today. You can buy again tomorrow, or change the limit.`,pickSell:e=>`<b>What would you like to sell${e===void 0?"":e>=1?" all of":` ${Number((e*100).toFixed(1))}% of`}?</b>`,nothingToSell:"You have nothing to sell yet.",noneTraded:"What you have cannot be sold through me right now: it is not on my list of the coins that AnomaPay trades. It stays in your account. Your wallet has the newest list.",soMuch:(e,t)=>`

${e} is ${t>1?"more than you have":t<.001?"less than 0.1% of that":`about ${Qt(t)}% of that`}.`,pickShare:(e,t,o,n="")=>`${e.emoji} <b>${le(e)}</b>
You have ${To(t,e)}${o===void 0?"":`, worth ${Re(o)}`}${n}

How much would you like to sell? Tap one, or type for example 30%.

Exactly what you bought, or half of it, is easy to recognise, so I round the amount. Only “All” stays exact: to hide better, choose “Nearly all”.`,notHeld:e=>`You have no ${le(e)}.`,buyCard:(e,t,o,n,s)=>`<b>Buy ${le(e)} with ${ce(t)}</b>

${e.emoji} about ${xo(o,e)}
Price ${$e(n)} USDT

Nothing is bought until you approve${s?" in your wallet":""}. You have ${St} minutes.`,sellCard:(e,t,o,n,s,a)=>`<b>Sell ${o>=1?"all":`${Qt(o)}% of`} your ${le(e)}</b>

${e.emoji} ${xo(t,e)}${o>=1?"":" (rounded)"}
💵 about ${ce(n)}${s===void 0?"":`
${Xe(s)} compared with what you paid`}

Nothing is sold until you approve${a?" in your wallet":""}. You have ${St} minutes.`,paused:"AnomaPay has paused its service on BNB Chain for now. Your money is where it was. Please try again later.",noPrice:(e,t)=>t?`I have had no price for ${le(e)} since ${t}. Please try again later.`:`I could not get a price for ${le(e)} just now. Please try again in a moment.`,crumb:e=>`What you have of ${le(e)} is worth less than AnomaPay’s fee of about 0.03 USDT. A trade would leave nothing of it.`,tooLittle:(e,t)=>`You have ${Re(e)} to spend, and this order needs ${Pt(t)}.`,overTrade:(e,t)=>Be.en.over.trade(ce(e),Pt(t)),overDay:(e,t,o)=>Be.en.over.day(ce(e),ce(t),Pt(o)),noOrder:"No order was made. ",noPlan:"Nothing was scheduled. ",orderGone:"I cannot find that order.",orderClosed:"That order is already closed.",orderExpired:`The ${St} minutes are over and the price may have moved. Try again to get a new one.`,orderChanged:"Your balance or your limits changed after I showed this order, so it was not made.",approveOnPhone:"Real orders are approved in your wallet: press the button under the order.",cancelled:"Cancelled. Nothing was traded.",cancelledRest:"Cancelled. What you approved before that is already on its way, though, and cannot be stopped. I will tell you here when it is done.",sent:(e,t)=>`📨 <b>Your order is on its way</b>
${he(st.step[t==="buy"?"buying":"selling"](e))}

AnomaPay is now hiding who traded. That takes about a minute. You can close the wallet: I will tell you here when it is done.`,unknownOutcome:(e,t,o)=>`⏳ <b>No result yet for your order</b>
${he(st.step[t==="buy"?"buying":"selling"](e))}

<b>Please do not order it again.</b> It could happen twice. Your money is not lost: either the trade went through, or your account is as it was.

${o?"AnomaPay did take the order. I will tell you here as soon as I can see how it ended.":"The connection broke while the order was being sent to AnomaPay, so it may or may not have arrived. I keep checking and will tell you here how it turned out."}`,failed:(e,t,o)=>`⚠️ <b>Your ${t==="buy"?"purchase":"sale"} did not go through</b>
${he(le(e))}${o?`

${va(o,e)?he(Z(o)):Z(o)}`:""}`,step:{buying:e=>`Buying ${le(e)}`,selling:e=>`Selling ${le(e)}`,sending:e=>`Sending ${Z(e)}`,adding:e=>`Moving ${Z(e)} into your hidden account`},lost:(e,t,o=!1)=>`⚠️ <b>No sign of it after ${t} minutes</b>
${he(e)}

${o?"It most likely did not go out. But a payment has no time limit and can still go out late, so look into the history in your wallet before you send it again.":"I treat it as not done and have stopped waiting. Your balance shows what you really have."}`,done:e=>`✅ <b>Your ${e==="buy"?"purchase":"sale"} is done</b>`,receipt:(e,t)=>he(ut(e)+(t===void 0?"":`, ${Xe(t)} compared with what you paid`)),watched:(e,t)=>{const o=[e!==null&&`falls ${e}%`,t!==null&&`rises ${t}%`].filter(Boolean).join(" or ");return o&&`

🔔 I will tell you when it ${o}.`},cashLeft:(e,t)=>`
AnomaPay fee: ${he(e)}
Left to spend: ${he(Re(t))}`,inPublic:(e,t=!1,o="")=>`

👁️ ${e?"What others would see of a real trade":"What others see"}
<blockquote>Coin, amount, time: public
Trader: ${Tt("hidden")}${t?`
An ordinary bot: your address`:""}</blockquote>${o}${t&&e?`
<i>${Be.en.shortened}</i>`:""}`,chartNote:"<i>If you open the chart, DexScreener sees your IP address and which coin you look at.</i>",recordNote:"<i>If you open the public record, BscScan sees your IP address and which trade you look at.</i>",elsewhere:(e,t,o)=>`❓ <b>A ${e==="buy"?"purchase":"sale"} was made${o?" while I was off":""}. Was that you?</b>
${he(ut(t))} (fee included)

${o?st.whileOff:st.notThroughMe}`,swapped:(e,t)=>`❓ <b>Coins were swapped${t?" while I was off":""}. Was that you?</b>
${he(ut(e))} (fee included)

${t?st.whileOff:st.notThroughMe}`,whileOff:"I was not running at that time, so your wallet could not tell me about it. If that was you, all is well. <b>If not, press the button below.</b>",notThroughMe:"This was done with your account but not through me, perhaps on another device. If that was you, all is well. <b>If not, press the button below at once.</b>",wasMe:"All right. I keep watching.",notMe:`⚠️ <b>Then somebody else knows your 24 words. Move your money now.</b>

${Mt.en()}`,arrived:(e,t,o,n)=>`💵 <b>Now in your hidden account</b>
${he(ce(e)+(Math.abs(t-e)<.01?"":`. You have ${Re(t)} to spend.`))}

👁️ ${n?"A stranger can see that this money came in. If you trade right away, that trade is":"If it came from an ordinary address, a stranger can see that. A trade right away is then"} easy to link to you. After two days to a week it is hard to tell.`+(o?`

<b>Last of 3 steps:</b> your first trade. Shall I tell you when you are better hidden?`:""),arrivedCoin:(e,t)=>`📥 <b>${t==="nothing"?"An unknown coin":"A coin"} has arrived</b>
${he(it(Z(e)))}

`+{price:"To tell you about gain and loss, I count it as bought at the price of this moment.",name:"I could not get a price for it just now, so I cannot tell you about gain and loss.",nothing:"I cannot say what it is called, how much it is or what it is worth. If you do not know where it came from, leave it alone."}[t],sentOut:(e,t)=>`✅ <b>Your payment went through</b>
${he(it(Z(e)))}

👁️ ${t?"A stranger can see the amount and the address it went to. No record says that it came from you, but if the amount matches a deposit or a sale of yours, they can guess.":"A stranger cannot see who paid whom, or how much."}`,leftUnasked:(e,t)=>`${t?"❓ <b>Money was sent while I was off. Was that you?</b>":"⚠️ <b>Did you send this money?</b>"}

${he(it(Z(e)))} left your hidden account, and your wallet ${t?"could not tell me about it":"did not tell me about it"}. If you sent it yourself, all is well.

<b>If not, somebody else knows your 24 words. Move your money now.</b>
${Mt.en()}`,waiting:e=>`📥 <b>Your deposit has arrived</b>

${he(ce(e))} is still at your deposit address, where everyone can see it. Move it into your hidden account on the next screen.`,deposit:e=>`➕ <b>Deposit</b>

1. Open the deposit screen. Your deposit address is only there. Never trust one that is written in a chat.
2. Send USDT to it on <b>BNB Chain (BEP20)</b>, best straight from an exchange.${e?" <b>The first time only</b>, send a tiny bit of BNB there too: the network fee takes about a cent of it.":""}
3. I will tell you here when it has arrived. One tap in the wallet then moves it into your hidden account.

👁️ <b>To hide well</b>
• Send it from an exchange. Then no stranger can tell whose address this is. The exchange can. If it comes from a wallet that people know, everyone sees that this wallet put money in.
• Let it rest for two days to a week before you trade. That is once per deposit, not before every trade.

A stranger can see the deposit itself. Your trades after it carry no address.`,depositPractice:"In practice you get pretend money instead of making a deposit. In a real account, the deposit screen would open here.",withdraw:`📤 <b>Send money</b>

You do this in your wallet. I cannot move money.

• To an ordinary address (0x…), it goes out on <b>BNB Chain (BEP20)</b>. If it belongs to an exchange, first check that it takes the coin there. BNB arrives as WBNB, which is another coin to an exchange. A stranger can see the amount and that address.
• To another AnomaPay account, a stranger cannot see who paid whom, or how much.

Tip: do not send it back to the wallet you paid in from. That would show everyone that both are yours.`,withdrawPractice:`📤 <b>Send money</b>

You do this in your wallet. Pretend money does not really leave, but you can see what a stranger would see: the amount and the address if you send to an ordinary address; not who paid whom, or how much, if you send to another AnomaPay account.`,balanceUnread:"I have not been able to read your balance yet. Please try again in a moment.",balance:(e,t,o,n,s)=>`💰 <b>${Re(e)}</b>${o?`
<i>without the coins that have no price right now</i>`:""}

${t.join(`
`)}${s?`

${s}`:""}

👁️ Others see: ${Tt("hidden")}${n?`

<i>Read ${n} minutes ago</i>`:""}`,soonBought:e=>`What you just bought (${Z(Te(e))}) usually shows up here within a minute.`,soonSold:"The money from your sale usually shows up here within a minute.",cashLine:e=>`💵 Cash: ${Re(e)}`,holding:(e,t,o,n)=>`${e.emoji} ${Z(Te(e))}: ${o===void 0?`${To(t,e)} (no price right now)`:`${Re(o)}${n===void 0?"":`, ${Xe(n)}`}`}`,nameless:e=>`${e.emoji} ${e.short}: not on my list of coins, so I cannot say how much it is`,eye:{...Be.en.eye,but:e=>`Even so: ${e[0].toLowerCase()}${e.slice(1)}`,title:"👁️ <b>What others see</b>",nothing:"Nothing about you is public yet.",estimate:e=>`<i>${e?`A rule of thumb from ${e.toLocaleString("en-US")} hidden records of others`:"A rule of thumb"}. It can be wrong.</i>`,canFind:"What a stranger can find",couldFind:"With real money, a stranger could find",line:(e,t)=>`
• ${e}  ${t}`,in:(e,t)=>t?`${Z(e)} came in`:`an address put in ${Z(e)}`,out:(e,t)=>t?`${Z(e)} went out`:`an address was paid ${Z(e)}`,onlyIf:{in:"if from an ordinary address",out:"if to an ordinary address"},trade:(e,t)=>`${ut(e)}${t?" (fee included)":""}`,now:"right now",atAddress:e=>`${ce(e)} at your deposit address`,left:e=>`
… and ${e} more. The wallet shows them all.`,hidden:`

Trader, balance: ${Tt("hidden")}`,practice:`

<i>Practice never reaches the public record.</i>`,better:`<blockquote expandable><b>To hide better</b>
${Be.en.eye.tips.map(e=>`• ${e}`).join(`
`)}

I count records, not people: one busy person can leave many.</blockquote>`},search:{result:e=>(e?`🔎 <b>Your address is in this record</b>

That should never happen: anyone can tell that your last trade was yours. Please stop trading here and tell us:
${zs.replace("https://","")}`:`🔎 <b>Your address is not in this record</b>

I read the whole public record of your last trade, and your deposit address is not in it.`)+`

I got the record from a public server. It knows that somebody looked at this trade, not who. If you open the record yourself, BscScan sees your IP address.`,silent:`🔎 <b>I could not look just now</b>

No public server has answered. Please try again in a moment.`},waitCrowdSet:(e,t)=>`🔔 <b>I will tell you when you are better hidden</b>

I wait until enough other users have used AnomaPay.${e===void 0?" How long that takes cannot be said right now.":` At a guess, that takes ${Be.en.span(e)}.`} After that I will wait up to 12 more hours, so that nobody can work out when I told you.${t?`

I will bring your order back then.`:""}`,notWaiting:"All right. I am not waiting any more.",goodMoment:(e,t,o,n)=>`👁️ <b>You are ${t?"well":"better"} hidden now</b>

Since your money came in, other users have made ${dn(e)}. `+(t?"Going by the time, a trade is hard to link to you now.":`If you trade now, a stranger could still narrow it down to a few people. ${o===void 0?"The longer you wait, the harder it gets.":`It should be hard to tell in ${Be.en.span(o)}.`}`)+(n?`

The order you put off: ${he(n)}`:""),noCount:e=>`👁️ <b>I cannot tell yet when you will be better hidden</b>

Since ${e} no public server has answered me, so I cannot count how much other users have used AnomaPay. I keep trying and will tell you once I know.

If you do not want to wait for that: the more time between your deposit and a trade, the better. A day is much better than an hour.`,late:e=>`<i>That was on ${e}. I could not tell you sooner.</i>`,stop:(e,t,o,n,s)=>`📉 <b>A coin is down ${s}% or more</b>
${he(`${le(e)} is down ${lt(t)} since you bought it. You paid ${ce(o)}, now it is worth ${ce(n)}.`)}

Sell? Nothing is sold until you approve.

You can change the ${s}% in the settings.`,profit:(e,t,o,n,s)=>`📈 <b>A coin is up ${s}% or more</b>
${he(`${le(e)} is up ${lt(t)} since you bought it. You paid ${ce(o)}, now it is worth ${ce(n)}.`)}

Take the profit? Nothing is sold until you approve.

You can change the ${s}% in the settings.`,kept:e=>`${le(e)} stays. I will stay quiet about it until the price has come halfway back, or you buy more.`,alerts:(e,t,o)=>{const n=[t!==null&&`falls ${t}%`,o!==null&&`rises ${o}%`].filter(Boolean).join(" or ");return`🔔 <b>Price alerts</b>

${e.length?`${e.join(`
`)}

Tap one below to delete it.`:"None yet."}

To add one, type <code>alert BNB above 1000</code> or <code>alert PEPE -10%</code>.${n&&`

I also tell you when a coin you bought ${n}.`}`},alertLine:(e,t,o)=>`${e.emoji} ${Z(Te(e))} ${t} ${$e(o)} USDT`,alertShort:(e,t,o)=>`${So(e)} ${t} ${$e(o)}`,alertHead:`🔔 <b>I will tell you when it happens</b>

`,alertSet:(e,t,o)=>`${e}

Now ${$e(t)} USDT. ${lt(o)==="0%"?"It is almost there.":`It has to ${o>0?"rise":"fall"} another ${lt(o)}.`}`,ofCost:(e,t)=>` That is ${e}% ${t} what you paid.`,alertPassed:(e,t)=>`${le(e)} is already there: ${$e(t)} USDT.`,alertFar:(e,t,o)=>`${e.emoji} <b>${le(e)}</b>

${$e(t)} USDT is far away from the price now, ${$e(o)} USDT. Is that the price you mean?`,untraded:`

AnomaPay does not trade this coin at the moment.`,alertHit:(e,t,o,n)=>`🔔 <b>${Z(Te(e))} reached ${$e(t)} USDT</b>

Now ${$e(o)} USDT, ${Xe(n)} since you set this alert.

Nothing was traded.`,later:Be.en.later,laterAsk:e=>`${it(st.later(e))}?`,laterSet:e=>`When the price is there, I will ask you: <b>${st.laterAsk(e)}</b>
Nothing is traded until you approve.`,laterDue:(e,t,o,n,s)=>`🔔 <b>${Z(Te(e))} reached ${$e(t)} USDT</b>

Now ${$e(o)} USDT, ${Xe(n)} since you asked.

${he(st.laterAsk(s))} Nothing is ${s.side==="buy"?"bought":"sold"} until you approve.`,blind:(e,t)=>`⚠️ <b>I cannot watch some prices</b>
${he(`${ka(e)}${e.length>3?` and ${e.length-3} more`:""}`)}

No price has come in since ${t}. Until it is back, I cannot send you price alerts or tell you when a coin you bought has fallen or risen a lot. After that I go on watching by myself.`,tooManyAlerts:e=>`I keep up to ${e} alerts. Please delete one first.`,when:Be.en.when,plans:e=>`🗓️ <b>Scheduled buys</b>

${e.length?`${e.join(`
`)}

Tap one below to delete it.`:"None yet."}

To add one, type <code>buy $5 BNB every day at 9</code> or <code>buy $20 Tesla every Monday at 8pm</code>.

I only ask. Every buy still needs your approval.`,planLine:(e,t,o)=>`${e.emoji} ${ce(t)} of ${Z(Te(e))}, ${o}`,planShort:(e,t,o)=>`${So(e)} ${ce(t)}, ${o.every==="day"?"daily":o.every==="week"?pa[o.weekday??1].slice(0,3):ba(o.monthday??1)} ${_e(o.hour)}:${_e(o.minute)}`,planSet:(e,t,o,n)=>`🗓️ <b>I will ask you when it is time</b>

${e}
First time: ${t}${o?` (${Z(o)})`:""}, or up to an hour later.${n}

Every buy still needs your approval.

👁️ The same amount at the same time, again and again, can be recognised as one person’s. So I ask at another minute each time. Change the amount now and then, too.`,countInUtc:`

I count in UTC until you have opened the wallet once. After that I count in your own time.`,planDue:(e,t,o,n)=>`🗓️ <b>Time for your scheduled buy</b>
${he(`${e.emoji} ${ce(t)} of ${le(e)}${n===void 0?"":`. Price now ${$e(n)} USDT`}`)}
${it(o)}

Nothing is bought until you approve.`,planUntraded:e=>`🗓️ <b>Time for your scheduled buy, but it is not possible right now</b>
${he(e)}

AnomaPay does not trade this coin at the moment. I will ask again next time.`,planMissed:(e,t)=>`🗓️ <b>A scheduled buy was missed</b>
${he(e)}

Nothing was bought. I could not ask you on ${t}. I will ask again next time.`,planSkipped:"Skipped. I will ask again next time.",planGoing:"This scheduled buy is already on its way. I will tell you here when it is done.",planDone:e=>`This scheduled buy is already done: ${e}. I will ask again next time.`,planStopped:"Deleted. I will not ask for this one again.",tooManyPlans:e=>`I keep up to ${e} scheduled buys. Please delete one first.`,limit:e=>e===null?"no limit":ce(e),settings:e=>`⚙️ <b>Settings</b>

Maximum per buy: ${e.trade}
Maximum per day: ${e.day}
Alert when a coin you bought falls: ${e.fall}
Alert when a coin you bought rises: ${e.rise}
Cover coins and amounts: ${e.covered?"on":"off"}

I take no order above your limits. If you buy in the wallet itself, it asks you once more.

Covered: what I send by myself shows coins and amounts only after a tap, so that nobody reads them on your lock screen. Price alerts are not covered.`,covered:"<i>I cover coins and amounts, so that nobody reads them on your lock screen. Tap to see them. You can change this in the settings.</i>",offWord:"off",ruleAsk:{maxPerTrade:"What is the most one buy may spend? (USDT)",maxPerDay:"What is the most all buys of one day may spend? (USDT)",stopLossPct:"How far may a coin fall below what you paid before I tell you?",takeProfitPct:"How far must a coin rise above what you paid before I tell you?"},ruleOwn:"Tap one, or type your own number.",ruleSet:`Changed.

`,forgetAsk:`<b>Delete everything I know about you?</b>

• your Telegram ID, language and time zone
• the addresses and view-only keys of your account, and the list of your trades
• your settings, alerts, scheduled buys and orders, and your pretend money

After that I can neither read your balance nor warn you.

Your money is not touched: the key to it is on your phone. This chat is kept by Telegram, so delete it there if you want it gone.`,forgotten:e=>(e?"<b>Done. I know nothing about you any more.</b>":`<b>Forgotten, but not yet erased</b>

${Po.en}`)+`

Your account and your money are still in your wallet. If you want me to watch it again, switch that on in the wallet’s settings.`,notWatching:e=>`<b>I no longer watch your account</b>

I deleted its view-only keys, so I can neither read your balance nor warn you.${e?"":` ${Po.en}`}

These keys cannot be changed. If you think that somebody copied them before, open a new account in the wallet’s settings and move your money there. You can switch me on again there, too.`,profile:{short:"Trade on BNB Chain without showing your address. Everyone sees the trade, not who made it. Unofficial, open source.",about:`Everyone sees the trade. Not who made it.

• Trades run inside AnomaPay, so the public record never says who traded
• The key that moves money stays on your phone. The bot can only look
• It speaks first: price alerts, scheduled buys, and when a coin you bought falls or rises a lot
• Try everything with pretend money

Unofficial open-source project, not made by Anoma, AnomaPay or Binance.`,commands:{start:"Menu",buy:"Buy",sell:"Sell",balance:"What I have",stranger:"What others see",alerts:"Price alerts",plans:"Scheduled buys",settings:"Limits and other settings",practice:"Practice with pretend money",language:"English / 한국어",help:"What you can type",forget:"Delete what the bot knows about me"},menuButton:"Wallet"}},at={b:{...Be.ko.b,tryIt:"🧪 가짜 돈으로 해 보기",openReal:"진짜 계좌 만들기",otherLang:"English",buy:"구매",sell:"판매",balance:"잔고",eye:"남이 보는 것",alerts:"가격 알림",plans:"예약 구매",add:"입금",out:"보내기",more:"더 보기",settings:"설정",help:"도움말",wallet:"내 지갑 열기",menu:"← 메뉴",back:"← 뒤로",practiceOn:"🧪 연습",practiceOff:"연습 끝내기",topUp:"가짜 돈 100 USDT 더",approve:"승인",approveOnPhone:"지갑에서 승인하기",cancel:"취소",again:"다시 해 보기",words:"24개 단어 적어 두기",moveIn:"비공개 계좌로 옮기기",openDeposit:"입금 화면 열기",openSend:"보내기 화면 열기",eyeOnPhone:"지갑에서 보기",search:"내 주소 찾아보기",publicRecord:"공개 기록",chart:"차트",sellAll:"전부 판매",sellHalf:"절반 판매",keep:"그냥 두기",skip:"이번은 건너뛰기",buyNow:"지금 구매",onceMore:"한 번 더 구매",stopPlan:"예약 지우기",alertMe:"사지 말고 알림만",newAlert:"+ 알림 추가",newPlan:"+ 예약 추가",memes:"밈코인",stocks:"주식 토큰",coins:"코인",all:"전부",most:"거의 전부",tradeList:"살 수 있는 것 보기",changeLimit:"한도 바꾸기",lines:"내릴 때·오를 때 알림",perTrade:"한 번에",perDay:"하루에",fall:"내릴 때",rise:"오를 때",noLimit:"제한 없음",off:"끄기",cover:"금액 가리기",uncover:"금액 그대로 보이기",stopWaiting:"기다리지 않기",waitMore:"그때 다시 알림 받기",putOff:"미뤄 둔 주문 열기",notNow:"지금은 안 함",wasMe:"내가 보냈습니다",notMe:"내가 한 것이 아닙니다",forget:"모두 지우기",myData:"내 정보 지우기",yes:"네, 맞습니다",no:"아니요",up:e=>`${e}% 오르면`,down:e=>`${e}% 내리면`,claudeNow:"Claude에게 묻기",claudeNo:"묻지 않기",claudeOn:"Claude 도움 켜기",claudeOff:"Claude 도움 끄기",questions:"자주 묻는 것",moreQuestions:"다른 질문",history:"거래 내역 열기"},buyFor:e=>`${ce(e)}어치 구매`,planFor:e=>`${ce(e)}로 예약하기`,practiceTag:`🧪 <i>연습</i>

`,start:(e,t,o)=>`<b>거래는 보여도, 누군지는 안 보입니다.</b>

거래한 사람을 가려 주는 결제 시스템 AnomaPay 안에서 BNB Chain의 코인을 사고팝니다. 보통 거래 봇과 달리, 공개 기록에 지갑 주소가 남지 않습니다.

• 밈코인 ${t}가지, 주식 토큰 ${o}가지, 금과 다른 코인
• 얼마나 잘 숨었는지 알려 드립니다
• 가격을 지켜보다가 먼저 말을 겁니다
• 직접 승인하셔야만 돈이 움직입니다
• 대신 시간이 듭니다. 거래에 1분쯤 걸리고, 새로 넣은 돈은 이틀에서 일주일쯤 두는 것이 좋습니다`+(e?`

<i>지금 이 봇은 연습 모드로만 돌고 있습니다.</i>`:""),noAccount:"아직 계좌가 없습니다. 진짜 계좌를 만들거나, 가짜 돈으로 먼저 해 보세요.",practiceOn:e=>`🧪 <b>연습을 시작합니다</b>

가짜 돈 ${gt.cash(e)} USDT가 있습니다. 가격은 진짜이고 돈은 가짜라서, 실제로는 아무것도 사고팔지 않습니다.

코인을 누르면 살 수 있습니다. <code>페페 10달러 사</code>라고 보내도 됩니다.`,weekPassed:`⏩ <b>일주일을 건너뛰었습니다.</b> 연습에서만 됩니다.

`,practiceToppedUp:e=>`가짜 돈이 ${gt.cash(e)} USDT가 됐습니다.`,practiceOff:"연습을 끝냈습니다. 가짜 돈은 그대로 두었습니다. <code>연습</code>이라고 보내면 돌아갑니다.",code:e=>`🔗 <b>입력할 숫자</b>: <code>${e}</code>

방금 이 채팅에서 연 화면에 입력하세요. 그 계좌와 이 채팅이 이어집니다. 10분 동안 쓸 수 있습니다.

방금 연 화면이 없다면 아무것도 하지 마세요.`,accountOpen:`✅ <b>계좌가 생겼습니다 (3단계 중 1단계)</b>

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
<code>페페 2배에 절반 팔아</code>: 그 가격이 되면 물어봅니다
<code>비앤비 1000 넘으면 알려줘</code>
<code>매일 9시 비앤비 5달러 사줘</code>

한마디만 보내도 됩니다: <code>잔고</code>, <code>남이 보는 것</code>, <code>입금</code>, <code>보내기</code>, <code>한도</code>, <code>목록</code>, <code>연습</code>

저는 보고 묻기만 합니다. 주문은 지갑에서 직접 승인하셔야 나갑니다.

봇과의 대화는 텔레그램 서버에 남으므로 텔레그램은 볼 수 있습니다.`+e+`

<i>비공식 오픈소스 프로젝트입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 이 봇이 받는 수수료는 없고, AnomaPay 수수료는 따로 있습니다.</i>`,unclear:`무슨 뜻인지 모르겠습니다.${Mo.ko}`,noWord:e=>`“${Z(e)}”: AnomaPay 목록에 있는 코인도 아니고, 제가 아는 말도 아닙니다.${Mo.ko}`,noAddress:(e,t)=>`${Z(e)}: AnomaPay 목록에 있는 코인의 주소가 아니라서 거래할 수 없습니다.${t?`

돈을 보낼 사람의 주소라면, 지갑에서 “보내기”를 열고 붙여 넣으세요.`:""}`,noLink:"그 링크가 어떤 코인인지 모르겠습니다. AnomaPay 목록에 없는 코인일 것입니다. 확실히 하려면 코인 이름을 적어 주세요.",noToken:e=>`${e?`“${Z(e)}”: `:""}AnomaPay 목록에 없어서 거래할 수 없습니다.`,notTradable:e=>`${Z(e)}: AnomaPay 안에 두거나 보낼 수는 있지만, 지금은 거래할 수 없습니다.`,cashToken:"USDT는 거래할 때 쓰는 돈입니다. 어떤 코인을 사거나 팔까요?",noAmount:"얼마나 할까요? <code>페페 10달러 사</code>는 10 USDT어치를 사고, <code>페페 10% 내리면 알려줘</code>는 10% 내리기를 기다립니다.",oneAtATime:`주문은 한 번에 하나씩만 받습니다. 코인 하나를 USDT로 사거나, 팔아서 USDT로 받습니다.

예: <code>페페 전부 팔아</code>, 끝나면 <code>테슬라 20달러 사</code>`,onlyUsdt:"금액은 모두 USDT입니다. 1 USDT는 약 1달러라서, <code>페페 10달러 사</code>는 10달러쯤 쓰는 주문입니다.",onlyTimes:`예약은 코인 하나를 정한 금액만큼 매일, 매주, 매달(1일~28일) 사는 것만 됩니다. 때가 되면 살지 물어봅니다.

<code>매일 9시 비앤비 5달러 사줘</code>
<code>매주 월요일 저녁 8시 테슬라 20달러 사줘</code>
<code>매달 15일 금 50달러 사줘</code>`,alone:"저는 혼자서 사고팔지 않습니다. 가격이 되면 알려 드릴 수는 있습니다. 그때 직접 정하시면 됩니다. 예: <code>비앤비 1000 넘으면 알려줘</code>",unsure:e=>`<b>이렇게 읽은 것이 맞나요?</b>

${e}`,wish:{buy:(e,t)=>`${le(e)} ${ce(t)}어치 구매`,sell:(e,t)=>`${le(e)} ${t>=1?"전부":`${Number((t*100).toFixed(1))}%`} 판매`},oddWords:e=>`

모르는 말: ${e.slice(0,5).map(t=>`“${Z(t.slice(0,30))}”`).join(", ")}`,readByClaude:`

<i>제가 읽지 못한 문장이라 Claude가 대신 읽었습니다.</i>`,claudeToo:`

<i>Claude에게도 물어봤지만 알아내지 못했습니다.</i>`,claudeAsk:`

제가 못 읽는 문장은 Anthropic의 AI인 Claude에게 물어봐도 될까요? 그 문장만 쓰신 그대로 보내고, 이름이나 계좌는 보내지 않습니다. 도움말에서 언제든 바꿀 수 있습니다.`,claudeOn:e=>`이제 못 읽는 문장은 Claude에게 물어보겠습니다.${e?" 방금 쓰신 문장을 다시 보내 주세요.":""}`,claudeOff:"알겠습니다. 쓰신 글은 Claude에게 보내지 않습니다.",helpClaude:e=>`

<blockquote expandable><b>${e?"못 읽는 문장은 Claude에게 묻습니다":"못 읽는 문장을 Claude에게 물어봐도 될까요?"}</b>
Claude는 Anthropic의 AI입니다. ${e?"그 문장만":"허락하시면 그 문장만"} 쓰신 그대로 보내고, 이름이나 계좌는 보내지 않습니다. 비밀 단어, 열쇠, 주소처럼 보이는 글은 보내지 않습니다.</blockquote>`,typedYes:e=>`아래 “${e}” 버튼을 눌러 주세요. 실수로 일어나는 일이 없도록, 글로 쓴 대답은 승인으로 치지 않습니다.`,typedYesTo:"승인을 기다리는 것이 있으면 그 버튼을 눌러 주세요. 실수로 일어나는 일이 없도록, 글로 쓴 대답은 승인으로 치지 않습니다.",nothingOpen:`기다리는 주문이 없습니다. 아무것도 거래되지 않습니다.

가격 알림과 예약은 각 목록에서 지울 수 있습니다.`,tooLate:"이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.",thanks:"별말씀을요.",secret:(e,t)=>`🔒 <b>${e==="words"?"비밀 단어":"비밀 열쇠"}처럼 보입니다. ${t?"보내신 글을 지웠습니다":"보내신 글을 지금 지워 주세요"}</b>

저는 남겨 두지 않았습니다. 하지만 봇과의 대화는 텔레그램 서버를 거치기 때문에, 이제 비밀이 아닐 수 있습니다.${e==="key"?`

거래 번호였다면 괜찮습니다.`:""}

<b>쓰고 계신 계좌의 것이라면 돈을 새 계좌로 옮기세요.</b>
${Mt.ko(!0)}

이런 비밀은 지갑 화면에만 적으세요. 저는 절대 묻지 않습니다.`,maybeWords:`무슨 뜻인지 모르겠습니다. <code>페페 10달러 사</code>나 <code>잔고</code>처럼 보내 보세요.

혹시 계좌의 비밀 단어였다면 지금 그 글을 지우고, 지갑 화면에만 적으세요. 저는 아무 데도 넘기지 않았습니다.`,oldButton:"이 버튼은 이제 쓸 수 없습니다.",pressIt:"이 버튼을 눌러 주세요. 글로 쓰면 열리지 않습니다.",tooFast:"한꺼번에 너무 많이 왔습니다. 몇 초 뒤에 다시 해 주세요.",onlyText:"저는 글자만 읽을 수 있습니다. <code>페페 10달러 사</code>처럼 적거나 메뉴를 눌러 주세요.",yourId:e=>`텔레그램 ID는 <code>${e}</code>입니다. 이 봇을 직접 운영한다면 이 ID를 OPERATOR_CHAT_ID에 넣으세요. 고장이 나면 알림을 받습니다.`,questions:`<b>자주 묻는 것</b>

하나를 누르거나, 그냥 적어서 물어보세요.`,asks:{what:"이 봇은 뭔가요?",instead:"AnomaPay 앱과의 차이",private:"정말 안 보이나요?",wait:"언제 거래해야 하나요?",safe:"돈은 안전한가요?",words:"폰을 잃어버리면?",cost:"수수료는 얼마?",time:"얼마나 걸리나요?",where:"누가 쓸 수 있나요?",gone:"서비스가 멈추면?",stocks:"진짜 주식인가요?",advice:"뭘 사면 좋나요?",history:"거래 내역"},answers:{what:`<b>이 봇은 무엇인가요?</b>

누가 거래했는지 드러내지 않는 거래 봇입니다. 거래는 Anoma가 만든 결제 시스템 AnomaPay 안에서 합니다. 공개 기록에서 거래는 누구나 볼 수 있지만, 누구의 거래인지는 볼 수 없습니다. 거래할 때마다 얼마나 잘 숨었는지 알려 드리고, 가격이 움직이면 먼저 말을 겁니다.

비공식 오픈소스입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 코드는 전부 공개되어 있습니다.
${ht.replace("https://","")}`,instead:`<b>AnomaPay 앱이 있는데, 이 봇은 무엇이 다른가요?</b>

그 앱에서도 비공개로 거래할 수 있습니다. 여기서는 승인하기 전에, 누가 했는지 남이 얼마나 쉽게 알 수 있는지와 어떻게 하면 더 잘 숨는지도 알려 드립니다. 비공개 계좌의 잔고를 지켜보다가 먼저 말을 걸고, 주문은 채팅 한 줄이면 됩니다.

거기서 쓰던 계좌를 여기서 열 수는 없습니다. 대신 그 계좌에서 이 지갑의 AnomaPay 주소(지갑 설정에 있습니다)로 돈을 보낼 수 있습니다. 남에게는 보이지 않습니다.`,private:`<b>누가 했는지 정말 안 보이나요?</b>

공개 기록에는 안 보입니다. 어떤 코인을 얼마나 언제 거래했는지만 남습니다.

그래도 짐작은 할 수 있습니다. 돈이 들어온 직후에 거래하면 특히 쉽습니다. 얼마나 쉬운지는 “남이 보는 것”에서 알려 드립니다.

AnomaPay 서버는 거래를 하나하나 보고 IP 주소도 보지만, 이름은 모릅니다. 저는 제때 알려 드리려고 잔고와 거래를 봅니다. 텔레그램은 이 채팅을 볼 수 있습니다.`,wait:`<b>왜, 얼마나 기다리나요?</b>

입금은 시각까지 누구나 봅니다. 몇 분 뒤에 거래하면 같은 사람으로 보입니다. 그사이 다른 이용자들의 거래가 많아지면 누구 것인지 알기 어려워집니다. 지금은 이틀에서 일주일쯤 걸립니다.

입금할 때마다 한 번이면 되고, 거래할 때마다 기다리지는 않습니다. 바로 거래할 수도 있습니다. 그러면 누가 했는지 남이 쉽게 알 수 있다고, 승인하기 전에 말해 드립니다.`,safe:`<b>봇이 돈을 가져갈 수 있나요?</b>

아니요. 돈을 움직이는 열쇠는 폰에 있습니다. 저에게는 보기 전용 열쇠만 있어서, 볼 수는 있어도 보낼 수는 없습니다. 보지 않으면 제가 먼저 알려 드릴 수도 없습니다. 그것도 싫으시면 브라우저에서 지갑만 쓰세요. 거래하기 전의 경고는 그대로 나옵니다.

그래도 아주 적은 돈으로 시작하세요. 새로 만든 것이고 보안 감사를 받지 않았습니다. 누가 제 서버에 침입하면, 다음에 여기서 지갑을 열 때 조작된 지갑을 보여 주고 돈을 가져갈 수도 있습니다.`,words:`<b>폰을 잃어버리면요?</b>

24개 단어가 있으면 전부 되찾습니다. 새 폰에서 지갑을 열고 “24개 단어로 되찾기”를 누르세요. 단어가 없으면 저도, 다른 누구도 되찾아 드릴 수 없습니다.

단어는 지갑 설정에 있습니다. 종이에 적어 두고, 채팅에는 절대 적지 마세요.`,cost:`<b>수수료는 얼마인가요?</b>

저는 아무것도 받지 않습니다. 거래를 처리하는 수수료를 AnomaPay가 받습니다. 진짜 돈으로 거래해 봤을 때 0.03 USDT쯤이었습니다. 가격이 시장보다 조금 나쁠 수도 있습니다. 둘 다 승인하기 전에 지갑에 나옵니다. 승인하면 화면에 나온 만큼 받습니다. 0.5%까지는 적을 수 있고, 거래가 안 되면 돈은 그대로입니다.

처음 입금할 때는 네트워크 수수료도 듭니다. BNB로 1센트어치쯤입니다.`,time:`<b>거래는 얼마나 걸리나요?</b>

1분쯤 걸립니다. AnomaPay가 누가 했는지 가리는 데 걸리는 시간입니다. 그래서 남보다 먼저 사는 용도로는 맞지 않습니다.

그동안 지갑을 닫아도 됩니다. 끝나면 여기로 알려 드립니다.`,where:`<b>누가 쓸 수 있나요?</b>

만 18세 이상이 개인 용도로 쓸 수 있고, AnomaPay가 서비스하는 곳이어야 합니다. 예를 들어 미국에서는 안 됩니다. 연습은 어디서나 됩니다.

이름도, 이메일도, 신분증도 묻지 않습니다.

텔레그램은 저 같은 봇을 허용합니다. 다만 화면이 텔레그램 안이 아니라 폰의 브라우저에서 열려야 합니다.`,gone:`<b>서비스가 멈추면요?</b>

제가 멈추면: 돈은 제가 아니라 AnomaPay 안에 있습니다. 24개 단어가 있으면 저 없이도 아무 브라우저에서나 같은 계좌를 엽니다. 단어가 없으면 돈을 꺼낼 수 없습니다. 폰에 있는 열쇠는 제가 여는 화면에서만 꺼낼 수 있기 때문입니다.

AnomaPay가 멈추면: 다시 돌 때까지는 아무도 거래하거나 돈을 뺄 수 없습니다. 2026년 11월에는 고장을 고치느라 한동안 계좌를 멈춘 일이 있었습니다. 기다릴 수 있는 돈만 넣으세요.`,stocks:`<b>주식 토큰은 진짜 주식인가요?</b>

주식 그 자체는 아니고, 갖게 되는 것은 토큰입니다. Anoma의 설명으로는 토큰마다 진짜 주식 한 주를 수탁 기관이 보관합니다.

여기서는 다른 코인처럼 USDT로 사고팝니다. 공개 기록에 주소가 남지 않는 것도 같습니다.`,advice:`<b>무엇을 사면 좋을까요?</b>

그건 직접 정하셔야 합니다. 저는 추천하지 않고, 가격이 어디로 갈지도 모릅니다.

거래할 수 있는 것을 보여 드리고, 가격이 움직이면 알려 드릴 수는 있습니다.`,history:`<b>거래 내역은 어디에 있나요?</b>

지갑의 “거래 내역”에 입금, 송금, 거래가 시각까지 모두 있습니다.

세금 신고처럼 기록이 필요할 때는 거기서 표로 복사할 수 있습니다.`},aboutCoin:(e,t)=>`${e.emoji} <b>${le(e)}</b>
${t===void 0?"지금 가격 없음":`지금 가격 ${$e(t)} USDT`}

${e.shelf==="stock"?`주식 그 자체가 아니라 토큰입니다. Anoma의 설명으로는 토큰마다 진짜 주식 한 주를 수탁 기관이 보관합니다.

`:""}가격과 그 움직임은 알려 드릴 수 있지만, 사도 좋은지는 직접 정하셔야 합니다.`,list:(e,t,o)=>`<b>거래할 수 있는 것</b>

<b>밈코인</b>
${e}

<b>주식 토큰</b>
${t}

<b>코인</b>
${o}

모두 BNB Chain의 USDT로 사고팝니다.`,pickCoin:e=>`<b>${e===void 0?"":`${ce(e)}로 `}무엇을 살까요?</b>
하나를 누르거나, 코인의 컨트랙트 주소를 붙여 넣으세요.`,pickAlertCoin:"🔔 <b>어떤 코인을 지켜볼까요?</b>",pickWay:(e,t)=>`${e.emoji} <b>${le(e)}</b>

${t}% 오르면 알려 드릴까요, ${t}% 내리면 알려 드릴까요?`,pickAlertLine:(e,t)=>`${e.emoji} <b>${le(e)}</b>
지금 가격 ${$e(t)} USDT

얼마나 움직이면 알려 드릴까요? 하나를 누르거나, 가격이나 %를 적어 주세요.`,pickPlanCoin:"🗓️ <b>무엇을 정기적으로 살까요?</b>",pickPlanAmount:e=>`${e.emoji} <b>${le(e)}</b>

한 번에 얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요.`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${le(e)} ${ce(t)}어치</b>

얼마나 자주 물어볼까요? 다른 시간은 <code>매주 금요일 밤 9시 ${Z(Te(e))} ${Ke(t)}달러 사줘</code>처럼 보내면 됩니다.`,orMany:(e,t,o)=>`

숫자만 적으셔서 USDT로 읽었습니다. ${Z(e.short)} ${Ze(t)}개라면 약 ${ce(o)}입니다.`,soMany:(e,t,o)=>`

${Z(e.short)} ${Ze(t)}개는 약 ${ce(o)}입니다. 주문은 USDT 금액으로 ${o/t<5?"받습니다":"받고, 1개보다 적게도 살 수 있습니다"}.`,pickAmount:(e,t,o,n="")=>`${e.emoji} <b>${le(e)}</b>
${t===void 0?"":`지금 가격 ${$e(t)} USDT
`}쓸 수 있는 돈 ${Re(o)}${n}

얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요. 딱 떨어지는 금액은 다른 이용자들도 많이 써서 덜 눈에 띕니다.`,dayUsedUp:(e,t,o,n)=>`${e.emoji} <b>${le(e)}</b>${t===void 0?"":`
지금 가격 ${$e(t)} USDT`}

지금 한도는 하루에 ${ce(o)}이고, 오늘 ${ce(n)}를 썼습니다. 내일 다시 살 수 있고, 한도를 바꿔도 됩니다.`,pickSell:e=>`<b>무엇을 ${e===void 0?"":e>=1?"전부 ":`${Number((e*100).toFixed(1))}% `}팔까요?</b>`,nothingToSell:"아직 팔 것이 없습니다.",noneTraded:"가지고 계신 코인은 지금 저를 통해 팔 수 없습니다. 제가 아는 AnomaPay 거래 목록에 없는 코인입니다. 코인은 계좌에 그대로 있습니다. 가장 새로운 목록은 지갑에 있습니다.",soMuch:(e,t)=>`

${e}: ${t>1?"가진 것보다 많습니다":t<.001?"가진 것의 0.1%도 안 됩니다":`가진 것의 약 ${Qt(t)}%입니다`}.`,pickShare:(e,t,o,n="")=>`${e.emoji} <b>${le(e)}</b>
가진 양 ${To(t,e)}${o===void 0?"":`, 지금 ${Re(o)}`}${n}

얼마나 팔까요? 하나를 누르거나, 30%처럼 적어 주세요.

산 수량 그대로나 딱 절반을 팔면 남이 알아보기 쉬워서, 딱 떨어지는 수량으로 맞춰 드립니다. “전부”만은 맞출 수 없으니, 더 잘 숨으려면 “거의 전부”를 고르세요.`,notHeld:e=>`${le(e)}: 가지고 있지 않습니다.`,buyCard:(e,t,o,n,s)=>`<b>${ce(t)}로 ${le(e)} 구매</b>

${e.emoji} 약 ${xo(o,e)}
가격 ${$e(n)} USDT

${s?"지갑에서 ":""}승인하기 전에는 사지 않습니다. ${St}분 동안 승인할 수 있습니다.`,sellCard:(e,t,o,n,s,a)=>`<b>${le(e)} ${o>=1?"전부":`${Qt(o)}%`} 판매</b>

${e.emoji} ${xo(t,e)}${o>=1?"":" (딱 떨어지게)"}
💵 약 ${ce(n)}${s===void 0?"":`
구매가보다 ${Xe(s)}`}

${a?"지갑에서 ":""}승인하기 전에는 팔지 않습니다. ${St}분 동안 승인할 수 있습니다.`,paused:"AnomaPay가 지금 BNB Chain 서비스를 멈춰 두었습니다. 돈은 그대로 있습니다. 나중에 다시 해 주세요.",noPrice:(e,t)=>t?`${le(e)}: ${t}부터 가격이 들어오지 않습니다. 나중에 다시 해 주세요.`:`${le(e)} 가격을 지금 가져오지 못했습니다. 잠시 뒤 다시 해 주세요.`,crumb:e=>`${le(e)}: 가진 것이 AnomaPay 수수료(0.03 USDT쯤)만큼도 안 됩니다. 거래해도 남는 것이 없습니다.`,tooLittle:(e,t)=>`쓸 수 있는 돈은 ${Re(e)}인데 이 주문은 ${Pt(t)}입니다.`,overTrade:(e,t)=>Be.ko.over.trade(ce(e),Pt(t)),overDay:(e,t,o)=>Be.ko.over.day(ce(e),ce(t),Pt(o)),noOrder:"주문을 넣지 않았습니다. ",noPlan:"예약하지 않았습니다. ",orderGone:"그 주문을 찾지 못했습니다.",orderClosed:"이미 끝난 주문입니다.",orderExpired:`${St}분이 지나 가격이 바뀌었을 수 있습니다. 다시 하면 새 가격으로 보여 드립니다.`,orderChanged:"주문을 보여 드린 뒤에 잔고나 한도가 바뀌어서 이 주문은 넣지 않았습니다.",approveOnPhone:"진짜 주문은 지갑에서 승인합니다. 주문 아래 버튼을 눌러 주세요.",cancelled:"취소했습니다. 아무것도 거래하지 않았습니다.",cancelledRest:"취소했습니다. 다만 그 전에 승인하신 것은 이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.",sent:(e,t)=>`📨 <b>주문이 나갔습니다</b>
${he(at.step[t==="buy"?"buying":"selling"](e))}

지금 AnomaPay가 거래한 사람을 가리는 작업을 하고 있습니다. 1분쯤 걸립니다. 지갑은 닫아도 됩니다. 끝나면 여기로 알려 드립니다.`,unknownOutcome:(e,t,o)=>`⏳ <b>주문 결과를 기다립니다</b>
${he(at.step[t==="buy"?"buying":"selling"](e))}

<b>다시 주문하지 마세요.</b> 같은 거래가 두 번 될 수 있습니다. 돈은 사라지지 않습니다. 거래가 됐거나, 아니면 계좌가 그대로입니다.

${o?"AnomaPay가 주문을 받은 것까지는 확인했습니다. 어떻게 끝났는지 보이는 대로 여기로 알려 드립니다.":"AnomaPay에 보내다가 연결이 끊겨서, 도착했을 수도 있고 아닐 수도 있습니다. 계속 확인하고, 어떻게 됐는지 여기로 알려 드립니다."}`,failed:(e,t,o)=>`⚠️ <b>${t==="buy"?"사지":"팔지"} 못했습니다</b>
${he(le(e))}${o?`

${va(o,e)?he(Z(o)):Z(o)}`:""}`,step:{buying:e=>`${le(e)} 구매`,selling:e=>`${le(e)} 판매`,sending:e=>`${Z(e)} 보내기`,adding:e=>`비공개 계좌로 ${Z(e)} 옮기기`},lost:(e,t,o=!1)=>`⚠️ <b>${t}분이 지나도 확인되지 않습니다</b>
${he(e)}

${o?"나가지 않았을 가능성이 큽니다. 하지만 송금에는 시간 제한이 없어 늦게라도 나갈 수 있습니다. 다시 보내기 전에 지갑의 거래 내역을 먼저 확인해 주세요.":"안 된 것으로 보고 그만 기다립니다. 실제로 가진 것은 잔고에서 볼 수 있습니다."}`,done:e=>`✅ <b>${e==="buy"?"구매":"판매"}가 끝났습니다</b>`,receipt:(e,t)=>he(ut(e)+(t===void 0?"":`, 구매가보다 ${Xe(t)}`)),watched:(e,t)=>{const o=[e!==null&&`${e}% 내리`,t!==null&&`${t}% 오르`].filter(Boolean).join("거나 ");return o&&`

🔔 ${o}면 알려 드립니다.`},cashLeft:(e,t)=>`
AnomaPay 수수료 ${he(e)}
남은 돈 ${he(Re(t))}`,inPublic:(e,t=!1,o="")=>`

👁️ ${e?"진짜 거래였다면 남이 볼 것":"남이 보는 것"}
<blockquote>코인, 금액, 시각: 누구나 볼 수 있음
거래한 사람: ${Tt("가려짐")}${t?`
보통 봇이었다면: 내 지갑 주소`:""}</blockquote>${o}${t&&e?`
<i>${Be.ko.shortened}</i>`:""}`,chartNote:"<i>차트를 열면 DexScreener가 IP 주소와 어떤 코인을 봤는지 알게 됩니다.</i>",recordNote:"<i>공개 기록을 열면 BscScan이 IP 주소와 어떤 거래를 봤는지 알게 됩니다.</i>",elsewhere:(e,t,o)=>`❓ <b>${o?"제가 꺼져 있는 동안":"제가 모르는"} ${e==="buy"?"구매":"판매"}가 있었습니다. 직접 하셨나요?</b>
${he(ut(t))} (수수료 포함)

${o?at.whileOff:at.notThroughMe}`,swapped:(e,t)=>`❓ <b>${t?"제가 꺼져 있는 동안":"제가 모르는"} 거래가 있었습니다. 직접 하셨나요?</b>
${he(ut(e))} (수수료 포함)

${t?at.whileOff:at.notThroughMe}`,whileOff:"그때 제가 꺼져 있어서 지갑이 저에게 알리지 못했습니다. 직접 하셨다면 괜찮습니다. <b>아니라면 아래 버튼을 누르세요.</b>",notThroughMe:"저를 거치지 않고 이 계좌로 한 거래입니다. 다른 기기에서 하셨을 수 있습니다. 직접 하셨다면 괜찮습니다. <b>아니라면 바로 아래 버튼을 누르세요.</b>",wasMe:"알겠습니다. 계속 지켜보겠습니다.",notMe:`⚠️ <b>그렇다면 누군가 24개 단어를 알아낸 것입니다. 지금 돈을 옮기세요.</b>

${Mt.ko()}`,arrived:(e,t,o,n)=>`💵 <b>돈이 비공개 계좌에 들어왔습니다</b>
${he(ce(e)+(Math.abs(t-e)<.01?"":`. 쓸 수 있는 돈은 모두 ${Re(t)}입니다.`))}

👁️ ${n?"이 돈이 들어온 것은 남에게 보입니다.":"보통 주소에서 온 돈이라면 들어온 것이 남에게 보입니다. 그럴 때"} 지금 바로 거래하면 누가 했는지 남이 쉽게 알 수 있습니다. 이틀에서 일주일쯤 두면 알기 어려워집니다.`+(o?`

<b>3단계 중 마지막:</b> 첫 거래입니다. 더 잘 숨을 때 알려 드릴까요?`:""),arrivedCoin:(e,t)=>`📥 <b>${t==="nothing"?"모르는 코인이":"코인이"} 들어왔습니다</b>
${he(Z(e))}

`+{price:"손익을 알려 드릴 때는 지금 가격에 산 것으로 셉니다.",name:"지금 가격을 받지 못해서 손익은 알려 드리지 못합니다.",nothing:"이름과 수량, 가격을 제가 알 수 없습니다. 어디서 왔는지 모르는 것이면 그대로 두세요."}[t],sentOut:(e,t)=>`✅ <b>보내기가 끝났습니다</b>
${he(Z(e))}

👁️ ${t?"금액과 받은 주소는 남에게 보입니다. 누가 보냈는지는 기록에 없지만, 금액이 앞서 한 입금이나 판매와 맞으면 짐작할 수 있습니다.":"누가 누구에게 얼마를 보냈는지 남에게 보이지 않습니다."}`,leftUnasked:(e,t)=>`${t?"❓ <b>제가 꺼져 있는 동안 돈이 나갔습니다. 직접 보내셨나요?</b>":"⚠️ <b>돈이 나갔습니다. 직접 보내셨나요?</b>"}

비공개 계좌에서 나간 것: ${he(Z(e))}. ${t?"그때 제가 꺼져 있어서 지갑이 저에게 알리지 못했습니다.":"지갑에서 보냈다는 연락을 받지 못했습니다."} 직접 보내셨다면 괜찮습니다.

<b>아니라면 누군가 24개 단어를 알아낸 것입니다. 지금 돈을 옮기세요.</b>
${Mt.ko()}`,waiting:e=>`📥 <b>입금한 돈이 도착했습니다</b>

${he(ce(e))}가 아직 입금 주소에 있습니다. 누구나 볼 수 있는 곳입니다. 다음 화면에서 비공개 계좌로 옮기세요.`,deposit:e=>`➕ <b>입금</b>

1. 입금 화면을 여세요. 입금 주소는 그 화면에만 있습니다. 채팅에 적힌 주소는 믿지 마세요.
2. 거래소에서 그 주소로 USDT를 <b>BNB Chain(BEP20)</b>으로 보내세요.${e?" <b>처음 한 번만</b> BNB도 아주 조금 보내세요. 네트워크 수수료로 1센트어치쯤 씁니다.":""}
3. 도착하면 여기로 알려 드립니다. 그때 지갑에서 한 번 누르면 비공개 계좌로 옮겨집니다.

👁️ <b>잘 숨으려면</b>
• 거래소에서 바로 보내세요. 그러면 이 주소가 누구 것인지 남이 알 수 없습니다. 거래소는 압니다. 남이 아는 지갑에서 보내면, 그 지갑이 돈을 넣은 것을 누구나 봅니다.
• 이틀에서 일주일쯤 두었다가 거래하세요. 거래할 때마다가 아니라 입금할 때마다 한 번입니다.

입금한 것까지는 남에게 보입니다. 그다음 거래에는 주소가 남지 않습니다.`,depositPractice:"연습에서는 입금 대신 가짜 돈을 받습니다. 진짜 계좌라면 이 자리에서 입금 화면이 열립니다.",withdraw:`📤 <b>보내기</b>

보내기는 지갑에서 직접 하셔야 합니다. 저는 돈을 움직일 수 없습니다.

• 보통 주소(0x…)로는 <b>BNB Chain(BEP20)</b>으로 나갑니다. 거래소로 보낸다면 그 코인을 BEP20으로 받는지 먼저 확인하세요. BNB는 WBNB로 도착하는데, 거래소에서는 다른 코인입니다. 금액과 그 주소는 남에게 보입니다.
• 다른 AnomaPay 계좌로 보내면 누가 누구에게 얼마를 보냈는지 보이지 않습니다.

팁: 돈을 넣었던 그 지갑으로 되돌려 보내지 마세요. 넣은 사람과 보낸 사람이 같다는 것을 누구나 알 수 있습니다.`,withdrawPractice:`📤 <b>보내기</b>

보내기는 지갑에서 합니다. 가짜 돈은 실제로 나가지 않지만, 남에게 무엇이 보이는지는 그대로 볼 수 있습니다. 보통 주소로 보내면 금액과 그 주소가 보이고, 다른 AnomaPay 계좌로 보내면 누가 누구에게 얼마를 보냈는지 보이지 않습니다.`,balanceUnread:"아직 잔고를 읽지 못했습니다. 잠시 뒤 다시 해 주세요.",balance:(e,t,o,n,s)=>`💰 <b>${Re(e)}</b>${o?`
<i>지금 가격이 없는 코인은 뺀 값입니다</i>`:""}

${t.join(`
`)}${s?`

${s}`:""}

👁️ 남이 보는 것: ${Tt("가려짐")}${n?`

<i>${n}분 전에 읽은 값입니다</i>`:""}`,soonBought:e=>`방금 산 것(${Z(Te(e))})은 보통 1분 안에 여기 나옵니다.`,soonSold:"방금 판 돈은 보통 1분 안에 여기 나옵니다.",cashLine:e=>`💵 현금: ${Re(e)}`,holding:(e,t,o,n)=>`${e.emoji} ${Z(Te(e))}: ${o===void 0?`${To(t,e)} (지금 가격 없음)`:`${Re(o)}${n===void 0?"":`, ${Xe(n)}`}`}`,nameless:e=>`${e.emoji} ${e.short}: 제가 아는 목록에 없는 코인이라 수량을 알 수 없습니다`,eye:{...Be.ko.eye,but:e=>`그래도 ${e}`,title:"👁️ <b>남이 보는 것</b>",nothing:"아직 공개 기록에 남은 것이 없습니다.",estimate:e=>`<i>${e?`다른 이용자들의 숨은 기록 ${e.toLocaleString("en-US")}개로 `:""}어림짐작한 것이라 틀릴 수 있습니다.</i>`,canFind:"남이 찾아낼 수 있는 것",couldFind:"진짜 돈이었다면 남이 찾아낼 수 있는 것",line:(e,t)=>`
• ${e}  ${t}`,in:(e,t)=>t?`${Z(e)} 들어옴`:`어떤 주소에서 ${Z(e)} 들어옴`,out:(e,t)=>t?`${Z(e)} 나감`:`어떤 주소로 ${Z(e)} 나감`,onlyIf:{in:"보통 주소에서 왔다면",out:"보통 주소로 보냈다면"},trade:(e,t)=>`${ut(e)}${t?" (수수료 포함)":""}`,now:"지금",atAddress:e=>`입금 주소에 ${ce(e)}`,left:e=>`
… 그 밖에 ${e}개. 지갑에서 모두 볼 수 있습니다.`,hidden:`

거래한 사람과 잔고: ${Tt("가려짐")}`,practice:`

<i>연습은 공개 기록에 남지 않습니다.</i>`,better:`<blockquote expandable><b>더 잘 숨으려면</b>
${Be.ko.eye.tips.map(e=>`• ${e}`).join(`
`)}

사람 수가 아니라 기록 수를 셉니다. 한 사람이 여러 개를 남겼을 수도 있습니다.</blockquote>`},search:{result:e=>(e?`🔎 <b>공개 기록에 주소가 있습니다</b>

있어서는 안 되는 일입니다. 마지막 거래를 누가 했는지 누구나 알 수 있습니다. 거래를 멈추고 알려 주세요.
${zs.replace("https://","")}`:`🔎 <b>공개 기록에 주소가 없습니다</b>

마지막 거래의 공개 기록을 전부 읽었지만 입금 주소는 없었습니다.`)+`

기록은 공개 서버에서 받았습니다. 그 서버는 누군가 이 거래를 봤다는 것만 알고, 누구인지는 모릅니다. 직접 열면 BscScan이 IP 주소를 알게 됩니다.`,silent:`🔎 <b>지금은 찾아볼 수 없습니다</b>

답하는 공개 서버가 없습니다. 잠시 뒤 다시 눌러 주세요.`},waitCrowdSet:(e,t)=>`🔔 <b>더 잘 숨을 때 알려 드리겠습니다</b>

다른 이용자들이 AnomaPay를 충분히 쓸 때까지 기다립니다. ${e===void 0?"얼마나 걸릴지는 지금 알 수 없습니다.":`어림잡아 ${Be.ko.span(e)} 걸립니다.`} 그 뒤로도 길게는 12시간을 더 둡니다. 언제 알렸는지 남이 계산해 낼 수 없게 하려는 것입니다.${t?`

그때 이 주문을 다시 가져오겠습니다.`:""}`,notWaiting:"알겠습니다. 기다리지 않겠습니다.",goodMoment:(e,t,o,n)=>`👁️ <b>${t?"이제 잘 숨을 수 있습니다":"전보다 잘 숨을 수 있습니다"}</b>

돈이 들어온 뒤로 다른 이용자들의 입금, 송금, 거래가 ${ft(e)}건쯤 있었습니다. `+(t?"지금 거래하면 시각만으로는 누가 했는지 알기 어렵습니다.":`지금 거래하면 누가 했는지 남이 몇 사람으로 좁힐 수 있습니다. ${o===void 0?"기다릴수록 어려워집니다.":`${Be.ko.span(o)} 더 지나면 남이 알기 어려워질 것입니다.`}`)+(n?`

미뤄 둔 주문: ${he(n)}`:""),noCount:e=>`👁️ <b>숨기 좋은 때를 지금은 알 수 없습니다</b>

${e}부터 답하는 공개 서버가 없어서, 다른 이용자가 얼마나 있었는지 셀 수 없습니다. 계속 확인하고, 알게 되면 알려 드리겠습니다.

기다리지 않으실 거라면, 입금한 뒤 되도록 오래 있다가 거래하세요. 한 시간보다 하루가 훨씬 낫습니다.`,late:e=>`<i>${e}에 있었던 일입니다. 이제야 알려 드립니다.</i>`,stop:(e,t,o,n,s)=>`📉 <b>산 코인이 ${s}% 이상 내렸습니다</b>
${he(`${le(e)}, 구매가보다 ${lt(t)} 내림. 구매 금액 ${ce(o)}, 지금 ${ce(n)}`)}

손절할까요? 승인하기 전에는 아무것도 팔지 않습니다.

${s}%라는 기준은 설정에서 바꿀 수 있습니다.`,profit:(e,t,o,n,s)=>`📈 <b>산 코인이 ${s}% 이상 올랐습니다</b>
${he(`${le(e)}, 구매가보다 ${lt(t)} 오름. 구매 금액 ${ce(o)}, 지금 ${ce(n)}`)}

익절할까요? 승인하기 전에는 아무것도 팔지 않습니다.

${s}%라는 기준은 설정에서 바꿀 수 있습니다.`,kept:e=>`${le(e)}: 그대로 둡니다. 가격이 절반쯤 되돌아오거나 더 사기 전에는 같은 알림을 보내지 않습니다.`,alerts:(e,t,o)=>{const n=[t!==null&&`${t}% 내리`,o!==null&&`${o}% 오르`].filter(Boolean).join("거나 ").replace(/내리$/,"내릴").replace(/오르$/,"오를");return`🔔 <b>가격 알림</b>

${e.length?`${e.join(`
`)}

지우려면 아래에서 누르세요.`:"아직 없습니다."}

<code>비앤비 1000 넘으면 알려줘</code>, <code>페페 10% 내리면 알려줘</code>처럼 보내면 추가됩니다.${n&&`

산 코인이 ${n} 때도 알려 드립니다.`}`},alertLine:(e,t,o)=>`${e.emoji} ${Z(Te(e))} ${$e(o)} USDT ${t==="above"?"이상":"이하"}`,alertShort:(e,t,o)=>`${So(e)} ${$e(o)} ${t==="above"?"이상":"이하"}`,alertHead:`🔔 <b>이렇게 되면 알려 드리겠습니다</b>

`,alertSet:(e,t,o)=>`${e}

지금 ${$e(t)} USDT. ${lt(o)==="0%"?"거의 다 왔습니다.":`${lt(o)} 더 ${o>0?"올라야":"내려야"} 합니다.`}`,ofCost:(e,t)=>` 구매가보다 ${e}% ${t==="above"?"높은":"낮은"} 가격입니다.`,alertPassed:(e,t)=>`${le(e)}: 이미 그 가격입니다. 지금 ${$e(t)} USDT입니다.`,alertFar:(e,t,o)=>`${e.emoji} <b>${le(e)}</b>

지금 가격은 ${$e(o)} USDT라 차이가 큽니다. ${$e(t)} USDT가 맞나요?`,untraded:`

지금은 AnomaPay에서 이 코인을 거래할 수 없습니다.`,alertHit:(e,t,o,n)=>`🔔 <b>${Z(Te(e))}, ${$e(t)} USDT에 닿았습니다</b>

지금 ${$e(o)} USDT, 알림을 건 뒤로 ${Xe(n)}.

아무것도 거래하지 않았습니다.`,later:Be.ko.later,laterAsk:e=>`${at.later(e)}할까요?`,laterSet:e=>`그 가격이 되면 물어보겠습니다. <b>${at.laterAsk(e)}</b>
승인하기 전에는 아무것도 거래하지 않습니다.`,laterDue:(e,t,o,n,s)=>`🔔 <b>${Z(Te(e))}, ${$e(t)} USDT에 닿았습니다</b>

지금 ${$e(o)} USDT, 부탁하신 뒤로 ${Xe(n)}.

${he(at.laterAsk(s))} 승인하기 전에는 ${s.side==="buy"?"사지":"팔지"} 않습니다.`,blind:(e,t)=>`⚠️ <b>가격을 볼 수 없는 코인이 있습니다</b>
${he(`${ka(e)}${e.length>3?` 외 ${e.length-3}개`:""}`)}

${t}부터 가격이 들어오지 않습니다. 다시 들어올 때까지는 가격 알림도, 산 코인이 많이 내리거나 올랐다는 알림도 보내 드리지 못합니다. 들어오면 이어서 지켜봅니다.`,tooManyAlerts:e=>`알림은 ${e}개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.`,when:Be.ko.when,plans:e=>`🗓️ <b>예약 구매</b>

${e.length?`${e.join(`
`)}

지우려면 아래에서 누르세요.`:"아직 없습니다."}

<code>매일 9시 비앤비 5달러 사줘</code>, <code>매주 월요일 저녁 8시 테슬라 20달러</code>처럼 보내면 추가됩니다.

저는 물어보기만 합니다. 살 때마다 승인이 필요합니다.`,planLine:(e,t,o)=>`${e.emoji} ${Z(Te(e))} ${ce(t)}어치, ${o}`,planShort:(e,t,o)=>`${So(e)} ${ce(t)}, ${o.every==="day"?"매일":o.every==="week"?ma[o.weekday??1]:`${o.monthday??1}일`} ${_e(o.hour)}:${_e(o.minute)}`,planSet:(e,t,o,n)=>`🗓️ <b>때가 되면 물어보겠습니다</b>

${e}
첫 번째: ${t}부터 한 시간 안${o?` (${Z(o)})`:""}${n}

살 때마다 승인이 필요합니다.

👁️ 늘 같은 때에 같은 금액만큼 사면, 모두 같은 사람의 거래라는 것을 남이 알아챌 수 있습니다. 그래서 물어보는 시각을 매번 바꿉니다. 금액도 가끔 바꿔 보세요.`,countInUtc:`

지갑을 한 번 열기 전까지는 세계 표준시(UTC)로 셉니다. 한국 시간보다 9시간 늦습니다. 그 뒤로는 계신 곳의 시간으로 셉니다.`,planDue:(e,t,o,n)=>`🗓️ <b>예약한 구매 시간입니다</b>
${he(`${e.emoji} ${le(e)} ${ce(t)}어치${n===void 0?"":`, 지금 가격 ${$e(n)} USDT`}`)}
${o}

승인하기 전에는 아무것도 사지 않습니다.`,planUntraded:e=>`🗓️ <b>예약한 구매 시간인데 지금은 살 수 없습니다</b>
${he(e)}

지금은 AnomaPay에서 이 코인을 거래할 수 없습니다. 다음 예약 때 다시 물어보겠습니다.`,planMissed:(e,t)=>`🗓️ <b>예약한 구매를 놓쳤습니다</b>
${he(e)}

아무것도 사지 않았습니다. ${t}에 물어봤어야 하는데 그러지 못했습니다. 다음 예약 때 다시 물어보겠습니다.`,planSkipped:"이번은 건너뜁니다. 다음 예약 때 다시 물어보겠습니다.",planGoing:"이 예약 구매는 이미 나갔습니다. 끝나면 여기로 알려 드립니다.",planDone:e=>`이 예약 구매는 이미 했습니다: ${e}. 다음 예약 때 다시 물어보겠습니다.`,planStopped:"예약을 지웠습니다. 다시 묻지 않습니다.",tooManyPlans:e=>`예약은 ${e}개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.`,limit:e=>e===null?"제한 없음":ce(e),settings:e=>`⚙️ <b>설정</b>

한 번에 최대: ${e.trade}
하루에 최대: ${e.day}
산 코인이 내리면 알림: ${e.fall}
산 코인이 오르면 알림: ${e.rise}
코인과 금액 가리기: ${e.covered?"켜짐":"꺼짐"}

한도를 넘는 주문은 받지 않습니다. 지갑에서 직접 살 때는 한 번 더 묻습니다.

가리기: 제가 먼저 보내는 소식의 코인과 금액은 눌러야 보입니다. 잠긴 화면에서 남이 읽지 못하게 하려는 것입니다. 가격 알림은 가리지 않습니다.`,covered:"<i>잠긴 화면에서 남이 읽지 못하도록 코인과 금액을 가렸습니다. 누르면 보입니다. 설정에서 바꿀 수 있습니다.</i>",offWord:"꺼짐",ruleAsk:{maxPerTrade:"한 번에 최대 얼마까지 살 수 있게 할까요? (USDT)",maxPerDay:"하루에 최대 얼마까지 살 수 있게 할까요? (USDT)",stopLossPct:"구매가보다 얼마나 내리면 알려 드릴까요?",takeProfitPct:"구매가보다 얼마나 오르면 알려 드릴까요?"},ruleOwn:"하나를 누르거나, 원하는 숫자를 적어 주세요.",ruleSet:`바꿨습니다.

`,forgetAsk:`<b>제가 아는 것을 모두 지울까요?</b>

• 텔레그램 ID, 언어, 시간대
• 계좌의 주소와 보기 전용 열쇠, 거래 목록
• 설정, 알림, 예약 구매, 주문, 가짜 돈

그다음부터는 잔고를 읽거나 미리 알려 드릴 수 없습니다.

돈은 계좌에 그대로 있고, 그 열쇠는 폰에 있습니다. 이 대화는 텔레그램에 보관되니, 지우려면 텔레그램에서 지우세요.`,forgotten:e=>(e?"<b>모두 지웠습니다</b>":`<b>잊었지만, 아직 다 지우지는 못했습니다</b>

${Po.ko}`)+`

계좌와 돈은 지갑에 그대로 있습니다. 다시 지켜보게 하려면 지갑 설정에서 켜세요.`,notWatching:e=>`<b>이제 이 계좌를 지켜보지 않습니다</b>

보기 전용 열쇠를 지웠습니다. 그래서 잔고를 읽거나 미리 알려 드릴 수 없습니다.${e?"":` ${Po.ko}`}

이 열쇠는 바꿀 수 없습니다. 누가 전에 베껴 갔을 것 같으면 지갑 설정에서 새 계좌를 만들고 돈을 옮기세요. 저를 다시 켜는 것도 거기서 할 수 있습니다.`,profile:{short:"내 주소를 남기지 않는 BNB Chain 거래 봇. 기록에는 거래만 남고, 누가 했는지는 남지 않습니다. 비공식, 오픈소스.",about:`거래는 보여도, 누군지는 안 보입니다.

• AnomaPay 안에서 사고팔아서 공개 기록에 누가 했는지 남지 않습니다
• 돈을 움직이는 열쇠는 폰에만 있습니다. 봇은 볼 수만 있습니다
• 가격 알림, 예약 구매, 산 코인이 많이 내리거나 오를 때 먼저 말을 겁니다
• 가짜 돈으로 전부 해 볼 수 있습니다

비공식 오픈소스 프로젝트이며, Anoma, AnomaPay, Binance가 만든 것이 아닙니다.`,commands:{start:"메뉴",buy:"구매",sell:"판매",balance:"내가 가진 것",stranger:"남이 보는 것",alerts:"가격 알림",plans:"예약 구매",settings:"한도와 그 밖의 설정",practice:"가짜 돈으로 연습",language:"한국어 / English",help:"쓸 수 있는 말",forget:"봇이 아는 내 정보 지우기"},menuButton:"지갑"}},Co={en:st,ko:at};function zi({openly:e,coverTold:t,lang:o},n){if(e)return{text:Ps(n),explains:!1};const s=!t&&vr(n);return{text:s?`${n}

${Co[o??"en"].covered}`:n,explains:s}}const Ki=`abandon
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
`),Aa=e=>e.normalize("NFKC").toLowerCase().split(/[^\p{L}]+/u).filter(Boolean),xa=new Set(Ki);function Et(e){const t=[...new Set(Aa(e))];return{words:t.length,known:t.filter(o=>xa.has(o)).length}}const Gi=/(?<![\w/])(?:0x)?(?:[\da-f]\s?){63}[\da-f](?![\da-z])/i;function Qi(e){if(Gi.test(e))return"key";const{words:t,known:o}=Et(e);if(t>=12&&o>=t*.8)return"words";let n=0;return Aa(e).some(s=>(n=xa.has(s)?n+1:0)>=8)?"words":void 0}const Vi=/(?:https?:\/\/|\bwww\.)\S+|\b[a-z\d-]+(?:\.[a-z\d-]+)*\.[a-z]{2,}\/\S+/gi,Xn=/0x(?:[\da-fA-F]{64}|[\da-fA-F]{40})(?![\da-zA-Z])|(?<![\da-zA-Z])(?=[A-Za-z]*[1-9])[1-9A-HJ-NP-Za-km-z]{32,}(?![\da-zA-Z])/g;function Xi(e,t,o){const n=i=>{const l=Wt(e,i)??Wt(e,o?.(i)??"");return l?.symbol===ae?void 0:l?.address};let s=!1,a;const r=new Set;return{text:t.replace(Vi,i=>{const l=i.match(Xn)??[];if(!l.length)return i;const k=l.map(n).findLast(Boolean);return s||=!k,` ${k??""} `}).replace(Xn,i=>{const l=n(i);return l?r.add(l):Wt(e,i)||(a??=i),l??i}),lost:s,stranger:a,coin:r.size===1?[...r][0]:void 0}}const Sa=["what","instead","private","wait","safe","words","cost","time","where","gone","stocks","advice","history"],Zi=e=>Sa.includes(e),Ji=[["instead",/\b(?:instead of|rather than|why not|better than|different from|difference|have (?:its|their) own|my (?:own |existing )?anoma ?pay account)\b.*(?:anoma|app|bot|here|$)|\banoma\w* .*\b(?:own (?:app|bot)|telegram bot)\b/,/(?:아노마 ?페이|anoma ?pay).*(?:앱|계좌|계정|봇|차이|말고|대신|있는데|되지)/],["deposit",/\b(?:sent|deposit\w*|transferred|paid in)\b.*(?:n't|\b(?:not|never|nothing|missing|where))\b|\bnot (?:arrived?|showing|received)\b|\bwhere (?:do|can) i (?:get|find|buy) (?:some )?usdt\b/,/(?:입금|돈|송금|보냈)\S* (?:\S+ )?안 ?(?:와|왔|보여|보이|떠|뜨|나와|도착)|안 ?들어[왔와오]|어디로 ?(?:\S+ )?(?:보내|넣|입금)/],["wait",/\b(?:how (?:long|many (?:days|hours))|when|why|do i|should i|must i|have to|need to)\b.*\bwait(?:ing)?\b(?!.*\b(?:finish\w*|done|complet\w*|arriv\w*|confirm\w*|go through)\b)|\b(?:how (?:long|soon)|when)\b.*\bafter (?:a |the |my |i )?(?:deposit\w*|put\w*|pay\w*)|\bwhen (?:should|can|do|may|must) i (?:start |make )?(?:a |my |the )?(?:first )?trad(?:e|ing)\b|\b(?:well|better) hidden\b|\bhide better\b|\b(?:until|when|how long)\b.* hidden\b|\b(?:hard|hardly|easy|easily)\b.*\blink(?:ed)?\b|\blucky guess\b|\bnarrow\w*\b|\bcount\w* (?:the )?other/,/쉽게 ?알 ?수|짐작(?:으로)?|좁(?:힌|힐|혀|아|은)|어떻게 ?(?:세|셌|셉)|언제(?:쯤)? ?숨|왜 ?기다|며칠|몇 ?일(?!전)|얼마나 ?(?:오래 ?)?기다|기다려야|언제(?:쯤|부터)? ?(?:거래|매매)(?!.*(?:끝|완료|체결))|(?:입금|넣)\S* (?:\S+ )?(?:바로|곧바로|곧장|언제|얼마나(?! ?걸))|잘? ?숨[기을] ?(?:좋을 ?)?때/],["words",/\b(?:seed|mnemonic|recovery|back ?up|restore|private keys?|secret (?:keys?|phrase|words?)|24 words|(?:lost|lose|losing|forgot|forget|find|where are|what are) (?:my |the )?words|password|log ?in|(?:lost|lose|losing|broke|change[ds]?|new|two|both|second|another|other|different) (?:my |a |the )?(?:phones?|devices?)|(?:phone|device) (?:is |was |got |gets )?(?:lost|stolen|broken|dies|died))\b/,/시드|니모닉|복구|복원|되찾|백업|(?:개인|비밀|프라이빗) ?키|단어|비밀 ?번호|비번|로그인|(?:폰|기기)[을를이가은는]? ?(?:잃|분실|잊|바꾸|바꿨|바뀌|고장|도난|훔|깨)|(?:새|다른|두) ?(?:폰|핸드폰|휴대폰|기기)|기기 ?변경/],["safe",/\b(?:safe|safety|safely|secure|security|hack(?:s|ed|ers?|ing)?|steal(?:s|ing)?|stolen|scam(?:s|mers?)?|legit|rug(?:pull)?|trust(?:ed|worthy)?|audit(?:s|ed)?|why (?:do|does|can|should|must) .*\b(?:see|know|watch|read|look at)\b.*\b(?:my (?:balance|account|money|trades|coins)|everything)|custody|(?:non-?)?custodial|risk(?:s|y)?|keys?|lose (?:my |all )*(?:money|funds)|a lot of money|is (?:this|it) (?:for )?real)\b/,/왜 ?(?:\S+ )*(?:잔고|계좌|거래|돈)\S* ?(?:\S+ )?(?:보|봐|볼|아는|알)|(?:잔고|계좌|거래|돈)\S* ?왜 ?(?:보|봐|볼|아는|알)|안전|보안|해킹|해커|훔쳐|훔치|먹튀|사기(?:야|인|예|이|임|냐|는|죠|꾼|아)|믿을|믿어도|믿고|위험|열쇠|(?:^| )키[는를가은] |떼먹|큰 ?돈|(?:가져|빼)(?:가|갈)|^(?:이거|이게|이건|여기) ?(?:진짜|실화|리얼)(?:야|예요|에요|인가|냐|임|입니까)/],["gone",/\b(?:disappears?|vanish(?:es)?|offline|(?:shuts?|goes) down|(?:is|are) (?:the |your )?(?:anoma ?pay|bot|servers?|service|app|wallet|site|it|this) down|goes (?:away|bankrupt)|stops? (?:working|running)|(?:if|when) .*(?:stops?|closes?|gone|dies|fails?))\b/,/(?:봇|서버|페이|서비스|회사|아노마)\S* ?(?:사라|없어|망하|망해|망할|멈추|멈춰|멈출|꺼지|꺼져|닫|중단|종료|죽|파산)|(?:사라지|없어지|망하|멈추)면/],["time",/\b(?:how (?:long|fast|quick|slow)|slow(?:er)?|fast(?:er)?|quick(?:er)?|speed|stuck|pending|takes? (?:so |too |this )?long|snip(?:e|er|ing)|did (?:it|that) (?:work|go through))\b/,/얼마나 ?걸|오래 ?걸|시간[이은]? ?(?:얼마나|오래|걸)|느려|느린|느리|빨라|빠르|빠른|속도|몇 ?(?:분|초)|언제 ?(?:끝|완료|체결)|안 ?끝나|멈췄|멈춘|스나이[핑퍼]/],["cost",/\b(?:fees?|gas|slippage|commissions?|costs?|charges?|expensive|free)\b|^how much(?: is (?:it|this))?\W*$/,/수수료|가스비|슬리피지|비용|공짜|무료|떼(?:가|어)|^(?:이거 ?|이건 ?)?얼마(?:야|예요|에요|죠|지|인가요?|입니까)?\W*$/],["private",/\b(?:private|privately|privacy|anonym\w*|track(?:s|ed|ing|able)?|trac(?:e|es|ed|eable|ing)|visible|hidden|hides?|public record|on-?chain|bscscan|(?:who|can|could|do|does|will) (?!i\b|you know\b).*\b(?:sees?|knows?|find out|read|tell (?:that|who|it)|find me|follow me))\b/,/익명|추적|프라이버시|사생활|공개|들키|(?:누가|남이|남들이|남한테|다른 ?사람|바이낸스|정부|국세청|경찰|텔레그램|친구).*(?:알|볼|봐|보|읽)|(?:숨|가려|감춰)\S* ?(?:지|져|줘|주|나|돼|되)|티 ?(?:나|안)|보이(?:나|냐|니|는|지|죠)|(?:안|진짜|정말|다) 보여|주소\S* 보여/],["stocks",/\b(?:real|actual) (?:shares?|stocks?)\b|\b(?:stocks?|shares?)\b.*\breal\b|\bdividends?\b/,/진짜 ?주식|주식.*(?:진짜|실제)|배당/],["advice",/\b(?:recommend\w*|suggest\w*|advice|gainers?|trending|predict\w*|(?:what|which)\b.*\b(?:buy|good|best)|(?:best|good) (?:coins?|tokens?|stocks?))\b/,/추천(?!인)|전망|유망|급등주|좋은 ?(?:코인|종목|주식)|뭐가 ?(?:좋|오를)|뜨는|뜰 ?(?:코인|종목)/],["history",/\b(?:history|transactions?|trades|past orders|statement|export|csv|tax(?:es)?)\b/,/내역|기록|세금|영수증|(?:내|지난|최근) ?거래/],["where",/\b(?:kyc|passport|id card|identity|verif\w+|sign ?up|regist\w+|e-?mail|phone number|how old|under ?age|minor|country|countries|(?:in|from) the us|usa|united states|america|region|available in|(?:il)?legal|allow(?:s|ed)?|banned|who can use|where (?:can i use|does (?:it|this) work))\b/,/신분증|(?<!수익 ?)인증|가입|이메일|전화번호|나이|미성년|몇 ?살|나라|국가|미국|한국|해외|외국|합법|불법|허용|금지|(?:누가|어디서?) ?(?:쓸|쓰|써|사용|돼|되)/],["what",/\b(?:what(?:'?s| is| are) (?:this|that|you|it|the bot|anoma\w*)|who (?:are you|made|makes|built|runs|owns|created|is behind)|are you (?:an? |the )?(?:bot|human|real|robot|person|ai|binance|anoma\w*|telegram)|official|unofficial|anoma ?pay|open ?source|source code|github|about (?:you|this bot)|different|why should i use|make this)\b/,/(?:너|넌|이거|이건|이게|봇)[은는이]? ?(?:대체 |도대체 )?(?:뭐|누구|뭔|무엇|무슨|정체)|공식|누가 ?만(?:들|든)|만든 ?(?:사람|곳|데|것|거)|소스|깃허브|아노마 ?페이|아노마[가는란]? ?(?:뭐|무엇|뭔|뭡)|사람(?:이야|이에요|이세요|인가| 있)|차이|뭐가 ?(?:달라|다르|다른)|왜 ?(?:써|쓰)/],["withdraw",/\b(?:withdraw\w*|(?:get|take|move|pull) (?:my |all |the )*(?:money|funds|usdt) (?:out|back))\b/,/출금|인출|돈\S* ?(?:\S+ )?(?:빼|뺄|뽑|꺼내)/],["deposit",/\b(?:deposit\w*|top ?up|(?:add|put in|fund) (?:my )?(?:money|funds|usdt|account|wallet)|bep-?20)\b/,/입금|충전|돈\S* ?(?:\S+ )?넣/]],ec=[["instead",/\banoma\w*\b.*\b(?:own (?:app|bot)|telegram bot)\b/],["deposit",/\b(?:which|what) (?:network|chain)\b|(?:어느|무슨|어떤) ?(?:네트워크|체인|망)|(?:돈|입금)\S* ?(?:들어왔|왔|됐|되었)(?!으|을)/],["wait",/\b(?:hard|hardly|easy|easily)\b.*\blink(?:ed)?\b(?!.*\b(?:me|my)\b)|\blucky guess\b|\bnarrow\w*\b/],["private",/\blink(?:s|ed|ing)? (?:(?:this|that|it|my) (?:\w+ )?)?(?:to|with) (?:me|my)\b/],["safe",/\bcan (?:you|it|the bot|this bot|anyone|anybody|somebody|someone|they|anoma\w*) (?:\w+ )?(?:spend|take|use|move|touch|access) (?:all )?(?:of )?my (?:money|funds|coins|usdt|crypto|balance)\b(?!.*\bto\b)|사기 ?(?:아니|아냐|맞)/],["time",/\b(?:trade|order|swap|it|this)(?:'s| is)? (?:still )?(?:stuck|pending)\b|\b(?:is|was) (?:it|my (?:trade|order|swap|payment)) (?:done|finished|completed?|filled|through)\b|(?:거래|주문|구매|판매|매수|매도|송금|체결|완료)\S* ?(?:됐|되었|된 ?거|끝났)(?!으|을)/],["cost",/(?<!\b(?:no|without) )\bfees?\??$|수수료[는가은]?\??$/]],Zn=/\?|^(?:and |so |but |ok |hey |hi |please )?(?:how|what|what's|whats|why|which|who|where|when|is|are|am|can|could|do|does|did|should|will|would|tell me)\b|얼마|어떻|왜|뭐|뭘|뭔|무엇|무슨|언제|누가|누구|어디|어때|(?:나요|까요?|냐|니|죠|되나|돼|되|임)$|알려/,tc=/\bshould i (?:buy|sell|trade|invest|hold|get)\b|\bwhat to buy\b|\b(?:buy|get|pick|choose) (?:me )?(?:something|anything|the best|a good)\b|\b(?:is|are) .*\bgood (?:buy|investment|time|idea|coin|token)\b|^(?:will|is|are|does|do|can) (?!.*\b(?:alert|tell|notify|remind|if|when|buy|sell)\b).*\b(?:go(?:ing)?(?: to go)? (?:up|down)|pump|dump|moon|rise|crash)\b|(?:^|\s)(?:뭐|뭘|무엇을|어떤 ?거|어느 ?거) ?(?:사지|살까|사야|사면)|추천(?!인)|(?:살까|팔까) 말까|오를까|떨어질까|내릴까|(?:오를|떨어질|내릴) ?(?:것|거) ?같|(?:사|팔아)도 ?(?:돼|되|될|괜찮)/,oc=/^(?:how|what|what's|whats|which|where|why|who|should|어떻게|어떡해|어디|어디서|뭐|뭐야|뭐라고|뭘|뭐를|무엇을|무엇|무슨|어떤|왜|(?:방)?법[은이을]?)$/,Lo=e=>e.normalize("NFKC").toLowerCase().replace(/[’‘`´]/g,"'").replace(/\s+/g," ").trim(),Jn=e=>oc.test(e),po=e=>{const t=Lo(e);return Zn.test(t)||Zn.test(t.replace(/[!.~\s]+$/,""))},nc=e=>tc.test(Lo(e)),sc=e=>ec.find(([,t])=>t.test(Lo(e)))?.[0];function pn(e){const{words:t,known:o}=Et(e);if(t>=3&&o===t)return;const n=Lo(e);return Ji.find(([,s,a])=>s.test(n)||a.test(n))?.[0]}const ac=e=>e.split(/\s+/),Ta=e=>new Map(e.flatMap(([t,o])=>ac(o).map(n=>[n,t]))),rc=Ta([["buy","buy buying get getting grab purchase ape invest spend put throw"],["sell","sell selling dump unload liquidate close exit"],["swap","swap convert exchange trade turn switch"],["alert","alert alerts notify ping remind watch warn inform"],["price","price prices quote chart charts"],["deposit","deposit"],["withdraw","withdraw send transfer"],["plan","schedule scheduled recurring regularly regular auto automatic automatically dca"],["not","dont cannot not never"],["off","cancel stop delete remove undo abort clear off nevermind"],["if","if when once whenever after until till unless"],["up","up rise rises rising rose risen gain gains gained climb climbs climbed jump jumps jumped pump pumps pumped increase increases increased"],["down","down drop drops dropping dropped fall falls falling fell fallen lose loses lost crash crashes crashed dips dipped dumps decrease decreases decreased"],["above","above over exceed exceeds higher"],["below","below under beneath lower"],["hit","hit hits reach reaches reached touch touches gets becomes equals cross crosses costs moves moved"],["limit","limit"],["to","to"],["by","by"],["at","at"],["all","all everything entire whole"],["except","but except keep keeping leave leaving"],["foreign","won krw eur euro euros gbp pound pounds jpy yen cny yuan € £ ¥ ₩"],["later","tomorrow tonight later soon next"],["oddtime","hour hours minute minutes day days week weeks month months year years weekday weekdays weekend weekends biweekly hourly yearly twice every each last"],["memes","meme memes memecoin memecoins"],["stocks","stock stocks equity equities"],["filler",`of for worth with into in my mine me the a an please pls plz on some and i i'd i'll i'm i've im want wanna would like can could may will do or you u we us our let's lets go goes going gone went gonna
     ahead just now right away today immediately asap quickly quick fast hey hi hello yo ok okay yes yeah yep sure thanks thank thx ty bot sir this that it its it's is be are amount order
     place make do give gimme from using use via coin coins token tokens share shares etf etfs usd usdt dollar dollars buck bucks $ current currently market holding holdings position have has hold own got more
     another again only exactly about around extra back value then rest bag bags stack balance wallet account funds money am`]]),nt="(?:해|해요|해줘|해줘요|해줘여|해주세여|해줘라|해주세요|해주십시오|해주라|해줄래|해줄래요|해주실래요|해주시겠어요|해라|하자|하고|하기|하라고|할게|할게요|할께|할래|할래요|할까|할까요|합니다|하겠습니다|하려고|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|좀|요)?",He="(?:줘|줘요|줘여|줘용|주세여|주세용|주셈|줘라|주세요|주십시오|주라|주라고|줄래|줄래요|주실래요|주시겠어요|줄게|줄게요|주실|주면|주시면|주고|줄)",ic=/(?:으로|이랑|에서|까지|부터|을|를|은|는|이|가|도|만|로|의|에|랑|하고|과|와|나|요)$/u,cc=[[["buy"],new RegExp(`^(?:사(?:${He}|자|자고|라|라고|봐|봐요|보자|볼게|볼래|볼까|요|죠|고|기|게|다|다줘|면|려고|려고요|두자|둬|놔|놔줘|놓자|는)?|살(?:래|래요|게|게요|께|께요|까|까요|거야|거예요|겁니다)?|삽니다|산다|사겠습니다|사(?:셈|쥬|십시오)|(?:매수|구매|구입|추매|추가매수)${nt}|담아${He}?|담자|담을래)$`)],[["sell"],new RegExp(`^(?:팔(?:아(?:${He}|라|라고|요|봐|버려|버리자|치워|치우자)?|자|래|래요|게|게요|께|고|기|다|면|려고|려고요|까|까요|거야|거예요|겁니다|겠습니다)|팝니다|판다|파는|팔(?:셈|쥬|십시오)|털(?:어(?:${He}|버려|버리자)?|자)|(?:매도|판매|처분|청산|현금화|정리)${nt}|던져|던지자)$`)],[["swap"],new RegExp(`^(?:바꿔${He}?|바꾸(?:자|고|기)|바꿀(?:래|게|까)요?|(?:환전|교환|스왑)${nt})$`)],[["alert"],new RegExp(`^(?:알려(?:${He}|라|요)?|(?:알림|알람)(?:을|이|도)?${nt}|울려${He}?|말해${He}?|얘기해${He}?|연락${nt})$`)],[["price"],/^(?:가격|가격은|가격이|가격을|시세|시세는|시세가|시세를|얼마|얼마야|얼마예요|얼마에요|얼마인가요|얼마임|얼마니|얼마지|얼마죠|얼마나|차트|차트를)$/],[["deposit"],new RegExp(`^(?:입금|충전)${nt}$`)],[["withdraw"],new RegExp(`^(?:(?:출금|인출|송금|전송)${nt}|보내(?:${He}|기|자|고)?)$`)],[["line"],new RegExp(`^(?:(?:손절|익절|손절매|스탑로스)(?:선|가)?(?:을|를)?${nt})$`)],[["plan"],new RegExp(`^(?:정기|정기적으로|자동|자동으로|꾸준히|예약${nt})$`)],[["off"],new RegExp(`^(?:(?:취소|중지|중단|해제|삭제)${nt}|그만(?:해|둬|두자|하자|할래)?|지워${He}?|지우(?:기|자)|꺼${He}?|끄(?:기|자|고)|없애${He}?|멈춰${He}?|됐어|됐어요|관둬|관두자)$`)],[["not"],new RegExp(`^(?:안|안(?:돼|되|될|사|살|팔)[가-힣]*|ᄂ+|못|싫(?:어|어요|다|은데|은데요|습니다)|마|마라|마요|마세요|말자|말래|말아${He}?|않(?:아|을래|을게|고)|(?:사|팔)지(?:마|마라|마요|마세요|말고|말자|말아|않아|않을래)?)$`)],[["up","if"],/^(?:오르면|오르거든|오를때|올라가면|올라오면|올랐으면|올랐을때|상승하면|상승시|상승했을때|뛰면|뛰었을때|급등하면|폭등하면|떡상하면|높아지면|높으면|비싸지면|비싸면)$/],[["up"],/^(?:오르|오를|오르거나|올라|올라갈|올라가거나|상승|상승할|급등)$/],[["above","if"],/^(?:넘으면|넘어가면|넘어서면|넘기면|넘을때|넘었을때|이상이면|이상되면|이상일때|초과하면|초과면|초과시|돌파하면|돌파시|돌파했을때|뚫으면|뚫리면|뚫었을때|위면|위로가면|위일때)$/],[["above"],/^(?:이상|이상으로|초과|위|위로|돌파|넘을|넘어|넘게|넘어갈)$/],[["down","if"],/^(?:내리면|내리거든|내릴때|내렸을때|내려가면|내려오면|떨어지면|떨어질때|떨어졌을때|하락하면|하락시|하락했을때|빠지면|빠졌을때|급락하면|폭락하면|떡락하면|낮아지면|낮으면|싸지면|싸면)$/],[["down"],/^(?:내리|내릴|내리거나|내려|내려갈|떨어|떨어질|떨어져|떨어지거나|하락|하락할|급락)$/],[["below","if"],/^(?:이하면|이하이면|이하로가면|이하일때|미만이면|미만일때|아래면|아래로가면|아래일때|밑이면|밑일때|밑돌면|깨지면|깨면|깨졌을때)$/],[["below"],/^(?:이하|이하로|미만|미만으로|아래|아래로|밑|밑으로)$/],[["hit","if"],/^(?:되면|되거든|될때|됐을때|되었을때|가면|오면|닿으면|닿았을때|도달하면|도달시|도달했을때|움직이면|변하면|찍으면|찍을때|찍었을때|이면|일때|뜨면)$/],[["hit"],/^(?:될|도달|도달할|찍을)$/],[["limit"],/^(?:지정가|지정가로)$/],[["if"],/^(?:만약|만약에|만일|때|때에|때마다|경우|경우에)$/],[["all"],/^(?:전부|전부다|다|전량|모두|모두다|몽땅|싹|싹다|전체|죄다)(?:를|을|요)?$/],[["except"],/^(?:남기고|남겨|남겨두고|남겨놓고|빼고|제외|제외하고|제외한|놔두고)$/],[["foreign"],/^(?:원|원어치|만원|만원어치|천원|유로|엔|위안|파운드)$/],[["later"],/^(?:내일|모레|글피|이따|이따가|나중|나중에|다음|다음주|다음주에|다음달|다음달에|다음에|곧)$/],[["oddtime"],/^(?:매시간|매시|격주|격일|격월|매년|평일|평일에|주말|주말에|마다|말일|월말|월초|시간|하루|일주일)$/],[["memes"],/^(?:밈|밈코인|밈코인을|밈코인도)$/],[["stocks"],/^(?:주식|주식을|주식도)$/],["filler",/^(?:어치(?:만|를|씩)?|씩|치|좀|조금|조금만|약간|살짝|코인|코인을|토큰|종목|etf[를을은는도]|지금|바로|당장|그냥|일단|오늘|제발|빨리|얼른|어서|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|해|해줘|해줘요|해주세요|해줄래|해줄래요|해라|하자|할게|할게요|할래|할래요|합니다|하고|하기|하는|싶어|싶다|싶어요|싶은데|싶은데요|싶습니다|줘|줘요|주세요|줄래|줄래요|주라|주실래요|내|제|내가|제가|나|나는|저|저는|나의|저의|네|넵|예|응|어|음|야|봇|봇아|저기|저기요|혹시|한번|한번만|한|번|만큼|정도|정도만|쯤|더|가진|가진거|가진것|가지고|가지고있는|있는|보유|보유한|보유중인|갖고|거|것|걸|그거|이거|걸로|으로|로|을|를|은|는|이|가|도|만|의|에|에서|주문|주문해|주문해줘|주문할게|넣어줘|거래|거래해줘|시장가|시장가로|현재가|현재가로|현재|안녕|안녕하세요|고마워|감사|감사합니다|고고|돈|불|설정|설정해|설정해줘|맞춰|맞춰줘|걸어|걸어줘|켜|켜줘|가격에|시세로|그리고|나머지|나머지는|남은|산|샀던|모은|들고|들고있는|이제|그럼|그러면|자|아|오|와|님|봇님|수|있나요|있어요|있어|있을까요|있니|있을까|좋겠다|좋겠어|좋겠어요|좋겠습니다|고맙겠습니다|감사하겠습니다|다시|또|다른|다른거|아무|아무거나|뭐|뭐든|돼|돼요|되나요|될까요|받아|받아요|나와|나와요|[\u110f\u1112\u1172\u116e\u110b\u1100]+)$/]],dc=Ta([["am","§am 오전 오전에"],["pm","§pm 오후 오후에"],["morning","morning mornings 아침 아침에 아침마다"],["noon","noon midday 정오 정오에 점심 점심에"],["afternoon","afternoon afternoons"],["evening","evening evenings 저녁 저녁에 저녁마다"],["night","night nights 밤 밤에 밤마다"],["midnight","midnight 자정 자정에"],["dawn","새벽 새벽에"],["day","낮 낮에"]]),lc=[[/^(?:sun|sundays?|일요일.*|일욜)$/,0],[/^(?:mon|mondays?|월요일.*|월욜)$/,1],[/^(?:tues?|tuesdays?|화요일.*|화욜)$/,2],[/^(?:wed|wednesdays?|수요일.*|수욜)$/,3],[/^(?:thu|thurs?|thursdays?|목요일.*|목욜)$/,4],[/^(?:fri|fridays?|금요일.*|금욜)$/,5],[/^(?:sat|saturdays?|토요일.*|토욜)$/,6]],uc="(?:sun|mon|tue|wed|thu|fri|sat)[a-z]*",hc=[[/([a-z]{2,})\/usdt?\b/g,"$1"],[/(\d) ?\/ ?(day|week|month)\b/g,"$1 §$2 "],[/\b(?:a|one) share\b/g,"1 share"],[/\btwo shares\b/g,"2 shares"],[/(?<![가-힣])(?:한|하나) ?(주|개)(?=만|씩|를|을|\s|$)/g,"1$1"],[/(?<![가-힣])두 ?(주|개)(?=만|씩|를|을|\s|$)/g,"2$1"],[/(\p{Sc}) (?=\d)/gu,"$1"],[/(\d) (?=(?:달러|달라|딸라|불|usdt|usd|dollars?|bucks?|tether|테더|%|퍼센트|프로|percent|pct|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|위안|파운드|shares?|coins?|tokens?|pieces?|units?)(?![a-z\d]))/g,"$1"],[/(\d) (?=\$(?![\p{L}\d]))/gu,"$1"],[/(\d) (?=(?:개|주|원)(?=\s|어치|씩|만|을|를|으로|$))/g,"$1"],[/(\d) (?=(?:만|천|백)\s?(?:원|달러|불))/g,"$1"],[/(s&p|\bsp|에스앤피) ?-?500(?=\s|[를을은는이가도에의로]|으로|만(?! ?(?:원|달러|불))|$)/g,"s&p"],[/(nasdaq|나스닥) ?-?100(?=\s|[를을은는이가도에의로]|으로|만(?! ?(?:원|달러|불))|$)/g,"$1"],[/(\d(?:달러|달라|딸라|불|usdt|%|퍼센트|프로)?) ?(?:이?면|일 ?(?:때|경우)에?)(?=\s|$)(?!.*(?:얼마|몇|충분)| ?돼)/g,"$1 되면 "],[/(\d\S*) ?(?:이상|넘게|초과)(?:이?나)? (?=(?:더 )?(?:오르|오를|올라|올랐을|상승|뛰|급등|폭등|떨어지|떨어질|떨어졌을|내리|내릴|내려|내렸을|하락|빠지|빠질|빠졌을|급락|폭락))/g,"$1 "],[/(?<=\b(?:drop|fall|down|lose|crash|dip|decrease|rise|gain|up|climb|jump|pump|increase)[a-z]* (?:by )?)(?:more than|at least|over) (?=\$?\d)/g,""],[/(?<=\b(?:alert|notify|ping|remind|warn|tell me|let me know|if|when|once)\b.*)\b(?:(?:less|lower|cheaper) than|at most) (?=\$?\d)/g," below "],[/(?<=\b(?:alert|notify|ping|remind|warn|tell me|let me know|if|when|once)\b.*)\b(?:(?:more|higher|greater) than|at least) (?=\$?\d)/g," above "],[/([가-힣]*[랐렸졌었했됐])을 (?=때)/g,"$1을"],[/(상승|하락|돌파|도달|초과) (?=시(?:\s|$))/g,"$1"],[/([가-힣])(?=[+-]?\$?\d)/g,"$1 "],[/(?<![\p{L}\d])(buy|sell)(?=\$?\d)/gu,"$1 "],[/(?<=\d%)(?=[a-z])/g," "],[/(\d) ?분의 ?(\d)/g,"$2/$1"],[/삼 ?분의 ?일/g," 1/3 "],[/삼 ?분의 ?이(?=\s|$|만|를)/g," 2/3 "],[/사 ?분의 ?일/g," 1/4 "],[/\b(?:one|a) (?=(?:half|third|quarter)\b)/g,""],[/\btwo[ -]thirds\b/g," 2/3 "],[/\bthree[ -]quarters\b/g," 3/4 "],[/(?<=\b(?:buy|get|spend|invest|grab|purchase) )up to (?=\$?\d)/g,""],[/(사|팔아) (?=(?:놔|놓|두|둬|버려|버리)[가-힣]*(?:\s|$))/g,"$1"],[/\bstop[ -]?loss(?:es)?\b|\btake[ -]?profits?\b|\b(?:tp|sl)\b/g," §line "],[/(?:(?<![\p{L}\d])(?:ca|contract|token|address|contract address|token address|컨트랙트|컨트랙트 주소|토큰 주소|코인 주소|주소)) ?(?=0x[\da-f]{40}(?![\da-z]))/gu," "],[/\bget rid of\b|\bcash out\b/g," sell "],[/\b(?:to|into|for|in) (?:(?:cash|usdt?|dollars?|bucks|tether)\b|\$(?!\d))/g," to usdt "],[/\b(?:get|take|pull) (?=(?:(?:my|me|all(?: of)?|some|everything|half|money|profits?|\$?\d[\d.]*[a-z$]*|usdt|usd|dollars?|bucks?) )*(?:(?:back |out )?from|out of) (?!(?:my |the )?(?:wallet|balance|account|funds)\b))/g," sell "],[/^(?!.*\b(?:buy|get|sell)\b)(?=.* (?:back )?(?:to|into|in|for) usdt(?: (?:please|pls|plz|now|asap))? *$)(.*)\b(?:put|invest|spend|throw|move|turn)\b/,"$1 sell "],[/^(?!.*\b(?:buy|get|grab|purchase|sell|swap|convert|exchange|trade|switch|alert|send|withdraw)\b)(.*\p{L}.*?) (?:back )?(?:to|into) usdt(?= *(?:please|pls|plz|now|asap)? *$)/u,"$1 swap to usdt"],[/\b(?:buy|get|grab|purchase)(?: (?:me|back|some|my))* (?=\$?[\d.]*(?:usdt|usd|dollars?|bucks?|cash|\$)?(?: (?:of |in )?usdt)? (?:back )?(?:with|using|from|for(?= (?:all|half|some|my|\d))) (?:(?:all|half|some|of|my|the|\d[\d.]*%?) )*(?!usdt|usd|cash|wallet|balance|account|\d|\$)\p{L})(?=\$|[\d.]+(?:usdt|usd|dollars?|bucks?|\$)|usdt|cash)/gu," sell "],[/\b(?:buy|get|grab|purchase)(?: me| back)* (?=(?:\$[\d.]+|[\d.]+ ?(?:usdt|usd|dollars?|bucks?|\$)) for (?!usdt|usd|cash|\d|\$)\p{L})/gu," "],[/^ ?(?:i |i'm |im |i am )?(?:(?:want|wanna|need|get|going|to|be|all|go) )*out of (?=(?:my |all |this |that )*(?!money|cash|usdt|usd|funds|time|wallet|balance|account)\p{L})/u," sell "],[/\bout (?:of|from)\b/g," from "],[/현금으로/g," usdt로 "],[/^(?!.*(?:사|살|삽|매수|구매|구입|담|팔|팝|매도|판매|처분|청산|정리|던|바꿔|바꾸|바꿀|환전|교환|스왑|알려|알림|알람|입금|출금|송금|보내|이체))(.*\p{L}.*?) (?:usdt|달러|달라|테더|돈)(?:으로|로)(?= *(?:다시|좀|해 ?줘\S*|해 ?주세요|부탁\S*|요)? *$)/u,"$1 usdt로 바꿔줘"],[/([\p{L}&]+)로 (?:usdt|달러|테더) (?=(?:사|매수|구매))\S+/gu,"$1 usdt로 바꿔줘"],[/(?<!\p{L})(?!(?:계좌|지갑|잔고|은행|거래소|여기|거기)에서)([\p{L}&]+)에서 (.*?)(?:빼|꺼내)(?:줘|줘요|주세요|줄래|자|기|서)?(?= |$)/gu,"$1 $2 팔아줘"],[/\bonce(?= *$)/g," "],[/\bbuy the dip\b/g," buy "],[/\b(?:let me know|tell me|message me|text me)\b|\b(?:want|wanna|like|need) (?:to )?know (?=when|if|once)/g," alert "],[/\bset (?:up )?(?=.*\balerts?\b)|\b(?:breaks|trades) (?=above|over|below|under|at)/g,""],[/\b(?:alert|notify|ping|remind|warn) me\b/g," alert "],[/\bnever ?mind\b/g," nevermind "],[/\bas soon as\b/g," once "],[/\bhow (?:much|many)\b/g," price "],[/\b(?:do|does|did|can|could|should|would|will) not\b/g," don't "],[/\b(?:nearly|almost) (?:all|everything)\b|거의 ?(?:전부|모두|다)(?=\s|$)/g,` ${ko*100}% `],[/\bof all\b/g," of "],[/올인|풀매수|몰빵/g," 사 전부 "],[/풀매도/g," 전부 팔아 "],[/\bdoubles\b/g," rises 100% "],[/(?<![\d:])(\d{1,2}):(\d{2})(?: ?([ap]m)(?![a-z]))?(?:에|마다)?(?![a-z\d])/g," §t$1:$2 §$3 "],[/\bhalf past (\d{1,2})(?: ?([ap]m)\b)?/g," §t$1:30 §$2 "],[/(?<![\d:])(\d{1,2}) ?o'?clock(?: ?([ap]m)\b)?/g," §t$1:00 §$2 "],[/(?<![\d:])(\d{1,2}) ?([ap]m)(?![a-z])/g," §t$1:00 §$2 "],[/(?<![\d:])(\d{1,2}) ?시 ?(\d{1,2}) ?분(?: ?(?:정도|쯤))?(?:에는|에|마다)?/g," §t$1:$2 "],[/(?<![\d:])(\d{1,2}) ?시 ?반(?: ?쯤)?(?:에는|에|마다)?(?=\s|$)/g," §t$1:30 "],[/(?<![\d:])(\d{1,2}) ?시(?: ?(?:정각|쯤))?(?:에는|에|마다)?(?=\s|$)/g," §t$1:00 "],[/(?<!§)\b([ap]m) (?=§t)/g," §$1 "],[/\bevery single (?=day|week|month)/g,"every "],[/\bevery (\d{1,2}(?:st|nd|rd|th)\b)(?: of (?:the|each|every) month\b)?/g," §month $1 "],[/((?:매달|매월) ?\d{1,2}일)(?:에|마다)/g,"$1"],[/\bonce (?=(?:a|per|every) (?:day|week|month)\b)/g," "],[/\b(?:every|each|a|per) ?day\b|\beveryday\b|\bdaily\b/g," §day "],[/\b(?:every|each) (?=(?:morning|evening|night)s?\b)/g," §day "],[/\b(?:every|each) weekdays?\b|\b(?:every|each) weekends?\b/g," §odd "],[/\b(?:every|each|a|per) week\b|\bweekly\b/g," §week "],[/\b(?:every|each|a|per) month\b|\bmonthly\b/g," §month "],[new RegExp(`\\b(?:every|each) (?=${uc}\\b)`,"g")," §week "],[/\b(?:on )?((?:sun|mon|tues|wednes|thurs|fri|satur)days)\b/g," §week $1 "],[/\b(?:\d+ times|\d+x|every other|every (?:\d+|two|three|few|second))\b/g," §odd "],[/하루(?= ?(?:한|1) ?번| ?\$?\d)/g," §day "],[/(?:(?:\d+|한|두|세|네|몇) ?(?:시간|분|초)|(?:[2-9]|\d{2,}|두|세|네|다섯|몇) ?(?:일|주일?|달|개월|년)) ?(?:마다|간격|에(?= ?(?:한|1) ?번))|(?:이틀|사흘|나흘|열흘|보름)(?:마다|에)?/g," §odd "],[/(?:1 ?주일?|일주일|주)마다|(?:1 ?주일?|일주일|한 ?주)에/g," §week "],[/1 ?일마다/g," §day "],[/(?:매일\s?){2}|매일(?:마다|에)?|날마다|하루마다|하루에/g," §day "],[/매주 ?[월화수목금토일](?: ?[월화수목토일]| ?금(?! ?\$?\d))+(?:에|마다)?(?=\s|$)/g," §odd "],[/매주 ([월화수목금토일])(?=\s|$)/g," §week $1요일 "],[/매주(?:에)?/g," §week "],[/(?:매달|매월) ?(?:말일|마지막 ?날|말)(?:에|마다)?(?=\s|$)/g," §month §odd "],[/매달(?:마다|에)?|매월(?:마다|에)?|(?:1 ?)?(?:달|개월)마다|(?:한|1) ?(?:달|개월)(?:마다|에)/g," §month "],[/([월화수목금토일]요일)마다/g," §week $1 "],[/(?<!\d)(?:한|1) ?번(?:씩|만)?(?=\s|$)/g," "],[/(?:두|세|네|\d+) ?번(?:씩|만)?(?=\s|$)|(?:주|월|일|하루에?) ?\d+ ?회/g," §odd "]],pc={두:2,세:3,네:4,다섯:5,열:10};function mc(e){const t=/\b(?:sell|exit|tp|profits?)\b|팔|익절|매도|처분/.test(e),o=n=>n>1?`${Math.round((n-1)*100)}%`:void 0;return e.replace(/(?<![\d.])(?:(두|세|네|다섯|열)|(\d{1,3}(?:\.\d{1,2})?)) ?배(?:로|가|까지|쯤)?(?=에?(?:\s|$))/g,(n,s,a)=>{const r=o(s?pc[s]:Number(a));return r?` +${r}`:n}).replace(/(?:\b(goes|is|hits|does|reaches|at|it) )?(?:\bup )?\b(?:(\d{1,3}(?:\.\d{1,2})?)x|x(\d{1,3}(?:\.\d{1,2})?))\b/g,(n,s,a,r)=>{const c=t||s&&!/^(?:at|it)$/.test(s)?o(Number(a??r)):void 0;return c?` rises ${c} `:n})}function bc(e){const t=e.normalize("NFKC").toLowerCase().replace(/[’‘`´]/g,"'").replace(/[−–—]/g,"-").replace(/\u2044/g,"/").replace(/^\s*\/(\w+)(?:@\w+)?/,"$1").replace(/(?<![\d.,])([1-9]\d{0,2}(?:,\d{3})+)(?!\d|,\d)/g,a=>a.replace(/,/g,"")),o=/\d,\d/.test(t)||/\d[\u00b2\u00b3\u00b9\u2070-\u2089]/.test(e)||/(?<![\d.,:]|(?:nasdaq|나스닥|s&p|\bsp|에스앤피) ?-?\d{0,2})[1-9]\d{0,2}(?: \d{3})+(?![\d.,:%$])(?! ?(?:usdt|usd|달러|불|dollars?|bucks?|%|퍼센트|프로)[^\d]*\d)/.test(t),n=t.replace(/\b([ap])\s?\.\s?m\b\.?/g,"$1m").replace(/(?<![\p{L}\d])\.(?=\d)/gu,"0.").replace(/@[a-z]\w*/g," ").replace(/@/g," at ").replace(/(?:[-=]+>|[→⇒])(?=\s*\p{L})/gu," swap to ").replace(/[-=]+>|[→⇒]/g," to ").replace(/(?<=\d.*)(?:<3+\s*)+$/," ").replace(/(?:<=?|[≤≦])(?= ?\$? ?\d)/g," below ").replace(/(?:>=?|[≥≧])(?= ?\$? ?\d)/g," above ").replace(/[^\p{L}\p{N}\p{Sc}\s%&'+\-.:/]/gu," ").replace(/(?<=\p{L})-(?=\$?\d)/gu," -").replace(/(?<!\d)[.:]|[.:](?!\d)|\/(?![\p{L}\d])|(?<![\p{L}\d])\/|[+-](?!\$?\d)|(?<=\d)-/gu," "),s=a=>a.replace(/\s+/g," ");return{text:s(hc.reduce((a,[r,c])=>s(a.replace(r,c)),s(mc(` ${n} `)))).trim(),broken:o}}const fc=[["cash","달러|달라|딸라|불|usdt|usd|dollars?|bucks?|tether|테더|\\$"],["percent","%|퍼센트|퍼|프로|percent|pct"],["foreign","(?:만|천|백)*원|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|엔|위안|파운드|(?!\\$)\\p{Sc}"],["count","(?:만|천|백)?(?:개|주)|k|m|shares?|coins?|tokens?|pieces?|units?|만(?:달러|불)?|천(?:달러|불)?|백(?:달러|불)?"]],yc=new RegExp(`^([+-]?)(\\p{Sc}?)([+-]?)(\\d+(?:\\.\\d+)?)(?:${fc.map(([,e])=>`(${e})`).join("|")})?(?:어치|치|짜리|정도|쯤|가량|만큼|씩|만)*(로|으로|까지|보다|에|이|가|을|를|은|는|의)?만?(?:이?요|예요|이에요)?$`,"u"),wc={k:1e3,m:1e6,백:100,천:1e3,만:1e4},gc=/[개주a-z]$/;function $c(e){const t=yc.exec(e);if(!t)return;const[,o,n,s,a,r,c,d,i,l]=t,k=o||s;if(d||n&&n!=="$")return[{is:"foreign",text:e}];if(i)return[{is:"count",text:e,...gc.test(i)&&{n:Number(a)*(wc[i[0]]??1)}}];const E=l==="에"?[{is:"at",text:l}]:l&&/^(?:로|으로|까지|보다|이|가)$/.test(l)?[{is:"to",text:l}]:[];return[{is:c?"percent":r||n?"cash":"number",n:a,sign:k},...E]}const es=/[가-힣]/;function kc(e){function t(a){const r=a.replace(/^[$#](?=\D)/,""),c=r.replace(ic,"");for(const d of[a,r,c,c.replace(/(?:코인|토큰|주식)$/u,"")]){const i=d?Wt(e,d):void 0;if(i)return{is:"coin",token:i}}}function o(a){if(a==="§day"||a==="§week"||a==="§month")return[{is:"every",every:a.slice(1)}];if(a==="§")return[];if(a==="§odd")return[{is:"oddtime",text:""}];if(a==="§line")return[{is:"line",text:""}];const r=/^§t(\d+):(\d+)$/.exec(a);if(r)return[{is:"clock",hour:Number(r[1]),minute:Number(r[2])}];const c=t(a);if(c)return/로$/.test(a)&&!Wt(e,a)?[c,{is:"to",text:"로"}]:[c];const d=$c(a);if(d)return d;const i=/^(\d)\/(\d)(?:만|씩|을|를)?$/.exec(a);if(i&&Number(i[1])>0&&Number(i[1])<Number(i[2]))return[{is:"part",n:Number(i[1])/Number(i[2])}];if(/^(?:half|절반|반절|반)(?:만|을|은|정도|만요|이요|요)?$/.test(a))return[{is:"part",n:.5}];if(a==="quarter")return[{is:"part",n:.25}];if(a==="third")return[{is:"part",n:1/3}];const l=/^(\d{1,2})(?:st|nd|rd|th|일|일에|일날)$/.exec(a);if(l)return[{is:"monthday",n:Number(l[1])}];const k=lc.find(([te])=>te.test(a));if(k)return[{is:"weekday",n:k[1]}];const E=dc.get(a);if(E)return[{is:"half",half:E}];if(/^[a-z]+n't$/.test(a))return[{is:"not",text:a}];const B=rc.get(a);if(B)return B==="filler"?[]:[{is:B,text:a}];const G=cc.find(([,te])=>te.test(a));if(G)return G[0]==="filler"?[]:G[0].map(te=>({is:te,text:a}))}function n(a,r){return r.has(a)||r.set(a,s(a,r)),r.get(a)}function s(a,r){const c=/^(\$?\d+(?:\.\d+)?)([a-z$][a-z\d$&]*)$/.exec(a)??/^([a-z]+)(\d+(?:\.\d+)?)$/.exec(a);if(c&&!es.test(a)){const d=[o(c[1]),o(c[2])];return d.every(i=>i?.some(l=>l.is==="coin"||l.is==="number"||l.is==="cash"))?d.flatMap(i=>i):void 0}if(!(!es.test(a)||a.length>24))for(let d=a.length-1;d>0;d--){const[i,l]=[a.slice(0,d),a.slice(d)];if(/[\d.]$/.test(i)&&/^[\d.]/.test(l)||i.length===1&&!"다좀반금".includes(i))continue;const k=o(i);if(!k)continue;const B=(l.length>1||l==="사"&&k.some(G=>G.is==="coin"||G.is==="cash")?o(l):void 0)??n(l,r);if(B)return[...k,...B]}}return a=>{const{text:r,broken:c}=bc(a),d=r.split(" ").filter(Boolean),i=[],l=new Map;for(let k=0;k<d.length;){const E=[4,3,2].map(G=>({n:G,name:d.slice(k,k+G)})).filter(({n:G,name:te})=>te.length===G&&!te.some(Y=>/^[§\d]/.test(Y))).map(({n:G,name:te})=>({n:G,coin:t(te.join(" "))??t(te.join(""))})).find(({coin:G})=>G);if(E){i.push(E.coin),k+=E.n;continue}const B=d[k++];i.push(...o(B)??n(B,l)??[{is:"odd",text:B}])}return{parts:Sc(i),broken:c}}}function vc(e,t){if(e===24&&!t)return 0;if(!(e>23))switch(t){case void 0:return e;case"am":case"dawn":return e>12?void 0:e%12;case"morning":return e>12?void 0:e;case"pm":case"afternoon":return e<12?e+12:e;case"noon":case"day":return e<10?e+12:e;case"evening":return e===12?void 0:e<12?e+12:e;case"night":return e===12?0:e>=6&&e<12?e+12:e;case"midnight":return e===12||e===0?0:void 0}}const Ac={morning:9,noon:12,evening:19,night:21,midnight:0},xc=e=>e?.is==="at"?e.text:void 0;function Sc(e){const t=e.some(l=>l.is==="every"),o=e.map((l,k)=>t&&l.is==="number"&&(e[k-1]?.is==="at"||xc(e[k+1])==="에")?{is:"clock",hour:Number(l.n),minute:0}:l),n=o.filter(l=>l.is==="clock"),s=[...new Set(o.flatMap(l=>l.is==="half"?[l.half]:[]))],a=o.filter(l=>l.is!=="clock"&&l.is!=="half");if(!n.length&&!s.length)return a;const[r]=n,c=s[0]&&Ac[s[0]],d=r?vc(r.hour,s[0]):c,i=r?.minute??0;return n.length>1||s.length>1||d===void 0||i>59?[...a,{is:"oddtime",text:""}]:[...a,{is:"time",hour:d,minute:i}]}const mn=e=>e.kind==="unknown"&&["no-token","word","unclear"].includes(e.reason),Tc=[[/^((내\s*)?(잔고|잔액|계좌|지갑|돈|손익|수익률?|보유\s*(코인|종목)|포지션)|(\S+\s+){0,3}얼마나?\s*(있|남|벌|잃|가지고|갖고)\S*|(내\s*)?(잔고|잔액|손익|수익|돈)(은|는|이|가)?\s*얼마\S*|(내\s*)?돈(은|이)?\s*어디\S*(\s*있\S*)?|(what('?s|\s+is)\s+)?((my|open)\s+)*(balance|portfolio|holdings|positions?|wallet|money|profits?|pnl)|where('?s|\s+is|\s+are)\s+my\s+(money|balance|funds|usdt|coins)|what('?s|\s+is)\s+in\s+(my|the)\s+(wallet|account)|is\s+(this|it)\s+(real|pretend|fake)\s+money|((이거|이건|이게|지금)\s*)?(진짜|가짜|실제)\s*돈(이야|이에요|인가요?|입니까|이냐|이죠|이지|맞\S*)|what\s+do\s+i\s+have|(how\s+(much|many)|what)\b.*\bi\s+(have|own|hold))$/,"balance"],[/^(남(이|들이)\s*보는\s*(것|거|걸|나|내\s*모습)|남에게\s*보이는\s*(것|거)|남(의|들)\s*눈(으로\s*보기)?|남|(누가|남(이|들이))\s*((뭐|뭘|무엇을)\s*)?(봐|볼|보)\S*(\s*수\s*있\S*)?|who (can see|sees)\b.*|(how\s+well\s+)?am\s+i(\s+(well|really|still|now))*\s+(hidden|private|anonymous|visible|exposed)(\s+now)?|how\s+(well\s+)?(hidden|private|anonymous)\s+am\s+i(\s+now)?|((나|저)(는|은)?\s*)?((지금|얼마나|잘|제대로)\s*)*(숨|들키|들켰)\S*(\s*있\S*)?|(the\s+)?stranger|strangers?('s)?\s*view|others(\s+see)?|what\s*(do\s*)?(others|strangers)\s*see(\s+of\s+me)?|eye)$/,"eye"],[/^(입금|충전|돈\s*넣기|(돈|입금)\s*어떻게\s*(넣|해|하)\S*|((내|입금|지갑|계좌)\s*)*주소(는|가)?(\s*(뭐|어디)\S*)?|deposit|add\s*(money|funds)|top\s*up|where\s+(do|should|can|must)\s+i\s+(send|transfer)\b.*|((what('?s|\s+is)|where('?s|\s+is))\s+)?((my|the|deposit|wallet)\s+)*address)$/,"deposit"],[/^(출금|인출|송금|보내기|돈\s*빼기|withdraw(al)?|send|send\s*out|send\s*money)$/,"withdraw"],[/^(규칙|((내|하루|오늘|한\s*번)\s*)*(한도|설정)(는|은|가|이|를|을)?(\s*얼마\S*|\s*[\d.,]+\s*(달러|불|usdt)?(으로|로)?(\s*(해|바꿔|올려|내려|설정)\S*(\s*줘\S*)?)?|\s.*(바꿔|바꿀|변경|올려|올릴|높여|내려|낮춰|늘려|줄여)\S*(\s*줘\S*)?)?|rules|(my\s+)?limits?|((daily|day)\s+)?limit\s+(to\s+)?\$?[\d.,]+(\s*(usdt|dollars?))?|(change|raise|lower|increase|reduce|set)\s+(my\s+|the\s+)?((daily|day)\s+)?limits?(\s+(to|at)\s.*)?|max(imum)?\s+(per\s+)?(day|trade|buy)\b.*|daily\s+max(imum)?\b.*|((change|open)\s+(my\s+|the\s+)?)?settings)$/,"rules"],[/^((가격\s*)?(알림|알람)(\s*(추가|설정)(하기)?)?|새\s*알림|(my\s+)?alerts?|price\s*alerts?|(new|add)\s+(an\s+)?alert)$/,"alerts"],[/^(예약|(예약|정기|자동)\s*(매수|구매)|(my\s+)?plans?|schedules?|scheduled\s*buys?)$/,"plans"],[/^(목록|((코인|종목|토큰|주식)\s*)?(코인|종목|토큰|주식|목록)|((뭐|뭘|무엇을)|(무슨|어떤|어느)\s*(코인|종목|토큰|주식)[을를이가은는]?)\s*(살\s*수\s*)?있\S*|가격|시세|(coin|token|stock)?\s*list|tokens|coins|stocks|prices?|(what|which)\s+((coins?|tokens?|stocks?)\s+)?(can\s+(i|you)\s+(buy|sell|trade)|do\s+you\s+(have|trade|support)|are\s+(there|listed|supported)))$/,"tokens"],[/^(도움말|도움|도와\s*(줘요?|주세요)|사용법|어떻게\s*(써|쓰|사용|하|작동|동작)\S*|뭐\s*할\s*수\s*있\S*|고객\s*센터|상담(원|사)?|문의(하기)?|(i\s+need\s+)?help(\s+me)?|support|contact|commands|how\s+do(es)?\s+(this|it|you|the)(\s+bot)?\s+work|how\s+(to|do\s+i|can\s+i)\s+use\s+(this|it|you|the)(\s+bot)?|what\s+can\s+(you|i)\s+do)$/,"help"],[/^((i\s+have\s+)?(a\s+|some\s+|more\s+)?questions?|faqs?|q\s*&\s*a|ask(\s+you)?(\s+(something|a\s+question|questions))?|what\s+can\s+i\s+ask(\s+you)?|자주\s*묻는\s*(것|거)|((자주\s*묻는|다른)\s*)?질문(이|이요|요|들|\s*목록)?(\s*(있|할|하|좀)\S*)?|((뭐|뭘|무엇을|뭐든)\s*(좀\s*)?)?물어\s*(볼|봐)\S*(\s*(게|것|거|수|돼|되)\S*)?(\s*있\S*)?|궁금(해|한)\S*(\s*(게|것|거|점)\S*)?(\s*(있|많)\S*)?)$/,"questions"],[/^(메뉴|더\s*보기|시작|(다시\s*)?처음(으로|부터)?(\s*(다시|시작|할래|하기)\S*)*|다시\s*시작\S*|초기화\S*|홈|메인|뒤로(\s*가기)?|안녕|안녕하세요|하이|헬로우?|ㅎㅇ+|좋은\s*(아침|저녁|하루)\S*|(main\s*)?menu|home|back|start(\s+(over|again|from\s+(scratch|the\s+beginning)))?|restart|reset|begin(\s+again)?|(hi|hello|hey)(\s+(there|bot))?|good\s+(morning|afternoon|evening|night)|gm|gn)$/,"menu"],[/^(연습\s*(그만|끝|끝내기|종료|나가기)(\s*할래|\s*해줘)?|(leave|stop|end|quit|exit)\s+(the\s+)?(practice|demo)|(진짜|실제)\s*(돈|계좌)\S*(\s*할래\S*)?|실전|real\s+(money|account))$/,"leave"],[/^(모의\s*(투자|거래)|paper\s*trad(e|ing)|연습(\s*모드)?(\s*(할래|할게|시작|해볼래|하고\s*싶어)\S*)?|(start\s+)?(the\s+)?(practice|demo)(\s+mode)?|try)$/,"practice"],[/^(언어(\s*(변경|바꾸기|바꿔\s*줘))?|(한국어|한국말|영어|한글)(로)?(\s*(해\s*줘|바꿔\s*줘|변경|말해\s*줘|할래))?|(change\s+)?(the\s+)?language|((switch|change)\s+to\s+|speak\s+|in\s+)?(english|korean))$/,"language"],[/^((회원\s*|계정\s*|계좌\s*)?탈퇴|(내\s*)?(정보|기록|데이터|계정|계좌)\s*(모두|전부|다)?\s*(지우기|지워\s*줘?|삭제)|forget(\s*me)?|(delete|remove|erase|close)\s*(all\s+)?(my\s*)?(data|account|everything|history)|stop\s+watching(\s+(me|my\s+account))?)$/,"forget"],[/^(고마워요?|고맙습니다|고맙다|감사합니다|감사해요|감사|땡큐|ㄱㅅ|ㄳ|수고(했어요?|하셨습니다)?|(thanks?(\s+you)?(\s+(so|very)\s+much|\s+a\s+lot)?|thx|ty)(\s+(bro|man|mate))?)$/,"thanks"],[/^(네+|넵|넹|예|응|ㅇㅇ|ㅇㅋ|오케이|오키|좋아요?|그래요?|맞(아요?|습니다|음)|확인|승인(\s*할게요?|\s*해\s*줘요?)?|해\s*줘요?|yes(\s+please)?|yeah|yep|yup|y|ok(ay)?|sure|(that'?s\s+)?(right|correct)|do\s+it|go(\s+ahead)?|confirm|approved?|👍|👌|✅|🆗)$/,"yes"],[/^(아니|아니요?|아뇨|ㄴㄴ+|노노|(안\s*(해|할래|사|살래)|싫어|(사지|하지)\s*마)(요|세요)?|나중에(\s*할게요?)?|no(\s+thanks?)?|nope|nah|((no|nope|nah),?\s+)?(don'?t|not\s+now|(maybe\s+)?later|forget\s+it|never\s*mind)|nvm|👎|❌)$/,"no"]],Pc=/^(?:please\s+|i\s+(?:want|need|would\s+like)\s+to\s+|i'd\s+like\s+to\s+|(?:how|where)\s+(?:do|can)\s+i\s+|(?:can|could)\s+(?:i|you)\s+)?(?:(?:show|open|see|check)\s+(?:me\s+)?(?:my\s+|the\s+)?)?|\s*(?:좀\s*)?(?:보여\s*줘|보여\s*주세요|알려\s*줘|알려\s*주세요|열어\s*줘|확인|볼래|please)$/g,Mc=/자동\s*(매매|거래)|알아서\s*(사|팔|매매|거래|투자)|\b(auto|copy)[- ]?trad(e|es|ing)\b|\b(trade|invest) for me\b/,ts=16,Ht=1e-4,Se=(e,t)=>({kind:"unknown",reason:e,...t&&{word:t}});function Nc(e){const t=e.trim().toLowerCase().replace(/^\/(\w+)(@\w+)?/,"$1").replace(/[!?.~\s]+$/,"").replace(/\s+/g," ").replace(/[’‘`´]/g,"'");if(e.trim()==="?")return{kind:"help"};if(Mc.test(t))return Se("alone");for(const o of[t,t.replace(Pc,"").trim()])for(const[n,s]of Tc)if(n.test(o))return{kind:s}}const Ho=new WeakMap;function Ic(e,t,o,n){const s=Nc(t);if(s)return s;if(t.length>300)return Se("unclear");const{text:a,coin:r,lost:c,stranger:d}=Xi(e,t,n);if(c)return Se("link");const i=os(e,a,o,r!==void 0);if(!mn(i))return i;if(r)return os(e,r,o);const l=i.kind==="unknown"&&i.reason==="no-token";if(d)return Se(l?"no-token":"address",eo(d));const k=l&&!po(a)?void 0:pn(a);if(k)return k==="deposit"||k==="withdraw"?{kind:k}:{kind:"about",topic:k};const{words:E,known:B}=Et(a);return B===E?Se("unclear"):i}function os(e,t,o,n=!1){Ho.has(e)||Ho.set(e,kc(e));const{parts:s,broken:a}=Ho.get(e)(t),r=(...m)=>s.some(A=>m.includes(A.is)),c=m=>s.filter(A=>A.is===m),d=c("coin").map(m=>m.token),i=[...new Set(d)].filter(m=>m.symbol!==ae),l=c("odd").map(m=>m.text),k=m=>[...new Set(c(m).map(A=>Number(A.n)))],E=r("buy","sell","swap"),B=r("every"),[G]=[["if"],["up","down","above","below","hit"],["at"]].map(m=>s.findIndex((A,M)=>m.includes(A.is)&&(A.is!=="at"||te(M)))).filter(m=>m>=0);function te(m){const A=s[Y(m)?m-1:m+1];return A?.is==="cash"||A?.is==="number"||A?.is==="percent"&&A.sign!==""&&!r("alert")}function Y(m){const A=s[m];return"text"in A&&/[가-힣]/.test(A.text)}const q=G!==void 0||r("limit"),K=m=>m.swapProviders.length?{kind:"coin",token:m}:Se("not-tradable",m.symbol),re=r("cash","number","percent");if(nc(t))return i.length===1?K(i[0]):{kind:"about",topic:pn(t)==="wait"?"wait":"advice"};const z=E&&i.length===1&&re&&/^\s*(?:can|could|would|will) you\b|줘|줄/i.test(t),C=sc(t)??(l.length&&!z&&po(t)?pn(t):void 0);if(C==="deposit")return{kind:"deposit"};if(C&&C!=="withdraw"){const m=C==="cost"&&!re&&!/fee|gas|slippage|commission|charge|수수료|가스|슬리피지/i.test(t);return i.length===1&&(m||C==="safe")?K(i[0]):{kind:"about",topic:C}}if(a&&(E||B||r("alert")||o))return Se("no-amount");if(r("off")||r("not")&&(E||i.length>0))return r("alert")?{kind:"alerts"}:B||r("plan")?{kind:"plans"}:i.length>1?Se("one-at-a-time"):{kind:"cancel",...i[0]&&{token:i[0]}};const g=r("line")&&i.length===1&&!r("cash","number","percent","alert","if")&&/(?:손절|익절)매?(?:해|하|할|쳐|치|[\s.!~ㅠㅜ]*$)|\btake (?:some )?profits?\b/i.test(t);if(r("line")&&!g)return L()??{kind:"rules"};if(i.length>1&&(E||B||r("alert"))||r("buy")&&r("sell")||E&&r("deposit","withdraw"))return Se("one-at-a-time");if(r("foreign")&&(E||B||r("alert")||i.length>0||s.length===1||o))return Se("only-usdt");const f=s.some(m=>"sign"in m&&m.sign==="-"),N=m=>{const A=i[0]??(l.length?void 0:m),M=l.filter(H=>!Jn(H));return A?A.swapProviders.length?{token:A}:{no:Se("not-tradable",A.symbol)}:M.length?{no:Se("no-token",M.reduce((H,ee)=>ee.length>H.length?ee:H))}:r("swap")||!d.length?{}:{no:Se("cash-token")}},y=()=>{const[m,A]=[k("cash"),k("number")],M=m.length===1?m[0]:m.length===0&&A.length===1&&(A[0]>=1||o&&!E)?A[0]:void 0,H=c(m.length?"cash":"number")[0]?.n;return!M||H.length>ts||f||r("percent","part","all","except","count")?{sure:!1}:{spend:H,sure:m.length+A.length===1}},R=()=>{const m=[...new Set([...k("percent").map(A=>A/100),...c("part").map(A=>A.n),...o?.purpose==="sell"&&!E&&!i.length?k("number").map(A=>A/100):[]])];if(!(f||r("cash","count")||r("number")&&(E||i.length>0||o?.purpose!=="sell"))&&!(c("percent").length+c("part").length>1))return r("except")?m.length===1&&m[0]>0&&1-m[0]>=Ht?1-m[0]:void 0:r("all")?m.every(A=>A===1)?1:void 0:m.length===1&&m[0]>=Ht&&m[0]<=1?m[0]:void 0},D=(m,A)=>l.length||!A?{kind:"unsure",guess:m,odd:l}:m;function S(){const[m,A]=[...c("count").map(M=>M.n??0),...k("number")];return!r("cash")&&A===void 0&&!f&&m>0&&m<1e15?m:void 0}function I(m){const{spend:A=E?void 0:m?.spend,sure:M}=y(),{token:H,no:ee}=N(m?.token);if(ee&&!(A&&ee.kind==="unknown"&&ee.reason==="cash-token"))return ee;if(!H)return{kind:"pick",purpose:"buy",...A&&{spend:A},...r("memes")?{shelf:"meme"}:r("stocks")?{shelf:"stock"}:{}};const oe=A?void 0:S(),fe=E&&i.length>0&&!r("cash");return A?D({kind:"buy",token:H,spend:A,...fe&&{bare:fe}},M||m?.spend===A&&!r("cash","number","percent","part","all","except","count")):{kind:"pick",purpose:"buy",token:H,...oe&&{many:oe}}}function F(m){const A=R()??(E||r("cash","number","percent","part","count")?void 0:m?.fraction);if(r("except")&&!r("percent","part","cash","number","count"))return Se("one-at-a-time");const{token:M,no:H}=N(m?.token);if(H)return H;const[ee,oe]=k("cash"),[fe,me]=A||!M||r("percent","part","all")?[]:[S(),oe===void 0&&!r("number","count")&&!f&&ee<1e15?ee:void 0];return!M||!A?{kind:"pick",purpose:"sell",...M&&{token:M},...A&&{fraction:A},...fe&&{many:fe},...me&&{worth:me}}:D({kind:"sell",token:M,fraction:A},!0)}function _(){if(!r("swap"))return r("sell")?"sell":"buy";const m=s.find((M,H)=>M.is==="coin"&&s[H+1]?.is==="to"&&Y(H+1));if(m)return m.token.symbol===ae?"sell":"buy";if(d.length&&!i.length&&s.some((M,H)=>M.is==="coin"&&s[H-1]?.is==="to")||d.length===1&&i.length===1&&!r("cash","number")&&r("percent","part","all"))return"sell";const A=s.filter(M=>M.is==="coin"||M.is==="cash").at(-1);return A&&d.length+c("cash").length>1&&(A.is==="cash"||A.is==="coin"&&A.token.symbol===ae)?"sell":"buy"}function j(m){const[A,M,H,ee]=[new Set(c("every").map(xe=>xe.every)),new Set(c("weekday").map(xe=>xe.n)),new Set(c("monthday").map(xe=>xe.n)),c("time")],[oe]=A;if(!(A.size<=1&&M.size<=(oe==="week"?1:0)&&H.size<=(oe==="month"?1:0)&&[...H].every(xe=>xe>=1&&xe<=28)&&(oe||!ee.length))||q||r("sell","later","oddtime"))return Se("time");const me=oe?{every:oe,hour:ee[0]?.hour??9,minute:ee[0]?.minute??0,...oe==="week"&&{weekday:[...M][0]??1},...oe==="month"&&{monthday:[...H][0]??1}}:m?.time,{token:ve,no:ke}=N(m?.token);if(ke)return ke;const Ce=y(),De=Ce.spend??m?.spend;return!ve||!De||!me?{kind:"pick",purpose:"plan",...ve&&{token:ve},...De&&{spend:De},...me&&{time:me}}:D({kind:"plan",token:ve,spend:De,time:me},Ce.sure||Ce.spend===void 0)}function Q(m){const{token:A,no:M}=N(m?.token);if(M)return{missing:M};const H={missing:{kind:"pick",purpose:"alert",...A&&{token:A}}};if(!A)return H;const ee=s.flatMap((v,u)=>v.is==="cash"||v.is==="number"||v.is==="percent"?[{...v,i:u}]:[]),oe=G===void 0||!E?ee:Y(G)?ee.filter(v=>v.i<G).slice(-1):ee.filter(v=>v.i>G).slice(0,1),fe=r("down","below")||oe[0]?.sign==="-",me=r("up","above")||oe[0]?.sign==="+",ve=fe?"below":me?"above":void 0;if(!oe.length&&m?.pct&&ve&&!(me&&fe)&&!l.length)return{found:{token:A,pct:m.pct,when:ve}};const ke=Number(oe[0]?.n);if(oe.length!==1||!(ke>0)||me&&fe)return H;const Ce=oe[0].i,De=l.length?{odd:l}:{};if(oe[0].is==="percent"&&!ve&&!l.length)return ke<100?{missing:{...H.missing,pct:ke}}:{found:{token:A,pct:ke,when:"above"},used:Ce};if(oe[0].is==="percent")return ve&&!(fe&&ke>=100)?{found:{token:A,pct:ke,when:ve,...De},used:Ce}:H;const xe=(r("by")||oe[0].sign!==""||r("up","down"))&&!r("above","below","hit","to","at");return{found:{token:A,price:ke,...ve&&{when:ve},...xe&&{move:xe},...De},used:Ce}}const se=m=>{const A=Q(m);return"missing"in A?A.missing:{kind:"alert",...A.found}};function P(m,A){const[M,H]=s.filter((fe,me)=>me!==A&&["cash","number","percent","part","all","count","except"].includes(fe.is));if(!M||H||"sign"in M&&M.sign)return{side:m};const ee="n"in M?Number(M.n):NaN;if(m==="buy")return(M.is==="cash"||M.is==="number")&&ee>0&&M.n.length<=ts?{side:m,amount:ee}:{side:m};const oe=M.is==="all"?100:M.is==="part"?ee*100:M.is==="percent"?ee:0;return oe>=100*Ht&&oe<=100?{side:m,share:oe}:{side:m}}function L(){const[m,A]=i,[M,H]=k("percent"),ee=/손절|스탑|\b(?:stop|loss)\b/i.test(t)?"below":"above";if(!(!m||A||l.length||!M||H||ee==="below"&&M>=100||r("cash","number","part","count","except")))return m.swapProviders.length?{kind:"when",side:"sell",share:100,token:m,pct:M,when:ee,ofCost:!0}:Se("not-tradable",m.symbol)}const W=m=>o?.purpose===m&&!i.length&&r("cash","number","percent","part","all")?o:void 0;if(B&&r("alert")&&!E)return Se("time");if(B)return j(o?.purpose==="plan"&&!E?o:W("plan")??W("buy"));if(r("alert")&&!(E&&q))return E&&re?Se("one-at-a-time"):!i.length&&!l.length&&!re?{kind:"pick",purpose:"alert"}:r("price")&&!q&&!re?I():se(W("alert"));if((E||i.length>0&&re)&&r("later","time","oddtime","weekday","monthday")||E&&r("at")&&s[0].is==="at"&&Number(s[1].n)<=24)return Se("time");if(E&&q){const m=Q();if("found"in m){const A=m.found.price!==void 0&&!r("if","up","down","above","below","hit"),M=_()==="sell"&&m.found.pct!==void 0&&(s[G]?.is==="at"||/\d ?x\b|\bx\d|\bdoubles\b|[두세네섯열\d] ?배/i.test(t));return{kind:"when",...P(_(),m.used),...A&&{limit:A},...m.found,...M&&{ofCost:M}}}return m.missing.kind==="unknown"&&m.missing.reason!=="no-token"?m.missing:Se("alone")}if(g)return F();if(r("plan"))return j();if(E)return _()==="sell"?F(W("sell")):I(W("buy"));if(r("deposit"))return{kind:"deposit"};if(r("withdraw"))return{kind:"withdraw"};if(i.length===1&&l.length&&po(t))return K(i[0]);if(n&&(l.length||q))return Se("unclear");const w=i.length>0||r("cash","number","percent","part","all","memes","stocks","count")||o?.purpose==="plan"&&r("time","weekday","monthday")||o?.pct!==void 0&&r("up","down","above","below");if(o&&w&&i.length<=1)return{buy:I,sell:F,plan:j,alert:se}[o.purpose](o);if(i.length===1){if(q&&re)return se();if(r("cash","number")){const m=I();return m.kind==="buy"?{kind:"unsure",guess:m,odd:l}:m}if(!l.length||r("price"))return I()}return!l.length&&!i.length&&r("memes","stocks","cash")?I():r("limit")&&!i.length&&!re?Se("alone"):d.length>0&&!i.length&&!re&&(s.length===1||po(t))?Se("cash-token"):l.length===1&&/^[^\s/]\S{0,29}$/.test(t.trim())&&!Jn(l[0])?Se(o&&!o.token?"no-token":"word",l[0]):Se("unclear")}const Oc=36e5,ns=e=>e.nextAt+(e.late??0);function Bc(e){try{return new Intl.DateTimeFormat("en-US",{timeZone:e}),!0}catch{return!1}}function Do(e,t){const o=to("en",{timeZone:e,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).formatToParts(t),n=s=>o.find(a=>a.type===s).value;return{year:+n("year"),month:+n("month"),day:+n("day"),hour:+n("hour"),minute:+n("minute")}}function Ec(e,t){const o=Do(e,t);return`${o.year}-${_e(o.month)}-${_e(o.day)}`}function Pa(e,t,o,n,s,a){const r=Date.UTC(t,o-1,n,s,a),c=i=>{const l=Do(e,i);return r-Date.UTC(l.year,l.month-1,l.day,l.hour,l.minute)};let d=r;for(let i=0;i<2;i++)d+=c(d);return d+Math.max(0,c(d))}function Cc(e,t){const{year:o,month:n,day:s}=Do(e,t);return Pa(e,o,n,s,0,0)}function Ma(e,t,o){const n=Do(t,o);for(let s=0;s<=62;s++){const a=new Date(Date.UTC(n.year,n.month-1,n.day+s));if(e.every==="week"&&a.getUTCDay()!==(e.weekday??1)||e.every==="month"&&a.getUTCDate()!==(e.monthday??1))continue;const r=Pa(t,a.getUTCFullYear(),a.getUTCMonth()+1,a.getUTCDate(),e.hour,e.minute);if(r>o)return r}throw new Error("no due date found")}function Lc(e,t){return e.flatMap(o=>{const n=t(o.symbol);return n===void 0?[]:o.hitAt!==void 0||(o.when==="above"?n>=o.price:n<=o.price)?[{alert:o,price:n}]:[]})}function Na(e){let t=[];for(const o of e)if(o.kind==="trade"&&o.paid&&o.got){const n=pt(o)==="buy",[s,a]=n?[o.got,o.paid]:[o.paid,o.got];t=Yt(t,{side:n?"buy":"sell",symbol:s.symbol,amount:s.amount,cash:a.amount})}else o.kind==="in"&&o.got&&o.got.symbol!==ae?t=Yt(t,{side:"buy",symbol:o.got.symbol,amount:o.got.amount,cash:NaN}):o.kind==="out"&&o.paid&&o.paid.symbol!==ae&&(t=Yt(t,{side:"sell",symbol:o.paid.symbol,amount:o.paid.amount,cash:0}));return t.filter(o=>o.cost>0)}function Dc(e,t){const o=Na(e).find(n=>n.symbol===t.symbol);return o&&t.amount<=o.amount*(1+1e-6)?o.cost*Math.min(1,t.amount/o.amount):void 0}const ss=(e,t)=>Math.abs(e-t)<=Math.max(Math.abs(e),Math.abs(t))*1e-6;function Uc(e,t,o,n){const{amount:s,cost:a}=e??{amount:0,cost:0};return o?n===void 0||e?.cost===0?0:a+(t-s)*n:a*Math.min(1,t/s)}function jc(e,t,o,n){const s=new Map(Na(o).map(a=>[a.symbol,a]));return Object.entries(t).flatMap(([a,r])=>{if(a===ae||!(r>0))return[];const c=e.find(k=>k.symbol===a),d=s.get(a),i=c?.amount??0,l=r>i&&!ss(r,i);return[{symbol:a,amount:r,cost:d&&ss(d.amount,r)?d.cost:Uc(c,r,l,n(a)),alerted:!l&&c?.alerted===!0,cheered:!l&&c?.cheered===!0}]})}const mo=6e4,Wc=20,Fc=864e5,Rc=10*6e4,Ia={handed:10*6e4,going:10*6e4,unknown:30*6e4,done:30*6e4};function Yc(e){const t=new Set(e.filter(o=>Ia[o.state]===void 0).slice(0,Math.max(0,e.length-Wc)));return e.filter(o=>!t.has(o))}const Hc={handed:[],going:["handed","lost"],unknown:["handed","going"],done:["handed","going","unknown","lost","failed"],failed:["handed","going","unknown"]},qc={handed:"handed",going:"sent",unknown:"unknown",lost:"failed",failed:"failed",done:"filled",seen:"filled"},qo=({paid:e,leaves:t})=>e&&{symbol:e.symbol,amount:t??e.amount},_c=(e,t)=>e?.symbol===t?.symbol&&Math.abs((e?.amount??0)-(t?.amount??0))<=(e?.amount??0)*1e-4,bo=(e,t)=>({kind:e.paid?e.got?"trade":"out":"in",at:t?.at??e.at,paid:e.paid,got:t?.got&&!(e.got&&mt(t.got.symbol))?t.got:e.got,hash:e.hash,...e.unasked&&e.paid?{withFee:!0}:{},...e.open!==void 0?{open:e.open}:!e.paid&&!e.unasked?{open:!0}:{}}),Oa=e=>(e.going??[]).filter(t=>t.state==="done").map(t=>bo(t)),Vt=e=>In([...e.trail??[],...Oa(e)]),zc=e=>t=>(t===ae?e.cash:e.positions.find(o=>o.symbol===t)?.amount??0)+On(Oa(e))(t);function Kc({chain:e,clock:t,countBuy:o,store:n}){const s=(g,f)=>!!g&&!!f&&mt(g.symbol)&&!e.tokens.some(N=>N.symbol===f.symbol),a=(g,f)=>_c(g,f)||s(g,f),r=(g,f)=>g.hash&&f.hash?g.hash===f.hash:g.at>=f.at-mo&&g.at<=f.at+Fc&&a(g.paid,qo(f))&&a(g.got,f.got),c=g=>g==="done"||g==="seen",d=g=>g===void 0||g==="lost"||g==="failed"?0:1;function i(g,f,N,y){f.paid&&f.got&&(f.paid.symbol===ae&&o(g,(d(N)-d(y))*f.paid.amount,f.at),c(N)!==c(y)&&n.count("trades",c(N)?1:-1)),f.state=N,f.since=t(),g.going?.includes(f)||(g.going=Yc([...g.going??[],f])),f.order&&n.updateOrder(f.order,R=>{R.status=qc[N],f.hash&&(R.txHash=f.hash)})}function l(g,f,N){f.hash=N.hash,i(g,f,"seen",g.going?.includes(f)?f.state:void 0);const y=bo(f,N);return g.trail=oo(g.trail,y),y}function k(g,f){const N=g.trail?.find(y=>y.hash===f.hash);return N&&{...N,paid:qo(f)}}function E(g,f,N,y,R){f.unasked?(i(g,f,"failed","seen"),g.going=g.going?.filter(D=>D!==f)):(i(g,f,N,"seen"),f.hash=void 0,f.missed=y.missed),l(g,y,R)}function B(g,{state:f,...N}){const y=g.going?.find(j=>j.id===N.id);if(y?.state==="seen"&&f==="failed")return G(g,y);if(y&&!Hc[f].includes(y.state))return;const R=Object.fromEntries(Object.entries(N).filter(([,j])=>j!==void 0)),D=y?.state,S=Object.assign(y??{since:0,state:f},R,y&&{at:y.at}),I=S.hash?g.trail?.find(j=>j.hash===S.hash):void 0,F=j=>j.unasked&&!y&&f!=="handed"&&f!=="failed"&&r(bo(j),S),_=g.going?.find(j=>j!==S&&(I?j.hash===S.hash:F(j)));if(!(I&&!_))return n.update(g.id,j=>{_?E(j,_,"unknown",S,k(j,_)??bo(_)):i(j,S,f,D)}),_?void 0:D??"new"}function G(g,f){const N=k(g,f),y=N&&Y(g,N);if(!(!y||y.state==="failed"))return n.update(g.id,R=>E(R,f,"failed",y,N)),"seen"}function te(g,f){const N=g.going?.find(y=>y.id===f&&y.state==="handed");if(N)return n.update(g.id,y=>{i(y,N,"failed","handed"),y.going=y.going?.filter(R=>R!==N)}),N}function Y(g,f){const N=y=>y.hash?2:y.state==="failed"?0:1;return(g.going??[]).filter(y=>y.state!=="seen"&&r(f,y)).sort((y,R)=>N(y)-N(R)).at(-1)}function q(g,f,N){const y=qo(N);if(!y)return!1;const R=N.state!=="seen"&&N.state!=="failed"&&t()-f.at<Rc&&(Y(g,f)??N)===N,D=r({...f,paid:y,got:f.got??N.got},N);if(!f.paid)return D||R&&!N.got&&f.got?.symbol===y.symbol&&f.at>=N.at-mo;const S=!!N.got&&!f.got&&f.paid.amount>=y.amount*(1-1e-4),I=f.paid.amount>y.amount*(1+1e-4);return D&&R&&f.paid.symbol===y.symbol&&(S||I)}const K=(g,f)=>ra(g.trail??[],f).some(N=>(g.going??[]).some(y=>q(g,N,y)));function re(g,f,N){const y=N?.state;let R=f;return n.update(g.id,D=>{D.going=D.going?.filter(S=>!(S.unasked&&S.hash===f.hash)),R=l(D,N??{id:f.hash??String(f.at),at:f.at,paid:f.paid,got:f.got,unasked:!0,state:"seen",since:0},f)}),{from:y,step:R}}function z(g){const f=(g.going??[]).flatMap(y=>{const R=Ia[y.state];return R!==void 0&&t()-y.since>R?[{g:y,from:y.state,minutes:R/6e4}]:[]});if(!f.length)return[];const N=f.filter(({g:y,from:R})=>R!=="done"&&!y.missed);return n.update(g.id,y=>{for(const{g:R,from:D}of f)i(y,R,"lost",D);for(const{g:R}of N)R.missed=!0}),N}return{hear:B,drop:te,announced:Y,halfShown:K,see:re,giveUp:z,movingIn:g=>(g.going??[]).some(f=>!f.paid&&(["handed","going","unknown"].includes(f.state)||t()-f.since<mo))}}const Gc=15e3,Qc=2*6e4;function Vc(e,{done:t,receiptButtons:o},n){const{clock:s,coin:a,hasAccount:r,pricesOf:c,screen:d,some:i,store:l,words:k}=e,E=C=>[{text:k(C).b.menu,data:`${ze}menu`}];function B(C,g,f,N,y,R=g.paid){const D=k(C),[S,I]=[g.paid,g.got];if(g.kind==="in"){const j=C.positions.some(Q=>Q.symbol===I.symbol&&Q.cost>0);return I.symbol!==ae?{text:D.arrivedCoin(i(C,I),mt(I.symbol)?"nothing":j?"price":"name"),buttons:[E(C)],quiet:!0}:{text:D.arrived(I.amount,C.cash,N,f),buttons:[[{text:D.b.waitCrowd,data:`${ze}wait`,style:"primary"}],[{text:D.b.buy,data:`${ze}buy`}]]}}const F=d("");if(g.kind==="out")return f?{text:D.sentOut(i(C,S),g.open===!0),buttons:[E(C)],quiet:!0}:{text:D.leftUnasked(i(C,S),l.wasOff(g.at)),buttons:[...F?[[{text:D.b.wallet,webApp:F,style:"primary"}]]:[],[{text:D.b.wasMe,data:`${ze}wasme`}]],quiet:!1};const _=pt(g);return _==="sell"&&I.symbol!==ae?{text:D.swapped({paid:i(C,S),got:i(C,I)},l.wasOff(g.at)),buttons:o(C,g.hash,!0),quiet:!1}:t(C,_,(_==="buy"?I:S).symbol,S.amount,I.amount,{first:N,hash:g.hash,cost:Dc(y,R??S),elsewhere:f?void 0:l.wasOff(g.at)?"off":"unheard"})}function G(C,g){const f=k(C).step;return g.paid?g.got?g.paid.symbol===ae?f.buying(a(C,g.got.symbol)):f.selling(a(C,g.paid.symbol)):f.sending(i(C,g.paid)):f.adding(i(C,g.got))}const te=(C,g)=>C?.order&&g==="handed"?{replaces:C.order}:{};function Y(C,g){const f=n.announced(C,g),N=s()-g.at;return f?{g:f,wait:(f.state==="handed"||f.state==="going")&&!f.order&&g.kind!=="in"&&N<Gc}:{wait:N<Qc&&!(g.kind==="in"&&!l.awaits(C.id))}}function q(C,g){const f=ra(C.trail??[],g),N=f.filter(y=>y.at<C.account.createdAt-mo&&!n.announced(C,y));return N.length&&l.update(C.id,y=>y.trail=oo(y.trail,...N)),f.filter(y=>!N.includes(y)).flatMap(y=>{const{g:R,wait:D}=Y(C,y);if(D)return[];const S=Vt(C),I=y.kind==="in"?!(C.trail??[]).some(j=>j.kind==="in"):!$t(S),{from:F,step:_}=n.see(C,y,R);return R&&y.kind==="in"&&l.update(C.id,j=>j.waitingTold=void 0),F==="done"&&y.kind!=="in"?[]:[{...B(C,_,R!==void 0,I,g.slice(0,g.indexOf(y)),y.paid),...te(R,F),happened:y.at}]})}async function K(C,g,f){const N=l.has(C)?l.user(C):void 0;if(!N||!r(N))return[];const y=N.account.payAddress,R=(Q,se)=>Q.positions.find(P=>P.symbol===se)?.amount??0,D=await c(Object.keys(g).filter(Q=>Q!==ae&&g[Q]>R(N,Q)));if(!l.has(C))return[];const S=l.user(C);if(!r(S)||S.account.payAddress!==y)return[];const I=g[ae]??0,F=jc(S.positions,g,f,Q=>D[Q]);(S.syncedAt===void 0||S.cash!==I||JSON.stringify(S.positions)!==JSON.stringify(F))&&l.update(C,Q=>Object.assign(Q,{cash:I,positions:F})),S.syncedAt=s();const _=k(S),j=q(S,f);for(const{g:Q,from:se,minutes:P}of n.giveUp(S))j.push({text:_.lost(G(S,Q),P,!!Q.paid&&!Q.got),buttons:[[{text:_.b.balance,data:`${ze}bal`},...E(S)]],...te(Q,se)});return j}function re(C,g){if(!l.has(C))return[];const f=l.user(C);if(!r(f)||n.movingIn(f))return[];const[N,y]=[g.toFixed(4),f.account.depositAddress];if(f.waitingTold===N)return[];const R=()=>void l.update(C,I=>{I.account?.depositAddress===y&&(I.waitingTold=N)});if(g<.01)return R(),[];const D=k(f),S=d("?screen=deposit");return[{userId:C,about:"deposit",told:R,reply:{text:D.waiting(g),buttons:S?[[{text:D.b.moveIn,webApp:S,style:"success"}]]:void 0}}]}return{onBalances:K,onDepositWaiting:re,lacks:(C,g)=>n.halfShown(l.user(C),g)}}const Xc=15*6e4,Ba=10*6e4,Zc=2*864e5,qe=e=>e?"p":"r";function Jc(e){const{store:t,sealer:o,chain:n,prices:s,mode:a}=e,r=e.appUrl?.replace(/\/$/,""),c=e.now??Date.now,d=e.random??Math.random,i=w=>w.lang??"en",l=w=>Co[i(w)],k=w=>w.tz??_n(i(w)),E=w=>w.tz??(i(w)==="ko"?_n("ko"):void 0),B=(w,m)=>qi(m,E(w),i(w),c()),G=(w,m)=>rt(m,i(w),n.tokens.find(A=>A.symbol===m)),te=(w,m)=>Ws(m.amount,G(w,m.symbol)),Y=w=>Ls(n).find(m=>m.symbol===w&&m.symbol!==ae),q=(w,m)=>{const A=!Y(m)&&n.tokens.find(M=>M.symbol===m&&M.symbol!==ae);return{text:A?l(w).notTradable(G(w,A.symbol).short):l(w).oldButton,buttons:[S(w)]}},K=w=>r?`${r}/${w}`:void 0,re=w=>a==="live"&&!!w.account?.payAddress,z=w=>!!w.practice&&(w.practising===!0||a==="practice"),C=w=>z(w)||re(w),g=(w,m)=>m?w.practice:w,f=(w,m)=>m?l(w).practiceTag:"",N=async w=>w.length?s.prices(w).catch(()=>({})):{},y=async w=>(await N([w]))[w],R=(w,m)=>{const A=s.noneSince?.(w);return A!==void 0&&c()-A>=m?A:void 0},D=(w,m)=>{const A=R(m,Ba);return l(w).noPrice(G(w,m),A===void 0?void 0:B(w,A))},S=w=>[{text:l(w).b.menu,data:"menu"}],I=(w,m,A)=>m||w.syncedAt?void 0:{text:l(w).balanceUnread,buttons:[[{text:l(w).b.again,data:A}],S(w)]},F=w=>({text:l(w).b.add,webApp:K("?screen=deposit")}),_=w=>({text:l(w).b.out,webApp:K("?screen=withdraw")});function j(w,m,{side:A,amount:M,share:H},ee){const[oe,fe]=A==="buy"?[`buy=${encodeURIComponent(m)}&amount=${go(M)}`,`buy:a:${m}:${go(M)}`]:[`sell=${encodeURIComponent(m)}&share=${H}`,`sell:f:${m}:${H}`],me=K(`?${oe}${ee?"&practice=1":""}`);return me?{text:w,webApp:me}:{text:w,data:`${fe}:${qe(ee)}`}}function Q(w,m,A,M){const{b:H}=l(w),{side:ee,amount:oe,share:fe}=A,me=(ve,ke)=>j(ve,m,{side:ee,share:ke},M);return ee==="sell"?fe===void 0?[me(H.sellAll,100),me(H.sellHalf,50)]:[{...me(r?H.approveOnPhone:H.sell,fe),style:"success"}]:oe===void 0?[{text:H.buy,data:`buy:c:${m}`}]:[{...j(r?H.approveOnPhone:H.buyNow,m,A,M),style:"success"}]}function se(w,m){const A=Cc(k(w),c());return m.spent.reduce((M,H)=>H.at>=A?M+H.amount:M,0)}function P(w,m){const{maxPerTrade:A,maxPerDay:M}=w.rules,H=g(w,m);return Math.min(H.cash,A??1/0,M===null?1/0:M-se(w,H))}function L(w,m){const{cash:A}=g(w,m);return Math.min(Eo(P(w,m),!1,!0),na(A,!1,A))}function W(w,m,A=c()){const M=A-A%Xc,H=(w.spent.find(oe=>oe.at===M)?.amount??0)+m,ee=w.spent.filter(oe=>oe.at!==M&&c()-oe.at<Zc);w.spent=H>0?[...ee,{at:M,amount:H}]:ee}return{o:e,store:t,sealer:o,chain:n,mode:a,appUrl:r,clock:c,random:d,lang:i,words:l,zone:k,knownZone:E,moment:B,coin:G,some:te,tokenOf:Y,leadsNowhere:q,screen:K,hasAccount:re,practising:z,ready:C,money:g,bookTag:f,pricesOf:N,priceOf:y,unpricedSince:R,noPrice:D,toMenu:S,laterButtons:Q,tradeButton:j,unread:I,toDeposit:F,toSend:_,spentToday:se,roomFor:P,mostFor:L,countBuy:W}}const Ea=["PEPE","TSLAB","WBNB","NVDAB","FLOKI","XAUM","ETH","QQQB"];function Ca(e){if(!e)return"";const t={day:"",week:e.weekday,month:e.monthday}[e.every]??"";return`${e.every[0]}${t}-${_e(e.hour)}${_e(e.minute)}`}function as(e){const t=/^(?:d|w([0-6])|m([1-9]|1\d|2[0-8]))-([01]\d|2[0-3])([0-5]\d)$/.exec(e??"");if(!t)return;const[,o,n,s,a]=t,r={hour:Number(s),minute:Number(a)};return o?{every:"week",weekday:Number(o),...r}:n?{every:"month",monthday:Number(n),...r}:{every:"day",...r}}const vt=(e,t,o,n)=>`plan:s:${e}:${t??""}:${Ca(o)}:${n}`,ed=.001;function td(e){const{bookTag:t,chain:o,coin:n,lang:s,money:a,practising:r,priceOf:c,pricesOf:d,ready:i,roomFor:l,screen:k,spentToday:E,toDeposit:B,tokenOf:G,toMenu:te,tradeButton:Y,unread:q,words:K}=e;function re(S){const{b:I,list:F}=K(S),_=j=>Bt(o,j,s(S)).map(Q=>`${Q.emoji} ${Z(Te(Q)).replaceAll(" "," ")}`).join("  ");return{text:F(_("meme"),_("stock"),_("coin")),buttons:i(S)?[[{text:I.buy,data:"buy"},{text:I.menu,data:"menu"}]]:[te(S)]}}function z(S,I){const F=K(S),{purpose:_,shelf:j,spend:Q,time:se}=I,P=qe(r(S)),L=j==="meme"||j==="stock"||j==="coin",W=L?Bt(o,j,s(S)):Ea.filter(M=>G(M)).map(M=>n(S,M)),w=[["meme",F.b.memes],["stock",F.b.stocks],["coin",F.b.coins]],m=M=>_==="plan"?vt(M,Q,se,P):_==="buy"&&Q?`buy:a:${M}:${Q}:${P}`:`${_}:c:${M}`,A=M=>`pick:${_}:${M}${Q||se?`:${Q??""}:${Ca(se)}`:""}`;return{text:t(S,r(S))+(_==="buy"?F.pickCoin(Q===void 0?void 0:Number(Q)):_==="alert"?F.pickAlertCoin:F.pickPlanCoin),buttons:[...Yi(W.map(M=>({text:`${M.emoji} ${Te(M)}`,data:m(M.symbol)})),2),w.map(([M,H])=>({text:M===j?`✓ ${H}`:H,data:A(M)})),[L?{text:F.b.back,data:A("")}:{text:F.b.menu,data:_==="buy"?"menu":`${_}s`}]],asks:{purpose:_,...Q&&{spend:Q},...se&&{time:se}}}}async function C(S,{symbol:I}){const F=K(S),_=r(S),j=a(S,_).positions.some(P=>P.symbol===I),Q=await c(I),se=e.o.prices.chartOf?.(I);return{text:t(S,_)+F.aboutCoin(n(S,I),Q)+(se?`

${F.chartNote}`:""),buttons:[[{text:F.b.buy,data:`buy:c:${I}`},...j?[{text:F.b.sell,data:`sell:c:${I}`}]:[],{text:F.b.newAlert,data:`alert:c:${I}`}],...se?[[{text:F.b.chart,url:se}]]:[],te(S)]}}async function g(S,I,F){const _=K(S),j=r(S),Q=q(S,j,`buy:c:${I.symbol}`);if(Q)return Q;const se=l(S,j),P=oe=>oe.filter(fe=>fe<=se),L=P(vo).length?P(vo):P([1,2,3]),W=a(S,j),{maxPerDay:w}=S.rules,m=L.length===0&&w!==null&&W.cash>=1,A=m?{text:_.b.changeLimit,data:"rules"}:j?{text:_.b.topUp,data:"practice:top"}:B(S),[M,H]=[n(S,I.symbol),await c(I.symbol)],ee=F&&H?Math.round(F*H*100)/100:0;return{text:t(S,j)+(m?_.dayUsedUp(M,H,w,E(S,W)):_.pickAmount(M,H,W.cash,ee>0?_.soMany(M,F,ee):"")),buttons:[...ee>=1&&ee<=se?[[Y(`${Ze(F)} ${M.short} ≈ ${Ke(ee)} ${ae}`,I.symbol,{side:"buy",amount:ee},j)]]:[],L.length?L.map(oe=>Y(`${oe} ${ae}`,I.symbol,{side:"buy",amount:oe},j)):[A],[{text:_.b.back,data:"pick:buy"},{text:_.b.alertMe,data:`alert:c:${I.symbol}`}]],asks:{purpose:"buy",token:I}}}async function f(S,I){const F=K(S),_=r(S),j=q(S,_,"sell");if(j)return j;const Q=a(S,_).positions,se=Q.filter(w=>G(w.symbol));if(se.length===0){const w=Q.length?k(""):void 0;return{text:t(S,_)+(Q.length?F.noneTraded:F.nothingToSell),buttons:w?[[{text:F.b.wallet,webApp:w}],te(S)]:[[{text:F.b.buy,data:"buy"},{text:F.b.menu,data:"menu"}]]}}const P=await d(se.map(w=>w.symbol)),L=w=>(P[w.symbol]??0)*w.amount,W=[...se].sort((w,m)=>L(m)-L(w)).map(w=>{const m=n(S,w.symbol),A=`${m.emoji} ${Te(m)}  ${P[w.symbol]===void 0?Ze(w.amount):`${Ke(L(w))} ${ae}`}`;return[I?y(A,w.symbol,I,_):{text:A,data:`sell:c:${w.symbol}`}]});return{text:t(S,_)+F.pickSell(I),buttons:[...W,te(S)],asks:{purpose:"sell",...I&&{fraction:I}}}}const N=S=>Number((S*100).toFixed(4)),y=(S,I,F,_)=>Y(S,I,{side:"sell",share:N(F)},_);async function R(S,I,{many:F,worth:_}={}){const j=K(S),Q=r(S),se=n(S,I.symbol),P=q(S,Q,`sell:c:${I.symbol}`);if(P)return P;const L=a(S,Q).positions.find(A=>A.symbol===I.symbol);if(!L)return{text:t(S,Q)+j.notHeld(se),buttons:[[{text:j.b.balance,data:"bal"},{text:j.b.menu,data:"menu"}]]};const W=await c(I.symbol),w=F?F/L.amount:_&&W?_/(L.amount*W):void 0,m=F?`${Ze(F)} ${se.short}`:`${Ke(_??0)} ${ae}`;return{text:t(S,Q)+j.pickShare(se,L.amount,W===void 0?void 0:L.amount*W,w===void 0?"":j.soMuch(m,w)),buttons:[...w&&w>=ed&&w<=1?[[y(`${Qt(w)}% ≈ ${m}`,I.symbol,w,Q)]]:[],[25,50].map(A=>y(`${A}%`,I.symbol,A/100,Q)),[y(j.b.most,I.symbol,ko,Q),y(j.b.all,I.symbol,1,Q)],[{text:j.b.back,data:"sell"}]],asks:{purpose:"sell",token:I}}}function D(S,I,F,_=!1){const j=K(S),Q=r(S),se=n(S,I.token.symbol),[P,L]=I.kind==="buy"?[j.wish.buy(se,Number(I.spend)),`buy:a:${se.symbol}:${I.spend}:${qe(Q)}`]:I.kind==="sell"?[j.wish.sell(se,I.fraction),`sell:f:${se.symbol}:${N(I.fraction)}:${qe(Q)}`]:[j.planLine(se,Number(I.spend),j.when(I.time)),vt(se.symbol,I.spend,I.time,qe(Q))];return{text:t(S,Q)+j.unsure(P)+(F.length?j.oddWords(F):"")+(_?j.readByClaude:""),...Bn({text:j.b.yes,data:L,style:"primary"},{text:j.b.no,data:"drop"})}}return{list:re,about:C,pickCoin:z,pickAmount:g,pickHolding:f,pickShare:R,confirm:D}}class bn extends Error{}const _o=100,Uo=.026,od=7*864e5,nd=e=>La({cash:0,positions:[],trail:[]},e);function La(e,t){return{...e,cash:e.cash+_o,given:(e.given??0)+_o,trail:oo(e.trail,{kind:"in",at:t,got:{symbol:ae,amount:_o}})}}const sd=e=>({...e,trail:e.trail?.map(t=>({...t,at:t.at-od}))}),Da=(e,t)=>t===ae?e.cash:e.positions.find(o=>o.symbol===t)?.amount??0,Ua=e=>Uo/e;function ja(e,t,o){if(!(t>0)||!(o>=0)||t>e*(1+1e-9))throw new bn("not-enough");const n=Math.min(t,e-o);if(!(n>0))throw new bn("not-enough");return n}function rs(e,t,o,n,s,a){const r=t==="buy"?ae:o,c=Ua(t==="buy"?1:s),d=ja(Da(e,r),n,c),i=t==="buy"?d/s:d*s,l=d+c,k=t==="sell"?e.positions.find(E=>E.symbol===o):void 0;return{paid:d,fee:c,received:i,book:{...e,cash:t==="buy"?Math.max(0,e.cash-l):e.cash+i,positions:Yt(e.positions,t==="buy"?{side:t,symbol:o,amount:i,cash:l}:{side:t,symbol:o,amount:l,cash:i}),trail:oo(e.trail,{kind:"trade",at:a,paid:{symbol:r,amount:d},got:{symbol:t==="buy"?o:ae,amount:i},...k&&{cost:k.cost*Math.min(1,l/k.amount)}})}}}function ad(e,t,o,n,s,a=1){const r=Ua(a),c=ja(Da(e,t),o,r),d=c+r;return{...e,cash:t===ae?Math.max(0,e.cash-d):e.cash,positions:t===ae?e.positions:Yt(e.positions,{side:"sell",symbol:t,amount:d,cash:0}),trail:oo(e.trail,{kind:"out",at:s,paid:{symbol:t,amount:c},open:n})}}const rd=5,id={kind:"trade"},cd=12*36e5,dd=864e5;function ld(e){const{bookTag:t,clock:o,coin:n,hasAccount:s,laterButtons:a,moment:r,money:c,o:d,practising:i,random:l,screen:k,some:E,store:B,toDeposit:G,tokenOf:te,toMenu:Y,unread:q,words:K}=e,re=(P,L)=>L?P.practice?.trail??[]:s(P)?Vt(P):[],z=(P,L,W,w=re(P,L))=>Bi(w,o(),{marks:d.crowd?.marks,practice:L,plan:W,have:zc(P)}),C=P=>d.lookUp&&!i(P)&&s(P)?$t(Vt(P))?.hash:void 0;function g(P){const L=K(P),W=L.eye,w=i(P),m=s(P)?q(P,w,"eye"):void 0;if(m)return m;const A=re(P,w),M=z(P,w,void 0,A),H=A.filter(bt),ee=new Set([H.findLast(p=>p.kind==="in"),...(M?.way??[]).flatMap(p=>[p.later,p.earlier])]),oe=H.filter((p,x)=>x>=H.length-rd||ee.has(p)).reverse(),fe=w?0:Number(P.waitingTold??0),me=p=>p?E(P,p):"?",ve=p=>{const x=M?.clues.get(p),U=!w&&ia(p),V=p.kind==="in"?W.in(me(p.got),U):p.kind==="out"?W.out(me(p.paid),U):W.trade({paid:me(p.paid),got:me(p.got)},p.withFee===!0),ne=[...U?[W.onlyIf[p.kind]]:[],...x?[W.clue(x)]:[]];return W.line(r(P,p.at),V+(ne.length?` <i>(${ne.join(", ")})</i>`:""))},ke=[...fe>=.01?[W.line(W.now,W.atAddress(fe))]:[],...oe.map(ve),...H.length>oe.length?[W.left(H.length-oe.length)]:[]],Ce=t(P,w)+W.title;if(!ke.length)return{text:`${Ce}

${W.nothing}`,buttons:[[G(P)],Y(P)]};const De=k("?screen=eye"),xe=M?.way[0]?.tie,v=xe?.clue==="few"||xe?.clue==="crowd"?xe.others:void 0,u=M&&`<b>${W.verdict[M.about][M.level]}</b>
${W.why(M)}${M.more?` ${W.more(M.more)}`:""}
${W.estimate(v)}

`,h=[...C(P)?[{text:L.b.search,data:"search"}]:[],...De?[{text:L.b.eyeOnPhone,webApp:De}]:[]];return{text:`${Ce}

${u??""}<b>${w?W.couldFind:W.canFind}</b>${ke.join("")}${W.hidden}${w?W.practice:""}${M&&M.level!=="hard"?`
${W.better}`:""}`,buttons:[...w?M?.about==="now"&&M.level==="easy"?[[{text:L.b.week,data:"week",style:"primary"}]]:[]:P.waitForCrowd?[[{text:L.b.stopWaiting,data:"unwait"}]]:j(P)?[[{text:L.b.waitCrowd,data:"wait",style:"primary"}]]:[],...h.length?[h]:[],Y(P)]}}async function f(P){const L=C(P);if(!L)return;const W=await $a(12e3,d.lookUp(L,[P.account.depositAddress]));return W===void 0?void 0:{hash:L,found:W}}async function N(P){const L=K(P),W=await f(P);return{text:W?L.search.result(W.found):L.search.silent,buttons:[[W?{text:L.b.publicRecord,url:Ks(W.hash)}:{text:L.b.again,data:"search"}],[{text:L.b.back,data:"eye"}]]}}function y(P,{side:L,symbol:W,sellAmount:w,expected:m,practice:A=!1}){const[M,H]=L==="buy"?[ae,W]:[W,ae],[ee,oe]=[Number(w),Number(m)],{cash:fe,positions:me}=c(P,A),ke=(L==="buy"?fe:me.find(x=>x.symbol===W)?.amount??ee)-Uo*(L==="buy"?1:ee/oe),[Ce,De]=[{symbol:M,amount:ke>0?Math.min(ee,ke):ee},{symbol:H,amount:oe}],xe=z(P,A,{kind:"trade",paid:Ce,got:De});if(!xe.way.length&&!xe.twin)return;const v=K(P).eye,[u,h]=v.short(xe),p=Ii(xe);return{text:`

👁️ ${A?`${v.unreal(xe.since)} `:""}<b>${u}</b>${h&&` ${h}`}`,better:p==="wait"&&!A&&P.waitForCrowd?void 0:p}}function R(P,L,W,w){const m=z(P,L);if(m?.about!=="trade"||m.level==="hard"||!m.way.length||m.asked.paid?.amount!==W||m.asked.got?.amount!==w)return"";const A=K(P).eye,[M]=A.short(m);return`
${L?`${A.unreal(m.since)} <b>${M}</b>`:`<b>${A.but(M)}</b>`}`}function D(P,L){const{b:W,waitCrowdSet:w}=K(P),m=F(P)>=Yo||void 0;B.update(P.id,M=>Object.assign(M,{waitForCrowd:!0,waitLonger:m,putOff:L}));const A=_(P,m?Rt:Yo);return{text:w(A,!!L),buttons:[[{text:W.stopWaiting,data:"unwait"}],Y(P)]}}function S(P){const{b:L,notWaiting:W}=K(P);return B.update(P.id,w=>w.waitForCrowd=w.waitLonger=w.putOff=void 0),{text:W,buttons:[[{text:L.eye,data:"eye"},...Y(P)]]}}const I=P=>z(P,!1,id),F=P=>I(P)?.way[0]?.tie.others??0,_=(P,L)=>d.crowd?.marks&&ci(L-F(P),Pn(d.crowd.marks));function j(P){const L=s(P)?I(P):void 0;return!!L?.way.length&&L.level!=="hard"}const Q=new Map;B.whenLeaving(P=>Q.delete(P));function se(P){if(!d.crowd?.marks){const M=d.crowd?.countedAt??o();return o()-M<dd||Q.get(P.id)===M?void 0:{reply:{text:K(P).noCount(r(P,M)),buttons:[[{text:K(P).b.stopWaiting,data:"unwait"}],Y(P)],quiet:!0},told:()=>void Q.set(P.id,M)}}const L=I(P),W=L?.way[0]?.tie.others;if(L?.level==="easy"||Number(W)<(P.waitLonger?Rt:Yo)){P.waitForCrowd!==!0&&B.update(P.id,M=>M.waitForCrowd=!0);return}if(W===void 0||(P.waitForCrowd===!0&&B.update(P.id,M=>M.waitForCrowd=o()+Math.floor(l()*cd)),Number(P.waitForCrowd)>o()))return;const w=K(P),m=L?.level==="hard",A=P.putOff&&te(P.putOff.symbol)?P.putOff:void 0;return{reply:{text:w.goodMoment(W,m,_(P,Rt),A&&`${Z(Te(n(P,A.symbol)))}, ${w.later(A)}`),buttons:[A?a(P,A.symbol,A,!1).map(M=>({...M,text:w.b.putOff})):[{text:w.b.buy,data:"buy"},{text:w.b.eye,data:"eye"}],...m?[]:[[{text:w.b.waitMore,data:"wait:on"}]]],quiet:!0},told:M=>M.waitForCrowd=void 0}}return{eye:g,ahead:y,allTheSame:R,search:f,searched:N,waitForCrowd:D,stopWaiting:S,betterMoment:se}}class zo{constructor(t,o=Date.now){this.ms=t,this.now=o}kept=new Map;of(t){const o=this.kept.get(t);return o&&this.now()-o.at<=this.ms?o.what:void 0}note(t,o){this.kept.delete(t),this.kept.set(t,{at:this.now(),what:o});for(const[n,{at:s}]of this.kept){if(this.now()-s<=this.ms)break;this.kept.delete(n)}}drop(t){this.kept.delete(t)}}class is{constructor(t,o,n=Date.now){this.burst=t,this.perMs=o,this.now=n}left=new Map;take(t){const o=this.now();for(const[r,{at:c}]of this.left){if(o-c<this.perMs)break;this.left.delete(r)}const n=this.left.get(t)??{n:this.burst,at:o},s=Math.min(this.burst,n.n+Math.max(0,o-n.at)/this.perMs*this.burst),a=s>=1;return this.left.delete(t),this.left.set(t,{n:a?s-1:s,at:o}),a}}const ud=10*6e4;function hd(e,{pickCoin:t}){const{bookTag:o,chain:n,clock:s,coin:a,hasAccount:r,lang:c,appUrl:d,mode:i,money:l,o:k,practising:E,pricesOf:B,ready:G,screen:te,store:Y,toDeposit:q,toMenu:K,toSend:re,unread:z,words:C}=e;function g(u,h){Y.update(u,p=>p.lang=h)}const f=u=>({text:C(u).b.otherLang,data:`lang:${c(u)==="ko"?"en":"ko"}`});function N(u,h){const{b:p,start:x}=C(u),U=i==="live"?te("?screen=create"):void 0;return{text:h??x(i==="practice",Bt(n,"meme").length,Bt(n,"stock").length),...h===void 0&&d&&{picture:`${d}/hello-${c(u)}.jpg`},buttons:[[{text:p.tryIt,data:"practice:on",style:"primary"}],...U?[[{text:p.openReal,webApp:U}]]:[],[f(u)]]}}function y(u,h){return g(u.id,h??(c(u)==="ko"?"en":"ko")),G(u)?F(u,C(u).languageSet):N(u)}function R(u){const h=Y.update(u.id,ne=>{ne.practising=!0,ne.practice??={...nd(s()),spent:[]}}),{b:p,practiceOn:x}=C(u),U=t(h,{purpose:"buy"}),V=i==="live"&&r(u)?[{text:p.practiceOff,data:"practice:off"}]:[];return{...U,text:x(h.practice.cash),buttons:[...U.buttons.slice(0,-1),[{text:p.menu,data:"menu"},...V]]}}function D(u){const h=Y.update(u.id,p=>p.practising=!1);return r(h)?F(h,C(u).practiceOff):N(h)}function S(u){if(!E(u))return R(u);const h=Y.update(u.id,p=>Object.assign(p.practice,La(p.practice,s())));return F(h,C(u).practiceToppedUp(h.practice.cash))}const I=u=>void Y.update(u.id,h=>h.practice&&=sd(h.practice));function F(u,h=""){const{b:p,menu:x}=C(u),U=E(u),V=te(""),ne=i==="live"?te("?screen=create"):void 0,be=r(u)?{text:p.practiceOff,data:"practice:off"}:ne?{text:p.openReal,webApp:ne}:void 0;return{text:`${o(u,U)}${h?`${h}

`:""}${x}`,buttons:[[{text:p.buy,data:"buy"},{text:p.sell,data:"sell"}],[{text:p.balance,data:"bal"},{text:p.eye,data:"eye"}],[{text:p.alerts,data:"alerts"},{text:p.plans,data:"plans"}],U?[{text:p.add,data:"dep"},{text:p.out,data:"wd"}]:[q(u),re(u)],[...V?[{text:p.wallet,webApp:V}]:[],{text:p.more,data:"more"}],...U&&be?[[be]]:[]]}}function _(u){const{b:h,more:p}=C(u),x=E(u);return{text:p(x),buttons:[[{text:h.settings,data:"rules"},{text:h.help,data:"help"}],[f(u),...x?[]:[{text:h.practiceOn,data:"practice:on"}]],[{text:h.myData,data:"forget"}],K(u)]}}function j(u){const h=C(u),p=u.askClaude===!0,x=k.understand?[[{text:p?h.b.claudeOff:h.b.claudeOn,data:p?"claude:off":"claude:on"}]]:[];return{text:h.help(k.understand?h.helpClaude(p):""),buttons:[[{text:h.b.questions,data:"ask"}],...x,K(u)]}}function Q(u){const{asks:h,b:p,questions:x}=C(u);return{text:x,buttons:[...un(Sa.map(U=>({text:h[U],data:`ask:${U}`}))),[{text:p.back,data:"help"}]]}}function se(u,h){const{answers:p,b:x}=C(u),U=E(u),V=te(`?screen=records${U?"&practice=1":""}`),ne=G(u)?h==="private"?[{text:x.eye,data:"eye"}]:h==="wait"?[...r(u)&&!u.waitForCrowd?[{text:x.waitCrowd,data:"wait"}]:[],{text:x.eye,data:"eye"}]:h==="words"?m(u).flat():h==="stocks"?[{text:x.stocks,data:"pick:buy:stock"}]:h==="advice"?[{text:x.tradeList,data:"tokens"},{text:x.newAlert,data:"pick:alert"}]:h==="history"&&V?[{text:x.history,webApp:V}]:[]:[{text:x.tryIt,data:"practice:on"}];return{text:p[h],buttons:[...un(ne),[{text:x.moreQuestions,data:"ask"},...K(u)]]}}function P(u,h){const p=C(u),x=Bn({text:p.b.claudeNow,data:"claude:now"},{text:p.b.claudeNo,data:"claude:off"});return{...h,...x,text:h.text+p.claudeAsk,buttons:[...x.buttons,...h.buttons??[]]}}const L=(u,h)=>({text:h==="off"?C(u).claudeOff:C(u).claudeOn(h==="now"),buttons:[K(u)]});function W(u,h,p=[]){const{secret:x}=C(u),U=p.length>0;return{text:x(h,!0,U),wipe:x(h,!1,U),wipeAlso:p,buttons:[...m(u,"primary"),K(u)]}}const w=u=>({text:C(u).maybeWords,buttons:[...m(u),K(u)]});function m(u,h){const p=te("");return p?[[{text:C(u).b.wallet,webApp:p,...h&&{style:h}}]]:[]}const A=u=>({text:C(u).wasMe,buttons:[K(u)]}),M=u=>({text:C(u).notMe,buttons:m(u,"primary")});function H(u,h,p){const x=C(u),U=[{text:x.b.tradeList,data:"tokens"}],V=[[{text:x.b.help,data:"help"},{text:x.b.questions,data:"ask"}],K(u)];switch(h){case"no-token":return{text:x.noToken(p),buttons:[U]};case"not-tradable":return{text:x.notTradable(p??""),buttons:[U]};case"cash-token":return{text:x.cashToken,buttons:[U]};case"no-amount":return{text:x.noAmount,buttons:[K(u)]};case"one-at-a-time":return{text:x.oneAtATime,buttons:[K(u)]};case"only-usdt":return{text:x.onlyUsdt,buttons:[K(u)]};case"time":return{text:x.onlyTimes,buttons:[[{text:x.b.newPlan,data:"pick:plan"}]]};case"alone":return{text:x.alone,buttons:[[{text:x.b.newAlert,data:"pick:alert"},{text:x.b.newPlan,data:"pick:plan"}]]};case"word":return{text:x.noWord(p??""),buttons:[U,...V]};case"address":{const ne=te("");return{text:x.noAddress(p??"",!!ne),buttons:[U,...ne?[[{text:x.b.out,data:"wd"}]]:[],K(u)]}}case"link":return{text:x.noLink,buttons:[U,K(u)]};case"unclear":return{text:x.unclear,buttons:V}}}async function ee(u){const h=C(u),p=E(u);if(!p){await $a(6e3,k.refresh?.(u.id));const ge=z(u,p,"bal");if(ge)return ge}const x=l(u,p),U=await B(x.positions.map(ge=>ge.symbol)),V=x.positions.map(ge=>({p:ge,value:U[ge.symbol]===void 0?void 0:ge.amount*U[ge.symbol]})).sort((ge,Je)=>(Je.value??0)-(ge.value??0)),ne=V.reduce((ge,Je)=>ge+(Je.value??0),x.cash),be=({p:ge,value:Je})=>mt(ge.symbol)?h.nameless(a(u,ge.symbol)):h.holding(a(u,ge.symbol),ge.amount,Je,Je!==void 0&&ge.cost>0?(Je/ge.cost-1)*100:void 0),we=[h.cashLine(x.cash),...V.map(be)],Ae=p?0:Math.round((s()-u.syncedAt)/6e4),We=p?void 0:u.going?.findLast(ge=>ge.state==="done"&&ge.paid&&ge.got&&s()-ge.since<ud)?.got,Ge=We&&(We.symbol===ae?h.soonSold:h.soonBought(a(u,We.symbol)));return{text:o(u,p)+h.balance(ne,we,V.some(ge=>ge.value===void 0),Ae>2?Ae:void 0,Ge),buttons:[[{text:h.b.buy,data:"buy"},{text:h.b.sell,data:"sell"}],[{text:h.b.eye,data:"eye"},...K(u)]]}}function oe(u){const h=C(u);return E(u)?{text:o(u,!0)+h.depositPractice,buttons:[[{text:h.b.topUp,data:"practice:top",style:"primary"}],K(u)]}:{text:h.deposit(!Vt(u).some(p=>p.kind==="in")),buttons:[[{...q(u),text:h.b.openDeposit,style:"primary"}],K(u)]}}function fe(u){const h=C(u),p=E(u),x=te(`?screen=withdraw${p?"&practice=1":""}`);return{text:o(u,p)+(p?h.withdrawPractice:h.withdraw),buttons:[...x?[[{text:h.b.openSend,webApp:x,style:"primary"}]]:[],K(u)]}}function me(u,h=""){const p=C(u),x=u.rules,U=!u.openly,V=(ne,be)=>ne===null?p.offWord:`${be}${ne}%`;return{text:h+p.settings({trade:p.limit(x.maxPerTrade),day:p.limit(x.maxPerDay),fall:V(x.stopLossPct,"−"),rise:V(x.takeProfitPct,"+"),covered:U}),buttons:[[{text:p.b.perTrade,data:"rule:maxPerTrade"},{text:p.b.perDay,data:"rule:maxPerDay"}],[{text:p.b.fall,data:"rule:stopLossPct"},{text:p.b.rise,data:"rule:takeProfitPct"}],[U?{text:p.b.uncover,data:"cover:off"}:{text:p.b.cover,data:"cover:on"}],K(u)]}}function ve(u,h){Y.update(u.id,p=>p.openly=h?void 0:!0)}function ke(u,h){const p=C(u);if(!Object.hasOwn(ln,h))return{text:p.oldButton,buttons:[K(u)]};const x=ln[h],U=h==="maxPerTrade"||h==="maxPerDay",V=we=>U?String(we):`${h==="stopLossPct"?"−":"+"}${we}%`,ne=u.rules[h],be=(we,Ae)=>({text:we===ne?`✓ ${Ae}`:Ae,data:`set:${h}:${we??"off"}`});return{text:`${p.ruleAsk[h]}

${p.ruleOwn}`,buttons:[x.map(we=>be(we,V(we))),[be(null,U?p.b.noLimit:p.b.off)],[{text:p.b.back,data:"rules"}]],rule:h}}function Ce(u,h,p){return ya(h,p)?(Y.update(u.id,x=>{x.rules[h]=p;for(const U of[...x.positions,...x.practice?.positions??[]])h==="stopLossPct"&&(U.alerted=!1),h==="takeProfitPct"&&(U.cheered=!1)}),!0):!1}function De(u,h=!1){const{b:p,forgetAsk:x,typedYes:U}=C(u);return{text:`${h?`${U(p.forget)}

`:""}${x}`,buttons:[[{text:p.forget,data:"forget:yes",style:"danger"}],[{text:p.keep,data:"menu"}]]}}function xe(u){const{forgotten:h}=C(u);return{text:h(Y.remove(u.id)),buttons:m(u)}}function v(u){return r(u)?(Y.update(u.id,h=>{h.hadAccount=!0,h.plans=h.plans?.filter(p=>p.practice)}),[{text:C(u).notWatching(Y.dropAccount(u.id)),buttons:m(u)}]):[]}return{setLang:g,welcome:N,changeLang:y,startPractice:R,leavePractice:D,addPretendMoney:S,letWeekPass:I,menu:F,more:_,help:j,questions:Q,answer:se,offerClaude:P,claudeSet:L,secretSeen:W,maybeWords:w,wasMe:A,notMe:M,unknown:H,balance:ee,deposit:oe,withdraw:fe,settings:me,setCover:ve,ruleChoices:ke,setRule:Ce,askForget:De,forget:xe,stopWatching:v}}function Ko(e){try{return e()}catch(t){if(t instanceof bn)return;throw t}}function Wa(e,{side:t,symbol:o,sellAmount:n,practice:s=!1}){if(t==="buy")return{side:t,amount:Number(n)};const a=(s?e.practice:e)?.positions.find(r=>r.symbol===o)?.amount??0;return{side:t,share:Number(Math.min(100,a>0?Number(n)/a*100:100).toFixed(4))}}function qt(e,t){const{side:o,symbol:n,sellAmount:s,practice:a=!1}=t;return o==="buy"?`buy:a:${n}:${s}:${qe(a)}`:`sell:f:${n}:${Wa(e,t).share}:${qe(a)}`}function pd(e,{ahead:t,allTheSame:o}){const{bookTag:n,chain:s,clock:a,coin:r,countBuy:c,hasAccount:d,leadsNowhere:i,appUrl:l,money:k,mostFor:E,noPrice:B,practising:G,priceOf:te,roomFor:Y,screen:q,some:K,spentToday:re,store:z,toDeposit:C,tokenOf:g,toMenu:f,unread:N,words:y}=e;function R(v,u,h){const p=y(v),x=re(v,k(v,h)),U=Gn(v.rules,u,x);return U&&(U.rule==="maxPerTrade"?p.overTrade(U.limit,u):p.overDay(U.limit,x,x+u))}function D(v,u,h,p){const x=y(v),U=R(v,h,p),{cash:V}=k(v,p);if(!U&&h<=V)return;const ne=!U||Y(v,p)===V,be=ne?x.tooLittle(V,h):U,we=E(v,p),Ae=ne?p?{text:x.b.topUp,data:"practice:top"}:C(v):{text:x.b.changeLimit,data:"rules"};return{text:n(v,p)+x.noOrder+be,why:be,buttons:[...we>=1?[[{text:x.buyFor(we),data:`buy:a:${u}:${we}:${qe(p)}`}]]:[],[Ae,...f(v)]]}}const S=(v,u,h)=>({reply:{text:n(v,h.practice===!0)+u,buttons:[[{text:y(v).b.again,data:qt(v,h)}],f(v)]}}),I=(v,u,h,p)=>p&&h<=Uo?{reply:{text:n(v,p)+y(v).crumb(r(v,u)),buttons:[f(v)]}}:void 0,F=(v,u,h)=>u>=1?v:Math.min(Eo(v*u,!0),na(v,!0,h)||1/0);async function _(v,u,h,p,x=!1){if(!(h>0))return{reply:{text:y(v).noAmount,buttons:[f(v)]}};const U={side:"buy",symbol:u.symbol,sellAmount:String(h),practice:p};if(!p&&!s.enabled)return S(v,y(v).paused,U);const V=N(v,p,qt(v,U));if(V)return{reply:V};const ne=D(v,u.symbol,h,p);if(ne)return{reply:{...ne,asks:{purpose:"buy",token:u}}};const be=I(v,ae,k(v,p).cash,p);if(be)return be;const we=await te(u.symbol);if(we===void 0)return S(v,B(v,u.symbol),U);const Ae=W(v.id,"buy",u.symbol,h,h/we,p),We=x&&h<vo[0]&&we>2?y(v).orMany(r(v,u.symbol),h,h*we):"";return{order:Ae,reply:j(v,Ae,"",We)}}function j(v,u,h="",p=""){const x=y(v),U=r(v,u.symbol),[V,ne]=[Number(u.sellAmount),Number(u.expected)],be=k(v,u.practice===!0).positions.find(Ae=>Ae.symbol===u.symbol)?.amount??V,we=u.side==="buy"?x.buyCard(U,V,ne,V/ne,!!l):x.sellCard(U,V,V/be,ne,L(ne,u.cost),!!l);return A(v,u,h+we+p)}function Q(v,u){const h=H(v,u);return"text"in h?h:j(v,h,y(v).weekPassed)}function se(v){const u=y(v),h=z.pending(v.id).findLast(p=>a()<=p.expiresAt);return h?j(v,h,`${u.typedYes(l?u.b.approveOnPhone:u.b.approve)}

`):{text:u.typedYesTo,buttons:[f(v)]}}async function P(v,u,h,p){const x=y(v),U=r(v,u.symbol),V=N(v,p,`sell:f:${u.symbol}:${Number((h*100).toFixed(4))}:${qe(p)}`);if(V)return{reply:V};const ne=k(v,p).positions.find(Ct=>Ct.symbol===u.symbol);if(!ne||ne.amount<=0)return{reply:{text:n(v,p)+x.notHeld(U),buttons:[[{text:x.b.balance,data:"bal"},{text:x.b.menu,data:"menu"}]]}};const be=Ct=>({side:"sell",symbol:u.symbol,sellAmount:String(Ct),practice:p});if(!p&&!s.enabled)return S(v,x.paused,be(ne.amount*h));const we=await te(u.symbol),Ae=we===void 0?void 0:ne.amount*we,We=F(ne.amount,h,Ae),Ge=We/ne.amount;if(we===void 0||Ae===void 0)return S(v,B(v,u.symbol),be(We));const ge=I(v,u.symbol,Ae,p);if(ge)return ge;const Je=We*we,so=ne.cost*Ge,kt=W(v.id,"sell",u.symbol,We,Je,p,so>0?so:void 0);return{order:kt,reply:j(v,kt)}}const L=(v,u)=>u?(v/u-1)*100:void 0;function W(v,u,h,p,x,U,V){const ne=a(),be={id:Ri(),userId:v,side:u,symbol:h,sellAmount:go(p),expected:go(x),...V&&{cost:V},status:"pending",createdAt:ne,expiresAt:ne+wa,...U?{practice:U}:{}};return z.putOrder(be),be}async function w(v,u){const h=H(v,u);if("text"in h)return{reply:h};const p=g(h.symbol);if(!p||h.side!=="sell")return{reply:i(v,h.symbol)};const x=await P(v,p,ko,h.practice===!0);if(!x.order)return x;const U=H(v,u);return z.updateOrder("text"in U?x.order.id:U.id,V=>V.status="cancelled"),"text"in U?{reply:U}:x}function m(v,{symbol:u,sellAmount:h,expected:p,practice:x=!1}){const U=k(v,x).positions.find(ne=>ne.symbol===u)?.amount??0,V=Number(h);return F(U,ko,U*Number(p)/V)<V}function A(v,u,h){const{b:p}=y(v),x=q(`?order=${u.id}`),U=t(v,u);return{text:n(v,u.practice===!0)+h+(U?.text??""),card:u.id,buttons:[[x?{text:p.approveOnPhone,webApp:x,style:"success"}:{text:p.approve,data:`ok:${u.id}`,style:"success"}],...U?.better==="wait"?[[u.practice?{text:p.week,data:`week:${u.id}`}:{text:p.waitCrowd,data:`wait:${u.id}`}]]:[],...U?.better==="less"&&u.side==="sell"&&m(v,u)?[[{text:p.keepSome,data:`less:${u.id}`}]]:[],[{text:p.cancel,data:`no:${u.id}`}]]}}const M=({status:v})=>v==="handed"||v==="sent"||v==="unknown";function H(v,u){const h=y(v),p=u?z.order(u):void 0;return!p||p.userId!==v.id?{text:h.orderGone,buttons:[f(v)]}:p.status!=="pending"?{text:M(p)?h.tooLate:h.orderClosed,buttons:[f(v)]}:a()>p.expiresAt?(z.updateOrder(p.id,x=>x.status="expired"),{text:h.orderExpired,buttons:[[{text:h.b.again,data:qt(v,p),style:"primary"}],f(v)]}):p}function ee(v,u){const h=z.order(u);if(!h||h.userId!==v)return;const p=z.user(v);if(!(h.practice?!p.practice:!d(p))){if(h.status==="pending"&&h.side==="buy"){const x=D(p,h.symbol,Number(h.sellAmount),h.practice===!0);if(x)return z.updateOrder(h.id,U=>U.status="cancelled"),{refused:x}}return{order:h,left:Math.max(0,h.expiresAt-a())}}}async function oe(v,u){const h=z.user(v),p=y(h),x=H(h,u);if("text"in x)return{ok:!1,reply:x};const U=await te(x.symbol),V=H(h,u);if("text"in V)return{ok:!1,reply:V};if(!V.practice||!h.practice)return{ok:!1,reply:{text:p.approveOnPhone}};if(U===void 0)return{ok:!1,reply:A(h,V,B(h,V.symbol))};const{practice:ne}=h,be=Number(V.sellAmount),Ae=V.side==="buy"&&Gn(h.rules,be,re(h,ne))?void 0:Ko(()=>rs(ne,V.side,V.symbol,be,U,a()));if(!Ae)return z.updateOrder(V.id,Ge=>Ge.status="cancelled"),{ok:!1,reply:{text:n(h,!0)+p.orderChanged,buttons:[f(h)]}};const We=!$t(ne.trail??[]);return z.updateOrder(V.id,Ge=>Ge.status="filled"),z.count("practiceTrades"),z.update(h.id,Ge=>{Ge.practice=Ae.book,V.side==="buy"&&c(Ge.practice,be)}),{ok:!0,received:Ae.received,reply:ve(h,V.side,V.symbol,Ae.paid,Ae.received,{fee:Ae.fee,first:We,cost:V.cost})}}function fe(v,u){const h=H(v,u);return"text"in h?h:(z.updateOrder(h.id,p=>p.status="cancelled"),{text:n(v,h.practice===!0)+y(v).cancelled,buttons:[f(v)]})}function me(v,u){const h=y(v),p=z.pending(v.id).filter(x=>a()<=x.expiresAt&&(!u||x.symbol===u));return p.length?[...p.flatMap(U=>{const{text:V}=fe(v,U.id);return U.messageId===void 0?[]:[{text:V,replaces:U.id}]}),{text:z.awaits(v.id)?h.cancelledRest:h.cancelled,buttons:[f(v)]}]:[{text:z.awaits(v.id)?h.tooLate:h.nothingOpen,buttons:[[{text:h.b.alerts,data:"alerts"},{text:h.b.plans,data:"plans"}],f(v)]}]}function ve(v,u,h,p,x,U){const V=y(v),ne=U.fee!==void 0,be=K(v,{symbol:h,amount:u==="buy"?x:p}),we=K(v,{symbol:ae,amount:u==="buy"?p:x}),Ae=u==="buy"?{paid:we,got:be}:{paid:be,got:we},We=`${V.done(u)}
${V.receipt(Ae,L(x,U.cost))}${ne?V.cashLeft(K(v,{symbol:u==="buy"?ae:h,amount:U.fee}),v.practice.cash):""}${V.inPublic(ne,U.first,o(v,ne,p,x))}${u==="buy"&&U.first?V.watched(v.rules.stopLossPct,v.rules.takeProfitPct):""}`;return{text:n(v,ne)+(U.elsewhere?V.elsewhere(u,Ae,U.elsewhere==="off"):We)+(U.hash&&U.first?`

${V.recordNote}`:""),buttons:ke(v,U.hash,!!U.elsewhere,u==="buy"&&!U.elsewhere?h:void 0),...U.elsewhere&&{quiet:!1}}}function ke(v,u,h=!1,p){const{b:x}=y(v);return[...h?[[{text:x.notMe,data:`${ze}notme`}]]:[],[{text:x.eye,data:`${ze}eye`},...u?[{text:x.publicRecord,url:Ks(u)}]:[]],[...p?[{text:x.sell,data:`${ze}sell:c:${p}`}]:[],{text:x.menu,data:`${ze}menu`}]]}async function Ce(v,u,h,p){const x=g(h)&&await te(h),U=z.user(v);if(!U.practice||!G(U))return{error:"not-practising"};if(!g(h))return{error:"not-traded"};if(x===void 0)return{error:"no-price"};const{practice:V}=U,ne=Ko(()=>rs(V,u,h,p,x,a()));return ne?(z.count("practiceTrades"),z.update(v,be=>{be.practice=ne.book,u==="buy"&&c(be.practice,p)}),{received:ne.received}):{error:"not-enough"}}async function De(v,u,h,p){const x=u===ae?1:await te(u),U=z.user(v);if(!U.practice||!G(U))return{error:"not-practising"};if(x===void 0)return{error:"no-price"};const{practice:V}=U,ne=Ko(()=>ad(V,u,h,p,a(),x));return ne?(z.update(v,be=>be.practice=ne),{ok:!0}):{error:"not-enough"}}async function xe(v,{buy:u,amount:h,sell:p,share:x=100,practice:U=!1}){const V=g(u??p);return V&&u&&h?_(v,V,h,U):V&&p&&x>=100*Ht&&x<=100?P(v,V,x/100,U):{reply:i(v,u??p)}}return{overLimit:R,makeBuy:_,cardOf:j,weekLater:Q,typedYes:se,makeSell:P,sellLess:w,isOnItsWay:M,openOrder:ee,approvePractice:oe,cancel:fe,cancelOpen:me,done:ve,receiptButtons:ke,offerTrade:xe,practiceTrade:Ce,practiceSend:De}}const md=2*6e4;function bd(e,{done:t,overLimit:o},n){const{clock:s,coin:a,hasAccount:r,screen:c,sealer:d,store:i,toDeposit:l,toMenu:k,words:E}=e;function B(g,{viewKeys:f,...N},{swap:y=!1,backedUp:R=!1}={}){const{account:D,hadAccount:S}=i.meet(g),I={...N,sealedViewKeys:d.seal(JSON.stringify(f)),createdAt:s()};if(D?.payAddress===I.payAddress)return i.update(g,se=>{D.depositAddress!==I.depositAddress&&(se.waitingTold=void 0),se.account={...I,createdAt:D.createdAt}}),{known:!0};if(D&&!y)return{other:D.payAddress};D&&i.dropAccount(g);const F=i.update(g,se=>{se.account=I,se.practising=!1}),_=E(F),j=R?void 0:c("?screen=backup"),Q=!D&&!S&&!R;return{say:[{text:D?_.accountChanged:Q?_.accountOpen:_.accountHere,...Q&&{quiet:!0},buttons:[...j?[[{text:_.b.words,webApp:j,style:"primary"}]]:[],[l(F),...k(F)]]}]}}const G=(g,f)=>({text:E(i.user(g)).code(f)});function te(g,f){const N=i.user(g);return r(N)&&Zr(N.account.payAddress)===f}const Y=({id:g},{ago:f,...N})=>({...N,order:g,at:s()-f}),q=({side:g,symbol:f},{paid:N,got:y})=>g==="buy"?N?.symbol===ae&&y?.symbol===f:N?.symbol===f&&y?.symbol===ae;function K(g,f,N){const y=i.order(f);if(!y||y.userId!==g||y.practice||!q(y,N))return"order-closed";const R=i.user(g),D=R.going?.find(F=>F.order===f);if(D?.state==="handed"&&D.id===N.id)return;const S=F=>i.updateOrder(f,_=>_.status=F);if(y.status==="pending"&&s()-Math.min(N.ago,md)>y.expiresAt&&S("expired"),y.status!=="pending")return y.status==="expired"?"order-old":D&&D.state!=="failed"&&D.state!=="lost"?"order-taken":"order-closed";const I=y.side==="buy"?o(R,Number(y.sellAmount),!1):void 0;return I?(S("cancelled"),{refused:{text:E(R).noOrder+I,why:I,buttons:[[{text:E(R).b.changeLimit,data:"rules"},...e.toMenu(R)]]}}):n.hear(R,{...Y(y,N),state:"handed"})?void 0:"order-taken"}function re(g,f,N){const y=i.user(g);y.going?.find(R=>R.id===N)?.order===f&&n.drop(y,N)&&i.updateOrder(f,R=>R.status="pending")}function z(g,f,{reason:N="",arrived:y=!0,...R}){const D=i.order(f),S=i.user(g);if(!D||!S.going?.some(W=>W.id===R.id&&W.order===f))return[];const I=E(S),F=a(S,D.symbol),_=!$t(Vt(S)),j=Y(D,R),Q=n.hear(S,j);if(!Q)return[];const se=Q==="handed",P=se?{replaces:f}:{},L=[{text:I.b.balance,data:`${ze}bal`},{text:I.b.menu,data:`${ze}menu`}];switch(R.state){case"unknown":return[{text:I.unknownOutcome(F,D.side,y),buttons:[L],...P}];case"failed":return[{text:I.failed(F,D.side,N),buttons:[[{text:I.b.again,data:qt(S,D),style:"primary"}],L],...P}];case"done":return[{...t(S,D.side,D.symbol,j.paid.amount,j.got.amount,{first:_,hash:R.hash,cost:D.cost&&D.cost*(j.leaves??j.paid.amount)/Number(D.sellAmount)}),...P}];default:return se?[{text:I.sent(F,D.side),...P}]:[]}}function C(g,{ago:f,...N}){const y=i.user(g);r(y)&&(N.paid||N.got)&&n.hear(y,{...N,at:s()-f})}return{codeFor:G,isWatched:te,onAccount:B,takeOrder:K,giveBack:re,onOrder:z,onStep:C}}const fd=6*36e5,cs=20,ds=20,ls=10,yd=30*6e4;function wd(e,{cardOf:t,isOnItsWay:o,makeBuy:n},s){const{bookTag:a,clock:r,coin:c,hasAccount:d,knownZone:i,lang:l,laterButtons:k,leadsNowhere:E,moment:B,money:G,noPrice:te,o:Y,practising:q,priceOf:K,pricesOf:re,random:z,ready:C,screen:g,store:f,tokenOf:N,toMenu:y,unpricedSince:R,words:D,zone:S}=e,I=(b,$,O,T)=>({userId:b.id,about:$,reply:O,told:()=>void f.update(b.id,T)}),F=b=>[...d(b)?[!1]:[],...q(b)?[!0]:[]],_=b=>(b.plans??[]).filter($=>ns($)<=r());async function j(){const b=f.users().filter(T=>!T.blocked&&C(T)),$=[...new Set(Q(b,T=>[...F(T).flatMap(X=>G(T,X).positions),...T.alerts??[],..._(T)].map(X=>X.symbol)))],O=await re($);return m($),Q(b.filter(T=>f.user(T.id)===T),T=>se(T,O))}function Q(b,$){return b.flatMap(O=>{try{return $(O)}catch(T){return Y.onTrouble?.("The alerts and schedules of one person could not be checked",T),[]}})}function se(b,$){const O=[],T=r(),X=(de,Pe,ye)=>O.push(I(b,de,Pe,ye)),J=(de,Pe,ye,Ue)=>Qe=>{const Ye=(de?Qe.practice:Qe)?.positions.find(ot=>ot.symbol===Pe);Ye&&(Ye[ye==="stop"?"alerted":"cheered"]=Ue)};for(const de of F(b)){const{positions:Pe}=G(b,de);for(const{symbol:ye,line:Ue}of Di(b.rules,Pe,Qe=>$[Qe]))f.update(b.id,J(de,ye,Ue,!1));for(const ye of Li(b.rules,Pe,Ue=>$[Ue]))X(`line ${qe(de)} ${ye.symbol}`,ee(b,ye,de),J(de,ye.symbol,ye.line,!0))}for(const{alert:de,price:Pe}of Lc(b.alerts??[],ye=>$[ye]))de.hitAt===void 0&&f.update(b.id,()=>de.hitAt=T),X(`alert ${de.id}`,{...p(b,de,Pe),happened:de.hitAt},ye=>ye.alerts=ye.alerts?.filter(Ue=>Ue.id!==de.id));for(const de of _(b)){const Pe=`plan ${de.id}`,ye=Ue=>Qe=>{const Ye=Qe.plans?.find(ot=>ot.id===de.id);Ye&&Object.assign(Ye,U(Qe,Ye),Ue&&{askedAt:T})};(de.practice?q(b):d(b))?T-ns(de)>fd?X(Pe,ge(b,de),ye(!1)):X(Pe,Je(b,de,$[de.symbol]),ye(!0)):f.update(b.id,ye(!1))}const pe=W(A(b),yd);return w(pe,L.get(b.id))&&X("blind",M(b,pe),()=>void L.set(b.id,pe)),O}let P=[];const L=new Map;f.whenLeaving(b=>L.delete(b));const W=(b,$)=>b.flatMap(O=>{const T=R(O,$);return T===void 0?[]:[{symbol:O,since:T}]}),w=(b,$=[])=>b.some(O=>!$.some(T=>T.symbol===O.symbol&&T.since===O.since));function m(b){if(Y.prices.troubledSince!==void 0)return;const $=W(b,Ba);w($,P)&&Y.onTrouble?.(`No price for ${$.map(O=>O.symbol).join(", ")} for ten minutes`,"Alerts and stop lines for that wait."),P=$}function A(b){const $=b.rules.stopLossPct!==null||b.rules.takeProfitPct!==null,O=F(b).flatMap(T=>G(b,T).positions.filter(X=>X.cost>0));return[...new Set([...b.alerts??[],...$?O:[]].map(T=>T.symbol))]}function M(b,$){const O=D(b),T=Math.max(...$.map(X=>X.since));return{text:O.blind($.map(X=>c(b,X.symbol)),B(b,T)),buttons:[[{text:O.b.alerts,data:"alerts"}],y(b)]}}function H(){const b=f.users().filter($=>!$.blocked&&$.waitForCrowd&&d($));return Q(b,$=>{const O=s($);return O?[I($,"crowd",O.reply,O.told)]:[]})}function ee(b,$,O){const T=D(b),X=c(b,$.symbol),J=$.line==="stop"?b.rules.stopLossPct:b.rules.takeProfitPct,pe=a(b,O)+($.line==="stop"?T.stop:T.profit)(X,$.changePct,$.cost,$.value,J);return N($.symbol)?{text:pe,buttons:[k(b,$.symbol,{side:"sell"},O),[{text:T.b.keep,data:`keep:${$.symbol}`}]]}:{text:pe+T.untraded,buttons:[y(b)]}}function oe(b){const $=D(b),O=b.alerts??[],{stopLossPct:T,takeProfitPct:X}=b.rules;return{text:$.alerts(O.map(J=>`${$.alertLine(c(b,J.symbol),J.when,J.price)}${J.then?` → ${$.later(J.then)}`:""}${J.practice?" 🧪":""}`),T,X),buttons:[...un(O.map(J=>({text:`✕ ${$.alertShort(c(b,J.symbol),J.when,J.price)}`,data:`alert:del:${J.id}`}))),[{text:$.b.newAlert,data:"pick:alert"}],...T===null&&X===null?[]:[[{text:$.b.lines,data:"rules"}]],y(b)]}}async function fe(b,$){const O=D(b),T=await K($.symbol),X=c(b,$.symbol);if(T===void 0)return{text:te(b,$.symbol),buttons:[[{text:O.b.again,data:`alert:c:${$.symbol}`}],y(b)]};const J=pe=>({text:`${pe>0?"+":"−"}${Math.abs(pe)}%`,data:`alert:p:${$.symbol}:${pe}`});return{text:O.pickAlertLine(X,T),buttons:[[-20,-10,-5].map(J),[5,10,20].map(J),[{text:O.b.back,data:"pick:alert"}]],asks:{purpose:"alert",token:$}}}function me(b,$,O){const T=D(b),X=J=>({text:J>0?T.b.up(O):T.b.down(O),data:`alert:p:${$.symbol}:${J}`});return{text:T.pickWay(c(b,$.symbol),O),buttons:[[X(O),X(-O)],[{text:T.b.back,data:`alert:c:${$.symbol}`}]],asks:{purpose:"alert",token:$,pct:O}}}function ve({price:b,pct:$,when:O,move:T},X,J=X){const pe=O==="below"?-1:1;return b===void 0?J*(1+pe*$/100):T&&(b<X/2||pe>0&&b<=X)?X+pe*b:b}function ke(b,$){const O=G(b,q(b)).positions.find(T=>T.symbol===$);return O&&O.cost>0&&O.amount>0?O.cost/O.amount:void 0}const Ce=(b,$)=>b>$*ds||b<$/ds,De=({side:b,amount:$,share:O})=>`${b[0]}${$??O??""}`,xe=(b="")=>{const[,$,O]=/^([bs])([\d.]*)$/.exec(b)??[];return $==="b"?{side:"buy",...Number(O)>0&&{amount:Number(O)}}:$==="s"?{side:"sell",...Number(O)>0&&{share:Number(O)}}:void 0};async function v(b,$,{sure:O=!1,then:T}={}){const X=D(b),{token:J}=$,pe=c(b,J.symbol);if((b.alerts??[]).length>=cs)return{text:X.tooManyAlerts(cs),buttons:[[{text:X.b.alerts,data:"alerts"}]]};const de=await K(J.symbol);if(de===void 0)return{text:te(b,J.symbol),buttons:[[{text:X.b.again,data:`alert:c:${J.symbol}`}],y(b)]};const Pe=$.ofCost?ke(b,J.symbol):void 0,ye=ve($,de,Pe);if(!(ye>0))return{text:X.noAmount,buttons:[y(b)]};const Ue=$.when??(ye>=de?"above":"below"),Qe=q(b);if(Ue==="above"?de>=ye:de<=ye)return{text:X.alertPassed(pe,de),buttons:T?[k(b,J.symbol,T,Qe),y(b)]:h(b,J.symbol)};if(!O&&Ce(ye,de))return{text:X.alertFar(pe,ye,de),...Bn({text:X.b.yes,data:`alert:x:${J.symbol}:${ye}${T?`:${De(T)}`:""}`,style:"primary"},{text:X.b.no,data:`alert:c:${J.symbol}`})};const Ye=(et,gr,$r=1e-9)=>Math.abs(et/gr-1)<$r,ot=b.alerts?.find(et=>et.symbol===J.symbol&&et.when===Ue&&(Ye(et.price,ye)||Ye(et.from,de,.005)&&Ye(et.price,ve($,et.from)))),Ie=ot??{id:Vn(),symbol:J.symbol,when:Ue,price:ye,from:de};return f.update(b.id,et=>{(T||!ot)&&Object.assign(Ie,{then:T,practice:T&&Qe||void 0}),ot||(et.alerts=[...et.alerts??[],Ie])}),{text:(T?"":X.alertHead)+X.alertSet(X.alertLine(pe,Ue,Ie.price),de,(Ie.price/de-1)*100)+(Pe?X.ofCost($.pct,Ue):"")+(T?`

${X.laterSet(T)}`:"")+($.odd?X.oddWords($.odd):""),buttons:[[{text:X.b.alerts,data:"alerts"},{text:X.b.menu,data:"menu"}]]}}async function u(b,{side:$,amount:O,share:T,limit:X,...J}){const pe=D(b),de=await K(J.token.symbol);if($==="buy"&&O===void 0&&de!==void 0&&J.price!==void 0&&!J.when&&Ce(J.price,de))return{guess:{kind:"buy",token:J.token,spend:String(J.price)}};const{maxPerTrade:Pe}=b.rules;if($==="buy"&&Pe!==null&&Number(O)>Pe)return{text:pe.noOrder+pe.overTrade(Pe,O),buttons:[[{text:pe.b.changeLimit,data:"rules"},...y(b)]]};const ye=J.when??(X?$==="buy"?"below":"above":void 0);return v(b,{...J,...ye&&{when:ye}},{then:{side:$,...O!==void 0&&{amount:O},...T!==void 0&&{share:T}}})}function h(b,$){const{b:O}=D(b);if(!N($))return[y(b)];const T=[b,b.practice].some(X=>X?.positions.some(J=>J.symbol===$));return[[{text:O.buy,data:`buy:c:${$}`},...T?[{text:O.sell,data:`sell:c:${$}`}]:[]]]}function p(b,$,O){const T=D(b),[X,J,pe]=[c(b,$.symbol),(O/$.from-1)*100,$.practice===!0];return!$.then||!N($.symbol)||!F(b).includes(pe)?{text:T.alertHit(X,$.price,O,J)+(N($.symbol)?"":T.untraded),buttons:h(b,$.symbol)}:{text:a(b,pe)+T.laterDue(X,$.price,O,J,$.then),buttons:[k(b,$.symbol,$.then,pe),[{text:T.b.notNow,data:"drop"}]]}}function x(b,$){f.update(b.id,O=>{O.alerts=O.alerts?.filter(T=>T.id!==$),O.plans=O.plans?.filter(T=>T.id!==$)})}const U=(b,$)=>({nextAt:Ma($,S(b),r()),late:Math.floor(z()*Oc)});function V(b){const $=D(b),O=b.plans??[];return{text:$.plans(O.map(T=>`${$.planLine(c(b,T.symbol),T.amount,$.when(T))}${T.practice?" 🧪":""}`)),buttons:[...O.map(T=>[{text:`✕ ${$.planShort(c(b,T.symbol),T.amount,T)}`,data:`plan:del:${T.id}`}]),[{text:$.b.newPlan,data:"pick:plan"}],y(b)]}}function ne(b,$,O,T,X){return O?T?We(b,$,Number(O),T,X):Ae(b,$,O,X):be(b,$,T,X)}function be(b,$,O,T){const X=D(b),J=vo.filter(pe=>pe<=(b.rules.maxPerTrade??1/0));return{text:a(b,T)+X.pickPlanAmount(c(b,$.symbol)),buttons:[J.map(pe=>({text:`${pe} ${ae}`,data:vt($.symbol,pe,O,qe(T))})),[{text:X.b.back,data:"pick:plan"}]],asks:{purpose:"plan",token:$,...O&&{time:O}}}}function we(b,$){const O=new Date(`${Ec(S(b),r())}T00:00:00Z`);return{every:$,hour:9,minute:0,...$==="week"?{weekday:O.getUTCDay()}:$==="month"?{monthday:Math.min(28,O.getUTCDate())}:{}}}function Ae(b,$,O,T){const X=D(b),J=pe=>{const de=we(b,pe),Pe=X.when(de);return[{text:Pe[0].toUpperCase()+Pe.slice(1),data:vt($.symbol,O,de,qe(T))}]};return{text:a(b,T)+X.pickPlanEvery(c(b,$.symbol),Number(O)),buttons:[J("day"),J("week"),J("month"),[{text:X.b.back,data:vt($.symbol,void 0,void 0,qe(T))}]],asks:{purpose:"plan",token:$,spend:O}}}function We(b,$,O,T,X){const J=D(b);if(!(O>0))return{text:J.noAmount,buttons:[y(b)]};const{every:pe,hour:de,minute:Pe,weekday:ye,monthday:Ue}=T,Qe=(b.plans??[]).find(Ie=>Ie.symbol===$.symbol&&Ie.amount===O&&Ie.every===pe&&Ie.hour===de&&Ie.minute===Pe&&Ie.weekday===ye&&Ie.monthday===Ue&&Ie.practice===!0===X);if(Qe)return Ge(b,Qe);if((b.plans??[]).length>=ls)return{text:J.tooManyPlans(ls),buttons:[[{text:J.b.plans,data:"plans"}]]};const{maxPerTrade:Ye}=b.rules;if(Ye!==null&&O>Ye){const Ie=Eo(Ye,!1,!0);return{text:a(b,X)+J.noPlan+J.overTrade(Ye,O),buttons:[...Ie>=1?[[{text:J.planFor(Ie),data:vt($.symbol,Ie,T,qe(X))}]]:[],[{text:J.b.changeLimit,data:"rules"},...y(b)]]}}const ot={id:Vn(),symbol:$.symbol,amount:O,every:pe,hour:de,minute:Pe,weekday:ye,monthday:Ue,...U(b,T),...X?{practice:X}:{}};return f.update(b.id,Ie=>Ie.plans=[...Ie.plans??[],ot]),Ge(b,ot)}function Ge(b,$){const O=D(b),T=i(b);return{text:a(b,$.practice===!0)+O.planSet(O.planLine(c(b,$.symbol),$.amount,O.when($)),B(b,$.nextAt),T&&_i($.nextAt,T,l(b)),T||!g("")?"":O.countInUtc),buttons:[[{text:O.b.plans,data:"plans"},{text:O.b.menu,data:"menu"}]]}}function ge(b,$){const O=D(b);return{text:a(b,$.practice===!0)+O.planMissed(O.planLine(c(b,$.symbol),$.amount,O.when($)),B(b,$.nextAt)),buttons:[[{text:O.b.plans,data:"plans"}]],quiet:!0}}function Je(b,$,O){const T=D(b),X=$.practice===!0,J={text:T.b.stopPlan,data:`plan:del:${$.id}:x`};if(!N($.symbol))return{text:a(b,X)+T.planUntraded(T.planLine(c(b,$.symbol),$.amount,T.when($))),buttons:[[J]]};const pe=g(`?plan=${$.id}${X?"&practice=1":""}`);return{text:a(b,X)+T.planDue(c(b,$.symbol),$.amount,T.when($),O),buttons:[[pe?{text:T.b.approveOnPhone,webApp:pe,style:"success"}:{text:T.b.buyNow,data:`plan:go:${$.id}`,style:"success"}],[{text:T.b.skip,data:`plan:skip:${$.id}`},J]]}}async function so(b,$){const O=D(b),T=b.plans?.find(de=>de.id===$),X=N(T?.symbol);if(!T||!X||!(T.practice?b.practice:d(b)))return{reply:E(b,T?.symbol)};const J=T.order===void 0?void 0:f.order(T.order);if(J&&J.createdAt>=(T.askedAt??0)){if(J.status==="pending"&&r()<=J.expiresAt)return{order:J,reply:t(b,J)};if(o(J))return{reply:{text:O.planGoing,buttons:[y(b)]}};const de={text:O.b.onceMore,data:`buy:a:${T.symbol}:${T.amount}:${qe(T.practice===!0)}`};if(J.status==="filled")return{reply:{text:a(b,T.practice===!0)+O.planDone(B(b,J.createdAt)),buttons:[[de],y(b)]}}}const pe=await n(b,X,T.amount,T.practice===!0);return pe.order&&f.update(b.id,()=>T.order=pe.order.id),pe}const kt=new Map;function Ct(b,$=""){const O=`${b.id}:${$}`,T=kt.get(O)??so(b,$).finally(()=>kt.delete(O));return kt.set(O,T),T}return{tick:j,moments:H,alerts:oe,pickAlertLine:fe,pickWay:me,setAlert:v,laterFrom:xe,whenThere:u,drop:x,plans:V,planNext:ne,offerPlan:Ct}}const Go=10*6e4,us=864e5,gd=10,hs=e=>e.toLowerCase().replace(/[^\p{L}\p{N}%]+/gu," ").trim();function $d(e){const{words:t,known:o}=Et(e);return e.length<=300&&!/\S{31}/.test(e)&&o<t*.8}class kd{desk;choose;menus;orders;look;standing;phone;chain;asked;pieces;unread;helper;constructor(t){this.desk=Jc(t),this.helper={one:new is(15,us,this.desk.clock),all:new is(500,us,this.desk.clock)},this.asked=new zo(Go,this.desk.clock),this.pieces=new zo(Go,this.desk.clock),this.unread=new zo(Go,this.desk.clock),t.store.whenLeaving(n=>[this.asked,this.pieces,this.unread].forEach(s=>s.drop(n))),this.choose=td(this.desk),this.menus=hd(this.desk,this.choose),this.look=ld(this.desk),this.orders=pd(this.desk,this.look),this.standing=wd(this.desk,this.orders,this.look.betterMoment);const o=Kc(this.desk);this.phone=bd(this.desk,this.orders,o),this.chain=Vc(this.desk,this.orders,o)}hasAccount=t=>this.desk.hasAccount(t);practising=t=>this.desk.practising(t);see(t,o,n=""){const s=this.desk.store.meet(t);(!s.lang||s.blocked)&&this.desk.store.update(t,a=>{a.lang??=mi(o),a.blocked=void 0}),this.setZone(t,n)}setZone(t,o){const n=this.desk.store.user(t);o.length>60||n.tz===o||!Bc(o)||this.desk.store.update(t,s=>{s.tz=o;const a=this.desk.clock();for(const r of s.plans??[])r.nextAt>a&&(r.nextAt=Ma(r,o,a))})}setLang(t,o){this.menus.setLang(t,o)}async onStart(t,o=""){const n=this.desk.store.meet(t);return this.asking(n,[o==="practice"&&!this.desk.practising(n)?this.menus.startPractice(n):this.home(n)])}async onText(t,o,n=0){const s=this.desk.store.meet(t),a=Qi(o);if(a)return this.asking(s,[this.menus.secretSeen(s,a)]);const r=this.read(o,this.open(s).question),c=this.inPieces(s.id,o,r,n);if(c)return this.asking(s,[this.menus.secretSeen(s,"words",c)]);const d=await this.typedButton(s,o,r);return d?this.asking(s,[d]):this.asking(s,await this.askHelper(s,o,r)??await this.answer(s,o,r))}read=(t,o)=>Ic(this.desk.chain,t,o,n=>this.desk.o.prices.coinAt?.(n));inPieces(t,o,n,s){const{words:a,known:r}=Et(o);if(r<a&&this.pieces.drop(t),r<a||a===0)return;const c=n.kind==="unknown",d=this.pieces.of(t)??{words:0,messages:[]},i=d.words+(c?a:0),l=c&&i>=gd;return this.pieces.note(t,{words:i,messages:l?[]:[...d.messages,s]}),l?d.messages:void 0}home=t=>this.desk.ready(t)?this.menus.menu(t):this.menus.welcome(t);asking(t,o){const{asks:n,yes:s,no:a,rule:r,buttons:c=[]}=o.at(-1)??{};return this.asked.note(t.id,{question:n,yes:s,no:a,rule:r,buttons:c.flat(),practice:this.desk.practising(t)}),o}open(t){const o=this.asked.of(t.id);return o?.practice===this.desk.practising(t)?o:{buttons:[]}}async typedButton(t,o,n){const{buttons:s,rule:a}=this.open(t),r=a&&Ei(a,o);if(a&&r!==void 0)return ya(a,r)?this.press(t,`set:${a}:${r}`):this.menus.ruleChoices(t,a);const c=hs(o),[d,i]=c?s.filter(l=>hs(l.text)===c):[];if(!(!d||i||d.data?.startsWith("no:")))return d.style==="success"?this.orders.typedYes(t):d.style==="danger"?this.menus.askForget(t,!0):d.data?this.press(t,d.data):mn(n)?{text:this.desk.words(t).pressIt,buttons:[[d]]}:void 0}async askHelper(t,o,n){const{understand:s}=this.desk.o;if(!mn(n)||!s||t.askClaude===!1||!this.desk.ready(t)||!$d(o))return;if(!t.askClaude)return this.unread.note(t.id,o),[this.menus.offerClaude(t,(await this.answer(t,o,n))[0])];if(!this.helper.one.take(t.id)||!this.helper.all.take("all"))return;const a=await s(o).catch(()=>null);if(a?.kind==="buy"||a?.kind==="sell")return[this.choose.confirm(t,a,[],!0)];const r=this.desk.words(t);return(await this.answer(t,o,a??n)).map(c=>({...c,text:c.text+(a?r.readByClaude:r.claudeToo)}))}async setClaude(t,o){const n=o==="now"?this.unread.of(t.id):void 0;if(this.unread.drop(t.id),this.desk.store.update(t.id,a=>a.askClaude=o!=="off"),!n)return this.menus.claudeSet(t,o);const s=this.read(n);return(await this.askHelper(t,n,s)??await this.answer(t,n,s))[0]}async answer(t,o,n){const s=this.desk.words(t);switch(n.kind){case"menu":return[this.home(t)];case"thanks":return[{text:s.thanks}];case"help":return[this.menus.help(t)];case"questions":return[this.menus.questions(t)];case"about":{const{question:a,yes:r,no:c,rule:d}=this.open(t);return[{...this.menus.answer(t,n.topic),asks:a,yes:r,no:c,rule:d}]}case"yes":{const{question:a,yes:r,buttons:c}=this.open(t);return c.some(d=>d.style==="danger")?[this.menus.askForget(t,!0)]:[r?await this.press(t,r):a?await this.next(t,a):this.orders.typedYes(t)]}case"no":{const{question:a,no:r=a&&"drop"}=this.open(t);return r?[await this.press(t,r)]:this.orders.cancelOpen(t)}case"tokens":return[this.choose.list(t)];case"practice":return[this.menus.startPractice(t)];case"forget":return[this.menus.askForget(t)];case"language":return[this.menus.changeLang(t,/한국|한글|korean/i.test(o)?"ko":/english|영어/i.test(o)?"en":void 0)];case"unknown":{const{words:a,known:r}=Et(o);if(n.reason==="unclear"&&a>=3&&r===a)return[this.menus.maybeWords(t)];break}}if(!this.desk.ready(t))return[this.menus.welcome(t,s.noAccount)];switch(n.kind){case"buy":case"sell":case"plan":return[await this.next(t,{...n,purpose:n.kind})];case"pick":return[await this.next(t,n)];case"unsure":return[this.choose.confirm(t,n.guess,n.odd)];case"coin":return[await this.choose.about(t,n.token)];case"alert":return[await this.standing.setAlert(t,n)];case"when":{const a=await this.standing.whenThere(t,n);return["guess"in a?this.choose.confirm(t,a.guess,n.odd??[]):a]}case"cancel":return this.orders.cancelOpen(t,n.token?.symbol);case"leave":return[this.desk.practising(t)&&this.desk.mode==="live"?this.menus.leavePractice(t):this.menus.menu(t)];case"balance":return[await this.menus.balance(t)];case"eye":return[this.look.eye(t)];case"deposit":return[this.menus.deposit(t)];case"withdraw":return[this.menus.withdraw(t)];case"rules":return[this.menus.settings(t)];case"alerts":return[this.standing.alerts(t)];case"plans":return[this.standing.plans(t)];case"unknown":return[this.menus.unknown(t,n.reason,n.word)]}}async next(t,o,n=this.desk.practising(t)){const{purpose:s,token:a,spend:r,fraction:c}=o;switch(s){case"buy":return a?r?(await this.orders.makeBuy(t,a,Number(r),n,o.bare)).reply:this.choose.pickAmount(t,a,o.many):this.choose.pickCoin(t,{...o,purpose:s});case"sell":{const d=this.desk.money(t,n).positions,i=a??(c&&d.length===1?this.desk.tokenOf(d[0].symbol):void 0);return i?c?(await this.orders.makeSell(t,i,c,n)).reply:this.choose.pickShare(t,i,o):this.choose.pickHolding(t,c)}case"alert":return a&&o.pct?this.standing.pickWay(t,a,o.pct):a?this.standing.pickAlertLine(t,a):this.choose.pickCoin(t,{...o,purpose:s});case"plan":return a?this.standing.planNext(t,a,r,o.time,n):this.choose.pickCoin(t,{...o,purpose:s})}}async onButton(t,o){const n=this.desk.store.meet(t),s=await this.press(n,o);return this.asking(n,[{...s,...!o.startsWith(ze)&&{edit:!0}}])}async press(t,o){const n=this.desk.words(t),[s,a,r,c,d,i]=o.slice(o.startsWith(ze)?ze.length:0).split(":");switch(s){case"menu":return this.desk.ready(t)?this.menus.menu(t):this.menus.welcome(t);case"lang":return this.menus.changeLang(t,a==="ko"||a==="en"?a:void 0);case"practice":return a==="off"?this.menus.leavePractice(t):a==="top"?this.menus.addPretendMoney(t):this.menus.startPractice(t);case"help":return this.menus.help(t);case"ask":return Zi(a)?this.menus.answer(t,a):this.menus.questions(t);case"tokens":return this.choose.list(t);case"forget":return a==="yes"?this.menus.forget(t):this.menus.askForget(t);case"claude":if(this.desk.o.understand)return this.setClaude(t,a);break;case"wasme":return this.menus.wasMe(t);case"notme":return this.menus.notMe(t)}if(!this.desk.ready(t))return this.menus.welcome(t,n.noAccount);const l=this.desk.tokenOf(r),k=Number(c)>0&&Number.isFinite(Number(c))?c:void 0,E=B=>B==="p"&&t.practice?!0:B==="r"&&this.desk.hasAccount(t)?!1:void 0;switch(s){case"more":return this.menus.more(t);case"bal":return this.menus.balance(t);case"eye":return this.look.eye(t);case"wait":if(!this.desk.hasAccount(t))break;return a==="on"?this.look.waitForCrowd(t,t.putOff):this.waitForCrowd(t.id,a);case"unwait":return this.look.stopWaiting(t);case"week":if(!t.practice)break;return this.menus.letWeekPass(t),a?this.orders.weekLater(t,a):this.look.eye(t);case"search":return this.look.searched(t);case"dep":return this.menus.deposit(t);case"wd":return this.menus.withdraw(t);case"pick":if(a==="buy"||a==="alert"||a==="plan")return this.choose.pickCoin(t,{purpose:a,shelf:r,spend:k,time:as(d)});break;case"buy":{const B=E(d);if(!a||a==="c"&&l)return this.next(t,{purpose:"buy",token:l});if(a==="a"&&l&&k&&B!==void 0)return this.next(t,{purpose:"buy",token:l,spend:k},B);break}case"sell":{const B=E(d);if(!a||a==="c"&&l)return this.next(t,{purpose:"sell",token:l});if(a==="f"&&l&&Number(k)>=100*Ht&&Number(k)<=100&&B!==void 0)return this.next(t,{purpose:"sell",token:l,fraction:Number(k)/100},B);break}case"drop":return{text:n.cancelled,buttons:[[{text:n.b.menu,data:"menu"}]]};case"keep":{const B=this.desk.tokenOf(a);if(B)return{text:n.kept(this.desk.coin(t,B.symbol)),buttons:[this.desk.toMenu(t)]};break}case"alerts":return this.standing.alerts(t);case"alert":if(a==="c"&&l)return this.next(t,{purpose:"alert",token:l});if(a==="p"&&l&&Number(c))return this.standing.setAlert(t,{token:l,pct:Math.abs(Number(c)),when:Number(c)>0?"above":"below"});if(a==="x"&&l&&k)return this.standing.setAlert(t,{token:l,price:Number(k)},{sure:!0,then:this.standing.laterFrom(d)});if(a==="del")return this.standing.drop(t,r),this.standing.alerts(t);break;case"plans":return this.standing.plans(t);case"plan":if(a==="s"&&l){const B=E(i);if(B!==void 0)return this.next(t,{purpose:"plan",token:l,spend:k,time:as(d)},B)}if(a==="go")return(await this.standing.offerPlan(t,r)).reply;if(a==="skip")return{text:n.planSkipped,buttons:[this.desk.toMenu(t)]};if(a==="del")return this.standing.drop(t,r),c?{text:n.planStopped,buttons:[this.desk.toMenu(t)]}:this.standing.plans(t);break;case"rules":return this.menus.settings(t);case"rule":return this.menus.ruleChoices(t,a);case"set":if(this.menus.setRule(t,a,r==="off"?null:Number(r)))return this.menus.settings(t,n.ruleSet);break;case"cover":return this.menus.setCover(t,a!=="off"),this.menus.settings(t,n.ruleSet);case"ok":return(await this.orders.approvePractice(t.id,a)).reply;case"no":return this.orders.cancel(t,a);case"less":return(await this.orders.sellLess(t,a)).reply}return this.desk.leadsNowhere(t,r)}practice(t,o){const n=this.desk.store.user(t);o==="off"?this.menus.leavePractice(n):o==="week"?this.menus.letWeekPass(n):o==="top"?this.menus.addPretendMoney(n):this.menus.startPractice(n)}async offer(t,o){const n=this.desk.store.user(t);return(o.practice===!0?!n.practice:!this.desk.hasAccount(n))?{reply:{text:this.desk.words(n).noAccount}}:o.plan?this.standing.offerPlan(n,o.plan):o.less?this.orders.sellLess(n,o.less):this.orders.offerTrade(n,o)}waitForCrowd(t,o){const n=this.desk.store.user(t),s=o?this.desk.store.order(o):void 0,a=s&&!s.practice&&this.orders.cancel(n,s.id)&&s.status==="cancelled"?{...Wa(n,s),symbol:s.symbol}:void 0;return this.look.waitForCrowd(n,a)}stopWatching=t=>this.menus.stopWatching(this.desk.store.user(t));dropPlanned=(t,o)=>this.standing.drop(this.desk.store.user(t),o);setRule=(t,o,n)=>this.menus.setRule(this.desk.store.user(t),o,n);setCover=(t,o)=>this.menus.setCover(this.desk.store.user(t),o);openOrder=(t,o)=>this.orders.openOrder(t,o);approvePractice=(t,o)=>this.orders.approvePractice(t,o);overLimit(t,o,n){const s=this.desk.store.user(t);return n?s.practice&&this.orders.overLimit(s,o,!0):this.orders.overLimit(s,o,!1)}practiceTrade=(t,o,n,s)=>this.orders.practiceTrade(t,o,n,s);practiceSend=(t,o,n,s)=>this.orders.practiceSend(t,o,n,s);onAccount=(t,o,n)=>this.phone.onAccount(t,o,n);codeFor=(t,o)=>this.phone.codeFor(t,o);isWatched=(t,o)=>this.phone.isWatched(t,o);takeOrder=(t,o,n)=>this.phone.takeOrder(t,o,n);giveBack=(t,o,n)=>this.phone.giveBack(t,o,n);onOrder=(t,o,n)=>this.phone.onOrder(t,o,n);onStep=(t,o)=>this.phone.onStep(t,o);search=t=>this.look.search(this.desk.store.user(t));coins=()=>zr(this.desk.chain);marks=()=>this.desk.o.crowd?.marks??[];onBalances=(t,o,n)=>this.chain.onBalances(t,o,n);onDepositWaiting=(t,o)=>this.chain.onDepositWaiting(t,o);lacks=(t,o)=>this.chain.lacks(t,o);tick=()=>this.standing.tick();moments=()=>this.standing.moments();totals(){const t=this.desk.store.users();return{accounts:t.filter(this.desk.hasAccount).length,trades:this.desk.store.counted("trades"),practising:t.filter(o=>o.practice).length,practiceTrades:this.desk.store.counted("practiceTrades")}}}const Qo=5*6e4,vd=e=>typeof e=="string"&&/^0x[\da-f]{40,64}$/i.test(e)?`https://dexscreener.com/bsc/${e.toLowerCase()}`:void 0,ps=e=>Number.isFinite(e)?e:void 0,ms=1.5,Vo=(e,t)=>e>t*ms||t>e*ms,Ad=6*36e5;class xd{constructor(t,o=(a,r)=>fetch(a,r),n=2e4,s=Date.now){this.chain=t,this.fetchFn=o,this.maxAgeMs=n,this.now=s}cache=new Map;doubted=new Map;readAt=-1/0;troubledSince;gaps=new Map;pools=new Map;reading;async prices(t){return Object.fromEntries(Object.entries(await this.market(t)).map(([o,n])=>[o,n.price]))}noneSince(t){return this.gaps.get(t)}coinAt(t){const o=t.toLowerCase();return[...this.pools].find(([,n])=>n.has(o))?.[0]}chartOf(t){return this.cache.get(t)?.chart}age(t){return Math.abs(this.now()-t)}async market(t){t.length&&this.age(this.readAt)>this.maxAgeMs&&await(this.reading??=this.readAll().finally(()=>this.reading=void 0));const o={};for(const n of t){const s=this.cache.get(n);s&&this.age(s.at)<=Qo&&(o[n]={price:s.price,day:s.day,hour:s.hour,chart:s.chart})}return o}async readAll(){const t=Array.from({length:Math.ceil(this.chain.tokens.length/30)},(s,a)=>this.chain.tokens.slice(a*30,a*30+30)),o=await Promise.all(t.map(s=>this.read(s).catch(()=>{}))),n=this.now();o.every(s=>s!==void 0)&&o.some(Boolean)?(this.readAt=n,this.troubledSince=void 0):this.troubledSince??=n;for(const{symbol:s}of this.chain.tokens){const a=this.cache.get(s)?.at;a!==void 0&&this.age(a)<=Qo?this.gaps.delete(s):this.gaps.has(s)||this.gaps.set(s,a??n)}}async read(t){const o=await Tn(8e3,async d=>{const i=await this.fetchFn(`https://api.dexscreener.com/tokens/v1/bsc/${t.map(l=>l.address).join(",")}`,{signal:d});return i.ok?await i.json():void 0});if(!Array.isArray(o))return;const n=new Map,s=new Map(t.map(d=>[d.address.toLowerCase(),d.symbol])),a=new Map;for(const d of o){const i=String(d?.baseToken?.address).toLowerCase(),l=Number(d?.priceUsd),k=Number(d?.liquidity?.usd)||0;l>0&&l<1/0&&k>=(n.get(i)?.liquidity??0)&&n.set(i,{price:l,liquidity:k,day:ps(d?.priceChange?.h24),hour:ps(d?.priceChange?.h1),chart:vd(d?.pairAddress)});const E=s.get(i);E&&typeof d?.pairAddress=="string"&&a.set(E,(a.get(E)??new Set).add(d.pairAddress.toLowerCase()))}for(const[d,i]of a)this.pools.set(d,i);const r=[...n].flatMap(([d,i])=>s.has(d)?[{symbol:s.get(d),m:i}]:[]),c=r.filter(({symbol:d,m:i})=>{const l=this.cache.get(d);return l&&this.age(l.at)<Ad&&Vo(i.price,l.price)});if(!(c.length>3&&c.length>r.length/2)){for(const{symbol:d,m:i}of r)this.believes(d,i.price)&&this.cache.set(d,{price:i.price,day:i.day,hour:i.hour,chart:i.chart,at:this.now()});return r.length}}believes(t,o){const n=this.cache.get(t),s=this.doubted.get(t);return n!==void 0&&this.age(n.at)<=Qo&&Vo(o,n.price)&&(s===void 0||Vo(o,s))?(this.doubted.set(t,o),!1):(this.doubted.delete(t),!0)}}const Sd={USDT:1,USDC:1,USD1:1,USDe:1,WBNB:880,ETH:3900,XAN:.031,XAUM:4180,LINK:21.4,UNI:9.8,AAVE:265,WLFI:.19,PEPE:94e-7,FLOKI:71e-6,BABYDOGE:12e-10,CHEEMS:11e-7,$BANANA:.0062,MUBARAK:.027,TUT:.019,BROCCOLI:.024,哈基米:.0432,龙虾:.0118,币安人生:.152,QQQB:612,SPCXB:418,SPYB:688,CRCLB:121,MUB:141,TSLAB:402,NVDAB:188,SNDKB:96,MSTRB:334,GMEB:27.6,AAPLB:266,BNCB:14.2};class Td{table={...Sd};set(t,o){this.table[t]=o}async prices(t){const o={};for(const n of t)this.table[n]!==void 0&&(o[n]=this.table[n]);return o}}const Pd={success:"go",primary:"next",danger:"alarm",plain:""},Md=/(<blockquote(?: expandable)?>[\s\S]*?<\/blockquote>)/,Nd=/(<\/?(?:b|i|tg-spoiler)>|<\/?tg-time[^>]*>|<code>[\s\S]*?<\/code>)/,fn=e=>e.replace(/^<[^>]*>|<\/[^>]*>$/g,""),Xo=(e,t)=>e.replace(/&(?!(?:amp|lt|gt|#\d+);)/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/(█+) \([^)]*\)/g,(o,n)=>Oo(t.hidden,n.length));function Xt(e,t,o){const n=s=>{if(s==="<tg-spoiler>")return`<button type="button" class="veil" aria-label="${Z(t.covered)}"><span>`;if(s==="</tg-spoiler>")return"</span></button>";if(/^<\/?tg-time/.test(s))return"";if(/^<\/?[bi]>$/.test(s))return s;if(!s.startsWith("<code>"))return Xo(s,t);const a=fn(s);return o?`<button type="button" class="say" data-say="${Z(Ms(a))}">${Xo(a,t)}</button>`:`<code>${Xo(a,t)}</code>`};return e.split(Nd).map(n).join("")}function Id(e,t){const o=e.split(`
`).map(d=>{const[i,...l]=d.split(/ {2,}|: /);return[Xt(i,t,!1),Xt(l.map(it).join(" "),t,!1)]}),n=d=>d.map(([i,l])=>jt(i,l)).join("");if(o.at(-1)[0]!==t.ordinary)return`<div class="paper s draw">${n(o)}</div>`;const[[s,a],[r,c]]=o.splice(-2);return`<div class="twice draw" data-at="0"><div class="paper s"><div class="same">${n(o)}</div><div class="apart"><span><span>${s}</span><span></span></span>${a}</div></div><div class="paper s naked"><div class="apart"><span><span></span><span>${r}</span></span><span class="open">${c}</span></div></div></div>`}function Od(e,t){const[o,...n]=e.split(`
`);return`<details class="fold"><summary><span class="t">${Xt(o,t,!1)}</span></summary><span class="t">${Xt(n.join(`
`),t,!1)}</span></details>`}const Fa=(e,t,o=!1)=>Le(e.split(Md).map(n=>{if(n.startsWith("<blockquote>"))return Id(fn(n),t);if(n.startsWith("<blockquote"))return Od(fn(n),t);const s=n.replace(/^\n+|\n+$/g,"");return s.trim()?`<span class="t">${Xt(s,t,o)}</span>`:""}).join(""));function Ra(e){const t=e.contains(document.activeElement);e.querySelectorAll(".veil").forEach((o,n)=>{const s=document.createElement("span");s.className="seen",s.append(...o.firstElementChild.childNodes),o.replaceWith(s),!(n||!t)&&(s.tabIndex=-1,s.focus({preventScroll:!0}))})}const Bd={title:"AnomaEASY: everyone sees the trade, not who made it",about:"A Telegram bot that trades on BNB Chain inside AnomaPay, a private payment system. The public record shows what was traded, how much and when, never who did it. Try the real bot on this page with pretend money.",otherLang:"한국어",menu:"Menu",nav:{seen:"What others see",hidden:"How well hidden",limits:"What it cannot hide"},source:"Source code",wallet:{have:"Your account is in this browser.",open:"Open it"},paper:{here:"This trade",ordinary:"An ordinary bot",asOrdinary:"With an ordinary bot",cap:"BNB Chain public record",anyone:"Anyone can read it",time:"Time",paid:"Paid",got:"Got",trader:"Trader",hidden:"hidden",covered:"Covered. Press to see it."},eyes:{view:"View",mine:"You see",others:"Others see"},key:{mine:"Only you can spend it",naked:"What other bots show",glass:"How well hidden? It tells you"},film:{name:"The film about AnomaEASY",close:"Close",subtitles:{en:"English",ko:"Korean"}},hero:{one:"Everyone sees the trade.",two:["Not ","who"," made it."],sub:(e,t,o)=>`<b>A Telegram bot for ${e} memecoins, ${t} stock tokens and ${o} coins on BNB Chain.</b> <a href="https://anomapay.app/" rel="noopener" target="_blank">AnomaPay</a> takes your wallet address off the trade. The bot tells you, before you approve, if a stranger could still find you.`,telegram:"Open in Telegram",app:"Open the app",film:"Film",length:"2:19",bar:{telegram:'Open<span class="more"> in Telegram</span>',app:'Open<span class="more"> the app</span>',back:"Try it"},soon:"The bot is not live on Telegram yet.<br>The chat on this page runs its real code.",out:"The same trade. <span>Only your address is missing.</span>",outYours:"You just traded. With real money, the public record would say this",found:"See what a stranger finds",example:"Example",now:"Just now",own:"Not on the public record",shut:"Others do not see this. Press to come back.",real:"This is the bot’s real code, running inside this page."},chat:{label:"Try the bot",prices:{none:"pretend money",live:"live prices, pretend money",made:"example prices, pretend money"},madeUp:"The price source does not answer right now, so this page uses example prices.",again:"Start over",placeholder:"Type to the bot",send:"Send",typing:"The bot is typing",failed:"Something went wrong here. Please try that again.",first:["buy $10 PEPE","can you take my money?","buy $25 Tesla","alert BNB +5%"],guide:{order:"Try it: press “buy $10 PEPE”",week:"Too soon: press “Let a week pass”",approve:"Now press “Approve”",need:"Something has to be bought before it can fall: press “Approve”",sell:"Press “Sell all” and read what the bot finds",read:"Read the line with the eye before you approve",others:"Done. Press “Others see” at the top",fall:"Now make the price fall: the bot speaks first",look:"See what a stranger finds about this"},traded:["what others see","balance"],fallen:["what others see","buy $5 BNB every day at 9","limits"],fall:(e,t)=>`Make ${e} fall ${t}%`,fell:(e,t)=>`You made ${e} fall ${t}%, on this page only`},look:{head:"Now look yourself up",sub:"Anyone can look up any address on BNB Chain: no login, no permission, and you never find out who did. Try it with yours.",label:"Your wallet address",placeholder:"Your wallet address, 0x…",go:"Look it up",told:"When you press, a public server (Alchemy’s, or another if it does not answer) gets this address and your IP address. Any other site does the same. This page keeps nothing.",odd:{words:"These look like the secret words of a wallet. Never paste them into a website. Nothing was sent, and the field is empty again.",key:"This is as long as a private key, or as the number of a transaction. Never paste a key into a website. Nothing was sent, and the field is empty again. An address is shorter: 0x and 40 characters.",nothing:"Paste an address first: 0x and 40 characters.",length:e=>`An address has 40 characters after 0x. This one has ${e}.`,name:"This page does not know names. Paste the address itself: 0x and 40 characters.",anomapay:"This is an AnomaPay address. It is nowhere in the public record, so there is nothing to look up.",else:"This is not an address on BNB Chain. One of those is 0x and 40 characters."},example:{title:"An example",text:e=>`This is made up. ${e} and your own trade will show up here.`,link:"Buy $10 of PEPE in the chat"},own:{title:"Your practice trades",text:"You just made them in the chat above. With real money, this is what others would find."},found:{facts:(e,t,o)=>[e&&`In use since ${e}.`,t?`It has sent ${t===1?"one transaction":`${t.toLocaleString("en-US")} transactions`}.`:!o&&"Nothing was ever sent from there."].filter(Boolean).join(" "),reading:"What it did before is being read…",present:"The past cannot be read right now, so this is only what is there today.",program:"This is the address of a program, a smart contract. So this is only what is there now.",source:e=>`This was read from BNB Chain just now. ${e}`,link:"See all of it on BscScan"},never:{title:"Nothing there yet",text:e=>`${e} has never sent anything on BNB Chain, and holds none of AnomaPay’s coins. Below is the example again.`},silent:{title:"No answer right now",text:e=>`No public server answers at the moment. The address can be seen by everyone all the same: ${e}. Below is the example again.`,link:"look on BscScan"},pot:{link:"No address at hand? Look up AnomaPay’s own.",title:"AnomaPay’s own address",text:(e,t)=>`The money of everybody who uses AnomaPay on BNB Chain is held at ${e}. This was read just now. ${t}`,flow:["Money in and out","Every payment, one by one"],whose:["Who owns how much now","Who made which trade"],openNote:"Anyone can look there, just as you did now.",note:"If you put money in, it is there too, among all the rest. The public record does not say who owns which part of it."},anyone:"What anyone finds there",nowhere:"What is not written there",ordinary:"With an ordinary trading bot",here:"With AnomaEASY",in:"Money in",trades:"Trades",did:"Trades and payments",holds:"Holds now",result:"Profit or loss",worth:"Worth",into:(e="")=>e?`${e} into AnomaPay`:"Into AnomaPay",gone:e=>`${e} sent`,atLeast:e=>`At least ${e}`,more:e=>`And ${e} more`,andMore:e=>` and ${e} more`,looking:"Looking…",none:"None found",noneOf:e=>`None in the last ${e} transactions`,glance:"None where we looked",ordinaryNote:"Whoever finds this address sees all of it, forever, and can copy each trade as it happens.",hereNote:"They see that money went into AnomaPay. The trades after that do not carry this address.",sameNote:"Had this been done inside AnomaPay, they would see that money went in. The trades after that would not carry this address.",copy:'Copying is automatic by now. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode’s public guide</a> builds a BNB Chain bot that repeats the purchases of any wallet you point it at.'},hide:{head:"How well hidden?<br>The bot tells you.",sub:"Trade a minute after putting money in, and a stranger can guess that it was you. So you wait once after each deposit, until enough other users have been active.",put:"You put in 100 USDT and trade",later:"later",amounts:["10 USDT","All of it"],waits:["1 minute","10 minutes","1 hour","6 hours","1 day","3 days","1 week"],wait:"How long you wait",amount:"How much you trade",ask:"Could a stranger tell that it was you?",meter:"How well hidden",dots:(e,t)=>e?e===1?"The lime one is you. The other one is a deposit or payment by another user.":`The lime one is you. The others are deposits, payments and trades by other users.${t>1?` Each dot stands for ${t} of them.`:""}`:"Hardly anybody else uses AnomaPay in that time.",find:"Which one is you?",counted:(e,t)=>`Counted on BNB Chain just now: ${e} hidden records from the last 24 hours, ${t} from the last 7 days. On average, one deposit, payment or trade leaves about two.`,older:(e,t)=>`Counted on BNB Chain on December 22, 2026: ${e} hidden records from 24 hours, ${t} from 7 days. On average, one deposit, payment or trade leaves about two.`,rule:"This is the same rule the bot uses. It is a rule of thumb and can be wrong: it counts records, not people."},steps:{head:"From Start to your first trade",sub:"Five taps to a first trade with pretend money, Telegram’s own question included. With real money you also write down 24 words and put in USDT.",list:[["Open an account","One tap opens it. Nobody asks for a name or an email. The key that moves money is made on your phone and stays there. Four digits from the chat connect it with the bot."],["Put in a little USDT","Send it to your own deposit address. The bot tells you when it is there, and one tap moves it in. The first time you also need a little BNB."],["Order in the chat, approve in the app","Type “buy $10 PEPE”. The app shows what it costs and what others will see. Money moves only when you press “Approve”."],["Check what others see","About a minute later the trade is done. One switch shows your account the way others see it."]],alt:["The first screen of the app, with the button that opens an account","The deposit address as a QR code and as text, with the button that copies it","The approval screen: what others will see, the fee, and the button that moves the money","The account as others see it, covered with black glass. Behind it, in red, looks out what an ordinary bot would show: the address"]},who:{head:"The bot can look.<br>Only your phone can pay.",sub:"The bot’s server keeps view-only keys, so it can see your balance and warn you in time. The key that moves money is created on your phone and never leaves it.",cols:["What you have","What you trade","Who you are","Can spend it"],sees:"What each one sees",rows:[["You","Everything.","All of it","All of it","Only you know","Yes, by approving"],["The bot’s server","What you have and trade, and your Telegram account.","Sees it, to warn you in time","Sees it","Your Telegram account","No"],["Telegram","What the chat says, and your account.","Only what the chat says","Only what the chat says","Your Telegram account","Not from its servers"],["AnomaPay’s servers","Each trade with its amounts, your deposit address and your IP address. No name.","Can add it up from your trades","See it, to hide who did it","No name, but your deposit address and IP address","No"],["Public servers the app asks","Your IP address, and one of them your deposit address, too. Not which trades are yours.","Only what waits at your deposit address","The trade, not whose it is","Your IP address, and one of them your deposit address","No"],["Everyone else","The trades, not whose they are.","#","The trade, not whose it is","#","No"]],keeps:"<b>What the bot’s server writes down.</b> Your Telegram ID, your language and your time zone. If you let it watch your account, also the addresses and view-only keys, your trades, limits, alerts and scheduled buys. It writes down no names and no messages, and gathers no statistics about you. Send <code>/forget</code> to the bot, and it deletes all of this at once.",prove:"Do not take our word for it",proveSub:'On every change to the code, a test opens an account the way a phone does, takes everything the bot’s server has and tries to pay with it. It cannot. What an intruder could still do is described <a href="#limits">further down</a>.',proof:{test:"The test",runs:"Every run of it"},cases:{head:"What happens to bots that can pay",list:[["$3 million",'drained from 11 users of <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a>, September 2024'],["$953,000",'drained from 48 wallets of <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> users, October 2026']],end:"If a bot can send your money, so can whoever breaks into it. Both promised to pay it back."}},first:{head:"It speaks first.<br>You decide.",sub:"Nobody can watch a hidden balance from outside, so apps that keep an eye on a wallet are blind here. This bot has a key that only looks. It warns you, and waits for your answer.",fall:(e,t)=>`Make ${e} fall ${t}% in the chat`,chat:"Back to the chat",note:"Three of its real messages on a locked phone, with example numbers. Anything about your own coins arrives covered. Tap to see it.",now:"Now",yesterday:e=>`Yesterday, ${e}`,shelf:e=>`${e} things to trade`,shelfSub:"All paid in USDT, all inside AnomaPay. Tap one to try it in the chat.",all:e=>`Show all ${e}`,memes:"Memecoins",stocks:"Stock tokens",coins:"Coins and gold"},limits:{head:"What it cannot hide",list:[["The trade itself","What was swapped, how much and when is in the public record. Only your address is missing."],["Money going in and out","Your deposit address and the address you send to are ordinary ones. Everyone can see them, and the amounts."],["A small crowd","AnomaPay on BNB Chain is young. # The smaller the crowd, the easier a guess. So the bot counts it for you, and everybody who trades here makes it larger."],["A large sum","Everyone can see how much AnomaPay holds in total. Whoever trades a large part of it is easy to find, however long they wait."],["A coin hardly anybody has there","Right now that is most of what can be traded. Buy such a coin and sell it again, and everyone can tell that buyer and seller are the same person. Not who it is."],["AnomaPay’s own servers","They do the work that hides you. So they see each trade with its amounts, and can add up what you have. They get no name, and no key that moves money."],["The bot’s server","Someone who breaks in could read your balance, but not pay. They could also write to you as the bot, or show you a tampered app when you open it from the chat, and that one could take your money. The app on this page does not come from this server."],["Telegram","It could read your orders and the bot’s answers. Where its app opens ours, your key is kept there as well, so you trust it the way you trust the phone. The app works without Telegram, too. Only the messages are gone then."]],few:e=>`In the last 7 days other users made about ${e} deposits, payments and trades there.`,fewThen:e=>`In the 7 days up to December 22, 2026, other users made about ${e} deposits, payments and trades there.`},ask:{head:"Questions",bot:"Ask the bot in the chat",say:"questions",else:"Ask something else on GitHub",list:[["AnomaPay has an app of its own. What does this bot add?",'You can trade privately in their app, too. Here you also learn whether it worked: before you approve, the bot says how easily a stranger could tell that this trade is yours, and what would hide it better. It watches prices and your hidden balance, and speaks first. An order is one line of chat. Anoma describes its own Telegram bot as <a href="https://anoma.net/blog/anomapay-v1-is-live" rel="noopener" target="_blank">a way to pay your Telegram contacts and to manage what you have</a>.'],["Why should a bot’s server see my balance?","It has to, to warn you by itself. It gets a view-only key and no key that moves money. If you would rather not have that, use the app alone, in a browser: the warning before each trade is worked out on your phone, and neither Telegram nor the bot’s server learns anything. Or run the bot yourself. If you write /forget to it, it deletes what it knows about you."],["What is AnomaPay?",'<a href="https://anomapay.app/" rel="noopener" target="_blank">A private payment system</a> by Anoma. You put money in from an ordinary address. What you do inside is written to the public record without saying who did it.'],["Did Anoma or Binance make this?","No. AnomaEASY is an independent, open-source project. It uses AnomaPay’s public servers and Anoma’s open-source toolkit."],["What does it cost?","The bot takes nothing. AnomaPay charges a fee for carrying out a trade. It was about 0.03 USDT when we traded for real. The price can also be a little worse than the market’s. The app shows both before you approve."],["How long does a trade take?",'About a minute. That is how long our deposit and our trade with real money took until they were on the chain. Anoma names <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">13 seconds for a typical transaction</a>. The time goes into hiding who did it, so this is not for racing others to a coin. You can close the app, and the bot tells you when it is done.'],["Are the stock tokens real shares?",'Not the share itself: what you hold is a token. <a href="https://anoma.net/blog/introducing-tokenized-stocks-on-anomapay" rel="noopener" target="_blank">Anoma says</a> that each is backed by one real share, kept by a custodian.'],["What if I lose my phone?","Your 24 words bring everything back on a new one. Without the words nobody can do that: not the bot, and not us."],["What if the bot disappears?","Your money is in AnomaPay, not with the bot. Your 24 words open the same account in any browser, without the bot. Without them it would be out of reach, because only a page at the bot’s own address can get at the key on your phone. So the app shows you where to send money only after you have written them down."],["Does Telegram allow this?",'Yes, for an ordinary bot. <a href="https://core.telegram.org/bots/blockchain-guidelines" rel="noopener" target="_blank">Its rules</a> allow crypto on screens that open inside Telegram, the Mini Apps, only on another blockchain, TON. Bots without such screens are free of that. So the buttons of this bot open your phone’s browser.'],["What if AnomaPay stops?",'Then nobody can trade or take money out until it runs again, here or in any other app. In November 2026 AnomaPay <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">froze accounts for a time</a>, to protect the money in them while a fault was being repaired. Put in only what you can wait for.'],["Where does it work?","Wherever AnomaPay serves. It does not serve the United States, for example. Practice works everywhere."],["Should I use a lot of money?","No. This is new and nobody has audited it. With real money we have made one deposit and one trade in the app so far, both very small. Selling and sending money out were only tried against stand-ins for AnomaPay. So start with very little."]]},end:{head:"Let them look.",sub:"The trade is there for everyone. Who made it is not.",unofficial:"Unofficial and open source, not made by Anoma, AnomaPay, Binance or Telegram. It takes no fee itself; AnomaPay does. For adults (18+) and personal use.",entry:"An entry to the BNB Chain Privacy Hackathon, AnomaPay track.",licence:"MIT licence",others:"Open-source licences"}},Ed={title:"AnomaEASY: 거래는 보여도, 누군지는 안 보입니다",about:"거래한 사람을 가려 주는 결제 시스템 AnomaPay 안에서 거래하는 BNB Chain 텔레그램 봇입니다. 공개 기록에는 무엇을 얼마나 언제 거래했는지가 남고, 누가 했는지는 남지 않습니다. 이 페이지에서 가짜 돈으로 진짜 봇을 써 보세요.",otherLang:"English",menu:"메뉴",nav:{seen:"남이 보는 것",hidden:"얼마나 잘 숨었나",limits:"숨겨 주지 못하는 것"},source:"소스 코드",wallet:{have:"이 브라우저에 내 계좌가 있습니다.",open:"계좌 열기"},paper:{here:"이 거래",ordinary:"보통 봇이었다면",asOrdinary:"보통 봇이었다면",cap:"BNB Chain 공개 기록",anyone:"누구나 봄",time:"시각",paid:"낸 것",got:"받은 것",trader:"거래한 사람",hidden:"가려짐",covered:"가려짐. 누르면 보입니다."},eyes:{view:"보기",mine:"내가 보는 것",others:"남이 보는 것"},key:{mine:"돈은 나만 씁니다",naked:"보통 봇은 다 보입니다",glass:"얼마나 숨었는지 말해 줍니다"},film:{name:"AnomaEASY 소개 영상",close:"닫기",subtitles:{en:"영어",ko:"한국어"}},hero:{one:"거래는 보여도,",two:["","누군지","는 안 보입니다."],sub:(e,t,o)=>`<b>BNB Chain의 밈코인 ${e}가지, 주식 토큰 ${t}가지, 코인 ${o}가지를 사고파는 텔레그램 봇입니다.</b> 지갑 주소는 <a href="https://anomapay.app/" rel="noopener" target="_blank">AnomaPay</a>가 거래에서 지워 줍니다. 그래도 들킬 거래라면, 승인하기 전에 봇이 말해 줍니다.`,telegram:"텔레그램에서 열기",app:"앱 열기",film:"영상",length:"2분 19초",bar:{telegram:'<span class="more">텔레그램에서 </span>열기',app:"앱 열기",back:"써 보기"},soon:"텔레그램 봇은 아직 열지 않았습니다.<br>이 페이지 채팅창에서 진짜 봇 코드가 돌고 있습니다.",out:"같은 거래입니다. <span>내 주소만 없습니다.</span>",outYours:"방금 거래하셨습니다. 진짜 돈이었다면 공개 기록에 이렇게 남습니다",found:"남이 무엇을 알아내는지 보기",example:"예시",now:"방금",own:"공개 기록에 남지 않습니다",shut:"남에게는 안 보입니다. 누르면 돌아옵니다.",real:"진짜 봇 코드가 이 페이지 안에서 돌고 있습니다."},chat:{label:"봇 써 보기",prices:{none:"가짜 돈",live:"진짜 가격, 가짜 돈",made:"예시 가격, 가짜 돈"},madeUp:"지금 가격을 받아 오지 못해서, 이 페이지는 예시 가격을 씁니다.",again:"처음부터",placeholder:"봇에게 보내기",send:"보내기",typing:"봇이 쓰는 중",failed:"여기서 문제가 생겼습니다. 다시 한번 해 주세요.",first:["페페 10달러 사","내 돈 가져갈 수 있어?","테슬라 25달러 사","비앤비 5% 오르면 알려줘"],guide:{order:"써 보세요. “페페 10달러 사”를 누르세요",week:"봇이 말립니다. “일주일 뒤로 건너뛰기”를 누르세요",approve:"이제 “승인”을 누르세요",need:"먼저 사야 떨어뜨려 볼 수 있습니다. “승인”을 누르세요",sell:"“전부 판매”를 누르고, 봇이 무엇을 알아내는지 읽어 보세요",read:"승인하기 전에 눈 표시가 있는 줄을 읽어 보세요",others:"끝났습니다. 맨 위 “남이 보는 것”을 누르세요",fall:"이제 가격을 떨어뜨려 보세요. 봇이 먼저 말을 겁니다",look:"남이 이 거래에서 무엇을 알아내는지 보세요"},traded:["남이 보는 것","잔고"],fallen:["남이 보는 것","매일 9시 비앤비 5달러 사줘","한도"],fall:(e,t)=>`${e} ${t}% 떨어뜨려 보기`,fell:(e,t)=>`${e} 가격을 ${t}% 떨어뜨렸습니다. 이 페이지에서만 그렇습니다`},look:{head:"이제 내 주소를 찾아보세요",sub:"BNB Chain에서는 누구나 아무 주소나 찾아볼 수 있습니다. 로그인도 허락도 필요 없고, 누가 봤는지 나는 알 수 없습니다. 내 주소로 해 보세요.",label:"내 지갑 주소",placeholder:"내 지갑 주소, 0x…",go:"찾아보기",told:"누르면 공개 서버(Alchemy, 답이 없으면 다른 곳)가 이 주소와 내 IP 주소를 받습니다. 다른 사이트도 마찬가지입니다. 이 페이지는 아무것도 저장하지 않습니다.",odd:{words:"지갑의 비밀 단어처럼 보입니다. 어떤 웹사이트에도 붙여 넣지 마세요. 아무 데도 보내지 않았고, 칸은 비웠습니다.",key:"지갑의 비밀 열쇠나 거래 번호와 길이가 같습니다. 열쇠는 어떤 웹사이트에도 붙여 넣지 마세요. 아무 데도 보내지 않았고, 칸은 비웠습니다. 주소는 더 짧습니다. 0x 뒤에 40자입니다.",nothing:"주소를 먼저 붙여 넣어 주세요. 0x 뒤에 40자입니다.",length:e=>`주소는 0x 뒤에 40자입니다. 지금은 ${e}자입니다.`,name:"이 페이지는 이름으로 찾지 못합니다. 주소를 그대로 붙여 넣어 주세요. 0x 뒤에 40자입니다.",anomapay:"AnomaPay 주소입니다. 공개 기록 어디에도 적히지 않으므로 찾을 것이 없습니다.",else:"BNB Chain 주소가 아닙니다. 주소는 0x 뒤에 40자입니다."},example:{title:"예시입니다",text:e=>`지어낸 거래입니다. ${e} 그 거래가 여기에 나옵니다.`,link:"채팅창에서 페페를 10달러어치 사면"},own:{title:"방금 하신 연습 거래",text:"위 채팅창에서 하신 거래입니다. 진짜 돈이었다면 남이 이렇게 찾아냅니다."},found:{facts:(e,t,o)=>[e&&`${e}부터 쓰였습니다.`,t?`직접 남긴 기록은 ${t.toLocaleString("en-US")}건입니다.`:!o&&"여기서 나간 돈은 없습니다."].filter(Boolean).join(" "),reading:"지난 거래를 읽고 있습니다…",present:"지난 거래는 지금 읽을 수 없습니다. 그래서 오늘 가진 것만 나옵니다.",program:"프로그램(스마트 컨트랙트)의 주소입니다. 그래서 지금 가진 것만 나옵니다.",source:e=>`방금 BNB Chain에서 읽었습니다. ${e}`,link:"BscScan에서 전부 보기"},never:{title:"아직 아무것도 없습니다",text:e=>`${e} 주소는 BNB Chain에서 아무것도 보낸 적이 없고, AnomaPay에 있는 코인도 들어 있지 않습니다. 아래는 다시 예시입니다.`},silent:{title:"지금은 답이 없습니다",text:e=>`공개 서버가 지금 답하지 않습니다. 그래도 이 주소는 누구나 볼 수 있습니다(${e}). 아래는 다시 예시입니다.`,link:"BscScan에서 보기"},pot:{link:"넣을 주소가 없으면 AnomaPay의 주소를 찾아보세요",title:"AnomaPay의 주소",text:(e,t)=>`BNB Chain에서 AnomaPay를 쓰는 모든 사람의 돈이 ${e} 주소에 있습니다. 방금 읽은 내용입니다. ${t}`,flow:["들어오고 나간 돈","한 건 한 건 전부"],whose:["지금 누구 돈이 얼마인지","어느 거래를 누가 했는지"],openNote:"방금 하신 것처럼 누구나 찾아볼 수 있습니다.",note:"내가 넣은 돈도 여기에 다른 돈과 함께 있습니다. 그중 어느 만큼이 누구 것인지는 공개 기록에 적혀 있지 않습니다."},anyone:"누구나 여기서 찾아내는 것",nowhere:"여기에 적혀 있지 않은 것",ordinary:"보통 거래 봇을 썼다면",here:"AnomaEASY를 썼다면",in:"들어온 돈",trades:"거래",did:"거래와 송금",holds:"지금 가진 것",result:"손익",worth:"모두 합쳐",into:e=>e?`AnomaPay에 ${e} 넣음`:"AnomaPay에 넣음",gone:e=>`${e} 보냄`,atLeast:e=>`${e} 이상`,more:e=>`외 ${e}가지`,andMore:e=>` 외 ${e}가지`,looking:"찾는 중…",none:"찾은 것 없음",noneOf:e=>`최근 기록 ${e}건에는 없음`,glance:"찾아본 곳에는 없음",ordinaryNote:"이 주소를 찾은 사람은 전부를 계속 볼 수 있고, 거래할 때마다 따라 할 수 있습니다.",hereNote:"AnomaPay에 돈이 들어간 것까지는 보입니다. 그다음 거래에는 이 주소가 남지 않습니다.",sameNote:"같은 일을 AnomaPay 안에서 했다면, 돈이 들어간 것까지만 보입니다. 그다음 거래에는 이 주소가 남지 않습니다.",copy:'따라 사는 일은 이미 자동입니다. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode의 공개 안내서</a>대로 하면, 정해 둔 지갑이 사는 것을 그대로 따라 사는 BNB Chain 봇이 만들어집니다.'},hide:{head:"얼마나 잘 숨었는지도<br>봇이 말해 줍니다",sub:"돈을 넣고 1분 뒤에 거래하면 내가 했다는 것을 남이 짐작할 수 있습니다. 그래서 입금할 때마다 한 번, 다른 이용자들의 거래가 충분히 많아질 때까지 기다립니다.",put:"100 USDT를 넣고, 거래는",later:"뒤에",amounts:["10 USDT","전부"],waits:["1분","10분","1시간","6시간","하루","3일","일주일"],wait:"기다리는 시간",amount:"거래하는 금액",ask:"누가 했는지 남이 알 수 있을까요?",meter:"얼마나 잘 숨었나",dots:(e,t)=>e?e===1?"연두색이 나입니다. 다른 하나는 다른 이용자의 입금이나 송금입니다.":`연두색이 나입니다. 나머지는 다른 이용자들의 입금, 송금, 거래입니다.${t>1?` 점 하나가 ${t}건입니다.`:""}`:"그사이 AnomaPay를 쓰는 다른 이용자가 거의 없습니다.",find:"어느 것이 나일까요?",counted:(e,t)=>`방금 BNB Chain에서 센 숫자입니다. 숨은 기록이 최근 24시간에 ${e}개, 최근 7일에 ${t}개 생겼습니다. 입금, 송금, 거래 한 건에 평균 두 개쯤 생깁니다.`,older:(e,t)=>`2026년 12월 22일에 BNB Chain에서 센 숫자입니다. 숨은 기록이 24시간에 ${e}개, 7일에 ${t}개 생겼습니다. 입금, 송금, 거래 한 건에 평균 두 개쯤 생깁니다.`,rule:"봇도 같은 규칙을 씁니다. 사람 수가 아니라 기록 수를 센 어림짐작이라 틀릴 수 있습니다."},steps:{head:"시작부터 첫 거래까지",sub:"가짜 돈이면 다섯 번 눌러 첫 거래를 합니다. 텔레그램이 화면을 열지 묻는 것까지 센 수입니다. 진짜 돈이면 24개 단어를 적어 두고 USDT를 넣는 일이 더 있습니다.",list:[["계좌를 엽니다","한 번 누르면 생깁니다. 이름도 이메일도 묻지 않습니다. 돈을 움직이는 열쇠는 내 폰에서 만들어지고 거기에만 있습니다. 채팅에 온 숫자 4개를 입력하면 봇과 이어집니다."],["USDT를 조금 넣습니다","내 입금 주소로 보냅니다. 도착하면 봇이 알려 주고, 한 번 누르면 비공개 계좌로 옮겨집니다. 처음 한 번은 BNB도 조금 필요합니다."],["채팅에서 주문하고 앱에서 승인합니다","“페페 10달러 사”라고 보냅니다. 드는 돈과 남에게 보일 것이 앱에 나옵니다. 돈은 “승인”을 눌러야 움직입니다."],["남이 보는 것을 확인합니다","1분쯤 뒤 거래가 끝납니다. 스위치를 누르면 내 계좌가 남에게 보이는 모습 그대로 나옵니다."]],alt:["계좌 만들기 버튼이 있는 앱의 첫 화면","QR 코드와 글자로 나온 입금 주소. 그 아래에 복사 버튼","승인 화면. 남에게 보일 것, 수수료, 돈을 움직이는 버튼","검은 유리로 가려진, 남에게 보이는 내 계좌. 그 뒤로 보통 봇이었다면 보였을 주소가 빨갛게 나와 있음"]},who:{head:"봇은 볼 수만 있습니다.<br>돈은 내 폰만 움직입니다.",sub:"봇 서버에는 보기 전용 열쇠가 있습니다. 그래서 잔고를 보고 제때 알려 줄 수 있습니다. 돈을 움직이는 열쇠는 내 폰에서 만들어지고 밖으로 나가지 않습니다.",cols:["가진 것","거래 내용","내가 누구인지","돈을 쓸 수 있나"],sees:"무엇을 보나",rows:[["나","전부 봅니다.","전부","전부","나만 압니다","예, 승인하면"],["봇 서버","잔고와 거래, 내 텔레그램 계정을 봅니다.","제때 알리려고 봅니다","봅니다","내 텔레그램 계정","아니요"],["텔레그램","채팅에 나온 것과 내 계정을 봅니다.","채팅에 나온 만큼만","채팅에 나온 만큼만","내 텔레그램 계정","서버에서는 못 씁니다"],["AnomaPay 서버","거래와 금액, 입금 주소, IP 주소를 봅니다. 이름은 모릅니다.","거래를 더하면 알 수 있습니다","누가 했는지 가리느라 봅니다","이름은 모르고, 입금 주소와 IP 주소는 압니다","아니요"],["앱이 물어보는 공개 서버","IP 주소를 보고, 그중 한 곳은 입금 주소도 봅니다. 어느 거래가 내 것인지는 모릅니다.","입금 주소에 와 있는 돈만","거래만, 누구 것인지는 모름","IP 주소, 그중 한 곳은 입금 주소도","아니요"],["그 밖의 모두","거래만 봅니다. 누가 했는지는 모릅니다.","#","거래만, 누구 것인지는 모름","#","아니요"]],keeps:"<b>봇 서버가 적어 두는 것.</b> 텔레그램 ID, 언어, 시간대입니다. 계좌를 지켜보게 했다면 그 계좌의 주소와 보기 전용 열쇠, 거래, 한도, 알림, 예약 구매도 적어 둡니다. 이름과 메시지는 적지 않고, 이용 통계도 모으지 않습니다. 봇에게 <code>/forget</code>을 보내면 이 모두를 바로 지웁니다.",prove:"말로만 믿지 마세요",proveSub:'코드를 바꿀 때마다 시험이 하나 돕니다. 폰이 하는 그대로 계좌를 열고, 봇 서버에 있는 것을 전부 꺼내 그것으로 돈을 보내 봅니다. 보낼 수 없습니다. 그래도 침입한 사람이 할 수 있는 일은 <a href="#limits">아래</a>에 적었습니다.',proof:{test:"시험 코드",runs:"지금까지의 실행 기록"},cases:{head:"돈을 보낼 수 있는 봇에 생긴 일",list:[["300만 달러",'2024년 9월, <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a> 이용자 11명에게서 빠져나감'],["95만 3천 달러",'2026년 10월, <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> 이용자의 지갑 48개에서 빠져나감']],end:"봇이 내 돈을 보낼 수 있으면, 그 봇을 해킹한 사람도 보낼 수 있습니다. 두 곳 모두 돌려주겠다고 했습니다."}},first:{head:"봇이 먼저 말하고,<br>결정은 내가 합니다",sub:"비공개 계좌는 밖에서 볼 수 없습니다. 그래서 지갑을 지켜보다 알려 주는 앱도 여기서는 소용이 없습니다. 이 봇은 보기 전용 열쇠로 지켜보다가 알려 주고, 대답을 기다립니다.",fall:(e,t)=>`채팅창에서 ${e} ${t}% 떨어뜨려 보기`,chat:"채팅창으로 돌아가기",note:"봇이 실제로 보내는 메시지 세 개를 잠긴 폰에 띄운 모습입니다. 숫자는 예시입니다. 내 코인에 대한 내용은 가려져서 오고, 누르면 보입니다.",now:"지금",yesterday:e=>`어제 ${e}`,shelf:e=>`거래할 수 있는 것 ${e}가지`,shelfSub:"모두 AnomaPay 안에서 USDT로 사고팝니다. 누르면 채팅창에서 바로 해 볼 수 있습니다.",all:e=>`${e}가지 전부 보기`,memes:"밈코인",stocks:"주식 토큰",coins:"코인과 금"},limits:{head:"숨겨 주지 못하는 것",list:[["거래 자체","무엇을 얼마나 언제 바꿨는지는 공개 기록에 남습니다. 빠지는 것은 내 주소뿐입니다."],["들어오고 나가는 돈","입금 주소와 돈을 보내는 주소는 보통 주소입니다. 주소도 금액도 누구나 볼 수 있습니다."],["아직 적은 사람 수","BNB Chain의 AnomaPay는 나온 지 얼마 안 됐습니다. # 적을수록 짐작하기 쉽습니다. 그래서 봇이 대신 세어 줍니다. 여기서 거래하는 사람이 늘수록 모두가 더 잘 숨습니다."],["큰 금액","AnomaPay에 모두 얼마가 들어 있는지는 누구나 볼 수 있습니다. 그 가운데 큰 몫을 거래하면, 아무리 기다려도 눈에 띕니다."],["남들이 거의 갖지 않은 코인","지금은 거래할 수 있는 것의 대부분이 그렇습니다. 그런 코인을 샀다가 팔면, 산 사람과 판 사람이 같다는 것은 누구나 압니다. 그 사람이 누구인지는 모릅니다."],["AnomaPay 서버","나를 가려 주는 일을 하는 곳입니다. 그래서 거래를 금액까지 하나하나 보고, 가진 돈도 더해 볼 수 있습니다. 이름도, 돈을 움직이는 열쇠도 받지 않습니다."],["봇 서버","누가 침입하면 잔고를 읽을 수는 있어도 돈을 보낼 수는 없습니다. 하지만 봇 이름으로 메시지를 보내거나, 채팅에서 앱을 열 때 조작된 앱을 보여 줄 수 있습니다. 그 앱은 돈을 가져갈 수 있습니다. 이 페이지에서 여는 앱은 이 서버에서 오지 않습니다."],["텔레그램","내 주문과 봇의 대답을 볼 수 있습니다. 텔레그램 앱이 이 앱을 열면 내 열쇠도 거기에 보관되니, 폰을 믿는 만큼 텔레그램 앱도 믿는 셈입니다. 앱은 텔레그램 없이도 됩니다. 먼저 말을 거는 봇만 없습니다."]],few:e=>`최근 7일 동안 다른 이용자들의 입금, 송금, 거래는 ${e}건쯤이었습니다.`,fewThen:e=>`2026년 12월 22일까지 7일 동안 다른 이용자들의 입금, 송금, 거래는 ${e}건쯤이었습니다.`},ask:{head:"자주 묻는 것",bot:"채팅에서 봇에게 물어보기",say:"질문",else:"다른 질문은 GitHub에 남겨 주세요",list:[["AnomaPay에도 앱이 있는데, 이 봇은 무엇이 다른가요?",'거래한 사람을 가리는 것은 AnomaPay 앱에서도 됩니다. 이 봇은 정말로 가려졌는지까지 말해 줍니다. 승인하기 전에, 누가 했는지 남이 얼마나 쉽게 알 수 있는지와 어떻게 하면 더 잘 숨는지 알려 줍니다. 가격과 비공개 계좌의 잔고를 지켜보다가 먼저 말을 겁니다. 주문은 채팅 한 줄이면 됩니다. Anoma는 직접 만든 텔레그램 봇을 <a href="https://anoma.net/blog/anomapay-v1-is-live" rel="noopener" target="_blank">텔레그램 연락처와 돈을 주고받고 자산을 관리하는 봇</a>으로 소개합니다.'],["봇 서버가 왜 내 잔고를 보나요?","먼저 알려 주려면 볼 수밖에 없습니다. 봇 서버는 보기 전용 열쇠만 받고, 돈을 움직이는 열쇠는 받지 않습니다. 그것도 싫으면 브라우저에서 앱만 쓰세요. 거래하기 전의 경고는 폰이 스스로 계산하고, 텔레그램도 봇 서버도 아무것도 모릅니다. 봇을 직접 돌릴 수도 있습니다. 봇에게 /forget을 보내면 나에 대해 아는 것을 모두 지웁니다."],["AnomaPay가 무엇인가요?",'Anoma가 만든, <a href="https://anomapay.app/" rel="noopener" target="_blank">거래한 사람을 가려 주는 결제 시스템</a>입니다. 보통 주소에서 돈을 넣습니다. 그 안에서 한 일은 공개 기록에 남지만, 누가 했는지는 적히지 않습니다.'],["Anoma나 Binance가 만든 것인가요?","아닙니다. AnomaEASY는 비공식 오픈소스 프로젝트입니다. AnomaPay의 공개 서버와 Anoma의 오픈소스 도구를 씁니다."],["비용은 얼마인가요?","봇은 아무것도 받지 않습니다. 거래를 처리하는 수수료를 AnomaPay가 받습니다. 진짜 돈으로 거래해 봤을 때 0.03 USDT쯤이었습니다. 가격이 시장보다 조금 나쁠 수도 있습니다. 둘 다 승인하기 전에 앱에 나옵니다."],["거래는 얼마나 걸리나요?",'1분쯤 걸립니다. 진짜 돈으로 입금하고 거래했을 때 체인에 올라가기까지 그만큼 걸렸습니다. Anoma는 <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">보통 13초</a>라고 소개합니다. 누가 했는지 가리는 데 드는 시간입니다. 그래서 남보다 먼저 사는 용도로는 맞지 않습니다. 앱을 닫아도 되고, 끝나면 봇이 알려 줍니다.'],["주식 토큰은 진짜 주식인가요?",'주식 그 자체는 아니고, 갖게 되는 것은 토큰입니다. <a href="https://anoma.net/blog/introducing-tokenized-stocks-on-anomapay" rel="noopener" target="_blank">Anoma의 설명</a>으로는 토큰마다 진짜 주식 한 주를 수탁 기관이 보관합니다.'],["폰을 잃어버리면요?","24개 단어가 있으면 새 폰에서 전부 되찾습니다. 단어가 없으면 봇도, 만든 사람도 되찾아 줄 수 없습니다."],["봇이 사라지면요?","돈은 봇이 아니라 AnomaPay 안에 있습니다. 24개 단어가 있으면 봇 없이도 아무 브라우저에서나 같은 계좌를 엽니다. 단어가 없으면 돈을 꺼낼 수 없습니다. 폰에 있는 열쇠는 봇의 주소에서 연 화면만 꺼낼 수 있기 때문입니다. 그래서 앱은 단어를 적어 둔 다음에야 입금 주소를 보여 줍니다."],["텔레그램이 이런 봇을 허용하나요?",'보통 봇이라면 허용합니다. <a href="https://core.telegram.org/bots/blockchain-guidelines" rel="noopener" target="_blank">텔레그램 규칙</a>은 텔레그램 안에서 열리는 화면(미니앱)에서만 코인을 TON 체인으로 제한합니다. 그런 화면이 없는 봇은 여기에 걸리지 않습니다. 그래서 이 봇의 버튼은 폰의 브라우저를 엽니다.'],["AnomaPay가 멈추면요?",'다시 돌 때까지는 이 앱에서도 다른 앱에서도 거래하거나 돈을 뺄 수 없습니다. 2026년 11월에는 고장을 고치는 동안 돈을 지키려고 <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">한동안 계좌를 멈춘 일</a>이 있었습니다. 기다릴 수 있는 돈만 넣으세요.'],["어디서 쓸 수 있나요?","AnomaPay가 서비스하는 곳에서 됩니다. 예를 들어 미국에서는 안 됩니다. 연습은 어디서나 됩니다."],["큰돈을 넣어도 되나요?","아니요. 새로 만든 것이고 보안 감사를 받지 않았습니다. 진짜 돈으로는 지금까지 앱에서 한 번 입금하고 한 번 거래해 봤고, 둘 다 아주 적은 돈이었습니다. 판매와 송금은 AnomaPay를 흉내 낸 서버로만 해 봤습니다. 그러니 아주 적은 돈으로 시작하세요."]]},end:{head:"볼 테면 보라고 하세요.",sub:"거래는 누구에게나 보입니다. 누군지는 안 보입니다.",unofficial:"비공식 오픈소스입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 봇이 받는 수수료는 없고, AnomaPay 수수료는 따로 있습니다. 만 18세 이상이 개인 용도로만 쓸 수 있습니다.",entry:"BNB Chain Privacy Hackathon, AnomaPay 트랙 출품작입니다.",licence:"MIT 라이선스",others:"오픈소스 라이선스"}},ue={en:Bd,ko:Ed},_t=(e,t)=>{const o=rt(e.symbol,t);return mt(e.symbol)?`${o.name} (${o.short})`:`${e.symbol===ae?Ke(e.amount):Ze(e.amount)} ${Te(o)}`},lo=(e,t)=>{const o=n=>n.length>18?n:n.replaceAll(" "," ");return e.slice(0,3).map(n=>o(_t(n,t))).join(" + ")+(e.length>3?ue[t].look.andMore(e.length-3):"")},Ya=(e,t)=>{const o=e.split(" ");return`${[...o.slice(0,-1),""].join(" ")}<span class="whole">${o.at(-1)}${Ee(t,15,2.6)}</span>`},Ha=e=>`<span class="whole">${eo(e)}</span>`,En=(e,t)=>`<a href="${bi(e)}" rel="noopener noreferrer" target="_blank">${Ya(t,"out")}</a>`;function Zt(e){const t=ue[e].look,o=`0.0621 ${Te(rt("TSLAB",e))}`;return{title:t.example.title,text:t.example.text(`<button type="button" class="linky" id="tryit">${Ya(t.example.link,"up")}</button>`),heads:[t.ordinary,t.here],rows:[{label:t.holds,lines:[ho.got,o,"72 USDT"].map(n=>({text:n}))},{label:t.result,lines:[{text:"+4.2%"}],sum:!0},{label:t.in,lines:[{text:"100 USDT"}],left:t.into("100 USDT")},{label:t.trades,lines:[{at:"18:42",text:`${ho.paid} → ${ho.got}`},{at:"09:15",text:`25 USDT → ${o}`}]}],notes:[`<p>${t.ordinaryNote}</p><p class="small">${t.copy}</p>`,`<p>${t.hereNote}</p>`]}}const Nt=4;function Cd(e,t){const o=ue[e].look,n=t.trades.length>Nt?[{text:o.more(t.trades.length-Nt)}]:[];return{...Zt(e),title:o.own.title,text:o.own.text,rows:[{label:o.holds,lines:t.holds.filter(s=>s.amount>0).map(s=>({text:_t(s,e)}))},{label:o.result,lines:[{text:t.change}],sum:!0},{label:o.in,lines:[{text:`${Ke(t.came)} USDT`}],left:o.into(`${Ke(t.came)} USDT`)},{label:o.trades,lines:[...t.trades.slice(0,Nt).map(s=>({at:s.at,text:`${_t(s.paid,e)} → ${_t(s.got,e)}`})),...n]}]}}const Ld=()=>Intl.DateTimeFormat().resolvedOptions().timeZone,Dd=(e,t)=>Date.now()-e<300*864e5?hn(e,Ld(),t):to(t,{year:"numeric",month:"short",day:"numeric"}).format(e);function qa(e,t,o,n){const s=d=>(d.symbol===ae&&Object.keys(t).length?1:t[d.symbol]??0)*d.amount,a=[...e.holds].sort((d,i)=>s(i)-s(d)),r=a.reduce((d,i)=>d+s(i),0),c=a.slice(0,Nt).map(d=>({text:_t(d,n)}));return a.length>Nt&&c.push({text:o.more(a.length-Nt)}),[{label:o.holds,lines:c.length?c:[{text:o.none}]},...r>=.01?[{label:o.worth,lines:[{text:o.atLeast(gt.dollars(r))}],sum:!0}]:[]]}function bs(e,t,o,n,s=!1){const a=ue[e].look,{past:r,sent:c}=o;if(c===0&&!o.holds.length)return _a(e,a.never.title,a.never.text(Ha(t)));const d=r?.since===void 0?void 0:to(e,{year:"numeric",month:"long"}).format(r.since),i=r?a.found.facts(d,c,r.did.length>0):s?a.found.reading:c===void 0?a.found.program:a.found.present,l=(k,E,B)=>k?k.length?k.map(G=>({at:Dd(G.at,e),text:E(G)})):[{text:B}]:[{text:a.looking}];return{title:eo(t),text:`<span class="facts">${i}</span>${a.found.source(En(t,a.found.link))}`,heads:[a.anyone,a.here],rows:[...qa(o,n,a,e),...r||s?[{label:a.in,lines:l(r?.came,k=>lo(k.got,e),r?.glance?a.glance:a.none),left:a.into()},{label:a.did,lines:l(r?.did,k=>k.got.length?`${lo(k.paid,e)} → ${lo(k.got,e)}`:a.gone(lo(k.paid,e)),r?.didOf?a.noneOf(r.didOf):a.none)}]:[]],notes:[`<p>${a.ordinaryNote}</p><p class="small">${a.copy}</p>`,`<p>${a.sameNote}</p>`]}}function Ud(e,t,o,n){const s=ue[e].look;return{title:s.pot.title,text:s.pot.text(Ha(t),En(t,s.found.link)),heads:[s.anyone,s.nowhere],rows:[...qa(o,n,s,e).filter(a=>!a.sum),{label:s.pot.flow[0],lines:[{text:s.pot.flow[1]}]}],instead:s.pot.whose,notes:[`<p>${s.pot.openNote}</p>`,`<p>${s.pot.note}</p>`]}}const _a=(e,t,o)=>({...Zt(e),title:t,text:o}),jd=(e,t)=>_a(e,ue[e].look.silent.title,ue[e].look.silent.text(En(t,ue[e].look.silent.link)));function za(e,t){const o=r=>Oo(ue[e].paper.hidden,r),n=({lines:r,sum:c})=>r.map(d=>`<span class="open${c?" sum":""}">${d.at?`<small>${Z(d.at)}</small> `:""}${Z(d.text)}</span>`).join(""),s=r=>o(Math.min(15,Math.max(4,...r.map(c=>Math.round((c.text.length+(c.at?.length??0)*.8)*.56))))),a=(r,c,d,i)=>`<div class="answer ${r}"><h3>${c}</h3><div class="paper${r==="naked"?" naked":""}">${d.join("")}</div><div class="notes-of">${i}</div></div>`;return Le(a("naked",t.heads[0],t.rows.map(r=>jt(r.label,n(r))),t.notes[0])+a("hidden",t.heads[1],t.instead?.map(r=>jt(r,o(8)))??t.rows.map(r=>jt(r.label,r.left?`<span>${Z(r.left)}</span>`:s(r.lines))),t.notes[1]))}const Ka=e=>Le(`<h3>${e.title}</h3><p>${e.text}</p>`),Wd=e=>{const t=ue[e].look,o=Zt(e);return`
<section class="look night" id="seen">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <form class="find" id="find" role="search" autocomplete="off">
      <label class="field">${Ee("search",26)}<input id="address" type="search" maxlength="600" enterkeyhint="search" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${t.placeholder}" aria-label="${t.label}" aria-describedby="oops told"></label>
      <button class="pill" id="go">${t.go}</button>
    </form>
    <p class="oops" id="oops" aria-live="assertive" aria-atomic="true"></p>
    <div class="under small"><p id="told">${t.told}</p><button type="button" class="linky" id="pot">${t.pot.link}</button></div>
    <div class="whose" id="whose">${Ka(o)}</div>
    <div class="answers" id="answers">${za(e,o)}</div>
  </div>
</section>`},tt=Cs(Es),yt=(e,t)=>rt(e,t,tt.tokens.find(o=>o.symbol===e)),Ga=(e,t)=>`<div class="seg eyes" id="${t}" role="group" aria-label="${ue[e].eyes.view}" data-at="0">${[ue[e].eyes.mine,ue[e].eyes.others].map((o,n)=>`<button type="button" data-at="${n}" aria-pressed="${n===0}">${o}</button>`).join("")}</div>`,Qa=(e,t)=>{const o=ue[e].hero,n=`<a class="pill${t.on?" soft":""}" href="./app/">${o.app}</a>`;return`${t.on?`<a class="pill" href="${Z(t.link)}">${o.telegram}</a>`:""}${n}<a class="pill soft film" href="${fo}AnomaEASY.mp4">${Ee("play",18)}${o.film}<small>${o.length}</small></a>`},fo="./film/",Fd=e=>{const t=ue[e].film,o=n=>`<track kind="captions" srclang="${n}" label="${t.subtitles[n]}" src="${fo}${n}.vtt"${n===e?" default":""}>`;return`<button type="button" class="round" aria-label="${t.close}">${Ee("x",22)}</button><video controls playsinline poster="${fo}poster.webp" src="${fo}AnomaEASY.mp4">${o("en")}${o("ko")}</video>`},Va={time:"18:42:07",...ho},Cn=(e,t)=>{const o=ue[e].paper,n=[[o.time,`${Z(t.time)} <small>${Z(t.note)}</small>`],[o.paid,Z(t.paid)],[o.got,Z(t.got)]],s=(a,r,c)=>({same:Ir(a,o.anyone,n),whose:o.trader,name:r,who:c});return Le(Or([s(o.cap,o.here,Oo(o.hidden)),s(o.asOrdinary,o.ordinary,`<span class="open">${eo(Jr)}</span>`)]))},yn=e=>Cn(e,{...Va,note:ue[e].hero.example}),Rd=(e,t)=>{const o=ue[e];return`
<header class="bar-top" id="bar">
  <a class="name" href="#page">${Sn(32)}<b>AnomaEASY</b></a>
  <nav id="links" popover>${["seen","hidden","limits"].map(n=>`<a href="#${n}">${o.nav[n]}</a>`).join("")}<a href="${ht}">${o.source}</a></nav>
  <button type="button" class="pill soft later" id="back">${o.hero.bar.back}${Ee("up",17,2.6)}</button>
  <a class="pill later" href="${t.on?Z(t.link):"./app/"}"><span>${t.on?o.hero.bar.telegram:o.hero.bar.app}</span></a>
  <button type="button" class="lang" id="lang" lang="${e==="ko"?"en":"ko"}">${o.otherLang}</button>
  <button type="button" class="round" id="menu" popovertarget="links" aria-label="${o.menu}">${Ee("menu",24)}</button>
</header>`},Xa=["meme","stock","coin"],Yd=(e,t)=>{const o=ue[e],[n,s,a]=o.hero.two,r=yt("PEPE",e).emoji;return`
<div class="hero">
  <div class="sides">
  <div class="out">
    <div class="say-it">
      ${Nr(`${o.hero.one}<br>${n}<span class="mine secret">${s}</span>${a}`)}
      <div class="sametrade">${yn(e)}<p class="told"><b>${o.hero.out}</b></p></div>
      <p class="lead">${o.hero.sub(...Xa.map(c=>Bt(tt,c,e).length))}</p>
      <div class="begin"><div class="ways">${Qa(e,t)}</div>${t.on?"":`<p class="small sub note">${o.hero.soon}</p>`}</div>
    </div>
    <div class="slot">
      <p class="told"><b id="outcap">${o.hero.out}</b><small class="small sub" id="outnote"></small></p>
      <div class="slips" id="slips">${yn(e)}</div>
    </div>
  </div>
  <div class="in" id="in">
    <div class="wall" aria-hidden="true">${wo(r)}</div>
    <div class="coins" aria-hidden="true">${["TSLAB","WBNB"].map(c=>wo(yt(c,e).emoji)).join("")}</div>
    <div class="in-top"><p class="own" id="own">${o.hero.own}</p>${Ga(e,"eyes")}</div>
    <section class="chat" id="try" aria-label="${o.chat.label}">
      <div class="chat-top">${Sn(38)}<span><b>AnomaEASY</b><small id="prices">${o.chat.prices.none}</small></span><button type="button" class="round" id="again" aria-label="${o.chat.again}" title="${o.chat.again}">${Ee("again",20)}</button></div>
      <div class="log" id="log" role="log" aria-live="off"><noscript><p class="m bot">The bot in this window needs JavaScript. Everything else on this page can be read without it.</p><p class="m bot" lang="ko">이 채팅창은 자바스크립트를 켜야 움직입니다.</p></noscript></div>
      <p class="guide" id="guide" aria-live="off"></p>
      <div class="chips" id="chips"></div>
      <form id="ask" autocomplete="off"><input id="line" type="text" maxlength="200" enterkeyhint="send" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${o.chat.placeholder}" aria-label="${o.chat.placeholder}"><button aria-label="${o.chat.send}">${Ee("up",20,2.4)}</button></form>
    </section>
    ${t.on?`<p class="small real">${o.hero.real}</p>`:""}
  </div>
  </div>
</div>
<ul class="key">${[["mine","who"],["naked","seen"],["glass","hidden"]].map(([c,d])=>`<li><a class="${c}" href="#${d}">${o.key[c]}${Ee("down",18,2.6)}</a></li>`).join("")}</ul>`},no=[1,10,60,360,1440,4320,10080],Za=100,Ja=[10,Za-Uo],It={total:11659,day:18,week:280,within:[0,0,0,5,18,159,280]},Hd=e=>[...no.map((t,o)=>({at:e-t*6e4,total:It.total-It.within[o]})).reverse(),{at:e,total:It.total}],qd=(e,t)=>{if(!t)return It.within[e];const o=t.at(-1).at;return ca(t,o-no[e]*6e4,o,[])},_d=[["0","#7de2ff"],[".24","#c4fc50"],[".42","#ffb06a"],[".56","#3a3a40"],[".76","#c58bff"],["1","#59c8ff"]].map(([e,t])=>`<stop offset="${e}" stop-color="${t}"/>`).join("");function zd(e,t){const o=Math.ceil(e/t)+1,n=Math.min(19,92/Math.sqrt(o)),s=Math.floor(o*.42),a=d=>{const i=n*Math.sqrt(d+.5)-(o===1?n*.7:0),l=d*2.399963;return`style="transform:translate(${(i*Math.cos(l)).toFixed(1)}px,${(i*Math.sin(l)).toFixed(1)}px)" r="${(n*.6).toFixed(2)}"`},r=[...Array.from({length:o-1},(d,i)=>`<circle ${a(i<s?i:i+1)}/>`),`<circle class="you" ${a(s)}/>`],c=[36,67,98].map(d=>`<circle r="${d}"/>`).join("");return`<svg viewBox="-100 -100 200 200" aria-hidden="true"><linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">${_d}</linearGradient><g class="rings">${c}</g><g class="all" stroke="url(#rim)" stroke-width="${(n*.075).toFixed(2)}">${r.join("")}</g></svg>`}function Ln(e,t,o,n){const s=ue[e].hide,a=n?Pn(n):It,r=qd(t,n),c={kind:"in",at:0,got:{symbol:ae,amount:Za}},d={kind:"trade",at:no[t]*6e4,paid:{symbol:ae,amount:Ja[o]}},i={about:"trade",unsure:[],...ua([c,d],d,()=>r)},l=Co[e].eye,k=te=>te.toLocaleString("en-US"),E=Mn(r??0),B=Math.max(1,Math.ceil(E/900)),G=s.dots(E,B);return{level:i.level,say:Le(`<p class="level" data-level="${i.level}">${l.level[i.level]}</p><p>${l.why(i)}</p>`),dots:Le(G),crowd:zd(E,B),counted:Le((n?s.counted:s.older)(k(a.day),k(a.week))),waited:Le(s.waits[t])}}const wn=(e,t="div")=>[...new Set(e)].map(o=>`<${t}>${o}</${t}>`).join("");function er(e,t){const o=no.flatMap((n,s)=>Ja.map((a,r)=>Ln(e,s,r,t)));return{verdict:wn(o.map(n=>n.say)),dots:wn(o.map(n=>n.dots))}}const fs=(e,t,o)=>`<div class="place"><div id="${e}">${t}</div><div class="room" id="${e}-room" aria-hidden="true">${o}</div></div>`,No=4,Kd=e=>{const t=ue[e].hide,o=Ln(e,No,0),n=er(e);return`
<section class="hide" id="hidden">
  <div class="wrap split">
    <div class="ask-it">
      <h2>${t.head}</h2>
      <p class="lead">${t.sub}</p>
      <div class="panel">
        <label for="wait" class="place"><span>${t.put} <b id="waited">${o.waited}</b> ${t.later}</span><span class="room" aria-hidden="true">${wn(t.waits.map(s=>`${t.put} <b>${s}</b> ${t.later}`),"span")}</span></label>
        <input type="range" id="wait" min="0" max="${no.length-1}" step="1" value="${No}" aria-label="${t.wait}" aria-valuetext="${o.waited}">
        <div class="ends small sub" aria-hidden="true"><span>${t.waits[0]}</span><span>${t.waits.at(-1)}</span></div>
        <div class="line-of"><span class="sub" aria-hidden="true">${t.amount}</span><div class="seg" id="size" role="group" aria-label="${t.amount}" data-at="0">${t.amounts.map((s,a)=>`<button type="button" data-at="${a}" aria-pressed="${a===0}">${s}</button>`).join("")}</div></div>
        <div class="verdict"><p class="sub">${t.ask}</p>${fs("verdict",o.say,n.verdict)}<div class="how-well" aria-hidden="true"><small class="sub">${t.meter}</small><div class="meter" id="meter" data-level="${o.level}"><i></i><i></i><i></i></div></div></div>
      </div>
      <p class="small sub">${t.rule}</p>
    </div>
    <div class="crowd-side">
      ${Ga(e,"crowdeyes")}
      <div class="crowd-dots" id="crowd">${o.crowd}</div>
      <div class="place tells"><p class="which">${t.find}</p><div class="sub">${fs("dots",o.dots,n.dots)}</div></div>
      <p class="small sub num" id="counted">${o.counted}</p>
    </div>
  </div>
</section>`},Gd=["open","deposit","approve","others"],ys={width:340,height:362},Qd=e=>{const t=ue[e].steps,o=(n,s)=>`<picture><source srcset="./shots/${e}-${n}-dark.webp" media="(prefers-color-scheme: dark)"><img src="./shots/${e}-${n}.webp" width="${ys.width}" height="${ys.height}" loading="lazy" decoding="async" alt="${Z(s)}"></picture>`;return`
<section class="steps" id="how">
  <div class="wrap"><div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div></div>
  <ol class="pieces wrap">${t.list.map(([n,s],a)=>`<li><div><h3><i aria-hidden="true">${a+1}</i>${n}</h3><p>${s}</p></div>${o(Gd[a],t.alt[a])}</li>`).join("")}</ol>
</section>`},Vd=e=>{const t=ue[e].who,o=Oo(ue[e].paper.hidden,7),n=r=>r==="#"?o:r,s=(r,c)=>`<a href="${ht}/${r}" rel="noopener" target="_blank">${c}${Ee("out",15,2.6)}</a>`,a=`<div class="cards">
      <div class="proof"><h3>${t.prove}</h3><p>${t.proveSub}</p><p>${s("blob/HEAD/scripts/prove-server.ts",t.proof.test)}${s("actions/workflows/checks.yml",t.proof.runs)}</p></div>
      <div class="cases"><h3>${t.cases.head}</h3><dl>${t.cases.list.map(([r,c])=>`<div><dt>${r}</dt><dd>${c}</dd></div>`).join("")}</dl><p>${t.cases.end}</p></div>
    </div>`;return`
<section class="who" id="who">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    ${a}
    <table><thead><tr><td><small>${t.sees}</small></td>${t.cols.map(r=>`<th scope="col">${r}</th>`).join("")}</tr></thead>
    <tbody>${t.rows.map(([r,c,...d],i)=>`<tr><th scope="row">${r}<small>${c}</small><small class="spend">${t.cols[3]}: <b>${d[3]}</b></small></th>${d.map((l,k)=>`<td>${i===0&&k===3?`<b class="mine">${l}</b>`:n(l)}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <p class="keeps">${t.keeps}</p>
  </div>
</section>`},tr={symbol:"PEPE",pct:fa.stopLossPct+2},or=(e,t)=>{const o=ue[e].first;return Le(t?o.fall(Z(Te(yt(t.symbol,e))),t.pct):o.chat)+Ee("up",18,2.6)},Xd=e=>{const t=ue[e].first,o=Co[e],n=[[t.now,o.stop(yt("PEPE",e),-11.4,10,8.86,10)],[t.yesterday("14:26"),o.alertHit(yt("TSLAB",e),440,440.6,4.6)],[t.yesterday("09:14"),o.planDue(yt("WBNB",e),5,o.when({every:"day",hour:9,minute:0}),871.2)]],s=a=>a.split(/\n\n+/).slice(0,2).join(`
`);return`<div class="phone"><div>
      <p class="clock" aria-hidden="true">${Ee("lock",20,2.4)}<time>03:12</time></p>
      <ul class="notes">${n.map(([a,r])=>`<li><span class="who-says">${Sn(20)}AnomaEASY<time>${a}</time></span><p>${Fa(s(r),ue[e].paper)}</p></li>`).join("")}</ul>
    </div></div>`},Zd=e=>{const t=ue[e].first,o=r=>`<div>${r.map(c=>`<button type="button" data-coin="${Z(c.symbol)}">${wo(c.emoji)}<span>${Z(Te(c))}</span></button>`).join("")}</div>`,n={meme:t.memes,stock:t.stocks,coin:t.coins},s=Xa.map(r=>({title:n[r],coins:Bt(tt,r,e)})),a=s.reduce((r,c)=>r+c.coins.length,0);return`
<section class="first">
  <div class="wrap split">
    <div class="says"><h2>${t.head}</h2><p class="lead">${t.sub}</p><button type="button" class="pill" id="fall">${or(e,tr)}</button><p class="small">${t.note}</p></div>
    ${Xd(e)}
  </div>
  <div class="wrap shelf">
    <div class="two"><h3>${t.shelf(a)}</h3><p>${t.shelfSub}</p></div>
    <div class="row few">${o(Ea.map(r=>yt(r,e)))}</div>
    <details><summary>${t.all(a)}${Ee("dn",20,2.6)}</summary>${s.map(r=>`<div class="row"><h4>${r.title}</h4>${o(r.coins)}</div>`).join("")}</details>
  </div>
</section>`},nr=(e,t)=>{const o=ue[e].limits;return Le((t?o.few:o.fewThen)(Mn((t?Pn(t):It).week).toLocaleString("en-US")))},Jd=e=>{const t=ue[e].limits;return`
<section class="limits" id="limits">
  <div class="wrap">
    <h2>${t.head}</h2>
    <dl>${t.list.map(([o,n])=>`<div><dt>${o}</dt><dd>${n.replace("#",`<span id="few">${nr(e)}</span>`)}</dd></div>`).join("")}</dl>
  </div>
</section>`},el=e=>{const t=ue[e].ask;return`
<section class="questions">
  <div class="wrap split">
    <div><h2>${t.head}</h2>${wo("?")}</div>
    <div>${t.list.map(([o,n],s)=>`<details${s?"":" open"}><summary>${o}${Ee("plus",22)}</summary><p>${n}</p></details>`).join("")}<button type="button" class="else" id="askbot">${t.bot}${Ee("up",20)}</button><a class="else" href="${ht}/issues" rel="noopener" target="_blank">${t.else}${Ee("out",20)}</a></div>
  </div>
</section>`},tl=(e,t)=>{const o=ue[e];return`
<footer class="end night">
  <div class="wrap">
    <h2>${o.end.head}</h2>
    <div class="last"><div><p class="lead">${o.end.sub}</p><div class="ways">${Qa(e,t)}</div></div>${Cn(e,{...Va,note:""})}</div>
    <div class="fine small"><p>${o.end.unofficial} ${o.end.entry}</p><p><a href="${ht}">${o.source}</a><a href="${ht}/blob/HEAD/LICENSE">${o.end.licence}</a><a href="./licences.txt">${o.end.others}</a></p></div>
  </div>
</footer>`},ol=(e,t)=>Le(`<a class="strip gone" id="have" href="./app/"><span>${ue[e].wallet.have}</span><b>${ue[e].wallet.open}${Ee("chev",16,2.4)}</b></a>`+Rd(e,t)+`<main>${Yd(e,t)}${Wd(e)}${Qd(e)}${Kd(e)}${Zd(e)}${Vd(e)}${Jd(e)}${el(e)}</main>`+tl(e,t)),yo=new xd(tt),Fe=1,Zo=e=>`<span class="t">${Le(Z(e))}</span>`,jo=matchMedia("(prefers-reduced-motion: reduce)");class nl{made=new Td;last=new Map;example=new Set;pushed=new Map;reached=!1;get kind(){return this.example.size?"made":this.reached||this.last.size?"live":"none"}async warm(){const t=await yo.prices(tt.tokens.map(o=>o.symbol)).catch(()=>({}));this.reached=Object.keys(t).length>0}coinAt=t=>yo.coinAt(t);push(t,o){this.pushed.set(t,(this.pushed.get(t)??1)*o)}get told(){return Object.fromEntries([...this.last].map(([t,o])=>[t,o*(this.pushed.get(t)??1)]))}async prices(t){const o={},n=await Promise.race([yo.prices(t).catch(()=>o),At(4e3).then(()=>o)]),s=await this.made.prices(t);for(const r of t)n[r]!==void 0&&!this.example.has(r)?this.last.set(r,n[r]):!this.last.has(r)&&s[r]!==void 0&&(this.example.add(r),this.last.set(r,s[r]));const{told:a}=this;return Object.fromEntries(t.filter(r=>r in a).map(r=>[r,a[r]]))}}const sl=new Set(["week","approve","need","sell","read","others"]);class al{constructor(t,o,n,s,a){this.at=t,this.changed=s;const r=a?.used?a:void 0;a&&(a.over=r?"handed":"gone"),this.store=r?.store??new Fi,this.prices=r?.prices??new nl,this.pushed=r?.pushed??!1,this.used=r!==void 0,this.looked=r?.looked??!1,this.wished=r?.wished??!1,r&&(this.line=r.line),this.engine=new kd({store:this.store,sealer:{seal:c=>c},chain:tt,prices:this.prices,mode:"practice",crowd:n}),this.engine.see(Fe,o,Intl.DateTimeFormat().resolvedOptions().timeZone),this.engine.setLang(Fe,o);for(const c of[t.log,t.guide,t.chips])c.replaceChildren();r&&this.use()}store;prices;engine;line=Promise.resolve();waiting=0;pushed;over;last=0;typed=[];used;warned=!1;looked;early=!1;wished;next;enough;get lang(){return this.store.user(Fe).lang??"en"}get book(){return this.store.user(Fe).practice}get rates(){return this.prices.told}async start(){this.prices.warm().then(()=>this.steady(()=>this.tell())),this.own("/start"),await this.inTurn(()=>this.answer(async()=>[...await this.engine.onStart(Fe,"practice"),...await this.anew()],!1))}async anew(){const t=[];for(const o of this.open())await this.engine.onButton(Fe,`no:${o.id}`),t.push(...await this.engine.onButton(Fe,qt(this.store.user(Fe),o)));return t}stop(){this.over="gone"}async say(t){const o=t.trim();if(!o)return;const n=this.own(o);await this.inTurn(()=>this.answer(async()=>{const s=await this.engine.onText(Fe,o,this.typed.push(n)-1);for(const{wipe:a,wipeAlso:r=[]}of s)if(a)for(const c of[n,...r.map(d=>this.typed[d])])c.remove();return s}))}async pick(t){this.own(Te(rt(t,this.lang))),await this.inTurn(()=>this.answer(async()=>(await this.engine.onButton(Fe,`buy:c:${t}`)).map(o=>({...o,edit:!1}))))}get falls(){if(!(this.pushed||this.store.user(Fe).rules.stopLossPct===null))return this.canFall()??tr}async drop(){const t=this.canFall();if(t)return this.push(t);if(!this.falls)return;const o=this.wished&&this.waiting>0;if(this.wished=!0,!o&&!this.open().length)return this.say(ue[this.lang].chat.first[0]);this.steady(()=>this.suggest(!1))}others(){this.looked=!0,this.steady(()=>this.suggest(!1))}async tick(){this.waiting||await this.inTurn(()=>this.look())}inTurn(t){return this.waiting++,this.line=this.line.then(()=>this.over==="gone"?void 0:t()).catch(o=>console.error(o)).finally(()=>this.waiting--)}async look(){const t=await this.engine.tick().catch(n=>(console.error(n),[]));if(this.over||!t.length)return;const o=this.steady(()=>t.map(({reply:n,told:s})=>{const{text:a,explains:r}=zi(this.store.user(Fe),n.text);r&&this.store.update(Fe,d=>d.coverTold=!0);const c=this.put({...n,text:a});return s(),c}));this.after(!1,o)}use(){this.used=!0;for(const t of[this.at.log,this.at.guide])t.ariaLive="polite"}own(t){t!=="/start"&&this.use();const o=document.createElement("div");return o.className="m me come",o.innerHTML=Zo(t),this.show(this.add(o)),o}aside(t){const o=document.createElement("p");return o.className="aside come",o.innerHTML=Zo(t),this.add(o)}add(t){const{log:o}=this.at;for(o.append(t);o.children.length>60;)o.firstElementChild.remove();return t}steady(t){const{log:o}=this.at,n=o.scrollTop,s=t();return o.scrollTop<n&&(o.scrollTop=n),s}show(t){const{log:o}=this.at,n=o.children.length<3,s=t.offsetHeight>o.clientHeight-80&&!t.querySelector(".go");o.scrollTo({top:n?0:s?t.offsetTop-o.offsetTop-26:o.scrollHeight,behavior:n||jo.matches?"instant":"smooth"})}swap(t,o){const n=t.contains(document.activeElement),s=o();n&&s.querySelector("button")?.focus({preventScroll:!0})}async answer(t,o=!0,n){const s=document.createElement("div");!n&&o&&(s.className="m bot typing",s.setAttribute("aria-label",ue[this.lang].chat.typing),s.innerHTML="<i></i><i></i><i></i>",this.show(this.add(s)));let a=[];try{[a]=await Promise.all([t(),o?At(n?160:420):void 0])}catch(r){console.error(r),a=[{text:ue[this.lang].chat.failed}]}if(this.over)return s.remove();this.after(!0,this.steady(()=>(s.remove(),a.map(r=>this.put({...r,text:Ps(r.text)},r.replaces?this.message(this.store.order(r.replaces)?.messageId):r.edit?n:void 0)))))}message(t){return this.at.log.querySelector(`[data-id="${t}"]`)??void 0}put(t,o){const n=document.createElement("div");n.className="msg come",n.dataset.id=o?.dataset.id??String(++this.last),t.card&&(this.store.updateOrder(t.card,a=>a.messageId=Number(n.dataset.id)),this.early=!!t.buttons?.flat().some(a=>a.data===`week:${t.card}`));const s=document.createElement("div");s.className="m bot",s.innerHTML=Fa(t.text,ue[this.lang].paper,!0);for(const a of s.querySelectorAll(".veil"))a.onclick=()=>Ra(s);for(const a of s.querySelectorAll(".say"))a.onclick=()=>void this.say(a.dataset.say);return n.append(s),t.buttons?.length&&n.append(this.keys(t.buttons,n)),o?.isConnected?(this.swap(o,()=>(o.replaceWith(n),n)),n):this.add(n)}keys(t,o){const n=document.createElement("div");n.className="keys";for(const s of t){const a=document.createElement("div");for(const r of s){const c=document.createElement("button");c.type="button",c.className=Pd[r.style??"plain"],c.innerHTML=Zo(r.text),c.onclick=()=>{n.dataset.pressed||(n.dataset.pressed="1",this.use(),c.classList.add("pressed"),this.inTurn(()=>this.answer(()=>this.engine.onButton(Fe,r.data??"menu"),!0,o)).then(()=>{delete n.dataset.pressed,c.classList.remove("pressed")}))},a.append(c)}n.append(a)}return n}after(t,o){this.steady(()=>(this.suggest(t),this.tell()));const n=o.find(a=>a.isConnected&&(!a.nextElementSibling||a.nextElementSibling.matches(".aside")));if(n&&this.show(n),this.changed(),!this.wished||this.open().length)return;this.wished=!1;const s=this.canFall();s&&At(1600).then(()=>this.push(s))}tell(){if(this.over)return;const t=ue[this.lang].chat,{kind:o}=this.prices;this.at.prices.textContent=t.prices[o],!(o!=="made"||this.warned)&&(this.warned=!0,this.aside(t.madeUp))}open(){return this.store.pending(Fe).filter(t=>t.expiresAt>Date.now())}step(){const t=this.open().at(-1);return t?this.wished?"need":t.side==="sell"?"read":this.early?"week":"approve":$t(this.book?.trail??[])?this.pushed&&this.book?.positions.some(o=>o.alerted)?"sell":this.looked?this.canFall()?"fall":"look":"others":"order"}suggest(t){const o=ue[this.lang].chat,{chips:n,guide:s}=this.at,a=this.step();t&&a===this.next&&(this.enough=a),this.next=a;const r=a===this.enough?void 0:a,c=r?`<span class="t">${Le(o.guide[r])}</span>`:"";s.innerHTML=r==="look"?`<a href="#seen">${c}${Ee("down",17,2.6)}</a>`:r&&sl.has(r)?c+Ee("up",17,2.6):c;const d=(k,E,B="")=>{const G=document.createElement("button");return G.type="button",G.innerHTML=Le(Z(k)),G.className=B,G.onclick=E,G},i=k=>d(k,()=>void this.say(k)),l=this.canFall();this.swap(n,()=>{const k=($t(this.book?.trail??[])?this.pushed?o.fallen:o.traded:o.first).map(i);return l&&k.unshift(d(o.fall(this.nameOf(l),l.pct),()=>void this.push(l),"special")),(r==="order"||r==="fall")&&k[0].classList.add("now"),n.replaceChildren(...k),n}),n.scrollLeft=0}nameOf(t){return Te(rt(t.symbol,this.lang))}canFall(){if(this.pushed)return;const t=this.store.user(Fe),o=[...t.practice?.positions??[]].reverse().find(n=>!n.alerted&&n.cost>0);if(!(!o||t.rules.stopLossPct===null))return{symbol:o.symbol,pct:Math.round(t.rules.stopLossPct+2)}}push(t){return this.inTurn(async()=>{const o=this.book?.positions.find(s=>s.symbol===t.symbol),n=(await this.prices.prices([t.symbol]))[t.symbol];this.over||this.pushed||!o||n===void 0||(this.pushed=!0,this.prices.push(t.symbol,(1-t.pct/100)*o.cost/(o.amount*n)),this.after(!0,[this.aside(ue[this.lang].chat.fell(this.nameOf(t),t.pct))]),await At(700),this.over||await this.look())})}}const rl={USDT:.1,USDC:.1,USD1:.1,USDe:.1,WBNB:2e-4},il=e=>mt(e.symbol)||e.amount>0&&e.amount>=(rl[e.symbol]??0),ws=6,ct=3,cl=3,dl=15921452,ll=192e3,ul=64,hl=8,Lt=e=>`0x${e.toString(16)}`,gn=(e,t,o)=>({method:"eth_call",params:[{to:Ft,data:Ys([[Ft,Fs],[Ft,oi+dt(e)],...t.map(n=>Rs(n.address,e))])},o==="latest"?o:Lt(o)]});function $n(e,t){const{block:o,said:n}=Hs(e,t.length+2),[s,a,...r]=n.map(c=>BigInt(`0x${c||0}`));return{block:o,at:Number(s)*1e3,units:new Map(t.map((c,d)=>[c,r[d]+(c.symbol==="WBNB"?a:0n)]))}}function sr(e){const t=o=>e.filter(n=>n.gave===o&&il(n.leg)).map(n=>n.leg);return{paid:t(!0),got:t(!1)}}const gs=(e,t)=>sr([...t.units].flatMap(([o,n])=>{const s=n-(e.units.get(o)??n);return s?[{gave:s<0n,leg:{symbol:o.symbol,amount:Gt(s<0n?-s:s,o)}}]:[]}));function pl({from:e,to:t},o,n){const[s,a]=[t,e].map(c=>Math.log(n-c+1)),r=new Set([Math.floor((e+t)/2)]);for(let c=1;c<o;c++){const d=n+1-Math.round(Math.exp(s+(a-s)*c/o));d>e&&d<t&&r.add(d)}return[...r].sort((c,d)=>d-c)}async function Jo(e,t,{differ:o,look:n,keep:s,many:a,fine:r}){const c=d=>s(d.filter(i=>o(i.was,i.is)).sort((i,l)=>l.to-i.to));for(let d=c(e);;){const i=d.filter(B=>B.to-B.from>r);if(!i.length)return d;const l=i.map(B=>pl(B,Math.ceil(a/i.length),t)),k=await n(l.flat()),E=i.flatMap((B,G)=>{const te=[{block:B.to,so:B.is},...l[G].map(Y=>({block:Y,so:k.shift()})),{block:B.from,so:B.was}];return te.slice(1).map((Y,q)=>({from:Y.block,to:te[q].block,was:Y.so,is:te[q].so}))});d=c([...d.filter(B=>!i.includes(B)),...E])}}const ml="0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef",zt=e=>String(e).toLowerCase(),Dt=e=>BigInt(String(e??0));function bl(e,t){if(!/^\$?([A-Za-z\d-]{1,12}|[\p{Script=Han}\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}\d]{1,12})$/u.test(e))return;const o=n=>n.replace("$","").toLowerCase();return["BNB",...t.tokens.map(n=>n.symbol)].some(n=>o(n)===o(e))?void 0:e}function fl(e){const t=String(e).slice(2),[o,n]=t.length>64?[128,Number(BigInt(`0x${t.slice(64,128)}`))*2]:[0,64],s=(t.slice(o,o+Math.min(n,200)).match(/../g)??[]).map(a=>parseInt(a,16));return new TextDecoder().decode(Uint8Array.from(s)).replace(/\0+$/,"")}function yl(e,t,o){const{timestamp:n,transactions:s}=e,a=s.filter(r=>zt(r.from)===t).reverse();return a.map(r=>({block:o,at:Number(n)*1e3,hash:String(r.hash),to:zt(r.to),value:Dt(r.value),alone:a.length===1}))}async function wl(e,t,o,n,s){const a=o.block,r=(y,R)=>y!==R,c=new Map([[0,0],[a,n]]),d=async y=>{const R=(await s(y.map(D=>({method:"eth_getTransactionCount",params:[e,Lt(D)]})))).map(Number);return y.forEach((D,S)=>c.set(D,R[S])),R},i=await Jo([{from:0,to:a,was:0,is:n}],a,{differ:r,look:d,keep:y=>y.slice(0,ws),many:42,fine:1}),l=new Map,k=async y=>{const R=I=>({method:"eth_call",params:[{to:y,data:I},"latest"]}),[D,S]=await s([R("0x95d89b41"),R("0x313ce567")]).catch(()=>[]);return Number(S)<=36?{name:bl(fl(D),t),decimals:Number(S)}:{decimals:0}};async function E(y){if(!y.length)return[];const R=await s(y.flatMap(D=>[{method:"eth_getTransactionReceipt",params:[D.hash]},...[D.block-1,D.block].map(S=>({method:"eth_getBalance",params:[e,Lt(S)]}))]));return Promise.all(y.map(async({at:D,to:S,value:I,alone:F},_)=>{const[j,Q,se]=R.slice(3*_);if(Number(j.status)!==1)return{at:D,paid:[],got:[]};const P=new Map;for(const{address:H,topics:ee,data:oe}of j.logs){if(ee[0]!==ml||!/^0x[\da-f]{64}$/i.test(oe))continue;const[fe,me]=[1,2].map(ke=>`0x${zt(ee[ke]).slice(26)}`),ve=(me===e?1n:0n)-(fe===e?1n:0n);P.set(zt(H),(P.get(zt(H))??0n)+ve*BigInt(oe))}const W=t.tokens.find(H=>H.symbol==="WBNB").address.toLowerCase();S!==W&&P.set(W,(P.get(W)??0n)-I+(F?Dt(se)-Dt(Q)+I+Dt(j.gasUsed)*Dt(j.effectiveGasPrice):0n));const w=H=>t.tokens.find(ee=>ee.address.toLowerCase()===H),m=[...P].filter(([,H])=>H!==0n),A=m.flatMap(([H,ee])=>{const oe=w(H);return oe?[{gave:ee<0n,leg:{symbol:oe.symbol,amount:Gt(ee<0n?-ee:ee,oe)}}]:[]}),M=[!0,!1].flatMap(H=>m.filter(([ee,oe])=>!w(ee)&&oe<0n===H).map(async([ee,oe],fe)=>{const{name:me,decimals:ve}=fe<cl?await(l.get(ee)??l.set(ee,k(ee)).get(ee)):{name:void 0,decimals:0},ke=Gt(H?-oe:oe,{decimals:ve});return{gave:H,leg:me&&ke<1e15?{symbol:me,amount:ke}:{symbol:ee,amount:0}}}));return{at:D,...sr([...A,...await Promise.all(M)])}}))}async function B(){const y=[];let R=0;for(const D of[i.slice(0,ct),i.slice(ct)]){if(!D.length||y.filter(F=>F.paid.length).length>=ct)break;const I=(await s(D.map(F=>({method:"eth_getBlockByNumber",params:[Lt(F.to),!0]})))).flatMap((F,_)=>yl(F,e,D[_].to)).slice(0,ws);y.push(...await E(I)),R+=I.length}return{read:R,deeds:y}}async function G(){const y=new Map;for(const[L,W]of c){const w=y.get(W)??{from:L,to:L};y.set(W,{from:Math.min(w.from,L),to:Math.max(w.to,L)})}const R=[...y.values()].map(L=>({...L,from:Math.max(L.from,dl)})).filter(L=>L.to>L.from).sort((L,W)=>W.to-L.to).slice(0,16),D=new Map([[a,o]]),S=async L=>{const W=[...new Set(L.flatMap(w=>[w.to,w.from]))].filter(w=>!D.has(w));return W.length&&(await s(W.map(w=>gn(e,t.tokens,w)))).forEach((w,m)=>D.set(W[m],$n(w,t.tokens))),L.map(({from:w,to:m})=>({from:w,to:m,was:D.get(w),is:D.get(m)}))},I=await S(R),F=L=>gs(L.was,L.is),_=t.tokens.filter(L=>I.map(F).some(W=>[...W.paid,...W.got].some(w=>w.symbol===L.symbol)));let j=!0;const se=await Jo(I,a,{differ:(L,W)=>Object.values(gs(L,W)).some(w=>w.length>0),look:async L=>(await s(L.map(W=>gn(e,_,W)))).map(W=>$n(W,_)),keep:L=>{let[W,w]=[0,0];const m=L.filter(A=>F(A).paid.length?W++<ct||w<ct:w++<ct).slice(0,hl);return j&&=m.length===L.length,m},many:24,fine:ul}),P=(await S(se)).map(L=>({at:L.is.at,...F(L)}));return j&&=P.every(L=>[...L.paid,...L.got].every(W=>_.some(w=>w.symbol===W.symbol))),j&&=i.reduce((L,W)=>L+W.is-W.was,0)===n&&![...I.at(-1)?.was.units.values()??[]].some(L=>L>0n),{deeds:P,whole:j}}async function te(){if(!n)return;const y=[...c].sort(([Q],[se])=>Q-se),R=y.findIndex(([,Q])=>Q>0),[[D,S],[I,F]]=[y[R-1],y[R]],[_]=await Jo([{from:D,to:I,was:S,is:F}],a,{differ:r,look:d,keep:Q=>Q.slice(-1),many:12,fine:ll}),[j]=await s([{method:"eth_getBlockByNumber",params:[Lt(_.to),!1]}]);return Number(j.timestamp)*1e3}const[{read:Y,deeds:q},{deeds:K,whole:re},z]=await Promise.all([B(),G(),te()]),C=[...q,...K].sort((y,R)=>R.at-y.at),g=C.filter(y=>y.paid.length).slice(0,ct),f=C.filter(y=>!y.paid.length&&y.got.length).slice(0,ct),N=z??(re?f.at(-1)?.at:void 0);return{...N!==void 0&&{since:N},did:g,came:f,...Y<n&&{didOf:Y},...!re&&{glance:!0}}}function gl(e){const t=js(e),o=/^(0x[\da-f]*|[\da-f]{64})$/i.test(t)?t:e.trim();if(!o)return{is:"nothing"};if(/(^|[^\da-z])(0x)?[\da-f]{64}([^\da-z]|$)/i.test(o))return{is:"key"};const[,n]=/(?:^|[^\da-z])(0x[\da-f]{40})(?![\da-z])/i.exec(o)??[];return n?{is:"address",address:n.toLowerCase()}:o.split(/\s+/).filter(s=>/\p{L}/u.test(s)).length>=12?{is:"words"}:/^[1-9A-HJ-NP-Za-km-z]{150,200}$/.test(t)?{is:"anomapay"}:/^0x[\da-f]*$/i.test(o)?{is:"length"}:/^[\p{L}\p{N}-]+(\.[\p{L}\p{N}-]+)+$/u.test(o)?{is:"name"}:{is:"else"}}const $l=3e4;async function kl(e){for(let t=1;;t++)try{return await e()}catch(o){if(!(o instanceof nn)||t===4)throw o;await At(350*t)}}async function vl(e,t,o){const n=i=>({method:i,params:[e,"latest"]}),[s,a,r]=await o([gn(e,t.tokens,"latest"),n("eth_getTransactionCount"),n("eth_getCode")]),c=$n(s,t.tokens),d=[...c.units].filter(([,i])=>i>0n).map(([i,l])=>({symbol:i.symbol,amount:Gt(l,i)}));return{now:c,found:/^0x(ef0100.*)?$/i.test(String(r))?{holds:d,sent:Number(a)}:{holds:d}}}async function Al(e,t,{past:o=!0,first:n,fetchFn:s=(a,r)=>fetch(a,r)}={}){const a=e.toLowerCase();let r;for(const c of[...o?[Ro]:[],...ti])try{const d=G=>c===Ro?kl(()=>sn(c,G,s)):sn(c,G,s),{found:i,now:l}=await vl(a,t,d),{sent:k,holds:E}=i;if(c!==Ro||k===void 0||!k&&!E.length)return i;n?.(i);const B=await Tn($l,G=>wl(a,t,l,k,async te=>(G.throwIfAborted(),d(te)))).catch(()=>{});return B?{...i,past:B}:i}catch(d){r=d}throw r}const $s=tt.forwarderAddress.toLowerCase(),Ve=e=>document.getElementById(e);class xl{constructor(t,o,n){this.prices=t,this.tryIt=o,this.drawn=n}lang="en";shown=Zt;address="";asked=0;busy=!1;last;own=!1;caption="";begin(t){this.lang=t,this.caption="";const o=Ve("address");o.value=this.address,Ve("find").onsubmit=n=>{n.preventDefault(),this.search(o.value)},o.onfocus=()=>o.select(),o.oninput=()=>this.complain(""),Ve("pot").onclick=()=>{o.value=tt.forwarderAddress,this.search(o.value)},Ve("whose").onclick=n=>{n.target.closest("#tryit")&&this.tryIt()},this.asking(this.busy),this.show(this.shown,this.own)}asking(t){this.busy=t,Ve("go").setAttribute("aria-busy",String(t))}forget(){this.last=void 0,this.own&&this.show(Zt)}traded(t,o,n){const s=(t.trail??[]).filter(d=>d.kind==="trade"&&!!d.paid&&!!d.got).reverse();if(!s.length||s[0].at===this.last&&!this.own)return;this.last=s[0].at;const a=t.given,r=t.cash+t.positions.reduce((d,i)=>d+i.amount*(o[i.symbol]??0),0),c=[...t.positions.map(({symbol:d,amount:i})=>({symbol:d,amount:i})),{symbol:ae,amount:t.cash}];this.show(d=>Cd(d,{came:a,trades:s.map(i=>({...i,at:n(i.at)})),holds:c,change:Xe((r/a-1)*100)}),!0)}show(t,o=!1,n=!1){this.shown=t,this.own=o;const s=t(this.lang),a=Ka(s);this.caption&&(Ve("whose").ariaLive="polite"),a!==this.caption&&(Ve("whose").innerHTML=this.caption=a),Ve("answers").innerHTML=za(this.lang,s),n||this.drawn()}complain(t){Ve("oops").innerHTML=Le(t),Ve("address").setAttribute("aria-invalid",String(!!t))}async search(t){const{odd:o}=ue[this.lang].look,n=Ve("address"),s=gl(t);if(s.is!=="address"){(s.is==="words"||s.is==="key")&&(n.value=""),this.complain(s.is==="length"?o.length(js(t).length-2):o[s.is]);return}const{address:a}=s,r=++this.asked;this.complain(""),n.value=this.address=a,matchMedia("(pointer: coarse)").matches&&n.blur(),this.asking(!0);const c=Promise.race([this.prices.prices(tt.tokens.map(B=>B.symbol)),At(3e3)]).then(B=>B??{},()=>({}));let d=!1;const i=B=>{this.show(B,!1,d);const{top:G,bottom:te}=Ve("find").getBoundingClientRect();!d&&te>0&&G<innerHeight&&Ve("find").scrollIntoView(),d=!0},l=B=>void c.then(G=>r===this.asked&&this.busy&&i(te=>bs(te,a,B,G,!0))),[k,E]=await Promise.all([Al(a,tt,{past:a!==$s,first:l}).catch(()=>{}),c]);r===this.asked&&(this.asking(!1),i(B=>k?(a===$s?Ud:bs)(B,a,k,E):jd(B,a)))}}const wt=document.documentElement,ie=e=>document.getElementById(e),ks=document.querySelector("meta[name=bot]"),Sl={on:ks.content==="yes",link:ks.dataset.link},ar=new pi(tt),Tl={get marks(){return ar.marks??Hd(Date.now())}};let Me=wt.lang==="ko"?"ko":"en",je,Io,Jt=No,kn=0,Dn=!1;const rr=(e,t=!1)=>{const o=new Date(e);return`${_e(o.getHours())}:${_e(o.getMinutes())}${t?`:${_e(o.getSeconds())}`:""}`},vs=e=>e?`${e.symbol===ae?Ke(e.amount):Ze(e.amount)} ${rt(e.symbol,Me).short}`:"";function Un(e,t){e.dataset.at=t;for(const o of e.querySelectorAll("button"))o.setAttribute("aria-pressed",String(o.dataset.at===t))}function en(e,t){const o=ie(e);o.onclick=n=>{const s=n.target.closest("button");s&&(Un(o,s.dataset.at),t(s.dataset.at))}}function vn(e){e&&(je.others(),Pl()),Un(ie("eyes"),e?"1":"0"),ie("in").classList.toggle("shut",e),ie("own").innerHTML=Le(ue[Me].hero[e?"shut":"own"]);for(const t of["log","guide","chips","ask"])ie(t).inert=e}function Pl(){if(!ir(je).length)return;const e=ie("slips"),{top:t,bottom:o}=e.getBoundingClientRect();(t<0||o>innerHeight)&&e.scrollIntoView({block:"center",behavior:jo.matches?"instant":"smooth"})}function Ml(e,t=!0){const o=ue[Me].hero,n=ie("slips"),s=n.querySelector('.twice[data-at="1"] .apart[data-at="0"]');for(s&&Os(s),n.insertAdjacentHTML("beforeend",Cn(Me,{time:rr(e.at,!0),note:t?o.now:"",paid:vs(e.paid),got:vs(e.got)}));n.children.length>3;)n.firstElementChild.remove();ie("outcap").innerHTML=Le(o.outYours),ie("outnote").innerHTML=`<a href="#seen">${Le(o.found)}${Ee("down",16,2.6)}</a>`;const a=n.lastElementChild.querySelector("small");setTimeout(()=>a?.remove(),6e4)}document.addEventListener("click",e=>{const t=e.target.closest("button.apart");t&&Br()&&Os(t)});const ir=e=>(e.book?.trail??[]).filter(t=>t.kind==="trade");function As(e){let t;const o=n=>{const s=ir(je);for(const a of s.slice(t?s.findIndex(r=>r.got===t)+1:0).slice(-3))Ml(a,n);t=s.at(-1)?.got};je=new al({log:ie("log"),guide:ie("guide"),chips:ie("chips"),prices:ie("prices")},Me,Tl,()=>{o(!0),ie("fall").innerHTML=or(Me,je.falls),je.book&&An.traded(je.book,je.rates,rr)},e),o(!1),je.start()}function Ut(){vn(!1);const e=ie("try");e.tabIndex=-1,e.focus({preventScroll:!0}),ie("in").scrollIntoView()}const An=new xl(yo,()=>{Ut(),je.say(ue[Me].chat.first[0])},Bl);function cr(e){const t=document.createElement("dialog");t.className="cinema",t.setAttribute("aria-label",ue[Me].film.name),t.innerHTML=Fd(Me),t.onclick=n=>{(n.target===t||n.target.closest("button"))&&t.close()},t.onclose=()=>t.remove(),document.body.append(t),t.showModal();const o=t.querySelector("video");o.addEventListener("loadedmetadata",()=>[...o.querySelectorAll("track")].forEach(n=>n.track.mode=n.default?"showing":"disabled"),{once:!0}),e&&o.play().catch(()=>{})}const xn=e=>[...e.querySelectorAll(".all circle")],dr=e=>getComputedStyle(e).transform,lr=e=>!jo.matches&&e.length<=200;function Nl(e){const t=ie("crowd"),o=xn(t).map(dr);t.innerHTML=e;const n=xn(t);if(!o.length||!lr(n))return;const s=o.pop();n.forEach((a,r)=>{const c=r===n.length-1?s:o[r];a.animate([c?{transform:c}:{transform:`${a.style.transform} scale(0)`},{}],{duration:400,delay:c?0:Math.min(120,15*(r-o.length)),easing:"cubic-bezier(.3, .9, .3, 1)",fill:"backwards"})})}function Il(){const e=xn(ie("crowd")),t=e.map(o=>[dr(o)]);for(let o=0;o<3;o++){const n=e.map(s=>s.style.transform);for(const[s,a]of e.entries())t[s].push(a.style.transform=n.splice(Math.floor(Math.random()*n.length),1)[0])}lr(e)&&e.forEach((o,n)=>o.animate(t[n].map(s=>({transform:s,easing:"cubic-bezier(.5, 0, .3, 1)"})),{duration:1050,delay:180,fill:"backwards"}))}let ur=!1;for(const e of["wheel","touchmove","pointerdown"])addEventListener(e,()=>ur=!0,{once:!0,passive:!0});function Ol(){const e=ie("wait"),t=No,o=n=>{!e.isConnected||Dn||jo.matches||(Jt=n,e.value=String(n),Kt(),n<t&&setTimeout(o,620,n+1))};new IntersectionObserver((n,s)=>{n[0].isIntersecting&&(s.disconnect(),ur&&o(0))},{threshold:1}).observe(e)}function tn(){Dn=!0,ie("verdict").setAttribute("aria-live","polite")}function Kt(){const e=Ln(Me,Jt,kn,Io);ie("waited").textContent=e.waited,ie("wait").setAttribute("aria-valuetext",e.waited),ie("wait").style.setProperty("--at",String(Jt/6)),ie("verdict").innerHTML=e.say,ie("meter").dataset.level=e.level,Nl(e.crowd),ie("dots").textContent=e.dots,ie("counted").textContent=e.counted}function hr(){for(const[e,t]of Object.entries(er(Me,Io)))ie(`${e}-room`).innerHTML=t;ie("few").textContent=nr(Me,Io)}const pr=new IntersectionObserver(e=>{for(const t of e)t.isIntersecting&&(t.target.classList.add("draw"),pr.unobserve(t.target))});function Bl(){for(const e of document.querySelectorAll(".answer.hidden, .who tr:last-child, .notes"))pr.observe(e)}const El=()=>Bs.get(Ur)!==null,xs=new IntersectionObserver(([e])=>ie("bar").classList.toggle("past",!e.isIntersecting&&e.boundingClientRect.top<innerHeight/2),{rootMargin:"-56px 0px 0px"});function Ss(e,t){const o=()=>{const[n,s,a]=t?[e.scrollLeft,e.clientWidth,e.scrollWidth]:[e.scrollTop,e.clientHeight,e.scrollHeight];e.classList.toggle("before",n>2),e.classList.toggle("after",n+s<a-2)};e.onscroll=o,new ResizeObserver(o).observe(e),new MutationObserver(o).observe(e,{childList:!0,subtree:!0,attributeFilter:["open"]})}function mr(){ie("have").classList.toggle("gone",!El()),xs.disconnect(),xs.observe(document.querySelector(".hero .ways")),ie("back").onclick=Ut,Ss(ie("log"),!1),Ss(ie("chips"),!0);const e=ie("links");ie("menu").onclick=()=>e.style.setProperty("--y",`${ie("menu").getBoundingClientRect().bottom+6}px`),e.onclick=()=>{"popover"in e&&e.matches(":popover-open")&&e.hidePopover()},en("eyes",n=>vn(n==="1"));for(const n of document.querySelectorAll("a.film"))n.onclick=s=>{s.preventDefault(),cr(!0)};ie("try").onclick=()=>{ie("in").classList.contains("shut")&&vn(!1)},ie("again").onclick=()=>{ie("slips").innerHTML=yn(Me),ie("outcap").innerHTML=Le(ue[Me].hero.out),ie("outnote").textContent="",An.forget(),je.stop(),As()},ie("ask").onsubmit=n=>{n.preventDefault();const s=ie("line");je.say(s.value),s.value=""},ie("lang").onclick=()=>{Me=Me==="ko"?"en":"ko",Bs.set(jr,Me),br(),ie("lang").focus({preventScroll:!0})};const t=ie("wait");t.value=String(Jt),Un(ie("size"),String(kn)),Dn&&tn(),t.oninput=()=>{tn(),Jt=Number(t.value),Kt()},en("size",n=>{tn(),kn=Number(n),Kt()}),en("crowdeyes",n=>{ie("hidden").classList.toggle("others",n==="1"),n==="1"&&Il()}),Kt(),hr(),Ol(),ie("fall").onclick=()=>{Ut(),je.drop()},ie("askbot").onclick=()=>{Ut(),je.say(ue[Me].ask.say)};for(const n of document.querySelectorAll(".notes .veil"))n.onclick=()=>Ra(n.closest("li"));for(const n of document.querySelectorAll("[data-coin]"))n.onclick=()=>{Ut(),je.pick(n.dataset.coin)};const o=document.querySelector(".shelf details");o.ontoggle=()=>o.open&&o.querySelector("[data-coin]").focus({preventScroll:!0}),An.begin(Me),As(je)}function br(){wt.lang=Me,document.title=ue[Me].title,ie("page").innerHTML=ol(Me,Sl),wt.classList.remove("hold"),mr()}const Cl=9.4;function fr(){wt.style.fontSize="";const e=innerWidth/Cl;parseFloat(getComputedStyle(wt).fontSize)>e&&(wt.style.fontSize=`${e}px`)}fr();addEventListener("resize",fr);Wr();const Ts=matchMedia("(prefers-color-scheme: dark)");Ts.addEventListener("change",()=>wt.dataset.theme=Ts.matches?"dark":"light");Me==="en"&&ie("page").childElementCount&&!Ns()?mr():br();location.hash==="#film"?cr(!1):location.hash&&performance.getEntriesByType("navigation").some(e=>e.type==="navigate")&&document.fonts.ready.then(()=>requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:"instant"})));async function yr(){Io=await ar.read(),Kt(),hr()}const wr=(e,t)=>setInterval(()=>void(document.hidden||t().catch(()=>{})),e);yr().catch(()=>{});wr(6e5,yr);wr(2e4,()=>je.tick());
