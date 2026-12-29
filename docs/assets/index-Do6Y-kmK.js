(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function n(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(s){if(s.ep)return;s.ep=!0;const a=n(s);fetch(s.href,a)}})();const un=.97,Te=10,Tn=3,Uc=3,Wc=3,pr=30,Fc=360,xt=[1,2,5,10,25,50,100],Rc=["most","number","soon","alone","size","pieces","habit","coin","few","crowd"],Hc=(e,t)=>Math.floor(t/e+1e-9);function _c(e){return e<Te?{level:e?"possible":"easy",clue:"most",able:e}:void 0}function vs(e,t){const n=(o,s)=>({level:o,clue:s,minutes:e,others:t});return e<(t===void 0?Fc:pr)?n("easy","soon"):t===0?n("easy","alone"):t===void 0||t<Te?n("possible","few"):n("hard","crowd")}const mr=.1,jn=e=>e?Math.min(.06,mr/e):.01,fr=1/20,br=.005,As=(e,t,n,o)=>{const s=t===1?br:.001;return e/t>=1-Math.max(s,n)&&e/t<=1+Math.max(s,o)};function ta({amount:e,cash:t,coin:n,withFee:o},s){const a=e/s,r=jn(t),i=[1,.75,.5,.25].find(l=>As(a,l,l===1&&!o?r:0,l<1&&o?r:0)),c=o?r:0;if(i&&!wr(e,c)){if(!(n&&Math.abs(a-1)>br&&gr(e,c)))return{level:"easy",clue:"number",part:i};if(o)return{level:"possible",clue:"number",part:i}}return Math.abs(a-1)<=.1?{level:"possible",clue:"size"}:void 0}const Yc=(e,t)=>As(e.amount/t.amount,1,t.withFee?jn(t.cash):0,e.withFee?jn(e.cash):0);function qc({amount:e,cash:t,coin:n,withFee:o},s,a){const r=jn(t),i=As(e/s,1,Math.min(.06,r*(a+1)),0),c=wr(e,o?r:0)||n&&!o&&gr(e);return i&&!c?{level:"easy",clue:"number",part:"rest"}:void 0}const Do=[10,12,...Array.from({length:18},(e,t)=>15+5*t)],Ss=e=>10**(Math.floor(Math.log10(e))-1),yr=(e,t,n)=>{const o=e/Ss(e);return o>=t*(1+n*fr-1e-9)&&o<=t*(1+n+1e-9)},wr=(e,t=0)=>Do.some(n=>yr(e,n,t)),gr=(e,t=0)=>yr(e,Math.floor(e/Ss(e)/(1+t*fr)+1e-6),t);function oo(e,t,n=!1){if(!(e>0))return 0;const o=Ss(e),s=e/o+1e-9,a=t?n?Math.floor(s):Math.round(s):n?Do.findLast(r=>r<=s):Do.reduce((r,i)=>Math.abs(i-s)<Math.abs(r-s)?i:r);return Number((a*o).toPrecision(2))}const xs=(e,t,n)=>oo(e*Math.min(un,1-(n?mr/n:0)),t,!0),$r=(e,t)=>e>=t*.85,Tt=[5,10,25,50],Z=e=>e.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),zc={lt:"<",gt:">",amp:"&",quot:'"',nbsp:" "},ue=e=>`<tg-spoiler>${e}</tg-spoiler>`,Kc=e=>e.includes("<tg-spoiler>"),kr=e=>e.replace(/<\/?tg-spoiler>/g,""),wn=e=>e.replace(/<br\s*\/?>/g," ").replace(/<[^>]*>/g,"").replace(/&(?:#(\d+)|(\w+));/g,(t,n,o)=>n?String.fromCodePoint(Number(n)):zc[o]??t),Gc={plus:"M12 5v14M5 12h14",minus:"M5 12h14",down:"M12 4v15m0 0 6.5-6.5M12 19l-6.5-6.5",out:"M6 18 18 6m0 0H8.5M18 6v9.5",back:"M15 5l-7 7 7 7",chev:"M9 6l6 6-6 6",dn:"M7 10l5 5 5-5",x:"M6 6l12 12M18 6 6 18",check:"M5 12.5l4.5 4.5L19 7.5",copy:"M9 9h10v10H9zM5 15V5h10",eye:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",blind:"M9.8 5.8A8.7 8.7 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-2.5 3.2M6.2 7.7A15.4 15.4 0 0 0 2.5 12S6 18.5 12 18.5c1.8 0 3.3-.6 4.6-1.4M10.2 10.3a2.5 2.5 0 0 0 3.5 3.5M4 4l16 16",bell:"M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2.2 2.2 0 0 0 4 0",mute:"M8.2 6.4A6 6 0 0 1 18 11v3.5M6.6 8.4A6 6 0 0 0 6 11v5l-1.5 2H16M10 20.5a2.2 2.2 0 0 0 4 0M4 4l16 16",dots:"M5 12h.01M12 12h.01M19 12h.01",set:"M4 7.5h7.5M16.5 7.5H20M4 16.5h3.5M12.5 16.5H20M14 5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM10 14a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",lock:"M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3",key:"M15.5 4a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM12.3 11.7 4.5 19.5M7 17l2.5 2.5M9.6 14.4l2 2",del:"M9 6h11v12H9l-6-6zM12.5 9.5l4 5m0-5-4 5",search:"M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM16 16l4 4",pen:"M5 19l1-4L16.5 4.5l3 3L9 18zM14 7l3 3",alert:"M12 4.5 21 19.5H3zM12 10v4.5M12 17h.01",bang:"M12 4.5v9.5M12 19.5h.01",wait:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4.5l3 2",up:"M12 20V5m0 0-6.5 6.5M12 5l6.5 6.5",again:"M19 12a7 7 0 1 1-2.2-5.1M19 4v4.5h-4.5",play:"M8 5.8v12.4L18 12z",menu:"M4 8.5h16M4 15.5h16",share:"M12 15V4m0 0L8.2 7.8M12 4l3.8 3.8M8 10.5H6V20h12v-9.5h-2",scan:"M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M4 12h16"},na=/^(?:수(?:는|도|만)?|때(?:는|도|만|마다|까지)?|뒤(?:에|로)?|번(?:에|만|째)?|데|지|중|것\S*)[.,]?$/,Vc=(e,t)=>na.test(t)||/24개$/.test(e)&&t.startsWith("단어")||/BNB$/.test(e)&&t.startsWith("Chain")||/^[“‘(]?\p{Script=Hangul}$/u.test(e)&&!na.test(e)&&(e==="만"||!/^\d/.test(t))||/\d$/.test(e)&&/^\p{L}/u.test(t),Qc=7.2,Xc=e=>[...e].reduce((t,n)=>t+(/\p{Script=Hangul}/u.test(n)?.87:/\p{Lu}/u.test(n)?.72:/[\p{Ll}\d]/u.test(n)?.63:.3),0);function Jc(e,t){const[n="",...o]=e.split(" ");let[s,a,r]=[n,n,t?"":n];for(const i of o){const c=Vc(r,i)&&Xc(`${a} ${i}`)<=Qc;s+=`${c?" ":" "}${i}`,a=c?`${a} ${i}`:i,r=i}return s}function Zc(e){const t="<!---->",n=/[\p{Ps}\p{Pe}\p{Pi}\p{Pf}\p{Po}](?=[^ \n])/u;let[o,s]=["",""];for(const[a]of e.matchAll(/[\n -\xff]+|[^\n -\xff]+/g)){const r=a<"Ā",c=r&&n.test(a)||s!==""&&(n.test(s.slice(-1)+a.slice(0,1))||!r&&n.test(s));o+=`${c?t:""}${r?a:a.replace(new RegExp(n,"gu"),`$&${t}`)}`,s=a}return o}let wo;function vr(){if(typeof document>"u")return!1;if(wo===void 0){const e=document.body.appendChild(document.createElement("p"));e.style.cssText="position: absolute; width: 0; word-break: keep-all; overflow-wrap: normal";const t=n=>(e.textContent=n,e.offsetHeight);wo=t("0,0→")>t("0o0→"),e.remove()}return wo}const Ie=e=>e.replace(/(<[^>]*>|^)([^<]+)/g,(t,n,o)=>{const s=Jc(o,n.startsWith("</")).replace(/[”’)%](?=\p{Script=Hangul})|…(?=[\p{L}\d])/gu,"$&⁠");return n+(vr()?Zc(s):s)}),el=(e,t="")=>`<h1${t&&` class="${t}"`} aria-label="${Z(wn(e))}">${e}</h1>`,tl=["chev","dn","out","share"],Pe=(e,t=24,n=!1)=>{const o=n?t/8:Math.min(tl.includes(e)?1.6:2,t/8);return`<svg class="i" viewBox="0 0 24 24" aria-hidden="true" style="--i:${t};stroke-width:${Number((o*24/t).toFixed(2))}"><path d="${Gc[e]}"/></svg>`};function nl(e,t){const n=e.map(({amount:o,level:s,others:a,uncounted:r})=>`<span data-level="${r?"unknown":s}" style="--part:${Math.min(a??0,Te)/Te*100}%">${t?`<b>${a??"–"}</b>`:""}<i></i>$${o}</span>`);return`<span class="sums${t?" large":""}" style="--of:${e.length}" ${t?`role="img" aria-label="${t}"`:'aria-hidden="true"'}>${n.join("")}</span>`}const so=(e,t=9.2)=>`<i class="bar" role="img" aria-label="${e}" style="width:calc(${t}em * var(--zoom, 1))"></i>`,on=(e,t,n="")=>`<div class="kv"${n?` id="${n}"`:""}><span>${e}</span><span>${t}</span></div>`,Un=(e="",t="")=>`<span class="disc${t?` ${t}`:""}" aria-hidden="true">${e?`<i>${e.replace(/\ufe0f/g,"")}</i>`:""}</span>`,ol=(e,t,n,o="")=>`<div class="cap"><span${o&&` data-twin="${Z(wn(o))}"`}>${e}</span><span class="num">${t}</span></div>${n.map(([s,a])=>on(s,a)).join("")}`;function sl(e,{at:t=0,as:n="draw",id:o="",press:s=()=>""}={}){const a=({same:r,whose:i,name:c,who:l},d)=>`<div class="paper${d?" naked":""}"><div class="same" aria-hidden="${d!==t}">${r}</div>
      <button type="button" class="apart" data-at="${d}"${s(d)}${d===t?" disabled":""}><span><span>${i}</span><span>${c}</span></span>${l}</button></div>`;return`<div class="${["twice",n].filter(Boolean).join(" ")}"${o&&` id="${o}"`} data-at="${t}">${e.map(a).join("")}</div>`}const Ar=550;let oa=-Ar;function al(){return performance.now()-oa<Ar?!1:(oa=performance.now(),!0)}function Sr(e){const t=e.closest(".twice"),n=e.dataset.at,o=t.contains(document.activeElement);t.classList.add("swapped"),t.dataset.at=n,t.querySelectorAll(".same").forEach((a,r)=>a.setAttribute("aria-hidden",String(String(r)!==n)));const s=[...t.querySelectorAll(".apart")].find(a=>a!==e);s.disabled=!1,o&&s.focus({preventScroll:!0}),e.disabled=!0,il(t)}const Pn=e=>(e.getAttribute("aria-label")??[...e.childNodes].map(t=>t instanceof Element?` ${Pn(t)} `:t.textContent).join("")).replace(/\s+/g," ").trim();let sa;function rl(e){const t=document.getElementById("aloud");clearTimeout(sa),t.textContent=e,e&&(sa=setTimeout(()=>t.textContent="",5e3))}function il(e){const[t,n]=e.children[Number(e.dataset.at)]?.children??[],[o,s]=n?.children??[];t&&o?.firstElementChild&&s&&rl([...[...t.children].map(Pn),`${Pn(o.firstElementChild)} ${Pn(s)}`].join(". "))}const cl="M12 6h40a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H30L16 60V50h-4a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z",ll="M17 22h30a5 5 0 0 1 5 5v2a5 5 0 0 1-5 5H17a5 5 0 0 1-5-5v-2a5 5 0 0 1 5-5z",Ts=(e=30)=>`<svg viewBox="0 0 64 64" width="${e}" height="${e}" aria-hidden="true"><path d="${cl}" fill="#c4fc50"/><path d="${ll}" fill="#131313"/></svg>`,dl=e=>Array.from(e,t=>t.toString(16).padStart(2,"0")).join(""),xr=e=>dl(crypto.getRandomValues(new Uint8Array(e))),ao=e=>e.replace(/(\.\d*?)0+$/,"$1").replace(/\.$/,""),Ct=e=>{const[t="",n]=e.split(".");return t.replace(/\B(?=(\d{3})+(?!\d))/g,",")+(n===void 0?"":`.${n}`)},hl=new Intl.NumberFormat("en-US",{useGrouping:!1,maximumFractionDigits:18}),Wn=e=>hl.format(e),go=(e,t)=>Math.floor(e*10**t*(1+1e-12))/10**t,De=e=>String(e).padStart(2,"0");function Ue(e){return e>0&&e<.01?ao(e.toFixed(Fn(e,2))):Ct(e.toFixed(2).replace(/\.00$/,""))}function ul(e){return e>0&&e<.01?"<$0.01":`${e<0?"−":""}$${Ct(Math.abs(e).toFixed(2))}`}const Fn=(e,t=4)=>Math.min(18,Math.max(2,t-1-Math.floor(Math.log10(e)))),Tr=e=>e>0&&Number.isFinite(e)?Ct(ao(e.toFixed(Fn(e)))):"0";function et(e){return e>=1e3?Ct(Math.floor(e).toString()):e>=1?Ct(ao(e.toFixed(4))):Tr(e)}const we=e=>Tr(e).replace(/\.\d$/,"$&0"),yt={cash:e=>Ue(go(e,e>0&&e<.01?Fn(e,2):2)),amount:e=>et(e>=1e3||!(e>0)?e:go(e,e>=1?4:Fn(e))),dollars:e=>ul(e>=.01?go(e,2):e)};function _e(e){const t=Ct(ao(Math.abs(e).toFixed(1)));return t==="0"?"0%":`${e>0?"+":"−"}${t}%`}const Pr=e=>e.slice(-12),Rt=e=>`${e.slice(0,e.startsWith("0x")?6:4)}…${e.slice(-4)}`,pl="0x1234567890abcdef1234567890abcdef12345678",Mn={paid:"3 USDT",got:"742,500 PEPE"},Mr=e=>e.replace(/[\s\u200B-\u200D\u2060]/g,""),ml="seed-v1",fl="locked-v1",bl="lang-v1",Rn={get(e){try{return localStorage.getItem(e)}catch{return null}},set(e,t){try{return localStorage.setItem(e,t),!0}catch{return!1}},drop(e){try{localStorage.removeItem(e)}catch{}},dropAccount(e){try{const t=Array.from({length:localStorage.length},(n,o)=>localStorage.key(o));for(const n of t)n.endsWith(`-${Pr(e)}`)&&this.drop(n)}catch{}},read(e){try{return JSON.parse(this.get(e)??"null")}catch{return null}},write(e,t){return this.set(e,JSON.stringify(t))}},aa="crowd-v1",yl={read:()=>Rn.read(aa),write:e=>void Rn.write(aa,e)};function wl(){document.addEventListener("touchstart",()=>{},{passive:!0}),document.addEventListener("click",e=>{const t=e.target.closest("button, a[href]"),n=document.activeElement;t&&t!==n&&!n?.matches("input, textarea")&&t.focus({preventScroll:!0})},!0)}const gl="2026-12-22",$l=[{chain:"bsc",chainId:56,caip2ChainId:"eip155:56",enabled:!0,testnet:!1,protocolAdapterAddress:"0x96F77C57a9fD3C3bD9fa249dEd3D81335BFD053b",trivialLogicVerifyingKey:"f89e46714963f36128f3954890e30e6c85212c3a33c57714664d85741e7cc78e",transferLogicVerifyingKey:"bcab4a348e091a47923a602d09d79077ff8a31f227355c9acdf628b6900db9f3",forwarderAddress:"0x4902fdf89caa9f5957892367fe6ef2fa65daa607",percentageFee:0,feeDiscoveryPk:"02fd2a878febe36d6f57169e690bcaf8a928c677e41c6e6217a605d6a4b89a960d",feeEncryptionPk:"023b99eaf171f57ff084294bdaf344b38b432a33b3e1398d750b3ce37ff3f269dd",feeAuthorityPk:"03686d8de6a67b1a968341f0905262a14390ed15fe3cd162ceb81b3d4fdf47fd5c",feeNullifierKeyCommitment:"74df491f5ab2a755887cb75e4c6d6562d237bd13a9ae72f9539e6cd290de994b",genericCallForwarderAddress:"0xd6809e7fee86a353986ddda268d081559b722bcc",genericCallLogicVerifyingKey:"3f3c5332e8a24ab34a30884f6761e1cb4eca8293f991e5a3a141b8e5a3ccf09f",tokens:[{symbol:"USDC",name:"USD Coin",decimals:18,address:"0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"ETH",name:"Ethereum Token",decimals:18,address:"0x2170ed0880ac9a755fd29b2688956bd959f933f8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USDT",name:"Tether USD",decimals:18,address:"0x55d398326f99059ff775485246999027b3197955",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"XAN",name:"Anoma",decimals:18,address:"0x7427bd9542e64d1ac207a540cfce194b7390a07f",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"XAUM",name:"Matrixdock Gold",decimals:18,address:"0x23ae4fd8e7844cdbc97775496ebd0e8248656028",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WBNB",name:"Wrapped BNB",decimals:18,address:"0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"LINK",name:"Chainlink",decimals:18,address:"0xf8a0bf9cf54bb92f17374d9e9a321e6a111a51bd",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"UNI",name:"Uniswap",decimals:18,address:"0xbf5140a22578168fd562dccf235e5d43a02ce9b1",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"AAVE",name:"Aave",decimals:18,address:"0xfb6115445bff7b52feb98650c87f44907e58f802",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"USDe",name:"Ethena USDe",decimals:18,address:"0x5d3a1ff2b6bab83b63cd9ad0787074081a52ef34",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WLFI",name:"World Liberty Financial",decimals:18,address:"0x47474747477b199288bf72a1d702f7fe0fb1deea",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USD1",name:"World Liberty Financial USD",decimals:18,address:"0x8d0d000ee44948fc98c9b98a4fa4921476f08b0d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"PEPE",name:"Pepe",decimals:18,address:"0x25d887ce7a35172c62febfd67a1856f20faebb00",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"币安人生",name:"BinanceLife",decimals:18,address:"0x924fa68a0fc644485b8df8abfa0a41c2e7744444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"FLOKI",name:"Floki",decimals:9,address:"0xfb5b838b6cfeedc2873ab27866079ac55363d37e",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"CHEEMS",name:"Cheems",decimals:18,address:"0x0df0587216a4a1bb7d5082fdc491d93d2dd4b413",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"$BANANA",name:"Banana For Scale",decimals:18,address:"0x3d4f0513e8a29669b960f9dbca61861548a9a760",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"BABYDOGE",name:"Baby Doge Coin",decimals:9,address:"0xc748673057861a797275cd8a068abb95a902e8de",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"MUBARAK",name:"Mubarak",decimals:18,address:"0x5c85d6c6825ab4032337f11ee92a72df936b46f6",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"TUT",name:"Tutorial",decimals:18,address:"0xcaae2a2f939f51d97cdfa9a86e79e3f085b799f3",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"BROCCOLI",name:"Broccoli",decimals:18,address:"0x6d5ad1592ed9d6d1df9b93c793ab759573ed6714",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"哈基米",name:"Hajimi",decimals:18,address:"0x82ec31d69b3c289e541b50e30681fd1acad24444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"龙虾",name:"Lobster",decimals:18,address:"0xeccbb861c0dda7efd964010085488b69317e4444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"QQQB",name:"Invesqo QQQ",decimals:18,address:"0x205812cdbed920aff76c6580abd681a46d11efc7",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPCXB",name:"SpaceX",decimals:18,address:"0xbe9d156892e55e7154bcd3cb0fea677f9d3103e1",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPYB",name:"S&P 500 ETF",decimals:18,address:"0x7138b48df7d98d7e3cc221bfe7192d0a178182d8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"CRCLB",name:"Circle",decimals:18,address:"0x80f3d493ebce97e343c53d29a137942416b4ffc0",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"MUB",name:"Micron",decimals:18,address:"0xcdf2f3e0fa43c47a6662a91c9e4a7c5f69762699",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"TSLAB",name:"Tesla",decimals:18,address:"0x5b1910eaad6450e50f816082aa078c41f10c292f",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"NVDAB",name:"NVIDIA",decimals:18,address:"0x02fca66c1d1afb4e2a7884261eb00f63598a7436",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SNDKB",name:"Sandisk",decimals:18,address:"0x3ee4df61bd4f867e349beae8bfe07bc31b4850fb",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"MSTRB",name:"Strategy",decimals:18,address:"0xe87afb3076aeb0f9b14e368de8145ae6a2826a14",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"GMEB",name:"GameStop",decimals:18,address:"0x46ceefda28dd7207059ed19b0acdc026955bb15c",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"AAPLB",name:"Apple",decimals:18,address:"0x431a3bee82e2ca41e49895cbece5bb0f76a89b7a",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"BNCB",name:"CEA Industries",decimals:18,address:"0x4902c5ebc598265ed2212b559b042de8a5eeec3f",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"}],settings:{maxResources:50}}],Or={at:gl,configurations:$l},kl="bsc",J="USDT",Ps=Or,vl=Date.parse(Or.at);function Ms(e,t=kl){const n=e.configurations.find(o=>o.chain===t&&o.enabled);if(!n)throw new Error(`AnomaPay does not list network "${t}" as enabled`);return n}const Os=/^0x[0-9a-f]{40}$/i,Al=(e,t)=>e.toLowerCase().replace(/^0x/,"")===t.toLowerCase().replace(/^0x/,""),Sl=e=>typeof e=="string"&&/^[^\s\p{C}:<>&]{1,16}$/u.test(e)&&new TextEncoder().encode(e).length<=24,On=e=>Os.test(e),xl=(e,t)=>e.find(n=>Al(n.address,t)),$t=e=>Os.test(e);function Tl(e){const t=Ms(Ps,e.chain).tokens;return e.tokens.filter(n=>{const o=xl(t,n.address);return!o||!!o.swapProviders.length!=!!n.swapProviders.length})}function Hn(e){return e.tokens.filter(t=>t.swapProviders.length>0)}const Pl=.01;function Is(e){const t=e.tokens.find(n=>n.symbol===J);if(!t)throw new Error(`${J} is not listed on ${e.chain}`);return t}const ra={bnb:"WBNB",비앤비:"WBNB",비엔비:"WBNB",바이낸스코인:"WBNB",binancecoin:"WBNB",이더:"ETH",이더리움:"ETH",ether:"ETH",ethereum:"ETH",테더:"USDT",달러:"USDT",페페:"PEPE",플로키:"FLOKI",베이비도지:"BABYDOGE",침스:"CHEEMS",바나나:"$BANANA",바나나포스케일:"$BANANA",banana:"$BANANA",무바라크:"MUBARAK",브로콜리:"BROCCOLI",튜토리얼:"TUT",하지미:"哈基米",하키미:"哈基米",hajimi:"哈基米",랍스터:"龙虾",lobster:"龙虾",바이낸스라이프:"币安人生",binancelife:"币安人生",금:"XAUM",골드:"XAUM",gold:"XAUM",아노마:"XAN",anoma:"XAN",월드리버티:"WLFI",worldliberty:"WLFI",체인링크:"LINK",링크:"LINK",유니스왑:"UNI",유니:"UNI",에이브:"AAVE",테슬라:"TSLAB",tesla:"TSLAB",엔비디아:"NVDAB",엔비:"NVDAB",nvidia:"NVDAB",애플:"AAPLB",apple:"AAPLB",스페이스x:"SPCXB",스페이스엑스:"SPCXB",spacex:"SPCXB",서클:"CRCLB",써클:"CRCLB",circle:"CRCLB",마이크론:"MUB",micron:"MUB",게임스탑:"GMEB",gamestop:"GMEB",샌디스크:"SNDKB",sandisk:"SNDKB",나스닥:"QQQB",nasdaq:"QQQB",에스앤피:"SPYB",sp500:"SPYB","s&p":"SPYB","s&p500":"SPYB",스트래티지:"MSTRB",마이크로스트래티지:"MSTRB",strategy:"MSTRB",microstrategy:"MSTRB",tsla:"TSLAB",nvda:"NVDAB",aapl:"AAPLB",spcx:"SPCXB",crcl:"CRCLB",mu:"MUB",gme:"GMEB",sndk:"SNDKB",qqq:"QQQB",spy:"SPYB",mstr:"MSTRB",bnc:"BNCB",cea:"BNCB",cea인더스트리:"BNCB"},ro=new Map([["BTC BTCB","bitcoin 비트코인 비트"],["DOGE","dogecoin 도지코인 도지"],["SHIB","shiba shibainu 시바이누 시바"],["SOL","solana 솔라나"],["XRP","ripple 리플"],["ADA","cardano 에이다"],["TRX","tron 트론"],["TON","toncoin 톤코인"],["SUI","수이"],["AVAX","avalanche 아발란체"],["DOT","polkadot 폴카닷"],["LTC","litecoin 라이트코인"],["BCH","bitcoincash 비트코인캐시"],["XLM","stellar 스텔라루멘 스텔라"],["ETC","ethereumclassic 이더리움클래식"],["APT","aptos 앱토스"],["ARB","arbitrum 아비트럼"],["ATOM","cosmos 코스모스"],["HYPE","hyperliquid 하이퍼리퀴드"],["WLD","worldcoin 월드코인"],["CAKE","pancakeswap 팬케이크스왑"],["WIF $WIF","dogwifhat 위프 도그위프햇"],["BONK","봉크"],["PENGU","펭구"],["TRUMP","트럼프코인 트럼프"],["POPCAT","팝캣"],["ASTER","아스터"],["AMZNB AMZN","amazon 아마존"],["GOOGLB GOOGL","google goog alphabet 구글 알파벳"],["MSFTB MSFT","microsoft 마이크로소프트"],["METAB META","facebook 메타 페이스북"],["NFLXB NFLX","netflix 넷플릭스"],["COINB","coinbase 코인베이스"],["PLTRB PLTR","palantir 팔란티어"],["AMDB AMD","에이엠디"],["HOODB HOOD","robinhood 로빈후드"],["INTCB INTC","intel 인텔"]].flatMap(([e,t])=>[...e.replaceAll("$","").toLowerCase().split(" "),...t.split(" ")].map(n=>[n,e.split(" ")]))),ia=e=>ro.has(e.toLowerCase());function _n(e){const t=e.trim().replace(/^\$/,"");if(Os.test(t))return t.toLowerCase();const n=ro.get(t.toLowerCase())?.[0];if(n)return n;if(!(!Sl(t)||!/\p{L}/u.test(t)||/[\p{Script=Hangul}…]/u.test(t)))return/^[a-z\d]{1,6}$/i.test(t)?t.toUpperCase():t}function Ml(e,t){const n=t.split(" "),o=e.tokens.map(s=>s.name.toLowerCase()).filter(s=>s.includes(" ")&&t.toLowerCase().includes(s));for(let s=0;s+1<n.length;s++){const[a,r]=[n[s].toLowerCase().replace(/^[$]/,""),n[s+1].toLowerCase()];[...ro.keys()].some(c=>{const l=a&&c.startsWith(a)?c.slice(a.length):"";return l.length>1&&r.startsWith(l)&&!o.some(d=>d.includes(`${a} ${l}`))&&/^(?:이|가|은|는|도|을|를)?[^a-z\d가-힣]*$/.test(r.slice(l.length))})&&n.splice(s,2,n[s]+n[s+1])}return n.join(" ")}const In=(e,t)=>e.tokens.find(n=>n.symbol.toLowerCase()===t.toLowerCase());function Pt(e,t){const n=t.trim().toLowerCase();if(n)return In(e,n)??In(e,`$${n}`)??In(e,Object.hasOwn(ra,n)&&ra[n]||"")??e.tokens.find(o=>o.address.toLowerCase()===n)??e.tokens.find(o=>o.name.toLowerCase()===n)}function Ir(e,t){const n=t.trim().toLowerCase();return e.tokens.find(o=>o.kind==="bstock"&&o.symbol.toLowerCase()===`${n}b`)??(ro.get(n)??[]).map(o=>In(e,o)).find(Boolean)}const Yn=(e,t)=>Pt(e,t)??Ir(e,t);function Ol(e,t){const n=10n**BigInt(t),o=(e%n).toString().padStart(t,"0").replace(/0+$/,"");return`${e/n}${o?`.${o}`:""}`}const Lt=(e,t)=>Number(Ol(e,t.decimals)),jo=["meme","stock","coin"],Uo={USDT:{emoji:"💵",shelf:"cash"},USDC:{emoji:"💵",shelf:"cash"},USD1:{emoji:"💵",shelf:"cash"},USDe:{emoji:"💵",shelf:"cash"},WBNB:{emoji:"🔶",shelf:"coin",short:"BNB",name:"BNB",ko:"비앤비"},ETH:{emoji:"💎",shelf:"coin",name:"Ethereum",ko:"이더리움"},XAN:{emoji:"🕶️",shelf:"coin",name:"Anoma",ko:"아노마"},XAUM:{emoji:"🥇",shelf:"coin",name:"Gold",ko:"금",named:!0},LINK:{emoji:"🔗",shelf:"coin",name:"Chainlink",ko:"체인링크"},UNI:{emoji:"🦄",shelf:"coin",name:"Uniswap",ko:"유니스왑"},AAVE:{emoji:"👻",shelf:"coin",name:"Aave",ko:"에이브"},WLFI:{emoji:"🦅",shelf:"coin",name:"World Liberty",ko:"월드리버티"},PEPE:{emoji:"🐸",shelf:"meme",name:"Pepe",ko:"페페"},FLOKI:{emoji:"🐕",shelf:"meme",name:"Floki",ko:"플로키"},CHEEMS:{emoji:"🐶",shelf:"meme",name:"Cheems",ko:"침스"},BABYDOGE:{emoji:"🐾",shelf:"meme",name:"Baby Doge",ko:"베이비도지"},$BANANA:{emoji:"🍌",shelf:"meme",short:"BANANA",name:"Banana For Scale",ko:"바나나 포 스케일"},MUBARAK:{emoji:"🌙",shelf:"meme",name:"Mubarak",ko:"무바라크"},TUT:{emoji:"🎓",shelf:"meme",name:"Tutorial",ko:"튜토리얼"},BROCCOLI:{emoji:"🥦",shelf:"meme",name:"Broccoli",ko:"브로콜리"},币安人生:{emoji:"🌴",shelf:"meme",short:"BinanceLife",name:"BinanceLife (币安人生)",ko:"바이낸스라이프"},哈基米:{emoji:"🐱",shelf:"meme",short:"Hajimi",name:"Hajimi (哈基米)",ko:"하지미"},龙虾:{emoji:"🦞",shelf:"meme",short:"Lobster",name:"Lobster (龙虾)",ko:"랍스터"},QQQB:{emoji:"📊",shelf:"stock",name:"Nasdaq 100",ko:"나스닥 100"},SPYB:{emoji:"🏛️",shelf:"stock",name:"S&P 500",ko:"S&P 500"},TSLAB:{emoji:"🚗",shelf:"stock",name:"Tesla",ko:"테슬라"},NVDAB:{emoji:"🎮",shelf:"stock",name:"NVIDIA",ko:"엔비디아"},AAPLB:{emoji:"🍎",shelf:"stock",name:"Apple",ko:"애플"},SPCXB:{emoji:"🚀",shelf:"stock",name:"SpaceX",ko:"스페이스X"},CRCLB:{emoji:"⭕",shelf:"stock",name:"Circle",ko:"서클"},MUB:{emoji:"🧠",shelf:"stock",name:"Micron",ko:"마이크론"},SNDKB:{emoji:"💾",shelf:"stock",name:"Sandisk",ko:"샌디스크",shares:8},MSTRB:{emoji:"🟠",shelf:"stock",name:"Strategy",ko:"스트래티지"},GMEB:{emoji:"🕹️",shelf:"stock",name:"GameStop",ko:"게임스탑"},BNCB:{emoji:"🏦",shelf:"stock",name:"CEA Industries",ko:"CEA 인더스트리"}};function ot(e,t="en",n){if($t(e))return{symbol:e,emoji:"🪙",shelf:"coin",short:Rt(e),name:t==="ko"?"목록에 없는 코인":"a coin that is not on the list",named:!1,shares:1};const o=Object.hasOwn(Uo,e)?Uo[e]:void 0,s=o?.short??e,a=(t==="ko"?o?.ko:void 0)??o?.name??n?.name??e,r=o?.shelf??(n?.kind==="bstock"?"stock":"coin");return{symbol:e,emoji:o?.emoji??"🪙",shelf:r,short:s,name:a,named:o?.named??r==="stock",shares:o?.shares??1}}const Se=e=>e.named?e.name:e.short,io=(e,t,n=t.short)=>$t(t.symbol)?`${t.name} (${t.short})`:`${t.symbol===J?Ue(e):et(e)} ${n}`;function pn(e,t,n="en"){const o=Object.keys(Uo),s=a=>o.includes(a)?o.indexOf(a):o.length;return Hn(e).map(a=>ot(a.symbol,n,a)).filter(a=>a.shelf===t).sort((a,r)=>s(a.symbol)-s(r.symbol))}class Il extends Error{constructor(t){super(`No answer within ${Math.round(t/1e3)} seconds`),this.name="NoAnswer"}}const Ze=e=>new Promise(t=>void setTimeout(t,e));async function co(e,t,n){const o=new AbortController,s=()=>o.abort();let a;const r=new Promise((i,c)=>{a=setTimeout(()=>{c(new Il(e)),s()},e)});try{return await Promise.race([t(o.signal),r])}finally{clearTimeout(a)}}const El=["https://bsc-rpc.publicnode.com","https://bsc-dataseed.bnbchain.org","https://bsc-dataseed1.binance.org"],$o="https://bnb-mainnet.g.alchemy.com/public",Wo=["https://bsc.rpc.sentio.xyz","https://bsc.api.pocket.network"],Mt=192e3;class Es extends Error{}async function Er(e,t,n,o){return co(o,async s=>{const a=JSON.stringify(t.map((i,c)=>({jsonrpc:"2.0",id:c,...i}))),r=await n(e,{method:"POST",headers:{"content-type":"application/json"},body:a,signal:s});if(r.status===429)throw new Es("a node refused: 429");if(!r.ok)throw new Error(`a node refused: ${r.status}`);return[await r.json()].flat()})}async function Fo(e,t,n){const o=await Er(e,t,n,8e3),s=o.find(a=>a?.error&&(a.error.code===429||/rate.limit|header not found/i.test(String(a.error.message))));if(s)throw new Es(s.error.message);return t.map((a,r)=>{const i=o.find(c=>c?.id===r);if(!i?.result)throw new Error(i?.error?.message??"a node left an answer out");return i.result})}async function Nl(e,t,n){const o=await Er(e,t,n,4e3);return t.map((s,a)=>o.find(r=>r?.id===a)?.result??void 0)}const Nr="0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef",sn="0xcA11bde05977b3631167028862bE2a173976CA11",Br="0f28c97d",Bl="4d2301cc",qe=e=>(typeof e=="number"?e.toString(16):e.replace(/^0x/,"").toLowerCase()).padStart(64,"0"),Cr=(e,t)=>[e,`70a08231${qe(t)}`];function Lr(e){const t=e.map(([s,a])=>qe(s)+qe(64)+qe(a.length/2)+a.padEnd(Math.ceil(a.length/64)*64,"0"));let n=32*t.length;const o=t.map(s=>{const a=qe(n);return n+=s.length/2,a});return`0x252dba42${qe(32)}${qe(t.length)}${o.join("")}${t.join("")}`}function Dr(e,t){const n=typeof e=="string"?e.slice(2):"",o=a=>{const r=n.slice(a*64,a*64+64);if(!/^[\da-f]{64}$/i.test(r))throw new Error("a node answered with something else");return Number(BigInt(`0x${r}`))};if(o(2)!==t)throw new Error("a node answered with something else");const s=Array.from({length:t},(a,r)=>{const i=3+o(3+r)/32,c=(i+1)*64,l=c+o(i)*2;if(!(l<=n.length))throw new Error("a node answered with something else");return n.slice(c,l)});return{block:o(0),said:s}}const Cl=[{url:Wo[0],most:5},{url:Wo[1],most:50}],Ll=Wo[1],Dl=12,jl=5,ca=500,la=20,Ul=6e3,da=6e4,ha=5,vt=[48e3,12e3,3e3,1e3],Wl=8,Fl=600,Rl=140,jr=120*Mt,Ur=200;function Hl(e,t=1/0){const n=Math.floor((e-Ur)/vt[0]),o=Math.max(1,Math.ceil((e-jr)/vt[0]),Math.min(n-Rl+1,Math.ceil(t/vt[0])));return Array.from({length:Math.max(0,n-o+1)},(s,a)=>(o+a)*vt[0])}function _l(e,t,n){const o=Math.floor(e/n)+1;return Array.from({length:Math.max(0,Math.ceil(t/n)-o)},(s,a)=>(o+a)*n)}const ua=(e,t)=>Array.from({length:Math.ceil(e.length/t)},(n,o)=>e.slice(o*t,(o+1)*t)),Yl=24,ql=3,pa=400,Ns=.2,Ro=e=>e.slice(1).filter((t,n)=>(t.there?.[J]??0)-(e[n].there?.[J]??1/0)>=Ns),ma=36e5;function zl(e,t){const n=e.at(-1);return!n||t-n.at>2*ma?!1:e.findLast(({at:s})=>s<n.at-48*ma)?.total!==n.total}const Wr=(e,t)=>t==="latest"||t%Mt===0?e.tokens:[Is(e)],Kl=(e,t)=>Lr([[e.protocolAdapterAddress,"c44956d1"],[sn,Br],...Wr(e,t).map(n=>Cr(n.address,e.forwarderAddress))]),Ho=(e,t)=>e.block-t.block;function Gl(e,t,n){const o=Wr(t,n),{block:s,said:[a,r,...i]}=Dr(e,2+o.length);if(!a)return{block:s};if(a.length!==64||r?.length!==64)throw new Error("a node answered with something else");const c=d=>d.symbol===J?9:5,l=o.flatMap((d,h)=>i[h]?.length===64?[[d.symbol,Number(Lt(BigInt(`0x${i[h]}`),d).toPrecision(c(d)))]]:[]);return{block:s,mark:{at:+`0x${r}`*1e3,total:+`0x${a}`,there:Object.fromEntries(l)}}}const ko=(e,t)=>e!==void 0&&t!==void 0&&e.mark?.total===t.mark?.total,qn=({mark:e})=>e?.there?.[J],vo=(e,t,n)=>({method:"eth_getLogs",params:[{address:Is(e).address,topics:[Nr,null,`0x${qe(e.forwarderAddress)}`],fromBlock:`0x${t.toString(16)}`,toBlock:`0x${n.toString(16)}`}]});function Vl(e,t,n,o){const s=c=>/^0x0{24}[\da-f]{40}$/i.test(String(c?.topics?.[1]))&&/^0x[\da-f]{64}$/i.test(String(c?.data)),a=e.flat();if(!a.every(s))return;const r=a.map(({topics:c,data:l})=>({from:c[1].slice(26).toLowerCase(),amount:Lt(BigInt(l),Is(t))}));if(r.reduce((c,l)=>c+l.amount,0)<n-.01)return;const i=r.flatMap(({from:c,amount:l})=>qe(c)===qe(t.genericCallForwarderAddress)?[]:[[c.slice(0,8),l]]);return i.length>o?i.sort((c,l)=>c[1]-l[1]).slice(0,o):i}function Ql(e){let t=0;return e.map((n,o)=>{const[s,a]=[n,e[o-1]].map(r=>r?.there?.[J]);return s===void 0?n:(a!==void 0&&s>a&&n.total===e[o-1].total&&(t+=s-a),t?{...n,there:{...n.there,[J]:Number((s-t).toPrecision(9))}}:n)})}const Xl=e=>e.slice(1).flatMap((t,n)=>qn(e[n])!==qn(t)||(t.mark?.total??0)-(e[n].mark?.total??0)>=Wl?[[e[n],t]]:[]);function Jl(e,t){const{of:n,known:o}=e??{},s=r=>r===void 0||Array.isArray(r)&&r.every(i=>Array.isArray(i)&&typeof i[0]=="string"&&Number.isFinite(i[1])),a=r=>Number.isSafeInteger(r?.block)&&(r?.mark===void 0||[r.mark?.at,r.mark?.total,r.mark?.there?.[J]].every(i=>Number.isFinite(i))&&s(r.mark.by));return n===t&&Array.isArray(o)&&o.every(a)?[...o].sort(Ho):[]}const fa=54e4,Zl=36e5;class ed{constructor(t,n={}){this.chain=t,this.o=n,this.fetchFn=n.fetchFn??((o,s)=>fetch(o,s)),this.nodes=n.nodes??Cl,this.now=n.now??Date.now,this.began=this.now()}known=[];of="";last;began;asking;fetchFn;nodes;now;within(t){return this.last&&Math.abs(this.now()-this.last.at)<t?this.last.marks:void 0}get marks(){return this.within(Zl)}get countedAt(){return this.last?.at??this.began}untoldSince(t){const n=this.last&&Ro(this.last.marks).find(o=>o.at>t&&!o.by);return n&&Math.max(n.at,this.began)}async read(){const t=this.within(fa);if(t&&!this.asking)return t;this.asking??=this.count().finally(()=>this.asking=void 0);try{return await this.asking}catch(n){if(this.marks)return this.marks;throw n}}async quietly(){return this.within(fa)?this.read():await this.handed()??this.marks}async handed(){const t=await this.o.first?.().catch(()=>{});if(!t?.length)return;const n={marks:t,at:this.now()};return this.last=n,this.askAgain(n),t}async askAgain(t){for(let n=1;n<ha&&Ro(t.marks).some(o=>!o.by);n++){if(await Ze(da),this.last!==t)return;const o=await this.o.first?.().catch(()=>{});if(this.last!==t)return;o?.length&&(Object.assign(t,{marks:o,at:this.now()}),this.o.onCount?.())}}async count(){const t=await this.handed();if(t)return t;const n=`${this.chain.protocolAdapterAddress} ${this.chain.forwarderAddress}`;this.of!==n&&(this.known=Jl(this.o.keep?.read(),n)),this.of=n;const{found:[o],failure:s}=await this.ask(["latest"],1);if(!o)throw s;if(!o.mark)throw new Error("there is no such contract");this.o.onTime?.(o.mark.at),this.known=this.known.filter(i=>i.block>=o.block-jr&&i.block<o.block),await this.learn(this.news(Hl(o.block,this.known.at(-1)?.block)),o);const a=await this.lookCloser(o),r={marks:[],at:this.now(),now:o};return this.last=r,this.tell(),await co(Ul,()=>this.hearWitness()).catch(()=>{}),r.isOut=!0,this.o.onCount?.(),this.goOn(r,a).catch(()=>{}),r.marks}tell(){const{last:t}=this;if(!t?.now)return;const{now:n}=t;t.marks=Ql([...this.known.filter(o=>o.block<n.block),n].flatMap(o=>o.mark??[])),t.isOut&&this.o.onCount?.()}async lookCloser(t){let n=this.o.closer??Fl,o=!0;for(const s of[t.block-7*Mt,0])for(const a of vt.slice(1)){const r=Xl([...this.known,t]).filter(([,l])=>l.block>s),i=this.news(r.flatMap(([l,d])=>_l(l.block,Math.min(d.block,t.block-Ur+1),a))),c=i.slice(Math.max(0,i.length-n));n-=c.length,o&&=c.length===i.length,await this.learn(c,t)}return o}async goOn(t,n){for(let o=1;o<ha;o++){if(await Ze(da),this.asking||this.last!==t)return;n||(n=await this.lookCloser(t.now),this.tell()),await this.hearWitness()}}async hearWitness(){const t=this.known.slice(1).flatMap((a,r)=>{const i=this.known[r],[c,l]=[(qn(a)??0)-(qn(i)??1/0),(a.mark?.total??0)-(i.mark?.total??0)];return c>=Ns&&l>0&&!a.mark.by&&a.block-i.block<=vt[3]?[{from:i.block,b:a,grown:c,records:l}]:[]}).reverse();let[n,o]=[0,0];const s=async({from:a,b:r,grown:i,records:c})=>{for(let l=0;l<jl&&o<la&&!r.mark.by;l++){l&&await Ze(pa);const d=l<2?[vo(this.chain,a+1,r.block)]:[vo(this.chain,a+1,a+ca),vo(this.chain,a+ca+1,r.block)],h=Vl(await Nl(this.o.witness??Ll,d,this.fetchFn).catch(()=>[void 0]),this.chain,i,c);o=h?0:o+1,h&&(r.mark={...r.mark,by:h},this.known.includes(r)&&this.tell())}};await Promise.all(Array.from({length:Dl},async()=>{for(;n<t.length&&o<la;)await s(t[n++])})),t.length&&this.o.keep?.write({of:this.of,known:this.known})}news(t){return t.filter(n=>{const o=this.known.findIndex(s=>s.block>=n);return this.known[o]?.block!==n&&(n%Mt===0||!ko(this.known[o-1],this.known[o]))})}async learn(t,n){const{found:o,left:s,failure:a}=await this.ask(t);this.known=[...new Map([...o,...this.known].map(i=>[i.block,i])).values()].sort(Ho);const r=[...this.known.filter(i=>i.block!==n.block),n].sort(Ho).every(({mark:i},c,l)=>!l[c-1]?.mark||i&&i.at>l[c-1].mark.at&&i.total>=l[c-1].mark.total);if(this.known=r?this.known.filter((i,c,l)=>i.block%Mt===0||!ko(l[c-1],i)||!ko(i,l[c+1])):[],(o.length||!r)&&this.o.keep?.write({of:this.of,known:this.known}),!r)throw new Error("the counts do not fit together");if(s.length)throw a}async ask(t,n=ql){const o=[];let[s,a]=[t,void 0];const r=i=>async c=>{try{return o.push(...await this.askNode(i,c)),[]}catch(l){return a=l,c}};for(let i=0;i<n&&s.length;i++){i&&await Ze(i*pa);for(const{url:c,most:l}of this.nodes){const d=[];let h=!1;for(const M of ua(ua(s,l),Yl)){const k=h?M:(await Promise.all(M.map(r(c)))).filter(L=>L.length);h||=k.length===M.length,d.push(...k)}s=d.flat()}}return{found:o,left:s,failure:a}}async askNode(t,n){const o=await Fo(t,n.map(s=>({method:"eth_call",params:[{to:sn,data:Kl(this.chain,s)},s==="latest"?s:`0x${s.toString(16)}`]})),this.fetchFn);return n.map((s,a)=>{const r=Gl(o[a],this.chain,s);if(s!=="latest"&&r.block!==s)throw new Error("a node answered for another block");return r})}}function td(e){return/^ko\b/i.test(e??"")?"ko":"en"}const kn=new Map;function Ht(e,t){const n=e+JSON.stringify(t),o=kn.get(n);if(o)return o;kn.size>=1e3&&kn.clear();const s=new Intl.DateTimeFormat(e==="ko"?"ko-KR":"en-US",t);return kn.set(n,s),s}const Fr=(e,t)=>Math.abs(t-e)>300*864e5?{year:"numeric"}:{},ba=e=>e==="ko"?"Asia/Seoul":"UTC",ht="https://github.com/mycyi1994-hash/BinanceHACK",Rr=`${ht}/blob/HEAD/SECURITY.md`,Hr=e=>`https://bscscan.com/tx/${e}`,nd=e=>`https://bscscan.com/address/${e}`,od="https://mycyi1994-hash.github.io/BinanceHACK/",sd=e=>`https://t.me/share/url?url=${encodeURIComponent(od)}&text=${encodeURIComponent(e)}`,Bs=(e,t)=>(e.got?.symbol===t?e.got.amount:0)-(e.paid?.symbol===t?e.paid.amount:0),_r=e=>t=>e.reduce((n,o)=>n+Bs(o,t),0),_o=12e4,Yr=.97;function ad(e,t,n,o){const s=t.there[n]-e.there[n],a=e.total===t.total&&s===0;let[r,i]=[s,-s],c=n===J?t.by:void 0;return o.forEach((l,d)=>{if(l.gone&&t.at>l.at&&e.at<(o[d+1]?.at??1/0)&&([r,i]=[n===J?r:-1/0,-1/0]),l.at<e.at-_o||l.at>t.at+_o)return;const h=Bs(l,n);h>0?r-=h:i+=h,l.kind==="in"&&h>0&&(c=rd(c,h))}),{from:e.at,to:t.at,came:r,left:i,by:c,quiet:a}}function rd(e,t){const n=e?.filter(([,s])=>s>=t*Yr).sort((s,a)=>s[1]-a[1])??[],o=n.find(zr)??n[0];return e?.filter(s=>s!==o)}const qr="",zr=([e])=>e===qr;function id(e,t){const n=new Set(t.map(o=>o.slice(2,10).toLowerCase()));return e.map(o=>o.by?.some(([s])=>n.has(s))?{...o,by:o.by.map(([s,a])=>[n.has(s)?qr:s,a])}:o)}const cd=[1,Tn,Te];function Kr(e,t){const n=new Map,o=s=>{const a=e.filter(r=>r.there?.[s]!==void 0);return a.slice(1).map((r,i)=>ad(a[i],r,s,t))};return(s,a,{symbol:r,amount:i},c="in")=>{const l=n.get(r)??o(r);n.set(r,l);const d=Math.max(i*Yr,r===J?Ns:0),h=q=>{const _=new Set(q.flatMap(B=>B.by?.flatMap(v=>v[1]>=d&&!zr(v)?[v[0]]:[])??[])).size,X=q.filter(B=>!B.by&&B.came>=d).length,V=c==="in"?0:q.filter(B=>B.left>=d).length,te=Math.max(_+X,V);return[r===J?Math.max(_,V):te,te]},M=Math.min(a,e.at(-1)?.at??0),k=l.filter(q=>q.from<M&&q.to>s),L=k.filter(q=>q.from>=s&&q.to<=M||q.quiet);return L.length?h(L):k.length&&k[0].from<=s&&k.at(-1).to>=M?[0,h(k)[1]]:void 0}}function Yo(e,t,n=!1){const o=Kr(e,t);return(...s)=>{const[a,r]=o(...s)??[void 0,0];return a===void 0||!n&&cd.some(i=>a<i&&i<=r)?void 0:a}}const Gr=864e5,Vr=28*Gr,Dt=35,ld=1.5;function Qr(e,t,n,o,s,a){const[r,i]=[t[0],t.at(-1)];if(!r||!i)return;const c=Kr(t,o),l=_=>c(_,i.at,n,s),d=Math.max(r.at,i.at-Vr),h=l(d),M=a===void 0?[0,0]:l(a);if(!h||!M)return;const k=_=>{const X=e-M[_];if(X<=0)return 0;let[V,te]=[-1,t.length];for(;te-V>1;){const B=V+te>>1;(l(t[B].at)?.[_]??0)>=X?V=B:te=B}return V<0?1/0:Math.max(i.at-t[V].at,X*(i.at-d)/h[_])/Gr},[L,q]=[k(0),k(1)];return q<Dt&&q*ld<L?void 0:L}const dd=.1;function hd(e,t,n){const o=e.at(-1);if(!o)return;const s=o.at-Vr,a=Yo(e,n),r=t.flatMap(c=>a(s,o.at,{symbol:J,amount:c})??[]),i=Ro(e).filter(c=>c.at>s);return r.length<t.length||i.filter(c=>!c.by).length>i.length*dd?void 0:r}function ud(e,t,n){const o=new Map,s=a=>{const r=n(a),i=t.map(c=>({at:c.at,by:Bs(c,a)})).filter(c=>c.by);return e.flatMap(({at:c,there:l})=>{const d=l?.[a];if(d===void 0)return[];const h=i.reduce((k,L)=>L.at-_o>c||L.at>c&&L.by<0?k-L.by:k,r),M=d-h;return[{at:c,rest:M<-.01*h?void 0:Math.max(0,M)}]})};return(a,r)=>{const i=o.get(a)??s(a);o.set(a,i);const c=[i.findLast(l=>l.at<=r),i.find(l=>l.at>=r)].flatMap(l=>l?.rest??[]);return c.length?Math.min(...c):void 0}}const Xr=1e3;function Cs(e){const t=[...e].sort((i,c)=>i.at-c.at),n=t.splice(0,Math.max(0,t.length-Xr)),o=i=>n.slice(0,i&&n.indexOf(i)).findLast(c=>c.kind==="in"),s=new Set([o()]),a=new Set([J,...t.map(i=>i.got?.symbol)]);for(const i of[...n].reverse())!i.got||a.has(i.got.symbol)||(a.add(i.got.symbol),s.add(i).add(o(i)));const r=[];for(const i of n){const c=s.has(i)?void 0:r.pop();c?r.push({...c,gone:(c.gone??0)+1+(i.gone??0)}):s.has(i)&&r.push(i)}return[...r,...t]}function gn(e,...t){const n=new Set(t.map(o=>o.hash));return Cs([...(e??[]).filter(o=>!o.hash||!n.has(o.hash)),...t])}function Jr(e,t){const n=new Map(e.map(a=>[a.hash,a])),o=e.at(-Xr)?.at??-1/0,s=(a,r)=>a.paid&&!r.paid||a.got&&!r.got;return t.filter(a=>a.at>o&&(!n.has(a.hash)||s(a,n.get(a.hash))))}const Ye=e=>e.paid?.symbol===J?"buy":"sell",wt=e=>e.findLast(t=>t.kind==="trade"),ut=e=>e.kind==="trade"||e.open!==!1,qo=e=>e.kind!=="trade",Zr=e=>qo(e)&&e.open===void 0,zo=(e,t)=>Math.max(0,Math.round((t.at-e.at)/6e4)),qt=({later:e,tie:t},n)=>({later:e,earlier:n,tie:{minutes:zo(n,e),...t}}),pd=({paid:e,at:t},n)=>{const o=e&&n(e.symbol,t);return o===void 0?void 0:Hc(e.amount,o)},Jt=e=>e.reduce((t,n)=>t+(n?.amount??0),0),Ls=e=>[e.paid,e.got].find(t=>t?.symbol===J),Ds=e=>Ls(e)??e.paid,js=e=>e.kind==="out"?"either":"in",ya=e=>({amount:e.paid.amount,cash:Ls(e)?.amount,coin:e.paid.symbol!==J,withFee:e.withFee});class ei{last={};byCoin={got:new Map,paid:new Map};constructor(t=[]){for(const n of t)this.add(n)}add(t){ut(t)&&(this.last.any=this.last[t.kind]=t);for(const n of["got","paid"]){const o=t[n]?.symbol;if(!o)continue;const s=this.byCoin[n].get(o)??[];s.push(t),this.byCoin[n].set(o,s)}}brought=t=>this.byCoin.got.get(t)??[];gave=t=>this.byCoin.paid.get(t)??[]}function ti(e,t,n,o){const s=[],a=($,p)=>{const j=$.filter(ut);j.length&&s.push({later:e,earlier:j,tie:p})},{any:r,in:i,trade:c}=t.last,l=Ds(e),d=$=>l&&n($.at,e.at,l,js(e));r&&zo(r,e)<pr&&a([r],{level:"easy",clue:"soon",others:d(r)});const h=$=>$&&a([$],vs(zo($,e),d($)));e.kind!=="in"&&h(i),e.kind==="out"&&h(c);const{pieces:M=0}=e;if(i&&M>=Uc&&a([i],{level:"possible",clue:"pieces",pieces:M}),!e.paid)return s;const{symbol:k,amount:L}=e.paid,[q,_]=[t.brought(k),t.gave(k)],X=ya(e),V=_.filter($=>e.got&&$.got?.symbol===e.got.symbol&&Yc(ya($),X));V.length>=Wc&&a(V,{level:"possible",clue:"habit",times:V.length});for(const $ of q){const p=ta(X,$.got.amount);p&&a([$],p)}const te=q.filter($=>$.at>(_.at(-1)?.at??-1/0)),B=ta(X,Jt(te.map($=>$.got)));B&&a(te,B);const v=_.length?qc(X,Jt(q.map($=>$.got))-Jt(_.map($=>$.paid)),_.length):void 0;v&&a([...q,..._],{...v,level:k===J?"possible":"easy"}),k!==J&&a(q,{level:"possible",clue:"coin"});const u=pd(e,o),f=u===void 0?void 0:_c(u);if(f){const $=q.filter(ut),p=w=>w.length>0&&Jt(w.map(P=>P.got))>=Math.min(L,o(k,e.at)),[j,A]=[$.filter(w=>w.kind==="in"),$.filter(w=>w.kind!=="in")],E=[j,...A.map(w=>[w])].filter(p);a((E.length?E:[$].filter(p)).flat(),f)}return s}const md=({tie:e})=>({easy:0,possible:10,hard:20})[e.level]+Rc.indexOf(e.clue),ni=e=>{const t=[];for(const n of e)(t[md(n)]??=[]).push(n);return t.flat()};function fd(e,t,n=()=>{}){const o=new ei,s=ni(e.flatMap(r=>{const i=ut(r)?ti(r,o,t,n):[];return o.add(r),i})),a=new Map(e.map(r=>[r,[]]));for(const r of s)for(const i of[r.later,...r.earlier])a.get(i).push(r);return{links:s,at:a}}const bd=({links:e,at:t},n,o)=>({links:[...e,...o],at:new Map(t).set(n,o)}),zn=({tie:e})=>e.clue==="few"&&e.others===void 0;function yd(e,t,n,o=n){const{links:s,at:a}=n,r=(B,v)=>B.later===v?B.earlier:[B.later],i=B=>B&&qt(B,B.later===t?B.earlier[0]:t),c=({later:B,earlier:v})=>a.get(B).filter(u=>u.later===B&&u.earlier.includes(v)).map(u=>qt(u,v)),l=B=>{const v=new Set(B);for(const u of v)for(const f of a.get(u))if(f.tie.level==="easy")for(const $ of r(f,u))v.add($);return v},d=(B,v=a)=>{const u=[{s:t,left:B,way:[]}],f=new Map([[t,B]]);for(const{s:$,left:p,way:j}of u){if($!==t&&qo($))return j;for(const A of v.get($)){const E=p-{easy:0,possible:1,hard:2}[A.tie.level];if(!(E<0))for(const w of r(A,$))(f.get(w)??-1)>=E||(f.set(w,E),u.push({s:w,left:E,way:[...j,qt(A,w===A.later?$:w)]}))}}},h=l(e.filter(B=>ut(B)&&qo(B))),M=l([t]);if([...M].some(B=>h.has(B)))for(const B of M)h.add(B);const k=new Map;for(const B of s)B.tie.level==="easy"&&h.has(B.later)&&!k.has(B.later)&&k.set(B.later,qt(B,B.earlier[0]));const L=(B,v,u)=>{for(const j of v)j.tie.level!=="hard"&&k.set(j.later,j);const f=new Set([t,...v.flatMap(j=>[j.later,j.earlier])]),$=i(a.get(t).find(j=>j.tie.level==="easy"&&(j.tie.clue==="number"||j.tie.clue==="most"))),p=i(a.get(t).find(j=>j.later===t&&j.tie.clue==="habit"));return{asked:t,level:B,way:v,uncounted:u,clues:k,twin:$,habit:p,more:[...h].filter(j=>j.kind==="trade"&&!f.has(j)).length}},q=d(0);if(q)return L("easy",q);const _=d(1),X=o===n?void 0:d(_?0:1,o.at);if(X){const B=X.map(u=>c(u)[0]),v=B.find((u,f)=>u.tie.level!=="easy"&&u.tie.level!==X[f].tie.level);return L("possible",B,c(v).find(zn))}if(_)return L("possible",_,_.find(zn));const V=[...M].flatMap(B=>a.get(B)).filter(B=>B.tie.clue==="crowd"),[te]=V.sort((B,v)=>B.tie.others-v.tie.others);return te?L("hard",[qt(te,te.earlier[0])]):L("possible",[])}function wd(e,t=[]){const{kind:n,paid:o}=e.asked,s=e.level!=="hard"&&n==="trade"&&o?.symbol===J?t.findLast(r=>r.level==="hard"&&r.amount<o.amount)?.amount:void 0,a=(e.level==="easy"?e.way[0]:e.twin)?.tie;return a?.clue==="number"?{less:s??(a.part===1||a.part==="rest"?!0:void 0)}:{less:s,wait:Us(e)}}const wa=["easy","possible","hard"],Us=({level:e,waited:t})=>t!==void 0&&wa.indexOf(t)>wa.indexOf(e),oi=e=>Us(e)?Ds(e.asked):void 0;function gd(e,t,n,o=Te){const s=e.uncounted?void 0:oi(e);if(!s||!t||o===Te&&e.waited!=="hard")return;const a=n.findLast(r=>ut(r)&&(r.kind==="in"||r.kind==="trade"&&e.asked.kind==="out"));return Qr(o,t,s,n,js(e.asked),a?.at)}function $d(e,t,n,o){const s=ri(e,t,n);return xt.filter(a=>a<=Math.max(o,xt[0])).flatMap(a=>{const r=s({kind:"trade",paid:{symbol:J,amount:a}});return r?.way.length?[{amount:a,level:r.level,others:r.others,waits:Us(r),...r.way[0].tie.clue==="size"&&{asPut:!0},...r.uncounted&&{uncounted:!0}}]:[]})}function si(e){const t=o=>{const s=e.findIndex(a=>!o(a));return(s<0?e.at(-1):e[s-1])?.amount??0},n=t(o=>o.level!=="easy"&&!o.uncounted);return{hard:t(o=>o.level==="hard"),possible:n,all:n===e.at(-1)?.amount,uncounted:e.find(o=>o.amount>n)?.uncounted}}function ai(e){const{hard:t,possible:n}=si(e),o=t||n;return[e.find(s=>s.amount===o),e.find(s=>s.amount>o)]}const vn=(e,t=0)=>e.find(n=>n.waits&&n.amount>=t)?.amount,kd=100*864e5,vd=(e,t,{plan:n,...o}={})=>ri(e,t,o)(n);function ri(e,t,{marks:n,practice:o,guests:s=[],have:a=_r(e)}){const r=Cs(e),i=o?[]:r,[c,l]=n?[Yo(n,i),Yo(n,i,!0)]:[],d=(V,te,B)=>B?.symbol===J?s.filter(v=>v.at>V&&v.at<=te&&v.amount>=B.amount*(1-1e-9)).length*Te:0,h=(V,te,B,v)=>{const u=c?.(V,te,B,v);return d(V,te,B)?Math.max(u??0,d(V,te,B)):u},M=(V,te,B,v)=>Math.max(l?.(V,te,B,v)??0,d(V,te,B)),k=n&&ud(n,i,o?()=>0:a),L=(V,te,B=0)=>{const v=k?.(V,te);return v===void 0||V!==J?v:v+B+Jt(s.map(u=>u.at<=te?{symbol:V,amount:u.amount*Te}:void 0))},q=new ei(r),_=new Map,X=(V,te,B=L)=>{const v=f=>{const $=_.get(f)??fd(r,f,L);return _.set(f,$),$.at.has(V)?$:bd($,V,ni(ti(V,q,te??f,B)))},u=v(h);return yd(r.includes(V)?r:[...r,V],V,u,u.links.some(zn)?v(M):u)};return V=>{const te=r.filter(ut);if(!V&&te.length===0)return;const B=te.slice(te.findLastIndex(N=>N.kind==="in")+1),v=V?void 0:wt(B)??B.at(-1),u=v??{kind:"trade",paid:{symbol:J,amount:xt[0]},...V,at:t},f=X(u),$={...u,at:u.at+kd},p=Te*(Ls(u)?.amount??0),j=v?void 0:X($,()=>Te,N=>L(N,u.at,p)).level,A=[...f.way.flatMap(N=>[N.earlier,N.later]),u].filter(N=>N!==u||v),E=o?[]:["in","out"].filter(N=>A.some(Y=>Y.kind===N&&Zr(Y))),w=r.some(N=>N.kind==="in"&&N.open===!1),P=r.findLast(N=>N.kind==="in"&&N.at<=u.at),C=P&&!f.way.some(N=>N.tie.clue==="soon"&&N.earlier===P)?Math.round((u.at-P.at)/6e4):void 0,b=Ds(u),m=N=>P&&b&&N(P.at,u.at,b,js(u)),I=m(h);return{about:v?v.kind==="trade"?"trade":"payment":"now",unsure:E,within:w,since:C,waited:j,others:I,...I===void 0&&{atLeast:m(M)},...P&&d(P.at,u.at,b)>0&&{joined:!0},...P&&n?.[0]&&P.at<n[0].at&&{partly:!0},...f}}}const Ad=e=>e===1?"once":e===2?"twice":`${e} times`,He=e=>`${Ue(e)} ${J}`,zt=e=>{const[t,n]=e<90?[Math.max(1,e),"minute"]:e<2880?[Math.round(e/60),"hour"]:[Math.round(e/1440),"day"];return`${t} ${n}${t>1?"s":""}`},Kt=e=>e<90?`${Math.max(1,e)}분`:e<2880?`${Math.round(e/60)}시간`:`${Math.round(e/1440)}일`,ii=({earlier:e,later:t})=>t.kind==="out"?"sent":Ye(e)==="buy"&&Ye(t)==="sell"?"sold":"traded",Kn=({unsure:e,level:t})=>t==="hard"||!e.length?void 0:e.length>1?"both":e[0],ci=({partly:e,way:[t]})=>e&&t?.tie.others!==void 0&&(t.tie.clue==="alone"||t.tie.clue==="few"),li=({uncounted:e,way:[t,...n]})=>!n.length&&t&&zn(t)&&t.earlier.kind==="in"?void 0:e,pt=({asked:e},{earlier:t,later:n})=>e!==t&&e!==n,di=e=>[e.way[0],e.uncounted].find(t=>t?.tie.clue==="few"&&!pt(e,t)),Ws=(e,t)=>e.about!=="now"||pt(e,t),lo=({earlier:e,later:t})=>t.kind==="out"?e:t,Fs=({level:e,uncounted:t})=>t?"maybe":e,Fe=e=>e.slice(0,1).toUpperCase()+e.slice(1),En=e=>e.slice(0,1).toLowerCase()+e.slice(1),hi=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],ui=["일요일","월요일","화요일","수요일","목요일","금요일","토요일"],Ko=e=>`${e}${e%10===1&&e!==11?"st":e%10===2&&e!==12?"nd":e%10===3&&e!==13?"rd":"th"}`,Zt=e=>e.kind==="out"?"put in or paid out":"put in",ft=e=>e.kind==="out"?"넣거나 보낸":"넣은",Gt=(e,t)=>{const[{earlier:n,later:o,tie:{others:s,clue:a}},r,i]=[t,t.later.kind==="out",Ws(e,t)],[c,l,d]=pt(e,t)?[`${r?"after":"before"} you ${Ye(lo(t))==="buy"?"bought":"sold"}`,"as much",r?"":"had "]:[i?"in between":n.kind==="trade"?"since your last trade":"since the money went in","this much",i?"":s===1&&!r?"has ":"have "],h=`${d}${Zt(o)} ${l}`;if(s===void 0)return`How ${r?"often":"many"} others ${h} ${c} is not known right now.`;const M=a==="few"?"only ":"";return r?`${Fe(c)}, other users ${h} ${M}${Ad(s)}.`:`${Fe(c)}, ${M}${s} other user${s===1?"":"s"} ${h}.`},Vt=(e,t)=>{const{earlier:n,later:o,tie:{others:s,clue:a}}=t,[r,i]=[o.kind==="out",a==="few"],[c,l]=pt(e,t)?[`앞서 ${Ye(lo(t))==="buy"?"구매":"판매"}${r?"한 뒤로":"하기 전에"}`,"그만큼"]:[Ws(e,t)?"그사이":n.kind==="trade"?"마지막 거래 뒤로":"돈이 들어간 뒤로","이만큼"];return r?`${c} 다른 이용자가 ${l} ${ft(o)} ${s===void 0?"일이 몇 번인지 지금은 알 수 없습니다.":i?`일은 ${s}번뿐입니다.`:`일이 ${s}번 있었습니다.`}`:s===void 0?`${c} ${l} ${ft(o)} 다른 이용자가 몇 명인지 지금은 알 수 없습니다.`:i?`${c} ${l} ${ft(o)} 다른 이용자는 ${s}명뿐입니다.`:`${c} 다른 이용자 ${s}명이 ${l} 넣었습니다.`},ye={tellOthers:"With AnomaEASY you trade on BNB Chain, and your wallet address is not in the public record of the trade. You can try it with pretend money first.",b:{waitCrowd:"Alert me when better hidden",keepSome:"Sell nearly all instead",smaller:e=>`Buy for ${He(e)} instead`,joins:e=>`Let ${Te} others put in ${e===void 0?"as much":`${He(e)} each`}`},joined:`${Te} others have put in as much`,over:{trade:(e,t)=>`Your limit is ${e} per buy, and this one is ${t}.`,day:(e,t,n)=>`Your limit is ${e} per day. You have spent ${t} today, and this buy would make it ${n}.`},later:({side:e,amount:t,share:n})=>e==="buy"?`buy${t===void 0?"":` for ${Ue(t)} ${J}`}`:`sell${n===void 0?"":` ${n>=100?"all":n===50?"half":`${Number(n.toFixed(2))}%`} of it`}`,order:(e,{side:t,amount:n,share:o})=>t==="buy"?`buy ${e}${n===void 0?"":` for ${Ue(n)} ${J}`}`:`sell ${o===void 0?"":`${o>=100?"all":o===50?"half":`${Number(o.toFixed(2))}%`} of your `}${e}`,span:e=>e<.25?"a few hours":e<.75?"about half a day":e<1.5?"about a day":e<20.5?`about ${Math.round(e)} days`:`about ${Math.round(e/7)} weeks`,takes:e=>e>Dt?"At this pace, that takes more than a month. A smaller amount is hidden sooner.":`At a guess, that takes ${ye.span(e)}.`,hardIn:e=>e>Dt?"At this pace, it takes more than a month until it is hard to tell. A smaller amount is hidden sooner.":`It should be hard to tell in ${ye.span(e)}.`,shortened:"Practice is shortened. A real trade takes about a minute.",stock:e=>`A token, not the share itself. Anoma says that ${e===1?"each is backed by one real share, kept by a custodian":"real shares, kept by a custodian, stand behind it"}.${e===1?"":` Going by its contract, one of these stands for ${e} shares.`}`,when:e=>{const t=`${De(e.hour)}:${De(e.minute)}`;return e.every==="day"?`every day around ${t}`:e.every==="week"?`every ${hi[e.weekday??1]} around ${t}`:`every month on the ${Ko(e.monthday??1)} around ${t}`},eye:{able:({paid:e},t,n)=>{const o=e?.symbol===J;return t?`At most ${t} other ${t===1?"person":"people"} can have ${n?"had ":""}${o?`that much ${J}`:"this much of the coin"} in AnomaPay.`:o?`All other users together ${n?"had":"have"} less ${J} than this in AnomaPay.`:`Nobody else ${n?"had":"has"} this much of the coin in AnomaPay.`},tips:{from:"Put money in straight from an exchange. Then even a trade that is easy to link leads only to a deposit, and only the exchange knows whose that is.",wait:"Wait after each deposit until others have put money in, too. Once is enough, not before every trade.",round:"Trade round amounts such as 5, 10, 25 or 50.",small:"Keep amounts small. The smaller they are, the more others put in as much, and the sooner you are hidden.",other:"Do not sell or send exactly what you bought, or exactly half of it.",once:"Put money in at once, not in many small parts. Each deposit stays a piece of its own, and everyone can see how many pieces a trade uses.",vary:"Change the amount now and then. The same coin for the same amount, again and again, shows that it is one person.",common:"Choose coins that other users have in AnomaPay, too.",back:"Never send money back to the wallet it came from."},when:{in:"When you put money in",trade:"When you trade",out:"When you send money out"},upTo:({hard:e,possible:t,all:n,uncounted:o})=>{const s=o?"Anything larger might be easy to link to you.":n?"":"Anything larger is easy to link to you.";return e?[`Up to ${He(e)}, a trade now would be hard to link to you.`,[t>e?`Up to ${He(t)}, it could be narrowed down to a few people.`:"",s].filter(Boolean).join(" ")]:t?[`Up to ${He(t)}, a trade now could be narrowed down to a few people.`,s]:[o?"A trade now might be linked to you.":"A trade now would be easy to link to you.",""]},asPut:e=>`${He(e)} is about as much as you put in, and that is a hint of its own.`,from:"If the money came straight from an exchange, only the exchange knows whose deposit it was.",done:{trade:{easy:"A stranger could easily link your last trade to you.",possible:"A stranger could narrow your last trade down to a few people.",hard:"Going by time and amount, your last trade is hard to link to you.",maybe:"A stranger might be able to link your last trade to you."},payment:{easy:"A stranger could easily link your last payment to your deposit.",possible:"A stranger could narrow your last payment down to a few deposits.",hard:"Going by time and amount, your last payment is hard to link to your deposit.",maybe:"A stranger might be able to link your last payment to your deposit."}},ask:{trade:"Could a stranger link your last trade to you?",payment:"Could a stranger link your last payment to your deposit?"},level:{easy:"Yes, easily.",possible:"They could narrow it down to a few people.",hard:"Hardly, going by time and amount.",maybe:"Possibly."},head:{easy:"Easy to link to you.",possible:"It can be narrowed down to a few people.",hard:"Hard to link to you.",maybe:"It might be linked to you."},still:{easy:"Still easy to link to you.",possible:"Still, it can be narrowed down to a few people.",hard:"Hard to link to you.",maybe:"Still, it might be linked to you."},clue:({earlier:e,later:t,tie:n})=>{const o=e.kind==="in"?"came in":Ye(e)==="buy"?"you bought":"the sale brought";switch(n.clue){case"most":return n.able?`at most ${n.able} other${n.able===1?"":"s"} there could have had this much`:"nobody else there had this much";case"number":return n.part==="rest"?`all that was left ${e.kind==="in"?"of what came in":"after an earlier trade"}`:`${{1:"exactly as much as",.75:"three quarters of what",.5:"half of what",.25:"a quarter of what"}[n.part]} ${o}`;case"size":return`about as much as ${o}`;case"pieces":return`paid with ${n.pieces} pieces of money at once`;case"habit":return`the same coin for the same amount as in ${n.times} earlier trades`;case"coin":return"the same coin as in an earlier trade";default:return`${zt(n.minutes)} after ${{in:"the deposit",trade:"another trade",out:"a payment"}[e.kind]}${n.clue==="alone"?`, and nobody else ${Zt(t)} this much in between`:""}`}},why:(e,t=!1)=>ye.eye.whys(e,t).filter(Boolean).join(" "),whys:(e,t=!1)=>{const n=Kn(e),o=li(e);return[[t?ye.eye.since(e):ye.eye.reason(e),o?Gt(e,o):"",ci(e)?ye.eye.partly:"",e.level==="hard"&&e.habit?`But ${En(ye.eye.habit(e.habit.tie.times))}`:""].filter(Boolean).join(" "),n?ye.eye.inside[n]:""]},habit:e=>`This is the ${Ko(e+1)} time for the same coin and the same amount, so everyone can tell that it is one person.`,partly:"Not all of that time could be counted, so some may be missing.",since:e=>{const{asked:t,about:n,unsure:o,way:[s]}=e,{earlier:a,tie:r}=s,[i,c,l]=[zt(r.minutes),r.clue==="soon"?"only ":"",a.kind==="trade"],d=`you ${Ye(lo(s))==="buy"?"bought":"sold"}`;return`${pt(e,s)?l?`Money was paid out ${i} after ${d}.`:`${Fe(d)} ${i} after the money went in.`:a===t?ye.eye.paidOut(i,o):n!=="now"?`It came ${c}${i} after ${l?"your last trade":"the money went in"}.`:`${l?"Your last trade was":"The money went in"} ${c}${i} ago.`}${r.clue==="crowd"?` ${ye.eye.anyOf(e)}`:""}`},anyOf:e=>`It could ${Ws(e,e.way[0])?"have been":"be"} any of them.`,paidOut:(e,t)=>`${e} later money was paid out${t.includes("out")?"":" to an address"}.`,inside:{in:"If your money came from another AnomaPay account, a stranger cannot see that it came in.",out:"If the money went to another AnomaPay account, a stranger cannot see that it left.",both:"If the money only went between AnomaPay accounts, a stranger cannot see that."},reason:e=>{const{about:t,unsure:n,within:o,way:[s,...a]}=e;if(!s)return o?"Your money came from another AnomaPay account. When it was put into that one cannot be seen from here.":"I have not seen money come in, so I cannot compare.";const{earlier:r,later:i,tie:c}=s,l=t!=="now",d=zt(c.minutes);if(c.clue==="crowd")return`${Gt(e,s)} ${ye.eye.anyOf(e)}`;if(r.kind==="trade"&&i.kind==="out"&&t==="trade")return c.clue==="number"||c.clue==="size"||c.clue==="most"?`What it brought was paid out${n.includes("out")?"":" to an address"} afterwards.`:ye.eye.paidOut(d,n);if(a.length||r.kind!=="in"){const h=`${c.clue==="habit"?"one of those":`that ${r.kind==="in"?"deposit":r.kind==="out"?"payment":Ye(r)==="buy"?"purchase":"sale"}`} ${a.every(M=>M.tie.level==="easy")?"is easy to link to you":e.uncounted&&pt(e,e.uncounted)?"might be linked to you":"can be narrowed down to a few people"}`;return c.clue==="most"?`${ye.eye.able(i,c.able,l)} ${c.able?Fe(h):`So everyone can tell that ${ye.eye.same(s)}, and ${h}`}.`:`It ${l?"was":"would be"} ${ye.eye.clue(s)}, and ${h}.`}switch(c.clue){case"most":return`${ye.eye.able(i,c.able,l)} ${i.paid?.symbol===J?"A smaller amount hides better.":"Waiting does not help against that."}`;case"number":return`It ${l?"took":"would take"} ${ye.eye.clue(s)}. A number like that can be found again, however long you wait.`;case"soon":return l?`It came only ${d} after the money went in.`:`The money went in only ${d} ago.`;case"alone":return l?`It came ${d} after the money went in, and as far as I can count, no other user ${Zt(i)} this much in between.`:`The money went in ${d} ago, and as far as I can count, no other user has ${Zt(i)} this much since.`;case"pieces":return`It ${l?"was":"would be"} ${ye.eye.clue(s)}. Everyone can see how many, and three or more are rare.`;case"few":return Gt(e,s);default:return`It ${l?"was":"would be"} ${ye.eye.clue(s)}, and that is a hint.`}},more:e=>e===1?"One other trade is easy to link to you.":`${e} other trades are easy to link to you.`,same:e=>({sold:"buyer and seller are the same person",traded:"both trades are by the same person",sent:"the payment and that trade are by the same person"})[ii(e)],twin:e=>`${e.tie.clue==="most"?ye.eye.able(e.later,0,!1).slice(0,-1):`This is ${ye.eye.clue(e)}`}, so everyone can tell that ${ye.eye.same(e)}.`,short:e=>{const{level:t,way:n,twin:o}=e,s=o&&t!=="easy"?ye.eye.twin(o):t==="hard"&&e.habit?ye.eye.habit(e.habit.tie.times):"",[a]=n;if(!a)return[s,""];const r=ye.eye.head[Fs(e)];if(t==="hard")return[r,s?`But ${En(s)}`:e.joined?"":Gt(e,a)];const i=di(e);return[r,[ye.eye.provided(e),s||(i?Gt(e,i):ye.eye.brief(a))].filter(Boolean).join(" ")]},provided:e=>{const t=Kn(e);return t?{in:"Only if your money came from an ordinary address.",out:"Only if the money went to an ordinary address.",both:"Only if ordinary addresses were at the other end."}[t]:""},brief:e=>{const{earlier:t,later:n,tie:o}=e;return o.clue==="most"?ye.eye.able(n,o.able,!1):t.kind!=="in"||o.clue==="number"||o.clue==="size"?`${Fe(ye.eye.clue(e))}.`:o.clue==="pieces"?`It is ${ye.eye.clue(e)}, and few do that.`:o.clue==="soon"?`The money went in only ${zt(o.minutes)} ago.`:`No other user has ${Zt(n)} this much since the money went in.`},unreal:({since:e,joined:t}={})=>`If this were real money${t?`, and ${Te} others had put in as much since`:e===void 0?"":`, put in ${zt(e)} ago`}:`,supposed:(e,t)=>`${ye.eye.unreal(t)} ${En(e)}`}},ga=({paid:e},t)=>e?.symbol===J?`다른 이용자들이 AnomaPay에 넣어 둔 ${J}를 다 합쳐도 이보다 ${{now:"적습니다.",then:"적었습니다.",so:"적어서"}[t]}`:`이 코인을 이만큼 가진 다른 이용자가 AnomaPay에 ${{now:"없습니다.",then:"없었습니다.",so:"없어서"}[t]}`,ke={tellOthers:"AnomaEASY로 BNB Chain 코인을 거래하면 지갑 주소가 공개 기록에 남지 않습니다. 가짜 돈으로 먼저 해 볼 수 있습니다.",b:{waitCrowd:"더 잘 숨을 때 알림 받기",keepSome:"대신 거의 전부 판매",smaller:e=>`대신 ${He(e)}로 구매`,joins:e=>e===void 0?`다른 ${Te}명도 이만큼 넣게 하기`:`다른 ${Te}명이 ${He(e)}씩 넣게 하기`},joined:`그사이 다른 ${Te}명이 이만큼 넣었습니다`,over:{trade:(e,t)=>`지금 한도는 한 번에 ${e}인데, 이번 주문은 ${t}입니다.`,day:(e,t,n)=>`지금 한도는 하루에 ${e}입니다. 오늘 이미 ${t}를 썼고, 이번 것까지 하면 ${n}가 됩니다.`},later:({side:e,amount:t,share:n})=>e==="buy"?`${t===void 0?"":`${Ue(t)} ${J}로 `}구매`:`${n===void 0?"":`${n>=100?"전부":n===50?"절반":`${Number(n.toFixed(2))}%`} `}판매`,order:(e,{side:t,amount:n,share:o})=>t==="buy"?`${e}${n===void 0?"":` ${Ue(n)} ${J}어치`} 구매`:`${e}${o===void 0?"":` ${o>=100?"전부":o===50?"절반":`${Number(o.toFixed(2))}%`}`} 판매`,span:e=>e<.25?"몇 시간":e<.75?"12시간쯤":e<1.5?"하루쯤":e<20.5?`${Math.round(e)}일쯤`:`${Math.round(e/7)}주쯤`,takes:e=>e>Dt?"지금 같아서는 한 달 넘게 걸립니다. 금액이 작으면 더 빨리 숨습니다.":`어림잡아 ${ke.span(e)} 걸립니다.`,hardIn:e=>e>Dt?"지금 같아서는 남이 알기 어려워지기까지 한 달 넘게 걸립니다. 금액이 작으면 더 빨리 숨습니다.":`${ke.span(e)} 뒤면 남이 알기 어려워질 것입니다.`,shortened:"연습이라 짧게 줄였습니다. 진짜 거래는 1분쯤 걸립니다.",stock:e=>`주식 그 자체가 아니라 토큰입니다. Anoma의 설명으로는 ${e===1?"토큰마다 진짜 주식 한 주를":"진짜 주식을"} 수탁 기관이 보관합니다.${e===1?"":` 컨트랙트에 따르면 이 토큰 하나가 ${e}주입니다.`}`,when:e=>{const t=`${De(e.hour)}:${De(e.minute)}`;return e.every==="day"?`매일 ${t}쯤`:e.every==="week"?`매주 ${ui[e.weekday??1]} ${t}쯤`:`매달 ${e.monthday??1}일 ${t}쯤`},eye:{able:(e,t,n)=>`${n?"그때 ":""}${t?`AnomaPay에 ${e.paid?.symbol===J?`${J}를`:"이 코인을"} 이만큼 ${n?"가지고 있던":"가진"} 다른 이용자는 많아야 ${t}명입니다.`:ga(e,n?"then":"now")}`,tips:{from:"거래소에서 바로 입금하세요. 그러면 거래가 입금과 이어지더라도, 그 입금이 누구 것인지는 거래소만 압니다.",wait:"입금하면 다른 사람들도 돈을 넣을 때까지 두었다가 거래하세요. 거래할 때마다가 아니라 입금할 때마다 한 번입니다.",round:"5, 10, 25, 50처럼 딱 떨어지는 수로 거래하세요.",small:"금액을 작게 하세요. 작을수록 그만큼 넣는 사람이 많아서 빨리 숨습니다.",other:"팔거나 보낼 때, 산 수량 그대로나 딱 절반은 피하세요.",once:"여러 번 나누지 말고 한 번에 입금하세요. 입금할 때마다 돈 조각이 하나씩 생기고, 거래 하나에 몇 조각을 썼는지는 남에게 보입니다.",vary:"금액을 가끔 바꾸세요. 같은 코인을 같은 금액으로 되풀이하면 같은 사람이라는 것이 드러납니다.",common:"다른 이용자들도 AnomaPay에 가지고 있는 코인을 고르세요.",back:"돈이 온 지갑으로는 되돌려 보내지 마세요."},when:{in:"돈을 넣을 때",trade:"거래할 때",out:"돈을 보낼 때"},upTo:({hard:e,possible:t,all:n,uncounted:o})=>{const s=o?"그보다 크면 누가 했는지 쉽게 알 수도 있습니다.":n?"":"그보다 크면 누가 했는지 쉽게 알 수 있습니다.";return e?[`지금 ${He(e)}까지는 거래해도 누가 했는지 남이 알기 어렵습니다.`,[t>e?`${He(t)}까지는 몇 사람으로 좁힐 수 있습니다.`:"",s].filter(Boolean).join(" ")]:t?[`지금 ${He(t)}까지는 거래해도 남이 몇 사람으로밖에 좁히지 못합니다.`,s]:[o?"지금 거래하면 누가 했는지 남이 알아낼 수도 있습니다.":"지금 거래하면 누가 했는지 남이 쉽게 알 수 있습니다.",""]},asPut:e=>`${He(e)}는 넣은 금액과 비슷해서, 그것만으로도 단서가 됩니다.`,from:"거래소에서 바로 온 돈이라면, 그 입금이 누구 것인지는 거래소만 압니다.",done:{trade:{easy:"마지막 거래는 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"마지막 거래는 누가 했는지 남이 몇 사람으로 좁힐 수 있습니다.",hard:"마지막 거래는 시각과 금액만으로는 누가 했는지 알기 어렵습니다.",maybe:"마지막 거래는 누가 했는지 남이 알아낼 수도 있습니다."},payment:{easy:"마지막 송금은 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"마지막 송금은 누가 했는지 남이 몇 사람으로 좁힐 수 있습니다.",hard:"마지막 송금은 시각과 금액만으로는 누가 했는지 알기 어렵습니다.",maybe:"마지막 송금은 누가 했는지 남이 알아낼 수도 있습니다."}},ask:{trade:"마지막 거래를 누가 했는지 남이 알 수 있을까요?",payment:"마지막 송금을 누가 했는지 남이 알 수 있을까요?"},level:{easy:"네, 쉽게 알 수 있습니다.",possible:"몇 사람으로 좁힐 수 있습니다.",hard:"시각과 금액만으로는 알기 어렵습니다.",maybe:"알아낼 수도 있습니다."},head:{easy:"누군지 남이 쉽게 알 수 있습니다.",possible:"누군지 남이 몇 사람으로 좁힐 수 있습니다.",hard:"누군지 남이 알기 어렵습니다.",maybe:"누군지 남이 알아낼 수도 있습니다."},still:{easy:"그래도 누군지 남이 쉽게 알 수 있습니다.",possible:"그래도 누군지 남이 몇 사람으로 좁힐 수 있습니다.",hard:"누군지 남이 알기 어렵습니다.",maybe:"그래도 누군지 남이 알아낼 수도 있습니다."},clue:({earlier:e,later:t,tie:n})=>{const o=e.kind==="in"?"들어온 금액":Ye(e)==="buy"?"산 수량":"판매 금액",s=o==="산 수량"?"수량":"금액";switch(n.clue){case"most":return n.able?`이만큼 가진 다른 이용자는 많아야 ${n.able}명`:"이만큼 가진 다른 이용자가 없음";case"number":return n.part==="rest"?`${e.kind==="in"?"들어온 금액에서":"앞선 거래 뒤"} 남은 것 전부`:`${o}${{1:" 그대로",.75:"의 4분의 3",.5:"의 딱 절반",.25:"의 4분의 1"}[n.part]}`;case"size":return`${o}과 비슷한 ${s}`;case"pieces":return`돈 조각 ${n.pieces}개를 한 번에 씀`;case"habit":return`앞서 ${n.times}번 거래한 것과 같은 코인, 같은 금액`;case"coin":return"전에 거래한 것과 같은 코인";default:return`${{in:"입금",trade:"다른 거래",out:"송금"}[e.kind]} ${Kt(n.minutes)} 뒤${n.clue==="alone"?`, 그사이 이만큼 ${ft(t)} 다른 사람 없음`:""}`}},why:(e,t=!1)=>ke.eye.whys(e,t).filter(Boolean).join(" "),whys:(e,t=!1)=>{const n=Kn(e),o=li(e);return[[t?ke.eye.since(e):ke.eye.reason(e),o?Vt(e,o):"",ci(e)?ke.eye.partly:"",e.level==="hard"&&e.habit?`다만 ${ke.eye.habit(e.habit.tie.times)}`:""].filter(Boolean).join(" "),n?ke.eye.inside[n]:""]},habit:e=>`같은 코인을 같은 금액으로 거래하는 것이 ${e+1}번째라서, 같은 사람이라는 것은 누구나 알 수 있습니다.`,partly:"그 기간을 전부 셀 수는 없어서, 빠진 것이 있을 수 있습니다.",since:e=>{const{asked:t,about:n,unsure:o,way:[s]}=e,{earlier:a,tie:r}=s,[i,c,l]=[Kt(r.minutes),r.clue==="soon"?"겨우 ":"",a.kind==="trade"],d=Ye(lo(s))==="buy"?"구매":"판매";return`${pt(e,s)?l?`앞서 ${d}하고 ${i} 뒤에 돈이 나갔습니다.`:`앞서 ${d}한 것은 돈이 들어가고 ${i} 뒤였습니다.`:a===t?ke.eye.paidOut(i,o):n!=="now"?`${l?"마지막 거래를 하고":"돈이 들어가고"} ${c}${i} 뒤였습니다.`:`${l?"마지막 거래를 한 지":"돈이 들어간 지"} ${c}${i} 됐습니다.`}${r.clue==="crowd"?` ${ke.eye.anyOf(e)}`:""}`},anyOf:()=>"그중 누구일 수도 있습니다.",paidOut:(e,t)=>`${e} 뒤에${t.includes("out")?"":" 어떤 주소로"} 돈이 나갔습니다.`,inside:{in:"다른 AnomaPay 계좌에서 온 돈이라면, 들어온 것이 남에게 보이지 않습니다.",out:"다른 AnomaPay 계좌로 보낸 돈이라면, 나간 것이 남에게 보이지 않습니다.",both:"AnomaPay 계좌끼리 주고받은 돈이라면 남에게 보이지 않습니다."},reason:e=>{const{about:t,unsure:n,within:o,way:[s,...a]}=e;if(!s)return o?"다른 AnomaPay 계좌에서 온 돈입니다. 그 계좌에 언제 들어갔는지는 여기서 알 수 없습니다.":"들어온 돈을 본 적이 없어서 비교할 수 없습니다.";const{earlier:r,later:i,tie:c}=s,l=t!=="now",d=Kt(c.minutes);if(c.clue==="crowd")return`${Vt(e,s)} ${ke.eye.anyOf(e)}`;if(r.kind==="trade"&&i.kind==="out"&&t==="trade")return c.clue==="number"||c.clue==="size"||c.clue==="most"?`그 거래로 받은 돈이 그 뒤${n.includes("out")?"에":" 어떤 주소로"} 나갔습니다.`:ke.eye.paidOut(d,n);if(a.length||r.kind!=="in"){const h=`${c.clue==="habit"?"그중 한 번은":`그 ${r.kind==="in"?"입금은":r.kind==="out"?"송금은":Ye(r)==="buy"?"구매는":"판매는"}`} 누가 했는지 남이 ${a.every(M=>M.tie.level==="easy")?"쉽게 알 수 있습니다":e.uncounted&&pt(e,e.uncounted)?"알아낼 수도 있습니다":"몇 사람으로 좁힐 수 있습니다"}.`;return c.clue==="most"?`${ke.eye.able(i,c.able,l)} ${c.able?"":`그래서 ${ke.eye.same(s)}은 누구나 알 수 있고, `}${h}`:`${ke.eye.clue(s)}입니다. ${h}`}switch(c.clue){case"most":return`${ke.eye.able(i,c.able,l)} ${i.paid?.symbol===J?"금액을 줄이면 더 잘 숨습니다.":"기다려도 달라지지 않습니다."}`;case"number":return`${ke.eye.clue(s)}입니다. 그런 숫자는 아무리 오래 기다려도 다시 찾아낼 수 있습니다.`;case"soon":return l?`돈이 들어가고 겨우 ${d} 뒤였습니다.`:`돈이 들어간 지 겨우 ${d} 됐습니다.`;case"alone":return l?`돈이 들어가고 ${d} 뒤였는데, 세어 보니 그사이 이만큼 ${ft(i)} 다른 이용자가 없습니다.`:`돈이 들어간 지 ${d} 됐고, 세어 보니 그 뒤로 이만큼 ${ft(i)} 다른 이용자가 없습니다.`;case"pieces":return`돈 조각 ${c.pieces}개를 한 번에 ${l?"썼습니다":"씁니다"}. 몇 개인지는 남에게 보이고, 세 개부터는 드뭅니다.`;case"few":return Vt(e,s);default:return`${ke.eye.clue(s)}이라서 단서가 됩니다.`}},more:e=>`다른 거래 ${e}건은 누가 했는지 남이 쉽게 알 수 있습니다.`,same:e=>({sold:"산 사람과 판 사람이 같다는 것",traded:"두 거래를 같은 사람이 했다는 것",sent:"그 거래를 한 사람이 보냈다는 것"})[ii(e)],twin:e=>{const t=ke.eye.clue(e);return`${e.tie.clue==="most"?ga(e.later,"so"):`${t}${/전부$|그대로$/.test(t)?"라서":"이라서"}`}, ${ke.eye.same(e)}은 누구나 알 수 있습니다.`},short:e=>{const{level:t,way:n,twin:o}=e,s=o&&t!=="easy"?ke.eye.twin(o):t==="hard"&&e.habit?ke.eye.habit(e.habit.tie.times):"",[a]=n;if(!a)return[s,""];const r=ke.eye.head[Fs(e)];if(t==="hard")return[r,s?`다만 ${s}`:e.joined?"":Vt(e,a)];const i=di(e);return[r,[ke.eye.provided(e),s||(i?Vt(e,i):ke.eye.brief(a))].filter(Boolean).join(" ")]},provided:e=>{const t=Kn(e);return t?{in:"보통 주소에서 온 돈일 때만 그렇습니다.",out:"보통 주소로 보낸 돈일 때만 그렇습니다.",both:"보통 주소와 주고받은 돈일 때만 그렇습니다."}[t]:""},brief:e=>{const{earlier:t,later:n,tie:o}=e;return o.clue==="most"?ke.eye.able(n,o.able,!1):t.kind!=="in"||o.clue==="number"||o.clue==="size"?`${ke.eye.clue(e)}입니다.`:o.clue==="pieces"?`돈 조각 ${o.pieces}개를 한 번에 씁니다. 그러는 사람은 드뭅니다.`:o.clue==="soon"?`돈이 들어간 지 ${Kt(o.minutes)}밖에 안 됐습니다.`:`돈이 들어간 뒤로 이만큼 ${ft(n)} 다른 이용자가 없습니다.`},unreal:({since:e,joined:t}={})=>t?`진짜 돈이고, 그 뒤로 다른 ${Te}명이 이만큼 넣었다면:`:`${e===void 0?"":`${Kt(e)} 전에 넣은 `}진짜 돈이라면:`,supposed:(e,t)=>`${ke.eye.unreal(t)} ${e}`}},fe={en:ye,ko:ke},pi={maxPerTrade:100,maxPerDay:300,stopLossPct:10,takeProfitPct:50},Gn={maxPerTrade:[30,50,100,300],maxPerDay:[100,300,500,1e3],stopLossPct:[5,10,20,30],takeProfitPct:[20,50,100,200]},$a=e=>e!==void 0&&Object.hasOwn(Gn,e),mi=(e,t)=>Object.hasOwn(Gn,e)&&(t===null||typeof t=="number"&&t>0&&(e==="stopLossPct"?t<100:t<=1e6));function Sd(e,t){const n=t.normalize("NFKC").trim().toLowerCase().replace(/(?<=\d),(?=\d{3}(?!\d))/g,""),[,o,s,a]=/^(?:[-+−]\s?)?(\$?)\s?(\d+(?:\.\d+)?)\s?(%|\$|usdt|usd|dollars?|bucks?|percent|pct|달러|불|퍼센트|프로)?$/.exec(n)??[];if(s===void 0)return;const r=a!==void 0&&/^(?:%|percent|pct|퍼센트|프로)$/.test(a);return(e==="maxPerTrade"||e==="maxPerDay"?r:o!==""||a!==void 0&&!r)?void 0:Number(s)}function Ao(e,t,n){const o=(s,a)=>a!==null&&s-a>.001;if(o(t,e.maxPerTrade))return{rule:"maxPerTrade",limit:e.maxPerTrade};if(o(n+t,e.maxPerDay))return{rule:"maxPerDay",limit:e.maxPerDay}}const ka=1e-9,xd=.05;function Td(e,t,n){const o=[];for(const s of t){const a=n(s.symbol);if(a===void 0||s.amount<=0||s.cost<xd)continue;const r=s.amount*a,i=(r/s.cost-1)*100,c={symbol:s.symbol,cost:s.cost,value:r,changePct:i};e.stopLossPct!==null&&!s.alerted&&i<=ka-e.stopLossPct?o.push({line:"stop",...c}):e.takeProfitPct!==null&&!s.cheered&&i>=e.takeProfitPct-ka&&o.push({line:"profit",...c})}return o}function Pd(e,t,n){return t.flatMap(o=>{const s=n(o.symbol);if(s===void 0||o.cost<=0)return[];const a=(o.amount*s/o.cost-1)*100;return o.alerted&&a>-(e.stopLossPct??0)/2?[{symbol:o.symbol,line:"stop"}]:o.cheered&&a<(e.takeProfitPct??0)/2?[{symbol:o.symbol,line:"profit"}]:[]})}function an(e,t){const n=e.filter(a=>a.symbol!==t.symbol),o=e.find(a=>a.symbol===t.symbol)??{symbol:t.symbol,amount:0,cost:0};if(t.side==="buy")return[...n,{symbol:t.symbol,amount:o.amount+t.amount,cost:o.cost+t.cash,alerted:!1,cheered:!1}];const s=Math.max(0,o.amount-t.amount);return s<=o.amount*1e-9?n:[...n,{...o,amount:s,cost:o.cost*(s/o.amount)}]}const ho=e=>e==="handed"||e==="going"||e==="sent"||e==="unknown",Go=({depositAddress:e,older:t=[]})=>[e,...t],Md=20,fi=10*6e4,Od={account:void 0,cash:0,trail:void 0,syncedAt:void 0,extent:void 0,waitingTold:void 0,going:void 0,waitForCrowd:void 0,waitSum:void 0,waitLonger:void 0,putOff:void 0,tappedAt:void 0,tapAsked:void 0,unsaid:void 0},Id=50,Ed=7*864e5,va=e=>({id:e,rules:{...pi},cash:0,positions:[],spent:[]});class Nd{data={users:{},orders:{}};changed={users:new Set,orders:new Set,settings:!1};leaving=[];save(){}settle(){}wasOff(t){return!1}erase(){return!0}meet(t){return this.has(t)||(this.data.users[String(t)]=va(t),this.changed.users.add(String(t)),this.save()),this.user(t)}user(t){return this.has(t)&&this.data.users[String(t)]||va(t)}person(t){return this.has(t)&&this.changed.users.add(String(t)),this.user(t)}update(t,n){const o=this.person(t);return n(o),this.has(t)&&this.save(),o}touch(t,n){n(this.person(t))}has(t){return Object.hasOwn(this.data.users,String(t))}whenLeaving(t){this.leaving.push(t)}remove(t){delete this.data.users[String(t)];for(const n of Object.values(this.data.orders))n.userId===t&&this.setOrder(n.id);for(const n of this.leaving)n(t);return this.erase()}dropAccount(t){for(const n of Object.values(this.data.orders))n.userId===t&&!n.practice&&this.setOrder(n.id);return Object.assign(this.person(t),Od,{positions:[]}),this.erase()}users(){return Object.values(this.data.users)}setOrder(t,n){n?this.data.orders[t]=n:delete this.data.orders[t],this.changed.orders.add(t)}putOrder(t){if(!this.has(t.userId))return;this.setOrder(t.id,t);const n=Object.values(this.data.orders).filter(o=>o.userId===t.userId&&o.id!==t.id).sort((o,s)=>s.createdAt-o.createdAt);for(const{id:o}of n.slice(Id-1))this.setOrder(o);this.save()}dropOldOrders(t){const n=Object.values(this.data.orders).filter(o=>t-o.createdAt>Ed);if(n.length){for(const{id:o}of n)this.setOrder(o);this.save()}}order(t){return Object.hasOwn(this.data.orders,t)?this.data.orders[t]:void 0}count(t,n=1){this.data.counts={...this.data.counts,[t]:this.counted(t)+n}}counted(t){return this.data.counts?.[t]??0}get settings(){return this.data.settings}keepSettings(t){this.data.settings=t,this.changed.settings=!0,this.save()}awaits(t){return(this.user(t).going??[]).some(n=>ho(n.state))}pending(t){return Object.values(this.data.orders).filter(n=>n.userId===t&&n.status==="pending")}updateOrder(t,n){this.order(t)&&(n(this.data.orders[t]),this.changed.orders.add(t),this.save())}}const Bd=()=>xr(9),Rs=()=>xr(4),Hs=(e,t)=>({buttons:[[e,t]],yes:e.data,no:t.data}),bi=e=>[...e].reduce((t,n)=>t+(/\p{Script=Hangul}|\p{Extended_Pictographic}/u.test(n)?2:1),0);function at(e){const t=[];for(const n of e){const o=t.at(-1);o?.length===1&&[...o,n].every(s=>bi(s.text)<=18)?o.push(n):t.push([n])}return t}const Cd=(e,t)=>Array.from({length:Math.ceil(e.length/t)},(n,o)=>e.slice(o*t,(o+1)*t)),yi=(e,t)=>Promise.race([Promise.resolve(t).catch(()=>{}),new Promise(n=>void setTimeout(()=>n(void 0),e).unref?.())]),Ot=fi/6e4,jt={en:"With real money, the phone app has made one deposit and one trade so far. Selling and sending money out were only tried against stand-ins for AnomaPay.",ko:"진짜 돈으로는 지금까지 앱에서 한 번 입금하고 한 번 거래해 봤습니다. 판매와 송금은 AnomaPay를 흉내 낸 서버로만 해 봤습니다."},It=e=>`██████ (${e})`,re=e=>`${Ue(e)} USDT`,le=e=>Z(e.shelf==="stock"?`${e.name} (${e.symbol})`:e.short===e.name?e.short:`${e.name} (${e.short})`),Vn=(e,t)=>Z(io(e,t)),Qn=e=>bi(Se(e))>12?e.short:Se(e),wi=e=>e.slice(0,3).map(t=>Z(Se(t))).join(", "),Le=e=>`${yt.cash(e)} USDT`,Xn=(e,t)=>Z(`${yt.amount(e)} ${t.short}`),rt=e=>re(Math.ceil(e*100*(1-1e-12))/100),mn=e=>e<.02?Number((e*100).toPrecision(2)):Math.round(e*100),gi=(e,t,n)=>`${et(t)} ${e.short} ≈ ${re(n)}`,it=e=>_e(Math.abs(e)).replace("+",""),$i=(e,{symbol:t})=>/\d/.test(e)||["en","ko"].flatMap(n=>[t,ot(t,n).short,ot(t,n).name]).some(n=>e.toLowerCase().includes(n.toLowerCase())),Jn={en:"My disk does not take the change at the moment, so an older copy is still there. I try again every minute until it is gone.",ko:"지금 제 디스크에 쓸 수가 없어서 예전 사본이 아직 남아 있습니다. 지워질 때까지 1분마다 다시 해 보겠습니다."},Et={en:e=>`1. In the app: Settings → Manage accounts → Open another account.
2. Open ${e?"the old one":"this one"} again: Settings → Other accounts on this phone.
3. Press “Send”, choose “My other account on this phone” and send everything, coin by coin.`,ko:e=>`1. 앱에서 설정 → 계좌 관리 → 새 계좌 하나 더 만들기를 누르세요.
2. 설정 → 이 폰의 다른 계좌에서 ${e?"전에 쓰던":"이"} 계좌를 다시 여세요.
3. “보내기”를 누르고 “이 폰의 내 다른 계좌”를 골라, 코인을 하나씩 전부 보내세요.`},Vo=(e,t,n,o=e)=>Ht(n,{timeZone:t,...Fr(e,o),month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(e),Ld=(e,t,n,o)=>t?Vo(e,t,n,o):`<tg-time unix="${Math.floor(e/1e3)}" format="Dt">${Vo(e,"UTC",n,o)} UTC</tg-time>`,Dd=(e,t,n)=>Ht(n,{timeZone:t,timeZoneName:"long"}).formatToParts(e).find(o=>o.type==="timeZoneName").value,Zn={en:`

Try <code>buy $10 PEPE</code>, <code>sell all PEPE</code> or <code>balance</code>.`,ko:`

<code>페페 10달러 사</code>, <code>페페 전부 팔아</code>, <code>잔고</code>처럼 보내 보세요.`},ct=({paid:e,got:t})=>`${Fe(Z(e))} → ${Z(t)}`,Xe={b:{...fe.en.b,tryIt:"🧪 Try it with pretend money",openReal:"Open a real account",otherLang:"한국어",buy:"Buy",sell:"Sell",balance:"Balance",eye:"What others see",alerts:"Alerts",plans:"Scheduled buys",add:"Deposit",out:"Send",more:"More",settings:"Settings",help:"Help",wallet:"Open the app",menu:"← Menu",back:"← Back",practiceOn:"🧪 Practice",practiceOff:"Leave practice",topUp:"+100 pretend USDT",approve:"Approve",approveOnPhone:"Approve in the app",cancel:"Cancel",again:"Try again",words:"Write down my 24 words",moveIn:"Move it into my account",openDeposit:"Open the deposit screen",openSend:"Open the send screen",eyeOnPhone:"Open in the app",search:"Find my address",publicRecord:"Public record",chart:"Chart",sellAll:"Sell all",sellHalf:"Sell half",keep:"Keep it",skip:"Skip this time",buyNow:"Buy now",onceMore:"Buy once more",stopPlan:"Delete this schedule",alertMe:"Alert me instead",newAlert:"+ New alert",newPlan:"+ New scheduled buy",want:e=>`Tell me when I can buy ${e}`,wantAny:"Tell me of new coins",tell:"Share this",memes:"Memecoins",stocks:"Stocks",coins:"Coins",all:"All",most:"Nearly all",tradeList:"What can I trade?",changeLimit:"Change my limits",lines:"When a coin falls or rises",perTrade:"Per buy",perDay:"Per day",fall:"When it falls",rise:"When it rises",noLimit:"No limit",off:"Off",cover:"Cover amounts",uncover:"Show amounts openly",stopWaiting:"Stop waiting",hidden:"Better hidden",waitMore:"Tell me again then",putOff:"Open the order I put off",notNow:"Not now",wasMe:"It was me",notMe:"That was not me",forget:"Delete everything",myData:"Delete my data",yes:"Yes, that is right",no:"No",up:e=>`Up ${e}%`,down:e=>`Down ${e}%`,claudeNow:"Ask Claude",claudeNo:"No, thanks",claudeOn:"Let Claude help",claudeOff:"Stop asking Claude",questions:"Questions",moreQuestions:"More questions",history:"Open my history"},buyFor:e=>`Buy for ${re(e)}`,planFor:e=>`Schedule ${re(e)}`,practiceTag:`🧪 <i>Practice</i>

`,start:(e,t,n)=>`<b>Everyone sees the trade. Not who made it.</b>

You trade ${t} memecoins, ${n} stock tokens, gold and other coins on BNB Chain. It happens inside AnomaPay, so your wallet address is not in the public record. If a stranger could still guess that it was you, I say so before you approve.

What it costs you is time: a minute per trade, and new money should rest before you trade with it. I tell you how long.`+(e?`

<i>This copy of the bot runs in practice mode only.</i>`:""),noAccount:"You have no account here yet. Open a real one, or try it with pretend money first.",practiceOn:e=>`🧪 <b>Practice is on</b>

You have ${yt.cash(e)} pretend USDT. Prices are real, the money is not, and nothing is really bought or sold. A real trade may bring a little less than the market price.

Tap a coin to buy it, or type <code>buy $10 PEPE</code>.`,othersJoined:`⏩ <b>${fe.en.joined}</b>, in practice only.

`,practiceToppedUp:e=>`You now have ${yt.cash(e)} pretend USDT.`,practiceOff:"Practice is off. Your pretend money stays where it is: send <code>practice</code> to go back.",code:e=>`🔗 <b>Your number</b>: <code>${e}</code>

Type it on the page that you have just opened from this chat. That connects the account there with this chat. The number is good for ten minutes.

If you have not opened a page just now, do nothing.`,accountOpen:`✅ <b>Your account is open (step 1 of 3)</b>

The key that moves money is on this phone and nowhere else. I hold view-only keys. They show me everything that happens in this account, so I can warn you in time, but I can never spend your money.

<b>Next:</b> write down your 24 words. If this phone or this bot is ever gone, they are the only way back to your money. Then put in a little USDT.`,accountHere:`✅ <b>I am now watching this account</b>

It is the one that is open in the app. I hold view-only keys. They show me everything that happens in it, so I can warn you in time, but I can never spend your money.

If this was not you, somebody else is using your Telegram: look at the list of devices in Telegram’s settings.`,accountChanged:`🔄 <b>Did you switch accounts?</b>

I am now watching the one that was just opened in the app. It has a deposit address of its own. The old account and its money are still there: its 24 words open it.

If this was not you, somebody else is using your Telegram: look at the list of devices in Telegram’s settings.`,languageSet:"English from now on.",menu:`<b>What would you like to do?</b>

Tap a button, or just type:
<code>buy $10 PEPE</code>
<code>sell half PEPE</code>
<code>alert BNB above 1000</code>
<code>buy $5 BNB every day at 9</code>
<code>what are the fees?</code>`,tellOthers:fe.en.tellOthers,more:e=>`<b>More</b>

The settings hold your limits and when I speak first.${e?"":" Practice runs on pretend money."}

The more people use AnomaPay, the better everyone is hidden. So tell a friend. The message says nothing about you or your trades.`,help:e=>`<b>What you can type</b>

<code>buy $10 PEPE</code>: for 10 USDT
<code>sell half PEPE</code>
<code>sell half PEPE at 2x</code>: I will ask you when the price is there
<code>alert BNB above 1000</code>
<code>buy $5 BNB every day at 9</code>

Or just a word: <code>balance</code>, <code>others see</code>, <code>deposit</code>, <code>send</code>, <code>limits</code>, <code>coins</code>, <code>practice</code>

I can only look and ask. An order goes out when you approve it in the app.

Telegram keeps chats with bots on its servers, so it could read this one.`+e+`

<i>Unofficial and open source, not made by Anoma, AnomaPay, Binance or Telegram. The bot takes nothing. AnomaPay takes a few cents for carrying out a trade.</i>`,unclear:`I did not understand that.${Zn.en}`,noWord:(e,t)=>`“${Z(e)}” is not a coin on AnomaPay’s list${t?` of ${t}, the newest I have,`:","} and not a word I know.${Zn.en}`,noAddress:(e,t,n)=>`${Z(e)} is not the address of a coin on AnomaPay’s list${n?` of ${n}, the newest I have. It may have been added since.`:", so there is nothing to trade there."}${t?`

If it belongs to somebody you want to pay, open “Send” in the app and paste it.`:""}`,noLink:"I do not know the coin behind that link, so it is probably not on AnomaPay’s list. To be sure, type its name.",noToken:(e,t)=>`${e?`“${Z(e)}” is not`:"That is not"} on AnomaPay’s list${t?` of ${t}, the newest I have. It may have been added since.`:", so it cannot be traded there."}`,notTradable:(e,t)=>`${Z(e)} can be held and sent inside AnomaPay, but not traded there${t?`. So it was on ${t}, on the newest list I have.`:" right now."}`,cashToken:"USDT is the money you trade with. Which coin would you like to buy or sell?",noAmount:"How much? For example <code>buy $10 PEPE</code> spends 10 USDT, and <code>alert PEPE -10%</code> waits for a 10% fall.",oneAtATime:`One order at a time, please: one coin, bought with USDT or sold for USDT.

For example <code>sell all PEPE</code>, and when that is done <code>buy $20 Tesla</code>.`,oneStep:`One step at a time, please. You can set several, and I ask you at each. For example:

<code>sell half PEPE at 2x</code>
<code>sell 25% PEPE at 3x</code>
<code>sell all PEPE at 5x</code>`,onlyUsdt:"All amounts are in USDT. One USDT is about one dollar, so <code>buy $10 PEPE</code> spends about 10 dollars.",onlyTimes:`I can ask you to buy one coin for a fixed amount, every day, every week or every month (from the 1st to the 28th). Nothing else runs on a schedule.

<code>buy $5 BNB every day at 9</code>
<code>buy $20 Tesla every Monday at 8pm</code>
<code>buy $50 gold every month on the 15th</code>`,alone:"I never trade by myself. I can tell you when a price is reached, and then you decide. Type for example <code>alert BNB above 1000</code>.",unsure:e=>`<b>Did I read that right?</b>

${e}`,wish:{buy:(e,t)=>`Buy ${le(e)} for ${re(t)}`,sell:(e,t)=>`Sell ${t>=1?"all":`${Number((t*100).toFixed(1))}%`} of your ${le(e)}`},oddWords:e=>`

Words I do not know: ${e.slice(0,5).map(t=>`“${Z(t.slice(0,30))}”`).join(", ")}`,readByClaude:`

<i>I could not read your sentence, so Claude read it for me.</i>`,claudeToo:`

<i>I asked Claude as well. That did not help.</i>`,claudeAsk:`

May I ask Claude, an AI made by Anthropic, when I cannot read a sentence? Only that sentence goes there, exactly as you typed it, without your name or account. You can change this under Help.`,claudeOn:e=>`From now on I ask Claude when I cannot read a sentence.${e?" Please type yours again.":""}`,claudeOff:"All right. Nothing you type goes to Claude.",helpClaude:e=>`

<blockquote expandable><b>${e?"A sentence I cannot read goes to Claude":"May a sentence I cannot read go to Claude?"}</b>
Claude is an AI made by Anthropic. ${e?"Only that sentence goes there":"If you allow it, only that sentence goes there"}, just as you typed it, without your name or account. What looks like secret words, a key or an address never does.</blockquote>`,typedYes:e=>`Please press “${e}” below. A typed yes does not count, so that nothing happens by mistake.`,typedYesTo:"If something is waiting for your yes, please press its button. A typed yes does not count, so that nothing happens by mistake.",nothingOpen:`No order is waiting, so nothing will be traded.

Price alerts and scheduled buys can be stopped in their lists.`,tooLate:"It is already on its way and cannot be stopped. I will tell you here when it is done.",thanks:"You are welcome.",secret:(e,t,n)=>`🔒 <b>That looked like ${e==="words"?"secret words":"a secret key"}. ${t?"I deleted your message":"Please delete your message"}${n?"s":""}${t?"":" now"}</b>

I kept nothing. But chats with bots pass through Telegram’s servers, so ${e==="words"?"they":"it"} may no longer be secret.${e==="key"?`

If it was only the number of a transaction, all is well.`:""}

<b>If ${e==="words"?"they belong":"it belongs"} to an account of yours, move your money to a new one:</b>
${Et.en(!0)}

Type such a secret only in the app itself. I never ask for it.`,maybeWords:`I did not understand that. Try <code>buy $10 PEPE</code> or <code>balance</code>.

If these were secret words of an account, delete your message now and type them only in the app itself. I passed nothing on.`,oldButton:"That button no longer works.",pressIt:"Please press this button. Typing it does not open anything.",tooFast:"That was a lot at once. Please try again in a few seconds.",onlyText:"I can only read text. Type for example <code>buy $10 PEPE</code>, or tap Menu.",yourId:e=>`Your Telegram ID is <code>${e}</code>. If you run this bot, put it into OPERATOR_CHAT_ID to be told when something breaks.`,questions:`<b>Questions</b>

Tap one, or just type yours.`,asks:{what:"What is this bot?",real:"Does it really work?",instead:"Why not AnomaPay’s app?",private:"Is it private?",others:"What do others buy?",wait:"When should I trade?",connect:"Do I connect a wallet?",safe:"Is my money safe?",words:"If I lose my phone",cost:"What does it cost?",time:"How long it takes",where:"Who can use it?",law:"A way around the rules?",gone:"If it all stops",stocks:"Are stocks real?",none:"What is not on offer?",advice:"What should I buy?",history:"My history"},answers:{what:`<b>What is this bot?</b>

A trading bot that does not give away who trades. Your trades run inside AnomaPay, a private payment system by Anoma: everyone can see them in the public record, but not whose they are. Each time I tell you how well you are hidden, and I speak first when a price moves.

I am unofficial and open source, not made by Anoma, AnomaPay, Binance or Telegram. All of the code is public:
${ht.replace("https://","")}`,real:`<b>Does it really work?</b>

Yes. You are talking to me in Telegram, and all of my code is public.

${jt.en} So start with very little.`,instead:`<b>Why not AnomaPay’s own app?</b>

You can trade privately there, too. Here you also hear, before you approve, how easily a stranger could tell that the trade is yours, and what would hide you better. I watch your hidden balance and speak first. And an order is one line of chat.

Your account from there does not open here. But you can send money from it to your AnomaPay address here (in the app’s settings), and a stranger sees nothing of that.`,private:`<b>Can others tell that it was me?</b>

Not from the public record. It shows which coin, how much and when, but not who.

They can still guess, for example when you trade right after your money came in. “What others see” tells you how easy that is.

It takes zero-knowledge proofs: each shows that a trade is in order, and not whose it is. AnomaPay’s servers make them, so they see each trade and your IP address, but get no name. I see your balance and your trades, to warn you in time. Telegram could read this chat.`,others:`<b>What do others buy?</b>

The public record does not say who buys what. So you cannot copy anybody here, and nobody can copy you.`,wait:`<b>Why wait, and how long?</b>

From your first trade on, there is no address that anybody could follow or copy. But everyone can see your deposit and its time, and a trade minutes later looks like yours. Once ten others have put in as much in between, it could be any of theirs, too. So a small trade is hidden sooner than a large one.

You wait once per deposit, not before every trade. You can also trade at once: then I say before you approve that it is easy to link to you.`,connect:`<b>Do I connect a wallet?</b>

No. You get an account of your own here and send USDT to its deposit address, from an exchange or from any wallet, on BNB Chain (BEP-20). Cards and bank transfers do not work.

The first time, about a cent in BNB has to come along for the network. The deposit screen shows the address, and how much it takes.`,safe:`<b>Can you take my money?</b>

No. The key that moves money is on your phone. I only have view-only keys: I can look, but not pay. I look because I could not warn you by myself otherwise. If you would rather not have that, use the app alone, in a browser. It still warns you before each trade.

Still, start with very little. This is new and nobody has audited it. And someone who breaks into my server could show you a false app the next time you open it here, and that one could take your money.`,words:`<b>What if I lose my phone?</b>

Your 24 words bring everything back: open the app on a new phone, say that you already have an account, and type them in. Without them nobody can do that, not even I.

You find them in the app’s settings. Write them on paper, and never type them into a chat.

So that whoever finds the phone gets nowhere, turn on “Lock with fingerprint or face” there, too.`,cost:`<b>What does it cost?</b>

I take nothing. AnomaPay takes a fee for carrying out a trade, usually a few cents. The price can also be a little worse than the market’s. The app shows both before you approve. After that you get what it says, at most half a percent less, or nothing is traded and your money stays.

There is no smallest amount, but of less than 1 USDT the fee takes a large part. Your first deposit also costs a network fee: about a cent, in BNB.`,time:`<b>How long does a trade take?</b>

About a minute. That is how long AnomaPay needs to hide who did it, so I am not for racing others to a coin.

You can close the app meanwhile. I will tell you here when it is done.`,where:`<b>Who can use it?</b>

Adults (18+), for personal use, wherever AnomaPay serves. It does not serve the United States, for example. Practice works everywhere.

Nobody asks for a name, an email or papers.

Telegram allows bots like me as long as their screens open in the phone’s browser and not inside Telegram.`,law:`<b>Is this a way around the rules?</b>

No. Every deposit, trade and payment goes through AnomaPay’s servers. Anoma says that AnomaPay follows the rules on knowing customers and against money laundering, and that whoever runs those servers checks for that. I add no way around it.

I am here to hide you from strangers who copy your trades or look into your wallet.`,gone:`<b>What if it all stops?</b>

If I stop: your money is in AnomaPay, not with me. Your 24 words open the same account in any browser, without me. Without them it would be out of reach, because only a page that I open can get at the key on your phone.

If AnomaPay stops: you cannot trade or take money out with me until it runs again. In November 2026 it froze accounts for a time while a fault was being repaired. Put in only what you can wait for.`,stocks:`<b>Are the stock tokens real shares?</b>

Not the share itself: what you hold is a token. Anoma says that each is backed by one real share, kept by a custodian. Only a Sandisk token stands for eight.

You buy and sell them here like any coin: for USDT, and without your address in the record.`,none:`<b>What is not on offer?</b>

No leverage, no short selling, no futures: you trade with the money you have. I copy nobody’s trades, and I never trade on my own.

Nor do I make pictures of your profit to show around. The public record holds the amount of every trade, so a single percentage would lead anyone to yours.

There is no airdrop, no coin of mine, no interest, and no reward for inviting friends. Whoever promises you one of these is not me.`,advice:`<b>What should I buy?</b>

That is for you to decide. I give no advice, and I do not know where a price goes.

I can show you what there is to trade, and tell you when a price moves.`,history:`<b>Where is my history?</b>

In the app, under “History”: every deposit, payment and trade, with its time.

For your own records, or for taxes, you can copy it there as a table.`},realOnPage:e=>`<b>Does it really work?</b>

${e?`Yes, and in Telegram, too: ${e.replace("https://","")}

This chat on the web page runs the same code`:"I am not in Telegram yet. This chat on the web page runs my real code"}, with pretend money.

${jt.en}`,aboutCoin:(e,t)=>`${e.emoji} <b>${le(e)}</b>
${t===void 0?"No price at the moment":`Price now ${we(t)} USDT`}

${e.shelf==="stock"?`${fe.en.stock(e.shares)}

`:""}I can tell you the price, and when it moves. Whether it is worth buying is for you to decide.`,list:(e,t,n,o)=>`<b>What you can trade</b>

<b>Memecoins</b>
${e}

<b>Stock tokens</b>
${t}

<b>Coins</b>
${n}

You buy and sell everything with USDT on BNB Chain.${o?` This is AnomaPay’s list of ${o}, the newest I have.`:""}`,pickCoin:e=>`<b>What would you like to buy${e===void 0?"":` for ${re(e)}`}?</b>
Tap one, or paste the contract address of a coin.`,pickAlertCoin:"🔔 <b>Which coin should I watch?</b>",pickWay:(e,t)=>`${e.emoji} <b>${le(e)}</b>

Shall I tell you when it has risen by ${t}%, or when it has fallen by ${t}%?`,pickAlertLine:(e,t)=>`${e.emoji} <b>${le(e)}</b>
Price now ${we(t)} USDT

How far must it move before I tell you? Tap one, or type a price or a percentage.`,pickPlanCoin:"🗓️ <b>What would you like to buy regularly?</b>",pickPlanAmount:e=>`${e.emoji} <b>${le(e)}</b>

How much each time? Tap an amount, or type your own.`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${re(t)} of ${le(e)}</b>

How often should I ask? For another time, type for example <code>buy $${Ue(t)} ${Z(e.short)} every Friday at 21:30</code>.`,orMany:(e,t,n)=>`

I read ${et(t)} as USDT. ${et(t)} ${Z(e.short)} would cost about ${re(n)}.`,soMany:(e,t,n)=>`

${et(t)} ${Z(e.short)} would cost about ${re(n)}. I take orders in USDT${n/t<5?"":", and you can buy less than one"}.`,pickAmount:(e,t,n,o="")=>`${e.emoji} <b>${le(e)}</b>
${t===void 0?"":`Price now ${we(t)} USDT
`}${n===void 0?"":`You have ${Le(n)} to spend`}${o}

How much would you like to spend? Tap an amount, or type your own. Round ones are common, so they stand out less.`,dayUsedUp:(e,t,n,o)=>`${e.emoji} <b>${le(e)}</b>${t===void 0?"":`
Price now ${we(t)} USDT`}

Your limit is ${re(n)} per day, and you have spent ${re(o)} today. You can buy again tomorrow, or change the limit.`,pickSell:e=>`<b>What would you like to sell${e===void 0?"":e>=1?" all of":` ${Number((e*100).toFixed(1))}% of`}?</b>`,nothingToSell:"You have nothing to sell yet.",noneTraded:"What you have cannot be sold through me right now: it is not on my list of the coins that AnomaPay trades. It stays in your account. The app has the newest list.",soMuch:(e,t)=>`

${e} is ${t>1?"more than you have":t<.001?"less than 0.1% of that":`about ${mn(t)}% of that`}.`,pickShare:(e,t,n,o="")=>`${e.emoji} <b>${le(e)}</b>
You have ${Xn(t,e)}${n===void 0?"":`, worth ${Le(n)}`}${o}

How much would you like to sell? Tap one, or type for example 30%.

Exactly what you bought, or half of it, is easy to recognise, so I round the amount. Only “All” stays exact: to hide better, choose “Nearly all”.`,notHeld:e=>`You have no ${le(e)}.`,buyCard:(e,t,n,o,s)=>`<b>Buy ${le(e)} with ${re(t)}</b>

${e.emoji} about ${Vn(n,e)}
Price ${we(o)} USDT

Nothing is bought until you approve${s?" in the app":""}. You have ${Ot} minutes.`,sellCard:(e,t,n,o,s,a)=>`<b>Sell ${n>=1?"all":`${mn(n)}% of`} your ${le(e)}</b>

${e.emoji} ${Vn(t,e)}${n>=1?"":" (rounded)"}
💵 about ${re(o)}${s===void 0?"":`
${_e(s)} compared with what you paid`}

Nothing is sold until you approve${a?" in the app":""}. You have ${Ot} minutes.`,paused:"AnomaPay has paused its service on BNB Chain for now. Your money is where it was. Please try again later.",noPrice:(e,t)=>t?`I have had no price for ${le(e)} since ${t}. Please try again later.`:`I could not get a price for ${le(e)} just now. Please try again in a moment.`,crumb:e=>`What you have of ${le(e)} is worth less than AnomaPay’s fee of about 0.03 USDT. A trade would leave nothing of it.`,tooLittle:(e,t)=>`You have ${Le(e)} to spend, and this order needs ${rt(t)}.`,overTrade:(e,t)=>fe.en.over.trade(re(e),rt(t)),overDay:(e,t,n)=>fe.en.over.day(re(e),re(t),rt(n)),overDayAtOnce:(e,t)=>`Your limit is ${re(e)} per day, and this buy alone is ${rt(t)}.`,noOrder:"No order was made. ",noPlan:"Nothing was scheduled. ",orderGone:"I cannot find that order.",orderClosed:"That order is already closed.",orderExpired:`The ${Ot} minutes are over and the price may have moved. Try again to get a new one.`,orderChanged:"Your balance or your limits changed after I showed this order, so it was not made.",approveOnPhone:"Real orders are approved in the app: press the button under the order.",cancelled:"Cancelled. Nothing was traded.",cancelledRest:"Cancelled. What you approved before that is already on its way, though, and cannot be stopped. I will tell you here when it is done.",sent:(e,t)=>`📨 <b>Your order is on its way</b>
${ue(Xe.step[t==="buy"?"buying":"selling"](e))}

AnomaPay is now hiding who traded. That takes about a minute. You can close the app: I will tell you here when it is done.`,unknownOutcome:(e,t,n)=>`⏳ <b>No result yet for your order</b>
${ue(Xe.step[t==="buy"?"buying":"selling"](e))}

<b>Please do not order it again.</b> It could happen twice. Your money is not lost: either the trade went through, or your account is as it was.

${n?"AnomaPay did take the order. I will tell you here as soon as I can see how it ended.":"The connection broke while the order was being sent to AnomaPay, so it may or may not have arrived. I keep checking and will tell you here how it turned out."}`,failed:(e,t,n)=>`⚠️ <b>Your ${t==="buy"?"purchase":"sale"} did not go through</b>
${ue(le(e))}${n?`

${$i(n,e)?ue(Z(n)):Z(n)}`:""}`,step:{buying:e=>`Buying ${le(e)}`,selling:e=>`Selling ${le(e)}`,sending:e=>`Sending ${Z(e)}`,adding:e=>`Moving ${Z(e)} into your hidden account`},lost:(e,t,n=!1)=>`⚠️ <b>No sign of it after ${t} minutes</b>
${ue(e)}

${n?"It most likely did not go out. But a payment has no time limit and can still go out late, so look into the history in the app before you send it again.":"I treat it as not done and have stopped waiting. Your balance shows what you really have."}`,done:e=>`✅ <b>Your ${e==="buy"?"purchase":"sale"} is done</b>`,receipt:(e,t)=>ue(ct(e)+(t===void 0?"":`, ${_e(t)} compared with what you paid`)),watched:(e,t)=>{const n=[e!==null&&`falls ${e}%`,t!==null&&`rises ${t}%`].filter(Boolean).join(" or ");return n&&`

🔔 I will tell you when it ${n}.`},cashLeft:(e,t)=>`
AnomaPay’s fee: ${ue(e)}
Left to spend: ${ue(Le(t))}`,inPublic:(e,t=!1,n="")=>`

👁️ ${e?"What others would see of a real trade":"What others see"}
<blockquote>Coin, amount, time: public
Trader: ${It("hidden")}${t?`
An ordinary bot: your address`:""}</blockquote>${n}${t&&e?`
<i>${fe.en.shortened}</i>`:""}`,chartNote:"<i>If you open the chart, DexScreener sees your IP address and which coin you look at.</i>",recordNote:"<i>If you open the public record, BscScan sees your IP address and which trade you look at.</i>",elsewhere:(e,t,n)=>`❓ <b>A ${e==="buy"?"purchase":"sale"} was made${n?" while I was off":""}. Was that you?</b>
${ue(ct(t))} (fee included)

${n?Xe.whileOff:Xe.notThroughMe}`,swapped:(e,t)=>`❓ <b>Coins were swapped${t?" while I was off":""}. Was that you?</b>
${ue(ct(e))} (fee included)

${t?Xe.whileOff:Xe.notThroughMe}`,whileOff:"I was not running at that time, so the app could not tell me about it. If that was you, all is well. <b>If not, press the button below.</b>",notThroughMe:"This was done with your account but not through me, perhaps on another device. If that was you, all is well. <b>If not, press the button below at once.</b>",wasMe:"All right. I keep watching.",notMe:`⚠️ <b>Then somebody else knows your 24 words. Move your money now.</b>

${Et.en()}`,arrived:(e,t,n,o)=>`💵 <b>Now in your hidden account</b>
${ue(re(e)+(Math.abs(t-e)<.01?"":`. You have ${Le(t)} to spend.`))}

👁️ ${o?"A stranger can see that this money came in. If you trade right away, that trade is":"If it came from an ordinary address, a stranger can see that. A trade right away is then"} easy to link to you. The longer the money rests and the smaller the trade, the harder it is to tell.`+(n?`

<b>Last of 3 steps:</b> your first trade. Shall I tell you when you are better hidden?`:""),arrivedCoin:(e,t)=>`📥 <b>${t==="nothing"?"An unknown coin":"A coin"} has arrived</b>
${ue(Fe(Z(e)))}

`+{price:"To tell you about gain and loss, I count it as bought at the price of this moment.",name:"I could not get a price for it just now, so I cannot tell you about gain and loss.",nothing:"I cannot say what it is called, how much it is or what it is worth. If you do not know where it came from, leave it alone."}[t],sentOut:(e,t)=>`✅ <b>Your payment went through</b>
${ue(Fe(Z(e)))}

👁️ ${t?"A stranger can see the amount and the address it went to. No record says that it came from you, but if the amount matches a deposit or a sale of yours, they can guess.":"A stranger cannot see who paid whom, or how much."}`,leftUnasked:(e,t)=>`${t?"❓ <b>Money was sent while I was off. Was that you?</b>":"⚠️ <b>Did you send this money?</b>"}

${ue(Fe(Z(e)))} left your hidden account, and the app ${t?"could not tell me about it":"did not tell me about it"}. If you sent it yourself, all is well.

<b>If not, somebody else knows your 24 words. Move your money now.</b>
${Et.en()}`,waiting:e=>`📥 <b>Your deposit has arrived</b>

${ue(re(e))} is still at your deposit address, where everyone can see it. Move it into your hidden account on the next screen.`,deposit:e=>`➕ <b>Deposit</b>

Open the deposit screen. Your deposit address stands only there. Do not trust an address that is written in a chat.

${e?"I tell you here when the money has arrived.":"I do not look into your account, so that screen is where you see when the money has arrived."}`,depositPractice:"In practice you get pretend money instead of making a deposit. In a real account, the deposit screen would open here.",withdraw:`📤 <b>Send money</b>

You send from the app yourself: I cannot move money. Once you have put in the address, that screen says what others will see.`,withdrawPractice:`📤 <b>Send money</b>

You do this in the app. Pretend money does not really leave. Once you have put in an address, that screen says what others would see.`,balanceUnread:"I have not been able to read your balance yet. Please try again in a moment.",notMine:"I do not look into your account, as you wanted. So your balance and what others see are only in the app, and there you also check a trade and approve it.",balance:(e,t,n,o,s)=>`💰 <b>${Le(e)}</b>${n?`
<i>without the coins that have no price right now</i>`:""}

${t.join(`
`)}${s?`

${s}`:""}

👁️ Others see: ${It("hidden")}${o?`

<i>Read ${o} minutes ago</i>`:""}`,soonBought:e=>`What you just bought (${Z(Se(e))}) usually shows up here within a minute.`,soonSold:"The money from your sale usually shows up here within a minute.",cashLine:e=>`💵 Cash: ${Le(e)}`,inThere:(e,t)=>`

All that anyone can count is the total. In AnomaPay lie right now:
${e.join(`
`)}${t?`
and ${t} more`:""}`,holding:(e,t,n,o)=>`${e.emoji} ${Z(Se(e))}: ${n===void 0?`${Xn(t,e)} (no price right now)`:`${Le(n)}${o===void 0?"":`, ${_e(o)}`}`}`,nameless:e=>`${e.emoji} ${e.short}: not on my list of coins, so I cannot say how much it is`,eye:{...fe.en.eye,but:e=>`Even so: ${En(e)}`,title:"👁️ <b>What others see</b>",nothing:"Nothing about you is public yet.",estimate:"<i>This is a rule of thumb and can be wrong.</i>",canFind:"What a stranger can find",couldFind:"With real money, a stranger could find",line:(e,t)=>`
• ${e}  ${t}`,in:(e,t)=>t?`${Z(e)} came in`:`an address put in ${Z(e)}`,out:(e,t)=>t?`${Z(e)} went out`:`an address was paid ${Z(e)}`,onlyIf:{in:"if from an ordinary address",out:"if to an ordinary address"},trade:(e,t)=>`${ct(e)}${t?" (fee included)":""}`,now:"right now",atAddress:e=>`${re(e)} at your deposit address`,left:e=>`
… and ${e} more. The app shows them all.`,hidden:`

Trader, balance: ${It("hidden")}`,practice:`

<i>Practice never reaches the public record.</i>`,sofar:(e,t)=>{if(t.others===void 0||t.way[0].tie.clue==="soon")return fe.en.eye.why(t);const[n,o]=ai(e),s=!o||o.asPut||o.others===void 0?"":o.others?`, ${o.others} of them ${re(o.amount)} or more`:`, but nobody ${re(o.amount)}`;return`Since your deposit, ${n?`${n.others} other${n.others===1?" has":"s have"} put in ${re(n.amount)} or more${s}`:`nobody else has put in even ${re(o.amount)}`}.${t.joined?" In practice they come at a press.":""}${t.partly?` ${fe.en.eye.partly}`:""}${o?.asPut?` ${fe.en.eye.asPut(o.amount)}`:""}`},better:`<blockquote expandable><b>To hide better</b>
${Object.values(fe.en.eye.tips).map(e=>`• ${e}`).join(`
`)}

All money in AnomaPay lies at one address, and everyone can see it grow. So I count how many others have put in as much as you. Each address counts as one person, however often it puts something in.</blockquote>`},search:{result:e=>(e?`🔎 <b>Your address is in this record</b>

That should never happen: anyone can tell that your last trade was yours. Please stop trading here and tell us:
${Rr.replace("https://","")}`:`🔎 <b>Your address is not in this record</b>

I read the whole public record of your last trade, and your deposit address is not in it.`)+`

I got the record from a public server. It knows that somebody looked at this trade, not who. If you open the record yourself, BscScan sees your IP address.`,silent:`🔎 <b>I could not look just now</b>

No public server has answered. Please try again in a moment.`},waitCrowdSet:(e,t,n,o)=>`🔔 <b>I will tell you when you are better hidden</b>

I wait until enough other users have put in ${re(e)} or more. ${t===void 0?"How long that takes cannot be said right now.":fe.en.takes(t)} After that I will wait up to 12 more hours, so that nobody can work out when I told you.${n?`

I will bring your order back then.`:""}${o?`

Until then, please tap something in the app once a week. After a week without a tap, the browser on your phone may delete your key. Your 24 words bring it back either way.`:""}`,askToTap:`🔑 <b>Please open the app and tap something in it</b>

As far as I know, nobody has tapped anything there for five days. After a week, the browser on your phone may delete what the app has stored, and your key with it. Opening it and looking is not enough.

If you have used it without this chat, for example from a bookmark, all is well: I cannot hear of that.

Your 24 words bring it back either way.`,notWaiting:"All right. I am not waiting any more.",goodMoment:(e,t,n,o,s)=>`👁️ <b>You are ${n==="well"?"well":"better"} hidden now</b>

Since your money came in, ${t} other user${t===1?" has":"s have"} put in ${re(e)} or more. `+(n==="well"?"A trade of that size is hard to link to you now.":"If you trade that much now, a stranger could still narrow it down to a few people. ")+(n==="hint"?"It is about as much as you put in, and that stays a hint however long you wait. A smaller amount hides better.":n==="well"||o===void 0?"":fe.en.hardIn(o))+(s?`

The order you put off: ${ue(s)}`:""),noCount:e=>`👁️ <b>I cannot tell yet when you will be better hidden</b>

Since ${e} no public server has told me who puts in how much, so I cannot count the other users. I keep trying and will tell you once I know.

If you do not want to wait for that: the more time between your deposit and a trade, the better. A day is much better than an hour.`,late:e=>`<i>That was on ${e}. I could not tell you sooner.</i>`,stop:(e,t,n,o,s)=>`📉 <b>A coin is down ${s}% or more</b>
${ue(`${le(e)} is down ${it(t)} since you bought it. You paid ${re(n)}, now it is worth ${re(o)}.`)}

Sell? Nothing is sold until you approve.

You can change the ${s}% in the settings.`,profit:(e,t,n,o,s)=>`📈 <b>A coin is up ${s}% or more</b>
${ue(`${le(e)} is up ${it(t)} since you bought it. You paid ${re(n)}, now it is worth ${re(o)}.`)}

Take the profit? Nothing is sold until you approve.

You can change the ${s}% in the settings.`,kept:e=>`${le(e)} stays. I will stay quiet about it until the price has come halfway back, or you buy more.`,alerts:(e,t,n,o,s)=>{const a=[t!==null&&`falls ${t}%`,n!==null&&`rises ${n}%`].filter(Boolean).join(" or "),r=[...o.length?[`<b>Once you can buy it</b>
${o.map(Z).join(`
`)}`]:[],...s?[`<b>Once you are better hidden</b>
A trade of ${re(s.sum)}${s.putOff?`
The order you put off: ${Z(s.putOff)}`:""}`]:[]],i=[...e.length?[e.join(`
`)]:[],...r];return`🔔 <b>Alerts</b>

${i.length?`${i.join(`

`)}

Tap one below to delete it.`:"None yet."}

To add one, type <code>alert BNB above 1000</code> or <code>alert PEPE -10%</code>.${a&&`

I also tell you when a coin you bought ${a}.`}`},alertLine:(e,t,n)=>`${e.emoji} ${Z(Se(e))} ${t} ${we(n)} USDT`,alertShort:(e,t,n)=>`${Qn(e)} ${t} ${we(n)}`,alertHead:`🔔 <b>I will tell you when it happens</b>

`,alertSet:(e,t,n)=>`${e}

Now ${we(t)} USDT. ${it(n)==="0%"?"It is almost there.":`It has to ${n>0?"rise":"fall"} another ${it(n)}.`}`,ofCost:(e,t)=>` That is ${e}% ${t} what you paid.`,alertPassed:(e,t)=>`${le(e)} is already there: ${we(t)} USDT.`,alertFar:(e,t,n)=>`${e.emoji} <b>${le(e)}</b>

${we(t)} USDT is far away from the price now, ${we(n)} USDT. Is that the price you mean?`,untraded:`

AnomaPay does not trade this coin at the moment.`,alertHit:(e,t,n,o)=>`🔔 <b>${Z(Se(e))} reached ${we(t)} USDT</b>

Now ${we(n)} USDT, ${_e(o)} since you set this alert.

Nothing was traded.`,later:fe.en.later,order:fe.en.order,laterAsk:e=>`${Fe(Xe.later(e))}?`,laterSet:e=>`When the price is there, I will ask you: <b>${Xe.laterAsk(e)}</b>
Nothing is traded until you approve.`,laterDue:(e,t,n,o,s)=>`🔔 <b>${Z(Se(e))} reached ${we(t)} USDT</b>

Now ${we(n)} USDT, ${_e(o)} since you asked.

${ue(Xe.laterAsk(s))} Nothing is traded until you approve.`,blind:(e,t)=>`⚠️ <b>I cannot watch some prices</b>
${ue(`${wi(e)}${e.length>3?` and ${e.length-3} more`:""}`)}

No price has come in since ${t}. Until it is back, I cannot send you price alerts or tell you when a coin you bought has fallen or risen a lot. After that I go on watching by myself.`,tooManyAlerts:e=>`I keep up to ${e} alerts. Please delete one first.`,anyNew:"Any new coin",wantSet:(e,t)=>`🔔 <b>I will tell you when you can buy it</b>
${Z(e)}

I look at AnomaPay’s list every ten minutes.${t?" I know it only if it has this name or ticker there.":""} I only tell you. I buy nothing.`,wantByTicker:e=>`I would not recognise “${Z(e)}”: on AnomaPay’s list the names are in English. Please send me its ticker or its contract, for example <code>tell me when WIF is listed</code>.`,wantDeaf:e=>e?"I know pretend money only, so I do not hear of new coins.":"I cannot read AnomaPay’s list from here right now, so I would not hear of a new coin.",wantHere:e=>`${le(e)} is here already. You can trade it now.`,wantCame:(e,t)=>`🆕 <b>You can buy ${le(e)} now</b>

You wanted to know when AnomaPay has it.${t?`

Two coins can have the same name. Before you buy, check that this is the contract of the one you mean:
<code>${t}</code>`:""}`,newCoins:(e,t)=>`🆕 <b>AnomaPay has ${t===1?"a new coin":`${t} new coins`}</b>
${e.map(n=>`${n.emoji} ${le(n)}`).join(`
`)}${t>e.length?`
and ${t-e.length} more`:""}

If you do not know a coin, find out first who is behind it. I only know that AnomaPay trades it.`,tooManyWanted:e=>`I can wait for up to ${e} coins. Please delete one first.`,tooManyWantedThere:e=>`The bot can wait for up to ${e} coins. Please delete one first, in the settings under “Schedules and alerts I set”.`,when:fe.en.when,plans:e=>`🗓️ <b>Scheduled buys</b>

${e.length?`${e.join(`
`)}

Tap one below to delete it.`:"None yet."}

To add one, type <code>buy $5 BNB every day at 9</code> or <code>buy $20 Tesla every Monday at 8pm</code>.

I only ask. Every buy still needs your approval.`,planLine:(e,t,n)=>`${e.emoji} ${re(t)} of ${Z(Se(e))}, ${n}`,planShort:(e,t,n)=>`${Qn(e)} ${re(t)}, ${n.every==="day"?"daily":n.every==="week"?(hi[n.weekday??1]??"").slice(0,3):Ko(n.monthday??1)} ${De(n.hour)}:${De(n.minute)}`,planSet:(e,t,n,o)=>`🗓️ <b>I will ask you when it is time</b>

${e}
First time: ${t}${n?` (${Z(n)})`:""}, or up to an hour later.${o}

Every buy still needs your approval.

👁️ The same amount at the same time, again and again, can be recognised as one person’s. So I ask at another minute each time. Change the amount now and then, too.`,countInUtc:`

I count in UTC until you have opened the app once. After that I count in your own time.`,planDue:(e,t,n,o)=>`🗓️ <b>Time for your scheduled buy</b>
${ue(`${e.emoji} ${re(t)} of ${le(e)}${o===void 0?"":`. Price now ${we(o)} USDT`}`)}
${Fe(n)}

Nothing is bought until you approve.`,planUntraded:e=>`🗓️ <b>Time for your scheduled buy, but it is not possible right now</b>
${ue(e)}

AnomaPay does not trade this coin at the moment. I will ask again next time.`,planMissed:(e,t)=>`🗓️ <b>A scheduled buy was missed</b>
${ue(e)}

Nothing was bought. I could not ask you on ${t}. I will ask again next time.`,planSkipped:"Skipped. I will ask again next time.",planGoing:"This scheduled buy is already on its way. I will tell you here when it is done.",planDone:e=>`This scheduled buy is already done: ${e}. I will ask again next time.`,planStopped:"Deleted. I will not ask for this one again.",tooManyPlans:e=>`I keep up to ${e} scheduled buys. Please delete one first.`,limit:e=>e===null?"no limit":re(e),settings:e=>`⚙️ <b>Settings</b>

Maximum per buy: ${e.trade}
Maximum per day: ${e.day}
Alert when a coin you bought falls: ${e.fall}
Alert when a coin you bought rises: ${e.rise}
Cover coins and amounts: ${e.covered?"on":"off"}

I take no order above your limits. If you buy in the app itself, it asks you once more.

Covered: what I send by myself shows coins and amounts only after a tap, so that nobody reads them on your lock screen. Price alerts are not covered.`,covered:"<i>I cover coins and amounts, so that nobody reads them on your lock screen. Tap to see them. You can change this in the settings.</i>",offWord:"off",ruleAsk:{maxPerTrade:"What is the most one buy may spend? (USDT)",maxPerDay:"What is the most all buys of one day may spend? (USDT)",stopLossPct:"How far may a coin fall below what you paid before I tell you?",takeProfitPct:"How far must a coin rise above what you paid before I tell you?"},ruleOwn:"Tap one, or type your own number.",ruleSet:`Changed.

`,forgetAsk:`<b>Delete everything I know about you?</b>

• your Telegram ID, language and time zone
• the addresses and view-only keys of your account, and the list of your trades
• your settings, alerts, scheduled buys and orders, and your pretend money

After that I can neither read your balance nor warn you.

Your money is not touched: the key to it is on your phone. This chat is kept by Telegram, so delete it there if you want it gone.`,forgotten:e=>(e?"<b>Done. I know nothing about you any more.</b>":`<b>Forgotten, but not yet erased</b>

${Jn.en}`)+`

Your account and your money are still in the app. If you want me to watch it again, switch that on in the app’s settings.`,notWatching:e=>`<b>I no longer watch your account</b>

I deleted its view-only keys, so I can neither read your balance nor warn you.${e?"":` ${Jn.en}`} You can still order here: the button then opens the app at that trade.

These keys cannot be changed. If you think that somebody copied them before, open a new account in the app’s settings and move your money there. You can switch me on again there, too.`,profile:{short:"Trade on BNB Chain without showing your address. Everyone sees the trade, not who made it. Unofficial, open source.",about:`Everyone sees the trade. Not who made it.

• Trades run inside AnomaPay, so the public record never says who traded
• The key that moves money stays on your phone. The bot can only look
• It speaks first: price alerts, scheduled buys, and when a coin you bought falls or rises a lot
• Try everything with pretend money

Unofficial open-source project, not made by Anoma, AnomaPay or Binance.`,commands:{start:"Menu",buy:"Buy",sell:"Sell",balance:"What I have",stranger:"What others see",alerts:"Alerts",plans:"Scheduled buys",settings:"Limits and other settings",practice:"Practice with pretend money",language:"English / 한국어",help:"What you can type",forget:"Delete what the bot knows about me"},menuButton:"App"}},Je={b:{...fe.ko.b,tryIt:"🧪 가짜 돈으로 해 보기",openReal:"진짜 계좌 만들기",otherLang:"English",buy:"구매",sell:"판매",balance:"잔고",eye:"남이 보는 것",alerts:"알림",plans:"예약 구매",add:"입금",out:"보내기",more:"더 보기",settings:"설정",help:"도움말",wallet:"앱 열기",menu:"← 메뉴",back:"← 뒤로",practiceOn:"🧪 연습",practiceOff:"연습 끝내기",topUp:"가짜 돈 100 USDT 더",approve:"승인",approveOnPhone:"앱에서 승인하기",cancel:"취소",again:"다시 해 보기",words:"24개 단어 적어 두기",moveIn:"비공개 계좌로 옮기기",openDeposit:"입금 화면 열기",openSend:"보내기 화면 열기",eyeOnPhone:"앱에서 보기",search:"내 주소 찾아보기",publicRecord:"공개 기록",chart:"차트",sellAll:"전부 판매",sellHalf:"절반 판매",keep:"그냥 두기",skip:"이번은 건너뛰기",buyNow:"지금 구매",onceMore:"한 번 더 구매",stopPlan:"예약 지우기",alertMe:"사지 말고 알림만",newAlert:"+ 알림 추가",newPlan:"+ 예약 추가",want:e=>`${e} 살 수 있게 되면 알림`,wantAny:"새 코인 알림 받기",tell:"친구에게 공유하기",memes:"밈코인",stocks:"주식 토큰",coins:"코인",all:"전부",most:"거의 전부",tradeList:"살 수 있는 것 보기",changeLimit:"한도 바꾸기",lines:"내릴 때·오를 때 알림",perTrade:"한 번에",perDay:"하루에",fall:"내릴 때",rise:"오를 때",noLimit:"제한 없음",off:"끄기",cover:"금액 가리기",uncover:"금액 그대로 보이기",stopWaiting:"기다리지 않기",hidden:"더 잘 숨을 때",waitMore:"그때 다시 알림 받기",putOff:"미뤄 둔 주문 열기",notNow:"지금은 안 함",wasMe:"내가 보냈습니다",notMe:"내가 한 것이 아닙니다",forget:"모두 지우기",myData:"내 정보 지우기",yes:"네, 맞습니다",no:"아니요",up:e=>`${e}% 오르면`,down:e=>`${e}% 내리면`,claudeNow:"Claude에게 묻기",claudeNo:"묻지 않기",claudeOn:"Claude 도움 켜기",claudeOff:"Claude 도움 끄기",questions:"자주 묻는 것",moreQuestions:"다른 질문",history:"거래 내역 열기"},buyFor:e=>`${re(e)}어치 구매`,planFor:e=>`${re(e)}로 예약하기`,practiceTag:`🧪 <i>연습</i>

`,start:(e,t,n)=>`<b>거래는 보여도, 누군지는 안 보입니다.</b>

BNB Chain의 밈코인 ${t}가지, 주식 토큰 ${n}가지, 금과 다른 코인을 사고팝니다. 거래는 AnomaPay 안에서 하므로 공개 기록에 지갑 주소가 남지 않습니다. 그래도 누가 했는지 짐작할 수 있는 거래라면, 승인하기 전에 말씀드립니다.

대신 시간이 듭니다. 거래에 1분쯤 걸리고, 새로 넣은 돈은 좀 두었다가 쓰는 것이 좋습니다. 얼마나 둘지는 그때 알려 드립니다.`+(e?`

<i>지금 이 봇은 연습 모드로만 돌고 있습니다.</i>`:""),noAccount:"아직 계좌가 없습니다. 진짜 계좌를 만들거나, 가짜 돈으로 먼저 해 보세요.",practiceOn:e=>`🧪 <b>연습을 시작합니다</b>

가짜 돈 ${yt.cash(e)} USDT가 있습니다. 가격은 진짜이고 돈은 가짜라서, 실제로는 아무것도 사고팔지 않습니다. 진짜 거래에서는 시장 가격보다 조금 적게 받을 수 있습니다.

코인을 누르면 살 수 있습니다. <code>페페 10달러 사</code>라고 보내도 됩니다.`,othersJoined:`⏩ <b>${fe.ko.joined}.</b> 연습에서만 됩니다.

`,practiceToppedUp:e=>`가짜 돈이 ${yt.cash(e)} USDT가 됐습니다.`,practiceOff:"연습을 끝냈습니다. 가짜 돈은 그대로 두었습니다. <code>연습</code>이라고 보내면 돌아갑니다.",code:e=>`🔗 <b>입력할 숫자</b>: <code>${e}</code>

방금 이 채팅에서 연 화면에 입력하세요. 그 계좌와 이 채팅이 이어집니다. 10분 동안 쓸 수 있습니다.

방금 연 화면이 없다면 아무것도 하지 마세요.`,accountOpen:`✅ <b>계좌가 생겼습니다 (3단계 중 1단계)</b>

돈을 움직이는 열쇠는 이 폰에만 있습니다. 제가 가진 것은 보기 전용 열쇠입니다. 이 계좌에서 일어나는 일을 전부 보고 제때 알려 드릴 수 있지만, 돈을 움직일 수는 없습니다.

<b>다음:</b> 24개 단어를 적어 두세요. 폰이나 이 봇이 없어지면 이 단어로만 돈을 되찾을 수 있습니다. 그다음 USDT를 조금 넣어 보세요.`,accountHere:`✅ <b>이제부터 이 계좌를 지켜봅니다</b>

지금 앱에 열려 있는 계좌입니다. 제가 가진 것은 보기 전용 열쇠입니다. 이 계좌에서 일어나는 일을 전부 보고 제때 알려 드릴 수 있지만, 돈을 움직일 수는 없습니다.

직접 켠 것이 아니라면 누군가 이 텔레그램 계정을 쓰고 있는 것입니다. 텔레그램 설정에서 기기 목록을 확인하세요.`,accountChanged:`🔄 <b>계좌를 바꾸셨나요?</b>

이제 앱에서 방금 연 계좌를 지켜봅니다. 입금 주소도 이 계좌의 것으로 바뀌었습니다. 전에 쓰던 계좌와 그 돈은 그대로 있고, 그 계좌의 24개 단어로 다시 열 수 있습니다.

직접 바꾼 것이 아니라면 누군가 이 텔레그램 계정을 쓰고 있는 것입니다. 텔레그램 설정에서 기기 목록을 확인하세요.`,languageSet:"이제부터 한국어로 말하겠습니다.",menu:`<b>무엇을 할까요?</b>

버튼을 누르거나, 이렇게 보내세요.
<code>페페 10달러 사</code>
<code>페페 절반 팔아</code>
<code>비앤비 1000 넘으면 알려줘</code>
<code>매일 9시 비앤비 5달러 사줘</code>
<code>수수료 얼마야?</code>`,tellOthers:fe.ko.tellOthers,more:e=>`<b>더 보기</b>

설정에서는 한도와, 제가 언제 먼저 말을 걸지 정합니다.${e?"":" 연습은 가짜 돈으로 합니다."}

AnomaPay를 쓰는 사람이 많을수록 모두 더 잘 숨습니다. 친구에게도 알려 주세요. 그 글에는 내 계좌도 거래도 적히지 않습니다.`,help:e=>`<b>이렇게 보내면 됩니다</b>

<code>페페 10달러 사</code>: 10 USDT어치
<code>페페 절반 팔아</code>
<code>페페 2배에 절반 팔아</code>: 그 가격이 되면 물어봅니다
<code>비앤비 1000 넘으면 알려줘</code>
<code>매일 9시 비앤비 5달러 사줘</code>

한마디만 보내도 됩니다: <code>잔고</code>, <code>남이 보는 것</code>, <code>입금</code>, <code>보내기</code>, <code>한도</code>, <code>목록</code>, <code>연습</code>

저는 보고 묻기만 합니다. 주문은 앱에서 직접 승인하셔야 나갑니다.

봇과의 대화는 텔레그램 서버에 남으므로 텔레그램은 볼 수 있습니다.`+e+`

<i>비공식 오픈소스 프로젝트입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 봇은 아무것도 받지 않습니다. 거래를 처리하는 값으로 AnomaPay가 몇 센트를 받습니다.</i>`,unclear:`무슨 뜻인지 모르겠습니다.${Zn.ko}`,noWord:(e,t)=>`“${Z(e)}”: ${t?`제가 가진 가장 새로운 AnomaPay 목록(${t})`:"AnomaPay 목록"}에 있는 코인도 아니고, 제가 아는 말도 아닙니다.${Zn.ko}`,noAddress:(e,t,n)=>`${Z(e)}: ${n?`제가 가진 가장 새로운 AnomaPay 목록(${n})에는 이 주소의 코인이 없습니다. 그 뒤에 추가되었을 수도 있습니다.`:"AnomaPay 목록에 있는 코인의 주소가 아니라서 거래할 수 없습니다."}${t?`

돈을 보낼 사람의 주소라면, 앱에서 “보내기”를 열고 붙여 넣으세요.`:""}`,noLink:"그 링크가 어떤 코인인지 모르겠습니다. AnomaPay 목록에 없는 코인일 것입니다. 확실히 하려면 코인 이름을 적어 주세요.",noToken:(e,t)=>`${e?`“${Z(e)}”: `:""}${t?`제가 가진 가장 새로운 AnomaPay 목록(${t})에는 없습니다. 그 뒤에 추가되었을 수도 있습니다.`:"AnomaPay 목록에 없어서 거래할 수 없습니다."}`,notTradable:(e,t)=>`${Z(e)}: AnomaPay 안에 두거나 보낼 수는 있지만, ${t?`제가 가진 가장 새로운 목록(${t})에서는 거래할 수 없습니다.`:"지금은 거래할 수 없습니다."}`,cashToken:"USDT는 거래할 때 쓰는 돈입니다. 어떤 코인을 사거나 팔까요?",noAmount:"얼마나 할까요? <code>페페 10달러 사</code>는 10 USDT어치를 사고, <code>페페 10% 내리면 알려줘</code>는 10% 내리기를 기다립니다.",oneAtATime:`주문은 한 번에 하나씩만 받습니다. 코인 하나를 USDT로 사거나, 팔아서 USDT로 받습니다.

예: <code>페페 전부 팔아</code>, 끝나면 <code>테슬라 20달러 사</code>`,oneStep:`한 번에 하나씩 보내 주세요. 여러 개를 걸어 둘 수 있고, 그때마다 제가 물어봅니다. 예:

<code>페페 2배 되면 절반 팔아줘</code>
<code>페페 3배 되면 25% 팔아줘</code>
<code>페페 5배 되면 전부 팔아줘</code>`,onlyUsdt:"금액은 모두 USDT입니다. 1 USDT는 약 1달러라서, <code>페페 10달러 사</code>는 10달러쯤 쓰는 주문입니다.",onlyTimes:`예약은 코인 하나를 정한 금액만큼 매일, 매주, 매달(1일~28일) 사는 것만 됩니다. 때가 되면 살지 물어봅니다.

<code>매일 9시 비앤비 5달러 사줘</code>
<code>매주 월요일 저녁 8시 테슬라 20달러 사줘</code>
<code>매달 15일 금 50달러 사줘</code>`,alone:"저는 혼자서 사고팔지 않습니다. 가격이 되면 알려 드릴 수는 있습니다. 그때 직접 정하시면 됩니다. 예: <code>비앤비 1000 넘으면 알려줘</code>",unsure:e=>`<b>이렇게 읽은 것이 맞나요?</b>

${e}`,wish:{buy:(e,t)=>`${le(e)} ${re(t)}어치 구매`,sell:(e,t)=>`${le(e)} ${t>=1?"전부":`${Number((t*100).toFixed(1))}%`} 판매`},oddWords:e=>`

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
${Et.ko(!0)}

이런 비밀은 앱 화면에만 적으세요. 저는 절대 묻지 않습니다.`,maybeWords:`무슨 뜻인지 모르겠습니다. <code>페페 10달러 사</code>나 <code>잔고</code>처럼 보내 보세요.

혹시 계좌의 비밀 단어였다면 지금 그 글을 지우고, 앱 화면에만 적으세요. 저는 아무 데도 넘기지 않았습니다.`,oldButton:"이 버튼은 이제 쓸 수 없습니다.",pressIt:"이 버튼을 눌러 주세요. 글로 쓰면 열리지 않습니다.",tooFast:"한꺼번에 너무 많이 왔습니다. 몇 초 뒤에 다시 해 주세요.",onlyText:"저는 글자만 읽을 수 있습니다. <code>페페 10달러 사</code>처럼 적거나 메뉴를 눌러 주세요.",yourId:e=>`텔레그램 ID는 <code>${e}</code>입니다. 이 봇을 직접 운영한다면 이 ID를 OPERATOR_CHAT_ID에 넣으세요. 고장이 나면 알림을 받습니다.`,questions:`<b>자주 묻는 것</b>

하나를 누르거나, 그냥 적어서 물어보세요.`,asks:{what:"이 봇은 뭔가요?",real:"정말 되나요?",instead:"AnomaPay 앱과의 차이",private:"정말 안 보이나요?",others:"남들은 뭘 사나요?",wait:"언제 거래해야 하나요?",connect:"지갑을 연결하나요?",safe:"돈은 안전한가요?",words:"폰을 잃어버리면?",cost:"수수료는 얼마?",time:"얼마나 걸리나요?",where:"누가 쓸 수 있나요?",law:"규제를 피하나요?",gone:"서비스가 멈추면?",stocks:"진짜 주식인가요?",none:"안 되는 것은?",advice:"뭘 사면 좋나요?",history:"거래 내역"},answers:{what:`<b>이 봇은 무엇인가요?</b>

누가 거래했는지 드러내지 않는 거래 봇입니다. 거래는 Anoma가 만든 결제 시스템 AnomaPay 안에서 합니다. 공개 기록에서 거래는 누구나 볼 수 있지만, 누구의 거래인지는 볼 수 없습니다. 거래할 때마다 얼마나 잘 숨었는지 알려 드리고, 가격이 움직이면 먼저 말을 겁니다.

비공식 오픈소스입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 코드는 전부 공개되어 있습니다.
${ht.replace("https://","")}`,real:`<b>정말 되는 건가요?</b>

네. 지금 텔레그램에서 저와 대화하고 계십니다. 코드는 전부 공개되어 있습니다.

${jt.ko} 그러니 아주 적은 돈으로 시작하세요.`,instead:`<b>AnomaPay 앱이 있는데, 이 봇은 무엇이 다른가요?</b>

그 앱에서도 비공개로 거래할 수 있습니다. 여기서는 승인하기 전에, 누가 했는지 남이 얼마나 쉽게 알 수 있는지와 어떻게 하면 더 잘 숨는지도 알려 드립니다. 비공개 계좌의 잔고를 지켜보다가 먼저 말을 걸고, 주문은 채팅 한 줄이면 됩니다.

거기서 쓰던 계좌를 여기서 열 수는 없습니다. 대신 그 계좌에서 이 앱의 AnomaPay 주소(앱 설정에 있습니다)로 돈을 보낼 수 있습니다. 남에게는 보이지 않습니다.`,private:`<b>누가 했는지 정말 안 보이나요?</b>

공개 기록에는 안 보입니다. 어떤 코인을 얼마나 언제 거래했는지만 남습니다.

그래도 짐작은 할 수 있습니다. 돈이 들어온 직후에 거래하면 특히 쉽습니다. 얼마나 쉬운지는 “남이 보는 것”에서 알려 드립니다.

영지식 증명을 씁니다. 누구의 거래인지는 말하지 않고, 거래가 맞다는 것만 보여 주는 방법입니다. 그 증명을 AnomaPay 서버가 만들기 때문에, 서버는 거래를 하나하나 보고 IP 주소도 봅니다. 이름은 모릅니다. 저는 제때 알려 드리려고 잔고와 거래를 봅니다. 텔레그램은 이 채팅을 볼 수 있습니다.`,others:`<b>남들은 무엇을 사나요?</b>

공개 기록에는 누가 무엇을 사는지 나오지 않습니다. 그래서 여기서는 남을 따라 살 수 없습니다. 남도 나를 따라 살 수 없습니다.`,wait:`<b>왜, 얼마나 기다리나요?</b>

첫 거래부터, 남이 따라오거나 베낄 주소는 없습니다. 다만 입금은 시각까지 누구나 봅니다. 몇 분 뒤에 거래하면 같은 사람으로 보입니다. 그사이 다른 열 명도 그만큼 넣으면 누구 것인지 알기 어려워집니다. 그래서 작은 거래가 큰 거래보다 빨리 숨습니다.

입금할 때마다 한 번이면 되고, 거래할 때마다 기다리지는 않습니다. 바로 거래할 수도 있습니다. 그러면 누가 했는지 남이 쉽게 알 수 있다고, 승인하기 전에 말해 드립니다.`,connect:`<b>지갑을 연결하나요?</b>

아니요. 여기서 새 계좌를 만들고, 그 입금 주소로 USDT를 보내시면 됩니다. 거래소에서 보내도 되고, 쓰시던 지갑에서 보내도 됩니다. 네트워크는 BNB Chain(BEP-20)입니다. 카드와 계좌 이체는 안 됩니다.

처음 한 번은 네트워크 수수료로 BNB도 1센트어치쯤 필요합니다. 주소와 필요한 만큼은 입금 화면에 나옵니다.`,safe:`<b>봇이 돈을 가져갈 수 있나요?</b>

아니요. 돈을 움직이는 열쇠는 폰에 있습니다. 저에게는 보기 전용 열쇠만 있어서, 볼 수는 있어도 보낼 수는 없습니다. 보지 않으면 제가 먼저 알려 드릴 수도 없습니다. 그것도 싫으시면 브라우저에서 앱만 쓰세요. 거래하기 전의 경고는 그대로 나옵니다.

그래도 아주 적은 돈으로 시작하세요. 새로 만든 것이고 보안 감사를 받지 않았습니다. 누가 제 서버에 침입하면, 다음에 여기서 앱을 열 때 조작된 앱을 보여 주고 돈을 가져갈 수도 있습니다.`,words:`<b>폰을 잃어버리면요?</b>

24개 단어가 있으면 전부 되찾습니다. 새 폰에서 앱을 열고, 이미 계좌가 있다고 누른 다음 단어를 넣으세요. 단어가 없으면 저도, 다른 누구도 되찾아 드릴 수 없습니다.

단어는 앱 설정에 있습니다. 종이에 적어 두고, 채팅에는 절대 적지 마세요.

폰을 주운 사람이 열지 못하게 하려면, 같은 설정에서 “지문이나 얼굴로 잠그기”를 켜 두세요.`,cost:`<b>수수료는 얼마인가요?</b>

저는 아무것도 받지 않습니다. 거래를 처리하는 수수료를 AnomaPay가 받습니다. 보통 몇 센트입니다. 가격이 시장보다 조금 나쁠 수도 있습니다. 둘 다 승인하기 전에 앱에 나옵니다. 승인하면 화면에 나온 만큼 받습니다. 0.5%까지는 적을 수 있고, 거래가 안 되면 돈은 그대로입니다.

최소 금액은 없지만, 1 USDT보다 적으면 수수료가 큰 몫을 차지합니다. 처음 입금할 때는 네트워크 수수료도 듭니다. BNB로 1센트어치쯤입니다.`,time:`<b>거래는 얼마나 걸리나요?</b>

1분쯤 걸립니다. AnomaPay가 누가 했는지 가리는 데 걸리는 시간입니다. 그래서 남보다 먼저 사는 용도로는 맞지 않습니다.

그동안 앱을 닫아도 됩니다. 끝나면 여기로 알려 드립니다.`,where:`<b>누가 쓸 수 있나요?</b>

만 18세 이상이 개인 용도로 쓸 수 있고, AnomaPay가 서비스하는 곳이어야 합니다. 예를 들어 미국에서는 안 됩니다. 연습은 어디서나 됩니다.

이름도, 이메일도, 신분증도 묻지 않습니다.

텔레그램은 저 같은 봇을 허용합니다. 다만 화면이 텔레그램 안이 아니라 폰의 브라우저에서 열려야 합니다.`,law:`<b>규제를 피하는 도구인가요?</b>

아닙니다. 입금, 거래, 송금이 모두 AnomaPay의 서버를 거칩니다. Anoma의 설명으로는 AnomaPay는 본인 확인과 자금세탁 방지 규정을 지키고, 서버를 운영하는 쪽이 그것을 확인합니다. 저에게도 그것을 피하는 길은 없습니다.

제가 가려 드리는 상대는 거래를 베끼거나 지갑을 들여다보는 남들입니다.`,gone:`<b>서비스가 멈추면요?</b>

제가 멈추면: 돈은 제가 아니라 AnomaPay 안에 있습니다. 24개 단어가 있으면 저 없이도 아무 브라우저에서나 같은 계좌를 엽니다. 단어가 없으면 돈을 꺼낼 수 없습니다. 폰에 있는 열쇠는 제가 여는 화면에서만 꺼낼 수 있기 때문입니다.

AnomaPay가 멈추면: 다시 돌 때까지는 이 봇으로 거래하거나 돈을 뺄 수 없습니다. 2026년 11월에는 고장을 고치느라 한동안 계좌를 멈춘 일이 있었습니다. 기다릴 수 있는 돈만 넣으세요.`,stocks:`<b>주식 토큰은 진짜 주식인가요?</b>

주식 그 자체는 아니고, 갖게 되는 것은 토큰입니다. Anoma의 설명으로는 토큰마다 진짜 주식 한 주를 수탁 기관이 보관합니다. 샌디스크만 토큰 하나가 여덟 주입니다.

여기서는 다른 코인처럼 USDT로 사고팝니다. 공개 기록에 주소가 남지 않는 것도 같습니다.`,none:`<b>안 되는 것은 무엇인가요?</b>

레버리지, 공매도, 선물은 없습니다. 가진 돈으로만 사고팝니다. 남의 거래를 따라 하지 않고, 제가 알아서 거래하는 일도 없습니다.

수익을 자랑하는 그림도 만들지 않습니다. 공개 기록에 모든 거래의 금액이 있어서, 퍼센트 하나만 보여도 어느 거래인지 찾을 수 있습니다.

에어드랍, 제가 만든 코인, 이자, 친구 초대 보상도 없습니다. 이런 것을 준다고 하면 제가 아닙니다.`,advice:`<b>무엇을 사면 좋을까요?</b>

그건 직접 정하셔야 합니다. 저는 추천하지 않고, 가격이 어디로 갈지도 모릅니다.

거래할 수 있는 것을 보여 드리고, 가격이 움직이면 알려 드릴 수는 있습니다.`,history:`<b>거래 내역은 어디에 있나요?</b>

앱의 “거래 내역”에 입금, 송금, 거래가 시각까지 모두 있습니다.

세금 신고처럼 기록이 필요할 때는 거기서 표로 복사할 수 있습니다.`},realOnPage:e=>`<b>정말 되는 건가요?</b>

${e?`네, 텔레그램에서도 쓰실 수 있습니다. ${e.replace("https://","")}

이 채팅창에서도 같은 코드가`:"텔레그램에는 아직 열지 않았습니다. 이 채팅창에서는 제 진짜 코드가"} 가짜 돈으로 돌고 있습니다.

${jt.ko}`,aboutCoin:(e,t)=>`${e.emoji} <b>${le(e)}</b>
${t===void 0?"지금 가격 없음":`지금 가격 ${we(t)} USDT`}

${e.shelf==="stock"?`${fe.ko.stock(e.shares)}

`:""}가격과 그 움직임은 알려 드릴 수 있지만, 사도 좋은지는 직접 정하셔야 합니다.`,list:(e,t,n,o)=>`<b>거래할 수 있는 것</b>

<b>밈코인</b>
${e}

<b>주식 토큰</b>
${t}

<b>코인</b>
${n}

모두 BNB Chain의 USDT로 사고팝니다.${o?` 제가 가진 가장 새로운 AnomaPay 목록(${o})입니다.`:""}`,pickCoin:e=>`<b>${e===void 0?"":`${re(e)}로 `}무엇을 살까요?</b>
하나를 누르거나, 코인의 컨트랙트 주소를 붙여 넣으세요.`,pickAlertCoin:"🔔 <b>어떤 코인을 지켜볼까요?</b>",pickWay:(e,t)=>`${e.emoji} <b>${le(e)}</b>

${t}% 오르면 알려 드릴까요, ${t}% 내리면 알려 드릴까요?`,pickAlertLine:(e,t)=>`${e.emoji} <b>${le(e)}</b>
지금 가격 ${we(t)} USDT

얼마나 움직이면 알려 드릴까요? 하나를 누르거나, 가격이나 %를 적어 주세요.`,pickPlanCoin:"🗓️ <b>무엇을 정기적으로 살까요?</b>",pickPlanAmount:e=>`${e.emoji} <b>${le(e)}</b>

한 번에 얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요.`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${le(e)} ${re(t)}어치</b>

얼마나 자주 물어볼까요? 다른 시간은 <code>매주 금요일 밤 9시 ${Z(Se(e))} ${Ue(t)}달러 사줘</code>처럼 보내면 됩니다.`,orMany:(e,t,n)=>`

숫자만 적으셔서 USDT로 읽었습니다. ${Z(e.short)} ${et(t)}개라면 약 ${re(n)}입니다.`,soMany:(e,t,n)=>`

${Z(e.short)} ${et(t)}개는 약 ${re(n)}입니다. 주문은 USDT 금액으로 ${n/t<5?"받습니다":"받고, 1개보다 적게도 살 수 있습니다"}.`,pickAmount:(e,t,n,o="")=>`${e.emoji} <b>${le(e)}</b>
${t===void 0?"":`지금 가격 ${we(t)} USDT
`}${n===void 0?"":`쓸 수 있는 돈 ${Le(n)}`}${o}

얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요. 딱 떨어지는 금액은 다른 이용자들도 많이 써서 덜 눈에 띕니다.`,dayUsedUp:(e,t,n,o)=>`${e.emoji} <b>${le(e)}</b>${t===void 0?"":`
지금 가격 ${we(t)} USDT`}

지금 한도는 하루에 ${re(n)}이고, 오늘 ${re(o)}를 썼습니다. 내일 다시 살 수 있고, 한도를 바꿔도 됩니다.`,pickSell:e=>`<b>무엇을 ${e===void 0?"":e>=1?"전부 ":`${Number((e*100).toFixed(1))}% `}팔까요?</b>`,nothingToSell:"아직 팔 것이 없습니다.",noneTraded:"가지고 계신 코인은 지금 저를 통해 팔 수 없습니다. 제가 아는 AnomaPay 거래 목록에 없는 코인입니다. 코인은 계좌에 그대로 있습니다. 가장 새로운 목록은 앱에 있습니다.",soMuch:(e,t)=>`

${e}: ${t>1?"가진 것보다 많습니다":t<.001?"가진 것의 0.1%도 안 됩니다":`가진 것의 약 ${mn(t)}%입니다`}.`,pickShare:(e,t,n,o="")=>`${e.emoji} <b>${le(e)}</b>
가진 양 ${Xn(t,e)}${n===void 0?"":`, 지금 ${Le(n)}`}${o}

얼마나 팔까요? 하나를 누르거나, 30%처럼 적어 주세요.

산 수량 그대로나 딱 절반을 팔면 남이 알아보기 쉬워서, 딱 떨어지는 수량으로 맞춰 드립니다. “전부”만은 맞출 수 없으니, 더 잘 숨으려면 “거의 전부”를 고르세요.`,notHeld:e=>`${le(e)}: 가지고 있지 않습니다.`,buyCard:(e,t,n,o,s)=>`<b>${re(t)}로 ${le(e)} 구매</b>

${e.emoji} 약 ${Vn(n,e)}
가격 ${we(o)} USDT

${s?"앱에서 ":""}승인하기 전에는 사지 않습니다. ${Ot}분 동안 승인할 수 있습니다.`,sellCard:(e,t,n,o,s,a)=>`<b>${le(e)} ${n>=1?"전부":`${mn(n)}%`} 판매</b>

${e.emoji} ${Vn(t,e)}${n>=1?"":" (딱 떨어지게)"}
💵 약 ${re(o)}${s===void 0?"":`
구매가보다 ${_e(s)}`}

${a?"앱에서 ":""}승인하기 전에는 팔지 않습니다. ${Ot}분 동안 승인할 수 있습니다.`,paused:"AnomaPay가 지금 BNB Chain 서비스를 멈춰 두었습니다. 돈은 그대로 있습니다. 나중에 다시 해 주세요.",noPrice:(e,t)=>t?`${le(e)}: ${t}부터 가격이 들어오지 않습니다. 나중에 다시 해 주세요.`:`${le(e)} 가격을 지금 가져오지 못했습니다. 잠시 뒤 다시 해 주세요.`,crumb:e=>`${le(e)}: 가진 것이 AnomaPay 수수료(0.03 USDT쯤)만큼도 안 됩니다. 거래해도 남는 것이 없습니다.`,tooLittle:(e,t)=>`쓸 수 있는 돈은 ${Le(e)}인데 이 주문은 ${rt(t)}입니다.`,overTrade:(e,t)=>fe.ko.over.trade(re(e),rt(t)),overDay:(e,t,n)=>fe.ko.over.day(re(e),re(t),rt(n)),overDayAtOnce:(e,t)=>`지금 한도는 하루에 ${re(e)}인데, 이번 주문만 ${rt(t)}입니다.`,noOrder:"주문을 넣지 않았습니다. ",noPlan:"예약하지 않았습니다. ",orderGone:"그 주문을 찾지 못했습니다.",orderClosed:"이미 끝난 주문입니다.",orderExpired:`${Ot}분이 지나 가격이 바뀌었을 수 있습니다. 다시 하면 새 가격으로 보여 드립니다.`,orderChanged:"주문을 보여 드린 뒤에 잔고나 한도가 바뀌어서 이 주문은 넣지 않았습니다.",approveOnPhone:"진짜 주문은 앱에서 승인합니다. 주문 아래 버튼을 눌러 주세요.",cancelled:"취소했습니다. 아무것도 거래하지 않았습니다.",cancelledRest:"취소했습니다. 다만 그 전에 승인하신 것은 이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.",sent:(e,t)=>`📨 <b>주문이 나갔습니다</b>
${ue(Je.step[t==="buy"?"buying":"selling"](e))}

지금 AnomaPay가 거래한 사람을 가리는 작업을 하고 있습니다. 1분쯤 걸립니다. 앱은 닫아도 됩니다. 끝나면 여기로 알려 드립니다.`,unknownOutcome:(e,t,n)=>`⏳ <b>주문 결과를 기다립니다</b>
${ue(Je.step[t==="buy"?"buying":"selling"](e))}

<b>다시 주문하지 마세요.</b> 같은 거래가 두 번 될 수 있습니다. 돈은 사라지지 않습니다. 거래가 됐거나, 아니면 계좌가 그대로입니다.

${n?"AnomaPay가 주문을 받은 것까지는 확인했습니다. 어떻게 끝났는지 보이는 대로 여기로 알려 드립니다.":"AnomaPay에 보내다가 연결이 끊겨서, 도착했을 수도 있고 아닐 수도 있습니다. 계속 확인하고, 어떻게 됐는지 여기로 알려 드립니다."}`,failed:(e,t,n)=>`⚠️ <b>${t==="buy"?"사지":"팔지"} 못했습니다</b>
${ue(le(e))}${n?`

${$i(n,e)?ue(Z(n)):Z(n)}`:""}`,step:{buying:e=>`${le(e)} 구매`,selling:e=>`${le(e)} 판매`,sending:e=>`${Z(e)} 보내기`,adding:e=>`비공개 계좌로 ${Z(e)} 옮기기`},lost:(e,t,n=!1)=>`⚠️ <b>${t}분이 지나도 확인되지 않습니다</b>
${ue(e)}

${n?"나가지 않았을 가능성이 큽니다. 하지만 송금에는 시간 제한이 없어 늦게라도 나갈 수 있습니다. 다시 보내기 전에 앱의 거래 내역을 먼저 확인해 주세요.":"안 된 것으로 보고 그만 기다립니다. 실제로 가진 것은 잔고에서 볼 수 있습니다."}`,done:e=>`✅ <b>${e==="buy"?"구매":"판매"}가 끝났습니다</b>`,receipt:(e,t)=>ue(ct(e)+(t===void 0?"":`, 구매가보다 ${_e(t)}`)),watched:(e,t)=>{const n=[e!==null&&`${e}% 내리`,t!==null&&`${t}% 오르`].filter(Boolean).join("거나 ");return n&&`

🔔 ${n}면 알려 드립니다.`},cashLeft:(e,t)=>`
AnomaPay 수수료 ${ue(e)}
남은 돈 ${ue(Le(t))}`,inPublic:(e,t=!1,n="")=>`

👁️ ${e?"진짜 거래였다면 남이 볼 것":"남이 보는 것"}
<blockquote>코인, 금액, 시각: 누구나 볼 수 있음
거래한 사람: ${It("가려짐")}${t?`
보통 봇이었다면: 내 지갑 주소`:""}</blockquote>${n}${t&&e?`
<i>${fe.ko.shortened}</i>`:""}`,chartNote:"<i>차트를 열면 DexScreener가 IP 주소와 어떤 코인을 봤는지 알게 됩니다.</i>",recordNote:"<i>공개 기록을 열면 BscScan이 IP 주소와 어떤 거래를 봤는지 알게 됩니다.</i>",elsewhere:(e,t,n)=>`❓ <b>${n?"제가 꺼져 있는 동안":"제가 모르는"} ${e==="buy"?"구매":"판매"}가 있었습니다. 직접 하셨나요?</b>
${ue(ct(t))} (수수료 포함)

${n?Je.whileOff:Je.notThroughMe}`,swapped:(e,t)=>`❓ <b>${t?"제가 꺼져 있는 동안":"제가 모르는"} 거래가 있었습니다. 직접 하셨나요?</b>
${ue(ct(e))} (수수료 포함)

${t?Je.whileOff:Je.notThroughMe}`,whileOff:"그때 제가 꺼져 있어서 앱이 저에게 알리지 못했습니다. 직접 하셨다면 괜찮습니다. <b>아니라면 아래 버튼을 누르세요.</b>",notThroughMe:"저를 거치지 않고 이 계좌로 한 거래입니다. 다른 기기에서 하셨을 수 있습니다. 직접 하셨다면 괜찮습니다. <b>아니라면 바로 아래 버튼을 누르세요.</b>",wasMe:"알겠습니다. 계속 지켜보겠습니다.",notMe:`⚠️ <b>그렇다면 누군가 24개 단어를 알아낸 것입니다. 지금 돈을 옮기세요.</b>

${Et.ko()}`,arrived:(e,t,n,o)=>`💵 <b>돈이 비공개 계좌에 들어왔습니다</b>
${ue(re(e)+(Math.abs(t-e)<.01?"":`. 쓸 수 있는 돈은 모두 ${Le(t)}입니다.`))}

👁️ ${o?"이 돈이 들어온 것은 남에게 보입니다.":"보통 주소에서 온 돈이라면 들어온 것이 남에게 보입니다. 그럴 때"} 지금 바로 거래하면 누가 했는지 남이 쉽게 알 수 있습니다. 오래 둘수록, 적게 거래할수록 알기 어려워집니다.`+(n?`

<b>3단계 중 마지막:</b> 첫 거래입니다. 더 잘 숨을 때 알려 드릴까요?`:""),arrivedCoin:(e,t)=>`📥 <b>${t==="nothing"?"모르는 코인이":"코인이"} 들어왔습니다</b>
${ue(Z(e))}

`+{price:"손익을 알려 드릴 때는 지금 가격에 산 것으로 셉니다.",name:"지금 가격을 받지 못해서 손익은 알려 드리지 못합니다.",nothing:"이름과 수량, 가격을 제가 알 수 없습니다. 어디서 왔는지 모르는 것이면 그대로 두세요."}[t],sentOut:(e,t)=>`✅ <b>보내기가 끝났습니다</b>
${ue(Z(e))}

👁️ ${t?"금액과 받은 주소는 남에게 보입니다. 누가 보냈는지는 기록에 없지만, 금액이 앞서 한 입금이나 판매와 맞으면 짐작할 수 있습니다.":"누가 누구에게 얼마를 보냈는지 남에게 보이지 않습니다."}`,leftUnasked:(e,t)=>`${t?"❓ <b>제가 꺼져 있는 동안 돈이 나갔습니다. 직접 보내셨나요?</b>":"⚠️ <b>돈이 나갔습니다. 직접 보내셨나요?</b>"}

비공개 계좌에서 나간 것: ${ue(Z(e))}. ${t?"그때 제가 꺼져 있어서 앱이 저에게 알리지 못했습니다.":"앱에서 보냈다는 연락을 받지 못했습니다."} 직접 보내셨다면 괜찮습니다.

<b>아니라면 누군가 24개 단어를 알아낸 것입니다. 지금 돈을 옮기세요.</b>
${Et.ko()}`,waiting:e=>`📥 <b>입금한 돈이 도착했습니다</b>

${ue(re(e))}가 아직 입금 주소에 있습니다. 누구나 볼 수 있는 곳입니다. 다음 화면에서 비공개 계좌로 옮기세요.`,deposit:e=>`➕ <b>입금</b>

입금 화면을 여세요. 입금 주소는 그 화면에만 있습니다. 채팅에 적힌 주소는 믿지 마세요.

${e?"도착하면 여기로 알려 드립니다.":"저는 이 계좌를 보지 않으므로, 도착했는지는 그 화면에서 확인하세요."}`,depositPractice:"연습에서는 입금 대신 가짜 돈을 받습니다. 진짜 계좌라면 이 자리에서 입금 화면이 열립니다.",withdraw:`📤 <b>보내기</b>

보내기는 앱에서 직접 하셔야 합니다. 저는 돈을 움직일 수 없습니다. 주소를 넣으면, 남에게 무엇이 보이는지 그 화면에 나옵니다.`,withdrawPractice:`📤 <b>보내기</b>

보내기는 앱에서 합니다. 가짜 돈은 실제로 나가지 않습니다. 주소를 넣으면, 남에게 무엇이 보일지 그 화면에 나옵니다.`,balanceUnread:"아직 잔고를 읽지 못했습니다. 잠시 뒤 다시 해 주세요.",notMine:"원하신 대로 계좌를 보지 않습니다. 그래서 잔고와 남이 보는 것은 앱에만 나오고, 거래도 앱에서 확인하고 승인하시면 됩니다.",balance:(e,t,n,o,s)=>`💰 <b>${Le(e)}</b>${n?`
<i>지금 가격이 없는 코인은 뺀 값입니다</i>`:""}

${t.join(`
`)}${s?`

${s}`:""}

👁️ 남이 보는 것: ${It("가려짐")}${o?`

<i>${o}분 전에 읽은 값입니다</i>`:""}`,soonBought:e=>`방금 산 것(${Z(Se(e))})은 보통 1분 안에 여기 나옵니다.`,soonSold:"방금 판 돈은 보통 1분 안에 여기 나옵니다.",cashLine:e=>`💵 현금: ${Le(e)}`,inThere:(e,t)=>`

누구나 셀 수 있는 것은 합계뿐입니다. 지금 AnomaPay 안에는 이만큼 있습니다.
${e.join(`
`)}${t?`
외 ${t}가지`:""}`,holding:(e,t,n,o)=>`${e.emoji} ${Z(Se(e))}: ${n===void 0?`${Xn(t,e)} (지금 가격 없음)`:`${Le(n)}${o===void 0?"":`, ${_e(o)}`}`}`,nameless:e=>`${e.emoji} ${e.short}: 제가 아는 목록에 없는 코인이라 수량을 알 수 없습니다`,eye:{...fe.ko.eye,but:e=>`그래도 ${e}`,title:"👁️ <b>남이 보는 것</b>",nothing:"아직 공개 기록에 남은 것이 없습니다.",estimate:"<i>어림짐작한 것이라 틀릴 수 있습니다.</i>",canFind:"남이 찾아낼 수 있는 것",couldFind:"진짜 돈이었다면 남이 찾아낼 수 있는 것",line:(e,t)=>`
• ${e}  ${t}`,in:(e,t)=>t?`${Z(e)} 들어옴`:`어떤 주소에서 ${Z(e)} 들어옴`,out:(e,t)=>t?`${Z(e)} 나감`:`어떤 주소로 ${Z(e)} 나감`,onlyIf:{in:"보통 주소에서 왔다면",out:"보통 주소로 보냈다면"},trade:(e,t)=>`${ct(e)}${t?" (수수료 포함)":""}`,now:"지금",atAddress:e=>`입금 주소에 ${re(e)}`,left:e=>`
… 그 밖에 ${e}개. 앱에서 모두 볼 수 있습니다.`,hidden:`

거래한 사람과 잔고: ${It("가려짐")}`,practice:`

<i>연습은 공개 기록에 남지 않습니다.</i>`,sofar:(e,t)=>{if(t.others===void 0||t.way[0].tie.clue==="soon")return fe.ko.eye.why(t);const[n,o]=ai(e),s=!o||o.asPut||o.others===void 0?"넣었습니다":o.others?`넣었고, 그중 ${o.others}명은 ${re(o.amount)} 이상을 넣었습니다`:`넣었지만, ${re(o.amount)} 이상을 넣은 사람은 없습니다`;return`입금한 뒤로 ${n?`다른 이용자 ${n.others}명이 ${re(n.amount)} 이상을 ${s}`:`다른 이용자가 ${re(o.amount)}도 넣지 않았습니다`}.${t.joined?" 연습이라 버튼으로 불러온 이용자들입니다.":""}${t.partly?` ${fe.ko.eye.partly}`:""}${o?.asPut?` ${fe.ko.eye.asPut(o.amount)}`:""}`},better:`<blockquote expandable><b>더 잘 숨으려면</b>
${Object.values(fe.ko.eye.tips).map(e=>`• ${e}`).join(`
`)}

AnomaPay에 있는 돈은 모두 한 주소에 있어서, 늘어나는 것을 누구나 봅니다. 그래서 그만큼 넣은 다른 이용자가 몇 명인지 셉니다. 몇 번을 넣든 한 주소는 한 사람으로 셉니다.</blockquote>`},search:{result:e=>(e?`🔎 <b>공개 기록에 주소가 있습니다</b>

있어서는 안 되는 일입니다. 마지막 거래를 누가 했는지 누구나 알 수 있습니다. 거래를 멈추고 알려 주세요.
${Rr.replace("https://","")}`:`🔎 <b>공개 기록에 주소가 없습니다</b>

마지막 거래의 공개 기록을 전부 읽었지만 입금 주소는 없었습니다.`)+`

기록은 공개 서버에서 받았습니다. 그 서버는 누군가 이 거래를 봤다는 것만 알고, 누구인지는 모릅니다. 직접 열면 BscScan이 IP 주소를 알게 됩니다.`,silent:`🔎 <b>지금은 찾아볼 수 없습니다</b>

답하는 공개 서버가 없습니다. 잠시 뒤 다시 눌러 주세요.`},waitCrowdSet:(e,t,n,o)=>`🔔 <b>더 잘 숨을 때 알려 드리겠습니다</b>

${re(e)} 이상을 넣은 다른 이용자가 충분히 많아질 때까지 기다립니다. ${t===void 0?"얼마나 걸릴지는 지금 알 수 없습니다.":fe.ko.takes(t)} 그 뒤로도 길게는 12시간을 더 둡니다. 언제 알렸는지 남이 계산해 낼 수 없게 하려는 것입니다.${n?`

그때 이 주문을 다시 가져오겠습니다.`:""}${o?`

그때까지 일주일에 한 번은 앱을 열어 아무거나 눌러 주세요. 일주일 동안 아무것도 누르지 않으면 폰의 브라우저가 열쇠를 지울 수 있습니다. 지워져도 24개 단어로 되찾습니다.`:""}`,askToTap:`🔑 <b>앱을 열어 아무거나 한 번 눌러 주세요</b>

제가 아는 한 5일 동안 앱에서 아무것도 누르지 않으셨습니다. 일주일이 되면 폰의 브라우저가 앱이 저장한 것을 지울 수 있고, 그러면 열쇠도 함께 지워집니다. 열어서 보기만 해서는 안 됩니다.

그사이 이 채팅을 거치지 않고, 예를 들어 즐겨찾기로 열어 쓰셨다면 괜찮습니다. 저는 그것을 알 수 없습니다.

지워져도 24개 단어로 되찾습니다.`,notWaiting:"알겠습니다. 기다리지 않겠습니다.",goodMoment:(e,t,n,o,s)=>`👁️ <b>${n==="well"?"이제 잘 숨을 수 있습니다":"전보다 잘 숨을 수 있습니다"}</b>

돈이 들어온 뒤로 다른 이용자 ${t}명이 ${re(e)} 이상을 넣었습니다. `+(n==="well"?"그만큼 거래하면 이제 누가 했는지 알기 어렵습니다.":"지금 그만큼 거래하면 누가 했는지 남이 몇 사람으로 좁힐 수 있습니다. ")+(n==="hint"?"넣은 금액과 비슷한 금액이라, 아무리 오래 두어도 단서가 남습니다. 금액을 줄이면 더 잘 숨습니다.":n==="well"||o===void 0?"":fe.ko.hardIn(o))+(s?`

미뤄 둔 주문: ${ue(s)}`:""),noCount:e=>`👁️ <b>숨기 좋은 때를 지금은 알 수 없습니다</b>

${e}부터 누가 얼마를 넣는지 알려 주는 공개 서버가 없어서, 다른 이용자가 몇 명인지 셀 수 없습니다. 계속 확인하고, 알게 되면 알려 드리겠습니다.

기다리지 않으실 거라면, 입금한 뒤 되도록 오래 있다가 거래하세요. 한 시간보다 하루가 훨씬 낫습니다.`,late:e=>`<i>${e}에 있었던 일입니다. 이제야 알려 드립니다.</i>`,stop:(e,t,n,o,s)=>`📉 <b>산 코인이 ${s}% 이상 내렸습니다</b>
${ue(`${le(e)}, 구매가보다 ${it(t)} 내림. 구매 금액 ${re(n)}, 지금 ${re(o)}`)}

손절할까요? 승인하기 전에는 아무것도 팔지 않습니다.

${s}%라는 기준은 설정에서 바꿀 수 있습니다.`,profit:(e,t,n,o,s)=>`📈 <b>산 코인이 ${s}% 이상 올랐습니다</b>
${ue(`${le(e)}, 구매가보다 ${it(t)} 오름. 구매 금액 ${re(n)}, 지금 ${re(o)}`)}

익절할까요? 승인하기 전에는 아무것도 팔지 않습니다.

${s}%라는 기준은 설정에서 바꿀 수 있습니다.`,kept:e=>`${le(e)}: 그대로 둡니다. 가격이 절반쯤 되돌아오거나 더 사기 전에는 같은 알림을 보내지 않습니다.`,alerts:(e,t,n,o,s)=>{const a=[t!==null&&`${t}% 내리`,n!==null&&`${n}% 오르`].filter(Boolean).join("거나 ").replace(/내리$/,"내릴").replace(/오르$/,"오를"),r=[...o.length?[`<b>살 수 있게 되면 알림</b>
${o.map(Z).join(`
`)}`]:[],...s?[`<b>더 잘 숨을 때 알림</b>
${re(s.sum)} 거래${s.putOff?`
미뤄 둔 주문: ${Z(s.putOff)}`:""}`]:[]],i=[...e.length?[e.join(`
`)]:[],...r];return`🔔 <b>알림</b>

${i.length?`${i.join(`

`)}

지우려면 아래에서 누르세요.`:"아직 없습니다."}

<code>비앤비 1000 넘으면 알려줘</code>, <code>페페 10% 내리면 알려줘</code>처럼 보내면 추가됩니다.${a&&`

산 코인이 ${a} 때도 알려 드립니다.`}`},alertLine:(e,t,n)=>`${e.emoji} ${Z(Se(e))} ${we(n)} USDT ${t==="above"?"이상":"이하"}`,alertShort:(e,t,n)=>`${Qn(e)} ${we(n)} ${t==="above"?"이상":"이하"}`,alertHead:`🔔 <b>이렇게 되면 알려 드리겠습니다</b>

`,alertSet:(e,t,n)=>`${e}

지금 ${we(t)} USDT. ${it(n)==="0%"?"거의 다 왔습니다.":`${it(n)} 더 ${n>0?"올라야":"내려야"} 합니다.`}`,ofCost:(e,t)=>` 구매가보다 ${e}% ${t==="above"?"높은":"낮은"} 가격입니다.`,alertPassed:(e,t)=>`${le(e)}: 이미 그 가격입니다. 지금 ${we(t)} USDT입니다.`,alertFar:(e,t,n)=>`${e.emoji} <b>${le(e)}</b>

지금 가격은 ${we(n)} USDT라 차이가 큽니다. ${we(t)} USDT가 맞나요?`,untraded:`

지금은 AnomaPay에서 이 코인을 거래할 수 없습니다.`,alertHit:(e,t,n,o)=>`🔔 <b>${Z(Se(e))}, ${we(t)} USDT에 닿았습니다</b>

지금 ${we(n)} USDT, 알림을 건 뒤로 ${_e(o)}.

아무것도 거래하지 않았습니다.`,later:fe.ko.later,order:fe.ko.order,laterAsk:e=>`${Je.later(e)}할까요?`,laterSet:e=>`그 가격이 되면 물어보겠습니다. <b>${Je.laterAsk(e)}</b>
승인하기 전에는 아무것도 거래하지 않습니다.`,laterDue:(e,t,n,o,s)=>`🔔 <b>${Z(Se(e))}, ${we(t)} USDT에 닿았습니다</b>

지금 ${we(n)} USDT, 부탁하신 뒤로 ${_e(o)}.

${ue(Je.laterAsk(s))} 승인하기 전에는 아무것도 거래하지 않습니다.`,blind:(e,t)=>`⚠️ <b>가격을 볼 수 없는 코인이 있습니다</b>
${ue(`${wi(e)}${e.length>3?` 외 ${e.length-3}개`:""}`)}

${t}부터 가격이 들어오지 않습니다. 다시 들어올 때까지는 가격 알림도, 산 코인이 많이 내리거나 올랐다는 알림도 보내 드리지 못합니다. 들어오면 이어서 지켜봅니다.`,tooManyAlerts:e=>`알림은 ${e}개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.`,anyNew:"새로 들어오는 코인 모두",wantSet:(e,t)=>`🔔 <b>살 수 있게 되면 알려 드리겠습니다</b>
${Z(e)}

AnomaPay 목록을 10분마다 봅니다.${t?" 거기에 이 이름으로 올라와야 알아볼 수 있습니다.":""} 알려 드리기만 하고, 저절로 사지 않습니다.`,wantByTicker:e=>`“${Z(e)}”: 이 이름으로는 알아볼 수 없습니다. AnomaPay 목록에는 영어 이름만 있습니다. 영어 약자나 컨트랙트 주소로 다시 보내 주세요. 예: <code>WIF 들어오면 알려줘</code>`,wantDeaf:e=>e?"저는 가짜 돈으로만 움직여서, 새 코인이 들어와도 소식을 듣지 못합니다.":"지금은 여기서 AnomaPay 목록을 읽을 수 없어서, 새 코인이 들어와도 알 수 없습니다.",wantHere:e=>`${le(e)}: 이미 들어와 있습니다. 지금 거래할 수 있습니다.`,wantCame:(e,t)=>`🆕 <b>이제 살 수 있습니다: ${le(e)}</b>

AnomaPay에 들어오면 알려 달라고 하셨던 코인입니다.${t?`

이름이 같은 다른 코인일 수도 있습니다. 구매하기 전에 찾던 코인의 컨트랙트가 맞는지 보세요.
<code>${t}</code>`:""}`,newCoins:(e,t)=>`🆕 <b>AnomaPay에 새 코인이 ${t===1?"":`${t}개 `}들어왔습니다</b>
${e.map(n=>`${n.emoji} ${le(n)}`).join(`
`)}${t>e.length?`
외 ${t-e.length}개`:""}

모르는 코인이면 누가 만들었는지 먼저 알아보세요. 저는 AnomaPay가 거래한다는 것만 압니다.`,tooManyWanted:e=>`기다리는 코인은 ${e}개까지 적어 둘 수 있습니다. 먼저 하나를 지워 주세요.`,tooManyWantedThere:e=>`기다리는 코인은 ${e}개까지 적어 둘 수 있습니다. 설정의 “걸어 둔 예약과 알림”에서 먼저 하나를 지워 주세요.`,when:fe.ko.when,plans:e=>`🗓️ <b>예약 구매</b>

${e.length?`${e.join(`
`)}

지우려면 아래에서 누르세요.`:"아직 없습니다."}

<code>매일 9시 비앤비 5달러 사줘</code>, <code>매주 월요일 저녁 8시 테슬라 20달러</code>처럼 보내면 추가됩니다.

저는 물어보기만 합니다. 살 때마다 승인이 필요합니다.`,planLine:(e,t,n)=>`${e.emoji} ${Z(Se(e))} ${re(t)}어치, ${n}`,planShort:(e,t,n)=>`${Qn(e)} ${re(t)}, ${n.every==="day"?"매일":n.every==="week"?ui[n.weekday??1]:`${n.monthday??1}일`} ${De(n.hour)}:${De(n.minute)}`,planSet:(e,t,n,o)=>`🗓️ <b>때가 되면 물어보겠습니다</b>

${e}
첫 번째: ${t}부터 한 시간 안${n?` (${Z(n)})`:""}${o}

살 때마다 승인이 필요합니다.

👁️ 늘 같은 때에 같은 금액만큼 사면, 모두 같은 사람의 거래라는 것을 남이 알아챌 수 있습니다. 그래서 물어보는 시각을 매번 바꿉니다. 금액도 가끔 바꿔 보세요.`,countInUtc:`

앱을 한 번 열기 전까지는 세계 표준시(UTC)로 셉니다. 한국 시간보다 9시간 늦습니다. 그 뒤로는 계신 곳의 시간으로 셉니다.`,planDue:(e,t,n,o)=>`🗓️ <b>예약한 구매 시간입니다</b>
${ue(`${e.emoji} ${le(e)} ${re(t)}어치${o===void 0?"":`, 지금 가격 ${we(o)} USDT`}`)}
${n}

승인하기 전에는 아무것도 사지 않습니다.`,planUntraded:e=>`🗓️ <b>예약한 구매 시간인데 지금은 살 수 없습니다</b>
${ue(e)}

지금은 AnomaPay에서 이 코인을 거래할 수 없습니다. 다음 예약 때 다시 물어보겠습니다.`,planMissed:(e,t)=>`🗓️ <b>예약한 구매를 놓쳤습니다</b>
${ue(e)}

아무것도 사지 않았습니다. ${t}에 물어봤어야 하는데 그러지 못했습니다. 다음 예약 때 다시 물어보겠습니다.`,planSkipped:"이번은 건너뜁니다. 다음 예약 때 다시 물어보겠습니다.",planGoing:"이 예약 구매는 이미 나갔습니다. 끝나면 여기로 알려 드립니다.",planDone:e=>`이 예약 구매는 이미 했습니다: ${e}. 다음 예약 때 다시 물어보겠습니다.`,planStopped:"예약을 지웠습니다. 다시 묻지 않습니다.",tooManyPlans:e=>`예약은 ${e}개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.`,limit:e=>e===null?"제한 없음":re(e),settings:e=>`⚙️ <b>설정</b>

한 번에 최대: ${e.trade}
하루에 최대: ${e.day}
산 코인이 내리면 알림: ${e.fall}
산 코인이 오르면 알림: ${e.rise}
코인과 금액 가리기: ${e.covered?"켜짐":"꺼짐"}

한도를 넘는 주문은 받지 않습니다. 앱에서 직접 살 때는 한 번 더 묻습니다.

가리기: 제가 먼저 보내는 소식의 코인과 금액은 눌러야 보입니다. 잠긴 화면에서 남이 읽지 못하게 하려는 것입니다. 가격 알림은 가리지 않습니다.`,covered:"<i>잠긴 화면에서 남이 읽지 못하도록 코인과 금액을 가렸습니다. 누르면 보입니다. 설정에서 바꿀 수 있습니다.</i>",offWord:"꺼짐",ruleAsk:{maxPerTrade:"한 번에 최대 얼마까지 살 수 있게 할까요? (USDT)",maxPerDay:"하루에 최대 얼마까지 살 수 있게 할까요? (USDT)",stopLossPct:"구매가보다 얼마나 내리면 알려 드릴까요?",takeProfitPct:"구매가보다 얼마나 오르면 알려 드릴까요?"},ruleOwn:"하나를 누르거나, 원하는 숫자를 적어 주세요.",ruleSet:`바꿨습니다.

`,forgetAsk:`<b>제가 아는 것을 모두 지울까요?</b>

• 텔레그램 ID, 언어, 시간대
• 계좌의 주소와 보기 전용 열쇠, 거래 목록
• 설정, 알림, 예약 구매, 주문, 가짜 돈

그다음부터는 잔고를 읽거나 미리 알려 드릴 수 없습니다.

돈은 계좌에 그대로 있고, 그 열쇠는 폰에 있습니다. 이 대화는 텔레그램에 보관되니, 지우려면 텔레그램에서 지우세요.`,forgotten:e=>(e?"<b>모두 지웠습니다</b>":`<b>잊었지만, 아직 다 지우지는 못했습니다</b>

${Jn.ko}`)+`

계좌와 돈은 앱에 그대로 있습니다. 다시 지켜보게 하려면 앱 설정에서 켜세요.`,notWatching:e=>`<b>이제 이 계좌를 지켜보지 않습니다</b>

보기 전용 열쇠를 지웠습니다. 그래서 잔고를 읽거나 미리 알려 드릴 수 없습니다.${e?"":` ${Jn.ko}`} 주문은 여기서 계속할 수 있습니다. 버튼을 누르면 앱이 그 거래 화면으로 열립니다.

이 열쇠는 바꿀 수 없습니다. 누가 전에 베껴 갔을 것 같으면 앱 설정에서 새 계좌를 만들고 돈을 옮기세요. 저를 다시 켜는 것도 거기서 할 수 있습니다.`,profile:{short:"내 주소를 남기지 않는 BNB Chain 거래 봇. 기록에는 거래만 남고, 누가 했는지는 남지 않습니다. 비공식, 오픈소스.",about:`거래는 보여도, 누군지는 안 보입니다.

• AnomaPay 안에서 사고팔아서 공개 기록에 누가 했는지 남지 않습니다
• 돈을 움직이는 열쇠는 폰에만 있습니다. 봇은 볼 수만 있습니다
• 가격 알림, 예약 구매, 산 코인이 많이 내리거나 오를 때 먼저 말을 겁니다
• 가짜 돈으로 전부 해 볼 수 있습니다

비공식 오픈소스 프로젝트이며, Anoma, AnomaPay, Binance가 만든 것이 아닙니다.`,commands:{start:"메뉴",buy:"구매",sell:"판매",balance:"내가 가진 것",stranger:"남이 보는 것",alerts:"알림",plans:"예약 구매",settings:"한도와 그 밖의 설정",practice:"가짜 돈으로 연습",language:"한국어 / English",help:"쓸 수 있는 말",forget:"봇이 아는 내 정보 지우기"},menuButton:"앱"}},$n={en:Xe,ko:Je};function jd({openly:e,coverTold:t,lang:n},o){if(e)return{text:kr(o),explains:!1};const s=!t&&Kc(o);return{text:s?`${o}

${$n[n??"en"].covered}`:o,explains:s}}const Ud=`abandon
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
`),Qo=e=>e.normalize("NFKC").toLowerCase().split(/[^\p{L}]+/u).filter(Boolean),_s=new Set(Ud);function Ut(e){const t=[...new Set(Qo(e))];return{words:t.length,known:t.filter(n=>_s.has(n)).length}}const Xo=[3,4,5,6,7,8];function Wd(e){const t=Array.from({length:e.length+1},()=>new Set);t[e.length].add(0);for(let n=e.length-Xo[0];n>=0;n--)for(const o of Xo)if(_s.has(e.slice(n,n+o)))for(const s of t[n+o]??[])t[n].add(s+1);return t}const Fd=e=>e.length>=8*Xo[0]&&[...Wd(e)[0]].some(t=>t>=8),Rd=/(?<![\w/])(?:0x)?(?:[\da-f]\s?){63}[\da-f](?![\da-z])/i;function Hd(e){if(Rd.test(e))return"key";const{words:t,known:n}=Ut(e);if(t>=12&&n>=t*.8||Qo(e).some(Fd))return"words";let o=0;return Qo(e).some(s=>(o=_s.has(s)?o+1:0)>=8)?"words":void 0}const _d=/(?:https?:\/\/|\bwww\.)\S+|\b[a-z\d-]+(?:\.[a-z\d-]+)*\.[a-z]{2,}\/\S+/gi,Aa=/0x(?:[\da-fA-F]{64}|[\da-fA-F]{40})(?![\da-zA-Z])|(?<![\da-zA-Z])(?=[A-Za-z]*[1-9])[1-9A-HJ-NP-Za-km-z]{32,}(?![\da-zA-Z])/g;function Yd(e,t,n){const o=l=>{const d=Pt(e,l)??Pt(e,n?.(l)??"");return d?.symbol===J?void 0:d?.address};let s=!1,a;const r=new Set;return{text:t.replace(_d,l=>{const d=l.match(Aa)??[];if(!d.length)return l;const h=d.map(o).findLast(Boolean);return s||=!h,` ${h??""} `}).replace(Aa,l=>{const d=o(l);return d?r.add(d):Pt(e,l)||(a??=l),d??l}),lost:s,stranger:a,coin:r.size===1?[...r][0]:void 0}}const ki=["what","real","instead","private","others","wait","connect","safe","words","cost","time","where","law","gone","stocks","none","advice","history"],qd=e=>ki.includes(e),vi=[/\b(?:connect(?:ing)?|import(?:ing)?) (?:\w+ ){0,2}wallet\b|\bwallet ?connect\b|^(?:bsc|bnb (?:smart )?chain)\W*$|(?<!\bto (?:my |a |the )?)\bmeta ?mask\b|\b(?:credit|debit|bank) (?:card|transfer|account)s?\b|\b(?:pay|buy|fund|deposit)\b.* (?:with|by|using|via) (?:a |my )?(?:card|bank|visa|paypal|apple pay|fiat)\b|\b(?:send|transfer|deposit|pay|buy)\b.* from (?:an? |my )?(?:exchange|binance|upbit|coinbase|bybit|okx|kraken)\b(?!.* to 0x)/,/(?:지갑|월렛)\S* ?(?:연결|연동|가져오)|메타 ?마스크(?!로 (?:\S+ )?(?:보내|출금|송금|빼))|(?:카드|원화|현금|계좌 ?이체|토스|페이팔|(?:카카오|네이버|애플) ?페이)(?:로|으로)? ?(?:\S+ )?(?:사|살|산|결제|충전|입금|돼|되|가능)|(?:업비트|빗썸|코인원|바이낸스|바이비트|거래소)에서\S* ?(?:\S+ )?(?:보내|입금|옮|넣|출금|송금)/],Ai=[/\b(?:leverage\w*|margin|futures|perps?|perpetuals?|shorting|airdrops?|referrals?|refer a friend|invite (?:codes?|links?|friends?)|promo ?codes?|staking|apy|presale|not on offer|(?:have|has|is there|got) (?:a|an|your own|its own) (?:own )?(?:token|coin))\b|^(?:can i |i want to |let'?s )?(?:go )?(?:long|short) (?:on )?(?!time|ago|term|answer|version|story)\$?[a-z]/,/레버리지|마진 ?거래|선물(?! ?(?:하|줄|주|받|로))|공매도|숏(?=$| |치|잡|포지션)|롱(?=$| |치|잡|포지션)|에어 ?드[랍롭]|추천인|초대 ?(?:코드|링크)|친구 ?초대|레퍼럴|스테이킹|(?:자체|너네|니네) ?(?:토큰|코인)|안 ?되는 ?(?:것|거|기능)/],Sa=(...e)=>new RegExp(e.map(t=>t.source).join("|")),zd=[Sa(/\b(?:are you|is (?:it|this|that|the (?:telegram )?(?:bot|app|page|server)|anomaeasy)) (?:(?:already|now|really|actually|just|only|still|even|all|currently|an?|in|on) )*(?:live|launched|released|deployed|hosted|online|running|working|demo|prototype|mock-?up|beta|production)\b(?! prices?\b)/,/\bis (?:it|this|that|the (?:bot|app)) (?:(?:really|actually|even|for) )*real\b|\b(?:test|main)-?net\b/,/\bwhen (?:does|do|will|is|are) (?:it|this|you|the (?:bot|app)) (?:(?:go|going|be) )?(?:live|launch\w*|out|released?|available)\b|\b(?:launch|release) date\b/,/\b(?:find|use|reach|try|open|start|available|live) (?:(?:it|this|you|the bot|already|now) )*(?:on|in) telegram\b|\bwhere(?:'s| is| can i find) the (?:telegram )?bot\b|\bcan (?:i|we|anyone|people) (?:already |really )?use (?:it|this|you|the (?:bot|app)) (?:now|yet|already|today)\b/,/\b(?:has|have|was|were|did|is) (?:it|this|that|you|any(?:one|body)|some(?:one|body)|the (?:bot|app))\b.*\b(?:tested|test (?:it|this|that)|(?:tried|used) (?:it|this|that)|been (?:used|tried)|proven)\b|\b(?:works?|tested|tried|used?) (?:\w+ ){0,2}with (?:real|actual) (?:money|funds|usdt)\b/,/\bhow many (?:real |actual )?(?:trades|swaps) (?:have|has|did) (?:you|it|the bot|any(?:one|body))\b|\bare (?:these|those|they) real trades\b/,/^(?:so |and |but |ok )?does (?:it|this|that|the (?:bot|app)) (?:(?:really|actually|even) )?work(?: (?:now|yet|already|for real|at all|(?:on|in) telegram))?\W*$/),Sa(/데모(?:야|예|인|임|지|죠|\?|$)|시제품|프로토타입|베타(?:야|예|인|임|버전| |테스트|\?|$)|(?:테스트|메인) ?넷/,/(?:출시|런칭|론칭|오픈(?! ?소스))(?!\S* ?(?:코인|종목|주식|토큰))|언제 ?(?:쯤 ?)?열|열려 ?있|열렸|아직 ?안 ?열/,/텔레그램에서?(?:도|는)? ?(?:(?:이미|벌써|지금|진짜|정말) ?)*(?:돼|되(?:나|는|니)|됩|열|있|쓸 ?수|써 ?볼)|(?:봇|서버)\S* ?(?:어디 ?있|켜져|켜 ?있|돌아가|열려)|^(?:지금|이제|벌써|바로) ?(?:바로 ?)?(?:쓸|써 ?볼|사용할) ?수 ?있(?!는)/,/(?:진짜|실제) ?(?:돈|거래)\S*(?: \S+)? ?(?:해 ?봤|해 ?본|써 ?봤|써 ?본|돌려 ?봤|테스트|시험|검증|했어|했나|했습|한 ?적)|테스트\S* ?(?:해 ?봤|했|됐|된|해 ?본)/,/(?:실제로|정말|진짜(?:로)?) ?(?:\S+ )?(?:돼|되(?:나|는|니|냐|지|요|죠)|됩|작동|동작|돌아가|써 ?봤|거래해 ?봤)|^(?:이거|이게|이건|여기) ?(?:진짜|실화|리얼)(?:야|예요|에요|인가|냐|임|입니까)/)],Kd=[/\bcopy ?trad(?:e|es|er|ers|ing)\b|\b(?:copy|copies|copying|mirror|mirroring|follow|following) (?!(?:\w+ ){0,2}(?:address|account|order|hash|link|id)\b|my wallet\b)(?:(?:a|the|an?other|other|some|smart|big|my|someone'?s?|somebody'?s?|people'?s|what) )*(?:trad(?:e|es|er|ers|ing)|whales?|wallets?|people|others|money|influencers?|kols?|me)\b|\bwhat (?:are|do|did|is|have) (?:the )?(?:other(?:s| people| users| traders)?|people|whales?|every(?:one|body)|smart money|most (?:people|users|traders))\b(?!.*\b(?:see|sees|seeing|seen|know|knows|learn|find|tell|think|notice|read|say|view)\b).*\b(?:buy|buying|bought|sell|selling|sold|trad(?:e|es|ed|ing)|hold|holding)\b|\b(?:most|top|highest)[- ](?:traded|held|bought) (?:coins?|tokens?|stocks?)\b/,/(?:^|\s)(?:남|남들|다른 ?(?:사람|이용자)(?:들)?|고래(?:들)?|다들|사람들)(?:은|는|이|가)? ?(?:지금 |요즘 |주로 |보통 )?(?:뭐|뭘|무엇|무슨|어떤|어느)\S* ?(?:\S+ )?(?:사(?:$|[?\s는나요고])|샀|산|거래|보유|갖|가지)|(?:남|남들|고래|지갑|거래|매매|트레이더|사람)\S* (?:\S+ )?따라 ?(?:사|살|하|할|해|거래|매매|투자)|카피 ?(?:트레이딩|트레이드|매매)|(?<!(?:^|\s)(?:내|제|나|저|너무)\S* (?:.* )?)(?:제일|가장|많이) ?(?:많이 )?(?:거래(?:되|돼|된|하)|산|사는|사고 ?있는|보유한|들고 ?있는)\S* ?(?:코인|종목|거|것|토큰|주식|$)/],Gd=[["connect",...vi],["none",...Ai],["instead",/\b(?:instead of|rather than|why not|better than|different from|difference|have (?:its|their) own|my (?:own |existing )?anoma ?pay account)\b.*(?:anoma|app|bot|here|$)|\banoma\w* .*\b(?:own (?:app|bot)|telegram bot)\b/,/(?:아노마 ?페이|anoma ?pay).*(?:앱|계좌|계정|봇|차이|말고|대신|있는데|되지)/],["deposit",/\b(?:sent|deposit\w*|transferred|paid in)\b.*(?:n't|\b(?:not|never|nothing|missing|where))\b|\bnot (?:arrived?|showing|received)\b|\bwhere (?:do|can) i (?:get|find|buy) (?:some )?usdt\b/,/(?:입금|돈|송금|보냈)\S* (?:\S+ )?안 ?(?:와|왔|보여|보이|떠|뜨|나와|도착)|안 ?들어[왔와오]|어디로 ?(?:\S+ )?(?:보내|넣|입금)/],["wait",/\b(?:how (?:long|many (?:days|hours))|when|why|do i|should i|must i|have to|need to)\b.*\bwait(?:ing)?\b(?!.*\b(?:finish\w*|done|complet\w*|arriv\w*|confirm\w*|go through)\b)|\b(?:how (?:long|soon)|when)\b.*\bafter (?:a |the |my |i )?(?:deposit\w*|put\w*|pay\w*)|\bwhen (?:should|can|do|may|must) i (?:start |make )?(?:a |my |the )?(?:first )?trad(?:e|ing)\b|\b(?:well|better) hidden\b|\bhide better\b|\b(?:until|when|how long)\b.* hidden\b|\b(?:hard|hardly|easy|easily)\b.*\blink(?:ed)?\b|\blucky guess\b|\bnarrow\w*\b|\bcount\w* (?:the )?other|\bcrowd\b|\banonymity set\b|\bhow many (?:people|users|others|traders)\b/,/쉽게 ?알 ?수|짐작(?:으로)?|좁(?:힌|힐|혀|아|은)|어떻게 ?(?:세|셌|셉)|언제(?:쯤)? ?숨|왜 ?기다|며칠|몇 ?일(?!전)|얼마나 ?(?:오래 ?)?기다|기다려야|언제(?:쯤|부터)? ?(?:거래|매매)(?!.*(?:끝|완료|체결))|지금 ?(?:바로 ?)?(?:거래|매매)\S* ?(?:돼|되|괜찮|될까)|(?:입금|넣)\S* (?:\S+ )?(?:바로|곧바로|곧장|언제|얼마나(?! ?걸))|잘? ?숨[기을] ?(?:좋을 ?)?때|몇 ?명|(?:사용자|이용자|유저) ?수/],["words",/\b(?:seed|mnemonic|recovery|back ?up|restore|private keys?|secret (?:keys?|phrase|words?)|24 words|(?:lost|lose|losing|forgot|forget|find|where are|what are) (?:my |the )?words|password|log ?in|(?:lost|lose|losing|broke|change[ds]?|new|two|both|second|another|other|different) (?:my |a |the )?(?:phones?|devices?)|(?:phone|device) (?:is |was |got |gets )?(?:lost|stolen|broken|dies|died))\b/,/시드|니모닉|복구|복원|되찾|백업|(?:개인|비밀|프라이빗) ?키|단어|비밀 ?번호|비번|로그인|(?:폰|기기)[을를이가은는]? ?(?:잃|분실|잊|바꾸|바꿨|바뀌|고장|도난|훔|깨)|(?:새|다른|두) ?(?:폰|핸드폰|휴대폰|기기)|기기 ?변경/],["safe",/\b(?:safe|safety|safely|secure|security|hack(?:s|ed|ers?|ing)?|steal(?:s|ing)?|stolen|scam\w*|legit|rug(?:pull)?|trust(?:ed|worthy)?|audit(?:s|ed)?|why (?:do|does|can|should|must) .*\b(?:see|know|watch|read|look at)\b.*\b(?:my (?:balance|account|money|trades|coins)|everything)|custody|(?:non-?)?custodial|risk(?:s|y)?|keys?|lose (?:my |all )*(?:money|funds)|a lot of money|run(?:s|ning)? away|exit scam|rug me|can you (?:really )?not (?:take|touch|spend|move) my)\b/,/왜 ?(?:\S+ )*(?:잔고|계좌|거래|돈)\S*(?: (?:\S+ )?)?(?:보|봐|볼|아는|알)|(?:잔고|계좌|거래|돈)\S* ?왜 ?(?:보|봐|볼|아는|알)|안전|보안|해킹|해커|훔쳐|훔치|먹튀|사기(?:야|인|예|이|임|냐|는|죠|꾼|아)|믿을|믿어도|믿고|위험|열쇠|(?:^| )키[는를가은] |떼먹|튀면|도망|큰 ?돈|(?:가져|빼)(?:가|갈)/],["real",...zd],["law",/\b(?:(?:around|evad\w*|avoid\w*|bypass\w*|break\w*) (?:the |any )?(?:rules?|laws?|regulations?|sanctions?|kyc|taxes)|(?:money )?launder\w*|aml|sanction(?:s|ed)|regulat\w+|complian\w+|criminals?|tax evasion|mixer|tornado(?: cash)?)\b/,/규제|(?:자금 ?)?세탁|탈세|범죄|(?:규칙|법)[을이]? ?(?:피|어기)|믹서|토네이도/],["gone",/\b(?:disappears?|vanish(?:es)?|offline|(?:shuts?|goes) down|(?:is|are) (?:the |your )?(?:anoma ?pay|bot|servers?|service|app|wallet|site|it|this) down|goes (?:away|bankrupt)|stops? (?:working|running)|(?:if|when) .*(?:stops?|closes?|gone|dies|fails?))\b/,/(?:봇|서버|페이|서비스|회사|아노마)\S* ?(?:사라|없어|망하|망해|망할|멈추|멈춰|멈출|꺼지|꺼져|닫|중단|종료|죽|파산)|(?:사라지|없어지|망하|멈추)면/],["time",/\b(?:how (?:long|fast|quick|slow)|slow(?:er)?|fast(?:er)?|quick(?:er)?|speed|stuck|pending|takes? (?:so |too |this )?long|snip(?:e|er|ing)|did (?:it|that) (?:work|go through))\b/,/얼마나 ?걸|오래 ?걸|시간[이은]? ?(?:얼마나|오래|걸)|느려|느린|느리|빨라|빠르|빠른|속도|몇 ?(?:분|초)|언제 ?(?:끝|완료|체결)|안 ?끝나|멈췄|멈춘|스나이[핑퍼]/],["cost",/\b(?:fees?|gas|slippage|commissions?|costs?|charges?|expensive|free|minimum|mev|front[- ]?run\w*|sandwich\w*|business model|revenue|how do (?:you|they) (?:make|earn) money)\b|^how much(?: is (?:it|this))?\W*$/,/수수료|가스비|슬리피지|비용|공짜|무료|떼(?:가|어)|최소 ?(?:금액|주문|거래|얼마|몇)|수익 ?모델|돈 ?(?:은 |을 )?어떻게 ?벌|프론트 ?러닝|샌드위치|^(?:이거 ?|이건 ?)?얼마(?:야|예요|에요|죠|지|인가요?|입니까)?\W*$/],["private",/\b(?:private|privately|privacy|anonym\w*|track(?:s|ed|ing|able)?|trac(?:e|es|ed|eable|ing)|visible|hidden|hides?|public(?:ly)?(?: record)?|on-?chain|bscscan|zk|zero[- ]knowledge|gdpr|(?:my |log(?:s|ging)? (?:my )?)ip(?: address)?|(?:who|can|could|do|does|will) (?!i\b|you know\b).*\b(?:sees?|knows?|find out|read|tell (?:that|who|it)|find me|follow me))\b/,/익명|영지식|(?:^| )zk|아이피|개인 ?정보|추적|프라이버시|사생활|공개|들키|(?:주소|정보|이름)\S* (?:다 )?(?:보여|보이|봐|보나)|(?:누가|남이|남들이|남한테|다른 ?사람|바이낸스|정부|국세청|경찰|텔레그램|친구).*(?:알|볼|봐|보|읽)|(?:숨|가려|감춰)\S* ?(?:지|져|졌|줘|주|나|돼|되)|티 ?(?:나|안)|보이(?:나|냐|니|는|지|죠)|(?:안|진짜|정말|다) 보여|주소\S* 보여/],["stocks",/\b(?:real|actual) (?:shares?|stocks?)\b|\b(?:stocks?|shares?)\b.*\breal\b|\bdividends?\b/,/진짜 ?주식|주식.*(?:진짜|실제)|배당/],["advice",/\b(?:recommend\w*|suggest\w*|advice|gainers?|trending|predict\w*|(?:what|which)\b.*\b(?:buy|good|best)|(?:best|good|hot|popular) (?:coins?|tokens?|stocks?)|what(?:'?s| is) (?:hot|popular|pumping|mooning)|(?:the|bull|bear) market|w(?:h)?en moon)\b/,/추천(?!인)|전망|유망|급등주|좋은 ?(?:코인|종목|주식)|뭐가 ?(?:좋|오를)|뜨는|뜰 ?(?:코인|종목)|(?:많이|제일|가장) ?(?:오른|올랐|떨어진|내린)|핫한|인기|잘 ?나가|시장(?!가)|장 ?(?:어때|분위기)|떡상|\d+ ?배 ?갈/],["history",/\b(?:history|transactions?|trades|(?:last|recent) trade|past orders|statement|export|csv|tax(?:es)?)\b/,/내역|기록|세금|영수증|(?:내|지난|최근|마지막) ?거래/],["where",/\b(?:kyc|passport|id card|identity|verif\w+|sign ?up|regist\w+|e-?mail|phone number|how old|under ?age|minor|country|countries|(?:in|from) the us|usa|united states|america|region|available in|(?:il)?legal|allow(?:s|ed)?|banned|who can use|where (?:can i use|does (?:it|this) work))\b/,/신분증|(?<!수익 ?)인증|가입|이메일|전화번호|나이|미성년|몇 ?살|나라|국가|미국|한국|해외|외국|합법|불법|허용|금지|(?:누가|어디서?) ?(?:쓸|쓰|써|사용|돼|되)/],["what",/\b(?:what(?:'?s| is| are) (?:this|that|you|it|the bot|anoma\w*)|who (?:are you|made|makes|built|runs|owns|created|is behind)|are you (?:an? |the )?(?:bot|human|real|robot|person|ai|binance|anoma\w*|telegram)|official|unofficial|anoma ?pay|open ?source|source code|github|about (?:you|this bot)|different|why should i use|make this|the team|roadmap|hackathon|how (?:does|do) anoma\w* work)\b/,/(?:너|넌|이거|이건|이게|봇)[은는이]? ?(?:대체 |도대체 )?(?:뭐|누구|뭔|무엇|무슨|정체)|공식|누가 ?만(?:들|든)|만든 ?(?:사람|곳|데|것|거)|(?:개발|운영|제작)자|해커톤|로드맵|소스|깃허브|아노마 ?페이|아노마[가는란]? ?(?:뭐|무엇|뭔|뭡)|사람(?:이야|이에요|이세요|인가| 있)|차이|뭐가 ?(?:달라|다르|다른)|왜 ?(?:써|쓰)/],["withdraw",/\b(?:withdraw\w*|(?:get|take|move|pull) (?:my |all |the )*(?:money|funds|usdt) (?:out|back))\b/,/출금|인출|돈\S*(?: (?:\S+ )?)?(?:빼|뺄|뽑|꺼내)/],["deposit",/\b(?:deposit\w*|top ?up|(?:add|put in|fund) (?:my )?(?:money|funds|usdt|account|wallet)|bep-?20)\b/,/입금|충전|돈\S*(?: (?:\S+ )?)?넣/]],Vd=[...vi.map(e=>["connect",e]),...Ai.map(e=>["none",e]),...Kd.map(e=>["others",e]),["cost",/\bminimum (?:amount|trade|order|buy|purchase)\b|최소 ?(?:금액|주문|거래|얼마|몇)|얼마부터/],["history",/\b(?:my|the) (?:last|recent|past|previous) trades?\b/],["instead",/\banoma\w*\b.*\b(?:own (?:app|bot)|telegram bot)\b/],["deposit",/\b(?:which|what) (?:network|chain)\b|(?:어느|무슨|어떤) ?(?:네트워크|체인|망)|(?:돈|입금)\S* ?(?:들어왔|왔|됐|되었)(?!으|을)|들어온 ?(?:거|것|돈)(?! ?(?:사|팔))/],["wait",/\b(?:hard|hardly|easy|easily)\b.*\blink(?:ed)?\b(?!.*\b(?:me|my)\b)|\blucky guess\b|\bnarrow\w*\b/],["private",/\blink(?:s|ed|ing)? (?:(?:this|that|it|my) (?:\w+ )?)?(?:to|with) (?:me|my)\b/],["safe",/\bcan (?:you|it|the bot|this bot|anyone|anybody|somebody|someone|they|anoma\w*) (?:\w+ )?(?:spend|take|use|move|touch|access) (?:all )?(?:of )?my (?:money|funds|coins|usdt|crypto|balance)\b(?!.*\bto\b)|사기 ?(?:아니|아냐|맞)/],["time",/\b(?:trade|order|swap|it|this)(?:'s| is)? (?:still )?(?:stuck|pending)\b|\bis (?:my|the) (?:trade|order|swap|payment) (?:still )?(?:live|open|active|pending|on its way)\b|\b(?:is|was) (?:it|my (?:trade|order|swap|payment)) (?:done|finished|completed?|filled|through)\b|(?:거래|주문|구매|판매|매수|매도|송금|체결|완료)\S* ?(?:됐|되었|된 ?거|끝났)(?!으|을)/],["cost",/(?<!\b(?:no|without) )\bfees?\??$|수수료[는가은]?\??$/]],xa=/\?|^(?:and |so |but |ok |hey |hi |please )?(?:how|what|what's|whats|why|which|who|where|when|is|are|am|can|could|do|does|did|should|will|would|tell me)\b|얼마|어떻|왜|뭐|뭘|뭔|무엇|무슨|언제|누가|누구|어디|어때|(?:나요|까요?|냐|니|죠|되나|돼|되|임)$|알려/,Qd=/\bshould i (?:buy|sell|trade|invest|hold|get)\b|\bwhen (?:do|can|to) (?:i )?(?:buy|sell|trade)\b|언제 ?(?:\S+ )?(?:사|팔)(?:아?야|면) ?(?:좋|돼|되|할|하)|\bwhat to buy\b|\b(?:buy|get|pick|choose) (?:me )?(?:something|anything|the best|a good)\b|\b(?:is|are) .*\bgood (?:buy|investment|time|idea|coin|token)\b|^(?:will|is|are|does|do|can) (?!.*\b(?:alert|tell|notify|remind|if|when|buy|sell)\b).*\b(?:go(?:ing)?(?: to go)? (?:up|down)|pump|dump|moon|rise|crash)\b|(?:^|\s)(?:뭐|뭘|무엇을|어떤 ?거|어느 ?거) ?(?:사지|살까|사야|사면)|추천(?!인)|(?:사면|팔면) ?(?:\S+ )?(?:(?:돈 ?)?벌|돈 ?(?:버|돼|되)|이득|이익|손해|수익)|(?:살까|팔까) 말까|오를까|떨어질까|내릴까|(?:오를|떨어질|내릴) ?(?:것|거) ?같|(?:사|팔아)도 ?(?:돼|되|될|괜찮)/,Xd=/^(?:how|what|what's|whats|which|where|why|who|should|어떻게|어떡해|어디|어디서|뭐|뭐야|뭐라고|뭘|뭐를|무엇을|무엇|무슨|어떤|왜|(?:방)?법[은이을]?)$/,uo=e=>e.normalize("NFKC").toLowerCase().replace(/[’‘`´]/g,"'").replace(/\s+/g," ").trim(),Jo=e=>Xd.test(e),rn=e=>{const t=uo(e);return xa.test(t)||xa.test(t.replace(/[!.~\s]+$/,""))},Jd=e=>Qd.test(uo(e)),Zd=e=>Vd.find(([,t])=>t.test(uo(e)))?.[0];function gt(e){const{words:t,known:n}=Ut(e);if(t>=3&&n===t)return;const o=uo(e);return Gd.find(([,s,a])=>s.test(o)||a.test(o))?.[0]}class eh{constructor(t,{parts:n,broken:o},s){this.raw=t,this.asked=s,this.parts=n,this.broken=o,this.named=this.every("coin").map(a=>a.token),this.coins=[...new Set(this.named)].filter(a=>a.symbol!==J),this.only=this.coins.length===1?this.coins[0]:void 0,this.odd=this.every("odd").map(a=>a.text),this.trade=this.has("buy","sell","swap"),this.rhythm=this.has("every"),this.amounts=this.has("cash","number","percent"),this.negative=n.some(a=>"sign"in a&&a.sign==="-"),[this.condition]=[["if"],["up","down","above","below","hit"],["at"]].map(a=>n.findIndex((r,i)=>a.includes(r.is)&&(r.is!=="at"||this.priced(i)))).filter(a=>a>=0),this.level=this.condition!==void 0||this.has("limit"),this.worth=this.has("price")&&!this.trade&&!this.level&&/\bhow (?:much|many)\b|\bworth\b|얼마|얼만/i.test(t)}parts;broken;named;coins;only;odd;trade;rhythm;amounts;negative;condition;level;worth;has(...t){return this.parts.some(n=>t.includes(n.is))}every(t){return this.parts.filter(n=>n.is===t)}values(t){return[...new Set(this.every(t).map(n=>Number(n.n)))]}korean(t){const n=this.parts[t];return!!n&&"text"in n&&/[가-힣]/.test(n.text)}priced(t){const n=this.parts[this.korean(t)?t-1:t+1];return n?.is==="cash"||n?.is==="number"||n?.is==="percent"&&n.sign!==""&&!this.has("alert")}}const Si=16,po=1e-4,ge=(e,t)=>({kind:"unknown",reason:e,...t&&{word:t}});function mo(e,t){const n=e.coins[0]??(e.odd.length?void 0:t),o=e.odd.filter(s=>!Jo(s));return n?n.swapProviders.length?{token:n}:{no:ge("not-tradable",n.symbol)}:o.length?{no:ge("no-token",o.reduce((s,a)=>a.length>s.length?a:s))}:e.has("swap")||!e.named.length?{}:{no:ge("cash-token")}}function xi(e){const[t,n]=[e.values("cash"),e.values("number")],[o=0,s]=t.length?t:n,a=t.length>0||!e.worth&&(o>=1||e.asked&&!e.trade),r=e.every(t.length?"cash":"number")[0]?.n??"";return!o||s!==void 0||!a||r.length>Si||e.negative||e.has("percent","part","all","except","count")?{sure:!1}:{spend:r,sure:t.length+n.length===1}}function th(e){const t=e.asked?.purpose==="sell"&&!e.trade&&!e.coins.length,n=[...new Set([...e.values("percent").map(r=>r/100),...e.every("part").map(r=>r.n),...t?e.values("number").map(r=>r/100):[]])];if(e.negative||e.has("cash","count")||e.has("number")&&!t||e.every("percent").length+e.every("part").length>1)return;if(e.has("all")&&!e.has("except"))return n.every(r=>r===1)?1:void 0;const[o=0,s]=n,a=e.has("except")&&o>0?1-o:o;return s===void 0&&a>=po&&a<=1?a:void 0}function Ti(e){const[t=0,n]=[...e.every("count").map(o=>o.n??0),...e.values("number")];return!e.has("cash")&&n===void 0&&!e.negative&&t>0&&t<1e15?t:void 0}const Ys=({odd:e},t,n)=>e.length||!n?{kind:"unsure",guess:t,odd:e}:t;function bt(e,t){const{spend:n=e.trade?void 0:t?.spend,sure:o}=xi(e),{token:s,no:a}=mo(e,t?.token);if(a&&!(n&&a.kind==="unknown"&&a.reason==="cash-token"))return a;if(!s)return{kind:"pick",purpose:"buy",...n&&{spend:n},...e.has("memes")?{shelf:"meme"}:e.has("stocks")?{shelf:"stock"}:{}};const r=n?void 0:Ti(e);if(!n)return{kind:"pick",purpose:"buy",token:s,...r&&{many:r}};const i=e.trade&&e.coins.length>0&&!e.has("cash");return Ys(e,{kind:"buy",token:s,spend:n,...i&&{bare:i}},o||t?.spend===n&&!e.has("cash","number","percent","part","all","except","count"))}function Zo(e,t){const n=th(e)??(e.trade||e.has("cash","number","percent","part","count")?void 0:t?.fraction);if(e.has("except")&&!e.has("percent","part","cash","number","count"))return ge("one-at-a-time");const{token:o,no:s}=mo(e,t?.token);if(s)return s;const[a=0,r]=e.values("cash"),[i,c]=n||!o||e.has("percent","part","all")?[]:[Ti(e),r===void 0&&!e.has("number","count")&&!e.negative&&a<1e15?a:void 0];return!o||!n?{kind:"pick",purpose:"sell",...o&&{token:o},...n&&{fraction:n},...i&&{many:i},...c&&{worth:c}}:Ys(e,{kind:"sell",token:o,fraction:n},!0)}function Ta(e){if(!e.has("swap"))return e.has("sell")?"sell":"buy";const t=e.parts.find((o,s)=>o.is==="coin"&&e.parts[s+1]?.is==="to"&&e.korean(s+1));if(t)return t.token.symbol===J?"sell":"buy";if(e.named.length&&!e.coins.length&&e.parts.some((o,s)=>o.is==="coin"&&e.parts[s-1]?.is==="to")||e.named.length===1&&e.coins.length===1&&!e.has("cash","number")&&e.has("percent","part","all"))return"sell";const n=e.parts.filter(o=>o.is==="coin"||o.is==="cash").at(-1);return n&&e.named.length+e.every("cash").length>1&&(n.is==="cash"||n.is==="coin"&&n.token.symbol===J)?"sell":"buy"}function es(e,t){const[n,o,s,a]=[new Set(e.every("every").map(k=>k.every)),new Set(e.every("weekday").map(k=>k.n)),new Set(e.every("monthday").map(k=>k.n)),e.every("time")],[r]=n;if(!(n.size<=1&&o.size<=(r==="week"?1:0)&&s.size<=(r==="month"?1:0)&&[...s].every(k=>k>=1&&k<=28)&&(r||!a.length))||e.level||e.has("sell","later","oddtime"))return ge("time");const c=r?{every:r,hour:a[0]?.hour??9,minute:a[0]?.minute??0,...r==="week"&&{weekday:[...o][0]??1},...r==="month"&&{monthday:[...s][0]??1}}:t?.time,{token:l,no:d}=mo(e,t?.token);if(d)return d;const h=xi(e),M=h.spend??t?.spend;return!l||!M||!c?{kind:"pick",purpose:"plan",...l&&{token:l},...M&&{spend:M},...c&&{time:c}}:Ys(e,{kind:"plan",token:l,spend:M,time:c},h.sure||h.spend===void 0)}function Pi(e,t){const{token:n,no:o}=mo(e,t?.token);if(o)return{missing:o};const s={missing:{kind:"pick",purpose:"alert",...n&&{token:n}}};if(!n)return s;const{condition:a,odd:r}=e,i=e.parts.flatMap((X,V)=>X.is==="cash"||X.is==="number"||X.is==="percent"?[{...X,i:V}]:[]),[c,l]=a===void 0||!e.trade?i:e.korean(a)?i.filter(X=>X.i<a).slice(-1):i.filter(X=>X.i>a).slice(0,1),d=e.has("down","below")||c?.sign==="-",h=e.has("up","above")||c?.sign==="+",M=d?"below":h?"above":void 0;if(!c&&t?.pct&&M&&!(h&&d)&&!r.length)return{found:{token:n,pct:t.pct,when:M}};const k=Number(c?.n);if(!c||l||!(k>0)||h&&d)return s;const L=c.i,q=r.length?{odd:r}:{};if(c.is==="percent"&&!M&&!r.length)return k<100?{missing:{...s.missing,pct:k}}:{found:{token:n,pct:k,when:"above"},used:L};if(c.is==="percent")return M&&!(d&&k>=100)?{found:{token:n,pct:k,when:M,...q},used:L}:s;const _=(e.has("by")||c.sign!==""||e.has("up","down"))&&!e.has("above","below","hit","to","at");return{found:{token:n,price:k,...M&&{when:M},..._&&{move:_},...q},used:L}}function ts(e,t){const n=Pi(e,t);return"missing"in n?n.missing:{kind:"alert",...n.found}}const Mi=e=>!!e&&["cash","number","percent","part","all","count"].includes(e.is);function Oi(e){const t=new Set;return e.parts.forEach((n,o)=>{if(!["if","up","down","above","below","hit","at"].includes(n.is))return;const s=e.korean(o)?-1:1;let a=o+s;for(;e.parts[a]&&!["cash","number","percent"].includes(e.parts[a].is);)a+=s;e.parts[a]&&t.add(a)}),t}const nh=/([$+-]*)\d[\d.]*\s?(%|퍼센트|프로|x(?![a-z])|배|\$|달러|불|usdt?(?![a-z])|dollars?|bucks?)?/gi;function oh(e){const t=[...e.replace(/(\d),(?=\d{3})/g,"$1").matchAll(nh)],n=e.replace(/(\d),(?=\d{3})/g,"$1");return t.some((o,s)=>{const a=t[s+1];if(!a)return!1;const r=n.slice(o.index+o[0].length,a.index),i=([,c="",l=""])=>/%|퍼센트|프로|x|배/i.test(l)?"share":c.includes("$")||l?"cash":"";return/^\s*(?:에)?\s*(?:or|이?나|또는|혹은|아니면)(?: at)? *$/i.test(r)||/^\s*(?:에)?\s*(?:,|\/|and|이랑|랑|하고) *$/i.test(r)&&i(o)===i(a)&&i(o)!==""})}const sh=/\b(?:the |my )?(?:rest|remaining|remainder|other half)\b|나머지|남은 ?(?:것|거|절반)/i,ah=/\b(?:keep|hold|leave|hodl|let)\b.*\b(?:rest|remaining|remainder|other half)\b|(?:나머지|남은)\S* ?(?:\S+ )?(?:놔|두|둘|둬|남|보유|들고|가지고|그대로|유지|홀드|존버)/i;function rh(e){const t=Oi(e),n=e.parts.some((o,s)=>Mi(o)&&!t.has(s));return t.size>1||oh(e.raw)||n&&sh.test(e.raw)&&!ah.test(e.raw)||n&&e.every("sell").length>1&&!/싶/.test(e.raw)}function ih(e){const[t,n,o]=[e.parts.findIndex(r=>r.is==="buy"||r.is==="sell"||r.is==="swap"),e.parts.findIndex(r=>r.is==="alert"),e.condition??-1],s=Oi(e),a=/\b(?:want|wanna|like|need|plan(?:ning)?) (?:to )?|싶/i.test(e.raw);return n>t&&e.parts.some((r,i)=>Mi(r)&&!s.has(i))&&!a&&(e.korean(o)?t<o:n<o)}function ch(e,t,n){const[o,s]=e.parts.filter((i,c)=>c!==n&&["cash","number","percent","part","all","count","except"].includes(i.is));if(!o||s||"sign"in o&&o.sign)return{side:t};const a="n"in o?Number(o.n):NaN;if(t==="buy"&&o.is==="number"&&(a<1||/\bshares?\b|\d ?주(?![가-힣])/i.test(e.raw)))return{side:t};if(t==="buy")return(o.is==="cash"||o.is==="number")&&a>0&&o.n.length<=Si?{side:t,amount:a}:{side:t};const r=o.is==="all"?100:o.is==="part"?a*100:o.is==="percent"?a:0;return r>=100*po&&r<=100?{side:t,share:r}:{side:t}}function lh(e){const[t,n]=e.coins,[o,s]=e.values("percent"),a=/손절|스탑|\b(?:stop|loss)\b/i.test(e.raw)?"below":"above";if(!(!t||n||e.odd.length||!o||s||a==="below"&&o>=100||e.has("cash","number","part","count","except")))return t.swapProviders.length?{kind:"when",side:"sell",share:100,token:t,pct:o,when:a,ofCost:!0}:ge("not-tradable",t.symbol)}const dh=[[/^((내\s*)?(잔고|잔액|계좌|지갑|돈|손익|수익률?|보유\s*(코인|종목)|포지션)|(\S+\s+){0,3}얼마나?\s*(있|남|벌|잃|가지고|갖고)\S*|(내\s*)?(잔고|잔액|손익|수익|돈)(은|는|이|가)?\s*얼마\S*|(내\s*)?돈(은|이)?\s*어디\S*(\s*있\S*)?|(what('?s|\s+is)\s+)?((my|open)\s+)*(balance|portfolio|holdings|positions?|wallet|money|profits?|pnl)|where('?s|\s+is|\s+are)\s+my\s+(money|balance|funds|usdt|coins)|what('?s|\s+is)\s+in\s+(my|the)\s+(wallet|account)|is\s+(this|it|that|the\s+(bot|app))(\s+(really|actually|just|only|all|for|with))*\s+(real|pretend|fake|play)\s+(money|cash|funds|dollars?|usdt)(\s+or\s+\S+(\s+\S+)?)?|(is|are)\s+(the|my|this|these|that|those)\s+(money|balance|cash|funds|dollars?|usdt)(\s+(really|actually|just|only|all))*\s+(real|pretend|fake)|((이거|이건|이게|지금)\s*)?(진짜|가짜|실제)\s*돈(이야|이에요|인가요?|입니까|이냐|이죠|이지|맞\S*)|what\s+do\s+i\s+have|(how\s+(much|many)|what)\b.*\bi\s+(have|own|hold)|((내가|나|오늘|어제|지금)\s*)*(뭐|뭘|무엇을)\s*(좀\s*)?(샀|가지고|갖고|들고)\S*(\s*있\S*)?|내(가\s*(가진|산|갖고\s*있는|가지고\s*있는)\s*(거|것|코인|주식|종목)|\s*(코인|주식|종목|토큰|자산))\S*|how\s+much\s+(did|have)\s+i\s+(ma[dk]e|earn(ed)?|gain(ed)?|los[et]|w[io]n)\b.*|(did|have)\s+i\s+(ma[dk]e|los[et])\s+(any\s+)?(money|profits?)\b.*|am\s+i\s+(up|down|in\s+(the\s+)?(profit|plus|green|red))\b.*|what\s+(did|have)\s+i\s+(buy|bought)\b.*|my\s+(coins|tokens|stocks|bags?))$/,"balance"],[/^(남(이|들이)\s*보는\s*(것|거|걸|나|내\s*모습)|남에게\s*보이는\s*(것|거)|남(의|들)\s*눈(으로\s*보기)?|남|(누가|남(이|들이))\s*((뭐|뭘|무엇을)\s*)?(봐|볼|보)\S*(\s*수\s*있\S*)?|who (can see|sees)\b.*|(how\s+well\s+)?am\s+i(\s+(well|really|still|now))*\s+(hidden|private|anonymous|visible|exposed)(\s+now)?|how\s+(well\s+)?(hidden|private|anonymous)\s+am\s+i(\s+now)?|((나|저)(는|은)?\s*)?((지금|얼마나|잘|제대로)\s*)*(숨|들키|들켰)\S*(\s*있\S*)?|(the\s+)?proof|prove\s+(it|that)|증거\S*(\s*있\S*)?|증명\S*(\s*(해|할)\S*)?|(the\s+)?stranger|strangers?('s)?\s*view|others(\s+see)?|what\s*(do\s*)?(others|strangers)\s*see(\s+of\s+me)?|eye)$/,"eye"],[/^(입금|충전|돈\s*넣기|(돈|입금)\s*어떻게\s*(넣|해|하)\S*|((내|입금|지갑|계좌)\s*)*주소(는|가)?(\s*(뭐|어디)\S*)?|deposit|add\s*(money|funds)|top\s*up|where\s+(do|should|can|must)\s+i\s+(send|transfer)\b.*|((what('?s|\s+is)|where('?s|\s+is))\s+)?((my|the|deposit|wallet)\s+)*address)$/,"deposit"],[/^(출금|인출|송금|보내기|돈\s*빼기|withdraw(al)?|send|send\s*out|send\s*money)$/,"withdraw"],[/^(규칙|((내|하루|오늘|한\s*번)\s*)*(한도|설정)(는|은|가|이|를|을)?(\s*(얼마|있)\S*|\s*[\d.,]+\s*(달러|불|usdt)?(으로|로)?(\s*(해|바꿔|올려|내려|설정)\S*(\s*줘\S*)?)?|\s.*(바꿔|바꿀|변경|올려|올릴|높여|내려|낮춰|늘려|줄여)\S*(\s*줘\S*)?)?|rules|(my\s+)?limits?|((daily|day)\s+)?limit\s+(to\s+)?\$?[\d.,]+(\s*(usdt|dollars?))?|(change|raise|lower|increase|reduce|set)\s+(my\s+|the\s+)?((daily|day)\s+)?limits?(\s+(to|at)\s.*)?|max(imum)?\s+(per\s+)?(day|trade|buy)\b.*|daily\s+max(imum)?\b.*|((하루|오늘|한\s*번)(에)?\s*)*얼마까지\s*(살|사|쓸|써|거래|구매|매수|넣|돼|되|가능)\S*(\s*수\s*있\S*)?|how\s+much\s+can\s+i\s+(buy|spend|trade)(\s+(with|for))?(\s+(per|a|each|every|at|in)\s+(day|once|time|one\s+\w+|trade))?|((change|open)\s+(my\s+|the\s+)?)?settings)$/,"rules"],[/^((내\s*)?(가격\s*)?(알림|알람)(\s*((추가|설정)(하기)?|목록|리스트|빼\S*|((뭐|뭘)\s*)?있\S*))?|새\s*알림|((my|price)\s+)*alerts?(\s+list)?|(new|add)\s+(an\s+)?alert)$/,"alerts"],[/^((내\s*)?(예약|(예약|정기|자동)\s*(매수|구매))(\s*(목록|리스트|((뭐|뭘)\s*)?있\S*))?|(my\s+)?(plans?|schedules?|scheduled\s*buys?))$/,"plans"],[/^(목록|((새|새로운|신규|신상|(새로|갓|방금|막)\s*(나온|들어온|상장된|출시된))\s*(코인|종목|토큰|주식|거|것)|(나온|들어온|상장된)\s*(코인|종목|토큰|주식))(은|는|이|가)?(\s*(뭐|있(어|나|니|는|을|습)|보여)\S*){0,2}|(what('?s|\s+is)\s+new|(the\s+|any\s+)?new(est)?\s+(coins?|tokens?|listings?|stocks?))|((코인|종목|토큰|주식)\s*)?(코인|종목|토큰|주식|목록)|((뭐|뭘|무엇을)|(무슨|어떤|어느)\s*(코인|종목|토큰|주식)[을를이가은는]?)\s*(살\s*수\s*)?있\S*|가격|시세|(coin|token|stock)?\s*list|tokens|coins|stocks|prices?|(what|which)\s+((coins?|tokens?|stocks?)\s+)?(can\s+(i|you)\s+(buy|sell|trade)|do\s+you\s+(have|trade|support)|are\s+(there|listed|supported)))$/,"tokens"],[/^(도움말|도움|도와\s*(줘요?|주세요)|사용법|어떻게\s*(써|쓰|사용|하|작동|동작)\S*|뭐\s*할\s*수\s*있\S*|고객\s*센터|상담(원|사)?|문의(하기)?|(i\s+need\s+)?help(\s+me)?|support|contact|commands|how\s+do(es)?\s+(this|it|you|the)(\s+bot)?\s+work|how\s+(to|do\s+i|can\s+i)\s+use\s+(this|it|you|the)(\s+bot)?|what\s+can\s+(you|i)\s+do)$/,"help"],[/^((i\s+have\s+)?(a\s+|some\s+|more\s+)?questions?|faqs?|q\s*&\s*a|ask(\s+you)?(\s+(something|a\s+question|questions))?|what\s+can\s+i\s+ask(\s+you)?|자주\s*묻는\s*(것|거)|((자주\s*묻는|다른)\s*)?질문(이|이요|요|들|\s*목록)?(\s*(있|할|하|좀)\S*)?|((뭐|뭘|무엇을|뭐든)\s*(좀\s*)?)?물어\s*(볼|봐)\S*(\s*(게|것|거|수|돼|되)\S*)?(\s*있\S*)?|궁금(해|한)\S*(\s*(게|것|거|점)\S*)?(\s*(있|많)\S*)?)$/,"questions"],[/^(메뉴|더\s*보기|시작|(my\s+)?account|(다시\s*)?처음(으로|부터)?(\s*(다시|시작|할래|하기)\S*)*|다시(\s*시작\S*)?|이전(으로)?|초기화\S*|홈|메인|뒤로(\s*가기)?|안녕|안녕하세요|하이|헬로우?|ㅎㅇ+|좋은\s*(아침|저녁|하루)\S*|(main\s*)?menu|home|back|start(\s+(over|again|from\s+(scratch|the\s+beginning)))?|restart|reset|begin(\s+again)?|(hi|hello|hey)(\s+(there|bot))?|good\s+(morning|afternoon|evening|night)|gm|gn)$/,"menu"],[/^(연습\s*(그만|끝|끝내기|종료|나가기)(\s*할래|\s*해줘)?|(leave|stop|end|quit|exit)\s+(the\s+)?(practice|demo)|(진짜|실제)\s*(돈|계좌)\S*(\s*할래\S*)?|(진짜|실제)로\s*(할\S*|하고\s*싶\S*|해\s*볼\S*|시작\S*|거래\S*)|실전|((i\s+(want|would\s+like)\s+to|i'd\s+like\s+to|let\s+me|(how\s+)?(can|do)\s+i)\s+)?((trade|start|begin|play|go|use|switch)\s+((to|with|using)\s+)?)?(real|actual)\s+money|((진짜|실제|새|내)\s*)*(계좌|지갑|계정)[을를]?\s*(어떻게\s*)?(만들|개설)\S*(\s*싶\S*)?|((진짜|실제|새)\s*)*(계좌|계정)[을를]?\s*(어떻게\s*)?열\S*(\s*싶\S*)?|(create|make|set\s+up|get)\s+(me\s+)?((an?|my|new|real)\s+)*account|((an?|new|real)\s+)+account)$/,"leave"],[/^(모의\s*(투자|거래)|paper\s*trad(e|ing)|연습(\s*모드)?(\s*(할래|할게|시작|해볼래|하고\s*싶어)\S*)?|(start\s+)?(the\s+)?(practice|demo)(\s+mode)?|try(\s+(it|this)(\s+out)?)?|test(\s+(it|this|mode)(\s+out)?)?|테스트(\s*(해|할|하)\S*)?(\s*싶\S*)?)$/,"practice"],[/^(언어(\s*(변경|바꾸기|바꿔\s*줘))?|(한국어|한국말|영어|한글)(로)?(\s*(해\s*줘|바꿔\s*줘|변경|말해\s*줘|할래))?|(change\s+)?(the\s+)?language|((switch|change)\s+to\s+|speak\s+|in\s+)?(english|korean))$/,"language"],[/^((회원\s*|계정\s*|계좌\s*)?탈퇴\S*(\s*싶\S*)?|(내\s*)?(정보|기록|데이터|계정|계좌)[을를]?\s*(모두|전부|다)?\s*(지우|지워|지울|삭제|없애)\S*(\s*(줘|주세요|싶\S*)|(?<=면)\s.*)?|forget(\s*me)?|(delete|remove|erase|close)\s*(all\s+)?(my\s*)?(data|account|everything|history)|stop\s+watching(\s+(me|my\s+account))?)$/,"forget"],[/^(고마워요?|고맙습니다|고맙다|감사합니다|감사해요|감사|땡큐|ㄱㅅ|ㄳ|수고(했어요?|하셨습니다)?|(thanks?(\s+you)?(\s+(so|very)\s+much|\s+a\s+lot)?|thx|ty)(\s+(bro|man|mate))?)$/,"thanks"],[/^(네+|넵|넹|예|응|ㅇㅇ|ㅇㅋ|오케이|오키|좋아요?|그래요?|맞(아요?|습니다|음)|확인|승인(\s*할게요?|\s*해\s*줘요?)?|해\s*줘요?|yes(\s+please)?|yeah|yep|yup|y|ok(ay)?|sure|(that'?s\s+)?(right|correct)|do\s+it|go(\s+ahead)?|confirm|approved?|👍|👌|✅|🆗)$/,"yes"],[/^(아니요?|아뇨|ㄴㄴ+|노노|(안\s*(해|할래|사|살래)|싫어|(사지|하지)\s*마)(요|세요)?|나중에(\s*할게요?)?|no(\s+thanks?)?|nope|nah|((no|nope|nah),?\s+)?(don'?t|not\s+now|(maybe\s+)?later|forget\s+it|never\s*mind)|nvm|👎|❌)$/,"no"]],hh=/^(?:please\s+|i\s+(?:want|need|would\s+like)\s+to\s+|i'd\s+like\s+to\s+|(?:how|where)\s+(?:do|can)\s+i\s+|(?:can|could)\s+(?:i|you)\s+)?(?:(?:show|open|see|check)\s+(?:me\s+)?(?:my\s+|the\s+)?)?|\s*(?:좀\s*)?(?:보여\s*줘|보여\s*주세요|알려\s*줘|알려\s*주세요|열어\s*줘|확인|볼래|please)$/g,uh=/자동\s*(매매|거래)|알아서\s*(사|팔|매매|거래|투자)|\bauto[- ]?trad(e|es|ing)\b|\b(trade|invest) for me\b/;function ph(e){const t=e.trim().toLowerCase().replace(/^\/(\w+)(@\w+)?/,"$1").replace(/[!?.~\s]+$/,"").replace(/\s+/g," ").replace(/[’‘`´]/g,"'");if(e.trim()==="?")return{kind:"help"};if(uh.test(t))return ge("alone");for(const n of[t,t.replace(hh,"").trim()])for(const[o,s]of dh)if(o.test(n))return{kind:s}}const mh=e=>e.split(/\s+/),Ii=e=>new Map(e.flatMap(([t,n])=>mh(n).map(o=>[o,t]))),fh=Ii([["buy","buy buying get getting grab purchase ape invest spend put throw"],["sell","sell selling dump unload liquidate close exit"],["swap","swap convert exchange trade turn switch"],["alert","alert alerts notify ping remind watch warn inform"],["price","price prices quote chart charts"],["deposit","deposit"],["withdraw","withdraw send transfer"],["plan","schedule scheduled recurring regularly regular auto automatic automatically dca"],["not","dont cannot not never"],["off","cancel stop delete remove undo abort clear off nevermind"],["if","if when once whenever after until till unless"],["up","up rise rises rising rose risen gain gains gained climb climbs climbed jump jumps jumped pump pumps pumped increase increases increased"],["down","down drop drops dropping dropped fall falls falling fell fallen lose loses lost crash crashes crashed dips dipped dumps decrease decreases decreased"],["above","above over exceed exceeds higher"],["below","below under beneath lower"],["hit","hit hits reach reaches reached touch touches gets becomes equals cross crosses costs moves moved"],["limit","limit"],["to","to"],["by","by"],["at","at"],["all","all everything entire whole max"],["except","but except keep keeping leave leaving"],["foreign","won krw eur euro euros gbp pound pounds jpy yen cny yuan € £ ¥ ₩"],["later","tomorrow tonight later soon next"],["oddtime","hour hours minute minutes day days week weeks month months year years weekday weekdays weekend weekends biweekly hourly yearly twice every each last"],["memes","meme memes memecoin memecoins"],["stocks","stock stocks equity equities"],["filler",`of for worth with into in my mine me the a an please pls plz on some and i i'd i'll i'm i've im want wanna would like can could may will do or you u we us our let's lets go goes going gone went gonna
     ahead just now right away today immediately asap quickly quick fast hey hi hello yo ok okay yes yeah yep sure thanks thank thx ty bot sir this that it its it's is be are amount order
     place make do give gimme from using use via coin coins token tokens share shares etf etfs usd usdt dollar dollars buck bucks $ current currently market holding holdings position have has hold own got more
     another again only exactly about around extra back value then rest bag bags stack balance wallet account funds money am`]]),Qe="(?:해|해요|해줘|해줘요|해줘여|해주세여|해줘라|해주세요|해주십시오|해주라|해줄래|해줄래요|해주실래요|해주시겠어요|해라|하자|하고|하기|하라고|할게|할게요|할께|할래|할래요|할까|할까요|합니다|하겠습니다|하려고|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|좀|요)?",Be="(?:줘|줘요|줘여|줘용|주세여|주세용|주셈|줘라|주세요|주십시오|주라|주라고|줄래|줄래요|주실래요|주시겠어요|줄게|줄게요|주실|주면|주시면|주고|줄)",bh=/(?:으로|이랑|에서|까지|부터|을|를|은|는|이|가|도|만|로|의|에|랑|하고|과|와|나|요)$/u,yh=[[["buy"],new RegExp(`^(?:사(?:${Be}|자|자고|라|라고|봐|봐요|보자|볼게|볼래|볼까|요|죠|고|기|게|다|다줘|면|려고|려고요|두자|둬|놔|놔줘|놓자|는)?|살(?:래|래요|게|게요|께|께요|까|까요|거야|거예요|겁니다)?|삽니다|산다|사겠습니다|사(?:셈|쥬|십시오)|(?:매수|구매|구입|추매|추가매수)${Qe}|담아${Be}?|담자|담을래)$`)],[["sell"],new RegExp(`^(?:팔(?:아(?:${Be}|라|라고|요|봐|버려|버리자|치워|치우자)?|자|래|래요|게|게요|께|고|기|다|면|려고|려고요|까|까요|거야|거예요|겁니다|겠습니다)|팝니다|판다|파는|팔(?:셈|쥬|십시오)|털(?:어(?:${Be}|버려|버리자)?|자)|(?:매도|판매|처분|청산|현금화|정리)${Qe}|던져|던지자)$`)],[["swap"],new RegExp(`^(?:바꿔${Be}?|바꾸(?:자|고|기)|바꿀(?:래|게|까)요?|(?:환전|교환|스왑)${Qe})$`)],[["alert"],new RegExp(`^(?:알려(?:${Be}|라|요)?|(?:알림|알람)(?:을|이|도)?${Qe}|울려${Be}?|말해${Be}?|얘기해${Be}?|연락${Qe})$`)],[["price"],/^(?:(?:가격|시세|값|차트)(?:은|는|이|가|을|를|도)?|얼마(?:야|예요|에요|인가요?|인지|인데|인데요|임|니|냐|지|죠|나|쯤|정도)?|얼만(?:지|데|데요|가|가요)?)$/],[["deposit"],new RegExp(`^(?:입금|충전)${Qe}$`)],[["withdraw"],new RegExp(`^(?:(?:출금|인출|송금|전송)${Qe}|보내(?:${Be}|기|자|고)?|빼${Be})$`)],[["line"],new RegExp(`^(?:(?:손절|익절|손절매|스탑로스)(?:선|가)?(?:을|를)?${Qe})$`)],[["plan"],new RegExp(`^(?:정기|정기적으로|자동|자동으로|꾸준히|예약${Qe})$`)],[["off"],new RegExp(`^(?:(?:취소|중지|중단|해제|삭제)${Qe}|그만(?:해|둬|두자|하자|할래)?|지워${Be}?|지우(?:기|자)|꺼${Be}?|끄(?:기|자|고)|없애${Be}?|멈춰${Be}?|됐어|됐어요|관둬|관두자)$`)],[["not"],new RegExp(`^(?:안|안(?:돼|되|될|사|살|팔)[가-힣]*|ᄂ+|못|싫(?:어|어요|다|은데|은데요|습니다)|마|마라|마요|마세요|말자|말래|말아${Be}?|않(?:아|을래|을게|고)|(?:사|팔)지(?:마|마라|마요|마세요|말고|말자|말아|않아|않을래)?)$`)],[["up","if"],/^(?:오르면|오르거든|오를때|올라가면|올라오면|올랐으면|올랐을때|상승하면|상승시|상승했을때|뛰면|뛰었을때|급등하면|폭등하면|떡상하면|높아지면|높으면|비싸지면|비싸면)$/],[["up"],/^(?:오르|오를|오르거나|올라|올라갈|올라가거나|상승|상승할|급등)$/],[["above","if"],/^(?:넘으면|넘어가면|넘어서면|넘기면|넘을때|넘었을때|이상이면|이상되면|이상일때|초과하면|초과면|초과시|돌파하면|돌파시|돌파했을때|뚫으면|뚫리면|뚫었을때|위면|위로가면|위일때)$/],[["above"],/^(?:이상|이상으로|초과|위|위로|돌파|넘을|넘어|넘게|넘어갈)$/],[["down","if"],/^(?:내리면|내리거든|내릴때|내렸을때|내려가면|내려오면|떨어지면|떨어질때|떨어졌을때|하락하면|하락시|하락했을때|빠지면|빠졌을때|급락하면|폭락하면|떡락하면|낮아지면|낮으면|싸지면|싸면)$/],[["down"],/^(?:내리|내릴|내리거나|내려|내려갈|떨어|떨어질|떨어져|떨어지거나|하락|하락할|급락)$/],[["below","if"],/^(?:이하면|이하이면|이하로가면|이하일때|미만이면|미만일때|아래면|아래로가면|아래일때|밑이면|밑일때|밑돌면|깨지면|깨면|깨졌을때)$/],[["below"],/^(?:이하|이하로|미만|미만으로|아래|아래로|밑|밑으로)$/],[["hit","if"],/^(?:되면|되거든|될때|됐을때|되었을때|가면|오면|닿으면|닿았을때|도달하면|도달시|도달했을때|움직이면|변하면|찍으면|찍을때|찍었을때|이면|일때|뜨면)$/],[["hit"],/^(?:될|도달|도달할|찍을)$/],[["limit"],/^(?:지정가|지정가로)$/],[["if"],/^(?:때|때에|때마다|경우|경우에)$/],[["all"],/^(?:전부|전부다|다|전량|모두|모두다|몽땅|싹|싹다|전체|죄다|최대|최대한|최대로)(?:를|을|요)?$/],[["except"],/^(?:남기고|남겨|남겨두고|남겨놓고|빼고|제외|제외하고|제외한|놔두고)$/],[["foreign"],/^(?:원|원어치|만원|만원어치|천원|유로|엔|위안|파운드)$/],[["later"],/^(?:내일|모레|글피|이따|이따가|나중|나중에|다음|다음주|다음주에|다음달|다음달에|다음에|곧)$/],[["oddtime"],/^(?:매시간|매시|격주|격일|격월|매년|평일|평일에|주말|주말에|마다|말일|월말|월초|시간|하루|일주일)$/],[["memes"],/^(?:밈|밈코인|밈코인을|밈코인도)$/],[["stocks"],/^(?:주식|주식을|주식도)$/],["filler",/^(?:만약|만약에|만일|어치(?:만|를|씩)?|씩|치|좀|조금|조금만|약간|살짝|코인|코인을|토큰|종목|etf[를을은는도]|지금|바로|당장|그냥|일단|오늘|제발|빨리|얼른|어서|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|해|해줘|해줘요|해주세요|해줄래|해줄래요|해라|하자|할게|할게요|할래|할래요|합니다|하고|하기|하는|싶어|싶다|싶어요|싶은데|싶은데요|싶습니다|줘|줘요|주세요|줄래|줄래요|주라|주실래요|내|제|내가|제가|나|나는|저|저는|나의|저의|네|넵|예|응|어|음|야|봇|봇아|저기|저기요|혹시|한번|한번만|한|번|만큼|정도|정도만|쯤|더|가진|가진거|가진것|가지고|가지고있는|있는|보유|보유한|보유중인|갖고|거|것|걸|그거|이거|걸로|으로|로|을|를|은|는|이|가|도|만|의|에|에서|주문|주문해|주문해줘|주문할게|넣어줘|거래|거래해줘|시장가|시장가로|현재가|현재가로|현재|안녕|안녕하세요|고마워|감사|감사합니다|고고|돈|불|설정|설정해|설정해줘|맞춰|맞춰줘|걸어|걸어줘|켜|켜줘|가격에|시세로|그리고|나머지|나머지는|남은|산|샀던|모은|들고|들고있는|이제|그럼|그러면|자|아|오|와|님|봇님|수|있나요|있어요|있어|있을까요|있니|있을까|좋겠다|좋겠어|좋겠어요|좋겠습니다|고맙겠습니다|감사하겠습니다|다시|또|다른|다른거|아무|아무거나|뭐|뭐든|돼|돼요|되나요|될까요|받아|받아요|나와|나와요|[\u110f\u1112\u1172\u116e\u110b\u1100]+)$/]],wh=Ii([["am","§am 오전 오전에"],["pm","§pm 오후 오후에"],["morning","morning mornings 아침 아침에 아침마다"],["noon","noon midday 정오 정오에 점심 점심에"],["afternoon","afternoon afternoons"],["evening","evening evenings 저녁 저녁에 저녁마다"],["night","night nights 밤 밤에 밤마다"],["midnight","midnight 자정 자정에"],["dawn","새벽 새벽에"],["day","낮 낮에"]]),gh=[[/^(?:sun|sundays?|일요일.*|일욜)$/,0],[/^(?:mon|mondays?|월요일.*|월욜)$/,1],[/^(?:tues?|tuesdays?|화요일.*|화욜)$/,2],[/^(?:wed|wednesdays?|수요일.*|수욜)$/,3],[/^(?:thu|thurs?|thursdays?|목요일.*|목욜)$/,4],[/^(?:fri|fridays?|금요일.*|금욜)$/,5],[/^(?:sat|saturdays?|토요일.*|토욜)$/,6]],$h="(?:sun|mon|tue|wed|thu|fri|sat)[a-z]*",kh=[[/\busd coin\b/g,"usdc"],[/([a-z]{2,})\/usdt?\b/g,"$1"],[/(\d) ?\/ ?(day|week|month)\b/g,"$1 §$2 "],[/\b(?:a|one) share\b/g,"1 share"],[/\btwo shares\b/g,"2 shares"],[/(?<![가-힣])(?:한|하나) ?(주|개)(?=만|씩|를|을|\s|$)/g,"1$1"],[/(?<![가-힣])두 ?(주|개)(?=만|씩|를|을|\s|$)/g,"2$1"],[/(\p{Sc}) (?=\d)/gu,"$1"],[/(\d) (?=(?:달러|달라|딸라|불|usdt|usd|dollars?|bucks?|tether|테더|%|퍼센트|프로|percent|pct|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|위안|파운드|shares?|coins?|tokens?|pieces?|units?)(?![a-z\d]))/g,"$1"],[/(\d) (?=\$(?![\p{L}\d]))/gu,"$1"],[/(\d) (?=(?:개|주|원)(?=\s|어치|씩|만|을|를|으로|$))/g,"$1"],[/(\d) (?=(?:만|천|백)\s?(?:원|달러|불))/g,"$1"],[/(s&p|\bsp|에스앤피) ?-?500(?=\s|[를을은는이가도에의로]|으로|만(?! ?(?:원|달러|불))|$)/g,"s&p"],[/(nasdaq|나스닥) ?-?100(?=\s|[를을은는이가도에의로]|으로|만(?! ?(?:원|달러|불))|$)/g,"$1"],[/(\d(?:달러|달라|딸라|불|usdt|%|퍼센트|프로)?) ?(?:이?면|일 ?(?:때|경우)에?)(?=\s|$)(?!.*(?:얼마|몇|충분)| ?돼)/g,"$1 되면 "],[/(\d\S*) ?(?:이상|넘게|초과)(?:이?나)? (?=(?:더 )?(?:오르|오를|올라|올랐을|상승|뛰|급등|폭등|떨어지|떨어질|떨어졌을|내리|내릴|내려|내렸을|하락|빠지|빠질|빠졌을|급락|폭락))/g,"$1 "],[/(?<=\b(?:drop|fall|down|lose|crash|dip|decrease|rise|gain|up|climb|jump|pump|increase)[a-z]* (?:by )?)(?:more than|at least|over) (?=\$?\d)/g,""],[/(?<=\b(?:alert|notify|ping|remind|warn|tell me|let me know|if|when|once)\b.*)\b(?:(?:less|lower|cheaper) than|at most) (?=\$?\d)/g," below "],[/(?<=\b(?:alert|notify|ping|remind|warn|tell me|let me know|if|when|once)\b.*)\b(?:(?:more|higher|greater) than|at least) (?=\$?\d)/g," above "],[/([가-힣]*[랐렸졌었했됐])을 (?=때)/g,"$1을"],[/(상승|하락|돌파|도달|초과) (?=시(?:\s|$))/g,"$1"],[/([가-힣])(?=[+-]?\$?\d)/g,"$1 "],[/(?<![\p{L}\d])(buy|sell)(?=\$?\d)/gu,"$1 "],[/(?<=\d%)(?=[a-z])/g," "],[/(\d) ?분의 ?(\d)/g,"$2/$1"],[/삼 ?분의 ?일/g," 1/3 "],[/삼 ?분의 ?이(?=\s|$|만|를)/g," 2/3 "],[/사 ?분의 ?일/g," 1/4 "],[/\b(?:one|a) (?=(?:half|third|quarter)\b)/g,""],[/\btwo[ -]thirds\b/g," 2/3 "],[/\bthree[ -]quarters\b/g," 3/4 "],[/(?<=\d.*)\b(?:i (?:mean|meant)|make (?:it|that)|change (?:it|that) to)(?= \$?\d)/g," actually "],[/\b(?:instead of|rather than)\b/g," instead "],[/(?<=[\d%$][가-힣]*)말고(?=\s|$)/g," 말고"],[/(?<=\b(?:buy|get|spend|invest|grab|purchase) )up to (?=\$?\d)/g,""],[/(사|팔아) (?=(?:놔|놓|두|둬|버려|버리)[가-힣]*(?:\s|$))/g,"$1"],[/\bstop[ -]?loss(?:es)?\b|\btake[ -]?profits?\b|\b(?:tp|sl)\b/g," §line "],[/(?:(?<![\p{L}\d])(?:ca|contract|token|address|contract address|token address|컨트랙트|컨트랙트 주소|토큰 주소|코인 주소|주소)) ?(?=0x[\da-f]{40}(?![\da-z]))/gu," "],[/\bget rid of\b|\bcash out\b/g," sell "],[/\b(?:to|into|for|in) (?:(?:cash|usdt?|dollars?|bucks|tether)\b|\$(?!\d))/g," to usdt "],[/\b(?:get|take|pull) (?=(?:(?:my|me|all(?: of)?|some|everything|half|money|profits?|\$?\d[\d.]*[a-z$]*|usdt|usd|dollars?|bucks?) )*(?:(?:back |out )?from|out of) (?!(?:my |the )?(?:wallet|balance|account|funds)\b))/g," sell "],[/^(?!.*\b(?:buy|get|sell)\b)(?=.* (?:back )?(?:to|into|in|for) usdt(?: (?:please|pls|plz|now|asap))? *$)(.*)\b(?:put|invest|spend|throw|move|turn)\b/,"$1 sell "],[/^(?!.*\b(?:buy|get|grab|purchase|sell|swap|convert|exchange|trade|switch|alert|send|withdraw)\b)(.*\p{L}.*?) (?:back )?(?:to|into) usdt(?= *(?:please|pls|plz|now|asap)? *$)/u,"$1 swap to usdt"],[/\b(?:buy|get|grab|purchase)(?: (?:me|back|some|my))* (?=\$?[\d.]*(?:usdt|usd|dollars?|bucks?|cash|\$)?(?: (?:of |in )?usdt)? (?:back )?(?:with|using|from|for(?= (?:all|half|some|my|\d))) (?:(?:all|half|some|of|my|the|\d[\d.]*%?) )*(?!usdt|usd|cash|wallet|balance|account|\d|\$)\p{L})(?=\$|[\d.]+(?:usdt|usd|dollars?|bucks?|\$)|usdt|cash)/gu," sell "],[/\b(?:buy|get|grab|purchase)(?: me| back)* (?=(?:\$[\d.]+|[\d.]+ ?(?:usdt|usd|dollars?|bucks?|\$)) for (?!usdt|usd|cash|\d|\$)\p{L})/gu," "],[/^ ?(?:i |i'm |im |i am )?(?:(?:want|wanna|need|get|going|to|be|all|go) )*out of (?=(?:my |all |this |that )*(?!money|cash|usdt|usd|funds|time|wallet|balance|account)\p{L})/u," sell "],[/\bout (?:of|from)\b/g," from "],[/현금으로/g," usdt로 "],[/^(?!.*(?:사|살|삽|매수|구매|구입|담|팔|팝|매도|판매|처분|청산|정리|던|바꿔|바꾸|바꿀|환전|교환|스왑|알려|알림|알람|입금|출금|송금|보내|이체))(.*\p{L}.*?) (?:usdt|달러|달라|테더|돈)(?:으로|로)(?= *(?:다시|좀|해 ?줘\S*|해 ?주세요|부탁\S*|요)? *$)/u,"$1 usdt로 바꿔줘"],[/([\p{L}&]+)로 (?:usdt|달러|테더) (?=(?:사|매수|구매))\S+/gu,"$1 usdt로 바꿔줘"],[/(?<!\p{L})(?!(?:계좌|지갑|잔고|은행|거래소|여기|거기)에서)([\p{L}&]+)에서 (.*?)(?:빼|꺼내)(?:줘|줘요|주세요|줄래|자|기|서)?(?= |$)/gu,"$1 $2 팔아줘"],[/\bonce(?= *$)/g," "],[/\bbuy the dip\b/g," buy "],[/\b(?:let me know|tell me|message me|text me)\b|\b(?:want|wanna|like|need) (?:to )?know (?=when|if|once)/g," alert "],[/\bset (?:up )?(?=.*\balerts?\b)|\b(?:breaks|trades) (?=above|over|below|under|at)/g,""],[/\b(?:alert|notify|ping|remind|warn) me\b/g," alert "],[/\bnever ?mind\b/g," nevermind "],[/\bas soon as\b/g," once "],[/\bhow (?:much|many)\b|\bworth(?= *(?:$|(?:right )?now\b|today\b|at the moment\b))/g," price "],[/\b(?:do|does|did|can|could|should|would|will) not\b/g," don't "],[/\b(?:nearly|almost) (?:all|everything)\b|거의 ?(?:전부|모두|다)(?=\s|$)/g,` ${un*100}% `],[/\bof all\b/g," of "],[/올인|풀매수|몰빵/g," 사 전부 "],[/풀매도/g," 전부 팔아 "],[/\bdoubles\b/g," rises 100% "],[/(?<![\d:])(\d{1,2}):(\d{2})(?: ?([ap]m))?(?:에|마다)?(?![a-z\d])/g," §t$1:$2 §$3 "],[/\bhalf past (\d{1,2})(?: ?([ap]m)\b)?/g," §t$1:30 §$2 "],[/(?<![\d:])(\d{1,2}) ?o'?clock(?: ?([ap]m)\b)?/g," §t$1:00 §$2 "],[/(?<![\d:])(\d{1,2}) ?([ap]m)(?![a-z])/g," §t$1:00 §$2 "],[/(?<![\d:])(\d{1,2}) ?시 ?(\d{1,2}) ?분(?: ?(?:정도|쯤))?(?:에는|에|마다)?/g," §t$1:$2 "],[/(?<![\d:])(\d{1,2}) ?시 ?반(?: ?쯤)?(?:에는|에|마다)?(?=\s|$)/g," §t$1:30 "],[/(?<![\d:])(\d{1,2}) ?시(?: ?(?:정각|쯤))?(?:에는|에|마다)?(?=\s|$)/g," §t$1:00 "],[/(?<!§)\b([ap]m) (?=§t)/g," §$1 "],[/\bevery single (?=day|week|month)/g,"every "],[/\bevery (\d{1,2}(?:st|nd|rd|th)\b)(?: of (?:the|each|every) month\b)?/g," §month $1 "],[/((?:매달|매월) ?\d{1,2}일)(?:에|마다)/g,"$1"],[/\bonce (?=(?:a|per|every) (?:day|week|month)\b)/g," "],[/\b(?:every|each|a|per) ?day\b|\beveryday\b|\bdaily\b/g," §day "],[/\b(?:every|each) (?=(?:morning|evening|night)s?\b)/g," §day "],[/\b(?:every|each) weekdays?\b|\b(?:every|each) weekends?\b/g," §odd "],[/\b(?:every|each|a|per) week\b|\bweekly\b/g," §week "],[/\b(?:every|each|a|per) month\b|\bmonthly\b/g," §month "],[new RegExp(`\\b(?:every|each) (?=${$h}\\b)`,"g")," §week "],[/\b(?:on )?((?:sun|mon|tues|wednes|thurs|fri|satur)days)\b/g," §week $1 "],[/\b(?:\d+ times|\d+x|every other|every (?:\d+|two|three|few|second))\b/g," §odd "],[/하루(?= ?(?:한|1) ?번| ?\$?\d)/g," §day "],[/(?:(?:\d+|한|두|세|네|몇) ?(?:시간|분|초)|(?:[2-9]|\d{2,}|두|세|네|다섯|몇) ?(?:일|주일?|달|개월|년)) ?(?:마다|간격|에(?= ?(?:한|1) ?번))|(?:이틀|사흘|나흘|열흘|보름)(?:마다|에)?/g," §odd "],[/(?:\d+|한|두|세|네|몇) ?(?:시간|분|초|일|주일?|달|개월) ?(?:뒤|후|있다가)(?:에)?(?=\s|$)/g," 나중에 "],[/(?:1 ?주일?|일주일|주)마다|(?:1 ?주일?|일주일|한 ?주)에/g," §week "],[/1 ?일마다/g," §day "],[/(?:매일\s?){2}|매일(?:마다|에)?|날마다|하루마다|하루에/g," §day "],[/매주 ?[월화수목금토일](?: ?[월화수목토일]| ?금(?! ?\$?\d))+(?:에|마다)?(?=\s|$)/g," §odd "],[/매주 ([월화수목금토일])(?=\s|$)/g," §week $1요일 "],[/매주(?:에)?/g," §week "],[/(?:매달|매월) ?(?:말일|마지막 ?날|말)(?:에|마다)?(?=\s|$)/g," §month §odd "],[/매달(?:마다|에)?|매월(?:마다|에)?|(?:1 ?)?(?:달|개월)마다|(?:한|1) ?(?:달|개월)(?:마다|에)/g," §month "],[/([월화수목금토일]요일)마다/g," §week $1 "],[/(?<!\d)(?:한|1) ?번(?:씩|만)?(?=\s|$)/g," "],[/(?:두|세|네|\d+) ?번(?:씩|만)?(?=\s|$)|(?:주|월|일|하루에?) ?\d+ ?회/g," §odd "]],vh={두:2,세:3,네:4,다섯:5,열:10};function Ah(e){const t=/\b(?:sell|exit|tp|profits?)\b|팔|익절|매도|처분/.test(e),n=o=>o>1?`${Math.round((o-1)*100)}%`:void 0;return e.replace(/(?<![\d.])(?:(두|세|네|다섯|열)|(\d{1,3}(?:\.\d{1,2})?)) ?배(?:로|가|까지|쯤)?(?=에?(?:\s|$))/g,(o,s,a)=>{const r=n(s?vh[s]??0:Number(a));return r?` +${r}`:o}).replace(/(?:\b(goes|is|hits|does|reaches|at|it) )?(?:\bup )?\b(?:(\d{1,3}(?:\.\d{1,2})?)x|x(\d{1,3}(?:\.\d{1,2})?))\b/g,(o,s,a,r)=>{const i=t||s&&!/^(?:at|it)$/.test(s)?n(Number(a??r)):void 0;return i?` rises ${i} `:o})}function Sh(e){const t=e.normalize("NFKC").toLowerCase().replace(/[’‘`´]/g,"'").replace(/[−–—]/g,"-").replace(/\u2044/g,"/").replace(/^\s*\/(\w+)(?:@\w+)?/,"$1").replace(/(?<![\d.,])([1-9]\d{0,2}(?:,\d{3})+)(?!\d|,\d)/g,a=>a.replace(/,/g,"")),n=/\d,\d/.test(t)||/\d[\u00b2\u00b3\u00b9\u2070-\u2089]/.test(e)||/(?<![\d.,:]|(?:nasdaq|나스닥|s&p|\bsp|에스앤피) ?-?\d{0,2})[1-9]\d{0,2}(?: \d{3})+(?![\d.,:%$])(?! ?(?:usdt|usd|달러|불|dollars?|bucks?|%|퍼센트|프로)[^\d]*\d)/.test(t),o=t.replace(/\b([ap])\s?\.\s?m\b\.?/g,"$1m").replace(/(?<![\p{L}\d])\.(?=\d)/gu,"0.").replace(/@[a-z]\w*/g," ").replace(/@/g," at ").replace(/(?:[-=]+>|[→⇒])(?=\s*\p{L})/gu," swap to ").replace(/[-=]+>|[→⇒]/g," to ").replace(/(?<=\d.*)(?:<3+\s*)+$/," ").replace(/(?:<=?|[≤≦])(?= ?\$? ?\d)/g," below ").replace(/(?:>=?|[≥≧])(?= ?\$? ?\d)/g," above ").replace(/[^\p{L}\p{N}\p{Sc}\s%&'+\-.:/]/gu," ").replace(/(?<=\p{L})-(?=\$?\d)/gu," -").replace(/(?<!\d)[.:]|[.:](?!\d)|\/(?![\p{L}\d])|(?<![\p{L}\d])\/|[+-](?!\$?\d)|(?<=\d)-/gu," "),s=a=>a.replace(/\s+/g," ");return{text:s(kh.reduce((a,[r,i])=>s(a.replace(r,i)),s(Ah(` ${o} `)))).trim(),broken:n}}const xh=[["cash","달러|달라|딸라|불|usdt|usd|dollars?|bucks?|tether|테더|\\$"],["percent","%|퍼센트|퍼|프로|percent|pct"],["foreign","(?:만|천|백)*원|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|엔|위안|파운드|(?!\\$)\\p{Sc}"],["count","(?:만|천|백)?(?:개|주)|k|m|shares?|coins?|tokens?|pieces?|units?|만(?:달러|불)?|천(?:달러|불)?|백(?:달러|불)?"]],Th=new RegExp(`^(?<before>[+-]?)(?<money>\\p{Sc}?)(?<inside>[+-]?)(?<n>\\d+(?:\\.\\d+)?)(?:${xh.map(([e,t])=>`(?<${e}>${t})`).join("|")})?(?:어치|치|짜리|정도|쯤|가량|만큼|씩|만)*(?<ending>로|으로|까지|보다|에|이|가|을|를|은|는|의)?만?(?:이?요|예요|이에요)?$`,"u"),Pa={k:1e3,m:1e6,백:100,천:1e3,만:1e4},Ph=/[개주a-z]$/;function Mh(e){const{before:t,money:n,inside:o,n:s,cash:a,percent:r,foreign:i,count:c,ending:l}=Th.exec(e)?.groups??{};if(!s)return;const d=t||o;if(i||n&&n!=="$")return[{is:"foreign",text:e}];if(c&&n&&/^[km]$/.test(c))return[{is:"cash",n:String(Number(s)*Pa[c]),sign:d}];if(c)return[{is:"count",text:e,...Ph.test(c)&&{n:Number(s)*(Pa[c.slice(0,1)]??1)}}];const h=l==="에"?[{is:"at",text:l}]:l&&/^(?:로|으로|까지|보다|이|가)$/.test(l)?[{is:"to",text:l}]:[];return[{is:r?"percent":a||n?"cash":"number",n:s,sign:d},...h]}const Ma=/[가-힣]/;function Oh(e){function t(a,r=Pt){const i=a.replace(/^[$#](?=\D)/,""),c=i.replace(bh,"");for(const l of[a,i,c,c.replace(/(?:코인|토큰|주식)$/u,"")]){const d=r(e,l);if(d)return{is:"coin",token:d}}}function n(a){if(a==="§day"||a==="§week"||a==="§month")return[{is:"every",every:a.slice(1)}];if(a==="§")return[];if(a==="§odd")return[{is:"oddtime",text:""}];if(a==="§line")return[{is:"line",text:""}];const r=/^§t(\d+):(\d+)$/.exec(a);if(r)return[{is:"clock",hour:Number(r[1]),minute:Number(r[2])}];const i=t(a);if(i)return/로$/.test(a)&&!Pt(e,a)?[i,{is:"to",text:"로"}]:[i];const c=Mh(a);if(c)return c;const l=/^(\d)\/(\d)(?:만|씩|을|를)?$/.exec(a);if(l&&Number(l[1])>0&&Number(l[1])<Number(l[2]))return[{is:"part",n:Number(l[1])/Number(l[2])}];if(/^(?:half|절반|반절|반)(?:만|을|은|정도|만요|이요|요)?$/.test(a))return[{is:"part",n:.5}];if(a==="quarter")return[{is:"part",n:.25}];if(a==="third")return[{is:"part",n:1/3}];const d=/^(\d{1,2})(?:st|nd|rd|th|일|일에|일날)$/.exec(a);if(d)return[{is:"monthday",n:Number(d[1])}];const h=gh.find(([q])=>q.test(a));if(h)return[{is:"weekday",n:h[1]}];const M=wh.get(a);if(M)return[{is:"half",half:M}];if(/^[a-z]+n't$/.test(a))return[{is:"not",text:a}];const k=fh.get(a);if(k)return k==="filler"?[]:[{is:k,text:a}];const L=yh.find(([,q])=>q.test(a));if(L)return L[0]==="filler"?[]:L[0].map(q=>({is:q,text:a}))}function o(a,r){return r.has(a)||r.set(a,s(a,r)),r.get(a)}function s(a,r){const[,i,c]=/^(\$?\d+(?:\.\d+)?)([a-z$][a-z\d$&]*)$/.exec(a)??/^([a-z]+)(\d+(?:\.\d+)?)$/.exec(a)??[];if(i&&c&&!Ma.test(a)){const l=[n(i),n(c)];return l.every(d=>d?.some(h=>h.is==="coin"||h.is==="number"||h.is==="cash"))?l.flatMap(d=>d):void 0}if(!(!Ma.test(a)||a.length>24))for(let l=a.length-1;l>0;l--){const[d,h]=[a.slice(0,l),a.slice(l)];if(/[\d.]$/.test(d)&&/^[\d.]/.test(h)||d.length===1&&!"다좀반금".includes(d))continue;const M=n(d);if(!M)continue;const L=(h.length>1||h==="값"||h==="사"&&M.some(q=>q.is==="coin"||q.is==="cash")?n(h):void 0)??o(h,r);if(L)return[...M,...L]}}return a=>{const{text:r,broken:i}=Sh(a),c=r.split(" ").filter(Boolean),l=[],d=new Map;for(let k=0;k<c.length;){const L=[4,3,2].map(_=>({n:_,name:c.slice(k,k+_)})).filter(({n:_,name:X})=>X.length===_&&!X.some(V=>/^[§\d]/.test(V))).map(({n:_,name:X})=>({n:_,coin:t(X.join(" "))??t(X.join(""))})).find(({coin:_})=>_);if(L){l.push({p:L.coin,from:k,to:k+L.n-1}),k+=L.n;continue}const q=c[k]??"";l.push(...(n(q)??o(q,d)??[{is:"odd",text:q}]).map(_=>({p:_,from:k,to:k}))),k++}const M=l.some(({p:k})=>k.is==="coin"&&k.token.symbol!==J)?l:l.map(k=>k.p.is==="odd"?{...k,p:t(k.p.text,Ir)??k.p}:k);return{parts:Fh(ns(M)),broken:i}}}const Ih=new Set(["number","cash","percent","count","part","all"]),Eh=/^(?:not|instead)$/,Nh=/^말고요?$/,Ei=/^(?:no|nope|sorry|oops|actually|아니(?:고|라|다|야|요|지)?|아냐|정정)$/,Bh=/^no(?:pe)?$/,Ch=/^(?:wait|잠깐만?|아|앗)$/,At=e=>e&&(e.p.is==="odd"||e.p.is==="not")?e.p.text:"",An=(e,t)=>!!e&&!!t&&t.from-e.to<=1,Lh=e=>Ei.test(At(e))||Ch.test(At(e)),Re=e=>e?Ih.has(e.p.is)?"sum":e.p.is==="coin"?"coin":void 0:void 0,Oa=({p:e})=>e.is==="coin"?e.token.symbol:"n"in e?Number(e.n):e.is,Dh=(e,t)=>Oa(e)===Oa(t)&&(e.p.is===t.p.is||e.p.is==="number"||t.p.is==="number");function ns(e){const t=(a,r)=>({before:e.findLast(i=>i.to<a.from&&Re(i)===r),after:e.find(i=>i.from>a.to&&Re(i)===r)}),n=(a,r)=>a?e[e.indexOf(a)+r]:void 0,o=a=>{const r=n(a,-1);return r?.p.is==="except"&&r.p.text==="but"?r:void 0},s=(a,r,i)=>{if(!a||!Re(a)||(r?Dh(r,a):a.p.is==="coin"))return;const c=e.filter(h=>h!==a&&!i.includes(h)&&!(h.from===a.from&&!Re(h))),{is:l}=a.p,d=n(r,1)?.p.is!=="coin";return ns(c.map(h=>h===r&&d&&h.p.is==="number"&&(l==="cash"||l==="percent")?{...h,p:{...h.p,is:l}}:h))};for(const[a,r]of e.entries()){const i=e[a+1];let c;if(Eh.test(At(r))&&i&&An(r,i)){const{before:l,after:d}=t(i,Re(i)),[h,M]=[o(r),o(d)],k=M?d:l??d;if(h&&k?.p.is==="all")continue;c=s(i,k,[r,h,M])}else if(Nh.test(At(r))){const l=e.slice(0,a).findLast(d=>Re(d));l&&An(l,r)&&(c=s(l,t(l,Re(l)).after??t(l,Re(l)).before,[r]))}else{const l=[];for(let h=a;Lh(e[h])&&(h===a||An(e[h-1],e[h]));h++)l.push(e[h]);const d=e[a+l.length];if(!l.some(h=>Ei.test(At(h)))||!d||!Re(d)||!An(l.at(-1),d)||Re(d)==="coin"&&l.every(h=>Bh.test(At(h))))continue;c=s(t(r,Re(d)).before,d,[...l,o(r)]),!c&&a===0&&Re(d)==="sum"&&(c=ns(e.slice(l.length)))}if(c)return c}return e.map(a=>a.p)}function jh(e,t){if(e===24&&!t)return 0;if(!(e>23))switch(t){case void 0:return e;case"am":case"dawn":return e>12?void 0:e%12;case"morning":return e>12?void 0:e;case"pm":case"afternoon":return e<12?e+12:e;case"noon":case"day":return e<10?e+12:e;case"evening":return e===12?void 0:e<12?e+12:e;case"night":return e===12?0:e>=6&&e<12?e+12:e;case"midnight":return e===12||e===0?0:void 0}}const Uh={morning:9,noon:12,evening:19,night:21,midnight:0},Wh=e=>e?.is==="at"?e.text:void 0;function Fh(e){const t=e.some(d=>d.is==="every"),n=e.map((d,h)=>t&&d.is==="number"&&(e[h-1]?.is==="at"||Wh(e[h+1])==="에")?{is:"clock",hour:Number(d.n),minute:0}:d),o=n.filter(d=>d.is==="clock"),s=[...new Set(n.flatMap(d=>d.is==="half"?[d.half]:[]))],a=n.filter(d=>d.is!=="clock"&&d.is!=="half");if(!o.length&&!s.length)return a;const[r]=o,i=s[0]&&Uh[s[0]],c=r?jh(r.hour,s[0]):i,l=r?.minute??0;return o.length>1||s.length>1||c===void 0||l>59?[...a,{is:"oddtime",text:""}]:[...a,{is:"time",hour:c,minute:l}]}const Rh=300,Ke="^(?:(?:can|could|would) you )?(?:please )?(?:(?:tell|notify|alert|ping|message|text) me|let me know|remind me|i (?:want|would like) to (?:know|hear))",Ge="(?: as soon as| when(?:ever)?| once| if)",fo="(?: (?:here|there|now|on|to|in|at|anoma ?pay))*",os=`(?:ever )?(?:(?:is|are|gets?|becomes?|has been|have been|will be|was|goes)(?: (?:now|finally|also|actually|ever))? (?:listed|added|supported|available|live|tradable|tradeable|buyable|traded|out|here|there|on anoma ?pay)|can (?:now |finally )?be (?:bought|traded))${fo}`,Ni="(?:comes?|lands?|arrives?|goes live) (?:to|on|at) anoma ?pay",qs="(?:is|are|gets?|comes?|becomes?|lands?|arrives?|goes)(?: (?:here|there|live|available|out|in|on|to|now|anoma ?pay|listed|added))*",tt="(?: (?:please|pls|thanks|thank you))?[.!? ]*$",St="[a-z\\d.]{2,42}",Nn="(?:coin|token|stock|share)s?",Wt="(?:이|가|은|는|도|을|를)?",eo="(?:(?:여기|anoma ?pay|아노마 ?페이)(?:에|에도|에서|에서도)? ?)",Bi="(?:(?:들어 ?오|나오|올라오|생기|(?:상장|추가|거래|등록|지원|취급) ?(?:되|하)|(?:거래|구매|매수) ?가능(?:해지|하)|(?:살|거래 ?할|구매 ?할) ?수 ?있(?:게 ?되|어지)?)(?:으?면|거든|는 ?대로|자마자)|(?:들어올|나올|올라올|생길|(?:상장|추가|거래) ?될) ?때(?:마다)?)",lt=" ?(?:(?:좀|바로|꼭|나한테|저한테|제게|나에게|저에게) ?)*(?:알려|말해|얘기해|연락|알림|귀띔|문자|메시지)[가-힣]{0,4}(?: ?(?:줘|줄|주|달라|부탁|받|보내|해|수|있|좋겠|고마|감사)[가-힣]{0,5}){0,4}[.!?~ㅎㅋ ]*$",Hh="(?:you|they|anoma ?pay)(?: (?:finally|also|ever))? (?:supports?|ha(?:ve|s)|lists?|adds?|gets?|offers?)",Ci="(?:i|we|you|one|people|any(?:one|body)|some(?:one|body)) can (?:finally |also )?",_h=[new RegExp(`${Ke}${Ge} (?:${Ci}(?:buy|purchase)|${Hh}) (?:the )?\\$?(${St})(?: ${Nn})?${fo}${tt}`,"i"),new RegExp(`${Ke}${Ge} (?:the )?\\$?(${St})(?: ${Nn})? (?:${os}|${Ni})${tt}`,"i"),new RegExp(`${Ke}${Ge} (?:the )?(?:\\$(${St})|(${St}) ${Nn}) ${qs}${tt}`,"i"),new RegExp(`^\\$?([가-힣a-z\\d.]{1,42}?)(?:\\s?(?:코인|토큰|주식))?${Wt} ?${eo}?${Bi}${lt}`,"i")],Yh=[new RegExp(`${Ke}${Ge} (?:the )?(${St}) (?:${qs}|launches|drops)${tt}`,"i"),new RegExp(`${Ke}${Ge} ${Ci}(?:get|trade) (?:the )?\\$?(${St})(?: ${Nn})?${fo}${tt}`,"i")],Ia="(?:meme ?)?(?:coins?|tokens?|stocks?|listings?)",qh=[new RegExp(`${Ke}(?:${Ge}| about| of)(?: (?:there (?:is|are)|anoma ?pay (?:has|adds|lists|gets)|any|an?|some|the|all|every))* new ${Ia}(?: (?:${qs}|${os}|(?:on|at) anoma ?pay))?${tt}`,"i"),new RegExp(`^(?:새|새로운|신규|신상|(?:새로|막|갓|방금) ?(?:나온|들어온|나오는|들어오는|상장된)) ?(?:밈 ?)?(?:코인|토큰|종목|주식)${Wt} ?${eo}?(?:${Bi}|있으면|소식(?:을|를)?|알림(?:을|를)?)?${lt}`,"i"),new RegExp(`${Ke}${Ge} (?:(?:an?|any|some|more|other|new) )*(?:${Ia}|ones?|(?:something|anything)(?: new)?) (?:${os}|${Ni})${tt}`,"i"),new RegExp(`${Ke}${Ge} there(?:'s| is| are) (?:something|anything) new${fo}${tt}`,"i"),new RegExp(`^(?:밈 ?(?:코인|토큰)|주식(?: ?토큰)?|코인|토큰|종목)${Wt} ?${eo}?(?:나오|올라오|생기|(?:상장|추가) ?(?:되|하))(?:면|거든|는 ?대로|자마자)${lt}`,"i"),new RegExp(`^(?:새|신규|새로) ?(?:상장|추가)(?:되면|하면|(?:될|할) ?때(?:마다)?| ?소식(?:을|를)?| ?알림(?:을|를)?)?${lt}`,"i")],ss="(?:면|거든|는 ?대로|자마자)",zh=[new RegExp(`${Ke}${Ge} (?:my |the |any |a |an )?(?:[$]?\\d[\\d.,]* ?)?(?:money|cash|funds?|deposits?|payments?|transfers?|usdt) (?:arrives?|comes?(?: in)?|lands?|(?:is|are|has|have|gets?)(?: been)? (?:here|there|in|arrived|landed|credited|received|confirmed))(?: (?:at|in|on|to) (?:my |the )?(?:address|account|wallet|anoma ?pay))?${tt}`,"i"),new RegExp(`^(?:내 ?)?(?:돈|현금|자금|입금|송금|usdt|테더|달러)${Wt} ?(?:다 ?)?(?:들어 ?오|도착 ?(?:하|되)|입금 ?되|확인 ?되|완료 ?되|되|오)${ss}${lt}`,"i"),new RegExp(`^(?:내 ?)?(?:코인|토큰|뭐|뭔가|무엇|누가 ?(?:돈|코인)?)${Wt} ?(?:다 ?)?(?:들어 ?오|도착 ?(?:하|되)|입금 ?되|보내)${ss}${lt}`,"i")],Kh=[new RegExp(`${Ke}${Ge} (?:it|this|that|(?:my |the )?(?:trade|order|buy|sale|purchase|swap|payment|transfer))(?:'?s)? (?:(?:is|has|gets?|goes|went)(?: been)? )?(?:done|finished|completed?|completes|finishes|through|filled|executed|over|sent)${tt}`,"i"),new RegExp(`^(?:내 ?)?(?:거래|주문|구매|판매|매수|매도|이거|이것)${Wt} ?(?:다 ?)?(?:끝나|(?:완료|체결|처리) ?되|되)${ss}${lt}`,"i")],Gh=[new RegExp(`${Ke}${Ge} (?:the |my )?`,"i"),new RegExp(`(?:면|거든|는 ?대로|자마자|때(?:마다)?)${lt}`)],Vh=/\b(?:don'?t|do not|stop|no more|no longer|never|cancel|delete|remove|disable|unsubscribe|off|not)\b|꺼|끄|껐|그만|취소|지워|지우|삭제|해제|해지|중단|말아|말고|말라|마세|마라|마요|않|싫|필요 ?없|안 ?(?:받|해|알려|보내|줘)/i,Li=/^(?:it|this|that|they|these|those|there|here|my|your|the|an?|any\w*|some\w*|every\w*|all|new|more|again|back|better|money|cash|funds?|deposits?|payments?|transfers?|orders?|trades?|trading|traded|tradable|prices?|fees?|news|support(?:ed|s)?|crypto|coins?|tokens?|stocks?|shares?|memes?|memecoins?|markets?|results?|anoma|anomapay|binance|telegram|airdrops?|refunds?|you|he|she|we|listed|listings?|available|live|out|in|up|down|on|off|added|arrives?|arrived|comes?|came|lands?|landed|bought|buyable|done|finished|ready|possible|open|when|now|soon|later|today|tomorrow|first|next|dips?|bottom|top|low(?:er)?|high(?:er)?|cheap(?:er)?|hidden|\w+ly|(?:밈 ?)?코인|토큰|주식|종목|(?:들어 ?오|나오|생기|끝나|오|되)면)$/i;function Ea(e,t){const n=t.trim().replace(/\s+/g," ");if(Vh.test(n))return;if(zh.some(r=>r.test(n)))return"money";if(Kh.some(r=>r.test(n)))return"trade";if(qh.some(r=>r.test(n)))return{};const o=Yh.map(r=>r.exec(n)?.[1]).find(Boolean)??"",s=_h.map(r=>r.exec(n)?.slice(1).find(Boolean)).find(Boolean)??(ia(o)||Yn(e,o)||/^[A-Z][A-Z\d]{1,9}$/.test(o)?o:void 0);if(!s||Li.test(s)||!ia(s)&&gt(s))return Gh.some(r=>r.test(n))?"else":void 0;const a=Yn(e,s)!==void 0;if(a&&/들어 ?[오올]|\b(?:arrives?|lands?)\b(?! (?:to|on|at) anoma)/i.test(n))return"money";if(!(a&&/올라 ?[오올]/.test(n)))return a||_n(s)!==void 0||new RegExp(`코인|토큰|상장|${eo}`,"i").test(n)?{word:s}:"else"}const Na=e=>e==="deposit"||e==="withdraw"?{kind:e}:{kind:"about",topic:e},as=e=>e.kind==="unknown"&&["no-token","word","unclear"].includes(e.reason);function Qh(e,t,n,o){if(t.length>Rh)return ge("unclear");const s=ph(t);if(s&&!(s.kind==="tokens"&&Ea(e,t)))return s;const{text:a,coin:r,lost:i,stranger:c}=Yd(e,t,o);if(i)return ge("link");const l=Ml(e,a),d=Ea(e,l);if(d==="money")return{kind:"deposit"};if(d==="trade")return{kind:"about",topic:"time"};if(d&&d!=="else")return{kind:"want",...d};const h=Ca(Ba(e,l,n),r!==void 0);if(!as(h))return h;if(d==="else"&&h.kind==="unknown"){const _=gt(l);if(_)return Na(_);if(!h.word||Li.test(h.word)||/[가-힣](?:면|때|대로)$/.test(h.word))return ge("unclear")}if(r)return Ca(Ba(e,r,n));const M=h.kind==="unknown"&&h.reason==="no-token";if(c)return{kind:"unknown",reason:M?"no-token":"address",word:Rt(c),...On(c)&&{contract:c}};const k=M&&!rn(l)?void 0:gt(l);if(k)return Na(k);const{words:L,known:q}=Ut(l);return q===L?ge("unclear"):h}const So=new WeakMap;function Ba(e,t,n){return So.has(e)||So.set(e,Oh(e)),new eh(t,So.get(e)(t),n)}const Ca=(e,t=!1)=>Jh(e)??Zh(e)??su(e,t),rs=e=>e.swapProviders.length?{kind:"coin",token:e}:ge("not-tradable",e.symbol),Di=e=>e.has("line")&&!!e.only&&!e.has("cash","number","percent","alert","if")&&/(?:손절|익절)매?(?:해|하|할|쳐|치|[\s.!~ㅠㅜ]*$)|\btake (?:some )?profits?\b/i.test(e.raw),Xh=/\b(?:or|vs|versus|better)\b|중에|아니면|나아|나은|나을/i;function Jh(e){const{raw:t,only:n,coins:o,odd:s,trade:a,rhythm:r,amounts:i,asked:c}=e;if(Jd(t))return n?rs(n):{kind:"about",topic:gt(t)==="wait"?"wait":"advice"};if(o.length>1&&!(i||a||r||e.has("alert"))&&Xh.test(t))return{kind:"about",topic:"advice"};const l=a&&n&&i&&/^\s*(?:can|could|would|will) you\b|줘|줄/i.test(t),d=Zd(t),M=(d==="others"&&a&&(e.has("sell")||n&&e.has("cash","number","percent","part","all","count"))?void 0:d)??(s.length&&!l&&rn(t)?gt(t):void 0);if(M==="deposit")return{kind:"deposit"};if(M&&M!=="withdraw"){const k=M==="cost"&&!i&&!/fee|gas|slippage|commission|charge|수수료|가스|슬리피지/i.test(t);return n&&(k||M==="safe")?rs(n):{kind:"about",topic:M}}if(e.broken&&(a||r||e.has("alert")||c))return ge("no-amount");if(e.has("off")||e.has("not")&&(a||o.length>0))return e.has("alert")?{kind:"alerts"}:r||e.has("plan")?{kind:"plans"}:o.length>1?ge("one-at-a-time"):{kind:"cancel",...o[0]&&{token:o[0]}};if(e.has("line")&&!Di(e))return lh(e)??{kind:"rules"};if(o.length>1&&(a||r||e.has("alert"))||e.has("buy")&&e.has("sell")||a&&e.has("deposit","withdraw"))return ge("one-at-a-time");if(e.has("foreign")&&(a||r||e.has("alert")||o.length>0||e.parts.length===1||c))return ge("only-usdt")}function Zh(e){const{raw:t,parts:n,coins:o,odd:s,trade:a,rhythm:r,amounts:i,level:c,asked:l}=e,d=k=>l?.purpose===k&&!o.length&&e.has("cash","number","percent","part","all")?l:void 0;if(r&&e.has("alert")&&!a)return ge("time");if(r)return es(e,l?.purpose==="plan"&&!a?l:d("plan")??d("buy"));if(e.has("alert")&&!(a&&c))return a&&i?ge("one-at-a-time"):e.worth&&!e.has("cash","percent")?l?.token&&!o.length?{kind:"pick",...l}:bt(e):!o.length&&!s.length&&!i?{kind:"pick",purpose:"alert"}:e.has("price")&&!c&&!i?bt(e):ts(e,d("alert"));if((a||o.length>0&&i)&&e.has("later","time","oddtime","weekday","monthday"))return ge("time");const[h,M]=n;if(a&&h?.is==="at"&&M&&"n"in M&&Number(M.n)<=24)return ge("time");if(a&&c){if(ih(e))return ge("one-at-a-time");if(rh(e))return ge("one-step");const k=Pi(e);if("missing"in k)return k.missing.kind==="unknown"&&k.missing.reason!=="no-token"?k.missing:ge("alone");const L=Ta(e),q=k.found.price!==void 0&&!e.has("if","up","down","above","below","hit"),_=L==="sell"&&k.found.pct!==void 0&&(e.condition!==void 0&&n[e.condition]?.is==="at"||/\d ?x\b|\bx\d|\bdoubles\b|[두세네섯열\d] ?배/i.test(t));return{kind:"when",...ch(e,L,k.used),...q&&{limit:q},...k.found,..._&&{ofCost:_}}}return Di(e)?Zo(e):e.has("plan")?es(e):a?Ta(e)==="sell"?Zo(e,d("sell")):bt(e,d("buy")):e.has("deposit")?{kind:"deposit"}:e.has("withdraw")?{kind:"withdraw"}:void 0}const eu=/(?:^|\s)(?:내|제) |평단|물렸|샀(?:지|나|더라)|수익(?! ?(?:날|나|낼|내|볼))|손익|벌었|잃었|\bmy (?!usdt|money|cash|dollars?|funds)|\b(?:did|have|am) i\b/i,tu=/\b(?:contract|address|ca|market ?cap|mcap|liquidity|holders?|volume|supply|news|info|details?|ath|atl|all[- ]time (?:high|low))\b|컨트랙트|계약|주소|시총|시가 ?총액|유동성|홀더|거래량|발행량|뉴스|소식|정보|호재|악재|고점|저점|최고가|최저가|신고가/i,nu=/[시씨]발|ㅅㅂ|ㅂㅅ|병신|좆|개새|\b(?:fuck\w*|shit\w*|bitch|asshole|wtf)\b/i,La="(?!(?:it|this|that|any\\w+|some\\w+|every\\w+|my|your|the|an?|here|there|help|support|apps?|fees?|refunds?|limits?|charts?|alerts?|news|proof|docs?|kyc|time|questions?|website|discord|twitter)\\b)",ou=[new RegExp(`^(?:do you (?:have|support|list|offer)|(?:have )?you got|got (?:any|some)|can i trade)(?: any| some)? ${La}(\\$?[a-z][a-z\\d.]{1,14})(?: (?:coins?|tokens?|stocks?|here|there|too))*$`,"i"),/^(?:is|are) (\$?[a-z][a-z\d.]{1,14}) (?:(?:coins?|tokens?|stocks?) )?(?:available|listed|supported)(?: here)?$/i,new RegExp(`^((?:비트|이더|도지|시바|솔라나|리플|트론|에이다|폴리곤|아발란|수이|앱토스|월드|삼성|하이닉스)[가-힣]*?|[가-힣]+?(?:코인|토큰|주식)|${La}\\$?[a-z][a-z\\d.]{1,14})(?:은|는|이|가|도)? ?(?:있|없|되|돼|가능)[가-힣]*$`,"i")];function su(e,t){const{raw:n,only:o,coins:s,named:a,odd:r,amounts:i,level:c,asked:l}=e;if(l&&!e.parts.length&&/\d/.test(n))return{kind:"pick",...l};if(o&&!i&&!e.has("all","part","count")&&eu.test(n)&&(!l||e.has("price")||rn(n)))return{kind:"balance"};if(e.worth&&l?.token&&!s.length&&!i&&!r.length)return{kind:"pick",...l};if(o&&r.length&&(rn(n)||!i&&tu.test(n)))return rs(o);if(t&&(r.length||c))return ge("unclear");const d=s.length>0||e.has("cash","number","percent","part","all","memes","stocks","count")||l?.purpose==="plan"&&e.has("time","weekday","monthday")||l?.purpose==="alert"&&e.has("up","down","above","below");if(l&&d&&s.length<=1)return{buy:bt,sell:Zo,plan:es,alert:ts}[l.purpose](e,l);if(o){if(c&&i)return ts(e);if(e.has("cash","number")){const _=bt(e);return _.kind==="buy"?{kind:"unsure",guess:_,odd:r}:_}if(!r.length||e.has("price"))return bt(e)}if(!r.length&&!s.length&&e.has("memes","stocks","cash"))return bt(e);if(e.has("limit")&&!s.length&&!i)return ge("alone");if(a.length>0&&!s.length&&!i&&(e.parts.length===1||rn(n)))return ge("cash-token");const h=n.trim().replace(/[?!.~\s]+$/,""),M=ou.map(_=>_.exec(h)?.[1]).find(Boolean);if(M&&!s.length&&!i&&!gt(n))return ge("no-token",M);if(nu.test(n))return ge("unclear");const k=r.filter(_=>!Jo(_));if((e.has("price")||/환율/.test(n))&&k.length===1&&!s.length&&!i&&/^\$?[\p{L}\d]{2,20}$/u.test(k[0])&&!gt(n))return/환율|exchange/i.test(n)?ge("only-usdt"):ge("no-token",k[0]);const[L,q]=r;return L&&!q&&/^[^\s/]\S{0,29}$/.test(n.trim())&&!Jo(L)?ge(l&&!l.token?"no-token":"word",L):ge("unclear")}const au=36e5,Da=e=>e.nextAt+(e.late??0);function ru(e){try{return new Intl.DateTimeFormat("en-US",{timeZone:e}),!0}catch{return!1}}function bo(e,t){const n=Ht("en",{timeZone:e,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).formatToParts(t),o=s=>n.find(a=>a.type===s).value;return{year:+o("year"),month:+o("month"),day:+o("day"),hour:+o("hour"),minute:+o("minute")}}function iu(e,t){const n=bo(e,t);return`${n.year}-${De(n.month)}-${De(n.day)}`}function ji(e,t,n,o,s,a){const r=Date.UTC(t,n-1,o,s,a),i=l=>{const d=bo(e,l);return r-Date.UTC(d.year,d.month-1,d.day,d.hour,d.minute)};let c=r-864e5;for(let l=0;l<2;l++)c+=i(c);return c+Math.max(0,i(c))}function cu(e,t){const{year:n,month:o,day:s}=bo(e,t);return ji(e,n,o,s,0,0)}function Ui(e,t,n){const o=bo(t,n);for(let s=0;s<=62;s++){const a=new Date(Date.UTC(o.year,o.month-1,o.day+s));if(e.every==="week"&&a.getUTCDay()!==(e.weekday??1)||e.every==="month"&&a.getUTCDate()!==(e.monthday??1))continue;const r=ji(t,a.getUTCFullYear(),a.getUTCMonth()+1,a.getUTCDate(),e.hour,e.minute);if(r>n)return r}throw new Error("no due date found")}function lu(e,t){return e.flatMap(n=>{const o=t(n.symbol);return o===void 0?[]:n.hitAt!==void 0||(n.when==="above"?o>=n.price:o<=n.price)?[{alert:n,price:o}]:[]})}const zs="+",ze=e=>zs+e,Wi=e=>e.startsWith(zs),Fi={menu:"menu",more:"more",help:"help",tokens:"tokens",balance:"bal",eye:"eye",search:"search",stopWaiting:"unwait",deposit:"dep",withdraw:"wd",alerts:"alerts",plans:"plans",rules:"rules",drop:"drop",wasMe:"wasme",notMe:"notme"},du=new Map(Object.entries(Fi).map(([e,t])=>[t,e])),xo=e=>e?"p":"r";function ja(e){if(!e)return"";const t={day:"",week:e.weekday,month:e.monthday}[e.every]??"";return`${e.every[0]}${t}-${De(e.hour)}${De(e.minute)}`}function Ua(e){const t=/^(?:d|w([0-6])|m([1-9]|1\d|2[0-8]))-([01]\d|2[0-3])([0-5]\d)$/.exec(e??"");if(!t)return;const[,n,o,s,a]=t,r={hour:Number(s),minute:Number(a)};return n?{every:"week",weekday:Number(n),...r}:o?{every:"month",monthday:Number(o),...r}:{every:"day",...r}}const hu=({side:e,amount:t=0,share:n=0})=>`${e[0]}${Ri(t||n)||""}`;function Wa(e=""){const[,t,n]=/^([bs])([\d.]*)$/.exec(e)??[];return t==="b"?{side:"buy",...Number(n)>0&&{amount:Number(n)}}:t==="s"?{side:"sell",...Number(n)>0&&{share:Number(n)}}:void 0}const to=e=>Math.max(1e-4,Number((e*100).toFixed(4))),Ri=e=>Number(e.toPrecision(10)),S={...Fi,language:e=>`lang:${e}`,practice:e=>`practice:${e}`,questions:e=>e?`ask:${e}`:"ask",forget:(e=!1)=>e?"forget:yes":"forget",claude:e=>`claude:${e}`,pick:(e,{shelf:t,spend:n,time:o}={})=>`pick:${e}${t||n||o?`:${t??""}`:""}${n||o?`:${n??""}:${ja(o)}`:""}`,alertFor:e=>`alert:c:${e}`,alertBy:(e,t)=>`alert:p:${e}:${t}`,alertAt:(e,t,n)=>`alert:x:${e}:${Ri(t)}${n?`:${hu(n)}`:""}`,dropAlert:e=>`alert:del:${e}`,want:e=>e?`want:${e}`:"want",buy:e=>e?`buy:c:${e}`:"buy",sell:e=>e?`sell:c:${e}`:"sell",buyFor:(e,t,n)=>`buy:a:${e}:${t}:${xo(n)}`,sellShare:(e,t,n)=>`sell:f:${e}:${t}:${xo(n)}`,keep:e=>`keep:${e}`,planFor:(e,t,{spend:n,time:o}={})=>`plan:s:${e}:${n??""}:${ja(o)}:${xo(t)}`,planNow:e=>`plan:go:${e}`,skipPlan:e=>`plan:skip:${e}`,dropPlan:e=>`plan:del:${e}`,stopPlan:e=>`plan:del:${e}:x`,wait:e=>e?`wait:${e}`:"wait",waitOn:"wait:on",othersJoin:e=>e?`skip:${e}`:"skip",rule:e=>`rule:${e}`,setRule:(e,t)=>`set:${e}:${t??"off"}`,cover:e=>`cover:${e?"on":"off"}`,approve:e=>`ok:${e}`,cancel:e=>`no:${e}`,less:(e,t)=>`less:${e}${t===void 0?"":`:${t}`}`},kt=e=>Number(e)>0&&Number.isFinite(Number(e))?e:void 0,Qt=(e,t)=>e.find(n=>n===t);function Fa(e){const[t="",n,o,s,a,r]=(Wi(e)?e.slice(zs.length):e).split(":"),i=du.get(t);if(i)return{kind:i};const c={p:!0,r:!1}[`${(t==="plan"?r:a)??""}`],l={...kt(s)&&{spend:s},...Ua(a)&&{time:Ua(a)}};switch(t){case"lang":return{kind:"language",lang:Qt(["ko","en"],n)};case"practice":return{kind:"practice",what:Qt(["off","top"],n)??"on"};case"ask":return{kind:"questions",...qd(n)&&{topic:n}};case"forget":return{kind:"forget",sure:n==="yes"};case"claude":return{kind:"claude",wish:Qt(["off","now"],n)??"on"};case"pick":{const[d,h]=[Qt(["buy","alert","plan"],n),Qt(jo,o)];return d&&{kind:"pick",purpose:d,...h&&{shelf:h},...l}}case"alert":return o?n==="c"?{kind:"alertFor",symbol:o}:n==="p"&&Number(s)&&Number.isFinite(Number(s))?{kind:"alertBy",symbol:o,pct:Number(s)}:n==="x"&&kt(s)?{kind:"alertAt",symbol:o,price:Number(s),...Wa(a)&&{then:Wa(a)}}:n==="del"?{kind:"dropAlert",id:o}:void 0:void 0;case"want":return{kind:"want",...n&&{word:n}};case"buy":return!n||n==="c"&&o?{kind:"buy",...o&&{symbol:o}}:n==="a"&&o&&s&&kt(s)&&c!==void 0?{kind:"buyFor",symbol:o,spend:s,practice:c}:void 0;case"sell":return!n||n==="c"&&o?{kind:"sell",...o&&{symbol:o}}:n==="f"&&o&&kt(s)&&c!==void 0?{kind:"sellShare",symbol:o,share:Number(s),practice:c}:void 0;case"keep":return n?{kind:"keep",symbol:n}:void 0;case"plan":{if(!o)return;if(n==="s")return c===void 0?void 0:{kind:"planFor",symbol:o,practice:c,...l};const d=n==="go"?"planNow":n==="skip"?"skipPlan":n==="del"?s?"stopPlan":"dropPlan":void 0;return d&&{kind:d,id:o}}case"wait":return n==="on"?{kind:"waitOn"}:{kind:"wait",...n&&{order:n}};case"skip":return{kind:"othersJoin",...n&&{order:n}};case"rule":return $a(n)?{kind:"rule",rule:n}:void 0;case"set":{const d=o==="off"?null:Number(kt(o));return $a(n)&&!Number.isNaN(d)?{kind:"setRule",rule:n,to:d}:void 0}case"cover":return{kind:"cover",on:n!=="off"};case"ok":return n?{kind:"approve",order:n}:void 0;case"no":return n?{kind:"cancel",order:n}:void 0;case"less":return n?{kind:"less",order:n,...kt(o)&&{sum:o}}:void 0;default:return}}const Ra=20,Ha=20;function uu(e,t,n){const{bookTag:o,books:s,coin:a,laterButtons:r,money:i,noPrice:c,practising:l,priceOf:d,ready:h,store:M,tokenOf:k,toMenu:L,tradeButtons:q,words:_}=e;function X(A){const E=_(A),w=A.alerts??[],P=t.list(A),C=n.waitsFor(A),{stopLossPct:b,takeProfitPct:m}=h(A)?A.rules:{stopLossPct:null,takeProfitPct:null};return{text:E.alerts(w.map(I=>`${E.alertLine(a(A,I.symbol),I.when,I.price)}${I.then?` → ${E.later(I.then)}`:""}${I.practice?" 🧪":""}`),b,m,P.map(I=>I.name),C&&{sum:C.sum,putOff:C.order&&E.order(Se(a(A,C.order.symbol)),C.order)}),buttons:[...at([...w.map(I=>({text:`✕ ${E.alertShort(a(A,I.symbol),I.when,I.price)}`,data:S.dropAlert(I.id)})),...P.map(I=>({text:`✕ ${I.name}`,data:S.dropAlert(I.id)})),...C?[{text:`✕ ${E.b.hidden}`,data:S.stopWaiting}]:[]]),...at([{text:E.b.newAlert,data:S.pick("alert")},...t.offer(A)]),...b===null&&m===null?[]:[[{text:E.b.lines,data:S.rules}]],L(A)]}}async function V(A,E){const w=_(A),P=await d(E.symbol),C=a(A,E.symbol);if(P===void 0)return{text:c(A,E.symbol),buttons:[[{text:w.b.again,data:S.alertFor(E.symbol)}],L(A)]};const b=m=>({text:`${m>0?"+":"−"}${Math.abs(m)}%`,data:S.alertBy(E.symbol,m)});return{text:w.pickAlertLine(C,P),buttons:[[-20,-10,-5].map(b),[5,10,20].map(b),[{text:w.b.back,data:S.pick("alert")}]],asks:{purpose:"alert",token:E}}}function te(A,E,w){const P=_(A),C=b=>({text:b>0?P.b.up(w):P.b.down(w),data:S.alertBy(E.symbol,b)});return{text:P.pickWay(a(A,E.symbol),w),buttons:[[C(w),C(-w)],[{text:P.b.back,data:S.alertFor(E.symbol)}]],asks:{purpose:"alert",token:E,pct:w}}}function B({price:A,pct:E,when:w,move:P},C,b=C){const m=w==="below"?-1:1;return A===void 0?b*(1+m*E/100):P&&(A<C/2||m>0&&A<=C)?C+m*A:A}function v(A,E){const w=i(A,l(A)).positions.find(P=>P.symbol===E);return w&&w.cost>0&&w.amount>0?w.cost/w.amount:void 0}const u=(A,E)=>A>E*Ha||A<E/Ha;async function f(A,E,{sure:w=!1,then:P}={}){const C=_(A),{token:b}=E,m=a(A,b.symbol);if((A.alerts??[]).length>=Ra)return{text:C.tooManyAlerts(Ra),buttons:[[{text:C.b.alerts,data:S.alerts}]]};const I=await d(b.symbol);if(I===void 0)return{text:c(A,b.symbol),buttons:[[{text:C.b.again,data:S.alertFor(b.symbol)}],L(A)]};const N=E.ofCost?v(A,b.symbol):void 0,Y=B(E,I,N);if(!(Y>0))return{text:C.noAmount,buttons:[L(A)]};const G=E.when??(Y>=I?"above":"below"),ne=l(A);if(G==="above"?I>=Y:I<=Y)return{text:C.alertPassed(m,I),buttons:P?[r(A,b.symbol,P,ne),L(A)]:q(A,b.symbol)};if(!w&&u(Y,I))return{text:C.alertFar(m,Y,I),...Hs({text:C.b.yes,data:S.alertAt(b.symbol,Y,P),style:"primary"},{text:C.b.no,data:S.alertFor(b.symbol)})};const x=(z,y,F=1e-9)=>Math.abs(z/y-1)<F,O=A.alerts?.find(z=>z.symbol===b.symbol&&z.when===G&&(x(z.price,Y)||x(z.from,I,.005)&&x(z.price,B(E,z.from)))),D=O??{id:Rs(),symbol:b.symbol,when:G,price:Y,from:I};return M.update(A.id,z=>{(P||!O)&&Object.assign(D,{then:P,practice:P&&ne||void 0}),O||(z.alerts=[...z.alerts??[],D])}),{text:(P?"":C.alertHead)+C.alertSet(C.alertLine(m,G,D.price),I,(D.price/I-1)*100)+(N?C.ofCost(E.pct,G):"")+(P?`

${C.laterSet(P)}`:"")+(E.odd?C.oddWords(E.odd):""),buttons:[[{text:C.b.alerts,data:S.alerts},{text:C.b.menu,data:S.menu}]]}}async function $(A,{side:E,amount:w,share:P,limit:C,...b}){const m=_(A),I=await d(b.token.symbol);if(E==="buy"&&w===void 0&&I!==void 0&&b.price!==void 0&&!b.when&&u(b.price,I))return{guess:{kind:"buy",token:b.token,spend:String(b.price)}};const{maxPerTrade:N}=A.rules;if(E==="buy"&&N!==null&&Number(w)>N)return{text:m.noOrder+m.overTrade(N,w),buttons:[[{text:m.b.changeLimit,data:S.rules},...L(A)]]};const Y=b.when??(C?E==="buy"?"below":"above":void 0);return f(A,{...b,...Y&&{when:Y}},{then:{side:E,...w!==void 0&&{amount:w},...P!==void 0&&{share:P}}})}function p(A,E,w){const P=_(A),[C,b,m]=[a(A,E.symbol),(w/E.from-1)*100,E.practice===!0];return!E.then||!k(E.symbol)||!s(A).includes(m)?{text:P.alertHit(C,E.price,w,b)+(k(E.symbol)?"":P.untraded),buttons:q(A,E.symbol)}:{text:o(A,m)+P.laterDue(C,E.price,w,b,E.then),buttons:[r(A,E.symbol,E.then,m),[{text:P.b.notNow,data:S.drop}]]}}function j(A,E){M.update(A.id,w=>{w.alerts=w.alerts?.filter(P=>P.id!==E),w.plans=w.plans?.filter(P=>P.id!==E),w.wanted=w.wanted?.filter(P=>P.id!==E)})}return{alerts:X,pickAlertLine:V,pickWay:te,setAlert:f,whenThere:$,priceReached:p,drop:j}}function Hi(e){let t=[];for(const n of e)if(n.kind==="trade"&&n.paid&&n.got){const o=Ye(n)==="buy",[s,a]=o?[n.got,n.paid]:[n.paid,n.got];t=an(t,{side:o?"buy":"sell",symbol:s.symbol,amount:s.amount,cash:a.amount})}else n.kind==="in"&&n.got&&n.got.symbol!==J?t=an(t,{side:"buy",symbol:n.got.symbol,amount:n.got.amount,cash:NaN}):n.kind==="out"&&n.paid&&n.paid.symbol!==J&&(t=an(t,{side:"sell",symbol:n.paid.symbol,amount:n.paid.amount,cash:0}));return t.filter(n=>n.cost>0)}function pu(e,t){const n=Hi(e).find(o=>o.symbol===t.symbol);return n&&t.amount<=n.amount*(1+1e-6)?n.cost*Math.min(1,t.amount/n.amount):void 0}const _a=(e,t)=>Math.abs(e-t)<=Math.max(Math.abs(e),Math.abs(t))*1e-6;function mu(e,t,n,o){const{amount:s,cost:a}=e??{amount:0,cost:0};return n?o===void 0||e?.cost===0?0:a+(t-s)*o:a*Math.min(1,t/s)}function fu(e,t,n,o){const s=new Map(Hi(n).map(a=>[a.symbol,a]));return Object.entries(t).flatMap(([a,r])=>{if(a===J||!(r>0))return[];const i=e.find(h=>h.symbol===a),c=s.get(a),l=i?.amount??0,d=r>l&&!_a(r,l);return[{symbol:a,amount:r,cost:c&&_a(c.amount,r)?c.cost:mu(i,r,d,o(a)),alerted:!d&&i?.alerted===!0,cheered:!d&&i?.cheered===!0}]})}const Bn=6e4,bu=20,yu=864e5,wu=10*6e4,_i={handed:10*6e4,going:10*6e4,unknown:30*6e4,done:30*6e4};function gu(e){const t=new Set(e.filter(n=>_i[n.state]===void 0).slice(0,Math.max(0,e.length-bu)));return e.filter(n=>!t.has(n))}const $u={handed:[],going:["handed","lost"],unknown:["handed","going"],done:["handed","going","unknown","lost","failed"],failed:["handed","going","unknown"]},ku={handed:"handed",going:"sent",unknown:"unknown",lost:"failed",failed:"failed",done:"filled",seen:"filled"},To=({paid:e,leaves:t})=>e&&{symbol:e.symbol,amount:t??e.amount},vu=(e,t)=>e?.symbol===t?.symbol&&Math.abs((e?.amount??0)-(t?.amount??0))<=(e?.amount??0)*1e-4,Cn=(e,t)=>({kind:e.paid?e.got?"trade":"out":"in",at:t?.at??e.at,paid:e.paid,got:t?.got&&!(e.got&&$t(t.got.symbol))?t.got:e.got,hash:e.hash,...t?.pieces&&{pieces:t.pieces},...e.unasked&&e.paid?{withFee:!0}:{},...e.open!==void 0?{open:e.open}:!e.paid&&!e.unasked?{open:!0}:{}}),Yi=e=>(e.going??[]).filter(t=>t.state==="done").map(t=>Cn(t)),cn=e=>Cs([...e.trail??[],...Yi(e)]),Au=e=>t=>(t===J?e.cash:e.positions.find(n=>n.symbol===t)?.amount??0)+_r(Yi(e))(t);function Su({chain:e,clock:t,countBuy:n,store:o}){const s=(u,f)=>!!u&&!!f&&$t(u.symbol)&&!e.tokens.some($=>$.symbol===f.symbol),a=(u,f)=>vu(u,f)||s(u,f),r=(u,f)=>u.hash&&f.hash?u.hash===f.hash:u.at>=f.at-Bn&&u.at<=f.at+yu&&a(u.paid,To(f))&&a(u.got,f.got),i=u=>u==="done"||u==="seen",c=u=>u===void 0||u==="lost"||u==="failed"?0:1;function l(u,f,$,p){f.paid&&f.got&&(f.paid.symbol===J&&n(u,(c($)-c(p))*f.paid.amount,f.at),i($)!==i(p)&&o.count("trades",i($)?1:-1)),f.state=$,f.since=t(),u.going?.includes(f)||(u.going=gu([...u.going??[],f])),f.order&&o.updateOrder(f.order,j=>{j.status=ku[$],f.hash&&(j.txHash=f.hash)})}function d(u,f,$){f.hash=$.hash,l(u,f,"seen",u.going?.includes(f)?f.state:void 0);const p=Cn(f,$);return u.trail=gn(u.trail,p),p}function h(u,f){const $=u.trail?.find(p=>p.hash===f.hash);return $&&{...$,paid:To(f)}}function M(u,f,$,p,j){f.unasked?(l(u,f,"failed","seen"),u.going=u.going?.filter(A=>A!==f)):(l(u,f,$,"seen"),f.hash=void 0,f.missed=p.missed),d(u,p,j)}function k(u,{state:f,...$}){const p=u.going?.find(m=>m.id===$.id);if(p?.state==="seen"&&f==="failed")return L(u,p);if(p&&!$u[f].includes(p.state))return;const j=Object.fromEntries(Object.entries($).filter(([,m])=>m!==void 0)),A=p?.state,E=m=>Object.assign(m,j,p&&{at:p.at}),w=E({since:0,state:f,...p}),P=w.hash?u.trail?.find(m=>m.hash===w.hash):void 0,C=m=>m.unasked&&!p&&f!=="handed"&&f!=="failed"&&r(Cn(m),w),b=u.going?.find(m=>m!==p&&(P?m.hash===w.hash:C(m)));if(!(P&&!b))return o.update(u.id,m=>{const I=p&&m.going?.find(Y=>Y===p),N=I?E(I):w;b?M(m,b,"unknown",N,h(m,b)??Cn(b)):l(m,N,f,A)}),b?void 0:A??"new"}function L(u,f){const $=h(u,f),p=$&&_(u,$);if(!(!p||p.state==="failed"))return o.update(u.id,j=>M(j,f,"failed",p,$)),"seen"}function q(u,f){const $=u.going?.find(p=>p.id===f&&p.state==="handed");if($)return o.update(u.id,p=>{l(p,$,"failed","handed"),p.going=p.going?.filter(j=>j!==$)}),$}function _(u,f){const $=p=>p.hash?2:p.state==="failed"?0:1;return(u.going??[]).filter(p=>p.state!=="seen"&&r(f,p)).sort((p,j)=>$(p)-$(j)).at(-1)}function X(u,f,$){const p=To($);if(!p)return!1;const j=$.state!=="seen"&&$.state!=="failed"&&t()-f.at<wu&&(_(u,f)??$)===$,A=r({...f,paid:p,got:f.got??$.got},$);if(!f.paid)return A||j&&!$.got&&f.got?.symbol===p.symbol&&f.at>=$.at-Bn;const E=!!$.got&&!f.got&&f.paid.amount>=p.amount*(1-1e-4),w=f.paid.amount>p.amount*(1+1e-4);return A&&j&&f.paid.symbol===p.symbol&&(E||w)}const V=(u,f)=>Jr(u.trail??[],f).some($=>(u.going??[]).some(p=>X(u,$,p)));function te(u,f,$){const p=$?.state;let j=f;return o.update(u.id,A=>{A.going=A.going?.filter(E=>!(E.unasked&&E.hash===f.hash)),j=d(A,$??{id:f.hash??String(f.at),at:f.at,paid:f.paid,got:f.got,unasked:!0,state:"seen",since:0},f)}),{from:p,step:j}}function B(u){const f=(u.going??[]).flatMap(p=>{const j=_i[p.state];return j!==void 0&&t()-p.since>j?[{g:p,from:p.state,minutes:j/6e4}]:[]});if(!f.length)return[];const $=f.filter(({g:p,from:j})=>j!=="done"&&!p.missed);return o.update(u.id,p=>{for(const{g:j,from:A}of f)l(p,j,"lost",A);p.going?.forEach(j=>$.some(({g:A})=>A===j)&&(j.missed=!0))}),$}return{hear:k,drop:q,announced:_,halfShown:V,see:te,giveUp:B,movingIn:u=>(u.going??[]).some(f=>!f.paid&&(ho(f.state)||t()-f.since<Bn))}}const xu=15e3,Tu=2*6e4;function Pu(e,{done:t,receiptButtons:n},o){const{clock:s,coin:a,hasAccount:r,pricesOf:i,screen:c,some:l,store:d,words:h}=e,M=v=>[{text:h(v).b.menu,data:ze(S.menu)}];function k(v,u,f,$,p,j=u.paid){const A=h(v),[E,w]=[u.paid,u.got];if(u.kind==="in"){const b=v.positions.some(m=>m.symbol===w.symbol&&m.cost>0);return w.symbol!==J?{text:A.arrivedCoin(l(v,w),$t(w.symbol)?"nothing":b?"price":"name"),buttons:[M(v)],quiet:!0}:{text:A.arrived(w.amount,v.cash,$,f),buttons:[[{text:A.b.waitCrowd,data:ze(S.wait()),style:"primary"}],[{text:A.b.buy,data:ze(S.buy())}]]}}const P=c();if(u.kind==="out")return f?{text:A.sentOut(l(v,E),u.open===!0),buttons:[M(v)],quiet:!0}:{text:A.leftUnasked(l(v,E),d.wasOff(u.at)),buttons:[...P?[[{text:A.b.wallet,webApp:P,style:"primary"}]]:[],[{text:A.b.wasMe,data:ze(S.wasMe)}]],quiet:!1};const C=Ye(u);return C==="sell"&&w.symbol!==J?{text:A.swapped({paid:l(v,E),got:l(v,w)},d.wasOff(u.at)),buttons:n(v,u.hash,!0),quiet:!1}:t(v,C,(C==="buy"?w:E).symbol,E.amount,w.amount,{first:$,hash:u.hash,cost:pu(p,j??E),elsewhere:f?void 0:d.wasOff(u.at)?"off":"unheard"})}function L(v,u){const f=h(v).step;return u.paid?u.got?u.paid.symbol===J?f.buying(a(v,u.got.symbol)):f.selling(a(v,u.paid.symbol)):f.sending(l(v,u.paid)):f.adding(l(v,u.got))}const q=(v,u)=>v?.order&&u==="handed"?{replaces:v.order}:{};function _(v,u){const f=o.announced(v,u),$=s()-u.at;return f?{g:f,wait:(f.state==="handed"||f.state==="going")&&!f.order&&u.kind!=="in"&&$<xu}:{wait:$<Tu&&!(u.kind==="in"&&!d.awaits(v.id))}}function X(v,u){const f=Jr(v.trail??[],u),$=f.filter(p=>p.at<v.account.createdAt-Bn&&!o.announced(v,p));return $.length&&d.update(v.id,p=>p.trail=gn(p.trail,...$)),f.filter(p=>!$.includes(p)).flatMap(p=>{const{g:j,wait:A}=_(v,p);if(A)return[];const E=cn(v),w=p.kind==="in"?!(v.trail??[]).some(b=>b.kind==="in"):!wt(E),{from:P,step:C}=o.see(v,p,j);return j&&p.kind==="in"&&d.update(v.id,b=>b.waitingTold=void 0),P==="done"&&p.kind!=="in"?[]:[{...k(v,C,j!==void 0,w,u.slice(0,u.indexOf(p)),p.paid),...q(j,P),happened:p.at}]})}async function V(v,u,f){const $=d.has(v)?d.user(v):void 0;if(!$||!r($))return[];const p=$.account.payAddress,j=(m,I)=>m.positions.find(N=>N.symbol===I)?.amount??0,A=await i(Object.entries(u).flatMap(([m,I])=>m!==J&&I>j($,m)?[m]:[]));if(!d.has(v))return[];const E=d.user(v);if(!r(E)||E.account.payAddress!==p)return[];const w=u[J]??0,P=fu(E.positions,u,f,m=>A[m]);(E.syncedAt===void 0||E.cash!==w||JSON.stringify(E.positions)!==JSON.stringify(P))&&d.update(v,m=>Object.assign(m,{cash:w,positions:P})),d.touch(v,m=>m.syncedAt=s());const C=h(E),b=X(E,f);for(const{g:m,from:I,minutes:N}of o.giveUp(E))b.push({text:C.lost(L(E,m),N,!!m.paid&&!m.got),buttons:[[{text:C.b.balance,data:ze(S.balance)},...M(E)]],...q(m,I)});return b}function te(v,u){if(!d.has(v))return[];const f=d.user(v);if(!r(f)||o.movingIn(f))return[];const[$,p]=[u.toFixed(4),f.account.depositAddress];if(f.waitingTold===$)return[];const j=()=>void d.update(v,w=>{w.account?.depositAddress===p&&(w.waitingTold=$)});if(u<Pl)return j(),[];const A=h(f),E=c({place:"deposit"});return[{userId:v,about:"deposit",told:j,reply:{text:A.waiting(u),buttons:E?[[{text:A.b.moveIn,webApp:E,style:"success"}]]:void 0}}]}return{onBalances:V,onDepositWaiting:te,lacks:(v,u)=>o.halfShown(d.user(v),u)}}const Mu=["PEPE","TSLAB","WBNB","NVDAB","FLOKI","XAUM","ETH","QQQB"],Ou=.001;function Iu(e){const{bookTag:t,chain:n,coin:o,isApart:s,lang:a,listOf:r,money:i,practising:c,priceOf:l,pricesOf:d,ready:h,roomFor:M,screen:k,spentToday:L,toDeposit:q,tokenOf:_,toMenu:X,tradeButton:V,unread:te,words:B}=e;function v(w,P=[]){const{b:C,list:b}=B(w),m=I=>pn(n,I,a(w)).map(N=>`${N.emoji} ${Z(Se(N)).replaceAll(" "," ")}`).join("  ");return{text:b(m("meme"),m("stock"),m("coin"),r(w)),buttons:[...P.length?[P]:[],h(w)?[{text:C.buy,data:S.buy()},{text:C.menu,data:S.menu}]:X(w)]}}function u(w,P){const C=B(w),{purpose:b,shelf:m,spend:I,time:N}=P,Y=jo.find(D=>D===m),G=Y?pn(n,Y,a(w)):Mu.filter(D=>_(D)).map(D=>o(w,D)),ne={meme:C.b.memes,stock:C.b.stocks,coin:C.b.coins},x={...I&&{spend:I},...N&&{time:N}},O=D=>b==="plan"?S.planFor(D,c(w),x):b==="alert"?S.alertFor(D):I?S.buyFor(D,I,c(w)):S.buy(D);return{text:t(w,c(w))+(b==="buy"?C.pickCoin(I===void 0?void 0:Number(I)):b==="alert"?C.pickAlertCoin:C.pickPlanCoin),buttons:[...Cd(G.map(D=>({text:`${D.emoji} ${Se(D)}`,data:O(D.symbol)})),2),jo.map(D=>({text:D===m?`✓ ${ne[D]}`:ne[D],data:S.pick(b,{shelf:D,...x})})),[Y?{text:C.b.back,data:S.pick(b,x)}:{text:C.b.menu,data:{buy:S.menu,alert:S.alerts,plan:S.plans}[b]}]],asks:{purpose:b,...x}}}async function f(w,{symbol:P}){const C=B(w),b=c(w),m=i(w,b).positions.some(Y=>Y.symbol===P),I=await l(P),N=e.o.prices.chartOf?.(P);return{text:t(w,b)+C.aboutCoin(o(w,P),I)+(N?`

${C.chartNote}`:""),buttons:[[{text:C.b.buy,data:S.buy(P)},...m?[{text:C.b.sell,data:S.sell(P)}]:[],{text:C.b.newAlert,data:S.alertFor(P)}],...N?[[{text:C.b.chart,url:N}]]:[],X(w)]}}async function $(w,P,C){const b=B(w),m=c(w),I=te(w,m,S.buy(P.symbol));if(I&&s(w))return{text:`${b.pickAmount(o(w,P.symbol),await l(P.symbol),void 0)}

${I.text}`,buttons:[Tt.map(Q=>V(`${Q} ${J}`,P.symbol,{side:"buy",amount:Q},m)),X(w)],asks:{purpose:"buy",token:P}};if(I)return I;const N=M(w,m),Y=Q=>Q.filter(oe=>oe<=N),G=Y(Tt).length?Y(Tt):Y([1,2,3]),ne=i(w,m),{maxPerDay:x}=w.rules,O=G.length===0&&x!==null&&ne.cash>=1,D=O?{text:b.b.changeLimit,data:S.rules}:m?{text:b.b.topUp,data:S.practice("top")}:q(w),[z,y]=[o(w,P.symbol),await l(P.symbol)],F=C&&y?Math.round(C*y*100)/100:0;return{text:t(w,m)+(O?b.dayUsedUp(z,y,x,L(w,ne)):b.pickAmount(z,y,ne.cash,F>0?b.soMany(z,C,F):"")),buttons:[...F>=1&&F<=N?[[V(gi(z,C,F),P.symbol,{side:"buy",amount:F},m)]]:[],G.length?G.map(Q=>V(`${Q} ${J}`,P.symbol,{side:"buy",amount:Q},m)):[D],[{text:b.b.back,data:S.pick("buy")},{text:b.b.alertMe,data:S.alertFor(P.symbol)}]],asks:{purpose:"buy",token:P}}}async function p(w,P){const C=B(w),b=c(w),m=te(w,b,S.sell());if(m)return m;const I=i(w,b).positions,N=I.filter(x=>_(x.symbol));if(N.length===0){const x=I.length?k():void 0;return{text:t(w,b)+(I.length?C.noneTraded:C.nothingToSell),buttons:x?[[{text:C.b.wallet,webApp:x}],X(w)]:[[{text:C.b.buy,data:S.buy()},{text:C.b.menu,data:S.menu}]]}}const Y=await d(N.map(x=>x.symbol)),G=x=>(Y[x.symbol]??0)*x.amount,ne=[...N].sort((x,O)=>G(O)-G(x)).map(x=>{const O=o(w,x.symbol),D=`${O.emoji} ${Se(O)}  ${Y[x.symbol]===void 0?et(x.amount):`${Ue(G(x))} ${J}`}`;return[P?j(D,x.symbol,P,b):{text:D,data:S.sell(x.symbol)}]});return{text:t(w,b)+C.pickSell(P),buttons:[...ne,X(w)],asks:{purpose:"sell",...P&&{fraction:P}}}}const j=(w,P,C,b)=>V(w,P,{side:"sell",share:to(C)},b);async function A(w,P,{many:C,worth:b}={}){const m=B(w),I=c(w),N=o(w,P.symbol),Y=te(w,I,S.sell(P.symbol));if(Y)return Y;const G=i(w,I).positions.find(z=>z.symbol===P.symbol);if(!G)return{text:t(w,I)+m.notHeld(N),buttons:[[{text:m.b.balance,data:S.balance},{text:m.b.menu,data:S.menu}]]};const ne=await l(P.symbol),x=C?C/G.amount:b&&ne?b/(G.amount*ne):void 0,O=xs(G.amount,!0,ne&&G.amount*ne),D=C?`${et(C)} ${N.short}`:`${Ue(b??0)} ${J}`;return{text:t(w,I)+m.pickShare(N,G.amount,ne===void 0?void 0:G.amount*ne,x===void 0?"":m.soMuch(D,x)),buttons:[...x&&x>=Ou&&x<=1?[[j(`${mn(x)}% ≈ ${D}`,P.symbol,x,I)]]:[],[25,50].map(z=>j(`${z}%`,P.symbol,z/100,I)),[...$r(O,G.amount)?[j(m.b.most,P.symbol,un,I)]:[],j(m.b.all,P.symbol,1,I)],[{text:m.b.back,data:S.sell()}]],asks:{purpose:"sell",token:P}}}function E(w,P,C,b=!1){const m=B(w),I=c(w),N=o(w,P.token.symbol),[Y,G]=P.kind==="buy"?[m.wish.buy(N,Number(P.spend)),S.buyFor(N.symbol,P.spend,I)]:P.kind==="sell"?[m.wish.sell(N,P.fraction),S.sellShare(N.symbol,to(P.fraction),I)]:[m.planLine(N,Number(P.spend),m.when(P.time)),S.planFor(N.symbol,I,{spend:P.spend,time:P.time})];return{text:t(w,I)+m.unsure(Y)+(C.length?m.oddWords(C):"")+(b?m.readByClaude:""),...Hs({text:m.b.yes,data:G,style:"primary"},{text:m.b.no,data:S.drop})}}return{list:v,about:f,pickCoin:u,pickAmount:$,pickHolding:p,pickShare:A,confirm:E}}const qi=["screen","order","plan","buy","amount","sell","share","practice"];new Set(qi);function Eu({place:e,order:t,offer:n,practice:o}={}){const{amount:s,share:a,...r}=n??{},i={screen:e,order:t,...r,amount:s===void 0?void 0:Wn(s),share:a?.toString(),practice:o?"1":void 0},c=String(new URLSearchParams(qi.flatMap(l=>i[l]===void 0?[]:[[l,i[l]]])));return c&&`?${c}`}const Nu=15*6e4,zi=10*6e4,Bu=2*864e5;function Cu(e){const{store:t,sealer:n,chain:o,prices:s,mode:a}=e,r=e.appUrl?.replace(/\/$/,""),i=e.now??Date.now,c=e.random??Math.random,l=y=>y.lang??"en",d=y=>$n[l(y)],h=y=>y.tz??ba(l(y)),M=y=>y.tz??(l(y)==="ko"?ba("ko"):void 0),k=(y,F)=>Ld(F,M(y),l(y),i()),L=(y,F)=>ot(F,l(y),o.tokens.find(Q=>Q.symbol===F)),q=y=>{const F=e.oldList?.();return F===void 0?void 0:Ht(l(y),{timeZone:"UTC",dateStyle:"long"}).format(F)},_=(y,F)=>io(F.amount,L(y,F.symbol)),X=y=>Hn(o).find(F=>F.symbol===y&&F.symbol!==J),V=(y,F)=>{const Q=!X(F)&&o.tokens.find(oe=>oe.symbol===F&&oe.symbol!==J);return{text:Q?d(y).notTradable(L(y,Q.symbol).short,q(y)):d(y).oldButton,buttons:[C(y)]}};function te(y,F){const{b:Q}=d(y);if(!X(F))return[C(y)];const oe=[y,y.practice].some(g=>g?.positions.some(W=>W.symbol===F));return[[{text:Q.buy,data:S.buy(F)},...oe?[{text:Q.sell,data:S.sell(F)}]:[]]]}const B=y=>r?`${r}/${Eu(y)}`:void 0,v=y=>a==="live"&&!!y.account?.payAddress,u=y=>!!y.practice&&(y.practising===!0||a==="practice"),f=y=>a==="live"&&y.apart===!0&&!v(y),$=y=>u(y)||v(y)||f(y),p=(y,F)=>F?y.practice:y,j=(y,F)=>F?d(y).practiceTag:"",A=async y=>y.length?s.prices(y).catch(()=>({})):{},E=async y=>(await A([y]))[y],w=(y,F)=>{const Q=s.noneSince?.(y);return Q!==void 0&&i()-Q>=F?Q:void 0},P=(y,F)=>{const Q=w(F,zi);return d(y).noPrice(L(y,F),Q===void 0?void 0:k(y,Q))},C=y=>[{text:d(y).b.menu,data:S.menu}],b=(y,F,Q,oe)=>{if(F||y.syncedAt)return;const{b:g,balanceUnread:W,notMine:U}=d(y);return f(y)?{text:U,buttons:[[oe??{text:g.wallet,webApp:B()}],C(y)]}:{text:W,buttons:[[{text:g.again,data:Q}],C(y)]}},m=y=>({text:d(y).b.add,webApp:B({place:"deposit"})}),I=y=>({text:d(y).b.out,webApp:B({place:"withdraw"})});function N(y,F,{side:Q,amount:oe,share:g},W){const U=B({offer:Q==="buy"?{buy:F,amount:oe}:{sell:F,share:g},practice:W});return U?{text:y,webApp:U}:{text:y,data:Q==="buy"?S.buyFor(F,Wn(oe),W):S.sellShare(F,g,W)}}function Y(y,F,Q,oe){const{b:g}=d(y),{side:W,amount:U,share:H}=Q,ae=(ie,se)=>N(ie,F,{side:W,share:se},oe);return W==="sell"?H===void 0?[ae(g.sellAll,100),ae(g.sellHalf,50)]:[{...ae(r?g.approveOnPhone:g.sell,H),style:"success"}]:U===void 0?[{text:g.buy,data:S.buy(F)}]:[{...N(r?g.approveOnPhone:g.buyNow,F,Q,oe),style:"success"}]}function G(y,F){const Q=cu(h(y),i());return F.spent.reduce((oe,g)=>g.at>=Q?oe+g.amount:oe,0)}function ne(y,F){const{maxPerTrade:Q,maxPerDay:oe}=y.rules,g=p(y,F);return Math.min(g.cash,Q??1/0,oe===null?1/0:oe-G(y,g))}function x(y,F){const{cash:Q}=p(y,F);return Math.min(oo(ne(y,F),!1,!0),xs(Q,!1,Q))}function O(y,F,Q=i()){const oe=Q-Q%Nu,g=(y.spent.find(U=>U.at===oe)?.amount??0)+F,W=y.spent.filter(U=>U.at!==oe&&i()-U.at<Bu);y.spent=g>0?[...W,{at:oe,amount:g}]:W}return{o:e,store:t,sealer:n,chain:o,mode:a,appUrl:r,clock:i,random:c,lang:l,words:d,zone:h,knownZone:M,moment:k,coin:L,listOf:q,some:_,tokenOf:X,leadsNowhere:V,tradeButtons:te,screen:B,hasAccount:v,isApart:f,practising:u,hasBook:(y,F)=>F?y.practice!==void 0:v(y),books:y=>[...v(y)?[!1]:[],...u(y)?[!0]:[]],ready:$,money:p,bookTag:j,pricesOf:A,priceOf:E,unpricedSince:w,noPrice:P,toMenu:C,laterButtons:Y,tradeButton:N,unread:b,toDeposit:m,toSend:I,spentToday:G,roomFor:ne,mostFor:x,countBuy:O}}const Ki=(e,t)=>t?(e/t-1)*100:void 0;function Lu(e,{allTheSame:t}){const{bookTag:n,some:o,words:s}=e;function a(i,c,l,d,h,M){const k=s(i),L=M.fee!==void 0,q=o(i,{symbol:l,amount:c==="buy"?h:d}),_=o(i,{symbol:J,amount:c==="buy"?d:h}),X=c==="buy"?{paid:_,got:q}:{paid:q,got:_},V=`${k.done(c)}
${k.receipt(X,Ki(h,M.cost))}${L?k.cashLeft(o(i,{symbol:c==="buy"?J:l,amount:M.fee}),i.practice.cash):""}${k.inPublic(L,M.first,t(i,L,d,h))}${c==="buy"&&M.first?k.watched(i.rules.stopLossPct,i.rules.takeProfitPct):""}`;return{text:n(i,L)+(M.elsewhere?k.elsewhere(c,X,M.elsewhere==="off"):V)+(M.hash&&M.first?`

${k.recordNote}`:""),buttons:r(i,M.hash,!!M.elsewhere,c==="buy"&&!M.elsewhere?l:void 0),...M.elsewhere&&{quiet:!1}}}function r(i,c,l=!1,d){const{b:h}=s(i);return[...l?[[{text:h.notMe,data:ze(S.notMe)}]]:[],[{text:h.eye,data:ze(S.eye)},...c?[{text:h.publicRecord,url:Hr(c)}]:[]],[...d?[{text:h.sell,data:ze(S.sell(d))}]:[],{text:h.menu,data:ze(S.menu)}]]}return{done:a,receiptButtons:r}}class is extends Error{}const Po=100,Ks=.026,Du=e=>Gi({cash:0,positions:[],trail:[]},e);function Gi(e,t){return{...e,cash:e.cash+Po,given:(e.given??0)+Po,trail:gn(e.trail,{kind:"in",at:t,got:{symbol:J,amount:Po}})}}const Ya=864e5;function ju(e,t,n){const o=s=>({...s,at:s.at-Ya});return{...e,trail:e.trail?.map(o),guests:[...(e.guests??[]).map(o),{at:n-Ya/2,amount:t}].slice(-20)}}function Uu(e){const t=oi(e);return t?.symbol===J?t.amount:void 0}const Vi=(e,t)=>t===J?e.cash:e.positions.find(n=>n.symbol===t)?.amount??0,Qi=e=>Ks/e;function Xi(e,t,n){if(!(t>0)||!(n>=0)||t>e*(1+1e-9))throw new is("not-enough");const o=Math.min(t,e-n);if(!(o>0))throw new is("not-enough");return o}function Ji(e,t,n,o,s,a){const r=t==="buy"?J:n,i=Qi(t==="buy"?1:s),c=Xi(Vi(e,r),o,i),l=t==="buy"?c/s:c*s,d=c+i,h=t==="sell"?e.positions.find(M=>M.symbol===n):void 0;return{paid:c,fee:i,received:l,book:{...e,cash:t==="buy"?Math.max(0,e.cash-d):e.cash+l,positions:an(e.positions,t==="buy"?{side:t,symbol:n,amount:l,cash:d}:{side:t,symbol:n,amount:d,cash:l}),trail:gn(e.trail,{kind:"trade",at:a,paid:{symbol:r,amount:c},got:{symbol:t==="buy"?n:J,amount:l},...h&&{cost:h.cost*Math.min(1,d/h.amount)}})}}}function Wu(e,t,n,o,s,a=1){const r=Qi(a),i=Xi(Vi(e,t),n,r),c=i+r;return{...e,cash:t===J?Math.max(0,e.cash-c):e.cash,positions:t===J?e.positions:an(e.positions,{side:"sell",symbol:t,amount:c,cash:0}),trail:gn(e.trail,{kind:"out",at:s,paid:{symbol:t,amount:i},open:o})}}const Fu=5,Ru=12*36e5,Hu=864e5,Zi=5*864e5;function _u(e){const{bookTag:t,clock:n,coin:o,hasAccount:s,laterButtons:a,moment:r,money:i,o:c,practising:l,random:d,screen:h,some:M,store:k,toDeposit:L,tokenOf:q,toMenu:_,unread:X,words:V}=e,te=(x,O)=>O?x.practice?.trail??[]:s(x)?cn(x):[],B=(x,O)=>c.crowd?.marks&&id(c.crowd.marks,O||!x.account?[]:Go(x.account)),v=(x,O)=>({marks:B(x,O),practice:O,guests:O?x.practice?.guests:void 0,have:Au(x)}),u=(x,O,D,z=te(x,O))=>vd(z,n(),{...v(x,O),plan:D}),f=(x,O)=>$d(te(x,O),n(),v(x,O),i(x,O).cash),$=x=>c.lookUp&&!l(x)&&s(x)?wt(cn(x))?.hash:void 0;function p(x){const O=V(x),D=O.eye,z=l(x),y=X(x,z,"eye");if(y)return y;const F=te(x,z),Q=u(x,z,void 0,F),oe=F.filter(ut),g=new Set([oe.findLast(ee=>ee.kind==="in"),...(Q?.way??[]).flatMap(ee=>[ee.later,ee.earlier])]),W=oe.filter((ee,ce)=>ce>=oe.length-Fu||g.has(ee)).reverse(),U=z?0:Number(x.waitingTold??0),H=ee=>ee?M(x,ee):"?",ae=ee=>{const ce=Q?.clues.get(ee),be=!z&&Zr(ee),xe=ee.kind==="in"?D.in(H(ee.got),be):ee.kind==="out"?D.out(H(ee.paid),be):D.trade({paid:H(ee.paid),got:H(ee.got)},ee.withFee===!0),$e=[...be?[D.onlyIf[ee.kind]]:[],...ce?[D.clue(ce)]:[]];return D.line(r(x,ee.at),xe+($e.length?` <i>(${$e.join(", ")})</i>`:""))},ie=[...U>=.01?[D.line(D.now,D.atAddress(U))]:[],...W.map(ae),...oe.length>W.length?[D.left(oe.length-W.length)]:[]],se=t(x,z)+D.title;if(!ie.length)return{text:`${se}

${D.nothing}`,buttons:[[L(x)],_(x)]};const me=h({place:"eye"}),pe=Q?.about==="now"?f(x,z):[],Oe=!z&&Q&&Q.level!=="hard"&&Q.way.some(ee=>ee.earlier.kind==="in")?D.from:"",[Ae,...je]=pe.length?[...D.upTo(si(pe)),D.sofar(pe,Q),Oe]:Q?[D.done[Q.about==="payment"?"payment":"trade"][Fs(Q)],D.why(Q),Oe,Q.more?D.more(Q.more):""]:[],T=Ae&&`<b>${Ae}</b>
${je.filter(Boolean).join(" ")}
${D.estimate}

`,R=z&&pe.length?j(x):void 0,K=[...$(x)?[{text:O.b.search,data:S.search}]:[],...me?[{text:O.b.eyeOnPhone,webApp:me}]:[]];return{text:`${se}

${T||""}<b>${z?D.couldFind:D.canFind}</b>${ie.join("")}${D.hidden}${z?D.practice:""}${Q&&Q.level!=="hard"?`
${D.better}`:""}`,buttons:[...z?R?[[{text:O.b.joins(R),data:S.othersJoin(),style:"primary"}]]:[]:x.waitForCrowd?[[{text:O.b.stopWaiting,data:S.stopWaiting}]]:Y(x)?[[{text:O.b.waitCrowd,data:S.wait(),style:"primary"}]]:[],...K.length?[K]:[],_(x)]}}function j(x){const O=f(x,!0);return vn(O,Tt[1])??vn(O)}async function A(x){const O=$(x);if(!O)return;const D=await yi(12e3,c.lookUp(O,Go(x.account)));return D===void 0?void 0:{hash:O,found:D}}async function E(x){const O=V(x),D=await A(x);return{text:D?O.search.result(D.found):O.search.silent,buttons:[[D?{text:O.b.publicRecord,url:Hr(D.hash)}:{text:O.b.again,data:S.search}],[{text:O.b.back,data:S.eye}]]}}function w(x,{side:O,symbol:D,sellAmount:z,expected:y,practice:F=!1}){const[Q,oe]=O==="buy"?[J,D]:[D,J],[g,W]=[Number(z),Number(y)],{cash:U,positions:H}=i(x,F),ie=(O==="buy"?U:H.find(K=>K.symbol===D)?.amount??g)-Ks*(O==="buy"?1:g/W),[se,me]=[{symbol:Q,amount:ie>0?Math.min(g,ie):g},{symbol:oe,amount:W}],pe=u(x,F,{kind:"trade",paid:se,got:me});if(!pe.way.length&&!pe.twin)return;const Oe=V(x).eye,[Ae,je]=Oe.short(pe),{less:T,wait:R=!1}=wd(pe,O==="buy"?f(x,F):[]);return{text:`

👁️ ${F?`${Oe.unreal(pe)} `:""}<b>${Ae}</b>${je&&` ${je}`}`,less:T,wait:R&&!F&&!x.waitForCrowd,join:R&&F&&Uu(pe)!==void 0}}function P(x,O,D,z){const y=u(x,O);if(y?.about!=="trade"||y.level==="hard"||!y.way.length||y.asked.paid?.amount!==D||y.asked.got?.amount!==z)return"";const F=V(x).eye,[Q]=F.short(y);return`
${O?`${F.unreal(y)} <b>${Q}</b>`:`<b>${F.but(Q)}</b>`}`}function C(x,O=vn(f(x,!1))??xt[0],D){const{b:z,waitCrowdSet:y}=V(x),F=I(x,O),Q=(F.others??F.atLeast??0)>=Tn||void 0;k.update(x.id,g=>Object.assign(g,{waitForCrowd:!0,waitSum:O,waitLonger:Q,putOff:D}));const oe=N(x,F,Q?Te:Tn);return{text:y(O,oe,!!D,x.tappedAt!==void 0&&(oe===void 0||oe*864e5>Zi)),buttons:[[{text:z.stopWaiting,data:S.stopWaiting}],_(x)]}}const b=x=>x.waitForCrowd?{sum:x.waitSum??xt[0],order:x.putOff}:void 0;function m(x){const{b:O,notWaiting:D}=V(x);return k.update(x.id,z=>z.waitForCrowd=z.waitLonger=z.waitSum=z.putOff=void 0),{text:D,buttons:[[{text:O.eye,data:S.eye},..._(x)]]}}const I=(x,O=x.waitSum??xt[0])=>u(x,!1,{kind:"trade",paid:{symbol:J,amount:O}}),N=(x,O,D)=>gd(O,B(x,!1),cn(x),D),Y=x=>s(x)&&vn(f(x,!1))!==void 0,G=new Map;k.whenLeaving(x=>G.delete(x));function ne(x){const O=I(x),D=c.crowd?.marks&&O.others;if(D===void 0){const Q=n()-(O.since??0)*6e4,oe=Math.min(c.crowd?.countedAt??n(),c.crowd?.untoldSince?.(Q)??1/0);return n()-oe<Hu||G.get(x.id)===oe?void 0:{reply:{text:V(x).noCount(r(x,oe)),buttons:[[{text:V(x).b.stopWaiting,data:S.stopWaiting}],_(x)],quiet:!0},told:()=>void G.set(x.id,oe)}}if(O.level==="easy"||D<(x.waitLonger?Te:Tn)){x.waitForCrowd!==!0&&k.update(x.id,Q=>Q.waitForCrowd=!0);return}if(x.waitForCrowd===!0&&k.update(x.id,Q=>Q.waitForCrowd=n()+Math.floor(d()*Ru)),Number(x.waitForCrowd)>n())return;const z=V(x),y=O.level==="hard"?"well":O.waited==="hard"?"better":"hint",F=x.putOff&&q(x.putOff.symbol)?x.putOff:void 0;return{reply:{text:z.goodMoment(O.asked.paid.amount,D,y,N(x,O,Te),F&&z.order(Z(Se(o(x,F.symbol))),F)),buttons:[F?a(x,F.symbol,F,!1).map(Q=>({...Q,text:z.b.putOff})):[{text:z.b.buy,data:S.buy()},{text:z.b.eye,data:S.eye}],...y==="better"?[[{text:z.b.waitMore,data:S.waitOn}]]:[]],quiet:!0},told:Q=>Q.waitForCrowd=void 0}}return{eye:p,sumToJoin:j,ahead:w,allTheSame:P,search:A,searched:E,waitForCrowd:C,waitsFor:b,stopWaiting:m,betterMoment:ne}}class Mo{constructor(t,n=Date.now){this.ms=t,this.now=n}kept=new Map;of(t){const n=this.kept.get(t);return n&&this.now()-n.at<=this.ms?n.what:void 0}note(t,n){this.kept.delete(t),this.kept.set(t,{at:this.now(),what:n});for(const[o,{at:s}]of this.kept){if(this.now()-s<=this.ms)break;this.kept.delete(o)}}drop(t){this.kept.delete(t)}}class qa{constructor(t,n,o=Date.now){this.burst=t,this.perMs=n,this.now=o}left=new Map;take(t){const n=this.now();for(const[r,{at:i}]of this.left){if(n-i<this.perMs)break;this.left.delete(r)}const o=this.left.get(t)??{n:this.burst,at:n},s=Math.min(this.burst,o.n+Math.max(0,n-o.at)/this.perMs*this.burst),a=s>=1;return this.left.delete(t),this.left.set(t,{n:a?s-1:s,at:n}),a}}const Yu=10*6e4,qu=5;function zu(e,{pickCoin:t}){const{bookTag:n,chain:o,clock:s,coin:a,hasAccount:r,isApart:i,lang:c,listOf:l,appUrl:d,mode:h,money:M,o:k,practising:L,pricesOf:q,ready:_,screen:X,store:V,toDeposit:te,tokenOf:B,toMenu:v,toSend:u,unread:f,words:$}=e;function p(T,R){V.update(T,K=>K.lang=R)}const j=T=>({text:$(T).b.otherLang,data:S.language(c(T)==="ko"?"en":"ko")});function A(T,R){const{b:K,start:ee}=$(T),ce=h==="live"?X({place:"create"}):void 0;return{text:R??ee(h==="practice",pn(o,"meme").length,pn(o,"stock").length),...R===void 0&&d&&{picture:`${d}/hello-${c(T)}.jpg`},buttons:[[{text:K.tryIt,data:S.practice("on"),style:"primary"}],...ce?[[{text:K.openReal,webApp:ce}]]:[],[j(T)]]}}function E(T,R){return p(T.id,R??(c(T)==="ko"?"en":"ko")),_(T)?m(T,$(T).languageSet):A(T)}function w(T){const R=V.update(T.id,xe=>{xe.practising=!0,xe.practisingSince=s(),xe.practice??={...Du(s()),spent:[]}}),{b:K,practiceOn:ee}=$(T),ce=t(R,{purpose:"buy"}),be=h==="live"&&r(T)?[{text:K.practiceOff,data:S.practice("off")}]:[];return{...ce,text:ee(R.practice.cash),buttons:[...ce.buttons.slice(0,-1),[{text:K.menu,data:S.menu},...be]]}}function P(T){const R=V.update(T.id,K=>K.practising=!1);return r(R)||i(R)?m(R,$(T).practiceOff):A(R)}function C(T){if(!L(T))return w(T);const R=V.update(T.id,K=>Object.assign(K.practice,Gi(K.practice,s())));return m(R,$(T).practiceToppedUp(R.practice.cash))}const b=(T,R)=>void V.update(T.id,K=>K.practice&&=ju(K.practice,R,s()));function m(T,R=""){const{b:K,menu:ee}=$(T),ce=L(T),be=X(),xe=h==="live"?X({place:"create"}):void 0,$e=r(T)||i(T)?{text:K.practiceOff,data:S.practice("off")}:xe?{text:K.openReal,webApp:xe}:void 0;return{text:`${n(T,ce)}${R?`${R}

`:""}${ee}`,buttons:[[{text:K.buy,data:S.buy()},{text:K.sell,data:S.sell()}],[{text:K.balance,data:S.balance},{text:K.eye,data:S.eye}],[{text:K.alerts,data:S.alerts},{text:K.plans,data:S.plans}],ce?[{text:K.add,data:S.deposit},{text:K.out,data:S.withdraw}]:[te(T),u(T)],[...be?[{text:K.wallet,webApp:be}]:[],{text:K.more,data:S.more}],...ce&&$e?[[$e]]:[]]}}function I(T){const{b:R,more:K,tellOthers:ee}=$(T),ce=L(T);return{text:K(ce),buttons:[[{text:R.settings,data:S.rules},{text:R.help,data:S.help}],[j(T),...ce?[]:[{text:R.practiceOn,data:S.practice("on")}]],[{text:R.tell,url:sd(ee)}],[{text:R.myData,data:S.forget()}],v(T)]}}function N(T){const R=$(T),K=T.askClaude===!0,ee=k.understand?[[{text:K?R.b.claudeOff:R.b.claudeOn,data:K?S.claude("off"):S.claude("on")}]]:[];return{text:R.help(k.understand?R.helpClaude(K):""),buttons:[[{text:R.b.questions,data:S.questions()}],...ee,v(T)]}}function Y(T){const{asks:R,b:K,questions:ee}=$(T);return{text:ee,buttons:[...at(ki.map(ce=>({text:R[ce],data:S.questions(ce)}))),[{text:K.back,data:S.help}]]}}function G(T,R){const{answers:K,b:ee,realOnPage:ce}=$(T),be=L(T),xe=X({place:"records",practice:be}),$e=_(T)?R==="private"?[{text:ee.eye,data:S.eye}]:R==="wait"?[...r(T)&&!T.waitForCrowd?[{text:ee.waitCrowd,data:S.wait()}]:[],{text:ee.eye,data:S.eye}]:R==="connect"&&!be?[te(T)]:R==="words"?y(T).flat():R==="stocks"?[{text:ee.stocks,data:S.pick("buy",{shelf:"stock"})}]:R==="advice"?[{text:ee.tradeList,data:S.tokens},{text:ee.newAlert,data:S.pick("alert")}]:R==="history"&&xe?[{text:ee.history,webApp:xe}]:[]:[{text:ee.tryIt,data:S.practice("on")}];return{text:R==="real"&&k.onPage?ce(k.onPage.bot):K[R],buttons:[...at($e),[{text:ee.moreQuestions,data:S.questions()},...v(T)]]}}async function ne(T){const R=$(T),{b:K}=R,ee=Object.entries(k.crowd?.marks?.at(-1)?.there??{}).filter(([$e,Ee])=>Ee>0&&B($e)&&a(T,$e).shelf!=="cash"),ce=await q(ee.map(([$e])=>$e)),xe=ee.flatMap(([$e,Ee])=>ce[$e]===void 0?[]:[{symbol:$e,amount:Ee,value:Ee*ce[$e]}]).sort(($e,Ee)=>Ee.value-$e.value).slice(0,qu).map(({symbol:$e,amount:Ee,value:mt})=>R.holding(a(T,$e),Ee,mt,void 0));return{text:R.answers.others+(xe.length?R.inThere(xe,ee.length-xe.length):""),buttons:[[_(T)?{text:K.eye,data:S.eye}:{text:K.tryIt,data:S.practice("on")}],[{text:K.moreQuestions,data:S.questions()},...v(T)]]}}function x(T,R){const K=$(T),ee=Hs({text:K.b.claudeNow,data:S.claude("now")},{text:K.b.claudeNo,data:S.claude("off")});return{...R,...ee,text:R.text+K.claudeAsk,buttons:[...ee.buttons,...R.buttons??[]]}}const O=(T,R)=>({text:R==="off"?$(T).claudeOff:$(T).claudeOn(R==="now"),buttons:[v(T)]});function D(T,R,K=[]){const{secret:ee}=$(T),ce=K.length>0;return{text:ee(R,!0,ce),wipe:ee(R,!1,ce),wipeAlso:K,buttons:[...y(T,"primary"),v(T)]}}const z=T=>({text:$(T).maybeWords,buttons:[...y(T),v(T)]});function y(T,R){const K=X();return K?[[{text:$(T).b.wallet,webApp:K,...R&&{style:R}}]]:[]}const F=T=>({text:$(T).askToTap,buttons:[...y(T,"primary"),v(T)]}),Q=T=>({text:$(T).wasMe,buttons:[v(T)]}),oe=T=>({text:$(T).notMe,buttons:y(T,"primary")});function g(T,R,K,ee){const ce=$(T),be=[{text:ce.b.tradeList,data:S.tokens}],xe=[[{text:ce.b.help,data:S.help},{text:ce.b.questions,data:S.questions()}],v(T)];switch(R){case"no-token":return{text:ce.noToken(K,l(T)),buttons:at([...be,...ee])};case"not-tradable":return{text:ce.notTradable(K??"",l(T)),buttons:at([...be,...ee])};case"cash-token":return{text:ce.cashToken,buttons:[be]};case"no-amount":return{text:ce.noAmount,buttons:[v(T)]};case"one-at-a-time":return{text:ce.oneAtATime,buttons:[v(T)]};case"one-step":return{text:ce.oneStep,buttons:[[{text:ce.b.alerts,data:S.alerts},...v(T)]]};case"only-usdt":return{text:ce.onlyUsdt,buttons:[v(T)]};case"time":return{text:ce.onlyTimes,buttons:[[{text:ce.b.newPlan,data:S.pick("plan")}]]};case"alone":return{text:ce.alone,buttons:[[{text:ce.b.newAlert,data:S.pick("alert")},{text:ce.b.newPlan,data:S.pick("plan")}]]};case"word":return{text:ce.noWord(K??"",l(T)),buttons:[...at([...be,...ee]),...xe]};case"address":{const $e=X();return{text:ce.noAddress(K??"",!!$e,l(T)),buttons:[...at([...be,...ee]),...$e?[[{text:ce.b.out,data:S.withdraw}]]:[],v(T)]}}case"link":return{text:ce.noLink,buttons:[be,v(T)]};case"unclear":return{text:ce.unclear,buttons:xe}}}async function W(T){const R=$(T),K=L(T);if(!K){await yi(6e3,k.refresh?.(T.id));const ve=f(T,K,"bal");if(ve)return ve}const ee=M(T,K),ce=await q(ee.positions.map(ve=>ve.symbol)),be=ee.positions.map(ve=>({p:ve,px:ce[ve.symbol]})).map(({p:ve,px:Ve})=>({p:ve,value:Ve===void 0?void 0:ve.amount*Ve})).sort((ve,Ve)=>(Ve.value??0)-(ve.value??0)),xe=be.reduce((ve,Ve)=>ve+(Ve.value??0),ee.cash),$e=({p:ve,value:Ve})=>$t(ve.symbol)?R.nameless(a(T,ve.symbol)):R.holding(a(T,ve.symbol),ve.amount,Ve,Ve!==void 0&&ve.cost>0?(Ve/ve.cost-1)*100:void 0),Ee=[R.cashLine(ee.cash),...be.map($e)],mt=K?0:Math.round((s()-T.syncedAt)/6e4),yo=K?void 0:T.going?.findLast(ve=>ve.state==="done"&&ve.paid&&ve.got&&s()-ve.since<Yu)?.got,jc=yo&&(yo.symbol===J?R.soonSold:R.soonBought(a(T,yo.symbol)));return{text:n(T,K)+R.balance(xe,Ee,be.some(ve=>ve.value===void 0),mt>2?mt:void 0,jc),buttons:[[{text:R.b.buy,data:S.buy()},{text:R.b.sell,data:S.sell()}],[{text:R.b.eye,data:S.eye},...v(T)]]}}function U(T){const R=$(T);return L(T)?{text:n(T,!0)+R.depositPractice,buttons:[[{text:R.b.topUp,data:S.practice("top"),style:"primary"}],v(T)]}:{text:R.deposit(!i(T)),buttons:[[{...te(T),text:R.b.openDeposit,style:"primary"}],v(T)]}}function H(T){const R=$(T),K=L(T),ee=X({place:"withdraw",practice:K});return{text:n(T,K)+(K?R.withdrawPractice:R.withdraw),buttons:[...ee?[[{text:R.b.openSend,webApp:ee,style:"primary"}]]:[],v(T)]}}function ae(T,R=""){const K=$(T),ee=T.rules,ce=!T.openly,be=(xe,$e)=>xe===null?K.offWord:`${$e}${xe}%`;return{text:R+K.settings({trade:K.limit(ee.maxPerTrade),day:K.limit(ee.maxPerDay),fall:be(ee.stopLossPct,"−"),rise:be(ee.takeProfitPct,"+"),covered:ce}),buttons:[[{text:K.b.perTrade,data:S.rule("maxPerTrade")},{text:K.b.perDay,data:S.rule("maxPerDay")}],[{text:K.b.fall,data:S.rule("stopLossPct")},{text:K.b.rise,data:S.rule("takeProfitPct")}],[ce?{text:K.b.uncover,data:S.cover(!1)}:{text:K.b.cover,data:S.cover(!0)}],v(T)]}}function ie(T,R){V.update(T.id,K=>K.openly=R?void 0:!0)}function se(T,R){const K=$(T);if(!Object.hasOwn(Gn,R))return{text:K.oldButton,buttons:[v(T)]};const ee=Gn[R],ce=R==="maxPerTrade"||R==="maxPerDay",be=Ee=>ce?String(Ee):`${R==="stopLossPct"?"−":"+"}${Ee}%`,xe=T.rules[R],$e=(Ee,mt)=>({text:Ee===xe?`✓ ${mt}`:mt,data:S.setRule(R,Ee)});return{text:`${K.ruleAsk[R]}

${K.ruleOwn}`,buttons:[ee.map(Ee=>$e(Ee,be(Ee))),[$e(null,ce?K.b.noLimit:K.b.off)],[{text:K.b.back,data:S.rules}]],rule:R}}function me(T,R,K){return mi(R,K)?(V.update(T.id,ee=>{ee.rules[R]=K;for(const ce of[...ee.positions,...ee.practice?.positions??[]])R==="stopLossPct"&&(ce.alerted=!1),R==="takeProfitPct"&&(ce.cheered=!1)}),!0):!1}function pe(T,R=!1){const{b:K,forgetAsk:ee,typedYes:ce}=$(T);return{text:`${R?`${ce(K.forget)}

`:""}${ee}`,buttons:[[{text:K.forget,data:S.forget(!0),style:"danger"}],[{text:K.keep,data:S.menu}]]}}function Oe(T){const{forgotten:R}=$(T);return{text:R(V.remove(T.id)),buttons:y(T)}}function Ae(T){return r(T)?(V.update(T.id,R=>{R.hadAccount=!0,R.apart=!0,R.plans=R.plans?.filter(K=>K.practice)}),[{text:$(T).notWatching(V.dropAccount(T.id)),buttons:y(T)}]):[]}return{others:ne,stayApart:T=>void(r(T)||V.update(T.id,R=>R.apart=!0)),setLang:p,welcome:A,changeLang:E,startPractice:w,leavePractice:P,addPretendMoney:C,letOthersJoin:b,menu:m,more:I,help:N,questions:Y,answer:G,offerClaude:x,claudeSet:O,secretSeen:D,maybeWords:z,askToTap:F,wasMe:Q,notMe:oe,unknown:g,balance:W,deposit:U,withdraw:H,settings:ae,setCover:ie,ruleChoices:se,setRule:me,askForget:pe,forget:Oe,stopWatching:Ae}}function cs(e){try{return e()}catch(t){if(t instanceof is)return;throw t}}function Ku(e){const{clock:t,countBuy:n,practising:o,priceOf:s,store:a,tokenOf:r}=e;async function i(l,d,h,M){const k=r(h)&&await s(h),L=a.user(l);if(!L.practice||!o(L))return{error:"not-practising"};if(!r(h))return{error:"not-traded"};if(k===void 0)return{error:"no-price"};const{practice:q}=L,_=cs(()=>Ji(q,d,h,M,k,t()));return _?(a.count("practiceTrades"),a.update(l,X=>{X.practice=_.book,d==="buy"&&n(X.practice,M)}),{received:_.received}):{error:"not-enough"}}async function c(l,d,h,M){const k=d===J?1:await s(d),L=a.user(l);if(!L.practice||!o(L))return{error:"not-practising"};if(k===void 0)return{error:"no-price"};const{practice:q}=L,_=cs(()=>Wu(q,d,h,M,t(),k));return _?(a.update(l,X=>X.practice=_),{ok:!0}):{error:"not-enough"}}return{practiceTrade:i,practiceSend:c}}function ec(e,{side:t,symbol:n,sellAmount:o,practice:s=!1}){if(t==="buy")return{side:t,amount:Number(o)};const a=(s?e.practice:e)?.positions.find(r=>r.symbol===n)?.amount??0;return{side:t,share:to(Math.min(1,a>0?Number(o)/a:1))}}function ln(e,t){const{side:n,symbol:o,sellAmount:s,practice:a=!1}=t;return n==="buy"?S.buyFor(o,s,a):S.sellShare(o,ec(e,t).share??100,a)}function Gu(e,{ahead:t},{done:n}){const{bookTag:o,chain:s,clock:a,coin:r,countBuy:i,hasAccount:c,isApart:l,leadsNowhere:d,appUrl:h,money:M,mostFor:k,noPrice:L,priceOf:q,roomFor:_,screen:X,spentToday:V,store:te,toDeposit:B,tokenOf:v,toMenu:u,tradeButton:f,unread:$,words:p}=e;function j(g,W,U){const H=p(g),ae=V(g,M(g,U)),ie=Ao(g.rules,W,ae);return ie&&(ie.rule==="maxPerTrade"?H.overTrade(ie.limit,W):H.overDay(ie.limit,ae,ae+W))}function A(g,W,U,H){const ae=p(g),ie=j(g,U,H),{cash:se}=M(g,H);if(!ie&&U<=se)return;const me=!ie||_(g,H)===se,pe=me?ae.tooLittle(se,U):ie,Oe=k(g,H),Ae=me?H?{text:ae.b.topUp,data:S.practice("top")}:B(g):{text:ae.b.changeLimit,data:S.rules};return{text:o(g,H)+ae.noOrder+pe,why:pe,buttons:[...Oe>=1?[[{text:ae.buyFor(Oe),data:S.buyFor(W,Oe,H)}]]:[],[Ae,...u(g)]]}}const E=(g,W,U)=>({reply:{text:o(g,U.practice===!0)+W,buttons:[[{text:p(g).b.again,data:ln(g,U)}],u(g)]}}),w=(g,W,U,H)=>H&&U<=Ks?{reply:{text:o(g,H)+p(g).crumb(r(g,W)),buttons:[u(g)]}}:void 0,P=(g,W,U)=>W>=1?g:Math.min(oo(g*W,!0),xs(g,!0,U)||1/0);async function C(g,W,U,H,ae=!1){if(!(U>0))return{reply:{text:p(g).noAmount,buttons:[u(g)]}};const ie={side:"buy",symbol:W.symbol,sellAmount:String(U),practice:H};if(!H&&!s.enabled)return E(g,p(g).paused,ie);const se=!H&&l(g)?Ao(g.rules,U,0):void 0;if(se)return{reply:{text:p(g).noOrder+p(g)[se.rule==="maxPerTrade"?"overTrade":"overDayAtOnce"](se.limit,U),buttons:[[{text:p(g).b.changeLimit,data:S.rules},...u(g)]]}};const me=$(g,H,ln(g,ie),f(p(g).b.approveOnPhone,W.symbol,{side:"buy",amount:U},H));if(me)return{reply:me};const pe=A(g,W.symbol,U,H);if(pe)return{reply:{...pe,...ae&&await b(g,W,U,H,pe),asks:{purpose:"buy",token:W}}};const Oe=w(g,J,M(g,H).cash,H);if(Oe)return Oe;const Ae=await q(W.symbol);if(Ae===void 0)return E(g,L(g,W.symbol),ie);const je=G(g.id,"buy",W.symbol,U,U/Ae,H),T=ae&&U<Tt[0]&&Ae>2?p(g).orMany(r(g,W.symbol),U,U*Ae):"";return{order:je,reply:m(g,je,"",T)}}async function b(g,W,U,H,{text:ae,buttons:ie=[]}){const se=Math.round(U*(await q(W.symbol)??0)*100)/100;if(se<1||A(g,W.symbol,se,H))return{};const me=r(g,W.symbol);return{text:ae+p(g).orMany(me,U,se),buttons:[[{text:gi(me,U,se),data:S.buyFor(W.symbol,se,H)}],...ie]}}function m(g,W,U="",H=""){const ae=p(g),ie=r(g,W.symbol),[se,me]=[Number(W.sellAmount),Number(W.expected)],pe=M(g,W.practice===!0).positions.find(Ae=>Ae.symbol===W.symbol)?.amount??se,Oe=W.side==="buy"?ae.buyCard(ie,se,me,se/me,!!h):ae.sellCard(ie,se,se/pe,me,Ki(me,W.cost),!!h);return O(g,W,U+Oe+H)}function I(g,W,U){const H=D(g,W);return"text"in H?H:t(g,H)?.join?(U(Number(H.side==="buy"?H.sellAmount:H.expected)),m(g,H,p(g).othersJoined)):m(g,H)}function N(g){const W=p(g),U=te.pending(g.id).findLast(H=>a()<=H.expiresAt);return U?m(g,U,`${W.typedYes(h?W.b.approveOnPhone:W.b.approve)}

`):{text:W.typedYesTo,buttons:[u(g)]}}async function Y(g,W,U,H){const ae=p(g),ie=r(g,W.symbol),se=to(U),me=$(g,H,S.sellShare(W.symbol,se,H),f(ae.b.approveOnPhone,W.symbol,{side:"sell",share:se},H));if(me)return{reply:me};const pe=M(g,H).positions.find(be=>be.symbol===W.symbol);if(!pe||pe.amount<=0)return{reply:{text:o(g,H)+ae.notHeld(ie),buttons:[[{text:ae.b.balance,data:S.balance},{text:ae.b.menu,data:S.menu}]]}};const Oe=be=>({side:"sell",symbol:W.symbol,sellAmount:String(be),practice:H});if(!H&&!s.enabled)return E(g,ae.paused,Oe(pe.amount*U));const Ae=await q(W.symbol),je=Ae===void 0?void 0:pe.amount*Ae,T=P(pe.amount,U,je),R=T/pe.amount;if(Ae===void 0||je===void 0)return E(g,L(g,W.symbol),Oe(T));const K=w(g,W.symbol,je,H);if(K)return K;const ee=T*Ae,ce=G(g.id,"sell",W.symbol,T,ee,H,pe.cost*R);return{order:ce,reply:m(g,ce)}}function G(g,W,U,H,ae,ie,se){const me=a(),pe={id:Bd(),userId:g,side:W,symbol:U,sellAmount:Wn(H),expected:Wn(ae),...se&&{cost:se},status:"pending",createdAt:me,expiresAt:me+fi,...ie?{practice:ie}:{}};return te.putOrder(pe),pe}async function ne(g,W,U){const H=D(g,W);if("text"in H)return{reply:H};const ae=v(H.symbol),ie=H.practice===!0;if(!ae||H.side==="buy"&&!(U<Number(H.sellAmount)))return{reply:d(g,H.symbol)};const se=await(H.side==="buy"?C(g,ae,U,ie):Y(g,ae,un,ie));if(!se.order)return se;const me=D(g,W);return te.updateOrder("text"in me?se.order.id:me.id,pe=>pe.status="cancelled"),"text"in me?{reply:me}:se}function x(g,{symbol:W,sellAmount:U,expected:H,practice:ae=!1}){const ie=M(g,ae).positions.find(pe=>pe.symbol===W)?.amount??0,se=Number(U),me=P(ie,un,ie*Number(H)/se);return me<se&&$r(me,ie)}function O(g,W,U){const{b:H}=p(g),ae=X({order:W.id}),ie=t(g,W);return{text:o(g,W.practice===!0)+U+(ie?.text??""),card:W.id,buttons:[[ae?{text:H.approveOnPhone,webApp:ae,style:"success"}:{text:H.approve,data:S.approve(W.id),style:"success"}],...typeof ie?.less=="number"?[[{text:H.smaller(ie.less),data:S.less(W.id,ie.less)}]]:[],...ie?.less===!0&&W.side==="sell"&&x(g,W)?[[{text:H.keepSome,data:S.less(W.id)}]]:[],...ie?.join?[[{text:H.joins(),data:S.othersJoin(W.id)}]]:ie?.wait?[[{text:H.waitCrowd,data:S.wait(W.id)}]]:[],[{text:H.cancel,data:S.cancel(W.id)}]]}}function D(g,W){const U=p(g),H=W?te.order(W):void 0;return!H||H.userId!==g.id?{text:U.orderGone,buttons:[u(g)]}:H.status!=="pending"?{text:ho(H.status)?U.tooLate:U.orderClosed,buttons:[u(g)]}:a()>H.expiresAt?(te.updateOrder(H.id,ae=>ae.status="expired"),{text:U.orderExpired,buttons:[[{text:U.b.again,data:ln(g,H),style:"primary"}],u(g)]}):H}function z(g,W){const U=te.order(W);if(!U||U.userId!==g)return;const H=te.user(g);if(!(U.practice?!H.practice:!c(H))){if(U.status==="pending"&&U.side==="buy"){const ae=A(H,U.symbol,Number(U.sellAmount),U.practice===!0);if(ae)return te.updateOrder(U.id,ie=>ie.status="cancelled"),{refused:ae}}return{order:U,left:Math.max(0,U.expiresAt-a())}}}async function y(g,W){const U=te.user(g),H=p(U),ae=D(U,W);if("text"in ae)return{ok:!1,reply:ae};const ie=await q(ae.symbol),se=D(U,W);if("text"in se)return{ok:!1,reply:se};if(!se.practice||!U.practice)return{ok:!1,reply:{text:H.approveOnPhone}};if(ie===void 0)return{ok:!1,reply:O(U,se,L(U,se.symbol))};const{practice:me}=U,pe=Number(se.sellAmount),Ae=se.side==="buy"&&Ao(U.rules,pe,V(U,me))?void 0:cs(()=>Ji(me,se.side,se.symbol,pe,ie,a()));if(!Ae)return te.updateOrder(se.id,T=>T.status="cancelled"),{ok:!1,reply:{text:o(U,!0)+H.orderChanged,buttons:[u(U)]}};const je=!wt(me.trail??[]);return te.updateOrder(se.id,T=>T.status="filled"),te.count("practiceTrades"),te.update(U.id,T=>{T.practice=Ae.book,se.side==="buy"&&i(T.practice,pe)}),{ok:!0,received:Ae.received,reply:n(U,se.side,se.symbol,Ae.paid,Ae.received,{fee:Ae.fee,first:je,cost:se.cost})}}function F(g,W){const U=D(g,W);return"text"in U?U:(te.updateOrder(U.id,H=>H.status="cancelled"),{text:o(g,U.practice===!0)+p(g).cancelled,buttons:[u(g)]})}function Q(g,W){const U=p(g),H=te.pending(g.id).filter(ae=>a()<=ae.expiresAt&&(!W||ae.symbol===W));return H.length?[...H.flatMap(ie=>{const{text:se}=F(g,ie.id);return ie.messageId===void 0?[]:[{text:se,replaces:ie.id}]}),{text:te.awaits(g.id)?U.cancelledRest:U.cancelled,buttons:[u(g)]}]:[{text:te.awaits(g.id)?U.tooLate:U.nothingOpen,buttons:[[{text:U.b.alerts,data:S.alerts},{text:U.b.plans,data:S.plans}],u(g)]}]}async function oe(g,{buy:W,amount:U,sell:H,share:ae=100,practice:ie=!1}){const se=v(W??H);return se&&W&&U?C(g,se,U,ie):se&&H&&ae>=100*po&&ae<=100?Y(g,se,ae/100,ie):{reply:d(g,W??H)}}return{overLimit:j,makeBuy:C,cardOf:m,othersJoin:I,typedYes:N,makeSell:Y,orderLess:ne,openOrder:z,approvePractice:y,cancel:F,cancelOpen:Q,offerTrade:oe}}const Vu=2*6e4;function Qu(e,{overLimit:t},{done:n},o){const{clock:s,coin:a,hasAccount:r,screen:i,sealer:c,store:l,toDeposit:d,toMenu:h,words:M}=e;function k(u,{viewKeys:f,...$},{swap:p=!1,backedUp:j=!1}={}){const{account:A,hadAccount:E}=l.meet(u),w={...$,sealedViewKeys:c.seal(JSON.stringify(f)),createdAt:s()};if(A?.payAddress===w.payAddress){const I=[...new Set([...w.older??[],...Go(A)])].filter(N=>N!==w.depositAddress).slice(0,Md);return l.update(u,N=>{A.depositAddress!==w.depositAddress&&(N.waitingTold=void 0),N.account={...w,older:I.length?I:void 0,createdAt:A.createdAt}}),{known:!0}}if(A&&!p)return{other:A.payAddress};A&&l.dropAccount(u);const P=l.update(u,I=>{I.account=w,I.apart=void 0,I.practising=!1}),C=M(P),b=j?void 0:i({place:"backup"}),m=!A&&!E&&!j;return{say:[{text:A?C.accountChanged:m?C.accountOpen:C.accountHere,...m&&{quiet:!0},buttons:[...b?[[{text:C.b.words,webApp:b,style:"primary"}]]:[],[d(P),...h(P)]]}]}}const L=(u,f)=>({text:M(l.user(u)).code(f)});function q(u,f){const $=l.user(u);return r($)&&Pr($.account.payAddress)===f}const _=({id:u},{ago:f,...$})=>({...$,order:u,at:s()-f}),X=({side:u,symbol:f},{paid:$,got:p})=>u==="buy"?$?.symbol===J&&p?.symbol===f:$?.symbol===f&&p?.symbol===J;function V(u,f,$){const p=l.order(f);if(!p||p.userId!==u||p.practice||!X(p,$))return"order-closed";const j=l.user(u),A=j.going?.find(P=>P.order===f);if(A?.state==="handed"&&A.id===$.id)return;const E=P=>l.updateOrder(f,C=>C.status=P);if(p.status==="pending"&&s()-Math.min($.ago,Vu)>p.expiresAt&&E("expired"),p.status!=="pending")return p.status==="expired"?"order-old":A&&A.state!=="failed"&&A.state!=="lost"?"order-taken":"order-closed";const w=p.side==="buy"?t(j,Number(p.sellAmount),!1):void 0;return w?(E("cancelled"),{refused:{text:M(j).noOrder+w,why:w,buttons:[[{text:M(j).b.changeLimit,data:S.rules},...e.toMenu(j)]]}}):o.hear(j,{..._(p,$),state:"handed"})?void 0:"order-taken"}function te(u,f,$){const p=l.user(u);p.going?.find(j=>j.id===$)?.order===f&&o.drop(p,$)&&l.updateOrder(f,j=>j.status="pending")}function B(u,f,{reason:$="",arrived:p=!0,...j}){const A=l.order(f),E=l.user(u);if(!A||!E.going?.some(G=>G.id===j.id&&G.order===f))return[];const w=M(E),P=a(E,A.symbol),C=!wt(cn(E)),b=_(A,j),m=o.hear(E,b);if(!m)return[];const I=m==="handed",N=I?{replaces:f}:{},Y=[{text:w.b.balance,data:ze(S.balance)},{text:w.b.menu,data:ze(S.menu)}];switch(j.state){case"unknown":return[{text:w.unknownOutcome(P,A.side,p),buttons:[Y],...N}];case"failed":return[{text:w.failed(P,A.side,$),buttons:[[{text:w.b.again,data:ln(E,A),style:"primary"}],Y],...N}];case"done":return[{...n(E,A.side,A.symbol,b.paid.amount,b.got.amount,{first:C,hash:j.hash,cost:A.cost&&A.cost*(b.leaves??b.paid.amount)/Number(A.sellAmount)}),...N}];default:return I?[{text:w.sent(P,A.side),...N}]:[]}}function v(u,{ago:f,...$}){const p=l.user(u);r(p)&&($.paid||$.got)&&o.hear(p,{...$,at:s()-f})}return{codeFor:L,isWatched:q,onAccount:k,takeOrder:V,giveBack:te,onOrder:B,onStep:v}}const za=10;function Xu(e,{cardOf:t,makeBuy:n}){const{bookTag:o,clock:s,coin:a,hasBook:r,isApart:i,knownZone:c,lang:l,leadsNowhere:d,moment:h,random:M,screen:k,store:L,tokenOf:q,toMenu:_,words:X,zone:V}=e,te=(b,m)=>({nextAt:Ui(m,V(b),s()),late:Math.floor(M()*au)});function B(b){const m=X(b),I=b.plans??[];return{text:m.plans(I.map(N=>`${m.planLine(a(b,N.symbol),N.amount,m.when(N))}${N.practice?" 🧪":""}`)),buttons:[...I.map(N=>[{text:`✕ ${m.planShort(a(b,N.symbol),N.amount,N)}`,data:S.dropPlan(N.id)}]),[{text:m.b.newPlan,data:S.pick("plan")}],_(b)]}}function v(b,m,I,N,Y){return I?N?p(b,m,Number(I),N,Y):$(b,m,I,Y):u(b,m,N,Y)}function u(b,m,I,N){const Y=X(b),G=Tt.filter(ne=>ne<=(b.rules.maxPerTrade??1/0));return{text:o(b,N)+Y.pickPlanAmount(a(b,m.symbol)),buttons:[G.map(ne=>({text:`${ne} ${J}`,data:S.planFor(m.symbol,N,{spend:String(ne),time:I})})),[{text:Y.b.back,data:S.pick("plan")}]],asks:{purpose:"plan",token:m,...I&&{time:I}}}}function f(b,m){const I=new Date(`${iu(V(b),s())}T00:00:00Z`);return{every:m,hour:9,minute:0,...m==="week"?{weekday:I.getUTCDay()}:m==="month"?{monthday:Math.min(28,I.getUTCDate())}:{}}}function $(b,m,I,N){const Y=X(b),G=ne=>{const x=f(b,ne),O=Y.when(x);return[{text:Fe(O),data:S.planFor(m.symbol,N,{spend:I,time:x})}]};return{text:o(b,N)+Y.pickPlanEvery(a(b,m.symbol),Number(I)),buttons:[G("day"),G("week"),G("month"),[{text:Y.b.back,data:S.planFor(m.symbol,N)}]],asks:{purpose:"plan",token:m,spend:I}}}function p(b,m,I,N,Y){const G=X(b);if(!(I>0))return{text:G.noAmount,buttons:[_(b)]};const{every:ne,hour:x,minute:O,weekday:D,monthday:z}=N,y=(b.plans??[]).find(oe=>oe.symbol===m.symbol&&oe.amount===I&&oe.every===ne&&oe.hour===x&&oe.minute===O&&oe.weekday===D&&oe.monthday===z&&oe.practice===!0===Y);if(y)return j(b,y);if((b.plans??[]).length>=za)return{text:G.tooManyPlans(za),buttons:[[{text:G.b.plans,data:S.plans}]]};const{maxPerTrade:F}=b.rules;if(F!==null&&I>F){const oe=oo(F,!1,!0);return{text:o(b,Y)+G.noPlan+G.overTrade(F,I),buttons:[...oe>=1?[[{text:G.planFor(oe),data:S.planFor(m.symbol,Y,{spend:String(oe),time:N})}]]:[],[{text:G.b.changeLimit,data:S.rules},..._(b)]]}}const Q={id:Rs(),symbol:m.symbol,amount:I,every:ne,hour:x,minute:O,weekday:D,monthday:z,...te(b,N),...Y?{practice:Y}:{}};return L.update(b.id,oe=>oe.plans=[...oe.plans??[],Q]),j(b,Q)}function j(b,m){const I=X(b),N=c(b);return{text:o(b,m.practice===!0)+I.planSet(I.planLine(a(b,m.symbol),m.amount,I.when(m)),h(b,m.nextAt),N&&Dd(m.nextAt,N,l(b)),N||!k()?"":I.countInUtc),buttons:[[{text:I.b.plans,data:S.plans},{text:I.b.menu,data:S.menu}]]}}function A(b,m){const I=X(b);return{text:o(b,m.practice===!0)+I.planMissed(I.planLine(a(b,m.symbol),m.amount,I.when(m)),h(b,m.nextAt)),buttons:[[{text:I.b.plans,data:S.plans}]],quiet:!0}}function E(b,m,I){const N=X(b),Y=m.practice===!0,G={text:N.b.stopPlan,data:S.stopPlan(m.id)};if(!q(m.symbol))return{text:o(b,Y)+N.planUntraded(N.planLine(a(b,m.symbol),m.amount,N.when(m))),buttons:[[G]]};const ne=k({offer:!Y&&i(b)?{buy:m.symbol,amount:m.amount}:{plan:m.id},practice:Y});return{text:o(b,Y)+N.planDue(a(b,m.symbol),m.amount,N.when(m),I),buttons:[[ne?{text:N.b.approveOnPhone,webApp:ne,style:"success"}:{text:N.b.buyNow,data:S.planNow(m.id),style:"success"}],[{text:N.b.skip,data:S.skipPlan(m.id)},G]]}}async function w(b,m){const I=X(b),N=b.plans?.find(x=>x.id===m),Y=q(N?.symbol);if(!N||!Y||!r(b,N.practice===!0))return{reply:d(b,N?.symbol)};const G=N.order===void 0?void 0:L.order(N.order);if(G&&G.createdAt>=(N.askedAt??0)){if(G.status==="pending"&&s()<=G.expiresAt)return{order:G,reply:t(b,G)};if(ho(G.status))return{reply:{text:I.planGoing,buttons:[_(b)]}};const x={text:I.b.onceMore,data:S.buyFor(N.symbol,N.amount,N.practice===!0)};if(G.status==="filled")return{reply:{text:o(b,N.practice===!0)+I.planDone(h(b,G.createdAt)),buttons:[[x],_(b)]}}}const ne=await n(b,Y,N.amount,N.practice===!0);return ne.order&&L.update(b.id,x=>x.plans?.forEach(O=>O.id===N.id&&(O.order=ne.order.id))),ne}const P=new Map;function C(b,m=""){const I=`${b.id}:${m}`,N=P.get(I)??w(b,m).finally(()=>P.delete(I));return P.set(I,N),N}return{plans:B,planNext:v,planDue:E,planMissed:A,nextTime:te,offerPlan:C}}const Ju=6*36e5,Zu=30*6e4;function ep(e,{priceReached:t,plan:{planDue:n,planMissed:o,nextTime:s},askToTap:a,betterMoment:r,wantedNews:i}){const{bookTag:c,books:l,clock:d,coin:h,hasAccount:M,isApart:k,laterButtons:L,moment:q,money:_,o:X,practising:V,pricesOf:te,ready:B,store:v,tokenOf:u,toMenu:f,unpricedSince:$,words:p}=e,j=(O,D,z,y)=>({userId:O.id,about:D,reply:z,told:()=>void v.update(O.id,y)}),A=O=>(O.plans??[]).filter(D=>Da(D)<=d());async function E(){const O=v.users().filter(y=>!y.blocked&&(B(y)||y.alerts?.length||y.wanted?.length)),D=[...new Set(w(O,y=>[...l(y).flatMap(F=>_(y,F).positions),...y.alerts??[],...A(y)].map(F=>F.symbol)))],z=await te(D);return N(D),w(O.filter(y=>v.user(y.id)===y),y=>P(y,z))}function w(O,D){return O.flatMap(z=>{try{return D(z)}catch(y){return X.onTrouble?.("The alerts and schedules of one person could not be checked",y),[]}})}function P(O,D){const z=[],y=d(),F=(g,W,U)=>z.push(j(O,g,W,U)),Q=(g,W,U,H)=>ae=>{const ie=(g?ae.practice:ae)?.positions.find(se=>se.symbol===W);ie&&(ie[U==="stop"?"alerted":"cheered"]=H)};for(const g of l(O)){const{positions:W}=_(O,g);for(const{symbol:U,line:H}of Pd(O.rules,W,ae=>D[ae]))v.update(O.id,Q(g,U,H,!1));for(const U of Td(O.rules,W,H=>D[H]))F(`line ${g?"practice":"real"} ${U.symbol}`,x(O,U,g),Q(g,U.symbol,U.line,!0))}for(const{alert:g,price:W}of lu(O.alerts??[],U=>D[U]))g.hitAt===void 0&&v.update(O.id,U=>U.alerts?.forEach(H=>H.id===g.id&&(H.hitAt=y))),F(`alert ${g.id}`,{...t(O,g,W),happened:g.hitAt??y},U=>U.alerts=U.alerts?.filter(H=>H.id!==g.id));for(const g of A(O)){const W=`plan ${g.id}`,U=H=>ae=>{const ie=ae.plans?.find(se=>se.id===g.id);ie&&Object.assign(ie,s(ae,ie),H&&{askedAt:y})};(g.practice?V(O):M(O)||k(O))?y-Da(g)>Ju?F(W,o(O,g),U(!1)):F(W,n(O,g,D[g.symbol]),U(!0)):v.update(O.id,U(!1))}for(const{about:g,reply:W,told:U}of i(O))F(g,W,U);(k(O)||M(O)&&(O.cash>0||O.positions.length||O.waitingTold))&&!O.tapAsked&&y-(O.tappedAt??y)>Zi&&F("tap",a(O),g=>g.tapAsked=!0);const oe=m(Y(O),Zu);return I(oe,b.get(O.id))&&F("blind",G(O,oe),()=>void b.set(O.id,oe)),z}let C=[];const b=new Map;v.whenLeaving(O=>b.delete(O));const m=(O,D)=>O.flatMap(z=>{const y=$(z,D);return y===void 0?[]:[{symbol:z,since:y}]}),I=(O,D=[])=>O.some(z=>!D.some(y=>y.symbol===z.symbol&&y.since===z.since));function N(O){if(X.prices.troubledSince!==void 0)return;const D=m(O,zi);I(D,C)&&X.onTrouble?.(`No price for ${D.map(z=>z.symbol).join(", ")} for ten minutes`,"Alerts and stop lines for that wait."),C=D}function Y(O){const D=O.rules.stopLossPct!==null||O.rules.takeProfitPct!==null,z=l(O).flatMap(y=>_(O,y).positions.filter(F=>F.cost>0));return[...new Set([...O.alerts??[],...D?z:[]].map(y=>y.symbol))]}function G(O,D){const z=p(O),y=Math.max(...D.map(F=>F.since));return{text:z.blind(D.map(F=>h(O,F.symbol)),q(O,y)),buttons:[[{text:z.b.alerts,data:S.alerts}],f(O)]}}function ne(){const O=v.users().filter(D=>!D.blocked&&D.waitForCrowd&&M(D));return w(O,D=>{const z=r(D);return z?[j(D,"crowd",z.reply,z.told)]:[]})}function x(O,D,z){const y=p(O),F=h(O,D.symbol),Q=D.line==="stop"?O.rules.stopLossPct:O.rules.takeProfitPct,oe=c(O,z)+(D.line==="stop"?y.stop:y.profit)(F,D.changePct,D.cost,D.value,Q);return u(D.symbol)?{text:oe,buttons:[L(O,D.symbol,{side:"sell"},z),[{text:y.b.keep,data:S.keep(D.symbol)}]]}:{text:oe+y.untraded,buttons:[f(O)]}}return{tick:E,moments:ne}}const Oo=10,tp=5;function np(e){const{chain:t,coin:n,mode:o,o:s,store:a,tokenOf:r,toMenu:i,tradeButtons:c,words:l}=e,d=()=>o==="live"&&(s.hearsOfCoins?.()??!0),h=()=>Hn(t).filter(B=>B.symbol!==J).map(B=>B.symbol),M=B=>r(Yn(t,B)?.symbol),k=(B,v)=>v?On(v)?Rt(v):v:l(B).anyNew,L=(B,v)=>!!B.wanted?.some(u=>u.word.toLowerCase()===v.toLowerCase());function q(B,v){const{b:u}=l(B),f=v===void 0?"":_n(v);return!d()||f===void 0||L(B,f)?[]:[{text:f?u.want(k(B,f)):u.wantAny,data:S.want(f)}]}function _(B,{reason:v,word:u,contract:f}){return(v==="no-token"||v==="not-tradable"||v==="address"&&f||v==="word"&&/^\$?[a-z][a-z\d]{1,9}$/i.test(u??""))&&(f??u)?q(B,f??u):[]}const X=B=>(B.wanted??[]).map(v=>({id:v.id,name:k(B,v.word)}));function V(B,v=""){const u=l(B),f=[{text:u.b.tradeList,data:S.tokens}];if(Yn(t,v)?.symbol===J)return{text:u.cashToken,buttons:[i(B)]};const $=v&&M(v);if($)return{text:u.wantHere(n(B,$.symbol)),buttons:[...c(B,$.symbol),i(B)]};if(!d())return{text:u.wantDeaf(o==="practice"),buttons:[f,i(B)]};const p=v&&_n(v);if(p===void 0)return{text:u.wantByTicker(v),buttons:[q(B),i(B)].filter(E=>E.length)};const j=B.wanted??[];if(!L(B,p)){if(j.length>=Oo)return{text:u.tooManyWanted(Oo),why:u.tooManyWantedThere(Oo),buttons:[[{text:u.b.alerts,data:S.alerts}]]};const E=[...new Set([...h(),...Hn(Ms(Ps,t.chain)).map(P=>P.symbol)])],w={id:Rs(),word:p,...!p&&{known:E}};a.update(B.id,P=>P.wanted=[...P.wanted??[],w])}const A=p!==""&&!On(p);return{text:u.wantSet(k(B,p),A),buttons:[...A?[q(B)]:[],[{text:u.b.alerts,data:S.alerts},{text:u.b.menu,data:S.menu}]].filter(E=>E.length)}}function te(B){const v=l(B),u=C=>b=>{b.wanted=b.wanted?.filter(m=>!m.word||!C.includes(M(m.word)?.symbol??"")).map(m=>m.known?{...m,known:[...new Set([...m.known,...C])]}:m)},f=[...new Set((B.wanted??[]).flatMap(C=>C.word&&M(C.word)?.symbol||[]))],$=f.map(C=>{const b=B.wanted.filter(I=>I.word&&M(I.word)?.symbol===C),m=v.wantCame(n(B,C),b.some(I=>On(I.word))?void 0:r(C).address);return{about:`want ${b[0].id}`,reply:{text:m,buttons:[...c(B,C),i(B)]},told:u([C])}}),p=B.wanted?.find(C=>!C.word),j=p?h().filter(C=>!p.known?.includes(C)&&!f.includes(C)):[];if(!p||!j.length)return $;const[A,E]=j,w=E?[[{text:v.b.tradeList,data:S.tokens}]]:c(B,A),P=v.newCoins(j.slice(0,tp).map(C=>n(B,C)),j.length);return[...$,{about:`want ${p.id}`,reply:{text:P,buttons:[...w,i(B)]},told:u(j)}]}return{hears:d,offer:q,offerFor:_,list:X,want:V,waitsFor:L,news:te}}const Io=10*6e4,Ka=864e5,op=36e5,sp=10,Ga=e=>e.toLowerCase().replace(/[^\p{L}\p{N}%]+/gu," ").trim();function ap(e){const{words:t,known:n}=Ut(e);return e.length<=300&&!/\S{31}/.test(e)&&n<t*.8}class rp{desk;choose;menus;orders;pretend;look;alerts;wanted;plans;rounds;phone;chain;asked;pieces;unread;helper;constructor(t){this.desk=Cu(t),this.helper={one:new qa(15,Ka,this.desk.clock),all:new qa(500,Ka,this.desk.clock)},this.asked=new Mo(Io,this.desk.clock),this.pieces=new Mo(Io,this.desk.clock),this.unread=new Mo(Io,this.desk.clock),t.store.whenLeaving(s=>[this.asked,this.pieces,this.unread].forEach(a=>a.drop(s))),this.choose=Iu(this.desk),this.menus=zu(this.desk,this.choose),this.look=_u(this.desk);const n=Lu(this.desk,this.look);this.orders=Gu(this.desk,this.look,n),this.pretend=Ku(this.desk),this.wanted=np(this.desk),this.alerts=uu(this.desk,this.wanted,this.look),this.plans=Xu(this.desk,this.orders),this.rounds=ep(this.desk,{priceReached:this.alerts.priceReached,plan:this.plans,askToTap:this.menus.askToTap,betterMoment:this.look.betterMoment,wantedNews:this.wanted.news});const o=Su(this.desk);this.phone=Qu(this.desk,this.orders,n,o),this.chain=Pu(this.desk,n,o)}hasAccount=t=>this.desk.hasAccount(t);practising=t=>this.desk.practising(t);practisingFor=t=>this.desk.clock()-(t.practisingSince??0);see(t,n,o=""){const s=this.desk.store.meet(t);(!s.lang||s.blocked)&&this.desk.store.update(t,a=>{a.lang??=td(n),a.blocked=void 0}),this.setZone(t,o)}tapped(t){const{tappedAt:n=0,tapAsked:o}=this.desk.store.user(t),s=this.desk.clock();(s-n>op||o)&&this.desk.store.update(t,a=>Object.assign(a,{tappedAt:s,tapAsked:void 0}))}setZone(t,n){const o=this.desk.store.user(t);n.length>60||o.tz===n||!ru(n)||this.desk.store.update(t,s=>{s.tz=n;const a=this.desk.clock();for(const r of s.plans??[])r.nextAt>a&&(r.nextAt=Ui(r,n,a))})}setLang(t,n){this.menus.setLang(t,n)}async onStart(t,n=""){const o=this.desk.store.meet(t);return this.asking(o,[n==="practice"&&!this.desk.practising(o)?this.menus.startPractice(o):this.home(o)])}async onText(t,n,o=0){const s=this.desk.store.meet(t),a=Hd(n);if(a)return this.asking(s,[this.menus.secretSeen(s,a)]);const r=this.read(n,this.open(s).question),i=this.inPieces(s.id,n,r,o);if(i)return this.asking(s,[this.menus.secretSeen(s,"words",i)]);const c=await this.typedButton(s,n,r);return c?this.asking(s,[c]):this.asking(s,await this.askHelper(s,n,r)??await this.answer(s,n,r))}read=(t,n)=>Qh(this.desk.chain,t,n,o=>this.desk.o.prices.coinAt?.(o));inPieces(t,n,o,s){const{words:a,known:r}=Ut(n);if(r<a&&this.pieces.drop(t),r<a||a===0)return;const i=o.kind==="unknown",c=this.pieces.of(t)??{words:0,messages:[]},l=c.words+(i?a:0),d=i&&l>=sp;return this.pieces.note(t,{words:l,messages:d?[]:[...c.messages,s]}),d?c.messages:void 0}home=t=>this.desk.ready(t)?this.menus.menu(t):this.menus.welcome(t);asking(t,n){const{asks:o,yes:s,no:a,rule:r,buttons:i=[]}=n.at(-1)??{};return this.asked.note(t.id,{question:o,yes:s,no:a,rule:r,buttons:i.flat(),practice:this.desk.practising(t)}),n}open(t){const n=this.asked.of(t.id);return n?.practice===this.desk.practising(t)?n:{buttons:[]}}async typedButton(t,n,o){const{buttons:s,rule:a}=this.open(t),r=a&&Sd(a,n);if(a&&r!==void 0)return mi(a,r)?this.press(t,S.setRule(a,r)):this.menus.ruleChoices(t,a);const i=Ga(n),[c,l]=i?s.filter(d=>Ga(d.text)===i):[];if(!(!c||l||c.data&&Fa(c.data)?.kind==="cancel"))return c.style==="success"?this.orders.typedYes(t):c.style==="danger"?this.menus.askForget(t,!0):c.data?this.press(t,c.data):as(o)?{text:this.desk.words(t).pressIt,buttons:[[c]]}:void 0}async askHelper(t,n,o){const{understand:s}=this.desk.o;if(!as(o)||!s||t.askClaude===!1||!this.desk.ready(t)||!ap(n))return;if(!t.askClaude)return this.unread.note(t.id,n),(await this.answer(t,n,o)).slice(0,1).map(i=>this.menus.offerClaude(t,i));if(!this.helper.one.take(t.id)||!this.helper.all.take("all"))return;const a=await s(n).catch(()=>null);if(a?.kind==="buy"||a?.kind==="sell")return[this.choose.confirm(t,a,[],!0)];const r=this.desk.words(t);return(await this.answer(t,n,a??o)).map(i=>({...i,text:i.text+(a?r.readByClaude:r.claudeToo)}))}async setClaude(t,n){const o=n==="now"?this.unread.of(t.id):void 0;if(this.unread.drop(t.id),this.desk.store.update(t.id,r=>r.askClaude=n!=="off"),!o)return this.menus.claudeSet(t,n);const s=this.read(o),[a]=await this.askHelper(t,o,s)??await this.answer(t,o,s);return a??this.home(t)}async answer(t,n,o){const s=this.desk.words(t);switch(o.kind){case"menu":return[this.home(t)];case"thanks":return[{text:s.thanks}];case"help":return[this.menus.help(t)];case"questions":return[this.menus.questions(t)];case"about":{const{question:a,yes:r,no:i,rule:c}=this.open(t);return[{...await this.answerTo(t,o.topic),asks:a,yes:r,no:i,rule:c}]}case"yes":{const{question:a,yes:r,buttons:i}=this.open(t);return i.some(c=>c.style==="danger")?[this.menus.askForget(t,!0)]:[r?await this.press(t,r):a?await this.next(t,a):this.orders.typedYes(t)]}case"no":{const{question:a,no:r=a&&S.drop}=this.open(t);return r?[await this.press(t,r)]:this.orders.cancelOpen(t)}case"tokens":return[this.choose.list(t,this.wanted.offer(t))];case"practice":return[this.menus.startPractice(t)];case"forget":return[this.menus.askForget(t)];case"language":return[this.menus.changeLang(t,/한국|한글|korean/i.test(n)?"ko":/english|영어/i.test(n)?"en":void 0)];case"unknown":{const{words:a,known:r}=Ut(n);if(o.reason==="unclear"&&a>=3&&r===a)return[this.menus.maybeWords(t)];break}case"alert":return[await this.alerts.setAlert(t,o)];case"alerts":return[this.alerts.alerts(t)];case"want":return[this.wanted.want(t,o.word)]}if(!this.desk.ready(t))return[this.menus.welcome(t,s.noAccount)];switch(o.kind){case"buy":case"sell":case"plan":return[await this.next(t,{...o,purpose:o.kind})];case"pick":return[await this.next(t,o)];case"unsure":return[this.choose.confirm(t,o.guess,o.odd)];case"coin":return[await this.choose.about(t,o.token)];case"when":{const a=await this.alerts.whenThere(t,o);return["guess"in a?this.choose.confirm(t,a.guess,o.odd??[]):a]}case"cancel":return this.orders.cancelOpen(t,o.token?.symbol);case"leave":return[this.desk.practising(t)&&this.desk.mode==="live"?this.menus.leavePractice(t):this.menus.menu(t)];case"balance":return[await this.menus.balance(t)];case"eye":return[this.look.eye(t)];case"deposit":return[this.menus.deposit(t)];case"withdraw":return[this.menus.withdraw(t)];case"rules":return[this.menus.settings(t)];case"plans":return[this.plans.plans(t)];case"unknown":return[this.menus.unknown(t,o.reason,o.word,this.wanted.offerFor(t,o))]}}answerTo=async(t,n)=>n==="others"?this.menus.others(t):this.menus.answer(t,n);async next(t,n,o=this.desk.practising(t)){const{purpose:s,token:a,spend:r,fraction:i}=n;switch(s){case"buy":return a?r?(await this.orders.makeBuy(t,a,Number(r),o,n.bare)).reply:this.choose.pickAmount(t,a,n.many):this.choose.pickCoin(t,{...n,purpose:s});case"sell":{const[c,l]=this.desk.money(t,o).positions,d=a??(i&&c&&!l?this.desk.tokenOf(c.symbol):void 0);return d?i?(await this.orders.makeSell(t,d,i,o)).reply:this.choose.pickShare(t,d,n):this.choose.pickHolding(t,i)}case"alert":return a&&n.pct?this.alerts.pickWay(t,a,n.pct):a?this.alerts.pickAlertLine(t,a):this.choose.pickCoin(t,{...n,purpose:s});case"plan":return a?this.plans.planNext(t,a,r,n.time,o):this.choose.pickCoin(t,{...n,purpose:s})}}async onButton(t,n){const o=this.desk.store.meet(t),s=await this.press(o,n);return this.asking(o,[{...s,...!Wi(n)&&{edit:!0}}])}async press(t,n){const o=Fa(n),s=o&&"symbol"in o?this.desk.tokenOf(o.symbol):void 0,a=o&&await this.forAnyone(t,o,s);return a||(this.desk.ready(t)?(o&&await this.forMember(t,o,s))??this.desk.leadsNowhere(t,o&&"symbol"in o?o.symbol:void 0):this.menus.welcome(t,this.desk.words(t).noAccount))}async forAnyone(t,n,o){switch(n.kind){case"menu":return this.desk.ready(t)?this.menus.menu(t):this.menus.welcome(t);case"language":return this.menus.changeLang(t,n.lang);case"practice":return n.what==="off"?this.menus.leavePractice(t):n.what==="top"?this.menus.addPretendMoney(t):this.menus.startPractice(t);case"help":return this.menus.help(t);case"questions":return n.topic?this.answerTo(t,n.topic):this.menus.questions(t);case"tokens":return this.choose.list(t,this.wanted.offer(t));case"forget":return n.sure?this.menus.forget(t):this.menus.askForget(t);case"claude":return this.desk.o.understand&&this.setClaude(t,n.wish);case"wasMe":return this.menus.wasMe(t);case"notMe":return this.menus.notMe(t);case"alerts":return this.alerts.alerts(t);case"alertFor":return o&&this.next(t,{purpose:"alert",token:o});case"alertBy":return o&&this.alerts.setAlert(t,{token:o,pct:Math.abs(n.pct),when:n.pct>0?"above":"below"});case"alertAt":return o&&this.alerts.setAlert(t,{token:o,price:n.price},{sure:!0,then:n.then});case"dropAlert":return this.alerts.drop(t,n.id),this.alerts.alerts(t);case"want":return this.wanted.want(t,n.word);case"pick":return n.purpose==="alert"?this.choose.pickCoin(t,n):void 0;default:return}}async forMember(t,n,o){const s=this.desk.words(t),{hasAccount:a,hasBook:r,toMenu:i}=this.desk;switch(n.kind){case"more":return this.menus.more(t);case"balance":return this.menus.balance(t);case"eye":return this.look.eye(t);case"search":return this.look.searched(t);case"deposit":return this.menus.deposit(t);case"withdraw":return this.menus.withdraw(t);case"wait":return a(t)?this.waitForCrowd(t.id,n.order):void 0;case"waitOn":return a(t)?this.look.waitForCrowd(t,t.waitSum,t.putOff):void 0;case"stopWaiting":return this.look.stopWaiting(t);case"othersJoin":{if(!t.practice)return;if(n.order)return this.orders.othersJoin(t,n.order,l=>this.menus.letOthersJoin(t,l));const c=this.look.sumToJoin(t);return c&&this.menus.letOthersJoin(t,c),this.look.eye(t)}case"pick":return this.choose.pickCoin(t,n);case"buy":case"sell":return n.symbol&&!o?void 0:this.next(t,{purpose:n.kind,token:o});case"buyFor":return o&&r(t,n.practice)?this.next(t,{purpose:"buy",token:o,spend:n.spend},n.practice):void 0;case"sellShare":return o&&r(t,n.practice)&&n.share>=100*po&&n.share<=100?this.next(t,{purpose:"sell",token:o,fraction:n.share/100},n.practice):void 0;case"drop":return{text:s.cancelled,buttons:[i(t)]};case"keep":return o&&{text:s.kept(this.desk.coin(t,o.symbol)),buttons:[i(t)]};case"plans":return this.plans.plans(t);case"planFor":return o&&r(t,n.practice)?this.next(t,{purpose:"plan",token:o,spend:n.spend,time:n.time},n.practice):void 0;case"planNow":return(await this.plans.offerPlan(t,n.id)).reply;case"skipPlan":return{text:s.planSkipped,buttons:[i(t)]};case"dropPlan":return this.alerts.drop(t,n.id),this.plans.plans(t);case"stopPlan":return this.alerts.drop(t,n.id),{text:s.planStopped,buttons:[i(t)]};case"rules":return this.menus.settings(t);case"rule":return this.menus.ruleChoices(t,n.rule);case"setRule":return this.menus.setRule(t,n.rule,n.to)?this.menus.settings(t,s.ruleSet):void 0;case"cover":return this.menus.setCover(t,n.on),this.menus.settings(t,s.ruleSet);case"approve":return(await this.orders.approvePractice(t.id,n.order)).reply;case"cancel":return this.orders.cancel(t,n.order);case"less":return(await this.orders.orderLess(t,n.order,n.sum===void 0?void 0:Number(n.sum))).reply;default:return}}practice(t,n){const o=this.desk.store.user(t);n==="off"?this.menus.leavePractice(o):n==="top"?this.menus.addPretendMoney(o):n==="on"?this.menus.startPractice(o):this.menus.letOthersJoin(o,n.join)}async offer(t,n){const o=this.desk.store.user(t);return this.desk.hasBook(o,n.practice===!0)?n.plan?this.plans.offerPlan(o,n.plan):n.less?this.orders.orderLess(o,n.less,n.amount):this.orders.offerTrade(o,n):{reply:{text:this.desk.words(o).noAccount}}}waitForCrowd(t,n,o){const s=this.desk.store.user(t),a=n?this.desk.store.order(n):void 0,r=a&&!a.practice&&this.orders.cancel(s,a.id)&&a.status==="cancelled"?{...ec(s,a),symbol:a.symbol}:void 0;return this.look.waitForCrowd(s,r?Number(a.side==="buy"?a.sellAmount:a.expected):o,r)}stopWatching=t=>this.menus.stopWatching(this.desk.store.user(t));stayApart=t=>this.menus.stayApart(this.desk.store.user(t));dropPlanned=(t,n)=>this.alerts.drop(this.desk.store.user(t),n);waitsFor=t=>this.look.waitsFor(t);stopWaiting=t=>void this.look.stopWaiting(this.desk.store.user(t));hearsOfCoins=()=>this.wanted.hears();want(t,n){const o=this.desk.store.user(t),s=this.wanted.want(o,n);return this.wanted.waitsFor(o,_n(n)??"")?void 0:s}setRule=(t,n,o)=>this.menus.setRule(this.desk.store.user(t),n,o);setCover=(t,n)=>this.menus.setCover(this.desk.store.user(t),n);openOrder=(t,n)=>this.orders.openOrder(t,n);approvePractice=(t,n)=>this.orders.approvePractice(t,n);overLimit(t,n,o){const s=this.desk.store.user(t);return o?s.practice&&this.orders.overLimit(s,n,!0):this.orders.overLimit(s,n,!1)}practiceTrade=(t,n,o,s)=>this.pretend.practiceTrade(t,n,o,s);practiceSend=(t,n,o,s)=>this.pretend.practiceSend(t,n,o,s);onAccount=(t,n,o)=>this.phone.onAccount(t,n,o);codeFor=(t,n)=>this.phone.codeFor(t,n);isWatched=(t,n)=>this.phone.isWatched(t,n);takeOrder=(t,n,o)=>this.phone.takeOrder(t,n,o);giveBack=(t,n,o)=>this.phone.giveBack(t,n,o);onOrder=(t,n,o)=>this.phone.onOrder(t,n,o);onStep=(t,n)=>this.phone.onStep(t,n);search=t=>this.look.search(this.desk.store.user(t));coins=()=>Tl(this.desk.chain);prices=()=>this.desk.pricesOf(this.desk.chain.tokens.map(t=>t.symbol));marks=()=>this.desk.o.crowd?.marks??[];onBalances=(t,n,o)=>this.chain.onBalances(t,n,o);onDepositWaiting=(t,n)=>this.chain.onDepositWaiting(t,n);lacks=(t,n)=>this.chain.lacks(t,n);tick=()=>this.rounds.tick();moments=()=>this.rounds.moments();totals(){const t=this.desk.store.users();return{accounts:t.filter(this.desk.hasAccount).length,trades:this.desk.store.counted("trades"),practising:t.filter(n=>n.practice).length,practiceTrades:this.desk.store.counted("practiceTrades")}}}const ip="https://api.dexscreener.com",Sn=5*6e4,cp=e=>typeof e=="string"&&/^0x[\da-f]{40,64}$/i.test(e)?`https://dexscreener.com/bsc/${e.toLowerCase()}`:void 0,Va=e=>Number.isFinite(e)?e:void 0,lp=["pancakeswap","uniswap"];function dp(e,t){const n=Number(e?.priceUsd);if(!(String(e?.baseToken?.address).toLowerCase()!==t.toLowerCase()||!(n>0&&n<1/0)))return{price:n,day:Va(e?.priceChange?.h24),hour:Va(e?.priceChange?.h1),chart:cp(e?.pairAddress),liquidity:Number(e?.liquidity?.usd)||0,small:typeof e?.dexId=="string"&&!lp.includes(e.dexId)?e.dexId||"without a name":void 0}}const hp=(e,t)=>t.liquidity-e.liquidity,up=1.5,Xt=(e,t,n=up)=>e>t*n||t>e*n,pp=25,[mp,fp]=[5e3,1.1],bp=10,yp=6e4,wp=6*36e5;class gp{constructor(t,n=(a,r)=>fetch(a,r),o=2e4,s=Date.now){this.chain=t,this.fetchFn=n,this.maxAgeMs=o,this.now=s}cache=new Map;doubted=new Map;readAt=-1/0;troubledSince;gaps=new Map;pools=new Map;closer=new Map;reading;async prices(t){return Object.fromEntries(Object.entries(await this.market(t)).map(([n,o])=>[n,o.price]))}noneSince(t){return this.gaps.get(t)}coinAt(t){const n=t.toLowerCase();return[...this.pools].find(([,o])=>o.has(n))?.[0]}chartOf(t){return this.cache.get(t)?.chart}age(t){return Math.abs(this.now()-t)}async market(t){t.length&&this.age(this.readAt)>this.maxAgeMs&&await(this.reading??=this.readAll().finally(()=>this.reading=void 0));const n={};for(const o of t){const s=this.cache.get(o);s&&this.age(s.at)<=Sn&&(n[o]={price:s.price,day:s.day,hour:s.hour,chart:s.chart})}return n}async readAll(){const t=Array.from({length:Math.ceil(this.chain.tokens.length/30)},(s,a)=>this.chain.tokens.slice(a*30,a*30+30)),n=await Promise.all(t.map(s=>this.read(s).catch(()=>{}))),o=this.now();n.every(s=>s!==void 0)&&n.some(Boolean)?(this.readAt=o,this.troubledSince=void 0):this.troubledSince??=o;for(const{symbol:s}of this.chain.tokens){const a=this.cache.get(s)?.at;a!==void 0&&this.age(a)<=Sn?this.gaps.delete(s):this.gaps.has(s)||this.gaps.set(s,a??o)}}ask(t,n){return co(n,async o=>{const s=await this.fetchFn(`${ip}/${t}`,{signal:o}),a=s.ok?await s.json():void 0;return Array.isArray(a)?a:void 0})}said(t,{address:n,symbol:o}){const s=t.filter(r=>String(r?.baseToken?.address).toLowerCase()===n.toLowerCase()),a=s.flatMap(r=>typeof r?.pairAddress=="string"?[r.pairAddress.toLowerCase()]:[]);return a.length&&this.pools.set(o,new Set(a)),s.flatMap(r=>dp(r,n)??[]).sort(hp)}async read(t){const n=await this.ask(`tokens/v1/bsc/${t.map(a=>a.address).join(",")}`,8e3);if(!n)return;const o=t.flatMap(a=>{const[r]=this.said(n,a);return r?[{token:a,m:r}]:[]}),s=o.filter(({token:a,m:r})=>{const i=this.cache.get(a.symbol);return i&&this.age(i.at)<wp&&Xt(r.price,i.price)});if(!(s.length>3&&s.length>o.length/2))return await Promise.all(o.map(async({token:a,m:r})=>{const{symbol:i}=a,c=this.isOdd(i,r),l=c?await this.lookCloser(a):void 0,d=l?l.m:c&&r.small?void 0:r;l?.sure&&this.doubted.delete(i),d&&(l?.sure||this.believes(i,d.price))&&this.cache.set(i,{price:d.price,day:d.day,hour:d.hour,chart:d.chart,at:l?.at??this.now()})})),o.length}isOdd(t,n){const o=this.cache.get(t);return t!==J&&(!!n.small||Math.abs(n.day??0)>pp||o!==void 0&&this.age(o.at)<=Sn&&Xt(n.price,o.price))}async lookCloser(t){const n=this.closer.get(t.symbol);if(n&&this.age(n.at)<yp)return n;const o=await this.ask(`token-pairs/v1/bsc/${t.address}`,3e3).catch(()=>{}),s=this.said(o??[],t).filter(L=>L.liquidity>=mp);if(!s.length)return;const a=L=>L.reduce((q,_)=>q+_.liquidity,0),r=s.filter(L=>!L.small),i=a(r)*bp>=s[0].liquidity?r:s,c=a(i);let l=0;const d=[...i].sort((L,q)=>L.price-q.price).find(L=>(l+=L.liquidity)*2>=c),h=s.some(L=>L!==d&&!Xt(L.price,d.price,fp)&&(!L.small||L.small!==d.small)),M=!h&&!d.small&&d.liquidity*2>=c,k={at:this.now(),sure:h,...(h||M)&&{m:d}};return M||this.closer.set(t.symbol,k),k}believes(t,n){const o=this.cache.get(t),s=this.doubted.get(t);return o!==void 0&&this.age(o.at)<=Sn&&Xt(n,o.price)&&(s===void 0||Xt(n,s))?(this.doubted.set(t,n),!1):(this.doubted.delete(t),!0)}}const $p={USDT:1,USDC:1,USD1:1,USDe:1,WBNB:880,ETH:3900,XAN:.031,XAUM:4180,LINK:21.4,UNI:9.8,AAVE:265,WLFI:.19,PEPE:94e-7,FLOKI:71e-6,BABYDOGE:12e-10,CHEEMS:11e-7,$BANANA:.0062,MUBARAK:.027,TUT:.019,BROCCOLI:.024,哈基米:.0432,龙虾:.0118,币安人生:.152,QQQB:612,SPCXB:418,SPYB:688,CRCLB:121,MUB:141,TSLAB:402,NVDAB:188,SNDKB:96,MSTRB:334,GMEB:27.6,AAPLB:266,BNCB:14.2};class kp{table={...$p};set(t,n){this.table[t]=n}async prices(t){const n={};for(const o of t)this.table[o]!==void 0&&(n[o]=this.table[o]);return n}}const vp={success:"go",primary:"next",danger:"alarm",plain:""},Ap=/(<blockquote(?: expandable)?>[\s\S]*?<\/blockquote>)/,Sp=/(<\/?(?:b|i|tg-spoiler)>|<\/?tg-time[^>]*>|<code>[\s\S]*?<\/code>)/,ls=e=>e.replace(/^<[^>]*>|<\/[^>]*>$/g,""),Eo=(e,t)=>e.replace(/&(?!(?:amp|lt|gt|#\d+);)/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/(█+) \([^)]*\)/g,(n,o)=>so(t.hidden,o.length));function fn(e,t,n){const o=s=>{if(s==="<tg-spoiler>")return`<button type="button" class="veil" aria-label="${Z(t.covered)}"><span>`;if(s==="</tg-spoiler>")return"</span></button>";if(/^<\/?tg-time/.test(s))return"";if(/^<\/?[bi]>$/.test(s))return s;if(!s.startsWith("<code>"))return Eo(s,t);const a=ls(s);return n?`<button type="button" class="say" data-say="${Z(wn(a))}">${Eo(a,t)}</button>`:`<code>${Eo(a,t)}</code>`};return e.split(Sp).map(o).join("").replace(/<button type="button" class="say"[^>]*>(?:(?!<\/button>).)*<\/button>[.,!?)]/gs,'<span class="with">$&</span>')}function xp(e,t){const n=e.split(`
`).map(d=>{const[h="",...M]=d.split(/ {2,}|: /);return[fn(h,t,!1),fn(M.map(Fe).join(" "),t,!1)]}),o=d=>d.map(([h,M])=>on(h,M)).join(""),[s,a]=n.slice(-2);if(!s||a?.[0]!==t.ordinary)return`<div class="paper s draw">${o(n)}</div>`;const[[r,i],[c,l]]=[s,a];return`<div class="twice draw" data-at="0"><div class="paper s"><div class="same">${o(n.slice(0,-2))}</div><div class="apart"><span><span>${r}</span><span></span></span>${i}</div></div><div class="paper s naked"><div class="apart"><span><span></span><span>${c}</span></span><span class="open">${l}</span></div></div></div>`}function Tp(e,t){const[n="",...o]=e.split(`
`);return`<details class="fold"><summary><span class="t">${fn(n,t,!1)}</span></summary><span class="t">${fn(o.join(`
`),t,!1)}</span></details>`}const tc=(e,t,n=!1)=>Ie(e.split(Ap).map(o=>{if(o.startsWith("<blockquote>"))return xp(ls(o),t);if(o.startsWith("<blockquote"))return Tp(ls(o),t);const s=o.replace(/^\n+|\n+$/g,"");return s.trim()?`<span class="t">${fn(s,t,n)}</span>`:""}).join(""));function nc(e){const t=e.contains(document.activeElement);e.querySelectorAll(".veil").forEach((n,o)=>{const s=document.createElement("span");s.className="seen",s.append(...n.firstElementChild.childNodes),n.replaceWith(s),!(o||!t)&&(s.tabIndex=-1,s.focus({preventScroll:!0}))})}const No=e=>`${e} ${e===1?"person":"people"}`,Pp={title:"AnomaEASY: everyone sees the trade, not who made it",about:"A Telegram bot that trades on BNB Chain inside AnomaPay, a private payment system. The public record shows what was traded, how much and when, never who did it. Try the real bot on this page with pretend money.",otherLang:"한국어",menu:"Menu",nav:{seen:"What others see",hidden:"How well hidden",how:"First steps",who:"Who sees what",limits:"What it cannot hide",questions:"Questions"},source:"Source code",wallet:{have:"Your account is in this browser.",open:"Open it"},paper:{here:"This trade",ordinary:"An ordinary bot",asOrdinary:"With an ordinary bot",cap:"BNB Chain public record",anyone:"Anyone can read it",time:"Time",paid:"Paid",got:"Got",trader:"Trader",hidden:"hidden",covered:"Covered. Press to see it."},eyes:{view:"View",mine:"You see",others:"Others see"},key:{mine:"Only you can spend it",naked:"What other bots show",glass:"How well hidden? It tells you"},film:{name:"The film about AnomaEASY",close:"Close",subtitles:{en:"English",ko:"Korean"}},hero:{one:"Everyone sees the trade.",two:["Not ","who"," made it."],what:"A Telegram bot for private trades in AnomaPay on BNB Chain. It warns you if a stranger could still find you.",sub:'<a href="https://anomapay.app/" rel="noopener" target="_blank">AnomaPay</a> takes your address off the trade. The time and the amount stay.',all:e=>`${e} memecoins, stock tokens and coins`,telegram:"Open in Telegram",app:"Open the app",film:"Film",length:"2:19",bar:{telegram:'Open<span class="more"> in Telegram</span>',app:'Open<span class="more"> the app</span>',back:"Try it"},soon:"The bot is not live on Telegram yet.<br>The chat on this page runs its real code.",out:"The same trade. <span>Only your address is missing.</span>",outYours:"You just traded. With real money, the public record would say this",found:"See what a stranger finds",example:"Example",now:"Just now",own:"Not on the public record",shut:"Others do not see this. Press to come back.",real:"This is the bot’s real code, running inside this page."},chat:{label:"Try the bot",prices:{none:"pretend money",live:"live prices, pretend money",made:"example prices, pretend money"},madeUp:"The price source does not answer right now, so this page uses example prices.",again:"Start over",placeholder:"Type to the bot",send:"Send",typing:"The bot is typing",failed:"Something went wrong here. Please try that again.",first:["buy $10 PEPE","can you take my money?","buy $25 Tesla","alert BNB +5%"],guide:{order:"Try it: press “buy $10 PEPE”",joins:e=>`Too soon: press “${e}”`,approve:"Now press “Approve”",need:"Something has to be bought before it can fall: press “Approve”",sell:"Press “Sell all” and read what the bot finds",read:"Read the line with the eye before you approve",others:"Done. Press “Others see” at the top",fall:"Now make the price fall: the bot speaks first",look:"See what a stranger finds about this"},traded:["what others see","balance"],fallen:["what others see","buy $5 BNB every day at 9","limits"],fall:(e,t)=>`Make ${e} fall ${t}%`,fell:(e,t)=>`You made ${e} fall ${t}%, on this page only`},look:{head:"Now look yourself up",sub:"Anyone can look up any address on BNB Chain: no login, no permission, and you never find out who did. Try it with yours.",label:"Your wallet address",placeholder:"Your wallet address, 0x…",go:"Look it up",told:"When you press, a public server (Alchemy’s, or another if it does not answer) gets this address and your IP address. Any other site does the same. This page keeps nothing.",odd:{words:"These look like the secret words of a wallet. Never paste them into a website. Nothing was sent, and the field is empty again.",key:"This is as long as a private key, or as the number of a transaction. Never paste a key into a website. Nothing was sent, and the field is empty again. An address is shorter: 0x and 40 characters.",nothing:"Paste an address first: 0x and 40 characters.",length:e=>`An address has 40 characters after 0x. This one has ${e}.`,name:"This page does not know names. Paste the address itself: 0x and 40 characters.",anomapay:"This is an AnomaPay address. It is nowhere in the public record, so there is nothing to look up.",else:"This is not an address on BNB Chain. One of those is 0x and 40 characters."},example:{title:"An example",text:e=>`This is made up. ${e} and your own trade will show up here.`,link:"Buy $10 of PEPE in the chat"},own:{title:"Your practice trades",text:"You just made them in the chat above. With real money, this is what others would find."},found:{facts:(e,t,n)=>[e&&`In use since ${e}.`,t?`It has sent ${t===1?"one transaction":`${t.toLocaleString("en-US")} transactions`}.`:!n&&"Nothing was ever sent from there."].filter(Boolean).join(" "),reading:"What it did before is being read…",present:"The past cannot be read right now, so this is only what is there today.",program:"This is the address of a program, a smart contract. So this is only what is there now.",source:e=>`This was read from BNB Chain just now. ${e}`,link:"See all of it on BscScan"},never:{title:"Nothing there yet",text:e=>`${e} has never sent anything on BNB Chain, and holds none of AnomaPay’s coins. Below is the example again.`},silent:{title:"No answer right now",text:e=>`No public server answers at the moment. The address can be seen by everyone all the same: ${e}. Below is the example again.`,link:"look on BscScan"},pot:{link:"No address at hand? Look up AnomaPay’s own.",title:"AnomaPay’s own address",text:(e,t)=>`The money of everybody who uses AnomaPay on BNB Chain is held at ${e}. This was read just now. ${t}`,flow:{name:"Money in and out",text:"Every payment, one by one"},whose:["Who owns how much now","Who made which trade"],openNote:"Anyone can look there, just as you did now.",note:"If you put money in, it is there too, among all the rest. The public record does not say who owns which part of it."},anyone:"What anyone finds there",nowhere:"What is not written there",ordinary:"With an ordinary trading bot",here:"With AnomaEASY",in:"Money in",trades:"Trades",did:"Trades and payments",holds:"Holds now",result:"Profit or loss",worth:"Worth",into:(e="")=>e?`${e} into AnomaPay`:"Into AnomaPay",gone:e=>`${e} sent`,atLeast:e=>`At least ${e}`,more:e=>`And ${e} more`,andMore:e=>` and ${e} more`,looking:"Looking…",none:"None found",noneOf:e=>`None in the last ${e} transactions`,glance:"None where we looked",ordinaryNote:"Whoever finds this address sees all of it, forever, and can copy each trade as it happens.",hereNote:"They see that money went into AnomaPay. The trades after that do not carry this address.",sameNote:"Had this been done inside AnomaPay, they would see that money went in. The trades after that would not carry this address.",copy:'Copying is automatic by now. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode’s public guide</a> builds a BNB Chain bot that repeats the purchases of any wallet you point it at.'},hide:{head:"How well hidden?<br>The bot tells you.",sub:"AnomaPay takes your address off the trade. The time and the amount stay. If those would give you away, the bot says so before you approve. You are hidden once ten others have put in as much since you did.",since:e=>`Since you put money in, <b>${e?`${e} ${e===1?"other has":"others have"}`:"nobody else has"}</b> put in as much as you trade now.`,slider:"How many others have put in as much",ends:["Nobody","20 others"],ask:"Could a stranger tell that it was you?",says:e=>e?e<Te?`A stranger is down to ${e+1} people, and you are one of them.`:`It could be any of these ${e+1} people.`:"You are anybody’s first guess.",meter:"How well hidden",dots:e=>e?e===1?"The lime one is you. The other one has put in as much, too.":`The lime one is you. The ${e} others have put in as much, too.`:"The lime one is you, and nobody else is there.",find:"Which one is you?",worst:e=>`What if it says “${e}”?`,worstSub:"Then a stranger gets as far as a deposit address that only you use. If the money came straight from an exchange, only the exchange knows whose address that is. There is still no wallet to follow, and none to copy.",today:"On BNB Chain right now",then:"On BNB Chain in December 2026",people:e=>e?No(e):"nobody",pace:e=>e?e.length?`At this pace, trades up to ${e.map(([t,n],o)=>`${t} ${o?"":"are well hidden "}after ${n}`).join(", up to ")}.`:"At this pace, it takes more than a month until even a small trade is well hidden.":"How long it takes until a trade is well hidden cannot be said right now.",counted:e=>`How many people have put in as much in the last 4 weeks, read from BNB Chain just now. AnomaPay holds ${e} USDT, and other coins as well. Everyone who puts money in hides all the others, too.`,older:e=>`How many people had put in as much in the 4 weeks up to December 28, 2026. AnomaPay held ${e} USDT then, and other coins as well. Everyone who puts money in hides all the others, too.`,rule:"The bot goes by the same rule. All money in AnomaPay lies at one address, so everyone can see how much comes in, and from which address. Each address counts as one person, however often it puts something in. It is a rule of thumb and can be wrong: one person may have several addresses."},steps:{head:"From Start to your first trade",sub:"Five taps to a first trade with pretend money, Telegram’s own question included. With real money you also write down 24 words and put in USDT.",list:[["Open an account","One tap opens it. Nobody asks for a name or an email. The key that moves money is made on your phone and stays there. Four digits from the chat connect it with the bot."],["Put in a little USDT","Send it to your own deposit address, the first time with a little BNB. One tap moves it into your hidden account. The longer it rests there, the better you are hidden."],["Order in the chat, approve in the app","Type “buy $10 PEPE”. The app shows what it costs and what others will see. Money moves only when you press “Approve”."],["Check what others see","About a minute later the trade is done. One switch shows your account the way others see it."]],care:"This is new and nobody has audited it. Start with very little.",alt:["The first screen of the app, with the button that opens an account","The deposit address as a QR code and as text, with the button that copies it","The approval screen: what others will see, the fee, and the button that moves the money","The account as others see it, covered with black glass. Behind it, in red, looks out what an ordinary bot would show: the address"]},who:{head:"The bot can look.<br>Only your phone can pay.",sub:"The bot’s server keeps view-only keys, so it can see your balance and warn you in time. The key that moves money is created on your phone and never leaves it.",cols:["What you have","What you trade","Who you are","Can spend it"],sees:"What each one sees",rows:[["You","Everything.","All of it","All of it","Only you know","Yes, by approving"],["The bot’s server","What you have and trade, and your Telegram account.","Sees it, to warn you in time","Sees it","Your Telegram account","No"],["Telegram","What the chat says, and your account.","Only what the chat says","Only what the chat says","Your Telegram account","Not from its servers"],["AnomaPay’s servers","Each trade with its amounts, your deposit address and your IP address. So they can add up what you have. No name.","Can add it up from your trades","See it, to hide who did it","No name, but your deposit address and IP address","No"],["Public servers the app asks","Your IP address, and one of them your deposit address, too. Another one learns of a trade of yours only when you look it up.","Only what waits at your deposit address","The trade, not whose it is","Your IP address, and one of them your deposit address","No"],["Everyone else","The trades, not whose they are.","#","The trade, not whose it is","#","No"]],broken:{head:"If somebody breaks into the bot’s server or into Telegram",list:[["The bot’s server","They could read your balance, but not pay. They could also write to you as the bot, or show you a tampered app when you open it from the chat, and that one could take your money. The app on this page does not come from this server."],["Telegram","They could read your orders and the bot’s answers, as Telegram itself can. Where its app opens ours, your key is kept there as well, so you trust it the way you trust the phone. The app works without Telegram, too. Only the messages are gone then."]]},keepsHead:"What the bot’s server writes down",keeps:"Your Telegram ID, your language and your time zone. If you let it watch your account, also the addresses and view-only keys, your trades, limits, alerts and scheduled buys. It writes down no names and no messages, and gathers no statistics about you. Send <code>/forget</code> to the bot, and it deletes all of this at once.",prove:"Do not take our word for it",proveSub:'On every change to the code, a test opens an account the way a phone does, takes everything the bot’s server has and tries to pay with it. It cannot. What an intruder could still do is described <a href="#broken">below</a>.',proof:{test:"The test",runs:"Every run of it"},cases:{head:"What happens to bots that can pay",list:[["$3 million",'drained from 11 users of <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a>, September 2024'],["$953,000",'drained from 48 wallets of <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> users, October 2026']],end:"If a bot can send your money, so can whoever breaks into it. Both promised to pay it back."}},first:{head:"It speaks first.<br>You decide.",sub:"Here there is no address to watch, so apps that keep an eye on a wallet are blind. This bot has a key that only looks. It warns you, and waits for your answer.",fall:(e,t)=>`Make ${e} fall ${t}% in the chat`,chat:"Back to the chat",note:"Three of its real messages on a locked phone, with example numbers. Anything about your own coins arrives covered. Tap to see it.",now:"Now",yesterday:e=>`Yesterday, ${e}`},shelf:{head:e=>`${e} things to trade`,sub:"All paid in USDT, all inside AnomaPay. Tap one to try it in the chat.",close:"Close",memes:"Memecoins",stocks:"Stock tokens",coins:"Coins and gold"},limits:{head:"What it cannot hide",list:[["The trade itself","What was swapped, how much and when is in the public record. Only your address is missing."],["Money going in and out","Your deposit address and the address you send to are ordinary ones. Everyone can see them, and the amounts."],["A small crowd","AnomaPay on BNB Chain is young. # The fewer they are, the easier a guess. So the bot counts them for you. Everyone who puts money in hides all the others, too."],["A large sum","Everyone can see how much AnomaPay holds in total. Whoever trades a large part of it is easy to find, however long they wait."],["A coin hardly anybody has there","In December 2026 that was most of what can be traded. Buy such a coin, and nearly all of it in AnomaPay is yours. So everyone can see how much that person has, and that buyer and seller are the same. Not who it is."]],few:(e,t)=>`In the last 4 weeks ${No(e)} put in 1 USDT or more, ${t?`only ${t} of them`:"and nobody"} as much as 10 USDT.`,fewThen:(e,t)=>`In the 4 weeks up to December 28, 2026, ${No(e)} put in 1 USDT or more, ${t?`only ${t} of them`:"and nobody"} as much as 10 USDT.`},ask:{head:"Questions",bot:"Ask the bot in the chat",say:"questions",not:"Not here?",else:"Ask on GitHub",list:[["The bot",[["AnomaPay has an app of its own. What does this bot add?",'You can trade privately in their app, too. Here you also learn whether it worked: before you approve, the bot says how easily a stranger could tell that this trade is yours, and what would hide it better. It watches prices and your hidden balance, and speaks first. An order is one line of chat. Anoma has <a href="https://anoma.net/blog/anomapay-v1-is-live" rel="noopener" target="_blank">announced a Telegram bot of its own</a>, for paying your contacts and managing what you have. This one is for trading.'],["What is AnomaPay?",'<a href="https://anomapay.app/" rel="noopener" target="_blank">A private payment system</a> by Anoma. You put money in from an ordinary address. What you do inside is written to the public record without saying who did it.'],["Did Anoma or Binance make this?","No. AnomaEASY is an independent, open-source project. It uses Anoma’s open-source toolkit and the same servers as anomapay.app, which ask for no login."],["Does Telegram allow this?",'Yes, for an ordinary bot. <a href="https://core.telegram.org/bots/blockchain-guidelines" rel="noopener" target="_blank">Its rules</a> allow crypto on screens that open inside Telegram, the Mini Apps, only on another blockchain, TON. Bots without such screens are free of that. So the buttons of this bot open your phone’s browser.'],["Is this a way around the rules?",'No. Every deposit, trade and payment goes through AnomaPay’s servers. <a href="https://docs.anoma.net/anoma-pay-trust-model" rel="noopener" target="_blank">Anoma says</a> that AnomaPay follows the rules on knowing customers and against money laundering, and that whoever runs those servers checks for that. This bot adds no way around it.'],["Where does it work?","Wherever AnomaPay serves. It does not serve the United States, for example. Practice works everywhere."]]],["Trading",[["Do I have to wait before I trade?","No. From the first trade on, whatever the amount, there is no address that anybody could follow or copy. What a stranger can guess at first is which deposit a trade came from, by its time and amount. If the money came straight from an exchange, only the exchange knows whose deposit that was. And once ten others have put in as much, the guess fails as well."],["What does it cost?","The bot takes nothing. AnomaPay takes a fee for carrying out a trade, usually a few cents. The price can also be a little worse than the market’s. The app shows both before you approve."],["How long does a trade take?",'About a minute. That is how long our deposit and our trade with real money took until they were on the chain. Anoma’s documentation says <a href="https://docs.anoma.net/transfers" rel="noopener" target="_blank">around 60 seconds</a> for a simple transfer, and its announcement of the second version <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">13 seconds for a typical transaction</a>. The time goes into hiding who did it, so this is not for racing others to a coin. You can close the app, and the bot tells you when it is done.'],["Are the stock tokens real shares?",'Not the share itself: what you hold is a token. <a href="https://anoma.net/blog/introducing-tokenized-stocks-on-anomapay" rel="noopener" target="_blank">Anoma says</a> that each is backed by one real share, kept by a custodian. Only a Sandisk token stands for eight.']]],["Safety",[["Why should a bot’s server see my balance?","It has to, to warn you by itself. It gets a view-only key and no key that moves money. If you would rather not have that, tell it so: it then gets no key at all and only takes your orders. Or use the app alone, in a browser: the warning before each trade is worked out on your phone, and neither Telegram nor the bot’s server learns anything. Or run the bot yourself. If you write /forget to it, it deletes what it knows about you."],["What if I lose my phone?","Your 24 words bring everything back on a new one. Without the words nobody can do that: not the bot, and not us. So that whoever finds the old one gets nowhere, lock the app with your fingerprint or your face."],["What if the bot disappears?","Your money is in AnomaPay, not with the bot. Your 24 words open the same account in any browser, without the bot. Without them it would be out of reach, because only a page at the bot’s own address can get at the key on your phone. So the app shows you where to send money only after you have written them down."],["What if AnomaPay stops?",'Then you cannot trade or take money out here until it runs again. Anoma <a href="https://docs.anoma.net/anoma-pay-protocol-adapter" rel="noopener" target="_blank">says</a> that anyone could run its servers on their own, but this app does not. In November 2026 AnomaPay <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">froze accounts for a time</a>, to protect the money in them while a fault was being repaired. Put in only what you can wait for.'],["Should I use a lot of money?",`No. This is new and nobody has audited it. ${jt.en} So start with very little.`]]]]},end:{head:"Let them look.",sub:"The trade is there for everyone. Who made it is not.",unofficial:"Unofficial and open source, not made by Anoma, AnomaPay, Binance or Telegram. The bot takes nothing. AnomaPay takes a few cents for carrying out a trade. For adults (18+) and personal use.",entry:"An entry to the BNB Chain Privacy Hackathon, AnomaPay track.",licence:"MIT licence",others:"Open-source licences"}},Mp={title:"AnomaEASY: 거래는 보여도, 누군지는 안 보입니다",about:"거래한 사람을 가려 주는 결제 시스템 AnomaPay 안에서 거래하는 BNB Chain 텔레그램 봇입니다. 공개 기록에는 무엇을 얼마나 언제 거래했는지가 남고, 누가 했는지는 남지 않습니다. 이 페이지에서 가짜 돈으로 진짜 봇을 써 보세요.",otherLang:"English",menu:"메뉴",nav:{seen:"남이 보는 것",hidden:"얼마나 잘 숨었나",how:"시작하는 법",who:"누가 무엇을 보나",limits:"숨겨 주지 못하는 것",questions:"자주 묻는 것"},source:"소스 코드",wallet:{have:"이 브라우저에 내 계좌가 있습니다.",open:"계좌 열기"},paper:{here:"이 거래",ordinary:"보통 봇이었다면",asOrdinary:"보통 봇이었다면",cap:"BNB Chain 공개 기록",anyone:"누구나 봄",time:"시각",paid:"낸 것",got:"받은 것",trader:"거래한 사람",hidden:"가려짐",covered:"가려짐. 누르면 보입니다."},eyes:{view:"보기",mine:"내가 보는 것",others:"남이 보는 것"},key:{mine:"돈은 나만 씁니다",naked:"보통 봇은 다 보입니다",glass:"얼마나 숨었는지 말해 줍니다"},film:{name:"AnomaEASY 소개 영상",close:"닫기",subtitles:{en:"영어",ko:"한국어"}},hero:{one:"거래는 보여도,",two:["","누군지","는 안 보입니다."],what:"AnomaPay에서 비공개로 거래하는 BNB Chain 텔레그램 봇입니다. 그래도 누군지 짐작되면 미리 말해 줍니다.",sub:'지갑 주소는 <a href="https://anomapay.app/" rel="noopener" target="_blank">AnomaPay</a>가 거래에서 지워 줍니다. 시각과 금액은 남습니다.',all:e=>`밈코인, 주식 토큰, 코인 ${e}가지`,telegram:"텔레그램에서 열기",app:"앱 열기",film:"영상",length:"2분 19초",bar:{telegram:'<span class="more">텔레그램에서 </span>열기',app:"앱 열기",back:"써 보기"},soon:"텔레그램 봇은 아직 열지 않았습니다.<br>이 페이지 채팅창에서 진짜 봇 코드가 돌고 있습니다.",out:"같은 거래입니다. <span>내 주소만 없습니다.</span>",outYours:"방금 거래하셨습니다. 진짜 돈이었다면 공개 기록에 이렇게 남습니다",found:"남이 무엇을 알아내는지 보기",example:"예시",now:"방금",own:"공개 기록에 남지 않습니다",shut:"남에게는 안 보입니다. 누르면 돌아옵니다.",real:"진짜 봇 코드가 이 페이지 안에서 돌고 있습니다."},chat:{label:"봇 써 보기",prices:{none:"가짜 돈",live:"진짜 가격, 가짜 돈",made:"예시 가격, 가짜 돈"},madeUp:"지금 가격을 받아 오지 못해서, 이 페이지는 예시 가격을 씁니다.",again:"처음부터",placeholder:"봇에게 보내기",send:"보내기",typing:"봇이 쓰는 중",failed:"여기서 문제가 생겼습니다. 다시 한번 해 주세요.",first:["페페 10달러 사","내 돈 가져갈 수 있어?","테슬라 25달러 사","비앤비 5% 오르면 알려줘"],guide:{order:"써 보세요. “페페 10달러 사”를 누르세요",joins:e=>`봇이 말립니다. “${e}”를 누르세요`,approve:"이제 “승인”을 누르세요",need:"먼저 사야 떨어뜨려 볼 수 있습니다. “승인”을 누르세요",sell:"“전부 판매”를 누르고, 봇이 무엇을 알아내는지 읽어 보세요",read:"승인하기 전에 눈 표시가 있는 줄을 읽어 보세요",others:"끝났습니다. 맨 위 “남이 보는 것”을 누르세요",fall:"이제 가격을 떨어뜨려 보세요. 봇이 먼저 말을 겁니다",look:"남이 이 거래에서 무엇을 알아내는지 보세요"},traded:["남이 보는 것","잔고"],fallen:["남이 보는 것","매일 9시 비앤비 5달러 사줘","한도"],fall:(e,t)=>`${e} ${t}% 떨어뜨려 보기`,fell:(e,t)=>`${e} 가격을 ${t}% 떨어뜨렸습니다. 이 페이지에서만 그렇습니다`},look:{head:"이제 내 주소를 찾아보세요",sub:"BNB Chain에서는 누구나 아무 주소나 찾아볼 수 있습니다. 로그인도 허락도 필요 없고, 누가 봤는지 나는 알 수 없습니다. 내 주소로 해 보세요.",label:"내 지갑 주소",placeholder:"내 지갑 주소, 0x…",go:"찾아보기",told:"누르면 공개 서버(Alchemy, 답이 없으면 다른 곳)가 이 주소와 내 IP 주소를 받습니다. 다른 사이트도 마찬가지입니다. 이 페이지는 아무것도 저장하지 않습니다.",odd:{words:"지갑의 비밀 단어처럼 보입니다. 어떤 웹사이트에도 붙여 넣지 마세요. 아무 데도 보내지 않았고, 칸은 비웠습니다.",key:"지갑의 비밀 열쇠나 거래 번호와 길이가 같습니다. 열쇠는 어떤 웹사이트에도 붙여 넣지 마세요. 아무 데도 보내지 않았고, 칸은 비웠습니다. 주소는 더 짧습니다. 0x 뒤에 40자입니다.",nothing:"주소를 먼저 붙여 넣어 주세요. 0x 뒤에 40자입니다.",length:e=>`주소는 0x 뒤에 40자입니다. 지금은 ${e}자입니다.`,name:"이 페이지는 이름으로 찾지 못합니다. 주소를 그대로 붙여 넣어 주세요. 0x 뒤에 40자입니다.",anomapay:"AnomaPay 주소입니다. 공개 기록 어디에도 적히지 않으므로 찾을 것이 없습니다.",else:"BNB Chain 주소가 아닙니다. 주소는 0x 뒤에 40자입니다."},example:{title:"예시입니다",text:e=>`지어낸 거래입니다. ${e} 그 거래가 여기에 나옵니다.`,link:"채팅창에서 페페를 10달러어치 사면"},own:{title:"방금 하신 연습 거래",text:"위 채팅창에서 하신 거래입니다. 진짜 돈이었다면 남이 이렇게 찾아냅니다."},found:{facts:(e,t,n)=>[e&&`${e}부터 쓰였습니다.`,t?`직접 남긴 기록은 ${t.toLocaleString("en-US")}건입니다.`:!n&&"여기서 나간 돈은 없습니다."].filter(Boolean).join(" "),reading:"지난 거래를 읽고 있습니다…",present:"지난 거래는 지금 읽을 수 없습니다. 그래서 오늘 가진 것만 나옵니다.",program:"프로그램(스마트 컨트랙트)의 주소입니다. 그래서 지금 가진 것만 나옵니다.",source:e=>`방금 BNB Chain에서 읽었습니다. ${e}`,link:"BscScan에서 전부 보기"},never:{title:"아직 아무것도 없습니다",text:e=>`${e} 주소는 BNB Chain에서 아무것도 보낸 적이 없고, AnomaPay에 있는 코인도 들어 있지 않습니다. 아래는 다시 예시입니다.`},silent:{title:"지금은 답이 없습니다",text:e=>`공개 서버가 지금 답하지 않습니다. 그래도 이 주소는 누구나 볼 수 있습니다(${e}). 아래는 다시 예시입니다.`,link:"BscScan에서 보기"},pot:{link:"넣을 주소가 없으면 AnomaPay의 주소를 찾아보세요",title:"AnomaPay의 주소",text:(e,t)=>`BNB Chain에서 AnomaPay를 쓰는 모든 사람의 돈이 ${e} 주소에 있습니다. 방금 읽은 내용입니다. ${t}`,flow:{name:"들어오고 나간 돈",text:"한 건 한 건 전부"},whose:["지금 누구 돈이 얼마인지","어느 거래를 누가 했는지"],openNote:"방금 하신 것처럼 누구나 찾아볼 수 있습니다.",note:"내가 넣은 돈도 여기에 다른 돈과 함께 있습니다. 그중 어느 만큼이 누구 것인지는 공개 기록에 적혀 있지 않습니다."},anyone:"누구나 여기서 찾아내는 것",nowhere:"여기에 적혀 있지 않은 것",ordinary:"보통 거래 봇을 썼다면",here:"AnomaEASY를 썼다면",in:"들어온 돈",trades:"거래",did:"거래와 송금",holds:"지금 가진 것",result:"손익",worth:"모두 합쳐",into:e=>e?`AnomaPay에 ${e} 넣음`:"AnomaPay에 넣음",gone:e=>`${e} 보냄`,atLeast:e=>`${e} 이상`,more:e=>`외 ${e}가지`,andMore:e=>` 외 ${e}가지`,looking:"찾는 중…",none:"찾은 것 없음",noneOf:e=>`최근 기록 ${e}건에는 없음`,glance:"찾아본 곳에는 없음",ordinaryNote:"이 주소를 찾은 사람은 전부를 계속 볼 수 있고, 거래할 때마다 따라 할 수 있습니다.",hereNote:"AnomaPay에 돈이 들어간 것까지는 보입니다. 그다음 거래에는 이 주소가 남지 않습니다.",sameNote:"같은 일을 AnomaPay 안에서 했다면, 돈이 들어간 것까지만 보입니다. 그다음 거래에는 이 주소가 남지 않습니다.",copy:'따라 사는 일은 이미 자동입니다. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode의 공개 안내서</a>대로 하면, 정해 둔 지갑이 사는 것을 그대로 따라 사는 BNB Chain 봇이 만들어집니다.'},hide:{head:"얼마나 잘 숨었는지도<br>봇이 말해 줍니다",sub:"지갑 주소는 AnomaPay가 지웁니다. 시각과 금액은 남습니다. 그것만으로 누군지 짐작할 수 있는 거래라면, 승인하기 전에 봇이 말해 줍니다. 내가 넣은 뒤로 다른 열 명이 그만큼 넣으면 잘 숨습니다.",since:e=>e?`내가 돈을 넣은 뒤로 <b>다른 ${e}명이</b> 이번에 거래하는 만큼 넣었습니다.`:"내가 돈을 넣은 뒤로 이번에 거래하는 만큼 넣은 사람이 <b>아무도 없습니다.</b>",slider:"그만큼 넣은 다른 사람 수",ends:["아무도 없음","20명"],ask:"누가 했는지 남이 알 수 있을까요?",says:e=>e?e<Te?`남이 ${e+1}명까지 좁힐 수 있고, 그중 하나가 나입니다.`:`이 ${e+1}명 가운데 누구일 수도 있습니다.`:"누구라도 나부터 떠올립니다.",meter:"얼마나 잘 숨었나",dots:e=>e?`연두색이 나입니다. 나머지 ${e}명도 그만큼 넣었습니다.`:"연두색이 나입니다. 다른 사람은 없습니다.",find:"어느 것이 나일까요?",worst:e=>`“${e}”라고 나오면요?`,worstSub:"남이 알아내는 것은 나만 쓰는 입금 주소까지입니다. 거래소에서 바로 넣은 돈이라면, 그 주소가 누구 것인지는 거래소만 압니다. 따라오거나 베낄 지갑은 그래도 없습니다.",today:"지금 BNB Chain에서는",then:"2026년 12월 BNB Chain에서는",people:e=>e?`${e}명`:"아무도 없음",pace:e=>e?e.length?`이 속도라면 ${e.map(([t,n])=>`${t}까지는 ${n}`).join(", ")} 지나면 잘 숨습니다.`:"이 속도라면 작은 거래도 잘 숨기까지 한 달 넘게 걸립니다.":"거래가 잘 숨기까지 얼마나 걸릴지는 지금 알 수 없습니다.",counted:e=>`최근 4주 동안 그만큼 넣은 사람 수입니다. 방금 BNB Chain에서 읽었습니다. AnomaPay에는 지금 ${e} USDT와 다른 코인들이 있습니다. 돈을 넣는 사람이 늘수록 모두가 더 잘 숨습니다.`,older:e=>`2026년 12월 28일까지 4주 동안 그만큼 넣은 사람 수입니다. 그날 AnomaPay에는 ${e} USDT와 다른 코인들이 있었습니다. 돈을 넣는 사람이 늘수록 모두가 더 잘 숨습니다.`,rule:"봇도 같은 규칙을 씁니다. AnomaPay에 있는 돈은 모두 한 주소에 있어서, 얼마가 어느 주소에서 들어오는지 누구나 봅니다. 몇 번을 넣든 한 주소는 한 사람으로 셉니다. 어림짐작이라 틀릴 수 있습니다. 한 사람이 여러 주소를 쓸 수도 있습니다."},steps:{head:"시작부터 첫 거래까지",sub:"가짜 돈이면 다섯 번 눌러 첫 거래를 합니다. 텔레그램이 화면을 열지 묻는 것까지 센 수입니다. 진짜 돈이면 24개 단어를 적어 두고 USDT를 넣는 일이 더 있습니다.",list:[["계좌를 엽니다","한 번 누르면 생깁니다. 이름도 이메일도 묻지 않습니다. 돈을 움직이는 열쇠는 내 폰에서 만들어지고 거기에만 있습니다. 채팅에 온 숫자 4개를 입력하면 봇과 이어집니다."],["USDT를 조금 넣습니다","내 입금 주소로 보냅니다. 처음 한 번은 BNB도 조금 필요합니다. 한 번 누르면 비공개 계좌로 옮겨지고, 오래 둘수록 더 잘 숨습니다."],["채팅에서 주문하고 앱에서 승인합니다","“페페 10달러 사”라고 보냅니다. 드는 돈과 남에게 보일 것이 앱에 나옵니다. 돈은 “승인”을 눌러야 움직입니다."],["남이 보는 것을 확인합니다","1분쯤 뒤 거래가 끝납니다. 스위치를 누르면 내 계좌가 남에게 보이는 모습 그대로 나옵니다."]],care:"보안 감사를 받지 않은 새 앱입니다. 아주 적은 돈으로 시작하세요.",alt:["계좌 만들기 버튼이 있는 앱의 첫 화면","QR 코드와 글자로 나온 입금 주소. 그 아래에 복사 버튼","승인 화면. 남에게 보일 것, 수수료, 돈을 움직이는 버튼","검은 유리로 가려진, 남에게 보이는 내 계좌. 그 뒤로 보통 봇이었다면 보였을 주소가 빨갛게 나와 있음"]},who:{head:"봇은 볼 수만 있습니다.<br>돈은 내 폰만 움직입니다.",sub:"봇 서버에는 보기 전용 열쇠가 있습니다. 그래서 잔고를 보고 제때 알려 줄 수 있습니다. 돈을 움직이는 열쇠는 내 폰에서 만들어지고 밖으로 나가지 않습니다.",cols:["가진 것","거래 내용","내가 누구인지","돈을 쓸 수 있나"],sees:"무엇을 보나",rows:[["나","전부 봅니다.","전부","전부","나만 압니다","예, 승인하면"],["봇 서버","잔고와 거래, 내 텔레그램 계정을 봅니다.","제때 알리려고 봅니다","봅니다","내 텔레그램 계정","아니요"],["텔레그램","채팅에 나온 것과 내 계정을 봅니다.","채팅에 나온 만큼만","채팅에 나온 만큼만","내 텔레그램 계정","서버에서는 못 씁니다"],["AnomaPay 서버","거래와 금액, 입금 주소, IP 주소를 봅니다. 그래서 가진 돈도 더해 볼 수 있습니다. 이름은 모릅니다.","거래를 더하면 알 수 있습니다","누가 했는지 가리느라 봅니다","이름은 모르고, 입금 주소와 IP 주소는 압니다","아니요"],["앱이 물어보는 공개 서버","IP 주소를 보고, 그중 한 곳은 입금 주소도 봅니다. 다른 한 곳은 내가 거래 기록을 찾아볼 때만 어느 거래인지 압니다.","입금 주소에 와 있는 돈만","거래만, 누구 것인지는 모름","IP 주소, 그중 한 곳은 입금 주소도","아니요"],["그 밖의 모두","거래만 봅니다. 누가 했는지는 모릅니다.","#","거래만, 누구 것인지는 모름","#","아니요"]],broken:{head:"봇 서버나 텔레그램에 누가 침입하면",list:[["봇 서버","잔고를 읽을 수는 있어도 돈을 보낼 수는 없습니다. 하지만 봇 이름으로 메시지를 보내거나, 채팅에서 앱을 열 때 조작된 앱을 보여 줄 수 있습니다. 그 앱은 돈을 가져갈 수 있습니다. 이 페이지에서 여는 앱은 이 서버에서 오지 않습니다."],["텔레그램","내 주문과 봇의 대답을 읽을 수 있습니다. 텔레그램도 볼 수 있습니다. 텔레그램 앱이 이 앱을 열면 내 열쇠도 거기에 보관되니, 폰을 믿는 만큼 텔레그램 앱도 믿는 셈입니다. 앱은 텔레그램 없이도 됩니다. 먼저 말을 거는 봇만 없습니다."]]},keepsHead:"봇 서버가 적어 두는 것",keeps:"텔레그램 ID, 언어, 시간대입니다. 계좌를 지켜보게 했다면 그 계좌의 주소와 보기 전용 열쇠, 거래, 한도, 알림, 예약 구매도 적어 둡니다. 이름과 메시지는 적지 않고, 이용 통계도 모으지 않습니다. 봇에게 <code>/forget</code>을 보내면 이 모두를 바로 지웁니다.",prove:"말로만 믿지 마세요",proveSub:'코드를 바꿀 때마다 시험이 하나 돕니다. 폰이 하는 그대로 계좌를 열고, 봇 서버에 있는 것을 전부 꺼내 그것으로 돈을 보내 봅니다. 보낼 수 없습니다. 그래도 침입한 사람이 할 수 있는 일은 <a href="#broken">아래</a>에 적었습니다.',proof:{test:"시험 코드",runs:"지금까지의 실행 기록"},cases:{head:"돈을 보낼 수 있는 봇에 생긴 일",list:[["300만 달러",'2024년 9월, <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a> 이용자 11명에게서 빠져나감'],["95만 3천 달러",'2026년 10월, <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> 이용자의 지갑 48개에서 빠져나감']],end:"봇이 내 돈을 보낼 수 있으면, 그 봇을 해킹한 사람도 보낼 수 있습니다. 두 곳 모두 돌려주겠다고 했습니다."}},first:{head:"봇이 먼저 말하고,<br>결정은 내가 합니다",sub:"여기에는 지켜볼 주소가 없습니다. 그래서 지갑을 지켜보다 알려 주는 앱도 소용이 없습니다. 이 봇은 보기 전용 열쇠로 지켜보다가 알려 주고, 대답을 기다립니다.",fall:(e,t)=>`채팅창에서 ${e} ${t}% 떨어뜨려 보기`,chat:"채팅창으로 돌아가기",note:"봇이 실제로 보내는 메시지 세 개를 잠긴 폰에 띄운 모습입니다. 숫자는 예시입니다. 내 코인에 대한 내용은 가려져서 오고, 누르면 보입니다.",now:"지금",yesterday:e=>`어제 ${e}`},shelf:{head:e=>`거래할 수 있는 것 ${e}가지`,sub:"모두 AnomaPay 안에서 USDT로 사고팝니다. 누르면 채팅창에서 바로 해 볼 수 있습니다.",close:"닫기",memes:"밈코인",stocks:"주식 토큰",coins:"코인과 금"},limits:{head:"숨겨 주지 못하는 것",list:[["거래 자체","무엇을 얼마나 언제 바꿨는지는 공개 기록에 남습니다. 빠지는 것은 내 주소뿐입니다."],["들어오고 나가는 돈","입금 주소와 돈을 보내는 주소는 보통 주소입니다. 주소도 금액도 누구나 볼 수 있습니다."],["아직 적은 사람 수","BNB Chain의 AnomaPay는 나온 지 얼마 안 됐습니다. # 적을수록 짐작하기 쉽습니다. 그래서 봇이 대신 세어 줍니다. 돈을 넣는 사람이 늘수록 모두가 더 잘 숨습니다."],["큰 금액","AnomaPay에 모두 얼마가 들어 있는지는 누구나 볼 수 있습니다. 그 가운데 큰 몫을 거래하면, 아무리 기다려도 눈에 띕니다."],["남들이 거의 갖지 않은 코인","2026년 12월에는 거래할 수 있는 것의 대부분이 그랬습니다. 그런 코인을 사면 AnomaPay에 있는 그 코인이 거의 다 내 것입니다. 그래서 그 사람이 얼마나 가졌는지, 산 사람과 판 사람이 같다는 것까지 누구나 압니다. 누구인지는 모릅니다."]],few:(e,t)=>`최근 4주 동안 1 USDT 이상을 넣은 사람은 ${e}명이고, 10 USDT 이상은 ${t?`${t}명뿐입니다`:"아무도 없었습니다"}.`,fewThen:(e,t)=>`2026년 12월 28일까지 4주 동안 1 USDT 이상을 넣은 사람은 ${e}명이고, 10 USDT 이상은 ${t?`${t}명뿐이었습니다`:"아무도 없었습니다"}.`},ask:{head:"자주 묻는 것",bot:"채팅에서 봇에게 물어보기",say:"질문",not:"여기에 없으면",else:"GitHub에 남기기",list:[["이 봇",[["AnomaPay에도 앱이 있는데, 이 봇은 무엇이 다른가요?",'거래한 사람을 가리는 것은 AnomaPay 앱에서도 됩니다. 이 봇은 정말로 가려졌는지까지 말해 줍니다. 승인하기 전에, 누가 했는지 남이 얼마나 쉽게 알 수 있는지와 어떻게 하면 더 잘 숨는지 알려 줍니다. 가격과 비공개 계좌의 잔고를 지켜보다가 먼저 말을 겁니다. 주문은 채팅 한 줄이면 됩니다. Anoma도 <a href="https://anoma.net/blog/anomapay-v1-is-live" rel="noopener" target="_blank">텔레그램 봇을 예고했습니다</a>. 연락처와 돈을 주고받고 자산을 관리하는 봇입니다. 이 봇은 거래용입니다.'],["AnomaPay가 무엇인가요?",'Anoma가 만든, <a href="https://anomapay.app/" rel="noopener" target="_blank">거래한 사람을 가려 주는 결제 시스템</a>입니다. 보통 주소에서 돈을 넣습니다. 그 안에서 한 일은 공개 기록에 남지만, 누가 했는지는 적히지 않습니다.'],["Anoma나 Binance가 만든 것인가요?","아닙니다. AnomaEASY는 비공식 오픈소스 프로젝트입니다. Anoma의 오픈소스 도구를 쓰고, anomapay.app과 같은 서버를 씁니다. 그 서버는 로그인을 요구하지 않습니다."],["텔레그램이 이런 봇을 허용하나요?",'보통 봇이라면 허용합니다. <a href="https://core.telegram.org/bots/blockchain-guidelines" rel="noopener" target="_blank">텔레그램 규칙</a>은 텔레그램 안에서 열리는 화면(미니앱)에서만 코인을 TON 체인으로 제한합니다. 그런 화면이 없는 봇은 여기에 걸리지 않습니다. 그래서 이 봇의 버튼은 폰의 브라우저를 엽니다.'],["규제를 피하는 도구인가요?",'아닙니다. 입금, 거래, 송금이 모두 AnomaPay의 서버를 거칩니다. <a href="https://docs.anoma.net/anoma-pay-trust-model" rel="noopener" target="_blank">Anoma의 설명</a>으로는 AnomaPay는 본인 확인과 자금세탁 방지 규정을 지키고, 서버를 운영하는 쪽이 그것을 확인합니다. 이 봇에는 그것을 피하는 길이 없습니다.'],["어디서 쓸 수 있나요?","AnomaPay가 서비스하는 곳에서 됩니다. 예를 들어 미국에서는 안 됩니다. 연습은 어디서나 됩니다."]]],["거래",[["거래하기 전에 꼭 기다려야 하나요?","아닙니다. 첫 거래부터, 금액이 얼마든, 남이 따라오거나 베낄 주소가 없습니다. 처음에 남이 짐작할 수 있는 것은 이 거래가 어느 입금에서 나왔는지입니다. 시각과 금액이 단서가 됩니다. 거래소에서 바로 넣은 돈이라면, 그 입금이 누구 것인지는 거래소만 압니다. 다른 열 명이 그만큼 넣고 나면 그 짐작도 통하지 않습니다."],["비용은 얼마인가요?","봇은 아무것도 받지 않습니다. 거래를 처리하는 수수료를 AnomaPay가 받습니다. 보통 몇 센트입니다. 가격이 시장보다 조금 나쁠 수도 있습니다. 둘 다 승인하기 전에 앱에 나옵니다."],["거래는 얼마나 걸리나요?",'1분쯤 걸립니다. 진짜 돈으로 입금하고 거래했을 때 체인에 올라가기까지 그만큼 걸렸습니다. Anoma의 문서는 단순한 송금에 <a href="https://docs.anoma.net/transfers" rel="noopener" target="_blank">60초쯤</a>, 새 버전 소개 글은 <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">보통 13초</a>라고 합니다. 누가 했는지 가리는 데 드는 시간입니다. 그래서 남보다 먼저 사는 용도로는 맞지 않습니다. 앱을 닫아도 되고, 끝나면 봇이 알려 줍니다.'],["주식 토큰은 진짜 주식인가요?",'주식 그 자체는 아니고, 갖게 되는 것은 토큰입니다. <a href="https://anoma.net/blog/introducing-tokenized-stocks-on-anomapay" rel="noopener" target="_blank">Anoma의 설명</a>으로는 토큰마다 진짜 주식 한 주를 수탁 기관이 보관합니다. 샌디스크만 토큰 하나가 여덟 주입니다.']]],["안전",[["봇 서버가 왜 내 잔고를 보나요?","먼저 알려 주려면 볼 수밖에 없습니다. 봇 서버는 보기 전용 열쇠만 받고, 돈을 움직이는 열쇠는 받지 않습니다. 그것도 싫으면 싫다고 하세요. 그러면 아무 열쇠도 받지 않고 주문만 받습니다. 봇 없이 브라우저에서 앱만 써도 됩니다. 거래하기 전의 경고는 폰이 스스로 계산하고, 텔레그램도 봇 서버도 아무것도 모릅니다. 봇을 직접 돌릴 수도 있습니다. 봇에게 /forget을 보내면 나에 대해 아는 것을 모두 지웁니다."],["폰을 잃어버리면요?","24개 단어가 있으면 새 폰에서 전부 되찾습니다. 단어가 없으면 봇도, 만든 사람도 되찾아 줄 수 없습니다. 주운 사람이 열지 못하도록, 앱을 지문이나 얼굴로 잠가 둘 수 있습니다."],["봇이 사라지면요?","돈은 봇이 아니라 AnomaPay 안에 있습니다. 24개 단어가 있으면 봇 없이도 아무 브라우저에서나 같은 계좌를 엽니다. 단어가 없으면 돈을 꺼낼 수 없습니다. 폰에 있는 열쇠는 봇의 주소에서 연 화면만 꺼낼 수 있기 때문입니다. 그래서 앱은 단어를 적어 둔 다음에야 입금 주소를 보여 줍니다."],["AnomaPay가 멈추면요?",'다시 돌 때까지는 여기서 거래하거나 돈을 뺄 수 없습니다. <a href="https://docs.anoma.net/anoma-pay-protocol-adapter" rel="noopener" target="_blank">Anoma의 설명</a>으로는 누구나 그 서버를 직접 돌릴 수 있지만, 이 앱에는 그런 기능이 없습니다. 2026년 11월에는 고장을 고치는 동안 돈을 지키려고 <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">한동안 계좌를 멈춘 일</a>이 있었습니다. 기다릴 수 있는 돈만 넣으세요.'],["큰돈을 넣어도 되나요?",`아니요. 새로 만든 것이고 보안 감사를 받지 않았습니다. ${jt.ko} 그러니 아주 적은 돈으로 시작하세요.`]]]]},end:{head:"볼 테면 보라고 하세요.",sub:"거래는 누구에게나 보입니다. 누군지는 안 보입니다.",unofficial:"비공식 오픈소스입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 봇은 아무것도 받지 않습니다. 거래를 처리하는 값으로 AnomaPay가 몇 센트를 받습니다. 만 18세 이상이 개인 용도로만 쓸 수 있습니다.",entry:"BNB Chain Privacy Hackathon, AnomaPay 트랙 출품작입니다.",licence:"MIT 라이선스",others:"오픈소스 라이선스"}},he={en:Pp,ko:Mp},dn=(e,t)=>{const n=ot(e.symbol,t);return io(e.amount,n,Se(n))},xn=(e,t)=>{const n=o=>o.length>18?o:o.replaceAll(" "," ");return e.slice(0,3).map(o=>n(dn(o,t))).join(" + ")+(e.length>3?he[t].look.andMore(e.length-3):"")},oc=(e,t)=>{const n=e.split(" ");return`${[...n.slice(0,-1),""].join(" ")}<span class="whole">${n.at(-1)}${Pe(t,15)}</span>`},sc=e=>`<span class="whole">${Rt(e)}</span>`,Gs=(e,t)=>`<a href="${nd(e)}" rel="noopener noreferrer" target="_blank">${oc(t,"out")}</a>`;function bn(e){const t=he[e].look,n=`0.0621 ${Se(ot("TSLAB",e))}`;return{title:t.example.title,text:t.example.text(`<button type="button" class="linky" id="tryit">${oc(t.example.link,"up")}</button>`),heads:[t.ordinary,t.here],rows:[{label:t.holds,lines:[Mn.got,n,"72 USDT"].map(o=>({text:o}))},{label:t.result,lines:[{text:"+4.2%"}],sum:!0},{label:t.in,lines:[{text:"100 USDT"}],left:t.into("100 USDT")},{label:t.trades,lines:[{at:"18:42",text:`${Mn.paid} → ${Mn.got}`},{at:"09:15",text:`25 USDT → ${n}`}]}],notes:[`<p>${t.ordinaryNote}</p><p class="small">${t.copy}</p>`,`<p>${t.hereNote}</p>`]}}const Nt=4;function Op(e,t){const n=he[e].look,o=t.trades.length>Nt?[{text:n.more(t.trades.length-Nt)}]:[];return{...bn(e),title:n.own.title,text:n.own.text,rows:[{label:n.holds,lines:t.holds.filter(s=>s.amount>0).map(s=>({text:dn(s,e)}))},{label:n.result,lines:[{text:t.change}],sum:!0},{label:n.in,lines:[{text:`${Ue(t.came)} USDT`}],left:n.into(`${Ue(t.came)} USDT`)},{label:n.trades,lines:[...t.trades.slice(0,Nt).map(s=>({at:s.at,text:`${dn(s.paid,e)} → ${dn(s.got,e)}`})),...o]}]}}const Ip=()=>Intl.DateTimeFormat().resolvedOptions().timeZone,Ep=(e,t)=>Fr(e,Date.now()).year?Ht(t,{year:"numeric",month:"short",day:"numeric"}).format(e):Vo(e,Ip(),t);function ac(e,t,n,o){const s=c=>(c.symbol===J&&Object.keys(t).length?1:t[c.symbol]??0)*c.amount,a=[...e.holds].sort((c,l)=>s(l)-s(c)),r=a.reduce((c,l)=>c+s(l),0),i=a.slice(0,Nt).map(c=>({text:dn(c,o)}));return a.length>Nt&&i.push({text:n.more(a.length-Nt)}),[{label:n.holds,lines:i.length?i:[{text:n.none}]},...r>=.01?[{label:n.worth,lines:[{text:n.atLeast(yt.dollars(r))}],sum:!0}]:[]]}function Qa(e,t,n,o,s=!1){const a=he[e].look,{past:r,sent:i}=n;if(i===0&&!n.holds.length)return rc(e,a.never.title,a.never.text(sc(t)));const c=r?.since===void 0?void 0:Ht(e,{year:"numeric",month:"long"}).format(r.since),l=r?a.found.facts(c,i,r.did.length>0):s?a.found.reading:i===void 0?a.found.program:a.found.present,d=(h,M,k)=>h?h.length?h.map(L=>({at:Ep(L.at,e),text:M(L)})):[{text:k}]:[{text:a.looking}];return{title:Rt(t),text:`<span class="facts">${l}</span>${a.found.source(Gs(t,a.found.link))}`,heads:[a.anyone,a.here],rows:[...ac(n,o,a,e),...r||s?[{label:a.in,lines:d(r?.came,h=>xn(h.got,e),r?.glance?a.glance:a.none),left:a.into()},{label:a.did,lines:d(r?.did,h=>h.got.length?`${xn(h.paid,e)} → ${xn(h.got,e)}`:a.gone(xn(h.paid,e)),r?.didOf?a.noneOf(r.didOf):a.none)}]:[]],notes:[`<p>${a.ordinaryNote}</p><p class="small">${a.copy}</p>`,`<p>${a.sameNote}</p>`]}}function Np(e,t,n,o){const s=he[e].look;return{title:s.pot.title,text:s.pot.text(sc(t),Gs(t,s.found.link)),heads:[s.anyone,s.nowhere],rows:[...ac(n,o,s,e).filter(a=>!a.sum),{label:s.pot.flow.name,lines:[{text:s.pot.flow.text}]}],instead:s.pot.whose,notes:[`<p>${s.pot.openNote}</p>`,`<p>${s.pot.note}</p>`]}}const rc=(e,t,n)=>({...bn(e),title:t,text:n}),Bp=(e,t)=>rc(e,he[e].look.silent.title,he[e].look.silent.text(Gs(t,he[e].look.silent.link)));function ic(e,t){const n=r=>so(he[e].paper.hidden,r),o=({lines:r,sum:i})=>r.map(c=>`<span class="open${i?" sum":""}">${c.at?`<small>${Z(c.at)}</small> `:""}${Z(c.text)}</span>`).join(""),s=r=>n(Math.min(15,Math.max(4,...r.map(i=>Math.round((i.text.length+(i.at?.length??0)*.8)*.56))))),a=(r,i,c,l)=>`<div class="answer ${r}"><h3>${i}</h3><div class="paper${r==="naked"?" naked":""}">${c.join("")}</div><div class="notes-of">${l}</div></div>`;return Ie(a("naked",t.heads[0],t.rows.map(r=>on(r.label,o(r))),t.notes[0])+a("hidden",t.heads[1],t.instead?.map(r=>on(r,n(8)))??t.rows.map(r=>on(r.label,r.left?`<span>${Z(r.left)}</span>`:s(r.lines))),t.notes[1]))}const cc=e=>Ie(`<h3>${e.title}</h3><p>${e.text}</p>`),Cp=e=>{const t=he[e].look,n=bn(e);return`
<section class="look night" id="seen">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <form class="find" id="find" role="search" autocomplete="off">
      <label class="field">${Pe("search",26)}<input id="address" type="search" maxlength="600" enterkeyhint="search" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${t.placeholder}" aria-label="${t.label}" aria-describedby="oops told"></label>
      <button class="pill" id="go">${t.go}</button>
    </form>
    <p class="oops" id="oops" aria-live="assertive" aria-atomic="true"></p>
    <div class="under small"><p id="told">${t.told}</p><button type="button" class="linky" id="pot">${t.pot.link}</button></div>
    <div class="whose" id="whose">${cc(n)}</div>
    <div class="answers" id="answers">${ic(e,n)}</div>
  </div>
</section>`},nt=Ms(Ps),Bt=(e,t)=>ot(e,t,nt.tokens.find(n=>n.symbol===e)),lc=(e,t)=>`<div class="seg eyes" id="${t}" role="group" aria-label="${he[e].eyes.view}" data-at="0">${[he[e].eyes.mine,he[e].eyes.others].map((n,o)=>`<button type="button" data-at="${o}" aria-pressed="${o===0}">${n}</button>`).join("")}</div>`,dc=(e,t)=>{const n=he[e].hero,o=`<a class="pill${t.on?" soft":""}" href="./app/">${n.app}</a>`;return`${t.on?`<a class="pill" href="${Z(t.link)}">${n.telegram}</a>`:""}${o}<a class="pill soft film" href="${Ln}AnomaEASY.mp4">${Pe("play",18)}${n.film}<small>${n.length}</small></a>`},Ln="./film/",Lp=e=>{const t=he[e].film,n=o=>`<track kind="captions" srclang="${o}" label="${t.subtitles[o]}" src="${Ln}${o}.vtt"${o===e?" default":""}>`;return`<button type="button" class="round" aria-label="${t.close}">${Pe("x",22)}</button><video controls playsinline poster="${Ln}poster.webp" src="${Ln}AnomaEASY.mp4">${n("en")}${n("ko")}</video><p class="spoken" aria-hidden="true"></p>`},hc={time:"18:42:07",...Mn},Vs=(e,t)=>{const n=he[e].paper,o=[[n.time,`${Z(t.time)} <small>${Z(t.note)}</small>`],[n.paid,Z(t.paid)],[n.got,Z(t.got)]],s=(a,r,i,c)=>({same:ol(a,n.anyone,o,r),whose:n.trader,name:i,who:c});return Ie(sl([s(n.cap,n.asOrdinary,n.here,so(n.hidden)),s(n.asOrdinary,n.cap,n.ordinary,`<span class="open">${Rt(pl)}</span>`)]))},ds=e=>Vs(e,{...hc,note:he[e].hero.example}),uc=[["mine","who"],["naked","seen"],["glass","hidden"]],Dp=(e,t)=>{const n=he[e];return`
<header class="bar-top" id="bar">
  <a class="name" href="#page">${Ts(32)}<b>AnomaEASY</b></a>
  <nav id="links" popover>${Object.keys(n.nav).map(o=>`<a href="#${o}"${uc.some(([,s])=>s===o)?' class="keyed"':""}>${n.nav[o]}</a>`).join("")}<a href="${ht}">${n.source}</a></nav>
  <button type="button" class="pill soft later" id="back">${n.hero.bar.back}${Pe("up",17)}</button>
  <a class="pill later" href="${t.on?Z(t.link):"./app/"}"><span>${t.on?n.hero.bar.telegram:n.hero.bar.app}</span></a>
  <button type="button" class="lang" id="lang" lang="${e==="ko"?"en":"ko"}">${n.otherLang}</button>
  <button type="button" class="round" id="menu" popovertarget="links" aria-label="${n.menu}">${Pe("menu",24)}</button>
</header>`},jp=["meme","stock","coin"],pc=e=>jp.map(t=>({kind:t,coins:pn(nt,t,e)})),mc=e=>pc(e).reduce((t,{coins:n})=>t+n.length,0),Up=e=>{const t=he[e].shelf,n={meme:t.memes,stock:t.stocks,coin:t.coins},o=pc(e).map(({kind:s,coins:a})=>`<h3>${n[s]}<small>${a.length}</small></h3><div class="row">${a.map(r=>`<button type="button" data-coin="${Z(r.symbol)}">${Un(r.emoji)}<span>${Z(Se(r))}</span></button>`).join("")}</div>`);return`<div class="shelf" id="shelf" popover role="dialog" aria-labelledby="shelfhead"><div class="shelf-top"><h2 id="shelfhead">${t.head(mc(e))}</h2><button type="button" class="round" popovertarget="shelf" popovertargetaction="hide" aria-label="${t.close}">${Pe("x",22)}</button></div><p>${t.sub}</p>${o.join("")}</div>`},hs=e=>e.split(". ").map((t,n,o)=>`<span>${t}${n<o.length-1?".":""}</span>`).join(" "),_t=e=>`<h2>${e.split("<br>").map((t,n,o)=>o.length>1?`<span>${t}</span>`:t).join(" ")}</h2>`,Wp=(e,t)=>{const n=he[e],[o,s,a]=n.hero.two,r=Bt("PEPE",e).emoji;return`
<div class="hero">
  <div class="sides">
  <div class="out">
    <div class="say-it">
      ${el(`${n.hero.one}<br>${o}<span class="mine secret">${s}</span>${a}`)}
      <p class="lead what">${hs(n.hero.what)}</p>
      <div class="sametrade">${ds(e)}<p class="told"><b>${n.hero.out}</b></p></div>
      <p class="lead">${hs(n.hero.sub)} <button type="button" class="all" popovertarget="shelf">${n.hero.all(mc(e))}${Pe("chev",17)}</button></p>
      <div class="begin"><div class="ways">${dc(e,t)}</div>${t.on?"":`<p class="small sub note">${n.hero.soon}</p>`}</div>
    </div>
    <div class="slot">
      <p class="told"><b id="outcap">${n.hero.out}</b><small class="small sub" id="outnote"></small></p>
      <div class="slips" id="slips">${ds(e)}</div>
    </div>
  </div>
  <div class="in" id="in">
    <div class="wall" aria-hidden="true">${Un(r)}</div>
    <div class="coins" aria-hidden="true">${["TSLAB","WBNB"].map(i=>Un(Bt(i,e).emoji)).join("")}</div>
    <div class="in-top"><p class="own" id="own">${n.hero.own}</p>${lc(e,"eyes")}</div>
    <section class="chat" id="try" aria-label="${n.chat.label}">
      <div class="chat-top">${Ts(38)}<span><b>AnomaEASY</b><small id="prices">${n.chat.prices.none}</small></span><button type="button" class="round" id="again" aria-label="${n.chat.again}" title="${n.chat.again}">${Pe("again",20)}</button></div>
      <div class="log" id="log" role="log" aria-live="off"><noscript><p class="m bot">The bot in this window needs JavaScript. Everything else on this page can be read without it.</p><p class="m bot" lang="ko">이 채팅창은 자바스크립트를 켜야 움직입니다.</p></noscript><p class="m bot late">The bot in this window has not started yet. The connection may be slow, or this browser too old: on an iPhone it takes iOS 16.4 or later. Everything else on this page can be read without it.</p><p class="m bot late" lang="ko">이 채팅창이 아직 열리지 않았습니다. 인터넷이 느리거나 브라우저가 오래된 것일 수 있습니다. 아이폰은 iOS 16.4 이상이어야 합니다.</p></div>
      <p class="guide" id="guide" aria-live="off"></p>
      <div class="chips" id="chips"></div>
      <form id="ask" autocomplete="off"><input id="line" type="text" maxlength="200" enterkeyhint="send" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${n.chat.placeholder}" aria-label="${n.chat.placeholder}"><button aria-label="${n.chat.send}">${Pe("up",20)}</button></form>
    </section>
    ${t.on?`<p class="small real">${n.hero.real}</p>`:""}
  </div>
  </div>
</div>
<ul class="key">${uc.map(([i,c])=>`<li><a class="${i}" href="#${c}">${n.key[i]}${Pe("down",18)}</a></li>`).join("")}</ul>
${Up(e)}`},us=[0,1,2,3,5,7,10,14,20],no=6,Fp=3*1440,Rp=28*864e5,Ft=[1,2,5,10,25],Hp={people:[28,17,9,4,0],days:[10,16.5,1/0,1/0,1/0],cash:1837,now:!1};function fc(e=[]){const t=hd(e,Ft,[]);return t?{people:t,days:Ft.map(n=>Qr(Te,e,{symbol:J,amount:n},[])),cash:e.at(-1).there[J],now:!0}:Hp}const _p=[["0","#63dcff"],[".24","#c4fc50"],[".42","#ff7f6a"],[".56","#2b2b2f"],[".76","#8c7bff"],["1","#59c8ff"]].map(([e,t])=>`<stop offset="${e}" stop-color="${t}"/>`).join(""),Yp=[["0","#85858e"],[".34","#38383d"],[".72","#17171a"],["1","#0b0b0c"]].map(([e,t])=>`<stop offset="${e}" stop-color="${t}"/>`).join("");function qp(e){const t=e+1,n=Math.min(19,92/Math.sqrt(t)),o=Math.floor(t*.42),s=i=>{const c=n*Math.sqrt(i+.5)-(t===1?n*.7:0),l=i*2.399963;return`style="transform:translate(${(c*Math.cos(l)).toFixed(1)}px,${(c*Math.sin(l)).toFixed(1)}px)" r="${(n*.6).toFixed(2)}"`},a=[...Array.from({length:t-1},(i,c)=>`<circle ${s(c<o?c:c+1)}/>`),`<circle class="you" ${s(o)}/>`],r=[36,67,98].map(i=>`<circle r="${i}"/>`).join("");return`<svg viewBox="-100 -100 200 200" aria-hidden="true"><linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">${_p}</linearGradient><radialGradient id="lit" cx=".5" cy="0" r=".8">${Yp}</radialGradient><g class="rings">${r}</g><g class="all" stroke="url(#rim)" stroke-width="${(n*.075).toFixed(2)}">${a.join("")}</g></svg>`}function bc(e,t){const n=he[e].hide,o=us[t],{level:s}=vs(Fp,o);return{level:s,since:Ie(n.since(o)),say:Ie(`<p class="level" data-level="${s}">${$n[e].eye.level[s]}</p><p>${n.says(o)}</p>`),dots:Ie(n.dots(o)),crowd:qp(o)}}function yc(e,t){const n=he[e].hide,{people:o,days:s,cash:a,now:r}=fc(t),i=Ft.map((h,M)=>({amount:h,others:o[M],level:vs(Rp/6e4,o[M]).level})),c=i.map(({amount:h,others:M})=>`${h} ${J}: ${n.people(M)}`).join(". "),l=new Map(Ft.flatMap((h,M)=>s[M]!==void 0&&s[M]<=Dt?[[fe[e].span(s[M]),`${h} ${J}`]]:[])),d=l.size||s[0]!==void 0?[...l].map(([h,M])=>[M,h]):void 0;return Ie(`<h3>${r?n.today:n.then}</h3>${nl(i,c)}<p class="pace">${n.pace(d)}</p><p class="small sub">${(r?n.counted:n.older)(Math.round(a).toLocaleString("en-US"))}</p>`)}const zp=e=>[...new Set(e)].map(t=>`<div>${t}</div>`).join(""),Bo=(e,t,n)=>`<div class="place"><div id="${e}">${t}</div><div class="room" aria-hidden="true">${zp(n)}</div></div>`,Kp=e=>{const t=he[e].hide,n=us.map((s,a)=>bc(e,a)),o=n[no];return`
<section class="hide" id="hidden">
  <div class="wrap split">
    <div class="ask-it">
      ${_t(t.head)}
      <p class="lead">${t.sub}</p>
      <div class="panel">
        <label for="others">${Bo("since",o.since,n.map(s=>s.since))}</label>
        <input type="range" id="others" min="0" max="${us.length-1}" step="1" value="${no}" aria-label="${t.slider}" aria-valuetext="${wn(o.since)}">
        <div class="ends small sub" aria-hidden="true"><span>${t.ends[0]}</span><span>${t.ends[1]}</span></div>
        <div class="verdict"><p class="sub">${t.ask}</p>${Bo("verdict",o.say,n.map(s=>s.say))}<div class="how-well" aria-hidden="true"><small class="sub">${t.meter}</small><div class="meter" id="meter" data-level="${o.level}"><i></i><i></i><i></i></div></div></div>
      </div>
      <div class="worst"><h3>${t.worst($n[e].eye.level.easy.replace(/\.$/,""))}</h3><p>${t.worstSub}</p></div>
      <p class="small sub">${t.rule}</p>
    </div>
    <div class="crowd-side">
      ${lc(e,"crowdeyes")}
      <div class="crowd-dots" id="crowd">${o.crowd}</div>
      <div class="place tells"><p class="which">${t.find}</p><div class="sub">${Bo("dots",o.dots,n.map(s=>s.dots))}</div></div>
      <div class="today" id="today">${yc(e)}</div>
    </div>
  </div>
</section>`},Gp=["open","deposit","approve","others"],Xa={width:340,height:362},Vp=e=>{const t=he[e].steps,n=(o,s)=>`<picture><source srcset="./shots/${e}-${o}-dark.webp" media="(prefers-color-scheme: dark)"><img src="./shots/${e}-${o}.webp" width="${Xa.width}" height="${Xa.height}" loading="lazy" decoding="async" alt="${Z(s)}"></picture>`;return`
<section class="steps" id="how">
  <div class="wrap"><div class="two">${_t(t.head)}<p class="lead">${t.sub}</p></div></div>
  <ol class="pieces wrap">${t.list.map(([o,s],a)=>`<li><div><h3><i aria-hidden="true">${a+1}</i>${o}</h3><p>${s}</p></div>${n(Gp[a],t.alt[a])}</li>`).join("")}</ol>
  <div class="wrap"><p class="care">${Pe("alert",24)}<span>${hs(t.care)}</span></p></div>
</section>`},Qp=e=>{const t=he[e].who,n=so(he[e].paper.hidden,7),o=r=>r==="#"?n:r,s=(r,i)=>`<a href="${ht}/${r}" rel="noopener" target="_blank">${i}${Pe("out",15)}</a>`,a=`<div class="cards">
      <div class="proof"><h3>${t.prove}</h3><p>${t.proveSub}</p><p>${s("blob/HEAD/scripts/prove-server.ts",t.proof.test)}${s("actions/workflows/checks.yml",t.proof.runs)}</p></div>
      <div class="cases"><h3>${t.cases.head}</h3><dl>${t.cases.list.map(([r,i])=>`<div><dt>${r}</dt><dd>${i}</dd></div>`).join("")}</dl><p>${t.cases.end}</p></div>
    </div>`;return`
<section class="who" id="who">
  <div class="wrap">
    <div class="two">${_t(t.head)}<p class="lead">${t.sub}</p></div>
    ${a}
    <table><thead><tr><td><small>${t.sees}</small></td>${t.cols.map(r=>`<th scope="col">${r}</th>`).join("")}</tr></thead>
    <tbody>${t.rows.map(([r,i,...c],l)=>`<tr><th scope="row">${r}<small>${i}</small><small class="spend">${t.cols[3]}: <b>${c[3]}</b></small></th>${c.map((d,h)=>`<td>${l===0&&h===3?`<b class="mine">${d}</b>`:o(d)}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <details class="asked" id="broken"><summary>${t.broken.head}${Pe("plus",22)}</summary><dl>${t.broken.list.map(([r,i])=>`<div><dt>${r}</dt><dd>${i}</dd></div>`).join("")}</dl></details>
    <details class="asked" id="keeps"><summary>${t.keepsHead}${Pe("plus",22)}</summary><p>${t.keeps}</p></details>
  </div>
</section>`},wc={symbol:"PEPE",pct:pi.stopLossPct+2},gc=(e,t)=>{const n=he[e].first;return Ie(t?n.fall(Z(Se(Bt(t.symbol,e))),t.pct):n.chat)+Pe("up",18)},Xp=e=>{const t=he[e].first,n=$n[e],o=[[t.now,n.stop(Bt("PEPE",e),-11.4,10,8.86,10)],[t.yesterday("14:26"),n.alertHit(Bt("TSLAB",e),440,440.6,4.6)],[t.yesterday("09:14"),n.planDue(Bt("WBNB",e),5,n.when({every:"day",hour:9,minute:0}),871.2)]],s=a=>a.split(/\n\n+/).slice(0,2).join(`
`);return`<div class="phone"><div>
      <p class="clock" aria-hidden="true">${Pe("lock",20)}<time>03:12</time></p>
      <ul class="notes">${o.map(([a,r])=>`<li><span class="who-says">${Ts(20)}AnomaEASY<time>${a}</time></span><p>${tc(s(r),he[e].paper)}</p></li>`).join("")}</ul>
    </div></div>`},Jp=e=>{const t=he[e].first;return`
<section class="first">
  <div class="wrap split">
    <div class="says">${_t(t.head)}<p class="lead">${t.sub}</p><button type="button" class="pill" id="fall">${gc(e,wc)}</button><p class="small">${t.note}</p></div>
    ${Xp(e)}
  </div>
</section>`},$c=(e,t)=>{const n=he[e].limits,{people:o,now:s}=fc(t);return Ie((s?n.few:n.fewThen)(o[Ft.indexOf(1)],o[Ft.indexOf(10)]))},Zp=e=>{const t=he[e].limits;return`
<section class="limits" id="limits">
  <div class="wrap">
    ${_t(t.head)}
    <dl>${t.list.map(([n,o])=>`<div><dt>${n}</dt><dd>${o.replace("#",`<span id="few">${$c(e)}</span>`)}</dd></div>`).join("")}</dl>
  </div>
</section>`},em=e=>{const t=he[e].ask;return`
<section class="questions" id="questions">
  <div class="wrap split">
    <div>${_t(t.head)}${Un("?")}</div>
    <div>${t.list.map(([n,o],s)=>`<h3>${n}</h3>${o.map(([a,r],i)=>`<details class="asked"${s+i?"":" open"}><summary>${a}${Pe("plus",22)}</summary><p>${r}</p></details>`).join("")}`).join("")}
      <h3>${t.not}</h3><button type="button" class="else" id="askbot">${t.bot}${Pe("up",20)}</button><a class="else" href="${ht}/issues" rel="noopener" target="_blank">${t.else}${Pe("out",20)}</a></div>
  </div>
</section>`},tm=(e,t)=>{const n=he[e];return`
<footer class="end night">
  <div class="wrap">
    <h2>${n.end.head}</h2>
    <div class="last"><div><p class="lead">${n.end.sub}</p><div class="ways">${dc(e,t)}</div></div>${Vs(e,{...hc,note:""})}</div>
    <div class="fine small"><p>${n.end.unofficial} ${n.end.entry}</p><p><a href="${ht}">${n.source}</a><a href="${ht}/blob/HEAD/LICENSE">${n.end.licence}</a><a href="./licences.txt">${n.end.others}</a></p></div>
  </div>
</footer>`},nm=(e,t)=>Ie(`<a class="strip gone" id="have" href="./app/"><span>${he[e].wallet.have}</span><b>${he[e].wallet.open}${Pe("chev",16)}</b></a>`+Dp(e,t)+`<main>${Wp(e,t)}${Cp(e)}${Kp(e)}${Vp(e)}${Jp(e)}${Qp(e)}${Zp(e)}${em(e)}</main>`+tm(e,t)),Dn=new gp(nt),Ce=1,Co=e=>`<span class="t">${Ie(Z(e))}</span>`,Yt=matchMedia("(prefers-reduced-motion: reduce)");class om{made=new kp;last=new Map;example=new Set;pushed=new Map;reached=!1;get kind(){return this.example.size?"made":this.reached||this.last.size?"live":"none"}async warm(){const t=await Dn.prices(nt.tokens.map(n=>n.symbol)).catch(()=>({}));this.reached=Object.keys(t).length>0}coinAt=t=>Dn.coinAt(t);push(t,n){this.pushed.set(t,(this.pushed.get(t)??1)*n)}get told(){return Object.fromEntries([...this.last].map(([t,n])=>[t,n*(this.pushed.get(t)??1)]))}async prices(t){const n={},o=await Promise.race([Dn.prices(t).catch(()=>n),Ze(4e3).then(()=>n)]),s=await this.made.prices(t);for(const r of t)o[r]!==void 0&&!this.example.has(r)?this.last.set(r,o[r]):!this.last.has(r)&&s[r]!==void 0&&(this.example.add(r),this.last.set(r,s[r]));const{told:a}=this;return Object.fromEntries(t.flatMap(r=>a[r]===void 0?[]:[[r,a[r]]]))}}const sm=new Set(["joins","approve","need","sell","read","others"]);class am{constructor(t,n,o,s,a,r){this.at=t,this.changed=a;const i=r?.used?r:void 0;r&&(r.over=i?"handed":"gone"),this.store=i?.store??new Nd,this.prices=i?.prices??new om,this.pushed=i?.pushed??!1,this.used=i!==void 0,this.looked=i?.looked??!1,this.wished=i?.wished??!1,i&&(this.line=i.line),this.engine=new rp({store:this.store,sealer:{seal:c=>c},chain:nt,prices:this.prices,mode:"practice",crowd:o,onPage:{bot:s},oldList:()=>vl}),this.engine.see(Ce,n,Intl.DateTimeFormat().resolvedOptions().timeZone),this.engine.setLang(Ce,n);for(const c of[t.log,t.guide,t.chips])c.replaceChildren();i&&this.use()}store;prices;engine;line=Promise.resolve();waiting=0;pushed;over;last=0;typed=[];used;warned=!1;looked;early;wished;next;enough;get lang(){return this.store.user(Ce).lang??"en"}get book(){return this.store.user(Ce).practice}get rates(){return this.prices.told}async start(){this.prices.warm().then(()=>this.steady(()=>this.tell())),this.own("/start"),await this.inTurn(()=>this.answer(async()=>[...await this.engine.onStart(Ce,"practice"),...await this.anew()],!1))}async anew(){const t=[];for(const n of this.open())await this.engine.onButton(Ce,`no:${n.id}`),t.push(...await this.engine.onButton(Ce,ln(this.store.user(Ce),n)));return t}stop(){this.over="gone"}async say(t){const n=t.trim();if(!n)return;const o=this.own(n);await this.inTurn(()=>this.answer(async()=>{const s=await this.engine.onText(Ce,n,this.typed.push(o)-1);for(const{wipe:a,wipeAlso:r=[]}of s)if(a)for(const i of[o,...r.map(c=>this.typed[c])])i?.remove();return s}))}async pick(t){this.own(Se(ot(t,this.lang))),await this.inTurn(()=>this.answer(async()=>(await this.engine.onButton(Ce,`buy:c:${t}`)).map(n=>({...n,edit:!1}))))}get falls(){if(!(this.pushed||this.store.user(Ce).rules.stopLossPct===null))return this.canFall()??wc}async drop(){const t=this.canFall();if(t)return this.push(t);if(!this.falls)return;const n=this.wished&&this.waiting>0;if(this.wished=!0,!n&&!this.open().length)return this.say(he[this.lang].chat.first[0]);this.steady(()=>this.suggest(!1))}others(){this.looked=!0,this.steady(()=>this.suggest(!1))}async tick(){this.waiting||await this.inTurn(()=>this.look())}inTurn(t){return this.waiting++,this.line=this.line.then(()=>this.over==="gone"?void 0:t()).catch(n=>console.error(n)).finally(()=>this.waiting--)}async look(){const t=await this.engine.tick().catch(o=>(console.error(o),[]));if(this.over||!t.length)return;const n=this.steady(()=>t.map(({reply:o,told:s})=>{const{text:a,explains:r}=jd(this.store.user(Ce),o.text);r&&this.store.update(Ce,c=>c.coverTold=!0);const i=this.put({...o,text:a});return s(),i}));this.after(!1,n)}use(){this.used=!0;for(const t of[this.at.log,this.at.guide])t.ariaLive="polite"}own(t){t!=="/start"&&this.use();const n=document.createElement("div");return n.className="m me come",n.innerHTML=Co(t),this.show(this.add(n)),n}aside(t){const n=document.createElement("p");return n.className="aside come",n.innerHTML=Co(t),this.add(n)}add(t){const{log:n}=this.at;for(n.append(t);n.children.length>60;)n.firstElementChild.remove();return t}steady(t){const{log:n}=this.at,o=n.scrollTop,s=t();return n.scrollTop<o&&(n.scrollTop=o),s}show(t){const{log:n}=this.at,o=n.children.length<3,s=t.offsetHeight>n.clientHeight-80&&!t.querySelector(".go");n.scrollTo({top:o?0:s?t.offsetTop-n.offsetTop-26:n.scrollHeight,behavior:o||Yt.matches?"instant":"smooth"})}swap(t,n){const o=t.contains(document.activeElement),s=n();o&&s.querySelector("button")?.focus({preventScroll:!0})}async answer(t,n=!0,o){const s=document.createElement("div");!o&&n&&(s.className="m bot typing",s.setAttribute("aria-label",he[this.lang].chat.typing),s.innerHTML="<i></i><i></i><i></i>",this.show(this.add(s)));let a=[];try{[a]=await Promise.all([t(),n?Ze(o?160:420):void 0])}catch(r){console.error(r),a=[{text:he[this.lang].chat.failed}]}if(this.over)return s.remove();this.after(!0,this.steady(()=>(s.remove(),a.map(r=>this.put({...r,text:kr(r.text)},r.replaces?this.message(this.store.order(r.replaces)?.messageId):r.edit?o:void 0)))))}message(t){return this.at.log.querySelector(`[data-id="${t}"]`)??void 0}put(t,n){const o=document.createElement("div");o.className="msg come",o.dataset.id=n?.dataset.id??String(++this.last),t.card&&(this.store.updateOrder(t.card,a=>a.messageId=Number(o.dataset.id)),this.early=t.buttons?.flat().find(a=>a.data===S.othersJoin(t.card))?.text);const s=document.createElement("div");s.className="m bot",s.innerHTML=tc(t.text,he[this.lang].paper,!0);for(const a of s.querySelectorAll(".veil"))a.onclick=()=>nc(s);for(const a of s.querySelectorAll(".say"))a.onclick=()=>void this.say(a.dataset.say);return o.append(s),t.buttons?.length&&o.append(this.keys(t.buttons,o)),n?.isConnected?(this.swap(n,()=>(n.replaceWith(o),o)),o):this.add(o)}keys(t,n){const o=document.createElement("div");o.className="keys";for(const s of t){const a=document.createElement("div");for(const r of s){const i=document.createElement("button");i.type="button",i.className=vp[r.style??"plain"],i.innerHTML=Co(r.text),i.onclick=()=>{o.dataset.pressed||(o.dataset.pressed="1",this.use(),i.classList.add("pressed"),this.inTurn(()=>this.answer(()=>this.engine.onButton(Ce,r.data??"menu"),!0,n)).then(()=>{delete o.dataset.pressed,i.classList.remove("pressed")}))},a.append(i)}o.append(a)}return o}after(t,n){this.steady(()=>(this.suggest(t),this.tell()));const o=n.find(a=>a.isConnected&&(!a.nextElementSibling||a.nextElementSibling.matches(".aside")));if(o&&this.show(o),this.changed(),!this.wished||this.open().length)return;this.wished=!1;const s=this.canFall();s&&Ze(1600).then(()=>this.push(s))}tell(){if(this.over)return;const t=he[this.lang].chat,{kind:n}=this.prices;this.at.prices.innerHTML=Ie(t.prices[n]),!(n!=="made"||this.warned)&&(this.warned=!0,this.aside(t.madeUp))}open(){return this.store.pending(Ce).filter(t=>t.expiresAt>Date.now())}step(){const t=this.open().at(-1);return t?this.wished?"need":t.side==="sell"?"read":this.early?"joins":"approve":wt(this.book?.trail??[])?this.pushed&&this.book?.positions.some(n=>n.alerted)?"sell":this.looked?this.canFall()?"fall":"look":"others":"order"}suggest(t){const n=he[this.lang].chat,{chips:o,guide:s}=this.at,a=this.step();t&&a===this.next&&(this.enough=a),this.next=a;const r=a===this.enough?void 0:a,i=r?`<span class="t">${Ie(r==="joins"?n.guide.joins(this.early):n.guide[r])}</span>`:"";s.innerHTML=r==="look"?`<a href="#seen">${i}${Pe("down",17)}</a>`:r&&sm.has(r)?i+Pe("up",17):i;const c=(h,M,k="")=>{const L=document.createElement("button");return L.type="button",L.innerHTML=Ie(Z(h)),L.className=k,L.onclick=M,L},l=h=>c(h,()=>void this.say(h)),d=this.canFall();this.swap(o,()=>{const h=(wt(this.book?.trail??[])?this.pushed?n.fallen:n.traded:n.first).map(l);return d&&h.unshift(c(n.fall(this.nameOf(d),d.pct),()=>void this.push(d),"special")),(r==="order"||r==="fall")&&h[0]?.classList.add("now"),o.replaceChildren(...h),o}),o.scrollLeft=0}nameOf(t){return Se(ot(t.symbol,this.lang))}canFall(){if(this.pushed)return;const t=this.store.user(Ce),n=[...t.practice?.positions??[]].reverse().find(o=>!o.alerted&&o.cost>0);if(!(!n||t.rules.stopLossPct===null))return{symbol:n.symbol,pct:Math.round(t.rules.stopLossPct+2)}}push(t){return this.inTurn(async()=>{const n=this.book?.positions.find(s=>s.symbol===t.symbol),o=(await this.prices.prices([t.symbol]))[t.symbol];this.over||this.pushed||!n||o===void 0||(this.pushed=!0,this.prices.push(t.symbol,(1-t.pct/100)*n.cost/(n.amount*o)),this.after(!0,[this.aside(he[this.lang].chat.fell(this.nameOf(t),t.pct))]),await Ze(700),this.over||await this.look())})}}const rm={USDT:.1,USDC:.1,USD1:.1,USDe:.1,WBNB:2e-4},im=e=>$t(e.symbol)||e.amount>0&&e.amount>=(rm[e.symbol]??0),Ja=6,st=3,cm=3,lm=15921452,dm=64,hm=8,en=e=>`0x${e.toString(16)}`,ps=(e,t,n)=>({method:"eth_call",params:[{to:sn,data:Lr([[sn,Br],[sn,Bl+qe(e)],...t.map(o=>Cr(o.address,e))])},n==="latest"?n:en(n)]});function ms(e,t){const{block:n,said:o}=Dr(e,t.length+2),[s=0n,a=0n,...r]=o.map(i=>BigInt(`0x${i||0}`));return{block:n,at:Number(s)*1e3,units:new Map(t.map((i,c)=>[i,(r[c]??0n)+(i.symbol==="WBNB"?a:0n)]))}}function kc(e){const t=n=>e.filter(o=>o.gave===n&&im(o.leg)).map(o=>o.leg);return{paid:t(!0),got:t(!1)}}const Za=(e,t)=>kc([...t.units].flatMap(([n,o])=>{const s=o-(e.units.get(n)??o);return s?[{gave:s<0n,leg:{symbol:n.symbol,amount:Lt(s<0n?-s:s,n)}}]:[]}));function um({from:e,to:t},n,o){const[s,a]=[Math.log(o-t+1),Math.log(o-e+1)],r=new Set([Math.floor((e+t)/2)]);for(let i=1;i<n;i++){const c=o+1-Math.round(Math.exp(s+(a-s)*i/n));c>e&&c<t&&r.add(c)}return[...r].sort((i,c)=>c-i)}async function Lo(e,t,{differ:n,look:o,keep:s,many:a,fine:r}){const i=c=>s(c.filter(l=>n(l.was,l.is)).sort((l,d)=>d.to-l.to));for(let c=i(e);;){const l=c.filter(k=>k.to-k.from>r);if(!l.length)return c;const d=l.map(k=>({s:k,blocks:um(k,Math.ceil(a/l.length),t)})),h=await o(d.flatMap(k=>k.blocks)),M=d.flatMap(({s:k,blocks:L})=>{let q={block:k.to,so:k.is};return[...L.map(_=>({block:_,so:h.shift()})),{block:k.from,so:k.was}].map(_=>{const X={from:_.block,to:q.block,was:_.so,is:q.so};return q=_,X})});c=i([...c.filter(k=>!l.includes(k)),...M])}}const hn=e=>String(e).toLowerCase(),tn=e=>BigInt(String(e??0));function pm(e,t){if(!/^\$?([A-Za-z\d-]{1,12}|[\p{Script=Han}\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}\d]{1,12})$/u.test(e))return;const n=o=>o.replace("$","").toLowerCase();return["BNB",...t.tokens.map(o=>o.symbol)].some(o=>n(o)===n(e))?void 0:e}function mm(e){const t=String(e).slice(2),[n,o]=t.length>64?[128,Number(BigInt(`0x${t.slice(64,128)}`))*2]:[0,64],s=(t.slice(n,n+Math.min(o,200)).match(/../g)??[]).map(a=>parseInt(a,16));return new TextDecoder().decode(Uint8Array.from(s)).replace(/\0+$/,"")}function fm(e,t,n){const{timestamp:o,transactions:s}=e,a=s.filter(r=>hn(r.from)===t).reverse();return a.map(r=>({block:n,at:Number(o)*1e3,hash:String(r.hash),to:hn(r.to),value:tn(r.value),alone:a.length===1}))}async function bm(e,t,n,o,s){const a=n.block,r=(p,j)=>p!==j,i=new Map([[0,0],[a,o]]),c=async p=>{const j=(await s(p.map(A=>({method:"eth_getTransactionCount",params:[e,en(A)]})))).map(Number);return p.forEach((A,E)=>i.set(A,j[E])),j},l=await Lo([{from:0,to:a,was:0,is:o}],a,{differ:r,look:c,keep:p=>p.slice(0,Ja),many:42,fine:1}),d=new Map,h=async p=>{const j=w=>({method:"eth_call",params:[{to:p,data:w},"latest"]}),[A,E]=await s([j("0x95d89b41"),j("0x313ce567")]).catch(()=>[]);return Number(E)<=36?{name:pm(mm(A),t),decimals:Number(E)}:{decimals:0}};async function M(p){if(!p.length)return[];const j=await s(p.flatMap(A=>[{method:"eth_getTransactionReceipt",params:[A.hash]},...[A.block-1,A.block].map(E=>({method:"eth_getBalance",params:[e,en(E)]}))]));return Promise.all(p.map(async({at:A,to:E,value:w,alone:P},C)=>{const[b,m,I]=j.slice(3*C);if(Number(b.status)!==1)return{at:A,paid:[],got:[]};const N=new Map;for(const{address:z,topics:y,data:F}of b.logs){if(y[0]!==Nr||!/^0x[\da-f]{64}$/i.test(F))continue;const[Q,oe]=[1,2].map(W=>`0x${hn(y[W]).slice(26)}`),g=(oe===e?1n:0n)-(Q===e?1n:0n);N.set(hn(z),(N.get(hn(z))??0n)+g*BigInt(F))}const G=t.tokens.find(z=>z.symbol==="WBNB").address.toLowerCase();E!==G&&N.set(G,(N.get(G)??0n)-w+(P?tn(I)-tn(m)+w+tn(b.gasUsed)*tn(b.effectiveGasPrice):0n));const ne=z=>t.tokens.find(y=>y.address.toLowerCase()===z),x=[...N].filter(([,z])=>z!==0n),O=x.flatMap(([z,y])=>{const F=ne(z);return F?[{gave:y<0n,leg:{symbol:F.symbol,amount:Lt(y<0n?-y:y,F)}}]:[]}),D=[!0,!1].flatMap(z=>x.filter(([y,F])=>!ne(y)&&F<0n===z).map(async([y,F],Q)=>{const{name:oe,decimals:g}=Q<cm?await(d.get(y)??d.set(y,h(y)).get(y)):{name:void 0,decimals:0},W=Lt(z?-F:F,{decimals:g});return{gave:z,leg:oe&&W<1e15?{symbol:oe,amount:W}:{symbol:y,amount:0}}}));return{at:A,...kc([...O,...await Promise.all(D)])}}))}async function k(){const p=[];let j=0;for(const A of[l.slice(0,st),l.slice(st)]){if(!A.length||p.filter(P=>P.paid.length).length>=st)break;const w=(await s(A.map(P=>({method:"eth_getBlockByNumber",params:[en(P.to),!0]})))).flatMap((P,C)=>fm(P,e,A[C].to)).slice(0,Ja);p.push(...await M(w)),j+=w.length}return{read:j,deeds:p}}async function L(){const p=new Map;for(const[Y,G]of i){const ne=p.get(G)??{from:Y,to:Y};p.set(G,{from:Math.min(ne.from,Y),to:Math.max(ne.to,Y)})}const j=[...p.values()].map(Y=>({...Y,from:Math.max(Y.from,lm)})).filter(Y=>Y.to>Y.from).sort((Y,G)=>G.to-Y.to).slice(0,16),A=new Map([[a,n]]),E=async Y=>{const G=[...new Set(Y.flatMap(ne=>[ne.to,ne.from]))].filter(ne=>!A.has(ne));return G.length&&(await s(G.map(ne=>ps(e,t.tokens,ne)))).forEach((ne,x)=>A.set(G[x],ms(ne,t.tokens))),Y.map(({from:ne,to:x})=>({from:ne,to:x,was:A.get(ne),is:A.get(x)}))},w=await E(j),P=Y=>Za(Y.was,Y.is),C=t.tokens.filter(Y=>w.map(P).some(G=>[...G.paid,...G.got].some(ne=>ne.symbol===Y.symbol)));let b=!0;const I=await Lo(w,a,{differ:(Y,G)=>Object.values(Za(Y,G)).some(ne=>ne.length>0),look:async Y=>(await s(Y.map(G=>ps(e,C,G)))).map(G=>ms(G,C)),keep:Y=>{let[G,ne]=[0,0];const x=Y.filter(O=>P(O).paid.length?G++<st||ne<st:ne++<st).slice(0,hm);return b&&=x.length===Y.length,x},many:24,fine:dm}),N=(await E(I)).map(Y=>({at:Y.is.at,...P(Y)}));return b&&=N.every(Y=>[...Y.paid,...Y.got].every(G=>C.some(ne=>ne.symbol===G.symbol))),b&&=l.reduce((Y,G)=>Y+G.is-G.was,0)===o&&![...w.at(-1)?.was.units.values()??[]].some(Y=>Y>0n),{deeds:N,whole:b}}async function q(){if(!o)return;const p=[...i].sort(([P],[C])=>P-C),[j,A]=[p.findLast(([,P])=>P===0),p.find(([,P])=>P>0)];if(!j||!A)return;const[E]=await Lo([{from:j[0],to:A[0],was:j[1],is:A[1]}],a,{differ:r,look:c,keep:P=>P.slice(-1),many:12,fine:Mt});if(!E)return;const[w]=await s([{method:"eth_getBlockByNumber",params:[en(E.to),!1]}]);return Number(w.timestamp)*1e3}const[{read:_,deeds:X},{deeds:V,whole:te},B]=await Promise.all([k(),L(),q()]),v=[...X,...V].sort((p,j)=>j.at-p.at),u=v.filter(p=>p.paid.length).slice(0,st),f=v.filter(p=>!p.paid.length&&p.got.length).slice(0,st),$=B??(te?f.at(-1)?.at:void 0);return{...$!==void 0&&{since:$},did:u,came:f,..._<o&&{didOf:_},...!te&&{glance:!0}}}function ym(e){const t=Mr(e),n=/^(0x[\da-f]*|[\da-f]{64})$/i.test(t)?t:e.trim();if(!n)return{is:"nothing"};if(/(^|[^\da-z])(0x)?[\da-f]{64}([^\da-z]|$)/i.test(n))return{is:"key"};const[,o]=/(?:^|[^\da-z])(0x[\da-f]{40})(?![\da-z])/i.exec(n)??[];return o?{is:"address",address:o.toLowerCase()}:n.split(/\s+/).filter(s=>/\p{L}/u.test(s)).length>=12?{is:"words"}:/^[1-9A-HJ-NP-Za-km-z]{150,200}$/.test(t)?{is:"anomapay"}:/^0x[\da-f]*$/i.test(n)?{is:"length"}:/^[\p{L}\p{N}-]+(\.[\p{L}\p{N}-]+)+$/u.test(n)?{is:"name"}:{is:"else"}}const wm=3e4;async function gm(e){for(let t=1;;t++)try{return await e()}catch(n){if(!(n instanceof Es)||t===4)throw n;await Ze(350*t)}}async function $m(e,t,n){const o=l=>({method:l,params:[e,"latest"]}),[s,a,r]=await n([ps(e,t.tokens,"latest"),o("eth_getTransactionCount"),o("eth_getCode")]),i=ms(s,t.tokens),c=[...i.units].filter(([,l])=>l>0n).map(([l,d])=>({symbol:l.symbol,amount:Lt(d,l)}));return{now:i,found:/^0x(ef0100.*)?$/i.test(String(r))?{holds:c,sent:Number(a)}:{holds:c}}}async function km(e,t,{past:n=!0,first:o,fetchFn:s=(a,r)=>fetch(a,r)}={}){const a=e.toLowerCase();let r;for(const i of[...n?[$o]:[],...El])try{const c=L=>i===$o?gm(()=>Fo(i,L,s)):Fo(i,L,s),{found:l,now:d}=await $m(a,t,c),{sent:h,holds:M}=l;if(i!==$o||h===void 0||!h&&!M.length)return l;o?.(l);const k=await co(wm,L=>bm(a,t,d,h,async q=>(L.throwIfAborted(),c(q)))).catch(()=>{});return k?{...l,past:k}:l}catch(c){r=c}throw r}const er=nt.forwarderAddress.toLowerCase(),We=e=>document.getElementById(e);class vm{constructor(t,n,o){this.prices=t,this.tryIt=n,this.drawn=o}lang="en";shown=bn;address="";asked=0;busy=!1;last;own=!1;caption="";begin(t){this.lang=t,this.caption="";const n=We("address");n.value=this.address,We("find").onsubmit=o=>{o.preventDefault(),this.search(n.value)},n.onfocus=()=>n.select(),n.oninput=()=>this.complain(""),We("pot").onclick=()=>{n.value=nt.forwarderAddress,this.search(n.value)},We("whose").onclick=o=>{o.target.closest("#tryit")&&this.tryIt()},this.asking(this.busy),this.show(this.shown,this.own)}asking(t){this.busy=t,We("go").setAttribute("aria-busy",String(t))}forget(){this.last=void 0,this.own&&this.show(bn)}traded(t,n,o){const s=(t.trail??[]).filter(l=>l.kind==="trade"&&!!l.paid&&!!l.got).reverse(),[a]=s;if(!a||a.at===this.last&&!this.own)return;this.last=a.at;const r=t.given,i=t.cash+t.positions.reduce((l,d)=>l+d.amount*(n[d.symbol]??0),0),c=[...t.positions.map(({symbol:l,amount:d})=>({symbol:l,amount:d})),{symbol:J,amount:t.cash}];this.show(l=>Op(l,{came:r,trades:s.map(d=>({...d,at:o(d.at)})),holds:c,change:_e((i/r-1)*100)}),!0)}show(t,n=!1,o=!1){this.shown=t,this.own=n;const s=t(this.lang),a=cc(s);this.caption&&(We("whose").ariaLive="polite"),a!==this.caption&&(We("whose").innerHTML=this.caption=a),We("answers").innerHTML=ic(this.lang,s),o||this.drawn()}complain(t){We("oops").innerHTML=Ie(t),We("address").setAttribute("aria-invalid",String(!!t))}async search(t){const{odd:n}=he[this.lang].look,o=We("address"),s=ym(t);if(s.is!=="address"){(s.is==="words"||s.is==="key")&&(o.value=""),this.complain(s.is==="length"?n.length(Mr(t).length-2):n[s.is]);return}const{address:a}=s,r=++this.asked;this.complain(""),o.value=this.address=a,matchMedia("(pointer: coarse)").matches&&o.blur(),this.asking(!0);const i=Promise.race([this.prices.prices(nt.tokens.map(k=>k.symbol)),Ze(3e3)]).then(k=>k??{},()=>({}));let c=!1;const l=k=>{this.show(k,!1,c);const{top:L,bottom:q}=We("find").getBoundingClientRect();!c&&q>0&&L<innerHeight&&We("find").scrollIntoView(),c=!0},d=k=>void i.then(L=>r===this.asked&&this.busy&&l(q=>Qa(q,a,k,L,!0))),[h,M]=await Promise.all([km(a,nt,{past:a!==er,first:d}).catch(()=>{}),i]);r===this.asked&&(this.asking(!1),l(k=>h?(a===er?Np:Qa)(k,a,h,M):Bp(k,a)))}}const dt=document.documentElement,de=e=>document.getElementById(e),tr=document.querySelector("meta[name=bot]"),fs={on:tr.content==="yes",link:tr.dataset.link},Qs=new ed(nt,{keep:yl,onCount:()=>Zs()});let Me=dt.lang==="ko"?"ko":"en",Ne,bs,yn=no,Xs=!1;const vc=(e,t=!1)=>{const n=new Date(e);return`${De(n.getHours())}:${De(n.getMinutes())}${t?`:${De(n.getSeconds())}`:""}`},nr=e=>e?io(e.amount,ot(e.symbol,Me)):"",or=new WeakMap;function sr(e,t){const n=de(e);or.get(n)!==t&&(or.set(n,t),n.innerHTML=t)}function Ac(e,t){e.dataset.at=t;for(const n of e.querySelectorAll("button"))n.setAttribute("aria-pressed",String(n.dataset.at===t))}function ar(e,t){const n=de(e);n.onclick=o=>{const s=o.target.closest("button");s&&(Ac(n,s.dataset.at),t(s.dataset.at))}}const Am=900;let ys;function ws(e){clearTimeout(ys),e&&(Ne.others(),ys=setTimeout(Sm,Yt.matches?0:Am)),Ac(de("eyes"),e?"1":"0"),de("in").classList.toggle("shut",e),de("own").innerHTML=Ie(he[Me].hero[e?"shut":"own"]);for(const t of["log","guide","chips","ask"])de(t).inert=e}for(const e of["wheel","touchmove"])addEventListener(e,()=>clearTimeout(ys),{passive:!0});function Sm(){if(!Sc(Ne).length)return;const e=de("slips"),{top:t,bottom:n}=e.getBoundingClientRect();(t<0||n>innerHeight)&&e.scrollIntoView({block:"center",behavior:Yt.matches?"instant":"smooth"})}function xm(e,t=!0){const n=he[Me].hero,o=de("slips"),s=o.querySelector('.twice[data-at="1"] .apart[data-at="0"]');s&&Sr(s);const a=de("seen"),r=a.getBoundingClientRect().top;for(o.insertAdjacentHTML("beforeend",Vs(Me,{time:vc(e.at,!0),note:t?n.now:"",paid:nr(e.paid),got:nr(e.got)}));o.children.length>3;)o.firstElementChild.remove();de("outcap").innerHTML=Ie(n.outYours),de("outnote").innerHTML=`<a href="#seen">${Ie(n.found)}${Pe("down",16)}</a>`;const i=a.getBoundingClientRect().top-r;t&&i>1&&!Yt.matches&&a.animate([{transform:`translateY(${-i}px)`},{}],{duration:550,easing:Js("--comes")});const c=o.lastElementChild.querySelector("small");setTimeout(()=>c?.remove(),6e4)}document.addEventListener("click",e=>{const t=e.target.closest("button.apart");t&&al()&&Sr(t)});const Sc=e=>(e.book?.trail??[]).filter(t=>t.kind==="trade");function rr(e){let t;const n=o=>{const s=Sc(Ne);for(const a of s.slice(t?s.findIndex(r=>r.got===t)+1:0).slice(-3))xm(a,o);t=s.at(-1)?.got};Ne=new am({log:de("log"),guide:de("guide"),chips:de("chips"),prices:de("prices")},Me,Qs,fs.on?fs.link.replace(/\?.*/,""):void 0,()=>{n(!0),de("fall").innerHTML=gc(Me,Ne.falls),Ne.book&&gs.traded(Ne.book,Ne.rates,vc)},e),n(!1),Ne.start()}function nn(){ws(!1);const e=de("try");e.tabIndex=-1,e.focus({preventScroll:!0}),de("in").scrollIntoView()}const gs=new vm(Dn,()=>{nn(),Ne.say(he[Me].chat.first[0])},Om),ir=matchMedia("(orientation: portrait) and (max-width: 700px)");function xc(e){const t=document.createElement("dialog");t.className="cinema",t.setAttribute("aria-label",he[Me].film.name),t.innerHTML=Lp(Me),t.onclick=d=>{(d.target===t||d.target.closest("button"))&&t.close()},t.onclose=()=>t.remove(),document.body.append(t),t.showModal();const n=t.querySelector("video"),o=t.querySelector(".spoken");let s=!1;const a=()=>ir.matches&&!s?"hidden":"showing",r=[...n.querySelectorAll("track")],i=()=>o.textContent=r.flatMap(({track:d})=>d.mode==="hidden"?[...d.activeCues??[]]:[]).map(d=>d.text).join(" "),c=()=>{for(const d of r)d.track.mode=d.default?a():"disabled";i()};n.addEventListener("loadedmetadata",c,{once:!0});for(const{track:d}of r)d.oncuechange=i;const l=d=>()=>{s=d,c()};n.addEventListener("fullscreenchange",()=>l(document.fullscreenElement===n)()),n.addEventListener("webkitbeginfullscreen",l(!0)),n.addEventListener("webkitendfullscreen",l(!1)),ir.onchange=c,e&&n.play().catch(()=>{})}const $s=e=>[...e.querySelectorAll(".all circle")],Tc=e=>getComputedStyle(e).transform,Pc=e=>!Yt.matches&&e.length<=200,Js=e=>getComputedStyle(document.documentElement).getPropertyValue(e);function Tm(e){const t=de("crowd"),n=$s(t).map(Tc);t.innerHTML=e;const o=$s(t);if(!n.length||!Pc(o))return;const s=n.pop();o.forEach((a,r)=>{const i=r===o.length-1?s:n[r];a.animate([i?{transform:i}:{transform:`${a.style.transform} scale(0)`},{}],{duration:350,delay:i?0:Math.min(120,15*(r-n.length)),easing:Js("--comes"),fill:"backwards"})})}function Pm(){const e=$s(de("crowd")).map(t=>({c:t,places:[Tc(t)]}));for(let t=0;t<3;t++){const n=e.map(({c:o})=>o.style.transform);for(const{c:o,places:s}of e)s.push(o.style.transform=n.splice(Math.floor(Math.random()*n.length),1).join(""))}Pc(e.map(({c:t})=>t))&&e.forEach(({c:t,places:n})=>t.animate(n.map(o=>({transform:o,easing:Js("--quick")})),{duration:1050,delay:180,fill:"backwards"}))}let Mc=!1;for(const e of["wheel","touchmove","pointerdown"])addEventListener(e,()=>Mc=!0,{once:!0,passive:!0});function Mm(){const e=de("others"),t=n=>{!e.isConnected||Xs||Yt.matches||(yn=n,e.value=String(n),ks(),n<no&&setTimeout(t,620,n+1))};new IntersectionObserver((n,o)=>{n[0]?.isIntersecting&&(o.disconnect(),Mc&&t(0))},{threshold:1}).observe(e)}function cr(){Xs=!0,de("verdict").setAttribute("aria-live","polite")}function ks(){const e=bc(Me,yn),t=de("others");de("since").innerHTML=e.since,t.setAttribute("aria-valuetext",wn(e.since)),t.style.setProperty("--at",String(yn/Number(t.max))),de("verdict").innerHTML=e.say,de("meter").dataset.level=e.level,Tm(e.crowd),de("dots").innerHTML=e.dots}function Oc(){sr("today",yc(Me,bs)),sr("few",$c(Me,bs))}const Ic=new IntersectionObserver(e=>{for(const t of e)t.isIntersecting&&(t.target.classList.add("draw"),Ic.unobserve(t.target))});function Om(){for(const e of document.querySelectorAll(".answer.hidden, .who tr:last-child, .notes"))Ic.observe(e)}const Im=()=>[ml,fl].some(e=>Rn.get(e)!==null),lr=new IntersectionObserver(([e])=>e&&de("bar").classList.toggle("past",!e.isIntersecting&&e.boundingClientRect.top<innerHeight/2),{rootMargin:"-56px 0px 0px"}),dr=e=>"popover"in e&&e.matches(":popover-open");function hr(e,t){const n=()=>{const[o,s,a]=t?[e.scrollLeft,e.clientWidth,e.scrollWidth]:[e.scrollTop,e.clientHeight,e.scrollHeight];e.classList.toggle("before",o>2),e.classList.toggle("after",o+s<a-2)};e.onscroll=n,new ResizeObserver(n).observe(e),new MutationObserver(n).observe(e,{childList:!0,subtree:!0,attributeFilter:["open"]})}function Ec(){de("have").classList.toggle("gone",!Im()),lr.disconnect(),lr.observe(document.querySelector(".hero .ways")),de("back").onclick=nn,hr(de("log"),!1),hr(de("chips"),!0);const e=de("links");de("menu").onclick=()=>e.style.setProperty("--y",`${de("menu").getBoundingClientRect().bottom+6}px`),e.onclick=()=>{dr(e)&&e.hidePopover()},ar("eyes",o=>ws(o==="1"));for(const o of document.querySelectorAll("a.film"))o.onclick=s=>{s.preventDefault(),xc(!0)};de("try").onclick=()=>{de("in").classList.contains("shut")&&ws(!1)},de("again").onclick=()=>{de("slips").innerHTML=ds(Me),de("outcap").innerHTML=Ie(he[Me].hero.out),de("outnote").textContent="",gs.forget(),Ne.stop(),rr()},de("ask").onsubmit=o=>{o.preventDefault();const s=de("line");Ne.say(s.value),s.value=""},de("lang").onclick=()=>{Me=Me==="ko"?"en":"ko",Rn.set(bl,Me),Nc(),de("lang").focus({preventScroll:!0})};const t=de("others");t.value=String(yn),Xs&&cr(),t.oninput=()=>{cr(),yn=Number(t.value),ks()},ar("crowdeyes",o=>{de("hidden").classList.toggle("others",o==="1"),o==="1"&&Pm()}),ks(),Oc(),Mm(),de("fall").onclick=()=>{nn(),Ne.drop()},de("askbot").onclick=()=>{nn(),Ne.say(he[Me].ask.say)};for(const o of document.querySelectorAll(".notes .veil"))o.onclick=()=>nc(o.closest("li"));const n=de("shelf");for(const o of n.querySelectorAll("[data-coin]"))o.onclick=()=>{dr(n)&&n.hidePopover(),nn(),Ne.pick(o.dataset.coin)};gs.begin(Me),rr(Ne)}function Nc(){dt.lang=Me,document.title=he[Me].title,de("page").innerHTML=nm(Me,fs),dt.classList.remove("hold"),Ec()}const Em=9.4;function Bc(){dt.style.fontSize="";const e=innerWidth/Em;parseFloat(getComputedStyle(dt).fontSize)>e&&(dt.style.fontSize=`${e}px`)}Bc();addEventListener("resize",Bc);wl();const ur=matchMedia("(prefers-color-scheme: dark)");ur.addEventListener("change",()=>dt.dataset.theme=ur.matches?"dark":"light");function Cc(e){const t=document.getElementById(e.slice(1));return t instanceof HTMLDetailsElement&&(t.open=!0),t}addEventListener("click",e=>{const t=e.target instanceof Element&&e.target.closest("a")?.getAttribute("href");t&&t.startsWith("#")&&Cc(t)});Me==="en"&&de("page").childElementCount&&!vr()?Ec():Nc();location.hash==="#film"?xc(!1):location.hash&&dt.dataset.again===void 0&&document.fonts.ready.then(()=>requestAnimationFrame(()=>{Cc(location.hash)?.scrollIntoView({behavior:"instant"})}));function Zs(){const e=Qs.marks;bs=e&&zl(e,Date.now())?e:void 0,Oc()}const ea=()=>Qs.read().finally(Zs),Lc=(e,t)=>setInterval(()=>void(document.hidden||t().catch(()=>{})),e),Dc=e=>void ea().catch(()=>e.length&&setTimeout(Dc,e[0],e.slice(1)));Dc([5e3,2e4,6e4]);Lc(6e5,ea);document.addEventListener("visibilitychange",()=>{document.hidden||(Zs(),ea().catch(()=>{}))});Lc(2e4,()=>Ne.tick());
