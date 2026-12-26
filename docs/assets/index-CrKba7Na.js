(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function o(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=o(s);fetch(s.href,a)}})();const X=e=>e.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),Dr={lt:"<",gt:">",amp:"&",quot:'"',nbsp:" "},ce=e=>`<tg-spoiler>${e}</tg-spoiler>`,Ur=e=>e.includes("<tg-spoiler>"),Bs=e=>e.replace(/<\/?tg-spoiler>/g,""),Ls=e=>e.replace(/<br\s*\/?>/g," ").replace(/<[^>]*>/g,"").replace(/&(?:#(\d+)|(\w+));/g,(t,o,n)=>o?String.fromCodePoint(Number(o)):Dr[n]??t),jr={plus:"M12 5v14M5 12h14",minus:"M5 12h14",down:"M12 4v15m0 0 6.5-6.5M12 19l-6.5-6.5",out:"M6 18 18 6m0 0H8.5M18 6v9.5",back:"M15 5l-7 7 7 7",chev:"M9 6l6 6-6 6",dn:"M7 10l5 5 5-5",x:"M6 6l12 12M18 6 6 18",check:"M5 12.5l4.5 4.5L19 7.5",copy:"M9 9h10v10H9zM5 15V5h10",eye:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",blind:"M9.8 5.8A8.7 8.7 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-2.5 3.2M6.2 7.7A15.4 15.4 0 0 0 2.5 12S6 18.5 12 18.5c1.8 0 3.3-.6 4.6-1.4M10.2 10.3a2.5 2.5 0 0 0 3.5 3.5M4 4l16 16",bell:"M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2.2 2.2 0 0 0 4 0",dots:"M5 12h.01M12 12h.01M19 12h.01",set:"M4 7.5h7.5M16.5 7.5H20M4 16.5h3.5M12.5 16.5H20M14 5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM10 14a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",lock:"M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3",key:"M15.5 4a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM12.3 11.7 4.5 19.5M7 17l2.5 2.5M9.6 14.4l2 2",del:"M9 6h11v12H9l-6-6zM12.5 9.5l4 5m0-5-4 5",search:"M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM16 16l4 4",pen:"M5 19l1-4L16.5 4.5l3 3L9 18zM14 7l3 3",alert:"M12 4.5 21 19.5H3zM12 10v4.5M12 17h.01",wait:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4.5l3 2",up:"M12 20V5m0 0-6.5 6.5M12 5l6.5 6.5",again:"M19 12a7 7 0 1 1-2.2-5.1M19 4v4.5h-4.5",play:"M8 5.8v12.4L18 12z",menu:"M4 8.5h16M4 15.5h16",scan:"M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M4 12h16"},Fn=/^(?:수(?:는|도|만)?|때(?:는|도|만|마다|까지)?|뒤(?:에|로)?|번(?:에|만|째)?|데|지|중|것\S*)[.,]?$/,Wr=(e,t)=>Fn.test(t)||/^[“‘(]?\p{Script=Hangul}$/u.test(e)&&!Fn.test(e)&&(e==="만"||!/^\d/.test(t))||/\d$/.test(e)&&/^\p{L}/u.test(t),Fr=7,Rr=e=>[...e].reduce((t,o)=>t+(/\p{Script=Hangul}/u.test(o)?.87:/\p{Lu}/u.test(o)?.72:/[\p{Ll}\d]/u.test(o)?.63:.3),0);function Hr(e,t){const[o="",...n]=e.split(" ");let[s,a,r]=[o,o,t?"":o];for(const i of n){const c=Wr(r,i)&&Rr(`${a} ${i}`)<=Fr;s+=`${c?" ":" "}${i}`,a=c?`${a} ${i}`:i,r=i}return s}function qr(e){const t="<!---->",o=/[\p{Ps}\p{Pe}\p{Pi}\p{Pf}\p{Po}](?=[^ \n])/u;let[n,s]=["",""];for(const[a]of e.matchAll(/[\n -\xff]+|[^\n -\xff]+/g)){const r=a<"Ā",c=r&&o.test(a)||s!==""&&(o.test(s.slice(-1)+a.slice(0,1))||!r&&o.test(s));n+=`${c?t:""}${r?a:a.replace(new RegExp(o,"gu"),`$&${t}`)}`,s=a}return n}let Oo;function Cs(){if(typeof document>"u")return!1;if(Oo===void 0){const e=document.body.appendChild(document.createElement("p"));e.style.cssText="position: absolute; width: 0; word-break: keep-all; overflow-wrap: normal";const t=o=>(e.textContent=o,e.offsetHeight);Oo=t("0,0→")>t("0o0→"),e.remove()}return Oo}const Ae=e=>e.replace(/(<[^>]*>|^)([^<]+)/g,(t,o,n)=>{const s=Hr(n,o.startsWith("</")).replace(/[”’)%](?=\p{Script=Hangul})|…(?=[\p{L}\d])/gu,"$&⁠");return o+(Cs()?qr(s):s)}),Yr=(e,t="")=>`<h1${t&&` class="${t}"`} aria-label="${X(Ls(e))}">${e}</h1>`,_r=["chev","dn","out"],$e=(e,t=24,o=!1)=>{const n=o?t/8:Math.min(_r.includes(e)?1.6:2,t/8);return`<svg class="i" viewBox="0 0 24 24" aria-hidden="true" style="--i:${t};stroke-width:${Number((n*24/t).toFixed(2))}"><path d="${jr[e]}"/></svg>`},yo=(e,t=9.2)=>`<i class="bar" role="img" aria-label="${e}" style="width:calc(${t}em * var(--zoom, 1))"></i>`,$t=(e,t,o="")=>`<div class="kv"${o?` id="${o}"`:""}><span>${e}</span><span>${t}</span></div>`,Jt=(e="",t="")=>`<span class="disc${t?` ${t}`:""}" aria-hidden="true">${e?`<i>${e.replace(/\ufe0f/g,"")}</i>`:""}</span>`,zr=(e,t,o)=>`<div class="cap"><span>${e}</span><span class="num">${t}</span></div>${o.map(([n,s])=>$t(n,s)).join("")}`;function Kr(e,{at:t=0,as:o="draw",id:n="",press:s=()=>""}={}){const a=({same:r,whose:i,name:c,who:l},d)=>`<div class="paper${d?" naked":""}"><div class="same" aria-hidden="${d!==t}">${r}</div>
      <button type="button" class="apart" data-at="${d}"${s(d)}${d===t?" disabled":""}><span><span>${i}</span><span>${c}</span></span>${l}</button></div>`;return`<div class="${["twice",o].filter(Boolean).join(" ")}"${n&&` id="${n}"`} data-at="${t}">${e.map(a).join("")}</div>`}const Ds=550;let Rn=-Ds;function Gr(){return performance.now()-Rn<Ds?!1:(Rn=performance.now(),!0)}function Us(e){const t=e.closest(".twice"),o=e.dataset.at,n=t.contains(document.activeElement);t.classList.add("swapped"),t.dataset.at=o,t.querySelectorAll(".same").forEach((a,r)=>a.setAttribute("aria-hidden",String(String(r)!==o)));const s=[...t.querySelectorAll(".apart")].find(a=>a!==e);s.disabled=!1,n&&s.focus({preventScroll:!0}),e.disabled=!0,Qr(t)}const qt=e=>(e.getAttribute("aria-label")??[...e.childNodes].map(t=>t instanceof Element?` ${qt(t)} `:t.textContent).join("")).replace(/\s+/g," ").trim();let Hn;function Vr(e){const t=document.getElementById("aloud");clearTimeout(Hn),t.textContent=e,e&&(Hn=setTimeout(()=>t.textContent="",5e3))}function Qr(e){const[t,o]=e.children[Number(e.dataset.at)]?.children??[],[n,s]=o?.children??[];t&&n?.firstElementChild&&s&&Vr([...[...t.children].map(qt),`${qt(n.firstElementChild)} ${qt(s)}`].join(". "))}const Xr="M12 6h40a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H30L16 60V50h-4a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z",Zr="M17 22h30a5 5 0 0 1 5 5v2a5 5 0 0 1-5 5H17a5 5 0 0 1-5-5v-2a5 5 0 0 1 5-5z",An=(e=30)=>`<svg viewBox="0 0 64 64" width="${e}" height="${e}" aria-hidden="true"><path d="${Xr}" fill="#c4fc50"/><path d="${Zr}" fill="#131313"/></svg>`,Jr=e=>Array.from(e,t=>t.toString(16).padStart(2,"0")).join(""),js=e=>Jr(crypto.getRandomValues(new Uint8Array(e))),wo=e=>e.replace(/(\.\d*?)0+$/,"$1").replace(/\.$/,""),lt=e=>{const[t="",o]=e.split(".");return t.replace(/\B(?=(\d{3})+(?!\d))/g,",")+(o===void 0?"":`.${o}`)},ei=new Intl.NumberFormat("en-US",{useGrouping:!1,maximumFractionDigits:18}),eo=e=>ei.format(e),Eo=(e,t)=>Math.floor(e*10**t*(1+1e-12))/10**t,Ie=e=>String(e).padStart(2,"0");function Ee(e){return e>0&&e<.01?wo(e.toFixed(to(e,2))):lt(e.toFixed(2).replace(/\.00$/,""))}function ti(e){return e>0&&e<.01?"<$0.01":`${e<0?"−":""}$${lt(Math.abs(e).toFixed(2))}`}const to=(e,t=4)=>Math.min(18,Math.max(2,t-1-Math.floor(Math.log10(e)))),Ws=e=>e>0&&Number.isFinite(e)?lt(wo(e.toFixed(to(e)))):"0";function Fe(e){return e>=1e3?lt(Math.floor(e).toString()):e>=1?lt(wo(e.toFixed(4))):Ws(e)}const ue=e=>Ws(e).replace(/\.\d$/,"$&0"),Ze={cash:e=>Ee(Eo(e,e>0&&e<.01?to(e,2):2)),amount:e=>Fe(e>=1e3||!(e>0)?e:Eo(e,e>=1?4:to(e))),dollars:e=>ti(e>=.01?Eo(e,2):e)};function Be(e){const t=lt(wo(Math.abs(e).toFixed(1)));return t==="0"?"0%":`${e>0?"+":"−"}${t}%`}const Fs=e=>e.slice(-12),Ut=e=>`${e.slice(0,e.startsWith("0x")?6:4)}…${e.slice(-4)}`,oi="0x1234567890abcdef1234567890abcdef12345678",Yt={paid:"3 USDT",got:"742,500 PEPE"},Rs=e=>e.replace(/[\s\u200B-\u200D\u2060]/g,""),ni="seed-v1",si="lang-v1",Hs={get(e){try{return localStorage.getItem(e)}catch{return null}},set(e,t){try{return localStorage.setItem(e,t),!0}catch{return!1}},drop(e){try{localStorage.removeItem(e)}catch{}},dropAccount(e){try{const t=Array.from({length:localStorage.length},(o,n)=>localStorage.key(n));for(const o of t)o.endsWith(`-${Fs(e)}`)&&this.drop(o)}catch{}},read(e){try{return JSON.parse(this.get(e)??"null")}catch{return null}},write(e,t){return this.set(e,JSON.stringify(t))}};function ai(){document.addEventListener("touchstart",()=>{},{passive:!0}),document.addEventListener("click",e=>{const t=e.target.closest("button, a[href]"),o=document.activeElement;t&&t!==o&&!o?.matches("input, textarea")&&t.focus({preventScroll:!0})},!0)}const ri=[{chain:"bsc",chainId:56,caip2ChainId:"eip155:56",enabled:!0,testnet:!1,protocolAdapterAddress:"0x96F77C57a9fD3C3bD9fa249dEd3D81335BFD053b",trivialLogicVerifyingKey:"f89e46714963f36128f3954890e30e6c85212c3a33c57714664d85741e7cc78e",transferLogicVerifyingKey:"bcab4a348e091a47923a602d09d79077ff8a31f227355c9acdf628b6900db9f3",forwarderAddress:"0x4902fdf89caa9f5957892367fe6ef2fa65daa607",percentageFee:0,feeDiscoveryPk:"02fd2a878febe36d6f57169e690bcaf8a928c677e41c6e6217a605d6a4b89a960d",feeEncryptionPk:"023b99eaf171f57ff084294bdaf344b38b432a33b3e1398d750b3ce37ff3f269dd",feeAuthorityPk:"03686d8de6a67b1a968341f0905262a14390ed15fe3cd162ceb81b3d4fdf47fd5c",feeNullifierKeyCommitment:"74df491f5ab2a755887cb75e4c6d6562d237bd13a9ae72f9539e6cd290de994b",genericCallForwarderAddress:"0xd6809e7fee86a353986ddda268d081559b722bcc",genericCallLogicVerifyingKey:"3f3c5332e8a24ab34a30884f6761e1cb4eca8293f991e5a3a141b8e5a3ccf09f",tokens:[{symbol:"USDC",name:"USD Coin",decimals:18,address:"0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"ETH",name:"Ethereum Token",decimals:18,address:"0x2170ed0880ac9a755fd29b2688956bd959f933f8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USDT",name:"Tether USD",decimals:18,address:"0x55d398326f99059ff775485246999027b3197955",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"XAN",name:"Anoma",decimals:18,address:"0x7427bd9542e64d1ac207a540cfce194b7390a07f",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"XAUM",name:"Matrixdock Gold",decimals:18,address:"0x23ae4fd8e7844cdbc97775496ebd0e8248656028",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WBNB",name:"Wrapped BNB",decimals:18,address:"0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"LINK",name:"Chainlink",decimals:18,address:"0xf8a0bf9cf54bb92f17374d9e9a321e6a111a51bd",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"UNI",name:"Uniswap",decimals:18,address:"0xbf5140a22578168fd562dccf235e5d43a02ce9b1",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"AAVE",name:"Aave",decimals:18,address:"0xfb6115445bff7b52feb98650c87f44907e58f802",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"USDe",name:"Ethena USDe",decimals:18,address:"0x5d3a1ff2b6bab83b63cd9ad0787074081a52ef34",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WLFI",name:"World Liberty Financial",decimals:18,address:"0x47474747477b199288bf72a1d702f7fe0fb1deea",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USD1",name:"World Liberty Financial USD",decimals:18,address:"0x8d0d000ee44948fc98c9b98a4fa4921476f08b0d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"PEPE",name:"Pepe",decimals:18,address:"0x25d887ce7a35172c62febfd67a1856f20faebb00",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"币安人生",name:"BinanceLife",decimals:18,address:"0x924fa68a0fc644485b8df8abfa0a41c2e7744444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"FLOKI",name:"Floki",decimals:9,address:"0xfb5b838b6cfeedc2873ab27866079ac55363d37e",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"CHEEMS",name:"Cheems",decimals:18,address:"0x0df0587216a4a1bb7d5082fdc491d93d2dd4b413",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"$BANANA",name:"Banana For Scale",decimals:18,address:"0x3d4f0513e8a29669b960f9dbca61861548a9a760",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"BABYDOGE",name:"Baby Doge Coin",decimals:9,address:"0xc748673057861a797275cd8a068abb95a902e8de",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"MUBARAK",name:"Mubarak",decimals:18,address:"0x5c85d6c6825ab4032337f11ee92a72df936b46f6",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"TUT",name:"Tutorial",decimals:18,address:"0xcaae2a2f939f51d97cdfa9a86e79e3f085b799f3",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"BROCCOLI",name:"Broccoli",decimals:18,address:"0x6d5ad1592ed9d6d1df9b93c793ab759573ed6714",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"哈基米",name:"Hajimi",decimals:18,address:"0x82ec31d69b3c289e541b50e30681fd1acad24444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"龙虾",name:"Lobster",decimals:18,address:"0xeccbb861c0dda7efd964010085488b69317e4444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"QQQB",name:"Invesqo QQQ",decimals:18,address:"0x205812cdbed920aff76c6580abd681a46d11efc7",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPCXB",name:"SpaceX",decimals:18,address:"0xbe9d156892e55e7154bcd3cb0fea677f9d3103e1",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPYB",name:"S&P 500 ETF",decimals:18,address:"0x7138b48df7d98d7e3cc221bfe7192d0a178182d8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"CRCLB",name:"Circle",decimals:18,address:"0x80f3d493ebce97e343c53d29a137942416b4ffc0",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"MUB",name:"Micron",decimals:18,address:"0xcdf2f3e0fa43c47a6662a91c9e4a7c5f69762699",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"TSLAB",name:"Tesla",decimals:18,address:"0x5b1910eaad6450e50f816082aa078c41f10c292f",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"NVDAB",name:"NVIDIA",decimals:18,address:"0x02fca66c1d1afb4e2a7884261eb00f63598a7436",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SNDKB",name:"Sandisk",decimals:18,address:"0x3ee4df61bd4f867e349beae8bfe07bc31b4850fb",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"MSTRB",name:"Strategy",decimals:18,address:"0xe87afb3076aeb0f9b14e368de8145ae6a2826a14",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"GMEB",name:"GameStop",decimals:18,address:"0x46ceefda28dd7207059ed19b0acdc026955bb15c",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"AAPLB",name:"Apple",decimals:18,address:"0x431a3bee82e2ca41e49895cbece5bb0f76a89b7a",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"BNCB",name:"CEA Industries",decimals:18,address:"0x4902c5ebc598265ed2212b559b042de8a5eeec3f",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"}],settings:{maxResources:50}}],ii={configurations:ri},ci="bsc",ee="USDT",qs=ii;function Ys(e,t=ci){const o=e.configurations.find(n=>n.chain===t&&n.enabled);if(!o)throw new Error(`AnomaPay does not list network "${t}" as enabled`);return o}const li=/^0x[0-9a-f]{40}$/i,di=(e,t)=>e.toLowerCase().replace(/^0x/,"")===t.toLowerCase().replace(/^0x/,""),ui=(e,t)=>e.find(o=>di(o.address,t)),et=e=>li.test(e);function hi(e){const t=Ys(qs,e.chain).tokens;return e.tokens.filter(o=>{const n=ui(t,o.address);return!n||!!n.swapProviders.length!=!!o.swapProviders.length})}function _s(e){return e.tokens.filter(t=>t.swapProviders.length>0)}function pi(e){const t=e.tokens.find(o=>o.symbol===ee);if(!t)throw new Error(`${ee} is not listed on ${e.chain}`);return t}const qn={bnb:"WBNB",비앤비:"WBNB",비엔비:"WBNB",바이낸스코인:"WBNB",binancecoin:"WBNB",이더:"ETH",이더리움:"ETH",ether:"ETH",ethereum:"ETH",테더:"USDT",달러:"USDT",페페:"PEPE",플로키:"FLOKI",베이비도지:"BABYDOGE",침스:"CHEEMS",바나나:"$BANANA",바나나포스케일:"$BANANA",banana:"$BANANA",무바라크:"MUBARAK",브로콜리:"BROCCOLI",튜토리얼:"TUT",하지미:"哈基米",하키미:"哈基米",hajimi:"哈基米",랍스터:"龙虾",lobster:"龙虾",바이낸스라이프:"币安人生",binancelife:"币安人生",금:"XAUM",골드:"XAUM",gold:"XAUM",아노마:"XAN",anoma:"XAN",월드리버티:"WLFI",worldliberty:"WLFI",체인링크:"LINK",링크:"LINK",유니스왑:"UNI",유니:"UNI",에이브:"AAVE",테슬라:"TSLAB",tesla:"TSLAB",엔비디아:"NVDAB",엔비:"NVDAB",nvidia:"NVDAB",애플:"AAPLB",apple:"AAPLB",스페이스x:"SPCXB",스페이스엑스:"SPCXB",spacex:"SPCXB",서클:"CRCLB",써클:"CRCLB",circle:"CRCLB",마이크론:"MUB",micron:"MUB",게임스탑:"GMEB",gamestop:"GMEB",샌디스크:"SNDKB",sandisk:"SNDKB",나스닥:"QQQB",nasdaq:"QQQB",에스앤피:"SPYB",sp500:"SPYB","s&p":"SPYB","s&p500":"SPYB",스트래티지:"MSTRB",마이크로스트래티지:"MSTRB",strategy:"MSTRB",microstrategy:"MSTRB",tsla:"TSLAB",nvda:"NVDAB",aapl:"AAPLB",spcx:"SPCXB",crcl:"CRCLB",mu:"MUB",gme:"GMEB",sndk:"SNDKB",qqq:"QQQB",spy:"SPYB",mstr:"MSTRB",bnc:"BNCB",cea:"BNCB",cea인더스트리:"BNCB"};function kt(e,t){const o=t.trim().toLowerCase();if(!o)return;const n=s=>e.tokens.find(a=>a.symbol.toLowerCase()===s.toLowerCase());return n(o)??n(`$${o}`)??n(Object.hasOwn(qn,o)&&qn[o]||"")??e.tokens.find(s=>s.address.toLowerCase()===o)??e.tokens.find(s=>s.name.toLowerCase()===o)}function mi(e,t){const o=10n**BigInt(t),n=(e%o).toString().padStart(t,"0").replace(/0+$/,"");return`${e/o}${n?`.${n}`:""}`}const Nt=(e,t)=>Number(mi(e,t.decimals));class fi extends Error{constructor(t){super(`No answer within ${Math.round(t/1e3)} seconds`),this.name="NoAnswer"}}const ot=e=>new Promise(t=>void setTimeout(t,e));async function Sn(e,t,o){const n=new AbortController,s=()=>n.abort();let a;const r=new Promise((i,c)=>{a=setTimeout(()=>{c(new fi(e)),s()},e)});try{return await Promise.race([t(n.signal),r])}finally{clearTimeout(a)}}const bi=["https://bsc-rpc.publicnode.com","https://bsc-dataseed.bnbchain.org","https://bsc-dataseed1.binance.org"],Bo="https://bnb-mainnet.g.alchemy.com/public",Yn=["https://bsc.rpc.sentio.xyz","https://bsc.api.pocket.network"],zs=192e3;class Ko extends Error{}async function Go(e,t,o){const n=await Sn(8e3,async a=>{const r=JSON.stringify(t.map((c,l)=>({jsonrpc:"2.0",id:l,...c}))),i=await o(e,{method:"POST",headers:{"content-type":"application/json"},body:r,signal:a});if(i.status===429)throw new Ko("a node refused: 429");if(!i.ok)throw new Error(`a node refused: ${i.status}`);return[await i.json()].flat()}),s=n.find(a=>a?.error&&(a.error.code===429||/rate.limit|header not found/i.test(String(a.error.message))));if(s)throw new Ko(s.error.message);return t.map((a,r)=>{const i=n.find(c=>c?.id===r);if(!i?.result)throw new Error(i?.error?.message??"a node left an answer out");return i.result})}const vt="0xcA11bde05977b3631167028862bE2a173976CA11",Ks="0f28c97d",yi="4d2301cc",_e=e=>(typeof e=="number"?e.toString(16):e.replace(/^0x/,"").toLowerCase()).padStart(64,"0"),Gs=(e,t)=>[e,`70a08231${_e(t)}`];function Vs(e){const t=e.map(([s,a])=>_e(s)+_e(64)+_e(a.length/2)+a.padEnd(Math.ceil(a.length/64)*64,"0"));let o=32*t.length;const n=t.map(s=>{const a=_e(o);return o+=s.length/2,a});return`0x252dba42${_e(32)}${_e(t.length)}${n.join("")}${t.join("")}`}function Qs(e,t){const o=typeof e=="string"?e.slice(2):"",n=a=>{const r=o.slice(a*64,a*64+64);if(!/^[\da-f]{64}$/i.test(r))throw new Error("a node answered with something else");return Number(BigInt(`0x${r}`))};if(n(2)!==t)throw new Error("a node answered with something else");const s=Array.from({length:t},(a,r)=>{const i=3+n(3+r)/32,c=(i+1)*64,l=c+n(i)*2;if(!(l<=o.length))throw new Error("a node answered with something else");return o.slice(c,l)});return{block:n(0),said:s}}const wi=[{url:Yn[0],most:5},{url:Yn[1],most:50}],gi=[{every:4e3,times:48},{every:16e3,times:84},{every:48e3,times:140}],$i=200;function ki(e){const t=n=>Math.floor((e-$i)/n),o=gi.flatMap(({every:n,times:s})=>Array.from({length:s},(a,r)=>(t(n)-r)*n));return[...new Set(o)].filter(n=>n>0).sort((n,s)=>n-s)}const Xs=(e,t)=>t==="latest"||t%zs===0?e.tokens:[pi(e)],vi=(e,t)=>Vs([[e.protocolAdapterAddress,"c44956d1"],[vt,Ks],...Xs(e,t).map(o=>Gs(o.address,e.forwarderAddress))]);function Ai(e,t,o){const n=Xs(t,o),{block:s,said:[a,r,...i]}=Qs(e,2+n.length);if(!a)return{block:s};if(a.length!==64||r?.length!==64)throw new Error("a node answered with something else");const c=d=>d.symbol===ee?9:5,l=n.flatMap((d,y)=>i[y]?.length===64?[[d.symbol,Number(Nt(BigInt(`0x${i[y]}`),d).toPrecision(c(d)))]]:[]);return{block:s,mark:{at:+`0x${r}`*1e3,total:+`0x${a}`,there:Object.fromEntries(l)}}}const _n=54e4,Si=36e5;class xi{constructor(t,o={}){this.chain=t,this.o=o,this.fetchFn=o.fetchFn??((n,s)=>fetch(n,s)),this.nodes=o.nodes??wi,this.now=o.now??Date.now,this.began=this.now()}known=new Map;of="";last;began;asking;fetchFn;nodes;now;within(t){return this.last&&Math.abs(this.now()-this.last.at)<t?this.last.marks:void 0}get marks(){return this.within(Si)}get countedAt(){return this.last?.at??this.began}async read(){const t=this.within(_n);if(t)return t;this.asking??=this.count().finally(()=>this.asking=void 0);try{return await this.asking}catch(o){if(this.marks)return this.marks;throw o}}async quietly(){return this.within(_n)??await this.handed()??this.marks}async handed(){const t=await this.o.first?.().catch(()=>{});if(t?.length)return this.last={marks:t,at:this.now()},t}async count(){const t=await this.handed();if(t)return t;const o=`${this.chain.protocolAdapterAddress} ${this.chain.forwarderAddress}`;this.of!==o&&this.known.clear(),this.of=o;const[n]=await this.ask(["latest"]),s=n?.mark;if(!s)throw new Error("there is no such contract");this.o.onTime?.(s.at);const a=ki(n.block),r=a.filter(l=>!this.known.has(l)),i=new Map([...this.known,...(await this.ask(r)).map(({block:l,mark:d})=>[l,d])]);this.known=new Map(a.map(l=>[l,i.get(l)]));const c=[...this.known.values(),s].filter(l=>l!==void 0);if(c.some((l,d)=>c.slice(Math.max(0,d-1),d).some(y=>l.at<=y.at||l.total<y.total)))throw this.known.clear(),new Error("the counts do not fit together");return this.last={marks:c,at:this.now()},c}async ask(t){let o;for(const{url:n,most:s}of this.nodes){const a=Array.from({length:Math.ceil(t.length/s)},(r,i)=>t.slice(i*s,(i+1)*s));try{return(await Promise.all(a.map(r=>this.askNode(n,r)))).flat()}catch(r){o=r}}throw o}async askNode(t,o){const n=await Go(t,o.map(s=>({method:"eth_call",params:[{to:vt,data:vi(this.chain,s)},s==="latest"?s:`0x${s.toString(16)}`]})),this.fetchFn);return o.map((s,a)=>{const r=Ai(n[a],this.chain,s);if(s!=="latest"&&r.block!==s)throw new Error("a node answered for another block");return r})}}const Vo=["meme","stock","coin"],Qo={USDT:{emoji:"💵",shelf:"cash"},USDC:{emoji:"💵",shelf:"cash"},USD1:{emoji:"💵",shelf:"cash"},USDe:{emoji:"💵",shelf:"cash"},WBNB:{emoji:"🔶",shelf:"coin",short:"BNB",name:"BNB",ko:"비앤비"},ETH:{emoji:"💎",shelf:"coin",name:"Ethereum",ko:"이더리움"},XAN:{emoji:"🕶️",shelf:"coin",name:"Anoma",ko:"아노마"},XAUM:{emoji:"🥇",shelf:"coin",name:"Gold",ko:"금",named:!0},LINK:{emoji:"🔗",shelf:"coin",name:"Chainlink",ko:"체인링크"},UNI:{emoji:"🦄",shelf:"coin",name:"Uniswap",ko:"유니스왑"},AAVE:{emoji:"👻",shelf:"coin",name:"Aave",ko:"에이브"},WLFI:{emoji:"🦅",shelf:"coin",name:"World Liberty",ko:"월드리버티"},PEPE:{emoji:"🐸",shelf:"meme",name:"Pepe",ko:"페페"},FLOKI:{emoji:"🐕",shelf:"meme",name:"Floki",ko:"플로키"},CHEEMS:{emoji:"🐶",shelf:"meme",name:"Cheems",ko:"침스"},BABYDOGE:{emoji:"🐾",shelf:"meme",name:"Baby Doge",ko:"베이비도지"},$BANANA:{emoji:"🍌",shelf:"meme",short:"BANANA",name:"Banana For Scale",ko:"바나나 포 스케일"},MUBARAK:{emoji:"🌙",shelf:"meme",name:"Mubarak",ko:"무바라크"},TUT:{emoji:"🎓",shelf:"meme",name:"Tutorial",ko:"튜토리얼"},BROCCOLI:{emoji:"🥦",shelf:"meme",name:"Broccoli",ko:"브로콜리"},币安人生:{emoji:"🌴",shelf:"meme",short:"BinanceLife",name:"BinanceLife (币安人生)",ko:"바이낸스라이프"},哈基米:{emoji:"🐱",shelf:"meme",short:"Hajimi",name:"Hajimi (哈基米)",ko:"하지미"},龙虾:{emoji:"🦞",shelf:"meme",short:"Lobster",name:"Lobster (龙虾)",ko:"랍스터"},QQQB:{emoji:"📊",shelf:"stock",name:"Nasdaq 100",ko:"나스닥 100"},SPYB:{emoji:"🏛️",shelf:"stock",name:"S&P 500",ko:"S&P 500"},TSLAB:{emoji:"🚗",shelf:"stock",name:"Tesla",ko:"테슬라"},NVDAB:{emoji:"🎮",shelf:"stock",name:"NVIDIA",ko:"엔비디아"},AAPLB:{emoji:"🍎",shelf:"stock",name:"Apple",ko:"애플"},SPCXB:{emoji:"🚀",shelf:"stock",name:"SpaceX",ko:"스페이스X"},CRCLB:{emoji:"⭕",shelf:"stock",name:"Circle",ko:"서클"},MUB:{emoji:"🧠",shelf:"stock",name:"Micron",ko:"마이크론"},SNDKB:{emoji:"💾",shelf:"stock",name:"Sandisk",ko:"샌디스크",shares:8},MSTRB:{emoji:"🟠",shelf:"stock",name:"Strategy",ko:"스트래티지"},GMEB:{emoji:"🕹️",shelf:"stock",name:"GameStop",ko:"게임스탑"},BNCB:{emoji:"🏦",shelf:"stock",name:"CEA Industries",ko:"CEA 인더스트리"}};function He(e,t="en",o){if(et(e))return{symbol:e,emoji:"🪙",shelf:"coin",short:Ut(e),name:t==="ko"?"목록에 없는 코인":"a coin that is not on the list",named:!1,shares:1};const n=Object.hasOwn(Qo,e)?Qo[e]:void 0,s=n?.short??e,a=(t==="ko"?n?.ko:void 0)??n?.name??o?.name??e,r=n?.shelf??(o?.kind==="bstock"?"stock":"coin");return{symbol:e,emoji:n?.emoji??"🪙",shelf:r,short:s,name:a,named:n?.named??r==="stock",shares:n?.shares??1}}const fe=e=>e.named?e.name:e.short,go=(e,t,o=t.short)=>et(t.symbol)?`${t.name} (${t.short})`:`${t.symbol===ee?Ee(e):Fe(e)} ${o}`;function It(e,t,o="en"){const n=Object.keys(Qo),s=a=>n.includes(a)?n.indexOf(a):n.length;return _s(e).map(a=>He(a.symbol,o,a)).filter(a=>a.shelf===t).sort((a,r)=>s(a.symbol)-s(r.symbol))}function Ti(e){return/^ko\b/i.test(e??"")?"ko":"en"}const Ft=new Map;function jt(e,t){const o=e+JSON.stringify(t),n=Ft.get(o);if(n)return n;Ft.size>=1e3&&Ft.clear();const s=new Intl.DateTimeFormat(e==="ko"?"ko-KR":"en-US",t);return Ft.set(o,s),s}const zn=e=>e==="ko"?"Asia/Seoul":"UTC",Ge="https://github.com/mycyi1994-hash/BinanceHACK",Zs=`${Ge}/security`,Js=e=>`https://bscscan.com/tx/${e}`,Pi=e=>`https://bscscan.com/address/${e}`,xn=(e,t)=>(e.got?.symbol===t?e.got.amount:0)-(e.paid?.symbol===t?e.paid.amount:0),Tn=e=>t=>e.reduce((o,n)=>o+xn(n,t),0),Xo=12e4,Mi=.97,Ni=.2,Ii=(e,t)=>{const o=e.filter(n=>n.there?.[t]!==void 0);return o.slice(1).map((n,s)=>[o[s],n])};function Oi([e,t],o,n){if(n.some((i,c)=>i.gone&&t.at>i.at&&e.at<(n[c+1]?.at??1/0)))return[0,0];const s=t.there[o]-e.there[o],a=n.filter(i=>i.at>=e.at-Xo&&i.at<=t.at+Xo).map(i=>xn(i,o)),r=i=>i.reduce((c,l)=>c+l,0);return[s-r(a.filter(i=>i>0)),-s+r(a.filter(i=>i<0))]}function $o(e,t,o,{symbol:n,amount:s},a){const r=Math.max(s*Mi,n===ee?Ni:0),i=M=>{const x=M.map(F=>Oi(F,n,a));return Math.max(...[0,1].map(F=>x.filter(_=>_[F]>=r).length))},c=Math.min(o,e.at(-1)?.at??0),l=Ii(e,n),d=l.filter(([M,x])=>M.at>=t&&x.at<=c);if(d.length)return i(d);const y=l.filter(([M,x])=>M.at<c&&x.at>t);return y.length&&y[0][0].at<=t&&y.at(-1)[1].at>=c&&!i(y)?0:void 0}const ea=864e5,Ei=28*ea,oo=35;function Bi(e,t,o,n){const[s,a]=[t[0],t.at(-1)];if(!s||!a)return;const r=Math.max(s.at,a.at-Ei),i=$o(t,r,a.at,o,n);if(i!==void 0)return e>0?e*(a.at-r)/ea/i:0}function Li(e,t,o,n,s){const a=e.filter(i=>i.there?.[t]!==void 0),r=[a.findLast(i=>i.at<=o),a.find(i=>i.at>=o)].flatMap(i=>{const c=i?.there?.[t];if(!i||c===void 0)return[];const l=n.filter(M=>M.at-Xo>i.at||M.at>i.at&&xn(M,t)<0),d=s-Tn(l)(t),y=c-d;return y<-.01*d?[]:[Math.max(0,y)]});return r.length?Math.min(...r):void 0}const dt=.97,qe=10,_t=3,Ci=3,ta=30,Di=360,Ot=10,Ui=["most","number","soon","alone","size","pieces","coin","few","crowd"],ji=(e,t)=>Math.floor(t/e+1e-9);function Wi(e){return e<qe?{level:e?"possible":"easy",clue:"most",able:e}:void 0}function Fi(e,t){const o=(n,s)=>({level:n,clue:s,minutes:e,others:t});return e<(t===void 0?Di:ta)?o("easy","soon"):t===0?o("easy","alone"):t===void 0||t<qe?o("possible","few"):o("hard","crowd")}const oa=.1,na=e=>e?Math.min(.06,oa/e):.01,sa=.005,aa=(e,t,o,n)=>{const s=t===1?sa:.001;return e/t>=1-Math.max(s,o)&&e/t<=1+Math.max(s,n)};function Ri({amount:e,cash:t,coin:o,withFee:n},s){const a=e/s,r=na(t),i=[1,.75,.5,.25].find(l=>aa(a,l,l===1&&!n?r:0,l<1&&n?r:0)),c=n?r:0;if(i&&!ia(e,c)){if(!(o&&Math.abs(a-1)>sa&&ca(e,c)))return{level:"easy",clue:"number",part:i};if(n)return{level:"possible",clue:"number",part:i}}return Math.abs(a-1)<=.1?{level:"possible",clue:"size"}:void 0}function Hi({amount:e,cash:t,coin:o,withFee:n},s,a){const r=na(t),i=aa(e/s,1,Math.min(.06,r*(a+1)),0),c=ia(e,n?r:0)||o&&!n&&ca(e);return i&&!c?{level:"easy",clue:"number",part:"rest"}:void 0}const Zo=[10,12,...Array.from({length:18},(e,t)=>15+5*t)],Pn=e=>10**(Math.floor(Math.log10(e))-1),ra=(e,t,o)=>{const n=e/Pn(e);return n>=t*(1-1e-9)&&n<=t*(1+o+1e-9)},ia=(e,t=0)=>Zo.some(o=>ra(e,o,t)),ca=(e,t=0)=>ra(e,Math.floor(e/Pn(e)+1e-6),t);function ko(e,t,o=!1){if(!(e>0))return 0;const n=Pn(e),s=e/n+1e-9,a=t?o?Math.floor(s):Math.round(s):o?Zo.findLast(r=>r<=s):Zo.reduce((r,i)=>Math.abs(i-s)<Math.abs(r-s)?i:r);return Number((a*n).toPrecision(2))}const Mn=(e,t,o)=>ko(e*Math.min(dt,1-(o?oa/o:0)),t,!0),no=[5,10,25,50],la=30;function Nn(e,t=la){const o=[...e].sort((r,i)=>r.at-i.at),n=o.slice(-t),s=n.some(r=>r.kind==="in")?void 0:o.findLast(r=>r.kind==="in");if(!s)return n;const a=o.slice(o.indexOf(s)+1,1-t).length+(s.gone??0);return[{...s,...a&&{gone:a}},...n.slice(1)]}function Wt(e,...t){const o=new Set(t.map(n=>n.hash));return Nn([...(e??[]).filter(n=>!n.hash||!o.has(n.hash)),...t])}function da(e,t){const o=new Map(e.map(a=>[a.hash,a])),n=(e.length<la?void 0:e[1]?.at)??-1/0,s=(a,r)=>a.paid&&!r.paid||a.got&&!r.got;return t.filter(a=>a.at>n&&(!o.has(a.hash)||s(a,o.get(a.hash))))}const Ve=e=>e.paid?.symbol===ee?"buy":"sell",Je=e=>e.findLast(t=>t.kind==="trade"),Qe=e=>e.kind==="trade"||e.open!==!1,Jo=e=>e.kind!=="trade",ua=e=>Jo(e)&&e.open===void 0,qi=({paid:e,at:t},o)=>{const n=e&&o(e.symbol,t);return n===void 0?void 0:ji(e.amount,n)},Rt=e=>e.reduce((t,o)=>t+(o?.amount??0),0),ha=e=>[e.paid,e.got].find(t=>t?.symbol===ee),pa=e=>ha(e)??e.paid;function Yi(e,t,o,n){const s=[],a=(z,B)=>{if(!z||!Qe(z))return;const f=Math.max(0,Math.round((e.at-z.at)/6e4)),b=B(f);b&&s.push({later:e,earlier:z,tie:{minutes:f,...b}})},r=t.filter(Qe),i=pa(e),c=z=>i&&o(z.at,e.at,i);a(r.at(-1),z=>z<ta?{level:"easy",clue:"soon",others:c(r.at(-1))}:void 0);const l=z=>a(z,B=>Fi(B,c(z)));e.kind!=="in"&&l(r.findLast(z=>z.kind==="in")),e.kind==="out"&&l(r.findLast(z=>z.kind==="trade"));const{pieces:d=0}=e;if(d>=Ci&&a(r.findLast(z=>z.kind==="in"),()=>({level:"possible",clue:"pieces",pieces:d})),!e.paid)return s;const{symbol:y,amount:M}=e.paid,x={amount:M,cash:ha(e)?.amount,coin:y!==ee,withFee:e.withFee},F=t.filter(z=>z.got?.symbol===y),_=t.filter(z=>z.paid?.symbol===y),j=F.filter(z=>z.at>(_.at(-1)?.at??-1/0));for(const z of[...F.map(B=>[B]),j]){const B=Ri(x,Rt(z.map(f=>f.got)));for(const f of z)a(f,()=>B)}const J=_.length?Hi(x,Rt(F.map(z=>z.got))-Rt(_.map(z=>z.paid)),_.length):void 0;if(J)for(const z of[...F,..._])a(z,()=>({...J,level:y===ee?"possible":"easy"}));if(y!==ee)for(const z of F)a(z,()=>({level:"possible",clue:"coin"}));const Y=qi(e,n),le=Y===void 0?void 0:Wi(Y);if(le){const z=F.filter(Qe),B=u=>u.length>0&&Rt(u.map(k=>k.got))>=Math.min(M,n(y,e.at)),[f,b]=[z.filter(u=>u.kind==="in"),z.filter(u=>u.kind!=="in")],D=[f,...b.map(u=>[u])].filter(B);for(const u of(D.length?D:[z].filter(B)).flat())a(u,()=>le)}return s}const Kn=({tie:e})=>({easy:0,possible:10,hard:20})[e.level]+Ui.indexOf(e.clue);function en(e,t,o,n=()=>{}){const s=e.flatMap((j,J)=>Qe(j)?Yi(j,e.slice(0,J),o,n):[]).sort((j,J)=>Kn(j)-Kn(J)),a=new Map(e.map(j=>[j,[]]));for(const j of s)for(const J of[j.later,j.earlier])a.get(J).push(j);const r=(j,J)=>j.later===J?j.earlier:j.later,i=j=>{const J=new Set(j);for(const Y of J)for(const le of a.get(Y))le.tie.level==="easy"&&J.add(r(le,Y));return J},c=j=>{const J=[{s:t,left:j,way:[]}],Y=new Set([`${e.indexOf(t)} ${j}`]);for(const{s:le,left:z,way:B}of J){if(le!==t&&Jo(le))return B;for(const f of a.get(le)){const[b,D]=[r(f,le),z-{easy:0,possible:1,hard:2}[f.tie.level]],u=`${e.indexOf(b)} ${D}`;D<0||Y.has(u)||(Y.add(u),J.push({s:b,left:D,way:[...B,f]}))}}},l=i(e.filter(j=>Qe(j)&&Jo(j))),d=new Map;for(const j of s)j.tie.level==="easy"&&l.has(j.later)&&!d.has(j.later)&&d.set(j.later,j);const y=(j,J)=>{for(const z of J)z.tie.level!=="hard"&&d.set(z.later,z);const Y=new Set([t,...J.flatMap(z=>[z.later,z.earlier])]),le=a.get(t).find(z=>z.tie.level==="easy"&&(z.tie.clue==="number"||z.tie.clue==="most"));return{asked:t,level:j,way:J,clues:d,twin:le,more:[...l].filter(z=>z.kind==="trade"&&!Y.has(z)).length}},M=c(0);if(M)return y("easy",M);const x=c(1);if(x)return y("possible",x);const F=[...i([t])].flatMap(j=>a.get(j)).filter(j=>j.tie.clue==="crowd"),[_]=F.sort((j,J)=>j.tie.others-J.tie.others);return _?y("hard",[_]):y("possible",[])}function _i(e){const t=e.level==="easy"?e.way[0]:e.twin;if(!t)return;const{clue:o,part:n}=t.tie;return o==="number"?n===1||n==="rest"?"less":void 0:ma(e)?"wait":void 0}const Gn=["easy","possible","hard"],ma=({level:e,waited:t})=>t!==void 0&&Gn.indexOf(t)>Gn.indexOf(e);function fa(e){const t=e.way[0]?.tie,o=pa(e.asked);return t&&o&&ma(e)?{leg:o,shown:t.others??0,minutes:t.minutes}:void 0}function zi(e,t,o,n=qe){const s=fa(e);return s&&t&&(n<qe||e.waited==="hard")?Bi(n-s.shown,t,s.leg,o):void 0}const Ki=300,Gi=100*864e5,Vi=e=>({symbol:ee,amount:e>0&&e*dt<Ot?Mn(e,!1):Ot});function Qi(e,t,{marks:o,practice:n,plan:s,have:a=Tn(e)}={}){const r=Nn(e,Ki),i=r.filter(Qe);if(!s&&i.length===0)return;const c=i.slice(i.findLastIndex(f=>f.kind==="in")+1),l=s?void 0:Je(c)??c.at(-1),d=l??{kind:"trade",...s,paid:s?.paid??Vi(a(ee)),at:t},y=n?[]:r,M=(f,b,D)=>o&&$o(o,f,b,D,y),x=(f,b)=>o&&Li(o,f,b,y,n?0:a(f)),F=en(l?r:[...r,d],d,M,x),_={...d,at:d.at+Gi},j=l?void 0:en([...r,_],_,(f,b,D)=>b===_.at?qe:M(f,b,D),f=>x(f,d.at)).level,J=[...F.way.flatMap(f=>[f.earlier,f.later]),d].filter(f=>f!==d||l),Y=n?[]:["in","out"].filter(f=>J.some(b=>b.kind===f&&ua(b))),le=r.some(f=>f.kind==="in"&&f.open===!1),z=r.findLast(f=>f.kind==="in"&&f.at<=d.at),B=z&&!F.way.some(f=>f.tie.clue==="soon"&&f.earlier===z)?Math.round((d.at-z.at)/6e4):void 0;return{about:l?l.kind==="trade"?"trade":"payment":"now",unsure:Y,within:le,since:B,waited:j,...F}}const zt=e=>e===1?"once":e===2?"twice":`${e} times`,so=({asked:e})=>`${Ee(e.paid.amount)} ${ee}`,pt=e=>{const[t,o]=e<90?[Math.max(1,e),"minute"]:e<2880?[Math.round(e/60),"hour"]:[Math.round(e/1440),"day"];return`${t} ${o}${t>1?"s":""}`},mt=e=>e<90?`${Math.max(1,e)}분`:e<2880?`${Math.round(e/60)}시간`:`${Math.round(e/1440)}일`,ba=({earlier:e,later:t})=>t.kind==="out"?"sent":Ve(e)==="buy"&&Ve(t)==="sell"?"sold":"traded",ao=({unsure:e,level:t})=>t==="hard"||!e.length?void 0:e.length>1?"both":e[0],We=e=>e.slice(0,1).toUpperCase()+e.slice(1),tn=e=>e.slice(0,1).toLowerCase()+e.slice(1),ya=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],wa=["일요일","월요일","화요일","수요일","목요일","금요일","토요일"],ga=e=>`${e}${e%10===1&&e!==11?"st":e%10===2&&e!==12?"nd":e%10===3&&e!==13?"rd":"th"}`,ye={b:{waitCrowd:"Tell me when I am better hidden",keepSome:"Sell nearly all instead",pass:e=>e===1?"Let a week pass":`Let ${e} weeks pass`},over:{trade:(e,t)=>`Your limit is ${e} per buy, and this one is ${t}.`,day:(e,t,o)=>`Your limit is ${e} per day. You have spent ${t} today, and this buy would make it ${o}.`},later:({side:e,amount:t,share:o})=>e==="buy"?`buy${t===void 0?"":` for ${Ee(t)} ${ee}`}`:`sell${o===void 0?"":` ${o>=100?"all":o===50?"half":`${Number(o.toFixed(2))}%`} of it`}`,span:e=>e<.25?"a few hours":e<.75?"about half a day":e<1.5?"about a day":e<13.5?`about ${Math.round(e)} days`:`about ${Math.round(e/7)} weeks`,takes:e=>e>oo?"At this pace, that takes more than a month. A smaller amount is hidden sooner.":`At a guess, that takes ${ye.span(e)}.`,hardIn:e=>e>oo?"At this pace, it takes more than a month until it is hard to tell. A smaller amount is hidden sooner.":`It should be hard to tell in ${ye.span(e)}.`,shortened:"Practice is shortened. A real trade takes about a minute.",stock:e=>`A token, not the share itself. Anoma says that ${e===1?"each is backed by one real share, kept by a custodian":"real shares, kept by a custodian, stand behind it"}.${e===1?"":` Going by its contract, one of these stands for ${e} shares.`}`,when:e=>{const t=`${Ie(e.hour)}:${Ie(e.minute)}`;return e.every==="day"?`every day around ${t}`:e.every==="week"?`every ${ya[e.weekday??1]} around ${t}`:`every month on the ${ga(e.monthday??1)} around ${t}`},eye:{able:({paid:e},t,o)=>{const n=e?.symbol===ee;return t?`At most ${t} other ${t===1?"person":"people"} can have ${o?"had ":""}${n?`that much ${ee}`:"this much of the coin"} in AnomaPay.`:n?`All other users together ${o?"had":"have"} less ${ee} than this in AnomaPay.`:`Nobody else ${o?"had":"has"} this much of the coin in AnomaPay.`},tips:{wait:"Wait after each deposit. Once is enough, not before every trade.",round:"Trade round amounts such as 5, 10, 25 or 50.",small:"Keep amounts small. The smaller they are, the more others have as much, and the sooner you are hidden.",other:"Do not sell or send exactly what you bought, or exactly half of it.",once:"Put money in at once, not in many small parts. Each deposit stays a piece of its own, and everyone can see how many pieces a trade uses.",common:"Choose coins that other users have in AnomaPay, too.",back:"Never send money back to the wallet it came from."},verdict:e=>e.about==="now"?`If you trade ${so(e)} now, ${{easy:"a stranger could easily link it to you",possible:"a stranger could narrow it down to a few people",hard:"time and amount alone would hardly give you away"}[e.level]}.`:ye.eye.done[e.about][e.level],done:{trade:{easy:"A stranger could easily link your last trade to you.",possible:"A stranger could narrow your last trade down to a few people.",hard:"Going by time and amount, your last trade is hard to link to you."},payment:{easy:"A stranger could easily link your last payment to your deposit.",possible:"A stranger could narrow your last payment down to a few deposits.",hard:"Going by time and amount, your last payment is hard to link to your deposit."}},ask:e=>e.about==="now"?`If you traded ${so(e)} now, could a stranger link it to you?`:e.about==="trade"?"Could a stranger link your last trade to you?":"Could a stranger link your last payment to your deposit?",level:{easy:"Yes, easily.",possible:"They could narrow it down to a few people.",hard:"Hardly, going by time and amount."},head:{easy:"Easy to link to you.",possible:"It can be narrowed down to a few people.",hard:"Hard to link to you."},still:{easy:"Still easy to link to you.",possible:"Still, it can be narrowed down to a few people.",hard:"Hard to link to you."},clue:({earlier:e,tie:t})=>{const o=e.kind==="in"?"came in":Ve(e)==="buy"?"you bought":"the sale brought";switch(t.clue){case"most":return t.able?`at most ${t.able} other${t.able===1?"":"s"} there could have had this much`:"nobody else there had this much";case"number":return t.part==="rest"?`all that was left ${e.kind==="in"?"of what came in":"after an earlier trade"}`:`${{1:"exactly as much as",.75:"three quarters of what",.5:"half of what",.25:"a quarter of what"}[t.part]} ${o}`;case"size":return`about as much as ${o}`;case"pieces":return`paid with ${t.pieces} pieces of money at once`;case"coin":return"the same coin as in an earlier trade";default:return`${pt(t.minutes)} after ${{in:"the deposit",trade:"another trade",out:"a payment"}[e.kind]}${t.clue==="alone"?", and nobody else moved this much in between":""}`}},why:(e,t=!1)=>{const o=ao(e);return(t?ye.eye.since(e):ye.eye.reason(e))+(o?` ${ye.eye.inside[o]}`:"")},since:({about:e,way:[t]})=>{const[o,n]=[e!=="now",pt(t.tie.minutes)],s=t.tie.clue==="soon"?"only ":"";return`${o?`It came ${s}${n} after the money went in.`:`The money went in ${s}${n} ago.`}${t.tie.clue==="crowd"?` It could ${o?"have been":"be"} any of them.`:""}`},inside:{in:"If your money came from another AnomaPay account, a stranger cannot see that it came in.",out:"If the money went to another AnomaPay account, a stranger cannot see that it left.",both:"If the money only went between AnomaPay accounts, a stranger cannot see that."},reason:e=>{const{about:t,unsure:o,within:n,way:[s,...a]}=e;if(!s)return n?"Your money came from another AnomaPay account. When it was put into that one cannot be seen from here.":"I have not seen money come in, so I cannot compare.";const{earlier:r,later:i,tie:c}=s,l=t!=="now",d=pt(c.minutes),y=l?"In between, other users put in or spent this much":"Since the money went in, other users have put in or spent this much";if(c.clue==="crowd")return`${y} ${zt(c.others)}. It could ${l?"have been":"be"} any of them.`;if(r.kind==="trade"&&i.kind==="out"&&t==="trade")return c.clue==="number"||c.clue==="size"||c.clue==="most"?`What it brought was paid out${o.includes("out")?"":" to an address"} afterwards.`:`${d} later money was paid out${o.includes("out")?"":" to an address"}.`;if(a.length||r.kind!=="in"){const M=`that ${r.kind==="in"?"deposit":r.kind==="out"?"payment":Ve(r)==="buy"?"purchase":"sale"} ${a.every(x=>x.tie.level==="easy")?"is easy to link to you":"can be narrowed down to a few people"}`;return c.clue==="most"?`${ye.eye.able(i,c.able,l)} ${c.able?We(M):`So everyone can tell that ${ye.eye.same(s)}, and ${M}`}.`:`It ${l?"was":"would be"} ${ye.eye.clue(s)}, and ${M}.`}switch(c.clue){case"most":return`${ye.eye.able(i,c.able,l)} Waiting does not help against that${i.paid?.symbol===ee?", a smaller amount does":""}.`;case"number":return`It ${l?"took":"would take"} ${ye.eye.clue(s)}. A number like that can be found again, however long you wait.`;case"soon":return l?`It came only ${d} after the money went in.`:`The money went in only ${d} ago.`;case"alone":return l?`It came ${d} after the money went in, and as far as I can count, no other user put in or spent this much in between.`:`The money went in ${d} ago, and as far as I can count, no other user has put in or spent this much since.`;case"pieces":return`It ${l?"was":"would be"} ${ye.eye.clue(s)}. Everyone can see how many, and three or more are rare.`;case"few":return c.others===void 0?`How many other users ${l?"had this much in between":"have shown since then that they have this much"} is not known right now.`:`${y} only ${zt(c.others)}.`;default:return`It ${l?"was":"would be"} ${ye.eye.clue(s)}, and that is a hint.`}},more:e=>e===1?"One other trade is easy to link to you.":`${e} other trades are easy to link to you.`,same:e=>({sold:"buyer and seller are the same person",traded:"both trades are by the same person",sent:"the payment and that trade are by the same person"})[ba(e)],twin:e=>`${e.tie.clue==="most"?ye.eye.able(e.later,0,!1).slice(0,-1):`This is ${ye.eye.clue(e)}`}, so everyone can tell that ${ye.eye.same(e)}.`,short:e=>{const{level:t,way:o,twin:n}=e,s=n&&t!=="easy"?ye.eye.twin(n):"",[a]=o;if(!a)return[s,""];const r=ye.eye.head[t];return t==="hard"?[r,s?`But ${tn(s)}`:""]:[r,[ye.eye.provided(e),s||ye.eye.brief(a)].filter(Boolean).join(" ")]},provided:e=>{const t=ao(e);return t?{in:"Only if your money came from an ordinary address.",out:"Only if the money went to an ordinary address.",both:"Only if ordinary addresses were at the other end."}[t]:""},brief:e=>{const{earlier:t,later:o,tie:n}=e;return n.clue==="most"?ye.eye.able(o,n.able,!1):t.kind!=="in"||n.clue==="number"||n.clue==="size"?`${We(ye.eye.clue(e))}.`:n.clue==="pieces"?`It is ${ye.eye.clue(e)}, and few do that.`:n.clue==="soon"?`The money went in only ${pt(n.minutes)} ago.`:n.clue==="alone"?"No other user has put in or spent this much since the money went in.":n.others===void 0?"Other users since then cannot be counted right now.":`Since the money went in, other users have put in or spent this much only ${zt(n.others)}.`},unreal:e=>`If this were real money${e===void 0?"":`, put in ${pt(e)} ago`}:`,supposed:(e,t)=>`${ye.eye.unreal(t)} ${tn(e)}`}},Vn=({paid:e},t)=>e?.symbol===ee?`다른 이용자들이 AnomaPay에 넣어 둔 ${ee}를 다 합쳐도 이보다 ${{now:"적습니다.",then:"적었습니다.",so:"적어서"}[t]}`:`이 코인을 이만큼 가진 다른 이용자가 AnomaPay에 ${{now:"없습니다.",then:"없었습니다.",so:"없어서"}[t]}`,ke={b:{waitCrowd:"더 잘 숨을 때 알림 받기",keepSome:"거의 전부 팔기",pass:e=>e===1?"일주일 뒤로 건너뛰기":`${e}주 뒤로 건너뛰기`},over:{trade:(e,t)=>`지금 한도는 한 번에 ${e}인데, 이번 주문은 ${t}입니다.`,day:(e,t,o)=>`지금 한도는 하루에 ${e}입니다. 오늘 이미 ${t}를 썼고, 이번 것까지 하면 ${o}가 됩니다.`},later:({side:e,amount:t,share:o})=>e==="buy"?`${t===void 0?"":`${Ee(t)} ${ee}로 `}구매`:`${o===void 0?"":`${o>=100?"전부":o===50?"절반":`${Number(o.toFixed(2))}%`} `}판매`,span:e=>e<.25?"몇 시간":e<.75?"12시간쯤":e<1.5?"하루쯤":e<13.5?`${Math.round(e)}일쯤`:`${Math.round(e/7)}주쯤`,takes:e=>e>oo?"지금 같아서는 한 달 넘게 걸립니다. 금액이 작으면 더 빨리 숨습니다.":`어림잡아 ${ke.span(e)} 걸립니다.`,hardIn:e=>e>oo?"지금 같아서는 남이 알기 어려워지기까지 한 달 넘게 걸립니다. 금액이 작으면 더 빨리 숨습니다.":`${ke.span(e)} 뒤면 남이 알기 어려워질 것입니다.`,shortened:"연습이라 짧게 줄였습니다. 진짜 거래는 1분쯤 걸립니다.",stock:e=>`주식 그 자체가 아니라 토큰입니다. Anoma의 설명으로는 ${e===1?"토큰마다 진짜 주식 한 주를":"진짜 주식을"} 수탁 기관이 보관합니다.${e===1?"":` 컨트랙트에 따르면 이 토큰 하나가 ${e}주입니다.`}`,when:e=>{const t=`${Ie(e.hour)}:${Ie(e.minute)}`;return e.every==="day"?`매일 ${t}쯤`:e.every==="week"?`매주 ${wa[e.weekday??1]} ${t}쯤`:`매달 ${e.monthday??1}일 ${t}쯤`},eye:{able:(e,t,o)=>`${o?"그때 ":""}${t?`AnomaPay에 ${e.paid?.symbol===ee?`${ee}를`:"이 코인을"} 이만큼 ${o?"가지고 있던":"가진"} 다른 이용자는 많아야 ${t}명입니다.`:Vn(e,o?"then":"now")}`,tips:{wait:"입금하면 좀 두었다가 거래하세요. 거래할 때마다가 아니라 입금할 때마다 한 번입니다.",round:"5, 10, 25, 50처럼 딱 떨어지는 수로 거래하세요.",small:"금액을 작게 하세요. 작을수록 그만큼 가진 사람이 많아서 빨리 숨습니다.",other:"팔거나 보낼 때, 산 수량 그대로나 딱 절반은 피하세요.",once:"여러 번 나누지 말고 한 번에 입금하세요. 입금할 때마다 돈 조각이 하나씩 생기고, 거래 하나에 몇 조각을 썼는지는 남에게 보입니다.",common:"다른 이용자들도 AnomaPay에 가지고 있는 코인을 고르세요.",back:"돈이 온 지갑으로는 되돌려 보내지 마세요."},verdict:e=>e.about==="now"?`지금 ${so(e)}를 ${{easy:"거래하면 누가 했는지 남이 쉽게 알 수 있습니다",possible:"거래하면 누가 했는지 남이 몇 사람으로 좁힐 수 있습니다",hard:"거래해도 시각과 금액만으로는 누가 했는지 알기 어렵습니다"}[e.level]}.`:ke.eye.done[e.about][e.level],done:{trade:{easy:"마지막 거래는 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"마지막 거래는 누가 했는지 남이 몇 사람으로 좁힐 수 있습니다.",hard:"마지막 거래는 시각과 금액만으로는 누가 했는지 알기 어렵습니다."},payment:{easy:"마지막 송금은 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"마지막 송금은 누가 했는지 남이 몇 사람으로 좁힐 수 있습니다.",hard:"마지막 송금은 시각과 금액만으로는 누가 했는지 알기 어렵습니다."}},ask:e=>e.about==="now"?`지금 ${so(e)}를 거래하면 누가 했는지 남이 알 수 있을까요?`:`마지막 ${e.about==="trade"?"거래를":"송금을"} 누가 했는지 남이 알 수 있을까요?`,level:{easy:"네, 쉽게 알 수 있습니다.",possible:"몇 사람으로 좁힐 수 있습니다.",hard:"시각과 금액만으로는 알기 어렵습니다."},head:{easy:"누군지 남이 쉽게 알 수 있습니다.",possible:"누군지 남이 몇 사람으로 좁힐 수 있습니다.",hard:"누군지 남이 알기 어렵습니다."},still:{easy:"그래도 누군지 남이 쉽게 알 수 있습니다.",possible:"그래도 누군지 남이 몇 사람으로 좁힐 수 있습니다.",hard:"누군지 남이 알기 어렵습니다."},clue:({earlier:e,tie:t})=>{const o=e.kind==="in"?"들어온 금액":Ve(e)==="buy"?"산 수량":"판매 금액",n=o==="산 수량"?"수량":"금액";switch(t.clue){case"most":return t.able?`이만큼 가진 다른 이용자는 많아야 ${t.able}명`:"이만큼 가진 다른 이용자가 없음";case"number":return t.part==="rest"?`${e.kind==="in"?"들어온 금액에서":"앞선 거래 뒤"} 남은 것 전부`:`${o}${{1:" 그대로",.75:"의 4분의 3",.5:"의 딱 절반",.25:"의 4분의 1"}[t.part]}`;case"size":return`${o}과 비슷한 ${n}`;case"pieces":return`돈 조각 ${t.pieces}개를 한 번에 씀`;case"coin":return"전에 거래한 것과 같은 코인";default:return`${{in:"입금",trade:"다른 거래",out:"송금"}[e.kind]} ${mt(t.minutes)} 뒤${t.clue==="alone"?", 그사이 이만큼 쓴 다른 사람 없음":""}`}},why:(e,t=!1)=>{const o=ao(e);return(t?ke.eye.since(e):ke.eye.reason(e))+(o?` ${ke.eye.inside[o]}`:"")},since:({about:e,way:[t]})=>{const[o,n]=[e!=="now",mt(t.tie.minutes)],s=t.tie.clue==="soon"?"겨우 ":"";return`${o?`돈이 들어가고 ${s}${n} 뒤였습니다.`:`돈이 들어간 지 ${s}${n} 됐습니다.`}${t.tie.clue==="crowd"?" 그중 누구일 수도 있습니다.":""}`},inside:{in:"다른 AnomaPay 계좌에서 온 돈이라면, 들어온 것이 남에게 보이지 않습니다.",out:"다른 AnomaPay 계좌로 보낸 돈이라면, 나간 것이 남에게 보이지 않습니다.",both:"AnomaPay 계좌끼리 주고받은 돈이라면 남에게 보이지 않습니다."},reason:e=>{const{about:t,unsure:o,within:n,way:[s,...a]}=e;if(!s)return n?"다른 AnomaPay 계좌에서 온 돈입니다. 그 계좌에 언제 들어갔는지는 여기서 알 수 없습니다.":"들어온 돈을 본 적이 없어서 비교할 수 없습니다.";const{earlier:r,later:i,tie:c}=s,l=t!=="now",d=mt(c.minutes),y=l?"그사이":"돈이 들어간 뒤로";if(c.clue==="crowd")return`${y} 다른 이용자가 이만큼 넣거나 쓴 일이 ${c.others}번 있었습니다. 그중 누구일 수도 있습니다.`;if(r.kind==="trade"&&i.kind==="out"&&t==="trade")return c.clue==="number"||c.clue==="size"||c.clue==="most"?`그 거래로 받은 돈이 그 뒤${o.includes("out")?"에":" 어떤 주소로"} 나갔습니다.`:`${d} 뒤에${o.includes("out")?"":" 어떤 주소로"} 돈이 나갔습니다.`;if(a.length||r.kind!=="in"){const M=`그 ${r.kind==="in"?"입금은":r.kind==="out"?"송금은":Ve(r)==="buy"?"구매는":"판매는"} 누가 했는지 남이 ${a.every(x=>x.tie.level==="easy")?"쉽게 알 수 있습니다":"몇 사람으로 좁힐 수 있습니다"}.`;return c.clue==="most"?`${ke.eye.able(i,c.able,l)} ${c.able?"":`그래서 ${ke.eye.same(s)}은 누구나 알 수 있고, `}${M}`:`${ke.eye.clue(s)}입니다. ${M}`}switch(c.clue){case"most":return`${ke.eye.able(i,c.able,l)} 기다려도 달라지지 않습니다.${i.paid?.symbol===ee?" 금액을 줄여야 합니다.":""}`;case"number":return`${ke.eye.clue(s)}입니다. 그런 숫자는 아무리 오래 기다려도 다시 찾아낼 수 있습니다.`;case"soon":return l?`돈이 들어가고 겨우 ${d} 뒤였습니다.`:`돈이 들어간 지 겨우 ${d} 됐습니다.`;case"alone":return l?`돈이 들어가고 ${d} 뒤였는데, 세어 보니 그사이 이만큼 넣거나 쓴 다른 이용자가 없습니다.`:`돈이 들어간 지 ${d} 됐고, 세어 보니 그 뒤로 이만큼 넣거나 쓴 다른 이용자가 없습니다.`;case"pieces":return`돈 조각 ${c.pieces}개를 한 번에 ${l?"썼습니다":"씁니다"}. 몇 개인지는 남에게 보이고, 세 개부터는 드뭅니다.`;case"few":return c.others===void 0?`${y} 이만큼 가진 다른 이용자가 얼마나 있었는지 지금은 알 수 없습니다.`:`${y} 다른 이용자가 이만큼 넣거나 쓴 일은 ${c.others}번뿐입니다.`;default:return`${ke.eye.clue(s)}이라서 단서가 됩니다.`}},more:e=>`다른 거래 ${e}건은 누가 했는지 남이 쉽게 알 수 있습니다.`,same:e=>({sold:"산 사람과 판 사람이 같다는 것",traded:"두 거래를 같은 사람이 했다는 것",sent:"그 거래를 한 사람이 보냈다는 것"})[ba(e)],twin:e=>{const t=ke.eye.clue(e);return`${e.tie.clue==="most"?Vn(e.later,"so"):`${t}${/전부$|그대로$/.test(t)?"라서":"이라서"}`}, ${ke.eye.same(e)}은 누구나 알 수 있습니다.`},short:e=>{const{level:t,way:o,twin:n}=e,s=n&&t!=="easy"?ke.eye.twin(n):"",[a]=o;if(!a)return[s,""];const r=ke.eye.head[t];return t==="hard"?[r,s?`다만 ${s}`:""]:[r,[ke.eye.provided(e),s||ke.eye.brief(a)].filter(Boolean).join(" ")]},provided:e=>{const t=ao(e);return t?{in:"보통 주소에서 온 돈일 때만 그렇습니다.",out:"보통 주소로 보낸 돈일 때만 그렇습니다.",both:"보통 주소와 주고받은 돈일 때만 그렇습니다."}[t]:""},brief:e=>{const{earlier:t,later:o,tie:n}=e;return n.clue==="most"?ke.eye.able(o,n.able,!1):t.kind!=="in"||n.clue==="number"||n.clue==="size"?`${ke.eye.clue(e)}입니다.`:n.clue==="pieces"?`돈 조각 ${n.pieces}개를 한 번에 씁니다. 그러는 사람은 드뭅니다.`:n.clue==="soon"?`돈이 들어간 지 ${mt(n.minutes)}밖에 안 됐습니다.`:n.clue==="alone"?"돈이 들어간 뒤로 이만큼 넣거나 쓴 다른 이용자가 없습니다.":n.others===void 0?"그 뒤로 다른 이용자가 얼마나 있었는지 지금은 알 수 없습니다.":`돈이 들어간 뒤로 다른 이용자가 이만큼 넣거나 쓴 일은 ${n.others}번뿐입니다.`},unreal:e=>`${e===void 0?"":`${mt(e)} 전에 넣은 `}진짜 돈이라면:`,supposed:(e,t)=>`${ke.eye.unreal(t)} ${e}`}},ve={en:ye,ko:ke},$a={maxPerTrade:100,maxPerDay:300,stopLossPct:10,takeProfitPct:50},ro={maxPerTrade:[30,50,100,300],maxPerDay:[100,300,500,1e3],stopLossPct:[5,10,20,30],takeProfitPct:[20,50,100,200]},Qn=e=>e!==void 0&&Object.hasOwn(ro,e),ka=(e,t)=>Object.hasOwn(ro,e)&&(t===null||typeof t=="number"&&t>0&&(e==="stopLossPct"?t<100:t<=1e6));function Xi(e,t){const o=t.normalize("NFKC").trim().toLowerCase().replace(/(?<=\d),(?=\d{3}(?!\d))/g,""),[,n,s,a]=/^(?:[-+−]\s?)?(\$?)\s?(\d+(?:\.\d+)?)\s?(%|\$|usdt|usd|dollars?|bucks?|percent|pct|달러|불|퍼센트|프로)?$/.exec(o)??[];if(s===void 0)return;const r=a!==void 0&&/^(?:%|percent|pct|퍼센트|프로)$/.test(a);return(e==="maxPerTrade"||e==="maxPerDay"?r:n!==""||a!==void 0&&!r)?void 0:Number(s)}function Xn(e,t,o){const n=(s,a)=>a!==null&&s-a>.001;if(n(t,e.maxPerTrade))return{rule:"maxPerTrade",limit:e.maxPerTrade};if(n(o+t,e.maxPerDay))return{rule:"maxPerDay",limit:e.maxPerDay}}const Zn=1e-9,Zi=.05;function Ji(e,t,o){const n=[];for(const s of t){const a=o(s.symbol);if(a===void 0||s.amount<=0||s.cost<Zi)continue;const r=s.amount*a,i=(r/s.cost-1)*100,c={symbol:s.symbol,cost:s.cost,value:r,changePct:i};e.stopLossPct!==null&&!s.alerted&&i<=Zn-e.stopLossPct?n.push({line:"stop",...c}):e.takeProfitPct!==null&&!s.cheered&&i>=e.takeProfitPct-Zn&&n.push({line:"profit",...c})}return n}function ec(e,t,o){return t.flatMap(n=>{const s=o(n.symbol);if(s===void 0||n.cost<=0)return[];const a=(n.amount*s/n.cost-1)*100;return n.alerted&&a>-(e.stopLossPct??0)/2?[{symbol:n.symbol,line:"stop"}]:n.cheered&&a<(e.takeProfitPct??0)/2?[{symbol:n.symbol,line:"profit"}]:[]})}function At(e,t){const o=e.filter(a=>a.symbol!==t.symbol),n=e.find(a=>a.symbol===t.symbol)??{symbol:t.symbol,amount:0,cost:0};if(t.side==="buy")return[...o,{symbol:t.symbol,amount:n.amount+t.amount,cost:n.cost+t.cash,alerted:!1,cheered:!1}];const s=Math.max(0,n.amount-t.amount);return s<=n.amount*1e-9?o:[...o,{...n,amount:s,cost:n.cost*(s/n.amount)}]}const vo=e=>e==="handed"||e==="going"||e==="sent"||e==="unknown",va=10*6e4,tc={account:void 0,cash:0,trail:void 0,syncedAt:void 0,extent:void 0,waitingTold:void 0,going:void 0,waitForCrowd:void 0,waitLonger:void 0,putOff:void 0,unsaid:void 0},oc=50,nc=7*864e5;class sc{data={users:{},orders:{}};leaving=[];save(){}settle(){}wasOff(t){return!1}erase(){return!0}meet(t){const o=this.person(t);return this.has(t)||(this.data.users[String(t)]=o,this.save()),o}user(t){return this.person(t)}person(t){return(this.has(t)?this.data.users[String(t)]:void 0)??{id:t,rules:{...$a},cash:0,positions:[],spent:[]}}update(t,o){const n=this.person(t);return o(n),this.has(t)&&this.save(),n}touch(t,o){o(this.person(t))}has(t){return Object.hasOwn(this.data.users,String(t))}whenLeaving(t){this.leaving.push(t)}remove(t){delete this.data.users[String(t)];for(const o of Object.values(this.data.orders))o.userId===t&&delete this.data.orders[o.id];for(const o of this.leaving)o(t);return this.erase()}dropAccount(t){for(const o of Object.values(this.data.orders))o.userId===t&&!o.practice&&delete this.data.orders[o.id];return Object.assign(this.person(t),tc,{positions:[]}),this.erase()}users(){return Object.values(this.data.users)}putOrder(t){if(!this.has(t.userId))return;this.data.orders[t.id]=t;const o=Object.values(this.data.orders).filter(n=>n.userId===t.userId&&n.id!==t.id).sort((n,s)=>s.createdAt-n.createdAt);for(const{id:n}of o.slice(oc-1))delete this.data.orders[n];this.save()}dropOldOrders(t){const o=Object.values(this.data.orders).filter(n=>t-n.createdAt>nc);if(o.length){for(const{id:n}of o)delete this.data.orders[n];this.save()}}order(t){return Object.hasOwn(this.data.orders,t)?this.data.orders[t]:void 0}count(t,o=1){this.data.counts={...this.data.counts,[t]:this.counted(t)+o}}counted(t){return this.data.counts?.[t]??0}get settings(){return this.data.settings}keepSettings(t){this.data.settings=t,this.save()}awaits(t){return(this.user(t).going??[]).some(o=>vo(o.state))}pending(t){return Object.values(this.data.orders).filter(o=>o.userId===t&&o.status==="pending")}updateOrder(t,o){this.order(t)&&(o(this.data.orders[t]),this.save())}}const ac=()=>js(9),Aa=()=>js(4),In=(e,t)=>({buttons:[[e,t]],yes:e.data,no:t.data}),Sa=e=>[...e].reduce((t,o)=>t+(/\p{Script=Hangul}|\p{Extended_Pictographic}/u.test(o)?2:1),0);function on(e){const t=[];for(const o of e){const n=t.at(-1);n?.length===1&&[...n,o].every(s=>Sa(s.text)<=18)?n.push(o):t.push([o])}return t}const rc=(e,t)=>Array.from({length:Math.ceil(e.length/t)},(o,n)=>e.slice(n*t,(n+1)*t)),xa=(e,t)=>Promise.race([Promise.resolve(t).catch(()=>{}),new Promise(o=>void setTimeout(()=>o(void 0),e).unref?.())]),nt=va/6e4,st=e=>`██████ (${e})`,se=e=>`${Ee(e)} USDT`,re=e=>X(e.shelf==="stock"?`${e.name} (${e.symbol})`:e.short===e.name?e.short:`${e.name} (${e.short})`),io=(e,t)=>X(go(e,t)),co=e=>Sa(fe(e))>12?e.short:fe(e),Ta=e=>e.slice(0,3).map(t=>X(fe(t))).join(", "),Me=e=>`${Ze.cash(e)} USDT`,lo=(e,t)=>X(`${Ze.amount(e)} ${t.short}`),at=e=>se(Math.ceil(e*100*(1-1e-12))/100),Et=e=>e<.02?Number((e*100).toPrecision(2)):Math.round(e*100),ze=e=>Be(Math.abs(e)).replace("+",""),Pa=(e,{symbol:t})=>/\d/.test(e)||["en","ko"].flatMap(o=>[t,He(t,o).short,He(t,o).name]).some(o=>e.toLowerCase().includes(o.toLowerCase())),uo={en:"My disk does not take the change at the moment, so an older copy is still there. I try again every minute until it is gone.",ko:"지금 제 디스크에 쓸 수가 없어서 예전 사본이 아직 남아 있습니다. 지워질 때까지 1분마다 다시 해 보겠습니다."},rt={en:e=>`1. In the wallet: Settings → Manage accounts → Open another account.
2. Open ${e?"the old one":"this one"} again: Settings → Other accounts on this phone.
3. Press “Send”, choose “My other account on this phone” and send everything, coin by coin.`,ko:e=>`1. 지갑에서 설정 → 계좌 관리 → 새 계좌 하나 더 만들기를 누르세요.
2. 설정 → 이 폰의 다른 계좌에서 ${e?"전에 쓰던":"이"} 계좌를 다시 여세요.
3. “보내기”를 누르고 “이 폰의 내 다른 계좌”를 골라, 코인을 하나씩 전부 보내세요.`},ic=300*864e5,nn=(e,t,o,n=e)=>jt(o,{timeZone:t,...n-e>ic&&{year:"numeric"},month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(e),cc=(e,t,o,n)=>t?nn(e,t,o,n):`<tg-time unix="${Math.floor(e/1e3)}" format="Dt">${nn(e,"UTC",o,n)} UTC</tg-time>`,lc=(e,t,o)=>jt(o,{timeZone:t,timeZoneName:"long"}).formatToParts(e).find(n=>n.type==="timeZoneName").value,ho={en:`

Try <code>buy $10 PEPE</code>, <code>sell all PEPE</code> or <code>balance</code>.`,ko:`

<code>페페 10달러 사</code>, <code>페페 전부 팔아</code>, <code>잔고</code>처럼 보내 보세요.`},Ke=({paid:e,got:t})=>`${We(X(e))} → ${X(t)}`,Ue={b:{...ve.en.b,tryIt:"🧪 Try it with pretend money",openReal:"Open a real account",otherLang:"한국어",buy:"Buy",sell:"Sell",balance:"Balance",eye:"What others see",alerts:"Price alerts",plans:"Scheduled buys",add:"Deposit",out:"Send",more:"More",settings:"Settings",help:"Help",wallet:"Open my wallet",menu:"← Menu",back:"← Back",practiceOn:"🧪 Practice",practiceOff:"Leave practice",topUp:"+100 pretend USDT",approve:"Approve",approveOnPhone:"Approve in my wallet",cancel:"Cancel",again:"Try again",words:"Write down my 24 words",moveIn:"Move it into my hidden account",openDeposit:"Open the deposit screen",openSend:"Open the send screen",eyeOnPhone:"Open in my wallet",search:"Find my address",publicRecord:"Public record",chart:"Chart",sellAll:"Sell all",sellHalf:"Sell half",keep:"Keep it",skip:"Skip this time",buyNow:"Buy now",onceMore:"Buy once more",stopPlan:"Delete this schedule",alertMe:"Alert me instead",newAlert:"+ New alert",newPlan:"+ New scheduled buy",memes:"Memecoins",stocks:"Stocks",coins:"Coins",all:"All",most:"Nearly all",tradeList:"What can I trade?",changeLimit:"Change my limits",lines:"When a coin falls or rises",perTrade:"Per buy",perDay:"Per day",fall:"When it falls",rise:"When it rises",noLimit:"No limit",off:"Off",cover:"Cover amounts",uncover:"Show amounts openly",stopWaiting:"Stop waiting",waitMore:"Tell me again then",putOff:"Open the order I put off",notNow:"Not now",wasMe:"It was me",notMe:"That was not me",forget:"Delete everything",myData:"Delete my data",yes:"Yes, that is right",no:"No",up:e=>`Up ${e}%`,down:e=>`Down ${e}%`,claudeNow:"Ask Claude",claudeNo:"No, thanks",claudeOn:"Let Claude help",claudeOff:"Stop asking Claude",questions:"Questions",moreQuestions:"More questions",history:"Open my history"},buyFor:e=>`Buy for ${se(e)}`,planFor:e=>`Schedule ${se(e)}`,practiceTag:`🧪 <i>Practice</i>

`,start:(e,t,o)=>`<b>Everyone sees the trade. Not who made it.</b>

You trade ${t} memecoins, ${o} stock tokens, gold and other coins on BNB Chain. It happens inside AnomaPay, so your wallet address is not in the public record. If a stranger could still guess that it was you, I say so before you approve.

What it costs you is time: a minute per trade, and new money should rest before you trade with it. I tell you how long.`+(e?`

<i>This copy of the bot runs in practice mode only.</i>`:""),noAccount:"You have no account here yet. Open a real one, or try it with pretend money first.",practiceOn:e=>`🧪 <b>Practice is on</b>

You have ${Ze.cash(e)} pretend USDT. Prices are real, the money is not, and nothing is really bought or sold.

Tap a coin to buy it, or type <code>buy $10 PEPE</code>.`,weeksPassed:e=>`⏩ <b>${e===1?"A week has":`${e} weeks have`} passed</b>, in practice only.

`,practiceToppedUp:e=>`You now have ${Ze.cash(e)} pretend USDT.`,practiceOff:"Practice is off. Your pretend money stays where it is: send <code>practice</code> to go back.",code:e=>`🔗 <b>Your number</b>: <code>${e}</code>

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

<i>Unofficial and open source, not made by Anoma, AnomaPay, Binance or Telegram. The bot takes no fee; AnomaPay does.</i>`,unclear:`I did not understand that.${ho.en}`,noWord:e=>`“${X(e)}” is not a coin on AnomaPay’s list, and not a word I know.${ho.en}`,noAddress:(e,t)=>`${X(e)} is not the address of a coin on AnomaPay’s list, so there is nothing to trade there.${t?`

If it belongs to somebody you want to pay, open “Send” in your wallet and paste it.`:""}`,noLink:"I do not know the coin behind that link, so it is probably not on AnomaPay’s list. To be sure, type its name.",noToken:e=>`${e?`“${X(e)}” is not`:"That is not"} on AnomaPay’s list, so it cannot be traded there.`,notTradable:e=>`${X(e)} can be held and sent inside AnomaPay, but not traded there right now.`,cashToken:"USDT is the money you trade with. Which coin would you like to buy or sell?",noAmount:"How much? For example <code>buy $10 PEPE</code> spends 10 USDT, and <code>alert PEPE -10%</code> waits for a 10% fall.",oneAtATime:`One order at a time, please: one coin, bought with USDT or sold for USDT.

For example <code>sell all PEPE</code>, and when that is done <code>buy $20 Tesla</code>.`,onlyUsdt:"All amounts are in USDT. One USDT is about one dollar, so <code>buy $10 PEPE</code> spends about 10 dollars.",onlyTimes:`I can ask you to buy one coin for a fixed amount, every day, every week or every month (from the 1st to the 28th). Nothing else runs on a schedule.

<code>buy $5 BNB every day at 9</code>
<code>buy $20 Tesla every Monday at 8pm</code>
<code>buy $50 gold every month on the 15th</code>`,alone:"I never trade by myself. I can tell you when a price is reached, and then you decide. Type for example <code>alert BNB above 1000</code>.",unsure:e=>`<b>Did I read that right?</b>

${e}`,wish:{buy:(e,t)=>`Buy ${re(e)} for ${se(t)}`,sell:(e,t)=>`Sell ${t>=1?"all":`${Number((t*100).toFixed(1))}%`} of your ${re(e)}`},oddWords:e=>`

Words I do not know: ${e.slice(0,5).map(t=>`“${X(t.slice(0,30))}”`).join(", ")}`,readByClaude:`

<i>I could not read your sentence, so Claude read it for me.</i>`,claudeToo:`

<i>I asked Claude as well. That did not help.</i>`,claudeAsk:`

May I ask Claude, an AI made by Anthropic, when I cannot read a sentence? Only that sentence goes there, exactly as you typed it, without your name or account. You can change this under Help.`,claudeOn:e=>`From now on I ask Claude when I cannot read a sentence.${e?" Please type yours again.":""}`,claudeOff:"All right. Nothing you type goes to Claude.",helpClaude:e=>`

<blockquote expandable><b>${e?"A sentence I cannot read goes to Claude":"May a sentence I cannot read go to Claude?"}</b>
Claude is an AI made by Anthropic. ${e?"Only that sentence goes there":"If you allow it, only that sentence goes there"}, just as you typed it, without your name or account. What looks like secret words, a key or an address never does.</blockquote>`,typedYes:e=>`Please press “${e}” below. A typed yes does not count, so that nothing happens by mistake.`,typedYesTo:"If something is waiting for your yes, please press its button. A typed yes does not count, so that nothing happens by mistake.",nothingOpen:`No order is waiting, so nothing will be traded.

Price alerts and scheduled buys can be stopped in their lists.`,tooLate:"It is already on its way and cannot be stopped. I will tell you here when it is done.",thanks:"You are welcome.",secret:(e,t,o)=>`🔒 <b>That looked like ${e==="words"?"secret words":"a secret key"}. ${t?"I deleted your message":"Please delete your message"}${o?"s":""}${t?"":" now"}</b>

I kept nothing. But chats with bots pass through Telegram’s servers, so ${e==="words"?"they":"it"} may no longer be secret.${e==="key"?`

If it was only the number of a transaction, all is well.`:""}

<b>If ${e==="words"?"they belong":"it belongs"} to an account of yours, move your money to a new one:</b>
${rt.en(!0)}

Type such a secret only in the wallet itself. I never ask for it.`,maybeWords:`I did not understand that. Try <code>buy $10 PEPE</code> or <code>balance</code>.

If these were secret words of an account, delete your message now and type them only in the wallet itself. I passed nothing on.`,oldButton:"That button no longer works.",pressIt:"Please press this button. Typing it does not open anything.",tooFast:"That was a lot at once. Please try again in a few seconds.",onlyText:"I can only read text. Type for example <code>buy $10 PEPE</code>, or tap Menu.",yourId:e=>`Your Telegram ID is <code>${e}</code>. If you run this bot, put it into OPERATOR_CHAT_ID to be told when something breaks.`,questions:`<b>Questions</b>

Tap one, or just type yours.`,asks:{what:"What is this bot?",instead:"Why not AnomaPay’s app?",private:"Is it private?",wait:"When should I trade?",safe:"Is my money safe?",words:"If I lose my phone",cost:"What does it cost?",time:"How long it takes",where:"Who can use it?",gone:"If it all stops",stocks:"Are stocks real?",advice:"What should I buy?",history:"My history"},answers:{what:`<b>What is this bot?</b>

A trading bot that does not give away who trades. Your trades run inside AnomaPay, a private payment system by Anoma: everyone can see them in the public record, but not whose they are. Each time I tell you how well you are hidden, and I speak first when a price moves.

I am unofficial and open source, not made by Anoma, AnomaPay, Binance or Telegram. All of the code is public:
${Ge.replace("https://","")}`,instead:`<b>Why not AnomaPay’s own app?</b>

You can trade privately there, too. Here you also hear, before you approve, how easily a stranger could tell that the trade is yours, and what would hide you better. I watch your hidden balance and speak first. And an order is one line of chat.

Your account from there does not open here. But you can send money from it to your AnomaPay address here (in the wallet’s settings), and a stranger sees nothing of that.`,private:`<b>Can others tell that it was me?</b>

Not from the public record. It shows which coin, how much and when, but not who.

They can still guess, for example when you trade right after your money came in. “What others see” tells you how easy that is.

AnomaPay’s servers see each trade and your IP address, but get no name. I see your balance and your trades, to warn you in time. Telegram could read this chat.`,wait:`<b>Why wait, and how long?</b>

Everyone can see your deposit and its time. A trade minutes later looks like yours. Once other users have put in or spent as much in between, it could be one of theirs, too. So a small trade is hidden sooner than a large one.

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

If AnomaPay stops: you cannot trade or take money out with me until it runs again. In November 2026 it froze accounts for a time while a fault was being repaired. Put in only what you can wait for.`,stocks:`<b>Are the stock tokens real shares?</b>

Not the share itself: what you hold is a token. Anoma says that each is backed by one real share, kept by a custodian. Only a Sandisk token stands for eight.

You buy and sell them here like any coin: for USDT, and without your address in the record.`,advice:`<b>What should I buy?</b>

That is for you to decide. I give no advice, and I do not know where a price goes.

I can show you what there is to trade, and tell you when a price moves.`,history:`<b>Where is my history?</b>

In the wallet, under “History”: every deposit, payment and trade, with its time.

For your own records, or for taxes, you can copy it there as a table.`},aboutCoin:(e,t)=>`${e.emoji} <b>${re(e)}</b>
${t===void 0?"No price at the moment":`Price now ${ue(t)} USDT`}

${e.shelf==="stock"?`${ve.en.stock(e.shares)}

`:""}I can tell you the price, and when it moves. Whether it is worth buying is for you to decide.`,list:(e,t,o)=>`<b>What you can trade</b>

<b>Memecoins</b>
${e}

<b>Stock tokens</b>
${t}

<b>Coins</b>
${o}

You buy and sell everything with USDT on BNB Chain.`,pickCoin:e=>`<b>What would you like to buy${e===void 0?"":` for ${se(e)}`}?</b>
Tap one, or paste the contract address of a coin.`,pickAlertCoin:"🔔 <b>Which coin should I watch?</b>",pickWay:(e,t)=>`${e.emoji} <b>${re(e)}</b>

Shall I tell you when it has risen by ${t}%, or when it has fallen by ${t}%?`,pickAlertLine:(e,t)=>`${e.emoji} <b>${re(e)}</b>
Price now ${ue(t)} USDT

How far must it move before I tell you? Tap one, or type a price or a percentage.`,pickPlanCoin:"🗓️ <b>What would you like to buy regularly?</b>",pickPlanAmount:e=>`${e.emoji} <b>${re(e)}</b>

How much each time? Tap an amount, or type your own.`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${se(t)} of ${re(e)}</b>

How often should I ask? For another time, type for example <code>buy $${Ee(t)} ${X(e.short)} every Friday at 21:30</code>.`,orMany:(e,t,o)=>`

I read ${Fe(t)} as USDT. ${Fe(t)} ${X(e.short)} would cost about ${se(o)}.`,soMany:(e,t,o)=>`

${Fe(t)} ${X(e.short)} would cost about ${se(o)}. I take orders in USDT${o/t<5?"":", and you can buy less than one"}.`,pickAmount:(e,t,o,n="")=>`${e.emoji} <b>${re(e)}</b>
${t===void 0?"":`Price now ${ue(t)} USDT
`}You have ${Me(o)} to spend${n}

How much would you like to spend? Tap an amount, or type your own. Round ones are common, so they stand out less.`,dayUsedUp:(e,t,o,n)=>`${e.emoji} <b>${re(e)}</b>${t===void 0?"":`
Price now ${ue(t)} USDT`}

Your limit is ${se(o)} per day, and you have spent ${se(n)} today. You can buy again tomorrow, or change the limit.`,pickSell:e=>`<b>What would you like to sell${e===void 0?"":e>=1?" all of":` ${Number((e*100).toFixed(1))}% of`}?</b>`,nothingToSell:"You have nothing to sell yet.",noneTraded:"What you have cannot be sold through me right now: it is not on my list of the coins that AnomaPay trades. It stays in your account. Your wallet has the newest list.",soMuch:(e,t)=>`

${e} is ${t>1?"more than you have":t<.001?"less than 0.1% of that":`about ${Et(t)}% of that`}.`,pickShare:(e,t,o,n="")=>`${e.emoji} <b>${re(e)}</b>
You have ${lo(t,e)}${o===void 0?"":`, worth ${Me(o)}`}${n}

How much would you like to sell? Tap one, or type for example 30%.

Exactly what you bought, or half of it, is easy to recognise, so I round the amount. Only “All” stays exact: to hide better, choose “Nearly all”.`,notHeld:e=>`You have no ${re(e)}.`,buyCard:(e,t,o,n,s)=>`<b>Buy ${re(e)} with ${se(t)}</b>

${e.emoji} about ${io(o,e)}
Price ${ue(n)} USDT

Nothing is bought until you approve${s?" in your wallet":""}. You have ${nt} minutes.`,sellCard:(e,t,o,n,s,a)=>`<b>Sell ${o>=1?"all":`${Et(o)}% of`} your ${re(e)}</b>

${e.emoji} ${io(t,e)}${o>=1?"":" (rounded)"}
💵 about ${se(n)}${s===void 0?"":`
${Be(s)} compared with what you paid`}

Nothing is sold until you approve${a?" in your wallet":""}. You have ${nt} minutes.`,paused:"AnomaPay has paused its service on BNB Chain for now. Your money is where it was. Please try again later.",noPrice:(e,t)=>t?`I have had no price for ${re(e)} since ${t}. Please try again later.`:`I could not get a price for ${re(e)} just now. Please try again in a moment.`,crumb:e=>`What you have of ${re(e)} is worth less than AnomaPay’s fee of about 0.03 USDT. A trade would leave nothing of it.`,tooLittle:(e,t)=>`You have ${Me(e)} to spend, and this order needs ${at(t)}.`,overTrade:(e,t)=>ve.en.over.trade(se(e),at(t)),overDay:(e,t,o)=>ve.en.over.day(se(e),se(t),at(o)),noOrder:"No order was made. ",noPlan:"Nothing was scheduled. ",orderGone:"I cannot find that order.",orderClosed:"That order is already closed.",orderExpired:`The ${nt} minutes are over and the price may have moved. Try again to get a new one.`,orderChanged:"Your balance or your limits changed after I showed this order, so it was not made.",approveOnPhone:"Real orders are approved in your wallet: press the button under the order.",cancelled:"Cancelled. Nothing was traded.",cancelledRest:"Cancelled. What you approved before that is already on its way, though, and cannot be stopped. I will tell you here when it is done.",sent:(e,t)=>`📨 <b>Your order is on its way</b>
${ce(Ue.step[t==="buy"?"buying":"selling"](e))}

AnomaPay is now hiding who traded. That takes about a minute. You can close the wallet: I will tell you here when it is done.`,unknownOutcome:(e,t,o)=>`⏳ <b>No result yet for your order</b>
${ce(Ue.step[t==="buy"?"buying":"selling"](e))}

<b>Please do not order it again.</b> It could happen twice. Your money is not lost: either the trade went through, or your account is as it was.

${o?"AnomaPay did take the order. I will tell you here as soon as I can see how it ended.":"The connection broke while the order was being sent to AnomaPay, so it may or may not have arrived. I keep checking and will tell you here how it turned out."}`,failed:(e,t,o)=>`⚠️ <b>Your ${t==="buy"?"purchase":"sale"} did not go through</b>
${ce(re(e))}${o?`

${Pa(o,e)?ce(X(o)):X(o)}`:""}`,step:{buying:e=>`Buying ${re(e)}`,selling:e=>`Selling ${re(e)}`,sending:e=>`Sending ${X(e)}`,adding:e=>`Moving ${X(e)} into your hidden account`},lost:(e,t,o=!1)=>`⚠️ <b>No sign of it after ${t} minutes</b>
${ce(e)}

${o?"It most likely did not go out. But a payment has no time limit and can still go out late, so look into the history in your wallet before you send it again.":"I treat it as not done and have stopped waiting. Your balance shows what you really have."}`,done:e=>`✅ <b>Your ${e==="buy"?"purchase":"sale"} is done</b>`,receipt:(e,t)=>ce(Ke(e)+(t===void 0?"":`, ${Be(t)} compared with what you paid`)),watched:(e,t)=>{const o=[e!==null&&`falls ${e}%`,t!==null&&`rises ${t}%`].filter(Boolean).join(" or ");return o&&`

🔔 I will tell you when it ${o}.`},cashLeft:(e,t)=>`
AnomaPay fee: ${ce(e)}
Left to spend: ${ce(Me(t))}`,inPublic:(e,t=!1,o="")=>`

👁️ ${e?"What others would see of a real trade":"What others see"}
<blockquote>Coin, amount, time: public
Trader: ${st("hidden")}${t?`
An ordinary bot: your address`:""}</blockquote>${o}${t&&e?`
<i>${ve.en.shortened}</i>`:""}`,chartNote:"<i>If you open the chart, DexScreener sees your IP address and which coin you look at.</i>",recordNote:"<i>If you open the public record, BscScan sees your IP address and which trade you look at.</i>",elsewhere:(e,t,o)=>`❓ <b>A ${e==="buy"?"purchase":"sale"} was made${o?" while I was off":""}. Was that you?</b>
${ce(Ke(t))} (fee included)

${o?Ue.whileOff:Ue.notThroughMe}`,swapped:(e,t)=>`❓ <b>Coins were swapped${t?" while I was off":""}. Was that you?</b>
${ce(Ke(e))} (fee included)

${t?Ue.whileOff:Ue.notThroughMe}`,whileOff:"I was not running at that time, so your wallet could not tell me about it. If that was you, all is well. <b>If not, press the button below.</b>",notThroughMe:"This was done with your account but not through me, perhaps on another device. If that was you, all is well. <b>If not, press the button below at once.</b>",wasMe:"All right. I keep watching.",notMe:`⚠️ <b>Then somebody else knows your 24 words. Move your money now.</b>

${rt.en()}`,arrived:(e,t,o,n)=>`💵 <b>Now in your hidden account</b>
${ce(se(e)+(Math.abs(t-e)<.01?"":`. You have ${Me(t)} to spend.`))}

👁️ ${n?"A stranger can see that this money came in. If you trade right away, that trade is":"If it came from an ordinary address, a stranger can see that. A trade right away is then"} easy to link to you. The longer the money rests and the smaller the trade, the harder it is to tell.`+(o?`

<b>Last of 3 steps:</b> your first trade. Shall I tell you when you are better hidden?`:""),arrivedCoin:(e,t)=>`📥 <b>${t==="nothing"?"An unknown coin":"A coin"} has arrived</b>
${ce(We(X(e)))}

`+{price:"To tell you about gain and loss, I count it as bought at the price of this moment.",name:"I could not get a price for it just now, so I cannot tell you about gain and loss.",nothing:"I cannot say what it is called, how much it is or what it is worth. If you do not know where it came from, leave it alone."}[t],sentOut:(e,t)=>`✅ <b>Your payment went through</b>
${ce(We(X(e)))}

👁️ ${t?"A stranger can see the amount and the address it went to. No record says that it came from you, but if the amount matches a deposit or a sale of yours, they can guess.":"A stranger cannot see who paid whom, or how much."}`,leftUnasked:(e,t)=>`${t?"❓ <b>Money was sent while I was off. Was that you?</b>":"⚠️ <b>Did you send this money?</b>"}

${ce(We(X(e)))} left your hidden account, and your wallet ${t?"could not tell me about it":"did not tell me about it"}. If you sent it yourself, all is well.

<b>If not, somebody else knows your 24 words. Move your money now.</b>
${rt.en()}`,waiting:e=>`📥 <b>Your deposit has arrived</b>

${ce(se(e))} is still at your deposit address, where everyone can see it. Move it into your hidden account on the next screen.`,deposit:`➕ <b>Deposit</b>

Open the deposit screen. Your deposit address stands only there. Do not trust an address that is written in a chat.

I tell you here when the money has arrived.`,depositPractice:"In practice you get pretend money instead of making a deposit. In a real account, the deposit screen would open here.",withdraw:`📤 <b>Send money</b>

You send from the wallet yourself: I cannot move money. Once you have put in the address, that screen says what others will see.`,withdrawPractice:`📤 <b>Send money</b>

You do this in the wallet. Pretend money does not really leave. Once you have put in an address, that screen says what others would see.`,balanceUnread:"I have not been able to read your balance yet. Please try again in a moment.",balance:(e,t,o,n,s)=>`💰 <b>${Me(e)}</b>${o?`
<i>without the coins that have no price right now</i>`:""}

${t.join(`
`)}${s?`

${s}`:""}

👁️ Others see: ${st("hidden")}${n?`

<i>Read ${n} minutes ago</i>`:""}`,soonBought:e=>`What you just bought (${X(fe(e))}) usually shows up here within a minute.`,soonSold:"The money from your sale usually shows up here within a minute.",cashLine:e=>`💵 Cash: ${Me(e)}`,holding:(e,t,o,n)=>`${e.emoji} ${X(fe(e))}: ${o===void 0?`${lo(t,e)} (no price right now)`:`${Me(o)}${n===void 0?"":`, ${Be(n)}`}`}`,nameless:e=>`${e.emoji} ${e.short}: not on my list of coins, so I cannot say how much it is`,eye:{...ve.en.eye,but:e=>`Even so: ${tn(e)}`,title:"👁️ <b>What others see</b>",nothing:"Nothing about you is public yet.",estimate:"<i>This is a rule of thumb and can be wrong.</i>",canFind:"What a stranger can find",couldFind:"With real money, a stranger could find",line:(e,t)=>`
• ${e}  ${t}`,in:(e,t)=>t?`${X(e)} came in`:`an address put in ${X(e)}`,out:(e,t)=>t?`${X(e)} went out`:`an address was paid ${X(e)}`,onlyIf:{in:"if from an ordinary address",out:"if to an ordinary address"},trade:(e,t)=>`${Ke(e)}${t?" (fee included)":""}`,now:"right now",atAddress:e=>`${se(e)} at your deposit address`,left:e=>`
… and ${e} more. The wallet shows them all.`,hidden:`

Trader, balance: ${st("hidden")}`,practice:`

<i>Practice never reaches the public record.</i>`,better:`<blockquote expandable><b>To hide better</b>
${Object.values(ve.en.eye.tips).map(e=>`• ${e}`).join(`
`)}

All money in AnomaPay lies at one address, and everyone can see it grow and shrink. So I count how often others have put in or spent as much as you. It may be the same person twice.</blockquote>`},search:{result:e=>(e?`🔎 <b>Your address is in this record</b>

That should never happen: anyone can tell that your last trade was yours. Please stop trading here and tell us:
${Zs.replace("https://","")}`:`🔎 <b>Your address is not in this record</b>

I read the whole public record of your last trade, and your deposit address is not in it.`)+`

I got the record from a public server. It knows that somebody looked at this trade, not who. If you open the record yourself, BscScan sees your IP address.`,silent:`🔎 <b>I could not look just now</b>

No public server has answered. Please try again in a moment.`},waitCrowdSet:(e,t,o)=>`🔔 <b>I will tell you when you are better hidden</b>

I wait until enough other users have put in or spent ${se(e)} or more. ${t===void 0?"How long that takes cannot be said right now.":ve.en.takes(t)} After that I will wait up to 12 more hours, so that nobody can work out when I told you.${o?`

I will bring your order back then.`:""}`,notWaiting:"All right. I am not waiting any more.",goodMoment:(e,t,o,n,s)=>`👁️ <b>You are ${o?"well":"better"} hidden now</b>

Since your money came in, other users have put in or spent ${se(e)} or more ${zt(t)}. `+(o?"A trade of that size is hard to link to you now.":`If you trade that much now, a stranger could still narrow it down to a few people. ${n===void 0?"The longer you wait, the harder it gets.":ve.en.hardIn(n)}`)+(s?`

The order you put off: ${ce(s)}`:""),noCount:e=>`👁️ <b>I cannot tell yet when you will be better hidden</b>

Since ${e} no public server has answered me, so I cannot see what other users put in and spend. I keep trying and will tell you once I know.

If you do not want to wait for that: the more time between your deposit and a trade, the better. A day is much better than an hour.`,late:e=>`<i>That was on ${e}. I could not tell you sooner.</i>`,stop:(e,t,o,n,s)=>`📉 <b>A coin is down ${s}% or more</b>
${ce(`${re(e)} is down ${ze(t)} since you bought it. You paid ${se(o)}, now it is worth ${se(n)}.`)}

Sell? Nothing is sold until you approve.

You can change the ${s}% in the settings.`,profit:(e,t,o,n,s)=>`📈 <b>A coin is up ${s}% or more</b>
${ce(`${re(e)} is up ${ze(t)} since you bought it. You paid ${se(o)}, now it is worth ${se(n)}.`)}

Take the profit? Nothing is sold until you approve.

You can change the ${s}% in the settings.`,kept:e=>`${re(e)} stays. I will stay quiet about it until the price has come halfway back, or you buy more.`,alerts:(e,t,o)=>{const n=[t!==null&&`falls ${t}%`,o!==null&&`rises ${o}%`].filter(Boolean).join(" or ");return`🔔 <b>Price alerts</b>

${e.length?`${e.join(`
`)}

Tap one below to delete it.`:"None yet."}

To add one, type <code>alert BNB above 1000</code> or <code>alert PEPE -10%</code>.${n&&`

I also tell you when a coin you bought ${n}.`}`},alertLine:(e,t,o)=>`${e.emoji} ${X(fe(e))} ${t} ${ue(o)} USDT`,alertShort:(e,t,o)=>`${co(e)} ${t} ${ue(o)}`,alertHead:`🔔 <b>I will tell you when it happens</b>

`,alertSet:(e,t,o)=>`${e}

Now ${ue(t)} USDT. ${ze(o)==="0%"?"It is almost there.":`It has to ${o>0?"rise":"fall"} another ${ze(o)}.`}`,ofCost:(e,t)=>` That is ${e}% ${t} what you paid.`,alertPassed:(e,t)=>`${re(e)} is already there: ${ue(t)} USDT.`,alertFar:(e,t,o)=>`${e.emoji} <b>${re(e)}</b>

${ue(t)} USDT is far away from the price now, ${ue(o)} USDT. Is that the price you mean?`,untraded:`

AnomaPay does not trade this coin at the moment.`,alertHit:(e,t,o,n)=>`🔔 <b>${X(fe(e))} reached ${ue(t)} USDT</b>

Now ${ue(o)} USDT, ${Be(n)} since you set this alert.

Nothing was traded.`,later:ve.en.later,laterAsk:e=>`${We(Ue.later(e))}?`,laterSet:e=>`When the price is there, I will ask you: <b>${Ue.laterAsk(e)}</b>
Nothing is traded until you approve.`,laterDue:(e,t,o,n,s)=>`🔔 <b>${X(fe(e))} reached ${ue(t)} USDT</b>

Now ${ue(o)} USDT, ${Be(n)} since you asked.

${ce(Ue.laterAsk(s))} Nothing is ${s.side==="buy"?"bought":"sold"} until you approve.`,blind:(e,t)=>`⚠️ <b>I cannot watch some prices</b>
${ce(`${Ta(e)}${e.length>3?` and ${e.length-3} more`:""}`)}

No price has come in since ${t}. Until it is back, I cannot send you price alerts or tell you when a coin you bought has fallen or risen a lot. After that I go on watching by myself.`,tooManyAlerts:e=>`I keep up to ${e} alerts. Please delete one first.`,when:ve.en.when,plans:e=>`🗓️ <b>Scheduled buys</b>

${e.length?`${e.join(`
`)}

Tap one below to delete it.`:"None yet."}

To add one, type <code>buy $5 BNB every day at 9</code> or <code>buy $20 Tesla every Monday at 8pm</code>.

I only ask. Every buy still needs your approval.`,planLine:(e,t,o)=>`${e.emoji} ${se(t)} of ${X(fe(e))}, ${o}`,planShort:(e,t,o)=>`${co(e)} ${se(t)}, ${o.every==="day"?"daily":o.every==="week"?(ya[o.weekday??1]??"").slice(0,3):ga(o.monthday??1)} ${Ie(o.hour)}:${Ie(o.minute)}`,planSet:(e,t,o,n)=>`🗓️ <b>I will ask you when it is time</b>

${e}
First time: ${t}${o?` (${X(o)})`:""}, or up to an hour later.${n}

Every buy still needs your approval.

👁️ The same amount at the same time, again and again, can be recognised as one person’s. So I ask at another minute each time. Change the amount now and then, too.`,countInUtc:`

I count in UTC until you have opened the wallet once. After that I count in your own time.`,planDue:(e,t,o,n)=>`🗓️ <b>Time for your scheduled buy</b>
${ce(`${e.emoji} ${se(t)} of ${re(e)}${n===void 0?"":`. Price now ${ue(n)} USDT`}`)}
${We(o)}

Nothing is bought until you approve.`,planUntraded:e=>`🗓️ <b>Time for your scheduled buy, but it is not possible right now</b>
${ce(e)}

AnomaPay does not trade this coin at the moment. I will ask again next time.`,planMissed:(e,t)=>`🗓️ <b>A scheduled buy was missed</b>
${ce(e)}

Nothing was bought. I could not ask you on ${t}. I will ask again next time.`,planSkipped:"Skipped. I will ask again next time.",planGoing:"This scheduled buy is already on its way. I will tell you here when it is done.",planDone:e=>`This scheduled buy is already done: ${e}. I will ask again next time.`,planStopped:"Deleted. I will not ask for this one again.",tooManyPlans:e=>`I keep up to ${e} scheduled buys. Please delete one first.`,limit:e=>e===null?"no limit":se(e),settings:e=>`⚙️ <b>Settings</b>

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

${uo.en}`)+`

Your account and your money are still in your wallet. If you want me to watch it again, switch that on in the wallet’s settings.`,notWatching:e=>`<b>I no longer watch your account</b>

I deleted its view-only keys, so I can neither read your balance nor warn you.${e?"":` ${uo.en}`}

These keys cannot be changed. If you think that somebody copied them before, open a new account in the wallet’s settings and move your money there. You can switch me on again there, too.`,profile:{short:"Trade on BNB Chain without showing your address. Everyone sees the trade, not who made it. Unofficial, open source.",about:`Everyone sees the trade. Not who made it.

• Trades run inside AnomaPay, so the public record never says who traded
• The key that moves money stays on your phone. The bot can only look
• It speaks first: price alerts, scheduled buys, and when a coin you bought falls or rises a lot
• Try everything with pretend money

Unofficial open-source project, not made by Anoma, AnomaPay or Binance.`,commands:{start:"Menu",buy:"Buy",sell:"Sell",balance:"What I have",stranger:"What others see",alerts:"Price alerts",plans:"Scheduled buys",settings:"Limits and other settings",practice:"Practice with pretend money",language:"English / 한국어",help:"What you can type",forget:"Delete what the bot knows about me"},menuButton:"Wallet"}},je={b:{...ve.ko.b,tryIt:"🧪 가짜 돈으로 해 보기",openReal:"진짜 계좌 만들기",otherLang:"English",buy:"구매",sell:"판매",balance:"잔고",eye:"남이 보는 것",alerts:"가격 알림",plans:"예약 구매",add:"입금",out:"보내기",more:"더 보기",settings:"설정",help:"도움말",wallet:"내 지갑 열기",menu:"← 메뉴",back:"← 뒤로",practiceOn:"🧪 연습",practiceOff:"연습 끝내기",topUp:"가짜 돈 100 USDT 더",approve:"승인",approveOnPhone:"지갑에서 승인하기",cancel:"취소",again:"다시 해 보기",words:"24개 단어 적어 두기",moveIn:"비공개 계좌로 옮기기",openDeposit:"입금 화면 열기",openSend:"보내기 화면 열기",eyeOnPhone:"지갑에서 보기",search:"내 주소 찾아보기",publicRecord:"공개 기록",chart:"차트",sellAll:"전부 판매",sellHalf:"절반 판매",keep:"그냥 두기",skip:"이번은 건너뛰기",buyNow:"지금 구매",onceMore:"한 번 더 구매",stopPlan:"예약 지우기",alertMe:"사지 말고 알림만",newAlert:"+ 알림 추가",newPlan:"+ 예약 추가",memes:"밈코인",stocks:"주식 토큰",coins:"코인",all:"전부",most:"거의 전부",tradeList:"살 수 있는 것 보기",changeLimit:"한도 바꾸기",lines:"내릴 때·오를 때 알림",perTrade:"한 번에",perDay:"하루에",fall:"내릴 때",rise:"오를 때",noLimit:"제한 없음",off:"끄기",cover:"금액 가리기",uncover:"금액 그대로 보이기",stopWaiting:"기다리지 않기",waitMore:"그때 다시 알림 받기",putOff:"미뤄 둔 주문 열기",notNow:"지금은 안 함",wasMe:"내가 보냈습니다",notMe:"내가 한 것이 아닙니다",forget:"모두 지우기",myData:"내 정보 지우기",yes:"네, 맞습니다",no:"아니요",up:e=>`${e}% 오르면`,down:e=>`${e}% 내리면`,claudeNow:"Claude에게 묻기",claudeNo:"묻지 않기",claudeOn:"Claude 도움 켜기",claudeOff:"Claude 도움 끄기",questions:"자주 묻는 것",moreQuestions:"다른 질문",history:"거래 내역 열기"},buyFor:e=>`${se(e)}어치 구매`,planFor:e=>`${se(e)}로 예약하기`,practiceTag:`🧪 <i>연습</i>

`,start:(e,t,o)=>`<b>거래는 보여도, 누군지는 안 보입니다.</b>

BNB Chain의 밈코인 ${t}가지, 주식 토큰 ${o}가지, 금과 다른 코인을 사고팝니다. 거래는 AnomaPay 안에서 하므로 공개 기록에 지갑 주소가 남지 않습니다. 그래도 누가 했는지 짐작할 수 있는 거래라면, 승인하기 전에 말씀드립니다.

대신 시간이 듭니다. 거래에 1분쯤 걸리고, 새로 넣은 돈은 좀 두었다가 쓰는 것이 좋습니다. 얼마나 둘지는 그때 알려 드립니다.`+(e?`

<i>지금 이 봇은 연습 모드로만 돌고 있습니다.</i>`:""),noAccount:"아직 계좌가 없습니다. 진짜 계좌를 만들거나, 가짜 돈으로 먼저 해 보세요.",practiceOn:e=>`🧪 <b>연습을 시작합니다</b>

가짜 돈 ${Ze.cash(e)} USDT가 있습니다. 가격은 진짜이고 돈은 가짜라서, 실제로는 아무것도 사고팔지 않습니다.

코인을 누르면 살 수 있습니다. <code>페페 10달러 사</code>라고 보내도 됩니다.`,weeksPassed:e=>`⏩ <b>${e===1?"일주일을":`${e}주를`} 건너뛰었습니다.</b> 연습에서만 됩니다.

`,practiceToppedUp:e=>`가짜 돈이 ${Ze.cash(e)} USDT가 됐습니다.`,practiceOff:"연습을 끝냈습니다. 가짜 돈은 그대로 두었습니다. <code>연습</code>이라고 보내면 돌아갑니다.",code:e=>`🔗 <b>입력할 숫자</b>: <code>${e}</code>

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

<i>비공식 오픈소스 프로젝트입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 이 봇이 받는 수수료는 없고, AnomaPay 수수료는 따로 있습니다.</i>`,unclear:`무슨 뜻인지 모르겠습니다.${ho.ko}`,noWord:e=>`“${X(e)}”: AnomaPay 목록에 있는 코인도 아니고, 제가 아는 말도 아닙니다.${ho.ko}`,noAddress:(e,t)=>`${X(e)}: AnomaPay 목록에 있는 코인의 주소가 아니라서 거래할 수 없습니다.${t?`

돈을 보낼 사람의 주소라면, 지갑에서 “보내기”를 열고 붙여 넣으세요.`:""}`,noLink:"그 링크가 어떤 코인인지 모르겠습니다. AnomaPay 목록에 없는 코인일 것입니다. 확실히 하려면 코인 이름을 적어 주세요.",noToken:e=>`${e?`“${X(e)}”: `:""}AnomaPay 목록에 없어서 거래할 수 없습니다.`,notTradable:e=>`${X(e)}: AnomaPay 안에 두거나 보낼 수는 있지만, 지금은 거래할 수 없습니다.`,cashToken:"USDT는 거래할 때 쓰는 돈입니다. 어떤 코인을 사거나 팔까요?",noAmount:"얼마나 할까요? <code>페페 10달러 사</code>는 10 USDT어치를 사고, <code>페페 10% 내리면 알려줘</code>는 10% 내리기를 기다립니다.",oneAtATime:`주문은 한 번에 하나씩만 받습니다. 코인 하나를 USDT로 사거나, 팔아서 USDT로 받습니다.

예: <code>페페 전부 팔아</code>, 끝나면 <code>테슬라 20달러 사</code>`,onlyUsdt:"금액은 모두 USDT입니다. 1 USDT는 약 1달러라서, <code>페페 10달러 사</code>는 10달러쯤 쓰는 주문입니다.",onlyTimes:`예약은 코인 하나를 정한 금액만큼 매일, 매주, 매달(1일~28일) 사는 것만 됩니다. 때가 되면 살지 물어봅니다.

<code>매일 9시 비앤비 5달러 사줘</code>
<code>매주 월요일 저녁 8시 테슬라 20달러 사줘</code>
<code>매달 15일 금 50달러 사줘</code>`,alone:"저는 혼자서 사고팔지 않습니다. 가격이 되면 알려 드릴 수는 있습니다. 그때 직접 정하시면 됩니다. 예: <code>비앤비 1000 넘으면 알려줘</code>",unsure:e=>`<b>이렇게 읽은 것이 맞나요?</b>

${e}`,wish:{buy:(e,t)=>`${re(e)} ${se(t)}어치 구매`,sell:(e,t)=>`${re(e)} ${t>=1?"전부":`${Number((t*100).toFixed(1))}%`} 판매`},oddWords:e=>`

모르는 말: ${e.slice(0,5).map(t=>`“${X(t.slice(0,30))}”`).join(", ")}`,readByClaude:`

<i>제가 읽지 못한 문장이라 Claude가 대신 읽었습니다.</i>`,claudeToo:`

<i>Claude에게도 물어봤지만 알아내지 못했습니다.</i>`,claudeAsk:`

제가 못 읽는 문장은 Anthropic의 AI인 Claude에게 물어봐도 될까요? 그 문장만 쓰신 그대로 보내고, 이름이나 계좌는 보내지 않습니다. 도움말에서 언제든 바꿀 수 있습니다.`,claudeOn:e=>`이제 못 읽는 문장은 Claude에게 물어보겠습니다.${e?" 방금 쓰신 문장을 다시 보내 주세요.":""}`,claudeOff:"알겠습니다. 쓰신 글은 Claude에게 보내지 않습니다.",helpClaude:e=>`

<blockquote expandable><b>${e?"못 읽는 문장은 Claude에게 묻습니다":"못 읽는 문장을 Claude에게 물어봐도 될까요?"}</b>
Claude는 Anthropic의 AI입니다. ${e?"그 문장만":"허락하시면 그 문장만"} 쓰신 그대로 보내고, 이름이나 계좌는 보내지 않습니다. 비밀 단어, 열쇠, 주소처럼 보이는 글은 보내지 않습니다.</blockquote>`,typedYes:e=>`아래 “${e}” 버튼을 눌러 주세요. 실수로 일어나는 일이 없도록, 글로 쓴 대답은 승인으로 치지 않습니다.`,typedYesTo:"승인을 기다리는 것이 있으면 그 버튼을 눌러 주세요. 실수로 일어나는 일이 없도록, 글로 쓴 대답은 승인으로 치지 않습니다.",nothingOpen:`기다리는 주문이 없습니다. 아무것도 거래되지 않습니다.

가격 알림과 예약은 각 목록에서 지울 수 있습니다.`,tooLate:"이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.",thanks:"별말씀을요.",secret:(e,t)=>`🔒 <b>${e==="words"?"비밀 단어":"비밀 열쇠"}처럼 보입니다. ${t?"보내신 글을 지웠습니다":"보내신 글을 지금 지워 주세요"}</b>

저는 남겨 두지 않았습니다. 하지만 봇과의 대화는 텔레그램 서버를 거치기 때문에, 이제 비밀이 아닐 수 있습니다.${e==="key"?`

거래 번호였다면 괜찮습니다.`:""}

<b>쓰고 계신 계좌의 것이라면 돈을 새 계좌로 옮기세요.</b>
${rt.ko(!0)}

이런 비밀은 지갑 화면에만 적으세요. 저는 절대 묻지 않습니다.`,maybeWords:`무슨 뜻인지 모르겠습니다. <code>페페 10달러 사</code>나 <code>잔고</code>처럼 보내 보세요.

혹시 계좌의 비밀 단어였다면 지금 그 글을 지우고, 지갑 화면에만 적으세요. 저는 아무 데도 넘기지 않았습니다.`,oldButton:"이 버튼은 이제 쓸 수 없습니다.",pressIt:"이 버튼을 눌러 주세요. 글로 쓰면 열리지 않습니다.",tooFast:"한꺼번에 너무 많이 왔습니다. 몇 초 뒤에 다시 해 주세요.",onlyText:"저는 글자만 읽을 수 있습니다. <code>페페 10달러 사</code>처럼 적거나 메뉴를 눌러 주세요.",yourId:e=>`텔레그램 ID는 <code>${e}</code>입니다. 이 봇을 직접 운영한다면 이 ID를 OPERATOR_CHAT_ID에 넣으세요. 고장이 나면 알림을 받습니다.`,questions:`<b>자주 묻는 것</b>

하나를 누르거나, 그냥 적어서 물어보세요.`,asks:{what:"이 봇은 뭔가요?",instead:"AnomaPay 앱과의 차이",private:"정말 안 보이나요?",wait:"언제 거래해야 하나요?",safe:"돈은 안전한가요?",words:"폰을 잃어버리면?",cost:"수수료는 얼마?",time:"얼마나 걸리나요?",where:"누가 쓸 수 있나요?",gone:"서비스가 멈추면?",stocks:"진짜 주식인가요?",advice:"뭘 사면 좋나요?",history:"거래 내역"},answers:{what:`<b>이 봇은 무엇인가요?</b>

누가 거래했는지 드러내지 않는 거래 봇입니다. 거래는 Anoma가 만든 결제 시스템 AnomaPay 안에서 합니다. 공개 기록에서 거래는 누구나 볼 수 있지만, 누구의 거래인지는 볼 수 없습니다. 거래할 때마다 얼마나 잘 숨었는지 알려 드리고, 가격이 움직이면 먼저 말을 겁니다.

비공식 오픈소스입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 코드는 전부 공개되어 있습니다.
${Ge.replace("https://","")}`,instead:`<b>AnomaPay 앱이 있는데, 이 봇은 무엇이 다른가요?</b>

그 앱에서도 비공개로 거래할 수 있습니다. 여기서는 승인하기 전에, 누가 했는지 남이 얼마나 쉽게 알 수 있는지와 어떻게 하면 더 잘 숨는지도 알려 드립니다. 비공개 계좌의 잔고를 지켜보다가 먼저 말을 걸고, 주문은 채팅 한 줄이면 됩니다.

거기서 쓰던 계좌를 여기서 열 수는 없습니다. 대신 그 계좌에서 이 지갑의 AnomaPay 주소(지갑 설정에 있습니다)로 돈을 보낼 수 있습니다. 남에게는 보이지 않습니다.`,private:`<b>누가 했는지 정말 안 보이나요?</b>

공개 기록에는 안 보입니다. 어떤 코인을 얼마나 언제 거래했는지만 남습니다.

그래도 짐작은 할 수 있습니다. 돈이 들어온 직후에 거래하면 특히 쉽습니다. 얼마나 쉬운지는 “남이 보는 것”에서 알려 드립니다.

AnomaPay 서버는 거래를 하나하나 보고 IP 주소도 보지만, 이름은 모릅니다. 저는 제때 알려 드리려고 잔고와 거래를 봅니다. 텔레그램은 이 채팅을 볼 수 있습니다.`,wait:`<b>왜, 얼마나 기다리나요?</b>

입금은 시각까지 누구나 봅니다. 몇 분 뒤에 거래하면 같은 사람으로 보입니다. 그사이 다른 이용자들도 그만큼 넣거나 쓰면 누구 것인지 알기 어려워집니다. 그래서 작은 거래가 큰 거래보다 빨리 숨습니다.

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

AnomaPay가 멈추면: 다시 돌 때까지는 이 봇으로 거래하거나 돈을 뺄 수 없습니다. 2026년 11월에는 고장을 고치느라 한동안 계좌를 멈춘 일이 있었습니다. 기다릴 수 있는 돈만 넣으세요.`,stocks:`<b>주식 토큰은 진짜 주식인가요?</b>

주식 그 자체는 아니고, 갖게 되는 것은 토큰입니다. Anoma의 설명으로는 토큰마다 진짜 주식 한 주를 수탁 기관이 보관합니다. 샌디스크만 토큰 하나가 여덟 주입니다.

여기서는 다른 코인처럼 USDT로 사고팝니다. 공개 기록에 주소가 남지 않는 것도 같습니다.`,advice:`<b>무엇을 사면 좋을까요?</b>

그건 직접 정하셔야 합니다. 저는 추천하지 않고, 가격이 어디로 갈지도 모릅니다.

거래할 수 있는 것을 보여 드리고, 가격이 움직이면 알려 드릴 수는 있습니다.`,history:`<b>거래 내역은 어디에 있나요?</b>

지갑의 “거래 내역”에 입금, 송금, 거래가 시각까지 모두 있습니다.

세금 신고처럼 기록이 필요할 때는 거기서 표로 복사할 수 있습니다.`},aboutCoin:(e,t)=>`${e.emoji} <b>${re(e)}</b>
${t===void 0?"지금 가격 없음":`지금 가격 ${ue(t)} USDT`}

${e.shelf==="stock"?`${ve.ko.stock(e.shares)}

`:""}가격과 그 움직임은 알려 드릴 수 있지만, 사도 좋은지는 직접 정하셔야 합니다.`,list:(e,t,o)=>`<b>거래할 수 있는 것</b>

<b>밈코인</b>
${e}

<b>주식 토큰</b>
${t}

<b>코인</b>
${o}

모두 BNB Chain의 USDT로 사고팝니다.`,pickCoin:e=>`<b>${e===void 0?"":`${se(e)}로 `}무엇을 살까요?</b>
하나를 누르거나, 코인의 컨트랙트 주소를 붙여 넣으세요.`,pickAlertCoin:"🔔 <b>어떤 코인을 지켜볼까요?</b>",pickWay:(e,t)=>`${e.emoji} <b>${re(e)}</b>

${t}% 오르면 알려 드릴까요, ${t}% 내리면 알려 드릴까요?`,pickAlertLine:(e,t)=>`${e.emoji} <b>${re(e)}</b>
지금 가격 ${ue(t)} USDT

얼마나 움직이면 알려 드릴까요? 하나를 누르거나, 가격이나 %를 적어 주세요.`,pickPlanCoin:"🗓️ <b>무엇을 정기적으로 살까요?</b>",pickPlanAmount:e=>`${e.emoji} <b>${re(e)}</b>

한 번에 얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요.`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${re(e)} ${se(t)}어치</b>

얼마나 자주 물어볼까요? 다른 시간은 <code>매주 금요일 밤 9시 ${X(fe(e))} ${Ee(t)}달러 사줘</code>처럼 보내면 됩니다.`,orMany:(e,t,o)=>`

숫자만 적으셔서 USDT로 읽었습니다. ${X(e.short)} ${Fe(t)}개라면 약 ${se(o)}입니다.`,soMany:(e,t,o)=>`

${X(e.short)} ${Fe(t)}개는 약 ${se(o)}입니다. 주문은 USDT 금액으로 ${o/t<5?"받습니다":"받고, 1개보다 적게도 살 수 있습니다"}.`,pickAmount:(e,t,o,n="")=>`${e.emoji} <b>${re(e)}</b>
${t===void 0?"":`지금 가격 ${ue(t)} USDT
`}쓸 수 있는 돈 ${Me(o)}${n}

얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요. 딱 떨어지는 금액은 다른 이용자들도 많이 써서 덜 눈에 띕니다.`,dayUsedUp:(e,t,o,n)=>`${e.emoji} <b>${re(e)}</b>${t===void 0?"":`
지금 가격 ${ue(t)} USDT`}

지금 한도는 하루에 ${se(o)}이고, 오늘 ${se(n)}를 썼습니다. 내일 다시 살 수 있고, 한도를 바꿔도 됩니다.`,pickSell:e=>`<b>무엇을 ${e===void 0?"":e>=1?"전부 ":`${Number((e*100).toFixed(1))}% `}팔까요?</b>`,nothingToSell:"아직 팔 것이 없습니다.",noneTraded:"가지고 계신 코인은 지금 저를 통해 팔 수 없습니다. 제가 아는 AnomaPay 거래 목록에 없는 코인입니다. 코인은 계좌에 그대로 있습니다. 가장 새로운 목록은 지갑에 있습니다.",soMuch:(e,t)=>`

${e}: ${t>1?"가진 것보다 많습니다":t<.001?"가진 것의 0.1%도 안 됩니다":`가진 것의 약 ${Et(t)}%입니다`}.`,pickShare:(e,t,o,n="")=>`${e.emoji} <b>${re(e)}</b>
가진 양 ${lo(t,e)}${o===void 0?"":`, 지금 ${Me(o)}`}${n}

얼마나 팔까요? 하나를 누르거나, 30%처럼 적어 주세요.

산 수량 그대로나 딱 절반을 팔면 남이 알아보기 쉬워서, 딱 떨어지는 수량으로 맞춰 드립니다. “전부”만은 맞출 수 없으니, 더 잘 숨으려면 “거의 전부”를 고르세요.`,notHeld:e=>`${re(e)}: 가지고 있지 않습니다.`,buyCard:(e,t,o,n,s)=>`<b>${se(t)}로 ${re(e)} 구매</b>

${e.emoji} 약 ${io(o,e)}
가격 ${ue(n)} USDT

${s?"지갑에서 ":""}승인하기 전에는 사지 않습니다. ${nt}분 동안 승인할 수 있습니다.`,sellCard:(e,t,o,n,s,a)=>`<b>${re(e)} ${o>=1?"전부":`${Et(o)}%`} 판매</b>

${e.emoji} ${io(t,e)}${o>=1?"":" (딱 떨어지게)"}
💵 약 ${se(n)}${s===void 0?"":`
구매가보다 ${Be(s)}`}

${a?"지갑에서 ":""}승인하기 전에는 팔지 않습니다. ${nt}분 동안 승인할 수 있습니다.`,paused:"AnomaPay가 지금 BNB Chain 서비스를 멈춰 두었습니다. 돈은 그대로 있습니다. 나중에 다시 해 주세요.",noPrice:(e,t)=>t?`${re(e)}: ${t}부터 가격이 들어오지 않습니다. 나중에 다시 해 주세요.`:`${re(e)} 가격을 지금 가져오지 못했습니다. 잠시 뒤 다시 해 주세요.`,crumb:e=>`${re(e)}: 가진 것이 AnomaPay 수수료(0.03 USDT쯤)만큼도 안 됩니다. 거래해도 남는 것이 없습니다.`,tooLittle:(e,t)=>`쓸 수 있는 돈은 ${Me(e)}인데 이 주문은 ${at(t)}입니다.`,overTrade:(e,t)=>ve.ko.over.trade(se(e),at(t)),overDay:(e,t,o)=>ve.ko.over.day(se(e),se(t),at(o)),noOrder:"주문을 넣지 않았습니다. ",noPlan:"예약하지 않았습니다. ",orderGone:"그 주문을 찾지 못했습니다.",orderClosed:"이미 끝난 주문입니다.",orderExpired:`${nt}분이 지나 가격이 바뀌었을 수 있습니다. 다시 하면 새 가격으로 보여 드립니다.`,orderChanged:"주문을 보여 드린 뒤에 잔고나 한도가 바뀌어서 이 주문은 넣지 않았습니다.",approveOnPhone:"진짜 주문은 지갑에서 승인합니다. 주문 아래 버튼을 눌러 주세요.",cancelled:"취소했습니다. 아무것도 거래하지 않았습니다.",cancelledRest:"취소했습니다. 다만 그 전에 승인하신 것은 이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.",sent:(e,t)=>`📨 <b>주문이 나갔습니다</b>
${ce(je.step[t==="buy"?"buying":"selling"](e))}

지금 AnomaPay가 거래한 사람을 가리는 작업을 하고 있습니다. 1분쯤 걸립니다. 지갑은 닫아도 됩니다. 끝나면 여기로 알려 드립니다.`,unknownOutcome:(e,t,o)=>`⏳ <b>주문 결과를 기다립니다</b>
${ce(je.step[t==="buy"?"buying":"selling"](e))}

<b>다시 주문하지 마세요.</b> 같은 거래가 두 번 될 수 있습니다. 돈은 사라지지 않습니다. 거래가 됐거나, 아니면 계좌가 그대로입니다.

${o?"AnomaPay가 주문을 받은 것까지는 확인했습니다. 어떻게 끝났는지 보이는 대로 여기로 알려 드립니다.":"AnomaPay에 보내다가 연결이 끊겨서, 도착했을 수도 있고 아닐 수도 있습니다. 계속 확인하고, 어떻게 됐는지 여기로 알려 드립니다."}`,failed:(e,t,o)=>`⚠️ <b>${t==="buy"?"사지":"팔지"} 못했습니다</b>
${ce(re(e))}${o?`

${Pa(o,e)?ce(X(o)):X(o)}`:""}`,step:{buying:e=>`${re(e)} 구매`,selling:e=>`${re(e)} 판매`,sending:e=>`${X(e)} 보내기`,adding:e=>`비공개 계좌로 ${X(e)} 옮기기`},lost:(e,t,o=!1)=>`⚠️ <b>${t}분이 지나도 확인되지 않습니다</b>
${ce(e)}

${o?"나가지 않았을 가능성이 큽니다. 하지만 송금에는 시간 제한이 없어 늦게라도 나갈 수 있습니다. 다시 보내기 전에 지갑의 거래 내역을 먼저 확인해 주세요.":"안 된 것으로 보고 그만 기다립니다. 실제로 가진 것은 잔고에서 볼 수 있습니다."}`,done:e=>`✅ <b>${e==="buy"?"구매":"판매"}가 끝났습니다</b>`,receipt:(e,t)=>ce(Ke(e)+(t===void 0?"":`, 구매가보다 ${Be(t)}`)),watched:(e,t)=>{const o=[e!==null&&`${e}% 내리`,t!==null&&`${t}% 오르`].filter(Boolean).join("거나 ");return o&&`

🔔 ${o}면 알려 드립니다.`},cashLeft:(e,t)=>`
AnomaPay 수수료 ${ce(e)}
남은 돈 ${ce(Me(t))}`,inPublic:(e,t=!1,o="")=>`

👁️ ${e?"진짜 거래였다면 남이 볼 것":"남이 보는 것"}
<blockquote>코인, 금액, 시각: 누구나 볼 수 있음
거래한 사람: ${st("가려짐")}${t?`
보통 봇이었다면: 내 지갑 주소`:""}</blockquote>${o}${t&&e?`
<i>${ve.ko.shortened}</i>`:""}`,chartNote:"<i>차트를 열면 DexScreener가 IP 주소와 어떤 코인을 봤는지 알게 됩니다.</i>",recordNote:"<i>공개 기록을 열면 BscScan이 IP 주소와 어떤 거래를 봤는지 알게 됩니다.</i>",elsewhere:(e,t,o)=>`❓ <b>${o?"제가 꺼져 있는 동안":"제가 모르는"} ${e==="buy"?"구매":"판매"}가 있었습니다. 직접 하셨나요?</b>
${ce(Ke(t))} (수수료 포함)

${o?je.whileOff:je.notThroughMe}`,swapped:(e,t)=>`❓ <b>${t?"제가 꺼져 있는 동안":"제가 모르는"} 거래가 있었습니다. 직접 하셨나요?</b>
${ce(Ke(e))} (수수료 포함)

${t?je.whileOff:je.notThroughMe}`,whileOff:"그때 제가 꺼져 있어서 지갑이 저에게 알리지 못했습니다. 직접 하셨다면 괜찮습니다. <b>아니라면 아래 버튼을 누르세요.</b>",notThroughMe:"저를 거치지 않고 이 계좌로 한 거래입니다. 다른 기기에서 하셨을 수 있습니다. 직접 하셨다면 괜찮습니다. <b>아니라면 바로 아래 버튼을 누르세요.</b>",wasMe:"알겠습니다. 계속 지켜보겠습니다.",notMe:`⚠️ <b>그렇다면 누군가 24개 단어를 알아낸 것입니다. 지금 돈을 옮기세요.</b>

${rt.ko()}`,arrived:(e,t,o,n)=>`💵 <b>돈이 비공개 계좌에 들어왔습니다</b>
${ce(se(e)+(Math.abs(t-e)<.01?"":`. 쓸 수 있는 돈은 모두 ${Me(t)}입니다.`))}

👁️ ${n?"이 돈이 들어온 것은 남에게 보입니다.":"보통 주소에서 온 돈이라면 들어온 것이 남에게 보입니다. 그럴 때"} 지금 바로 거래하면 누가 했는지 남이 쉽게 알 수 있습니다. 오래 둘수록, 적게 거래할수록 알기 어려워집니다.`+(o?`

<b>3단계 중 마지막:</b> 첫 거래입니다. 더 잘 숨을 때 알려 드릴까요?`:""),arrivedCoin:(e,t)=>`📥 <b>${t==="nothing"?"모르는 코인이":"코인이"} 들어왔습니다</b>
${ce(X(e))}

`+{price:"손익을 알려 드릴 때는 지금 가격에 산 것으로 셉니다.",name:"지금 가격을 받지 못해서 손익은 알려 드리지 못합니다.",nothing:"이름과 수량, 가격을 제가 알 수 없습니다. 어디서 왔는지 모르는 것이면 그대로 두세요."}[t],sentOut:(e,t)=>`✅ <b>보내기가 끝났습니다</b>
${ce(X(e))}

👁️ ${t?"금액과 받은 주소는 남에게 보입니다. 누가 보냈는지는 기록에 없지만, 금액이 앞서 한 입금이나 판매와 맞으면 짐작할 수 있습니다.":"누가 누구에게 얼마를 보냈는지 남에게 보이지 않습니다."}`,leftUnasked:(e,t)=>`${t?"❓ <b>제가 꺼져 있는 동안 돈이 나갔습니다. 직접 보내셨나요?</b>":"⚠️ <b>돈이 나갔습니다. 직접 보내셨나요?</b>"}

비공개 계좌에서 나간 것: ${ce(X(e))}. ${t?"그때 제가 꺼져 있어서 지갑이 저에게 알리지 못했습니다.":"지갑에서 보냈다는 연락을 받지 못했습니다."} 직접 보내셨다면 괜찮습니다.

<b>아니라면 누군가 24개 단어를 알아낸 것입니다. 지금 돈을 옮기세요.</b>
${rt.ko()}`,waiting:e=>`📥 <b>입금한 돈이 도착했습니다</b>

${ce(se(e))}가 아직 입금 주소에 있습니다. 누구나 볼 수 있는 곳입니다. 다음 화면에서 비공개 계좌로 옮기세요.`,deposit:`➕ <b>입금</b>

입금 화면을 여세요. 입금 주소는 그 화면에만 있습니다. 채팅에 적힌 주소는 믿지 마세요.

도착하면 여기로 알려 드립니다.`,depositPractice:"연습에서는 입금 대신 가짜 돈을 받습니다. 진짜 계좌라면 이 자리에서 입금 화면이 열립니다.",withdraw:`📤 <b>보내기</b>

보내기는 지갑에서 직접 하셔야 합니다. 저는 돈을 움직일 수 없습니다. 주소를 넣으면, 남에게 무엇이 보이는지 그 화면에 나옵니다.`,withdrawPractice:`📤 <b>보내기</b>

보내기는 지갑에서 합니다. 가짜 돈은 실제로 나가지 않습니다. 주소를 넣으면, 남에게 무엇이 보일지 그 화면에 나옵니다.`,balanceUnread:"아직 잔고를 읽지 못했습니다. 잠시 뒤 다시 해 주세요.",balance:(e,t,o,n,s)=>`💰 <b>${Me(e)}</b>${o?`
<i>지금 가격이 없는 코인은 뺀 값입니다</i>`:""}

${t.join(`
`)}${s?`

${s}`:""}

👁️ 남이 보는 것: ${st("가려짐")}${n?`

<i>${n}분 전에 읽은 값입니다</i>`:""}`,soonBought:e=>`방금 산 것(${X(fe(e))})은 보통 1분 안에 여기 나옵니다.`,soonSold:"방금 판 돈은 보통 1분 안에 여기 나옵니다.",cashLine:e=>`💵 현금: ${Me(e)}`,holding:(e,t,o,n)=>`${e.emoji} ${X(fe(e))}: ${o===void 0?`${lo(t,e)} (지금 가격 없음)`:`${Me(o)}${n===void 0?"":`, ${Be(n)}`}`}`,nameless:e=>`${e.emoji} ${e.short}: 제가 아는 목록에 없는 코인이라 수량을 알 수 없습니다`,eye:{...ve.ko.eye,but:e=>`그래도 ${e}`,title:"👁️ <b>남이 보는 것</b>",nothing:"아직 공개 기록에 남은 것이 없습니다.",estimate:"<i>어림짐작한 것이라 틀릴 수 있습니다.</i>",canFind:"남이 찾아낼 수 있는 것",couldFind:"진짜 돈이었다면 남이 찾아낼 수 있는 것",line:(e,t)=>`
• ${e}  ${t}`,in:(e,t)=>t?`${X(e)} 들어옴`:`어떤 주소에서 ${X(e)} 들어옴`,out:(e,t)=>t?`${X(e)} 나감`:`어떤 주소로 ${X(e)} 나감`,onlyIf:{in:"보통 주소에서 왔다면",out:"보통 주소로 보냈다면"},trade:(e,t)=>`${Ke(e)}${t?" (수수료 포함)":""}`,now:"지금",atAddress:e=>`입금 주소에 ${se(e)}`,left:e=>`
… 그 밖에 ${e}개. 지갑에서 모두 볼 수 있습니다.`,hidden:`

거래한 사람과 잔고: ${st("가려짐")}`,practice:`

<i>연습은 공개 기록에 남지 않습니다.</i>`,better:`<blockquote expandable><b>더 잘 숨으려면</b>
${Object.values(ve.ko.eye.tips).map(e=>`• ${e}`).join(`
`)}

AnomaPay에 있는 돈은 모두 한 주소에 있어서, 늘고 주는 것을 누구나 봅니다. 그래서 남이 그만큼 넣거나 쓴 횟수를 셉니다. 같은 사람이 두 번 했을 수도 있습니다.</blockquote>`},search:{result:e=>(e?`🔎 <b>공개 기록에 주소가 있습니다</b>

있어서는 안 되는 일입니다. 마지막 거래를 누가 했는지 누구나 알 수 있습니다. 거래를 멈추고 알려 주세요.
${Zs.replace("https://","")}`:`🔎 <b>공개 기록에 주소가 없습니다</b>

마지막 거래의 공개 기록을 전부 읽었지만 입금 주소는 없었습니다.`)+`

기록은 공개 서버에서 받았습니다. 그 서버는 누군가 이 거래를 봤다는 것만 알고, 누구인지는 모릅니다. 직접 열면 BscScan이 IP 주소를 알게 됩니다.`,silent:`🔎 <b>지금은 찾아볼 수 없습니다</b>

답하는 공개 서버가 없습니다. 잠시 뒤 다시 눌러 주세요.`},waitCrowdSet:(e,t,o)=>`🔔 <b>더 잘 숨을 때 알려 드리겠습니다</b>

다른 이용자들이 ${se(e)} 이상을 충분히 여러 번 넣거나 쓸 때까지 기다립니다. ${t===void 0?"얼마나 걸릴지는 지금 알 수 없습니다.":ve.ko.takes(t)} 그 뒤로도 길게는 12시간을 더 둡니다. 언제 알렸는지 남이 계산해 낼 수 없게 하려는 것입니다.${o?`

그때 이 주문을 다시 가져오겠습니다.`:""}`,notWaiting:"알겠습니다. 기다리지 않겠습니다.",goodMoment:(e,t,o,n,s)=>`👁️ <b>${o?"이제 잘 숨을 수 있습니다":"전보다 잘 숨을 수 있습니다"}</b>

돈이 들어온 뒤로 다른 이용자들이 ${se(e)} 이상을 넣거나 쓴 일이 ${t}번 있었습니다. `+(o?"그만큼 거래하면 이제 누가 했는지 알기 어렵습니다.":`지금 그만큼 거래하면 누가 했는지 남이 몇 사람으로 좁힐 수 있습니다. ${n===void 0?"기다릴수록 어려워집니다.":ve.ko.hardIn(n)}`)+(s?`

미뤄 둔 주문: ${ce(s)}`:""),noCount:e=>`👁️ <b>숨기 좋은 때를 지금은 알 수 없습니다</b>

${e}부터 답하는 공개 서버가 없어서, 다른 이용자들이 얼마나 넣고 쓰는지 볼 수 없습니다. 계속 확인하고, 알게 되면 알려 드리겠습니다.

기다리지 않으실 거라면, 입금한 뒤 되도록 오래 있다가 거래하세요. 한 시간보다 하루가 훨씬 낫습니다.`,late:e=>`<i>${e}에 있었던 일입니다. 이제야 알려 드립니다.</i>`,stop:(e,t,o,n,s)=>`📉 <b>산 코인이 ${s}% 이상 내렸습니다</b>
${ce(`${re(e)}, 구매가보다 ${ze(t)} 내림. 구매 금액 ${se(o)}, 지금 ${se(n)}`)}

손절할까요? 승인하기 전에는 아무것도 팔지 않습니다.

${s}%라는 기준은 설정에서 바꿀 수 있습니다.`,profit:(e,t,o,n,s)=>`📈 <b>산 코인이 ${s}% 이상 올랐습니다</b>
${ce(`${re(e)}, 구매가보다 ${ze(t)} 오름. 구매 금액 ${se(o)}, 지금 ${se(n)}`)}

익절할까요? 승인하기 전에는 아무것도 팔지 않습니다.

${s}%라는 기준은 설정에서 바꿀 수 있습니다.`,kept:e=>`${re(e)}: 그대로 둡니다. 가격이 절반쯤 되돌아오거나 더 사기 전에는 같은 알림을 보내지 않습니다.`,alerts:(e,t,o)=>{const n=[t!==null&&`${t}% 내리`,o!==null&&`${o}% 오르`].filter(Boolean).join("거나 ").replace(/내리$/,"내릴").replace(/오르$/,"오를");return`🔔 <b>가격 알림</b>

${e.length?`${e.join(`
`)}

지우려면 아래에서 누르세요.`:"아직 없습니다."}

<code>비앤비 1000 넘으면 알려줘</code>, <code>페페 10% 내리면 알려줘</code>처럼 보내면 추가됩니다.${n&&`

산 코인이 ${n} 때도 알려 드립니다.`}`},alertLine:(e,t,o)=>`${e.emoji} ${X(fe(e))} ${ue(o)} USDT ${t==="above"?"이상":"이하"}`,alertShort:(e,t,o)=>`${co(e)} ${ue(o)} ${t==="above"?"이상":"이하"}`,alertHead:`🔔 <b>이렇게 되면 알려 드리겠습니다</b>

`,alertSet:(e,t,o)=>`${e}

지금 ${ue(t)} USDT. ${ze(o)==="0%"?"거의 다 왔습니다.":`${ze(o)} 더 ${o>0?"올라야":"내려야"} 합니다.`}`,ofCost:(e,t)=>` 구매가보다 ${e}% ${t==="above"?"높은":"낮은"} 가격입니다.`,alertPassed:(e,t)=>`${re(e)}: 이미 그 가격입니다. 지금 ${ue(t)} USDT입니다.`,alertFar:(e,t,o)=>`${e.emoji} <b>${re(e)}</b>

지금 가격은 ${ue(o)} USDT라 차이가 큽니다. ${ue(t)} USDT가 맞나요?`,untraded:`

지금은 AnomaPay에서 이 코인을 거래할 수 없습니다.`,alertHit:(e,t,o,n)=>`🔔 <b>${X(fe(e))}, ${ue(t)} USDT에 닿았습니다</b>

지금 ${ue(o)} USDT, 알림을 건 뒤로 ${Be(n)}.

아무것도 거래하지 않았습니다.`,later:ve.ko.later,laterAsk:e=>`${je.later(e)}할까요?`,laterSet:e=>`그 가격이 되면 물어보겠습니다. <b>${je.laterAsk(e)}</b>
승인하기 전에는 아무것도 거래하지 않습니다.`,laterDue:(e,t,o,n,s)=>`🔔 <b>${X(fe(e))}, ${ue(t)} USDT에 닿았습니다</b>

지금 ${ue(o)} USDT, 부탁하신 뒤로 ${Be(n)}.

${ce(je.laterAsk(s))} 승인하기 전에는 ${s.side==="buy"?"사지":"팔지"} 않습니다.`,blind:(e,t)=>`⚠️ <b>가격을 볼 수 없는 코인이 있습니다</b>
${ce(`${Ta(e)}${e.length>3?` 외 ${e.length-3}개`:""}`)}

${t}부터 가격이 들어오지 않습니다. 다시 들어올 때까지는 가격 알림도, 산 코인이 많이 내리거나 올랐다는 알림도 보내 드리지 못합니다. 들어오면 이어서 지켜봅니다.`,tooManyAlerts:e=>`알림은 ${e}개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.`,when:ve.ko.when,plans:e=>`🗓️ <b>예약 구매</b>

${e.length?`${e.join(`
`)}

지우려면 아래에서 누르세요.`:"아직 없습니다."}

<code>매일 9시 비앤비 5달러 사줘</code>, <code>매주 월요일 저녁 8시 테슬라 20달러</code>처럼 보내면 추가됩니다.

저는 물어보기만 합니다. 살 때마다 승인이 필요합니다.`,planLine:(e,t,o)=>`${e.emoji} ${X(fe(e))} ${se(t)}어치, ${o}`,planShort:(e,t,o)=>`${co(e)} ${se(t)}, ${o.every==="day"?"매일":o.every==="week"?wa[o.weekday??1]:`${o.monthday??1}일`} ${Ie(o.hour)}:${Ie(o.minute)}`,planSet:(e,t,o,n)=>`🗓️ <b>때가 되면 물어보겠습니다</b>

${e}
첫 번째: ${t}부터 한 시간 안${o?` (${X(o)})`:""}${n}

살 때마다 승인이 필요합니다.

👁️ 늘 같은 때에 같은 금액만큼 사면, 모두 같은 사람의 거래라는 것을 남이 알아챌 수 있습니다. 그래서 물어보는 시각을 매번 바꿉니다. 금액도 가끔 바꿔 보세요.`,countInUtc:`

지갑을 한 번 열기 전까지는 세계 표준시(UTC)로 셉니다. 한국 시간보다 9시간 늦습니다. 그 뒤로는 계신 곳의 시간으로 셉니다.`,planDue:(e,t,o,n)=>`🗓️ <b>예약한 구매 시간입니다</b>
${ce(`${e.emoji} ${re(e)} ${se(t)}어치${n===void 0?"":`, 지금 가격 ${ue(n)} USDT`}`)}
${o}

승인하기 전에는 아무것도 사지 않습니다.`,planUntraded:e=>`🗓️ <b>예약한 구매 시간인데 지금은 살 수 없습니다</b>
${ce(e)}

지금은 AnomaPay에서 이 코인을 거래할 수 없습니다. 다음 예약 때 다시 물어보겠습니다.`,planMissed:(e,t)=>`🗓️ <b>예약한 구매를 놓쳤습니다</b>
${ce(e)}

아무것도 사지 않았습니다. ${t}에 물어봤어야 하는데 그러지 못했습니다. 다음 예약 때 다시 물어보겠습니다.`,planSkipped:"이번은 건너뜁니다. 다음 예약 때 다시 물어보겠습니다.",planGoing:"이 예약 구매는 이미 나갔습니다. 끝나면 여기로 알려 드립니다.",planDone:e=>`이 예약 구매는 이미 했습니다: ${e}. 다음 예약 때 다시 물어보겠습니다.`,planStopped:"예약을 지웠습니다. 다시 묻지 않습니다.",tooManyPlans:e=>`예약은 ${e}개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.`,limit:e=>e===null?"제한 없음":se(e),settings:e=>`⚙️ <b>설정</b>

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

${uo.ko}`)+`

계좌와 돈은 지갑에 그대로 있습니다. 다시 지켜보게 하려면 지갑 설정에서 켜세요.`,notWatching:e=>`<b>이제 이 계좌를 지켜보지 않습니다</b>

보기 전용 열쇠를 지웠습니다. 그래서 잔고를 읽거나 미리 알려 드릴 수 없습니다.${e?"":` ${uo.ko}`}

이 열쇠는 바꿀 수 없습니다. 누가 전에 베껴 갔을 것 같으면 지갑 설정에서 새 계좌를 만들고 돈을 옮기세요. 저를 다시 켜는 것도 거기서 할 수 있습니다.`,profile:{short:"내 주소를 남기지 않는 BNB Chain 거래 봇. 기록에는 거래만 남고, 누가 했는지는 남지 않습니다. 비공식, 오픈소스.",about:`거래는 보여도, 누군지는 안 보입니다.

• AnomaPay 안에서 사고팔아서 공개 기록에 누가 했는지 남지 않습니다
• 돈을 움직이는 열쇠는 폰에만 있습니다. 봇은 볼 수만 있습니다
• 가격 알림, 예약 구매, 산 코인이 많이 내리거나 오를 때 먼저 말을 겁니다
• 가짜 돈으로 전부 해 볼 수 있습니다

비공식 오픈소스 프로젝트이며, Anoma, AnomaPay, Binance가 만든 것이 아닙니다.`,commands:{start:"메뉴",buy:"구매",sell:"판매",balance:"내가 가진 것",stranger:"남이 보는 것",alerts:"가격 알림",plans:"예약 구매",settings:"한도와 그 밖의 설정",practice:"가짜 돈으로 연습",language:"한국어 / English",help:"쓸 수 있는 말",forget:"봇이 아는 내 정보 지우기"},menuButton:"지갑"}},Ao={en:Ue,ko:je};function dc({openly:e,coverTold:t,lang:o},n){if(e)return{text:Bs(n),explains:!1};const s=!t&&Ur(n);return{text:s?`${n}

${Ao[o??"en"].covered}`:n,explains:s}}const uc=`abandon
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
`),Ma=e=>e.normalize("NFKC").toLowerCase().split(/[^\p{L}]+/u).filter(Boolean),Na=new Set(uc);function ut(e){const t=[...new Set(Ma(e))];return{words:t.length,known:t.filter(o=>Na.has(o)).length}}const hc=/(?<![\w/])(?:0x)?(?:[\da-f]\s?){63}[\da-f](?![\da-z])/i;function pc(e){if(hc.test(e))return"key";const{words:t,known:o}=ut(e);if(t>=12&&o>=t*.8)return"words";let n=0;return Ma(e).some(s=>(n=Na.has(s)?n+1:0)>=8)?"words":void 0}const mc=/(?:https?:\/\/|\bwww\.)\S+|\b[a-z\d-]+(?:\.[a-z\d-]+)*\.[a-z]{2,}\/\S+/gi,Jn=/0x(?:[\da-fA-F]{64}|[\da-fA-F]{40})(?![\da-zA-Z])|(?<![\da-zA-Z])(?=[A-Za-z]*[1-9])[1-9A-HJ-NP-Za-km-z]{32,}(?![\da-zA-Z])/g;function fc(e,t,o){const n=l=>{const d=kt(e,l)??kt(e,o?.(l)??"");return d?.symbol===ee?void 0:d?.address};let s=!1,a;const r=new Set;return{text:t.replace(mc,l=>{const d=l.match(Jn)??[];if(!d.length)return l;const y=d.map(n).findLast(Boolean);return s||=!y,` ${y??""} `}).replace(Jn,l=>{const d=n(l);return d?r.add(d):kt(e,l)||(a??=l),d??l}),lost:s,stranger:a,coin:r.size===1?[...r][0]:void 0}}const Ia=["what","instead","private","wait","safe","words","cost","time","where","gone","stocks","advice","history"],bc=e=>Ia.includes(e),yc=[["instead",/\b(?:instead of|rather than|why not|better than|different from|difference|have (?:its|their) own|my (?:own |existing )?anoma ?pay account)\b.*(?:anoma|app|bot|here|$)|\banoma\w* .*\b(?:own (?:app|bot)|telegram bot)\b/,/(?:아노마 ?페이|anoma ?pay).*(?:앱|계좌|계정|봇|차이|말고|대신|있는데|되지)/],["deposit",/\b(?:sent|deposit\w*|transferred|paid in)\b.*(?:n't|\b(?:not|never|nothing|missing|where))\b|\bnot (?:arrived?|showing|received)\b|\bwhere (?:do|can) i (?:get|find|buy) (?:some )?usdt\b/,/(?:입금|돈|송금|보냈)\S* (?:\S+ )?안 ?(?:와|왔|보여|보이|떠|뜨|나와|도착)|안 ?들어[왔와오]|어디로 ?(?:\S+ )?(?:보내|넣|입금)/],["wait",/\b(?:how (?:long|many (?:days|hours))|when|why|do i|should i|must i|have to|need to)\b.*\bwait(?:ing)?\b(?!.*\b(?:finish\w*|done|complet\w*|arriv\w*|confirm\w*|go through)\b)|\b(?:how (?:long|soon)|when)\b.*\bafter (?:a |the |my |i )?(?:deposit\w*|put\w*|pay\w*)|\bwhen (?:should|can|do|may|must) i (?:start |make )?(?:a |my |the )?(?:first )?trad(?:e|ing)\b|\b(?:well|better) hidden\b|\bhide better\b|\b(?:until|when|how long)\b.* hidden\b|\b(?:hard|hardly|easy|easily)\b.*\blink(?:ed)?\b|\blucky guess\b|\bnarrow\w*\b|\bcount\w* (?:the )?other/,/쉽게 ?알 ?수|짐작(?:으로)?|좁(?:힌|힐|혀|아|은)|어떻게 ?(?:세|셌|셉)|언제(?:쯤)? ?숨|왜 ?기다|며칠|몇 ?일(?!전)|얼마나 ?(?:오래 ?)?기다|기다려야|언제(?:쯤|부터)? ?(?:거래|매매)(?!.*(?:끝|완료|체결))|(?:입금|넣)\S* (?:\S+ )?(?:바로|곧바로|곧장|언제|얼마나(?! ?걸))|잘? ?숨[기을] ?(?:좋을 ?)?때/],["words",/\b(?:seed|mnemonic|recovery|back ?up|restore|private keys?|secret (?:keys?|phrase|words?)|24 words|(?:lost|lose|losing|forgot|forget|find|where are|what are) (?:my |the )?words|password|log ?in|(?:lost|lose|losing|broke|change[ds]?|new|two|both|second|another|other|different) (?:my |a |the )?(?:phones?|devices?)|(?:phone|device) (?:is |was |got |gets )?(?:lost|stolen|broken|dies|died))\b/,/시드|니모닉|복구|복원|되찾|백업|(?:개인|비밀|프라이빗) ?키|단어|비밀 ?번호|비번|로그인|(?:폰|기기)[을를이가은는]? ?(?:잃|분실|잊|바꾸|바꿨|바뀌|고장|도난|훔|깨)|(?:새|다른|두) ?(?:폰|핸드폰|휴대폰|기기)|기기 ?변경/],["safe",/\b(?:safe|safety|safely|secure|security|hack(?:s|ed|ers?|ing)?|steal(?:s|ing)?|stolen|scam(?:s|mers?)?|legit|rug(?:pull)?|trust(?:ed|worthy)?|audit(?:s|ed)?|why (?:do|does|can|should|must) .*\b(?:see|know|watch|read|look at)\b.*\b(?:my (?:balance|account|money|trades|coins)|everything)|custody|(?:non-?)?custodial|risk(?:s|y)?|keys?|lose (?:my |all )*(?:money|funds)|a lot of money|is (?:this|it) (?:for )?real)\b/,/왜 ?(?:\S+ )*(?:잔고|계좌|거래|돈)\S*(?: (?:\S+ )?)?(?:보|봐|볼|아는|알)|(?:잔고|계좌|거래|돈)\S* ?왜 ?(?:보|봐|볼|아는|알)|안전|보안|해킹|해커|훔쳐|훔치|먹튀|사기(?:야|인|예|이|임|냐|는|죠|꾼|아)|믿을|믿어도|믿고|위험|열쇠|(?:^| )키[는를가은] |떼먹|큰 ?돈|(?:가져|빼)(?:가|갈)|^(?:이거|이게|이건|여기) ?(?:진짜|실화|리얼)(?:야|예요|에요|인가|냐|임|입니까)/],["gone",/\b(?:disappears?|vanish(?:es)?|offline|(?:shuts?|goes) down|(?:is|are) (?:the |your )?(?:anoma ?pay|bot|servers?|service|app|wallet|site|it|this) down|goes (?:away|bankrupt)|stops? (?:working|running)|(?:if|when) .*(?:stops?|closes?|gone|dies|fails?))\b/,/(?:봇|서버|페이|서비스|회사|아노마)\S* ?(?:사라|없어|망하|망해|망할|멈추|멈춰|멈출|꺼지|꺼져|닫|중단|종료|죽|파산)|(?:사라지|없어지|망하|멈추)면/],["time",/\b(?:how (?:long|fast|quick|slow)|slow(?:er)?|fast(?:er)?|quick(?:er)?|speed|stuck|pending|takes? (?:so |too |this )?long|snip(?:e|er|ing)|did (?:it|that) (?:work|go through))\b/,/얼마나 ?걸|오래 ?걸|시간[이은]? ?(?:얼마나|오래|걸)|느려|느린|느리|빨라|빠르|빠른|속도|몇 ?(?:분|초)|언제 ?(?:끝|완료|체결)|안 ?끝나|멈췄|멈춘|스나이[핑퍼]/],["cost",/\b(?:fees?|gas|slippage|commissions?|costs?|charges?|expensive|free)\b|^how much(?: is (?:it|this))?\W*$/,/수수료|가스비|슬리피지|비용|공짜|무료|떼(?:가|어)|^(?:이거 ?|이건 ?)?얼마(?:야|예요|에요|죠|지|인가요?|입니까)?\W*$/],["private",/\b(?:private|privately|privacy|anonym\w*|track(?:s|ed|ing|able)?|trac(?:e|es|ed|eable|ing)|visible|hidden|hides?|public record|on-?chain|bscscan|(?:who|can|could|do|does|will) (?!i\b|you know\b).*\b(?:sees?|knows?|find out|read|tell (?:that|who|it)|find me|follow me))\b/,/익명|추적|프라이버시|사생활|공개|들키|(?:누가|남이|남들이|남한테|다른 ?사람|바이낸스|정부|국세청|경찰|텔레그램|친구).*(?:알|볼|봐|보|읽)|(?:숨|가려|감춰)\S* ?(?:지|져|줘|주|나|돼|되)|티 ?(?:나|안)|보이(?:나|냐|니|는|지|죠)|(?:안|진짜|정말|다) 보여|주소\S* 보여/],["stocks",/\b(?:real|actual) (?:shares?|stocks?)\b|\b(?:stocks?|shares?)\b.*\breal\b|\bdividends?\b/,/진짜 ?주식|주식.*(?:진짜|실제)|배당/],["advice",/\b(?:recommend\w*|suggest\w*|advice|gainers?|trending|predict\w*|(?:what|which)\b.*\b(?:buy|good|best)|(?:best|good) (?:coins?|tokens?|stocks?))\b/,/추천(?!인)|전망|유망|급등주|좋은 ?(?:코인|종목|주식)|뭐가 ?(?:좋|오를)|뜨는|뜰 ?(?:코인|종목)/],["history",/\b(?:history|transactions?|trades|past orders|statement|export|csv|tax(?:es)?)\b/,/내역|기록|세금|영수증|(?:내|지난|최근) ?거래/],["where",/\b(?:kyc|passport|id card|identity|verif\w+|sign ?up|regist\w+|e-?mail|phone number|how old|under ?age|minor|country|countries|(?:in|from) the us|usa|united states|america|region|available in|(?:il)?legal|allow(?:s|ed)?|banned|who can use|where (?:can i use|does (?:it|this) work))\b/,/신분증|(?<!수익 ?)인증|가입|이메일|전화번호|나이|미성년|몇 ?살|나라|국가|미국|한국|해외|외국|합법|불법|허용|금지|(?:누가|어디서?) ?(?:쓸|쓰|써|사용|돼|되)/],["what",/\b(?:what(?:'?s| is| are) (?:this|that|you|it|the bot|anoma\w*)|who (?:are you|made|makes|built|runs|owns|created|is behind)|are you (?:an? |the )?(?:bot|human|real|robot|person|ai|binance|anoma\w*|telegram)|official|unofficial|anoma ?pay|open ?source|source code|github|about (?:you|this bot)|different|why should i use|make this)\b/,/(?:너|넌|이거|이건|이게|봇)[은는이]? ?(?:대체 |도대체 )?(?:뭐|누구|뭔|무엇|무슨|정체)|공식|누가 ?만(?:들|든)|만든 ?(?:사람|곳|데|것|거)|소스|깃허브|아노마 ?페이|아노마[가는란]? ?(?:뭐|무엇|뭔|뭡)|사람(?:이야|이에요|이세요|인가| 있)|차이|뭐가 ?(?:달라|다르|다른)|왜 ?(?:써|쓰)/],["withdraw",/\b(?:withdraw\w*|(?:get|take|move|pull) (?:my |all |the )*(?:money|funds|usdt) (?:out|back))\b/,/출금|인출|돈\S*(?: (?:\S+ )?)?(?:빼|뺄|뽑|꺼내)/],["deposit",/\b(?:deposit\w*|top ?up|(?:add|put in|fund) (?:my )?(?:money|funds|usdt|account|wallet)|bep-?20)\b/,/입금|충전|돈\S*(?: (?:\S+ )?)?넣/]],wc=[["instead",/\banoma\w*\b.*\b(?:own (?:app|bot)|telegram bot)\b/],["deposit",/\b(?:which|what) (?:network|chain)\b|(?:어느|무슨|어떤) ?(?:네트워크|체인|망)|(?:돈|입금)\S* ?(?:들어왔|왔|됐|되었)(?!으|을)/],["wait",/\b(?:hard|hardly|easy|easily)\b.*\blink(?:ed)?\b(?!.*\b(?:me|my)\b)|\blucky guess\b|\bnarrow\w*\b/],["private",/\blink(?:s|ed|ing)? (?:(?:this|that|it|my) (?:\w+ )?)?(?:to|with) (?:me|my)\b/],["safe",/\bcan (?:you|it|the bot|this bot|anyone|anybody|somebody|someone|they|anoma\w*) (?:\w+ )?(?:spend|take|use|move|touch|access) (?:all )?(?:of )?my (?:money|funds|coins|usdt|crypto|balance)\b(?!.*\bto\b)|사기 ?(?:아니|아냐|맞)/],["time",/\b(?:trade|order|swap|it|this)(?:'s| is)? (?:still )?(?:stuck|pending)\b|\b(?:is|was) (?:it|my (?:trade|order|swap|payment)) (?:done|finished|completed?|filled|through)\b|(?:거래|주문|구매|판매|매수|매도|송금|체결|완료)\S* ?(?:됐|되었|된 ?거|끝났)(?!으|을)/],["cost",/(?<!\b(?:no|without) )\bfees?\??$|수수료[는가은]?\??$/]],es=/\?|^(?:and |so |but |ok |hey |hi |please )?(?:how|what|what's|whats|why|which|who|where|when|is|are|am|can|could|do|does|did|should|will|would|tell me)\b|얼마|어떻|왜|뭐|뭘|뭔|무엇|무슨|언제|누가|누구|어디|어때|(?:나요|까요?|냐|니|죠|되나|돼|되|임)$|알려/,gc=/\bshould i (?:buy|sell|trade|invest|hold|get)\b|\bwhat to buy\b|\b(?:buy|get|pick|choose) (?:me )?(?:something|anything|the best|a good)\b|\b(?:is|are) .*\bgood (?:buy|investment|time|idea|coin|token)\b|^(?:will|is|are|does|do|can) (?!.*\b(?:alert|tell|notify|remind|if|when|buy|sell)\b).*\b(?:go(?:ing)?(?: to go)? (?:up|down)|pump|dump|moon|rise|crash)\b|(?:^|\s)(?:뭐|뭘|무엇을|어떤 ?거|어느 ?거) ?(?:사지|살까|사야|사면)|추천(?!인)|(?:살까|팔까) 말까|오를까|떨어질까|내릴까|(?:오를|떨어질|내릴) ?(?:것|거) ?같|(?:사|팔아)도 ?(?:돼|되|될|괜찮)/,$c=/^(?:how|what|what's|whats|which|where|why|who|should|어떻게|어떡해|어디|어디서|뭐|뭐야|뭐라고|뭘|뭐를|무엇을|무엇|무슨|어떤|왜|(?:방)?법[은이을]?)$/,So=e=>e.normalize("NFKC").toLowerCase().replace(/[’‘`´]/g,"'").replace(/\s+/g," ").trim(),Oa=e=>$c.test(e),po=e=>{const t=So(e);return es.test(t)||es.test(t.replace(/[!.~\s]+$/,""))},kc=e=>gc.test(So(e)),vc=e=>wc.find(([,t])=>t.test(So(e)))?.[0];function sn(e){const{words:t,known:o}=ut(e);if(t>=3&&o===t)return;const n=So(e);return yc.find(([,s,a])=>s.test(n)||a.test(n))?.[0]}class Ac{constructor(t,{parts:o,broken:n},s){this.raw=t,this.asked=s,this.parts=o,this.broken=n,this.named=this.every("coin").map(a=>a.token),this.coins=[...new Set(this.named)].filter(a=>a.symbol!==ee),this.only=this.coins.length===1?this.coins[0]:void 0,this.odd=this.every("odd").map(a=>a.text),this.trade=this.has("buy","sell","swap"),this.rhythm=this.has("every"),this.amounts=this.has("cash","number","percent"),this.negative=o.some(a=>"sign"in a&&a.sign==="-"),[this.condition]=[["if"],["up","down","above","below","hit"],["at"]].map(a=>o.findIndex((r,i)=>a.includes(r.is)&&(r.is!=="at"||this.priced(i)))).filter(a=>a>=0),this.level=this.condition!==void 0||this.has("limit")}parts;broken;named;coins;only;odd;trade;rhythm;amounts;negative;condition;level;has(...t){return this.parts.some(o=>t.includes(o.is))}every(t){return this.parts.filter(o=>o.is===t)}values(t){return[...new Set(this.every(t).map(o=>Number(o.n)))]}korean(t){const o=this.parts[t];return!!o&&"text"in o&&/[가-힣]/.test(o.text)}priced(t){const o=this.parts[this.korean(t)?t-1:t+1];return o?.is==="cash"||o?.is==="number"||o?.is==="percent"&&o.sign!==""&&!this.has("alert")}}const Ea=16,xo=1e-4,be=(e,t)=>({kind:"unknown",reason:e,...t&&{word:t}});function To(e,t){const o=e.coins[0]??(e.odd.length?void 0:t),n=e.odd.filter(s=>!Oa(s));return o?o.swapProviders.length?{token:o}:{no:be("not-tradable",o.symbol)}:n.length?{no:be("no-token",n.reduce((s,a)=>a.length>s.length?a:s))}:e.has("swap")||!e.named.length?{}:{no:be("cash-token")}}function Ba(e){const[t,o]=[e.values("cash"),e.values("number")],[n=0,s]=t.length?t:o,a=t.length>0||n>=1||e.asked&&!e.trade,r=e.every(t.length?"cash":"number")[0]?.n??"";return!n||s!==void 0||!a||r.length>Ea||e.negative||e.has("percent","part","all","except","count")?{sure:!1}:{spend:r,sure:t.length+o.length===1}}function Sc(e){const t=e.asked?.purpose==="sell"&&!e.trade&&!e.coins.length,o=[...new Set([...e.values("percent").map(r=>r/100),...e.every("part").map(r=>r.n),...t?e.values("number").map(r=>r/100):[]])];if(e.negative||e.has("cash","count")||e.has("number")&&!t||e.every("percent").length+e.every("part").length>1)return;if(e.has("all")&&!e.has("except"))return o.every(r=>r===1)?1:void 0;const[n=0,s]=o,a=e.has("except")&&n>0?1-n:n;return s===void 0&&a>=xo&&a<=1?a:void 0}function La(e){const[t=0,o]=[...e.every("count").map(n=>n.n??0),...e.values("number")];return!e.has("cash")&&o===void 0&&!e.negative&&t>0&&t<1e15?t:void 0}const On=({odd:e},t,o)=>e.length||!o?{kind:"unsure",guess:t,odd:e}:t;function tt(e,t){const{spend:o=e.trade?void 0:t?.spend,sure:n}=Ba(e),{token:s,no:a}=To(e,t?.token);if(a&&!(o&&a.kind==="unknown"&&a.reason==="cash-token"))return a;if(!s)return{kind:"pick",purpose:"buy",...o&&{spend:o},...e.has("memes")?{shelf:"meme"}:e.has("stocks")?{shelf:"stock"}:{}};const r=o?void 0:La(e);if(!o)return{kind:"pick",purpose:"buy",token:s,...r&&{many:r}};const i=e.trade&&e.coins.length>0&&!e.has("cash");return On(e,{kind:"buy",token:s,spend:o,...i&&{bare:i}},n||t?.spend===o&&!e.has("cash","number","percent","part","all","except","count"))}function an(e,t){const o=Sc(e)??(e.trade||e.has("cash","number","percent","part","count")?void 0:t?.fraction);if(e.has("except")&&!e.has("percent","part","cash","number","count"))return be("one-at-a-time");const{token:n,no:s}=To(e,t?.token);if(s)return s;const[a=0,r]=e.values("cash"),[i,c]=o||!n||e.has("percent","part","all")?[]:[La(e),r===void 0&&!e.has("number","count")&&!e.negative&&a<1e15?a:void 0];return!n||!o?{kind:"pick",purpose:"sell",...n&&{token:n},...o&&{fraction:o},...i&&{many:i},...c&&{worth:c}}:On(e,{kind:"sell",token:n,fraction:o},!0)}function ts(e){if(!e.has("swap"))return e.has("sell")?"sell":"buy";const t=e.parts.find((n,s)=>n.is==="coin"&&e.parts[s+1]?.is==="to"&&e.korean(s+1));if(t)return t.token.symbol===ee?"sell":"buy";if(e.named.length&&!e.coins.length&&e.parts.some((n,s)=>n.is==="coin"&&e.parts[s-1]?.is==="to")||e.named.length===1&&e.coins.length===1&&!e.has("cash","number")&&e.has("percent","part","all"))return"sell";const o=e.parts.filter(n=>n.is==="coin"||n.is==="cash").at(-1);return o&&e.named.length+e.every("cash").length>1&&(o.is==="cash"||o.is==="coin"&&o.token.symbol===ee)?"sell":"buy"}function rn(e,t){const[o,n,s,a]=[new Set(e.every("every").map(x=>x.every)),new Set(e.every("weekday").map(x=>x.n)),new Set(e.every("monthday").map(x=>x.n)),e.every("time")],[r]=o;if(!(o.size<=1&&n.size<=(r==="week"?1:0)&&s.size<=(r==="month"?1:0)&&[...s].every(x=>x>=1&&x<=28)&&(r||!a.length))||e.level||e.has("sell","later","oddtime"))return be("time");const c=r?{every:r,hour:a[0]?.hour??9,minute:a[0]?.minute??0,...r==="week"&&{weekday:[...n][0]??1},...r==="month"&&{monthday:[...s][0]??1}}:t?.time,{token:l,no:d}=To(e,t?.token);if(d)return d;const y=Ba(e),M=y.spend??t?.spend;return!l||!M||!c?{kind:"pick",purpose:"plan",...l&&{token:l},...M&&{spend:M},...c&&{time:c}}:On(e,{kind:"plan",token:l,spend:M,time:c},y.sure||y.spend===void 0)}function Ca(e,t){const{token:o,no:n}=To(e,t?.token);if(n)return{missing:n};const s={missing:{kind:"pick",purpose:"alert",...o&&{token:o}}};if(!o)return s;const{condition:a,odd:r}=e,i=e.parts.flatMap((J,Y)=>J.is==="cash"||J.is==="number"||J.is==="percent"?[{...J,i:Y}]:[]),[c,l]=a===void 0||!e.trade?i:e.korean(a)?i.filter(J=>J.i<a).slice(-1):i.filter(J=>J.i>a).slice(0,1),d=e.has("down","below")||c?.sign==="-",y=e.has("up","above")||c?.sign==="+",M=d?"below":y?"above":void 0;if(!c&&t?.pct&&M&&!(y&&d)&&!r.length)return{found:{token:o,pct:t.pct,when:M}};const x=Number(c?.n);if(!c||l||!(x>0)||y&&d)return s;const F=c.i,_=r.length?{odd:r}:{};if(c.is==="percent"&&!M&&!r.length)return x<100?{missing:{...s.missing,pct:x}}:{found:{token:o,pct:x,when:"above"},used:F};if(c.is==="percent")return M&&!(d&&x>=100)?{found:{token:o,pct:x,when:M,..._},used:F}:s;const j=(e.has("by")||c.sign!==""||e.has("up","down"))&&!e.has("above","below","hit","to","at");return{found:{token:o,price:x,...M&&{when:M},...j&&{move:j},..._},used:F}}function cn(e,t){const o=Ca(e,t);return"missing"in o?o.missing:{kind:"alert",...o.found}}function xc(e,t,o){const[n,s]=e.parts.filter((i,c)=>c!==o&&["cash","number","percent","part","all","count","except"].includes(i.is));if(!n||s||"sign"in n&&n.sign)return{side:t};const a="n"in n?Number(n.n):NaN;if(t==="buy")return(n.is==="cash"||n.is==="number")&&a>0&&n.n.length<=Ea?{side:t,amount:a}:{side:t};const r=n.is==="all"?100:n.is==="part"?a*100:n.is==="percent"?a:0;return r>=100*xo&&r<=100?{side:t,share:r}:{side:t}}function Tc(e){const[t,o]=e.coins,[n,s]=e.values("percent"),a=/손절|스탑|\b(?:stop|loss)\b/i.test(e.raw)?"below":"above";if(!(!t||o||e.odd.length||!n||s||a==="below"&&n>=100||e.has("cash","number","part","count","except")))return t.swapProviders.length?{kind:"when",side:"sell",share:100,token:t,pct:n,when:a,ofCost:!0}:be("not-tradable",t.symbol)}const Pc=[[/^((내\s*)?(잔고|잔액|계좌|지갑|돈|손익|수익률?|보유\s*(코인|종목)|포지션)|(\S+\s+){0,3}얼마나?\s*(있|남|벌|잃|가지고|갖고)\S*|(내\s*)?(잔고|잔액|손익|수익|돈)(은|는|이|가)?\s*얼마\S*|(내\s*)?돈(은|이)?\s*어디\S*(\s*있\S*)?|(what('?s|\s+is)\s+)?((my|open)\s+)*(balance|portfolio|holdings|positions?|wallet|money|profits?|pnl)|where('?s|\s+is|\s+are)\s+my\s+(money|balance|funds|usdt|coins)|what('?s|\s+is)\s+in\s+(my|the)\s+(wallet|account)|is\s+(this|it)\s+(real|pretend|fake)\s+money|((이거|이건|이게|지금)\s*)?(진짜|가짜|실제)\s*돈(이야|이에요|인가요?|입니까|이냐|이죠|이지|맞\S*)|what\s+do\s+i\s+have|(how\s+(much|many)|what)\b.*\bi\s+(have|own|hold))$/,"balance"],[/^(남(이|들이)\s*보는\s*(것|거|걸|나|내\s*모습)|남에게\s*보이는\s*(것|거)|남(의|들)\s*눈(으로\s*보기)?|남|(누가|남(이|들이))\s*((뭐|뭘|무엇을)\s*)?(봐|볼|보)\S*(\s*수\s*있\S*)?|who (can see|sees)\b.*|(how\s+well\s+)?am\s+i(\s+(well|really|still|now))*\s+(hidden|private|anonymous|visible|exposed)(\s+now)?|how\s+(well\s+)?(hidden|private|anonymous)\s+am\s+i(\s+now)?|((나|저)(는|은)?\s*)?((지금|얼마나|잘|제대로)\s*)*(숨|들키|들켰)\S*(\s*있\S*)?|(the\s+)?stranger|strangers?('s)?\s*view|others(\s+see)?|what\s*(do\s*)?(others|strangers)\s*see(\s+of\s+me)?|eye)$/,"eye"],[/^(입금|충전|돈\s*넣기|(돈|입금)\s*어떻게\s*(넣|해|하)\S*|((내|입금|지갑|계좌)\s*)*주소(는|가)?(\s*(뭐|어디)\S*)?|deposit|add\s*(money|funds)|top\s*up|where\s+(do|should|can|must)\s+i\s+(send|transfer)\b.*|((what('?s|\s+is)|where('?s|\s+is))\s+)?((my|the|deposit|wallet)\s+)*address)$/,"deposit"],[/^(출금|인출|송금|보내기|돈\s*빼기|withdraw(al)?|send|send\s*out|send\s*money)$/,"withdraw"],[/^(규칙|((내|하루|오늘|한\s*번)\s*)*(한도|설정)(는|은|가|이|를|을)?(\s*얼마\S*|\s*[\d.,]+\s*(달러|불|usdt)?(으로|로)?(\s*(해|바꿔|올려|내려|설정)\S*(\s*줘\S*)?)?|\s.*(바꿔|바꿀|변경|올려|올릴|높여|내려|낮춰|늘려|줄여)\S*(\s*줘\S*)?)?|rules|(my\s+)?limits?|((daily|day)\s+)?limit\s+(to\s+)?\$?[\d.,]+(\s*(usdt|dollars?))?|(change|raise|lower|increase|reduce|set)\s+(my\s+|the\s+)?((daily|day)\s+)?limits?(\s+(to|at)\s.*)?|max(imum)?\s+(per\s+)?(day|trade|buy)\b.*|daily\s+max(imum)?\b.*|((change|open)\s+(my\s+|the\s+)?)?settings)$/,"rules"],[/^((가격\s*)?(알림|알람)(\s*(추가|설정)(하기)?)?|새\s*알림|(my\s+)?alerts?|price\s*alerts?|(new|add)\s+(an\s+)?alert)$/,"alerts"],[/^(예약|(예약|정기|자동)\s*(매수|구매)|(my\s+)?plans?|schedules?|scheduled\s*buys?)$/,"plans"],[/^(목록|((코인|종목|토큰|주식)\s*)?(코인|종목|토큰|주식|목록)|((뭐|뭘|무엇을)|(무슨|어떤|어느)\s*(코인|종목|토큰|주식)[을를이가은는]?)\s*(살\s*수\s*)?있\S*|가격|시세|(coin|token|stock)?\s*list|tokens|coins|stocks|prices?|(what|which)\s+((coins?|tokens?|stocks?)\s+)?(can\s+(i|you)\s+(buy|sell|trade)|do\s+you\s+(have|trade|support)|are\s+(there|listed|supported)))$/,"tokens"],[/^(도움말|도움|도와\s*(줘요?|주세요)|사용법|어떻게\s*(써|쓰|사용|하|작동|동작)\S*|뭐\s*할\s*수\s*있\S*|고객\s*센터|상담(원|사)?|문의(하기)?|(i\s+need\s+)?help(\s+me)?|support|contact|commands|how\s+do(es)?\s+(this|it|you|the)(\s+bot)?\s+work|how\s+(to|do\s+i|can\s+i)\s+use\s+(this|it|you|the)(\s+bot)?|what\s+can\s+(you|i)\s+do)$/,"help"],[/^((i\s+have\s+)?(a\s+|some\s+|more\s+)?questions?|faqs?|q\s*&\s*a|ask(\s+you)?(\s+(something|a\s+question|questions))?|what\s+can\s+i\s+ask(\s+you)?|자주\s*묻는\s*(것|거)|((자주\s*묻는|다른)\s*)?질문(이|이요|요|들|\s*목록)?(\s*(있|할|하|좀)\S*)?|((뭐|뭘|무엇을|뭐든)\s*(좀\s*)?)?물어\s*(볼|봐)\S*(\s*(게|것|거|수|돼|되)\S*)?(\s*있\S*)?|궁금(해|한)\S*(\s*(게|것|거|점)\S*)?(\s*(있|많)\S*)?)$/,"questions"],[/^(메뉴|더\s*보기|시작|(다시\s*)?처음(으로|부터)?(\s*(다시|시작|할래|하기)\S*)*|다시\s*시작\S*|초기화\S*|홈|메인|뒤로(\s*가기)?|안녕|안녕하세요|하이|헬로우?|ㅎㅇ+|좋은\s*(아침|저녁|하루)\S*|(main\s*)?menu|home|back|start(\s+(over|again|from\s+(scratch|the\s+beginning)))?|restart|reset|begin(\s+again)?|(hi|hello|hey)(\s+(there|bot))?|good\s+(morning|afternoon|evening|night)|gm|gn)$/,"menu"],[/^(연습\s*(그만|끝|끝내기|종료|나가기)(\s*할래|\s*해줘)?|(leave|stop|end|quit|exit)\s+(the\s+)?(practice|demo)|(진짜|실제)\s*(돈|계좌)\S*(\s*할래\S*)?|실전|real\s+(money|account))$/,"leave"],[/^(모의\s*(투자|거래)|paper\s*trad(e|ing)|연습(\s*모드)?(\s*(할래|할게|시작|해볼래|하고\s*싶어)\S*)?|(start\s+)?(the\s+)?(practice|demo)(\s+mode)?|try)$/,"practice"],[/^(언어(\s*(변경|바꾸기|바꿔\s*줘))?|(한국어|한국말|영어|한글)(로)?(\s*(해\s*줘|바꿔\s*줘|변경|말해\s*줘|할래))?|(change\s+)?(the\s+)?language|((switch|change)\s+to\s+|speak\s+|in\s+)?(english|korean))$/,"language"],[/^((회원\s*|계정\s*|계좌\s*)?탈퇴|(내\s*)?(정보|기록|데이터|계정|계좌)\s*(모두|전부|다)?\s*(지우기|지워\s*줘?|삭제)|forget(\s*me)?|(delete|remove|erase|close)\s*(all\s+)?(my\s*)?(data|account|everything|history)|stop\s+watching(\s+(me|my\s+account))?)$/,"forget"],[/^(고마워요?|고맙습니다|고맙다|감사합니다|감사해요|감사|땡큐|ㄱㅅ|ㄳ|수고(했어요?|하셨습니다)?|(thanks?(\s+you)?(\s+(so|very)\s+much|\s+a\s+lot)?|thx|ty)(\s+(bro|man|mate))?)$/,"thanks"],[/^(네+|넵|넹|예|응|ㅇㅇ|ㅇㅋ|오케이|오키|좋아요?|그래요?|맞(아요?|습니다|음)|확인|승인(\s*할게요?|\s*해\s*줘요?)?|해\s*줘요?|yes(\s+please)?|yeah|yep|yup|y|ok(ay)?|sure|(that'?s\s+)?(right|correct)|do\s+it|go(\s+ahead)?|confirm|approved?|👍|👌|✅|🆗)$/,"yes"],[/^(아니요?|아뇨|ㄴㄴ+|노노|(안\s*(해|할래|사|살래)|싫어|(사지|하지)\s*마)(요|세요)?|나중에(\s*할게요?)?|no(\s+thanks?)?|nope|nah|((no|nope|nah),?\s+)?(don'?t|not\s+now|(maybe\s+)?later|forget\s+it|never\s*mind)|nvm|👎|❌)$/,"no"]],Mc=/^(?:please\s+|i\s+(?:want|need|would\s+like)\s+to\s+|i'd\s+like\s+to\s+|(?:how|where)\s+(?:do|can)\s+i\s+|(?:can|could)\s+(?:i|you)\s+)?(?:(?:show|open|see|check)\s+(?:me\s+)?(?:my\s+|the\s+)?)?|\s*(?:좀\s*)?(?:보여\s*줘|보여\s*주세요|알려\s*줘|알려\s*주세요|열어\s*줘|확인|볼래|please)$/g,Nc=/자동\s*(매매|거래)|알아서\s*(사|팔|매매|거래|투자)|\b(auto|copy)[- ]?trad(e|es|ing)\b|\b(trade|invest) for me\b/;function Ic(e){const t=e.trim().toLowerCase().replace(/^\/(\w+)(@\w+)?/,"$1").replace(/[!?.~\s]+$/,"").replace(/\s+/g," ").replace(/[’‘`´]/g,"'");if(e.trim()==="?")return{kind:"help"};if(Nc.test(t))return be("alone");for(const o of[t,t.replace(Mc,"").trim()])for(const[n,s]of Pc)if(n.test(o))return{kind:s}}const Oc=e=>e.split(/\s+/),Da=e=>new Map(e.flatMap(([t,o])=>Oc(o).map(n=>[n,t]))),Ec=Da([["buy","buy buying get getting grab purchase ape invest spend put throw"],["sell","sell selling dump unload liquidate close exit"],["swap","swap convert exchange trade turn switch"],["alert","alert alerts notify ping remind watch warn inform"],["price","price prices quote chart charts"],["deposit","deposit"],["withdraw","withdraw send transfer"],["plan","schedule scheduled recurring regularly regular auto automatic automatically dca"],["not","dont cannot not never"],["off","cancel stop delete remove undo abort clear off nevermind"],["if","if when once whenever after until till unless"],["up","up rise rises rising rose risen gain gains gained climb climbs climbed jump jumps jumped pump pumps pumped increase increases increased"],["down","down drop drops dropping dropped fall falls falling fell fallen lose loses lost crash crashes crashed dips dipped dumps decrease decreases decreased"],["above","above over exceed exceeds higher"],["below","below under beneath lower"],["hit","hit hits reach reaches reached touch touches gets becomes equals cross crosses costs moves moved"],["limit","limit"],["to","to"],["by","by"],["at","at"],["all","all everything entire whole"],["except","but except keep keeping leave leaving"],["foreign","won krw eur euro euros gbp pound pounds jpy yen cny yuan € £ ¥ ₩"],["later","tomorrow tonight later soon next"],["oddtime","hour hours minute minutes day days week weeks month months year years weekday weekdays weekend weekends biweekly hourly yearly twice every each last"],["memes","meme memes memecoin memecoins"],["stocks","stock stocks equity equities"],["filler",`of for worth with into in my mine me the a an please pls plz on some and i i'd i'll i'm i've im want wanna would like can could may will do or you u we us our let's lets go goes going gone went gonna
     ahead just now right away today immediately asap quickly quick fast hey hi hello yo ok okay yes yeah yep sure thanks thank thx ty bot sir this that it its it's is be are amount order
     place make do give gimme from using use via coin coins token tokens share shares etf etfs usd usdt dollar dollars buck bucks $ current currently market holding holdings position have has hold own got more
     another again only exactly about around extra back value then rest bag bags stack balance wallet account funds money am`]]),De="(?:해|해요|해줘|해줘요|해줘여|해주세여|해줘라|해주세요|해주십시오|해주라|해줄래|해줄래요|해주실래요|해주시겠어요|해라|하자|하고|하기|하라고|할게|할게요|할께|할래|할래요|할까|할까요|합니다|하겠습니다|하려고|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|좀|요)?",Ne="(?:줘|줘요|줘여|줘용|주세여|주세용|주셈|줘라|주세요|주십시오|주라|주라고|줄래|줄래요|주실래요|주시겠어요|줄게|줄게요|주실|주면|주시면|주고|줄)",Bc=/(?:으로|이랑|에서|까지|부터|을|를|은|는|이|가|도|만|로|의|에|랑|하고|과|와|나|요)$/u,Lc=[[["buy"],new RegExp(`^(?:사(?:${Ne}|자|자고|라|라고|봐|봐요|보자|볼게|볼래|볼까|요|죠|고|기|게|다|다줘|면|려고|려고요|두자|둬|놔|놔줘|놓자|는)?|살(?:래|래요|게|게요|께|께요|까|까요|거야|거예요|겁니다)?|삽니다|산다|사겠습니다|사(?:셈|쥬|십시오)|(?:매수|구매|구입|추매|추가매수)${De}|담아${Ne}?|담자|담을래)$`)],[["sell"],new RegExp(`^(?:팔(?:아(?:${Ne}|라|라고|요|봐|버려|버리자|치워|치우자)?|자|래|래요|게|게요|께|고|기|다|면|려고|려고요|까|까요|거야|거예요|겁니다|겠습니다)|팝니다|판다|파는|팔(?:셈|쥬|십시오)|털(?:어(?:${Ne}|버려|버리자)?|자)|(?:매도|판매|처분|청산|현금화|정리)${De}|던져|던지자)$`)],[["swap"],new RegExp(`^(?:바꿔${Ne}?|바꾸(?:자|고|기)|바꿀(?:래|게|까)요?|(?:환전|교환|스왑)${De})$`)],[["alert"],new RegExp(`^(?:알려(?:${Ne}|라|요)?|(?:알림|알람)(?:을|이|도)?${De}|울려${Ne}?|말해${Ne}?|얘기해${Ne}?|연락${De})$`)],[["price"],/^(?:가격|가격은|가격이|가격을|시세|시세는|시세가|시세를|얼마|얼마야|얼마예요|얼마에요|얼마인가요|얼마임|얼마니|얼마지|얼마죠|얼마나|차트|차트를)$/],[["deposit"],new RegExp(`^(?:입금|충전)${De}$`)],[["withdraw"],new RegExp(`^(?:(?:출금|인출|송금|전송)${De}|보내(?:${Ne}|기|자|고)?)$`)],[["line"],new RegExp(`^(?:(?:손절|익절|손절매|스탑로스)(?:선|가)?(?:을|를)?${De})$`)],[["plan"],new RegExp(`^(?:정기|정기적으로|자동|자동으로|꾸준히|예약${De})$`)],[["off"],new RegExp(`^(?:(?:취소|중지|중단|해제|삭제)${De}|그만(?:해|둬|두자|하자|할래)?|지워${Ne}?|지우(?:기|자)|꺼${Ne}?|끄(?:기|자|고)|없애${Ne}?|멈춰${Ne}?|됐어|됐어요|관둬|관두자)$`)],[["not"],new RegExp(`^(?:안|안(?:돼|되|될|사|살|팔)[가-힣]*|ᄂ+|못|싫(?:어|어요|다|은데|은데요|습니다)|마|마라|마요|마세요|말자|말래|말아${Ne}?|않(?:아|을래|을게|고)|(?:사|팔)지(?:마|마라|마요|마세요|말고|말자|말아|않아|않을래)?)$`)],[["up","if"],/^(?:오르면|오르거든|오를때|올라가면|올라오면|올랐으면|올랐을때|상승하면|상승시|상승했을때|뛰면|뛰었을때|급등하면|폭등하면|떡상하면|높아지면|높으면|비싸지면|비싸면)$/],[["up"],/^(?:오르|오를|오르거나|올라|올라갈|올라가거나|상승|상승할|급등)$/],[["above","if"],/^(?:넘으면|넘어가면|넘어서면|넘기면|넘을때|넘었을때|이상이면|이상되면|이상일때|초과하면|초과면|초과시|돌파하면|돌파시|돌파했을때|뚫으면|뚫리면|뚫었을때|위면|위로가면|위일때)$/],[["above"],/^(?:이상|이상으로|초과|위|위로|돌파|넘을|넘어|넘게|넘어갈)$/],[["down","if"],/^(?:내리면|내리거든|내릴때|내렸을때|내려가면|내려오면|떨어지면|떨어질때|떨어졌을때|하락하면|하락시|하락했을때|빠지면|빠졌을때|급락하면|폭락하면|떡락하면|낮아지면|낮으면|싸지면|싸면)$/],[["down"],/^(?:내리|내릴|내리거나|내려|내려갈|떨어|떨어질|떨어져|떨어지거나|하락|하락할|급락)$/],[["below","if"],/^(?:이하면|이하이면|이하로가면|이하일때|미만이면|미만일때|아래면|아래로가면|아래일때|밑이면|밑일때|밑돌면|깨지면|깨면|깨졌을때)$/],[["below"],/^(?:이하|이하로|미만|미만으로|아래|아래로|밑|밑으로)$/],[["hit","if"],/^(?:되면|되거든|될때|됐을때|되었을때|가면|오면|닿으면|닿았을때|도달하면|도달시|도달했을때|움직이면|변하면|찍으면|찍을때|찍었을때|이면|일때|뜨면)$/],[["hit"],/^(?:될|도달|도달할|찍을)$/],[["limit"],/^(?:지정가|지정가로)$/],[["if"],/^(?:만약|만약에|만일|때|때에|때마다|경우|경우에)$/],[["all"],/^(?:전부|전부다|다|전량|모두|모두다|몽땅|싹|싹다|전체|죄다)(?:를|을|요)?$/],[["except"],/^(?:남기고|남겨|남겨두고|남겨놓고|빼고|제외|제외하고|제외한|놔두고)$/],[["foreign"],/^(?:원|원어치|만원|만원어치|천원|유로|엔|위안|파운드)$/],[["later"],/^(?:내일|모레|글피|이따|이따가|나중|나중에|다음|다음주|다음주에|다음달|다음달에|다음에|곧)$/],[["oddtime"],/^(?:매시간|매시|격주|격일|격월|매년|평일|평일에|주말|주말에|마다|말일|월말|월초|시간|하루|일주일)$/],[["memes"],/^(?:밈|밈코인|밈코인을|밈코인도)$/],[["stocks"],/^(?:주식|주식을|주식도)$/],["filler",/^(?:어치(?:만|를|씩)?|씩|치|좀|조금|조금만|약간|살짝|코인|코인을|토큰|종목|etf[를을은는도]|지금|바로|당장|그냥|일단|오늘|제발|빨리|얼른|어서|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|해|해줘|해줘요|해주세요|해줄래|해줄래요|해라|하자|할게|할게요|할래|할래요|합니다|하고|하기|하는|싶어|싶다|싶어요|싶은데|싶은데요|싶습니다|줘|줘요|주세요|줄래|줄래요|주라|주실래요|내|제|내가|제가|나|나는|저|저는|나의|저의|네|넵|예|응|어|음|야|봇|봇아|저기|저기요|혹시|한번|한번만|한|번|만큼|정도|정도만|쯤|더|가진|가진거|가진것|가지고|가지고있는|있는|보유|보유한|보유중인|갖고|거|것|걸|그거|이거|걸로|으로|로|을|를|은|는|이|가|도|만|의|에|에서|주문|주문해|주문해줘|주문할게|넣어줘|거래|거래해줘|시장가|시장가로|현재가|현재가로|현재|안녕|안녕하세요|고마워|감사|감사합니다|고고|돈|불|설정|설정해|설정해줘|맞춰|맞춰줘|걸어|걸어줘|켜|켜줘|가격에|시세로|그리고|나머지|나머지는|남은|산|샀던|모은|들고|들고있는|이제|그럼|그러면|자|아|오|와|님|봇님|수|있나요|있어요|있어|있을까요|있니|있을까|좋겠다|좋겠어|좋겠어요|좋겠습니다|고맙겠습니다|감사하겠습니다|다시|또|다른|다른거|아무|아무거나|뭐|뭐든|돼|돼요|되나요|될까요|받아|받아요|나와|나와요|[\u110f\u1112\u1172\u116e\u110b\u1100]+)$/]],Cc=Da([["am","§am 오전 오전에"],["pm","§pm 오후 오후에"],["morning","morning mornings 아침 아침에 아침마다"],["noon","noon midday 정오 정오에 점심 점심에"],["afternoon","afternoon afternoons"],["evening","evening evenings 저녁 저녁에 저녁마다"],["night","night nights 밤 밤에 밤마다"],["midnight","midnight 자정 자정에"],["dawn","새벽 새벽에"],["day","낮 낮에"]]),Dc=[[/^(?:sun|sundays?|일요일.*|일욜)$/,0],[/^(?:mon|mondays?|월요일.*|월욜)$/,1],[/^(?:tues?|tuesdays?|화요일.*|화욜)$/,2],[/^(?:wed|wednesdays?|수요일.*|수욜)$/,3],[/^(?:thu|thurs?|thursdays?|목요일.*|목욜)$/,4],[/^(?:fri|fridays?|금요일.*|금욜)$/,5],[/^(?:sat|saturdays?|토요일.*|토욜)$/,6]],Uc="(?:sun|mon|tue|wed|thu|fri|sat)[a-z]*",jc=[[/([a-z]{2,})\/usdt?\b/g,"$1"],[/(\d) ?\/ ?(day|week|month)\b/g,"$1 §$2 "],[/\b(?:a|one) share\b/g,"1 share"],[/\btwo shares\b/g,"2 shares"],[/(?<![가-힣])(?:한|하나) ?(주|개)(?=만|씩|를|을|\s|$)/g,"1$1"],[/(?<![가-힣])두 ?(주|개)(?=만|씩|를|을|\s|$)/g,"2$1"],[/(\p{Sc}) (?=\d)/gu,"$1"],[/(\d) (?=(?:달러|달라|딸라|불|usdt|usd|dollars?|bucks?|tether|테더|%|퍼센트|프로|percent|pct|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|위안|파운드|shares?|coins?|tokens?|pieces?|units?)(?![a-z\d]))/g,"$1"],[/(\d) (?=\$(?![\p{L}\d]))/gu,"$1"],[/(\d) (?=(?:개|주|원)(?=\s|어치|씩|만|을|를|으로|$))/g,"$1"],[/(\d) (?=(?:만|천|백)\s?(?:원|달러|불))/g,"$1"],[/(s&p|\bsp|에스앤피) ?-?500(?=\s|[를을은는이가도에의로]|으로|만(?! ?(?:원|달러|불))|$)/g,"s&p"],[/(nasdaq|나스닥) ?-?100(?=\s|[를을은는이가도에의로]|으로|만(?! ?(?:원|달러|불))|$)/g,"$1"],[/(\d(?:달러|달라|딸라|불|usdt|%|퍼센트|프로)?) ?(?:이?면|일 ?(?:때|경우)에?)(?=\s|$)(?!.*(?:얼마|몇|충분)| ?돼)/g,"$1 되면 "],[/(\d\S*) ?(?:이상|넘게|초과)(?:이?나)? (?=(?:더 )?(?:오르|오를|올라|올랐을|상승|뛰|급등|폭등|떨어지|떨어질|떨어졌을|내리|내릴|내려|내렸을|하락|빠지|빠질|빠졌을|급락|폭락))/g,"$1 "],[/(?<=\b(?:drop|fall|down|lose|crash|dip|decrease|rise|gain|up|climb|jump|pump|increase)[a-z]* (?:by )?)(?:more than|at least|over) (?=\$?\d)/g,""],[/(?<=\b(?:alert|notify|ping|remind|warn|tell me|let me know|if|when|once)\b.*)\b(?:(?:less|lower|cheaper) than|at most) (?=\$?\d)/g," below "],[/(?<=\b(?:alert|notify|ping|remind|warn|tell me|let me know|if|when|once)\b.*)\b(?:(?:more|higher|greater) than|at least) (?=\$?\d)/g," above "],[/([가-힣]*[랐렸졌었했됐])을 (?=때)/g,"$1을"],[/(상승|하락|돌파|도달|초과) (?=시(?:\s|$))/g,"$1"],[/([가-힣])(?=[+-]?\$?\d)/g,"$1 "],[/(?<![\p{L}\d])(buy|sell)(?=\$?\d)/gu,"$1 "],[/(?<=\d%)(?=[a-z])/g," "],[/(\d) ?분의 ?(\d)/g,"$2/$1"],[/삼 ?분의 ?일/g," 1/3 "],[/삼 ?분의 ?이(?=\s|$|만|를)/g," 2/3 "],[/사 ?분의 ?일/g," 1/4 "],[/\b(?:one|a) (?=(?:half|third|quarter)\b)/g,""],[/\btwo[ -]thirds\b/g," 2/3 "],[/\bthree[ -]quarters\b/g," 3/4 "],[/(?<=\b(?:buy|get|spend|invest|grab|purchase) )up to (?=\$?\d)/g,""],[/(사|팔아) (?=(?:놔|놓|두|둬|버려|버리)[가-힣]*(?:\s|$))/g,"$1"],[/\bstop[ -]?loss(?:es)?\b|\btake[ -]?profits?\b|\b(?:tp|sl)\b/g," §line "],[/(?:(?<![\p{L}\d])(?:ca|contract|token|address|contract address|token address|컨트랙트|컨트랙트 주소|토큰 주소|코인 주소|주소)) ?(?=0x[\da-f]{40}(?![\da-z]))/gu," "],[/\bget rid of\b|\bcash out\b/g," sell "],[/\b(?:to|into|for|in) (?:(?:cash|usdt?|dollars?|bucks|tether)\b|\$(?!\d))/g," to usdt "],[/\b(?:get|take|pull) (?=(?:(?:my|me|all(?: of)?|some|everything|half|money|profits?|\$?\d[\d.]*[a-z$]*|usdt|usd|dollars?|bucks?) )*(?:(?:back |out )?from|out of) (?!(?:my |the )?(?:wallet|balance|account|funds)\b))/g," sell "],[/^(?!.*\b(?:buy|get|sell)\b)(?=.* (?:back )?(?:to|into|in|for) usdt(?: (?:please|pls|plz|now|asap))? *$)(.*)\b(?:put|invest|spend|throw|move|turn)\b/,"$1 sell "],[/^(?!.*\b(?:buy|get|grab|purchase|sell|swap|convert|exchange|trade|switch|alert|send|withdraw)\b)(.*\p{L}.*?) (?:back )?(?:to|into) usdt(?= *(?:please|pls|plz|now|asap)? *$)/u,"$1 swap to usdt"],[/\b(?:buy|get|grab|purchase)(?: (?:me|back|some|my))* (?=\$?[\d.]*(?:usdt|usd|dollars?|bucks?|cash|\$)?(?: (?:of |in )?usdt)? (?:back )?(?:with|using|from|for(?= (?:all|half|some|my|\d))) (?:(?:all|half|some|of|my|the|\d[\d.]*%?) )*(?!usdt|usd|cash|wallet|balance|account|\d|\$)\p{L})(?=\$|[\d.]+(?:usdt|usd|dollars?|bucks?|\$)|usdt|cash)/gu," sell "],[/\b(?:buy|get|grab|purchase)(?: me| back)* (?=(?:\$[\d.]+|[\d.]+ ?(?:usdt|usd|dollars?|bucks?|\$)) for (?!usdt|usd|cash|\d|\$)\p{L})/gu," "],[/^ ?(?:i |i'm |im |i am )?(?:(?:want|wanna|need|get|going|to|be|all|go) )*out of (?=(?:my |all |this |that )*(?!money|cash|usdt|usd|funds|time|wallet|balance|account)\p{L})/u," sell "],[/\bout (?:of|from)\b/g," from "],[/현금으로/g," usdt로 "],[/^(?!.*(?:사|살|삽|매수|구매|구입|담|팔|팝|매도|판매|처분|청산|정리|던|바꿔|바꾸|바꿀|환전|교환|스왑|알려|알림|알람|입금|출금|송금|보내|이체))(.*\p{L}.*?) (?:usdt|달러|달라|테더|돈)(?:으로|로)(?= *(?:다시|좀|해 ?줘\S*|해 ?주세요|부탁\S*|요)? *$)/u,"$1 usdt로 바꿔줘"],[/([\p{L}&]+)로 (?:usdt|달러|테더) (?=(?:사|매수|구매))\S+/gu,"$1 usdt로 바꿔줘"],[/(?<!\p{L})(?!(?:계좌|지갑|잔고|은행|거래소|여기|거기)에서)([\p{L}&]+)에서 (.*?)(?:빼|꺼내)(?:줘|줘요|주세요|줄래|자|기|서)?(?= |$)/gu,"$1 $2 팔아줘"],[/\bonce(?= *$)/g," "],[/\bbuy the dip\b/g," buy "],[/\b(?:let me know|tell me|message me|text me)\b|\b(?:want|wanna|like|need) (?:to )?know (?=when|if|once)/g," alert "],[/\bset (?:up )?(?=.*\balerts?\b)|\b(?:breaks|trades) (?=above|over|below|under|at)/g,""],[/\b(?:alert|notify|ping|remind|warn) me\b/g," alert "],[/\bnever ?mind\b/g," nevermind "],[/\bas soon as\b/g," once "],[/\bhow (?:much|many)\b/g," price "],[/\b(?:do|does|did|can|could|should|would|will) not\b/g," don't "],[/\b(?:nearly|almost) (?:all|everything)\b|거의 ?(?:전부|모두|다)(?=\s|$)/g,` ${dt*100}% `],[/\bof all\b/g," of "],[/올인|풀매수|몰빵/g," 사 전부 "],[/풀매도/g," 전부 팔아 "],[/\bdoubles\b/g," rises 100% "],[/(?<![\d:])(\d{1,2}):(\d{2})(?: ?([ap]m))?(?:에|마다)?(?![a-z\d])/g," §t$1:$2 §$3 "],[/\bhalf past (\d{1,2})(?: ?([ap]m)\b)?/g," §t$1:30 §$2 "],[/(?<![\d:])(\d{1,2}) ?o'?clock(?: ?([ap]m)\b)?/g," §t$1:00 §$2 "],[/(?<![\d:])(\d{1,2}) ?([ap]m)(?![a-z])/g," §t$1:00 §$2 "],[/(?<![\d:])(\d{1,2}) ?시 ?(\d{1,2}) ?분(?: ?(?:정도|쯤))?(?:에는|에|마다)?/g," §t$1:$2 "],[/(?<![\d:])(\d{1,2}) ?시 ?반(?: ?쯤)?(?:에는|에|마다)?(?=\s|$)/g," §t$1:30 "],[/(?<![\d:])(\d{1,2}) ?시(?: ?(?:정각|쯤))?(?:에는|에|마다)?(?=\s|$)/g," §t$1:00 "],[/(?<!§)\b([ap]m) (?=§t)/g," §$1 "],[/\bevery single (?=day|week|month)/g,"every "],[/\bevery (\d{1,2}(?:st|nd|rd|th)\b)(?: of (?:the|each|every) month\b)?/g," §month $1 "],[/((?:매달|매월) ?\d{1,2}일)(?:에|마다)/g,"$1"],[/\bonce (?=(?:a|per|every) (?:day|week|month)\b)/g," "],[/\b(?:every|each|a|per) ?day\b|\beveryday\b|\bdaily\b/g," §day "],[/\b(?:every|each) (?=(?:morning|evening|night)s?\b)/g," §day "],[/\b(?:every|each) weekdays?\b|\b(?:every|each) weekends?\b/g," §odd "],[/\b(?:every|each|a|per) week\b|\bweekly\b/g," §week "],[/\b(?:every|each|a|per) month\b|\bmonthly\b/g," §month "],[new RegExp(`\\b(?:every|each) (?=${Uc}\\b)`,"g")," §week "],[/\b(?:on )?((?:sun|mon|tues|wednes|thurs|fri|satur)days)\b/g," §week $1 "],[/\b(?:\d+ times|\d+x|every other|every (?:\d+|two|three|few|second))\b/g," §odd "],[/하루(?= ?(?:한|1) ?번| ?\$?\d)/g," §day "],[/(?:(?:\d+|한|두|세|네|몇) ?(?:시간|분|초)|(?:[2-9]|\d{2,}|두|세|네|다섯|몇) ?(?:일|주일?|달|개월|년)) ?(?:마다|간격|에(?= ?(?:한|1) ?번))|(?:이틀|사흘|나흘|열흘|보름)(?:마다|에)?/g," §odd "],[/(?:1 ?주일?|일주일|주)마다|(?:1 ?주일?|일주일|한 ?주)에/g," §week "],[/1 ?일마다/g," §day "],[/(?:매일\s?){2}|매일(?:마다|에)?|날마다|하루마다|하루에/g," §day "],[/매주 ?[월화수목금토일](?: ?[월화수목토일]| ?금(?! ?\$?\d))+(?:에|마다)?(?=\s|$)/g," §odd "],[/매주 ([월화수목금토일])(?=\s|$)/g," §week $1요일 "],[/매주(?:에)?/g," §week "],[/(?:매달|매월) ?(?:말일|마지막 ?날|말)(?:에|마다)?(?=\s|$)/g," §month §odd "],[/매달(?:마다|에)?|매월(?:마다|에)?|(?:1 ?)?(?:달|개월)마다|(?:한|1) ?(?:달|개월)(?:마다|에)/g," §month "],[/([월화수목금토일]요일)마다/g," §week $1 "],[/(?<!\d)(?:한|1) ?번(?:씩|만)?(?=\s|$)/g," "],[/(?:두|세|네|\d+) ?번(?:씩|만)?(?=\s|$)|(?:주|월|일|하루에?) ?\d+ ?회/g," §odd "]],Wc={두:2,세:3,네:4,다섯:5,열:10};function Fc(e){const t=/\b(?:sell|exit|tp|profits?)\b|팔|익절|매도|처분/.test(e),o=n=>n>1?`${Math.round((n-1)*100)}%`:void 0;return e.replace(/(?<![\d.])(?:(두|세|네|다섯|열)|(\d{1,3}(?:\.\d{1,2})?)) ?배(?:로|가|까지|쯤)?(?=에?(?:\s|$))/g,(n,s,a)=>{const r=o(s?Wc[s]??0:Number(a));return r?` +${r}`:n}).replace(/(?:\b(goes|is|hits|does|reaches|at|it) )?(?:\bup )?\b(?:(\d{1,3}(?:\.\d{1,2})?)x|x(\d{1,3}(?:\.\d{1,2})?))\b/g,(n,s,a,r)=>{const i=t||s&&!/^(?:at|it)$/.test(s)?o(Number(a??r)):void 0;return i?` rises ${i} `:n})}function Rc(e){const t=e.normalize("NFKC").toLowerCase().replace(/[’‘`´]/g,"'").replace(/[−–—]/g,"-").replace(/\u2044/g,"/").replace(/^\s*\/(\w+)(?:@\w+)?/,"$1").replace(/(?<![\d.,])([1-9]\d{0,2}(?:,\d{3})+)(?!\d|,\d)/g,a=>a.replace(/,/g,"")),o=/\d,\d/.test(t)||/\d[\u00b2\u00b3\u00b9\u2070-\u2089]/.test(e)||/(?<![\d.,:]|(?:nasdaq|나스닥|s&p|\bsp|에스앤피) ?-?\d{0,2})[1-9]\d{0,2}(?: \d{3})+(?![\d.,:%$])(?! ?(?:usdt|usd|달러|불|dollars?|bucks?|%|퍼센트|프로)[^\d]*\d)/.test(t),n=t.replace(/\b([ap])\s?\.\s?m\b\.?/g,"$1m").replace(/(?<![\p{L}\d])\.(?=\d)/gu,"0.").replace(/@[a-z]\w*/g," ").replace(/@/g," at ").replace(/(?:[-=]+>|[→⇒])(?=\s*\p{L})/gu," swap to ").replace(/[-=]+>|[→⇒]/g," to ").replace(/(?<=\d.*)(?:<3+\s*)+$/," ").replace(/(?:<=?|[≤≦])(?= ?\$? ?\d)/g," below ").replace(/(?:>=?|[≥≧])(?= ?\$? ?\d)/g," above ").replace(/[^\p{L}\p{N}\p{Sc}\s%&'+\-.:/]/gu," ").replace(/(?<=\p{L})-(?=\$?\d)/gu," -").replace(/(?<!\d)[.:]|[.:](?!\d)|\/(?![\p{L}\d])|(?<![\p{L}\d])\/|[+-](?!\$?\d)|(?<=\d)-/gu," "),s=a=>a.replace(/\s+/g," ");return{text:s(jc.reduce((a,[r,i])=>s(a.replace(r,i)),s(Fc(` ${n} `)))).trim(),broken:o}}const Hc=[["cash","달러|달라|딸라|불|usdt|usd|dollars?|bucks?|tether|테더|\\$"],["percent","%|퍼센트|퍼|프로|percent|pct"],["foreign","(?:만|천|백)*원|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|엔|위안|파운드|(?!\\$)\\p{Sc}"],["count","(?:만|천|백)?(?:개|주)|k|m|shares?|coins?|tokens?|pieces?|units?|만(?:달러|불)?|천(?:달러|불)?|백(?:달러|불)?"]],qc=new RegExp(`^(?<before>[+-]?)(?<money>\\p{Sc}?)(?<inside>[+-]?)(?<n>\\d+(?:\\.\\d+)?)(?:${Hc.map(([e,t])=>`(?<${e}>${t})`).join("|")})?(?:어치|치|짜리|정도|쯤|가량|만큼|씩|만)*(?<ending>로|으로|까지|보다|에|이|가|을|를|은|는|의)?만?(?:이?요|예요|이에요)?$`,"u"),os={k:1e3,m:1e6,백:100,천:1e3,만:1e4},Yc=/[개주a-z]$/;function _c(e){const{before:t,money:o,inside:n,n:s,cash:a,percent:r,foreign:i,count:c,ending:l}=qc.exec(e)?.groups??{};if(!s)return;const d=t||n;if(i||o&&o!=="$")return[{is:"foreign",text:e}];if(c&&o&&/^[km]$/.test(c))return[{is:"cash",n:String(Number(s)*os[c]),sign:d}];if(c)return[{is:"count",text:e,...Yc.test(c)&&{n:Number(s)*(os[c.slice(0,1)]??1)}}];const y=l==="에"?[{is:"at",text:l}]:l&&/^(?:로|으로|까지|보다|이|가)$/.test(l)?[{is:"to",text:l}]:[];return[{is:r?"percent":a||o?"cash":"number",n:s,sign:d},...y]}const ns=/[가-힣]/;function zc(e){function t(a){const r=a.replace(/^[$#](?=\D)/,""),i=r.replace(Bc,"");for(const c of[a,r,i,i.replace(/(?:코인|토큰|주식)$/u,"")]){const l=c?kt(e,c):void 0;if(l)return{is:"coin",token:l}}}function o(a){if(a==="§day"||a==="§week"||a==="§month")return[{is:"every",every:a.slice(1)}];if(a==="§")return[];if(a==="§odd")return[{is:"oddtime",text:""}];if(a==="§line")return[{is:"line",text:""}];const r=/^§t(\d+):(\d+)$/.exec(a);if(r)return[{is:"clock",hour:Number(r[1]),minute:Number(r[2])}];const i=t(a);if(i)return/로$/.test(a)&&!kt(e,a)?[i,{is:"to",text:"로"}]:[i];const c=_c(a);if(c)return c;const l=/^(\d)\/(\d)(?:만|씩|을|를)?$/.exec(a);if(l&&Number(l[1])>0&&Number(l[1])<Number(l[2]))return[{is:"part",n:Number(l[1])/Number(l[2])}];if(/^(?:half|절반|반절|반)(?:만|을|은|정도|만요|이요|요)?$/.test(a))return[{is:"part",n:.5}];if(a==="quarter")return[{is:"part",n:.25}];if(a==="third")return[{is:"part",n:1/3}];const d=/^(\d{1,2})(?:st|nd|rd|th|일|일에|일날)$/.exec(a);if(d)return[{is:"monthday",n:Number(d[1])}];const y=Dc.find(([_])=>_.test(a));if(y)return[{is:"weekday",n:y[1]}];const M=Cc.get(a);if(M)return[{is:"half",half:M}];if(/^[a-z]+n't$/.test(a))return[{is:"not",text:a}];const x=Ec.get(a);if(x)return x==="filler"?[]:[{is:x,text:a}];const F=Lc.find(([,_])=>_.test(a));if(F)return F[0]==="filler"?[]:F[0].map(_=>({is:_,text:a}))}function n(a,r){return r.has(a)||r.set(a,s(a,r)),r.get(a)}function s(a,r){const[,i,c]=/^(\$?\d+(?:\.\d+)?)([a-z$][a-z\d$&]*)$/.exec(a)??/^([a-z]+)(\d+(?:\.\d+)?)$/.exec(a)??[];if(i&&c&&!ns.test(a)){const l=[o(i),o(c)];return l.every(d=>d?.some(y=>y.is==="coin"||y.is==="number"||y.is==="cash"))?l.flatMap(d=>d):void 0}if(!(!ns.test(a)||a.length>24))for(let l=a.length-1;l>0;l--){const[d,y]=[a.slice(0,l),a.slice(l)];if(/[\d.]$/.test(d)&&/^[\d.]/.test(y)||d.length===1&&!"다좀반금".includes(d))continue;const M=o(d);if(!M)continue;const F=(y.length>1||y==="사"&&M.some(_=>_.is==="coin"||_.is==="cash")?o(y):void 0)??n(y,r);if(F)return[...M,...F]}}return a=>{const{text:r,broken:i}=Rc(a),c=r.split(" ").filter(Boolean),l=[],d=new Map;for(let y=0;y<c.length;){const M=[4,3,2].map(F=>({n:F,name:c.slice(y,y+F)})).filter(({n:F,name:_})=>_.length===F&&!_.some(j=>/^[§\d]/.test(j))).map(({n:F,name:_})=>({n:F,coin:t(_.join(" "))??t(_.join(""))})).find(({coin:F})=>F);if(M){l.push(M.coin),y+=M.n;continue}const x=c[y++]??"";l.push(...o(x)??n(x,d)??[{is:"odd",text:x}])}return{parts:Qc(l),broken:i}}}function Kc(e,t){if(e===24&&!t)return 0;if(!(e>23))switch(t){case void 0:return e;case"am":case"dawn":return e>12?void 0:e%12;case"morning":return e>12?void 0:e;case"pm":case"afternoon":return e<12?e+12:e;case"noon":case"day":return e<10?e+12:e;case"evening":return e===12?void 0:e<12?e+12:e;case"night":return e===12?0:e>=6&&e<12?e+12:e;case"midnight":return e===12||e===0?0:void 0}}const Gc={morning:9,noon:12,evening:19,night:21,midnight:0},Vc=e=>e?.is==="at"?e.text:void 0;function Qc(e){const t=e.some(d=>d.is==="every"),o=e.map((d,y)=>t&&d.is==="number"&&(e[y-1]?.is==="at"||Vc(e[y+1])==="에")?{is:"clock",hour:Number(d.n),minute:0}:d),n=o.filter(d=>d.is==="clock"),s=[...new Set(o.flatMap(d=>d.is==="half"?[d.half]:[]))],a=o.filter(d=>d.is!=="clock"&&d.is!=="half");if(!n.length&&!s.length)return a;const[r]=n,i=s[0]&&Gc[s[0]],c=r?Kc(r.hour,s[0]):i,l=r?.minute??0;return n.length>1||s.length>1||c===void 0||l>59?[...a,{is:"oddtime",text:""}]:[...a,{is:"time",hour:c,minute:l}]}const Xc=300,ln=e=>e.kind==="unknown"&&["no-token","word","unclear"].includes(e.reason);function Zc(e,t,o,n){if(t.length>Xc)return be("unclear");const s=Ic(t);if(s)return s;const{text:a,coin:r,lost:i,stranger:c}=fc(e,t,n);if(i)return be("link");const l=as(ss(e,a,o),r!==void 0);if(!ln(l))return l;if(r)return as(ss(e,r,o));const d=l.kind==="unknown"&&l.reason==="no-token";if(c)return be(d?"no-token":"address",Ut(c));const y=d&&!po(a)?void 0:sn(a);if(y)return y==="deposit"||y==="withdraw"?{kind:y}:{kind:"about",topic:y};const{words:M,known:x}=ut(a);return x===M?be("unclear"):l}const Lo=new WeakMap;function ss(e,t,o){return Lo.has(e)||Lo.set(e,zc(e)),new Ac(t,Lo.get(e)(t),o)}const as=(e,t=!1)=>Jc(e)??el(e)??tl(e,t),dn=e=>e.swapProviders.length?{kind:"coin",token:e}:be("not-tradable",e.symbol),Ua=e=>e.has("line")&&!!e.only&&!e.has("cash","number","percent","alert","if")&&/(?:손절|익절)매?(?:해|하|할|쳐|치|[\s.!~ㅠㅜ]*$)|\btake (?:some )?profits?\b/i.test(e.raw);function Jc(e){const{raw:t,only:o,coins:n,odd:s,trade:a,rhythm:r,amounts:i,asked:c}=e;if(kc(t))return o?dn(o):{kind:"about",topic:sn(t)==="wait"?"wait":"advice"};const l=a&&o&&i&&/^\s*(?:can|could|would|will) you\b|줘|줄/i.test(t),d=vc(t)??(s.length&&!l&&po(t)?sn(t):void 0);if(d==="deposit")return{kind:"deposit"};if(d&&d!=="withdraw"){const y=d==="cost"&&!i&&!/fee|gas|slippage|commission|charge|수수료|가스|슬리피지/i.test(t);return o&&(y||d==="safe")?dn(o):{kind:"about",topic:d}}if(e.broken&&(a||r||e.has("alert")||c))return be("no-amount");if(e.has("off")||e.has("not")&&(a||n.length>0))return e.has("alert")?{kind:"alerts"}:r||e.has("plan")?{kind:"plans"}:n.length>1?be("one-at-a-time"):{kind:"cancel",...n[0]&&{token:n[0]}};if(e.has("line")&&!Ua(e))return Tc(e)??{kind:"rules"};if(n.length>1&&(a||r||e.has("alert"))||e.has("buy")&&e.has("sell")||a&&e.has("deposit","withdraw"))return be("one-at-a-time");if(e.has("foreign")&&(a||r||e.has("alert")||n.length>0||e.parts.length===1||c))return be("only-usdt")}function el(e){const{raw:t,parts:o,coins:n,odd:s,trade:a,rhythm:r,amounts:i,level:c,asked:l}=e,d=x=>l?.purpose===x&&!n.length&&e.has("cash","number","percent","part","all")?l:void 0;if(r&&e.has("alert")&&!a)return be("time");if(r)return rn(e,l?.purpose==="plan"&&!a?l:d("plan")??d("buy"));if(e.has("alert")&&!(a&&c))return a&&i?be("one-at-a-time"):!n.length&&!s.length&&!i?{kind:"pick",purpose:"alert"}:e.has("price")&&!c&&!i?tt(e):cn(e,d("alert"));if((a||n.length>0&&i)&&e.has("later","time","oddtime","weekday","monthday"))return be("time");const[y,M]=o;if(a&&y?.is==="at"&&M&&"n"in M&&Number(M.n)<=24)return be("time");if(a&&c){const x=Ca(e);if("missing"in x)return x.missing.kind==="unknown"&&x.missing.reason!=="no-token"?x.missing:be("alone");const F=ts(e),_=x.found.price!==void 0&&!e.has("if","up","down","above","below","hit"),j=F==="sell"&&x.found.pct!==void 0&&(e.condition!==void 0&&o[e.condition]?.is==="at"||/\d ?x\b|\bx\d|\bdoubles\b|[두세네섯열\d] ?배/i.test(t));return{kind:"when",...xc(e,F,x.used),..._&&{limit:_},...x.found,...j&&{ofCost:j}}}return Ua(e)?an(e):e.has("plan")?rn(e):a?ts(e)==="sell"?an(e,d("sell")):tt(e,d("buy")):e.has("deposit")?{kind:"deposit"}:e.has("withdraw")?{kind:"withdraw"}:void 0}function tl(e,t){const{raw:o,only:n,coins:s,named:a,odd:r,amounts:i,level:c,asked:l}=e;if(n&&r.length&&po(o))return dn(n);if(t&&(r.length||c))return be("unclear");const d=s.length>0||e.has("cash","number","percent","part","all","memes","stocks","count")||l?.purpose==="plan"&&e.has("time","weekday","monthday")||l?.pct!==void 0&&e.has("up","down","above","below");if(l&&d&&s.length<=1)return{buy:tt,sell:an,plan:rn,alert:cn}[l.purpose](e,l);if(n){if(c&&i)return cn(e);if(e.has("cash","number")){const x=tt(e);return x.kind==="buy"?{kind:"unsure",guess:x,odd:r}:x}if(!r.length||e.has("price"))return tt(e)}if(!r.length&&!s.length&&e.has("memes","stocks","cash"))return tt(e);if(e.has("limit")&&!s.length&&!i)return be("alone");if(a.length>0&&!s.length&&!i&&(e.parts.length===1||po(o)))return be("cash-token");const[y,M]=r;return y&&!M&&/^[^\s/]\S{0,29}$/.test(o.trim())&&!Oa(y)?be(l&&!l.token?"no-token":"word",y):be("unclear")}const ol=36e5,rs=e=>e.nextAt+(e.late??0);function nl(e){try{return new Intl.DateTimeFormat("en-US",{timeZone:e}),!0}catch{return!1}}function Po(e,t){const o=jt("en",{timeZone:e,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).formatToParts(t),n=s=>o.find(a=>a.type===s).value;return{year:+n("year"),month:+n("month"),day:+n("day"),hour:+n("hour"),minute:+n("minute")}}function sl(e,t){const o=Po(e,t);return`${o.year}-${Ie(o.month)}-${Ie(o.day)}`}function ja(e,t,o,n,s,a){const r=Date.UTC(t,o-1,n,s,a),i=l=>{const d=Po(e,l);return r-Date.UTC(d.year,d.month-1,d.day,d.hour,d.minute)};let c=r;for(let l=0;l<2;l++)c+=i(c);return c+Math.max(0,i(c))}function al(e,t){const{year:o,month:n,day:s}=Po(e,t);return ja(e,o,n,s,0,0)}function Wa(e,t,o){const n=Po(t,o);for(let s=0;s<=62;s++){const a=new Date(Date.UTC(n.year,n.month-1,n.day+s));if(e.every==="week"&&a.getUTCDay()!==(e.weekday??1)||e.every==="month"&&a.getUTCDate()!==(e.monthday??1))continue;const r=ja(t,a.getUTCFullYear(),a.getUTCMonth()+1,a.getUTCDate(),e.hour,e.minute);if(r>o)return r}throw new Error("no due date found")}function rl(e,t){return e.flatMap(o=>{const n=t(o.symbol);return n===void 0?[]:o.hitAt!==void 0||(o.when==="above"?n>=o.price:n<=o.price)?[{alert:o,price:n}]:[]})}const En="+",Le=e=>En+e,Fa=e=>e.startsWith(En),Ra={menu:"menu",more:"more",help:"help",tokens:"tokens",balance:"bal",eye:"eye",search:"search",stopWaiting:"unwait",deposit:"dep",withdraw:"wd",alerts:"alerts",plans:"plans",rules:"rules",drop:"drop",wasMe:"wasme",notMe:"notme"},il=new Map(Object.entries(Ra).map(([e,t])=>[t,e])),Co=e=>e?"p":"r";function is(e){if(!e)return"";const t={day:"",week:e.weekday,month:e.monthday}[e.every]??"";return`${e.every[0]}${t}-${Ie(e.hour)}${Ie(e.minute)}`}function cs(e){const t=/^(?:d|w([0-6])|m([1-9]|1\d|2[0-8]))-([01]\d|2[0-3])([0-5]\d)$/.exec(e??"");if(!t)return;const[,o,n,s,a]=t,r={hour:Number(s),minute:Number(a)};return o?{every:"week",weekday:Number(o),...r}:n?{every:"month",monthday:Number(n),...r}:{every:"day",...r}}const cl=({side:e,amount:t,share:o})=>`${e[0]}${t??o??""}`;function ls(e=""){const[,t,o]=/^([bs])([\d.]*)$/.exec(e)??[];return t==="b"?{side:"buy",...Number(o)>0&&{amount:Number(o)}}:t==="s"?{side:"sell",...Number(o)>0&&{share:Number(o)}}:void 0}const $={...Ra,language:e=>`lang:${e}`,practice:e=>`practice:${e}`,questions:e=>e?`ask:${e}`:"ask",forget:(e=!1)=>e?"forget:yes":"forget",claude:e=>`claude:${e}`,pick:(e,{shelf:t,spend:o,time:n}={})=>`pick:${e}${t||o||n?`:${t??""}`:""}${o||n?`:${o??""}:${is(n)}`:""}`,alertFor:e=>`alert:c:${e}`,alertBy:(e,t)=>`alert:p:${e}:${t}`,alertAt:(e,t,o)=>`alert:x:${e}:${t}${o?`:${cl(o)}`:""}`,dropAlert:e=>`alert:del:${e}`,buy:e=>e?`buy:c:${e}`:"buy",sell:e=>e?`sell:c:${e}`:"sell",buyFor:(e,t,o)=>`buy:a:${e}:${t}:${Co(o)}`,sellShare:(e,t,o)=>`sell:f:${e}:${t}:${Co(o)}`,keep:e=>`keep:${e}`,planFor:(e,t,{spend:o,time:n}={})=>`plan:s:${e}:${o??""}:${is(n)}:${Co(t)}`,planNow:e=>`plan:go:${e}`,skipPlan:e=>`plan:skip:${e}`,dropPlan:e=>`plan:del:${e}`,stopPlan:e=>`plan:del:${e}:x`,wait:e=>e?`wait:${e}`:"wait",waitOn:"wait:on",weeksLater:e=>e?`skip:${e}`:"skip",rule:e=>`rule:${e}`,setRule:(e,t)=>`set:${e}:${t??"off"}`,cover:e=>`cover:${e?"on":"off"}`,approve:e=>`ok:${e}`,cancel:e=>`no:${e}`,sellLess:e=>`less:${e}`},ft=e=>Number(e)>0&&Number.isFinite(Number(e))?e:void 0,bt=(e,t)=>e.find(o=>o===t);function ds(e){const[t="",o,n,s,a,r]=(Fa(e)?e.slice(En.length):e).split(":"),i=il.get(t);if(i)return{kind:i};const c={p:!0,r:!1}[`${(t==="plan"?r:a)??""}`],l={...ft(s)&&{spend:s},...cs(a)&&{time:cs(a)}};switch(t){case"lang":return{kind:"language",lang:bt(["ko","en"],o)};case"practice":return{kind:"practice",what:bt(["off","top"],o)??"on"};case"ask":return{kind:"questions",...bc(o)&&{topic:o}};case"forget":return{kind:"forget",sure:o==="yes"};case"claude":return{kind:"claude",wish:bt(["off","now"],o)??"on"};case"pick":{const[d,y]=[bt(["buy","alert","plan"],o),bt(Vo,n)];return d&&{kind:"pick",purpose:d,...y&&{shelf:y},...l}}case"alert":return n?o==="c"?{kind:"alertFor",symbol:n}:o==="p"&&Number(s)&&Number.isFinite(Number(s))?{kind:"alertBy",symbol:n,pct:Number(s)}:o==="x"&&ft(s)?{kind:"alertAt",symbol:n,price:Number(s),...ls(a)&&{then:ls(a)}}:o==="del"?{kind:"dropAlert",id:n}:void 0:void 0;case"buy":return!o||o==="c"&&n?{kind:"buy",...n&&{symbol:n}}:o==="a"&&n&&s&&ft(s)&&c!==void 0?{kind:"buyFor",symbol:n,spend:s,practice:c}:void 0;case"sell":return!o||o==="c"&&n?{kind:"sell",...n&&{symbol:n}}:o==="f"&&n&&ft(s)&&c!==void 0?{kind:"sellShare",symbol:n,share:Number(s),practice:c}:void 0;case"keep":return o?{kind:"keep",symbol:o}:void 0;case"plan":{if(!n)return;if(o==="s")return c===void 0?void 0:{kind:"planFor",symbol:n,practice:c,...l};const d=o==="go"?"planNow":o==="skip"?"skipPlan":o==="del"?s?"stopPlan":"dropPlan":void 0;return d&&{kind:d,id:n}}case"wait":return o==="on"?{kind:"waitOn"}:{kind:"wait",...o&&{order:o}};case"skip":return{kind:"weeksLater",...o&&{order:o}};case"rule":return Qn(o)?{kind:"rule",rule:o}:void 0;case"set":{const d=n==="off"?null:Number(ft(n));return Qn(o)&&!Number.isNaN(d)?{kind:"setRule",rule:o,to:d}:void 0}case"cover":return{kind:"cover",on:o!=="off"};case"ok":return o?{kind:"approve",order:o}:void 0;case"no":return o?{kind:"cancel",order:o}:void 0;case"less":return o?{kind:"sellLess",order:o}:void 0;default:return}}const us=20,hs=20;function ll(e){const{bookTag:t,books:o,coin:n,laterButtons:s,money:a,noPrice:r,practising:i,priceOf:c,ready:l,store:d,tokenOf:y,toMenu:M,words:x}=e;function F(u){const k=x(u),N=u.alerts??[],{stopLossPct:w,takeProfitPct:v}=l(u)?u.rules:{stopLossPct:null,takeProfitPct:null};return{text:k.alerts(N.map(T=>`${k.alertLine(n(u,T.symbol),T.when,T.price)}${T.then?` → ${k.later(T.then)}`:""}${T.practice?" 🧪":""}`),w,v),buttons:[...on(N.map(T=>({text:`✕ ${k.alertShort(n(u,T.symbol),T.when,T.price)}`,data:$.dropAlert(T.id)}))),[{text:k.b.newAlert,data:$.pick("alert")}],...w===null&&v===null?[]:[[{text:k.b.lines,data:$.rules}]],M(u)]}}async function _(u,k){const N=x(u),w=await c(k.symbol),v=n(u,k.symbol);if(w===void 0)return{text:r(u,k.symbol),buttons:[[{text:N.b.again,data:$.alertFor(k.symbol)}],M(u)]};const T=g=>({text:`${g>0?"+":"−"}${Math.abs(g)}%`,data:$.alertBy(k.symbol,g)});return{text:N.pickAlertLine(v,w),buttons:[[-20,-10,-5].map(T),[5,10,20].map(T),[{text:N.b.back,data:$.pick("alert")}]],asks:{purpose:"alert",token:k}}}function j(u,k,N){const w=x(u),v=T=>({text:T>0?w.b.up(N):w.b.down(N),data:$.alertBy(k.symbol,T)});return{text:w.pickWay(n(u,k.symbol),N),buttons:[[v(N),v(-N)],[{text:w.b.back,data:$.alertFor(k.symbol)}]],asks:{purpose:"alert",token:k,pct:N}}}function J({price:u,pct:k,when:N,move:w},v,T=v){const g=N==="below"?-1:1;return u===void 0?T*(1+g*k/100):w&&(u<v/2||g>0&&u<=v)?v+g*u:u}function Y(u,k){const N=a(u,i(u)).positions.find(w=>w.symbol===k);return N&&N.cost>0&&N.amount>0?N.cost/N.amount:void 0}const le=(u,k)=>u>k*hs||u<k/hs;async function z(u,k,{sure:N=!1,then:w}={}){const v=x(u),{token:T}=k,g=n(u,T.symbol);if((u.alerts??[]).length>=us)return{text:v.tooManyAlerts(us),buttons:[[{text:v.b.alerts,data:$.alerts}]]};const A=await c(T.symbol);if(A===void 0)return{text:r(u,T.symbol),buttons:[[{text:v.b.again,data:$.alertFor(T.symbol)}],M(u)]};const P=k.ofCost?Y(u,T.symbol):void 0,C=J(k,A,P);if(!(C>0))return{text:v.noAmount,buttons:[M(u)]};const Q=k.when??(C>=A?"above":"below"),q=i(u);if(Q==="above"?A>=C:A<=C)return{text:v.alertPassed(g,A),buttons:w?[s(u,T.symbol,w,q),M(u)]:f(u,T.symbol)};if(!N&&le(C,A))return{text:v.alertFar(g,C,A),...In({text:v.b.yes,data:$.alertAt(T.symbol,C,w),style:"primary"},{text:v.b.no,data:$.alertFor(T.symbol)})};const E=(h,W,K=1e-9)=>Math.abs(h/W-1)<K,p=u.alerts?.find(h=>h.symbol===T.symbol&&h.when===Q&&(E(h.price,C)||E(h.from,A,.005)&&E(h.price,J(k,h.from)))),U=p??{id:Aa(),symbol:T.symbol,when:Q,price:C,from:A};return d.update(u.id,h=>{(w||!p)&&Object.assign(U,{then:w,practice:w&&q||void 0}),p||(h.alerts=[...h.alerts??[],U])}),{text:(w?"":v.alertHead)+v.alertSet(v.alertLine(g,Q,U.price),A,(U.price/A-1)*100)+(P?v.ofCost(k.pct,Q):"")+(w?`

${v.laterSet(w)}`:"")+(k.odd?v.oddWords(k.odd):""),buttons:[[{text:v.b.alerts,data:$.alerts},{text:v.b.menu,data:$.menu}]]}}async function B(u,{side:k,amount:N,share:w,limit:v,...T}){const g=x(u),A=await c(T.token.symbol);if(k==="buy"&&N===void 0&&A!==void 0&&T.price!==void 0&&!T.when&&le(T.price,A))return{guess:{kind:"buy",token:T.token,spend:String(T.price)}};const{maxPerTrade:P}=u.rules;if(k==="buy"&&P!==null&&Number(N)>P)return{text:g.noOrder+g.overTrade(P,N),buttons:[[{text:g.b.changeLimit,data:$.rules},...M(u)]]};const C=T.when??(v?k==="buy"?"below":"above":void 0);return z(u,{...T,...C&&{when:C}},{then:{side:k,...N!==void 0&&{amount:N},...w!==void 0&&{share:w}}})}function f(u,k){const{b:N}=x(u);if(!y(k))return[M(u)];const w=[u,u.practice].some(v=>v?.positions.some(T=>T.symbol===k));return[[{text:N.buy,data:$.buy(k)},...w?[{text:N.sell,data:$.sell(k)}]:[]]]}function b(u,k,N){const w=x(u),[v,T,g]=[n(u,k.symbol),(N/k.from-1)*100,k.practice===!0];return!k.then||!y(k.symbol)||!o(u).includes(g)?{text:w.alertHit(v,k.price,N,T)+(y(k.symbol)?"":w.untraded),buttons:f(u,k.symbol)}:{text:t(u,g)+w.laterDue(v,k.price,N,T,k.then),buttons:[s(u,k.symbol,k.then,g),[{text:w.b.notNow,data:$.drop}]]}}function D(u,k){d.update(u.id,N=>{N.alerts=N.alerts?.filter(w=>w.id!==k),N.plans=N.plans?.filter(w=>w.id!==k)})}return{alerts:F,pickAlertLine:_,pickWay:j,setAlert:z,whenThere:B,priceReached:b,drop:D}}function Ha(e){let t=[];for(const o of e)if(o.kind==="trade"&&o.paid&&o.got){const n=Ve(o)==="buy",[s,a]=n?[o.got,o.paid]:[o.paid,o.got];t=At(t,{side:n?"buy":"sell",symbol:s.symbol,amount:s.amount,cash:a.amount})}else o.kind==="in"&&o.got&&o.got.symbol!==ee?t=At(t,{side:"buy",symbol:o.got.symbol,amount:o.got.amount,cash:NaN}):o.kind==="out"&&o.paid&&o.paid.symbol!==ee&&(t=At(t,{side:"sell",symbol:o.paid.symbol,amount:o.paid.amount,cash:0}));return t.filter(o=>o.cost>0)}function dl(e,t){const o=Ha(e).find(n=>n.symbol===t.symbol);return o&&t.amount<=o.amount*(1+1e-6)?o.cost*Math.min(1,t.amount/o.amount):void 0}const ps=(e,t)=>Math.abs(e-t)<=Math.max(Math.abs(e),Math.abs(t))*1e-6;function ul(e,t,o,n){const{amount:s,cost:a}=e??{amount:0,cost:0};return o?n===void 0||e?.cost===0?0:a+(t-s)*n:a*Math.min(1,t/s)}function hl(e,t,o,n){const s=new Map(Ha(o).map(a=>[a.symbol,a]));return Object.entries(t).flatMap(([a,r])=>{if(a===ee||!(r>0))return[];const i=e.find(y=>y.symbol===a),c=s.get(a),l=i?.amount??0,d=r>l&&!ps(r,l);return[{symbol:a,amount:r,cost:c&&ps(c.amount,r)?c.cost:ul(i,r,d,n(a)),alerted:!d&&i?.alerted===!0,cheered:!d&&i?.cheered===!0}]})}const Kt=6e4,pl=20,ml=864e5,fl=10*6e4,qa={handed:10*6e4,going:10*6e4,unknown:30*6e4,done:30*6e4};function bl(e){const t=new Set(e.filter(o=>qa[o.state]===void 0).slice(0,Math.max(0,e.length-pl)));return e.filter(o=>!t.has(o))}const yl={handed:[],going:["handed","lost"],unknown:["handed","going"],done:["handed","going","unknown","lost","failed"],failed:["handed","going","unknown"]},wl={handed:"handed",going:"sent",unknown:"unknown",lost:"failed",failed:"failed",done:"filled",seen:"filled"},Do=({paid:e,leaves:t})=>e&&{symbol:e.symbol,amount:t??e.amount},gl=(e,t)=>e?.symbol===t?.symbol&&Math.abs((e?.amount??0)-(t?.amount??0))<=(e?.amount??0)*1e-4,Gt=(e,t)=>({kind:e.paid?e.got?"trade":"out":"in",at:t?.at??e.at,paid:e.paid,got:t?.got&&!(e.got&&et(t.got.symbol))?t.got:e.got,hash:e.hash,...t?.pieces&&{pieces:t.pieces},...e.unasked&&e.paid?{withFee:!0}:{},...e.open!==void 0?{open:e.open}:!e.paid&&!e.unasked?{open:!0}:{}}),Ya=e=>(e.going??[]).filter(t=>t.state==="done").map(t=>Gt(t)),St=e=>Nn([...e.trail??[],...Ya(e)]),$l=e=>t=>(t===ee?e.cash:e.positions.find(o=>o.symbol===t)?.amount??0)+Tn(Ya(e))(t);function kl({chain:e,clock:t,countBuy:o,store:n}){const s=(f,b)=>!!f&&!!b&&et(f.symbol)&&!e.tokens.some(D=>D.symbol===b.symbol),a=(f,b)=>gl(f,b)||s(f,b),r=(f,b)=>f.hash&&b.hash?f.hash===b.hash:f.at>=b.at-Kt&&f.at<=b.at+ml&&a(f.paid,Do(b))&&a(f.got,b.got),i=f=>f==="done"||f==="seen",c=f=>f===void 0||f==="lost"||f==="failed"?0:1;function l(f,b,D,u){b.paid&&b.got&&(b.paid.symbol===ee&&o(f,(c(D)-c(u))*b.paid.amount,b.at),i(D)!==i(u)&&n.count("trades",i(D)?1:-1)),b.state=D,b.since=t(),f.going?.includes(b)||(f.going=bl([...f.going??[],b])),b.order&&n.updateOrder(b.order,k=>{k.status=wl[D],b.hash&&(k.txHash=b.hash)})}function d(f,b,D){b.hash=D.hash,l(f,b,"seen",f.going?.includes(b)?b.state:void 0);const u=Gt(b,D);return f.trail=Wt(f.trail,u),u}function y(f,b){const D=f.trail?.find(u=>u.hash===b.hash);return D&&{...D,paid:Do(b)}}function M(f,b,D,u,k){b.unasked?(l(f,b,"failed","seen"),f.going=f.going?.filter(N=>N!==b)):(l(f,b,D,"seen"),b.hash=void 0,b.missed=u.missed),d(f,u,k)}function x(f,{state:b,...D}){const u=f.going?.find(P=>P.id===D.id);if(u?.state==="seen"&&b==="failed")return F(f,u);if(u&&!yl[b].includes(u.state))return;const k=Object.fromEntries(Object.entries(D).filter(([,P])=>P!==void 0)),N=u?.state,w=P=>Object.assign(P,k,u&&{at:u.at}),v=w({since:0,state:b,...u}),T=v.hash?f.trail?.find(P=>P.hash===v.hash):void 0,g=P=>P.unasked&&!u&&b!=="handed"&&b!=="failed"&&r(Gt(P),v),A=f.going?.find(P=>P!==u&&(T?P.hash===v.hash:g(P)));if(!(T&&!A))return n.update(f.id,P=>{const C=u&&P.going?.find(q=>q===u),Q=C?w(C):v;A?M(P,A,"unknown",Q,y(P,A)??Gt(A)):l(P,Q,b,N)}),A?void 0:N??"new"}function F(f,b){const D=y(f,b),u=D&&j(f,D);if(!(!u||u.state==="failed"))return n.update(f.id,k=>M(k,b,"failed",u,D)),"seen"}function _(f,b){const D=f.going?.find(u=>u.id===b&&u.state==="handed");if(D)return n.update(f.id,u=>{l(u,D,"failed","handed"),u.going=u.going?.filter(k=>k!==D)}),D}function j(f,b){const D=u=>u.hash?2:u.state==="failed"?0:1;return(f.going??[]).filter(u=>u.state!=="seen"&&r(b,u)).sort((u,k)=>D(u)-D(k)).at(-1)}function J(f,b,D){const u=Do(D);if(!u)return!1;const k=D.state!=="seen"&&D.state!=="failed"&&t()-b.at<fl&&(j(f,b)??D)===D,N=r({...b,paid:u,got:b.got??D.got},D);if(!b.paid)return N||k&&!D.got&&b.got?.symbol===u.symbol&&b.at>=D.at-Kt;const w=!!D.got&&!b.got&&b.paid.amount>=u.amount*(1-1e-4),v=b.paid.amount>u.amount*(1+1e-4);return N&&k&&b.paid.symbol===u.symbol&&(w||v)}const Y=(f,b)=>da(f.trail??[],b).some(D=>(f.going??[]).some(u=>J(f,D,u)));function le(f,b,D){const u=D?.state;let k=b;return n.update(f.id,N=>{N.going=N.going?.filter(w=>!(w.unasked&&w.hash===b.hash)),k=d(N,D??{id:b.hash??String(b.at),at:b.at,paid:b.paid,got:b.got,unasked:!0,state:"seen",since:0},b)}),{from:u,step:k}}function z(f){const b=(f.going??[]).flatMap(u=>{const k=qa[u.state];return k!==void 0&&t()-u.since>k?[{g:u,from:u.state,minutes:k/6e4}]:[]});if(!b.length)return[];const D=b.filter(({g:u,from:k})=>k!=="done"&&!u.missed);return n.update(f.id,u=>{for(const{g:k,from:N}of b)l(u,k,"lost",N);u.going?.forEach(k=>D.some(({g:N})=>N===k)&&(k.missed=!0))}),D}return{hear:x,drop:_,announced:j,halfShown:Y,see:le,giveUp:z,movingIn:f=>(f.going??[]).some(b=>!b.paid&&(vo(b.state)||t()-b.since<Kt))}}const vl=15e3,Al=2*6e4;function Sl(e,{done:t,receiptButtons:o},n){const{clock:s,coin:a,hasAccount:r,pricesOf:i,screen:c,some:l,store:d,words:y}=e,M=B=>[{text:y(B).b.menu,data:Le($.menu)}];function x(B,f,b,D,u,k=f.paid){const N=y(B),[w,v]=[f.paid,f.got];if(f.kind==="in"){const A=B.positions.some(P=>P.symbol===v.symbol&&P.cost>0);return v.symbol!==ee?{text:N.arrivedCoin(l(B,v),et(v.symbol)?"nothing":A?"price":"name"),buttons:[M(B)],quiet:!0}:{text:N.arrived(v.amount,B.cash,D,b),buttons:[[{text:N.b.waitCrowd,data:Le($.wait()),style:"primary"}],[{text:N.b.buy,data:Le($.buy())}]]}}const T=c();if(f.kind==="out")return b?{text:N.sentOut(l(B,w),f.open===!0),buttons:[M(B)],quiet:!0}:{text:N.leftUnasked(l(B,w),d.wasOff(f.at)),buttons:[...T?[[{text:N.b.wallet,webApp:T,style:"primary"}]]:[],[{text:N.b.wasMe,data:Le($.wasMe)}]],quiet:!1};const g=Ve(f);return g==="sell"&&v.symbol!==ee?{text:N.swapped({paid:l(B,w),got:l(B,v)},d.wasOff(f.at)),buttons:o(B,f.hash,!0),quiet:!1}:t(B,g,(g==="buy"?v:w).symbol,w.amount,v.amount,{first:D,hash:f.hash,cost:dl(u,k??w),elsewhere:b?void 0:d.wasOff(f.at)?"off":"unheard"})}function F(B,f){const b=y(B).step;return f.paid?f.got?f.paid.symbol===ee?b.buying(a(B,f.got.symbol)):b.selling(a(B,f.paid.symbol)):b.sending(l(B,f.paid)):b.adding(l(B,f.got))}const _=(B,f)=>B?.order&&f==="handed"?{replaces:B.order}:{};function j(B,f){const b=n.announced(B,f),D=s()-f.at;return b?{g:b,wait:(b.state==="handed"||b.state==="going")&&!b.order&&f.kind!=="in"&&D<vl}:{wait:D<Al&&!(f.kind==="in"&&!d.awaits(B.id))}}function J(B,f){const b=da(B.trail??[],f),D=b.filter(u=>u.at<B.account.createdAt-Kt&&!n.announced(B,u));return D.length&&d.update(B.id,u=>u.trail=Wt(u.trail,...D)),b.filter(u=>!D.includes(u)).flatMap(u=>{const{g:k,wait:N}=j(B,u);if(N)return[];const w=St(B),v=u.kind==="in"?!(B.trail??[]).some(A=>A.kind==="in"):!Je(w),{from:T,step:g}=n.see(B,u,k);return k&&u.kind==="in"&&d.update(B.id,A=>A.waitingTold=void 0),T==="done"&&u.kind!=="in"?[]:[{...x(B,g,k!==void 0,v,f.slice(0,f.indexOf(u)),u.paid),..._(k,T),happened:u.at}]})}async function Y(B,f,b){const D=d.has(B)?d.user(B):void 0;if(!D||!r(D))return[];const u=D.account.payAddress,k=(P,C)=>P.positions.find(Q=>Q.symbol===C)?.amount??0,N=await i(Object.entries(f).flatMap(([P,C])=>P!==ee&&C>k(D,P)?[P]:[]));if(!d.has(B))return[];const w=d.user(B);if(!r(w)||w.account.payAddress!==u)return[];const v=f[ee]??0,T=hl(w.positions,f,b,P=>N[P]);(w.syncedAt===void 0||w.cash!==v||JSON.stringify(w.positions)!==JSON.stringify(T))&&d.update(B,P=>Object.assign(P,{cash:v,positions:T})),d.touch(B,P=>P.syncedAt=s());const g=y(w),A=J(w,b);for(const{g:P,from:C,minutes:Q}of n.giveUp(w))A.push({text:g.lost(F(w,P),Q,!!P.paid&&!P.got),buttons:[[{text:g.b.balance,data:Le($.balance)},...M(w)]],..._(P,C)});return A}function le(B,f){if(!d.has(B))return[];const b=d.user(B);if(!r(b)||n.movingIn(b))return[];const[D,u]=[f.toFixed(4),b.account.depositAddress];if(b.waitingTold===D)return[];const k=()=>void d.update(B,v=>{v.account?.depositAddress===u&&(v.waitingTold=D)});if(f<.01)return k(),[];const N=y(b),w=c({place:"deposit"});return[{userId:B,about:"deposit",told:k,reply:{text:N.waiting(f),buttons:w?[[{text:N.b.moveIn,webApp:w,style:"success"}]]:void 0}}]}return{onBalances:Y,onDepositWaiting:le,lacks:(B,f)=>n.halfShown(d.user(B),f)}}const xl=["PEPE","TSLAB","WBNB","NVDAB","FLOKI","XAUM","ETH","QQQB"],Tl=.001;function Pl(e){const{bookTag:t,chain:o,coin:n,lang:s,money:a,practising:r,priceOf:i,pricesOf:c,ready:l,roomFor:d,screen:y,spentToday:M,toDeposit:x,tokenOf:F,toMenu:_,tradeButton:j,unread:J,words:Y}=e;function le(w){const{b:v,list:T}=Y(w),g=A=>It(o,A,s(w)).map(P=>`${P.emoji} ${X(fe(P)).replaceAll(" "," ")}`).join("  ");return{text:T(g("meme"),g("stock"),g("coin")),buttons:l(w)?[[{text:v.buy,data:$.buy()},{text:v.menu,data:$.menu}]]:[_(w)]}}function z(w,v){const T=Y(w),{purpose:g,shelf:A,spend:P,time:C}=v,Q=Vo.find(h=>h===A),q=Q?It(o,Q,s(w)):xl.filter(h=>F(h)).map(h=>n(w,h)),E={meme:T.b.memes,stock:T.b.stocks,coin:T.b.coins},p={...P&&{spend:P},...C&&{time:C}},U=h=>g==="plan"?$.planFor(h,r(w),p):g==="alert"?$.alertFor(h):P?$.buyFor(h,P,r(w)):$.buy(h);return{text:t(w,r(w))+(g==="buy"?T.pickCoin(P===void 0?void 0:Number(P)):g==="alert"?T.pickAlertCoin:T.pickPlanCoin),buttons:[...rc(q.map(h=>({text:`${h.emoji} ${fe(h)}`,data:U(h.symbol)})),2),Vo.map(h=>({text:h===A?`✓ ${E[h]}`:E[h],data:$.pick(g,{shelf:h,...p})})),[Q?{text:T.b.back,data:$.pick(g,p)}:{text:T.b.menu,data:{buy:$.menu,alert:$.alerts,plan:$.plans}[g]}]],asks:{purpose:g,...p}}}async function B(w,{symbol:v}){const T=Y(w),g=r(w),A=a(w,g).positions.some(Q=>Q.symbol===v),P=await i(v),C=e.o.prices.chartOf?.(v);return{text:t(w,g)+T.aboutCoin(n(w,v),P)+(C?`

${T.chartNote}`:""),buttons:[[{text:T.b.buy,data:$.buy(v)},...A?[{text:T.b.sell,data:$.sell(v)}]:[],{text:T.b.newAlert,data:$.alertFor(v)}],...C?[[{text:T.b.chart,url:C}]]:[],_(w)]}}async function f(w,v,T){const g=Y(w),A=r(w),P=J(w,A,$.buy(v.symbol));if(P)return P;const C=d(w,A),Q=m=>m.filter(O=>O<=C),q=Q(no).length?Q(no):Q([1,2,3]),E=a(w,A),{maxPerDay:p}=w.rules,U=q.length===0&&p!==null&&E.cash>=1,h=U?{text:g.b.changeLimit,data:$.rules}:A?{text:g.b.topUp,data:$.practice("top")}:x(w),[W,K]=[n(w,v.symbol),await i(v.symbol)],V=T&&K?Math.round(T*K*100)/100:0;return{text:t(w,A)+(U?g.dayUsedUp(W,K,p,M(w,E)):g.pickAmount(W,K,E.cash,V>0?g.soMany(W,T,V):"")),buttons:[...V>=1&&V<=C?[[j(`${Fe(T)} ${W.short} ≈ ${Ee(V)} ${ee}`,v.symbol,{side:"buy",amount:V},A)]]:[],q.length?q.map(m=>j(`${m} ${ee}`,v.symbol,{side:"buy",amount:m},A)):[h],[{text:g.b.back,data:$.pick("buy")},{text:g.b.alertMe,data:$.alertFor(v.symbol)}]],asks:{purpose:"buy",token:v}}}async function b(w,v){const T=Y(w),g=r(w),A=J(w,g,$.sell());if(A)return A;const P=a(w,g).positions,C=P.filter(p=>F(p.symbol));if(C.length===0){const p=P.length?y():void 0;return{text:t(w,g)+(P.length?T.noneTraded:T.nothingToSell),buttons:p?[[{text:T.b.wallet,webApp:p}],_(w)]:[[{text:T.b.buy,data:$.buy()},{text:T.b.menu,data:$.menu}]]}}const Q=await c(C.map(p=>p.symbol)),q=p=>(Q[p.symbol]??0)*p.amount,E=[...C].sort((p,U)=>q(U)-q(p)).map(p=>{const U=n(w,p.symbol),h=`${U.emoji} ${fe(U)}  ${Q[p.symbol]===void 0?Fe(p.amount):`${Ee(q(p))} ${ee}`}`;return[v?u(h,p.symbol,v,g):{text:h,data:$.sell(p.symbol)}]});return{text:t(w,g)+T.pickSell(v),buttons:[...E,_(w)],asks:{purpose:"sell",...v&&{fraction:v}}}}const D=w=>Number((w*100).toFixed(4)),u=(w,v,T,g)=>j(w,v,{side:"sell",share:D(T)},g);async function k(w,v,{many:T,worth:g}={}){const A=Y(w),P=r(w),C=n(w,v.symbol),Q=J(w,P,$.sell(v.symbol));if(Q)return Q;const q=a(w,P).positions.find(h=>h.symbol===v.symbol);if(!q)return{text:t(w,P)+A.notHeld(C),buttons:[[{text:A.b.balance,data:$.balance},{text:A.b.menu,data:$.menu}]]};const E=await i(v.symbol),p=T?T/q.amount:g&&E?g/(q.amount*E):void 0,U=T?`${Fe(T)} ${C.short}`:`${Ee(g??0)} ${ee}`;return{text:t(w,P)+A.pickShare(C,q.amount,E===void 0?void 0:q.amount*E,p===void 0?"":A.soMuch(U,p)),buttons:[...p&&p>=Tl&&p<=1?[[u(`${Et(p)}% ≈ ${U}`,v.symbol,p,P)]]:[],[25,50].map(h=>u(`${h}%`,v.symbol,h/100,P)),[u(A.b.most,v.symbol,dt,P),u(A.b.all,v.symbol,1,P)],[{text:A.b.back,data:$.sell()}]],asks:{purpose:"sell",token:v}}}function N(w,v,T,g=!1){const A=Y(w),P=r(w),C=n(w,v.token.symbol),[Q,q]=v.kind==="buy"?[A.wish.buy(C,Number(v.spend)),$.buyFor(C.symbol,v.spend,P)]:v.kind==="sell"?[A.wish.sell(C,v.fraction),$.sellShare(C.symbol,D(v.fraction),P)]:[A.planLine(C,Number(v.spend),A.when(v.time)),$.planFor(C.symbol,P,{spend:v.spend,time:v.time})];return{text:t(w,P)+A.unsure(Q)+(T.length?A.oddWords(T):"")+(g?A.readByClaude:""),...In({text:A.b.yes,data:q,style:"primary"},{text:A.b.no,data:$.drop})}}return{list:le,about:B,pickCoin:z,pickAmount:f,pickHolding:b,pickShare:k,confirm:N}}const _a=["screen","order","plan","buy","amount","sell","share","practice"];new Set(_a);function Ml({place:e,order:t,offer:o,practice:n}={}){const{amount:s,share:a,...r}=o??{},i={screen:e,order:t,...r,amount:s===void 0?void 0:eo(s),share:a?.toString(),practice:n?"1":void 0},c=String(new URLSearchParams(_a.flatMap(l=>i[l]===void 0?[]:[[l,i[l]]])));return c&&`?${c}`}const Nl=15*6e4,za=10*6e4,Il=2*864e5;function Ol(e){const{store:t,sealer:o,chain:n,prices:s,mode:a}=e,r=e.appUrl?.replace(/\/$/,""),i=e.now??Date.now,c=e.random??Math.random,l=h=>h.lang??"en",d=h=>Ao[l(h)],y=h=>h.tz??zn(l(h)),M=h=>h.tz??(l(h)==="ko"?zn("ko"):void 0),x=(h,W)=>cc(W,M(h),l(h),i()),F=(h,W)=>He(W,l(h),n.tokens.find(K=>K.symbol===W)),_=(h,W)=>go(W.amount,F(h,W.symbol)),j=h=>_s(n).find(W=>W.symbol===h&&W.symbol!==ee),J=(h,W)=>{const K=!j(W)&&n.tokens.find(V=>V.symbol===W&&V.symbol!==ee);return{text:K?d(h).notTradable(F(h,K.symbol).short):d(h).oldButton,buttons:[w(h)]}},Y=h=>r?`${r}/${Ml(h)}`:void 0,le=h=>a==="live"&&!!h.account?.payAddress,z=h=>!!h.practice&&(h.practising===!0||a==="practice"),B=h=>z(h)||le(h),f=(h,W)=>W?h.practice:h,b=(h,W)=>W?d(h).practiceTag:"",D=async h=>h.length?s.prices(h).catch(()=>({})):{},u=async h=>(await D([h]))[h],k=(h,W)=>{const K=s.noneSince?.(h);return K!==void 0&&i()-K>=W?K:void 0},N=(h,W)=>{const K=k(W,za);return d(h).noPrice(F(h,W),K===void 0?void 0:x(h,K))},w=h=>[{text:d(h).b.menu,data:$.menu}],v=(h,W,K)=>W||h.syncedAt?void 0:{text:d(h).balanceUnread,buttons:[[{text:d(h).b.again,data:K}],w(h)]},T=h=>({text:d(h).b.add,webApp:Y({place:"deposit"})}),g=h=>({text:d(h).b.out,webApp:Y({place:"withdraw"})});function A(h,W,{side:K,amount:V,share:m},O){const I=Y({offer:K==="buy"?{buy:W,amount:V}:{sell:W,share:m},practice:O});return I?{text:h,webApp:I}:{text:h,data:K==="buy"?$.buyFor(W,eo(V),O):$.sellShare(W,m,O)}}function P(h,W,K,V){const{b:m}=d(h),{side:O,amount:I,share:R}=K,Z=(oe,ne)=>A(oe,W,{side:O,share:ne},V);return O==="sell"?R===void 0?[Z(m.sellAll,100),Z(m.sellHalf,50)]:[{...Z(r?m.approveOnPhone:m.sell,R),style:"success"}]:I===void 0?[{text:m.buy,data:$.buy(W)}]:[{...A(r?m.approveOnPhone:m.buyNow,W,K,V),style:"success"}]}function C(h,W){const K=al(y(h),i());return W.spent.reduce((V,m)=>m.at>=K?V+m.amount:V,0)}function Q(h,W){const{maxPerTrade:K,maxPerDay:V}=h.rules,m=f(h,W);return Math.min(m.cash,K??1/0,V===null?1/0:V-C(h,m))}function q(h,W){const{cash:K}=f(h,W);return Math.min(ko(Q(h,W),!1,!0),Mn(K,!1,K))}function E(h,W,K=i()){const V=K-K%Nl,m=(h.spent.find(I=>I.at===V)?.amount??0)+W,O=h.spent.filter(I=>I.at!==V&&i()-I.at<Il);h.spent=m>0?[...O,{at:V,amount:m}]:O}return{o:e,store:t,sealer:o,chain:n,mode:a,appUrl:r,clock:i,random:c,lang:l,words:d,zone:y,knownZone:M,moment:x,coin:F,some:_,tokenOf:j,leadsNowhere:J,screen:Y,hasAccount:le,practising:z,hasBook:(h,W)=>W?h.practice!==void 0:le(h),books:h=>[...le(h)?[!1]:[],...z(h)?[!0]:[]],ready:B,money:f,bookTag:b,pricesOf:D,priceOf:u,unpricedSince:k,noPrice:N,toMenu:w,laterButtons:P,tradeButton:A,unread:v,toDeposit:T,toSend:g,spentToday:C,roomFor:Q,mostFor:q,countBuy:E}}const Ka=(e,t)=>t?(e/t-1)*100:void 0;function El(e,{allTheSame:t}){const{bookTag:o,some:n,words:s}=e;function a(i,c,l,d,y,M){const x=s(i),F=M.fee!==void 0,_=n(i,{symbol:l,amount:c==="buy"?y:d}),j=n(i,{symbol:ee,amount:c==="buy"?d:y}),J=c==="buy"?{paid:j,got:_}:{paid:_,got:j},Y=`${x.done(c)}
${x.receipt(J,Ka(y,M.cost))}${F?x.cashLeft(n(i,{symbol:c==="buy"?ee:l,amount:M.fee}),i.practice.cash):""}${x.inPublic(F,M.first,t(i,F,d,y))}${c==="buy"&&M.first?x.watched(i.rules.stopLossPct,i.rules.takeProfitPct):""}`;return{text:o(i,F)+(M.elsewhere?x.elsewhere(c,J,M.elsewhere==="off"):Y)+(M.hash&&M.first?`

${x.recordNote}`:""),buttons:r(i,M.hash,!!M.elsewhere,c==="buy"&&!M.elsewhere?l:void 0),...M.elsewhere&&{quiet:!1}}}function r(i,c,l=!1,d){const{b:y}=s(i);return[...l?[[{text:y.notMe,data:Le($.notMe)}]]:[],[{text:y.eye,data:Le($.eye)},...c?[{text:y.publicRecord,url:Js(c)}]:[]],[...d?[{text:y.sell,data:Le($.sell(d))}]:[],{text:y.menu,data:Le($.menu)}]]}return{done:a,receiptButtons:r}}class un extends Error{}const Uo=100,Mo=.026,hn=7*864e5,Bl=e=>Ga({cash:0,positions:[],trail:[]},e);function Ga(e,t){return{...e,cash:e.cash+Uo,given:(e.given??0)+Uo,trail:Wt(e.trail,{kind:"in",at:t,got:{symbol:ee,amount:Uo}})}}const Ll=(e,t)=>({...e,trail:e.trail?.map(o=>({...o,at:o.at-t*hn}))}),Cl=5;function Dl(e,t){const o=fa(e);if(!o)return;const n=o.minutes/(hn/6e4);if(!t?.length)return n<1?1:void 0;const s=t.at(-1).at,a=Array.from({length:Cl},(c,l)=>$o(t,s-(l+1)*hn+36e5,s,o.leg,[])??0),r=[qe,_t,1].find(c=>a.some(l=>l>=c)),i=r===void 0?0:a.findIndex(c=>c>=r)+1;return i>n?Math.ceil(i-n):void 0}const Va=(e,t)=>t===ee?e.cash:e.positions.find(o=>o.symbol===t)?.amount??0,Qa=e=>Mo/e;function Xa(e,t,o){if(!(t>0)||!(o>=0)||t>e*(1+1e-9))throw new un("not-enough");const n=Math.min(t,e-o);if(!(n>0))throw new un("not-enough");return n}function Za(e,t,o,n,s,a){const r=t==="buy"?ee:o,i=Qa(t==="buy"?1:s),c=Xa(Va(e,r),n,i),l=t==="buy"?c/s:c*s,d=c+i,y=t==="sell"?e.positions.find(M=>M.symbol===o):void 0;return{paid:c,fee:i,received:l,book:{...e,cash:t==="buy"?Math.max(0,e.cash-d):e.cash+l,positions:At(e.positions,t==="buy"?{side:t,symbol:o,amount:l,cash:d}:{side:t,symbol:o,amount:d,cash:l}),trail:Wt(e.trail,{kind:"trade",at:a,paid:{symbol:r,amount:c},got:{symbol:t==="buy"?o:ee,amount:l},...y&&{cost:y.cost*Math.min(1,d/y.amount)}})}}}function Ul(e,t,o,n,s,a=1){const r=Qa(a),i=Xa(Va(e,t),o,r),c=i+r;return{...e,cash:t===ee?Math.max(0,e.cash-c):e.cash,positions:t===ee?e.positions:At(e.positions,{side:"sell",symbol:t,amount:c,cash:0}),trail:Wt(e.trail,{kind:"out",at:s,paid:{symbol:t,amount:i},open:n})}}const jl=5,Wl=12*36e5,Fl=864e5;function Rl(e){const{bookTag:t,clock:o,coin:n,hasAccount:s,laterButtons:a,moment:r,money:i,o:c,practising:l,random:d,screen:y,some:M,store:x,toDeposit:F,tokenOf:_,toMenu:j,unread:J,words:Y}=e,le=(p,U)=>p&&U?Dl(U,c.crowd?.marks):void 0,z=(p,U)=>U?p.practice?.trail??[]:s(p)?St(p):[],B=(p,U,h,W=z(p,U))=>Qi(W,o(),{marks:c.crowd?.marks,practice:U,plan:h,have:$l(p)}),f=p=>c.lookUp&&!l(p)&&s(p)?Je(St(p))?.hash:void 0;function b(p){const U=Y(p),h=U.eye,W=l(p),K=s(p)?J(p,W,"eye"):void 0;if(K)return K;const V=z(p,W),m=B(p,W,void 0,V),O=V.filter(Qe),I=new Set([O.findLast(te=>te.kind==="in"),...(m?.way??[]).flatMap(te=>[te.later,te.earlier])]),R=O.filter((te,he)=>he>=O.length-jl||I.has(te)).reverse(),Z=W?0:Number(p.waitingTold??0),oe=te=>te?M(p,te):"?",ne=te=>{const he=m?.clues.get(te),pe=!W&&ua(te),Te=te.kind==="in"?h.in(oe(te.got),pe):te.kind==="out"?h.out(oe(te.paid),pe):h.trade({paid:oe(te.paid),got:oe(te.got)},te.withFee===!0),Se=[...pe?[h.onlyIf[te.kind]]:[],...he?[h.clue(he)]:[]];return h.line(r(p,te.at),Te+(Se.length?` <i>(${Se.join(", ")})</i>`:""))},de=[...Z>=.01?[h.line(h.now,h.atAddress(Z))]:[],...R.map(ne),...O.length>R.length?[h.left(O.length-R.length)]:[]],we=t(p,W)+h.title;if(!de.length)return{text:`${we}

${h.nothing}`,buttons:[[F(p)],j(p)]};const S=y({place:"eye"}),L=m&&`<b>${h.verdict(m)}</b>
${h.why(m)}${m.more?` ${h.more(m.more)}`:""}
${h.estimate}

`,H=m?.about==="now"&&m.level!=="hard"?le(W,m):void 0,G=[...f(p)?[{text:U.b.search,data:$.search}]:[],...S?[{text:U.b.eyeOnPhone,webApp:S}]:[]];return{text:`${we}

${L??""}<b>${W?h.couldFind:h.canFind}</b>${de.join("")}${h.hidden}${W?h.practice:""}${m&&m.level!=="hard"?`
${h.better}`:""}`,buttons:[...W?H?[[{text:U.b.pass(H),data:$.weeksLater(),style:"primary"}]]:[]:p.waitForCrowd?[[{text:U.b.stopWaiting,data:$.stopWaiting}]]:Q(p)?[[{text:U.b.waitCrowd,data:$.wait(),style:"primary"}]]:[],...G.length?[G]:[],j(p)]}}const D=p=>le(!0,B(p,!0));async function u(p){const U=f(p);if(!U)return;const h=await xa(12e3,c.lookUp(U,[p.account.depositAddress]));return h===void 0?void 0:{hash:U,found:h}}async function k(p){const U=Y(p),h=await u(p);return{text:h?U.search.result(h.found):U.search.silent,buttons:[[h?{text:U.b.publicRecord,url:Js(h.hash)}:{text:U.b.again,data:$.search}],[{text:U.b.back,data:$.eye}]]}}function N(p,{side:U,symbol:h,sellAmount:W,expected:K,practice:V=!1}){const[m,O]=U==="buy"?[ee,h]:[h,ee],[I,R]=[Number(W),Number(K)],{cash:Z,positions:oe}=i(p,V),de=(U==="buy"?Z:oe.find(Te=>Te.symbol===h)?.amount??I)-Mo*(U==="buy"?1:I/R),[we,S]=[{symbol:m,amount:de>0?Math.min(I,de):I},{symbol:O,amount:R}],L=B(p,V,{kind:"trade",paid:we,got:S});if(!L.way.length&&!L.twin)return;const H=Y(p).eye,[G,te]=H.short(L),he=_i(L),pe=le(V,L);return{text:`

👁️ ${V?`${H.unreal(L.since)} `:""}<b>${G}</b>${te&&` ${te}`}`,better:he==="wait"&&(V?!pe:p.waitForCrowd)?void 0:he,weeks:pe}}function w(p,U,h,W){const K=B(p,U);if(K?.about!=="trade"||K.level==="hard"||!K.way.length||K.asked.paid?.amount!==h||K.asked.got?.amount!==W)return"";const V=Y(p).eye,[m]=V.short(K);return`
${U?`${V.unreal(K.since)} <b>${m}</b>`:`<b>${V.but(m)}</b>`}`}function v(p,U){const{b:h,waitCrowdSet:W}=Y(p),K=g(p,U),V=P(K)>=_t||void 0;return x.update(p.id,m=>Object.assign(m,{waitForCrowd:!0,waitLonger:V,putOff:U})),{text:W(A(K),C(p,K,V?qe:_t),!!U),buttons:[[{text:h.stopWaiting,data:$.stopWaiting}],j(p)]}}function T(p){const{b:U,notWaiting:h}=Y(p);return x.update(p.id,W=>W.waitForCrowd=W.waitLonger=W.putOff=void 0),{text:h,buttons:[[{text:U.eye,data:$.eye},...j(p)]]}}const g=(p,{side:U,amount:h}=p.putOff??{})=>B(p,!1,{kind:"trade",...U==="buy"&&h&&{paid:{symbol:ee,amount:h}}}),A=p=>p.asked.paid.amount,P=p=>p.way[0]?.tie.others??0,C=(p,U,h)=>zi(U,c.crowd?.marks,St(p),h);function Q(p){const U=s(p)?g(p):void 0;return!!U?.way.length&&U.level!=="hard"}const q=new Map;x.whenLeaving(p=>q.delete(p));function E(p){if(!c.crowd?.marks){const m=c.crowd?.countedAt??o();return o()-m<Fl||q.get(p.id)===m?void 0:{reply:{text:Y(p).noCount(r(p,m)),buttons:[[{text:Y(p).b.stopWaiting,data:$.stopWaiting}],j(p)],quiet:!0},told:()=>void q.set(p.id,m)}}const U=g(p),h=U.way[0]?.tie.others;if(U.level==="easy"||Number(h)<(p.waitLonger?qe:_t)){p.waitForCrowd!==!0&&x.update(p.id,m=>m.waitForCrowd=!0);return}if(h===void 0||(p.waitForCrowd===!0&&x.update(p.id,m=>m.waitForCrowd=o()+Math.floor(d()*Wl)),Number(p.waitForCrowd)>o()))return;const W=Y(p),K=U.level==="hard",V=p.putOff&&_(p.putOff.symbol)?p.putOff:void 0;return{reply:{text:W.goodMoment(A(U),h,K,C(p,U,qe),V&&`${X(fe(n(p,V.symbol)))}, ${W.later(V)}`),buttons:[V?a(p,V.symbol,V,!1).map(m=>({...m,text:W.b.putOff})):[{text:W.b.buy,data:$.buy()},{text:W.b.eye,data:$.eye}],...K?[]:[[{text:W.b.waitMore,data:$.waitOn}]]],quiet:!0},told:m=>m.waitForCrowd=void 0}}return{eye:b,weeksToGo:D,ahead:N,allTheSame:w,search:u,searched:k,waitForCrowd:v,stopWaiting:T,betterMoment:E}}class jo{constructor(t,o=Date.now){this.ms=t,this.now=o}kept=new Map;of(t){const o=this.kept.get(t);return o&&this.now()-o.at<=this.ms?o.what:void 0}note(t,o){this.kept.delete(t),this.kept.set(t,{at:this.now(),what:o});for(const[n,{at:s}]of this.kept){if(this.now()-s<=this.ms)break;this.kept.delete(n)}}drop(t){this.kept.delete(t)}}class ms{constructor(t,o,n=Date.now){this.burst=t,this.perMs=o,this.now=n}left=new Map;take(t){const o=this.now();for(const[r,{at:i}]of this.left){if(o-i<this.perMs)break;this.left.delete(r)}const n=this.left.get(t)??{n:this.burst,at:o},s=Math.min(this.burst,n.n+Math.max(0,o-n.at)/this.perMs*this.burst),a=s>=1;return this.left.delete(t),this.left.set(t,{n:a?s-1:s,at:o}),a}}const Hl=10*6e4;function ql(e,{pickCoin:t}){const{bookTag:o,chain:n,clock:s,coin:a,hasAccount:r,lang:i,appUrl:c,mode:l,money:d,o:y,practising:M,pricesOf:x,ready:F,screen:_,store:j,toDeposit:J,toMenu:Y,toSend:le,unread:z,words:B}=e;function f(S,L){j.update(S,H=>H.lang=L)}const b=S=>({text:B(S).b.otherLang,data:$.language(i(S)==="ko"?"en":"ko")});function D(S,L){const{b:H,start:G}=B(S),te=l==="live"?_({place:"create"}):void 0;return{text:L??G(l==="practice",It(n,"meme").length,It(n,"stock").length),...L===void 0&&c&&{picture:`${c}/hello-${i(S)}.jpg`},buttons:[[{text:H.tryIt,data:$.practice("on"),style:"primary"}],...te?[[{text:H.openReal,webApp:te}]]:[],[b(S)]]}}function u(S,L){return f(S.id,L??(i(S)==="ko"?"en":"ko")),F(S)?T(S,B(S).languageSet):D(S)}function k(S){const L=j.update(S.id,pe=>{pe.practising=!0,pe.practisingSince=s(),pe.practice??={...Bl(s()),spent:[]}}),{b:H,practiceOn:G}=B(S),te=t(L,{purpose:"buy"}),he=l==="live"&&r(S)?[{text:H.practiceOff,data:$.practice("off")}]:[];return{...te,text:G(L.practice.cash),buttons:[...te.buttons.slice(0,-1),[{text:H.menu,data:$.menu},...he]]}}function N(S){const L=j.update(S.id,H=>H.practising=!1);return r(L)?T(L,B(S).practiceOff):D(L)}function w(S){if(!M(S))return k(S);const L=j.update(S.id,H=>Object.assign(H.practice,Ga(H.practice,s())));return T(L,B(S).practiceToppedUp(L.practice.cash))}const v=(S,L)=>void j.update(S.id,H=>H.practice&&=Ll(H.practice,L));function T(S,L=""){const{b:H,menu:G}=B(S),te=M(S),he=_(),pe=l==="live"?_({place:"create"}):void 0,Te=r(S)?{text:H.practiceOff,data:$.practice("off")}:pe?{text:H.openReal,webApp:pe}:void 0;return{text:`${o(S,te)}${L?`${L}

`:""}${G}`,buttons:[[{text:H.buy,data:$.buy()},{text:H.sell,data:$.sell()}],[{text:H.balance,data:$.balance},{text:H.eye,data:$.eye}],[{text:H.alerts,data:$.alerts},{text:H.plans,data:$.plans}],te?[{text:H.add,data:$.deposit},{text:H.out,data:$.withdraw}]:[J(S),le(S)],[...he?[{text:H.wallet,webApp:he}]:[],{text:H.more,data:$.more}],...te&&Te?[[Te]]:[]]}}function g(S){const{b:L,more:H}=B(S),G=M(S);return{text:H(G),buttons:[[{text:L.settings,data:$.rules},{text:L.help,data:$.help}],[b(S),...G?[]:[{text:L.practiceOn,data:$.practice("on")}]],[{text:L.myData,data:$.forget()}],Y(S)]}}function A(S){const L=B(S),H=S.askClaude===!0,G=y.understand?[[{text:H?L.b.claudeOff:L.b.claudeOn,data:H?$.claude("off"):$.claude("on")}]]:[];return{text:L.help(y.understand?L.helpClaude(H):""),buttons:[[{text:L.b.questions,data:$.questions()}],...G,Y(S)]}}function P(S){const{asks:L,b:H,questions:G}=B(S);return{text:G,buttons:[...on(Ia.map(te=>({text:L[te],data:$.questions(te)}))),[{text:H.back,data:$.help}]]}}function C(S,L){const{answers:H,b:G}=B(S),te=M(S),he=_({place:"records",practice:te}),pe=F(S)?L==="private"?[{text:G.eye,data:$.eye}]:L==="wait"?[...r(S)&&!S.waitForCrowd?[{text:G.waitCrowd,data:$.wait()}]:[],{text:G.eye,data:$.eye}]:L==="words"?U(S).flat():L==="stocks"?[{text:G.stocks,data:$.pick("buy",{shelf:"stock"})}]:L==="advice"?[{text:G.tradeList,data:$.tokens},{text:G.newAlert,data:$.pick("alert")}]:L==="history"&&he?[{text:G.history,webApp:he}]:[]:[{text:G.tryIt,data:$.practice("on")}];return{text:H[L],buttons:[...on(pe),[{text:G.moreQuestions,data:$.questions()},...Y(S)]]}}function Q(S,L){const H=B(S),G=In({text:H.b.claudeNow,data:$.claude("now")},{text:H.b.claudeNo,data:$.claude("off")});return{...L,...G,text:L.text+H.claudeAsk,buttons:[...G.buttons,...L.buttons??[]]}}const q=(S,L)=>({text:L==="off"?B(S).claudeOff:B(S).claudeOn(L==="now"),buttons:[Y(S)]});function E(S,L,H=[]){const{secret:G}=B(S),te=H.length>0;return{text:G(L,!0,te),wipe:G(L,!1,te),wipeAlso:H,buttons:[...U(S,"primary"),Y(S)]}}const p=S=>({text:B(S).maybeWords,buttons:[...U(S),Y(S)]});function U(S,L){const H=_();return H?[[{text:B(S).b.wallet,webApp:H,...L&&{style:L}}]]:[]}const h=S=>({text:B(S).wasMe,buttons:[Y(S)]}),W=S=>({text:B(S).notMe,buttons:U(S,"primary")});function K(S,L,H){const G=B(S),te=[{text:G.b.tradeList,data:$.tokens}],he=[[{text:G.b.help,data:$.help},{text:G.b.questions,data:$.questions()}],Y(S)];switch(L){case"no-token":return{text:G.noToken(H),buttons:[te]};case"not-tradable":return{text:G.notTradable(H??""),buttons:[te]};case"cash-token":return{text:G.cashToken,buttons:[te]};case"no-amount":return{text:G.noAmount,buttons:[Y(S)]};case"one-at-a-time":return{text:G.oneAtATime,buttons:[Y(S)]};case"only-usdt":return{text:G.onlyUsdt,buttons:[Y(S)]};case"time":return{text:G.onlyTimes,buttons:[[{text:G.b.newPlan,data:$.pick("plan")}]]};case"alone":return{text:G.alone,buttons:[[{text:G.b.newAlert,data:$.pick("alert")},{text:G.b.newPlan,data:$.pick("plan")}]]};case"word":return{text:G.noWord(H??""),buttons:[te,...he]};case"address":{const pe=_();return{text:G.noAddress(H??"",!!pe),buttons:[te,...pe?[[{text:G.b.out,data:$.withdraw}]]:[],Y(S)]}}case"link":return{text:G.noLink,buttons:[te,Y(S)]};case"unclear":return{text:G.unclear,buttons:he}}}async function V(S){const L=B(S),H=M(S);if(!H){await xa(6e3,y.refresh?.(S.id));const me=z(S,H,"bal");if(me)return me}const G=d(S,H),te=await x(G.positions.map(me=>me.symbol)),he=G.positions.map(me=>({p:me,px:te[me.symbol]})).map(({p:me,px:Ce})=>({p:me,value:Ce===void 0?void 0:me.amount*Ce})).sort((me,Ce)=>(Ce.value??0)-(me.value??0)),pe=he.reduce((me,Ce)=>me+(Ce.value??0),G.cash),Te=({p:me,value:Ce})=>et(me.symbol)?L.nameless(a(S,me.symbol)):L.holding(a(S,me.symbol),me.amount,Ce,Ce!==void 0&&me.cost>0?(Ce/me.cost-1)*100:void 0),Se=[L.cashLine(G.cash),...he.map(Te)],ht=H?0:Math.round((s()-S.syncedAt)/6e4),Io=H?void 0:S.going?.findLast(me=>me.state==="done"&&me.paid&&me.got&&s()-me.since<Hl)?.got,Cr=Io&&(Io.symbol===ee?L.soonSold:L.soonBought(a(S,Io.symbol)));return{text:o(S,H)+L.balance(pe,Se,he.some(me=>me.value===void 0),ht>2?ht:void 0,Cr),buttons:[[{text:L.b.buy,data:$.buy()},{text:L.b.sell,data:$.sell()}],[{text:L.b.eye,data:$.eye},...Y(S)]]}}function m(S){const L=B(S);return M(S)?{text:o(S,!0)+L.depositPractice,buttons:[[{text:L.b.topUp,data:$.practice("top"),style:"primary"}],Y(S)]}:{text:L.deposit,buttons:[[{...J(S),text:L.b.openDeposit,style:"primary"}],Y(S)]}}function O(S){const L=B(S),H=M(S),G=_({place:"withdraw",practice:H});return{text:o(S,H)+(H?L.withdrawPractice:L.withdraw),buttons:[...G?[[{text:L.b.openSend,webApp:G,style:"primary"}]]:[],Y(S)]}}function I(S,L=""){const H=B(S),G=S.rules,te=!S.openly,he=(pe,Te)=>pe===null?H.offWord:`${Te}${pe}%`;return{text:L+H.settings({trade:H.limit(G.maxPerTrade),day:H.limit(G.maxPerDay),fall:he(G.stopLossPct,"−"),rise:he(G.takeProfitPct,"+"),covered:te}),buttons:[[{text:H.b.perTrade,data:$.rule("maxPerTrade")},{text:H.b.perDay,data:$.rule("maxPerDay")}],[{text:H.b.fall,data:$.rule("stopLossPct")},{text:H.b.rise,data:$.rule("takeProfitPct")}],[te?{text:H.b.uncover,data:$.cover(!1)}:{text:H.b.cover,data:$.cover(!0)}],Y(S)]}}function R(S,L){j.update(S.id,H=>H.openly=L?void 0:!0)}function Z(S,L){const H=B(S);if(!Object.hasOwn(ro,L))return{text:H.oldButton,buttons:[Y(S)]};const G=ro[L],te=L==="maxPerTrade"||L==="maxPerDay",he=Se=>te?String(Se):`${L==="stopLossPct"?"−":"+"}${Se}%`,pe=S.rules[L],Te=(Se,ht)=>({text:Se===pe?`✓ ${ht}`:ht,data:$.setRule(L,Se)});return{text:`${H.ruleAsk[L]}

${H.ruleOwn}`,buttons:[G.map(Se=>Te(Se,he(Se))),[Te(null,te?H.b.noLimit:H.b.off)],[{text:H.b.back,data:$.rules}]],rule:L}}function oe(S,L,H){return ka(L,H)?(j.update(S.id,G=>{G.rules[L]=H;for(const te of[...G.positions,...G.practice?.positions??[]])L==="stopLossPct"&&(te.alerted=!1),L==="takeProfitPct"&&(te.cheered=!1)}),!0):!1}function ne(S,L=!1){const{b:H,forgetAsk:G,typedYes:te}=B(S);return{text:`${L?`${te(H.forget)}

`:""}${G}`,buttons:[[{text:H.forget,data:$.forget(!0),style:"danger"}],[{text:H.keep,data:$.menu}]]}}function de(S){const{forgotten:L}=B(S);return{text:L(j.remove(S.id)),buttons:U(S)}}function we(S){return r(S)?(j.update(S.id,L=>{L.hadAccount=!0,L.plans=L.plans?.filter(H=>H.practice)}),[{text:B(S).notWatching(j.dropAccount(S.id)),buttons:U(S)}]):[]}return{setLang:f,welcome:D,changeLang:u,startPractice:k,leavePractice:N,addPretendMoney:w,letWeeksPass:v,menu:T,more:g,help:A,questions:P,answer:C,offerClaude:Q,claudeSet:q,secretSeen:E,maybeWords:p,wasMe:h,notMe:W,unknown:K,balance:V,deposit:m,withdraw:O,settings:I,setCover:R,ruleChoices:Z,setRule:oe,askForget:ne,forget:de,stopWatching:we}}function pn(e){try{return e()}catch(t){if(t instanceof un)return;throw t}}function Yl(e){const{clock:t,countBuy:o,practising:n,priceOf:s,store:a,tokenOf:r}=e;async function i(l,d,y,M){const x=r(y)&&await s(y),F=a.user(l);if(!F.practice||!n(F))return{error:"not-practising"};if(!r(y))return{error:"not-traded"};if(x===void 0)return{error:"no-price"};const{practice:_}=F,j=pn(()=>Za(_,d,y,M,x,t()));return j?(a.count("practiceTrades"),a.update(l,J=>{J.practice=j.book,d==="buy"&&o(J.practice,M)}),{received:j.received}):{error:"not-enough"}}async function c(l,d,y,M){const x=d===ee?1:await s(d),F=a.user(l);if(!F.practice||!n(F))return{error:"not-practising"};if(x===void 0)return{error:"no-price"};const{practice:_}=F,j=pn(()=>Ul(_,d,y,M,t(),x));return j?(a.update(l,J=>J.practice=j),{ok:!0}):{error:"not-enough"}}return{practiceTrade:i,practiceSend:c}}function Ja(e,{side:t,symbol:o,sellAmount:n,practice:s=!1}){if(t==="buy")return{side:t,amount:Number(n)};const a=(s?e.practice:e)?.positions.find(r=>r.symbol===o)?.amount??0;return{side:t,share:Number(Math.min(100,a>0?Number(n)/a*100:100).toFixed(4))}}function xt(e,t){const{side:o,symbol:n,sellAmount:s,practice:a=!1}=t;return o==="buy"?$.buyFor(n,s,a):$.sellShare(n,Ja(e,t).share??100,a)}function _l(e,{ahead:t},{done:o}){const{bookTag:n,chain:s,clock:a,coin:r,countBuy:i,hasAccount:c,leadsNowhere:l,appUrl:d,money:y,mostFor:M,noPrice:x,priceOf:F,roomFor:_,screen:j,spentToday:J,store:Y,toDeposit:le,tokenOf:z,toMenu:B,unread:f,words:b}=e;function D(m,O,I){const R=b(m),Z=J(m,y(m,I)),oe=Xn(m.rules,O,Z);return oe&&(oe.rule==="maxPerTrade"?R.overTrade(oe.limit,O):R.overDay(oe.limit,Z,Z+O))}function u(m,O,I,R){const Z=b(m),oe=D(m,I,R),{cash:ne}=y(m,R);if(!oe&&I<=ne)return;const de=!oe||_(m,R)===ne,we=de?Z.tooLittle(ne,I):oe,S=M(m,R),L=de?R?{text:Z.b.topUp,data:$.practice("top")}:le(m):{text:Z.b.changeLimit,data:$.rules};return{text:n(m,R)+Z.noOrder+we,why:we,buttons:[...S>=1?[[{text:Z.buyFor(S),data:$.buyFor(O,S,R)}]]:[],[L,...B(m)]]}}const k=(m,O,I)=>({reply:{text:n(m,I.practice===!0)+O,buttons:[[{text:b(m).b.again,data:xt(m,I)}],B(m)]}}),N=(m,O,I,R)=>R&&I<=Mo?{reply:{text:n(m,R)+b(m).crumb(r(m,O)),buttons:[B(m)]}}:void 0,w=(m,O,I)=>O>=1?m:Math.min(ko(m*O,!0),Mn(m,!0,I)||1/0);async function v(m,O,I,R,Z=!1){if(!(I>0))return{reply:{text:b(m).noAmount,buttons:[B(m)]}};const oe={side:"buy",symbol:O.symbol,sellAmount:String(I),practice:R};if(!R&&!s.enabled)return k(m,b(m).paused,oe);const ne=f(m,R,xt(m,oe));if(ne)return{reply:ne};const de=u(m,O.symbol,I,R);if(de)return{reply:{...de,asks:{purpose:"buy",token:O}}};const we=N(m,ee,y(m,R).cash,R);if(we)return we;const S=await F(O.symbol);if(S===void 0)return k(m,x(m,O.symbol),oe);const L=C(m.id,"buy",O.symbol,I,I/S,R),H=Z&&I<no[0]&&S>2?b(m).orMany(r(m,O.symbol),I,I*S):"";return{order:L,reply:T(m,L,"",H)}}function T(m,O,I="",R=""){const Z=b(m),oe=r(m,O.symbol),[ne,de]=[Number(O.sellAmount),Number(O.expected)],we=y(m,O.practice===!0).positions.find(L=>L.symbol===O.symbol)?.amount??ne,S=O.side==="buy"?Z.buyCard(oe,ne,de,ne/de,!!d):Z.sellCard(oe,ne,ne/we,de,Ka(de,O.cost),!!d);return E(m,O,I+S+R)}function g(m,O,I){const R=p(m,O);if("text"in R)return R;const Z=t(m,R)?.weeks;return Z?(I(Z),T(m,R,b(m).weeksPassed(Z))):T(m,R)}function A(m){const O=b(m),I=Y.pending(m.id).findLast(R=>a()<=R.expiresAt);return I?T(m,I,`${O.typedYes(d?O.b.approveOnPhone:O.b.approve)}

`):{text:O.typedYesTo,buttons:[B(m)]}}async function P(m,O,I,R){const Z=b(m),oe=r(m,O.symbol),ne=f(m,R,$.sellShare(O.symbol,Number((I*100).toFixed(4)),R));if(ne)return{reply:ne};const de=y(m,R).positions.find(Se=>Se.symbol===O.symbol);if(!de||de.amount<=0)return{reply:{text:n(m,R)+Z.notHeld(oe),buttons:[[{text:Z.b.balance,data:$.balance},{text:Z.b.menu,data:$.menu}]]}};const we=Se=>({side:"sell",symbol:O.symbol,sellAmount:String(Se),practice:R});if(!R&&!s.enabled)return k(m,Z.paused,we(de.amount*I));const S=await F(O.symbol),L=S===void 0?void 0:de.amount*S,H=w(de.amount,I,L),G=H/de.amount;if(S===void 0||L===void 0)return k(m,x(m,O.symbol),we(H));const te=N(m,O.symbol,L,R);if(te)return te;const he=H*S,pe=de.cost*G,Te=C(m.id,"sell",O.symbol,H,he,R,pe>0?pe:void 0);return{order:Te,reply:T(m,Te)}}function C(m,O,I,R,Z,oe,ne){const de=a(),we={id:ac(),userId:m,side:O,symbol:I,sellAmount:eo(R),expected:eo(Z),...ne&&{cost:ne},status:"pending",createdAt:de,expiresAt:de+va,...oe?{practice:oe}:{}};return Y.putOrder(we),we}async function Q(m,O){const I=p(m,O);if("text"in I)return{reply:I};const R=z(I.symbol);if(!R||I.side!=="sell")return{reply:l(m,I.symbol)};const Z=await P(m,R,dt,I.practice===!0);if(!Z.order)return Z;const oe=p(m,O);return Y.updateOrder("text"in oe?Z.order.id:oe.id,ne=>ne.status="cancelled"),"text"in oe?{reply:oe}:Z}function q(m,{symbol:O,sellAmount:I,expected:R,practice:Z=!1}){const oe=y(m,Z).positions.find(de=>de.symbol===O)?.amount??0,ne=Number(I);return w(oe,dt,oe*Number(R)/ne)<ne}function E(m,O,I){const{b:R}=b(m),Z=j({order:O.id}),oe=t(m,O);return{text:n(m,O.practice===!0)+I+(oe?.text??""),card:O.id,buttons:[[Z?{text:R.approveOnPhone,webApp:Z,style:"success"}:{text:R.approve,data:$.approve(O.id),style:"success"}],...oe?.better==="wait"?[[O.practice?{text:R.pass(oe.weeks),data:$.weeksLater(O.id)}:{text:R.waitCrowd,data:$.wait(O.id)}]]:[],...oe?.better==="less"&&O.side==="sell"&&q(m,O)?[[{text:R.keepSome,data:$.sellLess(O.id)}]]:[],[{text:R.cancel,data:$.cancel(O.id)}]]}}function p(m,O){const I=b(m),R=O?Y.order(O):void 0;return!R||R.userId!==m.id?{text:I.orderGone,buttons:[B(m)]}:R.status!=="pending"?{text:vo(R.status)?I.tooLate:I.orderClosed,buttons:[B(m)]}:a()>R.expiresAt?(Y.updateOrder(R.id,Z=>Z.status="expired"),{text:I.orderExpired,buttons:[[{text:I.b.again,data:xt(m,R),style:"primary"}],B(m)]}):R}function U(m,O){const I=Y.order(O);if(!I||I.userId!==m)return;const R=Y.user(m);if(!(I.practice?!R.practice:!c(R))){if(I.status==="pending"&&I.side==="buy"){const Z=u(R,I.symbol,Number(I.sellAmount),I.practice===!0);if(Z)return Y.updateOrder(I.id,oe=>oe.status="cancelled"),{refused:Z}}return{order:I,left:Math.max(0,I.expiresAt-a())}}}async function h(m,O){const I=Y.user(m),R=b(I),Z=p(I,O);if("text"in Z)return{ok:!1,reply:Z};const oe=await F(Z.symbol),ne=p(I,O);if("text"in ne)return{ok:!1,reply:ne};if(!ne.practice||!I.practice)return{ok:!1,reply:{text:R.approveOnPhone}};if(oe===void 0)return{ok:!1,reply:E(I,ne,x(I,ne.symbol))};const{practice:de}=I,we=Number(ne.sellAmount),L=ne.side==="buy"&&Xn(I.rules,we,J(I,de))?void 0:pn(()=>Za(de,ne.side,ne.symbol,we,oe,a()));if(!L)return Y.updateOrder(ne.id,G=>G.status="cancelled"),{ok:!1,reply:{text:n(I,!0)+R.orderChanged,buttons:[B(I)]}};const H=!Je(de.trail??[]);return Y.updateOrder(ne.id,G=>G.status="filled"),Y.count("practiceTrades"),Y.update(I.id,G=>{G.practice=L.book,ne.side==="buy"&&i(G.practice,we)}),{ok:!0,received:L.received,reply:o(I,ne.side,ne.symbol,L.paid,L.received,{fee:L.fee,first:H,cost:ne.cost})}}function W(m,O){const I=p(m,O);return"text"in I?I:(Y.updateOrder(I.id,R=>R.status="cancelled"),{text:n(m,I.practice===!0)+b(m).cancelled,buttons:[B(m)]})}function K(m,O){const I=b(m),R=Y.pending(m.id).filter(Z=>a()<=Z.expiresAt&&(!O||Z.symbol===O));return R.length?[...R.flatMap(oe=>{const{text:ne}=W(m,oe.id);return oe.messageId===void 0?[]:[{text:ne,replaces:oe.id}]}),{text:Y.awaits(m.id)?I.cancelledRest:I.cancelled,buttons:[B(m)]}]:[{text:Y.awaits(m.id)?I.tooLate:I.nothingOpen,buttons:[[{text:I.b.alerts,data:$.alerts},{text:I.b.plans,data:$.plans}],B(m)]}]}async function V(m,{buy:O,amount:I,sell:R,share:Z=100,practice:oe=!1}){const ne=z(O??R);return ne&&O&&I?v(m,ne,I,oe):ne&&R&&Z>=100*xo&&Z<=100?P(m,ne,Z/100,oe):{reply:l(m,O??R)}}return{overLimit:D,makeBuy:v,cardOf:T,weeksLater:g,typedYes:A,makeSell:P,sellLess:Q,openOrder:U,approvePractice:h,cancel:W,cancelOpen:K,offerTrade:V}}const zl=2*6e4;function Kl(e,{overLimit:t},{done:o},n){const{clock:s,coin:a,hasAccount:r,screen:i,sealer:c,store:l,toDeposit:d,toMenu:y,words:M}=e;function x(f,{viewKeys:b,...D},{swap:u=!1,backedUp:k=!1}={}){const{account:N,hadAccount:w}=l.meet(f),v={...D,sealedViewKeys:c.seal(JSON.stringify(b)),createdAt:s()};if(N?.payAddress===v.payAddress)return l.update(f,C=>{N.depositAddress!==v.depositAddress&&(C.waitingTold=void 0),C.account={...v,createdAt:N.createdAt}}),{known:!0};if(N&&!u)return{other:N.payAddress};N&&l.dropAccount(f);const T=l.update(f,C=>{C.account=v,C.practising=!1}),g=M(T),A=k?void 0:i({place:"backup"}),P=!N&&!w&&!k;return{say:[{text:N?g.accountChanged:P?g.accountOpen:g.accountHere,...P&&{quiet:!0},buttons:[...A?[[{text:g.b.words,webApp:A,style:"primary"}]]:[],[d(T),...y(T)]]}]}}const F=(f,b)=>({text:M(l.user(f)).code(b)});function _(f,b){const D=l.user(f);return r(D)&&Fs(D.account.payAddress)===b}const j=({id:f},{ago:b,...D})=>({...D,order:f,at:s()-b}),J=({side:f,symbol:b},{paid:D,got:u})=>f==="buy"?D?.symbol===ee&&u?.symbol===b:D?.symbol===b&&u?.symbol===ee;function Y(f,b,D){const u=l.order(b);if(!u||u.userId!==f||u.practice||!J(u,D))return"order-closed";const k=l.user(f),N=k.going?.find(T=>T.order===b);if(N?.state==="handed"&&N.id===D.id)return;const w=T=>l.updateOrder(b,g=>g.status=T);if(u.status==="pending"&&s()-Math.min(D.ago,zl)>u.expiresAt&&w("expired"),u.status!=="pending")return u.status==="expired"?"order-old":N&&N.state!=="failed"&&N.state!=="lost"?"order-taken":"order-closed";const v=u.side==="buy"?t(k,Number(u.sellAmount),!1):void 0;return v?(w("cancelled"),{refused:{text:M(k).noOrder+v,why:v,buttons:[[{text:M(k).b.changeLimit,data:$.rules},...e.toMenu(k)]]}}):n.hear(k,{...j(u,D),state:"handed"})?void 0:"order-taken"}function le(f,b,D){const u=l.user(f);u.going?.find(k=>k.id===D)?.order===b&&n.drop(u,D)&&l.updateOrder(b,k=>k.status="pending")}function z(f,b,{reason:D="",arrived:u=!0,...k}){const N=l.order(b),w=l.user(f);if(!N||!w.going?.some(E=>E.id===k.id&&E.order===b))return[];const v=M(w),T=a(w,N.symbol),g=!Je(St(w)),A=j(N,k),P=n.hear(w,A);if(!P)return[];const C=P==="handed",Q=C?{replaces:b}:{},q=[{text:v.b.balance,data:Le($.balance)},{text:v.b.menu,data:Le($.menu)}];switch(k.state){case"unknown":return[{text:v.unknownOutcome(T,N.side,u),buttons:[q],...Q}];case"failed":return[{text:v.failed(T,N.side,D),buttons:[[{text:v.b.again,data:xt(w,N),style:"primary"}],q],...Q}];case"done":return[{...o(w,N.side,N.symbol,A.paid.amount,A.got.amount,{first:g,hash:k.hash,cost:N.cost&&N.cost*(A.leaves??A.paid.amount)/Number(N.sellAmount)}),...Q}];default:return C?[{text:v.sent(T,N.side),...Q}]:[]}}function B(f,{ago:b,...D}){const u=l.user(f);r(u)&&(D.paid||D.got)&&n.hear(u,{...D,at:s()-b})}return{codeFor:F,isWatched:_,onAccount:x,takeOrder:Y,giveBack:le,onOrder:z,onStep:B}}const fs=10;function Gl(e,{cardOf:t,makeBuy:o}){const{bookTag:n,clock:s,coin:a,hasBook:r,knownZone:i,lang:c,leadsNowhere:l,moment:d,random:y,screen:M,store:x,tokenOf:F,toMenu:_,words:j,zone:J}=e,Y=(g,A)=>({nextAt:Wa(A,J(g),s()),late:Math.floor(y()*ol)});function le(g){const A=j(g),P=g.plans??[];return{text:A.plans(P.map(C=>`${A.planLine(a(g,C.symbol),C.amount,A.when(C))}${C.practice?" 🧪":""}`)),buttons:[...P.map(C=>[{text:`✕ ${A.planShort(a(g,C.symbol),C.amount,C)}`,data:$.dropPlan(C.id)}]),[{text:A.b.newPlan,data:$.pick("plan")}],_(g)]}}function z(g,A,P,C,Q){return P?C?D(g,A,Number(P),C,Q):b(g,A,P,Q):B(g,A,C,Q)}function B(g,A,P,C){const Q=j(g),q=no.filter(E=>E<=(g.rules.maxPerTrade??1/0));return{text:n(g,C)+Q.pickPlanAmount(a(g,A.symbol)),buttons:[q.map(E=>({text:`${E} ${ee}`,data:$.planFor(A.symbol,C,{spend:String(E),time:P})})),[{text:Q.b.back,data:$.pick("plan")}]],asks:{purpose:"plan",token:A,...P&&{time:P}}}}function f(g,A){const P=new Date(`${sl(J(g),s())}T00:00:00Z`);return{every:A,hour:9,minute:0,...A==="week"?{weekday:P.getUTCDay()}:A==="month"?{monthday:Math.min(28,P.getUTCDate())}:{}}}function b(g,A,P,C){const Q=j(g),q=E=>{const p=f(g,E),U=Q.when(p);return[{text:We(U),data:$.planFor(A.symbol,C,{spend:P,time:p})}]};return{text:n(g,C)+Q.pickPlanEvery(a(g,A.symbol),Number(P)),buttons:[q("day"),q("week"),q("month"),[{text:Q.b.back,data:$.planFor(A.symbol,C)}]],asks:{purpose:"plan",token:A,spend:P}}}function D(g,A,P,C,Q){const q=j(g);if(!(P>0))return{text:q.noAmount,buttons:[_(g)]};const{every:E,hour:p,minute:U,weekday:h,monthday:W}=C,K=(g.plans??[]).find(O=>O.symbol===A.symbol&&O.amount===P&&O.every===E&&O.hour===p&&O.minute===U&&O.weekday===h&&O.monthday===W&&O.practice===!0===Q);if(K)return u(g,K);if((g.plans??[]).length>=fs)return{text:q.tooManyPlans(fs),buttons:[[{text:q.b.plans,data:$.plans}]]};const{maxPerTrade:V}=g.rules;if(V!==null&&P>V){const O=ko(V,!1,!0);return{text:n(g,Q)+q.noPlan+q.overTrade(V,P),buttons:[...O>=1?[[{text:q.planFor(O),data:$.planFor(A.symbol,Q,{spend:String(O),time:C})}]]:[],[{text:q.b.changeLimit,data:$.rules},..._(g)]]}}const m={id:Aa(),symbol:A.symbol,amount:P,every:E,hour:p,minute:U,weekday:h,monthday:W,...Y(g,C),...Q?{practice:Q}:{}};return x.update(g.id,O=>O.plans=[...O.plans??[],m]),u(g,m)}function u(g,A){const P=j(g),C=i(g);return{text:n(g,A.practice===!0)+P.planSet(P.planLine(a(g,A.symbol),A.amount,P.when(A)),d(g,A.nextAt),C&&lc(A.nextAt,C,c(g)),C||!M()?"":P.countInUtc),buttons:[[{text:P.b.plans,data:$.plans},{text:P.b.menu,data:$.menu}]]}}function k(g,A){const P=j(g);return{text:n(g,A.practice===!0)+P.planMissed(P.planLine(a(g,A.symbol),A.amount,P.when(A)),d(g,A.nextAt)),buttons:[[{text:P.b.plans,data:$.plans}]],quiet:!0}}function N(g,A,P){const C=j(g),Q=A.practice===!0,q={text:C.b.stopPlan,data:$.stopPlan(A.id)};if(!F(A.symbol))return{text:n(g,Q)+C.planUntraded(C.planLine(a(g,A.symbol),A.amount,C.when(A))),buttons:[[q]]};const E=M({offer:{plan:A.id},practice:Q});return{text:n(g,Q)+C.planDue(a(g,A.symbol),A.amount,C.when(A),P),buttons:[[E?{text:C.b.approveOnPhone,webApp:E,style:"success"}:{text:C.b.buyNow,data:$.planNow(A.id),style:"success"}],[{text:C.b.skip,data:$.skipPlan(A.id)},q]]}}async function w(g,A){const P=j(g),C=g.plans?.find(p=>p.id===A),Q=F(C?.symbol);if(!C||!Q||!r(g,C.practice===!0))return{reply:l(g,C?.symbol)};const q=C.order===void 0?void 0:x.order(C.order);if(q&&q.createdAt>=(C.askedAt??0)){if(q.status==="pending"&&s()<=q.expiresAt)return{order:q,reply:t(g,q)};if(vo(q.status))return{reply:{text:P.planGoing,buttons:[_(g)]}};const p={text:P.b.onceMore,data:$.buyFor(C.symbol,C.amount,C.practice===!0)};if(q.status==="filled")return{reply:{text:n(g,C.practice===!0)+P.planDone(d(g,q.createdAt)),buttons:[[p],_(g)]}}}const E=await o(g,Q,C.amount,C.practice===!0);return E.order&&x.update(g.id,p=>p.plans?.forEach(U=>U.id===C.id&&(U.order=E.order.id))),E}const v=new Map;function T(g,A=""){const P=`${g.id}:${A}`,C=v.get(P)??w(g,A).finally(()=>v.delete(P));return v.set(P,C),C}return{plans:le,planNext:z,planDue:N,planMissed:k,nextTime:Y,offerPlan:T}}const Vl=6*36e5,Ql=30*6e4;function Xl(e,{priceReached:t,plan:{planDue:o,planMissed:n,nextTime:s},betterMoment:a}){const{bookTag:r,books:i,clock:c,coin:l,hasAccount:d,laterButtons:y,moment:M,money:x,o:F,practising:_,pricesOf:j,ready:J,store:Y,tokenOf:le,toMenu:z,unpricedSince:B,words:f}=e,b=(E,p,U,h)=>({userId:E.id,about:p,reply:U,told:()=>void Y.update(E.id,h)}),D=E=>(E.plans??[]).filter(p=>rs(p)<=c());async function u(){const E=Y.users().filter(h=>!h.blocked&&(J(h)||h.alerts?.length)),p=[...new Set(k(E,h=>[...i(h).flatMap(W=>x(h,W).positions),...h.alerts??[],...D(h)].map(W=>W.symbol)))],U=await j(p);return A(p),k(E.filter(h=>Y.user(h.id)===h),h=>N(h,U))}function k(E,p){return E.flatMap(U=>{try{return p(U)}catch(h){return F.onTrouble?.("The alerts and schedules of one person could not be checked",h),[]}})}function N(E,p){const U=[],h=c(),W=(m,O,I)=>U.push(b(E,m,O,I)),K=(m,O,I,R)=>Z=>{const oe=(m?Z.practice:Z)?.positions.find(ne=>ne.symbol===O);oe&&(oe[I==="stop"?"alerted":"cheered"]=R)};for(const m of i(E)){const{positions:O}=x(E,m);for(const{symbol:I,line:R}of ec(E.rules,O,Z=>p[Z]))Y.update(E.id,K(m,I,R,!1));for(const I of Ji(E.rules,O,R=>p[R]))W(`line ${m?"practice":"real"} ${I.symbol}`,q(E,I,m),K(m,I.symbol,I.line,!0))}for(const{alert:m,price:O}of rl(E.alerts??[],I=>p[I]))m.hitAt===void 0&&Y.update(E.id,I=>I.alerts?.forEach(R=>R.id===m.id&&(R.hitAt=h))),W(`alert ${m.id}`,{...t(E,m,O),happened:m.hitAt??h},I=>I.alerts=I.alerts?.filter(R=>R.id!==m.id));for(const m of D(E)){const O=`plan ${m.id}`,I=R=>Z=>{const oe=Z.plans?.find(ne=>ne.id===m.id);oe&&Object.assign(oe,s(Z,oe),R&&{askedAt:h})};(m.practice?_(E):d(E))?h-rs(m)>Vl?W(O,n(E,m),I(!1)):W(O,o(E,m,p[m.symbol]),I(!0)):Y.update(E.id,I(!1))}const V=T(P(E),Ql);return g(V,v.get(E.id))&&W("blind",C(E,V),()=>void v.set(E.id,V)),U}let w=[];const v=new Map;Y.whenLeaving(E=>v.delete(E));const T=(E,p)=>E.flatMap(U=>{const h=B(U,p);return h===void 0?[]:[{symbol:U,since:h}]}),g=(E,p=[])=>E.some(U=>!p.some(h=>h.symbol===U.symbol&&h.since===U.since));function A(E){if(F.prices.troubledSince!==void 0)return;const p=T(E,za);g(p,w)&&F.onTrouble?.(`No price for ${p.map(U=>U.symbol).join(", ")} for ten minutes`,"Alerts and stop lines for that wait."),w=p}function P(E){const p=E.rules.stopLossPct!==null||E.rules.takeProfitPct!==null,U=i(E).flatMap(h=>x(E,h).positions.filter(W=>W.cost>0));return[...new Set([...E.alerts??[],...p?U:[]].map(h=>h.symbol))]}function C(E,p){const U=f(E),h=Math.max(...p.map(W=>W.since));return{text:U.blind(p.map(W=>l(E,W.symbol)),M(E,h)),buttons:[[{text:U.b.alerts,data:$.alerts}],z(E)]}}function Q(){const E=Y.users().filter(p=>!p.blocked&&p.waitForCrowd&&d(p));return k(E,p=>{const U=a(p);return U?[b(p,"crowd",U.reply,U.told)]:[]})}function q(E,p,U){const h=f(E),W=l(E,p.symbol),K=p.line==="stop"?E.rules.stopLossPct:E.rules.takeProfitPct,V=r(E,U)+(p.line==="stop"?h.stop:h.profit)(W,p.changePct,p.cost,p.value,K);return le(p.symbol)?{text:V,buttons:[y(E,p.symbol,{side:"sell"},U),[{text:h.b.keep,data:$.keep(p.symbol)}]]}:{text:V+h.untraded,buttons:[z(E)]}}return{tick:u,moments:Q}}const Wo=10*6e4,bs=864e5,Zl=10,ys=e=>e.toLowerCase().replace(/[^\p{L}\p{N}%]+/gu," ").trim();function Jl(e){const{words:t,known:o}=ut(e);return e.length<=300&&!/\S{31}/.test(e)&&o<t*.8}class ed{desk;choose;menus;orders;pretend;look;alerts;plans;rounds;phone;chain;asked;pieces;unread;helper;constructor(t){this.desk=Ol(t),this.helper={one:new ms(15,bs,this.desk.clock),all:new ms(500,bs,this.desk.clock)},this.asked=new jo(Wo,this.desk.clock),this.pieces=new jo(Wo,this.desk.clock),this.unread=new jo(Wo,this.desk.clock),t.store.whenLeaving(s=>[this.asked,this.pieces,this.unread].forEach(a=>a.drop(s))),this.choose=Pl(this.desk),this.menus=ql(this.desk,this.choose),this.look=Rl(this.desk);const o=El(this.desk,this.look);this.orders=_l(this.desk,this.look,o),this.pretend=Yl(this.desk),this.alerts=ll(this.desk),this.plans=Gl(this.desk,this.orders),this.rounds=Xl(this.desk,{priceReached:this.alerts.priceReached,plan:this.plans,betterMoment:this.look.betterMoment});const n=kl(this.desk);this.phone=Kl(this.desk,this.orders,o,n),this.chain=Sl(this.desk,o,n)}hasAccount=t=>this.desk.hasAccount(t);practising=t=>this.desk.practising(t);practisingFor=t=>this.desk.clock()-(t.practisingSince??0);see(t,o,n=""){const s=this.desk.store.meet(t);(!s.lang||s.blocked)&&this.desk.store.update(t,a=>{a.lang??=Ti(o),a.blocked=void 0}),this.setZone(t,n)}setZone(t,o){const n=this.desk.store.user(t);o.length>60||n.tz===o||!nl(o)||this.desk.store.update(t,s=>{s.tz=o;const a=this.desk.clock();for(const r of s.plans??[])r.nextAt>a&&(r.nextAt=Wa(r,o,a))})}setLang(t,o){this.menus.setLang(t,o)}async onStart(t,o=""){const n=this.desk.store.meet(t);return this.asking(n,[o==="practice"&&!this.desk.practising(n)?this.menus.startPractice(n):this.home(n)])}async onText(t,o,n=0){const s=this.desk.store.meet(t),a=pc(o);if(a)return this.asking(s,[this.menus.secretSeen(s,a)]);const r=this.read(o,this.open(s).question),i=this.inPieces(s.id,o,r,n);if(i)return this.asking(s,[this.menus.secretSeen(s,"words",i)]);const c=await this.typedButton(s,o,r);return c?this.asking(s,[c]):this.asking(s,await this.askHelper(s,o,r)??await this.answer(s,o,r))}read=(t,o)=>Zc(this.desk.chain,t,o,n=>this.desk.o.prices.coinAt?.(n));inPieces(t,o,n,s){const{words:a,known:r}=ut(o);if(r<a&&this.pieces.drop(t),r<a||a===0)return;const i=n.kind==="unknown",c=this.pieces.of(t)??{words:0,messages:[]},l=c.words+(i?a:0),d=i&&l>=Zl;return this.pieces.note(t,{words:l,messages:d?[]:[...c.messages,s]}),d?c.messages:void 0}home=t=>this.desk.ready(t)?this.menus.menu(t):this.menus.welcome(t);asking(t,o){const{asks:n,yes:s,no:a,rule:r,buttons:i=[]}=o.at(-1)??{};return this.asked.note(t.id,{question:n,yes:s,no:a,rule:r,buttons:i.flat(),practice:this.desk.practising(t)}),o}open(t){const o=this.asked.of(t.id);return o?.practice===this.desk.practising(t)?o:{buttons:[]}}async typedButton(t,o,n){const{buttons:s,rule:a}=this.open(t),r=a&&Xi(a,o);if(a&&r!==void 0)return ka(a,r)?this.press(t,$.setRule(a,r)):this.menus.ruleChoices(t,a);const i=ys(o),[c,l]=i?s.filter(d=>ys(d.text)===i):[];if(!(!c||l||c.data&&ds(c.data)?.kind==="cancel"))return c.style==="success"?this.orders.typedYes(t):c.style==="danger"?this.menus.askForget(t,!0):c.data?this.press(t,c.data):ln(n)?{text:this.desk.words(t).pressIt,buttons:[[c]]}:void 0}async askHelper(t,o,n){const{understand:s}=this.desk.o;if(!ln(n)||!s||t.askClaude===!1||!this.desk.ready(t)||!Jl(o))return;if(!t.askClaude)return this.unread.note(t.id,o),(await this.answer(t,o,n)).slice(0,1).map(i=>this.menus.offerClaude(t,i));if(!this.helper.one.take(t.id)||!this.helper.all.take("all"))return;const a=await s(o).catch(()=>null);if(a?.kind==="buy"||a?.kind==="sell")return[this.choose.confirm(t,a,[],!0)];const r=this.desk.words(t);return(await this.answer(t,o,a??n)).map(i=>({...i,text:i.text+(a?r.readByClaude:r.claudeToo)}))}async setClaude(t,o){const n=o==="now"?this.unread.of(t.id):void 0;if(this.unread.drop(t.id),this.desk.store.update(t.id,r=>r.askClaude=o!=="off"),!n)return this.menus.claudeSet(t,o);const s=this.read(n),[a]=await this.askHelper(t,n,s)??await this.answer(t,n,s);return a??this.home(t)}async answer(t,o,n){const s=this.desk.words(t);switch(n.kind){case"menu":return[this.home(t)];case"thanks":return[{text:s.thanks}];case"help":return[this.menus.help(t)];case"questions":return[this.menus.questions(t)];case"about":{const{question:a,yes:r,no:i,rule:c}=this.open(t);return[{...this.menus.answer(t,n.topic),asks:a,yes:r,no:i,rule:c}]}case"yes":{const{question:a,yes:r,buttons:i}=this.open(t);return i.some(c=>c.style==="danger")?[this.menus.askForget(t,!0)]:[r?await this.press(t,r):a?await this.next(t,a):this.orders.typedYes(t)]}case"no":{const{question:a,no:r=a&&$.drop}=this.open(t);return r?[await this.press(t,r)]:this.orders.cancelOpen(t)}case"tokens":return[this.choose.list(t)];case"practice":return[this.menus.startPractice(t)];case"forget":return[this.menus.askForget(t)];case"language":return[this.menus.changeLang(t,/한국|한글|korean/i.test(o)?"ko":/english|영어/i.test(o)?"en":void 0)];case"unknown":{const{words:a,known:r}=ut(o);if(n.reason==="unclear"&&a>=3&&r===a)return[this.menus.maybeWords(t)];break}case"alert":return[await this.alerts.setAlert(t,n)];case"alerts":return[this.alerts.alerts(t)]}if(!this.desk.ready(t))return[this.menus.welcome(t,s.noAccount)];switch(n.kind){case"buy":case"sell":case"plan":return[await this.next(t,{...n,purpose:n.kind})];case"pick":return[await this.next(t,n)];case"unsure":return[this.choose.confirm(t,n.guess,n.odd)];case"coin":return[await this.choose.about(t,n.token)];case"when":{const a=await this.alerts.whenThere(t,n);return["guess"in a?this.choose.confirm(t,a.guess,n.odd??[]):a]}case"cancel":return this.orders.cancelOpen(t,n.token?.symbol);case"leave":return[this.desk.practising(t)&&this.desk.mode==="live"?this.menus.leavePractice(t):this.menus.menu(t)];case"balance":return[await this.menus.balance(t)];case"eye":return[this.look.eye(t)];case"deposit":return[this.menus.deposit(t)];case"withdraw":return[this.menus.withdraw(t)];case"rules":return[this.menus.settings(t)];case"plans":return[this.plans.plans(t)];case"unknown":return[this.menus.unknown(t,n.reason,n.word)]}}async next(t,o,n=this.desk.practising(t)){const{purpose:s,token:a,spend:r,fraction:i}=o;switch(s){case"buy":return a?r?(await this.orders.makeBuy(t,a,Number(r),n,o.bare)).reply:this.choose.pickAmount(t,a,o.many):this.choose.pickCoin(t,{...o,purpose:s});case"sell":{const[c,l]=this.desk.money(t,n).positions,d=a??(i&&c&&!l?this.desk.tokenOf(c.symbol):void 0);return d?i?(await this.orders.makeSell(t,d,i,n)).reply:this.choose.pickShare(t,d,o):this.choose.pickHolding(t,i)}case"alert":return a&&o.pct?this.alerts.pickWay(t,a,o.pct):a?this.alerts.pickAlertLine(t,a):this.choose.pickCoin(t,{...o,purpose:s});case"plan":return a?this.plans.planNext(t,a,r,o.time,n):this.choose.pickCoin(t,{...o,purpose:s})}}async onButton(t,o){const n=this.desk.store.meet(t),s=await this.press(n,o);return this.asking(n,[{...s,...!Fa(o)&&{edit:!0}}])}async press(t,o){const n=ds(o),s=n&&"symbol"in n?this.desk.tokenOf(n.symbol):void 0,a=n&&await this.forAnyone(t,n,s);return a||(this.desk.ready(t)?(n&&await this.forMember(t,n,s))??this.desk.leadsNowhere(t,n&&"symbol"in n?n.symbol:void 0):this.menus.welcome(t,this.desk.words(t).noAccount))}async forAnyone(t,o,n){switch(o.kind){case"menu":return this.desk.ready(t)?this.menus.menu(t):this.menus.welcome(t);case"language":return this.menus.changeLang(t,o.lang);case"practice":return o.what==="off"?this.menus.leavePractice(t):o.what==="top"?this.menus.addPretendMoney(t):this.menus.startPractice(t);case"help":return this.menus.help(t);case"questions":return o.topic?this.menus.answer(t,o.topic):this.menus.questions(t);case"tokens":return this.choose.list(t);case"forget":return o.sure?this.menus.forget(t):this.menus.askForget(t);case"claude":return this.desk.o.understand&&this.setClaude(t,o.wish);case"wasMe":return this.menus.wasMe(t);case"notMe":return this.menus.notMe(t);case"alerts":return this.alerts.alerts(t);case"alertFor":return n&&this.next(t,{purpose:"alert",token:n});case"alertBy":return n&&this.alerts.setAlert(t,{token:n,pct:Math.abs(o.pct),when:o.pct>0?"above":"below"});case"alertAt":return n&&this.alerts.setAlert(t,{token:n,price:o.price},{sure:!0,then:o.then});case"dropAlert":return this.alerts.drop(t,o.id),this.alerts.alerts(t);case"pick":return o.purpose==="alert"?this.choose.pickCoin(t,o):void 0;default:return}}async forMember(t,o,n){const s=this.desk.words(t),{hasAccount:a,hasBook:r,toMenu:i}=this.desk;switch(o.kind){case"more":return this.menus.more(t);case"balance":return this.menus.balance(t);case"eye":return this.look.eye(t);case"search":return this.look.searched(t);case"deposit":return this.menus.deposit(t);case"withdraw":return this.menus.withdraw(t);case"wait":return a(t)?this.waitForCrowd(t.id,o.order):void 0;case"waitOn":return a(t)?this.look.waitForCrowd(t,t.putOff):void 0;case"stopWaiting":return this.look.stopWaiting(t);case"weeksLater":{if(!t.practice)return;const c=d=>this.menus.letWeeksPass(t,d);if(o.order)return this.orders.weeksLater(t,o.order,c);const l=this.look.weeksToGo(t);return l&&c(l),this.look.eye(t)}case"pick":return this.choose.pickCoin(t,o);case"buy":case"sell":return o.symbol&&!n?void 0:this.next(t,{purpose:o.kind,token:n});case"buyFor":return n&&r(t,o.practice)?this.next(t,{purpose:"buy",token:n,spend:o.spend},o.practice):void 0;case"sellShare":return n&&r(t,o.practice)&&o.share>=100*xo&&o.share<=100?this.next(t,{purpose:"sell",token:n,fraction:o.share/100},o.practice):void 0;case"drop":return{text:s.cancelled,buttons:[i(t)]};case"keep":return n&&{text:s.kept(this.desk.coin(t,n.symbol)),buttons:[i(t)]};case"plans":return this.plans.plans(t);case"planFor":return n&&r(t,o.practice)?this.next(t,{purpose:"plan",token:n,spend:o.spend,time:o.time},o.practice):void 0;case"planNow":return(await this.plans.offerPlan(t,o.id)).reply;case"skipPlan":return{text:s.planSkipped,buttons:[i(t)]};case"dropPlan":return this.alerts.drop(t,o.id),this.plans.plans(t);case"stopPlan":return this.alerts.drop(t,o.id),{text:s.planStopped,buttons:[i(t)]};case"rules":return this.menus.settings(t);case"rule":return this.menus.ruleChoices(t,o.rule);case"setRule":return this.menus.setRule(t,o.rule,o.to)?this.menus.settings(t,s.ruleSet):void 0;case"cover":return this.menus.setCover(t,o.on),this.menus.settings(t,s.ruleSet);case"approve":return(await this.orders.approvePractice(t.id,o.order)).reply;case"cancel":return this.orders.cancel(t,o.order);case"sellLess":return(await this.orders.sellLess(t,o.order)).reply;default:return}}practice(t,o){const n=this.desk.store.user(t);o==="off"?this.menus.leavePractice(n):o==="top"?this.menus.addPretendMoney(n):o==="on"?this.menus.startPractice(n):this.menus.letWeeksPass(n,o.weeks)}async offer(t,o){const n=this.desk.store.user(t);return this.desk.hasBook(n,o.practice===!0)?o.plan?this.plans.offerPlan(n,o.plan):o.less?this.orders.sellLess(n,o.less):this.orders.offerTrade(n,o):{reply:{text:this.desk.words(n).noAccount}}}waitForCrowd(t,o){const n=this.desk.store.user(t),s=o?this.desk.store.order(o):void 0,a=s&&!s.practice&&this.orders.cancel(n,s.id)&&s.status==="cancelled"?{...Ja(n,s),symbol:s.symbol}:void 0;return this.look.waitForCrowd(n,a)}stopWatching=t=>this.menus.stopWatching(this.desk.store.user(t));dropPlanned=(t,o)=>this.alerts.drop(this.desk.store.user(t),o);setRule=(t,o,n)=>this.menus.setRule(this.desk.store.user(t),o,n);setCover=(t,o)=>this.menus.setCover(this.desk.store.user(t),o);openOrder=(t,o)=>this.orders.openOrder(t,o);approvePractice=(t,o)=>this.orders.approvePractice(t,o);overLimit(t,o,n){const s=this.desk.store.user(t);return n?s.practice&&this.orders.overLimit(s,o,!0):this.orders.overLimit(s,o,!1)}practiceTrade=(t,o,n,s)=>this.pretend.practiceTrade(t,o,n,s);practiceSend=(t,o,n,s)=>this.pretend.practiceSend(t,o,n,s);onAccount=(t,o,n)=>this.phone.onAccount(t,o,n);codeFor=(t,o)=>this.phone.codeFor(t,o);isWatched=(t,o)=>this.phone.isWatched(t,o);takeOrder=(t,o,n)=>this.phone.takeOrder(t,o,n);giveBack=(t,o,n)=>this.phone.giveBack(t,o,n);onOrder=(t,o,n)=>this.phone.onOrder(t,o,n);onStep=(t,o)=>this.phone.onStep(t,o);search=t=>this.look.search(this.desk.store.user(t));coins=()=>hi(this.desk.chain);marks=()=>this.desk.o.crowd?.marks??[];onBalances=(t,o,n)=>this.chain.onBalances(t,o,n);onDepositWaiting=(t,o)=>this.chain.onDepositWaiting(t,o);lacks=(t,o)=>this.chain.lacks(t,o);tick=()=>this.rounds.tick();moments=()=>this.rounds.moments();totals(){const t=this.desk.store.users();return{accounts:t.filter(this.desk.hasAccount).length,trades:this.desk.store.counted("trades"),practising:t.filter(o=>o.practice).length,practiceTrades:this.desk.store.counted("practiceTrades")}}}const td="https://api.dexscreener.com",Fo=5*6e4,od=e=>typeof e=="string"&&/^0x[\da-f]{40,64}$/i.test(e)?`https://dexscreener.com/bsc/${e.toLowerCase()}`:void 0,ws=e=>Number.isFinite(e)?e:void 0,gs=1.5,Ro=(e,t)=>e>t*gs||t>e*gs,nd=6*36e5;class sd{constructor(t,o=(a,r)=>fetch(a,r),n=2e4,s=Date.now){this.chain=t,this.fetchFn=o,this.maxAgeMs=n,this.now=s}cache=new Map;doubted=new Map;readAt=-1/0;troubledSince;gaps=new Map;pools=new Map;reading;async prices(t){return Object.fromEntries(Object.entries(await this.market(t)).map(([o,n])=>[o,n.price]))}noneSince(t){return this.gaps.get(t)}coinAt(t){const o=t.toLowerCase();return[...this.pools].find(([,n])=>n.has(o))?.[0]}chartOf(t){return this.cache.get(t)?.chart}age(t){return Math.abs(this.now()-t)}async market(t){t.length&&this.age(this.readAt)>this.maxAgeMs&&await(this.reading??=this.readAll().finally(()=>this.reading=void 0));const o={};for(const n of t){const s=this.cache.get(n);s&&this.age(s.at)<=Fo&&(o[n]={price:s.price,day:s.day,hour:s.hour,chart:s.chart})}return o}async readAll(){const t=Array.from({length:Math.ceil(this.chain.tokens.length/30)},(s,a)=>this.chain.tokens.slice(a*30,a*30+30)),o=await Promise.all(t.map(s=>this.read(s).catch(()=>{}))),n=this.now();o.every(s=>s!==void 0)&&o.some(Boolean)?(this.readAt=n,this.troubledSince=void 0):this.troubledSince??=n;for(const{symbol:s}of this.chain.tokens){const a=this.cache.get(s)?.at;a!==void 0&&this.age(a)<=Fo?this.gaps.delete(s):this.gaps.has(s)||this.gaps.set(s,a??n)}}async read(t){const o=await Sn(8e3,async c=>{const l=await this.fetchFn(`${td}/tokens/v1/bsc/${t.map(d=>d.address).join(",")}`,{signal:c});return l.ok?await l.json():void 0});if(!Array.isArray(o))return;const n=new Map,s=new Map(t.map(c=>[c.address.toLowerCase(),c.symbol])),a=new Map;for(const c of o){const l=String(c?.baseToken?.address).toLowerCase(),d=Number(c?.priceUsd),y=Number(c?.liquidity?.usd)||0;d>0&&d<1/0&&y>=(n.get(l)?.liquidity??0)&&n.set(l,{price:d,liquidity:y,day:ws(c?.priceChange?.h24),hour:ws(c?.priceChange?.h1),chart:od(c?.pairAddress)});const M=s.get(l);M&&typeof c?.pairAddress=="string"&&a.set(M,(a.get(M)??new Set).add(c.pairAddress.toLowerCase()))}for(const[c,l]of a)this.pools.set(c,l);const r=[...n].flatMap(([c,l])=>s.has(c)?[{symbol:s.get(c),m:l}]:[]),i=r.filter(({symbol:c,m:l})=>{const d=this.cache.get(c);return d&&this.age(d.at)<nd&&Ro(l.price,d.price)});if(!(i.length>3&&i.length>r.length/2)){for(const{symbol:c,m:l}of r)this.believes(c,l.price)&&this.cache.set(c,{price:l.price,day:l.day,hour:l.hour,chart:l.chart,at:this.now()});return r.length}}believes(t,o){const n=this.cache.get(t),s=this.doubted.get(t);return n!==void 0&&this.age(n.at)<=Fo&&Ro(o,n.price)&&(s===void 0||Ro(o,s))?(this.doubted.set(t,o),!1):(this.doubted.delete(t),!0)}}const ad={USDT:1,USDC:1,USD1:1,USDe:1,WBNB:880,ETH:3900,XAN:.031,XAUM:4180,LINK:21.4,UNI:9.8,AAVE:265,WLFI:.19,PEPE:94e-7,FLOKI:71e-6,BABYDOGE:12e-10,CHEEMS:11e-7,$BANANA:.0062,MUBARAK:.027,TUT:.019,BROCCOLI:.024,哈基米:.0432,龙虾:.0118,币安人生:.152,QQQB:612,SPCXB:418,SPYB:688,CRCLB:121,MUB:141,TSLAB:402,NVDAB:188,SNDKB:96,MSTRB:334,GMEB:27.6,AAPLB:266,BNCB:14.2};class rd{table={...ad};set(t,o){this.table[t]=o}async prices(t){const o={};for(const n of t)this.table[n]!==void 0&&(o[n]=this.table[n]);return o}}const id={success:"go",primary:"next",danger:"alarm",plain:""},cd=/(<blockquote(?: expandable)?>[\s\S]*?<\/blockquote>)/,ld=/(<\/?(?:b|i|tg-spoiler)>|<\/?tg-time[^>]*>|<code>[\s\S]*?<\/code>)/,mn=e=>e.replace(/^<[^>]*>|<\/[^>]*>$/g,""),Ho=(e,t)=>e.replace(/&(?!(?:amp|lt|gt|#\d+);)/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/(█+) \([^)]*\)/g,(o,n)=>yo(t.hidden,n.length));function Bt(e,t,o){const n=s=>{if(s==="<tg-spoiler>")return`<button type="button" class="veil" aria-label="${X(t.covered)}"><span>`;if(s==="</tg-spoiler>")return"</span></button>";if(/^<\/?tg-time/.test(s))return"";if(/^<\/?[bi]>$/.test(s))return s;if(!s.startsWith("<code>"))return Ho(s,t);const a=mn(s);return o?`<button type="button" class="say" data-say="${X(Ls(a))}">${Ho(a,t)}</button>`:`<code>${Ho(a,t)}</code>`};return e.split(ld).map(n).join("")}function dd(e,t){const o=e.split(`
`).map(d=>{const[y="",...M]=d.split(/ {2,}|: /);return[Bt(y,t,!1),Bt(M.map(We).join(" "),t,!1)]}),n=d=>d.map(([y,M])=>$t(y,M)).join(""),[s,a]=o.slice(-2);if(!s||a?.[0]!==t.ordinary)return`<div class="paper s draw">${n(o)}</div>`;const[[r,i],[c,l]]=[s,a];return`<div class="twice draw" data-at="0"><div class="paper s"><div class="same">${n(o.slice(0,-2))}</div><div class="apart"><span><span>${r}</span><span></span></span>${i}</div></div><div class="paper s naked"><div class="apart"><span><span></span><span>${c}</span></span><span class="open">${l}</span></div></div></div>`}function ud(e,t){const[o="",...n]=e.split(`
`);return`<details class="fold"><summary><span class="t">${Bt(o,t,!1)}</span></summary><span class="t">${Bt(n.join(`
`),t,!1)}</span></details>`}const er=(e,t,o=!1)=>Ae(e.split(cd).map(n=>{if(n.startsWith("<blockquote>"))return dd(mn(n),t);if(n.startsWith("<blockquote"))return ud(mn(n),t);const s=n.replace(/^\n+|\n+$/g,"");return s.trim()?`<span class="t">${Bt(s,t,o)}</span>`:""}).join(""));function tr(e){const t=e.contains(document.activeElement);e.querySelectorAll(".veil").forEach((o,n)=>{const s=document.createElement("span");s.className="seen",s.append(...o.firstElementChild.childNodes),o.replaceWith(s),!(n||!t)&&(s.tabIndex=-1,s.focus({preventScroll:!0}))})}const hd={title:"AnomaEASY: everyone sees the trade, not who made it",about:"A Telegram bot that trades on BNB Chain inside AnomaPay, a private payment system. The public record shows what was traded, how much and when, never who did it. Try the real bot on this page with pretend money.",otherLang:"한국어",menu:"Menu",nav:{seen:"What others see",how:"First steps",hidden:"How well hidden",who:"Who sees what",limits:"What it cannot hide",questions:"Questions"},source:"Source code",wallet:{have:"Your account is in this browser.",open:"Open it"},paper:{here:"This trade",ordinary:"An ordinary bot",asOrdinary:"With an ordinary bot",cap:"BNB Chain public record",anyone:"Anyone can read it",time:"Time",paid:"Paid",got:"Got",trader:"Trader",hidden:"hidden",covered:"Covered. Press to see it."},eyes:{view:"View",mine:"You see",others:"Others see"},key:{mine:"Only you can spend it",naked:"What other bots show",glass:"How well hidden? It tells you"},film:{name:"The film about AnomaEASY",close:"Close",subtitles:{en:"English",ko:"Korean"}},hero:{one:"Everyone sees the trade.",two:["Not ","who"," made it."],what:e=>`A Telegram bot for ${e} memecoins, stock tokens and coins on BNB Chain.`,all:"See them all",sub:'<a href="https://anomapay.app/" rel="noopener" target="_blank">AnomaPay</a> takes your wallet address off the trade. The bot tells you, before you approve, if a stranger could still find you.',telegram:"Open in Telegram",app:"Open the app",film:"Film",length:"2:19",bar:{telegram:'Open<span class="more"> in Telegram</span>',app:'Open<span class="more"> the app</span>',back:"Try it"},soon:"The bot is not live on Telegram yet.<br>The chat on this page runs its real code.",out:"The same trade. <span>Only your address is missing.</span>",outYours:"You just traded. With real money, the public record would say this",found:"See what a stranger finds",example:"Example",now:"Just now",own:"Not on the public record",shut:"Others do not see this. Press to come back.",real:"This is the bot’s real code, running inside this page."},chat:{label:"Try the bot",prices:{none:"pretend money",live:"live prices, pretend money",made:"example prices, pretend money"},madeUp:"The price source does not answer right now, so this page uses example prices.",again:"Start over",placeholder:"Type to the bot",send:"Send",typing:"The bot is typing",failed:"Something went wrong here. Please try that again.",first:["buy $10 PEPE","can you take my money?","buy $25 Tesla","alert BNB +5%"],guide:{order:"Try it: press “buy $10 PEPE”",weeks:e=>`Too soon: press “${e}”`,approve:"Now press “Approve”",need:"Something has to be bought before it can fall: press “Approve”",sell:"Press “Sell all” and read what the bot finds",read:"Read the line with the eye before you approve",others:"Done. Press “Others see” at the top",fall:"Now make the price fall: the bot speaks first",look:"See what a stranger finds about this"},traded:["what others see","balance"],fallen:["what others see","buy $5 BNB every day at 9","limits"],fall:(e,t)=>`Make ${e} fall ${t}%`,fell:(e,t)=>`You made ${e} fall ${t}%, on this page only`},look:{head:"Now look yourself up",sub:"Anyone can look up any address on BNB Chain: no login, no permission, and you never find out who did. Try it with yours.",label:"Your wallet address",placeholder:"Your wallet address, 0x…",go:"Look it up",told:"When you press, a public server (Alchemy’s, or another if it does not answer) gets this address and your IP address. Any other site does the same. This page keeps nothing.",odd:{words:"These look like the secret words of a wallet. Never paste them into a website. Nothing was sent, and the field is empty again.",key:"This is as long as a private key, or as the number of a transaction. Never paste a key into a website. Nothing was sent, and the field is empty again. An address is shorter: 0x and 40 characters.",nothing:"Paste an address first: 0x and 40 characters.",length:e=>`An address has 40 characters after 0x. This one has ${e}.`,name:"This page does not know names. Paste the address itself: 0x and 40 characters.",anomapay:"This is an AnomaPay address. It is nowhere in the public record, so there is nothing to look up.",else:"This is not an address on BNB Chain. One of those is 0x and 40 characters."},example:{title:"An example",text:e=>`This is made up. ${e} and your own trade will show up here.`,link:"Buy $10 of PEPE in the chat"},own:{title:"Your practice trades",text:"You just made them in the chat above. With real money, this is what others would find."},found:{facts:(e,t,o)=>[e&&`In use since ${e}.`,t?`It has sent ${t===1?"one transaction":`${t.toLocaleString("en-US")} transactions`}.`:!o&&"Nothing was ever sent from there."].filter(Boolean).join(" "),reading:"What it did before is being read…",present:"The past cannot be read right now, so this is only what is there today.",program:"This is the address of a program, a smart contract. So this is only what is there now.",source:e=>`This was read from BNB Chain just now. ${e}`,link:"See all of it on BscScan"},never:{title:"Nothing there yet",text:e=>`${e} has never sent anything on BNB Chain, and holds none of AnomaPay’s coins. Below is the example again.`},silent:{title:"No answer right now",text:e=>`No public server answers at the moment. The address can be seen by everyone all the same: ${e}. Below is the example again.`,link:"look on BscScan"},pot:{link:"No address at hand? Look up AnomaPay’s own.",title:"AnomaPay’s own address",text:(e,t)=>`The money of everybody who uses AnomaPay on BNB Chain is held at ${e}. This was read just now. ${t}`,flow:{name:"Money in and out",text:"Every payment, one by one"},whose:["Who owns how much now","Who made which trade"],openNote:"Anyone can look there, just as you did now.",note:"If you put money in, it is there too, among all the rest. The public record does not say who owns which part of it."},anyone:"What anyone finds there",nowhere:"What is not written there",ordinary:"With an ordinary trading bot",here:"With AnomaEASY",in:"Money in",trades:"Trades",did:"Trades and payments",holds:"Holds now",result:"Profit or loss",worth:"Worth",into:(e="")=>e?`${e} into AnomaPay`:"Into AnomaPay",gone:e=>`${e} sent`,atLeast:e=>`At least ${e}`,more:e=>`And ${e} more`,andMore:e=>` and ${e} more`,looking:"Looking…",none:"None found",noneOf:e=>`None in the last ${e} transactions`,glance:"None where we looked",ordinaryNote:"Whoever finds this address sees all of it, forever, and can copy each trade as it happens.",hereNote:"They see that money went into AnomaPay. The trades after that do not carry this address.",sameNote:"Had this been done inside AnomaPay, they would see that money went in. The trades after that would not carry this address.",copy:'Copying is automatic by now. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode’s public guide</a> builds a BNB Chain bot that repeats the purchases of any wallet you point it at.'},hide:{head:"How well hidden?<br>The bot tells you.",sub:"Trade a minute after putting money in, and a stranger can guess that it was you. So you wait once after each deposit, until enough other users have put in or spent as much. The smaller the trade, the sooner that is.",put:"You put in 100 USDT and trade",later:"later",amounts:["1 USDT","10 USDT","All of it"],waits:["1 minute","1 hour","1 day","3 days","1 week","2 weeks","4 weeks"],wait:"How long you wait",amount:"How much you trade",ask:"Could a stranger tell that it was you?",meter:"How well hidden",dots:(e,t)=>e?e===1?"The lime one is you. The other one is another user who has put in or spent as much in that time.":`The lime one is you. The others are the ${e} times that other users have put in or spent as much in that time: ${t==="All of it"?"100 USDT":t} or more.`:"In that time no other user has put in or spent as much.",find:"Which one is you?",counted:(e,t,o)=>`Read from BNB Chain just now: AnomaPay holds ${e} USDT. In the last 4 weeks others put in or spent at least 10 USDT ${t}×, and at least 1 USDT ${o}×.`,older:(e,t,o)=>`Read from BNB Chain on December 26, 2026: AnomaPay held ${e} USDT. In 4 weeks others put in or spent at least 10 USDT ${t}×, and at least 1 USDT ${o}×.`,rule:"This is the rule the bot uses, too. All money in AnomaPay lies at one address, so everyone can see how much goes in and out. It is a rule of thumb and can be wrong: it may be the same person twice."},steps:{head:"From Start to your first trade",sub:"Five taps to a first trade with pretend money, Telegram’s own question included. With real money you also write down 24 words and put in USDT.",list:[["Open an account","One tap opens it. Nobody asks for a name or an email. The key that moves money is made on your phone and stays there. Four digits from the chat connect it with the bot."],["Put in a little USDT","Send it to your own deposit address, the first time with a little BNB. One tap moves it into your hidden account. The longer it rests there, the better you are hidden."],["Order in the chat, approve in the app","Type “buy $10 PEPE”. The app shows what it costs and what others will see. Money moves only when you press “Approve”."],["Check what others see","About a minute later the trade is done. One switch shows your account the way others see it."]],care:"This is new and nobody has audited it. Start with very little.",alt:["The first screen of the app, with the button that opens an account","The deposit address as a QR code and as text, with the button that copies it","The approval screen: what others will see, the fee, and the button that moves the money","The account as others see it, covered with black glass. Behind it, in red, looks out what an ordinary bot would show: the address"]},who:{head:"The bot can look.<br>Only your phone can pay.",sub:"The bot’s server keeps view-only keys, so it can see your balance and warn you in time. The key that moves money is created on your phone and never leaves it.",cols:["What you have","What you trade","Who you are","Can spend it"],sees:"What each one sees",rows:[["You","Everything.","All of it","All of it","Only you know","Yes, by approving"],["The bot’s server","What you have and trade, and your Telegram account.","Sees it, to warn you in time","Sees it","Your Telegram account","No"],["Telegram","What the chat says, and your account.","Only what the chat says","Only what the chat says","Your Telegram account","Not from its servers"],["AnomaPay’s servers","Each trade with its amounts, your deposit address and your IP address. So they can add up what you have. No name.","Can add it up from your trades","See it, to hide who did it","No name, but your deposit address and IP address","No"],["Public servers the app asks","Your IP address, and one of them your deposit address, too. Another one learns of a trade of yours only when you look it up.","Only what waits at your deposit address","The trade, not whose it is","Your IP address, and one of them your deposit address","No"],["Everyone else","The trades, not whose they are.","#","The trade, not whose it is","#","No"]],broken:{head:"If somebody breaks in",list:[["The bot’s server","They could read your balance, but not pay. They could also write to you as the bot, or show you a tampered app when you open it from the chat, and that one could take your money. The app on this page does not come from this server."],["Telegram","They could read your orders and the bot’s answers, as Telegram itself can. Where its app opens ours, your key is kept there as well, so you trust it the way you trust the phone. The app works without Telegram, too. Only the messages are gone then."]]},keepsHead:"What the bot’s server writes down",keeps:"Your Telegram ID, your language and your time zone. If you let it watch your account, also the addresses and view-only keys, your trades, limits, alerts and scheduled buys. It writes down no names and no messages, and gathers no statistics about you. Send <code>/forget</code> to the bot, and it deletes all of this at once.",prove:"Do not take our word for it",proveSub:'On every change to the code, a test opens an account the way a phone does, takes everything the bot’s server has and tries to pay with it. It cannot. What an intruder could still do is described <a href="#broken">below</a>.',proof:{test:"The test",runs:"Every run of it"},cases:{head:"What happens to bots that can pay",list:[["$3 million",'drained from 11 users of <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a>, September 2024'],["$953,000",'drained from 48 wallets of <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> users, October 2026']],end:"If a bot can send your money, so can whoever breaks into it. Both promised to pay it back."}},first:{head:"It speaks first.<br>You decide.",sub:"Nobody can watch a hidden balance from outside, so apps that keep an eye on a wallet are blind here. This bot has a key that only looks. It warns you, and waits for your answer.",fall:(e,t)=>`Make ${e} fall ${t}% in the chat`,chat:"Back to the chat",note:"Three of its real messages on a locked phone, with example numbers. Anything about your own coins arrives covered. Tap to see it.",now:"Now",yesterday:e=>`Yesterday, ${e}`},shelf:{head:e=>`${e} things to trade`,sub:"All paid in USDT, all inside AnomaPay. Tap one to try it in the chat.",close:"Close",memes:"Memecoins",stocks:"Stock tokens",coins:"Coins and gold"},limits:{head:"What it cannot hide",list:[["The trade itself","What was swapped, how much and when is in the public record. Only your address is missing."],["Money going in and out","Your deposit address and the address you send to are ordinary ones. Everyone can see them, and the amounts."],["A small crowd","AnomaPay on BNB Chain is young. # The smaller the crowd, the easier a guess. So the bot counts it for you, and everybody who trades here makes it larger."],["A large sum","Everyone can see how much AnomaPay holds in total. Whoever trades a large part of it is easy to find, however long they wait."],["A coin hardly anybody has there","Right now that is most of what can be traded. Buy such a coin and sell it again, and everyone can tell that buyer and seller are the same person. Not who it is."]],few:e=>`In the last 7 days other users put in or spent 10 USDT or more ${e?`only ${e}×`:"not once"}.`,fewThen:e=>`In the 7 days up to December 26, 2026, other users put in or spent 10 USDT or more ${e?`only ${e}×`:"not once"}.`},ask:{head:"Questions",bot:"Ask the bot in the chat",say:"questions",else:"Ask something else on GitHub",list:[["AnomaPay has an app of its own. What does this bot add?",'You can trade privately in their app, too. Here you also learn whether it worked: before you approve, the bot says how easily a stranger could tell that this trade is yours, and what would hide it better. It watches prices and your hidden balance, and speaks first. An order is one line of chat. Anoma describes its own Telegram bot as <a href="https://anoma.net/blog/anomapay-v1-is-live" rel="noopener" target="_blank">a way to pay your Telegram contacts and to manage what you have</a>.'],["Why should a bot’s server see my balance?","It has to, to warn you by itself. It gets a view-only key and no key that moves money. If you would rather not have that, use the app alone, in a browser: the warning before each trade is worked out on your phone, and neither Telegram nor the bot’s server learns anything. Or run the bot yourself. If you write /forget to it, it deletes what it knows about you."],["What is AnomaPay?",'<a href="https://anomapay.app/" rel="noopener" target="_blank">A private payment system</a> by Anoma. You put money in from an ordinary address. What you do inside is written to the public record without saying who did it.'],["Did Anoma or Binance make this?","No. AnomaEASY is an independent, open-source project. It uses AnomaPay’s public servers and Anoma’s open-source toolkit."],["What does it cost?","The bot takes nothing. AnomaPay charges a fee for carrying out a trade. It was about 0.03 USDT when we traded for real. The price can also be a little worse than the market’s. The app shows both before you approve."],["How long does a trade take?",'About a minute. That is how long our deposit and our trade with real money took until they were on the chain. Anoma names <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">13 seconds for a typical transaction</a>. The time goes into hiding who did it, so this is not for racing others to a coin. You can close the app, and the bot tells you when it is done.'],["Are the stock tokens real shares?",'Not the share itself: what you hold is a token. <a href="https://anoma.net/blog/introducing-tokenized-stocks-on-anomapay" rel="noopener" target="_blank">Anoma says</a> that each is backed by one real share, kept by a custodian. Only a Sandisk token stands for eight.'],["What if I lose my phone?","Your 24 words bring everything back on a new one. Without the words nobody can do that: not the bot, and not us."],["What if the bot disappears?","Your money is in AnomaPay, not with the bot. Your 24 words open the same account in any browser, without the bot. Without them it would be out of reach, because only a page at the bot’s own address can get at the key on your phone. So the app shows you where to send money only after you have written them down."],["Does Telegram allow this?",'Yes, for an ordinary bot. <a href="https://core.telegram.org/bots/blockchain-guidelines" rel="noopener" target="_blank">Its rules</a> allow crypto on screens that open inside Telegram, the Mini Apps, only on another blockchain, TON. Bots without such screens are free of that. So the buttons of this bot open your phone’s browser.'],["What if AnomaPay stops?",'Then you cannot trade or take money out here until it runs again. Anoma <a href="https://docs.anoma.net/anoma-pay-protocol-adapter" rel="noopener" target="_blank">says</a> that anyone could run its servers on their own, but this app does not. In November 2026 AnomaPay <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">froze accounts for a time</a>, to protect the money in them while a fault was being repaired. Put in only what you can wait for.'],["Where does it work?","Wherever AnomaPay serves. It does not serve the United States, for example. Practice works everywhere."],["Should I use a lot of money?","No. This is new and nobody has audited it. With real money we have made one deposit and one trade in the app so far, both very small. Selling and sending money out were only tried against stand-ins for AnomaPay. So start with very little."]]},end:{head:"Let them look.",sub:"The trade is there for everyone. Who made it is not.",unofficial:"Unofficial and open source, not made by Anoma, AnomaPay, Binance or Telegram. It takes no fee itself; AnomaPay does. For adults (18+) and personal use.",entry:"An entry to the BNB Chain Privacy Hackathon, AnomaPay track.",licence:"MIT licence",others:"Open-source licences"}},pd={title:"AnomaEASY: 거래는 보여도, 누군지는 안 보입니다",about:"거래한 사람을 가려 주는 결제 시스템 AnomaPay 안에서 거래하는 BNB Chain 텔레그램 봇입니다. 공개 기록에는 무엇을 얼마나 언제 거래했는지가 남고, 누가 했는지는 남지 않습니다. 이 페이지에서 가짜 돈으로 진짜 봇을 써 보세요.",otherLang:"English",menu:"메뉴",nav:{seen:"남이 보는 것",how:"시작하는 법",hidden:"얼마나 잘 숨었나",who:"누가 무엇을 보나",limits:"숨겨 주지 못하는 것",questions:"자주 묻는 것"},source:"소스 코드",wallet:{have:"이 브라우저에 내 계좌가 있습니다.",open:"계좌 열기"},paper:{here:"이 거래",ordinary:"보통 봇이었다면",asOrdinary:"보통 봇이었다면",cap:"BNB Chain 공개 기록",anyone:"누구나 봄",time:"시각",paid:"낸 것",got:"받은 것",trader:"거래한 사람",hidden:"가려짐",covered:"가려짐. 누르면 보입니다."},eyes:{view:"보기",mine:"내가 보는 것",others:"남이 보는 것"},key:{mine:"돈은 나만 씁니다",naked:"보통 봇은 다 보입니다",glass:"얼마나 숨었는지 말해 줍니다"},film:{name:"AnomaEASY 소개 영상",close:"닫기",subtitles:{en:"영어",ko:"한국어"}},hero:{one:"거래는 보여도,",two:["","누군지","는 안 보입니다."],what:e=>`BNB Chain의 밈코인, 주식 토큰, 코인 ${e}가지를 사고파는 텔레그램 봇입니다.`,all:"전부 보기",sub:'지갑 주소는 <a href="https://anomapay.app/" rel="noopener" target="_blank">AnomaPay</a>가 거래에서 지워 줍니다. 그래도 들킬 거래라면, 승인하기 전에 봇이 말해 줍니다.',telegram:"텔레그램에서 열기",app:"앱 열기",film:"영상",length:"2분 19초",bar:{telegram:'<span class="more">텔레그램에서 </span>열기',app:"앱 열기",back:"써 보기"},soon:"텔레그램 봇은 아직 열지 않았습니다.<br>이 페이지 채팅창에서 진짜 봇 코드가 돌고 있습니다.",out:"같은 거래입니다. <span>내 주소만 없습니다.</span>",outYours:"방금 거래하셨습니다. 진짜 돈이었다면 공개 기록에 이렇게 남습니다",found:"남이 무엇을 알아내는지 보기",example:"예시",now:"방금",own:"공개 기록에 남지 않습니다",shut:"남에게는 안 보입니다. 누르면 돌아옵니다.",real:"진짜 봇 코드가 이 페이지 안에서 돌고 있습니다."},chat:{label:"봇 써 보기",prices:{none:"가짜 돈",live:"진짜 가격, 가짜 돈",made:"예시 가격, 가짜 돈"},madeUp:"지금 가격을 받아 오지 못해서, 이 페이지는 예시 가격을 씁니다.",again:"처음부터",placeholder:"봇에게 보내기",send:"보내기",typing:"봇이 쓰는 중",failed:"여기서 문제가 생겼습니다. 다시 한번 해 주세요.",first:["페페 10달러 사","내 돈 가져갈 수 있어?","테슬라 25달러 사","비앤비 5% 오르면 알려줘"],guide:{order:"써 보세요. “페페 10달러 사”를 누르세요",weeks:e=>`봇이 말립니다. “${e}”를 누르세요`,approve:"이제 “승인”을 누르세요",need:"먼저 사야 떨어뜨려 볼 수 있습니다. “승인”을 누르세요",sell:"“전부 판매”를 누르고, 봇이 무엇을 알아내는지 읽어 보세요",read:"승인하기 전에 눈 표시가 있는 줄을 읽어 보세요",others:"끝났습니다. 맨 위 “남이 보는 것”을 누르세요",fall:"이제 가격을 떨어뜨려 보세요. 봇이 먼저 말을 겁니다",look:"남이 이 거래에서 무엇을 알아내는지 보세요"},traded:["남이 보는 것","잔고"],fallen:["남이 보는 것","매일 9시 비앤비 5달러 사줘","한도"],fall:(e,t)=>`${e} ${t}% 떨어뜨려 보기`,fell:(e,t)=>`${e} 가격을 ${t}% 떨어뜨렸습니다. 이 페이지에서만 그렇습니다`},look:{head:"이제 내 주소를 찾아보세요",sub:"BNB Chain에서는 누구나 아무 주소나 찾아볼 수 있습니다. 로그인도 허락도 필요 없고, 누가 봤는지 나는 알 수 없습니다. 내 주소로 해 보세요.",label:"내 지갑 주소",placeholder:"내 지갑 주소, 0x…",go:"찾아보기",told:"누르면 공개 서버(Alchemy, 답이 없으면 다른 곳)가 이 주소와 내 IP 주소를 받습니다. 다른 사이트도 마찬가지입니다. 이 페이지는 아무것도 저장하지 않습니다.",odd:{words:"지갑의 비밀 단어처럼 보입니다. 어떤 웹사이트에도 붙여 넣지 마세요. 아무 데도 보내지 않았고, 칸은 비웠습니다.",key:"지갑의 비밀 열쇠나 거래 번호와 길이가 같습니다. 열쇠는 어떤 웹사이트에도 붙여 넣지 마세요. 아무 데도 보내지 않았고, 칸은 비웠습니다. 주소는 더 짧습니다. 0x 뒤에 40자입니다.",nothing:"주소를 먼저 붙여 넣어 주세요. 0x 뒤에 40자입니다.",length:e=>`주소는 0x 뒤에 40자입니다. 지금은 ${e}자입니다.`,name:"이 페이지는 이름으로 찾지 못합니다. 주소를 그대로 붙여 넣어 주세요. 0x 뒤에 40자입니다.",anomapay:"AnomaPay 주소입니다. 공개 기록 어디에도 적히지 않으므로 찾을 것이 없습니다.",else:"BNB Chain 주소가 아닙니다. 주소는 0x 뒤에 40자입니다."},example:{title:"예시입니다",text:e=>`지어낸 거래입니다. ${e} 그 거래가 여기에 나옵니다.`,link:"채팅창에서 페페를 10달러어치 사면"},own:{title:"방금 하신 연습 거래",text:"위 채팅창에서 하신 거래입니다. 진짜 돈이었다면 남이 이렇게 찾아냅니다."},found:{facts:(e,t,o)=>[e&&`${e}부터 쓰였습니다.`,t?`직접 남긴 기록은 ${t.toLocaleString("en-US")}건입니다.`:!o&&"여기서 나간 돈은 없습니다."].filter(Boolean).join(" "),reading:"지난 거래를 읽고 있습니다…",present:"지난 거래는 지금 읽을 수 없습니다. 그래서 오늘 가진 것만 나옵니다.",program:"프로그램(스마트 컨트랙트)의 주소입니다. 그래서 지금 가진 것만 나옵니다.",source:e=>`방금 BNB Chain에서 읽었습니다. ${e}`,link:"BscScan에서 전부 보기"},never:{title:"아직 아무것도 없습니다",text:e=>`${e} 주소는 BNB Chain에서 아무것도 보낸 적이 없고, AnomaPay에 있는 코인도 들어 있지 않습니다. 아래는 다시 예시입니다.`},silent:{title:"지금은 답이 없습니다",text:e=>`공개 서버가 지금 답하지 않습니다. 그래도 이 주소는 누구나 볼 수 있습니다(${e}). 아래는 다시 예시입니다.`,link:"BscScan에서 보기"},pot:{link:"넣을 주소가 없으면 AnomaPay의 주소를 찾아보세요",title:"AnomaPay의 주소",text:(e,t)=>`BNB Chain에서 AnomaPay를 쓰는 모든 사람의 돈이 ${e} 주소에 있습니다. 방금 읽은 내용입니다. ${t}`,flow:{name:"들어오고 나간 돈",text:"한 건 한 건 전부"},whose:["지금 누구 돈이 얼마인지","어느 거래를 누가 했는지"],openNote:"방금 하신 것처럼 누구나 찾아볼 수 있습니다.",note:"내가 넣은 돈도 여기에 다른 돈과 함께 있습니다. 그중 어느 만큼이 누구 것인지는 공개 기록에 적혀 있지 않습니다."},anyone:"누구나 여기서 찾아내는 것",nowhere:"여기에 적혀 있지 않은 것",ordinary:"보통 거래 봇을 썼다면",here:"AnomaEASY를 썼다면",in:"들어온 돈",trades:"거래",did:"거래와 송금",holds:"지금 가진 것",result:"손익",worth:"모두 합쳐",into:e=>e?`AnomaPay에 ${e} 넣음`:"AnomaPay에 넣음",gone:e=>`${e} 보냄`,atLeast:e=>`${e} 이상`,more:e=>`외 ${e}가지`,andMore:e=>` 외 ${e}가지`,looking:"찾는 중…",none:"찾은 것 없음",noneOf:e=>`최근 기록 ${e}건에는 없음`,glance:"찾아본 곳에는 없음",ordinaryNote:"이 주소를 찾은 사람은 전부를 계속 볼 수 있고, 거래할 때마다 따라 할 수 있습니다.",hereNote:"AnomaPay에 돈이 들어간 것까지는 보입니다. 그다음 거래에는 이 주소가 남지 않습니다.",sameNote:"같은 일을 AnomaPay 안에서 했다면, 돈이 들어간 것까지만 보입니다. 그다음 거래에는 이 주소가 남지 않습니다.",copy:'따라 사는 일은 이미 자동입니다. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode의 공개 안내서</a>대로 하면, 정해 둔 지갑이 사는 것을 그대로 따라 사는 BNB Chain 봇이 만들어집니다.'},hide:{head:"얼마나 잘 숨었는지도<br>봇이 말해 줍니다",sub:"돈을 넣고 1분 뒤에 거래하면 내가 했다는 것을 남이 짐작할 수 있습니다. 그래서 입금할 때마다 한 번, 다른 이용자들도 그만큼 넣거나 쓸 때까지 기다립니다. 거래가 작을수록 빨리 숨습니다.",put:"100 USDT를 넣고, 거래는",later:"뒤에",amounts:["1 USDT","10 USDT","전부"],waits:["1분","1시간","하루","3일","일주일","2주","4주"],wait:"기다리는 시간",amount:"거래하는 금액",ask:"누가 했는지 남이 알 수 있을까요?",meter:"얼마나 잘 숨었나",dots:(e,t)=>e?e===1?"연두색이 나입니다. 다른 하나는 그사이 그만큼 넣거나 쓴 다른 이용자입니다.":`연두색이 나입니다. 나머지는 그사이 다른 이용자가 ${t==="전부"?"100 USDT":t} 이상을 넣거나 쓴 ${e}번입니다.`:"그사이 그만큼 넣거나 쓴 다른 이용자가 없습니다.",find:"어느 것이 나일까요?",counted:(e,t,o)=>`방금 BNB Chain에서 읽은 숫자입니다. AnomaPay에 ${e} USDT가 있고, 최근 4주 동안 다른 이용자가 10 USDT 이상을 넣거나 쓴 일이 ${t}번, 1 USDT 이상은 ${o}번 있었습니다.`,older:(e,t,o)=>`2026년 12월 26일에 BNB Chain에서 읽은 숫자입니다. AnomaPay에 ${e} USDT가 있었고, 4주 동안 다른 이용자가 10 USDT 이상을 넣거나 쓴 일이 ${t}번, 1 USDT 이상은 ${o}번 있었습니다.`,rule:"봇도 같은 규칙을 씁니다. AnomaPay에 있는 돈은 모두 한 주소에 있어서, 들어오고 나가는 금액을 누구나 봅니다. 같은 사람이 두 번 했을 수도 있는 어림짐작이라 틀릴 수 있습니다."},steps:{head:"시작부터 첫 거래까지",sub:"가짜 돈이면 다섯 번 눌러 첫 거래를 합니다. 텔레그램이 화면을 열지 묻는 것까지 센 수입니다. 진짜 돈이면 24개 단어를 적어 두고 USDT를 넣는 일이 더 있습니다.",list:[["계좌를 엽니다","한 번 누르면 생깁니다. 이름도 이메일도 묻지 않습니다. 돈을 움직이는 열쇠는 내 폰에서 만들어지고 거기에만 있습니다. 채팅에 온 숫자 4개를 입력하면 봇과 이어집니다."],["USDT를 조금 넣습니다","내 입금 주소로 보냅니다. 처음 한 번은 BNB도 조금 필요합니다. 한 번 누르면 비공개 계좌로 옮겨지고, 오래 둘수록 더 잘 숨습니다."],["채팅에서 주문하고 앱에서 승인합니다","“페페 10달러 사”라고 보냅니다. 드는 돈과 남에게 보일 것이 앱에 나옵니다. 돈은 “승인”을 눌러야 움직입니다."],["남이 보는 것을 확인합니다","1분쯤 뒤 거래가 끝납니다. 스위치를 누르면 내 계좌가 남에게 보이는 모습 그대로 나옵니다."]],care:"새로 만든 것이고 보안 감사를 받지 않았습니다. 아주 적은 돈으로 시작하세요.",alt:["계좌 만들기 버튼이 있는 앱의 첫 화면","QR 코드와 글자로 나온 입금 주소. 그 아래에 복사 버튼","승인 화면. 남에게 보일 것, 수수료, 돈을 움직이는 버튼","검은 유리로 가려진, 남에게 보이는 내 계좌. 그 뒤로 보통 봇이었다면 보였을 주소가 빨갛게 나와 있음"]},who:{head:"봇은 볼 수만 있습니다.<br>돈은 내 폰만 움직입니다.",sub:"봇 서버에는 보기 전용 열쇠가 있습니다. 그래서 잔고를 보고 제때 알려 줄 수 있습니다. 돈을 움직이는 열쇠는 내 폰에서 만들어지고 밖으로 나가지 않습니다.",cols:["가진 것","거래 내용","내가 누구인지","돈을 쓸 수 있나"],sees:"무엇을 보나",rows:[["나","전부 봅니다.","전부","전부","나만 압니다","예, 승인하면"],["봇 서버","잔고와 거래, 내 텔레그램 계정을 봅니다.","제때 알리려고 봅니다","봅니다","내 텔레그램 계정","아니요"],["텔레그램","채팅에 나온 것과 내 계정을 봅니다.","채팅에 나온 만큼만","채팅에 나온 만큼만","내 텔레그램 계정","서버에서는 못 씁니다"],["AnomaPay 서버","거래와 금액, 입금 주소, IP 주소를 봅니다. 그래서 가진 돈도 더해 볼 수 있습니다. 이름은 모릅니다.","거래를 더하면 알 수 있습니다","누가 했는지 가리느라 봅니다","이름은 모르고, 입금 주소와 IP 주소는 압니다","아니요"],["앱이 물어보는 공개 서버","IP 주소를 보고, 그중 한 곳은 입금 주소도 봅니다. 다른 한 곳은 내가 거래 기록을 찾아볼 때만 어느 거래인지 압니다.","입금 주소에 와 있는 돈만","거래만, 누구 것인지는 모름","IP 주소, 그중 한 곳은 입금 주소도","아니요"],["그 밖의 모두","거래만 봅니다. 누가 했는지는 모릅니다.","#","거래만, 누구 것인지는 모름","#","아니요"]],broken:{head:"누가 침입하면",list:[["봇 서버","잔고를 읽을 수는 있어도 돈을 보낼 수는 없습니다. 하지만 봇 이름으로 메시지를 보내거나, 채팅에서 앱을 열 때 조작된 앱을 보여 줄 수 있습니다. 그 앱은 돈을 가져갈 수 있습니다. 이 페이지에서 여는 앱은 이 서버에서 오지 않습니다."],["텔레그램","내 주문과 봇의 대답을 읽을 수 있습니다. 텔레그램도 볼 수 있습니다. 텔레그램 앱이 이 앱을 열면 내 열쇠도 거기에 보관되니, 폰을 믿는 만큼 텔레그램 앱도 믿는 셈입니다. 앱은 텔레그램 없이도 됩니다. 먼저 말을 거는 봇만 없습니다."]]},keepsHead:"봇 서버가 적어 두는 것",keeps:"텔레그램 ID, 언어, 시간대입니다. 계좌를 지켜보게 했다면 그 계좌의 주소와 보기 전용 열쇠, 거래, 한도, 알림, 예약 구매도 적어 둡니다. 이름과 메시지는 적지 않고, 이용 통계도 모으지 않습니다. 봇에게 <code>/forget</code>을 보내면 이 모두를 바로 지웁니다.",prove:"말로만 믿지 마세요",proveSub:'코드를 바꿀 때마다 시험이 하나 돕니다. 폰이 하는 그대로 계좌를 열고, 봇 서버에 있는 것을 전부 꺼내 그것으로 돈을 보내 봅니다. 보낼 수 없습니다. 그래도 침입한 사람이 할 수 있는 일은 <a href="#broken">아래</a>에 적었습니다.',proof:{test:"시험 코드",runs:"지금까지의 실행 기록"},cases:{head:"돈을 보낼 수 있는 봇에 생긴 일",list:[["300만 달러",'2024년 9월, <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a> 이용자 11명에게서 빠져나감'],["95만 3천 달러",'2026년 10월, <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> 이용자의 지갑 48개에서 빠져나감']],end:"봇이 내 돈을 보낼 수 있으면, 그 봇을 해킹한 사람도 보낼 수 있습니다. 두 곳 모두 돌려주겠다고 했습니다."}},first:{head:"봇이 먼저 말하고,<br>결정은 내가 합니다",sub:"비공개 계좌는 밖에서 볼 수 없습니다. 그래서 지갑을 지켜보다 알려 주는 앱도 여기서는 소용이 없습니다. 이 봇은 보기 전용 열쇠로 지켜보다가 알려 주고, 대답을 기다립니다.",fall:(e,t)=>`채팅창에서 ${e} ${t}% 떨어뜨려 보기`,chat:"채팅창으로 돌아가기",note:"봇이 실제로 보내는 메시지 세 개를 잠긴 폰에 띄운 모습입니다. 숫자는 예시입니다. 내 코인에 대한 내용은 가려져서 오고, 누르면 보입니다.",now:"지금",yesterday:e=>`어제 ${e}`},shelf:{head:e=>`거래할 수 있는 것 ${e}가지`,sub:"모두 AnomaPay 안에서 USDT로 사고팝니다. 누르면 채팅창에서 바로 해 볼 수 있습니다.",close:"닫기",memes:"밈코인",stocks:"주식 토큰",coins:"코인과 금"},limits:{head:"숨겨 주지 못하는 것",list:[["거래 자체","무엇을 얼마나 언제 바꿨는지는 공개 기록에 남습니다. 빠지는 것은 내 주소뿐입니다."],["들어오고 나가는 돈","입금 주소와 돈을 보내는 주소는 보통 주소입니다. 주소도 금액도 누구나 볼 수 있습니다."],["아직 적은 사람 수","BNB Chain의 AnomaPay는 나온 지 얼마 안 됐습니다. # 적을수록 짐작하기 쉽습니다. 그래서 봇이 대신 세어 줍니다. 여기서 거래하는 사람이 늘수록 모두가 더 잘 숨습니다."],["큰 금액","AnomaPay에 모두 얼마가 들어 있는지는 누구나 볼 수 있습니다. 그 가운데 큰 몫을 거래하면, 아무리 기다려도 눈에 띕니다."],["남들이 거의 갖지 않은 코인","지금은 거래할 수 있는 것의 대부분이 그렇습니다. 그런 코인을 샀다가 팔면, 산 사람과 판 사람이 같다는 것은 누구나 압니다. 그 사람이 누구인지는 모릅니다."]],few:e=>`최근 7일 동안 다른 이용자가 10 USDT 이상을 넣거나 쓴 일은 ${e?`${e}번뿐입니다`:"한 번도 없었습니다"}.`,fewThen:e=>`2026년 12월 26일까지 7일 동안 다른 이용자가 10 USDT 이상을 넣거나 쓴 일은 ${e?`${e}번뿐이었습니다`:"한 번도 없었습니다"}.`},ask:{head:"자주 묻는 것",bot:"채팅에서 봇에게 물어보기",say:"질문",else:"다른 질문은 GitHub에 남겨 주세요",list:[["AnomaPay에도 앱이 있는데, 이 봇은 무엇이 다른가요?",'거래한 사람을 가리는 것은 AnomaPay 앱에서도 됩니다. 이 봇은 정말로 가려졌는지까지 말해 줍니다. 승인하기 전에, 누가 했는지 남이 얼마나 쉽게 알 수 있는지와 어떻게 하면 더 잘 숨는지 알려 줍니다. 가격과 비공개 계좌의 잔고를 지켜보다가 먼저 말을 겁니다. 주문은 채팅 한 줄이면 됩니다. Anoma는 직접 만든 텔레그램 봇을 <a href="https://anoma.net/blog/anomapay-v1-is-live" rel="noopener" target="_blank">텔레그램 연락처와 돈을 주고받고 자산을 관리하는 봇</a>으로 소개합니다.'],["봇 서버가 왜 내 잔고를 보나요?","먼저 알려 주려면 볼 수밖에 없습니다. 봇 서버는 보기 전용 열쇠만 받고, 돈을 움직이는 열쇠는 받지 않습니다. 그것도 싫으면 브라우저에서 앱만 쓰세요. 거래하기 전의 경고는 폰이 스스로 계산하고, 텔레그램도 봇 서버도 아무것도 모릅니다. 봇을 직접 돌릴 수도 있습니다. 봇에게 /forget을 보내면 나에 대해 아는 것을 모두 지웁니다."],["AnomaPay가 무엇인가요?",'Anoma가 만든, <a href="https://anomapay.app/" rel="noopener" target="_blank">거래한 사람을 가려 주는 결제 시스템</a>입니다. 보통 주소에서 돈을 넣습니다. 그 안에서 한 일은 공개 기록에 남지만, 누가 했는지는 적히지 않습니다.'],["Anoma나 Binance가 만든 것인가요?","아닙니다. AnomaEASY는 비공식 오픈소스 프로젝트입니다. AnomaPay의 공개 서버와 Anoma의 오픈소스 도구를 씁니다."],["비용은 얼마인가요?","봇은 아무것도 받지 않습니다. 거래를 처리하는 수수료를 AnomaPay가 받습니다. 진짜 돈으로 거래해 봤을 때 0.03 USDT쯤이었습니다. 가격이 시장보다 조금 나쁠 수도 있습니다. 둘 다 승인하기 전에 앱에 나옵니다."],["거래는 얼마나 걸리나요?",'1분쯤 걸립니다. 진짜 돈으로 입금하고 거래했을 때 체인에 올라가기까지 그만큼 걸렸습니다. Anoma는 <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">보통 13초</a>라고 소개합니다. 누가 했는지 가리는 데 드는 시간입니다. 그래서 남보다 먼저 사는 용도로는 맞지 않습니다. 앱을 닫아도 되고, 끝나면 봇이 알려 줍니다.'],["주식 토큰은 진짜 주식인가요?",'주식 그 자체는 아니고, 갖게 되는 것은 토큰입니다. <a href="https://anoma.net/blog/introducing-tokenized-stocks-on-anomapay" rel="noopener" target="_blank">Anoma의 설명</a>으로는 토큰마다 진짜 주식 한 주를 수탁 기관이 보관합니다. 샌디스크만 토큰 하나가 여덟 주입니다.'],["폰을 잃어버리면요?","24개 단어가 있으면 새 폰에서 전부 되찾습니다. 단어가 없으면 봇도, 만든 사람도 되찾아 줄 수 없습니다."],["봇이 사라지면요?","돈은 봇이 아니라 AnomaPay 안에 있습니다. 24개 단어가 있으면 봇 없이도 아무 브라우저에서나 같은 계좌를 엽니다. 단어가 없으면 돈을 꺼낼 수 없습니다. 폰에 있는 열쇠는 봇의 주소에서 연 화면만 꺼낼 수 있기 때문입니다. 그래서 앱은 단어를 적어 둔 다음에야 입금 주소를 보여 줍니다."],["텔레그램이 이런 봇을 허용하나요?",'보통 봇이라면 허용합니다. <a href="https://core.telegram.org/bots/blockchain-guidelines" rel="noopener" target="_blank">텔레그램 규칙</a>은 텔레그램 안에서 열리는 화면(미니앱)에서만 코인을 TON 체인으로 제한합니다. 그런 화면이 없는 봇은 여기에 걸리지 않습니다. 그래서 이 봇의 버튼은 폰의 브라우저를 엽니다.'],["AnomaPay가 멈추면요?",'다시 돌 때까지는 여기서 거래하거나 돈을 뺄 수 없습니다. <a href="https://docs.anoma.net/anoma-pay-protocol-adapter" rel="noopener" target="_blank">Anoma의 설명</a>으로는 누구나 그 서버를 직접 돌릴 수 있지만, 이 앱에는 그런 기능이 없습니다. 2026년 11월에는 고장을 고치는 동안 돈을 지키려고 <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">한동안 계좌를 멈춘 일</a>이 있었습니다. 기다릴 수 있는 돈만 넣으세요.'],["어디서 쓸 수 있나요?","AnomaPay가 서비스하는 곳에서 됩니다. 예를 들어 미국에서는 안 됩니다. 연습은 어디서나 됩니다."],["큰돈을 넣어도 되나요?","아니요. 새로 만든 것이고 보안 감사를 받지 않았습니다. 진짜 돈으로는 지금까지 앱에서 한 번 입금하고 한 번 거래해 봤고, 둘 다 아주 적은 돈이었습니다. 판매와 송금은 AnomaPay를 흉내 낸 서버로만 해 봤습니다. 그러니 아주 적은 돈으로 시작하세요."]]},end:{head:"볼 테면 보라고 하세요.",sub:"거래는 누구에게나 보입니다. 누군지는 안 보입니다.",unofficial:"비공식 오픈소스입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 봇이 받는 수수료는 없고, AnomaPay 수수료는 따로 있습니다. 만 18세 이상이 개인 용도로만 쓸 수 있습니다.",entry:"BNB Chain Privacy Hackathon, AnomaPay 트랙 출품작입니다.",licence:"MIT 라이선스",others:"오픈소스 라이선스"}},ie={en:hd,ko:pd},Tt=(e,t)=>{const o=He(e.symbol,t);return go(e.amount,o,fe(o))},Ht=(e,t)=>{const o=n=>n.length>18?n:n.replaceAll(" "," ");return e.slice(0,3).map(n=>o(Tt(n,t))).join(" + ")+(e.length>3?ie[t].look.andMore(e.length-3):"")},or=(e,t)=>{const o=e.split(" ");return`${[...o.slice(0,-1),""].join(" ")}<span class="whole">${o.at(-1)}${$e(t,15)}</span>`},nr=e=>`<span class="whole">${Ut(e)}</span>`,Bn=(e,t)=>`<a href="${Pi(e)}" rel="noopener noreferrer" target="_blank">${or(t,"out")}</a>`;function Lt(e){const t=ie[e].look,o=`0.0621 ${fe(He("TSLAB",e))}`;return{title:t.example.title,text:t.example.text(`<button type="button" class="linky" id="tryit">${or(t.example.link,"up")}</button>`),heads:[t.ordinary,t.here],rows:[{label:t.holds,lines:[Yt.got,o,"72 USDT"].map(n=>({text:n}))},{label:t.result,lines:[{text:"+4.2%"}],sum:!0},{label:t.in,lines:[{text:"100 USDT"}],left:t.into("100 USDT")},{label:t.trades,lines:[{at:"18:42",text:`${Yt.paid} → ${Yt.got}`},{at:"09:15",text:`25 USDT → ${o}`}]}],notes:[`<p>${t.ordinaryNote}</p><p class="small">${t.copy}</p>`,`<p>${t.hereNote}</p>`]}}const it=4;function md(e,t){const o=ie[e].look,n=t.trades.length>it?[{text:o.more(t.trades.length-it)}]:[];return{...Lt(e),title:o.own.title,text:o.own.text,rows:[{label:o.holds,lines:t.holds.filter(s=>s.amount>0).map(s=>({text:Tt(s,e)}))},{label:o.result,lines:[{text:t.change}],sum:!0},{label:o.in,lines:[{text:`${Ee(t.came)} USDT`}],left:o.into(`${Ee(t.came)} USDT`)},{label:o.trades,lines:[...t.trades.slice(0,it).map(s=>({at:s.at,text:`${Tt(s.paid,e)} → ${Tt(s.got,e)}`})),...n]}]}}const fd=()=>Intl.DateTimeFormat().resolvedOptions().timeZone,bd=(e,t)=>Date.now()-e<300*864e5?nn(e,fd(),t):jt(t,{year:"numeric",month:"short",day:"numeric"}).format(e);function sr(e,t,o,n){const s=c=>(c.symbol===ee&&Object.keys(t).length?1:t[c.symbol]??0)*c.amount,a=[...e.holds].sort((c,l)=>s(l)-s(c)),r=a.reduce((c,l)=>c+s(l),0),i=a.slice(0,it).map(c=>({text:Tt(c,n)}));return a.length>it&&i.push({text:o.more(a.length-it)}),[{label:o.holds,lines:i.length?i:[{text:o.none}]},...r>=.01?[{label:o.worth,lines:[{text:o.atLeast(Ze.dollars(r))}],sum:!0}]:[]]}function $s(e,t,o,n,s=!1){const a=ie[e].look,{past:r,sent:i}=o;if(i===0&&!o.holds.length)return ar(e,a.never.title,a.never.text(nr(t)));const c=r?.since===void 0?void 0:jt(e,{year:"numeric",month:"long"}).format(r.since),l=r?a.found.facts(c,i,r.did.length>0):s?a.found.reading:i===void 0?a.found.program:a.found.present,d=(y,M,x)=>y?y.length?y.map(F=>({at:bd(F.at,e),text:M(F)})):[{text:x}]:[{text:a.looking}];return{title:Ut(t),text:`<span class="facts">${l}</span>${a.found.source(Bn(t,a.found.link))}`,heads:[a.anyone,a.here],rows:[...sr(o,n,a,e),...r||s?[{label:a.in,lines:d(r?.came,y=>Ht(y.got,e),r?.glance?a.glance:a.none),left:a.into()},{label:a.did,lines:d(r?.did,y=>y.got.length?`${Ht(y.paid,e)} → ${Ht(y.got,e)}`:a.gone(Ht(y.paid,e)),r?.didOf?a.noneOf(r.didOf):a.none)}]:[]],notes:[`<p>${a.ordinaryNote}</p><p class="small">${a.copy}</p>`,`<p>${a.sameNote}</p>`]}}function yd(e,t,o,n){const s=ie[e].look;return{title:s.pot.title,text:s.pot.text(nr(t),Bn(t,s.found.link)),heads:[s.anyone,s.nowhere],rows:[...sr(o,n,s,e).filter(a=>!a.sum),{label:s.pot.flow.name,lines:[{text:s.pot.flow.text}]}],instead:s.pot.whose,notes:[`<p>${s.pot.openNote}</p>`,`<p>${s.pot.note}</p>`]}}const ar=(e,t,o)=>({...Lt(e),title:t,text:o}),wd=(e,t)=>ar(e,ie[e].look.silent.title,ie[e].look.silent.text(Bn(t,ie[e].look.silent.link)));function rr(e,t){const o=r=>yo(ie[e].paper.hidden,r),n=({lines:r,sum:i})=>r.map(c=>`<span class="open${i?" sum":""}">${c.at?`<small>${X(c.at)}</small> `:""}${X(c.text)}</span>`).join(""),s=r=>o(Math.min(15,Math.max(4,...r.map(i=>Math.round((i.text.length+(i.at?.length??0)*.8)*.56))))),a=(r,i,c,l)=>`<div class="answer ${r}"><h3>${i}</h3><div class="paper${r==="naked"?" naked":""}">${c.join("")}</div><div class="notes-of">${l}</div></div>`;return Ae(a("naked",t.heads[0],t.rows.map(r=>$t(r.label,n(r))),t.notes[0])+a("hidden",t.heads[1],t.instead?.map(r=>$t(r,o(8)))??t.rows.map(r=>$t(r.label,r.left?`<span>${X(r.left)}</span>`:s(r.lines))),t.notes[1]))}const ir=e=>Ae(`<h3>${e.title}</h3><p>${e.text}</p>`),gd=e=>{const t=ie[e].look,o=Lt(e);return`
<section class="look night" id="seen">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <form class="find" id="find" role="search" autocomplete="off">
      <label class="field">${$e("search",26)}<input id="address" type="search" maxlength="600" enterkeyhint="search" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${t.placeholder}" aria-label="${t.label}" aria-describedby="oops told"></label>
      <button class="pill" id="go">${t.go}</button>
    </form>
    <p class="oops" id="oops" aria-live="assertive" aria-atomic="true"></p>
    <div class="under small"><p id="told">${t.told}</p><button type="button" class="linky" id="pot">${t.pot.link}</button></div>
    <div class="whose" id="whose">${ir(o)}</div>
    <div class="answers" id="answers">${rr(e,o)}</div>
  </div>
</section>`},Re=Ys(qs),ct=(e,t)=>He(e,t,Re.tokens.find(o=>o.symbol===e)),cr=(e,t)=>`<div class="seg eyes" id="${t}" role="group" aria-label="${ie[e].eyes.view}" data-at="0">${[ie[e].eyes.mine,ie[e].eyes.others].map((o,n)=>`<button type="button" data-at="${n}" aria-pressed="${n===0}">${o}</button>`).join("")}</div>`,lr=(e,t)=>{const o=ie[e].hero,n=`<a class="pill${t.on?" soft":""}" href="./app/">${o.app}</a>`;return`${t.on?`<a class="pill" href="${X(t.link)}">${o.telegram}</a>`:""}${n}<a class="pill soft film" href="${Vt}AnomaEASY.mp4">${$e("play",18)}${o.film}<small>${o.length}</small></a>`},Vt="./film/",$d=e=>{const t=ie[e].film,o=n=>`<track kind="captions" srclang="${n}" label="${t.subtitles[n]}" src="${Vt}${n}.vtt"${n===e?" default":""}>`;return`<button type="button" class="round" aria-label="${t.close}">${$e("x",22)}</button><video controls playsinline poster="${Vt}poster.webp" src="${Vt}AnomaEASY.mp4">${o("en")}${o("ko")}</video>`},dr={time:"18:42:07",...Yt},Ln=(e,t)=>{const o=ie[e].paper,n=[[o.time,`${X(t.time)} <small>${X(t.note)}</small>`],[o.paid,X(t.paid)],[o.got,X(t.got)]],s=(a,r,i)=>({same:zr(a,o.anyone,n),whose:o.trader,name:r,who:i});return Ae(Kr([s(o.cap,o.here,yo(o.hidden)),s(o.asOrdinary,o.ordinary,`<span class="open">${Ut(oi)}</span>`)]))},fn=e=>Ln(e,{...dr,note:ie[e].hero.example}),ur=[["mine","who"],["naked","seen"],["glass","hidden"]],kd=(e,t)=>{const o=ie[e];return`
<header class="bar-top" id="bar">
  <a class="name" href="#page">${An(32)}<b>AnomaEASY</b></a>
  <nav id="links" popover>${Object.keys(o.nav).map(n=>`<a href="#${n}"${ur.some(([,s])=>s===n)?' class="keyed"':""}>${o.nav[n]}</a>`).join("")}<a href="${Ge}">${o.source}</a></nav>
  <button type="button" class="pill soft later" id="back">${o.hero.bar.back}${$e("up",17)}</button>
  <a class="pill later" href="${t.on?X(t.link):"./app/"}"><span>${t.on?o.hero.bar.telegram:o.hero.bar.app}</span></a>
  <button type="button" class="lang" id="lang" lang="${e==="ko"?"en":"ko"}">${o.otherLang}</button>
  <button type="button" class="round" id="menu" popovertarget="links" aria-label="${o.menu}">${$e("menu",24)}</button>
</header>`},vd=["meme","stock","coin"],hr=e=>vd.map(t=>({kind:t,coins:It(Re,t,e)})),pr=e=>hr(e).reduce((t,{coins:o})=>t+o.length,0),Ad=e=>{const t=ie[e].shelf,o={meme:t.memes,stock:t.stocks,coin:t.coins},n=hr(e).map(({kind:s,coins:a})=>`<h3>${o[s]}<small>${a.length}</small></h3><div class="row">${a.map(r=>`<button type="button" data-coin="${X(r.symbol)}">${Jt(r.emoji)}<span>${X(fe(r))}</span></button>`).join("")}</div>`);return`<div class="shelf" id="shelf" popover role="dialog" aria-labelledby="shelfhead"><div class="shelf-top"><h2 id="shelfhead">${t.head(pr(e))}</h2><button type="button" class="round" popovertarget="shelf" popovertargetaction="hide" aria-label="${t.close}">${$e("x",22)}</button></div><p>${t.sub}</p>${n.join("")}</div>`},Sd=(e,t)=>{const o=ie[e],[n,s,a]=o.hero.two,r=ct("PEPE",e).emoji;return`
<div class="hero">
  <div class="sides">
  <div class="out">
    <div class="say-it">
      ${Yr(`${o.hero.one}<br>${n}<span class="mine secret">${s}</span>${a}`)}
      <p class="lead what">${o.hero.what(pr(e))} <button type="button" popovertarget="shelf">${o.hero.all}${$e("chev",17)}</button></p>
      <div class="sametrade">${fn(e)}<p class="told"><b>${o.hero.out}</b></p></div>
      <p class="lead">${o.hero.sub}</p>
      <div class="begin"><div class="ways">${lr(e,t)}</div>${t.on?"":`<p class="small sub note">${o.hero.soon}</p>`}</div>
    </div>
    <div class="slot">
      <p class="told"><b id="outcap">${o.hero.out}</b><small class="small sub" id="outnote"></small></p>
      <div class="slips" id="slips">${fn(e)}</div>
    </div>
  </div>
  <div class="in" id="in">
    <div class="wall" aria-hidden="true">${Jt(r)}</div>
    <div class="coins" aria-hidden="true">${["TSLAB","WBNB"].map(i=>Jt(ct(i,e).emoji)).join("")}</div>
    <div class="in-top"><p class="own" id="own">${o.hero.own}</p>${cr(e,"eyes")}</div>
    <section class="chat" id="try" aria-label="${o.chat.label}">
      <div class="chat-top">${An(38)}<span><b>AnomaEASY</b><small id="prices">${o.chat.prices.none}</small></span><button type="button" class="round" id="again" aria-label="${o.chat.again}" title="${o.chat.again}">${$e("again",20)}</button></div>
      <div class="log" id="log" role="log" aria-live="off"><noscript><p class="m bot">The bot in this window needs JavaScript. Everything else on this page can be read without it.</p><p class="m bot" lang="ko">이 채팅창은 자바스크립트를 켜야 움직입니다.</p></noscript></div>
      <p class="guide" id="guide" aria-live="off"></p>
      <div class="chips" id="chips"></div>
      <form id="ask" autocomplete="off"><input id="line" type="text" maxlength="200" enterkeyhint="send" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${o.chat.placeholder}" aria-label="${o.chat.placeholder}"><button aria-label="${o.chat.send}">${$e("up",20)}</button></form>
    </section>
    ${t.on?`<p class="small real">${o.hero.real}</p>`:""}
  </div>
  </div>
</div>
<ul class="key">${ur.map(([i,c])=>`<li><a class="${i}" href="#${c}">${o.key[i]}${$e("down",18)}</a></li>`).join("")}</ul>
${Ad(e)}`},mo=6e4,mr=100,Cn=[1,Ot,mr-Mo],Ct=[{minutes:1,times:[0,0,0]},{minutes:60,times:[0,0,0]},{minutes:1440,times:[1,1,0]},{minutes:4320,times:[3,1,0]},{minutes:10080,times:[8,2,0]},{minutes:20160,times:[11,3,0]},{minutes:40320,times:[28,13,2]}],xd=1827;function Dn(e){const t=[{at:e,total:1,there:{[ee]:xd}}],o=(s,a)=>t.unshift({at:s,total:1,there:{[ee]:t[0].there[ee]+a}});let n={minutes:0,times:[0,0,0]};for(const s of Ct){const a=s.times.map((c,l)=>c-n.times[l]),r=Cn.flatMap((c,l)=>Array(a[l]-(a[l+1]??0)).fill(c)),i=n.minutes;r.forEach((c,l)=>o(e-(i+(s.minutes-i)*(l+1)/(r.length+1))*mo,c)),o(e-s.minutes*mo,0),n=s}return t}const Qt=(e,t,o)=>{const n=e.at(-1).at;return $o(e,n-t*mo,n,{symbol:ee,amount:o},[])},Td=[["0","#63dcff"],[".24","#c4fc50"],[".42","#ff7f6a"],[".56","#2b2b2f"],[".76","#8c7bff"],["1","#59c8ff"]].map(([e,t])=>`<stop offset="${e}" stop-color="${t}"/>`).join("");function Pd(e){const t=e+1,o=Math.min(19,92/Math.sqrt(t)),n=Math.floor(t*.42),s=i=>{const c=o*Math.sqrt(i+.5)-(t===1?o*.7:0),l=i*2.399963;return`style="transform:translate(${(c*Math.cos(l)).toFixed(1)}px,${(c*Math.sin(l)).toFixed(1)}px)" r="${(o*.6).toFixed(2)}"`},a=[...Array.from({length:t-1},(i,c)=>`<circle ${s(c<n?c:c+1)}/>`),`<circle class="you" ${s(n)}/>`],r=[36,67,98].map(i=>`<circle r="${i}"/>`).join("");return`<svg viewBox="-100 -100 200 200" aria-hidden="true"><linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">${Td}</linearGradient><g class="rings">${r}</g><g class="all" stroke="url(#rim)" stroke-width="${(o*.075).toFixed(2)}">${a.join("")}</g></svg>`}function Un(e,t,o,n){const s=ie[e].hide,a=n??Dn(Date.now()),{minutes:r}=Ct[t],i=Cn[o],c={kind:"in",at:0,got:{symbol:ee,amount:mr}},l={kind:"trade",at:r*mo,paid:{symbol:ee,amount:i}},d={about:"trade",unsure:[],...en([c,l],l,()=>Qt(a,r,i))},y=Ao[e].eye,M=Qt(a,r,i)??0,x=F=>Qt(a,Ct.at(-1).minutes,F)??0;return{level:d.level,say:Ae(`<p class="level" data-level="${d.level}">${y.level[d.level]}</p><p>${y.why(d)}</p>`),dots:Ae(s.dots(M,s.amounts[o])),crowd:Pd(M),counted:Ae((n?s.counted:s.older)(Math.round(a.at(-1).there[ee]).toLocaleString("en-US"),x(Ot),x(1))),waited:Ae(s.waits[t])}}const bn=(e,t="div")=>[...new Set(e)].map(o=>`<${t}>${o}</${t}>`).join("");function fr(e,t){const o=Ct.flatMap((n,s)=>Cn.map((a,r)=>Un(e,s,r,t)));return{verdict:bn(o.map(n=>n.say)),dots:bn(o.map(n=>n.dots))}}const ks=(e,t,o)=>`<div class="place"><div id="${e}">${t}</div><div class="room" id="${e}-room" aria-hidden="true">${o}</div></div>`,fo=6,Xt=1,Md=e=>{const t=ie[e].hide,o=Un(e,fo,Xt),n=fr(e);return`
<section class="hide" id="hidden">
  <div class="wrap split">
    <div class="ask-it">
      <h2>${t.head}</h2>
      <p class="lead">${t.sub}</p>
      <div class="panel">
        <label for="wait" class="place"><span>${t.put} <b id="waited">${o.waited}</b> ${t.later}</span><span class="room" aria-hidden="true">${bn(t.waits.map(s=>`${t.put} <b>${s}</b> ${t.later}`),"span")}</span></label>
        <input type="range" id="wait" min="0" max="${Ct.length-1}" step="1" value="${fo}" aria-label="${t.wait}" aria-valuetext="${o.waited}">
        <div class="ends small sub" aria-hidden="true"><span>${t.waits[0]}</span><span>${t.waits.at(-1)}</span></div>
        <div class="line-of"><span class="sub" aria-hidden="true">${t.amount}</span><div class="seg three" id="size" role="group" aria-label="${t.amount}" data-at="${Xt}">${t.amounts.map((s,a)=>`<button type="button" data-at="${a}" aria-pressed="${a===Xt}">${s}</button>`).join("")}</div></div>
        <div class="verdict"><p class="sub">${t.ask}</p>${ks("verdict",o.say,n.verdict)}<div class="how-well" aria-hidden="true"><small class="sub">${t.meter}</small><div class="meter" id="meter" data-level="${o.level}"><i></i><i></i><i></i></div></div></div>
      </div>
      <p class="small sub">${t.rule}</p>
    </div>
    <div class="crowd-side">
      ${cr(e,"crowdeyes")}
      <div class="crowd-dots" id="crowd">${o.crowd}</div>
      <div class="place tells"><p class="which">${t.find}</p><div class="sub">${ks("dots",o.dots,n.dots)}</div></div>
      <p class="small sub num" id="counted">${o.counted}</p>
    </div>
  </div>
</section>`},Nd=["open","deposit","approve","others"],vs={width:340,height:362},Id=e=>{const t=ie[e].steps,o=(n,s)=>`<picture><source srcset="./shots/${e}-${n}-dark.webp" media="(prefers-color-scheme: dark)"><img src="./shots/${e}-${n}.webp" width="${vs.width}" height="${vs.height}" loading="lazy" decoding="async" alt="${X(s)}"></picture>`;return`
<section class="steps" id="how">
  <div class="wrap"><div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div></div>
  <ol class="pieces wrap">${t.list.map(([n,s],a)=>`<li><div><h3><i aria-hidden="true">${a+1}</i>${n}</h3><p>${s}</p></div>${o(Nd[a],t.alt[a])}</li>`).join("")}</ol>
  <div class="wrap"><p class="care">${$e("alert",24)}<span>${t.care}</span></p></div>
</section>`},Od=e=>{const t=ie[e].who,o=yo(ie[e].paper.hidden,7),n=r=>r==="#"?o:r,s=(r,i)=>`<a href="${Ge}/${r}" rel="noopener" target="_blank">${i}${$e("out",15)}</a>`,a=`<div class="cards">
      <div class="proof"><h3>${t.prove}</h3><p>${t.proveSub}</p><p>${s("blob/HEAD/scripts/prove-server.ts",t.proof.test)}${s("actions/workflows/checks.yml",t.proof.runs)}</p></div>
      <div class="cases"><h3>${t.cases.head}</h3><dl>${t.cases.list.map(([r,i])=>`<div><dt>${r}</dt><dd>${i}</dd></div>`).join("")}</dl><p>${t.cases.end}</p></div>
    </div>`;return`
<section class="who" id="who">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    ${a}
    <table><thead><tr><td><small>${t.sees}</small></td>${t.cols.map(r=>`<th scope="col">${r}</th>`).join("")}</tr></thead>
    <tbody>${t.rows.map(([r,i,...c],l)=>`<tr><th scope="row">${r}<small>${i}</small><small class="spend">${t.cols[3]}: <b>${c[3]}</b></small></th>${c.map((d,y)=>`<td>${l===0&&y===3?`<b class="mine">${d}</b>`:n(d)}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <div class="broken" id="broken"><h3>${t.broken.head}</h3><dl>${t.broken.list.map(([r,i])=>`<div><dt>${r}</dt><dd>${i}</dd></div>`).join("")}</dl></div>
    <details class="asked" id="keeps"><summary>${t.keepsHead}${$e("plus",22)}</summary><p>${t.keeps}</p></details>
  </div>
</section>`},br={symbol:"PEPE",pct:$a.stopLossPct+2},yr=(e,t)=>{const o=ie[e].first;return Ae(t?o.fall(X(fe(ct(t.symbol,e))),t.pct):o.chat)+$e("up",18)},Ed=e=>{const t=ie[e].first,o=Ao[e],n=[[t.now,o.stop(ct("PEPE",e),-11.4,10,8.86,10)],[t.yesterday("14:26"),o.alertHit(ct("TSLAB",e),440,440.6,4.6)],[t.yesterday("09:14"),o.planDue(ct("WBNB",e),5,o.when({every:"day",hour:9,minute:0}),871.2)]],s=a=>a.split(/\n\n+/).slice(0,2).join(`
`);return`<div class="phone"><div>
      <p class="clock" aria-hidden="true">${$e("lock",20)}<time>03:12</time></p>
      <ul class="notes">${n.map(([a,r])=>`<li><span class="who-says">${An(20)}AnomaEASY<time>${a}</time></span><p>${er(s(r),ie[e].paper)}</p></li>`).join("")}</ul>
    </div></div>`},Bd=e=>{const t=ie[e].first;return`
<section class="first">
  <div class="wrap split">
    <div class="says"><h2>${t.head}</h2><p class="lead">${t.sub}</p><button type="button" class="pill" id="fall">${yr(e,br)}</button><p class="small">${t.note}</p></div>
    ${Ed(e)}
  </div>
</section>`},wr=(e,t)=>{const o=ie[e].limits;return Ae((t?o.few:o.fewThen)(Qt(t??Dn(Date.now()),10080,Ot)??0))},Ld=e=>{const t=ie[e].limits;return`
<section class="limits" id="limits">
  <div class="wrap">
    <h2>${t.head}</h2>
    <dl>${t.list.map(([o,n])=>`<div><dt>${o}</dt><dd>${n.replace("#",`<span id="few">${wr(e)}</span>`)}</dd></div>`).join("")}</dl>
  </div>
</section>`},Cd=e=>{const t=ie[e].ask;return`
<section class="questions" id="questions">
  <div class="wrap split">
    <div><h2>${t.head}</h2>${Jt("?")}</div>
    <div>${t.list.map(([o,n],s)=>`<details class="asked"${s?"":" open"}><summary>${o}${$e("plus",22)}</summary><p>${n}</p></details>`).join("")}<button type="button" class="else" id="askbot">${t.bot}${$e("up",20)}</button><a class="else" href="${Ge}/issues" rel="noopener" target="_blank">${t.else}${$e("out",20)}</a></div>
  </div>
</section>`},Dd=(e,t)=>{const o=ie[e];return`
<footer class="end night">
  <div class="wrap">
    <h2>${o.end.head}</h2>
    <div class="last"><div><p class="lead">${o.end.sub}</p><div class="ways">${lr(e,t)}</div></div>${Ln(e,{...dr,note:""})}</div>
    <div class="fine small"><p>${o.end.unofficial} ${o.end.entry}</p><p><a href="${Ge}">${o.source}</a><a href="${Ge}/blob/HEAD/LICENSE">${o.end.licence}</a><a href="./licences.txt">${o.end.others}</a></p></div>
  </div>
</footer>`},Ud=(e,t)=>Ae(`<a class="strip gone" id="have" href="./app/"><span>${ie[e].wallet.have}</span><b>${ie[e].wallet.open}${$e("chev",16)}</b></a>`+kd(e,t)+`<main>${Sd(e,t)}${gd(e)}${Id(e)}${Md(e)}${Bd(e)}${Od(e)}${Ld(e)}${Cd(e)}</main>`+Dd(e,t)),Zt=new sd(Re),Pe=1,qo=e=>`<span class="t">${Ae(X(e))}</span>`,No=matchMedia("(prefers-reduced-motion: reduce)");class jd{made=new rd;last=new Map;example=new Set;pushed=new Map;reached=!1;get kind(){return this.example.size?"made":this.reached||this.last.size?"live":"none"}async warm(){const t=await Zt.prices(Re.tokens.map(o=>o.symbol)).catch(()=>({}));this.reached=Object.keys(t).length>0}coinAt=t=>Zt.coinAt(t);push(t,o){this.pushed.set(t,(this.pushed.get(t)??1)*o)}get told(){return Object.fromEntries([...this.last].map(([t,o])=>[t,o*(this.pushed.get(t)??1)]))}async prices(t){const o={},n=await Promise.race([Zt.prices(t).catch(()=>o),ot(4e3).then(()=>o)]),s=await this.made.prices(t);for(const r of t)n[r]!==void 0&&!this.example.has(r)?this.last.set(r,n[r]):!this.last.has(r)&&s[r]!==void 0&&(this.example.add(r),this.last.set(r,s[r]));const{told:a}=this;return Object.fromEntries(t.flatMap(r=>a[r]===void 0?[]:[[r,a[r]]]))}}const Wd=new Set(["weeks","approve","need","sell","read","others"]);class Fd{constructor(t,o,n,s,a){this.at=t,this.changed=s;const r=a?.used?a:void 0;a&&(a.over=r?"handed":"gone"),this.store=r?.store??new sc,this.prices=r?.prices??new jd,this.pushed=r?.pushed??!1,this.used=r!==void 0,this.looked=r?.looked??!1,this.wished=r?.wished??!1,r&&(this.line=r.line),this.engine=new ed({store:this.store,sealer:{seal:i=>i},chain:Re,prices:this.prices,mode:"practice",crowd:n}),this.engine.see(Pe,o,Intl.DateTimeFormat().resolvedOptions().timeZone),this.engine.setLang(Pe,o);for(const i of[t.log,t.guide,t.chips])i.replaceChildren();r&&this.use()}store;prices;engine;line=Promise.resolve();waiting=0;pushed;over;last=0;typed=[];used;warned=!1;looked;early;wished;next;enough;get lang(){return this.store.user(Pe).lang??"en"}get book(){return this.store.user(Pe).practice}get rates(){return this.prices.told}async start(){this.prices.warm().then(()=>this.steady(()=>this.tell())),this.own("/start"),await this.inTurn(()=>this.answer(async()=>[...await this.engine.onStart(Pe,"practice"),...await this.anew()],!1))}async anew(){const t=[];for(const o of this.open())await this.engine.onButton(Pe,`no:${o.id}`),t.push(...await this.engine.onButton(Pe,xt(this.store.user(Pe),o)));return t}stop(){this.over="gone"}async say(t){const o=t.trim();if(!o)return;const n=this.own(o);await this.inTurn(()=>this.answer(async()=>{const s=await this.engine.onText(Pe,o,this.typed.push(n)-1);for(const{wipe:a,wipeAlso:r=[]}of s)if(a)for(const i of[n,...r.map(c=>this.typed[c])])i?.remove();return s}))}async pick(t){this.own(fe(He(t,this.lang))),await this.inTurn(()=>this.answer(async()=>(await this.engine.onButton(Pe,`buy:c:${t}`)).map(o=>({...o,edit:!1}))))}get falls(){if(!(this.pushed||this.store.user(Pe).rules.stopLossPct===null))return this.canFall()??br}async drop(){const t=this.canFall();if(t)return this.push(t);if(!this.falls)return;const o=this.wished&&this.waiting>0;if(this.wished=!0,!o&&!this.open().length)return this.say(ie[this.lang].chat.first[0]);this.steady(()=>this.suggest(!1))}others(){this.looked=!0,this.steady(()=>this.suggest(!1))}async tick(){this.waiting||await this.inTurn(()=>this.look())}inTurn(t){return this.waiting++,this.line=this.line.then(()=>this.over==="gone"?void 0:t()).catch(o=>console.error(o)).finally(()=>this.waiting--)}async look(){const t=await this.engine.tick().catch(n=>(console.error(n),[]));if(this.over||!t.length)return;const o=this.steady(()=>t.map(({reply:n,told:s})=>{const{text:a,explains:r}=dc(this.store.user(Pe),n.text);r&&this.store.update(Pe,c=>c.coverTold=!0);const i=this.put({...n,text:a});return s(),i}));this.after(!1,o)}use(){this.used=!0;for(const t of[this.at.log,this.at.guide])t.ariaLive="polite"}own(t){t!=="/start"&&this.use();const o=document.createElement("div");return o.className="m me come",o.innerHTML=qo(t),this.show(this.add(o)),o}aside(t){const o=document.createElement("p");return o.className="aside come",o.innerHTML=qo(t),this.add(o)}add(t){const{log:o}=this.at;for(o.append(t);o.children.length>60;)o.firstElementChild.remove();return t}steady(t){const{log:o}=this.at,n=o.scrollTop,s=t();return o.scrollTop<n&&(o.scrollTop=n),s}show(t){const{log:o}=this.at,n=o.children.length<3,s=t.offsetHeight>o.clientHeight-80&&!t.querySelector(".go");o.scrollTo({top:n?0:s?t.offsetTop-o.offsetTop-26:o.scrollHeight,behavior:n||No.matches?"instant":"smooth"})}swap(t,o){const n=t.contains(document.activeElement),s=o();n&&s.querySelector("button")?.focus({preventScroll:!0})}async answer(t,o=!0,n){const s=document.createElement("div");!n&&o&&(s.className="m bot typing",s.setAttribute("aria-label",ie[this.lang].chat.typing),s.innerHTML="<i></i><i></i><i></i>",this.show(this.add(s)));let a=[];try{[a]=await Promise.all([t(),o?ot(n?160:420):void 0])}catch(r){console.error(r),a=[{text:ie[this.lang].chat.failed}]}if(this.over)return s.remove();this.after(!0,this.steady(()=>(s.remove(),a.map(r=>this.put({...r,text:Bs(r.text)},r.replaces?this.message(this.store.order(r.replaces)?.messageId):r.edit?n:void 0)))))}message(t){return this.at.log.querySelector(`[data-id="${t}"]`)??void 0}put(t,o){const n=document.createElement("div");n.className="msg come",n.dataset.id=o?.dataset.id??String(++this.last),t.card&&(this.store.updateOrder(t.card,a=>a.messageId=Number(n.dataset.id)),this.early=t.buttons?.flat().find(a=>a.data===$.weeksLater(t.card))?.text);const s=document.createElement("div");s.className="m bot",s.innerHTML=er(t.text,ie[this.lang].paper,!0);for(const a of s.querySelectorAll(".veil"))a.onclick=()=>tr(s);for(const a of s.querySelectorAll(".say"))a.onclick=()=>void this.say(a.dataset.say);return n.append(s),t.buttons?.length&&n.append(this.keys(t.buttons,n)),o?.isConnected?(this.swap(o,()=>(o.replaceWith(n),n)),n):this.add(n)}keys(t,o){const n=document.createElement("div");n.className="keys";for(const s of t){const a=document.createElement("div");for(const r of s){const i=document.createElement("button");i.type="button",i.className=id[r.style??"plain"],i.innerHTML=qo(r.text),i.onclick=()=>{n.dataset.pressed||(n.dataset.pressed="1",this.use(),i.classList.add("pressed"),this.inTurn(()=>this.answer(()=>this.engine.onButton(Pe,r.data??"menu"),!0,o)).then(()=>{delete n.dataset.pressed,i.classList.remove("pressed")}))},a.append(i)}n.append(a)}return n}after(t,o){this.steady(()=>(this.suggest(t),this.tell()));const n=o.find(a=>a.isConnected&&(!a.nextElementSibling||a.nextElementSibling.matches(".aside")));if(n&&this.show(n),this.changed(),!this.wished||this.open().length)return;this.wished=!1;const s=this.canFall();s&&ot(1600).then(()=>this.push(s))}tell(){if(this.over)return;const t=ie[this.lang].chat,{kind:o}=this.prices;this.at.prices.textContent=t.prices[o],!(o!=="made"||this.warned)&&(this.warned=!0,this.aside(t.madeUp))}open(){return this.store.pending(Pe).filter(t=>t.expiresAt>Date.now())}step(){const t=this.open().at(-1);return t?this.wished?"need":t.side==="sell"?"read":this.early?"weeks":"approve":Je(this.book?.trail??[])?this.pushed&&this.book?.positions.some(o=>o.alerted)?"sell":this.looked?this.canFall()?"fall":"look":"others":"order"}suggest(t){const o=ie[this.lang].chat,{chips:n,guide:s}=this.at,a=this.step();t&&a===this.next&&(this.enough=a),this.next=a;const r=a===this.enough?void 0:a,i=r?`<span class="t">${Ae(r==="weeks"?o.guide.weeks(this.early):o.guide[r])}</span>`:"";s.innerHTML=r==="look"?`<a href="#seen">${i}${$e("down",17)}</a>`:r&&Wd.has(r)?i+$e("up",17):i;const c=(y,M,x="")=>{const F=document.createElement("button");return F.type="button",F.innerHTML=Ae(X(y)),F.className=x,F.onclick=M,F},l=y=>c(y,()=>void this.say(y)),d=this.canFall();this.swap(n,()=>{const y=(Je(this.book?.trail??[])?this.pushed?o.fallen:o.traded:o.first).map(l);return d&&y.unshift(c(o.fall(this.nameOf(d),d.pct),()=>void this.push(d),"special")),(r==="order"||r==="fall")&&y[0]?.classList.add("now"),n.replaceChildren(...y),n}),n.scrollLeft=0}nameOf(t){return fe(He(t.symbol,this.lang))}canFall(){if(this.pushed)return;const t=this.store.user(Pe),o=[...t.practice?.positions??[]].reverse().find(n=>!n.alerted&&n.cost>0);if(!(!o||t.rules.stopLossPct===null))return{symbol:o.symbol,pct:Math.round(t.rules.stopLossPct+2)}}push(t){return this.inTurn(async()=>{const o=this.book?.positions.find(s=>s.symbol===t.symbol),n=(await this.prices.prices([t.symbol]))[t.symbol];this.over||this.pushed||!o||n===void 0||(this.pushed=!0,this.prices.push(t.symbol,(1-t.pct/100)*o.cost/(o.amount*n)),this.after(!0,[this.aside(ie[this.lang].chat.fell(this.nameOf(t),t.pct))]),await ot(700),this.over||await this.look())})}}const Rd={USDT:.1,USDC:.1,USD1:.1,USDe:.1,WBNB:2e-4},Hd=e=>et(e.symbol)||e.amount>0&&e.amount>=(Rd[e.symbol]??0),As=6,Ye=3,qd=3,Yd=15921452,_d=64,zd=8,yt=e=>`0x${e.toString(16)}`,yn=(e,t,o)=>({method:"eth_call",params:[{to:vt,data:Vs([[vt,Ks],[vt,yi+_e(e)],...t.map(n=>Gs(n.address,e))])},o==="latest"?o:yt(o)]});function wn(e,t){const{block:o,said:n}=Qs(e,t.length+2),[s=0n,a=0n,...r]=n.map(i=>BigInt(`0x${i||0}`));return{block:o,at:Number(s)*1e3,units:new Map(t.map((i,c)=>[i,(r[c]??0n)+(i.symbol==="WBNB"?a:0n)]))}}function gr(e){const t=o=>e.filter(n=>n.gave===o&&Hd(n.leg)).map(n=>n.leg);return{paid:t(!0),got:t(!1)}}const Ss=(e,t)=>gr([...t.units].flatMap(([o,n])=>{const s=n-(e.units.get(o)??n);return s?[{gave:s<0n,leg:{symbol:o.symbol,amount:Nt(s<0n?-s:s,o)}}]:[]}));function Kd({from:e,to:t},o,n){const[s,a]=[Math.log(n-t+1),Math.log(n-e+1)],r=new Set([Math.floor((e+t)/2)]);for(let i=1;i<o;i++){const c=n+1-Math.round(Math.exp(s+(a-s)*i/o));c>e&&c<t&&r.add(c)}return[...r].sort((i,c)=>c-i)}async function Yo(e,t,{differ:o,look:n,keep:s,many:a,fine:r}){const i=c=>s(c.filter(l=>o(l.was,l.is)).sort((l,d)=>d.to-l.to));for(let c=i(e);;){const l=c.filter(x=>x.to-x.from>r);if(!l.length)return c;const d=l.map(x=>({s:x,blocks:Kd(x,Math.ceil(a/l.length),t)})),y=await n(d.flatMap(x=>x.blocks)),M=d.flatMap(({s:x,blocks:F})=>{let _={block:x.to,so:x.is};return[...F.map(j=>({block:j,so:y.shift()})),{block:x.from,so:x.was}].map(j=>{const J={from:j.block,to:_.block,was:j.so,is:_.so};return _=j,J})});c=i([...c.filter(x=>!l.includes(x)),...M])}}const Gd="0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef",Pt=e=>String(e).toLowerCase(),wt=e=>BigInt(String(e??0));function Vd(e,t){if(!/^\$?([A-Za-z\d-]{1,12}|[\p{Script=Han}\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}\d]{1,12})$/u.test(e))return;const o=n=>n.replace("$","").toLowerCase();return["BNB",...t.tokens.map(n=>n.symbol)].some(n=>o(n)===o(e))?void 0:e}function Qd(e){const t=String(e).slice(2),[o,n]=t.length>64?[128,Number(BigInt(`0x${t.slice(64,128)}`))*2]:[0,64],s=(t.slice(o,o+Math.min(n,200)).match(/../g)??[]).map(a=>parseInt(a,16));return new TextDecoder().decode(Uint8Array.from(s)).replace(/\0+$/,"")}function Xd(e,t,o){const{timestamp:n,transactions:s}=e,a=s.filter(r=>Pt(r.from)===t).reverse();return a.map(r=>({block:o,at:Number(n)*1e3,hash:String(r.hash),to:Pt(r.to),value:wt(r.value),alone:a.length===1}))}async function Zd(e,t,o,n,s){const a=o.block,r=(u,k)=>u!==k,i=new Map([[0,0],[a,n]]),c=async u=>{const k=(await s(u.map(N=>({method:"eth_getTransactionCount",params:[e,yt(N)]})))).map(Number);return u.forEach((N,w)=>i.set(N,k[w])),k},l=await Yo([{from:0,to:a,was:0,is:n}],a,{differ:r,look:c,keep:u=>u.slice(0,As),many:42,fine:1}),d=new Map,y=async u=>{const k=v=>({method:"eth_call",params:[{to:u,data:v},"latest"]}),[N,w]=await s([k("0x95d89b41"),k("0x313ce567")]).catch(()=>[]);return Number(w)<=36?{name:Vd(Qd(N),t),decimals:Number(w)}:{decimals:0}};async function M(u){if(!u.length)return[];const k=await s(u.flatMap(N=>[{method:"eth_getTransactionReceipt",params:[N.hash]},...[N.block-1,N.block].map(w=>({method:"eth_getBalance",params:[e,yt(w)]}))]));return Promise.all(u.map(async({at:N,to:w,value:v,alone:T},g)=>{const[A,P,C]=k.slice(3*g);if(Number(A.status)!==1)return{at:N,paid:[],got:[]};const Q=new Map;for(const{address:K,topics:V,data:m}of A.logs){if(V[0]!==Gd||!/^0x[\da-f]{64}$/i.test(m))continue;const[O,I]=[1,2].map(Z=>`0x${Pt(V[Z]).slice(26)}`),R=(I===e?1n:0n)-(O===e?1n:0n);Q.set(Pt(K),(Q.get(Pt(K))??0n)+R*BigInt(m))}const E=t.tokens.find(K=>K.symbol==="WBNB").address.toLowerCase();w!==E&&Q.set(E,(Q.get(E)??0n)-v+(T?wt(C)-wt(P)+v+wt(A.gasUsed)*wt(A.effectiveGasPrice):0n));const p=K=>t.tokens.find(V=>V.address.toLowerCase()===K),U=[...Q].filter(([,K])=>K!==0n),h=U.flatMap(([K,V])=>{const m=p(K);return m?[{gave:V<0n,leg:{symbol:m.symbol,amount:Nt(V<0n?-V:V,m)}}]:[]}),W=[!0,!1].flatMap(K=>U.filter(([V,m])=>!p(V)&&m<0n===K).map(async([V,m],O)=>{const{name:I,decimals:R}=O<qd?await(d.get(V)??d.set(V,y(V)).get(V)):{name:void 0,decimals:0},Z=Nt(K?-m:m,{decimals:R});return{gave:K,leg:I&&Z<1e15?{symbol:I,amount:Z}:{symbol:V,amount:0}}}));return{at:N,...gr([...h,...await Promise.all(W)])}}))}async function x(){const u=[];let k=0;for(const N of[l.slice(0,Ye),l.slice(Ye)]){if(!N.length||u.filter(T=>T.paid.length).length>=Ye)break;const v=(await s(N.map(T=>({method:"eth_getBlockByNumber",params:[yt(T.to),!0]})))).flatMap((T,g)=>Xd(T,e,N[g].to)).slice(0,As);u.push(...await M(v)),k+=v.length}return{read:k,deeds:u}}async function F(){const u=new Map;for(const[q,E]of i){const p=u.get(E)??{from:q,to:q};u.set(E,{from:Math.min(p.from,q),to:Math.max(p.to,q)})}const k=[...u.values()].map(q=>({...q,from:Math.max(q.from,Yd)})).filter(q=>q.to>q.from).sort((q,E)=>E.to-q.to).slice(0,16),N=new Map([[a,o]]),w=async q=>{const E=[...new Set(q.flatMap(p=>[p.to,p.from]))].filter(p=>!N.has(p));return E.length&&(await s(E.map(p=>yn(e,t.tokens,p)))).forEach((p,U)=>N.set(E[U],wn(p,t.tokens))),q.map(({from:p,to:U})=>({from:p,to:U,was:N.get(p),is:N.get(U)}))},v=await w(k),T=q=>Ss(q.was,q.is),g=t.tokens.filter(q=>v.map(T).some(E=>[...E.paid,...E.got].some(p=>p.symbol===q.symbol)));let A=!0;const C=await Yo(v,a,{differ:(q,E)=>Object.values(Ss(q,E)).some(p=>p.length>0),look:async q=>(await s(q.map(E=>yn(e,g,E)))).map(E=>wn(E,g)),keep:q=>{let[E,p]=[0,0];const U=q.filter(h=>T(h).paid.length?E++<Ye||p<Ye:p++<Ye).slice(0,zd);return A&&=U.length===q.length,U},many:24,fine:_d}),Q=(await w(C)).map(q=>({at:q.is.at,...T(q)}));return A&&=Q.every(q=>[...q.paid,...q.got].every(E=>g.some(p=>p.symbol===E.symbol))),A&&=l.reduce((q,E)=>q+E.is-E.was,0)===n&&![...v.at(-1)?.was.units.values()??[]].some(q=>q>0n),{deeds:Q,whole:A}}async function _(){if(!n)return;const u=[...i].sort(([T],[g])=>T-g),[k,N]=[u.findLast(([,T])=>T===0),u.find(([,T])=>T>0)];if(!k||!N)return;const[w]=await Yo([{from:k[0],to:N[0],was:k[1],is:N[1]}],a,{differ:r,look:c,keep:T=>T.slice(-1),many:12,fine:zs});if(!w)return;const[v]=await s([{method:"eth_getBlockByNumber",params:[yt(w.to),!1]}]);return Number(v.timestamp)*1e3}const[{read:j,deeds:J},{deeds:Y,whole:le},z]=await Promise.all([x(),F(),_()]),B=[...J,...Y].sort((u,k)=>k.at-u.at),f=B.filter(u=>u.paid.length).slice(0,Ye),b=B.filter(u=>!u.paid.length&&u.got.length).slice(0,Ye),D=z??(le?b.at(-1)?.at:void 0);return{...D!==void 0&&{since:D},did:f,came:b,...j<n&&{didOf:j},...!le&&{glance:!0}}}function Jd(e){const t=Rs(e),o=/^(0x[\da-f]*|[\da-f]{64})$/i.test(t)?t:e.trim();if(!o)return{is:"nothing"};if(/(^|[^\da-z])(0x)?[\da-f]{64}([^\da-z]|$)/i.test(o))return{is:"key"};const[,n]=/(?:^|[^\da-z])(0x[\da-f]{40})(?![\da-z])/i.exec(o)??[];return n?{is:"address",address:n.toLowerCase()}:o.split(/\s+/).filter(s=>/\p{L}/u.test(s)).length>=12?{is:"words"}:/^[1-9A-HJ-NP-Za-km-z]{150,200}$/.test(t)?{is:"anomapay"}:/^0x[\da-f]*$/i.test(o)?{is:"length"}:/^[\p{L}\p{N}-]+(\.[\p{L}\p{N}-]+)+$/u.test(o)?{is:"name"}:{is:"else"}}const eu=3e4;async function tu(e){for(let t=1;;t++)try{return await e()}catch(o){if(!(o instanceof Ko)||t===4)throw o;await ot(350*t)}}async function ou(e,t,o){const n=l=>({method:l,params:[e,"latest"]}),[s,a,r]=await o([yn(e,t.tokens,"latest"),n("eth_getTransactionCount"),n("eth_getCode")]),i=wn(s,t.tokens),c=[...i.units].filter(([,l])=>l>0n).map(([l,d])=>({symbol:l.symbol,amount:Nt(d,l)}));return{now:i,found:/^0x(ef0100.*)?$/i.test(String(r))?{holds:c,sent:Number(a)}:{holds:c}}}async function nu(e,t,{past:o=!0,first:n,fetchFn:s=(a,r)=>fetch(a,r)}={}){const a=e.toLowerCase();let r;for(const i of[...o?[Bo]:[],...bi])try{const c=F=>i===Bo?tu(()=>Go(i,F,s)):Go(i,F,s),{found:l,now:d}=await ou(a,t,c),{sent:y,holds:M}=l;if(i!==Bo||y===void 0||!y&&!M.length)return l;n?.(l);const x=await Sn(eu,F=>Zd(a,t,d,y,async _=>(F.throwIfAborted(),c(_)))).catch(()=>{});return x?{...l,past:x}:l}catch(c){r=c}throw r}const xs=Re.forwarderAddress.toLowerCase(),Oe=e=>document.getElementById(e);class su{constructor(t,o,n){this.prices=t,this.tryIt=o,this.drawn=n}lang="en";shown=Lt;address="";asked=0;busy=!1;last;own=!1;caption="";begin(t){this.lang=t,this.caption="";const o=Oe("address");o.value=this.address,Oe("find").onsubmit=n=>{n.preventDefault(),this.search(o.value)},o.onfocus=()=>o.select(),o.oninput=()=>this.complain(""),Oe("pot").onclick=()=>{o.value=Re.forwarderAddress,this.search(o.value)},Oe("whose").onclick=n=>{n.target.closest("#tryit")&&this.tryIt()},this.asking(this.busy),this.show(this.shown,this.own)}asking(t){this.busy=t,Oe("go").setAttribute("aria-busy",String(t))}forget(){this.last=void 0,this.own&&this.show(Lt)}traded(t,o,n){const s=(t.trail??[]).filter(l=>l.kind==="trade"&&!!l.paid&&!!l.got).reverse(),[a]=s;if(!a||a.at===this.last&&!this.own)return;this.last=a.at;const r=t.given,i=t.cash+t.positions.reduce((l,d)=>l+d.amount*(o[d.symbol]??0),0),c=[...t.positions.map(({symbol:l,amount:d})=>({symbol:l,amount:d})),{symbol:ee,amount:t.cash}];this.show(l=>md(l,{came:r,trades:s.map(d=>({...d,at:n(d.at)})),holds:c,change:Be((i/r-1)*100)}),!0)}show(t,o=!1,n=!1){this.shown=t,this.own=o;const s=t(this.lang),a=ir(s);this.caption&&(Oe("whose").ariaLive="polite"),a!==this.caption&&(Oe("whose").innerHTML=this.caption=a),Oe("answers").innerHTML=rr(this.lang,s),n||this.drawn()}complain(t){Oe("oops").innerHTML=Ae(t),Oe("address").setAttribute("aria-invalid",String(!!t))}async search(t){const{odd:o}=ie[this.lang].look,n=Oe("address"),s=Jd(t);if(s.is!=="address"){(s.is==="words"||s.is==="key")&&(n.value=""),this.complain(s.is==="length"?o.length(Rs(t).length-2):o[s.is]);return}const{address:a}=s,r=++this.asked;this.complain(""),n.value=this.address=a,matchMedia("(pointer: coarse)").matches&&n.blur(),this.asking(!0);const i=Promise.race([this.prices.prices(Re.tokens.map(x=>x.symbol)),ot(3e3)]).then(x=>x??{},()=>({}));let c=!1;const l=x=>{this.show(x,!1,c);const{top:F,bottom:_}=Oe("find").getBoundingClientRect();!c&&_>0&&F<innerHeight&&Oe("find").scrollIntoView(),c=!0},d=x=>void i.then(F=>r===this.asked&&this.busy&&l(_=>$s(_,a,x,F,!0))),[y,M]=await Promise.all([nu(a,Re,{past:a!==xs,first:d}).catch(()=>{}),i]);r===this.asked&&(this.asking(!1),l(x=>y?(a===xs?yd:$s)(x,a,y,M):wd(x,a)))}}const Xe=document.documentElement,ae=e=>document.getElementById(e),Ts=document.querySelector("meta[name=bot]"),au={on:Ts.content==="yes",link:Ts.dataset.link},$r=new xi(Re),ru={get marks(){return $r.marks??Dn(Date.now())}};let ge=Xe.lang==="ko"?"ko":"en",xe,bo,Dt=fo,gn=Xt,jn=!1;const kr=(e,t=!1)=>{const o=new Date(e);return`${Ie(o.getHours())}:${Ie(o.getMinutes())}${t?`:${Ie(o.getSeconds())}`:""}`},Ps=e=>e?go(e.amount,He(e.symbol,ge)):"";function Wn(e,t){e.dataset.at=t;for(const o of e.querySelectorAll("button"))o.setAttribute("aria-pressed",String(o.dataset.at===t))}function _o(e,t){const o=ae(e);o.onclick=n=>{const s=n.target.closest("button");s&&(Wn(o,s.dataset.at),t(s.dataset.at))}}function $n(e){e&&(xe.others(),iu()),Wn(ae("eyes"),e?"1":"0"),ae("in").classList.toggle("shut",e),ae("own").innerHTML=Ae(ie[ge].hero[e?"shut":"own"]);for(const t of["log","guide","chips","ask"])ae(t).inert=e}function iu(){if(!vr(xe).length)return;const e=ae("slips"),{top:t,bottom:o}=e.getBoundingClientRect();(t<0||o>innerHeight)&&e.scrollIntoView({block:"center",behavior:No.matches?"instant":"smooth"})}function cu(e,t=!0){const o=ie[ge].hero,n=ae("slips"),s=n.querySelector('.twice[data-at="1"] .apart[data-at="0"]');for(s&&Us(s),n.insertAdjacentHTML("beforeend",Ln(ge,{time:kr(e.at,!0),note:t?o.now:"",paid:Ps(e.paid),got:Ps(e.got)}));n.children.length>3;)n.firstElementChild.remove();ae("outcap").innerHTML=Ae(o.outYours),ae("outnote").innerHTML=`<a href="#seen">${Ae(o.found)}${$e("down",16)}</a>`;const a=n.lastElementChild.querySelector("small");setTimeout(()=>a?.remove(),6e4)}document.addEventListener("click",e=>{const t=e.target.closest("button.apart");t&&Gr()&&Us(t)});const vr=e=>(e.book?.trail??[]).filter(t=>t.kind==="trade");function Ms(e){let t;const o=n=>{const s=vr(xe);for(const a of s.slice(t?s.findIndex(r=>r.got===t)+1:0).slice(-3))cu(a,n);t=s.at(-1)?.got};xe=new Fd({log:ae("log"),guide:ae("guide"),chips:ae("chips"),prices:ae("prices")},ge,ru,()=>{o(!0),ae("fall").innerHTML=yr(ge,xe.falls),xe.book&&kn.traded(xe.book,xe.rates,kr)},e),o(!1),xe.start()}function gt(){$n(!1);const e=ae("try");e.tabIndex=-1,e.focus({preventScroll:!0}),ae("in").scrollIntoView()}const kn=new su(Zt,()=>{gt(),xe.say(ie[ge].chat.first[0])},hu);function Ar(e){const t=document.createElement("dialog");t.className="cinema",t.setAttribute("aria-label",ie[ge].film.name),t.innerHTML=$d(ge),t.onclick=n=>{(n.target===t||n.target.closest("button"))&&t.close()},t.onclose=()=>t.remove(),document.body.append(t),t.showModal();const o=t.querySelector("video");o.addEventListener("loadedmetadata",()=>[...o.querySelectorAll("track")].forEach(n=>n.track.mode=n.default?"showing":"disabled"),{once:!0}),e&&o.play().catch(()=>{})}const vn=e=>[...e.querySelectorAll(".all circle")],Sr=e=>getComputedStyle(e).transform,xr=e=>!No.matches&&e.length<=200,Tr=e=>getComputedStyle(document.documentElement).getPropertyValue(e);function lu(e){const t=ae("crowd"),o=vn(t).map(Sr);t.innerHTML=e;const n=vn(t);if(!o.length||!xr(n))return;const s=o.pop();n.forEach((a,r)=>{const i=r===n.length-1?s:o[r];a.animate([i?{transform:i}:{transform:`${a.style.transform} scale(0)`},{}],{duration:350,delay:i?0:Math.min(120,15*(r-o.length)),easing:Tr("--comes"),fill:"backwards"})})}function du(){const e=vn(ae("crowd")).map(t=>({c:t,places:[Sr(t)]}));for(let t=0;t<3;t++){const o=e.map(({c:n})=>n.style.transform);for(const{c:n,places:s}of e)s.push(n.style.transform=o.splice(Math.floor(Math.random()*o.length),1).join(""))}xr(e.map(({c:t})=>t))&&e.forEach(({c:t,places:o})=>t.animate(o.map(n=>({transform:n,easing:Tr("--quick")})),{duration:1050,delay:180,fill:"backwards"}))}let Pr=!1;for(const e of["wheel","touchmove","pointerdown"])addEventListener(e,()=>Pr=!0,{once:!0,passive:!0});function uu(){const e=ae("wait"),t=fo,o=n=>{!e.isConnected||jn||No.matches||(Dt=n,e.value=String(n),Mt(),n<t&&setTimeout(o,620,n+1))};new IntersectionObserver((n,s)=>{n[0]?.isIntersecting&&(s.disconnect(),Pr&&o(0))},{threshold:1}).observe(e)}function zo(){jn=!0,ae("verdict").setAttribute("aria-live","polite")}function Mt(){const e=Un(ge,Dt,gn,bo);ae("waited").textContent=e.waited,ae("wait").setAttribute("aria-valuetext",e.waited),ae("wait").style.setProperty("--at",String(Dt/6)),ae("verdict").innerHTML=e.say,ae("meter").dataset.level=e.level,lu(e.crowd),ae("dots").textContent=e.dots,ae("counted").textContent=e.counted}function Mr(){for(const[e,t]of Object.entries(fr(ge,bo)))ae(`${e}-room`).innerHTML=t;ae("few").textContent=wr(ge,bo)}const Nr=new IntersectionObserver(e=>{for(const t of e)t.isIntersecting&&(t.target.classList.add("draw"),Nr.unobserve(t.target))});function hu(){for(const e of document.querySelectorAll(".answer.hidden, .who tr:last-child, .notes"))Nr.observe(e)}const pu=()=>Hs.get(ni)!==null,Ns=new IntersectionObserver(([e])=>e&&ae("bar").classList.toggle("past",!e.isIntersecting&&e.boundingClientRect.top<innerHeight/2),{rootMargin:"-56px 0px 0px"}),Is=e=>"popover"in e&&e.matches(":popover-open");function Os(e,t){const o=()=>{const[n,s,a]=t?[e.scrollLeft,e.clientWidth,e.scrollWidth]:[e.scrollTop,e.clientHeight,e.scrollHeight];e.classList.toggle("before",n>2),e.classList.toggle("after",n+s<a-2)};e.onscroll=o,new ResizeObserver(o).observe(e),new MutationObserver(o).observe(e,{childList:!0,subtree:!0,attributeFilter:["open"]})}function Ir(){ae("have").classList.toggle("gone",!pu()),Ns.disconnect(),Ns.observe(document.querySelector(".hero .ways")),ae("back").onclick=gt,Os(ae("log"),!1),Os(ae("chips"),!0);const e=ae("links");ae("menu").onclick=()=>e.style.setProperty("--y",`${ae("menu").getBoundingClientRect().bottom+6}px`),e.onclick=()=>{Is(e)&&e.hidePopover()},_o("eyes",n=>$n(n==="1"));for(const n of document.querySelectorAll("a.film"))n.onclick=s=>{s.preventDefault(),Ar(!0)};ae("try").onclick=()=>{ae("in").classList.contains("shut")&&$n(!1)},ae("again").onclick=()=>{ae("slips").innerHTML=fn(ge),ae("outcap").innerHTML=Ae(ie[ge].hero.out),ae("outnote").textContent="",kn.forget(),xe.stop(),Ms()},ae("ask").onsubmit=n=>{n.preventDefault();const s=ae("line");xe.say(s.value),s.value=""},ae("lang").onclick=()=>{ge=ge==="ko"?"en":"ko",Hs.set(si,ge),Or(),ae("lang").focus({preventScroll:!0})};const t=ae("wait");t.value=String(Dt),Wn(ae("size"),String(gn)),jn&&zo(),t.oninput=()=>{zo(),Dt=Number(t.value),Mt()},_o("size",n=>{zo(),gn=Number(n),Mt()}),_o("crowdeyes",n=>{ae("hidden").classList.toggle("others",n==="1"),n==="1"&&du()}),Mt(),Mr(),uu(),ae("fall").onclick=()=>{gt(),xe.drop()},ae("askbot").onclick=()=>{gt(),xe.say(ie[ge].ask.say)};for(const n of document.querySelectorAll(".notes .veil"))n.onclick=()=>tr(n.closest("li"));const o=ae("shelf");for(const n of o.querySelectorAll("[data-coin]"))n.onclick=()=>{Is(o)&&o.hidePopover(),gt(),xe.pick(n.dataset.coin)};kn.begin(ge),Ms(xe)}function Or(){Xe.lang=ge,document.title=ie[ge].title,ae("page").innerHTML=Ud(ge,au),Xe.classList.remove("hold"),Ir()}const mu=9.4;function Er(){Xe.style.fontSize="";const e=innerWidth/mu;parseFloat(getComputedStyle(Xe).fontSize)>e&&(Xe.style.fontSize=`${e}px`)}Er();addEventListener("resize",Er);ai();const Es=matchMedia("(prefers-color-scheme: dark)");Es.addEventListener("change",()=>Xe.dataset.theme=Es.matches?"dark":"light");ge==="en"&&ae("page").childElementCount&&!Cs()?Ir():Or();location.hash==="#film"?Ar(!1):location.hash&&performance.getEntriesByType("navigation").some(e=>e.type==="navigate")&&document.fonts.ready.then(()=>requestAnimationFrame(()=>{const e=document.getElementById(location.hash.slice(1));e instanceof HTMLDetailsElement&&(e.open=!0),e?.scrollIntoView({behavior:"instant"})}));async function Br(){bo=await $r.read(),Mt(),Mr()}const Lr=(e,t)=>setInterval(()=>void(document.hidden||t().catch(()=>{})),e);Br().catch(()=>{});Lr(6e5,Br);Lr(2e4,()=>xe.tick());
