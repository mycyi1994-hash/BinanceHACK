(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function n(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(s){if(s.ep)return;s.ep=!0;const a=n(s);fetch(s.href,a)}})();const mo=[{chain:"bsc",chainId:56,caip2ChainId:"eip155:56",enabled:!0,testnet:!1,protocolAdapterAddress:"0x96F77C57a9fD3C3bD9fa249dEd3D81335BFD053b",trivialLogicVerifyingKey:"f89e46714963f36128f3954890e30e6c85212c3a33c57714664d85741e7cc78e",transferLogicVerifyingKey:"bcab4a348e091a47923a602d09d79077ff8a31f227355c9acdf628b6900db9f3",forwarderAddress:"0x4902fdf89caa9f5957892367fe6ef2fa65daa607",percentageFee:0,feeDiscoveryPk:"02fd2a878febe36d6f57169e690bcaf8a928c677e41c6e6217a605d6a4b89a960d",feeEncryptionPk:"023b99eaf171f57ff084294bdaf344b38b432a33b3e1398d750b3ce37ff3f269dd",feeAuthorityPk:"03686d8de6a67b1a968341f0905262a14390ed15fe3cd162ceb81b3d4fdf47fd5c",feeNullifierKeyCommitment:"74df491f5ab2a755887cb75e4c6d6562d237bd13a9ae72f9539e6cd290de994b",genericCallForwarderAddress:"0xd6809e7fee86a353986ddda268d081559b722bcc",genericCallLogicVerifyingKey:"3f3c5332e8a24ab34a30884f6761e1cb4eca8293f991e5a3a141b8e5a3ccf09f",tokens:[{symbol:"USDC",name:"USD Coin",decimals:18,address:"0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"ETH",name:"Ethereum Token",decimals:18,address:"0x2170ed0880ac9a755fd29b2688956bd959f933f8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USDT",name:"Tether USD",decimals:18,address:"0x55d398326f99059ff775485246999027b3197955",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"XAN",name:"Anoma",decimals:18,address:"0x7427bd9542e64d1ac207a540cfce194b7390a07f",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"XAUM",name:"Matrixdock Gold",decimals:18,address:"0x23ae4fd8e7844cdbc97775496ebd0e8248656028",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WBNB",name:"Wrapped BNB",decimals:18,address:"0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"LINK",name:"Chainlink",decimals:18,address:"0xf8a0bf9cf54bb92f17374d9e9a321e6a111a51bd",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"UNI",name:"Uniswap",decimals:18,address:"0xbf5140a22578168fd562dccf235e5d43a02ce9b1",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"AAVE",name:"Aave",decimals:18,address:"0xfb6115445bff7b52feb98650c87f44907e58f802",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"USDe",name:"Ethena USDe",decimals:18,address:"0x5d3a1ff2b6bab83b63cd9ad0787074081a52ef34",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WLFI",name:"World Liberty Financial",decimals:18,address:"0x47474747477b199288bf72a1d702f7fe0fb1deea",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USD1",name:"World Liberty Financial USD",decimals:18,address:"0x8d0d000ee44948fc98c9b98a4fa4921476f08b0d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"PEPE",name:"Pepe",decimals:18,address:"0x25d887ce7a35172c62febfd67a1856f20faebb00",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"币安人生",name:"BinanceLife",decimals:18,address:"0x924fa68a0fc644485b8df8abfa0a41c2e7744444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"FLOKI",name:"Floki",decimals:9,address:"0xfb5b838b6cfeedc2873ab27866079ac55363d37e",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"CHEEMS",name:"Cheems",decimals:18,address:"0x0df0587216a4a1bb7d5082fdc491d93d2dd4b413",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"$BANANA",name:"Banana For Scale",decimals:18,address:"0x3d4f0513e8a29669b960f9dbca61861548a9a760",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"BABYDOGE",name:"Baby Doge Coin",decimals:9,address:"0xc748673057861a797275cd8a068abb95a902e8de",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"MUBARAK",name:"Mubarak",decimals:18,address:"0x5c85d6c6825ab4032337f11ee92a72df936b46f6",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"TUT",name:"Tutorial",decimals:18,address:"0xcaae2a2f939f51d97cdfa9a86e79e3f085b799f3",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"BROCCOLI",name:"Broccoli",decimals:18,address:"0x6d5ad1592ed9d6d1df9b93c793ab759573ed6714",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"哈基米",name:"Hajimi",decimals:18,address:"0x82ec31d69b3c289e541b50e30681fd1acad24444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"龙虾",name:"Lobster",decimals:18,address:"0xeccbb861c0dda7efd964010085488b69317e4444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"QQQB",name:"Invesqo QQQ",decimals:18,address:"0x205812cdbed920aff76c6580abd681a46d11efc7",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPCXB",name:"SpaceX",decimals:18,address:"0xbe9d156892e55e7154bcd3cb0fea677f9d3103e1",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPYB",name:"S&P 500 ETF",decimals:18,address:"0x7138b48df7d98d7e3cc221bfe7192d0a178182d8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"CRCLB",name:"Circle",decimals:18,address:"0x80f3d493ebce97e343c53d29a137942416b4ffc0",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"MUB",name:"Micron",decimals:18,address:"0xcdf2f3e0fa43c47a6662a91c9e4a7c5f69762699",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"TSLAB",name:"Tesla",decimals:18,address:"0x5b1910eaad6450e50f816082aa078c41f10c292f",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"NVDAB",name:"NVIDIA",decimals:18,address:"0x02fca66c1d1afb4e2a7884261eb00f63598a7436",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SNDKB",name:"Sandisk",decimals:18,address:"0x3ee4df61bd4f867e349beae8bfe07bc31b4850fb",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"MSTRB",name:"Strategy",decimals:18,address:"0xe87afb3076aeb0f9b14e368de8145ae6a2826a14",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"GMEB",name:"GameStop",decimals:18,address:"0x46ceefda28dd7207059ed19b0acdc026955bb15c",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"AAPLB",name:"Apple",decimals:18,address:"0x431a3bee82e2ca41e49895cbece5bb0f76a89b7a",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"BNCB",name:"CEA Industries",decimals:18,address:"0x4902c5ebc598265ed2212b559b042de8a5eeec3f",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"}],settings:{maxResources:50}}],bo={configurations:mo},fo="bsc",ne="USDT",yo=bo;function wo(e,t=fo){const n=e.configurations.find(o=>o.chain===t&&o.enabled);if(!n)throw new Error(`AnomaPay does not list network "${t}" as enabled`);return n}function wn(e){return e.tokens.filter(t=>t.swapProviders.length>0)}const Ft={bnb:"WBNB",비앤비:"WBNB",비엔비:"WBNB",바이낸스코인:"WBNB",binancecoin:"WBNB",이더:"ETH",이더리움:"ETH",ether:"ETH",ethereum:"ETH",테더:"USDT",달러:"USDT",페페:"PEPE",플로키:"FLOKI",베이비도지:"BABYDOGE",침스:"CHEEMS",바나나:"$BANANA",banana:"$BANANA",무바라크:"MUBARAK",브로콜리:"BROCCOLI",튜토리얼:"TUT",하키미:"哈基米",hajimi:"哈基米",랍스터:"龙虾",lobster:"龙虾",바이낸스라이프:"币安人生",binancelife:"币安人生",금:"XAUM",골드:"XAUM",gold:"XAUM",아노마:"XAN",anoma:"XAN",월드리버티:"WLFI",worldliberty:"WLFI",체인링크:"LINK",링크:"LINK",유니스왑:"UNI",유니:"UNI",에이브:"AAVE",테슬라:"TSLAB",tesla:"TSLAB",엔비디아:"NVDAB",엔비:"NVDAB",nvidia:"NVDAB",애플:"AAPLB",apple:"AAPLB",스페이스x:"SPCXB",스페이스엑스:"SPCXB",spacex:"SPCXB",서클:"CRCLB",써클:"CRCLB",circle:"CRCLB",마이크론:"MUB",micron:"MUB",게임스탑:"GMEB",gamestop:"GMEB",샌디스크:"SNDKB",sandisk:"SNDKB",나스닥:"QQQB",nasdaq:"QQQB",에스앤피:"SPYB",sp500:"SPYB","s&p":"SPYB","s&p500":"SPYB",스트래티지:"MSTRB",마이크로스트래티지:"MSTRB",strategy:"MSTRB",microstrategy:"MSTRB",tsla:"TSLAB",nvda:"NVDAB",aapl:"AAPLB",spcx:"SPCXB",crcl:"CRCLB",mu:"MUB",gme:"GMEB",sndk:"SNDKB",qqq:"QQQB",spy:"SPYB",mstr:"MSTRB",bnc:"BNCB",cea:"BNCB",cea인더스트리:"BNCB"};function go(e,t){const n=t.trim().toLowerCase();if(!n)return;const o=s=>e.tokens.find(a=>a.symbol.toLowerCase()===s.toLowerCase());return o(n)??o(`$${n}`)??(Object.hasOwn(Ft,n)?o(Ft[n]):void 0)??e.tokens.find(s=>s.address.toLowerCase()===n)??e.tokens.find(s=>s.name.toLowerCase()===n)}const gt={USDT:{emoji:"💵",shelf:"cash"},USDC:{emoji:"💵",shelf:"cash"},USD1:{emoji:"💵",shelf:"cash"},USDe:{emoji:"💵",shelf:"cash"},WBNB:{emoji:"🔶",shelf:"coin",short:"BNB",name:"BNB",ko:"비앤비"},ETH:{emoji:"💎",shelf:"coin",name:"Ethereum",ko:"이더리움"},XAN:{emoji:"🕶️",shelf:"coin",name:"Anoma",ko:"아노마"},XAUM:{emoji:"🥇",shelf:"coin",name:"Gold",ko:"금",named:!0},LINK:{emoji:"🔗",shelf:"coin",name:"Chainlink",ko:"체인링크"},UNI:{emoji:"🦄",shelf:"coin",name:"Uniswap",ko:"유니스왑"},AAVE:{emoji:"👻",shelf:"coin",name:"Aave",ko:"에이브"},WLFI:{emoji:"🦅",shelf:"coin",name:"World Liberty",ko:"월드리버티"},PEPE:{emoji:"🐸",shelf:"meme",name:"Pepe",ko:"페페"},FLOKI:{emoji:"🐕",shelf:"meme",name:"Floki",ko:"플로키"},CHEEMS:{emoji:"🐶",shelf:"meme",name:"Cheems",ko:"침스"},BABYDOGE:{emoji:"🐾",shelf:"meme",name:"Baby Doge",ko:"베이비도지"},$BANANA:{emoji:"🍌",shelf:"meme",short:"BANANA",name:"Banana",ko:"바나나"},MUBARAK:{emoji:"🌙",shelf:"meme",name:"Mubarak",ko:"무바라크"},TUT:{emoji:"🎓",shelf:"meme",name:"Tutorial",ko:"튜토리얼"},BROCCOLI:{emoji:"🥦",shelf:"meme",name:"Broccoli",ko:"브로콜리"},币安人生:{emoji:"🌴",shelf:"meme",short:"BinanceLife",name:"BinanceLife (币安人生)",ko:"바이낸스라이프"},哈基米:{emoji:"🐱",shelf:"meme",short:"Hajimi",name:"Hajimi (哈基米)",ko:"하지미"},龙虾:{emoji:"🦞",shelf:"meme",short:"Lobster",name:"Lobster (龙虾)",ko:"랍스터"},QQQB:{emoji:"📊",shelf:"stock",name:"Nasdaq 100",ko:"나스닥 100"},SPYB:{emoji:"🏛️",shelf:"stock",name:"S&P 500",ko:"S&P 500"},TSLAB:{emoji:"🚗",shelf:"stock",name:"Tesla",ko:"테슬라"},NVDAB:{emoji:"🎮",shelf:"stock",name:"NVIDIA",ko:"엔비디아"},AAPLB:{emoji:"🍎",shelf:"stock",name:"Apple",ko:"애플"},SPCXB:{emoji:"🚀",shelf:"stock",name:"SpaceX",ko:"스페이스X"},CRCLB:{emoji:"⭕",shelf:"stock",name:"Circle",ko:"서클"},MUB:{emoji:"🧠",shelf:"stock",name:"Micron",ko:"마이크론"},SNDKB:{emoji:"💾",shelf:"stock",name:"Sandisk",ko:"샌디스크"},MSTRB:{emoji:"🟠",shelf:"stock",name:"Strategy",ko:"스트래티지"},GMEB:{emoji:"🕹️",shelf:"stock",name:"GameStop",ko:"게임스탑"},BNCB:{emoji:"🏦",shelf:"stock",name:"CEA Industries",ko:"CEA 인더스트리"}};function Pe(e,t="en",n){const o=Object.hasOwn(gt,e)?gt[e]:void 0,s=o?.short??e,a=(t==="ko"?o?.ko:void 0)??o?.name??n?.name??e,r=o?.shelf??(n?.kind==="bstock"?"stock":"coin");return{symbol:e,emoji:o?.emoji??"🪙",shelf:r,short:s,name:a,named:o?.named??r==="stock"}}const me=e=>e.named?e.name:e.short;function kt(e,t,n="en"){const o=Object.keys(gt),s=a=>o.includes(a)?o.indexOf(a):o.length;return wn(e).map(a=>Pe(a.symbol,n,a)).filter(a=>a.shelf===t).sort((a,r)=>s(a.symbol)-s(r.symbol))}class ko extends Error{constructor(t){super(`No answer within ${Math.round(t/1e3)} seconds`),this.name="NoAnswer"}}async function gn(e,t){const n=new AbortController;let o;const s=new Promise((a,r)=>{o=setTimeout(()=>{r(new ko(e)),n.abort()},e)});try{return await Promise.race([t(n.signal),s])}finally{clearTimeout(o)}}const $o=[{url:"https://bsc.rpc.sentio.xyz",most:5},{url:"https://bsc.api.pocket.network",most:50}],vo=[{every:4e3,times:48},{every:16e3,times:84},{every:192e3,times:35}],xo=200;function Ao(e){const t=o=>Math.floor((e-xo)/o),n=vo.flatMap(({every:o,times:s})=>Array.from({length:s},(a,r)=>(t(o)-r)*o));return[...new Set(n)].filter(o=>o>0).sort((o,s)=>o-s)}const Ht=864e5;function kn(e){const{at:t,total:n}=e.at(-1),o=s=>n-e.find(a=>a.at>=t-s).total;return{total:n,day:o(Ht),week:o(7*Ht)}}function To(e,t,n){const o=(s,a)=>s&&a&&s.at<a.at?[s,a]:void 0;return{inner:o(e.find(s=>s.at>=t),e.findLast(s=>s.at<=n)),outer:o(e.findLast(s=>s.at<=t),e.find(s=>s.at>=n))}}const $n="0xcA11bde05977b3631167028862bE2a173976CA11",Ee=e=>(typeof e=="number"?e.toString(16):e.replace(/^0x/,"").toLowerCase()).padStart(64,"0"),Yt=(e,t)=>Ee(e)+Ee(64)+Ee(4)+t.padEnd(64,"0"),So=e=>{const t=[Yt(e,"c44956d1"),Yt($n,"0f28c97d")];return`0x252dba42${Ee(32)}${Ee(2)}${Ee(64)}${Ee(64+t[0].length/2)}${t.join("")}`};function Po(e){const t=typeof e=="string"?(e.slice(2).match(/.{64}/g)??[]).map(r=>Number(BigInt(`0x${r}`))):[],[n,,,,,o,s,,a]=t;if(o===0)return{block:n};if(o!==32||a===void 0)throw new Error("a node answered with something else");return{block:n,mark:{at:a*1e3,total:s}}}const zt=54e4,Mo=36e5;class Bo{constructor(t,n={}){this.chain=t,this.o=n,this.fetchFn=n.fetchFn??((o,s)=>fetch(o,s)),this.nodes=n.nodes??$o,this.now=n.now??Date.now}known=new Map;of="";last;asking;fetchFn;nodes;now;get marks(){return this.last&&this.now()-this.last.at<Mo?this.last.marks:void 0}async read(){if(this.last&&this.now()-this.last.at<zt)return this.last.marks;this.asking??=this.count().finally(()=>this.asking=void 0);try{return await this.asking}catch(t){if(this.marks)return this.marks;throw t}}async quietly(){return this.last&&this.now()-this.last.at<zt?this.last.marks:await this.handed()??this.marks}async handed(){const t=await this.o.first?.().catch(()=>{});if(t?.length)return this.last={marks:t,at:this.now()},t}async count(){const t=await this.handed();if(t)return t;this.of!==this.chain.protocolAdapterAddress&&this.known.clear(),this.of=this.chain.protocolAdapterAddress;const[{block:n,mark:o}]=await this.ask(["latest"]);if(!o)throw new Error("there is no such contract");const s=Ao(n),a=s.filter(h=>!this.known.has(h)),r=new Map([...this.known,...(await this.ask(a)).map(({block:h,mark:y})=>[h,y])]);this.known=new Map(s.map(h=>[h,r.get(h)]));const i=[...this.known.values(),o].filter(h=>h!==void 0);if(i.some((h,y)=>y>0&&(h.at<=i[y-1].at||h.total<i[y-1].total)))throw this.known.clear(),new Error("the counts do not fit together");return this.last={marks:i,at:this.now()},i}async ask(t){let n;for(const{url:o,most:s}of this.nodes){const a=Array.from({length:Math.ceil(t.length/s)},(r,i)=>t.slice(i*s,(i+1)*s));try{return(await Promise.all(a.map(r=>this.askNode(o,r)))).flat()}catch(r){n=r}}throw n}async askNode(t,n){const o=So(this.chain.protocolAdapterAddress),s=n.map((r,i)=>({jsonrpc:"2.0",id:i,method:"eth_call",params:[{to:$n,data:o},r==="latest"?r:`0x${r.toString(16)}`]})),a=await gn(8e3,async r=>{const i=await this.fetchFn(t,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(s),signal:r});if(!i.ok)throw new Error(`a node refused: ${i.status}`);return[await i.json()].flat()});return n.map((r,i)=>{const h=a.find(p=>p.id===i);if(!h?.result)throw new Error(h?.error?.message??"a node left an answer out");const y=Po(h.result);if(r!=="latest"&&y.block!==r)throw new Error("a node answered for another block");return y})}}const ze=e=>e.includes(".")?e.replace(/0+$/,"").replace(/\.$/,""):e,Ie=e=>{const[t,n]=e.split(".");return t.replace(/\B(?=(\d{3})+(?!\d))/g,",")+(n?`.${n}`:"")},qt=e=>e.toLocaleString("en-US",{useGrouping:!1,maximumFractionDigits:18}),it=(e,t)=>Math.floor(e*10**t*(1+1e-12))/10**t;function Te(e){return Ie(ze(e.toFixed(2)))}function Eo(e){return e>0&&e<.01?"<$0.01":`${e<0?"−":""}$${Ie(Math.abs(e).toFixed(2))}`}function Be(e){return e>=1e3?Ie(Math.floor(e).toString()):e>=1?Ie(ze(e.toFixed(4))):de(e)}const vn=e=>Math.min(18,Math.max(2,3-Math.floor(Math.log10(e))));function de(e){return e<=0||!Number.isFinite(e)?"0":e>=1e3?Ie(ze(e.toFixed(2))):Ie(ze(e.toFixed(vn(e))))}const Oe={cash:e=>Te(it(e,2)),amount:e=>Be(e>=1e3||!(e>0)?e:it(e,e>=1?4:vn(e))),dollars:e=>Eo(e>=.01?it(e,2):e)};function we(e){const t=ze(Math.abs(e).toFixed(1));return t==="0"?"0%":`${e>0?"+":"−"}${t}%`}const Oo=e=>e.slice(-12),F=e=>e.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),No={lt:"<",gt:">",amp:"&",quot:'"',nbsp:" "},Co=e=>e.replace(/<br\s*\/?>/g," ").replace(/<[^>]*>/g,"").replace(/&(?:#(\d+)|(\w+));/g,(t,n,o)=>n?String.fromCodePoint(Number(n)):No[o]??t),Io={plus:"M12 5v14M5 12h14",minus:"M5 12h14",down:"M12 4v15m0 0 6.5-6.5M12 19l-6.5-6.5",out:"M6 18 18 6m0 0H8.5M18 6v9.5",back:"M15 5l-7 7 7 7",chev:"M9 6l6 6-6 6",dn:"M7 10l5 5 5-5",x:"M6 6l12 12M18 6 6 18",check:"M5 12.5l4.5 4.5L19 7.5",copy:"M9 9h10v10H9zM5 15V5h10",eye:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",bell:"M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2.2 2.2 0 0 0 4 0",dots:"M5 12h.01M12 12h.01M19 12h.01",set:"M4 7.5h7.5M16.5 7.5H20M4 16.5h3.5M12.5 16.5H20M14 5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM10 14a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",lock:"M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3",key:"M15.5 4a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM12.3 11.7 4.5 19.5M7 17l2.5 2.5M9.6 14.4l2 2",del:"M9 6h11v12H9l-6-6zM12.5 9.5l4 5m0-5-4 5",swap:"M7 4v15m0 0-3.5-3.5M7 19l3.5-3.5M17 20V5m0 0-3.5 3.5M17 5l3.5 3.5",search:"M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM16 16l4 4",pen:"M5 19l1-4L16.5 4.5l3 3L9 18zM14 7l3 3",alert:"M12 4.5 21 19.5H3zM12 10v4.5M12 17h.01",wait:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4.5l3 2",up:"M12 20V5m0 0-6.5 6.5M12 5l6.5 6.5",again:"M19 12a7 7 0 1 1-2.2-5.1M19 4v4.5h-4.5",play:"M8 5.8v12.4L18 12z",menu:"M4 8.5h16M4 15.5h16"},Me=(e,t=24,n=2)=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true" style="width:${t}px;height:${t}px;stroke-width:${n}"><path d="${Io[e]}"/></svg>`,rt=(e,t=9.2)=>`<i class="bar" role="img" aria-label="${e}" style="width:${t}em"></i>`,ye=(e,t,n="")=>`<div class="kv"${n?` id="${n}"`:""}><span>${e}</span><span>${t}</span></div>`,We=(e="",t="")=>`<span class="disc${t?` ${t}`:""}" aria-hidden="true">${e?`<i>${e.replace(/\ufe0f/g,"")}</i>`:""}</span>`,Lo="M12 6h40a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H30L16 60V50h-4a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z",Do="M17 22h30a5 5 0 0 1 5 5v2a5 5 0 0 1-5 5H17a5 5 0 0 1-5-5v-2a5 5 0 0 1 5-5z",$t=(e=30)=>`<svg viewBox="0 0 64 64" width="${e}" height="${e}" aria-hidden="true"><path d="${Lo}" fill="#c4fc50"/><path d="${Do}" fill="#131313"/></svg>`,Uo=`abandon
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
`),jo=e=>e.toLowerCase().split(/[\s\d.,;:()-]+/).filter(Boolean),Wo=new Set(Uo);function Ro(e){if(/(?<![\w/])(?:0x)?[\da-f]{64}(?![\da-z])/i.test(e))return"key";const t=jo(e),n=t.filter(o=>Wo.has(o)).length;return t.length>=8&&n===t.length||t.length>=12&&n>=t.length*.8?"words":void 0}const Fo=e=>e.split(/\s+/),xn=e=>new Map(e.flatMap(([t,n])=>Fo(n).map(o=>[o,t]))),Ho=xn([["buy","buy buying get getting grab purchase ape invest spend put throw"],["sell","sell selling dump unload liquidate close exit"],["swap","swap convert exchange trade turn switch"],["alert","alert alerts notify ping remind watch warn inform"],["price","price prices quote"],["deposit","deposit"],["withdraw","withdraw send transfer"],["plan","schedule scheduled recurring regularly regular auto automatic automatically dca"],["not","dont cannot not never"],["off","cancel stop delete remove undo abort clear off nevermind"],["if","if when once whenever after until till unless"],["up","up rise rises rising gain gains climb climbs jump jumps pump pumps increase increases"],["down","down drop drops dropping fall falls falling lose loses crash crashes dips dumps decrease decreases"],["above","above over exceed exceeds higher"],["below","below under beneath lower"],["hit","hit hits reach reaches reached touch touches gets becomes equals"],["limit","limit"],["to","to"],["by","by"],["at","at"],["all","all everything entire whole"],["except","but except keep keeping leave leaving"],["foreign","won krw eur euro euros gbp pound pounds jpy yen cny yuan € £ ¥ ₩"],["later","tomorrow tonight later soon next"],["oddtime","hour hours minute minutes day days week weeks month months year years weekday weekdays weekend weekends biweekly hourly yearly twice every each last"],["memes","meme memes memecoin memecoins"],["stocks","stock stocks equity equities"],["filler",`of for worth with into in my mine me the a an please pls plz on some and i i'd i'll i'm i've im want wanna would like can could may will do or you u we us our let's lets go goes going gonna
     ahead just now right away today immediately asap quickly quick fast hey hi hello yo ok okay yes yeah yep sure thanks thank thx bot sir this that it its it's is be are amount order
     place make do give gimme from using use via coin coins token tokens share shares usd usdt dollar dollars buck bucks $ current currently market holding holdings position have has hold own got more
     another again only exactly about around extra back value then rest bag bags stack balance wallet account funds money am`]]),$e="(?:해|해요|해줘|해줘요|해줘라|해주세요|해주십시오|해주라|해줄래|해줄래요|해주실래요|해주시겠어요|해라|하자|하고|하기|하라고|할게|할게요|할께|할래|할래요|할까|할까요|합니다|하겠습니다|하려고|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|좀|요)?",be="(?:줘|줘요|줘라|주세요|주십시오|주라|주라고|줄래|줄래요|주실래요|주시겠어요|줄게|줄게요|주실|주면|주시면|주고|줄)",Yo=/(?:으로|이랑|에서|까지|부터|을|를|은|는|이|가|도|만|로|의|에|랑|하고|과|와|나|요)$/u,zo=[[["buy"],new RegExp(`^(?:사(?:${be}|자|자고|라|라고|봐|봐요|보자|볼게|볼래|볼까|요|죠|고|기|게|다|다줘|면|두자|둬|놔)?|살(?:래|래요|게|게요|께|께요|까|까요|거야|거예요|겁니다)?|삽니다|산다|사겠습니다|(?:매수|구매|구입)${$e}|담아${be}?|담자|담을래)$`)],[["sell"],new RegExp(`^(?:팔(?:아(?:${be}|라|라고|요|봐|버려|버리자|치워|치우자)?|자|래|래요|게|게요|께|고|기|다|면|까|까요|거야|거예요|겁니다|겠습니다)|팝니다|판다|(?:매도|판매|처분|청산|현금화)${$e}|던져|던지자)$`)],[["swap"],new RegExp(`^(?:바꿔${be}?|바꾸(?:자|고|기)|바꿀(?:래|게|까)요?|(?:환전|교환|스왑)${$e})$`)],[["alert"],new RegExp(`^(?:알려(?:${be}|라|요)?|(?:알림|알람)(?:을|이|도)?${$e}|울려${be}?|말해${be}?|얘기해${be}?|연락${$e})$`)],[["price"],/^(?:가격|가격은|가격이|가격을|시세|시세는|시세가|시세를|얼마|얼마야|얼마예요|얼마에요|얼마인가요|얼마임|얼마니|얼마지|얼마죠|얼마나)$/],[["deposit"],new RegExp(`^(?:입금|충전)${$e}$`)],[["withdraw"],new RegExp(`^(?:(?:출금|인출|송금|전송)${$e}|보내(?:${be}|기|자|고)?)$`)],[["line"],new RegExp(`^(?:(?:손절|익절|손절매|스탑로스)(?:선|가)?(?:을|를)?${$e})$`)],[["plan"],new RegExp(`^(?:정기|정기적으로|자동|자동으로|꾸준히|예약${$e})$`)],[["off"],new RegExp(`^(?:(?:취소|중지|중단|해제|삭제)${$e}|그만(?:해|둬|두자|하자|할래)?|지워${be}?|지우(?:기|자)|꺼${be}?|끄(?:기|자|고)|없애${be}?|멈춰${be}?|됐어|됐어요|관둬|관두자)$`)],[["not"],new RegExp(`^(?:안|안(?:돼|되|될|사|살|팔)[가-힣]*|ᄂ+|못|싫(?:어|어요|다|은데|은데요|습니다)|마|마라|마요|마세요|말자|말래|말아${be}?|않(?:아|을래|을게|고)|(?:사|팔)지(?:마|마라|마요|마세요|말고|말자|말아|않아|않을래)?)$`)],[["up","if"],/^(?:오르면|오르거든|오를때|올라가면|올라오면|올랐을때|상승하면|상승시|뛰면)$/],[["up"],/^(?:오르|오를|오르거나|올라|올라갈|올라가거나|상승|상승할|급등)$/],[["above","if"],/^(?:넘으면|넘어가면|넘어서면|넘기면|넘을때|이상이면|이상되면|이상일때|초과하면|초과면|돌파하면|돌파시|뚫으면|뚫리면)$/],[["above"],/^(?:이상|이상으로|초과|위|위로|돌파|넘을|넘어|넘게|넘어갈)$/],[["down","if"],/^(?:내리면|내리거든|내릴때|내려가면|내려오면|떨어지면|떨어질때|떨어졌을때|하락하면|하락시|빠지면)$/],[["down"],/^(?:내리|내릴|내리거나|내려|내려갈|떨어|떨어질|떨어져|떨어지거나|하락|하락할|급락)$/],[["below","if"],/^(?:이하면|이하이면|이하로가면|이하일때|미만이면|미만일때|밑돌면|깨지면|깨면)$/],[["below"],/^(?:이하|이하로|미만|미만으로|아래|아래로|밑|밑으로)$/],[["hit","if"],/^(?:되면|되거든|될때|됐을때|가면|오면|닿으면|도달하면|도달시|찍으면|찍을때|이면|일때|뜨면)$/],[["hit"],/^(?:될|도달|도달할|찍을)$/],[["limit"],/^(?:지정가|지정가로)$/],[["if"],/^(?:만약|만약에|만일|때|때에|때마다|경우|경우에)$/],[["all"],/^(?:전부|전부다|다|전량|모두|모두다|몽땅|싹|싹다|전체|죄다)(?:를|을|요)?$/],[["except"],/^(?:남기고|남겨|남겨두고|남겨놓고|빼고|제외|제외하고|제외한|놔두고)$/],[["foreign"],/^(?:원|원어치|만원|만원어치|천원|유로|엔|위안|파운드)$/],[["later"],/^(?:내일|모레|글피|이따|이따가|나중|나중에|다음|다음주|다음주에|다음달|다음달에|다음에|곧)$/],[["oddtime"],/^(?:매시간|매시|격주|격일|격월|매년|평일|평일에|주말|주말에|마다|말일|월말|월초|시간|하루|일주일)$/],[["memes"],/^(?:밈|밈코인|밈코인을|밈코인도)$/],[["stocks"],/^(?:주식|주식을|주식도)$/],["filler",/^(?:어치(?:만|를|씩)?|씩|치|좀|조금|조금만|약간|살짝|코인|코인을|토큰|종목|지금|바로|당장|그냥|일단|오늘|제발|빨리|얼른|어서|부탁|부탁해|부탁해요|부탁드려요|부탁드립니다|해|해줘|해줘요|해주세요|해줄래|해줄래요|해라|하자|할게|할게요|할래|할래요|합니다|하고|하기|하는|싶어|싶다|싶어요|싶은데|싶은데요|싶습니다|줘|줘요|주세요|줄래|줄래요|주라|주실래요|내|제|내가|제가|나|나는|저|저는|나의|저의|네|넵|예|응|어|음|야|봇|봇아|저기|저기요|혹시|한번|한번만|한|번|만큼|정도|정도만|쯤|가진|가지고|가지고있는|있는|보유|보유한|보유중인|갖고|거|것|걸|그거|이거|걸로|으로|로|을|를|은|는|이|가|도|만|의|에|에서|주문|주문해|주문해줘|주문할게|넣어줘|거래|거래해줘|시장가|시장가로|현재가|현재가로|현재|안녕|안녕하세요|고마워|감사|감사합니다|고고|돈|불|설정|설정해|설정해줘|맞춰|맞춰줘|걸어|걸어줘|켜|켜줘|가격에|시세로|그리고|나머지|나머지는|남은|산|샀던|모은|들고|들고있는|이제|그럼|그러면|자|아|오|와|님|봇님|수|있나요|있어요|있어|있을까요|있니|있을까|좋겠다|좋겠어|좋겠어요|좋겠습니다|고맙겠습니다|감사하겠습니다|다시|또|다른|다른거|아무|아무거나|뭐|뭐든|돼|돼요|되나요|될까요|받아|받아요|나와|나와요|[\u110f\u1112\u1172\u116e\u110b\u1100]+)$/]],qo=xn([["am","§am 오전 오전에"],["pm","§pm 오후 오후에"],["morning","morning mornings 아침 아침에 아침마다"],["noon","noon midday 정오 정오에 점심 점심에"],["afternoon","afternoon afternoons"],["evening","evening evenings 저녁 저녁에 저녁마다"],["night","night nights 밤 밤에 밤마다"],["midnight","midnight 자정 자정에"],["dawn","새벽 새벽에"],["day","낮 낮에"]]),_o=[[/^(?:sun|sundays?|일요일.*|일욜)$/,0],[/^(?:mon|mondays?|월요일.*|월욜)$/,1],[/^(?:tues?|tuesdays?|화요일.*|화욜)$/,2],[/^(?:wed|wednesdays?|수요일.*|수욜)$/,3],[/^(?:thu|thurs?|thursdays?|목요일.*|목욜)$/,4],[/^(?:fri|fridays?|금요일.*|금욜)$/,5],[/^(?:sat|saturdays?|토요일.*|토욜)$/,6]],Ko="(?:sun|mon|tue|wed|thu|fri|sat)[a-z]*",Go=[[/([a-z]{2,})\/usdt?\b/g,"$1"],[/(\d) ?\/ ?(day|week|month)\b/g,"$1 §$2 "],[/\$ (?=\d)/g,"$"],[/(\d) (?=(?:달러|달라|딸라|불|usdt|usd|dollars?|bucks?|테더|%|퍼센트|프로|percent|pct|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|위안|파운드|shares?|coins?|tokens?|pieces?|units?)(?![a-z\d]))/g,"$1"],[/(\d) (?=\$(?![\p{L}\d]))/gu,"$1"],[/(\d) (?=(?:개|주|원)(?=\s|어치|씩|만|을|를|으로|$))/g,"$1"],[/(\d) (?=(?:만|천|백)\s?(?:원|달러|불))/g,"$1"],[/(s&p|\bsp|에스앤피) ?500(?=\s|[를을은는이가도]|$)/g,"s&p"],[/(nasdaq|나스닥) ?100(?=\s|[를을은는이가도]|$)/g,"$1"],[/([가-힣])(?=[+-]?\$?\d)/g,"$1 "],[/(\d) ?분의 ?(\d)/g,"$2/$1"],[/\bstop[ -]?loss(?:es)?\b|\btake[ -]?profits?\b/g," §line "],[/\bget rid of\b|\bcash out\b/g," sell "],[/\b(?:to|into|for|in) cash\b/g," to usdt "],[/현금으로/g," usdt로 "],[/\bonce(?= *$)/g," "],[/\bbuy the dip\b/g," buy "],[/\b(?:let me know|tell me|message me|text me)\b/g," alert "],[/\b(?:alert|notify|ping|remind|warn) me\b/g," alert "],[/\bnever ?mind\b/g," nevermind "],[/\bas soon as\b/g," once "],[/\bhow (?:much|many)\b/g," price "],[/\b(?:do|does|did|can|could|should|would|will) not\b/g," don't "],[/\bof all\b/g," of "],[/올인|풀매수|몰빵/g," 사 전부 "],[/(?<![\d:])(\d{1,2}):(\d{2})(?: ?([ap]m)(?![a-z]))?(?:에)?(?![a-z\d])/g," §t$1:$2 §$3 "],[/\bhalf past (\d{1,2})(?: ?([ap]m)\b)?/g," §t$1:30 §$2 "],[/(?<![\d:])(\d{1,2}) ?o'?clock(?: ?([ap]m)\b)?/g," §t$1:00 §$2 "],[/(?<![\d:])(\d{1,2}) ?([ap]m)(?![a-z])/g," §t$1:00 §$2 "],[/(?<![\d:])(\d{1,2}) ?시 ?(\d{1,2}) ?분(?: ?(?:정도|쯤))?(?:에는|에|마다)?/g," §t$1:$2 "],[/(?<![\d:])(\d{1,2}) ?시 ?반(?: ?쯤)?(?:에는|에|마다)?(?=\s|$)/g," §t$1:30 "],[/(?<![\d:])(\d{1,2}) ?시(?: ?(?:정각|쯤))?(?:에는|에|마다)?(?=\s|$)/g," §t$1:00 "],[/(?<!§)\b([ap]m) (?=§t)/g," §$1 "],[/\bonce (?=(?:a|per|every) (?:day|week|month)\b)/g," "],[/\b(?:every|each|a|per) ?day\b|\beveryday\b|\bdaily\b/g," §day "],[/\b(?:every|each) (?=(?:morning|evening|night)s?\b)/g," §day "],[/\b(?:every|each) weekdays?\b|\b(?:every|each) weekends?\b/g," §odd "],[/\b(?:every|each|a|per) week\b|\bweekly\b/g," §week "],[/\b(?:every|each|a|per) month\b|\bmonthly\b/g," §month "],[new RegExp(`\\b(?:every|each) (?=${Ko}\\b)`,"g")," §week "],[/\b(?:on )?((?:sun|mon|tues|wednes|thurs|fri|satur)days)\b/g," §week $1 "],[/\b(?:\d+ times|\d+x|every other|every (?:\d+|two|three|few|second))\b/g," §odd "],[/하루(?= ?(?:한|1) ?번| ?\$?\d)/g," §day "],[/(?:(?:\d+|한|두|세|네|몇) ?(?:시간|분|초)|(?:[2-9]|\d{2,}|두|세|네|다섯|몇) ?(?:일|주일?|달|개월|년)) ?(?:마다|간격|에(?= ?(?:한|1) ?번))|(?:이틀|사흘|나흘|열흘|보름)(?:마다|에)?/g," §odd "],[/(?:1 ?주일?|일주일|주)마다|(?:1 ?주일?|일주일|한 ?주)에/g," §week "],[/1 ?일마다/g," §day "],[/(?:매일\s?){2}|매일(?:마다|에)?|날마다|하루마다|하루에/g," §day "],[/매주 ?[월화수목금토일]{2,}(?:에|마다)?(?=\s|$)/g," §odd "],[/매주 ([월화수목금토일])(?=\s|$)/g," §week $1요일 "],[/매주(?:에)?/g," §week "],[/매달(?:마다|에)?|매월(?:마다|에)?|(?:1 ?)?(?:달|개월)마다|(?:한|1) ?(?:달|개월)(?:마다|에)/g," §month "],[/([월화수목금토일]요일)마다/g," §week $1 "],[/(?<!\d)(?:한|1) ?번(?:씩|만)?(?=\s|$)/g," "],[/(?:두|세|네|\d+) ?번(?:씩|만)?(?=\s|$)|(?:주|월|일|하루에?) ?\d+ ?회/g," §odd "]];function Vo(e){const t=e.normalize("NFKC").toLowerCase().replace(/[’‘`´]/g,"'").replace(/[−–—]/g,"-").replace(/\u2044/g,"/").replace(/^\s*\/(\w+)(?:@\w+)?/,"$1").replace(/(?<![\d.,])([1-9]\d{0,2}(?:,\d{3})+)(?![\d,])/g,a=>a.replace(/,/g,"")),n=/\d,\d/.test(t),o=t.replace(/\b([ap])\s?\.\s?m\b\.?/g,"$1m").replace(/(?<![\p{L}\d])\.(?=\d)/gu,"0.").replace(/@[a-z]\w*/g," ").replace(/@/g," at ").replace(/[^\p{L}\p{N}\s$%&'+\-.:/€£¥₩]/gu," ").replace(/(?<=\p{L})-(?=\$?\d)/gu," -").replace(/(?<!\d)[.:]|[.:](?!\d)|\/(?![\p{L}\d])|(?<![\p{L}\d])\/|[+-](?!\$?\d)|(?<=\d)-/gu," "),s=a=>a.replace(/\s+/g," ");return{text:s(Go.reduce((a,[r,i])=>s(a.replace(r,i)),s(` ${o} `))).trim(),broken:n}}const Qo=[["cash","달러|달라|딸라|불|usdt|usd|dollars?|bucks?|테더|\\$"],["percent","%|퍼센트|퍼|프로|percent|pct"],["foreign","(?:만|천|백)*원|won|krw|eur|euros?|gbp|pounds?|yen|yuan|유로|엔|위안|파운드|€|£|¥|₩"],["count","개|주|k|m|shares?|coins?|tokens?|pieces?|units?|만(?:달러|불)?|천(?:달러|불)?|백(?:달러|불)?"]],Xo=new RegExp(`^([+-]?)([$€£¥₩]?)([+-]?)(\\d+(?:\\.\\d+)?)(?:${Qo.map(([,e])=>`(${e})`).join("|")})?(?:어치|치|짜리|정도|쯤|가량|만큼|씩|만)*(로|으로|까지|에|이|가|을|를|은|는|의)?만?(?:이?요|예요|이에요)?$`,"u");function Zo(e){const t=Xo.exec(e);if(!t)return;const[,n,o,s,a,r,i,h,y,p]=t,A=n||s;if(h||/[€£¥₩]/.test(o))return[{is:"foreign",text:e}];if(y)return[{is:"count",text:e}];const N=p==="에"?[{is:"at",text:p}]:p&&/^(?:로|으로|까지|이|가)$/.test(p)?[{is:"to",text:p}]:[];return[{is:i?"percent":r||o?"cash":"number",n:a,sign:A},...N]}const _t=/[가-힣]/;function Jo(e){function t(s){const a=s.replace(/^[$#](?=\D)/,""),r=a.replace(Yo,"");for(const i of[s,a,r,r.replace(/(?:코인|토큰|주식)$/u,"")]){const h=i?go(e,i):void 0;if(h)return{is:"coin",token:h}}}function n(s){if(s==="§day"||s==="§week"||s==="§month")return[{is:"every",every:s.slice(1)}];if(s==="§")return[];if(s==="§odd")return[{is:"oddtime",text:""}];if(s==="§line")return[{is:"line",text:""}];const a=/^§t(\d+):(\d+)$/.exec(s);if(a)return[{is:"clock",hour:Number(a[1]),minute:Number(a[2])}];const r=t(s);if(r)return[r];const i=Zo(s);if(i)return i;const h=/^(\d)\/(\d)(?:만|씩|을|를)?$/.exec(s);if(h&&Number(h[1])>0&&Number(h[1])<Number(h[2]))return[{is:"part",n:Number(h[1])/Number(h[2])}];if(/^(?:half|절반|반절|반)(?:만|을|은|정도|만요|이요|요)?$/.test(s))return[{is:"part",n:.5}];if(s==="quarter")return[{is:"part",n:.25}];if(s==="third")return[{is:"part",n:1/3}];const y=/^(\d{1,2})(?:st|nd|rd|th|일|일에|일날)$/.exec(s);if(y)return[{is:"monthday",n:Number(y[1])}];const p=_o.find(([S])=>S.test(s));if(p)return[{is:"weekday",n:p[1]}];const A=qo.get(s);if(A)return[{is:"half",half:A}];if(/^[a-z]+n't$/.test(s))return[{is:"not",text:s}];const N=Ho.get(s);if(N)return N==="filler"?[]:[{is:N,text:s}];const W=zo.find(([,S])=>S.test(s));if(W)return W[0]==="filler"?[]:W[0].map(S=>({is:S,text:s}))}function o(s){const a=/^(\$?\d+(?:\.\d+)?)([a-z$][a-z\d$&]*)$/.exec(s)??/^([a-z]+)(\d+(?:\.\d+)?)$/.exec(s);if(a&&!_t.test(s)){const r=[n(a[1]),n(a[2])];return r.every(i=>i?.some(h=>h.is==="coin"||h.is==="number"||h.is==="cash"))?r.flatMap(i=>i):void 0}if(!(!_t.test(s)||s.length>24))for(let r=s.length-1;r>0;r--){const[i,h]=[s.slice(0,r),s.slice(r)];if(i.length===1&&!"다좀반금".includes(i))continue;const y=n(i);if(!y)continue;const A=(h.length>1||h==="사"&&y.some(N=>N.is==="coin"||N.is==="cash")?n(h):void 0)??o(h);if(A)return[...y,...A]}}return s=>{const{text:a,broken:r}=Vo(s),i=a.split(" ").filter(Boolean),h=[];for(let y=0;y<i.length;){const p=[3,2].map(N=>({n:N,name:i.slice(y,y+N)})).filter(({n:N,name:W})=>W.length===N&&!W.some(S=>/^[§\d]/.test(S))).map(({n:N,name:W})=>({n:N,coin:t(W.join(" "))??t(W.join(""))})).find(({coin:N})=>N);if(p){h.push(p.coin),y+=p.n;continue}const A=i[y++];h.push(...n(A)??o(A)??[{is:"odd",text:A}])}return{parts:os(h),broken:r}}}function es(e,t){if(e===24&&!t)return 0;if(!(e>23))switch(t){case void 0:return e;case"am":case"dawn":return e>12?void 0:e%12;case"morning":return e>12?void 0:e;case"pm":case"afternoon":return e<12?e+12:e;case"noon":case"day":return e<10?e+12:e;case"evening":return e===12?void 0:e<12?e+12:e;case"night":return e===12?0:e>=6&&e<12?e+12:e;case"midnight":return e===12||e===0?0:void 0}}const ts={morning:9,noon:12,evening:19,night:21,midnight:0},ns=e=>e?.is==="at"?e.text:void 0;function os(e){const t=e.some(p=>p.is==="every"),n=e.map((p,A)=>t&&p.is==="number"&&(e[A-1]?.is==="at"||ns(e[A+1])==="에")?{is:"clock",hour:Number(p.n),minute:0}:p),o=n.filter(p=>p.is==="clock"),s=[...new Set(n.flatMap(p=>p.is==="half"?[p.half]:[]))],a=n.filter(p=>p.is!=="clock"&&p.is!=="half");if(!o.length&&!s.length)return a;const[r]=o,i=s[0]&&ts[s[0]],h=r?es(r.hour,s[0]):i,y=r?.minute??0;return o.length>1||s.length>1||h===void 0||y>59?[...a,{is:"oddtime",text:""}]:[...a,{is:"time",hour:h,minute:y}]}const ss=[[/^(잔고|잔액|내\s*잔고|내\s*계좌|지갑|손익|수익률?|(\S+\s+)?얼마나?\s*(있|남|벌|잃|가지고|갖고)\S*|(내\s*)?(손익|수익)(은|이)?\s*얼마\S*|(my\s+)?(balance|portfolio|holdings|wallet|profit|pnl)|what\s+do\s+i\s+have|(how\s+(much|many)|what)\b.*\bi\s+(have|own|hold))$/,"balance"],[/^(남의\s*눈|남의\s*눈으로\s*보기|남들\s*눈|남|누가\s*(봐|볼|보)\S*(\s*수\s*있\S*)?|who can see\b.*|(the\s+)?stranger|strangers?('s)?\s*view|what\s*(do\s*)?(others|strangers)\s*see|eye)$/,"eye"],[/^(입금|충전|입금\s*주소|돈\s*넣기|deposit(\s+address)?|add\s*(money|funds)|top\s*up)$/,"deposit"],[/^(출금|인출|송금|보내기|돈\s*빼기|withdraw(al)?|send|send\s*out|send\s*money)$/,"withdraw"],[/^(규칙|한도|내\s*한도|설정|rules|(my\s+)?limits|settings)$/,"rules"],[/^(알림|알람|가격\s*알림|(my\s+)?alerts?|price\s*alerts?)$/,"alerts"],[/^(예약|(예약|정기|자동)\s*(매수|구매)|(my\s+)?plans?|schedules?|scheduled\s*buys?)$/,"plans"],[/^(목록|코인|종목|토큰|주식|(뭐|뭘|무엇을)\s*(살\s*수\s*있(어|나|어요|나요)|사지|살까|사야\s*\S+)|((코인|종목)\s*)?추천\S*|가격|시세|tokens|coins|stocks|list|prices?|what\s+(can|should)\s+i\s+(buy|trade)|recommend.*)$/,"tokens"],[/^(도움말|도움|도와\s*줘|사용법|어떻게\s*(써|쓰|사용|하)\S*|뭐\s*할\s*수\s*있\S*|help(\s+me)?|commands|how\s+do(es)?\s+(this|it|you)\s+work|what\s+can\s+(you|i)\s+do)$/,"help"],[/^(메뉴|시작|처음|안녕|안녕하세요|menu|start|hi|hello|hey|gm)$/,"menu"],[/^(연습\s*(그만|끝|끝내기|종료|나가기)(\s*할래|\s*해줘)?|(leave|stop|end|quit|exit)\s+(the\s+)?(practice|demo))$/,"leave"],[/^(연습(\s*모드)?(\s*(할래|할게|시작|해볼래|하고\s*싶어)\S*)?|(start\s+)?(the\s+)?(practice|demo)(\s+mode)?|try)$/,"practice"],[/^(언어(\s*(변경|바꾸기|바꿔\s*줘))?|(한국어|영어|한글)(로)?(\s*(해\s*줘|바꿔\s*줘|변경|말해\s*줘|할래))?|(change\s+)?(the\s+)?language|(switch\s+to\s+|in\s+)?(english|korean))$/,"language"],[/^(탈퇴|내?\s*(정보|기록|데이터)\s*(모두|전부|다)?\s*(지우기|지워\s*줘?|삭제)|forget(\s*me)?|delete\s*(my\s*)?(data|account|everything))$/,"forget"],[/^(고마워요?|감사합니다|감사해요|감사|수고(했어요?|하셨습니다)?|thanks?(\s+you)?(\s+(so|very)\s+much)?|thx|ty)$/,"thanks"]],as=/^(?:please\s+)?(?:show|open|see|check)\s+(?:me\s+)?(?:my\s+|the\s+)?|\s*(?:좀\s*)?(?:보여\s*줘|보여\s*주세요|알려\s*줘|알려\s*주세요|열어\s*줘|확인|볼래|please)$/g,rs=/자동\s*(매매|거래)|알아서\s*(사|팔|매매|거래|투자)|\b(auto|copy)[- ]?trad(e|es|ing)\b|\b(trade|invest) for me\b/,is=/^(아니|아니요?|아뇨|안\s*해|안\s*할래|싫어|no|nope|nah)$/,cs=16,pe=(e,t)=>({kind:"unknown",reason:e,...t&&{word:t}});function ds(e){const t=e.trim().toLowerCase().replace(/^\/(\w+)(@\w+)?/,"$1").replace(/[!?.~\s]+$/,"").replace(/\s+/g," ");if(e.trim()==="?")return{kind:"help"};if(is.test(t))return{kind:"cancel"};if(rs.test(t))return pe("alone");for(const n of[t,t.replace(as,"").trim()])for(const[o,s]of ss)if(o.test(n))return{kind:s}}const ct=new WeakMap;function ls(e,t,n){const o=ds(t);if(o)return o;if(t.length>300)return pe("unclear");ct.has(e)||ct.set(e,Jo(e));const{parts:s,broken:a}=ct.get(e)(t),r=(...w)=>s.some(O=>w.includes(O.is)),i=w=>s.filter(O=>O.is===w),h=i("coin").map(w=>w.token),y=[...new Set(h)].filter(w=>w.symbol!==ne),p=i("odd").map(w=>w.text),A=w=>[...new Set(i(w).map(O=>Number(O.n)))],N=r("buy","sell","swap"),W=r("every"),[S]=[["if"],["up","down","above","below","hit"],["at"]].map(w=>s.findIndex((O,K)=>w.includes(O.is)&&(O.is!=="at"||v(K)))).filter(w=>w>=0);function v(w){const O=s[$(w)?w-1:w+1];return O?.is==="cash"||O?.is==="number"}function $(w){const O=s[w];return"text"in O&&/[가-힣]/.test(O.text)}const T=S!==void 0||r("limit");if(a&&(N||W||r("alert")||n))return pe("no-amount");if(r("off")||r("not")&&(N||y.length>0))return r("alert")?{kind:"alerts"}:W||r("plan")?{kind:"plans"}:y.length>1?pe("one-at-a-time"):{kind:"cancel",...y[0]&&{token:y[0]}};if(r("line"))return{kind:"rules"};if(y.length>1&&(N||W||r("alert"))||r("buy")&&r("sell")||N&&r("deposit","withdraw"))return pe("one-at-a-time");if(r("foreign")&&(N||W||r("alert")||y.length>0||n))return pe("only-usdt");const C=s.some(w=>"sign"in w&&w.sign==="-"),P=w=>{const O=y[0]??(p.length?void 0:w);return O?O.swapProviders.length?{token:O}:{no:pe("not-tradable",O.symbol)}:p.length?{no:pe("no-token",p.reduce((K,V)=>V.length>K.length?V:K))}:r("swap")||!h.length?{}:{no:pe("cash-token")}},E=()=>{const[w,O]=[A("cash"),A("number")],K=w.length===1?w[0]:w.length===0&&O.length===1&&(O[0]>=1||n&&!N)?O[0]:void 0,V=i(w.length?"cash":"number")[0]?.n;return!K||V.length>cs||C||r("percent","part","all","except","count")?{sure:!1}:{spend:V,sure:w.length+O.length===1}},L=()=>{const w=[...new Set([...A("percent").map(O=>O/100),...i("part").map(O=>O.n),...n?.purpose==="sell"&&!N?A("number").map(O=>O/100):[]])];if(!(C||r("cash","count")||r("number")&&(N||n?.purpose!=="sell")))return r("except")?w.length===1&&w[0]>0&&w[0]<1?1-w[0]:void 0:r("all")?w.every(O=>O===1)?1:void 0:w.length===1&&w[0]>0&&w[0]<=1?w[0]:void 0},H=(w,O)=>p.length||!O?{kind:"unsure",guess:w,odd:p}:w;function l(w){const{spend:O=N?void 0:w?.spend,sure:K}=E(),{token:V,no:ae}=P(w?.token);return ae||(V?O?H({kind:"buy",token:V,spend:O},K||w?.spend===O):{kind:"pick",purpose:"buy",token:V}:{kind:"pick",purpose:"buy",...O&&{spend:O},...r("memes")?{shelf:"meme"}:r("stocks")?{shelf:"stock"}:{}})}function k(w){const O=L()??(N?void 0:w?.fraction);if(r("except")&&!r("percent","part","cash","number","count"))return pe("one-at-a-time");const{token:K,no:V}=P(w?.token);return V||(!K||!O?{kind:"pick",purpose:"sell",...K&&{token:K},...O&&{fraction:O}}:H({kind:"sell",token:K,fraction:O},!0))}function f(){if(!r("swap"))return r("sell")?"sell":"buy";const w=s.filter(O=>O.is==="coin"||O.is==="cash").at(-1);return w&&h.length+i("cash").length>1&&(w.is==="cash"||w.is==="coin"&&w.token.symbol===ne)?"sell":"buy"}function b(w){const[O,K,V,ae]=[new Set(i("every").map(R=>R.every)),new Set(i("weekday").map(R=>R.n)),new Set(i("monthday").map(R=>R.n)),i("time")],[J]=O;if(!(O.size<=1&&K.size<=(J==="week"?1:0)&&V.size<=(J==="month"?1:0)&&[...V].every(R=>R>=1&&R<=28)&&(J||!ae.length))||T||r("sell","later","oddtime"))return pe("time");const c=J?{every:J,hour:ae[0]?.hour??9,minute:ae[0]?.minute??0,...J==="week"&&{weekday:[...K][0]??1},...J==="month"&&{monthday:[...V][0]??1}}:w?.time,{token:u,no:x}=P(w?.token);if(x)return x;const M=E(),j=M.spend??w?.spend;return!u||!j||!c?{kind:"pick",purpose:"plan",...u&&{token:u},...j&&{spend:j},...c&&{time:c}}:H({kind:"plan",token:u,spend:j,time:c},M.sure||M.spend===void 0)}function I(w){const{token:O,no:K}=P(w?.token);if(K)return{missing:K};const V={missing:{kind:"pick",purpose:"alert",...O&&{token:O}}};if(!O)return V;const ae=s.flatMap((R,te)=>R.is==="cash"||R.is==="number"||R.is==="percent"?[{...R,i:te}]:[]),J=S===void 0||!N?ae:$(S)?ae.filter(R=>R.i<S).slice(-1):ae.filter(R=>R.i>S).slice(0,1),d=r("down","below")||J[0]?.sign==="-",c=r("up","above")||J[0]?.sign==="+",u=Number(J[0]?.n);if(J.length!==1||!(u>0)||c&&d)return V;const x=d?"below":c?"above":void 0,M=p.length?{odd:p}:{};if(J[0].is==="percent")return x&&!(d&&u>=100)?{token:O,pct:u,when:x,...M}:V;const j=(r("by")||J[0].sign!==""||r("up","down"))&&!r("above","below","hit","to","at");return{token:O,price:u,...x&&{when:x},...j&&{move:j},...M}}const U=w=>{const{missing:O,...K}=I(w);return O??{kind:"alert",...K}};if(W&&r("alert")&&!N)return pe("time");const Y=r("cash","number","percent");if(W)return b(n?.purpose==="plan"&&!N?n:void 0);if(r("alert")&&!(N&&T))return N&&Y?pe("one-at-a-time"):!y.length&&!p.length&&!Y?{kind:"pick",purpose:"alert"}:r("price")&&!T&&!Y?l():U();if((N||y.length>0&&Y)&&r("later","time","oddtime","weekday","monthday")||N&&r("at")&&s[0].is==="at"&&Number(s[1].n)<=24)return pe("time");if(N&&T){const w=U();return w.kind==="alert"?{...w,kind:"when",side:f()}:w.kind==="unknown"&&w.reason!=="no-token"?w:pe("alone")}if(r("plan"))return b();if(N)return f()==="sell"?k():l();if(r("deposit"))return{kind:"deposit"};if(r("withdraw"))return{kind:"withdraw"};const Z=y.length>0||r("cash","number","percent","part","all","memes","stocks","count")||n?.purpose==="plan"&&r("time","weekday","monthday");if(n&&Z&&y.length<=1)return{buy:l,sell:k,plan:b,alert:U}[n.purpose](n);if(y.length===1){if(T&&Y)return U();if(r("cash","number")){const w=l();return w.kind==="buy"?{kind:"unsure",guess:w,odd:p}:w}if(!p.length||r("price"))return l()}return!p.length&&!y.length&&r("memes","stocks","cash")?l():pe("unclear")}function us(e){return/^ko\b/i.test(e??"")?"ko":"en"}const hs=e=>e==="ko"?"Asia/Seoul":"UTC",ps=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];function ms(e){try{return new Intl.DateTimeFormat("en-US",{timeZone:e}),!0}catch{return!1}}function Nt(e,t){const n=new Intl.DateTimeFormat("en-US",{timeZone:e,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",weekday:"short"}).formatToParts(t),o=s=>n.find(a=>a.type===s).value;return{year:+o("year"),month:+o("month"),day:+o("day"),hour:+o("hour"),minute:+o("minute"),weekday:ps.indexOf(o("weekday"))}}function Ge(e,t){const n=Nt(e,t);return`${n.year}-${String(n.month).padStart(2,"0")}-${String(n.day).padStart(2,"0")}`}function bs(e,t,n,o,s,a){const r=Date.UTC(t,n-1,o,s,a),i=y=>{const p=Nt(e,y);return r-Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute)};let h=r;for(let y=0;y<2;y++)h+=i(h);return h+Math.max(0,i(h))}function vt(e,t,n){const o=Nt(t,n);for(let s=0;s<=62;s++){const a=new Date(Date.UTC(o.year,o.month-1,o.day+s));if(e.every==="week"&&a.getUTCDay()!==(e.weekday??1)||e.every==="month"&&a.getUTCDate()!==(e.monthday??1))continue;const r=bs(t,a.getUTCFullYear(),a.getUTCMonth()+1,a.getUTCDate(),e.hour,e.minute);if(r>n)return r}throw new Error("no due date found")}function fs(e,t){return e.flatMap(n=>{if(n.hit!==void 0)return[{alert:n,price:n.hit}];const o=t(n.symbol);return o===void 0?[]:(n.when==="above"?o>=n.price:o<=n.price)?[{alert:n,price:o}]:[]})}const xt={maxPerTrade:100,maxPerDay:300,stopLossPct:10,takeProfitPct:50},dt={maxPerTrade:[30,50,100,300],maxPerDay:[100,300,500,1e3],stopLossPct:[5,10,20,30],takeProfitPct:[20,50,100,200]};function Kt(e,t,n){if(e.maxPerTrade!==null&&t>e.maxPerTrade)return{rule:"maxPerTrade",limit:e.maxPerTrade};if(e.maxPerDay!==null&&n+t>e.maxPerDay)return{rule:"maxPerDay",limit:e.maxPerDay}}function ys(e,t,n){const o=[];for(const s of t){const a=n(s.symbol);if(a===void 0||s.amount<=0||s.cost<=0)continue;const r=s.amount*a,i=(r/s.cost-1)*100,h={symbol:s.symbol,cost:s.cost,value:r,changePct:i};e.stopLossPct!==null&&!s.alerted&&i<=-e.stopLossPct?o.push({line:"stop",...h}):e.takeProfitPct&&!s.cheered&&i>=e.takeProfitPct&&o.push({line:"profit",...h})}return o}function ws(e,t,n){return t.flatMap(o=>{const s=n(o.symbol);if(s===void 0||o.cost<=0)return[];const a=(o.amount*s/o.cost-1)*100;return o.alerted&&a>-(e.stopLossPct??0)/2?[{symbol:o.symbol,line:"stop"}]:o.cheered&&a<(e.takeProfitPct??0)/2?[{symbol:o.symbol,line:"profit"}]:[]})}function et(e,t){const n=e.filter(a=>a.symbol!==t.symbol),o=e.find(a=>a.symbol===t.symbol)??{symbol:t.symbol,amount:0,cost:0};if(t.side==="buy")return[...n,{symbol:t.symbol,amount:o.amount+t.amount,cost:o.cost+t.cash,alerted:!1,cheered:!1}];const s=Math.max(0,o.amount-t.amount);return s<=o.amount*1e-9?n:[...n,{...o,amount:s,cost:o.cost*(s/o.amount)}]}const gs=1,An=4,tt=e=>Math.round(e/An),Ct=20,Tn=5,ks=100,Sn=30,$s=360,vs=["number","soon","alone","size","coin","few","crowd"];function xs(e,t){const n=(o,s)=>({level:o,clue:s,minutes:e,others:t});return e<(t===void 0?$s:Sn)?n("easy","soon"):t!==void 0&&t<Tn?n("easy","alone"):t===void 0||t<ks?n("possible","few"):n("hard","crowd")}const Pn=.1,Mn=e=>e?Math.min(.06,Pn/e):.01,Bn=.005,En=(e,t,n,o)=>{const s=t===1?Bn:.001;return e/t>=1-Math.max(s,n)&&e/t<=1+Math.max(s,o)};function As({amount:e,cash:t,coin:n,withFee:o},s){const a=e/s,r=Mn(t),i=[1,.75,.5,.25].find(y=>En(a,y,y===1&&!o?r:0,y<1&&o?r:0)),h=o?r:0;if(i&&!Nn(e,h)){if(!(n&&Math.abs(a-1)>Bn&&Cn(e,h)))return{level:"easy",clue:"number",part:i};if(o)return{level:"possible",clue:"number",part:i}}return Math.abs(a-1)<=.1?{level:"possible",clue:"size"}:void 0}function Ts({amount:e,cash:t,coin:n,withFee:o},s,a){const r=Mn(t),i=En(e/s,1,Math.min(.06,r*(a+1)),0),h=Nn(e,o?r:0)||n&&!o&&Cn(e);return i&&!h?{level:"easy",clue:"number",part:"rest"}:void 0}const Ss=[10,12,...Array.from({length:18},(e,t)=>15+5*t)],It=e=>10**(Math.floor(Math.log10(e))-1),On=(e,t,n)=>{const o=e/It(e);return o>=t*(1-1e-9)&&o<=t*(1+n+1e-9)},Nn=(e,t=0)=>Ss.some(n=>On(e,n,t)),Cn=(e,t=0)=>On(e,Math.floor(e/It(e)+1e-6),t);function In(e,t,n=!1){if(!(e>0))return 0;const o=It(e),s=e/o+1e-9,a=n?Math.floor(s):Math.round(s);return Number((a*o).toPrecision(2))}const Ps=(e,t,n)=>In(e*(1-Math.max(.03,n?Pn/n:0)),t,!0),At=[5,10,25,50],Ln=30,Dn=e=>e.kind==="in"?gs:An;function _e(e,t=Ln){const n=[...e].sort((r,i)=>r.at-i.at),o=n.slice(-t),s=o.some(r=>r.kind==="in")?-1:n.findLastIndex(r=>r.kind==="in");if(s<0)return o;const a=n.slice(s+1,1-t).reduce((r,i)=>r+Dn(i),n[s].gone??0);return[{...n[s],...a&&{gone:a}},...o.slice(1)]}const Lt=(e,t)=>_e([...e??[],t]);function Ms(e,t){const n=new Set(e.map(s=>s.hash)),o=e.length<Ln?-1/0:e[1].at;return t.filter(s=>s.at>o&&!n.has(s.hash))}const Le=e=>e.paid?.symbol===ne?"buy":"sell",je=e=>e.findLast(t=>t.kind==="trade"),De=e=>e.kind!=="out"||e.open!==!1,Gt=e=>e.kind!=="trade",Vt=12e4;function Bs(e,t,n,o){const{inner:s,outer:a}=To(e,t,Math.min(n,e.at(-1).at)),r=([y,p])=>p.total-y.total,i=([y,p],A)=>o.reduce((N,W)=>W.at>y.at-A&&W.at<=p.at+A?N+Dn(W):N,0),h=([y,p])=>o.reduce((A,N,W)=>N.gone&&p.at>N.at&&y.at<(o[W+1]?.at??1/0)?A+N.gone:A,0);return s?Math.max(0,r(s)-i(s,Vt)-h(s)):a&&r(a)-i(a,-Vt)<Tn?0:void 0}const lt=e=>e.reduce((t,n)=>t+(n?.amount??0),0),Es=e=>[e.paid,e.got].find(t=>t?.symbol===ne)?.amount;function Os(e,t,n){const o=[],s=(S,v)=>{if(!S||!De(S))return;const $=Math.max(0,Math.round((e.at-S.at)/6e4)),T=v($);T&&o.push({later:e,earlier:S,tie:{minutes:$,...T}})},a=t.filter(De);s(a.at(-1),S=>S<Sn?{level:"easy",clue:"soon"}:void 0);const r=S=>s(S,v=>xs(v,n(S.at,e.at)));if(e.kind!=="in"&&r(a.findLast(S=>S.kind==="in")),e.kind==="out"&&r(a.findLast(S=>S.kind==="trade")),!e.paid)return o;const{symbol:i,amount:h}=e.paid,y={amount:h,cash:Es(e),coin:i!==ne,withFee:e.withFee},p=t.filter(S=>S.got?.symbol===i),A=t.filter(S=>S.paid?.symbol===i),N=p.filter(S=>S.at>(A.at(-1)?.at??-1/0));for(const S of[...p.map(v=>[v]),N]){const v=As(y,lt(S.map($=>$.got)));for(const $ of S)s($,()=>v)}const W=A.length?Ts(y,lt(p.map(S=>S.got))-lt(A.map(S=>S.paid)),A.length):void 0;if(W)for(const S of[...p,...A])s(S,()=>({...W,level:i===ne?"possible":"easy"}));if(i!==ne)for(const S of p)s(S,()=>({level:"possible",clue:"coin"}));return o}const Qt=({tie:e})=>({easy:0,possible:10,hard:20})[e.level]+vs.indexOf(e.clue);function Un(e,t,n){const o=e.flatMap((v,$)=>De(v)?Os(v,e.slice(0,$),n):[]).sort((v,$)=>Qt(v)-Qt($)),s=new Map(e.map(v=>[v,[]]));for(const v of o)for(const $ of[v.later,v.earlier])s.get($).push(v);const a=(v,$)=>v.later===$?v.earlier:v.later,r=v=>{const $=new Set(v);for(const T of $)for(const C of s.get(T))C.tie.level==="easy"&&$.add(a(C,T));return $},i=v=>{const $=[{s:t,left:v,way:[]}],T=[new Set,new Set];T[v].add(t);for(const{s:C,left:P,way:E}of $){if(C!==t&&Gt(C))return E;for(const L of s.get(C)){const[H,l]=[a(L,C),P-{easy:0,possible:1,hard:2}[L.tie.level]];l<0||T[l].has(H)||(T[l].add(H),$.push({s:H,left:l,way:[...E,L]}))}}},h=r(e.filter(v=>De(v)&&Gt(v))),y=new Map;for(const v of o)v.tie.level==="easy"&&h.has(v.later)&&!y.has(v.later)&&y.set(v.later,v);const p=(v,$)=>{for(const C of $)C.tie.level!=="hard"&&y.set(C.later,C);const T=new Set([t,...$.flatMap(C=>[C.later,C.earlier])]);return{asked:t,level:v,way:$,clues:y,more:[...h].filter(C=>C.kind==="trade"&&!T.has(C)).length}},A=i(0);if(A)return p("easy",A);const N=i(1);if(N)return p("possible",N);const S=[...r([t])].flatMap(v=>s.get(v)).filter(v=>v.tie.clue==="crowd").sort((v,$)=>v.tie.others-$.tie.others)[0];return S?p("hard",[S]):p("possible",[])}function Ns({level:e,way:[t]}){if(e!=="easy"||!t)return;const{clue:n,part:o}=t.tie;return n==="number"?o===1||o==="rest"?"less":void 0:"wait"}const Cs=300;function ut(e,t,{marks:n,practice:o,plan:s}={}){const a=_e(e,Cs),r=a.filter(De);if(!s&&r.length===0)return;const i=r.slice(r.findLastIndex(A=>A.kind==="in")+1),h=s?void 0:je(i)??i.at(-1),y=h??{kind:"trade",...s,at:t},p=(A,N)=>n&&Bs(n,A,N,o?[]:a);return{about:h?h.kind==="trade"?"trade":"payment":"now",...Un(h?a:[...a,y],y,p)}}function Is(e){let t=[];const n=new Set;for(const o of e)if(o.kind==="trade"&&o.paid&&o.got){const s=Le(o)==="buy",[a,r]=s?[o.got,o.paid]:[o.paid,o.got];t=et(t,{side:s?"buy":"sell",symbol:a.symbol,amount:a.amount,cash:r.amount})}else o.kind==="in"&&o.got&&o.got.symbol!==ne?n.add(o.got.symbol):o.kind==="out"&&o.paid&&o.paid.symbol!==ne&&(t=et(t,{side:"sell",symbol:o.paid.symbol,amount:o.paid.amount,cash:0}));return t.filter(o=>!n.has(o.symbol)&&o.cost>0)}const Xt=(e,t)=>Math.abs(e-t)<=Math.max(Math.abs(e),Math.abs(t))*1e-6;function Ls(e,t,n,o){const s=new Map(Is(n).map(a=>[a.symbol,a]));return Object.entries(t).flatMap(([a,r])=>{if(a===ne||!(r>0))return[];const i=e.find(N=>N.symbol===a),h=s.get(a),y=i?.amount??0,p=r>y&&!Xt(r,y),A=p?(i?.cost??0)+(r-y)*(o(a)??0):(i?.cost??0)*Math.min(1,r/y);return[{symbol:a,amount:r,cost:h&&Xt(h.amount,r)?h.cost:A,alerted:!p&&i?.alerted===!0,cheered:!p&&i?.cheered===!0}]})}const Ne="+",Tt=(e,t)=>Array.from({length:Math.ceil(e.length/t)},(n,o)=>e.slice(o*t,(o+1)*t)),jn=(e,t)=>Promise.race([Promise.resolve(t).catch(()=>{}),new Promise(n=>void setTimeout(()=>n(void 0),e).unref?.())]),Wn=6e4,Ds=864e5,Us={handed:10*6e4,going:10*6e4,unknown:30*6e4,done:30*6e4},js={handed:[],going:["handed","lost"],unknown:["handed","going"],done:["handed","going","unknown","lost","failed"],failed:["handed","going","unknown"]},Ws={handed:"handed",going:"sent",unknown:"unknown",lost:"failed",failed:"failed",done:"filled",seen:"filled"},Rn=({paid:e,leaves:t})=>e&&{symbol:e.symbol,amount:t??e.amount},Zt=(e,t)=>e?.symbol===t?.symbol&&Math.abs((e?.amount??0)-(t?.amount??0))<=(e?.amount??0)*1e-4,Jt=(e,t)=>e.hash&&t.hash?e.hash===t.hash:e.at>=t.at-Wn&&e.at<=t.at+Ds&&Zt(e.paid,Rn(t))&&Zt(e.got,t.got),Ve=(e,t)=>({kind:e.paid?e.got?"trade":"out":"in",at:t?.at??e.at,paid:e.paid,got:t?.got??e.got,hash:e.hash,...e.unasked&&e.paid?{withFee:!0}:{},...e.open===void 0?{}:{open:e.open}}),Ce=e=>_e([...e.trail??[],...(e.going??[]).filter(t=>t.state==="done").map(t=>Ve(t))]);function Rs({clock:e,countBuy:t,store:n}){const o=v=>v==="done"||v==="seen",s=v=>v===void 0||v==="lost"||v==="failed"?0:1;function a(v,$,T,C){$.paid&&$.got&&($.paid.symbol===ne&&t(v,v,(s(T)-s(C))*$.paid.amount,$.at),o(T)!==o(C)&&n.count("trades",o(T)?1:-1)),$.state=T,$.since=e(),v.going?.includes($)||(v.going=[...v.going??[],$].slice(-20)),$.order&&n.updateOrder($.order,P=>{P.status=Ws[T],$.hash&&(P.txHash=$.hash)})}function r(v,$,T){$.hash=T.hash,a(v,$,"seen",v.going?.includes($)?$.state:void 0),v.trail=_e([...(v.trail??[]).filter(C=>C.hash!==T.hash),Ve($,T)])}function i(v,$){const T=v.trail?.find(C=>C.hash===$.hash);return T&&{...T,paid:Rn($)}}function h(v,$,T,C,P){$.unasked?(a(v,$,"failed","seen"),v.going=v.going?.filter(E=>E!==$)):(a(v,$,T,"seen"),$.hash=void 0,$.missed=C.missed),r(v,C,P)}function y(v,{state:$,...T}){const C=v.going?.find(f=>f.id===T.id);if(C?.state==="seen"&&$==="failed")return p(v,C);if(C&&!js[$].includes(C.state))return;const P=Object.fromEntries(Object.entries(T).filter(([,f])=>f!==void 0)),E=C?.state,L=Object.assign(C??{since:0,state:$},P,C&&{at:C.at}),H=L.hash?v.trail?.find(f=>f.hash===L.hash):void 0,l=f=>f.unasked&&!C&&$!=="handed"&&$!=="failed"&&Jt(Ve(f),L),k=v.going?.find(f=>f!==L&&(H?f.hash===L.hash:l(f)));if(!(H&&!k))return n.update(v.id,f=>{k?h(f,k,"unknown",L,i(f,k)??Ve(k)):a(f,L,$,E)}),k?void 0:E??"new"}function p(v,$){const T=i(v,$),C=T&&N(v,T);if(!(!C||C.state==="failed"))return n.update(v.id,P=>h(P,$,"failed",C,T)),"seen"}function A(v,$){const T=v.going?.find(C=>C.id===$&&C.state==="handed");if(T)return n.update(v.id,C=>{a(C,T,"failed","handed"),C.going=C.going?.filter(P=>P!==T)}),T}function N(v,$){const T=C=>C.hash?2:C.state==="failed"?0:1;return(v.going??[]).filter(C=>C.state!=="seen"&&Jt($,C)).sort((C,P)=>T(C)-T(P)).at(-1)}function W(v,$,T){const C=T?.state;return n.update(v.id,P=>r(P,T??{id:$.hash??String($.at),at:$.at,paid:$.paid,got:$.got,unasked:!0,state:"seen",since:0},$)),C}function S(v){const $=(v.going??[]).flatMap(C=>{const P=Us[C.state];return P!==void 0&&e()-C.since>P?[{g:C,from:C.state,minutes:P/6e4}]:[]});if(!$.length)return[];const T=$.filter(({g:C,from:P})=>P!=="done"&&!C.missed);return n.update(v.id,C=>{for(const{g:P,from:E}of $)a(C,P,"lost",E);for(const{g:P}of T)P.missed=!0}),T}return{hear:y,drop:A,announced:N,see:W,giveUp:S}}const Fs=15e3,Hs=2*6e4;function Ys(e,{done:t},n){const{clock:o,coin:s,hasAccount:a,pricesOf:r,screen:i,store:h,words:y}=e,p=(P,{symbol:E,amount:L})=>`${E===ne?Te(L):Be(L)} ${s(P,E).short}`,A=P=>[{text:y(P).b.menu,data:`${Ne}menu`}];function N(P,E,L,H){const l=y(P);if(E.kind==="in")return E.got.symbol!==ne?{text:l.arrivedCoin(p(P,E.got)),buttons:[A(P)]}:{text:l.arrived(E.got.amount,P.cash,H),buttons:[[{text:l.b.waitCrowd,data:`${Ne}wait`,style:"primary"}],[{text:l.b.buy,data:`${Ne}buy`}]]};const k=i("");if(E.kind==="out")return L?{text:l.sentOut(p(P,L.paid),L.open===!0),buttons:[A(P)]}:{text:l.leftUnasked(p(P,E.paid)),buttons:k?[[{text:l.b.wallet,webApp:k,style:"primary"}]]:void 0};const f=Le(E);return f==="sell"&&E.got.symbol!==ne?{text:l.swapped(p(P,E.paid),p(P,E.got)),buttons:[A(P)]}:t(P,f,(f==="buy"?E.got:E.paid).symbol,(L??E).paid.amount,E.got.amount,{first:H,hash:E.hash,onChain:!0,elsewhere:!L})}function W(P,E){const L=y(P).step;return E.paid?E.got?E.paid.symbol===ne?L.buying(s(P,E.got.symbol)):L.selling(s(P,E.paid.symbol)):L.sending(p(P,E.paid)):L.adding(p(P,E.got))}const S=(P,E)=>P?.order&&E==="handed"?{replaces:P.order}:{};function v(P,E){const L=n.announced(P,E),H=o()-E.at;return L?{g:L,wait:(L.state==="handed"||L.state==="going")&&!L.order&&E.kind!=="in"&&H<Fs}:{wait:H<Hs&&!(E.kind==="in"&&!h.awaits(P.id))}}function $(P,E){const L=Ms(P.trail??[],E),H=L.filter(l=>l.at<P.account.createdAt-Wn&&!n.announced(P,l));return H.length&&h.update(P.id,l=>l.trail=_e([...l.trail??[],...H])),L.filter(l=>!H.includes(l)).flatMap(l=>{const{g:k,wait:f}=v(P,l);if(f)return[];const b=Ce(P),I=l.kind==="in"?!b.some(Y=>Y.kind==="in"):!je(b),U=n.see(P,l,k);return U==="done"&&l.kind!=="in"?[]:[{...N(P,l,k,I),...S(k,U)}]})}async function T(P,E,L){const H=h.has(P)?h.user(P):void 0;if(!H||!a(H))return[];const l=H.account.payAddress,k=(w,O)=>w.positions.find(K=>K.symbol===O)?.amount??0,f=await r(Object.keys(E).filter(w=>w!==ne&&E[w]>k(H,w)));if(!h.has(P))return[];const b=h.user(P);if(!a(b)||b.account.payAddress!==l)return[];const I=E[ne]??0,U=Ls(b.positions,E,L,w=>f[w]);(b.syncedAt===void 0||b.cash!==I||JSON.stringify(b.positions)!==JSON.stringify(U))&&h.update(P,w=>Object.assign(w,{cash:I,positions:U})),b.syncedAt=o();const Y=y(b),Z=$(b,L);for(const{g:w,from:O,minutes:K}of n.giveUp(b))Z.push({text:Y.lost(W(b,w),K),buttons:[[{text:Y.b.balance,data:"bal"},{text:Y.b.menu,data:"menu"}]],...S(w,O)});return Z}function C(P,E){if(!h.has(P))return[];const L=h.user(P);if(!a(L))return[];const H=E.toFixed(4);if(L.waitingTold===H)return[];if(h.update(P,f=>f.waitingTold=H),E<.01)return[];const l=y(L),k=i("?screen=deposit");return[{text:l.waiting(E),buttons:k?[[{text:l.b.moveIn,webApp:k,style:"success"}]]:void 0}]}return{onBalances:T,onDepositWaiting:C}}const ht=100,zs=.026,qs=7*864e5;function _s(e){return Fn({cash:0,positions:[],trail:[]},e-qs)}function Fn(e,t){return{...e,cash:e.cash+ht,given:(e.given??0)+ht,trail:Lt(e.trail,{kind:"in",at:t,got:{symbol:ne,amount:ht}})}}const Hn=(e,t)=>t===ne?e.cash:e.positions.find(n=>n.symbol===t)?.amount??0,Yn=e=>zs/e;function zn(e,t,n){if(!(t>0)||!(n>=0)||t>e*(1+1e-9))throw new Error("not-enough");const o=Math.min(t,e-n);if(!(o>0))throw new Error("not-enough");return o}function en(e,t,n,o,s,a){const r=t==="buy"?ne:n,i=Yn(t==="buy"?1:s),h=zn(Hn(e,r),o,i),y=t==="buy"?h/s:h*s,p=h+i;return{paid:h,received:y,book:{...e,cash:t==="buy"?Math.max(0,e.cash-p):e.cash+y,positions:et(e.positions,t==="buy"?{side:t,symbol:n,amount:y,cash:p}:{side:t,symbol:n,amount:p,cash:y}),trail:Lt(e.trail,{kind:"trade",at:a,paid:{symbol:r,amount:h},got:{symbol:t==="buy"?n:ne,amount:y}})}}}function Ks(e,t,n,o,s,a=1){const r=Yn(a),i=zn(Hn(e,t),n,r),h=i+r;return{...e,cash:t===ne?Math.max(0,e.cash-h):e.cash,positions:t===ne?e.positions:et(e.positions,{side:"sell",symbol:t,amount:h,cash:0}),trail:Lt(e.trail,{kind:"out",at:s,paid:{symbol:t,amount:i},open:o})}}function qn(e){e.account=void 0,e.cash=0,e.positions=[],e.trail=void 0,e.syncedAt=void 0,e.waitingTold=void 0,e.going=void 0,e.waitForCrowd=void 0}const Gs=50;class Vs{data={users:{},orders:{}};save(){}user(t){let n=this.has(t)?this.data.users[String(t)]:void 0;return n||(n={id:t,rules:{...xt},cash:0,positions:[],spent:{day:"",amount:0}},this.data.users[String(t)]=n,this.save()),n}update(t,n){const o=this.user(t);return n(o),this.save(),o}has(t){return Object.hasOwn(this.data.users,String(t))}remove(t){delete this.data.users[String(t)];for(const n of Object.values(this.data.orders))n.userId===t&&delete this.data.orders[n.id];this.save()}users(){return Object.values(this.data.users)}putOrder(t){this.data.orders[t.id]=t,Object.values(this.data.orders).filter(o=>o.userId===t.userId).sort((o,s)=>s.createdAt-o.createdAt).forEach((o,s)=>{(s>=Gs||t.createdAt-o.createdAt>7*864e5)&&delete this.data.orders[o.id]}),this.save()}order(t){return Object.hasOwn(this.data.orders,t)?this.data.orders[t]:void 0}count(t,n=1){this.data.counts={...this.data.counts,[t]:this.counted(t)+n}}counted(t){return this.data.counts?.[t]??0}awaits(t){return this.has(t)&&(this.user(t).going??[]).some(n=>n.state==="handed"||n.state==="going"||n.state==="unknown")}pending(t){return Object.values(this.data.orders).filter(n=>n.userId===t&&n.status==="pending")}dropOrders(t){for(const n of Object.values(this.data.orders))n.userId===t&&!n.practice&&delete this.data.orders[n.id];this.save()}updateOrder(t,n){const o=this.order(t);if(o)return n(o),this.save(),o}}const _n=e=>Array.from(crypto.getRandomValues(new Uint8Array(e)),t=>t.toString(16).padStart(2,"0")).join(""),Qs=()=>_n(9),tn=()=>_n(4),Kn=.97,Xs=3*6e4;function Zs(e,t){const{bookTag:n,clock:o,coin:s,countBuy:a,hasAccount:r,markOf:i,miniAppUrl:h,money:y,practising:p,priceOf:A,screen:N,spentToday:W,store:S,tokenOf:v,toMenu:$,words:T}=e;function C(d,c,u){const x=T(d),M=W(d,y(d,u)),j=Kt(d.rules,c,M);return j&&(j.rule==="maxPerTrade"?x.overTrade(j.limit,c):x.overDay(j.limit,M,M+c))}function P(d,c,u){const x=T(d),M=C(d,c,u),{cash:j}=y(d,u);if(!M&&c<=j)return;const R=u?{text:x.b.topUp,data:"practice:top"}:{text:x.b.add,data:"dep"};return{text:n(d,u)+(M??x.tooLittle(j,c))+x.noOrder,buttons:[[M?{text:x.b.limits,data:"rules"}:R],$(d)]}}async function E(d,c,u,x){const M=T(d),j=s(d,c.symbol),R=n(d,x);if(!(u>0))return{reply:{text:M.noAmount,buttons:[$(d)]}};const te=P(d,u,x);if(te)return{reply:{...te,asks:{purpose:"buy",token:c}}};const se=await A(c.symbol);if(se===void 0)return{reply:{text:R+M.noPrice(j),buttons:[[{text:M.b.again,data:b(d,{side:"buy",symbol:c.symbol,sellAmount:String(u),practice:x})}],$(d)]}};const m=l(d.id,"buy",c.symbol,u,u/se,x);return{order:m,reply:L(d,m)}}function L(d,c){const[u,x]=[Number(c.sellAmount),Number(c.expected)];return f(d,c,T(d).buyCard(s(d,c.symbol),u,x,u/x,!!h))}async function H(d,c,u,x){const M=T(d),j=s(d,c.symbol),R=n(d,x),te=y(d,x).positions.find(ee=>ee.symbol===c.symbol);if(!te||te.amount<=0)return{reply:{text:R+M.notHeld(j),buttons:[[{text:M.b.balance,data:"bal"},{text:M.b.menu,data:"menu"}]]}};const se=await A(c.symbol),m=se===void 0?void 0:te.amount*se,g=u>=1?te.amount:Math.min(In(te.amount*u),Ps(te.amount,!0,m)||1/0),D=g/te.amount;if(se===void 0)return{reply:{text:R+M.noPrice(j),buttons:[[{text:M.b.again,data:b(d,{side:"sell",symbol:c.symbol,sellAmount:String(g),practice:x})}],$(d)]}};const B=g*se,q=te.cost*D,Q=l(d.id,"sell",c.symbol,g,B,x);return{order:Q,reply:f(d,Q,M.sellCard(j,g,D,B,q>0?(B/q-1)*100:void 0,!!h))}}function l(d,c,u,x,M,j){const R=o(),te={id:Qs(),userId:d,side:c,symbol:u,sellAmount:qt(x),expected:qt(M),status:"pending",createdAt:R,expiresAt:R+Xs,...j?{practice:j}:{}};return S.putOrder(te),te}async function k(d,c){const u=U(d,c);return"text"in u?{reply:u}:(S.updateOrder(u.id,x=>x.status="cancelled"),H(d,v(u.symbol),Kn,u.practice===!0))}function f(d,c,u){const{b:x}=T(d),M=N(`?order=${c.id}`),j=t(d,c);return{text:n(d,c.practice===!0)+u+(j?.text??""),card:c.id,buttons:[[M?{text:x.approveOnPhone,webApp:M,style:"success"}:{text:x.approve,data:`ok:${c.id}`,style:"success"}],...j?.better==="wait"?[[{text:x.waitCrowd,data:`wait:${c.id}`}]]:[],...j?.better==="less"&&c.side==="sell"?[[{text:x.keepSome,data:`less:${c.id}`}]]:[],[{text:x.cancel,data:`no:${c.id}`}]]}}function b(d,{side:c,symbol:u,sellAmount:x,practice:M=!1}){if(c==="buy")return`buy:a:${u}:${x}:${i(M)}`;const j=(M?d.practice:d)?.positions.find(R=>R.symbol===u)?.amount??0;return`sell:f:${u}:${Number(Math.min(100,j>0?Number(x)/j*100:100).toFixed(4))}:${i(M)}`}const I=({status:d})=>d==="handed"||d==="sent"||d==="unknown";function U(d,c){const u=T(d),x=c?S.order(c):void 0;return!x||x.userId!==d.id?{text:u.orderGone,buttons:[$(d)]}:x.status!=="pending"?{text:I(x)?u.tooLate:u.orderClosed,buttons:[$(d)]}:o()>x.expiresAt?(S.updateOrder(x.id,M=>M.status="expired"),{text:u.orderExpired,buttons:[[{text:u.b.again,data:b(d,x),style:"primary"}],$(d)]}):x}function Y(d,c){const u=S.order(c);if(!u||u.userId!==d)return;const x=S.user(d);if(!(u.practice?!x.practice:!r(x))){if(u.status==="pending"&&u.side==="buy"){const M=P(x,Number(u.sellAmount),u.practice===!0);if(M)return S.updateOrder(u.id,j=>j.status="cancelled"),{refused:M}}return{order:u,left:Math.max(0,u.expiresAt-o())}}}async function Z(d,c){const u=S.user(d),x=T(u),M=U(u,c);if("text"in M)return{ok:!1,reply:M};const j=await A(M.symbol),R=U(u,c);if("text"in R)return{ok:!1,reply:R};if(!R.practice||!u.practice)return{ok:!1,reply:{text:x.approveOnPhone}};if(j===void 0)return{ok:!1,reply:f(u,R,x.noPrice(s(u,R.symbol)))};const te=Number(R.sellAmount);try{if(R.side==="buy"&&Kt(u.rules,te,W(u,u.practice)))throw new Error("changed");const{book:se,paid:m,received:g}=en(u.practice,R.side,R.symbol,te,j,o()),D=!je(u.practice.trail??[]);return S.updateOrder(R.id,B=>B.status="filled"),S.count("practiceTrades"),S.update(u.id,B=>{B.practice=se,R.side==="buy"&&a(B,B.practice,te)}),{ok:!0,received:g,reply:K(u,R.side,R.symbol,m,g,{practice:!0,first:D})}}catch{return S.updateOrder(R.id,se=>se.status="cancelled"),{ok:!1,reply:{text:n(u,!0)+x.orderChanged,buttons:[$(u)]}}}}function w(d,c){const u=U(d,c);return"text"in u?u:(S.updateOrder(u.id,x=>x.status="cancelled"),{text:n(d,u.practice===!0)+T(d).cancelled,buttons:[$(d)]})}function O(d,c){const u=T(d),x=S.pending(d.id).filter(M=>o()<=M.expiresAt&&(!c||M.symbol===c));return x.length?[...x.flatMap(j=>{const{text:R}=w(d,j.id);return j.messageId===void 0?[]:[{text:R,replaces:j.id}]}),{text:S.awaits(d.id)?u.cancelledRest:u.cancelled,buttons:[$(d)]}]:[{text:S.awaits(d.id)?u.tooLate:u.nothingOpen,buttons:[[{text:u.b.alerts,data:"alerts"},{text:u.b.plans,data:"plans"}],$(d)]}]}function K(d,c,u,x,M,j){const R=T(d),te=s(d,u),se=`${Be(c==="buy"?M:x)} ${te.short}`,m=`${Te(c==="buy"?x:M)} ${ne}`,g=c==="buy"?{paid:m,got:se}:{paid:se,got:m};return{text:n(d,j.practice===!0)+(c==="buy"?R.bought(te,M,x):R.sold(te,x,M))+(j.practice?R.cashLeft(d.practice.cash):j.elsewhere?R.elsewhere(c):j.onChain?"":R.soonInBalance)+(j.elsewhere?"":R.record(g,j.practice===!0,j.first===!0)),buttons:[[{text:R.b.eye,data:`${Ne}eye`}],...j.hash?[[{text:R.b.publicRecord,url:`https://bscscan.com/tx/${j.hash}`}]]:[],[{text:R.b.menu,data:`${Ne}menu`}]]}}async function V(d,c,u,x){const M=S.user(d);if(!M.practice||!p(M)||!v(u))return{error:"not-practising"};const j=await A(u);if(j===void 0)return{error:"no-price"};try{const{book:R,received:te}=en(M.practice,c,u,x,j,o());return S.count("practiceTrades"),S.update(d,se=>{se.practice=R,c==="buy"&&a(se,se.practice,x)}),{received:te}}catch{return{error:"not-enough"}}}async function ae(d,c,u,x){const M=S.user(d);if(!M.practice||!p(M)||!(c===ne||v(c)))return{error:"not-practising"};const j=c===ne?1:await A(c);if(j===void 0)return{error:"no-price"};try{const R=Ks(M.practice,c,u,x,o(),j);return S.update(d,te=>te.practice=R),{ok:!0}}catch{return{error:"not-enough"}}}async function J(d,c){const u=T(d),x=c.practice===!0,M=v(c.sell),j=c.share??100;return!M||!(j>0&&j<=100)?{reply:{text:u.oldButton}}:H(d,M,j/100,x)}return{overLimit:C,makeBuy:E,buyCard:L,makeSell:H,sellLess:k,sameAgain:b,isOnItsWay:I,openOrder:Y,approvePractice:Z,cancel:w,cancelOpen:O,done:K,offerSale:J,practiceTrade:V,practiceSend:ae}}const Js=["PEPE","TSLAB","WBNB","NVDAB","FLOKI","XAUM","ETH","QQQB"],nn=e=>String(e).padStart(2,"0"),Gn=e=>e?`${e.every[0]}${(e.every==="week"?e.weekday:e.every==="month"?e.monthday:void 0)??""}-${nn(e.hour)}${nn(e.minute)}`:"";function on(e){const t=/^(?:(d)|(w)([0-6])|(m)([1-9]|1\d|2[0-8]))-([01]\d|2[0-3])([0-5]\d)$/.exec(e??"");if(!t)return;const n={hour:Number(t[6]),minute:Number(t[7])};return t[1]?{every:"day",...n}:t[2]?{every:"week",weekday:Number(t[3]),...n}:{every:"month",monthday:Number(t[5]),...n}}const Re=(e,t,n,o)=>`plan:s:${e}:${t??""}:${Gn(n)}:${o}`;function ea(e){const{bookTag:t,chain:n,coin:o,lang:s,markOf:a,money:r,practising:i,priceOf:h,pricesOf:y,ready:p,spentToday:A,tokenOf:N,toMenu:W,words:S}=e;function v(l){const{b:k,list:f}=S(l),b=I=>kt(n,I,s(l)).map(U=>`${U.emoji} ${F(me(U)).replaceAll(" "," ")}`).join("  ");return{text:f(b("meme"),b("stock"),b("coin")),buttons:p(l)?[[{text:k.buy,data:"buy",style:"primary"},{text:k.menu,data:"menu"}]]:[W(l)]}}function $(l,k){const f=S(l),{purpose:b,shelf:I,spend:U,time:Y}=k,Z=a(i(l)),w=I==="meme"||I==="stock"||I==="coin",O=w?kt(n,I,s(l)):Js.filter(J=>N(J)).map(J=>o(l,J)),K=[["meme",f.b.memes],["stock",f.b.stocks],["coin",f.b.coins]],V=J=>b==="plan"?Re(J,U,Y,Z):b==="buy"&&U?`buy:a:${J}:${U}:${Z}`:`${b}:c:${J}`,ae=J=>`pick:${b}:${J}${U||Y?`:${U??""}:${Gn(Y)}`:""}`;return{text:t(l,i(l))+(b==="buy"?f.pickCoin(U===void 0?void 0:Number(U)):b==="alert"?f.pickAlertCoin:f.pickPlanCoin),buttons:[...Tt(O.map(J=>({text:`${J.emoji} ${me(J)}`,data:V(J.symbol)})),2),K.map(([J,d])=>({text:J===I?`✓ ${d}`:d,data:ae(J)})),[w?{text:f.b.back,data:ae("")}:{text:f.b.menu,data:b==="buy"?"menu":`${b}s`}]],asks:{purpose:b,...U&&{spend:U},...Y&&{time:Y}}}}function T(l,k){const{maxPerTrade:f,maxPerDay:b}=l.rules,I=r(l,k);return Math.min(I.cash,f??1/0,b===null?1/0:b-A(l,I))}async function C(l,k){const f=S(l),b=i(l),I=T(l,b),U=V=>V.filter(ae=>ae<=I),Y=U(At).length?U(At):U([1,2,3]),Z=r(l,b),{maxPerDay:w}=l.rules,O=Y.length===0&&w!==null&&Z.cash>=1,K=O?{text:f.b.limits,data:"rules"}:b?{text:f.b.topUp,data:"practice:top"}:{text:f.b.add,data:"dep"};return{text:t(l,b)+(O?f.dayUsedUp(o(l,k.symbol),w,A(l,Z)):f.pickAmount(o(l,k.symbol),await h(k.symbol),Z.cash)),buttons:[Y.length?Y.map(V=>({text:`${V} ${ne}`,data:`buy:a:${k.symbol}:${V}:${a(b)}`})):[K],[{text:f.b.back,data:"pick:buy"},{text:f.b.alertMe,data:`alert:c:${k.symbol}`}]],asks:{purpose:"buy",token:k}}}async function P(l,k){const f=S(l),b=i(l),{positions:I}=r(l,b);if(I.length===0)return{text:t(l,b)+f.nothingToSell,buttons:[[{text:f.b.buy,data:"buy",style:"primary"},{text:f.b.menu,data:"menu"}]]};const U=await y(I.map(w=>w.symbol)),Y=w=>(U[w.symbol]??0)*w.amount,Z=[...I].sort((w,O)=>Y(O)-Y(w)).map(w=>{const O=o(l,w.symbol);return[{text:`${O.emoji} ${me(O)}  ${U[w.symbol]===void 0?Be(w.amount):`${Te(Y(w))} ${ne}`}`,data:k?E(w.symbol,k,b):`sell:c:${w.symbol}`}]});return{text:t(l,b)+f.pickSell(k),buttons:[...Z,W(l)],asks:{purpose:"sell",...k&&{fraction:k}}}}const E=(l,k,f)=>`sell:f:${l}:${Number((k*100).toFixed(4))}:${a(f)}`;async function L(l,k){const f=S(l),b=i(l),I=o(l,k.symbol),U=r(l,b).positions.find(Z=>Z.symbol===k.symbol);if(!U)return{text:t(l,b)+f.notHeld(I),buttons:[[{text:f.b.balance,data:"bal"},{text:f.b.menu,data:"menu"}]]};const Y=await h(k.symbol);return{text:t(l,b)+f.pickShare(I,U.amount,Y===void 0?void 0:U.amount*Y),buttons:[[25,50].map(Z=>({text:`${Z}%`,data:E(k.symbol,Z/100,b)})),[{text:f.b.most,data:E(k.symbol,Kn,b)},{text:f.b.all,data:E(k.symbol,1,b)}],[{text:f.b.back,data:"sell"}]],asks:{purpose:"sell",token:k}}}function H(l,k,f,b=!1){const I=S(l),U=i(l),Y=o(l,k.token.symbol),[Z,w]=k.kind==="buy"?[I.wish.buy(Y,Number(k.spend)),`buy:a:${Y.symbol}:${k.spend}:${a(U)}`]:k.kind==="sell"?[I.wish.sell(Y,k.fraction),E(Y.symbol,k.fraction,U)]:[I.planLine(Y,Number(k.spend),I.when(k.time)),Re(Y.symbol,k.spend,k.time,a(U))];return{text:t(l,U)+I.unsure(Z)+(f.length?I.oddWords(f):"")+(b?I.readByClaude:""),buttons:[[{text:I.b.yes,data:w,style:"primary"},{text:I.b.no,data:"drop"}]]}}return{list:v,pickCoin:$,pickAmount:C,pickHolding:P,pickShare:L,confirm:H}}const ve="██████████",z=e=>`${Te(e)} USDT`,G=e=>F(e.shelf==="stock"?`${e.name} (${e.symbol})`:e.short===e.name?e.short:`${e.name} (${e.short})`),xe=(e,t)=>`${Be(e)} ${F(t.short)}`,Ae=e=>`${Oe.cash(e)} USDT`,pt=e=>`about as many as ${tt(e)>1?`${tt(e)} trades leave`:"one trade leaves"}`,mt=e=>`거래 ${Math.max(1,tt(e))}건쯤`,sn=e=>{const[t,n]=e<90?[Math.max(1,e),"minute"]:e<2880?[Math.round(e/60),"hour"]:[Math.round(e/1440),"day"];return`${t} ${n}${t>1?"s":""}`},an=e=>e<90?`${Math.max(1,e)}분`:e<2880?`${Math.round(e/60)}시간`:`${Math.round(e/1440)}일`,nt=e=>String(e).padStart(2,"0"),ta=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],na=["일요일","월요일","화요일","수요일","목요일","금요일","토요일"],oa=e=>`${e}${e%10===1&&e!==11?"st":e%10===2&&e!==12?"nd":e%10===3&&e!==13?"rd":"th"}`;function Qe(e,t,n){return new Intl.DateTimeFormat(n==="ko"?"ko-KR":"en-US",{timeZone:t,month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(e)}const Xe={b:{tryIt:"🧪 Try it with pretend money",openReal:"Open a real account",otherLang:"한국어",buy:"Buy",sell:"Sell",balance:"Balance",eye:"Stranger view",alerts:"Price alerts",plans:"Scheduled buys",add:"Add money",out:"Send out",limits:"My limits",help:"Help",wallet:"Open my wallet",menu:"← Menu",back:"← Back",practiceOn:"🧪 Practice",practiceOff:"Leave practice",topUp:"+100 pretend USDT",approve:"Approve",approveOnPhone:"Approve on my phone",cancel:"Cancel",again:"Try again",words:"Write down my 24 words",moveIn:"Move it into my hidden account",openDeposit:"Open the deposit screen",copyAddress:"Copy the address",openSend:"Open the send screen",eyeOnPhone:"Open it in my wallet",search:"Look for my address in my last trade",publicRecord:"Open the public record",sellAll:"Sell all",sellHalf:"Sell half",keep:"Keep it",skip:"Skip this time",onceMore:"Buy once more",stopPlan:"Stop this plan",alertMe:"Alert me instead",newAlert:"+ New alert",newPlan:"+ New scheduled buy",memes:"Memecoins",stocks:"Stocks",coins:"Coins",all:"All",most:"Most",tradeList:"What can I trade?",perTrade:"Per buy",perDay:"Per day",fall:"When it falls",rise:"When it rises",noLimit:"No limit",off:"Off",waitCrowd:"Tell me when it is a better moment",keepSome:"Keep a little back",forget:"Delete everything",yes:"Yes, that is right",no:"No"},practiceTag:`🧪 <i>Practice</i>

`,start:e=>`<b>Everyone sees the trade. No one sees you.</b>

Ordinary trading bots leave your wallet address on every trade, for anyone to look up and copy. Here you trade inside AnomaPay on BNB Chain: the public record shows what was traded, not who did it.

Memecoins, stocks like Tesla and NVIDIA, BNB, ETH and gold. I watch prices and speak first, but only your phone can move your money.`+(e?`

<i>This copy of the bot runs in practice mode only.</i>`:""),noAccount:"You have no account here yet. Open a real one, or try it with pretend money first.",practiceOn:e=>`🧪 <b>Practice is on</b>

You have ${Oe.cash(e)} pretend USDT. Prices are real, the money is not, and nothing goes on the chain.

Tap a coin to buy it, or type <code>buy 10 PEPE</code>.`,practiceToppedUp:e=>`You now have ${Oe.cash(e)} pretend USDT.`,practiceOff:"Practice is off. Your practice money stays where it is: send <code>practice</code> to go back.",accountOpen:`✅ <b>Step 1 of 3 done: your account is open</b>

The key that moves money is on this phone and nowhere else. I hold see-only keys: I can read your balance to warn you in time, but I can never spend it.

<b>Step 2.</b> Write down your 24 words, then put in a little USDT.`,accountChanged:`🔄 <b>The account behind this chat was changed</b>

From now on I look after the account that was just chosen on your phone, and the deposit address has changed with it. The old account and its money are still there: its 24 words open it.

If this was not you, somebody else is using your Telegram. Do not deposit anything, and look at the list of devices in Telegram’s settings.`,languageSet:"English from now on.",menu:`<b>What would you like to do?</b>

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

Try <code>buy 10 PEPE</code>, <code>sell all PEPE</code> or <code>balance</code>.`,noToken:e=>`${e?`“${F(e)}” is not`:"That is not"} on AnomaPay’s list, so it cannot be traded there.`,notTradable:e=>`${F(e)} can be held and sent inside AnomaPay, but not traded there right now.`,cashToken:"USDT is the money you trade with. Which coin would you like to buy or sell?",noAmount:"How much? For example <code>buy 10 PEPE</code> spends 10 USDT, and <code>alert PEPE -10%</code> waits for a 10% fall.",oneAtATime:`One order at a time, please: one coin, bought with USDT or sold for USDT.

For example <code>sell all PEPE</code>, and when that is done <code>buy 20 Tesla</code>.`,onlyUsdt:"I count in USDT. One USDT is about one dollar, so <code>buy 10 PEPE</code> spends about 10 dollars.",onlyTimes:`I can ask you to buy one coin for a fixed amount, every day, every week or every month (from the 1st to the 28th). Nothing else runs on a schedule.

<code>buy 5 BNB every day at 9</code>
<code>buy 20 Tesla every Monday at 8pm</code>
<code>buy 50 gold every month on the 15th</code>`,alone:"I never trade by myself. I can tell you when a price is reached, and then you decide. Type for example <code>alert BNB above 1000</code>.",notAlone:"I never trade by myself. I tell you as soon as the price is there, and then you decide.",unsure:e=>`<b>Did I read that right?</b>

${e}`,wish:{buy:(e,t)=>`Buy ${G(e)} for ${z(t)}`,sell:(e,t)=>`Sell ${t>=1?"all":`${Number((t*100).toFixed(1))}%`} of your ${G(e)}`},oddWords:e=>`

What I do not know: ${e.slice(0,5).map(t=>`“${F(t.slice(0,30))}”`).join(", ")}`,readByClaude:`

<i>I could not read your sentence, so Claude read it for me.</i>`,helpClaude:`

A sentence I cannot read goes to Claude, an AI made by Anthropic, which tells me what it means. Only that sentence is sent, without your name or account.`,nothingOpen:`No order is waiting, so nothing will be traded.

Price alerts and scheduled buys can be stopped in their lists.`,tooLate:"It is already on its way and cannot be stopped. I will tell you here when it is done.",thanks:"You are welcome.",secret:(e,t)=>`🔒 <b>That looked like ${e==="words"?"the secret words of an account":"the secret key of an account"}. ${t?"I deleted your message":"Please delete your message now"}</b>

I kept nothing of it. But chats with bots pass through Telegram’s servers, so it may no longer be secret. If it belongs to your account, open a new one in the wallet’s settings and send your money there.${e==="key"?" If it was only the number of a transaction, all is well.":""}

Type it nowhere but in the wallet itself. I will never ask for it.`,oldButton:"That button no longer works.",tooFast:"That was a lot at once. Please try again in a few seconds.",onlyText:"I can only read text. Type for example <code>buy 10 PEPE</code>, or tap Menu.",yourId:e=>`Your Telegram number is <code>${e}</code>. Whoever runs this bot can put it into OPERATOR_CHAT_ID to be told when something breaks.`,list:(e,t,n)=>`<b>What you can trade</b>

<b>Memecoins</b>
${e}

<b>Binance stock tokens</b>
${t}

<b>Coins</b>
${n}

Everything is paid in USDT on BNB Chain.`,pickCoin:e=>`<b>What would you like to buy${e===void 0?"":` for ${z(e)}`}?</b>`,pickAlertCoin:"🔔 <b>Which coin should I watch?</b>",pickAlertLine:(e,t)=>`${e.emoji} <b>${G(e)}</b>
Price now ${de(t)} USDT

How far must it move before I tell you? Tap one, or type a price or a percentage.`,pickPlanCoin:"🗓️ <b>What would you like to buy regularly?</b>",pickPlanAmount:e=>`${e.emoji} <b>${G(e)}</b>

How much each time? Tap an amount, or type your own.`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${z(t)} of ${G(e)}</b>

How often should I ask? For another time, type for example <code>buy ${Te(t)} ${F(e.short)} every Friday at 21:30</code>.`,pickAmount:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>
${t===void 0?"":`Price now ${de(t)} USDT
`}You have ${Ae(n)}

How much would you like to spend? Tap an amount, or type your own. Round ones are common, so they stand out less.`,dayUsedUp:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>

You set a limit of ${z(t)} per day and have spent ${z(n)} today. You can buy again tomorrow, or change the limit.`,pickSell:e=>`<b>What would you like to sell${e===void 0?"":e>=1?" all of":` ${Number((e*100).toFixed(1))}% of`}?</b>`,nothingToSell:"You have nothing to sell yet.",pickShare:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>
You have ${xe(t,e)}${n===void 0?"":`, worth ${z(n)}`}

How much would you like to sell? Tap one, or type for example 30%. I round it, because an exact half, or all of it, can be matched with what you bought.`,notHeld:e=>`You have no ${G(e)}.`,buyCard:(e,t,n,o,s)=>`<b>Buy ${G(e)} with ${z(t)}</b>

${e.emoji} about ${xe(n,e)}
Price ${de(o)} USDT

Nothing is bought until you approve${s?" on your phone":""}. You have 3 minutes, and the price is looked up again at that moment.`,sellCard:(e,t,n,o,s,a)=>`<b>Sell ${xe(t,e)}</b>${n>=1?" (all of it)":` (${Math.round(n*100)}% of it, rounded)`}

💵 about ${z(o)}${s===void 0?"":`
That is ${we(s)} against what you paid`}

Nothing is sold until you approve${a?" on your phone":""}. You have 3 minutes, and the price is looked up again at that moment.`,noPrice:e=>`I could not get a price for ${G(e)} just now. Please try again in a moment.`,tooLittle:(e,t)=>`You have ${Ae(e)} to spend, and this order needs ${z(t)}.`,overTrade:(e,t)=>`You set a limit of ${z(e)} per buy, and this one is ${z(t)}.`,overDay:(e,t,n)=>`You set a limit of ${z(e)} per day. You have spent ${z(t)} today, and this buy would make it ${z(n)}.`,noOrder:" No order was made.",orderGone:"I cannot find that order.",orderClosed:"That order is already closed.",orderExpired:"The 3 minutes are over and the price may have moved. Try again to get a new one.",orderChanged:"Your balance or your limits changed after I showed this order, so it was not made.",approveOnPhone:"Real orders are approved on your phone: press the button under the order.",cancelled:"Cancelled. Nothing was traded.",cancelledRest:"Cancelled. What you approved before that is already on its way, though, and cannot be stopped. I will tell you here when it is done.",sent:(e,t)=>`📨 <b>Your order to ${t} ${G(e)} is on its way</b>

AnomaPay is making the proof that hides who traded. That takes about a minute.

You can close the phone screen. I will tell you here when it is done.`,unknownOutcome:(e,t)=>t?`⏳ <b>AnomaPay took your ${G(e)} order, but I cannot see how it ended yet</b>

Please do not order it again now, or it may happen twice. I will tell you here as soon as it shows on the chain.`:`⏳ <b>The line broke while your ${G(e)} order was being handed to AnomaPay</b>

It may have arrived or not. Please do not order it again now, or it may happen twice. I am watching the chain and will tell you here how it turned out.`,failed:e=>`⚠️ <b>The order did not go through</b>

${F(e)}

Your balance shows what you really have. It is read from the chain.`,step:{buying:e=>`Buying ${G(e)}`,selling:e=>`Selling ${G(e)}`,sending:e=>`Sending ${F(e)}`,adding:e=>`Moving ${F(e)} into your hidden account`},lost:(e,t)=>`⚠️ <b>${e}: nothing of it on the chain after ${t} minutes</b>

I treat it as not done and have stopped waiting. Your balance shows what you really have. It is read from the chain.`,bought:(e,t,n)=>`✅ <b>You bought ${xe(t,e)}</b> for ${z(n)}`,sold:(e,t,n)=>`✅ <b>You sold ${xe(t,e)}</b> for ${z(n)}`,cashLeft:e=>`
You have ${Ae(e)} left`,soonInBalance:`
Your balance follows as soon as the chain shows it, usually within a minute.`,elsewhere:e=>`${e==="buy"?", fee included":". The fee is part of what you gave"}.

This was done with your account but not through me, for example on another device.`,record:(e,t,n)=>`

👁️ ${t?"In a real trade, this is all everyone else would see":"This is all everyone else sees"}:
<blockquote>Paid  ${F(e.paid)}
Got  ${F(e.got)}
Trader  ${ve}</blockquote>`+(n?`
With an ordinary trading bot, your wallet address would stand where the black bar is.`:""),swapped:(e,t)=>`🔁 <b>${F(e)} became ${F(t)}</b>

This was done with your account but not through me, for example on another device.`,arrived:(e,t,n)=>`💵 <b>${z(e)} is in your hidden account</b>

You can use ${Ae(t)}.`+(n?`

<b>Step 3 of 3.</b> Make a first small trade, for example <code>buy 5 PEPE</code>. Best in a few hours.`:"")+`

👁️ A stranger can see that this money came in, but not what you do with it. If you trade right away, the two are easy to connect. Later, when others have traded too, it is harder.`,arrivedCoin:e=>`📥 <b>${F(e)} came into your hidden account</b>

To tell you about gain and loss, I count it as bought at the price of this moment.`,sentOut:(e,t)=>`✅ <b>${F(e)} has been sent</b>

👁️ ${t?"A stranger can see the amount and the address it went to, but not that it came from you.":"A stranger cannot see who paid whom."}`,leftUnasked:e=>`⚠️ <b>${F(e)} left your hidden account</b>

Your phone did not tell me about it. If you sent it yourself, all is well. If not, somebody else has your 24 words: open a new account in the wallet’s settings and send the rest there at once.`,waiting:e=>`📥 <b>${z(e)} has arrived at your deposit address</b>

It is still at an ordinary address that everyone can see. One tap moves it into your hidden account. Only your phone can sign that.`,deposit:e=>`➕ <b>Add money</b>

1. Send USDT on <b>BNB Chain (BEP20)</b> to this address, from an exchange or any wallet:
<code>${F(e)}</code>
2. I tell you here when it arrives.
3. One tap on your phone moves it into the hidden account.

The address is an ordinary one, so a stranger can see what arrives there and that it goes on into AnomaPay. The trades you make after that do not carry an address of yours.`,depositPractice:"In practice you get pretend money instead of making a deposit. In a real account, this is where your deposit address would be.",withdraw:`📤 <b>Send money out</b>

This happens on your phone, because only your phone can sign.

• To an ordinary address (0x…), a stranger can see the amount and that address.
• To another AnomaPay account, a stranger cannot see who paid whom.

Tip: do not send it back to the wallet you paid in from. That ties the two ends together.`,withdrawPractice:`📤 <b>Send money out</b>

Sending happens on the phone screen. With pretend money nothing leaves, but you can see what a stranger would see: the amount and the address if you send to an ordinary address, and nothing about you if you send to another AnomaPay account.`,balanceUnread:"I have not been able to read your balance yet. Please try again in a moment.",balance:(e,t,n)=>`💰 <b>${z(e)}</b>

${t.join(`
`)}

👁️ A stranger sees: ${ve}${n?`

<i>Read ${n} minutes ago</i>`:""}`,cashLine:e=>`💵 Cash: ${Ae(e)}`,holding:(e,t,n,o)=>`${e.emoji} ${F(me(e))}: ${n===void 0?`${Oe.amount(t)} ${F(e.short)} (no price right now)`:`${z(n)}${o===void 0?"":`, ${we(o)}`}`}`,eye:{head:`👁️ <b>You, as a stranger sees you</b>

Balance  ${ve}
Coins  ${ve}
Name  ${ve}`,canFind:`

<b>What a stranger can find</b>`,nothing:`

There is nothing about you on the chain yet.`,in:(e,t)=>`
• ${e}: an address put in ${F(t)}`,out:(e,t)=>`
• ${e}: an address was paid ${F(t)}`,trade:(e,t)=>`
• ${e}: someone swapped ${F(t.paid)} for ${F(t.got)}`,atAddress:e=>`
• right now: ${z(e)} at your deposit address`,left:e=>`
… and ${e} more. The wallet shows them all.`,practice:`

Practice never reaches the chain, so there is nothing to find. <b>If this were real money, put in a week ago, a stranger could find:</b>`,ask:{trade:"Could a stranger tie your last trade to you?",payment:"Could a stranger tie your last payment to your deposit?",now:"If you traded right now, could a stranger tie it to you?"},level:{easy:"Easily.",possible:"With some luck.",hard:"Hardly, going by time and amount."},clue:({earlier:e,tie:t})=>{const n=e.kind==="in"?"came in":Le(e)==="buy"?"was bought":"the sale brought";switch(t.clue){case"number":return t.part==="rest"?`all that was left ${e.kind==="in"?"of what came in":"after an earlier trade"}`:`${{1:"as much as",.75:"three quarters of what",.5:"half of what",.25:"a quarter of what"}[t.part]} ${n}`;case"size":return`about as much as ${n}`;case"coin":return"the same coin as in an earlier trade";default:return`${sn(t.minutes)} after ${{in:"the deposit",trade:"another trade",out:"a payment"}[e.kind]}${t.clue==="alone"?", almost nobody in between":""}`}},why:({about:e,way:[t,...n]},o=!1)=>{if(!t)return"I have not seen money come in, so I cannot compare.";const{earlier:s,later:a,tie:r}=t,i=e!=="now",h=sn(r.minutes),y=`${o?"about":"at least"} ${r.others} hidden records`;if(r.clue==="crowd")return`Other people added ${y} ${i?"in between":"since the money went in"}, ${pt(r.others)}. Only those that your money could have paid for hide you.`;if(s.kind==="trade"&&a.kind==="out"&&e==="trade")return r.clue==="number"||r.clue==="size"?"What it brought was paid out to an address afterwards.":`${h} later money was paid out to an address.`;if(n.length||s.kind!=="in")return`It ${i?"was":"would be"} ${Xe.eye.clue(t)}, and that ${s.kind==="in"?"deposit":s.kind==="out"?"payment":Le(s)==="buy"?"purchase":"sale"} ${n.every(p=>p.tie.level==="easy")?"is easy to tie to you":"could be tied to you with some luck"}.`;switch(r.clue){case"number":return`It ${i?"took":"would take"} ${Xe.eye.clue(t)}. A number like that can be found again, however long you wait.`;case"soon":return i?`It came only ${h} after the money went in.`:`The money went in only ${h} ago.`;case"alone":return i?`It came ${h} after the money went in, and as far as I can count, almost nobody else used AnomaPay in between.`:`The money went in ${h} ago, and as far as I can count, almost nobody else has used AnomaPay since.`;case"few":return r.others===void 0?`How many others ${i?"were active in between":"have been active since the money went in"} is not known right now.`:`Other people added ${y} ${i?"in between":"since the money went in"}, ${pt(r.others)}. That is not many.`;default:return`It ${i?"was":"would be"} ${Xe.eye.clue(t)}, and that is a hint.`}},more:e=>e===1?"One other trade is easy to tie to you.":`${e} other trades are easy to tie to you.`,ahead:{easy:"A stranger could easily tie this to you.",possible:"With some luck, a stranger could tie this to you.",hard:"Hard for a stranger to tie this to you."},unreal:"If this were real money:",better:`

To hide better: wait a while after a deposit, trade round amounts, never sell or send all you have or just half of it, and never send money back to the wallet it came from.`,rule:`

<i>This is a rule of thumb, not a proof. It counts records, not people: one busy person can leave many.</i>`},search:{head:`🔎 <b>Your address in your last trade</b>

`,result:e=>(e?"It is there. I read the public record of that trade, and your deposit address stands in it.":"It is not there. I read the whole public record of that trade and searched it for your deposit address.")+`

For this I asked a public server. It learned that somebody looked at this trade, not who. If you open the record yourself, BscScan sees your internet address.`,silent:"No public server has answered. Please try again in a moment."},waitCrowdSet:e=>`🔔 I will tell you once enough other people have used AnomaPay since your money went in.${e===void 0?"":` In the last 24 hours they added ${e} hidden records, and I wait for ${Ct}, so this can take a while.`} Then I wait up to half a day more, so that nobody can work out when I told you.`,goodMoment:e=>`👁️ <b>From here on, a trade is harder to connect with you</b>

Since your money went in, other people have added at least ${e} hidden records to AnomaPay, ${pt(e)}. There is no hurry: the longer you wait, the more there will be.`,stop:(e,t,n,o,s)=>`📉 <b>${G(e)} is down ${we(t).slice(1)} since you bought it</b>

You paid ${z(n)}, now it is worth ${z(o)}. Your line is −${s}%.

Sell? Nothing is sold until you approve.`,profit:(e,t,n,o,s)=>`📈 <b>${G(e)} is up ${we(t).slice(1)} since you bought it</b>

You paid ${z(n)}, now it is worth ${z(o)}. Your line is +${s}%.

Take the profit? Nothing is sold until you approve.`,kept:e=>`${G(e)} stays. I will stay quiet about this line until the price has come halfway back, or you buy more.`,alerts:e=>`🔔 <b>Price alerts</b>

${e.length?`${e.join(`
`)}

Tap a number to delete it.`:"None yet."}

To add one, type <code>alert BNB above 1000</code> or <code>alert PEPE -10%</code>.`,alertLine:(e,t,n)=>`${e.emoji} ${F(me(e))} ${t} ${de(n)} USDT`,alertSet:(e,t,n)=>`🔔 I will tell you when it happens:
${e}

Now ${de(t)} USDT, so that is ${we(n)} away.`,alertPassed:(e,t)=>`${G(e)} is already there: ${de(t)} USDT.`,alertFar:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>

${de(t)} USDT is far away from the price now, ${de(n)} USDT. Is that the price you mean?`,alertHit:(e,t,n,o)=>`🔔 <b>${G(e)} reached ${de(t)} USDT</b>

Now ${de(n)} USDT, ${we(o)} since you set this alert.

Nothing was traded.`,tooManyAlerts:"I keep up to 20 alerts. Please delete one first.",when:e=>{const t=`${nt(e.hour)}:${nt(e.minute)}`;return e.every==="day"?`every day at ${t}`:e.every==="week"?`every ${ta[e.weekday??1]} at ${t}`:`every month on the ${oa(e.monthday??1)} at ${t}`},plans:e=>`🗓️ <b>Scheduled buys</b>

${e.length?`${e.join(`
`)}

Tap a number to stop it.`:"None yet."}

To add one, type <code>buy 5 BNB every day at 9</code> or <code>buy 20 Tesla every Monday at 8pm</code>.

I only ask. Every buy still needs your approval.`,planLine:(e,t,n)=>`${e.emoji} ${z(t)} of ${F(me(e))}, ${n}`,planSet:(e,t,n)=>`🗓️ I will ask you, and only ask:
${e}

First time: ${t} (${F(n)}). Every buy still needs your approval.`,planDue:(e,t,n,o)=>`🗓️ <b>Time for your scheduled buy</b>

${e.emoji} ${z(t)} of ${G(e)}, ${n}${o===void 0?"":`
Price now ${de(o)} USDT`}

Nothing is bought until you approve.`,planMissed:(e,t)=>`🗓️ <b>A scheduled buy was missed</b>

${e}

I could not ask you on ${t}. I will ask again next time.`,planSkipped:"Skipped. I will ask again next time.",planGoing:"This scheduled buy is already on its way. I will tell you here when it is done.",planDone:e=>`This scheduled buy is already done: ${e}. I will ask again next time.`,planStopped:"Stopped. I will not ask for this one again.",tooManyPlans:"I keep up to 10 scheduled buys. Please stop one first.",limit:e=>e===null?"no limit":z(e),rules:e=>`⚙️ <b>My limits</b>

Most per buy: ${e.trade}
Most per day: ${e.day}
Tell me when a coin falls: ${e.fall}
Tell me when a coin rises: ${e.rise}

I take no order above your limits. When you buy in the wallet instead, it tells you and asks once more. Tap one to change it.`,offWord:"off",ruleAsk:{maxPerTrade:"What is the most one buy may spend? (USDT)",maxPerDay:"What is the most all buys of one day may spend? (USDT)",stopLossPct:"How far may a coin fall below what you paid before I tell you?",takeProfitPct:"How far must a coin rise above what you paid before I tell you?"},ruleSet:`Changed.

`,forgetAsk:`<b>Delete everything I know about you?</b>

That is the see-only keys of your account, your limits, alerts, scheduled buys and orders, and the list of your trades. After that I can no longer read your balance or warn you.

Your money is not touched. It stays in your account, and the key to it is on your phone. This chat itself is kept by Telegram, so delete it there if you want it gone.`,forgotten:`<b>Done. I know nothing about you any more.</b>

Your account and your money are still in your wallet. If you want me to watch over it again, open the wallet and switch that on in the settings.`,notWatching:`<b>I no longer watch your account</b>

I deleted its see-only keys, so I can neither read your balance nor warn you. You can switch it on again in the wallet’s settings.`,profile:{short:"Trade on BNB Chain without being watched. The record shows the trade, not you. Unofficial, open source.",about:`Everyone sees the trade. No one sees you.

• Trades run inside AnomaPay, so the chain never names you
• The key that moves money stays on your phone. The bot can only look
• It speaks first: price alerts, scheduled buys, stop and profit lines
• Try everything with pretend money

Independent open-source project, not made by Anoma, AnomaPay or Binance.`,commands:{start:"Menu",buy:"Buy",sell:"Sell",balance:"What I have",stranger:"How a stranger sees me",alerts:"Price alerts",plans:"Scheduled buys",limits:"My limits",practice:"Practice with pretend money",language:"English / 한국어",help:"What you can type",forget:"Delete what the bot knows about me"},menuButton:"Wallet"}},Ze={b:{tryIt:"🧪 가짜 돈으로 해 보기",openReal:"진짜 계좌 만들기",otherLang:"English",buy:"구매",sell:"판매",balance:"잔고",eye:"남의 눈으로 보기",alerts:"가격 알림",plans:"예약 구매",add:"입금",out:"보내기",limits:"내 한도",help:"도움말",wallet:"내 지갑 열기",menu:"← 메뉴",back:"← 뒤로",practiceOn:"🧪 연습",practiceOff:"연습 끝내기",topUp:"가짜 돈 100 USDT 더",approve:"승인",approveOnPhone:"폰에서 승인하기",cancel:"취소",again:"다시 해 보기",words:"24개 단어 적어 두기",moveIn:"숨은 계좌로 옮기기",openDeposit:"입금 화면 열기",copyAddress:"주소 복사",openSend:"보내기 화면 열기",eyeOnPhone:"지갑에서 보기",search:"마지막 거래에서 내 주소 찾아보기",publicRecord:"공개 기록 열기",sellAll:"전부 판매",sellHalf:"절반 판매",keep:"그냥 두기",skip:"이번은 건너뛰기",onceMore:"한 번 더 사기",stopPlan:"예약 끝내기",alertMe:"사지 말고 알림만",newAlert:"+ 알림 추가",newPlan:"+ 예약 추가",memes:"밈코인",stocks:"주식",coins:"코인",all:"전부",most:"대부분",tradeList:"살 수 있는 것 보기",perTrade:"한 번에",perDay:"하루에",fall:"내릴 때",rise:"오를 때",noLimit:"제한 없음",off:"끄기",waitCrowd:"더 좋은 때 알려 주기",keepSome:"조금 남기기",forget:"모두 지우기",yes:"네, 맞습니다",no:"아니요"},practiceTag:`🧪 <i>연습</i>

`,start:e=>`<b>거래는 보여도, 당신은 안 보입니다.</b>

보통 거래 봇은 거래마다 내 지갑 주소를 남겨서, 누구나 찾아보고 따라 살 수 있습니다. 여기서는 BNB Chain의 AnomaPay 안에서 사고팝니다. 공개 기록에는 무엇을 거래했는지만 남고, 누가 했는지는 남지 않습니다.

밈코인, 테슬라·엔비디아 같은 주식, BNB, ETH, 금을 거래할 수 있습니다. 저는 가격을 지켜보다가 먼저 말을 겁니다. 하지만 돈은 내 폰에서만 움직입니다.`+(e?`

<i>지금 이 봇은 연습 모드로만 돌고 있습니다.</i>`:""),noAccount:"아직 계좌가 없습니다. 진짜 계좌를 만들거나, 가짜 돈으로 먼저 해 보세요.",practiceOn:e=>`🧪 <b>연습을 시작합니다</b>

가짜 돈 ${Oe.cash(e)} USDT가 있습니다. 가격은 진짜이고 돈은 가짜입니다. 체인에는 아무것도 올라가지 않습니다.

코인을 누르면 살 수 있습니다. <code>페페 10달러 사</code>라고 보내도 됩니다.`,practiceToppedUp:e=>`가짜 돈이 ${Oe.cash(e)} USDT가 됐습니다.`,practiceOff:"연습을 끝냈습니다. 연습 돈은 그대로 두었습니다. <code>연습</code>이라고 보내면 돌아갑니다.",accountOpen:`✅ <b>3단계 중 1단계 끝: 계좌가 생겼습니다</b>

돈을 움직이는 열쇠는 이 폰에만 있습니다. 제가 가진 것은 보기 전용 열쇠입니다. 잔고를 보고 제때 알려 드릴 수는 있어도, 돈을 쓸 수는 없습니다.

<b>2단계.</b> 24개 단어를 적어 두고, USDT를 조금 넣어 보세요.`,accountChanged:`🔄 <b>이 대화에 연결된 계좌가 바뀌었습니다</b>

이제부터 방금 폰에서 고른 계좌를 지켜봅니다. 입금 주소도 함께 바뀌었습니다. 전에 쓰던 계좌와 그 돈은 그대로 있고, 그 계좌의 24개 단어로 다시 열 수 있습니다.

직접 바꾼 것이 아니라면 다른 사람이 내 텔레그램을 쓰고 있는 것입니다. 아무것도 입금하지 말고, 텔레그램 설정에서 기기 목록을 확인하세요.`,languageSet:"이제부터 한국어로 말하겠습니다.",menu:`<b>무엇을 할까요?</b>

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

<code>페페 10달러 사</code>, <code>페페 전부 팔아</code>, <code>잔고</code>처럼 보내 보세요.`,noToken:e=>`${e?`“${F(e)}”: `:""}AnomaPay 목록에 없어서 거래할 수 없습니다.`,notTradable:e=>`${F(e)}: AnomaPay 안에 두거나 보낼 수는 있지만, 지금은 거래할 수 없습니다.`,cashToken:"USDT는 거래할 때 쓰는 돈입니다. 어떤 코인을 사거나 팔까요?",noAmount:"얼마나 할까요? <code>페페 10달러 사</code>는 10 USDT어치를 사고, <code>페페 10% 내리면 알려줘</code>는 10% 내리기를 기다립니다.",oneAtATime:`주문은 한 번에 하나씩만 받습니다. 코인 하나를 USDT로 사거나, 팔아서 USDT로 받습니다.

예: <code>페페 전부 팔아</code>, 끝나면 <code>테슬라 20달러 사</code>`,onlyUsdt:"저는 USDT로 셉니다. 1 USDT는 약 1달러라서, <code>페페 10달러 사</code>는 10달러쯤 쓰는 주문입니다.",onlyTimes:`코인 하나를 정한 금액만큼 매일, 매주, 매달(1일~28일) 사시겠냐고 물어봐 드릴 수 있습니다. 그 밖의 예약은 없습니다.

<code>매일 9시 비앤비 5달러 사줘</code>
<code>매주 월요일 저녁 8시 테슬라 20달러 사줘</code>
<code>매달 15일 금 50달러 사줘</code>`,alone:"저는 혼자서 사고팔지 않습니다. 가격이 되면 알려 드릴 수는 있습니다. 그때 직접 정하시면 됩니다. 예: <code>비앤비 1000 넘으면 알려줘</code>",notAlone:"저는 혼자서 사고팔지 않습니다. 그 가격이 되면 바로 알려 드리겠습니다. 살지 팔지는 그때 직접 정하시면 됩니다.",unsure:e=>`<b>이렇게 읽은 것이 맞나요?</b>

${e}`,wish:{buy:(e,t)=>`${G(e)} ${z(t)}어치 구매`,sell:(e,t)=>`${G(e)} ${t>=1?"전부":`${Number((t*100).toFixed(1))}%`} 판매`},oddWords:e=>`

모르는 말: ${e.slice(0,5).map(t=>`“${F(t.slice(0,30))}”`).join(", ")}`,readByClaude:`

<i>제가 읽지 못한 문장이라 Claude가 대신 읽었습니다.</i>`,helpClaude:`

제가 읽지 못하는 문장은 Anthropic의 AI인 Claude에게 보내 뜻을 물어봅니다. 그 문장만 보내고, 이름이나 계좌는 보내지 않습니다.`,nothingOpen:`기다리는 주문이 없습니다. 아무것도 거래되지 않습니다.

가격 알림과 예약은 각 목록에서 지울 수 있습니다.`,tooLate:"이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.",thanks:"별말씀을요.",secret:(e,t)=>`🔒 <b>계좌의 ${e==="words"?"비밀 단어":"비밀 열쇠"}처럼 보입니다. ${t?"보내신 글을 지웠습니다":"보내신 글을 지금 지워 주세요"}</b>

저는 그 글을 남겨 두지 않았습니다. 하지만 봇과의 대화는 텔레그램 서버를 거치므로 이제 비밀이 아닐 수 있습니다. 내 계좌의 것이라면 지갑 설정에서 새 계좌를 만들고 돈을 그리로 보내세요.${e==="key"?" 거래 번호였다면 괜찮습니다.":""}

지갑 화면 말고는 어디에도 적지 마세요. 저는 절대 묻지 않습니다.`,oldButton:"이 버튼은 이제 쓸 수 없습니다.",tooFast:"한꺼번에 너무 많이 왔습니다. 몇 초 뒤에 다시 해 주세요.",onlyText:"저는 글자만 읽을 수 있습니다. <code>페페 10달러 사</code>처럼 적거나 메뉴를 눌러 주세요.",yourId:e=>`내 텔레그램 번호는 <code>${e}</code>입니다. 이 봇을 운영하는 사람은 이 번호를 OPERATOR_CHAT_ID에 넣으면 고장이 났을 때 알림을 받습니다.`,list:(e,t,n)=>`<b>거래할 수 있는 것</b>

<b>밈코인</b>
${e}

<b>바이낸스 주식 토큰</b>
${t}

<b>코인</b>
${n}

값은 모두 BNB Chain의 USDT로 치릅니다.`,pickCoin:e=>`<b>${e===void 0?"":`${z(e)}로 `}무엇을 살까요?</b>`,pickAlertCoin:"🔔 <b>어떤 코인을 지켜볼까요?</b>",pickAlertLine:(e,t)=>`${e.emoji} <b>${G(e)}</b>
지금 가격 ${de(t)} USDT

얼마나 움직이면 알려 드릴까요? 하나를 누르거나, 가격이나 %를 적어 주세요.`,pickPlanCoin:"🗓️ <b>무엇을 정기적으로 살까요?</b>",pickPlanAmount:e=>`${e.emoji} <b>${G(e)}</b>

한 번에 얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요.`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${G(e)} ${z(t)}어치</b>

얼마나 자주 물어볼까요? 다른 시간은 <code>매주 금요일 밤 9시 ${F(me(e))} ${Te(t)}달러 사줘</code>처럼 보내면 됩니다.`,pickAmount:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>
${t===void 0?"":`지금 가격 ${de(t)} USDT
`}가진 돈 ${Ae(n)}

얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요. 딱 떨어지는 금액은 남들도 많이 써서 덜 눈에 띕니다.`,dayUsedUp:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>

하루에 ${z(t)}까지만 사도록 정해 두셨고, 오늘 ${z(n)}를 썼습니다. 내일 다시 살 수 있고, 한도를 바꿔도 됩니다.`,pickSell:e=>`<b>무엇을 ${e===void 0?"":e>=1?"전부 ":`${Number((e*100).toFixed(1))}% `}팔까요?</b>`,nothingToSell:"아직 팔 것이 없습니다.",pickShare:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>
가진 양 ${xe(t,e)}${n===void 0?"":`, 지금 ${z(n)}`}

얼마나 팔까요? 하나를 누르거나, 30%처럼 적어 주세요. 정확히 절반이나 전부를 팔면 산 기록과 짝이 맞기 때문에, 딱 떨어지는 수로 맞춰 드립니다.`,notHeld:e=>`${G(e)}: 가지고 있지 않습니다.`,buyCard:(e,t,n,o,s)=>`<b>${z(t)}로 ${G(e)} 구매</b>

${e.emoji} 약 ${xe(n,e)}
가격 ${de(o)} USDT

${s?"폰에서 ":""}승인해야 삽니다. 3분 안에 승인하면 되고, 가격은 그때 다시 확인합니다.`,sellCard:(e,t,n,o,s,a)=>`<b>${xe(t,e)} 판매</b>${n>=1?" (전부)":` (가진 것의 ${Math.round(n*100)}%, 딱 떨어지게)`}

💵 약 ${z(o)}${s===void 0?"":`
산 값보다 ${we(s)}`}

${a?"폰에서 ":""}승인해야 팝니다. 3분 안에 승인하면 되고, 가격은 그때 다시 확인합니다.`,noPrice:e=>`${G(e)} 가격을 지금 가져오지 못했습니다. 잠시 뒤 다시 해 주세요.`,tooLittle:(e,t)=>`쓸 수 있는 돈은 ${Ae(e)}인데 이 주문은 ${z(t)}입니다.`,overTrade:(e,t)=>`한 번에 ${z(e)}까지만 사도록 정해 두셨는데 이번에는 ${z(t)}입니다.`,overDay:(e,t,n)=>`하루에 ${z(e)}까지만 사도록 정해 두셨습니다. 오늘 이미 ${z(t)}를 썼고, 이번 것까지 하면 ${z(n)}가 됩니다.`,noOrder:" 주문을 넣지 않았습니다.",orderGone:"그 주문을 찾지 못했습니다.",orderClosed:"이미 끝난 주문입니다.",orderExpired:"3분이 지나 가격이 바뀌었을 수 있습니다. 다시 하면 새 가격으로 보여 드립니다.",orderChanged:"주문을 보여 드린 뒤에 잔고나 한도가 바뀌어서 이 주문은 넣지 않았습니다.",approveOnPhone:"진짜 주문은 폰에서 승인합니다. 주문 아래 버튼을 눌러 주세요.",cancelled:"취소했습니다. 아무것도 거래하지 않았습니다.",cancelledRest:"취소했습니다. 다만 그 전에 승인하신 것은 이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.",sent:(e,t)=>`📨 <b>${G(e)} ${t==="buy"?"사는":"파는"} 주문을 보냈습니다</b>

지금 AnomaPay가 누가 거래했는지 가리는 증명을 만들고 있습니다. 1분쯤 걸립니다.

폰 화면은 닫아도 됩니다. 끝나면 여기로 알려 드립니다.`,unknownOutcome:(e,t)=>t?`⏳ <b>AnomaPay가 ${G(e)} 주문을 받았는데, 어떻게 끝났는지 아직 안 보입니다</b>

지금 다시 주문하지 마세요. 같은 거래가 두 번 될 수 있습니다. 체인에 나타나는 대로 여기로 알려 드립니다.`:`⏳ <b>${G(e)} 주문을 AnomaPay에 넘기다가 연결이 끊겼습니다</b>

도착했을 수도 있고 아닐 수도 있습니다. 지금 다시 주문하지 마세요. 같은 거래가 두 번 될 수 있습니다. 체인을 지켜보고 어떻게 됐는지 여기로 알려 드립니다.`,failed:e=>`⚠️ <b>주문이 끝까지 가지 못했습니다</b>

${F(e)}

실제로 가진 것은 잔고에서 볼 수 있습니다. 체인에서 읽은 값입니다.`,step:{buying:e=>`${G(e)} 구매`,selling:e=>`${G(e)} 판매`,sending:e=>`${F(e)} 보내기`,adding:e=>`숨은 계좌로 ${F(e)} 옮기기`},lost:(e,t)=>`⚠️ <b>${e}: ${t}분이 지나도 체인에 나타나지 않았습니다</b>

되지 않은 것으로 보고 더 기다리지 않습니다. 실제로 가진 것은 잔고에서 볼 수 있습니다. 체인에서 읽은 값입니다.`,bought:(e,t,n)=>`✅ <b>${xe(t,e)} 샀습니다</b>
쓴 돈 ${z(n)}`,sold:(e,t,n)=>`✅ <b>${xe(t,e)} 팔았습니다</b>
받은 돈 ${z(n)}`,cashLeft:e=>`, 남은 돈 ${Ae(e)}`,soonInBalance:`
잔고에는 체인에서 확인되는 대로 반영됩니다. 보통 1분 안입니다.`,elsewhere:e=>`${e==="buy"?" (수수료 포함)":`
판 양에는 수수료가 들어 있습니다.`}

이 봇을 거치지 않고 내 계좌로 한 거래입니다. 예를 들면 다른 기기에서 한 것입니다.`,record:(e,t,n)=>`

👁️ ${t?"진짜 거래였다면 남들에게는 이것만 보입니다":"남들에게는 이것만 보입니다"}
<blockquote>낸 것  ${F(e.paid)}
받은 것  ${F(e.got)}
거래한 사람  ${ve}</blockquote>`+(n?`
보통 거래 봇이었다면 검은 줄 자리에 내 지갑 주소가 적혔을 것입니다.`:""),swapped:(e,t)=>`🔁 <b>${F(e)} → ${F(t)}</b>

이 봇을 거치지 않고 내 계좌에서 바꾼 것입니다. 예를 들면 다른 기기에서 한 것입니다.`,arrived:(e,t,n)=>`💵 <b>숨은 계좌에 ${z(e)}가 들어왔습니다</b>

쓸 수 있는 돈은 ${Ae(t)}입니다.`+(n?`

<b>3단계 중 3단계.</b> 작은 거래를 한 번 해 보세요. 예: <code>페페 5달러 사</code>. 몇 시간 뒤가 더 좋습니다.`:"")+`

👁️ 이 돈이 들어온 것은 남도 볼 수 있지만, 이 돈으로 무엇을 하는지는 못 봅니다. 다만 지금 바로 거래하면 둘을 짝짓기 쉽습니다. 남들도 거래한 뒤라면 어려워집니다.`,arrivedCoin:e=>`📥 <b>숨은 계좌에 들어왔습니다: ${F(e)}</b>

손익을 알려 드릴 때는 지금 가격에 산 것으로 셉니다.`,sentOut:(e,t)=>`✅ <b>${F(e)} 보냈습니다</b>

👁️ ${t?"금액과 받은 주소는 남에게 보이지만, 누가 보냈는지는 보이지 않습니다.":"누가 누구에게 보냈는지 남에게 보이지 않습니다."}`,leftUnasked:e=>`⚠️ <b>숨은 계좌에서 나갔습니다: ${F(e)}</b>

폰에서 알려 온 적이 없는 돈입니다. 직접 보냈다면 괜찮습니다. 아니라면 다른 사람이 내 24개 단어를 가지고 있는 것입니다. 지갑 설정에서 새 계좌를 만들고 남은 돈을 바로 그리로 보내세요.`,waiting:e=>`📥 <b>입금 주소에 ${z(e)}가 도착했습니다</b>

아직은 누구나 볼 수 있는 보통 주소에 있습니다. 한 번만 더 누르면 숨은 계좌로 옮겨집니다. 이 서명은 폰에서만 할 수 있습니다.`,deposit:e=>`➕ <b>입금</b>

1. 거래소나 지갑에서 USDT를 <b>BNB Chain(BEP20)</b>으로 이 주소에 보내세요.
<code>${F(e)}</code>
2. 도착하면 여기로 알려 드립니다.
3. 폰에서 한 번 누르면 숨은 계좌로 옮겨집니다.

이 주소는 보통 주소라서 무엇이 들어왔는지, 그 돈이 AnomaPay로 들어갔는지까지는 남도 봅니다. 그다음에 하는 거래에는 내 주소가 남지 않습니다.`,depositPractice:"연습에서는 입금 대신 가짜 돈을 받습니다. 진짜 계좌라면 이 자리에 입금 주소가 나옵니다.",withdraw:`📤 <b>보내기</b>

서명은 폰에서만 할 수 있어서 폰 화면에서 합니다.

• 보통 주소(0x…)로 보내면 금액과 그 주소가 남에게 보입니다.
• 다른 AnomaPay 계좌로 보내면 누가 누구에게 보냈는지 보이지 않습니다.

팁: 돈을 넣었던 그 지갑으로 되돌려 보내지 마세요. 처음과 끝이 이어져 버립니다.`,withdrawPractice:`📤 <b>보내기</b>

보내기는 폰 화면에서 합니다. 가짜 돈은 실제로 나가지 않지만, 남에게 무엇이 보이는지는 그대로 볼 수 있습니다. 보통 주소로 보내면 금액과 주소가 보이고, 다른 AnomaPay 계좌로 보내면 아무것도 보이지 않습니다.`,balanceUnread:"아직 잔고를 읽지 못했습니다. 잠시 뒤 다시 해 주세요.",balance:(e,t,n)=>`💰 <b>${z(e)}</b>

${t.join(`
`)}

👁️ 남에게 보이는 것: ${ve}${n?`

<i>${n}분 전에 읽은 값입니다</i>`:""}`,cashLine:e=>`💵 현금: ${Ae(e)}`,holding:(e,t,n,o)=>`${e.emoji} ${F(me(e))}: ${n===void 0?`${Oe.amount(t)} ${F(e.short)} (지금 가격 없음)`:`${z(n)}${o===void 0?"":`, ${we(o)}`}`}`,eye:{head:`👁️ <b>남의 눈으로 본 나</b>

잔고  ${ve}
가진 코인  ${ve}
이름  ${ve}`,canFind:`

<b>남이 찾아낼 수 있는 것</b>`,nothing:`

아직 체인에 나에 대한 것은 아무것도 없습니다.`,in:(e,t)=>`
• ${e}: 어떤 주소에서 ${F(t)} 들어옴`,out:(e,t)=>`
• ${e}: 어떤 주소로 ${F(t)} 나감`,trade:(e,t)=>`
• ${e}: 누군가 ${F(t.paid)} → ${F(t.got)}`,atAddress:e=>`
• 지금: 내 입금 주소에 ${z(e)}`,left:e=>`
… 그 밖에 ${e}개. 지갑에서 모두 볼 수 있습니다.`,practice:`

연습은 체인에 올라가지 않으니 찾을 것이 없습니다. <b>일주일 전에 넣은 진짜 돈이었다면 남이 찾아낼 수 있는 것:</b>`,ask:{trade:"남이 내 마지막 거래를 나와 이을 수 있을까요?",payment:"남이 내 마지막 송금을 내 입금과 이을 수 있을까요?",now:"지금 바로 거래하면 남이 나와 이을 수 있을까요?"},level:{easy:"쉽습니다.",possible:"운이 좋으면 할 수 있습니다.",hard:"시각과 금액만으로는 어렵습니다."},clue:({earlier:e,tie:t})=>{const n=e.kind==="in"?"들어온 금액":Le(e)==="buy"?"산 양":"판 돈";switch(t.clue){case"number":return t.part==="rest"?`${e.kind==="in"?"들어온 금액에서":"앞선 거래 뒤"} 남은 것 전부`:`${n}${{1:" 그대로",.75:"의 4분의 3",.5:"의 딱 절반",.25:"의 4분의 1"}[t.part]}`;case"size":return`${n}과 비슷한 ${n==="산 양"?"양":"금액"}`;case"coin":return"전에 거래한 것과 같은 코인";default:return`${{in:"입금",trade:"다른 거래",out:"송금"}[e.kind]} ${an(t.minutes)} 뒤${t.clue==="alone"?", 남이 거의 없던 때":""}`}},why:({about:e,way:[t,...n]},o)=>{if(!t)return"들어온 돈을 본 적이 없어서 비교할 수 없습니다.";const{earlier:s,later:a,tie:r}=t,i=e!=="now",h=an(r.minutes),y=i?"그사이":"돈이 들어간 뒤로",p=o?`${r.others}개쯤`:`적어도 ${r.others}개`;if(r.clue==="crowd")return`${y} 다른 사람들이 숨은 기록을 ${p} 남겼습니다. ${mt(r.others)}이고, 그중 내 돈으로 할 수 있었을 거래만 나를 가려 줍니다.`;if(s.kind==="trade"&&a.kind==="out"&&e==="trade")return r.clue==="number"||r.clue==="size"?"그 거래로 받은 돈이 그 뒤 어떤 주소로 나갔습니다.":`${h} 뒤에 어떤 주소로 돈이 나갔습니다.`;if(n.length||s.kind!=="in")return`${Ze.eye.clue(t)}입니다. 그 ${s.kind==="in"?"입금은":s.kind==="out"?"송금은":Le(s)==="buy"?"구매는":"판매는"} ${n.every(A=>A.tie.level==="easy")?"나와 잇기 쉽습니다":"운이 좋으면 나와 이을 수 있습니다"}.`;switch(r.clue){case"number":return`${Ze.eye.clue(t)}입니다. 그런 숫자는 아무리 오래 기다려도 다시 찾아낼 수 있습니다.`;case"soon":return i?`돈이 들어가고 겨우 ${h} 뒤였습니다.`:`돈이 들어간 지 겨우 ${h} 됐습니다.`;case"alone":return i?`돈이 들어가고 ${h} 뒤였는데, 세어 본 바로는 그사이 AnomaPay를 쓴 다른 사람이 거의 없습니다.`:`돈이 들어간 지 ${h} 됐고, 세어 본 바로는 그 뒤로 AnomaPay를 쓴 다른 사람이 거의 없습니다.`;case"few":return r.others===void 0?`${y} 다른 사람이 얼마나 썼는지 지금은 알 수 없습니다.`:`${y} 다른 사람들이 남긴 숨은 기록은 ${p}, ${mt(r.others)}입니다. 많지 않습니다.`;default:return`${Ze.eye.clue(t)}이라서 단서가 됩니다.`}},more:e=>`다른 거래 ${e}건은 나와 잇기 쉽습니다.`,ahead:{easy:"남이 이것을 나와 쉽게 이을 수 있습니다.",possible:"운이 좋으면 남이 이것을 나와 이을 수 있습니다.",hard:"남이 이것을 나와 잇기 어렵습니다."},unreal:"진짜 돈이라면:",better:`

더 잘 숨으려면: 입금하고 시간을 두고, 딱 떨어지는 수로 거래하고, 가진 것 전부나 딱 절반을 팔거나 보내지 말고, 돈이 온 지갑으로는 되돌려 보내지 마세요.`,rule:`

<i>어림셈이지 증명은 아닙니다. 사람 수가 아니라 기록 수를 센 것이라, 바쁜 한 사람이 많이 남겼을 수도 있습니다.</i>`},search:{head:`🔎 <b>마지막 거래에서 내 주소 찾기</b>

`,result:e=>(e?"있습니다. 그 거래의 공개 기록을 읽어 보니 내 입금 주소가 들어 있습니다.":"없습니다. 그 거래의 공개 기록을 통째로 읽고 내 입금 주소를 찾아봤습니다.")+`

기록은 공개 서버에 물어서 받았습니다. 그 서버는 누군가 이 거래를 봤다는 것만 알고, 누구인지는 모릅니다. 직접 열어 보면 BscScan이 내 인터넷 주소를 알게 됩니다.`,silent:"답하는 공개 서버가 없습니다. 잠시 뒤 다시 눌러 주세요."},waitCrowdSet:e=>`🔔 돈이 들어간 뒤로 다른 사람들이 충분히 쓰면 알려 드리겠습니다.${e===void 0?"":` 최근 24시간에 늘어난 숨은 기록은 ${e}개이고 ${Ct}개를 기다리니, 시간이 좀 걸릴 수 있습니다.`} 언제 알렸는지 남이 계산해 낼 수 없도록, 그 뒤로 길게는 반나절을 더 기다립니다.`,goodMoment:e=>`👁️ <b>이제부터는 거래해도 나와 짝짓기가 더 어렵습니다</b>

돈이 들어온 뒤로 다른 사람들이 AnomaPay에 숨은 기록을 적어도 ${e}개 남겼습니다. ${mt(e)}입니다. 서두를 필요는 없습니다. 기다릴수록 더 많아집니다.`,stop:(e,t,n,o,s)=>`📉 <b>${G(e)}, 산 값보다 ${we(t).slice(1)} 내렸습니다</b>

산 값 ${z(n)}, 지금 ${z(o)}. 정해 둔 선은 −${s}%입니다.

팔까요? 승인하기 전에는 아무것도 팔지 않습니다.`,profit:(e,t,n,o,s)=>`📈 <b>${G(e)}, 산 값보다 ${we(t).slice(1)} 올랐습니다</b>

산 값 ${z(n)}, 지금 ${z(o)}. 정해 둔 선은 +${s}%입니다.

이익을 챙길까요? 승인하기 전에는 아무것도 팔지 않습니다.`,kept:e=>`${G(e)}: 그대로 둡니다. 가격이 절반쯤 되돌아오거나 더 사기 전에는 같은 알림을 보내지 않습니다.`,alerts:e=>`🔔 <b>가격 알림</b>

${e.length?`${e.join(`
`)}

번호를 누르면 지워집니다.`:"아직 없습니다."}

<code>비앤비 1000 넘으면 알려줘</code>, <code>페페 10% 내리면 알려줘</code>처럼 보내면 추가됩니다.`,alertLine:(e,t,n)=>`${e.emoji} ${F(me(e))} ${de(n)} USDT ${t==="above"?"이상":"이하"}`,alertSet:(e,t,n)=>`🔔 이렇게 되면 알려 드리겠습니다.
${e}

지금은 ${de(t)} USDT라서 ${we(n)} 남았습니다.`,alertPassed:(e,t)=>`${G(e)}: 이미 그 가격입니다. 지금 ${de(t)} USDT입니다.`,alertFar:(e,t,n)=>`${e.emoji} <b>${G(e)}</b>

지금 가격은 ${de(n)} USDT인데, ${de(t)} USDT는 많이 떨어져 있습니다. 이 가격이 맞나요?`,alertHit:(e,t,n,o)=>`🔔 <b>${G(e)}, ${de(t)} USDT에 닿았습니다</b>

지금 ${de(n)} USDT, 알림을 건 뒤로 ${we(o)}.

아무것도 거래하지 않았습니다.`,tooManyAlerts:"알림은 20개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.",when:e=>{const t=`${nt(e.hour)}:${nt(e.minute)}`;return e.every==="day"?`매일 ${t}`:e.every==="week"?`매주 ${na[e.weekday??1]} ${t}`:`매달 ${e.monthday??1}일 ${t}`},plans:e=>`🗓️ <b>예약 구매</b>

${e.length?`${e.join(`
`)}

번호를 누르면 끝납니다.`:"아직 없습니다."}

<code>매일 9시 비앤비 5달러 사줘</code>, <code>매주 월요일 저녁 8시 테슬라 20달러</code>처럼 보내면 추가됩니다.

저는 물어보기만 합니다. 살 때마다 승인이 필요합니다.`,planLine:(e,t,n)=>`${e.emoji} ${F(me(e))} ${z(t)}어치, ${n}`,planSet:(e,t,n)=>`🗓️ 때가 되면 물어보겠습니다. 물어보기만 합니다.
${e}

첫 번째: ${t} (${F(n)}). 살 때마다 승인이 필요합니다.`,planDue:(e,t,n,o)=>`🗓️ <b>예약한 구매 시간입니다</b>

${e.emoji} ${G(e)} ${z(t)}어치, ${n}${o===void 0?"":`
지금 가격 ${de(o)} USDT`}

승인하기 전에는 아무것도 사지 않습니다.`,planMissed:(e,t)=>`🗓️ <b>예약한 구매를 놓쳤습니다</b>

${e}

${t}에 물어봤어야 하는데 그러지 못했습니다. 다음 때에 다시 물어보겠습니다.`,planSkipped:"이번은 건너뜁니다. 다음 때에 다시 물어보겠습니다.",planGoing:"이 예약 구매는 이미 나갔습니다. 끝나면 여기로 알려 드립니다.",planDone:e=>`이 예약 구매는 이미 했습니다: ${e}. 다음 때에 다시 물어보겠습니다.`,planStopped:"끝냈습니다. 이 예약은 다시 묻지 않습니다.",tooManyPlans:"예약은 10개까지 걸 수 있습니다. 먼저 하나를 끝내 주세요.",limit:e=>e===null?"제한 없음":z(e),rules:e=>`⚙️ <b>내 한도</b>

한 번에 최대: ${e.trade}
하루에 최대: ${e.day}
코인이 내릴 때 알림: ${e.fall}
코인이 오를 때 알림: ${e.rise}

한도를 넘는 주문은 받지 않습니다. 지갑에서 직접 살 때는 넘는다고 알려 드리고 한 번 더 묻습니다. 바꿀 것을 누르세요.`,offWord:"꺼짐",ruleAsk:{maxPerTrade:"한 번에 최대 얼마까지 살 수 있게 할까요? (USDT)",maxPerDay:"하루에 최대 얼마까지 살 수 있게 할까요? (USDT)",stopLossPct:"산 값보다 얼마나 내리면 알려 드릴까요?",takeProfitPct:"산 값보다 얼마나 오르면 알려 드릴까요?"},ruleSet:`바꿨습니다.

`,forgetAsk:`<b>제가 아는 것을 모두 지울까요?</b>

계좌를 보기만 하는 열쇠, 내 한도, 알림, 예약 구매, 주문, 거래 목록이 지워집니다. 그다음부터는 잔고를 읽거나 미리 알려 드릴 수 없습니다.

돈은 그대로입니다. 돈은 내 계좌에 있고 그 열쇠는 내 휴대폰에 있습니다. 이 대화는 텔레그램에 보관되니, 지우려면 텔레그램에서 지우세요.`,forgotten:`<b>모두 지웠습니다</b>

계좌와 돈은 지갑에 그대로 있습니다. 다시 지켜봐 주길 원하면 지갑의 설정에서 켜세요.`,notWatching:`<b>이제 이 계좌를 지켜보지 않습니다</b>

보기만 하는 열쇠를 지웠습니다. 그래서 잔고를 읽거나 미리 알려 드릴 수 없습니다. 지갑의 설정에서 다시 켤 수 있습니다.`,profile:{short:"남이 못 보는 BNB Chain 거래 봇. 기록에는 거래만 남고 나는 안 남습니다. 비공식, 공개 소스.",about:`거래는 보여도, 당신은 안 보입니다.

• AnomaPay 안에서 사고팔아 체인에 누가 했는지 남지 않습니다
• 돈을 움직이는 열쇠는 폰에만 있습니다. 봇은 볼 수만 있습니다
• 가격 알림, 예약 구매, 손절·익절 선에 닿으면 먼저 말을 겁니다
• 가짜 돈으로 전부 해 볼 수 있습니다

독립적으로 만든 공개 소스 프로젝트이며 Anoma, AnomaPay, Binance가 만든 것이 아닙니다.`,commands:{start:"메뉴",buy:"구매",sell:"판매",balance:"내가 가진 것",stranger:"남의 눈으로 본 나",alerts:"가격 알림",plans:"예약 구매",limits:"내 한도",practice:"가짜 돈으로 연습",language:"한국어 / English",help:"쓸 수 있는 말",forget:"봇이 아는 내 정보 지우기"},menuButton:"지갑"}},Dt={en:Xe,ko:Ze};function sa(e){const{store:t,sealer:n,chain:o,prices:s,mode:a}=e,r=e.miniAppUrl?.replace(/\/$/,""),i=e.now??Date.now,h=e.random??Math.random,y=b=>b.lang??"en",p=b=>Dt[y(b)],A=b=>b.tz??hs(y(b)),N=(b,I)=>Pe(I,y(b),o.tokens.find(U=>U.symbol===I)),W=b=>wn(o).find(I=>I.symbol===b&&I.symbol!==ne),S=b=>r?`${r}/${b}`:void 0,v=b=>a==="live"&&!!b.account?.payAddress,$=b=>!!b.practice&&(b.practising===!0||a==="practice"),T=b=>$(b)||v(b),C=(b,I)=>I?b.practice:b,P=(b,I)=>I?p(b).practiceTag:"",E=b=>b?"p":"r",L=async b=>b.length?s.prices(b).catch(()=>({})):{},H=async b=>(await L([b]))[b],l=b=>[{text:p(b).b.menu,data:"menu"}];function k(b,I){return I.spent.day===Ge(A(b),i())?I.spent.amount:0}function f(b,I,U,Y=i()){const Z=Ge(A(b),i());Ge(A(b),Y)===Z&&(I.spent={day:Z,amount:Math.max(0,k(b,I)+U)})}return{o:e,store:t,sealer:n,chain:o,mode:a,miniAppUrl:r,clock:i,random:h,lang:y,words:p,zone:A,coin:N,tokenOf:W,screen:S,hasAccount:v,practising:$,ready:T,money:C,bookTag:P,markOf:E,pricesOf:L,priceOf:H,toMenu:l,spentToday:k,countBuy:f}}const aa=5,ra={kind:"trade"},ia=12*36e5;function ca(e){const{bookTag:t,clock:n,coin:o,hasAccount:s,lang:a,o:r,practising:i,random:h,screen:y,store:p,toMenu:A,words:N,zone:W}=e,S=l=>r.lookUp&&!i(l)&&s(l)?je(Ce(l))?.hash:void 0;function v(l){const k=N(l),f=k.eye,b=i(l),I=b?l.practice?.trail??[]:s(l)?Ce(l):[],U=ut(I,n(),{marks:r.crowd?.marks,practice:b}),Y=I.filter(De),Z=new Set([Y.findLast(c=>c.kind==="in"),...(U?.way??[]).flatMap(c=>[c.later,c.earlier])]),w=Y.filter((c,u)=>u>=Y.length-aa||Z.has(c)).reverse(),O=b?0:Number(l.waitingTold??0),K=c=>c?`${c.symbol===ne?Te(c.amount):Be(c.amount)} ${o(l,c.symbol).short}`:"?",V=c=>Qe(c,W(l),a(l)),ae=c=>{const u=U?.clues.get(c);return(c.kind==="in"?f.in(V(c.at),K(c.got)):c.kind==="out"?f.out(V(c.at),K(c.paid)):f.trade(V(c.at),{paid:K(c.paid),got:K(c.got)}))+(u?` <i>(${f.clue(u)})</i>`:"")},J=[...O>=.01?[f.atAddress(O)]:[],...w.map(ae),...Y.length>w.length?[f.left(Y.length-w.length)]:[]],d=y("?screen=eye");return{text:t(l,b)+f.head+(J.length?(b?f.practice:f.canFind)+J.join(""):f.nothing)+(U?`

<b>${f.ask[U.about]}</b>
${f.level[U.level]} ${f.why(U)}${U.more?` ${f.more(U.more)}`:""}${U.level==="hard"?"":f.better}${f.rule}`:""),buttons:[...d?[[{text:k.b.eyeOnPhone,webApp:d}]]:[],...!b&&!l.waitForCrowd&&L(l)?[[{text:k.b.waitCrowd,data:"wait"}]]:[],...S(l)?[[{text:k.b.search,data:"search"}]]:[],A(l)]}}async function $(l){const k=S(l),f=k&&await jn(12e3,r.lookUp(k,[l.account.depositAddress]));return f?{hash:k,found:f.mineFound}:void 0}async function T(l){const k=N(l),f=await $(l);return{text:k.search.head+(f?k.search.result(f.found):k.search.silent),buttons:[[f?{text:k.b.publicRecord,url:`https://bscscan.com/tx/${f.hash}`}:{text:k.b.again,data:"search"}],[{text:k.b.back,data:"eye"}]]}}function C(l,{side:k,symbol:f,sellAmount:b,expected:I,practice:U=!1}){const[Y,Z]=[Number(b),Number(I)].map((V,ae)=>({symbol:k==="buy"==(ae===0)?ne:f,amount:V})),w=ut(U?l.practice?.trail??[]:Ce(l),n(),{marks:r.crowd?.marks,practice:U,plan:{kind:"trade",paid:Y,got:Z}});if(w.level!=="easy")return;const O=N(l).eye,K=Ns(w);return{text:`

👁️ ${U?`${O.unreal} `:""}<b>${O.ahead.easy}</b> ${O.why(w)}`,better:K==="wait"&&(U||l.waitForCrowd)?void 0:K}}function P(l){p.update(l.id,f=>f.waitForCrowd=!0);const k=r.crowd?.marks;return{text:N(l).waitCrowdSet(k&&kn(k).day),buttons:[A(l)]}}const E=l=>ut(Ce(l),n(),{marks:r.crowd?.marks,plan:ra});function L(l){const k=s(l)?E(l):void 0;return!!k?.way.length&&k.level!=="hard"}function H(l){const k=E(l),f=k?.way[0]?.tie.others;if(k?.level==="easy"||Number(f)<Ct){l.waitForCrowd!==!0&&p.update(l.id,I=>I.waitForCrowd=!0);return}if(f===void 0||(l.waitForCrowd===!0&&p.update(l.id,I=>I.waitForCrowd=n()+Math.floor(h()*ia)),Number(l.waitForCrowd)>n()))return;const b=N(l);return{reply:{text:b.goodMoment(f),buttons:[[{text:b.b.buy,data:"buy",style:"primary"},{text:b.b.eye,data:"eye"}]]},told:I=>I.waitForCrowd=void 0}}return{eye:v,ahead:C,search:$,searched:T,waitForCrowd:P,betterMoment:H}}class rn{constructor(t,n,o=Date.now){this.burst=t,this.perMs=n,this.now=o}left=new Map;take(t){const n=this.now(),o=this.left.get(t)??{n:this.burst,at:n},s=Math.min(this.burst,o.n+Math.max(0,n-o.at)/this.perMs*this.burst),a=s>=1;if(this.left.set(t,{n:a?s-1:s,at:n}),this.left.size>5e3)for(const[r,i]of this.left)n-i.at>this.perMs&&this.left.delete(r);return a}}function da(e,{pickCoin:t}){const{bookTag:n,clock:o,coin:s,hasAccount:a,lang:r,miniAppUrl:i,mode:h,money:y,o:p,practising:A,pricesOf:N,ready:W,screen:S,store:v,toMenu:$,words:T}=e;function C(d,c){v.update(d,u=>u.lang=c)}function P(d,c){const{b:u,start:x}=T(d),M=h==="live"?S("?screen=create"):void 0;return{text:c??x(h==="practice"),...c===void 0&&i&&{picture:`${i}/hello-${r(d)}.jpg`},buttons:[[{text:u.tryIt,data:"practice:on",style:"primary"}],...M?[[{text:u.openReal,webApp:M}]]:[],[{text:u.otherLang,data:"lang"}]]}}function E(d,c){return C(d.id,c??(r(d)==="ko"?"en":"ko")),W(d)?k(d,T(d).languageSet):P(d)}function L(d){const c=v.update(d.id,R=>{R.practising=!0,R.practice??={..._s(o()),spent:{day:"",amount:0}}}),{b:u,practiceOn:x}=T(d),M=t(c,{purpose:"buy"}),j=h==="live"&&a(d)?[{text:u.practiceOff,data:"practice:off"}]:[];return{...M,text:x(c.practice.cash),buttons:[...M.buttons.slice(0,-1),[{text:u.menu,data:"menu"},...j]]}}function H(d){const c=v.update(d.id,u=>u.practising=!1);return a(c)?k(c,T(d).practiceOff):P(c)}function l(d){if(!A(d))return L(d);const c=v.update(d.id,u=>Object.assign(u.practice,Fn(u.practice,o())));return k(c,T(d).practiceToppedUp(c.practice.cash))}function k(d,c=""){const{b:u,menu:x}=T(d),M=A(d),j=S(""),R=h==="live"?S("?screen=create"):void 0;return{text:`${n(d,M)}${c?`${c}

`:""}${x}`,buttons:[[{text:u.buy,data:"buy",style:"primary"},{text:u.sell,data:"sell"}],[{text:u.balance,data:"bal"},{text:u.eye,data:"eye"}],[{text:u.add,data:"dep"},{text:u.out,data:"wd"}],[{text:u.alerts,data:"alerts"},{text:u.plans,data:"plans"}],...j?[[{text:u.wallet,webApp:j}]]:[],[{text:u.limits,data:"rules"},{text:u.help,data:"help"},{text:u.otherLang,data:"lang"}],...M&&!a(d)?R?[[{text:u.openReal,webApp:R}]]:[]:[[M?{text:u.practiceOff,data:"practice:off"}:{text:u.practiceOn,data:"practice:on"}]]]}}function f(d){const c=T(d);return{text:c.help+(p.understand?c.helpClaude:""),buttons:[$(d)]}}function b(d,c){const{b:u,secret:x}=T(d),M=S("");return{text:x(c,!0),wipe:x(c,!1),buttons:[...M?[[{text:u.wallet,webApp:M}]]:[],$(d)]}}function I(d,c,u){const x=T(d),M=[{text:x.b.tradeList,data:"tokens"}];switch(c){case"no-token":return{text:x.noToken(u),buttons:[M]};case"not-tradable":return{text:x.notTradable(u??""),buttons:[M]};case"cash-token":return{text:x.cashToken,buttons:[M]};case"no-amount":return{text:x.noAmount,buttons:[$(d)]};case"one-at-a-time":return{text:x.oneAtATime,buttons:[$(d)]};case"only-usdt":return{text:x.onlyUsdt,buttons:[$(d)]};case"time":return{text:x.onlyTimes,buttons:[[{text:x.b.newPlan,data:"pick:plan"}]]};case"alone":return{text:x.alone,buttons:[[{text:x.b.newAlert,data:"pick:alert"},{text:x.b.newPlan,data:"pick:plan"}]]};case"unclear":return{text:x.unclear,buttons:[$(d)]}}}async function U(d){const c=T(d),u=A(d);if(!u&&(await jn(6e3,p.refresh?.(d.id)),!d.syncedAt))return{text:c.balanceUnread,buttons:[[{text:c.b.again,data:"bal"}],$(d)]};const x=y(d,u),M=await N(x.positions.map(m=>m.symbol)),j=x.positions.map(m=>({p:m,value:M[m.symbol]===void 0?void 0:m.amount*M[m.symbol]})).sort((m,g)=>(g.value??0)-(m.value??0)),R=j.reduce((m,g)=>m+(g.value??0),x.cash),te=[c.cashLine(x.cash),...j.map(({p:m,value:g})=>c.holding(s(d,m.symbol),m.amount,g,g!==void 0&&m.cost>0?(g/m.cost-1)*100:void 0))],se=u?0:Math.round((o()-d.syncedAt)/6e4);return{text:n(d,u)+c.balance(R,te,se>2?se:void 0),buttons:[[{text:c.b.buy,data:"buy"},{text:c.b.sell,data:"sell"}],[{text:c.b.eye,data:"eye"}],$(d)]}}function Y(d){const c=T(d);if(A(d))return{text:n(d,!0)+c.depositPractice,buttons:[[{text:c.b.topUp,data:"practice:top",style:"primary"}],$(d)]};const u=d.account.depositAddress,x=S("?screen=deposit");return{text:c.deposit(u),buttons:[[{text:c.b.copyAddress,copy:u,style:"primary"}],...x?[[{text:c.b.openDeposit,webApp:x}]]:[],$(d)]}}function Z(d){const c=T(d),u=A(d),x=S(`?screen=withdraw${u?"&practice=1":""}`);return{text:n(d,u)+(u?c.withdrawPractice:c.withdraw),buttons:[...x?[[{text:c.b.openSend,webApp:x,style:"primary"}]]:[],$(d)]}}function w(d){const c=T(d),u={...xt,...d.rules},x=(M,j)=>M===null?c.offWord:`${j}${M}%`;return{text:c.rules({trade:c.limit(u.maxPerTrade),day:c.limit(u.maxPerDay),fall:x(u.stopLossPct,"−"),rise:x(u.takeProfitPct,"+")}),buttons:[[{text:c.b.perTrade,data:"rule:maxPerTrade"},{text:c.b.perDay,data:"rule:maxPerDay"}],[{text:c.b.fall,data:"rule:stopLossPct"},{text:c.b.rise,data:"rule:takeProfitPct"}],$(d)]}}function O(d,c){const u=T(d);if(!Object.hasOwn(dt,c))return{text:u.oldButton,buttons:[$(d)]};const x=dt[c],M=c==="maxPerTrade"||c==="maxPerDay",j=se=>M?String(se):`${c==="stopLossPct"?"−":"+"}${se}%`,R={...xt,...d.rules}[c],te=(se,m)=>({text:se===R?`✓ ${m}`:m,data:`set:${c}:${se??"off"}`});return{text:u.ruleAsk[c],buttons:[x.map(se=>te(se,j(se))),[te(null,M?u.b.noLimit:u.b.off)],[{text:u.b.back,data:"rules"}]]}}function K(d,c,u){return!Object.hasOwn(dt,c)||u!==null&&!(u>0&&u<=1e6)?!1:(v.update(d.id,x=>{x.rules[c]=u;for(const M of[...x.positions,...x.practice?.positions??[]])c==="stopLossPct"&&(M.alerted=!1),c==="takeProfitPct"&&(M.cheered=!1)}),!0)}function V(d){const{b:c,forgetAsk:u}=T(d);return{text:u,buttons:[[{text:c.forget,data:"forget:yes",style:"danger"}],[{text:c.keep,data:"menu"}]]}}function ae(d){const{forgotten:c}=T(d);return v.remove(d.id),{text:c}}function J(d){return a(d)?(v.dropOrders(d.id),v.update(d.id,c=>{qn(c),c.plans=c.plans?.filter(u=>u.practice)}),[{text:T(d).notWatching}]):[]}return{setLang:C,welcome:P,changeLang:E,startPractice:L,leavePractice:H,addPretendMoney:l,menu:k,help:f,secretSeen:b,unknown:I,balance:U,deposit:Y,withdraw:Z,rules:w,ruleChoices:O,setRule:K,askForget:V,forget:ae,stopWatching:J}}const la=2*6e4;function ua(e,{done:t,overLimit:n,sameAgain:o},s){const{chain:a,clock:r,coin:i,hasAccount:h,screen:y,sealer:p,store:A,words:N}=e;function W(L,{viewKeys:H,...l},k=!1){const f=A.user(L).account,b={...l,sealedViewKeys:p.seal(JSON.stringify(H)),createdAt:r()};if(f?.payAddress===b.payAddress)return p.fits(f.sealedViewKeys)||A.update(L,()=>f.sealedViewKeys=b.sealedViewKeys),{known:!0};if(f&&!k)return{other:f.payAddress};A.dropOrders(L);const I=A.update(L,w=>{qn(w),w.account=b,w.practising=!1}),U=N(I),Y=[{text:U.b.add,data:"dep"},{text:U.b.menu,data:"menu"}];if(f)return{say:[{text:U.accountChanged,buttons:[Y]}]};const Z=y("?screen=backup");return{say:[{text:U.accountOpen,buttons:[...Z?[[{text:U.b.words,webApp:Z,style:"primary"}]]:[],Y]}]}}function S(L,H){const l=A.user(L);return h(l)&&Oo(l.account.payAddress)===H}const v=({id:L},{ago:H,...l})=>({...l,order:L,at:r()-H}),$=({side:L,symbol:H},{paid:l,got:k})=>L==="buy"?l?.symbol===ne&&k?.symbol===H:l?.symbol===H&&k?.symbol===ne;function T(L,H,l){const k=A.order(H);if(!k||k.userId!==L||k.practice||!$(k,l))return"order-closed";const f=A.user(L),b=f.going?.find(Y=>Y.order===H);if(b?.state==="handed"&&b.id===l.id)return;const I=Y=>A.updateOrder(H,Z=>Z.status=Y);if(k.status==="pending"&&r()-Math.min(l.ago,la)>k.expiresAt&&I("expired"),k.status!=="pending")return k.status==="expired"?"order-old":b&&b.state!=="failed"&&b.state!=="lost"?"order-taken":"order-closed";const U=k.side==="buy"?n(f,Number(k.sellAmount),!1):void 0;return U?(I("cancelled"),{refused:{text:U+N(f).noOrder,buttons:[[{text:N(f).b.limits,data:"rules"}],e.toMenu(f)]}}):s.hear(f,{...v(k,l),state:"handed"})?void 0:"order-taken"}function C(L,H,l){const k=A.user(L);k.going?.find(f=>f.id===l)?.order===H&&s.drop(k,l)&&A.updateOrder(H,f=>f.status="pending")}function P(L,H,{reason:l="",arrived:k=!0,...f}){const b=A.order(H),I=A.user(L);if(!b||!I.going?.some(ae=>ae.id===f.id&&ae.order===H))return[];const U=N(I),Y=i(I,b.symbol),Z=!je(Ce(I)),w=v(b,f),O=s.hear(I,w);if(!O)return[];const K=O==="handed",V=K?{replaces:H}:{};switch(f.state){case"unknown":return[{text:U.unknownOutcome(Y,k),...V}];case"failed":return[{text:U.failed(l),buttons:[[{text:U.b.again,data:o(I,b),style:"primary"}],[{text:U.b.balance,data:"bal"},{text:U.b.menu,data:"menu"}]],...V}];case"done":return[{...t(I,b.side,b.symbol,w.paid.amount,w.got.amount,{first:Z,hash:f.hash}),...V}];default:return K?[{text:U.sent(Y,b.side),...V}]:[]}}function E(L,{ago:H,...l}){const k=A.user(L),f=[l.paid,l.got].every(b=>!b||a.tokens.some(I=>I.symbol===b.symbol));h(k)&&f&&(l.paid||l.got)&&s.hear(k,{...l,at:r()-H})}return{isWatched:S,onAccount:W,takeOrder:T,giveBack:C,onOrder:P,onStep:E}}const ha=6*36e5,pa=20,cn=20,ma=10;function ba(e,{buyCard:t,isOnItsWay:n,makeBuy:o},s){const{bookTag:a,clock:r,coin:i,hasAccount:h,lang:y,markOf:p,money:A,practising:N,priceOf:W,pricesOf:S,ready:v,screen:$,store:T,tokenOf:C,toMenu:P,words:E,zone:L}=e,H=(m,g,D)=>({userId:m.id,reply:g,told:()=>void(T.has(m.id)&&T.update(m.id,D))});async function l(){const m=[],g=r(),D=T.users().filter(_=>!_.blocked&&v(_)),B=_=>(_.plans??[]).filter(re=>re.nextAt<=g),q=_=>[...h(_)?[!1]:[],...N(_)?[!0]:[]],Q=new Set(D.flatMap(_=>[...q(_).flatMap(re=>A(_,re).positions.map(ge=>ge.symbol)),...(_.alerts??[]).map(re=>re.symbol),...B(_).map(re=>re.symbol)])),ee=await S([...Q]);for(const _ of D){const re=(ie,ue)=>m.push(H(_,ie,ue)),ge=(ie,ue,ce,fe)=>he=>{const Ke=(ie?he.practice:he)?.positions.find(po=>po.symbol===ue);Ke&&(Ke[ce==="stop"?"alerted":"cheered"]=fe)};for(const ie of q(_)){const{positions:ue}=A(_,ie);for(const{symbol:ce,line:fe}of ws(_.rules,ue,he=>ee[he]))T.update(_.id,ge(ie,ce,fe,!1));for(const ce of ys(_.rules,ue,fe=>ee[fe]))re(f(_,ce,ie),ge(ie,ce.symbol,ce.line,!0))}for(const{alert:ie,price:ue}of fs(_.alerts??[],ce=>ee[ce]))ie.hit===void 0&&T.update(_.id,()=>ie.hit=ue),re(K(_,ie,ue),ce=>ce.alerts=ce.alerts?.filter(fe=>fe.id!==ie.id));for(const ie of B(_)){const ue=ce=>fe=>{const he=fe.plans?.find(Ke=>Ke.id===ie.id);he&&Object.assign(he,{nextAt:vt(he,L(fe),g)},ce&&{askedAt:g})};(ie.practice?N(_):h(_))?g-ie.nextAt>ha?re(M(_,ie),ue(!1)):re(j(_,ie,ee[ie.symbol]),ue(!0)):T.update(_.id,ue(!1))}}return m}function k(){return T.users().filter(g=>!g.blocked&&g.waitForCrowd&&h(g)).flatMap(g=>{const D=s(g);return D?[H(g,D.reply,D.told)]:[]})}function f(m,g,D){const B=E(m),q=i(m,g.symbol),Q=g.line==="stop"?m.rules.stopLossPct:m.rules.takeProfitPct,ee=(_,re)=>{const ge=$(`?sell=${encodeURIComponent(g.symbol)}&share=${re}${D?"&practice=1":""}`);return ge?{text:_,webApp:ge}:{text:_,data:`sell:f:${g.symbol}:${re}:${p(D)}`}};return{text:a(m,D)+(g.line==="stop"?B.stop:B.profit)(q,g.changePct,g.cost,g.value,Q),buttons:[[ee(B.b.sellAll,100),ee(B.b.sellHalf,50)],[{text:B.b.keep,data:`keep:${g.symbol}`}]]}}function b(m){const g=E(m),D=m.alerts??[];return{text:g.alerts(D.map((B,q)=>`${q+1}. ${g.alertLine(i(m,B.symbol),B.when,B.price)}`)),buttons:[...Tt(D.map((B,q)=>({text:`✕ ${q+1}`,data:`alert:del:${B.id}`})),5),[{text:g.b.newAlert,data:"pick:alert"}],P(m)]}}async function I(m,g){const D=E(m),B=await W(g.symbol),q=i(m,g.symbol);if(B===void 0)return{text:D.noPrice(q),buttons:[[{text:D.b.again,data:`alert:c:${g.symbol}`}],P(m)]};const Q=ee=>({text:`${ee>0?"+":"−"}${Math.abs(ee)}%`,data:`alert:p:${g.symbol}:${ee}`});return{text:D.pickAlertLine(q,B),buttons:[[-20,-10,-5].map(Q),[5,10,20].map(Q),[{text:D.b.back,data:"pick:alert"}]],asks:{purpose:"alert",token:g}}}function U({price:m,pct:g,when:D,move:B},q){const Q=D==="below"?-1:1;return m===void 0?q*(1+Q*g/100):B&&m<q/2?q+Q*m:m}const Y=(m,g)=>m>g*cn||m<g/cn;async function Z(m,g,D=!1){const B=E(m),{token:q}=g,Q=i(m,q.symbol);if((m.alerts??[]).length>=pa)return{text:B.tooManyAlerts,buttons:[[{text:B.b.alerts,data:"alerts"}]]};const ee=await W(q.symbol);if(ee===void 0)return{text:B.noPrice(Q),buttons:[[{text:B.b.again,data:`alert:c:${q.symbol}`}],P(m)]};const _=U(g,ee);if(!(_>0))return{text:B.noAmount,buttons:[P(m)]};const re=g.when??(_>=ee?"above":"below");if(re==="above"?ee>=_:ee<=_)return{text:B.alertPassed(Q,ee),buttons:O(m,q.symbol)};if(!D&&Y(_,ee))return{text:B.alertFar(Q,_,ee),buttons:[[{text:B.b.yes,data:`alert:x:${q.symbol}:${_}`,style:"primary"},{text:B.b.no,data:`alert:c:${q.symbol}`}]]};const ge=g.price===void 0?.005:1e-9,ie=m.alerts?.find(ce=>ce.symbol===q.symbol&&ce.when===re&&Math.abs(ce.price/_-1)<ge),ue=ie??{id:tn(),symbol:q.symbol,when:re,price:_,from:ee,setAt:r()};return ie||T.update(m.id,ce=>ce.alerts=[...ce.alerts??[],ue]),{text:B.alertSet(B.alertLine(Q,re,ue.price),ee,(ue.price/ee-1)*100)+(g.odd?B.oddWords(g.odd):""),buttons:[[{text:B.b.alerts,data:"alerts"},{text:B.b.menu,data:"menu"}]]}}async function w(m,g){const D=await W(g.token.symbol);if(g.side==="buy"&&D!==void 0&&g.price!==void 0&&!g.when&&Y(g.price,D))return{guess:{kind:"buy",token:g.token,spend:String(g.price)}};const B=await Z(m,g);return{...B,text:`${E(m).notAlone}

${B.text}`}}function O(m,g){const{b:D}=E(m),B=[m,m.practice].some(q=>q?.positions.some(Q=>Q.symbol===g));return[[{text:D.buy,data:`buy:c:${g}`},...B?[{text:D.sell,data:`sell:c:${g}`}]:[]]]}function K(m,g,D){return{text:E(m).alertHit(i(m,g.symbol),g.price,D,(D/g.from-1)*100),buttons:O(m,g.symbol)}}function V(m){const g=E(m),D=m.plans??[];return{text:g.plans(D.map((B,q)=>`${q+1}. ${g.planLine(i(m,B.symbol),B.amount,g.when(B))}${B.practice?" 🧪":""}`)),buttons:[...Tt(D.map((B,q)=>({text:`✕ ${q+1}`,data:`plan:del:${B.id}`})),5),[{text:g.b.newPlan,data:"pick:plan"}],P(m)]}}function ae(m,g,D,B,q){return D?B?u(m,g,Number(D),B,q):c(m,g,D,q):J(m,g,B,q)}function J(m,g,D,B){const q=E(m),Q=At.filter(ee=>ee<=(m.rules.maxPerTrade??1/0));return{text:a(m,B)+q.pickPlanAmount(i(m,g.symbol)),buttons:[Q.map(ee=>({text:`${ee} ${ne}`,data:Re(g.symbol,ee,D,p(B))})),[{text:q.b.back,data:"pick:plan"}]],asks:{purpose:"plan",token:g,...D&&{time:D}}}}function d(m,g){const D=new Date(`${Ge(L(m),r())}T00:00:00Z`);return{every:g,hour:9,minute:0,...g==="week"?{weekday:D.getUTCDay()}:g==="month"?{monthday:Math.min(28,D.getUTCDate())}:{}}}function c(m,g,D,B){const q=E(m),Q=ee=>{const _=d(m,ee),re=q.when(_);return[{text:re[0].toUpperCase()+re.slice(1),data:Re(g.symbol,D,_,p(B))}]};return{text:a(m,B)+q.pickPlanEvery(i(m,g.symbol),Number(D)),buttons:[Q("day"),Q("week"),Q("month"),[{text:q.b.back,data:Re(g.symbol,void 0,void 0,p(B))}]],asks:{purpose:"plan",token:g,spend:D}}}function u(m,g,D,B,q){const Q=E(m);if(!(D>0))return{text:Q.noAmount,buttons:[P(m)]};const{every:ee,hour:_,minute:re,weekday:ge,monthday:ie}=B,ue=(m.plans??[]).find(he=>he.symbol===g.symbol&&he.amount===D&&he.every===ee&&he.hour===_&&he.minute===re&&he.weekday===ge&&he.monthday===ie&&he.practice===!0===q);if(ue)return x(m,ue);if((m.plans??[]).length>=ma)return{text:Q.tooManyPlans,buttons:[[{text:Q.b.plans,data:"plans"}]]};if(m.rules.maxPerTrade!==null&&D>m.rules.maxPerTrade)return{text:Q.overTrade(m.rules.maxPerTrade,D),buttons:[[{text:Q.b.limits,data:"rules"}]]};const ce=vt(B,L(m),r()),fe={id:tn(),symbol:g.symbol,amount:D,every:ee,hour:_,minute:re,weekday:ge,monthday:ie,nextAt:ce,...q?{practice:q}:{}};return T.update(m.id,he=>he.plans=[...he.plans??[],fe]),x(m,fe)}function x(m,g){const D=E(m);return{text:a(m,g.practice===!0)+D.planSet(D.planLine(i(m,g.symbol),g.amount,D.when(g)),Qe(g.nextAt,L(m),y(m)),L(m)),buttons:[[{text:D.b.plans,data:"plans"},{text:D.b.menu,data:"menu"}]]}}function M(m,g){const D=E(m);return{text:a(m,g.practice===!0)+D.planMissed(D.planLine(i(m,g.symbol),g.amount,D.when(g)),Qe(g.nextAt,L(m),y(m))),buttons:[[{text:D.b.plans,data:"plans"}]]}}function j(m,g,D){const B=E(m),q=g.practice===!0,Q=$(`?plan=${g.id}${q?"&practice=1":""}`);return{text:a(m,q)+B.planDue(i(m,g.symbol),g.amount,B.when(g),D),buttons:[[Q?{text:B.b.approveOnPhone,webApp:Q,style:"success"}:{text:B.b.buy,data:`plan:go:${g.id}`,style:"success"}],[{text:B.b.skip,data:`plan:skip:${g.id}`},{text:B.b.stopPlan,data:`plan:del:${g.id}:x`}]]}}async function R(m,g){const D=E(m),B=m.plans?.find(_=>_.id===g),q=C(B?.symbol);if(!B||!q||!(B.practice?m.practice:h(m)))return{reply:{text:D.oldButton}};const Q=B.order===void 0?void 0:T.order(B.order);if(Q&&Q.createdAt>=(B.askedAt??0)){if(Q.status==="pending"&&r()<=Q.expiresAt)return{order:Q,reply:t(m,Q)};if(n(Q))return{reply:{text:D.planGoing,buttons:[P(m)]}};const _={text:D.b.onceMore,data:`buy:a:${B.symbol}:${B.amount}:${p(B.practice===!0)}`};if(Q.status==="filled")return{reply:{text:a(m,B.practice===!0)+D.planDone(Qe(Q.createdAt,L(m),y(m))),buttons:[[_],P(m)]}}}const ee=await o(m,q,B.amount,B.practice===!0);return ee.order&&T.update(m.id,()=>B.order=ee.order.id),ee}const te=new Map;function se(m,g=""){const D=`${m.id}:${g}`,B=te.get(D)??R(m,g).finally(()=>te.delete(D));return te.set(D,B),B}return{tick:l,moments:k,alerts:b,pickAlertLine:I,setAlert:Z,instead:w,plans:V,planNext:ae,offerPlan:se}}const dn=10*6e4,ln=864e5;class fa{desk;choose;menus;orders;look;standing;phone;chain;asked=new Map;helper;constructor(t){this.desk=sa(t),this.helper={one:new rn(15,ln,this.desk.clock),all:new rn(500,ln,this.desk.clock)},this.choose=ea(this.desk),this.menus=da(this.desk,this.choose),this.look=ca(this.desk),this.orders=Zs(this.desk,this.look.ahead),this.standing=ba(this.desk,this.orders,this.look.betterMoment);const n=Rs(this.desk);this.phone=ua(this.desk,this.orders,n),this.chain=Ys(this.desk,this.orders,n)}hasAccount=t=>this.desk.hasAccount(t);practising=t=>this.desk.practising(t);see(t,n){const o=this.desk.store.user(t);o.lang&&!o.blocked||this.desk.store.update(t,s=>{s.lang??=us(n),s.blocked=void 0})}setZone(t,n){const o=this.desk.store.user(t);n.length>60||o.tz===n||!ms(n)||this.desk.store.update(t,s=>{s.tz=n;for(const a of s.plans??[])a.nextAt=vt(a,n,this.desk.clock())})}setLang(t,n){this.menus.setLang(t,n)}async onStart(t,n=""){const o=this.desk.store.user(t);return this.asking(o,[n==="practice"&&!this.desk.practising(o)?this.menus.startPractice(o):this.home(o)])}async onText(t,n){const o=this.desk.store.user(t),s=Ro(n);if(s)return this.asking(o,[this.menus.secretSeen(o,s)]);const a=ls(this.desk.chain,n,this.questionTo(o));return this.asking(o,await this.askHelper(o,n,a)??await this.answer(o,n,a))}home=t=>this.desk.ready(t)?this.menus.menu(t):this.menus.welcome(t);asking(t,n){const o=n.at(-1)?.asks;this.asked.delete(t.id),o&&this.asked.set(t.id,{question:o,at:this.desk.clock(),practice:this.desk.practising(t)});for(const[s,{at:a}]of this.asked){if(this.desk.clock()-a<=dn)break;this.asked.delete(s)}return n}questionTo(t){const n=this.asked.get(t.id);return n&&this.desk.clock()-n.at<=dn&&n.practice===this.desk.practising(t)?n.question:void 0}async askHelper(t,n,{kind:o,...s}){const{understand:a}=this.desk.o;if(!(o==="unknown"&&"reason"in s&&(s.reason==="unclear"||s.reason==="no-token"))||!a||!this.desk.ready(t)||!this.helper.one.take(t.id)||!this.helper.all.take("all"))return;const i=await a(n).catch(()=>null);if(i)return i.kind==="buy"||i.kind==="sell"?[this.choose.confirm(t,i,[],!0)]:this.answer(t,n,i)}async answer(t,n,o){const s=this.desk.words(t);switch(o.kind){case"menu":return[this.home(t)];case"thanks":return[{text:s.thanks}];case"help":return[this.menus.help(t)];case"tokens":return[this.choose.list(t)];case"practice":return[this.menus.startPractice(t)];case"forget":return[this.menus.askForget(t)];case"language":return[this.menus.changeLang(t,/한국어|한글|korean/i.test(n)?"ko":/english|영어/i.test(n)?"en":void 0)]}if(!this.desk.ready(t))return[this.menus.welcome(t,s.noAccount)];switch(o.kind){case"buy":case"sell":case"plan":return[await this.next(t,{...o,purpose:o.kind})];case"pick":return[await this.next(t,o)];case"unsure":return[this.choose.confirm(t,o.guess,o.odd)];case"alert":return[await this.standing.setAlert(t,o)];case"when":{const a=await this.standing.instead(t,o);return["guess"in a?this.choose.confirm(t,a.guess,o.odd??[]):a]}case"cancel":return this.orders.cancelOpen(t,o.token?.symbol);case"leave":return[this.desk.practising(t)&&this.desk.mode==="live"?this.menus.leavePractice(t):this.menus.menu(t)];case"balance":return[await this.menus.balance(t)];case"eye":return[this.look.eye(t)];case"deposit":return[this.menus.deposit(t)];case"withdraw":return[this.menus.withdraw(t)];case"rules":return[this.menus.rules(t)];case"alerts":return[this.standing.alerts(t)];case"plans":return[this.standing.plans(t)];case"unknown":return[this.menus.unknown(t,o.reason,o.word)]}}async next(t,n,o=this.desk.practising(t)){const{purpose:s,token:a,spend:r,fraction:i}=n;switch(s){case"buy":return a?r?(await this.orders.makeBuy(t,a,Number(r),o)).reply:this.choose.pickAmount(t,a):this.choose.pickCoin(t,{...n,purpose:s});case"sell":{const h=this.desk.money(t,o).positions,y=a??(i&&h.length===1?this.desk.tokenOf(h[0].symbol):void 0);return y?i?(await this.orders.makeSell(t,y,i,o)).reply:this.choose.pickShare(t,y):this.choose.pickHolding(t,i)}case"alert":return a?this.standing.pickAlertLine(t,a):this.choose.pickCoin(t,{...n,purpose:s});case"plan":return a?this.standing.planNext(t,a,r,n.time,o):this.choose.pickCoin(t,{...n,purpose:s})}}async onButton(t,n){const o=this.desk.store.user(t),s=n.startsWith(Ne),a=await this.press(o,s?n.slice(Ne.length):n);return this.asking(o,[{...a,...!s&&{edit:!0}}])}async press(t,n){const o=this.desk.words(t),[s,a,r,i,h,y]=n.split(":");switch(s){case"menu":return this.desk.ready(t)?this.menus.menu(t):this.menus.welcome(t);case"lang":return this.menus.changeLang(t,a==="ko"||a==="en"?a:void 0);case"practice":return a==="off"?this.menus.leavePractice(t):a==="top"?this.menus.addPretendMoney(t):this.menus.startPractice(t);case"help":return this.menus.help(t);case"tokens":return this.choose.list(t);case"forget":return a==="yes"?this.menus.forget(t):this.menus.askForget(t)}if(!this.desk.ready(t))return this.menus.welcome(t,o.noAccount);const p=this.desk.tokenOf(r),A=Number(i)>0?i:void 0,N=W=>W==="p"&&t.practice?!0:W==="r"&&this.desk.hasAccount(t)?!1:void 0;switch(s){case"bal":return this.menus.balance(t);case"eye":return this.look.eye(t);case"wait":return this.waitForCrowd(t.id,a);case"search":return this.look.searched(t);case"dep":return this.menus.deposit(t);case"wd":return this.menus.withdraw(t);case"pick":if(a==="buy"||a==="alert"||a==="plan")return this.choose.pickCoin(t,{purpose:a,shelf:r,spend:A,time:on(h)});break;case"buy":{const W=N(h);if(!a||a==="c"&&p)return this.next(t,{purpose:"buy",token:p});if(a==="a"&&p&&A&&W!==void 0)return this.next(t,{purpose:"buy",token:p,spend:A},W);break}case"sell":{const W=N(h);if(!a||a==="c"&&p)return this.next(t,{purpose:"sell",token:p});if(a==="f"&&p&&Number(A)<=100&&W!==void 0)return this.next(t,{purpose:"sell",token:p,fraction:Number(A)/100},W);break}case"drop":return{text:o.cancelled,buttons:[[{text:o.b.menu,data:"menu"}]]};case"keep":{const W=this.desk.tokenOf(a);if(W)return{text:o.kept(this.desk.coin(t,W.symbol)),buttons:[this.desk.toMenu(t)]};break}case"alerts":return this.standing.alerts(t);case"alert":if(a==="c"&&p)return this.next(t,{purpose:"alert",token:p});if(a==="p"&&p&&Number(i))return this.standing.setAlert(t,{token:p,pct:Math.abs(Number(i)),when:Number(i)>0?"above":"below"});if(a==="x"&&p&&A)return this.standing.setAlert(t,{token:p,price:Number(A)},!0);if(a==="del")return this.desk.store.update(t.id,W=>W.alerts=W.alerts?.filter(S=>S.id!==r)),this.standing.alerts(t);break;case"plans":return this.standing.plans(t);case"plan":if(a==="s"&&p){const W=N(y);if(W!==void 0)return this.next(t,{purpose:"plan",token:p,spend:A,time:on(h)},W)}if(a==="go")return(await this.standing.offerPlan(t,r)).reply;if(a==="skip")return{text:o.planSkipped,buttons:[this.desk.toMenu(t)]};if(a==="del")return this.desk.store.update(t.id,W=>W.plans=W.plans?.filter(S=>S.id!==r)),i?{text:o.planStopped,buttons:[this.desk.toMenu(t)]}:this.standing.plans(t);break;case"rules":return this.menus.rules(t);case"rule":return this.menus.ruleChoices(t,a);case"set":if(this.menus.setRule(t,a,r==="off"?null:Number(r)))return{...this.menus.rules(t),text:o.ruleSet+this.menus.rules(t).text};break;case"ok":return(await this.orders.approvePractice(t.id,a)).reply;case"no":return this.orders.cancel(t,a);case"less":return(await this.orders.sellLess(t,a)).reply}return{text:o.oldButton,buttons:[[{text:o.b.menu,data:"menu"}]]}}practice(t,n){const o=this.desk.store.user(t);n==="off"?this.menus.leavePractice(o):n==="top"?this.menus.addPretendMoney(o):this.menus.startPractice(o)}async offer(t,n){const o=this.desk.store.user(t);return(n.practice===!0?!o.practice:!this.desk.hasAccount(o))?{reply:{text:this.desk.words(o).noAccount}}:n.plan?this.standing.offerPlan(o,n.plan):n.less?this.orders.sellLess(o,n.less):this.orders.offerSale(o,n)}waitForCrowd(t,n){const o=this.desk.store.user(t);return n&&this.orders.cancel(o,n),this.look.waitForCrowd(o)}stopWatching=t=>this.menus.stopWatching(this.desk.store.user(t));setRule=(t,n,o)=>this.menus.setRule(t,n,o);openOrder=(t,n)=>this.orders.openOrder(t,n);approvePractice=(t,n)=>this.orders.approvePractice(t,n);overLimit(t,n,o){const s=this.desk.store.user(t);return o?s.practice&&this.orders.overLimit(s,n,!0):this.orders.overLimit(s,n,!1)}practiceTrade=(t,n,o,s)=>this.orders.practiceTrade(t,n,o,s);practiceSend=(t,n,o,s)=>this.orders.practiceSend(t,n,o,s);onAccount=(t,n,o)=>this.phone.onAccount(t,n,o);isWatched=(t,n)=>this.phone.isWatched(t,n);takeOrder=(t,n,o)=>this.phone.takeOrder(t,n,o);giveBack=(t,n,o)=>this.phone.giveBack(t,n,o);onOrder=(t,n,o)=>this.phone.onOrder(t,n,o);onStep=(t,n)=>this.phone.onStep(t,n);search=t=>this.look.search(this.desk.store.user(t));marks=()=>this.desk.o.crowd?.marks??[];onBalances=(t,n,o)=>this.chain.onBalances(t,n,o);onDepositWaiting=(t,n)=>this.chain.onDepositWaiting(t,n);tick=()=>this.standing.tick();moments=()=>this.standing.moments();totals(){const t=this.desk.store.users();return{accounts:t.filter(this.desk.hasAccount).length,trades:this.desk.store.counted("trades"),practising:t.filter(n=>n.practice).length,practiceTrades:this.desk.store.counted("practiceTrades")}}}const un=5*6e4,hn=1.5,pn=(e,t)=>e>t*hn||t>e*hn;class ya{constructor(t,n=(a,r)=>fetch(a,r),o=2e4,s=Date.now){this.chain=t,this.fetchFn=n,this.maxAgeMs=o,this.now=s}cache=new Map;doubted=new Map;readAt=-1/0;troubledSince;reading;async prices(t){return Object.fromEntries(Object.entries(await this.market(t)).map(([n,o])=>[n,o.price]))}async market(t){t.length&&this.readAt<this.now()-this.maxAgeMs&&await(this.reading??=this.readAll().finally(()=>this.reading=void 0));const n={};for(const o of t){const s=this.cache.get(o);s&&s.at>=this.now()-un&&(n[o]={price:s.price,day:s.day})}return n}async readAll(){const t=Array.from({length:Math.ceil(this.chain.tokens.length/30)},(o,s)=>this.chain.tokens.slice(s*30,s*30+30));(await Promise.all(t.map(o=>this.read(o).catch(()=>!1)))).every(Boolean)?(this.readAt=this.now(),this.troubledSince=void 0):this.troubledSince??=this.now()}async read(t){const n=await gn(8e3,async s=>{const a=await this.fetchFn(`https://api.dexscreener.com/tokens/v1/bsc/${t.map(r=>r.address).join(",")}`,{signal:s});return a.ok?await a.json():void 0});if(!n)return!1;const o=new Map;for(const s of n){const a=s.baseToken.address.toLowerCase(),r=Number(s.priceUsd),i=s.liquidity?.usd??0;r>0&&i>=(o.get(a)?.liquidity??0)&&o.set(a,{price:r,liquidity:i,day:s.priceChange?.h24})}for(const s of t){const a=o.get(s.address.toLowerCase());a&&this.believes(s.symbol,a.price)&&this.cache.set(s.symbol,{price:a.price,day:a.day,at:this.now()})}return!0}believes(t,n){const o=this.cache.get(t),s=this.doubted.get(t);return o!==void 0&&o.at>=this.now()-un&&pn(n,o.price)&&(s===void 0||pn(n,s))?(this.doubted.set(t,n),!1):(this.doubted.delete(t),!0)}}const wa={USDT:1,USDC:1,USD1:1,USDe:1,WBNB:880,ETH:3900,XAN:.031,XAUM:4180,LINK:21.4,UNI:9.8,AAVE:265,WLFI:.19,PEPE:94e-7,FLOKI:71e-6,BABYDOGE:12e-10,CHEEMS:11e-7,$BANANA:.0062,MUBARAK:.027,TUT:.019,BROCCOLI:.024,哈基米:.0432,龙虾:.0118,币安人生:.152,QQQB:612,SPCXB:418,SPYB:688,CRCLB:121,MUB:141,TSLAB:402,NVDAB:188,SNDKB:96,MSTRB:334,GMEB:27.6,AAPLB:266,BNCB:14.2};class ga{table;constructor(t=wa){this.table={...t}}set(t,n){this.table[t]=n}async prices(t){const n={};for(const o of t)this.table[o]!==void 0&&(n[o]=this.table[o]);return n}}const ka={success:"go",primary:"next",danger:"alarm",plain:""},$a=/(<\/?[bi]>|<code>[\s\S]*?<\/code>|<blockquote>[\s\S]*?<\/blockquote>)/,mn=e=>e.replace(/^<\w+>|<\/\w+>$/g,""),Fe=(e,t)=>e.replace(/&(?!(?:amp|lt|gt|#\d+);)/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/%(?=\p{L})/gu,"%⁠").replace(/█+/g,n=>rt(t,n.length*.62)),va=(e,t)=>`<div class="paper s draw">${e.split(`
`).map(n=>n.split(/ {2,}/)).map(([n,...o])=>ye(Fe(n,t),Fe(o.join(" "),t))).join("")}</div>`;function Vn(e,t,n=!1){let o="",s="";const a=()=>{s.trim()&&(o+=`<span class="t">${s.replace(/^\n+|\n+$/g,"")}</span>`),s=""};for(const r of e.split($a))if(r.startsWith("<blockquote>"))a(),o+=va(mn(r),t);else if(r.startsWith("<code>")){const i=mn(r);s+=n?`<button type="button" class="say" data-say="${F(Co(i))}">${Fe(i,t)}</button>`:`<code>${Fe(i,t)}</code>`}else s+=/^<\/?[bi]>$/.test(r)?r:Fe(r,t);return a(),o}const xa={title:"AnomaEASY: everyone sees the trade, no one sees you",about:"A Telegram bot for private trading on BNB Chain. The public record shows what was traded, never who did it. Try the real bot on this page with pretend money.",otherLang:"한국어",langLabel:"Change language",menu:"Menu",nav:{seen:"What others see",how:"How it works",limits:"What it cannot hide"},source:"Source code",wallet:{have:"Your wallet is in this browser.",open:"Open it"},paper:{cap:"BNB Chain public record",anyone:"anyone can read",time:"Time",paid:"Paid",got:"Got",trader:"Trader",hidden:"hidden"},eyes:{mine:"You see",others:"Others see"},key:{mine:"Yours",naked:"Exposed",glass:"Hidden"},film:{name:"The film about AnomaEASY",close:"Close",subtitles:{en:"English",ko:"Korean"}},hero:{one:"Everyone sees the trade.",two:["No one sees ","you","."],sub:"A Telegram bot that buys and sells memecoins, stocks and coins on BNB Chain. Other bots leave your wallet address on every trade. This one covers it.",telegram:"Open in Telegram",app:"Open the app",film:"Watch the film",length:"2:16",soon:"The bot’s server is not switched on yet. Its real code already runs in the chat on this page, and the app works on its own.",out:"This is all that gets out",outYours:"You just traded. With real money, this is all that would get out",outNote:"An ordinary bot writes your wallet address where this one covers it.",example:"example",now:"just now",own:"Your chat and balance: not on the public record",shut:"This is how much of it a stranger sees",real:"This is the bot’s real code, running inside this page."},chat:{label:"Try the bot",prices:{none:"pretend money",live:"live prices, pretend money",made:"example prices, pretend money"},madeUp:"The price source does not answer right now, so this page uses example prices.",again:"Start over",placeholder:"Type to the bot",send:"Send",typing:"The bot is typing",failed:"Something went wrong here. Please try that again.",first:["buy 10 PEPE","buy 25 Tesla","alert BNB +5%"],traded:["stranger","balance"],fallen:["stranger","buy 5 BNB every day at 9","limits"],fall:(e,t)=>`Make ${e} fall ${t}%`,fell:(e,t)=>`You made ${e} fall ${t}%, on this page only`},look:{head:"Now look yourself up",sub:"Anyone can search any address on BNB Chain. No login, no permission, and you never find out who did.",example:"This is an example. Make a trade in the chat above, and your own will be here.",yours:"These are the practice trades you just made above. With real money it would look like this.",address:"example address",ordinary:"With an ordinary trading bot",here:"With AnomaEASY",in:"Money in",bought:"Trades",holds:"Holds now",result:"Winning or losing",into:e=>`${e} USDT into AnomaPay`,came:e=>`${e} USDT`,ordinaryNote:"Whoever finds this address sees all of it, forever, and can copy each trade as it happens.",hereNote:"They see that money went into AnomaPay. The trail ends there.",copy:'Copying is automatic by now. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode’s public guide</a> builds a BNB Chain bot that repeats the purchases of any wallet you point it at.'},hide:{head:"How well hidden?<br>The bot tells you.",sub:"Hiding is not yes or no. If you put money in and trade a minute later, a stranger can guess that it was you. Wait, and others trade in the meantime.",put:"I put in 100 USDT and trade",later:"later",amounts:["10 USDT","All of it"],waits:["1 minute","10 minutes","1 hour","6 hours","1 day","3 days","1 week"],wait:"How long you wait",amount:"How much you trade",ask:"Could a stranger tell that it was me?",dots:(e,t,n)=>e==="0"?"Nobody else leaves a hidden record in that time.":t===0?"Other people leave about one hidden record in that time. A single trade leaves four.":`Other people leave about ${e} hidden records in that time, as many as ${t===1?"one trade does":`${t} trades do`}. Each dot is ${n>1?`${n} trades`:"one trade"}.`,find:"Which one is you?",counted:(e,t,n)=>`Counted on BNB Chain just now: ${e} hidden records, ${t} from the last 24 hours, ${n} from the last 7 days.`,older:(e,t,n)=>`Counted on BNB Chain on December 22, 2026: ${e} hidden records, ${t} from 24 hours, ${n} from 7 days.`,rule:"This is the same rule the bot uses. It is a rule of thumb, not a proof: it counts records, not people."},steps:{head:"From Start to your first trade",sub:"Five taps to a first practice trade. With real money it is sixteen, besides the steps at your exchange. Six of them are for writing down and proving your 24 words.",list:[["Open an account","One tap. No name, no email, no waiting. The key that moves money is made on your phone and stays there."],["Put in a little USDT","Send it to your own deposit address from an exchange or a wallet. The bot tells you when it is there, and one tap moves it in. The first time, that address also needs about a cent of BNB for the network fee."],["Order in the chat, approve on the phone","Type “buy 10 PEPE” or tap a button. The phone shows what you get, what it costs and what others will see. Money moves only when you press the lime “Approve” button."],["Look back as a stranger","About a minute later the trade is done. One switch shows your account the way everyone else sees it."]],alt:["The first screen of the app, with the button that opens an account","The deposit screen","The approval screen, with the button that moves the money","The account as others see it, covered with black glass"]},who:{head:"The bot can look.<br>Only your phone can pay.",sub:"The bot’s server keeps keys that open your balance, so it can warn you in time. The key that signs a payment is made on your phone and never leaves it.",cols:["What you have","What you trade","Who you are","Can spend it"],rows:[["You","all of it","all of it","only you know","Yes, by approving"],["The bot’s server","sees it, to warn you in time","sees it","your Telegram number","No"],["Telegram","only what the chat says","only what the chat says","your Telegram account","No"],["AnomaPay’s servers","only what a trade uses","see it, to make the proof","an account without a name","No"],["Everyone else","#","the trade, without a name","#","No"]],prove:"Do not take our word for it",proveSub:"<code>npm run prove:server</code> opens an account the way a phone does, takes everything the server was given, and tries to spend with it. It cannot.",cases:{head:"What happens to bots that can pay",list:[["$3 million",'drained from 11 users of <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a>, September 2024'],["$953,000",'drained from 48 wallets of <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> users, October 2026']],end:"A bot that can sign for you can be made to sign for someone else. Both promised to pay it back."}},first:{head:"It speaks first.<br>It never trades alone.",sub:"Prices move while you work and while you sleep. The bot watches, tells you, and waits for your answer.",note:"Three of its real messages, with example numbers.",shelf:e=>`${e} things to trade`,shelfSub:"All paid in USDT, all inside AnomaPay. Tap one to try it in the chat.",memes:"Memecoins",stocks:"Stocks",coins:"Coins and gold"},limits:{head:"What it cannot hide",sub:"Better to hear it here than to find out later.",list:[["The trade itself","What was swapped, how much and when stands in the public record. Only the name is missing."],["Money going in and out","Your deposit address and the address you send to are ordinary ones. Everyone can see them, and the amounts."],["A small crowd","AnomaPay on BNB Chain is young. When few people trade, a guess is easier. That is why the bot counts them for you."],["AnomaPay’s own servers","They make the proof that hides you, so they see the trade and can tell that two trades belong to one account. They get no name, and no key that signs."],["The bot’s server","It can read your balance, and the app inside Telegram comes from it. Someone who breaks in cannot pay with what is there, but could show you a changed app the next time you open it."],["Telegram","It keeps chats with bots on its servers, so it could read your orders and the bot’s answers. If you use the app without the bot, neither Telegram nor the bot’s server sees anything. Then nobody warns you either."]]},ask:{head:"Questions",list:[["Did Anoma or Binance make this?","No. AnomaEASY is an independent, open-source project. It uses AnomaPay’s public servers and Anoma’s open-source toolkit. The stock tokens are Binance’s."],["What does it cost?","The bot takes nothing. AnomaPay charges a fee for putting a trade on the chain. It was about 0.03 USDT when we traded for real. The app shows the fee before you approve."],["How long does a trade take?","About a minute. That is how long AnomaPay needs for the proof that hides you, so this is not a tool for being first. You can close the app, and the bot tells you when it is done."],["What if I lose my phone?","Your 24 words bring everything back on a new one. Without the words nobody can do that: not the bot, and not us."],["What if the bot disappears?","Your money is in AnomaPay, not with the bot. The app works without it in any browser, and all of the code is public."],["Where does it work?","Wherever AnomaPay serves. It does not serve the United States, for example. Practice works everywhere."],["Should I use a lot of money?","No. This is new and nobody has audited it. A real deposit and a real trade have gone through, with very little money. Start like that."]]},end:{head:"Let them look.",sub:"The trade is there for everyone. You are not.",unofficial:"Independent and open source, with no fee of its own. Not made by Anoma, AnomaPay, Binance or Telegram. For adults (18+) and personal use.",entry:"An entry to the BNB Chain Privacy Hackathon, AnomaPay track.",licence:"MIT licence"}},Aa={title:"AnomaEASY: 거래는 보여도, 당신은 안 보입니다",about:"BNB Chain에서 신원을 남기지 않고 거래하는 텔레그램 봇입니다. 공개 기록에는 무엇을 거래했는지만 남습니다. 이 페이지에서 가짜 돈으로 진짜 봇을 써 보세요.",otherLang:"English",langLabel:"언어 바꾸기",menu:"메뉴",nav:{seen:"남에게 보이는 것",how:"쓰는 순서",limits:"숨겨 주지 못하는 것"},source:"소스 코드",wallet:{have:"이 브라우저에 내 지갑이 있습니다.",open:"지갑 열기"},paper:{cap:"BNB Chain 공개 기록",anyone:"누구나 봄",time:"시각",paid:"낸 것",got:"받은 것",trader:"거래한 사람",hidden:"가려짐"},eyes:{mine:"내 눈",others:"남의 눈"},key:{mine:"내 것",naked:"드러난 것",glass:"가려진 것"},film:{name:"AnomaEASY 소개 영상",close:"닫기",subtitles:{en:"영어",ko:"한국어"}},hero:{one:"거래는 보여도,",two:["","당신","은 안 보입니다."],sub:"BNB Chain에서 밈코인, 주식, 코인을 사고파는 텔레그램 봇입니다. 다른 봇은 거래마다 내 지갑 주소를 남깁니다. 이 봇은 그 자리를 가립니다.",telegram:"텔레그램에서 열기",app:"앱 열기",film:"영상 보기",length:"2분 16초",soon:"봇 서버는 아직 켜지 않았습니다. 진짜 봇 코드는 이 페이지의 대화창에서 이미 돌고 있고, 앱은 혼자서도 됩니다.",out:"밖으로 나가는 것은 이게 전부입니다",outYours:"방금 거래하셨습니다. 진짜 돈이었다면 밖으로 나가는 것은 이게 전부입니다",outNote:"보통 봇은 여기 가려진 자리에 내 지갑 주소를 적습니다.",example:"예시",now:"방금",own:"대화와 잔고는 공개 기록에 없습니다",shut:"남에게는 이쪽이 이만큼 보입니다",real:"진짜 봇 코드가 이 페이지 안에서 돌고 있습니다."},chat:{label:"봇 써 보기",prices:{none:"가짜 돈",live:"진짜 가격, 가짜 돈",made:"예시 가격, 가짜 돈"},madeUp:"지금 가격을 받아 오지 못해서, 이 페이지는 예시 가격을 씁니다.",again:"처음부터",placeholder:"봇에게 보내기",send:"보내기",typing:"봇이 쓰는 중",failed:"여기서 문제가 생겼습니다. 다시 한 번 해 주세요.",first:["페페 10달러 사","테슬라 25달러 사","비앤비 5% 오르면 알려줘"],traded:["남의 눈","잔고"],fallen:["남의 눈","매일 9시 비앤비 5달러 사줘","한도"],fall:(e,t)=>`${e} ${t}% 떨어뜨려 보기`,fell:(e,t)=>`${e} 가격을 ${t}% 떨어뜨렸습니다. 이 페이지에서만 그렇습니다`},look:{head:"이제 나를 검색해 보세요",sub:"BNB Chain에서는 누구나 아무 주소나 검색할 수 있습니다. 로그인도 허락도 필요 없고, 누가 봤는지 나는 알 수 없습니다.",example:"이것은 예시입니다. 위 대화창에서 거래해 보면 그 거래가 여기에 나옵니다.",yours:"위에서 방금 하신 연습 거래입니다. 진짜 돈이었다면 이렇게 보입니다.",address:"예시 주소",ordinary:"보통 거래 봇을 썼다면",here:"AnomaEASY를 썼다면",in:"들어온 돈",bought:"거래",holds:"지금 가진 것",result:"손익",into:e=>`AnomaPay에 ${e} USDT 넣음`,came:e=>`${e} USDT`,ordinaryNote:"이 주소를 찾은 사람은 전부를 계속 볼 수 있고, 거래할 때마다 따라 할 수 있습니다.",hereNote:"AnomaPay에 돈이 들어간 것까지는 보입니다. 흔적은 거기서 끝납니다.",copy:'따라 사는 일은 이미 자동입니다. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode의 공개 안내서</a>대로 하면, 정해 둔 지갑이 사는 것을 그대로 따라 사는 BNB Chain 봇이 만들어집니다.'},hide:{head:"얼마나 잘 숨었는지도<br>봇이 말해 줍니다",sub:"숨는다는 것은 되고 안 되고의 문제가 아닙니다. 돈을 넣고 1분 뒤에 거래하면 남이 나라고 짐작할 수 있습니다. 기다리면 그사이 다른 사람들도 거래합니다.",put:"100 USDT를 넣고, 거래는",later:"뒤에",amounts:["10 USDT","전부"],waits:["1분","10분","1시간","6시간","하루","3일","일주일"],wait:"기다리는 시간",amount:"거래하는 금액",ask:"남이 나라는 것을 알 수 있을까요?",dots:(e,t,n)=>e==="0"?"그사이 숨은 기록을 남기는 다른 사람이 없습니다.":t===0?"그사이 다른 사람들이 숨은 기록을 1개쯤 남깁니다. 거래는 한 건에 4개를 남깁니다.":`그사이 다른 사람들이 숨은 기록을 ${e}개쯤 남깁니다. 거래 ${t}건쯤입니다. 점 하나가 거래 ${n>1?`${n}건`:"한 건"}입니다.`,find:"어느 것이 나일까요?",counted:(e,t,n)=>`방금 BNB Chain에서 센 숫자입니다. 숨은 기록 ${e}개, 그중 최근 24시간 ${t}개, 최근 7일 ${n}개.`,older:(e,t,n)=>`2026년 12월 22일에 BNB Chain에서 센 숫자입니다. 숨은 기록 ${e}개, 그중 24시간 ${t}개, 7일 ${n}개.`,rule:"봇이 쓰는 것과 같은 규칙입니다. 사람 수가 아니라 기록 수를 센 어림셈이지 증명은 아닙니다."},steps:{head:"시작부터 첫 거래까지",sub:"첫 연습 거래까지 다섯 번 누릅니다. 진짜 돈이면 거래소에서 누르는 것을 빼고 열여섯 번이고, 그중 여섯 번은 24개 단어를 적고 확인하는 데 씁니다.",list:[["계좌를 엽니다","한 번 누르면 됩니다. 이름도 이메일도 기다림도 없습니다. 돈을 움직이는 열쇠는 내 폰에서 만들어지고 거기에만 있습니다."],["USDT를 조금 넣습니다","거래소나 지갑에서 내 입금 주소로 보냅니다. 도착하면 봇이 알려 주고, 한 번 누르면 숨은 계좌로 옮겨집니다. 처음 한 번은 네트워크 수수료로 BNB도 1센트어치쯤 필요합니다."],["대화창에서 주문하고 폰에서 승인합니다","“페페 10달러 사”라고 보내거나 버튼을 누릅니다. 받을 것, 드는 돈, 남에게 보일 것이 폰에 나옵니다. 돈은 연두색 “승인” 버튼을 눌러야 움직입니다."],["남의 눈으로 돌아봅니다","1분쯤 뒤 거래가 끝납니다. 스위치를 한 번 누르면 내 계좌가 남들에게 보이는 모습 그대로 나옵니다."]],alt:["계좌 만들기 버튼이 있는 앱의 첫 화면","입금 화면","돈을 움직이는 버튼이 있는 승인 화면","검은 유리로 가려진, 남에게 보이는 내 계좌"]},who:{head:"봇은 볼 수만 있습니다.<br>돈은 내 폰만 움직입니다.",sub:"봇 서버에는 잔고를 열어 보는 열쇠가 있습니다. 그래서 제때 알려 줄 수 있습니다. 돈을 보내는 서명 열쇠는 내 폰에서 만들어지고 밖으로 나가지 않습니다.",cols:["가진 것","거래 내용","내가 누구인지","돈을 쓸 수 있나"],rows:[["나","전부","전부","나만 압니다","예, 승인하면"],["봇 서버","제때 알리려고 봅니다","봅니다","텔레그램 번호","아니요"],["텔레그램","대화에 나온 만큼만","대화에 나온 만큼만","내 텔레그램 계정","아니요"],["AnomaPay 서버","거래에 쓰는 만큼만","증명을 만드느라 봅니다","이름 없는 계좌 하나","아니요"],["그 밖의 모두","#","이름 없는 거래만","#","아니요"]],prove:"말로만 믿지 마세요",proveSub:"<code>npm run prove:server</code>는 폰이 하는 그대로 계좌를 열고, 서버가 받은 것을 전부 꺼내 그것으로 돈을 써 보려 합니다. 쓸 수 없습니다.",cases:{head:"돈을 보낼 수 있는 봇에 생긴 일",list:[["300만 달러",'2024년 9월, <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a> 이용자 11명에게서 빠져나감'],["95만 3천 달러",'2026년 10월, <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> 이용자의 지갑 48개에서 빠져나감']],end:"나 대신 서명할 수 있는 봇은 남을 위해 서명하게 될 수도 있습니다. 두 곳 모두 돌려주겠다고 했습니다."}},first:{head:"먼저 말을 걸지만,<br>혼자 거래하지는 않습니다",sub:"가격은 일할 때도 잘 때도 움직입니다. 봇은 지켜보다가 알려 주고, 대답을 기다립니다.",note:"봇이 실제로 보내는 메시지 세 개입니다. 숫자는 예시입니다.",shelf:e=>`거래할 수 있는 것 ${e}가지`,shelfSub:"모두 USDT로 값을 치르고, 모두 AnomaPay 안에서 거래합니다. 누르면 대화창에서 바로 해 볼 수 있습니다.",memes:"밈코인",stocks:"주식",coins:"코인과 금"},limits:{head:"숨겨 주지 못하는 것",sub:"나중에 알게 되는 것보다 여기서 듣는 편이 낫습니다.",list:[["거래 자체","무엇을 얼마나 언제 바꿨는지는 공개 기록에 남습니다. 빠지는 것은 이름뿐입니다."],["들어오고 나가는 돈","입금 주소와 돈을 보내는 주소는 보통 주소입니다. 주소도 금액도 누구나 볼 수 있습니다."],["아직 적은 사람 수","BNB Chain의 AnomaPay는 나온 지 얼마 안 됐습니다. 거래하는 사람이 적으면 짐작하기 쉽습니다. 그래서 봇이 대신 세어 줍니다."],["AnomaPay 서버","나를 가리는 증명을 여기서 만들기 때문에 거래 내용을 보고, 두 거래가 한 계좌의 것임을 알 수 있습니다. 이름과 서명 열쇠는 받지 않습니다."],["봇 서버","내 잔고를 읽을 수 있고, 텔레그램 안의 앱도 여기서 옵니다. 누가 침입해도 거기 있는 것으로 돈을 보낼 수는 없지만, 다음에 열 때 가짜 앱을 보여 줄 수는 있습니다."],["텔레그램","봇과의 대화는 텔레그램 서버에 남으므로, 텔레그램은 내 주문과 봇의 대답을 볼 수 있습니다. 봇 없이 앱만 쓰면 봇 서버도 텔레그램도 아무것도 못 봅니다. 대신 제때 알려 주는 사람도 없습니다."]]},ask:{head:"자주 묻는 것",list:[["Anoma나 Binance가 만든 것인가요?","아닙니다. AnomaEASY는 독립적으로 만든 공개 소스 프로젝트입니다. AnomaPay의 공개 서버와 Anoma의 공개 도구를 씁니다. 주식 토큰은 Binance의 것입니다."],["비용은 얼마인가요?","봇은 아무것도 받지 않습니다. 거래를 체인에 올리는 수수료를 AnomaPay가 받습니다. 진짜 돈으로 거래해 봤을 때 0.03 USDT쯤이었습니다. 승인하기 전에 앱이 수수료를 보여 줍니다."],["거래는 얼마나 걸리나요?","1분쯤 걸립니다. 나를 가리는 증명을 AnomaPay가 만드는 시간입니다. 그래서 남보다 먼저 사는 용도로는 맞지 않습니다. 앱을 닫아도 되고, 끝나면 봇이 알려 줍니다."],["폰을 잃어버리면요?","24개 단어가 있으면 새 폰에서 전부 되찾습니다. 단어가 없으면 봇도, 만든 사람도 되찾아 줄 수 없습니다."],["봇이 사라지면요?","돈은 봇이 아니라 AnomaPay 안에 있습니다. 앱은 봇 없이도 아무 브라우저에서나 되고, 코드는 전부 공개되어 있습니다."],["어디서 쓸 수 있나요?","AnomaPay가 서비스하는 곳에서 됩니다. 예를 들어 미국에서는 안 됩니다. 연습은 어디서나 됩니다."],["큰돈을 넣어도 되나요?","아니요. 새로 만든 것이고 보안 감사를 받지 않았습니다. 아주 적은 돈으로 진짜 입금과 진짜 거래까지는 해 봤습니다. 그 정도로 시작하세요."]]},end:{head:"볼 테면 보라고 하세요.",sub:"거래는 누구에게나 보입니다. 당신은 안 보입니다.",unofficial:"독립적으로 만든 공개 소스이며, 따로 받는 수수료가 없습니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 성인(18세 이상)의 개인 용도로만 쓸 수 있습니다.",entry:"BNB Chain Privacy Hackathon, AnomaPay 트랙 출품작입니다.",licence:"MIT 라이선스"}},oe={en:xa,ko:Aa},Ue=wo(yo),St="https://github.com/mycyi1994-hash/BinanceHACK",Ta="0x1234567890abcdef1234567890abcdef12345678",He=(e,t)=>Pe(e,t,Ue.tokens.find(n=>n.symbol===e)),Qn=(e,t)=>`<div class="seg eyes" id="${t}" data-at="0">${[oe[e].eyes.mine,oe[e].eyes.others].map((n,o)=>`<button type="button" data-at="${o}" aria-pressed="${o===0}">${n}</button>`).join("")}</div>`,Xn=(e,t)=>{const n=oe[e].hero,o=`<a class="pill${t.on?" soft":""}" href="./app/">${n.app}</a>`;return`${t.on?`<a class="pill" href="${F(t.link)}">${n.telegram}</a>`:""}${o}<a class="pill soft film" href="${Je}AnomaEASY.mp4">${Me("play",18)}${n.film}<small>${n.length}</small></a>`},Je="./film/",Sa=e=>{const t=oe[e].film,n=o=>`<track kind="captions" srclang="${o}" label="${t.subtitles[o]}" src="${Je}${o}.vtt"${o===e?" default":""}>`;return`<button type="button" class="round" aria-label="${t.close}">${Me("x",22)}</button><video controls playsinline poster="${Je}poster.webp" src="${Je}AnomaEASY.mp4">${n("en")}${n("ko")}</video>`},Zn={time:"18:42:07",paid:"3 USDT",got:"742,500 PEPE"},Ut=(e,t)=>{const n=oe[e].paper;return`<div class="paper draw"><div class="cap"><span>${n.cap}</span><span>${n.anyone}</span></div>${ye(n.time,`${F(t.time)}<small>${F(t.note)}</small>`)}${ye(n.paid,F(t.paid))}${ye(n.got,F(t.got))}${ye(n.trader,rt(n.hidden))}</div>`},Pa=(e,t)=>{const n=oe[e],[o,s,a]=n.hero.two,r=He("PEPE",e).emoji;return`
<header class="hero">
  <div class="bar-top">
    <a class="name" href="./">${$t(34)}<b>AnomaEASY</b></a>
    <nav id="links" popover>${["seen","how","limits"].map(i=>`<a href="#${i}">${n.nav[i]}</a>`).join("")}<a href="${St}">${n.source}</a></nav>
    <button type="button" class="lang" id="lang" lang="${e==="ko"?"en":"ko"}" aria-label="${n.langLabel}">${n.otherLang}</button>
    <button type="button" class="round" id="menu" popovertarget="links" aria-label="${n.menu}">${Me("menu",24)}</button>
  </div>
  <div class="sides">
  <div class="out">
    <div class="say-it">
      <h1>${n.hero.one}<br>${o}<span class="mine secret">${s}</span>${a}</h1>
      <p class="lead">${n.hero.sub}</p>
      <div class="ways">${Xn(e,t)}</div>
      ${t.on?"":`<p class="small sub note">${n.hero.soon}</p>`}
    </div>
    <div class="slot">
      <p class="told"><b id="outcap">${n.hero.out}</b><small class="small sub">${n.hero.outNote}</small></p>
      <div class="slips" id="slips">${Ut(e,{...Zn,note:n.hero.example})}</div>
    </div>
  </div>
  <div class="in" id="in">
    <div class="wall" aria-hidden="true">${We()}${We(r)}</div>
    <div class="coins" aria-hidden="true">${["TSLAB","WBNB"].map(i=>We(He(i,e).emoji)).join("")}</div>
    <div class="in-top"><p class="own" id="own">${n.hero.own}</p>${Qn(e,"eyes")}</div>
    <section class="chat" id="try" aria-label="${n.chat.label}">
      <div class="chat-top">${$t(38)}<span><b>AnomaEASY</b><small id="prices">${n.chat.prices.none}</small></span><button type="button" class="round" id="again" aria-label="${n.chat.again}" title="${n.chat.again}">${Me("again",20)}</button></div>
      <div class="log" id="log" role="log" aria-live="polite"><noscript><p class="m bot">The bot in this window needs JavaScript. Everything else on this page can be read without it.</p><p class="m bot" lang="ko">이 대화창은 자바스크립트를 켜야 움직입니다.</p></noscript></div>
      <div class="chips" id="chips"></div>
      <form id="ask" autocomplete="off"><input id="line" type="text" maxlength="200" enterkeyhint="send" autocapitalize="off" spellcheck="false" placeholder="${n.chat.placeholder}" aria-label="${n.chat.placeholder}"><button aria-label="${n.chat.send}">${Me("up",20,2.4)}</button></form>
    </section>
    <p class="small real">${n.hero.real}</p>
  </div>
  </div>
</header>
<ul class="key bleed">${["mine","naked","glass"].map(i=>`<li class="${i}">${n.key[i]}</li>`).join("")}</ul>`},Ma=e=>({own:!1,came:100,trades:[{at:"18:42",paid:"3 USDT",got:"742,500 PEPE"},{at:"09:15",paid:"25 USDT",got:`0.0621 ${me(Pe("TSLAB",e))}`}],holds:["742,500 PEPE",`0.0621 ${me(Pe("TSLAB",e))}`,"72 USDT"],change:"+4.2%"}),jt=(e,t=Ma(e))=>{const n=oe[e].look,o=h=>rt(oe[e].paper.hidden,h),s=h=>h.map(y=>`<span class="open">${y}</span>`).join(""),a=t.trades.length>4?[`+${t.trades.length-4}`]:[],r=[...t.trades.slice(0,4).map(h=>`<small>${F(h.at)}</small>${F(h.paid)} → ${F(h.got)}`),...a],i=(h,y,p,A)=>`<div class="answer ${A}"><h3>${h}</h3><div class="paper${A==="naked"?" naked":""}">${y.join("")}</div>${p}</div>`;return i(n.ordinary,[ye(n.in,s([n.came(String(t.came))])),ye(n.bought,s(r)),ye(n.holds,s(t.holds.map(F))),ye(n.result,s([F(t.change)]))],`<p>${n.ordinaryNote}</p><p class="small">${n.copy}</p>`,"naked")+i(n.here,[ye(n.in,`<span>${n.into(String(t.came))}</span>`),ye(n.bought,o(12)),ye(n.holds,o(8)),ye(n.result,o(4))],`<p>${n.hereNote}</p>`,"hidden")},Ba=e=>{const t=oe[e].look;return`
<section class="look night" id="seen">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <div class="find">${Me("search",26)}<span class="num">${Ta}</span><small>${t.address}</small></div>
    <p class="whose" id="whose">${t.example}</p>
    <div class="answers" id="answers">${jt(e)}</div>
  </div>
</section>`},Pt=[1,10,60,360,1440,4320,10080],Jn=100,Ea=[10,Jn-.055],Oa={total:11659,day:18,week:280},Na=(e,t)=>Math.round(e<=1440?t.day*e/1440:t.day+(t.week-t.day)*(e-1440)/8640),Ca=[["0","#7de2ff"],[".24","#c4fc50"],[".42","#ffb06a"],[".56","#3a3a40"],[".76","#c58bff"],["1","#59c8ff"]].map(([e,t])=>`<stop offset="${e}" stop-color="${t}"/>`).join("");function Ia(e,t,n){const o=Math.ceil(e/t)+1,s=Math.min(19,92/Math.sqrt(o)),a=Math.floor(o*.42),r=Array.from({length:o},(h,y)=>{const p=s*Math.sqrt(y+.5)-(o===1?s*.7:0),A=y*2.399963;return`<circle cx="${(p*Math.cos(A)).toFixed(1)}" cy="${(p*Math.sin(A)).toFixed(1)}" r="${(s*.6).toFixed(2)}"${y===a?' class="you"':""}/>`}),i=[36,67,98].map(h=>`<circle r="${h}"/>`).join("");return`<svg viewBox="-100 -100 200 200" role="img" aria-label="${F(n)}"><linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">${Ca}</linearGradient><g class="rings">${i}</g><g class="all" stroke="url(#rim)" stroke-width="${(s*.075).toFixed(2)}">${r.join("")}</g></svg>`}function eo(e,t,n,o){const s=oe[e].hide,a=o??Oa,r=Na(Pt[t],a),i={kind:"in",at:0,got:{symbol:ne,amount:Jn}},h={kind:"trade",at:Pt[t]*6e4,paid:{symbol:ne,amount:Ea[n]}},y={about:"trade",...Un([i,h],h,()=>r)},p=Dt[e].eye,A=v=>v.toLocaleString("en-US"),N=tt(r),W=Math.max(1,Math.ceil(N/900)),S=s.dots(A(r),N,W);return{say:`<p class="level" data-level="${y.level}">${p.level[y.level]}</p><div class="meter" data-level="${y.level}"><i></i><i></i><i></i></div><p>${p.why(y,!0)}</p>`,dots:S,crowd:Ia(N,W,S),counted:(o?s.counted:s.older)(A(a.total),A(a.day),A(a.week)),waited:s.waits[t]}}const ot=4,La=e=>{const t=oe[e].hide,n=eo(e,ot,0);return`
<section class="hide" id="hidden">
  <div class="wrap split">
    <div class="ask-it">
      <h2>${t.head}</h2>
      <p class="lead">${t.sub}</p>
      <div class="panel">
        <label for="wait">${t.put} <b id="waited">${n.waited}</b> ${t.later}</label>
        <input type="range" id="wait" min="0" max="${Pt.length-1}" step="1" value="${ot}" aria-label="${t.wait}" aria-valuetext="${n.waited}">
        <div class="ends small sub"><span>${t.waits[0]}</span><span>${t.waits.at(-1)}</span></div>
        <div class="line-of"><span class="sub">${t.amount}</span><div class="seg" id="size" data-at="0">${t.amounts.map((o,s)=>`<button type="button" data-at="${s}" aria-pressed="${s===0}">${o}</button>`).join("")}</div></div>
        <div class="verdict"><p class="sub">${t.ask}</p><div id="verdict">${n.say}</div></div>
      </div>
      <p class="small sub">${t.rule}</p>
    </div>
    <div class="crowd-side">
      ${Qn(e,"crowdeyes")}
      <div class="crowd-dots" id="crowd">${n.crowd}</div>
      <p class="which" id="which" aria-hidden="true">${t.find}</p>
      <p class="sub" id="dots">${n.dots}</p>
      <p class="small sub num" id="counted">${n.counted}</p>
    </div>
  </div>
</section>`},Da=["open","deposit","approve","others"],Ua=e=>{const t=oe[e].steps;return`
<section class="steps" id="how">
  <div class="wrap"><div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div></div>
  <ol class="phones wrap">${t.list.map(([n,o],s)=>`<li><img src="./shots/${e}-${Da[s]}.webp" width="390" height="844" loading="lazy" decoding="async" alt="${F(t.alt[s])}"><div><h3><i>${s+1}</i>${n}</h3><p>${o}</p></div></li>`).join("")}</ol>
</section>`},ja=e=>{const t=oe[e].who,n=rt(oe[e].paper.hidden,7),o=s=>s==="#"?n:s;return`
<section class="who">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <table><thead><tr><td></td>${t.cols.map(s=>`<th scope="col">${s}</th>`).join("")}</tr></thead>
    <tbody>${t.rows.map(([s,...a],r)=>`<tr><th scope="row">${s}</th>${a.map((i,h)=>`<td data-col="${F(t.cols[h])}">${r===0&&h===3?`<b class="mine">${i}</b>`:o(i)}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <div class="cards">
      <div class="proof"><h3>${t.prove}</h3><p>${t.proveSub}</p></div>
      <div class="cases"><h3>${t.cases.head}</h3><dl>${t.cases.list.map(([s,a])=>`<div><dt>${s}</dt><dd>${a}</dd></div>`).join("")}</dl><p>${t.cases.end}</p></div>
    </div>
  </div>
</section>`},Wa=e=>{const t=oe[e].first,n=Dt[e],o=[["03:12",n.stop(He("PEPE",e),-11.4,10,8.86,10)],["09:00",n.planDue(He("WBNB",e),5,n.when({every:"day",hour:9,minute:0}),871.2)],["14:26",n.alertHit(He("TSLAB",e),440,440.6,4.6)]],a=[["meme",t.memes],["stock",t.stocks],["coin",t.coins]].map(([r,i])=>({title:i,coins:kt(Ue,r,e)}));return`
<section class="first">
  <div class="wrap split">
    <div><h2>${t.head}</h2><p class="lead">${t.sub}</p><p class="small">${t.note}</p></div>
    <ul class="notes">${o.map(([r,i])=>`<li><span class="who-says">${$t(20)}AnomaEASY<time>${r}</time></span><p>${Vn(i.replace(/\n+/g,`
`),oe[e].paper.hidden)}</p></li>`).join("")}</ul>
  </div>
  <div class="wrap shelf">
    <div class="two"><h3>${t.shelf(a.reduce((r,i)=>r+i.coins.length,0))}</h3><p>${t.shelfSub}</p></div>
    ${a.map(r=>`<div class="row"><h4>${r.title}</h4><div>${r.coins.map(i=>`<button type="button" data-coin="${F(i.symbol)}">${We(i.emoji)}<span>${F(me(i))}</span></button>`).join("")}</div></div>`).join("")}
  </div>
</section>`},Ra=e=>{const t=oe[e].limits;return`
<section class="limits" id="limits">
  <div class="wrap">
    <div class="two"><h2>${t.head}</h2><p class="lead">${t.sub}</p></div>
    <dl>${t.list.map(([n,o])=>`<div><dt>${n}</dt><dd>${o}</dd></div>`).join("")}</dl>
  </div>
</section>`},Fa=e=>{const t=oe[e].ask;return`
<section class="questions">
  <div class="wrap split">
    <div><h2>${t.head}</h2>${We("?")}</div>
    <div>${t.list.map(([n,o],s)=>`<details${s?"":" open"}><summary>${n}${Me("plus",22)}</summary><p>${o}</p></details>`).join("")}</div>
  </div>
</section>`},Ha=(e,t)=>{const n=oe[e];return`
<footer class="end night">
  <div class="wrap">
    <div class="last"><div><p class="lead">${n.end.sub}</p><div class="ways">${Xn(e,t)}</div></div>${Ut(e,{...Zn,note:""})}</div>
    <h2>${n.end.head}</h2>
    <div class="fine small"><p>${n.end.unofficial} ${n.end.entry}</p><p><a href="${St}">${n.source}</a><a href="${St}/blob/HEAD/LICENSE">${n.end.licence}</a></p></div>
  </div>
</footer>`},Ya=(e,t)=>`<a class="strip gone" id="have" href="./app/"><span>${oe[e].wallet.have}</span><b>${oe[e].wallet.open}${Me("chev",16,2.4)}</b></a>`+Pa(e,t)+`<main>${Ba(e)}${La(e)}${Ua(e)}${ja(e)}${Wa(e)}${Ra(e)}${Fa(e)}</main>`+Ha(e,t),Se=1,Mt=e=>new Promise(t=>void setTimeout(t,e)),to=matchMedia("(prefers-reduced-motion: reduce)");class za{live=new ya(Ue);made=new ga;last=new Map;example=new Set;pushed=new Map;reached=!1;get kind(){return this.example.size?"made":this.reached||this.last.size?"live":"none"}async warm(){const t=await this.live.prices(Ue.tokens.map(n=>n.symbol)).catch(()=>({}));this.reached=Object.keys(t).length>0}push(t,n){this.pushed.set(t,(this.pushed.get(t)??1)*n)}async prices(t){const n={},o=await Promise.race([this.live.prices(t).catch(()=>n),Mt(4e3).then(()=>n)]),s=await this.made.prices(t),a={};for(const r of t){o[r]!==void 0&&!this.example.has(r)?this.last.set(r,o[r]):!this.last.has(r)&&s[r]!==void 0&&(this.example.add(r),this.last.set(r,s[r]));const i=this.last.get(r);i!==void 0&&(a[r]=i*(this.pushed.get(r)??1))}return a}}class qa{constructor(t,n,o,s,a){this.at=t,this.changed=s;const r=a?.used?a:void 0;a&&(a.over=r?"handed":"gone"),this.store=r?.store??new Vs,this.prices=r?.prices??new za,this.pushed=r?.pushed??!1,this.used=r!==void 0,r&&(this.line=r.line),this.engine=new fa({store:this.store,sealer:{seal:i=>i,fits:()=>!0},chain:Ue,prices:this.prices,mode:"practice",crowd:o}),this.engine.setLang(Se,n),this.engine.setZone(Se,Intl.DateTimeFormat().resolvedOptions().timeZone),t.log.replaceChildren(),t.chips.replaceChildren()}store;prices;engine;line=Promise.resolve();waiting=0;pushed;over;last=0;used;warned=!1;get lang(){return this.store.user(Se).lang??"en"}get book(){return this.store.user(Se).practice}worth=t=>this.prices.prices(t);async start(){this.prices.warm().then(()=>this.tell()),this.own("/start"),await this.inTurn(()=>this.answer(()=>this.engine.onStart(Se,"practice"),!1))}stop(){this.over="gone"}async say(t){const n=t.trim();if(!n)return;const o=this.own(n);await this.inTurn(()=>this.answer(async()=>{const s=await this.engine.onText(Se,n);return s.some(a=>a.wipe)&&o.remove(),s}))}async pick(t){this.own(me(Pe(t,this.lang))),await this.inTurn(()=>this.answer(async()=>(await this.engine.onButton(Se,`buy:c:${t}`)).map(n=>({...n,edit:!1}))))}async tick(){this.waiting||await this.inTurn(()=>this.look())}inTurn(t){return this.waiting++,this.line=this.line.then(()=>this.over==="gone"?void 0:t()).catch(n=>console.error(n)).finally(()=>this.waiting--)}async look(){const t=await this.engine.tick().catch(()=>[]);if(!this.over){for(const{reply:n,told:o}of t)this.put(n),o();t.length&&this.after()}}own(t){t!=="/start"&&(this.used=!0);const n=document.createElement("div");return n.className="m me come",n.innerHTML=`<span class="t">${F(t)}</span>`,this.add(n),n}aside(t){const n=document.createElement("p");n.className="aside come",n.innerHTML=`<span class="t">${F(t)}</span>`,this.add(n)}add(t){const{log:n}=this.at;for(n.append(t);n.children.length>60;)n.firstElementChild.remove();this.show(t)}show(t){const{log:n}=this.at,o=t.offsetHeight>n.clientHeight-80;n.scrollTo({top:o?t.offsetTop-n.offsetTop-12:n.scrollHeight,behavior:n.children.length>2&&!to.matches?"smooth":"instant"})}swap(t,n){const o=t.contains(document.activeElement),s=n();o&&s.querySelector("button")?.focus({preventScroll:!0})}async answer(t,n=!0,o){const s=document.createElement("div");!o&&n&&(s.className="m bot typing",s.setAttribute("aria-label",oe[this.lang].chat.typing),s.innerHTML="<i></i><i></i><i></i>",this.add(s));let a=[];try{[a]=await Promise.all([t(),n?Mt(o?160:420):void 0])}catch(r){console.error(r),a=[{text:oe[this.lang].chat.failed}]}if(s.remove(),!this.over){for(const r of a)this.put(r,r.replaces?this.message(this.store.order(r.replaces)?.messageId):r.edit?o:void 0);this.after()}}message(t){return this.at.log.querySelector(`[data-id="${t}"]`)??void 0}put(t,n){const o=document.createElement("div");o.className="msg come",o.dataset.id=n?.dataset.id??String(++this.last),t.card&&this.store.updateOrder(t.card,a=>a.messageId=Number(o.dataset.id));const s=document.createElement("div");s.className="m bot",s.innerHTML=Vn(t.text,oe[this.lang].paper.hidden,!0);for(const a of s.querySelectorAll(".say"))a.onclick=()=>void this.say(a.dataset.say);o.append(s),t.buttons?.length&&o.append(this.keys(t.buttons,o)),n?.isConnected?(this.swap(n,()=>(n.replaceWith(o),o)),o.nextElementSibling||this.show(o)):this.add(o)}keys(t,n){const o=document.createElement("div");o.className="keys";for(const s of t){const a=document.createElement("div");for(const r of s){const i=document.createElement("button");i.type="button",i.className=ka[r.style??"plain"],i.innerHTML=`<span class="t">${F(r.text)}</span>`,i.onclick=()=>{o.dataset.pressed||(o.dataset.pressed="1",this.used=!0,i.classList.add("pressed"),this.inTurn(()=>this.answer(()=>this.engine.onButton(Se,r.data??"menu"),!0,n)).then(()=>{delete o.dataset.pressed,i.classList.remove("pressed")}))},a.append(i)}o.append(a)}return o}after(){this.suggest(),this.tell(),this.changed()}tell(){if(this.over)return;const t=oe[this.lang].chat,{kind:n}=this.prices;this.at.prices.textContent=t.prices[n],!(n!=="made"||this.warned)&&(this.warned=!0,this.aside(t.madeUp))}suggest(){const t=oe[this.lang].chat,n=je(this.book?.trail??[]),o=(i,h,y=!1)=>{const p=document.createElement("button");return p.type="button",p.textContent=i,y&&(p.className="special"),p.onclick=h,p},s=i=>o(i,()=>void this.say(i)),a=this.canFall(),{chips:r}=this.at;this.swap(r,()=>(r.replaceChildren(...n?this.pushed?t.fallen.map(s):[...a?[o(t.fall(a.name,a.pct),()=>void this.push(a),!0)]:[],...t.traded.map(s)]:t.first.map(s)),r)),r.scrollLeft=0}canFall(){const t=this.store.user(Se),n=[...t.practice?.positions??[]].reverse().find(o=>!o.alerted&&o.cost>0);if(!(!n||t.rules.stopLossPct===null))return{symbol:n.symbol,name:me(Pe(n.symbol,this.lang)),pct:Math.round(t.rules.stopLossPct+2)}}push(t){return this.inTurn(async()=>{const n=this.book?.positions.find(s=>s.symbol===t.symbol),o=(await this.prices.prices([t.symbol]))[t.symbol];this.over||this.pushed||!n||o===void 0||(this.pushed=!0,this.prices.push(t.symbol,(1-t.pct/100)*n.cost/(n.amount*o)),this.aside(oe[this.lang].chat.fell(t.name,t.pct)),this.suggest(),await Mt(700),this.over||await this.look())})}}const st=document.documentElement,X=e=>document.getElementById(e),bn=document.querySelector("meta[name=bot]"),_a={on:bn.content==="yes",link:bn.dataset.link},no=new Bo(Ue);let le=st.lang==="ko"?"ko":"en",ke,oo,qe=ot,Bt=0,Wt=!1;const bt=e=>String(e).padStart(2,"0"),so=(e,t=!1)=>{const n=new Date(e);return`${bt(n.getHours())}:${bt(n.getMinutes())}${t?`:${bt(n.getSeconds())}`:""}`},at=e=>e?`${e.symbol===ne?Te(e.amount):Be(e.amount)} ${Pe(e.symbol,le).short}`:"";function Rt(e,t){e.dataset.at=t;for(const n of e.querySelectorAll("button"))n.setAttribute("aria-pressed",String(n.dataset.at===t))}function ft(e,t){const n=X(e);n.onclick=o=>{const s=o.target.closest("button");s&&(Rt(n,s.dataset.at),t(s.dataset.at))}}function yt(e){Rt(X("eyes"),e?"1":"0"),X("in").classList.toggle("shut",e),X("own").textContent=oe[le].hero[e?"shut":"own"];for(const t of["log","chips","ask"])X(t).inert=e}function Ka(e,t=!0){const n=oe[le].hero,o=X("slips");for(o.insertAdjacentHTML("beforeend",Ut(le,{time:so(e.at,!0),note:t?n.now:"",paid:at(e.paid),got:at(e.got)}));o.children.length>3;)o.firstElementChild.remove();X("outcap").textContent=n.outYours;const s=o.lastElementChild.querySelector("small");setTimeout(()=>s?.remove(),6e4)}const ao=e=>(e.book?.trail??[]).filter(t=>t.kind==="trade");function fn(e){let t;const n=o=>{const s=ao(ke);for(const a of s.slice(s.indexOf(t)+1).slice(-3))Ka(a,o);t=s.at(-1)};ke=new qa({log:X("log"),chips:X("chips"),prices:X("prices")},le,no,()=>{n(!0),Ga()},e),n(!1),ke.start()}let Et=0;async function Ga(){const e=++Et,{book:t}=ke,n=ao(ke).reverse();if(!t||!n.length)return;const o=await ke.worth(t.positions.map(i=>i.symbol));if(e!==Et)return;const s=t.given,a=t.cash+t.positions.reduce((i,h)=>i+h.amount*(o[h.symbol]??0),0),r={came:s,trades:n.map(i=>({at:so(i.at),paid:at(i.paid),got:at(i.got)})),holds:[...t.positions.map(i=>`${Be(i.amount)} ${me(Pe(i.symbol,le))}`),`${Te(t.cash)} USDT`],change:we((a/s-1)*100)};X("answers").innerHTML=jt(le,r),X("whose").textContent=oe[le].look.yours,Ot()}function ro(e){const t=document.createElement("dialog");t.className="cinema",t.setAttribute("aria-label",oe[le].film.name),t.innerHTML=Sa(le),t.onclick=n=>{(n.target===t||n.target.closest("button"))&&t.close()},t.onclose=()=>t.remove(),document.body.append(t),t.showModal(),e&&t.querySelector("video").play().catch(()=>{})}function Va(){const e=X("wait"),t=ot,n=o=>{!e.isConnected||Wt||to.matches||(qe=o,e.value=String(o),Ye(),o<t&&setTimeout(n,620,o+1))};new IntersectionObserver((o,s)=>{o[0].isIntersecting&&(s.disconnect(),n(0))},{threshold:1}).observe(e)}function wt(){Wt=!0,X("verdict").setAttribute("aria-live","polite")}function Ye(){const e=eo(le,qe,Bt,oo);X("waited").textContent=e.waited,X("wait").setAttribute("aria-valuetext",e.waited),X("wait").style.setProperty("--at",String(qe/6)),X("verdict").innerHTML=e.say,X("crowd").innerHTML=e.crowd,X("dots").textContent=e.dots,X("counted").textContent=e.counted}const io=new IntersectionObserver(e=>{for(const t of e)t.isIntersecting&&(t.target.classList.add("draw"),io.unobserve(t.target))});function Ot(){for(const e of document.querySelectorAll(".answer.hidden, .who tr:last-child"))io.observe(e)}function Qa(){try{return localStorage.getItem("seed-v1")!==null}catch{return!1}}function co(){X("have").classList.toggle("gone",!Qa()),setTimeout(()=>document.querySelector("h1")?.classList.add("struck"),1100);const e=X("links");X("menu").onclick=()=>e.style.setProperty("--y",`${X("menu").getBoundingClientRect().bottom+6}px`),e.onclick=()=>{"popover"in e&&e.matches(":popover-open")&&e.hidePopover()},ft("eyes",n=>yt(n==="1"));for(const n of document.querySelectorAll("a.film"))n.onclick=o=>{o.preventDefault(),ro(!0)};X("try").onclick=()=>{X("in").classList.contains("shut")&&yt(!1)},X("again").onclick=()=>{X("slips").innerHTML="",X("outcap").textContent=oe[le].hero.out,X("answers").innerHTML=jt(le),X("whose").textContent=oe[le].look.example,Ot(),Et++,ke.stop(),fn()},X("ask").onsubmit=n=>{n.preventDefault();const o=X("line");ke.say(o.value),o.value=""},X("lang").onclick=()=>{le=le==="ko"?"en":"ko";try{localStorage.setItem("lang-v1",le)}catch{}lo(),X("lang").focus({preventScroll:!0})};const t=X("wait");t.value=String(qe),Rt(X("size"),String(Bt)),Wt&&wt(),t.oninput=()=>{wt(),qe=Number(t.value),Ye()},ft("size",n=>{wt(),Bt=Number(n),Ye()}),ft("crowdeyes",n=>{X("hidden").classList.toggle("others",n==="1"),X("which").setAttribute("aria-hidden",String(n!=="1"))}),Ye(),Va();for(const n of document.querySelectorAll("[data-coin]"))n.onclick=()=>{yt(!1),X("try").scrollIntoView({block:"center"}),ke.pick(n.dataset.coin)};Ot(),fn(ke)}function lo(){st.lang=le,document.title=oe[le].title,X("page").innerHTML=Ya(le,_a),st.classList.remove("hold"),co()}const yn=matchMedia("(prefers-color-scheme: dark)");yn.addEventListener("change",()=>st.dataset.theme=yn.matches?"dark":"light");le==="en"&&X("page").childElementCount?co():lo();location.hash==="#film"&&ro(!1);async function uo(){oo=kn(await no.read()),Ye()}const ho=(e,t)=>setInterval(()=>void(document.hidden||t().catch(()=>{})),e);uo().catch(()=>{});ho(6e5,uo);ho(2e4,()=>ke.tick());
