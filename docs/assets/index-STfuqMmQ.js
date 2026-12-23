(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function n(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(s){if(s.ep)return;s.ep=!0;const a=n(s);fetch(s.href,a)}})();const qo=[{chain:"bsc",chainId:56,caip2ChainId:"eip155:56",enabled:!0,testnet:!1,protocolAdapterAddress:"0x96F77C57a9fD3C3bD9fa249dEd3D81335BFD053b",trivialLogicVerifyingKey:"f89e46714963f36128f3954890e30e6c85212c3a33c57714664d85741e7cc78e",transferLogicVerifyingKey:"bcab4a348e091a47923a602d09d79077ff8a31f227355c9acdf628b6900db9f3",forwarderAddress:"0x4902fdf89caa9f5957892367fe6ef2fa65daa607",percentageFee:0,feeDiscoveryPk:"02fd2a878febe36d6f57169e690bcaf8a928c677e41c6e6217a605d6a4b89a960d",feeEncryptionPk:"023b99eaf171f57ff084294bdaf344b38b432a33b3e1398d750b3ce37ff3f269dd",feeAuthorityPk:"03686d8de6a67b1a968341f0905262a14390ed15fe3cd162ceb81b3d4fdf47fd5c",feeNullifierKeyCommitment:"74df491f5ab2a755887cb75e4c6d6562d237bd13a9ae72f9539e6cd290de994b",genericCallForwarderAddress:"0xd6809e7fee86a353986ddda268d081559b722bcc",genericCallLogicVerifyingKey:"3f3c5332e8a24ab34a30884f6761e1cb4eca8293f991e5a3a141b8e5a3ccf09f",tokens:[{symbol:"USDC",name:"USD Coin",decimals:18,address:"0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"ETH",name:"Ethereum Token",decimals:18,address:"0x2170ed0880ac9a755fd29b2688956bd959f933f8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USDT",name:"Tether USD",decimals:18,address:"0x55d398326f99059ff775485246999027b3197955",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"XAN",name:"Anoma",decimals:18,address:"0x7427bd9542e64d1ac207a540cfce194b7390a07f",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"XAUM",name:"Matrixdock Gold",decimals:18,address:"0x23ae4fd8e7844cdbc97775496ebd0e8248656028",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WBNB",name:"Wrapped BNB",decimals:18,address:"0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"LINK",name:"Chainlink",decimals:18,address:"0xf8a0bf9cf54bb92f17374d9e9a321e6a111a51bd",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"UNI",name:"Uniswap",decimals:18,address:"0xbf5140a22578168fd562dccf235e5d43a02ce9b1",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"AAVE",name:"Aave",decimals:18,address:"0xfb6115445bff7b52feb98650c87f44907e58f802",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"USDe",name:"Ethena USDe",decimals:18,address:"0x5d3a1ff2b6bab83b63cd9ad0787074081a52ef34",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WLFI",name:"World Liberty Financial",decimals:18,address:"0x47474747477b199288bf72a1d702f7fe0fb1deea",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USD1",name:"World Liberty Financial USD",decimals:18,address:"0x8d0d000ee44948fc98c9b98a4fa4921476f08b0d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"PEPE",name:"Pepe",decimals:18,address:"0x25d887ce7a35172c62febfd67a1856f20faebb00",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"币安人生",name:"BinanceLife",decimals:18,address:"0x924fa68a0fc644485b8df8abfa0a41c2e7744444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"FLOKI",name:"Floki",decimals:9,address:"0xfb5b838b6cfeedc2873ab27866079ac55363d37e",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"CHEEMS",name:"Cheems",decimals:18,address:"0x0df0587216a4a1bb7d5082fdc491d93d2dd4b413",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"$BANANA",name:"Banana For Scale",decimals:18,address:"0x3d4f0513e8a29669b960f9dbca61861548a9a760",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"BABYDOGE",name:"Baby Doge Coin",decimals:9,address:"0xc748673057861a797275cd8a068abb95a902e8de",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"MUBARAK",name:"Mubarak",decimals:18,address:"0x5c85d6c6825ab4032337f11ee92a72df936b46f6",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"TUT",name:"Tutorial",decimals:18,address:"0xcaae2a2f939f51d97cdfa9a86e79e3f085b799f3",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"BROCCOLI",name:"Broccoli",decimals:18,address:"0x6d5ad1592ed9d6d1df9b93c793ab759573ed6714",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"哈基米",name:"Hajimi",decimals:18,address:"0x82ec31d69b3c289e541b50e30681fd1acad24444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"龙虾",name:"Lobster",decimals:18,address:"0xeccbb861c0dda7efd964010085488b69317e4444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"QQQB",name:"Invesqo QQQ",decimals:18,address:"0x205812cdbed920aff76c6580abd681a46d11efc7",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPCXB",name:"SpaceX",decimals:18,address:"0xbe9d156892e55e7154bcd3cb0fea677f9d3103e1",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPYB",name:"S&P 500 ETF",decimals:18,address:"0x7138b48df7d98d7e3cc221bfe7192d0a178182d8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"CRCLB",name:"Circle",decimals:18,address:"0x80f3d493ebce97e343c53d29a137942416b4ffc0",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"MUB",name:"Micron",decimals:18,address:"0xcdf2f3e0fa43c47a6662a91c9e4a7c5f69762699",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"TSLAB",name:"Tesla",decimals:18,address:"0x5b1910eaad6450e50f816082aa078c41f10c292f",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"NVDAB",name:"NVIDIA",decimals:18,address:"0x02fca66c1d1afb4e2a7884261eb00f63598a7436",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SNDKB",name:"Sandisk",decimals:18,address:"0x3ee4df61bd4f867e349beae8bfe07bc31b4850fb",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"MSTRB",name:"Strategy",decimals:18,address:"0xe87afb3076aeb0f9b14e368de8145ae6a2826a14",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"GMEB",name:"GameStop",decimals:18,address:"0x46ceefda28dd7207059ed19b0acdc026955bb15c",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"AAPLB",name:"Apple",decimals:18,address:"0x431a3bee82e2ca41e49895cbece5bb0f76a89b7a",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"BNCB",name:"CEA Industries",decimals:18,address:"0x4902c5ebc598265ed2212b559b042de8a5eeec3f",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"}],settings:{maxResources:50}}],zo={configurations:qo},_o="bsc",se="USDT",jn=zo;function Rn(e,t=_o){const n=e.configurations.find(o=>o.chain===t&&o.enabled);if(!n)throw new Error(`AnomaPay does not list network "${t}" as enabled`);return n}const Ko=/^0x[0-9a-f]{40}$/i,Go=(e,t)=>e.toLowerCase().replace(/^0x/,"")===t.toLowerCase().replace(/^0x/,""),Vo=(e,t)=>e.find(n=>Go(n.address,t)),Ke=e=>Ko.test(e);function Qo(e){const t=Rn(jn,e.chain).tokens;return e.tokens.filter(n=>{const o=Vo(t,n.address);return!o||!!o.swapProviders.length!=!!n.swapProviders.length})}function Wn(e){return e.tokens.filter(t=>t.swapProviders.length>0)}const dn={bnb:"WBNB",비앤비:"WBNB",비엔비:"WBNB",바이낸스코인:"WBNB",binancecoin:"WBNB",이더:"ETH",이더리움:"ETH",ether:"ETH",ethereum:"ETH",테더:"USDT",달러:"USDT",페페:"PEPE",플로키:"FLOKI",베이비도지:"BABYDOGE",침스:"CHEEMS",바나나:"$BANANA",banana:"$BANANA",무바라크:"MUBARAK",브로콜리:"BROCCOLI",튜토리얼:"TUT",하키미:"哈基米",hajimi:"哈基米",랍스터:"龙虾",lobster:"龙虾",바이낸스라이프:"币安人生",binancelife:"币安人生",금:"XAUM",골드:"XAUM",gold:"XAUM",아노마:"XAN",anoma:"XAN",월드리버티:"WLFI",worldliberty:"WLFI",체인링크:"LINK",링크:"LINK",유니스왑:"UNI",유니:"UNI",에이브:"AAVE",테슬라:"TSLAB",tesla:"TSLAB",엔비디아:"NVDAB",엔비:"NVDAB",nvidia:"NVDAB",애플:"AAPLB",apple:"AAPLB",스페이스x:"SPCXB",스페이스엑스:"SPCXB",spacex:"SPCXB",서클:"CRCLB",써클:"CRCLB",circle:"CRCLB",마이크론:"MUB",micron:"MUB",게임스탑:"GMEB",gamestop:"GMEB",샌디스크:"SNDKB",sandisk:"SNDKB",나스닥:"QQQB",nasdaq:"QQQB",에스앤피:"SPYB",sp500:"SPYB","s&p":"SPYB","s&p500":"SPYB",스트래티지:"MSTRB",마이크로스트래티지:"MSTRB",strategy:"MSTRB",microstrategy:"MSTRB",tsla:"TSLAB",nvda:"NVDAB",aapl:"AAPLB",spcx:"SPCXB",crcl:"CRCLB",mu:"MUB",gme:"GMEB",sndk:"SNDKB",qqq:"QQQB",spy:"SPYB",mstr:"MSTRB",bnc:"BNCB",cea:"BNCB",cea인더스트리:"BNCB"};function Xo(e,t){const n=t.trim().toLowerCase();if(!n)return;const o=s=>e.tokens.find(a=>a.symbol.toLowerCase()===s.toLowerCase());return o(n)??o(`$${n}`)??(Object.hasOwn(dn,n)?o(dn[n]):void 0)??e.tokens.find(s=>s.address.toLowerCase()===n)??e.tokens.find(s=>s.name.toLowerCase()===n)}const ot=e=>e.includes(".")?e.replace(/0+$/,"").replace(/\.$/,""):e,Ye=e=>{const[t,n]=e.split(".");return t.replace(/\B(?=(\d{3})+(?!\d))/g,",")+(n?`.${n}`:"")},ln=e=>e.toLocaleString("en-US",{useGrouping:!1,maximumFractionDigits:18}),At=(e,t)=>Math.floor(e*10**t*(1+1e-12))/10**t;function Ue(e){return Ye(ot(e.toFixed(2)))}function Zo(e){return e>0&&e<.01?"<$0.01":`${e<0?"−":""}$${Ye(Math.abs(e).toFixed(2))}`}function at(e){return e>=1e3?Ye(Math.floor(e).toString()):e>=1?Ye(ot(e.toFixed(4))):ue(e)}const Fn=e=>Math.min(18,Math.max(2,3-Math.floor(Math.log10(e))));function ue(e){return e<=0||!Number.isFinite(e)?"0":e>=1e3?Ye(ot(e.toFixed(2))):Ye(ot(e.toFixed(Fn(e))))}const We={cash:e=>Ue(At(e,2)),amount:e=>at(e>=1e3||!(e>0)?e:At(e,e>=1?4:Fn(e))),dollars:e=>Zo(e>=.01?At(e,2):e)};function Te(e){const t=ot(Math.abs(e).toFixed(1));return t==="0"?"0%":`${e>0?"+":"−"}${t}%`}const Jo=e=>e.slice(-12);function es(e){return e.length>16?`${e.slice(0,6)}…${e.slice(-6)}`:e}const Rt={USDT:{emoji:"💵",shelf:"cash"},USDC:{emoji:"💵",shelf:"cash"},USD1:{emoji:"💵",shelf:"cash"},USDe:{emoji:"💵",shelf:"cash"},WBNB:{emoji:"🔶",shelf:"coin",short:"BNB",name:"BNB",ko:"비앤비"},ETH:{emoji:"💎",shelf:"coin",name:"Ethereum",ko:"이더리움"},XAN:{emoji:"🕶️",shelf:"coin",name:"Anoma",ko:"아노마"},XAUM:{emoji:"🥇",shelf:"coin",name:"Gold",ko:"금",named:!0},LINK:{emoji:"🔗",shelf:"coin",name:"Chainlink",ko:"체인링크"},UNI:{emoji:"🦄",shelf:"coin",name:"Uniswap",ko:"유니스왑"},AAVE:{emoji:"👻",shelf:"coin",name:"Aave",ko:"에이브"},WLFI:{emoji:"🦅",shelf:"coin",name:"World Liberty",ko:"월드리버티"},PEPE:{emoji:"🐸",shelf:"meme",name:"Pepe",ko:"페페"},FLOKI:{emoji:"🐕",shelf:"meme",name:"Floki",ko:"플로키"},CHEEMS:{emoji:"🐶",shelf:"meme",name:"Cheems",ko:"침스"},BABYDOGE:{emoji:"🐾",shelf:"meme",name:"Baby Doge",ko:"베이비도지"},$BANANA:{emoji:"🍌",shelf:"meme",short:"BANANA",name:"Banana",ko:"바나나"},MUBARAK:{emoji:"🌙",shelf:"meme",name:"Mubarak",ko:"무바라크"},TUT:{emoji:"🎓",shelf:"meme",name:"Tutorial",ko:"튜토리얼"},BROCCOLI:{emoji:"🥦",shelf:"meme",name:"Broccoli",ko:"브로콜리"},币安人生:{emoji:"🌴",shelf:"meme",short:"BinanceLife",name:"BinanceLife (币安人生)",ko:"바이낸스라이프"},哈基米:{emoji:"🐱",shelf:"meme",short:"Hajimi",name:"Hajimi (哈基米)",ko:"하지미"},龙虾:{emoji:"🦞",shelf:"meme",short:"Lobster",name:"Lobster (龙虾)",ko:"랍스터"},QQQB:{emoji:"📊",shelf:"stock",name:"Nasdaq 100",ko:"나스닥 100"},SPYB:{emoji:"🏛️",shelf:"stock",name:"S&P 500",ko:"S&P 500"},TSLAB:{emoji:"🚗",shelf:"stock",name:"Tesla",ko:"테슬라"},NVDAB:{emoji:"🎮",shelf:"stock",name:"NVIDIA",ko:"엔비디아"},AAPLB:{emoji:"🍎",shelf:"stock",name:"Apple",ko:"애플"},SPCXB:{emoji:"🚀",shelf:"stock",name:"SpaceX",ko:"스페이스X"},CRCLB:{emoji:"⭕",shelf:"stock",name:"Circle",ko:"서클"},MUB:{emoji:"🧠",shelf:"stock",name:"Micron",ko:"마이크론"},SNDKB:{emoji:"💾",shelf:"stock",name:"Sandisk",ko:"샌디스크"},MSTRB:{emoji:"🟠",shelf:"stock",name:"Strategy",ko:"스트래티지"},GMEB:{emoji:"🕹️",shelf:"stock",name:"GameStop",ko:"게임스탑"},BNCB:{emoji:"🏦",shelf:"stock",name:"CEA Industries",ko:"CEA 인더스트리"}};function Le(e,t="en",n){if(Ke(e))return{symbol:e,emoji:"🪙",shelf:"coin",short:es(e),name:t==="ko"?"목록에 없는 코인":"a coin that is not on the list",named:!1};const o=Object.hasOwn(Rt,e)?Rt[e]:void 0,s=o?.short??e,a=(t==="ko"?o?.ko:void 0)??o?.name??n?.name??e,r=o?.shelf??(n?.kind==="bstock"?"stock":"coin");return{symbol:e,emoji:o?.emoji??"🪙",shelf:r,short:s,name:a,named:o?.named??r==="stock"}}const ye=e=>e.named?e.name:e.short,Hn=(e,t)=>Ke(t.symbol)?`${t.name} (${t.short})`:`${t.symbol===se?Ue(e):at(e)} ${t.short}`;function Wt(e,t,n="en"){const o=Object.keys(Rt),s=a=>o.includes(a)?o.indexOf(a):o.length;return Wn(e).map(a=>Le(a.symbol,n,a)).filter(a=>a.shelf===t).sort((a,r)=>s(a.symbol)-s(r.symbol))}class ts extends Error{constructor(t){super(`No answer within ${Math.round(t/1e3)} seconds`),this.name="NoAnswer"}}async function Yn(e,t,n){const o=new AbortController,s=()=>o.abort();let a;const r=new Promise((i,p)=>{a=setTimeout(()=>{p(new ts(e)),s()},e)});try{return await Promise.race([t(o.signal),r])}finally{clearTimeout(a)}}const ns=[{url:"https://bsc.rpc.sentio.xyz",most:5},{url:"https://bsc.api.pocket.network",most:50}],os=[{every:4e3,times:48},{every:16e3,times:84},{every:192e3,times:35}],ss=200;function as(e){const t=o=>Math.floor((e-ss)/o),n=os.flatMap(({every:o,times:s})=>Array.from({length:s},(a,r)=>(t(o)-r)*o));return[...new Set(n)].filter(o=>o>0).sort((o,s)=>o-s)}const un=864e5;function qn(e){const{at:t,total:n}=e.at(-1),o=s=>n-e.find(a=>a.at>=t-s).total;return{total:n,day:o(un),week:o(7*un)}}function rs(e,t,n){const o=(s,a)=>s&&a&&s.at<a.at?[s,a]:void 0;return{inner:o(e.find(s=>s.at>=t),e.findLast(s=>s.at<=n)),outer:o(e.findLast(s=>s.at<=t),e.find(s=>s.at>=n))}}const zn="0xcA11bde05977b3631167028862bE2a173976CA11",je=e=>(typeof e=="number"?e.toString(16):e.replace(/^0x/,"").toLowerCase()).padStart(64,"0"),hn=(e,t)=>je(e)+je(64)+je(4)+t.padEnd(64,"0"),is=e=>{const t=[hn(e,"c44956d1"),hn(zn,"0f28c97d")];return`0x252dba42${je(32)}${je(2)}${je(64)}${je(64+t[0].length/2)}${t.join("")}`};function cs(e){const t=typeof e=="string"?(e.slice(2).match(/.{64}/g)??[]).map(r=>Number(BigInt(`0x${r}`))):[],[n,,,,,o,s,,a]=t;if(o===0)return{block:n};if(o!==32||a===void 0)throw new Error("a node answered with something else");return{block:n,mark:{at:a*1e3,total:s}}}const pn=54e4,ds=36e5;class ls{constructor(t,n={}){this.chain=t,this.o=n,this.fetchFn=n.fetchFn??((o,s)=>fetch(o,s)),this.nodes=n.nodes??ns,this.now=n.now??Date.now,this.began=this.now()}known=new Map;of="";last;began;asking;fetchFn;nodes;now;within(t){return this.last&&Math.abs(this.now()-this.last.at)<t?this.last.marks:void 0}get marks(){return this.within(ds)}get countedAt(){return this.last?.at??this.began}async read(){const t=this.within(pn);if(t)return t;this.asking??=this.count().finally(()=>this.asking=void 0);try{return await this.asking}catch(n){if(this.marks)return this.marks;throw n}}async quietly(){return this.within(pn)??await this.handed()??this.marks}async handed(){const t=await this.o.first?.().catch(()=>{});if(t?.length)return this.last={marks:t,at:this.now()},t}async count(){const t=await this.handed();if(t)return t;this.of!==this.chain.protocolAdapterAddress&&this.known.clear(),this.of=this.chain.protocolAdapterAddress;const[{block:n,mark:o}]=await this.ask(["latest"]);if(!o)throw new Error("there is no such contract");this.o.onTime?.(o.at);const s=as(n),a=s.filter(p=>!this.known.has(p)),r=new Map([...this.known,...(await this.ask(a)).map(({block:p,mark:y})=>[p,y])]);this.known=new Map(s.map(p=>[p,r.get(p)]));const i=[...this.known.values(),o].filter(p=>p!==void 0);if(i.some((p,y)=>y>0&&(p.at<=i[y-1].at||p.total<i[y-1].total)))throw this.known.clear(),new Error("the counts do not fit together");return this.last={marks:i,at:this.now()},i}async ask(t){let n;for(const{url:o,most:s}of this.nodes){const a=Array.from({length:Math.ceil(t.length/s)},(r,i)=>t.slice(i*s,(i+1)*s));try{return(await Promise.all(a.map(r=>this.askNode(o,r)))).flat()}catch(r){n=r}}throw n}async askNode(t,n){const o=is(this.chain.protocolAdapterAddress),s=n.map((r,i)=>({jsonrpc:"2.0",id:i,method:"eth_call",params:[{to:zn,data:o},r==="latest"?r:`0x${r.toString(16)}`]})),a=await Yn(8e3,async r=>{const i=await this.fetchFn(t,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(s),signal:r});if(!i.ok)throw new Error(`a node refused: ${i.status}`);return[await i.json()].flat()});return n.map((r,i)=>{const p=a.find(b=>b.id===i);if(!p?.result)throw new Error(p?.error?.message??"a node left an answer out");const y=cs(p.result);if(r!=="latest"&&y.block!==r)throw new Error("a node answered for another block");return y})}}const W=e=>e.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),us={lt:"<",gt:">",amp:"&",quot:'"',nbsp:" "},hs=e=>e.replace(/<br\s*\/?>/g," ").replace(/<[^>]*>/g,"").replace(/&(?:#(\d+)|(\w+));/g,(t,n,o)=>n?String.fromCodePoint(Number(n)):us[o]??t),ps={plus:"M12 5v14M5 12h14",minus:"M5 12h14",down:"M12 4v15m0 0 6.5-6.5M12 19l-6.5-6.5",out:"M6 18 18 6m0 0H8.5M18 6v9.5",back:"M15 5l-7 7 7 7",chev:"M9 6l6 6-6 6",dn:"M7 10l5 5 5-5",x:"M6 6l12 12M18 6 6 18",check:"M5 12.5l4.5 4.5L19 7.5",copy:"M9 9h10v10H9zM5 15V5h10",eye:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",bell:"M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2.2 2.2 0 0 0 4 0",dots:"M5 12h.01M12 12h.01M19 12h.01",set:"M4 7.5h7.5M16.5 7.5H20M4 16.5h3.5M12.5 16.5H20M14 5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM10 14a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",lock:"M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3",key:"M15.5 4a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM12.3 11.7 4.5 19.5M7 17l2.5 2.5M9.6 14.4l2 2",del:"M9 6h11v12H9l-6-6zM12.5 9.5l4 5m0-5-4 5",swap:"M7 4v15m0 0-3.5-3.5M7 19l3.5-3.5M17 20V5m0 0-3.5 3.5M17 5l3.5 3.5",search:"M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM16 16l4 4",pen:"M5 19l1-4L16.5 4.5l3 3L9 18zM14 7l3 3",alert:"M12 4.5 21 19.5H3zM12 10v4.5M12 17h.01",wait:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4.5l3 2",up:"M12 20V5m0 0-6.5 6.5M12 5l6.5 6.5",again:"M19 12a7 7 0 1 1-2.2-5.1M19 4v4.5h-4.5",play:"M8 5.8v12.4L18 12z",menu:"M4 8.5h16M4 15.5h16"},De=(e,t=24,n=2)=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true" style="width:${t}px;height:${t}px;stroke-width:${n}"><path d="${ps[e]}"/></svg>`,$t=(e,t=9.2)=>`<i class="bar" role="img" aria-label="${e}" style="width:${t}em"></i>`,Se=(e,t,n="")=>`<div class="kv"${n?` id="${n}"`:""}><span>${e}</span><span>${t}</span></div>`,Xe=(e="",t="")=>`<span class="disc${t?` ${t}`:""}" aria-hidden="true">${e?`<i>${e.replace(/\ufe0f/g,"")}</i>`:""}</span>`,ms="M12 6h40a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H30L16 60V50h-4a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z",fs="M17 22h30a5 5 0 0 1 5 5v2a5 5 0 0 1-5 5H17a5 5 0 0 1-5-5v-2a5 5 0 0 1 5-5z",Ft=(e=30)=>`<svg viewBox="0 0 64 64" width="${e}" height="${e}" aria-hidden="true"><path d="${ms}" fill="#c4fc50"/><path d="${fs}" fill="#131313"/></svg>`,bs=`abandon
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
`),_n=e=>e.normalize("NFKC").toLowerCase().split(/[^\p{L}]+/u).filter(Boolean),Kn=new Set(bs);function pt(e){const t=[...new Set(_n(e))];return{words:t.length,known:t.filter(n=>Kn.has(n)).length}}const ys=/(?<![\w/])(?:0x)?(?:[\da-f]\s?){63}[\da-f](?![\da-z])/i;function ws(e){if(ys.test(e))return"key";const{words:t,known:n}=pt(e);if(t>=12&&n>=t*.8)return"words";let o=0;return _n(e).some(s=>(o=Kn.has(s)?o+1:0)>=8)?"words":void 0}const gs=e=>e.split(/\s+/),Gn=e=>new Map(e.flatMap(([t,n])=>gs(n).map(o=>[o,t]))),ks=Gn([["buy","buy buying get getting grab purchase ape invest spend put throw"],["sell","sell selling dump unload liquidate close exit"],["swap","swap convert exchange trade turn switch"],["alert","alert alerts notify ping remind watch warn inform"],["price","price prices quote"],["deposit","deposit"],["withdraw","withdraw send transfer"],["plan","schedule scheduled recurring regularly regular auto automatic automatically dca"],["not","dont cannot not never"],["off","cancel stop delete remove undo abort clear off nevermind"],["if","if when once whenever after until till unless"],["up","up rise rises rising gain gains climb climbs jump jumps pump pumps increase increases"],["down","down drop drops dropping fall falls falling lose loses crash crashes dips dumps decrease decreases"],["above","above over exceed exceeds higher"],["below","below under beneath lower"],["hit","hit hits reach reaches reached touch touches gets becomes equals"],["limit","limit"],["to","to"],["by","by"],["at","at"],["all","all everything entire whole"],["except","but except keep keeping leave leaving"],["foreign","won krw eur euro euros gbp pound pounds jpy yen cny yuan € £ ¥ ₩"],["later","tomorrow tonight later soon next"],["oddtime","hour hours minute minutes day days week weeks month months year years weekday weekdays weekend weekends biweekly hourly yearly twice every each last"],["memes","meme memes memecoin memecoins"],["stocks","stock stocks equity equities"],["filler",`of for worth with into in my mine me the a an please pls plz on some and i i'd i'll i'm i've im want wanna would like can could may will do or you u we us our let's lets go goes going gonna
     ahead just now right away today immediately asap quickly quick fast hey hi hello yo ok okay yes yeah yep sure thanks thank thx bot sir this that it its it's is be are amount order
     place make do give gimme from using use via coin coins token tokens share shares usd usdt dollar dollars buck bucks $ current currently market holding holdings position have has hold own got more
     another again only exactly about around extra back value then rest bag bags stack balance wallet account funds money am`]]),Be="(?:해|해요|해줘|해줘요|해줘라|해주세요|해주십시오|해주라|해줄래|해줄래요|해주실래요|해주시겠어요|해라|하자|하고|하기|하라고|할게|할게요|할께|할래|할래요|할까|할까요|합니다|하겠습니다|하려고|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|좀|요)?",xe="(?:줘|줘요|줘라|주세요|주십시오|주라|주라고|줄래|줄래요|주실래요|주시겠어요|줄게|줄게요|주실|주면|주시면|주고|줄)",$s=/(?:으로|이랑|에서|까지|부터|을|를|은|는|이|가|도|만|로|의|에|랑|하고|과|와|나|요)$/u,vs=[[["buy"],new RegExp(`^(?:사(?:${xe}|자|자고|라|라고|봐|봐요|보자|볼게|볼래|볼까|요|죠|고|기|게|다|다줘|면|두자|둬|놔)?|살(?:래|래요|게|게요|께|께요|까|까요|거야|거예요|겁니다)?|삽니다|산다|사겠습니다|(?:매수|구매|구입)${Be}|담아${xe}?|담자|담을래)$`)],[["sell"],new RegExp(`^(?:팔(?:아(?:${xe}|라|라고|요|봐|버려|버리자|치워|치우자)?|자|래|래요|게|게요|께|고|기|다|면|까|까요|거야|거예요|겁니다|겠습니다)|팝니다|판다|(?:매도|판매|처분|청산|현금화)${Be}|던져|던지자)$`)],[["swap"],new RegExp(`^(?:바꿔${xe}?|바꾸(?:자|고|기)|바꿀(?:래|게|까)요?|(?:환전|교환|스왑)${Be})$`)],[["alert"],new RegExp(`^(?:알려(?:${xe}|라|요)?|(?:알림|알람)(?:을|이|도)?${Be}|울려${xe}?|말해${xe}?|얘기해${xe}?|연락${Be})$`)],[["price"],/^(?:가격|가격은|가격이|가격을|시세|시세는|시세가|시세를|얼마|얼마야|얼마예요|얼마에요|얼마인가요|얼마임|얼마니|얼마지|얼마죠|얼마나)$/],[["deposit"],new RegExp(`^(?:입금|충전)${Be}$`)],[["withdraw"],new RegExp(`^(?:(?:출금|인출|송금|전송)${Be}|보내(?:${xe}|기|자|고)?)$`)],[["line"],new RegExp(`^(?:(?:손절|익절|손절매|스탑로스)(?:선|가)?(?:을|를)?${Be})$`)],[["plan"],new RegExp(`^(?:정기|정기적으로|자동|자동으로|꾸준히|예약${Be})$`)],[["off"],new RegExp(`^(?:(?:취소|중지|중단|해제|삭제)${Be}|그만(?:해|둬|두자|하자|할래)?|지워${xe}?|지우(?:기|자)|꺼${xe}?|끄(?:기|자|고)|없애${xe}?|멈춰${xe}?|됐어|됐어요|관둬|관두자)$`)],[["not"],new RegExp(`^(?:안|안(?:돼|되|될|사|살|팔)[가-힣]*|ᄂ+|못|싫(?:어|어요|다|은데|은데요|습니다)|마|마라|마요|마세요|말자|말래|말아${xe}?|않(?:아|을래|을게|고)|(?:사|팔)지(?:마|마라|마요|마세요|말고|말자|말아|않아|않을래)?)$`)],[["up","if"],/^(?:오르면|오르거든|오를때|올라가면|올라오면|올랐을때|상승하면|상승시|뛰면)$/],[["up"],/^(?:오르|오를|오르거나|올라|올라갈|올라가거나|상승|상승할|급등)$/],[["above","if"],/^(?:넘으면|넘어가면|넘어서면|넘기면|넘을때|이상이면|이상되면|이상일때|초과하면|초과면|돌파하면|돌파시|뚫으면|뚫리면)$/],[["above"],/^(?:이상|이상으로|초과|위|위로|돌파|넘을|넘어|넘게|넘어갈)$/],[["down","if"],/^(?:내리면|내리거든|내릴때|내려가면|내려오면|떨어지면|떨어질때|떨어졌을때|하락하면|하락시|빠지면)$/],[["down"],/^(?:내리|내릴|내리거나|내려|내려갈|떨어|떨어질|떨어져|떨어지거나|하락|하락할|급락)$/],[["below","if"],/^(?:이하면|이하이면|이하로가면|이하일때|미만이면|미만일때|밑돌면|깨지면|깨면)$/],[["below"],/^(?:이하|이하로|미만|미만으로|아래|아래로|밑|밑으로)$/],[["hit","if"],/^(?:되면|되거든|될때|됐을때|가면|오면|닿으면|도달하면|도달시|찍으면|찍을때|이면|일때|뜨면)$/],[["hit"],/^(?:될|도달|도달할|찍을)$/],[["limit"],/^(?:지정가|지정가로)$/],[["if"],/^(?:만약|만약에|만일|때|때에|때마다|경우|경우에)$/],[["all"],/^(?:전부|전부다|다|전량|모두|모두다|몽땅|싹|싹다|전체|죄다)(?:를|을|요)?$/],[["except"],/^(?:남기고|남겨|남겨두고|남겨놓고|빼고|제외|제외하고|제외한|놔두고)$/],[["foreign"],/^(?:원|원어치|만원|만원어치|천원|유로|엔|위안|파운드)$/],[["later"],/^(?:내일|모레|글피|이따|이따가|나중|나중에|다음|다음주|다음주에|다음달|다음달에|다음에|곧)$/],[["oddtime"],/^(?:매시간|매시|격주|격일|격월|매년|평일|평일에|주말|주말에|마다|말일|월말|월초|시간|하루|일주일)$/],[["memes"],/^(?:밈|밈코인|밈코인을|밈코인도)$/],[["stocks"],/^(?:주식|주식을|주식도)$/],["filler",/^(?:어치(?:만|를|씩)?|씩|치|좀|조금|조금만|약간|살짝|코인|코인을|토큰|종목|지금|바로|당장|그냥|일단|오늘|제발|빨리|얼른|어서|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|해|해줘|해줘요|해주세요|해줄래|해줄래요|해라|하자|할게|할게요|할래|할래요|합니다|하고|하기|하는|싶어|싶다|싶어요|싶은데|싶은데요|싶습니다|줘|줘요|주세요|줄래|줄래요|주라|주실래요|내|제|내가|제가|나|나는|저|저는|나의|저의|네|넵|예|응|어|음|야|봇|봇아|저기|저기요|혹시|한번|한번만|한|번|만큼|정도|정도만|쯤|가진|가지고|가지고있는|있는|보유|보유한|보유중인|갖고|거|것|걸|그거|이거|걸로|으로|로|을|를|은|는|이|가|도|만|의|에|에서|주문|주문해|주문해줘|주문할게|넣어줘|거래|거래해줘|시장가|시장가로|현재가|현재가로|현재|안녕|안녕하세요|고마워|감사|감사합니다|고고|돈|불|설정|설정해|설정해줘|맞춰|맞춰줘|걸어|걸어줘|켜|켜줘|가격에|시세로|그리고|나머지|나머지는|남은|산|샀던|모은|들고|들고있는|이제|그럼|그러면|자|아|오|와|님|봇님|수|있나요|있어요|있어|있을까요|있니|있을까|좋겠다|좋겠어|좋겠어요|좋겠습니다|고맙겠습니다|감사하겠습니다|다시|또|다른|다른거|아무|아무거나|뭐|뭐든|돼|돼요|되나요|될까요|받아|받아요|나와|나와요|[\u110f\u1112\u1172\u116e\u110b\u1100]+)$/]],xs=Gn([["am","§am 오전 오전에"],["pm","§pm 오후 오후에"],["morning","morning mornings 아침 아침에 아침마다"],["noon","noon midday 정오 정오에 점심 점심에"],["afternoon","afternoon afternoons"],["evening","evening evenings 저녁 저녁에 저녁마다"],["night","night nights 밤 밤에 밤마다"],["midnight","midnight 자정 자정에"],["dawn","새벽 새벽에"],["day","낮 낮에"]]),As=[[/^(?:sun|sundays?|일요일.*|일욜)$/,0],[/^(?:mon|mondays?|월요일.*|월욜)$/,1],[/^(?:tues?|tuesdays?|화요일.*|화욜)$/,2],[/^(?:wed|wednesdays?|수요일.*|수욜)$/,3],[/^(?:thu|thurs?|thursdays?|목요일.*|목욜)$/,4],[/^(?:fri|fridays?|금요일.*|금욜)$/,5],[/^(?:sat|saturdays?|토요일.*|토욜)$/,6]],Ss="(?:sun|mon|tue|wed|thu|fri|sat)[a-z]*",Ts=[[/([a-z]{2,})\/usdt?\b/g,"$1"],[/(\d) ?\/ ?(day|week|month)\b/g,"$1 §$2 "],[/\$ (?=\d)/g,"$"],[/(\d) (?=(?:달러|달라|딸라|불|usdt|usd|dollars?|bucks?|테더|%|퍼센트|프로|percent|pct|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|위안|파운드|shares?|coins?|tokens?|pieces?|units?)(?![a-z\d]))/g,"$1"],[/(\d) (?=\$(?![\p{L}\d]))/gu,"$1"],[/(\d) (?=(?:개|주|원)(?=\s|어치|씩|만|을|를|으로|$))/g,"$1"],[/(\d) (?=(?:만|천|백)\s?(?:원|달러|불))/g,"$1"],[/(s&p|\bsp|에스앤피) ?500(?=\s|[를을은는이가도]|$)/g,"s&p"],[/(nasdaq|나스닥) ?100(?=\s|[를을은는이가도]|$)/g,"$1"],[/([가-힣])(?=[+-]?\$?\d)/g,"$1 "],[/(\d) ?분의 ?(\d)/g,"$2/$1"],[/\bstop[ -]?loss(?:es)?\b|\btake[ -]?profits?\b/g," §line "],[/\bget rid of\b|\bcash out\b/g," sell "],[/\b(?:to|into|for|in) cash\b/g," to usdt "],[/현금으로/g," usdt로 "],[/\bonce(?= *$)/g," "],[/\bbuy the dip\b/g," buy "],[/\b(?:let me know|tell me|message me|text me)\b/g," alert "],[/\b(?:alert|notify|ping|remind|warn) me\b/g," alert "],[/\bnever ?mind\b/g," nevermind "],[/\bas soon as\b/g," once "],[/\bhow (?:much|many)\b/g," price "],[/\b(?:do|does|did|can|could|should|would|will) not\b/g," don't "],[/\bof all\b/g," of "],[/올인|풀매수|몰빵/g," 사 전부 "],[/(?<![\d:])(\d{1,2}):(\d{2})(?: ?([ap]m)(?![a-z]))?(?:에)?(?![a-z\d])/g," §t$1:$2 §$3 "],[/\bhalf past (\d{1,2})(?: ?([ap]m)\b)?/g," §t$1:30 §$2 "],[/(?<![\d:])(\d{1,2}) ?o'?clock(?: ?([ap]m)\b)?/g," §t$1:00 §$2 "],[/(?<![\d:])(\d{1,2}) ?([ap]m)(?![a-z])/g," §t$1:00 §$2 "],[/(?<![\d:])(\d{1,2}) ?시 ?(\d{1,2}) ?분(?: ?(?:정도|쯤))?(?:에는|에|마다)?/g," §t$1:$2 "],[/(?<![\d:])(\d{1,2}) ?시 ?반(?: ?쯤)?(?:에는|에|마다)?(?=\s|$)/g," §t$1:30 "],[/(?<![\d:])(\d{1,2}) ?시(?: ?(?:정각|쯤))?(?:에는|에|마다)?(?=\s|$)/g," §t$1:00 "],[/(?<!§)\b([ap]m) (?=§t)/g," §$1 "],[/\bonce (?=(?:a|per|every) (?:day|week|month)\b)/g," "],[/\b(?:every|each|a|per) ?day\b|\beveryday\b|\bdaily\b/g," §day "],[/\b(?:every|each) (?=(?:morning|evening|night)s?\b)/g," §day "],[/\b(?:every|each) weekdays?\b|\b(?:every|each) weekends?\b/g," §odd "],[/\b(?:every|each|a|per) week\b|\bweekly\b/g," §week "],[/\b(?:every|each|a|per) month\b|\bmonthly\b/g," §month "],[new RegExp(`\\b(?:every|each) (?=${Ss}\\b)`,"g")," §week "],[/\b(?:on )?((?:sun|mon|tues|wednes|thurs|fri|satur)days)\b/g," §week $1 "],[/\b(?:\d+ times|\d+x|every other|every (?:\d+|two|three|few|second))\b/g," §odd "],[/하루(?= ?(?:한|1) ?번| ?\$?\d)/g," §day "],[/(?:(?:\d+|한|두|세|네|몇) ?(?:시간|분|초)|(?:[2-9]|\d{2,}|두|세|네|다섯|몇) ?(?:일|주일?|달|개월|년)) ?(?:마다|간격|에(?= ?(?:한|1) ?번))|(?:이틀|사흘|나흘|열흘|보름)(?:마다|에)?/g," §odd "],[/(?:1 ?주일?|일주일|주)마다|(?:1 ?주일?|일주일|한 ?주)에/g," §week "],[/1 ?일마다/g," §day "],[/(?:매일\s?){2}|매일(?:마다|에)?|날마다|하루마다|하루에/g," §day "],[/매주 ?[월화수목금토일]{2,}(?:에|마다)?(?=\s|$)/g," §odd "],[/매주 ([월화수목금토일])(?=\s|$)/g," §week $1요일 "],[/매주(?:에)?/g," §week "],[/매달(?:마다|에)?|매월(?:마다|에)?|(?:1 ?)?(?:달|개월)마다|(?:한|1) ?(?:달|개월)(?:마다|에)/g," §month "],[/([월화수목금토일]요일)마다/g," §week $1 "],[/(?<!\d)(?:한|1) ?번(?:씩|만)?(?=\s|$)/g," "],[/(?:두|세|네|\d+) ?번(?:씩|만)?(?=\s|$)|(?:주|월|일|하루에?) ?\d+ ?회/g," §odd "]];function Ps(e){const t=e.normalize("NFKC").toLowerCase().replace(/[’‘`´]/g,"'").replace(/[−–—]/g,"-").replace(/\u2044/g,"/").replace(/^\s*\/(\w+)(?:@\w+)?/,"$1").replace(/(?<![\d.,])([1-9]\d{0,2}(?:,\d{3})+)(?![\d,])/g,a=>a.replace(/,/g,"")),n=/\d,\d/.test(t),o=t.replace(/\b([ap])\s?\.\s?m\b\.?/g,"$1m").replace(/(?<![\p{L}\d])\.(?=\d)/gu,"0.").replace(/@[a-z]\w*/g," ").replace(/@/g," at ").replace(/[^\p{L}\p{N}\s$%&'+\-.:/€£¥₩]/gu," ").replace(/(?<=\p{L})-(?=\$?\d)/gu," -").replace(/(?<!\d)[.:]|[.:](?!\d)|\/(?![\p{L}\d])|(?<![\p{L}\d])\/|[+-](?!\$?\d)|(?<=\d)-/gu," "),s=a=>a.replace(/\s+/g," ");return{text:s(Ts.reduce((a,[r,i])=>s(a.replace(r,i)),s(` ${o} `))).trim(),broken:n}}const Ms=[["cash","달러|달라|딸라|불|usdt|usd|dollars?|bucks?|테더|\\$"],["percent","%|퍼센트|퍼|프로|percent|pct"],["foreign","(?:만|천|백)*원|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|엔|위안|파운드|€|£|¥|₩"],["count","개|주|k|m|shares?|coins?|tokens?|pieces?|units?|만(?:달러|불)?|천(?:달러|불)?|백(?:달러|불)?"]],Es=new RegExp(`^([+-]?)([$€£¥₩]?)([+-]?)(\\d+(?:\\.\\d+)?)(?:${Ms.map(([,e])=>`(${e})`).join("|")})?(?:어치|치|짜리|정도|쯤|가량|만큼|씩|만)*(로|으로|까지|에|이|가|을|를|은|는|의)?만?(?:이?요|예요|이에요)?$`,"u");function Bs(e){const t=Es.exec(e);if(!t)return;const[,n,o,s,a,r,i,p,y,b]=t,P=n||s;if(p||/[€£¥₩]/.test(o))return[{is:"foreign",text:e}];if(y)return[{is:"count",text:e}];const C=b==="에"?[{is:"at",text:b}]:b&&/^(?:로|으로|까지|이|가)$/.test(b)?[{is:"to",text:b}]:[];return[{is:i?"percent":r||o?"cash":"number",n:a,sign:P},...C]}const mn=/[가-힣]/;function Ns(e){function t(a){const r=a.replace(/^[$#](?=\D)/,""),i=r.replace($s,"");for(const p of[a,r,i,i.replace(/(?:코인|토큰|주식)$/u,"")]){const y=p?Xo(e,p):void 0;if(y)return{is:"coin",token:y}}}function n(a){if(a==="§day"||a==="§week"||a==="§month")return[{is:"every",every:a.slice(1)}];if(a==="§")return[];if(a==="§odd")return[{is:"oddtime",text:""}];if(a==="§line")return[{is:"line",text:""}];const r=/^§t(\d+):(\d+)$/.exec(a);if(r)return[{is:"clock",hour:Number(r[1]),minute:Number(r[2])}];const i=t(a);if(i)return[i];const p=Bs(a);if(p)return p;const y=/^(\d)\/(\d)(?:만|씩|을|를)?$/.exec(a);if(y&&Number(y[1])>0&&Number(y[1])<Number(y[2]))return[{is:"part",n:Number(y[1])/Number(y[2])}];if(/^(?:half|절반|반절|반)(?:만|을|은|정도|만요|이요|요)?$/.test(a))return[{is:"part",n:.5}];if(a==="quarter")return[{is:"part",n:.25}];if(a==="third")return[{is:"part",n:1/3}];const b=/^(\d{1,2})(?:st|nd|rd|th|일|일에|일날)$/.exec(a);if(b)return[{is:"monthday",n:Number(b[1])}];const P=As.find(([N])=>N.test(a));if(P)return[{is:"weekday",n:P[1]}];const C=xs.get(a);if(C)return[{is:"half",half:C}];if(/^[a-z]+n't$/.test(a))return[{is:"not",text:a}];const U=ks.get(a);if(U)return U==="filler"?[]:[{is:U,text:a}];const E=vs.find(([,N])=>N.test(a));if(E)return E[0]==="filler"?[]:E[0].map(N=>({is:N,text:a}))}function o(a,r){return r.has(a)||r.set(a,s(a,r)),r.get(a)}function s(a,r){const i=/^(\$?\d+(?:\.\d+)?)([a-z$][a-z\d$&]*)$/.exec(a)??/^([a-z]+)(\d+(?:\.\d+)?)$/.exec(a);if(i&&!mn.test(a)){const p=[n(i[1]),n(i[2])];return p.every(y=>y?.some(b=>b.is==="coin"||b.is==="number"||b.is==="cash"))?p.flatMap(y=>y):void 0}if(!(!mn.test(a)||a.length>24))for(let p=a.length-1;p>0;p--){const[y,b]=[a.slice(0,p),a.slice(p)];if(y.length===1&&!"다좀반금".includes(y))continue;const P=n(y);if(!P)continue;const U=(b.length>1||b==="사"&&P.some(E=>E.is==="coin"||E.is==="cash")?n(b):void 0)??o(b,r);if(U)return[...P,...U]}}return a=>{const{text:r,broken:i}=Ps(a),p=r.split(" ").filter(Boolean),y=[],b=new Map;for(let P=0;P<p.length;){const C=[3,2].map(E=>({n:E,name:p.slice(P,P+E)})).filter(({n:E,name:N})=>N.length===E&&!N.some(Y=>/^[§\d]/.test(Y))).map(({n:E,name:N})=>({n:E,coin:t(N.join(" "))??t(N.join(""))})).find(({coin:E})=>E);if(C){y.push(C.coin),P+=C.n;continue}const U=p[P++];y.push(...n(U)??o(U,b)??[{is:"odd",text:U}])}return{parts:Ls(y),broken:i}}}function Os(e,t){if(e===24&&!t)return 0;if(!(e>23))switch(t){case void 0:return e;case"am":case"dawn":return e>12?void 0:e%12;case"morning":return e>12?void 0:e;case"pm":case"afternoon":return e<12?e+12:e;case"noon":case"day":return e<10?e+12:e;case"evening":return e===12?void 0:e<12?e+12:e;case"night":return e===12?0:e>=6&&e<12?e+12:e;case"midnight":return e===12||e===0?0:void 0}}const Cs={morning:9,noon:12,evening:19,night:21,midnight:0},Is=e=>e?.is==="at"?e.text:void 0;function Ls(e){const t=e.some(b=>b.is==="every"),n=e.map((b,P)=>t&&b.is==="number"&&(e[P-1]?.is==="at"||Is(e[P+1])==="에")?{is:"clock",hour:Number(b.n),minute:0}:b),o=n.filter(b=>b.is==="clock"),s=[...new Set(n.flatMap(b=>b.is==="half"?[b.half]:[]))],a=n.filter(b=>b.is!=="clock"&&b.is!=="half");if(!o.length&&!s.length)return a;const[r]=o,i=s[0]&&Cs[s[0]],p=r?Os(r.hour,s[0]):i,y=r?.minute??0;return o.length>1||s.length>1||p===void 0||y>59?[...a,{is:"oddtime",text:""}]:[...a,{is:"time",hour:p,minute:y}]}const Ds=[[/^(잔고|잔액|내\s*잔고|내\s*계좌|지갑|손익|수익률?|(\S+\s+)?얼마나?\s*(있|남|벌|잃|가지고|갖고)\S*|(내\s*)?(손익|수익)(은|이)?\s*얼마\S*|(my\s+)?(balance|portfolio|holdings|wallet|profit|pnl)|what\s+do\s+i\s+have|(how\s+(much|many)|what)\b.*\bi\s+(have|own|hold))$/,"balance"],[/^(남의\s*눈|남의\s*눈으로\s*보기|남들\s*눈|남|누가\s*(봐|볼|보)\S*(\s*수\s*있\S*)?|who can see\b.*|(the\s+)?stranger|strangers?('s)?\s*view|what\s*(do\s*)?(others|strangers)\s*see|eye)$/,"eye"],[/^(입금|충전|입금\s*주소|돈\s*넣기|deposit(\s+address)?|add\s*(money|funds)|top\s*up)$/,"deposit"],[/^(출금|인출|송금|보내기|돈\s*빼기|withdraw(al)?|send|send\s*out|send\s*money)$/,"withdraw"],[/^(규칙|한도|내\s*한도|설정|rules|(my\s+)?limits|settings)$/,"rules"],[/^(알림|알람|가격\s*알림|(my\s+)?alerts?|price\s*alerts?)$/,"alerts"],[/^(예약|(예약|정기|자동)\s*(매수|구매)|(my\s+)?plans?|schedules?|scheduled\s*buys?)$/,"plans"],[/^(목록|코인|종목|토큰|주식|(뭐|뭘|무엇을)\s*(살\s*수\s*있(어|나|어요|나요)|사지|살까|사야\s*\S+)|((코인|종목)\s*)?추천\S*|가격|시세|tokens|coins|stocks|list|prices?|what\s+(can|should)\s+i\s+(buy|trade)|recommend.*)$/,"tokens"],[/^(도움말|도움|도와\s*줘|사용법|어떻게\s*(써|쓰|사용|하)\S*|뭐\s*할\s*수\s*있\S*|help(\s+me)?|commands|how\s+do(es)?\s+(this|it|you)\s+work|what\s+can\s+(you|i)\s+do)$/,"help"],[/^(메뉴|시작|처음|안녕|안녕하세요|menu|start|hi|hello|hey|gm)$/,"menu"],[/^(연습\s*(그만|끝|끝내기|종료|나가기)(\s*할래|\s*해줘)?|(leave|stop|end|quit|exit)\s+(the\s+)?(practice|demo))$/,"leave"],[/^(연습(\s*모드)?(\s*(할래|할게|시작|해볼래|하고\s*싶어)\S*)?|(start\s+)?(the\s+)?(practice|demo)(\s+mode)?|try)$/,"practice"],[/^(언어(\s*(변경|바꾸기|바꿔\s*줘))?|(한국어|영어|한글)(로)?(\s*(해\s*줘|바꿔\s*줘|변경|말해\s*줘|할래))?|(change\s+)?(the\s+)?language|(switch\s+to\s+|in\s+)?(english|korean))$/,"language"],[/^(탈퇴|내?\s*(정보|기록|데이터)\s*(모두|전부|다)?\s*(지우기|지워\s*줘?|삭제)|forget(\s*me)?|delete\s*(my\s*)?(data|account|everything))$/,"forget"],[/^(고마워요?|감사합니다|감사해요|감사|수고(했어요?|하셨습니다)?|thanks?(\s+you)?(\s+(so|very)\s+much)?|thx|ty)$/,"thanks"]],Us=/^(?:please\s+)?(?:show|open|see|check)\s+(?:me\s+)?(?:my\s+|the\s+)?|\s*(?:좀\s*)?(?:보여\s*줘|보여\s*주세요|알려\s*줘|알려\s*주세요|열어\s*줘|확인|볼래|please)$/g,js=/자동\s*(매매|거래)|알아서\s*(사|팔|매매|거래|투자)|\b(auto|copy)[- ]?trad(e|es|ing)\b|\b(trade|invest) for me\b/,Rs=/^(아니|아니요?|아뇨|안\s*해|안\s*할래|싫어|no|nope|nah)$/,Ws=16,be=(e,t)=>({kind:"unknown",reason:e,...t&&{word:t}});function Fs(e){const t=e.trim().toLowerCase().replace(/^\/(\w+)(@\w+)?/,"$1").replace(/[!?.~\s]+$/,"").replace(/\s+/g," ");if(e.trim()==="?")return{kind:"help"};if(Rs.test(t))return{kind:"cancel"};if(js.test(t))return be("alone");for(const n of[t,t.replace(Us,"").trim()])for(const[o,s]of Ds)if(o.test(n))return{kind:s}}const St=new WeakMap;function fn(e,t,n){const o=Fs(t);if(o)return o;if(t.length>300)return be("unclear");St.has(e)||St.set(e,Ns(e));const{parts:s,broken:a}=St.get(e)(t),r=(...g)=>s.some(u=>g.includes(u.is)),i=g=>s.filter(u=>u.is===g),p=i("coin").map(g=>g.token),y=[...new Set(p)].filter(g=>g.symbol!==se),b=i("odd").map(g=>g.text),P=g=>[...new Set(i(g).map(u=>Number(u.n)))],C=r("buy","sell","swap"),U=r("every"),[E]=[["if"],["up","down","above","below","hit"],["at"]].map(g=>s.findIndex((u,L)=>g.includes(u.is)&&(u.is!=="at"||N(L)))).filter(g=>g>=0);function N(g){const u=s[Y(g)?g-1:g+1];return u?.is==="cash"||u?.is==="number"}function Y(g){const u=s[g];return"text"in u&&/[가-힣]/.test(u.text)}const K=E!==void 0||r("limit");if(a&&(C||U||r("alert")||n))return be("no-amount");if(r("off")||r("not")&&(C||y.length>0))return r("alert")?{kind:"alerts"}:U||r("plan")?{kind:"plans"}:y.length>1?be("one-at-a-time"):{kind:"cancel",...y[0]&&{token:y[0]}};if(r("line"))return{kind:"rules"};if(y.length>1&&(C||U||r("alert"))||r("buy")&&r("sell")||C&&r("deposit","withdraw"))return be("one-at-a-time");if(r("foreign")&&(C||U||r("alert")||y.length>0||n))return be("only-usdt");const z=s.some(g=>"sign"in g&&g.sign==="-"),X=g=>{const u=y[0]??(b.length?void 0:g);return u?u.swapProviders.length?{token:u}:{no:be("not-tradable",u.symbol)}:b.length?{no:be("no-token",b.reduce((L,O)=>O.length>L.length?O:L))}:r("swap")||!p.length?{}:{no:be("cash-token")}},j=()=>{const[g,u]=[P("cash"),P("number")],L=g.length===1?g[0]:g.length===0&&u.length===1&&(u[0]>=1||n&&!C)?u[0]:void 0,O=i(g.length?"cash":"number")[0]?.n;return!L||O.length>Ws||z||r("percent","part","all","except","count")?{sure:!1}:{spend:O,sure:g.length+u.length===1}},v=()=>{const g=[...new Set([...P("percent").map(u=>u/100),...i("part").map(u=>u.n),...n?.purpose==="sell"&&!C?P("number").map(u=>u/100):[]])];if(!(z||r("cash","count")||r("number")&&(C||n?.purpose!=="sell")))return r("except")?g.length===1&&g[0]>0&&g[0]<1?1-g[0]:void 0:r("all")?g.every(u=>u===1)?1:void 0:g.length===1&&g[0]>0&&g[0]<=1?g[0]:void 0},w=(g,u)=>b.length||!u?{kind:"unsure",guess:g,odd:b}:g;function S(g){const{spend:u=C?void 0:g?.spend,sure:L}=j(),{token:O,no:V}=X(g?.token);return V||(O?u?w({kind:"buy",token:O,spend:u},L||g?.spend===u):{kind:"pick",purpose:"buy",token:O}:{kind:"pick",purpose:"buy",...u&&{spend:u},...r("memes")?{shelf:"meme"}:r("stocks")?{shelf:"stock"}:{}})}function d(g){const u=v()??(C?void 0:g?.fraction);if(r("except")&&!r("percent","part","cash","number","count"))return be("one-at-a-time");const{token:L,no:O}=X(g?.token);return O||(!L||!u?{kind:"pick",purpose:"sell",...L&&{token:L},...u&&{fraction:u}}:w({kind:"sell",token:L,fraction:u},!0))}function l(){if(!r("swap"))return r("sell")?"sell":"buy";const g=s.filter(u=>u.is==="coin"||u.is==="cash").at(-1);return g&&p.length+i("cash").length>1&&(g.is==="cash"||g.is==="coin"&&g.token.symbol===se)?"sell":"buy"}function $(g){const[u,L,O,V]=[new Set(i("every").map(c=>c.every)),new Set(i("weekday").map(c=>c.n)),new Set(i("monthday").map(c=>c.n)),i("time")],[ee]=u;if(!(u.size<=1&&L.size<=(ee==="week"?1:0)&&O.size<=(ee==="month"?1:0)&&[...O].every(c=>c>=1&&c<=28)&&(ee||!V.length))||K||r("sell","later","oddtime"))return be("time");const oe=ee?{every:ee,hour:V[0]?.hour??9,minute:V[0]?.minute??0,...ee==="week"&&{weekday:[...L][0]??1},...ee==="month"&&{monthday:[...O][0]??1}}:g?.time,{token:J,no:me}=X(g?.token);if(me)return me;const Pe=j(),Ae=Pe.spend??g?.spend;return!J||!Ae||!oe?{kind:"pick",purpose:"plan",...J&&{token:J},...Ae&&{spend:Ae},...oe&&{time:oe}}:w({kind:"plan",token:J,spend:Ae,time:oe},Pe.sure||Pe.spend===void 0)}function A(g){const{token:u,no:L}=X(g?.token);if(L)return{missing:L};const O={missing:{kind:"pick",purpose:"alert",...u&&{token:u}}};if(!u)return O;const V=s.flatMap((c,m)=>c.is==="cash"||c.is==="number"||c.is==="percent"?[{...c,i:m}]:[]),ee=E===void 0||!C?V:Y(E)?V.filter(c=>c.i<E).slice(-1):V.filter(c=>c.i>E).slice(0,1),he=r("down","below")||ee[0]?.sign==="-",oe=r("up","above")||ee[0]?.sign==="+",J=Number(ee[0]?.n);if(ee.length!==1||!(J>0)||oe&&he)return O;const me=he?"below":oe?"above":void 0,Pe=b.length?{odd:b}:{};if(ee[0].is==="percent")return me&&!(he&&J>=100)?{token:u,pct:J,when:me,...Pe}:O;const Ae=(r("by")||ee[0].sign!==""||r("up","down"))&&!r("above","below","hit","to","at");return{token:u,price:J,...me&&{when:me},...Ae&&{move:Ae},...Pe}}const M=g=>{const{missing:u,...L}=A(g);return u??{kind:"alert",...L}};if(U&&r("alert")&&!C)return be("time");const I=r("cash","number","percent");if(U)return $(n?.purpose==="plan"&&!C?n:void 0);if(r("alert")&&!(C&&K))return C&&I?be("one-at-a-time"):!y.length&&!b.length&&!I?{kind:"pick",purpose:"alert"}:r("price")&&!K&&!I?S():M();if((C||y.length>0&&I)&&r("later","time","oddtime","weekday","monthday")||C&&r("at")&&s[0].is==="at"&&Number(s[1].n)<=24)return be("time");if(C&&K){const g=M();return g.kind==="alert"?{...g,kind:"when",side:l()}:g.kind==="unknown"&&g.reason!=="no-token"?g:be("alone")}if(r("plan"))return $();if(C)return l()==="sell"?d():S();if(r("deposit"))return{kind:"deposit"};if(r("withdraw"))return{kind:"withdraw"};const R=y.length>0||r("cash","number","percent","part","all","memes","stocks","count")||n?.purpose==="plan"&&r("time","weekday","monthday");if(n&&R&&y.length<=1)return{buy:S,sell:d,plan:$,alert:M}[n.purpose](n);if(y.length===1){if(K&&I)return M();if(r("cash","number")){const g=S();return g.kind==="buy"?{kind:"unsure",guess:g,odd:b}:g}if(!b.length||r("price"))return S()}return!b.length&&!y.length&&r("memes","stocks","cash")?S():be("unclear")}function Hs(e){return/^ko\b/i.test(e??"")?"ko":"en"}const Ys=e=>e==="ko"?"Asia/Seoul":"UTC",qs=36e5,bn=e=>e.nextAt+(e.late??0),zs=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];function _s(e){try{return new Intl.DateTimeFormat("en-US",{timeZone:e}),!0}catch{return!1}}function vt(e,t){const n=new Intl.DateTimeFormat("en-US",{timeZone:e,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",weekday:"short"}).formatToParts(t),o=s=>n.find(a=>a.type===s).value;return{year:+o("year"),month:+o("month"),day:+o("day"),hour:+o("hour"),minute:+o("minute"),weekday:zs.indexOf(o("weekday"))}}function Ks(e,t){const n=vt(e,t);return`${n.year}-${String(n.month).padStart(2,"0")}-${String(n.day).padStart(2,"0")}`}function Vn(e,t,n,o,s,a){const r=Date.UTC(t,n-1,o,s,a),i=y=>{const b=vt(e,y);return r-Date.UTC(b.year,b.month-1,b.day,b.hour,b.minute)};let p=r;for(let y=0;y<2;y++)p+=i(p);return p+Math.max(0,i(p))}function Gs(e,t){const{year:n,month:o,day:s}=vt(e,t);return Vn(e,n,o,s,0,0)}function Qn(e,t,n){const o=vt(t,n);for(let s=0;s<=62;s++){const a=new Date(Date.UTC(o.year,o.month-1,o.day+s));if(e.every==="week"&&a.getUTCDay()!==(e.weekday??1)||e.every==="month"&&a.getUTCDate()!==(e.monthday??1))continue;const r=Vn(t,a.getUTCFullYear(),a.getUTCMonth()+1,a.getUTCDate(),e.hour,e.minute);if(r>n)return r}throw new Error("no due date found")}function Vs(e,t){return e.flatMap(n=>{if(n.hit!==void 0)return[{alert:n,price:n.hit}];const o=t(n.symbol);return o===void 0?[]:(n.when==="above"?o>=n.price:o<=n.price)?[{alert:n,price:o}]:[]})}const Qs={maxPerTrade:100,maxPerDay:300,stopLossPct:10,takeProfitPct:50},Ht={maxPerTrade:[30,50,100,300],maxPerDay:[100,300,500,1e3],stopLossPct:[5,10,20,30],takeProfitPct:[20,50,100,200]},Xs=(e,t)=>Object.hasOwn(Ht,e)&&(t===null||typeof t=="number"&&t>0&&(e==="stopLossPct"?t<100:t<=1e6));function yn(e,t,n){const o=(s,a)=>a!==null&&s-a>.001;if(o(t,e.maxPerTrade))return{rule:"maxPerTrade",limit:e.maxPerTrade};if(o(n+t,e.maxPerDay))return{rule:"maxPerDay",limit:e.maxPerDay}}function Zs(e,t,n){const o=[];for(const s of t){const a=n(s.symbol);if(a===void 0||s.amount<=0||s.cost<=0)continue;const r=s.amount*a,i=(r/s.cost-1)*100,p={symbol:s.symbol,cost:s.cost,value:r,changePct:i};e.stopLossPct!==null&&!s.alerted&&i<=-e.stopLossPct?o.push({line:"stop",...p}):e.takeProfitPct!==null&&!s.cheered&&i>=e.takeProfitPct&&o.push({line:"profit",...p})}return o}function Js(e,t,n){return t.flatMap(o=>{const s=n(o.symbol);if(s===void 0||o.cost<=0)return[];const a=(o.amount*s/o.cost-1)*100;return o.alerted&&a>-(e.stopLossPct??0)/2?[{symbol:o.symbol,line:"stop"}]:o.cheered&&a<(e.takeProfitPct??0)/2?[{symbol:o.symbol,line:"profit"}]:[]})}function Ze(e,t){const n=e.filter(a=>a.symbol!==t.symbol),o=e.find(a=>a.symbol===t.symbol)??{symbol:t.symbol,amount:0,cost:0};if(t.side==="buy")return[...n,{symbol:t.symbol,amount:o.amount+t.amount,cost:o.cost+t.cash,alerted:!1,cheered:!1}];const s=Math.max(0,o.amount-t.amount);return s<=o.amount*1e-9?n:[...n,{...o,amount:s,cost:o.cost*(s/o.amount)}]}const ea=1,ta=4,na=2,mt=e=>Math.round(e/na),Zt=20,Xn=5,oa=100,Zn=30,sa=360,aa=["number","soon","alone","size","coin","few","crowd"];function ra(e,t){const n=(o,s)=>({level:o,clue:s,minutes:e,others:t});return e<(t===void 0?sa:Zn)?n("easy","soon"):t!==void 0&&t<Xn?n("easy","alone"):t===void 0||t<oa?n("possible","few"):n("hard","crowd")}const Jn=.1,eo=e=>e?Math.min(.06,Jn/e):.01,to=.005,no=(e,t,n,o)=>{const s=t===1?to:.001;return e/t>=1-Math.max(s,n)&&e/t<=1+Math.max(s,o)};function ia({amount:e,cash:t,coin:n,withFee:o},s){const a=e/s,r=eo(t),i=[1,.75,.5,.25].find(y=>no(a,y,y===1&&!o?r:0,y<1&&o?r:0)),p=o?r:0;if(i&&!so(e,p)){if(!(n&&Math.abs(a-1)>to&&ao(e,p)))return{level:"easy",clue:"number",part:i};if(o)return{level:"possible",clue:"number",part:i}}return Math.abs(a-1)<=.1?{level:"possible",clue:"size"}:void 0}function ca({amount:e,cash:t,coin:n,withFee:o},s,a){const r=eo(t),i=no(e/s,1,Math.min(.06,r*(a+1)),0),p=so(e,o?r:0)||n&&!o&&ao(e);return i&&!p?{level:"easy",clue:"number",part:"rest"}:void 0}const da=[10,12,...Array.from({length:18},(e,t)=>15+5*t)],Jt=e=>10**(Math.floor(Math.log10(e))-1),oo=(e,t,n)=>{const o=e/Jt(e);return o>=t*(1-1e-9)&&o<=t*(1+n+1e-9)},so=(e,t=0)=>da.some(n=>oo(e,n,t)),ao=(e,t=0)=>oo(e,Math.floor(e/Jt(e)+1e-6),t);function ro(e,t,n=!1){if(!(e>0))return 0;const o=Jt(e),s=e/o+1e-9,a=n?Math.floor(s):Math.round(s);return Number((a*o).toPrecision(2))}const la=(e,t,n)=>ro(e*(1-Math.max(.03,n?Jn/n:0)),t,!0),Yt=[5,10,25,50],io=30,co=e=>e.kind==="in"?ea:ta;function rt(e,t=io){const n=[...e].sort((r,i)=>r.at-i.at),o=n.slice(-t),s=o.some(r=>r.kind==="in")?-1:n.findLastIndex(r=>r.kind==="in");if(s<0)return o;const a=n.slice(s+1,1-t).reduce((r,i)=>r+co(i),n[s].gone??0);return[{...n[s],...a&&{gone:a}},...o.slice(1)]}const en=(e,t)=>rt([...e??[],t]);function lo(e,t){const n=new Map(e.map(s=>[s.hash,s])),o=e.length<io?-1/0:e[1].at;return t.filter(s=>s.at>o&&(!n.has(s.hash)||s.paid&&!n.get(s.hash).paid))}const qe=e=>e.paid?.symbol===se?"buy":"sell",Ge=e=>e.findLast(t=>t.kind==="trade"),ze=e=>e.kind!=="out"||e.open!==!1,wn=e=>e.kind!=="trade",gn=12e4;function ua(e,t,n,o){const{inner:s,outer:a}=rs(e,t,Math.min(n,e.at(-1).at)),r=([y,b])=>b.total-y.total,i=([y,b],P)=>o.reduce((C,U)=>U.at>y.at-P&&U.at<=b.at+P?C+co(U):C,0),p=([y,b])=>o.reduce((P,C,U)=>C.gone&&b.at>C.at&&y.at<(o[U+1]?.at??1/0)?P+C.gone:P,0);return s?Math.max(0,r(s)-i(s,gn)-p(s)):a&&r(a)-i(a,-gn)<Xn?0:void 0}const Tt=e=>e.reduce((t,n)=>t+(n?.amount??0),0),ha=e=>[e.paid,e.got].find(t=>t?.symbol===se)?.amount;function pa(e,t,n){const o=[],s=(E,N)=>{if(!E||!ze(E))return;const Y=Math.max(0,Math.round((e.at-E.at)/6e4)),K=N(Y);K&&o.push({later:e,earlier:E,tie:{minutes:Y,...K}})},a=t.filter(ze);s(a.at(-1),E=>E<Zn?{level:"easy",clue:"soon"}:void 0);const r=E=>s(E,N=>ra(N,n(E.at,e.at)));if(e.kind!=="in"&&r(a.findLast(E=>E.kind==="in")),e.kind==="out"&&r(a.findLast(E=>E.kind==="trade")),!e.paid)return o;const{symbol:i,amount:p}=e.paid,y={amount:p,cash:ha(e),coin:i!==se,withFee:e.withFee},b=t.filter(E=>E.got?.symbol===i),P=t.filter(E=>E.paid?.symbol===i),C=b.filter(E=>E.at>(P.at(-1)?.at??-1/0));for(const E of[...b.map(N=>[N]),C]){const N=ia(y,Tt(E.map(Y=>Y.got)));for(const Y of E)s(Y,()=>N)}const U=P.length?ca(y,Tt(b.map(E=>E.got))-Tt(P.map(E=>E.paid)),P.length):void 0;if(U)for(const E of[...b,...P])s(E,()=>({...U,level:i===se?"possible":"easy"}));if(i!==se)for(const E of b)s(E,()=>({level:"possible",clue:"coin"}));return o}const kn=({tie:e})=>({easy:0,possible:10,hard:20})[e.level]+aa.indexOf(e.clue);function uo(e,t,n){const o=e.flatMap((N,Y)=>ze(N)?pa(N,e.slice(0,Y),n):[]).sort((N,Y)=>kn(N)-kn(Y)),s=new Map(e.map(N=>[N,[]]));for(const N of o)for(const Y of[N.later,N.earlier])s.get(Y).push(N);const a=(N,Y)=>N.later===Y?N.earlier:N.later,r=N=>{const Y=new Set(N);for(const K of Y)for(const z of s.get(K))z.tie.level==="easy"&&Y.add(a(z,K));return Y},i=N=>{const Y=[{s:t,left:N,way:[]}],K=[new Set,new Set];K[N].add(t);for(const{s:z,left:X,way:j}of Y){if(z!==t&&wn(z))return j;for(const v of s.get(z)){const[w,S]=[a(v,z),X-{easy:0,possible:1,hard:2}[v.tie.level]];S<0||K[S].has(w)||(K[S].add(w),Y.push({s:w,left:S,way:[...j,v]}))}}},p=r(e.filter(N=>ze(N)&&wn(N))),y=new Map;for(const N of o)N.tie.level==="easy"&&p.has(N.later)&&!y.has(N.later)&&y.set(N.later,N);const b=(N,Y)=>{for(const z of Y)z.tie.level!=="hard"&&y.set(z.later,z);const K=new Set([t,...Y.flatMap(z=>[z.later,z.earlier])]);return{asked:t,level:N,way:Y,clues:y,more:[...p].filter(z=>z.kind==="trade"&&!K.has(z)).length}},P=i(0);if(P)return b("easy",P);const C=i(1);if(C)return b("possible",C);const E=[...r([t])].flatMap(N=>s.get(N)).filter(N=>N.tie.clue==="crowd").sort((N,Y)=>N.tie.others-Y.tie.others)[0];return E?b("hard",[E]):b("possible",[])}function ma({level:e,way:[t]}){if(e!=="easy"||!t)return;const{clue:n,part:o}=t.tie;return n==="number"?o===1||o==="rest"?"less":void 0:"wait"}const fa=300;function Pt(e,t,{marks:n,practice:o,plan:s}={}){const a=rt(e,fa),r=a.filter(ze);if(!s&&r.length===0)return;const i=r.slice(r.findLastIndex(P=>P.kind==="in")+1),p=s?void 0:Ge(i)??i.at(-1),y=p??{kind:"trade",...s,at:t},b=(P,C)=>n&&ua(n,P,C,o?[]:a);return{about:p?p.kind==="trade"?"trade":"payment":"now",...uo(p?a:[...a,y],y,b)}}function ba(e){let t=[];for(const n of e)if(n.kind==="trade"&&n.paid&&n.got){const o=qe(n)==="buy",[s,a]=o?[n.got,n.paid]:[n.paid,n.got];t=Ze(t,{side:o?"buy":"sell",symbol:s.symbol,amount:s.amount,cash:a.amount})}else n.kind==="in"&&n.got&&n.got.symbol!==se?t=Ze(t,{side:"buy",symbol:n.got.symbol,amount:n.got.amount,cash:NaN}):n.kind==="out"&&n.paid&&n.paid.symbol!==se&&(t=Ze(t,{side:"sell",symbol:n.paid.symbol,amount:n.paid.amount,cash:0}));return t.filter(n=>n.cost>0)}const $n=(e,t)=>Math.abs(e-t)<=Math.max(Math.abs(e),Math.abs(t))*1e-6;function ya(e,t,n,o){const s=new Map(ba(n).map(a=>[a.symbol,a]));return Object.entries(t).flatMap(([a,r])=>{if(a===se||!(r>0))return[];const i=e.find(U=>U.symbol===a),p=s.get(a),y=i?.amount??0,b=r>y&&!$n(r,y),P=o(a),C=b?P===void 0||i?.cost===0?0:(i?.cost??0)+(r-y)*P:(i?.cost??0)*Math.min(1,r/y);return[{symbol:a,amount:r,cost:p&&$n(p.amount,r)?p.cost:C,alerted:!b&&i?.alerted===!0,cheered:!b&&i?.cheered===!0}]})}const Fe="+",qt=(e,t)=>Array.from({length:Math.ceil(e.length/t)},(n,o)=>e.slice(o*t,(o+1)*t)),ho=(e,t)=>Promise.race([Promise.resolve(t).catch(()=>{}),new Promise(n=>void setTimeout(()=>n(void 0),e).unref?.())]),zt=6e4,wa=864e5,ga={handed:10*6e4,going:10*6e4,unknown:30*6e4,done:30*6e4},ka={handed:[],going:["handed","lost"],unknown:["handed","going"],done:["handed","going","unknown","lost","failed"],failed:["handed","going","unknown"]},$a={handed:"handed",going:"sent",unknown:"unknown",lost:"failed",failed:"failed",done:"filled",seen:"filled"},Mt=({paid:e,leaves:t})=>e&&{symbol:e.symbol,amount:t??e.amount},va=(e,t)=>e?.symbol===t?.symbol&&Math.abs((e?.amount??0)-(t?.amount??0))<=(e?.amount??0)*1e-4,dt=(e,t)=>({kind:e.paid?e.got?"trade":"out":"in",at:t?.at??e.at,paid:e.paid,got:t?.got&&!(e.got&&Ke(t.got.symbol))?t.got:e.got,hash:e.hash,...e.unasked&&e.paid?{withFee:!0}:{},...e.open===void 0?{}:{open:e.open}}),He=e=>rt([...e.trail??[],...(e.going??[]).filter(t=>t.state==="done").map(t=>dt(t))]);function xa({chain:e,clock:t,countBuy:n,store:o}){const s=(v,w)=>!!v&&!!w&&Ke(v.symbol)&&!e.tokens.some(S=>S.symbol===w.symbol),a=(v,w)=>va(v,w)||s(v,w),r=(v,w)=>v.hash&&w.hash?v.hash===w.hash:v.at>=w.at-zt&&v.at<=w.at+wa&&a(v.paid,Mt(w))&&a(v.got,w.got),i=v=>v==="done"||v==="seen",p=v=>v===void 0||v==="lost"||v==="failed"?0:1;function y(v,w,S,d){w.paid&&w.got&&(w.paid.symbol===se&&n(v,(p(S)-p(d))*w.paid.amount,w.at),i(S)!==i(d)&&o.count("trades",i(S)?1:-1)),w.state=S,w.since=t(),v.going?.includes(w)||(v.going=[...v.going??[],w].slice(-20)),w.order&&o.updateOrder(w.order,l=>{l.status=$a[S],w.hash&&(l.txHash=w.hash)})}function b(v,w,S){w.hash=S.hash,y(v,w,"seen",v.going?.includes(w)?w.state:void 0);const d=dt(w,S);return v.trail=rt([...(v.trail??[]).filter(l=>l.hash!==S.hash),d]),d}function P(v,w){const S=v.trail?.find(d=>d.hash===w.hash);return S&&{...S,paid:Mt(w)}}function C(v,w,S,d,l){w.unasked?(y(v,w,"failed","seen"),v.going=v.going?.filter($=>$!==w)):(y(v,w,S,"seen"),w.hash=void 0,w.missed=d.missed),b(v,d,l)}function U(v,{state:w,...S}){const d=v.going?.find(g=>g.id===S.id);if(d?.state==="seen"&&w==="failed")return E(v,d);if(d&&!ka[w].includes(d.state))return;const l=Object.fromEntries(Object.entries(S).filter(([,g])=>g!==void 0)),$=d?.state,A=Object.assign(d??{since:0,state:w},l,d&&{at:d.at}),M=A.hash?v.trail?.find(g=>g.hash===A.hash):void 0,I=g=>g.unasked&&!d&&w!=="handed"&&w!=="failed"&&r(dt(g),A),R=v.going?.find(g=>g!==A&&(M?g.hash===A.hash:I(g)));if(!(M&&!R))return o.update(v.id,g=>{R?C(g,R,"unknown",A,P(g,R)??dt(R)):y(g,A,w,$)}),R?void 0:$??"new"}function E(v,w){const S=P(v,w),d=S&&Y(v,S);if(!(!d||d.state==="failed"))return o.update(v.id,l=>C(l,w,"failed",d,S)),"seen"}function N(v,w){const S=v.going?.find(d=>d.id===w&&d.state==="handed");if(S)return o.update(v.id,d=>{y(d,S,"failed","handed"),d.going=d.going?.filter(l=>l!==S)}),S}function Y(v,w){const S=d=>d.hash?2:d.state==="failed"?0:1;return(v.going??[]).filter(d=>d.state!=="seen"&&r(w,d)).sort((d,l)=>S(d)-S(l)).at(-1)}const K=(v,w)=>lo(v.trail??[],w).some(S=>!S.paid&&(v.going??[]).some(d=>d.paid&&r({...S,paid:Mt(d)},d)));function z(v,w,S){const d=S?.state;let l=w;return o.update(v.id,$=>{$.going=$.going?.filter(A=>!(A.unasked&&A.hash===w.hash)),l=b($,S??{id:w.hash??String(w.at),at:w.at,paid:w.paid,got:w.got,unasked:!0,state:"seen",since:0},w)}),{from:d,step:l}}function X(v){const w=(v.going??[]).flatMap(d=>{const l=ga[d.state];return l!==void 0&&t()-d.since>l?[{g:d,from:d.state,minutes:l/6e4}]:[]});if(!w.length)return[];const S=w.filter(({g:d,from:l})=>l!=="done"&&!d.missed);return o.update(v.id,d=>{for(const{g:l,from:$}of w)y(d,l,"lost",$);for(const{g:l}of S)l.missed=!0}),S}return{hear:U,drop:N,announced:Y,halfShown:K,see:z,giveUp:X,movingIn:v=>(v.going??[]).some(w=>!w.paid&&(["handed","going","unknown"].includes(w.state)||t()-w.since<zt))}}const Aa=15e3,Sa=2*6e4;function Ta(e,{done:t},n){const{clock:o,coin:s,hasAccount:a,pricesOf:r,screen:i,some:p,store:y,words:b}=e,P=j=>[{text:b(j).b.menu,data:`${Fe}menu`}];function C(j,v,w,S){const d=b(j),[l,$]=[v.paid,v.got];if(v.kind==="in"){const I=j.positions.some(R=>R.symbol===$.symbol&&R.cost>0);return $.symbol!==se?{text:d.arrivedCoin(p(j,$),Ke($.symbol)?"nothing":I?"price":"name"),buttons:[P(j)]}:{text:d.arrived($.amount,j.cash,S),buttons:[[{text:d.b.waitCrowd,data:`${Fe}wait`,style:"primary"}],[{text:d.b.buy,data:`${Fe}buy`}]]}}const A=i("");if(v.kind==="out")return w?{text:d.sentOut(p(j,l),v.open===!0),buttons:[P(j)]}:{text:d.leftUnasked(p(j,l)),buttons:A?[[{text:d.b.wallet,webApp:A,style:"primary"}]]:void 0};const M=qe(v);return M==="sell"&&$.symbol!==se?{text:d.swapped(p(j,l),p(j,$)),buttons:[P(j)]}:t(j,M,(M==="buy"?$:l).symbol,l.amount,$.amount,{first:S,hash:v.hash,onChain:!0,elsewhere:!w})}function U(j,v){const w=b(j).step;return v.paid?v.got?v.paid.symbol===se?w.buying(s(j,v.got.symbol)):w.selling(s(j,v.paid.symbol)):w.sending(p(j,v.paid)):w.adding(p(j,v.got))}const E=(j,v)=>j?.order&&v==="handed"?{replaces:j.order}:{};function N(j,v){const w=n.announced(j,v),S=o()-v.at;return w?{g:w,wait:(w.state==="handed"||w.state==="going")&&!w.order&&v.kind!=="in"&&S<Aa}:{wait:S<Sa&&!(v.kind==="in"&&!y.awaits(j.id))}}function Y(j,v){const w=lo(j.trail??[],v),S=w.filter(d=>d.at<j.account.createdAt-zt&&!n.announced(j,d));return S.length&&y.update(j.id,d=>d.trail=rt([...d.trail??[],...S])),w.filter(d=>!S.includes(d)).flatMap(d=>{const{g:l,wait:$}=N(j,d);if($)return[];const A=He(j),M=d.kind==="in"?!A.some(g=>g.kind==="in"):!Ge(A),{from:I,step:R}=n.see(j,d,l);return l&&d.kind==="in"&&y.update(j.id,g=>g.waitingTold=void 0),I==="done"&&d.kind!=="in"?[]:[{...C(j,R,l!==void 0,M),...E(l,I),happened:d.at}]})}async function K(j,v,w){const S=y.has(j)?y.user(j):void 0;if(!S||!a(S))return[];const d=S.account.payAddress,l=(u,L)=>u.positions.find(O=>O.symbol===L)?.amount??0,$=await r(Object.keys(v).filter(u=>u!==se&&v[u]>l(S,u)));if(!y.has(j))return[];const A=y.user(j);if(!a(A)||A.account.payAddress!==d)return[];const M=v[se]??0,I=ya(A.positions,v,w,u=>$[u]);(A.syncedAt===void 0||A.cash!==M||JSON.stringify(A.positions)!==JSON.stringify(I))&&y.update(j,u=>Object.assign(u,{cash:M,positions:I})),A.syncedAt=o();const R=b(A),g=Y(A,w);for(const{g:u,from:L,minutes:O}of n.giveUp(A))g.push({text:R.lost(U(A,u),O),buttons:[[{text:R.b.balance,data:"bal"},{text:R.b.menu,data:"menu"}]],...E(u,L)});return g}function z(j,v){if(!y.has(j))return[];const w=y.user(j);if(!a(w)||n.movingIn(w))return[];const[S,d]=[v.toFixed(4),w.account.depositAddress];if(w.waitingTold===S)return[];const l=()=>void y.update(j,M=>{M.account?.depositAddress===d&&(M.waitingTold=S)});if(v<.01)return l(),[];const $=b(w),A=i("?screen=deposit");return[{userId:j,about:"deposit",told:l,reply:{text:$.waiting(v),buttons:A?[[{text:$.b.moveIn,webApp:A,style:"success"}]]:void 0}}]}return{onBalances:K,onDepositWaiting:z,lacks:(j,v)=>n.halfShown(y.user(j),v)}}const Et=100,po=.026,Pa=7*864e5;function Ma(e){return mo({cash:0,positions:[],trail:[]},e-Pa)}function mo(e,t){return{...e,cash:e.cash+Et,given:(e.given??0)+Et,trail:en(e.trail,{kind:"in",at:t,got:{symbol:se,amount:Et}})}}const fo=(e,t)=>t===se?e.cash:e.positions.find(n=>n.symbol===t)?.amount??0,bo=e=>po/e;function yo(e,t,n){if(!(t>0)||!(n>=0)||t>e*(1+1e-9))throw new Error("not-enough");const o=Math.min(t,e-n);if(!(o>0))throw new Error("not-enough");return o}function vn(e,t,n,o,s,a){const r=t==="buy"?se:n,i=bo(t==="buy"?1:s),p=yo(fo(e,r),o,i),y=t==="buy"?p/s:p*s,b=p+i;return{paid:p,received:y,book:{...e,cash:t==="buy"?Math.max(0,e.cash-b):e.cash+y,positions:Ze(e.positions,t==="buy"?{side:t,symbol:n,amount:y,cash:b}:{side:t,symbol:n,amount:b,cash:y}),trail:en(e.trail,{kind:"trade",at:a,paid:{symbol:r,amount:p},got:{symbol:t==="buy"?n:se,amount:y}})}}}function Ea(e,t,n,o,s,a=1){const r=bo(a),i=yo(fo(e,t),n,r),p=i+r;return{...e,cash:t===se?Math.max(0,e.cash-p):e.cash,positions:t===se?e.positions:Ze(e.positions,{side:"sell",symbol:t,amount:p,cash:0}),trail:en(e.trail,{kind:"out",at:s,paid:{symbol:t,amount:i},open:o})}}const Ba={account:void 0,cash:0,trail:void 0,syncedAt:void 0,extent:void 0,waitingTold:void 0,going:void 0,waitForCrowd:void 0,unsaid:void 0},Na=50,Oa=7*864e5;class Ca{data={users:{},orders:{}};leaving=[];save(){}erase(){return!0}meet(t){const n=this.user(t);return this.has(t)||(this.data.users[String(t)]=n,this.save()),n}user(t){return this.has(t)?this.data.users[String(t)]:{id:t,rules:{...Qs},cash:0,positions:[],spent:[]}}update(t,n){const o=this.user(t);return n(o),this.has(t)&&this.save(),o}has(t){return Object.hasOwn(this.data.users,String(t))}whenLeaving(t){this.leaving.push(t)}remove(t){delete this.data.users[String(t)];for(const n of Object.values(this.data.orders))n.userId===t&&delete this.data.orders[n.id];for(const n of this.leaving)n(t);return this.erase()}dropAccount(t){for(const n of Object.values(this.data.orders))n.userId===t&&!n.practice&&delete this.data.orders[n.id];return Object.assign(this.user(t),Ba,{positions:[]}),this.erase()}users(){return Object.values(this.data.users)}putOrder(t){if(!this.has(t.userId))return;this.data.orders[t.id]=t;const n=Object.values(this.data.orders).filter(o=>o.userId===t.userId).sort((o,s)=>s.createdAt-o.createdAt);for(const{id:o}of n.slice(Na))delete this.data.orders[o];this.save()}dropOldOrders(t){const n=Object.values(this.data.orders).filter(o=>t-o.createdAt>Oa);if(n.length){for(const{id:o}of n)delete this.data.orders[o];this.save()}}order(t){return Object.hasOwn(this.data.orders,t)?this.data.orders[t]:void 0}count(t,n=1){this.data.counts={...this.data.counts,[t]:this.counted(t)+n}}counted(t){return this.data.counts?.[t]??0}get settings(){return this.data.settings}keepSettings(t){this.data.settings=t,this.save()}awaits(t){return(this.user(t).going??[]).some(n=>n.state==="handed"||n.state==="going"||n.state==="unknown")}pending(t){return Object.values(this.data.orders).filter(n=>n.userId===t&&n.status==="pending")}updateOrder(t,n){const o=this.order(t);if(o)return n(o),this.save(),o}}const wo=e=>Array.from(crypto.getRandomValues(new Uint8Array(e)),t=>t.toString(16).padStart(2,"0")).join(""),Ia=()=>wo(9),xn=()=>wo(4),go=.97,La=3*6e4;function Da(e,t){const{bookTag:n,chain:o,clock:s,coin:a,countBuy:r,hasAccount:i,leadsNowhere:p,markOf:y,miniAppUrl:b,money:P,noPrice:C,practising:U,priceOf:E,screen:N,some:Y,spentToday:K,store:z,toDeposit:X,tokenOf:j,toMenu:v,words:w}=e;function S(c,m,f){const T=w(c),D=K(c,P(c,f)),F=yn(c.rules,m,D);return F&&(F.rule==="maxPerTrade"?T.overTrade(F.limit,m):T.overDay(F.limit,D,D+m))}function d(c,m,f){const T=w(c),D=S(c,m,f),{cash:F}=P(c,f);if(!D&&m<=F)return;const q=f?{text:T.b.topUp,data:"practice:top"}:X(c);return{text:n(c,f)+(D??T.tooLittle(F,m))+T.noOrder,buttons:[[D?{text:T.b.limits,data:"rules"}:q],v(c)]}}const l=(c,m,f)=>({reply:{text:n(c,f.practice===!0)+m,buttons:[[{text:w(c).b.again,data:u(c,f)}],v(c)]}});async function $(c,m,f,T){if(!(f>0))return{reply:{text:w(c).noAmount,buttons:[v(c)]}};const D={side:"buy",symbol:m.symbol,sellAmount:String(f),practice:T};if(!T&&!o.enabled)return l(c,w(c).paused,D);const F=d(c,f,T);if(F)return{reply:{...F,asks:{purpose:"buy",token:m}}};const q=await E(m.symbol);if(q===void 0)return l(c,C(c,m.symbol),D);const ie=I(c.id,"buy",m.symbol,f,f/q,T);return{order:ie,reply:A(c,ie)}}function A(c,m){const[f,T]=[Number(m.sellAmount),Number(m.expected)];return g(c,m,w(c).buyCard(a(c,m.symbol),f,T,f/T,!!b))}async function M(c,m,f,T){const D=w(c),F=a(c,m.symbol),q=P(c,T).positions.find(Qe=>Qe.symbol===m.symbol);if(!q||q.amount<=0)return{reply:{text:n(c,T)+D.notHeld(F),buttons:[[{text:D.b.balance,data:"bal"},{text:D.b.menu,data:"menu"}]]}};const ie=Qe=>({side:"sell",symbol:m.symbol,sellAmount:String(Qe),practice:T});if(!T&&!o.enabled)return l(c,D.paused,ie(q.amount*f));const ce=await E(m.symbol),ke=ce===void 0?void 0:q.amount*ce,re=f>=1?q.amount:Math.min(ro(q.amount*f),la(q.amount,!0,ke)||1/0),$e=re/q.amount;if(ce===void 0)return l(c,C(c,m.symbol),ie(re));const Ee=re*ce,it=q.cost*$e,Ve=I(c.id,"sell",m.symbol,re,Ee,T);return{order:Ve,reply:g(c,Ve,D.sellCard(F,re,$e,Ee,it>0?(Ee/it-1)*100:void 0,!!b))}}function I(c,m,f,T,D,F){const q=s(),ie={id:Ia(),userId:c,side:m,symbol:f,sellAmount:ln(T),expected:ln(D),status:"pending",createdAt:q,expiresAt:q+La,...F?{practice:F}:{}};return z.putOrder(ie),ie}async function R(c,m){const f=O(c,m);if("text"in f)return{reply:f};const T=j(f.symbol);return T?(z.updateOrder(f.id,D=>D.status="cancelled"),M(c,T,go,f.practice===!0)):{reply:p(c,f.symbol)}}function g(c,m,f){const{b:T}=w(c),D=N(`?order=${m.id}`),F=t(c,m);return{text:n(c,m.practice===!0)+f+(F?.text??""),card:m.id,buttons:[[D?{text:T.approveOnPhone,webApp:D,style:"success"}:{text:T.approve,data:`ok:${m.id}`,style:"success"}],...F?.better==="wait"?[[{text:T.waitCrowd,data:`wait:${m.id}`}]]:[],...F?.better==="less"&&m.side==="sell"?[[{text:T.keepSome,data:`less:${m.id}`}]]:[],[{text:T.cancel,data:`no:${m.id}`}]]}}function u(c,{side:m,symbol:f,sellAmount:T,practice:D=!1}){if(m==="buy")return`buy:a:${f}:${T}:${y(D)}`;const F=(D?c.practice:c)?.positions.find(q=>q.symbol===f)?.amount??0;return`sell:f:${f}:${Number(Math.min(100,F>0?Number(T)/F*100:100).toFixed(4))}:${y(D)}`}const L=({status:c})=>c==="handed"||c==="sent"||c==="unknown";function O(c,m){const f=w(c),T=m?z.order(m):void 0;return!T||T.userId!==c.id?{text:f.orderGone,buttons:[v(c)]}:T.status!=="pending"?{text:L(T)?f.tooLate:f.orderClosed,buttons:[v(c)]}:s()>T.expiresAt?(z.updateOrder(T.id,D=>D.status="expired"),{text:f.orderExpired,buttons:[[{text:f.b.again,data:u(c,T),style:"primary"}],v(c)]}):T}function V(c,m){const f=z.order(m);if(!f||f.userId!==c)return;const T=z.user(c);if(!(f.practice?!T.practice:!i(T))){if(f.status==="pending"&&f.side==="buy"){const D=d(T,Number(f.sellAmount),f.practice===!0);if(D)return z.updateOrder(f.id,F=>F.status="cancelled"),{refused:D}}return{order:f,left:Math.max(0,f.expiresAt-s())}}}async function ee(c,m){const f=z.user(c),T=w(f),D=O(f,m);if("text"in D)return{ok:!1,reply:D};const F=await E(D.symbol),q=O(f,m);if("text"in q)return{ok:!1,reply:q};if(!q.practice||!f.practice)return{ok:!1,reply:{text:T.approveOnPhone}};if(F===void 0)return{ok:!1,reply:g(f,q,C(f,q.symbol))};const ie=Number(q.sellAmount);try{if(q.side==="buy"&&yn(f.rules,ie,K(f,f.practice)))throw new Error("changed");const{book:ce,paid:ke,received:re}=vn(f.practice,q.side,q.symbol,ie,F,s()),$e=!Ge(f.practice.trail??[]);return z.updateOrder(q.id,Ee=>Ee.status="filled"),z.count("practiceTrades"),z.update(f.id,Ee=>{Ee.practice=ce,q.side==="buy"&&r(Ee.practice,ie)}),{ok:!0,received:re,reply:J(f,q.side,q.symbol,ke,re,{practice:!0,first:$e})}}catch{return z.updateOrder(q.id,ce=>ce.status="cancelled"),{ok:!1,reply:{text:n(f,!0)+T.orderChanged,buttons:[v(f)]}}}}function he(c,m){const f=O(c,m);return"text"in f?f:(z.updateOrder(f.id,T=>T.status="cancelled"),{text:n(c,f.practice===!0)+w(c).cancelled,buttons:[v(c)]})}function oe(c,m){const f=w(c),T=z.pending(c.id).filter(D=>s()<=D.expiresAt&&(!m||D.symbol===m));return T.length?[...T.flatMap(F=>{const{text:q}=he(c,F.id);return F.messageId===void 0?[]:[{text:q,replaces:F.id}]}),{text:z.awaits(c.id)?f.cancelledRest:f.cancelled,buttons:[v(c)]}]:[{text:z.awaits(c.id)?f.tooLate:f.nothingOpen,buttons:[[{text:f.b.alerts,data:"alerts"},{text:f.b.plans,data:"plans"}],v(c)]}]}function J(c,m,f,T,D,F){const q=w(c),ie=a(c,f),ce=Y(c,{symbol:f,amount:m==="buy"?D:T}),ke=Y(c,{symbol:se,amount:m==="buy"?T:D}),re=m==="buy"?{paid:ke,got:ce}:{paid:ce,got:ke};return{text:n(c,F.practice===!0)+(m==="buy"?q.bought(ie,D,T):q.sold(ie,T,D))+(F.practice?q.cashLeft(c.practice.cash):F.elsewhere?q.elsewhere(m):F.onChain?"":q.soonInBalance)+(F.elsewhere?"":q.record(re,F.practice===!0,F.first===!0))+(F.hash?q.recordNote:""),buttons:[[{text:q.b.eye,data:`${Fe}eye`}],...F.hash?[[{text:q.b.publicRecord,url:`https://bscscan.com/tx/${F.hash}`}]]:[],[{text:q.b.menu,data:`${Fe}menu`}]]}}async function me(c,m,f,T){const D=j(f)&&await E(f),F=z.user(c);if(!F.practice||!U(F))return{error:"not-practising"};if(!j(f))return{error:"not-traded"};if(D===void 0)return{error:"no-price"};try{const{book:q,received:ie}=vn(F.practice,m,f,T,D,s());return z.count("practiceTrades"),z.update(c,ce=>{ce.practice=q,m==="buy"&&r(ce.practice,T)}),{received:ie}}catch{return{error:"not-enough"}}}async function Pe(c,m,f,T){const D=m===se?1:await E(m),F=z.user(c);if(!F.practice||!U(F))return{error:"not-practising"};if(D===void 0)return{error:"no-price"};try{const q=Ea(F.practice,m,f,T,s(),D);return z.update(c,ie=>ie.practice=q),{ok:!0}}catch{return{error:"not-enough"}}}async function Ae(c,m){const f=j(m.sell),T=m.share??100;return!f||!(T>0&&T<=100)?{reply:p(c,m.sell)}:M(c,f,T/100,m.practice===!0)}return{overLimit:S,makeBuy:$,buyCard:A,makeSell:M,sellLess:R,sameAgain:u,isOnItsWay:L,openOrder:V,approvePractice:ee,cancel:he,cancelOpen:oe,done:J,offerSale:Ae,practiceTrade:me,practiceSend:Pe}}const Ua=["PEPE","TSLAB","WBNB","NVDAB","FLOKI","XAUM","ETH","QQQB"],An=e=>String(e).padStart(2,"0"),ko=e=>e?`${e.every[0]}${(e.every==="week"?e.weekday:e.every==="month"?e.monthday:void 0)??""}-${An(e.hour)}${An(e.minute)}`:"";function Sn(e){const t=/^(?:(d)|(w)([0-6])|(m)([1-9]|1\d|2[0-8]))-([01]\d|2[0-3])([0-5]\d)$/.exec(e??"");if(!t)return;const n={hour:Number(t[6]),minute:Number(t[7])};return t[1]?{every:"day",...n}:t[2]?{every:"week",weekday:Number(t[3]),...n}:{every:"month",monthday:Number(t[5]),...n}}const Je=(e,t,n,o)=>`plan:s:${e}:${t??""}:${ko(n)}:${o}`;function ja(e){const{bookTag:t,chain:n,coin:o,lang:s,markOf:a,money:r,practising:i,priceOf:p,pricesOf:y,ready:b,screen:P,spentToday:C,toDeposit:U,tokenOf:E,toMenu:N,words:Y}=e;function K(l){const{b:$,list:A}=Y(l),M=I=>Wt(n,I,s(l)).map(R=>`${R.emoji} ${W(ye(R)).replaceAll(" "," ")}`).join("  ");return{text:A(M("meme"),M("stock"),M("coin")),buttons:b(l)?[[{text:$.buy,data:"buy",style:"primary"},{text:$.menu,data:"menu"}]]:[N(l)]}}function z(l,$){const A=Y(l),{purpose:M,shelf:I,spend:R,time:g}=$,u=a(i(l)),L=I==="meme"||I==="stock"||I==="coin",O=L?Wt(n,I,s(l)):Ua.filter(oe=>E(oe)).map(oe=>o(l,oe)),V=[["meme",A.b.memes],["stock",A.b.stocks],["coin",A.b.coins]],ee=oe=>M==="plan"?Je(oe,R,g,u):M==="buy"&&R?`buy:a:${oe}:${R}:${u}`:`${M}:c:${oe}`,he=oe=>`pick:${M}:${oe}${R||g?`:${R??""}:${ko(g)}`:""}`;return{text:t(l,i(l))+(M==="buy"?A.pickCoin(R===void 0?void 0:Number(R)):M==="alert"?A.pickAlertCoin:A.pickPlanCoin),buttons:[...qt(O.map(oe=>({text:`${oe.emoji} ${ye(oe)}`,data:ee(oe.symbol)})),2),V.map(([oe,J])=>({text:oe===I?`✓ ${J}`:J,data:he(oe)})),[L?{text:A.b.back,data:he("")}:{text:A.b.menu,data:M==="buy"?"menu":`${M}s`}]],asks:{purpose:M,...R&&{spend:R},...g&&{time:g}}}}function X(l,$){const{maxPerTrade:A,maxPerDay:M}=l.rules,I=r(l,$);return Math.min(I.cash,A??1/0,M===null?1/0:M-C(l,I))}async function j(l,$){const A=Y(l),M=i(l),I=X(l,M),R=ee=>ee.filter(he=>he<=I),g=R(Yt).length?R(Yt):R([1,2,3]),u=r(l,M),{maxPerDay:L}=l.rules,O=g.length===0&&L!==null&&u.cash>=1,V=O?{text:A.b.limits,data:"rules"}:M?{text:A.b.topUp,data:"practice:top"}:U(l);return{text:t(l,M)+(O?A.dayUsedUp(o(l,$.symbol),L,C(l,u)):A.pickAmount(o(l,$.symbol),await p($.symbol),u.cash)),buttons:[g.length?g.map(ee=>({text:`${ee} ${se}`,data:`buy:a:${$.symbol}:${ee}:${a(M)}`})):[V],[{text:A.b.back,data:"pick:buy"},{text:A.b.alertMe,data:`alert:c:${$.symbol}`}]],asks:{purpose:"buy",token:$}}}async function v(l,$){const A=Y(l),M=i(l),I=r(l,M).positions,R=I.filter(O=>E(O.symbol));if(R.length===0){const O=I.length?P(""):void 0;return{text:t(l,M)+(I.length?A.noneTraded:A.nothingToSell),buttons:O?[[{text:A.b.wallet,webApp:O}],N(l)]:[[{text:A.b.buy,data:"buy",style:"primary"},{text:A.b.menu,data:"menu"}]]}}const g=await y(R.map(O=>O.symbol)),u=O=>(g[O.symbol]??0)*O.amount,L=[...R].sort((O,V)=>u(V)-u(O)).map(O=>{const V=o(l,O.symbol);return[{text:`${V.emoji} ${ye(V)}  ${g[O.symbol]===void 0?at(O.amount):`${Ue(u(O))} ${se}`}`,data:$?w(O.symbol,$,M):`sell:c:${O.symbol}`}]});return{text:t(l,M)+A.pickSell($),buttons:[...L,N(l)],asks:{purpose:"sell",...$&&{fraction:$}}}}const w=(l,$,A)=>`sell:f:${l}:${Number(($*100).toFixed(4))}:${a(A)}`;async function S(l,$){const A=Y(l),M=i(l),I=o(l,$.symbol),R=r(l,M).positions.find(u=>u.symbol===$.symbol);if(!R)return{text:t(l,M)+A.notHeld(I),buttons:[[{text:A.b.balance,data:"bal"},{text:A.b.menu,data:"menu"}]]};const g=await p($.symbol);return{text:t(l,M)+A.pickShare(I,R.amount,g===void 0?void 0:R.amount*g),buttons:[[25,50].map(u=>({text:`${u}%`,data:w($.symbol,u/100,M)})),[{text:A.b.most,data:w($.symbol,go,M)},{text:A.b.all,data:w($.symbol,1,M)}],[{text:A.b.back,data:"sell"}]],asks:{purpose:"sell",token:$}}}function d(l,$,A,M=!1){const I=Y(l),R=i(l),g=o(l,$.token.symbol),[u,L]=$.kind==="buy"?[I.wish.buy(g,Number($.spend)),`buy:a:${g.symbol}:${$.spend}:${a(R)}`]:$.kind==="sell"?[I.wish.sell(g,$.fraction),w(g.symbol,$.fraction,R)]:[I.planLine(g,Number($.spend),I.when($.time)),Je(g.symbol,$.spend,$.time,a(R))];return{text:t(l,R)+I.unsure(u)+(A.length?I.oddWords(A):"")+(M?I.readByClaude:""),buttons:[[{text:I.b.yes,data:L,style:"primary"},{text:I.b.no,data:"drop"}]]}}return{list:K,pickCoin:z,pickAmount:j,pickHolding:v,pickShare:S,confirm:d}}const Ne="██████████",_=e=>`${Ue(e)} USDT`,G=e=>W(e.shelf==="stock"?`${e.name} (${e.symbol})`:e.short===e.name?e.short:`${e.name} (${e.short})`),Oe=(e,t)=>W(Hn(e,t)),$o=e=>e.slice(0,3).map(t=>W(ye(t))).join(", "),Ce=e=>`${We.cash(e)} USDT`,Bt=e=>`about ${mt(e)>1?`${mt(e)} deposits, payments and trades`:"one deposit, payment or trade"}`,Nt=e=>`입금, 송금, 거래를 합쳐 ${Math.max(1,mt(e))}건쯤`,Tn=e=>{const[t,n]=e<90?[Math.max(1,e),"minute"]:e<2880?[Math.round(e/60),"hour"]:[Math.round(e/1440),"day"];return`${t} ${n}${t>1?"s":""}`},Pn=e=>e<90?`${Math.max(1,e)}분`:e<2880?`${Math.round(e/60)}시간`:`${Math.round(e/1440)}일`,ft=e=>String(e).padStart(2,"0"),ct=e=>e[0].toUpperCase()+e.slice(1),bt={en:"My disk does not take the change at the moment, so an older copy still lies there. I try again every minute until it is gone.",ko:"지금 제 디스크에 쓸 수가 없어서 예전 사본이 아직 남아 있습니다. 지워질 때까지 1분마다 다시 해 보겠습니다."},Ra=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],Wa=["일요일","월요일","화요일","수요일","목요일","금요일","토요일"],Fa=e=>`${e}${e%10===1&&e!==11?"st":e%10===2&&e!==12?"nd":e%10===3&&e!==13?"rd":"th"}`;function Re(e,t,n){return new Intl.DateTimeFormat(n==="ko"?"ko-KR":"en-US",{timeZone:t,month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(e)}const lt={b:{tryIt:"🧪 Try it with pretend money",openReal:"Open a real account",otherLang:"한국어",buy:"Buy",sell:"Sell",balance:"Balance",eye:"Stranger view",alerts:"Price alerts",plans:"Scheduled buys",add:"Add money",out:"Send out",limits:"My limits",help:"Help",wallet:"Open my wallet",menu:"← Menu",back:"← Back",practiceOn:"🧪 Practice",practiceOff:"Leave practice",topUp:"+100 pretend USDT",approve:"Approve",approveOnPhone:"Approve on my phone",cancel:"Cancel",again:"Try again",words:"Write down my 24 words",moveIn:"Move it into my hidden account",openDeposit:"Open the deposit screen",openSend:"Open the send screen",eyeOnPhone:"Open it in my wallet",search:"Look for my address in my last trade",publicRecord:"Open the public record",sellAll:"Sell all",sellHalf:"Sell half",keep:"Keep it",skip:"Skip this time",onceMore:"Buy once more",stopPlan:"Stop this plan",alertMe:"Alert me instead",newAlert:"+ New alert",newPlan:"+ New scheduled buy",memes:"Memecoins",stocks:"Stocks",coins:"Coins",all:"All",most:"Most",tradeList:"What can I trade?",perTrade:"Per buy",perDay:"Per day",fall:"When it falls",rise:"When it rises",noLimit:"No limit",off:"Off",waitCrowd:"Tell me when it is a better moment",keepSome:"Keep a little back",forget:"Delete everything",yes:"Yes, that is right",no:"No",claudeNow:"Ask Claude",claudeNo:"No, thanks",claudeOn:"Let Claude help",claudeOff:"Stop asking Claude"},practiceTag:`🧪 <i>Practice</i>

`,start:e=>`<b>Everyone sees the trade. Not who made it.</b>

Ordinary trading bots leave your wallet address on every trade, for anyone to look up and copy. Here you trade inside AnomaPay on BNB Chain: the public record shows what was traded, how much and when, never who did it.

Memecoins, stocks like Tesla and NVIDIA, BNB, ETH and gold. I watch prices and speak first, but only your phone can move your money.`+(e?`

<i>This copy of the bot runs in practice mode only.</i>`:""),noAccount:"You have no account here yet. Open a real one, or try it with pretend money first.",practiceOn:e=>`🧪 <b>Practice is on</b>

You have ${We.cash(e)} pretend USDT. Prices are real, the money is not, and nothing goes on the chain.

Tap a coin to buy it, or type <code>buy 10 PEPE</code>.`,practiceToppedUp:e=>`You now have ${We.cash(e)} pretend USDT.`,practiceOff:"Practice is off. Your practice money stays where it is: send <code>practice</code> to go back.",accountOpen:`✅ <b>Step 1 of 3 done: your account is open</b>

The key that moves money is on this phone and nowhere else. I hold see-only keys. They show me everything that happens in this account, so I can warn you in time, but I can never spend it.

<b>Step 2.</b> Write down your 24 words, then put in a little USDT.`,accountHere:`✅ <b>I look after this account from now on</b>

It is the one that is open on your phone. I hold see-only keys. They show me everything that happens in it, so I can warn you in time, but I can never spend it.

If this was not you, somebody else is using your Telegram: look at the list of devices in Telegram’s settings.`,accountChanged:`🔄 <b>I look after another account now</b>

It is the one that was just chosen on your phone. It has a deposit address of its own. The old account and its money are still there: its 24 words open it.

If this was not you, somebody else is using your Telegram: look at the list of devices in Telegram’s settings.`,languageSet:"English from now on.",menu:`<b>What would you like to do?</b>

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
I can look and ask. I cannot trade: every order waits until you approve it on your phone. Telegram keeps chats with bots on its servers, so it could read this one.

<i>AnomaEASY is an independent, open-source project. It is not made by Anoma, AnomaPay, Binance or Telegram, and it takes no fee of its own.</i>`,unclear:`I did not understand that.

Try <code>buy 10 PEPE</code>, <code>sell all PEPE</code> or <code>balance</code>.`,noToken:e=>`${e?`“${W(e)}” is not`:"That is not"} on AnomaPay’s list, so it cannot be traded there.`,notTradable:e=>`${W(e)} can be held and sent inside AnomaPay, but not traded there right now.`,cashToken:"USDT is the money you trade with. Which coin would you like to buy or sell?",noAmount:"How much? For example <code>buy 10 PEPE</code> spends 10 USDT, and <code>alert PEPE -10%</code> waits for a 10% fall.",oneAtATime:`One order at a time, please: one coin, bought with USDT or sold for USDT.

For example <code>sell all PEPE</code>, and when that is done <code>buy 20 Tesla</code>.`,onlyUsdt:"I count in USDT. One USDT is about one dollar, so <code>buy 10 PEPE</code> spends about 10 dollars.",onlyTimes:`I can ask you to buy one coin for a fixed amount, every day, every week or every month (from the 1st to the 28th). Nothing else runs on a schedule.

<code>buy 5 BNB every day at 9</code>
<code>buy 20 Tesla every Monday at 8pm</code>
<code>buy 50 gold every month on the 15th</code>`,alone:"I never trade by myself. I can tell you when a price is reached, and then you decide. Type for example <code>alert BNB above 1000</code>.",notAlone:"I never trade by myself. I tell you as soon as the price is there, and then you decide.",unsure:e=>`<b>Did I read that right?</b>

${e}`,wish:{buy:(e,t)=>`Buy ${G(e)} for ${_(t)}`,sell:(e,t)=>`Sell ${t>=1?"all":`${Number((t*100).toFixed(1))}%`} of your ${G(e)}`},oddWords:e=>`

What I do not know: ${e.slice(0,5).map(t=>`“${W(t.slice(0,30))}”`).join(", ")}`,readByClaude:`

<i>I could not read your sentence, so Claude read it for me.</i>`,claudeToo:`

<i>I asked Claude as well. That did not help.</i>`,claudeAsk:`

May I ask Claude, an AI made by Anthropic, when I cannot read a sentence? Only that sentence goes there, exactly as you typed it, without your name or account. You can change this under Help.`,claudeOn:e=>`From now on I ask Claude when I cannot read a sentence.${e?" Please type yours again.":""}`,claudeOff:"All right. Nothing you type goes to Claude.",helpClaude:e=>e?`

A sentence I cannot read goes to Claude, an AI made by Anthropic, which tells me what it means. Only that sentence is sent, exactly as you typed it. I add neither your name nor your account, so leave them out of it too. What looks like secret words, a key or an address never goes there.`:`

If you allow it, a sentence I cannot read goes to Claude, an AI made by Anthropic, which tells me what it means. Only that sentence is sent, exactly as you typed it, without your name or account.`,nothingOpen:`No order is waiting, so nothing will be traded.

Price alerts and scheduled buys can be stopped in their lists.`,tooLate:"It is already on its way and cannot be stopped. I will tell you here when it is done.",thanks:"You are welcome.",secret:(e,t,n)=>`🔒 <b>That looked like ${e==="words"?"the secret words of an account":"the secret key of an account"}. ${t?"I deleted your message":"Please delete your message"}${n?"s":""}${t?"":" now"}</b>

I kept nothing of it. But chats with bots pass through Telegram’s servers, so it may no longer be secret. If it belongs to your account, open a new one in the wallet’s settings. Then open the old one again, press Send and choose “My other account on this phone”.${e==="key"?" If it was only the number of a transaction, all is well.":""}

Type it nowhere but in the wallet itself. I will never ask for it.`,maybeWords:`I did not understand that. Try <code>buy 10 PEPE</code> or <code>balance</code>.

If these were secret words of an account, delete your message now and type them only in the wallet itself. I passed nothing on.`,oldButton:"That button no longer works.",tooFast:"That was a lot at once. Please try again in a few seconds.",onlyText:"I can only read text. Type for example <code>buy 10 PEPE</code>, or tap Menu.",yourId:e=>`Your Telegram number is <code>${e}</code>. Whoever runs this bot can put it into OPERATOR_CHAT_ID to be told when something breaks.`,list:(e,t,n)=>`<b>What you can trade</b>

<b>Memecoins</b>
${e}

<b>Binance stock tokens</b>
${t}

<b>Coins</b>
${n}

Everything is paid in USDT on BNB Chain.`,pickCoin:e=>`<b>What would you like to buy${e===void 0?"":` for ${_(e)}`}?</b>`,pickAlertCoin:"🔔 <b>Which coin should I watch?</b>",pickAlertLine:(e,t)=>`${e.emoji} <b>${G(e)}</b>
Price now ${ue(t)} USDT

How far must it move before I tell you? Tap one, or type a price or a percentage.`,pickPlanCoin:"🗓️ <b>What would you like to buy regularly?</b>",pickPlanAmount:e=>`${e.emoji} <b>${G(e)}</b>

How much each time? Tap an amount, or type your own.`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${_(t)} of ${G(e)}</b>

How often should I ask? For another time, type for example <code>buy ${Ue(t)} ${W(e.short)} every Friday at 21:30</code>.`,pickAmount:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>
${t===void 0?"":`Price now ${ue(t)} USDT
`}You have ${Ce(n)}

How much would you like to spend? Tap an amount, or type your own. Round ones are common, so they stand out less.`,dayUsedUp:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>

You set a limit of ${_(t)} per day and have spent ${_(n)} today. You can buy again tomorrow, or change the limit.`,pickSell:e=>`<b>What would you like to sell${e===void 0?"":e>=1?" all of":` ${Number((e*100).toFixed(1))}% of`}?</b>`,nothingToSell:"You have nothing to sell yet.",noneTraded:"What you have cannot be sold through me right now: it is not on my list of the coins that AnomaPay trades. It stays in your account. Your wallet has the newest list.",pickShare:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>
You have ${Oe(t,e)}${n===void 0?"":`, worth ${_(n)}`}

How much would you like to sell? Tap one, or type for example 30%. I round it, because an exact half, or all of it, can be matched with what you bought.`,notHeld:e=>`You have no ${G(e)}.`,buyCard:(e,t,n,o,s)=>`<b>Buy ${G(e)} with ${_(t)}</b>

${e.emoji} about ${Oe(n,e)}
Price ${ue(o)} USDT

Nothing is bought until you approve${s?" on your phone":""}. You have 3 minutes, and the price is looked up again at that moment.`,sellCard:(e,t,n,o,s,a)=>`<b>Sell ${Oe(t,e)}</b>${n>=1?" (all of it)":` (${Math.round(n*100)}% of it, rounded)`}

💵 about ${_(o)}${s===void 0?"":`
That is ${Te(s)} against what you paid`}

Nothing is sold until you approve${a?" on your phone":""}. You have 3 minutes, and the price is looked up again at that moment.`,paused:"AnomaPay has switched BNB Chain off for now. Your money is where it was. Please try again later.",noPrice:(e,t)=>t?`I have had no price for ${G(e)} since ${t}. Please try again later.`:`I could not get a price for ${G(e)} just now. Please try again in a moment.`,tooLittle:(e,t)=>`You have ${Ce(e)} to spend, and this order needs ${_(t)}.`,overTrade:(e,t)=>`You set a limit of ${_(e)} per buy, and this one is ${_(t)}.`,overDay:(e,t,n)=>`You set a limit of ${_(e)} per day. You have spent ${_(t)} today, and this buy would make it ${_(n)}.`,noOrder:" No order was made.",orderGone:"I cannot find that order.",orderClosed:"That order is already closed.",orderExpired:"The 3 minutes are over and the price may have moved. Try again to get a new one.",orderChanged:"Your balance or your limits changed after I showed this order, so it was not made.",approveOnPhone:"Real orders are approved on your phone: press the button under the order.",cancelled:"Cancelled. Nothing was traded.",cancelledRest:"Cancelled. What you approved before that is already on its way, though, and cannot be stopped. I will tell you here when it is done.",sent:(e,t)=>`📨 <b>Your order to ${t} ${G(e)} is on its way</b>

AnomaPay is making the proof that hides who traded. That takes about a minute.

You can close the phone screen. I will tell you here when it is done.`,unknownOutcome:(e,t)=>t?`⏳ <b>AnomaPay took your ${G(e)} order, but I cannot see how it ended yet</b>

Please do not order it again now, or it may happen twice. I will tell you here as soon as it shows on the chain.`:`⏳ <b>The line broke while your ${G(e)} order was being handed to AnomaPay</b>

It may have arrived or not. Please do not order it again now, or it may happen twice. I am watching the chain and will tell you here how it turned out.`,failed:e=>`⚠️ <b>The order did not go through</b>

${W(e)}

Your balance shows what you really have. It is read from the chain.`,step:{buying:e=>`Buying ${G(e)}`,selling:e=>`Selling ${G(e)}`,sending:e=>`Sending ${W(e)}`,adding:e=>`Moving ${W(e)} into your hidden account`},lost:(e,t)=>`⚠️ <b>${e}: nothing of it on the chain after ${t} minutes</b>

I treat it as not done and have stopped waiting. Your balance shows what you really have. It is read from the chain.`,bought:(e,t,n)=>`✅ <b>You bought ${Oe(t,e)}</b> for ${_(n)}`,sold:(e,t,n)=>`✅ <b>You sold ${Oe(t,e)}</b> for ${_(n)}`,cashLeft:e=>`
You have ${Ce(e)} left`,soonInBalance:`
Your balance follows as soon as the chain shows it, usually within a minute.`,elsewhere:e=>`${e==="buy"?", fee included":". The fee is part of what you gave"}.

This was done with your account but not through me, for example on another device.`,record:(e,t,n)=>`

👁️ ${t?"In a real trade, the public record would show this, and the time":"The public record shows this, and the time"}:
<blockquote>Paid  ${W(e.paid)}
Got  ${W(e.got)}
Trader  ${Ne}</blockquote>`+(n?`
With an ordinary trading bot, your wallet address would stand where the black bar is.`:""),recordNote:`

<i>If you open the public record, BscScan sees your internet address.</i>`,swapped:(e,t)=>`🔁 <b>${ct(W(e))} became ${W(t)}</b>

This was done with your account but not through me, for example on another device.`,arrived:(e,t,n)=>`💵 <b>${_(e)} is in your hidden account</b>

You can use ${Ce(t)}.`+(n?`

<b>Step 3 of 3.</b> Make a first small trade, for example <code>buy 5 PEPE</code>. Best in a few hours.`:"")+`

👁️ A stranger can see that this money came in. Your trades do not carry your address, but right after this one they are easy to connect with it. Later, when others have used AnomaPay too, it is harder.`,arrivedCoin:(e,t)=>`📥 <b>${ct(W(e))} came into your hidden account</b>

`+{price:"To tell you about gain and loss, I count it as bought at the price of this moment.",name:"I could not get a price for it just now, so I cannot tell you about gain and loss.",nothing:"I cannot say what it is called, how much it is or what it is worth. If you do not know where it came from, leave it alone."}[t],sentOut:(e,t)=>`✅ <b>${ct(W(e))} has been sent</b>

👁️ ${t?"A stranger can see the amount and the address it went to. No record says that it came from you, but an amount that fits a deposit or a sale of yours can tell.":"A stranger cannot see who paid whom."}`,leftUnasked:e=>`⚠️ <b>${ct(W(e))} left your hidden account</b>

Your phone did not tell me about it. If you sent it yourself, all is well. If not, somebody else has your 24 words. Open a new account in the wallet’s settings at once, then open this one again, press Send, choose “My other account on this phone” and move the rest.`,waiting:e=>`📥 <b>${_(e)} has arrived at your deposit address</b>

It is still at an ordinary address that everyone can see. One tap moves it into your hidden account. Only your phone can sign that.`,deposit:`➕ <b>Add money</b>

1. Open the deposit screen. Your deposit address stands there and only there. I never write it here, so nobody can slip you another one.
2. Send USDT to it on <b>BNB Chain (BEP20)</b>, from an exchange or any wallet.
3. I tell you here when it arrives. One tap on your phone then moves it into the hidden account.

The address is an ordinary one, so a stranger can see what arrives there and that it goes on into AnomaPay. The trades you make after that do not carry an address of yours.`,depositPractice:"In practice you get pretend money instead of making a deposit. In a real account, the deposit screen would open here.",withdraw:`📤 <b>Send money out</b>

This happens on your phone, because only your phone can sign.

• To an ordinary address (0x…), a stranger can see the amount and that address.
• To another AnomaPay account, a stranger cannot see who paid whom.

Tip: do not send it back to the wallet you paid in from. That ties the two ends together.`,withdrawPractice:`📤 <b>Send money out</b>

Sending happens on the phone screen. With pretend money nothing leaves, but you can see what a stranger would see: the amount and the address if you send to an ordinary address, and nothing about you if you send to another AnomaPay account.`,balanceUnread:"I have not been able to read your balance yet. Please try again in a moment.",balance:(e,t,n,o)=>`💰 <b>${_(e)}</b>${n?`
<i>without the coins that have no price right now</i>`:""}

${t.join(`
`)}

👁️ A stranger sees: ${Ne}${o?`

<i>Read ${o} minutes ago</i>`:""}`,cashLine:e=>`💵 Cash: ${Ce(e)}`,holding:(e,t,n,o)=>`${e.emoji} ${W(ye(e))}: ${n===void 0?`${We.amount(t)} ${W(e.short)} (no price right now)`:`${_(n)}${o===void 0?"":`, ${Te(o)}`}`}`,nameless:e=>`${e.emoji} ${e.short}: not on my list of coins, so I cannot say how much it is`,eye:{head:`👁️ <b>You, as a stranger sees you</b>

Balance  ${Ne}
Coins  ${Ne}
Name  ${Ne}`,canFind:`

<b>What a stranger can find</b>`,nothing:`

There is nothing about you on the chain yet.`,in:(e,t)=>`
• ${e}: an address put in ${W(t)}`,out:(e,t)=>`
• ${e}: an address was paid ${W(t)}`,trade:(e,t)=>`
• ${e}: someone swapped ${W(t.paid)} for ${W(t.got)}`,atAddress:e=>`
• right now: ${_(e)} at your deposit address`,left:e=>`
… and ${e} more. The wallet shows them all.`,practice:`

Practice never reaches the chain, so there is nothing to find. <b>If this were real money, put in a week ago, a stranger could find:</b>`,ask:{trade:"Could a stranger tie your last trade to you?",payment:"Could a stranger tie your last payment to your deposit?",now:"If you traded right now, could a stranger tie it to you?"},level:{easy:"Easily.",possible:"With some luck.",hard:"Hardly, going by time and amount."},clue:({earlier:e,tie:t})=>{const n=e.kind==="in"?"came in":qe(e)==="buy"?"was bought":"the sale brought";switch(t.clue){case"number":return t.part==="rest"?`all that was left ${e.kind==="in"?"of what came in":"after an earlier trade"}`:`${{1:"as much as",.75:"three quarters of what",.5:"half of what",.25:"a quarter of what"}[t.part]} ${n}`;case"size":return`about as much as ${n}`;case"coin":return"the same coin as in an earlier trade";default:return`${Tn(t.minutes)} after ${{in:"the deposit",trade:"another trade",out:"a payment"}[e.kind]}${t.clue==="alone"?", almost nobody in between":""}`}},why:({about:e,way:[t,...n]},o=!1)=>{if(!t)return"I have not seen money come in, so I cannot compare.";const{earlier:s,later:a,tie:r}=t,i=e!=="now",p=Tn(r.minutes),y=`${o?"about":"at least"} ${r.others} hidden records`;if(r.clue==="crowd")return`Other people added ${y} ${i?"in between":"since the money went in"}, ${Bt(r.others)}. Only those that could be mistaken for yours hide you.`;if(s.kind==="trade"&&a.kind==="out"&&e==="trade")return r.clue==="number"||r.clue==="size"?"What it brought was paid out to an address afterwards.":`${p} later money was paid out to an address.`;if(n.length||s.kind!=="in")return`It ${i?"was":"would be"} ${lt.eye.clue(t)}, and that ${s.kind==="in"?"deposit":s.kind==="out"?"payment":qe(s)==="buy"?"purchase":"sale"} ${n.every(b=>b.tie.level==="easy")?"is easy to tie to you":"could be tied to you with some luck"}.`;switch(r.clue){case"number":return`It ${i?"took":"would take"} ${lt.eye.clue(t)}. A number like that can be found again, however long you wait.`;case"soon":return i?`It came only ${p} after the money went in.`:`The money went in only ${p} ago.`;case"alone":return i?`It came ${p} after the money went in, and as far as I can count, almost nobody else used AnomaPay in between.`:`The money went in ${p} ago, and as far as I can count, almost nobody else has used AnomaPay since.`;case"few":return r.others===void 0?`How many others ${i?"were active in between":"have been active since the money went in"} is not known right now.`:`Other people added ${y} ${i?"in between":"since the money went in"}, ${Bt(r.others)}. That is not many.`;default:return`It ${i?"was":"would be"} ${lt.eye.clue(t)}, and that is a hint.`}},more:e=>e===1?"One other trade is easy to tie to you.":`${e} other trades are easy to tie to you.`,ahead:{easy:"A stranger could easily tie this to you.",possible:"With some luck, a stranger could tie this to you.",hard:"Hard for a stranger to tie this to you."},unreal:"If this were real money:",better:`

To hide better: wait a while after a deposit, trade round amounts, never sell or send all you have or just half of it, and never send money back to the wallet it came from.`,rule:`

<i>This is a rule of thumb, not a proof. It counts records, not people: one busy person can leave many.</i>`},search:{head:`🔎 <b>Your address in your last trade</b>

`,result:e=>(e?"It is there. I read the public record of that trade, and your deposit address stands in it.":"It is not there. I read the whole public record of that trade and searched it for your deposit address.")+`

For this I asked a public server. It learned that somebody looked at this trade, not who. If you open the record yourself, BscScan sees your internet address.`,silent:"No public server has answered. Please try again in a moment."},waitCrowdSet:e=>`🔔 I will tell you once enough other people have used AnomaPay since your money went in.${e===void 0?"":` In the last 24 hours they added ${e} hidden records, and I wait for ${Zt}, so this can take a while.`} Then I wait up to half a day more, so that nobody can work out when I told you.`,goodMoment:e=>`👁️ <b>From here on, a trade is harder to connect with you</b>

Since your money went in, other people have added at least ${e} hidden records to AnomaPay, ${Bt(e)}. There is no hurry: the longer you wait, the more there will be.`,noCount:e=>`👁️ <b>I cannot tell you when it is a better moment</b>

I go by how many hidden records other people add, and since ${e} no public server has told me. I keep asking, and will tell you once I know.

If you do not want to wait for that: the more time between your deposit and a trade, the better. A day is much better than an hour.`,late:e=>`<i>That was on ${e}. I could not tell you sooner.</i>`,stop:(e,t,n,o,s)=>`📉 <b>${G(e)} is down ${Te(t).slice(1)} since you bought it</b>

You paid ${_(n)}, now it is worth ${_(o)}. Your line is −${s}%.

Sell? Nothing is sold until you approve.`,profit:(e,t,n,o,s)=>`📈 <b>${G(e)} is up ${Te(t).slice(1)} since you bought it</b>

You paid ${_(n)}, now it is worth ${_(o)}. Your line is +${s}%.

Take the profit? Nothing is sold until you approve.`,kept:e=>`${G(e)} stays. I will stay quiet about this line until the price has come halfway back, or you buy more.`,alerts:e=>`🔔 <b>Price alerts</b>

${e.length?`${e.join(`
`)}

Tap a number to delete it.`:"None yet."}

To add one, type <code>alert BNB above 1000</code> or <code>alert PEPE -10%</code>.`,alertLine:(e,t,n)=>`${e.emoji} ${W(ye(e))} ${t} ${ue(n)} USDT`,alertSet:(e,t,n)=>`🔔 I will tell you when it happens:
${e}

Now ${ue(t)} USDT, so that is ${Te(n)} away.`,alertPassed:(e,t)=>`${G(e)} is already there: ${ue(t)} USDT.`,alertFar:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>

${ue(t)} USDT is far away from the price now, ${ue(n)} USDT. Is that the price you mean?`,untraded:`

AnomaPay does not trade this coin at the moment.`,alertHit:(e,t,n,o)=>`🔔 <b>${G(e)} reached ${ue(t)} USDT</b>

Now ${ue(n)} USDT, ${Te(o)} since you set this alert.

Nothing was traded.`,blind:(e,t)=>`⚠️ <b>I have had no price for ${$o(e)}${e.length>3?` and ${e.length-3} more`:""} since ${t}</b>

Until it is back, I cannot tell you when an alert, a stop line or a profit line is reached. After that I go on watching by myself.`,tooManyAlerts:"I keep up to 20 alerts. Please delete one first.",when:e=>{const t=`${ft(e.hour)}:${ft(e.minute)}`;return e.every==="day"?`every day around ${t}`:e.every==="week"?`every ${Ra[e.weekday??1]} around ${t}`:`every month on the ${Fa(e.monthday??1)} around ${t}`},plans:e=>`🗓️ <b>Scheduled buys</b>

${e.length?`${e.join(`
`)}

Tap a number to stop it.`:"None yet."}

To add one, type <code>buy 5 BNB every day at 9</code> or <code>buy 20 Tesla every Monday at 8pm</code>.

I only ask. Every buy still needs your approval.`,planLine:(e,t,n)=>`${e.emoji} ${_(t)} of ${W(ye(e))}, ${n}`,planSet:(e,t,n)=>`🗓️ I will ask you, and only ask:
${e}

First time: ${t} (${W(n)}), or up to an hour later. Every buy still needs your approval.

👁️ The same amount at the same time, again and again, can be recognised as one person’s. So I ask at another minute each time. Change the amount now and then, too.`,planDue:(e,t,n,o)=>`🗓️ <b>Time for your scheduled buy</b>

${e.emoji} ${_(t)} of ${G(e)}, ${n}${o===void 0?"":`
Price now ${ue(o)} USDT`}

Nothing is bought until you approve.`,planUntraded:e=>`🗓️ <b>Time for your scheduled buy, but it is not possible right now</b>

${e}

AnomaPay does not trade this coin at the moment. I will ask again next time.`,planMissed:(e,t)=>`🗓️ <b>A scheduled buy was missed</b>

${e}

I could not ask you on ${t}. I will ask again next time.`,planSkipped:"Skipped. I will ask again next time.",planGoing:"This scheduled buy is already on its way. I will tell you here when it is done.",planDone:e=>`This scheduled buy is already done: ${e}. I will ask again next time.`,planStopped:"Stopped. I will not ask for this one again.",tooManyPlans:"I keep up to 10 scheduled buys. Please stop one first.",limit:e=>e===null?"no limit":_(e),rules:e=>`⚙️ <b>My limits</b>

Most per buy: ${e.trade}
Most per day: ${e.day}
Tell me when a coin falls: ${e.fall}
Tell me when a coin rises: ${e.rise}

I take no order above your limits. When you buy in the wallet instead, it tells you and asks once more. Tap one to change it.`,offWord:"off",ruleAsk:{maxPerTrade:"What is the most one buy may spend? (USDT)",maxPerDay:"What is the most all buys of one day may spend? (USDT)",stopLossPct:"How far may a coin fall below what you paid before I tell you?",takeProfitPct:"How far must a coin rise above what you paid before I tell you?"},ruleSet:`Changed.

`,forgetAsk:`<b>Delete everything I know about you?</b>

That is your Telegram number, your language and time zone, the addresses and see-only keys of your account, your limits, alerts, scheduled buys and orders, your pretend money, and the list of your trades. After that I can no longer read your balance or warn you.

Your money is not touched. It stays in your account, and the key to it is on your phone. This chat itself is kept by Telegram, so delete it there if you want it gone.`,forgotten:e=>(e?"<b>Done. I know nothing about you any more.</b>":`<b>Forgotten, but not yet erased</b>

${bt.en}`)+`

Your account and your money are still in your wallet. If you want me to watch over it again, open the wallet and switch that on in the settings.`,notWatching:e=>`<b>I no longer watch your account</b>

I deleted its see-only keys, so I can neither read your balance nor warn you.${e?"":` ${bt.en}`}

These keys cannot be changed. If you think that somebody copied them before, open a new account in the wallet’s settings and move your money there. You can switch me on again there, too.`,profile:{short:"Trade on BNB Chain without your address on it. The record shows the trade, not you. Unofficial, open source.",about:`Everyone sees the trade. Not who made it.

• Trades run inside AnomaPay, so the chain never names you
• The key that moves money stays on your phone. The bot can only look
• It speaks first: price alerts, scheduled buys, stop and profit lines
• Try everything with pretend money

Independent open-source project, not made by Anoma, AnomaPay or Binance.`,commands:{start:"Menu",buy:"Buy",sell:"Sell",balance:"What I have",stranger:"How a stranger sees me",alerts:"Price alerts",plans:"Scheduled buys",limits:"My limits",practice:"Practice with pretend money",language:"English / 한국어",help:"What you can type",forget:"Delete what the bot knows about me"},menuButton:"Wallet"}},ut={b:{tryIt:"🧪 가짜 돈으로 해 보기",openReal:"진짜 계좌 만들기",otherLang:"English",buy:"구매",sell:"판매",balance:"잔고",eye:"남의 눈으로 보기",alerts:"가격 알림",plans:"예약 구매",add:"입금",out:"보내기",limits:"내 한도",help:"도움말",wallet:"내 지갑 열기",menu:"← 메뉴",back:"← 뒤로",practiceOn:"🧪 연습",practiceOff:"연습 끝내기",topUp:"가짜 돈 100 USDT 더",approve:"승인",approveOnPhone:"폰에서 승인하기",cancel:"취소",again:"다시 해 보기",words:"24개 단어 적어 두기",moveIn:"숨은 계좌로 옮기기",openDeposit:"입금 화면 열기",openSend:"보내기 화면 열기",eyeOnPhone:"지갑에서 보기",search:"마지막 거래에서 내 주소 찾아보기",publicRecord:"공개 기록 열기",sellAll:"전부 판매",sellHalf:"절반 판매",keep:"그냥 두기",skip:"이번은 건너뛰기",onceMore:"한 번 더 사기",stopPlan:"예약 끝내기",alertMe:"사지 말고 알림만",newAlert:"+ 알림 추가",newPlan:"+ 예약 추가",memes:"밈코인",stocks:"주식",coins:"코인",all:"전부",most:"대부분",tradeList:"살 수 있는 것 보기",perTrade:"한 번에",perDay:"하루에",fall:"내릴 때",rise:"오를 때",noLimit:"제한 없음",off:"끄기",waitCrowd:"더 좋은 때 알려 주기",keepSome:"조금 남기기",forget:"모두 지우기",yes:"네, 맞습니다",no:"아니요",claudeNow:"Claude에게 묻기",claudeNo:"묻지 않기",claudeOn:"Claude 도움 켜기",claudeOff:"Claude 도움 끄기"},practiceTag:`🧪 <i>연습</i>

`,start:e=>`<b>거래는 보여도, 당신은 안 보입니다.</b>

보통 거래 봇은 거래마다 내 지갑 주소를 남겨서, 누구나 찾아보고 따라 살 수 있습니다. 여기서는 BNB Chain의 AnomaPay 안에서 사고팝니다. 공개 기록에는 무엇을 얼마나 언제 거래했는지가 남고, 누가 했는지는 남지 않습니다.

밈코인, 테슬라·엔비디아 같은 주식, BNB, ETH, 금을 거래할 수 있습니다. 저는 가격을 지켜보다가 먼저 말을 겁니다. 하지만 돈은 내 폰에서만 움직입니다.`+(e?`

<i>지금 이 봇은 연습 모드로만 돌고 있습니다.</i>`:""),noAccount:"아직 계좌가 없습니다. 진짜 계좌를 만들거나, 가짜 돈으로 먼저 해 보세요.",practiceOn:e=>`🧪 <b>연습을 시작합니다</b>

가짜 돈 ${We.cash(e)} USDT가 있습니다. 가격은 진짜이고 돈은 가짜입니다. 체인에는 아무것도 올라가지 않습니다.

코인을 누르면 살 수 있습니다. <code>페페 10달러 사</code>라고 보내도 됩니다.`,practiceToppedUp:e=>`가짜 돈이 ${We.cash(e)} USDT가 됐습니다.`,practiceOff:"연습을 끝냈습니다. 연습 돈은 그대로 두었습니다. <code>연습</code>이라고 보내면 돌아갑니다.",accountOpen:`✅ <b>3단계 중 1단계 끝: 계좌가 생겼습니다</b>

돈을 움직이는 열쇠는 이 폰에만 있습니다. 제가 가진 것은 보기 전용 열쇠입니다. 이 계좌에서 일어나는 일을 전부 보고 제때 알려 드릴 수 있지만, 돈을 쓸 수는 없습니다.

<b>2단계.</b> 24개 단어를 적어 두고, USDT를 조금 넣어 보세요.`,accountHere:`✅ <b>이제부터 이 계좌를 지켜봅니다</b>

지금 폰에 열려 있는 계좌입니다. 제가 가진 것은 보기 전용 열쇠입니다. 이 계좌에서 일어나는 일을 전부 보고 제때 알려 드릴 수 있지만, 돈을 쓸 수는 없습니다.

직접 켠 것이 아니라면 다른 사람이 내 텔레그램을 쓰고 있는 것입니다. 텔레그램 설정에서 기기 목록을 확인하세요.`,accountChanged:`🔄 <b>이제 다른 계좌를 지켜봅니다</b>

방금 폰에서 고른 계좌입니다. 입금 주소도 이 계좌의 것으로 바뀌었습니다. 전에 쓰던 계좌와 그 돈은 그대로 있고, 그 계좌의 24개 단어로 다시 열 수 있습니다.

직접 바꾼 것이 아니라면 다른 사람이 내 텔레그램을 쓰고 있는 것입니다. 텔레그램 설정에서 기기 목록을 확인하세요.`,languageSet:"이제부터 한국어로 말하겠습니다.",menu:`<b>무엇을 할까요?</b>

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
저는 보고 물어볼 수만 있습니다. 거래는 못 합니다. 모든 주문은 내가 폰에서 승인해야 나갑니다. 봇과의 대화는 텔레그램 서버에 남으므로, 텔레그램은 이 글을 볼 수 있습니다.

<i>AnomaEASY는 독립적으로 만든 공개 소스 프로젝트입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아니며, 따로 받는 수수료가 없습니다.</i>`,unclear:`무슨 뜻인지 모르겠습니다.

<code>페페 10달러 사</code>, <code>페페 전부 팔아</code>, <code>잔고</code>처럼 보내 보세요.`,noToken:e=>`${e?`“${W(e)}”: `:""}AnomaPay 목록에 없어서 거래할 수 없습니다.`,notTradable:e=>`${W(e)}: AnomaPay 안에 두거나 보낼 수는 있지만, 지금은 거래할 수 없습니다.`,cashToken:"USDT는 거래할 때 쓰는 돈입니다. 어떤 코인을 사거나 팔까요?",noAmount:"얼마나 할까요? <code>페페 10달러 사</code>는 10 USDT어치를 사고, <code>페페 10% 내리면 알려줘</code>는 10% 내리기를 기다립니다.",oneAtATime:`주문은 한 번에 하나씩만 받습니다. 코인 하나를 USDT로 사거나, 팔아서 USDT로 받습니다.

예: <code>페페 전부 팔아</code>, 끝나면 <code>테슬라 20달러 사</code>`,onlyUsdt:"저는 USDT로 셉니다. 1 USDT는 약 1달러라서, <code>페페 10달러 사</code>는 10달러쯤 쓰는 주문입니다.",onlyTimes:`코인 하나를 정한 금액만큼 매일, 매주, 매달(1일~28일) 사시겠냐고 물어봐 드릴 수 있습니다. 그 밖의 예약은 없습니다.

<code>매일 9시 비앤비 5달러 사줘</code>
<code>매주 월요일 저녁 8시 테슬라 20달러 사줘</code>
<code>매달 15일 금 50달러 사줘</code>`,alone:"저는 혼자서 사고팔지 않습니다. 가격이 되면 알려 드릴 수는 있습니다. 그때 직접 정하시면 됩니다. 예: <code>비앤비 1000 넘으면 알려줘</code>",notAlone:"저는 혼자서 사고팔지 않습니다. 그 가격이 되면 바로 알려 드리겠습니다. 살지 팔지는 그때 직접 정하시면 됩니다.",unsure:e=>`<b>이렇게 읽은 것이 맞나요?</b>

${e}`,wish:{buy:(e,t)=>`${G(e)} ${_(t)}어치 구매`,sell:(e,t)=>`${G(e)} ${t>=1?"전부":`${Number((t*100).toFixed(1))}%`} 판매`},oddWords:e=>`

모르는 말: ${e.slice(0,5).map(t=>`“${W(t.slice(0,30))}”`).join(", ")}`,readByClaude:`

<i>제가 읽지 못한 문장이라 Claude가 대신 읽었습니다.</i>`,claudeToo:`

<i>Claude에게도 물어봤지만 알아내지 못했습니다.</i>`,claudeAsk:`

제가 못 읽는 문장은 Anthropic의 AI인 Claude에게 물어봐도 될까요? 그 문장만 쓰신 그대로 보내고, 이름이나 계좌는 보내지 않습니다. 도움말에서 언제든 바꿀 수 있습니다.`,claudeOn:e=>`이제 못 읽는 문장은 Claude에게 물어보겠습니다.${e?" 방금 쓰신 문장을 다시 보내 주세요.":""}`,claudeOff:"알겠습니다. 쓰신 글은 Claude에게 보내지 않습니다.",helpClaude:e=>e?`

제가 못 읽는 문장은 Anthropic의 AI인 Claude에게 보내 뜻을 물어봅니다. 그 문장만 쓰신 그대로 보냅니다. 이름이나 계좌를 덧붙이지 않으니, 문장에도 적지 마세요. 비밀 단어, 열쇠, 주소처럼 보이는 글은 보내지 않습니다.`:`

허락하시면, 제가 못 읽는 문장은 Anthropic의 AI인 Claude에게 보내 뜻을 물어봅니다. 그 문장만 쓰신 그대로 보내고, 이름이나 계좌는 보내지 않습니다.`,nothingOpen:`기다리는 주문이 없습니다. 아무것도 거래되지 않습니다.

가격 알림과 예약은 각 목록에서 지울 수 있습니다.`,tooLate:"이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.",thanks:"별말씀을요.",secret:(e,t)=>`🔒 <b>계좌의 ${e==="words"?"비밀 단어":"비밀 열쇠"}처럼 보입니다. ${t?"보내신 글을 지웠습니다":"보내신 글을 지금 지워 주세요"}</b>

저는 그 글을 남겨 두지 않았습니다. 하지만 봇과의 대화는 텔레그램 서버를 거치므로 이제 비밀이 아닐 수 있습니다. 내 계좌의 것이라면 지갑 설정에서 새 계좌를 만드세요. 그다음 전에 쓰던 계좌를 다시 열고 “보내기”에서 “이 폰의 내 다른 계좌”를 골라 돈을 옮기세요.${e==="key"?" 거래 번호였다면 괜찮습니다.":""}

지갑 화면 말고는 어디에도 적지 마세요. 저는 절대 묻지 않습니다.`,maybeWords:`무슨 뜻인지 모르겠습니다. <code>페페 10달러 사</code>나 <code>잔고</code>처럼 보내 보세요.

혹시 계좌의 비밀 단어였다면 지금 그 글을 지우고, 지갑 화면에만 적으세요. 저는 아무 데도 넘기지 않았습니다.`,oldButton:"이 버튼은 이제 쓸 수 없습니다.",tooFast:"한꺼번에 너무 많이 왔습니다. 몇 초 뒤에 다시 해 주세요.",onlyText:"저는 글자만 읽을 수 있습니다. <code>페페 10달러 사</code>처럼 적거나 메뉴를 눌러 주세요.",yourId:e=>`내 텔레그램 번호는 <code>${e}</code>입니다. 이 봇을 운영하는 사람은 이 번호를 OPERATOR_CHAT_ID에 넣으면 고장이 났을 때 알림을 받습니다.`,list:(e,t,n)=>`<b>거래할 수 있는 것</b>

<b>밈코인</b>
${e}

<b>바이낸스 주식 토큰</b>
${t}

<b>코인</b>
${n}

값은 모두 BNB Chain의 USDT로 치릅니다.`,pickCoin:e=>`<b>${e===void 0?"":`${_(e)}로 `}무엇을 살까요?</b>`,pickAlertCoin:"🔔 <b>어떤 코인을 지켜볼까요?</b>",pickAlertLine:(e,t)=>`${e.emoji} <b>${G(e)}</b>
지금 가격 ${ue(t)} USDT

얼마나 움직이면 알려 드릴까요? 하나를 누르거나, 가격이나 %를 적어 주세요.`,pickPlanCoin:"🗓️ <b>무엇을 정기적으로 살까요?</b>",pickPlanAmount:e=>`${e.emoji} <b>${G(e)}</b>

한 번에 얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요.`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${G(e)} ${_(t)}어치</b>

얼마나 자주 물어볼까요? 다른 시간은 <code>매주 금요일 밤 9시 ${W(ye(e))} ${Ue(t)}달러 사줘</code>처럼 보내면 됩니다.`,pickAmount:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>
${t===void 0?"":`지금 가격 ${ue(t)} USDT
`}가진 돈 ${Ce(n)}

얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요. 딱 떨어지는 금액은 남들도 많이 써서 덜 눈에 띕니다.`,dayUsedUp:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>

하루에 ${_(t)}까지만 사도록 정해 두셨고, 오늘 ${_(n)}를 썼습니다. 내일 다시 살 수 있고, 한도를 바꿔도 됩니다.`,pickSell:e=>`<b>무엇을 ${e===void 0?"":e>=1?"전부 ":`${Number((e*100).toFixed(1))}% `}팔까요?</b>`,nothingToSell:"아직 팔 것이 없습니다.",noneTraded:"가지고 계신 코인은 지금 저를 통해 팔 수 없습니다. 제가 아는 AnomaPay 거래 목록에 없는 코인입니다. 코인은 계좌에 그대로 있습니다. 가장 새로운 목록은 지갑에 있습니다.",pickShare:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>
가진 양 ${Oe(t,e)}${n===void 0?"":`, 지금 ${_(n)}`}

얼마나 팔까요? 하나를 누르거나, 30%처럼 적어 주세요. 정확히 절반이나 전부를 팔면 산 기록과 짝이 맞기 때문에, 딱 떨어지는 수로 맞춰 드립니다.`,notHeld:e=>`${G(e)}: 가지고 있지 않습니다.`,buyCard:(e,t,n,o,s)=>`<b>${_(t)}로 ${G(e)} 구매</b>

${e.emoji} 약 ${Oe(n,e)}
가격 ${ue(o)} USDT

${s?"폰에서 ":""}승인해야 삽니다. 3분 안에 승인하면 되고, 가격은 그때 다시 확인합니다.`,sellCard:(e,t,n,o,s,a)=>`<b>${Oe(t,e)} 판매</b>${n>=1?" (전부)":` (가진 것의 ${Math.round(n*100)}%, 딱 떨어지게)`}

💵 약 ${_(o)}${s===void 0?"":`
산 값보다 ${Te(s)}`}

${a?"폰에서 ":""}승인해야 팝니다. 3분 안에 승인하면 되고, 가격은 그때 다시 확인합니다.`,paused:"AnomaPay가 지금 BNB Chain을 닫아 두었습니다. 돈은 그대로 있습니다. 나중에 다시 해 주세요.",noPrice:(e,t)=>t?`${G(e)}: ${t}부터 가격이 들어오지 않습니다. 나중에 다시 해 주세요.`:`${G(e)} 가격을 지금 가져오지 못했습니다. 잠시 뒤 다시 해 주세요.`,tooLittle:(e,t)=>`쓸 수 있는 돈은 ${Ce(e)}인데 이 주문은 ${_(t)}입니다.`,overTrade:(e,t)=>`한 번에 ${_(e)}까지만 사도록 정해 두셨는데 이번에는 ${_(t)}입니다.`,overDay:(e,t,n)=>`하루에 ${_(e)}까지만 사도록 정해 두셨습니다. 오늘 이미 ${_(t)}를 썼고, 이번 것까지 하면 ${_(n)}가 됩니다.`,noOrder:" 주문을 넣지 않았습니다.",orderGone:"그 주문을 찾지 못했습니다.",orderClosed:"이미 끝난 주문입니다.",orderExpired:"3분이 지나 가격이 바뀌었을 수 있습니다. 다시 하면 새 가격으로 보여 드립니다.",orderChanged:"주문을 보여 드린 뒤에 잔고나 한도가 바뀌어서 이 주문은 넣지 않았습니다.",approveOnPhone:"진짜 주문은 폰에서 승인합니다. 주문 아래 버튼을 눌러 주세요.",cancelled:"취소했습니다. 아무것도 거래하지 않았습니다.",cancelledRest:"취소했습니다. 다만 그 전에 승인하신 것은 이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.",sent:(e,t)=>`📨 <b>${G(e)} ${t==="buy"?"사는":"파는"} 주문을 보냈습니다</b>

지금 AnomaPay가 누가 거래했는지 가리는 증명을 만들고 있습니다. 1분쯤 걸립니다.

폰 화면은 닫아도 됩니다. 끝나면 여기로 알려 드립니다.`,unknownOutcome:(e,t)=>t?`⏳ <b>AnomaPay가 ${G(e)} 주문을 받았는데, 어떻게 끝났는지 아직 안 보입니다</b>

지금 다시 주문하지 마세요. 같은 거래가 두 번 될 수 있습니다. 체인에 나타나는 대로 여기로 알려 드립니다.`:`⏳ <b>${G(e)} 주문을 AnomaPay에 넘기다가 연결이 끊겼습니다</b>

도착했을 수도 있고 아닐 수도 있습니다. 지금 다시 주문하지 마세요. 같은 거래가 두 번 될 수 있습니다. 체인을 지켜보고 어떻게 됐는지 여기로 알려 드립니다.`,failed:e=>`⚠️ <b>주문이 끝까지 가지 못했습니다</b>

${W(e)}

실제로 가진 것은 잔고에서 볼 수 있습니다. 체인에서 읽은 값입니다.`,step:{buying:e=>`${G(e)} 구매`,selling:e=>`${G(e)} 판매`,sending:e=>`${W(e)} 보내기`,adding:e=>`숨은 계좌로 ${W(e)} 옮기기`},lost:(e,t)=>`⚠️ <b>${e}: ${t}분이 지나도 체인에 나타나지 않았습니다</b>

되지 않은 것으로 보고 더 기다리지 않습니다. 실제로 가진 것은 잔고에서 볼 수 있습니다. 체인에서 읽은 값입니다.`,bought:(e,t,n)=>`✅ <b>${Oe(t,e)} 샀습니다</b>
쓴 돈 ${_(n)}`,sold:(e,t,n)=>`✅ <b>${Oe(t,e)} 팔았습니다</b>
받은 돈 ${_(n)}`,cashLeft:e=>`, 남은 돈 ${Ce(e)}`,soonInBalance:`
잔고에는 체인에서 확인되는 대로 반영됩니다. 보통 1분 안입니다.`,elsewhere:e=>`${e==="buy"?" (수수료 포함)":`
판 양에는 수수료가 들어 있습니다.`}

이 봇을 거치지 않고 내 계좌로 한 거래입니다. 예를 들면 다른 기기에서 한 것입니다.`,record:(e,t,n)=>`

👁️ ${t?"진짜 거래였다면 공개 기록에 시각과 함께 이렇게 남습니다":"공개 기록에는 시각과 함께 이렇게 남습니다"}
<blockquote>낸 것  ${W(e.paid)}
받은 것  ${W(e.got)}
거래한 사람  ${Ne}</blockquote>`+(n?`
보통 거래 봇이었다면 검은 줄 자리에 내 지갑 주소가 적혔을 것입니다.`:""),recordNote:`

<i>공개 기록을 열어 보면 BscScan이 내 인터넷 주소를 알게 됩니다.</i>`,swapped:(e,t)=>`🔁 <b>${W(e)} → ${W(t)}</b>

이 봇을 거치지 않고 내 계좌에서 바꾼 것입니다. 예를 들면 다른 기기에서 한 것입니다.`,arrived:(e,t,n)=>`💵 <b>숨은 계좌에 ${_(e)}가 들어왔습니다</b>

쓸 수 있는 돈은 ${Ce(t)}입니다.`+(n?`

<b>3단계 중 3단계.</b> 작은 거래를 한 번 해 보세요. 예: <code>페페 5달러 사</code>. 몇 시간 뒤가 더 좋습니다.`:"")+`

👁️ 이 돈이 들어온 것은 남도 볼 수 있습니다. 거래에는 내 주소가 남지 않지만, 지금 바로 거래하면 둘을 짝짓기 쉽습니다. 남들도 AnomaPay를 쓴 뒤라면 어려워집니다.`,arrivedCoin:(e,t)=>`📥 <b>숨은 계좌에 들어왔습니다: ${W(e)}</b>

`+{price:"손익을 알려 드릴 때는 지금 가격에 산 것으로 셉니다.",name:"지금 가격을 받지 못해서 손익은 알려 드리지 못합니다.",nothing:"이름과 수량, 가격을 제가 알 수 없습니다. 어디서 왔는지 모르는 것이면 그대로 두세요."}[t],sentOut:(e,t)=>`✅ <b>${W(e)} 보냈습니다</b>

👁️ ${t?"금액과 받은 주소는 남에게 보입니다. 누가 보냈는지는 기록에 없지만, 금액이 내 입금이나 판매와 맞으면 짐작할 수 있습니다.":"누가 누구에게 보냈는지 남에게 보이지 않습니다."}`,leftUnasked:e=>`⚠️ <b>숨은 계좌에서 나갔습니다: ${W(e)}</b>

폰에서 알려 온 적이 없는 돈입니다. 직접 보냈다면 괜찮습니다. 아니라면 다른 사람이 내 24개 단어를 가지고 있는 것입니다. 바로 지갑 설정에서 새 계좌를 만드세요. 그다음 이 계좌를 다시 열고 “보내기”에서 “이 폰의 내 다른 계좌”를 골라 남은 돈을 옮기세요.`,waiting:e=>`📥 <b>입금 주소에 ${_(e)}가 도착했습니다</b>

아직은 누구나 볼 수 있는 보통 주소에 있습니다. 한 번만 더 누르면 숨은 계좌로 옮겨집니다. 이 서명은 폰에서만 할 수 있습니다.`,deposit:`➕ <b>입금</b>

1. 입금 화면을 여세요. 내 입금 주소는 그 화면에만 나옵니다. 누가 다른 주소로 바꿔치기할 수 없도록 채팅에는 적지 않습니다.
2. 거래소나 지갑에서 USDT를 <b>BNB Chain(BEP20)</b>으로 그 주소에 보내세요.
3. 도착하면 여기로 알려 드립니다. 그때 폰에서 한 번 누르면 숨은 계좌로 옮겨집니다.

이 주소는 보통 주소라서 무엇이 들어왔는지, 그 돈이 AnomaPay로 들어갔는지까지는 남도 봅니다. 그다음에 하는 거래에는 내 주소가 남지 않습니다.`,depositPractice:"연습에서는 입금 대신 가짜 돈을 받습니다. 진짜 계좌라면 이 자리에서 입금 화면이 열립니다.",withdraw:`📤 <b>보내기</b>

서명은 폰에서만 할 수 있어서 폰 화면에서 합니다.

• 보통 주소(0x…)로 보내면 금액과 그 주소가 남에게 보입니다.
• 다른 AnomaPay 계좌로 보내면 누가 누구에게 보냈는지 보이지 않습니다.

팁: 돈을 넣었던 그 지갑으로 되돌려 보내지 마세요. 처음과 끝이 이어져 버립니다.`,withdrawPractice:`📤 <b>보내기</b>

보내기는 폰 화면에서 합니다. 가짜 돈은 실제로 나가지 않지만, 남에게 무엇이 보이는지는 그대로 볼 수 있습니다. 보통 주소로 보내면 금액과 주소가 보이고, 다른 AnomaPay 계좌로 보내면 나에 대한 것은 아무것도 보이지 않습니다.`,balanceUnread:"아직 잔고를 읽지 못했습니다. 잠시 뒤 다시 해 주세요.",balance:(e,t,n,o)=>`💰 <b>${_(e)}</b>${n?`
<i>지금 가격이 없는 코인은 뺀 값입니다</i>`:""}

${t.join(`
`)}

👁️ 남에게 보이는 것: ${Ne}${o?`

<i>${o}분 전에 읽은 값입니다</i>`:""}`,cashLine:e=>`💵 현금: ${Ce(e)}`,holding:(e,t,n,o)=>`${e.emoji} ${W(ye(e))}: ${n===void 0?`${We.amount(t)} ${W(e.short)} (지금 가격 없음)`:`${_(n)}${o===void 0?"":`, ${Te(o)}`}`}`,nameless:e=>`${e.emoji} ${e.short}: 제가 아는 목록에 없는 코인이라 수량을 알 수 없습니다`,eye:{head:`👁️ <b>남의 눈으로 본 나</b>

잔고  ${Ne}
가진 코인  ${Ne}
이름  ${Ne}`,canFind:`

<b>남이 찾아낼 수 있는 것</b>`,nothing:`

아직 체인에 나에 대한 것은 아무것도 없습니다.`,in:(e,t)=>`
• ${e}: 어떤 주소에서 ${W(t)} 들어옴`,out:(e,t)=>`
• ${e}: 어떤 주소로 ${W(t)} 나감`,trade:(e,t)=>`
• ${e}: 누군가 ${W(t.paid)} → ${W(t.got)}`,atAddress:e=>`
• 지금: 내 입금 주소에 ${_(e)}`,left:e=>`
… 그 밖에 ${e}개. 지갑에서 모두 볼 수 있습니다.`,practice:`

연습은 체인에 올라가지 않으니 찾을 것이 없습니다. <b>일주일 전에 넣은 진짜 돈이었다면 남이 찾아낼 수 있는 것:</b>`,ask:{trade:"남이 내 마지막 거래를 나와 이을 수 있을까요?",payment:"남이 내 마지막 송금을 내 입금과 이을 수 있을까요?",now:"지금 바로 거래하면 남이 나와 이을 수 있을까요?"},level:{easy:"쉽습니다.",possible:"운이 좋으면 할 수 있습니다.",hard:"시각과 금액만으로는 어렵습니다."},clue:({earlier:e,tie:t})=>{const n=e.kind==="in"?"들어온 금액":qe(e)==="buy"?"산 양":"판 돈";switch(t.clue){case"number":return t.part==="rest"?`${e.kind==="in"?"들어온 금액에서":"앞선 거래 뒤"} 남은 것 전부`:`${n}${{1:" 그대로",.75:"의 4분의 3",.5:"의 딱 절반",.25:"의 4분의 1"}[t.part]}`;case"size":return`${n}과 비슷한 ${n==="산 양"?"양":"금액"}`;case"coin":return"전에 거래한 것과 같은 코인";default:return`${{in:"입금",trade:"다른 거래",out:"송금"}[e.kind]} ${Pn(t.minutes)} 뒤${t.clue==="alone"?", 남이 거의 없던 때":""}`}},why:({about:e,way:[t,...n]},o)=>{if(!t)return"들어온 돈을 본 적이 없어서 비교할 수 없습니다.";const{earlier:s,later:a,tie:r}=t,i=e!=="now",p=Pn(r.minutes),y=i?"그사이":"돈이 들어간 뒤로",b=o?`${r.others}개쯤`:`적어도 ${r.others}개`;if(r.clue==="crowd")return`${y} 다른 사람들이 숨은 기록을 ${b} 남겼습니다. ${Nt(r.others)}이고, 그중 내 것으로 착각할 만한 것만 나를 가려 줍니다.`;if(s.kind==="trade"&&a.kind==="out"&&e==="trade")return r.clue==="number"||r.clue==="size"?"그 거래로 받은 돈이 그 뒤 어떤 주소로 나갔습니다.":`${p} 뒤에 어떤 주소로 돈이 나갔습니다.`;if(n.length||s.kind!=="in")return`${ut.eye.clue(t)}입니다. 그 ${s.kind==="in"?"입금은":s.kind==="out"?"송금은":qe(s)==="buy"?"구매는":"판매는"} ${n.every(P=>P.tie.level==="easy")?"나와 잇기 쉽습니다":"운이 좋으면 나와 이을 수 있습니다"}.`;switch(r.clue){case"number":return`${ut.eye.clue(t)}입니다. 그런 숫자는 아무리 오래 기다려도 다시 찾아낼 수 있습니다.`;case"soon":return i?`돈이 들어가고 겨우 ${p} 뒤였습니다.`:`돈이 들어간 지 겨우 ${p} 됐습니다.`;case"alone":return i?`돈이 들어가고 ${p} 뒤였는데, 세어 본 바로는 그사이 AnomaPay를 쓴 다른 사람이 거의 없습니다.`:`돈이 들어간 지 ${p} 됐고, 세어 본 바로는 그 뒤로 AnomaPay를 쓴 다른 사람이 거의 없습니다.`;case"few":return r.others===void 0?`${y} 다른 사람이 얼마나 썼는지 지금은 알 수 없습니다.`:`${y} 다른 사람들이 숨은 기록을 ${b} 남겼습니다. ${Nt(r.others)}이라 많지 않습니다.`;default:return`${ut.eye.clue(t)}이라서 단서가 됩니다.`}},more:e=>`다른 거래 ${e}건은 나와 잇기 쉽습니다.`,ahead:{easy:"남이 이것을 나와 쉽게 이을 수 있습니다.",possible:"운이 좋으면 남이 이것을 나와 이을 수 있습니다.",hard:"남이 이것을 나와 잇기 어렵습니다."},unreal:"진짜 돈이라면:",better:`

더 잘 숨으려면: 입금하고 시간을 두고, 딱 떨어지는 수로 거래하고, 가진 것 전부나 딱 절반을 팔거나 보내지 말고, 돈이 온 지갑으로는 되돌려 보내지 마세요.`,rule:`

<i>어림셈이지 증명은 아닙니다. 사람 수가 아니라 기록 수를 센 것이라, 바쁜 한 사람이 많이 남겼을 수도 있습니다.</i>`},search:{head:`🔎 <b>마지막 거래에서 내 주소 찾기</b>

`,result:e=>(e?"있습니다. 그 거래의 공개 기록을 읽어 보니 내 입금 주소가 들어 있습니다.":"없습니다. 그 거래의 공개 기록을 통째로 읽고 내 입금 주소를 찾아봤습니다.")+`

기록은 공개 서버에 물어서 받았습니다. 그 서버는 누군가 이 거래를 봤다는 것만 알고, 누구인지는 모릅니다. 직접 열어 보면 BscScan이 내 인터넷 주소를 알게 됩니다.`,silent:"답하는 공개 서버가 없습니다. 잠시 뒤 다시 눌러 주세요."},waitCrowdSet:e=>`🔔 돈이 들어간 뒤로 다른 사람들이 충분히 쓰면 알려 드리겠습니다.${e===void 0?"":` 최근 24시간에 늘어난 숨은 기록은 ${e}개이고 ${Zt}개를 기다리니, 시간이 좀 걸릴 수 있습니다.`} 언제 알렸는지 남이 계산해 낼 수 없도록, 그 뒤로 길게는 반나절을 더 기다립니다.`,noCount:e=>`👁️ <b>더 나은 때가 언제인지 말씀드릴 수 없습니다</b>

저는 다른 사람들이 남긴 숨은 기록이 얼마나 늘었는지를 보고 알려 드리는데, ${e}부터 답하는 공개 서버가 없습니다. 계속 물어보고, 알게 되면 알려 드리겠습니다.

기다리지 않으실 거라면: 입금과 거래 사이에 시간을 오래 둘수록 좋습니다. 한 시간보다 하루가 훨씬 낫습니다.`,goodMoment:e=>`👁️ <b>이제부터는 거래해도 나와 짝짓기가 더 어렵습니다</b>

돈이 들어온 뒤로 다른 사람들이 AnomaPay에 숨은 기록을 적어도 ${e}개 남겼습니다. ${Nt(e)}입니다. 서두를 필요는 없습니다. 기다릴수록 더 많아집니다.`,late:e=>`<i>${e}에 있었던 일입니다. 이제야 알려 드립니다.</i>`,stop:(e,t,n,o,s)=>`📉 <b>${G(e)}, 산 값보다 ${Te(t).slice(1)} 내렸습니다</b>

산 값 ${_(n)}, 지금 ${_(o)}. 정해 둔 선은 −${s}%입니다.

팔까요? 승인하기 전에는 아무것도 팔지 않습니다.`,profit:(e,t,n,o,s)=>`📈 <b>${G(e)}, 산 값보다 ${Te(t).slice(1)} 올랐습니다</b>

산 값 ${_(n)}, 지금 ${_(o)}. 정해 둔 선은 +${s}%입니다.

이익을 챙길까요? 승인하기 전에는 아무것도 팔지 않습니다.`,kept:e=>`${G(e)}: 그대로 둡니다. 가격이 절반쯤 되돌아오거나 더 사기 전에는 같은 알림을 보내지 않습니다.`,alerts:e=>`🔔 <b>가격 알림</b>

${e.length?`${e.join(`
`)}

번호를 누르면 지워집니다.`:"아직 없습니다."}

<code>비앤비 1000 넘으면 알려줘</code>, <code>페페 10% 내리면 알려줘</code>처럼 보내면 추가됩니다.`,alertLine:(e,t,n)=>`${e.emoji} ${W(ye(e))} ${ue(n)} USDT ${t==="above"?"이상":"이하"}`,alertSet:(e,t,n)=>`🔔 이렇게 되면 알려 드리겠습니다.
${e}

지금은 ${ue(t)} USDT라서 ${Te(n)} 남았습니다.`,alertPassed:(e,t)=>`${G(e)}: 이미 그 가격입니다. 지금 ${ue(t)} USDT입니다.`,alertFar:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>

지금 가격은 ${ue(n)} USDT인데, ${ue(t)} USDT는 많이 떨어져 있습니다. 이 가격이 맞나요?`,untraded:`

지금은 AnomaPay에서 이 코인을 거래할 수 없습니다.`,alertHit:(e,t,n,o)=>`🔔 <b>${G(e)}, ${ue(t)} USDT에 닿았습니다</b>

지금 ${ue(n)} USDT, 알림을 건 뒤로 ${Te(o)}.

아무것도 거래하지 않았습니다.`,blind:(e,t)=>`⚠️ <b>${t}부터 ${$o(e)}${e.length>3?` 외 ${e.length-3}개`:""} 가격이 들어오지 않습니다</b>

다시 들어올 때까지는 가격 알림이나 손절·익절 선에 닿아도 알려 드리지 못합니다. 들어오면 제가 이어서 지켜봅니다.`,tooManyAlerts:"알림은 20개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.",when:e=>{const t=`${ft(e.hour)}:${ft(e.minute)}`;return e.every==="day"?`매일 ${t}쯤`:e.every==="week"?`매주 ${Wa[e.weekday??1]} ${t}쯤`:`매달 ${e.monthday??1}일 ${t}쯤`},plans:e=>`🗓️ <b>예약 구매</b>

${e.length?`${e.join(`
`)}

번호를 누르면 끝납니다.`:"아직 없습니다."}

<code>매일 9시 비앤비 5달러 사줘</code>, <code>매주 월요일 저녁 8시 테슬라 20달러</code>처럼 보내면 추가됩니다.

저는 물어보기만 합니다. 살 때마다 승인이 필요합니다.`,planLine:(e,t,n)=>`${e.emoji} ${W(ye(e))} ${_(t)}어치, ${n}`,planSet:(e,t,n)=>`🗓️ 때가 되면 물어보겠습니다. 물어보기만 합니다.
${e}

첫 번째: ${t}부터 한 시간 안 (${W(n)}). 살 때마다 승인이 필요합니다.

👁️ 늘 같은 때에 같은 금액을 사면 한 사람이 사는 것임을 남이 알아챌 수 있습니다. 그래서 물어보는 시각을 매번 바꿉니다. 금액도 가끔 바꿔 보세요.`,planDue:(e,t,n,o)=>`🗓️ <b>예약한 구매 시간입니다</b>

${e.emoji} ${G(e)} ${_(t)}어치, ${n}${o===void 0?"":`
지금 가격 ${ue(o)} USDT`}

승인하기 전에는 아무것도 사지 않습니다.`,planUntraded:e=>`🗓️ <b>예약한 구매 시간인데 지금은 살 수 없습니다</b>

${e}

지금은 AnomaPay에서 이 코인을 거래할 수 없습니다. 다음 때에 다시 물어보겠습니다.`,planMissed:(e,t)=>`🗓️ <b>예약한 구매를 놓쳤습니다</b>

${e}

${t}에 물어봤어야 하는데 그러지 못했습니다. 다음 때에 다시 물어보겠습니다.`,planSkipped:"이번은 건너뜁니다. 다음 때에 다시 물어보겠습니다.",planGoing:"이 예약 구매는 이미 나갔습니다. 끝나면 여기로 알려 드립니다.",planDone:e=>`이 예약 구매는 이미 했습니다: ${e}. 다음 때에 다시 물어보겠습니다.`,planStopped:"끝냈습니다. 이 예약은 다시 묻지 않습니다.",tooManyPlans:"예약은 10개까지 걸 수 있습니다. 먼저 하나를 끝내 주세요.",limit:e=>e===null?"제한 없음":_(e),rules:e=>`⚙️ <b>내 한도</b>

한 번에 최대: ${e.trade}
하루에 최대: ${e.day}
코인이 내릴 때 알림: ${e.fall}
코인이 오를 때 알림: ${e.rise}

한도를 넘는 주문은 받지 않습니다. 지갑에서 직접 살 때는 넘는다고 알려 드리고 한 번 더 묻습니다. 바꿀 것을 누르세요.`,offWord:"꺼짐",ruleAsk:{maxPerTrade:"한 번에 최대 얼마까지 살 수 있게 할까요? (USDT)",maxPerDay:"하루에 최대 얼마까지 살 수 있게 할까요? (USDT)",stopLossPct:"산 값보다 얼마나 내리면 알려 드릴까요?",takeProfitPct:"산 값보다 얼마나 오르면 알려 드릴까요?"},ruleSet:`바꿨습니다.

`,forgetAsk:`<b>제가 아는 것을 모두 지울까요?</b>

텔레그램 번호, 언어와 시간대, 계좌의 주소와 보기 전용 열쇠, 내 한도, 알림, 예약 구매, 주문, 가짜 돈, 거래 목록이 지워집니다. 그다음부터는 잔고를 읽거나 미리 알려 드릴 수 없습니다.

돈은 그대로입니다. 돈은 내 계좌에 있고 그 열쇠는 내 휴대폰에 있습니다. 이 대화는 텔레그램에 보관되니, 지우려면 텔레그램에서 지우세요.`,forgotten:e=>(e?"<b>모두 지웠습니다</b>":`<b>잊었지만, 아직 다 지우지는 못했습니다</b>

${bt.ko}`)+`

계좌와 돈은 지갑에 그대로 있습니다. 다시 지켜봐 주길 원하면 지갑의 설정에서 켜세요.`,notWatching:e=>`<b>이제 이 계좌를 지켜보지 않습니다</b>

보기 전용 열쇠를 지웠습니다. 그래서 잔고를 읽거나 미리 알려 드릴 수 없습니다.${e?"":` ${bt.ko}`}

이 열쇠는 바꿀 수 없습니다. 누가 전에 베껴 갔을 것 같으면 지갑 설정에서 새 계좌를 만들고 돈을 옮기세요. 저를 다시 켜는 것도 거기서 할 수 있습니다.`,profile:{short:"내 주소를 남기지 않는 BNB Chain 거래 봇. 기록에는 거래만 남고 나는 안 남습니다. 비공식, 공개 소스.",about:`거래는 보여도, 당신은 안 보입니다.

• AnomaPay 안에서 사고팔아 체인에 누가 했는지 남지 않습니다
• 돈을 움직이는 열쇠는 폰에만 있습니다. 봇은 볼 수만 있습니다
• 가격 알림, 예약 구매, 손절·익절 선에 닿으면 먼저 말을 겁니다
• 가짜 돈으로 전부 해 볼 수 있습니다

독립적으로 만든 공개 소스 프로젝트이며 Anoma, AnomaPay, Binance가 만든 것이 아닙니다.`,commands:{start:"메뉴",buy:"구매",sell:"판매",balance:"내가 가진 것",stranger:"남의 눈으로 본 나",alerts:"가격 알림",plans:"예약 구매",limits:"내 한도",practice:"가짜 돈으로 연습",language:"한국어 / English",help:"쓸 수 있는 말",forget:"봇이 아는 내 정보 지우기"},menuButton:"지갑"}},tn={en:lt,ko:ut},Ha=15*6e4,vo=10*6e4,Ya=2*864e5;function qa(e){const{store:t,sealer:n,chain:o,prices:s,mode:a}=e,r=e.miniAppUrl?.replace(/\/$/,""),i=e.now??Date.now,p=e.random??Math.random,y=u=>u.lang??"en",b=u=>tn[y(u)],P=u=>u.tz??Ys(y(u)),C=(u,L)=>Le(L,y(u),o.tokens.find(O=>O.symbol===L)),U=(u,L)=>Hn(L.amount,C(u,L.symbol)),E=u=>Wn(o).find(L=>L.symbol===u&&L.symbol!==se),N=(u,L)=>{const O=!E(L)&&o.tokens.find(V=>V.symbol===L&&V.symbol!==se);return{text:O?b(u).notTradable(C(u,O.symbol).short):b(u).oldButton,buttons:[A(u)]}},Y=u=>r?`${r}/${u}`:void 0,K=u=>a==="live"&&!!u.account?.payAddress,z=u=>!!u.practice&&(u.practising===!0||a==="practice"),X=u=>z(u)||K(u),j=(u,L)=>L?u.practice:u,v=(u,L)=>L?b(u).practiceTag:"",w=u=>u?"p":"r",S=async u=>u.length?s.prices(u).catch(()=>({})):{},d=async u=>(await S([u]))[u],l=(u,L)=>{const O=s.noneSince?.(u);return O!==void 0&&i()-O>=L?O:void 0},$=(u,L)=>{const O=l(L,vo);return b(u).noPrice(C(u,L),O===void 0?void 0:Re(O,P(u),y(u)))},A=u=>[{text:b(u).b.menu,data:"menu"}],M=u=>({text:b(u).b.add,webApp:Y("?screen=deposit")}),I=u=>({text:b(u).b.out,webApp:Y("?screen=withdraw")});function R(u,L){const O=Gs(P(u),i());return L.spent.reduce((V,ee)=>ee.at>=O?V+ee.amount:V,0)}function g(u,L,O=i()){const V=O-O%Ha,ee=(u.spent.find(oe=>oe.at===V)?.amount??0)+L,he=u.spent.filter(oe=>oe.at!==V&&i()-oe.at<Ya);u.spent=ee>0?[...he,{at:V,amount:ee}]:he}return{o:e,store:t,sealer:n,chain:o,mode:a,miniAppUrl:r,clock:i,random:p,lang:y,words:b,zone:P,coin:C,some:U,tokenOf:E,leadsNowhere:N,screen:Y,hasAccount:K,practising:z,ready:X,money:j,bookTag:v,markOf:w,pricesOf:S,priceOf:d,unpricedSince:l,noPrice:$,toMenu:A,toDeposit:M,toSend:I,spentToday:R,countBuy:g}}const za=5,_a={kind:"trade"},Ka=12*36e5,Ga=864e5;function Va(e){const{bookTag:t,clock:n,hasAccount:o,lang:s,o:a,practising:r,random:i,screen:p,some:y,store:b,toMenu:P,words:C,zone:U}=e,E=d=>a.lookUp&&!r(d)&&o(d)?Ge(He(d))?.hash:void 0;function N(d){const l=C(d),$=l.eye,A=r(d),M=A?d.practice?.trail??[]:o(d)?He(d):[],I=Pt(M,n(),{marks:a.crowd?.marks,practice:A}),R=M.filter(ze),g=new Set([R.findLast(J=>J.kind==="in"),...(I?.way??[]).flatMap(J=>[J.later,J.earlier])]),u=R.filter((J,me)=>me>=R.length-za||g.has(J)).reverse(),L=A?0:Number(d.waitingTold??0),O=J=>J?y(d,J):"?",V=J=>Re(J,U(d),s(d)),ee=J=>{const me=I?.clues.get(J);return(J.kind==="in"?$.in(V(J.at),O(J.got)):J.kind==="out"?$.out(V(J.at),O(J.paid)):$.trade(V(J.at),{paid:O(J.paid),got:O(J.got)}))+(me?` <i>(${$.clue(me)})</i>`:"")},he=[...L>=.01?[$.atAddress(L)]:[],...u.map(ee),...R.length>u.length?[$.left(R.length-u.length)]:[]],oe=p("?screen=eye");return{text:t(d,A)+$.head+(he.length?(A?$.practice:$.canFind)+he.join(""):$.nothing)+(I?`

<b>${$.ask[I.about]}</b>
${$.level[I.level]} ${$.why(I)}${I.more?` ${$.more(I.more)}`:""}${I.level==="hard"?"":$.better}${$.rule}`:""),buttons:[...oe?[[{text:l.b.eyeOnPhone,webApp:oe}]]:[],...!A&&!d.waitForCrowd&&v(d)?[[{text:l.b.waitCrowd,data:"wait"}]]:[],...E(d)?[[{text:l.b.search,data:"search"}]]:[],P(d)]}}async function Y(d){const l=E(d),$=l&&await ho(12e3,a.lookUp(l,[d.account.depositAddress]));return $?{hash:l,found:$.mineFound}:void 0}async function K(d){const l=C(d),$=await Y(d);return{text:l.search.head+($?l.search.result($.found):l.search.silent),buttons:[[$?{text:l.b.publicRecord,url:`https://bscscan.com/tx/${$.hash}`}:{text:l.b.again,data:"search"}],[{text:l.b.back,data:"eye"}]]}}function z(d,{side:l,symbol:$,sellAmount:A,expected:M,practice:I=!1}){const[R,g]=[Number(A),Number(M)].map((V,ee)=>({symbol:l==="buy"==(ee===0)?se:$,amount:V})),u=Pt(I?d.practice?.trail??[]:He(d),n(),{marks:a.crowd?.marks,practice:I,plan:{kind:"trade",paid:R,got:g}});if(u.level!=="easy")return;const L=C(d).eye,O=ma(u);return{text:`

👁️ ${I?`${L.unreal} `:""}<b>${L.ahead.easy}</b> ${L.why(u)}`,better:O==="wait"&&(I||d.waitForCrowd)?void 0:O}}function X(d){b.update(d.id,$=>$.waitForCrowd=!0);const l=a.crowd?.marks;return{text:C(d).waitCrowdSet(l&&qn(l).day),buttons:[P(d)]}}const j=d=>Pt(He(d),n(),{marks:a.crowd?.marks,plan:_a});function v(d){const l=o(d)?j(d):void 0;return!!l?.way.length&&l.level!=="hard"}const w=new Map;b.whenLeaving(d=>w.delete(d));function S(d){if(!a.crowd?.marks){const M=a.crowd?.countedAt??n();return n()-M<Ga||w.get(d.id)===M?void 0:{reply:{text:C(d).noCount(Re(M,U(d),s(d))),buttons:[[{text:C(d).b.eye,data:"eye"}],P(d)]},told:()=>void w.set(d.id,M)}}const l=j(d),$=l?.way[0]?.tie.others;if(l?.level==="easy"||Number($)<Zt){d.waitForCrowd!==!0&&b.update(d.id,M=>M.waitForCrowd=!0);return}if($===void 0||(d.waitForCrowd===!0&&b.update(d.id,M=>M.waitForCrowd=n()+Math.floor(i()*Ka)),Number(d.waitForCrowd)>n()))return;const A=C(d);return{reply:{text:A.goodMoment($),buttons:[[{text:A.b.buy,data:"buy",style:"primary"},{text:A.b.eye,data:"eye"}]]},told:M=>M.waitForCrowd=void 0}}return{eye:N,ahead:z,search:Y,searched:K,waitForCrowd:X,betterMoment:S}}class Ot{constructor(t,n=Date.now){this.ms=t,this.now=n}kept=new Map;of(t){const n=this.kept.get(t);return n&&this.now()-n.at<=this.ms?n.what:void 0}note(t,n){this.kept.delete(t),this.kept.set(t,{at:this.now(),what:n});for(const[o,{at:s}]of this.kept){if(this.now()-s<=this.ms)break;this.kept.delete(o)}}drop(t){this.kept.delete(t)}}class Mn{constructor(t,n,o=Date.now){this.burst=t,this.perMs=n,this.now=o}left=new Map;take(t){const n=this.now();for(const[r,{at:i}]of this.left){if(n-i<this.perMs)break;this.left.delete(r)}const o=this.left.get(t)??{n:this.burst,at:n},s=Math.min(this.burst,o.n+Math.max(0,n-o.at)/this.perMs*this.burst),a=s>=1;return this.left.delete(t),this.left.set(t,{n:a?s-1:s,at:n}),a}}function Qa(e,{pickCoin:t}){const{bookTag:n,clock:o,coin:s,hasAccount:a,lang:r,miniAppUrl:i,mode:p,money:y,o:b,practising:P,pricesOf:C,ready:U,screen:E,store:N,toDeposit:Y,toMenu:K,toSend:z,words:X}=e;function j(c,m){N.update(c,f=>f.lang=m)}function v(c,m){const{b:f,start:T}=X(c),D=p==="live"?E("?screen=create"):void 0;return{text:m??T(p==="practice"),...m===void 0&&i&&{picture:`${i}/hello-${r(c)}.jpg`},buttons:[[{text:f.tryIt,data:"practice:on",style:"primary"}],...D?[[{text:f.openReal,webApp:D}]]:[],[{text:f.otherLang,data:"lang"}]]}}function w(c,m){return j(c.id,m??(r(c)==="ko"?"en":"ko")),U(c)?$(c,X(c).languageSet):v(c)}function S(c){const m=N.update(c.id,q=>{q.practising=!0,q.practice??={...Ma(o()),spent:[]}}),{b:f,practiceOn:T}=X(c),D=t(m,{purpose:"buy"}),F=p==="live"&&a(c)?[{text:f.practiceOff,data:"practice:off"}]:[];return{...D,text:T(m.practice.cash),buttons:[...D.buttons.slice(0,-1),[{text:f.menu,data:"menu"},...F]]}}function d(c){const m=N.update(c.id,f=>f.practising=!1);return a(m)?$(m,X(c).practiceOff):v(m)}function l(c){if(!P(c))return S(c);const m=N.update(c.id,f=>Object.assign(f.practice,mo(f.practice,o())));return $(m,X(c).practiceToppedUp(m.practice.cash))}function $(c,m=""){const{b:f,menu:T}=X(c),D=P(c),F=E(""),q=p==="live"?E("?screen=create"):void 0;return{text:`${n(c,D)}${m?`${m}

`:""}${T}`,buttons:[[{text:f.buy,data:"buy",style:"primary"},{text:f.sell,data:"sell"}],[{text:f.balance,data:"bal"},{text:f.eye,data:"eye"}],D?[{text:f.add,data:"dep"},{text:f.out,data:"wd"}]:[Y(c),z(c)],[{text:f.alerts,data:"alerts"},{text:f.plans,data:"plans"}],...F?[[{text:f.wallet,webApp:F}]]:[],[{text:f.limits,data:"rules"},{text:f.help,data:"help"},{text:f.otherLang,data:"lang"}],...D&&!a(c)?q?[[{text:f.openReal,webApp:q}]]:[]:[[D?{text:f.practiceOff,data:"practice:off"}:{text:f.practiceOn,data:"practice:on"}]]]}}function A(c){const m=X(c),f=c.askClaude===!0,T=b.understand?[[{text:f?m.b.claudeOff:m.b.claudeOn,data:f?"claude:off":"claude:on"}]]:[];return{text:m.help+(b.understand?m.helpClaude(f):""),buttons:[...T,K(c)]}}function M(c,m){const f=X(c);return{...m,text:m.text+f.claudeAsk,buttons:[[{text:f.b.claudeNow,data:"claude:now"},{text:f.b.claudeNo,data:"claude:off"}],...m.buttons??[]]}}const I=(c,m)=>({text:m==="off"?X(c).claudeOff:X(c).claudeOn(m==="now"),buttons:[K(c)]});function R(c,m,f=[]){const{secret:T}=X(c),D=f.length>0;return{text:T(m,!0,D),wipe:T(m,!1,D),wipeAlso:f,buttons:[...u(c),K(c)]}}const g=c=>({text:X(c).maybeWords,buttons:[...u(c),K(c)]});function u(c){const m=E("");return m?[[{text:X(c).b.wallet,webApp:m}]]:[]}function L(c,m,f){const T=X(c),D=[{text:T.b.tradeList,data:"tokens"}];switch(m){case"no-token":return{text:T.noToken(f),buttons:[D]};case"not-tradable":return{text:T.notTradable(f??""),buttons:[D]};case"cash-token":return{text:T.cashToken,buttons:[D]};case"no-amount":return{text:T.noAmount,buttons:[K(c)]};case"one-at-a-time":return{text:T.oneAtATime,buttons:[K(c)]};case"only-usdt":return{text:T.onlyUsdt,buttons:[K(c)]};case"time":return{text:T.onlyTimes,buttons:[[{text:T.b.newPlan,data:"pick:plan"}]]};case"alone":return{text:T.alone,buttons:[[{text:T.b.newAlert,data:"pick:alert"},{text:T.b.newPlan,data:"pick:plan"}]]};case"unclear":return{text:T.unclear,buttons:[K(c)]}}}async function O(c){const m=X(c),f=P(c);if(!f&&(await ho(6e3,b.refresh?.(c.id)),!c.syncedAt))return{text:m.balanceUnread,buttons:[[{text:m.b.again,data:"bal"}],K(c)]};const T=y(c,f),D=await C(T.positions.map(re=>re.symbol)),F=T.positions.map(re=>({p:re,value:D[re.symbol]===void 0?void 0:re.amount*D[re.symbol]})).sort((re,$e)=>($e.value??0)-(re.value??0)),q=F.reduce((re,$e)=>re+($e.value??0),T.cash),ie=({p:re,value:$e})=>Ke(re.symbol)?m.nameless(s(c,re.symbol)):m.holding(s(c,re.symbol),re.amount,$e,$e!==void 0&&re.cost>0?($e/re.cost-1)*100:void 0),ce=[m.cashLine(T.cash),...F.map(ie)],ke=f?0:Math.round((o()-c.syncedAt)/6e4);return{text:n(c,f)+m.balance(q,ce,F.some(re=>re.value===void 0),ke>2?ke:void 0),buttons:[[{text:m.b.buy,data:"buy"},{text:m.b.sell,data:"sell"}],[{text:m.b.eye,data:"eye"}],K(c)]}}function V(c){const m=X(c);return P(c)?{text:n(c,!0)+m.depositPractice,buttons:[[{text:m.b.topUp,data:"practice:top",style:"primary"}],K(c)]}:{text:m.deposit,buttons:[[{...Y(c),text:m.b.openDeposit,style:"primary"}],K(c)]}}function ee(c){const m=X(c),f=P(c),T=E(`?screen=withdraw${f?"&practice=1":""}`);return{text:n(c,f)+(f?m.withdrawPractice:m.withdraw),buttons:[...T?[[{text:m.b.openSend,webApp:T,style:"primary"}]]:[],K(c)]}}function he(c){const m=X(c),f=c.rules,T=(D,F)=>D===null?m.offWord:`${F}${D}%`;return{text:m.rules({trade:m.limit(f.maxPerTrade),day:m.limit(f.maxPerDay),fall:T(f.stopLossPct,"−"),rise:T(f.takeProfitPct,"+")}),buttons:[[{text:m.b.perTrade,data:"rule:maxPerTrade"},{text:m.b.perDay,data:"rule:maxPerDay"}],[{text:m.b.fall,data:"rule:stopLossPct"},{text:m.b.rise,data:"rule:takeProfitPct"}],K(c)]}}function oe(c,m){const f=X(c);if(!Object.hasOwn(Ht,m))return{text:f.oldButton,buttons:[K(c)]};const T=Ht[m],D=m==="maxPerTrade"||m==="maxPerDay",F=ce=>D?String(ce):`${m==="stopLossPct"?"−":"+"}${ce}%`,q=c.rules[m],ie=(ce,ke)=>({text:ce===q?`✓ ${ke}`:ke,data:`set:${m}:${ce??"off"}`});return{text:f.ruleAsk[m],buttons:[T.map(ce=>ie(ce,F(ce))),[ie(null,D?f.b.noLimit:f.b.off)],[{text:f.b.back,data:"rules"}]]}}function J(c,m,f){return Xs(m,f)?(N.update(c.id,T=>{T.rules[m]=f;for(const D of[...T.positions,...T.practice?.positions??[]])m==="stopLossPct"&&(D.alerted=!1),m==="takeProfitPct"&&(D.cheered=!1)}),!0):!1}function me(c){const{b:m,forgetAsk:f}=X(c);return{text:f,buttons:[[{text:m.forget,data:"forget:yes",style:"danger"}],[{text:m.keep,data:"menu"}]]}}function Pe(c){const{forgotten:m}=X(c);return{text:m(N.remove(c.id))}}function Ae(c){return a(c)?(N.update(c.id,m=>{m.hadAccount=!0,m.plans=m.plans?.filter(f=>f.practice)}),[{text:X(c).notWatching(N.dropAccount(c.id))}]):[]}return{setLang:j,welcome:v,changeLang:w,startPractice:S,leavePractice:d,addPretendMoney:l,menu:$,help:A,offerClaude:M,claudeSet:I,secretSeen:R,maybeWords:g,unknown:L,balance:O,deposit:V,withdraw:ee,rules:he,ruleChoices:oe,setRule:J,askForget:me,forget:Pe,stopWatching:Ae}}const Xa=2*6e4;function Za(e,{done:t,overLimit:n,sameAgain:o},s){const{clock:a,coin:r,hasAccount:i,screen:p,sealer:y,store:b,toDeposit:P,toMenu:C,words:U}=e;function E(w,{viewKeys:S,...d},{swap:l=!1,backedUp:$=!1}={}){const{account:A,hadAccount:M}=b.meet(w),I={...d,sealedViewKeys:y.seal(JSON.stringify(S)),createdAt:a()};if(A?.payAddress===I.payAddress)return b.update(w,L=>{A.depositAddress!==I.depositAddress&&(L.waitingTold=void 0),L.account={...I,createdAt:A.createdAt}}),{known:!0};if(A&&!l)return{other:A.payAddress};A&&b.dropAccount(w);const R=b.update(w,L=>{L.account=I,L.practising=!1}),g=U(R),u=$?void 0:p("?screen=backup");return{say:[{text:A?g.accountChanged:M||$?g.accountHere:g.accountOpen,buttons:[...u?[[{text:g.b.words,webApp:u,style:"primary"}]]:[],[P(R),...C(R)]]}]}}function N(w,S){const d=b.user(w);return i(d)&&Jo(d.account.payAddress)===S}const Y=({id:w},{ago:S,...d})=>({...d,order:w,at:a()-S}),K=({side:w,symbol:S},{paid:d,got:l})=>w==="buy"?d?.symbol===se&&l?.symbol===S:d?.symbol===S&&l?.symbol===se;function z(w,S,d){const l=b.order(S);if(!l||l.userId!==w||l.practice||!K(l,d))return"order-closed";const $=b.user(w),A=$.going?.find(R=>R.order===S);if(A?.state==="handed"&&A.id===d.id)return;const M=R=>b.updateOrder(S,g=>g.status=R);if(l.status==="pending"&&a()-Math.min(d.ago,Xa)>l.expiresAt&&M("expired"),l.status!=="pending")return l.status==="expired"?"order-old":A&&A.state!=="failed"&&A.state!=="lost"?"order-taken":"order-closed";const I=l.side==="buy"?n($,Number(l.sellAmount),!1):void 0;return I?(M("cancelled"),{refused:{text:I+U($).noOrder,buttons:[[{text:U($).b.limits,data:"rules"}],e.toMenu($)]}}):s.hear($,{...Y(l,d),state:"handed"})?void 0:"order-taken"}function X(w,S,d){const l=b.user(w);l.going?.find($=>$.id===d)?.order===S&&s.drop(l,d)&&b.updateOrder(S,$=>$.status="pending")}function j(w,S,{reason:d="",arrived:l=!0,...$}){const A=b.order(S),M=b.user(w);if(!A||!M.going?.some(ee=>ee.id===$.id&&ee.order===S))return[];const I=U(M),R=r(M,A.symbol),g=!Ge(He(M)),u=Y(A,$),L=s.hear(M,u);if(!L)return[];const O=L==="handed",V=O?{replaces:S}:{};switch($.state){case"unknown":return[{text:I.unknownOutcome(R,l),...V}];case"failed":return[{text:I.failed(d),buttons:[[{text:I.b.again,data:o(M,A),style:"primary"}],[{text:I.b.balance,data:"bal"},{text:I.b.menu,data:"menu"}]],...V}];case"done":return[{...t(M,A.side,A.symbol,u.paid.amount,u.got.amount,{first:g,hash:$.hash}),...V}];default:return O?[{text:I.sent(R,A.side),...V}]:[]}}function v(w,{ago:S,...d}){const l=b.user(w);i(l)&&(d.paid||d.got)&&s.hear(l,{...d,at:a()-S})}return{isWatched:N,onAccount:E,takeOrder:z,giveBack:X,onOrder:j,onStep:v}}const Ja=6*36e5,er=20,En=20,tr=10,nr=30*6e4;function or(e,{buyCard:t,isOnItsWay:n,makeBuy:o},s){const{bookTag:a,clock:r,coin:i,hasAccount:p,lang:y,leadsNowhere:b,markOf:P,money:C,noPrice:U,o:E,practising:N,priceOf:Y,pricesOf:K,random:z,ready:X,screen:j,store:v,tokenOf:w,toMenu:S,unpricedSince:d,words:l,zone:$}=e,A=(h,k,B,x)=>({userId:h.id,about:k,reply:B,told:()=>void v.update(h.id,x)}),M=h=>[...p(h)?[!1]:[],...N(h)?[!0]:[]],I=h=>(h.plans??[]).filter(k=>bn(k)<=r());async function R(){const h=v.users().filter(x=>!x.blocked&&X(x)),k=[...new Set(g(h,x=>[...M(x).flatMap(H=>C(x,H).positions),...x.alerts??[],...I(x)].map(H=>H.symbol)))],B=await K(k);return he(k),g(h.filter(x=>v.user(x.id)===x),x=>u(x,B))}function g(h,k){return h.flatMap(B=>{try{return k(B)}catch(x){return E.onTrouble?.("The alerts and schedules of one person could not be checked",x),[]}})}function u(h,k){const B=[],x=r(),H=(Q,le,de)=>B.push(A(h,Q,le,de)),te=(Q,le,de,fe)=>ve=>{const we=(Q?ve.practice:ve)?.positions.find(ge=>ge.symbol===le);we&&(we[de==="stop"?"alerted":"cheered"]=fe)};for(const Q of M(h)){const{positions:le}=C(h,Q);for(const{symbol:de,line:fe}of Js(h.rules,le,ve=>k[ve]))v.update(h.id,te(Q,de,fe,!1));for(const de of Zs(h.rules,le,fe=>k[fe]))H(`line ${P(Q)} ${de.symbol}`,Pe(h,de,Q),te(Q,de.symbol,de.line,!0))}for(const{alert:Q,price:le}of Vs(h.alerts??[],de=>k[de]))Q.hit===void 0&&v.update(h.id,()=>Q.hit=le),H(`alert ${Q.id}`,q(h,Q,le),de=>de.alerts=de.alerts?.filter(fe=>fe.id!==Q.id));for(const Q of I(h)){const le=`plan ${Q.id}`,de=fe=>ve=>{const we=ve.plans?.find(ge=>ge.id===Q.id);we&&Object.assign(we,ie(ve,we),fe&&{askedAt:x})};(Q.practice?N(h):p(h))?x-bn(Q)>Ja?H(le,Qe(h,Q),de(!1)):H(le,Fo(h,Q,k[Q.symbol]),de(!0)):v.update(h.id,de(!1))}const ne=V(oe(h),nr);return ee(ne,O.get(h.id))&&H("blind",J(h,ne),()=>void O.set(h.id,ne)),B}let L=[];const O=new Map;v.whenLeaving(h=>O.delete(h));const V=(h,k)=>h.flatMap(B=>{const x=d(B,k);return x===void 0?[]:[{symbol:B,since:x}]}),ee=(h,k=[])=>h.some(B=>!k.some(x=>x.symbol===B.symbol&&x.since===B.since));function he(h){if(E.prices.troubledSince!==void 0)return;const k=V(h,vo);ee(k,L)&&E.onTrouble?.(`No price for ${k.map(B=>B.symbol).join(", ")} for ten minutes`,"Alerts and stop lines for that wait."),L=k}function oe(h){const k=h.rules.stopLossPct!==null||h.rules.takeProfitPct!==null,B=M(h).flatMap(x=>C(h,x).positions.filter(H=>H.cost>0));return[...new Set([...h.alerts??[],...k?B:[]].map(x=>x.symbol))]}function J(h,k){const B=l(h),x=Math.max(...k.map(H=>H.since));return{text:B.blind(k.map(H=>i(h,H.symbol)),Re(x,$(h),y(h))),buttons:[[{text:B.b.alerts,data:"alerts"}],S(h)]}}function me(){const h=v.users().filter(k=>!k.blocked&&k.waitForCrowd&&p(k));return g(h,k=>{const B=s(k);return B?[A(k,"crowd",B.reply,B.told)]:[]})}function Pe(h,k,B){const x=l(h),H=i(h,k.symbol),te=k.line==="stop"?h.rules.stopLossPct:h.rules.takeProfitPct,ne=(le,de)=>{const fe=j(`?sell=${encodeURIComponent(k.symbol)}&share=${de}${B?"&practice=1":""}`);return fe?{text:le,webApp:fe}:{text:le,data:`sell:f:${k.symbol}:${de}:${P(B)}`}},Q=a(h,B)+(k.line==="stop"?x.stop:x.profit)(H,k.changePct,k.cost,k.value,te);return w(k.symbol)?{text:Q,buttons:[[ne(x.b.sellAll,100),ne(x.b.sellHalf,50)],[{text:x.b.keep,data:`keep:${k.symbol}`}]]}:{text:Q+x.untraded,buttons:[S(h)]}}function Ae(h){const k=l(h),B=h.alerts??[];return{text:k.alerts(B.map((x,H)=>`${H+1}. ${k.alertLine(i(h,x.symbol),x.when,x.price)}`)),buttons:[...qt(B.map((x,H)=>({text:`✕ ${H+1}`,data:`alert:del:${x.id}`})),5),[{text:k.b.newAlert,data:"pick:alert"}],S(h)]}}async function c(h,k){const B=l(h),x=await Y(k.symbol),H=i(h,k.symbol);if(x===void 0)return{text:U(h,k.symbol),buttons:[[{text:B.b.again,data:`alert:c:${k.symbol}`}],S(h)]};const te=ne=>({text:`${ne>0?"+":"−"}${Math.abs(ne)}%`,data:`alert:p:${k.symbol}:${ne}`});return{text:B.pickAlertLine(H,x),buttons:[[-20,-10,-5].map(te),[5,10,20].map(te),[{text:B.b.back,data:"pick:alert"}]],asks:{purpose:"alert",token:k}}}function m({price:h,pct:k,when:B,move:x},H){const te=B==="below"?-1:1;return h===void 0?H*(1+te*k/100):x&&h<H/2?H+te*h:h}const f=(h,k)=>h>k*En||h<k/En;async function T(h,k,B=!1){const x=l(h),{token:H}=k,te=i(h,H.symbol);if((h.alerts??[]).length>=er)return{text:x.tooManyAlerts,buttons:[[{text:x.b.alerts,data:"alerts"}]]};const ne=await Y(H.symbol);if(ne===void 0)return{text:U(h,H.symbol),buttons:[[{text:x.b.again,data:`alert:c:${H.symbol}`}],S(h)]};const Q=m(k,ne);if(!(Q>0))return{text:x.noAmount,buttons:[S(h)]};const le=k.when??(Q>=ne?"above":"below");if(le==="above"?ne>=Q:ne<=Q)return{text:x.alertPassed(te,ne),buttons:F(h,H.symbol)};if(!B&&f(Q,ne))return{text:x.alertFar(te,Q,ne),buttons:[[{text:x.b.yes,data:`alert:x:${H.symbol}:${Q}`,style:"primary"},{text:x.b.no,data:`alert:c:${H.symbol}`}]]};const de=k.price===void 0?.005:1e-9,fe=h.alerts?.find(we=>we.symbol===H.symbol&&we.when===le&&Math.abs(we.price/Q-1)<de),ve=fe??{id:xn(),symbol:H.symbol,when:le,price:Q,from:ne,setAt:r()};return fe||v.update(h.id,we=>we.alerts=[...we.alerts??[],ve]),{text:x.alertSet(x.alertLine(te,le,ve.price),ne,(ve.price/ne-1)*100)+(k.odd?x.oddWords(k.odd):""),buttons:[[{text:x.b.alerts,data:"alerts"},{text:x.b.menu,data:"menu"}]]}}async function D(h,k){const B=await Y(k.token.symbol);if(k.side==="buy"&&B!==void 0&&k.price!==void 0&&!k.when&&f(k.price,B))return{guess:{kind:"buy",token:k.token,spend:String(k.price)}};const x=await T(h,k);return{...x,text:`${l(h).notAlone}

${x.text}`}}function F(h,k){const{b:B}=l(h);if(!w(k))return[S(h)];const x=[h,h.practice].some(H=>H?.positions.some(te=>te.symbol===k));return[[{text:B.buy,data:`buy:c:${k}`},...x?[{text:B.sell,data:`sell:c:${k}`}]:[]]]}function q(h,k,B){const x=l(h);return{text:x.alertHit(i(h,k.symbol),k.price,B,(B/k.from-1)*100)+(w(k.symbol)?"":x.untraded),buttons:F(h,k.symbol)}}const ie=(h,k)=>({nextAt:Qn(k,$(h),r()),late:Math.floor(z()*qs)});function ce(h){const k=l(h),B=h.plans??[];return{text:k.plans(B.map((x,H)=>`${H+1}. ${k.planLine(i(h,x.symbol),x.amount,k.when(x))}${x.practice?" 🧪":""}`)),buttons:[...qt(B.map((x,H)=>({text:`✕ ${H+1}`,data:`plan:del:${x.id}`})),5),[{text:k.b.newPlan,data:"pick:plan"}],S(h)]}}function ke(h,k,B,x,H){return B?x?it(h,k,Number(B),x,H):Ee(h,k,B,H):re(h,k,x,H)}function re(h,k,B,x){const H=l(h),te=Yt.filter(ne=>ne<=(h.rules.maxPerTrade??1/0));return{text:a(h,x)+H.pickPlanAmount(i(h,k.symbol)),buttons:[te.map(ne=>({text:`${ne} ${se}`,data:Je(k.symbol,ne,B,P(x))})),[{text:H.b.back,data:"pick:plan"}]],asks:{purpose:"plan",token:k,...B&&{time:B}}}}function $e(h,k){const B=new Date(`${Ks($(h),r())}T00:00:00Z`);return{every:k,hour:9,minute:0,...k==="week"?{weekday:B.getUTCDay()}:k==="month"?{monthday:Math.min(28,B.getUTCDate())}:{}}}function Ee(h,k,B,x){const H=l(h),te=ne=>{const Q=$e(h,ne),le=H.when(Q);return[{text:le[0].toUpperCase()+le.slice(1),data:Je(k.symbol,B,Q,P(x))}]};return{text:a(h,x)+H.pickPlanEvery(i(h,k.symbol),Number(B)),buttons:[te("day"),te("week"),te("month"),[{text:H.b.back,data:Je(k.symbol,void 0,void 0,P(x))}]],asks:{purpose:"plan",token:k,spend:B}}}function it(h,k,B,x,H){const te=l(h);if(!(B>0))return{text:te.noAmount,buttons:[S(h)]};const{every:ne,hour:Q,minute:le,weekday:de,monthday:fe}=x,ve=(h.plans??[]).find(ge=>ge.symbol===k.symbol&&ge.amount===B&&ge.every===ne&&ge.hour===Q&&ge.minute===le&&ge.weekday===de&&ge.monthday===fe&&ge.practice===!0===H);if(ve)return Ve(h,ve);if((h.plans??[]).length>=tr)return{text:te.tooManyPlans,buttons:[[{text:te.b.plans,data:"plans"}]]};if(h.rules.maxPerTrade!==null&&B>h.rules.maxPerTrade)return{text:te.overTrade(h.rules.maxPerTrade,B),buttons:[[{text:te.b.limits,data:"rules"}]]};const we={id:xn(),symbol:k.symbol,amount:B,every:ne,hour:Q,minute:le,weekday:de,monthday:fe,...ie(h,x),...H?{practice:H}:{}};return v.update(h.id,ge=>ge.plans=[...ge.plans??[],we]),Ve(h,we)}function Ve(h,k){const B=l(h);return{text:a(h,k.practice===!0)+B.planSet(B.planLine(i(h,k.symbol),k.amount,B.when(k)),Re(k.nextAt,$(h),y(h)),$(h)),buttons:[[{text:B.b.plans,data:"plans"},{text:B.b.menu,data:"menu"}]]}}function Qe(h,k){const B=l(h);return{text:a(h,k.practice===!0)+B.planMissed(B.planLine(i(h,k.symbol),k.amount,B.when(k)),Re(k.nextAt,$(h),y(h))),buttons:[[{text:B.b.plans,data:"plans"}]]}}function Fo(h,k,B){const x=l(h),H=k.practice===!0,te={text:x.b.stopPlan,data:`plan:del:${k.id}:x`};if(!w(k.symbol))return{text:a(h,H)+x.planUntraded(x.planLine(i(h,k.symbol),k.amount,x.when(k))),buttons:[[te]]};const ne=j(`?plan=${k.id}${H?"&practice=1":""}`);return{text:a(h,H)+x.planDue(i(h,k.symbol),k.amount,x.when(k),B),buttons:[[ne?{text:x.b.approveOnPhone,webApp:ne,style:"success"}:{text:x.b.buy,data:`plan:go:${k.id}`,style:"success"}],[{text:x.b.skip,data:`plan:skip:${k.id}`},te]]}}async function Ho(h,k){const B=l(h),x=h.plans?.find(Q=>Q.id===k),H=w(x?.symbol);if(!x||!H||!(x.practice?h.practice:p(h)))return{reply:b(h,x?.symbol)};const te=x.order===void 0?void 0:v.order(x.order);if(te&&te.createdAt>=(x.askedAt??0)){if(te.status==="pending"&&r()<=te.expiresAt)return{order:te,reply:t(h,te)};if(n(te))return{reply:{text:B.planGoing,buttons:[S(h)]}};const Q={text:B.b.onceMore,data:`buy:a:${x.symbol}:${x.amount}:${P(x.practice===!0)}`};if(te.status==="filled")return{reply:{text:a(h,x.practice===!0)+B.planDone(Re(te.createdAt,$(h),y(h))),buttons:[[Q],S(h)]}}}const ne=await o(h,H,x.amount,x.practice===!0);return ne.order&&v.update(h.id,()=>x.order=ne.order.id),ne}const xt=new Map;function Yo(h,k=""){const B=`${h.id}:${k}`,x=xt.get(B)??Ho(h,k).finally(()=>xt.delete(B));return xt.set(B,x),x}return{tick:R,moments:me,alerts:Ae,pickAlertLine:c,setAlert:T,instead:D,plans:ce,planNext:ke,offerPlan:Yo}}const Ct=10*6e4,Bn=864e5,sr=10;function ar(e){const{words:t,known:n}=pt(e);return e.length<=300&&!/\S{31}/.test(e)&&n<t*.8}class rr{desk;choose;menus;orders;look;standing;phone;chain;asked;pieces;unread;helper;constructor(t){this.desk=qa(t),this.helper={one:new Mn(15,Bn,this.desk.clock),all:new Mn(500,Bn,this.desk.clock)},this.asked=new Ot(Ct,this.desk.clock),this.pieces=new Ot(Ct,this.desk.clock),this.unread=new Ot(Ct,this.desk.clock),t.store.whenLeaving(o=>[this.asked,this.pieces,this.unread].forEach(s=>s.drop(o))),this.choose=ja(this.desk),this.menus=Qa(this.desk,this.choose),this.look=Va(this.desk),this.orders=Da(this.desk,this.look.ahead),this.standing=or(this.desk,this.orders,this.look.betterMoment);const n=xa(this.desk);this.phone=Za(this.desk,this.orders,n),this.chain=Ta(this.desk,this.orders,n)}hasAccount=t=>this.desk.hasAccount(t);practising=t=>this.desk.practising(t);see(t,n,o=""){const s=this.desk.store.meet(t);(!s.lang||s.blocked)&&this.desk.store.update(t,a=>{a.lang??=Hs(n),a.blocked=void 0}),this.setZone(t,o)}setZone(t,n){const o=this.desk.store.user(t);n.length>60||o.tz===n||!_s(n)||this.desk.store.update(t,s=>{s.tz=n;const a=this.desk.clock();for(const r of s.plans??[])r.nextAt>a&&(r.nextAt=Qn(r,n,a))})}setLang(t,n){this.menus.setLang(t,n)}async onStart(t,n=""){const o=this.desk.store.meet(t);return this.asking(o,[n==="practice"&&!this.desk.practising(o)?this.menus.startPractice(o):this.home(o)])}async onText(t,n,o=0){const s=this.desk.store.meet(t),a=ws(n);if(a)return this.asking(s,[this.menus.secretSeen(s,a)]);const r=fn(this.desk.chain,n,this.questionTo(s)),i=this.inPieces(s.id,n,r,o);return i?this.asking(s,[this.menus.secretSeen(s,"words",i)]):this.asking(s,await this.askHelper(s,n,r)??await this.answer(s,n,r))}inPieces(t,n,o,s){const{words:a,known:r}=pt(n);if(r<a&&this.pieces.drop(t),r<a||a===0)return;const i=o.kind==="unknown",p=this.pieces.of(t)??{words:0,messages:[]},y=p.words+(i?a:0),b=i&&y>=sr;return this.pieces.note(t,{words:y,messages:b?[]:[...p.messages,s]}),b?p.messages:void 0}home=t=>this.desk.ready(t)?this.menus.menu(t):this.menus.welcome(t);asking(t,n){const o=n.at(-1)?.asks;return o?this.asked.note(t.id,{question:o,practice:this.desk.practising(t)}):this.asked.drop(t.id),n}questionTo(t){const n=this.asked.of(t.id);return n?.practice===this.desk.practising(t)?n.question:void 0}async askHelper(t,n,o){const{understand:s}=this.desk.o;if(!(o.kind==="unknown"&&(o.reason==="unclear"||o.reason==="no-token"))||!s||t.askClaude===!1||!this.desk.ready(t)||!ar(n))return;if(!t.askClaude)return this.unread.note(t.id,n),[this.menus.offerClaude(t,(await this.answer(t,n,o))[0])];if(!this.helper.one.take(t.id)||!this.helper.all.take("all"))return;const r=await s(n).catch(()=>null);if(r?.kind==="buy"||r?.kind==="sell")return[this.choose.confirm(t,r,[],!0)];const i=this.desk.words(t);return(await this.answer(t,n,r??o)).map(p=>({...p,text:p.text+(r?i.readByClaude:i.claudeToo)}))}async setClaude(t,n){const o=n==="now"?this.unread.of(t.id):void 0;if(this.unread.drop(t.id),this.desk.store.update(t.id,a=>a.askClaude=n!=="off"),!o)return this.menus.claudeSet(t,n);const s=fn(this.desk.chain,o);return(await this.askHelper(t,o,s)??await this.answer(t,o,s))[0]}async answer(t,n,o){const s=this.desk.words(t);switch(o.kind){case"menu":return[this.home(t)];case"thanks":return[{text:s.thanks}];case"help":return[this.menus.help(t)];case"tokens":return[this.choose.list(t)];case"practice":return[this.menus.startPractice(t)];case"forget":return[this.menus.askForget(t)];case"language":return[this.menus.changeLang(t,/한국어|한글|korean/i.test(n)?"ko":/english|영어/i.test(n)?"en":void 0)];case"unknown":{const{words:a,known:r}=pt(n);if(o.reason==="unclear"&&a>=3&&r===a)return[this.menus.maybeWords(t)];break}}if(!this.desk.ready(t))return[this.menus.welcome(t,s.noAccount)];switch(o.kind){case"buy":case"sell":case"plan":return[await this.next(t,{...o,purpose:o.kind})];case"pick":return[await this.next(t,o)];case"unsure":return[this.choose.confirm(t,o.guess,o.odd)];case"alert":return[await this.standing.setAlert(t,o)];case"when":{const a=await this.standing.instead(t,o);return["guess"in a?this.choose.confirm(t,a.guess,o.odd??[]):a]}case"cancel":return this.orders.cancelOpen(t,o.token?.symbol);case"leave":return[this.desk.practising(t)&&this.desk.mode==="live"?this.menus.leavePractice(t):this.menus.menu(t)];case"balance":return[await this.menus.balance(t)];case"eye":return[this.look.eye(t)];case"deposit":return[this.menus.deposit(t)];case"withdraw":return[this.menus.withdraw(t)];case"rules":return[this.menus.rules(t)];case"alerts":return[this.standing.alerts(t)];case"plans":return[this.standing.plans(t)];case"unknown":return[this.menus.unknown(t,o.reason,o.word)]}}async next(t,n,o=this.desk.practising(t)){const{purpose:s,token:a,spend:r,fraction:i}=n;switch(s){case"buy":return a?r?(await this.orders.makeBuy(t,a,Number(r),o)).reply:this.choose.pickAmount(t,a):this.choose.pickCoin(t,{...n,purpose:s});case"sell":{const p=this.desk.money(t,o).positions,y=a??(i&&p.length===1?this.desk.tokenOf(p[0].symbol):void 0);return y?i?(await this.orders.makeSell(t,y,i,o)).reply:this.choose.pickShare(t,y):this.choose.pickHolding(t,i)}case"alert":return a?this.standing.pickAlertLine(t,a):this.choose.pickCoin(t,{...n,purpose:s});case"plan":return a?this.standing.planNext(t,a,r,n.time,o):this.choose.pickCoin(t,{...n,purpose:s})}}async onButton(t,n){const o=this.desk.store.meet(t),s=n.startsWith(Fe),a=await this.press(o,s?n.slice(Fe.length):n);return this.asking(o,[{...a,...!s&&{edit:!0}}])}async press(t,n){const o=this.desk.words(t),[s,a,r,i,p,y]=n.split(":");switch(s){case"menu":return this.desk.ready(t)?this.menus.menu(t):this.menus.welcome(t);case"lang":return this.menus.changeLang(t,a==="ko"||a==="en"?a:void 0);case"practice":return a==="off"?this.menus.leavePractice(t):a==="top"?this.menus.addPretendMoney(t):this.menus.startPractice(t);case"help":return this.menus.help(t);case"tokens":return this.choose.list(t);case"forget":return a==="yes"?this.menus.forget(t):this.menus.askForget(t);case"claude":if(this.desk.o.understand)return this.setClaude(t,a);break}if(!this.desk.ready(t))return this.menus.welcome(t,o.noAccount);const b=this.desk.tokenOf(r),P=Number(i)>0?i:void 0,C=U=>U==="p"&&t.practice?!0:U==="r"&&this.desk.hasAccount(t)?!1:void 0;switch(s){case"bal":return this.menus.balance(t);case"eye":return this.look.eye(t);case"wait":return this.waitForCrowd(t.id,a);case"search":return this.look.searched(t);case"dep":return this.menus.deposit(t);case"wd":return this.menus.withdraw(t);case"pick":if(a==="buy"||a==="alert"||a==="plan")return this.choose.pickCoin(t,{purpose:a,shelf:r,spend:P,time:Sn(p)});break;case"buy":{const U=C(p);if(!a||a==="c"&&b)return this.next(t,{purpose:"buy",token:b});if(a==="a"&&b&&P&&U!==void 0)return this.next(t,{purpose:"buy",token:b,spend:P},U);break}case"sell":{const U=C(p);if(!a||a==="c"&&b)return this.next(t,{purpose:"sell",token:b});if(a==="f"&&b&&Number(P)<=100&&U!==void 0)return this.next(t,{purpose:"sell",token:b,fraction:Number(P)/100},U);break}case"drop":return{text:o.cancelled,buttons:[[{text:o.b.menu,data:"menu"}]]};case"keep":{const U=this.desk.tokenOf(a);if(U)return{text:o.kept(this.desk.coin(t,U.symbol)),buttons:[this.desk.toMenu(t)]};break}case"alerts":return this.standing.alerts(t);case"alert":if(a==="c"&&b)return this.next(t,{purpose:"alert",token:b});if(a==="p"&&b&&Number(i))return this.standing.setAlert(t,{token:b,pct:Math.abs(Number(i)),when:Number(i)>0?"above":"below"});if(a==="x"&&b&&P)return this.standing.setAlert(t,{token:b,price:Number(P)},!0);if(a==="del")return this.desk.store.update(t.id,U=>U.alerts=U.alerts?.filter(E=>E.id!==r)),this.standing.alerts(t);break;case"plans":return this.standing.plans(t);case"plan":if(a==="s"&&b){const U=C(y);if(U!==void 0)return this.next(t,{purpose:"plan",token:b,spend:P,time:Sn(p)},U)}if(a==="go")return(await this.standing.offerPlan(t,r)).reply;if(a==="skip")return{text:o.planSkipped,buttons:[this.desk.toMenu(t)]};if(a==="del")return this.desk.store.update(t.id,U=>U.plans=U.plans?.filter(E=>E.id!==r)),i?{text:o.planStopped,buttons:[this.desk.toMenu(t)]}:this.standing.plans(t);break;case"rules":return this.menus.rules(t);case"rule":return this.menus.ruleChoices(t,a);case"set":if(this.menus.setRule(t,a,r==="off"?null:Number(r)))return{...this.menus.rules(t),text:o.ruleSet+this.menus.rules(t).text};break;case"ok":return(await this.orders.approvePractice(t.id,a)).reply;case"no":return this.orders.cancel(t,a);case"less":return(await this.orders.sellLess(t,a)).reply}return this.desk.leadsNowhere(t,r)}practice(t,n){const o=this.desk.store.user(t);n==="off"?this.menus.leavePractice(o):n==="top"?this.menus.addPretendMoney(o):this.menus.startPractice(o)}async offer(t,n){const o=this.desk.store.user(t);return(n.practice===!0?!o.practice:!this.desk.hasAccount(o))?{reply:{text:this.desk.words(o).noAccount}}:n.plan?this.standing.offerPlan(o,n.plan):n.less?this.orders.sellLess(o,n.less):this.orders.offerSale(o,n)}waitForCrowd(t,n){const o=this.desk.store.user(t);return n&&this.orders.cancel(o,n),this.look.waitForCrowd(o)}stopWatching=t=>this.menus.stopWatching(this.desk.store.user(t));setRule=(t,n,o)=>this.menus.setRule(this.desk.store.user(t),n,o);openOrder=(t,n)=>this.orders.openOrder(t,n);approvePractice=(t,n)=>this.orders.approvePractice(t,n);overLimit(t,n,o){const s=this.desk.store.user(t);return o?s.practice&&this.orders.overLimit(s,n,!0):this.orders.overLimit(s,n,!1)}practiceTrade=(t,n,o,s)=>this.orders.practiceTrade(t,n,o,s);practiceSend=(t,n,o,s)=>this.orders.practiceSend(t,n,o,s);onAccount=(t,n,o)=>this.phone.onAccount(t,n,o);isWatched=(t,n)=>this.phone.isWatched(t,n);takeOrder=(t,n,o)=>this.phone.takeOrder(t,n,o);giveBack=(t,n,o)=>this.phone.giveBack(t,n,o);onOrder=(t,n,o)=>this.phone.onOrder(t,n,o);onStep=(t,n)=>this.phone.onStep(t,n);search=t=>this.look.search(this.desk.store.user(t));coins=()=>Qo(this.desk.chain);marks=()=>this.desk.o.crowd?.marks??[];onBalances=(t,n,o)=>this.chain.onBalances(t,n,o);onDepositWaiting=(t,n)=>this.chain.onDepositWaiting(t,n);lacks=(t,n)=>this.chain.lacks(t,n);tick=()=>this.standing.tick();moments=()=>this.standing.moments();totals(){const t=this.desk.store.users();return{accounts:t.filter(this.desk.hasAccount).length,trades:this.desk.store.counted("trades"),practising:t.filter(n=>n.practice).length,practiceTrades:this.desk.store.counted("practiceTrades")}}}const It=5*6e4,Nn=1.5,On=(e,t)=>e>t*Nn||t>e*Nn;class ir{constructor(t,n=(a,r)=>fetch(a,r),o=2e4,s=Date.now){this.chain=t,this.fetchFn=n,this.maxAgeMs=o,this.now=s}cache=new Map;doubted=new Map;readAt=-1/0;troubledSince;gaps=new Map;reading;async prices(t){return Object.fromEntries(Object.entries(await this.market(t)).map(([n,o])=>[n,o.price]))}noneSince(t){return this.gaps.get(t)}age(t){return Math.abs(this.now()-t)}async market(t){t.length&&this.age(this.readAt)>this.maxAgeMs&&await(this.reading??=this.readAll().finally(()=>this.reading=void 0));const n={};for(const o of t){const s=this.cache.get(o);s&&this.age(s.at)<=It&&(n[o]={price:s.price,day:s.day})}return n}async readAll(){const t=Array.from({length:Math.ceil(this.chain.tokens.length/30)},(s,a)=>this.chain.tokens.slice(a*30,a*30+30)),n=await Promise.all(t.map(s=>this.read(s).catch(()=>{}))),o=this.now();n.every(s=>s!==void 0)&&n.some(Boolean)?(this.readAt=o,this.troubledSince=void 0):this.troubledSince??=o;for(const{symbol:s}of this.chain.tokens){const a=this.cache.get(s)?.at;a!==void 0&&this.age(a)<=It?this.gaps.delete(s):this.gaps.has(s)||this.gaps.set(s,a??o)}}async read(t){const n=await Yn(8e3,async a=>{const r=await this.fetchFn(`https://api.dexscreener.com/tokens/v1/bsc/${t.map(i=>i.address).join(",")}`,{signal:a});return r.ok?await r.json():void 0});if(!Array.isArray(n))return;const o=new Map;for(const a of n){const r=String(a?.baseToken?.address).toLowerCase(),i=Number(a?.priceUsd),p=Number(a?.liquidity?.usd)||0,y=a?.priceChange?.h24;i>0&&i<1/0&&p>=(o.get(r)?.liquidity??0)&&o.set(r,{price:i,liquidity:p,day:typeof y=="number"?y:void 0})}const s=t.flatMap(a=>{const r=o.get(a.address.toLowerCase());return r?[{symbol:a.symbol,m:r}]:[]});for(const{symbol:a,m:r}of s)this.believes(a,r.price)&&this.cache.set(a,{price:r.price,day:r.day,at:this.now()});return s.length}believes(t,n){const o=this.cache.get(t),s=this.doubted.get(t);return o!==void 0&&this.age(o.at)<=It&&On(n,o.price)&&(s===void 0||On(n,s))?(this.doubted.set(t,n),!1):(this.doubted.delete(t),!0)}}const cr={USDT:1,USDC:1,USD1:1,USDe:1,WBNB:880,ETH:3900,XAN:.031,XAUM:4180,LINK:21.4,UNI:9.8,AAVE:265,WLFI:.19,PEPE:94e-7,FLOKI:71e-6,BABYDOGE:12e-10,CHEEMS:11e-7,$BANANA:.0062,MUBARAK:.027,TUT:.019,BROCCOLI:.024,哈基米:.0432,龙虾:.0118,币安人生:.152,QQQB:612,SPCXB:418,SPYB:688,CRCLB:121,MUB:141,TSLAB:402,NVDAB:188,SNDKB:96,MSTRB:334,GMEB:27.6,AAPLB:266,BNCB:14.2};class dr{table;constructor(t=cr){this.table={...t}}set(t,n){this.table[t]=n}async prices(t){const n={};for(const o of t)this.table[o]!==void 0&&(n[o]=this.table[o]);return n}}const lr={success:"go",primary:"next",danger:"alarm",plain:""},ur=/(<\/?[bi]>|<code>[\s\S]*?<\/code>|<blockquote>[\s\S]*?<\/blockquote>)/,Cn=e=>e.replace(/^<\w+>|<\/\w+>$/g,""),et=(e,t)=>e.replace(/&(?!(?:amp|lt|gt|#\d+);)/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/%(?=\p{L})/gu,"%⁠").replace(/█+/g,n=>$t(t,n.length*.62)),hr=(e,t)=>`<div class="paper s draw">${e.split(`
`).map(n=>n.split(/ {2,}/)).map(([n,...o])=>Se(et(n,t),et(o.join(" "),t))).join("")}</div>`;function xo(e,t,n=!1){let o="",s="";const a=()=>{s.trim()&&(o+=`<span class="t">${s.replace(/^\n+|\n+$/g,"")}</span>`),s=""};for(const r of e.split(ur))if(r.startsWith("<blockquote>"))a(),o+=hr(Cn(r),t);else if(r.startsWith("<code>")){const i=Cn(r);s+=n?`<button type="button" class="say" data-say="${W(hs(i))}">${et(i,t)}</button>`:`<code>${et(i,t)}</code>`}else s+=/^<\/?[bi]>$/.test(r)?r:et(r,t);return a(),o}const pr={title:"AnomaEASY: everyone sees the trade, not who made it",about:"A Telegram bot for private trading on BNB Chain. The public record shows what was traded, how much and when, never who did it. Try the real bot on this page with pretend money.",otherLang:"한국어",langLabel:"Change language",menu:"Menu",nav:{seen:"What others see",how:"How it works",limits:"What it cannot hide"},source:"Source code",wallet:{have:"Your wallet is in this browser.",open:"Open it"},paper:{cap:"BNB Chain public record",anyone:"anyone can read",time:"Time",paid:"Paid",got:"Got",trader:"Trader",hidden:"hidden"},eyes:{mine:"You see",others:"Others see"},key:{mine:"Yours",naked:"Exposed",glass:"Hidden"},film:{name:"The film about AnomaEASY",close:"Close",subtitles:{en:"English",ko:"Korean"}},hero:{one:"Everyone sees the trade.",two:["Not ","who"," made it."],sub:"A Telegram bot that buys and sells memecoins, stocks and coins on BNB Chain. Other bots leave your wallet address on every trade. This one covers it.",telegram:"Open in Telegram",app:"Open the app",film:"Watch the film",length:"2:16",soon:"The bot’s server is not switched on yet. Its real code already runs in the chat on this page, and the app works on its own.",out:"This is what the public record says",outYours:"You just traded. With real money, the public record would say this",outNote:"An ordinary bot writes your wallet address where this one covers it.",example:"example",now:"just now",own:"Your chat and balance: not on the public record",shut:"This is how much of it a stranger sees",real:"This is the bot’s real code, running inside this page."},chat:{label:"Try the bot",prices:{none:"pretend money",live:"live prices, pretend money",made:"example prices, pretend money"},madeUp:"The price source does not answer right now, so this page uses example prices.",again:"Start over",placeholder:"Type to the bot",send:"Send",typing:"The bot is typing",failed:"Something went wrong here. Please try that again.",first:["buy 10 PEPE","buy 25 Tesla","alert BNB +5%"],traded:["stranger","balance"],fallen:["stranger","buy 5 BNB every day at 9","limits"],fall:(e,t)=>`Make ${e} fall ${t}%`,fell:(e,t)=>`You made ${e} fall ${t}%, on this page only`},look:{head:"Now look yourself up",sub:"Anyone can search any address on BNB Chain. No login, no permission, and you never find out who did.",example:"This is an example. Make a trade in the chat above, and your own will be here.",yours:"These are the practice trades you just made above. With real money it would look like this.",address:"example address",ordinary:"With an ordinary trading bot",here:"With AnomaEASY",in:"Money in",bought:"Trades",holds:"Holds now",result:"Winning or losing",into:e=>`${e} USDT into AnomaPay`,came:e=>`${e} USDT`,ordinaryNote:"Whoever finds this address sees all of it, forever, and can copy each trade as it happens.",hereNote:"They see that money went into AnomaPay. The trades after that do not carry this address.",copy:'Copying is automatic by now. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode’s public guide</a> builds a BNB Chain bot that repeats the purchases of any wallet you point it at.'},hide:{head:"How well hidden?<br>The bot tells you.",sub:"Hiding is not yes or no. If you put money in and trade a minute later, a stranger can guess that it was you. Wait, and others use AnomaPay in the meantime.",put:"I put in 100 USDT and trade",later:"later",amounts:["10 USDT","All of it"],waits:["1 minute","10 minutes","1 hour","6 hours","1 day","3 days","1 week"],wait:"How long you wait",amount:"How much you trade",ask:"Could a stranger tell that it was me?",dots:(e,t,n)=>e==="0"?"Nobody else leaves a hidden record in that time.":t<2?`Other people leave about ${e==="1"?"one hidden record":`${e} hidden records`} in that time, with a single deposit or payment. That is the other dot.`:`Other people leave about ${e} hidden records in that time, with some ${t} deposits, payments and trades. Each dot is ${n>1?`${n} of them`:"one of them"}.`,find:"Which one is you?",counted:(e,t,n)=>`Counted on BNB Chain just now: ${e} hidden records, ${t} from the last 24 hours, ${n} from the last 7 days.`,older:(e,t,n)=>`Counted on BNB Chain on December 22, 2026: ${e} hidden records, ${t} from 24 hours, ${n} from 7 days.`,rule:"This is the same rule the bot uses. It is a rule of thumb, not a proof: it counts records, not people."},steps:{head:"From Start to your first trade",sub:"Five taps to a first practice trade. With real money it is seventeen, besides the steps at your exchange. Six of them are for writing down and proving your 24 words.",list:[["Open an account","One tap. No name, no email, no waiting. The key that moves money is made on your phone and stays there."],["Put in a little USDT","Send it to your own deposit address from an exchange or a wallet. The bot tells you when it is there, and one tap moves it in. The first time, that address also needs about a cent of BNB for the network fee."],["Order in the chat, approve on the phone","Type “buy 10 PEPE” or tap a button. The phone shows what you get, what it costs and what others will see. Money moves only when you press “Approve”."],["Look back as a stranger","About a minute later the trade is done. One switch shows your account the way everyone else sees it."]],alt:["The first screen of the app, with the button that opens an account","The deposit screen","The approval screen, with the button that moves the money","The account as others see it, covered with black glass"]},who:{head:"The bot can look.<br>Only your phone can pay.",sub:"The bot’s server keeps keys that open your balance, so it can warn you in time. The key that signs a payment is made on your phone and never leaves it.",cols:["What you have","What you trade","Who you are","Can spend it"],rows:[["You","all of it","all of it","only you know","Yes, by approving"],["The bot’s server","sees it, to warn you in time","sees it","your Telegram account","No"],["Telegram","only what the chat says","only what the chat says","your Telegram account","Not from its servers"],["AnomaPay’s servers","can add it up from your trades","see it, to make the proof","no name, but your deposit address and internet address","No"],["Public servers the app asks","only what waits at your deposit address","the trade, without a name","your internet address, and one of them your deposit address","No"],["Everyone else","#","the trade, without a name","#","No"]],prove:"Do not take our word for it",proveSub:"<code>npm run prove:server</code> opens an account the way a phone does, takes everything the server was given, and tries to spend with it. It cannot.",cases:{head:"What happens to bots that can pay",list:[["$3 million",'drained from 11 users of <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a>, September 2024'],["$953,000",'drained from 48 wallets of <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> users, October 2026']],end:"A bot that can sign for you can be made to sign for someone else. Both promised to pay it back."}},first:{head:"It speaks first.<br>It never trades alone.",sub:"Prices move while you work and while you sleep. The bot watches, tells you, and waits for your answer.",note:"Three of its real messages, with example numbers.",shelf:e=>`${e} things to trade`,shelfSub:"All paid in USDT, all inside AnomaPay. Tap one to try it in the chat.",memes:"Memecoins",stocks:"Stocks",coins:"Coins and gold"},limits:{head:"What it cannot hide",sub:"Better to hear it here than to find out later.",list:[["The trade itself","What was swapped, how much and when stands in the public record. Only the name is missing."],["Money going in and out","Your deposit address and the address you send to are ordinary ones. Everyone can see them, and the amounts."],["A small crowd","AnomaPay on BNB Chain is young. In December 2026 other people made about fifteen deposits and payments a day there, and now and then a trade. The fewer they are, the easier a guess. That is why the bot counts them for you."],["AnomaPay’s own servers","They make the proof that hides you. So they see each trade and payment with its amounts, know your deposit address, and can add up what you have. They get no name, and no key that signs."],["The bot’s server","It can read your balance, and the app inside Telegram comes from it. Someone who breaks in cannot pay with what is there, but could show you a changed app the next time you open it."],["Telegram","It keeps chats with bots on its servers, so it could read your orders and the bot’s answers. Its app on your phone also keeps your key, so you trust it the way you trust the phone. If you use the app without the bot, neither Telegram nor the bot’s server sees anything. Then nobody warns you either."]]},ask:{head:"Questions",list:[["Did Anoma or Binance make this?","No. AnomaEASY is an independent, open-source project. It uses AnomaPay’s public servers and Anoma’s open-source toolkit. The stock tokens are Binance’s."],["What does it cost?","The bot takes nothing. AnomaPay charges a fee for putting a trade on the chain. It was about 0.03 USDT when we traded for real. The app shows the fee before you approve."],["How long does a trade take?","About a minute. That is how long AnomaPay needs for the proof that hides you, so this is not a tool for being first. You can close the app, and the bot tells you when it is done."],["What if I lose my phone?","Your 24 words bring everything back on a new one. Without the words nobody can do that: not the bot, and not us."],["What if the bot disappears?","Your money is in AnomaPay, not with the bot. The app works without it in any browser, and all of the code is public."],["Where does it work?","Wherever AnomaPay serves. It does not serve the United States, for example. Practice works everywhere."],["Should I use a lot of money?","No. This is new and nobody has audited it. A real deposit and a real trade have gone through, with very little money. Start like that."]]},end:{head:"Let them look.",sub:"The trade is there for everyone. You are not.",unofficial:"Independent and open source, with no fee of its own. Not made by Anoma, AnomaPay, Binance or Telegram. For adults (18+) and personal use.",entry:"An entry to the BNB Chain Privacy Hackathon, AnomaPay track.",licence:"MIT licence"}},mr={title:"AnomaEASY: 거래는 보여도, 당신은 안 보입니다",about:"BNB Chain에서 신원을 남기지 않고 거래하는 텔레그램 봇입니다. 공개 기록에는 무엇을 얼마나 언제 거래했는지가 남고, 누가 했는지는 남지 않습니다. 이 페이지에서 가짜 돈으로 진짜 봇을 써 보세요.",otherLang:"English",langLabel:"언어 바꾸기",menu:"메뉴",nav:{seen:"남에게 보이는 것",how:"쓰는 순서",limits:"숨겨 주지 못하는 것"},source:"소스 코드",wallet:{have:"이 브라우저에 내 지갑이 있습니다.",open:"지갑 열기"},paper:{cap:"BNB Chain 공개 기록",anyone:"누구나 봄",time:"시각",paid:"낸 것",got:"받은 것",trader:"거래한 사람",hidden:"가려짐"},eyes:{mine:"내 눈",others:"남의 눈"},key:{mine:"내 것",naked:"드러난 것",glass:"가려진 것"},film:{name:"AnomaEASY 소개 영상",close:"닫기",subtitles:{en:"영어",ko:"한국어"}},hero:{one:"거래는 보여도,",two:["","당신","은 안 보입니다."],sub:"BNB Chain에서 밈코인, 주식, 코인을 사고파는 텔레그램 봇입니다. 다른 봇은 거래마다 내 지갑 주소를 남깁니다. 이 봇은 그 자리를 가립니다.",telegram:"텔레그램에서 열기",app:"앱 열기",film:"영상 보기",length:"2분 16초",soon:"봇 서버는 아직 켜지 않았습니다. 진짜 봇 코드는 이 페이지의 대화창에서 이미 돌고 있고, 앱은 혼자서도 됩니다.",out:"공개 기록에는 이렇게 남습니다",outYours:"방금 거래하셨습니다. 진짜 돈이었다면 공개 기록에 이렇게 남습니다",outNote:"보통 봇은 여기 가려진 자리에 내 지갑 주소를 적습니다.",example:"예시",now:"방금",own:"대화와 잔고는 공개 기록에 없습니다",shut:"남에게는 이쪽이 이만큼 보입니다",real:"진짜 봇 코드가 이 페이지 안에서 돌고 있습니다."},chat:{label:"봇 써 보기",prices:{none:"가짜 돈",live:"진짜 가격, 가짜 돈",made:"예시 가격, 가짜 돈"},madeUp:"지금 가격을 받아 오지 못해서, 이 페이지는 예시 가격을 씁니다.",again:"처음부터",placeholder:"봇에게 보내기",send:"보내기",typing:"봇이 쓰는 중",failed:"여기서 문제가 생겼습니다. 다시 한 번 해 주세요.",first:["페페 10달러 사","테슬라 25달러 사","비앤비 5% 오르면 알려줘"],traded:["남의 눈","잔고"],fallen:["남의 눈","매일 9시 비앤비 5달러 사줘","한도"],fall:(e,t)=>`${e} ${t}% 떨어뜨려 보기`,fell:(e,t)=>`${e} 가격을 ${t}% 떨어뜨렸습니다. 이 페이지에서만 그렇습니다`},look:{head:"이제 나를 검색해 보세요",sub:"BNB Chain에서는 누구나 아무 주소나 검색할 수 있습니다. 로그인도 허락도 필요 없고, 누가 봤는지 나는 알 수 없습니다.",example:"이것은 예시입니다. 위 대화창에서 거래해 보면 그 거래가 여기에 나옵니다.",yours:"위에서 방금 하신 연습 거래입니다. 진짜 돈이었다면 이렇게 보입니다.",address:"예시 주소",ordinary:"보통 거래 봇을 썼다면",here:"AnomaEASY를 썼다면",in:"들어온 돈",bought:"거래",holds:"지금 가진 것",result:"손익",into:e=>`AnomaPay에 ${e} USDT 넣음`,came:e=>`${e} USDT`,ordinaryNote:"이 주소를 찾은 사람은 전부를 계속 볼 수 있고, 거래할 때마다 따라 할 수 있습니다.",hereNote:"AnomaPay에 돈이 들어간 것까지는 보입니다. 그다음 거래에는 이 주소가 남지 않습니다.",copy:'따라 사는 일은 이미 자동입니다. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode의 공개 안내서</a>대로 하면, 정해 둔 지갑이 사는 것을 그대로 따라 사는 BNB Chain 봇이 만들어집니다.'},hide:{head:"얼마나 잘 숨었는지도<br>봇이 말해 줍니다",sub:"숨는다는 것은 되고 안 되고의 문제가 아닙니다. 돈을 넣고 1분 뒤에 거래하면 남이 나라고 짐작할 수 있습니다. 기다리면 그사이 다른 사람들도 AnomaPay를 씁니다.",put:"100 USDT를 넣고, 거래는",later:"뒤에",amounts:["10 USDT","전부"],waits:["1분","10분","1시간","6시간","하루","3일","일주일"],wait:"기다리는 시간",amount:"거래하는 금액",ask:"남이 나라는 것을 알 수 있을까요?",dots:(e,t,n)=>e==="0"?"그사이 숨은 기록을 남기는 다른 사람이 없습니다.":t<2?`그사이 다른 사람들이 숨은 기록을 ${e}개쯤 남깁니다. 입금이나 송금 한 건입니다. 나머지 점 하나가 그것입니다.`:`그사이 다른 사람들이 숨은 기록을 ${e}개쯤 남깁니다. 입금, 송금, 거래를 합쳐 ${t}건쯤입니다. 점 하나가 그중 ${n>1?`${n}건`:"한 건"}입니다.`,find:"어느 것이 나일까요?",counted:(e,t,n)=>`방금 BNB Chain에서 센 숫자입니다. 숨은 기록 ${e}개, 그중 최근 24시간 ${t}개, 최근 7일 ${n}개.`,older:(e,t,n)=>`2026년 12월 22일에 BNB Chain에서 센 숫자입니다. 숨은 기록 ${e}개, 그중 24시간 ${t}개, 7일 ${n}개.`,rule:"봇이 쓰는 것과 같은 규칙입니다. 사람 수가 아니라 기록 수를 센 어림셈이지 증명은 아닙니다."},steps:{head:"시작부터 첫 거래까지",sub:"첫 연습 거래까지 다섯 번 누릅니다. 진짜 돈이면 거래소에서 누르는 것을 빼고 열일곱 번이고, 그중 여섯 번은 24개 단어를 적고 확인하는 데 씁니다.",list:[["계좌를 엽니다","한 번 누르면 됩니다. 이름도 이메일도 기다림도 없습니다. 돈을 움직이는 열쇠는 내 폰에서 만들어지고 거기에만 있습니다."],["USDT를 조금 넣습니다","거래소나 지갑에서 내 입금 주소로 보냅니다. 도착하면 봇이 알려 주고, 한 번 누르면 숨은 계좌로 옮겨집니다. 처음 한 번은 네트워크 수수료로 BNB도 1센트어치쯤 필요합니다."],["대화창에서 주문하고 폰에서 승인합니다","“페페 10달러 사”라고 보내거나 버튼을 누릅니다. 받을 것, 드는 돈, 남에게 보일 것이 폰에 나옵니다. 돈은 “승인”을 눌러야 움직입니다."],["남의 눈으로 돌아봅니다","1분쯤 뒤 거래가 끝납니다. 스위치를 한 번 누르면 내 계좌가 남들에게 보이는 모습 그대로 나옵니다."]],alt:["계좌 만들기 버튼이 있는 앱의 첫 화면","입금 화면","돈을 움직이는 버튼이 있는 승인 화면","검은 유리로 가려진, 남에게 보이는 내 계좌"]},who:{head:"봇은 볼 수만 있습니다.<br>돈은 내 폰만 움직입니다.",sub:"봇 서버에는 잔고를 열어 보는 열쇠가 있습니다. 그래서 제때 알려 줄 수 있습니다. 돈을 보내는 서명 열쇠는 내 폰에서 만들어지고 밖으로 나가지 않습니다.",cols:["가진 것","거래 내용","내가 누구인지","돈을 쓸 수 있나"],rows:[["나","전부","전부","나만 압니다","예, 승인하면"],["봇 서버","제때 알리려고 봅니다","봅니다","내 텔레그램 계정","아니요"],["텔레그램","대화에 나온 만큼만","대화에 나온 만큼만","내 텔레그램 계정","서버에서는 못 씁니다"],["AnomaPay 서버","거래를 더하면 알 수 있습니다","증명을 만드느라 봅니다","이름은 모르고, 입금 주소와 인터넷 주소는 압니다","아니요"],["앱이 물어보는 공개 서버","입금 주소에 와 있는 돈만","이름 없는 거래만","인터넷 주소, 그중 한 곳은 입금 주소도","아니요"],["그 밖의 모두","#","이름 없는 거래만","#","아니요"]],prove:"말로만 믿지 마세요",proveSub:"<code>npm run prove:server</code>는 폰이 하는 그대로 계좌를 열고, 서버가 받은 것을 전부 꺼내 그것으로 돈을 써 보려 합니다. 쓸 수 없습니다.",cases:{head:"돈을 보낼 수 있는 봇에 생긴 일",list:[["300만 달러",'2024년 9월, <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a> 이용자 11명에게서 빠져나감'],["95만 3천 달러",'2026년 10월, <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> 이용자의 지갑 48개에서 빠져나감']],end:"나 대신 서명할 수 있는 봇은 남을 위해 서명하게 될 수도 있습니다. 두 곳 모두 돌려주겠다고 했습니다."}},first:{head:"먼저 말을 걸지만,<br>혼자 거래하지는 않습니다",sub:"가격은 일할 때도 잘 때도 움직입니다. 봇은 지켜보다가 알려 주고, 대답을 기다립니다.",note:"봇이 실제로 보내는 메시지 세 개입니다. 숫자는 예시입니다.",shelf:e=>`거래할 수 있는 것 ${e}가지`,shelfSub:"모두 USDT로 값을 치르고, 모두 AnomaPay 안에서 거래합니다. 누르면 대화창에서 바로 해 볼 수 있습니다.",memes:"밈코인",stocks:"주식",coins:"코인과 금"},limits:{head:"숨겨 주지 못하는 것",sub:"나중에 알게 되는 것보다 여기서 듣는 편이 낫습니다.",list:[["거래 자체","무엇을 얼마나 언제 바꿨는지는 공개 기록에 남습니다. 빠지는 것은 이름뿐입니다."],["들어오고 나가는 돈","입금 주소와 돈을 보내는 주소는 보통 주소입니다. 주소도 금액도 누구나 볼 수 있습니다."],["아직 적은 사람 수","BNB Chain의 AnomaPay는 나온 지 얼마 안 됐습니다. 2026년 12월에 다른 사람들이 한 일은 하루에 입금과 송금 열다섯 건쯤, 거래는 어쩌다 한 건입니다. 사람이 적을수록 짐작하기 쉽습니다. 그래서 봇이 대신 세어 줍니다."],["AnomaPay 서버","나를 가리는 증명을 만드는 곳입니다. 그래서 거래와 송금을 금액까지 하나하나 보고, 입금 주소를 알고, 가진 돈도 더해 볼 수 있습니다. 이름과 서명 열쇠는 받지 않습니다."],["봇 서버","내 잔고를 읽을 수 있고, 텔레그램 안의 앱도 여기서 옵니다. 누가 침입해도 거기 있는 것으로 돈을 보낼 수는 없지만, 다음에 열 때 가짜 앱을 보여 줄 수는 있습니다."],["텔레그램","봇과의 대화는 텔레그램 서버에 남으므로, 텔레그램은 내 주문과 봇의 대답을 볼 수 있습니다. 내 열쇠도 폰의 텔레그램 앱이 보관하니, 폰을 믿는 만큼 그 앱도 믿는 셈입니다. 봇 없이 앱만 쓰면 봇 서버도 텔레그램도 아무것도 못 봅니다. 대신 제때 알려 주는 사람도 없습니다."]]},ask:{head:"자주 묻는 것",list:[["Anoma나 Binance가 만든 것인가요?","아닙니다. AnomaEASY는 독립적으로 만든 공개 소스 프로젝트입니다. AnomaPay의 공개 서버와 Anoma의 공개 도구를 씁니다. 주식 토큰은 Binance의 것입니다."],["비용은 얼마인가요?","봇은 아무것도 받지 않습니다. 거래를 체인에 올리는 수수료를 AnomaPay가 받습니다. 진짜 돈으로 거래해 봤을 때 0.03 USDT쯤이었습니다. 승인하기 전에 앱이 수수료를 보여 줍니다."],["거래는 얼마나 걸리나요?","1분쯤 걸립니다. 나를 가리는 증명을 AnomaPay가 만드는 시간입니다. 그래서 남보다 먼저 사는 용도로는 맞지 않습니다. 앱을 닫아도 되고, 끝나면 봇이 알려 줍니다."],["폰을 잃어버리면요?","24개 단어가 있으면 새 폰에서 전부 되찾습니다. 단어가 없으면 봇도, 만든 사람도 되찾아 줄 수 없습니다."],["봇이 사라지면요?","돈은 봇이 아니라 AnomaPay 안에 있습니다. 앱은 봇 없이도 아무 브라우저에서나 되고, 코드는 전부 공개되어 있습니다."],["어디서 쓸 수 있나요?","AnomaPay가 서비스하는 곳에서 됩니다. 예를 들어 미국에서는 안 됩니다. 연습은 어디서나 됩니다."],["큰돈을 넣어도 되나요?","아니요. 새로 만든 것이고 보안 감사를 받지 않았습니다. 아주 적은 돈으로 진짜 입금과 진짜 거래까지는 해 봤습니다. 그 정도로 시작하세요."]]},end:{head:"볼 테면 보라고 하세요.",sub:"거래는 누구에게나 보입니다. 당신은 안 보입니다.",unofficial:"독립적으로 만든 공개 소스이며, 따로 받는 수수료가 없습니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 성인(18세 이상)의 개인 용도로만 쓸 수 있습니다.",entry:"BNB Chain Privacy Hackathon, AnomaPay 트랙 출품작입니다.",licence:"MIT 라이선스"}},ae={en:pr,ko:mr},_e=Rn(jn),_t="https://github.com/mycyi1994-hash/BinanceHACK",fr="0x1234567890abcdef1234567890abcdef12345678",tt=(e,t)=>Le(e,t,_e.tokens.find(n=>n.symbol===e)),Ao=(e,t)=>`<div class="seg eyes" id="${t}" data-at="0">${[ae[e].eyes.mine,ae[e].eyes.others].map((n,o)=>`<button type="button" data-at="${o}" aria-pressed="${o===0}">${n}</button>`).join("")}</div>`,So=(e,t)=>{const n=ae[e].hero,o=`<a class="pill${t.on?" soft":""}" href="./app/">${n.app}</a>`;return`${t.on?`<a class="pill" href="${W(t.link)}">${n.telegram}</a>`:""}${o}<a class="pill soft film" href="${ht}AnomaEASY.mp4">${De("play",18)}${n.film}<small>${n.length}</small></a>`},ht="./film/",br=e=>{const t=ae[e].film,n=o=>`<track kind="captions" srclang="${o}" label="${t.subtitles[o]}" src="${ht}${o}.vtt"${o===e?" default":""}>`;return`<button type="button" class="round" aria-label="${t.close}">${De("x",22)}</button><video controls playsinline poster="${ht}poster.webp" src="${ht}AnomaEASY.mp4">${n("en")}${n("ko")}</video>`},To={time:"18:42:07",paid:"3 USDT",got:"742,500 PEPE"},nn=(e,t)=>{const n=ae[e].paper;return`<div class="paper draw"><div class="cap"><span>${n.cap}</span><span>${n.anyone}</span></div>${Se(n.time,`${W(t.time)}<small>${W(t.note)}</small>`)}${Se(n.paid,W(t.paid))}${Se(n.got,W(t.got))}${Se(n.trader,$t(n.hidden))}</div>`},yr=(e,t)=>{const n=ae[e],[o,s,a]=n.hero.two,r=tt("PEPE",e).emoji;return`
<header class="hero">
  <div class="bar-top">
    <a class="name" href="./">${Ft(34)}<b>AnomaEASY</b></a>
    <nav id="links" popover>${["seen","how","limits"].map(i=>`<a href="#${i}">${n.nav[i]}</a>`).join("")}<a href="${_t}">${n.source}</a></nav>
    <button type="button" class="lang" id="lang" lang="${e==="ko"?"en":"ko"}" aria-label="${n.langLabel}">${n.otherLang}</button>
    <button type="button" class="round" id="menu" popovertarget="links" aria-label="${n.menu}">${De("menu",24)}</button>
  </div>
  <div class="sides">
  <div class="out">
    <div class="say-it">
      <h1>${n.hero.one}<br>${o}<span class="mine secret">${s}</span>${a}</h1>
      <p class="lead">${n.hero.sub}</p>
      <div class="ways">${So(e,t)}</div>
      ${t.on?"":`<p class="small sub note">${n.hero.soon}</p>`}
    </div>
    <div class="slot">
      <p class="told"><b id="outcap">${n.hero.out}</b><small class="small sub">${n.hero.outNote}</small></p>
      <div class="slips" id="slips">${nn(e,{...To,note:n.hero.example})}</div>
    </div>
  </div>
  <div class="in" id="in">
    <div class="wall" aria-hidden="true">${Xe()}${Xe(r)}</div>
    <div class="coins" aria-hidden="true">${["TSLAB","WBNB"].map(i=>Xe(tt(i,e).emoji)).join("")}</div>
    <div class="in-top"><p class="own" id="own">${n.hero.own}</p>${Ao(e,"eyes")}</div>
    <section class="chat" id="try" aria-label="${n.chat.label}">
      <div class="chat-top">${Ft(38)}<span><b>AnomaEASY</b><small id="prices">${n.chat.prices.none}</small></span><button type="button" class="round" id="again" aria-label="${n.chat.again}" title="${n.chat.again}">${De("again",20)}</button></div>
      <div class="log" id="log" role="log" aria-live="polite"><noscript><p class="m bot">The bot in this window needs JavaScript. Everything else on this page can be read without it.</p><p class="m bot" lang="ko">이 대화창은 자바스크립트를 켜야 움직입니다.</p></noscript></div>
      <div class="chips" id="chips"></div>
      <form id="ask" autocomplete="off"><input id="line" type="text" maxlength="200" enterkeyhint="send" autocapitalize="off" spellcheck="false" placeholder="${n.chat.placeholder}" aria-label="${n.chat.placeholder}"><button aria-label="${n.chat.send}">${De("up",20,2.4)}</button></form>
    </section>
    <p class="small real">${n.hero.real}</p>
  </div>
  </div>
</header>
<ul class="key bleed">${["mine","naked","glass"].map(i=>`<li class="${i}">${n.key[i]}</li>`).join("")}</ul>`},wr=e=>({own:!1,came:100,trades:[{at:"18:42",paid:"3 USDT",got:"742,500 PEPE"},{at:"09:15",paid:"25 USDT",got:`0.0621 ${ye(Le("TSLAB",e))}`}],holds:["742,500 PEPE",`0.0621 ${ye(Le("TSLAB",e))}`,"72 USDT"],change:"+4.2%"}),on=(e,t=wr(e))=>{const n=ae[e].look,o=p=>$t(ae[e].paper.hidden,p),s=p=>p.map(y=>`<span class="open">${y}</span>`).join(""),a=t.trades.length>4?[`+${t.trades.length-4}`]:[],r=[...t.trades.slice(0,4).map(p=>`<small>${W(p.at)}</small>${W(p.paid)} → ${W(p.got)}`),...a],i=(p,y,b,P)=>`<div class="answer ${P}"><h3>${p}</h3><div class="paper${P==="naked"?" naked":""}">${y.join("")}</div>${b}</div>`;return i(n.ordinary,[Se(n.in,s([n.came(String(t.came))])),Se(n.bought,s(r)),Se(n.holds,s(t.holds.map(W))),Se(n.result,s([W(t.change)]))],`<p>${n.ordinaryNote}</p><p class="small">${n.copy}</p>`,"naked")+i(n.here,[Se(n.in,`<span>${n.into(String(t.came))}</span>`),Se(n.bought,o(12)),Se(n.holds,o(8)),Se(n.result,o(4))],`<p>${n.hereNote}</p>`,"hidden")},gr=e=>{const t=ae[e].look;return`
<section class="look night" id="seen">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <div class="find">${De("search",26)}<span class="num">${fr}</span><small>${t.address}</small></div>
    <p class="whose" id="whose">${t.example}</p>
    <div class="answers" id="answers">${on(e)}</div>
  </div>
</section>`},yt=[1,10,60,360,1440,4320,10080],Po=100,Mo=[10,Po-po],kr={total:11659,day:18,week:280},$r=(e,t)=>Math.round(e<=1440?t.day*e/1440:t.day+(t.week-t.day)*(e-1440)/8640),vr=[["0","#7de2ff"],[".24","#c4fc50"],[".42","#ffb06a"],[".56","#3a3a40"],[".76","#c58bff"],["1","#59c8ff"]].map(([e,t])=>`<stop offset="${e}" stop-color="${t}"/>`).join("");function xr(e,t,n){const o=Math.ceil(e/t)+1,s=Math.min(19,92/Math.sqrt(o)),a=Math.floor(o*.42),r=Array.from({length:o},(p,y)=>{const b=s*Math.sqrt(y+.5)-(o===1?s*.7:0),P=y*2.399963;return`<circle cx="${(b*Math.cos(P)).toFixed(1)}" cy="${(b*Math.sin(P)).toFixed(1)}" r="${(s*.6).toFixed(2)}"${y===a?' class="you"':""}/>`}),i=[36,67,98].map(p=>`<circle r="${p}"/>`).join("");return`<svg viewBox="-100 -100 200 200" role="img" aria-label="${W(n)}"><linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">${vr}</linearGradient><g class="rings">${i}</g><g class="all" stroke="url(#rim)" stroke-width="${(s*.075).toFixed(2)}">${r.join("")}</g></svg>`}function sn(e,t,n,o){const s=ae[e].hide,a=o??kr,r=$r(yt[t],a),i={kind:"in",at:0,got:{symbol:se,amount:Po}},p={kind:"trade",at:yt[t]*6e4,paid:{symbol:se,amount:Mo[n]}},y={about:"trade",...uo([i,p],p,()=>r)},b=tn[e].eye,P=N=>N.toLocaleString("en-US"),C=mt(r),U=Math.max(1,Math.ceil(C/900)),E=s.dots(P(r),C,U);return{say:`<p class="level" data-level="${y.level}">${b.level[y.level]}</p><div class="meter" data-level="${y.level}"><i></i><i></i><i></i></div><p>${b.why(y,!0)}</p>`,dots:E,crowd:xr(C,U,E),counted:(o?s.counted:s.older)(P(a.total),P(a.day),P(a.week)),waited:s.waits[t]}}const Kt=(e,t="div")=>[...new Set(e)].map(n=>`<${t}>${n}</${t}>`).join("");function Eo(e,t){const n=yt.flatMap((o,s)=>Mo.map((a,r)=>sn(e,s,r,t)));return{verdict:Kt(n.map(o=>o.say)),dots:Kt(n.map(o=>o.dots))}}const In=(e,t,n)=>`<div class="place"><div id="${e}">${t}</div><div class="room" id="${e}-room" aria-hidden="true">${n}</div></div>`,wt=4,Ar=e=>{const t=ae[e].hide,n=sn(e,wt,0),o=Eo(e);return`
<section class="hide" id="hidden">
  <div class="wrap split">
    <div class="ask-it">
      <h2>${t.head}</h2>
      <p class="lead">${t.sub}</p>
      <div class="panel">
        <label for="wait" class="place"><span>${t.put} <b id="waited">${n.waited}</b> ${t.later}</span><span class="room" aria-hidden="true">${Kt(t.waits.map(s=>`${t.put} <b>${s}</b> ${t.later}`),"span")}</span></label>
        <input type="range" id="wait" min="0" max="${yt.length-1}" step="1" value="${wt}" aria-label="${t.wait}" aria-valuetext="${n.waited}">
        <div class="ends small sub"><span>${t.waits[0]}</span><span>${t.waits.at(-1)}</span></div>
        <div class="line-of"><span class="sub">${t.amount}</span><div class="seg" id="size" data-at="0">${t.amounts.map((s,a)=>`<button type="button" data-at="${a}" aria-pressed="${a===0}">${s}</button>`).join("")}</div></div>
        <div class="verdict"><p class="sub">${t.ask}</p>${In("verdict",n.say,o.verdict)}</div>
      </div>
      <p class="small sub">${t.rule}</p>
    </div>
    <div class="crowd-side">
      ${Ao(e,"crowdeyes")}
      <div class="crowd-dots" id="crowd">${n.crowd}</div>
      <p class="which" id="which" aria-hidden="true">${t.find}</p>
      <div class="sub">${In("dots",n.dots,o.dots)}</div>
      <p class="small sub num" id="counted">${n.counted}</p>
    </div>
  </div>
</section>`},Sr=["open","deposit","approve","others"],Tr=e=>{const t=ae[e].steps;return`
<section class="steps" id="how">
  <div class="wrap"><div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div></div>
  <ol class="phones wrap">${t.list.map(([n,o],s)=>`<li><img src="./shots/${e}-${Sr[s]}.webp" width="390" height="844" loading="lazy" decoding="async" alt="${W(t.alt[s])}"><div><h3><i>${s+1}</i>${n}</h3><p>${o}</p></div></li>`).join("")}</ol>
</section>`},Pr=e=>{const t=ae[e].who,n=$t(ae[e].paper.hidden,7),o=s=>s==="#"?n:s;return`
<section class="who">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <table><thead><tr><td></td>${t.cols.map(s=>`<th scope="col">${s}</th>`).join("")}</tr></thead>
    <tbody>${t.rows.map(([s,...a],r)=>`<tr><th scope="row">${s}</th>${a.map((i,p)=>`<td data-col="${W(t.cols[p])}">${r===0&&p===3?`<b class="mine">${i}</b>`:o(i)}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <div class="cards">
      <div class="proof"><h3>${t.prove}</h3><p>${t.proveSub}</p></div>
      <div class="cases"><h3>${t.cases.head}</h3><dl>${t.cases.list.map(([s,a])=>`<div><dt>${s}</dt><dd>${a}</dd></div>`).join("")}</dl><p>${t.cases.end}</p></div>
    </div>
  </div>
</section>`},Mr=e=>{const t=ae[e].first,n=tn[e],o=[["03:12",n.stop(tt("PEPE",e),-11.4,10,8.86,10)],["09:14",n.planDue(tt("WBNB",e),5,n.when({every:"day",hour:9,minute:0}),871.2)],["14:26",n.alertHit(tt("TSLAB",e),440,440.6,4.6)]],a=[["meme",t.memes],["stock",t.stocks],["coin",t.coins]].map(([r,i])=>({title:i,coins:Wt(_e,r,e)}));return`
<section class="first">
  <div class="wrap split">
    <div><h2>${t.head}</h2><p class="lead">${t.sub}</p><p class="small">${t.note}</p></div>
    <ul class="notes">${o.map(([r,i])=>`<li><span class="who-says">${Ft(20)}AnomaEASY<time>${r}</time></span><p>${xo(i.replace(/\n+/g,`
`),ae[e].paper.hidden)}</p></li>`).join("")}</ul>
  </div>
  <div class="wrap shelf">
    <div class="two"><h3>${t.shelf(a.reduce((r,i)=>r+i.coins.length,0))}</h3><p>${t.shelfSub}</p></div>
    ${a.map(r=>`<div class="row"><h4>${r.title}</h4><div>${r.coins.map(i=>`<button type="button" data-coin="${W(i.symbol)}">${Xe(i.emoji)}<span>${W(ye(i))}</span></button>`).join("")}</div></div>`).join("")}
  </div>
</section>`},Er=e=>{const t=ae[e].limits;return`
<section class="limits" id="limits">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <dl>${t.list.map(([n,o])=>`<div><dt>${n}</dt><dd>${o}</dd></div>`).join("")}</dl>
  </div>
</section>`},Br=e=>{const t=ae[e].ask;return`
<section class="questions">
  <div class="wrap split">
    <div><h2>${t.head}</h2>${Xe("?")}</div>
    <div>${t.list.map(([n,o],s)=>`<details${s?"":" open"}><summary>${n}${De("plus",22)}</summary><p>${o}</p></details>`).join("")}</div>
  </div>
</section>`},Nr=(e,t)=>{const n=ae[e];return`
<footer class="end night">
  <div class="wrap">
    <div class="last"><div><p class="lead">${n.end.sub}</p><div class="ways">${So(e,t)}</div></div>${nn(e,{...To,note:""})}</div>
    <h2>${n.end.head}</h2>
    <div class="fine small"><p>${n.end.unofficial} ${n.end.entry}</p><p><a href="${_t}">${n.source}</a><a href="${_t}/blob/HEAD/LICENSE">${n.end.licence}</a></p></div>
  </div>
</footer>`},Or=(e,t)=>`<a class="strip gone" id="have" href="./app/"><span>${ae[e].wallet.have}</span><b>${ae[e].wallet.open}${De("chev",16,2.4)}</b></a>`+yr(e,t)+`<main>${gr(e)}${Ar(e)}${Tr(e)}${Pr(e)}${Mr(e)}${Er(e)}${Br(e)}</main>`+Nr(e,t),Ie=1,Gt=e=>new Promise(t=>void setTimeout(t,e)),Bo=matchMedia("(prefers-reduced-motion: reduce)");class Cr{live=new ir(_e);made=new dr;last=new Map;example=new Set;pushed=new Map;reached=!1;get kind(){return this.example.size?"made":this.reached||this.last.size?"live":"none"}async warm(){const t=await this.live.prices(_e.tokens.map(n=>n.symbol)).catch(()=>({}));this.reached=Object.keys(t).length>0}push(t,n){this.pushed.set(t,(this.pushed.get(t)??1)*n)}async prices(t){const n={},o=await Promise.race([this.live.prices(t).catch(()=>n),Gt(4e3).then(()=>n)]),s=await this.made.prices(t),a={};for(const r of t){o[r]!==void 0&&!this.example.has(r)?this.last.set(r,o[r]):!this.last.has(r)&&s[r]!==void 0&&(this.example.add(r),this.last.set(r,s[r]));const i=this.last.get(r);i!==void 0&&(a[r]=i*(this.pushed.get(r)??1))}return a}}class Ir{constructor(t,n,o,s,a){this.at=t,this.changed=s;const r=a?.used?a:void 0;a&&(a.over=r?"handed":"gone"),this.store=r?.store??new Ca,this.prices=r?.prices??new Cr,this.pushed=r?.pushed??!1,this.used=r!==void 0,r&&(this.line=r.line),this.engine=new rr({store:this.store,sealer:{seal:i=>i},chain:_e,prices:this.prices,mode:"practice",crowd:o}),this.engine.see(Ie,n,Intl.DateTimeFormat().resolvedOptions().timeZone),this.engine.setLang(Ie,n),t.log.replaceChildren(),t.chips.replaceChildren()}store;prices;engine;line=Promise.resolve();waiting=0;pushed;over;last=0;typed=[];used;warned=!1;get lang(){return this.store.user(Ie).lang??"en"}get book(){return this.store.user(Ie).practice}worth=t=>this.prices.prices(t);async start(){this.prices.warm().then(()=>this.tell()),this.own("/start"),await this.inTurn(()=>this.answer(()=>this.engine.onStart(Ie,"practice"),!1))}stop(){this.over="gone"}async say(t){const n=t.trim();if(!n)return;const o=this.own(n);await this.inTurn(()=>this.answer(async()=>{const s=await this.engine.onText(Ie,n,this.typed.push(o)-1);for(const{wipe:a,wipeAlso:r=[]}of s)if(a)for(const i of[o,...r.map(p=>this.typed[p])])i.remove();return s}))}async pick(t){this.own(ye(Le(t,this.lang))),await this.inTurn(()=>this.answer(async()=>(await this.engine.onButton(Ie,`buy:c:${t}`)).map(n=>({...n,edit:!1}))))}async tick(){this.waiting||await this.inTurn(()=>this.look())}inTurn(t){return this.waiting++,this.line=this.line.then(()=>this.over==="gone"?void 0:t()).catch(n=>console.error(n)).finally(()=>this.waiting--)}async look(){const t=await this.engine.tick().catch(()=>[]);if(!this.over){for(const{reply:n,told:o}of t)this.put(n),o();t.length&&this.after()}}own(t){t!=="/start"&&(this.used=!0);const n=document.createElement("div");return n.className="m me come",n.innerHTML=`<span class="t">${W(t)}</span>`,this.add(n),n}aside(t){const n=document.createElement("p");n.className="aside come",n.innerHTML=`<span class="t">${W(t)}</span>`,this.add(n)}add(t){const{log:n}=this.at;for(n.append(t);n.children.length>60;)n.firstElementChild.remove();this.show(t)}show(t){const{log:n}=this.at,o=t.offsetHeight>n.clientHeight-80;n.scrollTo({top:o?t.offsetTop-n.offsetTop-12:n.scrollHeight,behavior:n.children.length>2&&!Bo.matches?"smooth":"instant"})}swap(t,n){const o=t.contains(document.activeElement),s=n();o&&s.querySelector("button")?.focus({preventScroll:!0})}async answer(t,n=!0,o){const s=document.createElement("div");!o&&n&&(s.className="m bot typing",s.setAttribute("aria-label",ae[this.lang].chat.typing),s.innerHTML="<i></i><i></i><i></i>",this.add(s));let a=[];try{[a]=await Promise.all([t(),n?Gt(o?160:420):void 0])}catch(r){console.error(r),a=[{text:ae[this.lang].chat.failed}]}if(s.remove(),!this.over){for(const r of a)this.put(r,r.replaces?this.message(this.store.order(r.replaces)?.messageId):r.edit?o:void 0);this.after()}}message(t){return this.at.log.querySelector(`[data-id="${t}"]`)??void 0}put(t,n){const o=document.createElement("div");o.className="msg come",o.dataset.id=n?.dataset.id??String(++this.last),t.card&&this.store.updateOrder(t.card,a=>a.messageId=Number(o.dataset.id));const s=document.createElement("div");s.className="m bot",s.innerHTML=xo(t.text,ae[this.lang].paper.hidden,!0);for(const a of s.querySelectorAll(".say"))a.onclick=()=>void this.say(a.dataset.say);o.append(s),t.buttons?.length&&o.append(this.keys(t.buttons,o)),n?.isConnected?(this.swap(n,()=>(n.replaceWith(o),o)),o.nextElementSibling||this.show(o)):this.add(o)}keys(t,n){const o=document.createElement("div");o.className="keys";for(const s of t){const a=document.createElement("div");for(const r of s){const i=document.createElement("button");i.type="button",i.className=lr[r.style??"plain"],i.innerHTML=`<span class="t">${W(r.text)}</span>`,i.onclick=()=>{o.dataset.pressed||(o.dataset.pressed="1",this.used=!0,i.classList.add("pressed"),this.inTurn(()=>this.answer(()=>this.engine.onButton(Ie,r.data??"menu"),!0,n)).then(()=>{delete o.dataset.pressed,i.classList.remove("pressed")}))},a.append(i)}o.append(a)}return o}after(){this.suggest(),this.tell(),this.changed()}tell(){if(this.over)return;const t=ae[this.lang].chat,{kind:n}=this.prices;this.at.prices.textContent=t.prices[n],!(n!=="made"||this.warned)&&(this.warned=!0,this.aside(t.madeUp))}suggest(){const t=ae[this.lang].chat,n=Ge(this.book?.trail??[]),o=(i,p,y=!1)=>{const b=document.createElement("button");return b.type="button",b.textContent=i,y&&(b.className="special"),b.onclick=p,b},s=i=>o(i,()=>void this.say(i)),a=this.canFall(),{chips:r}=this.at;this.swap(r,()=>(r.replaceChildren(...n?this.pushed?t.fallen.map(s):[...a?[o(t.fall(a.name,a.pct),()=>void this.push(a),!0)]:[],...t.traded.map(s)]:t.first.map(s)),r)),r.scrollLeft=0}canFall(){const t=this.store.user(Ie),n=[...t.practice?.positions??[]].reverse().find(o=>!o.alerted&&o.cost>0);if(!(!n||t.rules.stopLossPct===null))return{symbol:n.symbol,name:ye(Le(n.symbol,this.lang)),pct:Math.round(t.rules.stopLossPct+2)}}push(t){return this.inTurn(async()=>{const n=this.book?.positions.find(s=>s.symbol===t.symbol),o=(await this.prices.prices([t.symbol]))[t.symbol];this.over||this.pushed||!n||o===void 0||(this.pushed=!0,this.prices.push(t.symbol,(1-t.pct/100)*n.cost/(n.amount*o)),this.aside(ae[this.lang].chat.fell(t.name,t.pct)),this.suggest(),await Gt(700),this.over||await this.look())})}}const gt=document.documentElement,Z=e=>document.getElementById(e),Ln=document.querySelector("meta[name=bot]"),Lr={on:Ln.content==="yes",link:Ln.dataset.link},No=new ls(_e);let pe=gt.lang==="ko"?"ko":"en",Me,an,st=wt,Vt=0,rn=!1;const Lt=e=>String(e).padStart(2,"0"),Oo=(e,t=!1)=>{const n=new Date(e);return`${Lt(n.getHours())}:${Lt(n.getMinutes())}${t?`:${Lt(n.getSeconds())}`:""}`},kt=e=>e?`${e.symbol===se?Ue(e.amount):at(e.amount)} ${Le(e.symbol,pe).short}`:"";function cn(e,t){e.dataset.at=t;for(const n of e.querySelectorAll("button"))n.setAttribute("aria-pressed",String(n.dataset.at===t))}function Dt(e,t){const n=Z(e);n.onclick=o=>{const s=o.target.closest("button");s&&(cn(n,s.dataset.at),t(s.dataset.at))}}function Ut(e){cn(Z("eyes"),e?"1":"0"),Z("in").classList.toggle("shut",e),Z("own").textContent=ae[pe].hero[e?"shut":"own"];for(const t of["log","chips","ask"])Z(t).inert=e}function Dr(e,t=!0){const n=ae[pe].hero,o=Z("slips");for(o.insertAdjacentHTML("beforeend",nn(pe,{time:Oo(e.at,!0),note:t?n.now:"",paid:kt(e.paid),got:kt(e.got)}));o.children.length>3;)o.firstElementChild.remove();Z("outcap").textContent=n.outYours;const s=o.lastElementChild.querySelector("small");setTimeout(()=>s?.remove(),6e4)}const Co=e=>(e.book?.trail??[]).filter(t=>t.kind==="trade");function Dn(e){let t;const n=o=>{const s=Co(Me);for(const a of s.slice(s.indexOf(t)+1).slice(-3))Dr(a,o);t=s.at(-1)};Me=new Ir({log:Z("log"),chips:Z("chips"),prices:Z("prices")},pe,No,()=>{n(!0),Ur()},e),n(!1),Me.start()}let Qt=0;async function Ur(){const e=++Qt,{book:t}=Me,n=Co(Me).reverse();if(!t||!n.length)return;const o=await Me.worth(t.positions.map(i=>i.symbol));if(e!==Qt)return;const s=t.given,a=t.cash+t.positions.reduce((i,p)=>i+p.amount*(o[p.symbol]??0),0),r={came:s,trades:n.map(i=>({at:Oo(i.at),paid:kt(i.paid),got:kt(i.got)})),holds:[...t.positions.map(i=>`${at(i.amount)} ${ye(Le(i.symbol,pe))}`),`${Ue(t.cash)} USDT`],change:Te((a/s-1)*100)};Z("answers").innerHTML=on(pe,r),Z("whose").textContent=ae[pe].look.yours,Xt()}function Io(e){const t=document.createElement("dialog");t.className="cinema",t.setAttribute("aria-label",ae[pe].film.name),t.innerHTML=br(pe),t.onclick=n=>{(n.target===t||n.target.closest("button"))&&t.close()},t.onclose=()=>t.remove(),document.body.append(t),t.showModal(),e&&t.querySelector("video").play().catch(()=>{})}function jr(){const e=Z("wait"),t=wt,n=o=>{!e.isConnected||rn||Bo.matches||(st=o,e.value=String(o),nt(),o<t&&setTimeout(n,620,o+1))};new IntersectionObserver((o,s)=>{o[0].isIntersecting&&(s.disconnect(),n(0))},{threshold:1}).observe(e)}function jt(){rn=!0,Z("verdict").setAttribute("aria-live","polite")}function nt(){const e=sn(pe,st,Vt,an);Z("waited").textContent=e.waited,Z("wait").setAttribute("aria-valuetext",e.waited),Z("wait").style.setProperty("--at",String(st/6)),Z("verdict").innerHTML=e.say,Z("crowd").innerHTML=e.crowd,Z("dots").textContent=e.dots,Z("counted").textContent=e.counted}function Lo(){for(const[e,t]of Object.entries(Eo(pe,an)))Z(`${e}-room`).innerHTML=t}const Do=new IntersectionObserver(e=>{for(const t of e)t.isIntersecting&&(t.target.classList.add("draw"),Do.unobserve(t.target))});function Xt(){for(const e of document.querySelectorAll(".answer.hidden, .who tr:last-child"))Do.observe(e)}function Rr(){try{return localStorage.getItem("seed-v1")!==null}catch{return!1}}function Uo(){Z("have").classList.toggle("gone",!Rr()),setTimeout(()=>document.querySelector("h1")?.classList.add("struck"),1100);const e=Z("links");Z("menu").onclick=()=>e.style.setProperty("--y",`${Z("menu").getBoundingClientRect().bottom+6}px`),e.onclick=()=>{"popover"in e&&e.matches(":popover-open")&&e.hidePopover()},Dt("eyes",n=>Ut(n==="1"));for(const n of document.querySelectorAll("a.film"))n.onclick=o=>{o.preventDefault(),Io(!0)};Z("try").onclick=()=>{Z("in").classList.contains("shut")&&Ut(!1)},Z("again").onclick=()=>{Z("slips").innerHTML="",Z("outcap").textContent=ae[pe].hero.out,Z("answers").innerHTML=on(pe),Z("whose").textContent=ae[pe].look.example,Xt(),Qt++,Me.stop(),Dn()},Z("ask").onsubmit=n=>{n.preventDefault();const o=Z("line");Me.say(o.value),o.value=""},Z("lang").onclick=()=>{pe=pe==="ko"?"en":"ko";try{localStorage.setItem("lang-v1",pe)}catch{}jo(),Z("lang").focus({preventScroll:!0})};const t=Z("wait");t.value=String(st),cn(Z("size"),String(Vt)),rn&&jt(),t.oninput=()=>{jt(),st=Number(t.value),nt()},Dt("size",n=>{jt(),Vt=Number(n),nt()}),Dt("crowdeyes",n=>{Z("hidden").classList.toggle("others",n==="1"),Z("which").setAttribute("aria-hidden",String(n!=="1"))}),nt(),Lo(),jr();for(const n of document.querySelectorAll("[data-coin]"))n.onclick=()=>{Ut(!1),Z("try").scrollIntoView({block:"center"}),Me.pick(n.dataset.coin)};Xt(),Dn(Me)}function jo(){gt.lang=pe,document.title=ae[pe].title,Z("page").innerHTML=Or(pe,Lr),gt.classList.remove("hold"),Uo()}const Un=matchMedia("(prefers-color-scheme: dark)");Un.addEventListener("change",()=>gt.dataset.theme=Un.matches?"dark":"light");pe==="en"&&Z("page").childElementCount?Uo():jo();location.hash==="#film"&&Io(!1);async function Ro(){an=qn(await No.read()),nt(),Lo()}const Wo=(e,t)=>setInterval(()=>void(document.hidden||t().catch(()=>{})),e);Ro().catch(()=>{});Wo(6e5,Ro);Wo(2e4,()=>Me.tick());
