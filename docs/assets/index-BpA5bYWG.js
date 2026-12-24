(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function n(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(s){if(s.ep)return;s.ep=!0;const a=n(s);fetch(s.href,a)}})();const fs=[{chain:"bsc",chainId:56,caip2ChainId:"eip155:56",enabled:!0,testnet:!1,protocolAdapterAddress:"0x96F77C57a9fD3C3bD9fa249dEd3D81335BFD053b",trivialLogicVerifyingKey:"f89e46714963f36128f3954890e30e6c85212c3a33c57714664d85741e7cc78e",transferLogicVerifyingKey:"bcab4a348e091a47923a602d09d79077ff8a31f227355c9acdf628b6900db9f3",forwarderAddress:"0x4902fdf89caa9f5957892367fe6ef2fa65daa607",percentageFee:0,feeDiscoveryPk:"02fd2a878febe36d6f57169e690bcaf8a928c677e41c6e6217a605d6a4b89a960d",feeEncryptionPk:"023b99eaf171f57ff084294bdaf344b38b432a33b3e1398d750b3ce37ff3f269dd",feeAuthorityPk:"03686d8de6a67b1a968341f0905262a14390ed15fe3cd162ceb81b3d4fdf47fd5c",feeNullifierKeyCommitment:"74df491f5ab2a755887cb75e4c6d6562d237bd13a9ae72f9539e6cd290de994b",genericCallForwarderAddress:"0xd6809e7fee86a353986ddda268d081559b722bcc",genericCallLogicVerifyingKey:"3f3c5332e8a24ab34a30884f6761e1cb4eca8293f991e5a3a141b8e5a3ccf09f",tokens:[{symbol:"USDC",name:"USD Coin",decimals:18,address:"0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"ETH",name:"Ethereum Token",decimals:18,address:"0x2170ed0880ac9a755fd29b2688956bd959f933f8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USDT",name:"Tether USD",decimals:18,address:"0x55d398326f99059ff775485246999027b3197955",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"XAN",name:"Anoma",decimals:18,address:"0x7427bd9542e64d1ac207a540cfce194b7390a07f",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"XAUM",name:"Matrixdock Gold",decimals:18,address:"0x23ae4fd8e7844cdbc97775496ebd0e8248656028",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WBNB",name:"Wrapped BNB",decimals:18,address:"0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"LINK",name:"Chainlink",decimals:18,address:"0xf8a0bf9cf54bb92f17374d9e9a321e6a111a51bd",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"UNI",name:"Uniswap",decimals:18,address:"0xbf5140a22578168fd562dccf235e5d43a02ce9b1",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"AAVE",name:"Aave",decimals:18,address:"0xfb6115445bff7b52feb98650c87f44907e58f802",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"USDe",name:"Ethena USDe",decimals:18,address:"0x5d3a1ff2b6bab83b63cd9ad0787074081a52ef34",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WLFI",name:"World Liberty Financial",decimals:18,address:"0x47474747477b199288bf72a1d702f7fe0fb1deea",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USD1",name:"World Liberty Financial USD",decimals:18,address:"0x8d0d000ee44948fc98c9b98a4fa4921476f08b0d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"PEPE",name:"Pepe",decimals:18,address:"0x25d887ce7a35172c62febfd67a1856f20faebb00",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"币安人生",name:"BinanceLife",decimals:18,address:"0x924fa68a0fc644485b8df8abfa0a41c2e7744444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"FLOKI",name:"Floki",decimals:9,address:"0xfb5b838b6cfeedc2873ab27866079ac55363d37e",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"CHEEMS",name:"Cheems",decimals:18,address:"0x0df0587216a4a1bb7d5082fdc491d93d2dd4b413",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"$BANANA",name:"Banana For Scale",decimals:18,address:"0x3d4f0513e8a29669b960f9dbca61861548a9a760",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"BABYDOGE",name:"Baby Doge Coin",decimals:9,address:"0xc748673057861a797275cd8a068abb95a902e8de",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"MUBARAK",name:"Mubarak",decimals:18,address:"0x5c85d6c6825ab4032337f11ee92a72df936b46f6",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"TUT",name:"Tutorial",decimals:18,address:"0xcaae2a2f939f51d97cdfa9a86e79e3f085b799f3",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"BROCCOLI",name:"Broccoli",decimals:18,address:"0x6d5ad1592ed9d6d1df9b93c793ab759573ed6714",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"哈基米",name:"Hajimi",decimals:18,address:"0x82ec31d69b3c289e541b50e30681fd1acad24444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"龙虾",name:"Lobster",decimals:18,address:"0xeccbb861c0dda7efd964010085488b69317e4444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"QQQB",name:"Invesqo QQQ",decimals:18,address:"0x205812cdbed920aff76c6580abd681a46d11efc7",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPCXB",name:"SpaceX",decimals:18,address:"0xbe9d156892e55e7154bcd3cb0fea677f9d3103e1",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPYB",name:"S&P 500 ETF",decimals:18,address:"0x7138b48df7d98d7e3cc221bfe7192d0a178182d8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"CRCLB",name:"Circle",decimals:18,address:"0x80f3d493ebce97e343c53d29a137942416b4ffc0",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"MUB",name:"Micron",decimals:18,address:"0xcdf2f3e0fa43c47a6662a91c9e4a7c5f69762699",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"TSLAB",name:"Tesla",decimals:18,address:"0x5b1910eaad6450e50f816082aa078c41f10c292f",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"NVDAB",name:"NVIDIA",decimals:18,address:"0x02fca66c1d1afb4e2a7884261eb00f63598a7436",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SNDKB",name:"Sandisk",decimals:18,address:"0x3ee4df61bd4f867e349beae8bfe07bc31b4850fb",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"MSTRB",name:"Strategy",decimals:18,address:"0xe87afb3076aeb0f9b14e368de8145ae6a2826a14",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"GMEB",name:"GameStop",decimals:18,address:"0x46ceefda28dd7207059ed19b0acdc026955bb15c",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"AAPLB",name:"Apple",decimals:18,address:"0x431a3bee82e2ca41e49895cbece5bb0f76a89b7a",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"BNCB",name:"CEA Industries",decimals:18,address:"0x4902c5ebc598265ed2212b559b042de8a5eeec3f",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"}],settings:{maxResources:50}}],ys={configurations:fs},ws="bsc",oe="USDT",no=ys;function oo(e,t=ws){const n=e.configurations.find(o=>o.chain===t&&o.enabled);if(!n)throw new Error(`AnomaPay does not list network "${t}" as enabled`);return n}const gs=/^0x[0-9a-f]{40}$/i,$s=(e,t)=>e.toLowerCase().replace(/^0x/,"")===t.toLowerCase().replace(/^0x/,""),ks=(e,t)=>e.find(n=>$s(n.address,t)),rt=e=>gs.test(e);function vs(e){const t=oo(no,e.chain).tokens;return e.tokens.filter(n=>{const o=ks(t,n.address);return!o||!!o.swapProviders.length!=!!n.swapProviders.length})}function so(e){return e.tokens.filter(t=>t.swapProviders.length>0)}const xn={bnb:"WBNB",비앤비:"WBNB",비엔비:"WBNB",바이낸스코인:"WBNB",binancecoin:"WBNB",이더:"ETH",이더리움:"ETH",ether:"ETH",ethereum:"ETH",테더:"USDT",달러:"USDT",페페:"PEPE",플로키:"FLOKI",베이비도지:"BABYDOGE",침스:"CHEEMS",바나나:"$BANANA",banana:"$BANANA",무바라크:"MUBARAK",브로콜리:"BROCCOLI",튜토리얼:"TUT",하키미:"哈基米",hajimi:"哈基米",랍스터:"龙虾",lobster:"龙虾",바이낸스라이프:"币安人生",binancelife:"币安人生",금:"XAUM",골드:"XAUM",gold:"XAUM",아노마:"XAN",anoma:"XAN",월드리버티:"WLFI",worldliberty:"WLFI",체인링크:"LINK",링크:"LINK",유니스왑:"UNI",유니:"UNI",에이브:"AAVE",테슬라:"TSLAB",tesla:"TSLAB",엔비디아:"NVDAB",엔비:"NVDAB",nvidia:"NVDAB",애플:"AAPLB",apple:"AAPLB",스페이스x:"SPCXB",스페이스엑스:"SPCXB",spacex:"SPCXB",서클:"CRCLB",써클:"CRCLB",circle:"CRCLB",마이크론:"MUB",micron:"MUB",게임스탑:"GMEB",gamestop:"GMEB",샌디스크:"SNDKB",sandisk:"SNDKB",나스닥:"QQQB",nasdaq:"QQQB",에스앤피:"SPYB",sp500:"SPYB","s&p":"SPYB","s&p500":"SPYB",스트래티지:"MSTRB",마이크로스트래티지:"MSTRB",strategy:"MSTRB",microstrategy:"MSTRB",tsla:"TSLAB",nvda:"NVDAB",aapl:"AAPLB",spcx:"SPCXB",crcl:"CRCLB",mu:"MUB",gme:"GMEB",sndk:"SNDKB",qqq:"QQQB",spy:"SPYB",mstr:"MSTRB",bnc:"BNCB",cea:"BNCB",cea인더스트리:"BNCB"};function xs(e,t){const n=t.trim().toLowerCase();if(!n)return;const o=s=>e.tokens.find(a=>a.symbol.toLowerCase()===s.toLowerCase());return o(n)??o(`$${n}`)??(Object.hasOwn(xn,n)?o(xn[n]):void 0)??e.tokens.find(s=>s.address.toLowerCase()===n)??e.tokens.find(s=>s.name.toLowerCase()===n)}const mn=e=>e.includes(".")?e.replace(/0+$/,"").replace(/\.$/,""):e,mt=e=>{const[t,n]=e.split(".");return t.replace(/\B(?=(\d{3})+(?!\d))/g,",")+(n?`.${n}`:"")},An=e=>e.toLocaleString("en-US",{useGrouping:!1,maximumFractionDigits:18}),Lt=(e,t)=>Math.floor(e*10**t*(1+1e-12))/10**t;function Ge(e){return mt(e.toFixed(2).replace(/\.00$/,""))}function As(e){return e>0&&e<.01?"<$0.01":`${e<0?"−":""}$${mt(Math.abs(e).toFixed(2))}`}const ao=e=>Math.min(18,Math.max(2,3-Math.floor(Math.log10(e)))),ro=e=>e>0&&Number.isFinite(e)?mt(mn(e.toFixed(ao(e)))):"0";function yt(e){return e>=1e3?mt(Math.floor(e).toString()):e>=1?mt(mn(e.toFixed(4))):ro(e)}const fe=e=>ro(e).replace(/\.\d$/,"$&0"),Ze={cash:e=>Ge(Lt(e,2)),amount:e=>yt(e>=1e3||!(e>0)?e:Lt(e,e>=1?4:ao(e))),dollars:e=>As(e>=.01?Lt(e,2):e)};function Ye(e){const t=mn(Math.abs(e).toFixed(1));return t==="0"?"0%":`${e>0?"+":"−"}${t}%`}const Ss=e=>e.slice(-12);function Ts(e){return e.length>16?`${e.slice(0,6)}…${e.slice(-6)}`:e}const Zt={USDT:{emoji:"💵",shelf:"cash"},USDC:{emoji:"💵",shelf:"cash"},USD1:{emoji:"💵",shelf:"cash"},USDe:{emoji:"💵",shelf:"cash"},WBNB:{emoji:"🔶",shelf:"coin",short:"BNB",name:"BNB",ko:"비앤비"},ETH:{emoji:"💎",shelf:"coin",name:"Ethereum",ko:"이더리움"},XAN:{emoji:"🕶️",shelf:"coin",name:"Anoma",ko:"아노마"},XAUM:{emoji:"🥇",shelf:"coin",name:"Gold",ko:"금",named:!0},LINK:{emoji:"🔗",shelf:"coin",name:"Chainlink",ko:"체인링크"},UNI:{emoji:"🦄",shelf:"coin",name:"Uniswap",ko:"유니스왑"},AAVE:{emoji:"👻",shelf:"coin",name:"Aave",ko:"에이브"},WLFI:{emoji:"🦅",shelf:"coin",name:"World Liberty",ko:"월드리버티"},PEPE:{emoji:"🐸",shelf:"meme",name:"Pepe",ko:"페페"},FLOKI:{emoji:"🐕",shelf:"meme",name:"Floki",ko:"플로키"},CHEEMS:{emoji:"🐶",shelf:"meme",name:"Cheems",ko:"침스"},BABYDOGE:{emoji:"🐾",shelf:"meme",name:"Baby Doge",ko:"베이비도지"},$BANANA:{emoji:"🍌",shelf:"meme",short:"BANANA",name:"Banana",ko:"바나나"},MUBARAK:{emoji:"🌙",shelf:"meme",name:"Mubarak",ko:"무바라크"},TUT:{emoji:"🎓",shelf:"meme",name:"Tutorial",ko:"튜토리얼"},BROCCOLI:{emoji:"🥦",shelf:"meme",name:"Broccoli",ko:"브로콜리"},币安人生:{emoji:"🌴",shelf:"meme",short:"BinanceLife",name:"BinanceLife (币安人生)",ko:"바이낸스라이프"},哈基米:{emoji:"🐱",shelf:"meme",short:"Hajimi",name:"Hajimi (哈基米)",ko:"하지미"},龙虾:{emoji:"🦞",shelf:"meme",short:"Lobster",name:"Lobster (龙虾)",ko:"랍스터"},QQQB:{emoji:"📊",shelf:"stock",name:"Nasdaq 100",ko:"나스닥 100"},SPYB:{emoji:"🏛️",shelf:"stock",name:"S&P 500",ko:"S&P 500"},TSLAB:{emoji:"🚗",shelf:"stock",name:"Tesla",ko:"테슬라"},NVDAB:{emoji:"🎮",shelf:"stock",name:"NVIDIA",ko:"엔비디아"},AAPLB:{emoji:"🍎",shelf:"stock",name:"Apple",ko:"애플"},SPCXB:{emoji:"🚀",shelf:"stock",name:"SpaceX",ko:"스페이스X"},CRCLB:{emoji:"⭕",shelf:"stock",name:"Circle",ko:"서클"},MUB:{emoji:"🧠",shelf:"stock",name:"Micron",ko:"마이크론"},SNDKB:{emoji:"💾",shelf:"stock",name:"Sandisk",ko:"샌디스크"},MSTRB:{emoji:"🟠",shelf:"stock",name:"Strategy",ko:"스트래티지"},GMEB:{emoji:"🕹️",shelf:"stock",name:"GameStop",ko:"게임스탑"},BNCB:{emoji:"🏦",shelf:"stock",name:"CEA Industries",ko:"CEA 인더스트리"}};function Ue(e,t="en",n){if(rt(e))return{symbol:e,emoji:"🪙",shelf:"coin",short:Ts(e),name:t==="ko"?"목록에 없는 코인":"a coin that is not on the list",named:!1};const o=Object.hasOwn(Zt,e)?Zt[e]:void 0,s=o?.short??e,a=(t==="ko"?o?.ko:void 0)??o?.name??n?.name??e,r=o?.shelf??(n?.kind==="bstock"?"stock":"coin");return{symbol:e,emoji:o?.emoji??"🪙",shelf:r,short:s,name:a,named:o?.named??r==="stock"}}const ye=e=>e.named?e.name:e.short,io=(e,t)=>rt(t.symbol)?`${t.name} (${t.short})`:`${t.symbol===oe?Ge(e):yt(e)} ${t.short}`;function Jt(e,t,n="en"){const o=Object.keys(Zt),s=a=>o.includes(a)?o.indexOf(a):o.length;return so(e).map(a=>Ue(a.symbol,n,a)).filter(a=>a.shelf===t).sort((a,r)=>s(a.symbol)-s(r.symbol))}class Ps extends Error{constructor(t){super(`No answer within ${Math.round(t/1e3)} seconds`),this.name="NoAnswer"}}async function co(e,t,n){const o=new AbortController,s=()=>o.abort();let a;const r=new Promise((i,m)=>{a=setTimeout(()=>{m(new Ps(e)),s()},e)});try{return await Promise.race([t(o.signal),r])}finally{clearTimeout(a)}}const Ms=[{url:"https://bsc.rpc.sentio.xyz",most:5},{url:"https://bsc.api.pocket.network",most:50}],Bs=[{every:4e3,times:48},{every:16e3,times:84},{every:192e3,times:35}],Es=200;function Ns(e){const t=o=>Math.floor((e-Es)/o),n=Bs.flatMap(({every:o,times:s})=>Array.from({length:s},(a,r)=>(t(o)-r)*o));return[...new Set(n)].filter(o=>o>0).sort((o,s)=>o-s)}const Sn=864e5;function lo(e){const{at:t,total:n}=e.at(-1),o=s=>n-e.find(a=>a.at>=t-s).total;return{total:n,day:o(Sn),week:o(7*Sn)}}function Cs(e,t,n){const o=(s,a)=>s&&a&&s.at<a.at?[s,a]:void 0;return{inner:o(e.find(s=>s.at>=t),e.findLast(s=>s.at<=n)),outer:o(e.findLast(s=>s.at<=t),e.find(s=>s.at>=n))}}const uo="0xcA11bde05977b3631167028862bE2a173976CA11",Ve=e=>(typeof e=="number"?e.toString(16):e.replace(/^0x/,"").toLowerCase()).padStart(64,"0"),Tn=(e,t)=>Ve(e)+Ve(64)+Ve(4)+t.padEnd(64,"0"),Is=e=>{const t=[Tn(e,"c44956d1"),Tn(uo,"0f28c97d")];return`0x252dba42${Ve(32)}${Ve(2)}${Ve(64)}${Ve(64+t[0].length/2)}${t.join("")}`};function Os(e){const t=typeof e=="string"?(e.slice(2).match(/.{64}/g)??[]).map(r=>Number(BigInt(`0x${r}`))):[],[n,,,,,o,s,,a]=t;if(o===0)return{block:n};if(o!==32||a===void 0)throw new Error("a node answered with something else");return{block:n,mark:{at:a*1e3,total:s}}}const Pn=54e4,Ls=36e5;class Ds{constructor(t,n={}){this.chain=t,this.o=n,this.fetchFn=n.fetchFn??((o,s)=>fetch(o,s)),this.nodes=n.nodes??Ms,this.now=n.now??Date.now,this.began=this.now()}known=new Map;of="";last;began;asking;fetchFn;nodes;now;within(t){return this.last&&Math.abs(this.now()-this.last.at)<t?this.last.marks:void 0}get marks(){return this.within(Ls)}get countedAt(){return this.last?.at??this.began}async read(){const t=this.within(Pn);if(t)return t;this.asking??=this.count().finally(()=>this.asking=void 0);try{return await this.asking}catch(n){if(this.marks)return this.marks;throw n}}async quietly(){return this.within(Pn)??await this.handed()??this.marks}async handed(){const t=await this.o.first?.().catch(()=>{});if(t?.length)return this.last={marks:t,at:this.now()},t}async count(){const t=await this.handed();if(t)return t;this.of!==this.chain.protocolAdapterAddress&&this.known.clear(),this.of=this.chain.protocolAdapterAddress;const[{block:n,mark:o}]=await this.ask(["latest"]);if(!o)throw new Error("there is no such contract");this.o.onTime?.(o.at);const s=Ns(n),a=s.filter(m=>!this.known.has(m)),r=new Map([...this.known,...(await this.ask(a)).map(({block:m,mark:f})=>[m,f])]);this.known=new Map(s.map(m=>[m,r.get(m)]));const i=[...this.known.values(),o].filter(m=>m!==void 0);if(i.some((m,f)=>f>0&&(m.at<=i[f-1].at||m.total<i[f-1].total)))throw this.known.clear(),new Error("the counts do not fit together");return this.last={marks:i,at:this.now()},i}async ask(t){let n;for(const{url:o,most:s}of this.nodes){const a=Array.from({length:Math.ceil(t.length/s)},(r,i)=>t.slice(i*s,(i+1)*s));try{return(await Promise.all(a.map(r=>this.askNode(o,r)))).flat()}catch(r){n=r}}throw n}async askNode(t,n){const o=Is(this.chain.protocolAdapterAddress),s=n.map((r,i)=>({jsonrpc:"2.0",id:i,method:"eth_call",params:[{to:uo,data:o},r==="latest"?r:`0x${r.toString(16)}`]})),a=await co(8e3,async r=>{const i=await this.fetchFn(t,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(s),signal:r});if(!i.ok)throw new Error(`a node refused: ${i.status}`);return[await i.json()].flat()});return n.map((r,i)=>{const m=a.find(l=>l.id===i);if(!m?.result)throw new Error(m?.error?.message??"a node left an answer out");const f=Os(m.result);if(r!=="latest"&&f.block!==r)throw new Error("a node answered for another block");return f})}}const W=e=>e.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),Us={lt:"<",gt:">",amp:"&",quot:'"',nbsp:" "},ne=e=>`<tg-spoiler>${e}</tg-spoiler>`,js=e=>e.includes("<tg-spoiler>"),ho=e=>e.replace(/<\/?tg-spoiler>/g,""),Ws=e=>e.replace(/<br\s*\/?>/g," ").replace(/<[^>]*>/g,"").replace(/&(?:#(\d+)|(\w+));/g,(t,n,o)=>n?String.fromCodePoint(Number(n)):Us[o]??t),Fs={plus:"M12 5v14M5 12h14",minus:"M5 12h14",down:"M12 4v15m0 0 6.5-6.5M12 19l-6.5-6.5",out:"M6 18 18 6m0 0H8.5M18 6v9.5",back:"M15 5l-7 7 7 7",chev:"M9 6l6 6-6 6",dn:"M7 10l5 5 5-5",x:"M6 6l12 12M18 6 6 18",check:"M5 12.5l4.5 4.5L19 7.5",copy:"M9 9h10v10H9zM5 15V5h10",eye:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",blind:"M9.8 5.8A8.7 8.7 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-2.5 3.2M6.2 7.7A15.4 15.4 0 0 0 2.5 12S6 18.5 12 18.5c1.8 0 3.3-.6 4.6-1.4M10.2 10.3a2.5 2.5 0 0 0 3.5 3.5M4 4l16 16",bell:"M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2.2 2.2 0 0 0 4 0",dots:"M5 12h.01M12 12h.01M19 12h.01",set:"M4 7.5h7.5M16.5 7.5H20M4 16.5h3.5M12.5 16.5H20M14 5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM10 14a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",lock:"M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3",key:"M15.5 4a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM12.3 11.7 4.5 19.5M7 17l2.5 2.5M9.6 14.4l2 2",del:"M9 6h11v12H9l-6-6zM12.5 9.5l4 5m0-5-4 5",swap:"M7 4v15m0 0-3.5-3.5M7 19l3.5-3.5M17 20V5m0 0-3.5 3.5M17 5l3.5 3.5",search:"M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM16 16l4 4",pen:"M5 19l1-4L16.5 4.5l3 3L9 18zM14 7l3 3",alert:"M12 4.5 21 19.5H3zM12 10v4.5M12 17h.01",wait:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4.5l3 2",up:"M12 20V5m0 0-6.5 6.5M12 5l6.5 6.5",again:"M19 12a7 7 0 1 1-2.2-5.1M19 4v4.5h-4.5",play:"M8 5.8v12.4L18 12z",menu:"M4 8.5h16M4 15.5h16",scan:"M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M4 12h16"},Ke=(e,t=24,n=2)=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true" style="--i:${t};stroke-width:${n}"><path d="${Fs[e]}"/></svg>`,Et=(e,t=9.2)=>`<i class="bar" role="img" aria-label="${e}" style="width:${t}em"></i>`,Ie=(e,t,n="")=>`<div class="kv"${n?` id="${n}"`:""}><span>${e}</span><span>${t}</span></div>`,lt=(e="",t="")=>`<span class="disc${t?` ${t}`:""}" aria-hidden="true">${e?`<i>${e.replace(/\ufe0f/g,"")}</i>`:""}</span>`,Rs="M12 6h40a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H30L16 60V50h-4a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z",Hs="M17 22h30a5 5 0 0 1 5 5v2a5 5 0 0 1-5 5H17a5 5 0 0 1-5-5v-2a5 5 0 0 1 5-5z",en=(e=30)=>`<svg viewBox="0 0 64 64" width="${e}" height="${e}" aria-hidden="true"><path d="${Rs}" fill="#c4fc50"/><path d="${Hs}" fill="#131313"/></svg>`,Ys=1,qs=4,zs=2,po=e=>Math.round(e/zs),Mn=20,mo=5,_s=100,bo=30,Ks=360,Gs=["number","soon","alone","size","coin","few","crowd"];function Vs(e,t){const n=(o,s)=>({level:o,clue:s,minutes:e,others:t});return e<(t===void 0?Ks:bo)?n("easy","soon"):t!==void 0&&t<mo?n("easy","alone"):t===void 0||t<_s?n("possible","few"):n("hard","crowd")}const fo=.1,yo=e=>e?Math.min(.06,fo/e):.01,wo=.005,go=(e,t,n,o)=>{const s=t===1?wo:.001;return e/t>=1-Math.max(s,n)&&e/t<=1+Math.max(s,o)};function Qs({amount:e,cash:t,coin:n,withFee:o},s){const a=e/s,r=yo(t),i=[1,.75,.5,.25].find(f=>go(a,f,f===1&&!o?r:0,f<1&&o?r:0)),m=o?r:0;if(i&&!ko(e,m)){if(!(n&&Math.abs(a-1)>wo&&vo(e,m)))return{level:"easy",clue:"number",part:i};if(o)return{level:"possible",clue:"number",part:i}}return Math.abs(a-1)<=.1?{level:"possible",clue:"size"}:void 0}function Xs({amount:e,cash:t,coin:n,withFee:o},s,a){const r=yo(t),i=go(e/s,1,Math.min(.06,r*(a+1)),0),m=ko(e,o?r:0)||n&&!o&&vo(e);return i&&!m?{level:"easy",clue:"number",part:"rest"}:void 0}const tn=[10,12,...Array.from({length:18},(e,t)=>15+5*t)],bn=e=>10**(Math.floor(Math.log10(e))-1),$o=(e,t,n)=>{const o=e/bn(e);return o>=t*(1-1e-9)&&o<=t*(1+n+1e-9)},ko=(e,t=0)=>tn.some(n=>$o(e,n,t)),vo=(e,t=0)=>$o(e,Math.floor(e/bn(e)+1e-6),t);function Nt(e,t,n=!1){if(!(e>0))return 0;const o=bn(e),s=e/o+1e-9,a=t?n?Math.floor(s):Math.round(s):n?tn.findLast(r=>r<=s):tn.reduce((r,i)=>Math.abs(i-s)<Math.abs(r-s)?i:r);return Number((a*o).toPrecision(2))}const xo=(e,t,n)=>Nt(e*(1-Math.max(.03,n?fo/n:0)),t,!0),nn=[5,10,25,50],Ao=30,So=e=>e.kind==="in"?Ys:qs;function wt(e,t=Ao){const n=[...e].sort((r,i)=>r.at-i.at),o=n.slice(-t),s=o.some(r=>r.kind==="in")?-1:n.findLastIndex(r=>r.kind==="in");if(s<0)return o;const a=n.slice(s+1,1-t).reduce((r,i)=>r+So(i),n[s].gone??0);return[{...n[s],...a&&{gone:a}},...o.slice(1)]}const fn=(e,t)=>wt([...e??[],t]);function To(e,t){const n=new Map(e.map(s=>[s.hash,s])),o=e.length<Ao?-1/0:e[1].at;return t.filter(s=>s.at>o&&(!n.has(s.hash)||s.paid&&!n.get(s.hash).paid))}const ot=e=>e.paid?.symbol===oe?"buy":"sell",it=e=>e.findLast(t=>t.kind==="trade"),st=e=>e.kind==="trade"||e.open!==!1,on=e=>e.kind!=="trade",Po=e=>on(e)&&e.open===void 0,Bn=12e4;function Zs(e,t,n,o){const{inner:s,outer:a}=Cs(e,t,Math.min(n,e.at(-1).at)),r=([f,l])=>l.total-f.total,i=([f,l],E)=>o.reduce((L,D)=>D.at>f.at-E&&D.at<=l.at+E?L+So(D):L,0),m=([f,l])=>o.reduce((E,L,D)=>L.gone&&l.at>L.at&&f.at<(o[D+1]?.at??1/0)?E+L.gone:E,0);return s?Math.max(0,r(s)-i(s,Bn)-m(s)):a&&r(a)-i(a,-Bn)<mo?0:void 0}const Dt=e=>e.reduce((t,n)=>t+(n?.amount??0),0),Js=e=>[e.paid,e.got].find(t=>t?.symbol===oe)?.amount;function ea(e,t,n){const o=[],s=(I,B)=>{if(!I||!st(I))return;const q=Math.max(0,Math.round((e.at-I.at)/6e4)),Q=B(q);Q&&o.push({later:e,earlier:I,tie:{minutes:q,...Q}})},a=t.filter(st);s(a.at(-1),I=>I<bo?{level:"easy",clue:"soon",others:n(a.at(-1).at,e.at)}:void 0);const r=I=>s(I,B=>Vs(B,n(I.at,e.at)));if(e.kind!=="in"&&r(a.findLast(I=>I.kind==="in")),e.kind==="out"&&r(a.findLast(I=>I.kind==="trade")),!e.paid)return o;const{symbol:i,amount:m}=e.paid,f={amount:m,cash:Js(e),coin:i!==oe,withFee:e.withFee},l=t.filter(I=>I.got?.symbol===i),E=t.filter(I=>I.paid?.symbol===i),L=l.filter(I=>I.at>(E.at(-1)?.at??-1/0));for(const I of[...l.map(B=>[B]),L]){const B=Qs(f,Dt(I.map(q=>q.got)));for(const q of I)s(q,()=>B)}const D=E.length?Xs(f,Dt(l.map(I=>I.got))-Dt(E.map(I=>I.paid)),E.length):void 0;if(D)for(const I of[...l,...E])s(I,()=>({...D,level:i===oe?"possible":"easy"}));if(i!==oe)for(const I of l)s(I,()=>({level:"possible",clue:"coin"}));return o}const En=({tie:e})=>({easy:0,possible:10,hard:20})[e.level]+Gs.indexOf(e.clue);function Mo(e,t,n){const o=e.flatMap((B,q)=>st(B)?ea(B,e.slice(0,q),n):[]).sort((B,q)=>En(B)-En(q)),s=new Map(e.map(B=>[B,[]]));for(const B of o)for(const q of[B.later,B.earlier])s.get(q).push(B);const a=(B,q)=>B.later===q?B.earlier:B.later,r=B=>{const q=new Set(B);for(const Q of q)for(const ae of s.get(Q))ae.tie.level==="easy"&&q.add(a(ae,Q));return q},i=B=>{const q=[{s:t,left:B,way:[]}],Q=[new Set,new Set];Q[B].add(t);for(const{s:ae,left:z,way:te}of q){if(ae!==t&&on(ae))return te;for(const v of s.get(ae)){const[b,k]=[a(v,ae),z-{easy:0,possible:1,hard:2}[v.tie.level]];k<0||Q[k].has(b)||(Q[k].add(b),q.push({s:b,left:k,way:[...te,v]}))}}},m=r(e.filter(B=>st(B)&&on(B))),f=new Map;for(const B of o)B.tie.level==="easy"&&m.has(B.later)&&!f.has(B.later)&&f.set(B.later,B);const l=(B,q)=>{for(const z of q)z.tie.level!=="hard"&&f.set(z.later,z);const Q=new Set([t,...q.flatMap(z=>[z.later,z.earlier])]),ae=s.get(t).find(z=>z.tie.level==="easy"&&z.tie.clue==="number");return{asked:t,level:B,way:q,clues:f,twin:ae,more:[...m].filter(z=>z.kind==="trade"&&!Q.has(z)).length}},E=i(0);if(E)return l("easy",E);const L=i(1);if(L)return l("possible",L);const I=[...r([t])].flatMap(B=>s.get(B)).filter(B=>B.tie.clue==="crowd").sort((B,q)=>B.tie.others-q.tie.others)[0];return I?l("hard",[I]):l("possible",[])}function ta({level:e,way:t,twin:n}){const o=e==="easy"?t[0]:n;if(!o)return;const{clue:s,part:a}=o.tie;return s==="number"?a===1||a==="rest"?"less":void 0:"wait"}const na=300;function Ut(e,t,{marks:n,practice:o,plan:s}={}){const a=wt(e,na),r=a.filter(st);if(!s&&r.length===0)return;const i=r.slice(r.findLastIndex(B=>B.kind==="in")+1),m=s?void 0:it(i)??i.at(-1),f=m??{kind:"trade",...s,at:t},l=(B,q)=>n&&Zs(n,B,q,o?[]:a),E=Mo(m?a:[...a,f],f,l),L=[...E.way.flatMap(B=>[B.earlier,B.later]),f].filter(B=>B!==f||m),D=o?[]:["in","out"].filter(B=>L.some(q=>q.kind===B&&Po(q))),I=a.some(B=>B.kind==="in"&&B.open===!1);return{about:m?m.kind==="trade"?"trade":"payment":"now",unsure:D,within:I,...E}}const Oe="+",Bo=e=>[...e].reduce((t,n)=>t+(/\p{Script=Hangul}|\p{Extended_Pictographic}/u.test(n)?2:1),0);function oa(e){const t=[];for(const n of e){const o=t.at(-1);o?.length===1&&[...o,n].every(s=>Bo(s.text)<=18)?o.push(n):t.push([n])}return t}const sa=(e,t)=>Array.from({length:Math.ceil(e.length/t)},(n,o)=>e.slice(o*t,(o+1)*t)),Eo=(e,t)=>Promise.race([Promise.resolve(t).catch(()=>{}),new Promise(n=>void setTimeout(()=>n(void 0),e).unref?.())]),kt="██████████",No="██████",V=e=>`${Ge(e)} USDT`,J=e=>W(e.shelf==="stock"?`${e.name} (${e.symbol})`:e.short===e.name?e.short:`${e.name} (${e.short})`),tt=(e,t)=>W(io(e,t)),vt=e=>Bo(ye(e))>12?e.short:ye(e),Co=e=>e.slice(0,3).map(t=>W(ye(t))).join(", "),He=e=>`${Ze.cash(e)} USDT`,Qe=e=>Math.max(1,po(e)).toLocaleString("en-US"),jt=e=>`about ${Qe(e)==="1"?"one deposit, payment or trade":`${Qe(e)} deposits, payments and trades`}`,Wt=e=>{const[t,n]=e<90?[Math.max(1,e),"minute"]:e<2880?[Math.round(e/60),"hour"]:[Math.round(e/1440),"day"];return`${t} ${n}${t>1?"s":""}`},Ft=e=>e<90?`${Math.max(1,e)}분`:e<2880?`${Math.round(e/60)}시간`:`${Math.round(e/1440)}일`,qe=e=>String(e).padStart(2,"0"),xt=({unsure:e,level:t})=>t==="hard"||!e.length?void 0:e.length>1?"both":e[0],Je=e=>e[0].toUpperCase()+e.slice(1),ze=e=>Ye(Math.abs(e)).replace("+",""),Io=(e,{symbol:t})=>/\d/.test(e)||["en","ko"].flatMap(n=>[t,Ue(t,n).short,Ue(t,n).name]).some(n=>e.toLowerCase().includes(n.toLowerCase())),At={en:"My disk does not take the change at the moment, so an older copy still lies there. I try again every minute until it is gone.",ko:"지금 제 디스크에 쓸 수가 없어서 예전 사본이 아직 남아 있습니다. 지워질 때까지 1분마다 다시 해 보겠습니다."},nt={en:e=>`1. Open a new account in the wallet’s settings.
2. Open ${e?"the old one":"this one"} again, also in the settings.
3. Press “Send”, choose “My other account on this phone” and send everything, coin by coin.`,ko:e=>`1. 지갑 설정에서 새 계좌를 만드세요.
2. 설정에서 ${e?"전에 쓰던":"이"} 계좌를 다시 여세요.
3. “보내기”를 누르고 “이 폰의 내 다른 계좌”를 골라, 코인을 하나씩 전부 보내세요.`},Nn=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],Cn=["일요일","월요일","화요일","수요일","목요일","금요일","토요일"],In=e=>`${e}${e%10===1&&e!==11?"st":e%10===2&&e!==12?"nd":e%10===3&&e!==13?"rd":"th"}`;function On(e,t,n){return new Intl.DateTimeFormat(n==="ko"?"ko-KR":"en-US",{timeZone:t,month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(e)}const aa=(e,t,n)=>t?On(e,t,n):`<tg-time unix="${Math.floor(e/1e3)}" format="Dt">${On(e,"UTC",n)} UTC</tg-time>`,ra=(e,t,n)=>new Intl.DateTimeFormat(n==="ko"?"ko-KR":"en-US",{timeZone:t,timeZoneName:"long"}).formatToParts(e).find(o=>o.type==="timeZoneName").value,_e=({paid:e,got:t})=>`${Je(W(e))} → ${W(t)}`,Pe={b:{tryIt:"🧪 Try it with pretend money",openReal:"Open a real account",otherLang:"한국어",buy:"Buy",sell:"Sell",balance:"Balance",eye:"What others see",alerts:"Price alerts",plans:"Scheduled buys",add:"Add money",out:"Send",more:"More",settings:"Settings",help:"Help",wallet:"Open my wallet",menu:"← Menu",back:"← Back",practiceOn:"🧪 Practice",practiceOff:"Leave practice",topUp:"+100 pretend USDT",approve:"Approve",approveOnPhone:"Approve in my wallet",cancel:"Cancel",again:"Try again",words:"Write down my 24 words",moveIn:"Move it into my hidden account",openDeposit:"Open the deposit screen",openSend:"Open the send screen",eyeOnPhone:"Open in my wallet",search:"Find my address",publicRecord:"Public record",sellAll:"Sell all",sellHalf:"Sell half",keep:"Keep it",skip:"Skip this time",buyNow:"Buy now",onceMore:"Buy once more",stopPlan:"Stop these buys",alertMe:"Alert me instead",newAlert:"+ New alert",newPlan:"+ New scheduled buy",memes:"Memecoins",stocks:"Stocks",coins:"Coins",all:"All",most:"Nearly all",tradeList:"What can I trade?",changeLimit:"Change my limits",lines:"When a coin falls or rises",perTrade:"Per buy",perDay:"Per day",fall:"When it falls",rise:"When it rises",noLimit:"No limit",off:"Off",cover:"Cover amounts",uncover:"Show amounts openly",waitCrowd:"Tell me when I am better hidden",stopWaiting:"Stop waiting",keepSome:"Sell nearly all instead",wasMe:"It was me",notMe:"That was not me",forget:"Delete everything",myData:"Delete my data",yes:"Yes, that is right",no:"No",claudeNow:"Ask Claude",claudeNo:"No, thanks",claudeOn:"Let Claude help",claudeOff:"Stop asking Claude"},buyFor:e=>`Buy for ${V(e)}`,planFor:e=>`Schedule ${V(e)}`,practiceTag:`🧪 <i>Practice</i>

`,start:e=>`<b>Everyone sees the trade. Not who made it.</b>

You trade on BNB Chain inside AnomaPay, a private payment system. An ordinary trading bot puts your wallet address into the public record. This one does not.

• Memecoins, stock tokens, gold
• I tell you how well you are hidden
• I watch prices and speak first
• Nothing moves until you approve it`+(e?`

<i>This copy of the bot runs in practice mode only.</i>`:""),noAccount:"You have no account here yet. Open a real one, or try it with pretend money first.",practiceOn:e=>`🧪 <b>Practice is on</b>

You have ${Ze.cash(e)} pretend USDT. Prices are real, the money is not, and nothing is really bought or sold.

Tap a coin to buy it, or type <code>buy 10 PEPE</code>.`,practiceToppedUp:e=>`You now have ${Ze.cash(e)} pretend USDT.`,practiceOff:"Practice is off. Your practice money stays where it is: send <code>practice</code> to go back.",accountOpen:`✅ <b>Your account is open (step 1 of 3)</b>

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

Try <code>buy 10 PEPE</code>, <code>sell all PEPE</code> or <code>balance</code>.`,noToken:e=>`${e?`“${W(e)}” is not`:"That is not"} on AnomaPay’s list, so it cannot be traded there.`,notTradable:e=>`${W(e)} can be held and sent inside AnomaPay, but not traded there right now.`,cashToken:"USDT is the money you trade with. Which coin would you like to buy or sell?",noAmount:"How much? For example <code>buy 10 PEPE</code> spends 10 USDT, and <code>alert PEPE -10%</code> waits for a 10% fall.",oneAtATime:`One order at a time, please: one coin, bought with USDT or sold for USDT.

For example <code>sell all PEPE</code>, and when that is done <code>buy 20 Tesla</code>.`,onlyUsdt:"All amounts are in USDT. One USDT is about one dollar, so <code>buy 10 PEPE</code> spends about 10 dollars.",onlyTimes:`I can ask you to buy one coin for a fixed amount, every day, every week or every month (from the 1st to the 28th). Nothing else runs on a schedule.

<code>buy 5 BNB every day at 9</code>
<code>buy 20 Tesla every Monday at 8pm</code>
<code>buy 50 gold every month on the 15th</code>`,alone:"I never trade by myself. I can tell you when a price is reached, and then you decide. Type for example <code>alert BNB above 1000</code>.",notAlone:"I never trade by myself. I tell you as soon as the price is there, and then you decide.",unsure:e=>`<b>Did I read that right?</b>

${e}`,wish:{buy:(e,t)=>`Buy ${J(e)} for ${V(t)}`,sell:(e,t)=>`Sell ${t>=1?"all":`${Number((t*100).toFixed(1))}%`} of your ${J(e)}`},oddWords:e=>`

Words I do not know: ${e.slice(0,5).map(t=>`“${W(t.slice(0,30))}”`).join(", ")}`,readByClaude:`

<i>I could not read your sentence, so Claude read it for me.</i>`,claudeToo:`

<i>I asked Claude as well. That did not help.</i>`,claudeAsk:`

May I ask Claude, an AI made by Anthropic, when I cannot read a sentence? Only that sentence goes there, exactly as you typed it, without your name or account. You can change this under Help.`,claudeOn:e=>`From now on I ask Claude when I cannot read a sentence.${e?" Please type yours again.":""}`,claudeOff:"All right. Nothing you type goes to Claude.",helpClaude:e=>`

<blockquote expandable><b>${e?"A sentence I cannot read goes to Claude":"May a sentence I cannot read go to Claude?"}</b>
Claude is an AI made by Anthropic. ${e?"Only that sentence goes there":"If you allow it, only that sentence goes there"}, just as you typed it, without your name or account. What looks like secret words, a key or an address never does.</blockquote>`,nothingOpen:`No order is waiting, so nothing will be traded.

Price alerts and scheduled buys can be stopped in their lists.`,tooLate:"It is already on its way and cannot be stopped. I will tell you here when it is done.",thanks:"You are welcome.",secret:(e,t,n)=>`🔒 <b>That looked like ${e==="words"?"secret words":"a secret key"}. ${t?"I deleted your message":"Please delete your message"}${n?"s":""}${t?"":" now"}</b>

I kept nothing. But chats with bots pass through Telegram’s servers, so ${e==="words"?"they":"it"} may no longer be secret.${e==="key"?`

If it was only the number of a transaction, all is well.`:""}

<b>If ${e==="words"?"they belong":"it belongs"} to an account of yours, move your money to a new one:</b>
${nt.en(!0)}

Type such a secret only in the wallet itself. I never ask for it.`,maybeWords:`I did not understand that. Try <code>buy 10 PEPE</code> or <code>balance</code>.

If these were secret words of an account, delete your message now and type them only in the wallet itself. I passed nothing on.`,oldButton:"That button no longer works.",tooFast:"That was a lot at once. Please try again in a few seconds.",onlyText:"I can only read text. Type for example <code>buy 10 PEPE</code>, or tap Menu.",yourId:e=>`Your Telegram ID is <code>${e}</code>. If you run this bot, put it into OPERATOR_CHAT_ID to be told when something breaks.`,list:(e,t,n)=>`<b>What you can trade</b>

<b>Memecoins</b>
${e}

<b>Binance stock tokens</b>
${t}

<b>Coins</b>
${n}

You buy and sell everything with USDT on BNB Chain.`,pickCoin:e=>`<b>What would you like to buy${e===void 0?"":` for ${V(e)}`}?</b>`,pickAlertCoin:"🔔 <b>Which coin should I watch?</b>",pickAlertLine:(e,t)=>`${e.emoji} <b>${J(e)}</b>
Price now ${fe(t)} USDT

How far must it move before I tell you? Tap one, or type a price or a percentage.`,pickPlanCoin:"🗓️ <b>What would you like to buy regularly?</b>",pickPlanAmount:e=>`${e.emoji} <b>${J(e)}</b>

How much each time? Tap an amount, or type your own.`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${V(t)} of ${J(e)}</b>

How often should I ask? For another time, type for example <code>buy ${Ge(t)} ${W(e.short)} every Friday at 21:30</code>.`,pickAmount:(e,t,n)=>`${e.emoji} <b>${J(e)}</b>
${t===void 0?"":`Price now ${fe(t)} USDT
`}You have ${He(n)} to spend

How much would you like to spend? Tap an amount, or type your own. Round ones are common, so they stand out less.`,dayUsedUp:(e,t,n)=>`${e.emoji} <b>${J(e)}</b>

Your limit is ${V(t)} per day, and you have spent ${V(n)} today. You can buy again tomorrow, or change the limit.`,pickSell:e=>`<b>What would you like to sell${e===void 0?"":e>=1?" all of":` ${Number((e*100).toFixed(1))}% of`}?</b>`,nothingToSell:"You have nothing to sell yet.",noneTraded:"What you have cannot be sold through me right now: it is not on my list of the coins that AnomaPay trades. It stays in your account. Your wallet has the newest list.",pickShare:(e,t,n)=>`${e.emoji} <b>${J(e)}</b>
You have ${tt(t,e)}${n===void 0?"":`, worth ${V(n)}`}

How much would you like to sell? Tap one, or type for example 30%.

Exactly what you bought, or half of it, is easy to recognise, so I round the amount. Only “All” stays exact: to hide better, choose “Nearly all”.`,notHeld:e=>`You have no ${J(e)}.`,buyCard:(e,t,n,o,s)=>`<b>Buy ${J(e)} with ${V(t)}</b>

${e.emoji} about ${tt(n,e)}
Price ${fe(o)} USDT

Nothing is bought until you approve${s?" in your wallet":""}. You have 3 minutes, and the price is checked again when you approve.`,sellCard:(e,t,n,o,s,a)=>`<b>Sell ${n>=1?"all":`${Math.round(n*100)}% of`} your ${J(e)}</b>

${e.emoji} ${tt(t,e)}${n>=1?"":" (rounded)"}
💵 about ${V(o)}${s===void 0?"":`
${Ye(s)} compared with what you paid`}

Nothing is sold until you approve${a?" in your wallet":""}. You have 3 minutes, and the price is checked again when you approve.`,paused:"AnomaPay has paused its service on BNB Chain for now. Your money is where it was. Please try again later.",noPrice:(e,t)=>t?`I have had no price for ${J(e)} since ${t}. Please try again later.`:`I could not get a price for ${J(e)} just now. Please try again in a moment.`,tooLittle:(e,t)=>`You have ${He(e)} to spend, and this order needs ${V(t)}.`,overTrade:(e,t)=>`Your limit is ${V(e)} per buy, and this one is ${V(t)}.`,overDay:(e,t,n)=>`Your limit is ${V(e)} per day. You have spent ${V(t)} today, and this buy would make it ${V(n)}.`,noOrder:"No order was made. ",noPlan:"Nothing was scheduled. ",orderGone:"I cannot find that order.",orderClosed:"That order is already closed.",orderExpired:"The 3 minutes are over and the price may have moved. Try again to get a new one.",orderChanged:"Your balance or your limits changed after I showed this order, so it was not made.",approveOnPhone:"Real orders are approved in your wallet: press the button under the order.",cancelled:"Cancelled. Nothing was traded.",cancelledRest:"Cancelled. What you approved before that is already on its way, though, and cannot be stopped. I will tell you here when it is done.",sent:(e,t)=>`📨 <b>Your order is on its way</b>
${ne(Pe.step[t==="buy"?"buying":"selling"](e))}

AnomaPay is now hiding who traded. That takes about a minute. You can close the wallet: I will tell you here when it is done.`,unknownOutcome:(e,t,n)=>`⏳ <b>No result yet for your order</b>
${ne(Pe.step[t==="buy"?"buying":"selling"](e))}

<b>Please do not order it again.</b> It could happen twice. Your money is not lost: either the trade went through, or your account is as it was.

${n?"AnomaPay did take the order. I will tell you here as soon as I can see how it ended.":"The connection broke while the order was being sent to AnomaPay, so it may or may not have arrived. I keep checking and will tell you here how it turned out."}`,failed:(e,t,n)=>`⚠️ <b>Your ${t==="buy"?"purchase":"sale"} did not go through</b>
${ne(J(e))}${n?`

${Io(n,e)?ne(W(n)):W(n)}`:""}`,step:{buying:e=>`Buying ${J(e)}`,selling:e=>`Selling ${J(e)}`,sending:e=>`Sending ${W(e)}`,adding:e=>`Moving ${W(e)} into your hidden account`},lost:(e,t)=>`⚠️ <b>No sign of it after ${t} minutes</b>
${ne(e)}

I treat it as not done and have stopped waiting. Your balance shows what you really have.`,done:e=>`✅ <b>Your ${e==="buy"?"purchase":"sale"} is done</b>`,receipt:(e,t)=>ne(_e(e)+(t===void 0?"":`, ${Ye(t)} compared with what you paid`)),cashLeft:e=>`
Left to spend: ${ne(He(e))}`,inPublic:e=>`

👁️ ${e?"What the public record would show of a real trade":"What the public record shows"}
<blockquote>Coin, amount, time: public
Trader: ${kt}</blockquote>`,whoseBar:"With an ordinary trading bot, your wallet address would be where the black bar is.",recordNote:"<i>If you open the public record, BscScan sees your IP address and which trade you look at.</i>",elsewhere:(e,t)=>`❓ <b>A ${e==="buy"?"purchase":"sale"} was made. By you?</b>
${ne(_e(t))} (fee included)

${Pe.notThroughMe}`,swapped:e=>`❓ <b>Coins were swapped. By you?</b>
${ne(_e(e))} (fee included)

${Pe.notThroughMe}`,notThroughMe:"This was done with your account but not through me, perhaps on another device. If that was you, all is well. <b>If not, press the button below at once.</b>",wasMe:"All right. I keep watching.",notMe:`⚠️ <b>Then somebody else knows your 24 words. Move your money now.</b>

${nt.en()}`,arrived:(e,t,n,o)=>`💵 <b>Now in your hidden account</b>
${ne(V(e)+(Math.abs(t-e)<.01?"":`. You have ${He(t)} to spend.`))}

👁️ ${o?"A stranger can see that this money came in. If you trade right away, that trade is":"If it came from an ordinary address, a stranger can see that. A trade right away is then"} easy to link to you. Once other users have used AnomaPay too, it gets harder.`+(n?`

<b>Last of 3 steps:</b> make a first small trade in a few hours. Shall I tell you when you are better hidden?`:""),arrivedCoin:(e,t)=>`📥 <b>${t==="nothing"?"An unknown coin":"A coin"} has arrived</b>
${ne(Je(W(e)))}

`+{price:"To tell you about gain and loss, I count it as bought at the price of this moment.",name:"I could not get a price for it just now, so I cannot tell you about gain and loss.",nothing:"I cannot say what it is called, how much it is or what it is worth. If you do not know where it came from, leave it alone."}[t],sentOut:(e,t)=>`✅ <b>Your payment went through</b>
${ne(Je(W(e)))}

👁️ ${t?"A stranger can see the amount and the address it went to. No record says that it came from you, but if the amount matches a deposit or a sale of yours, they can guess.":"A stranger cannot see who paid whom, or how much."}`,leftUnasked:e=>`⚠️ <b>Did you send this money?</b>

${ne(Je(W(e)))} left your hidden account, and your wallet did not tell me about it. If you sent it yourself, all is well.

<b>If not, somebody else knows your 24 words. Move your money now.</b>
${nt.en()}`,waiting:e=>`📥 <b>Your deposit has arrived</b>

${ne(V(e))} is still at your deposit address, where everyone can see it. The next screen moves it into your hidden account.`,deposit:e=>`➕ <b>Add money</b>

1. Open the deposit screen. Your deposit address is only there. Never trust one that is written in a chat.
2. Send USDT to it on <b>BNB Chain (BEP20)</b>, from an exchange or any wallet.${e?" <b>The first time only</b>, send a tiny bit of BNB there too: the network fee takes about a cent of it.":""}
3. I tell you here when it has arrived. One tap in the wallet then moves it into your hidden account.

👁️ A stranger can see what arrives at that address, and that it goes on into AnomaPay. Your trades after that carry no address.`,depositPractice:"In practice you get pretend money instead of making a deposit. In a real account, the deposit screen would open here.",withdraw:`📤 <b>Send money</b>

You do this in your wallet. I cannot move money.

• To an ordinary address (0x…), it goes out on <b>BNB Chain (BEP20)</b>. If it belongs to an exchange, first check that it takes the coin there. A stranger can see the amount and that address.
• To another AnomaPay account, a stranger cannot see who paid whom, or how much.

Tip: do not send it back to the wallet you paid in from. That links the two ends.`,withdrawPractice:`📤 <b>Send money</b>

You do this in your wallet. Pretend money does not really leave, but you can see what a stranger would see: the amount and the address if you send to an ordinary address; not who paid whom, or how much, if you send to another AnomaPay account.`,balanceUnread:"I have not been able to read your balance yet. Please try again in a moment.",balance:(e,t,n,o,s)=>`💰 <b>${V(e)}</b>${n?`
<i>without the coins that have no price right now</i>`:""}

${t.join(`
`)}${s?`

${s}`:""}

👁️ Others see: ${kt}${o?`

<i>Read ${o} minutes ago</i>`:""}`,soonBought:e=>`What you just bought (${W(ye(e))}) usually shows up here within a minute.`,soonSold:"The money from your sale usually shows up here within a minute.",cashLine:e=>`💵 Cash: ${He(e)}`,holding:(e,t,n,o)=>`${e.emoji} ${W(ye(e))}: ${n===void 0?`${Ze.amount(t)} ${W(e.short)} (no price right now)`:`${V(n)}${o===void 0?"":`, ${Ye(o)}`}`}`,nameless:e=>`${e.emoji} ${e.short}: not on my list of coins, so I cannot say how much it is`,eye:{title:"👁️ <b>What others see</b>",nothing:"Nothing about you is public yet.",verdict:{trade:{easy:"A stranger could easily link your last trade to you.",possible:"With a lucky guess, a stranger could link your last trade to you.",hard:"Going by time and amount, your last trade is hard to link to you."},payment:{easy:"A stranger could easily link your last payment to your deposit.",possible:"With a lucky guess, a stranger could link your last payment to your deposit.",hard:"Going by time and amount, your last payment is hard to link to your deposit."},now:{easy:"If you trade now, a stranger could easily link it to you.",possible:"If you trade now, a stranger could link it to you with a lucky guess.",hard:"If you trade now, time and amount alone hardly tell that it was you."}},estimate:e=>`<i>${e?`A rule of thumb from ${e.toLocaleString("en-US")} hidden records of others`:"A rule of thumb"}. It can be wrong.</i>`,canFind:"What a stranger can find",couldFind:"With real money, a stranger could find",line:(e,t)=>`
• ${e}  ${t}`,in:(e,t)=>t?`${W(e)} came in`:`an address put in ${W(e)}`,out:(e,t)=>t?`${W(e)} went out`:`an address was paid ${W(e)}`,onlyIf:{in:"if from an ordinary address",out:"if to an ordinary address"},trade:(e,t)=>`${_e(e)}${t?" (fee included)":""}`,now:"right now",atAddress:e=>`${V(e)} at your deposit address`,left:e=>`
… and ${e} more. The wallet shows them all.`,hidden:`

Trader, balance, coins: ${No}`,practice:`

<i>The first pretend money counts as put in a week ago. Practice never reaches the public record.</i>`,ask:{trade:"Could a stranger link your last trade to you?",payment:"Could a stranger link your last payment to your deposit?",now:"If you traded right now, could a stranger link it to you?"},level:{easy:"Yes, easily.",possible:"With a lucky guess.",hard:"Hardly, going by time and amount."},clue:({earlier:e,tie:t})=>{const n=e.kind==="in"?"came in":ot(e)==="buy"?"was bought":"the sale brought";switch(t.clue){case"number":return t.part==="rest"?`all that was left ${e.kind==="in"?"of what came in":"after an earlier trade"}`:`${{1:"exactly as much as",.75:"three quarters of what",.5:"half of what",.25:"a quarter of what"}[t.part]} ${n}`;case"size":return`about as much as ${n}`;case"coin":return"the same coin as in an earlier trade";default:return`${Wt(t.minutes)} after ${{in:"the deposit",trade:"another trade",out:"a payment"}[e.kind]}${t.clue==="alone"?", almost no other users in between":""}`}},why:e=>{const t=xt(e);return Pe.eye.reason(e)+(t?` ${Pe.eye.inside[t]}`:"")},inside:{in:"If your money came from another AnomaPay account, a stranger cannot see that it came in.",out:"If the money went to another AnomaPay account, a stranger cannot see that it left.",both:"If the money only went between AnomaPay accounts, a stranger cannot see that."},reason:({about:e,unsure:t,within:n,way:[o,...s]})=>{if(!o)return n?"Your money came from another AnomaPay account. When it was put into that one cannot be seen from here.":"I have not seen money come in, so I cannot compare.";const{earlier:a,later:r,tie:i}=o,m=e!=="now",f=Wt(i.minutes),l=m?"In between, other users made":"Since the money went in, other users have made";if(i.clue==="crowd")return`${l} ${jt(i.others)}. Only those that could be mistaken for yours hide you.`;if(a.kind==="trade"&&r.kind==="out"&&e==="trade")return i.clue==="number"||i.clue==="size"?`What it brought was paid out${t.includes("out")?"":" to an address"} afterwards.`:`${f} later money was paid out${t.includes("out")?"":" to an address"}.`;if(s.length||a.kind!=="in")return`It ${m?"was":"would be"} ${Pe.eye.clue(o)}, and that ${a.kind==="in"?"deposit":a.kind==="out"?"payment":ot(a)==="buy"?"purchase":"sale"} ${s.every(E=>E.tie.level==="easy")?"is easy to link to you":"could be linked to you with a lucky guess"}.`;switch(i.clue){case"number":return`It ${m?"took":"would take"} ${Pe.eye.clue(o)}. A number like that can be found again, however long you wait.`;case"soon":return m?`It came only ${f} after the money went in.`:`The money went in only ${f} ago.`;case"alone":return m?`It came ${f} after the money went in, and as far as I can count, almost nobody else used AnomaPay in between.`:`The money went in ${f} ago, and as far as I can count, almost nobody else has used AnomaPay since.`;case"few":return i.others===void 0?`How many other users ${m?"were active in between":"have been active since the money went in"} is not known right now.`:`${l} only ${jt(i.others)}. That is not many.`;default:return`It ${m?"was":"would be"} ${Pe.eye.clue(o)}, and that is a hint.`}},more:e=>e===1?"One other trade is easy to link to you.":`${e} other trades are easy to link to you.`,ahead:{easy:"A stranger could easily link this to you.",possible:"With a lucky guess, a stranger could link this to you.",hard:"Hard for a stranger to link this to you."},twin:e=>`This is ${Pe.eye.clue(e)}, so a stranger can match the two records.`,short:e=>{const{level:t,way:n,twin:o}=e,s=o&&t!=="easy"?Pe.eye.twin(o):"";return n.length?[{easy:"Easy to link to you.",possible:"A lucky guess could link it to you.",hard:"Hard to link to you."}[t],[Pe.eye.provided(e),s||(t==="hard"?"":Pe.eye.brief(n[0]))].filter(Boolean).join(" ")]:[s,""]},provided:e=>{const t=xt(e);return t?{in:"That is if your money came from an ordinary address.",out:"That is if the money went to an ordinary address.",both:"That is if ordinary addresses were at the other end."}[t]:""},brief:e=>{const{earlier:t,tie:n}=e;return t.kind!=="in"||n.clue==="number"||n.clue==="size"?`${Je(Pe.eye.clue(e))}.`:n.clue==="soon"?`The money went in only ${Wt(n.minutes)} ago.`:n.clue==="alone"?"Almost nobody else has used AnomaPay since the money went in.":n.others===void 0?"How many other users were active since is not known right now.":`Only about ${Qe(n.others)} steps by other users since the money went in.`},unreal:"If this were real money:",better:`<blockquote expandable><b>To hide better</b>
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

Since your money came in, other users have made ${jt(e)}. A trade is harder to link to you from here on. There is no hurry: the longer you wait, the harder it gets.`,noCount:e=>`👁️ <b>I cannot tell yet when you will be better hidden</b>

Since ${e} no public server has answered me, so I cannot count how much other users have used AnomaPay. I keep trying and will tell you once I know.

If you do not want to wait for that: the more time between your deposit and a trade, the better. A day is much better than an hour.`,late:e=>`<i>That was on ${e}. I could not tell you sooner.</i>`,stop:(e,t,n,o,s)=>`📉 <b>A coin is down ${s}% or more</b>
${ne(`${J(e)} is down ${ze(t)} since you bought it. You paid ${V(n)}, now it is worth ${V(o)}.`)}

Sell? Nothing is sold until you approve.

You can change the ${s}% in the settings.`,profit:(e,t,n,o,s)=>`📈 <b>A coin is up ${s}% or more</b>
${ne(`${J(e)} is up ${ze(t)} since you bought it. You paid ${V(n)}, now it is worth ${V(o)}.`)}

Take the profit? Nothing is sold until you approve.

You can change the ${s}% in the settings.`,kept:e=>`${J(e)} stays. I will stay quiet about it until the price has come halfway back, or you buy more.`,alerts:(e,t,n)=>{const o=[t!==null&&`falls ${t}%`,n!==null&&`rises ${n}%`].filter(Boolean).join(" or ");return`🔔 <b>Price alerts</b>

${e.length?`${e.join(`
`)}

Tap one below to delete it.`:"None yet."}

To add one, type <code>alert BNB above 1000</code> or <code>alert PEPE -10%</code>.${o&&`

I also tell you when a coin you bought ${o}.`}`},alertLine:(e,t,n)=>`${e.emoji} ${W(ye(e))} ${t} ${fe(n)} USDT`,alertShort:(e,t,n)=>`${vt(e)} ${t} ${fe(n)}`,alertHead:`🔔 <b>I will tell you when it happens</b>

`,alertSet:(e,t,n)=>`${e}

Now ${fe(t)} USDT. ${ze(n)==="0%"?"It is almost there.":`It has to ${n>0?"rise":"fall"} another ${ze(n)}.`}`,alertPassed:(e,t)=>`${J(e)} is already there: ${fe(t)} USDT.`,alertFar:(e,t,n)=>`${e.emoji} <b>${J(e)}</b>

${fe(t)} USDT is far away from the price now, ${fe(n)} USDT. Is that the price you mean?`,untraded:`

AnomaPay does not trade this coin at the moment.`,alertHit:(e,t,n,o)=>`🔔 <b>${W(ye(e))} reached ${fe(t)} USDT</b>

Now ${fe(n)} USDT, ${Ye(o)} since you set this alert.

Nothing was traded.`,blind:(e,t)=>`⚠️ <b>I cannot watch some prices</b>
${ne(`${Co(e)}${e.length>3?` and ${e.length-3} more`:""}`)}

No price has come in since ${t}. Until it is back, I cannot send you price alerts or tell you when a coin you bought has fallen or risen a lot. After that I go on watching by myself.`,tooManyAlerts:"I keep up to 20 alerts. Please delete one first.",when:e=>{const t=`${qe(e.hour)}:${qe(e.minute)}`;return e.every==="day"?`every day around ${t}`:e.every==="week"?`every ${Nn[e.weekday??1]} around ${t}`:`every month on the ${In(e.monthday??1)} around ${t}`},plans:e=>`🗓️ <b>Scheduled buys</b>

${e.length?`${e.join(`
`)}

Tap one below to stop it.`:"None yet."}

To add one, type <code>buy 5 BNB every day at 9</code> or <code>buy 20 Tesla every Monday at 8pm</code>.

I only ask. Every buy still needs your approval.`,planLine:(e,t,n)=>`${e.emoji} ${V(t)} of ${W(ye(e))}, ${n}`,planShort:(e,t,n)=>`${vt(e)} ${V(t)}, ${n.every==="day"?"daily":n.every==="week"?Nn[n.weekday??1].slice(0,3):In(n.monthday??1)} ${qe(n.hour)}:${qe(n.minute)}`,planSet:(e,t,n,o)=>`🗓️ <b>I will ask you when it is time</b>

${e}
First time: ${t}${n?` (${W(n)})`:""}, or up to an hour later.${o}

Every buy still needs your approval.

👁️ The same amount at the same time, again and again, can be recognised as one person’s. So I ask at another minute each time. Change the amount now and then, too.`,countInUtc:`

I count in UTC until you have opened the wallet once. After that I count in your own time.`,planDue:(e,t,n,o)=>`🗓️ <b>Time for your scheduled buy</b>
${ne(`${e.emoji} ${V(t)} of ${J(e)}${o===void 0?"":`. Price now ${fe(o)} USDT`}`)}
${Je(n)}

Nothing is bought until you approve.`,planUntraded:e=>`🗓️ <b>Time for your scheduled buy, but it is not possible right now</b>
${ne(e)}

AnomaPay does not trade this coin at the moment. I will ask again next time.`,planMissed:(e,t)=>`🗓️ <b>A scheduled buy was missed</b>
${ne(e)}

Nothing was bought. I could not ask you on ${t}. I will ask again next time.`,planSkipped:"Skipped. I will ask again next time.",planGoing:"This scheduled buy is already on its way. I will tell you here when it is done.",planDone:e=>`This scheduled buy is already done: ${e}. I will ask again next time.`,planStopped:"Stopped. I will not ask for this one again.",tooManyPlans:"I keep up to 10 scheduled buys. Please stop one first.",limit:e=>e===null?"no limit":V(e),settings:e=>`⚙️ <b>Settings</b>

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

${At.en}`)+`

Your account and your money are still in your wallet. If you want me to watch it again, switch that on in the wallet’s settings.`,notWatching:e=>`<b>I no longer watch your account</b>

I deleted its view-only keys, so I can neither read your balance nor warn you.${e?"":` ${At.en}`}

These keys cannot be changed. If you think that somebody copied them before, open a new account in the wallet’s settings and move your money there. You can switch me on again there, too.`,profile:{short:"Trade on BNB Chain without your address on it. The record shows the trade, not who made it. Unofficial, open source.",about:`Everyone sees the trade. Not who made it.

• Trades run inside AnomaPay, so the public record never says who traded
• The key that moves money stays on your phone. The bot can only look
• It speaks first: price alerts, scheduled buys, and when a coin you bought falls or rises a lot
• Try everything with pretend money

Unofficial open-source project, not made by Anoma, AnomaPay or Binance.`,commands:{start:"Menu",buy:"Buy",sell:"Sell",balance:"What I have",stranger:"What others see",alerts:"Price alerts",plans:"Scheduled buys",settings:"Limits and other settings",practice:"Practice with pretend money",language:"English / 한국어",help:"What you can type",forget:"Delete what the bot knows about me"},menuButton:"Wallet"}},Me={b:{tryIt:"🧪 가짜 돈으로 해 보기",openReal:"진짜 계좌 만들기",otherLang:"English",buy:"구매",sell:"판매",balance:"잔고",eye:"남이 보는 것",alerts:"가격 알림",plans:"예약 구매",add:"입금",out:"보내기",more:"더 보기",settings:"설정",help:"도움말",wallet:"내 지갑 열기",menu:"← 메뉴",back:"← 뒤로",practiceOn:"🧪 연습",practiceOff:"연습 끝내기",topUp:"가짜 돈 100 USDT 더",approve:"승인",approveOnPhone:"지갑에서 승인하기",cancel:"취소",again:"다시 해 보기",words:"24개 단어 적어 두기",moveIn:"비공개 계좌로 옮기기",openDeposit:"입금 화면 열기",openSend:"보내기 화면 열기",eyeOnPhone:"지갑에서 보기",search:"내 주소 찾아보기",publicRecord:"공개 기록",sellAll:"전부 판매",sellHalf:"절반 판매",keep:"그냥 두기",skip:"이번은 건너뛰기",buyNow:"지금 사기",onceMore:"한 번 더 사기",stopPlan:"예약 지우기",alertMe:"사지 말고 알림만",newAlert:"+ 알림 추가",newPlan:"+ 예약 추가",memes:"밈코인",stocks:"주식 토큰",coins:"코인",all:"전부",most:"거의 전부",tradeList:"살 수 있는 것 보기",changeLimit:"한도 바꾸기",lines:"내릴 때·오를 때 알림",perTrade:"한 번에",perDay:"하루에",fall:"내릴 때",rise:"오를 때",noLimit:"제한 없음",off:"끄기",cover:"금액 가리기",uncover:"금액 그대로 보이기",waitCrowd:"숨기 좋을 때 알려 주기",stopWaiting:"기다리지 않기",keepSome:"거의 전부만 팔기",wasMe:"제가 보냈습니다",notMe:"제가 한 것이 아닙니다",forget:"모두 지우기",myData:"내 정보 지우기",yes:"네, 맞습니다",no:"아니요",claudeNow:"Claude에게 묻기",claudeNo:"묻지 않기",claudeOn:"Claude 도움 켜기",claudeOff:"Claude 도움 끄기"},buyFor:e=>`${V(e)}어치 사기`,planFor:e=>`${V(e)}로 예약하기`,practiceTag:`🧪 <i>연습</i>

`,start:e=>`<b>거래는 보여도, 누군지는 안 보입니다.</b>

거래한 사람을 가려 주는 결제 시스템 AnomaPay 안에서 BNB Chain의 코인을 사고팝니다. 보통 거래 봇과 달리, 공개 기록에 지갑 주소가 남지 않습니다.

• 밈코인, 테슬라 같은 주식 토큰, 금
• 얼마나 잘 숨었는지 알려 드립니다
• 가격을 지켜보다가 먼저 말을 겁니다
• 직접 승인하셔야만 돈이 움직입니다`+(e?`

<i>지금 이 봇은 연습 모드로만 돌고 있습니다.</i>`:""),noAccount:"아직 계좌가 없습니다. 진짜 계좌를 만들거나, 가짜 돈으로 먼저 해 보세요.",practiceOn:e=>`🧪 <b>연습을 시작합니다</b>

가짜 돈 ${Ze.cash(e)} USDT가 있습니다. 가격은 진짜이고 돈은 가짜라서, 실제로는 아무것도 사고팔지 않습니다.

코인을 누르면 살 수 있습니다. <code>페페 10달러 사</code>라고 보내도 됩니다.`,practiceToppedUp:e=>`가짜 돈이 ${Ze.cash(e)} USDT가 됐습니다.`,practiceOff:"연습을 끝냈습니다. 연습 돈은 그대로 두었습니다. <code>연습</code>이라고 보내면 돌아갑니다.",accountOpen:`✅ <b>계좌가 생겼습니다 (3단계 중 1단계)</b>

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

<code>페페 10달러 사</code>, <code>페페 전부 팔아</code>, <code>잔고</code>처럼 보내 보세요.`,noToken:e=>`${e?`“${W(e)}”: `:""}AnomaPay 목록에 없어서 거래할 수 없습니다.`,notTradable:e=>`${W(e)}: AnomaPay 안에 두거나 보낼 수는 있지만, 지금은 거래할 수 없습니다.`,cashToken:"USDT는 거래할 때 쓰는 돈입니다. 어떤 코인을 사거나 팔까요?",noAmount:"얼마나 할까요? <code>페페 10달러 사</code>는 10 USDT어치를 사고, <code>페페 10% 내리면 알려줘</code>는 10% 내리기를 기다립니다.",oneAtATime:`주문은 한 번에 하나씩만 받습니다. 코인 하나를 USDT로 사거나, 팔아서 USDT로 받습니다.

예: <code>페페 전부 팔아</code>, 끝나면 <code>테슬라 20달러 사</code>`,onlyUsdt:"금액은 모두 USDT입니다. 1 USDT는 약 1달러라서, <code>페페 10달러 사</code>는 10달러쯤 쓰는 주문입니다.",onlyTimes:`예약은 코인 하나를 정한 금액만큼 매일, 매주, 매달(1일~28일) 사는 것만 됩니다. 때가 되면 살지 물어봅니다.

<code>매일 9시 비앤비 5달러 사줘</code>
<code>매주 월요일 저녁 8시 테슬라 20달러 사줘</code>
<code>매달 15일 금 50달러 사줘</code>`,alone:"저는 혼자서 사고팔지 않습니다. 가격이 되면 알려 드릴 수는 있습니다. 그때 직접 정하시면 됩니다. 예: <code>비앤비 1000 넘으면 알려줘</code>",notAlone:"저는 혼자서 사고팔지 않습니다. 그 가격이 되면 바로 알려 드리겠습니다. 살지 팔지는 그때 직접 정하시면 됩니다.",unsure:e=>`<b>이렇게 읽은 것이 맞나요?</b>

${e}`,wish:{buy:(e,t)=>`${J(e)} ${V(t)}어치 구매`,sell:(e,t)=>`${J(e)} ${t>=1?"전부":`${Number((t*100).toFixed(1))}%`} 판매`},oddWords:e=>`

모르는 말: ${e.slice(0,5).map(t=>`“${W(t.slice(0,30))}”`).join(", ")}`,readByClaude:`

<i>제가 읽지 못한 문장이라 Claude가 대신 읽었습니다.</i>`,claudeToo:`

<i>Claude에게도 물어봤지만 알아내지 못했습니다.</i>`,claudeAsk:`

제가 못 읽는 문장은 Anthropic의 AI인 Claude에게 물어봐도 될까요? 그 문장만 쓰신 그대로 보내고, 이름이나 계좌는 보내지 않습니다. 도움말에서 언제든 바꿀 수 있습니다.`,claudeOn:e=>`이제 못 읽는 문장은 Claude에게 물어보겠습니다.${e?" 방금 쓰신 문장을 다시 보내 주세요.":""}`,claudeOff:"알겠습니다. 쓰신 글은 Claude에게 보내지 않습니다.",helpClaude:e=>`

<blockquote expandable><b>${e?"못 읽는 문장은 Claude에게 묻습니다":"못 읽는 문장을 Claude에게 물어봐도 될까요?"}</b>
Claude는 Anthropic의 AI입니다. ${e?"그 문장만":"허락하시면 그 문장만"} 쓰신 그대로 보내고, 이름이나 계좌는 보내지 않습니다. 비밀 단어, 열쇠, 주소처럼 보이는 글은 보내지 않습니다.</blockquote>`,nothingOpen:`기다리는 주문이 없습니다. 아무것도 거래되지 않습니다.

가격 알림과 예약은 각 목록에서 지울 수 있습니다.`,tooLate:"이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.",thanks:"별말씀을요.",secret:(e,t)=>`🔒 <b>${e==="words"?"비밀 단어":"비밀 열쇠"}처럼 보입니다. ${t?"보내신 글을 지웠습니다":"보내신 글을 지금 지워 주세요"}</b>

저는 남겨 두지 않았습니다. 하지만 봇과의 대화는 텔레그램 서버를 거치기 때문에, 이제 비밀이 아닐 수 있습니다.${e==="key"?`

거래 번호였다면 괜찮습니다.`:""}

<b>쓰고 계신 계좌의 것이라면 돈을 새 계좌로 옮기세요.</b>
${nt.ko(!0)}

이런 비밀은 지갑 화면에만 적으세요. 저는 절대 묻지 않습니다.`,maybeWords:`무슨 뜻인지 모르겠습니다. <code>페페 10달러 사</code>나 <code>잔고</code>처럼 보내 보세요.

혹시 계좌의 비밀 단어였다면 지금 그 글을 지우고, 지갑 화면에만 적으세요. 저는 아무 데도 넘기지 않았습니다.`,oldButton:"이 버튼은 이제 쓸 수 없습니다.",tooFast:"한꺼번에 너무 많이 왔습니다. 몇 초 뒤에 다시 해 주세요.",onlyText:"저는 글자만 읽을 수 있습니다. <code>페페 10달러 사</code>처럼 적거나 메뉴를 눌러 주세요.",yourId:e=>`텔레그램 ID는 <code>${e}</code>입니다. 이 봇을 직접 운영한다면 이 ID를 OPERATOR_CHAT_ID에 넣으세요. 고장이 나면 알림을 받습니다.`,list:(e,t,n)=>`<b>거래할 수 있는 것</b>

<b>밈코인</b>
${e}

<b>바이낸스 주식 토큰</b>
${t}

<b>코인</b>
${n}

모두 BNB Chain의 USDT로 사고팝니다.`,pickCoin:e=>`<b>${e===void 0?"":`${V(e)}로 `}무엇을 살까요?</b>`,pickAlertCoin:"🔔 <b>어떤 코인을 지켜볼까요?</b>",pickAlertLine:(e,t)=>`${e.emoji} <b>${J(e)}</b>
지금 가격 ${fe(t)} USDT

얼마나 움직이면 알려 드릴까요? 하나를 누르거나, 가격이나 %를 적어 주세요.`,pickPlanCoin:"🗓️ <b>무엇을 정기적으로 살까요?</b>",pickPlanAmount:e=>`${e.emoji} <b>${J(e)}</b>

한 번에 얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요.`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${J(e)} ${V(t)}어치</b>

얼마나 자주 물어볼까요? 다른 시간은 <code>매주 금요일 밤 9시 ${W(ye(e))} ${Ge(t)}달러 사줘</code>처럼 보내면 됩니다.`,pickAmount:(e,t,n)=>`${e.emoji} <b>${J(e)}</b>
${t===void 0?"":`지금 가격 ${fe(t)} USDT
`}쓸 수 있는 돈 ${He(n)}

얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요. 딱 떨어지는 금액은 다른 이용자들도 많이 써서 덜 눈에 띕니다.`,dayUsedUp:(e,t,n)=>`${e.emoji} <b>${J(e)}</b>

지금 한도는 하루에 ${V(t)}이고, 오늘 ${V(n)}를 썼습니다. 내일 다시 살 수 있고, 한도를 바꿔도 됩니다.`,pickSell:e=>`<b>무엇을 ${e===void 0?"":e>=1?"전부 ":`${Number((e*100).toFixed(1))}% `}팔까요?</b>`,nothingToSell:"아직 팔 것이 없습니다.",noneTraded:"가지고 계신 코인은 지금 저를 통해 팔 수 없습니다. 제가 아는 AnomaPay 거래 목록에 없는 코인입니다. 코인은 계좌에 그대로 있습니다. 가장 새로운 목록은 지갑에 있습니다.",pickShare:(e,t,n)=>`${e.emoji} <b>${J(e)}</b>
가진 양 ${tt(t,e)}${n===void 0?"":`, 지금 ${V(n)}`}

얼마나 팔까요? 하나를 누르거나, 30%처럼 적어 주세요.

산 수량 그대로나 딱 절반을 팔면 남이 알아보기 쉬워서, 딱 떨어지는 수량으로 맞춰 드립니다. “전부”만은 맞출 수 없으니, 더 잘 숨으려면 “거의 전부”를 고르세요.`,notHeld:e=>`${J(e)}: 가지고 있지 않습니다.`,buyCard:(e,t,n,o,s)=>`<b>${V(t)}로 ${J(e)} 구매</b>

${e.emoji} 약 ${tt(n,e)}
가격 ${fe(o)} USDT

${s?"지갑에서 ":""}승인하셔야 삽니다. 3분 안에 승인하면 되고, 가격은 그때 다시 확인합니다.`,sellCard:(e,t,n,o,s,a)=>`<b>${J(e)} ${n>=1?"전부":`${Math.round(n*100)}%`} 판매</b>

${e.emoji} ${tt(t,e)}${n>=1?"":" (딱 떨어지게)"}
💵 약 ${V(o)}${s===void 0?"":`
산 값보다 ${Ye(s)}`}

${a?"지갑에서 ":""}승인하셔야 팝니다. 3분 안에 승인하면 되고, 가격은 그때 다시 확인합니다.`,paused:"AnomaPay가 지금 BNB Chain 서비스를 멈춰 두었습니다. 돈은 그대로 있습니다. 나중에 다시 해 주세요.",noPrice:(e,t)=>t?`${J(e)}: ${t}부터 가격이 들어오지 않습니다. 나중에 다시 해 주세요.`:`${J(e)} 가격을 지금 가져오지 못했습니다. 잠시 뒤 다시 해 주세요.`,tooLittle:(e,t)=>`쓸 수 있는 돈은 ${He(e)}인데 이 주문은 ${V(t)}입니다.`,overTrade:(e,t)=>`지금 한도는 한 번에 ${V(e)}인데, 이번 주문은 ${V(t)}입니다.`,overDay:(e,t,n)=>`지금 한도는 하루에 ${V(e)}입니다. 오늘 이미 ${V(t)}를 썼고, 이번 것까지 하면 ${V(n)}가 됩니다.`,noOrder:"주문을 넣지 않았습니다. ",noPlan:"예약하지 않았습니다. ",orderGone:"그 주문을 찾지 못했습니다.",orderClosed:"이미 끝난 주문입니다.",orderExpired:"3분이 지나 가격이 바뀌었을 수 있습니다. 다시 하면 새 가격으로 보여 드립니다.",orderChanged:"주문을 보여 드린 뒤에 잔고나 한도가 바뀌어서 이 주문은 넣지 않았습니다.",approveOnPhone:"진짜 주문은 지갑에서 승인합니다. 주문 아래 버튼을 눌러 주세요.",cancelled:"취소했습니다. 아무것도 거래하지 않았습니다.",cancelledRest:"취소했습니다. 다만 그 전에 승인하신 것은 이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.",sent:(e,t)=>`📨 <b>주문이 나갔습니다</b>
${ne(Me.step[t==="buy"?"buying":"selling"](e))}

지금 AnomaPay가 거래한 사람을 가리는 작업을 하고 있습니다. 1분쯤 걸립니다. 지갑은 닫아도 됩니다. 끝나면 여기로 알려 드립니다.`,unknownOutcome:(e,t,n)=>`⏳ <b>주문 결과를 기다립니다</b>
${ne(Me.step[t==="buy"?"buying":"selling"](e))}

<b>다시 주문하지 마세요.</b> 같은 거래가 두 번 될 수 있습니다. 돈은 사라지지 않습니다. 거래가 됐거나, 아니면 계좌가 그대로입니다.

${n?"AnomaPay가 주문을 받은 것까지는 확인했습니다. 어떻게 끝났는지 보이는 대로 여기로 알려 드립니다.":"AnomaPay에 보내다가 연결이 끊겨서, 도착했을 수도 있고 아닐 수도 있습니다. 계속 확인하고, 어떻게 됐는지 여기로 알려 드립니다."}`,failed:(e,t,n)=>`⚠️ <b>${t==="buy"?"사지":"팔지"} 못했습니다</b>
${ne(J(e))}${n?`

${Io(n,e)?ne(W(n)):W(n)}`:""}`,step:{buying:e=>`${J(e)} 구매`,selling:e=>`${J(e)} 판매`,sending:e=>`${W(e)} 보내기`,adding:e=>`비공개 계좌로 ${W(e)} 옮기기`},lost:(e,t)=>`⚠️ <b>${t}분이 지나도 확인되지 않습니다</b>
${ne(e)}

안 된 것으로 보고 그만 기다립니다. 실제로 가진 것은 잔고에서 볼 수 있습니다.`,done:e=>`✅ <b>${e==="buy"?"구매":"판매"}가 끝났습니다</b>`,receipt:(e,t)=>ne(_e(e)+(t===void 0?"":`, 산 값보다 ${Ye(t)}`)),cashLeft:e=>`
남은 돈 ${ne(He(e))}`,inPublic:e=>`

👁️ ${e?"진짜 거래였다면 공개 기록에 남을 것":"공개 기록에 남은 것"}
<blockquote>코인, 금액, 시각: 누구나 볼 수 있음
거래한 사람: ${kt}</blockquote>`,whoseBar:"보통 거래 봇이었다면 검은 줄 자리에 지갑 주소가 적혔을 것입니다.",recordNote:"<i>공개 기록을 열면, 이 거래를 본 IP 주소를 BscScan이 알게 됩니다.</i>",elsewhere:(e,t)=>`❓ <b>${e==="buy"?"구매":"판매"}가 끝났습니다. 직접 하셨나요?</b>
${ne(_e(t))} (수수료 포함)

${Me.notThroughMe}`,swapped:e=>`❓ <b>코인을 바꿨습니다. 직접 하셨나요?</b>
${ne(_e(e))} (수수료 포함)

${Me.notThroughMe}`,notThroughMe:"저를 거치지 않고 이 계좌로 한 거래입니다. 다른 기기에서 하셨을 수 있습니다. 직접 하셨다면 괜찮습니다. <b>아니라면 바로 아래 버튼을 누르세요.</b>",wasMe:"알겠습니다. 계속 지켜보겠습니다.",notMe:`⚠️ <b>그렇다면 누군가 24개 단어를 알아낸 것입니다. 지금 돈을 옮기세요.</b>

${nt.ko()}`,arrived:(e,t,n,o)=>`💵 <b>돈이 비공개 계좌에 들어왔습니다</b>
${ne(V(e)+(Math.abs(t-e)<.01?"":`. 쓸 수 있는 돈은 모두 ${He(t)}입니다.`))}

👁️ ${o?"이 돈이 들어온 것은 남에게 보입니다.":"보통 주소에서 온 돈이라면 들어온 것이 남에게 보입니다. 그럴 때"} 지금 바로 거래하면 누가 했는지 남이 쉽게 알 수 있습니다. 다른 이용자들도 AnomaPay를 쓰고 나면 어려워집니다.`+(n?`

<b>3단계 중 마지막:</b> 몇 시간 뒤에 작은 거래를 한 번 해 보세요. 숨기 좋은 때가 되면 알려 드릴까요?`:""),arrivedCoin:(e,t)=>`📥 <b>${t==="nothing"?"모르는 코인이":"코인이"} 들어왔습니다</b>
${ne(W(e))}

`+{price:"손익을 알려 드릴 때는 지금 가격에 산 것으로 셉니다.",name:"지금 가격을 받지 못해서 손익은 알려 드리지 못합니다.",nothing:"이름과 수량, 가격을 제가 알 수 없습니다. 어디서 왔는지 모르는 것이면 그대로 두세요."}[t],sentOut:(e,t)=>`✅ <b>보내기가 끝났습니다</b>
${ne(W(e))}

👁️ ${t?"금액과 받은 주소는 남에게 보입니다. 누가 보냈는지는 기록에 없지만, 금액이 앞서 한 입금이나 판매와 맞으면 짐작할 수 있습니다.":"누가 누구에게 얼마를 보냈는지 남에게 보이지 않습니다."}`,leftUnasked:e=>`⚠️ <b>돈이 나갔습니다. 직접 보내셨나요?</b>

비공개 계좌에서 나간 것: ${ne(W(e))}. 지갑에서 보냈다는 연락을 받지 못했습니다. 직접 보내셨다면 괜찮습니다.

<b>아니라면 누군가 24개 단어를 알아낸 것입니다. 지금 돈을 옮기세요.</b>
${nt.ko()}`,waiting:e=>`📥 <b>입금한 돈이 도착했습니다</b>

${ne(V(e))}가 아직 입금 주소에 있습니다. 누구나 볼 수 있는 곳입니다. 다음 화면에서 비공개 계좌로 옮기세요.`,deposit:e=>`➕ <b>입금</b>

1. 입금 화면을 여세요. 입금 주소는 그 화면에만 있습니다. 채팅에 적힌 주소는 믿지 마세요.
2. 거래소나 지갑에서 그 주소로 USDT를 <b>BNB Chain(BEP20)</b>으로 보내세요.${e?" <b>처음 한 번만</b> BNB도 아주 조금 보내세요. 네트워크 수수료로 1센트어치쯤 씁니다.":""}
3. 도착하면 여기로 알려 드립니다. 그때 지갑에서 한 번 누르면 비공개 계좌로 옮겨집니다.

👁️ 그 주소로 들어온 돈과, 그 돈이 AnomaPay로 들어간 것까지는 남에게 보입니다. 그다음에 하는 거래에는 주소가 남지 않습니다.`,depositPractice:"연습에서는 입금 대신 가짜 돈을 받습니다. 진짜 계좌라면 이 자리에서 입금 화면이 열립니다.",withdraw:`📤 <b>보내기</b>

보내기는 지갑에서 직접 하셔야 합니다. 저는 돈을 움직일 수 없습니다.

• 보통 주소(0x…)로는 <b>BNB Chain(BEP20)</b>으로 나갑니다. 거래소로 보낸다면 그 코인을 BEP20으로 받는지 먼저 확인하세요. 금액과 그 주소는 남에게 보입니다.
• 다른 AnomaPay 계좌로 보내면 누가 누구에게 얼마를 보냈는지 보이지 않습니다.

팁: 돈을 넣었던 그 지갑으로 되돌려 보내지 마세요. 처음과 끝이 연결됩니다.`,withdrawPractice:`📤 <b>보내기</b>

보내기는 지갑에서 합니다. 가짜 돈은 실제로 나가지 않지만, 남에게 무엇이 보이는지는 그대로 볼 수 있습니다. 보통 주소로 보내면 금액과 그 주소가 보이고, 다른 AnomaPay 계좌로 보내면 누가 누구에게 얼마를 보냈는지 보이지 않습니다.`,balanceUnread:"아직 잔고를 읽지 못했습니다. 잠시 뒤 다시 해 주세요.",balance:(e,t,n,o,s)=>`💰 <b>${V(e)}</b>${n?`
<i>지금 가격이 없는 코인은 뺀 값입니다</i>`:""}

${t.join(`
`)}${s?`

${s}`:""}

👁️ 남이 보는 것: ${kt}${o?`

<i>${o}분 전에 읽은 값입니다</i>`:""}`,soonBought:e=>`방금 산 것(${W(ye(e))})은 보통 1분 안에 여기 나옵니다.`,soonSold:"방금 판 돈은 보통 1분 안에 여기 나옵니다.",cashLine:e=>`💵 현금: ${He(e)}`,holding:(e,t,n,o)=>`${e.emoji} ${W(ye(e))}: ${n===void 0?`${Ze.amount(t)} ${W(e.short)} (지금 가격 없음)`:`${V(n)}${o===void 0?"":`, ${Ye(o)}`}`}`,nameless:e=>`${e.emoji} ${e.short}: 제가 아는 목록에 없는 코인이라 수량을 알 수 없습니다`,eye:{title:"👁️ <b>남이 보는 것</b>",nothing:"아직 공개 기록에 남은 것이 없습니다.",verdict:{trade:{easy:"마지막 거래는 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"마지막 거래는 누가 했는지 남이 짐작으로 맞힐 수도 있습니다.",hard:"마지막 거래는 시각과 금액만으로는 누가 했는지 알기 어렵습니다."},payment:{easy:"마지막 송금은 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"마지막 송금은 누가 했는지 남이 짐작으로 맞힐 수도 있습니다.",hard:"마지막 송금은 시각과 금액만으로는 누가 했는지 알기 어렵습니다."},now:{easy:"지금 거래하면 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"지금 거래하면 누가 했는지 남이 짐작으로 맞힐 수도 있습니다.",hard:"지금 거래해도 시각과 금액만으로는 누가 했는지 알기 어렵습니다."}},estimate:e=>`<i>${e?`다른 이용자들의 숨은 기록 ${e.toLocaleString("en-US")}개로 `:""}어림짐작한 것이라 틀릴 수 있습니다.</i>`,canFind:"남이 찾아낼 수 있는 것",couldFind:"진짜 돈이었다면 남이 찾아낼 수 있는 것",line:(e,t)=>`
• ${e}  ${t}`,in:(e,t)=>t?`${W(e)} 들어옴`:`어떤 주소에서 ${W(e)} 들어옴`,out:(e,t)=>t?`${W(e)} 나감`:`어떤 주소로 ${W(e)} 나감`,onlyIf:{in:"보통 주소에서 왔다면",out:"보통 주소로 보냈다면"},trade:(e,t)=>`${_e(e)}${t?" (수수료 포함)":""}`,now:"지금",atAddress:e=>`입금 주소에 ${V(e)}`,left:e=>`
… 그 밖에 ${e}개. 지갑에서 모두 볼 수 있습니다.`,hidden:`

거래한 사람, 잔고, 가진 코인: ${No}`,practice:`

<i>처음 받은 가짜 돈은 일주일 전에 넣은 것으로 쳤습니다. 연습은 공개 기록에 남지 않습니다.</i>`,ask:{trade:"마지막 거래를 누가 했는지 남이 알 수 있을까요?",payment:"마지막 송금을 누가 했는지 남이 알 수 있을까요?",now:"지금 거래하면 누가 했는지 남이 알 수 있을까요?"},level:{easy:"네, 쉽게 알 수 있습니다.",possible:"짐작으로 맞힐 수도 있습니다.",hard:"시각과 금액만으로는 알기 어렵습니다."},clue:({earlier:e,tie:t})=>{const n=e.kind==="in"?"들어온 금액":ot(e)==="buy"?"산 수량":"판 돈",o=n==="산 수량"?"수량":"금액";switch(t.clue){case"number":return t.part==="rest"?`${e.kind==="in"?"들어온 금액에서":"앞선 거래 뒤"} 남은 것 전부`:`${n}${{1:`과 똑같은 ${o}`,.75:"의 4분의 3",.5:"의 딱 절반",.25:"의 4분의 1"}[t.part]}`;case"size":return`${n}과 비슷한 ${o}`;case"coin":return"전에 거래한 것과 같은 코인";default:return`${{in:"입금",trade:"다른 거래",out:"송금"}[e.kind]} ${Ft(t.minutes)} 뒤${t.clue==="alone"?", 다른 이용자가 거의 없던 때":""}`}},why:e=>{const t=xt(e);return Me.eye.reason(e)+(t?` ${Me.eye.inside[t]}`:"")},inside:{in:"다른 AnomaPay 계좌에서 온 돈이라면, 들어온 것이 남에게 보이지 않습니다.",out:"다른 AnomaPay 계좌로 보낸 돈이라면, 나간 것이 남에게 보이지 않습니다.",both:"AnomaPay 계좌끼리 주고받은 돈이라면 남에게 보이지 않습니다."},reason:({about:e,unsure:t,within:n,way:[o,...s]})=>{if(!o)return n?"다른 AnomaPay 계좌에서 온 돈입니다. 그 계좌에 언제 들어갔는지는 여기서 알 수 없습니다.":"들어온 돈을 본 적이 없어서 비교할 수 없습니다.";const{earlier:a,later:r,tie:i}=o,m=e!=="now",f=Ft(i.minutes),l=m?"그사이":"돈이 들어간 뒤로";if(i.clue==="crowd")return`${l} 다른 이용자들의 입금, 송금, 거래가 ${Qe(i.others)}건쯤 있었습니다. 그중 비슷해 보이는 것만 숨는 데 도움이 됩니다.`;if(a.kind==="trade"&&r.kind==="out"&&e==="trade")return i.clue==="number"||i.clue==="size"?`그 거래로 받은 돈이 그 뒤${t.includes("out")?"에":" 어떤 주소로"} 나갔습니다.`:`${f} 뒤에${t.includes("out")?"":" 어떤 주소로"} 돈이 나갔습니다.`;if(s.length||a.kind!=="in")return`${Me.eye.clue(o)}입니다. 그 ${a.kind==="in"?"입금은":a.kind==="out"?"송금은":ot(a)==="buy"?"구매는":"판매는"} 누가 했는지 ${s.every(E=>E.tie.level==="easy")?"쉽게 알 수 있습니다":"짐작으로 맞힐 수도 있습니다"}.`;switch(i.clue){case"number":return`${Me.eye.clue(o)}입니다. 그런 숫자는 아무리 오래 기다려도 다시 찾아낼 수 있습니다.`;case"soon":return m?`돈이 들어가고 겨우 ${f} 뒤였습니다.`:`돈이 들어간 지 겨우 ${f} 됐습니다.`;case"alone":return m?`돈이 들어가고 ${f} 뒤였는데, 세어 보니 그사이 AnomaPay를 쓴 다른 이용자가 거의 없습니다.`:`돈이 들어간 지 ${f} 됐고, 세어 보니 그 뒤로 AnomaPay를 쓴 다른 이용자가 거의 없습니다.`;case"few":return i.others===void 0?`${l} 다른 이용자들이 얼마나 썼는지 지금은 알 수 없습니다.`:`${l} 다른 이용자들의 입금, 송금, 거래가 ${Qe(i.others)}건쯤뿐이라 많지 않습니다.`;default:return`${Me.eye.clue(o)}이라서 단서가 됩니다.`}},more:e=>`다른 거래 ${e}건은 누가 했는지 쉽게 알 수 있습니다.`,ahead:{easy:"이대로 하면 누가 했는지 남이 쉽게 알 수 있습니다.",possible:"이대로 하면 누가 했는지 남이 짐작으로 맞힐 수도 있습니다.",hard:"이대로 해도 누가 했는지 남이 알기 어렵습니다."},twin:e=>`${Me.eye.clue(e)}입니다. 그래서 남이 두 기록을 맞춰 볼 수 있습니다.`,short:e=>{const{level:t,way:n,twin:o}=e,s=o&&t!=="easy"?Me.eye.twin(o):"";return n.length?[{easy:"누가 했는지 쉽게 알 수 있습니다.",possible:"누가 했는지 짐작으로 맞힐 수도 있습니다.",hard:"누가 했는지 알기 어렵습니다."}[t],[Me.eye.provided(e),s||(t==="hard"?"":Me.eye.brief(n[0]))].filter(Boolean).join(" ")]:[s,""]},provided:e=>{const t=xt(e);return t?{in:"보통 주소에서 온 돈이라면 그렇습니다.",out:"보통 주소로 보낸 돈이라면 그렇습니다.",both:"보통 주소와 주고받은 돈이라면 그렇습니다."}[t]:""},brief:e=>{const{earlier:t,tie:n}=e;return t.kind!=="in"||n.clue==="number"||n.clue==="size"?`${Me.eye.clue(e)}입니다.`:n.clue==="soon"?`돈이 들어간 지 ${Ft(n.minutes)}밖에 안 됐습니다.`:n.clue==="alone"?"돈이 들어간 뒤로 다른 이용자가 거의 없습니다.":n.others===void 0?"그 뒤로 다른 이용자들이 얼마나 썼는지 지금은 알 수 없습니다.":`돈이 들어간 뒤로 다른 이용자들이 한 일은 ${Qe(n.others)}건쯤뿐입니다.`},unreal:"진짜 돈이라면:",better:`<blockquote expandable><b>더 잘 숨으려면</b>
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

돈이 들어온 뒤로 다른 이용자들의 입금, 송금, 거래가 ${Qe(e)}건쯤 있었습니다. 이제는 거래해도 누가 했는지 남이 알기 더 어렵습니다. 서두를 필요는 없습니다. 기다릴수록 더 어려워집니다.`,noCount:e=>`👁️ <b>숨기 좋은 때를 지금은 알 수 없습니다</b>

${e}부터 답하는 공개 서버가 없어서, 다른 이용자들이 얼마나 썼는지 셀 수 없습니다. 계속 확인하고, 알게 되면 알려 드리겠습니다.

기다리지 않으실 거라면, 입금한 뒤 되도록 오래 있다가 거래하세요. 한 시간보다 하루가 훨씬 낫습니다.`,late:e=>`<i>${e}에 있었던 일입니다. 이제야 알려 드립니다.</i>`,stop:(e,t,n,o,s)=>`📉 <b>산 코인이 ${s}% 이상 내렸습니다</b>
${ne(`${J(e)}, 산 값보다 ${ze(t)} 내림. 산 값 ${V(n)}, 지금 ${V(o)}`)}

팔까요? 승인하기 전에는 아무것도 팔지 않습니다.

${s}%라는 기준은 설정에서 바꿀 수 있습니다.`,profit:(e,t,n,o,s)=>`📈 <b>산 코인이 ${s}% 이상 올랐습니다</b>
${ne(`${J(e)}, 산 값보다 ${ze(t)} 오름. 산 값 ${V(n)}, 지금 ${V(o)}`)}

이익을 챙길까요? 승인하기 전에는 아무것도 팔지 않습니다.

${s}%라는 기준은 설정에서 바꿀 수 있습니다.`,kept:e=>`${J(e)}: 그대로 둡니다. 가격이 절반쯤 되돌아오거나 더 사기 전에는 같은 알림을 보내지 않습니다.`,alerts:(e,t,n)=>{const o=[t!==null&&`${t}% 내리`,n!==null&&`${n}% 오르`].filter(Boolean).join("거나 ").replace(/내리$/,"내릴").replace(/오르$/,"오를");return`🔔 <b>가격 알림</b>

${e.length?`${e.join(`
`)}

지우려면 아래에서 누르세요.`:"아직 없습니다."}

<code>비앤비 1000 넘으면 알려줘</code>, <code>페페 10% 내리면 알려줘</code>처럼 보내면 추가됩니다.${o&&`

산 코인이 ${o} 때도 알려 드립니다.`}`},alertLine:(e,t,n)=>`${e.emoji} ${W(ye(e))} ${fe(n)} USDT ${t==="above"?"이상":"이하"}`,alertShort:(e,t,n)=>`${vt(e)} ${fe(n)} ${t==="above"?"이상":"이하"}`,alertHead:`🔔 <b>이렇게 되면 알려 드리겠습니다</b>

`,alertSet:(e,t,n)=>`${e}

지금 ${fe(t)} USDT. ${ze(n)==="0%"?"거의 다 왔습니다.":`${ze(n)} 더 ${n>0?"올라야":"내려야"} 합니다.`}`,alertPassed:(e,t)=>`${J(e)}: 이미 그 가격입니다. 지금 ${fe(t)} USDT입니다.`,alertFar:(e,t,n)=>`${e.emoji} <b>${J(e)}</b>

지금 가격은 ${fe(n)} USDT인데, ${fe(t)} USDT는 많이 떨어져 있습니다. 이 가격이 맞나요?`,untraded:`

지금은 AnomaPay에서 이 코인을 거래할 수 없습니다.`,alertHit:(e,t,n,o)=>`🔔 <b>${W(ye(e))}, ${fe(t)} USDT에 닿았습니다</b>

지금 ${fe(n)} USDT, 알림을 건 뒤로 ${Ye(o)}.

아무것도 거래하지 않았습니다.`,blind:(e,t)=>`⚠️ <b>가격을 볼 수 없는 코인이 있습니다</b>
${ne(`${Co(e)}${e.length>3?` 외 ${e.length-3}개`:""}`)}

${t}부터 가격이 들어오지 않습니다. 다시 들어올 때까지는 가격 알림도, 산 코인이 많이 내리거나 올랐다는 알림도 보내 드리지 못합니다. 들어오면 이어서 지켜봅니다.`,tooManyAlerts:"알림은 20개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.",when:e=>{const t=`${qe(e.hour)}:${qe(e.minute)}`;return e.every==="day"?`매일 ${t}쯤`:e.every==="week"?`매주 ${Cn[e.weekday??1]} ${t}쯤`:`매달 ${e.monthday??1}일 ${t}쯤`},plans:e=>`🗓️ <b>예약 구매</b>

${e.length?`${e.join(`
`)}

지우려면 아래에서 누르세요.`:"아직 없습니다."}

<code>매일 9시 비앤비 5달러 사줘</code>, <code>매주 월요일 저녁 8시 테슬라 20달러</code>처럼 보내면 추가됩니다.

저는 물어보기만 합니다. 살 때마다 승인이 필요합니다.`,planLine:(e,t,n)=>`${e.emoji} ${W(ye(e))} ${V(t)}어치, ${n}`,planShort:(e,t,n)=>`${vt(e)} ${V(t)}, ${n.every==="day"?"매일":n.every==="week"?Cn[n.weekday??1]:`${n.monthday??1}일`} ${qe(n.hour)}:${qe(n.minute)}`,planSet:(e,t,n,o)=>`🗓️ <b>때가 되면 물어보겠습니다</b>

${e}
첫 번째: ${t}부터 한 시간 안${n?` (${W(n)})`:""}${o}

살 때마다 승인이 필요합니다.

👁️ 늘 같은 때에 같은 금액을 사면 한 사람이 사는 것임을 남이 알아챌 수 있습니다. 그래서 물어보는 시각을 매번 바꿉니다. 금액도 가끔 바꿔 보세요.`,countInUtc:`

지갑을 한 번 열기 전까지는 UTC로 셉니다. 그 뒤로는 계신 곳의 시간으로 셉니다.`,planDue:(e,t,n,o)=>`🗓️ <b>예약한 구매 시간입니다</b>
${ne(`${e.emoji} ${J(e)} ${V(t)}어치${o===void 0?"":`, 지금 가격 ${fe(o)} USDT`}`)}
${n}

승인하기 전에는 아무것도 사지 않습니다.`,planUntraded:e=>`🗓️ <b>예약한 구매 시간인데 지금은 살 수 없습니다</b>
${ne(e)}

지금은 AnomaPay에서 이 코인을 거래할 수 없습니다. 다음 예약 때 다시 물어보겠습니다.`,planMissed:(e,t)=>`🗓️ <b>예약한 구매를 놓쳤습니다</b>
${ne(e)}

아무것도 사지 않았습니다. ${t}에 물어봤어야 하는데 그러지 못했습니다. 다음 예약 때 다시 물어보겠습니다.`,planSkipped:"이번은 건너뜁니다. 다음 예약 때 다시 물어보겠습니다.",planGoing:"이 예약 구매는 이미 나갔습니다. 끝나면 여기로 알려 드립니다.",planDone:e=>`이 예약 구매는 이미 했습니다: ${e}. 다음 예약 때 다시 물어보겠습니다.`,planStopped:"예약을 지웠습니다. 다시 묻지 않습니다.",tooManyPlans:"예약은 10개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.",limit:e=>e===null?"제한 없음":V(e),settings:e=>`⚙️ <b>설정</b>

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

${At.ko}`)+`

계좌와 돈은 지갑에 그대로 있습니다. 다시 지켜보게 하려면 지갑 설정에서 켜세요.`,notWatching:e=>`<b>이제 이 계좌를 지켜보지 않습니다</b>

보기 전용 열쇠를 지웠습니다. 그래서 잔고를 읽거나 미리 알려 드릴 수 없습니다.${e?"":` ${At.ko}`}

이 열쇠는 바꿀 수 없습니다. 누가 전에 베껴 갔을 것 같으면 지갑 설정에서 새 계좌를 만들고 돈을 옮기세요. 저를 다시 켜는 것도 거기서 할 수 있습니다.`,profile:{short:"내 주소를 남기지 않는 BNB Chain 거래 봇. 기록에는 거래만 남고, 누가 했는지는 남지 않습니다. 비공식, 오픈소스.",about:`거래는 보여도, 누군지는 안 보입니다.

• AnomaPay 안에서 사고팔아서 공개 기록에 누가 했는지 남지 않습니다
• 돈을 움직이는 열쇠는 폰에만 있습니다. 봇은 볼 수만 있습니다
• 가격 알림, 예약 구매, 산 코인이 많이 내리거나 오를 때 먼저 말을 겁니다
• 가짜 돈으로 전부 해 볼 수 있습니다

비공식 오픈소스 프로젝트이며, Anoma, AnomaPay, Binance가 만든 것이 아닙니다.`,commands:{start:"메뉴",buy:"구매",sell:"판매",balance:"내가 가진 것",stranger:"남이 보는 것",alerts:"가격 알림",plans:"예약 구매",settings:"한도와 그 밖의 설정",practice:"가짜 돈으로 연습",language:"한국어 / English",help:"쓸 수 있는 말",forget:"봇이 아는 내 정보 지우기"},menuButton:"지갑"}},Ct={en:Pe,ko:Me};function ia({openly:e,coverTold:t,lang:n},o){if(e)return{text:ho(o),explains:!1};const s=!t&&js(o);return{text:s?`${o}

${Ct[n??"en"].covered}`:o,explains:s}}const ca=`abandon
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
`),Oo=e=>e.normalize("NFKC").toLowerCase().split(/[^\p{L}]+/u).filter(Boolean),Lo=new Set(ca);function St(e){const t=[...new Set(Oo(e))];return{words:t.length,known:t.filter(n=>Lo.has(n)).length}}const da=/(?<![\w/])(?:0x)?(?:[\da-f]\s?){63}[\da-f](?![\da-z])/i;function la(e){if(da.test(e))return"key";const{words:t,known:n}=St(e);if(t>=12&&n>=t*.8)return"words";let o=0;return Oo(e).some(s=>(o=Lo.has(s)?o+1:0)>=8)?"words":void 0}const ua=e=>e.split(/\s+/),Do=e=>new Map(e.flatMap(([t,n])=>ua(n).map(o=>[o,t]))),ha=Do([["buy","buy buying get getting grab purchase ape invest spend put throw"],["sell","sell selling dump unload liquidate close exit"],["swap","swap convert exchange trade turn switch"],["alert","alert alerts notify ping remind watch warn inform"],["price","price prices quote"],["deposit","deposit"],["withdraw","withdraw send transfer"],["plan","schedule scheduled recurring regularly regular auto automatic automatically dca"],["not","dont cannot not never"],["off","cancel stop delete remove undo abort clear off nevermind"],["if","if when once whenever after until till unless"],["up","up rise rises rising gain gains climb climbs jump jumps pump pumps increase increases"],["down","down drop drops dropping fall falls falling lose loses crash crashes dips dumps decrease decreases"],["above","above over exceed exceeds higher"],["below","below under beneath lower"],["hit","hit hits reach reaches reached touch touches gets becomes equals"],["limit","limit"],["to","to"],["by","by"],["at","at"],["all","all everything entire whole"],["except","but except keep keeping leave leaving"],["foreign","won krw eur euro euros gbp pound pounds jpy yen cny yuan € £ ¥ ₩"],["later","tomorrow tonight later soon next"],["oddtime","hour hours minute minutes day days week weeks month months year years weekday weekdays weekend weekends biweekly hourly yearly twice every each last"],["memes","meme memes memecoin memecoins"],["stocks","stock stocks equity equities"],["filler",`of for worth with into in my mine me the a an please pls plz on some and i i'd i'll i'm i've im want wanna would like can could may will do or you u we us our let's lets go goes going gonna
     ahead just now right away today immediately asap quickly quick fast hey hi hello yo ok okay yes yeah yep sure thanks thank thx bot sir this that it its it's is be are amount order
     place make do give gimme from using use via coin coins token tokens share shares usd usdt dollar dollars buck bucks $ current currently market holding holdings position have has hold own got more
     another again only exactly about around extra back value then rest bag bags stack balance wallet account funds money am`]]),Re="(?:해|해요|해줘|해줘요|해줘라|해주세요|해주십시오|해주라|해줄래|해줄래요|해주실래요|해주시겠어요|해라|하자|하고|하기|하라고|할게|할게요|할께|할래|할래요|할까|할까요|합니다|하겠습니다|하려고|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|좀|요)?",Be="(?:줘|줘요|줘라|주세요|주십시오|주라|주라고|줄래|줄래요|주실래요|주시겠어요|줄게|줄게요|주실|주면|주시면|주고|줄)",pa=/(?:으로|이랑|에서|까지|부터|을|를|은|는|이|가|도|만|로|의|에|랑|하고|과|와|나|요)$/u,ma=[[["buy"],new RegExp(`^(?:사(?:${Be}|자|자고|라|라고|봐|봐요|보자|볼게|볼래|볼까|요|죠|고|기|게|다|다줘|면|두자|둬|놔)?|살(?:래|래요|게|게요|께|께요|까|까요|거야|거예요|겁니다)?|삽니다|산다|사겠습니다|(?:매수|구매|구입)${Re}|담아${Be}?|담자|담을래)$`)],[["sell"],new RegExp(`^(?:팔(?:아(?:${Be}|라|라고|요|봐|버려|버리자|치워|치우자)?|자|래|래요|게|게요|께|고|기|다|면|까|까요|거야|거예요|겁니다|겠습니다)|팝니다|판다|(?:매도|판매|처분|청산|현금화)${Re}|던져|던지자)$`)],[["swap"],new RegExp(`^(?:바꿔${Be}?|바꾸(?:자|고|기)|바꿀(?:래|게|까)요?|(?:환전|교환|스왑)${Re})$`)],[["alert"],new RegExp(`^(?:알려(?:${Be}|라|요)?|(?:알림|알람)(?:을|이|도)?${Re}|울려${Be}?|말해${Be}?|얘기해${Be}?|연락${Re})$`)],[["price"],/^(?:가격|가격은|가격이|가격을|시세|시세는|시세가|시세를|얼마|얼마야|얼마예요|얼마에요|얼마인가요|얼마임|얼마니|얼마지|얼마죠|얼마나)$/],[["deposit"],new RegExp(`^(?:입금|충전)${Re}$`)],[["withdraw"],new RegExp(`^(?:(?:출금|인출|송금|전송)${Re}|보내(?:${Be}|기|자|고)?)$`)],[["line"],new RegExp(`^(?:(?:손절|익절|손절매|스탑로스)(?:선|가)?(?:을|를)?${Re})$`)],[["plan"],new RegExp(`^(?:정기|정기적으로|자동|자동으로|꾸준히|예약${Re})$`)],[["off"],new RegExp(`^(?:(?:취소|중지|중단|해제|삭제)${Re}|그만(?:해|둬|두자|하자|할래)?|지워${Be}?|지우(?:기|자)|꺼${Be}?|끄(?:기|자|고)|없애${Be}?|멈춰${Be}?|됐어|됐어요|관둬|관두자)$`)],[["not"],new RegExp(`^(?:안|안(?:돼|되|될|사|살|팔)[가-힣]*|ᄂ+|못|싫(?:어|어요|다|은데|은데요|습니다)|마|마라|마요|마세요|말자|말래|말아${Be}?|않(?:아|을래|을게|고)|(?:사|팔)지(?:마|마라|마요|마세요|말고|말자|말아|않아|않을래)?)$`)],[["up","if"],/^(?:오르면|오르거든|오를때|올라가면|올라오면|올랐을때|상승하면|상승시|뛰면)$/],[["up"],/^(?:오르|오를|오르거나|올라|올라갈|올라가거나|상승|상승할|급등)$/],[["above","if"],/^(?:넘으면|넘어가면|넘어서면|넘기면|넘을때|이상이면|이상되면|이상일때|초과하면|초과면|돌파하면|돌파시|뚫으면|뚫리면)$/],[["above"],/^(?:이상|이상으로|초과|위|위로|돌파|넘을|넘어|넘게|넘어갈)$/],[["down","if"],/^(?:내리면|내리거든|내릴때|내려가면|내려오면|떨어지면|떨어질때|떨어졌을때|하락하면|하락시|빠지면)$/],[["down"],/^(?:내리|내릴|내리거나|내려|내려갈|떨어|떨어질|떨어져|떨어지거나|하락|하락할|급락)$/],[["below","if"],/^(?:이하면|이하이면|이하로가면|이하일때|미만이면|미만일때|밑돌면|깨지면|깨면)$/],[["below"],/^(?:이하|이하로|미만|미만으로|아래|아래로|밑|밑으로)$/],[["hit","if"],/^(?:되면|되거든|될때|됐을때|가면|오면|닿으면|도달하면|도달시|찍으면|찍을때|이면|일때|뜨면)$/],[["hit"],/^(?:될|도달|도달할|찍을)$/],[["limit"],/^(?:지정가|지정가로)$/],[["if"],/^(?:만약|만약에|만일|때|때에|때마다|경우|경우에)$/],[["all"],/^(?:전부|전부다|다|전량|모두|모두다|몽땅|싹|싹다|전체|죄다)(?:를|을|요)?$/],[["except"],/^(?:남기고|남겨|남겨두고|남겨놓고|빼고|제외|제외하고|제외한|놔두고)$/],[["foreign"],/^(?:원|원어치|만원|만원어치|천원|유로|엔|위안|파운드)$/],[["later"],/^(?:내일|모레|글피|이따|이따가|나중|나중에|다음|다음주|다음주에|다음달|다음달에|다음에|곧)$/],[["oddtime"],/^(?:매시간|매시|격주|격일|격월|매년|평일|평일에|주말|주말에|마다|말일|월말|월초|시간|하루|일주일)$/],[["memes"],/^(?:밈|밈코인|밈코인을|밈코인도)$/],[["stocks"],/^(?:주식|주식을|주식도)$/],["filler",/^(?:어치(?:만|를|씩)?|씩|치|좀|조금|조금만|약간|살짝|코인|코인을|토큰|종목|지금|바로|당장|그냥|일단|오늘|제발|빨리|얼른|어서|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|해|해줘|해줘요|해주세요|해줄래|해줄래요|해라|하자|할게|할게요|할래|할래요|합니다|하고|하기|하는|싶어|싶다|싶어요|싶은데|싶은데요|싶습니다|줘|줘요|주세요|줄래|줄래요|주라|주실래요|내|제|내가|제가|나|나는|저|저는|나의|저의|네|넵|예|응|어|음|야|봇|봇아|저기|저기요|혹시|한번|한번만|한|번|만큼|정도|정도만|쯤|가진|가지고|가지고있는|있는|보유|보유한|보유중인|갖고|거|것|걸|그거|이거|걸로|으로|로|을|를|은|는|이|가|도|만|의|에|에서|주문|주문해|주문해줘|주문할게|넣어줘|거래|거래해줘|시장가|시장가로|현재가|현재가로|현재|안녕|안녕하세요|고마워|감사|감사합니다|고고|돈|불|설정|설정해|설정해줘|맞춰|맞춰줘|걸어|걸어줘|켜|켜줘|가격에|시세로|그리고|나머지|나머지는|남은|산|샀던|모은|들고|들고있는|이제|그럼|그러면|자|아|오|와|님|봇님|수|있나요|있어요|있어|있을까요|있니|있을까|좋겠다|좋겠어|좋겠어요|좋겠습니다|고맙겠습니다|감사하겠습니다|다시|또|다른|다른거|아무|아무거나|뭐|뭐든|돼|돼요|되나요|될까요|받아|받아요|나와|나와요|[\u110f\u1112\u1172\u116e\u110b\u1100]+)$/]],ba=Do([["am","§am 오전 오전에"],["pm","§pm 오후 오후에"],["morning","morning mornings 아침 아침에 아침마다"],["noon","noon midday 정오 정오에 점심 점심에"],["afternoon","afternoon afternoons"],["evening","evening evenings 저녁 저녁에 저녁마다"],["night","night nights 밤 밤에 밤마다"],["midnight","midnight 자정 자정에"],["dawn","새벽 새벽에"],["day","낮 낮에"]]),fa=[[/^(?:sun|sundays?|일요일.*|일욜)$/,0],[/^(?:mon|mondays?|월요일.*|월욜)$/,1],[/^(?:tues?|tuesdays?|화요일.*|화욜)$/,2],[/^(?:wed|wednesdays?|수요일.*|수욜)$/,3],[/^(?:thu|thurs?|thursdays?|목요일.*|목욜)$/,4],[/^(?:fri|fridays?|금요일.*|금욜)$/,5],[/^(?:sat|saturdays?|토요일.*|토욜)$/,6]],ya="(?:sun|mon|tue|wed|thu|fri|sat)[a-z]*",wa=[[/([a-z]{2,})\/usdt?\b/g,"$1"],[/(\d) ?\/ ?(day|week|month)\b/g,"$1 §$2 "],[/\$ (?=\d)/g,"$"],[/(\d) (?=(?:달러|달라|딸라|불|usdt|usd|dollars?|bucks?|tether|테더|%|퍼센트|프로|percent|pct|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|위안|파운드|shares?|coins?|tokens?|pieces?|units?)(?![a-z\d]))/g,"$1"],[/(\d) (?=\$(?![\p{L}\d]))/gu,"$1"],[/(\d) (?=(?:개|주|원)(?=\s|어치|씩|만|을|를|으로|$))/g,"$1"],[/(\d) (?=(?:만|천|백)\s?(?:원|달러|불))/g,"$1"],[/(s&p|\bsp|에스앤피) ?500(?=\s|[를을은는이가도]|$)/g,"s&p"],[/(nasdaq|나스닥) ?100(?=\s|[를을은는이가도]|$)/g,"$1"],[/([가-힣])(?=[+-]?\$?\d)/g,"$1 "],[/(\d) ?분의 ?(\d)/g,"$2/$1"],[/\bstop[ -]?loss(?:es)?\b|\btake[ -]?profits?\b/g," §line "],[/\bget rid of\b|\bcash out\b/g," sell "],[/\b(?:to|into|for|in) cash\b/g," to usdt "],[/현금으로/g," usdt로 "],[/\bonce(?= *$)/g," "],[/\bbuy the dip\b/g," buy "],[/\b(?:let me know|tell me|message me|text me)\b/g," alert "],[/\b(?:alert|notify|ping|remind|warn) me\b/g," alert "],[/\bnever ?mind\b/g," nevermind "],[/\bas soon as\b/g," once "],[/\bhow (?:much|many)\b/g," price "],[/\b(?:do|does|did|can|could|should|would|will) not\b/g," don't "],[/\bof all\b/g," of "],[/올인|풀매수|몰빵/g," 사 전부 "],[/(?<![\d:])(\d{1,2}):(\d{2})(?: ?([ap]m)(?![a-z]))?(?:에)?(?![a-z\d])/g," §t$1:$2 §$3 "],[/\bhalf past (\d{1,2})(?: ?([ap]m)\b)?/g," §t$1:30 §$2 "],[/(?<![\d:])(\d{1,2}) ?o'?clock(?: ?([ap]m)\b)?/g," §t$1:00 §$2 "],[/(?<![\d:])(\d{1,2}) ?([ap]m)(?![a-z])/g," §t$1:00 §$2 "],[/(?<![\d:])(\d{1,2}) ?시 ?(\d{1,2}) ?분(?: ?(?:정도|쯤))?(?:에는|에|마다)?/g," §t$1:$2 "],[/(?<![\d:])(\d{1,2}) ?시 ?반(?: ?쯤)?(?:에는|에|마다)?(?=\s|$)/g," §t$1:30 "],[/(?<![\d:])(\d{1,2}) ?시(?: ?(?:정각|쯤))?(?:에는|에|마다)?(?=\s|$)/g," §t$1:00 "],[/(?<!§)\b([ap]m) (?=§t)/g," §$1 "],[/\bonce (?=(?:a|per|every) (?:day|week|month)\b)/g," "],[/\b(?:every|each|a|per) ?day\b|\beveryday\b|\bdaily\b/g," §day "],[/\b(?:every|each) (?=(?:morning|evening|night)s?\b)/g," §day "],[/\b(?:every|each) weekdays?\b|\b(?:every|each) weekends?\b/g," §odd "],[/\b(?:every|each|a|per) week\b|\bweekly\b/g," §week "],[/\b(?:every|each|a|per) month\b|\bmonthly\b/g," §month "],[new RegExp(`\\b(?:every|each) (?=${ya}\\b)`,"g")," §week "],[/\b(?:on )?((?:sun|mon|tues|wednes|thurs|fri|satur)days)\b/g," §week $1 "],[/\b(?:\d+ times|\d+x|every other|every (?:\d+|two|three|few|second))\b/g," §odd "],[/하루(?= ?(?:한|1) ?번| ?\$?\d)/g," §day "],[/(?:(?:\d+|한|두|세|네|몇) ?(?:시간|분|초)|(?:[2-9]|\d{2,}|두|세|네|다섯|몇) ?(?:일|주일?|달|개월|년)) ?(?:마다|간격|에(?= ?(?:한|1) ?번))|(?:이틀|사흘|나흘|열흘|보름)(?:마다|에)?/g," §odd "],[/(?:1 ?주일?|일주일|주)마다|(?:1 ?주일?|일주일|한 ?주)에/g," §week "],[/1 ?일마다/g," §day "],[/(?:매일\s?){2}|매일(?:마다|에)?|날마다|하루마다|하루에/g," §day "],[/매주 ?[월화수목금토일]{2,}(?:에|마다)?(?=\s|$)/g," §odd "],[/매주 ([월화수목금토일])(?=\s|$)/g," §week $1요일 "],[/매주(?:에)?/g," §week "],[/매달(?:마다|에)?|매월(?:마다|에)?|(?:1 ?)?(?:달|개월)마다|(?:한|1) ?(?:달|개월)(?:마다|에)/g," §month "],[/([월화수목금토일]요일)마다/g," §week $1 "],[/(?<!\d)(?:한|1) ?번(?:씩|만)?(?=\s|$)/g," "],[/(?:두|세|네|\d+) ?번(?:씩|만)?(?=\s|$)|(?:주|월|일|하루에?) ?\d+ ?회/g," §odd "]];function ga(e){const t=e.normalize("NFKC").toLowerCase().replace(/[’‘`´]/g,"'").replace(/[−–—]/g,"-").replace(/\u2044/g,"/").replace(/^\s*\/(\w+)(?:@\w+)?/,"$1").replace(/(?<![\d.,])([1-9]\d{0,2}(?:,\d{3})+)(?![\d,])/g,a=>a.replace(/,/g,"")),n=/\d,\d/.test(t),o=t.replace(/\b([ap])\s?\.\s?m\b\.?/g,"$1m").replace(/(?<![\p{L}\d])\.(?=\d)/gu,"0.").replace(/@[a-z]\w*/g," ").replace(/@/g," at ").replace(/[^\p{L}\p{N}\s$%&'+\-.:/€£¥₩]/gu," ").replace(/(?<=\p{L})-(?=\$?\d)/gu," -").replace(/(?<!\d)[.:]|[.:](?!\d)|\/(?![\p{L}\d])|(?<![\p{L}\d])\/|[+-](?!\$?\d)|(?<=\d)-/gu," "),s=a=>a.replace(/\s+/g," ");return{text:s(wa.reduce((a,[r,i])=>s(a.replace(r,i)),s(` ${o} `))).trim(),broken:n}}const $a=[["cash","달러|달라|딸라|불|usdt|usd|dollars?|bucks?|tether|테더|\\$"],["percent","%|퍼센트|퍼|프로|percent|pct"],["foreign","(?:만|천|백)*원|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|엔|위안|파운드|€|£|¥|₩"],["count","개|주|k|m|shares?|coins?|tokens?|pieces?|units?|만(?:달러|불)?|천(?:달러|불)?|백(?:달러|불)?"]],ka=new RegExp(`^([+-]?)([$€£¥₩]?)([+-]?)(\\d+(?:\\.\\d+)?)(?:${$a.map(([,e])=>`(${e})`).join("|")})?(?:어치|치|짜리|정도|쯤|가량|만큼|씩|만)*(로|으로|까지|에|이|가|을|를|은|는|의)?만?(?:이?요|예요|이에요)?$`,"u");function va(e){const t=ka.exec(e);if(!t)return;const[,n,o,s,a,r,i,m,f,l]=t,E=n||s;if(m||/[€£¥₩]/.test(o))return[{is:"foreign",text:e}];if(f)return[{is:"count",text:e}];const L=l==="에"?[{is:"at",text:l}]:l&&/^(?:로|으로|까지|이|가)$/.test(l)?[{is:"to",text:l}]:[];return[{is:i?"percent":r||o?"cash":"number",n:a,sign:E},...L]}const Ln=/[가-힣]/;function xa(e){function t(a){const r=a.replace(/^[$#](?=\D)/,""),i=r.replace(pa,"");for(const m of[a,r,i,i.replace(/(?:코인|토큰|주식)$/u,"")]){const f=m?xs(e,m):void 0;if(f)return{is:"coin",token:f}}}function n(a){if(a==="§day"||a==="§week"||a==="§month")return[{is:"every",every:a.slice(1)}];if(a==="§")return[];if(a==="§odd")return[{is:"oddtime",text:""}];if(a==="§line")return[{is:"line",text:""}];const r=/^§t(\d+):(\d+)$/.exec(a);if(r)return[{is:"clock",hour:Number(r[1]),minute:Number(r[2])}];const i=t(a);if(i)return[i];const m=va(a);if(m)return m;const f=/^(\d)\/(\d)(?:만|씩|을|를)?$/.exec(a);if(f&&Number(f[1])>0&&Number(f[1])<Number(f[2]))return[{is:"part",n:Number(f[1])/Number(f[2])}];if(/^(?:half|절반|반절|반)(?:만|을|은|정도|만요|이요|요)?$/.test(a))return[{is:"part",n:.5}];if(a==="quarter")return[{is:"part",n:.25}];if(a==="third")return[{is:"part",n:1/3}];const l=/^(\d{1,2})(?:st|nd|rd|th|일|일에|일날)$/.exec(a);if(l)return[{is:"monthday",n:Number(l[1])}];const E=fa.find(([B])=>B.test(a));if(E)return[{is:"weekday",n:E[1]}];const L=ba.get(a);if(L)return[{is:"half",half:L}];if(/^[a-z]+n't$/.test(a))return[{is:"not",text:a}];const D=ha.get(a);if(D)return D==="filler"?[]:[{is:D,text:a}];const I=ma.find(([,B])=>B.test(a));if(I)return I[0]==="filler"?[]:I[0].map(B=>({is:B,text:a}))}function o(a,r){return r.has(a)||r.set(a,s(a,r)),r.get(a)}function s(a,r){const i=/^(\$?\d+(?:\.\d+)?)([a-z$][a-z\d$&]*)$/.exec(a)??/^([a-z]+)(\d+(?:\.\d+)?)$/.exec(a);if(i&&!Ln.test(a)){const m=[n(i[1]),n(i[2])];return m.every(f=>f?.some(l=>l.is==="coin"||l.is==="number"||l.is==="cash"))?m.flatMap(f=>f):void 0}if(!(!Ln.test(a)||a.length>24))for(let m=a.length-1;m>0;m--){const[f,l]=[a.slice(0,m),a.slice(m)];if(f.length===1&&!"다좀반금".includes(f))continue;const E=n(f);if(!E)continue;const D=(l.length>1||l==="사"&&E.some(I=>I.is==="coin"||I.is==="cash")?n(l):void 0)??o(l,r);if(D)return[...E,...D]}}return a=>{const{text:r,broken:i}=ga(a),m=r.split(" ").filter(Boolean),f=[],l=new Map;for(let E=0;E<m.length;){const L=[3,2].map(I=>({n:I,name:m.slice(E,E+I)})).filter(({n:I,name:B})=>B.length===I&&!B.some(q=>/^[§\d]/.test(q))).map(({n:I,name:B})=>({n:I,coin:t(B.join(" "))??t(B.join(""))})).find(({coin:I})=>I);if(L){f.push(L.coin),E+=L.n;continue}const D=m[E++];f.push(...n(D)??o(D,l)??[{is:"odd",text:D}])}return{parts:Pa(f),broken:i}}}function Aa(e,t){if(e===24&&!t)return 0;if(!(e>23))switch(t){case void 0:return e;case"am":case"dawn":return e>12?void 0:e%12;case"morning":return e>12?void 0:e;case"pm":case"afternoon":return e<12?e+12:e;case"noon":case"day":return e<10?e+12:e;case"evening":return e===12?void 0:e<12?e+12:e;case"night":return e===12?0:e>=6&&e<12?e+12:e;case"midnight":return e===12||e===0?0:void 0}}const Sa={morning:9,noon:12,evening:19,night:21,midnight:0},Ta=e=>e?.is==="at"?e.text:void 0;function Pa(e){const t=e.some(l=>l.is==="every"),n=e.map((l,E)=>t&&l.is==="number"&&(e[E-1]?.is==="at"||Ta(e[E+1])==="에")?{is:"clock",hour:Number(l.n),minute:0}:l),o=n.filter(l=>l.is==="clock"),s=[...new Set(n.flatMap(l=>l.is==="half"?[l.half]:[]))],a=n.filter(l=>l.is!=="clock"&&l.is!=="half");if(!o.length&&!s.length)return a;const[r]=o,i=s[0]&&Sa[s[0]],m=r?Aa(r.hour,s[0]):i,f=r?.minute??0;return o.length>1||s.length>1||m===void 0||f>59?[...a,{is:"oddtime",text:""}]:[...a,{is:"time",hour:m,minute:f}]}const Ma=[[/^(잔고|잔액|내\s*잔고|내\s*계좌|지갑|손익|수익률?|(\S+\s+)?얼마나?\s*(있|남|벌|잃|가지고|갖고)\S*|(내\s*)?(손익|수익)(은|이)?\s*얼마\S*|(my\s+)?(balance|portfolio|holdings|wallet|profit|pnl)|what\s+do\s+i\s+have|(how\s+(much|many)|what)\b.*\bi\s+(have|own|hold))$/,"balance"],[/^(남(이|들이)\s*보는\s*(것|거|걸|나|내\s*모습)|남에게\s*보이는\s*(것|거)|남(의|들)\s*눈(으로\s*보기)?|남|누가\s*(봐|볼|보)\S*(\s*수\s*있\S*)?|who can see\b.*|(the\s+)?stranger|strangers?('s)?\s*view|others(\s+see)?|what\s*(do\s*)?(others|strangers)\s*see(\s+of\s+me)?|eye)$/,"eye"],[/^(입금|충전|입금\s*주소|돈\s*넣기|deposit(\s+address)?|add\s*(money|funds)|top\s*up)$/,"deposit"],[/^(출금|인출|송금|보내기|돈\s*빼기|withdraw(al)?|send|send\s*out|send\s*money)$/,"withdraw"],[/^(규칙|한도|내\s*한도|설정|rules|(my\s+)?limits|settings)$/,"rules"],[/^(알림|알람|가격\s*알림|(my\s+)?alerts?|price\s*alerts?)$/,"alerts"],[/^(예약|(예약|정기|자동)\s*(매수|구매)|(my\s+)?plans?|schedules?|scheduled\s*buys?)$/,"plans"],[/^(목록|코인|종목|토큰|주식|(뭐|뭘|무엇을)\s*(살\s*수\s*있(어|나|어요|나요)|사지|살까|사야\s*\S+)|((코인|종목)\s*)?추천\S*|가격|시세|tokens|coins|stocks|list|prices?|what\s+(can|should)\s+i\s+(buy|trade)|recommend.*)$/,"tokens"],[/^(도움말|도움|도와\s*줘|사용법|어떻게\s*(써|쓰|사용|하)\S*|뭐\s*할\s*수\s*있\S*|help(\s+me)?|commands|how\s+do(es)?\s+(this|it|you)\s+work|what\s+can\s+(you|i)\s+do)$/,"help"],[/^(메뉴|시작|처음|안녕|안녕하세요|menu|start|hi|hello|hey|gm)$/,"menu"],[/^(연습\s*(그만|끝|끝내기|종료|나가기)(\s*할래|\s*해줘)?|(leave|stop|end|quit|exit)\s+(the\s+)?(practice|demo))$/,"leave"],[/^(연습(\s*모드)?(\s*(할래|할게|시작|해볼래|하고\s*싶어)\S*)?|(start\s+)?(the\s+)?(practice|demo)(\s+mode)?|try)$/,"practice"],[/^(언어(\s*(변경|바꾸기|바꿔\s*줘))?|(한국어|영어|한글)(로)?(\s*(해\s*줘|바꿔\s*줘|변경|말해\s*줘|할래))?|(change\s+)?(the\s+)?language|(switch\s+to\s+|in\s+)?(english|korean))$/,"language"],[/^(탈퇴|내?\s*(정보|기록|데이터)\s*(모두|전부|다)?\s*(지우기|지워\s*줘?|삭제)|forget(\s*me)?|delete\s*(my\s*)?(data|account|everything))$/,"forget"],[/^(고마워요?|감사합니다|감사해요|감사|수고(했어요?|하셨습니다)?|thanks?(\s+you)?(\s+(so|very)\s+much)?|thx|ty)$/,"thanks"]],Ba=/^(?:please\s+)?(?:show|open|see|check)\s+(?:me\s+)?(?:my\s+|the\s+)?|\s*(?:좀\s*)?(?:보여\s*줘|보여\s*주세요|알려\s*줘|알려\s*주세요|열어\s*줘|확인|볼래|please)$/g,Ea=/자동\s*(매매|거래)|알아서\s*(사|팔|매매|거래|투자)|\b(auto|copy)[- ]?trad(e|es|ing)\b|\b(trade|invest) for me\b/,Na=/^(아니|아니요?|아뇨|안\s*해|안\s*할래|싫어|no|nope|nah)$/,Ca=16,Ae=(e,t)=>({kind:"unknown",reason:e,...t&&{word:t}});function Ia(e){const t=e.trim().toLowerCase().replace(/^\/(\w+)(@\w+)?/,"$1").replace(/[!?.~\s]+$/,"").replace(/\s+/g," ");if(e.trim()==="?")return{kind:"help"};if(Na.test(t))return{kind:"cancel"};if(Ea.test(t))return Ae("alone");for(const n of[t,t.replace(Ba,"").trim()])for(const[o,s]of Ma)if(o.test(n))return{kind:s}}const Rt=new WeakMap;function Dn(e,t,n){const o=Ia(t);if(o)return o;if(t.length>300)return Ae("unclear");Rt.has(e)||Rt.set(e,xa(e));const{parts:s,broken:a}=Rt.get(e)(t),r=(...y)=>s.some(P=>y.includes(P.is)),i=y=>s.filter(P=>P.is===y),m=i("coin").map(y=>y.token),f=[...new Set(m)].filter(y=>y.symbol!==oe),l=i("odd").map(y=>y.text),E=y=>[...new Set(i(y).map(P=>Number(P.n)))],L=r("buy","sell","swap"),D=r("every"),[I]=[["if"],["up","down","above","below","hit"],["at"]].map(y=>s.findIndex((P,F)=>y.includes(P.is)&&(P.is!=="at"||B(F)))).filter(y=>y>=0);function B(y){const P=s[q(y)?y-1:y+1];return P?.is==="cash"||P?.is==="number"}function q(y){const P=s[y];return"text"in P&&/[가-힣]/.test(P.text)}const Q=I!==void 0||r("limit");if(a&&(L||D||r("alert")||n))return Ae("no-amount");if(r("off")||r("not")&&(L||f.length>0))return r("alert")?{kind:"alerts"}:D||r("plan")?{kind:"plans"}:f.length>1?Ae("one-at-a-time"):{kind:"cancel",...f[0]&&{token:f[0]}};if(r("line"))return{kind:"rules"};if(f.length>1&&(L||D||r("alert"))||r("buy")&&r("sell")||L&&r("deposit","withdraw"))return Ae("one-at-a-time");if(r("foreign")&&(L||D||r("alert")||f.length>0||n))return Ae("only-usdt");const ae=s.some(y=>"sign"in y&&y.sign==="-"),z=y=>{const P=f[0]??(l.length?void 0:y);return P?P.swapProviders.length?{token:P}:{no:Ae("not-tradable",P.symbol)}:l.length?{no:Ae("no-token",l.reduce((F,j)=>j.length>F.length?j:F))}:r("swap")||!m.length?{}:{no:Ae("cash-token")}},te=()=>{const[y,P]=[E("cash"),E("number")],F=y.length===1?y[0]:y.length===0&&P.length===1&&(P[0]>=1||n&&!L)?P[0]:void 0,j=i(y.length?"cash":"number")[0]?.n;return!F||j.length>Ca||ae||r("percent","part","all","except","count")?{sure:!1}:{spend:j,sure:y.length+P.length===1}},v=()=>{const y=[...new Set([...E("percent").map(P=>P/100),...i("part").map(P=>P.n),...n?.purpose==="sell"&&!L?E("number").map(P=>P/100):[]])];if(!(ae||r("cash","count")||r("number")&&(L||n?.purpose!=="sell")))return r("except")?y.length===1&&y[0]>0&&y[0]<1?1-y[0]:void 0:r("all")?y.every(P=>P===1)?1:void 0:y.length===1&&y[0]>0&&y[0]<=1?y[0]:void 0},b=(y,P)=>l.length||!P?{kind:"unsure",guess:y,odd:l}:y;function k(y){const{spend:P=L?void 0:y?.spend,sure:F}=te(),{token:j,no:Z}=z(y?.token);return Z&&!(P&&Z.kind==="unknown"&&Z.reason==="cash-token")?Z:j?P?b({kind:"buy",token:j,spend:P},F||y?.spend===P):{kind:"pick",purpose:"buy",token:j}:{kind:"pick",purpose:"buy",...P&&{spend:P},...r("memes")?{shelf:"meme"}:r("stocks")?{shelf:"stock"}:{}}}function A(y){const P=v()??(L?void 0:y?.fraction);if(r("except")&&!r("percent","part","cash","number","count"))return Ae("one-at-a-time");const{token:F,no:j}=z(y?.token);return j||(!F||!P?{kind:"pick",purpose:"sell",...F&&{token:F},...P&&{fraction:P}}:b({kind:"sell",token:F,fraction:P},!0))}function $(){if(!r("swap"))return r("sell")?"sell":"buy";const y=s.filter(P=>P.is==="coin"||P.is==="cash").at(-1);return y&&m.length+i("cash").length>1&&(y.is==="cash"||y.is==="coin"&&y.token.symbol===oe)?"sell":"buy"}function p(y){const[P,F,j,Z]=[new Set(i("every").map(be=>be.every)),new Set(i("weekday").map(be=>be.n)),new Set(i("monthday").map(be=>be.n)),i("time")],[M]=P;if(!(P.size<=1&&F.size<=(M==="week"?1:0)&&j.size<=(M==="month"?1:0)&&[...j].every(be=>be>=1&&be<=28)&&(M||!Z.length))||Q||r("sell","later","oddtime"))return Ae("time");const K=M?{every:M,hour:Z[0]?.hour??9,minute:Z[0]?.minute??0,...M==="week"&&{weekday:[...F][0]??1},...M==="month"&&{monthday:[...j][0]??1}}:y?.time,{token:se,no:pe}=z(y?.token);if(pe)return pe;const $e=te(),ge=$e.spend??y?.spend;return!se||!ge||!K?{kind:"pick",purpose:"plan",...se&&{token:se},...ge&&{spend:ge},...K&&{time:K}}:b({kind:"plan",token:se,spend:ge,time:K},$e.sure||$e.spend===void 0)}function g(y){const{token:P,no:F}=z(y?.token);if(F)return{missing:F};const j={missing:{kind:"pick",purpose:"alert",...P&&{token:P}}};if(!P)return j;const Z=s.flatMap((be,je)=>be.is==="cash"||be.is==="number"||be.is==="percent"?[{...be,i:je}]:[]),M=I===void 0||!L?Z:q(I)?Z.filter(be=>be.i<I).slice(-1):Z.filter(be=>be.i>I).slice(0,1),_=r("down","below")||M[0]?.sign==="-",K=r("up","above")||M[0]?.sign==="+",se=Number(M[0]?.n);if(M.length!==1||!(se>0)||K&&_)return j;const pe=_?"below":K?"above":void 0,$e=l.length?{odd:l}:{};if(M[0].is==="percent")return pe&&!(_&&se>=100)?{token:P,pct:se,when:pe,...$e}:j;const ge=(r("by")||M[0].sign!==""||r("up","down"))&&!r("above","below","hit","to","at");return{token:P,price:se,...pe&&{when:pe},...ge&&{move:ge},...$e}}const x=y=>{const{missing:P,...F}=g(y);return P??{kind:"alert",...F}};if(D&&r("alert")&&!L)return Ae("time");const C=r("cash","number","percent");if(D)return p(n?.purpose==="plan"&&!L?n:void 0);if(r("alert")&&!(L&&Q))return L&&C?Ae("one-at-a-time"):!f.length&&!l.length&&!C?{kind:"pick",purpose:"alert"}:r("price")&&!Q&&!C?k():x();if((L||f.length>0&&C)&&r("later","time","oddtime","weekday","monthday")||L&&r("at")&&s[0].is==="at"&&Number(s[1].n)<=24)return Ae("time");if(L&&Q){const y=x();return y.kind==="alert"?{...y,kind:"when",side:$()}:y.kind==="unknown"&&y.reason!=="no-token"?y:Ae("alone")}if(r("plan"))return p();if(L)return $()==="sell"?A():k();if(r("deposit"))return{kind:"deposit"};if(r("withdraw"))return{kind:"withdraw"};const O=f.length>0||r("cash","number","percent","part","all","memes","stocks","count")||n?.purpose==="plan"&&r("time","weekday","monthday");if(n&&O&&f.length<=1)return{buy:k,sell:A,plan:p,alert:x}[n.purpose](n);if(f.length===1){if(Q&&C)return x();if(r("cash","number")){const y=k();return y.kind==="buy"?{kind:"unsure",guess:y,odd:l}:y}if(!l.length||r("price"))return k()}return!l.length&&!f.length&&r("memes","stocks","cash")?k():Ae("unclear")}function Oa(e){return/^ko\b/i.test(e??"")?"ko":"en"}const Un=e=>e==="ko"?"Asia/Seoul":"UTC",La=36e5,jn=e=>e.nextAt+(e.late??0),Da=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];function Ua(e){try{return new Intl.DateTimeFormat("en-US",{timeZone:e}),!0}catch{return!1}}function It(e,t){const n=new Intl.DateTimeFormat("en-US",{timeZone:e,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",weekday:"short"}).formatToParts(t),o=s=>n.find(a=>a.type===s).value;return{year:+o("year"),month:+o("month"),day:+o("day"),hour:+o("hour"),minute:+o("minute"),weekday:Da.indexOf(o("weekday"))}}function ja(e,t){const n=It(e,t);return`${n.year}-${String(n.month).padStart(2,"0")}-${String(n.day).padStart(2,"0")}`}function Uo(e,t,n,o,s,a){const r=Date.UTC(t,n-1,o,s,a),i=f=>{const l=It(e,f);return r-Date.UTC(l.year,l.month-1,l.day,l.hour,l.minute)};let m=r;for(let f=0;f<2;f++)m+=i(m);return m+Math.max(0,i(m))}function Wa(e,t){const{year:n,month:o,day:s}=It(e,t);return Uo(e,n,o,s,0,0)}function jo(e,t,n){const o=It(t,n);for(let s=0;s<=62;s++){const a=new Date(Date.UTC(o.year,o.month-1,o.day+s));if(e.every==="week"&&a.getUTCDay()!==(e.weekday??1)||e.every==="month"&&a.getUTCDate()!==(e.monthday??1))continue;const r=Uo(t,a.getUTCFullYear(),a.getUTCMonth()+1,a.getUTCDate(),e.hour,e.minute);if(r>n)return r}throw new Error("no due date found")}function Fa(e,t){return e.flatMap(n=>{if(n.hit!==void 0)return[{alert:n,price:n.hit}];const o=t(n.symbol);return o===void 0?[]:(n.when==="above"?o>=n.price:o<=n.price)?[{alert:n,price:o}]:[]})}const Ra={maxPerTrade:100,maxPerDay:300,stopLossPct:10,takeProfitPct:50},sn={maxPerTrade:[30,50,100,300],maxPerDay:[100,300,500,1e3],stopLossPct:[5,10,20,30],takeProfitPct:[20,50,100,200]},Ha=(e,t)=>Object.hasOwn(sn,e)&&(t===null||typeof t=="number"&&t>0&&(e==="stopLossPct"?t<100:t<=1e6));function Wn(e,t,n){const o=(s,a)=>a!==null&&s-a>.001;if(o(t,e.maxPerTrade))return{rule:"maxPerTrade",limit:e.maxPerTrade};if(o(n+t,e.maxPerDay))return{rule:"maxPerDay",limit:e.maxPerDay}}function Ya(e,t,n){const o=[];for(const s of t){const a=n(s.symbol);if(a===void 0||s.amount<=0||s.cost<=0)continue;const r=s.amount*a,i=(r/s.cost-1)*100,m={symbol:s.symbol,cost:s.cost,value:r,changePct:i};e.stopLossPct!==null&&!s.alerted&&i<=-e.stopLossPct?o.push({line:"stop",...m}):e.takeProfitPct!==null&&!s.cheered&&i>=e.takeProfitPct&&o.push({line:"profit",...m})}return o}function qa(e,t,n){return t.flatMap(o=>{const s=n(o.symbol);if(s===void 0||o.cost<=0)return[];const a=(o.amount*s/o.cost-1)*100;return o.alerted&&a>-(e.stopLossPct??0)/2?[{symbol:o.symbol,line:"stop"}]:o.cheered&&a<(e.takeProfitPct??0)/2?[{symbol:o.symbol,line:"profit"}]:[]})}function ut(e,t){const n=e.filter(a=>a.symbol!==t.symbol),o=e.find(a=>a.symbol===t.symbol)??{symbol:t.symbol,amount:0,cost:0};if(t.side==="buy")return[...n,{symbol:t.symbol,amount:o.amount+t.amount,cost:o.cost+t.cash,alerted:!1,cheered:!1}];const s=Math.max(0,o.amount-t.amount);return s<=o.amount*1e-9?n:[...n,{...o,amount:s,cost:o.cost*(s/o.amount)}]}function Wo(e){let t=[];for(const n of e)if(n.kind==="trade"&&n.paid&&n.got){const o=ot(n)==="buy",[s,a]=o?[n.got,n.paid]:[n.paid,n.got];t=ut(t,{side:o?"buy":"sell",symbol:s.symbol,amount:s.amount,cash:a.amount})}else n.kind==="in"&&n.got&&n.got.symbol!==oe?t=ut(t,{side:"buy",symbol:n.got.symbol,amount:n.got.amount,cash:NaN}):n.kind==="out"&&n.paid&&n.paid.symbol!==oe&&(t=ut(t,{side:"sell",symbol:n.paid.symbol,amount:n.paid.amount,cash:0}));return t.filter(n=>n.cost>0)}function za(e,t){const n=Wo(e).find(o=>o.symbol===t.symbol);return n&&t.amount<=n.amount*(1+1e-6)?n.cost*Math.min(1,t.amount/n.amount):void 0}const Fn=(e,t)=>Math.abs(e-t)<=Math.max(Math.abs(e),Math.abs(t))*1e-6;function _a(e,t,n,o){const s=new Map(Wo(n).map(a=>[a.symbol,a]));return Object.entries(t).flatMap(([a,r])=>{if(a===oe||!(r>0))return[];const i=e.find(D=>D.symbol===a),m=s.get(a),f=i?.amount??0,l=r>f&&!Fn(r,f),E=o(a),L=l?E===void 0||i?.cost===0?0:(i?.cost??0)+(r-f)*E:(i?.cost??0)*Math.min(1,r/f);return[{symbol:a,amount:r,cost:m&&Fn(m.amount,r)?m.cost:L,alerted:!l&&i?.alerted===!0,cheered:!l&&i?.cheered===!0}]})}const an=6e4,Ka=864e5,Ga={handed:10*6e4,going:10*6e4,unknown:30*6e4,done:30*6e4},Va={handed:[],going:["handed","lost"],unknown:["handed","going"],done:["handed","going","unknown","lost","failed"],failed:["handed","going","unknown"]},Qa={handed:"handed",going:"sent",unknown:"unknown",lost:"failed",failed:"failed",done:"filled",seen:"filled"},Ht=({paid:e,leaves:t})=>e&&{symbol:e.symbol,amount:t??e.amount},Xa=(e,t)=>e?.symbol===t?.symbol&&Math.abs((e?.amount??0)-(t?.amount??0))<=(e?.amount??0)*1e-4,gt=(e,t)=>({kind:e.paid?e.got?"trade":"out":"in",at:t?.at??e.at,paid:e.paid,got:t?.got&&!(e.got&&rt(t.got.symbol))?t.got:e.got,hash:e.hash,...e.unasked&&e.paid?{withFee:!0}:{},...e.open!==void 0?{open:e.open}:!e.paid&&!e.unasked?{open:!0}:{}}),Xe=e=>wt([...e.trail??[],...(e.going??[]).filter(t=>t.state==="done").map(t=>gt(t))]);function Za({chain:e,clock:t,countBuy:n,store:o}){const s=(v,b)=>!!v&&!!b&&rt(v.symbol)&&!e.tokens.some(k=>k.symbol===b.symbol),a=(v,b)=>Xa(v,b)||s(v,b),r=(v,b)=>v.hash&&b.hash?v.hash===b.hash:v.at>=b.at-an&&v.at<=b.at+Ka&&a(v.paid,Ht(b))&&a(v.got,b.got),i=v=>v==="done"||v==="seen",m=v=>v===void 0||v==="lost"||v==="failed"?0:1;function f(v,b,k,A){b.paid&&b.got&&(b.paid.symbol===oe&&n(v,(m(k)-m(A))*b.paid.amount,b.at),i(k)!==i(A)&&o.count("trades",i(k)?1:-1)),b.state=k,b.since=t(),v.going?.includes(b)||(v.going=[...v.going??[],b].slice(-20)),b.order&&o.updateOrder(b.order,$=>{$.status=Qa[k],b.hash&&($.txHash=b.hash)})}function l(v,b,k){b.hash=k.hash,f(v,b,"seen",v.going?.includes(b)?b.state:void 0);const A=gt(b,k);return v.trail=wt([...(v.trail??[]).filter($=>$.hash!==k.hash),A]),A}function E(v,b){const k=v.trail?.find(A=>A.hash===b.hash);return k&&{...k,paid:Ht(b)}}function L(v,b,k,A,$){b.unasked?(f(v,b,"failed","seen"),v.going=v.going?.filter(p=>p!==b)):(f(v,b,k,"seen"),b.hash=void 0,b.missed=A.missed),l(v,A,$)}function D(v,{state:b,...k}){const A=v.going?.find(y=>y.id===k.id);if(A?.state==="seen"&&b==="failed")return I(v,A);if(A&&!Va[b].includes(A.state))return;const $=Object.fromEntries(Object.entries(k).filter(([,y])=>y!==void 0)),p=A?.state,g=Object.assign(A??{since:0,state:b},$,A&&{at:A.at}),x=g.hash?v.trail?.find(y=>y.hash===g.hash):void 0,C=y=>y.unasked&&!A&&b!=="handed"&&b!=="failed"&&r(gt(y),g),O=v.going?.find(y=>y!==g&&(x?y.hash===g.hash:C(y)));if(!(x&&!O))return o.update(v.id,y=>{O?L(y,O,"unknown",g,E(y,O)??gt(O)):f(y,g,b,p)}),O?void 0:p??"new"}function I(v,b){const k=E(v,b),A=k&&q(v,k);if(!(!A||A.state==="failed"))return o.update(v.id,$=>L($,b,"failed",A,k)),"seen"}function B(v,b){const k=v.going?.find(A=>A.id===b&&A.state==="handed");if(k)return o.update(v.id,A=>{f(A,k,"failed","handed"),A.going=A.going?.filter($=>$!==k)}),k}function q(v,b){const k=A=>A.hash?2:A.state==="failed"?0:1;return(v.going??[]).filter(A=>A.state!=="seen"&&r(b,A)).sort((A,$)=>k(A)-k($)).at(-1)}const Q=(v,b)=>To(v.trail??[],b).some(k=>!k.paid&&(v.going??[]).some(A=>A.paid&&r({...k,paid:Ht(A)},A)));function ae(v,b,k){const A=k?.state;let $=b;return o.update(v.id,p=>{p.going=p.going?.filter(g=>!(g.unasked&&g.hash===b.hash)),$=l(p,k??{id:b.hash??String(b.at),at:b.at,paid:b.paid,got:b.got,unasked:!0,state:"seen",since:0},b)}),{from:A,step:$}}function z(v){const b=(v.going??[]).flatMap(A=>{const $=Ga[A.state];return $!==void 0&&t()-A.since>$?[{g:A,from:A.state,minutes:$/6e4}]:[]});if(!b.length)return[];const k=b.filter(({g:A,from:$})=>$!=="done"&&!A.missed);return o.update(v.id,A=>{for(const{g:$,from:p}of b)f(A,$,"lost",p);for(const{g:$}of k)$.missed=!0}),k}return{hear:D,drop:B,announced:q,halfShown:Q,see:ae,giveUp:z,movingIn:v=>(v.going??[]).some(b=>!b.paid&&(["handed","going","unknown"].includes(b.state)||t()-b.since<an))}}const Ja=15e3,er=2*6e4;function tr(e,{done:t,receiptButtons:n},o){const{clock:s,coin:a,hasAccount:r,pricesOf:i,screen:m,some:f,store:l,words:E}=e,L=v=>[{text:E(v).b.menu,data:`${Oe}menu`}];function D(v,b,k,A,$){const p=E(v),[g,x]=[b.paid,b.got];if(b.kind==="in"){const y=v.positions.some(P=>P.symbol===x.symbol&&P.cost>0);return x.symbol!==oe?{text:p.arrivedCoin(f(v,x),rt(x.symbol)?"nothing":y?"price":"name"),buttons:[L(v)],quiet:!0}:{text:p.arrived(x.amount,v.cash,A,k),buttons:[[{text:p.b.waitCrowd,data:`${Oe}wait`,style:"primary"}],[{text:p.b.buy,data:`${Oe}buy`}]]}}const C=m("");if(b.kind==="out")return k?{text:p.sentOut(f(v,g),b.open===!0),buttons:[L(v)],quiet:!0}:{text:p.leftUnasked(f(v,g)),buttons:[...C?[[{text:p.b.wallet,webApp:C,style:"primary"}]]:[],[{text:p.b.wasMe,data:`${Oe}wasme`}]],quiet:!1};const O=ot(b);return O==="sell"&&x.symbol!==oe?{text:p.swapped({paid:f(v,g),got:f(v,x)}),buttons:n(v,b.hash,!0),quiet:!1}:t(v,O,(O==="buy"?x:g).symbol,g.amount,x.amount,{first:A,hash:b.hash,cost:za($,g),elsewhere:!k})}function I(v,b){const k=E(v).step;return b.paid?b.got?b.paid.symbol===oe?k.buying(a(v,b.got.symbol)):k.selling(a(v,b.paid.symbol)):k.sending(f(v,b.paid)):k.adding(f(v,b.got))}const B=(v,b)=>v?.order&&b==="handed"?{replaces:v.order}:{};function q(v,b){const k=o.announced(v,b),A=s()-b.at;return k?{g:k,wait:(k.state==="handed"||k.state==="going")&&!k.order&&b.kind!=="in"&&A<Ja}:{wait:A<er&&!(b.kind==="in"&&!l.awaits(v.id))}}function Q(v,b){const k=To(v.trail??[],b),A=k.filter($=>$.at<v.account.createdAt-an&&!o.announced(v,$));return A.length&&l.update(v.id,$=>$.trail=wt([...$.trail??[],...A])),k.filter($=>!A.includes($)).flatMap($=>{const{g:p,wait:g}=q(v,$);if(g)return[];const x=Xe(v),C=$.kind==="in"?!x.some(P=>P.kind==="in"):!it(x),{from:O,step:y}=o.see(v,$,p);return p&&$.kind==="in"&&l.update(v.id,P=>P.waitingTold=void 0),O==="done"&&$.kind!=="in"?[]:[{...D(v,y,p!==void 0,C,b.slice(0,b.indexOf($))),...B(p,O),happened:$.at}]})}async function ae(v,b,k){const A=l.has(v)?l.user(v):void 0;if(!A||!r(A))return[];const $=A.account.payAddress,p=(F,j)=>F.positions.find(Z=>Z.symbol===j)?.amount??0,g=await i(Object.keys(b).filter(F=>F!==oe&&b[F]>p(A,F)));if(!l.has(v))return[];const x=l.user(v);if(!r(x)||x.account.payAddress!==$)return[];const C=b[oe]??0,O=_a(x.positions,b,k,F=>g[F]);(x.syncedAt===void 0||x.cash!==C||JSON.stringify(x.positions)!==JSON.stringify(O))&&l.update(v,F=>Object.assign(F,{cash:C,positions:O})),x.syncedAt=s();const y=E(x),P=Q(x,k);for(const{g:F,from:j,minutes:Z}of o.giveUp(x))P.push({text:y.lost(I(x,F),Z),buttons:[[{text:y.b.balance,data:`${Oe}bal`},...L(x)]],...B(F,j)});return P}function z(v,b){if(!l.has(v))return[];const k=l.user(v);if(!r(k)||o.movingIn(k))return[];const[A,$]=[b.toFixed(4),k.account.depositAddress];if(k.waitingTold===A)return[];const p=()=>void l.update(v,C=>{C.account?.depositAddress===$&&(C.waitingTold=A)});if(b<.01)return p(),[];const g=E(k),x=m("?screen=deposit");return[{userId:v,about:"deposit",told:p,reply:{text:g.waiting(b),buttons:x?[[{text:g.b.moveIn,webApp:x,style:"success"}]]:void 0}}]}return{onBalances:ae,onDepositWaiting:z,lacks:(v,b)=>o.halfShown(l.user(v),b)}}const Yt=100,Fo=.026,nr=7*864e5;function or(e){return Ro({cash:0,positions:[],trail:[]},e-nr)}function Ro(e,t){return{...e,cash:e.cash+Yt,given:(e.given??0)+Yt,trail:fn(e.trail,{kind:"in",at:t,got:{symbol:oe,amount:Yt}})}}const Ho=(e,t)=>t===oe?e.cash:e.positions.find(n=>n.symbol===t)?.amount??0,Yo=e=>Fo/e;function qo(e,t,n){if(!(t>0)||!(n>=0)||t>e*(1+1e-9))throw new Error("not-enough");const o=Math.min(t,e-n);if(!(o>0))throw new Error("not-enough");return o}function Rn(e,t,n,o,s,a){const r=t==="buy"?oe:n,i=Yo(t==="buy"?1:s),m=qo(Ho(e,r),o,i),f=t==="buy"?m/s:m*s,l=m+i,E=t==="sell"?e.positions.find(L=>L.symbol===n):void 0;return{paid:m,received:f,book:{...e,cash:t==="buy"?Math.max(0,e.cash-l):e.cash+f,positions:ut(e.positions,t==="buy"?{side:t,symbol:n,amount:f,cash:l}:{side:t,symbol:n,amount:l,cash:f}),trail:fn(e.trail,{kind:"trade",at:a,paid:{symbol:r,amount:m},got:{symbol:t==="buy"?n:oe,amount:f},...E&&{cost:E.cost*Math.min(1,l/E.amount)}})}}}function sr(e,t,n,o,s,a=1){const r=Yo(a),i=qo(Ho(e,t),n,r),m=i+r;return{...e,cash:t===oe?Math.max(0,e.cash-m):e.cash,positions:t===oe?e.positions:ut(e.positions,{side:"sell",symbol:t,amount:m,cash:0}),trail:fn(e.trail,{kind:"out",at:s,paid:{symbol:t,amount:i},open:o})}}const ar={account:void 0,cash:0,trail:void 0,syncedAt:void 0,extent:void 0,waitingTold:void 0,going:void 0,waitForCrowd:void 0,unsaid:void 0},rr=50,ir=7*864e5;class cr{data={users:{},orders:{}};leaving=[];save(){}erase(){return!0}meet(t){const n=this.user(t);return this.has(t)||(this.data.users[String(t)]=n,this.save()),n}user(t){return this.has(t)?this.data.users[String(t)]:{id:t,rules:{...Ra},cash:0,positions:[],spent:[]}}update(t,n){const o=this.user(t);return n(o),this.has(t)&&this.save(),o}has(t){return Object.hasOwn(this.data.users,String(t))}whenLeaving(t){this.leaving.push(t)}remove(t){delete this.data.users[String(t)];for(const n of Object.values(this.data.orders))n.userId===t&&delete this.data.orders[n.id];for(const n of this.leaving)n(t);return this.erase()}dropAccount(t){for(const n of Object.values(this.data.orders))n.userId===t&&!n.practice&&delete this.data.orders[n.id];return Object.assign(this.user(t),ar,{positions:[]}),this.erase()}users(){return Object.values(this.data.users)}putOrder(t){if(!this.has(t.userId))return;this.data.orders[t.id]=t;const n=Object.values(this.data.orders).filter(o=>o.userId===t.userId).sort((o,s)=>s.createdAt-o.createdAt);for(const{id:o}of n.slice(rr))delete this.data.orders[o];this.save()}dropOldOrders(t){const n=Object.values(this.data.orders).filter(o=>t-o.createdAt>ir);if(n.length){for(const{id:o}of n)delete this.data.orders[o];this.save()}}order(t){return Object.hasOwn(this.data.orders,t)?this.data.orders[t]:void 0}count(t,n=1){this.data.counts={...this.data.counts,[t]:this.counted(t)+n}}counted(t){return this.data.counts?.[t]??0}get settings(){return this.data.settings}keepSettings(t){this.data.settings=t,this.save()}awaits(t){return(this.user(t).going??[]).some(n=>n.state==="handed"||n.state==="going"||n.state==="unknown")}pending(t){return Object.values(this.data.orders).filter(n=>n.userId===t&&n.status==="pending")}updateOrder(t,n){const o=this.order(t);if(o)return n(o),this.save(),o}}const zo=e=>Array.from(crypto.getRandomValues(new Uint8Array(e)),t=>t.toString(16).padStart(2,"0")).join(""),dr=()=>zo(9),Hn=()=>zo(4),_o=.97,lr=3*6e4;function ur(e,t){const{bookTag:n,chain:o,clock:s,coin:a,countBuy:r,hasAccount:i,leadsNowhere:m,markOf:f,miniAppUrl:l,money:E,mostFor:L,noPrice:D,practising:I,priceOf:B,roomFor:q,screen:Q,some:ae,spentToday:z,store:te,toDeposit:v,tokenOf:b,toMenu:k,words:A}=e;function $(c,u,d){const S=A(c),U=z(c,E(c,d)),H=Wn(c.rules,u,U);return H&&(H.rule==="maxPerTrade"?S.overTrade(H.limit,u):S.overDay(H.limit,U,U+u))}function p(c,u,d,S){const U=A(c),H=$(c,d,S),{cash:R}=E(c,S);if(!H&&d<=R)return;const re=!H||q(c,S)===R,de=re?U.tooLittle(R,d):H,ve=L(c,S),ke=re?S?{text:U.b.topUp,data:"practice:top"}:v(c):{text:U.b.changeLimit,data:"rules"};return{text:n(c,S)+U.noOrder+de,why:de,buttons:[...ve>=1?[[{text:U.buyFor(ve),data:`buy:a:${u}:${ve}:${f(S)}`}]]:[],[ke,...k(c)]]}}const g=(c,u,d)=>({reply:{text:n(c,d.practice===!0)+u,buttons:[[{text:A(c).b.again,data:Z(c,d)}],k(c)]}});async function x(c,u,d,S){if(!(d>0))return{reply:{text:A(c).noAmount,buttons:[k(c)]}};const U={side:"buy",symbol:u.symbol,sellAmount:String(d),practice:S};if(!S&&!o.enabled)return g(c,A(c).paused,U);const H=p(c,u.symbol,d,S);if(H)return{reply:{...H,asks:{purpose:"buy",token:u}}};const R=await B(u.symbol);if(R===void 0)return g(c,D(c,u.symbol),U);const re=P(c.id,"buy",u.symbol,d,d/R,S);return{order:re,reply:C(c,re)}}function C(c,u){const[d,S]=[Number(u.sellAmount),Number(u.expected)];return j(c,u,A(c).buyCard(a(c,u.symbol),d,S,d/S,!!l))}async function O(c,u,d,S){const U=A(c),H=a(c,u.symbol),R=E(c,S).positions.find(dt=>dt.symbol===u.symbol);if(!R||R.amount<=0)return{reply:{text:n(c,S)+U.notHeld(H),buttons:[[{text:U.b.balance,data:"bal"},{text:U.b.menu,data:"menu"}]]}};const re=dt=>({side:"sell",symbol:u.symbol,sellAmount:String(dt),practice:S});if(!S&&!o.enabled)return g(c,U.paused,re(R.amount*d));const de=await B(u.symbol),ve=de===void 0?void 0:R.amount*de,ke=d>=1?R.amount:Math.min(Nt(R.amount*d,!0),xo(R.amount,!0,ve)||1/0),Fe=ke/R.amount;if(de===void 0)return g(c,D(c,u.symbol),re(ke));const ie=ke*de,Ee=R.cost*Fe,ct=P(c.id,"sell",u.symbol,ke,ie,S,Ee>0?Ee:void 0);return{order:ct,reply:j(c,ct,U.sellCard(H,ke,Fe,ie,y(ie,ct.cost),!!l))}}const y=(c,u)=>u?(c/u-1)*100:void 0;function P(c,u,d,S,U,H,R){const re=s(),de={id:dr(),userId:c,side:u,symbol:d,sellAmount:An(S),expected:An(U),...R&&{cost:R},status:"pending",createdAt:re,expiresAt:re+lr,...H?{practice:H}:{}};return te.putOrder(de),de}async function F(c,u){const d=_(c,u);if("text"in d)return{reply:d};const S=b(d.symbol);return S?(te.updateOrder(d.id,U=>U.status="cancelled"),O(c,S,_o,d.practice===!0)):{reply:m(c,d.symbol)}}function j(c,u,d){const{b:S}=A(c),U=Q(`?order=${u.id}`),H=t(c,u);return{text:n(c,u.practice===!0)+d+(H?.text??""),card:u.id,buttons:[[U?{text:S.approveOnPhone,webApp:U,style:"success"}:{text:S.approve,data:`ok:${u.id}`,style:"success"}],...H?.better==="wait"?[[{text:S.waitCrowd,data:`wait:${u.id}`}]]:[],...H?.better==="less"&&u.side==="sell"?[[{text:S.keepSome,data:`less:${u.id}`}]]:[],[{text:S.cancel,data:`no:${u.id}`}]]}}function Z(c,{side:u,symbol:d,sellAmount:S,practice:U=!1}){if(u==="buy")return`buy:a:${d}:${S}:${f(U)}`;const H=(U?c.practice:c)?.positions.find(R=>R.symbol===d)?.amount??0;return`sell:f:${d}:${Number(Math.min(100,H>0?Number(S)/H*100:100).toFixed(4))}:${f(U)}`}const M=({status:c})=>c==="handed"||c==="sent"||c==="unknown";function _(c,u){const d=A(c),S=u?te.order(u):void 0;return!S||S.userId!==c.id?{text:d.orderGone,buttons:[k(c)]}:S.status!=="pending"?{text:M(S)?d.tooLate:d.orderClosed,buttons:[k(c)]}:s()>S.expiresAt?(te.updateOrder(S.id,U=>U.status="expired"),{text:d.orderExpired,buttons:[[{text:d.b.again,data:Z(c,S),style:"primary"}],k(c)]}):S}function K(c,u){const d=te.order(u);if(!d||d.userId!==c)return;const S=te.user(c);if(!(d.practice?!S.practice:!i(S))){if(d.status==="pending"&&d.side==="buy"){const U=p(S,d.symbol,Number(d.sellAmount),d.practice===!0);if(U)return te.updateOrder(d.id,H=>H.status="cancelled"),{refused:U}}return{order:d,left:Math.max(0,d.expiresAt-s())}}}async function se(c,u){const d=te.user(c),S=A(d),U=_(d,u);if("text"in U)return{ok:!1,reply:U};const H=await B(U.symbol),R=_(d,u);if("text"in R)return{ok:!1,reply:R};if(!R.practice||!d.practice)return{ok:!1,reply:{text:S.approveOnPhone}};if(H===void 0)return{ok:!1,reply:j(d,R,D(d,R.symbol))};const re=Number(R.sellAmount);try{if(R.side==="buy"&&Wn(d.rules,re,z(d,d.practice)))throw new Error("changed");const{book:de,paid:ve,received:ke}=Rn(d.practice,R.side,R.symbol,re,H,s()),Fe=!it(d.practice.trail??[]);return te.updateOrder(R.id,ie=>ie.status="filled"),te.count("practiceTrades"),te.update(d.id,ie=>{ie.practice=de,R.side==="buy"&&r(ie.practice,re)}),{ok:!0,received:ke,reply:ge(d,R.side,R.symbol,ve,ke,{practice:!0,first:Fe,cost:R.cost})}}catch{return te.updateOrder(R.id,de=>de.status="cancelled"),{ok:!1,reply:{text:n(d,!0)+S.orderChanged,buttons:[k(d)]}}}}function pe(c,u){const d=_(c,u);return"text"in d?d:(te.updateOrder(d.id,S=>S.status="cancelled"),{text:n(c,d.practice===!0)+A(c).cancelled,buttons:[k(c)]})}function $e(c,u){const d=A(c),S=te.pending(c.id).filter(U=>s()<=U.expiresAt&&(!u||U.symbol===u));return S.length?[...S.flatMap(H=>{const{text:R}=pe(c,H.id);return H.messageId===void 0?[]:[{text:R,replaces:H.id}]}),{text:te.awaits(c.id)?d.cancelledRest:d.cancelled,buttons:[k(c)]}]:[{text:te.awaits(c.id)?d.tooLate:d.nothingOpen,buttons:[[{text:d.b.alerts,data:"alerts"},{text:d.b.plans,data:"plans"}],k(c)]}]}function ge(c,u,d,S,U,H){const R=A(c),re=H.practice===!0,de=ae(c,{symbol:d,amount:u==="buy"?U:S}),ve=ae(c,{symbol:oe,amount:u==="buy"?S:U}),ke=u==="buy"?{paid:ve,got:de}:{paid:de,got:ve},Fe=[`${R.done(u)}
${R.receipt(ke,y(U,H.cost))}${re?R.cashLeft(c.practice.cash):""}${R.inPublic(re)}`,...H.first?[R.whoseBar]:[]].join(`
`);return{text:n(c,re)+(H.elsewhere?R.elsewhere(u,ke):Fe)+(H.hash?`

${R.recordNote}`:""),buttons:be(c,H.hash,H.elsewhere),...H.elsewhere&&{quiet:!1}}}function be(c,u,d=!1){const{b:S}=A(c);return[...d?[[{text:S.notMe,data:`${Oe}notme`}]]:[],[{text:S.eye,data:`${Oe}eye`},...u?[{text:S.publicRecord,url:`https://bscscan.com/tx/${u}`}]:[]],[{text:S.menu,data:`${Oe}menu`}]]}async function je(c,u,d,S){const U=b(d)&&await B(d),H=te.user(c);if(!H.practice||!I(H))return{error:"not-practising"};if(!b(d))return{error:"not-traded"};if(U===void 0)return{error:"no-price"};try{const{book:R,received:re}=Rn(H.practice,u,d,S,U,s());return te.count("practiceTrades"),te.update(c,de=>{de.practice=R,u==="buy"&&r(de.practice,S)}),{received:re}}catch{return{error:"not-enough"}}}async function me(c,u,d,S){const U=u===oe?1:await B(u),H=te.user(c);if(!H.practice||!I(H))return{error:"not-practising"};if(U===void 0)return{error:"no-price"};try{const R=sr(H.practice,u,d,S,s(),U);return te.update(c,re=>re.practice=R),{ok:!0}}catch{return{error:"not-enough"}}}async function We(c,u){const d=b(u.sell),S=u.share??100;return!d||!(S>0&&S<=100)?{reply:m(c,u.sell)}:O(c,d,S/100,u.practice===!0)}return{overLimit:$,makeBuy:x,buyCard:C,makeSell:O,sellLess:F,sameAgain:Z,isOnItsWay:M,openOrder:K,approvePractice:se,cancel:pe,cancelOpen:$e,done:ge,receiptButtons:be,offerSale:We,practiceTrade:je,practiceSend:me}}const hr=["PEPE","TSLAB","WBNB","NVDAB","FLOKI","XAUM","ETH","QQQB"],Yn=e=>String(e).padStart(2,"0"),Ko=e=>e?`${e.every[0]}${(e.every==="week"?e.weekday:e.every==="month"?e.monthday:void 0)??""}-${Yn(e.hour)}${Yn(e.minute)}`:"";function qn(e){const t=/^(?:(d)|(w)([0-6])|(m)([1-9]|1\d|2[0-8]))-([01]\d|2[0-3])([0-5]\d)$/.exec(e??"");if(!t)return;const n={hour:Number(t[6]),minute:Number(t[7])};return t[1]?{every:"day",...n}:t[2]?{every:"week",weekday:Number(t[3]),...n}:{every:"month",monthday:Number(t[5]),...n}}const et=(e,t,n,o)=>`plan:s:${e}:${t??""}:${Ko(n)}:${o}`;function pr(e){const{bookTag:t,chain:n,coin:o,lang:s,markOf:a,money:r,practising:i,priceOf:m,pricesOf:f,ready:l,roomFor:E,screen:L,spentToday:D,toDeposit:I,tokenOf:B,toMenu:q,words:Q}=e;function ae($){const{b:p,list:g}=Q($),x=C=>Jt(n,C,s($)).map(O=>`${O.emoji} ${W(ye(O)).replaceAll(" "," ")}`).join("  ");return{text:g(x("meme"),x("stock"),x("coin")),buttons:l($)?[[{text:p.buy,data:"buy"},{text:p.menu,data:"menu"}]]:[q($)]}}function z($,p){const g=Q($),{purpose:x,shelf:C,spend:O,time:y}=p,P=a(i($)),F=C==="meme"||C==="stock"||C==="coin",j=F?Jt(n,C,s($)):hr.filter(K=>B(K)).map(K=>o($,K)),Z=[["meme",g.b.memes],["stock",g.b.stocks],["coin",g.b.coins]],M=K=>x==="plan"?et(K,O,y,P):x==="buy"&&O?`buy:a:${K}:${O}:${P}`:`${x}:c:${K}`,_=K=>`pick:${x}:${K}${O||y?`:${O??""}:${Ko(y)}`:""}`;return{text:t($,i($))+(x==="buy"?g.pickCoin(O===void 0?void 0:Number(O)):x==="alert"?g.pickAlertCoin:g.pickPlanCoin),buttons:[...sa(j.map(K=>({text:`${K.emoji} ${ye(K)}`,data:M(K.symbol)})),2),Z.map(([K,se])=>({text:K===C?`✓ ${se}`:se,data:_(K)})),[F?{text:g.b.back,data:_("")}:{text:g.b.menu,data:x==="buy"?"menu":`${x}s`}]],asks:{purpose:x,...O&&{spend:O},...y&&{time:y}}}}async function te($,p){const g=Q($),x=i($),C=E($,x),O=M=>M.filter(_=>_<=C),y=O(nn).length?O(nn):O([1,2,3]),P=r($,x),{maxPerDay:F}=$.rules,j=y.length===0&&F!==null&&P.cash>=1,Z=j?{text:g.b.changeLimit,data:"rules"}:x?{text:g.b.topUp,data:"practice:top"}:I($);return{text:t($,x)+(j?g.dayUsedUp(o($,p.symbol),F,D($,P)):g.pickAmount(o($,p.symbol),await m(p.symbol),P.cash)),buttons:[y.length?y.map(M=>({text:`${M} ${oe}`,data:`buy:a:${p.symbol}:${M}:${a(x)}`})):[Z],[{text:g.b.back,data:"pick:buy"},{text:g.b.alertMe,data:`alert:c:${p.symbol}`}]],asks:{purpose:"buy",token:p}}}async function v($,p){const g=Q($),x=i($),C=r($,x).positions,O=C.filter(j=>B(j.symbol));if(O.length===0){const j=C.length?L(""):void 0;return{text:t($,x)+(C.length?g.noneTraded:g.nothingToSell),buttons:j?[[{text:g.b.wallet,webApp:j}],q($)]:[[{text:g.b.buy,data:"buy"},{text:g.b.menu,data:"menu"}]]}}const y=await f(O.map(j=>j.symbol)),P=j=>(y[j.symbol]??0)*j.amount,F=[...O].sort((j,Z)=>P(Z)-P(j)).map(j=>{const Z=o($,j.symbol);return[{text:`${Z.emoji} ${ye(Z)}  ${y[j.symbol]===void 0?yt(j.amount):`${Ge(P(j))} ${oe}`}`,data:p?b(j.symbol,p,x):`sell:c:${j.symbol}`}]});return{text:t($,x)+g.pickSell(p),buttons:[...F,q($)],asks:{purpose:"sell",...p&&{fraction:p}}}}const b=($,p,g)=>`sell:f:${$}:${Number((p*100).toFixed(4))}:${a(g)}`;async function k($,p){const g=Q($),x=i($),C=o($,p.symbol),O=r($,x).positions.find(P=>P.symbol===p.symbol);if(!O)return{text:t($,x)+g.notHeld(C),buttons:[[{text:g.b.balance,data:"bal"},{text:g.b.menu,data:"menu"}]]};const y=await m(p.symbol);return{text:t($,x)+g.pickShare(C,O.amount,y===void 0?void 0:O.amount*y),buttons:[[25,50].map(P=>({text:`${P}%`,data:b(p.symbol,P/100,x)})),[{text:g.b.most,data:b(p.symbol,_o,x)},{text:g.b.all,data:b(p.symbol,1,x)}],[{text:g.b.back,data:"sell"}]],asks:{purpose:"sell",token:p}}}function A($,p,g,x=!1){const C=Q($),O=i($),y=o($,p.token.symbol),[P,F]=p.kind==="buy"?[C.wish.buy(y,Number(p.spend)),`buy:a:${y.symbol}:${p.spend}:${a(O)}`]:p.kind==="sell"?[C.wish.sell(y,p.fraction),b(y.symbol,p.fraction,O)]:[C.planLine(y,Number(p.spend),C.when(p.time)),et(y.symbol,p.spend,p.time,a(O))];return{text:t($,O)+C.unsure(P)+(g.length?C.oddWords(g):"")+(x?C.readByClaude:""),buttons:[[{text:C.b.yes,data:F,style:"primary"},{text:C.b.no,data:"drop"}]]}}return{list:ae,pickCoin:z,pickAmount:te,pickHolding:v,pickShare:k,confirm:A}}const mr=15*6e4,Go=10*6e4,br=2*864e5;function fr(e){const{store:t,sealer:n,chain:o,prices:s,mode:a}=e,r=e.miniAppUrl?.replace(/\/$/,""),i=e.now??Date.now,m=e.random??Math.random,f=M=>M.lang??"en",l=M=>Ct[f(M)],E=M=>M.tz??Un(f(M)),L=M=>M.tz??(f(M)==="ko"?Un("ko"):void 0),D=(M,_)=>aa(_,L(M),f(M)),I=(M,_)=>Ue(_,f(M),o.tokens.find(K=>K.symbol===_)),B=(M,_)=>io(_.amount,I(M,_.symbol)),q=M=>so(o).find(_=>_.symbol===M&&_.symbol!==oe),Q=(M,_)=>{const K=!q(_)&&o.tokens.find(se=>se.symbol===_&&se.symbol!==oe);return{text:K?l(M).notTradable(I(M,K.symbol).short):l(M).oldButton,buttons:[C(M)]}},ae=M=>r?`${r}/${M}`:void 0,z=M=>a==="live"&&!!M.account?.payAddress,te=M=>!!M.practice&&(M.practising===!0||a==="practice"),v=M=>te(M)||z(M),b=(M,_)=>_?M.practice:M,k=(M,_)=>_?l(M).practiceTag:"",A=M=>M?"p":"r",$=async M=>M.length?s.prices(M).catch(()=>({})):{},p=async M=>(await $([M]))[M],g=(M,_)=>{const K=s.noneSince?.(M);return K!==void 0&&i()-K>=_?K:void 0},x=(M,_)=>{const K=g(_,Go);return l(M).noPrice(I(M,_),K===void 0?void 0:D(M,K))},C=M=>[{text:l(M).b.menu,data:"menu"}],O=M=>({text:l(M).b.add,webApp:ae("?screen=deposit")}),y=M=>({text:l(M).b.out,webApp:ae("?screen=withdraw")});function P(M,_){const K=Wa(E(M),i());return _.spent.reduce((se,pe)=>pe.at>=K?se+pe.amount:se,0)}function F(M,_){const{maxPerTrade:K,maxPerDay:se}=M.rules,pe=b(M,_);return Math.min(pe.cash,K??1/0,se===null?1/0:se-P(M,pe))}function j(M,_){const{cash:K}=b(M,_);return Math.min(Nt(F(M,_),!1,!0),xo(K,!1,K))}function Z(M,_,K=i()){const se=K-K%mr,pe=(M.spent.find(ge=>ge.at===se)?.amount??0)+_,$e=M.spent.filter(ge=>ge.at!==se&&i()-ge.at<br);M.spent=pe>0?[...$e,{at:se,amount:pe}]:$e}return{o:e,store:t,sealer:n,chain:o,mode:a,miniAppUrl:r,clock:i,random:m,lang:f,words:l,zone:E,knownZone:L,moment:D,coin:I,some:B,tokenOf:q,leadsNowhere:Q,screen:ae,hasAccount:z,practising:te,ready:v,money:b,bookTag:k,markOf:A,pricesOf:$,priceOf:p,unpricedSince:g,noPrice:x,toMenu:C,toDeposit:O,toSend:y,spentToday:P,roomFor:F,mostFor:j,countBuy:Z}}const yr=5,wr={kind:"trade"},zn=12*36e5,gr=864e5;function $r(e){const{bookTag:t,clock:n,hasAccount:o,moment:s,o:a,practising:r,random:i,screen:m,some:f,store:l,toDeposit:E,toMenu:L,words:D}=e,I=p=>a.lookUp&&!r(p)&&o(p)?it(Xe(p))?.hash:void 0;function B(p){const g=D(p),x=g.eye,C=r(p),O=C?p.practice?.trail??[]:o(p)?Xe(p):[],y=Ut(O,n(),{marks:a.crowd?.marks,practice:C}),P=O.filter(st),F=new Set([P.findLast(me=>me.kind==="in"),...(y?.way??[]).flatMap(me=>[me.later,me.earlier])]),j=P.filter((me,We)=>We>=P.length-yr||F.has(me)).reverse(),Z=C?0:Number(p.waitingTold??0),M=me=>me?f(p,me):"?",_=me=>{const We=y?.clues.get(me),c=!C&&Po(me),u=me.kind==="in"?x.in(M(me.got),c):me.kind==="out"?x.out(M(me.paid),c):x.trade({paid:M(me.paid),got:M(me.got)},me.withFee===!0),d=[...c?[x.onlyIf[me.kind]]:[],...We?[x.clue(We)]:[]];return x.line(s(p,me.at),u+(d.length?` <i>(${d.join(", ")})</i>`:""))},K=[...Z>=.01?[x.line(x.now,x.atAddress(Z))]:[],...j.map(_),...P.length>j.length?[x.left(P.length-j.length)]:[]],se=t(p,C)+x.title;if(!K.length)return{text:`${se}

${x.nothing}`,buttons:[[E(p)],L(p)]};const pe=m("?screen=eye"),$e=y?.way[0]?.tie,ge=$e?.clue==="few"||$e?.clue==="crowd"?$e.others:void 0,be=y&&`<b>${x.verdict[y.about][y.level]}</b>
${x.why(y)}${y.more?` ${x.more(y.more)}`:""}
${x.estimate(ge)}

`,je=[...I(p)?[{text:g.b.search,data:"search"}]:[],...pe?[{text:g.b.eyeOnPhone,webApp:pe}]:[]];return{text:`${se}

${be??""}<b>${C?x.couldFind:x.canFind}</b>${K.join("")}${x.hidden}${C?x.practice:""}${y&&y.level!=="hard"?`
${x.better}`:""}`,buttons:[...C?[]:p.waitForCrowd?[[{text:g.b.stopWaiting,data:"unwait"}]]:k(p)?[[{text:g.b.waitCrowd,data:"wait",style:"primary"}]]:[],...je.length?[je]:[],L(p)]}}async function q(p){const g=I(p),x=g&&await Eo(12e3,a.lookUp(g,[p.account.depositAddress]));return x?{hash:g,found:x.mineFound}:void 0}async function Q(p){const g=D(p),x=await q(p);return{text:x?g.search.result(x.found):g.search.silent,buttons:[[x?{text:g.b.publicRecord,url:`https://bscscan.com/tx/${x.hash}`}:{text:g.b.again,data:"search"}],[{text:g.b.back,data:"eye"}]]}}function ae(p,{side:g,symbol:x,sellAmount:C,expected:O,practice:y=!1}){const[P,F]=[Number(C),Number(O)].map((se,pe)=>({symbol:g==="buy"==(pe===0)?oe:x,amount:se})),j=Ut(y?p.practice?.trail??[]:Xe(p),n(),{marks:a.crowd?.marks,practice:y,plan:{kind:"trade",paid:P,got:F}}),{level:Z,twin:M}=j;if(Z!=="easy"&&!M)return;const _=D(p).eye,K=ta(j);return{text:`

👁️ ${y?`${_.unreal} `:""}${Z==="easy"?`<b>${_.ahead.easy}</b> ${_.why(j)}`:`<b>${_.twin(M)}</b>`}`,better:K==="wait"&&(y||p.waitForCrowd)?void 0:K}}function z(p){const{b:g,waitCrowdSet:x}=D(p);return l.update(p.id,C=>C.waitForCrowd=!0),{text:x(v(p)),buttons:[[{text:g.stopWaiting,data:"unwait"}],L(p)]}}function te(p){const{b:g,notWaiting:x}=D(p);return l.update(p.id,C=>C.waitForCrowd=void 0),{text:x,buttons:[[{text:g.eye,data:"eye"},...L(p)]]}}function v(p){const g=a.crowd?.marks&&lo(a.crowd.marks).day;return g?Math.max(0,Mn-(b(p)?.way[0]?.tie.others??0))/g*24+zn/36e5:void 0}const b=p=>Ut(Xe(p),n(),{marks:a.crowd?.marks,plan:wr});function k(p){const g=o(p)?b(p):void 0;return!!g?.way.length&&g.level!=="hard"}const A=new Map;l.whenLeaving(p=>A.delete(p));function $(p){if(!a.crowd?.marks){const O=a.crowd?.countedAt??n();return n()-O<gr||A.get(p.id)===O?void 0:{reply:{text:D(p).noCount(s(p,O)),buttons:[[{text:D(p).b.stopWaiting,data:"unwait"}],L(p)],quiet:!0},told:()=>void A.set(p.id,O)}}const g=b(p),x=g?.way[0]?.tie.others;if(g?.level==="easy"||Number(x)<Mn){p.waitForCrowd!==!0&&l.update(p.id,O=>O.waitForCrowd=!0);return}if(x===void 0||(p.waitForCrowd===!0&&l.update(p.id,O=>O.waitForCrowd=n()+Math.floor(i()*zn)),Number(p.waitForCrowd)>n()))return;const C=D(p);return{reply:{text:C.goodMoment(x),buttons:[[{text:C.b.buy,data:"buy"},{text:C.b.eye,data:"eye"}]],quiet:!0},told:O=>O.waitForCrowd=void 0}}return{eye:B,ahead:ae,search:q,searched:Q,waitForCrowd:z,stopWaiting:te,betterMoment:$}}class qt{constructor(t,n=Date.now){this.ms=t,this.now=n}kept=new Map;of(t){const n=this.kept.get(t);return n&&this.now()-n.at<=this.ms?n.what:void 0}note(t,n){this.kept.delete(t),this.kept.set(t,{at:this.now(),what:n});for(const[o,{at:s}]of this.kept){if(this.now()-s<=this.ms)break;this.kept.delete(o)}}drop(t){this.kept.delete(t)}}class _n{constructor(t,n,o=Date.now){this.burst=t,this.perMs=n,this.now=o}left=new Map;take(t){const n=this.now();for(const[r,{at:i}]of this.left){if(n-i<this.perMs)break;this.left.delete(r)}const o=this.left.get(t)??{n:this.burst,at:n},s=Math.min(this.burst,o.n+Math.max(0,n-o.at)/this.perMs*this.burst),a=s>=1;return this.left.delete(t),this.left.set(t,{n:a?s-1:s,at:n}),a}}const kr=10*6e4;function vr(e,{pickCoin:t}){const{bookTag:n,clock:o,coin:s,hasAccount:a,lang:r,miniAppUrl:i,mode:m,money:f,o:l,practising:E,pricesOf:L,ready:D,screen:I,store:B,toDeposit:q,toMenu:Q,toSend:ae,words:z}=e;function te(c,u){B.update(c,d=>d.lang=u)}function v(c,u){const{b:d,start:S}=z(c),U=m==="live"?I("?screen=create"):void 0;return{text:u??S(m==="practice"),...u===void 0&&i&&{picture:`${i}/hello-${r(c)}.jpg`},buttons:[[{text:d.tryIt,data:"practice:on",style:"primary"}],...U?[[{text:d.openReal,webApp:U}]]:[],[{text:d.otherLang,data:"lang"}]]}}function b(c,u){return te(c.id,u??(r(c)==="ko"?"en":"ko")),D(c)?p(c,z(c).languageSet):v(c)}function k(c){const u=B.update(c.id,R=>{R.practising=!0,R.practice??={...or(o()),spent:[]}}),{b:d,practiceOn:S}=z(c),U=t(u,{purpose:"buy"}),H=m==="live"&&a(c)?[{text:d.practiceOff,data:"practice:off"}]:[];return{...U,text:S(u.practice.cash),buttons:[...U.buttons.slice(0,-1),[{text:d.menu,data:"menu"},...H]]}}function A(c){const u=B.update(c.id,d=>d.practising=!1);return a(u)?p(u,z(c).practiceOff):v(u)}function $(c){if(!E(c))return k(c);const u=B.update(c.id,d=>Object.assign(d.practice,Ro(d.practice,o())));return p(u,z(c).practiceToppedUp(u.practice.cash))}function p(c,u=""){const{b:d,menu:S}=z(c),U=E(c),H=I(""),R=m==="live"?I("?screen=create"):void 0,re=a(c)?{text:d.practiceOff,data:"practice:off"}:R?{text:d.openReal,webApp:R}:void 0;return{text:`${n(c,U)}${u?`${u}

`:""}${S}`,buttons:[[{text:d.buy,data:"buy"},{text:d.sell,data:"sell"}],[{text:d.balance,data:"bal"},{text:d.eye,data:"eye"}],[{text:d.alerts,data:"alerts"},{text:d.plans,data:"plans"}],U?[{text:d.add,data:"dep"},{text:d.out,data:"wd"}]:[q(c),ae(c)],[...H?[{text:d.wallet,webApp:H}]:[],{text:d.more,data:"more"}],...U&&re?[[re]]:[]]}}function g(c){const{b:u,more:d}=z(c),S=E(c);return{text:d(S),buttons:[[{text:u.settings,data:"rules"},{text:u.help,data:"help"}],[{text:u.otherLang,data:"lang"},...S?[]:[{text:u.practiceOn,data:"practice:on"}]],[{text:u.myData,data:"forget"}],Q(c)]}}function x(c){const u=z(c),d=c.askClaude===!0,S=l.understand?[[{text:d?u.b.claudeOff:u.b.claudeOn,data:d?"claude:off":"claude:on"}]]:[];return{text:u.help(l.understand?u.helpClaude(d):""),buttons:[...S,Q(c)]}}function C(c,u){const d=z(c);return{...u,text:u.text+d.claudeAsk,buttons:[[{text:d.b.claudeNow,data:"claude:now"},{text:d.b.claudeNo,data:"claude:off"}],...u.buttons??[]]}}const O=(c,u)=>({text:u==="off"?z(c).claudeOff:z(c).claudeOn(u==="now"),buttons:[Q(c)]});function y(c,u,d=[]){const{secret:S}=z(c),U=d.length>0;return{text:S(u,!0,U),wipe:S(u,!1,U),wipeAlso:d,buttons:[...F(c,"primary"),Q(c)]}}const P=c=>({text:z(c).maybeWords,buttons:[...F(c),Q(c)]});function F(c,u){const d=I("");return d?[[{text:z(c).b.wallet,webApp:d,...u&&{style:u}}]]:[]}const j=c=>({text:z(c).wasMe,buttons:[Q(c)]}),Z=c=>({text:z(c).notMe,buttons:F(c,"primary")});function M(c,u,d){const S=z(c),U=[{text:S.b.tradeList,data:"tokens"}];switch(u){case"no-token":return{text:S.noToken(d),buttons:[U]};case"not-tradable":return{text:S.notTradable(d??""),buttons:[U]};case"cash-token":return{text:S.cashToken,buttons:[U]};case"no-amount":return{text:S.noAmount,buttons:[Q(c)]};case"one-at-a-time":return{text:S.oneAtATime,buttons:[Q(c)]};case"only-usdt":return{text:S.onlyUsdt,buttons:[Q(c)]};case"time":return{text:S.onlyTimes,buttons:[[{text:S.b.newPlan,data:"pick:plan"}]]};case"alone":return{text:S.alone,buttons:[[{text:S.b.newAlert,data:"pick:alert"},{text:S.b.newPlan,data:"pick:plan"}]]};case"unclear":return{text:S.unclear,buttons:[Q(c)]}}}async function _(c){const u=z(c),d=E(c);if(!d&&(await Eo(6e3,l.refresh?.(c.id)),!c.syncedAt))return{text:u.balanceUnread,buttons:[[{text:u.b.again,data:"bal"}],Q(c)]};const S=f(c,d),U=await L(S.positions.map(ie=>ie.symbol)),H=S.positions.map(ie=>({p:ie,value:U[ie.symbol]===void 0?void 0:ie.amount*U[ie.symbol]})).sort((ie,Ee)=>(Ee.value??0)-(ie.value??0)),R=H.reduce((ie,Ee)=>ie+(Ee.value??0),S.cash),re=({p:ie,value:Ee})=>rt(ie.symbol)?u.nameless(s(c,ie.symbol)):u.holding(s(c,ie.symbol),ie.amount,Ee,Ee!==void 0&&ie.cost>0?(Ee/ie.cost-1)*100:void 0),de=[u.cashLine(S.cash),...H.map(re)],ve=d?0:Math.round((o()-c.syncedAt)/6e4),ke=d?void 0:c.going?.findLast(ie=>ie.state==="done"&&ie.paid&&ie.got&&o()-ie.since<kr)?.got,Fe=ke&&(ke.symbol===oe?u.soonSold:u.soonBought(s(c,ke.symbol)));return{text:n(c,d)+u.balance(R,de,H.some(ie=>ie.value===void 0),ve>2?ve:void 0,Fe),buttons:[[{text:u.b.buy,data:"buy"},{text:u.b.sell,data:"sell"}],[{text:u.b.eye,data:"eye"},...Q(c)]]}}function K(c){const u=z(c);return E(c)?{text:n(c,!0)+u.depositPractice,buttons:[[{text:u.b.topUp,data:"practice:top",style:"primary"}],Q(c)]}:{text:u.deposit(!Xe(c).some(d=>d.kind==="in")),buttons:[[{...q(c),text:u.b.openDeposit,style:"primary"}],Q(c)]}}function se(c){const u=z(c),d=E(c),S=I(`?screen=withdraw${d?"&practice=1":""}`);return{text:n(c,d)+(d?u.withdrawPractice:u.withdraw),buttons:[...S?[[{text:u.b.openSend,webApp:S,style:"primary"}]]:[],Q(c)]}}function pe(c,u=""){const d=z(c),S=c.rules,U=!c.openly,H=(R,re)=>R===null?d.offWord:`${re}${R}%`;return{text:u+d.settings({trade:d.limit(S.maxPerTrade),day:d.limit(S.maxPerDay),fall:H(S.stopLossPct,"−"),rise:H(S.takeProfitPct,"+"),covered:U}),buttons:[[{text:d.b.perTrade,data:"rule:maxPerTrade"},{text:d.b.perDay,data:"rule:maxPerDay"}],[{text:d.b.fall,data:"rule:stopLossPct"},{text:d.b.rise,data:"rule:takeProfitPct"}],[U?{text:d.b.uncover,data:"cover:off"}:{text:d.b.cover,data:"cover:on"}],Q(c)]}}function $e(c,u){B.update(c.id,d=>d.openly=u?void 0:!0)}function ge(c,u){const d=z(c);if(!Object.hasOwn(sn,u))return{text:d.oldButton,buttons:[Q(c)]};const S=sn[u],U=u==="maxPerTrade"||u==="maxPerDay",H=de=>U?String(de):`${u==="stopLossPct"?"−":"+"}${de}%`,R=c.rules[u],re=(de,ve)=>({text:de===R?`✓ ${ve}`:ve,data:`set:${u}:${de??"off"}`});return{text:d.ruleAsk[u],buttons:[S.map(de=>re(de,H(de))),[re(null,U?d.b.noLimit:d.b.off)],[{text:d.b.back,data:"rules"}]]}}function be(c,u,d){return Ha(u,d)?(B.update(c.id,S=>{S.rules[u]=d;for(const U of[...S.positions,...S.practice?.positions??[]])u==="stopLossPct"&&(U.alerted=!1),u==="takeProfitPct"&&(U.cheered=!1)}),!0):!1}function je(c){const{b:u,forgetAsk:d}=z(c);return{text:d,buttons:[[{text:u.forget,data:"forget:yes",style:"danger"}],[{text:u.keep,data:"menu"}]]}}function me(c){const{forgotten:u}=z(c);return{text:u(B.remove(c.id)),buttons:F(c)}}function We(c){return a(c)?(B.update(c.id,u=>{u.hadAccount=!0,u.plans=u.plans?.filter(d=>d.practice)}),[{text:z(c).notWatching(B.dropAccount(c.id)),buttons:F(c)}]):[]}return{setLang:te,welcome:v,changeLang:b,startPractice:k,leavePractice:A,addPretendMoney:$,menu:p,more:g,help:x,offerClaude:C,claudeSet:O,secretSeen:y,maybeWords:P,wasMe:j,notMe:Z,unknown:M,balance:_,deposit:K,withdraw:se,settings:pe,setCover:$e,ruleChoices:ge,setRule:be,askForget:je,forget:me,stopWatching:We}}const xr=2*6e4;function Ar(e,{done:t,overLimit:n,sameAgain:o},s){const{clock:a,coin:r,hasAccount:i,screen:m,sealer:f,store:l,toDeposit:E,toMenu:L,words:D}=e;function I(b,{viewKeys:k,...A},{swap:$=!1,backedUp:p=!1}={}){const{account:g,hadAccount:x}=l.meet(b),C={...A,sealedViewKeys:f.seal(JSON.stringify(k)),createdAt:a()};if(g?.payAddress===C.payAddress)return l.update(b,j=>{g.depositAddress!==C.depositAddress&&(j.waitingTold=void 0),j.account={...C,createdAt:g.createdAt}}),{known:!0};if(g&&!$)return{other:g.payAddress};g&&l.dropAccount(b);const O=l.update(b,j=>{j.account=C,j.practising=!1}),y=D(O),P=p?void 0:m("?screen=backup"),F=!g&&!x&&!p;return{say:[{text:g?y.accountChanged:F?y.accountOpen:y.accountHere,...F&&{quiet:!0},buttons:[...P?[[{text:y.b.words,webApp:P,style:"primary"}]]:[],[E(O),...L(O)]]}]}}function B(b,k){const A=l.user(b);return i(A)&&Ss(A.account.payAddress)===k}const q=({id:b},{ago:k,...A})=>({...A,order:b,at:a()-k}),Q=({side:b,symbol:k},{paid:A,got:$})=>b==="buy"?A?.symbol===oe&&$?.symbol===k:A?.symbol===k&&$?.symbol===oe;function ae(b,k,A){const $=l.order(k);if(!$||$.userId!==b||$.practice||!Q($,A))return"order-closed";const p=l.user(b),g=p.going?.find(O=>O.order===k);if(g?.state==="handed"&&g.id===A.id)return;const x=O=>l.updateOrder(k,y=>y.status=O);if($.status==="pending"&&a()-Math.min(A.ago,xr)>$.expiresAt&&x("expired"),$.status!=="pending")return $.status==="expired"?"order-old":g&&g.state!=="failed"&&g.state!=="lost"?"order-taken":"order-closed";const C=$.side==="buy"?n(p,Number($.sellAmount),!1):void 0;return C?(x("cancelled"),{refused:{text:D(p).noOrder+C,why:C,buttons:[[{text:D(p).b.changeLimit,data:"rules"},...e.toMenu(p)]]}}):s.hear(p,{...q($,A),state:"handed"})?void 0:"order-taken"}function z(b,k,A){const $=l.user(b);$.going?.find(p=>p.id===A)?.order===k&&s.drop($,A)&&l.updateOrder(k,p=>p.status="pending")}function te(b,k,{reason:A="",arrived:$=!0,...p}){const g=l.order(k),x=l.user(b);if(!g||!x.going?.some(_=>_.id===p.id&&_.order===k))return[];const C=D(x),O=r(x,g.symbol),y=!it(Xe(x)),P=q(g,p),F=s.hear(x,P);if(!F)return[];const j=F==="handed",Z=j?{replaces:k}:{},M=[{text:C.b.balance,data:`${Oe}bal`},{text:C.b.menu,data:`${Oe}menu`}];switch(p.state){case"unknown":return[{text:C.unknownOutcome(O,g.side,$),buttons:[M],...Z}];case"failed":return[{text:C.failed(O,g.side,A),buttons:[[{text:C.b.again,data:o(x,g),style:"primary"}],M],...Z}];case"done":return[{...t(x,g.side,g.symbol,P.paid.amount,P.got.amount,{first:y,hash:p.hash,cost:g.cost}),...Z}];default:return j?[{text:C.sent(O,g.side),...Z}]:[]}}function v(b,{ago:k,...A}){const $=l.user(b);i($)&&(A.paid||A.got)&&s.hear($,{...A,at:a()-k})}return{isWatched:B,onAccount:I,takeOrder:ae,giveBack:z,onOrder:te,onStep:v}}const Sr=6*36e5,Tr=20,Kn=20,Pr=10,Mr=30*6e4;function Br(e,{buyCard:t,isOnItsWay:n,makeBuy:o},s){const{bookTag:a,clock:r,coin:i,hasAccount:m,knownZone:f,lang:l,leadsNowhere:E,markOf:L,moment:D,money:I,noPrice:B,o:q,practising:Q,priceOf:ae,pricesOf:z,random:te,ready:v,screen:b,store:k,tokenOf:A,toMenu:$,unpricedSince:p,words:g,zone:x}=e,C=(h,w,N,T)=>({userId:h.id,about:w,reply:N,told:()=>void k.update(h.id,T)}),O=h=>[...m(h)?[!1]:[],...Q(h)?[!0]:[]],y=h=>(h.plans??[]).filter(w=>jn(w)<=r());async function P(){const h=k.users().filter(T=>!T.blocked&&v(T)),w=[...new Set(F(h,T=>[...O(T).flatMap(Y=>I(T,Y).positions),...T.alerts??[],...y(T)].map(Y=>Y.symbol)))],N=await z(w);return se(w),F(h.filter(T=>k.user(T.id)===T),T=>j(T,N))}function F(h,w){return h.flatMap(N=>{try{return w(N)}catch(T){return q.onTrouble?.("The alerts and schedules of one person could not be checked",T),[]}})}function j(h,w){const N=[],T=r(),Y=(X,ue,he)=>N.push(C(h,X,ue,he)),G=(X,ue,he,xe)=>Ne=>{const Se=(X?Ne.practice:Ne)?.positions.find(Ce=>Ce.symbol===ue);Se&&(Se[he==="stop"?"alerted":"cheered"]=xe)};for(const X of O(h)){const{positions:ue}=I(h,X);for(const{symbol:he,line:xe}of qa(h.rules,ue,Ne=>w[Ne]))k.update(h.id,G(X,he,xe,!1));for(const he of Ya(h.rules,ue,xe=>w[xe]))Y(`line ${L(X)} ${he.symbol}`,be(h,he,X),G(X,he.symbol,he.line,!0))}for(const{alert:X,price:ue}of Fa(h.alerts??[],he=>w[he]))X.hit===void 0&&k.update(h.id,()=>X.hit=ue),Y(`alert ${X.id}`,U(h,X,ue),he=>he.alerts=he.alerts?.filter(xe=>xe.id!==X.id));for(const X of y(h)){const ue=`plan ${X.id}`,he=xe=>Ne=>{const Se=Ne.plans?.find(Ce=>Ce.id===X.id);Se&&Object.assign(Se,R(Ne,Se),xe&&{askedAt:T})};(X.practice?Q(h):m(h))?T-jn(X)>Sr?Y(ue,ct(h,X),he(!1)):Y(ue,dt(h,X,w[X.symbol]),he(!0)):k.update(h.id,he(!1))}const le=_(pe(h),Mr);return K(le,M.get(h.id))&&Y("blind",$e(h,le),()=>void M.set(h.id,le)),N}let Z=[];const M=new Map;k.whenLeaving(h=>M.delete(h));const _=(h,w)=>h.flatMap(N=>{const T=p(N,w);return T===void 0?[]:[{symbol:N,since:T}]}),K=(h,w=[])=>h.some(N=>!w.some(T=>T.symbol===N.symbol&&T.since===N.since));function se(h){if(q.prices.troubledSince!==void 0)return;const w=_(h,Go);K(w,Z)&&q.onTrouble?.(`No price for ${w.map(N=>N.symbol).join(", ")} for ten minutes`,"Alerts and stop lines for that wait."),Z=w}function pe(h){const w=h.rules.stopLossPct!==null||h.rules.takeProfitPct!==null,N=O(h).flatMap(T=>I(h,T).positions.filter(Y=>Y.cost>0));return[...new Set([...h.alerts??[],...w?N:[]].map(T=>T.symbol))]}function $e(h,w){const N=g(h),T=Math.max(...w.map(Y=>Y.since));return{text:N.blind(w.map(Y=>i(h,Y.symbol)),D(h,T)),buttons:[[{text:N.b.alerts,data:"alerts"}],$(h)]}}function ge(){const h=k.users().filter(w=>!w.blocked&&w.waitForCrowd&&m(w));return F(h,w=>{const N=s(w);return N?[C(w,"crowd",N.reply,N.told)]:[]})}function be(h,w,N){const T=g(h),Y=i(h,w.symbol),G=w.line==="stop"?h.rules.stopLossPct:h.rules.takeProfitPct,le=(ue,he)=>{const xe=b(`?sell=${encodeURIComponent(w.symbol)}&share=${he}${N?"&practice=1":""}`);return xe?{text:ue,webApp:xe}:{text:ue,data:`sell:f:${w.symbol}:${he}:${L(N)}`}},X=a(h,N)+(w.line==="stop"?T.stop:T.profit)(Y,w.changePct,w.cost,w.value,G);return A(w.symbol)?{text:X,buttons:[[le(T.b.sellAll,100),le(T.b.sellHalf,50)],[{text:T.b.keep,data:`keep:${w.symbol}`}]]}:{text:X+T.untraded,buttons:[$(h)]}}function je(h){const w=g(h),N=h.alerts??[],{stopLossPct:T,takeProfitPct:Y}=h.rules;return{text:w.alerts(N.map(G=>w.alertLine(i(h,G.symbol),G.when,G.price)),T,Y),buttons:[...oa(N.map(G=>({text:`✕ ${w.alertShort(i(h,G.symbol),G.when,G.price)}`,data:`alert:del:${G.id}`}))),[{text:w.b.newAlert,data:"pick:alert"}],...T===null&&Y===null?[]:[[{text:w.b.lines,data:"rules"}]],$(h)]}}async function me(h,w){const N=g(h),T=await ae(w.symbol),Y=i(h,w.symbol);if(T===void 0)return{text:B(h,w.symbol),buttons:[[{text:N.b.again,data:`alert:c:${w.symbol}`}],$(h)]};const G=le=>({text:`${le>0?"+":"−"}${Math.abs(le)}%`,data:`alert:p:${w.symbol}:${le}`});return{text:N.pickAlertLine(Y,T),buttons:[[-20,-10,-5].map(G),[5,10,20].map(G),[{text:N.b.back,data:"pick:alert"}]],asks:{purpose:"alert",token:w}}}function We({price:h,pct:w,when:N,move:T},Y){const G=N==="below"?-1:1;return h===void 0?Y*(1+G*w/100):T&&h<Y/2?Y+G*h:h}const c=(h,w)=>h>w*Kn||h<w/Kn;async function u(h,w,N=!1,T=g(h).alertHead){const Y=g(h),{token:G}=w,le=i(h,G.symbol);if((h.alerts??[]).length>=Tr)return{text:Y.tooManyAlerts,buttons:[[{text:Y.b.alerts,data:"alerts"}]]};const X=await ae(G.symbol);if(X===void 0)return{text:B(h,G.symbol),buttons:[[{text:Y.b.again,data:`alert:c:${G.symbol}`}],$(h)]};const ue=We(w,X);if(!(ue>0))return{text:Y.noAmount,buttons:[$(h)]};const he=w.when??(ue>=X?"above":"below");if(he==="above"?X>=ue:X<=ue)return{text:Y.alertPassed(le,X),buttons:S(h,G.symbol)};if(!N&&c(ue,X))return{text:Y.alertFar(le,ue,X),buttons:[[{text:Y.b.yes,data:`alert:x:${G.symbol}:${ue}`,style:"primary"},{text:Y.b.no,data:`alert:c:${G.symbol}`}]]};const xe=w.price===void 0?.005:1e-9,Ne=h.alerts?.find(Ce=>Ce.symbol===G.symbol&&Ce.when===he&&Math.abs(Ce.price/ue-1)<xe),Se=Ne??{id:Hn(),symbol:G.symbol,when:he,price:ue,from:X,setAt:r()};return Ne||k.update(h.id,Ce=>Ce.alerts=[...Ce.alerts??[],Se]),{text:T+Y.alertSet(Y.alertLine(le,he,Se.price),X,(Se.price/X-1)*100)+(w.odd?Y.oddWords(w.odd):""),buttons:[[{text:Y.b.alerts,data:"alerts"},{text:Y.b.menu,data:"menu"}]]}}async function d(h,w){const N=await ae(w.token.symbol);if(w.side==="buy"&&N!==void 0&&w.price!==void 0&&!w.when&&c(w.price,N))return{guess:{kind:"buy",token:w.token,spend:String(w.price)}};const T=await u(h,w,!1,"");return{...T,text:`${g(h).notAlone}

${T.text}`}}function S(h,w){const{b:N}=g(h);if(!A(w))return[$(h)];const T=[h,h.practice].some(Y=>Y?.positions.some(G=>G.symbol===w));return[[{text:N.buy,data:`buy:c:${w}`},...T?[{text:N.sell,data:`sell:c:${w}`}]:[]]]}function U(h,w,N){const T=g(h);return{text:T.alertHit(i(h,w.symbol),w.price,N,(N/w.from-1)*100)+(A(w.symbol)?"":T.untraded),buttons:S(h,w.symbol)}}function H(h,w){k.update(h.id,N=>{N.alerts=N.alerts?.filter(T=>T.id!==w),N.plans=N.plans?.filter(T=>T.id!==w)})}const R=(h,w)=>({nextAt:jo(w,x(h),r()),late:Math.floor(te()*La)});function re(h){const w=g(h),N=h.plans??[];return{text:w.plans(N.map(T=>`${w.planLine(i(h,T.symbol),T.amount,w.when(T))}${T.practice?" 🧪":""}`)),buttons:[...N.map(T=>[{text:`✕ ${w.planShort(i(h,T.symbol),T.amount,T)}`,data:`plan:del:${T.id}`}]),[{text:w.b.newPlan,data:"pick:plan"}],$(h)]}}function de(h,w,N,T,Y){return N?T?ie(h,w,Number(N),T,Y):Fe(h,w,N,Y):ve(h,w,T,Y)}function ve(h,w,N,T){const Y=g(h),G=nn.filter(le=>le<=(h.rules.maxPerTrade??1/0));return{text:a(h,T)+Y.pickPlanAmount(i(h,w.symbol)),buttons:[G.map(le=>({text:`${le} ${oe}`,data:et(w.symbol,le,N,L(T))})),[{text:Y.b.back,data:"pick:plan"}]],asks:{purpose:"plan",token:w,...N&&{time:N}}}}function ke(h,w){const N=new Date(`${ja(x(h),r())}T00:00:00Z`);return{every:w,hour:9,minute:0,...w==="week"?{weekday:N.getUTCDay()}:w==="month"?{monthday:Math.min(28,N.getUTCDate())}:{}}}function Fe(h,w,N,T){const Y=g(h),G=le=>{const X=ke(h,le),ue=Y.when(X);return[{text:ue[0].toUpperCase()+ue.slice(1),data:et(w.symbol,N,X,L(T))}]};return{text:a(h,T)+Y.pickPlanEvery(i(h,w.symbol),Number(N)),buttons:[G("day"),G("week"),G("month"),[{text:Y.b.back,data:et(w.symbol,void 0,void 0,L(T))}]],asks:{purpose:"plan",token:w,spend:N}}}function ie(h,w,N,T,Y){const G=g(h);if(!(N>0))return{text:G.noAmount,buttons:[$(h)]};const{every:le,hour:X,minute:ue,weekday:he,monthday:xe}=T,Ne=(h.plans??[]).find(Te=>Te.symbol===w.symbol&&Te.amount===N&&Te.every===le&&Te.hour===X&&Te.minute===ue&&Te.weekday===he&&Te.monthday===xe&&Te.practice===!0===Y);if(Ne)return Ee(h,Ne);if((h.plans??[]).length>=Pr)return{text:G.tooManyPlans,buttons:[[{text:G.b.plans,data:"plans"}]]};const{maxPerTrade:Se}=h.rules;if(Se!==null&&N>Se){const Te=Nt(Se,!1,!0);return{text:a(h,Y)+G.noPlan+G.overTrade(Se,N),buttons:[...Te>=1?[[{text:G.planFor(Te),data:et(w.symbol,Te,T,L(Y))}]]:[],[{text:G.b.changeLimit,data:"rules"},...$(h)]]}}const Ce={id:Hn(),symbol:w.symbol,amount:N,every:le,hour:X,minute:ue,weekday:he,monthday:xe,...R(h,T),...Y?{practice:Y}:{}};return k.update(h.id,Te=>Te.plans=[...Te.plans??[],Ce]),Ee(h,Ce)}function Ee(h,w){const N=g(h),T=f(h);return{text:a(h,w.practice===!0)+N.planSet(N.planLine(i(h,w.symbol),w.amount,N.when(w)),D(h,w.nextAt),T&&ra(w.nextAt,T,l(h)),T||!b("")?"":N.countInUtc),buttons:[[{text:N.b.plans,data:"plans"},{text:N.b.menu,data:"menu"}]]}}function ct(h,w){const N=g(h);return{text:a(h,w.practice===!0)+N.planMissed(N.planLine(i(h,w.symbol),w.amount,N.when(w)),D(h,w.nextAt)),buttons:[[{text:N.b.plans,data:"plans"}]],quiet:!0}}function dt(h,w,N){const T=g(h),Y=w.practice===!0,G={text:T.b.stopPlan,data:`plan:del:${w.id}:x`};if(!A(w.symbol))return{text:a(h,Y)+T.planUntraded(T.planLine(i(h,w.symbol),w.amount,T.when(w))),buttons:[[G]]};const le=b(`?plan=${w.id}${Y?"&practice=1":""}`);return{text:a(h,Y)+T.planDue(i(h,w.symbol),w.amount,T.when(w),N),buttons:[[le?{text:T.b.approveOnPhone,webApp:le,style:"success"}:{text:T.b.buyNow,data:`plan:go:${w.id}`,style:"success"}],[{text:T.b.skip,data:`plan:skip:${w.id}`},G]]}}async function ms(h,w){const N=g(h),T=h.plans?.find(X=>X.id===w),Y=A(T?.symbol);if(!T||!Y||!(T.practice?h.practice:m(h)))return{reply:E(h,T?.symbol)};const G=T.order===void 0?void 0:k.order(T.order);if(G&&G.createdAt>=(T.askedAt??0)){if(G.status==="pending"&&r()<=G.expiresAt)return{order:G,reply:t(h,G)};if(n(G))return{reply:{text:N.planGoing,buttons:[$(h)]}};const X={text:N.b.onceMore,data:`buy:a:${T.symbol}:${T.amount}:${L(T.practice===!0)}`};if(G.status==="filled")return{reply:{text:a(h,T.practice===!0)+N.planDone(D(h,G.createdAt)),buttons:[[X],$(h)]}}}const le=await o(h,Y,T.amount,T.practice===!0);return le.order&&k.update(h.id,()=>T.order=le.order.id),le}const Ot=new Map;function bs(h,w=""){const N=`${h.id}:${w}`,T=Ot.get(N)??ms(h,w).finally(()=>Ot.delete(N));return Ot.set(N,T),T}return{tick:P,moments:ge,alerts:je,pickAlertLine:me,setAlert:u,instead:d,drop:H,plans:re,planNext:de,offerPlan:bs}}const zt=10*6e4,Gn=864e5,Er=10;function Nr(e){const{words:t,known:n}=St(e);return e.length<=300&&!/\S{31}/.test(e)&&n<t*.8}class Cr{desk;choose;menus;orders;look;standing;phone;chain;asked;pieces;unread;helper;constructor(t){this.desk=fr(t),this.helper={one:new _n(15,Gn,this.desk.clock),all:new _n(500,Gn,this.desk.clock)},this.asked=new qt(zt,this.desk.clock),this.pieces=new qt(zt,this.desk.clock),this.unread=new qt(zt,this.desk.clock),t.store.whenLeaving(o=>[this.asked,this.pieces,this.unread].forEach(s=>s.drop(o))),this.choose=pr(this.desk),this.menus=vr(this.desk,this.choose),this.look=$r(this.desk),this.orders=ur(this.desk,this.look.ahead),this.standing=Br(this.desk,this.orders,this.look.betterMoment);const n=Za(this.desk);this.phone=Ar(this.desk,this.orders,n),this.chain=tr(this.desk,this.orders,n)}hasAccount=t=>this.desk.hasAccount(t);practising=t=>this.desk.practising(t);see(t,n,o=""){const s=this.desk.store.meet(t);(!s.lang||s.blocked)&&this.desk.store.update(t,a=>{a.lang??=Oa(n),a.blocked=void 0}),this.setZone(t,o)}setZone(t,n){const o=this.desk.store.user(t);n.length>60||o.tz===n||!Ua(n)||this.desk.store.update(t,s=>{s.tz=n;const a=this.desk.clock();for(const r of s.plans??[])r.nextAt>a&&(r.nextAt=jo(r,n,a))})}setLang(t,n){this.menus.setLang(t,n)}async onStart(t,n=""){const o=this.desk.store.meet(t);return this.asking(o,[n==="practice"&&!this.desk.practising(o)?this.menus.startPractice(o):this.home(o)])}async onText(t,n,o=0){const s=this.desk.store.meet(t),a=la(n);if(a)return this.asking(s,[this.menus.secretSeen(s,a)]);const r=Dn(this.desk.chain,n,this.questionTo(s)),i=this.inPieces(s.id,n,r,o);return i?this.asking(s,[this.menus.secretSeen(s,"words",i)]):this.asking(s,await this.askHelper(s,n,r)??await this.answer(s,n,r))}inPieces(t,n,o,s){const{words:a,known:r}=St(n);if(r<a&&this.pieces.drop(t),r<a||a===0)return;const i=o.kind==="unknown",m=this.pieces.of(t)??{words:0,messages:[]},f=m.words+(i?a:0),l=i&&f>=Er;return this.pieces.note(t,{words:f,messages:l?[]:[...m.messages,s]}),l?m.messages:void 0}home=t=>this.desk.ready(t)?this.menus.menu(t):this.menus.welcome(t);asking(t,n){const o=n.at(-1)?.asks;return o?this.asked.note(t.id,{question:o,practice:this.desk.practising(t)}):this.asked.drop(t.id),n}questionTo(t){const n=this.asked.of(t.id);return n?.practice===this.desk.practising(t)?n.question:void 0}async askHelper(t,n,o){const{understand:s}=this.desk.o;if(!(o.kind==="unknown"&&(o.reason==="unclear"||o.reason==="no-token"))||!s||t.askClaude===!1||!this.desk.ready(t)||!Nr(n))return;if(!t.askClaude)return this.unread.note(t.id,n),[this.menus.offerClaude(t,(await this.answer(t,n,o))[0])];if(!this.helper.one.take(t.id)||!this.helper.all.take("all"))return;const r=await s(n).catch(()=>null);if(r?.kind==="buy"||r?.kind==="sell")return[this.choose.confirm(t,r,[],!0)];const i=this.desk.words(t);return(await this.answer(t,n,r??o)).map(m=>({...m,text:m.text+(r?i.readByClaude:i.claudeToo)}))}async setClaude(t,n){const o=n==="now"?this.unread.of(t.id):void 0;if(this.unread.drop(t.id),this.desk.store.update(t.id,a=>a.askClaude=n!=="off"),!o)return this.menus.claudeSet(t,n);const s=Dn(this.desk.chain,o);return(await this.askHelper(t,o,s)??await this.answer(t,o,s))[0]}async answer(t,n,o){const s=this.desk.words(t);switch(o.kind){case"menu":return[this.home(t)];case"thanks":return[{text:s.thanks}];case"help":return[this.menus.help(t)];case"tokens":return[this.choose.list(t)];case"practice":return[this.menus.startPractice(t)];case"forget":return[this.menus.askForget(t)];case"language":return[this.menus.changeLang(t,/한국어|한글|korean/i.test(n)?"ko":/english|영어/i.test(n)?"en":void 0)];case"unknown":{const{words:a,known:r}=St(n);if(o.reason==="unclear"&&a>=3&&r===a)return[this.menus.maybeWords(t)];break}}if(!this.desk.ready(t))return[this.menus.welcome(t,s.noAccount)];switch(o.kind){case"buy":case"sell":case"plan":return[await this.next(t,{...o,purpose:o.kind})];case"pick":return[await this.next(t,o)];case"unsure":return[this.choose.confirm(t,o.guess,o.odd)];case"alert":return[await this.standing.setAlert(t,o)];case"when":{const a=await this.standing.instead(t,o);return["guess"in a?this.choose.confirm(t,a.guess,o.odd??[]):a]}case"cancel":return this.orders.cancelOpen(t,o.token?.symbol);case"leave":return[this.desk.practising(t)&&this.desk.mode==="live"?this.menus.leavePractice(t):this.menus.menu(t)];case"balance":return[await this.menus.balance(t)];case"eye":return[this.look.eye(t)];case"deposit":return[this.menus.deposit(t)];case"withdraw":return[this.menus.withdraw(t)];case"rules":return[this.menus.settings(t)];case"alerts":return[this.standing.alerts(t)];case"plans":return[this.standing.plans(t)];case"unknown":return[this.menus.unknown(t,o.reason,o.word)]}}async next(t,n,o=this.desk.practising(t)){const{purpose:s,token:a,spend:r,fraction:i}=n;switch(s){case"buy":return a?r?(await this.orders.makeBuy(t,a,Number(r),o)).reply:this.choose.pickAmount(t,a):this.choose.pickCoin(t,{...n,purpose:s});case"sell":{const m=this.desk.money(t,o).positions,f=a??(i&&m.length===1?this.desk.tokenOf(m[0].symbol):void 0);return f?i?(await this.orders.makeSell(t,f,i,o)).reply:this.choose.pickShare(t,f):this.choose.pickHolding(t,i)}case"alert":return a?this.standing.pickAlertLine(t,a):this.choose.pickCoin(t,{...n,purpose:s});case"plan":return a?this.standing.planNext(t,a,r,n.time,o):this.choose.pickCoin(t,{...n,purpose:s})}}async onButton(t,n){const o=this.desk.store.meet(t),s=n.startsWith(Oe),a=await this.press(o,s?n.slice(Oe.length):n);return this.asking(o,[{...a,...!s&&{edit:!0}}])}async press(t,n){const o=this.desk.words(t),[s,a,r,i,m,f]=n.split(":");switch(s){case"menu":return this.desk.ready(t)?this.menus.menu(t):this.menus.welcome(t);case"lang":return this.menus.changeLang(t,a==="ko"||a==="en"?a:void 0);case"practice":return a==="off"?this.menus.leavePractice(t):a==="top"?this.menus.addPretendMoney(t):this.menus.startPractice(t);case"help":return this.menus.help(t);case"tokens":return this.choose.list(t);case"forget":return a==="yes"?this.menus.forget(t):this.menus.askForget(t);case"claude":if(this.desk.o.understand)return this.setClaude(t,a);break;case"wasme":return this.menus.wasMe(t);case"notme":return this.menus.notMe(t)}if(!this.desk.ready(t))return this.menus.welcome(t,o.noAccount);const l=this.desk.tokenOf(r),E=Number(i)>0?i:void 0,L=D=>D==="p"&&t.practice?!0:D==="r"&&this.desk.hasAccount(t)?!1:void 0;switch(s){case"more":return this.menus.more(t);case"bal":return this.menus.balance(t);case"eye":return this.look.eye(t);case"wait":return this.waitForCrowd(t.id,a);case"unwait":return this.look.stopWaiting(t);case"search":return this.look.searched(t);case"dep":return this.menus.deposit(t);case"wd":return this.menus.withdraw(t);case"pick":if(a==="buy"||a==="alert"||a==="plan")return this.choose.pickCoin(t,{purpose:a,shelf:r,spend:E,time:qn(m)});break;case"buy":{const D=L(m);if(!a||a==="c"&&l)return this.next(t,{purpose:"buy",token:l});if(a==="a"&&l&&E&&D!==void 0)return this.next(t,{purpose:"buy",token:l,spend:E},D);break}case"sell":{const D=L(m);if(!a||a==="c"&&l)return this.next(t,{purpose:"sell",token:l});if(a==="f"&&l&&Number(E)<=100&&D!==void 0)return this.next(t,{purpose:"sell",token:l,fraction:Number(E)/100},D);break}case"drop":return{text:o.cancelled,buttons:[[{text:o.b.menu,data:"menu"}]]};case"keep":{const D=this.desk.tokenOf(a);if(D)return{text:o.kept(this.desk.coin(t,D.symbol)),buttons:[this.desk.toMenu(t)]};break}case"alerts":return this.standing.alerts(t);case"alert":if(a==="c"&&l)return this.next(t,{purpose:"alert",token:l});if(a==="p"&&l&&Number(i))return this.standing.setAlert(t,{token:l,pct:Math.abs(Number(i)),when:Number(i)>0?"above":"below"});if(a==="x"&&l&&E)return this.standing.setAlert(t,{token:l,price:Number(E)},!0);if(a==="del")return this.standing.drop(t,r),this.standing.alerts(t);break;case"plans":return this.standing.plans(t);case"plan":if(a==="s"&&l){const D=L(f);if(D!==void 0)return this.next(t,{purpose:"plan",token:l,spend:E,time:qn(m)},D)}if(a==="go")return(await this.standing.offerPlan(t,r)).reply;if(a==="skip")return{text:o.planSkipped,buttons:[this.desk.toMenu(t)]};if(a==="del")return this.standing.drop(t,r),i?{text:o.planStopped,buttons:[this.desk.toMenu(t)]}:this.standing.plans(t);break;case"rules":return this.menus.settings(t);case"rule":return this.menus.ruleChoices(t,a);case"set":if(this.menus.setRule(t,a,r==="off"?null:Number(r)))return this.menus.settings(t,o.ruleSet);break;case"cover":return this.menus.setCover(t,a!=="off"),this.menus.settings(t,o.ruleSet);case"ok":return(await this.orders.approvePractice(t.id,a)).reply;case"no":return this.orders.cancel(t,a);case"less":return(await this.orders.sellLess(t,a)).reply}return this.desk.leadsNowhere(t,r)}practice(t,n){const o=this.desk.store.user(t);n==="off"?this.menus.leavePractice(o):n==="top"?this.menus.addPretendMoney(o):this.menus.startPractice(o)}async offer(t,n){const o=this.desk.store.user(t);return(n.practice===!0?!o.practice:!this.desk.hasAccount(o))?{reply:{text:this.desk.words(o).noAccount}}:n.plan?this.standing.offerPlan(o,n.plan):n.less?this.orders.sellLess(o,n.less):this.orders.offerSale(o,n)}waitForCrowd(t,n){const o=this.desk.store.user(t);return n&&this.orders.cancel(o,n),this.look.waitForCrowd(o)}stopWatching=t=>this.menus.stopWatching(this.desk.store.user(t));dropPlanned=(t,n)=>this.standing.drop(this.desk.store.user(t),n);setRule=(t,n,o)=>this.menus.setRule(this.desk.store.user(t),n,o);setCover=(t,n)=>this.menus.setCover(this.desk.store.user(t),n);openOrder=(t,n)=>this.orders.openOrder(t,n);approvePractice=(t,n)=>this.orders.approvePractice(t,n);overLimit(t,n,o){const s=this.desk.store.user(t);return o?s.practice&&this.orders.overLimit(s,n,!0):this.orders.overLimit(s,n,!1)}practiceTrade=(t,n,o,s)=>this.orders.practiceTrade(t,n,o,s);practiceSend=(t,n,o,s)=>this.orders.practiceSend(t,n,o,s);onAccount=(t,n,o)=>this.phone.onAccount(t,n,o);isWatched=(t,n)=>this.phone.isWatched(t,n);takeOrder=(t,n,o)=>this.phone.takeOrder(t,n,o);giveBack=(t,n,o)=>this.phone.giveBack(t,n,o);onOrder=(t,n,o)=>this.phone.onOrder(t,n,o);onStep=(t,n)=>this.phone.onStep(t,n);search=t=>this.look.search(this.desk.store.user(t));coins=()=>vs(this.desk.chain);marks=()=>this.desk.o.crowd?.marks??[];onBalances=(t,n,o)=>this.chain.onBalances(t,n,o);onDepositWaiting=(t,n)=>this.chain.onDepositWaiting(t,n);lacks=(t,n)=>this.chain.lacks(t,n);tick=()=>this.standing.tick();moments=()=>this.standing.moments();totals(){const t=this.desk.store.users();return{accounts:t.filter(this.desk.hasAccount).length,trades:this.desk.store.counted("trades"),practising:t.filter(n=>n.practice).length,practiceTrades:this.desk.store.counted("practiceTrades")}}}const _t=5*6e4,Vn=e=>Number.isFinite(e)?e:void 0,Qn=1.5,Xn=(e,t)=>e>t*Qn||t>e*Qn;class Ir{constructor(t,n=(a,r)=>fetch(a,r),o=2e4,s=Date.now){this.chain=t,this.fetchFn=n,this.maxAgeMs=o,this.now=s}cache=new Map;doubted=new Map;readAt=-1/0;troubledSince;gaps=new Map;reading;async prices(t){return Object.fromEntries(Object.entries(await this.market(t)).map(([n,o])=>[n,o.price]))}noneSince(t){return this.gaps.get(t)}age(t){return Math.abs(this.now()-t)}async market(t){t.length&&this.age(this.readAt)>this.maxAgeMs&&await(this.reading??=this.readAll().finally(()=>this.reading=void 0));const n={};for(const o of t){const s=this.cache.get(o);s&&this.age(s.at)<=_t&&(n[o]={price:s.price,day:s.day,hour:s.hour})}return n}async readAll(){const t=Array.from({length:Math.ceil(this.chain.tokens.length/30)},(s,a)=>this.chain.tokens.slice(a*30,a*30+30)),n=await Promise.all(t.map(s=>this.read(s).catch(()=>{}))),o=this.now();n.every(s=>s!==void 0)&&n.some(Boolean)?(this.readAt=o,this.troubledSince=void 0):this.troubledSince??=o;for(const{symbol:s}of this.chain.tokens){const a=this.cache.get(s)?.at;a!==void 0&&this.age(a)<=_t?this.gaps.delete(s):this.gaps.has(s)||this.gaps.set(s,a??o)}}async read(t){const n=await co(8e3,async a=>{const r=await this.fetchFn(`https://api.dexscreener.com/tokens/v1/bsc/${t.map(i=>i.address).join(",")}`,{signal:a});return r.ok?await r.json():void 0});if(!Array.isArray(n))return;const o=new Map;for(const a of n){const r=String(a?.baseToken?.address).toLowerCase(),i=Number(a?.priceUsd),m=Number(a?.liquidity?.usd)||0;i>0&&i<1/0&&m>=(o.get(r)?.liquidity??0)&&o.set(r,{price:i,liquidity:m,day:Vn(a?.priceChange?.h24),hour:Vn(a?.priceChange?.h1)})}const s=t.flatMap(a=>{const r=o.get(a.address.toLowerCase());return r?[{symbol:a.symbol,m:r}]:[]});for(const{symbol:a,m:r}of s)this.believes(a,r.price)&&this.cache.set(a,{price:r.price,day:r.day,hour:r.hour,at:this.now()});return s.length}believes(t,n){const o=this.cache.get(t),s=this.doubted.get(t);return o!==void 0&&this.age(o.at)<=_t&&Xn(n,o.price)&&(s===void 0||Xn(n,s))?(this.doubted.set(t,n),!1):(this.doubted.delete(t),!0)}}const Or={USDT:1,USDC:1,USD1:1,USDe:1,WBNB:880,ETH:3900,XAN:.031,XAUM:4180,LINK:21.4,UNI:9.8,AAVE:265,WLFI:.19,PEPE:94e-7,FLOKI:71e-6,BABYDOGE:12e-10,CHEEMS:11e-7,$BANANA:.0062,MUBARAK:.027,TUT:.019,BROCCOLI:.024,哈基米:.0432,龙虾:.0118,币安人生:.152,QQQB:612,SPCXB:418,SPYB:688,CRCLB:121,MUB:141,TSLAB:402,NVDAB:188,SNDKB:96,MSTRB:334,GMEB:27.6,AAPLB:266,BNCB:14.2};class Lr{table;constructor(t=Or){this.table={...t}}set(t,n){this.table[t]=n}async prices(t){const n={};for(const o of t)this.table[o]!==void 0&&(n[o]=this.table[o]);return n}}const Dr={success:"go",primary:"next",danger:"alarm",plain:""},Ur=/(<blockquote(?: expandable)?>[\s\S]*?<\/blockquote>)/,jr=/(<\/?(?:b|i|tg-spoiler)>|<\/?tg-time[^>]*>|<code>[\s\S]*?<\/code>)/,rn=e=>e.replace(/^<[^>]*>|<\/[^>]*>$/g,""),Kt=(e,t)=>e.replace(/&(?!(?:amp|lt|gt|#\d+);)/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/%(?=\p{L})/gu,"%⁠").replace(/█+/g,n=>Et(t.hidden,n.length*.62));function bt(e,t,n){const o=s=>{if(s==="<tg-spoiler>")return`<button type="button" class="veil" aria-label="${W(t.covered)}"><span>`;if(s==="</tg-spoiler>")return"</span></button>";if(/^<\/?tg-time/.test(s))return"";if(/^<\/?[bi]>$/.test(s))return s;if(!s.startsWith("<code>"))return Kt(s,t);const a=rn(s);return n?`<button type="button" class="say" data-say="${W(Ws(a))}">${Kt(a,t)}</button>`:`<code>${Kt(a,t)}</code>`};return e.split(jr).map(o).join("")}const Wr=(e,t)=>`<div class="paper s draw">${e.split(`
`).map(n=>n.split(/ {2,}|: /)).map(([n,...o])=>Ie(bt(n,t,!1),bt(o.join(" "),t,!1))).join("")}</div>`;function Fr(e,t){const[n,...o]=e.split(`
`);return`<details class="fold"><summary><span class="t">${bt(n,t,!1)}</span></summary><span class="t">${bt(o.join(`
`),t,!1)}</span></details>`}const Vo=(e,t,n=!1)=>e.split(Ur).map(o=>{if(o.startsWith("<blockquote>"))return Wr(rn(o),t);if(o.startsWith("<blockquote"))return Fr(rn(o),t);const s=o.replace(/^\n+|\n+$/g,"");return s.trim()?`<span class="t">${bt(s,t,n)}</span>`:""}).join("");function Qo(e){const t=e.contains(document.activeElement);e.querySelectorAll(".veil").forEach((n,o)=>{const s=document.createElement("span");s.className="seen",s.append(...n.firstElementChild.childNodes),n.replaceWith(s),!(o||!t)&&(s.tabIndex=-1,s.focus({preventScroll:!0}))})}const Rr={title:"AnomaEASY: everyone sees the trade, not who made it",about:"A Telegram bot that trades on BNB Chain inside AnomaPay, a private payment system. The public record shows what was traded, how much and when, never who did it. Try the real bot on this page with pretend money.",otherLang:"한국어",langLabel:"Change language",menu:"Menu",nav:{seen:"What others see",how:"How it works",limits:"What it cannot hide"},source:"Source code",wallet:{have:"Your wallet is in this browser.",open:"Open it"},paper:{cap:"BNB Chain public record",anyone:"anyone can read",time:"Time",paid:"Paid",got:"Got",trader:"Trader",hidden:"hidden",covered:"Covered. Press to see it."},eyes:{mine:"You see",others:"Others see"},key:{mine:"Yours",naked:"Exposed",glass:"Hidden"},film:{name:"The film about AnomaEASY",close:"Close",subtitles:{en:"English",ko:"Korean"}},hero:{one:"Everyone sees the trade.",two:["Not ","who"," made it."],sub:"A Telegram bot for memecoins, stock tokens and coins on BNB Chain. It trades inside AnomaPay, a private payment system, so your wallet address is on none of your trades.",telegram:"Open in Telegram",app:"Open the app",film:"Watch the film",length:"2:16",soon:"The Telegram bot is not live yet. You can try the real bot in the chat on this page, and the app works without it.",out:"This is what the public record says",outYours:"You just traded. With real money, the public record would say this",outNote:"An ordinary bot writes your wallet address where this one covers it.",example:"example",now:"just now",own:"Your chat and balance: not on the public record",shut:"Strangers see nothing of this side",real:"This is the bot’s real code, running inside this page."},chat:{label:"Try the bot",prices:{none:"pretend money",live:"live prices, pretend money",made:"example prices, pretend money"},madeUp:"The price source does not answer right now, so this page uses example prices.",again:"Start over",placeholder:"Type to the bot",send:"Send",typing:"The bot is typing",failed:"Something went wrong here. Please try that again.",first:["buy 10 PEPE","buy 25 Tesla","alert BNB +5%"],traded:["what others see","balance"],fallen:["what others see","buy 5 BNB every day at 9","limits"],fall:(e,t)=>`Make ${e} fall ${t}%`,fell:(e,t)=>`You made ${e} fall ${t}%, on this page only`},look:{head:"Now look yourself up",sub:"Anyone can search any address on BNB Chain. No login, no permission, and you never find out who did.",example:"This is an example. Make a trade in the chat above, and your own will be here.",yours:"These are the practice trades you just made above. With real money it would look like this.",address:"example address",ordinary:"With an ordinary trading bot",here:"With AnomaEASY",in:"Money in",bought:"Trades",holds:"Holds now",result:"Profit or loss",into:e=>`${e} USDT into AnomaPay`,came:e=>`${e} USDT`,ordinaryNote:"Whoever finds this address sees all of it, forever, and can copy each trade as it happens.",hereNote:"They see that money went into AnomaPay. The trades after that do not carry this address.",copy:'Copying is automatic by now. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode’s public guide</a> builds a BNB Chain bot that repeats the purchases of any wallet you point it at.'},hide:{head:"How well hidden?<br>The bot tells you.",sub:"How well you are hidden varies. If you put money in and trade a minute later, a stranger can guess that it was you. Wait, and other users come in between, which makes it harder.",put:"You put in 100 USDT and trade",later:"later",amounts:["10 USDT","All of it"],waits:["1 minute","10 minutes","1 hour","6 hours","1 day","3 days","1 week"],wait:"How long you wait",amount:"How much you trade",ask:"Could a stranger tell that it was you?",dots:(e,t,n)=>e==="0"?"Nobody else leaves a hidden record in that time.":t<2?`Other users leave about ${e==="1"?"one hidden record":`${e} hidden records`} in that time, with a single deposit or payment. That is the other dot.`:`Other users leave about ${e} hidden records in that time, with some ${t} deposits, payments and trades. Each dot is ${n>1?`${n} of them`:"one of them"}.`,find:"Which one is you?",counted:(e,t,n)=>`Counted on BNB Chain just now: ${e} hidden records, ${t} from the last 24 hours, ${n} from the last 7 days.`,older:(e,t,n)=>`Counted on BNB Chain on December 22, 2026: ${e} hidden records, ${t} from 24 hours, ${n} from 7 days.`,rule:"This is the same rule the bot uses. It is a rule of thumb and can be wrong: it counts records, not people."},steps:{head:"From Start to your first trade",sub:"Five taps to a first practice trade. With real money it is seventeen, besides the steps at your exchange. Six of them are for writing down and checking your 24 words.",list:[["Open an account","One tap. No name, no email, no waiting. The key that moves money is made on your phone and stays there."],["Put in a little USDT","Send it to your own deposit address from an exchange or a wallet. The bot tells you when it is there, and one tap moves it in. The first time, that address also needs about a cent of BNB for the network fee."],["Order in the chat, approve in the app","Type “buy 10 PEPE” or tap a button. The app shows what you get, what it costs and what others will see. Money moves only when you press “Approve”."],["Check what others see","About a minute later the trade is done. One switch shows your account the way others see it."]],alt:["The first screen of the app, with the button that opens an account","The deposit screen","The approval screen, with the button that moves the money","The account as others see it, covered with black glass"]},who:{head:"The bot can look.<br>Only your phone can pay.",sub:"The bot’s server keeps view-only keys, so it can see your balance and warn you in time. The key that moves money is created on your phone and never leaves it.",cols:["What you have","What you trade","Who you are","Can spend it"],rows:[["You","all of it","all of it","only you know","Yes, by approving"],["The bot’s server","sees it, to warn you in time","sees it","your Telegram account","No"],["Telegram","only what the chat says","only what the chat says","your Telegram account","Not from its servers"],["AnomaPay’s servers","can add it up from your trades","see it, to hide who did it","no name, but your deposit address and IP address","No"],["Public servers the app asks","only what waits at your deposit address","the trade, not whose it is","your IP address, and one of them your deposit address","No"],["Everyone else","#","the trade, not whose it is","#","No"]],prove:"Do not take our word for it",proveSub:"<code>npm run prove:server</code> opens an account the way a phone does, takes everything the server was given, and tries to spend with it. It cannot.",cases:{head:"What happens to bots that can pay",list:[["$3 million",'drained from 11 users of <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a>, September 2024'],["$953,000",'drained from 48 wallets of <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> users, October 2026']],end:"If a bot can send your money, so can whoever breaks into it. Both promised to pay it back."}},first:{head:"It speaks first.<br>It never trades alone.",sub:"Prices move while you work and while you sleep. The bot watches, tells you, and waits for your answer.",note:"Three of its real messages, with example numbers. What tells of your coins comes covered, so nobody reads it on your lock screen. Tap to see it.",shelf:e=>`${e} things to trade`,shelfSub:"All paid in USDT, all inside AnomaPay. Tap one to try it in the chat.",memes:"Memecoins",stocks:"Stock tokens",coins:"Coins and gold"},limits:{head:"What it cannot hide",sub:"Better to hear it here than to find out later.",list:[["The trade itself","What was swapped, how much and when is in the public record. Only your address is missing."],["Money going in and out","Your deposit address and the address you send to are ordinary ones. Everyone can see them, and the amounts."],["A small crowd","AnomaPay on BNB Chain is young. In December 2026 other users made about fifteen deposits and payments a day there, and now and then a trade. The fewer they are, the easier a guess. That is why the bot counts them for you."],["AnomaPay’s own servers","They do the work that hides you. So they see each trade and payment with its amounts, know your deposit address, and can add up what you have. They get no name, and no key that moves money."],["The bot’s server","It can read your balance, and the app inside Telegram comes from it. Someone who breaks in cannot pay with what is there, but could show you a changed app the next time you open it."],["Telegram","It keeps chats with bots on its servers, so it could read your orders and the bot’s answers. Its app on your phone also keeps your key, so you trust it the way you trust the phone. If you use the app without the bot, neither Telegram nor the bot’s server sees anything. Then nobody warns you either."]]},ask:{head:"Questions",list:[["Did Anoma or Binance make this?","No. AnomaEASY is an independent, open-source project. It uses AnomaPay’s public servers and Anoma’s open-source toolkit. The stock tokens are Binance’s."],["What does it cost?","The bot takes nothing. AnomaPay charges a fee for carrying out a trade. It was about 0.03 USDT when we traded for real. The app shows the fee before you approve."],["How long does a trade take?","About a minute. That is how long AnomaPay needs to hide who did it, so this is not a tool for being first. You can close the app, and the bot tells you when it is done."],["What if I lose my phone?","Your 24 words bring everything back on a new one. Without the words nobody can do that: not the bot, and not us."],["What if the bot disappears?","Your money is in AnomaPay, not with the bot. The app works without it in any browser, and all of the code is public."],["Where does it work?","Wherever AnomaPay serves. It does not serve the United States, for example. Practice works everywhere."],["Should I use a lot of money?","No. This is new and nobody has audited it. A real deposit and a real trade have gone through, with very little money. Start like that."]]},end:{head:"Let them look.",sub:"The trade is there for everyone. Who made it is not.",unofficial:"Unofficial and open source, not made by Anoma, AnomaPay, Binance or Telegram. It takes no fee itself; AnomaPay does. For adults (18+) and personal use.",entry:"An entry to the BNB Chain Privacy Hackathon, AnomaPay track.",licence:"MIT licence"}},Hr={title:"AnomaEASY: 거래는 보여도, 누군지는 안 보입니다",about:"거래한 사람을 가려 주는 결제 시스템 AnomaPay 안에서 거래하는 BNB Chain 텔레그램 봇입니다. 공개 기록에는 무엇을 얼마나 언제 거래했는지가 남고, 누가 했는지는 남지 않습니다. 이 페이지에서 가짜 돈으로 진짜 봇을 써 보세요.",otherLang:"English",langLabel:"언어 바꾸기",menu:"메뉴",nav:{seen:"남이 보는 것",how:"쓰는 순서",limits:"숨겨 주지 못하는 것"},source:"소스 코드",wallet:{have:"이 브라우저에 내 지갑이 있습니다.",open:"지갑 열기"},paper:{cap:"BNB Chain 공개 기록",anyone:"누구나 봄",time:"시각",paid:"낸 것",got:"받은 것",trader:"거래한 사람",hidden:"가려짐",covered:"가려짐. 누르면 보입니다."},eyes:{mine:"내가 보는 것",others:"남이 보는 것"},key:{mine:"내 것",naked:"드러난 것",glass:"가려진 것"},film:{name:"AnomaEASY 소개 영상",close:"닫기",subtitles:{en:"영어",ko:"한국어"}},hero:{one:"거래는 보여도,",two:["","누군지","는 안 보입니다."],sub:"BNB Chain의 밈코인, 주식 토큰, 코인을 사고파는 텔레그램 봇입니다. 거래한 사람을 가려 주는 결제 시스템 AnomaPay를 써서, 어느 거래에도 내 지갑 주소가 남지 않습니다.",telegram:"텔레그램에서 열기",app:"앱 열기",film:"영상 보기",length:"2분 16초",soon:"텔레그램 봇은 아직 열지 않았습니다. 이 페이지의 채팅창에서 진짜 봇을 써 볼 수 있고, 앱은 봇 없이도 쓸 수 있습니다.",out:"공개 기록에는 이렇게 남습니다",outYours:"방금 거래하셨습니다. 진짜 돈이었다면 공개 기록에 이렇게 남습니다",outNote:"보통 봇은 여기 가려진 자리에 내 지갑 주소를 적습니다.",example:"예시",now:"방금",own:"대화와 잔고는 공개 기록에 없습니다",shut:"이쪽은 남에게 보이지 않습니다",real:"진짜 봇 코드가 이 페이지 안에서 돌고 있습니다."},chat:{label:"봇 써 보기",prices:{none:"가짜 돈",live:"진짜 가격, 가짜 돈",made:"예시 가격, 가짜 돈"},madeUp:"지금 가격을 받아 오지 못해서, 이 페이지는 예시 가격을 씁니다.",again:"처음부터",placeholder:"봇에게 보내기",send:"보내기",typing:"봇이 쓰는 중",failed:"여기서 문제가 생겼습니다. 다시 한 번 해 주세요.",first:["페페 10달러 사","테슬라 25달러 사","비앤비 5% 오르면 알려줘"],traded:["남이 보는 것","잔고"],fallen:["남이 보는 것","매일 9시 비앤비 5달러 사줘","한도"],fall:(e,t)=>`${e} ${t}% 떨어뜨려 보기`,fell:(e,t)=>`${e} 가격을 ${t}% 떨어뜨렸습니다. 이 페이지에서만 그렇습니다`},look:{head:"이제 나를 검색해 보세요",sub:"BNB Chain에서는 누구나 아무 주소나 검색할 수 있습니다. 로그인도 허락도 필요 없고, 누가 봤는지 나는 알 수 없습니다.",example:"이것은 예시입니다. 위 채팅창에서 거래해 보면 그 거래가 여기에 나옵니다.",yours:"위에서 방금 하신 연습 거래입니다. 진짜 돈이었다면 이렇게 보입니다.",address:"예시 주소",ordinary:"보통 거래 봇을 썼다면",here:"AnomaEASY를 썼다면",in:"들어온 돈",bought:"거래",holds:"지금 가진 것",result:"손익",into:e=>`AnomaPay에 ${e} USDT 넣음`,came:e=>`${e} USDT`,ordinaryNote:"이 주소를 찾은 사람은 전부를 계속 볼 수 있고, 거래할 때마다 따라 할 수 있습니다.",hereNote:"AnomaPay에 돈이 들어간 것까지는 보입니다. 그다음 거래에는 이 주소가 남지 않습니다.",copy:'따라 사는 일은 이미 자동입니다. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode의 공개 안내서</a>대로 하면, 정해 둔 지갑이 사는 것을 그대로 따라 사는 BNB Chain 봇이 만들어집니다.'},hide:{head:"얼마나 잘 숨었는지도<br>봇이 말해 줍니다",sub:"얼마나 잘 숨는지는 그때그때 다릅니다. 돈을 넣고 1분 뒤에 거래하면 남이 나라고 짐작할 수 있습니다. 기다리면 그사이 다른 이용자들도 AnomaPay를 써서 짐작하기 어려워집니다.",put:"100 USDT를 넣고, 거래는",later:"뒤에",amounts:["10 USDT","전부"],waits:["1분","10분","1시간","6시간","하루","3일","일주일"],wait:"기다리는 시간",amount:"거래하는 금액",ask:"누가 했는지 남이 알 수 있을까요?",dots:(e,t,n)=>e==="0"?"그사이 숨은 기록을 남기는 다른 이용자가 없습니다.":t<2?`그사이 다른 이용자들이 숨은 기록을 ${e}개쯤 남깁니다. 입금이나 송금 한 건입니다. 나머지 점 하나가 그것입니다.`:`그사이 다른 이용자들이 숨은 기록을 ${e}개쯤 남깁니다. 입금, 송금, 거래를 합쳐 ${t}건쯤입니다. 점 하나가 그중 ${n>1?`${n}건`:"한 건"}입니다.`,find:"어느 것이 나일까요?",counted:(e,t,n)=>`방금 BNB Chain에서 센 숫자입니다. 숨은 기록 ${e}개, 그중 최근 24시간 ${t}개, 최근 7일 ${n}개.`,older:(e,t,n)=>`2026년 12월 22일에 BNB Chain에서 센 숫자입니다. 숨은 기록 ${e}개, 그중 24시간 ${t}개, 7일 ${n}개.`,rule:"봇도 같은 규칙을 씁니다. 사람 수가 아니라 기록 수를 센 어림짐작이라 틀릴 수 있습니다."},steps:{head:"시작부터 첫 거래까지",sub:"첫 연습 거래까지 다섯 번 누릅니다. 진짜 돈이면 거래소에서 누르는 것을 빼고 열일곱 번이고, 그중 여섯 번은 24개 단어를 적고 확인하는 데 씁니다.",list:[["계좌를 엽니다","한 번 누르면 됩니다. 이름도 이메일도 기다림도 없습니다. 돈을 움직이는 열쇠는 내 폰에서 만들어지고 거기에만 있습니다."],["USDT를 조금 넣습니다","거래소나 지갑에서 내 입금 주소로 보냅니다. 도착하면 봇이 알려 주고, 한 번 누르면 비공개 계좌로 옮겨집니다. 처음 한 번은 네트워크 수수료로 BNB도 1센트어치쯤 필요합니다."],["채팅에서 주문하고 앱에서 승인합니다","“페페 10달러 사”라고 보내거나 버튼을 누릅니다. 받을 것, 드는 돈, 남에게 보일 것이 앱에 나옵니다. 돈은 “승인”을 눌러야 움직입니다."],["남이 보는 것을 확인합니다","1분쯤 뒤 거래가 끝납니다. 스위치를 한 번 누르면 내 계좌가 남에게 보이는 모습 그대로 나옵니다."]],alt:["계좌 만들기 버튼이 있는 앱의 첫 화면","입금 화면","돈을 움직이는 버튼이 있는 승인 화면","검은 유리로 가려진, 남에게 보이는 내 계좌"]},who:{head:"봇은 볼 수만 있습니다.<br>돈은 내 폰만 움직입니다.",sub:"봇 서버에는 보기 전용 열쇠가 있습니다. 그래서 잔고를 보고 제때 알려 줄 수 있습니다. 돈을 움직이는 열쇠는 내 폰에서 만들어지고 밖으로 나가지 않습니다.",cols:["가진 것","거래 내용","내가 누구인지","돈을 쓸 수 있나"],rows:[["나","전부","전부","나만 압니다","예, 승인하면"],["봇 서버","제때 알리려고 봅니다","봅니다","내 텔레그램 계정","아니요"],["텔레그램","대화에 나온 만큼만","대화에 나온 만큼만","내 텔레그램 계정","서버에서는 못 씁니다"],["AnomaPay 서버","거래를 더하면 알 수 있습니다","누가 했는지 가리느라 봅니다","이름은 모르고, 입금 주소와 IP 주소는 압니다","아니요"],["앱이 물어보는 공개 서버","입금 주소에 와 있는 돈만","거래만, 누구 것인지는 모름","IP 주소, 그중 한 곳은 입금 주소도","아니요"],["그 밖의 모두","#","거래만, 누구 것인지는 모름","#","아니요"]],prove:"말로만 믿지 마세요",proveSub:"<code>npm run prove:server</code>는 폰이 하는 그대로 계좌를 열고, 서버가 받은 것을 전부 꺼내 그것으로 돈을 써 보려 합니다. 쓸 수 없습니다.",cases:{head:"돈을 보낼 수 있는 봇에 생긴 일",list:[["300만 달러",'2024년 9월, <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a> 이용자 11명에게서 빠져나감'],["95만 3천 달러",'2026년 10월, <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> 이용자의 지갑 48개에서 빠져나감']],end:"봇이 내 돈을 보낼 수 있으면, 그 봇을 해킹한 사람도 보낼 수 있습니다. 두 곳 모두 돌려주겠다고 했습니다."}},first:{head:"먼저 말을 걸지만,<br>혼자 거래하지는 않습니다",sub:"가격은 일할 때도 잘 때도 움직입니다. 봇은 지켜보다가 알려 주고, 대답을 기다립니다.",note:"봇이 실제로 보내는 메시지 세 개입니다. 숫자는 예시입니다. 내 코인에 대한 내용은 가려져서 옵니다. 그래서 잠긴 화면에서 남이 읽지 못합니다. 누르면 보입니다.",shelf:e=>`거래할 수 있는 것 ${e}가지`,shelfSub:"모두 AnomaPay 안에서 USDT로 사고팝니다. 누르면 채팅창에서 바로 해 볼 수 있습니다.",memes:"밈코인",stocks:"주식 토큰",coins:"코인과 금"},limits:{head:"숨겨 주지 못하는 것",sub:"나중에 알게 되는 것보다 여기서 듣는 편이 낫습니다.",list:[["거래 자체","무엇을 얼마나 언제 바꿨는지는 공개 기록에 남습니다. 빠지는 것은 내 주소뿐입니다."],["들어오고 나가는 돈","입금 주소와 돈을 보내는 주소는 보통 주소입니다. 주소도 금액도 누구나 볼 수 있습니다."],["아직 적은 사람 수","BNB Chain의 AnomaPay는 나온 지 얼마 안 됐습니다. 2026년 12월에 다른 이용자들이 한 일은 하루에 입금과 송금 열다섯 건쯤, 거래는 어쩌다 한 건입니다. 사람이 적을수록 짐작하기 쉽습니다. 그래서 봇이 대신 세어 줍니다."],["AnomaPay 서버","나를 가려 주는 일을 하는 곳입니다. 그래서 거래와 송금을 금액까지 하나하나 보고, 입금 주소를 알고, 가진 돈도 더해 볼 수 있습니다. 이름과 돈을 움직이는 열쇠는 받지 않습니다."],["봇 서버","내 잔고를 읽을 수 있고, 텔레그램 안의 앱도 여기서 옵니다. 누가 침입해도 거기 있는 것으로 돈을 보낼 수는 없지만, 다음에 열 때 가짜 앱을 보여 줄 수는 있습니다."],["텔레그램","봇과의 대화는 텔레그램 서버에 남으므로, 텔레그램은 내 주문과 봇의 대답을 볼 수 있습니다. 내 열쇠도 폰의 텔레그램 앱이 보관하니, 폰을 믿는 만큼 그 앱도 믿는 셈입니다. 봇 없이 앱만 쓰면 봇 서버도 텔레그램도 아무것도 못 봅니다. 대신 봇이 제때 알려 주지도 못합니다."]]},ask:{head:"자주 묻는 것",list:[["Anoma나 Binance가 만든 것인가요?","아닙니다. AnomaEASY는 비공식 오픈소스 프로젝트입니다. AnomaPay의 공개 서버와 Anoma의 오픈소스 도구를 씁니다. 주식 토큰은 Binance의 것입니다."],["비용은 얼마인가요?","봇은 아무것도 받지 않습니다. 거래를 처리하는 수수료를 AnomaPay가 받습니다. 진짜 돈으로 거래해 봤을 때 0.03 USDT쯤이었습니다. 승인하기 전에 앱이 수수료를 보여 줍니다."],["거래는 얼마나 걸리나요?","1분쯤 걸립니다. AnomaPay가 누가 했는지 가리는 데 걸리는 시간입니다. 그래서 남보다 먼저 사는 용도로는 맞지 않습니다. 앱을 닫아도 되고, 끝나면 봇이 알려 줍니다."],["폰을 잃어버리면요?","24개 단어가 있으면 새 폰에서 전부 되찾습니다. 단어가 없으면 봇도, 만든 사람도 되찾아 줄 수 없습니다."],["봇이 사라지면요?","돈은 봇이 아니라 AnomaPay 안에 있습니다. 앱은 봇 없이도 아무 브라우저에서나 되고, 코드는 전부 공개되어 있습니다."],["어디서 쓸 수 있나요?","AnomaPay가 서비스하는 곳에서 됩니다. 예를 들어 미국에서는 안 됩니다. 연습은 어디서나 됩니다."],["큰돈을 넣어도 되나요?","아니요. 새로 만든 것이고 보안 감사를 받지 않았습니다. 아주 적은 돈으로 진짜 입금과 진짜 거래까지는 해 봤습니다. 그 정도로 시작하세요."]]},end:{head:"볼 테면 보라고 하세요.",sub:"거래는 누구에게나 보입니다. 누군지는 안 보입니다.",unofficial:"비공식 오픈소스입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 봇이 받는 수수료는 없고, AnomaPay 수수료는 따로 있습니다. 만 18세 이상이 개인 용도로만 쓸 수 있습니다.",entry:"BNB Chain Privacy Hackathon, AnomaPay 트랙 출품작입니다.",licence:"MIT 라이선스"}},ce={en:Rr,ko:Hr},at=oo(no),cn="https://github.com/mycyi1994-hash/BinanceHACK",Yr="0x1234567890abcdef1234567890abcdef12345678",ht=(e,t)=>Ue(e,t,at.tokens.find(n=>n.symbol===e)),Xo=(e,t)=>`<div class="seg eyes" id="${t}" data-at="0">${[ce[e].eyes.mine,ce[e].eyes.others].map((n,o)=>`<button type="button" data-at="${o}" aria-pressed="${o===0}">${n}</button>`).join("")}</div>`,Zo=(e,t)=>{const n=ce[e].hero,o=`<a class="pill${t.on?" soft":""}" href="./app/">${n.app}</a>`;return`${t.on?`<a class="pill" href="${W(t.link)}">${n.telegram}</a>`:""}${o}<a class="pill soft film" href="${$t}AnomaEASY.mp4">${Ke("play",18)}${n.film}<small>${n.length}</small></a>`},$t="./film/",qr=e=>{const t=ce[e].film,n=o=>`<track kind="captions" srclang="${o}" label="${t.subtitles[o]}" src="${$t}${o}.vtt"${o===e?" default":""}>`;return`<button type="button" class="round" aria-label="${t.close}">${Ke("x",22)}</button><video controls playsinline poster="${$t}poster.webp" src="${$t}AnomaEASY.mp4">${n("en")}${n("ko")}</video>`},Jo={time:"18:42:07",paid:"3 USDT",got:"742,500 PEPE"},yn=(e,t)=>{const n=ce[e].paper;return`<div class="paper draw"><div class="cap"><span>${n.cap}</span><span>${n.anyone}</span></div>${Ie(n.time,`${W(t.time)}<small>${W(t.note)}</small>`)}${Ie(n.paid,W(t.paid))}${Ie(n.got,W(t.got))}${Ie(n.trader,Et(n.hidden))}</div>`},zr=(e,t)=>{const n=ce[e],[o,s,a]=n.hero.two,r=ht("PEPE",e).emoji;return`
<header class="hero">
  <div class="bar-top">
    <a class="name" href="./">${en(34)}<b>AnomaEASY</b></a>
    <nav id="links" popover>${["seen","how","limits"].map(i=>`<a href="#${i}">${n.nav[i]}</a>`).join("")}<a href="${cn}">${n.source}</a></nav>
    <button type="button" class="lang" id="lang" lang="${e==="ko"?"en":"ko"}" aria-label="${n.langLabel}">${n.otherLang}</button>
    <button type="button" class="round" id="menu" popovertarget="links" aria-label="${n.menu}">${Ke("menu",24)}</button>
  </div>
  <div class="sides">
  <div class="out">
    <div class="say-it">
      <h1>${n.hero.one}<br>${o}<span class="mine secret">${s}</span>${a}</h1>
      <p class="lead">${n.hero.sub}</p>
      <div class="ways">${Zo(e,t)}</div>
      ${t.on?"":`<p class="small sub note">${n.hero.soon}</p>`}
    </div>
    <div class="slot">
      <p class="told"><b id="outcap">${n.hero.out}</b><small class="small sub">${n.hero.outNote}</small></p>
      <div class="slips" id="slips">${yn(e,{...Jo,note:n.hero.example})}</div>
    </div>
  </div>
  <div class="in" id="in">
    <div class="wall" aria-hidden="true">${lt()}${lt(r)}</div>
    <div class="coins" aria-hidden="true">${["TSLAB","WBNB"].map(i=>lt(ht(i,e).emoji)).join("")}</div>
    <div class="in-top"><p class="own" id="own">${n.hero.own}</p>${Xo(e,"eyes")}</div>
    <section class="chat" id="try" aria-label="${n.chat.label}">
      <div class="chat-top">${en(38)}<span><b>AnomaEASY</b><small id="prices">${n.chat.prices.none}</small></span><button type="button" class="round" id="again" aria-label="${n.chat.again}" title="${n.chat.again}">${Ke("again",20)}</button></div>
      <div class="log" id="log" role="log" aria-live="polite"><noscript><p class="m bot">The bot in this window needs JavaScript. Everything else on this page can be read without it.</p><p class="m bot" lang="ko">이 대화창은 자바스크립트를 켜야 움직입니다.</p></noscript></div>
      <div class="chips" id="chips"></div>
      <form id="ask" autocomplete="off"><input id="line" type="text" maxlength="200" enterkeyhint="send" autocapitalize="off" spellcheck="false" placeholder="${n.chat.placeholder}" aria-label="${n.chat.placeholder}"><button aria-label="${n.chat.send}">${Ke("up",20,2.4)}</button></form>
    </section>
    <p class="small real">${n.hero.real}</p>
  </div>
  </div>
</header>
<ul class="key bleed">${["mine","naked","glass"].map(i=>`<li class="${i}">${n.key[i]}</li>`).join("")}</ul>`},_r=e=>({own:!1,came:100,trades:[{at:"18:42",paid:"3 USDT",got:"742,500 PEPE"},{at:"09:15",paid:"25 USDT",got:`0.0621 ${ye(Ue("TSLAB",e))}`}],holds:["742,500 PEPE",`0.0621 ${ye(Ue("TSLAB",e))}`,"72 USDT"],change:"+4.2%"}),wn=(e,t=_r(e))=>{const n=ce[e].look,o=m=>Et(ce[e].paper.hidden,m),s=m=>m.map(f=>`<span class="open">${f}</span>`).join(""),a=t.trades.length>4?[`+${t.trades.length-4}`]:[],r=[...t.trades.slice(0,4).map(m=>`<small>${W(m.at)}</small>${W(m.paid)} → ${W(m.got)}`),...a],i=(m,f,l,E)=>`<div class="answer ${E}"><h3>${m}</h3><div class="paper${E==="naked"?" naked":""}">${f.join("")}</div>${l}</div>`;return i(n.ordinary,[Ie(n.in,s([n.came(String(t.came))])),Ie(n.bought,s(r)),Ie(n.holds,s(t.holds.map(W))),Ie(n.result,s([W(t.change)]))],`<p>${n.ordinaryNote}</p><p class="small">${n.copy}</p>`,"naked")+i(n.here,[Ie(n.in,`<span>${n.into(String(t.came))}</span>`),Ie(n.bought,o(12)),Ie(n.holds,o(8)),Ie(n.result,o(4))],`<p>${n.hereNote}</p>`,"hidden")},Kr=e=>{const t=ce[e].look;return`
<section class="look night" id="seen">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <div class="find">${Ke("search",26)}<span class="num">${Yr}</span><small>${t.address}</small></div>
    <p class="whose" id="whose">${t.example}</p>
    <div class="answers" id="answers">${wn(e)}</div>
  </div>
</section>`},Tt=[1,10,60,360,1440,4320,10080],es=100,ts=[10,es-Fo],Gr={total:11659,day:18,week:280},Vr=(e,t)=>Math.round(e<=1440?t.day*e/1440:t.day+(t.week-t.day)*(e-1440)/8640),Qr=[["0","#7de2ff"],[".24","#c4fc50"],[".42","#ffb06a"],[".56","#3a3a40"],[".76","#c58bff"],["1","#59c8ff"]].map(([e,t])=>`<stop offset="${e}" stop-color="${t}"/>`).join("");function Xr(e,t,n){const o=Math.ceil(e/t)+1,s=Math.min(19,92/Math.sqrt(o)),a=Math.floor(o*.42),r=Array.from({length:o},(m,f)=>{const l=s*Math.sqrt(f+.5)-(o===1?s*.7:0),E=f*2.399963;return`<circle cx="${(l*Math.cos(E)).toFixed(1)}" cy="${(l*Math.sin(E)).toFixed(1)}" r="${(s*.6).toFixed(2)}"${f===a?' class="you"':""}/>`}),i=[36,67,98].map(m=>`<circle r="${m}"/>`).join("");return`<svg viewBox="-100 -100 200 200" role="img" aria-label="${W(n)}"><linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">${Qr}</linearGradient><g class="rings">${i}</g><g class="all" stroke="url(#rim)" stroke-width="${(s*.075).toFixed(2)}">${r.join("")}</g></svg>`}function gn(e,t,n,o){const s=ce[e].hide,a=o??Gr,r=Vr(Tt[t],a),i={kind:"in",at:0,got:{symbol:oe,amount:es}},m={kind:"trade",at:Tt[t]*6e4,paid:{symbol:oe,amount:ts[n]}},f={about:"trade",unsure:[],...Mo([i,m],m,()=>r)},l=Ct[e].eye,E=B=>B.toLocaleString("en-US"),L=po(r),D=Math.max(1,Math.ceil(L/900)),I=s.dots(E(r),L,D);return{say:`<p class="level" data-level="${f.level}">${l.level[f.level]}</p><div class="meter" data-level="${f.level}"><i></i><i></i><i></i></div><p>${l.why(f)}</p>`,dots:I,crowd:Xr(L,D,I),counted:(o?s.counted:s.older)(E(a.total),E(a.day),E(a.week)),waited:s.waits[t]}}const dn=(e,t="div")=>[...new Set(e)].map(n=>`<${t}>${n}</${t}>`).join("");function ns(e,t){const n=Tt.flatMap((o,s)=>ts.map((a,r)=>gn(e,s,r,t)));return{verdict:dn(n.map(o=>o.say)),dots:dn(n.map(o=>o.dots))}}const Zn=(e,t,n)=>`<div class="place"><div id="${e}">${t}</div><div class="room" id="${e}-room" aria-hidden="true">${n}</div></div>`,Pt=4,Zr=e=>{const t=ce[e].hide,n=gn(e,Pt,0),o=ns(e);return`
<section class="hide" id="hidden">
  <div class="wrap split">
    <div class="ask-it">
      <h2>${t.head}</h2>
      <p class="lead">${t.sub}</p>
      <div class="panel">
        <label for="wait" class="place"><span>${t.put} <b id="waited">${n.waited}</b> ${t.later}</span><span class="room" aria-hidden="true">${dn(t.waits.map(s=>`${t.put} <b>${s}</b> ${t.later}`),"span")}</span></label>
        <input type="range" id="wait" min="0" max="${Tt.length-1}" step="1" value="${Pt}" aria-label="${t.wait}" aria-valuetext="${n.waited}">
        <div class="ends small sub"><span>${t.waits[0]}</span><span>${t.waits.at(-1)}</span></div>
        <div class="line-of"><span class="sub">${t.amount}</span><div class="seg" id="size" data-at="0">${t.amounts.map((s,a)=>`<button type="button" data-at="${a}" aria-pressed="${a===0}">${s}</button>`).join("")}</div></div>
        <div class="verdict"><p class="sub">${t.ask}</p>${Zn("verdict",n.say,o.verdict)}</div>
      </div>
      <p class="small sub">${t.rule}</p>
    </div>
    <div class="crowd-side">
      ${Xo(e,"crowdeyes")}
      <div class="crowd-dots" id="crowd">${n.crowd}</div>
      <p class="which" id="which" aria-hidden="true">${t.find}</p>
      <div class="sub">${Zn("dots",n.dots,o.dots)}</div>
      <p class="small sub num" id="counted">${n.counted}</p>
    </div>
  </div>
</section>`},Jr=["open","deposit","approve","others"],ei=e=>{const t=ce[e].steps;return`
<section class="steps" id="how">
  <div class="wrap"><div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div></div>
  <ol class="phones wrap">${t.list.map(([n,o],s)=>`<li><img src="./shots/${e}-${Jr[s]}.webp" width="390" height="844" loading="lazy" decoding="async" alt="${W(t.alt[s])}"><div><h3><i>${s+1}</i>${n}</h3><p>${o}</p></div></li>`).join("")}</ol>
</section>`},ti=e=>{const t=ce[e].who,n=Et(ce[e].paper.hidden,7),o=s=>s==="#"?n:s;return`
<section class="who">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <table><thead><tr><td></td>${t.cols.map(s=>`<th scope="col">${s}</th>`).join("")}</tr></thead>
    <tbody>${t.rows.map(([s,...a],r)=>`<tr><th scope="row">${s}</th>${a.map((i,m)=>`<td data-col="${W(t.cols[m])}">${r===0&&m===3?`<b class="mine">${i}</b>`:o(i)}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <div class="cards">
      <div class="proof"><h3>${t.prove}</h3><p>${t.proveSub}</p></div>
      <div class="cases"><h3>${t.cases.head}</h3><dl>${t.cases.list.map(([s,a])=>`<div><dt>${s}</dt><dd>${a}</dd></div>`).join("")}</dl><p>${t.cases.end}</p></div>
    </div>
  </div>
</section>`},ni=e=>{const t=ce[e].first,n=Ct[e],o=[["03:12",n.stop(ht("PEPE",e),-11.4,10,8.86,10)],["09:14",n.planDue(ht("WBNB",e),5,n.when({every:"day",hour:9,minute:0}),871.2)],["14:26",n.alertHit(ht("TSLAB",e),440,440.6,4.6)]],a=[["meme",t.memes],["stock",t.stocks],["coin",t.coins]].map(([r,i])=>({title:i,coins:Jt(at,r,e)}));return`
<section class="first">
  <div class="wrap split">
    <div><h2>${t.head}</h2><p class="lead">${t.sub}</p><p class="small">${t.note}</p></div>
    <ul class="notes">${o.map(([r,i])=>`<li><span class="who-says">${en(20)}AnomaEASY<time>${r}</time></span><p>${Vo(i.replace(/\n+/g,`
`),ce[e].paper)}</p></li>`).join("")}</ul>
  </div>
  <div class="wrap shelf">
    <div class="two"><h3>${t.shelf(a.reduce((r,i)=>r+i.coins.length,0))}</h3><p>${t.shelfSub}</p></div>
    ${a.map(r=>`<div class="row"><h4>${r.title}</h4><div>${r.coins.map(i=>`<button type="button" data-coin="${W(i.symbol)}">${lt(i.emoji)}<span>${W(ye(i))}</span></button>`).join("")}</div></div>`).join("")}
  </div>
</section>`},oi=e=>{const t=ce[e].limits;return`
<section class="limits" id="limits">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <dl>${t.list.map(([n,o])=>`<div><dt>${n}</dt><dd>${o}</dd></div>`).join("")}</dl>
  </div>
</section>`},si=e=>{const t=ce[e].ask;return`
<section class="questions">
  <div class="wrap split">
    <div><h2>${t.head}</h2>${lt("?")}</div>
    <div>${t.list.map(([n,o],s)=>`<details${s?"":" open"}><summary>${n}${Ke("plus",22)}</summary><p>${o}</p></details>`).join("")}</div>
  </div>
</section>`},ai=(e,t)=>{const n=ce[e];return`
<footer class="end night">
  <div class="wrap">
    <div class="last"><div><p class="lead">${n.end.sub}</p><div class="ways">${Zo(e,t)}</div></div>${yn(e,{...Jo,note:""})}</div>
    <h2>${n.end.head}</h2>
    <div class="fine small"><p>${n.end.unofficial} ${n.end.entry}</p><p><a href="${cn}">${n.source}</a><a href="${cn}/blob/HEAD/LICENSE">${n.end.licence}</a></p></div>
  </div>
</footer>`},ri=(e,t)=>`<a class="strip gone" id="have" href="./app/"><span>${ce[e].wallet.have}</span><b>${ce[e].wallet.open}${Ke("chev",16,2.4)}</b></a>`+zr(e,t)+`<main>${Kr(e)}${Zr(e)}${ei(e)}${ti(e)}${ni(e)}${oi(e)}${si(e)}</main>`+ai(e,t),Le=1,ln=e=>new Promise(t=>void setTimeout(t,e)),os=matchMedia("(prefers-reduced-motion: reduce)");class ii{live=new Ir(at);made=new Lr;last=new Map;example=new Set;pushed=new Map;reached=!1;get kind(){return this.example.size?"made":this.reached||this.last.size?"live":"none"}async warm(){const t=await this.live.prices(at.tokens.map(n=>n.symbol)).catch(()=>({}));this.reached=Object.keys(t).length>0}push(t,n){this.pushed.set(t,(this.pushed.get(t)??1)*n)}async prices(t){const n={},o=await Promise.race([this.live.prices(t).catch(()=>n),ln(4e3).then(()=>n)]),s=await this.made.prices(t),a={};for(const r of t){o[r]!==void 0&&!this.example.has(r)?this.last.set(r,o[r]):!this.last.has(r)&&s[r]!==void 0&&(this.example.add(r),this.last.set(r,s[r]));const i=this.last.get(r);i!==void 0&&(a[r]=i*(this.pushed.get(r)??1))}return a}}class ci{constructor(t,n,o,s,a){this.at=t,this.changed=s;const r=a?.used?a:void 0;a&&(a.over=r?"handed":"gone"),this.store=r?.store??new cr,this.prices=r?.prices??new ii,this.pushed=r?.pushed??!1,this.used=r!==void 0,r&&(this.line=r.line),this.engine=new Cr({store:this.store,sealer:{seal:i=>i},chain:at,prices:this.prices,mode:"practice",crowd:o}),this.engine.see(Le,n,Intl.DateTimeFormat().resolvedOptions().timeZone),this.engine.setLang(Le,n),t.log.replaceChildren(),t.chips.replaceChildren()}store;prices;engine;line=Promise.resolve();waiting=0;pushed;over;last=0;typed=[];used;warned=!1;get lang(){return this.store.user(Le).lang??"en"}get book(){return this.store.user(Le).practice}worth=t=>this.prices.prices(t);async start(){this.prices.warm().then(()=>this.tell()),this.own("/start"),await this.inTurn(()=>this.answer(()=>this.engine.onStart(Le,"practice"),!1))}stop(){this.over="gone"}async say(t){const n=t.trim();if(!n)return;const o=this.own(n);await this.inTurn(()=>this.answer(async()=>{const s=await this.engine.onText(Le,n,this.typed.push(o)-1);for(const{wipe:a,wipeAlso:r=[]}of s)if(a)for(const i of[o,...r.map(m=>this.typed[m])])i.remove();return s}))}async pick(t){this.own(ye(Ue(t,this.lang))),await this.inTurn(()=>this.answer(async()=>(await this.engine.onButton(Le,`buy:c:${t}`)).map(n=>({...n,edit:!1}))))}async tick(){this.waiting||await this.inTurn(()=>this.look())}inTurn(t){return this.waiting++,this.line=this.line.then(()=>this.over==="gone"?void 0:t()).catch(n=>console.error(n)).finally(()=>this.waiting--)}async look(){const t=await this.engine.tick().catch(()=>[]);if(!this.over){for(const{reply:n,told:o}of t){const{text:s,explains:a}=ia(this.store.user(Le),n.text);a&&this.store.update(Le,r=>r.coverTold=!0),this.put({...n,text:s}),o()}t.length&&this.after()}}own(t){t!=="/start"&&(this.used=!0);const n=document.createElement("div");return n.className="m me come",n.innerHTML=`<span class="t">${W(t)}</span>`,this.add(n),n}aside(t){const n=document.createElement("p");n.className="aside come",n.innerHTML=`<span class="t">${W(t)}</span>`,this.add(n)}add(t){const{log:n}=this.at;for(n.append(t);n.children.length>60;)n.firstElementChild.remove();this.show(t)}show(t){const{log:n}=this.at,o=t.offsetHeight>n.clientHeight-80;n.scrollTo({top:o?t.offsetTop-n.offsetTop-12:n.scrollHeight,behavior:n.children.length>2&&!os.matches?"smooth":"instant"})}swap(t,n){const o=t.contains(document.activeElement),s=n();o&&s.querySelector("button")?.focus({preventScroll:!0})}async answer(t,n=!0,o){const s=document.createElement("div");!o&&n&&(s.className="m bot typing",s.setAttribute("aria-label",ce[this.lang].chat.typing),s.innerHTML="<i></i><i></i><i></i>",this.add(s));let a=[];try{[a]=await Promise.all([t(),n?ln(o?160:420):void 0])}catch(r){console.error(r),a=[{text:ce[this.lang].chat.failed}]}if(s.remove(),!this.over){for(const r of a)this.put({...r,text:ho(r.text)},r.replaces?this.message(this.store.order(r.replaces)?.messageId):r.edit?o:void 0);this.after()}}message(t){return this.at.log.querySelector(`[data-id="${t}"]`)??void 0}put(t,n){const o=document.createElement("div");o.className="msg come",o.dataset.id=n?.dataset.id??String(++this.last),t.card&&this.store.updateOrder(t.card,a=>a.messageId=Number(o.dataset.id));const s=document.createElement("div");s.className="m bot",s.innerHTML=Vo(t.text,ce[this.lang].paper,!0);for(const a of s.querySelectorAll(".veil"))a.onclick=()=>Qo(s);for(const a of s.querySelectorAll(".say"))a.onclick=()=>void this.say(a.dataset.say);o.append(s),t.buttons?.length&&o.append(this.keys(t.buttons,o)),n?.isConnected?(this.swap(n,()=>(n.replaceWith(o),o)),o.nextElementSibling||this.show(o)):this.add(o)}keys(t,n){const o=document.createElement("div");o.className="keys";for(const s of t){const a=document.createElement("div");for(const r of s){const i=document.createElement("button");i.type="button",i.className=Dr[r.style??"plain"],i.innerHTML=`<span class="t">${W(r.text)}</span>`,i.onclick=()=>{o.dataset.pressed||(o.dataset.pressed="1",this.used=!0,i.classList.add("pressed"),this.inTurn(()=>this.answer(()=>this.engine.onButton(Le,r.data??"menu"),!0,n)).then(()=>{delete o.dataset.pressed,i.classList.remove("pressed")}))},a.append(i)}o.append(a)}return o}after(){this.suggest(),this.tell(),this.changed()}tell(){if(this.over)return;const t=ce[this.lang].chat,{kind:n}=this.prices;this.at.prices.textContent=t.prices[n],!(n!=="made"||this.warned)&&(this.warned=!0,this.aside(t.madeUp))}suggest(){const t=ce[this.lang].chat,n=it(this.book?.trail??[]),o=(i,m,f=!1)=>{const l=document.createElement("button");return l.type="button",l.textContent=i,f&&(l.className="special"),l.onclick=m,l},s=i=>o(i,()=>void this.say(i)),a=this.canFall(),{chips:r}=this.at;this.swap(r,()=>(r.replaceChildren(...n?this.pushed?t.fallen.map(s):[...a?[o(t.fall(a.name,a.pct),()=>void this.push(a),!0)]:[],...t.traded.map(s)]:t.first.map(s)),r)),r.scrollLeft=0}canFall(){const t=this.store.user(Le),n=[...t.practice?.positions??[]].reverse().find(o=>!o.alerted&&o.cost>0);if(!(!n||t.rules.stopLossPct===null))return{symbol:n.symbol,name:ye(Ue(n.symbol,this.lang)),pct:Math.round(t.rules.stopLossPct+2)}}push(t){return this.inTurn(async()=>{const n=this.book?.positions.find(s=>s.symbol===t.symbol),o=(await this.prices.prices([t.symbol]))[t.symbol];this.over||this.pushed||!n||o===void 0||(this.pushed=!0,this.prices.push(t.symbol,(1-t.pct/100)*n.cost/(n.amount*o)),this.aside(ce[this.lang].chat.fell(t.name,t.pct)),this.suggest(),await ln(700),this.over||await this.look())})}}const Mt=document.documentElement,ee=e=>document.getElementById(e),Jn=document.querySelector("meta[name=bot]"),di={on:Jn.content==="yes",link:Jn.dataset.link},ss=new Ds(at);let we=Mt.lang==="ko"?"ko":"en",De,$n,ft=Pt,un=0,kn=!1;const Gt=e=>String(e).padStart(2,"0"),as=(e,t=!1)=>{const n=new Date(e);return`${Gt(n.getHours())}:${Gt(n.getMinutes())}${t?`:${Gt(n.getSeconds())}`:""}`},Bt=e=>e?`${e.symbol===oe?Ge(e.amount):yt(e.amount)} ${Ue(e.symbol,we).short}`:"";function vn(e,t){e.dataset.at=t;for(const n of e.querySelectorAll("button"))n.setAttribute("aria-pressed",String(n.dataset.at===t))}function Vt(e,t){const n=ee(e);n.onclick=o=>{const s=o.target.closest("button");s&&(vn(n,s.dataset.at),t(s.dataset.at))}}function Qt(e){vn(ee("eyes"),e?"1":"0"),ee("in").classList.toggle("shut",e),ee("own").textContent=ce[we].hero[e?"shut":"own"];for(const t of["log","chips","ask"])ee(t).inert=e}function li(e,t=!0){const n=ce[we].hero,o=ee("slips");for(o.insertAdjacentHTML("beforeend",yn(we,{time:as(e.at,!0),note:t?n.now:"",paid:Bt(e.paid),got:Bt(e.got)}));o.children.length>3;)o.firstElementChild.remove();ee("outcap").textContent=n.outYours;const s=o.lastElementChild.querySelector("small");setTimeout(()=>s?.remove(),6e4)}const rs=e=>(e.book?.trail??[]).filter(t=>t.kind==="trade");function eo(e){let t;const n=o=>{const s=rs(De);for(const a of s.slice(s.indexOf(t)+1).slice(-3))li(a,o);t=s.at(-1)};De=new ci({log:ee("log"),chips:ee("chips"),prices:ee("prices")},we,ss,()=>{n(!0),ui()},e),n(!1),De.start()}let hn=0;async function ui(){const e=++hn,{book:t}=De,n=rs(De).reverse();if(!t||!n.length)return;const o=await De.worth(t.positions.map(i=>i.symbol));if(e!==hn)return;const s=t.given,a=t.cash+t.positions.reduce((i,m)=>i+m.amount*(o[m.symbol]??0),0),r={came:s,trades:n.map(i=>({at:as(i.at),paid:Bt(i.paid),got:Bt(i.got)})),holds:[...t.positions.map(i=>`${yt(i.amount)} ${ye(Ue(i.symbol,we))}`),`${Ge(t.cash)} USDT`],change:Ye((a/s-1)*100)};ee("answers").innerHTML=wn(we,r),ee("whose").textContent=ce[we].look.yours,pn()}function is(e){const t=document.createElement("dialog");t.className="cinema",t.setAttribute("aria-label",ce[we].film.name),t.innerHTML=qr(we),t.onclick=n=>{(n.target===t||n.target.closest("button"))&&t.close()},t.onclose=()=>t.remove(),document.body.append(t),t.showModal(),e&&t.querySelector("video").play().catch(()=>{})}function hi(){const e=ee("wait"),t=Pt,n=o=>{!e.isConnected||kn||os.matches||(ft=o,e.value=String(o),pt(),o<t&&setTimeout(n,620,o+1))};new IntersectionObserver((o,s)=>{o[0].isIntersecting&&(s.disconnect(),n(0))},{threshold:1}).observe(e)}function Xt(){kn=!0,ee("verdict").setAttribute("aria-live","polite")}function pt(){const e=gn(we,ft,un,$n);ee("waited").textContent=e.waited,ee("wait").setAttribute("aria-valuetext",e.waited),ee("wait").style.setProperty("--at",String(ft/6)),ee("verdict").innerHTML=e.say,ee("crowd").innerHTML=e.crowd,ee("dots").textContent=e.dots,ee("counted").textContent=e.counted}function cs(){for(const[e,t]of Object.entries(ns(we,$n)))ee(`${e}-room`).innerHTML=t}const ds=new IntersectionObserver(e=>{for(const t of e)t.isIntersecting&&(t.target.classList.add("draw"),ds.unobserve(t.target))});function pn(){for(const e of document.querySelectorAll(".answer.hidden, .who tr:last-child"))ds.observe(e)}function pi(){try{return localStorage.getItem("seed-v1")!==null}catch{return!1}}function ls(){ee("have").classList.toggle("gone",!pi()),setTimeout(()=>document.querySelector("h1")?.classList.add("struck"),1100);const e=ee("links");ee("menu").onclick=()=>e.style.setProperty("--y",`${ee("menu").getBoundingClientRect().bottom+6}px`),e.onclick=()=>{"popover"in e&&e.matches(":popover-open")&&e.hidePopover()},Vt("eyes",n=>Qt(n==="1"));for(const n of document.querySelectorAll("a.film"))n.onclick=o=>{o.preventDefault(),is(!0)};ee("try").onclick=()=>{ee("in").classList.contains("shut")&&Qt(!1)},ee("again").onclick=()=>{ee("slips").innerHTML="",ee("outcap").textContent=ce[we].hero.out,ee("answers").innerHTML=wn(we),ee("whose").textContent=ce[we].look.example,pn(),hn++,De.stop(),eo()},ee("ask").onsubmit=n=>{n.preventDefault();const o=ee("line");De.say(o.value),o.value=""},ee("lang").onclick=()=>{we=we==="ko"?"en":"ko";try{localStorage.setItem("lang-v1",we)}catch{}us(),ee("lang").focus({preventScroll:!0})};const t=ee("wait");t.value=String(ft),vn(ee("size"),String(un)),kn&&Xt(),t.oninput=()=>{Xt(),ft=Number(t.value),pt()},Vt("size",n=>{Xt(),un=Number(n),pt()}),Vt("crowdeyes",n=>{ee("hidden").classList.toggle("others",n==="1"),ee("which").setAttribute("aria-hidden",String(n!=="1"))}),pt(),cs(),hi();for(const n of document.querySelectorAll(".notes .veil"))n.onclick=()=>Qo(n.closest("li"));for(const n of document.querySelectorAll("[data-coin]"))n.onclick=()=>{Qt(!1),ee("try").scrollIntoView({block:"center"}),De.pick(n.dataset.coin)};pn(),eo(De)}function us(){Mt.lang=we,document.title=ce[we].title,ee("page").innerHTML=ri(we,di),Mt.classList.remove("hold"),ls()}const to=matchMedia("(prefers-color-scheme: dark)");to.addEventListener("change",()=>Mt.dataset.theme=to.matches?"dark":"light");we==="en"&&ee("page").childElementCount?ls():us();location.hash==="#film"&&is(!1);async function hs(){$n=lo(await ss.read()),pt(),cs()}const ps=(e,t)=>setInterval(()=>void(document.hidden||t().catch(()=>{})),e);hs().catch(()=>{});ps(6e5,hs);ps(2e4,()=>De.tick());
