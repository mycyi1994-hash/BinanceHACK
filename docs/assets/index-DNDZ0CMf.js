(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function n(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(s){if(s.ep)return;s.ep=!0;const a=n(s);fetch(s.href,a)}})();const Hs=[{chain:"bsc",chainId:56,caip2ChainId:"eip155:56",enabled:!0,testnet:!1,protocolAdapterAddress:"0x96F77C57a9fD3C3bD9fa249dEd3D81335BFD053b",trivialLogicVerifyingKey:"f89e46714963f36128f3954890e30e6c85212c3a33c57714664d85741e7cc78e",transferLogicVerifyingKey:"bcab4a348e091a47923a602d09d79077ff8a31f227355c9acdf628b6900db9f3",forwarderAddress:"0x4902fdf89caa9f5957892367fe6ef2fa65daa607",percentageFee:0,feeDiscoveryPk:"02fd2a878febe36d6f57169e690bcaf8a928c677e41c6e6217a605d6a4b89a960d",feeEncryptionPk:"023b99eaf171f57ff084294bdaf344b38b432a33b3e1398d750b3ce37ff3f269dd",feeAuthorityPk:"03686d8de6a67b1a968341f0905262a14390ed15fe3cd162ceb81b3d4fdf47fd5c",feeNullifierKeyCommitment:"74df491f5ab2a755887cb75e4c6d6562d237bd13a9ae72f9539e6cd290de994b",genericCallForwarderAddress:"0xd6809e7fee86a353986ddda268d081559b722bcc",genericCallLogicVerifyingKey:"3f3c5332e8a24ab34a30884f6761e1cb4eca8293f991e5a3a141b8e5a3ccf09f",tokens:[{symbol:"USDC",name:"USD Coin",decimals:18,address:"0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"ETH",name:"Ethereum Token",decimals:18,address:"0x2170ed0880ac9a755fd29b2688956bd959f933f8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USDT",name:"Tether USD",decimals:18,address:"0x55d398326f99059ff775485246999027b3197955",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"XAN",name:"Anoma",decimals:18,address:"0x7427bd9542e64d1ac207a540cfce194b7390a07f",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"XAUM",name:"Matrixdock Gold",decimals:18,address:"0x23ae4fd8e7844cdbc97775496ebd0e8248656028",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WBNB",name:"Wrapped BNB",decimals:18,address:"0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"LINK",name:"Chainlink",decimals:18,address:"0xf8a0bf9cf54bb92f17374d9e9a321e6a111a51bd",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"UNI",name:"Uniswap",decimals:18,address:"0xbf5140a22578168fd562dccf235e5d43a02ce9b1",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"AAVE",name:"Aave",decimals:18,address:"0xfb6115445bff7b52feb98650c87f44907e58f802",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"USDe",name:"Ethena USDe",decimals:18,address:"0x5d3a1ff2b6bab83b63cd9ad0787074081a52ef34",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WLFI",name:"World Liberty Financial",decimals:18,address:"0x47474747477b199288bf72a1d702f7fe0fb1deea",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USD1",name:"World Liberty Financial USD",decimals:18,address:"0x8d0d000ee44948fc98c9b98a4fa4921476f08b0d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"PEPE",name:"Pepe",decimals:18,address:"0x25d887ce7a35172c62febfd67a1856f20faebb00",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"币安人生",name:"BinanceLife",decimals:18,address:"0x924fa68a0fc644485b8df8abfa0a41c2e7744444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"FLOKI",name:"Floki",decimals:9,address:"0xfb5b838b6cfeedc2873ab27866079ac55363d37e",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"CHEEMS",name:"Cheems",decimals:18,address:"0x0df0587216a4a1bb7d5082fdc491d93d2dd4b413",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"$BANANA",name:"Banana For Scale",decimals:18,address:"0x3d4f0513e8a29669b960f9dbca61861548a9a760",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"BABYDOGE",name:"Baby Doge Coin",decimals:9,address:"0xc748673057861a797275cd8a068abb95a902e8de",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"MUBARAK",name:"Mubarak",decimals:18,address:"0x5c85d6c6825ab4032337f11ee92a72df936b46f6",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"TUT",name:"Tutorial",decimals:18,address:"0xcaae2a2f939f51d97cdfa9a86e79e3f085b799f3",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"BROCCOLI",name:"Broccoli",decimals:18,address:"0x6d5ad1592ed9d6d1df9b93c793ab759573ed6714",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"哈基米",name:"Hajimi",decimals:18,address:"0x82ec31d69b3c289e541b50e30681fd1acad24444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"龙虾",name:"Lobster",decimals:18,address:"0xeccbb861c0dda7efd964010085488b69317e4444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"QQQB",name:"Invesqo QQQ",decimals:18,address:"0x205812cdbed920aff76c6580abd681a46d11efc7",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPCXB",name:"SpaceX",decimals:18,address:"0xbe9d156892e55e7154bcd3cb0fea677f9d3103e1",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPYB",name:"S&P 500 ETF",decimals:18,address:"0x7138b48df7d98d7e3cc221bfe7192d0a178182d8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"CRCLB",name:"Circle",decimals:18,address:"0x80f3d493ebce97e343c53d29a137942416b4ffc0",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"MUB",name:"Micron",decimals:18,address:"0xcdf2f3e0fa43c47a6662a91c9e4a7c5f69762699",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"TSLAB",name:"Tesla",decimals:18,address:"0x5b1910eaad6450e50f816082aa078c41f10c292f",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"NVDAB",name:"NVIDIA",decimals:18,address:"0x02fca66c1d1afb4e2a7884261eb00f63598a7436",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SNDKB",name:"Sandisk",decimals:18,address:"0x3ee4df61bd4f867e349beae8bfe07bc31b4850fb",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"MSTRB",name:"Strategy",decimals:18,address:"0xe87afb3076aeb0f9b14e368de8145ae6a2826a14",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"GMEB",name:"GameStop",decimals:18,address:"0x46ceefda28dd7207059ed19b0acdc026955bb15c",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"AAPLB",name:"Apple",decimals:18,address:"0x431a3bee82e2ca41e49895cbece5bb0f76a89b7a",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"BNCB",name:"CEA Industries",decimals:18,address:"0x4902c5ebc598265ed2212b559b042de8a5eeec3f",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"}],settings:{maxResources:50}}],Ys={configurations:Hs},qs="bsc",ae="USDT",yo=Ys;function wo(e,t=qs){const n=e.configurations.find(o=>o.chain===t&&o.enabled);if(!n)throw new Error(`AnomaPay does not list network "${t}" as enabled`);return n}const zs=/^0x[0-9a-f]{40}$/i,_s=(e,t)=>e.toLowerCase().replace(/^0x/,"")===t.toLowerCase().replace(/^0x/,""),Ks=(e,t)=>e.find(n=>_s(n.address,t)),_e=e=>zs.test(e);function Gs(e){const t=wo(yo,e.chain).tokens;return e.tokens.filter(n=>{const o=Ks(t,n.address);return!o||!!o.swapProviders.length!=!!n.swapProviders.length})}function go(e){return e.tokens.filter(t=>t.swapProviders.length>0)}const In={bnb:"WBNB",비앤비:"WBNB",비엔비:"WBNB",바이낸스코인:"WBNB",binancecoin:"WBNB",이더:"ETH",이더리움:"ETH",ether:"ETH",ethereum:"ETH",테더:"USDT",달러:"USDT",페페:"PEPE",플로키:"FLOKI",베이비도지:"BABYDOGE",침스:"CHEEMS",바나나:"$BANANA",banana:"$BANANA",무바라크:"MUBARAK",브로콜리:"BROCCOLI",튜토리얼:"TUT",하키미:"哈基米",hajimi:"哈基米",랍스터:"龙虾",lobster:"龙虾",바이낸스라이프:"币安人生",binancelife:"币安人生",금:"XAUM",골드:"XAUM",gold:"XAUM",아노마:"XAN",anoma:"XAN",월드리버티:"WLFI",worldliberty:"WLFI",체인링크:"LINK",링크:"LINK",유니스왑:"UNI",유니:"UNI",에이브:"AAVE",테슬라:"TSLAB",tesla:"TSLAB",엔비디아:"NVDAB",엔비:"NVDAB",nvidia:"NVDAB",애플:"AAPLB",apple:"AAPLB",스페이스x:"SPCXB",스페이스엑스:"SPCXB",spacex:"SPCXB",서클:"CRCLB",써클:"CRCLB",circle:"CRCLB",마이크론:"MUB",micron:"MUB",게임스탑:"GMEB",gamestop:"GMEB",샌디스크:"SNDKB",sandisk:"SNDKB",나스닥:"QQQB",nasdaq:"QQQB",에스앤피:"SPYB",sp500:"SPYB","s&p":"SPYB","s&p500":"SPYB",스트래티지:"MSTRB",마이크로스트래티지:"MSTRB",strategy:"MSTRB",microstrategy:"MSTRB",tsla:"TSLAB",nvda:"NVDAB",aapl:"AAPLB",spcx:"SPCXB",crcl:"CRCLB",mu:"MUB",gme:"GMEB",sndk:"SNDKB",qqq:"QQQB",spy:"SPYB",mstr:"MSTRB",bnc:"BNCB",cea:"BNCB",cea인더스트리:"BNCB"};function Vs(e,t){const n=t.trim().toLowerCase();if(!n)return;const o=s=>e.tokens.find(a=>a.symbol.toLowerCase()===s.toLowerCase());return o(n)??o(`$${n}`)??(Object.hasOwn(In,n)?o(In[n]):void 0)??e.tokens.find(s=>s.address.toLowerCase()===n)??e.tokens.find(s=>s.name.toLowerCase()===n)}function Qs(e,t){const n=10n**BigInt(t),o=(e%n).toString().padStart(t,"0").replace(/0+$/,"");return`${e/n}${o?`.${o}`:""}`}const $o=(e,t)=>Number(Qs(e,t.decimals)),vn=e=>e.includes(".")?e.replace(/0+$/,"").replace(/\.$/,""):e,yt=e=>{const[t,n]=e.split(".");return t.replace(/\B(?=(\d{3})+(?!\d))/g,",")+(n?`.${n}`:"")},On=e=>e.toLocaleString("en-US",{useGrouping:!1,maximumFractionDigits:18}),Ft=(e,t)=>Math.floor(e*10**t*(1+1e-12))/10**t;function Ze(e){return yt(e.toFixed(2).replace(/\.00$/,""))}function ko(e){return e>0&&e<.01?"<$0.01":`${e<0?"−":""}$${yt(Math.abs(e).toFixed(2))}`}const vo=e=>Math.min(18,Math.max(2,3-Math.floor(Math.log10(e)))),xo=e=>e>0&&Number.isFinite(e)?yt(vn(e.toFixed(vo(e)))):"0";function kt(e){return e>=1e3?yt(Math.floor(e).toString()):e>=1?yt(vn(e.toFixed(4))):xo(e)}const be=e=>xo(e).replace(/\.\d$/,"$&0"),tt={cash:e=>Ze(Ft(e,2)),amount:e=>kt(e>=1e3||!(e>0)?e:Ft(e,e>=1?4:vo(e))),dollars:e=>ko(e>=.01?Ft(e,2):e)};function He(e){const t=vn(Math.abs(e).toFixed(1));return t==="0"?"0%":`${e>0?"+":"−"}${t}%`}const Xs=e=>e.slice(-12);function xn(e){return e.length>16?`${e.slice(0,6)}…${e.slice(-6)}`:e}const nn={USDT:{emoji:"💵",shelf:"cash"},USDC:{emoji:"💵",shelf:"cash"},USD1:{emoji:"💵",shelf:"cash"},USDe:{emoji:"💵",shelf:"cash"},WBNB:{emoji:"🔶",shelf:"coin",short:"BNB",name:"BNB",ko:"비앤비"},ETH:{emoji:"💎",shelf:"coin",name:"Ethereum",ko:"이더리움"},XAN:{emoji:"🕶️",shelf:"coin",name:"Anoma",ko:"아노마"},XAUM:{emoji:"🥇",shelf:"coin",name:"Gold",ko:"금",named:!0},LINK:{emoji:"🔗",shelf:"coin",name:"Chainlink",ko:"체인링크"},UNI:{emoji:"🦄",shelf:"coin",name:"Uniswap",ko:"유니스왑"},AAVE:{emoji:"👻",shelf:"coin",name:"Aave",ko:"에이브"},WLFI:{emoji:"🦅",shelf:"coin",name:"World Liberty",ko:"월드리버티"},PEPE:{emoji:"🐸",shelf:"meme",name:"Pepe",ko:"페페"},FLOKI:{emoji:"🐕",shelf:"meme",name:"Floki",ko:"플로키"},CHEEMS:{emoji:"🐶",shelf:"meme",name:"Cheems",ko:"침스"},BABYDOGE:{emoji:"🐾",shelf:"meme",name:"Baby Doge",ko:"베이비도지"},$BANANA:{emoji:"🍌",shelf:"meme",short:"BANANA",name:"Banana",ko:"바나나"},MUBARAK:{emoji:"🌙",shelf:"meme",name:"Mubarak",ko:"무바라크"},TUT:{emoji:"🎓",shelf:"meme",name:"Tutorial",ko:"튜토리얼"},BROCCOLI:{emoji:"🥦",shelf:"meme",name:"Broccoli",ko:"브로콜리"},币安人生:{emoji:"🌴",shelf:"meme",short:"BinanceLife",name:"BinanceLife (币安人生)",ko:"바이낸스라이프"},哈基米:{emoji:"🐱",shelf:"meme",short:"Hajimi",name:"Hajimi (哈基米)",ko:"하지미"},龙虾:{emoji:"🦞",shelf:"meme",short:"Lobster",name:"Lobster (龙虾)",ko:"랍스터"},QQQB:{emoji:"📊",shelf:"stock",name:"Nasdaq 100",ko:"나스닥 100"},SPYB:{emoji:"🏛️",shelf:"stock",name:"S&P 500",ko:"S&P 500"},TSLAB:{emoji:"🚗",shelf:"stock",name:"Tesla",ko:"테슬라"},NVDAB:{emoji:"🎮",shelf:"stock",name:"NVIDIA",ko:"엔비디아"},AAPLB:{emoji:"🍎",shelf:"stock",name:"Apple",ko:"애플"},SPCXB:{emoji:"🚀",shelf:"stock",name:"SpaceX",ko:"스페이스X"},CRCLB:{emoji:"⭕",shelf:"stock",name:"Circle",ko:"서클"},MUB:{emoji:"🧠",shelf:"stock",name:"Micron",ko:"마이크론"},SNDKB:{emoji:"💾",shelf:"stock",name:"Sandisk",ko:"샌디스크"},MSTRB:{emoji:"🟠",shelf:"stock",name:"Strategy",ko:"스트래티지"},GMEB:{emoji:"🕹️",shelf:"stock",name:"GameStop",ko:"게임스탑"},BNCB:{emoji:"🏦",shelf:"stock",name:"CEA Industries",ko:"CEA 인더스트리"}};function qe(e,t="en",n){if(_e(e))return{symbol:e,emoji:"🪙",shelf:"coin",short:xn(e),name:t==="ko"?"목록에 없는 코인":"a coin that is not on the list",named:!1};const o=Object.hasOwn(nn,e)?nn[e]:void 0,s=o?.short??e,a=(t==="ko"?o?.ko:void 0)??o?.name??n?.name??e,r=o?.shelf??(n?.kind==="bstock"?"stock":"coin");return{symbol:e,emoji:o?.emoji??"🪙",shelf:r,short:s,name:a,named:o?.named??r==="stock"}}const ye=e=>e.named?e.name:e.short,Ao=(e,t)=>_e(t.symbol)?`${t.name} (${t.short})`:`${t.symbol===ae?Ze(e):kt(e)} ${t.short}`;function on(e,t,n="en"){const o=Object.keys(nn),s=a=>o.includes(a)?o.indexOf(a):o.length;return go(e).map(a=>qe(a.symbol,n,a)).filter(a=>a.shelf===t).sort((a,r)=>s(a.symbol)-s(r.symbol))}class Zs extends Error{constructor(t){super(`No answer within ${Math.round(t/1e3)} seconds`),this.name="NoAnswer"}}async function So(e,t,n){const o=new AbortController,s=()=>o.abort();let a;const r=new Promise((i,l)=>{a=setTimeout(()=>{l(new Zs(e)),s()},e)});try{return await Promise.race([t(o.signal),r])}finally{clearTimeout(a)}}const Js=["https://bsc-rpc.publicnode.com","https://bsc-dataseed.bnbchain.org","https://bsc-dataseed1.binance.org"],ea="https://bnb-mainnet.g.alchemy.com/public",Ln=["https://bsc.rpc.sentio.xyz","https://bsc.api.pocket.network"];class sn extends Error{}async function An(e,t,n){const o=await So(8e3,async s=>{const a=JSON.stringify(t.map((i,l)=>({jsonrpc:"2.0",id:l,...i}))),r=await n(e,{method:"POST",headers:{"content-type":"application/json"},body:a,signal:s});if(r.status===429)throw new sn("a node refused: 429");if(!r.ok)throw new Error(`a node refused: ${r.status}`);return[await r.json()].flat()});if(o.some(s=>s?.error&&(s.error.code===429||/rate.limit/i.test(String(s.error.message)))))throw new sn("a node refused: 429");return t.map((s,a)=>{const r=o.find(i=>i?.id===a);if(!r?.result)throw new Error(r?.error?.message??"a node left an answer out");return r.result})}const Tt="0xcA11bde05977b3631167028862bE2a173976CA11",ta="0f28c97d",na="4d2301cc",Ke=e=>(typeof e=="number"?e.toString(16):e.replace(/^0x/,"").toLowerCase()).padStart(64,"0");function To(e){const t=e.map(([s,a])=>Ke(s)+Ke(64)+Ke(a.length/2)+a.padEnd(Math.ceil(a.length/64)*64,"0"));let n=32*t.length;const o=t.map(s=>{const a=Ke(n);return n+=s.length/2,a});return`0x252dba42${Ke(32)}${Ke(t.length)}${o.join("")}${t.join("")}`}function Po(e,t){const n=typeof e=="string"?e.slice(2):"",o=a=>{const r=n.slice(a*64,a*64+64);if(!/^[\da-f]{64}$/i.test(r))throw new Error("a node answered with something else");return Number(BigInt(`0x${r}`))};if(o(2)!==t)throw new Error("a node answered with something else");const s=Array.from({length:t},(a,r)=>{const i=3+o(3+r)/32,l=(i+1)*64,u=l+o(i)*2;if(!(u<=n.length))throw new Error("a node answered with something else");return n.slice(l,u)});return{block:o(0),said:s}}const oa=[{url:Ln[0],most:5},{url:Ln[1],most:50}],sa=[{every:4e3,times:48},{every:16e3,times:84},{every:192e3,times:35}],aa=200;function ra(e){const t=o=>Math.floor((e-aa)/o),n=sa.flatMap(({every:o,times:s})=>Array.from({length:s},(a,r)=>(t(o)-r)*o));return[...new Set(n)].filter(o=>o>0).sort((o,s)=>o-s)}const Dn=864e5;function Mo(e){const{at:t,total:n}=e.at(-1),o=s=>n-e.find(a=>a.at>=t-s).total;return{total:n,day:o(Dn),week:o(7*Dn)}}function ia(e,t,n){const o=(s,a)=>s&&a&&s.at<a.at?[s,a]:void 0;return{inner:o(e.find(s=>s.at>=t),e.findLast(s=>s.at<=n)),outer:o(e.findLast(s=>s.at<=t),e.find(s=>s.at>=n))}}const ca=e=>To([[e,"c44956d1"],[Tt,ta]]);function da(e){const{block:t,said:[n,o]}=Po(e,2);if(!n)return{block:t};if(n.length!==64||o.length!==64)throw new Error("a node answered with something else");return{block:t,mark:{at:+`0x${o}`*1e3,total:+`0x${n}`}}}const Un=54e4,la=36e5;class ua{constructor(t,n={}){this.chain=t,this.o=n,this.fetchFn=n.fetchFn??((o,s)=>fetch(o,s)),this.nodes=n.nodes??oa,this.now=n.now??Date.now,this.began=this.now()}known=new Map;of="";last;began;asking;fetchFn;nodes;now;within(t){return this.last&&Math.abs(this.now()-this.last.at)<t?this.last.marks:void 0}get marks(){return this.within(la)}get countedAt(){return this.last?.at??this.began}async read(){const t=this.within(Un);if(t)return t;this.asking??=this.count().finally(()=>this.asking=void 0);try{return await this.asking}catch(n){if(this.marks)return this.marks;throw n}}async quietly(){return this.within(Un)??await this.handed()??this.marks}async handed(){const t=await this.o.first?.().catch(()=>{});if(t?.length)return this.last={marks:t,at:this.now()},t}async count(){const t=await this.handed();if(t)return t;this.of!==this.chain.protocolAdapterAddress&&this.known.clear(),this.of=this.chain.protocolAdapterAddress;const[{block:n,mark:o}]=await this.ask(["latest"]);if(!o)throw new Error("there is no such contract");this.o.onTime?.(o.at);const s=ra(n),a=s.filter(l=>!this.known.has(l)),r=new Map([...this.known,...(await this.ask(a)).map(({block:l,mark:u})=>[l,u])]);this.known=new Map(s.map(l=>[l,r.get(l)]));const i=[...this.known.values(),o].filter(l=>l!==void 0);if(i.some((l,u)=>u>0&&(l.at<=i[u-1].at||l.total<i[u-1].total)))throw this.known.clear(),new Error("the counts do not fit together");return this.last={marks:i,at:this.now()},i}async ask(t){let n;for(const{url:o,most:s}of this.nodes){const a=Array.from({length:Math.ceil(t.length/s)},(r,i)=>t.slice(i*s,(i+1)*s));try{return(await Promise.all(a.map(r=>this.askNode(o,r)))).flat()}catch(r){n=r}}throw n}async askNode(t,n){const o=ca(this.chain.protocolAdapterAddress),s=await An(t,n.map(a=>({method:"eth_call",params:[{to:Tt,data:o},a==="latest"?a:`0x${a.toString(16)}`]})),this.fetchFn);return n.map((a,r)=>{const i=da(s[r]);if(a!=="latest"&&i.block!==a)throw new Error("a node answered for another block");return i})}}const R=e=>e.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),ha={lt:"<",gt:">",amp:"&",quot:'"',nbsp:" "},oe=e=>`<tg-spoiler>${e}</tg-spoiler>`,pa=e=>e.includes("<tg-spoiler>"),Bo=e=>e.replace(/<\/?tg-spoiler>/g,""),ma=e=>e.replace(/<br\s*\/?>/g," ").replace(/<[^>]*>/g,"").replace(/&(?:#(\d+)|(\w+));/g,(t,n,o)=>n?String.fromCodePoint(Number(n)):ha[o]??t),fa={plus:"M12 5v14M5 12h14",minus:"M5 12h14",down:"M12 4v15m0 0 6.5-6.5M12 19l-6.5-6.5",out:"M6 18 18 6m0 0H8.5M18 6v9.5",back:"M15 5l-7 7 7 7",chev:"M9 6l6 6-6 6",dn:"M7 10l5 5 5-5",x:"M6 6l12 12M18 6 6 18",check:"M5 12.5l4.5 4.5L19 7.5",copy:"M9 9h10v10H9zM5 15V5h10",eye:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",blind:"M9.8 5.8A8.7 8.7 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-2.5 3.2M6.2 7.7A15.4 15.4 0 0 0 2.5 12S6 18.5 12 18.5c1.8 0 3.3-.6 4.6-1.4M10.2 10.3a2.5 2.5 0 0 0 3.5 3.5M4 4l16 16",bell:"M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2.2 2.2 0 0 0 4 0",dots:"M5 12h.01M12 12h.01M19 12h.01",set:"M4 7.5h7.5M16.5 7.5H20M4 16.5h3.5M12.5 16.5H20M14 5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM10 14a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",lock:"M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3",key:"M15.5 4a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM12.3 11.7 4.5 19.5M7 17l2.5 2.5M9.6 14.4l2 2",del:"M9 6h11v12H9l-6-6zM12.5 9.5l4 5m0-5-4 5",swap:"M7 4v15m0 0-3.5-3.5M7 19l3.5-3.5M17 20V5m0 0-3.5 3.5M17 5l3.5 3.5",search:"M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM16 16l4 4",pen:"M5 19l1-4L16.5 4.5l3 3L9 18zM14 7l3 3",alert:"M12 4.5 21 19.5H3zM12 10v4.5M12 17h.01",wait:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4.5l3 2",up:"M12 20V5m0 0-6.5 6.5M12 5l6.5 6.5",again:"M19 12a7 7 0 1 1-2.2-5.1M19 4v4.5h-4.5",play:"M8 5.8v12.4L18 12z",menu:"M4 8.5h16M4 15.5h16",scan:"M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M4 12h16"},ze=(e,t=24,n=2)=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true" style="--i:${t};stroke-width:${n}"><path d="${fa[e]}"/></svg>`,Lt=(e,t=9.2)=>`<i class="bar" role="img" aria-label="${e}" style="width:${t}em"></i>`,Ge=(e,t,n="")=>`<div class="kv"${n?` id="${n}"`:""}><span>${e}</span><span>${t}</span></div>`,ht=(e="",t="")=>`<span class="disc${t?` ${t}`:""}" aria-hidden="true">${e?`<i>${e.replace(/\ufe0f/g,"")}</i>`:""}</span>`,ba="M12 6h40a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H30L16 60V50h-4a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z",ya="M17 22h30a5 5 0 0 1 5 5v2a5 5 0 0 1-5 5H17a5 5 0 0 1-5-5v-2a5 5 0 0 1 5-5z",an=(e=30)=>`<svg viewBox="0 0 64 64" width="${e}" height="${e}" aria-hidden="true"><path d="${ba}" fill="#c4fc50"/><path d="${ya}" fill="#131313"/></svg>`,wa=1,ga=4,$a=2,No=e=>Math.round(e/$a),jn=20,Co=5,ka=100,Eo=30,va=360,xa=["number","soon","alone","size","coin","few","crowd"];function Aa(e,t){const n=(o,s)=>({level:o,clue:s,minutes:e,others:t});return e<(t===void 0?va:Eo)?n("easy","soon"):t!==void 0&&t<Co?n("easy","alone"):t===void 0||t<ka?n("possible","few"):n("hard","crowd")}const Io=.1,Oo=e=>e?Math.min(.06,Io/e):.01,Lo=.005,Do=(e,t,n,o)=>{const s=t===1?Lo:.001;return e/t>=1-Math.max(s,n)&&e/t<=1+Math.max(s,o)};function Sa({amount:e,cash:t,coin:n,withFee:o},s){const a=e/s,r=Oo(t),i=[1,.75,.5,.25].find(u=>Do(a,u,u===1&&!o?r:0,u<1&&o?r:0)),l=o?r:0;if(i&&!jo(e,l)){if(!(n&&Math.abs(a-1)>Lo&&Wo(e,l)))return{level:"easy",clue:"number",part:i};if(o)return{level:"possible",clue:"number",part:i}}return Math.abs(a-1)<=.1?{level:"possible",clue:"size"}:void 0}function Ta({amount:e,cash:t,coin:n,withFee:o},s,a){const r=Oo(t),i=Do(e/s,1,Math.min(.06,r*(a+1)),0),l=jo(e,o?r:0)||n&&!o&&Wo(e);return i&&!l?{level:"easy",clue:"number",part:"rest"}:void 0}const rn=[10,12,...Array.from({length:18},(e,t)=>15+5*t)],Sn=e=>10**(Math.floor(Math.log10(e))-1),Uo=(e,t,n)=>{const o=e/Sn(e);return o>=t*(1-1e-9)&&o<=t*(1+n+1e-9)},jo=(e,t=0)=>rn.some(n=>Uo(e,n,t)),Wo=(e,t=0)=>Uo(e,Math.floor(e/Sn(e)+1e-6),t);function Dt(e,t,n=!1){if(!(e>0))return 0;const o=Sn(e),s=e/o+1e-9,a=t?n?Math.floor(s):Math.round(s):n?rn.findLast(r=>r<=s):rn.reduce((r,i)=>Math.abs(i-s)<Math.abs(r-s)?i:r);return Number((a*o).toPrecision(2))}const Fo=(e,t,n)=>Dt(e*(1-Math.max(.03,n?Io/n:0)),t,!0),cn=[5,10,25,50],Ro=30,Ho=e=>e.kind==="in"?wa:ga;function vt(e,t=Ro){const n=[...e].sort((r,i)=>r.at-i.at),o=n.slice(-t),s=o.some(r=>r.kind==="in")?-1:n.findLastIndex(r=>r.kind==="in");if(s<0)return o;const a=n.slice(s+1,1-t).reduce((r,i)=>r+Ho(i),n[s].gone??0);return[{...n[s],...a&&{gone:a}},...o.slice(1)]}const Tn=(e,t)=>vt([...e??[],t]);function Yo(e,t){const n=new Map(e.map(s=>[s.hash,s])),o=e.length<Ro?-1/0:e[1].at;return t.filter(s=>s.at>o&&(!n.has(s.hash)||s.paid&&!n.get(s.hash).paid))}const it=e=>e.paid?.symbol===ae?"buy":"sell",dt=e=>e.findLast(t=>t.kind==="trade"),ct=e=>e.kind==="trade"||e.open!==!1,dn=e=>e.kind!=="trade",qo=e=>dn(e)&&e.open===void 0,Wn=12e4;function Pa(e,t,n,o){const{inner:s,outer:a}=ia(e,t,Math.min(n,e.at(-1).at)),r=([u,d])=>d.total-u.total,i=([u,d],v)=>o.reduce((I,E)=>E.at>u.at-v&&E.at<=d.at+v?I+Ho(E):I,0),l=([u,d])=>o.reduce((v,I,E)=>I.gone&&d.at>I.at&&u.at<(o[E+1]?.at??1/0)?v+I.gone:v,0);return s?Math.max(0,r(s)-i(s,Wn)-l(s)):a&&r(a)-i(a,-Wn)<Co?0:void 0}const Rt=e=>e.reduce((t,n)=>t+(n?.amount??0),0),Ma=e=>[e.paid,e.got].find(t=>t?.symbol===ae)?.amount;function Ba(e,t,n){const o=[],s=(O,N)=>{if(!O||!ct(O))return;const H=Math.max(0,Math.round((e.at-O.at)/6e4)),j=N(H);j&&o.push({later:e,earlier:O,tie:{minutes:H,...j}})},a=t.filter(ct);s(a.at(-1),O=>O<Eo?{level:"easy",clue:"soon",others:n(a.at(-1).at,e.at)}:void 0);const r=O=>s(O,N=>Aa(N,n(O.at,e.at)));if(e.kind!=="in"&&r(a.findLast(O=>O.kind==="in")),e.kind==="out"&&r(a.findLast(O=>O.kind==="trade")),!e.paid)return o;const{symbol:i,amount:l}=e.paid,u={amount:l,cash:Ma(e),coin:i!==ae,withFee:e.withFee},d=t.filter(O=>O.got?.symbol===i),v=t.filter(O=>O.paid?.symbol===i),I=d.filter(O=>O.at>(v.at(-1)?.at??-1/0));for(const O of[...d.map(N=>[N]),I]){const N=Sa(u,Rt(O.map(H=>H.got)));for(const H of O)s(H,()=>N)}const E=v.length?Ta(u,Rt(d.map(O=>O.got))-Rt(v.map(O=>O.paid)),v.length):void 0;if(E)for(const O of[...d,...v])s(O,()=>({...E,level:i===ae?"possible":"easy"}));if(i!==ae)for(const O of d)s(O,()=>({level:"possible",clue:"coin"}));return o}const Fn=({tie:e})=>({easy:0,possible:10,hard:20})[e.level]+xa.indexOf(e.clue);function zo(e,t,n){const o=e.flatMap((N,H)=>ct(N)?Ba(N,e.slice(0,H),n):[]).sort((N,H)=>Fn(N)-Fn(H)),s=new Map(e.map(N=>[N,[]]));for(const N of o)for(const H of[N.later,N.earlier])s.get(H).push(N);const a=(N,H)=>N.later===H?N.earlier:N.later,r=N=>{const H=new Set(N);for(const j of H)for(const ne of s.get(j))ne.tie.level==="easy"&&H.add(a(ne,j));return H},i=N=>{const H=[{s:t,left:N,way:[]}],j=[new Set,new Set];j[N].add(t);for(const{s:ne,left:Y,way:J}of H){if(ne!==t&&dn(ne))return J;for(const k of s.get(ne)){const[b,x]=[a(k,ne),Y-{easy:0,possible:1,hard:2}[k.tie.level]];x<0||j[x].has(b)||(j[x].add(b),H.push({s:b,left:x,way:[...J,k]}))}}},l=r(e.filter(N=>ct(N)&&dn(N))),u=new Map;for(const N of o)N.tie.level==="easy"&&l.has(N.later)&&!u.has(N.later)&&u.set(N.later,N);const d=(N,H)=>{for(const Y of H)Y.tie.level!=="hard"&&u.set(Y.later,Y);const j=new Set([t,...H.flatMap(Y=>[Y.later,Y.earlier])]),ne=s.get(t).find(Y=>Y.tie.level==="easy"&&Y.tie.clue==="number");return{asked:t,level:N,way:H,clues:u,twin:ne,more:[...l].filter(Y=>Y.kind==="trade"&&!j.has(Y)).length}},v=i(0);if(v)return d("easy",v);const I=i(1);if(I)return d("possible",I);const O=[...r([t])].flatMap(N=>s.get(N)).filter(N=>N.tie.clue==="crowd").sort((N,H)=>N.tie.others-H.tie.others)[0];return O?d("hard",[O]):d("possible",[])}function Na({level:e,way:t,twin:n}){const o=e==="easy"?t[0]:n;if(!o)return;const{clue:s,part:a}=o.tie;return s==="number"?a===1||a==="rest"?"less":void 0:"wait"}const Ca=300;function Ht(e,t,{marks:n,practice:o,plan:s}={}){const a=vt(e,Ca),r=a.filter(ct);if(!s&&r.length===0)return;const i=r.slice(r.findLastIndex(N=>N.kind==="in")+1),l=s?void 0:dt(i)??i.at(-1),u=l??{kind:"trade",...s,at:t},d=(N,H)=>n&&Pa(n,N,H,o?[]:a),v=zo(l?a:[...a,u],u,d),I=[...v.way.flatMap(N=>[N.earlier,N.later]),u].filter(N=>N!==u||l),E=o?[]:["in","out"].filter(N=>I.some(H=>H.kind===N&&qo(H))),O=a.some(N=>N.kind==="in"&&N.open===!1);return{about:l?l.kind==="trade"?"trade":"payment":"now",unsure:E,within:O,...v}}const Le="+",_o=e=>[...e].reduce((t,n)=>t+(/\p{Script=Hangul}|\p{Extended_Pictographic}/u.test(n)?2:1),0);function Ea(e){const t=[];for(const n of e){const o=t.at(-1);o?.length===1&&[...o,n].every(s=>_o(s.text)<=18)?o.push(n):t.push([n])}return t}const Ia=(e,t)=>Array.from({length:Math.ceil(e.length/t)},(n,o)=>e.slice(o*t,(o+1)*t)),Ko=(e,t)=>Promise.race([Promise.resolve(t).catch(()=>{}),new Promise(n=>void setTimeout(()=>n(void 0),e).unref?.())]),Pt="██████████",Go="██████",Q=e=>`${Ze(e)} USDT`,ee=e=>R(e.shelf==="stock"?`${e.name} (${e.symbol})`:e.short===e.name?e.short:`${e.name} (${e.short})`),st=(e,t)=>R(Ao(e,t)),Mt=e=>_o(ye(e))>12?e.short:ye(e),Vo=e=>e.slice(0,3).map(t=>R(ye(t))).join(", "),Re=e=>`${tt.cash(e)} USDT`,Je=e=>Math.max(1,No(e)).toLocaleString("en-US"),Yt=e=>`about ${Je(e)==="1"?"one deposit, payment or trade":`${Je(e)} deposits, payments and trades`}`,qt=e=>{const[t,n]=e<90?[Math.max(1,e),"minute"]:e<2880?[Math.round(e/60),"hour"]:[Math.round(e/1440),"day"];return`${t} ${n}${t>1?"s":""}`},zt=e=>e<90?`${Math.max(1,e)}분`:e<2880?`${Math.round(e/60)}시간`:`${Math.round(e/1440)}일`,Ve=e=>String(e).padStart(2,"0"),Bt=({unsure:e,level:t})=>t==="hard"||!e.length?void 0:e.length>1?"both":e[0],nt=e=>e[0].toUpperCase()+e.slice(1),Qe=e=>He(Math.abs(e)).replace("+",""),Qo=(e,{symbol:t})=>/\d/.test(e)||["en","ko"].flatMap(n=>[t,qe(t,n).short,qe(t,n).name]).some(n=>e.toLowerCase().includes(n.toLowerCase())),Nt={en:"My disk does not take the change at the moment, so an older copy still lies there. I try again every minute until it is gone.",ko:"지금 제 디스크에 쓸 수가 없어서 예전 사본이 아직 남아 있습니다. 지워질 때까지 1분마다 다시 해 보겠습니다."},at={en:e=>`1. Open a new account in the wallet’s settings.
2. Open ${e?"the old one":"this one"} again, also in the settings.
3. Press “Send”, choose “My other account on this phone” and send everything, coin by coin.`,ko:e=>`1. 지갑 설정에서 새 계좌를 만드세요.
2. 설정에서 ${e?"전에 쓰던":"이"} 계좌를 다시 여세요.
3. “보내기”를 누르고 “이 폰의 내 다른 계좌”를 골라, 코인을 하나씩 전부 보내세요.`},Rn=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],Hn=["일요일","월요일","화요일","수요일","목요일","금요일","토요일"],Yn=e=>`${e}${e%10===1&&e!==11?"st":e%10===2&&e!==12?"nd":e%10===3&&e!==13?"rd":"th"}`;function ln(e,t,n){return new Intl.DateTimeFormat(n==="ko"?"ko-KR":"en-US",{timeZone:t,month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(e)}const Oa=(e,t,n)=>t?ln(e,t,n):`<tg-time unix="${Math.floor(e/1e3)}" format="Dt">${ln(e,"UTC",n)} UTC</tg-time>`,La=(e,t,n)=>new Intl.DateTimeFormat(n==="ko"?"ko-KR":"en-US",{timeZone:t,timeZoneName:"long"}).formatToParts(e).find(o=>o.type==="timeZoneName").value,Xe=({paid:e,got:t})=>`${nt(R(e))} → ${R(t)}`,Pe={b:{tryIt:"🧪 Try it with pretend money",openReal:"Open a real account",otherLang:"한국어",buy:"Buy",sell:"Sell",balance:"Balance",eye:"What others see",alerts:"Price alerts",plans:"Scheduled buys",add:"Add money",out:"Send",more:"More",settings:"Settings",help:"Help",wallet:"Open my wallet",menu:"← Menu",back:"← Back",practiceOn:"🧪 Practice",practiceOff:"Leave practice",topUp:"+100 pretend USDT",approve:"Approve",approveOnPhone:"Approve in my wallet",cancel:"Cancel",again:"Try again",words:"Write down my 24 words",moveIn:"Move it into my hidden account",openDeposit:"Open the deposit screen",openSend:"Open the send screen",eyeOnPhone:"Open in my wallet",search:"Find my address",publicRecord:"Public record",sellAll:"Sell all",sellHalf:"Sell half",keep:"Keep it",skip:"Skip this time",buyNow:"Buy now",onceMore:"Buy once more",stopPlan:"Stop these buys",alertMe:"Alert me instead",newAlert:"+ New alert",newPlan:"+ New scheduled buy",memes:"Memecoins",stocks:"Stocks",coins:"Coins",all:"All",most:"Nearly all",tradeList:"What can I trade?",changeLimit:"Change my limits",lines:"When a coin falls or rises",perTrade:"Per buy",perDay:"Per day",fall:"When it falls",rise:"When it rises",noLimit:"No limit",off:"Off",cover:"Cover amounts",uncover:"Show amounts openly",waitCrowd:"Tell me when I am better hidden",stopWaiting:"Stop waiting",keepSome:"Sell nearly all instead",wasMe:"It was me",notMe:"That was not me",forget:"Delete everything",myData:"Delete my data",yes:"Yes, that is right",no:"No",claudeNow:"Ask Claude",claudeNo:"No, thanks",claudeOn:"Let Claude help",claudeOff:"Stop asking Claude"},buyFor:e=>`Buy for ${Q(e)}`,planFor:e=>`Schedule ${Q(e)}`,practiceTag:`🧪 <i>Practice</i>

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

Try <code>buy 10 PEPE</code>, <code>sell all PEPE</code> or <code>balance</code>.`,noToken:e=>`${e?`“${R(e)}” is not`:"That is not"} on AnomaPay’s list, so it cannot be traded there.`,notTradable:e=>`${R(e)} can be held and sent inside AnomaPay, but not traded there right now.`,cashToken:"USDT is the money you trade with. Which coin would you like to buy or sell?",noAmount:"How much? For example <code>buy 10 PEPE</code> spends 10 USDT, and <code>alert PEPE -10%</code> waits for a 10% fall.",oneAtATime:`One order at a time, please: one coin, bought with USDT or sold for USDT.

For example <code>sell all PEPE</code>, and when that is done <code>buy 20 Tesla</code>.`,onlyUsdt:"All amounts are in USDT. One USDT is about one dollar, so <code>buy 10 PEPE</code> spends about 10 dollars.",onlyTimes:`I can ask you to buy one coin for a fixed amount, every day, every week or every month (from the 1st to the 28th). Nothing else runs on a schedule.

<code>buy 5 BNB every day at 9</code>
<code>buy 20 Tesla every Monday at 8pm</code>
<code>buy 50 gold every month on the 15th</code>`,alone:"I never trade by myself. I can tell you when a price is reached, and then you decide. Type for example <code>alert BNB above 1000</code>.",notAlone:"I never trade by myself. I tell you as soon as the price is there, and then you decide.",unsure:e=>`<b>Did I read that right?</b>

${e}`,wish:{buy:(e,t)=>`Buy ${ee(e)} for ${Q(t)}`,sell:(e,t)=>`Sell ${t>=1?"all":`${Number((t*100).toFixed(1))}%`} of your ${ee(e)}`},oddWords:e=>`

Words I do not know: ${e.slice(0,5).map(t=>`“${R(t.slice(0,30))}”`).join(", ")}`,readByClaude:`

<i>I could not read your sentence, so Claude read it for me.</i>`,claudeToo:`

<i>I asked Claude as well. That did not help.</i>`,claudeAsk:`

May I ask Claude, an AI made by Anthropic, when I cannot read a sentence? Only that sentence goes there, exactly as you typed it, without your name or account. You can change this under Help.`,claudeOn:e=>`From now on I ask Claude when I cannot read a sentence.${e?" Please type yours again.":""}`,claudeOff:"All right. Nothing you type goes to Claude.",helpClaude:e=>`

<blockquote expandable><b>${e?"A sentence I cannot read goes to Claude":"May a sentence I cannot read go to Claude?"}</b>
Claude is an AI made by Anthropic. ${e?"Only that sentence goes there":"If you allow it, only that sentence goes there"}, just as you typed it, without your name or account. What looks like secret words, a key or an address never does.</blockquote>`,nothingOpen:`No order is waiting, so nothing will be traded.

Price alerts and scheduled buys can be stopped in their lists.`,tooLate:"It is already on its way and cannot be stopped. I will tell you here when it is done.",thanks:"You are welcome.",secret:(e,t,n)=>`🔒 <b>That looked like ${e==="words"?"secret words":"a secret key"}. ${t?"I deleted your message":"Please delete your message"}${n?"s":""}${t?"":" now"}</b>

I kept nothing. But chats with bots pass through Telegram’s servers, so ${e==="words"?"they":"it"} may no longer be secret.${e==="key"?`

If it was only the number of a transaction, all is well.`:""}

<b>If ${e==="words"?"they belong":"it belongs"} to an account of yours, move your money to a new one:</b>
${at.en(!0)}

Type such a secret only in the wallet itself. I never ask for it.`,maybeWords:`I did not understand that. Try <code>buy 10 PEPE</code> or <code>balance</code>.

If these were secret words of an account, delete your message now and type them only in the wallet itself. I passed nothing on.`,oldButton:"That button no longer works.",tooFast:"That was a lot at once. Please try again in a few seconds.",onlyText:"I can only read text. Type for example <code>buy 10 PEPE</code>, or tap Menu.",yourId:e=>`Your Telegram ID is <code>${e}</code>. If you run this bot, put it into OPERATOR_CHAT_ID to be told when something breaks.`,list:(e,t,n)=>`<b>What you can trade</b>

<b>Memecoins</b>
${e}

<b>Binance stock tokens</b>
${t}

<b>Coins</b>
${n}

You buy and sell everything with USDT on BNB Chain.`,pickCoin:e=>`<b>What would you like to buy${e===void 0?"":` for ${Q(e)}`}?</b>`,pickAlertCoin:"🔔 <b>Which coin should I watch?</b>",pickAlertLine:(e,t)=>`${e.emoji} <b>${ee(e)}</b>
Price now ${be(t)} USDT

How far must it move before I tell you? Tap one, or type a price or a percentage.`,pickPlanCoin:"🗓️ <b>What would you like to buy regularly?</b>",pickPlanAmount:e=>`${e.emoji} <b>${ee(e)}</b>

How much each time? Tap an amount, or type your own.`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${Q(t)} of ${ee(e)}</b>

How often should I ask? For another time, type for example <code>buy ${Ze(t)} ${R(e.short)} every Friday at 21:30</code>.`,pickAmount:(e,t,n)=>`${e.emoji} <b>${ee(e)}</b>
${t===void 0?"":`Price now ${be(t)} USDT
`}You have ${Re(n)} to spend

How much would you like to spend? Tap an amount, or type your own. Round ones are common, so they stand out less.`,dayUsedUp:(e,t,n)=>`${e.emoji} <b>${ee(e)}</b>

Your limit is ${Q(t)} per day, and you have spent ${Q(n)} today. You can buy again tomorrow, or change the limit.`,pickSell:e=>`<b>What would you like to sell${e===void 0?"":e>=1?" all of":` ${Number((e*100).toFixed(1))}% of`}?</b>`,nothingToSell:"You have nothing to sell yet.",noneTraded:"What you have cannot be sold through me right now: it is not on my list of the coins that AnomaPay trades. It stays in your account. Your wallet has the newest list.",pickShare:(e,t,n)=>`${e.emoji} <b>${ee(e)}</b>
You have ${st(t,e)}${n===void 0?"":`, worth ${Q(n)}`}

How much would you like to sell? Tap one, or type for example 30%.

Exactly what you bought, or half of it, is easy to recognise, so I round the amount. Only “All” stays exact: to hide better, choose “Nearly all”.`,notHeld:e=>`You have no ${ee(e)}.`,buyCard:(e,t,n,o,s)=>`<b>Buy ${ee(e)} with ${Q(t)}</b>

${e.emoji} about ${st(n,e)}
Price ${be(o)} USDT

Nothing is bought until you approve${s?" in your wallet":""}. You have 3 minutes, and the price is checked again when you approve.`,sellCard:(e,t,n,o,s,a)=>`<b>Sell ${n>=1?"all":`${Math.round(n*100)}% of`} your ${ee(e)}</b>

${e.emoji} ${st(t,e)}${n>=1?"":" (rounded)"}
💵 about ${Q(o)}${s===void 0?"":`
${He(s)} compared with what you paid`}

Nothing is sold until you approve${a?" in your wallet":""}. You have 3 minutes, and the price is checked again when you approve.`,paused:"AnomaPay has paused its service on BNB Chain for now. Your money is where it was. Please try again later.",noPrice:(e,t)=>t?`I have had no price for ${ee(e)} since ${t}. Please try again later.`:`I could not get a price for ${ee(e)} just now. Please try again in a moment.`,tooLittle:(e,t)=>`You have ${Re(e)} to spend, and this order needs ${Q(t)}.`,overTrade:(e,t)=>`Your limit is ${Q(e)} per buy, and this one is ${Q(t)}.`,overDay:(e,t,n)=>`Your limit is ${Q(e)} per day. You have spent ${Q(t)} today, and this buy would make it ${Q(n)}.`,noOrder:"No order was made. ",noPlan:"Nothing was scheduled. ",orderGone:"I cannot find that order.",orderClosed:"That order is already closed.",orderExpired:"The 3 minutes are over and the price may have moved. Try again to get a new one.",orderChanged:"Your balance or your limits changed after I showed this order, so it was not made.",approveOnPhone:"Real orders are approved in your wallet: press the button under the order.",cancelled:"Cancelled. Nothing was traded.",cancelledRest:"Cancelled. What you approved before that is already on its way, though, and cannot be stopped. I will tell you here when it is done.",sent:(e,t)=>`📨 <b>Your order is on its way</b>
${oe(Pe.step[t==="buy"?"buying":"selling"](e))}

AnomaPay is now hiding who traded. That takes about a minute. You can close the wallet: I will tell you here when it is done.`,unknownOutcome:(e,t,n)=>`⏳ <b>No result yet for your order</b>
${oe(Pe.step[t==="buy"?"buying":"selling"](e))}

<b>Please do not order it again.</b> It could happen twice. Your money is not lost: either the trade went through, or your account is as it was.

${n?"AnomaPay did take the order. I will tell you here as soon as I can see how it ended.":"The connection broke while the order was being sent to AnomaPay, so it may or may not have arrived. I keep checking and will tell you here how it turned out."}`,failed:(e,t,n)=>`⚠️ <b>Your ${t==="buy"?"purchase":"sale"} did not go through</b>
${oe(ee(e))}${n?`

${Qo(n,e)?oe(R(n)):R(n)}`:""}`,step:{buying:e=>`Buying ${ee(e)}`,selling:e=>`Selling ${ee(e)}`,sending:e=>`Sending ${R(e)}`,adding:e=>`Moving ${R(e)} into your hidden account`},lost:(e,t)=>`⚠️ <b>No sign of it after ${t} minutes</b>
${oe(e)}

I treat it as not done and have stopped waiting. Your balance shows what you really have.`,done:e=>`✅ <b>Your ${e==="buy"?"purchase":"sale"} is done</b>`,receipt:(e,t)=>oe(Xe(e)+(t===void 0?"":`, ${He(t)} compared with what you paid`)),cashLeft:e=>`
Left to spend: ${oe(Re(e))}`,inPublic:e=>`

👁️ ${e?"What the public record would show of a real trade":"What the public record shows"}
<blockquote>Coin, amount, time: public
Trader: ${Pt}</blockquote>`,whoseBar:"With an ordinary trading bot, your wallet address would be where the black bar is.",recordNote:"<i>If you open the public record, BscScan sees your IP address and which trade you look at.</i>",elsewhere:(e,t)=>`❓ <b>A ${e==="buy"?"purchase":"sale"} was made. By you?</b>
${oe(Xe(t))} (fee included)

${Pe.notThroughMe}`,swapped:e=>`❓ <b>Coins were swapped. By you?</b>
${oe(Xe(e))} (fee included)

${Pe.notThroughMe}`,notThroughMe:"This was done with your account but not through me, perhaps on another device. If that was you, all is well. <b>If not, press the button below at once.</b>",wasMe:"All right. I keep watching.",notMe:`⚠️ <b>Then somebody else knows your 24 words. Move your money now.</b>

${at.en()}`,arrived:(e,t,n,o)=>`💵 <b>Now in your hidden account</b>
${oe(Q(e)+(Math.abs(t-e)<.01?"":`. You have ${Re(t)} to spend.`))}

👁️ ${o?"A stranger can see that this money came in. If you trade right away, that trade is":"If it came from an ordinary address, a stranger can see that. A trade right away is then"} easy to link to you. Once other users have used AnomaPay too, it gets harder.`+(n?`

<b>Last of 3 steps:</b> make a first small trade in a few hours. Shall I tell you when you are better hidden?`:""),arrivedCoin:(e,t)=>`📥 <b>${t==="nothing"?"An unknown coin":"A coin"} has arrived</b>
${oe(nt(R(e)))}

`+{price:"To tell you about gain and loss, I count it as bought at the price of this moment.",name:"I could not get a price for it just now, so I cannot tell you about gain and loss.",nothing:"I cannot say what it is called, how much it is or what it is worth. If you do not know where it came from, leave it alone."}[t],sentOut:(e,t)=>`✅ <b>Your payment went through</b>
${oe(nt(R(e)))}

👁️ ${t?"A stranger can see the amount and the address it went to. No record says that it came from you, but if the amount matches a deposit or a sale of yours, they can guess.":"A stranger cannot see who paid whom, or how much."}`,leftUnasked:e=>`⚠️ <b>Did you send this money?</b>

${oe(nt(R(e)))} left your hidden account, and your wallet did not tell me about it. If you sent it yourself, all is well.

<b>If not, somebody else knows your 24 words. Move your money now.</b>
${at.en()}`,waiting:e=>`📥 <b>Your deposit has arrived</b>

${oe(Q(e))} is still at your deposit address, where everyone can see it. The next screen moves it into your hidden account.`,deposit:e=>`➕ <b>Add money</b>

1. Open the deposit screen. Your deposit address is only there. Never trust one that is written in a chat.
2. Send USDT to it on <b>BNB Chain (BEP20)</b>, from an exchange or any wallet.${e?" <b>The first time only</b>, send a tiny bit of BNB there too: the network fee takes about a cent of it.":""}
3. I tell you here when it has arrived. One tap in the wallet then moves it into your hidden account.

👁️ A stranger can see what arrives at that address, and that it goes on into AnomaPay. Your trades after that carry no address.`,depositPractice:"In practice you get pretend money instead of making a deposit. In a real account, the deposit screen would open here.",withdraw:`📤 <b>Send money</b>

You do this in your wallet. I cannot move money.

• To an ordinary address (0x…), it goes out on <b>BNB Chain (BEP20)</b>. If it belongs to an exchange, first check that it takes the coin there. A stranger can see the amount and that address.
• To another AnomaPay account, a stranger cannot see who paid whom, or how much.

Tip: do not send it back to the wallet you paid in from. That links the two ends.`,withdrawPractice:`📤 <b>Send money</b>

You do this in your wallet. Pretend money does not really leave, but you can see what a stranger would see: the amount and the address if you send to an ordinary address; not who paid whom, or how much, if you send to another AnomaPay account.`,balanceUnread:"I have not been able to read your balance yet. Please try again in a moment.",balance:(e,t,n,o,s)=>`💰 <b>${Q(e)}</b>${n?`
<i>without the coins that have no price right now</i>`:""}

${t.join(`
`)}${s?`

${s}`:""}

👁️ Others see: ${Pt}${o?`

<i>Read ${o} minutes ago</i>`:""}`,soonBought:e=>`What you just bought (${R(ye(e))}) usually shows up here within a minute.`,soonSold:"The money from your sale usually shows up here within a minute.",cashLine:e=>`💵 Cash: ${Re(e)}`,holding:(e,t,n,o)=>`${e.emoji} ${R(ye(e))}: ${n===void 0?`${tt.amount(t)} ${R(e.short)} (no price right now)`:`${Q(n)}${o===void 0?"":`, ${He(o)}`}`}`,nameless:e=>`${e.emoji} ${e.short}: not on my list of coins, so I cannot say how much it is`,eye:{title:"👁️ <b>What others see</b>",nothing:"Nothing about you is public yet.",verdict:{trade:{easy:"A stranger could easily link your last trade to you.",possible:"With a lucky guess, a stranger could link your last trade to you.",hard:"Going by time and amount, your last trade is hard to link to you."},payment:{easy:"A stranger could easily link your last payment to your deposit.",possible:"With a lucky guess, a stranger could link your last payment to your deposit.",hard:"Going by time and amount, your last payment is hard to link to your deposit."},now:{easy:"If you trade now, a stranger could easily link it to you.",possible:"If you trade now, a stranger could link it to you with a lucky guess.",hard:"If you trade now, time and amount alone hardly tell that it was you."}},estimate:e=>`<i>${e?`A rule of thumb from ${e.toLocaleString("en-US")} hidden records of others`:"A rule of thumb"}. It can be wrong.</i>`,canFind:"What a stranger can find",couldFind:"With real money, a stranger could find",line:(e,t)=>`
• ${e}  ${t}`,in:(e,t)=>t?`${R(e)} came in`:`an address put in ${R(e)}`,out:(e,t)=>t?`${R(e)} went out`:`an address was paid ${R(e)}`,onlyIf:{in:"if from an ordinary address",out:"if to an ordinary address"},trade:(e,t)=>`${Xe(e)}${t?" (fee included)":""}`,now:"right now",atAddress:e=>`${Q(e)} at your deposit address`,left:e=>`
… and ${e} more. The wallet shows them all.`,hidden:`

Trader, balance, coins: ${Go}`,practice:`

<i>The first pretend money counts as put in a week ago. Practice never reaches the public record.</i>`,ask:{trade:"Could a stranger link your last trade to you?",payment:"Could a stranger link your last payment to your deposit?",now:"If you traded right now, could a stranger link it to you?"},level:{easy:"Yes, easily.",possible:"With a lucky guess.",hard:"Hardly, going by time and amount."},clue:({earlier:e,tie:t})=>{const n=e.kind==="in"?"came in":it(e)==="buy"?"was bought":"the sale brought";switch(t.clue){case"number":return t.part==="rest"?`all that was left ${e.kind==="in"?"of what came in":"after an earlier trade"}`:`${{1:"exactly as much as",.75:"three quarters of what",.5:"half of what",.25:"a quarter of what"}[t.part]} ${n}`;case"size":return`about as much as ${n}`;case"coin":return"the same coin as in an earlier trade";default:return`${qt(t.minutes)} after ${{in:"the deposit",trade:"another trade",out:"a payment"}[e.kind]}${t.clue==="alone"?", almost no other users in between":""}`}},why:e=>{const t=Bt(e);return Pe.eye.reason(e)+(t?` ${Pe.eye.inside[t]}`:"")},inside:{in:"If your money came from another AnomaPay account, a stranger cannot see that it came in.",out:"If the money went to another AnomaPay account, a stranger cannot see that it left.",both:"If the money only went between AnomaPay accounts, a stranger cannot see that."},reason:({about:e,unsure:t,within:n,way:[o,...s]})=>{if(!o)return n?"Your money came from another AnomaPay account. When it was put into that one cannot be seen from here.":"I have not seen money come in, so I cannot compare.";const{earlier:a,later:r,tie:i}=o,l=e!=="now",u=qt(i.minutes),d=l?"In between, other users made":"Since the money went in, other users have made";if(i.clue==="crowd")return`${d} ${Yt(i.others)}. Only those that could be mistaken for yours hide you.`;if(a.kind==="trade"&&r.kind==="out"&&e==="trade")return i.clue==="number"||i.clue==="size"?`What it brought was paid out${t.includes("out")?"":" to an address"} afterwards.`:`${u} later money was paid out${t.includes("out")?"":" to an address"}.`;if(s.length||a.kind!=="in")return`It ${l?"was":"would be"} ${Pe.eye.clue(o)}, and that ${a.kind==="in"?"deposit":a.kind==="out"?"payment":it(a)==="buy"?"purchase":"sale"} ${s.every(v=>v.tie.level==="easy")?"is easy to link to you":"could be linked to you with a lucky guess"}.`;switch(i.clue){case"number":return`It ${l?"took":"would take"} ${Pe.eye.clue(o)}. A number like that can be found again, however long you wait.`;case"soon":return l?`It came only ${u} after the money went in.`:`The money went in only ${u} ago.`;case"alone":return l?`It came ${u} after the money went in, and as far as I can count, almost nobody else used AnomaPay in between.`:`The money went in ${u} ago, and as far as I can count, almost nobody else has used AnomaPay since.`;case"few":return i.others===void 0?`How many other users ${l?"were active in between":"have been active since the money went in"} is not known right now.`:`${d} only ${Yt(i.others)}. That is not many.`;default:return`It ${l?"was":"would be"} ${Pe.eye.clue(o)}, and that is a hint.`}},more:e=>e===1?"One other trade is easy to link to you.":`${e} other trades are easy to link to you.`,ahead:{easy:"A stranger could easily link this to you.",possible:"With a lucky guess, a stranger could link this to you.",hard:"Hard for a stranger to link this to you."},twin:e=>`This is ${Pe.eye.clue(e)}, so a stranger can match the two records.`,short:e=>{const{level:t,way:n,twin:o}=e,s=o&&t!=="easy"?Pe.eye.twin(o):"";return n.length?[{easy:"Easy to link to you.",possible:"A lucky guess could link it to you.",hard:"Hard to link to you."}[t],[Pe.eye.provided(e),s||(t==="hard"?"":Pe.eye.brief(n[0]))].filter(Boolean).join(" ")]:[s,""]},provided:e=>{const t=Bt(e);return t?{in:"That is if your money came from an ordinary address.",out:"That is if the money went to an ordinary address.",both:"That is if ordinary addresses were at the other end."}[t]:""},brief:e=>{const{earlier:t,tie:n}=e;return t.kind!=="in"||n.clue==="number"||n.clue==="size"?`${nt(Pe.eye.clue(e))}.`:n.clue==="soon"?`The money went in only ${qt(n.minutes)} ago.`:n.clue==="alone"?"Almost nobody else has used AnomaPay since the money went in.":n.others===void 0?"How many other users were active since is not known right now.":`Only about ${Je(n.others)} steps by other users since the money went in.`},unreal:"If this were real money:",better:`<blockquote expandable><b>To hide better</b>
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

Since your money came in, other users have made ${Yt(e)}. A trade is harder to link to you from here on. There is no hurry: the longer you wait, the harder it gets.`,noCount:e=>`👁️ <b>I cannot tell yet when you will be better hidden</b>

Since ${e} no public server has answered me, so I cannot count how much other users have used AnomaPay. I keep trying and will tell you once I know.

If you do not want to wait for that: the more time between your deposit and a trade, the better. A day is much better than an hour.`,late:e=>`<i>That was on ${e}. I could not tell you sooner.</i>`,stop:(e,t,n,o,s)=>`📉 <b>A coin is down ${s}% or more</b>
${oe(`${ee(e)} is down ${Qe(t)} since you bought it. You paid ${Q(n)}, now it is worth ${Q(o)}.`)}

Sell? Nothing is sold until you approve.

You can change the ${s}% in the settings.`,profit:(e,t,n,o,s)=>`📈 <b>A coin is up ${s}% or more</b>
${oe(`${ee(e)} is up ${Qe(t)} since you bought it. You paid ${Q(n)}, now it is worth ${Q(o)}.`)}

Take the profit? Nothing is sold until you approve.

You can change the ${s}% in the settings.`,kept:e=>`${ee(e)} stays. I will stay quiet about it until the price has come halfway back, or you buy more.`,alerts:(e,t,n)=>{const o=[t!==null&&`falls ${t}%`,n!==null&&`rises ${n}%`].filter(Boolean).join(" or ");return`🔔 <b>Price alerts</b>

${e.length?`${e.join(`
`)}

Tap one below to delete it.`:"None yet."}

To add one, type <code>alert BNB above 1000</code> or <code>alert PEPE -10%</code>.${o&&`

I also tell you when a coin you bought ${o}.`}`},alertLine:(e,t,n)=>`${e.emoji} ${R(ye(e))} ${t} ${be(n)} USDT`,alertShort:(e,t,n)=>`${Mt(e)} ${t} ${be(n)}`,alertHead:`🔔 <b>I will tell you when it happens</b>

`,alertSet:(e,t,n)=>`${e}

Now ${be(t)} USDT. ${Qe(n)==="0%"?"It is almost there.":`It has to ${n>0?"rise":"fall"} another ${Qe(n)}.`}`,alertPassed:(e,t)=>`${ee(e)} is already there: ${be(t)} USDT.`,alertFar:(e,t,n)=>`${e.emoji} <b>${ee(e)}</b>

${be(t)} USDT is far away from the price now, ${be(n)} USDT. Is that the price you mean?`,untraded:`

AnomaPay does not trade this coin at the moment.`,alertHit:(e,t,n,o)=>`🔔 <b>${R(ye(e))} reached ${be(t)} USDT</b>

Now ${be(n)} USDT, ${He(o)} since you set this alert.

Nothing was traded.`,blind:(e,t)=>`⚠️ <b>I cannot watch some prices</b>
${oe(`${Vo(e)}${e.length>3?` and ${e.length-3} more`:""}`)}

No price has come in since ${t}. Until it is back, I cannot send you price alerts or tell you when a coin you bought has fallen or risen a lot. After that I go on watching by myself.`,tooManyAlerts:"I keep up to 20 alerts. Please delete one first.",when:e=>{const t=`${Ve(e.hour)}:${Ve(e.minute)}`;return e.every==="day"?`every day around ${t}`:e.every==="week"?`every ${Rn[e.weekday??1]} around ${t}`:`every month on the ${Yn(e.monthday??1)} around ${t}`},plans:e=>`🗓️ <b>Scheduled buys</b>

${e.length?`${e.join(`
`)}

Tap one below to stop it.`:"None yet."}

To add one, type <code>buy 5 BNB every day at 9</code> or <code>buy 20 Tesla every Monday at 8pm</code>.

I only ask. Every buy still needs your approval.`,planLine:(e,t,n)=>`${e.emoji} ${Q(t)} of ${R(ye(e))}, ${n}`,planShort:(e,t,n)=>`${Mt(e)} ${Q(t)}, ${n.every==="day"?"daily":n.every==="week"?Rn[n.weekday??1].slice(0,3):Yn(n.monthday??1)} ${Ve(n.hour)}:${Ve(n.minute)}`,planSet:(e,t,n,o)=>`🗓️ <b>I will ask you when it is time</b>

${e}
First time: ${t}${n?` (${R(n)})`:""}, or up to an hour later.${o}

Every buy still needs your approval.

👁️ The same amount at the same time, again and again, can be recognised as one person’s. So I ask at another minute each time. Change the amount now and then, too.`,countInUtc:`

I count in UTC until you have opened the wallet once. After that I count in your own time.`,planDue:(e,t,n,o)=>`🗓️ <b>Time for your scheduled buy</b>
${oe(`${e.emoji} ${Q(t)} of ${ee(e)}${o===void 0?"":`. Price now ${be(o)} USDT`}`)}
${nt(n)}

Nothing is bought until you approve.`,planUntraded:e=>`🗓️ <b>Time for your scheduled buy, but it is not possible right now</b>
${oe(e)}

AnomaPay does not trade this coin at the moment. I will ask again next time.`,planMissed:(e,t)=>`🗓️ <b>A scheduled buy was missed</b>
${oe(e)}

Nothing was bought. I could not ask you on ${t}. I will ask again next time.`,planSkipped:"Skipped. I will ask again next time.",planGoing:"This scheduled buy is already on its way. I will tell you here when it is done.",planDone:e=>`This scheduled buy is already done: ${e}. I will ask again next time.`,planStopped:"Stopped. I will not ask for this one again.",tooManyPlans:"I keep up to 10 scheduled buys. Please stop one first.",limit:e=>e===null?"no limit":Q(e),settings:e=>`⚙️ <b>Settings</b>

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

${Nt.en}`)+`

Your account and your money are still in your wallet. If you want me to watch it again, switch that on in the wallet’s settings.`,notWatching:e=>`<b>I no longer watch your account</b>

I deleted its view-only keys, so I can neither read your balance nor warn you.${e?"":` ${Nt.en}`}

These keys cannot be changed. If you think that somebody copied them before, open a new account in the wallet’s settings and move your money there. You can switch me on again there, too.`,profile:{short:"Trade on BNB Chain without your address on it. The record shows the trade, not who made it. Unofficial, open source.",about:`Everyone sees the trade. Not who made it.

• Trades run inside AnomaPay, so the public record never says who traded
• The key that moves money stays on your phone. The bot can only look
• It speaks first: price alerts, scheduled buys, and when a coin you bought falls or rises a lot
• Try everything with pretend money

Unofficial open-source project, not made by Anoma, AnomaPay or Binance.`,commands:{start:"Menu",buy:"Buy",sell:"Sell",balance:"What I have",stranger:"What others see",alerts:"Price alerts",plans:"Scheduled buys",settings:"Limits and other settings",practice:"Practice with pretend money",language:"English / 한국어",help:"What you can type",forget:"Delete what the bot knows about me"},menuButton:"Wallet"}},Me={b:{tryIt:"🧪 가짜 돈으로 해 보기",openReal:"진짜 계좌 만들기",otherLang:"English",buy:"구매",sell:"판매",balance:"잔고",eye:"남이 보는 것",alerts:"가격 알림",plans:"예약 구매",add:"입금",out:"보내기",more:"더 보기",settings:"설정",help:"도움말",wallet:"내 지갑 열기",menu:"← 메뉴",back:"← 뒤로",practiceOn:"🧪 연습",practiceOff:"연습 끝내기",topUp:"가짜 돈 100 USDT 더",approve:"승인",approveOnPhone:"지갑에서 승인하기",cancel:"취소",again:"다시 해 보기",words:"24개 단어 적어 두기",moveIn:"비공개 계좌로 옮기기",openDeposit:"입금 화면 열기",openSend:"보내기 화면 열기",eyeOnPhone:"지갑에서 보기",search:"내 주소 찾아보기",publicRecord:"공개 기록",sellAll:"전부 판매",sellHalf:"절반 판매",keep:"그냥 두기",skip:"이번은 건너뛰기",buyNow:"지금 사기",onceMore:"한 번 더 사기",stopPlan:"예약 지우기",alertMe:"사지 말고 알림만",newAlert:"+ 알림 추가",newPlan:"+ 예약 추가",memes:"밈코인",stocks:"주식 토큰",coins:"코인",all:"전부",most:"거의 전부",tradeList:"살 수 있는 것 보기",changeLimit:"한도 바꾸기",lines:"내릴 때·오를 때 알림",perTrade:"한 번에",perDay:"하루에",fall:"내릴 때",rise:"오를 때",noLimit:"제한 없음",off:"끄기",cover:"금액 가리기",uncover:"금액 그대로 보이기",waitCrowd:"숨기 좋을 때 알려 주기",stopWaiting:"기다리지 않기",keepSome:"거의 전부만 팔기",wasMe:"제가 보냈습니다",notMe:"제가 한 것이 아닙니다",forget:"모두 지우기",myData:"내 정보 지우기",yes:"네, 맞습니다",no:"아니요",claudeNow:"Claude에게 묻기",claudeNo:"묻지 않기",claudeOn:"Claude 도움 켜기",claudeOff:"Claude 도움 끄기"},buyFor:e=>`${Q(e)}어치 사기`,planFor:e=>`${Q(e)}로 예약하기`,practiceTag:`🧪 <i>연습</i>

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

<code>페페 10달러 사</code>, <code>페페 전부 팔아</code>, <code>잔고</code>처럼 보내 보세요.`,noToken:e=>`${e?`“${R(e)}”: `:""}AnomaPay 목록에 없어서 거래할 수 없습니다.`,notTradable:e=>`${R(e)}: AnomaPay 안에 두거나 보낼 수는 있지만, 지금은 거래할 수 없습니다.`,cashToken:"USDT는 거래할 때 쓰는 돈입니다. 어떤 코인을 사거나 팔까요?",noAmount:"얼마나 할까요? <code>페페 10달러 사</code>는 10 USDT어치를 사고, <code>페페 10% 내리면 알려줘</code>는 10% 내리기를 기다립니다.",oneAtATime:`주문은 한 번에 하나씩만 받습니다. 코인 하나를 USDT로 사거나, 팔아서 USDT로 받습니다.

예: <code>페페 전부 팔아</code>, 끝나면 <code>테슬라 20달러 사</code>`,onlyUsdt:"금액은 모두 USDT입니다. 1 USDT는 약 1달러라서, <code>페페 10달러 사</code>는 10달러쯤 쓰는 주문입니다.",onlyTimes:`예약은 코인 하나를 정한 금액만큼 매일, 매주, 매달(1일~28일) 사는 것만 됩니다. 때가 되면 살지 물어봅니다.

<code>매일 9시 비앤비 5달러 사줘</code>
<code>매주 월요일 저녁 8시 테슬라 20달러 사줘</code>
<code>매달 15일 금 50달러 사줘</code>`,alone:"저는 혼자서 사고팔지 않습니다. 가격이 되면 알려 드릴 수는 있습니다. 그때 직접 정하시면 됩니다. 예: <code>비앤비 1000 넘으면 알려줘</code>",notAlone:"저는 혼자서 사고팔지 않습니다. 그 가격이 되면 바로 알려 드리겠습니다. 살지 팔지는 그때 직접 정하시면 됩니다.",unsure:e=>`<b>이렇게 읽은 것이 맞나요?</b>

${e}`,wish:{buy:(e,t)=>`${ee(e)} ${Q(t)}어치 구매`,sell:(e,t)=>`${ee(e)} ${t>=1?"전부":`${Number((t*100).toFixed(1))}%`} 판매`},oddWords:e=>`

모르는 말: ${e.slice(0,5).map(t=>`“${R(t.slice(0,30))}”`).join(", ")}`,readByClaude:`

<i>제가 읽지 못한 문장이라 Claude가 대신 읽었습니다.</i>`,claudeToo:`

<i>Claude에게도 물어봤지만 알아내지 못했습니다.</i>`,claudeAsk:`

제가 못 읽는 문장은 Anthropic의 AI인 Claude에게 물어봐도 될까요? 그 문장만 쓰신 그대로 보내고, 이름이나 계좌는 보내지 않습니다. 도움말에서 언제든 바꿀 수 있습니다.`,claudeOn:e=>`이제 못 읽는 문장은 Claude에게 물어보겠습니다.${e?" 방금 쓰신 문장을 다시 보내 주세요.":""}`,claudeOff:"알겠습니다. 쓰신 글은 Claude에게 보내지 않습니다.",helpClaude:e=>`

<blockquote expandable><b>${e?"못 읽는 문장은 Claude에게 묻습니다":"못 읽는 문장을 Claude에게 물어봐도 될까요?"}</b>
Claude는 Anthropic의 AI입니다. ${e?"그 문장만":"허락하시면 그 문장만"} 쓰신 그대로 보내고, 이름이나 계좌는 보내지 않습니다. 비밀 단어, 열쇠, 주소처럼 보이는 글은 보내지 않습니다.</blockquote>`,nothingOpen:`기다리는 주문이 없습니다. 아무것도 거래되지 않습니다.

가격 알림과 예약은 각 목록에서 지울 수 있습니다.`,tooLate:"이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.",thanks:"별말씀을요.",secret:(e,t)=>`🔒 <b>${e==="words"?"비밀 단어":"비밀 열쇠"}처럼 보입니다. ${t?"보내신 글을 지웠습니다":"보내신 글을 지금 지워 주세요"}</b>

저는 남겨 두지 않았습니다. 하지만 봇과의 대화는 텔레그램 서버를 거치기 때문에, 이제 비밀이 아닐 수 있습니다.${e==="key"?`

거래 번호였다면 괜찮습니다.`:""}

<b>쓰고 계신 계좌의 것이라면 돈을 새 계좌로 옮기세요.</b>
${at.ko(!0)}

이런 비밀은 지갑 화면에만 적으세요. 저는 절대 묻지 않습니다.`,maybeWords:`무슨 뜻인지 모르겠습니다. <code>페페 10달러 사</code>나 <code>잔고</code>처럼 보내 보세요.

혹시 계좌의 비밀 단어였다면 지금 그 글을 지우고, 지갑 화면에만 적으세요. 저는 아무 데도 넘기지 않았습니다.`,oldButton:"이 버튼은 이제 쓸 수 없습니다.",tooFast:"한꺼번에 너무 많이 왔습니다. 몇 초 뒤에 다시 해 주세요.",onlyText:"저는 글자만 읽을 수 있습니다. <code>페페 10달러 사</code>처럼 적거나 메뉴를 눌러 주세요.",yourId:e=>`텔레그램 ID는 <code>${e}</code>입니다. 이 봇을 직접 운영한다면 이 ID를 OPERATOR_CHAT_ID에 넣으세요. 고장이 나면 알림을 받습니다.`,list:(e,t,n)=>`<b>거래할 수 있는 것</b>

<b>밈코인</b>
${e}

<b>바이낸스 주식 토큰</b>
${t}

<b>코인</b>
${n}

모두 BNB Chain의 USDT로 사고팝니다.`,pickCoin:e=>`<b>${e===void 0?"":`${Q(e)}로 `}무엇을 살까요?</b>`,pickAlertCoin:"🔔 <b>어떤 코인을 지켜볼까요?</b>",pickAlertLine:(e,t)=>`${e.emoji} <b>${ee(e)}</b>
지금 가격 ${be(t)} USDT

얼마나 움직이면 알려 드릴까요? 하나를 누르거나, 가격이나 %를 적어 주세요.`,pickPlanCoin:"🗓️ <b>무엇을 정기적으로 살까요?</b>",pickPlanAmount:e=>`${e.emoji} <b>${ee(e)}</b>

한 번에 얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요.`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${ee(e)} ${Q(t)}어치</b>

얼마나 자주 물어볼까요? 다른 시간은 <code>매주 금요일 밤 9시 ${R(ye(e))} ${Ze(t)}달러 사줘</code>처럼 보내면 됩니다.`,pickAmount:(e,t,n)=>`${e.emoji} <b>${ee(e)}</b>
${t===void 0?"":`지금 가격 ${be(t)} USDT
`}쓸 수 있는 돈 ${Re(n)}

얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요. 딱 떨어지는 금액은 다른 이용자들도 많이 써서 덜 눈에 띕니다.`,dayUsedUp:(e,t,n)=>`${e.emoji} <b>${ee(e)}</b>

지금 한도는 하루에 ${Q(t)}이고, 오늘 ${Q(n)}를 썼습니다. 내일 다시 살 수 있고, 한도를 바꿔도 됩니다.`,pickSell:e=>`<b>무엇을 ${e===void 0?"":e>=1?"전부 ":`${Number((e*100).toFixed(1))}% `}팔까요?</b>`,nothingToSell:"아직 팔 것이 없습니다.",noneTraded:"가지고 계신 코인은 지금 저를 통해 팔 수 없습니다. 제가 아는 AnomaPay 거래 목록에 없는 코인입니다. 코인은 계좌에 그대로 있습니다. 가장 새로운 목록은 지갑에 있습니다.",pickShare:(e,t,n)=>`${e.emoji} <b>${ee(e)}</b>
가진 양 ${st(t,e)}${n===void 0?"":`, 지금 ${Q(n)}`}

얼마나 팔까요? 하나를 누르거나, 30%처럼 적어 주세요.

산 수량 그대로나 딱 절반을 팔면 남이 알아보기 쉬워서, 딱 떨어지는 수량으로 맞춰 드립니다. “전부”만은 맞출 수 없으니, 더 잘 숨으려면 “거의 전부”를 고르세요.`,notHeld:e=>`${ee(e)}: 가지고 있지 않습니다.`,buyCard:(e,t,n,o,s)=>`<b>${Q(t)}로 ${ee(e)} 구매</b>

${e.emoji} 약 ${st(n,e)}
가격 ${be(o)} USDT

${s?"지갑에서 ":""}승인하셔야 삽니다. 3분 안에 승인하면 되고, 가격은 그때 다시 확인합니다.`,sellCard:(e,t,n,o,s,a)=>`<b>${ee(e)} ${n>=1?"전부":`${Math.round(n*100)}%`} 판매</b>

${e.emoji} ${st(t,e)}${n>=1?"":" (딱 떨어지게)"}
💵 약 ${Q(o)}${s===void 0?"":`
산 값보다 ${He(s)}`}

${a?"지갑에서 ":""}승인하셔야 팝니다. 3분 안에 승인하면 되고, 가격은 그때 다시 확인합니다.`,paused:"AnomaPay가 지금 BNB Chain 서비스를 멈춰 두었습니다. 돈은 그대로 있습니다. 나중에 다시 해 주세요.",noPrice:(e,t)=>t?`${ee(e)}: ${t}부터 가격이 들어오지 않습니다. 나중에 다시 해 주세요.`:`${ee(e)} 가격을 지금 가져오지 못했습니다. 잠시 뒤 다시 해 주세요.`,tooLittle:(e,t)=>`쓸 수 있는 돈은 ${Re(e)}인데 이 주문은 ${Q(t)}입니다.`,overTrade:(e,t)=>`지금 한도는 한 번에 ${Q(e)}인데, 이번 주문은 ${Q(t)}입니다.`,overDay:(e,t,n)=>`지금 한도는 하루에 ${Q(e)}입니다. 오늘 이미 ${Q(t)}를 썼고, 이번 것까지 하면 ${Q(n)}가 됩니다.`,noOrder:"주문을 넣지 않았습니다. ",noPlan:"예약하지 않았습니다. ",orderGone:"그 주문을 찾지 못했습니다.",orderClosed:"이미 끝난 주문입니다.",orderExpired:"3분이 지나 가격이 바뀌었을 수 있습니다. 다시 하면 새 가격으로 보여 드립니다.",orderChanged:"주문을 보여 드린 뒤에 잔고나 한도가 바뀌어서 이 주문은 넣지 않았습니다.",approveOnPhone:"진짜 주문은 지갑에서 승인합니다. 주문 아래 버튼을 눌러 주세요.",cancelled:"취소했습니다. 아무것도 거래하지 않았습니다.",cancelledRest:"취소했습니다. 다만 그 전에 승인하신 것은 이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.",sent:(e,t)=>`📨 <b>주문이 나갔습니다</b>
${oe(Me.step[t==="buy"?"buying":"selling"](e))}

지금 AnomaPay가 거래한 사람을 가리는 작업을 하고 있습니다. 1분쯤 걸립니다. 지갑은 닫아도 됩니다. 끝나면 여기로 알려 드립니다.`,unknownOutcome:(e,t,n)=>`⏳ <b>주문 결과를 기다립니다</b>
${oe(Me.step[t==="buy"?"buying":"selling"](e))}

<b>다시 주문하지 마세요.</b> 같은 거래가 두 번 될 수 있습니다. 돈은 사라지지 않습니다. 거래가 됐거나, 아니면 계좌가 그대로입니다.

${n?"AnomaPay가 주문을 받은 것까지는 확인했습니다. 어떻게 끝났는지 보이는 대로 여기로 알려 드립니다.":"AnomaPay에 보내다가 연결이 끊겨서, 도착했을 수도 있고 아닐 수도 있습니다. 계속 확인하고, 어떻게 됐는지 여기로 알려 드립니다."}`,failed:(e,t,n)=>`⚠️ <b>${t==="buy"?"사지":"팔지"} 못했습니다</b>
${oe(ee(e))}${n?`

${Qo(n,e)?oe(R(n)):R(n)}`:""}`,step:{buying:e=>`${ee(e)} 구매`,selling:e=>`${ee(e)} 판매`,sending:e=>`${R(e)} 보내기`,adding:e=>`비공개 계좌로 ${R(e)} 옮기기`},lost:(e,t)=>`⚠️ <b>${t}분이 지나도 확인되지 않습니다</b>
${oe(e)}

안 된 것으로 보고 그만 기다립니다. 실제로 가진 것은 잔고에서 볼 수 있습니다.`,done:e=>`✅ <b>${e==="buy"?"구매":"판매"}가 끝났습니다</b>`,receipt:(e,t)=>oe(Xe(e)+(t===void 0?"":`, 산 값보다 ${He(t)}`)),cashLeft:e=>`
남은 돈 ${oe(Re(e))}`,inPublic:e=>`

👁️ ${e?"진짜 거래였다면 공개 기록에 남을 것":"공개 기록에 남은 것"}
<blockquote>코인, 금액, 시각: 누구나 볼 수 있음
거래한 사람: ${Pt}</blockquote>`,whoseBar:"보통 거래 봇이었다면 검은 줄 자리에 지갑 주소가 적혔을 것입니다.",recordNote:"<i>공개 기록을 열면, 이 거래를 본 IP 주소를 BscScan이 알게 됩니다.</i>",elsewhere:(e,t)=>`❓ <b>${e==="buy"?"구매":"판매"}가 끝났습니다. 직접 하셨나요?</b>
${oe(Xe(t))} (수수료 포함)

${Me.notThroughMe}`,swapped:e=>`❓ <b>코인을 바꿨습니다. 직접 하셨나요?</b>
${oe(Xe(e))} (수수료 포함)

${Me.notThroughMe}`,notThroughMe:"저를 거치지 않고 이 계좌로 한 거래입니다. 다른 기기에서 하셨을 수 있습니다. 직접 하셨다면 괜찮습니다. <b>아니라면 바로 아래 버튼을 누르세요.</b>",wasMe:"알겠습니다. 계속 지켜보겠습니다.",notMe:`⚠️ <b>그렇다면 누군가 24개 단어를 알아낸 것입니다. 지금 돈을 옮기세요.</b>

${at.ko()}`,arrived:(e,t,n,o)=>`💵 <b>돈이 비공개 계좌에 들어왔습니다</b>
${oe(Q(e)+(Math.abs(t-e)<.01?"":`. 쓸 수 있는 돈은 모두 ${Re(t)}입니다.`))}

👁️ ${o?"이 돈이 들어온 것은 남에게 보입니다.":"보통 주소에서 온 돈이라면 들어온 것이 남에게 보입니다. 그럴 때"} 지금 바로 거래하면 누가 했는지 남이 쉽게 알 수 있습니다. 다른 이용자들도 AnomaPay를 쓰고 나면 어려워집니다.`+(n?`

<b>3단계 중 마지막:</b> 몇 시간 뒤에 작은 거래를 한 번 해 보세요. 숨기 좋은 때가 되면 알려 드릴까요?`:""),arrivedCoin:(e,t)=>`📥 <b>${t==="nothing"?"모르는 코인이":"코인이"} 들어왔습니다</b>
${oe(R(e))}

`+{price:"손익을 알려 드릴 때는 지금 가격에 산 것으로 셉니다.",name:"지금 가격을 받지 못해서 손익은 알려 드리지 못합니다.",nothing:"이름과 수량, 가격을 제가 알 수 없습니다. 어디서 왔는지 모르는 것이면 그대로 두세요."}[t],sentOut:(e,t)=>`✅ <b>보내기가 끝났습니다</b>
${oe(R(e))}

👁️ ${t?"금액과 받은 주소는 남에게 보입니다. 누가 보냈는지는 기록에 없지만, 금액이 앞서 한 입금이나 판매와 맞으면 짐작할 수 있습니다.":"누가 누구에게 얼마를 보냈는지 남에게 보이지 않습니다."}`,leftUnasked:e=>`⚠️ <b>돈이 나갔습니다. 직접 보내셨나요?</b>

비공개 계좌에서 나간 것: ${oe(R(e))}. 지갑에서 보냈다는 연락을 받지 못했습니다. 직접 보내셨다면 괜찮습니다.

<b>아니라면 누군가 24개 단어를 알아낸 것입니다. 지금 돈을 옮기세요.</b>
${at.ko()}`,waiting:e=>`📥 <b>입금한 돈이 도착했습니다</b>

${oe(Q(e))}가 아직 입금 주소에 있습니다. 누구나 볼 수 있는 곳입니다. 다음 화면에서 비공개 계좌로 옮기세요.`,deposit:e=>`➕ <b>입금</b>

1. 입금 화면을 여세요. 입금 주소는 그 화면에만 있습니다. 채팅에 적힌 주소는 믿지 마세요.
2. 거래소나 지갑에서 그 주소로 USDT를 <b>BNB Chain(BEP20)</b>으로 보내세요.${e?" <b>처음 한 번만</b> BNB도 아주 조금 보내세요. 네트워크 수수료로 1센트어치쯤 씁니다.":""}
3. 도착하면 여기로 알려 드립니다. 그때 지갑에서 한 번 누르면 비공개 계좌로 옮겨집니다.

👁️ 그 주소로 들어온 돈과, 그 돈이 AnomaPay로 들어간 것까지는 남에게 보입니다. 그다음에 하는 거래에는 주소가 남지 않습니다.`,depositPractice:"연습에서는 입금 대신 가짜 돈을 받습니다. 진짜 계좌라면 이 자리에서 입금 화면이 열립니다.",withdraw:`📤 <b>보내기</b>

보내기는 지갑에서 직접 하셔야 합니다. 저는 돈을 움직일 수 없습니다.

• 보통 주소(0x…)로는 <b>BNB Chain(BEP20)</b>으로 나갑니다. 거래소로 보낸다면 그 코인을 BEP20으로 받는지 먼저 확인하세요. 금액과 그 주소는 남에게 보입니다.
• 다른 AnomaPay 계좌로 보내면 누가 누구에게 얼마를 보냈는지 보이지 않습니다.

팁: 돈을 넣었던 그 지갑으로 되돌려 보내지 마세요. 처음과 끝이 연결됩니다.`,withdrawPractice:`📤 <b>보내기</b>

보내기는 지갑에서 합니다. 가짜 돈은 실제로 나가지 않지만, 남에게 무엇이 보이는지는 그대로 볼 수 있습니다. 보통 주소로 보내면 금액과 그 주소가 보이고, 다른 AnomaPay 계좌로 보내면 누가 누구에게 얼마를 보냈는지 보이지 않습니다.`,balanceUnread:"아직 잔고를 읽지 못했습니다. 잠시 뒤 다시 해 주세요.",balance:(e,t,n,o,s)=>`💰 <b>${Q(e)}</b>${n?`
<i>지금 가격이 없는 코인은 뺀 값입니다</i>`:""}

${t.join(`
`)}${s?`

${s}`:""}

👁️ 남이 보는 것: ${Pt}${o?`

<i>${o}분 전에 읽은 값입니다</i>`:""}`,soonBought:e=>`방금 산 것(${R(ye(e))})은 보통 1분 안에 여기 나옵니다.`,soonSold:"방금 판 돈은 보통 1분 안에 여기 나옵니다.",cashLine:e=>`💵 현금: ${Re(e)}`,holding:(e,t,n,o)=>`${e.emoji} ${R(ye(e))}: ${n===void 0?`${tt.amount(t)} ${R(e.short)} (지금 가격 없음)`:`${Q(n)}${o===void 0?"":`, ${He(o)}`}`}`,nameless:e=>`${e.emoji} ${e.short}: 제가 아는 목록에 없는 코인이라 수량을 알 수 없습니다`,eye:{title:"👁️ <b>남이 보는 것</b>",nothing:"아직 공개 기록에 남은 것이 없습니다.",verdict:{trade:{easy:"마지막 거래는 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"마지막 거래는 누가 했는지 남이 짐작으로 맞힐 수도 있습니다.",hard:"마지막 거래는 시각과 금액만으로는 누가 했는지 알기 어렵습니다."},payment:{easy:"마지막 송금은 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"마지막 송금은 누가 했는지 남이 짐작으로 맞힐 수도 있습니다.",hard:"마지막 송금은 시각과 금액만으로는 누가 했는지 알기 어렵습니다."},now:{easy:"지금 거래하면 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"지금 거래하면 누가 했는지 남이 짐작으로 맞힐 수도 있습니다.",hard:"지금 거래해도 시각과 금액만으로는 누가 했는지 알기 어렵습니다."}},estimate:e=>`<i>${e?`다른 이용자들의 숨은 기록 ${e.toLocaleString("en-US")}개로 `:""}어림짐작한 것이라 틀릴 수 있습니다.</i>`,canFind:"남이 찾아낼 수 있는 것",couldFind:"진짜 돈이었다면 남이 찾아낼 수 있는 것",line:(e,t)=>`
• ${e}  ${t}`,in:(e,t)=>t?`${R(e)} 들어옴`:`어떤 주소에서 ${R(e)} 들어옴`,out:(e,t)=>t?`${R(e)} 나감`:`어떤 주소로 ${R(e)} 나감`,onlyIf:{in:"보통 주소에서 왔다면",out:"보통 주소로 보냈다면"},trade:(e,t)=>`${Xe(e)}${t?" (수수료 포함)":""}`,now:"지금",atAddress:e=>`입금 주소에 ${Q(e)}`,left:e=>`
… 그 밖에 ${e}개. 지갑에서 모두 볼 수 있습니다.`,hidden:`

거래한 사람, 잔고, 가진 코인: ${Go}`,practice:`

<i>처음 받은 가짜 돈은 일주일 전에 넣은 것으로 쳤습니다. 연습은 공개 기록에 남지 않습니다.</i>`,ask:{trade:"마지막 거래를 누가 했는지 남이 알 수 있을까요?",payment:"마지막 송금을 누가 했는지 남이 알 수 있을까요?",now:"지금 거래하면 누가 했는지 남이 알 수 있을까요?"},level:{easy:"네, 쉽게 알 수 있습니다.",possible:"짐작으로 맞힐 수도 있습니다.",hard:"시각과 금액만으로는 알기 어렵습니다."},clue:({earlier:e,tie:t})=>{const n=e.kind==="in"?"들어온 금액":it(e)==="buy"?"산 수량":"판 돈",o=n==="산 수량"?"수량":"금액";switch(t.clue){case"number":return t.part==="rest"?`${e.kind==="in"?"들어온 금액에서":"앞선 거래 뒤"} 남은 것 전부`:`${n}${{1:`과 똑같은 ${o}`,.75:"의 4분의 3",.5:"의 딱 절반",.25:"의 4분의 1"}[t.part]}`;case"size":return`${n}과 비슷한 ${o}`;case"coin":return"전에 거래한 것과 같은 코인";default:return`${{in:"입금",trade:"다른 거래",out:"송금"}[e.kind]} ${zt(t.minutes)} 뒤${t.clue==="alone"?", 다른 이용자가 거의 없던 때":""}`}},why:e=>{const t=Bt(e);return Me.eye.reason(e)+(t?` ${Me.eye.inside[t]}`:"")},inside:{in:"다른 AnomaPay 계좌에서 온 돈이라면, 들어온 것이 남에게 보이지 않습니다.",out:"다른 AnomaPay 계좌로 보낸 돈이라면, 나간 것이 남에게 보이지 않습니다.",both:"AnomaPay 계좌끼리 주고받은 돈이라면 남에게 보이지 않습니다."},reason:({about:e,unsure:t,within:n,way:[o,...s]})=>{if(!o)return n?"다른 AnomaPay 계좌에서 온 돈입니다. 그 계좌에 언제 들어갔는지는 여기서 알 수 없습니다.":"들어온 돈을 본 적이 없어서 비교할 수 없습니다.";const{earlier:a,later:r,tie:i}=o,l=e!=="now",u=zt(i.minutes),d=l?"그사이":"돈이 들어간 뒤로";if(i.clue==="crowd")return`${d} 다른 이용자들의 입금, 송금, 거래가 ${Je(i.others)}건쯤 있었습니다. 그중 비슷해 보이는 것만 숨는 데 도움이 됩니다.`;if(a.kind==="trade"&&r.kind==="out"&&e==="trade")return i.clue==="number"||i.clue==="size"?`그 거래로 받은 돈이 그 뒤${t.includes("out")?"에":" 어떤 주소로"} 나갔습니다.`:`${u} 뒤에${t.includes("out")?"":" 어떤 주소로"} 돈이 나갔습니다.`;if(s.length||a.kind!=="in")return`${Me.eye.clue(o)}입니다. 그 ${a.kind==="in"?"입금은":a.kind==="out"?"송금은":it(a)==="buy"?"구매는":"판매는"} 누가 했는지 ${s.every(v=>v.tie.level==="easy")?"쉽게 알 수 있습니다":"짐작으로 맞힐 수도 있습니다"}.`;switch(i.clue){case"number":return`${Me.eye.clue(o)}입니다. 그런 숫자는 아무리 오래 기다려도 다시 찾아낼 수 있습니다.`;case"soon":return l?`돈이 들어가고 겨우 ${u} 뒤였습니다.`:`돈이 들어간 지 겨우 ${u} 됐습니다.`;case"alone":return l?`돈이 들어가고 ${u} 뒤였는데, 세어 보니 그사이 AnomaPay를 쓴 다른 이용자가 거의 없습니다.`:`돈이 들어간 지 ${u} 됐고, 세어 보니 그 뒤로 AnomaPay를 쓴 다른 이용자가 거의 없습니다.`;case"few":return i.others===void 0?`${d} 다른 이용자들이 얼마나 썼는지 지금은 알 수 없습니다.`:`${d} 다른 이용자들의 입금, 송금, 거래가 ${Je(i.others)}건쯤뿐이라 많지 않습니다.`;default:return`${Me.eye.clue(o)}이라서 단서가 됩니다.`}},more:e=>`다른 거래 ${e}건은 누가 했는지 쉽게 알 수 있습니다.`,ahead:{easy:"이대로 하면 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"이대로 하면 누가 했는지 남이 짐작으로 맞힐 수도 있습니다.",hard:"이대로 해도 누가 했는지 남이 알기 어렵습니다."},twin:e=>`${Me.eye.clue(e)}입니다. 그래서 남이 두 기록을 맞춰 볼 수 있습니다.`,short:e=>{const{level:t,way:n,twin:o}=e,s=o&&t!=="easy"?Me.eye.twin(o):"";return n.length?[{easy:"누가 했는지 쉽게 알 수 있습니다.",possible:"누가 했는지 짐작으로 맞힐 수도 있습니다.",hard:"누가 했는지 알기 어렵습니다."}[t],[Me.eye.provided(e),s||(t==="hard"?"":Me.eye.brief(n[0]))].filter(Boolean).join(" ")]:[s,""]},provided:e=>{const t=Bt(e);return t?{in:"보통 주소에서 온 돈이라면 그렇습니다.",out:"보통 주소로 보낸 돈이라면 그렇습니다.",both:"보통 주소와 주고받은 돈이라면 그렇습니다."}[t]:""},brief:e=>{const{earlier:t,tie:n}=e;return t.kind!=="in"||n.clue==="number"||n.clue==="size"?`${Me.eye.clue(e)}입니다.`:n.clue==="soon"?`돈이 들어간 지 ${zt(n.minutes)}밖에 안 됐습니다.`:n.clue==="alone"?"돈이 들어간 뒤로 다른 이용자가 거의 없습니다.":n.others===void 0?"그 뒤로 다른 이용자들이 얼마나 썼는지 지금은 알 수 없습니다.":`돈이 들어간 뒤로 다른 이용자들이 한 일은 ${Je(n.others)}건쯤뿐입니다.`},unreal:"진짜 돈이라면:",better:`<blockquote expandable><b>더 잘 숨으려면</b>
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
${oe(`${ee(e)}, 산 값보다 ${Qe(t)} 내림. 산 값 ${Q(n)}, 지금 ${Q(o)}`)}

팔까요? 승인하기 전에는 아무것도 팔지 않습니다.

${s}%라는 기준은 설정에서 바꿀 수 있습니다.`,profit:(e,t,n,o,s)=>`📈 <b>산 코인이 ${s}% 이상 올랐습니다</b>
${oe(`${ee(e)}, 산 값보다 ${Qe(t)} 오름. 산 값 ${Q(n)}, 지금 ${Q(o)}`)}

이익을 챙길까요? 승인하기 전에는 아무것도 팔지 않습니다.

${s}%라는 기준은 설정에서 바꿀 수 있습니다.`,kept:e=>`${ee(e)}: 그대로 둡니다. 가격이 절반쯤 되돌아오거나 더 사기 전에는 같은 알림을 보내지 않습니다.`,alerts:(e,t,n)=>{const o=[t!==null&&`${t}% 내리`,n!==null&&`${n}% 오르`].filter(Boolean).join("거나 ").replace(/내리$/,"내릴").replace(/오르$/,"오를");return`🔔 <b>가격 알림</b>

${e.length?`${e.join(`
`)}

지우려면 아래에서 누르세요.`:"아직 없습니다."}

<code>비앤비 1000 넘으면 알려줘</code>, <code>페페 10% 내리면 알려줘</code>처럼 보내면 추가됩니다.${o&&`

산 코인이 ${o} 때도 알려 드립니다.`}`},alertLine:(e,t,n)=>`${e.emoji} ${R(ye(e))} ${be(n)} USDT ${t==="above"?"이상":"이하"}`,alertShort:(e,t,n)=>`${Mt(e)} ${be(n)} ${t==="above"?"이상":"이하"}`,alertHead:`🔔 <b>이렇게 되면 알려 드리겠습니다</b>

`,alertSet:(e,t,n)=>`${e}

지금 ${be(t)} USDT. ${Qe(n)==="0%"?"거의 다 왔습니다.":`${Qe(n)} 더 ${n>0?"올라야":"내려야"} 합니다.`}`,alertPassed:(e,t)=>`${ee(e)}: 이미 그 가격입니다. 지금 ${be(t)} USDT입니다.`,alertFar:(e,t,n)=>`${e.emoji} <b>${ee(e)}</b>

지금 가격은 ${be(n)} USDT인데, ${be(t)} USDT는 많이 떨어져 있습니다. 이 가격이 맞나요?`,untraded:`

지금은 AnomaPay에서 이 코인을 거래할 수 없습니다.`,alertHit:(e,t,n,o)=>`🔔 <b>${R(ye(e))}, ${be(t)} USDT에 닿았습니다</b>

지금 ${be(n)} USDT, 알림을 건 뒤로 ${He(o)}.

아무것도 거래하지 않았습니다.`,blind:(e,t)=>`⚠️ <b>가격을 볼 수 없는 코인이 있습니다</b>
${oe(`${Vo(e)}${e.length>3?` 외 ${e.length-3}개`:""}`)}

${t}부터 가격이 들어오지 않습니다. 다시 들어올 때까지는 가격 알림도, 산 코인이 많이 내리거나 올랐다는 알림도 보내 드리지 못합니다. 들어오면 이어서 지켜봅니다.`,tooManyAlerts:"알림은 20개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.",when:e=>{const t=`${Ve(e.hour)}:${Ve(e.minute)}`;return e.every==="day"?`매일 ${t}쯤`:e.every==="week"?`매주 ${Hn[e.weekday??1]} ${t}쯤`:`매달 ${e.monthday??1}일 ${t}쯤`},plans:e=>`🗓️ <b>예약 구매</b>

${e.length?`${e.join(`
`)}

지우려면 아래에서 누르세요.`:"아직 없습니다."}

<code>매일 9시 비앤비 5달러 사줘</code>, <code>매주 월요일 저녁 8시 테슬라 20달러</code>처럼 보내면 추가됩니다.

저는 물어보기만 합니다. 살 때마다 승인이 필요합니다.`,planLine:(e,t,n)=>`${e.emoji} ${R(ye(e))} ${Q(t)}어치, ${n}`,planShort:(e,t,n)=>`${Mt(e)} ${Q(t)}, ${n.every==="day"?"매일":n.every==="week"?Hn[n.weekday??1]:`${n.monthday??1}일`} ${Ve(n.hour)}:${Ve(n.minute)}`,planSet:(e,t,n,o)=>`🗓️ <b>때가 되면 물어보겠습니다</b>

${e}
첫 번째: ${t}부터 한 시간 안${n?` (${R(n)})`:""}${o}

살 때마다 승인이 필요합니다.

👁️ 늘 같은 때에 같은 금액을 사면 한 사람이 사는 것임을 남이 알아챌 수 있습니다. 그래서 물어보는 시각을 매번 바꿉니다. 금액도 가끔 바꿔 보세요.`,countInUtc:`

지갑을 한 번 열기 전까지는 UTC로 셉니다. 그 뒤로는 계신 곳의 시간으로 셉니다.`,planDue:(e,t,n,o)=>`🗓️ <b>예약한 구매 시간입니다</b>
${oe(`${e.emoji} ${ee(e)} ${Q(t)}어치${o===void 0?"":`, 지금 가격 ${be(o)} USDT`}`)}
${n}

승인하기 전에는 아무것도 사지 않습니다.`,planUntraded:e=>`🗓️ <b>예약한 구매 시간인데 지금은 살 수 없습니다</b>
${oe(e)}

지금은 AnomaPay에서 이 코인을 거래할 수 없습니다. 다음 예약 때 다시 물어보겠습니다.`,planMissed:(e,t)=>`🗓️ <b>예약한 구매를 놓쳤습니다</b>
${oe(e)}

아무것도 사지 않았습니다. ${t}에 물어봤어야 하는데 그러지 못했습니다. 다음 예약 때 다시 물어보겠습니다.`,planSkipped:"이번은 건너뜁니다. 다음 예약 때 다시 물어보겠습니다.",planGoing:"이 예약 구매는 이미 나갔습니다. 끝나면 여기로 알려 드립니다.",planDone:e=>`이 예약 구매는 이미 했습니다: ${e}. 다음 예약 때 다시 물어보겠습니다.`,planStopped:"예약을 지웠습니다. 다시 묻지 않습니다.",tooManyPlans:"예약은 10개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.",limit:e=>e===null?"제한 없음":Q(e),settings:e=>`⚙️ <b>설정</b>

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

${Nt.ko}`)+`

계좌와 돈은 지갑에 그대로 있습니다. 다시 지켜보게 하려면 지갑 설정에서 켜세요.`,notWatching:e=>`<b>이제 이 계좌를 지켜보지 않습니다</b>

보기 전용 열쇠를 지웠습니다. 그래서 잔고를 읽거나 미리 알려 드릴 수 없습니다.${e?"":` ${Nt.ko}`}

이 열쇠는 바꿀 수 없습니다. 누가 전에 베껴 갔을 것 같으면 지갑 설정에서 새 계좌를 만들고 돈을 옮기세요. 저를 다시 켜는 것도 거기서 할 수 있습니다.`,profile:{short:"내 주소를 남기지 않는 BNB Chain 거래 봇. 기록에는 거래만 남고, 누가 했는지는 남지 않습니다. 비공식, 오픈소스.",about:`거래는 보여도, 누군지는 안 보입니다.

• AnomaPay 안에서 사고팔아서 공개 기록에 누가 했는지 남지 않습니다
• 돈을 움직이는 열쇠는 폰에만 있습니다. 봇은 볼 수만 있습니다
• 가격 알림, 예약 구매, 산 코인이 많이 내리거나 오를 때 먼저 말을 겁니다
• 가짜 돈으로 전부 해 볼 수 있습니다

비공식 오픈소스 프로젝트이며, Anoma, AnomaPay, Binance가 만든 것이 아닙니다.`,commands:{start:"메뉴",buy:"구매",sell:"판매",balance:"내가 가진 것",stranger:"남이 보는 것",alerts:"가격 알림",plans:"예약 구매",settings:"한도와 그 밖의 설정",practice:"가짜 돈으로 연습",language:"한국어 / English",help:"쓸 수 있는 말",forget:"봇이 아는 내 정보 지우기"},menuButton:"지갑"}},Ut={en:Pe,ko:Me};function Da({openly:e,coverTold:t,lang:n},o){if(e)return{text:Bo(o),explains:!1};const s=!t&&pa(o);return{text:s?`${o}

${Ut[n??"en"].covered}`:o,explains:s}}const Ua=`abandon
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
`),Xo=e=>e.normalize("NFKC").toLowerCase().split(/[^\p{L}]+/u).filter(Boolean),Zo=new Set(Ua);function Ct(e){const t=[...new Set(Xo(e))];return{words:t.length,known:t.filter(n=>Zo.has(n)).length}}const ja=/(?<![\w/])(?:0x)?(?:[\da-f]\s?){63}[\da-f](?![\da-z])/i;function Wa(e){if(ja.test(e))return"key";const{words:t,known:n}=Ct(e);if(t>=12&&n>=t*.8)return"words";let o=0;return Xo(e).some(s=>(o=Zo.has(s)?o+1:0)>=8)?"words":void 0}const Fa=e=>e.split(/\s+/),Jo=e=>new Map(e.flatMap(([t,n])=>Fa(n).map(o=>[o,t]))),Ra=Jo([["buy","buy buying get getting grab purchase ape invest spend put throw"],["sell","sell selling dump unload liquidate close exit"],["swap","swap convert exchange trade turn switch"],["alert","alert alerts notify ping remind watch warn inform"],["price","price prices quote"],["deposit","deposit"],["withdraw","withdraw send transfer"],["plan","schedule scheduled recurring regularly regular auto automatic automatically dca"],["not","dont cannot not never"],["off","cancel stop delete remove undo abort clear off nevermind"],["if","if when once whenever after until till unless"],["up","up rise rises rising gain gains climb climbs jump jumps pump pumps increase increases"],["down","down drop drops dropping fall falls falling lose loses crash crashes dips dumps decrease decreases"],["above","above over exceed exceeds higher"],["below","below under beneath lower"],["hit","hit hits reach reaches reached touch touches gets becomes equals"],["limit","limit"],["to","to"],["by","by"],["at","at"],["all","all everything entire whole"],["except","but except keep keeping leave leaving"],["foreign","won krw eur euro euros gbp pound pounds jpy yen cny yuan € £ ¥ ₩"],["later","tomorrow tonight later soon next"],["oddtime","hour hours minute minutes day days week weeks month months year years weekday weekdays weekend weekends biweekly hourly yearly twice every each last"],["memes","meme memes memecoin memecoins"],["stocks","stock stocks equity equities"],["filler",`of for worth with into in my mine me the a an please pls plz on some and i i'd i'll i'm i've im want wanna would like can could may will do or you u we us our let's lets go goes going gonna
     ahead just now right away today immediately asap quickly quick fast hey hi hello yo ok okay yes yeah yep sure thanks thank thx bot sir this that it its it's is be are amount order
     place make do give gimme from using use via coin coins token tokens share shares usd usdt dollar dollars buck bucks $ current currently market holding holdings position have has hold own got more
     another again only exactly about around extra back value then rest bag bags stack balance wallet account funds money am`]]),Fe="(?:해|해요|해줘|해줘요|해줘라|해주세요|해주십시오|해주라|해줄래|해줄래요|해주실래요|해주시겠어요|해라|하자|하고|하기|하라고|할게|할게요|할께|할래|할래요|할까|할까요|합니다|하겠습니다|하려고|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|좀|요)?",Be="(?:줘|줘요|줘라|주세요|주십시오|주라|주라고|줄래|줄래요|주실래요|주시겠어요|줄게|줄게요|주실|주면|주시면|주고|줄)",Ha=/(?:으로|이랑|에서|까지|부터|을|를|은|는|이|가|도|만|로|의|에|랑|하고|과|와|나|요)$/u,Ya=[[["buy"],new RegExp(`^(?:사(?:${Be}|자|자고|라|라고|봐|봐요|보자|볼게|볼래|볼까|요|죠|고|기|게|다|다줘|면|두자|둬|놔)?|살(?:래|래요|게|게요|께|께요|까|까요|거야|거예요|겁니다)?|삽니다|산다|사겠습니다|(?:매수|구매|구입)${Fe}|담아${Be}?|담자|담을래)$`)],[["sell"],new RegExp(`^(?:팔(?:아(?:${Be}|라|라고|요|봐|버려|버리자|치워|치우자)?|자|래|래요|게|게요|께|고|기|다|면|까|까요|거야|거예요|겁니다|겠습니다)|팝니다|판다|(?:매도|판매|처분|청산|현금화)${Fe}|던져|던지자)$`)],[["swap"],new RegExp(`^(?:바꿔${Be}?|바꾸(?:자|고|기)|바꿀(?:래|게|까)요?|(?:환전|교환|스왑)${Fe})$`)],[["alert"],new RegExp(`^(?:알려(?:${Be}|라|요)?|(?:알림|알람)(?:을|이|도)?${Fe}|울려${Be}?|말해${Be}?|얘기해${Be}?|연락${Fe})$`)],[["price"],/^(?:가격|가격은|가격이|가격을|시세|시세는|시세가|시세를|얼마|얼마야|얼마예요|얼마에요|얼마인가요|얼마임|얼마니|얼마지|얼마죠|얼마나)$/],[["deposit"],new RegExp(`^(?:입금|충전)${Fe}$`)],[["withdraw"],new RegExp(`^(?:(?:출금|인출|송금|전송)${Fe}|보내(?:${Be}|기|자|고)?)$`)],[["line"],new RegExp(`^(?:(?:손절|익절|손절매|스탑로스)(?:선|가)?(?:을|를)?${Fe})$`)],[["plan"],new RegExp(`^(?:정기|정기적으로|자동|자동으로|꾸준히|예약${Fe})$`)],[["off"],new RegExp(`^(?:(?:취소|중지|중단|해제|삭제)${Fe}|그만(?:해|둬|두자|하자|할래)?|지워${Be}?|지우(?:기|자)|꺼${Be}?|끄(?:기|자|고)|없애${Be}?|멈춰${Be}?|됐어|됐어요|관둬|관두자)$`)],[["not"],new RegExp(`^(?:안|안(?:돼|되|될|사|살|팔)[가-힣]*|ᄂ+|못|싫(?:어|어요|다|은데|은데요|습니다)|마|마라|마요|마세요|말자|말래|말아${Be}?|않(?:아|을래|을게|고)|(?:사|팔)지(?:마|마라|마요|마세요|말고|말자|말아|않아|않을래)?)$`)],[["up","if"],/^(?:오르면|오르거든|오를때|올라가면|올라오면|올랐을때|상승하면|상승시|뛰면)$/],[["up"],/^(?:오르|오를|오르거나|올라|올라갈|올라가거나|상승|상승할|급등)$/],[["above","if"],/^(?:넘으면|넘어가면|넘어서면|넘기면|넘을때|이상이면|이상되면|이상일때|초과하면|초과면|돌파하면|돌파시|뚫으면|뚫리면)$/],[["above"],/^(?:이상|이상으로|초과|위|위로|돌파|넘을|넘어|넘게|넘어갈)$/],[["down","if"],/^(?:내리면|내리거든|내릴때|내려가면|내려오면|떨어지면|떨어질때|떨어졌을때|하락하면|하락시|빠지면)$/],[["down"],/^(?:내리|내릴|내리거나|내려|내려갈|떨어|떨어질|떨어져|떨어지거나|하락|하락할|급락)$/],[["below","if"],/^(?:이하면|이하이면|이하로가면|이하일때|미만이면|미만일때|밑돌면|깨지면|깨면)$/],[["below"],/^(?:이하|이하로|미만|미만으로|아래|아래로|밑|밑으로)$/],[["hit","if"],/^(?:되면|되거든|될때|됐을때|가면|오면|닿으면|도달하면|도달시|찍으면|찍을때|이면|일때|뜨면)$/],[["hit"],/^(?:될|도달|도달할|찍을)$/],[["limit"],/^(?:지정가|지정가로)$/],[["if"],/^(?:만약|만약에|만일|때|때에|때마다|경우|경우에)$/],[["all"],/^(?:전부|전부다|다|전량|모두|모두다|몽땅|싹|싹다|전체|죄다)(?:를|을|요)?$/],[["except"],/^(?:남기고|남겨|남겨두고|남겨놓고|빼고|제외|제외하고|제외한|놔두고)$/],[["foreign"],/^(?:원|원어치|만원|만원어치|천원|유로|엔|위안|파운드)$/],[["later"],/^(?:내일|모레|글피|이따|이따가|나중|나중에|다음|다음주|다음주에|다음달|다음달에|다음에|곧)$/],[["oddtime"],/^(?:매시간|매시|격주|격일|격월|매년|평일|평일에|주말|주말에|마다|말일|월말|월초|시간|하루|일주일)$/],[["memes"],/^(?:밈|밈코인|밈코인을|밈코인도)$/],[["stocks"],/^(?:주식|주식을|주식도)$/],["filler",/^(?:어치(?:만|를|씩)?|씩|치|좀|조금|조금만|약간|살짝|코인|코인을|토큰|종목|지금|바로|당장|그냥|일단|오늘|제발|빨리|얼른|어서|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|해|해줘|해줘요|해주세요|해줄래|해줄래요|해라|하자|할게|할게요|할래|할래요|합니다|하고|하기|하는|싶어|싶다|싶어요|싶은데|싶은데요|싶습니다|줘|줘요|주세요|줄래|줄래요|주라|주실래요|내|제|내가|제가|나|나는|저|저는|나의|저의|네|넵|예|응|어|음|야|봇|봇아|저기|저기요|혹시|한번|한번만|한|번|만큼|정도|정도만|쯤|가진|가지고|가지고있는|있는|보유|보유한|보유중인|갖고|거|것|걸|그거|이거|걸로|으로|로|을|를|은|는|이|가|도|만|의|에|에서|주문|주문해|주문해줘|주문할게|넣어줘|거래|거래해줘|시장가|시장가로|현재가|현재가로|현재|안녕|안녕하세요|고마워|감사|감사합니다|고고|돈|불|설정|설정해|설정해줘|맞춰|맞춰줘|걸어|걸어줘|켜|켜줘|가격에|시세로|그리고|나머지|나머지는|남은|산|샀던|모은|들고|들고있는|이제|그럼|그러면|자|아|오|와|님|봇님|수|있나요|있어요|있어|있을까요|있니|있을까|좋겠다|좋겠어|좋겠어요|좋겠습니다|고맙겠습니다|감사하겠습니다|다시|또|다른|다른거|아무|아무거나|뭐|뭐든|돼|돼요|되나요|될까요|받아|받아요|나와|나와요|[\u110f\u1112\u1172\u116e\u110b\u1100]+)$/]],qa=Jo([["am","§am 오전 오전에"],["pm","§pm 오후 오후에"],["morning","morning mornings 아침 아침에 아침마다"],["noon","noon midday 정오 정오에 점심 점심에"],["afternoon","afternoon afternoons"],["evening","evening evenings 저녁 저녁에 저녁마다"],["night","night nights 밤 밤에 밤마다"],["midnight","midnight 자정 자정에"],["dawn","새벽 새벽에"],["day","낮 낮에"]]),za=[[/^(?:sun|sundays?|일요일.*|일욜)$/,0],[/^(?:mon|mondays?|월요일.*|월욜)$/,1],[/^(?:tues?|tuesdays?|화요일.*|화욜)$/,2],[/^(?:wed|wednesdays?|수요일.*|수욜)$/,3],[/^(?:thu|thurs?|thursdays?|목요일.*|목욜)$/,4],[/^(?:fri|fridays?|금요일.*|금욜)$/,5],[/^(?:sat|saturdays?|토요일.*|토욜)$/,6]],_a="(?:sun|mon|tue|wed|thu|fri|sat)[a-z]*",Ka=[[/([a-z]{2,})\/usdt?\b/g,"$1"],[/(\d) ?\/ ?(day|week|month)\b/g,"$1 §$2 "],[/\$ (?=\d)/g,"$"],[/(\d) (?=(?:달러|달라|딸라|불|usdt|usd|dollars?|bucks?|tether|테더|%|퍼센트|프로|percent|pct|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|위안|파운드|shares?|coins?|tokens?|pieces?|units?)(?![a-z\d]))/g,"$1"],[/(\d) (?=\$(?![\p{L}\d]))/gu,"$1"],[/(\d) (?=(?:개|주|원)(?=\s|어치|씩|만|을|를|으로|$))/g,"$1"],[/(\d) (?=(?:만|천|백)\s?(?:원|달러|불))/g,"$1"],[/(s&p|\bsp|에스앤피) ?500(?=\s|[를을은는이가도]|$)/g,"s&p"],[/(nasdaq|나스닥) ?100(?=\s|[를을은는이가도]|$)/g,"$1"],[/([가-힣])(?=[+-]?\$?\d)/g,"$1 "],[/(\d) ?분의 ?(\d)/g,"$2/$1"],[/\bstop[ -]?loss(?:es)?\b|\btake[ -]?profits?\b/g," §line "],[/\bget rid of\b|\bcash out\b/g," sell "],[/\b(?:to|into|for|in) cash\b/g," to usdt "],[/현금으로/g," usdt로 "],[/\bonce(?= *$)/g," "],[/\bbuy the dip\b/g," buy "],[/\b(?:let me know|tell me|message me|text me)\b/g," alert "],[/\b(?:alert|notify|ping|remind|warn) me\b/g," alert "],[/\bnever ?mind\b/g," nevermind "],[/\bas soon as\b/g," once "],[/\bhow (?:much|many)\b/g," price "],[/\b(?:do|does|did|can|could|should|would|will) not\b/g," don't "],[/\bof all\b/g," of "],[/올인|풀매수|몰빵/g," 사 전부 "],[/(?<![\d:])(\d{1,2}):(\d{2})(?: ?([ap]m)(?![a-z]))?(?:에)?(?![a-z\d])/g," §t$1:$2 §$3 "],[/\bhalf past (\d{1,2})(?: ?([ap]m)\b)?/g," §t$1:30 §$2 "],[/(?<![\d:])(\d{1,2}) ?o'?clock(?: ?([ap]m)\b)?/g," §t$1:00 §$2 "],[/(?<![\d:])(\d{1,2}) ?([ap]m)(?![a-z])/g," §t$1:00 §$2 "],[/(?<![\d:])(\d{1,2}) ?시 ?(\d{1,2}) ?분(?: ?(?:정도|쯤))?(?:에는|에|마다)?/g," §t$1:$2 "],[/(?<![\d:])(\d{1,2}) ?시 ?반(?: ?쯤)?(?:에는|에|마다)?(?=\s|$)/g," §t$1:30 "],[/(?<![\d:])(\d{1,2}) ?시(?: ?(?:정각|쯤))?(?:에는|에|마다)?(?=\s|$)/g," §t$1:00 "],[/(?<!§)\b([ap]m) (?=§t)/g," §$1 "],[/\bonce (?=(?:a|per|every) (?:day|week|month)\b)/g," "],[/\b(?:every|each|a|per) ?day\b|\beveryday\b|\bdaily\b/g," §day "],[/\b(?:every|each) (?=(?:morning|evening|night)s?\b)/g," §day "],[/\b(?:every|each) weekdays?\b|\b(?:every|each) weekends?\b/g," §odd "],[/\b(?:every|each|a|per) week\b|\bweekly\b/g," §week "],[/\b(?:every|each|a|per) month\b|\bmonthly\b/g," §month "],[new RegExp(`\\b(?:every|each) (?=${_a}\\b)`,"g")," §week "],[/\b(?:on )?((?:sun|mon|tues|wednes|thurs|fri|satur)days)\b/g," §week $1 "],[/\b(?:\d+ times|\d+x|every other|every (?:\d+|two|three|few|second))\b/g," §odd "],[/하루(?= ?(?:한|1) ?번| ?\$?\d)/g," §day "],[/(?:(?:\d+|한|두|세|네|몇) ?(?:시간|분|초)|(?:[2-9]|\d{2,}|두|세|네|다섯|몇) ?(?:일|주일?|달|개월|년)) ?(?:마다|간격|에(?= ?(?:한|1) ?번))|(?:이틀|사흘|나흘|열흘|보름)(?:마다|에)?/g," §odd "],[/(?:1 ?주일?|일주일|주)마다|(?:1 ?주일?|일주일|한 ?주)에/g," §week "],[/1 ?일마다/g," §day "],[/(?:매일\s?){2}|매일(?:마다|에)?|날마다|하루마다|하루에/g," §day "],[/매주 ?[월화수목금토일]{2,}(?:에|마다)?(?=\s|$)/g," §odd "],[/매주 ([월화수목금토일])(?=\s|$)/g," §week $1요일 "],[/매주(?:에)?/g," §week "],[/매달(?:마다|에)?|매월(?:마다|에)?|(?:1 ?)?(?:달|개월)마다|(?:한|1) ?(?:달|개월)(?:마다|에)/g," §month "],[/([월화수목금토일]요일)마다/g," §week $1 "],[/(?<!\d)(?:한|1) ?번(?:씩|만)?(?=\s|$)/g," "],[/(?:두|세|네|\d+) ?번(?:씩|만)?(?=\s|$)|(?:주|월|일|하루에?) ?\d+ ?회/g," §odd "]];function Ga(e){const t=e.normalize("NFKC").toLowerCase().replace(/[’‘`´]/g,"'").replace(/[−–—]/g,"-").replace(/\u2044/g,"/").replace(/^\s*\/(\w+)(?:@\w+)?/,"$1").replace(/(?<![\d.,])([1-9]\d{0,2}(?:,\d{3})+)(?![\d,])/g,a=>a.replace(/,/g,"")),n=/\d,\d/.test(t),o=t.replace(/\b([ap])\s?\.\s?m\b\.?/g,"$1m").replace(/(?<![\p{L}\d])\.(?=\d)/gu,"0.").replace(/@[a-z]\w*/g," ").replace(/@/g," at ").replace(/[^\p{L}\p{N}\s$%&'+\-.:/€£¥₩]/gu," ").replace(/(?<=\p{L})-(?=\$?\d)/gu," -").replace(/(?<!\d)[.:]|[.:](?!\d)|\/(?![\p{L}\d])|(?<![\p{L}\d])\/|[+-](?!\$?\d)|(?<=\d)-/gu," "),s=a=>a.replace(/\s+/g," ");return{text:s(Ka.reduce((a,[r,i])=>s(a.replace(r,i)),s(` ${o} `))).trim(),broken:n}}const Va=[["cash","달러|달라|딸라|불|usdt|usd|dollars?|bucks?|tether|테더|\\$"],["percent","%|퍼센트|퍼|프로|percent|pct"],["foreign","(?:만|천|백)*원|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|엔|위안|파운드|€|£|¥|₩"],["count","개|주|k|m|shares?|coins?|tokens?|pieces?|units?|만(?:달러|불)?|천(?:달러|불)?|백(?:달러|불)?"]],Qa=new RegExp(`^([+-]?)([$€£¥₩]?)([+-]?)(\\d+(?:\\.\\d+)?)(?:${Va.map(([,e])=>`(${e})`).join("|")})?(?:어치|치|짜리|정도|쯤|가량|만큼|씩|만)*(로|으로|까지|에|이|가|을|를|은|는|의)?만?(?:이?요|예요|이에요)?$`,"u");function Xa(e){const t=Qa.exec(e);if(!t)return;const[,n,o,s,a,r,i,l,u,d]=t,v=n||s;if(l||/[€£¥₩]/.test(o))return[{is:"foreign",text:e}];if(u)return[{is:"count",text:e}];const I=d==="에"?[{is:"at",text:d}]:d&&/^(?:로|으로|까지|이|가)$/.test(d)?[{is:"to",text:d}]:[];return[{is:i?"percent":r||o?"cash":"number",n:a,sign:v},...I]}const qn=/[가-힣]/;function Za(e){function t(a){const r=a.replace(/^[$#](?=\D)/,""),i=r.replace(Ha,"");for(const l of[a,r,i,i.replace(/(?:코인|토큰|주식)$/u,"")]){const u=l?Vs(e,l):void 0;if(u)return{is:"coin",token:u}}}function n(a){if(a==="§day"||a==="§week"||a==="§month")return[{is:"every",every:a.slice(1)}];if(a==="§")return[];if(a==="§odd")return[{is:"oddtime",text:""}];if(a==="§line")return[{is:"line",text:""}];const r=/^§t(\d+):(\d+)$/.exec(a);if(r)return[{is:"clock",hour:Number(r[1]),minute:Number(r[2])}];const i=t(a);if(i)return[i];const l=Xa(a);if(l)return l;const u=/^(\d)\/(\d)(?:만|씩|을|를)?$/.exec(a);if(u&&Number(u[1])>0&&Number(u[1])<Number(u[2]))return[{is:"part",n:Number(u[1])/Number(u[2])}];if(/^(?:half|절반|반절|반)(?:만|을|은|정도|만요|이요|요)?$/.test(a))return[{is:"part",n:.5}];if(a==="quarter")return[{is:"part",n:.25}];if(a==="third")return[{is:"part",n:1/3}];const d=/^(\d{1,2})(?:st|nd|rd|th|일|일에|일날)$/.exec(a);if(d)return[{is:"monthday",n:Number(d[1])}];const v=za.find(([N])=>N.test(a));if(v)return[{is:"weekday",n:v[1]}];const I=qa.get(a);if(I)return[{is:"half",half:I}];if(/^[a-z]+n't$/.test(a))return[{is:"not",text:a}];const E=Ra.get(a);if(E)return E==="filler"?[]:[{is:E,text:a}];const O=Ya.find(([,N])=>N.test(a));if(O)return O[0]==="filler"?[]:O[0].map(N=>({is:N,text:a}))}function o(a,r){return r.has(a)||r.set(a,s(a,r)),r.get(a)}function s(a,r){const i=/^(\$?\d+(?:\.\d+)?)([a-z$][a-z\d$&]*)$/.exec(a)??/^([a-z]+)(\d+(?:\.\d+)?)$/.exec(a);if(i&&!qn.test(a)){const l=[n(i[1]),n(i[2])];return l.every(u=>u?.some(d=>d.is==="coin"||d.is==="number"||d.is==="cash"))?l.flatMap(u=>u):void 0}if(!(!qn.test(a)||a.length>24))for(let l=a.length-1;l>0;l--){const[u,d]=[a.slice(0,l),a.slice(l)];if(u.length===1&&!"다좀반금".includes(u))continue;const v=n(u);if(!v)continue;const E=(d.length>1||d==="사"&&v.some(O=>O.is==="coin"||O.is==="cash")?n(d):void 0)??o(d,r);if(E)return[...v,...E]}}return a=>{const{text:r,broken:i}=Ga(a),l=r.split(" ").filter(Boolean),u=[],d=new Map;for(let v=0;v<l.length;){const I=[3,2].map(O=>({n:O,name:l.slice(v,v+O)})).filter(({n:O,name:N})=>N.length===O&&!N.some(H=>/^[§\d]/.test(H))).map(({n:O,name:N})=>({n:O,coin:t(N.join(" "))??t(N.join(""))})).find(({coin:O})=>O);if(I){u.push(I.coin),v+=I.n;continue}const E=l[v++];u.push(...n(E)??o(E,d)??[{is:"odd",text:E}])}return{parts:nr(u),broken:i}}}function Ja(e,t){if(e===24&&!t)return 0;if(!(e>23))switch(t){case void 0:return e;case"am":case"dawn":return e>12?void 0:e%12;case"morning":return e>12?void 0:e;case"pm":case"afternoon":return e<12?e+12:e;case"noon":case"day":return e<10?e+12:e;case"evening":return e===12?void 0:e<12?e+12:e;case"night":return e===12?0:e>=6&&e<12?e+12:e;case"midnight":return e===12||e===0?0:void 0}}const er={morning:9,noon:12,evening:19,night:21,midnight:0},tr=e=>e?.is==="at"?e.text:void 0;function nr(e){const t=e.some(d=>d.is==="every"),n=e.map((d,v)=>t&&d.is==="number"&&(e[v-1]?.is==="at"||tr(e[v+1])==="에")?{is:"clock",hour:Number(d.n),minute:0}:d),o=n.filter(d=>d.is==="clock"),s=[...new Set(n.flatMap(d=>d.is==="half"?[d.half]:[]))],a=n.filter(d=>d.is!=="clock"&&d.is!=="half");if(!o.length&&!s.length)return a;const[r]=o,i=s[0]&&er[s[0]],l=r?Ja(r.hour,s[0]):i,u=r?.minute??0;return o.length>1||s.length>1||l===void 0||u>59?[...a,{is:"oddtime",text:""}]:[...a,{is:"time",hour:l,minute:u}]}const or=[[/^(잔고|잔액|내\s*잔고|내\s*계좌|지갑|손익|수익률?|(\S+\s+)?얼마나?\s*(있|남|벌|잃|가지고|갖고)\S*|(내\s*)?(손익|수익)(은|이)?\s*얼마\S*|(my\s+)?(balance|portfolio|holdings|wallet|profit|pnl)|what\s+do\s+i\s+have|(how\s+(much|many)|what)\b.*\bi\s+(have|own|hold))$/,"balance"],[/^(남(이|들이)\s*보는\s*(것|거|걸|나|내\s*모습)|남에게\s*보이는\s*(것|거)|남(의|들)\s*눈(으로\s*보기)?|남|누가\s*(봐|볼|보)\S*(\s*수\s*있\S*)?|who can see\b.*|(the\s+)?stranger|strangers?('s)?\s*view|others(\s+see)?|what\s*(do\s*)?(others|strangers)\s*see(\s+of\s+me)?|eye)$/,"eye"],[/^(입금|충전|입금\s*주소|돈\s*넣기|deposit(\s+address)?|add\s*(money|funds)|top\s*up)$/,"deposit"],[/^(출금|인출|송금|보내기|돈\s*빼기|withdraw(al)?|send|send\s*out|send\s*money)$/,"withdraw"],[/^(규칙|한도|내\s*한도|설정|rules|(my\s+)?limits|settings)$/,"rules"],[/^(알림|알람|가격\s*알림|(my\s+)?alerts?|price\s*alerts?)$/,"alerts"],[/^(예약|(예약|정기|자동)\s*(매수|구매)|(my\s+)?plans?|schedules?|scheduled\s*buys?)$/,"plans"],[/^(목록|코인|종목|토큰|주식|(뭐|뭘|무엇을)\s*(살\s*수\s*있(어|나|어요|나요)|사지|살까|사야\s*\S+)|((코인|종목)\s*)?추천\S*|가격|시세|tokens|coins|stocks|list|prices?|what\s+(can|should)\s+i\s+(buy|trade)|recommend.*)$/,"tokens"],[/^(도움말|도움|도와\s*줘|사용법|어떻게\s*(써|쓰|사용|하)\S*|뭐\s*할\s*수\s*있\S*|help(\s+me)?|commands|how\s+do(es)?\s+(this|it|you)\s+work|what\s+can\s+(you|i)\s+do)$/,"help"],[/^(메뉴|시작|처음|안녕|안녕하세요|menu|start|hi|hello|hey|gm)$/,"menu"],[/^(연습\s*(그만|끝|끝내기|종료|나가기)(\s*할래|\s*해줘)?|(leave|stop|end|quit|exit)\s+(the\s+)?(practice|demo))$/,"leave"],[/^(연습(\s*모드)?(\s*(할래|할게|시작|해볼래|하고\s*싶어)\S*)?|(start\s+)?(the\s+)?(practice|demo)(\s+mode)?|try)$/,"practice"],[/^(언어(\s*(변경|바꾸기|바꿔\s*줘))?|(한국어|영어|한글)(로)?(\s*(해\s*줘|바꿔\s*줘|변경|말해\s*줘|할래))?|(change\s+)?(the\s+)?language|(switch\s+to\s+|in\s+)?(english|korean))$/,"language"],[/^(탈퇴|내?\s*(정보|기록|데이터)\s*(모두|전부|다)?\s*(지우기|지워\s*줘?|삭제)|forget(\s*me)?|delete\s*(my\s*)?(data|account|everything))$/,"forget"],[/^(고마워요?|감사합니다|감사해요|감사|수고(했어요?|하셨습니다)?|thanks?(\s+you)?(\s+(so|very)\s+much)?|thx|ty)$/,"thanks"]],sr=/^(?:please\s+)?(?:show|open|see|check)\s+(?:me\s+)?(?:my\s+|the\s+)?|\s*(?:좀\s*)?(?:보여\s*줘|보여\s*주세요|알려\s*줘|알려\s*주세요|열어\s*줘|확인|볼래|please)$/g,ar=/자동\s*(매매|거래)|알아서\s*(사|팔|매매|거래|투자)|\b(auto|copy)[- ]?trad(e|es|ing)\b|\b(trade|invest) for me\b/,rr=/^(아니|아니요?|아뇨|안\s*해|안\s*할래|싫어|no|nope|nah)$/,ir=16,Ae=(e,t)=>({kind:"unknown",reason:e,...t&&{word:t}});function cr(e){const t=e.trim().toLowerCase().replace(/^\/(\w+)(@\w+)?/,"$1").replace(/[!?.~\s]+$/,"").replace(/\s+/g," ");if(e.trim()==="?")return{kind:"help"};if(rr.test(t))return{kind:"cancel"};if(ar.test(t))return Ae("alone");for(const n of[t,t.replace(sr,"").trim()])for(const[o,s]of or)if(o.test(n))return{kind:s}}const _t=new WeakMap;function zn(e,t,n){const o=cr(t);if(o)return o;if(t.length>300)return Ae("unclear");_t.has(e)||_t.set(e,Za(e));const{parts:s,broken:a}=_t.get(e)(t),r=(...y)=>s.some(M=>y.includes(M.is)),i=y=>s.filter(M=>M.is===y),l=i("coin").map(y=>y.token),u=[...new Set(l)].filter(y=>y.symbol!==ae),d=i("odd").map(y=>y.text),v=y=>[...new Set(i(y).map(M=>Number(M.n)))],I=r("buy","sell","swap"),E=r("every"),[O]=[["if"],["up","down","above","below","hit"],["at"]].map(y=>s.findIndex((M,F)=>y.includes(M.is)&&(M.is!=="at"||N(F)))).filter(y=>y>=0);function N(y){const M=s[H(y)?y-1:y+1];return M?.is==="cash"||M?.is==="number"}function H(y){const M=s[y];return"text"in M&&/[가-힣]/.test(M.text)}const j=O!==void 0||r("limit");if(a&&(I||E||r("alert")||n))return Ae("no-amount");if(r("off")||r("not")&&(I||u.length>0))return r("alert")?{kind:"alerts"}:E||r("plan")?{kind:"plans"}:u.length>1?Ae("one-at-a-time"):{kind:"cancel",...u[0]&&{token:u[0]}};if(r("line"))return{kind:"rules"};if(u.length>1&&(I||E||r("alert"))||r("buy")&&r("sell")||I&&r("deposit","withdraw"))return Ae("one-at-a-time");if(r("foreign")&&(I||E||r("alert")||u.length>0||n))return Ae("only-usdt");const ne=s.some(y=>"sign"in y&&y.sign==="-"),Y=y=>{const M=u[0]??(d.length?void 0:y);return M?M.swapProviders.length?{token:M}:{no:Ae("not-tradable",M.symbol)}:d.length?{no:Ae("no-token",d.reduce((F,W)=>W.length>F.length?W:F))}:r("swap")||!l.length?{}:{no:Ae("cash-token")}},J=()=>{const[y,M]=[v("cash"),v("number")],F=y.length===1?y[0]:y.length===0&&M.length===1&&(M[0]>=1||n&&!I)?M[0]:void 0,W=i(y.length?"cash":"number")[0]?.n;return!F||W.length>ir||ne||r("percent","part","all","except","count")?{sure:!1}:{spend:W,sure:y.length+M.length===1}},k=()=>{const y=[...new Set([...v("percent").map(M=>M/100),...i("part").map(M=>M.n),...n?.purpose==="sell"&&!I?v("number").map(M=>M/100):[]])];if(!(ne||r("cash","count")||r("number")&&(I||n?.purpose!=="sell")))return r("except")?y.length===1&&y[0]>0&&y[0]<1?1-y[0]:void 0:r("all")?y.every(M=>M===1)?1:void 0:y.length===1&&y[0]>0&&y[0]<=1?y[0]:void 0},b=(y,M)=>d.length||!M?{kind:"unsure",guess:y,odd:d}:y;function x(y){const{spend:M=I?void 0:y?.spend,sure:F}=J(),{token:W,no:Z}=Y(y?.token);return Z&&!(M&&Z.kind==="unknown"&&Z.reason==="cash-token")?Z:W?M?b({kind:"buy",token:W,spend:M},F||y?.spend===M):{kind:"pick",purpose:"buy",token:W}:{kind:"pick",purpose:"buy",...M&&{spend:M},...r("memes")?{shelf:"meme"}:r("stocks")?{shelf:"stock"}:{}}}function S(y){const M=k()??(I?void 0:y?.fraction);if(r("except")&&!r("percent","part","cash","number","count"))return Ae("one-at-a-time");const{token:F,no:W}=Y(y?.token);return W||(!F||!M?{kind:"pick",purpose:"sell",...F&&{token:F},...M&&{fraction:M}}:b({kind:"sell",token:F,fraction:M},!0))}function $(){if(!r("swap"))return r("sell")?"sell":"buy";const y=s.filter(M=>M.is==="coin"||M.is==="cash").at(-1);return y&&l.length+i("cash").length>1&&(y.is==="cash"||y.is==="coin"&&y.token.symbol===ae)?"sell":"buy"}function f(y){const[M,F,W,Z]=[new Set(i("every").map(fe=>fe.every)),new Set(i("weekday").map(fe=>fe.n)),new Set(i("monthday").map(fe=>fe.n)),i("time")],[B]=M;if(!(M.size<=1&&F.size<=(B==="week"?1:0)&&W.size<=(B==="month"?1:0)&&[...W].every(fe=>fe>=1&&fe<=28)&&(B||!Z.length))||j||r("sell","later","oddtime"))return Ae("time");const G=B?{every:B,hour:Z[0]?.hour??9,minute:Z[0]?.minute??0,...B==="week"&&{weekday:[...F][0]??1},...B==="month"&&{monthday:[...W][0]??1}}:y?.time,{token:re,no:pe}=Y(y?.token);if(pe)return pe;const ge=J(),we=ge.spend??y?.spend;return!re||!we||!G?{kind:"pick",purpose:"plan",...re&&{token:re},...we&&{spend:we},...G&&{time:G}}:b({kind:"plan",token:re,spend:we,time:G},ge.sure||ge.spend===void 0)}function g(y){const{token:M,no:F}=Y(y?.token);if(F)return{missing:F};const W={missing:{kind:"pick",purpose:"alert",...M&&{token:M}}};if(!M)return W;const Z=s.flatMap((fe,Ue)=>fe.is==="cash"||fe.is==="number"||fe.is==="percent"?[{...fe,i:Ue}]:[]),B=O===void 0||!I?Z:H(O)?Z.filter(fe=>fe.i<O).slice(-1):Z.filter(fe=>fe.i>O).slice(0,1),K=r("down","below")||B[0]?.sign==="-",G=r("up","above")||B[0]?.sign==="+",re=Number(B[0]?.n);if(B.length!==1||!(re>0)||G&&K)return W;const pe=K?"below":G?"above":void 0,ge=d.length?{odd:d}:{};if(B[0].is==="percent")return pe&&!(K&&re>=100)?{token:M,pct:re,when:pe,...ge}:W;const we=(r("by")||B[0].sign!==""||r("up","down"))&&!r("above","below","hit","to","at");return{token:M,price:re,...pe&&{when:pe},...we&&{move:we},...ge}}const A=y=>{const{missing:M,...F}=g(y);return M??{kind:"alert",...F}};if(E&&r("alert")&&!I)return Ae("time");const L=r("cash","number","percent");if(E)return f(n?.purpose==="plan"&&!I?n:void 0);if(r("alert")&&!(I&&j))return I&&L?Ae("one-at-a-time"):!u.length&&!d.length&&!L?{kind:"pick",purpose:"alert"}:r("price")&&!j&&!L?x():A();if((I||u.length>0&&L)&&r("later","time","oddtime","weekday","monthday")||I&&r("at")&&s[0].is==="at"&&Number(s[1].n)<=24)return Ae("time");if(I&&j){const y=A();return y.kind==="alert"?{...y,kind:"when",side:$()}:y.kind==="unknown"&&y.reason!=="no-token"?y:Ae("alone")}if(r("plan"))return f();if(I)return $()==="sell"?S():x();if(r("deposit"))return{kind:"deposit"};if(r("withdraw"))return{kind:"withdraw"};const D=u.length>0||r("cash","number","percent","part","all","memes","stocks","count")||n?.purpose==="plan"&&r("time","weekday","monthday");if(n&&D&&u.length<=1)return{buy:x,sell:S,plan:f,alert:A}[n.purpose](n);if(u.length===1){if(j&&L)return A();if(r("cash","number")){const y=x();return y.kind==="buy"?{kind:"unsure",guess:y,odd:d}:y}if(!d.length||r("price"))return x()}return!d.length&&!u.length&&r("memes","stocks","cash")?x():Ae("unclear")}function dr(e){return/^ko\b/i.test(e??"")?"ko":"en"}const _n=e=>e==="ko"?"Asia/Seoul":"UTC",lr=36e5,Kn=e=>e.nextAt+(e.late??0),ur=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];function hr(e){try{return new Intl.DateTimeFormat("en-US",{timeZone:e}),!0}catch{return!1}}function jt(e,t){const n=new Intl.DateTimeFormat("en-US",{timeZone:e,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",weekday:"short"}).formatToParts(t),o=s=>n.find(a=>a.type===s).value;return{year:+o("year"),month:+o("month"),day:+o("day"),hour:+o("hour"),minute:+o("minute"),weekday:ur.indexOf(o("weekday"))}}function pr(e,t){const n=jt(e,t);return`${n.year}-${String(n.month).padStart(2,"0")}-${String(n.day).padStart(2,"0")}`}function es(e,t,n,o,s,a){const r=Date.UTC(t,n-1,o,s,a),i=u=>{const d=jt(e,u);return r-Date.UTC(d.year,d.month-1,d.day,d.hour,d.minute)};let l=r;for(let u=0;u<2;u++)l+=i(l);return l+Math.max(0,i(l))}function mr(e,t){const{year:n,month:o,day:s}=jt(e,t);return es(e,n,o,s,0,0)}function ts(e,t,n){const o=jt(t,n);for(let s=0;s<=62;s++){const a=new Date(Date.UTC(o.year,o.month-1,o.day+s));if(e.every==="week"&&a.getUTCDay()!==(e.weekday??1)||e.every==="month"&&a.getUTCDate()!==(e.monthday??1))continue;const r=es(t,a.getUTCFullYear(),a.getUTCMonth()+1,a.getUTCDate(),e.hour,e.minute);if(r>n)return r}throw new Error("no due date found")}function fr(e,t){return e.flatMap(n=>{if(n.hit!==void 0)return[{alert:n,price:n.hit}];const o=t(n.symbol);return o===void 0?[]:(n.when==="above"?o>=n.price:o<=n.price)?[{alert:n,price:o}]:[]})}const br={maxPerTrade:100,maxPerDay:300,stopLossPct:10,takeProfitPct:50},un={maxPerTrade:[30,50,100,300],maxPerDay:[100,300,500,1e3],stopLossPct:[5,10,20,30],takeProfitPct:[20,50,100,200]},yr=(e,t)=>Object.hasOwn(un,e)&&(t===null||typeof t=="number"&&t>0&&(e==="stopLossPct"?t<100:t<=1e6));function Gn(e,t,n){const o=(s,a)=>a!==null&&s-a>.001;if(o(t,e.maxPerTrade))return{rule:"maxPerTrade",limit:e.maxPerTrade};if(o(n+t,e.maxPerDay))return{rule:"maxPerDay",limit:e.maxPerDay}}function wr(e,t,n){const o=[];for(const s of t){const a=n(s.symbol);if(a===void 0||s.amount<=0||s.cost<=0)continue;const r=s.amount*a,i=(r/s.cost-1)*100,l={symbol:s.symbol,cost:s.cost,value:r,changePct:i};e.stopLossPct!==null&&!s.alerted&&i<=-e.stopLossPct?o.push({line:"stop",...l}):e.takeProfitPct!==null&&!s.cheered&&i>=e.takeProfitPct&&o.push({line:"profit",...l})}return o}function gr(e,t,n){return t.flatMap(o=>{const s=n(o.symbol);if(s===void 0||o.cost<=0)return[];const a=(o.amount*s/o.cost-1)*100;return o.alerted&&a>-(e.stopLossPct??0)/2?[{symbol:o.symbol,line:"stop"}]:o.cheered&&a<(e.takeProfitPct??0)/2?[{symbol:o.symbol,line:"profit"}]:[]})}function pt(e,t){const n=e.filter(a=>a.symbol!==t.symbol),o=e.find(a=>a.symbol===t.symbol)??{symbol:t.symbol,amount:0,cost:0};if(t.side==="buy")return[...n,{symbol:t.symbol,amount:o.amount+t.amount,cost:o.cost+t.cash,alerted:!1,cheered:!1}];const s=Math.max(0,o.amount-t.amount);return s<=o.amount*1e-9?n:[...n,{...o,amount:s,cost:o.cost*(s/o.amount)}]}function ns(e){let t=[];for(const n of e)if(n.kind==="trade"&&n.paid&&n.got){const o=it(n)==="buy",[s,a]=o?[n.got,n.paid]:[n.paid,n.got];t=pt(t,{side:o?"buy":"sell",symbol:s.symbol,amount:s.amount,cash:a.amount})}else n.kind==="in"&&n.got&&n.got.symbol!==ae?t=pt(t,{side:"buy",symbol:n.got.symbol,amount:n.got.amount,cash:NaN}):n.kind==="out"&&n.paid&&n.paid.symbol!==ae&&(t=pt(t,{side:"sell",symbol:n.paid.symbol,amount:n.paid.amount,cash:0}));return t.filter(n=>n.cost>0)}function $r(e,t){const n=ns(e).find(o=>o.symbol===t.symbol);return n&&t.amount<=n.amount*(1+1e-6)?n.cost*Math.min(1,t.amount/n.amount):void 0}const Vn=(e,t)=>Math.abs(e-t)<=Math.max(Math.abs(e),Math.abs(t))*1e-6;function kr(e,t,n,o){const s=new Map(ns(n).map(a=>[a.symbol,a]));return Object.entries(t).flatMap(([a,r])=>{if(a===ae||!(r>0))return[];const i=e.find(E=>E.symbol===a),l=s.get(a),u=i?.amount??0,d=r>u&&!Vn(r,u),v=o(a),I=d?v===void 0||i?.cost===0?0:(i?.cost??0)+(r-u)*v:(i?.cost??0)*Math.min(1,r/u);return[{symbol:a,amount:r,cost:l&&Vn(l.amount,r)?l.cost:I,alerted:!d&&i?.alerted===!0,cheered:!d&&i?.cheered===!0}]})}const hn=6e4,vr=864e5,xr={handed:10*6e4,going:10*6e4,unknown:30*6e4,done:30*6e4},Ar={handed:[],going:["handed","lost"],unknown:["handed","going"],done:["handed","going","unknown","lost","failed"],failed:["handed","going","unknown"]},Sr={handed:"handed",going:"sent",unknown:"unknown",lost:"failed",failed:"failed",done:"filled",seen:"filled"},Kt=({paid:e,leaves:t})=>e&&{symbol:e.symbol,amount:t??e.amount},Tr=(e,t)=>e?.symbol===t?.symbol&&Math.abs((e?.amount??0)-(t?.amount??0))<=(e?.amount??0)*1e-4,At=(e,t)=>({kind:e.paid?e.got?"trade":"out":"in",at:t?.at??e.at,paid:e.paid,got:t?.got&&!(e.got&&_e(t.got.symbol))?t.got:e.got,hash:e.hash,...e.unasked&&e.paid?{withFee:!0}:{},...e.open!==void 0?{open:e.open}:!e.paid&&!e.unasked?{open:!0}:{}}),et=e=>vt([...e.trail??[],...(e.going??[]).filter(t=>t.state==="done").map(t=>At(t))]);function Pr({chain:e,clock:t,countBuy:n,store:o}){const s=(k,b)=>!!k&&!!b&&_e(k.symbol)&&!e.tokens.some(x=>x.symbol===b.symbol),a=(k,b)=>Tr(k,b)||s(k,b),r=(k,b)=>k.hash&&b.hash?k.hash===b.hash:k.at>=b.at-hn&&k.at<=b.at+vr&&a(k.paid,Kt(b))&&a(k.got,b.got),i=k=>k==="done"||k==="seen",l=k=>k===void 0||k==="lost"||k==="failed"?0:1;function u(k,b,x,S){b.paid&&b.got&&(b.paid.symbol===ae&&n(k,(l(x)-l(S))*b.paid.amount,b.at),i(x)!==i(S)&&o.count("trades",i(x)?1:-1)),b.state=x,b.since=t(),k.going?.includes(b)||(k.going=[...k.going??[],b].slice(-20)),b.order&&o.updateOrder(b.order,$=>{$.status=Sr[x],b.hash&&($.txHash=b.hash)})}function d(k,b,x){b.hash=x.hash,u(k,b,"seen",k.going?.includes(b)?b.state:void 0);const S=At(b,x);return k.trail=vt([...(k.trail??[]).filter($=>$.hash!==x.hash),S]),S}function v(k,b){const x=k.trail?.find(S=>S.hash===b.hash);return x&&{...x,paid:Kt(b)}}function I(k,b,x,S,$){b.unasked?(u(k,b,"failed","seen"),k.going=k.going?.filter(f=>f!==b)):(u(k,b,x,"seen"),b.hash=void 0,b.missed=S.missed),d(k,S,$)}function E(k,{state:b,...x}){const S=k.going?.find(y=>y.id===x.id);if(S?.state==="seen"&&b==="failed")return O(k,S);if(S&&!Ar[b].includes(S.state))return;const $=Object.fromEntries(Object.entries(x).filter(([,y])=>y!==void 0)),f=S?.state,g=Object.assign(S??{since:0,state:b},$,S&&{at:S.at}),A=g.hash?k.trail?.find(y=>y.hash===g.hash):void 0,L=y=>y.unasked&&!S&&b!=="handed"&&b!=="failed"&&r(At(y),g),D=k.going?.find(y=>y!==g&&(A?y.hash===g.hash:L(y)));if(!(A&&!D))return o.update(k.id,y=>{D?I(y,D,"unknown",g,v(y,D)??At(D)):u(y,g,b,f)}),D?void 0:f??"new"}function O(k,b){const x=v(k,b),S=x&&H(k,x);if(!(!S||S.state==="failed"))return o.update(k.id,$=>I($,b,"failed",S,x)),"seen"}function N(k,b){const x=k.going?.find(S=>S.id===b&&S.state==="handed");if(x)return o.update(k.id,S=>{u(S,x,"failed","handed"),S.going=S.going?.filter($=>$!==x)}),x}function H(k,b){const x=S=>S.hash?2:S.state==="failed"?0:1;return(k.going??[]).filter(S=>S.state!=="seen"&&r(b,S)).sort((S,$)=>x(S)-x($)).at(-1)}const j=(k,b)=>Yo(k.trail??[],b).some(x=>!x.paid&&(k.going??[]).some(S=>S.paid&&r({...x,paid:Kt(S)},S)));function ne(k,b,x){const S=x?.state;let $=b;return o.update(k.id,f=>{f.going=f.going?.filter(g=>!(g.unasked&&g.hash===b.hash)),$=d(f,x??{id:b.hash??String(b.at),at:b.at,paid:b.paid,got:b.got,unasked:!0,state:"seen",since:0},b)}),{from:S,step:$}}function Y(k){const b=(k.going??[]).flatMap(S=>{const $=xr[S.state];return $!==void 0&&t()-S.since>$?[{g:S,from:S.state,minutes:$/6e4}]:[]});if(!b.length)return[];const x=b.filter(({g:S,from:$})=>$!=="done"&&!S.missed);return o.update(k.id,S=>{for(const{g:$,from:f}of b)u(S,$,"lost",f);for(const{g:$}of x)$.missed=!0}),x}return{hear:E,drop:N,announced:H,halfShown:j,see:ne,giveUp:Y,movingIn:k=>(k.going??[]).some(b=>!b.paid&&(["handed","going","unknown"].includes(b.state)||t()-b.since<hn))}}const Mr=15e3,Br=2*6e4;function Nr(e,{done:t,receiptButtons:n},o){const{clock:s,coin:a,hasAccount:r,pricesOf:i,screen:l,some:u,store:d,words:v}=e,I=k=>[{text:v(k).b.menu,data:`${Le}menu`}];function E(k,b,x,S,$){const f=v(k),[g,A]=[b.paid,b.got];if(b.kind==="in"){const y=k.positions.some(M=>M.symbol===A.symbol&&M.cost>0);return A.symbol!==ae?{text:f.arrivedCoin(u(k,A),_e(A.symbol)?"nothing":y?"price":"name"),buttons:[I(k)],quiet:!0}:{text:f.arrived(A.amount,k.cash,S,x),buttons:[[{text:f.b.waitCrowd,data:`${Le}wait`,style:"primary"}],[{text:f.b.buy,data:`${Le}buy`}]]}}const L=l("");if(b.kind==="out")return x?{text:f.sentOut(u(k,g),b.open===!0),buttons:[I(k)],quiet:!0}:{text:f.leftUnasked(u(k,g)),buttons:[...L?[[{text:f.b.wallet,webApp:L,style:"primary"}]]:[],[{text:f.b.wasMe,data:`${Le}wasme`}]],quiet:!1};const D=it(b);return D==="sell"&&A.symbol!==ae?{text:f.swapped({paid:u(k,g),got:u(k,A)}),buttons:n(k,b.hash,!0),quiet:!1}:t(k,D,(D==="buy"?A:g).symbol,g.amount,A.amount,{first:S,hash:b.hash,cost:$r($,g),elsewhere:!x})}function O(k,b){const x=v(k).step;return b.paid?b.got?b.paid.symbol===ae?x.buying(a(k,b.got.symbol)):x.selling(a(k,b.paid.symbol)):x.sending(u(k,b.paid)):x.adding(u(k,b.got))}const N=(k,b)=>k?.order&&b==="handed"?{replaces:k.order}:{};function H(k,b){const x=o.announced(k,b),S=s()-b.at;return x?{g:x,wait:(x.state==="handed"||x.state==="going")&&!x.order&&b.kind!=="in"&&S<Mr}:{wait:S<Br&&!(b.kind==="in"&&!d.awaits(k.id))}}function j(k,b){const x=Yo(k.trail??[],b),S=x.filter($=>$.at<k.account.createdAt-hn&&!o.announced(k,$));return S.length&&d.update(k.id,$=>$.trail=vt([...$.trail??[],...S])),x.filter($=>!S.includes($)).flatMap($=>{const{g:f,wait:g}=H(k,$);if(g)return[];const A=et(k),L=$.kind==="in"?!A.some(M=>M.kind==="in"):!dt(A),{from:D,step:y}=o.see(k,$,f);return f&&$.kind==="in"&&d.update(k.id,M=>M.waitingTold=void 0),D==="done"&&$.kind!=="in"?[]:[{...E(k,y,f!==void 0,L,b.slice(0,b.indexOf($))),...N(f,D),happened:$.at}]})}async function ne(k,b,x){const S=d.has(k)?d.user(k):void 0;if(!S||!r(S))return[];const $=S.account.payAddress,f=(F,W)=>F.positions.find(Z=>Z.symbol===W)?.amount??0,g=await i(Object.keys(b).filter(F=>F!==ae&&b[F]>f(S,F)));if(!d.has(k))return[];const A=d.user(k);if(!r(A)||A.account.payAddress!==$)return[];const L=b[ae]??0,D=kr(A.positions,b,x,F=>g[F]);(A.syncedAt===void 0||A.cash!==L||JSON.stringify(A.positions)!==JSON.stringify(D))&&d.update(k,F=>Object.assign(F,{cash:L,positions:D})),A.syncedAt=s();const y=v(A),M=j(A,x);for(const{g:F,from:W,minutes:Z}of o.giveUp(A))M.push({text:y.lost(O(A,F),Z),buttons:[[{text:y.b.balance,data:`${Le}bal`},...I(A)]],...N(F,W)});return M}function Y(k,b){if(!d.has(k))return[];const x=d.user(k);if(!r(x)||o.movingIn(x))return[];const[S,$]=[b.toFixed(4),x.account.depositAddress];if(x.waitingTold===S)return[];const f=()=>void d.update(k,L=>{L.account?.depositAddress===$&&(L.waitingTold=S)});if(b<.01)return f(),[];const g=v(x),A=l("?screen=deposit");return[{userId:k,about:"deposit",told:f,reply:{text:g.waiting(b),buttons:A?[[{text:g.b.moveIn,webApp:A,style:"success"}]]:void 0}}]}return{onBalances:ne,onDepositWaiting:Y,lacks:(k,b)=>o.halfShown(d.user(k),b)}}const Gt=100,os=.026,Cr=7*864e5;function Er(e){return ss({cash:0,positions:[],trail:[]},e-Cr)}function ss(e,t){return{...e,cash:e.cash+Gt,given:(e.given??0)+Gt,trail:Tn(e.trail,{kind:"in",at:t,got:{symbol:ae,amount:Gt}})}}const as=(e,t)=>t===ae?e.cash:e.positions.find(n=>n.symbol===t)?.amount??0,rs=e=>os/e;function is(e,t,n){if(!(t>0)||!(n>=0)||t>e*(1+1e-9))throw new Error("not-enough");const o=Math.min(t,e-n);if(!(o>0))throw new Error("not-enough");return o}function Qn(e,t,n,o,s,a){const r=t==="buy"?ae:n,i=rs(t==="buy"?1:s),l=is(as(e,r),o,i),u=t==="buy"?l/s:l*s,d=l+i,v=t==="sell"?e.positions.find(I=>I.symbol===n):void 0;return{paid:l,received:u,book:{...e,cash:t==="buy"?Math.max(0,e.cash-d):e.cash+u,positions:pt(e.positions,t==="buy"?{side:t,symbol:n,amount:u,cash:d}:{side:t,symbol:n,amount:d,cash:u}),trail:Tn(e.trail,{kind:"trade",at:a,paid:{symbol:r,amount:l},got:{symbol:t==="buy"?n:ae,amount:u},...v&&{cost:v.cost*Math.min(1,d/v.amount)}})}}}function Ir(e,t,n,o,s,a=1){const r=rs(a),i=is(as(e,t),n,r),l=i+r;return{...e,cash:t===ae?Math.max(0,e.cash-l):e.cash,positions:t===ae?e.positions:pt(e.positions,{side:"sell",symbol:t,amount:l,cash:0}),trail:Tn(e.trail,{kind:"out",at:s,paid:{symbol:t,amount:i},open:o})}}const Or={account:void 0,cash:0,trail:void 0,syncedAt:void 0,extent:void 0,waitingTold:void 0,going:void 0,waitForCrowd:void 0,unsaid:void 0},Lr=50,Dr=7*864e5;class Ur{data={users:{},orders:{}};leaving=[];save(){}erase(){return!0}meet(t){const n=this.user(t);return this.has(t)||(this.data.users[String(t)]=n,this.save()),n}user(t){return this.has(t)?this.data.users[String(t)]:{id:t,rules:{...br},cash:0,positions:[],spent:[]}}update(t,n){const o=this.user(t);return n(o),this.has(t)&&this.save(),o}has(t){return Object.hasOwn(this.data.users,String(t))}whenLeaving(t){this.leaving.push(t)}remove(t){delete this.data.users[String(t)];for(const n of Object.values(this.data.orders))n.userId===t&&delete this.data.orders[n.id];for(const n of this.leaving)n(t);return this.erase()}dropAccount(t){for(const n of Object.values(this.data.orders))n.userId===t&&!n.practice&&delete this.data.orders[n.id];return Object.assign(this.user(t),Or,{positions:[]}),this.erase()}users(){return Object.values(this.data.users)}putOrder(t){if(!this.has(t.userId))return;this.data.orders[t.id]=t;const n=Object.values(this.data.orders).filter(o=>o.userId===t.userId).sort((o,s)=>s.createdAt-o.createdAt);for(const{id:o}of n.slice(Lr))delete this.data.orders[o];this.save()}dropOldOrders(t){const n=Object.values(this.data.orders).filter(o=>t-o.createdAt>Dr);if(n.length){for(const{id:o}of n)delete this.data.orders[o];this.save()}}order(t){return Object.hasOwn(this.data.orders,t)?this.data.orders[t]:void 0}count(t,n=1){this.data.counts={...this.data.counts,[t]:this.counted(t)+n}}counted(t){return this.data.counts?.[t]??0}get settings(){return this.data.settings}keepSettings(t){this.data.settings=t,this.save()}awaits(t){return(this.user(t).going??[]).some(n=>n.state==="handed"||n.state==="going"||n.state==="unknown")}pending(t){return Object.values(this.data.orders).filter(n=>n.userId===t&&n.status==="pending")}updateOrder(t,n){const o=this.order(t);if(o)return n(o),this.save(),o}}const cs=e=>Array.from(crypto.getRandomValues(new Uint8Array(e)),t=>t.toString(16).padStart(2,"0")).join(""),jr=()=>cs(9),Xn=()=>cs(4),ds=.97,Wr=3*6e4;function Fr(e,t){const{bookTag:n,chain:o,clock:s,coin:a,countBuy:r,hasAccount:i,leadsNowhere:l,markOf:u,miniAppUrl:d,money:v,mostFor:I,noPrice:E,practising:O,priceOf:N,roomFor:H,screen:j,some:ne,spentToday:Y,store:J,toDeposit:k,tokenOf:b,toMenu:x,words:S}=e;function $(c,p,h){const T=S(c),U=Y(c,v(c,h)),z=Gn(c.rules,p,U);return z&&(z.rule==="maxPerTrade"?T.overTrade(z.limit,p):T.overDay(z.limit,U,U+p))}function f(c,p,h,T){const U=S(c),z=$(c,h,T),{cash:q}=v(c,T);if(!z&&h<=q)return;const ie=!z||H(c,T)===q,de=ie?U.tooLittle(q,h):z,ve=I(c,T),$e=ie?T?{text:U.b.topUp,data:"practice:top"}:k(c):{text:U.b.changeLimit,data:"rules"};return{text:n(c,T)+U.noOrder+de,why:de,buttons:[...ve>=1?[[{text:U.buyFor(ve),data:`buy:a:${p}:${ve}:${u(T)}`}]]:[],[$e,...x(c)]]}}const g=(c,p,h)=>({reply:{text:n(c,h.practice===!0)+p,buttons:[[{text:S(c).b.again,data:Z(c,h)}],x(c)]}});async function A(c,p,h,T){if(!(h>0))return{reply:{text:S(c).noAmount,buttons:[x(c)]}};const U={side:"buy",symbol:p.symbol,sellAmount:String(h),practice:T};if(!T&&!o.enabled)return g(c,S(c).paused,U);const z=f(c,p.symbol,h,T);if(z)return{reply:{...z,asks:{purpose:"buy",token:p}}};const q=await N(p.symbol);if(q===void 0)return g(c,E(c,p.symbol),U);const ie=M(c.id,"buy",p.symbol,h,h/q,T);return{order:ie,reply:L(c,ie)}}function L(c,p){const[h,T]=[Number(p.sellAmount),Number(p.expected)];return W(c,p,S(c).buyCard(a(c,p.symbol),h,T,h/T,!!d))}async function D(c,p,h,T){const U=S(c),z=a(c,p.symbol),q=v(c,T).positions.find(ut=>ut.symbol===p.symbol);if(!q||q.amount<=0)return{reply:{text:n(c,T)+U.notHeld(z),buttons:[[{text:U.b.balance,data:"bal"},{text:U.b.menu,data:"menu"}]]}};const ie=ut=>({side:"sell",symbol:p.symbol,sellAmount:String(ut),practice:T});if(!T&&!o.enabled)return g(c,U.paused,ie(q.amount*h));const de=await N(p.symbol),ve=de===void 0?void 0:q.amount*de,$e=h>=1?q.amount:Math.min(Dt(q.amount*h,!0),Fo(q.amount,!0,ve)||1/0),We=$e/q.amount;if(de===void 0)return g(c,E(c,p.symbol),ie($e));const ce=$e*de,Ne=q.cost*We,lt=M(c.id,"sell",p.symbol,$e,ce,T,Ne>0?Ne:void 0);return{order:lt,reply:W(c,lt,U.sellCard(z,$e,We,ce,y(ce,lt.cost),!!d))}}const y=(c,p)=>p?(c/p-1)*100:void 0;function M(c,p,h,T,U,z,q){const ie=s(),de={id:jr(),userId:c,side:p,symbol:h,sellAmount:On(T),expected:On(U),...q&&{cost:q},status:"pending",createdAt:ie,expiresAt:ie+Wr,...z?{practice:z}:{}};return J.putOrder(de),de}async function F(c,p){const h=K(c,p);if("text"in h)return{reply:h};const T=b(h.symbol);return T?(J.updateOrder(h.id,U=>U.status="cancelled"),D(c,T,ds,h.practice===!0)):{reply:l(c,h.symbol)}}function W(c,p,h){const{b:T}=S(c),U=j(`?order=${p.id}`),z=t(c,p);return{text:n(c,p.practice===!0)+h+(z?.text??""),card:p.id,buttons:[[U?{text:T.approveOnPhone,webApp:U,style:"success"}:{text:T.approve,data:`ok:${p.id}`,style:"success"}],...z?.better==="wait"?[[{text:T.waitCrowd,data:`wait:${p.id}`}]]:[],...z?.better==="less"&&p.side==="sell"?[[{text:T.keepSome,data:`less:${p.id}`}]]:[],[{text:T.cancel,data:`no:${p.id}`}]]}}function Z(c,{side:p,symbol:h,sellAmount:T,practice:U=!1}){if(p==="buy")return`buy:a:${h}:${T}:${u(U)}`;const z=(U?c.practice:c)?.positions.find(q=>q.symbol===h)?.amount??0;return`sell:f:${h}:${Number(Math.min(100,z>0?Number(T)/z*100:100).toFixed(4))}:${u(U)}`}const B=({status:c})=>c==="handed"||c==="sent"||c==="unknown";function K(c,p){const h=S(c),T=p?J.order(p):void 0;return!T||T.userId!==c.id?{text:h.orderGone,buttons:[x(c)]}:T.status!=="pending"?{text:B(T)?h.tooLate:h.orderClosed,buttons:[x(c)]}:s()>T.expiresAt?(J.updateOrder(T.id,U=>U.status="expired"),{text:h.orderExpired,buttons:[[{text:h.b.again,data:Z(c,T),style:"primary"}],x(c)]}):T}function G(c,p){const h=J.order(p);if(!h||h.userId!==c)return;const T=J.user(c);if(!(h.practice?!T.practice:!i(T))){if(h.status==="pending"&&h.side==="buy"){const U=f(T,h.symbol,Number(h.sellAmount),h.practice===!0);if(U)return J.updateOrder(h.id,z=>z.status="cancelled"),{refused:U}}return{order:h,left:Math.max(0,h.expiresAt-s())}}}async function re(c,p){const h=J.user(c),T=S(h),U=K(h,p);if("text"in U)return{ok:!1,reply:U};const z=await N(U.symbol),q=K(h,p);if("text"in q)return{ok:!1,reply:q};if(!q.practice||!h.practice)return{ok:!1,reply:{text:T.approveOnPhone}};if(z===void 0)return{ok:!1,reply:W(h,q,E(h,q.symbol))};const ie=Number(q.sellAmount);try{if(q.side==="buy"&&Gn(h.rules,ie,Y(h,h.practice)))throw new Error("changed");const{book:de,paid:ve,received:$e}=Qn(h.practice,q.side,q.symbol,ie,z,s()),We=!dt(h.practice.trail??[]);return J.updateOrder(q.id,ce=>ce.status="filled"),J.count("practiceTrades"),J.update(h.id,ce=>{ce.practice=de,q.side==="buy"&&r(ce.practice,ie)}),{ok:!0,received:$e,reply:we(h,q.side,q.symbol,ve,$e,{practice:!0,first:We,cost:q.cost})}}catch{return J.updateOrder(q.id,de=>de.status="cancelled"),{ok:!1,reply:{text:n(h,!0)+T.orderChanged,buttons:[x(h)]}}}}function pe(c,p){const h=K(c,p);return"text"in h?h:(J.updateOrder(h.id,T=>T.status="cancelled"),{text:n(c,h.practice===!0)+S(c).cancelled,buttons:[x(c)]})}function ge(c,p){const h=S(c),T=J.pending(c.id).filter(U=>s()<=U.expiresAt&&(!p||U.symbol===p));return T.length?[...T.flatMap(z=>{const{text:q}=pe(c,z.id);return z.messageId===void 0?[]:[{text:q,replaces:z.id}]}),{text:J.awaits(c.id)?h.cancelledRest:h.cancelled,buttons:[x(c)]}]:[{text:J.awaits(c.id)?h.tooLate:h.nothingOpen,buttons:[[{text:h.b.alerts,data:"alerts"},{text:h.b.plans,data:"plans"}],x(c)]}]}function we(c,p,h,T,U,z){const q=S(c),ie=z.practice===!0,de=ne(c,{symbol:h,amount:p==="buy"?U:T}),ve=ne(c,{symbol:ae,amount:p==="buy"?T:U}),$e=p==="buy"?{paid:ve,got:de}:{paid:de,got:ve},We=[`${q.done(p)}
${q.receipt($e,y(U,z.cost))}${ie?q.cashLeft(c.practice.cash):""}${q.inPublic(ie)}`,...z.first?[q.whoseBar]:[]].join(`
`);return{text:n(c,ie)+(z.elsewhere?q.elsewhere(p,$e):We)+(z.hash?`

${q.recordNote}`:""),buttons:fe(c,z.hash,z.elsewhere),...z.elsewhere&&{quiet:!1}}}function fe(c,p,h=!1){const{b:T}=S(c);return[...h?[[{text:T.notMe,data:`${Le}notme`}]]:[],[{text:T.eye,data:`${Le}eye`},...p?[{text:T.publicRecord,url:`https://bscscan.com/tx/${p}`}]:[]],[{text:T.menu,data:`${Le}menu`}]]}async function Ue(c,p,h,T){const U=b(h)&&await N(h),z=J.user(c);if(!z.practice||!O(z))return{error:"not-practising"};if(!b(h))return{error:"not-traded"};if(U===void 0)return{error:"no-price"};try{const{book:q,received:ie}=Qn(z.practice,p,h,T,U,s());return J.count("practiceTrades"),J.update(c,de=>{de.practice=q,p==="buy"&&r(de.practice,T)}),{received:ie}}catch{return{error:"not-enough"}}}async function me(c,p,h,T){const U=p===ae?1:await N(p),z=J.user(c);if(!z.practice||!O(z))return{error:"not-practising"};if(U===void 0)return{error:"no-price"};try{const q=Ir(z.practice,p,h,T,s(),U);return J.update(c,ie=>ie.practice=q),{ok:!0}}catch{return{error:"not-enough"}}}async function je(c,p){const h=b(p.sell),T=p.share??100;return!h||!(T>0&&T<=100)?{reply:l(c,p.sell)}:D(c,h,T/100,p.practice===!0)}return{overLimit:$,makeBuy:A,buyCard:L,makeSell:D,sellLess:F,sameAgain:Z,isOnItsWay:B,openOrder:G,approvePractice:re,cancel:pe,cancelOpen:ge,done:we,receiptButtons:fe,offerSale:je,practiceTrade:Ue,practiceSend:me}}const Rr=["PEPE","TSLAB","WBNB","NVDAB","FLOKI","XAUM","ETH","QQQB"],Zn=e=>String(e).padStart(2,"0"),ls=e=>e?`${e.every[0]}${(e.every==="week"?e.weekday:e.every==="month"?e.monthday:void 0)??""}-${Zn(e.hour)}${Zn(e.minute)}`:"";function Jn(e){const t=/^(?:(d)|(w)([0-6])|(m)([1-9]|1\d|2[0-8]))-([01]\d|2[0-3])([0-5]\d)$/.exec(e??"");if(!t)return;const n={hour:Number(t[6]),minute:Number(t[7])};return t[1]?{every:"day",...n}:t[2]?{every:"week",weekday:Number(t[3]),...n}:{every:"month",monthday:Number(t[5]),...n}}const ot=(e,t,n,o)=>`plan:s:${e}:${t??""}:${ls(n)}:${o}`;function Hr(e){const{bookTag:t,chain:n,coin:o,lang:s,markOf:a,money:r,practising:i,priceOf:l,pricesOf:u,ready:d,roomFor:v,screen:I,spentToday:E,toDeposit:O,tokenOf:N,toMenu:H,words:j}=e;function ne($){const{b:f,list:g}=j($),A=L=>on(n,L,s($)).map(D=>`${D.emoji} ${R(ye(D)).replaceAll(" "," ")}`).join("  ");return{text:g(A("meme"),A("stock"),A("coin")),buttons:d($)?[[{text:f.buy,data:"buy"},{text:f.menu,data:"menu"}]]:[H($)]}}function Y($,f){const g=j($),{purpose:A,shelf:L,spend:D,time:y}=f,M=a(i($)),F=L==="meme"||L==="stock"||L==="coin",W=F?on(n,L,s($)):Rr.filter(G=>N(G)).map(G=>o($,G)),Z=[["meme",g.b.memes],["stock",g.b.stocks],["coin",g.b.coins]],B=G=>A==="plan"?ot(G,D,y,M):A==="buy"&&D?`buy:a:${G}:${D}:${M}`:`${A}:c:${G}`,K=G=>`pick:${A}:${G}${D||y?`:${D??""}:${ls(y)}`:""}`;return{text:t($,i($))+(A==="buy"?g.pickCoin(D===void 0?void 0:Number(D)):A==="alert"?g.pickAlertCoin:g.pickPlanCoin),buttons:[...Ia(W.map(G=>({text:`${G.emoji} ${ye(G)}`,data:B(G.symbol)})),2),Z.map(([G,re])=>({text:G===L?`✓ ${re}`:re,data:K(G)})),[F?{text:g.b.back,data:K("")}:{text:g.b.menu,data:A==="buy"?"menu":`${A}s`}]],asks:{purpose:A,...D&&{spend:D},...y&&{time:y}}}}async function J($,f){const g=j($),A=i($),L=v($,A),D=B=>B.filter(K=>K<=L),y=D(cn).length?D(cn):D([1,2,3]),M=r($,A),{maxPerDay:F}=$.rules,W=y.length===0&&F!==null&&M.cash>=1,Z=W?{text:g.b.changeLimit,data:"rules"}:A?{text:g.b.topUp,data:"practice:top"}:O($);return{text:t($,A)+(W?g.dayUsedUp(o($,f.symbol),F,E($,M)):g.pickAmount(o($,f.symbol),await l(f.symbol),M.cash)),buttons:[y.length?y.map(B=>({text:`${B} ${ae}`,data:`buy:a:${f.symbol}:${B}:${a(A)}`})):[Z],[{text:g.b.back,data:"pick:buy"},{text:g.b.alertMe,data:`alert:c:${f.symbol}`}]],asks:{purpose:"buy",token:f}}}async function k($,f){const g=j($),A=i($),L=r($,A).positions,D=L.filter(W=>N(W.symbol));if(D.length===0){const W=L.length?I(""):void 0;return{text:t($,A)+(L.length?g.noneTraded:g.nothingToSell),buttons:W?[[{text:g.b.wallet,webApp:W}],H($)]:[[{text:g.b.buy,data:"buy"},{text:g.b.menu,data:"menu"}]]}}const y=await u(D.map(W=>W.symbol)),M=W=>(y[W.symbol]??0)*W.amount,F=[...D].sort((W,Z)=>M(Z)-M(W)).map(W=>{const Z=o($,W.symbol);return[{text:`${Z.emoji} ${ye(Z)}  ${y[W.symbol]===void 0?kt(W.amount):`${Ze(M(W))} ${ae}`}`,data:f?b(W.symbol,f,A):`sell:c:${W.symbol}`}]});return{text:t($,A)+g.pickSell(f),buttons:[...F,H($)],asks:{purpose:"sell",...f&&{fraction:f}}}}const b=($,f,g)=>`sell:f:${$}:${Number((f*100).toFixed(4))}:${a(g)}`;async function x($,f){const g=j($),A=i($),L=o($,f.symbol),D=r($,A).positions.find(M=>M.symbol===f.symbol);if(!D)return{text:t($,A)+g.notHeld(L),buttons:[[{text:g.b.balance,data:"bal"},{text:g.b.menu,data:"menu"}]]};const y=await l(f.symbol);return{text:t($,A)+g.pickShare(L,D.amount,y===void 0?void 0:D.amount*y),buttons:[[25,50].map(M=>({text:`${M}%`,data:b(f.symbol,M/100,A)})),[{text:g.b.most,data:b(f.symbol,ds,A)},{text:g.b.all,data:b(f.symbol,1,A)}],[{text:g.b.back,data:"sell"}]],asks:{purpose:"sell",token:f}}}function S($,f,g,A=!1){const L=j($),D=i($),y=o($,f.token.symbol),[M,F]=f.kind==="buy"?[L.wish.buy(y,Number(f.spend)),`buy:a:${y.symbol}:${f.spend}:${a(D)}`]:f.kind==="sell"?[L.wish.sell(y,f.fraction),b(y.symbol,f.fraction,D)]:[L.planLine(y,Number(f.spend),L.when(f.time)),ot(y.symbol,f.spend,f.time,a(D))];return{text:t($,D)+L.unsure(M)+(g.length?L.oddWords(g):"")+(A?L.readByClaude:""),buttons:[[{text:L.b.yes,data:F,style:"primary"},{text:L.b.no,data:"drop"}]]}}return{list:ne,pickCoin:Y,pickAmount:J,pickHolding:k,pickShare:x,confirm:S}}const Yr=15*6e4,us=10*6e4,qr=2*864e5;function zr(e){const{store:t,sealer:n,chain:o,prices:s,mode:a}=e,r=e.miniAppUrl?.replace(/\/$/,""),i=e.now??Date.now,l=e.random??Math.random,u=B=>B.lang??"en",d=B=>Ut[u(B)],v=B=>B.tz??_n(u(B)),I=B=>B.tz??(u(B)==="ko"?_n("ko"):void 0),E=(B,K)=>Oa(K,I(B),u(B)),O=(B,K)=>qe(K,u(B),o.tokens.find(G=>G.symbol===K)),N=(B,K)=>Ao(K.amount,O(B,K.symbol)),H=B=>go(o).find(K=>K.symbol===B&&K.symbol!==ae),j=(B,K)=>{const G=!H(K)&&o.tokens.find(re=>re.symbol===K&&re.symbol!==ae);return{text:G?d(B).notTradable(O(B,G.symbol).short):d(B).oldButton,buttons:[L(B)]}},ne=B=>r?`${r}/${B}`:void 0,Y=B=>a==="live"&&!!B.account?.payAddress,J=B=>!!B.practice&&(B.practising===!0||a==="practice"),k=B=>J(B)||Y(B),b=(B,K)=>K?B.practice:B,x=(B,K)=>K?d(B).practiceTag:"",S=B=>B?"p":"r",$=async B=>B.length?s.prices(B).catch(()=>({})):{},f=async B=>(await $([B]))[B],g=(B,K)=>{const G=s.noneSince?.(B);return G!==void 0&&i()-G>=K?G:void 0},A=(B,K)=>{const G=g(K,us);return d(B).noPrice(O(B,K),G===void 0?void 0:E(B,G))},L=B=>[{text:d(B).b.menu,data:"menu"}],D=B=>({text:d(B).b.add,webApp:ne("?screen=deposit")}),y=B=>({text:d(B).b.out,webApp:ne("?screen=withdraw")});function M(B,K){const G=mr(v(B),i());return K.spent.reduce((re,pe)=>pe.at>=G?re+pe.amount:re,0)}function F(B,K){const{maxPerTrade:G,maxPerDay:re}=B.rules,pe=b(B,K);return Math.min(pe.cash,G??1/0,re===null?1/0:re-M(B,pe))}function W(B,K){const{cash:G}=b(B,K);return Math.min(Dt(F(B,K),!1,!0),Fo(G,!1,G))}function Z(B,K,G=i()){const re=G-G%Yr,pe=(B.spent.find(we=>we.at===re)?.amount??0)+K,ge=B.spent.filter(we=>we.at!==re&&i()-we.at<qr);B.spent=pe>0?[...ge,{at:re,amount:pe}]:ge}return{o:e,store:t,sealer:n,chain:o,mode:a,miniAppUrl:r,clock:i,random:l,lang:u,words:d,zone:v,knownZone:I,moment:E,coin:O,some:N,tokenOf:H,leadsNowhere:j,screen:ne,hasAccount:Y,practising:J,ready:k,money:b,bookTag:x,markOf:S,pricesOf:$,priceOf:f,unpricedSince:g,noPrice:A,toMenu:L,toDeposit:D,toSend:y,spentToday:M,roomFor:F,mostFor:W,countBuy:Z}}const _r=5,Kr={kind:"trade"},eo=12*36e5,Gr=864e5;function Vr(e){const{bookTag:t,clock:n,hasAccount:o,moment:s,o:a,practising:r,random:i,screen:l,some:u,store:d,toDeposit:v,toMenu:I,words:E}=e,O=f=>a.lookUp&&!r(f)&&o(f)?dt(et(f))?.hash:void 0;function N(f){const g=E(f),A=g.eye,L=r(f),D=L?f.practice?.trail??[]:o(f)?et(f):[],y=Ht(D,n(),{marks:a.crowd?.marks,practice:L}),M=D.filter(ct),F=new Set([M.findLast(me=>me.kind==="in"),...(y?.way??[]).flatMap(me=>[me.later,me.earlier])]),W=M.filter((me,je)=>je>=M.length-_r||F.has(me)).reverse(),Z=L?0:Number(f.waitingTold??0),B=me=>me?u(f,me):"?",K=me=>{const je=y?.clues.get(me),c=!L&&qo(me),p=me.kind==="in"?A.in(B(me.got),c):me.kind==="out"?A.out(B(me.paid),c):A.trade({paid:B(me.paid),got:B(me.got)},me.withFee===!0),h=[...c?[A.onlyIf[me.kind]]:[],...je?[A.clue(je)]:[]];return A.line(s(f,me.at),p+(h.length?` <i>(${h.join(", ")})</i>`:""))},G=[...Z>=.01?[A.line(A.now,A.atAddress(Z))]:[],...W.map(K),...M.length>W.length?[A.left(M.length-W.length)]:[]],re=t(f,L)+A.title;if(!G.length)return{text:`${re}

${A.nothing}`,buttons:[[v(f)],I(f)]};const pe=l("?screen=eye"),ge=y?.way[0]?.tie,we=ge?.clue==="few"||ge?.clue==="crowd"?ge.others:void 0,fe=y&&`<b>${A.verdict[y.about][y.level]}</b>
${A.why(y)}${y.more?` ${A.more(y.more)}`:""}
${A.estimate(we)}

`,Ue=[...O(f)?[{text:g.b.search,data:"search"}]:[],...pe?[{text:g.b.eyeOnPhone,webApp:pe}]:[]];return{text:`${re}

${fe??""}<b>${L?A.couldFind:A.canFind}</b>${G.join("")}${A.hidden}${L?A.practice:""}${y&&y.level!=="hard"?`
${A.better}`:""}`,buttons:[...L?[]:f.waitForCrowd?[[{text:g.b.stopWaiting,data:"unwait"}]]:x(f)?[[{text:g.b.waitCrowd,data:"wait",style:"primary"}]]:[],...Ue.length?[Ue]:[],I(f)]}}async function H(f){const g=O(f),A=g&&await Ko(12e3,a.lookUp(g,[f.account.depositAddress]));return A?{hash:g,found:A.mineFound}:void 0}async function j(f){const g=E(f),A=await H(f);return{text:A?g.search.result(A.found):g.search.silent,buttons:[[A?{text:g.b.publicRecord,url:`https://bscscan.com/tx/${A.hash}`}:{text:g.b.again,data:"search"}],[{text:g.b.back,data:"eye"}]]}}function ne(f,{side:g,symbol:A,sellAmount:L,expected:D,practice:y=!1}){const[M,F]=[Number(L),Number(D)].map((re,pe)=>({symbol:g==="buy"==(pe===0)?ae:A,amount:re})),W=Ht(y?f.practice?.trail??[]:et(f),n(),{marks:a.crowd?.marks,practice:y,plan:{kind:"trade",paid:M,got:F}}),{level:Z,twin:B}=W;if(Z!=="easy"&&!B)return;const K=E(f).eye,G=Na(W);return{text:`

👁️ ${y?`${K.unreal} `:""}${Z==="easy"?`<b>${K.ahead.easy}</b> ${K.why(W)}`:`<b>${K.twin(B)}</b>`}`,better:G==="wait"&&(y||f.waitForCrowd)?void 0:G}}function Y(f){const{b:g,waitCrowdSet:A}=E(f);return d.update(f.id,L=>L.waitForCrowd=!0),{text:A(k(f)),buttons:[[{text:g.stopWaiting,data:"unwait"}],I(f)]}}function J(f){const{b:g,notWaiting:A}=E(f);return d.update(f.id,L=>L.waitForCrowd=void 0),{text:A,buttons:[[{text:g.eye,data:"eye"},...I(f)]]}}function k(f){const g=a.crowd?.marks&&Mo(a.crowd.marks).day;return g?Math.max(0,jn-(b(f)?.way[0]?.tie.others??0))/g*24+eo/36e5:void 0}const b=f=>Ht(et(f),n(),{marks:a.crowd?.marks,plan:Kr});function x(f){const g=o(f)?b(f):void 0;return!!g?.way.length&&g.level!=="hard"}const S=new Map;d.whenLeaving(f=>S.delete(f));function $(f){if(!a.crowd?.marks){const D=a.crowd?.countedAt??n();return n()-D<Gr||S.get(f.id)===D?void 0:{reply:{text:E(f).noCount(s(f,D)),buttons:[[{text:E(f).b.stopWaiting,data:"unwait"}],I(f)],quiet:!0},told:()=>void S.set(f.id,D)}}const g=b(f),A=g?.way[0]?.tie.others;if(g?.level==="easy"||Number(A)<jn){f.waitForCrowd!==!0&&d.update(f.id,D=>D.waitForCrowd=!0);return}if(A===void 0||(f.waitForCrowd===!0&&d.update(f.id,D=>D.waitForCrowd=n()+Math.floor(i()*eo)),Number(f.waitForCrowd)>n()))return;const L=E(f);return{reply:{text:L.goodMoment(A),buttons:[[{text:L.b.buy,data:"buy"},{text:L.b.eye,data:"eye"}]],quiet:!0},told:D=>D.waitForCrowd=void 0}}return{eye:N,ahead:ne,search:H,searched:j,waitForCrowd:Y,stopWaiting:J,betterMoment:$}}class Vt{constructor(t,n=Date.now){this.ms=t,this.now=n}kept=new Map;of(t){const n=this.kept.get(t);return n&&this.now()-n.at<=this.ms?n.what:void 0}note(t,n){this.kept.delete(t),this.kept.set(t,{at:this.now(),what:n});for(const[o,{at:s}]of this.kept){if(this.now()-s<=this.ms)break;this.kept.delete(o)}}drop(t){this.kept.delete(t)}}class to{constructor(t,n,o=Date.now){this.burst=t,this.perMs=n,this.now=o}left=new Map;take(t){const n=this.now();for(const[r,{at:i}]of this.left){if(n-i<this.perMs)break;this.left.delete(r)}const o=this.left.get(t)??{n:this.burst,at:n},s=Math.min(this.burst,o.n+Math.max(0,n-o.at)/this.perMs*this.burst),a=s>=1;return this.left.delete(t),this.left.set(t,{n:a?s-1:s,at:n}),a}}const Qr=10*6e4;function Xr(e,{pickCoin:t}){const{bookTag:n,clock:o,coin:s,hasAccount:a,lang:r,miniAppUrl:i,mode:l,money:u,o:d,practising:v,pricesOf:I,ready:E,screen:O,store:N,toDeposit:H,toMenu:j,toSend:ne,words:Y}=e;function J(c,p){N.update(c,h=>h.lang=p)}function k(c,p){const{b:h,start:T}=Y(c),U=l==="live"?O("?screen=create"):void 0;return{text:p??T(l==="practice"),...p===void 0&&i&&{picture:`${i}/hello-${r(c)}.jpg`},buttons:[[{text:h.tryIt,data:"practice:on",style:"primary"}],...U?[[{text:h.openReal,webApp:U}]]:[],[{text:h.otherLang,data:"lang"}]]}}function b(c,p){return J(c.id,p??(r(c)==="ko"?"en":"ko")),E(c)?f(c,Y(c).languageSet):k(c)}function x(c){const p=N.update(c.id,q=>{q.practising=!0,q.practice??={...Er(o()),spent:[]}}),{b:h,practiceOn:T}=Y(c),U=t(p,{purpose:"buy"}),z=l==="live"&&a(c)?[{text:h.practiceOff,data:"practice:off"}]:[];return{...U,text:T(p.practice.cash),buttons:[...U.buttons.slice(0,-1),[{text:h.menu,data:"menu"},...z]]}}function S(c){const p=N.update(c.id,h=>h.practising=!1);return a(p)?f(p,Y(c).practiceOff):k(p)}function $(c){if(!v(c))return x(c);const p=N.update(c.id,h=>Object.assign(h.practice,ss(h.practice,o())));return f(p,Y(c).practiceToppedUp(p.practice.cash))}function f(c,p=""){const{b:h,menu:T}=Y(c),U=v(c),z=O(""),q=l==="live"?O("?screen=create"):void 0,ie=a(c)?{text:h.practiceOff,data:"practice:off"}:q?{text:h.openReal,webApp:q}:void 0;return{text:`${n(c,U)}${p?`${p}

`:""}${T}`,buttons:[[{text:h.buy,data:"buy"},{text:h.sell,data:"sell"}],[{text:h.balance,data:"bal"},{text:h.eye,data:"eye"}],[{text:h.alerts,data:"alerts"},{text:h.plans,data:"plans"}],U?[{text:h.add,data:"dep"},{text:h.out,data:"wd"}]:[H(c),ne(c)],[...z?[{text:h.wallet,webApp:z}]:[],{text:h.more,data:"more"}],...U&&ie?[[ie]]:[]]}}function g(c){const{b:p,more:h}=Y(c),T=v(c);return{text:h(T),buttons:[[{text:p.settings,data:"rules"},{text:p.help,data:"help"}],[{text:p.otherLang,data:"lang"},...T?[]:[{text:p.practiceOn,data:"practice:on"}]],[{text:p.myData,data:"forget"}],j(c)]}}function A(c){const p=Y(c),h=c.askClaude===!0,T=d.understand?[[{text:h?p.b.claudeOff:p.b.claudeOn,data:h?"claude:off":"claude:on"}]]:[];return{text:p.help(d.understand?p.helpClaude(h):""),buttons:[...T,j(c)]}}function L(c,p){const h=Y(c);return{...p,text:p.text+h.claudeAsk,buttons:[[{text:h.b.claudeNow,data:"claude:now"},{text:h.b.claudeNo,data:"claude:off"}],...p.buttons??[]]}}const D=(c,p)=>({text:p==="off"?Y(c).claudeOff:Y(c).claudeOn(p==="now"),buttons:[j(c)]});function y(c,p,h=[]){const{secret:T}=Y(c),U=h.length>0;return{text:T(p,!0,U),wipe:T(p,!1,U),wipeAlso:h,buttons:[...F(c,"primary"),j(c)]}}const M=c=>({text:Y(c).maybeWords,buttons:[...F(c),j(c)]});function F(c,p){const h=O("");return h?[[{text:Y(c).b.wallet,webApp:h,...p&&{style:p}}]]:[]}const W=c=>({text:Y(c).wasMe,buttons:[j(c)]}),Z=c=>({text:Y(c).notMe,buttons:F(c,"primary")});function B(c,p,h){const T=Y(c),U=[{text:T.b.tradeList,data:"tokens"}];switch(p){case"no-token":return{text:T.noToken(h),buttons:[U]};case"not-tradable":return{text:T.notTradable(h??""),buttons:[U]};case"cash-token":return{text:T.cashToken,buttons:[U]};case"no-amount":return{text:T.noAmount,buttons:[j(c)]};case"one-at-a-time":return{text:T.oneAtATime,buttons:[j(c)]};case"only-usdt":return{text:T.onlyUsdt,buttons:[j(c)]};case"time":return{text:T.onlyTimes,buttons:[[{text:T.b.newPlan,data:"pick:plan"}]]};case"alone":return{text:T.alone,buttons:[[{text:T.b.newAlert,data:"pick:alert"},{text:T.b.newPlan,data:"pick:plan"}]]};case"unclear":return{text:T.unclear,buttons:[j(c)]}}}async function K(c){const p=Y(c),h=v(c);if(!h&&(await Ko(6e3,d.refresh?.(c.id)),!c.syncedAt))return{text:p.balanceUnread,buttons:[[{text:p.b.again,data:"bal"}],j(c)]};const T=u(c,h),U=await I(T.positions.map(ce=>ce.symbol)),z=T.positions.map(ce=>({p:ce,value:U[ce.symbol]===void 0?void 0:ce.amount*U[ce.symbol]})).sort((ce,Ne)=>(Ne.value??0)-(ce.value??0)),q=z.reduce((ce,Ne)=>ce+(Ne.value??0),T.cash),ie=({p:ce,value:Ne})=>_e(ce.symbol)?p.nameless(s(c,ce.symbol)):p.holding(s(c,ce.symbol),ce.amount,Ne,Ne!==void 0&&ce.cost>0?(Ne/ce.cost-1)*100:void 0),de=[p.cashLine(T.cash),...z.map(ie)],ve=h?0:Math.round((o()-c.syncedAt)/6e4),$e=h?void 0:c.going?.findLast(ce=>ce.state==="done"&&ce.paid&&ce.got&&o()-ce.since<Qr)?.got,We=$e&&($e.symbol===ae?p.soonSold:p.soonBought(s(c,$e.symbol)));return{text:n(c,h)+p.balance(q,de,z.some(ce=>ce.value===void 0),ve>2?ve:void 0,We),buttons:[[{text:p.b.buy,data:"buy"},{text:p.b.sell,data:"sell"}],[{text:p.b.eye,data:"eye"},...j(c)]]}}function G(c){const p=Y(c);return v(c)?{text:n(c,!0)+p.depositPractice,buttons:[[{text:p.b.topUp,data:"practice:top",style:"primary"}],j(c)]}:{text:p.deposit(!et(c).some(h=>h.kind==="in")),buttons:[[{...H(c),text:p.b.openDeposit,style:"primary"}],j(c)]}}function re(c){const p=Y(c),h=v(c),T=O(`?screen=withdraw${h?"&practice=1":""}`);return{text:n(c,h)+(h?p.withdrawPractice:p.withdraw),buttons:[...T?[[{text:p.b.openSend,webApp:T,style:"primary"}]]:[],j(c)]}}function pe(c,p=""){const h=Y(c),T=c.rules,U=!c.openly,z=(q,ie)=>q===null?h.offWord:`${ie}${q}%`;return{text:p+h.settings({trade:h.limit(T.maxPerTrade),day:h.limit(T.maxPerDay),fall:z(T.stopLossPct,"−"),rise:z(T.takeProfitPct,"+"),covered:U}),buttons:[[{text:h.b.perTrade,data:"rule:maxPerTrade"},{text:h.b.perDay,data:"rule:maxPerDay"}],[{text:h.b.fall,data:"rule:stopLossPct"},{text:h.b.rise,data:"rule:takeProfitPct"}],[U?{text:h.b.uncover,data:"cover:off"}:{text:h.b.cover,data:"cover:on"}],j(c)]}}function ge(c,p){N.update(c.id,h=>h.openly=p?void 0:!0)}function we(c,p){const h=Y(c);if(!Object.hasOwn(un,p))return{text:h.oldButton,buttons:[j(c)]};const T=un[p],U=p==="maxPerTrade"||p==="maxPerDay",z=de=>U?String(de):`${p==="stopLossPct"?"−":"+"}${de}%`,q=c.rules[p],ie=(de,ve)=>({text:de===q?`✓ ${ve}`:ve,data:`set:${p}:${de??"off"}`});return{text:h.ruleAsk[p],buttons:[T.map(de=>ie(de,z(de))),[ie(null,U?h.b.noLimit:h.b.off)],[{text:h.b.back,data:"rules"}]]}}function fe(c,p,h){return yr(p,h)?(N.update(c.id,T=>{T.rules[p]=h;for(const U of[...T.positions,...T.practice?.positions??[]])p==="stopLossPct"&&(U.alerted=!1),p==="takeProfitPct"&&(U.cheered=!1)}),!0):!1}function Ue(c){const{b:p,forgetAsk:h}=Y(c);return{text:h,buttons:[[{text:p.forget,data:"forget:yes",style:"danger"}],[{text:p.keep,data:"menu"}]]}}function me(c){const{forgotten:p}=Y(c);return{text:p(N.remove(c.id)),buttons:F(c)}}function je(c){return a(c)?(N.update(c.id,p=>{p.hadAccount=!0,p.plans=p.plans?.filter(h=>h.practice)}),[{text:Y(c).notWatching(N.dropAccount(c.id)),buttons:F(c)}]):[]}return{setLang:J,welcome:k,changeLang:b,startPractice:x,leavePractice:S,addPretendMoney:$,menu:f,more:g,help:A,offerClaude:L,claudeSet:D,secretSeen:y,maybeWords:M,wasMe:W,notMe:Z,unknown:B,balance:K,deposit:G,withdraw:re,settings:pe,setCover:ge,ruleChoices:we,setRule:fe,askForget:Ue,forget:me,stopWatching:je}}const Zr=2*6e4;function Jr(e,{done:t,overLimit:n,sameAgain:o},s){const{clock:a,coin:r,hasAccount:i,screen:l,sealer:u,store:d,toDeposit:v,toMenu:I,words:E}=e;function O(b,{viewKeys:x,...S},{swap:$=!1,backedUp:f=!1}={}){const{account:g,hadAccount:A}=d.meet(b),L={...S,sealedViewKeys:u.seal(JSON.stringify(x)),createdAt:a()};if(g?.payAddress===L.payAddress)return d.update(b,W=>{g.depositAddress!==L.depositAddress&&(W.waitingTold=void 0),W.account={...L,createdAt:g.createdAt}}),{known:!0};if(g&&!$)return{other:g.payAddress};g&&d.dropAccount(b);const D=d.update(b,W=>{W.account=L,W.practising=!1}),y=E(D),M=f?void 0:l("?screen=backup"),F=!g&&!A&&!f;return{say:[{text:g?y.accountChanged:F?y.accountOpen:y.accountHere,...F&&{quiet:!0},buttons:[...M?[[{text:y.b.words,webApp:M,style:"primary"}]]:[],[v(D),...I(D)]]}]}}function N(b,x){const S=d.user(b);return i(S)&&Xs(S.account.payAddress)===x}const H=({id:b},{ago:x,...S})=>({...S,order:b,at:a()-x}),j=({side:b,symbol:x},{paid:S,got:$})=>b==="buy"?S?.symbol===ae&&$?.symbol===x:S?.symbol===x&&$?.symbol===ae;function ne(b,x,S){const $=d.order(x);if(!$||$.userId!==b||$.practice||!j($,S))return"order-closed";const f=d.user(b),g=f.going?.find(D=>D.order===x);if(g?.state==="handed"&&g.id===S.id)return;const A=D=>d.updateOrder(x,y=>y.status=D);if($.status==="pending"&&a()-Math.min(S.ago,Zr)>$.expiresAt&&A("expired"),$.status!=="pending")return $.status==="expired"?"order-old":g&&g.state!=="failed"&&g.state!=="lost"?"order-taken":"order-closed";const L=$.side==="buy"?n(f,Number($.sellAmount),!1):void 0;return L?(A("cancelled"),{refused:{text:E(f).noOrder+L,why:L,buttons:[[{text:E(f).b.changeLimit,data:"rules"},...e.toMenu(f)]]}}):s.hear(f,{...H($,S),state:"handed"})?void 0:"order-taken"}function Y(b,x,S){const $=d.user(b);$.going?.find(f=>f.id===S)?.order===x&&s.drop($,S)&&d.updateOrder(x,f=>f.status="pending")}function J(b,x,{reason:S="",arrived:$=!0,...f}){const g=d.order(x),A=d.user(b);if(!g||!A.going?.some(K=>K.id===f.id&&K.order===x))return[];const L=E(A),D=r(A,g.symbol),y=!dt(et(A)),M=H(g,f),F=s.hear(A,M);if(!F)return[];const W=F==="handed",Z=W?{replaces:x}:{},B=[{text:L.b.balance,data:`${Le}bal`},{text:L.b.menu,data:`${Le}menu`}];switch(f.state){case"unknown":return[{text:L.unknownOutcome(D,g.side,$),buttons:[B],...Z}];case"failed":return[{text:L.failed(D,g.side,S),buttons:[[{text:L.b.again,data:o(A,g),style:"primary"}],B],...Z}];case"done":return[{...t(A,g.side,g.symbol,M.paid.amount,M.got.amount,{first:y,hash:f.hash,cost:g.cost}),...Z}];default:return W?[{text:L.sent(D,g.side),...Z}]:[]}}function k(b,{ago:x,...S}){const $=d.user(b);i($)&&(S.paid||S.got)&&s.hear($,{...S,at:a()-x})}return{isWatched:N,onAccount:O,takeOrder:ne,giveBack:Y,onOrder:J,onStep:k}}const ei=6*36e5,ti=20,no=20,ni=10,oi=30*6e4;function si(e,{buyCard:t,isOnItsWay:n,makeBuy:o},s){const{bookTag:a,clock:r,coin:i,hasAccount:l,knownZone:u,lang:d,leadsNowhere:v,markOf:I,moment:E,money:O,noPrice:N,o:H,practising:j,priceOf:ne,pricesOf:Y,random:J,ready:k,screen:b,store:x,tokenOf:S,toMenu:$,unpricedSince:f,words:g,zone:A}=e,L=(m,w,C,P)=>({userId:m.id,about:w,reply:C,told:()=>void x.update(m.id,P)}),D=m=>[...l(m)?[!1]:[],...j(m)?[!0]:[]],y=m=>(m.plans??[]).filter(w=>Kn(w)<=r());async function M(){const m=x.users().filter(P=>!P.blocked&&k(P)),w=[...new Set(F(m,P=>[...D(P).flatMap(_=>O(P,_).positions),...P.alerts??[],...y(P)].map(_=>_.symbol)))],C=await Y(w);return re(w),F(m.filter(P=>x.user(P.id)===P),P=>W(P,C))}function F(m,w){return m.flatMap(C=>{try{return w(C)}catch(P){return H.onTrouble?.("The alerts and schedules of one person could not be checked",P),[]}})}function W(m,w){const C=[],P=r(),_=(X,ue,he)=>C.push(L(m,X,ue,he)),V=(X,ue,he,xe)=>Ce=>{const Se=(X?Ce.practice:Ce)?.positions.find(Ee=>Ee.symbol===ue);Se&&(Se[he==="stop"?"alerted":"cheered"]=xe)};for(const X of D(m)){const{positions:ue}=O(m,X);for(const{symbol:he,line:xe}of gr(m.rules,ue,Ce=>w[Ce]))x.update(m.id,V(X,he,xe,!1));for(const he of wr(m.rules,ue,xe=>w[xe]))_(`line ${I(X)} ${he.symbol}`,fe(m,he,X),V(X,he.symbol,he.line,!0))}for(const{alert:X,price:ue}of fr(m.alerts??[],he=>w[he]))X.hit===void 0&&x.update(m.id,()=>X.hit=ue),_(`alert ${X.id}`,U(m,X,ue),he=>he.alerts=he.alerts?.filter(xe=>xe.id!==X.id));for(const X of y(m)){const ue=`plan ${X.id}`,he=xe=>Ce=>{const Se=Ce.plans?.find(Ee=>Ee.id===X.id);Se&&Object.assign(Se,q(Ce,Se),xe&&{askedAt:P})};(X.practice?j(m):l(m))?P-Kn(X)>ei?_(ue,lt(m,X),he(!1)):_(ue,ut(m,X,w[X.symbol]),he(!0)):x.update(m.id,he(!1))}const le=K(pe(m),oi);return G(le,B.get(m.id))&&_("blind",ge(m,le),()=>void B.set(m.id,le)),C}let Z=[];const B=new Map;x.whenLeaving(m=>B.delete(m));const K=(m,w)=>m.flatMap(C=>{const P=f(C,w);return P===void 0?[]:[{symbol:C,since:P}]}),G=(m,w=[])=>m.some(C=>!w.some(P=>P.symbol===C.symbol&&P.since===C.since));function re(m){if(H.prices.troubledSince!==void 0)return;const w=K(m,us);G(w,Z)&&H.onTrouble?.(`No price for ${w.map(C=>C.symbol).join(", ")} for ten minutes`,"Alerts and stop lines for that wait."),Z=w}function pe(m){const w=m.rules.stopLossPct!==null||m.rules.takeProfitPct!==null,C=D(m).flatMap(P=>O(m,P).positions.filter(_=>_.cost>0));return[...new Set([...m.alerts??[],...w?C:[]].map(P=>P.symbol))]}function ge(m,w){const C=g(m),P=Math.max(...w.map(_=>_.since));return{text:C.blind(w.map(_=>i(m,_.symbol)),E(m,P)),buttons:[[{text:C.b.alerts,data:"alerts"}],$(m)]}}function we(){const m=x.users().filter(w=>!w.blocked&&w.waitForCrowd&&l(w));return F(m,w=>{const C=s(w);return C?[L(w,"crowd",C.reply,C.told)]:[]})}function fe(m,w,C){const P=g(m),_=i(m,w.symbol),V=w.line==="stop"?m.rules.stopLossPct:m.rules.takeProfitPct,le=(ue,he)=>{const xe=b(`?sell=${encodeURIComponent(w.symbol)}&share=${he}${C?"&practice=1":""}`);return xe?{text:ue,webApp:xe}:{text:ue,data:`sell:f:${w.symbol}:${he}:${I(C)}`}},X=a(m,C)+(w.line==="stop"?P.stop:P.profit)(_,w.changePct,w.cost,w.value,V);return S(w.symbol)?{text:X,buttons:[[le(P.b.sellAll,100),le(P.b.sellHalf,50)],[{text:P.b.keep,data:`keep:${w.symbol}`}]]}:{text:X+P.untraded,buttons:[$(m)]}}function Ue(m){const w=g(m),C=m.alerts??[],{stopLossPct:P,takeProfitPct:_}=m.rules;return{text:w.alerts(C.map(V=>w.alertLine(i(m,V.symbol),V.when,V.price)),P,_),buttons:[...Ea(C.map(V=>({text:`✕ ${w.alertShort(i(m,V.symbol),V.when,V.price)}`,data:`alert:del:${V.id}`}))),[{text:w.b.newAlert,data:"pick:alert"}],...P===null&&_===null?[]:[[{text:w.b.lines,data:"rules"}]],$(m)]}}async function me(m,w){const C=g(m),P=await ne(w.symbol),_=i(m,w.symbol);if(P===void 0)return{text:N(m,w.symbol),buttons:[[{text:C.b.again,data:`alert:c:${w.symbol}`}],$(m)]};const V=le=>({text:`${le>0?"+":"−"}${Math.abs(le)}%`,data:`alert:p:${w.symbol}:${le}`});return{text:C.pickAlertLine(_,P),buttons:[[-20,-10,-5].map(V),[5,10,20].map(V),[{text:C.b.back,data:"pick:alert"}]],asks:{purpose:"alert",token:w}}}function je({price:m,pct:w,when:C,move:P},_){const V=C==="below"?-1:1;return m===void 0?_*(1+V*w/100):P&&m<_/2?_+V*m:m}const c=(m,w)=>m>w*no||m<w/no;async function p(m,w,C=!1,P=g(m).alertHead){const _=g(m),{token:V}=w,le=i(m,V.symbol);if((m.alerts??[]).length>=ti)return{text:_.tooManyAlerts,buttons:[[{text:_.b.alerts,data:"alerts"}]]};const X=await ne(V.symbol);if(X===void 0)return{text:N(m,V.symbol),buttons:[[{text:_.b.again,data:`alert:c:${V.symbol}`}],$(m)]};const ue=je(w,X);if(!(ue>0))return{text:_.noAmount,buttons:[$(m)]};const he=w.when??(ue>=X?"above":"below");if(he==="above"?X>=ue:X<=ue)return{text:_.alertPassed(le,X),buttons:T(m,V.symbol)};if(!C&&c(ue,X))return{text:_.alertFar(le,ue,X),buttons:[[{text:_.b.yes,data:`alert:x:${V.symbol}:${ue}`,style:"primary"},{text:_.b.no,data:`alert:c:${V.symbol}`}]]};const xe=w.price===void 0?.005:1e-9,Ce=m.alerts?.find(Ee=>Ee.symbol===V.symbol&&Ee.when===he&&Math.abs(Ee.price/ue-1)<xe),Se=Ce??{id:Xn(),symbol:V.symbol,when:he,price:ue,from:X,setAt:r()};return Ce||x.update(m.id,Ee=>Ee.alerts=[...Ee.alerts??[],Se]),{text:P+_.alertSet(_.alertLine(le,he,Se.price),X,(Se.price/X-1)*100)+(w.odd?_.oddWords(w.odd):""),buttons:[[{text:_.b.alerts,data:"alerts"},{text:_.b.menu,data:"menu"}]]}}async function h(m,w){const C=await ne(w.token.symbol);if(w.side==="buy"&&C!==void 0&&w.price!==void 0&&!w.when&&c(w.price,C))return{guess:{kind:"buy",token:w.token,spend:String(w.price)}};const P=await p(m,w,!1,"");return{...P,text:`${g(m).notAlone}

${P.text}`}}function T(m,w){const{b:C}=g(m);if(!S(w))return[$(m)];const P=[m,m.practice].some(_=>_?.positions.some(V=>V.symbol===w));return[[{text:C.buy,data:`buy:c:${w}`},...P?[{text:C.sell,data:`sell:c:${w}`}]:[]]]}function U(m,w,C){const P=g(m);return{text:P.alertHit(i(m,w.symbol),w.price,C,(C/w.from-1)*100)+(S(w.symbol)?"":P.untraded),buttons:T(m,w.symbol)}}function z(m,w){x.update(m.id,C=>{C.alerts=C.alerts?.filter(P=>P.id!==w),C.plans=C.plans?.filter(P=>P.id!==w)})}const q=(m,w)=>({nextAt:ts(w,A(m),r()),late:Math.floor(J()*lr)});function ie(m){const w=g(m),C=m.plans??[];return{text:w.plans(C.map(P=>`${w.planLine(i(m,P.symbol),P.amount,w.when(P))}${P.practice?" 🧪":""}`)),buttons:[...C.map(P=>[{text:`✕ ${w.planShort(i(m,P.symbol),P.amount,P)}`,data:`plan:del:${P.id}`}]),[{text:w.b.newPlan,data:"pick:plan"}],$(m)]}}function de(m,w,C,P,_){return C?P?ce(m,w,Number(C),P,_):We(m,w,C,_):ve(m,w,P,_)}function ve(m,w,C,P){const _=g(m),V=cn.filter(le=>le<=(m.rules.maxPerTrade??1/0));return{text:a(m,P)+_.pickPlanAmount(i(m,w.symbol)),buttons:[V.map(le=>({text:`${le} ${ae}`,data:ot(w.symbol,le,C,I(P))})),[{text:_.b.back,data:"pick:plan"}]],asks:{purpose:"plan",token:w,...C&&{time:C}}}}function $e(m,w){const C=new Date(`${pr(A(m),r())}T00:00:00Z`);return{every:w,hour:9,minute:0,...w==="week"?{weekday:C.getUTCDay()}:w==="month"?{monthday:Math.min(28,C.getUTCDate())}:{}}}function We(m,w,C,P){const _=g(m),V=le=>{const X=$e(m,le),ue=_.when(X);return[{text:ue[0].toUpperCase()+ue.slice(1),data:ot(w.symbol,C,X,I(P))}]};return{text:a(m,P)+_.pickPlanEvery(i(m,w.symbol),Number(C)),buttons:[V("day"),V("week"),V("month"),[{text:_.b.back,data:ot(w.symbol,void 0,void 0,I(P))}]],asks:{purpose:"plan",token:w,spend:C}}}function ce(m,w,C,P,_){const V=g(m);if(!(C>0))return{text:V.noAmount,buttons:[$(m)]};const{every:le,hour:X,minute:ue,weekday:he,monthday:xe}=P,Ce=(m.plans??[]).find(Te=>Te.symbol===w.symbol&&Te.amount===C&&Te.every===le&&Te.hour===X&&Te.minute===ue&&Te.weekday===he&&Te.monthday===xe&&Te.practice===!0===_);if(Ce)return Ne(m,Ce);if((m.plans??[]).length>=ni)return{text:V.tooManyPlans,buttons:[[{text:V.b.plans,data:"plans"}]]};const{maxPerTrade:Se}=m.rules;if(Se!==null&&C>Se){const Te=Dt(Se,!1,!0);return{text:a(m,_)+V.noPlan+V.overTrade(Se,C),buttons:[...Te>=1?[[{text:V.planFor(Te),data:ot(w.symbol,Te,P,I(_))}]]:[],[{text:V.b.changeLimit,data:"rules"},...$(m)]]}}const Ee={id:Xn(),symbol:w.symbol,amount:C,every:le,hour:X,minute:ue,weekday:he,monthday:xe,...q(m,P),..._?{practice:_}:{}};return x.update(m.id,Te=>Te.plans=[...Te.plans??[],Ee]),Ne(m,Ee)}function Ne(m,w){const C=g(m),P=u(m);return{text:a(m,w.practice===!0)+C.planSet(C.planLine(i(m,w.symbol),w.amount,C.when(w)),E(m,w.nextAt),P&&La(w.nextAt,P,d(m)),P||!b("")?"":C.countInUtc),buttons:[[{text:C.b.plans,data:"plans"},{text:C.b.menu,data:"menu"}]]}}function lt(m,w){const C=g(m);return{text:a(m,w.practice===!0)+C.planMissed(C.planLine(i(m,w.symbol),w.amount,C.when(w)),E(m,w.nextAt)),buttons:[[{text:C.b.plans,data:"plans"}]],quiet:!0}}function ut(m,w,C){const P=g(m),_=w.practice===!0,V={text:P.b.stopPlan,data:`plan:del:${w.id}:x`};if(!S(w.symbol))return{text:a(m,_)+P.planUntraded(P.planLine(i(m,w.symbol),w.amount,P.when(w))),buttons:[[V]]};const le=b(`?plan=${w.id}${_?"&practice=1":""}`);return{text:a(m,_)+P.planDue(i(m,w.symbol),w.amount,P.when(w),C),buttons:[[le?{text:P.b.approveOnPhone,webApp:le,style:"success"}:{text:P.b.buyNow,data:`plan:go:${w.id}`,style:"success"}],[{text:P.b.skip,data:`plan:skip:${w.id}`},V]]}}async function Fs(m,w){const C=g(m),P=m.plans?.find(X=>X.id===w),_=S(P?.symbol);if(!P||!_||!(P.practice?m.practice:l(m)))return{reply:v(m,P?.symbol)};const V=P.order===void 0?void 0:x.order(P.order);if(V&&V.createdAt>=(P.askedAt??0)){if(V.status==="pending"&&r()<=V.expiresAt)return{order:V,reply:t(m,V)};if(n(V))return{reply:{text:C.planGoing,buttons:[$(m)]}};const X={text:C.b.onceMore,data:`buy:a:${P.symbol}:${P.amount}:${I(P.practice===!0)}`};if(V.status==="filled")return{reply:{text:a(m,P.practice===!0)+C.planDone(E(m,V.createdAt)),buttons:[[X],$(m)]}}}const le=await o(m,_,P.amount,P.practice===!0);return le.order&&x.update(m.id,()=>P.order=le.order.id),le}const Wt=new Map;function Rs(m,w=""){const C=`${m.id}:${w}`,P=Wt.get(C)??Fs(m,w).finally(()=>Wt.delete(C));return Wt.set(C,P),P}return{tick:M,moments:we,alerts:Ue,pickAlertLine:me,setAlert:p,instead:h,drop:z,plans:ie,planNext:de,offerPlan:Rs}}const Qt=10*6e4,oo=864e5,ai=10;function ri(e){const{words:t,known:n}=Ct(e);return e.length<=300&&!/\S{31}/.test(e)&&n<t*.8}class ii{desk;choose;menus;orders;look;standing;phone;chain;asked;pieces;unread;helper;constructor(t){this.desk=zr(t),this.helper={one:new to(15,oo,this.desk.clock),all:new to(500,oo,this.desk.clock)},this.asked=new Vt(Qt,this.desk.clock),this.pieces=new Vt(Qt,this.desk.clock),this.unread=new Vt(Qt,this.desk.clock),t.store.whenLeaving(o=>[this.asked,this.pieces,this.unread].forEach(s=>s.drop(o))),this.choose=Hr(this.desk),this.menus=Xr(this.desk,this.choose),this.look=Vr(this.desk),this.orders=Fr(this.desk,this.look.ahead),this.standing=si(this.desk,this.orders,this.look.betterMoment);const n=Pr(this.desk);this.phone=Jr(this.desk,this.orders,n),this.chain=Nr(this.desk,this.orders,n)}hasAccount=t=>this.desk.hasAccount(t);practising=t=>this.desk.practising(t);see(t,n,o=""){const s=this.desk.store.meet(t);(!s.lang||s.blocked)&&this.desk.store.update(t,a=>{a.lang??=dr(n),a.blocked=void 0}),this.setZone(t,o)}setZone(t,n){const o=this.desk.store.user(t);n.length>60||o.tz===n||!hr(n)||this.desk.store.update(t,s=>{s.tz=n;const a=this.desk.clock();for(const r of s.plans??[])r.nextAt>a&&(r.nextAt=ts(r,n,a))})}setLang(t,n){this.menus.setLang(t,n)}async onStart(t,n=""){const o=this.desk.store.meet(t);return this.asking(o,[n==="practice"&&!this.desk.practising(o)?this.menus.startPractice(o):this.home(o)])}async onText(t,n,o=0){const s=this.desk.store.meet(t),a=Wa(n);if(a)return this.asking(s,[this.menus.secretSeen(s,a)]);const r=zn(this.desk.chain,n,this.questionTo(s)),i=this.inPieces(s.id,n,r,o);return i?this.asking(s,[this.menus.secretSeen(s,"words",i)]):this.asking(s,await this.askHelper(s,n,r)??await this.answer(s,n,r))}inPieces(t,n,o,s){const{words:a,known:r}=Ct(n);if(r<a&&this.pieces.drop(t),r<a||a===0)return;const i=o.kind==="unknown",l=this.pieces.of(t)??{words:0,messages:[]},u=l.words+(i?a:0),d=i&&u>=ai;return this.pieces.note(t,{words:u,messages:d?[]:[...l.messages,s]}),d?l.messages:void 0}home=t=>this.desk.ready(t)?this.menus.menu(t):this.menus.welcome(t);asking(t,n){const o=n.at(-1)?.asks;return o?this.asked.note(t.id,{question:o,practice:this.desk.practising(t)}):this.asked.drop(t.id),n}questionTo(t){const n=this.asked.of(t.id);return n?.practice===this.desk.practising(t)?n.question:void 0}async askHelper(t,n,o){const{understand:s}=this.desk.o;if(!(o.kind==="unknown"&&(o.reason==="unclear"||o.reason==="no-token"))||!s||t.askClaude===!1||!this.desk.ready(t)||!ri(n))return;if(!t.askClaude)return this.unread.note(t.id,n),[this.menus.offerClaude(t,(await this.answer(t,n,o))[0])];if(!this.helper.one.take(t.id)||!this.helper.all.take("all"))return;const r=await s(n).catch(()=>null);if(r?.kind==="buy"||r?.kind==="sell")return[this.choose.confirm(t,r,[],!0)];const i=this.desk.words(t);return(await this.answer(t,n,r??o)).map(l=>({...l,text:l.text+(r?i.readByClaude:i.claudeToo)}))}async setClaude(t,n){const o=n==="now"?this.unread.of(t.id):void 0;if(this.unread.drop(t.id),this.desk.store.update(t.id,a=>a.askClaude=n!=="off"),!o)return this.menus.claudeSet(t,n);const s=zn(this.desk.chain,o);return(await this.askHelper(t,o,s)??await this.answer(t,o,s))[0]}async answer(t,n,o){const s=this.desk.words(t);switch(o.kind){case"menu":return[this.home(t)];case"thanks":return[{text:s.thanks}];case"help":return[this.menus.help(t)];case"tokens":return[this.choose.list(t)];case"practice":return[this.menus.startPractice(t)];case"forget":return[this.menus.askForget(t)];case"language":return[this.menus.changeLang(t,/한국어|한글|korean/i.test(n)?"ko":/english|영어/i.test(n)?"en":void 0)];case"unknown":{const{words:a,known:r}=Ct(n);if(o.reason==="unclear"&&a>=3&&r===a)return[this.menus.maybeWords(t)];break}}if(!this.desk.ready(t))return[this.menus.welcome(t,s.noAccount)];switch(o.kind){case"buy":case"sell":case"plan":return[await this.next(t,{...o,purpose:o.kind})];case"pick":return[await this.next(t,o)];case"unsure":return[this.choose.confirm(t,o.guess,o.odd)];case"alert":return[await this.standing.setAlert(t,o)];case"when":{const a=await this.standing.instead(t,o);return["guess"in a?this.choose.confirm(t,a.guess,o.odd??[]):a]}case"cancel":return this.orders.cancelOpen(t,o.token?.symbol);case"leave":return[this.desk.practising(t)&&this.desk.mode==="live"?this.menus.leavePractice(t):this.menus.menu(t)];case"balance":return[await this.menus.balance(t)];case"eye":return[this.look.eye(t)];case"deposit":return[this.menus.deposit(t)];case"withdraw":return[this.menus.withdraw(t)];case"rules":return[this.menus.settings(t)];case"alerts":return[this.standing.alerts(t)];case"plans":return[this.standing.plans(t)];case"unknown":return[this.menus.unknown(t,o.reason,o.word)]}}async next(t,n,o=this.desk.practising(t)){const{purpose:s,token:a,spend:r,fraction:i}=n;switch(s){case"buy":return a?r?(await this.orders.makeBuy(t,a,Number(r),o)).reply:this.choose.pickAmount(t,a):this.choose.pickCoin(t,{...n,purpose:s});case"sell":{const l=this.desk.money(t,o).positions,u=a??(i&&l.length===1?this.desk.tokenOf(l[0].symbol):void 0);return u?i?(await this.orders.makeSell(t,u,i,o)).reply:this.choose.pickShare(t,u):this.choose.pickHolding(t,i)}case"alert":return a?this.standing.pickAlertLine(t,a):this.choose.pickCoin(t,{...n,purpose:s});case"plan":return a?this.standing.planNext(t,a,r,n.time,o):this.choose.pickCoin(t,{...n,purpose:s})}}async onButton(t,n){const o=this.desk.store.meet(t),s=n.startsWith(Le),a=await this.press(o,s?n.slice(Le.length):n);return this.asking(o,[{...a,...!s&&{edit:!0}}])}async press(t,n){const o=this.desk.words(t),[s,a,r,i,l,u]=n.split(":");switch(s){case"menu":return this.desk.ready(t)?this.menus.menu(t):this.menus.welcome(t);case"lang":return this.menus.changeLang(t,a==="ko"||a==="en"?a:void 0);case"practice":return a==="off"?this.menus.leavePractice(t):a==="top"?this.menus.addPretendMoney(t):this.menus.startPractice(t);case"help":return this.menus.help(t);case"tokens":return this.choose.list(t);case"forget":return a==="yes"?this.menus.forget(t):this.menus.askForget(t);case"claude":if(this.desk.o.understand)return this.setClaude(t,a);break;case"wasme":return this.menus.wasMe(t);case"notme":return this.menus.notMe(t)}if(!this.desk.ready(t))return this.menus.welcome(t,o.noAccount);const d=this.desk.tokenOf(r),v=Number(i)>0?i:void 0,I=E=>E==="p"&&t.practice?!0:E==="r"&&this.desk.hasAccount(t)?!1:void 0;switch(s){case"more":return this.menus.more(t);case"bal":return this.menus.balance(t);case"eye":return this.look.eye(t);case"wait":return this.waitForCrowd(t.id,a);case"unwait":return this.look.stopWaiting(t);case"search":return this.look.searched(t);case"dep":return this.menus.deposit(t);case"wd":return this.menus.withdraw(t);case"pick":if(a==="buy"||a==="alert"||a==="plan")return this.choose.pickCoin(t,{purpose:a,shelf:r,spend:v,time:Jn(l)});break;case"buy":{const E=I(l);if(!a||a==="c"&&d)return this.next(t,{purpose:"buy",token:d});if(a==="a"&&d&&v&&E!==void 0)return this.next(t,{purpose:"buy",token:d,spend:v},E);break}case"sell":{const E=I(l);if(!a||a==="c"&&d)return this.next(t,{purpose:"sell",token:d});if(a==="f"&&d&&Number(v)<=100&&E!==void 0)return this.next(t,{purpose:"sell",token:d,fraction:Number(v)/100},E);break}case"drop":return{text:o.cancelled,buttons:[[{text:o.b.menu,data:"menu"}]]};case"keep":{const E=this.desk.tokenOf(a);if(E)return{text:o.kept(this.desk.coin(t,E.symbol)),buttons:[this.desk.toMenu(t)]};break}case"alerts":return this.standing.alerts(t);case"alert":if(a==="c"&&d)return this.next(t,{purpose:"alert",token:d});if(a==="p"&&d&&Number(i))return this.standing.setAlert(t,{token:d,pct:Math.abs(Number(i)),when:Number(i)>0?"above":"below"});if(a==="x"&&d&&v)return this.standing.setAlert(t,{token:d,price:Number(v)},!0);if(a==="del")return this.standing.drop(t,r),this.standing.alerts(t);break;case"plans":return this.standing.plans(t);case"plan":if(a==="s"&&d){const E=I(u);if(E!==void 0)return this.next(t,{purpose:"plan",token:d,spend:v,time:Jn(l)},E)}if(a==="go")return(await this.standing.offerPlan(t,r)).reply;if(a==="skip")return{text:o.planSkipped,buttons:[this.desk.toMenu(t)]};if(a==="del")return this.standing.drop(t,r),i?{text:o.planStopped,buttons:[this.desk.toMenu(t)]}:this.standing.plans(t);break;case"rules":return this.menus.settings(t);case"rule":return this.menus.ruleChoices(t,a);case"set":if(this.menus.setRule(t,a,r==="off"?null:Number(r)))return this.menus.settings(t,o.ruleSet);break;case"cover":return this.menus.setCover(t,a!=="off"),this.menus.settings(t,o.ruleSet);case"ok":return(await this.orders.approvePractice(t.id,a)).reply;case"no":return this.orders.cancel(t,a);case"less":return(await this.orders.sellLess(t,a)).reply}return this.desk.leadsNowhere(t,r)}practice(t,n){const o=this.desk.store.user(t);n==="off"?this.menus.leavePractice(o):n==="top"?this.menus.addPretendMoney(o):this.menus.startPractice(o)}async offer(t,n){const o=this.desk.store.user(t);return(n.practice===!0?!o.practice:!this.desk.hasAccount(o))?{reply:{text:this.desk.words(o).noAccount}}:n.plan?this.standing.offerPlan(o,n.plan):n.less?this.orders.sellLess(o,n.less):this.orders.offerSale(o,n)}waitForCrowd(t,n){const o=this.desk.store.user(t);return n&&this.orders.cancel(o,n),this.look.waitForCrowd(o)}stopWatching=t=>this.menus.stopWatching(this.desk.store.user(t));dropPlanned=(t,n)=>this.standing.drop(this.desk.store.user(t),n);setRule=(t,n,o)=>this.menus.setRule(this.desk.store.user(t),n,o);setCover=(t,n)=>this.menus.setCover(this.desk.store.user(t),n);openOrder=(t,n)=>this.orders.openOrder(t,n);approvePractice=(t,n)=>this.orders.approvePractice(t,n);overLimit(t,n,o){const s=this.desk.store.user(t);return o?s.practice&&this.orders.overLimit(s,n,!0):this.orders.overLimit(s,n,!1)}practiceTrade=(t,n,o,s)=>this.orders.practiceTrade(t,n,o,s);practiceSend=(t,n,o,s)=>this.orders.practiceSend(t,n,o,s);onAccount=(t,n,o)=>this.phone.onAccount(t,n,o);isWatched=(t,n)=>this.phone.isWatched(t,n);takeOrder=(t,n,o)=>this.phone.takeOrder(t,n,o);giveBack=(t,n,o)=>this.phone.giveBack(t,n,o);onOrder=(t,n,o)=>this.phone.onOrder(t,n,o);onStep=(t,n)=>this.phone.onStep(t,n);search=t=>this.look.search(this.desk.store.user(t));coins=()=>Gs(this.desk.chain);marks=()=>this.desk.o.crowd?.marks??[];onBalances=(t,n,o)=>this.chain.onBalances(t,n,o);onDepositWaiting=(t,n)=>this.chain.onDepositWaiting(t,n);lacks=(t,n)=>this.chain.lacks(t,n);tick=()=>this.standing.tick();moments=()=>this.standing.moments();totals(){const t=this.desk.store.users();return{accounts:t.filter(this.desk.hasAccount).length,trades:this.desk.store.counted("trades"),practising:t.filter(n=>n.practice).length,practiceTrades:this.desk.store.counted("practiceTrades")}}}const Xt=5*6e4,so=e=>Number.isFinite(e)?e:void 0,ao=1.5,ro=(e,t)=>e>t*ao||t>e*ao;class ci{constructor(t,n=(a,r)=>fetch(a,r),o=2e4,s=Date.now){this.chain=t,this.fetchFn=n,this.maxAgeMs=o,this.now=s}cache=new Map;doubted=new Map;readAt=-1/0;troubledSince;gaps=new Map;reading;async prices(t){return Object.fromEntries(Object.entries(await this.market(t)).map(([n,o])=>[n,o.price]))}noneSince(t){return this.gaps.get(t)}age(t){return Math.abs(this.now()-t)}async market(t){t.length&&this.age(this.readAt)>this.maxAgeMs&&await(this.reading??=this.readAll().finally(()=>this.reading=void 0));const n={};for(const o of t){const s=this.cache.get(o);s&&this.age(s.at)<=Xt&&(n[o]={price:s.price,day:s.day,hour:s.hour})}return n}async readAll(){const t=Array.from({length:Math.ceil(this.chain.tokens.length/30)},(s,a)=>this.chain.tokens.slice(a*30,a*30+30)),n=await Promise.all(t.map(s=>this.read(s).catch(()=>{}))),o=this.now();n.every(s=>s!==void 0)&&n.some(Boolean)?(this.readAt=o,this.troubledSince=void 0):this.troubledSince??=o;for(const{symbol:s}of this.chain.tokens){const a=this.cache.get(s)?.at;a!==void 0&&this.age(a)<=Xt?this.gaps.delete(s):this.gaps.has(s)||this.gaps.set(s,a??o)}}async read(t){const n=await So(8e3,async a=>{const r=await this.fetchFn(`https://api.dexscreener.com/tokens/v1/bsc/${t.map(i=>i.address).join(",")}`,{signal:a});return r.ok?await r.json():void 0});if(!Array.isArray(n))return;const o=new Map;for(const a of n){const r=String(a?.baseToken?.address).toLowerCase(),i=Number(a?.priceUsd),l=Number(a?.liquidity?.usd)||0;i>0&&i<1/0&&l>=(o.get(r)?.liquidity??0)&&o.set(r,{price:i,liquidity:l,day:so(a?.priceChange?.h24),hour:so(a?.priceChange?.h1)})}const s=t.flatMap(a=>{const r=o.get(a.address.toLowerCase());return r?[{symbol:a.symbol,m:r}]:[]});for(const{symbol:a,m:r}of s)this.believes(a,r.price)&&this.cache.set(a,{price:r.price,day:r.day,hour:r.hour,at:this.now()});return s.length}believes(t,n){const o=this.cache.get(t),s=this.doubted.get(t);return o!==void 0&&this.age(o.at)<=Xt&&ro(n,o.price)&&(s===void 0||ro(n,s))?(this.doubted.set(t,n),!1):(this.doubted.delete(t),!0)}}const di={USDT:1,USDC:1,USD1:1,USDe:1,WBNB:880,ETH:3900,XAN:.031,XAUM:4180,LINK:21.4,UNI:9.8,AAVE:265,WLFI:.19,PEPE:94e-7,FLOKI:71e-6,BABYDOGE:12e-10,CHEEMS:11e-7,$BANANA:.0062,MUBARAK:.027,TUT:.019,BROCCOLI:.024,哈基米:.0432,龙虾:.0118,币安人生:.152,QQQB:612,SPCXB:418,SPYB:688,CRCLB:121,MUB:141,TSLAB:402,NVDAB:188,SNDKB:96,MSTRB:334,GMEB:27.6,AAPLB:266,BNCB:14.2};class li{table;constructor(t=di){this.table={...t}}set(t,n){this.table[t]=n}async prices(t){const n={};for(const o of t)this.table[o]!==void 0&&(n[o]=this.table[o]);return n}}const ui={success:"go",primary:"next",danger:"alarm",plain:""},hi=/(<blockquote(?: expandable)?>[\s\S]*?<\/blockquote>)/,pi=/(<\/?(?:b|i|tg-spoiler)>|<\/?tg-time[^>]*>|<code>[\s\S]*?<\/code>)/,pn=e=>e.replace(/^<[^>]*>|<\/[^>]*>$/g,""),Zt=(e,t)=>e.replace(/&(?!(?:amp|lt|gt|#\d+);)/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/%(?=\p{L})/gu,"%⁠").replace(/█+/g,n=>Lt(t.hidden,n.length*.62));function wt(e,t,n){const o=s=>{if(s==="<tg-spoiler>")return`<button type="button" class="veil" aria-label="${R(t.covered)}"><span>`;if(s==="</tg-spoiler>")return"</span></button>";if(/^<\/?tg-time/.test(s))return"";if(/^<\/?[bi]>$/.test(s))return s;if(!s.startsWith("<code>"))return Zt(s,t);const a=pn(s);return n?`<button type="button" class="say" data-say="${R(ma(a))}">${Zt(a,t)}</button>`:`<code>${Zt(a,t)}</code>`};return e.split(pi).map(o).join("")}const mi=(e,t)=>`<div class="paper s draw">${e.split(`
`).map(n=>n.split(/ {2,}|: /)).map(([n,...o])=>Ge(wt(n,t,!1),wt(o.join(" "),t,!1))).join("")}</div>`;function fi(e,t){const[n,...o]=e.split(`
`);return`<details class="fold"><summary><span class="t">${wt(n,t,!1)}</span></summary><span class="t">${wt(o.join(`
`),t,!1)}</span></details>`}const hs=(e,t,n=!1)=>e.split(hi).map(o=>{if(o.startsWith("<blockquote>"))return mi(pn(o),t);if(o.startsWith("<blockquote"))return fi(pn(o),t);const s=o.replace(/^\n+|\n+$/g,"");return s.trim()?`<span class="t">${wt(s,t,n)}</span>`:""}).join("");function ps(e){const t=e.contains(document.activeElement);e.querySelectorAll(".veil").forEach((n,o)=>{const s=document.createElement("span");s.className="seen",s.append(...n.firstElementChild.childNodes),n.replaceWith(s),!(o||!t)&&(s.tabIndex=-1,s.focus({preventScroll:!0}))})}const bi={title:"AnomaEASY: everyone sees the trade, not who made it",about:"A Telegram bot that trades on BNB Chain inside AnomaPay, a private payment system. The public record shows what was traded, how much and when, never who did it. Try the real bot on this page with pretend money.",otherLang:"한국어",langLabel:"Change language",menu:"Menu",nav:{seen:"What others see",how:"How it works",limits:"What it cannot hide"},source:"Source code",wallet:{have:"Your wallet is in this browser.",open:"Open it"},paper:{cap:"BNB Chain public record",anyone:"anyone can read",time:"Time",paid:"Paid",got:"Got",trader:"Trader",hidden:"hidden",covered:"Covered. Press to see it."},eyes:{mine:"You see",others:"Others see"},key:{mine:"Yours",naked:"Exposed",glass:"Hidden"},film:{name:"The film about AnomaEASY",close:"Close",subtitles:{en:"English",ko:"Korean"}},hero:{one:"Everyone sees the trade.",two:["Not ","who"," made it."],sub:"A Telegram bot for memecoins, stock tokens and coins on BNB Chain. It trades inside AnomaPay, a private payment system, so your wallet address is on none of your trades.",telegram:"Open in Telegram",app:"Open the app",film:"Watch the film",length:"2:16",soon:"The Telegram bot is not live yet. You can try the real bot in the chat on this page, and the app works without it.",out:"This is what the public record says",outYours:"You just traded. With real money, the public record would say this",outNote:"An ordinary bot writes your wallet address where this one covers it.",example:"example",now:"just now",own:"Your chat and balance: not on the public record",shut:"Strangers see nothing of this side",real:"This is the bot’s real code, running inside this page."},chat:{label:"Try the bot",prices:{none:"pretend money",live:"live prices, pretend money",made:"example prices, pretend money"},madeUp:"The price source does not answer right now, so this page uses example prices.",again:"Start over",placeholder:"Type to the bot",send:"Send",typing:"The bot is typing",failed:"Something went wrong here. Please try that again.",first:["buy 10 PEPE","buy 25 Tesla","alert BNB +5%"],traded:["what others see","balance"],fallen:["what others see","buy 5 BNB every day at 9","limits"],fall:(e,t)=>`Make ${e} fall ${t}%`,fell:(e,t)=>`You made ${e} fall ${t}%, on this page only`},look:{head:"Now look yourself up",sub:"Anyone can look up any address on BNB Chain: no login, no permission, and you never find out who did. Try it with yours.",label:"Your wallet address",placeholder:"Your wallet address, 0x…",go:"Look it up",told:"When you press, a public server run by Alchemy gets this address and your IP address. It would be no different on any other site. This page keeps nothing.",odd:{words:"These look like the secret words of a wallet. Never paste them into a website. Nothing was sent, and the field is empty again.",key:"This is as long as a private key, or as the number of a transaction. Never paste a key into a website. Nothing was sent, and the field is empty again. An address is shorter: 0x and 40 characters.",nothing:"Paste an address first: 0x and 40 characters.",length:e=>`An address has 40 characters after 0x. This one has ${e}.`,name:"This page does not know names. Paste the address itself: 0x and 40 characters.",anomapay:"This is an AnomaPay address. It stands nowhere in the public record, so there is nothing to look up.",else:"This is not an address on BNB Chain. One of those is 0x and 40 characters."},example:{title:"An example",text:e=>`This is made up. ${e} and your own trade stands here.`,link:"Buy 10 PEPE in the chat"},own:{title:"Your practice trades",text:"You just made them in the chat above. With real money, this is what others would find."},found:{text:(e,t,n)=>`${[e&&`In use since ${e}.`,t&&(t==="1"?"It has sent one transaction.":t!=="0"&&`It has sent ${t} transactions.`)].filter(Boolean).join(" ")} This was read from BNB Chain just now. ${n}`.trim(),present:e=>`The server that knows the past does not answer right now, so this is only what lies there today. ${e}`,link:"See all of it on BscScan"},never:{title:"Nothing there yet",text:e=>`${e} has never been used on BNB Chain. Below is the example again.`},silent:{title:"No answer right now",text:e=>`No public server answers at the moment. The address can be seen by everyone all the same: ${e}. Below is the example again.`,link:"look on BscScan"},pot:{link:"No address at hand? Look up AnomaPay’s own.",title:"AnomaPay’s own address",text:(e,t)=>`The money of everybody who uses AnomaPay on BNB Chain lies at ${e}. This was read just now. ${t}`,whose:["Who owns how much now","Who made which trade"],openNote:"Everyone sees the sum, and every payment in and out.",note:"If you put money in, it lies there too, among all the rest. The public record does not say who owns which part of it."},anyone:"What anyone finds there",nowhere:"What is not written there",ordinary:"With an ordinary trading bot",here:"With AnomaEASY",in:"Money in",trades:"Trades",did:"Trades and payments",holds:"Holds now",result:"Profit or loss",worth:"Worth",into:(e="")=>`${e} into AnomaPay`.trim(),gone:e=>`${e} sent`,atLeast:e=>`at least ${e}`,more:e=>`and ${e} more`,none:"none found",ordinaryNote:"Whoever finds this address sees all of it, forever, and can copy each trade as it happens.",hereNote:"They see that money went into AnomaPay. The trades after that do not carry this address.",sameNote:"Had this been done inside AnomaPay, they would see that money went in. The trades after that would not carry this address.",copy:'Copying is automatic by now. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode’s public guide</a> builds a BNB Chain bot that repeats the purchases of any wallet you point it at.'},hide:{head:"How well hidden?<br>The bot tells you.",sub:"How well you are hidden varies. If you put money in and trade a minute later, a stranger can guess that it was you. Wait, and other users come in between, which makes it harder.",put:"You put in 100 USDT and trade",later:"later",amounts:["10 USDT","All of it"],waits:["1 minute","10 minutes","1 hour","6 hours","1 day","3 days","1 week"],wait:"How long you wait",amount:"How much you trade",ask:"Could a stranger tell that it was you?",dots:(e,t,n)=>e==="0"?"Nobody else leaves a hidden record in that time.":t<2?`Other users leave about ${e==="1"?"one hidden record":`${e} hidden records`} in that time, with a single deposit or payment. That is the other dot.`:`Other users leave about ${e} hidden records in that time, with some ${t} deposits, payments and trades. Each dot is ${n>1?`${n} of them`:"one of them"}.`,find:"Which one is you?",counted:(e,t,n)=>`Counted on BNB Chain just now: ${e} hidden records, ${t} from the last 24 hours, ${n} from the last 7 days.`,older:(e,t,n)=>`Counted on BNB Chain on December 22, 2026: ${e} hidden records, ${t} from 24 hours, ${n} from 7 days.`,rule:"This is the same rule the bot uses. It is a rule of thumb and can be wrong: it counts records, not people."},steps:{head:"From Start to your first trade",sub:"Five taps to a first practice trade. With real money it is seventeen, besides the steps at your exchange. Six of them are for writing down and checking your 24 words.",list:[["Open an account","One tap. No name, no email, no waiting. The key that moves money is made on your phone and stays there."],["Put in a little USDT","Send it to your own deposit address from an exchange or a wallet. The bot tells you when it is there, and one tap moves it in. The first time, that address also needs about a cent of BNB for the network fee."],["Order in the chat, approve in the app","Type “buy 10 PEPE” or tap a button. The app shows what you get, what it costs and what others will see. Money moves only when you press “Approve”."],["Check what others see","About a minute later the trade is done. One switch shows your account the way others see it."]],alt:["The first screen of the app, with the button that opens an account","The deposit screen","The approval screen, with the button that moves the money","The account as others see it, covered with black glass"]},who:{head:"The bot can look.<br>Only your phone can pay.",sub:"The bot’s server keeps view-only keys, so it can see your balance and warn you in time. The key that moves money is created on your phone and never leaves it.",cols:["What you have","What you trade","Who you are","Can spend it"],rows:[["You","all of it","all of it","only you know","Yes, by approving"],["The bot’s server","sees it, to warn you in time","sees it","your Telegram account","No"],["Telegram","only what the chat says","only what the chat says","your Telegram account","Not from its servers"],["AnomaPay’s servers","can add it up from your trades","see it, to hide who did it","no name, but your deposit address and IP address","No"],["Public servers the app asks","only what waits at your deposit address","the trade, not whose it is","your IP address, and one of them your deposit address","No"],["Everyone else","#","the trade, not whose it is","#","No"]],prove:"Do not take our word for it",proveSub:"<code>npm run prove:server</code> opens an account the way a phone does, takes everything the server was given, and tries to spend with it. It cannot.",cases:{head:"What happens to bots that can pay",list:[["$3 million",'drained from 11 users of <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a>, September 2024'],["$953,000",'drained from 48 wallets of <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> users, October 2026']],end:"If a bot can send your money, so can whoever breaks into it. Both promised to pay it back."}},first:{head:"It speaks first.<br>It never trades alone.",sub:"Prices move while you work and while you sleep. The bot watches, tells you, and waits for your answer.",note:"Three of its real messages, with example numbers. What tells of your coins comes covered, so nobody reads it on your lock screen. Tap to see it.",shelf:e=>`${e} things to trade`,shelfSub:"All paid in USDT, all inside AnomaPay. Tap one to try it in the chat.",memes:"Memecoins",stocks:"Stock tokens",coins:"Coins and gold"},limits:{head:"What it cannot hide",sub:"Better to hear it here than to find out later.",list:[["The trade itself","What was swapped, how much and when is in the public record. Only your address is missing."],["Money going in and out","Your deposit address and the address you send to are ordinary ones. Everyone can see them, and the amounts."],["A small crowd","AnomaPay on BNB Chain is young. In December 2026 other users made about fifteen deposits and payments a day there, and now and then a trade. The fewer they are, the easier a guess. That is why the bot counts them for you."],["AnomaPay’s own servers","They do the work that hides you. So they see each trade and payment with its amounts, know your deposit address, and can add up what you have. They get no name, and no key that moves money."],["The bot’s server","It can read your balance, and the app inside Telegram comes from it. Someone who breaks in cannot pay with what is there, but could show you a changed app the next time you open it."],["Telegram","It keeps chats with bots on its servers, so it could read your orders and the bot’s answers. Its app on your phone also keeps your key, so you trust it the way you trust the phone. If you use the app without the bot, neither Telegram nor the bot’s server sees anything. Then nobody warns you either."]]},ask:{head:"Questions",list:[["Did Anoma or Binance make this?","No. AnomaEASY is an independent, open-source project. It uses AnomaPay’s public servers and Anoma’s open-source toolkit. The stock tokens are Binance’s."],["What does it cost?","The bot takes nothing. AnomaPay charges a fee for carrying out a trade. It was about 0.03 USDT when we traded for real. The app shows the fee before you approve."],["How long does a trade take?","About a minute. That is how long AnomaPay needs to hide who did it, so this is not a tool for being first. You can close the app, and the bot tells you when it is done."],["What if I lose my phone?","Your 24 words bring everything back on a new one. Without the words nobody can do that: not the bot, and not us."],["What if the bot disappears?","Your money is in AnomaPay, not with the bot. The app works without it in any browser, and all of the code is public."],["Where does it work?","Wherever AnomaPay serves. It does not serve the United States, for example. Practice works everywhere."],["Should I use a lot of money?","No. This is new and nobody has audited it. A real deposit and a real trade have gone through, with very little money. Start like that."]]},end:{head:"Let them look.",sub:"The trade is there for everyone. Who made it is not.",unofficial:"Unofficial and open source, not made by Anoma, AnomaPay, Binance or Telegram. It takes no fee itself; AnomaPay does. For adults (18+) and personal use.",entry:"An entry to the BNB Chain Privacy Hackathon, AnomaPay track.",licence:"MIT licence"}},yi={title:"AnomaEASY: 거래는 보여도, 누군지는 안 보입니다",about:"거래한 사람을 가려 주는 결제 시스템 AnomaPay 안에서 거래하는 BNB Chain 텔레그램 봇입니다. 공개 기록에는 무엇을 얼마나 언제 거래했는지가 남고, 누가 했는지는 남지 않습니다. 이 페이지에서 가짜 돈으로 진짜 봇을 써 보세요.",otherLang:"English",langLabel:"언어 바꾸기",menu:"메뉴",nav:{seen:"남이 보는 것",how:"쓰는 순서",limits:"숨겨 주지 못하는 것"},source:"소스 코드",wallet:{have:"이 브라우저에 내 지갑이 있습니다.",open:"지갑 열기"},paper:{cap:"BNB Chain 공개 기록",anyone:"누구나 봄",time:"시각",paid:"낸 것",got:"받은 것",trader:"거래한 사람",hidden:"가려짐",covered:"가려짐. 누르면 보입니다."},eyes:{mine:"내가 보는 것",others:"남이 보는 것"},key:{mine:"내 것",naked:"드러난 것",glass:"가려진 것"},film:{name:"AnomaEASY 소개 영상",close:"닫기",subtitles:{en:"영어",ko:"한국어"}},hero:{one:"거래는 보여도,",two:["","누군지","는 안 보입니다."],sub:"BNB Chain의 밈코인, 주식 토큰, 코인을 사고파는 텔레그램 봇입니다. 거래한 사람을 가려 주는 결제 시스템 AnomaPay를 써서, 어느 거래에도 내 지갑 주소가 남지 않습니다.",telegram:"텔레그램에서 열기",app:"앱 열기",film:"영상 보기",length:"2분 16초",soon:"텔레그램 봇은 아직 열지 않았습니다. 이 페이지의 채팅창에서 진짜 봇을 써 볼 수 있고, 앱은 봇 없이도 쓸 수 있습니다.",out:"공개 기록에는 이렇게 남습니다",outYours:"방금 거래하셨습니다. 진짜 돈이었다면 공개 기록에 이렇게 남습니다",outNote:"보통 봇은 여기 가려진 자리에 내 지갑 주소를 적습니다.",example:"예시",now:"방금",own:"대화와 잔고는 공개 기록에 없습니다",shut:"이쪽은 남에게 보이지 않습니다",real:"진짜 봇 코드가 이 페이지 안에서 돌고 있습니다."},chat:{label:"봇 써 보기",prices:{none:"가짜 돈",live:"진짜 가격, 가짜 돈",made:"예시 가격, 가짜 돈"},madeUp:"지금 가격을 받아 오지 못해서, 이 페이지는 예시 가격을 씁니다.",again:"처음부터",placeholder:"봇에게 보내기",send:"보내기",typing:"봇이 쓰는 중",failed:"여기서 문제가 생겼습니다. 다시 한 번 해 주세요.",first:["페페 10달러 사","테슬라 25달러 사","비앤비 5% 오르면 알려줘"],traded:["남이 보는 것","잔고"],fallen:["남이 보는 것","매일 9시 비앤비 5달러 사줘","한도"],fall:(e,t)=>`${e} ${t}% 떨어뜨려 보기`,fell:(e,t)=>`${e} 가격을 ${t}% 떨어뜨렸습니다. 이 페이지에서만 그렇습니다`},look:{head:"이제 나를 찾아보세요",sub:"BNB Chain에서는 누구나 아무 주소나 찾아볼 수 있습니다. 로그인도 허락도 필요 없고, 누가 봤는지 나는 알 수 없습니다. 내 주소로 해 보세요.",label:"내 지갑 주소",placeholder:"내 지갑 주소, 0x…",go:"찾아보기",told:"누르면 Alchemy가 운영하는 공개 서버가 이 주소와 내 IP 주소를 받습니다. 다른 사이트에서 찾아봐도 마찬가지입니다. 이 페이지는 아무것도 저장하지 않습니다.",odd:{words:"지갑의 비밀 단어처럼 보입니다. 어떤 웹사이트에도 붙여 넣지 마세요. 아무 데도 보내지 않았고, 칸은 비웠습니다.",key:"지갑의 비밀 열쇠나 거래 번호와 길이가 같습니다. 열쇠는 어떤 웹사이트에도 붙여 넣지 마세요. 아무 데도 보내지 않았고, 칸은 비웠습니다. 주소는 더 짧습니다. 0x 뒤에 40자입니다.",nothing:"주소를 먼저 붙여 넣어 주세요. 0x 뒤에 40자입니다.",length:e=>`주소는 0x 뒤에 40자입니다. 지금은 ${e}자입니다.`,name:"이 페이지는 이름으로 찾지 못합니다. 주소를 그대로 붙여 넣어 주세요. 0x 뒤에 40자입니다.",anomapay:"AnomaPay 주소입니다. 공개 기록 어디에도 적히지 않으므로 찾을 것이 없습니다.",else:"BNB Chain 주소가 아닙니다. 주소는 0x 뒤에 40자입니다."},example:{title:"예시입니다",text:e=>`지어낸 거래입니다. ${e} 그 거래가 여기에 나옵니다.`,link:"채팅창에서 페페 10달러를 사 보세요"},own:{title:"방금 하신 연습 거래",text:"위 채팅창에서 하신 거래입니다. 진짜 돈이었다면 남이 이렇게 찾아냅니다."},found:{text:(e,t,n)=>`${[e&&`${e}부터 쓰인 주소입니다.`,t&&t!=="0"&&`이 주소가 직접 남긴 기록은 ${t}건입니다.`].filter(Boolean).join(" ")} 방금 BNB Chain에서 읽었습니다. ${n}`.trim(),present:e=>`지난 거래를 아는 서버가 지금 답하지 않습니다. 그래서 오늘 가진 것만 보여 드립니다. ${e}`,link:"BscScan에서 전부 보기"},never:{title:"아직 아무것도 없습니다",text:e=>`${e} 주소는 BNB Chain에서 쓰인 적이 없습니다. 아래는 다시 예시입니다.`},silent:{title:"지금은 답이 없습니다",text:e=>`공개 서버가 지금 답하지 않습니다. 그래도 이 주소는 누구나 볼 수 있습니다. ${e} 아래는 다시 예시입니다.`,link:"BscScan에서 보기"},pot:{link:"넣을 주소가 없으면 AnomaPay의 주소를 찾아보세요",title:"AnomaPay의 주소",text:(e,t)=>`BNB Chain에서 AnomaPay를 쓰는 모든 사람의 돈이 ${e} 주소에 있습니다. 방금 읽은 내용입니다. ${t}`,whose:["지금 누구 돈이 얼마인지","어느 거래를 누가 했는지"],openNote:"합계는 누구나 봅니다. 돈이 들어오고 나가는 것도 하나하나 보입니다.",note:"내가 넣은 돈도 여기에 다른 돈과 함께 있습니다. 그중 어느 만큼이 누구 것인지는 공개 기록에 적혀 있지 않습니다."},anyone:"누구나 여기서 찾아내는 것",nowhere:"여기에 적혀 있지 않은 것",ordinary:"보통 거래 봇을 썼다면",here:"AnomaEASY를 썼다면",in:"들어온 돈",trades:"거래",did:"거래와 송금",holds:"지금 가진 것",result:"손익",worth:"모두 합쳐",into:e=>e?`AnomaPay에 ${e} 넣음`:"AnomaPay에 넣음",gone:e=>`${e} 보냄`,atLeast:e=>`${e} 이상`,more:e=>`외 ${e}가지`,none:"찾은 것 없음",ordinaryNote:"이 주소를 찾은 사람은 전부를 계속 볼 수 있고, 거래할 때마다 따라 할 수 있습니다.",hereNote:"AnomaPay에 돈이 들어간 것까지는 보입니다. 그다음 거래에는 이 주소가 남지 않습니다.",sameNote:"같은 일을 AnomaPay 안에서 했다면, 돈이 들어간 것까지만 보입니다. 그다음 거래에는 이 주소가 남지 않습니다.",copy:'따라 사는 일은 이미 자동입니다. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode의 공개 안내서</a>대로 하면, 정해 둔 지갑이 사는 것을 그대로 따라 사는 BNB Chain 봇이 만들어집니다.'},hide:{head:"얼마나 잘 숨었는지도<br>봇이 말해 줍니다",sub:"얼마나 잘 숨는지는 그때그때 다릅니다. 돈을 넣고 1분 뒤에 거래하면 남이 나라고 짐작할 수 있습니다. 기다리면 그사이 다른 이용자들도 AnomaPay를 써서 짐작하기 어려워집니다.",put:"100 USDT를 넣고, 거래는",later:"뒤에",amounts:["10 USDT","전부"],waits:["1분","10분","1시간","6시간","하루","3일","일주일"],wait:"기다리는 시간",amount:"거래하는 금액",ask:"누가 했는지 남이 알 수 있을까요?",dots:(e,t,n)=>e==="0"?"그사이 숨은 기록을 남기는 다른 이용자가 없습니다.":t<2?`그사이 다른 이용자들이 숨은 기록을 ${e}개쯤 남깁니다. 입금이나 송금 한 건입니다. 나머지 점 하나가 그것입니다.`:`그사이 다른 이용자들이 숨은 기록을 ${e}개쯤 남깁니다. 입금, 송금, 거래를 합쳐 ${t}건쯤입니다. 점 하나가 그중 ${n>1?`${n}건`:"한 건"}입니다.`,find:"어느 것이 나일까요?",counted:(e,t,n)=>`방금 BNB Chain에서 센 숫자입니다. 숨은 기록 ${e}개, 그중 최근 24시간 ${t}개, 최근 7일 ${n}개.`,older:(e,t,n)=>`2026년 12월 22일에 BNB Chain에서 센 숫자입니다. 숨은 기록 ${e}개, 그중 24시간 ${t}개, 7일 ${n}개.`,rule:"봇도 같은 규칙을 씁니다. 사람 수가 아니라 기록 수를 센 어림짐작이라 틀릴 수 있습니다."},steps:{head:"시작부터 첫 거래까지",sub:"첫 연습 거래까지 다섯 번 누릅니다. 진짜 돈이면 거래소에서 누르는 것을 빼고 열일곱 번이고, 그중 여섯 번은 24개 단어를 적고 확인하는 데 씁니다.",list:[["계좌를 엽니다","한 번 누르면 됩니다. 이름도 이메일도 기다림도 없습니다. 돈을 움직이는 열쇠는 내 폰에서 만들어지고 거기에만 있습니다."],["USDT를 조금 넣습니다","거래소나 지갑에서 내 입금 주소로 보냅니다. 도착하면 봇이 알려 주고, 한 번 누르면 비공개 계좌로 옮겨집니다. 처음 한 번은 네트워크 수수료로 BNB도 1센트어치쯤 필요합니다."],["채팅에서 주문하고 앱에서 승인합니다","“페페 10달러 사”라고 보내거나 버튼을 누릅니다. 받을 것, 드는 돈, 남에게 보일 것이 앱에 나옵니다. 돈은 “승인”을 눌러야 움직입니다."],["남이 보는 것을 확인합니다","1분쯤 뒤 거래가 끝납니다. 스위치를 한 번 누르면 내 계좌가 남에게 보이는 모습 그대로 나옵니다."]],alt:["계좌 만들기 버튼이 있는 앱의 첫 화면","입금 화면","돈을 움직이는 버튼이 있는 승인 화면","검은 유리로 가려진, 남에게 보이는 내 계좌"]},who:{head:"봇은 볼 수만 있습니다.<br>돈은 내 폰만 움직입니다.",sub:"봇 서버에는 보기 전용 열쇠가 있습니다. 그래서 잔고를 보고 제때 알려 줄 수 있습니다. 돈을 움직이는 열쇠는 내 폰에서 만들어지고 밖으로 나가지 않습니다.",cols:["가진 것","거래 내용","내가 누구인지","돈을 쓸 수 있나"],rows:[["나","전부","전부","나만 압니다","예, 승인하면"],["봇 서버","제때 알리려고 봅니다","봅니다","내 텔레그램 계정","아니요"],["텔레그램","대화에 나온 만큼만","대화에 나온 만큼만","내 텔레그램 계정","서버에서는 못 씁니다"],["AnomaPay 서버","거래를 더하면 알 수 있습니다","누가 했는지 가리느라 봅니다","이름은 모르고, 입금 주소와 IP 주소는 압니다","아니요"],["앱이 물어보는 공개 서버","입금 주소에 와 있는 돈만","거래만, 누구 것인지는 모름","IP 주소, 그중 한 곳은 입금 주소도","아니요"],["그 밖의 모두","#","거래만, 누구 것인지는 모름","#","아니요"]],prove:"말로만 믿지 마세요",proveSub:"<code>npm run prove:server</code>는 폰이 하는 그대로 계좌를 열고, 서버가 받은 것을 전부 꺼내 그것으로 돈을 써 보려 합니다. 쓸 수 없습니다.",cases:{head:"돈을 보낼 수 있는 봇에 생긴 일",list:[["300만 달러",'2024년 9월, <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a> 이용자 11명에게서 빠져나감'],["95만 3천 달러",'2026년 10월, <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> 이용자의 지갑 48개에서 빠져나감']],end:"봇이 내 돈을 보낼 수 있으면, 그 봇을 해킹한 사람도 보낼 수 있습니다. 두 곳 모두 돌려주겠다고 했습니다."}},first:{head:"먼저 말을 걸지만,<br>혼자 거래하지는 않습니다",sub:"가격은 일할 때도 잘 때도 움직입니다. 봇은 지켜보다가 알려 주고, 대답을 기다립니다.",note:"봇이 실제로 보내는 메시지 세 개입니다. 숫자는 예시입니다. 내 코인에 대한 내용은 가려져서 옵니다. 그래서 잠긴 화면에서 남이 읽지 못합니다. 누르면 보입니다.",shelf:e=>`거래할 수 있는 것 ${e}가지`,shelfSub:"모두 AnomaPay 안에서 USDT로 사고팝니다. 누르면 채팅창에서 바로 해 볼 수 있습니다.",memes:"밈코인",stocks:"주식 토큰",coins:"코인과 금"},limits:{head:"숨겨 주지 못하는 것",sub:"나중에 알게 되는 것보다 여기서 듣는 편이 낫습니다.",list:[["거래 자체","무엇을 얼마나 언제 바꿨는지는 공개 기록에 남습니다. 빠지는 것은 내 주소뿐입니다."],["들어오고 나가는 돈","입금 주소와 돈을 보내는 주소는 보통 주소입니다. 주소도 금액도 누구나 볼 수 있습니다."],["아직 적은 사람 수","BNB Chain의 AnomaPay는 나온 지 얼마 안 됐습니다. 2026년 12월에 다른 이용자들이 한 일은 하루에 입금과 송금 열다섯 건쯤, 거래는 어쩌다 한 건입니다. 사람이 적을수록 짐작하기 쉽습니다. 그래서 봇이 대신 세어 줍니다."],["AnomaPay 서버","나를 가려 주는 일을 하는 곳입니다. 그래서 거래와 송금을 금액까지 하나하나 보고, 입금 주소를 알고, 가진 돈도 더해 볼 수 있습니다. 이름과 돈을 움직이는 열쇠는 받지 않습니다."],["봇 서버","내 잔고를 읽을 수 있고, 텔레그램 안의 앱도 여기서 옵니다. 누가 침입해도 거기 있는 것으로 돈을 보낼 수는 없지만, 다음에 열 때 가짜 앱을 보여 줄 수는 있습니다."],["텔레그램","봇과의 대화는 텔레그램 서버에 남으므로, 텔레그램은 내 주문과 봇의 대답을 볼 수 있습니다. 내 열쇠도 폰의 텔레그램 앱이 보관하니, 폰을 믿는 만큼 그 앱도 믿는 셈입니다. 봇 없이 앱만 쓰면 봇 서버도 텔레그램도 아무것도 못 봅니다. 대신 봇이 제때 알려 주지도 못합니다."]]},ask:{head:"자주 묻는 것",list:[["Anoma나 Binance가 만든 것인가요?","아닙니다. AnomaEASY는 비공식 오픈소스 프로젝트입니다. AnomaPay의 공개 서버와 Anoma의 오픈소스 도구를 씁니다. 주식 토큰은 Binance의 것입니다."],["비용은 얼마인가요?","봇은 아무것도 받지 않습니다. 거래를 처리하는 수수료를 AnomaPay가 받습니다. 진짜 돈으로 거래해 봤을 때 0.03 USDT쯤이었습니다. 승인하기 전에 앱이 수수료를 보여 줍니다."],["거래는 얼마나 걸리나요?","1분쯤 걸립니다. AnomaPay가 누가 했는지 가리는 데 걸리는 시간입니다. 그래서 남보다 먼저 사는 용도로는 맞지 않습니다. 앱을 닫아도 되고, 끝나면 봇이 알려 줍니다."],["폰을 잃어버리면요?","24개 단어가 있으면 새 폰에서 전부 되찾습니다. 단어가 없으면 봇도, 만든 사람도 되찾아 줄 수 없습니다."],["봇이 사라지면요?","돈은 봇이 아니라 AnomaPay 안에 있습니다. 앱은 봇 없이도 아무 브라우저에서나 되고, 코드는 전부 공개되어 있습니다."],["어디서 쓸 수 있나요?","AnomaPay가 서비스하는 곳에서 됩니다. 예를 들어 미국에서는 안 됩니다. 연습은 어디서나 됩니다."],["큰돈을 넣어도 되나요?","아니요. 새로 만든 것이고 보안 감사를 받지 않았습니다. 아주 적은 돈으로 진짜 입금과 진짜 거래까지는 해 봤습니다. 그 정도로 시작하세요."]]},end:{head:"볼 테면 보라고 하세요.",sub:"거래는 누구에게나 보입니다. 누군지는 안 보입니다.",unofficial:"비공식 오픈소스입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 봇이 받는 수수료는 없고, AnomaPay 수수료는 따로 있습니다. 만 18세 이상이 개인 용도로만 쓸 수 있습니다.",entry:"BNB Chain Privacy Hackathon, AnomaPay 트랙 출품작입니다.",licence:"MIT 라이선스"}},te={en:bi,ko:yi},mt=(e,t)=>{const n=qe(e.symbol,t);return _e(e.symbol)?`${n.name} (${n.short})`:`${e.symbol===ae?Ze(e.amount):kt(e.amount)} ${ye(n)}`},xt=(e,t)=>e.map(n=>mt(n,t)).join(" + "),ms=(e,t)=>{const n=e.split(" ");return`${[...n.slice(0,-1),""].join(" ")}<span class="whole">${n.at(-1)}${ze(t,15,2.6)}</span>`},fs=e=>`<span class="whole">${xn(e)}</span>`,Pn=(e,t)=>`<a href="https://bscscan.com/address/${e}" rel="noopener noreferrer" target="_blank">${ms(t,"out")}</a>`;function gt(e){const t=te[e].look,n=`0.0621 ${ye(qe("TSLAB",e))}`;return{title:t.example.title,text:t.example.text(`<button type="button" class="linky" id="tryit">${ms(t.example.link,"up")}</button>`),heads:[t.ordinary,t.here],rows:[{label:t.in,lines:[{text:"100 USDT"}],left:t.into("100 USDT")},{label:t.trades,lines:[{at:"18:42",text:"3 USDT → 742,500 PEPE"},{at:"09:15",text:`25 USDT → ${n}`}]},{label:t.holds,lines:["742,500 PEPE",n,"72 USDT"].map(o=>({text:o}))},{label:t.result,lines:[{text:"+4.2%"}]}],notes:[`<p>${t.ordinaryNote}</p><p class="small">${t.copy}</p>`,`<p>${t.hereNote}</p>`]}}const rt=4;function wi(e,t){const n=te[e].look,o=t.trades.length>rt?[{text:n.more(t.trades.length-rt)}]:[];return{...gt(e),title:n.own.title,text:n.own.text,rows:[{label:n.in,lines:[{text:`${t.came} USDT`}],left:n.into(`${t.came} USDT`)},{label:n.trades,lines:[...t.trades.slice(0,rt).map(s=>({at:s.at,text:`${mt(s.paid,e)} → ${mt(s.got,e)}`})),...o]},{label:n.holds,lines:t.holds.map(s=>({text:mt(s,e)}))},{label:n.result,lines:[{text:t.change}]}]}}const gi=()=>Intl.DateTimeFormat().resolvedOptions().timeZone,bs=(e,t,n)=>new Intl.DateTimeFormat(t==="ko"?"ko-KR":"en-US",n).format(e),io=(e,t)=>Date.now()-e<300*864e5?ln(e,gi(),t):bs(e,t,{year:"numeric",month:"short",day:"numeric"});function ys(e,t,n,o){const s=l=>(l.symbol===ae&&Object.keys(t).length?1:t[l.symbol]??0)*l.amount,a=[...e.holds].sort((l,u)=>s(u)-s(l)),r=a.reduce((l,u)=>l+s(u),0),i=a.slice(0,rt).map(l=>({text:mt(l,o)}));return a.length>rt&&i.push({text:n.more(a.length-rt)}),[{label:n.holds,lines:i.length?i:[{text:n.none}]},...r>=.01?[{label:n.worth,lines:[{text:n.atLeast(ko(r))}]}]:[]]}function $i(e,t,n,o){const s=te[e].look,{past:a,sent:r}=n,i=Pn(t,s.found.link),l=a?.since===void 0?void 0:bs(a.since,e,{year:"numeric",month:"long"}),u=(a?.came??[]).map(v=>({at:io(v.at,e),text:xt(v.got,e)})),d=(a?.did??[]).map(v=>({at:io(v.at,e),text:v.got.length?`${xt(v.paid,e)} → ${xt(v.got,e)}`:s.gone(xt(v.paid,e))}));return{title:xn(t),text:a?s.found.text(l,r?.toLocaleString("en-US"),i):s.found.present(i),heads:[s.anyone,s.here],rows:[...a?[{label:s.in,lines:u.length?u:[{text:s.none}],left:s.into()},{label:s.did,lines:d.length?d:[{text:s.none}]}]:[],...ys(n,o,s,e)],notes:[`<p>${s.ordinaryNote}</p><p class="small">${s.copy}</p>`,`<p>${s.sameNote}</p>`]}}function ki(e,t,n,o){const s=te[e].look;return{title:s.pot.title,text:s.pot.text(fs(t),Pn(t,s.found.link)),heads:[s.anyone,s.nowhere],rows:ys(n,o,s,e),instead:s.pot.whose,notes:[`<p>${s.pot.openNote}</p>`,`<p>${s.pot.note}</p>`]}}const ws=(e,t,n)=>({...gt(e),title:t,text:n}),vi=(e,t)=>ws(e,te[e].look.never.title,te[e].look.never.text(fs(t))),xi=(e,t)=>ws(e,te[e].look.silent.title,te[e].look.silent.text(Pn(t,te[e].look.silent.link)));function gs(e,t){const n=r=>Lt(te[e].paper.hidden,r),o=r=>r.map(i=>`<span class="open">${i.at?`<small>${R(i.at)}</small> `:""}${R(i.text)}</span>`).join(""),s=r=>n(Math.min(15,Math.max(4,...r.map(i=>Math.round((i.text.length+(i.at?.length??0)*.8)*.56))))),a=(r,i,l,u)=>`<div class="answer ${r}"><h3>${i}</h3><div class="paper${r==="naked"?" naked":""}">${l.join("")}</div><div class="notes-of">${u}</div></div>`;return a("naked",t.heads[0],t.rows.map(r=>Ge(r.label,o(r.lines))),t.notes[0])+a("hidden",t.heads[1],t.instead?.map(r=>Ge(r,n(8)))??t.rows.map(r=>Ge(r.label,r.left?`<span>${R(r.left)}</span>`:s(r.lines))),t.notes[1])}const $s=e=>`<h3>${e.title}</h3><p>${e.text}</p>`,Ai=e=>{const t=te[e].look,n=gt(e);return`
<section class="look night" id="seen">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <form class="find" id="find" role="search" autocomplete="off">
      <label class="field">${ze("search",26)}<input id="address" type="search" maxlength="600" enterkeyhint="search" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="${t.placeholder}" aria-label="${t.label}" aria-describedby="oops told"></label>
      <button class="pill" id="go">${t.go}</button>
    </form>
    <p class="oops gone" id="oops" role="alert"></p>
    <div class="under small"><p id="told">${t.told}</p><button type="button" class="linky" id="pot">${t.pot.link}</button></div>
    <div class="whose" id="whose" aria-live="polite">${$s(n)}</div>
    <div class="answers" id="answers" style="--n:${n.rows.length}">${gs(e,n)}</div>
  </div>
</section>`},Ye=wo(yo),mn="https://github.com/mycyi1994-hash/BinanceHACK",ft=(e,t)=>qe(e,t,Ye.tokens.find(n=>n.symbol===e)),ks=(e,t)=>`<div class="seg eyes" id="${t}" data-at="0">${[te[e].eyes.mine,te[e].eyes.others].map((n,o)=>`<button type="button" data-at="${o}" aria-pressed="${o===0}">${n}</button>`).join("")}</div>`,vs=(e,t)=>{const n=te[e].hero,o=`<a class="pill${t.on?" soft":""}" href="./app/">${n.app}</a>`;return`${t.on?`<a class="pill" href="${R(t.link)}">${n.telegram}</a>`:""}${o}<a class="pill soft film" href="${St}AnomaEASY.mp4">${ze("play",18)}${n.film}<small>${n.length}</small></a>`},St="./film/",Si=e=>{const t=te[e].film,n=o=>`<track kind="captions" srclang="${o}" label="${t.subtitles[o]}" src="${St}${o}.vtt"${o===e?" default":""}>`;return`<button type="button" class="round" aria-label="${t.close}">${ze("x",22)}</button><video controls playsinline poster="${St}poster.webp" src="${St}AnomaEASY.mp4">${n("en")}${n("ko")}</video>`},xs={time:"18:42:07",paid:"3 USDT",got:"742,500 PEPE"},Mn=(e,t)=>{const n=te[e].paper;return`<div class="paper draw"><div class="cap"><span>${n.cap}</span><span>${n.anyone}</span></div>${Ge(n.time,`${R(t.time)}<small>${R(t.note)}</small>`)}${Ge(n.paid,R(t.paid))}${Ge(n.got,R(t.got))}${Ge(n.trader,Lt(n.hidden))}</div>`},Ti=(e,t)=>{const n=te[e],[o,s,a]=n.hero.two,r=ft("PEPE",e).emoji;return`
<header class="hero">
  <div class="bar-top">
    <a class="name" href="./">${an(34)}<b>AnomaEASY</b></a>
    <nav id="links" popover>${["seen","how","limits"].map(i=>`<a href="#${i}">${n.nav[i]}</a>`).join("")}<a href="${mn}">${n.source}</a></nav>
    <button type="button" class="lang" id="lang" lang="${e==="ko"?"en":"ko"}" aria-label="${n.langLabel}">${n.otherLang}</button>
    <button type="button" class="round" id="menu" popovertarget="links" aria-label="${n.menu}">${ze("menu",24)}</button>
  </div>
  <div class="sides">
  <div class="out">
    <div class="say-it">
      <h1>${n.hero.one}<br>${o}<span class="mine secret">${s}</span>${a}</h1>
      <p class="lead">${n.hero.sub}</p>
      <div class="ways">${vs(e,t)}</div>
      ${t.on?"":`<p class="small sub note">${n.hero.soon}</p>`}
    </div>
    <div class="slot">
      <p class="told"><b id="outcap">${n.hero.out}</b><small class="small sub">${n.hero.outNote}</small></p>
      <div class="slips" id="slips">${Mn(e,{...xs,note:n.hero.example})}</div>
    </div>
  </div>
  <div class="in" id="in">
    <div class="wall" aria-hidden="true">${ht()}${ht(r)}</div>
    <div class="coins" aria-hidden="true">${["TSLAB","WBNB"].map(i=>ht(ft(i,e).emoji)).join("")}</div>
    <div class="in-top"><p class="own" id="own">${n.hero.own}</p>${ks(e,"eyes")}</div>
    <section class="chat" id="try" aria-label="${n.chat.label}">
      <div class="chat-top">${an(38)}<span><b>AnomaEASY</b><small id="prices">${n.chat.prices.none}</small></span><button type="button" class="round" id="again" aria-label="${n.chat.again}" title="${n.chat.again}">${ze("again",20)}</button></div>
      <div class="log" id="log" role="log" aria-live="polite"><noscript><p class="m bot">The bot in this window needs JavaScript. Everything else on this page can be read without it.</p><p class="m bot" lang="ko">이 대화창은 자바스크립트를 켜야 움직입니다.</p></noscript></div>
      <div class="chips" id="chips"></div>
      <form id="ask" autocomplete="off"><input id="line" type="text" maxlength="200" enterkeyhint="send" autocapitalize="off" spellcheck="false" placeholder="${n.chat.placeholder}" aria-label="${n.chat.placeholder}"><button aria-label="${n.chat.send}">${ze("up",20,2.4)}</button></form>
    </section>
    <p class="small real">${n.hero.real}</p>
  </div>
  </div>
</header>
<ul class="key bleed">${["mine","naked","glass"].map(i=>`<li class="${i}">${n.key[i]}</li>`).join("")}</ul>`},Et=[1,10,60,360,1440,4320,10080],As=100,Ss=[10,As-os],Pi={total:11659,day:18,week:280},Mi=(e,t)=>Math.round(e<=1440?t.day*e/1440:t.day+(t.week-t.day)*(e-1440)/8640),Bi=[["0","#7de2ff"],[".24","#c4fc50"],[".42","#ffb06a"],[".56","#3a3a40"],[".76","#c58bff"],["1","#59c8ff"]].map(([e,t])=>`<stop offset="${e}" stop-color="${t}"/>`).join("");function Ni(e,t,n){const o=Math.ceil(e/t)+1,s=Math.min(19,92/Math.sqrt(o)),a=Math.floor(o*.42),r=Array.from({length:o},(l,u)=>{const d=s*Math.sqrt(u+.5)-(o===1?s*.7:0),v=u*2.399963;return`<circle cx="${(d*Math.cos(v)).toFixed(1)}" cy="${(d*Math.sin(v)).toFixed(1)}" r="${(s*.6).toFixed(2)}"${u===a?' class="you"':""}/>`}),i=[36,67,98].map(l=>`<circle r="${l}"/>`).join("");return`<svg viewBox="-100 -100 200 200" role="img" aria-label="${R(n)}"><linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">${Bi}</linearGradient><g class="rings">${i}</g><g class="all" stroke="url(#rim)" stroke-width="${(s*.075).toFixed(2)}">${r.join("")}</g></svg>`}function Bn(e,t,n,o){const s=te[e].hide,a=o??Pi,r=Mi(Et[t],a),i={kind:"in",at:0,got:{symbol:ae,amount:As}},l={kind:"trade",at:Et[t]*6e4,paid:{symbol:ae,amount:Ss[n]}},u={about:"trade",unsure:[],...zo([i,l],l,()=>r)},d=Ut[e].eye,v=N=>N.toLocaleString("en-US"),I=No(r),E=Math.max(1,Math.ceil(I/900)),O=s.dots(v(r),I,E);return{say:`<p class="level" data-level="${u.level}">${d.level[u.level]}</p><div class="meter" data-level="${u.level}"><i></i><i></i><i></i></div><p>${d.why(u)}</p>`,dots:O,crowd:Ni(I,E,O),counted:(o?s.counted:s.older)(v(a.total),v(a.day),v(a.week)),waited:s.waits[t]}}const fn=(e,t="div")=>[...new Set(e)].map(n=>`<${t}>${n}</${t}>`).join("");function Ts(e,t){const n=Et.flatMap((o,s)=>Ss.map((a,r)=>Bn(e,s,r,t)));return{verdict:fn(n.map(o=>o.say)),dots:fn(n.map(o=>o.dots))}}const co=(e,t,n)=>`<div class="place"><div id="${e}">${t}</div><div class="room" id="${e}-room" aria-hidden="true">${n}</div></div>`,It=4,Ci=e=>{const t=te[e].hide,n=Bn(e,It,0),o=Ts(e);return`
<section class="hide" id="hidden">
  <div class="wrap split">
    <div class="ask-it">
      <h2>${t.head}</h2>
      <p class="lead">${t.sub}</p>
      <div class="panel">
        <label for="wait" class="place"><span>${t.put} <b id="waited">${n.waited}</b> ${t.later}</span><span class="room" aria-hidden="true">${fn(t.waits.map(s=>`${t.put} <b>${s}</b> ${t.later}`),"span")}</span></label>
        <input type="range" id="wait" min="0" max="${Et.length-1}" step="1" value="${It}" aria-label="${t.wait}" aria-valuetext="${n.waited}">
        <div class="ends small sub"><span>${t.waits[0]}</span><span>${t.waits.at(-1)}</span></div>
        <div class="line-of"><span class="sub">${t.amount}</span><div class="seg" id="size" data-at="0">${t.amounts.map((s,a)=>`<button type="button" data-at="${a}" aria-pressed="${a===0}">${s}</button>`).join("")}</div></div>
        <div class="verdict"><p class="sub">${t.ask}</p>${co("verdict",n.say,o.verdict)}</div>
      </div>
      <p class="small sub">${t.rule}</p>
    </div>
    <div class="crowd-side">
      ${ks(e,"crowdeyes")}
      <div class="crowd-dots" id="crowd">${n.crowd}</div>
      <p class="which" id="which" aria-hidden="true">${t.find}</p>
      <div class="sub">${co("dots",n.dots,o.dots)}</div>
      <p class="small sub num" id="counted">${n.counted}</p>
    </div>
  </div>
</section>`},Ei=["open","deposit","approve","others"],Ii=e=>{const t=te[e].steps;return`
<section class="steps" id="how">
  <div class="wrap"><div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div></div>
  <ol class="phones wrap">${t.list.map(([n,o],s)=>`<li><img src="./shots/${e}-${Ei[s]}.webp" width="390" height="844" loading="lazy" decoding="async" alt="${R(t.alt[s])}"><div><h3><i>${s+1}</i>${n}</h3><p>${o}</p></div></li>`).join("")}</ol>
</section>`},Oi=e=>{const t=te[e].who,n=Lt(te[e].paper.hidden,7),o=s=>s==="#"?n:s;return`
<section class="who">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <table><thead><tr><td></td>${t.cols.map(s=>`<th scope="col">${s}</th>`).join("")}</tr></thead>
    <tbody>${t.rows.map(([s,...a],r)=>`<tr><th scope="row">${s}</th>${a.map((i,l)=>`<td data-col="${R(t.cols[l])}">${r===0&&l===3?`<b class="mine">${i}</b>`:o(i)}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <div class="cards">
      <div class="proof"><h3>${t.prove}</h3><p>${t.proveSub}</p></div>
      <div class="cases"><h3>${t.cases.head}</h3><dl>${t.cases.list.map(([s,a])=>`<div><dt>${s}</dt><dd>${a}</dd></div>`).join("")}</dl><p>${t.cases.end}</p></div>
    </div>
  </div>
</section>`},Li=e=>{const t=te[e].first,n=Ut[e],o=[["03:12",n.stop(ft("PEPE",e),-11.4,10,8.86,10)],["09:14",n.planDue(ft("WBNB",e),5,n.when({every:"day",hour:9,minute:0}),871.2)],["14:26",n.alertHit(ft("TSLAB",e),440,440.6,4.6)]],a=[["meme",t.memes],["stock",t.stocks],["coin",t.coins]].map(([r,i])=>({title:i,coins:on(Ye,r,e)}));return`
<section class="first">
  <div class="wrap split">
    <div><h2>${t.head}</h2><p class="lead">${t.sub}</p><p class="small">${t.note}</p></div>
    <ul class="notes">${o.map(([r,i])=>`<li><span class="who-says">${an(20)}AnomaEASY<time>${r}</time></span><p>${hs(i.replace(/\n+/g,`
`),te[e].paper)}</p></li>`).join("")}</ul>
  </div>
  <div class="wrap shelf">
    <div class="two"><h3>${t.shelf(a.reduce((r,i)=>r+i.coins.length,0))}</h3><p>${t.shelfSub}</p></div>
    ${a.map(r=>`<div class="row"><h4>${r.title}</h4><div>${r.coins.map(i=>`<button type="button" data-coin="${R(i.symbol)}">${ht(i.emoji)}<span>${R(ye(i))}</span></button>`).join("")}</div></div>`).join("")}
  </div>
</section>`},Di=e=>{const t=te[e].limits;return`
<section class="limits" id="limits">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <dl>${t.list.map(([n,o])=>`<div><dt>${n}</dt><dd>${o}</dd></div>`).join("")}</dl>
  </div>
</section>`},Ui=e=>{const t=te[e].ask;return`
<section class="questions">
  <div class="wrap split">
    <div><h2>${t.head}</h2>${ht("?")}</div>
    <div>${t.list.map(([n,o],s)=>`<details${s?"":" open"}><summary>${n}${ze("plus",22)}</summary><p>${o}</p></details>`).join("")}</div>
  </div>
</section>`},ji=(e,t)=>{const n=te[e];return`
<footer class="end night">
  <div class="wrap">
    <div class="last"><div><p class="lead">${n.end.sub}</p><div class="ways">${vs(e,t)}</div></div>${Mn(e,{...xs,note:""})}</div>
    <h2>${n.end.head}</h2>
    <div class="fine small"><p>${n.end.unofficial} ${n.end.entry}</p><p><a href="${mn}">${n.source}</a><a href="${mn}/blob/HEAD/LICENSE">${n.end.licence}</a></p></div>
  </div>
</footer>`},Wi=(e,t)=>`<a class="strip gone" id="have" href="./app/"><span>${te[e].wallet.have}</span><b>${te[e].wallet.open}${ze("chev",16,2.4)}</b></a>`+Ti(e,t)+`<main>${Ai(e)}${Ci(e)}${Ii(e)}${Oi(e)}${Li(e)}${Di(e)}${Ui(e)}</main>`+ji(e,t),bn=new ci(Ye),De=1,yn=e=>new Promise(t=>void setTimeout(t,e)),Ps=matchMedia("(prefers-reduced-motion: reduce)");class Fi{made=new li;last=new Map;example=new Set;pushed=new Map;reached=!1;get kind(){return this.example.size?"made":this.reached||this.last.size?"live":"none"}async warm(){const t=await bn.prices(Ye.tokens.map(n=>n.symbol)).catch(()=>({}));this.reached=Object.keys(t).length>0}push(t,n){this.pushed.set(t,(this.pushed.get(t)??1)*n)}async prices(t){const n={},o=await Promise.race([bn.prices(t).catch(()=>n),yn(4e3).then(()=>n)]),s=await this.made.prices(t),a={};for(const r of t){o[r]!==void 0&&!this.example.has(r)?this.last.set(r,o[r]):!this.last.has(r)&&s[r]!==void 0&&(this.example.add(r),this.last.set(r,s[r]));const i=this.last.get(r);i!==void 0&&(a[r]=i*(this.pushed.get(r)??1))}return a}}class Ri{constructor(t,n,o,s,a){this.at=t,this.changed=s;const r=a?.used?a:void 0;a&&(a.over=r?"handed":"gone"),this.store=r?.store??new Ur,this.prices=r?.prices??new Fi,this.pushed=r?.pushed??!1,this.used=r!==void 0,r&&(this.line=r.line),this.engine=new ii({store:this.store,sealer:{seal:i=>i},chain:Ye,prices:this.prices,mode:"practice",crowd:o}),this.engine.see(De,n,Intl.DateTimeFormat().resolvedOptions().timeZone),this.engine.setLang(De,n),t.log.replaceChildren(),t.chips.replaceChildren()}store;prices;engine;line=Promise.resolve();waiting=0;pushed;over;last=0;typed=[];used;warned=!1;get lang(){return this.store.user(De).lang??"en"}get book(){return this.store.user(De).practice}worth=t=>this.prices.prices(t);async start(){this.prices.warm().then(()=>this.tell()),this.own("/start"),await this.inTurn(()=>this.answer(()=>this.engine.onStart(De,"practice"),!1))}stop(){this.over="gone"}async say(t){const n=t.trim();if(!n)return;const o=this.own(n);await this.inTurn(()=>this.answer(async()=>{const s=await this.engine.onText(De,n,this.typed.push(o)-1);for(const{wipe:a,wipeAlso:r=[]}of s)if(a)for(const i of[o,...r.map(l=>this.typed[l])])i.remove();return s}))}async pick(t){this.own(ye(qe(t,this.lang))),await this.inTurn(()=>this.answer(async()=>(await this.engine.onButton(De,`buy:c:${t}`)).map(n=>({...n,edit:!1}))))}async tick(){this.waiting||await this.inTurn(()=>this.look())}inTurn(t){return this.waiting++,this.line=this.line.then(()=>this.over==="gone"?void 0:t()).catch(n=>console.error(n)).finally(()=>this.waiting--)}async look(){const t=await this.engine.tick().catch(()=>[]);if(!this.over){for(const{reply:n,told:o}of t){const{text:s,explains:a}=Da(this.store.user(De),n.text);a&&this.store.update(De,r=>r.coverTold=!0),this.put({...n,text:s}),o()}t.length&&this.after()}}own(t){t!=="/start"&&(this.used=!0);const n=document.createElement("div");return n.className="m me come",n.innerHTML=`<span class="t">${R(t)}</span>`,this.add(n),n}aside(t){const n=document.createElement("p");n.className="aside come",n.innerHTML=`<span class="t">${R(t)}</span>`,this.add(n)}add(t){const{log:n}=this.at;for(n.append(t);n.children.length>60;)n.firstElementChild.remove();this.show(t)}show(t){const{log:n}=this.at,o=t.offsetHeight>n.clientHeight-80;n.scrollTo({top:o?t.offsetTop-n.offsetTop-12:n.scrollHeight,behavior:n.children.length>2&&!Ps.matches?"smooth":"instant"})}swap(t,n){const o=t.contains(document.activeElement),s=n();o&&s.querySelector("button")?.focus({preventScroll:!0})}async answer(t,n=!0,o){const s=document.createElement("div");!o&&n&&(s.className="m bot typing",s.setAttribute("aria-label",te[this.lang].chat.typing),s.innerHTML="<i></i><i></i><i></i>",this.add(s));let a=[];try{[a]=await Promise.all([t(),n?yn(o?160:420):void 0])}catch(r){console.error(r),a=[{text:te[this.lang].chat.failed}]}if(s.remove(),!this.over){for(const r of a)this.put({...r,text:Bo(r.text)},r.replaces?this.message(this.store.order(r.replaces)?.messageId):r.edit?o:void 0);this.after()}}message(t){return this.at.log.querySelector(`[data-id="${t}"]`)??void 0}put(t,n){const o=document.createElement("div");o.className="msg come",o.dataset.id=n?.dataset.id??String(++this.last),t.card&&this.store.updateOrder(t.card,a=>a.messageId=Number(o.dataset.id));const s=document.createElement("div");s.className="m bot",s.innerHTML=hs(t.text,te[this.lang].paper,!0);for(const a of s.querySelectorAll(".veil"))a.onclick=()=>ps(s);for(const a of s.querySelectorAll(".say"))a.onclick=()=>void this.say(a.dataset.say);o.append(s),t.buttons?.length&&o.append(this.keys(t.buttons,o)),n?.isConnected?(this.swap(n,()=>(n.replaceWith(o),o)),o.nextElementSibling||this.show(o)):this.add(o)}keys(t,n){const o=document.createElement("div");o.className="keys";for(const s of t){const a=document.createElement("div");for(const r of s){const i=document.createElement("button");i.type="button",i.className=ui[r.style??"plain"],i.innerHTML=`<span class="t">${R(r.text)}</span>`,i.onclick=()=>{o.dataset.pressed||(o.dataset.pressed="1",this.used=!0,i.classList.add("pressed"),this.inTurn(()=>this.answer(()=>this.engine.onButton(De,r.data??"menu"),!0,n)).then(()=>{delete o.dataset.pressed,i.classList.remove("pressed")}))},a.append(i)}o.append(a)}return o}after(){this.suggest(),this.tell(),this.changed()}tell(){if(this.over)return;const t=te[this.lang].chat,{kind:n}=this.prices;this.at.prices.textContent=t.prices[n],!(n!=="made"||this.warned)&&(this.warned=!0,this.aside(t.madeUp))}suggest(){const t=te[this.lang].chat,n=dt(this.book?.trail??[]),o=(i,l,u=!1)=>{const d=document.createElement("button");return d.type="button",d.textContent=i,u&&(d.className="special"),d.onclick=l,d},s=i=>o(i,()=>void this.say(i)),a=this.canFall(),{chips:r}=this.at;this.swap(r,()=>(r.replaceChildren(...n?this.pushed?t.fallen.map(s):[...a?[o(t.fall(a.name,a.pct),()=>void this.push(a),!0)]:[],...t.traded.map(s)]:t.first.map(s)),r)),r.scrollLeft=0}canFall(){const t=this.store.user(De),n=[...t.practice?.positions??[]].reverse().find(o=>!o.alerted&&o.cost>0);if(!(!n||t.rules.stopLossPct===null))return{symbol:n.symbol,name:ye(qe(n.symbol,this.lang)),pct:Math.round(t.rules.stopLossPct+2)}}push(t){return this.inTurn(async()=>{const n=this.book?.positions.find(s=>s.symbol===t.symbol),o=(await this.prices.prices([t.symbol]))[t.symbol];this.over||this.pushed||!n||o===void 0||(this.pushed=!0,this.prices.push(t.symbol,(1-t.pct/100)*n.cost/(n.amount*o)),this.aside(te[this.lang].chat.fell(t.name,t.pct)),this.suggest(),await yn(700),this.over||await this.look())})}}function Hi(e){const t=e.trim();if(!t)return{is:"nothing"};if(/(^|[^\da-z])(0x)?[\da-f]{64}([^\da-z]|$)/i.test(t))return{is:"key"};const[,n]=/(?:^|[^\da-z])(0x[\da-f]{40})(?![\da-z])/i.exec(t)??[];return n?{is:"address",address:n.toLowerCase()}:t.split(/\s+/).filter(o=>/\p{L}/u.test(o)).length>=12?{is:"words"}:/^[1-9A-HJ-NP-Za-km-z]{150,200}$/.test(t.replace(/\s/g,""))?{is:"anomapay"}:/^0x[\da-f]*$/i.test(t)?{is:"length"}:/^[\p{L}\p{N}-]+(\.[\p{L}\p{N}-]+)+$/u.test(t)?{is:"name"}:{is:"else"}}const wn={USDT:.1,USDC:.1,USD1:.1,USDe:.1,WBNB:2e-4},Yi=60,lo=3,uo=e=>`0x${e.toString(16)}`,qi=e=>new Promise(t=>void setTimeout(t,e));async function zi(e){for(let t=1;;t++)try{return await e()}catch(n){if(!(n instanceof sn)||t===4)throw n;await qi(350*t)}}const _i=e=>{const{transfers:t}=e;if(!Array.isArray(t))throw new Error("a node answered with something else");return t.filter(n=>n&&typeof n=="object")},Ms=e=>Date.parse(String(e?.metadata?.blockTimestamp));function Ki(e,t){const n=String(e);if(!/^\$?([A-Za-z\d-]{1,12}|[\p{Script=Han}\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}\d]{1,12})$/u.test(n))return;const o=s=>s.replace("$","").toLowerCase();return["BNB",...t.tokens.map(s=>s.symbol)].some(s=>o(s)===o(n))?void 0:n}function Gi(e,t){const n=String(e.rawContract?.address).toLowerCase(),o=typeof e.value=="number"&&e.value>0?e.value:0;if(e.category==="external"){const r=[e.from,e.to].some(i=>t.tokens.some(l=>l.symbol==="WBNB"&&l.address.toLowerCase()===String(i).toLowerCase()));return o&&!r?{symbol:"WBNB",amount:o,listed:!0}:void 0}const s=t.tokens.find(r=>r.address.toLowerCase()===n);if(s){const r=String(e.rawContract?.value);return/^0x[\da-f]{1,64}$/i.test(r)?{symbol:s.symbol,amount:$o(BigInt(r),s),listed:!0}:void 0}if(!_e(n))return;const a=o&&o<1e15?Ki(e.asset,t):void 0;return{symbol:a??n,amount:a?o:1,listed:!1}}function Vi(e,t,n,o){const s=new Map;for(const[a,r]of[[e,-1],[t,1]])for(const i of a){const[l,u,d]=[String(i.hash),Ms(i),Gi(i,o)];if(!d||!Number.isFinite(u))continue;const v=s.get(l)??{at:u,block:Number(i.blockNum),real:n.has(l),moved:new Map};v.moved.set(d.symbol,(v.moved.get(d.symbol)??0)+r*d.amount),d.listed&&d.amount>=(wn[d.symbol]??0)&&(v.real=!0),s.set(l,v)}return[...s.values()].flatMap(({at:a,block:r,real:i,moved:l})=>{const u=I=>[...l].map(([E,O])=>({symbol:E,amount:I*O})).filter(E=>E.amount>0&&E.amount>=(wn[E.symbol]??0)).map(E=>_e(E.symbol)?{...E,amount:0}:E),[d,v]=[u(-1),u(1)];return i&&(d.length||v.length)?[{at:a,block:r,paid:d,got:v}]:[]})}function Bs(e,t){const n=t.tokens.map(a=>[a.address,`70a08231${Ke(e)}`]);return{questions:[{method:"eth_call",params:[{to:Tt,data:To([[Tt,na+Ke(e)],...n])},"latest"]},{method:"eth_getTransactionCount",params:[e,"latest"]},{method:"eth_getCode",params:[e,"latest"]}],read:([a,r,i])=>{const[l,...u]=Po(a,n.length+1).said.map(v=>BigInt(`0x${v||0}`)),d=t.tokens.map((v,I)=>({symbol:v.symbol,amount:$o(u[I]+(v.symbol==="WBNB"?l:0n),v)})).filter(v=>v.amount>0);return/^0x(ef0100.*)?$/i.test(String(i))?{holds:d,sent:Number(r)}:{holds:d}}}}async function Qi(e,t,n){const o=Bs(e,t),s=j=>zi(()=>An(ea,j,n)),a=j=>({method:"alchemy_getAssetTransfers",params:[{fromBlock:"0x0",toBlock:"latest",withMetadata:!0,excludeZeroValue:!0,order:"desc",maxCount:uo(Yi),category:["external","erc20"],...j}]}),r=await s([...o.questions,a({fromAddress:e}),a({toAddress:e}),a({fromAddress:e,category:["external"],excludeZeroValue:!1}),a({fromAddress:e,order:"asc",maxCount:"0x1"}),a({toAddress:e,order:"asc",maxCount:"0x1"})]),[i,l,u,...d]=r.slice(o.questions.length).map(_i),v=Vi(i,l,new Set(u.map(j=>String(j.hash))),t),I=v.filter(j=>j.paid.length).slice(0,lo),E=I.filter(j=>!j.got.length&&j.block>0),O=E.length?await s(E.flatMap(j=>[j.block-1,j.block]).map(j=>({method:"eth_getBalance",params:[e,uo(j)]}))).catch(()=>[]):[];E.forEach((j,ne)=>{const[Y,J]=[Number(O[2*ne]),Number(O[2*ne+1])],k=(J-Y)/1e18;k>=wn.WBNB&&j.got.push({symbol:"WBNB",amount:k})});const N=Math.min(...d.map(j=>Ms(j[0])).filter(Number.isFinite)),H=({at:j,paid:ne,got:Y})=>({at:j,paid:ne,got:Y});return{...o.read(r),past:{...Number.isFinite(N)&&{since:N},did:I.map(H),came:v.filter(j=>!j.paid.length).slice(0,lo).map(H)}}}async function Xi(e,t,{past:n=!0,fetchFn:o=(s,a)=>fetch(s,a)}={}){const s=e.toLowerCase(),a=n?await Qi(s,t,o).catch(()=>{}):void 0;if(a)return a;const r=Bs(s,t);let i;for(const l of Js)try{return r.read(await An(l,r.questions,o))}catch(u){i=u}throw i}const ho=Ye.forwarderAddress.toLowerCase(),Ie=e=>document.getElementById(e),Zi=e=>new Promise(t=>void setTimeout(t,e));class Ji{constructor(t,n,o){this.prices=t,this.tryIt=n,this.drawn=o}lang="en";shown=gt;address="";asked=0;busy=!1;turn=0;last;own=!1;begin(t){this.lang=t;const n=Ie("address");n.value=this.address,Ie("find").onsubmit=o=>{o.preventDefault(),this.search(n.value)},n.onfocus=()=>n.select(),n.oninput=()=>this.complain(""),Ie("pot").onclick=()=>{n.value=Ye.forwarderAddress,this.search(n.value)},Ie("whose").onclick=o=>{o.target.closest("#tryit")&&this.tryIt()},this.asking(this.busy),this.show(this.shown,this.own)}asking(t){this.busy=t,Ie("go").setAttribute("aria-busy",String(t))}forget(){this.last=void 0,this.own&&this.show(gt)}async traded(t,n,o){const s=(t.trail??[]).filter(d=>d.kind==="trade"&&!!d.paid&&!!d.got).reverse();if(!s.length||s[0].at===this.last&&!this.own)return;const a=++this.turn,r=await n(t.positions.map(d=>d.symbol));if(a!==this.turn)return;this.last=s[0].at;const i=t.given,l=t.cash+t.positions.reduce((d,v)=>d+v.amount*(r[v.symbol]??0),0),u=[...t.positions.map(({symbol:d,amount:v})=>({symbol:d,amount:v})),{symbol:ae,amount:t.cash}];this.show(d=>wi(d,{came:i,trades:s.map(v=>({...v,at:o(v.at)})),holds:u,change:He((l/i-1)*100)}),!0)}show(t,n=!1){this.shown=t,this.own=n;const o=t(this.lang);Ie("whose").innerHTML=$s(o),Ie("answers").innerHTML=gs(this.lang,o),Ie("answers").style.setProperty("--n",String(o.rows.length)),this.drawn()}complain(t){Ie("oops").textContent=t,Ie("oops").classList.toggle("gone",!t),Ie("address").toggleAttribute("aria-invalid",!!t)}async search(t){const{odd:n}=te[this.lang].look,o=Ie("address"),s=Hi(t);if(s.is!=="address"){(s.is==="words"||s.is==="key")&&(o.value=""),this.complain(s.is==="length"?n.length(t.trim().length-2):n[s.is]);return}const{address:a}=s,r=++this.asked;this.turn++,this.complain(""),o.value=this.address=a,matchMedia("(pointer: coarse)").matches&&o.blur(),this.asking(!0);const[i,l]=await Promise.all([Xi(a,Ye,{past:a!==ho}).catch(()=>{}),Promise.race([this.prices.prices(Ye.tokens.map(u=>u.symbol)),Zi(3e3)]).then(u=>u??{},()=>({}))]);r===this.asked&&(this.asking(!1),this.show(u=>i?a===ho?ki(u,a,i,l):ec(i)?vi(u,a):$i(u,a,i,l):xi(u,a)),Ie("find").scrollIntoView())}}const ec=({holds:e,sent:t,past:n})=>!e.length&&!t&&!!n&&n.since===void 0,Ot=document.documentElement,se=e=>document.getElementById(e),po=document.querySelector("meta[name=bot]"),tc={on:po.content==="yes",link:po.dataset.link},Ns=new ua(Ye);let ke=Ot.lang==="ko"?"ko":"en",Oe,Nn,$t=It,gn=0,Cn=!1;const Jt=e=>String(e).padStart(2,"0"),Cs=(e,t=!1)=>{const n=new Date(e);return`${Jt(n.getHours())}:${Jt(n.getMinutes())}${t?`:${Jt(n.getSeconds())}`:""}`},mo=e=>e?`${e.symbol===ae?Ze(e.amount):kt(e.amount)} ${qe(e.symbol,ke).short}`:"";function En(e,t){e.dataset.at=t;for(const n of e.querySelectorAll("button"))n.setAttribute("aria-pressed",String(n.dataset.at===t))}function en(e,t){const n=se(e);n.onclick=o=>{const s=o.target.closest("button");s&&(En(n,s.dataset.at),t(s.dataset.at))}}function $n(e){En(se("eyes"),e?"1":"0"),se("in").classList.toggle("shut",e),se("own").textContent=te[ke].hero[e?"shut":"own"];for(const t of["log","chips","ask"])se(t).inert=e}function nc(e,t=!0){const n=te[ke].hero,o=se("slips");for(o.insertAdjacentHTML("beforeend",Mn(ke,{time:Cs(e.at,!0),note:t?n.now:"",paid:mo(e.paid),got:mo(e.got)}));o.children.length>3;)o.firstElementChild.remove();se("outcap").textContent=n.outYours;const s=o.lastElementChild.querySelector("small");setTimeout(()=>s?.remove(),6e4)}const oc=e=>(e.book?.trail??[]).filter(t=>t.kind==="trade");function fo(e){let t;const n=o=>{const s=oc(Oe);for(const a of s.slice(s.indexOf(t)+1).slice(-3))nc(a,o);t=s.at(-1)};Oe=new Ri({log:se("log"),chips:se("chips"),prices:se("prices")},ke,Ns,()=>{n(!0),Oe.book&&kn.traded(Oe.book,Oe.worth,Cs)},e),n(!1),Oe.start()}function Es(){$n(!1),se("try").scrollIntoView({block:"center"})}const kn=new Ji(bn,()=>{Es(),Oe.say(te[ke].chat.first[0])},ac);function Is(e){const t=document.createElement("dialog");t.className="cinema",t.setAttribute("aria-label",te[ke].film.name),t.innerHTML=Si(ke),t.onclick=n=>{(n.target===t||n.target.closest("button"))&&t.close()},t.onclose=()=>t.remove(),document.body.append(t),t.showModal(),e&&t.querySelector("video").play().catch(()=>{})}function sc(){const e=se("wait"),t=It,n=o=>{!e.isConnected||Cn||Ps.matches||($t=o,e.value=String(o),bt(),o<t&&setTimeout(n,620,o+1))};new IntersectionObserver((o,s)=>{o[0].isIntersecting&&(s.disconnect(),n(0))},{threshold:1}).observe(e)}function tn(){Cn=!0,se("verdict").setAttribute("aria-live","polite")}function bt(){const e=Bn(ke,$t,gn,Nn);se("waited").textContent=e.waited,se("wait").setAttribute("aria-valuetext",e.waited),se("wait").style.setProperty("--at",String($t/6)),se("verdict").innerHTML=e.say,se("crowd").innerHTML=e.crowd,se("dots").textContent=e.dots,se("counted").textContent=e.counted}function Os(){for(const[e,t]of Object.entries(Ts(ke,Nn)))se(`${e}-room`).innerHTML=t}const Ls=new IntersectionObserver(e=>{for(const t of e)t.isIntersecting&&(t.target.classList.add("draw"),Ls.unobserve(t.target))});function ac(){for(const e of document.querySelectorAll(".answer.hidden, .who tr:last-child"))Ls.observe(e)}function rc(){try{return localStorage.getItem("seed-v1")!==null}catch{return!1}}function Ds(){se("have").classList.toggle("gone",!rc()),setTimeout(()=>document.querySelector("h1")?.classList.add("struck"),1100);const e=se("links");se("menu").onclick=()=>e.style.setProperty("--y",`${se("menu").getBoundingClientRect().bottom+6}px`),e.onclick=()=>{"popover"in e&&e.matches(":popover-open")&&e.hidePopover()},en("eyes",n=>$n(n==="1"));for(const n of document.querySelectorAll("a.film"))n.onclick=o=>{o.preventDefault(),Is(!0)};se("try").onclick=()=>{se("in").classList.contains("shut")&&$n(!1)},se("again").onclick=()=>{se("slips").innerHTML="",se("outcap").textContent=te[ke].hero.out,kn.forget(),Oe.stop(),fo()},se("ask").onsubmit=n=>{n.preventDefault();const o=se("line");Oe.say(o.value),o.value=""},se("lang").onclick=()=>{ke=ke==="ko"?"en":"ko";try{localStorage.setItem("lang-v1",ke)}catch{}Us(),se("lang").focus({preventScroll:!0})};const t=se("wait");t.value=String($t),En(se("size"),String(gn)),Cn&&tn(),t.oninput=()=>{tn(),$t=Number(t.value),bt()},en("size",n=>{tn(),gn=Number(n),bt()}),en("crowdeyes",n=>{se("hidden").classList.toggle("others",n==="1"),se("which").setAttribute("aria-hidden",String(n!=="1"))}),bt(),Os(),sc();for(const n of document.querySelectorAll(".notes .veil"))n.onclick=()=>ps(n.closest("li"));for(const n of document.querySelectorAll("[data-coin]"))n.onclick=()=>{Es(),Oe.pick(n.dataset.coin)};kn.begin(ke),fo(Oe)}function Us(){Ot.lang=ke,document.title=te[ke].title,se("page").innerHTML=Wi(ke,tc),Ot.classList.remove("hold"),Ds()}const bo=matchMedia("(prefers-color-scheme: dark)");bo.addEventListener("change",()=>Ot.dataset.theme=bo.matches?"dark":"light");ke==="en"&&se("page").childElementCount?Ds():Us();location.hash==="#film"&&Is(!1);async function js(){Nn=Mo(await Ns.read()),bt(),Os()}const Ws=(e,t)=>setInterval(()=>void(document.hidden||t().catch(()=>{})),e);js().catch(()=>{});Ws(6e5,js);Ws(2e4,()=>Oe.tick());
