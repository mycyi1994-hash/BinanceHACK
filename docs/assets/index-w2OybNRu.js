(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function o(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=o(s);fetch(s.href,a)}})();const Lt=.97,Se=10,jo=3,ni=3,si=3,Gs=30,ai=360,Dt=[1,2,5,10,25,50,100],ri=["most","number","soon","alone","size","pieces","habit","coin","few","crowd"],ii=(e,t)=>Math.floor(t/e+1e-9);function ci(e){return e<Se?{level:e?"possible":"easy",clue:"most",able:e}:void 0}function Nn(e,t){const o=(n,s)=>({level:n,clue:s,minutes:e,others:t});return e<(t===void 0?ai:Gs)?o("easy","soon"):t===0?o("easy","alone"):t===void 0||t<Se?o("possible","few"):o("hard","crowd")}const Vs=.1,co=e=>e?Math.min(.06,Vs/e):.01,Qs=1/20,Js=.005,In=(e,t,o,n)=>{const s=t===1?Js:.001;return e/t>=1-Math.max(s,o)&&e/t<=1+Math.max(s,n)};function li({amount:e,cash:t,coin:o,withFee:n},s){const a=e/s,r=co(t),i=[1,.75,.5,.25].find(l=>In(a,l,l===1&&!n?r:0,l<1&&n?r:0)),c=n?r:0;if(i&&!Zs(e,c)){if(!(o&&Math.abs(a-1)>Js&&ea(e,c)))return{level:"easy",clue:"number",part:i};if(n)return{level:"possible",clue:"number",part:i}}return Math.abs(a-1)<=.1?{level:"possible",clue:"size"}:void 0}const di=(e,t)=>In(e.amount/t.amount,1,t.withFee?co(t.cash):0,e.withFee?co(e.cash):0);function hi({amount:e,cash:t,coin:o,withFee:n},s,a){const r=co(t),i=In(e/s,1,Math.min(.06,r*(a+1)),0),c=Zs(e,n?r:0)||o&&!n&&ea(e);return i&&!c?{level:"easy",clue:"number",part:"rest"}:void 0}const Zo=[10,12,...Array.from({length:18},(e,t)=>15+5*t)],On=e=>10**(Math.floor(Math.log10(e))-1),Xs=(e,t,o)=>{const n=e/On(e);return n>=t*(1+o*Qs-1e-9)&&n<=t*(1+o+1e-9)},Zs=(e,t=0)=>Zo.some(o=>Xs(e,o,t)),ea=(e,t=0)=>Xs(e,Math.floor(e/On(e)/(1+t*Qs)+1e-6),t);function Po(e,t,o=!1){if(!(e>0))return 0;const n=On(e),s=e/n+1e-9,a=t?o?Math.floor(s):Math.round(s):o?Zo.findLast(r=>r<=s):Zo.reduce((r,i)=>Math.abs(i-s)<Math.abs(r-s)?i:r);return Number((a*n).toPrecision(2))}const ta=(e,t,o)=>Po(e*Math.min(Lt,1-(o?Vs/o:0)),t,!0),jt=[5,10,25,50],Q=e=>e.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),ui={lt:"<",gt:">",amp:"&",quot:'"',nbsp:" "},ie=e=>`<tg-spoiler>${e}</tg-spoiler>`,pi=e=>e.includes("<tg-spoiler>"),oa=e=>e.replace(/<\/?tg-spoiler>/g,""),_t=e=>e.replace(/<br\s*\/?>/g," ").replace(/<[^>]*>/g,"").replace(/&(?:#(\d+)|(\w+));/g,(t,o,n)=>o?String.fromCodePoint(Number(o)):ui[n]??t),mi={plus:"M12 5v14M5 12h14",minus:"M5 12h14",down:"M12 4v15m0 0 6.5-6.5M12 19l-6.5-6.5",out:"M6 18 18 6m0 0H8.5M18 6v9.5",back:"M15 5l-7 7 7 7",chev:"M9 6l6 6-6 6",dn:"M7 10l5 5 5-5",x:"M6 6l12 12M18 6 6 18",check:"M5 12.5l4.5 4.5L19 7.5",copy:"M9 9h10v10H9zM5 15V5h10",eye:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",blind:"M9.8 5.8A8.7 8.7 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-2.5 3.2M6.2 7.7A15.4 15.4 0 0 0 2.5 12S6 18.5 12 18.5c1.8 0 3.3-.6 4.6-1.4M10.2 10.3a2.5 2.5 0 0 0 3.5 3.5M4 4l16 16",bell:"M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2.2 2.2 0 0 0 4 0",dots:"M5 12h.01M12 12h.01M19 12h.01",set:"M4 7.5h7.5M16.5 7.5H20M4 16.5h3.5M12.5 16.5H20M14 5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM10 14a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",lock:"M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3",key:"M15.5 4a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM12.3 11.7 4.5 19.5M7 17l2.5 2.5M9.6 14.4l2 2",del:"M9 6h11v12H9l-6-6zM12.5 9.5l4 5m0-5-4 5",search:"M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM16 16l4 4",pen:"M5 19l1-4L16.5 4.5l3 3L9 18zM14 7l3 3",alert:"M12 4.5 21 19.5H3zM12 10v4.5M12 17h.01",bang:"M12 4.5v9.5M12 19.5h.01",wait:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4.5l3 2",up:"M12 20V5m0 0-6.5 6.5M12 5l6.5 6.5",again:"M19 12a7 7 0 1 1-2.2-5.1M19 4v4.5h-4.5",play:"M8 5.8v12.4L18 12z",menu:"M4 8.5h16M4 15.5h16",scan:"M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M4 12h16"},Qn=/^(?:수(?:는|도|만)?|때(?:는|도|만|마다|까지)?|뒤(?:에|로)?|번(?:에|만|째)?|데|지|중|것\S*)[.,]?$/,fi=(e,t)=>Qn.test(t)||/^[“‘(]?\p{Script=Hangul}$/u.test(e)&&!Qn.test(e)&&(e==="만"||!/^\d/.test(t))||/\d$/.test(e)&&/^\p{L}/u.test(t),bi=7,yi=e=>[...e].reduce((t,o)=>t+(/\p{Script=Hangul}/u.test(o)?.87:/\p{Lu}/u.test(o)?.72:/[\p{Ll}\d]/u.test(o)?.63:.3),0);function wi(e,t){const[o="",...n]=e.split(" ");let[s,a,r]=[o,o,t?"":o];for(const i of n){const c=fi(r,i)&&yi(`${a} ${i}`)<=bi;s+=`${c?" ":" "}${i}`,a=c?`${a} ${i}`:i,r=i}return s}function gi(e){const t="<!---->",o=/[\p{Ps}\p{Pe}\p{Pi}\p{Pf}\p{Po}](?=[^ \n])/u;let[n,s]=["",""];for(const[a]of e.matchAll(/[\n -\xff]+|[^\n -\xff]+/g)){const r=a<"Ā",c=r&&o.test(a)||s!==""&&(o.test(s.slice(-1)+a.slice(0,1))||!r&&o.test(s));n+=`${c?t:""}${r?a:a.replace(new RegExp(o,"gu"),`$&${t}`)}`,s=a}return n}let Uo;function na(){if(typeof document>"u")return!1;if(Uo===void 0){const e=document.body.appendChild(document.createElement("p"));e.style.cssText="position: absolute; width: 0; word-break: keep-all; overflow-wrap: normal";const t=o=>(e.textContent=o,e.offsetHeight);Uo=t("0,0→")>t("0o0→"),e.remove()}return Uo}const Te=e=>e.replace(/(<[^>]*>|^)([^<]+)/g,(t,o,n)=>{const s=wi(n,o.startsWith("</")).replace(/[”’)%](?=\p{Script=Hangul})|…(?=[\p{L}\d])/gu,"$&⁠");return o+(na()?gi(s):s)}),$i=(e,t="")=>`<h1${t&&` class="${t}"`} aria-label="${Q(_t(e))}">${e}</h1>`,ki=["chev","dn","out"],xe=(e,t=24,o=!1)=>{const n=o?t/8:Math.min(ki.includes(e)?1.6:2,t/8);return`<svg class="i" viewBox="0 0 24 24" aria-hidden="true" style="--i:${t};stroke-width:${Number((n*24/t).toFixed(2))}"><path d="${mi[e]}"/></svg>`};function vi(e,t){const o=e.map(({amount:n,level:s,others:a})=>`<span data-level="${s}" style="--part:${Math.min(a??0,Se)/Se*100}%">${t?`<b>${a??"–"}</b>`:""}<i></i>$${n}</span>`);return`<span class="sums${t?" large":""}" style="--of:${e.length}" ${t?`role="img" aria-label="${t}"`:'aria-hidden="true"'}>${o.join("")}</span>`}const Mo=(e,t=9.2)=>`<i class="bar" role="img" aria-label="${e}" style="width:calc(${t}em * var(--zoom, 1))"></i>`,Pt=(e,t,o="")=>`<div class="kv"${o?` id="${o}"`:""}><span>${e}</span><span>${t}</span></div>`,lo=(e="",t="")=>`<span class="disc${t?` ${t}`:""}" aria-hidden="true">${e?`<i>${e.replace(/\ufe0f/g,"")}</i>`:""}</span>`,Ai=(e,t,o,n="")=>`<div class="cap"><span${n&&` data-twin="${Q(_t(n))}"`}>${e}</span><span class="num">${t}</span></div>${o.map(([s,a])=>Pt(s,a)).join("")}`;function xi(e,{at:t=0,as:o="draw",id:n="",press:s=()=>""}={}){const a=({same:r,whose:i,name:c,who:l},d)=>`<div class="paper${d?" naked":""}"><div class="same" aria-hidden="${d!==t}">${r}</div>
      <button type="button" class="apart" data-at="${d}"${s(d)}${d===t?" disabled":""}><span><span>${i}</span><span>${c}</span></span>${l}</button></div>`;return`<div class="${["twice",o].filter(Boolean).join(" ")}"${n&&` id="${n}"`} data-at="${t}">${e.map(a).join("")}</div>`}const sa=550;let Jn=-sa;function Si(){return performance.now()-Jn<sa?!1:(Jn=performance.now(),!0)}function aa(e){const t=e.closest(".twice"),o=e.dataset.at,n=t.contains(document.activeElement);t.classList.add("swapped"),t.dataset.at=o,t.querySelectorAll(".same").forEach((a,r)=>a.setAttribute("aria-hidden",String(String(r)!==o)));const s=[...t.querySelectorAll(".apart")].find(a=>a!==e);s.disabled=!1,n&&s.focus({preventScroll:!0}),e.disabled=!0,Pi(t)}const eo=e=>(e.getAttribute("aria-label")??[...e.childNodes].map(t=>t instanceof Element?` ${eo(t)} `:t.textContent).join("")).replace(/\s+/g," ").trim();let Xn;function Ti(e){const t=document.getElementById("aloud");clearTimeout(Xn),t.textContent=e,e&&(Xn=setTimeout(()=>t.textContent="",5e3))}function Pi(e){const[t,o]=e.children[Number(e.dataset.at)]?.children??[],[n,s]=o?.children??[];t&&n?.firstElementChild&&s&&Ti([...[...t.children].map(eo),`${eo(n.firstElementChild)} ${eo(s)}`].join(". "))}const Mi="M12 6h40a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H30L16 60V50h-4a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z",Ni="M17 22h30a5 5 0 0 1 5 5v2a5 5 0 0 1-5 5H17a5 5 0 0 1-5-5v-2a5 5 0 0 1 5-5z",En=(e=30)=>`<svg viewBox="0 0 64 64" width="${e}" height="${e}" aria-hidden="true"><path d="${Mi}" fill="#c4fc50"/><path d="${Ni}" fill="#131313"/></svg>`,Ii=e=>Array.from(e,t=>t.toString(16).padStart(2,"0")).join(""),ra=e=>Ii(crypto.getRandomValues(new Uint8Array(e))),No=e=>e.replace(/(\.\d*?)0+$/,"$1").replace(/\.$/,""),bt=e=>{const[t="",o]=e.split(".");return t.replace(/\B(?=(\d{3})+(?!\d))/g,",")+(o===void 0?"":`.${o}`)},Oi=new Intl.NumberFormat("en-US",{useGrouping:!1,maximumFractionDigits:18}),ho=e=>Oi.format(e),Wo=(e,t)=>Math.floor(e*10**t*(1+1e-12))/10**t,Ee=e=>String(e).padStart(2,"0");function Ce(e){return e>0&&e<.01?No(e.toFixed(uo(e,2))):bt(e.toFixed(2).replace(/\.00$/,""))}function Ei(e){return e>0&&e<.01?"<$0.01":`${e<0?"−":""}$${bt(Math.abs(e).toFixed(2))}`}const uo=(e,t=4)=>Math.min(18,Math.max(2,t-1-Math.floor(Math.log10(e)))),ia=e=>e>0&&Number.isFinite(e)?bt(No(e.toFixed(uo(e)))):"0";function Ye(e){return e>=1e3?bt(Math.floor(e).toString()):e>=1?bt(No(e.toFixed(4))):ia(e)}const ue=e=>ia(e).replace(/\.\d$/,"$&0"),st={cash:e=>Ce(Wo(e,e>0&&e<.01?uo(e,2):2)),amount:e=>Ye(e>=1e3||!(e>0)?e:Wo(e,e>=1?4:uo(e))),dollars:e=>Ei(e>=.01?Wo(e,2):e)};function De(e){const t=bt(No(Math.abs(e).toFixed(1)));return t==="0"?"0%":`${e>0?"+":"−"}${t}%`}const ca=e=>e.slice(-12),zt=e=>`${e.slice(0,e.startsWith("0x")?6:4)}…${e.slice(-4)}`,Bi="0x1234567890abcdef1234567890abcdef12345678",to={paid:"3 USDT",got:"742,500 PEPE"},la=e=>e.replace(/[\s\u200B-\u200D\u2060]/g,""),Ci="seed-v1",Li="lang-v1",po={get(e){try{return localStorage.getItem(e)}catch{return null}},set(e,t){try{return localStorage.setItem(e,t),!0}catch{return!1}},drop(e){try{localStorage.removeItem(e)}catch{}},dropAccount(e){try{const t=Array.from({length:localStorage.length},(o,n)=>localStorage.key(n));for(const o of t)o.endsWith(`-${ca(e)}`)&&this.drop(o)}catch{}},read(e){try{return JSON.parse(this.get(e)??"null")}catch{return null}},write(e,t){return this.set(e,JSON.stringify(t))}},Zn="crowd-v1",Di={read:()=>po.read(Zn),write:e=>void po.write(Zn,e)};function ji(){document.addEventListener("touchstart",()=>{},{passive:!0}),document.addEventListener("click",e=>{const t=e.target.closest("button, a[href]"),o=document.activeElement;t&&t!==o&&!o?.matches("input, textarea")&&t.focus({preventScroll:!0})},!0)}const Ui=[{chain:"bsc",chainId:56,caip2ChainId:"eip155:56",enabled:!0,testnet:!1,protocolAdapterAddress:"0x96F77C57a9fD3C3bD9fa249dEd3D81335BFD053b",trivialLogicVerifyingKey:"f89e46714963f36128f3954890e30e6c85212c3a33c57714664d85741e7cc78e",transferLogicVerifyingKey:"bcab4a348e091a47923a602d09d79077ff8a31f227355c9acdf628b6900db9f3",forwarderAddress:"0x4902fdf89caa9f5957892367fe6ef2fa65daa607",percentageFee:0,feeDiscoveryPk:"02fd2a878febe36d6f57169e690bcaf8a928c677e41c6e6217a605d6a4b89a960d",feeEncryptionPk:"023b99eaf171f57ff084294bdaf344b38b432a33b3e1398d750b3ce37ff3f269dd",feeAuthorityPk:"03686d8de6a67b1a968341f0905262a14390ed15fe3cd162ceb81b3d4fdf47fd5c",feeNullifierKeyCommitment:"74df491f5ab2a755887cb75e4c6d6562d237bd13a9ae72f9539e6cd290de994b",genericCallForwarderAddress:"0xd6809e7fee86a353986ddda268d081559b722bcc",genericCallLogicVerifyingKey:"3f3c5332e8a24ab34a30884f6761e1cb4eca8293f991e5a3a141b8e5a3ccf09f",tokens:[{symbol:"USDC",name:"USD Coin",decimals:18,address:"0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"ETH",name:"Ethereum Token",decimals:18,address:"0x2170ed0880ac9a755fd29b2688956bd959f933f8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USDT",name:"Tether USD",decimals:18,address:"0x55d398326f99059ff775485246999027b3197955",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"XAN",name:"Anoma",decimals:18,address:"0x7427bd9542e64d1ac207a540cfce194b7390a07f",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"XAUM",name:"Matrixdock Gold",decimals:18,address:"0x23ae4fd8e7844cdbc97775496ebd0e8248656028",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WBNB",name:"Wrapped BNB",decimals:18,address:"0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"LINK",name:"Chainlink",decimals:18,address:"0xf8a0bf9cf54bb92f17374d9e9a321e6a111a51bd",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"UNI",name:"Uniswap",decimals:18,address:"0xbf5140a22578168fd562dccf235e5d43a02ce9b1",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"AAVE",name:"Aave",decimals:18,address:"0xfb6115445bff7b52feb98650c87f44907e58f802",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"USDe",name:"Ethena USDe",decimals:18,address:"0x5d3a1ff2b6bab83b63cd9ad0787074081a52ef34",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WLFI",name:"World Liberty Financial",decimals:18,address:"0x47474747477b199288bf72a1d702f7fe0fb1deea",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USD1",name:"World Liberty Financial USD",decimals:18,address:"0x8d0d000ee44948fc98c9b98a4fa4921476f08b0d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"PEPE",name:"Pepe",decimals:18,address:"0x25d887ce7a35172c62febfd67a1856f20faebb00",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"币安人生",name:"BinanceLife",decimals:18,address:"0x924fa68a0fc644485b8df8abfa0a41c2e7744444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"FLOKI",name:"Floki",decimals:9,address:"0xfb5b838b6cfeedc2873ab27866079ac55363d37e",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"CHEEMS",name:"Cheems",decimals:18,address:"0x0df0587216a4a1bb7d5082fdc491d93d2dd4b413",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"$BANANA",name:"Banana For Scale",decimals:18,address:"0x3d4f0513e8a29669b960f9dbca61861548a9a760",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"BABYDOGE",name:"Baby Doge Coin",decimals:9,address:"0xc748673057861a797275cd8a068abb95a902e8de",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"MUBARAK",name:"Mubarak",decimals:18,address:"0x5c85d6c6825ab4032337f11ee92a72df936b46f6",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"TUT",name:"Tutorial",decimals:18,address:"0xcaae2a2f939f51d97cdfa9a86e79e3f085b799f3",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"BROCCOLI",name:"Broccoli",decimals:18,address:"0x6d5ad1592ed9d6d1df9b93c793ab759573ed6714",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"哈基米",name:"Hajimi",decimals:18,address:"0x82ec31d69b3c289e541b50e30681fd1acad24444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"龙虾",name:"Lobster",decimals:18,address:"0xeccbb861c0dda7efd964010085488b69317e4444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"QQQB",name:"Invesqo QQQ",decimals:18,address:"0x205812cdbed920aff76c6580abd681a46d11efc7",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPCXB",name:"SpaceX",decimals:18,address:"0xbe9d156892e55e7154bcd3cb0fea677f9d3103e1",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPYB",name:"S&P 500 ETF",decimals:18,address:"0x7138b48df7d98d7e3cc221bfe7192d0a178182d8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"CRCLB",name:"Circle",decimals:18,address:"0x80f3d493ebce97e343c53d29a137942416b4ffc0",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"MUB",name:"Micron",decimals:18,address:"0xcdf2f3e0fa43c47a6662a91c9e4a7c5f69762699",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"TSLAB",name:"Tesla",decimals:18,address:"0x5b1910eaad6450e50f816082aa078c41f10c292f",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"NVDAB",name:"NVIDIA",decimals:18,address:"0x02fca66c1d1afb4e2a7884261eb00f63598a7436",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SNDKB",name:"Sandisk",decimals:18,address:"0x3ee4df61bd4f867e349beae8bfe07bc31b4850fb",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"MSTRB",name:"Strategy",decimals:18,address:"0xe87afb3076aeb0f9b14e368de8145ae6a2826a14",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"GMEB",name:"GameStop",decimals:18,address:"0x46ceefda28dd7207059ed19b0acdc026955bb15c",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"AAPLB",name:"Apple",decimals:18,address:"0x431a3bee82e2ca41e49895cbece5bb0f76a89b7a",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"BNCB",name:"CEA Industries",decimals:18,address:"0x4902c5ebc598265ed2212b559b042de8a5eeec3f",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"}],settings:{maxResources:50}}],Wi={configurations:Ui},Fi="bsc",Z="USDT",da=Wi;function ha(e,t=Fi){const o=e.configurations.find(n=>n.chain===t&&n.enabled);if(!o)throw new Error(`AnomaPay does not list network "${t}" as enabled`);return o}const Ri=/^0x[0-9a-f]{40}$/i,Hi=(e,t)=>e.toLowerCase().replace(/^0x/,"")===t.toLowerCase().replace(/^0x/,""),Yi=(e,t)=>e.find(o=>Hi(o.address,t)),rt=e=>Ri.test(e);function qi(e){const t=ha(da,e.chain).tokens;return e.tokens.filter(o=>{const n=Yi(t,o.address);return!n||!!n.swapProviders.length!=!!o.swapProviders.length})}function ua(e){return e.tokens.filter(t=>t.swapProviders.length>0)}function _i(e){const t=e.tokens.find(o=>o.symbol===Z);if(!t)throw new Error(`${Z} is not listed on ${e.chain}`);return t}const es={bnb:"WBNB",비앤비:"WBNB",비엔비:"WBNB",바이낸스코인:"WBNB",binancecoin:"WBNB",이더:"ETH",이더리움:"ETH",ether:"ETH",ethereum:"ETH",테더:"USDT",달러:"USDT",페페:"PEPE",플로키:"FLOKI",베이비도지:"BABYDOGE",침스:"CHEEMS",바나나:"$BANANA",바나나포스케일:"$BANANA",banana:"$BANANA",무바라크:"MUBARAK",브로콜리:"BROCCOLI",튜토리얼:"TUT",하지미:"哈基米",하키미:"哈基米",hajimi:"哈基米",랍스터:"龙虾",lobster:"龙虾",바이낸스라이프:"币安人生",binancelife:"币安人生",금:"XAUM",골드:"XAUM",gold:"XAUM",아노마:"XAN",anoma:"XAN",월드리버티:"WLFI",worldliberty:"WLFI",체인링크:"LINK",링크:"LINK",유니스왑:"UNI",유니:"UNI",에이브:"AAVE",테슬라:"TSLAB",tesla:"TSLAB",엔비디아:"NVDAB",엔비:"NVDAB",nvidia:"NVDAB",애플:"AAPLB",apple:"AAPLB",스페이스x:"SPCXB",스페이스엑스:"SPCXB",spacex:"SPCXB",서클:"CRCLB",써클:"CRCLB",circle:"CRCLB",마이크론:"MUB",micron:"MUB",게임스탑:"GMEB",gamestop:"GMEB",샌디스크:"SNDKB",sandisk:"SNDKB",나스닥:"QQQB",nasdaq:"QQQB",에스앤피:"SPYB",sp500:"SPYB","s&p":"SPYB","s&p500":"SPYB",스트래티지:"MSTRB",마이크로스트래티지:"MSTRB",strategy:"MSTRB",microstrategy:"MSTRB",tsla:"TSLAB",nvda:"NVDAB",aapl:"AAPLB",spcx:"SPCXB",crcl:"CRCLB",mu:"MUB",gme:"GMEB",sndk:"SNDKB",qqq:"QQQB",spy:"SPYB",mstr:"MSTRB",bnc:"BNCB",cea:"BNCB",cea인더스트리:"BNCB"};function Mt(e,t){const o=t.trim().toLowerCase();if(!o)return;const n=s=>e.tokens.find(a=>a.symbol.toLowerCase()===s.toLowerCase());return n(o)??n(`$${o}`)??n(Object.hasOwn(es,o)&&es[o]||"")??e.tokens.find(s=>s.address.toLowerCase()===o)??e.tokens.find(s=>s.name.toLowerCase()===o)}function zi(e,t){const o=10n**BigInt(t),n=(e%o).toString().padStart(t,"0").replace(/0+$/,"");return`${e/o}${n?`.${n}`:""}`}const Ut=(e,t)=>Number(zi(e,t.decimals)),en=["meme","stock","coin"],tn={USDT:{emoji:"💵",shelf:"cash"},USDC:{emoji:"💵",shelf:"cash"},USD1:{emoji:"💵",shelf:"cash"},USDe:{emoji:"💵",shelf:"cash"},WBNB:{emoji:"🔶",shelf:"coin",short:"BNB",name:"BNB",ko:"비앤비"},ETH:{emoji:"💎",shelf:"coin",name:"Ethereum",ko:"이더리움"},XAN:{emoji:"🕶️",shelf:"coin",name:"Anoma",ko:"아노마"},XAUM:{emoji:"🥇",shelf:"coin",name:"Gold",ko:"금",named:!0},LINK:{emoji:"🔗",shelf:"coin",name:"Chainlink",ko:"체인링크"},UNI:{emoji:"🦄",shelf:"coin",name:"Uniswap",ko:"유니스왑"},AAVE:{emoji:"👻",shelf:"coin",name:"Aave",ko:"에이브"},WLFI:{emoji:"🦅",shelf:"coin",name:"World Liberty",ko:"월드리버티"},PEPE:{emoji:"🐸",shelf:"meme",name:"Pepe",ko:"페페"},FLOKI:{emoji:"🐕",shelf:"meme",name:"Floki",ko:"플로키"},CHEEMS:{emoji:"🐶",shelf:"meme",name:"Cheems",ko:"침스"},BABYDOGE:{emoji:"🐾",shelf:"meme",name:"Baby Doge",ko:"베이비도지"},$BANANA:{emoji:"🍌",shelf:"meme",short:"BANANA",name:"Banana For Scale",ko:"바나나 포 스케일"},MUBARAK:{emoji:"🌙",shelf:"meme",name:"Mubarak",ko:"무바라크"},TUT:{emoji:"🎓",shelf:"meme",name:"Tutorial",ko:"튜토리얼"},BROCCOLI:{emoji:"🥦",shelf:"meme",name:"Broccoli",ko:"브로콜리"},币安人生:{emoji:"🌴",shelf:"meme",short:"BinanceLife",name:"BinanceLife (币安人生)",ko:"바이낸스라이프"},哈基米:{emoji:"🐱",shelf:"meme",short:"Hajimi",name:"Hajimi (哈基米)",ko:"하지미"},龙虾:{emoji:"🦞",shelf:"meme",short:"Lobster",name:"Lobster (龙虾)",ko:"랍스터"},QQQB:{emoji:"📊",shelf:"stock",name:"Nasdaq 100",ko:"나스닥 100"},SPYB:{emoji:"🏛️",shelf:"stock",name:"S&P 500",ko:"S&P 500"},TSLAB:{emoji:"🚗",shelf:"stock",name:"Tesla",ko:"테슬라"},NVDAB:{emoji:"🎮",shelf:"stock",name:"NVIDIA",ko:"엔비디아"},AAPLB:{emoji:"🍎",shelf:"stock",name:"Apple",ko:"애플"},SPCXB:{emoji:"🚀",shelf:"stock",name:"SpaceX",ko:"스페이스X"},CRCLB:{emoji:"⭕",shelf:"stock",name:"Circle",ko:"서클"},MUB:{emoji:"🧠",shelf:"stock",name:"Micron",ko:"마이크론"},SNDKB:{emoji:"💾",shelf:"stock",name:"Sandisk",ko:"샌디스크",shares:8},MSTRB:{emoji:"🟠",shelf:"stock",name:"Strategy",ko:"스트래티지"},GMEB:{emoji:"🕹️",shelf:"stock",name:"GameStop",ko:"게임스탑"},BNCB:{emoji:"🏦",shelf:"stock",name:"CEA Industries",ko:"CEA 인더스트리"}};function _e(e,t="en",o){if(rt(e))return{symbol:e,emoji:"🪙",shelf:"coin",short:zt(e),name:t==="ko"?"목록에 없는 코인":"a coin that is not on the list",named:!1,shares:1};const n=Object.hasOwn(tn,e)?tn[e]:void 0,s=n?.short??e,a=(t==="ko"?n?.ko:void 0)??n?.name??o?.name??e,r=n?.shelf??(o?.kind==="bstock"?"stock":"coin");return{symbol:e,emoji:n?.emoji??"🪙",shelf:r,short:s,name:a,named:n?.named??r==="stock",shares:n?.shares??1}}const ge=e=>e.named?e.name:e.short,Io=(e,t,o=t.short)=>rt(t.symbol)?`${t.name} (${t.short})`:`${t.symbol===Z?Ce(e):Ye(e)} ${o}`;function Wt(e,t,o="en"){const n=Object.keys(tn),s=a=>n.includes(a)?n.indexOf(a):n.length;return ua(e).map(a=>_e(a.symbol,o,a)).filter(a=>a.shelf===t).sort((a,r)=>s(a.symbol)-s(r.symbol))}class Ki extends Error{constructor(t){super(`No answer within ${Math.round(t/1e3)} seconds`),this.name="NoAnswer"}}const tt=e=>new Promise(t=>void setTimeout(t,e));async function Bn(e,t,o){const n=new AbortController,s=()=>n.abort();let a;const r=new Promise((i,c)=>{a=setTimeout(()=>{c(new Ki(e)),s()},e)});try{return await Promise.race([t(n.signal),r])}finally{clearTimeout(a)}}const Gi=["https://bsc-rpc.publicnode.com","https://bsc-dataseed.bnbchain.org","https://bsc-dataseed1.binance.org"],Fo="https://bnb-mainnet.g.alchemy.com/public",ts=["https://bsc.rpc.sentio.xyz","https://bsc.api.pocket.network"],Ft=192e3;class on extends Error{}async function nn(e,t,o){const n=await Bn(8e3,async a=>{const r=JSON.stringify(t.map((c,l)=>({jsonrpc:"2.0",id:l,...c}))),i=await o(e,{method:"POST",headers:{"content-type":"application/json"},body:r,signal:a});if(i.status===429)throw new on("a node refused: 429");if(!i.ok)throw new Error(`a node refused: ${i.status}`);return[await i.json()].flat()}),s=n.find(a=>a?.error&&(a.error.code===429||/rate.limit|header not found/i.test(String(a.error.message))));if(s)throw new on(s.error.message);return t.map((a,r)=>{const i=n.find(c=>c?.id===r);if(!i?.result)throw new Error(i?.error?.message??"a node left an answer out");return i.result})}const Nt="0xcA11bde05977b3631167028862bE2a173976CA11",pa="0f28c97d",Vi="4d2301cc",Qe=e=>(typeof e=="number"?e.toString(16):e.replace(/^0x/,"").toLowerCase()).padStart(64,"0"),ma=(e,t)=>[e,`70a08231${Qe(t)}`];function fa(e){const t=e.map(([s,a])=>Qe(s)+Qe(64)+Qe(a.length/2)+a.padEnd(Math.ceil(a.length/64)*64,"0"));let o=32*t.length;const n=t.map(s=>{const a=Qe(o);return o+=s.length/2,a});return`0x252dba42${Qe(32)}${Qe(t.length)}${n.join("")}${t.join("")}`}function ba(e,t){const o=typeof e=="string"?e.slice(2):"",n=a=>{const r=o.slice(a*64,a*64+64);if(!/^[\da-f]{64}$/i.test(r))throw new Error("a node answered with something else");return Number(BigInt(`0x${r}`))};if(n(2)!==t)throw new Error("a node answered with something else");const s=Array.from({length:t},(a,r)=>{const i=3+n(3+r)/32,c=(i+1)*64,l=c+n(i)*2;if(!(l<=o.length))throw new Error("a node answered with something else");return o.slice(c,l)});return{block:n(0),said:s}}const Qi=[{url:ts[0],most:5},{url:ts[1],most:50}],vt=[48e3,12e3,3e3,1e3],Ji=140,ya=120*Ft,wa=200;function Xi(e,t=1/0){const o=Math.floor((e-wa)/vt[0]),n=Math.max(1,Math.ceil((e-ya)/vt[0]),Math.min(o-Ji+1,Math.ceil(t/vt[0])));return Array.from({length:Math.max(0,o-n+1)},(s,a)=>(n+a)*vt[0])}function Zi(e,t,o){const n=Math.floor(e/o)+1;return Array.from({length:Math.max(0,Math.ceil(t/o)-n)},(s,a)=>(n+a)*o)}const os=(e,t)=>Array.from({length:Math.ceil(e.length/t)},(o,n)=>e.slice(n*t,(n+1)*t)),ec=24,tc=3,oc=400,ga=(e,t)=>t==="latest"||t%Ft===0?e.tokens:[_i(e)],nc=(e,t)=>fa([[e.protocolAdapterAddress,"c44956d1"],[Nt,pa],...ga(e,t).map(o=>ma(o.address,e.forwarderAddress))]);function sc(e,t,o){const n=ga(t,o),{block:s,said:[a,r,...i]}=ba(e,2+n.length);if(!a)return{block:s};if(a.length!==64||r?.length!==64)throw new Error("a node answered with something else");const c=d=>d.symbol===Z?9:5,l=n.flatMap((d,b)=>i[b]?.length===64?[[d.symbol,Number(Ut(BigInt(`0x${i[b]}`),d).toPrecision(c(d)))]]:[]);return{block:s,mark:{at:+`0x${r}`*1e3,total:+`0x${a}`,there:Object.fromEntries(l)}}}const oo=(e,t)=>e!==void 0&&t!==void 0&&e.mark?.total===t.mark?.total,ac=e=>e.slice(1).flatMap((t,o)=>oo(e[o],t)?[]:[[e[o],t]]);function rc(e,t){const{of:o,known:n}=e??{},s=a=>Number.isSafeInteger(a?.block)&&(a?.mark===void 0||[a.mark?.at,a.mark?.total,a.mark?.there?.[Z]].every(r=>Number.isFinite(r)));return o===t&&Array.isArray(n)&&n.every(s)?[...n].sort((a,r)=>a.block-r.block):[]}const ns=54e4,ic=36e5;class cc{constructor(t,o={}){this.chain=t,this.o=o,this.fetchFn=o.fetchFn??((n,s)=>fetch(n,s)),this.nodes=o.nodes??Qi,this.now=o.now??Date.now,this.began=this.now()}known=[];of="";last;began;asking;fetchFn;nodes;now;within(t){return this.last&&Math.abs(this.now()-this.last.at)<t?this.last.marks:void 0}get marks(){return this.within(ic)}get countedAt(){return this.last?.at??this.began}async read(){const t=this.within(ns);if(t)return t;this.asking??=this.count().finally(()=>this.asking=void 0);try{return await this.asking}catch(o){if(this.marks)return this.marks;throw o}}async quietly(){return this.within(ns)??await this.handed()??this.marks}async handed(){const t=await this.o.first?.().catch(()=>{});if(t?.length)return this.last={marks:t,at:this.now()},t}async count(){const t=await this.handed();if(t)return t;const o=`${this.chain.protocolAdapterAddress} ${this.chain.forwarderAddress}`;this.of!==o&&(this.known=rc(this.o.keep?.read(),o)),this.of=o;const{found:[n],failure:s}=await this.ask(["latest"],1);if(!n)throw s;if(!n.mark)throw new Error("there is no such contract");this.o.onTime?.(n.mark.at),this.known=this.known.filter(r=>r.block>=n.block-ya&&r.block<n.block),await this.learn(Xi(n.block,this.known.at(-1)?.block),n);for(const r of vt.slice(1))await this.learn(ac([...this.known,n]).flatMap(([i,c])=>Zi(i.block,Math.min(c.block,n.block-wa+1),r)),n);const a=[...this.known,n].flatMap(r=>r.mark??[]);return this.last={marks:a,at:this.now()},a}async learn(t,o){const n=c=>{const l=this.known.findIndex(d=>d.block>=c);return this.known[l]?.block===c||c%Ft!==0&&oo(this.known[l-1],this.known[l])},{found:s,left:a,failure:r}=await this.ask(t.filter(c=>!n(c)));this.known=[...this.known,...s].sort((c,l)=>c.block-l.block);const i=[...this.known,o].every(({mark:c},l,d)=>!d[l-1]?.mark||c&&c.at>d[l-1].mark.at&&c.total>=d[l-1].mark.total);if(this.known=i?this.known.filter((c,l,d)=>c.block%Ft===0||!oo(d[l-1],c)||!oo(c,d[l+1])):[],(s.length||!i)&&this.o.keep?.write({of:this.of,known:this.known}),!i)throw new Error("the counts do not fit together");if(a.length)throw r}async ask(t,o=tc){const n=[];let[s,a]=[t,void 0];const r=i=>async c=>{try{return n.push(...await this.askNode(i,c)),[]}catch(l){return a=l,c}};for(let i=0;i<o&&s.length;i++){i&&await tt(i*oc);for(const{url:c,most:l}of this.nodes){const d=[];let b=!1;for(const O of os(os(s,l),ec)){const M=b?O:(await Promise.all(O.map(r(c)))).filter(Y=>Y.length);b||=M.length===O.length,d.push(...M)}s=d.flat()}}return{found:n,left:s,failure:a}}async askNode(t,o){const n=await nn(t,o.map(s=>({method:"eth_call",params:[{to:Nt,data:nc(this.chain,s)},s==="latest"?s:`0x${s.toString(16)}`]})),this.fetchFn);return o.map((s,a)=>{const r=sc(n[a],this.chain,s);if(s!=="latest"&&r.block!==s)throw new Error("a node answered for another block");return r})}}function lc(e){return/^ko\b/i.test(e??"")?"ko":"en"}const Jt=new Map;function Kt(e,t){const o=e+JSON.stringify(t),n=Jt.get(o);if(n)return n;Jt.size>=1e3&&Jt.clear();const s=new Intl.DateTimeFormat(e==="ko"?"ko-KR":"en-US",t);return Jt.set(o,s),s}const ss=e=>e==="ko"?"Asia/Seoul":"UTC",Ze="https://github.com/mycyi1994-hash/BinanceHACK",$a=`${Ze}/security`,ka=e=>`https://bscscan.com/tx/${e}`,dc=e=>`https://bscscan.com/address/${e}`,Cn=(e,t)=>(e.got?.symbol===t?e.got.amount:0)-(e.paid?.symbol===t?e.paid.amount:0),Ln=e=>t=>e.reduce((o,n)=>o+Cn(n,t),0),sn=12e4,hc=.97,uc=.2;function pc(e,t,o,n){const s=t.there[o]-e.there[o],a=e.total===t.total&&s===0;let[r,i]=[s,-s];return n.forEach((c,l)=>{if(c.gone&&t.at>c.at&&e.at<(n[l+1]?.at??1/0)&&([r,i]=[-1/0,-1/0]),c.at<e.at-sn||c.at>t.at+sn)return;const d=Cn(c,o);d>0?r-=d:i+=d}),{from:e.at,to:t.at,came:r,left:i,quiet:a}}function Dn(e,t){const o=new Map,n=s=>{const a=e.filter(r=>r.there?.[s]!==void 0);return a.slice(1).map((r,i)=>pc(a[i],r,s,t))};return(s,a,{symbol:r,amount:i},c="in")=>{const l=o.get(r)??n(r);o.set(r,l);const d=Math.max(i*hc,r===Z?uc:0),b=F=>{const[C,K]=[F.filter(R=>R.came>=d).length,F.filter(R=>R.left>=d).length];return c==="in"?C:Math.max(C,K)},O=Math.min(a,e.at(-1)?.at??0),M=l.filter(F=>F.from<O&&F.to>s),Y=M.filter(F=>F.from>=s&&F.to<=O||F.quiet);return Y.length?b(Y):M.length&&M[0].from<=s&&M.at(-1).to>=O&&!b(M)?0:void 0}}const mc=(e,t,o,n,s,a)=>Dn(e,s)(t,o,n,a),va=864e5,fc=28*va,mo=35;function bc(e,t,o,n,s){const[a,r]=[t[0],t.at(-1)];if(!a||!r)return;const i=Dn(t,n),c=M=>i(M,r.at,o,s),l=Math.max(a.at,r.at-fc),d=c(l);if(d===void 0)return;if(e<=0)return 0;let[b,O]=[-1,t.length];for(;O-b>1;){const M=b+O>>1;(c(t[M].at)??0)>=e?b=M:O=M}return b<0?1/0:Math.max(r.at-t[b].at,e*(r.at-l)/d)/va}function yc(e,t,o,n,s){const a=e.filter(i=>i.there?.[t]!==void 0),r=[a.findLast(i=>i.at<=o),a.find(i=>i.at>=o)].flatMap(i=>{const c=i?.there?.[t];if(!i||c===void 0)return[];const l=n.filter(O=>O.at-sn>i.at||O.at>i.at&&Cn(O,t)<0),d=s-Ln(l)(t),b=c-d;return b<-.01*d?[]:[Math.max(0,b)]});return r.length?Math.min(...r):void 0}const Aa=30;function jn(e,t=Aa){const o=[...e].sort((r,i)=>r.at-i.at),n=o.slice(-t),s=n.some(r=>r.kind==="in")?void 0:o.findLast(r=>r.kind==="in");if(!s)return n;const a=o.slice(o.indexOf(s)+1,1-t).length+(s.gone??0);return[{...s,...a&&{gone:a}},...n.slice(1)]}function Gt(e,...t){const o=new Set(t.map(n=>n.hash));return jn([...(e??[]).filter(n=>!n.hash||!o.has(n.hash)),...t])}function xa(e,t){const o=new Map(e.map(a=>[a.hash,a])),n=(e.length<Aa?void 0:e[1]?.at)??-1/0,s=(a,r)=>a.paid&&!r.paid||a.got&&!r.got;return t.filter(a=>a.at>n&&(!o.has(a.hash)||s(a,o.get(a.hash))))}const et=e=>e.paid?.symbol===Z?"buy":"sell",at=e=>e.findLast(t=>t.kind==="trade"),ot=e=>e.kind==="trade"||e.open!==!1,an=e=>e.kind!=="trade",Sa=e=>an(e)&&e.open===void 0,wc=({paid:e,at:t},o)=>{const n=e&&o(e.symbol,t);return n===void 0?void 0:ii(e.amount,n)},At=e=>e.reduce((t,o)=>t+(o?.amount??0),0),Un=e=>[e.paid,e.got].find(t=>t?.symbol===Z),Wn=e=>Un(e)??e.paid,Fn=e=>e.kind==="out"?"either":"in",rn=e=>({amount:e.paid.amount,cash:Un(e)?.amount,coin:e.paid.symbol!==Z,withFee:e.withFee}),gc=(e,t)=>!!e.paid&&e.paid.symbol===t.paid?.symbol&&!!e.got&&e.got.symbol===t.got?.symbol&&di(rn(e),rn(t));function Ta(e,t,o,n){const s=[],a=(w,$)=>{if(!w||!ot(w))return;const y=Math.max(0,Math.round((e.at-w.at)/6e4)),L=$(y);L&&s.push({later:e,earlier:w,tie:{minutes:y,...L}})},r=t.filter(ot),i=Wn(e),c=w=>i&&o(w.at,e.at,i,Fn(e));a(r.at(-1),w=>w<Gs?{level:"easy",clue:"soon",others:c(r.at(-1))}:void 0);const l=w=>a(w,$=>Nn($,c(w)));e.kind!=="in"&&l(r.findLast(w=>w.kind==="in")),e.kind==="out"&&l(r.findLast(w=>w.kind==="trade"));const{pieces:d=0}=e;d>=ni&&a(r.findLast(w=>w.kind==="in"),()=>({level:"possible",clue:"pieces",pieces:d}));const b=t.filter(w=>gc(w,e));if(b.length>=si)for(const w of b)a(w,()=>({level:"possible",clue:"habit",times:b.length}));if(!e.paid)return s;const{symbol:O,amount:M}=e.paid,Y=rn(e),F=t.filter(w=>w.got?.symbol===O),C=t.filter(w=>w.paid?.symbol===O),K=F.filter(w=>w.at>(C.at(-1)?.at??-1/0));for(const w of[...F.map($=>[$]),K]){const $=li(Y,At(w.map(y=>y.got)));for(const y of w)a(y,()=>$)}const R=C.length?hi(Y,At(F.map(w=>w.got))-At(C.map(w=>w.paid)),C.length):void 0;if(R)for(const w of[...F,...C])a(w,()=>({...R,level:O===Z?"possible":"easy"}));if(O!==Z)for(const w of F)a(w,()=>({level:"possible",clue:"coin"}));const ee=wc(e,n),de=ee===void 0?void 0:ci(ee);if(de){const w=F.filter(ot),$=g=>g.length>0&&At(g.map(p=>p.got))>=Math.min(M,n(O,e.at)),[y,L]=[w.filter(g=>g.kind==="in"),w.filter(g=>g.kind!=="in")],h=[y,...L.map(g=>[g])].filter($);for(const g of(h.length?h:[w].filter($)).flat())a(g,()=>de)}return s}const as=({tie:e})=>({easy:0,possible:10,hard:20})[e.level]+ri.indexOf(e.clue),Pa=e=>e.sort((t,o)=>as(t)-as(o)),Ma=(e,t,o)=>Pa(e.flatMap((n,s)=>ot(n)?Ta(n,e.slice(0,s),t,o):[]));function rs(e,t,o,n=()=>{},s=Ma(e,o,n)){const a=new Map(e.map(C=>[C,[]]));for(const C of s)for(const K of[C.later,C.earlier])a.get(K).push(C);const r=(C,K)=>C.later===K?C.earlier:C.later,i=C=>{const K=new Set(C);for(const R of K)for(const ee of a.get(R))ee.tie.level==="easy"&&K.add(r(ee,R));return K},c=C=>{const K=[{s:t,left:C,way:[]}],R=new Set([`${e.indexOf(t)} ${C}`]);for(const{s:ee,left:de,way:w}of K){if(ee!==t&&an(ee))return w;for(const $ of a.get(ee)){const[y,L]=[r($,ee),de-{easy:0,possible:1,hard:2}[$.tie.level]],h=`${e.indexOf(y)} ${L}`;L<0||R.has(h)||(R.add(h),K.push({s:y,left:L,way:[...w,$]}))}}},l=i(e.filter(C=>ot(C)&&an(C))),d=new Map;for(const C of s)C.tie.level==="easy"&&l.has(C.later)&&!d.has(C.later)&&d.set(C.later,C);const b=(C,K)=>{for(const w of K)w.tie.level!=="hard"&&d.set(w.later,w);const R=new Set([t,...K.flatMap(w=>[w.later,w.earlier])]),ee=a.get(t).find(w=>w.tie.level==="easy"&&(w.tie.clue==="number"||w.tie.clue==="most")),de=a.get(t).find(w=>w.later===t&&w.tie.clue==="habit");return{asked:t,level:C,way:K,clues:d,twin:ee,habit:de,more:[...l].filter(w=>w.kind==="trade"&&!R.has(w)).length}},O=c(0);if(O)return b("easy",O);const M=c(1);if(M)return b("possible",M);const Y=[...i([t])].flatMap(C=>a.get(C)).filter(C=>C.tie.clue==="crowd"),[F]=Y.sort((C,K)=>C.tie.others-K.tie.others);return F?b("hard",[F]):b("possible",[])}function $c(e,t=[]){const{kind:o,paid:n}=e.asked,s=e.level!=="hard"&&o==="trade"&&n?.symbol===Z?t.findLast(r=>r.level==="hard"&&r.amount<n.amount)?.amount:void 0,a=(e.level==="easy"?e.way[0]:e.twin)?.tie;return a?.clue==="number"?{less:s??(a.part===1||a.part==="rest"?!0:void 0)}:{less:s,wait:Rn(e)}}const fo=["easy","possible","hard"],Rn=({level:e,waited:t})=>t!==void 0&&fo.indexOf(t)>fo.indexOf(e),Na=e=>Rn(e)?Wn(e.asked):void 0;function kc(e,t,o,n=Se){const s=Na(e),a=e.way[0]?.tie.others??e.others??0;return s&&t&&(n<Se||e.waited==="hard")?bc(n-a,t,s,o,Fn(e.asked)):void 0}function vc(e,t,o,n){const s=Ea(e,t,o);return Dt.filter(a=>a<=Math.max(n,Dt[0])).flatMap(a=>{const r=s({kind:"trade",paid:{symbol:Z,amount:a}});return r?.way.length?[{amount:a,level:r.level,others:r.others,waits:Rn(r),...r.way[0].tie.clue==="size"&&{asPut:!0}}]:[]})}function Ia(e){const t=n=>{const s=e.findIndex(a=>fo.indexOf(a.level)<fo.indexOf(n));return(s<0?e.at(-1):e[s-1])?.amount??0},o=t("possible");return{hard:t("hard"),possible:o,all:o===e.at(-1)?.amount}}function Oa(e){const{hard:t,possible:o}=Ia(e),n=t||o;return[e.find(s=>s.amount===n),e.find(s=>s.amount>n)]}const Xt=(e,t=0)=>e.find(o=>o.waits&&o.amount>=t)?.amount,Ac=150,xc=100*864e5,Sc=(e,t,{plan:o,...n}={})=>Ea(e,t,n)(o);function Ea(e,t,{marks:o,practice:n,guests:s=[],have:a=Ln(e)}){const r=jn(e,Ac),i=n?[]:r,c=o&&Dn(o,i),l=(F,C,K)=>K?.symbol===Z?s.filter(R=>R.at>F&&R.at<=C&&R.amount>=K.amount*(1-1e-9)).length*Se:0,d=(F,C,K,R)=>{const ee=c?.(F,C,K,R);return l(F,C,K)?Math.max(ee??0,l(F,C,K)):ee},b=(F,C,K=0)=>{const R=o&&yc(o,F,C,i,n?0:a(F));return R===void 0||F!==Z?R:R+K+At(s.map(ee=>ee.at<=C?{symbol:F,amount:ee.amount*Se}:void 0))};let O;const M=()=>O??=Ma(r,d,b),Y=(F,C,K)=>rs([...r,F],F,C,K,Pa([...M(),...Ta(F,r,C,K)]));return F=>{const C=r.filter(ot);if(!F&&C.length===0)return;const K=C.slice(C.findLastIndex(k=>k.kind==="in")+1),R=F?void 0:at(K)??K.at(-1),ee=R??{kind:"trade",paid:{symbol:Z,amount:Dt[0]},...F,at:t},de=R?rs(r,R,d,b,M()):Y(ee,d,b),w={...ee,at:ee.at+xc},$=Se*(Un(ee)?.amount??0),y=R?void 0:Y(w,()=>Se,k=>b(k,ee.at,$)).level,L=[...de.way.flatMap(k=>[k.earlier,k.later]),ee].filter(k=>k!==ee||R),h=n?[]:["in","out"].filter(k=>L.some(v=>v.kind===k&&Sa(v))),g=r.some(k=>k.kind==="in"&&k.open===!1),p=r.findLast(k=>k.kind==="in"&&k.at<=ee.at),S=p&&!de.way.some(k=>k.tie.clue==="soon"&&k.earlier===p)?Math.round((ee.at-p.at)/6e4):void 0,N=Wn(ee);return{about:R?R.kind==="trade"?"trade":"payment":"now",unsure:h,within:g,since:S,waited:y,others:p&&N&&d(p.at,ee.at,N,Fn(ee)),...p&&l(p.at,ee.at,N)>0&&{joined:!0},...p&&o?.[0]&&p.at<o[0].at&&{partly:!0},...de}}}const lt=e=>e===1?"once":e===2?"twice":`${e} times`,Le=e=>`${Ce(e)} ${Z}`,gt=e=>{const[t,o]=e<90?[Math.max(1,e),"minute"]:e<2880?[Math.round(e/60),"hour"]:[Math.round(e/1440),"day"];return`${t} ${o}${t>1?"s":""}`},$t=e=>e<90?`${Math.max(1,e)}분`:e<2880?`${Math.round(e/60)}시간`:`${Math.round(e/1440)}일`,Ba=({earlier:e,later:t})=>t.kind==="out"?"sent":et(e)==="buy"&&et(t)==="sell"?"sold":"traded",bo=({unsure:e,level:t})=>t==="hard"||!e.length?void 0:e.length>1?"both":e[0],Ca=({partly:e,way:[t]})=>e&&t?.tie.others!==void 0&&(t.tie.clue==="alone"||t.tie.clue==="few"),He=e=>e.slice(0,1).toUpperCase()+e.slice(1),no=e=>e.slice(0,1).toLowerCase()+e.slice(1),La=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],Da=["일요일","월요일","화요일","수요일","목요일","금요일","토요일"],cn=e=>`${e}${e%10===1&&e!==11?"st":e%10===2&&e!==12?"nd":e%10===3&&e!==13?"rd":"th"}`,Ke=e=>e.kind==="out"?"put in or paid out":"put in",Ge=e=>e.kind==="out"?"넣거나 보낸":"넣은",be={b:{waitCrowd:"Tell me when I am better hidden",keepSome:"Sell nearly all instead",smaller:e=>`Buy for ${Le(e)} instead`,joins:e=>`Let ${Se} others put in ${e===void 0?"as much":`${Le(e)} each`}`},joined:`${Se} others have put in as much`,over:{trade:(e,t)=>`Your limit is ${e} per buy, and this one is ${t}.`,day:(e,t,o)=>`Your limit is ${e} per day. You have spent ${t} today, and this buy would make it ${o}.`},later:({side:e,amount:t,share:o})=>e==="buy"?`buy${t===void 0?"":` for ${Ce(t)} ${Z}`}`:`sell${o===void 0?"":` ${o>=100?"all":o===50?"half":`${Number(o.toFixed(2))}%`} of it`}`,span:e=>e<.25?"a few hours":e<.75?"about half a day":e<1.5?"about a day":e<13.5?`about ${Math.round(e)} days`:`about ${Math.round(e/7)} weeks`,takes:e=>e>mo?"At this pace, that takes more than a month. A smaller amount is hidden sooner.":`At a guess, that takes ${be.span(e)}.`,hardIn:e=>e>mo?"At this pace, it takes more than a month until it is hard to tell. A smaller amount is hidden sooner.":`It should be hard to tell in ${be.span(e)}.`,shortened:"Practice is shortened. A real trade takes about a minute.",stock:e=>`A token, not the share itself. Anoma says that ${e===1?"each is backed by one real share, kept by a custodian":"real shares, kept by a custodian, stand behind it"}.${e===1?"":` Going by its contract, one of these stands for ${e} shares.`}`,when:e=>{const t=`${Ee(e.hour)}:${Ee(e.minute)}`;return e.every==="day"?`every day around ${t}`:e.every==="week"?`every ${La[e.weekday??1]} around ${t}`:`every month on the ${cn(e.monthday??1)} around ${t}`},eye:{able:({paid:e},t,o)=>{const n=e?.symbol===Z;return t?`At most ${t} other ${t===1?"person":"people"} can have ${o?"had ":""}${n?`that much ${Z}`:"this much of the coin"} in AnomaPay.`:n?`All other users together ${o?"had":"have"} less ${Z} than this in AnomaPay.`:`Nobody else ${o?"had":"has"} this much of the coin in AnomaPay.`},tips:{from:"Put money in straight from an exchange. Then even a trade that is easy to link leads only to a deposit, and only the exchange knows whose that is.",wait:"Wait after each deposit until others have put money in, too. Once is enough, not before every trade.",round:"Trade round amounts such as 5, 10, 25 or 50.",small:"Keep amounts small. The smaller they are, the more others put in as much, and the sooner you are hidden.",other:"Do not sell or send exactly what you bought, or exactly half of it.",once:"Put money in at once, not in many small parts. Each deposit stays a piece of its own, and everyone can see how many pieces a trade uses.",vary:"Change the amount now and then. The same coin for the same amount, again and again, shows that it is one person.",common:"Choose coins that other users have in AnomaPay, too.",back:"Never send money back to the wallet it came from."},upTo:({hard:e,possible:t,all:o})=>{const n=o?"":"Anything larger is easy to link to you.";return e?[`Up to ${Le(e)}, a trade now would be hard to link to you.`,[t>e?`Up to ${Le(t)}, it could be narrowed down to a few people.`:"",n].filter(Boolean).join(" ")]:t?[`Up to ${Le(t)}, a trade now could be narrowed down to a few people.`,n]:["A trade now would be easy to link to you.",""]},asPut:e=>`${Le(e)} is about as much as you put in, and that is a hint of its own.`,from:"If the money came straight from an exchange, only the exchange knows whose deposit it was.",done:{trade:{easy:"A stranger could easily link your last trade to you.",possible:"A stranger could narrow your last trade down to a few people.",hard:"Going by time and amount, your last trade is hard to link to you."},payment:{easy:"A stranger could easily link your last payment to your deposit.",possible:"A stranger could narrow your last payment down to a few deposits.",hard:"Going by time and amount, your last payment is hard to link to your deposit."}},ask:{trade:"Could a stranger link your last trade to you?",payment:"Could a stranger link your last payment to your deposit?"},level:{easy:"Yes, easily.",possible:"They could narrow it down to a few people.",hard:"Hardly, going by time and amount."},head:{easy:"Easy to link to you.",possible:"It can be narrowed down to a few people.",hard:"Hard to link to you."},still:{easy:"Still easy to link to you.",possible:"Still, it can be narrowed down to a few people.",hard:"Hard to link to you."},clue:({earlier:e,later:t,tie:o})=>{const n=e.kind==="in"?"came in":et(e)==="buy"?"you bought":"the sale brought";switch(o.clue){case"most":return o.able?`at most ${o.able} other${o.able===1?"":"s"} there could have had this much`:"nobody else there had this much";case"number":return o.part==="rest"?`all that was left ${e.kind==="in"?"of what came in":"after an earlier trade"}`:`${{1:"exactly as much as",.75:"three quarters of what",.5:"half of what",.25:"a quarter of what"}[o.part]} ${n}`;case"size":return`about as much as ${n}`;case"pieces":return`paid with ${o.pieces} pieces of money at once`;case"habit":return`the same coin for the same amount as in ${o.times} earlier trades`;case"coin":return"the same coin as in an earlier trade";default:return`${gt(o.minutes)} after ${{in:"the deposit",trade:"another trade",out:"a payment"}[e.kind]}${o.clue==="alone"?`, and nobody else ${Ke(t)} this much in between`:""}`}},why:(e,t=!1)=>{const o=bo(e);return[t?be.eye.since(e):be.eye.reason(e),Ca(e)?be.eye.partly:"",o?be.eye.inside[o]:"",e.level==="hard"&&e.habit?`But ${no(be.eye.habit(e.habit.tie.times))}`:""].filter(Boolean).join(" ")},habit:e=>`This is the ${cn(e+1)} time for the same coin and the same amount, so everyone can tell that it is one person.`,partly:"Not all of that time could be counted, so there may be more of them.",since:({about:e,way:[t]})=>{const[o,n]=[e!=="now",gt(t.tie.minutes)],s=t.tie.clue==="soon"?"only ":"";return`${o?`It came ${s}${n} after the money went in.`:`The money went in ${s}${n} ago.`}${t.tie.clue==="crowd"?` It could ${o?"have been":"be"} any of them.`:""}`},inside:{in:"If your money came from another AnomaPay account, a stranger cannot see that it came in.",out:"If the money went to another AnomaPay account, a stranger cannot see that it left.",both:"If the money only went between AnomaPay accounts, a stranger cannot see that."},reason:e=>{const{about:t,unsure:o,within:n,way:[s,...a]}=e;if(!s)return n?"Your money came from another AnomaPay account. When it was put into that one cannot be seen from here.":"I have not seen money come in, so I cannot compare.";const{earlier:r,later:i,tie:c}=s,l=t!=="now",d=gt(c.minutes),b=l?`In between, other users ${Ke(i)} this much`:`Since the money went in, other users have ${Ke(i)} this much`;if(c.clue==="crowd")return`${b} ${lt(c.others)}. It could ${l?"have been":"be"} any of them.`;if(r.kind==="trade"&&i.kind==="out"&&t==="trade")return c.clue==="number"||c.clue==="size"||c.clue==="most"?`What it brought was paid out${o.includes("out")?"":" to an address"} afterwards.`:`${d} later money was paid out${o.includes("out")?"":" to an address"}.`;if(a.length||r.kind!=="in"){const O=`${c.clue==="habit"?"one of those":`that ${r.kind==="in"?"deposit":r.kind==="out"?"payment":et(r)==="buy"?"purchase":"sale"}`} ${a.every(M=>M.tie.level==="easy")?"is easy to link to you":"can be narrowed down to a few people"}`;return c.clue==="most"?`${be.eye.able(i,c.able,l)} ${c.able?He(O):`So everyone can tell that ${be.eye.same(s)}, and ${O}`}.`:`It ${l?"was":"would be"} ${be.eye.clue(s)}, and ${O}.`}switch(c.clue){case"most":return`${be.eye.able(i,c.able,l)} ${i.paid?.symbol===Z?"A smaller amount hides better.":"Waiting does not help against that."}`;case"number":return`It ${l?"took":"would take"} ${be.eye.clue(s)}. A number like that can be found again, however long you wait.`;case"soon":return l?`It came only ${d} after the money went in.`:`The money went in only ${d} ago.`;case"alone":return l?`It came ${d} after the money went in, and as far as I can count, no other user ${Ke(i)} this much in between.`:`The money went in ${d} ago, and as far as I can count, no other user has ${Ke(i)} this much since.`;case"pieces":return`It ${l?"was":"would be"} ${be.eye.clue(s)}. Everyone can see how many, and three or more are rare.`;case"few":return c.others===void 0?`How many other users ${l?`${Ke(i)} this much in between`:`have ${Ke(i)} this much since then`} is not known right now.`:`${b} only ${lt(c.others)}.`;default:return`It ${l?"was":"would be"} ${be.eye.clue(s)}, and that is a hint.`}},more:e=>e===1?"One other trade is easy to link to you.":`${e} other trades are easy to link to you.`,same:e=>({sold:"buyer and seller are the same person",traded:"both trades are by the same person",sent:"the payment and that trade are by the same person"})[Ba(e)],twin:e=>`${e.tie.clue==="most"?be.eye.able(e.later,0,!1).slice(0,-1):`This is ${be.eye.clue(e)}`}, so everyone can tell that ${be.eye.same(e)}.`,short:e=>{const{level:t,way:o,twin:n}=e,s=n&&t!=="easy"?be.eye.twin(n):t==="hard"&&e.habit?be.eye.habit(e.habit.tie.times):"",[a]=o;if(!a)return[s,""];const r=be.eye.head[t];return t==="hard"?[r,s?`But ${no(s)}`:e.joined?"":be.eye.brief(a)]:[r,[be.eye.provided(e),s||be.eye.brief(a)].filter(Boolean).join(" ")]},provided:e=>{const t=bo(e);return t?{in:"Only if your money came from an ordinary address.",out:"Only if the money went to an ordinary address.",both:"Only if ordinary addresses were at the other end."}[t]:""},brief:e=>{const{earlier:t,later:o,tie:n}=e;return n.clue==="most"?be.eye.able(o,n.able,!1):t.kind!=="in"||n.clue==="number"||n.clue==="size"?`${He(be.eye.clue(e))}.`:n.clue==="pieces"?`It is ${be.eye.clue(e)}, and few do that.`:n.clue==="soon"?`The money went in only ${gt(n.minutes)} ago.`:n.clue==="alone"?`No other user has ${Ke(o)} this much since the money went in.`:n.others===void 0?"Other users since then cannot be counted right now.":`Since the money went in, other users have ${Ke(o)} this much ${n.clue==="crowd"?"":"only "}${lt(n.others)}.`},unreal:({since:e,joined:t}={})=>`If this were real money${t?`, and ${Se} others had put in as much since`:e===void 0?"":`, put in ${gt(e)} ago`}:`,supposed:(e,t)=>`${be.eye.unreal(t)} ${no(e)}`}},is=({paid:e},t)=>e?.symbol===Z?`다른 이용자들이 AnomaPay에 넣어 둔 ${Z}를 다 합쳐도 이보다 ${{now:"적습니다.",then:"적었습니다.",so:"적어서"}[t]}`:`이 코인을 이만큼 가진 다른 이용자가 AnomaPay에 ${{now:"없습니다.",then:"없었습니다.",so:"없어서"}[t]}`,ke={b:{waitCrowd:"더 잘 숨을 때 알림 받기",keepSome:"거의 전부 팔기",smaller:e=>`대신 ${Le(e)}로 구매`,joins:e=>e===void 0?`다른 ${Se}명이 넣은 뒤로 건너뛰기`:`${Se}명이 ${Le(e)}씩 넣은 뒤로 건너뛰기`},joined:`그사이 다른 ${Se}명이 이만큼 넣었습니다`,over:{trade:(e,t)=>`지금 한도는 한 번에 ${e}인데, 이번 주문은 ${t}입니다.`,day:(e,t,o)=>`지금 한도는 하루에 ${e}입니다. 오늘 이미 ${t}를 썼고, 이번 것까지 하면 ${o}가 됩니다.`},later:({side:e,amount:t,share:o})=>e==="buy"?`${t===void 0?"":`${Ce(t)} ${Z}로 `}구매`:`${o===void 0?"":`${o>=100?"전부":o===50?"절반":`${Number(o.toFixed(2))}%`} `}판매`,span:e=>e<.25?"몇 시간":e<.75?"12시간쯤":e<1.5?"하루쯤":e<13.5?`${Math.round(e)}일쯤`:`${Math.round(e/7)}주쯤`,takes:e=>e>mo?"지금 같아서는 한 달 넘게 걸립니다. 금액이 작으면 더 빨리 숨습니다.":`어림잡아 ${ke.span(e)} 걸립니다.`,hardIn:e=>e>mo?"지금 같아서는 남이 알기 어려워지기까지 한 달 넘게 걸립니다. 금액이 작으면 더 빨리 숨습니다.":`${ke.span(e)} 뒤면 남이 알기 어려워질 것입니다.`,shortened:"연습이라 짧게 줄였습니다. 진짜 거래는 1분쯤 걸립니다.",stock:e=>`주식 그 자체가 아니라 토큰입니다. Anoma의 설명으로는 ${e===1?"토큰마다 진짜 주식 한 주를":"진짜 주식을"} 수탁 기관이 보관합니다.${e===1?"":` 컨트랙트에 따르면 이 토큰 하나가 ${e}주입니다.`}`,when:e=>{const t=`${Ee(e.hour)}:${Ee(e.minute)}`;return e.every==="day"?`매일 ${t}쯤`:e.every==="week"?`매주 ${Da[e.weekday??1]} ${t}쯤`:`매달 ${e.monthday??1}일 ${t}쯤`},eye:{able:(e,t,o)=>`${o?"그때 ":""}${t?`AnomaPay에 ${e.paid?.symbol===Z?`${Z}를`:"이 코인을"} 이만큼 ${o?"가지고 있던":"가진"} 다른 이용자는 많아야 ${t}명입니다.`:is(e,o?"then":"now")}`,tips:{from:"거래소에서 바로 입금하세요. 그러면 거래가 입금과 이어지더라도, 그 입금이 누구 것인지는 거래소만 압니다.",wait:"입금하면 다른 사람들도 돈을 넣을 때까지 두었다가 거래하세요. 거래할 때마다가 아니라 입금할 때마다 한 번입니다.",round:"5, 10, 25, 50처럼 딱 떨어지는 수로 거래하세요.",small:"금액을 작게 하세요. 작을수록 그만큼 넣는 사람이 많아서 빨리 숨습니다.",other:"팔거나 보낼 때, 산 수량 그대로나 딱 절반은 피하세요.",once:"여러 번 나누지 말고 한 번에 입금하세요. 입금할 때마다 돈 조각이 하나씩 생기고, 거래 하나에 몇 조각을 썼는지는 남에게 보입니다.",vary:"금액을 가끔 바꾸세요. 같은 코인을 같은 금액으로 되풀이하면 한 사람이라는 것이 드러납니다.",common:"다른 이용자들도 AnomaPay에 가지고 있는 코인을 고르세요.",back:"돈이 온 지갑으로는 되돌려 보내지 마세요."},upTo:({hard:e,possible:t,all:o})=>{const n=o?"":"그보다 크면 누가 했는지 쉽게 알 수 있습니다.";return e?[`지금 ${Le(e)}까지는 거래해도 누가 했는지 남이 알기 어렵습니다.`,[t>e?`${Le(t)}까지는 몇 사람으로 좁힐 수 있습니다.`:"",n].filter(Boolean).join(" ")]:t?[`지금 ${Le(t)}까지는 거래해도 남이 몇 사람으로밖에 좁히지 못합니다.`,n]:["지금 거래하면 누가 했는지 남이 쉽게 알 수 있습니다.",""]},asPut:e=>`${Le(e)}는 넣은 금액과 비슷해서, 그것만으로도 단서가 됩니다.`,from:"거래소에서 바로 온 돈이라면, 그 입금이 누구 것인지는 거래소만 압니다.",done:{trade:{easy:"마지막 거래는 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"마지막 거래는 누가 했는지 남이 몇 사람으로 좁힐 수 있습니다.",hard:"마지막 거래는 시각과 금액만으로는 누가 했는지 알기 어렵습니다."},payment:{easy:"마지막 송금은 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"마지막 송금은 누가 했는지 남이 몇 사람으로 좁힐 수 있습니다.",hard:"마지막 송금은 시각과 금액만으로는 누가 했는지 알기 어렵습니다."}},ask:{trade:"마지막 거래를 누가 했는지 남이 알 수 있을까요?",payment:"마지막 송금을 누가 했는지 남이 알 수 있을까요?"},level:{easy:"네, 쉽게 알 수 있습니다.",possible:"몇 사람으로 좁힐 수 있습니다.",hard:"시각과 금액만으로는 알기 어렵습니다."},head:{easy:"누군지 남이 쉽게 알 수 있습니다.",possible:"누군지 남이 몇 사람으로 좁힐 수 있습니다.",hard:"누군지 남이 알기 어렵습니다."},still:{easy:"그래도 누군지 남이 쉽게 알 수 있습니다.",possible:"그래도 누군지 남이 몇 사람으로 좁힐 수 있습니다.",hard:"누군지 남이 알기 어렵습니다."},clue:({earlier:e,later:t,tie:o})=>{const n=e.kind==="in"?"들어온 금액":et(e)==="buy"?"산 수량":"판매 금액",s=n==="산 수량"?"수량":"금액";switch(o.clue){case"most":return o.able?`이만큼 가진 다른 이용자는 많아야 ${o.able}명`:"이만큼 가진 다른 이용자가 없음";case"number":return o.part==="rest"?`${e.kind==="in"?"들어온 금액에서":"앞선 거래 뒤"} 남은 것 전부`:`${n}${{1:" 그대로",.75:"의 4분의 3",.5:"의 딱 절반",.25:"의 4분의 1"}[o.part]}`;case"size":return`${n}과 비슷한 ${s}`;case"pieces":return`돈 조각 ${o.pieces}개를 한 번에 씀`;case"habit":return`앞서 ${o.times}번 거래한 것과 같은 코인, 같은 금액`;case"coin":return"전에 거래한 것과 같은 코인";default:return`${{in:"입금",trade:"다른 거래",out:"송금"}[e.kind]} ${$t(o.minutes)} 뒤${o.clue==="alone"?`, 그사이 이만큼 ${Ge(t)} 다른 사람 없음`:""}`}},why:(e,t=!1)=>{const o=bo(e);return[t?ke.eye.since(e):ke.eye.reason(e),Ca(e)?ke.eye.partly:"",o?ke.eye.inside[o]:"",e.level==="hard"&&e.habit?`다만 ${ke.eye.habit(e.habit.tie.times)}`:""].filter(Boolean).join(" ")},habit:e=>`같은 코인을 같은 금액으로 거래하는 것이 ${e+1}번째라서, 한 사람이라는 것은 누구나 알 수 있습니다.`,partly:"그 기간을 전부 셀 수는 없어서, 더 있을 수 있습니다.",since:({about:e,way:[t]})=>{const[o,n]=[e!=="now",$t(t.tie.minutes)],s=t.tie.clue==="soon"?"겨우 ":"";return`${o?`돈이 들어가고 ${s}${n} 뒤였습니다.`:`돈이 들어간 지 ${s}${n} 됐습니다.`}${t.tie.clue==="crowd"?" 그중 누구일 수도 있습니다.":""}`},inside:{in:"다른 AnomaPay 계좌에서 온 돈이라면, 들어온 것이 남에게 보이지 않습니다.",out:"다른 AnomaPay 계좌로 보낸 돈이라면, 나간 것이 남에게 보이지 않습니다.",both:"AnomaPay 계좌끼리 주고받은 돈이라면 남에게 보이지 않습니다."},reason:e=>{const{about:t,unsure:o,within:n,way:[s,...a]}=e;if(!s)return n?"다른 AnomaPay 계좌에서 온 돈입니다. 그 계좌에 언제 들어갔는지는 여기서 알 수 없습니다.":"들어온 돈을 본 적이 없어서 비교할 수 없습니다.";const{earlier:r,later:i,tie:c}=s,l=t!=="now",d=$t(c.minutes),b=l?"그사이":"돈이 들어간 뒤로";if(c.clue==="crowd")return`${b} 다른 이용자가 이만큼 ${Ge(i)} 일이 ${c.others}번 있었습니다. 그중 누구일 수도 있습니다.`;if(r.kind==="trade"&&i.kind==="out"&&t==="trade")return c.clue==="number"||c.clue==="size"||c.clue==="most"?`그 거래로 받은 돈이 그 뒤${o.includes("out")?"에":" 어떤 주소로"} 나갔습니다.`:`${d} 뒤에${o.includes("out")?"":" 어떤 주소로"} 돈이 나갔습니다.`;if(a.length||r.kind!=="in"){const O=`${c.clue==="habit"?"그중 한 번은":`그 ${r.kind==="in"?"입금은":r.kind==="out"?"송금은":et(r)==="buy"?"구매는":"판매는"}`} 누가 했는지 남이 ${a.every(M=>M.tie.level==="easy")?"쉽게 알 수 있습니다":"몇 사람으로 좁힐 수 있습니다"}.`;return c.clue==="most"?`${ke.eye.able(i,c.able,l)} ${c.able?"":`그래서 ${ke.eye.same(s)}은 누구나 알 수 있고, `}${O}`:`${ke.eye.clue(s)}입니다. ${O}`}switch(c.clue){case"most":return`${ke.eye.able(i,c.able,l)} ${i.paid?.symbol===Z?"금액을 줄이면 더 잘 숨습니다.":"기다려도 달라지지 않습니다."}`;case"number":return`${ke.eye.clue(s)}입니다. 그런 숫자는 아무리 오래 기다려도 다시 찾아낼 수 있습니다.`;case"soon":return l?`돈이 들어가고 겨우 ${d} 뒤였습니다.`:`돈이 들어간 지 겨우 ${d} 됐습니다.`;case"alone":return l?`돈이 들어가고 ${d} 뒤였는데, 세어 보니 그사이 이만큼 ${Ge(i)} 다른 이용자가 없습니다.`:`돈이 들어간 지 ${d} 됐고, 세어 보니 그 뒤로 이만큼 ${Ge(i)} 다른 이용자가 없습니다.`;case"pieces":return`돈 조각 ${c.pieces}개를 한 번에 ${l?"썼습니다":"씁니다"}. 몇 개인지는 남에게 보이고, 세 개부터는 드뭅니다.`;case"few":return c.others===void 0?`${b} 다른 이용자가 이만큼 ${Ge(i)} 일이 몇 번인지 지금은 알 수 없습니다.`:`${b} 다른 이용자가 이만큼 ${Ge(i)} 일은 ${c.others}번뿐입니다.`;default:return`${ke.eye.clue(s)}이라서 단서가 됩니다.`}},more:e=>`다른 거래 ${e}건은 누가 했는지 남이 쉽게 알 수 있습니다.`,same:e=>({sold:"산 사람과 판 사람이 같다는 것",traded:"두 거래를 같은 사람이 했다는 것",sent:"그 거래를 한 사람이 보냈다는 것"})[Ba(e)],twin:e=>{const t=ke.eye.clue(e);return`${e.tie.clue==="most"?is(e.later,"so"):`${t}${/전부$|그대로$/.test(t)?"라서":"이라서"}`}, ${ke.eye.same(e)}은 누구나 알 수 있습니다.`},short:e=>{const{level:t,way:o,twin:n}=e,s=n&&t!=="easy"?ke.eye.twin(n):t==="hard"&&e.habit?ke.eye.habit(e.habit.tie.times):"",[a]=o;if(!a)return[s,""];const r=ke.eye.head[t];return t==="hard"?[r,s?`다만 ${s}`:e.joined?"":ke.eye.brief(a)]:[r,[ke.eye.provided(e),s||ke.eye.brief(a)].filter(Boolean).join(" ")]},provided:e=>{const t=bo(e);return t?{in:"보통 주소에서 온 돈일 때만 그렇습니다.",out:"보통 주소로 보낸 돈일 때만 그렇습니다.",both:"보통 주소와 주고받은 돈일 때만 그렇습니다."}[t]:""},brief:e=>{const{earlier:t,later:o,tie:n}=e;return n.clue==="most"?ke.eye.able(o,n.able,!1):t.kind!=="in"||n.clue==="number"||n.clue==="size"?`${ke.eye.clue(e)}입니다.`:n.clue==="pieces"?`돈 조각 ${n.pieces}개를 한 번에 씁니다. 그러는 사람은 드뭅니다.`:n.clue==="soon"?`돈이 들어간 지 ${$t(n.minutes)}밖에 안 됐습니다.`:n.clue==="alone"?`돈이 들어간 뒤로 이만큼 ${Ge(o)} 다른 이용자가 없습니다.`:n.others===void 0?"그 뒤로 다른 이용자가 얼마나 있었는지 지금은 알 수 없습니다.":`돈이 들어간 뒤로 다른 이용자가 이만큼 ${Ge(o)} ${n.clue==="crowd"?`일이 ${n.others}번 있었습니다.`:`일은 ${n.others}번뿐입니다.`}`},unreal:({since:e,joined:t}={})=>t?`진짜 돈이고, 그 뒤로 다른 ${Se}명이 이만큼 넣었다면:`:`${e===void 0?"":`${$t(e)} 전에 넣은 `}진짜 돈이라면:`,supposed:(e,t)=>`${ke.eye.unreal(t)} ${e}`}},pe={en:be,ko:ke},ja={maxPerTrade:100,maxPerDay:300,stopLossPct:10,takeProfitPct:50},yo={maxPerTrade:[30,50,100,300],maxPerDay:[100,300,500,1e3],stopLossPct:[5,10,20,30],takeProfitPct:[20,50,100,200]},cs=e=>e!==void 0&&Object.hasOwn(yo,e),Ua=(e,t)=>Object.hasOwn(yo,e)&&(t===null||typeof t=="number"&&t>0&&(e==="stopLossPct"?t<100:t<=1e6));function Tc(e,t){const o=t.normalize("NFKC").trim().toLowerCase().replace(/(?<=\d),(?=\d{3}(?!\d))/g,""),[,n,s,a]=/^(?:[-+−]\s?)?(\$?)\s?(\d+(?:\.\d+)?)\s?(%|\$|usdt|usd|dollars?|bucks?|percent|pct|달러|불|퍼센트|프로)?$/.exec(o)??[];if(s===void 0)return;const r=a!==void 0&&/^(?:%|percent|pct|퍼센트|프로)$/.test(a);return(e==="maxPerTrade"||e==="maxPerDay"?r:n!==""||a!==void 0&&!r)?void 0:Number(s)}function ls(e,t,o){const n=(s,a)=>a!==null&&s-a>.001;if(n(t,e.maxPerTrade))return{rule:"maxPerTrade",limit:e.maxPerTrade};if(n(o+t,e.maxPerDay))return{rule:"maxPerDay",limit:e.maxPerDay}}const ds=1e-9,Pc=.05;function Mc(e,t,o){const n=[];for(const s of t){const a=o(s.symbol);if(a===void 0||s.amount<=0||s.cost<Pc)continue;const r=s.amount*a,i=(r/s.cost-1)*100,c={symbol:s.symbol,cost:s.cost,value:r,changePct:i};e.stopLossPct!==null&&!s.alerted&&i<=ds-e.stopLossPct?n.push({line:"stop",...c}):e.takeProfitPct!==null&&!s.cheered&&i>=e.takeProfitPct-ds&&n.push({line:"profit",...c})}return n}function Nc(e,t,o){return t.flatMap(n=>{const s=o(n.symbol);if(s===void 0||n.cost<=0)return[];const a=(n.amount*s/n.cost-1)*100;return n.alerted&&a>-(e.stopLossPct??0)/2?[{symbol:n.symbol,line:"stop"}]:n.cheered&&a<(e.takeProfitPct??0)/2?[{symbol:n.symbol,line:"profit"}]:[]})}function It(e,t){const o=e.filter(a=>a.symbol!==t.symbol),n=e.find(a=>a.symbol===t.symbol)??{symbol:t.symbol,amount:0,cost:0};if(t.side==="buy")return[...o,{symbol:t.symbol,amount:n.amount+t.amount,cost:n.cost+t.cash,alerted:!1,cheered:!1}];const s=Math.max(0,n.amount-t.amount);return s<=n.amount*1e-9?o:[...o,{...n,amount:s,cost:n.cost*(s/n.amount)}]}const Oo=e=>e==="handed"||e==="going"||e==="sent"||e==="unknown",Wa=10*6e4,Ic={account:void 0,cash:0,trail:void 0,syncedAt:void 0,extent:void 0,waitingTold:void 0,going:void 0,waitForCrowd:void 0,waitSum:void 0,waitLonger:void 0,putOff:void 0,visitedAt:void 0,visitAsked:void 0,unsaid:void 0},Oc=50,Ec=7*864e5;class Bc{data={users:{},orders:{}};leaving=[];save(){}settle(){}wasOff(t){return!1}erase(){return!0}meet(t){const o=this.person(t);return this.has(t)||(this.data.users[String(t)]=o,this.save()),o}user(t){return this.person(t)}person(t){return(this.has(t)?this.data.users[String(t)]:void 0)??{id:t,rules:{...ja},cash:0,positions:[],spent:[]}}update(t,o){const n=this.person(t);return o(n),this.has(t)&&this.save(),n}touch(t,o){o(this.person(t))}has(t){return Object.hasOwn(this.data.users,String(t))}whenLeaving(t){this.leaving.push(t)}remove(t){delete this.data.users[String(t)];for(const o of Object.values(this.data.orders))o.userId===t&&delete this.data.orders[o.id];for(const o of this.leaving)o(t);return this.erase()}dropAccount(t){for(const o of Object.values(this.data.orders))o.userId===t&&!o.practice&&delete this.data.orders[o.id];return Object.assign(this.person(t),Ic,{positions:[]}),this.erase()}users(){return Object.values(this.data.users)}putOrder(t){if(!this.has(t.userId))return;this.data.orders[t.id]=t;const o=Object.values(this.data.orders).filter(n=>n.userId===t.userId&&n.id!==t.id).sort((n,s)=>s.createdAt-n.createdAt);for(const{id:n}of o.slice(Oc-1))delete this.data.orders[n];this.save()}dropOldOrders(t){const o=Object.values(this.data.orders).filter(n=>t-n.createdAt>Ec);if(o.length){for(const{id:n}of o)delete this.data.orders[n];this.save()}}order(t){return Object.hasOwn(this.data.orders,t)?this.data.orders[t]:void 0}count(t,o=1){this.data.counts={...this.data.counts,[t]:this.counted(t)+o}}counted(t){return this.data.counts?.[t]??0}get settings(){return this.data.settings}keepSettings(t){this.data.settings=t,this.save()}awaits(t){return(this.user(t).going??[]).some(o=>Oo(o.state))}pending(t){return Object.values(this.data.orders).filter(o=>o.userId===t&&o.status==="pending")}updateOrder(t,o){this.order(t)&&(o(this.data.orders[t]),this.save())}}const Cc=()=>ra(9),Fa=()=>ra(4),Hn=(e,t)=>({buttons:[[e,t]],yes:e.data,no:t.data}),Ra=e=>[...e].reduce((t,o)=>t+(/\p{Script=Hangul}|\p{Extended_Pictographic}/u.test(o)?2:1),0);function ln(e){const t=[];for(const o of e){const n=t.at(-1);n?.length===1&&[...n,o].every(s=>Ra(s.text)<=18)?n.push(o):t.push([o])}return t}const Lc=(e,t)=>Array.from({length:Math.ceil(e.length/t)},(o,n)=>e.slice(n*t,(n+1)*t)),Ha=(e,t)=>Promise.race([Promise.resolve(t).catch(()=>{}),new Promise(o=>void setTimeout(()=>o(void 0),e).unref?.())]),dt=Wa/6e4,ht=e=>`██████ (${e})`,ne=e=>`${Ce(e)} USDT`,re=e=>Q(e.shelf==="stock"?`${e.name} (${e.symbol})`:e.short===e.name?e.short:`${e.name} (${e.short})`),wo=(e,t)=>Q(Io(e,t)),go=e=>Ra(ge(e))>12?e.short:ge(e),Ya=e=>e.slice(0,3).map(t=>Q(ge(t))).join(", "),Ne=e=>`${st.cash(e)} USDT`,$o=(e,t)=>Q(`${st.amount(e)} ${t.short}`),ut=e=>ne(Math.ceil(e*100*(1-1e-12))/100),Rt=e=>e<.02?Number((e*100).toPrecision(2)):Math.round(e*100),Je=e=>De(Math.abs(e)).replace("+",""),qa=(e,{symbol:t})=>/\d/.test(e)||["en","ko"].flatMap(o=>[t,_e(t,o).short,_e(t,o).name]).some(o=>e.toLowerCase().includes(o.toLowerCase())),ko={en:"My disk does not take the change at the moment, so an older copy is still there. I try again every minute until it is gone.",ko:"지금 제 디스크에 쓸 수가 없어서 예전 사본이 아직 남아 있습니다. 지워질 때까지 1분마다 다시 해 보겠습니다."},pt={en:e=>`1. In the wallet: Settings → Manage accounts → Open another account.
2. Open ${e?"the old one":"this one"} again: Settings → Other accounts on this phone.
3. Press “Send”, choose “My other account on this phone” and send everything, coin by coin.`,ko:e=>`1. 지갑에서 설정 → 계좌 관리 → 새 계좌 하나 더 만들기를 누르세요.
2. 설정 → 이 폰의 다른 계좌에서 ${e?"전에 쓰던":"이"} 계좌를 다시 여세요.
3. “보내기”를 누르고 “이 폰의 내 다른 계좌”를 골라, 코인을 하나씩 전부 보내세요.`},Dc=300*864e5,dn=(e,t,o,n=e)=>Kt(o,{timeZone:t,...n-e>Dc&&{year:"numeric"},month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(e),jc=(e,t,o,n)=>t?dn(e,t,o,n):`<tg-time unix="${Math.floor(e/1e3)}" format="Dt">${dn(e,"UTC",o,n)} UTC</tg-time>`,Uc=(e,t,o)=>Kt(o,{timeZone:t,timeZoneName:"long"}).formatToParts(e).find(n=>n.type==="timeZoneName").value,vo={en:`

Try <code>buy $10 PEPE</code>, <code>sell all PEPE</code> or <code>balance</code>.`,ko:`

<code>페페 10달러 사</code>, <code>페페 전부 팔아</code>, <code>잔고</code>처럼 보내 보세요.`},Xe=({paid:e,got:t})=>`${He(Q(e))} → ${Q(t)}`,Fe={b:{...pe.en.b,tryIt:"🧪 Try it with pretend money",openReal:"Open a real account",otherLang:"한국어",buy:"Buy",sell:"Sell",balance:"Balance",eye:"What others see",alerts:"Price alerts",plans:"Scheduled buys",add:"Deposit",out:"Send",more:"More",settings:"Settings",help:"Help",wallet:"Open my wallet",menu:"← Menu",back:"← Back",practiceOn:"🧪 Practice",practiceOff:"Leave practice",topUp:"+100 pretend USDT",approve:"Approve",approveOnPhone:"Approve in my wallet",cancel:"Cancel",again:"Try again",words:"Write down my 24 words",moveIn:"Move it into my hidden account",openDeposit:"Open the deposit screen",openSend:"Open the send screen",eyeOnPhone:"Open in my wallet",search:"Find my address",publicRecord:"Public record",chart:"Chart",sellAll:"Sell all",sellHalf:"Sell half",keep:"Keep it",skip:"Skip this time",buyNow:"Buy now",onceMore:"Buy once more",stopPlan:"Delete this schedule",alertMe:"Alert me instead",newAlert:"+ New alert",newPlan:"+ New scheduled buy",memes:"Memecoins",stocks:"Stocks",coins:"Coins",all:"All",most:"Nearly all",tradeList:"What can I trade?",changeLimit:"Change my limits",lines:"When a coin falls or rises",perTrade:"Per buy",perDay:"Per day",fall:"When it falls",rise:"When it rises",noLimit:"No limit",off:"Off",cover:"Cover amounts",uncover:"Show amounts openly",stopWaiting:"Stop waiting",waitMore:"Tell me again then",putOff:"Open the order I put off",notNow:"Not now",wasMe:"It was me",notMe:"That was not me",forget:"Delete everything",myData:"Delete my data",yes:"Yes, that is right",no:"No",up:e=>`Up ${e}%`,down:e=>`Down ${e}%`,claudeNow:"Ask Claude",claudeNo:"No, thanks",claudeOn:"Let Claude help",claudeOff:"Stop asking Claude",questions:"Questions",moreQuestions:"More questions",history:"Open my history"},buyFor:e=>`Buy for ${ne(e)}`,planFor:e=>`Schedule ${ne(e)}`,practiceTag:`🧪 <i>Practice</i>

`,start:(e,t,o)=>`<b>Everyone sees the trade. Not who made it.</b>

You trade ${t} memecoins, ${o} stock tokens, gold and other coins on BNB Chain. It happens inside AnomaPay, so your wallet address is not in the public record. If a stranger could still guess that it was you, I say so before you approve.

What it costs you is time: a minute per trade, and new money should rest before you trade with it. I tell you how long.`+(e?`

<i>This copy of the bot runs in practice mode only.</i>`:""),noAccount:"You have no account here yet. Open a real one, or try it with pretend money first.",practiceOn:e=>`🧪 <b>Practice is on</b>

You have ${st.cash(e)} pretend USDT. Prices are real, the money is not, and nothing is really bought or sold.

Tap a coin to buy it, or type <code>buy $10 PEPE</code>.`,othersJoined:`⏩ <b>${pe.en.joined}</b>, in practice only.

`,practiceToppedUp:e=>`You now have ${st.cash(e)} pretend USDT.`,practiceOff:"Practice is off. Your pretend money stays where it is: send <code>practice</code> to go back.",code:e=>`🔗 <b>Your number</b>: <code>${e}</code>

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

<i>Unofficial and open source, not made by Anoma, AnomaPay, Binance or Telegram. The bot takes no fee; AnomaPay does.</i>`,unclear:`I did not understand that.${vo.en}`,noWord:e=>`“${Q(e)}” is not a coin on AnomaPay’s list, and not a word I know.${vo.en}`,noAddress:(e,t)=>`${Q(e)} is not the address of a coin on AnomaPay’s list, so there is nothing to trade there.${t?`

If it belongs to somebody you want to pay, open “Send” in your wallet and paste it.`:""}`,noLink:"I do not know the coin behind that link, so it is probably not on AnomaPay’s list. To be sure, type its name.",noToken:e=>`${e?`“${Q(e)}” is not`:"That is not"} on AnomaPay’s list, so it cannot be traded there.`,notTradable:e=>`${Q(e)} can be held and sent inside AnomaPay, but not traded there right now.`,cashToken:"USDT is the money you trade with. Which coin would you like to buy or sell?",noAmount:"How much? For example <code>buy $10 PEPE</code> spends 10 USDT, and <code>alert PEPE -10%</code> waits for a 10% fall.",oneAtATime:`One order at a time, please: one coin, bought with USDT or sold for USDT.

For example <code>sell all PEPE</code>, and when that is done <code>buy $20 Tesla</code>.`,onlyUsdt:"All amounts are in USDT. One USDT is about one dollar, so <code>buy $10 PEPE</code> spends about 10 dollars.",onlyTimes:`I can ask you to buy one coin for a fixed amount, every day, every week or every month (from the 1st to the 28th). Nothing else runs on a schedule.

<code>buy $5 BNB every day at 9</code>
<code>buy $20 Tesla every Monday at 8pm</code>
<code>buy $50 gold every month on the 15th</code>`,alone:"I never trade by myself. I can tell you when a price is reached, and then you decide. Type for example <code>alert BNB above 1000</code>.",unsure:e=>`<b>Did I read that right?</b>

${e}`,wish:{buy:(e,t)=>`Buy ${re(e)} for ${ne(t)}`,sell:(e,t)=>`Sell ${t>=1?"all":`${Number((t*100).toFixed(1))}%`} of your ${re(e)}`},oddWords:e=>`

Words I do not know: ${e.slice(0,5).map(t=>`“${Q(t.slice(0,30))}”`).join(", ")}`,readByClaude:`

<i>I could not read your sentence, so Claude read it for me.</i>`,claudeToo:`

<i>I asked Claude as well. That did not help.</i>`,claudeAsk:`

May I ask Claude, an AI made by Anthropic, when I cannot read a sentence? Only that sentence goes there, exactly as you typed it, without your name or account. You can change this under Help.`,claudeOn:e=>`From now on I ask Claude when I cannot read a sentence.${e?" Please type yours again.":""}`,claudeOff:"All right. Nothing you type goes to Claude.",helpClaude:e=>`

<blockquote expandable><b>${e?"A sentence I cannot read goes to Claude":"May a sentence I cannot read go to Claude?"}</b>
Claude is an AI made by Anthropic. ${e?"Only that sentence goes there":"If you allow it, only that sentence goes there"}, just as you typed it, without your name or account. What looks like secret words, a key or an address never does.</blockquote>`,typedYes:e=>`Please press “${e}” below. A typed yes does not count, so that nothing happens by mistake.`,typedYesTo:"If something is waiting for your yes, please press its button. A typed yes does not count, so that nothing happens by mistake.",nothingOpen:`No order is waiting, so nothing will be traded.

Price alerts and scheduled buys can be stopped in their lists.`,tooLate:"It is already on its way and cannot be stopped. I will tell you here when it is done.",thanks:"You are welcome.",secret:(e,t,o)=>`🔒 <b>That looked like ${e==="words"?"secret words":"a secret key"}. ${t?"I deleted your message":"Please delete your message"}${o?"s":""}${t?"":" now"}</b>

I kept nothing. But chats with bots pass through Telegram’s servers, so ${e==="words"?"they":"it"} may no longer be secret.${e==="key"?`

If it was only the number of a transaction, all is well.`:""}

<b>If ${e==="words"?"they belong":"it belongs"} to an account of yours, move your money to a new one:</b>
${pt.en(!0)}

Type such a secret only in the wallet itself. I never ask for it.`,maybeWords:`I did not understand that. Try <code>buy $10 PEPE</code> or <code>balance</code>.

If these were secret words of an account, delete your message now and type them only in the wallet itself. I passed nothing on.`,oldButton:"That button no longer works.",pressIt:"Please press this button. Typing it does not open anything.",tooFast:"That was a lot at once. Please try again in a few seconds.",onlyText:"I can only read text. Type for example <code>buy $10 PEPE</code>, or tap Menu.",yourId:e=>`Your Telegram ID is <code>${e}</code>. If you run this bot, put it into OPERATOR_CHAT_ID to be told when something breaks.`,questions:`<b>Questions</b>

Tap one, or just type yours.`,asks:{what:"What is this bot?",instead:"Why not AnomaPay’s app?",private:"Is it private?",wait:"When should I trade?",safe:"Is my money safe?",words:"If I lose my phone",cost:"What does it cost?",time:"How long it takes",where:"Who can use it?",law:"A way around the rules?",gone:"If it all stops",stocks:"Are stocks real?",advice:"What should I buy?",history:"My history"},answers:{what:`<b>What is this bot?</b>

A trading bot that does not give away who trades. Your trades run inside AnomaPay, a private payment system by Anoma: everyone can see them in the public record, but not whose they are. Each time I tell you how well you are hidden, and I speak first when a price moves.

I am unofficial and open source, not made by Anoma, AnomaPay, Binance or Telegram. All of the code is public:
${Ze.replace("https://","")}`,instead:`<b>Why not AnomaPay’s own app?</b>

You can trade privately there, too. Here you also hear, before you approve, how easily a stranger could tell that the trade is yours, and what would hide you better. I watch your hidden balance and speak first. And an order is one line of chat.

Your account from there does not open here. But you can send money from it to your AnomaPay address here (in the wallet’s settings), and a stranger sees nothing of that.`,private:`<b>Can others tell that it was me?</b>

Not from the public record. It shows which coin, how much and when, but not who.

They can still guess, for example when you trade right after your money came in. “What others see” tells you how easy that is.

AnomaPay’s servers see each trade and your IP address, but get no name. I see your balance and your trades, to warn you in time. Telegram could read this chat.`,wait:`<b>Why wait, and how long?</b>

From your first trade on, there is no address that anybody could follow or copy. But everyone can see your deposit and its time, and a trade minutes later looks like yours. Once ten others have put in as much in between, it could be any of theirs, too. So a small trade is hidden sooner than a large one.

You wait once per deposit, not before every trade. You can also trade at once: then I say before you approve that it is easy to link to you.`,safe:`<b>Can you take my money?</b>

No. The key that moves money is on your phone. I only have view-only keys: I can look, but not pay. I look because I could not warn you by myself otherwise. If you would rather not have that, use the wallet alone, in a browser. It still warns you before each trade.

Still, start with very little. This is new and nobody has audited it. And someone who breaks into my server could show you a false wallet the next time you open it here, and that one could take your money.`,words:`<b>What if I lose my phone?</b>

Your 24 words bring everything back: open the wallet on a new phone and press “Restore with 24 words”. Without them nobody can do that, not even I.

You find them in the wallet’s settings. Write them on paper, and never type them into a chat.`,cost:`<b>What does it cost?</b>

I take nothing. AnomaPay takes a fee for carrying out a trade: about 0.03 USDT as far as we know. The price can also be a little worse than the market’s. The wallet shows both before you approve. After that you get what it says, at most half a percent less, or nothing is traded and your money stays.

Your first deposit also costs a network fee: about a cent, in BNB.`,time:`<b>How long does a trade take?</b>

About a minute. That is how long AnomaPay needs to hide who did it, so I am not for racing others to a coin.

You can close the wallet meanwhile. I will tell you here when it is done.`,where:`<b>Who can use it?</b>

Adults (18+), for personal use, wherever AnomaPay serves. It does not serve the United States, for example. Practice works everywhere.

Nobody asks for a name, an email or papers.

Telegram allows bots like me as long as their screens open in the phone’s browser and not inside Telegram.`,law:`<b>Is this a way around the rules?</b>

No. Every deposit, trade and payment goes through AnomaPay’s servers. Anoma says that AnomaPay follows the rules on knowing customers and against money laundering, and that whoever runs those servers checks for that. I add no way around it.

I am here to hide you from strangers who copy your trades or look into your wallet.`,gone:`<b>What if it all stops?</b>

If I stop: your money is in AnomaPay, not with me. Your 24 words open the same account in any browser, without me. Without them it would be out of reach, because only a page that I open can get at the key on your phone.

If AnomaPay stops: you cannot trade or take money out with me until it runs again. In November 2026 it froze accounts for a time while a fault was being repaired. Put in only what you can wait for.`,stocks:`<b>Are the stock tokens real shares?</b>

Not the share itself: what you hold is a token. Anoma says that each is backed by one real share, kept by a custodian. Only a Sandisk token stands for eight.

You buy and sell them here like any coin: for USDT, and without your address in the record.`,advice:`<b>What should I buy?</b>

That is for you to decide. I give no advice, and I do not know where a price goes.

I can show you what there is to trade, and tell you when a price moves.`,history:`<b>Where is my history?</b>

In the wallet, under “History”: every deposit, payment and trade, with its time.

For your own records, or for taxes, you can copy it there as a table.`},aboutCoin:(e,t)=>`${e.emoji} <b>${re(e)}</b>
${t===void 0?"No price at the moment":`Price now ${ue(t)} USDT`}

${e.shelf==="stock"?`${pe.en.stock(e.shares)}

`:""}I can tell you the price, and when it moves. Whether it is worth buying is for you to decide.`,list:(e,t,o)=>`<b>What you can trade</b>

<b>Memecoins</b>
${e}

<b>Stock tokens</b>
${t}

<b>Coins</b>
${o}

You buy and sell everything with USDT on BNB Chain.`,pickCoin:e=>`<b>What would you like to buy${e===void 0?"":` for ${ne(e)}`}?</b>
Tap one, or paste the contract address of a coin.`,pickAlertCoin:"🔔 <b>Which coin should I watch?</b>",pickWay:(e,t)=>`${e.emoji} <b>${re(e)}</b>

Shall I tell you when it has risen by ${t}%, or when it has fallen by ${t}%?`,pickAlertLine:(e,t)=>`${e.emoji} <b>${re(e)}</b>
Price now ${ue(t)} USDT

How far must it move before I tell you? Tap one, or type a price or a percentage.`,pickPlanCoin:"🗓️ <b>What would you like to buy regularly?</b>",pickPlanAmount:e=>`${e.emoji} <b>${re(e)}</b>

How much each time? Tap an amount, or type your own.`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${ne(t)} of ${re(e)}</b>

How often should I ask? For another time, type for example <code>buy $${Ce(t)} ${Q(e.short)} every Friday at 21:30</code>.`,orMany:(e,t,o)=>`

I read ${Ye(t)} as USDT. ${Ye(t)} ${Q(e.short)} would cost about ${ne(o)}.`,soMany:(e,t,o)=>`

${Ye(t)} ${Q(e.short)} would cost about ${ne(o)}. I take orders in USDT${o/t<5?"":", and you can buy less than one"}.`,pickAmount:(e,t,o,n="")=>`${e.emoji} <b>${re(e)}</b>
${t===void 0?"":`Price now ${ue(t)} USDT
`}You have ${Ne(o)} to spend${n}

How much would you like to spend? Tap an amount, or type your own. Round ones are common, so they stand out less.`,dayUsedUp:(e,t,o,n)=>`${e.emoji} <b>${re(e)}</b>${t===void 0?"":`
Price now ${ue(t)} USDT`}

Your limit is ${ne(o)} per day, and you have spent ${ne(n)} today. You can buy again tomorrow, or change the limit.`,pickSell:e=>`<b>What would you like to sell${e===void 0?"":e>=1?" all of":` ${Number((e*100).toFixed(1))}% of`}?</b>`,nothingToSell:"You have nothing to sell yet.",noneTraded:"What you have cannot be sold through me right now: it is not on my list of the coins that AnomaPay trades. It stays in your account. Your wallet has the newest list.",soMuch:(e,t)=>`

${e} is ${t>1?"more than you have":t<.001?"less than 0.1% of that":`about ${Rt(t)}% of that`}.`,pickShare:(e,t,o,n="")=>`${e.emoji} <b>${re(e)}</b>
You have ${$o(t,e)}${o===void 0?"":`, worth ${Ne(o)}`}${n}

How much would you like to sell? Tap one, or type for example 30%.

Exactly what you bought, or half of it, is easy to recognise, so I round the amount. Only “All” stays exact: to hide better, choose “Nearly all”.`,notHeld:e=>`You have no ${re(e)}.`,buyCard:(e,t,o,n,s)=>`<b>Buy ${re(e)} with ${ne(t)}</b>

${e.emoji} about ${wo(o,e)}
Price ${ue(n)} USDT

Nothing is bought until you approve${s?" in your wallet":""}. You have ${dt} minutes.`,sellCard:(e,t,o,n,s,a)=>`<b>Sell ${o>=1?"all":`${Rt(o)}% of`} your ${re(e)}</b>

${e.emoji} ${wo(t,e)}${o>=1?"":" (rounded)"}
💵 about ${ne(n)}${s===void 0?"":`
${De(s)} compared with what you paid`}

Nothing is sold until you approve${a?" in your wallet":""}. You have ${dt} minutes.`,paused:"AnomaPay has paused its service on BNB Chain for now. Your money is where it was. Please try again later.",noPrice:(e,t)=>t?`I have had no price for ${re(e)} since ${t}. Please try again later.`:`I could not get a price for ${re(e)} just now. Please try again in a moment.`,crumb:e=>`What you have of ${re(e)} is worth less than AnomaPay’s fee of about 0.03 USDT. A trade would leave nothing of it.`,tooLittle:(e,t)=>`You have ${Ne(e)} to spend, and this order needs ${ut(t)}.`,overTrade:(e,t)=>pe.en.over.trade(ne(e),ut(t)),overDay:(e,t,o)=>pe.en.over.day(ne(e),ne(t),ut(o)),noOrder:"No order was made. ",noPlan:"Nothing was scheduled. ",orderGone:"I cannot find that order.",orderClosed:"That order is already closed.",orderExpired:`The ${dt} minutes are over and the price may have moved. Try again to get a new one.`,orderChanged:"Your balance or your limits changed after I showed this order, so it was not made.",approveOnPhone:"Real orders are approved in your wallet: press the button under the order.",cancelled:"Cancelled. Nothing was traded.",cancelledRest:"Cancelled. What you approved before that is already on its way, though, and cannot be stopped. I will tell you here when it is done.",sent:(e,t)=>`📨 <b>Your order is on its way</b>
${ie(Fe.step[t==="buy"?"buying":"selling"](e))}

AnomaPay is now hiding who traded. That takes about a minute. You can close the wallet: I will tell you here when it is done.`,unknownOutcome:(e,t,o)=>`⏳ <b>No result yet for your order</b>
${ie(Fe.step[t==="buy"?"buying":"selling"](e))}

<b>Please do not order it again.</b> It could happen twice. Your money is not lost: either the trade went through, or your account is as it was.

${o?"AnomaPay did take the order. I will tell you here as soon as I can see how it ended.":"The connection broke while the order was being sent to AnomaPay, so it may or may not have arrived. I keep checking and will tell you here how it turned out."}`,failed:(e,t,o)=>`⚠️ <b>Your ${t==="buy"?"purchase":"sale"} did not go through</b>
${ie(re(e))}${o?`

${qa(o,e)?ie(Q(o)):Q(o)}`:""}`,step:{buying:e=>`Buying ${re(e)}`,selling:e=>`Selling ${re(e)}`,sending:e=>`Sending ${Q(e)}`,adding:e=>`Moving ${Q(e)} into your hidden account`},lost:(e,t,o=!1)=>`⚠️ <b>No sign of it after ${t} minutes</b>
${ie(e)}

${o?"It most likely did not go out. But a payment has no time limit and can still go out late, so look into the history in your wallet before you send it again.":"I treat it as not done and have stopped waiting. Your balance shows what you really have."}`,done:e=>`✅ <b>Your ${e==="buy"?"purchase":"sale"} is done</b>`,receipt:(e,t)=>ie(Xe(e)+(t===void 0?"":`, ${De(t)} compared with what you paid`)),watched:(e,t)=>{const o=[e!==null&&`falls ${e}%`,t!==null&&`rises ${t}%`].filter(Boolean).join(" or ");return o&&`

🔔 I will tell you when it ${o}.`},cashLeft:(e,t)=>`
AnomaPay fee: ${ie(e)}
Left to spend: ${ie(Ne(t))}`,inPublic:(e,t=!1,o="")=>`

👁️ ${e?"What others would see of a real trade":"What others see"}
<blockquote>Coin, amount, time: public
Trader: ${ht("hidden")}${t?`
An ordinary bot: your address`:""}</blockquote>${o}${t&&e?`
<i>${pe.en.shortened}</i>`:""}`,chartNote:"<i>If you open the chart, DexScreener sees your IP address and which coin you look at.</i>",recordNote:"<i>If you open the public record, BscScan sees your IP address and which trade you look at.</i>",elsewhere:(e,t,o)=>`❓ <b>A ${e==="buy"?"purchase":"sale"} was made${o?" while I was off":""}. Was that you?</b>
${ie(Xe(t))} (fee included)

${o?Fe.whileOff:Fe.notThroughMe}`,swapped:(e,t)=>`❓ <b>Coins were swapped${t?" while I was off":""}. Was that you?</b>
${ie(Xe(e))} (fee included)

${t?Fe.whileOff:Fe.notThroughMe}`,whileOff:"I was not running at that time, so your wallet could not tell me about it. If that was you, all is well. <b>If not, press the button below.</b>",notThroughMe:"This was done with your account but not through me, perhaps on another device. If that was you, all is well. <b>If not, press the button below at once.</b>",wasMe:"All right. I keep watching.",notMe:`⚠️ <b>Then somebody else knows your 24 words. Move your money now.</b>

${pt.en()}`,arrived:(e,t,o,n)=>`💵 <b>Now in your hidden account</b>
${ie(ne(e)+(Math.abs(t-e)<.01?"":`. You have ${Ne(t)} to spend.`))}

👁️ ${n?"A stranger can see that this money came in. If you trade right away, that trade is":"If it came from an ordinary address, a stranger can see that. A trade right away is then"} easy to link to you. The longer the money rests and the smaller the trade, the harder it is to tell.`+(o?`

<b>Last of 3 steps:</b> your first trade. Shall I tell you when you are better hidden?`:""),arrivedCoin:(e,t)=>`📥 <b>${t==="nothing"?"An unknown coin":"A coin"} has arrived</b>
${ie(He(Q(e)))}

`+{price:"To tell you about gain and loss, I count it as bought at the price of this moment.",name:"I could not get a price for it just now, so I cannot tell you about gain and loss.",nothing:"I cannot say what it is called, how much it is or what it is worth. If you do not know where it came from, leave it alone."}[t],sentOut:(e,t)=>`✅ <b>Your payment went through</b>
${ie(He(Q(e)))}

👁️ ${t?"A stranger can see the amount and the address it went to. No record says that it came from you, but if the amount matches a deposit or a sale of yours, they can guess.":"A stranger cannot see who paid whom, or how much."}`,leftUnasked:(e,t)=>`${t?"❓ <b>Money was sent while I was off. Was that you?</b>":"⚠️ <b>Did you send this money?</b>"}

${ie(He(Q(e)))} left your hidden account, and your wallet ${t?"could not tell me about it":"did not tell me about it"}. If you sent it yourself, all is well.

<b>If not, somebody else knows your 24 words. Move your money now.</b>
${pt.en()}`,waiting:e=>`📥 <b>Your deposit has arrived</b>

${ie(ne(e))} is still at your deposit address, where everyone can see it. Move it into your hidden account on the next screen.`,deposit:`➕ <b>Deposit</b>

Open the deposit screen. Your deposit address stands only there. Do not trust an address that is written in a chat.

I tell you here when the money has arrived.`,depositPractice:"In practice you get pretend money instead of making a deposit. In a real account, the deposit screen would open here.",withdraw:`📤 <b>Send money</b>

You send from the wallet yourself: I cannot move money. Once you have put in the address, that screen says what others will see.`,withdrawPractice:`📤 <b>Send money</b>

You do this in the wallet. Pretend money does not really leave. Once you have put in an address, that screen says what others would see.`,balanceUnread:"I have not been able to read your balance yet. Please try again in a moment.",balance:(e,t,o,n,s)=>`💰 <b>${Ne(e)}</b>${o?`
<i>without the coins that have no price right now</i>`:""}

${t.join(`
`)}${s?`

${s}`:""}

👁️ Others see: ${ht("hidden")}${n?`

<i>Read ${n} minutes ago</i>`:""}`,soonBought:e=>`What you just bought (${Q(ge(e))}) usually shows up here within a minute.`,soonSold:"The money from your sale usually shows up here within a minute.",cashLine:e=>`💵 Cash: ${Ne(e)}`,holding:(e,t,o,n)=>`${e.emoji} ${Q(ge(e))}: ${o===void 0?`${$o(t,e)} (no price right now)`:`${Ne(o)}${n===void 0?"":`, ${De(n)}`}`}`,nameless:e=>`${e.emoji} ${e.short}: not on my list of coins, so I cannot say how much it is`,eye:{...pe.en.eye,but:e=>`Even so: ${no(e)}`,title:"👁️ <b>What others see</b>",nothing:"Nothing about you is public yet.",estimate:"<i>This is a rule of thumb and can be wrong.</i>",canFind:"What a stranger can find",couldFind:"With real money, a stranger could find",line:(e,t)=>`
• ${e}  ${t}`,in:(e,t)=>t?`${Q(e)} came in`:`an address put in ${Q(e)}`,out:(e,t)=>t?`${Q(e)} went out`:`an address was paid ${Q(e)}`,onlyIf:{in:"if from an ordinary address",out:"if to an ordinary address"},trade:(e,t)=>`${Xe(e)}${t?" (fee included)":""}`,now:"right now",atAddress:e=>`${ne(e)} at your deposit address`,left:e=>`
… and ${e} more. The wallet shows them all.`,hidden:`

Trader, balance: ${ht("hidden")}`,practice:`

<i>Practice never reaches the public record.</i>`,sofar:(e,t)=>{if(t.others===void 0||t.way[0].tie.clue==="soon")return pe.en.eye.why(t);const[o,n]=Oa(e),s=i=>`${ne(i.amount)} or more ${lt(i.others)}`,a=!n||n.asPut?"":n.others?`, and ${s(n)}`:`, but never ${ne(n.amount)}`;return`Since your deposit, ${o?`others have put in ${s(o)}${a}`:`nobody else has put in even ${ne(n.amount)}`}.${t.joined?" In practice they come at a press.":""}${t.partly?` ${pe.en.eye.partly}`:""}${n?.asPut?` ${pe.en.eye.asPut(n.amount)}`:""}`},better:`<blockquote expandable><b>To hide better</b>
${Object.values(pe.en.eye.tips).map(e=>`• ${e}`).join(`
`)}

All money in AnomaPay lies at one address, and everyone can see it grow. So I count how often others have put in as much as you. It may be the same person twice.</blockquote>`},search:{result:e=>(e?`🔎 <b>Your address is in this record</b>

That should never happen: anyone can tell that your last trade was yours. Please stop trading here and tell us:
${$a.replace("https://","")}`:`🔎 <b>Your address is not in this record</b>

I read the whole public record of your last trade, and your deposit address is not in it.`)+`

I got the record from a public server. It knows that somebody looked at this trade, not who. If you open the record yourself, BscScan sees your IP address.`,silent:`🔎 <b>I could not look just now</b>

No public server has answered. Please try again in a moment.`},waitCrowdSet:(e,t,o,n)=>`🔔 <b>I will tell you when you are better hidden</b>

I wait until enough other users have put in ${ne(e)} or more. ${t===void 0?"How long that takes cannot be said right now.":pe.en.takes(t)} After that I will wait up to 12 more hours, so that nobody can work out when I told you.${o?`

I will bring your order back then.`:""}${n?`

Until then, please open your wallet once a week. Some browsers forget a page that nobody visits for that long. Your 24 words bring it back either way.`:""}`,askToVisit:`🔑 <b>Please open your wallet once</b>

You are waiting to be better hidden, and your wallet has not been opened for more than six days. Some browsers forget a page that nobody visits for a week, and your key with it. Opening it once is enough.

Your 24 words bring it back either way.`,notWaiting:"All right. I am not waiting any more.",goodMoment:(e,t,o,n,s)=>`👁️ <b>You are ${o==="well"?"well":"better"} hidden now</b>

Since your money came in, other users have put in ${ne(e)} or more ${lt(t)}. `+(o==="well"?"A trade of that size is hard to link to you now.":"If you trade that much now, a stranger could still narrow it down to a few people. ")+(o==="hint"?"It is about as much as you put in, and that stays a hint however long you wait. A smaller amount hides better.":o==="well"||n===void 0?"":pe.en.hardIn(n))+(s?`

The order you put off: ${ie(s)}`:""),noCount:e=>`👁️ <b>I cannot tell yet when you will be better hidden</b>

Since ${e} no public server has answered me, so I cannot see how much other users put in. I keep trying and will tell you once I know.

If you do not want to wait for that: the more time between your deposit and a trade, the better. A day is much better than an hour.`,late:e=>`<i>That was on ${e}. I could not tell you sooner.</i>`,stop:(e,t,o,n,s)=>`📉 <b>A coin is down ${s}% or more</b>
${ie(`${re(e)} is down ${Je(t)} since you bought it. You paid ${ne(o)}, now it is worth ${ne(n)}.`)}

Sell? Nothing is sold until you approve.

You can change the ${s}% in the settings.`,profit:(e,t,o,n,s)=>`📈 <b>A coin is up ${s}% or more</b>
${ie(`${re(e)} is up ${Je(t)} since you bought it. You paid ${ne(o)}, now it is worth ${ne(n)}.`)}

Take the profit? Nothing is sold until you approve.

You can change the ${s}% in the settings.`,kept:e=>`${re(e)} stays. I will stay quiet about it until the price has come halfway back, or you buy more.`,alerts:(e,t,o)=>{const n=[t!==null&&`falls ${t}%`,o!==null&&`rises ${o}%`].filter(Boolean).join(" or ");return`🔔 <b>Price alerts</b>

${e.length?`${e.join(`
`)}

Tap one below to delete it.`:"None yet."}

To add one, type <code>alert BNB above 1000</code> or <code>alert PEPE -10%</code>.${n&&`

I also tell you when a coin you bought ${n}.`}`},alertLine:(e,t,o)=>`${e.emoji} ${Q(ge(e))} ${t} ${ue(o)} USDT`,alertShort:(e,t,o)=>`${go(e)} ${t} ${ue(o)}`,alertHead:`🔔 <b>I will tell you when it happens</b>

`,alertSet:(e,t,o)=>`${e}

Now ${ue(t)} USDT. ${Je(o)==="0%"?"It is almost there.":`It has to ${o>0?"rise":"fall"} another ${Je(o)}.`}`,ofCost:(e,t)=>` That is ${e}% ${t} what you paid.`,alertPassed:(e,t)=>`${re(e)} is already there: ${ue(t)} USDT.`,alertFar:(e,t,o)=>`${e.emoji} <b>${re(e)}</b>

${ue(t)} USDT is far away from the price now, ${ue(o)} USDT. Is that the price you mean?`,untraded:`

AnomaPay does not trade this coin at the moment.`,alertHit:(e,t,o,n)=>`🔔 <b>${Q(ge(e))} reached ${ue(t)} USDT</b>

Now ${ue(o)} USDT, ${De(n)} since you set this alert.

Nothing was traded.`,later:pe.en.later,laterAsk:e=>`${He(Fe.later(e))}?`,laterSet:e=>`When the price is there, I will ask you: <b>${Fe.laterAsk(e)}</b>
Nothing is traded until you approve.`,laterDue:(e,t,o,n,s)=>`🔔 <b>${Q(ge(e))} reached ${ue(t)} USDT</b>

Now ${ue(o)} USDT, ${De(n)} since you asked.

${ie(Fe.laterAsk(s))} Nothing is ${s.side==="buy"?"bought":"sold"} until you approve.`,blind:(e,t)=>`⚠️ <b>I cannot watch some prices</b>
${ie(`${Ya(e)}${e.length>3?` and ${e.length-3} more`:""}`)}

No price has come in since ${t}. Until it is back, I cannot send you price alerts or tell you when a coin you bought has fallen or risen a lot. After that I go on watching by myself.`,tooManyAlerts:e=>`I keep up to ${e} alerts. Please delete one first.`,when:pe.en.when,plans:e=>`🗓️ <b>Scheduled buys</b>

${e.length?`${e.join(`
`)}

Tap one below to delete it.`:"None yet."}

To add one, type <code>buy $5 BNB every day at 9</code> or <code>buy $20 Tesla every Monday at 8pm</code>.

I only ask. Every buy still needs your approval.`,planLine:(e,t,o)=>`${e.emoji} ${ne(t)} of ${Q(ge(e))}, ${o}`,planShort:(e,t,o)=>`${go(e)} ${ne(t)}, ${o.every==="day"?"daily":o.every==="week"?(La[o.weekday??1]??"").slice(0,3):cn(o.monthday??1)} ${Ee(o.hour)}:${Ee(o.minute)}`,planSet:(e,t,o,n)=>`🗓️ <b>I will ask you when it is time</b>

${e}
First time: ${t}${o?` (${Q(o)})`:""}, or up to an hour later.${n}

Every buy still needs your approval.

👁️ The same amount at the same time, again and again, can be recognised as one person’s. So I ask at another minute each time. Change the amount now and then, too.`,countInUtc:`

I count in UTC until you have opened the wallet once. After that I count in your own time.`,planDue:(e,t,o,n)=>`🗓️ <b>Time for your scheduled buy</b>
${ie(`${e.emoji} ${ne(t)} of ${re(e)}${n===void 0?"":`. Price now ${ue(n)} USDT`}`)}
${He(o)}

Nothing is bought until you approve.`,planUntraded:e=>`🗓️ <b>Time for your scheduled buy, but it is not possible right now</b>
${ie(e)}

AnomaPay does not trade this coin at the moment. I will ask again next time.`,planMissed:(e,t)=>`🗓️ <b>A scheduled buy was missed</b>
${ie(e)}

Nothing was bought. I could not ask you on ${t}. I will ask again next time.`,planSkipped:"Skipped. I will ask again next time.",planGoing:"This scheduled buy is already on its way. I will tell you here when it is done.",planDone:e=>`This scheduled buy is already done: ${e}. I will ask again next time.`,planStopped:"Deleted. I will not ask for this one again.",tooManyPlans:e=>`I keep up to ${e} scheduled buys. Please delete one first.`,limit:e=>e===null?"no limit":ne(e),settings:e=>`⚙️ <b>Settings</b>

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

${ko.en}`)+`

Your account and your money are still in your wallet. If you want me to watch it again, switch that on in the wallet’s settings.`,notWatching:e=>`<b>I no longer watch your account</b>

I deleted its view-only keys, so I can neither read your balance nor warn you.${e?"":` ${ko.en}`}

These keys cannot be changed. If you think that somebody copied them before, open a new account in the wallet’s settings and move your money there. You can switch me on again there, too.`,profile:{short:"Trade on BNB Chain without showing your address. Everyone sees the trade, not who made it. Unofficial, open source.",about:`Everyone sees the trade. Not who made it.

• Trades run inside AnomaPay, so the public record never says who traded
• The key that moves money stays on your phone. The bot can only look
• It speaks first: price alerts, scheduled buys, and when a coin you bought falls or rises a lot
• Try everything with pretend money

Unofficial open-source project, not made by Anoma, AnomaPay or Binance.`,commands:{start:"Menu",buy:"Buy",sell:"Sell",balance:"What I have",stranger:"What others see",alerts:"Price alerts",plans:"Scheduled buys",settings:"Limits and other settings",practice:"Practice with pretend money",language:"English / 한국어",help:"What you can type",forget:"Delete what the bot knows about me"},menuButton:"Wallet"}},Re={b:{...pe.ko.b,tryIt:"🧪 가짜 돈으로 해 보기",openReal:"진짜 계좌 만들기",otherLang:"English",buy:"구매",sell:"판매",balance:"잔고",eye:"남이 보는 것",alerts:"가격 알림",plans:"예약 구매",add:"입금",out:"보내기",more:"더 보기",settings:"설정",help:"도움말",wallet:"내 지갑 열기",menu:"← 메뉴",back:"← 뒤로",practiceOn:"🧪 연습",practiceOff:"연습 끝내기",topUp:"가짜 돈 100 USDT 더",approve:"승인",approveOnPhone:"지갑에서 승인하기",cancel:"취소",again:"다시 해 보기",words:"24개 단어 적어 두기",moveIn:"비공개 계좌로 옮기기",openDeposit:"입금 화면 열기",openSend:"보내기 화면 열기",eyeOnPhone:"지갑에서 보기",search:"내 주소 찾아보기",publicRecord:"공개 기록",chart:"차트",sellAll:"전부 판매",sellHalf:"절반 판매",keep:"그냥 두기",skip:"이번은 건너뛰기",buyNow:"지금 구매",onceMore:"한 번 더 구매",stopPlan:"예약 지우기",alertMe:"사지 말고 알림만",newAlert:"+ 알림 추가",newPlan:"+ 예약 추가",memes:"밈코인",stocks:"주식 토큰",coins:"코인",all:"전부",most:"거의 전부",tradeList:"살 수 있는 것 보기",changeLimit:"한도 바꾸기",lines:"내릴 때·오를 때 알림",perTrade:"한 번에",perDay:"하루에",fall:"내릴 때",rise:"오를 때",noLimit:"제한 없음",off:"끄기",cover:"금액 가리기",uncover:"금액 그대로 보이기",stopWaiting:"기다리지 않기",waitMore:"그때 다시 알림 받기",putOff:"미뤄 둔 주문 열기",notNow:"지금은 안 함",wasMe:"내가 보냈습니다",notMe:"내가 한 것이 아닙니다",forget:"모두 지우기",myData:"내 정보 지우기",yes:"네, 맞습니다",no:"아니요",up:e=>`${e}% 오르면`,down:e=>`${e}% 내리면`,claudeNow:"Claude에게 묻기",claudeNo:"묻지 않기",claudeOn:"Claude 도움 켜기",claudeOff:"Claude 도움 끄기",questions:"자주 묻는 것",moreQuestions:"다른 질문",history:"거래 내역 열기"},buyFor:e=>`${ne(e)}어치 구매`,planFor:e=>`${ne(e)}로 예약하기`,practiceTag:`🧪 <i>연습</i>

`,start:(e,t,o)=>`<b>거래는 보여도, 누군지는 안 보입니다.</b>

BNB Chain의 밈코인 ${t}가지, 주식 토큰 ${o}가지, 금과 다른 코인을 사고팝니다. 거래는 AnomaPay 안에서 하므로 공개 기록에 지갑 주소가 남지 않습니다. 그래도 누가 했는지 짐작할 수 있는 거래라면, 승인하기 전에 말씀드립니다.

대신 시간이 듭니다. 거래에 1분쯤 걸리고, 새로 넣은 돈은 좀 두었다가 쓰는 것이 좋습니다. 얼마나 둘지는 그때 알려 드립니다.`+(e?`

<i>지금 이 봇은 연습 모드로만 돌고 있습니다.</i>`:""),noAccount:"아직 계좌가 없습니다. 진짜 계좌를 만들거나, 가짜 돈으로 먼저 해 보세요.",practiceOn:e=>`🧪 <b>연습을 시작합니다</b>

가짜 돈 ${st.cash(e)} USDT가 있습니다. 가격은 진짜이고 돈은 가짜라서, 실제로는 아무것도 사고팔지 않습니다.

코인을 누르면 살 수 있습니다. <code>페페 10달러 사</code>라고 보내도 됩니다.`,othersJoined:`⏩ <b>${pe.ko.joined}.</b> 연습에서만 됩니다.

`,practiceToppedUp:e=>`가짜 돈이 ${st.cash(e)} USDT가 됐습니다.`,practiceOff:"연습을 끝냈습니다. 가짜 돈은 그대로 두었습니다. <code>연습</code>이라고 보내면 돌아갑니다.",code:e=>`🔗 <b>입력할 숫자</b>: <code>${e}</code>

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

<i>비공식 오픈소스 프로젝트입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 이 봇이 받는 수수료는 없고, AnomaPay 수수료는 따로 있습니다.</i>`,unclear:`무슨 뜻인지 모르겠습니다.${vo.ko}`,noWord:e=>`“${Q(e)}”: AnomaPay 목록에 있는 코인도 아니고, 제가 아는 말도 아닙니다.${vo.ko}`,noAddress:(e,t)=>`${Q(e)}: AnomaPay 목록에 있는 코인의 주소가 아니라서 거래할 수 없습니다.${t?`

돈을 보낼 사람의 주소라면, 지갑에서 “보내기”를 열고 붙여 넣으세요.`:""}`,noLink:"그 링크가 어떤 코인인지 모르겠습니다. AnomaPay 목록에 없는 코인일 것입니다. 확실히 하려면 코인 이름을 적어 주세요.",noToken:e=>`${e?`“${Q(e)}”: `:""}AnomaPay 목록에 없어서 거래할 수 없습니다.`,notTradable:e=>`${Q(e)}: AnomaPay 안에 두거나 보낼 수는 있지만, 지금은 거래할 수 없습니다.`,cashToken:"USDT는 거래할 때 쓰는 돈입니다. 어떤 코인을 사거나 팔까요?",noAmount:"얼마나 할까요? <code>페페 10달러 사</code>는 10 USDT어치를 사고, <code>페페 10% 내리면 알려줘</code>는 10% 내리기를 기다립니다.",oneAtATime:`주문은 한 번에 하나씩만 받습니다. 코인 하나를 USDT로 사거나, 팔아서 USDT로 받습니다.

예: <code>페페 전부 팔아</code>, 끝나면 <code>테슬라 20달러 사</code>`,onlyUsdt:"금액은 모두 USDT입니다. 1 USDT는 약 1달러라서, <code>페페 10달러 사</code>는 10달러쯤 쓰는 주문입니다.",onlyTimes:`예약은 코인 하나를 정한 금액만큼 매일, 매주, 매달(1일~28일) 사는 것만 됩니다. 때가 되면 살지 물어봅니다.

<code>매일 9시 비앤비 5달러 사줘</code>
<code>매주 월요일 저녁 8시 테슬라 20달러 사줘</code>
<code>매달 15일 금 50달러 사줘</code>`,alone:"저는 혼자서 사고팔지 않습니다. 가격이 되면 알려 드릴 수는 있습니다. 그때 직접 정하시면 됩니다. 예: <code>비앤비 1000 넘으면 알려줘</code>",unsure:e=>`<b>이렇게 읽은 것이 맞나요?</b>

${e}`,wish:{buy:(e,t)=>`${re(e)} ${ne(t)}어치 구매`,sell:(e,t)=>`${re(e)} ${t>=1?"전부":`${Number((t*100).toFixed(1))}%`} 판매`},oddWords:e=>`

모르는 말: ${e.slice(0,5).map(t=>`“${Q(t.slice(0,30))}”`).join(", ")}`,readByClaude:`

<i>제가 읽지 못한 문장이라 Claude가 대신 읽었습니다.</i>`,claudeToo:`

<i>Claude에게도 물어봤지만 알아내지 못했습니다.</i>`,claudeAsk:`

제가 못 읽는 문장은 Anthropic의 AI인 Claude에게 물어봐도 될까요? 그 문장만 쓰신 그대로 보내고, 이름이나 계좌는 보내지 않습니다. 도움말에서 언제든 바꿀 수 있습니다.`,claudeOn:e=>`이제 못 읽는 문장은 Claude에게 물어보겠습니다.${e?" 방금 쓰신 문장을 다시 보내 주세요.":""}`,claudeOff:"알겠습니다. 쓰신 글은 Claude에게 보내지 않습니다.",helpClaude:e=>`

<blockquote expandable><b>${e?"못 읽는 문장은 Claude에게 묻습니다":"못 읽는 문장을 Claude에게 물어봐도 될까요?"}</b>
Claude는 Anthropic의 AI입니다. ${e?"그 문장만":"허락하시면 그 문장만"} 쓰신 그대로 보내고, 이름이나 계좌는 보내지 않습니다. 비밀 단어, 열쇠, 주소처럼 보이는 글은 보내지 않습니다.</blockquote>`,typedYes:e=>`아래 “${e}” 버튼을 눌러 주세요. 실수로 일어나는 일이 없도록, 글로 쓴 대답은 승인으로 치지 않습니다.`,typedYesTo:"승인을 기다리는 것이 있으면 그 버튼을 눌러 주세요. 실수로 일어나는 일이 없도록, 글로 쓴 대답은 승인으로 치지 않습니다.",nothingOpen:`기다리는 주문이 없습니다. 아무것도 거래되지 않습니다.

가격 알림과 예약은 각 목록에서 지울 수 있습니다.`,tooLate:"이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.",thanks:"별말씀을요.",secret:(e,t)=>`🔒 <b>${e==="words"?"비밀 단어":"비밀 열쇠"}처럼 보입니다. ${t?"보내신 글을 지웠습니다":"보내신 글을 지금 지워 주세요"}</b>

저는 남겨 두지 않았습니다. 하지만 봇과의 대화는 텔레그램 서버를 거치기 때문에, 이제 비밀이 아닐 수 있습니다.${e==="key"?`

거래 번호였다면 괜찮습니다.`:""}

<b>쓰고 계신 계좌의 것이라면 돈을 새 계좌로 옮기세요.</b>
${pt.ko(!0)}

이런 비밀은 지갑 화면에만 적으세요. 저는 절대 묻지 않습니다.`,maybeWords:`무슨 뜻인지 모르겠습니다. <code>페페 10달러 사</code>나 <code>잔고</code>처럼 보내 보세요.

혹시 계좌의 비밀 단어였다면 지금 그 글을 지우고, 지갑 화면에만 적으세요. 저는 아무 데도 넘기지 않았습니다.`,oldButton:"이 버튼은 이제 쓸 수 없습니다.",pressIt:"이 버튼을 눌러 주세요. 글로 쓰면 열리지 않습니다.",tooFast:"한꺼번에 너무 많이 왔습니다. 몇 초 뒤에 다시 해 주세요.",onlyText:"저는 글자만 읽을 수 있습니다. <code>페페 10달러 사</code>처럼 적거나 메뉴를 눌러 주세요.",yourId:e=>`텔레그램 ID는 <code>${e}</code>입니다. 이 봇을 직접 운영한다면 이 ID를 OPERATOR_CHAT_ID에 넣으세요. 고장이 나면 알림을 받습니다.`,questions:`<b>자주 묻는 것</b>

하나를 누르거나, 그냥 적어서 물어보세요.`,asks:{what:"이 봇은 뭔가요?",instead:"AnomaPay 앱과의 차이",private:"정말 안 보이나요?",wait:"언제 거래해야 하나요?",safe:"돈은 안전한가요?",words:"폰을 잃어버리면?",cost:"수수료는 얼마?",time:"얼마나 걸리나요?",where:"누가 쓸 수 있나요?",law:"규제를 피하나요?",gone:"서비스가 멈추면?",stocks:"진짜 주식인가요?",advice:"뭘 사면 좋나요?",history:"거래 내역"},answers:{what:`<b>이 봇은 무엇인가요?</b>

누가 거래했는지 드러내지 않는 거래 봇입니다. 거래는 Anoma가 만든 결제 시스템 AnomaPay 안에서 합니다. 공개 기록에서 거래는 누구나 볼 수 있지만, 누구의 거래인지는 볼 수 없습니다. 거래할 때마다 얼마나 잘 숨었는지 알려 드리고, 가격이 움직이면 먼저 말을 겁니다.

비공식 오픈소스입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 코드는 전부 공개되어 있습니다.
${Ze.replace("https://","")}`,instead:`<b>AnomaPay 앱이 있는데, 이 봇은 무엇이 다른가요?</b>

그 앱에서도 비공개로 거래할 수 있습니다. 여기서는 승인하기 전에, 누가 했는지 남이 얼마나 쉽게 알 수 있는지와 어떻게 하면 더 잘 숨는지도 알려 드립니다. 비공개 계좌의 잔고를 지켜보다가 먼저 말을 걸고, 주문은 채팅 한 줄이면 됩니다.

거기서 쓰던 계좌를 여기서 열 수는 없습니다. 대신 그 계좌에서 이 지갑의 AnomaPay 주소(지갑 설정에 있습니다)로 돈을 보낼 수 있습니다. 남에게는 보이지 않습니다.`,private:`<b>누가 했는지 정말 안 보이나요?</b>

공개 기록에는 안 보입니다. 어떤 코인을 얼마나 언제 거래했는지만 남습니다.

그래도 짐작은 할 수 있습니다. 돈이 들어온 직후에 거래하면 특히 쉽습니다. 얼마나 쉬운지는 “남이 보는 것”에서 알려 드립니다.

AnomaPay 서버는 거래를 하나하나 보고 IP 주소도 보지만, 이름은 모릅니다. 저는 제때 알려 드리려고 잔고와 거래를 봅니다. 텔레그램은 이 채팅을 볼 수 있습니다.`,wait:`<b>왜, 얼마나 기다리나요?</b>

첫 거래부터, 남이 따라오거나 베낄 주소는 없습니다. 다만 입금은 시각까지 누구나 봅니다. 몇 분 뒤에 거래하면 같은 사람으로 보입니다. 그사이 다른 열 명도 그만큼 넣으면 누구 것인지 알기 어려워집니다. 그래서 작은 거래가 큰 거래보다 빨리 숨습니다.

입금할 때마다 한 번이면 되고, 거래할 때마다 기다리지는 않습니다. 바로 거래할 수도 있습니다. 그러면 누가 했는지 남이 쉽게 알 수 있다고, 승인하기 전에 말해 드립니다.`,safe:`<b>봇이 돈을 가져갈 수 있나요?</b>

아니요. 돈을 움직이는 열쇠는 폰에 있습니다. 저에게는 보기 전용 열쇠만 있어서, 볼 수는 있어도 보낼 수는 없습니다. 보지 않으면 제가 먼저 알려 드릴 수도 없습니다. 그것도 싫으시면 브라우저에서 지갑만 쓰세요. 거래하기 전의 경고는 그대로 나옵니다.

그래도 아주 적은 돈으로 시작하세요. 새로 만든 것이고 보안 감사를 받지 않았습니다. 누가 제 서버에 침입하면, 다음에 여기서 지갑을 열 때 조작된 지갑을 보여 주고 돈을 가져갈 수도 있습니다.`,words:`<b>폰을 잃어버리면요?</b>

24개 단어가 있으면 전부 되찾습니다. 새 폰에서 지갑을 열고 “24개 단어로 되찾기”를 누르세요. 단어가 없으면 저도, 다른 누구도 되찾아 드릴 수 없습니다.

단어는 지갑 설정에 있습니다. 종이에 적어 두고, 채팅에는 절대 적지 마세요.`,cost:`<b>수수료는 얼마인가요?</b>

저는 아무것도 받지 않습니다. 거래를 처리하는 수수료를 AnomaPay가 받습니다. 한 번에 0.03 USDT쯤이었습니다. 가격이 시장보다 조금 나쁠 수도 있습니다. 둘 다 승인하기 전에 지갑에 나옵니다. 승인하면 화면에 나온 만큼 받습니다. 0.5%까지는 적을 수 있고, 거래가 안 되면 돈은 그대로입니다.

처음 입금할 때는 네트워크 수수료도 듭니다. BNB로 1센트어치쯤입니다.`,time:`<b>거래는 얼마나 걸리나요?</b>

1분쯤 걸립니다. AnomaPay가 누가 했는지 가리는 데 걸리는 시간입니다. 그래서 남보다 먼저 사는 용도로는 맞지 않습니다.

그동안 지갑을 닫아도 됩니다. 끝나면 여기로 알려 드립니다.`,where:`<b>누가 쓸 수 있나요?</b>

만 18세 이상이 개인 용도로 쓸 수 있고, AnomaPay가 서비스하는 곳이어야 합니다. 예를 들어 미국에서는 안 됩니다. 연습은 어디서나 됩니다.

이름도, 이메일도, 신분증도 묻지 않습니다.

텔레그램은 저 같은 봇을 허용합니다. 다만 화면이 텔레그램 안이 아니라 폰의 브라우저에서 열려야 합니다.`,law:`<b>규제를 피하는 도구인가요?</b>

아닙니다. 입금, 거래, 송금이 모두 AnomaPay의 서버를 거칩니다. Anoma의 설명으로는 AnomaPay는 본인 확인과 자금세탁 방지 규정을 지키고, 서버를 운영하는 쪽이 그것을 확인합니다. 저에게도 그것을 피하는 길은 없습니다.

제가 가려 드리는 상대는 거래를 베끼거나 지갑을 들여다보는 남들입니다.`,gone:`<b>서비스가 멈추면요?</b>

제가 멈추면: 돈은 제가 아니라 AnomaPay 안에 있습니다. 24개 단어가 있으면 저 없이도 아무 브라우저에서나 같은 계좌를 엽니다. 단어가 없으면 돈을 꺼낼 수 없습니다. 폰에 있는 열쇠는 제가 여는 화면에서만 꺼낼 수 있기 때문입니다.

AnomaPay가 멈추면: 다시 돌 때까지는 이 봇으로 거래하거나 돈을 뺄 수 없습니다. 2026년 11월에는 고장을 고치느라 한동안 계좌를 멈춘 일이 있었습니다. 기다릴 수 있는 돈만 넣으세요.`,stocks:`<b>주식 토큰은 진짜 주식인가요?</b>

주식 그 자체는 아니고, 갖게 되는 것은 토큰입니다. Anoma의 설명으로는 토큰마다 진짜 주식 한 주를 수탁 기관이 보관합니다. 샌디스크만 토큰 하나가 여덟 주입니다.

여기서는 다른 코인처럼 USDT로 사고팝니다. 공개 기록에 주소가 남지 않는 것도 같습니다.`,advice:`<b>무엇을 사면 좋을까요?</b>

그건 직접 정하셔야 합니다. 저는 추천하지 않고, 가격이 어디로 갈지도 모릅니다.

거래할 수 있는 것을 보여 드리고, 가격이 움직이면 알려 드릴 수는 있습니다.`,history:`<b>거래 내역은 어디에 있나요?</b>

지갑의 “거래 내역”에 입금, 송금, 거래가 시각까지 모두 있습니다.

세금 신고처럼 기록이 필요할 때는 거기서 표로 복사할 수 있습니다.`},aboutCoin:(e,t)=>`${e.emoji} <b>${re(e)}</b>
${t===void 0?"지금 가격 없음":`지금 가격 ${ue(t)} USDT`}

${e.shelf==="stock"?`${pe.ko.stock(e.shares)}

`:""}가격과 그 움직임은 알려 드릴 수 있지만, 사도 좋은지는 직접 정하셔야 합니다.`,list:(e,t,o)=>`<b>거래할 수 있는 것</b>

<b>밈코인</b>
${e}

<b>주식 토큰</b>
${t}

<b>코인</b>
${o}

모두 BNB Chain의 USDT로 사고팝니다.`,pickCoin:e=>`<b>${e===void 0?"":`${ne(e)}로 `}무엇을 살까요?</b>
하나를 누르거나, 코인의 컨트랙트 주소를 붙여 넣으세요.`,pickAlertCoin:"🔔 <b>어떤 코인을 지켜볼까요?</b>",pickWay:(e,t)=>`${e.emoji} <b>${re(e)}</b>

${t}% 오르면 알려 드릴까요, ${t}% 내리면 알려 드릴까요?`,pickAlertLine:(e,t)=>`${e.emoji} <b>${re(e)}</b>
지금 가격 ${ue(t)} USDT

얼마나 움직이면 알려 드릴까요? 하나를 누르거나, 가격이나 %를 적어 주세요.`,pickPlanCoin:"🗓️ <b>무엇을 정기적으로 살까요?</b>",pickPlanAmount:e=>`${e.emoji} <b>${re(e)}</b>

한 번에 얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요.`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${re(e)} ${ne(t)}어치</b>

얼마나 자주 물어볼까요? 다른 시간은 <code>매주 금요일 밤 9시 ${Q(ge(e))} ${Ce(t)}달러 사줘</code>처럼 보내면 됩니다.`,orMany:(e,t,o)=>`

숫자만 적으셔서 USDT로 읽었습니다. ${Q(e.short)} ${Ye(t)}개라면 약 ${ne(o)}입니다.`,soMany:(e,t,o)=>`

${Q(e.short)} ${Ye(t)}개는 약 ${ne(o)}입니다. 주문은 USDT 금액으로 ${o/t<5?"받습니다":"받고, 1개보다 적게도 살 수 있습니다"}.`,pickAmount:(e,t,o,n="")=>`${e.emoji} <b>${re(e)}</b>
${t===void 0?"":`지금 가격 ${ue(t)} USDT
`}쓸 수 있는 돈 ${Ne(o)}${n}

얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요. 딱 떨어지는 금액은 다른 이용자들도 많이 써서 덜 눈에 띕니다.`,dayUsedUp:(e,t,o,n)=>`${e.emoji} <b>${re(e)}</b>${t===void 0?"":`
지금 가격 ${ue(t)} USDT`}

지금 한도는 하루에 ${ne(o)}이고, 오늘 ${ne(n)}를 썼습니다. 내일 다시 살 수 있고, 한도를 바꿔도 됩니다.`,pickSell:e=>`<b>무엇을 ${e===void 0?"":e>=1?"전부 ":`${Number((e*100).toFixed(1))}% `}팔까요?</b>`,nothingToSell:"아직 팔 것이 없습니다.",noneTraded:"가지고 계신 코인은 지금 저를 통해 팔 수 없습니다. 제가 아는 AnomaPay 거래 목록에 없는 코인입니다. 코인은 계좌에 그대로 있습니다. 가장 새로운 목록은 지갑에 있습니다.",soMuch:(e,t)=>`

${e}: ${t>1?"가진 것보다 많습니다":t<.001?"가진 것의 0.1%도 안 됩니다":`가진 것의 약 ${Rt(t)}%입니다`}.`,pickShare:(e,t,o,n="")=>`${e.emoji} <b>${re(e)}</b>
가진 양 ${$o(t,e)}${o===void 0?"":`, 지금 ${Ne(o)}`}${n}

얼마나 팔까요? 하나를 누르거나, 30%처럼 적어 주세요.

산 수량 그대로나 딱 절반을 팔면 남이 알아보기 쉬워서, 딱 떨어지는 수량으로 맞춰 드립니다. “전부”만은 맞출 수 없으니, 더 잘 숨으려면 “거의 전부”를 고르세요.`,notHeld:e=>`${re(e)}: 가지고 있지 않습니다.`,buyCard:(e,t,o,n,s)=>`<b>${ne(t)}로 ${re(e)} 구매</b>

${e.emoji} 약 ${wo(o,e)}
가격 ${ue(n)} USDT

${s?"지갑에서 ":""}승인하기 전에는 사지 않습니다. ${dt}분 동안 승인할 수 있습니다.`,sellCard:(e,t,o,n,s,a)=>`<b>${re(e)} ${o>=1?"전부":`${Rt(o)}%`} 판매</b>

${e.emoji} ${wo(t,e)}${o>=1?"":" (딱 떨어지게)"}
💵 약 ${ne(n)}${s===void 0?"":`
구매가보다 ${De(s)}`}

${a?"지갑에서 ":""}승인하기 전에는 팔지 않습니다. ${dt}분 동안 승인할 수 있습니다.`,paused:"AnomaPay가 지금 BNB Chain 서비스를 멈춰 두었습니다. 돈은 그대로 있습니다. 나중에 다시 해 주세요.",noPrice:(e,t)=>t?`${re(e)}: ${t}부터 가격이 들어오지 않습니다. 나중에 다시 해 주세요.`:`${re(e)} 가격을 지금 가져오지 못했습니다. 잠시 뒤 다시 해 주세요.`,crumb:e=>`${re(e)}: 가진 것이 AnomaPay 수수료(0.03 USDT쯤)만큼도 안 됩니다. 거래해도 남는 것이 없습니다.`,tooLittle:(e,t)=>`쓸 수 있는 돈은 ${Ne(e)}인데 이 주문은 ${ut(t)}입니다.`,overTrade:(e,t)=>pe.ko.over.trade(ne(e),ut(t)),overDay:(e,t,o)=>pe.ko.over.day(ne(e),ne(t),ut(o)),noOrder:"주문을 넣지 않았습니다. ",noPlan:"예약하지 않았습니다. ",orderGone:"그 주문을 찾지 못했습니다.",orderClosed:"이미 끝난 주문입니다.",orderExpired:`${dt}분이 지나 가격이 바뀌었을 수 있습니다. 다시 하면 새 가격으로 보여 드립니다.`,orderChanged:"주문을 보여 드린 뒤에 잔고나 한도가 바뀌어서 이 주문은 넣지 않았습니다.",approveOnPhone:"진짜 주문은 지갑에서 승인합니다. 주문 아래 버튼을 눌러 주세요.",cancelled:"취소했습니다. 아무것도 거래하지 않았습니다.",cancelledRest:"취소했습니다. 다만 그 전에 승인하신 것은 이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.",sent:(e,t)=>`📨 <b>주문이 나갔습니다</b>
${ie(Re.step[t==="buy"?"buying":"selling"](e))}

지금 AnomaPay가 거래한 사람을 가리는 작업을 하고 있습니다. 1분쯤 걸립니다. 지갑은 닫아도 됩니다. 끝나면 여기로 알려 드립니다.`,unknownOutcome:(e,t,o)=>`⏳ <b>주문 결과를 기다립니다</b>
${ie(Re.step[t==="buy"?"buying":"selling"](e))}

<b>다시 주문하지 마세요.</b> 같은 거래가 두 번 될 수 있습니다. 돈은 사라지지 않습니다. 거래가 됐거나, 아니면 계좌가 그대로입니다.

${o?"AnomaPay가 주문을 받은 것까지는 확인했습니다. 어떻게 끝났는지 보이는 대로 여기로 알려 드립니다.":"AnomaPay에 보내다가 연결이 끊겨서, 도착했을 수도 있고 아닐 수도 있습니다. 계속 확인하고, 어떻게 됐는지 여기로 알려 드립니다."}`,failed:(e,t,o)=>`⚠️ <b>${t==="buy"?"사지":"팔지"} 못했습니다</b>
${ie(re(e))}${o?`

${qa(o,e)?ie(Q(o)):Q(o)}`:""}`,step:{buying:e=>`${re(e)} 구매`,selling:e=>`${re(e)} 판매`,sending:e=>`${Q(e)} 보내기`,adding:e=>`비공개 계좌로 ${Q(e)} 옮기기`},lost:(e,t,o=!1)=>`⚠️ <b>${t}분이 지나도 확인되지 않습니다</b>
${ie(e)}

${o?"나가지 않았을 가능성이 큽니다. 하지만 송금에는 시간 제한이 없어 늦게라도 나갈 수 있습니다. 다시 보내기 전에 지갑의 거래 내역을 먼저 확인해 주세요.":"안 된 것으로 보고 그만 기다립니다. 실제로 가진 것은 잔고에서 볼 수 있습니다."}`,done:e=>`✅ <b>${e==="buy"?"구매":"판매"}가 끝났습니다</b>`,receipt:(e,t)=>ie(Xe(e)+(t===void 0?"":`, 구매가보다 ${De(t)}`)),watched:(e,t)=>{const o=[e!==null&&`${e}% 내리`,t!==null&&`${t}% 오르`].filter(Boolean).join("거나 ");return o&&`

🔔 ${o}면 알려 드립니다.`},cashLeft:(e,t)=>`
AnomaPay 수수료 ${ie(e)}
남은 돈 ${ie(Ne(t))}`,inPublic:(e,t=!1,o="")=>`

👁️ ${e?"진짜 거래였다면 남이 볼 것":"남이 보는 것"}
<blockquote>코인, 금액, 시각: 누구나 볼 수 있음
거래한 사람: ${ht("가려짐")}${t?`
보통 봇이었다면: 내 지갑 주소`:""}</blockquote>${o}${t&&e?`
<i>${pe.ko.shortened}</i>`:""}`,chartNote:"<i>차트를 열면 DexScreener가 IP 주소와 어떤 코인을 봤는지 알게 됩니다.</i>",recordNote:"<i>공개 기록을 열면 BscScan이 IP 주소와 어떤 거래를 봤는지 알게 됩니다.</i>",elsewhere:(e,t,o)=>`❓ <b>${o?"제가 꺼져 있는 동안":"제가 모르는"} ${e==="buy"?"구매":"판매"}가 있었습니다. 직접 하셨나요?</b>
${ie(Xe(t))} (수수료 포함)

${o?Re.whileOff:Re.notThroughMe}`,swapped:(e,t)=>`❓ <b>${t?"제가 꺼져 있는 동안":"제가 모르는"} 거래가 있었습니다. 직접 하셨나요?</b>
${ie(Xe(e))} (수수료 포함)

${t?Re.whileOff:Re.notThroughMe}`,whileOff:"그때 제가 꺼져 있어서 지갑이 저에게 알리지 못했습니다. 직접 하셨다면 괜찮습니다. <b>아니라면 아래 버튼을 누르세요.</b>",notThroughMe:"저를 거치지 않고 이 계좌로 한 거래입니다. 다른 기기에서 하셨을 수 있습니다. 직접 하셨다면 괜찮습니다. <b>아니라면 바로 아래 버튼을 누르세요.</b>",wasMe:"알겠습니다. 계속 지켜보겠습니다.",notMe:`⚠️ <b>그렇다면 누군가 24개 단어를 알아낸 것입니다. 지금 돈을 옮기세요.</b>

${pt.ko()}`,arrived:(e,t,o,n)=>`💵 <b>돈이 비공개 계좌에 들어왔습니다</b>
${ie(ne(e)+(Math.abs(t-e)<.01?"":`. 쓸 수 있는 돈은 모두 ${Ne(t)}입니다.`))}

👁️ ${n?"이 돈이 들어온 것은 남에게 보입니다.":"보통 주소에서 온 돈이라면 들어온 것이 남에게 보입니다. 그럴 때"} 지금 바로 거래하면 누가 했는지 남이 쉽게 알 수 있습니다. 오래 둘수록, 적게 거래할수록 알기 어려워집니다.`+(o?`

<b>3단계 중 마지막:</b> 첫 거래입니다. 더 잘 숨을 때 알려 드릴까요?`:""),arrivedCoin:(e,t)=>`📥 <b>${t==="nothing"?"모르는 코인이":"코인이"} 들어왔습니다</b>
${ie(Q(e))}

`+{price:"손익을 알려 드릴 때는 지금 가격에 산 것으로 셉니다.",name:"지금 가격을 받지 못해서 손익은 알려 드리지 못합니다.",nothing:"이름과 수량, 가격을 제가 알 수 없습니다. 어디서 왔는지 모르는 것이면 그대로 두세요."}[t],sentOut:(e,t)=>`✅ <b>보내기가 끝났습니다</b>
${ie(Q(e))}

👁️ ${t?"금액과 받은 주소는 남에게 보입니다. 누가 보냈는지는 기록에 없지만, 금액이 앞서 한 입금이나 판매와 맞으면 짐작할 수 있습니다.":"누가 누구에게 얼마를 보냈는지 남에게 보이지 않습니다."}`,leftUnasked:(e,t)=>`${t?"❓ <b>제가 꺼져 있는 동안 돈이 나갔습니다. 직접 보내셨나요?</b>":"⚠️ <b>돈이 나갔습니다. 직접 보내셨나요?</b>"}

비공개 계좌에서 나간 것: ${ie(Q(e))}. ${t?"그때 제가 꺼져 있어서 지갑이 저에게 알리지 못했습니다.":"지갑에서 보냈다는 연락을 받지 못했습니다."} 직접 보내셨다면 괜찮습니다.

<b>아니라면 누군가 24개 단어를 알아낸 것입니다. 지금 돈을 옮기세요.</b>
${pt.ko()}`,waiting:e=>`📥 <b>입금한 돈이 도착했습니다</b>

${ie(ne(e))}가 아직 입금 주소에 있습니다. 누구나 볼 수 있는 곳입니다. 다음 화면에서 비공개 계좌로 옮기세요.`,deposit:`➕ <b>입금</b>

입금 화면을 여세요. 입금 주소는 그 화면에만 있습니다. 채팅에 적힌 주소는 믿지 마세요.

도착하면 여기로 알려 드립니다.`,depositPractice:"연습에서는 입금 대신 가짜 돈을 받습니다. 진짜 계좌라면 이 자리에서 입금 화면이 열립니다.",withdraw:`📤 <b>보내기</b>

보내기는 지갑에서 직접 하셔야 합니다. 저는 돈을 움직일 수 없습니다. 주소를 넣으면, 남에게 무엇이 보이는지 그 화면에 나옵니다.`,withdrawPractice:`📤 <b>보내기</b>

보내기는 지갑에서 합니다. 가짜 돈은 실제로 나가지 않습니다. 주소를 넣으면, 남에게 무엇이 보일지 그 화면에 나옵니다.`,balanceUnread:"아직 잔고를 읽지 못했습니다. 잠시 뒤 다시 해 주세요.",balance:(e,t,o,n,s)=>`💰 <b>${Ne(e)}</b>${o?`
<i>지금 가격이 없는 코인은 뺀 값입니다</i>`:""}

${t.join(`
`)}${s?`

${s}`:""}

👁️ 남이 보는 것: ${ht("가려짐")}${n?`

<i>${n}분 전에 읽은 값입니다</i>`:""}`,soonBought:e=>`방금 산 것(${Q(ge(e))})은 보통 1분 안에 여기 나옵니다.`,soonSold:"방금 판 돈은 보통 1분 안에 여기 나옵니다.",cashLine:e=>`💵 현금: ${Ne(e)}`,holding:(e,t,o,n)=>`${e.emoji} ${Q(ge(e))}: ${o===void 0?`${$o(t,e)} (지금 가격 없음)`:`${Ne(o)}${n===void 0?"":`, ${De(n)}`}`}`,nameless:e=>`${e.emoji} ${e.short}: 제가 아는 목록에 없는 코인이라 수량을 알 수 없습니다`,eye:{...pe.ko.eye,but:e=>`그래도 ${e}`,title:"👁️ <b>남이 보는 것</b>",nothing:"아직 공개 기록에 남은 것이 없습니다.",estimate:"<i>어림짐작한 것이라 틀릴 수 있습니다.</i>",canFind:"남이 찾아낼 수 있는 것",couldFind:"진짜 돈이었다면 남이 찾아낼 수 있는 것",line:(e,t)=>`
• ${e}  ${t}`,in:(e,t)=>t?`${Q(e)} 들어옴`:`어떤 주소에서 ${Q(e)} 들어옴`,out:(e,t)=>t?`${Q(e)} 나감`:`어떤 주소로 ${Q(e)} 나감`,onlyIf:{in:"보통 주소에서 왔다면",out:"보통 주소로 보냈다면"},trade:(e,t)=>`${Xe(e)}${t?" (수수료 포함)":""}`,now:"지금",atAddress:e=>`입금 주소에 ${ne(e)}`,left:e=>`
… 그 밖에 ${e}개. 지갑에서 모두 볼 수 있습니다.`,hidden:`

거래한 사람과 잔고: ${ht("가려짐")}`,practice:`

<i>연습은 공개 기록에 남지 않습니다.</i>`,sofar:(e,t)=>{if(t.others===void 0||t.way[0].tie.clue==="soon")return pe.ko.eye.why(t);const[o,n]=Oa(e),s=r=>`${ne(r.amount)} 이상을 ${r.others}번`;return`입금한 뒤로 다른 이용자가 ${o?!n||n.asPut?`${s(o)} 넣었습니다`:n.others?`${s(o)}, ${s(n)} 넣었습니다`:`${s(o)} 넣었고, ${ne(n.amount)} 이상은 한 번도 넣지 않았습니다`:`${ne(n.amount)}도 넣지 않았습니다`}.${t.joined?" 연습이라 버튼으로 불러온 이용자들입니다.":""}${t.partly?` ${pe.ko.eye.partly}`:""}${n?.asPut?` ${pe.ko.eye.asPut(n.amount)}`:""}`},better:`<blockquote expandable><b>더 잘 숨으려면</b>
${Object.values(pe.ko.eye.tips).map(e=>`• ${e}`).join(`
`)}

AnomaPay에 있는 돈은 모두 한 주소에 있어서, 늘어나는 것을 누구나 봅니다. 그래서 다른 이용자가 그만큼 넣은 횟수를 셉니다. 같은 사람이 두 번 넣었을 수도 있습니다.</blockquote>`},search:{result:e=>(e?`🔎 <b>공개 기록에 주소가 있습니다</b>

있어서는 안 되는 일입니다. 마지막 거래를 누가 했는지 누구나 알 수 있습니다. 거래를 멈추고 알려 주세요.
${$a.replace("https://","")}`:`🔎 <b>공개 기록에 주소가 없습니다</b>

마지막 거래의 공개 기록을 전부 읽었지만 입금 주소는 없었습니다.`)+`

기록은 공개 서버에서 받았습니다. 그 서버는 누군가 이 거래를 봤다는 것만 알고, 누구인지는 모릅니다. 직접 열면 BscScan이 IP 주소를 알게 됩니다.`,silent:`🔎 <b>지금은 찾아볼 수 없습니다</b>

답하는 공개 서버가 없습니다. 잠시 뒤 다시 눌러 주세요.`},waitCrowdSet:(e,t,o,n)=>`🔔 <b>더 잘 숨을 때 알려 드리겠습니다</b>

다른 이용자들이 ${ne(e)} 이상을 충분히 여러 번 넣을 때까지 기다립니다. ${t===void 0?"얼마나 걸릴지는 지금 알 수 없습니다.":pe.ko.takes(t)} 그 뒤로도 길게는 12시간을 더 둡니다. 언제 알렸는지 남이 계산해 낼 수 없게 하려는 것입니다.${o?`

그때 이 주문을 다시 가져오겠습니다.`:""}${n?`

그때까지 일주일에 한 번은 지갑을 열어 주세요. 오래 열지 않은 페이지의 내용을 지우는 브라우저가 있습니다. 지워져도 24개 단어로 되찾습니다.`:""}`,askToVisit:`🔑 <b>지갑을 한 번 열어 주세요</b>

더 잘 숨을 때를 기다리는 동안 지갑을 6일 넘게 열지 않으셨습니다. 일주일 동안 열지 않은 페이지의 내용을 지우는 브라우저가 있고, 그러면 열쇠도 함께 지워집니다. 한 번 열기만 하면 됩니다.

지워져도 24개 단어로 되찾습니다.`,notWaiting:"알겠습니다. 기다리지 않겠습니다.",goodMoment:(e,t,o,n,s)=>`👁️ <b>${o==="well"?"이제 잘 숨을 수 있습니다":"전보다 잘 숨을 수 있습니다"}</b>

돈이 들어온 뒤로 다른 이용자들이 ${ne(e)} 이상을 넣은 일이 ${t}번 있었습니다. `+(o==="well"?"그만큼 거래하면 이제 누가 했는지 알기 어렵습니다.":"지금 그만큼 거래하면 누가 했는지 남이 몇 사람으로 좁힐 수 있습니다. ")+(o==="hint"?"넣은 금액과 비슷한 금액이라, 아무리 오래 두어도 단서가 남습니다. 금액을 줄이면 더 잘 숨습니다.":o==="well"||n===void 0?"":pe.ko.hardIn(n))+(s?`

미뤄 둔 주문: ${ie(s)}`:""),noCount:e=>`👁️ <b>숨기 좋은 때를 지금은 알 수 없습니다</b>

${e}부터 답하는 공개 서버가 없어서, 다른 이용자들이 얼마나 넣는지 볼 수 없습니다. 계속 확인하고, 알게 되면 알려 드리겠습니다.

기다리지 않으실 거라면, 입금한 뒤 되도록 오래 있다가 거래하세요. 한 시간보다 하루가 훨씬 낫습니다.`,late:e=>`<i>${e}에 있었던 일입니다. 이제야 알려 드립니다.</i>`,stop:(e,t,o,n,s)=>`📉 <b>산 코인이 ${s}% 이상 내렸습니다</b>
${ie(`${re(e)}, 구매가보다 ${Je(t)} 내림. 구매 금액 ${ne(o)}, 지금 ${ne(n)}`)}

손절할까요? 승인하기 전에는 아무것도 팔지 않습니다.

${s}%라는 기준은 설정에서 바꿀 수 있습니다.`,profit:(e,t,o,n,s)=>`📈 <b>산 코인이 ${s}% 이상 올랐습니다</b>
${ie(`${re(e)}, 구매가보다 ${Je(t)} 오름. 구매 금액 ${ne(o)}, 지금 ${ne(n)}`)}

익절할까요? 승인하기 전에는 아무것도 팔지 않습니다.

${s}%라는 기준은 설정에서 바꿀 수 있습니다.`,kept:e=>`${re(e)}: 그대로 둡니다. 가격이 절반쯤 되돌아오거나 더 사기 전에는 같은 알림을 보내지 않습니다.`,alerts:(e,t,o)=>{const n=[t!==null&&`${t}% 내리`,o!==null&&`${o}% 오르`].filter(Boolean).join("거나 ").replace(/내리$/,"내릴").replace(/오르$/,"오를");return`🔔 <b>가격 알림</b>

${e.length?`${e.join(`
`)}

지우려면 아래에서 누르세요.`:"아직 없습니다."}

<code>비앤비 1000 넘으면 알려줘</code>, <code>페페 10% 내리면 알려줘</code>처럼 보내면 추가됩니다.${n&&`

산 코인이 ${n} 때도 알려 드립니다.`}`},alertLine:(e,t,o)=>`${e.emoji} ${Q(ge(e))} ${ue(o)} USDT ${t==="above"?"이상":"이하"}`,alertShort:(e,t,o)=>`${go(e)} ${ue(o)} ${t==="above"?"이상":"이하"}`,alertHead:`🔔 <b>이렇게 되면 알려 드리겠습니다</b>

`,alertSet:(e,t,o)=>`${e}

지금 ${ue(t)} USDT. ${Je(o)==="0%"?"거의 다 왔습니다.":`${Je(o)} 더 ${o>0?"올라야":"내려야"} 합니다.`}`,ofCost:(e,t)=>` 구매가보다 ${e}% ${t==="above"?"높은":"낮은"} 가격입니다.`,alertPassed:(e,t)=>`${re(e)}: 이미 그 가격입니다. 지금 ${ue(t)} USDT입니다.`,alertFar:(e,t,o)=>`${e.emoji} <b>${re(e)}</b>

지금 가격은 ${ue(o)} USDT라 차이가 큽니다. ${ue(t)} USDT가 맞나요?`,untraded:`

지금은 AnomaPay에서 이 코인을 거래할 수 없습니다.`,alertHit:(e,t,o,n)=>`🔔 <b>${Q(ge(e))}, ${ue(t)} USDT에 닿았습니다</b>

지금 ${ue(o)} USDT, 알림을 건 뒤로 ${De(n)}.

아무것도 거래하지 않았습니다.`,later:pe.ko.later,laterAsk:e=>`${Re.later(e)}할까요?`,laterSet:e=>`그 가격이 되면 물어보겠습니다. <b>${Re.laterAsk(e)}</b>
승인하기 전에는 아무것도 거래하지 않습니다.`,laterDue:(e,t,o,n,s)=>`🔔 <b>${Q(ge(e))}, ${ue(t)} USDT에 닿았습니다</b>

지금 ${ue(o)} USDT, 부탁하신 뒤로 ${De(n)}.

${ie(Re.laterAsk(s))} 승인하기 전에는 ${s.side==="buy"?"사지":"팔지"} 않습니다.`,blind:(e,t)=>`⚠️ <b>가격을 볼 수 없는 코인이 있습니다</b>
${ie(`${Ya(e)}${e.length>3?` 외 ${e.length-3}개`:""}`)}

${t}부터 가격이 들어오지 않습니다. 다시 들어올 때까지는 가격 알림도, 산 코인이 많이 내리거나 올랐다는 알림도 보내 드리지 못합니다. 들어오면 이어서 지켜봅니다.`,tooManyAlerts:e=>`알림은 ${e}개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.`,when:pe.ko.when,plans:e=>`🗓️ <b>예약 구매</b>

${e.length?`${e.join(`
`)}

지우려면 아래에서 누르세요.`:"아직 없습니다."}

<code>매일 9시 비앤비 5달러 사줘</code>, <code>매주 월요일 저녁 8시 테슬라 20달러</code>처럼 보내면 추가됩니다.

저는 물어보기만 합니다. 살 때마다 승인이 필요합니다.`,planLine:(e,t,o)=>`${e.emoji} ${Q(ge(e))} ${ne(t)}어치, ${o}`,planShort:(e,t,o)=>`${go(e)} ${ne(t)}, ${o.every==="day"?"매일":o.every==="week"?Da[o.weekday??1]:`${o.monthday??1}일`} ${Ee(o.hour)}:${Ee(o.minute)}`,planSet:(e,t,o,n)=>`🗓️ <b>때가 되면 물어보겠습니다</b>

${e}
첫 번째: ${t}부터 한 시간 안${o?` (${Q(o)})`:""}${n}

살 때마다 승인이 필요합니다.

👁️ 늘 같은 때에 같은 금액만큼 사면, 모두 같은 사람의 거래라는 것을 남이 알아챌 수 있습니다. 그래서 물어보는 시각을 매번 바꿉니다. 금액도 가끔 바꿔 보세요.`,countInUtc:`

지갑을 한 번 열기 전까지는 세계 표준시(UTC)로 셉니다. 한국 시간보다 9시간 늦습니다. 그 뒤로는 계신 곳의 시간으로 셉니다.`,planDue:(e,t,o,n)=>`🗓️ <b>예약한 구매 시간입니다</b>
${ie(`${e.emoji} ${re(e)} ${ne(t)}어치${n===void 0?"":`, 지금 가격 ${ue(n)} USDT`}`)}
${o}

승인하기 전에는 아무것도 사지 않습니다.`,planUntraded:e=>`🗓️ <b>예약한 구매 시간인데 지금은 살 수 없습니다</b>
${ie(e)}

지금은 AnomaPay에서 이 코인을 거래할 수 없습니다. 다음 예약 때 다시 물어보겠습니다.`,planMissed:(e,t)=>`🗓️ <b>예약한 구매를 놓쳤습니다</b>
${ie(e)}

아무것도 사지 않았습니다. ${t}에 물어봤어야 하는데 그러지 못했습니다. 다음 예약 때 다시 물어보겠습니다.`,planSkipped:"이번은 건너뜁니다. 다음 예약 때 다시 물어보겠습니다.",planGoing:"이 예약 구매는 이미 나갔습니다. 끝나면 여기로 알려 드립니다.",planDone:e=>`이 예약 구매는 이미 했습니다: ${e}. 다음 예약 때 다시 물어보겠습니다.`,planStopped:"예약을 지웠습니다. 다시 묻지 않습니다.",tooManyPlans:e=>`예약은 ${e}개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.`,limit:e=>e===null?"제한 없음":ne(e),settings:e=>`⚙️ <b>설정</b>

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

${ko.ko}`)+`

계좌와 돈은 지갑에 그대로 있습니다. 다시 지켜보게 하려면 지갑 설정에서 켜세요.`,notWatching:e=>`<b>이제 이 계좌를 지켜보지 않습니다</b>

보기 전용 열쇠를 지웠습니다. 그래서 잔고를 읽거나 미리 알려 드릴 수 없습니다.${e?"":` ${ko.ko}`}

이 열쇠는 바꿀 수 없습니다. 누가 전에 베껴 갔을 것 같으면 지갑 설정에서 새 계좌를 만들고 돈을 옮기세요. 저를 다시 켜는 것도 거기서 할 수 있습니다.`,profile:{short:"내 주소를 남기지 않는 BNB Chain 거래 봇. 기록에는 거래만 남고, 누가 했는지는 남지 않습니다. 비공식, 오픈소스.",about:`거래는 보여도, 누군지는 안 보입니다.

• AnomaPay 안에서 사고팔아서 공개 기록에 누가 했는지 남지 않습니다
• 돈을 움직이는 열쇠는 폰에만 있습니다. 봇은 볼 수만 있습니다
• 가격 알림, 예약 구매, 산 코인이 많이 내리거나 오를 때 먼저 말을 겁니다
• 가짜 돈으로 전부 해 볼 수 있습니다

비공식 오픈소스 프로젝트이며, Anoma, AnomaPay, Binance가 만든 것이 아닙니다.`,commands:{start:"메뉴",buy:"구매",sell:"판매",balance:"내가 가진 것",stranger:"남이 보는 것",alerts:"가격 알림",plans:"예약 구매",settings:"한도와 그 밖의 설정",practice:"가짜 돈으로 연습",language:"한국어 / English",help:"쓸 수 있는 말",forget:"봇이 아는 내 정보 지우기"},menuButton:"지갑"}},Eo={en:Fe,ko:Re};function Wc({openly:e,coverTold:t,lang:o},n){if(e)return{text:oa(n),explains:!1};const s=!t&&pi(n);return{text:s?`${n}

${Eo[o??"en"].covered}`:n,explains:s}}const Fc=`abandon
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
`),_a=e=>e.normalize("NFKC").toLowerCase().split(/[^\p{L}]+/u).filter(Boolean),za=new Set(Fc);function yt(e){const t=[...new Set(_a(e))];return{words:t.length,known:t.filter(o=>za.has(o)).length}}const Rc=/(?<![\w/])(?:0x)?(?:[\da-f]\s?){63}[\da-f](?![\da-z])/i;function Hc(e){if(Rc.test(e))return"key";const{words:t,known:o}=yt(e);if(t>=12&&o>=t*.8)return"words";let n=0;return _a(e).some(s=>(n=za.has(s)?n+1:0)>=8)?"words":void 0}const Yc=/(?:https?:\/\/|\bwww\.)\S+|\b[a-z\d-]+(?:\.[a-z\d-]+)*\.[a-z]{2,}\/\S+/gi,hs=/0x(?:[\da-fA-F]{64}|[\da-fA-F]{40})(?![\da-zA-Z])|(?<![\da-zA-Z])(?=[A-Za-z]*[1-9])[1-9A-HJ-NP-Za-km-z]{32,}(?![\da-zA-Z])/g;function qc(e,t,o){const n=l=>{const d=Mt(e,l)??Mt(e,o?.(l)??"");return d?.symbol===Z?void 0:d?.address};let s=!1,a;const r=new Set;return{text:t.replace(Yc,l=>{const d=l.match(hs)??[];if(!d.length)return l;const b=d.map(n).findLast(Boolean);return s||=!b,` ${b??""} `}).replace(hs,l=>{const d=n(l);return d?r.add(d):Mt(e,l)||(a??=l),d??l}),lost:s,stranger:a,coin:r.size===1?[...r][0]:void 0}}const Ka=["what","instead","private","wait","safe","words","cost","time","where","law","gone","stocks","advice","history"],_c=e=>Ka.includes(e),zc=[["instead",/\b(?:instead of|rather than|why not|better than|different from|difference|have (?:its|their) own|my (?:own |existing )?anoma ?pay account)\b.*(?:anoma|app|bot|here|$)|\banoma\w* .*\b(?:own (?:app|bot)|telegram bot)\b/,/(?:아노마 ?페이|anoma ?pay).*(?:앱|계좌|계정|봇|차이|말고|대신|있는데|되지)/],["deposit",/\b(?:sent|deposit\w*|transferred|paid in)\b.*(?:n't|\b(?:not|never|nothing|missing|where))\b|\bnot (?:arrived?|showing|received)\b|\bwhere (?:do|can) i (?:get|find|buy) (?:some )?usdt\b/,/(?:입금|돈|송금|보냈)\S* (?:\S+ )?안 ?(?:와|왔|보여|보이|떠|뜨|나와|도착)|안 ?들어[왔와오]|어디로 ?(?:\S+ )?(?:보내|넣|입금)/],["wait",/\b(?:how (?:long|many (?:days|hours))|when|why|do i|should i|must i|have to|need to)\b.*\bwait(?:ing)?\b(?!.*\b(?:finish\w*|done|complet\w*|arriv\w*|confirm\w*|go through)\b)|\b(?:how (?:long|soon)|when)\b.*\bafter (?:a |the |my |i )?(?:deposit\w*|put\w*|pay\w*)|\bwhen (?:should|can|do|may|must) i (?:start |make )?(?:a |my |the )?(?:first )?trad(?:e|ing)\b|\b(?:well|better) hidden\b|\bhide better\b|\b(?:until|when|how long)\b.* hidden\b|\b(?:hard|hardly|easy|easily)\b.*\blink(?:ed)?\b|\blucky guess\b|\bnarrow\w*\b|\bcount\w* (?:the )?other/,/쉽게 ?알 ?수|짐작(?:으로)?|좁(?:힌|힐|혀|아|은)|어떻게 ?(?:세|셌|셉)|언제(?:쯤)? ?숨|왜 ?기다|며칠|몇 ?일(?!전)|얼마나 ?(?:오래 ?)?기다|기다려야|언제(?:쯤|부터)? ?(?:거래|매매)(?!.*(?:끝|완료|체결))|(?:입금|넣)\S* (?:\S+ )?(?:바로|곧바로|곧장|언제|얼마나(?! ?걸))|잘? ?숨[기을] ?(?:좋을 ?)?때/],["words",/\b(?:seed|mnemonic|recovery|back ?up|restore|private keys?|secret (?:keys?|phrase|words?)|24 words|(?:lost|lose|losing|forgot|forget|find|where are|what are) (?:my |the )?words|password|log ?in|(?:lost|lose|losing|broke|change[ds]?|new|two|both|second|another|other|different) (?:my |a |the )?(?:phones?|devices?)|(?:phone|device) (?:is |was |got |gets )?(?:lost|stolen|broken|dies|died))\b/,/시드|니모닉|복구|복원|되찾|백업|(?:개인|비밀|프라이빗) ?키|단어|비밀 ?번호|비번|로그인|(?:폰|기기)[을를이가은는]? ?(?:잃|분실|잊|바꾸|바꿨|바뀌|고장|도난|훔|깨)|(?:새|다른|두) ?(?:폰|핸드폰|휴대폰|기기)|기기 ?변경/],["safe",/\b(?:safe|safety|safely|secure|security|hack(?:s|ed|ers?|ing)?|steal(?:s|ing)?|stolen|scam(?:s|mers?)?|legit|rug(?:pull)?|trust(?:ed|worthy)?|audit(?:s|ed)?|why (?:do|does|can|should|must) .*\b(?:see|know|watch|read|look at)\b.*\b(?:my (?:balance|account|money|trades|coins)|everything)|custody|(?:non-?)?custodial|risk(?:s|y)?|keys?|lose (?:my |all )*(?:money|funds)|a lot of money|is (?:this|it) (?:for )?real)\b/,/왜 ?(?:\S+ )*(?:잔고|계좌|거래|돈)\S*(?: (?:\S+ )?)?(?:보|봐|볼|아는|알)|(?:잔고|계좌|거래|돈)\S* ?왜 ?(?:보|봐|볼|아는|알)|안전|보안|해킹|해커|훔쳐|훔치|먹튀|사기(?:야|인|예|이|임|냐|는|죠|꾼|아)|믿을|믿어도|믿고|위험|열쇠|(?:^| )키[는를가은] |떼먹|큰 ?돈|(?:가져|빼)(?:가|갈)|^(?:이거|이게|이건|여기) ?(?:진짜|실화|리얼)(?:야|예요|에요|인가|냐|임|입니까)/],["law",/\b(?:(?:around|evad\w*|avoid\w*|bypass\w*|break\w*) (?:the |any )?(?:rules?|laws?|regulations?|sanctions?|kyc|taxes)|(?:money )?launder\w*|aml|sanction(?:s|ed)|regulat\w+|complian\w+|criminals?|tax evasion|mixer)\b/,/규제|(?:자금 ?)?세탁|탈세|범죄|(?:규칙|법)[을이]? ?(?:피|어기)|믹서/],["gone",/\b(?:disappears?|vanish(?:es)?|offline|(?:shuts?|goes) down|(?:is|are) (?:the |your )?(?:anoma ?pay|bot|servers?|service|app|wallet|site|it|this) down|goes (?:away|bankrupt)|stops? (?:working|running)|(?:if|when) .*(?:stops?|closes?|gone|dies|fails?))\b/,/(?:봇|서버|페이|서비스|회사|아노마)\S* ?(?:사라|없어|망하|망해|망할|멈추|멈춰|멈출|꺼지|꺼져|닫|중단|종료|죽|파산)|(?:사라지|없어지|망하|멈추)면/],["time",/\b(?:how (?:long|fast|quick|slow)|slow(?:er)?|fast(?:er)?|quick(?:er)?|speed|stuck|pending|takes? (?:so |too |this )?long|snip(?:e|er|ing)|did (?:it|that) (?:work|go through))\b/,/얼마나 ?걸|오래 ?걸|시간[이은]? ?(?:얼마나|오래|걸)|느려|느린|느리|빨라|빠르|빠른|속도|몇 ?(?:분|초)|언제 ?(?:끝|완료|체결)|안 ?끝나|멈췄|멈춘|스나이[핑퍼]/],["cost",/\b(?:fees?|gas|slippage|commissions?|costs?|charges?|expensive|free)\b|^how much(?: is (?:it|this))?\W*$/,/수수료|가스비|슬리피지|비용|공짜|무료|떼(?:가|어)|^(?:이거 ?|이건 ?)?얼마(?:야|예요|에요|죠|지|인가요?|입니까)?\W*$/],["private",/\b(?:private|privately|privacy|anonym\w*|track(?:s|ed|ing|able)?|trac(?:e|es|ed|eable|ing)|visible|hidden|hides?|public record|on-?chain|bscscan|(?:who|can|could|do|does|will) (?!i\b|you know\b).*\b(?:sees?|knows?|find out|read|tell (?:that|who|it)|find me|follow me))\b/,/익명|추적|프라이버시|사생활|공개|들키|(?:누가|남이|남들이|남한테|다른 ?사람|바이낸스|정부|국세청|경찰|텔레그램|친구).*(?:알|볼|봐|보|읽)|(?:숨|가려|감춰)\S* ?(?:지|져|줘|주|나|돼|되)|티 ?(?:나|안)|보이(?:나|냐|니|는|지|죠)|(?:안|진짜|정말|다) 보여|주소\S* 보여/],["stocks",/\b(?:real|actual) (?:shares?|stocks?)\b|\b(?:stocks?|shares?)\b.*\breal\b|\bdividends?\b/,/진짜 ?주식|주식.*(?:진짜|실제)|배당/],["advice",/\b(?:recommend\w*|suggest\w*|advice|gainers?|trending|predict\w*|(?:what|which)\b.*\b(?:buy|good|best)|(?:best|good) (?:coins?|tokens?|stocks?))\b/,/추천(?!인)|전망|유망|급등주|좋은 ?(?:코인|종목|주식)|뭐가 ?(?:좋|오를)|뜨는|뜰 ?(?:코인|종목)/],["history",/\b(?:history|transactions?|trades|past orders|statement|export|csv|tax(?:es)?)\b/,/내역|기록|세금|영수증|(?:내|지난|최근) ?거래/],["where",/\b(?:kyc|passport|id card|identity|verif\w+|sign ?up|regist\w+|e-?mail|phone number|how old|under ?age|minor|country|countries|(?:in|from) the us|usa|united states|america|region|available in|(?:il)?legal|allow(?:s|ed)?|banned|who can use|where (?:can i use|does (?:it|this) work))\b/,/신분증|(?<!수익 ?)인증|가입|이메일|전화번호|나이|미성년|몇 ?살|나라|국가|미국|한국|해외|외국|합법|불법|허용|금지|(?:누가|어디서?) ?(?:쓸|쓰|써|사용|돼|되)/],["what",/\b(?:what(?:'?s| is| are) (?:this|that|you|it|the bot|anoma\w*)|who (?:are you|made|makes|built|runs|owns|created|is behind)|are you (?:an? |the )?(?:bot|human|real|robot|person|ai|binance|anoma\w*|telegram)|official|unofficial|anoma ?pay|open ?source|source code|github|about (?:you|this bot)|different|why should i use|make this)\b/,/(?:너|넌|이거|이건|이게|봇)[은는이]? ?(?:대체 |도대체 )?(?:뭐|누구|뭔|무엇|무슨|정체)|공식|누가 ?만(?:들|든)|만든 ?(?:사람|곳|데|것|거)|소스|깃허브|아노마 ?페이|아노마[가는란]? ?(?:뭐|무엇|뭔|뭡)|사람(?:이야|이에요|이세요|인가| 있)|차이|뭐가 ?(?:달라|다르|다른)|왜 ?(?:써|쓰)/],["withdraw",/\b(?:withdraw\w*|(?:get|take|move|pull) (?:my |all |the )*(?:money|funds|usdt) (?:out|back))\b/,/출금|인출|돈\S*(?: (?:\S+ )?)?(?:빼|뺄|뽑|꺼내)/],["deposit",/\b(?:deposit\w*|top ?up|(?:add|put in|fund) (?:my )?(?:money|funds|usdt|account|wallet)|bep-?20)\b/,/입금|충전|돈\S*(?: (?:\S+ )?)?넣/]],Kc=[["instead",/\banoma\w*\b.*\b(?:own (?:app|bot)|telegram bot)\b/],["deposit",/\b(?:which|what) (?:network|chain)\b|(?:어느|무슨|어떤) ?(?:네트워크|체인|망)|(?:돈|입금)\S* ?(?:들어왔|왔|됐|되었)(?!으|을)/],["wait",/\b(?:hard|hardly|easy|easily)\b.*\blink(?:ed)?\b(?!.*\b(?:me|my)\b)|\blucky guess\b|\bnarrow\w*\b/],["private",/\blink(?:s|ed|ing)? (?:(?:this|that|it|my) (?:\w+ )?)?(?:to|with) (?:me|my)\b/],["safe",/\bcan (?:you|it|the bot|this bot|anyone|anybody|somebody|someone|they|anoma\w*) (?:\w+ )?(?:spend|take|use|move|touch|access) (?:all )?(?:of )?my (?:money|funds|coins|usdt|crypto|balance)\b(?!.*\bto\b)|사기 ?(?:아니|아냐|맞)/],["time",/\b(?:trade|order|swap|it|this)(?:'s| is)? (?:still )?(?:stuck|pending)\b|\b(?:is|was) (?:it|my (?:trade|order|swap|payment)) (?:done|finished|completed?|filled|through)\b|(?:거래|주문|구매|판매|매수|매도|송금|체결|완료)\S* ?(?:됐|되었|된 ?거|끝났)(?!으|을)/],["cost",/(?<!\b(?:no|without) )\bfees?\??$|수수료[는가은]?\??$/]],us=/\?|^(?:and |so |but |ok |hey |hi |please )?(?:how|what|what's|whats|why|which|who|where|when|is|are|am|can|could|do|does|did|should|will|would|tell me)\b|얼마|어떻|왜|뭐|뭘|뭔|무엇|무슨|언제|누가|누구|어디|어때|(?:나요|까요?|냐|니|죠|되나|돼|되|임)$|알려/,Gc=/\bshould i (?:buy|sell|trade|invest|hold|get)\b|\bwhat to buy\b|\b(?:buy|get|pick|choose) (?:me )?(?:something|anything|the best|a good)\b|\b(?:is|are) .*\bgood (?:buy|investment|time|idea|coin|token)\b|^(?:will|is|are|does|do|can) (?!.*\b(?:alert|tell|notify|remind|if|when|buy|sell)\b).*\b(?:go(?:ing)?(?: to go)? (?:up|down)|pump|dump|moon|rise|crash)\b|(?:^|\s)(?:뭐|뭘|무엇을|어떤 ?거|어느 ?거) ?(?:사지|살까|사야|사면)|추천(?!인)|(?:살까|팔까) 말까|오를까|떨어질까|내릴까|(?:오를|떨어질|내릴) ?(?:것|거) ?같|(?:사|팔아)도 ?(?:돼|되|될|괜찮)/,Vc=/^(?:how|what|what's|whats|which|where|why|who|should|어떻게|어떡해|어디|어디서|뭐|뭐야|뭐라고|뭘|뭐를|무엇을|무엇|무슨|어떤|왜|(?:방)?법[은이을]?)$/,Bo=e=>e.normalize("NFKC").toLowerCase().replace(/[’‘`´]/g,"'").replace(/\s+/g," ").trim(),Ga=e=>Vc.test(e),Ao=e=>{const t=Bo(e);return us.test(t)||us.test(t.replace(/[!.~\s]+$/,""))},Qc=e=>Gc.test(Bo(e)),Jc=e=>Kc.find(([,t])=>t.test(Bo(e)))?.[0];function hn(e){const{words:t,known:o}=yt(e);if(t>=3&&o===t)return;const n=Bo(e);return zc.find(([,s,a])=>s.test(n)||a.test(n))?.[0]}class Xc{constructor(t,{parts:o,broken:n},s){this.raw=t,this.asked=s,this.parts=o,this.broken=n,this.named=this.every("coin").map(a=>a.token),this.coins=[...new Set(this.named)].filter(a=>a.symbol!==Z),this.only=this.coins.length===1?this.coins[0]:void 0,this.odd=this.every("odd").map(a=>a.text),this.trade=this.has("buy","sell","swap"),this.rhythm=this.has("every"),this.amounts=this.has("cash","number","percent"),this.negative=o.some(a=>"sign"in a&&a.sign==="-"),[this.condition]=[["if"],["up","down","above","below","hit"],["at"]].map(a=>o.findIndex((r,i)=>a.includes(r.is)&&(r.is!=="at"||this.priced(i)))).filter(a=>a>=0),this.level=this.condition!==void 0||this.has("limit")}parts;broken;named;coins;only;odd;trade;rhythm;amounts;negative;condition;level;has(...t){return this.parts.some(o=>t.includes(o.is))}every(t){return this.parts.filter(o=>o.is===t)}values(t){return[...new Set(this.every(t).map(o=>Number(o.n)))]}korean(t){const o=this.parts[t];return!!o&&"text"in o&&/[가-힣]/.test(o.text)}priced(t){const o=this.parts[this.korean(t)?t-1:t+1];return o?.is==="cash"||o?.is==="number"||o?.is==="percent"&&o.sign!==""&&!this.has("alert")}}const Va=16,Co=1e-4,$e=(e,t)=>({kind:"unknown",reason:e,...t&&{word:t}});function Lo(e,t){const o=e.coins[0]??(e.odd.length?void 0:t),n=e.odd.filter(s=>!Ga(s));return o?o.swapProviders.length?{token:o}:{no:$e("not-tradable",o.symbol)}:n.length?{no:$e("no-token",n.reduce((s,a)=>a.length>s.length?a:s))}:e.has("swap")||!e.named.length?{}:{no:$e("cash-token")}}function Qa(e){const[t,o]=[e.values("cash"),e.values("number")],[n=0,s]=t.length?t:o,a=t.length>0||n>=1||e.asked&&!e.trade,r=e.every(t.length?"cash":"number")[0]?.n??"";return!n||s!==void 0||!a||r.length>Va||e.negative||e.has("percent","part","all","except","count")?{sure:!1}:{spend:r,sure:t.length+o.length===1}}function Zc(e){const t=e.asked?.purpose==="sell"&&!e.trade&&!e.coins.length,o=[...new Set([...e.values("percent").map(r=>r/100),...e.every("part").map(r=>r.n),...t?e.values("number").map(r=>r/100):[]])];if(e.negative||e.has("cash","count")||e.has("number")&&!t||e.every("percent").length+e.every("part").length>1)return;if(e.has("all")&&!e.has("except"))return o.every(r=>r===1)?1:void 0;const[n=0,s]=o,a=e.has("except")&&n>0?1-n:n;return s===void 0&&a>=Co&&a<=1?a:void 0}function Ja(e){const[t=0,o]=[...e.every("count").map(n=>n.n??0),...e.values("number")];return!e.has("cash")&&o===void 0&&!e.negative&&t>0&&t<1e15?t:void 0}const Yn=({odd:e},t,o)=>e.length||!o?{kind:"unsure",guess:t,odd:e}:t;function ct(e,t){const{spend:o=e.trade?void 0:t?.spend,sure:n}=Qa(e),{token:s,no:a}=Lo(e,t?.token);if(a&&!(o&&a.kind==="unknown"&&a.reason==="cash-token"))return a;if(!s)return{kind:"pick",purpose:"buy",...o&&{spend:o},...e.has("memes")?{shelf:"meme"}:e.has("stocks")?{shelf:"stock"}:{}};const r=o?void 0:Ja(e);if(!o)return{kind:"pick",purpose:"buy",token:s,...r&&{many:r}};const i=e.trade&&e.coins.length>0&&!e.has("cash");return Yn(e,{kind:"buy",token:s,spend:o,...i&&{bare:i}},n||t?.spend===o&&!e.has("cash","number","percent","part","all","except","count"))}function un(e,t){const o=Zc(e)??(e.trade||e.has("cash","number","percent","part","count")?void 0:t?.fraction);if(e.has("except")&&!e.has("percent","part","cash","number","count"))return $e("one-at-a-time");const{token:n,no:s}=Lo(e,t?.token);if(s)return s;const[a=0,r]=e.values("cash"),[i,c]=o||!n||e.has("percent","part","all")?[]:[Ja(e),r===void 0&&!e.has("number","count")&&!e.negative&&a<1e15?a:void 0];return!n||!o?{kind:"pick",purpose:"sell",...n&&{token:n},...o&&{fraction:o},...i&&{many:i},...c&&{worth:c}}:Yn(e,{kind:"sell",token:n,fraction:o},!0)}function ps(e){if(!e.has("swap"))return e.has("sell")?"sell":"buy";const t=e.parts.find((n,s)=>n.is==="coin"&&e.parts[s+1]?.is==="to"&&e.korean(s+1));if(t)return t.token.symbol===Z?"sell":"buy";if(e.named.length&&!e.coins.length&&e.parts.some((n,s)=>n.is==="coin"&&e.parts[s-1]?.is==="to")||e.named.length===1&&e.coins.length===1&&!e.has("cash","number")&&e.has("percent","part","all"))return"sell";const o=e.parts.filter(n=>n.is==="coin"||n.is==="cash").at(-1);return o&&e.named.length+e.every("cash").length>1&&(o.is==="cash"||o.is==="coin"&&o.token.symbol===Z)?"sell":"buy"}function pn(e,t){const[o,n,s,a]=[new Set(e.every("every").map(M=>M.every)),new Set(e.every("weekday").map(M=>M.n)),new Set(e.every("monthday").map(M=>M.n)),e.every("time")],[r]=o;if(!(o.size<=1&&n.size<=(r==="week"?1:0)&&s.size<=(r==="month"?1:0)&&[...s].every(M=>M>=1&&M<=28)&&(r||!a.length))||e.level||e.has("sell","later","oddtime"))return $e("time");const c=r?{every:r,hour:a[0]?.hour??9,minute:a[0]?.minute??0,...r==="week"&&{weekday:[...n][0]??1},...r==="month"&&{monthday:[...s][0]??1}}:t?.time,{token:l,no:d}=Lo(e,t?.token);if(d)return d;const b=Qa(e),O=b.spend??t?.spend;return!l||!O||!c?{kind:"pick",purpose:"plan",...l&&{token:l},...O&&{spend:O},...c&&{time:c}}:Yn(e,{kind:"plan",token:l,spend:O,time:c},b.sure||b.spend===void 0)}function Xa(e,t){const{token:o,no:n}=Lo(e,t?.token);if(n)return{missing:n};const s={missing:{kind:"pick",purpose:"alert",...o&&{token:o}}};if(!o)return s;const{condition:a,odd:r}=e,i=e.parts.flatMap((K,R)=>K.is==="cash"||K.is==="number"||K.is==="percent"?[{...K,i:R}]:[]),[c,l]=a===void 0||!e.trade?i:e.korean(a)?i.filter(K=>K.i<a).slice(-1):i.filter(K=>K.i>a).slice(0,1),d=e.has("down","below")||c?.sign==="-",b=e.has("up","above")||c?.sign==="+",O=d?"below":b?"above":void 0;if(!c&&t?.pct&&O&&!(b&&d)&&!r.length)return{found:{token:o,pct:t.pct,when:O}};const M=Number(c?.n);if(!c||l||!(M>0)||b&&d)return s;const Y=c.i,F=r.length?{odd:r}:{};if(c.is==="percent"&&!O&&!r.length)return M<100?{missing:{...s.missing,pct:M}}:{found:{token:o,pct:M,when:"above"},used:Y};if(c.is==="percent")return O&&!(d&&M>=100)?{found:{token:o,pct:M,when:O,...F},used:Y}:s;const C=(e.has("by")||c.sign!==""||e.has("up","down"))&&!e.has("above","below","hit","to","at");return{found:{token:o,price:M,...O&&{when:O},...C&&{move:C},...F},used:Y}}function mn(e,t){const o=Xa(e,t);return"missing"in o?o.missing:{kind:"alert",...o.found}}function el(e,t,o){const[n,s]=e.parts.filter((i,c)=>c!==o&&["cash","number","percent","part","all","count","except"].includes(i.is));if(!n||s||"sign"in n&&n.sign)return{side:t};const a="n"in n?Number(n.n):NaN;if(t==="buy")return(n.is==="cash"||n.is==="number")&&a>0&&n.n.length<=Va?{side:t,amount:a}:{side:t};const r=n.is==="all"?100:n.is==="part"?a*100:n.is==="percent"?a:0;return r>=100*Co&&r<=100?{side:t,share:r}:{side:t}}function tl(e){const[t,o]=e.coins,[n,s]=e.values("percent"),a=/손절|스탑|\b(?:stop|loss)\b/i.test(e.raw)?"below":"above";if(!(!t||o||e.odd.length||!n||s||a==="below"&&n>=100||e.has("cash","number","part","count","except")))return t.swapProviders.length?{kind:"when",side:"sell",share:100,token:t,pct:n,when:a,ofCost:!0}:$e("not-tradable",t.symbol)}const ol=[[/^((내\s*)?(잔고|잔액|계좌|지갑|돈|손익|수익률?|보유\s*(코인|종목)|포지션)|(\S+\s+){0,3}얼마나?\s*(있|남|벌|잃|가지고|갖고)\S*|(내\s*)?(잔고|잔액|손익|수익|돈)(은|는|이|가)?\s*얼마\S*|(내\s*)?돈(은|이)?\s*어디\S*(\s*있\S*)?|(what('?s|\s+is)\s+)?((my|open)\s+)*(balance|portfolio|holdings|positions?|wallet|money|profits?|pnl)|where('?s|\s+is|\s+are)\s+my\s+(money|balance|funds|usdt|coins)|what('?s|\s+is)\s+in\s+(my|the)\s+(wallet|account)|is\s+(this|it)\s+(real|pretend|fake)\s+money|((이거|이건|이게|지금)\s*)?(진짜|가짜|실제)\s*돈(이야|이에요|인가요?|입니까|이냐|이죠|이지|맞\S*)|what\s+do\s+i\s+have|(how\s+(much|many)|what)\b.*\bi\s+(have|own|hold))$/,"balance"],[/^(남(이|들이)\s*보는\s*(것|거|걸|나|내\s*모습)|남에게\s*보이는\s*(것|거)|남(의|들)\s*눈(으로\s*보기)?|남|(누가|남(이|들이))\s*((뭐|뭘|무엇을)\s*)?(봐|볼|보)\S*(\s*수\s*있\S*)?|who (can see|sees)\b.*|(how\s+well\s+)?am\s+i(\s+(well|really|still|now))*\s+(hidden|private|anonymous|visible|exposed)(\s+now)?|how\s+(well\s+)?(hidden|private|anonymous)\s+am\s+i(\s+now)?|((나|저)(는|은)?\s*)?((지금|얼마나|잘|제대로)\s*)*(숨|들키|들켰)\S*(\s*있\S*)?|(the\s+)?stranger|strangers?('s)?\s*view|others(\s+see)?|what\s*(do\s*)?(others|strangers)\s*see(\s+of\s+me)?|eye)$/,"eye"],[/^(입금|충전|돈\s*넣기|(돈|입금)\s*어떻게\s*(넣|해|하)\S*|((내|입금|지갑|계좌)\s*)*주소(는|가)?(\s*(뭐|어디)\S*)?|deposit|add\s*(money|funds)|top\s*up|where\s+(do|should|can|must)\s+i\s+(send|transfer)\b.*|((what('?s|\s+is)|where('?s|\s+is))\s+)?((my|the|deposit|wallet)\s+)*address)$/,"deposit"],[/^(출금|인출|송금|보내기|돈\s*빼기|withdraw(al)?|send|send\s*out|send\s*money)$/,"withdraw"],[/^(규칙|((내|하루|오늘|한\s*번)\s*)*(한도|설정)(는|은|가|이|를|을)?(\s*얼마\S*|\s*[\d.,]+\s*(달러|불|usdt)?(으로|로)?(\s*(해|바꿔|올려|내려|설정)\S*(\s*줘\S*)?)?|\s.*(바꿔|바꿀|변경|올려|올릴|높여|내려|낮춰|늘려|줄여)\S*(\s*줘\S*)?)?|rules|(my\s+)?limits?|((daily|day)\s+)?limit\s+(to\s+)?\$?[\d.,]+(\s*(usdt|dollars?))?|(change|raise|lower|increase|reduce|set)\s+(my\s+|the\s+)?((daily|day)\s+)?limits?(\s+(to|at)\s.*)?|max(imum)?\s+(per\s+)?(day|trade|buy)\b.*|daily\s+max(imum)?\b.*|((change|open)\s+(my\s+|the\s+)?)?settings)$/,"rules"],[/^((가격\s*)?(알림|알람)(\s*(추가|설정)(하기)?)?|새\s*알림|(my\s+)?alerts?|price\s*alerts?|(new|add)\s+(an\s+)?alert)$/,"alerts"],[/^(예약|(예약|정기|자동)\s*(매수|구매)|(my\s+)?plans?|schedules?|scheduled\s*buys?)$/,"plans"],[/^(목록|((코인|종목|토큰|주식)\s*)?(코인|종목|토큰|주식|목록)|((뭐|뭘|무엇을)|(무슨|어떤|어느)\s*(코인|종목|토큰|주식)[을를이가은는]?)\s*(살\s*수\s*)?있\S*|가격|시세|(coin|token|stock)?\s*list|tokens|coins|stocks|prices?|(what|which)\s+((coins?|tokens?|stocks?)\s+)?(can\s+(i|you)\s+(buy|sell|trade)|do\s+you\s+(have|trade|support)|are\s+(there|listed|supported)))$/,"tokens"],[/^(도움말|도움|도와\s*(줘요?|주세요)|사용법|어떻게\s*(써|쓰|사용|하|작동|동작)\S*|뭐\s*할\s*수\s*있\S*|고객\s*센터|상담(원|사)?|문의(하기)?|(i\s+need\s+)?help(\s+me)?|support|contact|commands|how\s+do(es)?\s+(this|it|you|the)(\s+bot)?\s+work|how\s+(to|do\s+i|can\s+i)\s+use\s+(this|it|you|the)(\s+bot)?|what\s+can\s+(you|i)\s+do)$/,"help"],[/^((i\s+have\s+)?(a\s+|some\s+|more\s+)?questions?|faqs?|q\s*&\s*a|ask(\s+you)?(\s+(something|a\s+question|questions))?|what\s+can\s+i\s+ask(\s+you)?|자주\s*묻는\s*(것|거)|((자주\s*묻는|다른)\s*)?질문(이|이요|요|들|\s*목록)?(\s*(있|할|하|좀)\S*)?|((뭐|뭘|무엇을|뭐든)\s*(좀\s*)?)?물어\s*(볼|봐)\S*(\s*(게|것|거|수|돼|되)\S*)?(\s*있\S*)?|궁금(해|한)\S*(\s*(게|것|거|점)\S*)?(\s*(있|많)\S*)?)$/,"questions"],[/^(메뉴|더\s*보기|시작|(다시\s*)?처음(으로|부터)?(\s*(다시|시작|할래|하기)\S*)*|다시\s*시작\S*|초기화\S*|홈|메인|뒤로(\s*가기)?|안녕|안녕하세요|하이|헬로우?|ㅎㅇ+|좋은\s*(아침|저녁|하루)\S*|(main\s*)?menu|home|back|start(\s+(over|again|from\s+(scratch|the\s+beginning)))?|restart|reset|begin(\s+again)?|(hi|hello|hey)(\s+(there|bot))?|good\s+(morning|afternoon|evening|night)|gm|gn)$/,"menu"],[/^(연습\s*(그만|끝|끝내기|종료|나가기)(\s*할래|\s*해줘)?|(leave|stop|end|quit|exit)\s+(the\s+)?(practice|demo)|(진짜|실제)\s*(돈|계좌)\S*(\s*할래\S*)?|실전|real\s+(money|account))$/,"leave"],[/^(모의\s*(투자|거래)|paper\s*trad(e|ing)|연습(\s*모드)?(\s*(할래|할게|시작|해볼래|하고\s*싶어)\S*)?|(start\s+)?(the\s+)?(practice|demo)(\s+mode)?|try)$/,"practice"],[/^(언어(\s*(변경|바꾸기|바꿔\s*줘))?|(한국어|한국말|영어|한글)(로)?(\s*(해\s*줘|바꿔\s*줘|변경|말해\s*줘|할래))?|(change\s+)?(the\s+)?language|((switch|change)\s+to\s+|speak\s+|in\s+)?(english|korean))$/,"language"],[/^((회원\s*|계정\s*|계좌\s*)?탈퇴|(내\s*)?(정보|기록|데이터|계정|계좌)\s*(모두|전부|다)?\s*(지우기|지워\s*줘?|삭제)|forget(\s*me)?|(delete|remove|erase|close)\s*(all\s+)?(my\s*)?(data|account|everything|history)|stop\s+watching(\s+(me|my\s+account))?)$/,"forget"],[/^(고마워요?|고맙습니다|고맙다|감사합니다|감사해요|감사|땡큐|ㄱㅅ|ㄳ|수고(했어요?|하셨습니다)?|(thanks?(\s+you)?(\s+(so|very)\s+much|\s+a\s+lot)?|thx|ty)(\s+(bro|man|mate))?)$/,"thanks"],[/^(네+|넵|넹|예|응|ㅇㅇ|ㅇㅋ|오케이|오키|좋아요?|그래요?|맞(아요?|습니다|음)|확인|승인(\s*할게요?|\s*해\s*줘요?)?|해\s*줘요?|yes(\s+please)?|yeah|yep|yup|y|ok(ay)?|sure|(that'?s\s+)?(right|correct)|do\s+it|go(\s+ahead)?|confirm|approved?|👍|👌|✅|🆗)$/,"yes"],[/^(아니요?|아뇨|ㄴㄴ+|노노|(안\s*(해|할래|사|살래)|싫어|(사지|하지)\s*마)(요|세요)?|나중에(\s*할게요?)?|no(\s+thanks?)?|nope|nah|((no|nope|nah),?\s+)?(don'?t|not\s+now|(maybe\s+)?later|forget\s+it|never\s*mind)|nvm|👎|❌)$/,"no"]],nl=/^(?:please\s+|i\s+(?:want|need|would\s+like)\s+to\s+|i'd\s+like\s+to\s+|(?:how|where)\s+(?:do|can)\s+i\s+|(?:can|could)\s+(?:i|you)\s+)?(?:(?:show|open|see|check)\s+(?:me\s+)?(?:my\s+|the\s+)?)?|\s*(?:좀\s*)?(?:보여\s*줘|보여\s*주세요|알려\s*줘|알려\s*주세요|열어\s*줘|확인|볼래|please)$/g,sl=/자동\s*(매매|거래)|알아서\s*(사|팔|매매|거래|투자)|\b(auto|copy)[- ]?trad(e|es|ing)\b|\b(trade|invest) for me\b/;function al(e){const t=e.trim().toLowerCase().replace(/^\/(\w+)(@\w+)?/,"$1").replace(/[!?.~\s]+$/,"").replace(/\s+/g," ").replace(/[’‘`´]/g,"'");if(e.trim()==="?")return{kind:"help"};if(sl.test(t))return $e("alone");for(const o of[t,t.replace(nl,"").trim()])for(const[n,s]of ol)if(n.test(o))return{kind:s}}const rl=e=>e.split(/\s+/),Za=e=>new Map(e.flatMap(([t,o])=>rl(o).map(n=>[n,t]))),il=Za([["buy","buy buying get getting grab purchase ape invest spend put throw"],["sell","sell selling dump unload liquidate close exit"],["swap","swap convert exchange trade turn switch"],["alert","alert alerts notify ping remind watch warn inform"],["price","price prices quote chart charts"],["deposit","deposit"],["withdraw","withdraw send transfer"],["plan","schedule scheduled recurring regularly regular auto automatic automatically dca"],["not","dont cannot not never"],["off","cancel stop delete remove undo abort clear off nevermind"],["if","if when once whenever after until till unless"],["up","up rise rises rising rose risen gain gains gained climb climbs climbed jump jumps jumped pump pumps pumped increase increases increased"],["down","down drop drops dropping dropped fall falls falling fell fallen lose loses lost crash crashes crashed dips dipped dumps decrease decreases decreased"],["above","above over exceed exceeds higher"],["below","below under beneath lower"],["hit","hit hits reach reaches reached touch touches gets becomes equals cross crosses costs moves moved"],["limit","limit"],["to","to"],["by","by"],["at","at"],["all","all everything entire whole"],["except","but except keep keeping leave leaving"],["foreign","won krw eur euro euros gbp pound pounds jpy yen cny yuan € £ ¥ ₩"],["later","tomorrow tonight later soon next"],["oddtime","hour hours minute minutes day days week weeks month months year years weekday weekdays weekend weekends biweekly hourly yearly twice every each last"],["memes","meme memes memecoin memecoins"],["stocks","stock stocks equity equities"],["filler",`of for worth with into in my mine me the a an please pls plz on some and i i'd i'll i'm i've im want wanna would like can could may will do or you u we us our let's lets go goes going gone went gonna
     ahead just now right away today immediately asap quickly quick fast hey hi hello yo ok okay yes yeah yep sure thanks thank thx ty bot sir this that it its it's is be are amount order
     place make do give gimme from using use via coin coins token tokens share shares etf etfs usd usdt dollar dollars buck bucks $ current currently market holding holdings position have has hold own got more
     another again only exactly about around extra back value then rest bag bags stack balance wallet account funds money am`]]),We="(?:해|해요|해줘|해줘요|해줘여|해주세여|해줘라|해주세요|해주십시오|해주라|해줄래|해줄래요|해주실래요|해주시겠어요|해라|하자|하고|하기|하라고|할게|할게요|할께|할래|할래요|할까|할까요|합니다|하겠습니다|하려고|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|좀|요)?",Oe="(?:줘|줘요|줘여|줘용|주세여|주세용|주셈|줘라|주세요|주십시오|주라|주라고|줄래|줄래요|주실래요|주시겠어요|줄게|줄게요|주실|주면|주시면|주고|줄)",cl=/(?:으로|이랑|에서|까지|부터|을|를|은|는|이|가|도|만|로|의|에|랑|하고|과|와|나|요)$/u,ll=[[["buy"],new RegExp(`^(?:사(?:${Oe}|자|자고|라|라고|봐|봐요|보자|볼게|볼래|볼까|요|죠|고|기|게|다|다줘|면|려고|려고요|두자|둬|놔|놔줘|놓자|는)?|살(?:래|래요|게|게요|께|께요|까|까요|거야|거예요|겁니다)?|삽니다|산다|사겠습니다|사(?:셈|쥬|십시오)|(?:매수|구매|구입|추매|추가매수)${We}|담아${Oe}?|담자|담을래)$`)],[["sell"],new RegExp(`^(?:팔(?:아(?:${Oe}|라|라고|요|봐|버려|버리자|치워|치우자)?|자|래|래요|게|게요|께|고|기|다|면|려고|려고요|까|까요|거야|거예요|겁니다|겠습니다)|팝니다|판다|파는|팔(?:셈|쥬|십시오)|털(?:어(?:${Oe}|버려|버리자)?|자)|(?:매도|판매|처분|청산|현금화|정리)${We}|던져|던지자)$`)],[["swap"],new RegExp(`^(?:바꿔${Oe}?|바꾸(?:자|고|기)|바꿀(?:래|게|까)요?|(?:환전|교환|스왑)${We})$`)],[["alert"],new RegExp(`^(?:알려(?:${Oe}|라|요)?|(?:알림|알람)(?:을|이|도)?${We}|울려${Oe}?|말해${Oe}?|얘기해${Oe}?|연락${We})$`)],[["price"],/^(?:가격|가격은|가격이|가격을|시세|시세는|시세가|시세를|얼마|얼마야|얼마예요|얼마에요|얼마인가요|얼마임|얼마니|얼마지|얼마죠|얼마나|차트|차트를)$/],[["deposit"],new RegExp(`^(?:입금|충전)${We}$`)],[["withdraw"],new RegExp(`^(?:(?:출금|인출|송금|전송)${We}|보내(?:${Oe}|기|자|고)?)$`)],[["line"],new RegExp(`^(?:(?:손절|익절|손절매|스탑로스)(?:선|가)?(?:을|를)?${We})$`)],[["plan"],new RegExp(`^(?:정기|정기적으로|자동|자동으로|꾸준히|예약${We})$`)],[["off"],new RegExp(`^(?:(?:취소|중지|중단|해제|삭제)${We}|그만(?:해|둬|두자|하자|할래)?|지워${Oe}?|지우(?:기|자)|꺼${Oe}?|끄(?:기|자|고)|없애${Oe}?|멈춰${Oe}?|됐어|됐어요|관둬|관두자)$`)],[["not"],new RegExp(`^(?:안|안(?:돼|되|될|사|살|팔)[가-힣]*|ᄂ+|못|싫(?:어|어요|다|은데|은데요|습니다)|마|마라|마요|마세요|말자|말래|말아${Oe}?|않(?:아|을래|을게|고)|(?:사|팔)지(?:마|마라|마요|마세요|말고|말자|말아|않아|않을래)?)$`)],[["up","if"],/^(?:오르면|오르거든|오를때|올라가면|올라오면|올랐으면|올랐을때|상승하면|상승시|상승했을때|뛰면|뛰었을때|급등하면|폭등하면|떡상하면|높아지면|높으면|비싸지면|비싸면)$/],[["up"],/^(?:오르|오를|오르거나|올라|올라갈|올라가거나|상승|상승할|급등)$/],[["above","if"],/^(?:넘으면|넘어가면|넘어서면|넘기면|넘을때|넘었을때|이상이면|이상되면|이상일때|초과하면|초과면|초과시|돌파하면|돌파시|돌파했을때|뚫으면|뚫리면|뚫었을때|위면|위로가면|위일때)$/],[["above"],/^(?:이상|이상으로|초과|위|위로|돌파|넘을|넘어|넘게|넘어갈)$/],[["down","if"],/^(?:내리면|내리거든|내릴때|내렸을때|내려가면|내려오면|떨어지면|떨어질때|떨어졌을때|하락하면|하락시|하락했을때|빠지면|빠졌을때|급락하면|폭락하면|떡락하면|낮아지면|낮으면|싸지면|싸면)$/],[["down"],/^(?:내리|내릴|내리거나|내려|내려갈|떨어|떨어질|떨어져|떨어지거나|하락|하락할|급락)$/],[["below","if"],/^(?:이하면|이하이면|이하로가면|이하일때|미만이면|미만일때|아래면|아래로가면|아래일때|밑이면|밑일때|밑돌면|깨지면|깨면|깨졌을때)$/],[["below"],/^(?:이하|이하로|미만|미만으로|아래|아래로|밑|밑으로)$/],[["hit","if"],/^(?:되면|되거든|될때|됐을때|되었을때|가면|오면|닿으면|닿았을때|도달하면|도달시|도달했을때|움직이면|변하면|찍으면|찍을때|찍었을때|이면|일때|뜨면)$/],[["hit"],/^(?:될|도달|도달할|찍을)$/],[["limit"],/^(?:지정가|지정가로)$/],[["if"],/^(?:만약|만약에|만일|때|때에|때마다|경우|경우에)$/],[["all"],/^(?:전부|전부다|다|전량|모두|모두다|몽땅|싹|싹다|전체|죄다)(?:를|을|요)?$/],[["except"],/^(?:남기고|남겨|남겨두고|남겨놓고|빼고|제외|제외하고|제외한|놔두고)$/],[["foreign"],/^(?:원|원어치|만원|만원어치|천원|유로|엔|위안|파운드)$/],[["later"],/^(?:내일|모레|글피|이따|이따가|나중|나중에|다음|다음주|다음주에|다음달|다음달에|다음에|곧)$/],[["oddtime"],/^(?:매시간|매시|격주|격일|격월|매년|평일|평일에|주말|주말에|마다|말일|월말|월초|시간|하루|일주일)$/],[["memes"],/^(?:밈|밈코인|밈코인을|밈코인도)$/],[["stocks"],/^(?:주식|주식을|주식도)$/],["filler",/^(?:어치(?:만|를|씩)?|씩|치|좀|조금|조금만|약간|살짝|코인|코인을|토큰|종목|etf[를을은는도]|지금|바로|당장|그냥|일단|오늘|제발|빨리|얼른|어서|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|해|해줘|해줘요|해주세요|해줄래|해줄래요|해라|하자|할게|할게요|할래|할래요|합니다|하고|하기|하는|싶어|싶다|싶어요|싶은데|싶은데요|싶습니다|줘|줘요|주세요|줄래|줄래요|주라|주실래요|내|제|내가|제가|나|나는|저|저는|나의|저의|네|넵|예|응|어|음|야|봇|봇아|저기|저기요|혹시|한번|한번만|한|번|만큼|정도|정도만|쯤|더|가진|가진거|가진것|가지고|가지고있는|있는|보유|보유한|보유중인|갖고|거|것|걸|그거|이거|걸로|으로|로|을|를|은|는|이|가|도|만|의|에|에서|주문|주문해|주문해줘|주문할게|넣어줘|거래|거래해줘|시장가|시장가로|현재가|현재가로|현재|안녕|안녕하세요|고마워|감사|감사합니다|고고|돈|불|설정|설정해|설정해줘|맞춰|맞춰줘|걸어|걸어줘|켜|켜줘|가격에|시세로|그리고|나머지|나머지는|남은|산|샀던|모은|들고|들고있는|이제|그럼|그러면|자|아|오|와|님|봇님|수|있나요|있어요|있어|있을까요|있니|있을까|좋겠다|좋겠어|좋겠어요|좋겠습니다|고맙겠습니다|감사하겠습니다|다시|또|다른|다른거|아무|아무거나|뭐|뭐든|돼|돼요|되나요|될까요|받아|받아요|나와|나와요|[\u110f\u1112\u1172\u116e\u110b\u1100]+)$/]],dl=Za([["am","§am 오전 오전에"],["pm","§pm 오후 오후에"],["morning","morning mornings 아침 아침에 아침마다"],["noon","noon midday 정오 정오에 점심 점심에"],["afternoon","afternoon afternoons"],["evening","evening evenings 저녁 저녁에 저녁마다"],["night","night nights 밤 밤에 밤마다"],["midnight","midnight 자정 자정에"],["dawn","새벽 새벽에"],["day","낮 낮에"]]),hl=[[/^(?:sun|sundays?|일요일.*|일욜)$/,0],[/^(?:mon|mondays?|월요일.*|월욜)$/,1],[/^(?:tues?|tuesdays?|화요일.*|화욜)$/,2],[/^(?:wed|wednesdays?|수요일.*|수욜)$/,3],[/^(?:thu|thurs?|thursdays?|목요일.*|목욜)$/,4],[/^(?:fri|fridays?|금요일.*|금욜)$/,5],[/^(?:sat|saturdays?|토요일.*|토욜)$/,6]],ul="(?:sun|mon|tue|wed|thu|fri|sat)[a-z]*",pl=[[/([a-z]{2,})\/usdt?\b/g,"$1"],[/(\d) ?\/ ?(day|week|month)\b/g,"$1 §$2 "],[/\b(?:a|one) share\b/g,"1 share"],[/\btwo shares\b/g,"2 shares"],[/(?<![가-힣])(?:한|하나) ?(주|개)(?=만|씩|를|을|\s|$)/g,"1$1"],[/(?<![가-힣])두 ?(주|개)(?=만|씩|를|을|\s|$)/g,"2$1"],[/(\p{Sc}) (?=\d)/gu,"$1"],[/(\d) (?=(?:달러|달라|딸라|불|usdt|usd|dollars?|bucks?|tether|테더|%|퍼센트|프로|percent|pct|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|위안|파운드|shares?|coins?|tokens?|pieces?|units?)(?![a-z\d]))/g,"$1"],[/(\d) (?=\$(?![\p{L}\d]))/gu,"$1"],[/(\d) (?=(?:개|주|원)(?=\s|어치|씩|만|을|를|으로|$))/g,"$1"],[/(\d) (?=(?:만|천|백)\s?(?:원|달러|불))/g,"$1"],[/(s&p|\bsp|에스앤피) ?-?500(?=\s|[를을은는이가도에의로]|으로|만(?! ?(?:원|달러|불))|$)/g,"s&p"],[/(nasdaq|나스닥) ?-?100(?=\s|[를을은는이가도에의로]|으로|만(?! ?(?:원|달러|불))|$)/g,"$1"],[/(\d(?:달러|달라|딸라|불|usdt|%|퍼센트|프로)?) ?(?:이?면|일 ?(?:때|경우)에?)(?=\s|$)(?!.*(?:얼마|몇|충분)| ?돼)/g,"$1 되면 "],[/(\d\S*) ?(?:이상|넘게|초과)(?:이?나)? (?=(?:더 )?(?:오르|오를|올라|올랐을|상승|뛰|급등|폭등|떨어지|떨어질|떨어졌을|내리|내릴|내려|내렸을|하락|빠지|빠질|빠졌을|급락|폭락))/g,"$1 "],[/(?<=\b(?:drop|fall|down|lose|crash|dip|decrease|rise|gain|up|climb|jump|pump|increase)[a-z]* (?:by )?)(?:more than|at least|over) (?=\$?\d)/g,""],[/(?<=\b(?:alert|notify|ping|remind|warn|tell me|let me know|if|when|once)\b.*)\b(?:(?:less|lower|cheaper) than|at most) (?=\$?\d)/g," below "],[/(?<=\b(?:alert|notify|ping|remind|warn|tell me|let me know|if|when|once)\b.*)\b(?:(?:more|higher|greater) than|at least) (?=\$?\d)/g," above "],[/([가-힣]*[랐렸졌었했됐])을 (?=때)/g,"$1을"],[/(상승|하락|돌파|도달|초과) (?=시(?:\s|$))/g,"$1"],[/([가-힣])(?=[+-]?\$?\d)/g,"$1 "],[/(?<![\p{L}\d])(buy|sell)(?=\$?\d)/gu,"$1 "],[/(?<=\d%)(?=[a-z])/g," "],[/(\d) ?분의 ?(\d)/g,"$2/$1"],[/삼 ?분의 ?일/g," 1/3 "],[/삼 ?분의 ?이(?=\s|$|만|를)/g," 2/3 "],[/사 ?분의 ?일/g," 1/4 "],[/\b(?:one|a) (?=(?:half|third|quarter)\b)/g,""],[/\btwo[ -]thirds\b/g," 2/3 "],[/\bthree[ -]quarters\b/g," 3/4 "],[/(?<=\b(?:buy|get|spend|invest|grab|purchase) )up to (?=\$?\d)/g,""],[/(사|팔아) (?=(?:놔|놓|두|둬|버려|버리)[가-힣]*(?:\s|$))/g,"$1"],[/\bstop[ -]?loss(?:es)?\b|\btake[ -]?profits?\b|\b(?:tp|sl)\b/g," §line "],[/(?:(?<![\p{L}\d])(?:ca|contract|token|address|contract address|token address|컨트랙트|컨트랙트 주소|토큰 주소|코인 주소|주소)) ?(?=0x[\da-f]{40}(?![\da-z]))/gu," "],[/\bget rid of\b|\bcash out\b/g," sell "],[/\b(?:to|into|for|in) (?:(?:cash|usdt?|dollars?|bucks|tether)\b|\$(?!\d))/g," to usdt "],[/\b(?:get|take|pull) (?=(?:(?:my|me|all(?: of)?|some|everything|half|money|profits?|\$?\d[\d.]*[a-z$]*|usdt|usd|dollars?|bucks?) )*(?:(?:back |out )?from|out of) (?!(?:my |the )?(?:wallet|balance|account|funds)\b))/g," sell "],[/^(?!.*\b(?:buy|get|sell)\b)(?=.* (?:back )?(?:to|into|in|for) usdt(?: (?:please|pls|plz|now|asap))? *$)(.*)\b(?:put|invest|spend|throw|move|turn)\b/,"$1 sell "],[/^(?!.*\b(?:buy|get|grab|purchase|sell|swap|convert|exchange|trade|switch|alert|send|withdraw)\b)(.*\p{L}.*?) (?:back )?(?:to|into) usdt(?= *(?:please|pls|plz|now|asap)? *$)/u,"$1 swap to usdt"],[/\b(?:buy|get|grab|purchase)(?: (?:me|back|some|my))* (?=\$?[\d.]*(?:usdt|usd|dollars?|bucks?|cash|\$)?(?: (?:of |in )?usdt)? (?:back )?(?:with|using|from|for(?= (?:all|half|some|my|\d))) (?:(?:all|half|some|of|my|the|\d[\d.]*%?) )*(?!usdt|usd|cash|wallet|balance|account|\d|\$)\p{L})(?=\$|[\d.]+(?:usdt|usd|dollars?|bucks?|\$)|usdt|cash)/gu," sell "],[/\b(?:buy|get|grab|purchase)(?: me| back)* (?=(?:\$[\d.]+|[\d.]+ ?(?:usdt|usd|dollars?|bucks?|\$)) for (?!usdt|usd|cash|\d|\$)\p{L})/gu," "],[/^ ?(?:i |i'm |im |i am )?(?:(?:want|wanna|need|get|going|to|be|all|go) )*out of (?=(?:my |all |this |that )*(?!money|cash|usdt|usd|funds|time|wallet|balance|account)\p{L})/u," sell "],[/\bout (?:of|from)\b/g," from "],[/현금으로/g," usdt로 "],[/^(?!.*(?:사|살|삽|매수|구매|구입|담|팔|팝|매도|판매|처분|청산|정리|던|바꿔|바꾸|바꿀|환전|교환|스왑|알려|알림|알람|입금|출금|송금|보내|이체))(.*\p{L}.*?) (?:usdt|달러|달라|테더|돈)(?:으로|로)(?= *(?:다시|좀|해 ?줘\S*|해 ?주세요|부탁\S*|요)? *$)/u,"$1 usdt로 바꿔줘"],[/([\p{L}&]+)로 (?:usdt|달러|테더) (?=(?:사|매수|구매))\S+/gu,"$1 usdt로 바꿔줘"],[/(?<!\p{L})(?!(?:계좌|지갑|잔고|은행|거래소|여기|거기)에서)([\p{L}&]+)에서 (.*?)(?:빼|꺼내)(?:줘|줘요|주세요|줄래|자|기|서)?(?= |$)/gu,"$1 $2 팔아줘"],[/\bonce(?= *$)/g," "],[/\bbuy the dip\b/g," buy "],[/\b(?:let me know|tell me|message me|text me)\b|\b(?:want|wanna|like|need) (?:to )?know (?=when|if|once)/g," alert "],[/\bset (?:up )?(?=.*\balerts?\b)|\b(?:breaks|trades) (?=above|over|below|under|at)/g,""],[/\b(?:alert|notify|ping|remind|warn) me\b/g," alert "],[/\bnever ?mind\b/g," nevermind "],[/\bas soon as\b/g," once "],[/\bhow (?:much|many)\b/g," price "],[/\b(?:do|does|did|can|could|should|would|will) not\b/g," don't "],[/\b(?:nearly|almost) (?:all|everything)\b|거의 ?(?:전부|모두|다)(?=\s|$)/g,` ${Lt*100}% `],[/\bof all\b/g," of "],[/올인|풀매수|몰빵/g," 사 전부 "],[/풀매도/g," 전부 팔아 "],[/\bdoubles\b/g," rises 100% "],[/(?<![\d:])(\d{1,2}):(\d{2})(?: ?([ap]m))?(?:에|마다)?(?![a-z\d])/g," §t$1:$2 §$3 "],[/\bhalf past (\d{1,2})(?: ?([ap]m)\b)?/g," §t$1:30 §$2 "],[/(?<![\d:])(\d{1,2}) ?o'?clock(?: ?([ap]m)\b)?/g," §t$1:00 §$2 "],[/(?<![\d:])(\d{1,2}) ?([ap]m)(?![a-z])/g," §t$1:00 §$2 "],[/(?<![\d:])(\d{1,2}) ?시 ?(\d{1,2}) ?분(?: ?(?:정도|쯤))?(?:에는|에|마다)?/g," §t$1:$2 "],[/(?<![\d:])(\d{1,2}) ?시 ?반(?: ?쯤)?(?:에는|에|마다)?(?=\s|$)/g," §t$1:30 "],[/(?<![\d:])(\d{1,2}) ?시(?: ?(?:정각|쯤))?(?:에는|에|마다)?(?=\s|$)/g," §t$1:00 "],[/(?<!§)\b([ap]m) (?=§t)/g," §$1 "],[/\bevery single (?=day|week|month)/g,"every "],[/\bevery (\d{1,2}(?:st|nd|rd|th)\b)(?: of (?:the|each|every) month\b)?/g," §month $1 "],[/((?:매달|매월) ?\d{1,2}일)(?:에|마다)/g,"$1"],[/\bonce (?=(?:a|per|every) (?:day|week|month)\b)/g," "],[/\b(?:every|each|a|per) ?day\b|\beveryday\b|\bdaily\b/g," §day "],[/\b(?:every|each) (?=(?:morning|evening|night)s?\b)/g," §day "],[/\b(?:every|each) weekdays?\b|\b(?:every|each) weekends?\b/g," §odd "],[/\b(?:every|each|a|per) week\b|\bweekly\b/g," §week "],[/\b(?:every|each|a|per) month\b|\bmonthly\b/g," §month "],[new RegExp(`\\b(?:every|each) (?=${ul}\\b)`,"g")," §week "],[/\b(?:on )?((?:sun|mon|tues|wednes|thurs|fri|satur)days)\b/g," §week $1 "],[/\b(?:\d+ times|\d+x|every other|every (?:\d+|two|three|few|second))\b/g," §odd "],[/하루(?= ?(?:한|1) ?번| ?\$?\d)/g," §day "],[/(?:(?:\d+|한|두|세|네|몇) ?(?:시간|분|초)|(?:[2-9]|\d{2,}|두|세|네|다섯|몇) ?(?:일|주일?|달|개월|년)) ?(?:마다|간격|에(?= ?(?:한|1) ?번))|(?:이틀|사흘|나흘|열흘|보름)(?:마다|에)?/g," §odd "],[/(?:1 ?주일?|일주일|주)마다|(?:1 ?주일?|일주일|한 ?주)에/g," §week "],[/1 ?일마다/g," §day "],[/(?:매일\s?){2}|매일(?:마다|에)?|날마다|하루마다|하루에/g," §day "],[/매주 ?[월화수목금토일](?: ?[월화수목토일]| ?금(?! ?\$?\d))+(?:에|마다)?(?=\s|$)/g," §odd "],[/매주 ([월화수목금토일])(?=\s|$)/g," §week $1요일 "],[/매주(?:에)?/g," §week "],[/(?:매달|매월) ?(?:말일|마지막 ?날|말)(?:에|마다)?(?=\s|$)/g," §month §odd "],[/매달(?:마다|에)?|매월(?:마다|에)?|(?:1 ?)?(?:달|개월)마다|(?:한|1) ?(?:달|개월)(?:마다|에)/g," §month "],[/([월화수목금토일]요일)마다/g," §week $1 "],[/(?<!\d)(?:한|1) ?번(?:씩|만)?(?=\s|$)/g," "],[/(?:두|세|네|\d+) ?번(?:씩|만)?(?=\s|$)|(?:주|월|일|하루에?) ?\d+ ?회/g," §odd "]],ml={두:2,세:3,네:4,다섯:5,열:10};function fl(e){const t=/\b(?:sell|exit|tp|profits?)\b|팔|익절|매도|처분/.test(e),o=n=>n>1?`${Math.round((n-1)*100)}%`:void 0;return e.replace(/(?<![\d.])(?:(두|세|네|다섯|열)|(\d{1,3}(?:\.\d{1,2})?)) ?배(?:로|가|까지|쯤)?(?=에?(?:\s|$))/g,(n,s,a)=>{const r=o(s?ml[s]??0:Number(a));return r?` +${r}`:n}).replace(/(?:\b(goes|is|hits|does|reaches|at|it) )?(?:\bup )?\b(?:(\d{1,3}(?:\.\d{1,2})?)x|x(\d{1,3}(?:\.\d{1,2})?))\b/g,(n,s,a,r)=>{const i=t||s&&!/^(?:at|it)$/.test(s)?o(Number(a??r)):void 0;return i?` rises ${i} `:n})}function bl(e){const t=e.normalize("NFKC").toLowerCase().replace(/[’‘`´]/g,"'").replace(/[−–—]/g,"-").replace(/\u2044/g,"/").replace(/^\s*\/(\w+)(?:@\w+)?/,"$1").replace(/(?<![\d.,])([1-9]\d{0,2}(?:,\d{3})+)(?!\d|,\d)/g,a=>a.replace(/,/g,"")),o=/\d,\d/.test(t)||/\d[\u00b2\u00b3\u00b9\u2070-\u2089]/.test(e)||/(?<![\d.,:]|(?:nasdaq|나스닥|s&p|\bsp|에스앤피) ?-?\d{0,2})[1-9]\d{0,2}(?: \d{3})+(?![\d.,:%$])(?! ?(?:usdt|usd|달러|불|dollars?|bucks?|%|퍼센트|프로)[^\d]*\d)/.test(t),n=t.replace(/\b([ap])\s?\.\s?m\b\.?/g,"$1m").replace(/(?<![\p{L}\d])\.(?=\d)/gu,"0.").replace(/@[a-z]\w*/g," ").replace(/@/g," at ").replace(/(?:[-=]+>|[→⇒])(?=\s*\p{L})/gu," swap to ").replace(/[-=]+>|[→⇒]/g," to ").replace(/(?<=\d.*)(?:<3+\s*)+$/," ").replace(/(?:<=?|[≤≦])(?= ?\$? ?\d)/g," below ").replace(/(?:>=?|[≥≧])(?= ?\$? ?\d)/g," above ").replace(/[^\p{L}\p{N}\p{Sc}\s%&'+\-.:/]/gu," ").replace(/(?<=\p{L})-(?=\$?\d)/gu," -").replace(/(?<!\d)[.:]|[.:](?!\d)|\/(?![\p{L}\d])|(?<![\p{L}\d])\/|[+-](?!\$?\d)|(?<=\d)-/gu," "),s=a=>a.replace(/\s+/g," ");return{text:s(pl.reduce((a,[r,i])=>s(a.replace(r,i)),s(fl(` ${n} `)))).trim(),broken:o}}const yl=[["cash","달러|달라|딸라|불|usdt|usd|dollars?|bucks?|tether|테더|\\$"],["percent","%|퍼센트|퍼|프로|percent|pct"],["foreign","(?:만|천|백)*원|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|엔|위안|파운드|(?!\\$)\\p{Sc}"],["count","(?:만|천|백)?(?:개|주)|k|m|shares?|coins?|tokens?|pieces?|units?|만(?:달러|불)?|천(?:달러|불)?|백(?:달러|불)?"]],wl=new RegExp(`^(?<before>[+-]?)(?<money>\\p{Sc}?)(?<inside>[+-]?)(?<n>\\d+(?:\\.\\d+)?)(?:${yl.map(([e,t])=>`(?<${e}>${t})`).join("|")})?(?:어치|치|짜리|정도|쯤|가량|만큼|씩|만)*(?<ending>로|으로|까지|보다|에|이|가|을|를|은|는|의)?만?(?:이?요|예요|이에요)?$`,"u"),ms={k:1e3,m:1e6,백:100,천:1e3,만:1e4},gl=/[개주a-z]$/;function $l(e){const{before:t,money:o,inside:n,n:s,cash:a,percent:r,foreign:i,count:c,ending:l}=wl.exec(e)?.groups??{};if(!s)return;const d=t||n;if(i||o&&o!=="$")return[{is:"foreign",text:e}];if(c&&o&&/^[km]$/.test(c))return[{is:"cash",n:String(Number(s)*ms[c]),sign:d}];if(c)return[{is:"count",text:e,...gl.test(c)&&{n:Number(s)*(ms[c.slice(0,1)]??1)}}];const b=l==="에"?[{is:"at",text:l}]:l&&/^(?:로|으로|까지|보다|이|가)$/.test(l)?[{is:"to",text:l}]:[];return[{is:r?"percent":a||o?"cash":"number",n:s,sign:d},...b]}const fs=/[가-힣]/;function kl(e){function t(a){const r=a.replace(/^[$#](?=\D)/,""),i=r.replace(cl,"");for(const c of[a,r,i,i.replace(/(?:코인|토큰|주식)$/u,"")]){const l=c?Mt(e,c):void 0;if(l)return{is:"coin",token:l}}}function o(a){if(a==="§day"||a==="§week"||a==="§month")return[{is:"every",every:a.slice(1)}];if(a==="§")return[];if(a==="§odd")return[{is:"oddtime",text:""}];if(a==="§line")return[{is:"line",text:""}];const r=/^§t(\d+):(\d+)$/.exec(a);if(r)return[{is:"clock",hour:Number(r[1]),minute:Number(r[2])}];const i=t(a);if(i)return/로$/.test(a)&&!Mt(e,a)?[i,{is:"to",text:"로"}]:[i];const c=$l(a);if(c)return c;const l=/^(\d)\/(\d)(?:만|씩|을|를)?$/.exec(a);if(l&&Number(l[1])>0&&Number(l[1])<Number(l[2]))return[{is:"part",n:Number(l[1])/Number(l[2])}];if(/^(?:half|절반|반절|반)(?:만|을|은|정도|만요|이요|요)?$/.test(a))return[{is:"part",n:.5}];if(a==="quarter")return[{is:"part",n:.25}];if(a==="third")return[{is:"part",n:1/3}];const d=/^(\d{1,2})(?:st|nd|rd|th|일|일에|일날)$/.exec(a);if(d)return[{is:"monthday",n:Number(d[1])}];const b=hl.find(([F])=>F.test(a));if(b)return[{is:"weekday",n:b[1]}];const O=dl.get(a);if(O)return[{is:"half",half:O}];if(/^[a-z]+n't$/.test(a))return[{is:"not",text:a}];const M=il.get(a);if(M)return M==="filler"?[]:[{is:M,text:a}];const Y=ll.find(([,F])=>F.test(a));if(Y)return Y[0]==="filler"?[]:Y[0].map(F=>({is:F,text:a}))}function n(a,r){return r.has(a)||r.set(a,s(a,r)),r.get(a)}function s(a,r){const[,i,c]=/^(\$?\d+(?:\.\d+)?)([a-z$][a-z\d$&]*)$/.exec(a)??/^([a-z]+)(\d+(?:\.\d+)?)$/.exec(a)??[];if(i&&c&&!fs.test(a)){const l=[o(i),o(c)];return l.every(d=>d?.some(b=>b.is==="coin"||b.is==="number"||b.is==="cash"))?l.flatMap(d=>d):void 0}if(!(!fs.test(a)||a.length>24))for(let l=a.length-1;l>0;l--){const[d,b]=[a.slice(0,l),a.slice(l)];if(/[\d.]$/.test(d)&&/^[\d.]/.test(b)||d.length===1&&!"다좀반금".includes(d))continue;const O=o(d);if(!O)continue;const Y=(b.length>1||b==="사"&&O.some(F=>F.is==="coin"||F.is==="cash")?o(b):void 0)??n(b,r);if(Y)return[...O,...Y]}}return a=>{const{text:r,broken:i}=bl(a),c=r.split(" ").filter(Boolean),l=[],d=new Map;for(let b=0;b<c.length;){const O=[4,3,2].map(Y=>({n:Y,name:c.slice(b,b+Y)})).filter(({n:Y,name:F})=>F.length===Y&&!F.some(C=>/^[§\d]/.test(C))).map(({n:Y,name:F})=>({n:Y,coin:t(F.join(" "))??t(F.join(""))})).find(({coin:Y})=>Y);if(O){l.push(O.coin),b+=O.n;continue}const M=c[b++]??"";l.push(...o(M)??n(M,d)??[{is:"odd",text:M}])}return{parts:Sl(l),broken:i}}}function vl(e,t){if(e===24&&!t)return 0;if(!(e>23))switch(t){case void 0:return e;case"am":case"dawn":return e>12?void 0:e%12;case"morning":return e>12?void 0:e;case"pm":case"afternoon":return e<12?e+12:e;case"noon":case"day":return e<10?e+12:e;case"evening":return e===12?void 0:e<12?e+12:e;case"night":return e===12?0:e>=6&&e<12?e+12:e;case"midnight":return e===12||e===0?0:void 0}}const Al={morning:9,noon:12,evening:19,night:21,midnight:0},xl=e=>e?.is==="at"?e.text:void 0;function Sl(e){const t=e.some(d=>d.is==="every"),o=e.map((d,b)=>t&&d.is==="number"&&(e[b-1]?.is==="at"||xl(e[b+1])==="에")?{is:"clock",hour:Number(d.n),minute:0}:d),n=o.filter(d=>d.is==="clock"),s=[...new Set(o.flatMap(d=>d.is==="half"?[d.half]:[]))],a=o.filter(d=>d.is!=="clock"&&d.is!=="half");if(!n.length&&!s.length)return a;const[r]=n,i=s[0]&&Al[s[0]],c=r?vl(r.hour,s[0]):i,l=r?.minute??0;return n.length>1||s.length>1||c===void 0||l>59?[...a,{is:"oddtime",text:""}]:[...a,{is:"time",hour:c,minute:l}]}const Tl=300,fn=e=>e.kind==="unknown"&&["no-token","word","unclear"].includes(e.reason);function Pl(e,t,o,n){if(t.length>Tl)return $e("unclear");const s=al(t);if(s)return s;const{text:a,coin:r,lost:i,stranger:c}=qc(e,t,n);if(i)return $e("link");const l=ys(bs(e,a,o),r!==void 0);if(!fn(l))return l;if(r)return ys(bs(e,r,o));const d=l.kind==="unknown"&&l.reason==="no-token";if(c)return $e(d?"no-token":"address",zt(c));const b=d&&!Ao(a)?void 0:hn(a);if(b)return b==="deposit"||b==="withdraw"?{kind:b}:{kind:"about",topic:b};const{words:O,known:M}=yt(a);return M===O?$e("unclear"):l}const Ro=new WeakMap;function bs(e,t,o){return Ro.has(e)||Ro.set(e,kl(e)),new Xc(t,Ro.get(e)(t),o)}const ys=(e,t=!1)=>Ml(e)??Nl(e)??Il(e,t),bn=e=>e.swapProviders.length?{kind:"coin",token:e}:$e("not-tradable",e.symbol),er=e=>e.has("line")&&!!e.only&&!e.has("cash","number","percent","alert","if")&&/(?:손절|익절)매?(?:해|하|할|쳐|치|[\s.!~ㅠㅜ]*$)|\btake (?:some )?profits?\b/i.test(e.raw);function Ml(e){const{raw:t,only:o,coins:n,odd:s,trade:a,rhythm:r,amounts:i,asked:c}=e;if(Qc(t))return o?bn(o):{kind:"about",topic:hn(t)==="wait"?"wait":"advice"};const l=a&&o&&i&&/^\s*(?:can|could|would|will) you\b|줘|줄/i.test(t),d=Jc(t)??(s.length&&!l&&Ao(t)?hn(t):void 0);if(d==="deposit")return{kind:"deposit"};if(d&&d!=="withdraw"){const b=d==="cost"&&!i&&!/fee|gas|slippage|commission|charge|수수료|가스|슬리피지/i.test(t);return o&&(b||d==="safe")?bn(o):{kind:"about",topic:d}}if(e.broken&&(a||r||e.has("alert")||c))return $e("no-amount");if(e.has("off")||e.has("not")&&(a||n.length>0))return e.has("alert")?{kind:"alerts"}:r||e.has("plan")?{kind:"plans"}:n.length>1?$e("one-at-a-time"):{kind:"cancel",...n[0]&&{token:n[0]}};if(e.has("line")&&!er(e))return tl(e)??{kind:"rules"};if(n.length>1&&(a||r||e.has("alert"))||e.has("buy")&&e.has("sell")||a&&e.has("deposit","withdraw"))return $e("one-at-a-time");if(e.has("foreign")&&(a||r||e.has("alert")||n.length>0||e.parts.length===1||c))return $e("only-usdt")}function Nl(e){const{raw:t,parts:o,coins:n,odd:s,trade:a,rhythm:r,amounts:i,level:c,asked:l}=e,d=M=>l?.purpose===M&&!n.length&&e.has("cash","number","percent","part","all")?l:void 0;if(r&&e.has("alert")&&!a)return $e("time");if(r)return pn(e,l?.purpose==="plan"&&!a?l:d("plan")??d("buy"));if(e.has("alert")&&!(a&&c))return a&&i?$e("one-at-a-time"):!n.length&&!s.length&&!i?{kind:"pick",purpose:"alert"}:e.has("price")&&!c&&!i?ct(e):mn(e,d("alert"));if((a||n.length>0&&i)&&e.has("later","time","oddtime","weekday","monthday"))return $e("time");const[b,O]=o;if(a&&b?.is==="at"&&O&&"n"in O&&Number(O.n)<=24)return $e("time");if(a&&c){const M=Xa(e);if("missing"in M)return M.missing.kind==="unknown"&&M.missing.reason!=="no-token"?M.missing:$e("alone");const Y=ps(e),F=M.found.price!==void 0&&!e.has("if","up","down","above","below","hit"),C=Y==="sell"&&M.found.pct!==void 0&&(e.condition!==void 0&&o[e.condition]?.is==="at"||/\d ?x\b|\bx\d|\bdoubles\b|[두세네섯열\d] ?배/i.test(t));return{kind:"when",...el(e,Y,M.used),...F&&{limit:F},...M.found,...C&&{ofCost:C}}}return er(e)?un(e):e.has("plan")?pn(e):a?ps(e)==="sell"?un(e,d("sell")):ct(e,d("buy")):e.has("deposit")?{kind:"deposit"}:e.has("withdraw")?{kind:"withdraw"}:void 0}function Il(e,t){const{raw:o,only:n,coins:s,named:a,odd:r,amounts:i,level:c,asked:l}=e;if(n&&r.length&&Ao(o))return bn(n);if(t&&(r.length||c))return $e("unclear");const d=s.length>0||e.has("cash","number","percent","part","all","memes","stocks","count")||l?.purpose==="plan"&&e.has("time","weekday","monthday")||l?.pct!==void 0&&e.has("up","down","above","below");if(l&&d&&s.length<=1)return{buy:ct,sell:un,plan:pn,alert:mn}[l.purpose](e,l);if(n){if(c&&i)return mn(e);if(e.has("cash","number")){const M=ct(e);return M.kind==="buy"?{kind:"unsure",guess:M,odd:r}:M}if(!r.length||e.has("price"))return ct(e)}if(!r.length&&!s.length&&e.has("memes","stocks","cash"))return ct(e);if(e.has("limit")&&!s.length&&!i)return $e("alone");if(a.length>0&&!s.length&&!i&&(e.parts.length===1||Ao(o)))return $e("cash-token");const[b,O]=r;return b&&!O&&/^[^\s/]\S{0,29}$/.test(o.trim())&&!Ga(b)?$e(l&&!l.token?"no-token":"word",b):$e("unclear")}const Ol=36e5,ws=e=>e.nextAt+(e.late??0);function El(e){try{return new Intl.DateTimeFormat("en-US",{timeZone:e}),!0}catch{return!1}}function Do(e,t){const o=Kt("en",{timeZone:e,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).formatToParts(t),n=s=>o.find(a=>a.type===s).value;return{year:+n("year"),month:+n("month"),day:+n("day"),hour:+n("hour"),minute:+n("minute")}}function Bl(e,t){const o=Do(e,t);return`${o.year}-${Ee(o.month)}-${Ee(o.day)}`}function tr(e,t,o,n,s,a){const r=Date.UTC(t,o-1,n,s,a),i=l=>{const d=Do(e,l);return r-Date.UTC(d.year,d.month-1,d.day,d.hour,d.minute)};let c=r-864e5;for(let l=0;l<2;l++)c+=i(c);return c+Math.max(0,i(c))}function Cl(e,t){const{year:o,month:n,day:s}=Do(e,t);return tr(e,o,n,s,0,0)}function or(e,t,o){const n=Do(t,o);for(let s=0;s<=62;s++){const a=new Date(Date.UTC(n.year,n.month-1,n.day+s));if(e.every==="week"&&a.getUTCDay()!==(e.weekday??1)||e.every==="month"&&a.getUTCDate()!==(e.monthday??1))continue;const r=tr(t,a.getUTCFullYear(),a.getUTCMonth()+1,a.getUTCDate(),e.hour,e.minute);if(r>o)return r}throw new Error("no due date found")}function Ll(e,t){return e.flatMap(o=>{const n=t(o.symbol);return n===void 0?[]:o.hitAt!==void 0||(o.when==="above"?n>=o.price:n<=o.price)?[{alert:o,price:n}]:[]})}const qn="+",je=e=>qn+e,nr=e=>e.startsWith(qn),sr={menu:"menu",more:"more",help:"help",tokens:"tokens",balance:"bal",eye:"eye",search:"search",stopWaiting:"unwait",deposit:"dep",withdraw:"wd",alerts:"alerts",plans:"plans",rules:"rules",drop:"drop",wasMe:"wasme",notMe:"notme"},Dl=new Map(Object.entries(sr).map(([e,t])=>[t,e])),Ho=e=>e?"p":"r";function gs(e){if(!e)return"";const t={day:"",week:e.weekday,month:e.monthday}[e.every]??"";return`${e.every[0]}${t}-${Ee(e.hour)}${Ee(e.minute)}`}function $s(e){const t=/^(?:d|w([0-6])|m([1-9]|1\d|2[0-8]))-([01]\d|2[0-3])([0-5]\d)$/.exec(e??"");if(!t)return;const[,o,n,s,a]=t,r={hour:Number(s),minute:Number(a)};return o?{every:"week",weekday:Number(o),...r}:n?{every:"month",monthday:Number(n),...r}:{every:"day",...r}}const jl=({side:e,amount:t=0,share:o=0})=>`${e[0]}${ar(t||o)||""}`;function ks(e=""){const[,t,o]=/^([bs])([\d.]*)$/.exec(e)??[];return t==="b"?{side:"buy",...Number(o)>0&&{amount:Number(o)}}:t==="s"?{side:"sell",...Number(o)>0&&{share:Number(o)}}:void 0}const xo=e=>Math.max(1e-4,Number((e*100).toFixed(4))),ar=e=>Number(e.toPrecision(10)),x={...sr,language:e=>`lang:${e}`,practice:e=>`practice:${e}`,questions:e=>e?`ask:${e}`:"ask",forget:(e=!1)=>e?"forget:yes":"forget",claude:e=>`claude:${e}`,pick:(e,{shelf:t,spend:o,time:n}={})=>`pick:${e}${t||o||n?`:${t??""}`:""}${o||n?`:${o??""}:${gs(n)}`:""}`,alertFor:e=>`alert:c:${e}`,alertBy:(e,t)=>`alert:p:${e}:${t}`,alertAt:(e,t,o)=>`alert:x:${e}:${ar(t)}${o?`:${jl(o)}`:""}`,dropAlert:e=>`alert:del:${e}`,buy:e=>e?`buy:c:${e}`:"buy",sell:e=>e?`sell:c:${e}`:"sell",buyFor:(e,t,o)=>`buy:a:${e}:${t}:${Ho(o)}`,sellShare:(e,t,o)=>`sell:f:${e}:${t}:${Ho(o)}`,keep:e=>`keep:${e}`,planFor:(e,t,{spend:o,time:n}={})=>`plan:s:${e}:${o??""}:${gs(n)}:${Ho(t)}`,planNow:e=>`plan:go:${e}`,skipPlan:e=>`plan:skip:${e}`,dropPlan:e=>`plan:del:${e}`,stopPlan:e=>`plan:del:${e}:x`,wait:e=>e?`wait:${e}`:"wait",waitOn:"wait:on",othersJoin:e=>e?`skip:${e}`:"skip",rule:e=>`rule:${e}`,setRule:(e,t)=>`set:${e}:${t??"off"}`,cover:e=>`cover:${e?"on":"off"}`,approve:e=>`ok:${e}`,cancel:e=>`no:${e}`,less:(e,t)=>`less:${e}${t===void 0?"":`:${t}`}`},it=e=>Number(e)>0&&Number.isFinite(Number(e))?e:void 0,kt=(e,t)=>e.find(o=>o===t);function vs(e){const[t="",o,n,s,a,r]=(nr(e)?e.slice(qn.length):e).split(":"),i=Dl.get(t);if(i)return{kind:i};const c={p:!0,r:!1}[`${(t==="plan"?r:a)??""}`],l={...it(s)&&{spend:s},...$s(a)&&{time:$s(a)}};switch(t){case"lang":return{kind:"language",lang:kt(["ko","en"],o)};case"practice":return{kind:"practice",what:kt(["off","top"],o)??"on"};case"ask":return{kind:"questions",..._c(o)&&{topic:o}};case"forget":return{kind:"forget",sure:o==="yes"};case"claude":return{kind:"claude",wish:kt(["off","now"],o)??"on"};case"pick":{const[d,b]=[kt(["buy","alert","plan"],o),kt(en,n)];return d&&{kind:"pick",purpose:d,...b&&{shelf:b},...l}}case"alert":return n?o==="c"?{kind:"alertFor",symbol:n}:o==="p"&&Number(s)&&Number.isFinite(Number(s))?{kind:"alertBy",symbol:n,pct:Number(s)}:o==="x"&&it(s)?{kind:"alertAt",symbol:n,price:Number(s),...ks(a)&&{then:ks(a)}}:o==="del"?{kind:"dropAlert",id:n}:void 0:void 0;case"buy":return!o||o==="c"&&n?{kind:"buy",...n&&{symbol:n}}:o==="a"&&n&&s&&it(s)&&c!==void 0?{kind:"buyFor",symbol:n,spend:s,practice:c}:void 0;case"sell":return!o||o==="c"&&n?{kind:"sell",...n&&{symbol:n}}:o==="f"&&n&&it(s)&&c!==void 0?{kind:"sellShare",symbol:n,share:Number(s),practice:c}:void 0;case"keep":return o?{kind:"keep",symbol:o}:void 0;case"plan":{if(!n)return;if(o==="s")return c===void 0?void 0:{kind:"planFor",symbol:n,practice:c,...l};const d=o==="go"?"planNow":o==="skip"?"skipPlan":o==="del"?s?"stopPlan":"dropPlan":void 0;return d&&{kind:d,id:n}}case"wait":return o==="on"?{kind:"waitOn"}:{kind:"wait",...o&&{order:o}};case"skip":return{kind:"othersJoin",...o&&{order:o}};case"rule":return cs(o)?{kind:"rule",rule:o}:void 0;case"set":{const d=n==="off"?null:Number(it(n));return cs(o)&&!Number.isNaN(d)?{kind:"setRule",rule:o,to:d}:void 0}case"cover":return{kind:"cover",on:o!=="off"};case"ok":return o?{kind:"approve",order:o}:void 0;case"no":return o?{kind:"cancel",order:o}:void 0;case"less":return o?{kind:"less",order:o,...it(n)&&{sum:n}}:void 0;default:return}}const As=20,xs=20;function Ul(e){const{bookTag:t,books:o,coin:n,laterButtons:s,money:a,noPrice:r,practising:i,priceOf:c,ready:l,store:d,tokenOf:b,toMenu:O,words:M}=e;function Y(h){const g=M(h),p=h.alerts??[],{stopLossPct:S,takeProfitPct:N}=l(h)?h.rules:{stopLossPct:null,takeProfitPct:null};return{text:g.alerts(p.map(k=>`${g.alertLine(n(h,k.symbol),k.when,k.price)}${k.then?` → ${g.later(k.then)}`:""}${k.practice?" 🧪":""}`),S,N),buttons:[...ln(p.map(k=>({text:`✕ ${g.alertShort(n(h,k.symbol),k.when,k.price)}`,data:x.dropAlert(k.id)}))),[{text:g.b.newAlert,data:x.pick("alert")}],...S===null&&N===null?[]:[[{text:g.b.lines,data:x.rules}]],O(h)]}}async function F(h,g){const p=M(h),S=await c(g.symbol),N=n(h,g.symbol);if(S===void 0)return{text:r(h,g.symbol),buttons:[[{text:p.b.again,data:x.alertFor(g.symbol)}],O(h)]};const k=v=>({text:`${v>0?"+":"−"}${Math.abs(v)}%`,data:x.alertBy(g.symbol,v)});return{text:p.pickAlertLine(N,S),buttons:[[-20,-10,-5].map(k),[5,10,20].map(k),[{text:p.b.back,data:x.pick("alert")}]],asks:{purpose:"alert",token:g}}}function C(h,g,p){const S=M(h),N=k=>({text:k>0?S.b.up(p):S.b.down(p),data:x.alertBy(g.symbol,k)});return{text:S.pickWay(n(h,g.symbol),p),buttons:[[N(p),N(-p)],[{text:S.b.back,data:x.alertFor(g.symbol)}]],asks:{purpose:"alert",token:g,pct:p}}}function K({price:h,pct:g,when:p,move:S},N,k=N){const v=p==="below"?-1:1;return h===void 0?k*(1+v*g/100):S&&(h<N/2||v>0&&h<=N)?N+v*h:h}function R(h,g){const p=a(h,i(h)).positions.find(S=>S.symbol===g);return p&&p.cost>0&&p.amount>0?p.cost/p.amount:void 0}const ee=(h,g)=>h>g*xs||h<g/xs;async function de(h,g,{sure:p=!1,then:S}={}){const N=M(h),{token:k}=g,v=n(h,k.symbol);if((h.alerts??[]).length>=As)return{text:N.tooManyAlerts(As),buttons:[[{text:N.b.alerts,data:x.alerts}]]};const P=await c(k.symbol);if(P===void 0)return{text:r(h,k.symbol),buttons:[[{text:N.b.again,data:x.alertFor(k.symbol)}],O(h)]};const E=g.ofCost?R(h,k.symbol):void 0,U=K(g,P,E);if(!(U>0))return{text:N.noAmount,buttons:[O(h)]};const G=g.when??(U>=P?"above":"below"),q=i(h);if(G==="above"?P>=U:P<=U)return{text:N.alertPassed(v,P),buttons:S?[s(h,k.symbol,S,q),O(h)]:$(h,k.symbol)};if(!p&&ee(U,P))return{text:N.alertFar(v,U,P),...Hn({text:N.b.yes,data:x.alertAt(k.symbol,U,S),style:"primary"},{text:N.b.no,data:x.alertFor(k.symbol)})};const _=(f,B,z=1e-9)=>Math.abs(f/B-1)<z,u=h.alerts?.find(f=>f.symbol===k.symbol&&f.when===G&&(_(f.price,U)||_(f.from,P,.005)&&_(f.price,K(g,f.from)))),T=u??{id:Fa(),symbol:k.symbol,when:G,price:U,from:P};return d.update(h.id,f=>{(S||!u)&&Object.assign(T,{then:S,practice:S&&q||void 0}),u||(f.alerts=[...f.alerts??[],T])}),{text:(S?"":N.alertHead)+N.alertSet(N.alertLine(v,G,T.price),P,(T.price/P-1)*100)+(E?N.ofCost(g.pct,G):"")+(S?`

${N.laterSet(S)}`:"")+(g.odd?N.oddWords(g.odd):""),buttons:[[{text:N.b.alerts,data:x.alerts},{text:N.b.menu,data:x.menu}]]}}async function w(h,{side:g,amount:p,share:S,limit:N,...k}){const v=M(h),P=await c(k.token.symbol);if(g==="buy"&&p===void 0&&P!==void 0&&k.price!==void 0&&!k.when&&ee(k.price,P))return{guess:{kind:"buy",token:k.token,spend:String(k.price)}};const{maxPerTrade:E}=h.rules;if(g==="buy"&&E!==null&&Number(p)>E)return{text:v.noOrder+v.overTrade(E,p),buttons:[[{text:v.b.changeLimit,data:x.rules},...O(h)]]};const U=k.when??(N?g==="buy"?"below":"above":void 0);return de(h,{...k,...U&&{when:U}},{then:{side:g,...p!==void 0&&{amount:p},...S!==void 0&&{share:S}}})}function $(h,g){const{b:p}=M(h);if(!b(g))return[O(h)];const S=[h,h.practice].some(N=>N?.positions.some(k=>k.symbol===g));return[[{text:p.buy,data:x.buy(g)},...S?[{text:p.sell,data:x.sell(g)}]:[]]]}function y(h,g,p){const S=M(h),[N,k,v]=[n(h,g.symbol),(p/g.from-1)*100,g.practice===!0];return!g.then||!b(g.symbol)||!o(h).includes(v)?{text:S.alertHit(N,g.price,p,k)+(b(g.symbol)?"":S.untraded),buttons:$(h,g.symbol)}:{text:t(h,v)+S.laterDue(N,g.price,p,k,g.then),buttons:[s(h,g.symbol,g.then,v),[{text:S.b.notNow,data:x.drop}]]}}function L(h,g){d.update(h.id,p=>{p.alerts=p.alerts?.filter(S=>S.id!==g),p.plans=p.plans?.filter(S=>S.id!==g)})}return{alerts:Y,pickAlertLine:F,pickWay:C,setAlert:de,whenThere:w,priceReached:y,drop:L}}function rr(e){let t=[];for(const o of e)if(o.kind==="trade"&&o.paid&&o.got){const n=et(o)==="buy",[s,a]=n?[o.got,o.paid]:[o.paid,o.got];t=It(t,{side:n?"buy":"sell",symbol:s.symbol,amount:s.amount,cash:a.amount})}else o.kind==="in"&&o.got&&o.got.symbol!==Z?t=It(t,{side:"buy",symbol:o.got.symbol,amount:o.got.amount,cash:NaN}):o.kind==="out"&&o.paid&&o.paid.symbol!==Z&&(t=It(t,{side:"sell",symbol:o.paid.symbol,amount:o.paid.amount,cash:0}));return t.filter(o=>o.cost>0)}function Wl(e,t){const o=rr(e).find(n=>n.symbol===t.symbol);return o&&t.amount<=o.amount*(1+1e-6)?o.cost*Math.min(1,t.amount/o.amount):void 0}const Ss=(e,t)=>Math.abs(e-t)<=Math.max(Math.abs(e),Math.abs(t))*1e-6;function Fl(e,t,o,n){const{amount:s,cost:a}=e??{amount:0,cost:0};return o?n===void 0||e?.cost===0?0:a+(t-s)*n:a*Math.min(1,t/s)}function Rl(e,t,o,n){const s=new Map(rr(o).map(a=>[a.symbol,a]));return Object.entries(t).flatMap(([a,r])=>{if(a===Z||!(r>0))return[];const i=e.find(b=>b.symbol===a),c=s.get(a),l=i?.amount??0,d=r>l&&!Ss(r,l);return[{symbol:a,amount:r,cost:c&&Ss(c.amount,r)?c.cost:Fl(i,r,d,n(a)),alerted:!d&&i?.alerted===!0,cheered:!d&&i?.cheered===!0}]})}const so=6e4,Hl=20,Yl=864e5,ql=10*6e4,ir={handed:10*6e4,going:10*6e4,unknown:30*6e4,done:30*6e4};function _l(e){const t=new Set(e.filter(o=>ir[o.state]===void 0).slice(0,Math.max(0,e.length-Hl)));return e.filter(o=>!t.has(o))}const zl={handed:[],going:["handed","lost"],unknown:["handed","going"],done:["handed","going","unknown","lost","failed"],failed:["handed","going","unknown"]},Kl={handed:"handed",going:"sent",unknown:"unknown",lost:"failed",failed:"failed",done:"filled",seen:"filled"},Yo=({paid:e,leaves:t})=>e&&{symbol:e.symbol,amount:t??e.amount},Gl=(e,t)=>e?.symbol===t?.symbol&&Math.abs((e?.amount??0)-(t?.amount??0))<=(e?.amount??0)*1e-4,ao=(e,t)=>({kind:e.paid?e.got?"trade":"out":"in",at:t?.at??e.at,paid:e.paid,got:t?.got&&!(e.got&&rt(t.got.symbol))?t.got:e.got,hash:e.hash,...t?.pieces&&{pieces:t.pieces},...e.unasked&&e.paid?{withFee:!0}:{},...e.open!==void 0?{open:e.open}:!e.paid&&!e.unasked?{open:!0}:{}}),cr=e=>(e.going??[]).filter(t=>t.state==="done").map(t=>ao(t)),Ot=e=>jn([...e.trail??[],...cr(e)]),Vl=e=>t=>(t===Z?e.cash:e.positions.find(o=>o.symbol===t)?.amount??0)+Ln(cr(e))(t);function Ql({chain:e,clock:t,countBuy:o,store:n}){const s=($,y)=>!!$&&!!y&&rt($.symbol)&&!e.tokens.some(L=>L.symbol===y.symbol),a=($,y)=>Gl($,y)||s($,y),r=($,y)=>$.hash&&y.hash?$.hash===y.hash:$.at>=y.at-so&&$.at<=y.at+Yl&&a($.paid,Yo(y))&&a($.got,y.got),i=$=>$==="done"||$==="seen",c=$=>$===void 0||$==="lost"||$==="failed"?0:1;function l($,y,L,h){y.paid&&y.got&&(y.paid.symbol===Z&&o($,(c(L)-c(h))*y.paid.amount,y.at),i(L)!==i(h)&&n.count("trades",i(L)?1:-1)),y.state=L,y.since=t(),$.going?.includes(y)||($.going=_l([...$.going??[],y])),y.order&&n.updateOrder(y.order,g=>{g.status=Kl[L],y.hash&&(g.txHash=y.hash)})}function d($,y,L){y.hash=L.hash,l($,y,"seen",$.going?.includes(y)?y.state:void 0);const h=ao(y,L);return $.trail=Gt($.trail,h),h}function b($,y){const L=$.trail?.find(h=>h.hash===y.hash);return L&&{...L,paid:Yo(y)}}function O($,y,L,h,g){y.unasked?(l($,y,"failed","seen"),$.going=$.going?.filter(p=>p!==y)):(l($,y,L,"seen"),y.hash=void 0,y.missed=h.missed),d($,h,g)}function M($,{state:y,...L}){const h=$.going?.find(E=>E.id===L.id);if(h?.state==="seen"&&y==="failed")return Y($,h);if(h&&!zl[y].includes(h.state))return;const g=Object.fromEntries(Object.entries(L).filter(([,E])=>E!==void 0)),p=h?.state,S=E=>Object.assign(E,g,h&&{at:h.at}),N=S({since:0,state:y,...h}),k=N.hash?$.trail?.find(E=>E.hash===N.hash):void 0,v=E=>E.unasked&&!h&&y!=="handed"&&y!=="failed"&&r(ao(E),N),P=$.going?.find(E=>E!==h&&(k?E.hash===N.hash:v(E)));if(!(k&&!P))return n.update($.id,E=>{const U=h&&E.going?.find(q=>q===h),G=U?S(U):N;P?O(E,P,"unknown",G,b(E,P)??ao(P)):l(E,G,y,p)}),P?void 0:p??"new"}function Y($,y){const L=b($,y),h=L&&C($,L);if(!(!h||h.state==="failed"))return n.update($.id,g=>O(g,y,"failed",h,L)),"seen"}function F($,y){const L=$.going?.find(h=>h.id===y&&h.state==="handed");if(L)return n.update($.id,h=>{l(h,L,"failed","handed"),h.going=h.going?.filter(g=>g!==L)}),L}function C($,y){const L=h=>h.hash?2:h.state==="failed"?0:1;return($.going??[]).filter(h=>h.state!=="seen"&&r(y,h)).sort((h,g)=>L(h)-L(g)).at(-1)}function K($,y,L){const h=Yo(L);if(!h)return!1;const g=L.state!=="seen"&&L.state!=="failed"&&t()-y.at<ql&&(C($,y)??L)===L,p=r({...y,paid:h,got:y.got??L.got},L);if(!y.paid)return p||g&&!L.got&&y.got?.symbol===h.symbol&&y.at>=L.at-so;const S=!!L.got&&!y.got&&y.paid.amount>=h.amount*(1-1e-4),N=y.paid.amount>h.amount*(1+1e-4);return p&&g&&y.paid.symbol===h.symbol&&(S||N)}const R=($,y)=>xa($.trail??[],y).some(L=>($.going??[]).some(h=>K($,L,h)));function ee($,y,L){const h=L?.state;let g=y;return n.update($.id,p=>{p.going=p.going?.filter(S=>!(S.unasked&&S.hash===y.hash)),g=d(p,L??{id:y.hash??String(y.at),at:y.at,paid:y.paid,got:y.got,unasked:!0,state:"seen",since:0},y)}),{from:h,step:g}}function de($){const y=($.going??[]).flatMap(h=>{const g=ir[h.state];return g!==void 0&&t()-h.since>g?[{g:h,from:h.state,minutes:g/6e4}]:[]});if(!y.length)return[];const L=y.filter(({g:h,from:g})=>g!=="done"&&!h.missed);return n.update($.id,h=>{for(const{g,from:p}of y)l(h,g,"lost",p);h.going?.forEach(g=>L.some(({g:p})=>p===g)&&(g.missed=!0))}),L}return{hear:M,drop:F,announced:C,halfShown:R,see:ee,giveUp:de,movingIn:$=>($.going??[]).some(y=>!y.paid&&(Oo(y.state)||t()-y.since<so))}}const Jl=15e3,Xl=2*6e4;function Zl(e,{done:t,receiptButtons:o},n){const{clock:s,coin:a,hasAccount:r,pricesOf:i,screen:c,some:l,store:d,words:b}=e,O=w=>[{text:b(w).b.menu,data:je(x.menu)}];function M(w,$,y,L,h,g=$.paid){const p=b(w),[S,N]=[$.paid,$.got];if($.kind==="in"){const P=w.positions.some(E=>E.symbol===N.symbol&&E.cost>0);return N.symbol!==Z?{text:p.arrivedCoin(l(w,N),rt(N.symbol)?"nothing":P?"price":"name"),buttons:[O(w)],quiet:!0}:{text:p.arrived(N.amount,w.cash,L,y),buttons:[[{text:p.b.waitCrowd,data:je(x.wait()),style:"primary"}],[{text:p.b.buy,data:je(x.buy())}]]}}const k=c();if($.kind==="out")return y?{text:p.sentOut(l(w,S),$.open===!0),buttons:[O(w)],quiet:!0}:{text:p.leftUnasked(l(w,S),d.wasOff($.at)),buttons:[...k?[[{text:p.b.wallet,webApp:k,style:"primary"}]]:[],[{text:p.b.wasMe,data:je(x.wasMe)}]],quiet:!1};const v=et($);return v==="sell"&&N.symbol!==Z?{text:p.swapped({paid:l(w,S),got:l(w,N)},d.wasOff($.at)),buttons:o(w,$.hash,!0),quiet:!1}:t(w,v,(v==="buy"?N:S).symbol,S.amount,N.amount,{first:L,hash:$.hash,cost:Wl(h,g??S),elsewhere:y?void 0:d.wasOff($.at)?"off":"unheard"})}function Y(w,$){const y=b(w).step;return $.paid?$.got?$.paid.symbol===Z?y.buying(a(w,$.got.symbol)):y.selling(a(w,$.paid.symbol)):y.sending(l(w,$.paid)):y.adding(l(w,$.got))}const F=(w,$)=>w?.order&&$==="handed"?{replaces:w.order}:{};function C(w,$){const y=n.announced(w,$),L=s()-$.at;return y?{g:y,wait:(y.state==="handed"||y.state==="going")&&!y.order&&$.kind!=="in"&&L<Jl}:{wait:L<Xl&&!($.kind==="in"&&!d.awaits(w.id))}}function K(w,$){const y=xa(w.trail??[],$),L=y.filter(h=>h.at<w.account.createdAt-so&&!n.announced(w,h));return L.length&&d.update(w.id,h=>h.trail=Gt(h.trail,...L)),y.filter(h=>!L.includes(h)).flatMap(h=>{const{g,wait:p}=C(w,h);if(p)return[];const S=Ot(w),N=h.kind==="in"?!(w.trail??[]).some(P=>P.kind==="in"):!at(S),{from:k,step:v}=n.see(w,h,g);return g&&h.kind==="in"&&d.update(w.id,P=>P.waitingTold=void 0),k==="done"&&h.kind!=="in"?[]:[{...M(w,v,g!==void 0,N,$.slice(0,$.indexOf(h)),h.paid),...F(g,k),happened:h.at}]})}async function R(w,$,y){const L=d.has(w)?d.user(w):void 0;if(!L||!r(L))return[];const h=L.account.payAddress,g=(E,U)=>E.positions.find(G=>G.symbol===U)?.amount??0,p=await i(Object.entries($).flatMap(([E,U])=>E!==Z&&U>g(L,E)?[E]:[]));if(!d.has(w))return[];const S=d.user(w);if(!r(S)||S.account.payAddress!==h)return[];const N=$[Z]??0,k=Rl(S.positions,$,y,E=>p[E]);(S.syncedAt===void 0||S.cash!==N||JSON.stringify(S.positions)!==JSON.stringify(k))&&d.update(w,E=>Object.assign(E,{cash:N,positions:k})),d.touch(w,E=>E.syncedAt=s());const v=b(S),P=K(S,y);for(const{g:E,from:U,minutes:G}of n.giveUp(S))P.push({text:v.lost(Y(S,E),G,!!E.paid&&!E.got),buttons:[[{text:v.b.balance,data:je(x.balance)},...O(S)]],...F(E,U)});return P}function ee(w,$){if(!d.has(w))return[];const y=d.user(w);if(!r(y)||n.movingIn(y))return[];const[L,h]=[$.toFixed(4),y.account.depositAddress];if(y.waitingTold===L)return[];const g=()=>void d.update(w,N=>{N.account?.depositAddress===h&&(N.waitingTold=L)});if($<.01)return g(),[];const p=b(y),S=c({place:"deposit"});return[{userId:w,about:"deposit",told:g,reply:{text:p.waiting($),buttons:S?[[{text:p.b.moveIn,webApp:S,style:"success"}]]:void 0}}]}return{onBalances:R,onDepositWaiting:ee,lacks:(w,$)=>n.halfShown(d.user(w),$)}}const ed=["PEPE","TSLAB","WBNB","NVDAB","FLOKI","XAUM","ETH","QQQB"],td=.001;function od(e){const{bookTag:t,chain:o,coin:n,lang:s,money:a,practising:r,priceOf:i,pricesOf:c,ready:l,roomFor:d,screen:b,spentToday:O,toDeposit:M,tokenOf:Y,toMenu:F,tradeButton:C,unread:K,words:R}=e;function ee(p){const{b:S,list:N}=R(p),k=v=>Wt(o,v,s(p)).map(P=>`${P.emoji} ${Q(ge(P)).replaceAll(" "," ")}`).join("  ");return{text:N(k("meme"),k("stock"),k("coin")),buttons:l(p)?[[{text:S.buy,data:x.buy()},{text:S.menu,data:x.menu}]]:[F(p)]}}function de(p,S){const N=R(p),{purpose:k,shelf:v,spend:P,time:E}=S,U=en.find(T=>T===v),G=U?Wt(o,U,s(p)):ed.filter(T=>Y(T)).map(T=>n(p,T)),q={meme:N.b.memes,stock:N.b.stocks,coin:N.b.coins},_={...P&&{spend:P},...E&&{time:E}},u=T=>k==="plan"?x.planFor(T,r(p),_):k==="alert"?x.alertFor(T):P?x.buyFor(T,P,r(p)):x.buy(T);return{text:t(p,r(p))+(k==="buy"?N.pickCoin(P===void 0?void 0:Number(P)):k==="alert"?N.pickAlertCoin:N.pickPlanCoin),buttons:[...Lc(G.map(T=>({text:`${T.emoji} ${ge(T)}`,data:u(T.symbol)})),2),en.map(T=>({text:T===v?`✓ ${q[T]}`:q[T],data:x.pick(k,{shelf:T,..._})})),[U?{text:N.b.back,data:x.pick(k,_)}:{text:N.b.menu,data:{buy:x.menu,alert:x.alerts,plan:x.plans}[k]}]],asks:{purpose:k,..._}}}async function w(p,{symbol:S}){const N=R(p),k=r(p),v=a(p,k).positions.some(U=>U.symbol===S),P=await i(S),E=e.o.prices.chartOf?.(S);return{text:t(p,k)+N.aboutCoin(n(p,S),P)+(E?`

${N.chartNote}`:""),buttons:[[{text:N.b.buy,data:x.buy(S)},...v?[{text:N.b.sell,data:x.sell(S)}]:[],{text:N.b.newAlert,data:x.alertFor(S)}],...E?[[{text:N.b.chart,url:E}]]:[],F(p)]}}async function $(p,S,N){const k=R(p),v=r(p),P=K(p,v,x.buy(S.symbol));if(P)return P;const E=d(p,v),U=V=>V.filter(m=>m<=E),G=U(jt).length?U(jt):U([1,2,3]),q=a(p,v),{maxPerDay:_}=p.rules,u=G.length===0&&_!==null&&q.cash>=1,T=u?{text:k.b.changeLimit,data:x.rules}:v?{text:k.b.topUp,data:x.practice("top")}:M(p),[f,B]=[n(p,S.symbol),await i(S.symbol)],z=N&&B?Math.round(N*B*100)/100:0;return{text:t(p,v)+(u?k.dayUsedUp(f,B,_,O(p,q)):k.pickAmount(f,B,q.cash,z>0?k.soMany(f,N,z):"")),buttons:[...z>=1&&z<=E?[[C(`${Ye(N)} ${f.short} ≈ ${Ce(z)} ${Z}`,S.symbol,{side:"buy",amount:z},v)]]:[],G.length?G.map(V=>C(`${V} ${Z}`,S.symbol,{side:"buy",amount:V},v)):[T],[{text:k.b.back,data:x.pick("buy")},{text:k.b.alertMe,data:x.alertFor(S.symbol)}]],asks:{purpose:"buy",token:S}}}async function y(p,S){const N=R(p),k=r(p),v=K(p,k,x.sell());if(v)return v;const P=a(p,k).positions,E=P.filter(_=>Y(_.symbol));if(E.length===0){const _=P.length?b():void 0;return{text:t(p,k)+(P.length?N.noneTraded:N.nothingToSell),buttons:_?[[{text:N.b.wallet,webApp:_}],F(p)]:[[{text:N.b.buy,data:x.buy()},{text:N.b.menu,data:x.menu}]]}}const U=await c(E.map(_=>_.symbol)),G=_=>(U[_.symbol]??0)*_.amount,q=[...E].sort((_,u)=>G(u)-G(_)).map(_=>{const u=n(p,_.symbol),T=`${u.emoji} ${ge(u)}  ${U[_.symbol]===void 0?Ye(_.amount):`${Ce(G(_))} ${Z}`}`;return[S?L(T,_.symbol,S,k):{text:T,data:x.sell(_.symbol)}]});return{text:t(p,k)+N.pickSell(S),buttons:[...q,F(p)],asks:{purpose:"sell",...S&&{fraction:S}}}}const L=(p,S,N,k)=>C(p,S,{side:"sell",share:xo(N)},k);async function h(p,S,{many:N,worth:k}={}){const v=R(p),P=r(p),E=n(p,S.symbol),U=K(p,P,x.sell(S.symbol));if(U)return U;const G=a(p,P).positions.find(T=>T.symbol===S.symbol);if(!G)return{text:t(p,P)+v.notHeld(E),buttons:[[{text:v.b.balance,data:x.balance},{text:v.b.menu,data:x.menu}]]};const q=await i(S.symbol),_=N?N/G.amount:k&&q?k/(G.amount*q):void 0,u=N?`${Ye(N)} ${E.short}`:`${Ce(k??0)} ${Z}`;return{text:t(p,P)+v.pickShare(E,G.amount,q===void 0?void 0:G.amount*q,_===void 0?"":v.soMuch(u,_)),buttons:[..._&&_>=td&&_<=1?[[L(`${Rt(_)}% ≈ ${u}`,S.symbol,_,P)]]:[],[25,50].map(T=>L(`${T}%`,S.symbol,T/100,P)),[L(v.b.most,S.symbol,Lt,P),L(v.b.all,S.symbol,1,P)],[{text:v.b.back,data:x.sell()}]],asks:{purpose:"sell",token:S}}}function g(p,S,N,k=!1){const v=R(p),P=r(p),E=n(p,S.token.symbol),[U,G]=S.kind==="buy"?[v.wish.buy(E,Number(S.spend)),x.buyFor(E.symbol,S.spend,P)]:S.kind==="sell"?[v.wish.sell(E,S.fraction),x.sellShare(E.symbol,xo(S.fraction),P)]:[v.planLine(E,Number(S.spend),v.when(S.time)),x.planFor(E.symbol,P,{spend:S.spend,time:S.time})];return{text:t(p,P)+v.unsure(U)+(N.length?v.oddWords(N):"")+(k?v.readByClaude:""),...Hn({text:v.b.yes,data:G,style:"primary"},{text:v.b.no,data:x.drop})}}return{list:ee,about:w,pickCoin:de,pickAmount:$,pickHolding:y,pickShare:h,confirm:g}}const lr=["screen","order","plan","buy","amount","sell","share","practice"];new Set(lr);function nd({place:e,order:t,offer:o,practice:n}={}){const{amount:s,share:a,...r}=o??{},i={screen:e,order:t,...r,amount:s===void 0?void 0:ho(s),share:a?.toString(),practice:n?"1":void 0},c=String(new URLSearchParams(lr.flatMap(l=>i[l]===void 0?[]:[[l,i[l]]])));return c&&`?${c}`}const sd=15*6e4,dr=10*6e4,ad=2*864e5;function rd(e){const{store:t,sealer:o,chain:n,prices:s,mode:a}=e,r=e.appUrl?.replace(/\/$/,""),i=e.now??Date.now,c=e.random??Math.random,l=f=>f.lang??"en",d=f=>Eo[l(f)],b=f=>f.tz??ss(l(f)),O=f=>f.tz??(l(f)==="ko"?ss("ko"):void 0),M=(f,B)=>jc(B,O(f),l(f),i()),Y=(f,B)=>_e(B,l(f),n.tokens.find(z=>z.symbol===B)),F=(f,B)=>Io(B.amount,Y(f,B.symbol)),C=f=>ua(n).find(B=>B.symbol===f&&B.symbol!==Z),K=(f,B)=>{const z=!C(B)&&n.tokens.find(V=>V.symbol===B&&V.symbol!==Z);return{text:z?d(f).notTradable(Y(f,z.symbol).short):d(f).oldButton,buttons:[S(f)]}},R=f=>r?`${r}/${nd(f)}`:void 0,ee=f=>a==="live"&&!!f.account?.payAddress,de=f=>!!f.practice&&(f.practising===!0||a==="practice"),w=f=>de(f)||ee(f),$=(f,B)=>B?f.practice:f,y=(f,B)=>B?d(f).practiceTag:"",L=async f=>f.length?s.prices(f).catch(()=>({})):{},h=async f=>(await L([f]))[f],g=(f,B)=>{const z=s.noneSince?.(f);return z!==void 0&&i()-z>=B?z:void 0},p=(f,B)=>{const z=g(B,dr);return d(f).noPrice(Y(f,B),z===void 0?void 0:M(f,z))},S=f=>[{text:d(f).b.menu,data:x.menu}],N=(f,B,z)=>B||f.syncedAt?void 0:{text:d(f).balanceUnread,buttons:[[{text:d(f).b.again,data:z}],S(f)]},k=f=>({text:d(f).b.add,webApp:R({place:"deposit"})}),v=f=>({text:d(f).b.out,webApp:R({place:"withdraw"})});function P(f,B,{side:z,amount:V,share:m},I){const D=R({offer:z==="buy"?{buy:B,amount:V}:{sell:B,share:m},practice:I});return D?{text:f,webApp:D}:{text:f,data:z==="buy"?x.buyFor(B,ho(V),I):x.sellShare(B,m,I)}}function E(f,B,z,V){const{b:m}=d(f),{side:I,amount:D,share:j}=z,X=(te,oe)=>P(te,B,{side:I,share:oe},V);return I==="sell"?j===void 0?[X(m.sellAll,100),X(m.sellHalf,50)]:[{...X(r?m.approveOnPhone:m.sell,j),style:"success"}]:D===void 0?[{text:m.buy,data:x.buy(B)}]:[{...P(r?m.approveOnPhone:m.buyNow,B,z,V),style:"success"}]}function U(f,B){const z=Cl(b(f),i());return B.spent.reduce((V,m)=>m.at>=z?V+m.amount:V,0)}function G(f,B){const{maxPerTrade:z,maxPerDay:V}=f.rules,m=$(f,B);return Math.min(m.cash,z??1/0,V===null?1/0:V-U(f,m))}function q(f,B){const{cash:z}=$(f,B);return Math.min(Po(G(f,B),!1,!0),ta(z,!1,z))}function _(f,B,z=i()){const V=z-z%sd,m=(f.spent.find(D=>D.at===V)?.amount??0)+B,I=f.spent.filter(D=>D.at!==V&&i()-D.at<ad);f.spent=m>0?[...I,{at:V,amount:m}]:I}return{o:e,store:t,sealer:o,chain:n,mode:a,appUrl:r,clock:i,random:c,lang:l,words:d,zone:b,knownZone:O,moment:M,coin:Y,some:F,tokenOf:C,leadsNowhere:K,screen:R,hasAccount:ee,practising:de,hasBook:(f,B)=>B?f.practice!==void 0:ee(f),books:f=>[...ee(f)?[!1]:[],...de(f)?[!0]:[]],ready:w,money:$,bookTag:y,pricesOf:L,priceOf:h,unpricedSince:g,noPrice:p,toMenu:S,laterButtons:E,tradeButton:P,unread:N,toDeposit:k,toSend:v,spentToday:U,roomFor:G,mostFor:q,countBuy:_}}const hr=(e,t)=>t?(e/t-1)*100:void 0;function id(e,{allTheSame:t}){const{bookTag:o,some:n,words:s}=e;function a(i,c,l,d,b,O){const M=s(i),Y=O.fee!==void 0,F=n(i,{symbol:l,amount:c==="buy"?b:d}),C=n(i,{symbol:Z,amount:c==="buy"?d:b}),K=c==="buy"?{paid:C,got:F}:{paid:F,got:C},R=`${M.done(c)}
${M.receipt(K,hr(b,O.cost))}${Y?M.cashLeft(n(i,{symbol:c==="buy"?Z:l,amount:O.fee}),i.practice.cash):""}${M.inPublic(Y,O.first,t(i,Y,d,b))}${c==="buy"&&O.first?M.watched(i.rules.stopLossPct,i.rules.takeProfitPct):""}`;return{text:o(i,Y)+(O.elsewhere?M.elsewhere(c,K,O.elsewhere==="off"):R)+(O.hash&&O.first?`

${M.recordNote}`:""),buttons:r(i,O.hash,!!O.elsewhere,c==="buy"&&!O.elsewhere?l:void 0),...O.elsewhere&&{quiet:!1}}}function r(i,c,l=!1,d){const{b}=s(i);return[...l?[[{text:b.notMe,data:je(x.notMe)}]]:[],[{text:b.eye,data:je(x.eye)},...c?[{text:b.publicRecord,url:ka(c)}]:[]],[...d?[{text:b.sell,data:je(x.sell(d))}]:[],{text:b.menu,data:je(x.menu)}]]}return{done:a,receiptButtons:r}}class yn extends Error{}const qo=100,_n=.026,cd=e=>ur({cash:0,positions:[],trail:[]},e);function ur(e,t){return{...e,cash:e.cash+qo,given:(e.given??0)+qo,trail:Gt(e.trail,{kind:"in",at:t,got:{symbol:Z,amount:qo}})}}const Ts=864e5;function ld(e,t,o){const n=s=>({...s,at:s.at-Ts});return{...e,trail:e.trail?.map(n),guests:[...(e.guests??[]).map(n),{at:o-Ts/2,amount:t}].slice(-20)}}function dd(e){const t=Na(e);return t?.symbol===Z?t.amount:void 0}const pr=(e,t)=>t===Z?e.cash:e.positions.find(o=>o.symbol===t)?.amount??0,mr=e=>_n/e;function fr(e,t,o){if(!(t>0)||!(o>=0)||t>e*(1+1e-9))throw new yn("not-enough");const n=Math.min(t,e-o);if(!(n>0))throw new yn("not-enough");return n}function br(e,t,o,n,s,a){const r=t==="buy"?Z:o,i=mr(t==="buy"?1:s),c=fr(pr(e,r),n,i),l=t==="buy"?c/s:c*s,d=c+i,b=t==="sell"?e.positions.find(O=>O.symbol===o):void 0;return{paid:c,fee:i,received:l,book:{...e,cash:t==="buy"?Math.max(0,e.cash-d):e.cash+l,positions:It(e.positions,t==="buy"?{side:t,symbol:o,amount:l,cash:d}:{side:t,symbol:o,amount:d,cash:l}),trail:Gt(e.trail,{kind:"trade",at:a,paid:{symbol:r,amount:c},got:{symbol:t==="buy"?o:Z,amount:l},...b&&{cost:b.cost*Math.min(1,d/b.amount)}})}}}function hd(e,t,o,n,s,a=1){const r=mr(a),i=fr(pr(e,t),o,r),c=i+r;return{...e,cash:t===Z?Math.max(0,e.cash-c):e.cash,positions:t===Z?e.positions:It(e.positions,{side:"sell",symbol:t,amount:c,cash:0}),trail:Gt(e.trail,{kind:"out",at:s,paid:{symbol:t,amount:i},open:n})}}const ud=5,pd=12*36e5,md=864e5,yr=6*864e5;function fd(e){const{bookTag:t,clock:o,coin:n,hasAccount:s,laterButtons:a,moment:r,money:i,o:c,practising:l,random:d,screen:b,some:O,store:M,toDeposit:Y,tokenOf:F,toMenu:C,unread:K,words:R}=e,ee=(u,T)=>T?u.practice?.trail??[]:s(u)?Ot(u):[],de=(u,T)=>({marks:c.crowd?.marks,practice:T,guests:T?u.practice?.guests:void 0,have:Vl(u)}),w=(u,T,f,B=ee(u,T))=>Sc(B,o(),{...de(u,T),plan:f}),$=(u,T)=>vc(ee(u,T),o(),de(u,T),i(u,T).cash),y=u=>c.lookUp&&!l(u)&&s(u)?at(Ot(u))?.hash:void 0;function L(u){const T=R(u),f=T.eye,B=l(u),z=s(u)?K(u,B,"eye"):void 0;if(z)return z;const V=ee(u,B),m=w(u,B,void 0,V),I=V.filter(ot),D=new Set([I.findLast(he=>he.kind==="in"),...(m?.way??[]).flatMap(he=>[he.later,he.earlier])]),j=I.filter((he,Ie)=>Ie>=I.length-ud||D.has(he)).reverse(),X=B?0:Number(u.waitingTold??0),te=he=>he?O(u,he):"?",oe=he=>{const Ie=m?.clues.get(he),ze=!B&&Sa(he),wt=he.kind==="in"?f.in(te(he.got),ze):he.kind==="out"?f.out(te(he.paid),ze):f.trade({paid:te(he.paid),got:te(he.got)},he.withFee===!0),Qt=[...ze?[f.onlyIf[he.kind]]:[],...Ie?[f.clue(Ie)]:[]];return f.line(r(u,he.at),wt+(Qt.length?` <i>(${Qt.join(", ")})</i>`:""))},ce=[...X>=.01?[f.line(f.now,f.atAddress(X))]:[],...j.map(oe),...I.length>j.length?[f.left(I.length-j.length)]:[]],ye=t(u,B)+f.title;if(!ce.length)return{text:`${ye}

${f.nothing}`,buttons:[[Y(u)],C(u)]};const ve=b({place:"eye"}),A=m?.about==="now"?$(u,B):[],W=!B&&m&&m.level!=="hard"&&m.way.some(he=>he.earlier.kind==="in")?f.from:"",[H,...J]=A.length?[...f.upTo(Ia(A)),f.sofar(A,m),W]:m?[f.done[m.about==="payment"?"payment":"trade"][m.level],f.why(m),W,m.more?f.more(m.more):""]:[],le=H&&`<b>${H}</b>
${J.filter(Boolean).join(" ")}
${f.estimate}

`,me=B&&A.length?h(u):void 0,we=[...y(u)?[{text:T.b.search,data:x.search}]:[],...ve?[{text:T.b.eyeOnPhone,webApp:ve}]:[]];return{text:`${ye}

${le||""}<b>${B?f.couldFind:f.canFind}</b>${ce.join("")}${f.hidden}${B?f.practice:""}${m&&m.level!=="hard"?`
${f.better}`:""}`,buttons:[...B?me?[[{text:T.b.joins(me),data:x.othersJoin(),style:"primary"}]]:[]:u.waitForCrowd?[[{text:T.b.stopWaiting,data:x.stopWaiting}]]:G(u)?[[{text:T.b.waitCrowd,data:x.wait(),style:"primary"}]]:[],...we.length?[we]:[],C(u)]}}function h(u){const T=$(u,!0);return Xt(T,jt[1])??Xt(T)}async function g(u){const T=y(u);if(!T)return;const f=await Ha(12e3,c.lookUp(T,[u.account.depositAddress]));return f===void 0?void 0:{hash:T,found:f}}async function p(u){const T=R(u),f=await g(u);return{text:f?T.search.result(f.found):T.search.silent,buttons:[[f?{text:T.b.publicRecord,url:ka(f.hash)}:{text:T.b.again,data:x.search}],[{text:T.b.back,data:x.eye}]]}}function S(u,{side:T,symbol:f,sellAmount:B,expected:z,practice:V=!1}){const[m,I]=T==="buy"?[Z,f]:[f,Z],[D,j]=[Number(B),Number(z)],{cash:X,positions:te}=i(u,V),ce=(T==="buy"?X:te.find(we=>we.symbol===f)?.amount??D)-_n*(T==="buy"?1:D/j),[ye,ve]=[{symbol:m,amount:ce>0?Math.min(D,ce):D},{symbol:I,amount:j}],A=w(u,V,{kind:"trade",paid:ye,got:ve});if(!A.way.length&&!A.twin)return;const W=R(u).eye,[H,J]=W.short(A),{less:le,wait:me=!1}=$c(A,T==="buy"?$(u,V):[]);return{text:`

👁️ ${V?`${W.unreal(A)} `:""}<b>${H}</b>${J&&` ${J}`}`,less:le,wait:me&&!V&&!u.waitForCrowd,join:me&&V&&dd(A)!==void 0}}function N(u,T,f,B){const z=w(u,T);if(z?.about!=="trade"||z.level==="hard"||!z.way.length||z.asked.paid?.amount!==f||z.asked.got?.amount!==B)return"";const V=R(u).eye,[m]=V.short(z);return`
${T?`${V.unreal(z)} <b>${m}</b>`:`<b>${V.but(m)}</b>`}`}function k(u,T=Xt($(u,!1))??Dt[0],f){const{b:B,waitCrowdSet:z}=R(u),V=P(u,T),m=E(V)>=jo||void 0;M.update(u.id,D=>Object.assign(D,{waitForCrowd:!0,waitSum:T,waitLonger:m,putOff:f,visitedAt:D.visitedAt??o()}));const I=U(u,V,m?Se:jo);return{text:z(T,I,!!f,I===void 0||I*864e5>yr),buttons:[[{text:B.stopWaiting,data:x.stopWaiting}],C(u)]}}function v(u){const{b:T,notWaiting:f}=R(u);return M.update(u.id,B=>B.waitForCrowd=B.waitLonger=B.waitSum=B.putOff=void 0),{text:f,buttons:[[{text:T.eye,data:x.eye},...C(u)]]}}const P=(u,T=u.waitSum??Dt[0])=>w(u,!1,{kind:"trade",paid:{symbol:Z,amount:T}}),E=u=>u.others??0,U=(u,T,f)=>kc(T,c.crowd?.marks,Ot(u),f),G=u=>s(u)&&Xt($(u,!1))!==void 0,q=new Map;M.whenLeaving(u=>q.delete(u));function _(u){if(!c.crowd?.marks){const m=c.crowd?.countedAt??o();return o()-m<md||q.get(u.id)===m?void 0:{reply:{text:R(u).noCount(r(u,m)),buttons:[[{text:R(u).b.stopWaiting,data:x.stopWaiting}],C(u)],quiet:!0},told:()=>void q.set(u.id,m)}}const T=P(u),{others:f}=T;if(T.level==="easy"||Number(f)<(u.waitLonger?Se:jo)){u.waitForCrowd!==!0&&M.update(u.id,m=>m.waitForCrowd=!0);return}if(f===void 0||(u.waitForCrowd===!0&&M.update(u.id,m=>m.waitForCrowd=o()+Math.floor(d()*pd)),Number(u.waitForCrowd)>o()))return;const B=R(u),z=T.level==="hard"?"well":T.waited==="hard"?"better":"hint",V=u.putOff&&F(u.putOff.symbol)?u.putOff:void 0;return{reply:{text:B.goodMoment(T.asked.paid.amount,f,z,U(u,T,Se),V&&`${Q(ge(n(u,V.symbol)))}, ${B.later(V)}`),buttons:[V?a(u,V.symbol,V,!1).map(m=>({...m,text:B.b.putOff})):[{text:B.b.buy,data:x.buy()},{text:B.b.eye,data:x.eye}],...z==="better"?[[{text:B.b.waitMore,data:x.waitOn}]]:[]],quiet:!0},told:m=>m.waitForCrowd=void 0}}return{eye:L,sumToJoin:h,ahead:S,allTheSame:N,search:g,searched:p,waitForCrowd:k,stopWaiting:v,betterMoment:_}}class _o{constructor(t,o=Date.now){this.ms=t,this.now=o}kept=new Map;of(t){const o=this.kept.get(t);return o&&this.now()-o.at<=this.ms?o.what:void 0}note(t,o){this.kept.delete(t),this.kept.set(t,{at:this.now(),what:o});for(const[n,{at:s}]of this.kept){if(this.now()-s<=this.ms)break;this.kept.delete(n)}}drop(t){this.kept.delete(t)}}class Ps{constructor(t,o,n=Date.now){this.burst=t,this.perMs=o,this.now=n}left=new Map;take(t){const o=this.now();for(const[r,{at:i}]of this.left){if(o-i<this.perMs)break;this.left.delete(r)}const n=this.left.get(t)??{n:this.burst,at:o},s=Math.min(this.burst,n.n+Math.max(0,o-n.at)/this.perMs*this.burst),a=s>=1;return this.left.delete(t),this.left.set(t,{n:a?s-1:s,at:o}),a}}const bd=10*6e4;function yd(e,{pickCoin:t}){const{bookTag:o,chain:n,clock:s,coin:a,hasAccount:r,lang:i,appUrl:c,mode:l,money:d,o:b,practising:O,pricesOf:M,ready:Y,screen:F,store:C,toDeposit:K,toMenu:R,toSend:ee,unread:de,words:w}=e;function $(A,W){C.update(A,H=>H.lang=W)}const y=A=>({text:w(A).b.otherLang,data:x.language(i(A)==="ko"?"en":"ko")});function L(A,W){const{b:H,start:J}=w(A),le=l==="live"?F({place:"create"}):void 0;return{text:W??J(l==="practice",Wt(n,"meme").length,Wt(n,"stock").length),...W===void 0&&c&&{picture:`${c}/hello-${i(A)}.jpg`},buttons:[[{text:H.tryIt,data:x.practice("on"),style:"primary"}],...le?[[{text:H.openReal,webApp:le}]]:[],[y(A)]]}}function h(A,W){return $(A.id,W??(i(A)==="ko"?"en":"ko")),Y(A)?k(A,w(A).languageSet):L(A)}function g(A){const W=C.update(A.id,we=>{we.practising=!0,we.practisingSince=s(),we.practice??={...cd(s()),spent:[]}}),{b:H,practiceOn:J}=w(A),le=t(W,{purpose:"buy"}),me=l==="live"&&r(A)?[{text:H.practiceOff,data:x.practice("off")}]:[];return{...le,text:J(W.practice.cash),buttons:[...le.buttons.slice(0,-1),[{text:H.menu,data:x.menu},...me]]}}function p(A){const W=C.update(A.id,H=>H.practising=!1);return r(W)?k(W,w(A).practiceOff):L(W)}function S(A){if(!O(A))return g(A);const W=C.update(A.id,H=>Object.assign(H.practice,ur(H.practice,s())));return k(W,w(A).practiceToppedUp(W.practice.cash))}const N=(A,W)=>void C.update(A.id,H=>H.practice&&=ld(H.practice,W,s()));function k(A,W=""){const{b:H,menu:J}=w(A),le=O(A),me=F(),we=l==="live"?F({place:"create"}):void 0,he=r(A)?{text:H.practiceOff,data:x.practice("off")}:we?{text:H.openReal,webApp:we}:void 0;return{text:`${o(A,le)}${W?`${W}

`:""}${J}`,buttons:[[{text:H.buy,data:x.buy()},{text:H.sell,data:x.sell()}],[{text:H.balance,data:x.balance},{text:H.eye,data:x.eye}],[{text:H.alerts,data:x.alerts},{text:H.plans,data:x.plans}],le?[{text:H.add,data:x.deposit},{text:H.out,data:x.withdraw}]:[K(A),ee(A)],[...me?[{text:H.wallet,webApp:me}]:[],{text:H.more,data:x.more}],...le&&he?[[he]]:[]]}}function v(A){const{b:W,more:H}=w(A),J=O(A);return{text:H(J),buttons:[[{text:W.settings,data:x.rules},{text:W.help,data:x.help}],[y(A),...J?[]:[{text:W.practiceOn,data:x.practice("on")}]],[{text:W.myData,data:x.forget()}],R(A)]}}function P(A){const W=w(A),H=A.askClaude===!0,J=b.understand?[[{text:H?W.b.claudeOff:W.b.claudeOn,data:H?x.claude("off"):x.claude("on")}]]:[];return{text:W.help(b.understand?W.helpClaude(H):""),buttons:[[{text:W.b.questions,data:x.questions()}],...J,R(A)]}}function E(A){const{asks:W,b:H,questions:J}=w(A);return{text:J,buttons:[...ln(Ka.map(le=>({text:W[le],data:x.questions(le)}))),[{text:H.back,data:x.help}]]}}function U(A,W){const{answers:H,b:J}=w(A),le=O(A),me=F({place:"records",practice:le}),we=Y(A)?W==="private"?[{text:J.eye,data:x.eye}]:W==="wait"?[...r(A)&&!A.waitForCrowd?[{text:J.waitCrowd,data:x.wait()}]:[],{text:J.eye,data:x.eye}]:W==="words"?T(A).flat():W==="stocks"?[{text:J.stocks,data:x.pick("buy",{shelf:"stock"})}]:W==="advice"?[{text:J.tradeList,data:x.tokens},{text:J.newAlert,data:x.pick("alert")}]:W==="history"&&me?[{text:J.history,webApp:me}]:[]:[{text:J.tryIt,data:x.practice("on")}];return{text:H[W],buttons:[...ln(we),[{text:J.moreQuestions,data:x.questions()},...R(A)]]}}function G(A,W){const H=w(A),J=Hn({text:H.b.claudeNow,data:x.claude("now")},{text:H.b.claudeNo,data:x.claude("off")});return{...W,...J,text:W.text+H.claudeAsk,buttons:[...J.buttons,...W.buttons??[]]}}const q=(A,W)=>({text:W==="off"?w(A).claudeOff:w(A).claudeOn(W==="now"),buttons:[R(A)]});function _(A,W,H=[]){const{secret:J}=w(A),le=H.length>0;return{text:J(W,!0,le),wipe:J(W,!1,le),wipeAlso:H,buttons:[...T(A,"primary"),R(A)]}}const u=A=>({text:w(A).maybeWords,buttons:[...T(A),R(A)]});function T(A,W){const H=F();return H?[[{text:w(A).b.wallet,webApp:H,...W&&{style:W}}]]:[]}const f=A=>({text:w(A).askToVisit,buttons:[...T(A,"primary"),R(A)]}),B=A=>({text:w(A).wasMe,buttons:[R(A)]}),z=A=>({text:w(A).notMe,buttons:T(A,"primary")});function V(A,W,H){const J=w(A),le=[{text:J.b.tradeList,data:x.tokens}],me=[[{text:J.b.help,data:x.help},{text:J.b.questions,data:x.questions()}],R(A)];switch(W){case"no-token":return{text:J.noToken(H),buttons:[le]};case"not-tradable":return{text:J.notTradable(H??""),buttons:[le]};case"cash-token":return{text:J.cashToken,buttons:[le]};case"no-amount":return{text:J.noAmount,buttons:[R(A)]};case"one-at-a-time":return{text:J.oneAtATime,buttons:[R(A)]};case"only-usdt":return{text:J.onlyUsdt,buttons:[R(A)]};case"time":return{text:J.onlyTimes,buttons:[[{text:J.b.newPlan,data:x.pick("plan")}]]};case"alone":return{text:J.alone,buttons:[[{text:J.b.newAlert,data:x.pick("alert")},{text:J.b.newPlan,data:x.pick("plan")}]]};case"word":return{text:J.noWord(H??""),buttons:[le,...me]};case"address":{const we=F();return{text:J.noAddress(H??"",!!we),buttons:[le,...we?[[{text:J.b.out,data:x.withdraw}]]:[],R(A)]}}case"link":return{text:J.noLink,buttons:[le,R(A)]};case"unclear":return{text:J.unclear,buttons:me}}}async function m(A){const W=w(A),H=O(A);if(!H){await Ha(6e3,b.refresh?.(A.id));const fe=de(A,H,"bal");if(fe)return fe}const J=d(A,H),le=await M(J.positions.map(fe=>fe.symbol)),me=J.positions.map(fe=>({p:fe,px:le[fe.symbol]})).map(({p:fe,px:Ue})=>({p:fe,value:Ue===void 0?void 0:fe.amount*Ue})).sort((fe,Ue)=>(Ue.value??0)-(fe.value??0)),we=me.reduce((fe,Ue)=>fe+(Ue.value??0),J.cash),he=({p:fe,value:Ue})=>rt(fe.symbol)?W.nameless(a(A,fe.symbol)):W.holding(a(A,fe.symbol),fe.amount,Ue,Ue!==void 0&&fe.cost>0?(Ue/fe.cost-1)*100:void 0),Ie=[W.cashLine(J.cash),...me.map(he)],ze=H?0:Math.round((s()-A.syncedAt)/6e4),wt=H?void 0:A.going?.findLast(fe=>fe.state==="done"&&fe.paid&&fe.got&&s()-fe.since<bd)?.got,Qt=wt&&(wt.symbol===Z?W.soonSold:W.soonBought(a(A,wt.symbol)));return{text:o(A,H)+W.balance(we,Ie,me.some(fe=>fe.value===void 0),ze>2?ze:void 0,Qt),buttons:[[{text:W.b.buy,data:x.buy()},{text:W.b.sell,data:x.sell()}],[{text:W.b.eye,data:x.eye},...R(A)]]}}function I(A){const W=w(A);return O(A)?{text:o(A,!0)+W.depositPractice,buttons:[[{text:W.b.topUp,data:x.practice("top"),style:"primary"}],R(A)]}:{text:W.deposit,buttons:[[{...K(A),text:W.b.openDeposit,style:"primary"}],R(A)]}}function D(A){const W=w(A),H=O(A),J=F({place:"withdraw",practice:H});return{text:o(A,H)+(H?W.withdrawPractice:W.withdraw),buttons:[...J?[[{text:W.b.openSend,webApp:J,style:"primary"}]]:[],R(A)]}}function j(A,W=""){const H=w(A),J=A.rules,le=!A.openly,me=(we,he)=>we===null?H.offWord:`${he}${we}%`;return{text:W+H.settings({trade:H.limit(J.maxPerTrade),day:H.limit(J.maxPerDay),fall:me(J.stopLossPct,"−"),rise:me(J.takeProfitPct,"+"),covered:le}),buttons:[[{text:H.b.perTrade,data:x.rule("maxPerTrade")},{text:H.b.perDay,data:x.rule("maxPerDay")}],[{text:H.b.fall,data:x.rule("stopLossPct")},{text:H.b.rise,data:x.rule("takeProfitPct")}],[le?{text:H.b.uncover,data:x.cover(!1)}:{text:H.b.cover,data:x.cover(!0)}],R(A)]}}function X(A,W){C.update(A.id,H=>H.openly=W?void 0:!0)}function te(A,W){const H=w(A);if(!Object.hasOwn(yo,W))return{text:H.oldButton,buttons:[R(A)]};const J=yo[W],le=W==="maxPerTrade"||W==="maxPerDay",me=Ie=>le?String(Ie):`${W==="stopLossPct"?"−":"+"}${Ie}%`,we=A.rules[W],he=(Ie,ze)=>({text:Ie===we?`✓ ${ze}`:ze,data:x.setRule(W,Ie)});return{text:`${H.ruleAsk[W]}

${H.ruleOwn}`,buttons:[J.map(Ie=>he(Ie,me(Ie))),[he(null,le?H.b.noLimit:H.b.off)],[{text:H.b.back,data:x.rules}]],rule:W}}function oe(A,W,H){return Ua(W,H)?(C.update(A.id,J=>{J.rules[W]=H;for(const le of[...J.positions,...J.practice?.positions??[]])W==="stopLossPct"&&(le.alerted=!1),W==="takeProfitPct"&&(le.cheered=!1)}),!0):!1}function ce(A,W=!1){const{b:H,forgetAsk:J,typedYes:le}=w(A);return{text:`${W?`${le(H.forget)}

`:""}${J}`,buttons:[[{text:H.forget,data:x.forget(!0),style:"danger"}],[{text:H.keep,data:x.menu}]]}}function ye(A){const{forgotten:W}=w(A);return{text:W(C.remove(A.id)),buttons:T(A)}}function ve(A){return r(A)?(C.update(A.id,W=>{W.hadAccount=!0,W.plans=W.plans?.filter(H=>H.practice)}),[{text:w(A).notWatching(C.dropAccount(A.id)),buttons:T(A)}]):[]}return{setLang:$,welcome:L,changeLang:h,startPractice:g,leavePractice:p,addPretendMoney:S,letOthersJoin:N,menu:k,more:v,help:P,questions:E,answer:U,offerClaude:G,claudeSet:q,secretSeen:_,maybeWords:u,askToVisit:f,wasMe:B,notMe:z,unknown:V,balance:m,deposit:I,withdraw:D,settings:j,setCover:X,ruleChoices:te,setRule:oe,askForget:ce,forget:ye,stopWatching:ve}}function wn(e){try{return e()}catch(t){if(t instanceof yn)return;throw t}}function wd(e){const{clock:t,countBuy:o,practising:n,priceOf:s,store:a,tokenOf:r}=e;async function i(l,d,b,O){const M=r(b)&&await s(b),Y=a.user(l);if(!Y.practice||!n(Y))return{error:"not-practising"};if(!r(b))return{error:"not-traded"};if(M===void 0)return{error:"no-price"};const{practice:F}=Y,C=wn(()=>br(F,d,b,O,M,t()));return C?(a.count("practiceTrades"),a.update(l,K=>{K.practice=C.book,d==="buy"&&o(K.practice,O)}),{received:C.received}):{error:"not-enough"}}async function c(l,d,b,O){const M=d===Z?1:await s(d),Y=a.user(l);if(!Y.practice||!n(Y))return{error:"not-practising"};if(M===void 0)return{error:"no-price"};const{practice:F}=Y,C=wn(()=>hd(F,d,b,O,t(),M));return C?(a.update(l,K=>K.practice=C),{ok:!0}):{error:"not-enough"}}return{practiceTrade:i,practiceSend:c}}function wr(e,{side:t,symbol:o,sellAmount:n,practice:s=!1}){if(t==="buy")return{side:t,amount:Number(n)};const a=(s?e.practice:e)?.positions.find(r=>r.symbol===o)?.amount??0;return{side:t,share:xo(Math.min(1,a>0?Number(n)/a:1))}}function Et(e,t){const{side:o,symbol:n,sellAmount:s,practice:a=!1}=t;return o==="buy"?x.buyFor(n,s,a):x.sellShare(n,wr(e,t).share??100,a)}function gd(e,{ahead:t},{done:o}){const{bookTag:n,chain:s,clock:a,coin:r,countBuy:i,hasAccount:c,leadsNowhere:l,appUrl:d,money:b,mostFor:O,noPrice:M,priceOf:Y,roomFor:F,screen:C,spentToday:K,store:R,toDeposit:ee,tokenOf:de,toMenu:w,unread:$,words:y}=e;function L(m,I,D){const j=y(m),X=K(m,b(m,D)),te=ls(m.rules,I,X);return te&&(te.rule==="maxPerTrade"?j.overTrade(te.limit,I):j.overDay(te.limit,X,X+I))}function h(m,I,D,j){const X=y(m),te=L(m,D,j),{cash:oe}=b(m,j);if(!te&&D<=oe)return;const ce=!te||F(m,j)===oe,ye=ce?X.tooLittle(oe,D):te,ve=O(m,j),A=ce?j?{text:X.b.topUp,data:x.practice("top")}:ee(m):{text:X.b.changeLimit,data:x.rules};return{text:n(m,j)+X.noOrder+ye,why:ye,buttons:[...ve>=1?[[{text:X.buyFor(ve),data:x.buyFor(I,ve,j)}]]:[],[A,...w(m)]]}}const g=(m,I,D)=>({reply:{text:n(m,D.practice===!0)+I,buttons:[[{text:y(m).b.again,data:Et(m,D)}],w(m)]}}),p=(m,I,D,j)=>j&&D<=_n?{reply:{text:n(m,j)+y(m).crumb(r(m,I)),buttons:[w(m)]}}:void 0,S=(m,I,D)=>I>=1?m:Math.min(Po(m*I,!0),ta(m,!0,D)||1/0);async function N(m,I,D,j,X=!1){if(!(D>0))return{reply:{text:y(m).noAmount,buttons:[w(m)]}};const te={side:"buy",symbol:I.symbol,sellAmount:String(D),practice:j};if(!j&&!s.enabled)return g(m,y(m).paused,te);const oe=$(m,j,Et(m,te));if(oe)return{reply:oe};const ce=h(m,I.symbol,D,j);if(ce)return{reply:{...ce,asks:{purpose:"buy",token:I}}};const ye=p(m,Z,b(m,j).cash,j);if(ye)return ye;const ve=await Y(I.symbol);if(ve===void 0)return g(m,M(m,I.symbol),te);const A=U(m.id,"buy",I.symbol,D,D/ve,j),W=X&&D<jt[0]&&ve>2?y(m).orMany(r(m,I.symbol),D,D*ve):"";return{order:A,reply:k(m,A,"",W)}}function k(m,I,D="",j=""){const X=y(m),te=r(m,I.symbol),[oe,ce]=[Number(I.sellAmount),Number(I.expected)],ye=b(m,I.practice===!0).positions.find(A=>A.symbol===I.symbol)?.amount??oe,ve=I.side==="buy"?X.buyCard(te,oe,ce,oe/ce,!!d):X.sellCard(te,oe,oe/ye,ce,hr(ce,I.cost),!!d);return _(m,I,D+ve+j)}function v(m,I,D){const j=u(m,I);return"text"in j?j:t(m,j)?.join?(D(Number(j.side==="buy"?j.sellAmount:j.expected)),k(m,j,y(m).othersJoined)):k(m,j)}function P(m){const I=y(m),D=R.pending(m.id).findLast(j=>a()<=j.expiresAt);return D?k(m,D,`${I.typedYes(d?I.b.approveOnPhone:I.b.approve)}

`):{text:I.typedYesTo,buttons:[w(m)]}}async function E(m,I,D,j){const X=y(m),te=r(m,I.symbol),oe=$(m,j,x.sellShare(I.symbol,xo(D),j));if(oe)return{reply:oe};const ce=b(m,j).positions.find(he=>he.symbol===I.symbol);if(!ce||ce.amount<=0)return{reply:{text:n(m,j)+X.notHeld(te),buttons:[[{text:X.b.balance,data:x.balance},{text:X.b.menu,data:x.menu}]]}};const ye=he=>({side:"sell",symbol:I.symbol,sellAmount:String(he),practice:j});if(!j&&!s.enabled)return g(m,X.paused,ye(ce.amount*D));const ve=await Y(I.symbol),A=ve===void 0?void 0:ce.amount*ve,W=S(ce.amount,D,A),H=W/ce.amount;if(ve===void 0||A===void 0)return g(m,M(m,I.symbol),ye(W));const J=p(m,I.symbol,A,j);if(J)return J;const le=W*ve,me=ce.cost*H,we=U(m.id,"sell",I.symbol,W,le,j,me>0?me:void 0);return{order:we,reply:k(m,we)}}function U(m,I,D,j,X,te,oe){const ce=a(),ye={id:Cc(),userId:m,side:I,symbol:D,sellAmount:ho(j),expected:ho(X),...oe&&{cost:oe},status:"pending",createdAt:ce,expiresAt:ce+Wa,...te?{practice:te}:{}};return R.putOrder(ye),ye}async function G(m,I,D){const j=u(m,I);if("text"in j)return{reply:j};const X=de(j.symbol),te=j.practice===!0;if(!X||j.side==="buy"&&!(D<Number(j.sellAmount)))return{reply:l(m,j.symbol)};const oe=await(j.side==="buy"?N(m,X,D,te):E(m,X,Lt,te));if(!oe.order)return oe;const ce=u(m,I);return R.updateOrder("text"in ce?oe.order.id:ce.id,ye=>ye.status="cancelled"),"text"in ce?{reply:ce}:oe}function q(m,{symbol:I,sellAmount:D,expected:j,practice:X=!1}){const te=b(m,X).positions.find(ce=>ce.symbol===I)?.amount??0,oe=Number(D);return S(te,Lt,te*Number(j)/oe)<oe}function _(m,I,D){const{b:j}=y(m),X=C({order:I.id}),te=t(m,I);return{text:n(m,I.practice===!0)+D+(te?.text??""),card:I.id,buttons:[[X?{text:j.approveOnPhone,webApp:X,style:"success"}:{text:j.approve,data:x.approve(I.id),style:"success"}],...typeof te?.less=="number"?[[{text:j.smaller(te.less),data:x.less(I.id,te.less)}]]:[],...te?.less===!0&&I.side==="sell"&&q(m,I)?[[{text:j.keepSome,data:x.less(I.id)}]]:[],...te?.join?[[{text:j.joins(),data:x.othersJoin(I.id)}]]:te?.wait?[[{text:j.waitCrowd,data:x.wait(I.id)}]]:[],[{text:j.cancel,data:x.cancel(I.id)}]]}}function u(m,I){const D=y(m),j=I?R.order(I):void 0;return!j||j.userId!==m.id?{text:D.orderGone,buttons:[w(m)]}:j.status!=="pending"?{text:Oo(j.status)?D.tooLate:D.orderClosed,buttons:[w(m)]}:a()>j.expiresAt?(R.updateOrder(j.id,X=>X.status="expired"),{text:D.orderExpired,buttons:[[{text:D.b.again,data:Et(m,j),style:"primary"}],w(m)]}):j}function T(m,I){const D=R.order(I);if(!D||D.userId!==m)return;const j=R.user(m);if(!(D.practice?!j.practice:!c(j))){if(D.status==="pending"&&D.side==="buy"){const X=h(j,D.symbol,Number(D.sellAmount),D.practice===!0);if(X)return R.updateOrder(D.id,te=>te.status="cancelled"),{refused:X}}return{order:D,left:Math.max(0,D.expiresAt-a())}}}async function f(m,I){const D=R.user(m),j=y(D),X=u(D,I);if("text"in X)return{ok:!1,reply:X};const te=await Y(X.symbol),oe=u(D,I);if("text"in oe)return{ok:!1,reply:oe};if(!oe.practice||!D.practice)return{ok:!1,reply:{text:j.approveOnPhone}};if(te===void 0)return{ok:!1,reply:_(D,oe,M(D,oe.symbol))};const{practice:ce}=D,ye=Number(oe.sellAmount),A=oe.side==="buy"&&ls(D.rules,ye,K(D,ce))?void 0:wn(()=>br(ce,oe.side,oe.symbol,ye,te,a()));if(!A)return R.updateOrder(oe.id,H=>H.status="cancelled"),{ok:!1,reply:{text:n(D,!0)+j.orderChanged,buttons:[w(D)]}};const W=!at(ce.trail??[]);return R.updateOrder(oe.id,H=>H.status="filled"),R.count("practiceTrades"),R.update(D.id,H=>{H.practice=A.book,oe.side==="buy"&&i(H.practice,ye)}),{ok:!0,received:A.received,reply:o(D,oe.side,oe.symbol,A.paid,A.received,{fee:A.fee,first:W,cost:oe.cost})}}function B(m,I){const D=u(m,I);return"text"in D?D:(R.updateOrder(D.id,j=>j.status="cancelled"),{text:n(m,D.practice===!0)+y(m).cancelled,buttons:[w(m)]})}function z(m,I){const D=y(m),j=R.pending(m.id).filter(X=>a()<=X.expiresAt&&(!I||X.symbol===I));return j.length?[...j.flatMap(te=>{const{text:oe}=B(m,te.id);return te.messageId===void 0?[]:[{text:oe,replaces:te.id}]}),{text:R.awaits(m.id)?D.cancelledRest:D.cancelled,buttons:[w(m)]}]:[{text:R.awaits(m.id)?D.tooLate:D.nothingOpen,buttons:[[{text:D.b.alerts,data:x.alerts},{text:D.b.plans,data:x.plans}],w(m)]}]}async function V(m,{buy:I,amount:D,sell:j,share:X=100,practice:te=!1}){const oe=de(I??j);return oe&&I&&D?N(m,oe,D,te):oe&&j&&X>=100*Co&&X<=100?E(m,oe,X/100,te):{reply:l(m,I??j)}}return{overLimit:L,makeBuy:N,cardOf:k,othersJoin:v,typedYes:P,makeSell:E,orderLess:G,openOrder:T,approvePractice:f,cancel:B,cancelOpen:z,offerTrade:V}}const $d=2*6e4;function kd(e,{overLimit:t},{done:o},n){const{clock:s,coin:a,hasAccount:r,screen:i,sealer:c,store:l,toDeposit:d,toMenu:b,words:O}=e;function M($,{viewKeys:y,...L},{swap:h=!1,backedUp:g=!1}={}){const{account:p,hadAccount:S}=l.meet($),N={...L,sealedViewKeys:c.seal(JSON.stringify(y)),createdAt:s()};if(p?.payAddress===N.payAddress)return l.update($,U=>{p.depositAddress!==N.depositAddress&&(U.waitingTold=void 0),U.account={...N,createdAt:p.createdAt}}),{known:!0};if(p&&!h)return{other:p.payAddress};p&&l.dropAccount($);const k=l.update($,U=>{U.account=N,U.practising=!1}),v=O(k),P=g?void 0:i({place:"backup"}),E=!p&&!S&&!g;return{say:[{text:p?v.accountChanged:E?v.accountOpen:v.accountHere,...E&&{quiet:!0},buttons:[...P?[[{text:v.b.words,webApp:P,style:"primary"}]]:[],[d(k),...b(k)]]}]}}const Y=($,y)=>({text:O(l.user($)).code(y)});function F($,y){const L=l.user($);return r(L)&&ca(L.account.payAddress)===y}const C=({id:$},{ago:y,...L})=>({...L,order:$,at:s()-y}),K=({side:$,symbol:y},{paid:L,got:h})=>$==="buy"?L?.symbol===Z&&h?.symbol===y:L?.symbol===y&&h?.symbol===Z;function R($,y,L){const h=l.order(y);if(!h||h.userId!==$||h.practice||!K(h,L))return"order-closed";const g=l.user($),p=g.going?.find(k=>k.order===y);if(p?.state==="handed"&&p.id===L.id)return;const S=k=>l.updateOrder(y,v=>v.status=k);if(h.status==="pending"&&s()-Math.min(L.ago,$d)>h.expiresAt&&S("expired"),h.status!=="pending")return h.status==="expired"?"order-old":p&&p.state!=="failed"&&p.state!=="lost"?"order-taken":"order-closed";const N=h.side==="buy"?t(g,Number(h.sellAmount),!1):void 0;return N?(S("cancelled"),{refused:{text:O(g).noOrder+N,why:N,buttons:[[{text:O(g).b.changeLimit,data:x.rules},...e.toMenu(g)]]}}):n.hear(g,{...C(h,L),state:"handed"})?void 0:"order-taken"}function ee($,y,L){const h=l.user($);h.going?.find(g=>g.id===L)?.order===y&&n.drop(h,L)&&l.updateOrder(y,g=>g.status="pending")}function de($,y,{reason:L="",arrived:h=!0,...g}){const p=l.order(y),S=l.user($);if(!p||!S.going?.some(_=>_.id===g.id&&_.order===y))return[];const N=O(S),k=a(S,p.symbol),v=!at(Ot(S)),P=C(p,g),E=n.hear(S,P);if(!E)return[];const U=E==="handed",G=U?{replaces:y}:{},q=[{text:N.b.balance,data:je(x.balance)},{text:N.b.menu,data:je(x.menu)}];switch(g.state){case"unknown":return[{text:N.unknownOutcome(k,p.side,h),buttons:[q],...G}];case"failed":return[{text:N.failed(k,p.side,L),buttons:[[{text:N.b.again,data:Et(S,p),style:"primary"}],q],...G}];case"done":return[{...o(S,p.side,p.symbol,P.paid.amount,P.got.amount,{first:v,hash:g.hash,cost:p.cost&&p.cost*(P.leaves??P.paid.amount)/Number(p.sellAmount)}),...G}];default:return U?[{text:N.sent(k,p.side),...G}]:[]}}function w($,{ago:y,...L}){const h=l.user($);r(h)&&(L.paid||L.got)&&n.hear(h,{...L,at:s()-y})}return{codeFor:Y,isWatched:F,onAccount:M,takeOrder:R,giveBack:ee,onOrder:de,onStep:w}}const Ms=10;function vd(e,{cardOf:t,makeBuy:o}){const{bookTag:n,clock:s,coin:a,hasBook:r,knownZone:i,lang:c,leadsNowhere:l,moment:d,random:b,screen:O,store:M,tokenOf:Y,toMenu:F,words:C,zone:K}=e,R=(v,P)=>({nextAt:or(P,K(v),s()),late:Math.floor(b()*Ol)});function ee(v){const P=C(v),E=v.plans??[];return{text:P.plans(E.map(U=>`${P.planLine(a(v,U.symbol),U.amount,P.when(U))}${U.practice?" 🧪":""}`)),buttons:[...E.map(U=>[{text:`✕ ${P.planShort(a(v,U.symbol),U.amount,U)}`,data:x.dropPlan(U.id)}]),[{text:P.b.newPlan,data:x.pick("plan")}],F(v)]}}function de(v,P,E,U,G){return E?U?L(v,P,Number(E),U,G):y(v,P,E,G):w(v,P,U,G)}function w(v,P,E,U){const G=C(v),q=jt.filter(_=>_<=(v.rules.maxPerTrade??1/0));return{text:n(v,U)+G.pickPlanAmount(a(v,P.symbol)),buttons:[q.map(_=>({text:`${_} ${Z}`,data:x.planFor(P.symbol,U,{spend:String(_),time:E})})),[{text:G.b.back,data:x.pick("plan")}]],asks:{purpose:"plan",token:P,...E&&{time:E}}}}function $(v,P){const E=new Date(`${Bl(K(v),s())}T00:00:00Z`);return{every:P,hour:9,minute:0,...P==="week"?{weekday:E.getUTCDay()}:P==="month"?{monthday:Math.min(28,E.getUTCDate())}:{}}}function y(v,P,E,U){const G=C(v),q=_=>{const u=$(v,_),T=G.when(u);return[{text:He(T),data:x.planFor(P.symbol,U,{spend:E,time:u})}]};return{text:n(v,U)+G.pickPlanEvery(a(v,P.symbol),Number(E)),buttons:[q("day"),q("week"),q("month"),[{text:G.b.back,data:x.planFor(P.symbol,U)}]],asks:{purpose:"plan",token:P,spend:E}}}function L(v,P,E,U,G){const q=C(v);if(!(E>0))return{text:q.noAmount,buttons:[F(v)]};const{every:_,hour:u,minute:T,weekday:f,monthday:B}=U,z=(v.plans??[]).find(I=>I.symbol===P.symbol&&I.amount===E&&I.every===_&&I.hour===u&&I.minute===T&&I.weekday===f&&I.monthday===B&&I.practice===!0===G);if(z)return h(v,z);if((v.plans??[]).length>=Ms)return{text:q.tooManyPlans(Ms),buttons:[[{text:q.b.plans,data:x.plans}]]};const{maxPerTrade:V}=v.rules;if(V!==null&&E>V){const I=Po(V,!1,!0);return{text:n(v,G)+q.noPlan+q.overTrade(V,E),buttons:[...I>=1?[[{text:q.planFor(I),data:x.planFor(P.symbol,G,{spend:String(I),time:U})}]]:[],[{text:q.b.changeLimit,data:x.rules},...F(v)]]}}const m={id:Fa(),symbol:P.symbol,amount:E,every:_,hour:u,minute:T,weekday:f,monthday:B,...R(v,U),...G?{practice:G}:{}};return M.update(v.id,I=>I.plans=[...I.plans??[],m]),h(v,m)}function h(v,P){const E=C(v),U=i(v);return{text:n(v,P.practice===!0)+E.planSet(E.planLine(a(v,P.symbol),P.amount,E.when(P)),d(v,P.nextAt),U&&Uc(P.nextAt,U,c(v)),U||!O()?"":E.countInUtc),buttons:[[{text:E.b.plans,data:x.plans},{text:E.b.menu,data:x.menu}]]}}function g(v,P){const E=C(v);return{text:n(v,P.practice===!0)+E.planMissed(E.planLine(a(v,P.symbol),P.amount,E.when(P)),d(v,P.nextAt)),buttons:[[{text:E.b.plans,data:x.plans}]],quiet:!0}}function p(v,P,E){const U=C(v),G=P.practice===!0,q={text:U.b.stopPlan,data:x.stopPlan(P.id)};if(!Y(P.symbol))return{text:n(v,G)+U.planUntraded(U.planLine(a(v,P.symbol),P.amount,U.when(P))),buttons:[[q]]};const _=O({offer:{plan:P.id},practice:G});return{text:n(v,G)+U.planDue(a(v,P.symbol),P.amount,U.when(P),E),buttons:[[_?{text:U.b.approveOnPhone,webApp:_,style:"success"}:{text:U.b.buyNow,data:x.planNow(P.id),style:"success"}],[{text:U.b.skip,data:x.skipPlan(P.id)},q]]}}async function S(v,P){const E=C(v),U=v.plans?.find(u=>u.id===P),G=Y(U?.symbol);if(!U||!G||!r(v,U.practice===!0))return{reply:l(v,U?.symbol)};const q=U.order===void 0?void 0:M.order(U.order);if(q&&q.createdAt>=(U.askedAt??0)){if(q.status==="pending"&&s()<=q.expiresAt)return{order:q,reply:t(v,q)};if(Oo(q.status))return{reply:{text:E.planGoing,buttons:[F(v)]}};const u={text:E.b.onceMore,data:x.buyFor(U.symbol,U.amount,U.practice===!0)};if(q.status==="filled")return{reply:{text:n(v,U.practice===!0)+E.planDone(d(v,q.createdAt)),buttons:[[u],F(v)]}}}const _=await o(v,G,U.amount,U.practice===!0);return _.order&&M.update(v.id,u=>u.plans?.forEach(T=>T.id===U.id&&(T.order=_.order.id))),_}const N=new Map;function k(v,P=""){const E=`${v.id}:${P}`,U=N.get(E)??S(v,P).finally(()=>N.delete(E));return N.set(E,U),U}return{plans:ee,planNext:de,planDue:p,planMissed:g,nextTime:R,offerPlan:k}}const Ad=6*36e5,xd=30*6e4;function Sd(e,{priceReached:t,plan:{planDue:o,planMissed:n,nextTime:s},askToVisit:a,betterMoment:r}){const{bookTag:i,books:c,clock:l,coin:d,hasAccount:b,laterButtons:O,moment:M,money:Y,o:F,practising:C,pricesOf:K,ready:R,store:ee,tokenOf:de,toMenu:w,unpricedSince:$,words:y}=e,L=(u,T,f,B)=>({userId:u.id,about:T,reply:f,told:()=>void ee.update(u.id,B)}),h=u=>(u.plans??[]).filter(T=>ws(T)<=l());async function g(){const u=ee.users().filter(B=>!B.blocked&&(R(B)||B.alerts?.length)),T=[...new Set(p(u,B=>[...c(B).flatMap(z=>Y(B,z).positions),...B.alerts??[],...h(B)].map(z=>z.symbol)))],f=await K(T);return E(T),p(u.filter(B=>ee.user(B.id)===B),B=>S(B,f))}function p(u,T){return u.flatMap(f=>{try{return T(f)}catch(B){return F.onTrouble?.("The alerts and schedules of one person could not be checked",B),[]}})}function S(u,T){const f=[],B=l(),z=(I,D,j)=>f.push(L(u,I,D,j)),V=(I,D,j,X)=>te=>{const oe=(I?te.practice:te)?.positions.find(ce=>ce.symbol===D);oe&&(oe[j==="stop"?"alerted":"cheered"]=X)};for(const I of c(u)){const{positions:D}=Y(u,I);for(const{symbol:j,line:X}of Nc(u.rules,D,te=>T[te]))ee.update(u.id,V(I,j,X,!1));for(const j of Mc(u.rules,D,X=>T[X]))z(`line ${I?"practice":"real"} ${j.symbol}`,_(u,j,I),V(I,j.symbol,j.line,!0))}for(const{alert:I,price:D}of Ll(u.alerts??[],j=>T[j]))I.hitAt===void 0&&ee.update(u.id,j=>j.alerts?.forEach(X=>X.id===I.id&&(X.hitAt=B))),z(`alert ${I.id}`,{...t(u,I,D),happened:I.hitAt??B},j=>j.alerts=j.alerts?.filter(X=>X.id!==I.id));for(const I of h(u)){const D=`plan ${I.id}`,j=X=>te=>{const oe=te.plans?.find(ce=>ce.id===I.id);oe&&Object.assign(oe,s(te,oe),X&&{askedAt:B})};(I.practice?C(u):b(u))?B-ws(I)>Ad?z(D,n(u,I),j(!1)):z(D,o(u,I,T[I.symbol]),j(!0)):ee.update(u.id,j(!1))}u.waitForCrowd&&b(u)&&!u.visitAsked&&B-(u.visitedAt??B)>yr&&z("visit",a(u),I=>I.visitAsked=!0);const m=v(U(u),xd);return P(m,k.get(u.id))&&z("blind",G(u,m),()=>void k.set(u.id,m)),f}let N=[];const k=new Map;ee.whenLeaving(u=>k.delete(u));const v=(u,T)=>u.flatMap(f=>{const B=$(f,T);return B===void 0?[]:[{symbol:f,since:B}]}),P=(u,T=[])=>u.some(f=>!T.some(B=>B.symbol===f.symbol&&B.since===f.since));function E(u){if(F.prices.troubledSince!==void 0)return;const T=v(u,dr);P(T,N)&&F.onTrouble?.(`No price for ${T.map(f=>f.symbol).join(", ")} for ten minutes`,"Alerts and stop lines for that wait."),N=T}function U(u){const T=u.rules.stopLossPct!==null||u.rules.takeProfitPct!==null,f=c(u).flatMap(B=>Y(u,B).positions.filter(z=>z.cost>0));return[...new Set([...u.alerts??[],...T?f:[]].map(B=>B.symbol))]}function G(u,T){const f=y(u),B=Math.max(...T.map(z=>z.since));return{text:f.blind(T.map(z=>d(u,z.symbol)),M(u,B)),buttons:[[{text:f.b.alerts,data:x.alerts}],w(u)]}}function q(){const u=ee.users().filter(T=>!T.blocked&&T.waitForCrowd&&b(T));return p(u,T=>{const f=r(T);return f?[L(T,"crowd",f.reply,f.told)]:[]})}function _(u,T,f){const B=y(u),z=d(u,T.symbol),V=T.line==="stop"?u.rules.stopLossPct:u.rules.takeProfitPct,m=i(u,f)+(T.line==="stop"?B.stop:B.profit)(z,T.changePct,T.cost,T.value,V);return de(T.symbol)?{text:m,buttons:[O(u,T.symbol,{side:"sell"},f),[{text:B.b.keep,data:x.keep(T.symbol)}]]}:{text:m+B.untraded,buttons:[w(u)]}}return{tick:g,moments:q}}const zo=10*6e4,Ns=864e5,Td=36e5,Pd=10,Is=e=>e.toLowerCase().replace(/[^\p{L}\p{N}%]+/gu," ").trim();function Md(e){const{words:t,known:o}=yt(e);return e.length<=300&&!/\S{31}/.test(e)&&o<t*.8}class Nd{desk;choose;menus;orders;pretend;look;alerts;plans;rounds;phone;chain;asked;pieces;unread;helper;constructor(t){this.desk=rd(t),this.helper={one:new Ps(15,Ns,this.desk.clock),all:new Ps(500,Ns,this.desk.clock)},this.asked=new _o(zo,this.desk.clock),this.pieces=new _o(zo,this.desk.clock),this.unread=new _o(zo,this.desk.clock),t.store.whenLeaving(s=>[this.asked,this.pieces,this.unread].forEach(a=>a.drop(s))),this.choose=od(this.desk),this.menus=yd(this.desk,this.choose),this.look=fd(this.desk);const o=id(this.desk,this.look);this.orders=gd(this.desk,this.look,o),this.pretend=wd(this.desk),this.alerts=Ul(this.desk),this.plans=vd(this.desk,this.orders),this.rounds=Sd(this.desk,{priceReached:this.alerts.priceReached,plan:this.plans,askToVisit:this.menus.askToVisit,betterMoment:this.look.betterMoment});const n=Ql(this.desk);this.phone=kd(this.desk,this.orders,o,n),this.chain=Zl(this.desk,o,n)}hasAccount=t=>this.desk.hasAccount(t);practising=t=>this.desk.practising(t);practisingFor=t=>this.desk.clock()-(t.practisingSince??0);see(t,o,n=""){const s=this.desk.store.meet(t);(!s.lang||s.blocked)&&this.desk.store.update(t,a=>{a.lang??=lc(o),a.blocked=void 0}),this.setZone(t,n)}visited(t){const{visitedAt:o=0,visitAsked:n}=this.desk.store.user(t),s=this.desk.clock();(s-o>Td||n)&&this.desk.store.update(t,a=>Object.assign(a,{visitedAt:s,visitAsked:void 0}))}setZone(t,o){const n=this.desk.store.user(t);o.length>60||n.tz===o||!El(o)||this.desk.store.update(t,s=>{s.tz=o;const a=this.desk.clock();for(const r of s.plans??[])r.nextAt>a&&(r.nextAt=or(r,o,a))})}setLang(t,o){this.menus.setLang(t,o)}async onStart(t,o=""){const n=this.desk.store.meet(t);return this.asking(n,[o==="practice"&&!this.desk.practising(n)?this.menus.startPractice(n):this.home(n)])}async onText(t,o,n=0){const s=this.desk.store.meet(t),a=Hc(o);if(a)return this.asking(s,[this.menus.secretSeen(s,a)]);const r=this.read(o,this.open(s).question),i=this.inPieces(s.id,o,r,n);if(i)return this.asking(s,[this.menus.secretSeen(s,"words",i)]);const c=await this.typedButton(s,o,r);return c?this.asking(s,[c]):this.asking(s,await this.askHelper(s,o,r)??await this.answer(s,o,r))}read=(t,o)=>Pl(this.desk.chain,t,o,n=>this.desk.o.prices.coinAt?.(n));inPieces(t,o,n,s){const{words:a,known:r}=yt(o);if(r<a&&this.pieces.drop(t),r<a||a===0)return;const i=n.kind==="unknown",c=this.pieces.of(t)??{words:0,messages:[]},l=c.words+(i?a:0),d=i&&l>=Pd;return this.pieces.note(t,{words:l,messages:d?[]:[...c.messages,s]}),d?c.messages:void 0}home=t=>this.desk.ready(t)?this.menus.menu(t):this.menus.welcome(t);asking(t,o){const{asks:n,yes:s,no:a,rule:r,buttons:i=[]}=o.at(-1)??{};return this.asked.note(t.id,{question:n,yes:s,no:a,rule:r,buttons:i.flat(),practice:this.desk.practising(t)}),o}open(t){const o=this.asked.of(t.id);return o?.practice===this.desk.practising(t)?o:{buttons:[]}}async typedButton(t,o,n){const{buttons:s,rule:a}=this.open(t),r=a&&Tc(a,o);if(a&&r!==void 0)return Ua(a,r)?this.press(t,x.setRule(a,r)):this.menus.ruleChoices(t,a);const i=Is(o),[c,l]=i?s.filter(d=>Is(d.text)===i):[];if(!(!c||l||c.data&&vs(c.data)?.kind==="cancel"))return c.style==="success"?this.orders.typedYes(t):c.style==="danger"?this.menus.askForget(t,!0):c.data?this.press(t,c.data):fn(n)?{text:this.desk.words(t).pressIt,buttons:[[c]]}:void 0}async askHelper(t,o,n){const{understand:s}=this.desk.o;if(!fn(n)||!s||t.askClaude===!1||!this.desk.ready(t)||!Md(o))return;if(!t.askClaude)return this.unread.note(t.id,o),(await this.answer(t,o,n)).slice(0,1).map(i=>this.menus.offerClaude(t,i));if(!this.helper.one.take(t.id)||!this.helper.all.take("all"))return;const a=await s(o).catch(()=>null);if(a?.kind==="buy"||a?.kind==="sell")return[this.choose.confirm(t,a,[],!0)];const r=this.desk.words(t);return(await this.answer(t,o,a??n)).map(i=>({...i,text:i.text+(a?r.readByClaude:r.claudeToo)}))}async setClaude(t,o){const n=o==="now"?this.unread.of(t.id):void 0;if(this.unread.drop(t.id),this.desk.store.update(t.id,r=>r.askClaude=o!=="off"),!n)return this.menus.claudeSet(t,o);const s=this.read(n),[a]=await this.askHelper(t,n,s)??await this.answer(t,n,s);return a??this.home(t)}async answer(t,o,n){const s=this.desk.words(t);switch(n.kind){case"menu":return[this.home(t)];case"thanks":return[{text:s.thanks}];case"help":return[this.menus.help(t)];case"questions":return[this.menus.questions(t)];case"about":{const{question:a,yes:r,no:i,rule:c}=this.open(t);return[{...this.menus.answer(t,n.topic),asks:a,yes:r,no:i,rule:c}]}case"yes":{const{question:a,yes:r,buttons:i}=this.open(t);return i.some(c=>c.style==="danger")?[this.menus.askForget(t,!0)]:[r?await this.press(t,r):a?await this.next(t,a):this.orders.typedYes(t)]}case"no":{const{question:a,no:r=a&&x.drop}=this.open(t);return r?[await this.press(t,r)]:this.orders.cancelOpen(t)}case"tokens":return[this.choose.list(t)];case"practice":return[this.menus.startPractice(t)];case"forget":return[this.menus.askForget(t)];case"language":return[this.menus.changeLang(t,/한국|한글|korean/i.test(o)?"ko":/english|영어/i.test(o)?"en":void 0)];case"unknown":{const{words:a,known:r}=yt(o);if(n.reason==="unclear"&&a>=3&&r===a)return[this.menus.maybeWords(t)];break}case"alert":return[await this.alerts.setAlert(t,n)];case"alerts":return[this.alerts.alerts(t)]}if(!this.desk.ready(t))return[this.menus.welcome(t,s.noAccount)];switch(n.kind){case"buy":case"sell":case"plan":return[await this.next(t,{...n,purpose:n.kind})];case"pick":return[await this.next(t,n)];case"unsure":return[this.choose.confirm(t,n.guess,n.odd)];case"coin":return[await this.choose.about(t,n.token)];case"when":{const a=await this.alerts.whenThere(t,n);return["guess"in a?this.choose.confirm(t,a.guess,n.odd??[]):a]}case"cancel":return this.orders.cancelOpen(t,n.token?.symbol);case"leave":return[this.desk.practising(t)&&this.desk.mode==="live"?this.menus.leavePractice(t):this.menus.menu(t)];case"balance":return[await this.menus.balance(t)];case"eye":return[this.look.eye(t)];case"deposit":return[this.menus.deposit(t)];case"withdraw":return[this.menus.withdraw(t)];case"rules":return[this.menus.settings(t)];case"plans":return[this.plans.plans(t)];case"unknown":return[this.menus.unknown(t,n.reason,n.word)]}}async next(t,o,n=this.desk.practising(t)){const{purpose:s,token:a,spend:r,fraction:i}=o;switch(s){case"buy":return a?r?(await this.orders.makeBuy(t,a,Number(r),n,o.bare)).reply:this.choose.pickAmount(t,a,o.many):this.choose.pickCoin(t,{...o,purpose:s});case"sell":{const[c,l]=this.desk.money(t,n).positions,d=a??(i&&c&&!l?this.desk.tokenOf(c.symbol):void 0);return d?i?(await this.orders.makeSell(t,d,i,n)).reply:this.choose.pickShare(t,d,o):this.choose.pickHolding(t,i)}case"alert":return a&&o.pct?this.alerts.pickWay(t,a,o.pct):a?this.alerts.pickAlertLine(t,a):this.choose.pickCoin(t,{...o,purpose:s});case"plan":return a?this.plans.planNext(t,a,r,o.time,n):this.choose.pickCoin(t,{...o,purpose:s})}}async onButton(t,o){const n=this.desk.store.meet(t),s=await this.press(n,o);return this.asking(n,[{...s,...!nr(o)&&{edit:!0}}])}async press(t,o){const n=vs(o),s=n&&"symbol"in n?this.desk.tokenOf(n.symbol):void 0,a=n&&await this.forAnyone(t,n,s);return a||(this.desk.ready(t)?(n&&await this.forMember(t,n,s))??this.desk.leadsNowhere(t,n&&"symbol"in n?n.symbol:void 0):this.menus.welcome(t,this.desk.words(t).noAccount))}async forAnyone(t,o,n){switch(o.kind){case"menu":return this.desk.ready(t)?this.menus.menu(t):this.menus.welcome(t);case"language":return this.menus.changeLang(t,o.lang);case"practice":return o.what==="off"?this.menus.leavePractice(t):o.what==="top"?this.menus.addPretendMoney(t):this.menus.startPractice(t);case"help":return this.menus.help(t);case"questions":return o.topic?this.menus.answer(t,o.topic):this.menus.questions(t);case"tokens":return this.choose.list(t);case"forget":return o.sure?this.menus.forget(t):this.menus.askForget(t);case"claude":return this.desk.o.understand&&this.setClaude(t,o.wish);case"wasMe":return this.menus.wasMe(t);case"notMe":return this.menus.notMe(t);case"alerts":return this.alerts.alerts(t);case"alertFor":return n&&this.next(t,{purpose:"alert",token:n});case"alertBy":return n&&this.alerts.setAlert(t,{token:n,pct:Math.abs(o.pct),when:o.pct>0?"above":"below"});case"alertAt":return n&&this.alerts.setAlert(t,{token:n,price:o.price},{sure:!0,then:o.then});case"dropAlert":return this.alerts.drop(t,o.id),this.alerts.alerts(t);case"pick":return o.purpose==="alert"?this.choose.pickCoin(t,o):void 0;default:return}}async forMember(t,o,n){const s=this.desk.words(t),{hasAccount:a,hasBook:r,toMenu:i}=this.desk;switch(o.kind){case"more":return this.menus.more(t);case"balance":return this.menus.balance(t);case"eye":return this.look.eye(t);case"search":return this.look.searched(t);case"deposit":return this.menus.deposit(t);case"withdraw":return this.menus.withdraw(t);case"wait":return a(t)?this.waitForCrowd(t.id,o.order):void 0;case"waitOn":return a(t)?this.look.waitForCrowd(t,t.waitSum,t.putOff):void 0;case"stopWaiting":return this.look.stopWaiting(t);case"othersJoin":{if(!t.practice)return;if(o.order)return this.orders.othersJoin(t,o.order,l=>this.menus.letOthersJoin(t,l));const c=this.look.sumToJoin(t);return c&&this.menus.letOthersJoin(t,c),this.look.eye(t)}case"pick":return this.choose.pickCoin(t,o);case"buy":case"sell":return o.symbol&&!n?void 0:this.next(t,{purpose:o.kind,token:n});case"buyFor":return n&&r(t,o.practice)?this.next(t,{purpose:"buy",token:n,spend:o.spend},o.practice):void 0;case"sellShare":return n&&r(t,o.practice)&&o.share>=100*Co&&o.share<=100?this.next(t,{purpose:"sell",token:n,fraction:o.share/100},o.practice):void 0;case"drop":return{text:s.cancelled,buttons:[i(t)]};case"keep":return n&&{text:s.kept(this.desk.coin(t,n.symbol)),buttons:[i(t)]};case"plans":return this.plans.plans(t);case"planFor":return n&&r(t,o.practice)?this.next(t,{purpose:"plan",token:n,spend:o.spend,time:o.time},o.practice):void 0;case"planNow":return(await this.plans.offerPlan(t,o.id)).reply;case"skipPlan":return{text:s.planSkipped,buttons:[i(t)]};case"dropPlan":return this.alerts.drop(t,o.id),this.plans.plans(t);case"stopPlan":return this.alerts.drop(t,o.id),{text:s.planStopped,buttons:[i(t)]};case"rules":return this.menus.settings(t);case"rule":return this.menus.ruleChoices(t,o.rule);case"setRule":return this.menus.setRule(t,o.rule,o.to)?this.menus.settings(t,s.ruleSet):void 0;case"cover":return this.menus.setCover(t,o.on),this.menus.settings(t,s.ruleSet);case"approve":return(await this.orders.approvePractice(t.id,o.order)).reply;case"cancel":return this.orders.cancel(t,o.order);case"less":return(await this.orders.orderLess(t,o.order,o.sum===void 0?void 0:Number(o.sum))).reply;default:return}}practice(t,o){const n=this.desk.store.user(t);o==="off"?this.menus.leavePractice(n):o==="top"?this.menus.addPretendMoney(n):o==="on"?this.menus.startPractice(n):this.menus.letOthersJoin(n,o.join)}async offer(t,o){const n=this.desk.store.user(t);return this.desk.hasBook(n,o.practice===!0)?o.plan?this.plans.offerPlan(n,o.plan):o.less?this.orders.orderLess(n,o.less,o.amount):this.orders.offerTrade(n,o):{reply:{text:this.desk.words(n).noAccount}}}waitForCrowd(t,o){const n=this.desk.store.user(t),s=o?this.desk.store.order(o):void 0,a=s&&!s.practice&&this.orders.cancel(n,s.id)&&s.status==="cancelled"?{...wr(n,s),symbol:s.symbol}:void 0;return this.look.waitForCrowd(n,a&&Number(s.side==="buy"?s.sellAmount:s.expected),a)}stopWatching=t=>this.menus.stopWatching(this.desk.store.user(t));dropPlanned=(t,o)=>this.alerts.drop(this.desk.store.user(t),o);setRule=(t,o,n)=>this.menus.setRule(this.desk.store.user(t),o,n);setCover=(t,o)=>this.menus.setCover(this.desk.store.user(t),o);openOrder=(t,o)=>this.orders.openOrder(t,o);approvePractice=(t,o)=>this.orders.approvePractice(t,o);overLimit(t,o,n){const s=this.desk.store.user(t);return n?s.practice&&this.orders.overLimit(s,o,!0):this.orders.overLimit(s,o,!1)}practiceTrade=(t,o,n,s)=>this.pretend.practiceTrade(t,o,n,s);practiceSend=(t,o,n,s)=>this.pretend.practiceSend(t,o,n,s);onAccount=(t,o,n)=>this.phone.onAccount(t,o,n);codeFor=(t,o)=>this.phone.codeFor(t,o);isWatched=(t,o)=>this.phone.isWatched(t,o);takeOrder=(t,o,n)=>this.phone.takeOrder(t,o,n);giveBack=(t,o,n)=>this.phone.giveBack(t,o,n);onOrder=(t,o,n)=>this.phone.onOrder(t,o,n);onStep=(t,o)=>this.phone.onStep(t,o);search=t=>this.look.search(this.desk.store.user(t));coins=()=>qi(this.desk.chain);marks=()=>this.desk.o.crowd?.marks??[];onBalances=(t,o,n)=>this.chain.onBalances(t,o,n);onDepositWaiting=(t,o)=>this.chain.onDepositWaiting(t,o);lacks=(t,o)=>this.chain.lacks(t,o);tick=()=>this.rounds.tick();moments=()=>this.rounds.moments();totals(){const t=this.desk.store.users();return{accounts:t.filter(this.desk.hasAccount).length,trades:this.desk.store.counted("trades"),practising:t.filter(o=>o.practice).length,practiceTrades:this.desk.store.counted("practiceTrades")}}}const Id="https://api.dexscreener.com",Ko=5*6e4,Od=e=>typeof e=="string"&&/^0x[\da-f]{40,64}$/i.test(e)?`https://dexscreener.com/bsc/${e.toLowerCase()}`:void 0,Os=e=>Number.isFinite(e)?e:void 0,Es=1.5,Go=(e,t)=>e>t*Es||t>e*Es,Ed=6*36e5;class Bd{constructor(t,o=(a,r)=>fetch(a,r),n=2e4,s=Date.now){this.chain=t,this.fetchFn=o,this.maxAgeMs=n,this.now=s}cache=new Map;doubted=new Map;readAt=-1/0;troubledSince;gaps=new Map;pools=new Map;reading;async prices(t){return Object.fromEntries(Object.entries(await this.market(t)).map(([o,n])=>[o,n.price]))}noneSince(t){return this.gaps.get(t)}coinAt(t){const o=t.toLowerCase();return[...this.pools].find(([,n])=>n.has(o))?.[0]}chartOf(t){return this.cache.get(t)?.chart}age(t){return Math.abs(this.now()-t)}async market(t){t.length&&this.age(this.readAt)>this.maxAgeMs&&await(this.reading??=this.readAll().finally(()=>this.reading=void 0));const o={};for(const n of t){const s=this.cache.get(n);s&&this.age(s.at)<=Ko&&(o[n]={price:s.price,day:s.day,hour:s.hour,chart:s.chart})}return o}async readAll(){const t=Array.from({length:Math.ceil(this.chain.tokens.length/30)},(s,a)=>this.chain.tokens.slice(a*30,a*30+30)),o=await Promise.all(t.map(s=>this.read(s).catch(()=>{}))),n=this.now();o.every(s=>s!==void 0)&&o.some(Boolean)?(this.readAt=n,this.troubledSince=void 0):this.troubledSince??=n;for(const{symbol:s}of this.chain.tokens){const a=this.cache.get(s)?.at;a!==void 0&&this.age(a)<=Ko?this.gaps.delete(s):this.gaps.has(s)||this.gaps.set(s,a??n)}}async read(t){const o=await Bn(8e3,async c=>{const l=await this.fetchFn(`${Id}/tokens/v1/bsc/${t.map(d=>d.address).join(",")}`,{signal:c});return l.ok?await l.json():void 0});if(!Array.isArray(o))return;const n=new Map,s=new Map(t.map(c=>[c.address.toLowerCase(),c.symbol])),a=new Map;for(const c of o){const l=String(c?.baseToken?.address).toLowerCase(),d=Number(c?.priceUsd),b=Number(c?.liquidity?.usd)||0;d>0&&d<1/0&&b>=(n.get(l)?.liquidity??0)&&n.set(l,{price:d,liquidity:b,day:Os(c?.priceChange?.h24),hour:Os(c?.priceChange?.h1),chart:Od(c?.pairAddress)});const O=s.get(l);O&&typeof c?.pairAddress=="string"&&a.set(O,(a.get(O)??new Set).add(c.pairAddress.toLowerCase()))}for(const[c,l]of a)this.pools.set(c,l);const r=[...n].flatMap(([c,l])=>s.has(c)?[{symbol:s.get(c),m:l}]:[]),i=r.filter(({symbol:c,m:l})=>{const d=this.cache.get(c);return d&&this.age(d.at)<Ed&&Go(l.price,d.price)});if(!(i.length>3&&i.length>r.length/2)){for(const{symbol:c,m:l}of r)this.believes(c,l.price)&&this.cache.set(c,{price:l.price,day:l.day,hour:l.hour,chart:l.chart,at:this.now()});return r.length}}believes(t,o){const n=this.cache.get(t),s=this.doubted.get(t);return n!==void 0&&this.age(n.at)<=Ko&&Go(o,n.price)&&(s===void 0||Go(o,s))?(this.doubted.set(t,o),!1):(this.doubted.delete(t),!0)}}const Cd={USDT:1,USDC:1,USD1:1,USDe:1,WBNB:880,ETH:3900,XAN:.031,XAUM:4180,LINK:21.4,UNI:9.8,AAVE:265,WLFI:.19,PEPE:94e-7,FLOKI:71e-6,BABYDOGE:12e-10,CHEEMS:11e-7,$BANANA:.0062,MUBARAK:.027,TUT:.019,BROCCOLI:.024,哈基米:.0432,龙虾:.0118,币安人生:.152,QQQB:612,SPCXB:418,SPYB:688,CRCLB:121,MUB:141,TSLAB:402,NVDAB:188,SNDKB:96,MSTRB:334,GMEB:27.6,AAPLB:266,BNCB:14.2};class Ld{table={...Cd};set(t,o){this.table[t]=o}async prices(t){const o={};for(const n of t)this.table[n]!==void 0&&(o[n]=this.table[n]);return o}}const Dd={success:"go",primary:"next",danger:"alarm",plain:""},jd=/(<blockquote(?: expandable)?>[\s\S]*?<\/blockquote>)/,Ud=/(<\/?(?:b|i|tg-spoiler)>|<\/?tg-time[^>]*>|<code>[\s\S]*?<\/code>)/,gn=e=>e.replace(/^<[^>]*>|<\/[^>]*>$/g,""),Vo=(e,t)=>e.replace(/&(?!(?:amp|lt|gt|#\d+);)/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/(█+) \([^)]*\)/g,(o,n)=>Mo(t.hidden,n.length));function Ht(e,t,o){const n=s=>{if(s==="<tg-spoiler>")return`<button type="button" class="veil" aria-label="${Q(t.covered)}"><span>`;if(s==="</tg-spoiler>")return"</span></button>";if(/^<\/?tg-time/.test(s))return"";if(/^<\/?[bi]>$/.test(s))return s;if(!s.startsWith("<code>"))return Vo(s,t);const a=gn(s);return o?`<button type="button" class="say" data-say="${Q(_t(a))}">${Vo(a,t)}</button>`:`<code>${Vo(a,t)}</code>`};return e.split(Ud).map(n).join("")}function Wd(e,t){const o=e.split(`
`).map(d=>{const[b="",...O]=d.split(/ {2,}|: /);return[Ht(b,t,!1),Ht(O.map(He).join(" "),t,!1)]}),n=d=>d.map(([b,O])=>Pt(b,O)).join(""),[s,a]=o.slice(-2);if(!s||a?.[0]!==t.ordinary)return`<div class="paper s draw">${n(o)}</div>`;const[[r,i],[c,l]]=[s,a];return`<div class="twice draw" data-at="0"><div class="paper s"><div class="same">${n(o.slice(0,-2))}</div><div class="apart"><span><span>${r}</span><span></span></span>${i}</div></div><div class="paper s naked"><div class="apart"><span><span></span><span>${c}</span></span><span class="open">${l}</span></div></div></div>`}function Fd(e,t){const[o="",...n]=e.split(`
`);return`<details class="fold"><summary><span class="t">${Ht(o,t,!1)}</span></summary><span class="t">${Ht(n.join(`
`),t,!1)}</span></details>`}const gr=(e,t,o=!1)=>Te(e.split(jd).map(n=>{if(n.startsWith("<blockquote>"))return Wd(gn(n),t);if(n.startsWith("<blockquote"))return Fd(gn(n),t);const s=n.replace(/^\n+|\n+$/g,"");return s.trim()?`<span class="t">${Ht(s,t,o)}</span>`:""}).join(""));function $r(e){const t=e.contains(document.activeElement);e.querySelectorAll(".veil").forEach((o,n)=>{const s=document.createElement("span");s.className="seen",s.append(...o.firstElementChild.childNodes),o.replaceWith(s),!(n||!t)&&(s.tabIndex=-1,s.focus({preventScroll:!0}))})}const Rd={title:"AnomaEASY: everyone sees the trade, not who made it",about:"A Telegram bot that trades on BNB Chain inside AnomaPay, a private payment system. The public record shows what was traded, how much and when, never who did it. Try the real bot on this page with pretend money.",otherLang:"한국어",menu:"Menu",nav:{seen:"What others see",hidden:"How well hidden",how:"First steps",who:"Who sees what",limits:"What it cannot hide",questions:"Questions"},source:"Source code",wallet:{have:"Your account is in this browser.",open:"Open it"},paper:{here:"This trade",ordinary:"An ordinary bot",asOrdinary:"With an ordinary bot",cap:"BNB Chain public record",anyone:"Anyone can read it",time:"Time",paid:"Paid",got:"Got",trader:"Trader",hidden:"hidden",covered:"Covered. Press to see it."},eyes:{view:"View",mine:"You see",others:"Others see"},key:{mine:"Only you can spend it",naked:"What other bots show",glass:"How well hidden? It tells you"},film:{name:"The film about AnomaEASY",close:"Close",subtitles:{en:"English",ko:"Korean"}},hero:{one:"Everyone sees the trade.",two:["Not ","who"," made it."],what:e=>`A Telegram bot for ${e} memecoins, stock tokens and coins on BNB Chain.`,all:"See them all",sub:'<a href="https://anomapay.app/" rel="noopener" target="_blank">AnomaPay</a> takes your wallet address off the trade. The bot tells you, before you approve, if a stranger could still find you.',telegram:"Open in Telegram",app:"Open the app",film:"Film",length:"2:19",bar:{telegram:'Open<span class="more"> in Telegram</span>',app:'Open<span class="more"> the app</span>',back:"Try it"},soon:"The bot is not live on Telegram yet.<br>The chat on this page runs its real code.",out:"The same trade. <span>Only your address is missing.</span>",outYours:"You just traded. With real money, the public record would say this",found:"See what a stranger finds",example:"Example",now:"Just now",own:"Not on the public record",shut:"Others do not see this. Press to come back.",real:"This is the bot’s real code, running inside this page."},chat:{label:"Try the bot",prices:{none:"pretend money",live:"live prices, pretend money",made:"example prices, pretend money"},madeUp:"The price source does not answer right now, so this page uses example prices.",again:"Start over",placeholder:"Type to the bot",send:"Send",typing:"The bot is typing",failed:"Something went wrong here. Please try that again.",first:["buy $10 PEPE","can you take my money?","buy $25 Tesla","alert BNB +5%"],guide:{order:"Try it: press “buy $10 PEPE”",joins:e=>`Too soon: press “${e}”`,approve:"Now press “Approve”",need:"Something has to be bought before it can fall: press “Approve”",sell:"Press “Sell all” and read what the bot finds",read:"Read the line with the eye before you approve",others:"Done. Press “Others see” at the top",fall:"Now make the price fall: the bot speaks first",look:"See what a stranger finds about this"},traded:["what others see","balance"],fallen:["what others see","buy $5 BNB every day at 9","limits"],fall:(e,t)=>`Make ${e} fall ${t}%`,fell:(e,t)=>`You made ${e} fall ${t}%, on this page only`},look:{head:"Now look yourself up",sub:"Anyone can look up any address on BNB Chain: no login, no permission, and you never find out who did. Try it with yours.",label:"Your wallet address",placeholder:"Your wallet address, 0x…",go:"Look it up",told:"When you press, a public server (Alchemy’s, or another if it does not answer) gets this address and your IP address. Any other site does the same. This page keeps nothing.",odd:{words:"These look like the secret words of a wallet. Never paste them into a website. Nothing was sent, and the field is empty again.",key:"This is as long as a private key, or as the number of a transaction. Never paste a key into a website. Nothing was sent, and the field is empty again. An address is shorter: 0x and 40 characters.",nothing:"Paste an address first: 0x and 40 characters.",length:e=>`An address has 40 characters after 0x. This one has ${e}.`,name:"This page does not know names. Paste the address itself: 0x and 40 characters.",anomapay:"This is an AnomaPay address. It is nowhere in the public record, so there is nothing to look up.",else:"This is not an address on BNB Chain. One of those is 0x and 40 characters."},example:{title:"An example",text:e=>`This is made up. ${e} and your own trade will show up here.`,link:"Buy $10 of PEPE in the chat"},own:{title:"Your practice trades",text:"You just made them in the chat above. With real money, this is what others would find."},found:{facts:(e,t,o)=>[e&&`In use since ${e}.`,t?`It has sent ${t===1?"one transaction":`${t.toLocaleString("en-US")} transactions`}.`:!o&&"Nothing was ever sent from there."].filter(Boolean).join(" "),reading:"What it did before is being read…",present:"The past cannot be read right now, so this is only what is there today.",program:"This is the address of a program, a smart contract. So this is only what is there now.",source:e=>`This was read from BNB Chain just now. ${e}`,link:"See all of it on BscScan"},never:{title:"Nothing there yet",text:e=>`${e} has never sent anything on BNB Chain, and holds none of AnomaPay’s coins. Below is the example again.`},silent:{title:"No answer right now",text:e=>`No public server answers at the moment. The address can be seen by everyone all the same: ${e}. Below is the example again.`,link:"look on BscScan"},pot:{link:"No address at hand? Look up AnomaPay’s own.",title:"AnomaPay’s own address",text:(e,t)=>`The money of everybody who uses AnomaPay on BNB Chain is held at ${e}. This was read just now. ${t}`,flow:{name:"Money in and out",text:"Every payment, one by one"},whose:["Who owns how much now","Who made which trade"],openNote:"Anyone can look there, just as you did now.",note:"If you put money in, it is there too, among all the rest. The public record does not say who owns which part of it."},anyone:"What anyone finds there",nowhere:"What is not written there",ordinary:"With an ordinary trading bot",here:"With AnomaEASY",in:"Money in",trades:"Trades",did:"Trades and payments",holds:"Holds now",result:"Profit or loss",worth:"Worth",into:(e="")=>e?`${e} into AnomaPay`:"Into AnomaPay",gone:e=>`${e} sent`,atLeast:e=>`At least ${e}`,more:e=>`And ${e} more`,andMore:e=>` and ${e} more`,looking:"Looking…",none:"None found",noneOf:e=>`None in the last ${e} transactions`,glance:"None where we looked",ordinaryNote:"Whoever finds this address sees all of it, forever, and can copy each trade as it happens.",hereNote:"They see that money went into AnomaPay. The trades after that do not carry this address.",sameNote:"Had this been done inside AnomaPay, they would see that money went in. The trades after that would not carry this address.",copy:'Copying is automatic by now. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode’s public guide</a> builds a BNB Chain bot that repeats the purchases of any wallet you point it at.'},hide:{head:"How well hidden?<br>The bot tells you.",sub:"AnomaPay takes your address off the trade. The time and the amount stay. If those would give you away, the bot says so before you approve. You are hidden once ten others have put in as much since you did.",since:e=>`Since you put money in, <b>${e?`${e} ${e===1?"other has":"others have"}`:"nobody else has"}</b> put in as much as you trade now.`,slider:"How many others have put in as much",ends:["Nobody","20 others"],ask:"Could a stranger tell that it was you?",says:e=>e?e<Se?`A stranger is down to ${e+1} people, and you are one of them.`:`It could be any of these ${e+1} people.`:"As far as anybody can see, only you can have made this trade.",meter:"How well hidden",dots:e=>e?e===1?"The lime one is you. The other one has put in as much, too.":`The lime one is you. The ${e} others have put in as much, too.`:"The lime one is you, and nobody else is there.",find:"Which one is you?",today:"On BNB Chain right now",then:"On BNB Chain in December 2026",times:e=>e?lt(e):"never",counted:e=>`So often others have put in as much in the last 4 weeks. Read from BNB Chain just now: AnomaPay holds ${e} USDT. Small trades are hidden sooner, and everyone who puts money in hides all the others, too.`,older:e=>`So often others had put in as much in the 4 weeks up to December 26, 2026. AnomaPay held ${e} USDT then. Small trades are hidden sooner, and everyone who puts money in hides all the others, too.`,rule:"The bot goes by the same rule. All money in AnomaPay lies at one address, so everyone can see how much comes in. It is a rule of thumb and can be wrong: it may be the same person twice."},steps:{head:"From Start to your first trade",sub:"Five taps to a first trade with pretend money, Telegram’s own question included. With real money you also write down 24 words and put in USDT.",list:[["Open an account","One tap opens it. Nobody asks for a name or an email. The key that moves money is made on your phone and stays there. Four digits from the chat connect it with the bot."],["Put in a little USDT","Send it to your own deposit address, the first time with a little BNB. One tap moves it into your hidden account. The longer it rests there, the better you are hidden."],["Order in the chat, approve in the app","Type “buy $10 PEPE”. The app shows what it costs and what others will see. Money moves only when you press “Approve”."],["Check what others see","About a minute later the trade is done. One switch shows your account the way others see it."]],care:"This is new and nobody has audited it. Start with very little.",alt:["The first screen of the app, with the button that opens an account","The deposit address as a QR code and as text, with the button that copies it","The approval screen: what others will see, the fee, and the button that moves the money","The account as others see it, covered with black glass. Behind it, in red, looks out what an ordinary bot would show: the address"]},who:{head:"The bot can look.<br>Only your phone can pay.",sub:"The bot’s server keeps view-only keys, so it can see your balance and warn you in time. The key that moves money is created on your phone and never leaves it.",cols:["What you have","What you trade","Who you are","Can spend it"],sees:"What each one sees",rows:[["You","Everything.","All of it","All of it","Only you know","Yes, by approving"],["The bot’s server","What you have and trade, and your Telegram account.","Sees it, to warn you in time","Sees it","Your Telegram account","No"],["Telegram","What the chat says, and your account.","Only what the chat says","Only what the chat says","Your Telegram account","Not from its servers"],["AnomaPay’s servers","Each trade with its amounts, your deposit address and your IP address. So they can add up what you have. No name.","Can add it up from your trades","See it, to hide who did it","No name, but your deposit address and IP address","No"],["Public servers the app asks","Your IP address, and one of them your deposit address, too. Another one learns of a trade of yours only when you look it up.","Only what waits at your deposit address","The trade, not whose it is","Your IP address, and one of them your deposit address","No"],["Everyone else","The trades, not whose they are.","#","The trade, not whose it is","#","No"]],broken:{head:"If somebody breaks in",list:[["The bot’s server","They could read your balance, but not pay. They could also write to you as the bot, or show you a tampered app when you open it from the chat, and that one could take your money. The app on this page does not come from this server."],["Telegram","They could read your orders and the bot’s answers, as Telegram itself can. Where its app opens ours, your key is kept there as well, so you trust it the way you trust the phone. The app works without Telegram, too. Only the messages are gone then."]]},keepsHead:"What the bot’s server writes down",keeps:"Your Telegram ID, your language and your time zone. If you let it watch your account, also the addresses and view-only keys, your trades, limits, alerts and scheduled buys. It writes down no names and no messages, and gathers no statistics about you. Send <code>/forget</code> to the bot, and it deletes all of this at once.",prove:"Do not take our word for it",proveSub:'On every change to the code, a test opens an account the way a phone does, takes everything the bot’s server has and tries to pay with it. It cannot. What an intruder could still do is described <a href="#broken">below</a>.',proof:{test:"The test",runs:"Every run of it"},cases:{head:"What happens to bots that can pay",list:[["$3 million",'drained from 11 users of <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a>, September 2024'],["$953,000",'drained from 48 wallets of <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> users, October 2026']],end:"If a bot can send your money, so can whoever breaks into it. Both promised to pay it back."}},first:{head:"It speaks first.<br>You decide.",sub:"Here there is no address to watch, so apps that keep an eye on a wallet are blind. This bot has a key that only looks. It warns you, and waits for your answer.",fall:(e,t)=>`Make ${e} fall ${t}% in the chat`,chat:"Back to the chat",note:"Three of its real messages on a locked phone, with example numbers. Anything about your own coins arrives covered. Tap to see it.",now:"Now",yesterday:e=>`Yesterday, ${e}`},shelf:{head:e=>`${e} things to trade`,sub:"All paid in USDT, all inside AnomaPay. Tap one to try it in the chat.",close:"Close",memes:"Memecoins",stocks:"Stock tokens",coins:"Coins and gold"},limits:{head:"What it cannot hide",list:[["The trade itself","What was swapped, how much and when is in the public record. Only your address is missing."],["Money going in and out","Your deposit address and the address you send to are ordinary ones. Everyone can see them, and the amounts."],["A small crowd","AnomaPay on BNB Chain is young. # The fewer they are, the easier a guess. So the bot counts them for you. Everyone who puts money in hides all the others, too."],["A large sum","Everyone can see how much AnomaPay holds in total. Whoever trades a large part of it is easy to find, however long they wait."],["A coin hardly anybody has there","Right now that is most of what can be traded. Buy such a coin, and nearly all of it in AnomaPay is yours. So everyone can see how much that person has, and that buyer and seller are the same. Not who it is."]],few:(e,t)=>`In the last 4 weeks others put in 1 USDT or more ${e}×, and 10 USDT or more ${t?`only ${t}×`:"not once"}.`,fewThen:(e,t)=>`In the 4 weeks up to December 26, 2026, others put in 1 USDT or more ${e}×, and 10 USDT or more ${t?`only ${t}×`:"not once"}.`},ask:{head:"Questions",bot:"Ask the bot in the chat",say:"questions",else:"Ask something else on GitHub",list:[["AnomaPay has an app of its own. What does this bot add?",'You can trade privately in their app, too. Here you also learn whether it worked: before you approve, the bot says how easily a stranger could tell that this trade is yours, and what would hide it better. It watches prices and your hidden balance, and speaks first. An order is one line of chat. Anoma describes its own Telegram bot as <a href="https://anoma.net/blog/anomapay-v1-is-live" rel="noopener" target="_blank">a way to pay your Telegram contacts and to manage what you have</a>.'],["Why should a bot’s server see my balance?","It has to, to warn you by itself. It gets a view-only key and no key that moves money. If you would rather not have that, use the app alone, in a browser: the warning before each trade is worked out on your phone, and neither Telegram nor the bot’s server learns anything. Or run the bot yourself. If you write /forget to it, it deletes what it knows about you."],["Do I have to wait before I trade?","No. From the first trade on, whatever the amount, there is no address that anybody could follow or copy. What a stranger can guess at first is which deposit a trade came from, by its time and amount. If the money came straight from an exchange, only the exchange knows whose deposit that was. And once ten others have put in as much, the guess fails as well."],["Is this a way around the rules?",'No. Every deposit, trade and payment goes through AnomaPay’s servers. <a href="https://docs.anoma.net/anoma-pay-trust-model" rel="noopener" target="_blank">Anoma says</a> that AnomaPay follows the rules on knowing customers and against money laundering, and that whoever runs those servers checks for that. This bot adds no way around it.'],["What is AnomaPay?",'<a href="https://anomapay.app/" rel="noopener" target="_blank">A private payment system</a> by Anoma. You put money in from an ordinary address. What you do inside is written to the public record without saying who did it.'],["Did Anoma or Binance make this?","No. AnomaEASY is an independent, open-source project. It uses AnomaPay’s public servers and Anoma’s open-source toolkit."],["What does it cost?","The bot takes nothing. AnomaPay charges a fee for carrying out a trade. It was about 0.03 USDT as far as we know. The price can also be a little worse than the market’s. The app shows both before you approve."],["How long does a trade take?",'About a minute. Anoma names <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">13 seconds for a typical transaction</a>. The time goes into hiding who did it, so this is not for racing others to a coin. You can close the app, and the bot tells you when it is done.'],["Are the stock tokens real shares?",'Not the share itself: what you hold is a token. <a href="https://anoma.net/blog/introducing-tokenized-stocks-on-anomapay" rel="noopener" target="_blank">Anoma says</a> that each is backed by one real share, kept by a custodian. Only a Sandisk token stands for eight.'],["What if I lose my phone?","Your 24 words bring everything back on a new one. Without the words nobody can do that: not the bot, and not us."],["What if the bot disappears?","Your money is in AnomaPay, not with the bot. Your 24 words open the same account in any browser, without the bot. Without them it would be out of reach, because only a page at the bot’s own address can get at the key on your phone. So the app shows you where to send money only after you have written them down."],["Does Telegram allow this?",'Yes, for an ordinary bot. <a href="https://core.telegram.org/bots/blockchain-guidelines" rel="noopener" target="_blank">Its rules</a> allow crypto on screens that open inside Telegram, the Mini Apps, only on another blockchain, TON. Bots without such screens are free of that. So the buttons of this bot open your phone’s browser.'],["What if AnomaPay stops?",'Then you cannot trade or take money out here until it runs again. Anoma <a href="https://docs.anoma.net/anoma-pay-protocol-adapter" rel="noopener" target="_blank">says</a> that anyone could run its servers on their own, but this app does not. In November 2026 AnomaPay <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">froze accounts for a time</a>, to protect the money in them while a fault was being repaired. Put in only what you can wait for.'],["Where does it work?","Wherever AnomaPay serves. It does not serve the United States, for example. Practice works everywhere."],["Should I use a lot of money?","No. This is new and nobody has audited it. So start with very little."]]},end:{head:"Let them look.",sub:"The trade is there for everyone. Who made it is not.",unofficial:"Unofficial and open source, not made by Anoma, AnomaPay, Binance or Telegram. It takes no fee itself; AnomaPay does. For adults (18+) and personal use.",entry:"An entry to the BNB Chain Privacy Hackathon, AnomaPay track.",licence:"MIT licence",others:"Open-source licences"}},Hd={title:"AnomaEASY: 거래는 보여도, 누군지는 안 보입니다",about:"거래한 사람을 가려 주는 결제 시스템 AnomaPay 안에서 거래하는 BNB Chain 텔레그램 봇입니다. 공개 기록에는 무엇을 얼마나 언제 거래했는지가 남고, 누가 했는지는 남지 않습니다. 이 페이지에서 가짜 돈으로 진짜 봇을 써 보세요.",otherLang:"English",menu:"메뉴",nav:{seen:"남이 보는 것",hidden:"얼마나 잘 숨었나",how:"시작하는 법",who:"누가 무엇을 보나",limits:"숨겨 주지 못하는 것",questions:"자주 묻는 것"},source:"소스 코드",wallet:{have:"이 브라우저에 내 계좌가 있습니다.",open:"계좌 열기"},paper:{here:"이 거래",ordinary:"보통 봇이었다면",asOrdinary:"보통 봇이었다면",cap:"BNB Chain 공개 기록",anyone:"누구나 봄",time:"시각",paid:"낸 것",got:"받은 것",trader:"거래한 사람",hidden:"가려짐",covered:"가려짐. 누르면 보입니다."},eyes:{view:"보기",mine:"내가 보는 것",others:"남이 보는 것"},key:{mine:"돈은 나만 씁니다",naked:"보통 봇은 다 보입니다",glass:"얼마나 숨었는지 말해 줍니다"},film:{name:"AnomaEASY 소개 영상",close:"닫기",subtitles:{en:"영어",ko:"한국어"}},hero:{one:"거래는 보여도,",two:["","누군지","는 안 보입니다."],what:e=>`BNB Chain의 밈코인, 주식 토큰, 코인 ${e}가지를 사고파는 텔레그램 봇입니다.`,all:"전부 보기",sub:'지갑 주소는 <a href="https://anomapay.app/" rel="noopener" target="_blank">AnomaPay</a>가 거래에서 지워 줍니다. 그래도 들킬 거래라면, 승인하기 전에 봇이 말해 줍니다.',telegram:"텔레그램에서 열기",app:"앱 열기",film:"영상",length:"2분 19초",bar:{telegram:'<span class="more">텔레그램에서 </span>열기',app:"앱 열기",back:"써 보기"},soon:"텔레그램 봇은 아직 열지 않았습니다.<br>이 페이지 채팅창에서 진짜 봇 코드가 돌고 있습니다.",out:"같은 거래입니다. <span>내 주소만 없습니다.</span>",outYours:"방금 거래하셨습니다. 진짜 돈이었다면 공개 기록에 이렇게 남습니다",found:"남이 무엇을 알아내는지 보기",example:"예시",now:"방금",own:"공개 기록에 남지 않습니다",shut:"남에게는 안 보입니다. 누르면 돌아옵니다.",real:"진짜 봇 코드가 이 페이지 안에서 돌고 있습니다."},chat:{label:"봇 써 보기",prices:{none:"가짜 돈",live:"진짜 가격, 가짜 돈",made:"예시 가격, 가짜 돈"},madeUp:"지금 가격을 받아 오지 못해서, 이 페이지는 예시 가격을 씁니다.",again:"처음부터",placeholder:"봇에게 보내기",send:"보내기",typing:"봇이 쓰는 중",failed:"여기서 문제가 생겼습니다. 다시 한번 해 주세요.",first:["페페 10달러 사","내 돈 가져갈 수 있어?","테슬라 25달러 사","비앤비 5% 오르면 알려줘"],guide:{order:"써 보세요. “페페 10달러 사”를 누르세요",joins:e=>`봇이 말립니다. “${e}”를 누르세요`,approve:"이제 “승인”을 누르세요",need:"먼저 사야 떨어뜨려 볼 수 있습니다. “승인”을 누르세요",sell:"“전부 판매”를 누르고, 봇이 무엇을 알아내는지 읽어 보세요",read:"승인하기 전에 눈 표시가 있는 줄을 읽어 보세요",others:"끝났습니다. 맨 위 “남이 보는 것”을 누르세요",fall:"이제 가격을 떨어뜨려 보세요. 봇이 먼저 말을 겁니다",look:"남이 이 거래에서 무엇을 알아내는지 보세요"},traded:["남이 보는 것","잔고"],fallen:["남이 보는 것","매일 9시 비앤비 5달러 사줘","한도"],fall:(e,t)=>`${e} ${t}% 떨어뜨려 보기`,fell:(e,t)=>`${e} 가격을 ${t}% 떨어뜨렸습니다. 이 페이지에서만 그렇습니다`},look:{head:"이제 내 주소를 찾아보세요",sub:"BNB Chain에서는 누구나 아무 주소나 찾아볼 수 있습니다. 로그인도 허락도 필요 없고, 누가 봤는지 나는 알 수 없습니다. 내 주소로 해 보세요.",label:"내 지갑 주소",placeholder:"내 지갑 주소, 0x…",go:"찾아보기",told:"누르면 공개 서버(Alchemy, 답이 없으면 다른 곳)가 이 주소와 내 IP 주소를 받습니다. 다른 사이트도 마찬가지입니다. 이 페이지는 아무것도 저장하지 않습니다.",odd:{words:"지갑의 비밀 단어처럼 보입니다. 어떤 웹사이트에도 붙여 넣지 마세요. 아무 데도 보내지 않았고, 칸은 비웠습니다.",key:"지갑의 비밀 열쇠나 거래 번호와 길이가 같습니다. 열쇠는 어떤 웹사이트에도 붙여 넣지 마세요. 아무 데도 보내지 않았고, 칸은 비웠습니다. 주소는 더 짧습니다. 0x 뒤에 40자입니다.",nothing:"주소를 먼저 붙여 넣어 주세요. 0x 뒤에 40자입니다.",length:e=>`주소는 0x 뒤에 40자입니다. 지금은 ${e}자입니다.`,name:"이 페이지는 이름으로 찾지 못합니다. 주소를 그대로 붙여 넣어 주세요. 0x 뒤에 40자입니다.",anomapay:"AnomaPay 주소입니다. 공개 기록 어디에도 적히지 않으므로 찾을 것이 없습니다.",else:"BNB Chain 주소가 아닙니다. 주소는 0x 뒤에 40자입니다."},example:{title:"예시입니다",text:e=>`지어낸 거래입니다. ${e} 그 거래가 여기에 나옵니다.`,link:"채팅창에서 페페를 10달러어치 사면"},own:{title:"방금 하신 연습 거래",text:"위 채팅창에서 하신 거래입니다. 진짜 돈이었다면 남이 이렇게 찾아냅니다."},found:{facts:(e,t,o)=>[e&&`${e}부터 쓰였습니다.`,t?`직접 남긴 기록은 ${t.toLocaleString("en-US")}건입니다.`:!o&&"여기서 나간 돈은 없습니다."].filter(Boolean).join(" "),reading:"지난 거래를 읽고 있습니다…",present:"지난 거래는 지금 읽을 수 없습니다. 그래서 오늘 가진 것만 나옵니다.",program:"프로그램(스마트 컨트랙트)의 주소입니다. 그래서 지금 가진 것만 나옵니다.",source:e=>`방금 BNB Chain에서 읽었습니다. ${e}`,link:"BscScan에서 전부 보기"},never:{title:"아직 아무것도 없습니다",text:e=>`${e} 주소는 BNB Chain에서 아무것도 보낸 적이 없고, AnomaPay에 있는 코인도 들어 있지 않습니다. 아래는 다시 예시입니다.`},silent:{title:"지금은 답이 없습니다",text:e=>`공개 서버가 지금 답하지 않습니다. 그래도 이 주소는 누구나 볼 수 있습니다(${e}). 아래는 다시 예시입니다.`,link:"BscScan에서 보기"},pot:{link:"넣을 주소가 없으면 AnomaPay의 주소를 찾아보세요",title:"AnomaPay의 주소",text:(e,t)=>`BNB Chain에서 AnomaPay를 쓰는 모든 사람의 돈이 ${e} 주소에 있습니다. 방금 읽은 내용입니다. ${t}`,flow:{name:"들어오고 나간 돈",text:"한 건 한 건 전부"},whose:["지금 누구 돈이 얼마인지","어느 거래를 누가 했는지"],openNote:"방금 하신 것처럼 누구나 찾아볼 수 있습니다.",note:"내가 넣은 돈도 여기에 다른 돈과 함께 있습니다. 그중 어느 만큼이 누구 것인지는 공개 기록에 적혀 있지 않습니다."},anyone:"누구나 여기서 찾아내는 것",nowhere:"여기에 적혀 있지 않은 것",ordinary:"보통 거래 봇을 썼다면",here:"AnomaEASY를 썼다면",in:"들어온 돈",trades:"거래",did:"거래와 송금",holds:"지금 가진 것",result:"손익",worth:"모두 합쳐",into:e=>e?`AnomaPay에 ${e} 넣음`:"AnomaPay에 넣음",gone:e=>`${e} 보냄`,atLeast:e=>`${e} 이상`,more:e=>`외 ${e}가지`,andMore:e=>` 외 ${e}가지`,looking:"찾는 중…",none:"찾은 것 없음",noneOf:e=>`최근 기록 ${e}건에는 없음`,glance:"찾아본 곳에는 없음",ordinaryNote:"이 주소를 찾은 사람은 전부를 계속 볼 수 있고, 거래할 때마다 따라 할 수 있습니다.",hereNote:"AnomaPay에 돈이 들어간 것까지는 보입니다. 그다음 거래에는 이 주소가 남지 않습니다.",sameNote:"같은 일을 AnomaPay 안에서 했다면, 돈이 들어간 것까지만 보입니다. 그다음 거래에는 이 주소가 남지 않습니다.",copy:'따라 사는 일은 이미 자동입니다. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode의 공개 안내서</a>대로 하면, 정해 둔 지갑이 사는 것을 그대로 따라 사는 BNB Chain 봇이 만들어집니다.'},hide:{head:"얼마나 잘 숨었는지도<br>봇이 말해 줍니다",sub:"지갑 주소는 AnomaPay가 지웁니다. 시각과 금액은 남습니다. 그것으로 들킬 거래라면, 승인하기 전에 봇이 말해 줍니다. 내가 넣은 뒤로 다른 열 명이 그만큼 넣으면 잘 숨습니다.",since:e=>e?`내가 돈을 넣은 뒤로 <b>다른 ${e}명이</b> 이번에 거래하는 만큼 넣었습니다.`:"내가 돈을 넣은 뒤로 이번에 거래하는 만큼 넣은 사람이 <b>아무도 없습니다.</b>",slider:"그만큼 넣은 다른 사람 수",ends:["아무도 없음","20명"],ask:"누가 했는지 남이 알 수 있을까요?",says:e=>e?e<Se?`남이 ${e+1}명까지 좁힐 수 있고, 그중 하나가 나입니다.`:`이 ${e+1}명 가운데 누구일 수도 있습니다.`:"누가 봐도 이 거래를 할 수 있던 사람은 나뿐입니다.",meter:"얼마나 잘 숨었나",dots:e=>e?`연두색이 나입니다. 나머지 ${e}명도 그만큼 넣었습니다.`:"연두색이 나입니다. 다른 사람은 없습니다.",find:"어느 것이 나일까요?",today:"지금 BNB Chain에서는",then:"2026년 12월 BNB Chain에서는",times:e=>e?`${e}번`:"한 번도 없음",counted:e=>`최근 4주 동안 다른 이용자가 그만큼 넣은 횟수입니다. 방금 BNB Chain에서 읽었고, AnomaPay에 지금 ${e} USDT가 있습니다. 거래가 작을수록 빨리 숨고, 돈을 넣는 사람이 늘수록 모두가 더 잘 숨습니다.`,older:e=>`2026년 12월 26일까지 4주 동안 다른 이용자가 그만큼 넣은 횟수입니다. 그날 AnomaPay에 ${e} USDT가 있었습니다. 거래가 작을수록 빨리 숨고, 돈을 넣는 사람이 늘수록 모두가 더 잘 숨습니다.`,rule:"봇도 같은 규칙을 씁니다. AnomaPay에 있는 돈은 모두 한 주소에 있어서, 얼마가 들어오는지 누구나 봅니다. 어림짐작이라 틀릴 수 있습니다. 같은 사람이 두 번 넣었을 수도 있습니다."},steps:{head:"시작부터 첫 거래까지",sub:"가짜 돈이면 다섯 번 눌러 첫 거래를 합니다. 텔레그램이 화면을 열지 묻는 것까지 센 수입니다. 진짜 돈이면 24개 단어를 적어 두고 USDT를 넣는 일이 더 있습니다.",list:[["계좌를 엽니다","한 번 누르면 생깁니다. 이름도 이메일도 묻지 않습니다. 돈을 움직이는 열쇠는 내 폰에서 만들어지고 거기에만 있습니다. 채팅에 온 숫자 4개를 입력하면 봇과 이어집니다."],["USDT를 조금 넣습니다","내 입금 주소로 보냅니다. 처음 한 번은 BNB도 조금 필요합니다. 한 번 누르면 비공개 계좌로 옮겨지고, 오래 둘수록 더 잘 숨습니다."],["채팅에서 주문하고 앱에서 승인합니다","“페페 10달러 사”라고 보냅니다. 드는 돈과 남에게 보일 것이 앱에 나옵니다. 돈은 “승인”을 눌러야 움직입니다."],["남이 보는 것을 확인합니다","1분쯤 뒤 거래가 끝납니다. 스위치를 누르면 내 계좌가 남에게 보이는 모습 그대로 나옵니다."]],care:"새로 만든 것이고 보안 감사를 받지 않았습니다. 아주 적은 돈으로 시작하세요.",alt:["계좌 만들기 버튼이 있는 앱의 첫 화면","QR 코드와 글자로 나온 입금 주소. 그 아래에 복사 버튼","승인 화면. 남에게 보일 것, 수수료, 돈을 움직이는 버튼","검은 유리로 가려진, 남에게 보이는 내 계좌. 그 뒤로 보통 봇이었다면 보였을 주소가 빨갛게 나와 있음"]},who:{head:"봇은 볼 수만 있습니다.<br>돈은 내 폰만 움직입니다.",sub:"봇 서버에는 보기 전용 열쇠가 있습니다. 그래서 잔고를 보고 제때 알려 줄 수 있습니다. 돈을 움직이는 열쇠는 내 폰에서 만들어지고 밖으로 나가지 않습니다.",cols:["가진 것","거래 내용","내가 누구인지","돈을 쓸 수 있나"],sees:"무엇을 보나",rows:[["나","전부 봅니다.","전부","전부","나만 압니다","예, 승인하면"],["봇 서버","잔고와 거래, 내 텔레그램 계정을 봅니다.","제때 알리려고 봅니다","봅니다","내 텔레그램 계정","아니요"],["텔레그램","채팅에 나온 것과 내 계정을 봅니다.","채팅에 나온 만큼만","채팅에 나온 만큼만","내 텔레그램 계정","서버에서는 못 씁니다"],["AnomaPay 서버","거래와 금액, 입금 주소, IP 주소를 봅니다. 그래서 가진 돈도 더해 볼 수 있습니다. 이름은 모릅니다.","거래를 더하면 알 수 있습니다","누가 했는지 가리느라 봅니다","이름은 모르고, 입금 주소와 IP 주소는 압니다","아니요"],["앱이 물어보는 공개 서버","IP 주소를 보고, 그중 한 곳은 입금 주소도 봅니다. 다른 한 곳은 내가 거래 기록을 찾아볼 때만 어느 거래인지 압니다.","입금 주소에 와 있는 돈만","거래만, 누구 것인지는 모름","IP 주소, 그중 한 곳은 입금 주소도","아니요"],["그 밖의 모두","거래만 봅니다. 누가 했는지는 모릅니다.","#","거래만, 누구 것인지는 모름","#","아니요"]],broken:{head:"누가 침입하면",list:[["봇 서버","잔고를 읽을 수는 있어도 돈을 보낼 수는 없습니다. 하지만 봇 이름으로 메시지를 보내거나, 채팅에서 앱을 열 때 조작된 앱을 보여 줄 수 있습니다. 그 앱은 돈을 가져갈 수 있습니다. 이 페이지에서 여는 앱은 이 서버에서 오지 않습니다."],["텔레그램","내 주문과 봇의 대답을 읽을 수 있습니다. 텔레그램도 볼 수 있습니다. 텔레그램 앱이 이 앱을 열면 내 열쇠도 거기에 보관되니, 폰을 믿는 만큼 텔레그램 앱도 믿는 셈입니다. 앱은 텔레그램 없이도 됩니다. 먼저 말을 거는 봇만 없습니다."]]},keepsHead:"봇 서버가 적어 두는 것",keeps:"텔레그램 ID, 언어, 시간대입니다. 계좌를 지켜보게 했다면 그 계좌의 주소와 보기 전용 열쇠, 거래, 한도, 알림, 예약 구매도 적어 둡니다. 이름과 메시지는 적지 않고, 이용 통계도 모으지 않습니다. 봇에게 <code>/forget</code>을 보내면 이 모두를 바로 지웁니다.",prove:"말로만 믿지 마세요",proveSub:'코드를 바꿀 때마다 시험이 하나 돕니다. 폰이 하는 그대로 계좌를 열고, 봇 서버에 있는 것을 전부 꺼내 그것으로 돈을 보내 봅니다. 보낼 수 없습니다. 그래도 침입한 사람이 할 수 있는 일은 <a href="#broken">아래</a>에 적었습니다.',proof:{test:"시험 코드",runs:"지금까지의 실행 기록"},cases:{head:"돈을 보낼 수 있는 봇에 생긴 일",list:[["300만 달러",'2024년 9월, <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a> 이용자 11명에게서 빠져나감'],["95만 3천 달러",'2026년 10월, <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> 이용자의 지갑 48개에서 빠져나감']],end:"봇이 내 돈을 보낼 수 있으면, 그 봇을 해킹한 사람도 보낼 수 있습니다. 두 곳 모두 돌려주겠다고 했습니다."}},first:{head:"봇이 먼저 말하고,<br>결정은 내가 합니다",sub:"여기에는 지켜볼 주소가 없습니다. 그래서 지갑을 지켜보다 알려 주는 앱도 소용이 없습니다. 이 봇은 보기 전용 열쇠로 지켜보다가 알려 주고, 대답을 기다립니다.",fall:(e,t)=>`채팅창에서 ${e} ${t}% 떨어뜨려 보기`,chat:"채팅창으로 돌아가기",note:"봇이 실제로 보내는 메시지 세 개를 잠긴 폰에 띄운 모습입니다. 숫자는 예시입니다. 내 코인에 대한 내용은 가려져서 오고, 누르면 보입니다.",now:"지금",yesterday:e=>`어제 ${e}`},shelf:{head:e=>`거래할 수 있는 것 ${e}가지`,sub:"모두 AnomaPay 안에서 USDT로 사고팝니다. 누르면 채팅창에서 바로 해 볼 수 있습니다.",close:"닫기",memes:"밈코인",stocks:"주식 토큰",coins:"코인과 금"},limits:{head:"숨겨 주지 못하는 것",list:[["거래 자체","무엇을 얼마나 언제 바꿨는지는 공개 기록에 남습니다. 빠지는 것은 내 주소뿐입니다."],["들어오고 나가는 돈","입금 주소와 돈을 보내는 주소는 보통 주소입니다. 주소도 금액도 누구나 볼 수 있습니다."],["아직 적은 사람 수","BNB Chain의 AnomaPay는 나온 지 얼마 안 됐습니다. # 적을수록 짐작하기 쉽습니다. 그래서 봇이 대신 세어 줍니다. 돈을 넣는 사람이 늘수록 모두가 더 잘 숨습니다."],["큰 금액","AnomaPay에 모두 얼마가 들어 있는지는 누구나 볼 수 있습니다. 그 가운데 큰 몫을 거래하면, 아무리 기다려도 눈에 띕니다."],["남들이 거의 갖지 않은 코인","지금은 거래할 수 있는 것의 대부분이 그렇습니다. 그런 코인을 사면 AnomaPay에 있는 그 코인이 거의 다 내 것입니다. 그래서 그 사람이 얼마나 가졌는지, 산 사람과 판 사람이 같다는 것까지 누구나 압니다. 누구인지는 모릅니다."]],few:(e,t)=>`최근 4주 동안 다른 이용자가 1 USDT 이상을 넣은 일은 ${e}번이고, 10 USDT 이상은 ${t?`${t}번뿐입니다`:"한 번도 없었습니다"}.`,fewThen:(e,t)=>`2026년 12월 26일까지 4주 동안 다른 이용자가 1 USDT 이상을 넣은 일은 ${e}번이고, 10 USDT 이상은 ${t?`${t}번뿐이었습니다`:"한 번도 없었습니다"}.`},ask:{head:"자주 묻는 것",bot:"채팅에서 봇에게 물어보기",say:"질문",else:"다른 질문은 GitHub에 남겨 주세요",list:[["AnomaPay에도 앱이 있는데, 이 봇은 무엇이 다른가요?",'거래한 사람을 가리는 것은 AnomaPay 앱에서도 됩니다. 이 봇은 정말로 가려졌는지까지 말해 줍니다. 승인하기 전에, 누가 했는지 남이 얼마나 쉽게 알 수 있는지와 어떻게 하면 더 잘 숨는지 알려 줍니다. 가격과 비공개 계좌의 잔고를 지켜보다가 먼저 말을 겁니다. 주문은 채팅 한 줄이면 됩니다. Anoma는 직접 만든 텔레그램 봇을 <a href="https://anoma.net/blog/anomapay-v1-is-live" rel="noopener" target="_blank">텔레그램 연락처와 돈을 주고받고 자산을 관리하는 봇</a>으로 소개합니다.'],["봇 서버가 왜 내 잔고를 보나요?","먼저 알려 주려면 볼 수밖에 없습니다. 봇 서버는 보기 전용 열쇠만 받고, 돈을 움직이는 열쇠는 받지 않습니다. 그것도 싫으면 브라우저에서 앱만 쓰세요. 거래하기 전의 경고는 폰이 스스로 계산하고, 텔레그램도 봇 서버도 아무것도 모릅니다. 봇을 직접 돌릴 수도 있습니다. 봇에게 /forget을 보내면 나에 대해 아는 것을 모두 지웁니다."],["거래하기 전에 꼭 기다려야 하나요?","아닙니다. 첫 거래부터, 금액이 얼마든, 남이 따라오거나 베낄 주소가 없습니다. 처음에 남이 짐작할 수 있는 것은 이 거래가 어느 입금에서 나왔는지입니다. 시각과 금액이 단서가 됩니다. 거래소에서 바로 넣은 돈이라면, 그 입금이 누구 것인지는 거래소만 압니다. 다른 열 명이 그만큼 넣고 나면 그 짐작도 통하지 않습니다."],["규제를 피하는 도구인가요?",'아닙니다. 입금, 거래, 송금이 모두 AnomaPay의 서버를 거칩니다. <a href="https://docs.anoma.net/anoma-pay-trust-model" rel="noopener" target="_blank">Anoma의 설명</a>으로는 AnomaPay는 본인 확인과 자금세탁 방지 규정을 지키고, 서버를 운영하는 쪽이 그것을 확인합니다. 이 봇에는 그것을 피하는 길이 없습니다.'],["AnomaPay가 무엇인가요?",'Anoma가 만든, <a href="https://anomapay.app/" rel="noopener" target="_blank">거래한 사람을 가려 주는 결제 시스템</a>입니다. 보통 주소에서 돈을 넣습니다. 그 안에서 한 일은 공개 기록에 남지만, 누가 했는지는 적히지 않습니다.'],["Anoma나 Binance가 만든 것인가요?","아닙니다. AnomaEASY는 비공식 오픈소스 프로젝트입니다. AnomaPay의 공개 서버와 Anoma의 오픈소스 도구를 씁니다."],["비용은 얼마인가요?","봇은 아무것도 받지 않습니다. 거래를 처리하는 수수료를 AnomaPay가 받습니다. 한 번에 0.03 USDT쯤이었습니다. 가격이 시장보다 조금 나쁠 수도 있습니다. 둘 다 승인하기 전에 앱에 나옵니다."],["거래는 얼마나 걸리나요?",'1분쯤 걸립니다. Anoma는 <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">보통 13초</a>라고 소개합니다. 누가 했는지 가리는 데 드는 시간입니다. 그래서 남보다 먼저 사는 용도로는 맞지 않습니다. 앱을 닫아도 되고, 끝나면 봇이 알려 줍니다.'],["주식 토큰은 진짜 주식인가요?",'주식 그 자체는 아니고, 갖게 되는 것은 토큰입니다. <a href="https://anoma.net/blog/introducing-tokenized-stocks-on-anomapay" rel="noopener" target="_blank">Anoma의 설명</a>으로는 토큰마다 진짜 주식 한 주를 수탁 기관이 보관합니다. 샌디스크만 토큰 하나가 여덟 주입니다.'],["폰을 잃어버리면요?","24개 단어가 있으면 새 폰에서 전부 되찾습니다. 단어가 없으면 봇도, 만든 사람도 되찾아 줄 수 없습니다."],["봇이 사라지면요?","돈은 봇이 아니라 AnomaPay 안에 있습니다. 24개 단어가 있으면 봇 없이도 아무 브라우저에서나 같은 계좌를 엽니다. 단어가 없으면 돈을 꺼낼 수 없습니다. 폰에 있는 열쇠는 봇의 주소에서 연 화면만 꺼낼 수 있기 때문입니다. 그래서 앱은 단어를 적어 둔 다음에야 입금 주소를 보여 줍니다."],["텔레그램이 이런 봇을 허용하나요?",'보통 봇이라면 허용합니다. <a href="https://core.telegram.org/bots/blockchain-guidelines" rel="noopener" target="_blank">텔레그램 규칙</a>은 텔레그램 안에서 열리는 화면(미니앱)에서만 코인을 TON 체인으로 제한합니다. 그런 화면이 없는 봇은 여기에 걸리지 않습니다. 그래서 이 봇의 버튼은 폰의 브라우저를 엽니다.'],["AnomaPay가 멈추면요?",'다시 돌 때까지는 여기서 거래하거나 돈을 뺄 수 없습니다. <a href="https://docs.anoma.net/anoma-pay-protocol-adapter" rel="noopener" target="_blank">Anoma의 설명</a>으로는 누구나 그 서버를 직접 돌릴 수 있지만, 이 앱에는 그런 기능이 없습니다. 2026년 11월에는 고장을 고치는 동안 돈을 지키려고 <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">한동안 계좌를 멈춘 일</a>이 있었습니다. 기다릴 수 있는 돈만 넣으세요.'],["어디서 쓸 수 있나요?","AnomaPay가 서비스하는 곳에서 됩니다. 예를 들어 미국에서는 안 됩니다. 연습은 어디서나 됩니다."],["큰돈을 넣어도 되나요?","아니요. 새로 만든 것이고 보안 감사를 받지 않았습니다. 아주 적은 돈으로 시작하세요."]]},end:{head:"볼 테면 보라고 하세요.",sub:"거래는 누구에게나 보입니다. 누군지는 안 보입니다.",unofficial:"비공식 오픈소스입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 봇이 받는 수수료는 없고, AnomaPay 수수료는 따로 있습니다. 만 18세 이상이 개인 용도로만 쓸 수 있습니다.",entry:"BNB Chain Privacy Hackathon, AnomaPay 트랙 출품작입니다.",licence:"MIT 라이선스",others:"오픈소스 라이선스"}},ae={en:Rd,ko:Hd},Bt=(e,t)=>{const o=_e(e.symbol,t);return Io(e.amount,o,ge(o))},Zt=(e,t)=>{const o=n=>n.length>18?n:n.replaceAll(" "," ");return e.slice(0,3).map(n=>o(Bt(n,t))).join(" + ")+(e.length>3?ae[t].look.andMore(e.length-3):"")},kr=(e,t)=>{const o=e.split(" ");return`${[...o.slice(0,-1),""].join(" ")}<span class="whole">${o.at(-1)}${xe(t,15)}</span>`},vr=e=>`<span class="whole">${zt(e)}</span>`,zn=(e,t)=>`<a href="${dc(e)}" rel="noopener noreferrer" target="_blank">${kr(t,"out")}</a>`;function Yt(e){const t=ae[e].look,o=`0.0621 ${ge(_e("TSLAB",e))}`;return{title:t.example.title,text:t.example.text(`<button type="button" class="linky" id="tryit">${kr(t.example.link,"up")}</button>`),heads:[t.ordinary,t.here],rows:[{label:t.holds,lines:[to.got,o,"72 USDT"].map(n=>({text:n}))},{label:t.result,lines:[{text:"+4.2%"}],sum:!0},{label:t.in,lines:[{text:"100 USDT"}],left:t.into("100 USDT")},{label:t.trades,lines:[{at:"18:42",text:`${to.paid} → ${to.got}`},{at:"09:15",text:`25 USDT → ${o}`}]}],notes:[`<p>${t.ordinaryNote}</p><p class="small">${t.copy}</p>`,`<p>${t.hereNote}</p>`]}}const mt=4;function Yd(e,t){const o=ae[e].look,n=t.trades.length>mt?[{text:o.more(t.trades.length-mt)}]:[];return{...Yt(e),title:o.own.title,text:o.own.text,rows:[{label:o.holds,lines:t.holds.filter(s=>s.amount>0).map(s=>({text:Bt(s,e)}))},{label:o.result,lines:[{text:t.change}],sum:!0},{label:o.in,lines:[{text:`${Ce(t.came)} USDT`}],left:o.into(`${Ce(t.came)} USDT`)},{label:o.trades,lines:[...t.trades.slice(0,mt).map(s=>({at:s.at,text:`${Bt(s.paid,e)} → ${Bt(s.got,e)}`})),...n]}]}}const qd=()=>Intl.DateTimeFormat().resolvedOptions().timeZone,_d=(e,t)=>Date.now()-e<300*864e5?dn(e,qd(),t):Kt(t,{year:"numeric",month:"short",day:"numeric"}).format(e);function Ar(e,t,o,n){const s=c=>(c.symbol===Z&&Object.keys(t).length?1:t[c.symbol]??0)*c.amount,a=[...e.holds].sort((c,l)=>s(l)-s(c)),r=a.reduce((c,l)=>c+s(l),0),i=a.slice(0,mt).map(c=>({text:Bt(c,n)}));return a.length>mt&&i.push({text:o.more(a.length-mt)}),[{label:o.holds,lines:i.length?i:[{text:o.none}]},...r>=.01?[{label:o.worth,lines:[{text:o.atLeast(st.dollars(r))}],sum:!0}]:[]]}function Bs(e,t,o,n,s=!1){const a=ae[e].look,{past:r,sent:i}=o;if(i===0&&!o.holds.length)return xr(e,a.never.title,a.never.text(vr(t)));const c=r?.since===void 0?void 0:Kt(e,{year:"numeric",month:"long"}).format(r.since),l=r?a.found.facts(c,i,r.did.length>0):s?a.found.reading:i===void 0?a.found.program:a.found.present,d=(b,O,M)=>b?b.length?b.map(Y=>({at:_d(Y.at,e),text:O(Y)})):[{text:M}]:[{text:a.looking}];return{title:zt(t),text:`<span class="facts">${l}</span>${a.found.source(zn(t,a.found.link))}`,heads:[a.anyone,a.here],rows:[...Ar(o,n,a,e),...r||s?[{label:a.in,lines:d(r?.came,b=>Zt(b.got,e),r?.glance?a.glance:a.none),left:a.into()},{label:a.did,lines:d(r?.did,b=>b.got.length?`${Zt(b.paid,e)} → ${Zt(b.got,e)}`:a.gone(Zt(b.paid,e)),r?.didOf?a.noneOf(r.didOf):a.none)}]:[]],notes:[`<p>${a.ordinaryNote}</p><p class="small">${a.copy}</p>`,`<p>${a.sameNote}</p>`]}}function zd(e,t,o,n){const s=ae[e].look;return{title:s.pot.title,text:s.pot.text(vr(t),zn(t,s.found.link)),heads:[s.anyone,s.nowhere],rows:[...Ar(o,n,s,e).filter(a=>!a.sum),{label:s.pot.flow.name,lines:[{text:s.pot.flow.text}]}],instead:s.pot.whose,notes:[`<p>${s.pot.openNote}</p>`,`<p>${s.pot.note}</p>`]}}const xr=(e,t,o)=>({...Yt(e),title:t,text:o}),Kd=(e,t)=>xr(e,ae[e].look.silent.title,ae[e].look.silent.text(zn(t,ae[e].look.silent.link)));function Sr(e,t){const o=r=>Mo(ae[e].paper.hidden,r),n=({lines:r,sum:i})=>r.map(c=>`<span class="open${i?" sum":""}">${c.at?`<small>${Q(c.at)}</small> `:""}${Q(c.text)}</span>`).join(""),s=r=>o(Math.min(15,Math.max(4,...r.map(i=>Math.round((i.text.length+(i.at?.length??0)*.8)*.56))))),a=(r,i,c,l)=>`<div class="answer ${r}"><h3>${i}</h3><div class="paper${r==="naked"?" naked":""}">${c.join("")}</div><div class="notes-of">${l}</div></div>`;return Te(a("naked",t.heads[0],t.rows.map(r=>Pt(r.label,n(r))),t.notes[0])+a("hidden",t.heads[1],t.instead?.map(r=>Pt(r,o(8)))??t.rows.map(r=>Pt(r.label,r.left?`<span>${Q(r.left)}</span>`:s(r.lines))),t.notes[1]))}const Tr=e=>Te(`<h3>${e.title}</h3><p>${e.text}</p>`),Gd=e=>{const t=ae[e].look,o=Yt(e);return`
<section class="look night" id="seen">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <form class="find" id="find" role="search" autocomplete="off">
      <label class="field">${xe("search",26)}<input id="address" type="search" maxlength="600" enterkeyhint="search" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${t.placeholder}" aria-label="${t.label}" aria-describedby="oops told"></label>
      <button class="pill" id="go">${t.go}</button>
    </form>
    <p class="oops" id="oops" aria-live="assertive" aria-atomic="true"></p>
    <div class="under small"><p id="told">${t.told}</p><button type="button" class="linky" id="pot">${t.pot.link}</button></div>
    <div class="whose" id="whose">${Tr(o)}</div>
    <div class="answers" id="answers">${Sr(e,o)}</div>
  </div>
</section>`},qe=ha(da),ft=(e,t)=>_e(e,t,qe.tokens.find(o=>o.symbol===e)),Pr=(e,t)=>`<div class="seg eyes" id="${t}" role="group" aria-label="${ae[e].eyes.view}" data-at="0">${[ae[e].eyes.mine,ae[e].eyes.others].map((o,n)=>`<button type="button" data-at="${n}" aria-pressed="${n===0}">${o}</button>`).join("")}</div>`,Mr=(e,t)=>{const o=ae[e].hero,n=`<a class="pill${t.on?" soft":""}" href="./app/">${o.app}</a>`;return`${t.on?`<a class="pill" href="${Q(t.link)}">${o.telegram}</a>`:""}${n}<a class="pill soft film" href="${ro}AnomaEASY.mp4">${xe("play",18)}${o.film}<small>${o.length}</small></a>`},ro="./film/",Vd=e=>{const t=ae[e].film,o=n=>`<track kind="captions" srclang="${n}" label="${t.subtitles[n]}" src="${ro}${n}.vtt"${n===e?" default":""}>`;return`<button type="button" class="round" aria-label="${t.close}">${xe("x",22)}</button><video controls playsinline poster="${ro}poster.webp" src="${ro}AnomaEASY.mp4">${o("en")}${o("ko")}</video><p class="spoken" aria-hidden="true"></p>`},Nr={time:"18:42:07",...to},Kn=(e,t)=>{const o=ae[e].paper,n=[[o.time,`${Q(t.time)} <small>${Q(t.note)}</small>`],[o.paid,Q(t.paid)],[o.got,Q(t.got)]],s=(a,r,i,c)=>({same:Ai(a,o.anyone,n,r),whose:o.trader,name:i,who:c});return Te(xi([s(o.cap,o.asOrdinary,o.here,Mo(o.hidden)),s(o.asOrdinary,o.cap,o.ordinary,`<span class="open">${zt(Bi)}</span>`)]))},$n=e=>Kn(e,{...Nr,note:ae[e].hero.example}),Ir=[["mine","who"],["naked","seen"],["glass","hidden"]],Qd=(e,t)=>{const o=ae[e];return`
<header class="bar-top" id="bar">
  <a class="name" href="#page">${En(32)}<b>AnomaEASY</b></a>
  <nav id="links" popover>${Object.keys(o.nav).map(n=>`<a href="#${n}"${Ir.some(([,s])=>s===n)?' class="keyed"':""}>${o.nav[n]}</a>`).join("")}<a href="${Ze}">${o.source}</a></nav>
  <button type="button" class="pill soft later" id="back">${o.hero.bar.back}${xe("up",17)}</button>
  <a class="pill later" href="${t.on?Q(t.link):"./app/"}"><span>${t.on?o.hero.bar.telegram:o.hero.bar.app}</span></a>
  <button type="button" class="lang" id="lang" lang="${e==="ko"?"en":"ko"}">${o.otherLang}</button>
  <button type="button" class="round" id="menu" popovertarget="links" aria-label="${o.menu}">${xe("menu",24)}</button>
</header>`},Jd=["meme","stock","coin"],Or=e=>Jd.map(t=>({kind:t,coins:Wt(qe,t,e)})),Er=e=>Or(e).reduce((t,{coins:o})=>t+o.length,0),Xd=e=>{const t=ae[e].shelf,o={meme:t.memes,stock:t.stocks,coin:t.coins},n=Or(e).map(({kind:s,coins:a})=>`<h3>${o[s]}<small>${a.length}</small></h3><div class="row">${a.map(r=>`<button type="button" data-coin="${Q(r.symbol)}">${lo(r.emoji)}<span>${Q(ge(r))}</span></button>`).join("")}</div>`);return`<div class="shelf" id="shelf" popover role="dialog" aria-labelledby="shelfhead"><div class="shelf-top"><h2 id="shelfhead">${t.head(Er(e))}</h2><button type="button" class="round" popovertarget="shelf" popovertargetaction="hide" aria-label="${t.close}">${xe("x",22)}</button></div><p>${t.sub}</p>${n.join("")}</div>`},Zd=(e,t)=>{const o=ae[e],[n,s,a]=o.hero.two,r=ft("PEPE",e).emoji;return`
<div class="hero">
  <div class="sides">
  <div class="out">
    <div class="say-it">
      ${$i(`${o.hero.one}<br>${n}<span class="mine secret">${s}</span>${a}`)}
      <p class="lead what">${o.hero.what(Er(e))} <button type="button" popovertarget="shelf">${o.hero.all}${xe("chev",17)}</button></p>
      <div class="sametrade">${$n(e)}<p class="told"><b>${o.hero.out}</b></p></div>
      <p class="lead">${o.hero.sub}</p>
      <div class="begin"><div class="ways">${Mr(e,t)}</div>${t.on?"":`<p class="small sub note">${o.hero.soon}</p>`}</div>
    </div>
    <div class="slot">
      <p class="told"><b id="outcap">${o.hero.out}</b><small class="small sub" id="outnote"></small></p>
      <div class="slips" id="slips">${$n(e)}</div>
    </div>
  </div>
  <div class="in" id="in">
    <div class="wall" aria-hidden="true">${lo(r)}</div>
    <div class="coins" aria-hidden="true">${["TSLAB","WBNB"].map(i=>lo(ft(i,e).emoji)).join("")}</div>
    <div class="in-top"><p class="own" id="own">${o.hero.own}</p>${Pr(e,"eyes")}</div>
    <section class="chat" id="try" aria-label="${o.chat.label}">
      <div class="chat-top">${En(38)}<span><b>AnomaEASY</b><small id="prices">${o.chat.prices.none}</small></span><button type="button" class="round" id="again" aria-label="${o.chat.again}" title="${o.chat.again}">${xe("again",20)}</button></div>
      <div class="log" id="log" role="log" aria-live="off"><noscript><p class="m bot">The bot in this window needs JavaScript. Everything else on this page can be read without it.</p><p class="m bot" lang="ko">이 채팅창은 자바스크립트를 켜야 움직입니다.</p></noscript></div>
      <p class="guide" id="guide" aria-live="off"></p>
      <div class="chips" id="chips"></div>
      <form id="ask" autocomplete="off"><input id="line" type="text" maxlength="200" enterkeyhint="send" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${o.chat.placeholder}" aria-label="${o.chat.placeholder}"><button aria-label="${o.chat.send}">${xe("up",20)}</button></form>
    </section>
    ${t.on?`<p class="small real">${o.hero.real}</p>`:""}
  </div>
  </div>
</div>
<ul class="key">${Ir.map(([i,c])=>`<li><a class="${i}" href="#${c}">${o.key[i]}${xe("down",18)}</a></li>`).join("")}</ul>
${Xd(e)}`},kn=[0,1,2,3,5,7,10,14,20],So=6,eh=3*1440,Br=28*864e5,To=[1,2,5,10,25],th={times:[19,10,3,0,0],cash:1827};function Cr(e){const t=e?.at(-1);return!e||!t?.there?th:{times:To.map(o=>mc(e,t.at-Br,t.at,{symbol:Z,amount:o},[])??0),cash:t.there[Z]}}const oh=[["0","#63dcff"],[".24","#c4fc50"],[".42","#ff7f6a"],[".56","#2b2b2f"],[".76","#8c7bff"],["1","#59c8ff"]].map(([e,t])=>`<stop offset="${e}" stop-color="${t}"/>`).join(""),nh=[["0","#85858e"],[".34","#38383d"],[".72","#17171a"],["1","#0b0b0c"]].map(([e,t])=>`<stop offset="${e}" stop-color="${t}"/>`).join("");function sh(e){const t=e+1,o=Math.min(19,92/Math.sqrt(t)),n=Math.floor(t*.42),s=i=>{const c=o*Math.sqrt(i+.5)-(t===1?o*.7:0),l=i*2.399963;return`style="transform:translate(${(c*Math.cos(l)).toFixed(1)}px,${(c*Math.sin(l)).toFixed(1)}px)" r="${(o*.6).toFixed(2)}"`},a=[...Array.from({length:t-1},(i,c)=>`<circle ${s(c<n?c:c+1)}/>`),`<circle class="you" ${s(n)}/>`],r=[36,67,98].map(i=>`<circle r="${i}"/>`).join("");return`<svg viewBox="-100 -100 200 200" aria-hidden="true"><linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">${oh}</linearGradient><radialGradient id="lit" cx=".5" cy="0" r=".8">${nh}</radialGradient><g class="rings">${r}</g><g class="all" stroke="url(#rim)" stroke-width="${(o*.075).toFixed(2)}">${a.join("")}</g></svg>`}function Lr(e,t){const o=ae[e].hide,n=kn[t],{level:s}=Nn(eh,n);return{level:s,since:Te(o.since(n)),say:Te(`<p class="level" data-level="${s}">${Eo[e].eye.level[s]}</p><p>${o.says(n)}</p>`),dots:Te(o.dots(n)),crowd:sh(n)}}function Dr(e,t){const o=ae[e].hide,{times:n,cash:s}=Cr(t),a=To.map((i,c)=>({amount:i,others:n[c],level:Nn(Br/6e4,n[c]).level})),r=a.map(({amount:i,others:c})=>`${i} ${Z}: ${o.times(c)}`).join(". ");return Te(`<h3>${t?o.today:o.then}</h3>${vi(a,r)}<p class="small sub">${(t?o.counted:o.older)(Math.round(s).toLocaleString("en-US"))}</p>`)}const ah=e=>[...new Set(e)].map(t=>`<div>${t}</div>`).join(""),Qo=(e,t,o)=>`<div class="place"><div id="${e}">${t}</div><div class="room" aria-hidden="true">${ah(o)}</div></div>`,rh=e=>{const t=ae[e].hide,o=kn.map((s,a)=>Lr(e,a)),n=o[So];return`
<section class="hide" id="hidden">
  <div class="wrap split">
    <div class="ask-it">
      <h2>${t.head}</h2>
      <p class="lead">${t.sub}</p>
      <div class="panel">
        <label for="others">${Qo("since",n.since,o.map(s=>s.since))}</label>
        <input type="range" id="others" min="0" max="${kn.length-1}" step="1" value="${So}" aria-label="${t.slider}" aria-valuetext="${_t(n.since)}">
        <div class="ends small sub" aria-hidden="true"><span>${t.ends[0]}</span><span>${t.ends[1]}</span></div>
        <div class="verdict"><p class="sub">${t.ask}</p>${Qo("verdict",n.say,o.map(s=>s.say))}<div class="how-well" aria-hidden="true"><small class="sub">${t.meter}</small><div class="meter" id="meter" data-level="${n.level}"><i></i><i></i><i></i></div></div></div>
      </div>
      <p class="small sub">${t.rule}</p>
    </div>
    <div class="crowd-side">
      ${Pr(e,"crowdeyes")}
      <div class="crowd-dots" id="crowd">${n.crowd}</div>
      <div class="place tells"><p class="which">${t.find}</p><div class="sub">${Qo("dots",n.dots,o.map(s=>s.dots))}</div></div>
      <div class="today" id="today">${Dr(e)}</div>
    </div>
  </div>
</section>`},ih=["open","deposit","approve","others"],Cs={width:340,height:362},ch=e=>{const t=ae[e].steps,o=(n,s)=>`<picture><source srcset="./shots/${e}-${n}-dark.webp" media="(prefers-color-scheme: dark)"><img src="./shots/${e}-${n}.webp" width="${Cs.width}" height="${Cs.height}" loading="lazy" decoding="async" alt="${Q(s)}"></picture>`;return`
<section class="steps" id="how">
  <div class="wrap"><div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div></div>
  <ol class="pieces wrap">${t.list.map(([n,s],a)=>`<li><div><h3><i aria-hidden="true">${a+1}</i>${n}</h3><p>${s}</p></div>${o(ih[a],t.alt[a])}</li>`).join("")}</ol>
  <div class="wrap"><p class="care">${xe("alert",24)}<span>${t.care}</span></p></div>
</section>`},lh=e=>{const t=ae[e].who,o=Mo(ae[e].paper.hidden,7),n=r=>r==="#"?o:r,s=(r,i)=>`<a href="${Ze}/${r}" rel="noopener" target="_blank">${i}${xe("out",15)}</a>`,a=`<div class="cards">
      <div class="proof"><h3>${t.prove}</h3><p>${t.proveSub}</p><p>${s("blob/HEAD/scripts/prove-server.ts",t.proof.test)}${s("actions/workflows/checks.yml",t.proof.runs)}</p></div>
      <div class="cases"><h3>${t.cases.head}</h3><dl>${t.cases.list.map(([r,i])=>`<div><dt>${r}</dt><dd>${i}</dd></div>`).join("")}</dl><p>${t.cases.end}</p></div>
    </div>`;return`
<section class="who" id="who">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    ${a}
    <table><thead><tr><td><small>${t.sees}</small></td>${t.cols.map(r=>`<th scope="col">${r}</th>`).join("")}</tr></thead>
    <tbody>${t.rows.map(([r,i,...c],l)=>`<tr><th scope="row">${r}<small>${i}</small><small class="spend">${t.cols[3]}: <b>${c[3]}</b></small></th>${c.map((d,b)=>`<td>${l===0&&b===3?`<b class="mine">${d}</b>`:n(d)}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <div class="broken" id="broken"><h3>${t.broken.head}</h3><dl>${t.broken.list.map(([r,i])=>`<div><dt>${r}</dt><dd>${i}</dd></div>`).join("")}</dl></div>
    <details class="asked" id="keeps"><summary>${t.keepsHead}${xe("plus",22)}</summary><p>${t.keeps}</p></details>
  </div>
</section>`},jr={symbol:"PEPE",pct:ja.stopLossPct+2},Ur=(e,t)=>{const o=ae[e].first;return Te(t?o.fall(Q(ge(ft(t.symbol,e))),t.pct):o.chat)+xe("up",18)},dh=e=>{const t=ae[e].first,o=Eo[e],n=[[t.now,o.stop(ft("PEPE",e),-11.4,10,8.86,10)],[t.yesterday("14:26"),o.alertHit(ft("TSLAB",e),440,440.6,4.6)],[t.yesterday("09:14"),o.planDue(ft("WBNB",e),5,o.when({every:"day",hour:9,minute:0}),871.2)]],s=a=>a.split(/\n\n+/).slice(0,2).join(`
`);return`<div class="phone"><div>
      <p class="clock" aria-hidden="true">${xe("lock",20)}<time>03:12</time></p>
      <ul class="notes">${n.map(([a,r])=>`<li><span class="who-says">${En(20)}AnomaEASY<time>${a}</time></span><p>${gr(s(r),ae[e].paper)}</p></li>`).join("")}</ul>
    </div></div>`},hh=e=>{const t=ae[e].first;return`
<section class="first">
  <div class="wrap split">
    <div class="says"><h2>${t.head}</h2><p class="lead">${t.sub}</p><button type="button" class="pill" id="fall">${Ur(e,jr)}</button><p class="small">${t.note}</p></div>
    ${dh(e)}
  </div>
</section>`},Wr=(e,t)=>{const o=ae[e].limits,{times:n}=Cr(t);return Te((t?o.few:o.fewThen)(n[To.indexOf(1)],n[To.indexOf(10)]))},uh=e=>{const t=ae[e].limits;return`
<section class="limits" id="limits">
  <div class="wrap">
    <h2>${t.head}</h2>
    <dl>${t.list.map(([o,n])=>`<div><dt>${o}</dt><dd>${n.replace("#",`<span id="few">${Wr(e)}</span>`)}</dd></div>`).join("")}</dl>
  </div>
</section>`},ph=e=>{const t=ae[e].ask;return`
<section class="questions" id="questions">
  <div class="wrap split">
    <div><h2>${t.head}</h2>${lo("?")}</div>
    <div>${t.list.map(([o,n],s)=>`<details class="asked"${s?"":" open"}><summary>${o}${xe("plus",22)}</summary><p>${n}</p></details>`).join("")}<button type="button" class="else" id="askbot">${t.bot}${xe("up",20)}</button><a class="else" href="${Ze}/issues" rel="noopener" target="_blank">${t.else}${xe("out",20)}</a></div>
  </div>
</section>`},mh=(e,t)=>{const o=ae[e];return`
<footer class="end night">
  <div class="wrap">
    <h2>${o.end.head}</h2>
    <div class="last"><div><p class="lead">${o.end.sub}</p><div class="ways">${Mr(e,t)}</div></div>${Kn(e,{...Nr,note:""})}</div>
    <div class="fine small"><p>${o.end.unofficial} ${o.end.entry}</p><p><a href="${Ze}">${o.source}</a><a href="${Ze}/blob/HEAD/LICENSE">${o.end.licence}</a><a href="./licences.txt">${o.end.others}</a></p></div>
  </div>
</footer>`},fh=(e,t)=>Te(`<a class="strip gone" id="have" href="./app/"><span>${ae[e].wallet.have}</span><b>${ae[e].wallet.open}${xe("chev",16)}</b></a>`+Qd(e,t)+`<main>${Zd(e,t)}${Gd(e)}${rh(e)}${ch(e)}${hh(e)}${lh(e)}${uh(e)}${ph(e)}</main>`+mh(e,t)),io=new Bd(qe),Me=1,Jo=e=>`<span class="t">${Te(Q(e))}</span>`,Vt=matchMedia("(prefers-reduced-motion: reduce)");class bh{made=new Ld;last=new Map;example=new Set;pushed=new Map;reached=!1;get kind(){return this.example.size?"made":this.reached||this.last.size?"live":"none"}async warm(){const t=await io.prices(qe.tokens.map(o=>o.symbol)).catch(()=>({}));this.reached=Object.keys(t).length>0}coinAt=t=>io.coinAt(t);push(t,o){this.pushed.set(t,(this.pushed.get(t)??1)*o)}get told(){return Object.fromEntries([...this.last].map(([t,o])=>[t,o*(this.pushed.get(t)??1)]))}async prices(t){const o={},n=await Promise.race([io.prices(t).catch(()=>o),tt(4e3).then(()=>o)]),s=await this.made.prices(t);for(const r of t)n[r]!==void 0&&!this.example.has(r)?this.last.set(r,n[r]):!this.last.has(r)&&s[r]!==void 0&&(this.example.add(r),this.last.set(r,s[r]));const{told:a}=this;return Object.fromEntries(t.flatMap(r=>a[r]===void 0?[]:[[r,a[r]]]))}}const yh=new Set(["joins","approve","need","sell","read","others"]);class wh{constructor(t,o,n,s,a){this.at=t,this.changed=s;const r=a?.used?a:void 0;a&&(a.over=r?"handed":"gone"),this.store=r?.store??new Bc,this.prices=r?.prices??new bh,this.pushed=r?.pushed??!1,this.used=r!==void 0,this.looked=r?.looked??!1,this.wished=r?.wished??!1,r&&(this.line=r.line),this.engine=new Nd({store:this.store,sealer:{seal:i=>i},chain:qe,prices:this.prices,mode:"practice",crowd:n}),this.engine.see(Me,o,Intl.DateTimeFormat().resolvedOptions().timeZone),this.engine.setLang(Me,o);for(const i of[t.log,t.guide,t.chips])i.replaceChildren();r&&this.use()}store;prices;engine;line=Promise.resolve();waiting=0;pushed;over;last=0;typed=[];used;warned=!1;looked;early;wished;next;enough;get lang(){return this.store.user(Me).lang??"en"}get book(){return this.store.user(Me).practice}get rates(){return this.prices.told}async start(){this.prices.warm().then(()=>this.steady(()=>this.tell())),this.own("/start"),await this.inTurn(()=>this.answer(async()=>[...await this.engine.onStart(Me,"practice"),...await this.anew()],!1))}async anew(){const t=[];for(const o of this.open())await this.engine.onButton(Me,`no:${o.id}`),t.push(...await this.engine.onButton(Me,Et(this.store.user(Me),o)));return t}stop(){this.over="gone"}async say(t){const o=t.trim();if(!o)return;const n=this.own(o);await this.inTurn(()=>this.answer(async()=>{const s=await this.engine.onText(Me,o,this.typed.push(n)-1);for(const{wipe:a,wipeAlso:r=[]}of s)if(a)for(const i of[n,...r.map(c=>this.typed[c])])i?.remove();return s}))}async pick(t){this.own(ge(_e(t,this.lang))),await this.inTurn(()=>this.answer(async()=>(await this.engine.onButton(Me,`buy:c:${t}`)).map(o=>({...o,edit:!1}))))}get falls(){if(!(this.pushed||this.store.user(Me).rules.stopLossPct===null))return this.canFall()??jr}async drop(){const t=this.canFall();if(t)return this.push(t);if(!this.falls)return;const o=this.wished&&this.waiting>0;if(this.wished=!0,!o&&!this.open().length)return this.say(ae[this.lang].chat.first[0]);this.steady(()=>this.suggest(!1))}others(){this.looked=!0,this.steady(()=>this.suggest(!1))}async tick(){this.waiting||await this.inTurn(()=>this.look())}inTurn(t){return this.waiting++,this.line=this.line.then(()=>this.over==="gone"?void 0:t()).catch(o=>console.error(o)).finally(()=>this.waiting--)}async look(){const t=await this.engine.tick().catch(n=>(console.error(n),[]));if(this.over||!t.length)return;const o=this.steady(()=>t.map(({reply:n,told:s})=>{const{text:a,explains:r}=Wc(this.store.user(Me),n.text);r&&this.store.update(Me,c=>c.coverTold=!0);const i=this.put({...n,text:a});return s(),i}));this.after(!1,o)}use(){this.used=!0;for(const t of[this.at.log,this.at.guide])t.ariaLive="polite"}own(t){t!=="/start"&&this.use();const o=document.createElement("div");return o.className="m me come",o.innerHTML=Jo(t),this.show(this.add(o)),o}aside(t){const o=document.createElement("p");return o.className="aside come",o.innerHTML=Jo(t),this.add(o)}add(t){const{log:o}=this.at;for(o.append(t);o.children.length>60;)o.firstElementChild.remove();return t}steady(t){const{log:o}=this.at,n=o.scrollTop,s=t();return o.scrollTop<n&&(o.scrollTop=n),s}show(t){const{log:o}=this.at,n=o.children.length<3,s=t.offsetHeight>o.clientHeight-80&&!t.querySelector(".go");o.scrollTo({top:n?0:s?t.offsetTop-o.offsetTop-26:o.scrollHeight,behavior:n||Vt.matches?"instant":"smooth"})}swap(t,o){const n=t.contains(document.activeElement),s=o();n&&s.querySelector("button")?.focus({preventScroll:!0})}async answer(t,o=!0,n){const s=document.createElement("div");!n&&o&&(s.className="m bot typing",s.setAttribute("aria-label",ae[this.lang].chat.typing),s.innerHTML="<i></i><i></i><i></i>",this.show(this.add(s)));let a=[];try{[a]=await Promise.all([t(),o?tt(n?160:420):void 0])}catch(r){console.error(r),a=[{text:ae[this.lang].chat.failed}]}if(this.over)return s.remove();this.after(!0,this.steady(()=>(s.remove(),a.map(r=>this.put({...r,text:oa(r.text)},r.replaces?this.message(this.store.order(r.replaces)?.messageId):r.edit?n:void 0)))))}message(t){return this.at.log.querySelector(`[data-id="${t}"]`)??void 0}put(t,o){const n=document.createElement("div");n.className="msg come",n.dataset.id=o?.dataset.id??String(++this.last),t.card&&(this.store.updateOrder(t.card,a=>a.messageId=Number(n.dataset.id)),this.early=t.buttons?.flat().find(a=>a.data===x.othersJoin(t.card))?.text);const s=document.createElement("div");s.className="m bot",s.innerHTML=gr(t.text,ae[this.lang].paper,!0);for(const a of s.querySelectorAll(".veil"))a.onclick=()=>$r(s);for(const a of s.querySelectorAll(".say"))a.onclick=()=>void this.say(a.dataset.say);return n.append(s),t.buttons?.length&&n.append(this.keys(t.buttons,n)),o?.isConnected?(this.swap(o,()=>(o.replaceWith(n),n)),n):this.add(n)}keys(t,o){const n=document.createElement("div");n.className="keys";for(const s of t){const a=document.createElement("div");for(const r of s){const i=document.createElement("button");i.type="button",i.className=Dd[r.style??"plain"],i.innerHTML=Jo(r.text),i.onclick=()=>{n.dataset.pressed||(n.dataset.pressed="1",this.use(),i.classList.add("pressed"),this.inTurn(()=>this.answer(()=>this.engine.onButton(Me,r.data??"menu"),!0,o)).then(()=>{delete n.dataset.pressed,i.classList.remove("pressed")}))},a.append(i)}n.append(a)}return n}after(t,o){this.steady(()=>(this.suggest(t),this.tell()));const n=o.find(a=>a.isConnected&&(!a.nextElementSibling||a.nextElementSibling.matches(".aside")));if(n&&this.show(n),this.changed(),!this.wished||this.open().length)return;this.wished=!1;const s=this.canFall();s&&tt(1600).then(()=>this.push(s))}tell(){if(this.over)return;const t=ae[this.lang].chat,{kind:o}=this.prices;this.at.prices.innerHTML=Te(t.prices[o]),!(o!=="made"||this.warned)&&(this.warned=!0,this.aside(t.madeUp))}open(){return this.store.pending(Me).filter(t=>t.expiresAt>Date.now())}step(){const t=this.open().at(-1);return t?this.wished?"need":t.side==="sell"?"read":this.early?"joins":"approve":at(this.book?.trail??[])?this.pushed&&this.book?.positions.some(o=>o.alerted)?"sell":this.looked?this.canFall()?"fall":"look":"others":"order"}suggest(t){const o=ae[this.lang].chat,{chips:n,guide:s}=this.at,a=this.step();t&&a===this.next&&(this.enough=a),this.next=a;const r=a===this.enough?void 0:a,i=r?`<span class="t">${Te(r==="joins"?o.guide.joins(this.early):o.guide[r])}</span>`:"";s.innerHTML=r==="look"?`<a href="#seen">${i}${xe("down",17)}</a>`:r&&yh.has(r)?i+xe("up",17):i;const c=(b,O,M="")=>{const Y=document.createElement("button");return Y.type="button",Y.innerHTML=Te(Q(b)),Y.className=M,Y.onclick=O,Y},l=b=>c(b,()=>void this.say(b)),d=this.canFall();this.swap(n,()=>{const b=(at(this.book?.trail??[])?this.pushed?o.fallen:o.traded:o.first).map(l);return d&&b.unshift(c(o.fall(this.nameOf(d),d.pct),()=>void this.push(d),"special")),(r==="order"||r==="fall")&&b[0]?.classList.add("now"),n.replaceChildren(...b),n}),n.scrollLeft=0}nameOf(t){return ge(_e(t.symbol,this.lang))}canFall(){if(this.pushed)return;const t=this.store.user(Me),o=[...t.practice?.positions??[]].reverse().find(n=>!n.alerted&&n.cost>0);if(!(!o||t.rules.stopLossPct===null))return{symbol:o.symbol,pct:Math.round(t.rules.stopLossPct+2)}}push(t){return this.inTurn(async()=>{const o=this.book?.positions.find(s=>s.symbol===t.symbol),n=(await this.prices.prices([t.symbol]))[t.symbol];this.over||this.pushed||!o||n===void 0||(this.pushed=!0,this.prices.push(t.symbol,(1-t.pct/100)*o.cost/(o.amount*n)),this.after(!0,[this.aside(ae[this.lang].chat.fell(this.nameOf(t),t.pct))]),await tt(700),this.over||await this.look())})}}const gh={USDT:.1,USDC:.1,USD1:.1,USDe:.1,WBNB:2e-4},$h=e=>rt(e.symbol)||e.amount>0&&e.amount>=(gh[e.symbol]??0),Ls=6,Ve=3,kh=3,vh=15921452,Ah=64,xh=8,xt=e=>`0x${e.toString(16)}`,vn=(e,t,o)=>({method:"eth_call",params:[{to:Nt,data:fa([[Nt,pa],[Nt,Vi+Qe(e)],...t.map(n=>ma(n.address,e))])},o==="latest"?o:xt(o)]});function An(e,t){const{block:o,said:n}=ba(e,t.length+2),[s=0n,a=0n,...r]=n.map(i=>BigInt(`0x${i||0}`));return{block:o,at:Number(s)*1e3,units:new Map(t.map((i,c)=>[i,(r[c]??0n)+(i.symbol==="WBNB"?a:0n)]))}}function Fr(e){const t=o=>e.filter(n=>n.gave===o&&$h(n.leg)).map(n=>n.leg);return{paid:t(!0),got:t(!1)}}const Ds=(e,t)=>Fr([...t.units].flatMap(([o,n])=>{const s=n-(e.units.get(o)??n);return s?[{gave:s<0n,leg:{symbol:o.symbol,amount:Ut(s<0n?-s:s,o)}}]:[]}));function Sh({from:e,to:t},o,n){const[s,a]=[Math.log(n-t+1),Math.log(n-e+1)],r=new Set([Math.floor((e+t)/2)]);for(let i=1;i<o;i++){const c=n+1-Math.round(Math.exp(s+(a-s)*i/o));c>e&&c<t&&r.add(c)}return[...r].sort((i,c)=>c-i)}async function Xo(e,t,{differ:o,look:n,keep:s,many:a,fine:r}){const i=c=>s(c.filter(l=>o(l.was,l.is)).sort((l,d)=>d.to-l.to));for(let c=i(e);;){const l=c.filter(M=>M.to-M.from>r);if(!l.length)return c;const d=l.map(M=>({s:M,blocks:Sh(M,Math.ceil(a/l.length),t)})),b=await n(d.flatMap(M=>M.blocks)),O=d.flatMap(({s:M,blocks:Y})=>{let F={block:M.to,so:M.is};return[...Y.map(C=>({block:C,so:b.shift()})),{block:M.from,so:M.was}].map(C=>{const K={from:C.block,to:F.block,was:C.so,is:F.so};return F=C,K})});c=i([...c.filter(M=>!l.includes(M)),...O])}}const Th="0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef",Ct=e=>String(e).toLowerCase(),St=e=>BigInt(String(e??0));function Ph(e,t){if(!/^\$?([A-Za-z\d-]{1,12}|[\p{Script=Han}\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}\d]{1,12})$/u.test(e))return;const o=n=>n.replace("$","").toLowerCase();return["BNB",...t.tokens.map(n=>n.symbol)].some(n=>o(n)===o(e))?void 0:e}function Mh(e){const t=String(e).slice(2),[o,n]=t.length>64?[128,Number(BigInt(`0x${t.slice(64,128)}`))*2]:[0,64],s=(t.slice(o,o+Math.min(n,200)).match(/../g)??[]).map(a=>parseInt(a,16));return new TextDecoder().decode(Uint8Array.from(s)).replace(/\0+$/,"")}function Nh(e,t,o){const{timestamp:n,transactions:s}=e,a=s.filter(r=>Ct(r.from)===t).reverse();return a.map(r=>({block:o,at:Number(n)*1e3,hash:String(r.hash),to:Ct(r.to),value:St(r.value),alone:a.length===1}))}async function Ih(e,t,o,n,s){const a=o.block,r=(h,g)=>h!==g,i=new Map([[0,0],[a,n]]),c=async h=>{const g=(await s(h.map(p=>({method:"eth_getTransactionCount",params:[e,xt(p)]})))).map(Number);return h.forEach((p,S)=>i.set(p,g[S])),g},l=await Xo([{from:0,to:a,was:0,is:n}],a,{differ:r,look:c,keep:h=>h.slice(0,Ls),many:42,fine:1}),d=new Map,b=async h=>{const g=N=>({method:"eth_call",params:[{to:h,data:N},"latest"]}),[p,S]=await s([g("0x95d89b41"),g("0x313ce567")]).catch(()=>[]);return Number(S)<=36?{name:Ph(Mh(p),t),decimals:Number(S)}:{decimals:0}};async function O(h){if(!h.length)return[];const g=await s(h.flatMap(p=>[{method:"eth_getTransactionReceipt",params:[p.hash]},...[p.block-1,p.block].map(S=>({method:"eth_getBalance",params:[e,xt(S)]}))]));return Promise.all(h.map(async({at:p,to:S,value:N,alone:k},v)=>{const[P,E,U]=g.slice(3*v);if(Number(P.status)!==1)return{at:p,paid:[],got:[]};const G=new Map;for(const{address:z,topics:V,data:m}of P.logs){if(V[0]!==Th||!/^0x[\da-f]{64}$/i.test(m))continue;const[I,D]=[1,2].map(X=>`0x${Ct(V[X]).slice(26)}`),j=(D===e?1n:0n)-(I===e?1n:0n);G.set(Ct(z),(G.get(Ct(z))??0n)+j*BigInt(m))}const _=t.tokens.find(z=>z.symbol==="WBNB").address.toLowerCase();S!==_&&G.set(_,(G.get(_)??0n)-N+(k?St(U)-St(E)+N+St(P.gasUsed)*St(P.effectiveGasPrice):0n));const u=z=>t.tokens.find(V=>V.address.toLowerCase()===z),T=[...G].filter(([,z])=>z!==0n),f=T.flatMap(([z,V])=>{const m=u(z);return m?[{gave:V<0n,leg:{symbol:m.symbol,amount:Ut(V<0n?-V:V,m)}}]:[]}),B=[!0,!1].flatMap(z=>T.filter(([V,m])=>!u(V)&&m<0n===z).map(async([V,m],I)=>{const{name:D,decimals:j}=I<kh?await(d.get(V)??d.set(V,b(V)).get(V)):{name:void 0,decimals:0},X=Ut(z?-m:m,{decimals:j});return{gave:z,leg:D&&X<1e15?{symbol:D,amount:X}:{symbol:V,amount:0}}}));return{at:p,...Fr([...f,...await Promise.all(B)])}}))}async function M(){const h=[];let g=0;for(const p of[l.slice(0,Ve),l.slice(Ve)]){if(!p.length||h.filter(k=>k.paid.length).length>=Ve)break;const N=(await s(p.map(k=>({method:"eth_getBlockByNumber",params:[xt(k.to),!0]})))).flatMap((k,v)=>Nh(k,e,p[v].to)).slice(0,Ls);h.push(...await O(N)),g+=N.length}return{read:g,deeds:h}}async function Y(){const h=new Map;for(const[q,_]of i){const u=h.get(_)??{from:q,to:q};h.set(_,{from:Math.min(u.from,q),to:Math.max(u.to,q)})}const g=[...h.values()].map(q=>({...q,from:Math.max(q.from,vh)})).filter(q=>q.to>q.from).sort((q,_)=>_.to-q.to).slice(0,16),p=new Map([[a,o]]),S=async q=>{const _=[...new Set(q.flatMap(u=>[u.to,u.from]))].filter(u=>!p.has(u));return _.length&&(await s(_.map(u=>vn(e,t.tokens,u)))).forEach((u,T)=>p.set(_[T],An(u,t.tokens))),q.map(({from:u,to:T})=>({from:u,to:T,was:p.get(u),is:p.get(T)}))},N=await S(g),k=q=>Ds(q.was,q.is),v=t.tokens.filter(q=>N.map(k).some(_=>[..._.paid,..._.got].some(u=>u.symbol===q.symbol)));let P=!0;const U=await Xo(N,a,{differ:(q,_)=>Object.values(Ds(q,_)).some(u=>u.length>0),look:async q=>(await s(q.map(_=>vn(e,v,_)))).map(_=>An(_,v)),keep:q=>{let[_,u]=[0,0];const T=q.filter(f=>k(f).paid.length?_++<Ve||u<Ve:u++<Ve).slice(0,xh);return P&&=T.length===q.length,T},many:24,fine:Ah}),G=(await S(U)).map(q=>({at:q.is.at,...k(q)}));return P&&=G.every(q=>[...q.paid,...q.got].every(_=>v.some(u=>u.symbol===_.symbol))),P&&=l.reduce((q,_)=>q+_.is-_.was,0)===n&&![...N.at(-1)?.was.units.values()??[]].some(q=>q>0n),{deeds:G,whole:P}}async function F(){if(!n)return;const h=[...i].sort(([k],[v])=>k-v),[g,p]=[h.findLast(([,k])=>k===0),h.find(([,k])=>k>0)];if(!g||!p)return;const[S]=await Xo([{from:g[0],to:p[0],was:g[1],is:p[1]}],a,{differ:r,look:c,keep:k=>k.slice(-1),many:12,fine:Ft});if(!S)return;const[N]=await s([{method:"eth_getBlockByNumber",params:[xt(S.to),!1]}]);return Number(N.timestamp)*1e3}const[{read:C,deeds:K},{deeds:R,whole:ee},de]=await Promise.all([M(),Y(),F()]),w=[...K,...R].sort((h,g)=>g.at-h.at),$=w.filter(h=>h.paid.length).slice(0,Ve),y=w.filter(h=>!h.paid.length&&h.got.length).slice(0,Ve),L=de??(ee?y.at(-1)?.at:void 0);return{...L!==void 0&&{since:L},did:$,came:y,...C<n&&{didOf:C},...!ee&&{glance:!0}}}function Oh(e){const t=la(e),o=/^(0x[\da-f]*|[\da-f]{64})$/i.test(t)?t:e.trim();if(!o)return{is:"nothing"};if(/(^|[^\da-z])(0x)?[\da-f]{64}([^\da-z]|$)/i.test(o))return{is:"key"};const[,n]=/(?:^|[^\da-z])(0x[\da-f]{40})(?![\da-z])/i.exec(o)??[];return n?{is:"address",address:n.toLowerCase()}:o.split(/\s+/).filter(s=>/\p{L}/u.test(s)).length>=12?{is:"words"}:/^[1-9A-HJ-NP-Za-km-z]{150,200}$/.test(t)?{is:"anomapay"}:/^0x[\da-f]*$/i.test(o)?{is:"length"}:/^[\p{L}\p{N}-]+(\.[\p{L}\p{N}-]+)+$/u.test(o)?{is:"name"}:{is:"else"}}const Eh=3e4;async function Bh(e){for(let t=1;;t++)try{return await e()}catch(o){if(!(o instanceof on)||t===4)throw o;await tt(350*t)}}async function Ch(e,t,o){const n=l=>({method:l,params:[e,"latest"]}),[s,a,r]=await o([vn(e,t.tokens,"latest"),n("eth_getTransactionCount"),n("eth_getCode")]),i=An(s,t.tokens),c=[...i.units].filter(([,l])=>l>0n).map(([l,d])=>({symbol:l.symbol,amount:Ut(d,l)}));return{now:i,found:/^0x(ef0100.*)?$/i.test(String(r))?{holds:c,sent:Number(a)}:{holds:c}}}async function Lh(e,t,{past:o=!0,first:n,fetchFn:s=(a,r)=>fetch(a,r)}={}){const a=e.toLowerCase();let r;for(const i of[...o?[Fo]:[],...Gi])try{const c=Y=>i===Fo?Bh(()=>nn(i,Y,s)):nn(i,Y,s),{found:l,now:d}=await Ch(a,t,c),{sent:b,holds:O}=l;if(i!==Fo||b===void 0||!b&&!O.length)return l;n?.(l);const M=await Bn(Eh,Y=>Ih(a,t,d,b,async F=>(Y.throwIfAborted(),c(F)))).catch(()=>{});return M?{...l,past:M}:l}catch(c){r=c}throw r}const js=qe.forwarderAddress.toLowerCase(),Be=e=>document.getElementById(e);class Dh{constructor(t,o,n){this.prices=t,this.tryIt=o,this.drawn=n}lang="en";shown=Yt;address="";asked=0;busy=!1;last;own=!1;caption="";begin(t){this.lang=t,this.caption="";const o=Be("address");o.value=this.address,Be("find").onsubmit=n=>{n.preventDefault(),this.search(o.value)},o.onfocus=()=>o.select(),o.oninput=()=>this.complain(""),Be("pot").onclick=()=>{o.value=qe.forwarderAddress,this.search(o.value)},Be("whose").onclick=n=>{n.target.closest("#tryit")&&this.tryIt()},this.asking(this.busy),this.show(this.shown,this.own)}asking(t){this.busy=t,Be("go").setAttribute("aria-busy",String(t))}forget(){this.last=void 0,this.own&&this.show(Yt)}traded(t,o,n){const s=(t.trail??[]).filter(l=>l.kind==="trade"&&!!l.paid&&!!l.got).reverse(),[a]=s;if(!a||a.at===this.last&&!this.own)return;this.last=a.at;const r=t.given,i=t.cash+t.positions.reduce((l,d)=>l+d.amount*(o[d.symbol]??0),0),c=[...t.positions.map(({symbol:l,amount:d})=>({symbol:l,amount:d})),{symbol:Z,amount:t.cash}];this.show(l=>Yd(l,{came:r,trades:s.map(d=>({...d,at:n(d.at)})),holds:c,change:De((i/r-1)*100)}),!0)}show(t,o=!1,n=!1){this.shown=t,this.own=o;const s=t(this.lang),a=Tr(s);this.caption&&(Be("whose").ariaLive="polite"),a!==this.caption&&(Be("whose").innerHTML=this.caption=a),Be("answers").innerHTML=Sr(this.lang,s),n||this.drawn()}complain(t){Be("oops").innerHTML=Te(t),Be("address").setAttribute("aria-invalid",String(!!t))}async search(t){const{odd:o}=ae[this.lang].look,n=Be("address"),s=Oh(t);if(s.is!=="address"){(s.is==="words"||s.is==="key")&&(n.value=""),this.complain(s.is==="length"?o.length(la(t).length-2):o[s.is]);return}const{address:a}=s,r=++this.asked;this.complain(""),n.value=this.address=a,matchMedia("(pointer: coarse)").matches&&n.blur(),this.asking(!0);const i=Promise.race([this.prices.prices(qe.tokens.map(M=>M.symbol)),tt(3e3)]).then(M=>M??{},()=>({}));let c=!1;const l=M=>{this.show(M,!1,c);const{top:Y,bottom:F}=Be("find").getBoundingClientRect();!c&&F>0&&Y<innerHeight&&Be("find").scrollIntoView(),c=!0},d=M=>void i.then(Y=>r===this.asked&&this.busy&&l(F=>Bs(F,a,M,Y,!0))),[b,O]=await Promise.all([Lh(a,qe,{past:a!==js,first:d}).catch(()=>{}),i]);r===this.asked&&(this.asking(!1),l(M=>b?(a===js?zd:Bs)(M,a,b,O):Kd(M,a)))}}const nt=document.documentElement,se=e=>document.getElementById(e),Us=document.querySelector("meta[name=bot]"),jh={on:Us.content==="yes",link:Us.dataset.link},Rr=new cc(qe,{keep:Di});let Ae=nt.lang==="ko"?"ko":"en",Pe,xn,qt=So,Gn=!1;const Hr=(e,t=!1)=>{const o=new Date(e);return`${Ee(o.getHours())}:${Ee(o.getMinutes())}${t?`:${Ee(o.getSeconds())}`:""}`},Ws=e=>e?Io(e.amount,_e(e.symbol,Ae)):"";function Yr(e,t){e.dataset.at=t;for(const o of e.querySelectorAll("button"))o.setAttribute("aria-pressed",String(o.dataset.at===t))}function Fs(e,t){const o=se(e);o.onclick=n=>{const s=n.target.closest("button");s&&(Yr(o,s.dataset.at),t(s.dataset.at))}}function Sn(e){e&&(Pe.others(),Uh()),Yr(se("eyes"),e?"1":"0"),se("in").classList.toggle("shut",e),se("own").innerHTML=Te(ae[Ae].hero[e?"shut":"own"]);for(const t of["log","guide","chips","ask"])se(t).inert=e}function Uh(){if(!qr(Pe).length)return;const e=se("slips"),{top:t,bottom:o}=e.getBoundingClientRect();(t<0||o>innerHeight)&&e.scrollIntoView({block:"center",behavior:Vt.matches?"instant":"smooth"})}function Wh(e,t=!0){const o=ae[Ae].hero,n=se("slips"),s=n.querySelector('.twice[data-at="1"] .apart[data-at="0"]');s&&aa(s);const a=se("seen"),r=a.getBoundingClientRect().top;for(n.insertAdjacentHTML("beforeend",Kn(Ae,{time:Hr(e.at,!0),note:t?o.now:"",paid:Ws(e.paid),got:Ws(e.got)}));n.children.length>3;)n.firstElementChild.remove();se("outcap").innerHTML=Te(o.outYours),se("outnote").innerHTML=`<a href="#seen">${Te(o.found)}${xe("down",16)}</a>`;const i=a.getBoundingClientRect().top-r;t&&i>1&&!Vt.matches&&a.animate([{transform:`translateY(${-i}px)`},{}],{duration:550,easing:Vn("--comes")});const c=n.lastElementChild.querySelector("small");setTimeout(()=>c?.remove(),6e4)}document.addEventListener("click",e=>{const t=e.target.closest("button.apart");t&&Si()&&aa(t)});const qr=e=>(e.book?.trail??[]).filter(t=>t.kind==="trade");function Rs(e){let t;const o=n=>{const s=qr(Pe);for(const a of s.slice(t?s.findIndex(r=>r.got===t)+1:0).slice(-3))Wh(a,n);t=s.at(-1)?.got};Pe=new wh({log:se("log"),guide:se("guide"),chips:se("chips"),prices:se("prices")},Ae,Rr,()=>{o(!0),se("fall").innerHTML=Ur(Ae,Pe.falls),Pe.book&&Tn.traded(Pe.book,Pe.rates,Hr)},e),o(!1),Pe.start()}function Tt(){Sn(!1);const e=se("try");e.tabIndex=-1,e.focus({preventScroll:!0}),se("in").scrollIntoView()}const Tn=new Dh(io,()=>{Tt(),Pe.say(ae[Ae].chat.first[0])},Yh),Hs=matchMedia("(orientation: portrait) and (max-width: 700px)");function _r(e){const t=document.createElement("dialog");t.className="cinema",t.setAttribute("aria-label",ae[Ae].film.name),t.innerHTML=Vd(Ae),t.onclick=d=>{(d.target===t||d.target.closest("button"))&&t.close()},t.onclose=()=>t.remove(),document.body.append(t),t.showModal();const o=t.querySelector("video"),n=t.querySelector(".spoken");let s=!1;const a=()=>Hs.matches&&!s?"hidden":"showing",r=[...o.querySelectorAll("track")],i=()=>n.textContent=r.flatMap(({track:d})=>d.mode==="hidden"?[...d.activeCues??[]]:[]).map(d=>d.text).join(" "),c=()=>{for(const d of r)d.track.mode=d.default?a():"disabled";i()};o.addEventListener("loadedmetadata",c,{once:!0});for(const{track:d}of r)d.oncuechange=i;const l=d=>()=>{s=d,c()};o.addEventListener("fullscreenchange",()=>l(document.fullscreenElement===o)()),o.addEventListener("webkitbeginfullscreen",l(!0)),o.addEventListener("webkitendfullscreen",l(!1)),Hs.onchange=c,e&&o.play().catch(()=>{})}const Pn=e=>[...e.querySelectorAll(".all circle")],zr=e=>getComputedStyle(e).transform,Kr=e=>!Vt.matches&&e.length<=200,Vn=e=>getComputedStyle(document.documentElement).getPropertyValue(e);function Fh(e){const t=se("crowd"),o=Pn(t).map(zr);t.innerHTML=e;const n=Pn(t);if(!o.length||!Kr(n))return;const s=o.pop();n.forEach((a,r)=>{const i=r===n.length-1?s:o[r];a.animate([i?{transform:i}:{transform:`${a.style.transform} scale(0)`},{}],{duration:350,delay:i?0:Math.min(120,15*(r-o.length)),easing:Vn("--comes"),fill:"backwards"})})}function Rh(){const e=Pn(se("crowd")).map(t=>({c:t,places:[zr(t)]}));for(let t=0;t<3;t++){const o=e.map(({c:n})=>n.style.transform);for(const{c:n,places:s}of e)s.push(n.style.transform=o.splice(Math.floor(Math.random()*o.length),1).join(""))}Kr(e.map(({c:t})=>t))&&e.forEach(({c:t,places:o})=>t.animate(o.map(n=>({transform:n,easing:Vn("--quick")})),{duration:1050,delay:180,fill:"backwards"}))}let Gr=!1;for(const e of["wheel","touchmove","pointerdown"])addEventListener(e,()=>Gr=!0,{once:!0,passive:!0});function Hh(){const e=se("others"),t=o=>{!e.isConnected||Gn||Vt.matches||(qt=o,e.value=String(o),Mn(),o<So&&setTimeout(t,620,o+1))};new IntersectionObserver((o,n)=>{o[0]?.isIntersecting&&(n.disconnect(),Gr&&t(0))},{threshold:1}).observe(e)}function Ys(){Gn=!0,se("verdict").setAttribute("aria-live","polite")}function Mn(){const e=Lr(Ae,qt),t=se("others");se("since").innerHTML=e.since,t.setAttribute("aria-valuetext",_t(e.since)),t.style.setProperty("--at",String(qt/Number(t.max))),se("verdict").innerHTML=e.say,se("meter").dataset.level=e.level,Fh(e.crowd),se("dots").innerHTML=e.dots}function Vr(){se("today").innerHTML=Dr(Ae,xn),se("few").innerHTML=Wr(Ae,xn)}const Qr=new IntersectionObserver(e=>{for(const t of e)t.isIntersecting&&(t.target.classList.add("draw"),Qr.unobserve(t.target))});function Yh(){for(const e of document.querySelectorAll(".answer.hidden, .who tr:last-child, .notes"))Qr.observe(e)}const qh=()=>po.get(Ci)!==null,qs=new IntersectionObserver(([e])=>e&&se("bar").classList.toggle("past",!e.isIntersecting&&e.boundingClientRect.top<innerHeight/2),{rootMargin:"-56px 0px 0px"}),_s=e=>"popover"in e&&e.matches(":popover-open");function zs(e,t){const o=()=>{const[n,s,a]=t?[e.scrollLeft,e.clientWidth,e.scrollWidth]:[e.scrollTop,e.clientHeight,e.scrollHeight];e.classList.toggle("before",n>2),e.classList.toggle("after",n+s<a-2)};e.onscroll=o,new ResizeObserver(o).observe(e),new MutationObserver(o).observe(e,{childList:!0,subtree:!0,attributeFilter:["open"]})}function Jr(){se("have").classList.toggle("gone",!qh()),qs.disconnect(),qs.observe(document.querySelector(".hero .ways")),se("back").onclick=Tt,zs(se("log"),!1),zs(se("chips"),!0);const e=se("links");se("menu").onclick=()=>e.style.setProperty("--y",`${se("menu").getBoundingClientRect().bottom+6}px`),e.onclick=()=>{_s(e)&&e.hidePopover()},Fs("eyes",n=>Sn(n==="1"));for(const n of document.querySelectorAll("a.film"))n.onclick=s=>{s.preventDefault(),_r(!0)};se("try").onclick=()=>{se("in").classList.contains("shut")&&Sn(!1)},se("again").onclick=()=>{se("slips").innerHTML=$n(Ae),se("outcap").innerHTML=Te(ae[Ae].hero.out),se("outnote").textContent="",Tn.forget(),Pe.stop(),Rs()},se("ask").onsubmit=n=>{n.preventDefault();const s=se("line");Pe.say(s.value),s.value=""},se("lang").onclick=()=>{Ae=Ae==="ko"?"en":"ko",po.set(Li,Ae),Xr(),se("lang").focus({preventScroll:!0})};const t=se("others");t.value=String(qt),Gn&&Ys(),t.oninput=()=>{Ys(),qt=Number(t.value),Mn()},Fs("crowdeyes",n=>{se("hidden").classList.toggle("others",n==="1"),n==="1"&&Rh()}),Mn(),Vr(),Hh(),se("fall").onclick=()=>{Tt(),Pe.drop()},se("askbot").onclick=()=>{Tt(),Pe.say(ae[Ae].ask.say)};for(const n of document.querySelectorAll(".notes .veil"))n.onclick=()=>$r(n.closest("li"));const o=se("shelf");for(const n of o.querySelectorAll("[data-coin]"))n.onclick=()=>{_s(o)&&o.hidePopover(),Tt(),Pe.pick(n.dataset.coin)};Tn.begin(Ae),Rs(Pe)}function Xr(){nt.lang=Ae,document.title=ae[Ae].title,se("page").innerHTML=fh(Ae,jh),nt.classList.remove("hold"),Jr()}const _h=9.4;function Zr(){nt.style.fontSize="";const e=innerWidth/_h;parseFloat(getComputedStyle(nt).fontSize)>e&&(nt.style.fontSize=`${e}px`)}Zr();addEventListener("resize",Zr);ji();const Ks=matchMedia("(prefers-color-scheme: dark)");Ks.addEventListener("change",()=>nt.dataset.theme=Ks.matches?"dark":"light");Ae==="en"&&se("page").childElementCount&&!na()?Jr():Xr();location.hash==="#film"?_r(!1):location.hash&&performance.getEntriesByType("navigation").some(e=>e.type==="navigate")&&document.fonts.ready.then(()=>requestAnimationFrame(()=>{const e=document.getElementById(location.hash.slice(1));e instanceof HTMLDetailsElement&&(e.open=!0),e?.scrollIntoView({behavior:"instant"})}));async function ei(){xn=await Rr.read(),Vr()}const ti=(e,t)=>setInterval(()=>void(document.hidden||t().catch(()=>{})),e),oi=e=>void ei().catch(()=>e.length&&setTimeout(oi,e[0],e.slice(1)));oi([5e3,2e4,6e4]);ti(6e5,ei);ti(2e4,()=>Pe.tick());
