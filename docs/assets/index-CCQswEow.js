(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function o(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=o(s);fetch(s.href,a)}})();const Z=e=>e.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),Ar={lt:"<",gt:">",amp:"&",quot:'"',nbsp:" "},fe=e=>`<tg-spoiler>${e}</tg-spoiler>`,xr=e=>e.includes("<tg-spoiler>"),Ms=e=>e.replace(/<\/?tg-spoiler>/g,""),Ns=e=>e.replace(/<br\s*\/?>/g," ").replace(/<[^>]*>/g,"").replace(/&(?:#(\d+)|(\w+));/g,(t,o,n)=>o?String.fromCodePoint(Number(o)):Ar[n]??t),Sr={plus:"M12 5v14M5 12h14",minus:"M5 12h14",down:"M12 4v15m0 0 6.5-6.5M12 19l-6.5-6.5",out:"M6 18 18 6m0 0H8.5M18 6v9.5",back:"M15 5l-7 7 7 7",chev:"M9 6l6 6-6 6",dn:"M7 10l5 5 5-5",x:"M6 6l12 12M18 6 6 18",check:"M5 12.5l4.5 4.5L19 7.5",copy:"M9 9h10v10H9zM5 15V5h10",eye:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",blind:"M9.8 5.8A8.7 8.7 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-2.5 3.2M6.2 7.7A15.4 15.4 0 0 0 2.5 12S6 18.5 12 18.5c1.8 0 3.3-.6 4.6-1.4M10.2 10.3a2.5 2.5 0 0 0 3.5 3.5M4 4l16 16",bell:"M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2.2 2.2 0 0 0 4 0",dots:"M5 12h.01M12 12h.01M19 12h.01",set:"M4 7.5h7.5M16.5 7.5H20M4 16.5h3.5M12.5 16.5H20M14 5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM10 14a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",lock:"M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3",key:"M15.5 4a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM12.3 11.7 4.5 19.5M7 17l2.5 2.5M9.6 14.4l2 2",del:"M9 6h11v12H9l-6-6zM12.5 9.5l4 5m0-5-4 5",search:"M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM16 16l4 4",pen:"M5 19l1-4L16.5 4.5l3 3L9 18zM14 7l3 3",alert:"M12 4.5 21 19.5H3zM12 10v4.5M12 17h.01",wait:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4.5l3 2",up:"M12 20V5m0 0-6.5 6.5M12 5l6.5 6.5",again:"M19 12a7 7 0 1 1-2.2-5.1M19 4v4.5h-4.5",play:"M8 5.8v12.4L18 12z",menu:"M4 8.5h16M4 15.5h16",scan:"M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M4 12h16"},Wn=/^(?:수(?:는|도|만)?|때(?:는|도|만|마다|까지)?|뒤(?:에|로)?|번(?:에|만|째)?|데|지|중|것\S*)[.,]?$/,Tr=(e,t)=>Wn.test(t)||/^[“‘(]?\p{Script=Hangul}$/u.test(e)&&!Wn.test(e)&&(e==="만"||!/^\d/.test(t))||/\d$/.test(e)&&/^\p{L}/u.test(t),Pr=7,Mr=e=>[...e].reduce((t,o)=>t+(/\p{Script=Hangul}/u.test(o)?.87:/\p{Lu}/u.test(o)?.72:/[\p{Ll}\d]/u.test(o)?.63:.3),0);function Nr(e,t){const[o="",...n]=e.split(" ");let[s,a,r]=[o,o,t?"":o];for(const i of n){const d=Tr(r,i)&&Mr(`${a} ${i}`)<=Pr;s+=`${d?" ":" "}${i}`,a=d?`${a} ${i}`:i,r=i}return s}function Ir(e){const t="<!---->",o=/[\p{Ps}\p{Pe}\p{Pi}\p{Pf}\p{Po}](?=[^ \n])/u;let[n,s]=["",""];for(const[a]of e.matchAll(/[\n -\xff]+|[^\n -\xff]+/g)){const r=a<"Ā",d=r&&o.test(a)||s!==""&&(o.test(s.slice(-1)+a.slice(0,1))||!r&&o.test(s));n+=`${d?t:""}${r?a:a.replace(new RegExp(o,"gu"),`$&${t}`)}`,s=a}return n}let Wo;function Is(){if(typeof document>"u")return!1;if(Wo===void 0){const e=document.body.appendChild(document.createElement("p"));e.style.cssText="position: absolute; width: 0; word-break: keep-all; overflow-wrap: normal";const t=o=>(e.textContent=o,e.offsetHeight);Wo=t("0,0→")>t("0o0→"),e.remove()}return Wo}const De=e=>e.replace(/(<[^>]*>|^)([^<]+)/g,(t,o,n)=>{const s=Nr(n,o.startsWith("</")).replace(/[”’)%](?=\p{Script=Hangul})|…(?=[\p{L}\d])/gu,"$&⁠");return o+(Is()?Ir(s):s)}),Or=(e,t="")=>`<h1${t&&` class="${t}"`} aria-label="${Z(Ns(e))}">${e}</h1>`,Br=["chev","dn","out"],Le=(e,t=24,o=!1)=>{const n=o?t/8:Math.min(Br.includes(e)?1.6:2,t/8);return`<svg class="i" viewBox="0 0 24 24" aria-hidden="true" style="--i:${t};stroke-width:${Number((n*24/t).toFixed(2))}"><path d="${Sr[e]}"/></svg>`},Io=(e,t=9.2)=>`<i class="bar" role="img" aria-label="${e}" style="width:calc(${t}em * var(--zoom, 1))"></i>`,Ut=(e,t,o="")=>`<div class="kv"${o?` id="${o}"`:""}><span>${e}</span><span>${t}</span></div>`,bo=(e="",t="")=>`<span class="disc${t?` ${t}`:""}" aria-hidden="true">${e?`<i>${e.replace(/\ufe0f/g,"")}</i>`:""}</span>`,Er=(e,t,o)=>`<div class="cap"><span>${e}</span><span class="num">${t}</span></div>${o.map(([n,s])=>Ut(n,s)).join("")}`;function Cr(e,{at:t=0,as:o="draw",id:n="",press:s=()=>""}={}){const a=({same:r,whose:i,name:d,who:c},u)=>`<div class="paper${u?" naked":""}"><div class="same" aria-hidden="${u!==t}">${r}</div>
      <button type="button" class="apart" data-at="${u}"${s(u)}${u===t?" disabled":""}><span><span>${i}</span><span>${d}</span></span>${c}</button></div>`;return`<div class="${["twice",o].filter(Boolean).join(" ")}"${n&&` id="${n}"`} data-at="${t}">${e.map(a).join("")}</div>`}const Os=550;let Fn=-Os;function Lr(){return performance.now()-Fn<Os?!1:(Fn=performance.now(),!0)}function Bs(e){const t=e.closest(".twice"),o=e.dataset.at,n=t.contains(document.activeElement);t.classList.add("swapped"),t.dataset.at=o,t.querySelectorAll(".same").forEach((a,r)=>a.setAttribute("aria-hidden",String(String(r)!==o)));const s=[...t.querySelectorAll(".apart")].find(a=>a!==e);s.disabled=!1,n&&s.focus({preventScroll:!0}),e.disabled=!0,Ur(t)}const io=e=>(e.getAttribute("aria-label")??[...e.childNodes].map(t=>t instanceof Element?` ${io(t)} `:t.textContent).join("")).replace(/\s+/g," ").trim();let Rn;function Dr(e){const t=document.getElementById("aloud");clearTimeout(Rn),t.textContent=e,e&&(Rn=setTimeout(()=>t.textContent="",5e3))}function Ur(e){const[t,o]=e.children[Number(e.dataset.at)]?.children??[],[n,s]=o?.children??[];t&&n?.firstElementChild&&s&&Dr([...[...t.children].map(io),`${io(n.firstElementChild)} ${io(s)}`].join(". "))}const jr="M12 6h40a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H30L16 60V50h-4a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z",Wr="M17 22h30a5 5 0 0 1 5 5v2a5 5 0 0 1-5 5H17a5 5 0 0 1-5-5v-2a5 5 0 0 1 5-5z",Tn=(e=30)=>`<svg viewBox="0 0 64 64" width="${e}" height="${e}" aria-hidden="true"><path d="${jr}" fill="#c4fc50"/><path d="${Wr}" fill="#131313"/></svg>`,Fr="seed-v1",Rr="lang-v1",Es={get(e){try{return localStorage.getItem(e)}catch{return null}},set(e,t){try{return localStorage.setItem(e,t),!0}catch{return!1}},drop(e){try{localStorage.removeItem(e)}catch{}},dropAll(e){try{const t=Array.from({length:localStorage.length},(o,n)=>localStorage.key(n));for(const o of t)o.endsWith(e)&&this.drop(o)}catch{}},read(e){try{return JSON.parse(this.get(e)??"null")}catch{return null}},write(e,t){return this.set(e,JSON.stringify(t))}};function Yr(){document.addEventListener("touchstart",()=>{},{passive:!0}),document.addEventListener("click",e=>{const t=e.target.closest("button, a[href]"),o=document.activeElement;t&&t!==o&&!o?.matches("input, textarea")&&t.focus({preventScroll:!0})},!0)}const Hr=[{chain:"bsc",chainId:56,caip2ChainId:"eip155:56",enabled:!0,testnet:!1,protocolAdapterAddress:"0x96F77C57a9fD3C3bD9fa249dEd3D81335BFD053b",trivialLogicVerifyingKey:"f89e46714963f36128f3954890e30e6c85212c3a33c57714664d85741e7cc78e",transferLogicVerifyingKey:"bcab4a348e091a47923a602d09d79077ff8a31f227355c9acdf628b6900db9f3",forwarderAddress:"0x4902fdf89caa9f5957892367fe6ef2fa65daa607",percentageFee:0,feeDiscoveryPk:"02fd2a878febe36d6f57169e690bcaf8a928c677e41c6e6217a605d6a4b89a960d",feeEncryptionPk:"023b99eaf171f57ff084294bdaf344b38b432a33b3e1398d750b3ce37ff3f269dd",feeAuthorityPk:"03686d8de6a67b1a968341f0905262a14390ed15fe3cd162ceb81b3d4fdf47fd5c",feeNullifierKeyCommitment:"74df491f5ab2a755887cb75e4c6d6562d237bd13a9ae72f9539e6cd290de994b",genericCallForwarderAddress:"0xd6809e7fee86a353986ddda268d081559b722bcc",genericCallLogicVerifyingKey:"3f3c5332e8a24ab34a30884f6761e1cb4eca8293f991e5a3a141b8e5a3ccf09f",tokens:[{symbol:"USDC",name:"USD Coin",decimals:18,address:"0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"ETH",name:"Ethereum Token",decimals:18,address:"0x2170ed0880ac9a755fd29b2688956bd959f933f8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USDT",name:"Tether USD",decimals:18,address:"0x55d398326f99059ff775485246999027b3197955",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"XAN",name:"Anoma",decimals:18,address:"0x7427bd9542e64d1ac207a540cfce194b7390a07f",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"XAUM",name:"Matrixdock Gold",decimals:18,address:"0x23ae4fd8e7844cdbc97775496ebd0e8248656028",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WBNB",name:"Wrapped BNB",decimals:18,address:"0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"LINK",name:"Chainlink",decimals:18,address:"0xf8a0bf9cf54bb92f17374d9e9a321e6a111a51bd",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"UNI",name:"Uniswap",decimals:18,address:"0xbf5140a22578168fd562dccf235e5d43a02ce9b1",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"AAVE",name:"Aave",decimals:18,address:"0xfb6115445bff7b52feb98650c87f44907e58f802",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"USDe",name:"Ethena USDe",decimals:18,address:"0x5d3a1ff2b6bab83b63cd9ad0787074081a52ef34",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WLFI",name:"World Liberty Financial",decimals:18,address:"0x47474747477b199288bf72a1d702f7fe0fb1deea",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USD1",name:"World Liberty Financial USD",decimals:18,address:"0x8d0d000ee44948fc98c9b98a4fa4921476f08b0d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"PEPE",name:"Pepe",decimals:18,address:"0x25d887ce7a35172c62febfd67a1856f20faebb00",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"币安人生",name:"BinanceLife",decimals:18,address:"0x924fa68a0fc644485b8df8abfa0a41c2e7744444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"FLOKI",name:"Floki",decimals:9,address:"0xfb5b838b6cfeedc2873ab27866079ac55363d37e",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"CHEEMS",name:"Cheems",decimals:18,address:"0x0df0587216a4a1bb7d5082fdc491d93d2dd4b413",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"$BANANA",name:"Banana For Scale",decimals:18,address:"0x3d4f0513e8a29669b960f9dbca61861548a9a760",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"BABYDOGE",name:"Baby Doge Coin",decimals:9,address:"0xc748673057861a797275cd8a068abb95a902e8de",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"MUBARAK",name:"Mubarak",decimals:18,address:"0x5c85d6c6825ab4032337f11ee92a72df936b46f6",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"TUT",name:"Tutorial",decimals:18,address:"0xcaae2a2f939f51d97cdfa9a86e79e3f085b799f3",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"BROCCOLI",name:"Broccoli",decimals:18,address:"0x6d5ad1592ed9d6d1df9b93c793ab759573ed6714",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"哈基米",name:"Hajimi",decimals:18,address:"0x82ec31d69b3c289e541b50e30681fd1acad24444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"龙虾",name:"Lobster",decimals:18,address:"0xeccbb861c0dda7efd964010085488b69317e4444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"QQQB",name:"Invesqo QQQ",decimals:18,address:"0x205812cdbed920aff76c6580abd681a46d11efc7",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPCXB",name:"SpaceX",decimals:18,address:"0xbe9d156892e55e7154bcd3cb0fea677f9d3103e1",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPYB",name:"S&P 500 ETF",decimals:18,address:"0x7138b48df7d98d7e3cc221bfe7192d0a178182d8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"CRCLB",name:"Circle",decimals:18,address:"0x80f3d493ebce97e343c53d29a137942416b4ffc0",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"MUB",name:"Micron",decimals:18,address:"0xcdf2f3e0fa43c47a6662a91c9e4a7c5f69762699",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"TSLAB",name:"Tesla",decimals:18,address:"0x5b1910eaad6450e50f816082aa078c41f10c292f",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"NVDAB",name:"NVIDIA",decimals:18,address:"0x02fca66c1d1afb4e2a7884261eb00f63598a7436",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SNDKB",name:"Sandisk",decimals:18,address:"0x3ee4df61bd4f867e349beae8bfe07bc31b4850fb",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"MSTRB",name:"Strategy",decimals:18,address:"0xe87afb3076aeb0f9b14e368de8145ae6a2826a14",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"GMEB",name:"GameStop",decimals:18,address:"0x46ceefda28dd7207059ed19b0acdc026955bb15c",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"AAPLB",name:"Apple",decimals:18,address:"0x431a3bee82e2ca41e49895cbece5bb0f76a89b7a",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"BNCB",name:"CEA Industries",decimals:18,address:"0x4902c5ebc598265ed2212b559b042de8a5eeec3f",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"}],settings:{maxResources:50}}],qr={configurations:Hr},_r="bsc",ae="USDT",Cs=qr;function Ls(e,t=_r){const o=e.configurations.find(n=>n.chain===t&&n.enabled);if(!o)throw new Error(`AnomaPay does not list network "${t}" as enabled`);return o}const zr=/^0x[0-9a-f]{40}$/i,Kr=(e,t)=>e.toLowerCase().replace(/^0x/,"")===t.toLowerCase().replace(/^0x/,""),Gr=(e,t)=>e.find(o=>Kr(o.address,t)),mt=e=>zr.test(e);function Vr(e){const t=Ls(Cs,e.chain).tokens;return e.tokens.filter(o=>{const n=Gr(t,o.address);return!n||!!n.swapProviders.length!=!!o.swapProviders.length})}function Ds(e){return e.tokens.filter(t=>t.swapProviders.length>0)}function Qr(e){const t=e.tokens.find(o=>o.symbol===ae);if(!t)throw new Error(`${ae} is not listed on ${e.chain}`);return t}const Yn={bnb:"WBNB",비앤비:"WBNB",비엔비:"WBNB",바이낸스코인:"WBNB",binancecoin:"WBNB",이더:"ETH",이더리움:"ETH",ether:"ETH",ethereum:"ETH",테더:"USDT",달러:"USDT",페페:"PEPE",플로키:"FLOKI",베이비도지:"BABYDOGE",침스:"CHEEMS",바나나:"$BANANA",바나나포스케일:"$BANANA",banana:"$BANANA",무바라크:"MUBARAK",브로콜리:"BROCCOLI",튜토리얼:"TUT",하지미:"哈基米",하키미:"哈基米",hajimi:"哈基米",랍스터:"龙虾",lobster:"龙虾",바이낸스라이프:"币安人生",binancelife:"币安人生",금:"XAUM",골드:"XAUM",gold:"XAUM",아노마:"XAN",anoma:"XAN",월드리버티:"WLFI",worldliberty:"WLFI",체인링크:"LINK",링크:"LINK",유니스왑:"UNI",유니:"UNI",에이브:"AAVE",테슬라:"TSLAB",tesla:"TSLAB",엔비디아:"NVDAB",엔비:"NVDAB",nvidia:"NVDAB",애플:"AAPLB",apple:"AAPLB",스페이스x:"SPCXB",스페이스엑스:"SPCXB",spacex:"SPCXB",서클:"CRCLB",써클:"CRCLB",circle:"CRCLB",마이크론:"MUB",micron:"MUB",게임스탑:"GMEB",gamestop:"GMEB",샌디스크:"SNDKB",sandisk:"SNDKB",나스닥:"QQQB",nasdaq:"QQQB",에스앤피:"SPYB",sp500:"SPYB","s&p":"SPYB","s&p500":"SPYB",스트래티지:"MSTRB",마이크로스트래티지:"MSTRB",strategy:"MSTRB",microstrategy:"MSTRB",tsla:"TSLAB",nvda:"NVDAB",aapl:"AAPLB",spcx:"SPCXB",crcl:"CRCLB",mu:"MUB",gme:"GMEB",sndk:"SNDKB",qqq:"QQQB",spy:"SPYB",mstr:"MSTRB",bnc:"BNCB",cea:"BNCB",cea인더스트리:"BNCB"};function jt(e,t){const o=t.trim().toLowerCase();if(!o)return;const n=s=>e.tokens.find(a=>a.symbol.toLowerCase()===s.toLowerCase());return n(o)??n(`$${o}`)??n(Object.hasOwn(Yn,o)&&Yn[o]||"")??e.tokens.find(s=>s.address.toLowerCase()===o)??e.tokens.find(s=>s.name.toLowerCase()===o)}function Xr(e,t){const o=10n**BigInt(t),n=(e%o).toString().padStart(t,"0").replace(/0+$/,"");return`${e/o}${n?`.${n}`:""}`}const zt=(e,t)=>Number(Xr(e,t.decimals)),Zr=e=>Array.from(e,t=>t.toString(16).padStart(2,"0")).join(""),Us=e=>Zr(crypto.getRandomValues(new Uint8Array(e))),Oo=e=>e.replace(/(\.\d*?)0+$/,"$1").replace(/\.$/,""),It=e=>{const[t="",o]=e.split(".");return t.replace(/\B(?=(\d{3})+(?!\d))/g,",")+(o===void 0?"":`.${o}`)},Jr=new Intl.NumberFormat("en-US",{useGrouping:!1,maximumFractionDigits:18}),fo=e=>Jr.format(e),Fo=(e,t)=>Math.floor(e*10**t*(1+1e-12))/10**t,_e=e=>String(e).padStart(2,"0");function Ge(e){return e>0&&e<.01?Oo(e.toFixed(yo(e,2))):It(e.toFixed(2).replace(/\.00$/,""))}function ei(e){return e>0&&e<.01?"<$0.01":`${e<0?"−":""}$${It(Math.abs(e).toFixed(2))}`}const yo=(e,t=4)=>Math.min(18,Math.max(2,t-1-Math.floor(Math.log10(e)))),js=e=>e>0&&Number.isFinite(e)?It(Oo(e.toFixed(yo(e)))):"0";function Je(e){return e>=1e3?It(Math.floor(e).toString()):e>=1?It(Oo(e.toFixed(4))):js(e)}const Ae=e=>js(e).replace(/\.\d$/,"$&0"),gt={cash:e=>Ge(Fo(e,e>0&&e<.01?yo(e,2):2)),amount:e=>Je(e>=1e3||!(e>0)?e:Fo(e,e>=1?4:yo(e))),dollars:e=>ei(e>=.01?Fo(e,2):e)};function Ze(e){const t=It(Oo(Math.abs(e).toFixed(1)));return t==="0"?"0%":`${e>0?"+":"−"}${t}%`}const ti=e=>e.slice(-12),Zt=e=>`${e.slice(0,e.startsWith("0x")?6:4)}…${e.slice(-4)}`,oi="0x1234567890abcdef1234567890abcdef12345678",co={paid:"3 USDT",got:"742,500 PEPE"},Ws=e=>e.replace(/[\s\u200B-\u200D\u2060]/g,""),on={USDT:{emoji:"💵",shelf:"cash"},USDC:{emoji:"💵",shelf:"cash"},USD1:{emoji:"💵",shelf:"cash"},USDe:{emoji:"💵",shelf:"cash"},WBNB:{emoji:"🔶",shelf:"coin",short:"BNB",name:"BNB",ko:"비앤비"},ETH:{emoji:"💎",shelf:"coin",name:"Ethereum",ko:"이더리움"},XAN:{emoji:"🕶️",shelf:"coin",name:"Anoma",ko:"아노마"},XAUM:{emoji:"🥇",shelf:"coin",name:"Gold",ko:"금",named:!0},LINK:{emoji:"🔗",shelf:"coin",name:"Chainlink",ko:"체인링크"},UNI:{emoji:"🦄",shelf:"coin",name:"Uniswap",ko:"유니스왑"},AAVE:{emoji:"👻",shelf:"coin",name:"Aave",ko:"에이브"},WLFI:{emoji:"🦅",shelf:"coin",name:"World Liberty",ko:"월드리버티"},PEPE:{emoji:"🐸",shelf:"meme",name:"Pepe",ko:"페페"},FLOKI:{emoji:"🐕",shelf:"meme",name:"Floki",ko:"플로키"},CHEEMS:{emoji:"🐶",shelf:"meme",name:"Cheems",ko:"침스"},BABYDOGE:{emoji:"🐾",shelf:"meme",name:"Baby Doge",ko:"베이비도지"},$BANANA:{emoji:"🍌",shelf:"meme",short:"BANANA",name:"Banana For Scale",ko:"바나나 포 스케일"},MUBARAK:{emoji:"🌙",shelf:"meme",name:"Mubarak",ko:"무바라크"},TUT:{emoji:"🎓",shelf:"meme",name:"Tutorial",ko:"튜토리얼"},BROCCOLI:{emoji:"🥦",shelf:"meme",name:"Broccoli",ko:"브로콜리"},币安人生:{emoji:"🌴",shelf:"meme",short:"BinanceLife",name:"BinanceLife (币安人生)",ko:"바이낸스라이프"},哈基米:{emoji:"🐱",shelf:"meme",short:"Hajimi",name:"Hajimi (哈基米)",ko:"하지미"},龙虾:{emoji:"🦞",shelf:"meme",short:"Lobster",name:"Lobster (龙虾)",ko:"랍스터"},QQQB:{emoji:"📊",shelf:"stock",name:"Nasdaq 100",ko:"나스닥 100"},SPYB:{emoji:"🏛️",shelf:"stock",name:"S&P 500",ko:"S&P 500"},TSLAB:{emoji:"🚗",shelf:"stock",name:"Tesla",ko:"테슬라"},NVDAB:{emoji:"🎮",shelf:"stock",name:"NVIDIA",ko:"엔비디아"},AAPLB:{emoji:"🍎",shelf:"stock",name:"Apple",ko:"애플"},SPCXB:{emoji:"🚀",shelf:"stock",name:"SpaceX",ko:"스페이스X"},CRCLB:{emoji:"⭕",shelf:"stock",name:"Circle",ko:"서클"},MUB:{emoji:"🧠",shelf:"stock",name:"Micron",ko:"마이크론"},SNDKB:{emoji:"💾",shelf:"stock",name:"Sandisk",ko:"샌디스크"},MSTRB:{emoji:"🟠",shelf:"stock",name:"Strategy",ko:"스트래티지"},GMEB:{emoji:"🕹️",shelf:"stock",name:"GameStop",ko:"게임스탑"},BNCB:{emoji:"🏦",shelf:"stock",name:"CEA Industries",ko:"CEA 인더스트리"}};function it(e,t="en",o){if(mt(e))return{symbol:e,emoji:"🪙",shelf:"coin",short:Zt(e),name:t==="ko"?"목록에 없는 코인":"a coin that is not on the list",named:!1};const n=Object.hasOwn(on,e)?on[e]:void 0,s=n?.short??e,a=(t==="ko"?n?.ko:void 0)??n?.name??o?.name??e,r=n?.shelf??(o?.kind==="bstock"?"stock":"coin");return{symbol:e,emoji:n?.emoji??"🪙",shelf:r,short:s,name:a,named:n?.named??r==="stock"}}const Pe=e=>e.named?e.name:e.short,Fs=(e,t)=>mt(t.symbol)?`${t.name} (${t.short})`:`${t.symbol===ae?Ge(e):Je(e)} ${t.short}`;function Ot(e,t,o="en"){const n=Object.keys(on),s=a=>n.includes(a)?n.indexOf(a):n.length;return Ds(e).map(a=>it(a.symbol,o,a)).filter(a=>a.shelf===t).sort((a,r)=>s(a.symbol)-s(r.symbol))}class ni extends Error{constructor(t){super(`No answer within ${Math.round(t/1e3)} seconds`),this.name="NoAnswer"}}const At=e=>new Promise(t=>void setTimeout(t,e));async function Pn(e,t,o){const n=new AbortController,s=()=>n.abort();let a;const r=new Promise((i,d)=>{a=setTimeout(()=>{d(new ni(e)),s()},e)});try{return await Promise.race([t(n.signal),r])}finally{clearTimeout(a)}}const si=["https://bsc-rpc.publicnode.com","https://bsc-dataseed.bnbchain.org","https://bsc-dataseed1.binance.org"],Ro="https://bnb-mainnet.g.alchemy.com/public",Hn=["https://bsc.rpc.sentio.xyz","https://bsc.api.pocket.network"];class nn extends Error{}async function sn(e,t,o){const n=await Pn(8e3,async a=>{const r=JSON.stringify(t.map((d,c)=>({jsonrpc:"2.0",id:c,...d}))),i=await o(e,{method:"POST",headers:{"content-type":"application/json"},body:r,signal:a});if(i.status===429)throw new nn("a node refused: 429");if(!i.ok)throw new Error(`a node refused: ${i.status}`);return[await i.json()].flat()}),s=n.find(a=>a?.error&&(a.error.code===429||/rate.limit|header not found/i.test(String(a.error.message))));if(s)throw new nn(s.error.message);return t.map((a,r)=>{const i=n.find(d=>d?.id===r);if(!i?.result)throw new Error(i?.error?.message??"a node left an answer out");return i.result})}const Wt="0xcA11bde05977b3631167028862bE2a173976CA11",Rs="0f28c97d",ai="4d2301cc",dt=e=>(typeof e=="number"?e.toString(16):e.replace(/^0x/,"").toLowerCase()).padStart(64,"0"),Ys=(e,t)=>[e,`70a08231${dt(t)}`];function Hs(e){const t=e.map(([s,a])=>dt(s)+dt(64)+dt(a.length/2)+a.padEnd(Math.ceil(a.length/64)*64,"0"));let o=32*t.length;const n=t.map(s=>{const a=dt(o);return o+=s.length/2,a});return`0x252dba42${dt(32)}${dt(t.length)}${n.join("")}${t.join("")}`}function qs(e,t){const o=typeof e=="string"?e.slice(2):"",n=a=>{const r=o.slice(a*64,a*64+64);if(!/^[\da-f]{64}$/i.test(r))throw new Error("a node answered with something else");return Number(BigInt(`0x${r}`))};if(n(2)!==t)throw new Error("a node answered with something else");const s=Array.from({length:t},(a,r)=>{const i=3+n(3+r)/32,d=(i+1)*64,c=d+n(i)*2;if(!(c<=o.length))throw new Error("a node answered with something else");return o.slice(d,c)});return{block:n(0),said:s}}const ri=[{url:Hn[0],most:5},{url:Hn[1],most:50}],_s=192e3,ii=[{every:4e3,times:48},{every:16e3,times:84},{every:_s,times:35}],ci=200;function di(e){const t=n=>Math.floor((e-ci)/n),o=ii.flatMap(({every:n,times:s})=>Array.from({length:s},(a,r)=>(t(n)-r)*n));return[...new Set(o)].filter(n=>n>0).sort((n,s)=>n-s)}const qn=864e5,li=30,ui=(e,{day:t})=>t>0?Math.max(0,e)/Math.sqrt(t*li):void 0;function Mn(e){const{at:t,total:o}=e.at(-1),n=s=>o-e.find(a=>a.at>=t-s).total;return{total:o,day:n(qn),week:n(7*qn)}}function hi(e,t,o){const n=(s,a)=>s&&a&&s.at<a.at?[s,a]:void 0;return{inner:n(e.find(s=>s.at>=t),e.findLast(s=>s.at<=o)),outer:n(e.findLast(s=>s.at<=t),e.find(s=>s.at>=o))}}const zs=(e,t)=>t==="latest"||t%_s===0?e.tokens:[Qr(e)],pi=(e,t)=>Hs([[e.protocolAdapterAddress,"c44956d1"],[Wt,Rs],...zs(e,t).map(o=>Ys(o.address,e.forwarderAddress))]);function mi(e,t,o){const n=zs(t,o),{block:s,said:[a,r,...i]}=qs(e,2+n.length);if(!a)return{block:s};if(a.length!==64||r?.length!==64)throw new Error("a node answered with something else");const d=n.flatMap((c,u)=>i[u]?.length===64?[[c.symbol,Number(zt(BigInt(`0x${i[u]}`),c).toPrecision(5))]]:[]);return{block:s,mark:{at:+`0x${r}`*1e3,total:+`0x${a}`,there:Object.fromEntries(d)}}}const _n=54e4,bi=36e5;class fi{constructor(t,o={}){this.chain=t,this.o=o,this.fetchFn=o.fetchFn??((n,s)=>fetch(n,s)),this.nodes=o.nodes??ri,this.now=o.now??Date.now,this.began=this.now()}known=new Map;of="";last;began;asking;fetchFn;nodes;now;within(t){return this.last&&Math.abs(this.now()-this.last.at)<t?this.last.marks:void 0}get marks(){return this.within(bi)}get countedAt(){return this.last?.at??this.began}async read(){const t=this.within(_n);if(t)return t;this.asking??=this.count().finally(()=>this.asking=void 0);try{return await this.asking}catch(o){if(this.marks)return this.marks;throw o}}async quietly(){return this.within(_n)??await this.handed()??this.marks}async handed(){const t=await this.o.first?.().catch(()=>{});if(t?.length)return this.last={marks:t,at:this.now()},t}async count(){const t=await this.handed();if(t)return t;const o=`${this.chain.protocolAdapterAddress} ${this.chain.forwarderAddress}`;this.of!==o&&this.known.clear(),this.of=o;const[n]=await this.ask(["latest"]),s=n?.mark;if(!s)throw new Error("there is no such contract");this.o.onTime?.(s.at);const a=di(n.block),r=a.filter(c=>!this.known.has(c)),i=new Map([...this.known,...(await this.ask(r)).map(({block:c,mark:u})=>[c,u])]);this.known=new Map(a.map(c=>[c,i.get(c)]));const d=[...this.known.values(),s].filter(c=>c!==void 0);if(d.some((c,u)=>d.slice(Math.max(0,u-1),u).some(y=>c.at<=y.at||c.total<y.total)))throw this.known.clear(),new Error("the counts do not fit together");return this.last={marks:d,at:this.now()},d}async ask(t){let o;for(const{url:n,most:s}of this.nodes){const a=Array.from({length:Math.ceil(t.length/s)},(r,i)=>t.slice(i*s,(i+1)*s));try{return(await Promise.all(a.map(r=>this.askNode(n,r)))).flat()}catch(r){o=r}}throw o}async askNode(t,o){const n=await sn(t,o.map(s=>({method:"eth_call",params:[{to:Wt,data:pi(this.chain,s)},s==="latest"?s:`0x${s.toString(16)}`]})),this.fetchFn);return o.map((s,a)=>{const r=mi(n[a],this.chain,s);if(s!=="latest"&&r.block!==s)throw new Error("a node answered for another block");return r})}}function yi(e){return/^ko\b/i.test(e??"")?"ko":"en"}const oo=new Map;function Jt(e,t){const o=e+JSON.stringify(t),n=oo.get(o);if(n)return n;oo.size>=1e3&&oo.clear();const s=new Intl.DateTimeFormat(e==="ko"?"ko-KR":"en-US",t);return oo.set(o,s),s}const zn=e=>e==="ko"?"Asia/Seoul":"UTC",ht="https://github.com/mycyi1994-hash/BinanceHACK",Ks=`${ht}/security`,Gs=e=>`https://bscscan.com/tx/${e}`,wi=e=>`https://bscscan.com/address/${e}`,wo=.97,gi=1,$i=4,ki=2,Nn=e=>Math.round(e/ki),Yo=20,Vs=5,Ft=100,Qs=30,vi=360,Ai=10,xi=["most","number","soon","alone","size","coin","few","crowd"],Si=(e,t)=>Math.floor(t/e+1e-9);function Ti(e){return e<Ai?{level:e?"possible":"easy",clue:"most",able:e}:void 0}function Pi(e,t){const o=(n,s)=>({level:n,clue:s,minutes:e,others:t});return e<(t===void 0?vi:Qs)?o("easy","soon"):t!==void 0&&t<Vs?o("easy","alone"):t===void 0||t<Ft?o("possible","few"):o("hard","crowd")}const Xs=.1,Zs=e=>e?Math.min(.06,Xs/e):.01,Js=.005,ea=(e,t,o,n)=>{const s=t===1?Js:.001;return e/t>=1-Math.max(s,o)&&e/t<=1+Math.max(s,n)};function Mi({amount:e,cash:t,coin:o,withFee:n},s){const a=e/s,r=Zs(t),i=[1,.75,.5,.25].find(c=>ea(a,c,c===1&&!n?r:0,c<1&&n?r:0)),d=n?r:0;if(i&&!oa(e,d)){if(!(o&&Math.abs(a-1)>Js&&na(e,d)))return{level:"easy",clue:"number",part:i};if(n)return{level:"possible",clue:"number",part:i}}return Math.abs(a-1)<=.1?{level:"possible",clue:"size"}:void 0}function Ni({amount:e,cash:t,coin:o,withFee:n},s,a){const r=Zs(t),i=ea(e/s,1,Math.min(.06,r*(a+1)),0),d=oa(e,n?r:0)||o&&!n&&na(e);return i&&!d?{level:"easy",clue:"number",part:"rest"}:void 0}const an=[10,12,...Array.from({length:18},(e,t)=>15+5*t)],In=e=>10**(Math.floor(Math.log10(e))-1),ta=(e,t,o)=>{const n=e/In(e);return n>=t*(1-1e-9)&&n<=t*(1+o+1e-9)},oa=(e,t=0)=>an.some(o=>ta(e,o,t)),na=(e,t=0)=>ta(e,Math.floor(e/In(e)+1e-6),t);function Bo(e,t,o=!1){if(!(e>0))return 0;const n=In(e),s=e/n+1e-9,a=t?o?Math.floor(s):Math.round(s):o?an.findLast(r=>r<=s):an.reduce((r,i)=>Math.abs(i-s)<Math.abs(r-s)?i:r);return Number((a*n).toPrecision(2))}const sa=(e,t,o)=>Bo(e*(1-Math.max(.03,o?Xs/o:0)),t,!0),go=[5,10,25,50],aa=30,ra=e=>e.kind==="in"?gi:$i;function On(e,t=aa){const o=[...e].sort((r,i)=>r.at-i.at),n=o.slice(-t),s=n.some(r=>r.kind==="in")?void 0:o.findLast(r=>r.kind==="in");if(!s)return n;const a=o.slice(o.indexOf(s)+1,1-t).reduce((r,i)=>r+ra(i),s.gone??0);return[{...s,...a&&{gone:a}},...n.slice(1)]}function eo(e,...t){const o=new Set(t.map(n=>n.hash));return On([...(e??[]).filter(n=>!n.hash||!o.has(n.hash)),...t])}function ia(e,t){const o=new Map(e.map(a=>[a.hash,a])),n=(e.length<aa?void 0:e[1]?.at)??-1/0,s=(a,r)=>a.paid&&!r.paid||a.got&&!r.got;return t.filter(a=>a.at>n&&(!o.has(a.hash)||s(a,o.get(a.hash))))}const pt=e=>e.paid?.symbol===ae?"buy":"sell",$t=e=>e.findLast(t=>t.kind==="trade"),bt=e=>e.kind==="trade"||e.open!==!1,rn=e=>e.kind!=="trade",ca=e=>rn(e)&&e.open===void 0,cn=12e4;function da(e,t,o,n){const{inner:s,outer:a}=hi(e,t,Math.min(o,e.at(-1).at)),r=([c,u])=>u.total-c.total,i=([c,u],y)=>n.reduce((L,x)=>x.at>c.at-y&&x.at<=u.at+y?L+ra(x):L,0),d=([c,u])=>n.reduce((y,L,x)=>L.gone&&u.at>L.at&&c.at<(n[x+1]?.at??1/0)?y+L.gone:y,0);return s?Math.max(0,r(s)-i(s,cn)-d(s)):a&&r(a)-i(a,-cn)<Vs?0:void 0}const la=(e,t)=>(e.got?.symbol===t?e.got.amount:0)-(e.paid?.symbol===t?e.paid.amount:0),Bn=e=>t=>e.reduce((o,n)=>o+la(n,t),0);function Ii(e,t,o,n,s){const a=e.filter(i=>i.there?.[t]!==void 0),r=[a.findLast(i=>i.at<=o),a.find(i=>i.at>=o)].flatMap(i=>{const d=i?.there?.[t];if(!i||d===void 0)return[];const c=n.filter(L=>L.at-cn>i.at||L.at>i.at&&la(L,t)<0),u=s-Bn(c)(t),y=d-u;return y<-.01*u?[]:[Math.max(0,y)]});return r.length?Math.min(...r):void 0}const ua=({paid:e,at:t},o)=>{const n=e&&o(e.symbol,t);return n===void 0?void 0:Si(e.amount,n)},no=e=>e.reduce((t,o)=>t+(o?.amount??0),0),Oi=e=>[e.paid,e.got].find(t=>t?.symbol===ae)?.amount;function Bi(e,t,o,n){const s=[],a=(z,K)=>{if(!z||!bt(z))return;const me=Math.max(0,Math.round((e.at-z.at)/6e4)),R=K(me);R&&s.push({later:e,earlier:z,tie:{minutes:me,...R}})},r=t.filter(bt);a(r.at(-1),z=>z<Qs?{level:"easy",clue:"soon",others:o(r.at(-1).at,e.at)}:void 0);const i=z=>a(z,K=>Pi(K,o(z.at,e.at)));if(e.kind!=="in"&&i(r.findLast(z=>z.kind==="in")),e.kind==="out"&&i(r.findLast(z=>z.kind==="trade")),!e.paid)return s;const{symbol:d,amount:c}=e.paid,u={amount:c,cash:Oi(e),coin:d!==ae,withFee:e.withFee},y=t.filter(z=>z.got?.symbol===d),L=t.filter(z=>z.paid?.symbol===d),x=y.filter(z=>z.at>(L.at(-1)?.at??-1/0));for(const z of[...y.map(K=>[K]),x]){const K=Mi(u,no(z.map(me=>me.got)));for(const me of z)a(me,()=>K)}const G=L.length?Ni(u,no(y.map(z=>z.got))-no(L.map(z=>z.paid)),L.length):void 0;if(G)for(const z of[...y,...L])a(z,()=>({...G,level:d===ae?"possible":"easy"}));if(d!==ae)for(const z of y)a(z,()=>({level:"possible",clue:"coin"}));const J=ua(e,n),H=J===void 0?void 0:Ti(J);if(H){const z=y.filter(bt),K=g=>g.length>0&&no(g.map(f=>f.got))>=Math.min(c,n(d,e.at)),[me,R]=[z.filter(g=>g.kind==="in"),z.filter(g=>g.kind!=="in")],C=[me,...R.map(g=>[g])].filter(K);for(const g of(C.length?C:[z].filter(K)).flat())a(g,()=>H)}return s}const Kn=({tie:e})=>({easy:0,possible:10,hard:20})[e.level]+xi.indexOf(e.clue);function ha(e,t,o,n=()=>{}){const s=e.flatMap((H,z)=>bt(H)?Bi(H,e.slice(0,z),o,n):[]).sort((H,z)=>Kn(H)-Kn(z)),a=new Map(e.map(H=>[H,[]]));for(const H of s)for(const z of[H.later,H.earlier])a.get(z).push(H);const r=(H,z)=>H.later===z?H.earlier:H.later,i=H=>{const z=new Set(H);for(const K of z)for(const me of a.get(K))me.tie.level==="easy"&&z.add(r(me,K));return z},d=H=>{const z=[{s:t,left:H,way:[]}],K=new Set([`${e.indexOf(t)} ${H}`]);for(const{s:me,left:R,way:C}of z){if(me!==t&&rn(me))return C;for(const g of a.get(me)){const[f,M]=[r(g,me),R-{easy:0,possible:1,hard:2}[g.tie.level]],b=`${e.indexOf(f)} ${M}`;M<0||K.has(b)||(K.add(b),z.push({s:f,left:M,way:[...C,g]}))}}},c=i(e.filter(H=>bt(H)&&rn(H))),u=new Map;for(const H of s)H.tie.level==="easy"&&c.has(H.later)&&!u.has(H.later)&&u.set(H.later,H);const y=(H,z)=>{for(const R of z)R.tie.level!=="hard"&&u.set(R.later,R);const K=new Set([t,...z.flatMap(R=>[R.later,R.earlier])]),me=a.get(t).find(R=>R.tie.level==="easy"&&(R.tie.clue==="number"||R.tie.clue==="most"));return{asked:t,level:H,way:z,clues:u,twin:me,more:[...c].filter(R=>R.kind==="trade"&&!K.has(R)).length,able:ua(t,n)}},L=d(0);if(L)return y("easy",L);const x=d(1);if(x)return y("possible",x);const G=[...i([t])].flatMap(H=>a.get(H)).filter(H=>H.tie.clue==="crowd"),[J]=G.sort((H,z)=>H.tie.others-z.tie.others);return J?y("hard",[J]):y("possible",[])}function Ei({level:e,way:t,twin:o}){const n=e==="easy"?t[0]:o;if(!n)return;const{clue:s,part:a}=n.tie;return s==="number"?a===1||a==="rest"?"less":void 0:s==="most"?void 0:"wait"}const Ci=300;function Li(e,t,{marks:o,practice:n,plan:s,have:a=Bn(e)}={}){const r=On(e,Ci),i=r.filter(bt);if(!s&&i.length===0)return;const d=i.slice(i.findLastIndex(R=>R.kind==="in")+1),c=s?void 0:$t(d)??d.at(-1),u=c??{kind:"trade",...s,at:t},y=n?[]:r,L=(R,C)=>o&&da(o,R,C,y),x=(R,C)=>o&&Ii(o,R,C,y,n?0:a(R)),G=ha(c?r:[...r,u],u,L,x),J=[...G.way.flatMap(R=>[R.earlier,R.later]),u].filter(R=>R!==u||c),H=n?[]:["in","out"].filter(R=>J.some(C=>C.kind===R&&ca(C))),z=r.some(R=>R.kind==="in"&&R.open===!1),K=r.findLast(R=>R.kind==="in"&&R.at<=u.at),me=K&&!G.way.some(R=>R.tie.clue==="soon"&&R.earlier===K)?Math.round((u.at-K.at)/6e4):void 0;return{about:c?c.kind==="trade"?"trade":"payment":"now",unsure:H,within:z,since:me,...G}}const ft=e=>Math.max(1,Nn(e)).toLocaleString("en-US"),dn=e=>`about ${ft(e)==="1"?"one deposit, payment or trade":`${ft(e)} deposits, payments and trades`}`,so=e=>{const[t,o]=e<90?[Math.max(1,e),"minute"]:e<2880?[Math.round(e/60),"hour"]:[Math.round(e/1440),"day"];return`${t} ${o}${t>1?"s":""}`},ao=e=>e<90?`${Math.max(1,e)}분`:e<2880?`${Math.round(e/60)}시간`:`${Math.round(e/1440)}일`,pa=({earlier:e,later:t})=>t.kind==="out"?"sent":pt(e)==="buy"&&pt(t)==="sell"?"sold":"traded",xt=({asked:e,able:t,twin:o})=>t!==void 0&&t<Ft&&!o?[e,t]:void 0,$o=({unsure:e,level:t})=>t==="hard"||!e.length?void 0:e.length>1?"both":e[0],rt=e=>e.slice(0,1).toUpperCase()+e.slice(1),ln=e=>e.slice(0,1).toLowerCase()+e.slice(1),ma=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],ba=["일요일","월요일","화요일","수요일","목요일","금요일","토요일"],fa=e=>`${e}${e%10===1&&e!==11?"st":e%10===2&&e!==12?"nd":e%10===3&&e!==13?"rd":"th"}`,Oe={b:{waitCrowd:"Tell me when I am better hidden",keepSome:"Sell nearly all instead",week:"Let a week pass"},over:{trade:(e,t)=>`Your limit is ${e} per buy, and this one is ${t}.`,day:(e,t,o)=>`Your limit is ${e} per day. You have spent ${t} today, and this buy would make it ${o}.`},later:({side:e,amount:t,share:o})=>e==="buy"?`buy${t===void 0?"":` for ${Ge(t)} ${ae}`}`:`sell${o===void 0?"":` ${o>=100?"all":o===50?"half":`${Number(o.toFixed(2))}%`} of it`}`,span:e=>e<.25?"a few hours":e<.75?"about half a day":e<1.5?"about a day":`about ${Math.round(e)} days`,shortened:"Practice is shortened. A real trade takes about a minute.",when:e=>{const t=`${_e(e.hour)}:${_e(e.minute)}`;return e.every==="day"?`every day around ${t}`:e.every==="week"?`every ${ma[e.weekday??1]} around ${t}`:`every month on the ${fa(e.monthday??1)} around ${t}`},eye:{able:({paid:e},t,o)=>{const n=e?.symbol===ae;return t?`At most ${t} other ${t===1?"person":"people"} can have ${o?"had ":""}${n?`that much ${ae}`:"this much of the coin"} in AnomaPay.`:n?`All other users together ${o?"had":"have"} less ${ae} than this in AnomaPay.`:`Nobody else ${o?"had":"has"} this much of the coin in AnomaPay.`},tips:["Wait two days to a week after each deposit, not before every trade.","Trade round amounts such as 5, 10, 25 or 50.","Keep amounts small. Everyone can see how much of each coin is in AnomaPay, so a large amount stands out.","Do not sell or send exactly what you bought, or exactly half of it.","Choose coins that other users have in AnomaPay, too.","Never send money back to the wallet it came from."],verdict:{trade:{easy:"A stranger could easily link your last trade to you.",possible:"A stranger could narrow your last trade down to a few people.",hard:"Going by time and amount, your last trade is hard to link to you."},payment:{easy:"A stranger could easily link your last payment to your deposit.",possible:"A stranger could narrow your last payment down to a few deposits.",hard:"Going by time and amount, your last payment is hard to link to your deposit."},now:{easy:"If you trade now, a stranger could easily link it to you.",possible:"If you trade now, a stranger could narrow it down to a few people.",hard:"If you trade now, time and amount alone would hardly give you away."}},ask:{trade:"Could a stranger link your last trade to you?",payment:"Could a stranger link your last payment to your deposit?",now:"If you traded now, could a stranger link it to you?"},level:{easy:"Yes, easily.",possible:"They could narrow it down to a few people.",hard:"Hardly, going by time and amount."},head:{easy:"Easy to link to you.",possible:"It can be narrowed down to a few people.",hard:"Hard to link to you."},clue:({earlier:e,tie:t})=>{const o=e.kind==="in"?"came in":pt(e)==="buy"?"you bought":"the sale brought";switch(t.clue){case"most":return t.able?`at most ${t.able} other${t.able===1?"":"s"} there could have had this much`:"nobody else there had this much";case"number":return t.part==="rest"?`all that was left ${e.kind==="in"?"of what came in":"after an earlier trade"}`:`${{1:"exactly as much as",.75:"three quarters of what",.5:"half of what",.25:"a quarter of what"}[t.part]} ${o}`;case"size":return`about as much as ${o}`;case"coin":return"the same coin as in an earlier trade";default:return`${so(t.minutes)} after ${{in:"the deposit",trade:"another trade",out:"a payment"}[e.kind]}${t.clue==="alone"?", almost no other users in between":""}`}},why:e=>{const t=$o(e);return Oe.eye.reason(e)+(t?` ${Oe.eye.inside[t]}`:"")},inside:{in:"If your money came from another AnomaPay account, a stranger cannot see that it came in.",out:"If the money went to another AnomaPay account, a stranger cannot see that it left.",both:"If the money only went between AnomaPay accounts, a stranger cannot see that."},reason:e=>{const{about:t,unsure:o,within:n,way:[s,...a]}=e,r=xt(e);if(!s)return n?"Your money came from another AnomaPay account. When it was put into that one cannot be seen from here.":"I have not seen money come in, so I cannot compare.";const{earlier:i,later:d,tie:c}=s,u=t!=="now",y=so(c.minutes),L=u?"In between, other users made":"Since the money went in, other users have made";if(c.clue==="crowd")return`${L} ${dn(c.others)}. ${r?Oe.eye.able(...r,u):"Only those that could be mistaken for yours hide you."}`;if(i.kind==="trade"&&d.kind==="out"&&t==="trade")return c.clue==="number"||c.clue==="size"||c.clue==="most"?`What it brought was paid out${o.includes("out")?"":" to an address"} afterwards.`:`${y} later money was paid out${o.includes("out")?"":" to an address"}.`;if(a.length||i.kind!=="in"){const x=`that ${i.kind==="in"?"deposit":i.kind==="out"?"payment":pt(i)==="buy"?"purchase":"sale"} ${a.every(G=>G.tie.level==="easy")?"is easy to link to you":"can be narrowed down to a few people"}`;return c.clue==="most"?`${Oe.eye.able(d,c.able,u)} ${c.able?rt(x):`So everyone can tell that ${Oe.eye.same(s)}, and ${x}`}.`:`It ${u?"was":"would be"} ${Oe.eye.clue(s)}, and ${x}.`}switch(c.clue){case"most":return`${Oe.eye.able(d,c.able,u)} Waiting does not help against that${d.paid?.symbol===ae?", a smaller amount does":""}.`;case"number":return`It ${u?"took":"would take"} ${Oe.eye.clue(s)}. A number like that can be found again, however long you wait.`;case"soon":return u?`It came only ${y} after the money went in.`:`The money went in only ${y} ago.`;case"alone":return u?`It came ${y} after the money went in, and as far as I can count, almost nobody else used AnomaPay in between.`:`The money went in ${y} ago, and as far as I can count, almost nobody else has used AnomaPay since.`;case"few":return c.others===void 0?`How many other users ${u?"were active in between":"have been active since the money went in"} is not known right now.`:`${L} only ${dn(c.others)}. That is not many.`;default:return`It ${u?"was":"would be"} ${Oe.eye.clue(s)}, and that is a hint.`}},more:e=>e===1?"One other trade is easy to link to you.":`${e} other trades are easy to link to you.`,same:e=>({sold:"buyer and seller are the same person",traded:"both trades are by the same person",sent:"the payment and that trade are by the same person"})[pa(e)],twin:e=>`${e.tie.clue==="most"?Oe.eye.able(e.later,0,!1).slice(0,-1):`This is ${Oe.eye.clue(e)}`}, so everyone can tell that ${Oe.eye.same(e)}.`,short:e=>{const{level:t,way:o,twin:n}=e,s=n&&t!=="easy"?Oe.eye.twin(n):"",[a]=o;if(!a)return[s,""];const r=Oe.eye.head[t];return t==="hard"?[r,s?`But ${ln(s)}`:xt(e)?Oe.eye.able(...xt(e),!1):""]:[r,[Oe.eye.provided(e),s||Oe.eye.brief(a)].filter(Boolean).join(" ")]},provided:e=>{const t=$o(e);return t?{in:"Only if your money came from an ordinary address.",out:"Only if the money went to an ordinary address.",both:"Only if ordinary addresses were at the other end."}[t]:""},brief:e=>{const{earlier:t,later:o,tie:n}=e;return n.clue==="most"?Oe.eye.able(o,n.able,!1):t.kind!=="in"||n.clue==="number"||n.clue==="size"?`${rt(Oe.eye.clue(e))}.`:n.clue==="soon"?`The money went in only ${so(n.minutes)} ago.`:n.clue==="alone"?"Almost nobody else has used AnomaPay since the money went in.":n.others===void 0?"Other users since then cannot be counted right now.":`Only about ${ft(n.others)} deposits, payments and trades by others since the money went in.`},unreal:e=>`If this were real money${e===void 0?"":`, put in ${so(e)} ago`}:`,supposed:(e,t)=>`${Oe.eye.unreal(t)} ${ln(e)}`}},Gn=({paid:e},t)=>e?.symbol===ae?`다른 이용자들이 AnomaPay에 넣어 둔 ${ae}를 다 합쳐도 이보다 ${{now:"적습니다.",then:"적었습니다.",so:"적어서"}[t]}`:`이 코인을 이만큼 가진 다른 이용자가 AnomaPay에 ${{now:"없습니다.",then:"없었습니다.",so:"없어서"}[t]}`,Ee={b:{waitCrowd:"더 잘 숨을 때 알림 받기",keepSome:"거의 전부 팔기",week:"일주일 뒤로 건너뛰기"},over:{trade:(e,t)=>`지금 한도는 한 번에 ${e}인데, 이번 주문은 ${t}입니다.`,day:(e,t,o)=>`지금 한도는 하루에 ${e}입니다. 오늘 이미 ${t}를 썼고, 이번 것까지 하면 ${o}가 됩니다.`},later:({side:e,amount:t,share:o})=>e==="buy"?`${t===void 0?"":`${Ge(t)} ${ae}로 `}구매`:`${o===void 0?"":`${o>=100?"전부":o===50?"절반":`${Number(o.toFixed(2))}%`} `}판매`,span:e=>e<.25?"몇 시간":e<.75?"12시간쯤":e<1.5?"하루쯤":`${Math.round(e)}일쯤`,shortened:"연습이라 짧게 줄였습니다. 진짜 거래는 1분쯤 걸립니다.",when:e=>{const t=`${_e(e.hour)}:${_e(e.minute)}`;return e.every==="day"?`매일 ${t}쯤`:e.every==="week"?`매주 ${ba[e.weekday??1]} ${t}쯤`:`매달 ${e.monthday??1}일 ${t}쯤`},eye:{able:(e,t,o)=>`${o?"그때 ":""}${t?`AnomaPay에 ${e.paid?.symbol===ae?`${ae}를`:"이 코인을"} 이만큼 ${o?"가지고 있던":"가진"} 다른 이용자는 많아야 ${t}명입니다.`:Gn(e,o?"then":"now")}`,tips:["입금하면 이틀에서 일주일쯤 두었다가 거래하세요. 입금할 때마다 한 번만 기다리면 됩니다.","5, 10, 25, 50처럼 딱 떨어지는 수로 거래하세요.","금액을 작게 하세요. AnomaPay에 있는 돈은 누구나 볼 수 있어서, 큰 금액은 눈에 띕니다.","팔거나 보낼 때, 산 수량 그대로나 딱 절반은 피하세요.","다른 이용자들도 AnomaPay에 가지고 있는 코인을 고르세요.","돈이 온 지갑으로는 되돌려 보내지 마세요."],verdict:{trade:{easy:"마지막 거래는 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"마지막 거래는 누가 했는지 남이 몇 사람으로 좁힐 수 있습니다.",hard:"마지막 거래는 시각과 금액만으로는 누가 했는지 알기 어렵습니다."},payment:{easy:"마지막 송금은 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"마지막 송금은 누가 했는지 남이 몇 사람으로 좁힐 수 있습니다.",hard:"마지막 송금은 시각과 금액만으로는 누가 했는지 알기 어렵습니다."},now:{easy:"지금 거래하면 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"지금 거래하면 누가 했는지 남이 몇 사람으로 좁힐 수 있습니다.",hard:"지금 거래해도 시각과 금액만으로는 누가 했는지 알기 어렵습니다."}},ask:{trade:"마지막 거래를 누가 했는지 남이 알 수 있을까요?",payment:"마지막 송금을 누가 했는지 남이 알 수 있을까요?",now:"지금 거래하면 누가 했는지 남이 알 수 있을까요?"},level:{easy:"네, 쉽게 알 수 있습니다.",possible:"몇 사람으로 좁힐 수 있습니다.",hard:"시각과 금액만으로는 알기 어렵습니다."},head:{easy:"누군지 남이 쉽게 알 수 있습니다.",possible:"누군지 남이 몇 사람으로 좁힐 수 있습니다.",hard:"누군지 남이 알기 어렵습니다."},clue:({earlier:e,tie:t})=>{const o=e.kind==="in"?"들어온 금액":pt(e)==="buy"?"산 수량":"판매 금액",n=o==="산 수량"?"수량":"금액";switch(t.clue){case"most":return t.able?`이만큼 가진 다른 이용자는 많아야 ${t.able}명`:"이만큼 가진 다른 이용자가 없음";case"number":return t.part==="rest"?`${e.kind==="in"?"들어온 금액에서":"앞선 거래 뒤"} 남은 것 전부`:`${o}${{1:" 그대로",.75:"의 4분의 3",.5:"의 딱 절반",.25:"의 4분의 1"}[t.part]}`;case"size":return`${o}과 비슷한 ${n}`;case"coin":return"전에 거래한 것과 같은 코인";default:return`${{in:"입금",trade:"다른 거래",out:"송금"}[e.kind]} ${ao(t.minutes)} 뒤${t.clue==="alone"?", 다른 이용자가 거의 없던 때":""}`}},why:e=>{const t=$o(e);return Ee.eye.reason(e)+(t?` ${Ee.eye.inside[t]}`:"")},inside:{in:"다른 AnomaPay 계좌에서 온 돈이라면, 들어온 것이 남에게 보이지 않습니다.",out:"다른 AnomaPay 계좌로 보낸 돈이라면, 나간 것이 남에게 보이지 않습니다.",both:"AnomaPay 계좌끼리 주고받은 돈이라면 남에게 보이지 않습니다."},reason:e=>{const{about:t,unsure:o,within:n,way:[s,...a]}=e,r=xt(e);if(!s)return n?"다른 AnomaPay 계좌에서 온 돈입니다. 그 계좌에 언제 들어갔는지는 여기서 알 수 없습니다.":"들어온 돈을 본 적이 없어서 비교할 수 없습니다.";const{earlier:i,later:d,tie:c}=s,u=t!=="now",y=ao(c.minutes),L=u?"그사이":"돈이 들어간 뒤로";if(c.clue==="crowd")return`${L} 다른 이용자들의 입금, 송금, 거래가 ${ft(c.others)}건쯤 있었습니다. ${r?Ee.eye.able(...r,u):"그중 비슷해 보이는 것만 숨는 데 도움이 됩니다."}`;if(i.kind==="trade"&&d.kind==="out"&&t==="trade")return c.clue==="number"||c.clue==="size"||c.clue==="most"?`그 거래로 받은 돈이 그 뒤${o.includes("out")?"에":" 어떤 주소로"} 나갔습니다.`:`${y} 뒤에${o.includes("out")?"":" 어떤 주소로"} 돈이 나갔습니다.`;if(a.length||i.kind!=="in"){const x=`그 ${i.kind==="in"?"입금은":i.kind==="out"?"송금은":pt(i)==="buy"?"구매는":"판매는"} 누가 했는지 남이 ${a.every(G=>G.tie.level==="easy")?"쉽게 알 수 있습니다":"몇 사람으로 좁힐 수 있습니다"}.`;return c.clue==="most"?`${Ee.eye.able(d,c.able,u)} ${c.able?"":`그래서 ${Ee.eye.same(s)}은 누구나 알 수 있고, `}${x}`:`${Ee.eye.clue(s)}입니다. ${x}`}switch(c.clue){case"most":return`${Ee.eye.able(d,c.able,u)} 기다려도 달라지지 않습니다.${d.paid?.symbol===ae?" 금액을 줄여야 합니다.":""}`;case"number":return`${Ee.eye.clue(s)}입니다. 그런 숫자는 아무리 오래 기다려도 다시 찾아낼 수 있습니다.`;case"soon":return u?`돈이 들어가고 겨우 ${y} 뒤였습니다.`:`돈이 들어간 지 겨우 ${y} 됐습니다.`;case"alone":return u?`돈이 들어가고 ${y} 뒤였는데, 세어 보니 그사이 AnomaPay를 쓴 다른 이용자가 거의 없습니다.`:`돈이 들어간 지 ${y} 됐고, 세어 보니 그 뒤로 AnomaPay를 쓴 다른 이용자가 거의 없습니다.`;case"few":return c.others===void 0?`${L} 다른 이용자가 얼마나 있었는지 지금은 알 수 없습니다.`:`${L} 다른 이용자들의 입금, 송금, 거래는 ${ft(c.others)}건쯤밖에 없었습니다.`;default:return`${Ee.eye.clue(s)}이라서 단서가 됩니다.`}},more:e=>`다른 거래 ${e}건은 누가 했는지 남이 쉽게 알 수 있습니다.`,same:e=>({sold:"산 사람과 판 사람이 같다는 것",traded:"두 거래를 같은 사람이 했다는 것",sent:"그 거래를 한 사람이 보냈다는 것"})[pa(e)],twin:e=>{const t=Ee.eye.clue(e);return`${e.tie.clue==="most"?Gn(e.later,"so"):`${t}${/전부$|그대로$/.test(t)?"라서":"이라서"}`}, ${Ee.eye.same(e)}은 누구나 알 수 있습니다.`},short:e=>{const{level:t,way:o,twin:n}=e,s=n&&t!=="easy"?Ee.eye.twin(n):"",[a]=o;if(!a)return[s,""];const r=Ee.eye.head[t];return t==="hard"?[r,s?`다만 ${s}`:xt(e)?Ee.eye.able(...xt(e),!1):""]:[r,[Ee.eye.provided(e),s||Ee.eye.brief(a)].filter(Boolean).join(" ")]},provided:e=>{const t=$o(e);return t?{in:"보통 주소에서 온 돈일 때만 그렇습니다.",out:"보통 주소로 보낸 돈일 때만 그렇습니다.",both:"보통 주소와 주고받은 돈일 때만 그렇습니다."}[t]:""},brief:e=>{const{earlier:t,later:o,tie:n}=e;return n.clue==="most"?Ee.eye.able(o,n.able,!1):t.kind!=="in"||n.clue==="number"||n.clue==="size"?`${Ee.eye.clue(e)}입니다.`:n.clue==="soon"?`돈이 들어간 지 ${ao(n.minutes)}밖에 안 됐습니다.`:n.clue==="alone"?"돈이 들어간 뒤로 다른 이용자가 거의 없습니다.":n.others===void 0?"그 뒤로 다른 이용자가 얼마나 있었는지 지금은 알 수 없습니다.":`돈이 들어간 뒤로 다른 이용자들의 입금, 송금, 거래는 ${ft(n.others)}건쯤밖에 없었습니다.`},unreal:e=>`${e===void 0?"":`${ao(e)} 전에 넣은 `}진짜 돈이라면:`,supposed:(e,t)=>`${Ee.eye.unreal(t)} ${e}`}},Ce={en:Oe,ko:Ee},ya={maxPerTrade:100,maxPerDay:300,stopLossPct:10,takeProfitPct:50},un={maxPerTrade:[30,50,100,300],maxPerDay:[100,300,500,1e3],stopLossPct:[5,10,20,30],takeProfitPct:[20,50,100,200]},wa=(e,t)=>Object.hasOwn(un,e)&&(t===null||typeof t=="number"&&t>0&&(e==="stopLossPct"?t<100:t<=1e6));function Di(e,t){const o=t.normalize("NFKC").trim().toLowerCase().replace(/(?<=\d),(?=\d{3}(?!\d))/g,""),[,n,s,a]=/^(?:[-+−]\s?)?(\$?)\s?(\d+(?:\.\d+)?)\s?(%|\$|usdt|usd|dollars?|bucks?|percent|pct|달러|불|퍼센트|프로)?$/.exec(o)??[];if(s===void 0)return;const r=a!==void 0&&/^(?:%|percent|pct|퍼센트|프로)$/.test(a);return(e==="maxPerTrade"||e==="maxPerDay"?r:n!==""||a!==void 0&&!r)?void 0:Number(s)}function Vn(e,t,o){const n=(s,a)=>a!==null&&s-a>.001;if(n(t,e.maxPerTrade))return{rule:"maxPerTrade",limit:e.maxPerTrade};if(n(o+t,e.maxPerDay))return{rule:"maxPerDay",limit:e.maxPerDay}}const Qn=1e-9,Ui=.05;function ji(e,t,o){const n=[];for(const s of t){const a=o(s.symbol);if(a===void 0||s.amount<=0||s.cost<Ui)continue;const r=s.amount*a,i=(r/s.cost-1)*100,d={symbol:s.symbol,cost:s.cost,value:r,changePct:i};e.stopLossPct!==null&&!s.alerted&&i<=Qn-e.stopLossPct?n.push({line:"stop",...d}):e.takeProfitPct!==null&&!s.cheered&&i>=e.takeProfitPct-Qn&&n.push({line:"profit",...d})}return n}function Wi(e,t,o){return t.flatMap(n=>{const s=o(n.symbol);if(s===void 0||n.cost<=0)return[];const a=(n.amount*s/n.cost-1)*100;return n.alerted&&a>-(e.stopLossPct??0)/2?[{symbol:n.symbol,line:"stop"}]:n.cheered&&a<(e.takeProfitPct??0)/2?[{symbol:n.symbol,line:"profit"}]:[]})}function Rt(e,t){const o=e.filter(a=>a.symbol!==t.symbol),n=e.find(a=>a.symbol===t.symbol)??{symbol:t.symbol,amount:0,cost:0};if(t.side==="buy")return[...o,{symbol:t.symbol,amount:n.amount+t.amount,cost:n.cost+t.cash,alerted:!1,cheered:!1}];const s=Math.max(0,n.amount-t.amount);return s<=n.amount*1e-9?o:[...o,{...n,amount:s,cost:n.cost*(s/n.amount)}]}const ga=10*6e4,Fi={account:void 0,cash:0,trail:void 0,syncedAt:void 0,extent:void 0,waitingTold:void 0,going:void 0,waitForCrowd:void 0,waitLonger:void 0,putOff:void 0,unsaid:void 0},Ri=50,Yi=7*864e5;class Hi{data={users:{},orders:{}};leaving=[];save(){}settle(){}wasOff(t){return!1}erase(){return!0}meet(t){const o=this.user(t);return this.has(t)||(this.data.users[String(t)]=o,this.save()),o}user(t){return(this.has(t)?this.data.users[String(t)]:void 0)??{id:t,rules:{...ya},cash:0,positions:[],spent:[]}}update(t,o){const n=this.user(t);return o(n),this.has(t)&&this.save(),n}has(t){return Object.hasOwn(this.data.users,String(t))}whenLeaving(t){this.leaving.push(t)}remove(t){delete this.data.users[String(t)];for(const o of Object.values(this.data.orders))o.userId===t&&delete this.data.orders[o.id];for(const o of this.leaving)o(t);return this.erase()}dropAccount(t){for(const o of Object.values(this.data.orders))o.userId===t&&!o.practice&&delete this.data.orders[o.id];return Object.assign(this.user(t),Fi,{positions:[]}),this.erase()}users(){return Object.values(this.data.users)}putOrder(t){if(!this.has(t.userId))return;this.data.orders[t.id]=t;const o=Object.values(this.data.orders).filter(n=>n.userId===t.userId&&n.id!==t.id).sort((n,s)=>s.createdAt-n.createdAt);for(const{id:n}of o.slice(Ri-1))delete this.data.orders[n];this.save()}dropOldOrders(t){const o=Object.values(this.data.orders).filter(n=>t-n.createdAt>Yi);if(o.length){for(const{id:n}of o)delete this.data.orders[n];this.save()}}order(t){return Object.hasOwn(this.data.orders,t)?this.data.orders[t]:void 0}count(t,o=1){this.data.counts={...this.data.counts,[t]:this.counted(t)+o}}counted(t){return this.data.counts?.[t]??0}get settings(){return this.data.settings}keepSettings(t){this.data.settings=t,this.save()}awaits(t){return(this.user(t).going??[]).some(o=>o.state==="handed"||o.state==="going"||o.state==="unknown")}pending(t){return Object.values(this.data.orders).filter(o=>o.userId===t&&o.status==="pending")}updateOrder(t,o){const n=this.order(t);n&&(o(n),this.save())}}const qi=()=>Us(9),Xn=()=>Us(4),Ke="+",En=(e,t)=>({buttons:[[e,t]],yes:e.data,no:t.data}),$a=e=>[...e].reduce((t,o)=>t+(/\p{Script=Hangul}|\p{Extended_Pictographic}/u.test(o)?2:1),0);function hn(e){const t=[];for(const o of e){const n=t.at(-1);n?.length===1&&[...n,o].every(s=>$a(s.text)<=18)?n.push(o):t.push([o])}return t}const _i=(e,t)=>Array.from({length:Math.ceil(e.length/t)},(o,n)=>e.slice(n*t,(n+1)*t)),ka=(e,t)=>Promise.race([Promise.resolve(t).catch(()=>{}),new Promise(o=>void setTimeout(()=>o(void 0),e).unref?.())]),St=ga/6e4,Tt=e=>`██████ (${e})`,le=e=>`${Ge(e)} USDT`,he=e=>Z(e.shelf==="stock"?`${e.name} (${e.symbol})`:e.short===e.name?e.short:`${e.name} (${e.short})`),ko=(e,t)=>Z(Fs(e,t)),vo=e=>$a(Pe(e))>12?e.short:Pe(e),va=e=>e.slice(0,3).map(t=>Z(Pe(t))).join(", "),Re=e=>`${gt.cash(e)} USDT`,Ao=(e,t)=>Z(`${gt.amount(e)} ${t.short}`),Pt=e=>le(Math.ceil(e*100*(1-1e-12))/100),Kt=e=>e<.02?Number((e*100).toPrecision(2)):Math.round(e*100),lt=e=>Ze(Math.abs(e)).replace("+",""),Aa=(e,{symbol:t})=>/\d/.test(e)||["en","ko"].flatMap(o=>[t,it(t,o).short,it(t,o).name]).some(o=>e.toLowerCase().includes(o.toLowerCase())),xo={en:"My disk does not take the change at the moment, so an older copy is still there. I try again every minute until it is gone.",ko:"지금 제 디스크에 쓸 수가 없어서 예전 사본이 아직 남아 있습니다. 지워질 때까지 1분마다 다시 해 보겠습니다."},Mt={en:e=>`1. In the wallet: Settings → Manage accounts → Open another account.
2. Open ${e?"the old one":"this one"} again: Settings → Other accounts on this phone.
3. Press “Send”, choose “My other account on this phone” and send everything, coin by coin.`,ko:e=>`1. 지갑에서 설정 → 계좌 관리 → 새 계좌 하나 더 만들기를 누르세요.
2. 설정 → 이 폰의 다른 계좌에서 ${e?"전에 쓰던":"이"} 계좌를 다시 여세요.
3. “보내기”를 누르고 “이 폰의 내 다른 계좌”를 골라, 코인을 하나씩 전부 보내세요.`},zi=300*864e5,pn=(e,t,o,n=e)=>Jt(o,{timeZone:t,...n-e>zi&&{year:"numeric"},month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(e),Ki=(e,t,o,n)=>t?pn(e,t,o,n):`<tg-time unix="${Math.floor(e/1e3)}" format="Dt">${pn(e,"UTC",o,n)} UTC</tg-time>`,Gi=(e,t,o)=>Jt(o,{timeZone:t,timeZoneName:"long"}).formatToParts(e).find(n=>n.type==="timeZoneName").value,So={en:`

Try <code>buy $10 PEPE</code>, <code>sell all PEPE</code> or <code>balance</code>.`,ko:`

<code>페페 10달러 사</code>, <code>페페 전부 팔아</code>, <code>잔고</code>처럼 보내 보세요.`},ut=({paid:e,got:t})=>`${rt(Z(e))} → ${Z(t)}`,st={b:{...Ce.en.b,tryIt:"🧪 Try it with pretend money",openReal:"Open a real account",otherLang:"한국어",buy:"Buy",sell:"Sell",balance:"Balance",eye:"What others see",alerts:"Price alerts",plans:"Scheduled buys",add:"Deposit",out:"Send",more:"More",settings:"Settings",help:"Help",wallet:"Open my wallet",menu:"← Menu",back:"← Back",practiceOn:"🧪 Practice",practiceOff:"Leave practice",topUp:"+100 pretend USDT",approve:"Approve",approveOnPhone:"Approve in my wallet",cancel:"Cancel",again:"Try again",words:"Write down my 24 words",moveIn:"Move it into my hidden account",openDeposit:"Open the deposit screen",openSend:"Open the send screen",eyeOnPhone:"Open in my wallet",search:"Find my address",publicRecord:"Public record",chart:"Chart",sellAll:"Sell all",sellHalf:"Sell half",keep:"Keep it",skip:"Skip this time",buyNow:"Buy now",onceMore:"Buy once more",stopPlan:"Delete this schedule",alertMe:"Alert me instead",newAlert:"+ New alert",newPlan:"+ New scheduled buy",memes:"Memecoins",stocks:"Stocks",coins:"Coins",all:"All",most:"Nearly all",tradeList:"What can I trade?",changeLimit:"Change my limits",lines:"When a coin falls or rises",perTrade:"Per buy",perDay:"Per day",fall:"When it falls",rise:"When it rises",noLimit:"No limit",off:"Off",cover:"Cover amounts",uncover:"Show amounts openly",stopWaiting:"Stop waiting",waitMore:"Tell me again then",putOff:"Open the order I put off",notNow:"Not now",wasMe:"It was me",notMe:"That was not me",forget:"Delete everything",myData:"Delete my data",yes:"Yes, that is right",no:"No",up:e=>`Up ${e}%`,down:e=>`Down ${e}%`,claudeNow:"Ask Claude",claudeNo:"No, thanks",claudeOn:"Let Claude help",claudeOff:"Stop asking Claude",questions:"Questions",moreQuestions:"More questions",history:"Open my history"},buyFor:e=>`Buy for ${le(e)}`,planFor:e=>`Schedule ${le(e)}`,practiceTag:`🧪 <i>Practice</i>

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

<i>Unofficial and open source, not made by Anoma, AnomaPay, Binance or Telegram. The bot takes no fee; AnomaPay does.</i>`,unclear:`I did not understand that.${So.en}`,noWord:e=>`“${Z(e)}” is not a coin on AnomaPay’s list, and not a word I know.${So.en}`,noAddress:(e,t)=>`${Z(e)} is not the address of a coin on AnomaPay’s list, so there is nothing to trade there.${t?`

If it belongs to somebody you want to pay, open “Send” in your wallet and paste it.`:""}`,noLink:"I do not know the coin behind that link, so it is probably not on AnomaPay’s list. To be sure, type its name.",noToken:e=>`${e?`“${Z(e)}” is not`:"That is not"} on AnomaPay’s list, so it cannot be traded there.`,notTradable:e=>`${Z(e)} can be held and sent inside AnomaPay, but not traded there right now.`,cashToken:"USDT is the money you trade with. Which coin would you like to buy or sell?",noAmount:"How much? For example <code>buy $10 PEPE</code> spends 10 USDT, and <code>alert PEPE -10%</code> waits for a 10% fall.",oneAtATime:`One order at a time, please: one coin, bought with USDT or sold for USDT.

For example <code>sell all PEPE</code>, and when that is done <code>buy $20 Tesla</code>.`,onlyUsdt:"All amounts are in USDT. One USDT is about one dollar, so <code>buy $10 PEPE</code> spends about 10 dollars.",onlyTimes:`I can ask you to buy one coin for a fixed amount, every day, every week or every month (from the 1st to the 28th). Nothing else runs on a schedule.

<code>buy $5 BNB every day at 9</code>
<code>buy $20 Tesla every Monday at 8pm</code>
<code>buy $50 gold every month on the 15th</code>`,alone:"I never trade by myself. I can tell you when a price is reached, and then you decide. Type for example <code>alert BNB above 1000</code>.",unsure:e=>`<b>Did I read that right?</b>

${e}`,wish:{buy:(e,t)=>`Buy ${he(e)} for ${le(t)}`,sell:(e,t)=>`Sell ${t>=1?"all":`${Number((t*100).toFixed(1))}%`} of your ${he(e)}`},oddWords:e=>`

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

For your own records, or for taxes, you can copy it there as a table.`},aboutCoin:(e,t)=>`${e.emoji} <b>${he(e)}</b>
${t===void 0?"No price at the moment":`Price now ${Ae(t)} USDT`}

${e.shelf==="stock"?`A token, not the share itself. Anoma says that each is backed by one real share, kept by a custodian.

`:""}I can tell you the price, and when it moves. Whether it is worth buying is for you to decide.`,list:(e,t,o)=>`<b>What you can trade</b>

<b>Memecoins</b>
${e}

<b>Stock tokens</b>
${t}

<b>Coins</b>
${o}

You buy and sell everything with USDT on BNB Chain.`,pickCoin:e=>`<b>What would you like to buy${e===void 0?"":` for ${le(e)}`}?</b>
Tap one, or paste the contract address of a coin.`,pickAlertCoin:"🔔 <b>Which coin should I watch?</b>",pickWay:(e,t)=>`${e.emoji} <b>${he(e)}</b>

Shall I tell you when it has risen by ${t}%, or when it has fallen by ${t}%?`,pickAlertLine:(e,t)=>`${e.emoji} <b>${he(e)}</b>
Price now ${Ae(t)} USDT

How far must it move before I tell you? Tap one, or type a price or a percentage.`,pickPlanCoin:"🗓️ <b>What would you like to buy regularly?</b>",pickPlanAmount:e=>`${e.emoji} <b>${he(e)}</b>

How much each time? Tap an amount, or type your own.`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${le(t)} of ${he(e)}</b>

How often should I ask? For another time, type for example <code>buy $${Ge(t)} ${Z(e.short)} every Friday at 21:30</code>.`,orMany:(e,t,o)=>`

I read ${Je(t)} as USDT. ${Je(t)} ${Z(e.short)} would cost about ${le(o)}.`,soMany:(e,t,o)=>`

${Je(t)} ${Z(e.short)} would cost about ${le(o)}. I take orders in USDT${o/t<5?"":", and you can buy less than one"}.`,pickAmount:(e,t,o,n="")=>`${e.emoji} <b>${he(e)}</b>
${t===void 0?"":`Price now ${Ae(t)} USDT
`}You have ${Re(o)} to spend${n}

How much would you like to spend? Tap an amount, or type your own. Round ones are common, so they stand out less.`,dayUsedUp:(e,t,o,n)=>`${e.emoji} <b>${he(e)}</b>${t===void 0?"":`
Price now ${Ae(t)} USDT`}

Your limit is ${le(o)} per day, and you have spent ${le(n)} today. You can buy again tomorrow, or change the limit.`,pickSell:e=>`<b>What would you like to sell${e===void 0?"":e>=1?" all of":` ${Number((e*100).toFixed(1))}% of`}?</b>`,nothingToSell:"You have nothing to sell yet.",noneTraded:"What you have cannot be sold through me right now: it is not on my list of the coins that AnomaPay trades. It stays in your account. Your wallet has the newest list.",soMuch:(e,t)=>`

${e} is ${t>1?"more than you have":t<.001?"less than 0.1% of that":`about ${Kt(t)}% of that`}.`,pickShare:(e,t,o,n="")=>`${e.emoji} <b>${he(e)}</b>
You have ${Ao(t,e)}${o===void 0?"":`, worth ${Re(o)}`}${n}

How much would you like to sell? Tap one, or type for example 30%.

Exactly what you bought, or half of it, is easy to recognise, so I round the amount. Only “All” stays exact: to hide better, choose “Nearly all”.`,notHeld:e=>`You have no ${he(e)}.`,buyCard:(e,t,o,n,s)=>`<b>Buy ${he(e)} with ${le(t)}</b>

${e.emoji} about ${ko(o,e)}
Price ${Ae(n)} USDT

Nothing is bought until you approve${s?" in your wallet":""}. You have ${St} minutes.`,sellCard:(e,t,o,n,s,a)=>`<b>Sell ${o>=1?"all":`${Kt(o)}% of`} your ${he(e)}</b>

${e.emoji} ${ko(t,e)}${o>=1?"":" (rounded)"}
💵 about ${le(n)}${s===void 0?"":`
${Ze(s)} compared with what you paid`}

Nothing is sold until you approve${a?" in your wallet":""}. You have ${St} minutes.`,paused:"AnomaPay has paused its service on BNB Chain for now. Your money is where it was. Please try again later.",noPrice:(e,t)=>t?`I have had no price for ${he(e)} since ${t}. Please try again later.`:`I could not get a price for ${he(e)} just now. Please try again in a moment.`,crumb:e=>`What you have of ${he(e)} is worth less than AnomaPay’s fee of about 0.03 USDT. A trade would leave nothing of it.`,tooLittle:(e,t)=>`You have ${Re(e)} to spend, and this order needs ${Pt(t)}.`,overTrade:(e,t)=>Ce.en.over.trade(le(e),Pt(t)),overDay:(e,t,o)=>Ce.en.over.day(le(e),le(t),Pt(o)),noOrder:"No order was made. ",noPlan:"Nothing was scheduled. ",orderGone:"I cannot find that order.",orderClosed:"That order is already closed.",orderExpired:`The ${St} minutes are over and the price may have moved. Try again to get a new one.`,orderChanged:"Your balance or your limits changed after I showed this order, so it was not made.",approveOnPhone:"Real orders are approved in your wallet: press the button under the order.",cancelled:"Cancelled. Nothing was traded.",cancelledRest:"Cancelled. What you approved before that is already on its way, though, and cannot be stopped. I will tell you here when it is done.",sent:(e,t)=>`📨 <b>Your order is on its way</b>
${fe(st.step[t==="buy"?"buying":"selling"](e))}

AnomaPay is now hiding who traded. That takes about a minute. You can close the wallet: I will tell you here when it is done.`,unknownOutcome:(e,t,o)=>`⏳ <b>No result yet for your order</b>
${fe(st.step[t==="buy"?"buying":"selling"](e))}

<b>Please do not order it again.</b> It could happen twice. Your money is not lost: either the trade went through, or your account is as it was.

${o?"AnomaPay did take the order. I will tell you here as soon as I can see how it ended.":"The connection broke while the order was being sent to AnomaPay, so it may or may not have arrived. I keep checking and will tell you here how it turned out."}`,failed:(e,t,o)=>`⚠️ <b>Your ${t==="buy"?"purchase":"sale"} did not go through</b>
${fe(he(e))}${o?`

${Aa(o,e)?fe(Z(o)):Z(o)}`:""}`,step:{buying:e=>`Buying ${he(e)}`,selling:e=>`Selling ${he(e)}`,sending:e=>`Sending ${Z(e)}`,adding:e=>`Moving ${Z(e)} into your hidden account`},lost:(e,t,o=!1)=>`⚠️ <b>No sign of it after ${t} minutes</b>
${fe(e)}

${o?"It most likely did not go out. But a payment has no time limit and can still go out late, so look into the history in your wallet before you send it again.":"I treat it as not done and have stopped waiting. Your balance shows what you really have."}`,done:e=>`✅ <b>Your ${e==="buy"?"purchase":"sale"} is done</b>`,receipt:(e,t)=>fe(ut(e)+(t===void 0?"":`, ${Ze(t)} compared with what you paid`)),watched:(e,t)=>{const o=[e!==null&&`falls ${e}%`,t!==null&&`rises ${t}%`].filter(Boolean).join(" or ");return o&&`

🔔 I will tell you when it ${o}.`},cashLeft:(e,t)=>`
AnomaPay fee: ${fe(e)}
Left to spend: ${fe(Re(t))}`,inPublic:(e,t=!1,o="")=>`

👁️ ${e?"What others would see of a real trade":"What others see"}
<blockquote>Coin, amount, time: public
Trader: ${Tt("hidden")}${t?`
An ordinary bot: your address`:""}</blockquote>${o}${t&&e?`
<i>${Ce.en.shortened}</i>`:""}`,chartNote:"<i>If you open the chart, DexScreener sees your IP address and which coin you look at.</i>",recordNote:"<i>If you open the public record, BscScan sees your IP address and which trade you look at.</i>",elsewhere:(e,t,o)=>`❓ <b>A ${e==="buy"?"purchase":"sale"} was made${o?" while I was off":""}. Was that you?</b>
${fe(ut(t))} (fee included)

${o?st.whileOff:st.notThroughMe}`,swapped:(e,t)=>`❓ <b>Coins were swapped${t?" while I was off":""}. Was that you?</b>
${fe(ut(e))} (fee included)

${t?st.whileOff:st.notThroughMe}`,whileOff:"I was not running at that time, so your wallet could not tell me about it. If that was you, all is well. <b>If not, press the button below.</b>",notThroughMe:"This was done with your account but not through me, perhaps on another device. If that was you, all is well. <b>If not, press the button below at once.</b>",wasMe:"All right. I keep watching.",notMe:`⚠️ <b>Then somebody else knows your 24 words. Move your money now.</b>

${Mt.en()}`,arrived:(e,t,o,n)=>`💵 <b>Now in your hidden account</b>
${fe(le(e)+(Math.abs(t-e)<.01?"":`. You have ${Re(t)} to spend.`))}

👁️ ${n?"A stranger can see that this money came in. If you trade right away, that trade is":"If it came from an ordinary address, a stranger can see that. A trade right away is then"} easy to link to you. After two days to a week it is hard to tell.`+(o?`

<b>Last of 3 steps:</b> your first trade. Shall I tell you when you are better hidden?`:""),arrivedCoin:(e,t)=>`📥 <b>${t==="nothing"?"An unknown coin":"A coin"} has arrived</b>
${fe(rt(Z(e)))}

`+{price:"To tell you about gain and loss, I count it as bought at the price of this moment.",name:"I could not get a price for it just now, so I cannot tell you about gain and loss.",nothing:"I cannot say what it is called, how much it is or what it is worth. If you do not know where it came from, leave it alone."}[t],sentOut:(e,t)=>`✅ <b>Your payment went through</b>
${fe(rt(Z(e)))}

👁️ ${t?"A stranger can see the amount and the address it went to. No record says that it came from you, but if the amount matches a deposit or a sale of yours, they can guess.":"A stranger cannot see who paid whom, or how much."}`,leftUnasked:(e,t)=>`${t?"❓ <b>Money was sent while I was off. Was that you?</b>":"⚠️ <b>Did you send this money?</b>"}

${fe(rt(Z(e)))} left your hidden account, and your wallet ${t?"could not tell me about it":"did not tell me about it"}. If you sent it yourself, all is well.

<b>If not, somebody else knows your 24 words. Move your money now.</b>
${Mt.en()}`,waiting:e=>`📥 <b>Your deposit has arrived</b>

${fe(le(e))} is still at your deposit address, where everyone can see it. Move it into your hidden account on the next screen.`,deposit:e=>`➕ <b>Deposit</b>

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

<i>Read ${n} minutes ago</i>`:""}`,soonBought:e=>`What you just bought (${Z(Pe(e))}) usually shows up here within a minute.`,soonSold:"The money from your sale usually shows up here within a minute.",cashLine:e=>`💵 Cash: ${Re(e)}`,holding:(e,t,o,n)=>`${e.emoji} ${Z(Pe(e))}: ${o===void 0?`${Ao(t,e)} (no price right now)`:`${Re(o)}${n===void 0?"":`, ${Ze(n)}`}`}`,nameless:e=>`${e.emoji} ${e.short}: not on my list of coins, so I cannot say how much it is`,eye:{...Ce.en.eye,but:e=>`Even so: ${ln(e)}`,title:"👁️ <b>What others see</b>",nothing:"Nothing about you is public yet.",estimate:e=>`<i>${e?`A rule of thumb from ${e.toLocaleString("en-US")} hidden records of others`:"A rule of thumb"}. It can be wrong.</i>`,canFind:"What a stranger can find",couldFind:"With real money, a stranger could find",line:(e,t)=>`
• ${e}  ${t}`,in:(e,t)=>t?`${Z(e)} came in`:`an address put in ${Z(e)}`,out:(e,t)=>t?`${Z(e)} went out`:`an address was paid ${Z(e)}`,onlyIf:{in:"if from an ordinary address",out:"if to an ordinary address"},trade:(e,t)=>`${ut(e)}${t?" (fee included)":""}`,now:"right now",atAddress:e=>`${le(e)} at your deposit address`,left:e=>`
… and ${e} more. The wallet shows them all.`,hidden:`

Trader, balance: ${Tt("hidden")}`,practice:`

<i>Practice never reaches the public record.</i>`,better:`<blockquote expandable><b>To hide better</b>
${Ce.en.eye.tips.map(e=>`• ${e}`).join(`
`)}

I count records, not people: one busy person can leave many.</blockquote>`},search:{result:e=>(e?`🔎 <b>Your address is in this record</b>

That should never happen: anyone can tell that your last trade was yours. Please stop trading here and tell us:
${Ks.replace("https://","")}`:`🔎 <b>Your address is not in this record</b>

I read the whole public record of your last trade, and your deposit address is not in it.`)+`

I got the record from a public server. It knows that somebody looked at this trade, not who. If you open the record yourself, BscScan sees your IP address.`,silent:`🔎 <b>I could not look just now</b>

No public server has answered. Please try again in a moment.`},waitCrowdSet:(e,t)=>`🔔 <b>I will tell you when you are better hidden</b>

I wait until enough other users have used AnomaPay.${e===void 0?" How long that takes cannot be said right now.":` At a guess, that takes ${Ce.en.span(e)}.`} After that I will wait up to 12 more hours, so that nobody can work out when I told you.${t?`

I will bring your order back then.`:""}`,notWaiting:"All right. I am not waiting any more.",goodMoment:(e,t,o,n)=>`👁️ <b>You are ${t?"well":"better"} hidden now</b>

Since your money came in, other users have made ${dn(e)}. `+(t?"Going by the time, a trade is hard to link to you now.":`If you trade now, a stranger could still narrow it down to a few people. ${o===void 0?"The longer you wait, the harder it gets.":`It should be hard to tell in ${Ce.en.span(o)}.`}`)+(n?`

The order you put off: ${fe(n)}`:""),noCount:e=>`👁️ <b>I cannot tell yet when you will be better hidden</b>

Since ${e} no public server has answered me, so I cannot count how much other users have used AnomaPay. I keep trying and will tell you once I know.

If you do not want to wait for that: the more time between your deposit and a trade, the better. A day is much better than an hour.`,late:e=>`<i>That was on ${e}. I could not tell you sooner.</i>`,stop:(e,t,o,n,s)=>`📉 <b>A coin is down ${s}% or more</b>
${fe(`${he(e)} is down ${lt(t)} since you bought it. You paid ${le(o)}, now it is worth ${le(n)}.`)}

Sell? Nothing is sold until you approve.

You can change the ${s}% in the settings.`,profit:(e,t,o,n,s)=>`📈 <b>A coin is up ${s}% or more</b>
${fe(`${he(e)} is up ${lt(t)} since you bought it. You paid ${le(o)}, now it is worth ${le(n)}.`)}

Take the profit? Nothing is sold until you approve.

You can change the ${s}% in the settings.`,kept:e=>`${he(e)} stays. I will stay quiet about it until the price has come halfway back, or you buy more.`,alerts:(e,t,o)=>{const n=[t!==null&&`falls ${t}%`,o!==null&&`rises ${o}%`].filter(Boolean).join(" or ");return`🔔 <b>Price alerts</b>

${e.length?`${e.join(`
`)}

Tap one below to delete it.`:"None yet."}

To add one, type <code>alert BNB above 1000</code> or <code>alert PEPE -10%</code>.${n&&`

I also tell you when a coin you bought ${n}.`}`},alertLine:(e,t,o)=>`${e.emoji} ${Z(Pe(e))} ${t} ${Ae(o)} USDT`,alertShort:(e,t,o)=>`${vo(e)} ${t} ${Ae(o)}`,alertHead:`🔔 <b>I will tell you when it happens</b>

`,alertSet:(e,t,o)=>`${e}

Now ${Ae(t)} USDT. ${lt(o)==="0%"?"It is almost there.":`It has to ${o>0?"rise":"fall"} another ${lt(o)}.`}`,ofCost:(e,t)=>` That is ${e}% ${t} what you paid.`,alertPassed:(e,t)=>`${he(e)} is already there: ${Ae(t)} USDT.`,alertFar:(e,t,o)=>`${e.emoji} <b>${he(e)}</b>

${Ae(t)} USDT is far away from the price now, ${Ae(o)} USDT. Is that the price you mean?`,untraded:`

AnomaPay does not trade this coin at the moment.`,alertHit:(e,t,o,n)=>`🔔 <b>${Z(Pe(e))} reached ${Ae(t)} USDT</b>

Now ${Ae(o)} USDT, ${Ze(n)} since you set this alert.

Nothing was traded.`,later:Ce.en.later,laterAsk:e=>`${rt(st.later(e))}?`,laterSet:e=>`When the price is there, I will ask you: <b>${st.laterAsk(e)}</b>
Nothing is traded until you approve.`,laterDue:(e,t,o,n,s)=>`🔔 <b>${Z(Pe(e))} reached ${Ae(t)} USDT</b>

Now ${Ae(o)} USDT, ${Ze(n)} since you asked.

${fe(st.laterAsk(s))} Nothing is ${s.side==="buy"?"bought":"sold"} until you approve.`,blind:(e,t)=>`⚠️ <b>I cannot watch some prices</b>
${fe(`${va(e)}${e.length>3?` and ${e.length-3} more`:""}`)}

No price has come in since ${t}. Until it is back, I cannot send you price alerts or tell you when a coin you bought has fallen or risen a lot. After that I go on watching by myself.`,tooManyAlerts:e=>`I keep up to ${e} alerts. Please delete one first.`,when:Ce.en.when,plans:e=>`🗓️ <b>Scheduled buys</b>

${e.length?`${e.join(`
`)}

Tap one below to delete it.`:"None yet."}

To add one, type <code>buy $5 BNB every day at 9</code> or <code>buy $20 Tesla every Monday at 8pm</code>.

I only ask. Every buy still needs your approval.`,planLine:(e,t,o)=>`${e.emoji} ${le(t)} of ${Z(Pe(e))}, ${o}`,planShort:(e,t,o)=>`${vo(e)} ${le(t)}, ${o.every==="day"?"daily":o.every==="week"?(ma[o.weekday??1]??"").slice(0,3):fa(o.monthday??1)} ${_e(o.hour)}:${_e(o.minute)}`,planSet:(e,t,o,n)=>`🗓️ <b>I will ask you when it is time</b>

${e}
First time: ${t}${o?` (${Z(o)})`:""}, or up to an hour later.${n}

Every buy still needs your approval.

👁️ The same amount at the same time, again and again, can be recognised as one person’s. So I ask at another minute each time. Change the amount now and then, too.`,countInUtc:`

I count in UTC until you have opened the wallet once. After that I count in your own time.`,planDue:(e,t,o,n)=>`🗓️ <b>Time for your scheduled buy</b>
${fe(`${e.emoji} ${le(t)} of ${he(e)}${n===void 0?"":`. Price now ${Ae(n)} USDT`}`)}
${rt(o)}

Nothing is bought until you approve.`,planUntraded:e=>`🗓️ <b>Time for your scheduled buy, but it is not possible right now</b>
${fe(e)}

AnomaPay does not trade this coin at the moment. I will ask again next time.`,planMissed:(e,t)=>`🗓️ <b>A scheduled buy was missed</b>
${fe(e)}

Nothing was bought. I could not ask you on ${t}. I will ask again next time.`,planSkipped:"Skipped. I will ask again next time.",planGoing:"This scheduled buy is already on its way. I will tell you here when it is done.",planDone:e=>`This scheduled buy is already done: ${e}. I will ask again next time.`,planStopped:"Deleted. I will not ask for this one again.",tooManyPlans:e=>`I keep up to ${e} scheduled buys. Please delete one first.`,limit:e=>e===null?"no limit":le(e),settings:e=>`⚙️ <b>Settings</b>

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

${xo.en}`)+`

Your account and your money are still in your wallet. If you want me to watch it again, switch that on in the wallet’s settings.`,notWatching:e=>`<b>I no longer watch your account</b>

I deleted its view-only keys, so I can neither read your balance nor warn you.${e?"":` ${xo.en}`}

These keys cannot be changed. If you think that somebody copied them before, open a new account in the wallet’s settings and move your money there. You can switch me on again there, too.`,profile:{short:"Trade on BNB Chain without showing your address. Everyone sees the trade, not who made it. Unofficial, open source.",about:`Everyone sees the trade. Not who made it.

• Trades run inside AnomaPay, so the public record never says who traded
• The key that moves money stays on your phone. The bot can only look
• It speaks first: price alerts, scheduled buys, and when a coin you bought falls or rises a lot
• Try everything with pretend money

Unofficial open-source project, not made by Anoma, AnomaPay or Binance.`,commands:{start:"Menu",buy:"Buy",sell:"Sell",balance:"What I have",stranger:"What others see",alerts:"Price alerts",plans:"Scheduled buys",settings:"Limits and other settings",practice:"Practice with pretend money",language:"English / 한국어",help:"What you can type",forget:"Delete what the bot knows about me"},menuButton:"Wallet"}},at={b:{...Ce.ko.b,tryIt:"🧪 가짜 돈으로 해 보기",openReal:"진짜 계좌 만들기",otherLang:"English",buy:"구매",sell:"판매",balance:"잔고",eye:"남이 보는 것",alerts:"가격 알림",plans:"예약 구매",add:"입금",out:"보내기",more:"더 보기",settings:"설정",help:"도움말",wallet:"내 지갑 열기",menu:"← 메뉴",back:"← 뒤로",practiceOn:"🧪 연습",practiceOff:"연습 끝내기",topUp:"가짜 돈 100 USDT 더",approve:"승인",approveOnPhone:"지갑에서 승인하기",cancel:"취소",again:"다시 해 보기",words:"24개 단어 적어 두기",moveIn:"비공개 계좌로 옮기기",openDeposit:"입금 화면 열기",openSend:"보내기 화면 열기",eyeOnPhone:"지갑에서 보기",search:"내 주소 찾아보기",publicRecord:"공개 기록",chart:"차트",sellAll:"전부 판매",sellHalf:"절반 판매",keep:"그냥 두기",skip:"이번은 건너뛰기",buyNow:"지금 구매",onceMore:"한 번 더 구매",stopPlan:"예약 지우기",alertMe:"사지 말고 알림만",newAlert:"+ 알림 추가",newPlan:"+ 예약 추가",memes:"밈코인",stocks:"주식 토큰",coins:"코인",all:"전부",most:"거의 전부",tradeList:"살 수 있는 것 보기",changeLimit:"한도 바꾸기",lines:"내릴 때·오를 때 알림",perTrade:"한 번에",perDay:"하루에",fall:"내릴 때",rise:"오를 때",noLimit:"제한 없음",off:"끄기",cover:"금액 가리기",uncover:"금액 그대로 보이기",stopWaiting:"기다리지 않기",waitMore:"그때 다시 알림 받기",putOff:"미뤄 둔 주문 열기",notNow:"지금은 안 함",wasMe:"내가 보냈습니다",notMe:"내가 한 것이 아닙니다",forget:"모두 지우기",myData:"내 정보 지우기",yes:"네, 맞습니다",no:"아니요",up:e=>`${e}% 오르면`,down:e=>`${e}% 내리면`,claudeNow:"Claude에게 묻기",claudeNo:"묻지 않기",claudeOn:"Claude 도움 켜기",claudeOff:"Claude 도움 끄기",questions:"자주 묻는 것",moreQuestions:"다른 질문",history:"거래 내역 열기"},buyFor:e=>`${le(e)}어치 구매`,planFor:e=>`${le(e)}로 예약하기`,practiceTag:`🧪 <i>연습</i>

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

<i>비공식 오픈소스 프로젝트입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 이 봇이 받는 수수료는 없고, AnomaPay 수수료는 따로 있습니다.</i>`,unclear:`무슨 뜻인지 모르겠습니다.${So.ko}`,noWord:e=>`“${Z(e)}”: AnomaPay 목록에 있는 코인도 아니고, 제가 아는 말도 아닙니다.${So.ko}`,noAddress:(e,t)=>`${Z(e)}: AnomaPay 목록에 있는 코인의 주소가 아니라서 거래할 수 없습니다.${t?`

돈을 보낼 사람의 주소라면, 지갑에서 “보내기”를 열고 붙여 넣으세요.`:""}`,noLink:"그 링크가 어떤 코인인지 모르겠습니다. AnomaPay 목록에 없는 코인일 것입니다. 확실히 하려면 코인 이름을 적어 주세요.",noToken:e=>`${e?`“${Z(e)}”: `:""}AnomaPay 목록에 없어서 거래할 수 없습니다.`,notTradable:e=>`${Z(e)}: AnomaPay 안에 두거나 보낼 수는 있지만, 지금은 거래할 수 없습니다.`,cashToken:"USDT는 거래할 때 쓰는 돈입니다. 어떤 코인을 사거나 팔까요?",noAmount:"얼마나 할까요? <code>페페 10달러 사</code>는 10 USDT어치를 사고, <code>페페 10% 내리면 알려줘</code>는 10% 내리기를 기다립니다.",oneAtATime:`주문은 한 번에 하나씩만 받습니다. 코인 하나를 USDT로 사거나, 팔아서 USDT로 받습니다.

예: <code>페페 전부 팔아</code>, 끝나면 <code>테슬라 20달러 사</code>`,onlyUsdt:"금액은 모두 USDT입니다. 1 USDT는 약 1달러라서, <code>페페 10달러 사</code>는 10달러쯤 쓰는 주문입니다.",onlyTimes:`예약은 코인 하나를 정한 금액만큼 매일, 매주, 매달(1일~28일) 사는 것만 됩니다. 때가 되면 살지 물어봅니다.

<code>매일 9시 비앤비 5달러 사줘</code>
<code>매주 월요일 저녁 8시 테슬라 20달러 사줘</code>
<code>매달 15일 금 50달러 사줘</code>`,alone:"저는 혼자서 사고팔지 않습니다. 가격이 되면 알려 드릴 수는 있습니다. 그때 직접 정하시면 됩니다. 예: <code>비앤비 1000 넘으면 알려줘</code>",unsure:e=>`<b>이렇게 읽은 것이 맞나요?</b>

${e}`,wish:{buy:(e,t)=>`${he(e)} ${le(t)}어치 구매`,sell:(e,t)=>`${he(e)} ${t>=1?"전부":`${Number((t*100).toFixed(1))}%`} 판매`},oddWords:e=>`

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

세금 신고처럼 기록이 필요할 때는 거기서 표로 복사할 수 있습니다.`},aboutCoin:(e,t)=>`${e.emoji} <b>${he(e)}</b>
${t===void 0?"지금 가격 없음":`지금 가격 ${Ae(t)} USDT`}

${e.shelf==="stock"?`주식 그 자체가 아니라 토큰입니다. Anoma의 설명으로는 토큰마다 진짜 주식 한 주를 수탁 기관이 보관합니다.

`:""}가격과 그 움직임은 알려 드릴 수 있지만, 사도 좋은지는 직접 정하셔야 합니다.`,list:(e,t,o)=>`<b>거래할 수 있는 것</b>

<b>밈코인</b>
${e}

<b>주식 토큰</b>
${t}

<b>코인</b>
${o}

모두 BNB Chain의 USDT로 사고팝니다.`,pickCoin:e=>`<b>${e===void 0?"":`${le(e)}로 `}무엇을 살까요?</b>
하나를 누르거나, 코인의 컨트랙트 주소를 붙여 넣으세요.`,pickAlertCoin:"🔔 <b>어떤 코인을 지켜볼까요?</b>",pickWay:(e,t)=>`${e.emoji} <b>${he(e)}</b>

${t}% 오르면 알려 드릴까요, ${t}% 내리면 알려 드릴까요?`,pickAlertLine:(e,t)=>`${e.emoji} <b>${he(e)}</b>
지금 가격 ${Ae(t)} USDT

얼마나 움직이면 알려 드릴까요? 하나를 누르거나, 가격이나 %를 적어 주세요.`,pickPlanCoin:"🗓️ <b>무엇을 정기적으로 살까요?</b>",pickPlanAmount:e=>`${e.emoji} <b>${he(e)}</b>

한 번에 얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요.`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${he(e)} ${le(t)}어치</b>

얼마나 자주 물어볼까요? 다른 시간은 <code>매주 금요일 밤 9시 ${Z(Pe(e))} ${Ge(t)}달러 사줘</code>처럼 보내면 됩니다.`,orMany:(e,t,o)=>`

숫자만 적으셔서 USDT로 읽었습니다. ${Z(e.short)} ${Je(t)}개라면 약 ${le(o)}입니다.`,soMany:(e,t,o)=>`

${Z(e.short)} ${Je(t)}개는 약 ${le(o)}입니다. 주문은 USDT 금액으로 ${o/t<5?"받습니다":"받고, 1개보다 적게도 살 수 있습니다"}.`,pickAmount:(e,t,o,n="")=>`${e.emoji} <b>${he(e)}</b>
${t===void 0?"":`지금 가격 ${Ae(t)} USDT
`}쓸 수 있는 돈 ${Re(o)}${n}

얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요. 딱 떨어지는 금액은 다른 이용자들도 많이 써서 덜 눈에 띕니다.`,dayUsedUp:(e,t,o,n)=>`${e.emoji} <b>${he(e)}</b>${t===void 0?"":`
지금 가격 ${Ae(t)} USDT`}

지금 한도는 하루에 ${le(o)}이고, 오늘 ${le(n)}를 썼습니다. 내일 다시 살 수 있고, 한도를 바꿔도 됩니다.`,pickSell:e=>`<b>무엇을 ${e===void 0?"":e>=1?"전부 ":`${Number((e*100).toFixed(1))}% `}팔까요?</b>`,nothingToSell:"아직 팔 것이 없습니다.",noneTraded:"가지고 계신 코인은 지금 저를 통해 팔 수 없습니다. 제가 아는 AnomaPay 거래 목록에 없는 코인입니다. 코인은 계좌에 그대로 있습니다. 가장 새로운 목록은 지갑에 있습니다.",soMuch:(e,t)=>`

${e}: ${t>1?"가진 것보다 많습니다":t<.001?"가진 것의 0.1%도 안 됩니다":`가진 것의 약 ${Kt(t)}%입니다`}.`,pickShare:(e,t,o,n="")=>`${e.emoji} <b>${he(e)}</b>
가진 양 ${Ao(t,e)}${o===void 0?"":`, 지금 ${Re(o)}`}${n}

얼마나 팔까요? 하나를 누르거나, 30%처럼 적어 주세요.

산 수량 그대로나 딱 절반을 팔면 남이 알아보기 쉬워서, 딱 떨어지는 수량으로 맞춰 드립니다. “전부”만은 맞출 수 없으니, 더 잘 숨으려면 “거의 전부”를 고르세요.`,notHeld:e=>`${he(e)}: 가지고 있지 않습니다.`,buyCard:(e,t,o,n,s)=>`<b>${le(t)}로 ${he(e)} 구매</b>

${e.emoji} 약 ${ko(o,e)}
가격 ${Ae(n)} USDT

${s?"지갑에서 ":""}승인하기 전에는 사지 않습니다. ${St}분 동안 승인할 수 있습니다.`,sellCard:(e,t,o,n,s,a)=>`<b>${he(e)} ${o>=1?"전부":`${Kt(o)}%`} 판매</b>

${e.emoji} ${ko(t,e)}${o>=1?"":" (딱 떨어지게)"}
💵 약 ${le(n)}${s===void 0?"":`
구매가보다 ${Ze(s)}`}

${a?"지갑에서 ":""}승인하기 전에는 팔지 않습니다. ${St}분 동안 승인할 수 있습니다.`,paused:"AnomaPay가 지금 BNB Chain 서비스를 멈춰 두었습니다. 돈은 그대로 있습니다. 나중에 다시 해 주세요.",noPrice:(e,t)=>t?`${he(e)}: ${t}부터 가격이 들어오지 않습니다. 나중에 다시 해 주세요.`:`${he(e)} 가격을 지금 가져오지 못했습니다. 잠시 뒤 다시 해 주세요.`,crumb:e=>`${he(e)}: 가진 것이 AnomaPay 수수료(0.03 USDT쯤)만큼도 안 됩니다. 거래해도 남는 것이 없습니다.`,tooLittle:(e,t)=>`쓸 수 있는 돈은 ${Re(e)}인데 이 주문은 ${Pt(t)}입니다.`,overTrade:(e,t)=>Ce.ko.over.trade(le(e),Pt(t)),overDay:(e,t,o)=>Ce.ko.over.day(le(e),le(t),Pt(o)),noOrder:"주문을 넣지 않았습니다. ",noPlan:"예약하지 않았습니다. ",orderGone:"그 주문을 찾지 못했습니다.",orderClosed:"이미 끝난 주문입니다.",orderExpired:`${St}분이 지나 가격이 바뀌었을 수 있습니다. 다시 하면 새 가격으로 보여 드립니다.`,orderChanged:"주문을 보여 드린 뒤에 잔고나 한도가 바뀌어서 이 주문은 넣지 않았습니다.",approveOnPhone:"진짜 주문은 지갑에서 승인합니다. 주문 아래 버튼을 눌러 주세요.",cancelled:"취소했습니다. 아무것도 거래하지 않았습니다.",cancelledRest:"취소했습니다. 다만 그 전에 승인하신 것은 이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.",sent:(e,t)=>`📨 <b>주문이 나갔습니다</b>
${fe(at.step[t==="buy"?"buying":"selling"](e))}

지금 AnomaPay가 거래한 사람을 가리는 작업을 하고 있습니다. 1분쯤 걸립니다. 지갑은 닫아도 됩니다. 끝나면 여기로 알려 드립니다.`,unknownOutcome:(e,t,o)=>`⏳ <b>주문 결과를 기다립니다</b>
${fe(at.step[t==="buy"?"buying":"selling"](e))}

<b>다시 주문하지 마세요.</b> 같은 거래가 두 번 될 수 있습니다. 돈은 사라지지 않습니다. 거래가 됐거나, 아니면 계좌가 그대로입니다.

${o?"AnomaPay가 주문을 받은 것까지는 확인했습니다. 어떻게 끝났는지 보이는 대로 여기로 알려 드립니다.":"AnomaPay에 보내다가 연결이 끊겨서, 도착했을 수도 있고 아닐 수도 있습니다. 계속 확인하고, 어떻게 됐는지 여기로 알려 드립니다."}`,failed:(e,t,o)=>`⚠️ <b>${t==="buy"?"사지":"팔지"} 못했습니다</b>
${fe(he(e))}${o?`

${Aa(o,e)?fe(Z(o)):Z(o)}`:""}`,step:{buying:e=>`${he(e)} 구매`,selling:e=>`${he(e)} 판매`,sending:e=>`${Z(e)} 보내기`,adding:e=>`비공개 계좌로 ${Z(e)} 옮기기`},lost:(e,t,o=!1)=>`⚠️ <b>${t}분이 지나도 확인되지 않습니다</b>
${fe(e)}

${o?"나가지 않았을 가능성이 큽니다. 하지만 송금에는 시간 제한이 없어 늦게라도 나갈 수 있습니다. 다시 보내기 전에 지갑의 거래 내역을 먼저 확인해 주세요.":"안 된 것으로 보고 그만 기다립니다. 실제로 가진 것은 잔고에서 볼 수 있습니다."}`,done:e=>`✅ <b>${e==="buy"?"구매":"판매"}가 끝났습니다</b>`,receipt:(e,t)=>fe(ut(e)+(t===void 0?"":`, 구매가보다 ${Ze(t)}`)),watched:(e,t)=>{const o=[e!==null&&`${e}% 내리`,t!==null&&`${t}% 오르`].filter(Boolean).join("거나 ");return o&&`

🔔 ${o}면 알려 드립니다.`},cashLeft:(e,t)=>`
AnomaPay 수수료 ${fe(e)}
남은 돈 ${fe(Re(t))}`,inPublic:(e,t=!1,o="")=>`

👁️ ${e?"진짜 거래였다면 남이 볼 것":"남이 보는 것"}
<blockquote>코인, 금액, 시각: 누구나 볼 수 있음
거래한 사람: ${Tt("가려짐")}${t?`
보통 봇이었다면: 내 지갑 주소`:""}</blockquote>${o}${t&&e?`
<i>${Ce.ko.shortened}</i>`:""}`,chartNote:"<i>차트를 열면 DexScreener가 IP 주소와 어떤 코인을 봤는지 알게 됩니다.</i>",recordNote:"<i>공개 기록을 열면 BscScan이 IP 주소와 어떤 거래를 봤는지 알게 됩니다.</i>",elsewhere:(e,t,o)=>`❓ <b>${o?"제가 꺼져 있는 동안":"제가 모르는"} ${e==="buy"?"구매":"판매"}가 있었습니다. 직접 하셨나요?</b>
${fe(ut(t))} (수수료 포함)

${o?at.whileOff:at.notThroughMe}`,swapped:(e,t)=>`❓ <b>${t?"제가 꺼져 있는 동안":"제가 모르는"} 거래가 있었습니다. 직접 하셨나요?</b>
${fe(ut(e))} (수수료 포함)

${t?at.whileOff:at.notThroughMe}`,whileOff:"그때 제가 꺼져 있어서 지갑이 저에게 알리지 못했습니다. 직접 하셨다면 괜찮습니다. <b>아니라면 아래 버튼을 누르세요.</b>",notThroughMe:"저를 거치지 않고 이 계좌로 한 거래입니다. 다른 기기에서 하셨을 수 있습니다. 직접 하셨다면 괜찮습니다. <b>아니라면 바로 아래 버튼을 누르세요.</b>",wasMe:"알겠습니다. 계속 지켜보겠습니다.",notMe:`⚠️ <b>그렇다면 누군가 24개 단어를 알아낸 것입니다. 지금 돈을 옮기세요.</b>

${Mt.ko()}`,arrived:(e,t,o,n)=>`💵 <b>돈이 비공개 계좌에 들어왔습니다</b>
${fe(le(e)+(Math.abs(t-e)<.01?"":`. 쓸 수 있는 돈은 모두 ${Re(t)}입니다.`))}

👁️ ${n?"이 돈이 들어온 것은 남에게 보입니다.":"보통 주소에서 온 돈이라면 들어온 것이 남에게 보입니다. 그럴 때"} 지금 바로 거래하면 누가 했는지 남이 쉽게 알 수 있습니다. 이틀에서 일주일쯤 두면 알기 어려워집니다.`+(o?`

<b>3단계 중 마지막:</b> 첫 거래입니다. 더 잘 숨을 때 알려 드릴까요?`:""),arrivedCoin:(e,t)=>`📥 <b>${t==="nothing"?"모르는 코인이":"코인이"} 들어왔습니다</b>
${fe(Z(e))}

`+{price:"손익을 알려 드릴 때는 지금 가격에 산 것으로 셉니다.",name:"지금 가격을 받지 못해서 손익은 알려 드리지 못합니다.",nothing:"이름과 수량, 가격을 제가 알 수 없습니다. 어디서 왔는지 모르는 것이면 그대로 두세요."}[t],sentOut:(e,t)=>`✅ <b>보내기가 끝났습니다</b>
${fe(Z(e))}

👁️ ${t?"금액과 받은 주소는 남에게 보입니다. 누가 보냈는지는 기록에 없지만, 금액이 앞서 한 입금이나 판매와 맞으면 짐작할 수 있습니다.":"누가 누구에게 얼마를 보냈는지 남에게 보이지 않습니다."}`,leftUnasked:(e,t)=>`${t?"❓ <b>제가 꺼져 있는 동안 돈이 나갔습니다. 직접 보내셨나요?</b>":"⚠️ <b>돈이 나갔습니다. 직접 보내셨나요?</b>"}

비공개 계좌에서 나간 것: ${fe(Z(e))}. ${t?"그때 제가 꺼져 있어서 지갑이 저에게 알리지 못했습니다.":"지갑에서 보냈다는 연락을 받지 못했습니다."} 직접 보내셨다면 괜찮습니다.

<b>아니라면 누군가 24개 단어를 알아낸 것입니다. 지금 돈을 옮기세요.</b>
${Mt.ko()}`,waiting:e=>`📥 <b>입금한 돈이 도착했습니다</b>

${fe(le(e))}가 아직 입금 주소에 있습니다. 누구나 볼 수 있는 곳입니다. 다음 화면에서 비공개 계좌로 옮기세요.`,deposit:e=>`➕ <b>입금</b>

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

<i>${n}분 전에 읽은 값입니다</i>`:""}`,soonBought:e=>`방금 산 것(${Z(Pe(e))})은 보통 1분 안에 여기 나옵니다.`,soonSold:"방금 판 돈은 보통 1분 안에 여기 나옵니다.",cashLine:e=>`💵 현금: ${Re(e)}`,holding:(e,t,o,n)=>`${e.emoji} ${Z(Pe(e))}: ${o===void 0?`${Ao(t,e)} (지금 가격 없음)`:`${Re(o)}${n===void 0?"":`, ${Ze(n)}`}`}`,nameless:e=>`${e.emoji} ${e.short}: 제가 아는 목록에 없는 코인이라 수량을 알 수 없습니다`,eye:{...Ce.ko.eye,but:e=>`그래도 ${e}`,title:"👁️ <b>남이 보는 것</b>",nothing:"아직 공개 기록에 남은 것이 없습니다.",estimate:e=>`<i>${e?`다른 이용자들의 숨은 기록 ${e.toLocaleString("en-US")}개로 `:""}어림짐작한 것이라 틀릴 수 있습니다.</i>`,canFind:"남이 찾아낼 수 있는 것",couldFind:"진짜 돈이었다면 남이 찾아낼 수 있는 것",line:(e,t)=>`
• ${e}  ${t}`,in:(e,t)=>t?`${Z(e)} 들어옴`:`어떤 주소에서 ${Z(e)} 들어옴`,out:(e,t)=>t?`${Z(e)} 나감`:`어떤 주소로 ${Z(e)} 나감`,onlyIf:{in:"보통 주소에서 왔다면",out:"보통 주소로 보냈다면"},trade:(e,t)=>`${ut(e)}${t?" (수수료 포함)":""}`,now:"지금",atAddress:e=>`입금 주소에 ${le(e)}`,left:e=>`
… 그 밖에 ${e}개. 지갑에서 모두 볼 수 있습니다.`,hidden:`

거래한 사람과 잔고: ${Tt("가려짐")}`,practice:`

<i>연습은 공개 기록에 남지 않습니다.</i>`,better:`<blockquote expandable><b>더 잘 숨으려면</b>
${Ce.ko.eye.tips.map(e=>`• ${e}`).join(`
`)}

사람 수가 아니라 기록 수를 셉니다. 한 사람이 여러 개를 남겼을 수도 있습니다.</blockquote>`},search:{result:e=>(e?`🔎 <b>공개 기록에 주소가 있습니다</b>

있어서는 안 되는 일입니다. 마지막 거래를 누가 했는지 누구나 알 수 있습니다. 거래를 멈추고 알려 주세요.
${Ks.replace("https://","")}`:`🔎 <b>공개 기록에 주소가 없습니다</b>

마지막 거래의 공개 기록을 전부 읽었지만 입금 주소는 없었습니다.`)+`

기록은 공개 서버에서 받았습니다. 그 서버는 누군가 이 거래를 봤다는 것만 알고, 누구인지는 모릅니다. 직접 열면 BscScan이 IP 주소를 알게 됩니다.`,silent:`🔎 <b>지금은 찾아볼 수 없습니다</b>

답하는 공개 서버가 없습니다. 잠시 뒤 다시 눌러 주세요.`},waitCrowdSet:(e,t)=>`🔔 <b>더 잘 숨을 때 알려 드리겠습니다</b>

다른 이용자들이 AnomaPay를 충분히 쓸 때까지 기다립니다. ${e===void 0?"얼마나 걸릴지는 지금 알 수 없습니다.":`어림잡아 ${Ce.ko.span(e)} 걸립니다.`} 그 뒤로도 길게는 12시간을 더 둡니다. 언제 알렸는지 남이 계산해 낼 수 없게 하려는 것입니다.${t?`

그때 이 주문을 다시 가져오겠습니다.`:""}`,notWaiting:"알겠습니다. 기다리지 않겠습니다.",goodMoment:(e,t,o,n)=>`👁️ <b>${t?"이제 잘 숨을 수 있습니다":"전보다 잘 숨을 수 있습니다"}</b>

돈이 들어온 뒤로 다른 이용자들의 입금, 송금, 거래가 ${ft(e)}건쯤 있었습니다. `+(t?"지금 거래하면 시각만으로는 누가 했는지 알기 어렵습니다.":`지금 거래하면 누가 했는지 남이 몇 사람으로 좁힐 수 있습니다. ${o===void 0?"기다릴수록 어려워집니다.":`${Ce.ko.span(o)} 더 지나면 남이 알기 어려워질 것입니다.`}`)+(n?`

미뤄 둔 주문: ${fe(n)}`:""),noCount:e=>`👁️ <b>숨기 좋은 때를 지금은 알 수 없습니다</b>

${e}부터 답하는 공개 서버가 없어서, 다른 이용자가 얼마나 있었는지 셀 수 없습니다. 계속 확인하고, 알게 되면 알려 드리겠습니다.

기다리지 않으실 거라면, 입금한 뒤 되도록 오래 있다가 거래하세요. 한 시간보다 하루가 훨씬 낫습니다.`,late:e=>`<i>${e}에 있었던 일입니다. 이제야 알려 드립니다.</i>`,stop:(e,t,o,n,s)=>`📉 <b>산 코인이 ${s}% 이상 내렸습니다</b>
${fe(`${he(e)}, 구매가보다 ${lt(t)} 내림. 구매 금액 ${le(o)}, 지금 ${le(n)}`)}

손절할까요? 승인하기 전에는 아무것도 팔지 않습니다.

${s}%라는 기준은 설정에서 바꿀 수 있습니다.`,profit:(e,t,o,n,s)=>`📈 <b>산 코인이 ${s}% 이상 올랐습니다</b>
${fe(`${he(e)}, 구매가보다 ${lt(t)} 오름. 구매 금액 ${le(o)}, 지금 ${le(n)}`)}

익절할까요? 승인하기 전에는 아무것도 팔지 않습니다.

${s}%라는 기준은 설정에서 바꿀 수 있습니다.`,kept:e=>`${he(e)}: 그대로 둡니다. 가격이 절반쯤 되돌아오거나 더 사기 전에는 같은 알림을 보내지 않습니다.`,alerts:(e,t,o)=>{const n=[t!==null&&`${t}% 내리`,o!==null&&`${o}% 오르`].filter(Boolean).join("거나 ").replace(/내리$/,"내릴").replace(/오르$/,"오를");return`🔔 <b>가격 알림</b>

${e.length?`${e.join(`
`)}

지우려면 아래에서 누르세요.`:"아직 없습니다."}

<code>비앤비 1000 넘으면 알려줘</code>, <code>페페 10% 내리면 알려줘</code>처럼 보내면 추가됩니다.${n&&`

산 코인이 ${n} 때도 알려 드립니다.`}`},alertLine:(e,t,o)=>`${e.emoji} ${Z(Pe(e))} ${Ae(o)} USDT ${t==="above"?"이상":"이하"}`,alertShort:(e,t,o)=>`${vo(e)} ${Ae(o)} ${t==="above"?"이상":"이하"}`,alertHead:`🔔 <b>이렇게 되면 알려 드리겠습니다</b>

`,alertSet:(e,t,o)=>`${e}

지금 ${Ae(t)} USDT. ${lt(o)==="0%"?"거의 다 왔습니다.":`${lt(o)} 더 ${o>0?"올라야":"내려야"} 합니다.`}`,ofCost:(e,t)=>` 구매가보다 ${e}% ${t==="above"?"높은":"낮은"} 가격입니다.`,alertPassed:(e,t)=>`${he(e)}: 이미 그 가격입니다. 지금 ${Ae(t)} USDT입니다.`,alertFar:(e,t,o)=>`${e.emoji} <b>${he(e)}</b>

지금 가격은 ${Ae(o)} USDT라 차이가 큽니다. ${Ae(t)} USDT가 맞나요?`,untraded:`

지금은 AnomaPay에서 이 코인을 거래할 수 없습니다.`,alertHit:(e,t,o,n)=>`🔔 <b>${Z(Pe(e))}, ${Ae(t)} USDT에 닿았습니다</b>

지금 ${Ae(o)} USDT, 알림을 건 뒤로 ${Ze(n)}.

아무것도 거래하지 않았습니다.`,later:Ce.ko.later,laterAsk:e=>`${at.later(e)}할까요?`,laterSet:e=>`그 가격이 되면 물어보겠습니다. <b>${at.laterAsk(e)}</b>
승인하기 전에는 아무것도 거래하지 않습니다.`,laterDue:(e,t,o,n,s)=>`🔔 <b>${Z(Pe(e))}, ${Ae(t)} USDT에 닿았습니다</b>

지금 ${Ae(o)} USDT, 부탁하신 뒤로 ${Ze(n)}.

${fe(at.laterAsk(s))} 승인하기 전에는 ${s.side==="buy"?"사지":"팔지"} 않습니다.`,blind:(e,t)=>`⚠️ <b>가격을 볼 수 없는 코인이 있습니다</b>
${fe(`${va(e)}${e.length>3?` 외 ${e.length-3}개`:""}`)}

${t}부터 가격이 들어오지 않습니다. 다시 들어올 때까지는 가격 알림도, 산 코인이 많이 내리거나 올랐다는 알림도 보내 드리지 못합니다. 들어오면 이어서 지켜봅니다.`,tooManyAlerts:e=>`알림은 ${e}개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.`,when:Ce.ko.when,plans:e=>`🗓️ <b>예약 구매</b>

${e.length?`${e.join(`
`)}

지우려면 아래에서 누르세요.`:"아직 없습니다."}

<code>매일 9시 비앤비 5달러 사줘</code>, <code>매주 월요일 저녁 8시 테슬라 20달러</code>처럼 보내면 추가됩니다.

저는 물어보기만 합니다. 살 때마다 승인이 필요합니다.`,planLine:(e,t,o)=>`${e.emoji} ${Z(Pe(e))} ${le(t)}어치, ${o}`,planShort:(e,t,o)=>`${vo(e)} ${le(t)}, ${o.every==="day"?"매일":o.every==="week"?ba[o.weekday??1]:`${o.monthday??1}일`} ${_e(o.hour)}:${_e(o.minute)}`,planSet:(e,t,o,n)=>`🗓️ <b>때가 되면 물어보겠습니다</b>

${e}
첫 번째: ${t}부터 한 시간 안${o?` (${Z(o)})`:""}${n}

살 때마다 승인이 필요합니다.

👁️ 늘 같은 때에 같은 금액만큼 사면, 모두 같은 사람의 거래라는 것을 남이 알아챌 수 있습니다. 그래서 물어보는 시각을 매번 바꿉니다. 금액도 가끔 바꿔 보세요.`,countInUtc:`

지갑을 한 번 열기 전까지는 세계 표준시(UTC)로 셉니다. 한국 시간보다 9시간 늦습니다. 그 뒤로는 계신 곳의 시간으로 셉니다.`,planDue:(e,t,o,n)=>`🗓️ <b>예약한 구매 시간입니다</b>
${fe(`${e.emoji} ${he(e)} ${le(t)}어치${n===void 0?"":`, 지금 가격 ${Ae(n)} USDT`}`)}
${o}

승인하기 전에는 아무것도 사지 않습니다.`,planUntraded:e=>`🗓️ <b>예약한 구매 시간인데 지금은 살 수 없습니다</b>
${fe(e)}

지금은 AnomaPay에서 이 코인을 거래할 수 없습니다. 다음 예약 때 다시 물어보겠습니다.`,planMissed:(e,t)=>`🗓️ <b>예약한 구매를 놓쳤습니다</b>
${fe(e)}

아무것도 사지 않았습니다. ${t}에 물어봤어야 하는데 그러지 못했습니다. 다음 예약 때 다시 물어보겠습니다.`,planSkipped:"이번은 건너뜁니다. 다음 예약 때 다시 물어보겠습니다.",planGoing:"이 예약 구매는 이미 나갔습니다. 끝나면 여기로 알려 드립니다.",planDone:e=>`이 예약 구매는 이미 했습니다: ${e}. 다음 예약 때 다시 물어보겠습니다.`,planStopped:"예약을 지웠습니다. 다시 묻지 않습니다.",tooManyPlans:e=>`예약은 ${e}개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.`,limit:e=>e===null?"제한 없음":le(e),settings:e=>`⚙️ <b>설정</b>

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

${xo.ko}`)+`

계좌와 돈은 지갑에 그대로 있습니다. 다시 지켜보게 하려면 지갑 설정에서 켜세요.`,notWatching:e=>`<b>이제 이 계좌를 지켜보지 않습니다</b>

보기 전용 열쇠를 지웠습니다. 그래서 잔고를 읽거나 미리 알려 드릴 수 없습니다.${e?"":` ${xo.ko}`}

이 열쇠는 바꿀 수 없습니다. 누가 전에 베껴 갔을 것 같으면 지갑 설정에서 새 계좌를 만들고 돈을 옮기세요. 저를 다시 켜는 것도 거기서 할 수 있습니다.`,profile:{short:"내 주소를 남기지 않는 BNB Chain 거래 봇. 기록에는 거래만 남고, 누가 했는지는 남지 않습니다. 비공식, 오픈소스.",about:`거래는 보여도, 누군지는 안 보입니다.

• AnomaPay 안에서 사고팔아서 공개 기록에 누가 했는지 남지 않습니다
• 돈을 움직이는 열쇠는 폰에만 있습니다. 봇은 볼 수만 있습니다
• 가격 알림, 예약 구매, 산 코인이 많이 내리거나 오를 때 먼저 말을 겁니다
• 가짜 돈으로 전부 해 볼 수 있습니다

비공식 오픈소스 프로젝트이며, Anoma, AnomaPay, Binance가 만든 것이 아닙니다.`,commands:{start:"메뉴",buy:"구매",sell:"판매",balance:"내가 가진 것",stranger:"남이 보는 것",alerts:"가격 알림",plans:"예약 구매",settings:"한도와 그 밖의 설정",practice:"가짜 돈으로 연습",language:"한국어 / English",help:"쓸 수 있는 말",forget:"봇이 아는 내 정보 지우기"},menuButton:"지갑"}},Eo={en:st,ko:at};function Vi({openly:e,coverTold:t,lang:o},n){if(e)return{text:Ms(n),explains:!1};const s=!t&&xr(n);return{text:s?`${n}

${Eo[o??"en"].covered}`:n,explains:s}}const Qi=`abandon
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
`),xa=e=>e.normalize("NFKC").toLowerCase().split(/[^\p{L}]+/u).filter(Boolean),Sa=new Set(Qi);function Bt(e){const t=[...new Set(xa(e))];return{words:t.length,known:t.filter(o=>Sa.has(o)).length}}const Xi=/(?<![\w/])(?:0x)?(?:[\da-f]\s?){63}[\da-f](?![\da-z])/i;function Zi(e){if(Xi.test(e))return"key";const{words:t,known:o}=Bt(e);if(t>=12&&o>=t*.8)return"words";let n=0;return xa(e).some(s=>(n=Sa.has(s)?n+1:0)>=8)?"words":void 0}const Ji=/(?:https?:\/\/|\bwww\.)\S+|\b[a-z\d-]+(?:\.[a-z\d-]+)*\.[a-z]{2,}\/\S+/gi,Zn=/0x(?:[\da-fA-F]{64}|[\da-fA-F]{40})(?![\da-zA-Z])|(?<![\da-zA-Z])(?=[A-Za-z]*[1-9])[1-9A-HJ-NP-Za-km-z]{32,}(?![\da-zA-Z])/g;function ec(e,t,o){const n=c=>{const u=jt(e,c)??jt(e,o?.(c)??"");return u?.symbol===ae?void 0:u?.address};let s=!1,a;const r=new Set;return{text:t.replace(Ji,c=>{const u=c.match(Zn)??[];if(!u.length)return c;const y=u.map(n).findLast(Boolean);return s||=!y,` ${y??""} `}).replace(Zn,c=>{const u=n(c);return u?r.add(u):jt(e,c)||(a??=c),u??c}),lost:s,stranger:a,coin:r.size===1?[...r][0]:void 0}}const Ta=["what","instead","private","wait","safe","words","cost","time","where","gone","stocks","advice","history"],tc=e=>Ta.includes(e),oc=[["instead",/\b(?:instead of|rather than|why not|better than|different from|difference|have (?:its|their) own|my (?:own |existing )?anoma ?pay account)\b.*(?:anoma|app|bot|here|$)|\banoma\w* .*\b(?:own (?:app|bot)|telegram bot)\b/,/(?:아노마 ?페이|anoma ?pay).*(?:앱|계좌|계정|봇|차이|말고|대신|있는데|되지)/],["deposit",/\b(?:sent|deposit\w*|transferred|paid in)\b.*(?:n't|\b(?:not|never|nothing|missing|where))\b|\bnot (?:arrived?|showing|received)\b|\bwhere (?:do|can) i (?:get|find|buy) (?:some )?usdt\b/,/(?:입금|돈|송금|보냈)\S* (?:\S+ )?안 ?(?:와|왔|보여|보이|떠|뜨|나와|도착)|안 ?들어[왔와오]|어디로 ?(?:\S+ )?(?:보내|넣|입금)/],["wait",/\b(?:how (?:long|many (?:days|hours))|when|why|do i|should i|must i|have to|need to)\b.*\bwait(?:ing)?\b(?!.*\b(?:finish\w*|done|complet\w*|arriv\w*|confirm\w*|go through)\b)|\b(?:how (?:long|soon)|when)\b.*\bafter (?:a |the |my |i )?(?:deposit\w*|put\w*|pay\w*)|\bwhen (?:should|can|do|may|must) i (?:start |make )?(?:a |my |the )?(?:first )?trad(?:e|ing)\b|\b(?:well|better) hidden\b|\bhide better\b|\b(?:until|when|how long)\b.* hidden\b|\b(?:hard|hardly|easy|easily)\b.*\blink(?:ed)?\b|\blucky guess\b|\bnarrow\w*\b|\bcount\w* (?:the )?other/,/쉽게 ?알 ?수|짐작(?:으로)?|좁(?:힌|힐|혀|아|은)|어떻게 ?(?:세|셌|셉)|언제(?:쯤)? ?숨|왜 ?기다|며칠|몇 ?일(?!전)|얼마나 ?(?:오래 ?)?기다|기다려야|언제(?:쯤|부터)? ?(?:거래|매매)(?!.*(?:끝|완료|체결))|(?:입금|넣)\S* (?:\S+ )?(?:바로|곧바로|곧장|언제|얼마나(?! ?걸))|잘? ?숨[기을] ?(?:좋을 ?)?때/],["words",/\b(?:seed|mnemonic|recovery|back ?up|restore|private keys?|secret (?:keys?|phrase|words?)|24 words|(?:lost|lose|losing|forgot|forget|find|where are|what are) (?:my |the )?words|password|log ?in|(?:lost|lose|losing|broke|change[ds]?|new|two|both|second|another|other|different) (?:my |a |the )?(?:phones?|devices?)|(?:phone|device) (?:is |was |got |gets )?(?:lost|stolen|broken|dies|died))\b/,/시드|니모닉|복구|복원|되찾|백업|(?:개인|비밀|프라이빗) ?키|단어|비밀 ?번호|비번|로그인|(?:폰|기기)[을를이가은는]? ?(?:잃|분실|잊|바꾸|바꿨|바뀌|고장|도난|훔|깨)|(?:새|다른|두) ?(?:폰|핸드폰|휴대폰|기기)|기기 ?변경/],["safe",/\b(?:safe|safety|safely|secure|security|hack(?:s|ed|ers?|ing)?|steal(?:s|ing)?|stolen|scam(?:s|mers?)?|legit|rug(?:pull)?|trust(?:ed|worthy)?|audit(?:s|ed)?|why (?:do|does|can|should|must) .*\b(?:see|know|watch|read|look at)\b.*\b(?:my (?:balance|account|money|trades|coins)|everything)|custody|(?:non-?)?custodial|risk(?:s|y)?|keys?|lose (?:my |all )*(?:money|funds)|a lot of money|is (?:this|it) (?:for )?real)\b/,/왜 ?(?:\S+ )*(?:잔고|계좌|거래|돈)\S*(?: (?:\S+ )?)?(?:보|봐|볼|아는|알)|(?:잔고|계좌|거래|돈)\S* ?왜 ?(?:보|봐|볼|아는|알)|안전|보안|해킹|해커|훔쳐|훔치|먹튀|사기(?:야|인|예|이|임|냐|는|죠|꾼|아)|믿을|믿어도|믿고|위험|열쇠|(?:^| )키[는를가은] |떼먹|큰 ?돈|(?:가져|빼)(?:가|갈)|^(?:이거|이게|이건|여기) ?(?:진짜|실화|리얼)(?:야|예요|에요|인가|냐|임|입니까)/],["gone",/\b(?:disappears?|vanish(?:es)?|offline|(?:shuts?|goes) down|(?:is|are) (?:the |your )?(?:anoma ?pay|bot|servers?|service|app|wallet|site|it|this) down|goes (?:away|bankrupt)|stops? (?:working|running)|(?:if|when) .*(?:stops?|closes?|gone|dies|fails?))\b/,/(?:봇|서버|페이|서비스|회사|아노마)\S* ?(?:사라|없어|망하|망해|망할|멈추|멈춰|멈출|꺼지|꺼져|닫|중단|종료|죽|파산)|(?:사라지|없어지|망하|멈추)면/],["time",/\b(?:how (?:long|fast|quick|slow)|slow(?:er)?|fast(?:er)?|quick(?:er)?|speed|stuck|pending|takes? (?:so |too |this )?long|snip(?:e|er|ing)|did (?:it|that) (?:work|go through))\b/,/얼마나 ?걸|오래 ?걸|시간[이은]? ?(?:얼마나|오래|걸)|느려|느린|느리|빨라|빠르|빠른|속도|몇 ?(?:분|초)|언제 ?(?:끝|완료|체결)|안 ?끝나|멈췄|멈춘|스나이[핑퍼]/],["cost",/\b(?:fees?|gas|slippage|commissions?|costs?|charges?|expensive|free)\b|^how much(?: is (?:it|this))?\W*$/,/수수료|가스비|슬리피지|비용|공짜|무료|떼(?:가|어)|^(?:이거 ?|이건 ?)?얼마(?:야|예요|에요|죠|지|인가요?|입니까)?\W*$/],["private",/\b(?:private|privately|privacy|anonym\w*|track(?:s|ed|ing|able)?|trac(?:e|es|ed|eable|ing)|visible|hidden|hides?|public record|on-?chain|bscscan|(?:who|can|could|do|does|will) (?!i\b|you know\b).*\b(?:sees?|knows?|find out|read|tell (?:that|who|it)|find me|follow me))\b/,/익명|추적|프라이버시|사생활|공개|들키|(?:누가|남이|남들이|남한테|다른 ?사람|바이낸스|정부|국세청|경찰|텔레그램|친구).*(?:알|볼|봐|보|읽)|(?:숨|가려|감춰)\S* ?(?:지|져|줘|주|나|돼|되)|티 ?(?:나|안)|보이(?:나|냐|니|는|지|죠)|(?:안|진짜|정말|다) 보여|주소\S* 보여/],["stocks",/\b(?:real|actual) (?:shares?|stocks?)\b|\b(?:stocks?|shares?)\b.*\breal\b|\bdividends?\b/,/진짜 ?주식|주식.*(?:진짜|실제)|배당/],["advice",/\b(?:recommend\w*|suggest\w*|advice|gainers?|trending|predict\w*|(?:what|which)\b.*\b(?:buy|good|best)|(?:best|good) (?:coins?|tokens?|stocks?))\b/,/추천(?!인)|전망|유망|급등주|좋은 ?(?:코인|종목|주식)|뭐가 ?(?:좋|오를)|뜨는|뜰 ?(?:코인|종목)/],["history",/\b(?:history|transactions?|trades|past orders|statement|export|csv|tax(?:es)?)\b/,/내역|기록|세금|영수증|(?:내|지난|최근) ?거래/],["where",/\b(?:kyc|passport|id card|identity|verif\w+|sign ?up|regist\w+|e-?mail|phone number|how old|under ?age|minor|country|countries|(?:in|from) the us|usa|united states|america|region|available in|(?:il)?legal|allow(?:s|ed)?|banned|who can use|where (?:can i use|does (?:it|this) work))\b/,/신분증|(?<!수익 ?)인증|가입|이메일|전화번호|나이|미성년|몇 ?살|나라|국가|미국|한국|해외|외국|합법|불법|허용|금지|(?:누가|어디서?) ?(?:쓸|쓰|써|사용|돼|되)/],["what",/\b(?:what(?:'?s| is| are) (?:this|that|you|it|the bot|anoma\w*)|who (?:are you|made|makes|built|runs|owns|created|is behind)|are you (?:an? |the )?(?:bot|human|real|robot|person|ai|binance|anoma\w*|telegram)|official|unofficial|anoma ?pay|open ?source|source code|github|about (?:you|this bot)|different|why should i use|make this)\b/,/(?:너|넌|이거|이건|이게|봇)[은는이]? ?(?:대체 |도대체 )?(?:뭐|누구|뭔|무엇|무슨|정체)|공식|누가 ?만(?:들|든)|만든 ?(?:사람|곳|데|것|거)|소스|깃허브|아노마 ?페이|아노마[가는란]? ?(?:뭐|무엇|뭔|뭡)|사람(?:이야|이에요|이세요|인가| 있)|차이|뭐가 ?(?:달라|다르|다른)|왜 ?(?:써|쓰)/],["withdraw",/\b(?:withdraw\w*|(?:get|take|move|pull) (?:my |all |the )*(?:money|funds|usdt) (?:out|back))\b/,/출금|인출|돈\S*(?: (?:\S+ )?)?(?:빼|뺄|뽑|꺼내)/],["deposit",/\b(?:deposit\w*|top ?up|(?:add|put in|fund) (?:my )?(?:money|funds|usdt|account|wallet)|bep-?20)\b/,/입금|충전|돈\S*(?: (?:\S+ )?)?넣/]],nc=[["instead",/\banoma\w*\b.*\b(?:own (?:app|bot)|telegram bot)\b/],["deposit",/\b(?:which|what) (?:network|chain)\b|(?:어느|무슨|어떤) ?(?:네트워크|체인|망)|(?:돈|입금)\S* ?(?:들어왔|왔|됐|되었)(?!으|을)/],["wait",/\b(?:hard|hardly|easy|easily)\b.*\blink(?:ed)?\b(?!.*\b(?:me|my)\b)|\blucky guess\b|\bnarrow\w*\b/],["private",/\blink(?:s|ed|ing)? (?:(?:this|that|it|my) (?:\w+ )?)?(?:to|with) (?:me|my)\b/],["safe",/\bcan (?:you|it|the bot|this bot|anyone|anybody|somebody|someone|they|anoma\w*) (?:\w+ )?(?:spend|take|use|move|touch|access) (?:all )?(?:of )?my (?:money|funds|coins|usdt|crypto|balance)\b(?!.*\bto\b)|사기 ?(?:아니|아냐|맞)/],["time",/\b(?:trade|order|swap|it|this)(?:'s| is)? (?:still )?(?:stuck|pending)\b|\b(?:is|was) (?:it|my (?:trade|order|swap|payment)) (?:done|finished|completed?|filled|through)\b|(?:거래|주문|구매|판매|매수|매도|송금|체결|완료)\S* ?(?:됐|되었|된 ?거|끝났)(?!으|을)/],["cost",/(?<!\b(?:no|without) )\bfees?\??$|수수료[는가은]?\??$/]],Jn=/\?|^(?:and |so |but |ok |hey |hi |please )?(?:how|what|what's|whats|why|which|who|where|when|is|are|am|can|could|do|does|did|should|will|would|tell me)\b|얼마|어떻|왜|뭐|뭘|뭔|무엇|무슨|언제|누가|누구|어디|어때|(?:나요|까요?|냐|니|죠|되나|돼|되|임)$|알려/,sc=/\bshould i (?:buy|sell|trade|invest|hold|get)\b|\bwhat to buy\b|\b(?:buy|get|pick|choose) (?:me )?(?:something|anything|the best|a good)\b|\b(?:is|are) .*\bgood (?:buy|investment|time|idea|coin|token)\b|^(?:will|is|are|does|do|can) (?!.*\b(?:alert|tell|notify|remind|if|when|buy|sell)\b).*\b(?:go(?:ing)?(?: to go)? (?:up|down)|pump|dump|moon|rise|crash)\b|(?:^|\s)(?:뭐|뭘|무엇을|어떤 ?거|어느 ?거) ?(?:사지|살까|사야|사면)|추천(?!인)|(?:살까|팔까) 말까|오를까|떨어질까|내릴까|(?:오를|떨어질|내릴) ?(?:것|거) ?같|(?:사|팔아)도 ?(?:돼|되|될|괜찮)/,ac=/^(?:how|what|what's|whats|which|where|why|who|should|어떻게|어떡해|어디|어디서|뭐|뭐야|뭐라고|뭘|뭐를|무엇을|무엇|무슨|어떤|왜|(?:방)?법[은이을]?)$/,Co=e=>e.normalize("NFKC").toLowerCase().replace(/[’‘`´]/g,"'").replace(/\s+/g," ").trim(),es=e=>ac.test(e),lo=e=>{const t=Co(e);return Jn.test(t)||Jn.test(t.replace(/[!.~\s]+$/,""))},rc=e=>sc.test(Co(e)),ic=e=>nc.find(([,t])=>t.test(Co(e)))?.[0];function mn(e){const{words:t,known:o}=Bt(e);if(t>=3&&o===t)return;const n=Co(e);return oc.find(([,s,a])=>s.test(n)||a.test(n))?.[0]}const cc=e=>e.split(/\s+/),Pa=e=>new Map(e.flatMap(([t,o])=>cc(o).map(n=>[n,t]))),dc=Pa([["buy","buy buying get getting grab purchase ape invest spend put throw"],["sell","sell selling dump unload liquidate close exit"],["swap","swap convert exchange trade turn switch"],["alert","alert alerts notify ping remind watch warn inform"],["price","price prices quote chart charts"],["deposit","deposit"],["withdraw","withdraw send transfer"],["plan","schedule scheduled recurring regularly regular auto automatic automatically dca"],["not","dont cannot not never"],["off","cancel stop delete remove undo abort clear off nevermind"],["if","if when once whenever after until till unless"],["up","up rise rises rising rose risen gain gains gained climb climbs climbed jump jumps jumped pump pumps pumped increase increases increased"],["down","down drop drops dropping dropped fall falls falling fell fallen lose loses lost crash crashes crashed dips dipped dumps decrease decreases decreased"],["above","above over exceed exceeds higher"],["below","below under beneath lower"],["hit","hit hits reach reaches reached touch touches gets becomes equals cross crosses costs moves moved"],["limit","limit"],["to","to"],["by","by"],["at","at"],["all","all everything entire whole"],["except","but except keep keeping leave leaving"],["foreign","won krw eur euro euros gbp pound pounds jpy yen cny yuan € £ ¥ ₩"],["later","tomorrow tonight later soon next"],["oddtime","hour hours minute minutes day days week weeks month months year years weekday weekdays weekend weekends biweekly hourly yearly twice every each last"],["memes","meme memes memecoin memecoins"],["stocks","stock stocks equity equities"],["filler",`of for worth with into in my mine me the a an please pls plz on some and i i'd i'll i'm i've im want wanna would like can could may will do or you u we us our let's lets go goes going gone went gonna
     ahead just now right away today immediately asap quickly quick fast hey hi hello yo ok okay yes yeah yep sure thanks thank thx ty bot sir this that it its it's is be are amount order
     place make do give gimme from using use via coin coins token tokens share shares etf etfs usd usdt dollar dollars buck bucks $ current currently market holding holdings position have has hold own got more
     another again only exactly about around extra back value then rest bag bags stack balance wallet account funds money am`]]),nt="(?:해|해요|해줘|해줘요|해줘여|해주세여|해줘라|해주세요|해주십시오|해주라|해줄래|해줄래요|해주실래요|해주시겠어요|해라|하자|하고|하기|하라고|할게|할게요|할께|할래|할래요|할까|할까요|합니다|하겠습니다|하려고|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|좀|요)?",He="(?:줘|줘요|줘여|줘용|주세여|주세용|주셈|줘라|주세요|주십시오|주라|주라고|줄래|줄래요|주실래요|주시겠어요|줄게|줄게요|주실|주면|주시면|주고|줄)",lc=/(?:으로|이랑|에서|까지|부터|을|를|은|는|이|가|도|만|로|의|에|랑|하고|과|와|나|요)$/u,uc=[[["buy"],new RegExp(`^(?:사(?:${He}|자|자고|라|라고|봐|봐요|보자|볼게|볼래|볼까|요|죠|고|기|게|다|다줘|면|려고|려고요|두자|둬|놔|놔줘|놓자|는)?|살(?:래|래요|게|게요|께|께요|까|까요|거야|거예요|겁니다)?|삽니다|산다|사겠습니다|사(?:셈|쥬|십시오)|(?:매수|구매|구입|추매|추가매수)${nt}|담아${He}?|담자|담을래)$`)],[["sell"],new RegExp(`^(?:팔(?:아(?:${He}|라|라고|요|봐|버려|버리자|치워|치우자)?|자|래|래요|게|게요|께|고|기|다|면|려고|려고요|까|까요|거야|거예요|겁니다|겠습니다)|팝니다|판다|파는|팔(?:셈|쥬|십시오)|털(?:어(?:${He}|버려|버리자)?|자)|(?:매도|판매|처분|청산|현금화|정리)${nt}|던져|던지자)$`)],[["swap"],new RegExp(`^(?:바꿔${He}?|바꾸(?:자|고|기)|바꿀(?:래|게|까)요?|(?:환전|교환|스왑)${nt})$`)],[["alert"],new RegExp(`^(?:알려(?:${He}|라|요)?|(?:알림|알람)(?:을|이|도)?${nt}|울려${He}?|말해${He}?|얘기해${He}?|연락${nt})$`)],[["price"],/^(?:가격|가격은|가격이|가격을|시세|시세는|시세가|시세를|얼마|얼마야|얼마예요|얼마에요|얼마인가요|얼마임|얼마니|얼마지|얼마죠|얼마나|차트|차트를)$/],[["deposit"],new RegExp(`^(?:입금|충전)${nt}$`)],[["withdraw"],new RegExp(`^(?:(?:출금|인출|송금|전송)${nt}|보내(?:${He}|기|자|고)?)$`)],[["line"],new RegExp(`^(?:(?:손절|익절|손절매|스탑로스)(?:선|가)?(?:을|를)?${nt})$`)],[["plan"],new RegExp(`^(?:정기|정기적으로|자동|자동으로|꾸준히|예약${nt})$`)],[["off"],new RegExp(`^(?:(?:취소|중지|중단|해제|삭제)${nt}|그만(?:해|둬|두자|하자|할래)?|지워${He}?|지우(?:기|자)|꺼${He}?|끄(?:기|자|고)|없애${He}?|멈춰${He}?|됐어|됐어요|관둬|관두자)$`)],[["not"],new RegExp(`^(?:안|안(?:돼|되|될|사|살|팔)[가-힣]*|ᄂ+|못|싫(?:어|어요|다|은데|은데요|습니다)|마|마라|마요|마세요|말자|말래|말아${He}?|않(?:아|을래|을게|고)|(?:사|팔)지(?:마|마라|마요|마세요|말고|말자|말아|않아|않을래)?)$`)],[["up","if"],/^(?:오르면|오르거든|오를때|올라가면|올라오면|올랐으면|올랐을때|상승하면|상승시|상승했을때|뛰면|뛰었을때|급등하면|폭등하면|떡상하면|높아지면|높으면|비싸지면|비싸면)$/],[["up"],/^(?:오르|오를|오르거나|올라|올라갈|올라가거나|상승|상승할|급등)$/],[["above","if"],/^(?:넘으면|넘어가면|넘어서면|넘기면|넘을때|넘었을때|이상이면|이상되면|이상일때|초과하면|초과면|초과시|돌파하면|돌파시|돌파했을때|뚫으면|뚫리면|뚫었을때|위면|위로가면|위일때)$/],[["above"],/^(?:이상|이상으로|초과|위|위로|돌파|넘을|넘어|넘게|넘어갈)$/],[["down","if"],/^(?:내리면|내리거든|내릴때|내렸을때|내려가면|내려오면|떨어지면|떨어질때|떨어졌을때|하락하면|하락시|하락했을때|빠지면|빠졌을때|급락하면|폭락하면|떡락하면|낮아지면|낮으면|싸지면|싸면)$/],[["down"],/^(?:내리|내릴|내리거나|내려|내려갈|떨어|떨어질|떨어져|떨어지거나|하락|하락할|급락)$/],[["below","if"],/^(?:이하면|이하이면|이하로가면|이하일때|미만이면|미만일때|아래면|아래로가면|아래일때|밑이면|밑일때|밑돌면|깨지면|깨면|깨졌을때)$/],[["below"],/^(?:이하|이하로|미만|미만으로|아래|아래로|밑|밑으로)$/],[["hit","if"],/^(?:되면|되거든|될때|됐을때|되었을때|가면|오면|닿으면|닿았을때|도달하면|도달시|도달했을때|움직이면|변하면|찍으면|찍을때|찍었을때|이면|일때|뜨면)$/],[["hit"],/^(?:될|도달|도달할|찍을)$/],[["limit"],/^(?:지정가|지정가로)$/],[["if"],/^(?:만약|만약에|만일|때|때에|때마다|경우|경우에)$/],[["all"],/^(?:전부|전부다|다|전량|모두|모두다|몽땅|싹|싹다|전체|죄다)(?:를|을|요)?$/],[["except"],/^(?:남기고|남겨|남겨두고|남겨놓고|빼고|제외|제외하고|제외한|놔두고)$/],[["foreign"],/^(?:원|원어치|만원|만원어치|천원|유로|엔|위안|파운드)$/],[["later"],/^(?:내일|모레|글피|이따|이따가|나중|나중에|다음|다음주|다음주에|다음달|다음달에|다음에|곧)$/],[["oddtime"],/^(?:매시간|매시|격주|격일|격월|매년|평일|평일에|주말|주말에|마다|말일|월말|월초|시간|하루|일주일)$/],[["memes"],/^(?:밈|밈코인|밈코인을|밈코인도)$/],[["stocks"],/^(?:주식|주식을|주식도)$/],["filler",/^(?:어치(?:만|를|씩)?|씩|치|좀|조금|조금만|약간|살짝|코인|코인을|토큰|종목|etf[를을은는도]|지금|바로|당장|그냥|일단|오늘|제발|빨리|얼른|어서|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|해|해줘|해줘요|해주세요|해줄래|해줄래요|해라|하자|할게|할게요|할래|할래요|합니다|하고|하기|하는|싶어|싶다|싶어요|싶은데|싶은데요|싶습니다|줘|줘요|주세요|줄래|줄래요|주라|주실래요|내|제|내가|제가|나|나는|저|저는|나의|저의|네|넵|예|응|어|음|야|봇|봇아|저기|저기요|혹시|한번|한번만|한|번|만큼|정도|정도만|쯤|더|가진|가진거|가진것|가지고|가지고있는|있는|보유|보유한|보유중인|갖고|거|것|걸|그거|이거|걸로|으로|로|을|를|은|는|이|가|도|만|의|에|에서|주문|주문해|주문해줘|주문할게|넣어줘|거래|거래해줘|시장가|시장가로|현재가|현재가로|현재|안녕|안녕하세요|고마워|감사|감사합니다|고고|돈|불|설정|설정해|설정해줘|맞춰|맞춰줘|걸어|걸어줘|켜|켜줘|가격에|시세로|그리고|나머지|나머지는|남은|산|샀던|모은|들고|들고있는|이제|그럼|그러면|자|아|오|와|님|봇님|수|있나요|있어요|있어|있을까요|있니|있을까|좋겠다|좋겠어|좋겠어요|좋겠습니다|고맙겠습니다|감사하겠습니다|다시|또|다른|다른거|아무|아무거나|뭐|뭐든|돼|돼요|되나요|될까요|받아|받아요|나와|나와요|[\u110f\u1112\u1172\u116e\u110b\u1100]+)$/]],hc=Pa([["am","§am 오전 오전에"],["pm","§pm 오후 오후에"],["morning","morning mornings 아침 아침에 아침마다"],["noon","noon midday 정오 정오에 점심 점심에"],["afternoon","afternoon afternoons"],["evening","evening evenings 저녁 저녁에 저녁마다"],["night","night nights 밤 밤에 밤마다"],["midnight","midnight 자정 자정에"],["dawn","새벽 새벽에"],["day","낮 낮에"]]),pc=[[/^(?:sun|sundays?|일요일.*|일욜)$/,0],[/^(?:mon|mondays?|월요일.*|월욜)$/,1],[/^(?:tues?|tuesdays?|화요일.*|화욜)$/,2],[/^(?:wed|wednesdays?|수요일.*|수욜)$/,3],[/^(?:thu|thurs?|thursdays?|목요일.*|목욜)$/,4],[/^(?:fri|fridays?|금요일.*|금욜)$/,5],[/^(?:sat|saturdays?|토요일.*|토욜)$/,6]],mc="(?:sun|mon|tue|wed|thu|fri|sat)[a-z]*",bc=[[/([a-z]{2,})\/usdt?\b/g,"$1"],[/(\d) ?\/ ?(day|week|month)\b/g,"$1 §$2 "],[/\b(?:a|one) share\b/g,"1 share"],[/\btwo shares\b/g,"2 shares"],[/(?<![가-힣])(?:한|하나) ?(주|개)(?=만|씩|를|을|\s|$)/g,"1$1"],[/(?<![가-힣])두 ?(주|개)(?=만|씩|를|을|\s|$)/g,"2$1"],[/(\p{Sc}) (?=\d)/gu,"$1"],[/(\d) (?=(?:달러|달라|딸라|불|usdt|usd|dollars?|bucks?|tether|테더|%|퍼센트|프로|percent|pct|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|위안|파운드|shares?|coins?|tokens?|pieces?|units?)(?![a-z\d]))/g,"$1"],[/(\d) (?=\$(?![\p{L}\d]))/gu,"$1"],[/(\d) (?=(?:개|주|원)(?=\s|어치|씩|만|을|를|으로|$))/g,"$1"],[/(\d) (?=(?:만|천|백)\s?(?:원|달러|불))/g,"$1"],[/(s&p|\bsp|에스앤피) ?-?500(?=\s|[를을은는이가도에의로]|으로|만(?! ?(?:원|달러|불))|$)/g,"s&p"],[/(nasdaq|나스닥) ?-?100(?=\s|[를을은는이가도에의로]|으로|만(?! ?(?:원|달러|불))|$)/g,"$1"],[/(\d(?:달러|달라|딸라|불|usdt|%|퍼센트|프로)?) ?(?:이?면|일 ?(?:때|경우)에?)(?=\s|$)(?!.*(?:얼마|몇|충분)| ?돼)/g,"$1 되면 "],[/(\d\S*) ?(?:이상|넘게|초과)(?:이?나)? (?=(?:더 )?(?:오르|오를|올라|올랐을|상승|뛰|급등|폭등|떨어지|떨어질|떨어졌을|내리|내릴|내려|내렸을|하락|빠지|빠질|빠졌을|급락|폭락))/g,"$1 "],[/(?<=\b(?:drop|fall|down|lose|crash|dip|decrease|rise|gain|up|climb|jump|pump|increase)[a-z]* (?:by )?)(?:more than|at least|over) (?=\$?\d)/g,""],[/(?<=\b(?:alert|notify|ping|remind|warn|tell me|let me know|if|when|once)\b.*)\b(?:(?:less|lower|cheaper) than|at most) (?=\$?\d)/g," below "],[/(?<=\b(?:alert|notify|ping|remind|warn|tell me|let me know|if|when|once)\b.*)\b(?:(?:more|higher|greater) than|at least) (?=\$?\d)/g," above "],[/([가-힣]*[랐렸졌었했됐])을 (?=때)/g,"$1을"],[/(상승|하락|돌파|도달|초과) (?=시(?:\s|$))/g,"$1"],[/([가-힣])(?=[+-]?\$?\d)/g,"$1 "],[/(?<![\p{L}\d])(buy|sell)(?=\$?\d)/gu,"$1 "],[/(?<=\d%)(?=[a-z])/g," "],[/(\d) ?분의 ?(\d)/g,"$2/$1"],[/삼 ?분의 ?일/g," 1/3 "],[/삼 ?분의 ?이(?=\s|$|만|를)/g," 2/3 "],[/사 ?분의 ?일/g," 1/4 "],[/\b(?:one|a) (?=(?:half|third|quarter)\b)/g,""],[/\btwo[ -]thirds\b/g," 2/3 "],[/\bthree[ -]quarters\b/g," 3/4 "],[/(?<=\b(?:buy|get|spend|invest|grab|purchase) )up to (?=\$?\d)/g,""],[/(사|팔아) (?=(?:놔|놓|두|둬|버려|버리)[가-힣]*(?:\s|$))/g,"$1"],[/\bstop[ -]?loss(?:es)?\b|\btake[ -]?profits?\b|\b(?:tp|sl)\b/g," §line "],[/(?:(?<![\p{L}\d])(?:ca|contract|token|address|contract address|token address|컨트랙트|컨트랙트 주소|토큰 주소|코인 주소|주소)) ?(?=0x[\da-f]{40}(?![\da-z]))/gu," "],[/\bget rid of\b|\bcash out\b/g," sell "],[/\b(?:to|into|for|in) (?:(?:cash|usdt?|dollars?|bucks|tether)\b|\$(?!\d))/g," to usdt "],[/\b(?:get|take|pull) (?=(?:(?:my|me|all(?: of)?|some|everything|half|money|profits?|\$?\d[\d.]*[a-z$]*|usdt|usd|dollars?|bucks?) )*(?:(?:back |out )?from|out of) (?!(?:my |the )?(?:wallet|balance|account|funds)\b))/g," sell "],[/^(?!.*\b(?:buy|get|sell)\b)(?=.* (?:back )?(?:to|into|in|for) usdt(?: (?:please|pls|plz|now|asap))? *$)(.*)\b(?:put|invest|spend|throw|move|turn)\b/,"$1 sell "],[/^(?!.*\b(?:buy|get|grab|purchase|sell|swap|convert|exchange|trade|switch|alert|send|withdraw)\b)(.*\p{L}.*?) (?:back )?(?:to|into) usdt(?= *(?:please|pls|plz|now|asap)? *$)/u,"$1 swap to usdt"],[/\b(?:buy|get|grab|purchase)(?: (?:me|back|some|my))* (?=\$?[\d.]*(?:usdt|usd|dollars?|bucks?|cash|\$)?(?: (?:of |in )?usdt)? (?:back )?(?:with|using|from|for(?= (?:all|half|some|my|\d))) (?:(?:all|half|some|of|my|the|\d[\d.]*%?) )*(?!usdt|usd|cash|wallet|balance|account|\d|\$)\p{L})(?=\$|[\d.]+(?:usdt|usd|dollars?|bucks?|\$)|usdt|cash)/gu," sell "],[/\b(?:buy|get|grab|purchase)(?: me| back)* (?=(?:\$[\d.]+|[\d.]+ ?(?:usdt|usd|dollars?|bucks?|\$)) for (?!usdt|usd|cash|\d|\$)\p{L})/gu," "],[/^ ?(?:i |i'm |im |i am )?(?:(?:want|wanna|need|get|going|to|be|all|go) )*out of (?=(?:my |all |this |that )*(?!money|cash|usdt|usd|funds|time|wallet|balance|account)\p{L})/u," sell "],[/\bout (?:of|from)\b/g," from "],[/현금으로/g," usdt로 "],[/^(?!.*(?:사|살|삽|매수|구매|구입|담|팔|팝|매도|판매|처분|청산|정리|던|바꿔|바꾸|바꿀|환전|교환|스왑|알려|알림|알람|입금|출금|송금|보내|이체))(.*\p{L}.*?) (?:usdt|달러|달라|테더|돈)(?:으로|로)(?= *(?:다시|좀|해 ?줘\S*|해 ?주세요|부탁\S*|요)? *$)/u,"$1 usdt로 바꿔줘"],[/([\p{L}&]+)로 (?:usdt|달러|테더) (?=(?:사|매수|구매))\S+/gu,"$1 usdt로 바꿔줘"],[/(?<!\p{L})(?!(?:계좌|지갑|잔고|은행|거래소|여기|거기)에서)([\p{L}&]+)에서 (.*?)(?:빼|꺼내)(?:줘|줘요|주세요|줄래|자|기|서)?(?= |$)/gu,"$1 $2 팔아줘"],[/\bonce(?= *$)/g," "],[/\bbuy the dip\b/g," buy "],[/\b(?:let me know|tell me|message me|text me)\b|\b(?:want|wanna|like|need) (?:to )?know (?=when|if|once)/g," alert "],[/\bset (?:up )?(?=.*\balerts?\b)|\b(?:breaks|trades) (?=above|over|below|under|at)/g,""],[/\b(?:alert|notify|ping|remind|warn) me\b/g," alert "],[/\bnever ?mind\b/g," nevermind "],[/\bas soon as\b/g," once "],[/\bhow (?:much|many)\b/g," price "],[/\b(?:do|does|did|can|could|should|would|will) not\b/g," don't "],[/\b(?:nearly|almost) (?:all|everything)\b|거의 ?(?:전부|모두|다)(?=\s|$)/g,` ${wo*100}% `],[/\bof all\b/g," of "],[/올인|풀매수|몰빵/g," 사 전부 "],[/풀매도/g," 전부 팔아 "],[/\bdoubles\b/g," rises 100% "],[/(?<![\d:])(\d{1,2}):(\d{2})(?: ?([ap]m))?(?:에|마다)?(?![a-z\d])/g," §t$1:$2 §$3 "],[/\bhalf past (\d{1,2})(?: ?([ap]m)\b)?/g," §t$1:30 §$2 "],[/(?<![\d:])(\d{1,2}) ?o'?clock(?: ?([ap]m)\b)?/g," §t$1:00 §$2 "],[/(?<![\d:])(\d{1,2}) ?([ap]m)(?![a-z])/g," §t$1:00 §$2 "],[/(?<![\d:])(\d{1,2}) ?시 ?(\d{1,2}) ?분(?: ?(?:정도|쯤))?(?:에는|에|마다)?/g," §t$1:$2 "],[/(?<![\d:])(\d{1,2}) ?시 ?반(?: ?쯤)?(?:에는|에|마다)?(?=\s|$)/g," §t$1:30 "],[/(?<![\d:])(\d{1,2}) ?시(?: ?(?:정각|쯤))?(?:에는|에|마다)?(?=\s|$)/g," §t$1:00 "],[/(?<!§)\b([ap]m) (?=§t)/g," §$1 "],[/\bevery single (?=day|week|month)/g,"every "],[/\bevery (\d{1,2}(?:st|nd|rd|th)\b)(?: of (?:the|each|every) month\b)?/g," §month $1 "],[/((?:매달|매월) ?\d{1,2}일)(?:에|마다)/g,"$1"],[/\bonce (?=(?:a|per|every) (?:day|week|month)\b)/g," "],[/\b(?:every|each|a|per) ?day\b|\beveryday\b|\bdaily\b/g," §day "],[/\b(?:every|each) (?=(?:morning|evening|night)s?\b)/g," §day "],[/\b(?:every|each) weekdays?\b|\b(?:every|each) weekends?\b/g," §odd "],[/\b(?:every|each|a|per) week\b|\bweekly\b/g," §week "],[/\b(?:every|each|a|per) month\b|\bmonthly\b/g," §month "],[new RegExp(`\\b(?:every|each) (?=${mc}\\b)`,"g")," §week "],[/\b(?:on )?((?:sun|mon|tues|wednes|thurs|fri|satur)days)\b/g," §week $1 "],[/\b(?:\d+ times|\d+x|every other|every (?:\d+|two|three|few|second))\b/g," §odd "],[/하루(?= ?(?:한|1) ?번| ?\$?\d)/g," §day "],[/(?:(?:\d+|한|두|세|네|몇) ?(?:시간|분|초)|(?:[2-9]|\d{2,}|두|세|네|다섯|몇) ?(?:일|주일?|달|개월|년)) ?(?:마다|간격|에(?= ?(?:한|1) ?번))|(?:이틀|사흘|나흘|열흘|보름)(?:마다|에)?/g," §odd "],[/(?:1 ?주일?|일주일|주)마다|(?:1 ?주일?|일주일|한 ?주)에/g," §week "],[/1 ?일마다/g," §day "],[/(?:매일\s?){2}|매일(?:마다|에)?|날마다|하루마다|하루에/g," §day "],[/매주 ?[월화수목금토일](?: ?[월화수목토일]| ?금(?! ?\$?\d))+(?:에|마다)?(?=\s|$)/g," §odd "],[/매주 ([월화수목금토일])(?=\s|$)/g," §week $1요일 "],[/매주(?:에)?/g," §week "],[/(?:매달|매월) ?(?:말일|마지막 ?날|말)(?:에|마다)?(?=\s|$)/g," §month §odd "],[/매달(?:마다|에)?|매월(?:마다|에)?|(?:1 ?)?(?:달|개월)마다|(?:한|1) ?(?:달|개월)(?:마다|에)/g," §month "],[/([월화수목금토일]요일)마다/g," §week $1 "],[/(?<!\d)(?:한|1) ?번(?:씩|만)?(?=\s|$)/g," "],[/(?:두|세|네|\d+) ?번(?:씩|만)?(?=\s|$)|(?:주|월|일|하루에?) ?\d+ ?회/g," §odd "]],fc={두:2,세:3,네:4,다섯:5,열:10};function yc(e){const t=/\b(?:sell|exit|tp|profits?)\b|팔|익절|매도|처분/.test(e),o=n=>n>1?`${Math.round((n-1)*100)}%`:void 0;return e.replace(/(?<![\d.])(?:(두|세|네|다섯|열)|(\d{1,3}(?:\.\d{1,2})?)) ?배(?:로|가|까지|쯤)?(?=에?(?:\s|$))/g,(n,s,a)=>{const r=o(s?fc[s]??0:Number(a));return r?` +${r}`:n}).replace(/(?:\b(goes|is|hits|does|reaches|at|it) )?(?:\bup )?\b(?:(\d{1,3}(?:\.\d{1,2})?)x|x(\d{1,3}(?:\.\d{1,2})?))\b/g,(n,s,a,r)=>{const i=t||s&&!/^(?:at|it)$/.test(s)?o(Number(a??r)):void 0;return i?` rises ${i} `:n})}function wc(e){const t=e.normalize("NFKC").toLowerCase().replace(/[’‘`´]/g,"'").replace(/[−–—]/g,"-").replace(/\u2044/g,"/").replace(/^\s*\/(\w+)(?:@\w+)?/,"$1").replace(/(?<![\d.,])([1-9]\d{0,2}(?:,\d{3})+)(?!\d|,\d)/g,a=>a.replace(/,/g,"")),o=/\d,\d/.test(t)||/\d[\u00b2\u00b3\u00b9\u2070-\u2089]/.test(e)||/(?<![\d.,:]|(?:nasdaq|나스닥|s&p|\bsp|에스앤피) ?-?\d{0,2})[1-9]\d{0,2}(?: \d{3})+(?![\d.,:%$])(?! ?(?:usdt|usd|달러|불|dollars?|bucks?|%|퍼센트|프로)[^\d]*\d)/.test(t),n=t.replace(/\b([ap])\s?\.\s?m\b\.?/g,"$1m").replace(/(?<![\p{L}\d])\.(?=\d)/gu,"0.").replace(/@[a-z]\w*/g," ").replace(/@/g," at ").replace(/(?:[-=]+>|[→⇒])(?=\s*\p{L})/gu," swap to ").replace(/[-=]+>|[→⇒]/g," to ").replace(/(?<=\d.*)(?:<3+\s*)+$/," ").replace(/(?:<=?|[≤≦])(?= ?\$? ?\d)/g," below ").replace(/(?:>=?|[≥≧])(?= ?\$? ?\d)/g," above ").replace(/[^\p{L}\p{N}\p{Sc}\s%&'+\-.:/]/gu," ").replace(/(?<=\p{L})-(?=\$?\d)/gu," -").replace(/(?<!\d)[.:]|[.:](?!\d)|\/(?![\p{L}\d])|(?<![\p{L}\d])\/|[+-](?!\$?\d)|(?<=\d)-/gu," "),s=a=>a.replace(/\s+/g," ");return{text:s(bc.reduce((a,[r,i])=>s(a.replace(r,i)),s(yc(` ${n} `)))).trim(),broken:o}}const gc=[["cash","달러|달라|딸라|불|usdt|usd|dollars?|bucks?|tether|테더|\\$"],["percent","%|퍼센트|퍼|프로|percent|pct"],["foreign","(?:만|천|백)*원|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|엔|위안|파운드|(?!\\$)\\p{Sc}"],["count","(?:만|천|백)?(?:개|주)|k|m|shares?|coins?|tokens?|pieces?|units?|만(?:달러|불)?|천(?:달러|불)?|백(?:달러|불)?"]],$c=new RegExp(`^(?<before>[+-]?)(?<money>\\p{Sc}?)(?<inside>[+-]?)(?<n>\\d+(?:\\.\\d+)?)(?:${gc.map(([e,t])=>`(?<${e}>${t})`).join("|")})?(?:어치|치|짜리|정도|쯤|가량|만큼|씩|만)*(?<ending>로|으로|까지|보다|에|이|가|을|를|은|는|의)?만?(?:이?요|예요|이에요)?$`,"u"),kc={k:1e3,m:1e6,백:100,천:1e3,만:1e4},vc=/[개주a-z]$/;function Ac(e){const{before:t,money:o,inside:n,n:s,cash:a,percent:r,foreign:i,count:d,ending:c}=$c.exec(e)?.groups??{};if(!s)return;const u=t||n;if(i||o&&o!=="$")return[{is:"foreign",text:e}];if(d)return[{is:"count",text:e,...vc.test(d)&&{n:Number(s)*(kc[d.slice(0,1)]??1)}}];const y=c==="에"?[{is:"at",text:c}]:c&&/^(?:로|으로|까지|보다|이|가)$/.test(c)?[{is:"to",text:c}]:[];return[{is:r?"percent":a||o?"cash":"number",n:s,sign:u},...y]}const ts=/[가-힣]/;function xc(e){function t(a){const r=a.replace(/^[$#](?=\D)/,""),i=r.replace(lc,"");for(const d of[a,r,i,i.replace(/(?:코인|토큰|주식)$/u,"")]){const c=d?jt(e,d):void 0;if(c)return{is:"coin",token:c}}}function o(a){if(a==="§day"||a==="§week"||a==="§month")return[{is:"every",every:a.slice(1)}];if(a==="§")return[];if(a==="§odd")return[{is:"oddtime",text:""}];if(a==="§line")return[{is:"line",text:""}];const r=/^§t(\d+):(\d+)$/.exec(a);if(r)return[{is:"clock",hour:Number(r[1]),minute:Number(r[2])}];const i=t(a);if(i)return/로$/.test(a)&&!jt(e,a)?[i,{is:"to",text:"로"}]:[i];const d=Ac(a);if(d)return d;const c=/^(\d)\/(\d)(?:만|씩|을|를)?$/.exec(a);if(c&&Number(c[1])>0&&Number(c[1])<Number(c[2]))return[{is:"part",n:Number(c[1])/Number(c[2])}];if(/^(?:half|절반|반절|반)(?:만|을|은|정도|만요|이요|요)?$/.test(a))return[{is:"part",n:.5}];if(a==="quarter")return[{is:"part",n:.25}];if(a==="third")return[{is:"part",n:1/3}];const u=/^(\d{1,2})(?:st|nd|rd|th|일|일에|일날)$/.exec(a);if(u)return[{is:"monthday",n:Number(u[1])}];const y=pc.find(([J])=>J.test(a));if(y)return[{is:"weekday",n:y[1]}];const L=hc.get(a);if(L)return[{is:"half",half:L}];if(/^[a-z]+n't$/.test(a))return[{is:"not",text:a}];const x=dc.get(a);if(x)return x==="filler"?[]:[{is:x,text:a}];const G=uc.find(([,J])=>J.test(a));if(G)return G[0]==="filler"?[]:G[0].map(J=>({is:J,text:a}))}function n(a,r){return r.has(a)||r.set(a,s(a,r)),r.get(a)}function s(a,r){const[,i,d]=/^(\$?\d+(?:\.\d+)?)([a-z$][a-z\d$&]*)$/.exec(a)??/^([a-z]+)(\d+(?:\.\d+)?)$/.exec(a)??[];if(i&&d&&!ts.test(a)){const c=[o(i),o(d)];return c.every(u=>u?.some(y=>y.is==="coin"||y.is==="number"||y.is==="cash"))?c.flatMap(u=>u):void 0}if(!(!ts.test(a)||a.length>24))for(let c=a.length-1;c>0;c--){const[u,y]=[a.slice(0,c),a.slice(c)];if(/[\d.]$/.test(u)&&/^[\d.]/.test(y)||u.length===1&&!"다좀반금".includes(u))continue;const L=o(u);if(!L)continue;const G=(y.length>1||y==="사"&&L.some(J=>J.is==="coin"||J.is==="cash")?o(y):void 0)??n(y,r);if(G)return[...L,...G]}}return a=>{const{text:r,broken:i}=wc(a),d=r.split(" ").filter(Boolean),c=[],u=new Map;for(let y=0;y<d.length;){const L=[4,3,2].map(G=>({n:G,name:d.slice(y,y+G)})).filter(({n:G,name:J})=>J.length===G&&!J.some(H=>/^[§\d]/.test(H))).map(({n:G,name:J})=>({n:G,coin:t(J.join(" "))??t(J.join(""))})).find(({coin:G})=>G);if(L){c.push(L.coin),y+=L.n;continue}const x=d[y++]??"";c.push(...o(x)??n(x,u)??[{is:"odd",text:x}])}return{parts:Mc(c),broken:i}}}function Sc(e,t){if(e===24&&!t)return 0;if(!(e>23))switch(t){case void 0:return e;case"am":case"dawn":return e>12?void 0:e%12;case"morning":return e>12?void 0:e;case"pm":case"afternoon":return e<12?e+12:e;case"noon":case"day":return e<10?e+12:e;case"evening":return e===12?void 0:e<12?e+12:e;case"night":return e===12?0:e>=6&&e<12?e+12:e;case"midnight":return e===12||e===0?0:void 0}}const Tc={morning:9,noon:12,evening:19,night:21,midnight:0},Pc=e=>e?.is==="at"?e.text:void 0;function Mc(e){const t=e.some(u=>u.is==="every"),o=e.map((u,y)=>t&&u.is==="number"&&(e[y-1]?.is==="at"||Pc(e[y+1])==="에")?{is:"clock",hour:Number(u.n),minute:0}:u),n=o.filter(u=>u.is==="clock"),s=[...new Set(o.flatMap(u=>u.is==="half"?[u.half]:[]))],a=o.filter(u=>u.is!=="clock"&&u.is!=="half");if(!n.length&&!s.length)return a;const[r]=n,i=s[0]&&Tc[s[0]],d=r?Sc(r.hour,s[0]):i,c=r?.minute??0;return n.length>1||s.length>1||d===void 0||c>59?[...a,{is:"oddtime",text:""}]:[...a,{is:"time",hour:d,minute:c}]}const bn=e=>e.kind==="unknown"&&["no-token","word","unclear"].includes(e.reason),Nc=[[/^((내\s*)?(잔고|잔액|계좌|지갑|돈|손익|수익률?|보유\s*(코인|종목)|포지션)|(\S+\s+){0,3}얼마나?\s*(있|남|벌|잃|가지고|갖고)\S*|(내\s*)?(잔고|잔액|손익|수익|돈)(은|는|이|가)?\s*얼마\S*|(내\s*)?돈(은|이)?\s*어디\S*(\s*있\S*)?|(what('?s|\s+is)\s+)?((my|open)\s+)*(balance|portfolio|holdings|positions?|wallet|money|profits?|pnl)|where('?s|\s+is|\s+are)\s+my\s+(money|balance|funds|usdt|coins)|what('?s|\s+is)\s+in\s+(my|the)\s+(wallet|account)|is\s+(this|it)\s+(real|pretend|fake)\s+money|((이거|이건|이게|지금)\s*)?(진짜|가짜|실제)\s*돈(이야|이에요|인가요?|입니까|이냐|이죠|이지|맞\S*)|what\s+do\s+i\s+have|(how\s+(much|many)|what)\b.*\bi\s+(have|own|hold))$/,"balance"],[/^(남(이|들이)\s*보는\s*(것|거|걸|나|내\s*모습)|남에게\s*보이는\s*(것|거)|남(의|들)\s*눈(으로\s*보기)?|남|(누가|남(이|들이))\s*((뭐|뭘|무엇을)\s*)?(봐|볼|보)\S*(\s*수\s*있\S*)?|who (can see|sees)\b.*|(how\s+well\s+)?am\s+i(\s+(well|really|still|now))*\s+(hidden|private|anonymous|visible|exposed)(\s+now)?|how\s+(well\s+)?(hidden|private|anonymous)\s+am\s+i(\s+now)?|((나|저)(는|은)?\s*)?((지금|얼마나|잘|제대로)\s*)*(숨|들키|들켰)\S*(\s*있\S*)?|(the\s+)?stranger|strangers?('s)?\s*view|others(\s+see)?|what\s*(do\s*)?(others|strangers)\s*see(\s+of\s+me)?|eye)$/,"eye"],[/^(입금|충전|돈\s*넣기|(돈|입금)\s*어떻게\s*(넣|해|하)\S*|((내|입금|지갑|계좌)\s*)*주소(는|가)?(\s*(뭐|어디)\S*)?|deposit|add\s*(money|funds)|top\s*up|where\s+(do|should|can|must)\s+i\s+(send|transfer)\b.*|((what('?s|\s+is)|where('?s|\s+is))\s+)?((my|the|deposit|wallet)\s+)*address)$/,"deposit"],[/^(출금|인출|송금|보내기|돈\s*빼기|withdraw(al)?|send|send\s*out|send\s*money)$/,"withdraw"],[/^(규칙|((내|하루|오늘|한\s*번)\s*)*(한도|설정)(는|은|가|이|를|을)?(\s*얼마\S*|\s*[\d.,]+\s*(달러|불|usdt)?(으로|로)?(\s*(해|바꿔|올려|내려|설정)\S*(\s*줘\S*)?)?|\s.*(바꿔|바꿀|변경|올려|올릴|높여|내려|낮춰|늘려|줄여)\S*(\s*줘\S*)?)?|rules|(my\s+)?limits?|((daily|day)\s+)?limit\s+(to\s+)?\$?[\d.,]+(\s*(usdt|dollars?))?|(change|raise|lower|increase|reduce|set)\s+(my\s+|the\s+)?((daily|day)\s+)?limits?(\s+(to|at)\s.*)?|max(imum)?\s+(per\s+)?(day|trade|buy)\b.*|daily\s+max(imum)?\b.*|((change|open)\s+(my\s+|the\s+)?)?settings)$/,"rules"],[/^((가격\s*)?(알림|알람)(\s*(추가|설정)(하기)?)?|새\s*알림|(my\s+)?alerts?|price\s*alerts?|(new|add)\s+(an\s+)?alert)$/,"alerts"],[/^(예약|(예약|정기|자동)\s*(매수|구매)|(my\s+)?plans?|schedules?|scheduled\s*buys?)$/,"plans"],[/^(목록|((코인|종목|토큰|주식)\s*)?(코인|종목|토큰|주식|목록)|((뭐|뭘|무엇을)|(무슨|어떤|어느)\s*(코인|종목|토큰|주식)[을를이가은는]?)\s*(살\s*수\s*)?있\S*|가격|시세|(coin|token|stock)?\s*list|tokens|coins|stocks|prices?|(what|which)\s+((coins?|tokens?|stocks?)\s+)?(can\s+(i|you)\s+(buy|sell|trade)|do\s+you\s+(have|trade|support)|are\s+(there|listed|supported)))$/,"tokens"],[/^(도움말|도움|도와\s*(줘요?|주세요)|사용법|어떻게\s*(써|쓰|사용|하|작동|동작)\S*|뭐\s*할\s*수\s*있\S*|고객\s*센터|상담(원|사)?|문의(하기)?|(i\s+need\s+)?help(\s+me)?|support|contact|commands|how\s+do(es)?\s+(this|it|you|the)(\s+bot)?\s+work|how\s+(to|do\s+i|can\s+i)\s+use\s+(this|it|you|the)(\s+bot)?|what\s+can\s+(you|i)\s+do)$/,"help"],[/^((i\s+have\s+)?(a\s+|some\s+|more\s+)?questions?|faqs?|q\s*&\s*a|ask(\s+you)?(\s+(something|a\s+question|questions))?|what\s+can\s+i\s+ask(\s+you)?|자주\s*묻는\s*(것|거)|((자주\s*묻는|다른)\s*)?질문(이|이요|요|들|\s*목록)?(\s*(있|할|하|좀)\S*)?|((뭐|뭘|무엇을|뭐든)\s*(좀\s*)?)?물어\s*(볼|봐)\S*(\s*(게|것|거|수|돼|되)\S*)?(\s*있\S*)?|궁금(해|한)\S*(\s*(게|것|거|점)\S*)?(\s*(있|많)\S*)?)$/,"questions"],[/^(메뉴|더\s*보기|시작|(다시\s*)?처음(으로|부터)?(\s*(다시|시작|할래|하기)\S*)*|다시\s*시작\S*|초기화\S*|홈|메인|뒤로(\s*가기)?|안녕|안녕하세요|하이|헬로우?|ㅎㅇ+|좋은\s*(아침|저녁|하루)\S*|(main\s*)?menu|home|back|start(\s+(over|again|from\s+(scratch|the\s+beginning)))?|restart|reset|begin(\s+again)?|(hi|hello|hey)(\s+(there|bot))?|good\s+(morning|afternoon|evening|night)|gm|gn)$/,"menu"],[/^(연습\s*(그만|끝|끝내기|종료|나가기)(\s*할래|\s*해줘)?|(leave|stop|end|quit|exit)\s+(the\s+)?(practice|demo)|(진짜|실제)\s*(돈|계좌)\S*(\s*할래\S*)?|실전|real\s+(money|account))$/,"leave"],[/^(모의\s*(투자|거래)|paper\s*trad(e|ing)|연습(\s*모드)?(\s*(할래|할게|시작|해볼래|하고\s*싶어)\S*)?|(start\s+)?(the\s+)?(practice|demo)(\s+mode)?|try)$/,"practice"],[/^(언어(\s*(변경|바꾸기|바꿔\s*줘))?|(한국어|한국말|영어|한글)(로)?(\s*(해\s*줘|바꿔\s*줘|변경|말해\s*줘|할래))?|(change\s+)?(the\s+)?language|((switch|change)\s+to\s+|speak\s+|in\s+)?(english|korean))$/,"language"],[/^((회원\s*|계정\s*|계좌\s*)?탈퇴|(내\s*)?(정보|기록|데이터|계정|계좌)\s*(모두|전부|다)?\s*(지우기|지워\s*줘?|삭제)|forget(\s*me)?|(delete|remove|erase|close)\s*(all\s+)?(my\s*)?(data|account|everything|history)|stop\s+watching(\s+(me|my\s+account))?)$/,"forget"],[/^(고마워요?|고맙습니다|고맙다|감사합니다|감사해요|감사|땡큐|ㄱㅅ|ㄳ|수고(했어요?|하셨습니다)?|(thanks?(\s+you)?(\s+(so|very)\s+much|\s+a\s+lot)?|thx|ty)(\s+(bro|man|mate))?)$/,"thanks"],[/^(네+|넵|넹|예|응|ㅇㅇ|ㅇㅋ|오케이|오키|좋아요?|그래요?|맞(아요?|습니다|음)|확인|승인(\s*할게요?|\s*해\s*줘요?)?|해\s*줘요?|yes(\s+please)?|yeah|yep|yup|y|ok(ay)?|sure|(that'?s\s+)?(right|correct)|do\s+it|go(\s+ahead)?|confirm|approved?|👍|👌|✅|🆗)$/,"yes"],[/^(아니요?|아뇨|ㄴㄴ+|노노|(안\s*(해|할래|사|살래)|싫어|(사지|하지)\s*마)(요|세요)?|나중에(\s*할게요?)?|no(\s+thanks?)?|nope|nah|((no|nope|nah),?\s+)?(don'?t|not\s+now|(maybe\s+)?later|forget\s+it|never\s*mind)|nvm|👎|❌)$/,"no"]],Ic=/^(?:please\s+|i\s+(?:want|need|would\s+like)\s+to\s+|i'd\s+like\s+to\s+|(?:how|where)\s+(?:do|can)\s+i\s+|(?:can|could)\s+(?:i|you)\s+)?(?:(?:show|open|see|check)\s+(?:me\s+)?(?:my\s+|the\s+)?)?|\s*(?:좀\s*)?(?:보여\s*줘|보여\s*주세요|알려\s*줘|알려\s*주세요|열어\s*줘|확인|볼래|please)$/g,Oc=/자동\s*(매매|거래)|알아서\s*(사|팔|매매|거래|투자)|\b(auto|copy)[- ]?trad(e|es|ing)\b|\b(trade|invest) for me\b/,os=16,To=1e-4,Bc=300,Te=(e,t)=>({kind:"unknown",reason:e,...t&&{word:t}});function Ec(e){const t=e.trim().toLowerCase().replace(/^\/(\w+)(@\w+)?/,"$1").replace(/[!?.~\s]+$/,"").replace(/\s+/g," ").replace(/[’‘`´]/g,"'");if(e.trim()==="?")return{kind:"help"};if(Oc.test(t))return Te("alone");for(const o of[t,t.replace(Ic,"").trim()])for(const[n,s]of Nc)if(n.test(o))return{kind:s}}const Ho=new WeakMap;function Cc(e,t,o,n){if(t.length>Bc)return Te("unclear");const s=Ec(t);if(s)return s;const{text:a,coin:r,lost:i,stranger:d}=ec(e,t,n);if(i)return Te("link");const c=ns(e,a,o,r!==void 0);if(!bn(c))return c;if(r)return ns(e,r,o);const u=c.kind==="unknown"&&c.reason==="no-token";if(d)return Te(u?"no-token":"address",Zt(d));const y=u&&!lo(a)?void 0:mn(a);if(y)return y==="deposit"||y==="withdraw"?{kind:y}:{kind:"about",topic:y};const{words:L,known:x}=Bt(a);return x===L?Te("unclear"):c}function ns(e,t,o,n=!1){Ho.has(e)||Ho.set(e,xc(e));const{parts:s,broken:a}=Ho.get(e)(t),r=(...T)=>s.some(Y=>T.includes(Y.is)),i=T=>s.filter(Y=>Y.is===T),d=i("coin").map(T=>T.token),c=[...new Set(d)].filter(T=>T.symbol!==ae),u=c.length===1?c[0]:void 0,y=i("odd").map(T=>T.text),L=T=>[...new Set(i(T).map(Y=>Number(Y.n)))],x=r("buy","sell","swap"),G=r("every"),[J]=[["if"],["up","down","above","below","hit"],["at"]].map(T=>s.findIndex((Y,oe)=>T.includes(Y.is)&&(Y.is!=="at"||H(oe)))).filter(T=>T>=0);function H(T){const Y=s[z(T)?T-1:T+1];return Y?.is==="cash"||Y?.is==="number"||Y?.is==="percent"&&Y.sign!==""&&!r("alert")}function z(T){const Y=s[T];return!!Y&&"text"in Y&&/[가-힣]/.test(Y.text)}const K=J!==void 0||r("limit"),me=T=>T.swapProviders.length?{kind:"coin",token:T}:Te("not-tradable",T.symbol),R=r("cash","number","percent");if(rc(t))return u?me(u):{kind:"about",topic:mn(t)==="wait"?"wait":"advice"};const C=x&&u&&R&&/^\s*(?:can|could|would|will) you\b|줘|줄/i.test(t),g=ic(t)??(y.length&&!C&&lo(t)?mn(t):void 0);if(g==="deposit")return{kind:"deposit"};if(g&&g!=="withdraw"){const T=g==="cost"&&!R&&!/fee|gas|slippage|commission|charge|수수료|가스|슬리피지/i.test(t);return u&&(T||g==="safe")?me(u):{kind:"about",topic:g}}if(a&&(x||G||r("alert")||o))return Te("no-amount");if(r("off")||r("not")&&(x||c.length>0))return r("alert")?{kind:"alerts"}:G||r("plan")?{kind:"plans"}:c.length>1?Te("one-at-a-time"):{kind:"cancel",...c[0]&&{token:c[0]}};const f=r("line")&&u&&!r("cash","number","percent","alert","if")&&/(?:손절|익절)매?(?:해|하|할|쳐|치|[\s.!~ㅠㅜ]*$)|\btake (?:some )?profits?\b/i.test(t);if(r("line")&&!f)return j()??{kind:"rules"};if(c.length>1&&(x||G||r("alert"))||r("buy")&&r("sell")||x&&r("deposit","withdraw"))return Te("one-at-a-time");if(r("foreign")&&(x||G||r("alert")||c.length>0||s.length===1||o))return Te("only-usdt");const M=s.some(T=>"sign"in T&&T.sign==="-"),b=T=>{const Y=c[0]??(y.length?void 0:T),oe=y.filter(de=>!es(de));return Y?Y.swapProviders.length?{token:Y}:{no:Te("not-tradable",Y.symbol)}:oe.length?{no:Te("no-token",oe.reduce((de,ie)=>ie.length>de.length?ie:de))}:r("swap")||!d.length?{}:{no:Te("cash-token")}},W=()=>{const[T,Y]=[L("cash"),L("number")],[oe=0,de]=T.length?T:Y,ie=T.length>0||oe>=1||o&&!x,we=i(T.length?"cash":"number")[0]?.n??"";return!oe||de!==void 0||!ie||we.length>os||M||r("percent","part","all","except","count")?{sure:!1}:{spend:we,sure:T.length+Y.length===1}},B=()=>{const T=[...new Set([...L("percent").map(ie=>ie/100),...i("part").map(ie=>ie.n),...o?.purpose==="sell"&&!x&&!c.length?L("number").map(ie=>ie/100):[]])];if(M||r("cash","count")||r("number")&&(x||c.length>0||o?.purpose!=="sell")||i("percent").length+i("part").length>1)return;if(r("all")&&!r("except"))return T.every(ie=>ie===1)?1:void 0;const[Y=0,oe]=T,de=r("except")&&Y>0?1-Y:Y;return oe===void 0&&de>=To&&de<=1?de:void 0},A=(T,Y)=>y.length||!Y?{kind:"unsure",guess:T,odd:y}:T;function I(){const[T=0,Y]=[...i("count").map(oe=>oe.n??0),...L("number")];return!r("cash")&&Y===void 0&&!M&&T>0&&T<1e15?T:void 0}function D(T){const{spend:Y=x?void 0:T?.spend,sure:oe}=W(),{token:de,no:ie}=b(T?.token);if(ie&&!(Y&&ie.kind==="unknown"&&ie.reason==="cash-token"))return ie;if(!de)return{kind:"pick",purpose:"buy",...Y&&{spend:Y},...r("memes")?{shelf:"meme"}:r("stocks")?{shelf:"stock"}:{}};const we=Y?void 0:I(),Ie=x&&c.length>0&&!r("cash");return Y?A({kind:"buy",token:de,spend:Y,...Ie&&{bare:Ie}},oe||T?.spend===Y&&!r("cash","number","percent","part","all","except","count")):{kind:"pick",purpose:"buy",token:de,...we&&{many:we}}}function _(T){const Y=B()??(x||r("cash","number","percent","part","count")?void 0:T?.fraction);if(r("except")&&!r("percent","part","cash","number","count"))return Te("one-at-a-time");const{token:oe,no:de}=b(T?.token);if(de)return de;const[ie=0,we]=L("cash"),[Ie,xe]=Y||!oe||r("percent","part","all")?[]:[I(),we===void 0&&!r("number","count")&&!M&&ie<1e15?ie:void 0];return!oe||!Y?{kind:"pick",purpose:"sell",...oe&&{token:oe},...Y&&{fraction:Y},...Ie&&{many:Ie},...xe&&{worth:xe}}:A({kind:"sell",token:oe,fraction:Y},!0)}function U(){if(!r("swap"))return r("sell")?"sell":"buy";const T=s.find((oe,de)=>oe.is==="coin"&&s[de+1]?.is==="to"&&z(de+1));if(T)return T.token.symbol===ae?"sell":"buy";if(d.length&&!c.length&&s.some((oe,de)=>oe.is==="coin"&&s[de-1]?.is==="to")||d.length===1&&c.length===1&&!r("cash","number")&&r("percent","part","all"))return"sell";const Y=s.filter(oe=>oe.is==="coin"||oe.is==="cash").at(-1);return Y&&d.length+i("cash").length>1&&(Y.is==="cash"||Y.is==="coin"&&Y.token.symbol===ae)?"sell":"buy"}function Q(T){const[Y,oe,de,ie]=[new Set(i("every").map(v=>v.every)),new Set(i("weekday").map(v=>v.n)),new Set(i("monthday").map(v=>v.n)),i("time")],[we]=Y;if(!(Y.size<=1&&oe.size<=(we==="week"?1:0)&&de.size<=(we==="month"?1:0)&&[...de].every(v=>v>=1&&v<=28)&&(we||!ie.length))||K||r("sell","later","oddtime"))return Te("time");const xe=we?{every:we,hour:ie[0]?.hour??9,minute:ie[0]?.minute??0,...we==="week"&&{weekday:[...oe][0]??1},...we==="month"&&{monthday:[...de][0]??1}}:T?.time,{token:k,no:l}=b(T?.token);if(l)return l;const h=W(),p=h.spend??T?.spend;return!k||!p||!xe?{kind:"pick",purpose:"plan",...k&&{token:k},...p&&{spend:p},...xe&&{time:xe}}:A({kind:"plan",token:k,spend:p,time:xe},h.sure||h.spend===void 0)}function re(T){const{token:Y,no:oe}=b(T?.token);if(oe)return{missing:oe};const de={missing:{kind:"pick",purpose:"alert",...Y&&{token:Y}}};if(!Y)return de;const ie=s.flatMap((q,se)=>q.is==="cash"||q.is==="number"||q.is==="percent"?[{...q,i:se}]:[]),[we,Ie]=J===void 0||!x?ie:z(J)?ie.filter(q=>q.i<J).slice(-1):ie.filter(q=>q.i>J).slice(0,1),xe=r("down","below")||we?.sign==="-",k=r("up","above")||we?.sign==="+",l=xe?"below":k?"above":void 0;if(!we&&T?.pct&&l&&!(k&&xe)&&!y.length)return{found:{token:Y,pct:T.pct,when:l}};const h=Number(we?.n);if(!we||Ie||!(h>0)||k&&xe)return de;const p=we.i,v=y.length?{odd:y}:{};if(we.is==="percent"&&!l&&!y.length)return h<100?{missing:{...de.missing,pct:h}}:{found:{token:Y,pct:h,when:"above"},used:p};if(we.is==="percent")return l&&!(xe&&h>=100)?{found:{token:Y,pct:h,when:l,...v},used:p}:de;const E=(r("by")||we.sign!==""||r("up","down"))&&!r("above","below","hit","to","at");return{found:{token:Y,price:h,...l&&{when:l},...E&&{move:E},...v},used:p}}const S=T=>{const Y=re(T);return"missing"in Y?Y.missing:{kind:"alert",...Y.found}};function O(T,Y){const[oe,de]=s.filter((Ie,xe)=>xe!==Y&&["cash","number","percent","part","all","count","except"].includes(Ie.is));if(!oe||de||"sign"in oe&&oe.sign)return{side:T};const ie="n"in oe?Number(oe.n):NaN;if(T==="buy")return(oe.is==="cash"||oe.is==="number")&&ie>0&&oe.n.length<=os?{side:T,amount:ie}:{side:T};const we=oe.is==="all"?100:oe.is==="part"?ie*100:oe.is==="percent"?ie:0;return we>=100*To&&we<=100?{side:T,share:we}:{side:T}}function j(){const[T,Y]=c,[oe,de]=L("percent"),ie=/손절|스탑|\b(?:stop|loss)\b/i.test(t)?"below":"above";if(!(!T||Y||y.length||!oe||de||ie==="below"&&oe>=100||r("cash","number","part","count","except")))return T.swapProviders.length?{kind:"when",side:"sell",share:100,token:T,pct:oe,when:ie,ofCost:!0}:Te("not-tradable",T.symbol)}const w=T=>o?.purpose===T&&!c.length&&r("cash","number","percent","part","all")?o:void 0;if(G&&r("alert")&&!x)return Te("time");if(G)return Q(o?.purpose==="plan"&&!x?o:w("plan")??w("buy"));if(r("alert")&&!(x&&K))return x&&R?Te("one-at-a-time"):!c.length&&!y.length&&!R?{kind:"pick",purpose:"alert"}:r("price")&&!K&&!R?D():S(w("alert"));if((x||c.length>0&&R)&&r("later","time","oddtime","weekday","monthday"))return Te("time");const[F,ee]=s;if(x&&F?.is==="at"&&ee&&"n"in ee&&Number(ee.n)<=24)return Te("time");if(x&&K){const T=re();if("found"in T){const Y=T.found.price!==void 0&&!r("if","up","down","above","below","hit"),oe=U()==="sell"&&T.found.pct!==void 0&&(J!==void 0&&s[J]?.is==="at"||/\d ?x\b|\bx\d|\bdoubles\b|[두세네섯열\d] ?배/i.test(t));return{kind:"when",...O(U(),T.used),...Y&&{limit:Y},...T.found,...oe&&{ofCost:oe}}}return T.missing.kind==="unknown"&&T.missing.reason!=="no-token"?T.missing:Te("alone")}if(f)return _();if(r("plan"))return Q();if(x)return U()==="sell"?_(w("sell")):D(w("buy"));if(r("deposit"))return{kind:"deposit"};if(r("withdraw"))return{kind:"withdraw"};if(u&&y.length&&lo(t))return me(u);if(n&&(y.length||K))return Te("unclear");const V=c.length>0||r("cash","number","percent","part","all","memes","stocks","count")||o?.purpose==="plan"&&r("time","weekday","monthday")||o?.pct!==void 0&&r("up","down","above","below");if(o&&V&&c.length<=1)return{buy:D,sell:_,plan:Q,alert:S}[o.purpose](o);if(u){if(K&&R)return S();if(r("cash","number")){const T=D();return T.kind==="buy"?{kind:"unsure",guess:T,odd:y}:T}if(!y.length||r("price"))return D()}if(!y.length&&!c.length&&r("memes","stocks","cash"))return D();if(r("limit")&&!c.length&&!R)return Te("alone");if(d.length>0&&!c.length&&!R&&(s.length===1||lo(t)))return Te("cash-token");const[ne,be]=y;return ne&&!be&&/^[^\s/]\S{0,29}$/.test(t.trim())&&!es(ne)?Te(o&&!o.token?"no-token":"word",ne):Te("unclear")}const Lc=36e5,ss=e=>e.nextAt+(e.late??0);function Dc(e){try{return new Intl.DateTimeFormat("en-US",{timeZone:e}),!0}catch{return!1}}function Lo(e,t){const o=Jt("en",{timeZone:e,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).formatToParts(t),n=s=>o.find(a=>a.type===s).value;return{year:+n("year"),month:+n("month"),day:+n("day"),hour:+n("hour"),minute:+n("minute")}}function Uc(e,t){const o=Lo(e,t);return`${o.year}-${_e(o.month)}-${_e(o.day)}`}function Ma(e,t,o,n,s,a){const r=Date.UTC(t,o-1,n,s,a),i=c=>{const u=Lo(e,c);return r-Date.UTC(u.year,u.month-1,u.day,u.hour,u.minute)};let d=r;for(let c=0;c<2;c++)d+=i(d);return d+Math.max(0,i(d))}function jc(e,t){const{year:o,month:n,day:s}=Lo(e,t);return Ma(e,o,n,s,0,0)}function Na(e,t,o){const n=Lo(t,o);for(let s=0;s<=62;s++){const a=new Date(Date.UTC(n.year,n.month-1,n.day+s));if(e.every==="week"&&a.getUTCDay()!==(e.weekday??1)||e.every==="month"&&a.getUTCDate()!==(e.monthday??1))continue;const r=Ma(t,a.getUTCFullYear(),a.getUTCMonth()+1,a.getUTCDate(),e.hour,e.minute);if(r>o)return r}throw new Error("no due date found")}function Wc(e,t){return e.flatMap(o=>{const n=t(o.symbol);return n===void 0?[]:o.hitAt!==void 0||(o.when==="above"?n>=o.price:n<=o.price)?[{alert:o,price:n}]:[]})}function Ia(e){let t=[];for(const o of e)if(o.kind==="trade"&&o.paid&&o.got){const n=pt(o)==="buy",[s,a]=n?[o.got,o.paid]:[o.paid,o.got];t=Rt(t,{side:n?"buy":"sell",symbol:s.symbol,amount:s.amount,cash:a.amount})}else o.kind==="in"&&o.got&&o.got.symbol!==ae?t=Rt(t,{side:"buy",symbol:o.got.symbol,amount:o.got.amount,cash:NaN}):o.kind==="out"&&o.paid&&o.paid.symbol!==ae&&(t=Rt(t,{side:"sell",symbol:o.paid.symbol,amount:o.paid.amount,cash:0}));return t.filter(o=>o.cost>0)}function Fc(e,t){const o=Ia(e).find(n=>n.symbol===t.symbol);return o&&t.amount<=o.amount*(1+1e-6)?o.cost*Math.min(1,t.amount/o.amount):void 0}const as=(e,t)=>Math.abs(e-t)<=Math.max(Math.abs(e),Math.abs(t))*1e-6;function Rc(e,t,o,n){const{amount:s,cost:a}=e??{amount:0,cost:0};return o?n===void 0||e?.cost===0?0:a+(t-s)*n:a*Math.min(1,t/s)}function Yc(e,t,o,n){const s=new Map(Ia(o).map(a=>[a.symbol,a]));return Object.entries(t).flatMap(([a,r])=>{if(a===ae||!(r>0))return[];const i=e.find(y=>y.symbol===a),d=s.get(a),c=i?.amount??0,u=r>c&&!as(r,c);return[{symbol:a,amount:r,cost:d&&as(d.amount,r)?d.cost:Rc(i,r,u,n(a)),alerted:!u&&i?.alerted===!0,cheered:!u&&i?.cheered===!0}]})}const uo=6e4,Hc=20,qc=864e5,_c=10*6e4,Oa={handed:10*6e4,going:10*6e4,unknown:30*6e4,done:30*6e4};function zc(e){const t=new Set(e.filter(o=>Oa[o.state]===void 0).slice(0,Math.max(0,e.length-Hc)));return e.filter(o=>!t.has(o))}const Kc={handed:[],going:["handed","lost"],unknown:["handed","going"],done:["handed","going","unknown","lost","failed"],failed:["handed","going","unknown"]},Gc={handed:"handed",going:"sent",unknown:"unknown",lost:"failed",failed:"failed",done:"filled",seen:"filled"},qo=({paid:e,leaves:t})=>e&&{symbol:e.symbol,amount:t??e.amount},Vc=(e,t)=>e?.symbol===t?.symbol&&Math.abs((e?.amount??0)-(t?.amount??0))<=(e?.amount??0)*1e-4,ho=(e,t)=>({kind:e.paid?e.got?"trade":"out":"in",at:t?.at??e.at,paid:e.paid,got:t?.got&&!(e.got&&mt(t.got.symbol))?t.got:e.got,hash:e.hash,...e.unasked&&e.paid?{withFee:!0}:{},...e.open!==void 0?{open:e.open}:!e.paid&&!e.unasked?{open:!0}:{}}),Ba=e=>(e.going??[]).filter(t=>t.state==="done").map(t=>ho(t)),Gt=e=>On([...e.trail??[],...Ba(e)]),Qc=e=>t=>(t===ae?e.cash:e.positions.find(o=>o.symbol===t)?.amount??0)+Bn(Ba(e))(t);function Xc({chain:e,clock:t,countBuy:o,store:n}){const s=(g,f)=>!!g&&!!f&&mt(g.symbol)&&!e.tokens.some(M=>M.symbol===f.symbol),a=(g,f)=>Vc(g,f)||s(g,f),r=(g,f)=>g.hash&&f.hash?g.hash===f.hash:g.at>=f.at-uo&&g.at<=f.at+qc&&a(g.paid,qo(f))&&a(g.got,f.got),i=g=>g==="done"||g==="seen",d=g=>g===void 0||g==="lost"||g==="failed"?0:1;function c(g,f,M,b){f.paid&&f.got&&(f.paid.symbol===ae&&o(g,(d(M)-d(b))*f.paid.amount,f.at),i(M)!==i(b)&&n.count("trades",i(M)?1:-1)),f.state=M,f.since=t(),g.going?.includes(f)||(g.going=zc([...g.going??[],f])),f.order&&n.updateOrder(f.order,W=>{W.status=Gc[M],f.hash&&(W.txHash=f.hash)})}function u(g,f,M){f.hash=M.hash,c(g,f,"seen",g.going?.includes(f)?f.state:void 0);const b=ho(f,M);return g.trail=eo(g.trail,b),b}function y(g,f){const M=g.trail?.find(b=>b.hash===f.hash);return M&&{...M,paid:qo(f)}}function L(g,f,M,b,W){f.unasked?(c(g,f,"failed","seen"),g.going=g.going?.filter(B=>B!==f)):(c(g,f,M,"seen"),f.hash=void 0,f.missed=b.missed),u(g,b,W)}function x(g,{state:f,...M}){const b=g.going?.find(U=>U.id===M.id);if(b?.state==="seen"&&f==="failed")return G(g,b);if(b&&!Kc[f].includes(b.state))return;const W=Object.fromEntries(Object.entries(M).filter(([,U])=>U!==void 0)),B=b?.state,A=Object.assign(b??{since:0,state:f},W,b&&{at:b.at}),I=A.hash?g.trail?.find(U=>U.hash===A.hash):void 0,D=U=>U.unasked&&!b&&f!=="handed"&&f!=="failed"&&r(ho(U),A),_=g.going?.find(U=>U!==A&&(I?U.hash===A.hash:D(U)));if(!(I&&!_))return n.update(g.id,U=>{_?L(U,_,"unknown",A,y(U,_)??ho(_)):c(U,A,f,B)}),_?void 0:B??"new"}function G(g,f){const M=y(g,f),b=M&&H(g,M);if(!(!b||b.state==="failed"))return n.update(g.id,W=>L(W,f,"failed",b,M)),"seen"}function J(g,f){const M=g.going?.find(b=>b.id===f&&b.state==="handed");if(M)return n.update(g.id,b=>{c(b,M,"failed","handed"),b.going=b.going?.filter(W=>W!==M)}),M}function H(g,f){const M=b=>b.hash?2:b.state==="failed"?0:1;return(g.going??[]).filter(b=>b.state!=="seen"&&r(f,b)).sort((b,W)=>M(b)-M(W)).at(-1)}function z(g,f,M){const b=qo(M);if(!b)return!1;const W=M.state!=="seen"&&M.state!=="failed"&&t()-f.at<_c&&(H(g,f)??M)===M,B=r({...f,paid:b,got:f.got??M.got},M);if(!f.paid)return B||W&&!M.got&&f.got?.symbol===b.symbol&&f.at>=M.at-uo;const A=!!M.got&&!f.got&&f.paid.amount>=b.amount*(1-1e-4),I=f.paid.amount>b.amount*(1+1e-4);return B&&W&&f.paid.symbol===b.symbol&&(A||I)}const K=(g,f)=>ia(g.trail??[],f).some(M=>(g.going??[]).some(b=>z(g,M,b)));function me(g,f,M){const b=M?.state;let W=f;return n.update(g.id,B=>{B.going=B.going?.filter(A=>!(A.unasked&&A.hash===f.hash)),W=u(B,M??{id:f.hash??String(f.at),at:f.at,paid:f.paid,got:f.got,unasked:!0,state:"seen",since:0},f)}),{from:b,step:W}}function R(g){const f=(g.going??[]).flatMap(b=>{const W=Oa[b.state];return W!==void 0&&t()-b.since>W?[{g:b,from:b.state,minutes:W/6e4}]:[]});if(!f.length)return[];const M=f.filter(({g:b,from:W})=>W!=="done"&&!b.missed);return n.update(g.id,b=>{for(const{g:W,from:B}of f)c(b,W,"lost",B);for(const{g:W}of M)W.missed=!0}),M}return{hear:x,drop:J,announced:H,halfShown:K,see:me,giveUp:R,movingIn:g=>(g.going??[]).some(f=>!f.paid&&(["handed","going","unknown"].includes(f.state)||t()-f.since<uo))}}const Zc=15e3,Jc=2*6e4;function ed(e,{done:t,receiptButtons:o},n){const{clock:s,coin:a,hasAccount:r,pricesOf:i,screen:d,some:c,store:u,words:y}=e,L=C=>[{text:y(C).b.menu,data:`${Ke}menu`}];function x(C,g,f,M,b,W=g.paid){const B=y(C),[A,I]=[g.paid,g.got];if(g.kind==="in"){const U=C.positions.some(Q=>Q.symbol===I.symbol&&Q.cost>0);return I.symbol!==ae?{text:B.arrivedCoin(c(C,I),mt(I.symbol)?"nothing":U?"price":"name"),buttons:[L(C)],quiet:!0}:{text:B.arrived(I.amount,C.cash,M,f),buttons:[[{text:B.b.waitCrowd,data:`${Ke}wait`,style:"primary"}],[{text:B.b.buy,data:`${Ke}buy`}]]}}const D=d("");if(g.kind==="out")return f?{text:B.sentOut(c(C,A),g.open===!0),buttons:[L(C)],quiet:!0}:{text:B.leftUnasked(c(C,A),u.wasOff(g.at)),buttons:[...D?[[{text:B.b.wallet,webApp:D,style:"primary"}]]:[],[{text:B.b.wasMe,data:`${Ke}wasme`}]],quiet:!1};const _=pt(g);return _==="sell"&&I.symbol!==ae?{text:B.swapped({paid:c(C,A),got:c(C,I)},u.wasOff(g.at)),buttons:o(C,g.hash,!0),quiet:!1}:t(C,_,(_==="buy"?I:A).symbol,A.amount,I.amount,{first:M,hash:g.hash,cost:Fc(b,W??A),elsewhere:f?void 0:u.wasOff(g.at)?"off":"unheard"})}function G(C,g){const f=y(C).step;return g.paid?g.got?g.paid.symbol===ae?f.buying(a(C,g.got.symbol)):f.selling(a(C,g.paid.symbol)):f.sending(c(C,g.paid)):f.adding(c(C,g.got))}const J=(C,g)=>C?.order&&g==="handed"?{replaces:C.order}:{};function H(C,g){const f=n.announced(C,g),M=s()-g.at;return f?{g:f,wait:(f.state==="handed"||f.state==="going")&&!f.order&&g.kind!=="in"&&M<Zc}:{wait:M<Jc&&!(g.kind==="in"&&!u.awaits(C.id))}}function z(C,g){const f=ia(C.trail??[],g),M=f.filter(b=>b.at<C.account.createdAt-uo&&!n.announced(C,b));return M.length&&u.update(C.id,b=>b.trail=eo(b.trail,...M)),f.filter(b=>!M.includes(b)).flatMap(b=>{const{g:W,wait:B}=H(C,b);if(B)return[];const A=Gt(C),I=b.kind==="in"?!(C.trail??[]).some(U=>U.kind==="in"):!$t(A),{from:D,step:_}=n.see(C,b,W);return W&&b.kind==="in"&&u.update(C.id,U=>U.waitingTold=void 0),D==="done"&&b.kind!=="in"?[]:[{...x(C,_,W!==void 0,I,g.slice(0,g.indexOf(b)),b.paid),...J(W,D),happened:b.at}]})}async function K(C,g,f){const M=u.has(C)?u.user(C):void 0;if(!M||!r(M))return[];const b=M.account.payAddress,W=(Q,re)=>Q.positions.find(S=>S.symbol===re)?.amount??0,B=await i(Object.entries(g).flatMap(([Q,re])=>Q!==ae&&re>W(M,Q)?[Q]:[]));if(!u.has(C))return[];const A=u.user(C);if(!r(A)||A.account.payAddress!==b)return[];const I=g[ae]??0,D=Yc(A.positions,g,f,Q=>B[Q]);(A.syncedAt===void 0||A.cash!==I||JSON.stringify(A.positions)!==JSON.stringify(D))&&u.update(C,Q=>Object.assign(Q,{cash:I,positions:D})),A.syncedAt=s();const _=y(A),U=z(A,f);for(const{g:Q,from:re,minutes:S}of n.giveUp(A))U.push({text:_.lost(G(A,Q),S,!!Q.paid&&!Q.got),buttons:[[{text:_.b.balance,data:`${Ke}bal`},...L(A)]],...J(Q,re)});return U}function me(C,g){if(!u.has(C))return[];const f=u.user(C);if(!r(f)||n.movingIn(f))return[];const[M,b]=[g.toFixed(4),f.account.depositAddress];if(f.waitingTold===M)return[];const W=()=>void u.update(C,I=>{I.account?.depositAddress===b&&(I.waitingTold=M)});if(g<.01)return W(),[];const B=y(f),A=d("?screen=deposit");return[{userId:C,about:"deposit",told:W,reply:{text:B.waiting(g),buttons:A?[[{text:B.b.moveIn,webApp:A,style:"success"}]]:void 0}}]}return{onBalances:K,onDepositWaiting:me,lacks:(C,g)=>n.halfShown(u.user(C),g)}}const td=15*6e4,Ea=10*6e4,od=2*864e5,qe=e=>e?"p":"r";function nd(e){const{store:t,sealer:o,chain:n,prices:s,mode:a}=e,r=e.appUrl?.replace(/\/$/,""),i=e.now??Date.now,d=e.random??Math.random,c=w=>w.lang??"en",u=w=>Eo[c(w)],y=w=>w.tz??zn(c(w)),L=w=>w.tz??(c(w)==="ko"?zn("ko"):void 0),x=(w,F)=>Ki(F,L(w),c(w),i()),G=(w,F)=>it(F,c(w),n.tokens.find(ee=>ee.symbol===F)),J=(w,F)=>Fs(F.amount,G(w,F.symbol)),H=w=>Ds(n).find(F=>F.symbol===w&&F.symbol!==ae),z=(w,F)=>{const ee=!H(F)&&n.tokens.find(V=>V.symbol===F&&V.symbol!==ae);return{text:ee?u(w).notTradable(G(w,ee.symbol).short):u(w).oldButton,buttons:[A(w)]}},K=w=>r?`${r}/${w}`:void 0,me=w=>a==="live"&&!!w.account?.payAddress,R=w=>!!w.practice&&(w.practising===!0||a==="practice"),C=w=>R(w)||me(w),g=(w,F)=>F?w.practice:w,f=(w,F)=>F?u(w).practiceTag:"",M=async w=>w.length?s.prices(w).catch(()=>({})):{},b=async w=>(await M([w]))[w],W=(w,F)=>{const ee=s.noneSince?.(w);return ee!==void 0&&i()-ee>=F?ee:void 0},B=(w,F)=>{const ee=W(F,Ea);return u(w).noPrice(G(w,F),ee===void 0?void 0:x(w,ee))},A=w=>[{text:u(w).b.menu,data:"menu"}],I=(w,F,ee)=>F||w.syncedAt?void 0:{text:u(w).balanceUnread,buttons:[[{text:u(w).b.again,data:ee}],A(w)]},D=w=>({text:u(w).b.add,webApp:K("?screen=deposit")}),_=w=>({text:u(w).b.out,webApp:K("?screen=withdraw")});function U(w,F,{side:ee,amount:V,share:ne},be){const[T,Y]=ee==="buy"?[`buy=${encodeURIComponent(F)}&amount=${fo(V)}`,`buy:a:${F}:${fo(V)}`]:[`sell=${encodeURIComponent(F)}&share=${ne}`,`sell:f:${F}:${ne}`],oe=K(`?${T}${be?"&practice=1":""}`);return oe?{text:w,webApp:oe}:{text:w,data:`${Y}:${qe(be)}`}}function Q(w,F,ee,V){const{b:ne}=u(w),{side:be,amount:T,share:Y}=ee,oe=(de,ie)=>U(de,F,{side:be,share:ie},V);return be==="sell"?Y===void 0?[oe(ne.sellAll,100),oe(ne.sellHalf,50)]:[{...oe(r?ne.approveOnPhone:ne.sell,Y),style:"success"}]:T===void 0?[{text:ne.buy,data:`buy:c:${F}`}]:[{...U(r?ne.approveOnPhone:ne.buyNow,F,ee,V),style:"success"}]}function re(w,F){const ee=jc(y(w),i());return F.spent.reduce((V,ne)=>ne.at>=ee?V+ne.amount:V,0)}function S(w,F){const{maxPerTrade:ee,maxPerDay:V}=w.rules,ne=g(w,F);return Math.min(ne.cash,ee??1/0,V===null?1/0:V-re(w,ne))}function O(w,F){const{cash:ee}=g(w,F);return Math.min(Bo(S(w,F),!1,!0),sa(ee,!1,ee))}function j(w,F,ee=i()){const V=ee-ee%td,ne=(w.spent.find(T=>T.at===V)?.amount??0)+F,be=w.spent.filter(T=>T.at!==V&&i()-T.at<od);w.spent=ne>0?[...be,{at:V,amount:ne}]:be}return{o:e,store:t,sealer:o,chain:n,mode:a,appUrl:r,clock:i,random:d,lang:c,words:u,zone:y,knownZone:L,moment:x,coin:G,some:J,tokenOf:H,leadsNowhere:z,screen:K,hasAccount:me,practising:R,ready:C,money:g,bookTag:f,pricesOf:M,priceOf:b,unpricedSince:W,noPrice:B,toMenu:A,laterButtons:Q,tradeButton:U,unread:I,toDeposit:D,toSend:_,spentToday:re,roomFor:S,mostFor:O,countBuy:j}}const Ca=["PEPE","TSLAB","WBNB","NVDAB","FLOKI","XAUM","ETH","QQQB"];function La(e){if(!e)return"";const t={day:"",week:e.weekday,month:e.monthday}[e.every]??"";return`${e.every[0]}${t}-${_e(e.hour)}${_e(e.minute)}`}function rs(e){const t=/^(?:d|w([0-6])|m([1-9]|1\d|2[0-8]))-([01]\d|2[0-3])([0-5]\d)$/.exec(e??"");if(!t)return;const[,o,n,s,a]=t,r={hour:Number(s),minute:Number(a)};return o?{every:"week",weekday:Number(o),...r}:n?{every:"month",monthday:Number(n),...r}:{every:"day",...r}}const vt=(e,t,o,n)=>`plan:s:${e}:${t??""}:${La(o)}:${n}`,sd=.001;function ad(e){const{bookTag:t,chain:o,coin:n,lang:s,money:a,practising:r,priceOf:i,pricesOf:d,ready:c,roomFor:u,screen:y,spentToday:L,toDeposit:x,tokenOf:G,toMenu:J,tradeButton:H,unread:z,words:K}=e;function me(A){const{b:I,list:D}=K(A),_=U=>Ot(o,U,s(A)).map(Q=>`${Q.emoji} ${Z(Pe(Q)).replaceAll(" "," ")}`).join("  ");return{text:D(_("meme"),_("stock"),_("coin")),buttons:c(A)?[[{text:I.buy,data:"buy"},{text:I.menu,data:"menu"}]]:[J(A)]}}function R(A,I){const D=K(A),{purpose:_,shelf:U,spend:Q,time:re}=I,S=qe(r(A)),O=U==="meme"||U==="stock"||U==="coin",j=O?Ot(o,U,s(A)):Ca.filter(V=>G(V)).map(V=>n(A,V)),w=[["meme",D.b.memes],["stock",D.b.stocks],["coin",D.b.coins]],F=V=>_==="plan"?vt(V,Q,re,S):_==="buy"&&Q?`buy:a:${V}:${Q}:${S}`:`${_}:c:${V}`,ee=V=>`pick:${_}:${V}${Q||re?`:${Q??""}:${La(re)}`:""}`;return{text:t(A,r(A))+(_==="buy"?D.pickCoin(Q===void 0?void 0:Number(Q)):_==="alert"?D.pickAlertCoin:D.pickPlanCoin),buttons:[..._i(j.map(V=>({text:`${V.emoji} ${Pe(V)}`,data:F(V.symbol)})),2),w.map(([V,ne])=>({text:V===U?`✓ ${ne}`:ne,data:ee(V)})),[O?{text:D.b.back,data:ee("")}:{text:D.b.menu,data:_==="buy"?"menu":`${_}s`}]],asks:{purpose:_,...Q&&{spend:Q},...re&&{time:re}}}}async function C(A,{symbol:I}){const D=K(A),_=r(A),U=a(A,_).positions.some(S=>S.symbol===I),Q=await i(I),re=e.o.prices.chartOf?.(I);return{text:t(A,_)+D.aboutCoin(n(A,I),Q)+(re?`

${D.chartNote}`:""),buttons:[[{text:D.b.buy,data:`buy:c:${I}`},...U?[{text:D.b.sell,data:`sell:c:${I}`}]:[],{text:D.b.newAlert,data:`alert:c:${I}`}],...re?[[{text:D.b.chart,url:re}]]:[],J(A)]}}async function g(A,I,D){const _=K(A),U=r(A),Q=z(A,U,`buy:c:${I.symbol}`);if(Q)return Q;const re=u(A,U),S=T=>T.filter(Y=>Y<=re),O=S(go).length?S(go):S([1,2,3]),j=a(A,U),{maxPerDay:w}=A.rules,F=O.length===0&&w!==null&&j.cash>=1,ee=F?{text:_.b.changeLimit,data:"rules"}:U?{text:_.b.topUp,data:"practice:top"}:x(A),[V,ne]=[n(A,I.symbol),await i(I.symbol)],be=D&&ne?Math.round(D*ne*100)/100:0;return{text:t(A,U)+(F?_.dayUsedUp(V,ne,w,L(A,j)):_.pickAmount(V,ne,j.cash,be>0?_.soMany(V,D,be):"")),buttons:[...be>=1&&be<=re?[[H(`${Je(D)} ${V.short} ≈ ${Ge(be)} ${ae}`,I.symbol,{side:"buy",amount:be},U)]]:[],O.length?O.map(T=>H(`${T} ${ae}`,I.symbol,{side:"buy",amount:T},U)):[ee],[{text:_.b.back,data:"pick:buy"},{text:_.b.alertMe,data:`alert:c:${I.symbol}`}]],asks:{purpose:"buy",token:I}}}async function f(A,I){const D=K(A),_=r(A),U=z(A,_,"sell");if(U)return U;const Q=a(A,_).positions,re=Q.filter(w=>G(w.symbol));if(re.length===0){const w=Q.length?y(""):void 0;return{text:t(A,_)+(Q.length?D.noneTraded:D.nothingToSell),buttons:w?[[{text:D.b.wallet,webApp:w}],J(A)]:[[{text:D.b.buy,data:"buy"},{text:D.b.menu,data:"menu"}]]}}const S=await d(re.map(w=>w.symbol)),O=w=>(S[w.symbol]??0)*w.amount,j=[...re].sort((w,F)=>O(F)-O(w)).map(w=>{const F=n(A,w.symbol),ee=`${F.emoji} ${Pe(F)}  ${S[w.symbol]===void 0?Je(w.amount):`${Ge(O(w))} ${ae}`}`;return[I?b(ee,w.symbol,I,_):{text:ee,data:`sell:c:${w.symbol}`}]});return{text:t(A,_)+D.pickSell(I),buttons:[...j,J(A)],asks:{purpose:"sell",...I&&{fraction:I}}}}const M=A=>Number((A*100).toFixed(4)),b=(A,I,D,_)=>H(A,I,{side:"sell",share:M(D)},_);async function W(A,I,{many:D,worth:_}={}){const U=K(A),Q=r(A),re=n(A,I.symbol),S=z(A,Q,`sell:c:${I.symbol}`);if(S)return S;const O=a(A,Q).positions.find(ee=>ee.symbol===I.symbol);if(!O)return{text:t(A,Q)+U.notHeld(re),buttons:[[{text:U.b.balance,data:"bal"},{text:U.b.menu,data:"menu"}]]};const j=await i(I.symbol),w=D?D/O.amount:_&&j?_/(O.amount*j):void 0,F=D?`${Je(D)} ${re.short}`:`${Ge(_??0)} ${ae}`;return{text:t(A,Q)+U.pickShare(re,O.amount,j===void 0?void 0:O.amount*j,w===void 0?"":U.soMuch(F,w)),buttons:[...w&&w>=sd&&w<=1?[[b(`${Kt(w)}% ≈ ${F}`,I.symbol,w,Q)]]:[],[25,50].map(ee=>b(`${ee}%`,I.symbol,ee/100,Q)),[b(U.b.most,I.symbol,wo,Q),b(U.b.all,I.symbol,1,Q)],[{text:U.b.back,data:"sell"}]],asks:{purpose:"sell",token:I}}}function B(A,I,D,_=!1){const U=K(A),Q=r(A),re=n(A,I.token.symbol),[S,O]=I.kind==="buy"?[U.wish.buy(re,Number(I.spend)),`buy:a:${re.symbol}:${I.spend}:${qe(Q)}`]:I.kind==="sell"?[U.wish.sell(re,I.fraction),`sell:f:${re.symbol}:${M(I.fraction)}:${qe(Q)}`]:[U.planLine(re,Number(I.spend),U.when(I.time)),vt(re.symbol,I.spend,I.time,qe(Q))];return{text:t(A,Q)+U.unsure(S)+(D.length?U.oddWords(D):"")+(_?U.readByClaude:""),...En({text:U.b.yes,data:O,style:"primary"},{text:U.b.no,data:"drop"})}}return{list:me,about:C,pickCoin:R,pickAmount:g,pickHolding:f,pickShare:W,confirm:B}}class fn extends Error{}const _o=100,Do=.026,rd=7*864e5,id=e=>Da({cash:0,positions:[],trail:[]},e);function Da(e,t){return{...e,cash:e.cash+_o,given:(e.given??0)+_o,trail:eo(e.trail,{kind:"in",at:t,got:{symbol:ae,amount:_o}})}}const cd=e=>({...e,trail:e.trail?.map(t=>({...t,at:t.at-rd}))}),Ua=(e,t)=>t===ae?e.cash:e.positions.find(o=>o.symbol===t)?.amount??0,ja=e=>Do/e;function Wa(e,t,o){if(!(t>0)||!(o>=0)||t>e*(1+1e-9))throw new fn("not-enough");const n=Math.min(t,e-o);if(!(n>0))throw new fn("not-enough");return n}function is(e,t,o,n,s,a){const r=t==="buy"?ae:o,i=ja(t==="buy"?1:s),d=Wa(Ua(e,r),n,i),c=t==="buy"?d/s:d*s,u=d+i,y=t==="sell"?e.positions.find(L=>L.symbol===o):void 0;return{paid:d,fee:i,received:c,book:{...e,cash:t==="buy"?Math.max(0,e.cash-u):e.cash+c,positions:Rt(e.positions,t==="buy"?{side:t,symbol:o,amount:c,cash:u}:{side:t,symbol:o,amount:u,cash:c}),trail:eo(e.trail,{kind:"trade",at:a,paid:{symbol:r,amount:d},got:{symbol:t==="buy"?o:ae,amount:c},...y&&{cost:y.cost*Math.min(1,u/y.amount)}})}}}function dd(e,t,o,n,s,a=1){const r=ja(a),i=Wa(Ua(e,t),o,r),d=i+r;return{...e,cash:t===ae?Math.max(0,e.cash-d):e.cash,positions:t===ae?e.positions:Rt(e.positions,{side:"sell",symbol:t,amount:d,cash:0}),trail:eo(e.trail,{kind:"out",at:s,paid:{symbol:t,amount:i},open:n})}}const ld=5,ud={kind:"trade"},hd=12*36e5,pd=864e5;function md(e){const{bookTag:t,clock:o,coin:n,hasAccount:s,laterButtons:a,moment:r,money:i,o:d,practising:c,random:u,screen:y,some:L,store:x,toDeposit:G,tokenOf:J,toMenu:H,unread:z,words:K}=e,me=(S,O)=>O?S.practice?.trail??[]:s(S)?Gt(S):[],R=(S,O,j,w=me(S,O))=>Li(w,o(),{marks:d.crowd?.marks,practice:O,plan:j,have:Qc(S)}),C=S=>d.lookUp&&!c(S)&&s(S)?$t(Gt(S))?.hash:void 0;function g(S){const O=K(S),j=O.eye,w=c(S),F=s(S)?z(S,w,"eye"):void 0;if(F)return F;const ee=me(S,w),V=R(S,w,void 0,ee),ne=ee.filter(bt),be=new Set([ne.findLast(p=>p.kind==="in"),...(V?.way??[]).flatMap(p=>[p.later,p.earlier])]),T=ne.filter((p,v)=>v>=ne.length-ld||be.has(p)).reverse(),Y=w?0:Number(S.waitingTold??0),oe=p=>p?L(S,p):"?",de=p=>{const v=V?.clues.get(p),E=!w&&ca(p),q=p.kind==="in"?j.in(oe(p.got),E):p.kind==="out"?j.out(oe(p.paid),E):j.trade({paid:oe(p.paid),got:oe(p.got)},p.withFee===!0),se=[...E?[j.onlyIf[p.kind]]:[],...v?[j.clue(v)]:[]];return j.line(r(S,p.at),q+(se.length?` <i>(${se.join(", ")})</i>`:""))},ie=[...Y>=.01?[j.line(j.now,j.atAddress(Y))]:[],...T.map(de),...ne.length>T.length?[j.left(ne.length-T.length)]:[]],we=t(S,w)+j.title;if(!ie.length)return{text:`${we}

${j.nothing}`,buttons:[[G(S)],H(S)]};const Ie=y("?screen=eye"),xe=V?.way[0]?.tie,k=xe?.clue==="few"||xe?.clue==="crowd"?xe.others:void 0,l=V&&`<b>${j.verdict[V.about][V.level]}</b>
${j.why(V)}${V.more?` ${j.more(V.more)}`:""}
${j.estimate(k)}

`,h=[...C(S)?[{text:O.b.search,data:"search"}]:[],...Ie?[{text:O.b.eyeOnPhone,webApp:Ie}]:[]];return{text:`${we}

${l??""}<b>${w?j.couldFind:j.canFind}</b>${ie.join("")}${j.hidden}${w?j.practice:""}${V&&V.level!=="hard"?`
${j.better}`:""}`,buttons:[...w?V?.about==="now"&&V.level==="easy"?[[{text:O.b.week,data:"week",style:"primary"}]]:[]:S.waitForCrowd?[[{text:O.b.stopWaiting,data:"unwait"}]]:U(S)?[[{text:O.b.waitCrowd,data:"wait",style:"primary"}]]:[],...h.length?[h]:[],H(S)]}}async function f(S){const O=C(S);if(!O)return;const j=await ka(12e3,d.lookUp(O,[S.account.depositAddress]));return j===void 0?void 0:{hash:O,found:j}}async function M(S){const O=K(S),j=await f(S);return{text:j?O.search.result(j.found):O.search.silent,buttons:[[j?{text:O.b.publicRecord,url:Gs(j.hash)}:{text:O.b.again,data:"search"}],[{text:O.b.back,data:"eye"}]]}}function b(S,{side:O,symbol:j,sellAmount:w,expected:F,practice:ee=!1}){const[V,ne]=O==="buy"?[ae,j]:[j,ae],[be,T]=[Number(w),Number(F)],{cash:Y,positions:oe}=i(S,ee),ie=(O==="buy"?Y:oe.find(v=>v.symbol===j)?.amount??be)-Do*(O==="buy"?1:be/T),[we,Ie]=[{symbol:V,amount:ie>0?Math.min(be,ie):be},{symbol:ne,amount:T}],xe=R(S,ee,{kind:"trade",paid:we,got:Ie});if(!xe.way.length&&!xe.twin)return;const k=K(S).eye,[l,h]=k.short(xe),p=Ei(xe);return{text:`

👁️ ${ee?`${k.unreal(xe.since)} `:""}<b>${l}</b>${h&&` ${h}`}`,better:p==="wait"&&!ee&&S.waitForCrowd?void 0:p}}function W(S,O,j,w){const F=R(S,O);if(F?.about!=="trade"||F.level==="hard"||!F.way.length||F.asked.paid?.amount!==j||F.asked.got?.amount!==w)return"";const ee=K(S).eye,[V]=ee.short(F);return`
${O?`${ee.unreal(F.since)} <b>${V}</b>`:`<b>${ee.but(V)}</b>`}`}function B(S,O){const{b:j,waitCrowdSet:w}=K(S),F=D(S)>=Yo||void 0;x.update(S.id,V=>Object.assign(V,{waitForCrowd:!0,waitLonger:F,putOff:O}));const ee=_(S,F?Ft:Yo);return{text:w(ee,!!O),buttons:[[{text:j.stopWaiting,data:"unwait"}],H(S)]}}function A(S){const{b:O,notWaiting:j}=K(S);return x.update(S.id,w=>w.waitForCrowd=w.waitLonger=w.putOff=void 0),{text:j,buttons:[[{text:O.eye,data:"eye"},...H(S)]]}}const I=S=>R(S,!1,ud),D=S=>I(S)?.way[0]?.tie.others??0,_=(S,O)=>d.crowd?.marks&&ui(O-D(S),Mn(d.crowd.marks));function U(S){const O=s(S)?I(S):void 0;return!!O?.way.length&&O.level!=="hard"}const Q=new Map;x.whenLeaving(S=>Q.delete(S));function re(S){if(!d.crowd?.marks){const V=d.crowd?.countedAt??o();return o()-V<pd||Q.get(S.id)===V?void 0:{reply:{text:K(S).noCount(r(S,V)),buttons:[[{text:K(S).b.stopWaiting,data:"unwait"}],H(S)],quiet:!0},told:()=>void Q.set(S.id,V)}}const O=I(S),j=O?.way[0]?.tie.others;if(O?.level==="easy"||Number(j)<(S.waitLonger?Ft:Yo)){S.waitForCrowd!==!0&&x.update(S.id,V=>V.waitForCrowd=!0);return}if(j===void 0||(S.waitForCrowd===!0&&x.update(S.id,V=>V.waitForCrowd=o()+Math.floor(u()*hd)),Number(S.waitForCrowd)>o()))return;const w=K(S),F=O?.level==="hard",ee=S.putOff&&J(S.putOff.symbol)?S.putOff:void 0;return{reply:{text:w.goodMoment(j,F,_(S,Ft),ee&&`${Z(Pe(n(S,ee.symbol)))}, ${w.later(ee)}`),buttons:[ee?a(S,ee.symbol,ee,!1).map(V=>({...V,text:w.b.putOff})):[{text:w.b.buy,data:"buy"},{text:w.b.eye,data:"eye"}],...F?[]:[[{text:w.b.waitMore,data:"wait:on"}]]],quiet:!0},told:V=>V.waitForCrowd=void 0}}return{eye:g,ahead:b,allTheSame:W,search:f,searched:M,waitForCrowd:B,stopWaiting:A,betterMoment:re}}class zo{constructor(t,o=Date.now){this.ms=t,this.now=o}kept=new Map;of(t){const o=this.kept.get(t);return o&&this.now()-o.at<=this.ms?o.what:void 0}note(t,o){this.kept.delete(t),this.kept.set(t,{at:this.now(),what:o});for(const[n,{at:s}]of this.kept){if(this.now()-s<=this.ms)break;this.kept.delete(n)}}drop(t){this.kept.delete(t)}}class cs{constructor(t,o,n=Date.now){this.burst=t,this.perMs=o,this.now=n}left=new Map;take(t){const o=this.now();for(const[r,{at:i}]of this.left){if(o-i<this.perMs)break;this.left.delete(r)}const n=this.left.get(t)??{n:this.burst,at:o},s=Math.min(this.burst,n.n+Math.max(0,o-n.at)/this.perMs*this.burst),a=s>=1;return this.left.delete(t),this.left.set(t,{n:a?s-1:s,at:o}),a}}const bd=10*6e4;function fd(e,{pickCoin:t}){const{bookTag:o,chain:n,clock:s,coin:a,hasAccount:r,lang:i,appUrl:d,mode:c,money:u,o:y,practising:L,pricesOf:x,ready:G,screen:J,store:H,toDeposit:z,toMenu:K,toSend:me,unread:R,words:C}=e;function g(l,h){H.update(l,p=>p.lang=h)}const f=l=>({text:C(l).b.otherLang,data:`lang:${i(l)==="ko"?"en":"ko"}`});function M(l,h){const{b:p,start:v}=C(l),E=c==="live"?J("?screen=create"):void 0;return{text:h??v(c==="practice",Ot(n,"meme").length,Ot(n,"stock").length),...h===void 0&&d&&{picture:`${d}/hello-${i(l)}.jpg`},buttons:[[{text:p.tryIt,data:"practice:on",style:"primary"}],...E?[[{text:p.openReal,webApp:E}]]:[],[f(l)]]}}function b(l,h){return g(l.id,h??(i(l)==="ko"?"en":"ko")),G(l)?D(l,C(l).languageSet):M(l)}function W(l){const h=H.update(l.id,se=>{se.practising=!0,se.practice??={...id(s()),spent:[]}}),{b:p,practiceOn:v}=C(l),E=t(h,{purpose:"buy"}),q=c==="live"&&r(l)?[{text:p.practiceOff,data:"practice:off"}]:[];return{...E,text:v(h.practice.cash),buttons:[...E.buttons.slice(0,-1),[{text:p.menu,data:"menu"},...q]]}}function B(l){const h=H.update(l.id,p=>p.practising=!1);return r(h)?D(h,C(l).practiceOff):M(h)}function A(l){if(!L(l))return W(l);const h=H.update(l.id,p=>Object.assign(p.practice,Da(p.practice,s())));return D(h,C(l).practiceToppedUp(h.practice.cash))}const I=l=>void H.update(l.id,h=>h.practice&&=cd(h.practice));function D(l,h=""){const{b:p,menu:v}=C(l),E=L(l),q=J(""),se=c==="live"?J("?screen=create"):void 0,ge=r(l)?{text:p.practiceOff,data:"practice:off"}:se?{text:p.openReal,webApp:se}:void 0;return{text:`${o(l,E)}${h?`${h}

`:""}${v}`,buttons:[[{text:p.buy,data:"buy"},{text:p.sell,data:"sell"}],[{text:p.balance,data:"bal"},{text:p.eye,data:"eye"}],[{text:p.alerts,data:"alerts"},{text:p.plans,data:"plans"}],E?[{text:p.add,data:"dep"},{text:p.out,data:"wd"}]:[z(l),me(l)],[...q?[{text:p.wallet,webApp:q}]:[],{text:p.more,data:"more"}],...E&&ge?[[ge]]:[]]}}function _(l){const{b:h,more:p}=C(l),v=L(l);return{text:p(v),buttons:[[{text:h.settings,data:"rules"},{text:h.help,data:"help"}],[f(l),...v?[]:[{text:h.practiceOn,data:"practice:on"}]],[{text:h.myData,data:"forget"}],K(l)]}}function U(l){const h=C(l),p=l.askClaude===!0,v=y.understand?[[{text:p?h.b.claudeOff:h.b.claudeOn,data:p?"claude:off":"claude:on"}]]:[];return{text:h.help(y.understand?h.helpClaude(p):""),buttons:[[{text:h.b.questions,data:"ask"}],...v,K(l)]}}function Q(l){const{asks:h,b:p,questions:v}=C(l);return{text:v,buttons:[...hn(Ta.map(E=>({text:h[E],data:`ask:${E}`}))),[{text:p.back,data:"help"}]]}}function re(l,h){const{answers:p,b:v}=C(l),E=L(l),q=J(`?screen=records${E?"&practice=1":""}`),se=G(l)?h==="private"?[{text:v.eye,data:"eye"}]:h==="wait"?[...r(l)&&!l.waitForCrowd?[{text:v.waitCrowd,data:"wait"}]:[],{text:v.eye,data:"eye"}]:h==="words"?F(l).flat():h==="stocks"?[{text:v.stocks,data:"pick:buy:stock"}]:h==="advice"?[{text:v.tradeList,data:"tokens"},{text:v.newAlert,data:"pick:alert"}]:h==="history"&&q?[{text:v.history,webApp:q}]:[]:[{text:v.tryIt,data:"practice:on"}];return{text:p[h],buttons:[...hn(se),[{text:v.moreQuestions,data:"ask"},...K(l)]]}}function S(l,h){const p=C(l),v=En({text:p.b.claudeNow,data:"claude:now"},{text:p.b.claudeNo,data:"claude:off"});return{...h,...v,text:h.text+p.claudeAsk,buttons:[...v.buttons,...h.buttons??[]]}}const O=(l,h)=>({text:h==="off"?C(l).claudeOff:C(l).claudeOn(h==="now"),buttons:[K(l)]});function j(l,h,p=[]){const{secret:v}=C(l),E=p.length>0;return{text:v(h,!0,E),wipe:v(h,!1,E),wipeAlso:p,buttons:[...F(l,"primary"),K(l)]}}const w=l=>({text:C(l).maybeWords,buttons:[...F(l),K(l)]});function F(l,h){const p=J("");return p?[[{text:C(l).b.wallet,webApp:p,...h&&{style:h}}]]:[]}const ee=l=>({text:C(l).wasMe,buttons:[K(l)]}),V=l=>({text:C(l).notMe,buttons:F(l,"primary")});function ne(l,h,p){const v=C(l),E=[{text:v.b.tradeList,data:"tokens"}],q=[[{text:v.b.help,data:"help"},{text:v.b.questions,data:"ask"}],K(l)];switch(h){case"no-token":return{text:v.noToken(p),buttons:[E]};case"not-tradable":return{text:v.notTradable(p??""),buttons:[E]};case"cash-token":return{text:v.cashToken,buttons:[E]};case"no-amount":return{text:v.noAmount,buttons:[K(l)]};case"one-at-a-time":return{text:v.oneAtATime,buttons:[K(l)]};case"only-usdt":return{text:v.onlyUsdt,buttons:[K(l)]};case"time":return{text:v.onlyTimes,buttons:[[{text:v.b.newPlan,data:"pick:plan"}]]};case"alone":return{text:v.alone,buttons:[[{text:v.b.newAlert,data:"pick:alert"},{text:v.b.newPlan,data:"pick:plan"}]]};case"word":return{text:v.noWord(p??""),buttons:[E,...q]};case"address":{const se=J("");return{text:v.noAddress(p??"",!!se),buttons:[E,...se?[[{text:v.b.out,data:"wd"}]]:[],K(l)]}}case"link":return{text:v.noLink,buttons:[E,K(l)]};case"unclear":return{text:v.unclear,buttons:q}}}async function be(l){const h=C(l),p=L(l);if(!p){await ka(6e3,y.refresh?.(l.id));const ke=R(l,p,"bal");if(ke)return ke}const v=u(l,p),E=await x(v.positions.map(ke=>ke.symbol)),q=v.positions.map(ke=>({p:ke,px:E[ke.symbol]})).map(({p:ke,px:ze})=>({p:ke,value:ze===void 0?void 0:ke.amount*ze})).sort((ke,ze)=>(ze.value??0)-(ke.value??0)),se=q.reduce((ke,ze)=>ke+(ze.value??0),v.cash),ge=({p:ke,value:ze})=>mt(ke.symbol)?h.nameless(a(l,ke.symbol)):h.holding(a(l,ke.symbol),ke.amount,ze,ze!==void 0&&ke.cost>0?(ze/ke.cost-1)*100:void 0),ve=[h.cashLine(v.cash),...q.map(ge)],Se=p?0:Math.round((s()-l.syncedAt)/6e4),We=p?void 0:l.going?.findLast(ke=>ke.state==="done"&&ke.paid&&ke.got&&s()-ke.since<bd)?.got,Ve=We&&(We.symbol===ae?h.soonSold:h.soonBought(a(l,We.symbol)));return{text:o(l,p)+h.balance(se,ve,q.some(ke=>ke.value===void 0),Se>2?Se:void 0,Ve),buttons:[[{text:h.b.buy,data:"buy"},{text:h.b.sell,data:"sell"}],[{text:h.b.eye,data:"eye"},...K(l)]]}}function T(l){const h=C(l);return L(l)?{text:o(l,!0)+h.depositPractice,buttons:[[{text:h.b.topUp,data:"practice:top",style:"primary"}],K(l)]}:{text:h.deposit(!Gt(l).some(p=>p.kind==="in")),buttons:[[{...z(l),text:h.b.openDeposit,style:"primary"}],K(l)]}}function Y(l){const h=C(l),p=L(l),v=J(`?screen=withdraw${p?"&practice=1":""}`);return{text:o(l,p)+(p?h.withdrawPractice:h.withdraw),buttons:[...v?[[{text:h.b.openSend,webApp:v,style:"primary"}]]:[],K(l)]}}function oe(l,h=""){const p=C(l),v=l.rules,E=!l.openly,q=(se,ge)=>se===null?p.offWord:`${ge}${se}%`;return{text:h+p.settings({trade:p.limit(v.maxPerTrade),day:p.limit(v.maxPerDay),fall:q(v.stopLossPct,"−"),rise:q(v.takeProfitPct,"+"),covered:E}),buttons:[[{text:p.b.perTrade,data:"rule:maxPerTrade"},{text:p.b.perDay,data:"rule:maxPerDay"}],[{text:p.b.fall,data:"rule:stopLossPct"},{text:p.b.rise,data:"rule:takeProfitPct"}],[E?{text:p.b.uncover,data:"cover:off"}:{text:p.b.cover,data:"cover:on"}],K(l)]}}function de(l,h){H.update(l.id,p=>p.openly=h?void 0:!0)}function ie(l,h){const p=C(l);if(!Object.hasOwn(un,h))return{text:p.oldButton,buttons:[K(l)]};const v=un[h],E=h==="maxPerTrade"||h==="maxPerDay",q=ve=>E?String(ve):`${h==="stopLossPct"?"−":"+"}${ve}%`,se=l.rules[h],ge=(ve,Se)=>({text:ve===se?`✓ ${Se}`:Se,data:`set:${h}:${ve??"off"}`});return{text:`${p.ruleAsk[h]}

${p.ruleOwn}`,buttons:[v.map(ve=>ge(ve,q(ve))),[ge(null,E?p.b.noLimit:p.b.off)],[{text:p.b.back,data:"rules"}]],rule:h}}function we(l,h,p){return wa(h,p)?(H.update(l.id,v=>{v.rules[h]=p;for(const E of[...v.positions,...v.practice?.positions??[]])h==="stopLossPct"&&(E.alerted=!1),h==="takeProfitPct"&&(E.cheered=!1)}),!0):!1}function Ie(l,h=!1){const{b:p,forgetAsk:v,typedYes:E}=C(l);return{text:`${h?`${E(p.forget)}

`:""}${v}`,buttons:[[{text:p.forget,data:"forget:yes",style:"danger"}],[{text:p.keep,data:"menu"}]]}}function xe(l){const{forgotten:h}=C(l);return{text:h(H.remove(l.id)),buttons:F(l)}}function k(l){return r(l)?(H.update(l.id,h=>{h.hadAccount=!0,h.plans=h.plans?.filter(p=>p.practice)}),[{text:C(l).notWatching(H.dropAccount(l.id)),buttons:F(l)}]):[]}return{setLang:g,welcome:M,changeLang:b,startPractice:W,leavePractice:B,addPretendMoney:A,letWeekPass:I,menu:D,more:_,help:U,questions:Q,answer:re,offerClaude:S,claudeSet:O,secretSeen:j,maybeWords:w,wasMe:ee,notMe:V,unknown:ne,balance:be,deposit:T,withdraw:Y,settings:oe,setCover:de,ruleChoices:ie,setRule:we,askForget:Ie,forget:xe,stopWatching:k}}function Ko(e){try{return e()}catch(t){if(t instanceof fn)return;throw t}}function Fa(e,{side:t,symbol:o,sellAmount:n,practice:s=!1}){if(t==="buy")return{side:t,amount:Number(n)};const a=(s?e.practice:e)?.positions.find(r=>r.symbol===o)?.amount??0;return{side:t,share:Number(Math.min(100,a>0?Number(n)/a*100:100).toFixed(4))}}function Yt(e,t){const{side:o,symbol:n,sellAmount:s,practice:a=!1}=t;return o==="buy"?`buy:a:${n}:${s}:${qe(a)}`:`sell:f:${n}:${Fa(e,t).share}:${qe(a)}`}function yd(e,{ahead:t,allTheSame:o}){const{bookTag:n,chain:s,clock:a,coin:r,countBuy:i,hasAccount:d,leadsNowhere:c,appUrl:u,money:y,mostFor:L,noPrice:x,practising:G,priceOf:J,roomFor:H,screen:z,some:K,spentToday:me,store:R,toDeposit:C,tokenOf:g,toMenu:f,unread:M,words:b}=e;function W(k,l,h){const p=b(k),v=me(k,y(k,h)),E=Vn(k.rules,l,v);return E&&(E.rule==="maxPerTrade"?p.overTrade(E.limit,l):p.overDay(E.limit,v,v+l))}function B(k,l,h,p){const v=b(k),E=W(k,h,p),{cash:q}=y(k,p);if(!E&&h<=q)return;const se=!E||H(k,p)===q,ge=se?v.tooLittle(q,h):E,ve=L(k,p),Se=se?p?{text:v.b.topUp,data:"practice:top"}:C(k):{text:v.b.changeLimit,data:"rules"};return{text:n(k,p)+v.noOrder+ge,why:ge,buttons:[...ve>=1?[[{text:v.buyFor(ve),data:`buy:a:${l}:${ve}:${qe(p)}`}]]:[],[Se,...f(k)]]}}const A=(k,l,h)=>({reply:{text:n(k,h.practice===!0)+l,buttons:[[{text:b(k).b.again,data:Yt(k,h)}],f(k)]}}),I=(k,l,h,p)=>p&&h<=Do?{reply:{text:n(k,p)+b(k).crumb(r(k,l)),buttons:[f(k)]}}:void 0,D=(k,l,h)=>l>=1?k:Math.min(Bo(k*l,!0),sa(k,!0,h)||1/0);async function _(k,l,h,p,v=!1){if(!(h>0))return{reply:{text:b(k).noAmount,buttons:[f(k)]}};const E={side:"buy",symbol:l.symbol,sellAmount:String(h),practice:p};if(!p&&!s.enabled)return A(k,b(k).paused,E);const q=M(k,p,Yt(k,E));if(q)return{reply:q};const se=B(k,l.symbol,h,p);if(se)return{reply:{...se,asks:{purpose:"buy",token:l}}};const ge=I(k,ae,y(k,p).cash,p);if(ge)return ge;const ve=await J(l.symbol);if(ve===void 0)return A(k,x(k,l.symbol),E);const Se=j(k.id,"buy",l.symbol,h,h/ve,p),We=v&&h<go[0]&&ve>2?b(k).orMany(r(k,l.symbol),h,h*ve):"";return{order:Se,reply:U(k,Se,"",We)}}function U(k,l,h="",p=""){const v=b(k),E=r(k,l.symbol),[q,se]=[Number(l.sellAmount),Number(l.expected)],ge=y(k,l.practice===!0).positions.find(Se=>Se.symbol===l.symbol)?.amount??q,ve=l.side==="buy"?v.buyCard(E,q,se,q/se,!!u):v.sellCard(E,q,q/ge,se,O(se,l.cost),!!u);return ee(k,l,h+ve+p)}function Q(k,l){const h=ne(k,l);return"text"in h?h:U(k,h,b(k).weekPassed)}function re(k){const l=b(k),h=R.pending(k.id).findLast(p=>a()<=p.expiresAt);return h?U(k,h,`${l.typedYes(u?l.b.approveOnPhone:l.b.approve)}

`):{text:l.typedYesTo,buttons:[f(k)]}}async function S(k,l,h,p){const v=b(k),E=r(k,l.symbol),q=M(k,p,`sell:f:${l.symbol}:${Number((h*100).toFixed(4))}:${qe(p)}`);if(q)return{reply:q};const se=y(k,p).positions.find(Et=>Et.symbol===l.symbol);if(!se||se.amount<=0)return{reply:{text:n(k,p)+v.notHeld(E),buttons:[[{text:v.b.balance,data:"bal"},{text:v.b.menu,data:"menu"}]]}};const ge=Et=>({side:"sell",symbol:l.symbol,sellAmount:String(Et),practice:p});if(!p&&!s.enabled)return A(k,v.paused,ge(se.amount*h));const ve=await J(l.symbol),Se=ve===void 0?void 0:se.amount*ve,We=D(se.amount,h,Se),Ve=We/se.amount;if(ve===void 0||Se===void 0)return A(k,x(k,l.symbol),ge(We));const ke=I(k,l.symbol,Se,p);if(ke)return ke;const ze=We*ve,to=se.cost*Ve,kt=j(k.id,"sell",l.symbol,We,ze,p,to>0?to:void 0);return{order:kt,reply:U(k,kt)}}const O=(k,l)=>l?(k/l-1)*100:void 0;function j(k,l,h,p,v,E,q){const se=a(),ge={id:qi(),userId:k,side:l,symbol:h,sellAmount:fo(p),expected:fo(v),...q&&{cost:q},status:"pending",createdAt:se,expiresAt:se+ga,...E?{practice:E}:{}};return R.putOrder(ge),ge}async function w(k,l){const h=ne(k,l);if("text"in h)return{reply:h};const p=g(h.symbol);if(!p||h.side!=="sell")return{reply:c(k,h.symbol)};const v=await S(k,p,wo,h.practice===!0);if(!v.order)return v;const E=ne(k,l);return R.updateOrder("text"in E?v.order.id:E.id,q=>q.status="cancelled"),"text"in E?{reply:E}:v}function F(k,{symbol:l,sellAmount:h,expected:p,practice:v=!1}){const E=y(k,v).positions.find(se=>se.symbol===l)?.amount??0,q=Number(h);return D(E,wo,E*Number(p)/q)<q}function ee(k,l,h){const{b:p}=b(k),v=z(`?order=${l.id}`),E=t(k,l);return{text:n(k,l.practice===!0)+h+(E?.text??""),card:l.id,buttons:[[v?{text:p.approveOnPhone,webApp:v,style:"success"}:{text:p.approve,data:`ok:${l.id}`,style:"success"}],...E?.better==="wait"?[[l.practice?{text:p.week,data:`week:${l.id}`}:{text:p.waitCrowd,data:`wait:${l.id}`}]]:[],...E?.better==="less"&&l.side==="sell"&&F(k,l)?[[{text:p.keepSome,data:`less:${l.id}`}]]:[],[{text:p.cancel,data:`no:${l.id}`}]]}}const V=({status:k})=>k==="handed"||k==="sent"||k==="unknown";function ne(k,l){const h=b(k),p=l?R.order(l):void 0;return!p||p.userId!==k.id?{text:h.orderGone,buttons:[f(k)]}:p.status!=="pending"?{text:V(p)?h.tooLate:h.orderClosed,buttons:[f(k)]}:a()>p.expiresAt?(R.updateOrder(p.id,v=>v.status="expired"),{text:h.orderExpired,buttons:[[{text:h.b.again,data:Yt(k,p),style:"primary"}],f(k)]}):p}function be(k,l){const h=R.order(l);if(!h||h.userId!==k)return;const p=R.user(k);if(!(h.practice?!p.practice:!d(p))){if(h.status==="pending"&&h.side==="buy"){const v=B(p,h.symbol,Number(h.sellAmount),h.practice===!0);if(v)return R.updateOrder(h.id,E=>E.status="cancelled"),{refused:v}}return{order:h,left:Math.max(0,h.expiresAt-a())}}}async function T(k,l){const h=R.user(k),p=b(h),v=ne(h,l);if("text"in v)return{ok:!1,reply:v};const E=await J(v.symbol),q=ne(h,l);if("text"in q)return{ok:!1,reply:q};if(!q.practice||!h.practice)return{ok:!1,reply:{text:p.approveOnPhone}};if(E===void 0)return{ok:!1,reply:ee(h,q,x(h,q.symbol))};const{practice:se}=h,ge=Number(q.sellAmount),Se=q.side==="buy"&&Vn(h.rules,ge,me(h,se))?void 0:Ko(()=>is(se,q.side,q.symbol,ge,E,a()));if(!Se)return R.updateOrder(q.id,Ve=>Ve.status="cancelled"),{ok:!1,reply:{text:n(h,!0)+p.orderChanged,buttons:[f(h)]}};const We=!$t(se.trail??[]);return R.updateOrder(q.id,Ve=>Ve.status="filled"),R.count("practiceTrades"),R.update(h.id,Ve=>{Ve.practice=Se.book,q.side==="buy"&&i(Ve.practice,ge)}),{ok:!0,received:Se.received,reply:de(h,q.side,q.symbol,Se.paid,Se.received,{fee:Se.fee,first:We,cost:q.cost})}}function Y(k,l){const h=ne(k,l);return"text"in h?h:(R.updateOrder(h.id,p=>p.status="cancelled"),{text:n(k,h.practice===!0)+b(k).cancelled,buttons:[f(k)]})}function oe(k,l){const h=b(k),p=R.pending(k.id).filter(v=>a()<=v.expiresAt&&(!l||v.symbol===l));return p.length?[...p.flatMap(E=>{const{text:q}=Y(k,E.id);return E.messageId===void 0?[]:[{text:q,replaces:E.id}]}),{text:R.awaits(k.id)?h.cancelledRest:h.cancelled,buttons:[f(k)]}]:[{text:R.awaits(k.id)?h.tooLate:h.nothingOpen,buttons:[[{text:h.b.alerts,data:"alerts"},{text:h.b.plans,data:"plans"}],f(k)]}]}function de(k,l,h,p,v,E){const q=b(k),se=E.fee!==void 0,ge=K(k,{symbol:h,amount:l==="buy"?v:p}),ve=K(k,{symbol:ae,amount:l==="buy"?p:v}),Se=l==="buy"?{paid:ve,got:ge}:{paid:ge,got:ve},We=`${q.done(l)}
${q.receipt(Se,O(v,E.cost))}${se?q.cashLeft(K(k,{symbol:l==="buy"?ae:h,amount:E.fee}),k.practice.cash):""}${q.inPublic(se,E.first,o(k,se,p,v))}${l==="buy"&&E.first?q.watched(k.rules.stopLossPct,k.rules.takeProfitPct):""}`;return{text:n(k,se)+(E.elsewhere?q.elsewhere(l,Se,E.elsewhere==="off"):We)+(E.hash&&E.first?`

${q.recordNote}`:""),buttons:ie(k,E.hash,!!E.elsewhere,l==="buy"&&!E.elsewhere?h:void 0),...E.elsewhere&&{quiet:!1}}}function ie(k,l,h=!1,p){const{b:v}=b(k);return[...h?[[{text:v.notMe,data:`${Ke}notme`}]]:[],[{text:v.eye,data:`${Ke}eye`},...l?[{text:v.publicRecord,url:Gs(l)}]:[]],[...p?[{text:v.sell,data:`${Ke}sell:c:${p}`}]:[],{text:v.menu,data:`${Ke}menu`}]]}async function we(k,l,h,p){const v=g(h)&&await J(h),E=R.user(k);if(!E.practice||!G(E))return{error:"not-practising"};if(!g(h))return{error:"not-traded"};if(v===void 0)return{error:"no-price"};const{practice:q}=E,se=Ko(()=>is(q,l,h,p,v,a()));return se?(R.count("practiceTrades"),R.update(k,ge=>{ge.practice=se.book,l==="buy"&&i(ge.practice,p)}),{received:se.received}):{error:"not-enough"}}async function Ie(k,l,h,p){const v=l===ae?1:await J(l),E=R.user(k);if(!E.practice||!G(E))return{error:"not-practising"};if(v===void 0)return{error:"no-price"};const{practice:q}=E,se=Ko(()=>dd(q,l,h,p,a(),v));return se?(R.update(k,ge=>ge.practice=se),{ok:!0}):{error:"not-enough"}}async function xe(k,{buy:l,amount:h,sell:p,share:v=100,practice:E=!1}){const q=g(l??p);return q&&l&&h?_(k,q,h,E):q&&p&&v>=100*To&&v<=100?S(k,q,v/100,E):{reply:c(k,l??p)}}return{overLimit:W,makeBuy:_,cardOf:U,weekLater:Q,typedYes:re,makeSell:S,sellLess:w,isOnItsWay:V,openOrder:be,approvePractice:T,cancel:Y,cancelOpen:oe,done:de,receiptButtons:ie,offerTrade:xe,practiceTrade:we,practiceSend:Ie}}const wd=2*6e4;function gd(e,{done:t,overLimit:o},n){const{clock:s,coin:a,hasAccount:r,screen:i,sealer:d,store:c,toDeposit:u,toMenu:y,words:L}=e;function x(g,{viewKeys:f,...M},{swap:b=!1,backedUp:W=!1}={}){const{account:B,hadAccount:A}=c.meet(g),I={...M,sealedViewKeys:d.seal(JSON.stringify(f)),createdAt:s()};if(B?.payAddress===I.payAddress)return c.update(g,re=>{B.depositAddress!==I.depositAddress&&(re.waitingTold=void 0),re.account={...I,createdAt:B.createdAt}}),{known:!0};if(B&&!b)return{other:B.payAddress};B&&c.dropAccount(g);const D=c.update(g,re=>{re.account=I,re.practising=!1}),_=L(D),U=W?void 0:i("?screen=backup"),Q=!B&&!A&&!W;return{say:[{text:B?_.accountChanged:Q?_.accountOpen:_.accountHere,...Q&&{quiet:!0},buttons:[...U?[[{text:_.b.words,webApp:U,style:"primary"}]]:[],[u(D),...y(D)]]}]}}const G=(g,f)=>({text:L(c.user(g)).code(f)});function J(g,f){const M=c.user(g);return r(M)&&ti(M.account.payAddress)===f}const H=({id:g},{ago:f,...M})=>({...M,order:g,at:s()-f}),z=({side:g,symbol:f},{paid:M,got:b})=>g==="buy"?M?.symbol===ae&&b?.symbol===f:M?.symbol===f&&b?.symbol===ae;function K(g,f,M){const b=c.order(f);if(!b||b.userId!==g||b.practice||!z(b,M))return"order-closed";const W=c.user(g),B=W.going?.find(D=>D.order===f);if(B?.state==="handed"&&B.id===M.id)return;const A=D=>c.updateOrder(f,_=>_.status=D);if(b.status==="pending"&&s()-Math.min(M.ago,wd)>b.expiresAt&&A("expired"),b.status!=="pending")return b.status==="expired"?"order-old":B&&B.state!=="failed"&&B.state!=="lost"?"order-taken":"order-closed";const I=b.side==="buy"?o(W,Number(b.sellAmount),!1):void 0;return I?(A("cancelled"),{refused:{text:L(W).noOrder+I,why:I,buttons:[[{text:L(W).b.changeLimit,data:"rules"},...e.toMenu(W)]]}}):n.hear(W,{...H(b,M),state:"handed"})?void 0:"order-taken"}function me(g,f,M){const b=c.user(g);b.going?.find(W=>W.id===M)?.order===f&&n.drop(b,M)&&c.updateOrder(f,W=>W.status="pending")}function R(g,f,{reason:M="",arrived:b=!0,...W}){const B=c.order(f),A=c.user(g);if(!B||!A.going?.some(j=>j.id===W.id&&j.order===f))return[];const I=L(A),D=a(A,B.symbol),_=!$t(Gt(A)),U=H(B,W),Q=n.hear(A,U);if(!Q)return[];const re=Q==="handed",S=re?{replaces:f}:{},O=[{text:I.b.balance,data:`${Ke}bal`},{text:I.b.menu,data:`${Ke}menu`}];switch(W.state){case"unknown":return[{text:I.unknownOutcome(D,B.side,b),buttons:[O],...S}];case"failed":return[{text:I.failed(D,B.side,M),buttons:[[{text:I.b.again,data:Yt(A,B),style:"primary"}],O],...S}];case"done":return[{...t(A,B.side,B.symbol,U.paid.amount,U.got.amount,{first:_,hash:W.hash,cost:B.cost&&B.cost*(U.leaves??U.paid.amount)/Number(B.sellAmount)}),...S}];default:return re?[{text:I.sent(D,B.side),...S}]:[]}}function C(g,{ago:f,...M}){const b=c.user(g);r(b)&&(M.paid||M.got)&&n.hear(b,{...M,at:s()-f})}return{codeFor:G,isWatched:J,onAccount:x,takeOrder:K,giveBack:me,onOrder:R,onStep:C}}const $d=6*36e5,ds=20,ls=20,us=10,kd=30*6e4;function vd(e,{cardOf:t,isOnItsWay:o,makeBuy:n},s){const{bookTag:a,clock:r,coin:i,hasAccount:d,knownZone:c,lang:u,laterButtons:y,leadsNowhere:L,moment:x,money:G,noPrice:J,o:H,practising:z,priceOf:K,pricesOf:me,random:R,ready:C,screen:g,store:f,tokenOf:M,toMenu:b,unpricedSince:W,words:B,zone:A}=e,I=(m,$,N,P)=>({userId:m.id,about:$,reply:N,told:()=>void f.update(m.id,P)}),D=m=>[...d(m)?[!1]:[],...z(m)?[!0]:[]],_=m=>(m.plans??[]).filter($=>ss($)<=r());async function U(){const m=f.users().filter(P=>!P.blocked&&C(P)),$=[...new Set(Q(m,P=>[...D(P).flatMap(X=>G(P,X).positions),...P.alerts??[],..._(P)].map(X=>X.symbol)))],N=await me($);return F($),Q(m.filter(P=>f.user(P.id)===P),P=>re(P,N))}function Q(m,$){return m.flatMap(N=>{try{return $(N)}catch(P){return H.onTrouble?.("The alerts and schedules of one person could not be checked",P),[]}})}function re(m,$){const N=[],P=r(),X=(ue,Me,$e)=>N.push(I(m,ue,Me,$e)),te=(ue,Me,$e,Ue)=>Qe=>{const Ye=(ue?Qe.practice:Qe)?.positions.find(ot=>ot.symbol===Me);Ye&&(Ye[$e==="stop"?"alerted":"cheered"]=Ue)};for(const ue of D(m)){const{positions:Me}=G(m,ue);for(const{symbol:$e,line:Ue}of Wi(m.rules,Me,Qe=>$[Qe]))f.update(m.id,te(ue,$e,Ue,!1));for(const $e of ji(m.rules,Me,Ue=>$[Ue]))X(`line ${qe(ue)} ${$e.symbol}`,be(m,$e,ue),te(ue,$e.symbol,$e.line,!0))}for(const{alert:ue,price:Me}of Wc(m.alerts??[],$e=>$[$e]))ue.hitAt===void 0&&f.update(m.id,()=>ue.hitAt=P),X(`alert ${ue.id}`,{...p(m,ue,Me),happened:ue.hitAt},$e=>$e.alerts=$e.alerts?.filter(Ue=>Ue.id!==ue.id));for(const ue of _(m)){const Me=`plan ${ue.id}`,$e=Ue=>Qe=>{const Ye=Qe.plans?.find(ot=>ot.id===ue.id);Ye&&Object.assign(Ye,E(Qe,Ye),Ue&&{askedAt:P})};(ue.practice?z(m):d(m))?P-ss(ue)>$d?X(Me,ke(m,ue),$e(!1)):X(Me,ze(m,ue,$[ue.symbol]),$e(!0)):f.update(m.id,$e(!1))}const ye=j(ee(m),kd);return w(ye,O.get(m.id))&&X("blind",V(m,ye),()=>void O.set(m.id,ye)),N}let S=[];const O=new Map;f.whenLeaving(m=>O.delete(m));const j=(m,$)=>m.flatMap(N=>{const P=W(N,$);return P===void 0?[]:[{symbol:N,since:P}]}),w=(m,$=[])=>m.some(N=>!$.some(P=>P.symbol===N.symbol&&P.since===N.since));function F(m){if(H.prices.troubledSince!==void 0)return;const $=j(m,Ea);w($,S)&&H.onTrouble?.(`No price for ${$.map(N=>N.symbol).join(", ")} for ten minutes`,"Alerts and stop lines for that wait."),S=$}function ee(m){const $=m.rules.stopLossPct!==null||m.rules.takeProfitPct!==null,N=D(m).flatMap(P=>G(m,P).positions.filter(X=>X.cost>0));return[...new Set([...m.alerts??[],...$?N:[]].map(P=>P.symbol))]}function V(m,$){const N=B(m),P=Math.max(...$.map(X=>X.since));return{text:N.blind($.map(X=>i(m,X.symbol)),x(m,P)),buttons:[[{text:N.b.alerts,data:"alerts"}],b(m)]}}function ne(){const m=f.users().filter($=>!$.blocked&&$.waitForCrowd&&d($));return Q(m,$=>{const N=s($);return N?[I($,"crowd",N.reply,N.told)]:[]})}function be(m,$,N){const P=B(m),X=i(m,$.symbol),te=$.line==="stop"?m.rules.stopLossPct:m.rules.takeProfitPct,ye=a(m,N)+($.line==="stop"?P.stop:P.profit)(X,$.changePct,$.cost,$.value,te);return M($.symbol)?{text:ye,buttons:[y(m,$.symbol,{side:"sell"},N),[{text:P.b.keep,data:`keep:${$.symbol}`}]]}:{text:ye+P.untraded,buttons:[b(m)]}}function T(m){const $=B(m),N=m.alerts??[],{stopLossPct:P,takeProfitPct:X}=m.rules;return{text:$.alerts(N.map(te=>`${$.alertLine(i(m,te.symbol),te.when,te.price)}${te.then?` → ${$.later(te.then)}`:""}${te.practice?" 🧪":""}`),P,X),buttons:[...hn(N.map(te=>({text:`✕ ${$.alertShort(i(m,te.symbol),te.when,te.price)}`,data:`alert:del:${te.id}`}))),[{text:$.b.newAlert,data:"pick:alert"}],...P===null&&X===null?[]:[[{text:$.b.lines,data:"rules"}]],b(m)]}}async function Y(m,$){const N=B(m),P=await K($.symbol),X=i(m,$.symbol);if(P===void 0)return{text:J(m,$.symbol),buttons:[[{text:N.b.again,data:`alert:c:${$.symbol}`}],b(m)]};const te=ye=>({text:`${ye>0?"+":"−"}${Math.abs(ye)}%`,data:`alert:p:${$.symbol}:${ye}`});return{text:N.pickAlertLine(X,P),buttons:[[-20,-10,-5].map(te),[5,10,20].map(te),[{text:N.b.back,data:"pick:alert"}]],asks:{purpose:"alert",token:$}}}function oe(m,$,N){const P=B(m),X=te=>({text:te>0?P.b.up(N):P.b.down(N),data:`alert:p:${$.symbol}:${te}`});return{text:P.pickWay(i(m,$.symbol),N),buttons:[[X(N),X(-N)],[{text:P.b.back,data:`alert:c:${$.symbol}`}]],asks:{purpose:"alert",token:$,pct:N}}}function de({price:m,pct:$,when:N,move:P},X,te=X){const ye=N==="below"?-1:1;return m===void 0?te*(1+ye*$/100):P&&(m<X/2||ye>0&&m<=X)?X+ye*m:m}function ie(m,$){const N=G(m,z(m)).positions.find(P=>P.symbol===$);return N&&N.cost>0&&N.amount>0?N.cost/N.amount:void 0}const we=(m,$)=>m>$*ls||m<$/ls,Ie=({side:m,amount:$,share:N})=>`${m[0]}${$??N??""}`,xe=(m="")=>{const[,$,N]=/^([bs])([\d.]*)$/.exec(m)??[];return $==="b"?{side:"buy",...Number(N)>0&&{amount:Number(N)}}:$==="s"?{side:"sell",...Number(N)>0&&{share:Number(N)}}:void 0};async function k(m,$,{sure:N=!1,then:P}={}){const X=B(m),{token:te}=$,ye=i(m,te.symbol);if((m.alerts??[]).length>=ds)return{text:X.tooManyAlerts(ds),buttons:[[{text:X.b.alerts,data:"alerts"}]]};const ue=await K(te.symbol);if(ue===void 0)return{text:J(m,te.symbol),buttons:[[{text:X.b.again,data:`alert:c:${te.symbol}`}],b(m)]};const Me=$.ofCost?ie(m,te.symbol):void 0,$e=de($,ue,Me);if(!($e>0))return{text:X.noAmount,buttons:[b(m)]};const Ue=$.when??($e>=ue?"above":"below"),Qe=z(m);if(Ue==="above"?ue>=$e:ue<=$e)return{text:X.alertPassed(ye,ue),buttons:P?[y(m,te.symbol,P,Qe),b(m)]:h(m,te.symbol)};if(!N&&we($e,ue))return{text:X.alertFar(ye,$e,ue),...En({text:X.b.yes,data:`alert:x:${te.symbol}:${$e}${P?`:${Ie(P)}`:""}`,style:"primary"},{text:X.b.no,data:`alert:c:${te.symbol}`})};const Ye=(et,kr,vr=1e-9)=>Math.abs(et/kr-1)<vr,ot=m.alerts?.find(et=>et.symbol===te.symbol&&et.when===Ue&&(Ye(et.price,$e)||Ye(et.from,ue,.005)&&Ye(et.price,de($,et.from)))),Be=ot??{id:Xn(),symbol:te.symbol,when:Ue,price:$e,from:ue};return f.update(m.id,et=>{(P||!ot)&&Object.assign(Be,{then:P,practice:P&&Qe||void 0}),ot||(et.alerts=[...et.alerts??[],Be])}),{text:(P?"":X.alertHead)+X.alertSet(X.alertLine(ye,Ue,Be.price),ue,(Be.price/ue-1)*100)+(Me?X.ofCost($.pct,Ue):"")+(P?`

${X.laterSet(P)}`:"")+($.odd?X.oddWords($.odd):""),buttons:[[{text:X.b.alerts,data:"alerts"},{text:X.b.menu,data:"menu"}]]}}async function l(m,{side:$,amount:N,share:P,limit:X,...te}){const ye=B(m),ue=await K(te.token.symbol);if($==="buy"&&N===void 0&&ue!==void 0&&te.price!==void 0&&!te.when&&we(te.price,ue))return{guess:{kind:"buy",token:te.token,spend:String(te.price)}};const{maxPerTrade:Me}=m.rules;if($==="buy"&&Me!==null&&Number(N)>Me)return{text:ye.noOrder+ye.overTrade(Me,N),buttons:[[{text:ye.b.changeLimit,data:"rules"},...b(m)]]};const $e=te.when??(X?$==="buy"?"below":"above":void 0);return k(m,{...te,...$e&&{when:$e}},{then:{side:$,...N!==void 0&&{amount:N},...P!==void 0&&{share:P}}})}function h(m,$){const{b:N}=B(m);if(!M($))return[b(m)];const P=[m,m.practice].some(X=>X?.positions.some(te=>te.symbol===$));return[[{text:N.buy,data:`buy:c:${$}`},...P?[{text:N.sell,data:`sell:c:${$}`}]:[]]]}function p(m,$,N){const P=B(m),[X,te,ye]=[i(m,$.symbol),(N/$.from-1)*100,$.practice===!0];return!$.then||!M($.symbol)||!D(m).includes(ye)?{text:P.alertHit(X,$.price,N,te)+(M($.symbol)?"":P.untraded),buttons:h(m,$.symbol)}:{text:a(m,ye)+P.laterDue(X,$.price,N,te,$.then),buttons:[y(m,$.symbol,$.then,ye),[{text:P.b.notNow,data:"drop"}]]}}function v(m,$){f.update(m.id,N=>{N.alerts=N.alerts?.filter(P=>P.id!==$),N.plans=N.plans?.filter(P=>P.id!==$)})}const E=(m,$)=>({nextAt:Na($,A(m),r()),late:Math.floor(R()*Lc)});function q(m){const $=B(m),N=m.plans??[];return{text:$.plans(N.map(P=>`${$.planLine(i(m,P.symbol),P.amount,$.when(P))}${P.practice?" 🧪":""}`)),buttons:[...N.map(P=>[{text:`✕ ${$.planShort(i(m,P.symbol),P.amount,P)}`,data:`plan:del:${P.id}`}]),[{text:$.b.newPlan,data:"pick:plan"}],b(m)]}}function se(m,$,N,P,X){return N?P?We(m,$,Number(N),P,X):Se(m,$,N,X):ge(m,$,P,X)}function ge(m,$,N,P){const X=B(m),te=go.filter(ye=>ye<=(m.rules.maxPerTrade??1/0));return{text:a(m,P)+X.pickPlanAmount(i(m,$.symbol)),buttons:[te.map(ye=>({text:`${ye} ${ae}`,data:vt($.symbol,ye,N,qe(P))})),[{text:X.b.back,data:"pick:plan"}]],asks:{purpose:"plan",token:$,...N&&{time:N}}}}function ve(m,$){const N=new Date(`${Uc(A(m),r())}T00:00:00Z`);return{every:$,hour:9,minute:0,...$==="week"?{weekday:N.getUTCDay()}:$==="month"?{monthday:Math.min(28,N.getUTCDate())}:{}}}function Se(m,$,N,P){const X=B(m),te=ye=>{const ue=ve(m,ye),Me=X.when(ue);return[{text:rt(Me),data:vt($.symbol,N,ue,qe(P))}]};return{text:a(m,P)+X.pickPlanEvery(i(m,$.symbol),Number(N)),buttons:[te("day"),te("week"),te("month"),[{text:X.b.back,data:vt($.symbol,void 0,void 0,qe(P))}]],asks:{purpose:"plan",token:$,spend:N}}}function We(m,$,N,P,X){const te=B(m);if(!(N>0))return{text:te.noAmount,buttons:[b(m)]};const{every:ye,hour:ue,minute:Me,weekday:$e,monthday:Ue}=P,Qe=(m.plans??[]).find(Be=>Be.symbol===$.symbol&&Be.amount===N&&Be.every===ye&&Be.hour===ue&&Be.minute===Me&&Be.weekday===$e&&Be.monthday===Ue&&Be.practice===!0===X);if(Qe)return Ve(m,Qe);if((m.plans??[]).length>=us)return{text:te.tooManyPlans(us),buttons:[[{text:te.b.plans,data:"plans"}]]};const{maxPerTrade:Ye}=m.rules;if(Ye!==null&&N>Ye){const Be=Bo(Ye,!1,!0);return{text:a(m,X)+te.noPlan+te.overTrade(Ye,N),buttons:[...Be>=1?[[{text:te.planFor(Be),data:vt($.symbol,Be,P,qe(X))}]]:[],[{text:te.b.changeLimit,data:"rules"},...b(m)]]}}const ot={id:Xn(),symbol:$.symbol,amount:N,every:ye,hour:ue,minute:Me,weekday:$e,monthday:Ue,...E(m,P),...X?{practice:X}:{}};return f.update(m.id,Be=>Be.plans=[...Be.plans??[],ot]),Ve(m,ot)}function Ve(m,$){const N=B(m),P=c(m);return{text:a(m,$.practice===!0)+N.planSet(N.planLine(i(m,$.symbol),$.amount,N.when($)),x(m,$.nextAt),P&&Gi($.nextAt,P,u(m)),P||!g("")?"":N.countInUtc),buttons:[[{text:N.b.plans,data:"plans"},{text:N.b.menu,data:"menu"}]]}}function ke(m,$){const N=B(m);return{text:a(m,$.practice===!0)+N.planMissed(N.planLine(i(m,$.symbol),$.amount,N.when($)),x(m,$.nextAt)),buttons:[[{text:N.b.plans,data:"plans"}]],quiet:!0}}function ze(m,$,N){const P=B(m),X=$.practice===!0,te={text:P.b.stopPlan,data:`plan:del:${$.id}:x`};if(!M($.symbol))return{text:a(m,X)+P.planUntraded(P.planLine(i(m,$.symbol),$.amount,P.when($))),buttons:[[te]]};const ye=g(`?plan=${$.id}${X?"&practice=1":""}`);return{text:a(m,X)+P.planDue(i(m,$.symbol),$.amount,P.when($),N),buttons:[[ye?{text:P.b.approveOnPhone,webApp:ye,style:"success"}:{text:P.b.buyNow,data:`plan:go:${$.id}`,style:"success"}],[{text:P.b.skip,data:`plan:skip:${$.id}`},te]]}}async function to(m,$){const N=B(m),P=m.plans?.find(ue=>ue.id===$),X=M(P?.symbol);if(!P||!X||!(P.practice?m.practice:d(m)))return{reply:L(m,P?.symbol)};const te=P.order===void 0?void 0:f.order(P.order);if(te&&te.createdAt>=(P.askedAt??0)){if(te.status==="pending"&&r()<=te.expiresAt)return{order:te,reply:t(m,te)};if(o(te))return{reply:{text:N.planGoing,buttons:[b(m)]}};const ue={text:N.b.onceMore,data:`buy:a:${P.symbol}:${P.amount}:${qe(P.practice===!0)}`};if(te.status==="filled")return{reply:{text:a(m,P.practice===!0)+N.planDone(x(m,te.createdAt)),buttons:[[ue],b(m)]}}}const ye=await n(m,X,P.amount,P.practice===!0);return ye.order&&f.update(m.id,()=>P.order=ye.order.id),ye}const kt=new Map;function Et(m,$=""){const N=`${m.id}:${$}`,P=kt.get(N)??to(m,$).finally(()=>kt.delete(N));return kt.set(N,P),P}return{tick:U,moments:ne,alerts:T,pickAlertLine:Y,pickWay:oe,setAlert:k,laterFrom:xe,whenThere:l,drop:v,plans:q,planNext:se,offerPlan:Et}}const Go=10*6e4,hs=864e5,Ad=10,ps=e=>e.toLowerCase().replace(/[^\p{L}\p{N}%]+/gu," ").trim();function xd(e){const{words:t,known:o}=Bt(e);return e.length<=300&&!/\S{31}/.test(e)&&o<t*.8}class Sd{desk;choose;menus;orders;look;standing;phone;chain;asked;pieces;unread;helper;constructor(t){this.desk=nd(t),this.helper={one:new cs(15,hs,this.desk.clock),all:new cs(500,hs,this.desk.clock)},this.asked=new zo(Go,this.desk.clock),this.pieces=new zo(Go,this.desk.clock),this.unread=new zo(Go,this.desk.clock),t.store.whenLeaving(n=>[this.asked,this.pieces,this.unread].forEach(s=>s.drop(n))),this.choose=ad(this.desk),this.menus=fd(this.desk,this.choose),this.look=md(this.desk),this.orders=yd(this.desk,this.look),this.standing=vd(this.desk,this.orders,this.look.betterMoment);const o=Xc(this.desk);this.phone=gd(this.desk,this.orders,o),this.chain=ed(this.desk,this.orders,o)}hasAccount=t=>this.desk.hasAccount(t);practising=t=>this.desk.practising(t);see(t,o,n=""){const s=this.desk.store.meet(t);(!s.lang||s.blocked)&&this.desk.store.update(t,a=>{a.lang??=yi(o),a.blocked=void 0}),this.setZone(t,n)}setZone(t,o){const n=this.desk.store.user(t);o.length>60||n.tz===o||!Dc(o)||this.desk.store.update(t,s=>{s.tz=o;const a=this.desk.clock();for(const r of s.plans??[])r.nextAt>a&&(r.nextAt=Na(r,o,a))})}setLang(t,o){this.menus.setLang(t,o)}async onStart(t,o=""){const n=this.desk.store.meet(t);return this.asking(n,[o==="practice"&&!this.desk.practising(n)?this.menus.startPractice(n):this.home(n)])}async onText(t,o,n=0){const s=this.desk.store.meet(t),a=Zi(o);if(a)return this.asking(s,[this.menus.secretSeen(s,a)]);const r=this.read(o,this.open(s).question),i=this.inPieces(s.id,o,r,n);if(i)return this.asking(s,[this.menus.secretSeen(s,"words",i)]);const d=await this.typedButton(s,o,r);return d?this.asking(s,[d]):this.asking(s,await this.askHelper(s,o,r)??await this.answer(s,o,r))}read=(t,o)=>Cc(this.desk.chain,t,o,n=>this.desk.o.prices.coinAt?.(n));inPieces(t,o,n,s){const{words:a,known:r}=Bt(o);if(r<a&&this.pieces.drop(t),r<a||a===0)return;const i=n.kind==="unknown",d=this.pieces.of(t)??{words:0,messages:[]},c=d.words+(i?a:0),u=i&&c>=Ad;return this.pieces.note(t,{words:c,messages:u?[]:[...d.messages,s]}),u?d.messages:void 0}home=t=>this.desk.ready(t)?this.menus.menu(t):this.menus.welcome(t);asking(t,o){const{asks:n,yes:s,no:a,rule:r,buttons:i=[]}=o.at(-1)??{};return this.asked.note(t.id,{question:n,yes:s,no:a,rule:r,buttons:i.flat(),practice:this.desk.practising(t)}),o}open(t){const o=this.asked.of(t.id);return o?.practice===this.desk.practising(t)?o:{buttons:[]}}async typedButton(t,o,n){const{buttons:s,rule:a}=this.open(t),r=a&&Di(a,o);if(a&&r!==void 0)return wa(a,r)?this.press(t,`set:${a}:${r}`):this.menus.ruleChoices(t,a);const i=ps(o),[d,c]=i?s.filter(u=>ps(u.text)===i):[];if(!(!d||c||d.data?.startsWith("no:")))return d.style==="success"?this.orders.typedYes(t):d.style==="danger"?this.menus.askForget(t,!0):d.data?this.press(t,d.data):bn(n)?{text:this.desk.words(t).pressIt,buttons:[[d]]}:void 0}async askHelper(t,o,n){const{understand:s}=this.desk.o;if(!bn(n)||!s||t.askClaude===!1||!this.desk.ready(t)||!xd(o))return;if(!t.askClaude)return this.unread.note(t.id,o),(await this.answer(t,o,n)).slice(0,1).map(i=>this.menus.offerClaude(t,i));if(!this.helper.one.take(t.id)||!this.helper.all.take("all"))return;const a=await s(o).catch(()=>null);if(a?.kind==="buy"||a?.kind==="sell")return[this.choose.confirm(t,a,[],!0)];const r=this.desk.words(t);return(await this.answer(t,o,a??n)).map(i=>({...i,text:i.text+(a?r.readByClaude:r.claudeToo)}))}async setClaude(t,o){const n=o==="now"?this.unread.of(t.id):void 0;if(this.unread.drop(t.id),this.desk.store.update(t.id,r=>r.askClaude=o!=="off"),!n)return this.menus.claudeSet(t,o);const s=this.read(n),[a]=await this.askHelper(t,n,s)??await this.answer(t,n,s);return a??this.home(t)}async answer(t,o,n){const s=this.desk.words(t);switch(n.kind){case"menu":return[this.home(t)];case"thanks":return[{text:s.thanks}];case"help":return[this.menus.help(t)];case"questions":return[this.menus.questions(t)];case"about":{const{question:a,yes:r,no:i,rule:d}=this.open(t);return[{...this.menus.answer(t,n.topic),asks:a,yes:r,no:i,rule:d}]}case"yes":{const{question:a,yes:r,buttons:i}=this.open(t);return i.some(d=>d.style==="danger")?[this.menus.askForget(t,!0)]:[r?await this.press(t,r):a?await this.next(t,a):this.orders.typedYes(t)]}case"no":{const{question:a,no:r=a&&"drop"}=this.open(t);return r?[await this.press(t,r)]:this.orders.cancelOpen(t)}case"tokens":return[this.choose.list(t)];case"practice":return[this.menus.startPractice(t)];case"forget":return[this.menus.askForget(t)];case"language":return[this.menus.changeLang(t,/한국|한글|korean/i.test(o)?"ko":/english|영어/i.test(o)?"en":void 0)];case"unknown":{const{words:a,known:r}=Bt(o);if(n.reason==="unclear"&&a>=3&&r===a)return[this.menus.maybeWords(t)];break}}if(!this.desk.ready(t))return[this.menus.welcome(t,s.noAccount)];switch(n.kind){case"buy":case"sell":case"plan":return[await this.next(t,{...n,purpose:n.kind})];case"pick":return[await this.next(t,n)];case"unsure":return[this.choose.confirm(t,n.guess,n.odd)];case"coin":return[await this.choose.about(t,n.token)];case"alert":return[await this.standing.setAlert(t,n)];case"when":{const a=await this.standing.whenThere(t,n);return["guess"in a?this.choose.confirm(t,a.guess,n.odd??[]):a]}case"cancel":return this.orders.cancelOpen(t,n.token?.symbol);case"leave":return[this.desk.practising(t)&&this.desk.mode==="live"?this.menus.leavePractice(t):this.menus.menu(t)];case"balance":return[await this.menus.balance(t)];case"eye":return[this.look.eye(t)];case"deposit":return[this.menus.deposit(t)];case"withdraw":return[this.menus.withdraw(t)];case"rules":return[this.menus.settings(t)];case"alerts":return[this.standing.alerts(t)];case"plans":return[this.standing.plans(t)];case"unknown":return[this.menus.unknown(t,n.reason,n.word)]}}async next(t,o,n=this.desk.practising(t)){const{purpose:s,token:a,spend:r,fraction:i}=o;switch(s){case"buy":return a?r?(await this.orders.makeBuy(t,a,Number(r),n,o.bare)).reply:this.choose.pickAmount(t,a,o.many):this.choose.pickCoin(t,{...o,purpose:s});case"sell":{const[d,c]=this.desk.money(t,n).positions,u=a??(i&&d&&!c?this.desk.tokenOf(d.symbol):void 0);return u?i?(await this.orders.makeSell(t,u,i,n)).reply:this.choose.pickShare(t,u,o):this.choose.pickHolding(t,i)}case"alert":return a&&o.pct?this.standing.pickWay(t,a,o.pct):a?this.standing.pickAlertLine(t,a):this.choose.pickCoin(t,{...o,purpose:s});case"plan":return a?this.standing.planNext(t,a,r,o.time,n):this.choose.pickCoin(t,{...o,purpose:s})}}async onButton(t,o){const n=this.desk.store.meet(t),s=await this.press(n,o);return this.asking(n,[{...s,...!o.startsWith(Ke)&&{edit:!0}}])}async press(t,o){const n=this.desk.words(t),[s,a="",r="",i,d,c]=o.slice(o.startsWith(Ke)?Ke.length:0).split(":");switch(s){case"menu":return this.desk.ready(t)?this.menus.menu(t):this.menus.welcome(t);case"lang":return this.menus.changeLang(t,a==="ko"||a==="en"?a:void 0);case"practice":return a==="off"?this.menus.leavePractice(t):a==="top"?this.menus.addPretendMoney(t):this.menus.startPractice(t);case"help":return this.menus.help(t);case"ask":return tc(a)?this.menus.answer(t,a):this.menus.questions(t);case"tokens":return this.choose.list(t);case"forget":return a==="yes"?this.menus.forget(t):this.menus.askForget(t);case"claude":if(this.desk.o.understand)return this.setClaude(t,a);break;case"wasme":return this.menus.wasMe(t);case"notme":return this.menus.notMe(t)}if(!this.desk.ready(t))return this.menus.welcome(t,n.noAccount);const u=this.desk.tokenOf(r),y=Number(i)>0&&Number.isFinite(Number(i))?i:void 0,L=x=>x==="p"&&t.practice?!0:x==="r"&&this.desk.hasAccount(t)?!1:void 0;switch(s){case"more":return this.menus.more(t);case"bal":return this.menus.balance(t);case"eye":return this.look.eye(t);case"wait":if(!this.desk.hasAccount(t))break;return a==="on"?this.look.waitForCrowd(t,t.putOff):this.waitForCrowd(t.id,a);case"unwait":return this.look.stopWaiting(t);case"week":if(!t.practice)break;return this.menus.letWeekPass(t),a?this.orders.weekLater(t,a):this.look.eye(t);case"search":return this.look.searched(t);case"dep":return this.menus.deposit(t);case"wd":return this.menus.withdraw(t);case"pick":if(a==="buy"||a==="alert"||a==="plan")return this.choose.pickCoin(t,{purpose:a,shelf:r||void 0,spend:y,time:rs(d)});break;case"buy":{const x=L(d);if(!a||a==="c"&&u)return this.next(t,{purpose:"buy",token:u});if(a==="a"&&u&&y&&x!==void 0)return this.next(t,{purpose:"buy",token:u,spend:y},x);break}case"sell":{const x=L(d);if(!a||a==="c"&&u)return this.next(t,{purpose:"sell",token:u});if(a==="f"&&u&&Number(y)>=100*To&&Number(y)<=100&&x!==void 0)return this.next(t,{purpose:"sell",token:u,fraction:Number(y)/100},x);break}case"drop":return{text:n.cancelled,buttons:[[{text:n.b.menu,data:"menu"}]]};case"keep":{const x=this.desk.tokenOf(a);if(x)return{text:n.kept(this.desk.coin(t,x.symbol)),buttons:[this.desk.toMenu(t)]};break}case"alerts":return this.standing.alerts(t);case"alert":if(a==="c"&&u)return this.next(t,{purpose:"alert",token:u});if(a==="p"&&u&&Number(i))return this.standing.setAlert(t,{token:u,pct:Math.abs(Number(i)),when:Number(i)>0?"above":"below"});if(a==="x"&&u&&y)return this.standing.setAlert(t,{token:u,price:Number(y)},{sure:!0,then:this.standing.laterFrom(d)});if(a==="del")return this.standing.drop(t,r),this.standing.alerts(t);break;case"plans":return this.standing.plans(t);case"plan":if(a==="s"&&u){const x=L(c);if(x!==void 0)return this.next(t,{purpose:"plan",token:u,spend:y,time:rs(d)},x)}if(a==="go")return(await this.standing.offerPlan(t,r)).reply;if(a==="skip")return{text:n.planSkipped,buttons:[this.desk.toMenu(t)]};if(a==="del")return this.standing.drop(t,r),i?{text:n.planStopped,buttons:[this.desk.toMenu(t)]}:this.standing.plans(t);break;case"rules":return this.menus.settings(t);case"rule":return this.menus.ruleChoices(t,a);case"set":if(this.menus.setRule(t,a,r==="off"?null:Number(r)))return this.menus.settings(t,n.ruleSet);break;case"cover":return this.menus.setCover(t,a!=="off"),this.menus.settings(t,n.ruleSet);case"ok":return(await this.orders.approvePractice(t.id,a)).reply;case"no":return this.orders.cancel(t,a);case"less":return(await this.orders.sellLess(t,a)).reply}return this.desk.leadsNowhere(t,r)}practice(t,o){const n=this.desk.store.user(t);o==="off"?this.menus.leavePractice(n):o==="week"?this.menus.letWeekPass(n):o==="top"?this.menus.addPretendMoney(n):this.menus.startPractice(n)}async offer(t,o){const n=this.desk.store.user(t);return(o.practice===!0?!n.practice:!this.desk.hasAccount(n))?{reply:{text:this.desk.words(n).noAccount}}:o.plan?this.standing.offerPlan(n,o.plan):o.less?this.orders.sellLess(n,o.less):this.orders.offerTrade(n,o)}waitForCrowd(t,o){const n=this.desk.store.user(t),s=o?this.desk.store.order(o):void 0,a=s&&!s.practice&&this.orders.cancel(n,s.id)&&s.status==="cancelled"?{...Fa(n,s),symbol:s.symbol}:void 0;return this.look.waitForCrowd(n,a)}stopWatching=t=>this.menus.stopWatching(this.desk.store.user(t));dropPlanned=(t,o)=>this.standing.drop(this.desk.store.user(t),o);setRule=(t,o,n)=>this.menus.setRule(this.desk.store.user(t),o,n);setCover=(t,o)=>this.menus.setCover(this.desk.store.user(t),o);openOrder=(t,o)=>this.orders.openOrder(t,o);approvePractice=(t,o)=>this.orders.approvePractice(t,o);overLimit(t,o,n){const s=this.desk.store.user(t);return n?s.practice&&this.orders.overLimit(s,o,!0):this.orders.overLimit(s,o,!1)}practiceTrade=(t,o,n,s)=>this.orders.practiceTrade(t,o,n,s);practiceSend=(t,o,n,s)=>this.orders.practiceSend(t,o,n,s);onAccount=(t,o,n)=>this.phone.onAccount(t,o,n);codeFor=(t,o)=>this.phone.codeFor(t,o);isWatched=(t,o)=>this.phone.isWatched(t,o);takeOrder=(t,o,n)=>this.phone.takeOrder(t,o,n);giveBack=(t,o,n)=>this.phone.giveBack(t,o,n);onOrder=(t,o,n)=>this.phone.onOrder(t,o,n);onStep=(t,o)=>this.phone.onStep(t,o);search=t=>this.look.search(this.desk.store.user(t));coins=()=>Vr(this.desk.chain);marks=()=>this.desk.o.crowd?.marks??[];onBalances=(t,o,n)=>this.chain.onBalances(t,o,n);onDepositWaiting=(t,o)=>this.chain.onDepositWaiting(t,o);lacks=(t,o)=>this.chain.lacks(t,o);tick=()=>this.standing.tick();moments=()=>this.standing.moments();totals(){const t=this.desk.store.users();return{accounts:t.filter(this.desk.hasAccount).length,trades:this.desk.store.counted("trades"),practising:t.filter(o=>o.practice).length,practiceTrades:this.desk.store.counted("practiceTrades")}}}const Vo=5*6e4,Td=e=>typeof e=="string"&&/^0x[\da-f]{40,64}$/i.test(e)?`https://dexscreener.com/bsc/${e.toLowerCase()}`:void 0,ms=e=>Number.isFinite(e)?e:void 0,bs=1.5,Qo=(e,t)=>e>t*bs||t>e*bs,Pd=6*36e5;class Md{constructor(t,o=(a,r)=>fetch(a,r),n=2e4,s=Date.now){this.chain=t,this.fetchFn=o,this.maxAgeMs=n,this.now=s}cache=new Map;doubted=new Map;readAt=-1/0;troubledSince;gaps=new Map;pools=new Map;reading;async prices(t){return Object.fromEntries(Object.entries(await this.market(t)).map(([o,n])=>[o,n.price]))}noneSince(t){return this.gaps.get(t)}coinAt(t){const o=t.toLowerCase();return[...this.pools].find(([,n])=>n.has(o))?.[0]}chartOf(t){return this.cache.get(t)?.chart}age(t){return Math.abs(this.now()-t)}async market(t){t.length&&this.age(this.readAt)>this.maxAgeMs&&await(this.reading??=this.readAll().finally(()=>this.reading=void 0));const o={};for(const n of t){const s=this.cache.get(n);s&&this.age(s.at)<=Vo&&(o[n]={price:s.price,day:s.day,hour:s.hour,chart:s.chart})}return o}async readAll(){const t=Array.from({length:Math.ceil(this.chain.tokens.length/30)},(s,a)=>this.chain.tokens.slice(a*30,a*30+30)),o=await Promise.all(t.map(s=>this.read(s).catch(()=>{}))),n=this.now();o.every(s=>s!==void 0)&&o.some(Boolean)?(this.readAt=n,this.troubledSince=void 0):this.troubledSince??=n;for(const{symbol:s}of this.chain.tokens){const a=this.cache.get(s)?.at;a!==void 0&&this.age(a)<=Vo?this.gaps.delete(s):this.gaps.has(s)||this.gaps.set(s,a??n)}}async read(t){const o=await Pn(8e3,async d=>{const c=await this.fetchFn(`https://api.dexscreener.com/tokens/v1/bsc/${t.map(u=>u.address).join(",")}`,{signal:d});return c.ok?await c.json():void 0});if(!Array.isArray(o))return;const n=new Map,s=new Map(t.map(d=>[d.address.toLowerCase(),d.symbol])),a=new Map;for(const d of o){const c=String(d?.baseToken?.address).toLowerCase(),u=Number(d?.priceUsd),y=Number(d?.liquidity?.usd)||0;u>0&&u<1/0&&y>=(n.get(c)?.liquidity??0)&&n.set(c,{price:u,liquidity:y,day:ms(d?.priceChange?.h24),hour:ms(d?.priceChange?.h1),chart:Td(d?.pairAddress)});const L=s.get(c);L&&typeof d?.pairAddress=="string"&&a.set(L,(a.get(L)??new Set).add(d.pairAddress.toLowerCase()))}for(const[d,c]of a)this.pools.set(d,c);const r=[...n].flatMap(([d,c])=>s.has(d)?[{symbol:s.get(d),m:c}]:[]),i=r.filter(({symbol:d,m:c})=>{const u=this.cache.get(d);return u&&this.age(u.at)<Pd&&Qo(c.price,u.price)});if(!(i.length>3&&i.length>r.length/2)){for(const{symbol:d,m:c}of r)this.believes(d,c.price)&&this.cache.set(d,{price:c.price,day:c.day,hour:c.hour,chart:c.chart,at:this.now()});return r.length}}believes(t,o){const n=this.cache.get(t),s=this.doubted.get(t);return n!==void 0&&this.age(n.at)<=Vo&&Qo(o,n.price)&&(s===void 0||Qo(o,s))?(this.doubted.set(t,o),!1):(this.doubted.delete(t),!0)}}const Nd={USDT:1,USDC:1,USD1:1,USDe:1,WBNB:880,ETH:3900,XAN:.031,XAUM:4180,LINK:21.4,UNI:9.8,AAVE:265,WLFI:.19,PEPE:94e-7,FLOKI:71e-6,BABYDOGE:12e-10,CHEEMS:11e-7,$BANANA:.0062,MUBARAK:.027,TUT:.019,BROCCOLI:.024,哈基米:.0432,龙虾:.0118,币安人生:.152,QQQB:612,SPCXB:418,SPYB:688,CRCLB:121,MUB:141,TSLAB:402,NVDAB:188,SNDKB:96,MSTRB:334,GMEB:27.6,AAPLB:266,BNCB:14.2};class Id{table={...Nd};set(t,o){this.table[t]=o}async prices(t){const o={};for(const n of t)this.table[n]!==void 0&&(o[n]=this.table[n]);return o}}const Od={success:"go",primary:"next",danger:"alarm",plain:""},Bd=/(<blockquote(?: expandable)?>[\s\S]*?<\/blockquote>)/,Ed=/(<\/?(?:b|i|tg-spoiler)>|<\/?tg-time[^>]*>|<code>[\s\S]*?<\/code>)/,yn=e=>e.replace(/^<[^>]*>|<\/[^>]*>$/g,""),Xo=(e,t)=>e.replace(/&(?!(?:amp|lt|gt|#\d+);)/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/(█+) \([^)]*\)/g,(o,n)=>Io(t.hidden,n.length));function Vt(e,t,o){const n=s=>{if(s==="<tg-spoiler>")return`<button type="button" class="veil" aria-label="${Z(t.covered)}"><span>`;if(s==="</tg-spoiler>")return"</span></button>";if(/^<\/?tg-time/.test(s))return"";if(/^<\/?[bi]>$/.test(s))return s;if(!s.startsWith("<code>"))return Xo(s,t);const a=yn(s);return o?`<button type="button" class="say" data-say="${Z(Ns(a))}">${Xo(a,t)}</button>`:`<code>${Xo(a,t)}</code>`};return e.split(Ed).map(n).join("")}function Cd(e,t){const o=e.split(`
`).map(u=>{const[y="",...L]=u.split(/ {2,}|: /);return[Vt(y,t,!1),Vt(L.map(rt).join(" "),t,!1)]}),n=u=>u.map(([y,L])=>Ut(y,L)).join(""),[s,a]=o.slice(-2);if(!s||a?.[0]!==t.ordinary)return`<div class="paper s draw">${n(o)}</div>`;const[[r,i],[d,c]]=[s,a];return`<div class="twice draw" data-at="0"><div class="paper s"><div class="same">${n(o.slice(0,-2))}</div><div class="apart"><span><span>${r}</span><span></span></span>${i}</div></div><div class="paper s naked"><div class="apart"><span><span></span><span>${d}</span></span><span class="open">${c}</span></div></div></div>`}function Ld(e,t){const[o="",...n]=e.split(`
`);return`<details class="fold"><summary><span class="t">${Vt(o,t,!1)}</span></summary><span class="t">${Vt(n.join(`
`),t,!1)}</span></details>`}const Ra=(e,t,o=!1)=>De(e.split(Bd).map(n=>{if(n.startsWith("<blockquote>"))return Cd(yn(n),t);if(n.startsWith("<blockquote"))return Ld(yn(n),t);const s=n.replace(/^\n+|\n+$/g,"");return s.trim()?`<span class="t">${Vt(s,t,o)}</span>`:""}).join(""));function Ya(e){const t=e.contains(document.activeElement);e.querySelectorAll(".veil").forEach((o,n)=>{const s=document.createElement("span");s.className="seen",s.append(...o.firstElementChild.childNodes),o.replaceWith(s),!(n||!t)&&(s.tabIndex=-1,s.focus({preventScroll:!0}))})}const Dd={title:"AnomaEASY: everyone sees the trade, not who made it",about:"A Telegram bot that trades on BNB Chain inside AnomaPay, a private payment system. The public record shows what was traded, how much and when, never who did it. Try the real bot on this page with pretend money.",otherLang:"한국어",menu:"Menu",nav:{seen:"What others see",hidden:"How well hidden",limits:"What it cannot hide"},source:"Source code",wallet:{have:"Your account is in this browser.",open:"Open it"},paper:{here:"This trade",ordinary:"An ordinary bot",asOrdinary:"With an ordinary bot",cap:"BNB Chain public record",anyone:"Anyone can read it",time:"Time",paid:"Paid",got:"Got",trader:"Trader",hidden:"hidden",covered:"Covered. Press to see it."},eyes:{view:"View",mine:"You see",others:"Others see"},key:{mine:"Only you can spend it",naked:"What other bots show",glass:"How well hidden? It tells you"},film:{name:"The film about AnomaEASY",close:"Close",subtitles:{en:"English",ko:"Korean"}},hero:{one:"Everyone sees the trade.",two:["Not ","who"," made it."],sub:(e,t,o)=>`<b>A Telegram bot for ${e} memecoins, ${t} stock tokens and ${o} coins on BNB Chain.</b> <a href="https://anomapay.app/" rel="noopener" target="_blank">AnomaPay</a> takes your wallet address off the trade. The bot tells you, before you approve, if a stranger could still find you.`,telegram:"Open in Telegram",app:"Open the app",film:"Film",length:"2:19",bar:{telegram:'Open<span class="more"> in Telegram</span>',app:'Open<span class="more"> the app</span>',back:"Try it"},soon:"The bot is not live on Telegram yet.<br>The chat on this page runs its real code.",out:"The same trade. <span>Only your address is missing.</span>",outYours:"You just traded. With real money, the public record would say this",found:"See what a stranger finds",example:"Example",now:"Just now",own:"Not on the public record",shut:"Others do not see this. Press to come back.",real:"This is the bot’s real code, running inside this page."},chat:{label:"Try the bot",prices:{none:"pretend money",live:"live prices, pretend money",made:"example prices, pretend money"},madeUp:"The price source does not answer right now, so this page uses example prices.",again:"Start over",placeholder:"Type to the bot",send:"Send",typing:"The bot is typing",failed:"Something went wrong here. Please try that again.",first:["buy $10 PEPE","can you take my money?","buy $25 Tesla","alert BNB +5%"],guide:{order:"Try it: press “buy $10 PEPE”",week:"Too soon: press “Let a week pass”",approve:"Now press “Approve”",need:"Something has to be bought before it can fall: press “Approve”",sell:"Press “Sell all” and read what the bot finds",read:"Read the line with the eye before you approve",others:"Done. Press “Others see” at the top",fall:"Now make the price fall: the bot speaks first",look:"See what a stranger finds about this"},traded:["what others see","balance"],fallen:["what others see","buy $5 BNB every day at 9","limits"],fall:(e,t)=>`Make ${e} fall ${t}%`,fell:(e,t)=>`You made ${e} fall ${t}%, on this page only`},look:{head:"Now look yourself up",sub:"Anyone can look up any address on BNB Chain: no login, no permission, and you never find out who did. Try it with yours.",label:"Your wallet address",placeholder:"Your wallet address, 0x…",go:"Look it up",told:"When you press, a public server (Alchemy’s, or another if it does not answer) gets this address and your IP address. Any other site does the same. This page keeps nothing.",odd:{words:"These look like the secret words of a wallet. Never paste them into a website. Nothing was sent, and the field is empty again.",key:"This is as long as a private key, or as the number of a transaction. Never paste a key into a website. Nothing was sent, and the field is empty again. An address is shorter: 0x and 40 characters.",nothing:"Paste an address first: 0x and 40 characters.",length:e=>`An address has 40 characters after 0x. This one has ${e}.`,name:"This page does not know names. Paste the address itself: 0x and 40 characters.",anomapay:"This is an AnomaPay address. It is nowhere in the public record, so there is nothing to look up.",else:"This is not an address on BNB Chain. One of those is 0x and 40 characters."},example:{title:"An example",text:e=>`This is made up. ${e} and your own trade will show up here.`,link:"Buy $10 of PEPE in the chat"},own:{title:"Your practice trades",text:"You just made them in the chat above. With real money, this is what others would find."},found:{facts:(e,t,o)=>[e&&`In use since ${e}.`,t?`It has sent ${t===1?"one transaction":`${t.toLocaleString("en-US")} transactions`}.`:!o&&"Nothing was ever sent from there."].filter(Boolean).join(" "),reading:"What it did before is being read…",present:"The past cannot be read right now, so this is only what is there today.",program:"This is the address of a program, a smart contract. So this is only what is there now.",source:e=>`This was read from BNB Chain just now. ${e}`,link:"See all of it on BscScan"},never:{title:"Nothing there yet",text:e=>`${e} has never sent anything on BNB Chain, and holds none of AnomaPay’s coins. Below is the example again.`},silent:{title:"No answer right now",text:e=>`No public server answers at the moment. The address can be seen by everyone all the same: ${e}. Below is the example again.`,link:"look on BscScan"},pot:{link:"No address at hand? Look up AnomaPay’s own.",title:"AnomaPay’s own address",text:(e,t)=>`The money of everybody who uses AnomaPay on BNB Chain is held at ${e}. This was read just now. ${t}`,flow:{name:"Money in and out",text:"Every payment, one by one"},whose:["Who owns how much now","Who made which trade"],openNote:"Anyone can look there, just as you did now.",note:"If you put money in, it is there too, among all the rest. The public record does not say who owns which part of it."},anyone:"What anyone finds there",nowhere:"What is not written there",ordinary:"With an ordinary trading bot",here:"With AnomaEASY",in:"Money in",trades:"Trades",did:"Trades and payments",holds:"Holds now",result:"Profit or loss",worth:"Worth",into:(e="")=>e?`${e} into AnomaPay`:"Into AnomaPay",gone:e=>`${e} sent`,atLeast:e=>`At least ${e}`,more:e=>`And ${e} more`,andMore:e=>` and ${e} more`,looking:"Looking…",none:"None found",noneOf:e=>`None in the last ${e} transactions`,glance:"None where we looked",ordinaryNote:"Whoever finds this address sees all of it, forever, and can copy each trade as it happens.",hereNote:"They see that money went into AnomaPay. The trades after that do not carry this address.",sameNote:"Had this been done inside AnomaPay, they would see that money went in. The trades after that would not carry this address.",copy:'Copying is automatic by now. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode’s public guide</a> builds a BNB Chain bot that repeats the purchases of any wallet you point it at.'},hide:{head:"How well hidden?<br>The bot tells you.",sub:"Trade a minute after putting money in, and a stranger can guess that it was you. So you wait once after each deposit, until enough other users have been active.",put:"You put in 100 USDT and trade",later:"later",amounts:["10 USDT","All of it"],waits:["1 minute","10 minutes","1 hour","6 hours","1 day","3 days","1 week"],wait:"How long you wait",amount:"How much you trade",ask:"Could a stranger tell that it was you?",meter:"How well hidden",dots:(e,t)=>e?e===1?"The lime one is you. The other one is a deposit or payment by another user.":`The lime one is you. The others are deposits, payments and trades by other users.${t>1?` Each dot stands for ${t} of them.`:""}`:"Hardly anybody else uses AnomaPay in that time.",find:"Which one is you?",counted:(e,t)=>`Counted on BNB Chain just now: ${e} hidden records from the last 24 hours, ${t} from the last 7 days. On average, one deposit, payment or trade leaves about two.`,older:(e,t)=>`Counted on BNB Chain on December 22, 2026: ${e} hidden records from 24 hours, ${t} from 7 days. On average, one deposit, payment or trade leaves about two.`,rule:"This is the same rule the bot uses. It is a rule of thumb and can be wrong: it counts records, not people."},steps:{head:"From Start to your first trade",sub:"Five taps to a first trade with pretend money, Telegram’s own question included. With real money you also write down 24 words and put in USDT.",list:[["Open an account","One tap opens it. Nobody asks for a name or an email. The key that moves money is made on your phone and stays there. Four digits from the chat connect it with the bot."],["Put in a little USDT","Send it to your own deposit address. The bot tells you when it is there, and one tap moves it in. The first time you also need a little BNB."],["Order in the chat, approve in the app","Type “buy $10 PEPE”. The app shows what it costs and what others will see. Money moves only when you press “Approve”."],["Check what others see","About a minute later the trade is done. One switch shows your account the way others see it."]],alt:["The first screen of the app, with the button that opens an account","The deposit address as a QR code and as text, with the button that copies it","The approval screen: what others will see, the fee, and the button that moves the money","The account as others see it, covered with black glass. Behind it, in red, looks out what an ordinary bot would show: the address"]},who:{head:"The bot can look.<br>Only your phone can pay.",sub:"The bot’s server keeps view-only keys, so it can see your balance and warn you in time. The key that moves money is created on your phone and never leaves it.",cols:["What you have","What you trade","Who you are","Can spend it"],sees:"What each one sees",rows:[["You","Everything.","All of it","All of it","Only you know","Yes, by approving"],["The bot’s server","What you have and trade, and your Telegram account.","Sees it, to warn you in time","Sees it","Your Telegram account","No"],["Telegram","What the chat says, and your account.","Only what the chat says","Only what the chat says","Your Telegram account","Not from its servers"],["AnomaPay’s servers","Each trade with its amounts, your deposit address and your IP address. No name.","Can add it up from your trades","See it, to hide who did it","No name, but your deposit address and IP address","No"],["Public servers the app asks","Your IP address, and one of them your deposit address, too. Not which trades are yours.","Only what waits at your deposit address","The trade, not whose it is","Your IP address, and one of them your deposit address","No"],["Everyone else","The trades, not whose they are.","#","The trade, not whose it is","#","No"]],keeps:"<b>What the bot’s server writes down.</b> Your Telegram ID, your language and your time zone. If you let it watch your account, also the addresses and view-only keys, your trades, limits, alerts and scheduled buys. It writes down no names and no messages, and gathers no statistics about you. Send <code>/forget</code> to the bot, and it deletes all of this at once.",prove:"Do not take our word for it",proveSub:'On every change to the code, a test opens an account the way a phone does, takes everything the bot’s server has and tries to pay with it. It cannot. What an intruder could still do is described <a href="#limits">further down</a>.',proof:{test:"The test",runs:"Every run of it"},cases:{head:"What happens to bots that can pay",list:[["$3 million",'drained from 11 users of <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a>, September 2024'],["$953,000",'drained from 48 wallets of <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> users, October 2026']],end:"If a bot can send your money, so can whoever breaks into it. Both promised to pay it back."}},first:{head:"It speaks first.<br>You decide.",sub:"Nobody can watch a hidden balance from outside, so apps that keep an eye on a wallet are blind here. This bot has a key that only looks. It warns you, and waits for your answer.",fall:(e,t)=>`Make ${e} fall ${t}% in the chat`,chat:"Back to the chat",note:"Three of its real messages on a locked phone, with example numbers. Anything about your own coins arrives covered. Tap to see it.",now:"Now",yesterday:e=>`Yesterday, ${e}`,shelf:e=>`${e} things to trade`,shelfSub:"All paid in USDT, all inside AnomaPay. Tap one to try it in the chat.",all:e=>`Show all ${e}`,memes:"Memecoins",stocks:"Stock tokens",coins:"Coins and gold"},limits:{head:"What it cannot hide",list:[["The trade itself","What was swapped, how much and when is in the public record. Only your address is missing."],["Money going in and out","Your deposit address and the address you send to are ordinary ones. Everyone can see them, and the amounts."],["A small crowd","AnomaPay on BNB Chain is young. # The smaller the crowd, the easier a guess. So the bot counts it for you, and everybody who trades here makes it larger."],["A large sum","Everyone can see how much AnomaPay holds in total. Whoever trades a large part of it is easy to find, however long they wait."],["A coin hardly anybody has there","Right now that is most of what can be traded. Buy such a coin and sell it again, and everyone can tell that buyer and seller are the same person. Not who it is."],["AnomaPay’s own servers","They do the work that hides you. So they see each trade with its amounts, and can add up what you have. They get no name, and no key that moves money."],["The bot’s server","Someone who breaks in could read your balance, but not pay. They could also write to you as the bot, or show you a tampered app when you open it from the chat, and that one could take your money. The app on this page does not come from this server."],["Telegram","It could read your orders and the bot’s answers. Where its app opens ours, your key is kept there as well, so you trust it the way you trust the phone. The app works without Telegram, too. Only the messages are gone then."]],few:e=>`In the last 7 days other users made about ${e} deposits, payments and trades there.`,fewThen:e=>`In the 7 days up to December 22, 2026, other users made about ${e} deposits, payments and trades there.`},ask:{head:"Questions",bot:"Ask the bot in the chat",say:"questions",else:"Ask something else on GitHub",list:[["AnomaPay has an app of its own. What does this bot add?",'You can trade privately in their app, too. Here you also learn whether it worked: before you approve, the bot says how easily a stranger could tell that this trade is yours, and what would hide it better. It watches prices and your hidden balance, and speaks first. An order is one line of chat. Anoma describes its own Telegram bot as <a href="https://anoma.net/blog/anomapay-v1-is-live" rel="noopener" target="_blank">a way to pay your Telegram contacts and to manage what you have</a>.'],["Why should a bot’s server see my balance?","It has to, to warn you by itself. It gets a view-only key and no key that moves money. If you would rather not have that, use the app alone, in a browser: the warning before each trade is worked out on your phone, and neither Telegram nor the bot’s server learns anything. Or run the bot yourself. If you write /forget to it, it deletes what it knows about you."],["What is AnomaPay?",'<a href="https://anomapay.app/" rel="noopener" target="_blank">A private payment system</a> by Anoma. You put money in from an ordinary address. What you do inside is written to the public record without saying who did it.'],["Did Anoma or Binance make this?","No. AnomaEASY is an independent, open-source project. It uses AnomaPay’s public servers and Anoma’s open-source toolkit."],["What does it cost?","The bot takes nothing. AnomaPay charges a fee for carrying out a trade. It was about 0.03 USDT when we traded for real. The price can also be a little worse than the market’s. The app shows both before you approve."],["How long does a trade take?",'About a minute. That is how long our deposit and our trade with real money took until they were on the chain. Anoma names <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">13 seconds for a typical transaction</a>. The time goes into hiding who did it, so this is not for racing others to a coin. You can close the app, and the bot tells you when it is done.'],["Are the stock tokens real shares?",'Not the share itself: what you hold is a token. <a href="https://anoma.net/blog/introducing-tokenized-stocks-on-anomapay" rel="noopener" target="_blank">Anoma says</a> that each is backed by one real share, kept by a custodian.'],["What if I lose my phone?","Your 24 words bring everything back on a new one. Without the words nobody can do that: not the bot, and not us."],["What if the bot disappears?","Your money is in AnomaPay, not with the bot. Your 24 words open the same account in any browser, without the bot. Without them it would be out of reach, because only a page at the bot’s own address can get at the key on your phone. So the app shows you where to send money only after you have written them down."],["Does Telegram allow this?",'Yes, for an ordinary bot. <a href="https://core.telegram.org/bots/blockchain-guidelines" rel="noopener" target="_blank">Its rules</a> allow crypto on screens that open inside Telegram, the Mini Apps, only on another blockchain, TON. Bots without such screens are free of that. So the buttons of this bot open your phone’s browser.'],["What if AnomaPay stops?",'Then nobody can trade or take money out until it runs again, here or in any other app. In November 2026 AnomaPay <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">froze accounts for a time</a>, to protect the money in them while a fault was being repaired. Put in only what you can wait for.'],["Where does it work?","Wherever AnomaPay serves. It does not serve the United States, for example. Practice works everywhere."],["Should I use a lot of money?","No. This is new and nobody has audited it. With real money we have made one deposit and one trade in the app so far, both very small. Selling and sending money out were only tried against stand-ins for AnomaPay. So start with very little."]]},end:{head:"Let them look.",sub:"The trade is there for everyone. Who made it is not.",unofficial:"Unofficial and open source, not made by Anoma, AnomaPay, Binance or Telegram. It takes no fee itself; AnomaPay does. For adults (18+) and personal use.",entry:"An entry to the BNB Chain Privacy Hackathon, AnomaPay track.",licence:"MIT licence",others:"Open-source licences"}},Ud={title:"AnomaEASY: 거래는 보여도, 누군지는 안 보입니다",about:"거래한 사람을 가려 주는 결제 시스템 AnomaPay 안에서 거래하는 BNB Chain 텔레그램 봇입니다. 공개 기록에는 무엇을 얼마나 언제 거래했는지가 남고, 누가 했는지는 남지 않습니다. 이 페이지에서 가짜 돈으로 진짜 봇을 써 보세요.",otherLang:"English",menu:"메뉴",nav:{seen:"남이 보는 것",hidden:"얼마나 잘 숨었나",limits:"숨겨 주지 못하는 것"},source:"소스 코드",wallet:{have:"이 브라우저에 내 계좌가 있습니다.",open:"계좌 열기"},paper:{here:"이 거래",ordinary:"보통 봇이었다면",asOrdinary:"보통 봇이었다면",cap:"BNB Chain 공개 기록",anyone:"누구나 봄",time:"시각",paid:"낸 것",got:"받은 것",trader:"거래한 사람",hidden:"가려짐",covered:"가려짐. 누르면 보입니다."},eyes:{view:"보기",mine:"내가 보는 것",others:"남이 보는 것"},key:{mine:"돈은 나만 씁니다",naked:"보통 봇은 다 보입니다",glass:"얼마나 숨었는지 말해 줍니다"},film:{name:"AnomaEASY 소개 영상",close:"닫기",subtitles:{en:"영어",ko:"한국어"}},hero:{one:"거래는 보여도,",two:["","누군지","는 안 보입니다."],sub:(e,t,o)=>`<b>BNB Chain의 밈코인 ${e}가지, 주식 토큰 ${t}가지, 코인 ${o}가지를 사고파는 텔레그램 봇입니다.</b> 지갑 주소는 <a href="https://anomapay.app/" rel="noopener" target="_blank">AnomaPay</a>가 거래에서 지워 줍니다. 그래도 들킬 거래라면, 승인하기 전에 봇이 말해 줍니다.`,telegram:"텔레그램에서 열기",app:"앱 열기",film:"영상",length:"2분 19초",bar:{telegram:'<span class="more">텔레그램에서 </span>열기',app:"앱 열기",back:"써 보기"},soon:"텔레그램 봇은 아직 열지 않았습니다.<br>이 페이지 채팅창에서 진짜 봇 코드가 돌고 있습니다.",out:"같은 거래입니다. <span>내 주소만 없습니다.</span>",outYours:"방금 거래하셨습니다. 진짜 돈이었다면 공개 기록에 이렇게 남습니다",found:"남이 무엇을 알아내는지 보기",example:"예시",now:"방금",own:"공개 기록에 남지 않습니다",shut:"남에게는 안 보입니다. 누르면 돌아옵니다.",real:"진짜 봇 코드가 이 페이지 안에서 돌고 있습니다."},chat:{label:"봇 써 보기",prices:{none:"가짜 돈",live:"진짜 가격, 가짜 돈",made:"예시 가격, 가짜 돈"},madeUp:"지금 가격을 받아 오지 못해서, 이 페이지는 예시 가격을 씁니다.",again:"처음부터",placeholder:"봇에게 보내기",send:"보내기",typing:"봇이 쓰는 중",failed:"여기서 문제가 생겼습니다. 다시 한번 해 주세요.",first:["페페 10달러 사","내 돈 가져갈 수 있어?","테슬라 25달러 사","비앤비 5% 오르면 알려줘"],guide:{order:"써 보세요. “페페 10달러 사”를 누르세요",week:"봇이 말립니다. “일주일 뒤로 건너뛰기”를 누르세요",approve:"이제 “승인”을 누르세요",need:"먼저 사야 떨어뜨려 볼 수 있습니다. “승인”을 누르세요",sell:"“전부 판매”를 누르고, 봇이 무엇을 알아내는지 읽어 보세요",read:"승인하기 전에 눈 표시가 있는 줄을 읽어 보세요",others:"끝났습니다. 맨 위 “남이 보는 것”을 누르세요",fall:"이제 가격을 떨어뜨려 보세요. 봇이 먼저 말을 겁니다",look:"남이 이 거래에서 무엇을 알아내는지 보세요"},traded:["남이 보는 것","잔고"],fallen:["남이 보는 것","매일 9시 비앤비 5달러 사줘","한도"],fall:(e,t)=>`${e} ${t}% 떨어뜨려 보기`,fell:(e,t)=>`${e} 가격을 ${t}% 떨어뜨렸습니다. 이 페이지에서만 그렇습니다`},look:{head:"이제 내 주소를 찾아보세요",sub:"BNB Chain에서는 누구나 아무 주소나 찾아볼 수 있습니다. 로그인도 허락도 필요 없고, 누가 봤는지 나는 알 수 없습니다. 내 주소로 해 보세요.",label:"내 지갑 주소",placeholder:"내 지갑 주소, 0x…",go:"찾아보기",told:"누르면 공개 서버(Alchemy, 답이 없으면 다른 곳)가 이 주소와 내 IP 주소를 받습니다. 다른 사이트도 마찬가지입니다. 이 페이지는 아무것도 저장하지 않습니다.",odd:{words:"지갑의 비밀 단어처럼 보입니다. 어떤 웹사이트에도 붙여 넣지 마세요. 아무 데도 보내지 않았고, 칸은 비웠습니다.",key:"지갑의 비밀 열쇠나 거래 번호와 길이가 같습니다. 열쇠는 어떤 웹사이트에도 붙여 넣지 마세요. 아무 데도 보내지 않았고, 칸은 비웠습니다. 주소는 더 짧습니다. 0x 뒤에 40자입니다.",nothing:"주소를 먼저 붙여 넣어 주세요. 0x 뒤에 40자입니다.",length:e=>`주소는 0x 뒤에 40자입니다. 지금은 ${e}자입니다.`,name:"이 페이지는 이름으로 찾지 못합니다. 주소를 그대로 붙여 넣어 주세요. 0x 뒤에 40자입니다.",anomapay:"AnomaPay 주소입니다. 공개 기록 어디에도 적히지 않으므로 찾을 것이 없습니다.",else:"BNB Chain 주소가 아닙니다. 주소는 0x 뒤에 40자입니다."},example:{title:"예시입니다",text:e=>`지어낸 거래입니다. ${e} 그 거래가 여기에 나옵니다.`,link:"채팅창에서 페페를 10달러어치 사면"},own:{title:"방금 하신 연습 거래",text:"위 채팅창에서 하신 거래입니다. 진짜 돈이었다면 남이 이렇게 찾아냅니다."},found:{facts:(e,t,o)=>[e&&`${e}부터 쓰였습니다.`,t?`직접 남긴 기록은 ${t.toLocaleString("en-US")}건입니다.`:!o&&"여기서 나간 돈은 없습니다."].filter(Boolean).join(" "),reading:"지난 거래를 읽고 있습니다…",present:"지난 거래는 지금 읽을 수 없습니다. 그래서 오늘 가진 것만 나옵니다.",program:"프로그램(스마트 컨트랙트)의 주소입니다. 그래서 지금 가진 것만 나옵니다.",source:e=>`방금 BNB Chain에서 읽었습니다. ${e}`,link:"BscScan에서 전부 보기"},never:{title:"아직 아무것도 없습니다",text:e=>`${e} 주소는 BNB Chain에서 아무것도 보낸 적이 없고, AnomaPay에 있는 코인도 들어 있지 않습니다. 아래는 다시 예시입니다.`},silent:{title:"지금은 답이 없습니다",text:e=>`공개 서버가 지금 답하지 않습니다. 그래도 이 주소는 누구나 볼 수 있습니다(${e}). 아래는 다시 예시입니다.`,link:"BscScan에서 보기"},pot:{link:"넣을 주소가 없으면 AnomaPay의 주소를 찾아보세요",title:"AnomaPay의 주소",text:(e,t)=>`BNB Chain에서 AnomaPay를 쓰는 모든 사람의 돈이 ${e} 주소에 있습니다. 방금 읽은 내용입니다. ${t}`,flow:{name:"들어오고 나간 돈",text:"한 건 한 건 전부"},whose:["지금 누구 돈이 얼마인지","어느 거래를 누가 했는지"],openNote:"방금 하신 것처럼 누구나 찾아볼 수 있습니다.",note:"내가 넣은 돈도 여기에 다른 돈과 함께 있습니다. 그중 어느 만큼이 누구 것인지는 공개 기록에 적혀 있지 않습니다."},anyone:"누구나 여기서 찾아내는 것",nowhere:"여기에 적혀 있지 않은 것",ordinary:"보통 거래 봇을 썼다면",here:"AnomaEASY를 썼다면",in:"들어온 돈",trades:"거래",did:"거래와 송금",holds:"지금 가진 것",result:"손익",worth:"모두 합쳐",into:e=>e?`AnomaPay에 ${e} 넣음`:"AnomaPay에 넣음",gone:e=>`${e} 보냄`,atLeast:e=>`${e} 이상`,more:e=>`외 ${e}가지`,andMore:e=>` 외 ${e}가지`,looking:"찾는 중…",none:"찾은 것 없음",noneOf:e=>`최근 기록 ${e}건에는 없음`,glance:"찾아본 곳에는 없음",ordinaryNote:"이 주소를 찾은 사람은 전부를 계속 볼 수 있고, 거래할 때마다 따라 할 수 있습니다.",hereNote:"AnomaPay에 돈이 들어간 것까지는 보입니다. 그다음 거래에는 이 주소가 남지 않습니다.",sameNote:"같은 일을 AnomaPay 안에서 했다면, 돈이 들어간 것까지만 보입니다. 그다음 거래에는 이 주소가 남지 않습니다.",copy:'따라 사는 일은 이미 자동입니다. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode의 공개 안내서</a>대로 하면, 정해 둔 지갑이 사는 것을 그대로 따라 사는 BNB Chain 봇이 만들어집니다.'},hide:{head:"얼마나 잘 숨었는지도<br>봇이 말해 줍니다",sub:"돈을 넣고 1분 뒤에 거래하면 내가 했다는 것을 남이 짐작할 수 있습니다. 그래서 입금할 때마다 한 번, 다른 이용자들의 거래가 충분히 많아질 때까지 기다립니다.",put:"100 USDT를 넣고, 거래는",later:"뒤에",amounts:["10 USDT","전부"],waits:["1분","10분","1시간","6시간","하루","3일","일주일"],wait:"기다리는 시간",amount:"거래하는 금액",ask:"누가 했는지 남이 알 수 있을까요?",meter:"얼마나 잘 숨었나",dots:(e,t)=>e?e===1?"연두색이 나입니다. 다른 하나는 다른 이용자의 입금이나 송금입니다.":`연두색이 나입니다. 나머지는 다른 이용자들의 입금, 송금, 거래입니다.${t>1?` 점 하나가 ${t}건입니다.`:""}`:"그사이 AnomaPay를 쓰는 다른 이용자가 거의 없습니다.",find:"어느 것이 나일까요?",counted:(e,t)=>`방금 BNB Chain에서 센 숫자입니다. 숨은 기록이 최근 24시간에 ${e}개, 최근 7일에 ${t}개 생겼습니다. 입금, 송금, 거래 한 건에 평균 두 개쯤 생깁니다.`,older:(e,t)=>`2026년 12월 22일에 BNB Chain에서 센 숫자입니다. 숨은 기록이 24시간에 ${e}개, 7일에 ${t}개 생겼습니다. 입금, 송금, 거래 한 건에 평균 두 개쯤 생깁니다.`,rule:"봇도 같은 규칙을 씁니다. 사람 수가 아니라 기록 수를 센 어림짐작이라 틀릴 수 있습니다."},steps:{head:"시작부터 첫 거래까지",sub:"가짜 돈이면 다섯 번 눌러 첫 거래를 합니다. 텔레그램이 화면을 열지 묻는 것까지 센 수입니다. 진짜 돈이면 24개 단어를 적어 두고 USDT를 넣는 일이 더 있습니다.",list:[["계좌를 엽니다","한 번 누르면 생깁니다. 이름도 이메일도 묻지 않습니다. 돈을 움직이는 열쇠는 내 폰에서 만들어지고 거기에만 있습니다. 채팅에 온 숫자 4개를 입력하면 봇과 이어집니다."],["USDT를 조금 넣습니다","내 입금 주소로 보냅니다. 도착하면 봇이 알려 주고, 한 번 누르면 비공개 계좌로 옮겨집니다. 처음 한 번은 BNB도 조금 필요합니다."],["채팅에서 주문하고 앱에서 승인합니다","“페페 10달러 사”라고 보냅니다. 드는 돈과 남에게 보일 것이 앱에 나옵니다. 돈은 “승인”을 눌러야 움직입니다."],["남이 보는 것을 확인합니다","1분쯤 뒤 거래가 끝납니다. 스위치를 누르면 내 계좌가 남에게 보이는 모습 그대로 나옵니다."]],alt:["계좌 만들기 버튼이 있는 앱의 첫 화면","QR 코드와 글자로 나온 입금 주소. 그 아래에 복사 버튼","승인 화면. 남에게 보일 것, 수수료, 돈을 움직이는 버튼","검은 유리로 가려진, 남에게 보이는 내 계좌. 그 뒤로 보통 봇이었다면 보였을 주소가 빨갛게 나와 있음"]},who:{head:"봇은 볼 수만 있습니다.<br>돈은 내 폰만 움직입니다.",sub:"봇 서버에는 보기 전용 열쇠가 있습니다. 그래서 잔고를 보고 제때 알려 줄 수 있습니다. 돈을 움직이는 열쇠는 내 폰에서 만들어지고 밖으로 나가지 않습니다.",cols:["가진 것","거래 내용","내가 누구인지","돈을 쓸 수 있나"],sees:"무엇을 보나",rows:[["나","전부 봅니다.","전부","전부","나만 압니다","예, 승인하면"],["봇 서버","잔고와 거래, 내 텔레그램 계정을 봅니다.","제때 알리려고 봅니다","봅니다","내 텔레그램 계정","아니요"],["텔레그램","채팅에 나온 것과 내 계정을 봅니다.","채팅에 나온 만큼만","채팅에 나온 만큼만","내 텔레그램 계정","서버에서는 못 씁니다"],["AnomaPay 서버","거래와 금액, 입금 주소, IP 주소를 봅니다. 이름은 모릅니다.","거래를 더하면 알 수 있습니다","누가 했는지 가리느라 봅니다","이름은 모르고, 입금 주소와 IP 주소는 압니다","아니요"],["앱이 물어보는 공개 서버","IP 주소를 보고, 그중 한 곳은 입금 주소도 봅니다. 어느 거래가 내 것인지는 모릅니다.","입금 주소에 와 있는 돈만","거래만, 누구 것인지는 모름","IP 주소, 그중 한 곳은 입금 주소도","아니요"],["그 밖의 모두","거래만 봅니다. 누가 했는지는 모릅니다.","#","거래만, 누구 것인지는 모름","#","아니요"]],keeps:"<b>봇 서버가 적어 두는 것.</b> 텔레그램 ID, 언어, 시간대입니다. 계좌를 지켜보게 했다면 그 계좌의 주소와 보기 전용 열쇠, 거래, 한도, 알림, 예약 구매도 적어 둡니다. 이름과 메시지는 적지 않고, 이용 통계도 모으지 않습니다. 봇에게 <code>/forget</code>을 보내면 이 모두를 바로 지웁니다.",prove:"말로만 믿지 마세요",proveSub:'코드를 바꿀 때마다 시험이 하나 돕니다. 폰이 하는 그대로 계좌를 열고, 봇 서버에 있는 것을 전부 꺼내 그것으로 돈을 보내 봅니다. 보낼 수 없습니다. 그래도 침입한 사람이 할 수 있는 일은 <a href="#limits">아래</a>에 적었습니다.',proof:{test:"시험 코드",runs:"지금까지의 실행 기록"},cases:{head:"돈을 보낼 수 있는 봇에 생긴 일",list:[["300만 달러",'2024년 9월, <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a> 이용자 11명에게서 빠져나감'],["95만 3천 달러",'2026년 10월, <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> 이용자의 지갑 48개에서 빠져나감']],end:"봇이 내 돈을 보낼 수 있으면, 그 봇을 해킹한 사람도 보낼 수 있습니다. 두 곳 모두 돌려주겠다고 했습니다."}},first:{head:"봇이 먼저 말하고,<br>결정은 내가 합니다",sub:"비공개 계좌는 밖에서 볼 수 없습니다. 그래서 지갑을 지켜보다 알려 주는 앱도 여기서는 소용이 없습니다. 이 봇은 보기 전용 열쇠로 지켜보다가 알려 주고, 대답을 기다립니다.",fall:(e,t)=>`채팅창에서 ${e} ${t}% 떨어뜨려 보기`,chat:"채팅창으로 돌아가기",note:"봇이 실제로 보내는 메시지 세 개를 잠긴 폰에 띄운 모습입니다. 숫자는 예시입니다. 내 코인에 대한 내용은 가려져서 오고, 누르면 보입니다.",now:"지금",yesterday:e=>`어제 ${e}`,shelf:e=>`거래할 수 있는 것 ${e}가지`,shelfSub:"모두 AnomaPay 안에서 USDT로 사고팝니다. 누르면 채팅창에서 바로 해 볼 수 있습니다.",all:e=>`${e}가지 전부 보기`,memes:"밈코인",stocks:"주식 토큰",coins:"코인과 금"},limits:{head:"숨겨 주지 못하는 것",list:[["거래 자체","무엇을 얼마나 언제 바꿨는지는 공개 기록에 남습니다. 빠지는 것은 내 주소뿐입니다."],["들어오고 나가는 돈","입금 주소와 돈을 보내는 주소는 보통 주소입니다. 주소도 금액도 누구나 볼 수 있습니다."],["아직 적은 사람 수","BNB Chain의 AnomaPay는 나온 지 얼마 안 됐습니다. # 적을수록 짐작하기 쉽습니다. 그래서 봇이 대신 세어 줍니다. 여기서 거래하는 사람이 늘수록 모두가 더 잘 숨습니다."],["큰 금액","AnomaPay에 모두 얼마가 들어 있는지는 누구나 볼 수 있습니다. 그 가운데 큰 몫을 거래하면, 아무리 기다려도 눈에 띕니다."],["남들이 거의 갖지 않은 코인","지금은 거래할 수 있는 것의 대부분이 그렇습니다. 그런 코인을 샀다가 팔면, 산 사람과 판 사람이 같다는 것은 누구나 압니다. 그 사람이 누구인지는 모릅니다."],["AnomaPay 서버","나를 가려 주는 일을 하는 곳입니다. 그래서 거래를 금액까지 하나하나 보고, 가진 돈도 더해 볼 수 있습니다. 이름도, 돈을 움직이는 열쇠도 받지 않습니다."],["봇 서버","누가 침입하면 잔고를 읽을 수는 있어도 돈을 보낼 수는 없습니다. 하지만 봇 이름으로 메시지를 보내거나, 채팅에서 앱을 열 때 조작된 앱을 보여 줄 수 있습니다. 그 앱은 돈을 가져갈 수 있습니다. 이 페이지에서 여는 앱은 이 서버에서 오지 않습니다."],["텔레그램","내 주문과 봇의 대답을 볼 수 있습니다. 텔레그램 앱이 이 앱을 열면 내 열쇠도 거기에 보관되니, 폰을 믿는 만큼 텔레그램 앱도 믿는 셈입니다. 앱은 텔레그램 없이도 됩니다. 먼저 말을 거는 봇만 없습니다."]],few:e=>`최근 7일 동안 다른 이용자들의 입금, 송금, 거래는 ${e}건쯤이었습니다.`,fewThen:e=>`2026년 12월 22일까지 7일 동안 다른 이용자들의 입금, 송금, 거래는 ${e}건쯤이었습니다.`},ask:{head:"자주 묻는 것",bot:"채팅에서 봇에게 물어보기",say:"질문",else:"다른 질문은 GitHub에 남겨 주세요",list:[["AnomaPay에도 앱이 있는데, 이 봇은 무엇이 다른가요?",'거래한 사람을 가리는 것은 AnomaPay 앱에서도 됩니다. 이 봇은 정말로 가려졌는지까지 말해 줍니다. 승인하기 전에, 누가 했는지 남이 얼마나 쉽게 알 수 있는지와 어떻게 하면 더 잘 숨는지 알려 줍니다. 가격과 비공개 계좌의 잔고를 지켜보다가 먼저 말을 겁니다. 주문은 채팅 한 줄이면 됩니다. Anoma는 직접 만든 텔레그램 봇을 <a href="https://anoma.net/blog/anomapay-v1-is-live" rel="noopener" target="_blank">텔레그램 연락처와 돈을 주고받고 자산을 관리하는 봇</a>으로 소개합니다.'],["봇 서버가 왜 내 잔고를 보나요?","먼저 알려 주려면 볼 수밖에 없습니다. 봇 서버는 보기 전용 열쇠만 받고, 돈을 움직이는 열쇠는 받지 않습니다. 그것도 싫으면 브라우저에서 앱만 쓰세요. 거래하기 전의 경고는 폰이 스스로 계산하고, 텔레그램도 봇 서버도 아무것도 모릅니다. 봇을 직접 돌릴 수도 있습니다. 봇에게 /forget을 보내면 나에 대해 아는 것을 모두 지웁니다."],["AnomaPay가 무엇인가요?",'Anoma가 만든, <a href="https://anomapay.app/" rel="noopener" target="_blank">거래한 사람을 가려 주는 결제 시스템</a>입니다. 보통 주소에서 돈을 넣습니다. 그 안에서 한 일은 공개 기록에 남지만, 누가 했는지는 적히지 않습니다.'],["Anoma나 Binance가 만든 것인가요?","아닙니다. AnomaEASY는 비공식 오픈소스 프로젝트입니다. AnomaPay의 공개 서버와 Anoma의 오픈소스 도구를 씁니다."],["비용은 얼마인가요?","봇은 아무것도 받지 않습니다. 거래를 처리하는 수수료를 AnomaPay가 받습니다. 진짜 돈으로 거래해 봤을 때 0.03 USDT쯤이었습니다. 가격이 시장보다 조금 나쁠 수도 있습니다. 둘 다 승인하기 전에 앱에 나옵니다."],["거래는 얼마나 걸리나요?",'1분쯤 걸립니다. 진짜 돈으로 입금하고 거래했을 때 체인에 올라가기까지 그만큼 걸렸습니다. Anoma는 <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">보통 13초</a>라고 소개합니다. 누가 했는지 가리는 데 드는 시간입니다. 그래서 남보다 먼저 사는 용도로는 맞지 않습니다. 앱을 닫아도 되고, 끝나면 봇이 알려 줍니다.'],["주식 토큰은 진짜 주식인가요?",'주식 그 자체는 아니고, 갖게 되는 것은 토큰입니다. <a href="https://anoma.net/blog/introducing-tokenized-stocks-on-anomapay" rel="noopener" target="_blank">Anoma의 설명</a>으로는 토큰마다 진짜 주식 한 주를 수탁 기관이 보관합니다.'],["폰을 잃어버리면요?","24개 단어가 있으면 새 폰에서 전부 되찾습니다. 단어가 없으면 봇도, 만든 사람도 되찾아 줄 수 없습니다."],["봇이 사라지면요?","돈은 봇이 아니라 AnomaPay 안에 있습니다. 24개 단어가 있으면 봇 없이도 아무 브라우저에서나 같은 계좌를 엽니다. 단어가 없으면 돈을 꺼낼 수 없습니다. 폰에 있는 열쇠는 봇의 주소에서 연 화면만 꺼낼 수 있기 때문입니다. 그래서 앱은 단어를 적어 둔 다음에야 입금 주소를 보여 줍니다."],["텔레그램이 이런 봇을 허용하나요?",'보통 봇이라면 허용합니다. <a href="https://core.telegram.org/bots/blockchain-guidelines" rel="noopener" target="_blank">텔레그램 규칙</a>은 텔레그램 안에서 열리는 화면(미니앱)에서만 코인을 TON 체인으로 제한합니다. 그런 화면이 없는 봇은 여기에 걸리지 않습니다. 그래서 이 봇의 버튼은 폰의 브라우저를 엽니다.'],["AnomaPay가 멈추면요?",'다시 돌 때까지는 이 앱에서도 다른 앱에서도 거래하거나 돈을 뺄 수 없습니다. 2026년 11월에는 고장을 고치는 동안 돈을 지키려고 <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">한동안 계좌를 멈춘 일</a>이 있었습니다. 기다릴 수 있는 돈만 넣으세요.'],["어디서 쓸 수 있나요?","AnomaPay가 서비스하는 곳에서 됩니다. 예를 들어 미국에서는 안 됩니다. 연습은 어디서나 됩니다."],["큰돈을 넣어도 되나요?","아니요. 새로 만든 것이고 보안 감사를 받지 않았습니다. 진짜 돈으로는 지금까지 앱에서 한 번 입금하고 한 번 거래해 봤고, 둘 다 아주 적은 돈이었습니다. 판매와 송금은 AnomaPay를 흉내 낸 서버로만 해 봤습니다. 그러니 아주 적은 돈으로 시작하세요."]]},end:{head:"볼 테면 보라고 하세요.",sub:"거래는 누구에게나 보입니다. 누군지는 안 보입니다.",unofficial:"비공식 오픈소스입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 봇이 받는 수수료는 없고, AnomaPay 수수료는 따로 있습니다. 만 18세 이상이 개인 용도로만 쓸 수 있습니다.",entry:"BNB Chain Privacy Hackathon, AnomaPay 트랙 출품작입니다.",licence:"MIT 라이선스",others:"오픈소스 라이선스"}},pe={en:Dd,ko:Ud},Ht=(e,t)=>{const o=it(e.symbol,t);return mt(e.symbol)?`${o.name} (${o.short})`:`${e.symbol===ae?Ge(e.amount):Je(e.amount)} ${Pe(o)}`},ro=(e,t)=>{const o=n=>n.length>18?n:n.replaceAll(" "," ");return e.slice(0,3).map(n=>o(Ht(n,t))).join(" + ")+(e.length>3?pe[t].look.andMore(e.length-3):"")},Ha=(e,t)=>{const o=e.split(" ");return`${[...o.slice(0,-1),""].join(" ")}<span class="whole">${o.at(-1)}${Le(t,15)}</span>`},qa=e=>`<span class="whole">${Zt(e)}</span>`,Cn=(e,t)=>`<a href="${wi(e)}" rel="noopener noreferrer" target="_blank">${Ha(t,"out")}</a>`;function Qt(e){const t=pe[e].look,o=`0.0621 ${Pe(it("TSLAB",e))}`;return{title:t.example.title,text:t.example.text(`<button type="button" class="linky" id="tryit">${Ha(t.example.link,"up")}</button>`),heads:[t.ordinary,t.here],rows:[{label:t.holds,lines:[co.got,o,"72 USDT"].map(n=>({text:n}))},{label:t.result,lines:[{text:"+4.2%"}],sum:!0},{label:t.in,lines:[{text:"100 USDT"}],left:t.into("100 USDT")},{label:t.trades,lines:[{at:"18:42",text:`${co.paid} → ${co.got}`},{at:"09:15",text:`25 USDT → ${o}`}]}],notes:[`<p>${t.ordinaryNote}</p><p class="small">${t.copy}</p>`,`<p>${t.hereNote}</p>`]}}const Nt=4;function jd(e,t){const o=pe[e].look,n=t.trades.length>Nt?[{text:o.more(t.trades.length-Nt)}]:[];return{...Qt(e),title:o.own.title,text:o.own.text,rows:[{label:o.holds,lines:t.holds.filter(s=>s.amount>0).map(s=>({text:Ht(s,e)}))},{label:o.result,lines:[{text:t.change}],sum:!0},{label:o.in,lines:[{text:`${Ge(t.came)} USDT`}],left:o.into(`${Ge(t.came)} USDT`)},{label:o.trades,lines:[...t.trades.slice(0,Nt).map(s=>({at:s.at,text:`${Ht(s.paid,e)} → ${Ht(s.got,e)}`})),...n]}]}}const Wd=()=>Intl.DateTimeFormat().resolvedOptions().timeZone,Fd=(e,t)=>Date.now()-e<300*864e5?pn(e,Wd(),t):Jt(t,{year:"numeric",month:"short",day:"numeric"}).format(e);function _a(e,t,o,n){const s=d=>(d.symbol===ae&&Object.keys(t).length?1:t[d.symbol]??0)*d.amount,a=[...e.holds].sort((d,c)=>s(c)-s(d)),r=a.reduce((d,c)=>d+s(c),0),i=a.slice(0,Nt).map(d=>({text:Ht(d,n)}));return a.length>Nt&&i.push({text:o.more(a.length-Nt)}),[{label:o.holds,lines:i.length?i:[{text:o.none}]},...r>=.01?[{label:o.worth,lines:[{text:o.atLeast(gt.dollars(r))}],sum:!0}]:[]]}function fs(e,t,o,n,s=!1){const a=pe[e].look,{past:r,sent:i}=o;if(i===0&&!o.holds.length)return za(e,a.never.title,a.never.text(qa(t)));const d=r?.since===void 0?void 0:Jt(e,{year:"numeric",month:"long"}).format(r.since),c=r?a.found.facts(d,i,r.did.length>0):s?a.found.reading:i===void 0?a.found.program:a.found.present,u=(y,L,x)=>y?y.length?y.map(G=>({at:Fd(G.at,e),text:L(G)})):[{text:x}]:[{text:a.looking}];return{title:Zt(t),text:`<span class="facts">${c}</span>${a.found.source(Cn(t,a.found.link))}`,heads:[a.anyone,a.here],rows:[..._a(o,n,a,e),...r||s?[{label:a.in,lines:u(r?.came,y=>ro(y.got,e),r?.glance?a.glance:a.none),left:a.into()},{label:a.did,lines:u(r?.did,y=>y.got.length?`${ro(y.paid,e)} → ${ro(y.got,e)}`:a.gone(ro(y.paid,e)),r?.didOf?a.noneOf(r.didOf):a.none)}]:[]],notes:[`<p>${a.ordinaryNote}</p><p class="small">${a.copy}</p>`,`<p>${a.sameNote}</p>`]}}function Rd(e,t,o,n){const s=pe[e].look;return{title:s.pot.title,text:s.pot.text(qa(t),Cn(t,s.found.link)),heads:[s.anyone,s.nowhere],rows:[..._a(o,n,s,e).filter(a=>!a.sum),{label:s.pot.flow.name,lines:[{text:s.pot.flow.text}]}],instead:s.pot.whose,notes:[`<p>${s.pot.openNote}</p>`,`<p>${s.pot.note}</p>`]}}const za=(e,t,o)=>({...Qt(e),title:t,text:o}),Yd=(e,t)=>za(e,pe[e].look.silent.title,pe[e].look.silent.text(Cn(t,pe[e].look.silent.link)));function Ka(e,t){const o=r=>Io(pe[e].paper.hidden,r),n=({lines:r,sum:i})=>r.map(d=>`<span class="open${i?" sum":""}">${d.at?`<small>${Z(d.at)}</small> `:""}${Z(d.text)}</span>`).join(""),s=r=>o(Math.min(15,Math.max(4,...r.map(i=>Math.round((i.text.length+(i.at?.length??0)*.8)*.56))))),a=(r,i,d,c)=>`<div class="answer ${r}"><h3>${i}</h3><div class="paper${r==="naked"?" naked":""}">${d.join("")}</div><div class="notes-of">${c}</div></div>`;return De(a("naked",t.heads[0],t.rows.map(r=>Ut(r.label,n(r))),t.notes[0])+a("hidden",t.heads[1],t.instead?.map(r=>Ut(r,o(8)))??t.rows.map(r=>Ut(r.label,r.left?`<span>${Z(r.left)}</span>`:s(r.lines))),t.notes[1]))}const Ga=e=>De(`<h3>${e.title}</h3><p>${e.text}</p>`),Hd=e=>{const t=pe[e].look,o=Qt(e);return`
<section class="look night" id="seen">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <form class="find" id="find" role="search" autocomplete="off">
      <label class="field">${Le("search",26)}<input id="address" type="search" maxlength="600" enterkeyhint="search" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${t.placeholder}" aria-label="${t.label}" aria-describedby="oops told"></label>
      <button class="pill" id="go">${t.go}</button>
    </form>
    <p class="oops" id="oops" aria-live="assertive" aria-atomic="true"></p>
    <div class="under small"><p id="told">${t.told}</p><button type="button" class="linky" id="pot">${t.pot.link}</button></div>
    <div class="whose" id="whose">${Ga(o)}</div>
    <div class="answers" id="answers">${Ka(e,o)}</div>
  </div>
</section>`},tt=Ls(Cs),yt=(e,t)=>it(e,t,tt.tokens.find(o=>o.symbol===e)),Va=(e,t)=>`<div class="seg eyes" id="${t}" role="group" aria-label="${pe[e].eyes.view}" data-at="0">${[pe[e].eyes.mine,pe[e].eyes.others].map((o,n)=>`<button type="button" data-at="${n}" aria-pressed="${n===0}">${o}</button>`).join("")}</div>`,Qa=(e,t)=>{const o=pe[e].hero,n=`<a class="pill${t.on?" soft":""}" href="./app/">${o.app}</a>`;return`${t.on?`<a class="pill" href="${Z(t.link)}">${o.telegram}</a>`:""}${n}<a class="pill soft film" href="${po}AnomaEASY.mp4">${Le("play",18)}${o.film}<small>${o.length}</small></a>`},po="./film/",qd=e=>{const t=pe[e].film,o=n=>`<track kind="captions" srclang="${n}" label="${t.subtitles[n]}" src="${po}${n}.vtt"${n===e?" default":""}>`;return`<button type="button" class="round" aria-label="${t.close}">${Le("x",22)}</button><video controls playsinline poster="${po}poster.webp" src="${po}AnomaEASY.mp4">${o("en")}${o("ko")}</video>`},Xa={time:"18:42:07",...co},Ln=(e,t)=>{const o=pe[e].paper,n=[[o.time,`${Z(t.time)} <small>${Z(t.note)}</small>`],[o.paid,Z(t.paid)],[o.got,Z(t.got)]],s=(a,r,i)=>({same:Er(a,o.anyone,n),whose:o.trader,name:r,who:i});return De(Cr([s(o.cap,o.here,Io(o.hidden)),s(o.asOrdinary,o.ordinary,`<span class="open">${Zt(oi)}</span>`)]))},wn=e=>Ln(e,{...Xa,note:pe[e].hero.example}),_d=(e,t)=>{const o=pe[e];return`
<header class="bar-top" id="bar">
  <a class="name" href="#page">${Tn(32)}<b>AnomaEASY</b></a>
  <nav id="links" popover>${["seen","hidden","limits"].map(n=>`<a href="#${n}">${o.nav[n]}</a>`).join("")}<a href="${ht}">${o.source}</a></nav>
  <button type="button" class="pill soft later" id="back">${o.hero.bar.back}${Le("up",17)}</button>
  <a class="pill later" href="${t.on?Z(t.link):"./app/"}"><span>${t.on?o.hero.bar.telegram:o.hero.bar.app}</span></a>
  <button type="button" class="lang" id="lang" lang="${e==="ko"?"en":"ko"}">${o.otherLang}</button>
  <button type="button" class="round" id="menu" popovertarget="links" aria-label="${o.menu}">${Le("menu",24)}</button>
</header>`},Za=["meme","stock","coin"],zd=(e,t)=>{const o=pe[e],[n,s,a]=o.hero.two,r=yt("PEPE",e).emoji;return`
<div class="hero">
  <div class="sides">
  <div class="out">
    <div class="say-it">
      ${Or(`${o.hero.one}<br>${n}<span class="mine secret">${s}</span>${a}`)}
      <div class="sametrade">${wn(e)}<p class="told"><b>${o.hero.out}</b></p></div>
      <p class="lead">${o.hero.sub(...Za.map(i=>Ot(tt,i,e).length))}</p>
      <div class="begin"><div class="ways">${Qa(e,t)}</div>${t.on?"":`<p class="small sub note">${o.hero.soon}</p>`}</div>
    </div>
    <div class="slot">
      <p class="told"><b id="outcap">${o.hero.out}</b><small class="small sub" id="outnote"></small></p>
      <div class="slips" id="slips">${wn(e)}</div>
    </div>
  </div>
  <div class="in" id="in">
    <div class="wall" aria-hidden="true">${bo(r)}</div>
    <div class="coins" aria-hidden="true">${["TSLAB","WBNB"].map(i=>bo(yt(i,e).emoji)).join("")}</div>
    <div class="in-top"><p class="own" id="own">${o.hero.own}</p>${Va(e,"eyes")}</div>
    <section class="chat" id="try" aria-label="${o.chat.label}">
      <div class="chat-top">${Tn(38)}<span><b>AnomaEASY</b><small id="prices">${o.chat.prices.none}</small></span><button type="button" class="round" id="again" aria-label="${o.chat.again}" title="${o.chat.again}">${Le("again",20)}</button></div>
      <div class="log" id="log" role="log" aria-live="off"><noscript><p class="m bot">The bot in this window needs JavaScript. Everything else on this page can be read without it.</p><p class="m bot" lang="ko">이 채팅창은 자바스크립트를 켜야 움직입니다.</p></noscript></div>
      <p class="guide" id="guide" aria-live="off"></p>
      <div class="chips" id="chips"></div>
      <form id="ask" autocomplete="off"><input id="line" type="text" maxlength="200" enterkeyhint="send" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${o.chat.placeholder}" aria-label="${o.chat.placeholder}"><button aria-label="${o.chat.send}">${Le("up",20)}</button></form>
    </section>
    ${t.on?`<p class="small real">${o.hero.real}</p>`:""}
  </div>
  </div>
</div>
<ul class="key">${[["mine","who"],["naked","seen"],["glass","hidden"]].map(([i,d])=>`<li><a class="${i}" href="#${d}">${o.key[i]}${Le("down",18)}</a></li>`).join("")}</ul>`},Uo=[{minutes:1,others:0},{minutes:10,others:0},{minutes:60,others:0},{minutes:360,others:5},{minutes:1440,others:18},{minutes:4320,others:159},{minutes:10080,others:280}],Ja=100,er=[10,Ja-Do],Po={total:11659,day:18,week:280},Kd=e=>[...Uo.map(({minutes:t,others:o})=>({at:e-t*6e4,total:Po.total-o})).reverse(),{at:e,total:Po.total}],Gd=({minutes:e,others:t},o)=>{if(!o)return t;const n=o.at(-1).at;return da(o,n-e*6e4,n,[])},Vd=[["0","#63dcff"],[".24","#c4fc50"],[".42","#ff7f6a"],[".56","#2b2b2f"],[".76","#8c7bff"],["1","#59c8ff"]].map(([e,t])=>`<stop offset="${e}" stop-color="${t}"/>`).join("");function Qd(e,t){const o=Math.ceil(e/t)+1,n=Math.min(19,92/Math.sqrt(o)),s=Math.floor(o*.42),a=d=>{const c=n*Math.sqrt(d+.5)-(o===1?n*.7:0),u=d*2.399963;return`style="transform:translate(${(c*Math.cos(u)).toFixed(1)}px,${(c*Math.sin(u)).toFixed(1)}px)" r="${(n*.6).toFixed(2)}"`},r=[...Array.from({length:o-1},(d,c)=>`<circle ${a(c<s?c:c+1)}/>`),`<circle class="you" ${a(s)}/>`],i=[36,67,98].map(d=>`<circle r="${d}"/>`).join("");return`<svg viewBox="-100 -100 200 200" aria-hidden="true"><linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">${Vd}</linearGradient><g class="rings">${i}</g><g class="all" stroke="url(#rim)" stroke-width="${(n*.075).toFixed(2)}">${r.join("")}</g></svg>`}function Dn(e,t,o,n){const s=pe[e].hide,a=n?Mn(n):Po,r=Uo[t],i=Gd(r,n),d={kind:"in",at:0,got:{symbol:ae,amount:Ja}},c={kind:"trade",at:r.minutes*6e4,paid:{symbol:ae,amount:er[o]}},u={about:"trade",unsure:[],...ha([d,c],c,()=>i)},y=Eo[e].eye,L=H=>H.toLocaleString("en-US"),x=Nn(i??0),G=Math.max(1,Math.ceil(x/900)),J=s.dots(x,G);return{level:u.level,say:De(`<p class="level" data-level="${u.level}">${y.level[u.level]}</p><p>${y.why(u)}</p>`),dots:De(J),crowd:Qd(x,G),counted:De((n?s.counted:s.older)(L(a.day),L(a.week))),waited:De(s.waits[t])}}const gn=(e,t="div")=>[...new Set(e)].map(o=>`<${t}>${o}</${t}>`).join("");function tr(e,t){const o=Uo.flatMap((n,s)=>er.map((a,r)=>Dn(e,s,r,t)));return{verdict:gn(o.map(n=>n.say)),dots:gn(o.map(n=>n.dots))}}const ys=(e,t,o)=>`<div class="place"><div id="${e}">${t}</div><div class="room" id="${e}-room" aria-hidden="true">${o}</div></div>`,Mo=4,Xd=e=>{const t=pe[e].hide,o=Dn(e,Mo,0),n=tr(e);return`
<section class="hide" id="hidden">
  <div class="wrap split">
    <div class="ask-it">
      <h2>${t.head}</h2>
      <p class="lead">${t.sub}</p>
      <div class="panel">
        <label for="wait" class="place"><span>${t.put} <b id="waited">${o.waited}</b> ${t.later}</span><span class="room" aria-hidden="true">${gn(t.waits.map(s=>`${t.put} <b>${s}</b> ${t.later}`),"span")}</span></label>
        <input type="range" id="wait" min="0" max="${Uo.length-1}" step="1" value="${Mo}" aria-label="${t.wait}" aria-valuetext="${o.waited}">
        <div class="ends small sub" aria-hidden="true"><span>${t.waits[0]}</span><span>${t.waits.at(-1)}</span></div>
        <div class="line-of"><span class="sub" aria-hidden="true">${t.amount}</span><div class="seg" id="size" role="group" aria-label="${t.amount}" data-at="0">${t.amounts.map((s,a)=>`<button type="button" data-at="${a}" aria-pressed="${a===0}">${s}</button>`).join("")}</div></div>
        <div class="verdict"><p class="sub">${t.ask}</p>${ys("verdict",o.say,n.verdict)}<div class="how-well" aria-hidden="true"><small class="sub">${t.meter}</small><div class="meter" id="meter" data-level="${o.level}"><i></i><i></i><i></i></div></div></div>
      </div>
      <p class="small sub">${t.rule}</p>
    </div>
    <div class="crowd-side">
      ${Va(e,"crowdeyes")}
      <div class="crowd-dots" id="crowd">${o.crowd}</div>
      <div class="place tells"><p class="which">${t.find}</p><div class="sub">${ys("dots",o.dots,n.dots)}</div></div>
      <p class="small sub num" id="counted">${o.counted}</p>
    </div>
  </div>
</section>`},Zd=["open","deposit","approve","others"],ws={width:340,height:362},Jd=e=>{const t=pe[e].steps,o=(n,s)=>`<picture><source srcset="./shots/${e}-${n}-dark.webp" media="(prefers-color-scheme: dark)"><img src="./shots/${e}-${n}.webp" width="${ws.width}" height="${ws.height}" loading="lazy" decoding="async" alt="${Z(s)}"></picture>`;return`
<section class="steps" id="how">
  <div class="wrap"><div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div></div>
  <ol class="pieces wrap">${t.list.map(([n,s],a)=>`<li><div><h3><i aria-hidden="true">${a+1}</i>${n}</h3><p>${s}</p></div>${o(Zd[a],t.alt[a])}</li>`).join("")}</ol>
</section>`},el=e=>{const t=pe[e].who,o=Io(pe[e].paper.hidden,7),n=r=>r==="#"?o:r,s=(r,i)=>`<a href="${ht}/${r}" rel="noopener" target="_blank">${i}${Le("out",15)}</a>`,a=`<div class="cards">
      <div class="proof"><h3>${t.prove}</h3><p>${t.proveSub}</p><p>${s("blob/HEAD/scripts/prove-server.ts",t.proof.test)}${s("actions/workflows/checks.yml",t.proof.runs)}</p></div>
      <div class="cases"><h3>${t.cases.head}</h3><dl>${t.cases.list.map(([r,i])=>`<div><dt>${r}</dt><dd>${i}</dd></div>`).join("")}</dl><p>${t.cases.end}</p></div>
    </div>`;return`
<section class="who" id="who">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    ${a}
    <table><thead><tr><td><small>${t.sees}</small></td>${t.cols.map(r=>`<th scope="col">${r}</th>`).join("")}</tr></thead>
    <tbody>${t.rows.map(([r,i,...d],c)=>`<tr><th scope="row">${r}<small>${i}</small><small class="spend">${t.cols[3]}: <b>${d[3]}</b></small></th>${d.map((u,y)=>`<td>${c===0&&y===3?`<b class="mine">${u}</b>`:n(u)}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <p class="keeps">${t.keeps}</p>
  </div>
</section>`},or={symbol:"PEPE",pct:ya.stopLossPct+2},nr=(e,t)=>{const o=pe[e].first;return De(t?o.fall(Z(Pe(yt(t.symbol,e))),t.pct):o.chat)+Le("up",18)},tl=e=>{const t=pe[e].first,o=Eo[e],n=[[t.now,o.stop(yt("PEPE",e),-11.4,10,8.86,10)],[t.yesterday("14:26"),o.alertHit(yt("TSLAB",e),440,440.6,4.6)],[t.yesterday("09:14"),o.planDue(yt("WBNB",e),5,o.when({every:"day",hour:9,minute:0}),871.2)]],s=a=>a.split(/\n\n+/).slice(0,2).join(`
`);return`<div class="phone"><div>
      <p class="clock" aria-hidden="true">${Le("lock",20)}<time>03:12</time></p>
      <ul class="notes">${n.map(([a,r])=>`<li><span class="who-says">${Tn(20)}AnomaEASY<time>${a}</time></span><p>${Ra(s(r),pe[e].paper)}</p></li>`).join("")}</ul>
    </div></div>`},ol=e=>{const t=pe[e].first,o=r=>`<div>${r.map(i=>`<button type="button" data-coin="${Z(i.symbol)}">${bo(i.emoji)}<span>${Z(Pe(i))}</span></button>`).join("")}</div>`,n={meme:t.memes,stock:t.stocks,coin:t.coins},s=Za.map(r=>({title:n[r],coins:Ot(tt,r,e)})),a=s.reduce((r,i)=>r+i.coins.length,0);return`
<section class="first">
  <div class="wrap split">
    <div class="says"><h2>${t.head}</h2><p class="lead">${t.sub}</p><button type="button" class="pill" id="fall">${nr(e,or)}</button><p class="small">${t.note}</p></div>
    ${tl(e)}
  </div>
  <div class="wrap shelf">
    <div class="two"><h3>${t.shelf(a)}</h3><p>${t.shelfSub}</p></div>
    <div class="row few">${o(Ca.map(r=>yt(r,e)))}</div>
    <details><summary>${t.all(a)}${Le("dn",20)}</summary>${s.map(r=>`<div class="row"><h4>${r.title}</h4>${o(r.coins)}</div>`).join("")}</details>
  </div>
</section>`},sr=(e,t)=>{const o=pe[e].limits;return De((t?o.few:o.fewThen)(Nn((t?Mn(t):Po).week).toLocaleString("en-US")))},nl=e=>{const t=pe[e].limits;return`
<section class="limits" id="limits">
  <div class="wrap">
    <h2>${t.head}</h2>
    <dl>${t.list.map(([o,n])=>`<div><dt>${o}</dt><dd>${n.replace("#",`<span id="few">${sr(e)}</span>`)}</dd></div>`).join("")}</dl>
  </div>
</section>`},sl=e=>{const t=pe[e].ask;return`
<section class="questions">
  <div class="wrap split">
    <div><h2>${t.head}</h2>${bo("?")}</div>
    <div>${t.list.map(([o,n],s)=>`<details${s?"":" open"}><summary>${o}${Le("plus",22)}</summary><p>${n}</p></details>`).join("")}<button type="button" class="else" id="askbot">${t.bot}${Le("up",20)}</button><a class="else" href="${ht}/issues" rel="noopener" target="_blank">${t.else}${Le("out",20)}</a></div>
  </div>
</section>`},al=(e,t)=>{const o=pe[e];return`
<footer class="end night">
  <div class="wrap">
    <h2>${o.end.head}</h2>
    <div class="last"><div><p class="lead">${o.end.sub}</p><div class="ways">${Qa(e,t)}</div></div>${Ln(e,{...Xa,note:""})}</div>
    <div class="fine small"><p>${o.end.unofficial} ${o.end.entry}</p><p><a href="${ht}">${o.source}</a><a href="${ht}/blob/HEAD/LICENSE">${o.end.licence}</a><a href="./licences.txt">${o.end.others}</a></p></div>
  </div>
</footer>`},rl=(e,t)=>De(`<a class="strip gone" id="have" href="./app/"><span>${pe[e].wallet.have}</span><b>${pe[e].wallet.open}${Le("chev",16)}</b></a>`+_d(e,t)+`<main>${zd(e,t)}${Hd(e)}${Jd(e)}${Xd(e)}${ol(e)}${el(e)}${nl(e)}${sl(e)}</main>`+al(e,t)),mo=new Md(tt),Fe=1,Zo=e=>`<span class="t">${De(Z(e))}</span>`,jo=matchMedia("(prefers-reduced-motion: reduce)");class il{made=new Id;last=new Map;example=new Set;pushed=new Map;reached=!1;get kind(){return this.example.size?"made":this.reached||this.last.size?"live":"none"}async warm(){const t=await mo.prices(tt.tokens.map(o=>o.symbol)).catch(()=>({}));this.reached=Object.keys(t).length>0}coinAt=t=>mo.coinAt(t);push(t,o){this.pushed.set(t,(this.pushed.get(t)??1)*o)}get told(){return Object.fromEntries([...this.last].map(([t,o])=>[t,o*(this.pushed.get(t)??1)]))}async prices(t){const o={},n=await Promise.race([mo.prices(t).catch(()=>o),At(4e3).then(()=>o)]),s=await this.made.prices(t);for(const r of t)n[r]!==void 0&&!this.example.has(r)?this.last.set(r,n[r]):!this.last.has(r)&&s[r]!==void 0&&(this.example.add(r),this.last.set(r,s[r]));const{told:a}=this;return Object.fromEntries(t.flatMap(r=>a[r]===void 0?[]:[[r,a[r]]]))}}const cl=new Set(["week","approve","need","sell","read","others"]);class dl{constructor(t,o,n,s,a){this.at=t,this.changed=s;const r=a?.used?a:void 0;a&&(a.over=r?"handed":"gone"),this.store=r?.store??new Hi,this.prices=r?.prices??new il,this.pushed=r?.pushed??!1,this.used=r!==void 0,this.looked=r?.looked??!1,this.wished=r?.wished??!1,r&&(this.line=r.line),this.engine=new Sd({store:this.store,sealer:{seal:i=>i},chain:tt,prices:this.prices,mode:"practice",crowd:n}),this.engine.see(Fe,o,Intl.DateTimeFormat().resolvedOptions().timeZone),this.engine.setLang(Fe,o);for(const i of[t.log,t.guide,t.chips])i.replaceChildren();r&&this.use()}store;prices;engine;line=Promise.resolve();waiting=0;pushed;over;last=0;typed=[];used;warned=!1;looked;early=!1;wished;next;enough;get lang(){return this.store.user(Fe).lang??"en"}get book(){return this.store.user(Fe).practice}get rates(){return this.prices.told}async start(){this.prices.warm().then(()=>this.steady(()=>this.tell())),this.own("/start"),await this.inTurn(()=>this.answer(async()=>[...await this.engine.onStart(Fe,"practice"),...await this.anew()],!1))}async anew(){const t=[];for(const o of this.open())await this.engine.onButton(Fe,`no:${o.id}`),t.push(...await this.engine.onButton(Fe,Yt(this.store.user(Fe),o)));return t}stop(){this.over="gone"}async say(t){const o=t.trim();if(!o)return;const n=this.own(o);await this.inTurn(()=>this.answer(async()=>{const s=await this.engine.onText(Fe,o,this.typed.push(n)-1);for(const{wipe:a,wipeAlso:r=[]}of s)if(a)for(const i of[n,...r.map(d=>this.typed[d])])i?.remove();return s}))}async pick(t){this.own(Pe(it(t,this.lang))),await this.inTurn(()=>this.answer(async()=>(await this.engine.onButton(Fe,`buy:c:${t}`)).map(o=>({...o,edit:!1}))))}get falls(){if(!(this.pushed||this.store.user(Fe).rules.stopLossPct===null))return this.canFall()??or}async drop(){const t=this.canFall();if(t)return this.push(t);if(!this.falls)return;const o=this.wished&&this.waiting>0;if(this.wished=!0,!o&&!this.open().length)return this.say(pe[this.lang].chat.first[0]);this.steady(()=>this.suggest(!1))}others(){this.looked=!0,this.steady(()=>this.suggest(!1))}async tick(){this.waiting||await this.inTurn(()=>this.look())}inTurn(t){return this.waiting++,this.line=this.line.then(()=>this.over==="gone"?void 0:t()).catch(o=>console.error(o)).finally(()=>this.waiting--)}async look(){const t=await this.engine.tick().catch(n=>(console.error(n),[]));if(this.over||!t.length)return;const o=this.steady(()=>t.map(({reply:n,told:s})=>{const{text:a,explains:r}=Vi(this.store.user(Fe),n.text);r&&this.store.update(Fe,d=>d.coverTold=!0);const i=this.put({...n,text:a});return s(),i}));this.after(!1,o)}use(){this.used=!0;for(const t of[this.at.log,this.at.guide])t.ariaLive="polite"}own(t){t!=="/start"&&this.use();const o=document.createElement("div");return o.className="m me come",o.innerHTML=Zo(t),this.show(this.add(o)),o}aside(t){const o=document.createElement("p");return o.className="aside come",o.innerHTML=Zo(t),this.add(o)}add(t){const{log:o}=this.at;for(o.append(t);o.children.length>60;)o.firstElementChild.remove();return t}steady(t){const{log:o}=this.at,n=o.scrollTop,s=t();return o.scrollTop<n&&(o.scrollTop=n),s}show(t){const{log:o}=this.at,n=o.children.length<3,s=t.offsetHeight>o.clientHeight-80&&!t.querySelector(".go");o.scrollTo({top:n?0:s?t.offsetTop-o.offsetTop-26:o.scrollHeight,behavior:n||jo.matches?"instant":"smooth"})}swap(t,o){const n=t.contains(document.activeElement),s=o();n&&s.querySelector("button")?.focus({preventScroll:!0})}async answer(t,o=!0,n){const s=document.createElement("div");!n&&o&&(s.className="m bot typing",s.setAttribute("aria-label",pe[this.lang].chat.typing),s.innerHTML="<i></i><i></i><i></i>",this.show(this.add(s)));let a=[];try{[a]=await Promise.all([t(),o?At(n?160:420):void 0])}catch(r){console.error(r),a=[{text:pe[this.lang].chat.failed}]}if(this.over)return s.remove();this.after(!0,this.steady(()=>(s.remove(),a.map(r=>this.put({...r,text:Ms(r.text)},r.replaces?this.message(this.store.order(r.replaces)?.messageId):r.edit?n:void 0)))))}message(t){return this.at.log.querySelector(`[data-id="${t}"]`)??void 0}put(t,o){const n=document.createElement("div");n.className="msg come",n.dataset.id=o?.dataset.id??String(++this.last),t.card&&(this.store.updateOrder(t.card,a=>a.messageId=Number(n.dataset.id)),this.early=!!t.buttons?.flat().some(a=>a.data===`week:${t.card}`));const s=document.createElement("div");s.className="m bot",s.innerHTML=Ra(t.text,pe[this.lang].paper,!0);for(const a of s.querySelectorAll(".veil"))a.onclick=()=>Ya(s);for(const a of s.querySelectorAll(".say"))a.onclick=()=>void this.say(a.dataset.say);return n.append(s),t.buttons?.length&&n.append(this.keys(t.buttons,n)),o?.isConnected?(this.swap(o,()=>(o.replaceWith(n),n)),n):this.add(n)}keys(t,o){const n=document.createElement("div");n.className="keys";for(const s of t){const a=document.createElement("div");for(const r of s){const i=document.createElement("button");i.type="button",i.className=Od[r.style??"plain"],i.innerHTML=Zo(r.text),i.onclick=()=>{n.dataset.pressed||(n.dataset.pressed="1",this.use(),i.classList.add("pressed"),this.inTurn(()=>this.answer(()=>this.engine.onButton(Fe,r.data??"menu"),!0,o)).then(()=>{delete n.dataset.pressed,i.classList.remove("pressed")}))},a.append(i)}n.append(a)}return n}after(t,o){this.steady(()=>(this.suggest(t),this.tell()));const n=o.find(a=>a.isConnected&&(!a.nextElementSibling||a.nextElementSibling.matches(".aside")));if(n&&this.show(n),this.changed(),!this.wished||this.open().length)return;this.wished=!1;const s=this.canFall();s&&At(1600).then(()=>this.push(s))}tell(){if(this.over)return;const t=pe[this.lang].chat,{kind:o}=this.prices;this.at.prices.textContent=t.prices[o],!(o!=="made"||this.warned)&&(this.warned=!0,this.aside(t.madeUp))}open(){return this.store.pending(Fe).filter(t=>t.expiresAt>Date.now())}step(){const t=this.open().at(-1);return t?this.wished?"need":t.side==="sell"?"read":this.early?"week":"approve":$t(this.book?.trail??[])?this.pushed&&this.book?.positions.some(o=>o.alerted)?"sell":this.looked?this.canFall()?"fall":"look":"others":"order"}suggest(t){const o=pe[this.lang].chat,{chips:n,guide:s}=this.at,a=this.step();t&&a===this.next&&(this.enough=a),this.next=a;const r=a===this.enough?void 0:a,i=r?`<span class="t">${De(o.guide[r])}</span>`:"";s.innerHTML=r==="look"?`<a href="#seen">${i}${Le("down",17)}</a>`:r&&cl.has(r)?i+Le("up",17):i;const d=(y,L,x="")=>{const G=document.createElement("button");return G.type="button",G.innerHTML=De(Z(y)),G.className=x,G.onclick=L,G},c=y=>d(y,()=>void this.say(y)),u=this.canFall();this.swap(n,()=>{const y=($t(this.book?.trail??[])?this.pushed?o.fallen:o.traded:o.first).map(c);return u&&y.unshift(d(o.fall(this.nameOf(u),u.pct),()=>void this.push(u),"special")),(r==="order"||r==="fall")&&y[0]?.classList.add("now"),n.replaceChildren(...y),n}),n.scrollLeft=0}nameOf(t){return Pe(it(t.symbol,this.lang))}canFall(){if(this.pushed)return;const t=this.store.user(Fe),o=[...t.practice?.positions??[]].reverse().find(n=>!n.alerted&&n.cost>0);if(!(!o||t.rules.stopLossPct===null))return{symbol:o.symbol,pct:Math.round(t.rules.stopLossPct+2)}}push(t){return this.inTurn(async()=>{const o=this.book?.positions.find(s=>s.symbol===t.symbol),n=(await this.prices.prices([t.symbol]))[t.symbol];this.over||this.pushed||!o||n===void 0||(this.pushed=!0,this.prices.push(t.symbol,(1-t.pct/100)*o.cost/(o.amount*n)),this.after(!0,[this.aside(pe[this.lang].chat.fell(this.nameOf(t),t.pct))]),await At(700),this.over||await this.look())})}}const ll={USDT:.1,USDC:.1,USD1:.1,USDe:.1,WBNB:2e-4},ul=e=>mt(e.symbol)||e.amount>0&&e.amount>=(ll[e.symbol]??0),gs=6,ct=3,hl=3,pl=15921452,ml=192e3,bl=64,fl=8,Ct=e=>`0x${e.toString(16)}`,$n=(e,t,o)=>({method:"eth_call",params:[{to:Wt,data:Hs([[Wt,Rs],[Wt,ai+dt(e)],...t.map(n=>Ys(n.address,e))])},o==="latest"?o:Ct(o)]});function kn(e,t){const{block:o,said:n}=qs(e,t.length+2),[s=0n,a=0n,...r]=n.map(i=>BigInt(`0x${i||0}`));return{block:o,at:Number(s)*1e3,units:new Map(t.map((i,d)=>[i,(r[d]??0n)+(i.symbol==="WBNB"?a:0n)]))}}function ar(e){const t=o=>e.filter(n=>n.gave===o&&ul(n.leg)).map(n=>n.leg);return{paid:t(!0),got:t(!1)}}const $s=(e,t)=>ar([...t.units].flatMap(([o,n])=>{const s=n-(e.units.get(o)??n);return s?[{gave:s<0n,leg:{symbol:o.symbol,amount:zt(s<0n?-s:s,o)}}]:[]}));function yl({from:e,to:t},o,n){const[s,a]=[Math.log(n-t+1),Math.log(n-e+1)],r=new Set([Math.floor((e+t)/2)]);for(let i=1;i<o;i++){const d=n+1-Math.round(Math.exp(s+(a-s)*i/o));d>e&&d<t&&r.add(d)}return[...r].sort((i,d)=>d-i)}async function Jo(e,t,{differ:o,look:n,keep:s,many:a,fine:r}){const i=d=>s(d.filter(c=>o(c.was,c.is)).sort((c,u)=>u.to-c.to));for(let d=i(e);;){const c=d.filter(x=>x.to-x.from>r);if(!c.length)return d;const u=c.map(x=>({s:x,blocks:yl(x,Math.ceil(a/c.length),t)})),y=await n(u.flatMap(x=>x.blocks)),L=u.flatMap(({s:x,blocks:G})=>{let J={block:x.to,so:x.is};return[...G.map(H=>({block:H,so:y.shift()})),{block:x.from,so:x.was}].map(H=>{const z={from:H.block,to:J.block,was:H.so,is:J.so};return J=H,z})});d=i([...d.filter(x=>!c.includes(x)),...L])}}const wl="0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef",qt=e=>String(e).toLowerCase(),Lt=e=>BigInt(String(e??0));function gl(e,t){if(!/^\$?([A-Za-z\d-]{1,12}|[\p{Script=Han}\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}\d]{1,12})$/u.test(e))return;const o=n=>n.replace("$","").toLowerCase();return["BNB",...t.tokens.map(n=>n.symbol)].some(n=>o(n)===o(e))?void 0:e}function $l(e){const t=String(e).slice(2),[o,n]=t.length>64?[128,Number(BigInt(`0x${t.slice(64,128)}`))*2]:[0,64],s=(t.slice(o,o+Math.min(n,200)).match(/../g)??[]).map(a=>parseInt(a,16));return new TextDecoder().decode(Uint8Array.from(s)).replace(/\0+$/,"")}function kl(e,t,o){const{timestamp:n,transactions:s}=e,a=s.filter(r=>qt(r.from)===t).reverse();return a.map(r=>({block:o,at:Number(n)*1e3,hash:String(r.hash),to:qt(r.to),value:Lt(r.value),alone:a.length===1}))}async function vl(e,t,o,n,s){const a=o.block,r=(b,W)=>b!==W,i=new Map([[0,0],[a,n]]),d=async b=>{const W=(await s(b.map(B=>({method:"eth_getTransactionCount",params:[e,Ct(B)]})))).map(Number);return b.forEach((B,A)=>i.set(B,W[A])),W},c=await Jo([{from:0,to:a,was:0,is:n}],a,{differ:r,look:d,keep:b=>b.slice(0,gs),many:42,fine:1}),u=new Map,y=async b=>{const W=I=>({method:"eth_call",params:[{to:b,data:I},"latest"]}),[B,A]=await s([W("0x95d89b41"),W("0x313ce567")]).catch(()=>[]);return Number(A)<=36?{name:gl($l(B),t),decimals:Number(A)}:{decimals:0}};async function L(b){if(!b.length)return[];const W=await s(b.flatMap(B=>[{method:"eth_getTransactionReceipt",params:[B.hash]},...[B.block-1,B.block].map(A=>({method:"eth_getBalance",params:[e,Ct(A)]}))]));return Promise.all(b.map(async({at:B,to:A,value:I,alone:D},_)=>{const[U,Q,re]=W.slice(3*_);if(Number(U.status)!==1)return{at:B,paid:[],got:[]};const S=new Map;for(const{address:ne,topics:be,data:T}of U.logs){if(be[0]!==wl||!/^0x[\da-f]{64}$/i.test(T))continue;const[Y,oe]=[1,2].map(ie=>`0x${qt(be[ie]).slice(26)}`),de=(oe===e?1n:0n)-(Y===e?1n:0n);S.set(qt(ne),(S.get(qt(ne))??0n)+de*BigInt(T))}const j=t.tokens.find(ne=>ne.symbol==="WBNB").address.toLowerCase();A!==j&&S.set(j,(S.get(j)??0n)-I+(D?Lt(re)-Lt(Q)+I+Lt(U.gasUsed)*Lt(U.effectiveGasPrice):0n));const w=ne=>t.tokens.find(be=>be.address.toLowerCase()===ne),F=[...S].filter(([,ne])=>ne!==0n),ee=F.flatMap(([ne,be])=>{const T=w(ne);return T?[{gave:be<0n,leg:{symbol:T.symbol,amount:zt(be<0n?-be:be,T)}}]:[]}),V=[!0,!1].flatMap(ne=>F.filter(([be,T])=>!w(be)&&T<0n===ne).map(async([be,T],Y)=>{const{name:oe,decimals:de}=Y<hl?await(u.get(be)??u.set(be,y(be)).get(be)):{name:void 0,decimals:0},ie=zt(ne?-T:T,{decimals:de});return{gave:ne,leg:oe&&ie<1e15?{symbol:oe,amount:ie}:{symbol:be,amount:0}}}));return{at:B,...ar([...ee,...await Promise.all(V)])}}))}async function x(){const b=[];let W=0;for(const B of[c.slice(0,ct),c.slice(ct)]){if(!B.length||b.filter(D=>D.paid.length).length>=ct)break;const I=(await s(B.map(D=>({method:"eth_getBlockByNumber",params:[Ct(D.to),!0]})))).flatMap((D,_)=>kl(D,e,B[_].to)).slice(0,gs);b.push(...await L(I)),W+=I.length}return{read:W,deeds:b}}async function G(){const b=new Map;for(const[O,j]of i){const w=b.get(j)??{from:O,to:O};b.set(j,{from:Math.min(w.from,O),to:Math.max(w.to,O)})}const W=[...b.values()].map(O=>({...O,from:Math.max(O.from,pl)})).filter(O=>O.to>O.from).sort((O,j)=>j.to-O.to).slice(0,16),B=new Map([[a,o]]),A=async O=>{const j=[...new Set(O.flatMap(w=>[w.to,w.from]))].filter(w=>!B.has(w));return j.length&&(await s(j.map(w=>$n(e,t.tokens,w)))).forEach((w,F)=>B.set(j[F],kn(w,t.tokens))),O.map(({from:w,to:F})=>({from:w,to:F,was:B.get(w),is:B.get(F)}))},I=await A(W),D=O=>$s(O.was,O.is),_=t.tokens.filter(O=>I.map(D).some(j=>[...j.paid,...j.got].some(w=>w.symbol===O.symbol)));let U=!0;const re=await Jo(I,a,{differ:(O,j)=>Object.values($s(O,j)).some(w=>w.length>0),look:async O=>(await s(O.map(j=>$n(e,_,j)))).map(j=>kn(j,_)),keep:O=>{let[j,w]=[0,0];const F=O.filter(ee=>D(ee).paid.length?j++<ct||w<ct:w++<ct).slice(0,fl);return U&&=F.length===O.length,F},many:24,fine:bl}),S=(await A(re)).map(O=>({at:O.is.at,...D(O)}));return U&&=S.every(O=>[...O.paid,...O.got].every(j=>_.some(w=>w.symbol===j.symbol))),U&&=c.reduce((O,j)=>O+j.is-j.was,0)===n&&![...I.at(-1)?.was.units.values()??[]].some(O=>O>0n),{deeds:S,whole:U}}async function J(){if(!n)return;const b=[...i].sort(([D],[_])=>D-_),[W,B]=[b.findLast(([,D])=>D===0),b.find(([,D])=>D>0)];if(!W||!B)return;const[A]=await Jo([{from:W[0],to:B[0],was:W[1],is:B[1]}],a,{differ:r,look:d,keep:D=>D.slice(-1),many:12,fine:ml});if(!A)return;const[I]=await s([{method:"eth_getBlockByNumber",params:[Ct(A.to),!1]}]);return Number(I.timestamp)*1e3}const[{read:H,deeds:z},{deeds:K,whole:me},R]=await Promise.all([x(),G(),J()]),C=[...z,...K].sort((b,W)=>W.at-b.at),g=C.filter(b=>b.paid.length).slice(0,ct),f=C.filter(b=>!b.paid.length&&b.got.length).slice(0,ct),M=R??(me?f.at(-1)?.at:void 0);return{...M!==void 0&&{since:M},did:g,came:f,...H<n&&{didOf:H},...!me&&{glance:!0}}}function Al(e){const t=Ws(e),o=/^(0x[\da-f]*|[\da-f]{64})$/i.test(t)?t:e.trim();if(!o)return{is:"nothing"};if(/(^|[^\da-z])(0x)?[\da-f]{64}([^\da-z]|$)/i.test(o))return{is:"key"};const[,n]=/(?:^|[^\da-z])(0x[\da-f]{40})(?![\da-z])/i.exec(o)??[];return n?{is:"address",address:n.toLowerCase()}:o.split(/\s+/).filter(s=>/\p{L}/u.test(s)).length>=12?{is:"words"}:/^[1-9A-HJ-NP-Za-km-z]{150,200}$/.test(t)?{is:"anomapay"}:/^0x[\da-f]*$/i.test(o)?{is:"length"}:/^[\p{L}\p{N}-]+(\.[\p{L}\p{N}-]+)+$/u.test(o)?{is:"name"}:{is:"else"}}const xl=3e4;async function Sl(e){for(let t=1;;t++)try{return await e()}catch(o){if(!(o instanceof nn)||t===4)throw o;await At(350*t)}}async function Tl(e,t,o){const n=c=>({method:c,params:[e,"latest"]}),[s,a,r]=await o([$n(e,t.tokens,"latest"),n("eth_getTransactionCount"),n("eth_getCode")]),i=kn(s,t.tokens),d=[...i.units].filter(([,c])=>c>0n).map(([c,u])=>({symbol:c.symbol,amount:zt(u,c)}));return{now:i,found:/^0x(ef0100.*)?$/i.test(String(r))?{holds:d,sent:Number(a)}:{holds:d}}}async function Pl(e,t,{past:o=!0,first:n,fetchFn:s=(a,r)=>fetch(a,r)}={}){const a=e.toLowerCase();let r;for(const i of[...o?[Ro]:[],...si])try{const d=G=>i===Ro?Sl(()=>sn(i,G,s)):sn(i,G,s),{found:c,now:u}=await Tl(a,t,d),{sent:y,holds:L}=c;if(i!==Ro||y===void 0||!y&&!L.length)return c;n?.(c);const x=await Pn(xl,G=>vl(a,t,u,y,async J=>(G.throwIfAborted(),d(J)))).catch(()=>{});return x?{...c,past:x}:c}catch(d){r=d}throw r}const ks=tt.forwarderAddress.toLowerCase(),Xe=e=>document.getElementById(e);class Ml{constructor(t,o,n){this.prices=t,this.tryIt=o,this.drawn=n}lang="en";shown=Qt;address="";asked=0;busy=!1;last;own=!1;caption="";begin(t){this.lang=t,this.caption="";const o=Xe("address");o.value=this.address,Xe("find").onsubmit=n=>{n.preventDefault(),this.search(o.value)},o.onfocus=()=>o.select(),o.oninput=()=>this.complain(""),Xe("pot").onclick=()=>{o.value=tt.forwarderAddress,this.search(o.value)},Xe("whose").onclick=n=>{n.target.closest("#tryit")&&this.tryIt()},this.asking(this.busy),this.show(this.shown,this.own)}asking(t){this.busy=t,Xe("go").setAttribute("aria-busy",String(t))}forget(){this.last=void 0,this.own&&this.show(Qt)}traded(t,o,n){const s=(t.trail??[]).filter(c=>c.kind==="trade"&&!!c.paid&&!!c.got).reverse(),[a]=s;if(!a||a.at===this.last&&!this.own)return;this.last=a.at;const r=t.given,i=t.cash+t.positions.reduce((c,u)=>c+u.amount*(o[u.symbol]??0),0),d=[...t.positions.map(({symbol:c,amount:u})=>({symbol:c,amount:u})),{symbol:ae,amount:t.cash}];this.show(c=>jd(c,{came:r,trades:s.map(u=>({...u,at:n(u.at)})),holds:d,change:Ze((i/r-1)*100)}),!0)}show(t,o=!1,n=!1){this.shown=t,this.own=o;const s=t(this.lang),a=Ga(s);this.caption&&(Xe("whose").ariaLive="polite"),a!==this.caption&&(Xe("whose").innerHTML=this.caption=a),Xe("answers").innerHTML=Ka(this.lang,s),n||this.drawn()}complain(t){Xe("oops").innerHTML=De(t),Xe("address").setAttribute("aria-invalid",String(!!t))}async search(t){const{odd:o}=pe[this.lang].look,n=Xe("address"),s=Al(t);if(s.is!=="address"){(s.is==="words"||s.is==="key")&&(n.value=""),this.complain(s.is==="length"?o.length(Ws(t).length-2):o[s.is]);return}const{address:a}=s,r=++this.asked;this.complain(""),n.value=this.address=a,matchMedia("(pointer: coarse)").matches&&n.blur(),this.asking(!0);const i=Promise.race([this.prices.prices(tt.tokens.map(x=>x.symbol)),At(3e3)]).then(x=>x??{},()=>({}));let d=!1;const c=x=>{this.show(x,!1,d);const{top:G,bottom:J}=Xe("find").getBoundingClientRect();!d&&J>0&&G<innerHeight&&Xe("find").scrollIntoView(),d=!0},u=x=>void i.then(G=>r===this.asked&&this.busy&&c(J=>fs(J,a,x,G,!0))),[y,L]=await Promise.all([Pl(a,tt,{past:a!==ks,first:u}).catch(()=>{}),i]);r===this.asked&&(this.asking(!1),c(x=>y?(a===ks?Rd:fs)(x,a,y,L):Yd(x,a)))}}const wt=document.documentElement,ce=e=>document.getElementById(e),vs=document.querySelector("meta[name=bot]"),Nl={on:vs.content==="yes",link:vs.dataset.link},rr=new fi(tt),Il={get marks(){return rr.marks??Kd(Date.now())}};let Ne=wt.lang==="ko"?"ko":"en",je,No,Xt=Mo,vn=0,Un=!1;const ir=(e,t=!1)=>{const o=new Date(e);return`${_e(o.getHours())}:${_e(o.getMinutes())}${t?`:${_e(o.getSeconds())}`:""}`},As=e=>e?`${e.symbol===ae?Ge(e.amount):Je(e.amount)} ${it(e.symbol,Ne).short}`:"";function jn(e,t){e.dataset.at=t;for(const o of e.querySelectorAll("button"))o.setAttribute("aria-pressed",String(o.dataset.at===t))}function en(e,t){const o=ce(e);o.onclick=n=>{const s=n.target.closest("button");s&&(jn(o,s.dataset.at),t(s.dataset.at))}}function An(e){e&&(je.others(),Ol()),jn(ce("eyes"),e?"1":"0"),ce("in").classList.toggle("shut",e),ce("own").innerHTML=De(pe[Ne].hero[e?"shut":"own"]);for(const t of["log","guide","chips","ask"])ce(t).inert=e}function Ol(){if(!cr(je).length)return;const e=ce("slips"),{top:t,bottom:o}=e.getBoundingClientRect();(t<0||o>innerHeight)&&e.scrollIntoView({block:"center",behavior:jo.matches?"instant":"smooth"})}function Bl(e,t=!0){const o=pe[Ne].hero,n=ce("slips"),s=n.querySelector('.twice[data-at="1"] .apart[data-at="0"]');for(s&&Bs(s),n.insertAdjacentHTML("beforeend",Ln(Ne,{time:ir(e.at,!0),note:t?o.now:"",paid:As(e.paid),got:As(e.got)}));n.children.length>3;)n.firstElementChild.remove();ce("outcap").innerHTML=De(o.outYours),ce("outnote").innerHTML=`<a href="#seen">${De(o.found)}${Le("down",16)}</a>`;const a=n.lastElementChild.querySelector("small");setTimeout(()=>a?.remove(),6e4)}document.addEventListener("click",e=>{const t=e.target.closest("button.apart");t&&Lr()&&Bs(t)});const cr=e=>(e.book?.trail??[]).filter(t=>t.kind==="trade");function xs(e){let t;const o=n=>{const s=cr(je);for(const a of s.slice(t?s.findIndex(r=>r.got===t)+1:0).slice(-3))Bl(a,n);t=s.at(-1)?.got};je=new dl({log:ce("log"),guide:ce("guide"),chips:ce("chips"),prices:ce("prices")},Ne,Il,()=>{o(!0),ce("fall").innerHTML=nr(Ne,je.falls),je.book&&xn.traded(je.book,je.rates,ir)},e),o(!1),je.start()}function Dt(){An(!1);const e=ce("try");e.tabIndex=-1,e.focus({preventScroll:!0}),ce("in").scrollIntoView()}const xn=new Ml(mo,()=>{Dt(),je.say(pe[Ne].chat.first[0])},Dl);function dr(e){const t=document.createElement("dialog");t.className="cinema",t.setAttribute("aria-label",pe[Ne].film.name),t.innerHTML=qd(Ne),t.onclick=n=>{(n.target===t||n.target.closest("button"))&&t.close()},t.onclose=()=>t.remove(),document.body.append(t),t.showModal();const o=t.querySelector("video");o.addEventListener("loadedmetadata",()=>[...o.querySelectorAll("track")].forEach(n=>n.track.mode=n.default?"showing":"disabled"),{once:!0}),e&&o.play().catch(()=>{})}const Sn=e=>[...e.querySelectorAll(".all circle")],lr=e=>getComputedStyle(e).transform,ur=e=>!jo.matches&&e.length<=200,hr=e=>getComputedStyle(document.documentElement).getPropertyValue(e);function El(e){const t=ce("crowd"),o=Sn(t).map(lr);t.innerHTML=e;const n=Sn(t);if(!o.length||!ur(n))return;const s=o.pop();n.forEach((a,r)=>{const i=r===n.length-1?s:o[r];a.animate([i?{transform:i}:{transform:`${a.style.transform} scale(0)`},{}],{duration:350,delay:i?0:Math.min(120,15*(r-o.length)),easing:hr("--comes"),fill:"backwards"})})}function Cl(){const e=Sn(ce("crowd")).map(t=>({c:t,places:[lr(t)]}));for(let t=0;t<3;t++){const o=e.map(({c:n})=>n.style.transform);for(const{c:n,places:s}of e)s.push(n.style.transform=o.splice(Math.floor(Math.random()*o.length),1).join(""))}ur(e.map(({c:t})=>t))&&e.forEach(({c:t,places:o})=>t.animate(o.map(n=>({transform:n,easing:hr("--quick")})),{duration:1050,delay:180,fill:"backwards"}))}let pr=!1;for(const e of["wheel","touchmove","pointerdown"])addEventListener(e,()=>pr=!0,{once:!0,passive:!0});function Ll(){const e=ce("wait"),t=Mo,o=n=>{!e.isConnected||Un||jo.matches||(Xt=n,e.value=String(n),_t(),n<t&&setTimeout(o,620,n+1))};new IntersectionObserver((n,s)=>{n[0]?.isIntersecting&&(s.disconnect(),pr&&o(0))},{threshold:1}).observe(e)}function tn(){Un=!0,ce("verdict").setAttribute("aria-live","polite")}function _t(){const e=Dn(Ne,Xt,vn,No);ce("waited").textContent=e.waited,ce("wait").setAttribute("aria-valuetext",e.waited),ce("wait").style.setProperty("--at",String(Xt/6)),ce("verdict").innerHTML=e.say,ce("meter").dataset.level=e.level,El(e.crowd),ce("dots").textContent=e.dots,ce("counted").textContent=e.counted}function mr(){for(const[e,t]of Object.entries(tr(Ne,No)))ce(`${e}-room`).innerHTML=t;ce("few").textContent=sr(Ne,No)}const br=new IntersectionObserver(e=>{for(const t of e)t.isIntersecting&&(t.target.classList.add("draw"),br.unobserve(t.target))});function Dl(){for(const e of document.querySelectorAll(".answer.hidden, .who tr:last-child, .notes"))br.observe(e)}const Ul=()=>Es.get(Fr)!==null,Ss=new IntersectionObserver(([e])=>e&&ce("bar").classList.toggle("past",!e.isIntersecting&&e.boundingClientRect.top<innerHeight/2),{rootMargin:"-56px 0px 0px"});function Ts(e,t){const o=()=>{const[n,s,a]=t?[e.scrollLeft,e.clientWidth,e.scrollWidth]:[e.scrollTop,e.clientHeight,e.scrollHeight];e.classList.toggle("before",n>2),e.classList.toggle("after",n+s<a-2)};e.onscroll=o,new ResizeObserver(o).observe(e),new MutationObserver(o).observe(e,{childList:!0,subtree:!0,attributeFilter:["open"]})}function fr(){ce("have").classList.toggle("gone",!Ul()),Ss.disconnect(),Ss.observe(document.querySelector(".hero .ways")),ce("back").onclick=Dt,Ts(ce("log"),!1),Ts(ce("chips"),!0);const e=ce("links");ce("menu").onclick=()=>e.style.setProperty("--y",`${ce("menu").getBoundingClientRect().bottom+6}px`),e.onclick=()=>{"popover"in e&&e.matches(":popover-open")&&e.hidePopover()},en("eyes",n=>An(n==="1"));for(const n of document.querySelectorAll("a.film"))n.onclick=s=>{s.preventDefault(),dr(!0)};ce("try").onclick=()=>{ce("in").classList.contains("shut")&&An(!1)},ce("again").onclick=()=>{ce("slips").innerHTML=wn(Ne),ce("outcap").innerHTML=De(pe[Ne].hero.out),ce("outnote").textContent="",xn.forget(),je.stop(),xs()},ce("ask").onsubmit=n=>{n.preventDefault();const s=ce("line");je.say(s.value),s.value=""},ce("lang").onclick=()=>{Ne=Ne==="ko"?"en":"ko",Es.set(Rr,Ne),yr(),ce("lang").focus({preventScroll:!0})};const t=ce("wait");t.value=String(Xt),jn(ce("size"),String(vn)),Un&&tn(),t.oninput=()=>{tn(),Xt=Number(t.value),_t()},en("size",n=>{tn(),vn=Number(n),_t()}),en("crowdeyes",n=>{ce("hidden").classList.toggle("others",n==="1"),n==="1"&&Cl()}),_t(),mr(),Ll(),ce("fall").onclick=()=>{Dt(),je.drop()},ce("askbot").onclick=()=>{Dt(),je.say(pe[Ne].ask.say)};for(const n of document.querySelectorAll(".notes .veil"))n.onclick=()=>Ya(n.closest("li"));for(const n of document.querySelectorAll("[data-coin]"))n.onclick=()=>{Dt(),je.pick(n.dataset.coin)};const o=document.querySelector(".shelf details");o.ontoggle=()=>o.open&&o.querySelector("[data-coin]").focus({preventScroll:!0}),xn.begin(Ne),xs(je)}function yr(){wt.lang=Ne,document.title=pe[Ne].title,ce("page").innerHTML=rl(Ne,Nl),wt.classList.remove("hold"),fr()}const jl=9.4;function wr(){wt.style.fontSize="";const e=innerWidth/jl;parseFloat(getComputedStyle(wt).fontSize)>e&&(wt.style.fontSize=`${e}px`)}wr();addEventListener("resize",wr);Yr();const Ps=matchMedia("(prefers-color-scheme: dark)");Ps.addEventListener("change",()=>wt.dataset.theme=Ps.matches?"dark":"light");Ne==="en"&&ce("page").childElementCount&&!Is()?fr():yr();location.hash==="#film"?dr(!1):location.hash&&performance.getEntriesByType("navigation").some(e=>e.type==="navigate")&&document.fonts.ready.then(()=>requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:"instant"})));async function gr(){No=await rr.read(),_t(),mr()}const $r=(e,t)=>setInterval(()=>void(document.hidden||t().catch(()=>{})),e);gr().catch(()=>{});$r(6e5,gr);$r(2e4,()=>je.tick());
