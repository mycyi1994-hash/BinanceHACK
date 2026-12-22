const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./secp256k1-DbwR4vRR.js","./utils-CV4PQoMQ.js"])))=>i.map(i=>d[i]);
import{a as Bm,r as Nm,b as hf,c as Mm,d as Rm,t as Iu,u as mf}from"./utils-CV4PQoMQ.js";import{e as wn,b as bf,i as pf,a as yf,B as ee,g as gf,A as Tu,f as Qa,t as Xs,k as Ee,s as yt,c as Js,d as Rn,n as H,R as Wt,h as ec,j as tc,C as Fm,l as sa,m as Um,o as nc,p as _n,q as rt,_ as zm,r as it,u as wt,v as Oe,w as Qs,x as $e,y as Ge,z as hn,I as wf,D as kf,E as Lm,F as Vi,G as Om,H as rc,U as ic,L as Wn,J as Ir,K as Dm,T as jm,M as kn,N as ye,O as ki,P as vf,Q as Vn,S as xf,V as $f,W as ze,X as kt,Y as Km,Z as eo,$ as to,a0 as sc,a1 as Pf,a2 as qm,a3 as Af,a4 as rs,a5 as no,a6 as ro,a7 as Hm,a8 as vt,a9 as Cf,aa as is,ab as Gm,ac as ir,ad as vn,ae as Xt,af as Tt,ag as Re,ah as Wm,ai as io,aj as Fn,ak as ss,al as Sf,am as vi,an as Ef,ao as oc,ap as If,aq as Un,ar as Tf,as as Bf,at as Vm,au as ac,av as Nf,aw as Qr,ax as Bu,ay as Ym,az as Zm,aA as dr,aB as Mf,aC as Xm,aD as so,aE as ut,aF as mn,aG as fr,aH as cc,aI as Jm,aJ as Qm,aK as eb,aL as tb,aM as nb,aN as Rf,aO as Ff,aP as uc,aQ as Uf,aR as rb,aS as ib,aT as sb,aU as ob,aV as ab,aW as cb,aX as an,aY as we,aZ as ub,a_ as db,a$ as xi,b0 as fb,b1 as dc,b2 as Nu,b3 as Mu,b4 as fc,b5 as lb,b6 as _b,b7 as zf,b8 as hb,b9 as Li,ba as mb,bb as sr,bc as bb,bd as pb,be as yb,bf as os,bg as Yi,bh as lc,bi as Lf,bj as gb,bk as oa,bl as aa,bm as _c,bn as Of,bo as wb,bp as ca,bq as Ru,br as Df,bs as kb,bt as vb,bu as jf,bv as He,bw as Zi}from"./withTimeout-CtWtO5rf.js";import{s as Yn,a as hc,h as oo}from"./secp256k1-DbwR4vRR.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(i){if(i.ep)return;i.ep=!0;const s=n(i);fetch(i.href,s)}})();/*! scure-base - MIT License (c) 2022 Paul Miller (paulmillr.com) */function ei(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"}function xb(e,...t){if(!ei(e))throw new Error("Uint8Array expected");if(t.length>0&&!t.includes(e.length))throw new Error("Uint8Array expected of length "+t+", got length="+e.length)}function Kf(e,t){return Array.isArray(t)?t.length===0?!0:e?t.every(n=>typeof n=="string"):t.every(n=>Number.isSafeInteger(n)):!1}function $b(e){if(typeof e!="function")throw new Error("function expected");return!0}function ti(e,t){if(typeof t!="string")throw new Error(`${e}: string expected`);return!0}function Tr(e){if(!Number.isSafeInteger(e))throw new Error(`invalid integer: ${e}`)}function as(e){if(!Array.isArray(e))throw new Error("array expected")}function cs(e,t){if(!Kf(!0,t))throw new Error(`${e}: array of strings expected`)}function qf(e,t){if(!Kf(!1,t))throw new Error(`${e}: array of numbers expected`)}function Hf(...e){const t=s=>s,n=(s,o)=>a=>s(o(a)),r=e.map(s=>s.encode).reduceRight(n,t),i=e.map(s=>s.decode).reduce(n,t);return{encode:r,decode:i}}function Gf(e){const t=typeof e=="string"?e.split(""):e,n=t.length;cs("alphabet",t);const r=new Map(t.map((i,s)=>[i,s]));return{encode:i=>(as(i),i.map(s=>{if(!Number.isSafeInteger(s)||s<0||s>=n)throw new Error(`alphabet.encode: digit index outside alphabet "${s}". Allowed: ${e}`);return t[s]})),decode:i=>(as(i),i.map(s=>{ti("alphabet.decode",s);const o=r.get(s);if(o===void 0)throw new Error(`Unknown letter: "${s}". Allowed: ${e}`);return o}))}}function Wf(e=""){return ti("join",e),{encode:t=>(cs("join.decode",t),t.join(e)),decode:t=>(ti("join.decode",t),t.split(e))}}function Vf(e,t="="){return Tr(e),ti("padding",t),{encode(n){for(cs("padding.encode",n);n.length*e%8;)n.push(t);return n},decode(n){cs("padding.decode",n);let r=n.length;if(r*e%8)throw new Error("padding: invalid, string should have whole number of bytes");for(;r>0&&n[r-1]===t;r--)if((r-1)*e%8===0)throw new Error("padding: invalid, string has too much padding");return n.slice(0,r)}}}function ua(e,t,n){if(t<2)throw new Error(`convertRadix: invalid from=${t}, base cannot be less than 2`);if(n<2)throw new Error(`convertRadix: invalid to=${n}, base cannot be less than 2`);if(as(e),!e.length)return[];let r=0;const i=[],s=Array.from(e,a=>{if(Tr(a),a<0||a>=t)throw new Error(`invalid integer: ${a}`);return a}),o=s.length;for(;;){let a=0,c=!0;for(let u=r;u<o;u++){const d=s[u],l=t*a,f=l+d;if(!Number.isSafeInteger(f)||l/t!==a||f-d!==l)throw new Error("convertRadix: carry overflow");const _=f/n;a=f%n;const p=Math.floor(_);if(s[u]=p,!Number.isSafeInteger(p)||p*n+a!==f)throw new Error("convertRadix: carry overflow");if(c)p?c=!1:r=u;else continue}if(i.push(a),c)break}for(let a=0;a<e.length-1&&e[a]===0;a++)i.push(0);return i.reverse()}const Yf=(e,t)=>t===0?e:Yf(t,e%t),us=(e,t)=>e+(t-Yf(e,t)),Bo=(()=>{let e=[];for(let t=0;t<40;t++)e.push(2**t);return e})();function da(e,t,n,r){if(as(e),t<=0||t>32)throw new Error(`convertRadix2: wrong from=${t}`);if(n<=0||n>32)throw new Error(`convertRadix2: wrong to=${n}`);if(us(t,n)>32)throw new Error(`convertRadix2: carry overflow from=${t} to=${n} carryBits=${us(t,n)}`);let i=0,s=0;const o=Bo[t],a=Bo[n]-1,c=[];for(const u of e){if(Tr(u),u>=o)throw new Error(`convertRadix2: invalid data word=${u} from=${t}`);if(i=i<<t|u,s+t>32)throw new Error(`convertRadix2: carry overflow pos=${s} from=${t}`);for(s+=t;s>=n;s-=n)c.push((i>>s-n&a)>>>0);const d=Bo[s];if(d===void 0)throw new Error("invalid carry");i&=d-1}if(i=i<<n-s&a,!r&&s>=t)throw new Error("Excess padding");if(!r&&i>0)throw new Error(`Non-zero padding: ${i}`);return r&&s>0&&c.push(i>>>0),c}function Pb(e){Tr(e);const t=2**8;return{encode:n=>{if(!ei(n))throw new Error("radix.encode input should be Uint8Array");return ua(Array.from(n),t,e)},decode:n=>(qf("radix.decode",n),Uint8Array.from(ua(n,e,t)))}}function Zf(e,t=!1){if(Tr(e),e<=0||e>32)throw new Error("radix2: bits should be in (0..32]");if(us(8,e)>32||us(e,8)>32)throw new Error("radix2: carry overflow");return{encode:n=>{if(!ei(n))throw new Error("radix2.encode input should be Uint8Array");return da(Array.from(n),8,e,!t)},decode:n=>(qf("radix2.decode",n),Uint8Array.from(da(n,e,8,t)))}}function Ab(e,t){return Tr(e),$b(t),{encode(n){if(!ei(n))throw new Error("checksum.encode: input should be Uint8Array");const r=t(n).slice(0,e),i=new Uint8Array(n.length+e);return i.set(n),i.set(r,n.length),i},decode(n){if(!ei(n))throw new Error("checksum.decode: input should be Uint8Array");const r=n.slice(0,-e),i=n.slice(-e),s=t(r).slice(0,e);for(let o=0;o<e;o++)if(s[o]!==i[o])throw new Error("Invalid checksum");return r}}}const Oi={alphabet:Gf,chain:Hf,checksum:Ab,convertRadix:ua,convertRadix2:da,radix:Pb,radix2:Zf,join:Wf,padding:Vf},Cb=typeof Uint8Array.from([]).toBase64=="function"&&typeof Uint8Array.fromBase64=="function",Sb=(e,t)=>{ti("base64",e);const n=/^[A-Za-z0-9=+/]+$/,r="base64";if(e.length>0&&!n.test(e))throw new Error("invalid base64");return Uint8Array.fromBase64(e,{alphabet:r,lastChunkHandling:"strict"})},Eb=Cb?{encode(e){return xb(e),e.toBase64()},decode(e){return Sb(e)}}:Hf(Zf(6),Gf("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"),Vf(6),Wf("")),Ib="1.2.3";class je extends Error{constructor(t,n={}){const r=n.cause instanceof je?n.cause.details:n.cause?.message?n.cause.message:n.details,i=n.cause instanceof je&&n.cause.docsPath||n.docsPath,s=[t||"An error occurred.","",...n.metaMessages?[...n.metaMessages,""]:[],...i?[`Docs: https://abitype.dev${i}`]:[],...r?[`Details: ${r}`]:[],`Version: abitype@${Ib}`].join(`
`);super(s),Object.defineProperty(this,"details",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"docsPath",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"metaMessages",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"shortMessage",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"AbiTypeError"}),n.cause&&(this.cause=n.cause),this.details=r,this.docsPath=i,this.metaMessages=n.metaMessages,this.shortMessage=t}}const Xf=/^error (?<name>[a-zA-Z$_][a-zA-Z0-9$_]*)\((?<parameters>.*?)\)$/;function Tb(e){return Xf.test(e)}function Bb(e){return wn(Xf,e)}const Jf=/^event (?<name>[a-zA-Z$_][a-zA-Z0-9$_]*)\((?<parameters>.*?)\)$/;function Nb(e){return Jf.test(e)}function Mb(e){return wn(Jf,e)}const Qf=/^function (?<name>[a-zA-Z$_][a-zA-Z0-9$_]*)\((?<parameters>.*?)\)(?: (?<scope>external|public{1}))?(?: (?<stateMutability>pure|view|nonpayable|payable{1}))?(?: returns\s?\((?<returns>.*?)\))?$/;function Rb(e){return Qf.test(e)}function Fb(e){return wn(Qf,e)}const el=/^struct (?<name>[a-zA-Z$_][a-zA-Z0-9$_]*) \{(?<properties>.*?)\}$/;function tl(e){return el.test(e)}function Ub(e){return wn(el,e)}const nl=/^constructor\((?<parameters>.*?)\)(?:\s(?<stateMutability>payable{1}))?$/;function zb(e){return nl.test(e)}function Lb(e){return wn(nl,e)}const rl=/^fallback\(\) external(?:\s(?<stateMutability>payable{1}))?$/;function Ob(e){return rl.test(e)}function Db(e){return wn(rl,e)}const jb=/^receive\(\) external payable$/;function Kb(e){return jb.test(e)}const qb=new Set(["indexed"]),fa=new Set(["calldata","memory","storage"]);class Hb extends je{constructor({signature:t}){super("Failed to parse ABI item.",{details:`parseAbiItem(${JSON.stringify(t,null,2)})`,docsPath:"/api/human#parseabiitem-1"}),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"InvalidAbiItemError"})}}class Gb extends je{constructor({type:t}){super("Unknown type.",{metaMessages:[`Type "${t}" is not a valid ABI type. Perhaps you forgot to include a struct signature?`]}),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"UnknownTypeError"})}}class Wb extends je{constructor({type:t}){super("Unknown type.",{metaMessages:[`Type "${t}" is not a valid ABI type.`]}),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"UnknownSolidityTypeError"})}}class Vb extends je{constructor({param:t}){super("Invalid ABI parameter.",{details:t}),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"InvalidParameterError"})}}class Yb extends je{constructor({param:t,name:n}){super("Invalid ABI parameter.",{details:t,metaMessages:[`"${n}" is a protected Solidity keyword. More info: https://docs.soliditylang.org/en/latest/cheatsheet.html`]}),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"SolidityProtectedKeywordError"})}}class Zb extends je{constructor({param:t,type:n,modifier:r}){super("Invalid ABI parameter.",{details:t,metaMessages:[`Modifier "${r}" not allowed${n?` in "${n}" type`:""}.`]}),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"InvalidModifierError"})}}class Xb extends je{constructor({param:t,type:n,modifier:r}){super("Invalid ABI parameter.",{details:t,metaMessages:[`Modifier "${r}" not allowed${n?` in "${n}" type`:""}.`,`Data location can only be specified for array, struct, or mapping types, but "${r}" was given.`]}),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"InvalidFunctionModifierError"})}}class Jb extends je{constructor({abiParameter:t}){super("Invalid ABI parameter.",{details:JSON.stringify(t,null,2),metaMessages:["ABI parameter type is invalid."]}),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"InvalidAbiTypeParameterError"})}}class Br extends je{constructor({signature:t,type:n}){super(`Invalid ${n} signature.`,{details:t}),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"InvalidSignatureError"})}}class Qb extends je{constructor({signature:t}){super("Unknown signature.",{details:t}),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"UnknownSignatureError"})}}class ep extends je{constructor({signature:t}){super("Invalid struct signature.",{details:t,metaMessages:["No properties exist."]}),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"InvalidStructSignatureError"})}}class tp extends je{constructor({type:t}){super("Circular reference detected.",{metaMessages:[`Struct "${t}" is a circular reference.`]}),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"CircularReferenceError"})}}class np extends je{constructor({current:t,depth:n}){super("Unbalanced parentheses.",{metaMessages:[`"${t.trim()}" has too many ${n>0?"opening":"closing"} parentheses.`],details:`Depth "${n}"`}),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"InvalidParenthesisError"})}}function rp(e,t,n){let r="";if(n)for(const i of Object.entries(n)){if(!i)continue;let s="";for(const o of i[1])s+=`[${o.type}${o.name?`:${o.name}`:""}]`;r+=`(${i[0]}{${s}})`}return t?`${t}:${e}${r}`:`${e}${r}`}const No=new Map([["address",{type:"address"}],["bool",{type:"bool"}],["bytes",{type:"bytes"}],["bytes32",{type:"bytes32"}],["int",{type:"int256"}],["int256",{type:"int256"}],["string",{type:"string"}],["uint",{type:"uint256"}],["uint8",{type:"uint8"}],["uint16",{type:"uint16"}],["uint24",{type:"uint24"}],["uint32",{type:"uint32"}],["uint64",{type:"uint64"}],["uint96",{type:"uint96"}],["uint112",{type:"uint112"}],["uint160",{type:"uint160"}],["uint192",{type:"uint192"}],["uint256",{type:"uint256"}],["address owner",{type:"address",name:"owner"}],["address to",{type:"address",name:"to"}],["bool approved",{type:"bool",name:"approved"}],["bytes _data",{type:"bytes",name:"_data"}],["bytes data",{type:"bytes",name:"data"}],["bytes signature",{type:"bytes",name:"signature"}],["bytes32 hash",{type:"bytes32",name:"hash"}],["bytes32 r",{type:"bytes32",name:"r"}],["bytes32 root",{type:"bytes32",name:"root"}],["bytes32 s",{type:"bytes32",name:"s"}],["string name",{type:"string",name:"name"}],["string symbol",{type:"string",name:"symbol"}],["string tokenURI",{type:"string",name:"tokenURI"}],["uint tokenId",{type:"uint256",name:"tokenId"}],["uint8 v",{type:"uint8",name:"v"}],["uint256 balance",{type:"uint256",name:"balance"}],["uint256 tokenId",{type:"uint256",name:"tokenId"}],["uint256 value",{type:"uint256",name:"value"}],["event:address indexed from",{type:"address",name:"from",indexed:!0}],["event:address indexed to",{type:"address",name:"to",indexed:!0}],["event:uint indexed tokenId",{type:"uint256",name:"tokenId",indexed:!0}],["event:uint256 indexed tokenId",{type:"uint256",name:"tokenId",indexed:!0}]]);function Fu(e,t={}){if(Rb(e))return ip(e,t);if(Nb(e))return sp(e,t);if(Tb(e))return op(e,t);if(zb(e))return ap(e,t);if(Ob(e))return cp(e);if(Kb(e))return{type:"receive",stateMutability:"payable"};throw new Qb({signature:e})}function ip(e,t={}){const n=Fb(e);if(!n)throw new Br({signature:e,type:"function"});const r=bt(n.parameters),i=[],s=r.length;for(let a=0;a<s;a++)i.push(zn(r[a],{modifiers:fa,structs:t,type:"function"}));const o=[];if(n.returns){const a=bt(n.returns),c=a.length;for(let u=0;u<c;u++)o.push(zn(a[u],{modifiers:fa,structs:t,type:"function"}))}return{name:n.name,type:"function",stateMutability:n.stateMutability??"nonpayable",inputs:i,outputs:o}}function sp(e,t={}){const n=Mb(e);if(!n)throw new Br({signature:e,type:"event"});const r=bt(n.parameters),i=[],s=r.length;for(let o=0;o<s;o++)i.push(zn(r[o],{modifiers:qb,structs:t,type:"event"}));return{name:n.name,type:"event",inputs:i}}function op(e,t={}){const n=Bb(e);if(!n)throw new Br({signature:e,type:"error"});const r=bt(n.parameters),i=[],s=r.length;for(let o=0;o<s;o++)i.push(zn(r[o],{structs:t,type:"error"}));return{name:n.name,type:"error",inputs:i}}function ap(e,t={}){const n=Lb(e);if(!n)throw new Br({signature:e,type:"constructor"});const r=bt(n.parameters),i=[],s=r.length;for(let o=0;o<s;o++)i.push(zn(r[o],{structs:t,type:"constructor"}));return{type:"constructor",stateMutability:n.stateMutability??"nonpayable",inputs:i}}function cp(e){const t=Db(e);if(!t)throw new Br({signature:e,type:"fallback"});return{type:"fallback",stateMutability:t.stateMutability??"nonpayable"}}const up=/^(?<type>[a-zA-Z$_][a-zA-Z0-9$_]*(?:\spayable)?)(?<array>(?:\[\d*?\])+?)?(?:\s(?<modifier>calldata|indexed|memory|storage{1}))?(?:\s(?<name>[a-zA-Z$_][a-zA-Z0-9$_]*))?$/,dp=/^\((?<type>.+?)\)(?<array>(?:\[\d*?\])+?)?(?:\s(?<modifier>calldata|indexed|memory|storage{1}))?(?:\s(?<name>[a-zA-Z$_][a-zA-Z0-9$_]*))?$/,fp=/^u?int$/;function zn(e,t){const n=rp(e,t?.type,t?.structs);if(No.has(n))return No.get(n);const r=yf.test(e),i=wn(r?dp:up,e);if(!i)throw new Vb({param:e});if(i.name&&_p(i.name))throw new Yb({param:e,name:i.name});const s=i.name?{name:i.name}:{},o=i.modifier==="indexed"?{indexed:!0}:{},a=t?.structs??{};let c,u={};if(r){c="tuple";const l=bt(i.type),f=[],_=l.length;for(let p=0;p<_;p++)f.push(zn(l[p],{structs:a}));u={components:f}}else if(i.type in a)c="tuple",u={components:a[i.type]};else if(fp.test(i.type))c=`${i.type}256`;else if(i.type==="address payable")c="address";else if(c=i.type,t?.type!=="struct"&&!il(c))throw new Wb({type:c});if(i.modifier){if(!t?.modifiers?.has?.(i.modifier))throw new Zb({param:e,type:t?.type,modifier:i.modifier});if(fa.has(i.modifier)&&!hp(c,!!i.array))throw new Xb({param:e,type:t?.type,modifier:i.modifier})}const d={type:`${c}${i.array??""}`,...s,...o,...u};return No.set(n,d),d}function bt(e,t=[],n="",r=0){const i=e.trim().length;for(let s=0;s<i;s++){const o=e[s],a=e.slice(s+1);switch(o){case",":return r===0?bt(a,[...t,n.trim()]):bt(a,t,`${n}${o}`,r);case"(":return bt(a,t,`${n}${o}`,r+1);case")":return bt(a,t,`${n}${o}`,r-1);default:return bt(a,t,`${n}${o}`,r)}}if(n==="")return t;if(r!==0)throw new np({current:n,depth:r});return t.push(n.trim()),t}function il(e){return e==="address"||e==="bool"||e==="function"||e==="string"||bf.test(e)||pf.test(e)}const lp=/^(?:after|alias|anonymous|apply|auto|byte|calldata|case|catch|constant|copyof|default|defined|error|event|external|false|final|function|immutable|implements|in|indexed|inline|internal|let|mapping|match|memory|mutable|null|of|override|partial|private|promise|public|pure|reference|relocatable|return|returns|sizeof|static|storage|struct|super|supports|switch|this|true|try|typedef|typeof|var|view|virtual)$/;function _p(e){return e==="address"||e==="bool"||e==="function"||e==="string"||e==="tuple"||bf.test(e)||pf.test(e)||lp.test(e)}function hp(e,t){return t||e==="bytes"||e==="string"||e==="tuple"}function mp(e){const t={},n=e.length;for(let o=0;o<n;o++){const a=e[o];if(!tl(a))continue;const c=Ub(a);if(!c)throw new Br({signature:a,type:"struct"});const u=c.properties.split(";"),d=[],l=u.length;for(let f=0;f<l;f++){const p=u[f].trim();if(!p)continue;const m=zn(p,{type:"struct"});d.push(m)}if(!d.length)throw new ep({signature:a});t[c.name]=d}const r={},i=Object.entries(t),s=i.length;for(let o=0;o<s;o++){const[a,c]=i[o];r[a]=sl(c,t)}return r}const bp=/^(?<type>[a-zA-Z$_][a-zA-Z0-9$_]*)(?<array>(?:\[\d*?\])+?)?$/;function sl(e=[],t={},n=new Set){const r=[],i=e.length;for(let s=0;s<i;s++){const o=e[s];if(yf.test(o.type))r.push(o);else{const c=wn(bp,o.type);if(!c?.type)throw new Jb({abiParameter:o});const{array:u,type:d}=c;if(d in t){if(n.has(d))throw new tp({type:d});r.push({...o,type:`tuple${u??""}`,components:sl(t[d],t,new Set([...n,d]))})}else if(il(d))r.push(o);else throw new Gb({type:d})}}return r}function Uu(e){let t;if(typeof e=="string")t=Fu(e);else{const n=mp(e),r=e.length;for(let i=0;i<r;i++){const s=e[i];if(!tl(s)){t=Fu(s,n);break}}}if(!t)throw new Hb({signature:e});return t}function j(e,t,n){const r=e[t.name];if(typeof r=="function")return r;const i=e[n];return typeof i=="function"?i:s=>t(e,s)}class pp extends ee{constructor(t){super(`Filter type "${t}" is not supported.`,{name:"FilterTypeNotSupportedError"})}}const zu="/docs/contract/encodeEventTopics";function mc(e){const{abi:t,eventName:n,args:r}=e;let i=t[0];if(n){const c=gf({abi:t,name:n});if(!c)throw new Tu(n,{docsPath:zu});i=c}if(i.type!=="event")throw new Tu(void 0,{docsPath:zu});let s=[];if(r&&"inputs"in i){const c=i.inputs?.filter(d=>"indexed"in d&&d.indexed),u=Array.isArray(r)?r:Object.values(r).length>0?c?.map(d=>r[d.name])??[]:[];u.length>0&&(s=c?.map((d,l)=>Array.isArray(u[l])?u[l].map((f,_)=>Lu({param:d,value:u[l][_]})):typeof u[l]<"u"&&u[l]!==null?Lu({param:d,value:u[l]}):null)??[])}if(i.anonymous)return s;const o=Qa(i);return[Xs(o),...s]}function Lu({param:e,value:t}){if(e.type==="string")return Ee(yt(t));if(e.type==="bytes")return Ee(Js(t));if(e.type==="tuple"||e.type.match(/^(.*)\[(\d+)?\]$/))throw new pp(e.type);return Rn([e],[t])}function ao(e,{method:t}){const n={};return e.transport.type==="fallback"&&e.transport.onResponse?.(({method:r,response:i,status:s,transport:o})=>{s==="success"&&t===r&&(n[i]=o.request)}),(r=>n[r]||e.request)}async function ol(e,t){const{address:n,abi:r,args:i,eventName:s,fromBlock:o,strict:a,toBlock:c}=t,u=ao(e,{method:"eth_newFilter"}),d=s?mc({abi:r,args:i,eventName:s}):void 0,l=await e.request({method:"eth_newFilter",params:[{address:n,fromBlock:typeof o=="bigint"?H(o):o,toBlock:typeof c=="bigint"?H(c):c,topics:d}]});return{abi:r,args:i,eventName:s,id:l,request:u(l),strict:!!a,type:"event"}}const yp=-1;class Xe extends ee{code;constructor(t,{code:n,docsPath:r,metaMessages:i,name:s,shortMessage:o}){super(o,{cause:t,docsPath:r,metaMessages:i||t?.metaMessages,name:s||"RpcError"}),this.name=s||t.name,this.code=t instanceof Wt?t.code:n??yp}}class Je extends Xe{data;constructor(t,n){super(t,n),this.data=n.data}}class ds extends Xe{static code=-32700;constructor(t){super(t,{code:ds.code,name:"ParseRpcError",shortMessage:"Invalid JSON was received by the server. An error occurred on the server while parsing the JSON text."})}}class fs extends Xe{static code=-32600;constructor(t){super(t,{code:fs.code,name:"InvalidRequestRpcError",shortMessage:"JSON is not a valid request object."})}}class lr extends Xe{static code=-32601;constructor(t,{method:n}={}){super(t,{code:lr.code,name:"MethodNotFoundRpcError",shortMessage:`The method${n?` "${n}"`:""} does not exist / is not available.`})}}class ls extends Xe{static code=-32602;constructor(t){super(t,{code:ls.code,name:"InvalidParamsRpcError",shortMessage:["Invalid parameters were provided to the RPC method.","Double check you have provided the correct parameters."].join(`
`)})}}class _r extends Xe{static code=-32603;constructor(t){super(t,{code:_r.code,name:"InternalRpcError",shortMessage:"An internal error was received."})}}class Ln extends Xe{static code=-32e3;constructor(t){super(t,{code:Ln.code,name:"InvalidInputRpcError",shortMessage:["Missing or invalid parameters.","Double check you have provided the correct parameters."].join(`
`)})}}class _s extends Xe{name="ResourceNotFoundRpcError";static code=-32001;constructor(t){super(t,{code:_s.code,name:"ResourceNotFoundRpcError",shortMessage:"Requested resource not found."})}}class hs extends Xe{static code=-32002;constructor(t){super(t,{code:hs.code,name:"ResourceUnavailableRpcError",shortMessage:"Requested resource not available."})}}class ni extends Xe{static code=-32003;constructor(t){super(t,{code:ni.code,name:"TransactionRejectedRpcError",shortMessage:"Transaction creation failed."})}}class rn extends Xe{static code=-32004;constructor(t,{method:n}={}){super(t,{code:rn.code,name:"MethodNotSupportedRpcError",shortMessage:`Method${n?` "${n}"`:""} is not supported.`})}}class ri extends Xe{static code=-32005;constructor(t){super(t,{code:ri.code,name:"LimitExceededRpcError",shortMessage:"Request exceeds defined limit."})}}class ms extends Xe{static code=-32006;constructor(t){super(t,{code:ms.code,name:"JsonRpcVersionUnsupportedError",shortMessage:"Version of JSON-RPC protocol is not supported."})}}class or extends Je{static code=4001;constructor(t){super(t,{code:or.code,name:"UserRejectedRequestError",shortMessage:"User rejected the request."})}}class bs extends Je{static code=4100;constructor(t){super(t,{code:bs.code,name:"UnauthorizedProviderError",shortMessage:"The requested method and/or account has not been authorized by the user."})}}class ps extends Je{static code=4200;constructor(t,{method:n}={}){super(t,{code:ps.code,name:"UnsupportedProviderMethodError",shortMessage:`The Provider does not support the requested method${n?` " ${n}"`:""}.`})}}class ys extends Je{static code=4900;constructor(t){super(t,{code:ys.code,name:"ProviderDisconnectedError",shortMessage:"The Provider is disconnected from all chains."})}}class gs extends Je{static code=4901;constructor(t){super(t,{code:gs.code,name:"ChainDisconnectedError",shortMessage:"The Provider is not connected to the requested chain."})}}class ws extends Je{static code=4902;constructor(t){super(t,{code:ws.code,name:"SwitchChainError",shortMessage:"An error occurred when attempting to switch chain."})}}class ii extends Je{static code=5700;constructor(t){super(t,{code:ii.code,name:"UnsupportedNonOptionalCapabilityError",shortMessage:"This Wallet does not support a capability that was not marked as optional."})}}class ks extends Je{static code=5710;constructor(t){super(t,{code:ks.code,name:"UnsupportedChainIdError",shortMessage:"This Wallet does not support the requested chain ID."})}}class vs extends Je{static code=5720;constructor(t){super(t,{code:vs.code,name:"DuplicateIdError",shortMessage:"There is already a bundle submitted with this ID."})}}class xs extends Je{static code=5730;constructor(t){super(t,{code:xs.code,name:"UnknownBundleIdError",shortMessage:"This bundle id is unknown / has not been submitted"})}}class $s extends Je{static code=5740;constructor(t){super(t,{code:$s.code,name:"BundleTooLargeError",shortMessage:"The call bundle is too large for the Wallet to process."})}}class Ps extends Je{static code=5750;constructor(t){super(t,{code:Ps.code,name:"AtomicReadyWalletRejectedUpgradeError",shortMessage:"The Wallet can support atomicity after an upgrade, but the user rejected the upgrade."})}}class si extends Je{static code=5760;constructor(t){super(t,{code:si.code,name:"AtomicityNotSupportedError",shortMessage:"The wallet does not support atomic execution but the request requires it."})}}class oi extends Je{static code=7e3;constructor(t){super(t,{code:oi.code,name:"WalletConnectSessionSettlementError",shortMessage:"WalletConnect session settlement failed."})}}class gp extends Xe{constructor(t){super(t,{name:"UnknownRpcError",shortMessage:"An unknown RPC error occurred."})}}const wp=3;function On(e,{abi:t,address:n,args:r,docsPath:i,functionName:s,sender:o}){const a=e instanceof ec?e:e instanceof ee?e.walk(p=>typeof p=="object"&&p!==null&&"data"in p)||e.walk():{},{code:c,data:u,details:d,message:l,shortMessage:f}=a,_=e instanceof tc?new Fm({functionName:s,cause:e}):[wp,_r.code].includes(c)&&(u||d||l||f)||c===Ln.code&&d==="execution reverted"&&u?new sa({abi:t,data:typeof u=="object"?u.data:u,functionName:s,message:a instanceof Wt?d:f??l,cause:e}):e;return new Um(_,{abi:t,args:r,contractAddress:n,docsPath:i,functionName:s,sender:o})}function al(e){if(e.length!==132||!e.startsWith("0x04"))throw new kp({publicKey:e});const t=Ee(`0x${e.substring(4)}`).substring(26);return nc(`0x${t}`)}class kp extends ee{constructor({publicKey:t}){super(`Public key "${t}" is invalid.`,{metaMessages:["- Public key must be uncompressed: 65 bytes with a `0x04` prefix."],name:"publicKeyToAddress.InvalidPublicKeyError"})}}async function vp({hash:e,signature:t}){const n=_n(e)?e:rt(e),{secp256k1:r}=await zm(async()=>{const{secp256k1:o}=await import("./secp256k1-DbwR4vRR.js").then(a=>a.b);return{secp256k1:o}},__vite__mapDeps([0,1]),import.meta.url);return`0x${(()=>{if(typeof t=="object"&&"r"in t&&"s"in t){const{r:u,s:d,v:l,yParity:f}=t,_=f===void 0&&l!==void 0&&l>=35n?l%2n===0n?1:0:Ou(Number(f??l));return new r.Signature(it(u),it(d)).addRecoveryBit(_)}const o=_n(t)?t:rt(t);if(wt(o)!==65)throw new Error("invalid signature length");const a=Oe(`0x${o.slice(130)}`),c=Ou(a);return r.Signature.fromCompact(o.substring(2,130)).addRecoveryBit(c)})().recoverPublicKey(n.substring(2)).toHex(!1)}`}function Ou(e){if(e===0||e===1)return e;if(e===27)return 0;if(e===28)return 1;throw new Error("Invalid yParityOrV value")}async function la({hash:e,signature:t}){return al(await vp({hash:e,signature:t}))}function bn(e,t="hex"){if(t==="hex")return["0x",cl(e)].join("");const n=ul(e),r=Qs(new Uint8Array(n.length));return n.encode(r),t==="hex"?$e(r.bytes):r.bytes}const xp=/^0x[0-9a-fA-F]*$/;function cl(e){if(Array.isArray(e)){let n="";for(const r of e)n+=cl(r);return Du(n.length/2,192)+n}const t=(()=>{if(typeof e=="string"&&xp.test(e)){const n=e.slice(2).toLowerCase();return n.length%2?`0${n}`:n}if(e instanceof Uint8Array)return $e(e).slice(2)})();if(t===void 0){const n=dl(e),r=Qs(new Uint8Array(n.length));return n.encode(r),$e(r.bytes).slice(2)}return t.length===2&&t<"80"?t:Du(t.length/2,128)+t}function Du(e,t){if(e<=55)return(t+e).toString(16);const n=bc(e);return(t+55+n).toString(16)+e.toString(16).padStart(n*2,"0")}function ul(e){return Array.isArray(e)?$p(e.map(t=>ul(t))):dl(e)}function $p(e){const t=e.reduce((i,s)=>i+s.length,0),n=bc(t);return{length:t<=55?1+t:1+n+t,encode(i){t<=55?i.pushByte(192+t):(i.pushByte(247+n),n===1?i.pushUint8(t):n===2?i.pushUint16(t):n===3?i.pushUint24(t):i.pushUint32(t));for(const{encode:s}of e)s(i)}}}function dl(e){const t=typeof e=="string"?Ge(e):e,n=bc(t.length);return{length:t.length===1&&t[0]<128?1:t.length<=55?1+t.length:1+n+t.length,encode(i){t.length===1&&t[0]<128?i.pushBytes(t):t.length<=55?(i.pushByte(128+t.length),i.pushBytes(t)):(i.pushByte(183+n),n===1?i.pushUint8(t.length):n===2?i.pushUint16(t.length):n===3?i.pushUint24(t.length):i.pushUint32(t.length),i.pushBytes(t))}}}function bc(e){if(e<2**8)return 1;if(e<2**16)return 2;if(e<2**24)return 3;if(e<2**32)return 4;throw new ee("Length is too large.")}function fl(e){const{chainId:t,nonce:n,to:r}=e,i=e.contractAddress??e.address,s=Ee(hn(["0x05",bn([t?H(t):"0x",i,n?H(n):"0x"])]));return r==="bytes"?Ge(s):s}async function co(e){const{authorization:t}=e,n=e.signature??t;if(typeof n=="object"&&typeof n.yParity=="number"&&n.yParity!==0&&n.yParity!==1)throw new wf({yParity:BigInt(n.yParity)});const r=await la({hash:fl(t),signature:n}),i=(()=>{if(typeof n=="object"&&"s"in n)return it(n.s);const s=_n(n)?n:rt(n);return it(`0x${s.slice(66,130)}`)})();if(i>Pp)throw new kf({s:i});return r}const Pp=0x7fffffffffffffffffffffffffffffff5d576e7357a4501ddfe92f46681b20a0n;class Ap extends ee{cause;constructor(t,{account:n,docsPath:r,chain:i,data:s,gas:o,gasPrice:a,maxFeePerGas:c,maxPriorityFeePerGas:u,nonce:d,to:l,value:f}){const _=Lm({from:n?.address,to:l,value:typeof f<"u"&&`${Om(f)} ${i?.nativeCurrency?.symbol||"ETH"}`,data:s,gas:o,gasPrice:typeof a<"u"&&`${Vi(a)} gwei`,maxFeePerGas:typeof c<"u"&&`${Vi(c)} gwei`,maxPriorityFeePerGas:typeof u<"u"&&`${Vi(u)} gwei`,nonce:d});super(t.shortMessage,{cause:t,docsPath:r,metaMessages:[...t.metaMessages?[...t.metaMessages," "]:[],"Estimate Gas Arguments:",_].filter(Boolean),name:"EstimateGasExecutionError"}),this.cause=t}}function Cp(e,{docsPath:t,...n}){const r=(()=>{const i=rc(e,n);return i instanceof ic?e:i})();return new Ap(r,{docsPath:t,...n})}class ll extends ee{constructor(){super("`baseFeeMultiplier` must be greater than 1.",{name:"BaseFeeScalarError"})}}class pc extends ee{constructor(){super("Chain does not support EIP-1559 fees.",{name:"Eip1559FeesNotSupportedError"})}}class Sp extends ee{constructor({maxPriorityFeePerGas:t}){super(`\`maxFeePerGas\` cannot be less than the \`maxPriorityFeePerGas\` (${Vi(t)} gwei).`,{name:"MaxFeePerGasTooLowError"})}}class yc extends ee{constructor({blockHash:t,blockNumber:n}){let r="Block";t&&(r=`Block at hash "${t}"`),n&&(r=`Block at number "${n}"`),super(`${r} could not be found.`,{name:"BlockNotFoundError"})}}const _l={"0x0":"legacy","0x1":"eip2930","0x2":"eip1559","0x3":"eip4844","0x4":"eip7702"};function gc(e,t){const n=e.type?_l[e.type]:void 0,i={...(()=>{const o=e;if(n==="legacy"){const{accessList:a,maxFeePerBlobGas:c,maxFeePerGas:u,maxPriorityFeePerGas:d,yParity:l,...f}=o;return f}if(n==="eip2930"){const{maxFeePerBlobGas:a,maxFeePerGas:c,maxPriorityFeePerGas:u,...d}=o;return d}if(n==="eip1559"){const{maxFeePerBlobGas:a,...c}=o;return c}return e})(),blockHash:e.blockHash?e.blockHash:null,blockNumber:e.blockNumber?BigInt(e.blockNumber):null,...e.blockTimestamp!=null&&{blockTimestamp:BigInt(e.blockTimestamp)},chainId:e.chainId?Oe(e.chainId):void 0,gas:e.gas?BigInt(e.gas):void 0,gasPrice:e.gasPrice?BigInt(e.gasPrice):void 0,...(()=>{const o=e.maxFeePerBlobGas?BigInt(e.maxFeePerBlobGas):void 0,a=e.maxFeePerGas?BigInt(e.maxFeePerGas):void 0,c=e.maxPriorityFeePerGas?BigInt(e.maxPriorityFeePerGas):void 0;return n==="legacy"||n==="eip2930"?{}:n==="eip1559"?{maxFeePerGas:a,maxPriorityFeePerGas:c}:{maxFeePerBlobGas:o,maxFeePerGas:a,maxPriorityFeePerGas:c}})(),nonce:e.nonce?Oe(e.nonce):void 0,to:e.to?e.to:null,transactionIndex:e.transactionIndex?Number(e.transactionIndex):null,type:n,typeHex:e.type?e.type:void 0,value:e.value?BigInt(e.value):void 0,v:e.v?BigInt(e.v):void 0};e.authorizationList&&(i.authorizationList=Ep(e.authorizationList));const s=(()=>{if(e.yParity)return Number(e.yParity);if(typeof i.v=="bigint"){if(i.v===0n||i.v===27n)return 0;if(i.v===1n||i.v===28n)return 1;if(i.v>=35n)return i.v%2n===0n?1:0}})();return n!=="legacy"&&(i.yParity=s),i}function Ep(e){return e.map(t=>({address:t.address,chainId:Number(t.chainId),nonce:Number(t.nonce),r:t.r,s:t.s,yParity:Number(t.yParity)}))}function wc(e,t){const n=(e.transactions??[]).map(r=>typeof r=="string"?r:gc(r));return{...e,baseFeePerGas:e.baseFeePerGas?BigInt(e.baseFeePerGas):null,blobGasUsed:e.blobGasUsed?BigInt(e.blobGasUsed):void 0,difficulty:e.difficulty?BigInt(e.difficulty):void 0,excessBlobGas:e.excessBlobGas?BigInt(e.excessBlobGas):void 0,gasLimit:e.gasLimit?BigInt(e.gasLimit):void 0,gasUsed:e.gasUsed?BigInt(e.gasUsed):void 0,hash:e.hash?e.hash:null,logsBloom:e.logsBloom?e.logsBloom:null,nonce:e.nonce?e.nonce:null,number:e.number?BigInt(e.number):null,size:e.size?BigInt(e.size):void 0,...e.slotNumber&&{slotNumber:BigInt(e.slotNumber)},timestamp:e.timestamp?BigInt(e.timestamp):void 0,transactions:n,totalDifficulty:e.totalDifficulty?BigInt(e.totalDifficulty):null}}async function nt(e,{blockHash:t,blockNumber:n,blockTag:r=e.experimental_blockTag??"latest",includeTransactions:i}={}){const s=i??!1,o=n!==void 0?H(n):void 0;let a=null;if(t?a=await e.request({method:"eth_getBlockByHash",params:[t,s]},{dedupe:!0}):a=await e.request({method:"eth_getBlockByNumber",params:[o||r,s]},{dedupe:!!o}),!a)throw new yc({blockHash:t,blockNumber:n});return(e.chain?.formatters?.block?.format||wc)(a,"getBlock")}async function kc(e){const t=await e.request({method:"eth_gasPrice"});return BigInt(t)}async function Ip(e,t){return ai(e,t)}async function ai(e,t){const{block:n,chain:r=e.chain,request:i}=t||{};try{const s=r?.fees?.maxPriorityFeePerGas??r?.fees?.defaultPriorityFee;if(typeof s=="function"){const a=await n||await j(e,nt,"getBlock")({}),c=await s({block:a,client:e,request:i});if(c===null)throw new Error;return c}if(typeof s<"u")return s;const o=await e.request({method:"eth_maxPriorityFeePerGas"});return it(o)}catch{const[s,o]=await Promise.all([n?Promise.resolve(n):j(e,nt,"getBlock")({}),j(e,kc,"getGasPrice")({})]);if(typeof s.baseFeePerGas!="bigint")throw new pc;const a=o-s.baseFeePerGas;return a<0n?0n:a}}const As=new Wn(128);async function Tp(e,t){return _a(e,t)}async function _a(e,t){const{block:n,chain:r=e.chain,request:i,type:s="eip1559"}=t||{},o=Object.values(r?.fees??{}).some(m=>typeof m=="function"),a=n||s==="legacy"&&!o?void 0:j(e,nt,"getBlock")({});a?.catch(()=>{});const c=a&&s==="eip1559"&&!o&&typeof i?.maxPriorityFeePerGas!="bigint"&&As.get(e.uid)!==!1?ai(e,{block:a,chain:r,request:i}):void 0;c?.catch(()=>{});const u=n??await a;a&&As.set(e.uid,typeof u?.baseFeePerGas=="bigint");const d=await(async()=>typeof r?.fees?.baseFeeMultiplier=="function"?r.fees.baseFeeMultiplier({block:u,client:e,request:i}):r?.fees?.baseFeeMultiplier??1.2)();if(d<1)throw new ll;const f=10**(d.toString().split(".")[1]?.length??0),_=m=>m*BigInt(Math.round(d*f))/BigInt(f);if(typeof r?.fees?.estimateFeesPerGas=="function"){const m=await r.fees.estimateFeesPerGas({block:u,client:e,multiply:_,request:i,type:s});if(m!==null){if(s!=="eip1559")return m;const{maxFeePerGas:w,maxPriorityFeePerGas:g}=m,v=i?.maxPriorityFeePerGas??g;return{maxFeePerGas:i?.maxFeePerGas??w-g+v,maxPriorityFeePerGas:v}}}if(s==="eip1559"){if(typeof u?.baseFeePerGas!="bigint")throw new pc;const m=typeof i?.maxPriorityFeePerGas=="bigint"?i.maxPriorityFeePerGas:await(c??ai(e,{block:u,chain:r,request:i})),w=_(u.baseFeePerGas);return{maxFeePerGas:i?.maxFeePerGas??w+m,maxPriorityFeePerGas:m}}return{gasPrice:i?.gasPrice??_(await j(e,kc,"getGasPrice")({}))}}async function vc(e,{address:t,blockHash:n,blockNumber:r,blockTag:i="latest",requireCanonical:s}){const o=Ir({blockHash:n,blockNumber:r,blockTag:i,requireCanonical:s}),a=await e.request({method:"eth_getTransactionCount",params:[t,o]},{dedupe:typeof r=="bigint"||n!==void 0});return Oe(a)}function xc(e){const{kzg:t}=e,n=e.to??(typeof e.blobs[0]=="string"?"hex":"bytes"),r=typeof e.blobs[0]=="string"?e.blobs.map(s=>Ge(s)):e.blobs,i=[];for(const s of r)i.push(Uint8Array.from(t.blobToKzgCommitment(s)));return n==="bytes"?i:i.map(s=>$e(s))}function $c(e){const{kzg:t}=e,n=e.to??(typeof e.blobs[0]=="string"?"hex":"bytes"),r=typeof e.blobs[0]=="string"?e.blobs.map(o=>Ge(o)):e.blobs,i=typeof e.commitments[0]=="string"?e.commitments.map(o=>Ge(o)):e.commitments,s=[];for(let o=0;o<r.length;o++){const a=r[o],c=i[o];s.push(Uint8Array.from(t.computeBlobKzgProof(a,c)))}return n==="bytes"?s:s.map(o=>$e(o))}const Bp=Yn;function Np(e,t){return Bp(_n(e,{strict:!1})?Js(e):e)}function Mp(e){const{commitment:t,version:n=1}=e,r=e.to??(typeof t=="string"?"hex":"bytes"),i=Np(t);return i.set([n],0),r==="bytes"?i:$e(i)}function hl(e){const{commitments:t,version:n}=e,r=e.to??(typeof t[0]=="string"?"hex":"bytes"),i=[];for(const s of t)i.push(Mp({commitment:s,to:r,version:n}));return i}const ju=6,ml=32,Pc=4096,bl=ml*Pc,Ku=bl*ju-1-1*Pc*ju,pl=1;class Rp extends ee{constructor({maxSize:t,size:n}){super("Blob size is too large.",{metaMessages:[`Max: ${t} bytes`,`Given: ${n} bytes`],name:"BlobSizeTooLargeError"})}}class yl extends ee{constructor(){super("Blob data must not be empty.",{name:"EmptyBlobError"})}}class Fp extends ee{constructor({hash:t,size:n}){super(`Versioned hash "${t}" size is invalid.`,{metaMessages:["Expected: 32",`Received: ${n}`],name:"InvalidVersionedHashSizeError"})}}class Up extends ee{constructor({hash:t,version:n}){super(`Versioned hash "${t}" version is invalid.`,{metaMessages:[`Expected: ${pl}`,`Received: ${n}`],name:"InvalidVersionedHashVersionError"})}}function zp(e){const t=e.to??(typeof e.data=="string"?"hex":"bytes"),n=typeof e.data=="string"?Ge(e.data):e.data,r=wt(n);if(!r)throw new yl;if(r>Ku)throw new Rp({maxSize:Ku,size:r});const i=[];let s=!0,o=0;for(;s;){const a=Qs(new Uint8Array(bl));let c=0;for(;c<Pc;){const u=n.slice(o,o+(ml-1));if(a.pushByte(0),a.pushBytes(u),u.length<31){a.pushByte(128),s=!1;break}c++,o+=31}i.push(a)}return t==="bytes"?i.map(a=>a.bytes):i.map(a=>$e(a.bytes))}function gl(e){const{data:t,kzg:n,to:r}=e,i=e.blobs??zp({data:t,to:r}),s=e.commitments??xc({blobs:i,kzg:n,to:r}),o=e.proofs??$c({blobs:i,commitments:s,kzg:n,to:r}),a=[];for(let c=0;c<i.length;c++)a.push({blob:i[c],commitment:s[c],proof:o[c]});return a}function wl(e){if(e.type)return e.type;if(typeof e.authorizationList<"u")return"eip7702";if(typeof e.blobs<"u"||typeof e.blobVersionedHashes<"u"||typeof e.maxFeePerBlobGas<"u"||typeof e.sidecars<"u")return"eip4844";if(typeof e.maxFeePerGas<"u"||typeof e.maxPriorityFeePerGas<"u")return"eip1559";if(typeof e.gasPrice<"u")return typeof e.accessList<"u"?"eip2930":"legacy";throw new Dm({transaction:e})}function uo(e,{docsPath:t,...n}){const r=(()=>{const i=rc(e,n);return i instanceof ic?e:i})();return new jm(r,{docsPath:t,...n})}async function xn(e){const t=await e.request({method:"eth_chainId"},{dedupe:!0});return Oe(t)}async function Ac(e,t){const{account:n=e.account,accessList:r,authorizationList:i,chain:s=e.chain,blobVersionedHashes:o,blobs:a,data:c,gas:u,gasPrice:d,maxFeePerBlobGas:l,maxFeePerGas:f,maxPriorityFeePerGas:_,nonce:p,nonceManager:m,to:w,type:g,value:v,...x}=t,C=await(async()=>{if(!n||!m||typeof p<"u")return p;const $=ye(n),E=s?s.id:await j(e,xn,"getChainId")({});return await m.consume({address:$.address,chainId:E,client:e})})();kn(t);const F=s?.formatters?.transactionRequest?.format,U=(F||Vn)({...ki(x,{format:F}),account:n?ye(n):void 0,accessList:r,authorizationList:i,blobs:a,blobVersionedHashes:o,data:c,gas:u,gasPrice:d,maxFeePerBlobGas:l,maxFeePerGas:f,maxPriorityFeePerGas:_,nonce:C,to:w,type:g,value:v},"fillTransaction");try{const $=await e.request({method:"eth_fillTransaction",params:[U]}),k=(s?.formatters?.transaction?.format||gc)($.tx);delete k.blockHash,delete k.blockNumber,delete k.r,delete k.s,delete k.transactionIndex,delete k.v,delete k.yParity,typeof k.maxFeePerGas<"u"&&delete k.gasPrice,k.data=k.input;const A=typeof k.feePayerSignature<"u"&&k.feePayerSignature!==null;if(A&&typeof C<"u"&&BigInt(k.nonce)!==BigInt(C))throw new vf({filledNonce:k.nonce,requestedNonce:C});if(!A){k.gas&&(k.gas=t.gas??k.gas),k.gasPrice&&(k.gasPrice=t.gasPrice??k.gasPrice),k.maxFeePerBlobGas&&(k.maxFeePerBlobGas=t.maxFeePerBlobGas??k.maxFeePerBlobGas),k.maxFeePerGas&&(k.maxFeePerGas=t.maxFeePerGas??k.maxFeePerGas),k.maxPriorityFeePerGas&&(k.maxPriorityFeePerGas=t.maxPriorityFeePerGas??k.maxPriorityFeePerGas),typeof k.nonce<"u"&&typeof t.nonce<"u"&&(k.nonce=typeof k.nonce=="bigint"?BigInt(t.nonce):t.nonce);const M=await(async()=>{if(typeof s?.fees?.baseFeeMultiplier=="function"){const D=await j(e,nt,"getBlock")({});return s.fees.baseFeeMultiplier({block:D,client:e,request:t})}return s?.fees?.baseFeeMultiplier??1.2})();if(M<1)throw new ll;const q=10**(M.toString().split(".")[1]?.length??0),z=D=>D*BigInt(Math.round(M*q))/BigInt(q);k.maxFeePerGas&&!t.maxFeePerGas&&(k.maxFeePerGas=z(k.maxFeePerGas)),k.gasPrice&&!t.gasPrice&&(k.gasPrice=z(k.gasPrice))}return{raw:$.raw,transaction:{from:U.from,...k},...$.capabilities?{capabilities:$.capabilities}:{}}}catch($){throw uo($,{...t,chain:e.chain})}}const Cc=["blobVersionedHashes","chainId","fees","gas","nonce","type"],Mo=new Wn(128);async function $i(e,t){let n={...t};typeof n.account>"u"&&(n.account=e.account),n.parameters??=Cc;const{account:r,chain:i=e.chain,nonceManager:s,parameters:o}=n,a=(()=>{if(typeof i?.prepareTransactionRequest=="function")return{fn:i.prepareTransactionRequest,runAt:["beforeFillTransaction"]};if(Array.isArray(i?.prepareTransactionRequest))return{fn:i.prepareTransactionRequest[0],runAt:i.prepareTransactionRequest[1].runAt}})();let c;async function u(){return c||(typeof n.chainId<"u"?n.chainId:i?i.id:(c=await j(e,xn,"getChainId")({}),c))}let d=r&&ye(r),l=n.nonce;if(a?.fn&&a.runAt?.includes("beforeFillTransaction")){n=await a.fn({...n,chain:i},{client:e,phase:"beforeFillTransaction"})??n,l??=n.nonce;const k=n.account??n.from;d=k?ye(k):void 0}let f;if(o.includes("nonce")&&typeof l>"u"&&d&&s){const k=await u();f=s.consume({address:d.address,chainId:k,client:e}),f.catch(()=>{})}const _=(o.includes("blobVersionedHashes")||o.includes("sidecars"))&&n.kzg&&n.blobs?!1:o.length>0&&"feePayer"in n&&n.feePayer&&!("feePayerSignature"in n&&n.feePayerSignature)?!0:Mo.get(e.uid)===!1||!["fees","gas"].some(A=>o.includes(A))?!1:!!(o.includes("chainId")&&typeof n.chainId!="number"||o.includes("nonce")&&typeof l!="number"&&!f||o.includes("fees")&&typeof n.gasPrice!="bigint"&&(typeof n.maxFeePerGas!="bigint"||typeof n.maxPriorityFeePerGas!="bigint")||o.includes("gas")&&typeof n.gas!="bigint");f&&(_||a)&&(l=await f);let p;const m=k=>j(e,Ac,"fillTransaction")({...k,nonce:l}).then(A=>{const{chainId:M,from:K,gas:q,gasPrice:z,nonce:D,maxFeePerBlobGas:Y,maxFeePerGas:ae,maxPriorityFeePerGas:fe,type:Ce,...W}=A.transaction,G="feeToken"in W?W.feeToken:void 0,tt="feePayerSignature"in W&&W.feePayerSignature!==null&&typeof W.feePayerSignature<"u",zi=typeof G<"u"&&G!==null&&(!("feeToken"in k)||tt);Mo.set(e.uid,!0),p=M;const{feeToken:To,...Rr}=k;return{...tt?Rr:k,...K?{from:K}:{},...Ce&&!k.type?{type:Ce}:{},...typeof q<"u"?{gas:q}:{},...typeof z<"u"?{gasPrice:z}:{},...typeof D<"u"?{nonce:D}:{},...typeof Y<"u"&&k.type!=="legacy"&&k.type!=="eip2930"?{maxFeePerBlobGas:Y}:{},...typeof ae<"u"&&k.type!=="legacy"&&k.type!=="eip2930"?{maxFeePerGas:ae}:{},...typeof fe<"u"&&k.type!=="legacy"&&k.type!=="eip2930"?{maxPriorityFeePerGas:fe}:{},..."nonceKey"in W&&typeof W.nonceKey<"u"?{nonceKey:W.nonceKey}:{},..."validBefore"in W&&W.validBefore!==null&&typeof W.validBefore<"u"?{validBefore:W.validBefore}:{},..."validAfter"in W&&W.validAfter!==null&&typeof W.validAfter<"u"?{validAfter:W.validAfter}:{},..."keyAuthorization"in W&&typeof W.keyAuthorization<"u"&&W.keyAuthorization!==null&&!("keyAuthorization"in k)?{keyAuthorization:W.keyAuthorization}:{},..."feePayerSignature"in W&&typeof W.feePayerSignature<"u"&&W.feePayerSignature!==null?{feePayerSignature:W.feePayerSignature}:{},...zi?{feeToken:G}:{},...A.capabilities?{_capabilities:A.capabilities}:{}}}),w=(k,A)=>{const M=k;if(M.name!=="TransactionExecutionError")return A;if(M.walk?.(D=>D instanceof vf)||M.walk?.(D=>D.name==="ExecutionRevertedError"))throw k;return M.walk?.(D=>{const Y=D;return Y.name==="MethodNotFoundRpcError"||Y.name==="MethodNotSupportedRpcError"||Y.message?.includes("eth_fillTransaction is not available")})&&Mo.set(e.uid,!1),A},g=_?await m(n).catch(async k=>{const A=a?.fn&&a.runAt?.includes("afterFillTransactionError")?await a.fn({...n,chain:i},{client:e,error:k,phase:"afterFillTransactionError"}):void 0;return A?m(A).catch(M=>w(M,A)):w(k,n)}):n;if(l??=g.nonce,n={...g,...d?{from:d?.address}:{},...typeof l<"u"?{nonce:l}:{}},typeof p<"u"&&(n.chainId??=i?.id??p,n.chainId!==p))throw new xf({chain:i?.id===n.chainId?i:{id:n.chainId,name:"Unknown"},currentChainId:p});const{blobs:v,gas:x,kzg:C,type:F}=n;a?.fn&&a.runAt?.includes("beforeFillParameters")&&(n=await a.fn({...n,chain:i},{client:e,phase:"beforeFillParameters"})??n);let S;function U(){return S??=j(e,nt,"getBlock")({blockTag:"latest"}),S}const $=Object.values(i?.fees??{}).some(k=>typeof k=="function"),E=typeof l>"u"&&f?f:o.includes("nonce")&&typeof l>"u"&&d&&!s?j(e,vc,"getTransactionCount")({address:d.address,blockTag:"pending"}):void 0;E?.catch(()=>{}),E&&$&&(n.nonce=await E);try{if((o.includes("blobVersionedHashes")||o.includes("sidecars"))&&v&&C){const A=xc({blobs:v,kzg:C});if(o.includes("blobVersionedHashes")){const M=hl({commitments:A,to:"hex"});n.blobVersionedHashes=M}if(o.includes("sidecars")){const M=$c({blobs:v,commitments:A,kzg:C}),K=gl({blobs:v,commitments:A,proofs:M,to:"hex"});n.sidecars=K}}o.includes("chainId")&&(n.chainId=await u());let k;if((o.includes("fees")||o.includes("type"))&&typeof F>"u")try{n.type=wl(n)}catch{let A=As.get(e.uid);typeof A>"u"&&(o.includes("fees")&&!$&&(k=ai(e,{block:U(),chain:i,request:n}),k.catch(()=>{})),A=typeof(await U())?.baseFeePerGas=="bigint",As.set(e.uid,A)),n.type=A?"eip1559":"legacy"}if(o.includes("fees"))if(n.type!=="legacy"&&n.type!=="eip2930"){if(typeof n.maxFeePerGas>"u"||typeof n.maxPriorityFeePerGas>"u"){const[A,M]=await Promise.all([U(),$||typeof n.maxPriorityFeePerGas=="bigint"?void 0:k??ai(e,{block:U(),chain:i,request:n})]),{maxFeePerGas:K,maxPriorityFeePerGas:q}=await _a(e,{block:A,chain:i,request:typeof M=="bigint"?{...n,maxPriorityFeePerGas:M}:n});if(typeof n.maxPriorityFeePerGas>"u"&&typeof n.maxFeePerGas=="bigint"&&n.maxFeePerGas<q)throw new Sp({maxPriorityFeePerGas:q});n.maxPriorityFeePerGas=q,n.maxFeePerGas=K}}else{if(typeof n.maxFeePerGas<"u"||typeof n.maxPriorityFeePerGas<"u")throw new pc;if(typeof n.gasPrice>"u"){const{gasPrice:A}=await _a(e,{block:$?await U():void 0,chain:i,request:n,type:"legacy"});n.gasPrice=A}}}catch(k){throw await E,k}return E&&(n.nonce=await E),o.includes("gas")&&typeof x>"u"&&(n.gas=await j(e,Sc,"estimateGas")({...n,account:d,prepare:d?.type==="local"?[]:["blobVersionedHashes"]})),a?.fn&&a.runAt?.includes("afterFillParameters")&&(n=await a.fn({...n,chain:i},{client:e,phase:"afterFillParameters"})??n),kn(n),delete n.parameters,n}async function Sc(e,t){const{account:n=e.account,prepare:r=!0}=t,i=n?ye(n):void 0,s=t.stateOverride!==void 0||typeof t.blockNumber=="bigint"||t.blockTag!==void 0,o=(()=>{if(Array.isArray(r))return r;if(i?.type!=="local"||s)return["blobVersionedHashes"]})();try{const a=await(async()=>{if(t.to)return t.to;if(t.authorizationList&&t.authorizationList.length>0&&!("signature"in t.authorizationList[0]))return await co({authorization:t.authorizationList[0]}).catch(()=>{throw new ee("`to` is required. Could not infer from `authorizationList`")})})(),{accessList:c,authorizationList:u,blobs:d,blobVersionedHashes:l,blockNumber:f,blockTag:_,data:p,gas:m,gasPrice:w,maxFeePerBlobGas:g,maxFeePerGas:v,maxPriorityFeePerGas:x,nonce:C,value:F,stateOverride:S,...U}=r?await $i(e,{...t,parameters:o,to:a}):t;if(m&&t.gas!==m&&!s)return m;const E=(typeof f=="bigint"?H(f):void 0)||_,k=$f(S);kn(t);const A=e.chain?.formatters?.transactionRequest?.format,K=(A||Vn)({...ki(U,{format:A}),account:i,accessList:c,authorizationList:u,blobs:d,blobVersionedHashes:l,data:p,gasPrice:w,maxFeePerBlobGas:g,maxFeePerGas:v,maxPriorityFeePerGas:x,nonce:C,to:a,value:F},"estimateGas");return BigInt(await e.request({method:"eth_estimateGas",params:k?[K,E??e.experimental_blockTag??"latest",k]:E?[K,E]:[K]}))}catch(a){throw Cp(a,{...t,account:i,chain:e.chain})}}async function Ec(e,t){const{abi:n,address:r,args:i,functionName:s,dataSuffix:o=typeof e.dataSuffix=="string"?e.dataSuffix:e.dataSuffix?.value,...a}=t,c=ze({abi:n,args:i,functionName:s});try{return await j(e,Sc,"estimateGas")({data:o?kt([c,o.length%2?`0x0${o.slice(2)}`:o]):c,to:r,...a})}catch(u){const d=a.account?ye(a.account):void 0;throw On(u,{abi:n,address:r,args:i,docsPath:"/docs/contract/estimateContractGas",functionName:s,sender:d?.address})}}function Bt(e,{args:t,eventName:n}={}){const r={...e,blockHash:e.blockHash?e.blockHash:null,blockNumber:e.blockNumber?BigInt(e.blockNumber):null,blockTimestamp:e.blockTimestamp?BigInt(e.blockTimestamp):e.blockTimestamp===null?null:void 0,logIndex:e.logIndex?Number(e.logIndex):null,transactionHash:e.transactionHash?e.transactionHash:null,transactionIndex:e.transactionIndex?Number(e.transactionIndex):null};return n&&(r.args=t,r.eventName=n),r}const ci="/docs/contract/decodeEventLog",Lp=new WeakMap;function kl(e){const{abi:t,data:n,eventName:r,strict:i,topics:s}=e,o=i??!0,a=s[0],c=a?.toLowerCase(),u=(()=>{if(!c)return[];const _=Km(t,Lp,qu);return _?_.get(c)??[]:t.filter(p=>qu(p)===c)})();if(u.length>0)return Dp({argTopics:s.slice(1),data:n,items:u,strict:o});const d=t.filter(_=>_.type==="event"&&"name"in _),l=vl(d,s.length,r);if(l.length>1)throw new Ic(l.map(_=>_.name));const f=l[0];if(!f)throw a?new to(a,{docsPath:ci}):new eo({docsPath:ci});return ar({argTopics:s,data:n,plan:Gr(f),strict:o})}function qu(e){if(!(e.type!=="event"||!("name"in e)||e.anonymous))return Xs(Qa(e))}function Gr(e){const{inputs:t}=e,n=t?.some(r=>!("name"in r&&r.name));return{abiItem:e,indexedInputs:t.map((r,i)=>[r,i]).filter(([r])=>"indexed"in r&&r.indexed).map(([r,i])=>[r,i,jp(r)]),isUnnamed:n,nonIndexedInputs:t.filter(r=>!("indexed"in r&&r.indexed)),selector:void 0}}function Hu(e,{data:t,eventName:n,strict:r,topics:i}){const{abiItem:s}=e,o=i[0],a="name"in s?[s]:[];if(a.length>0&&o&&!s.anonymous&&(e.selector??=Xs(Qa(s)),o.toLowerCase()===e.selector))return ar({argTopics:i.slice(1),data:t,plan:e,strict:r});if(vl(a,i.length,n).length===0)throw o?new to(o,{docsPath:ci}):new eo({docsPath:ci});return ar({argTopics:i,data:t,plan:e,strict:r})}function vl(e,t,n){return(n?e.filter(i=>i.name===n):e.every(i=>i.anonymous)?e:[]).filter(i=>i.anonymous&&Op(i)===t)}function Op(e){return e.inputs?.filter(t=>t.indexed).length??0}function Dp({argTopics:e,data:t,items:n,strict:r}){if(n.length===1)return ar({argTopics:e,data:t,plan:Gr(n[0]),strict:r});let i;for(const s of n)try{return ar({argTopics:e,data:t,plan:Gr(s),strict:!0})}catch(o){i??=o}if(r)throw i;return ar({argTopics:e,data:t,plan:Gr(n[0]),strict:!1})}function ar({argTopics:e,data:t,plan:n,strict:r}){const{abiItem:i,indexedInputs:s,isUnnamed:o,nonIndexedInputs:a}=n,{name:c,inputs:u}=i,d=o?[]:{},l=[];for(let _=0;_<s.length;_++){const[p,m,w]=s[_],g=e[_];if(!g){if(r)throw new sc({abiItem:i,param:p});l.push([p,m]);continue}d[o?m:p.name||m]=qp(p,w,g)}const f=r?a:[...l.map(([_])=>_),...a];if(f.length>0){if(t&&t!=="0x")try{const _=Pf(f,t);if(_){let p=0;if(!r)for(const[m,w]of l)d[o?w:m.name||w]=_[p++];if(o)for(let m=0;m<u.length;m++)d[m]===void 0&&p<_.length&&(d[m]=_[p++]);else for(let m=0;m<a.length;m++)d[a[m].name]=_[p++]}}catch(_){if(r)throw _ instanceof qm||_ instanceof Af?new rs({abiItem:i,data:t,params:f,size:wt(t)}):_}else if(r)throw new rs({abiItem:i,data:"0x",params:f,size:0})}return{eventName:c,args:Object.values(d).length>0?d:void 0}}function jp(e){const{type:t}=e;if(typeof t!="string")return"decode";if(t==="string"||t==="bytes"||t==="tuple"||t.match(/^(.*)\[(\d+)?\]$/))return"hashed";if(t==="address")return"address";if(no.test(t))return"bytes";const n=ro.exec(t);return n?.[1]==="uint"&&Number(n[2]??256)>48?"uint":"decode"}const Kp=/^0x[0-9a-fA-F]{64}$/;function qp(e,t,n){return t!=="decode"&&t!=="hashed"&&Kp.test(n)?t==="address"?nc(`0x${n.slice(26).toLowerCase()}`):t==="uint"?BigInt(n):n.slice(0,2+Number(e.type.slice(5))*2).toLowerCase():e.type==="string"||e.type==="bytes"||e.type==="tuple"||e.type.match(/^(.*)\[(\d+)?\]$/)?n:(Pf([e],n)||[])[0]}class Ic extends ee{constructor(t){const n=new Set(t).size===t.length;super("Ambiguous anonymous event log.",{docsPath:ci,metaMessages:[`Matched ${t.map(r=>`\`${r}\``).join(", ")}.`,"These events take the same number of indexed topics.",n?"Pass `eventName` to choose one.":"Pass an `abi` that holds only the event to decode."],name:"AbiEventAmbiguityError"})}}function Pi(e){const{abi:t,args:n,logs:r,strict:i=!0}=e,s=(()=>{if(e.eventName)return Array.isArray(e.eventName)?e.eventName:[e.eventName]})(),o=[],a=new Map;for(const d of t){if(d.type!=="event")continue;const l=Xs(d),f={...Gr(d),topic:l};if(o.push(f),d.anonymous)continue;const _=a.get(f.topic);_?_.push(f):a.set(f.topic,[f])}const c=s?o.filter(d=>d.abiItem.anonymous&&s.includes(d.abiItem.name)):o.every(d=>d.abiItem.anonymous)?o:[],u=[];for(const d of r){const l=typeof d.blockNumber=="string"?Bt(d):d,{topics:f}=l,_=a.get(f[0]?.toLowerCase()),p=(()=>{if(_)return s?_.filter(v=>s.includes(v.abiItem.name)):_;const g=c.filter(v=>v.indexedInputs.length===f.length);return g.length===1?g:[]})();if(p.length===0)continue;let m,w;for(const g of p)if(!(f.length-(g.abiItem.anonymous?0:1)<g.indexedInputs.length||g.nonIndexedInputs.length>0&&(!l.data||l.data==="0x")))try{m=Hu(g,{data:l.data,eventName:l.eventName,strict:!0,topics:f}),w=g;break}catch{}if(!m&&!i){const g=p[0];if(!g||g.abiItem.anonymous)continue;w=g;try{m=Hu(w,{data:l.data,eventName:void 0,strict:!1,topics:f})}catch{m={eventName:w.abiItem.name,args:w.isUnnamed?[]:{}}}}!m||!w||s&&!s.includes(m.eventName)||Hp({anonymous:w.abiItem.anonymous,args:m.args,inputs:w.abiItem.inputs,matchArgs:n,topics:f})&&u.push({...m,...l})}return u}function Hp(e){const{anonymous:t,args:n,inputs:r,matchArgs:i,topics:s}=e;if(!i)return!0;if(!n)return!1;const o=r.filter(l=>l.indexed).slice(0,t?s.length:s.length-1);function a(l){return l.type==="tuple"||Cf.test(l.type)}function c(l){return o.includes(l)&&a(l)}function u(l,f){return a(l)?(Array.isArray(f)?[f,...f]:[f]).filter(_=>c(l)&&typeof _=="string"||Hm(_,l)):Array.isArray(f)?f:[f]}function d(l,f,_){try{if(l.type==="address")return vt(f,_);if(o.includes(l)&&(l.type==="string"||l.type==="bytes")){const p=l.type==="string"?yt(f):Js(f);return typeof _=="string"&&Ee(p)===_.toLowerCase()}if(c(l)){const p=typeof f=="string"?f.toLowerCase():Ee(ha(l,f));return typeof _=="string"&&p===_.toLowerCase()}return a(l)?Rn([l],[f]).toLowerCase()===Rn([l],[_]).toLowerCase():typeof f=="string"&&typeof _=="string"&&no.test(l.type)?f.toLowerCase()===_.toLowerCase():ro.test(l.type)&&(typeof f=="number"||typeof f=="bigint")&&(typeof _=="number"||typeof _=="bigint")?BigInt(f)===BigInt(_):f===_}catch{return!1}}return Array.isArray(n)&&Array.isArray(i)?i.every((l,f)=>{if(l==null)return!0;const _=r[f];return _?u(_,l).some(m=>d(_,m,n[f])):!1}):typeof n=="object"&&!Array.isArray(n)&&typeof i=="object"&&!Array.isArray(i)?Object.entries(i).every(([l,f])=>{if(f==null)return!0;const _=r.find(m=>m.name===l);return _?u(_,f).some(m=>d(_,m,n[l])):!1}):!1}function ha(e,t){if(e.type==="string")return Gu(is(t));if(e.type==="bytes"){const r=t;return Gu(r.length%2?`0x0${r.slice(2)}`:r)}const n=Cf.exec(e.type);if(n){const r={...e,type:n[1]};return hn(t.map(i=>ha(r,i)))}if(e.type==="tuple"){const{components:r}=e;return hn(r.map((i,s)=>ha(i,Array.isArray(t)?t[s]:t[i.name])))}return Rn([e],[t])}function Gu(e){return Gm(e,{dir:"right",size:Math.ceil(wt(e)/32)*32})}function Tc(e){const{args:t,event:n}=e,r=e.events??(n?[n]:void 0);if(!r)return[];const i=r.flatMap(s=>mc({abi:[s],eventName:s.name,args:t}));return n?i:[i]}function Bc(e){if(!(e instanceof ee))return!0;const t=e.walk(n=>n instanceof ir||n instanceof Wt);return t?t instanceof Wt&&t.code===429||t instanceof ir&&t.status===void 0?!1:t.status!==401&&t.status!==403&&t.status!==429:!0}async function*xl(e,t){const{address:n,args:r,blockRange:i=1000n,event:s,events:o,fromBlock:a,strict:c,toBlock:u="latest"}=t;if(i<1n)throw new ee("`blockRange` must be at least 1n.");const d=typeof u=="bigint"?u:(await j(e,nt,"getBlock")({blockTag:u})).number;let l=i,f=a;for(;f<=d;){const _=f+l-1n,p=_<d?_:d,m=await j(e,fo,"getLogs")({address:n,args:r,event:s,events:o,fromBlock:f,strict:c,toBlock:p}).catch(w=>{if(f===p||!Bc(w))throw w});if(!m){l=(p-f+1n)/2n;continue}yield{endBlock:d,fromBlock:f,logs:m,toBlock:p},f=p+1n,l=l*2n<i?l*2n:i}}async function fo(e,{address:t,blockHash:n,fromBlock:r,toBlock:i,event:s,events:o,args:a,blockRange:c,strict:u}={}){if(c!==void 0){const m=[];for await(const w of xl(e,{address:t,args:a,blockRange:c,event:s,events:o,fromBlock:r,strict:u,toBlock:i}))for(const g of w.logs)m.push(g);return m}const d=u??!1,l=o??(s?[s]:void 0),f=Tc({args:o&&!s?void 0:a,event:s,events:s?void 0:o});let _;n?_=await e.request({method:"eth_getLogs",params:[{address:t,topics:f,blockHash:n}]}):_=await e.request({method:"eth_getLogs",params:[{address:t,topics:f,fromBlock:typeof r=="bigint"?H(r):r,toBlock:typeof i=="bigint"?H(i):i}]});const p=_.map(m=>Bt(m));return l?Pi({abi:l,args:a,logs:p,strict:d}):p}async function $l(e,t){const{abi:n,address:r,args:i,blockHash:s,eventName:o,fromBlock:a,toBlock:c,strict:u}=t,d=o?gf({abi:n,name:o}):void 0,l=d?.anonymous?[d]:n.filter(f=>f.type==="event"&&(!o||f.name===o));return j(e,fo,"getLogs")({address:r,args:i,blockHash:s,event:d,events:l,fromBlock:a,toBlock:c,strict:u})}const Gp="#__bigint";function Wp(e,t,n){return JSON.stringify(e,(r,i)=>typeof i=="bigint"?i.toString()+Gp:i,n)}async function Fe(e,t){const{abi:n,address:r,args:i,functionName:s,...o}=t,a=ze({abi:n,args:i,functionName:s});try{const{data:c}=await j(e,vn,"call")({...o,data:a,to:r});return Xt({abi:n,args:i,functionName:s,data:c||"0x"})}catch(c){throw On(c,{abi:n,address:r,args:i,docsPath:"/docs/contract/readContract",functionName:s})}}async function Nc(e,t){const{abi:n,address:r,args:i,functionName:s,dataSuffix:o=typeof e.dataSuffix=="string"?e.dataSuffix:e.dataSuffix?.value,...a}=t,c=a.account===void 0?e.account:a.account&&ye(a.account),u=ze({abi:n,args:i,functionName:s});try{const{data:d}=await j(e,vn,"call")({batch:!1,data:o?kt([u,o.length%2?`0x0${o.slice(2)}`:o]):u,to:r,...a,account:c}),l=Xt({abi:n,args:i,functionName:s,data:d||"0x"}),f=n.filter(_=>"name"in _&&_.name===t.functionName);return{result:l,request:{abi:f,address:r,args:i,dataSuffix:o,functionName:s,...a,account:c}}}catch(d){throw On(d,{abi:n,address:r,args:i,docsPath:"/docs/contract/simulateContract",functionName:s,sender:c?.address})}}const Sn=new Map,Ro=new Map;let Vp=0;function Nt(e,t,n){const r=++Vp,i=Sn.get(e)??{current:[]};i.current=[...i.current,{id:r,fns:t}];const s=()=>{if(!i.current.some(d=>d.id===r)||(i.current=i.current.filter(d=>d.id!==r),i.current.length>0))return;const c=Ro.get(e);Sn.delete(e),Ro.delete(e);const u=c?.();u instanceof Promise&&u.catch(()=>{})};if(i.current.length>1)return s;Sn.set(e,i);const o={};for(const c in t)o[c]=((...u)=>{for(const d of i.current)d.fns[c]?.(...u)});const a=n(o);return typeof a=="function"&&Ro.set(e,a),s}async function Cs(e,{signal:t}={}){return new Promise((n,r)=>{if(t?.aborted){r(Tt(t));return}const i=()=>t?.removeEventListener("abort",o),s=setTimeout(()=>{i(),n()},Math.min(e,2**31-1)),o=()=>{clearTimeout(s),i(),r(Tt(t))};t?.addEventListener("abort",o,{once:!0})})}function Nr(e,{emitOnBegin:t,initialWaitTime:n,interval:r}){let i=!0;const s=()=>i=!1;return(async()=>{let a;t&&(a=await e({unpoll:s}));const c=await n?.(a)??r;await Cs(c);const u=async()=>{i&&(await e({unpoll:s}),await Cs(r),u())};u()})(),s}const Yp=new Wn(8192),Zp=new Wn(8192);function Xp(e){const t=(i,s)=>({clear:()=>s.delete(i),get:()=>s.get(i),set:o=>s.set(i,o)}),n=t(e,Yp),r=t(e,Zp);return{clear:()=>{n.clear(),r.clear()},promise:n,response:r}}async function Jp(e,{cacheKey:t,cacheTime:n=Number.POSITIVE_INFINITY}){const r=Xp(t),i=r.response.get();if(i&&n>0&&Date.now()-i.created.getTime()<n)return i.data;let s=r.promise.get();s||(s=e(),r.promise.set(s));try{const o=await s;return r.promise.get()===s&&r.response.set({created:new Date,data:o}),o}finally{r.promise.get()===s&&r.promise.clear()}}const Qp=e=>`blockNumber.${e}`;async function Vt(e,{cacheTime:t=e.cacheTime}={}){const n=await Jp(()=>e.request({method:"eth_blockNumber"}),{cacheKey:Qp(e.uid),cacheTime:t});return BigInt(n)}async function lo(e,{filter:t}){const n="strict"in t&&t.strict,r=await t.request({method:"eth_getFilterChanges",params:[t.id]});if(typeof r[0]=="string")return r;const i=r.map(s=>Bt(s));return!("abi"in t)||!t.abi?i:Pi({abi:t.abi,eventName:t.eventName,logs:i,strict:n})}function Ai(e){if(e.transport.type==="fallback"){const t=e.transport.transports.find(n=>n.config.type==="webSocket"||n.config.type==="ipc");return t?t.value:e.transport}return e.transport}function _o(e){return!(e.transport.type==="webSocket"||e.transport.type==="ipc"||e.transport.type==="fallback"&&(e.transport.transports[0].config.type==="webSocket"||e.transport.transports[0].config.type==="ipc"))}async function ho(e,{filter:t}){return t.request({method:"eth_uninstallFilter",params:[t.id]})}function ey(e,t){const{abi:n,address:r,args:i,batch:s=!0,eventName:o,fromBlock:a,onError:c,onLogs:u,poll:d,pollingInterval:l=e.pollingInterval,strict:f}=t;return(typeof d<"u"?d:typeof a=="bigint"?!0:_o(e))?(()=>{const w=f??!1,g=Re(["watchContractEvent",r,i,s,e.uid,o,l,w,a]);return Nt(g,{onLogs:u,onError:c},v=>{let x=!0,C=a===void 0?void 0:a-1n,F,S=!1;const U=k=>{if(k.length!==0)if(s)v.onLogs(k);else for(const A of k)v.onLogs([A])},$=(k,A)=>j(e,$l,"getContractEvents")({abi:n,address:r,args:i,eventName:o,fromBlock:k,toBlock:A,strict:w}),E=Nr(async()=>{if(!S){try{const k=C??await j(e,Vt,"getBlockNumber")({});F=await j(e,ol,"createContractEventFilter")({abi:n,address:r,args:i,eventName:o,strict:w,fromBlock:C===void 0?void 0:C+1n}),C=k}catch{F=void 0}if(S=!0,F)return}try{if(F){const M=await j(e,lo,"getFilterChanges")({filter:F});C=M.at(-1)?.blockNumber??C,U(M);return}const k=await j(e,Vt,"getBlockNumber")({});C??=k;let A=k-C;for(;C<k;){const M=C+1n,K=C+A,q=K<k?K:k,z=await $(M,q).catch(D=>{if(M===q||!Bc(D))throw D});if(!x)return;if(!z){A=(q-M+1n)/2n;continue}C=q,U(z)}}catch(k){F&&k instanceof Ln&&(S=!1),v.onError?.(k)}},{emitOnBegin:!0,interval:l});return async()=>{x=!1,F&&await j(e,ho,"uninstallFilter")({filter:F}),E()}})})():(()=>{const w=f??!1,g=Re(["watchContractEvent",r,i,s,e.uid,o,l,w]);let v=!0,x=()=>v=!1;return Nt(g,{onLogs:u,onError:c},C=>((async()=>{try{const F=Ai(e),S=!!(o||f),U=o?mc({abi:n,eventName:o,args:i}):[],{unsubscribe:$}=await F.subscribe({params:["logs",{address:r,topics:U}],onData(E){if(!v)return;const k=E.result;try{const A=kl({abi:n,data:k.data,eventName:o,topics:k.topics,strict:f}),M=Bt(k,{args:A.args,eventName:A.eventName});C.onLogs([M])}catch(A){if(S&&(A instanceof Ic||A instanceof eo||A instanceof to))return;let M,K;if(A instanceof rs||A instanceof sc){if(f)return;M=A.abiItem.name,K=A.abiItem.inputs?.some(z=>!("name"in z&&z.name))}const q=Bt(k,{args:K?[]:{},eventName:M});C.onLogs([q])}},onError(E){C.onError?.(E)}});x=$,v||x()}catch(F){c?.(F)}})(),()=>x()))})()}class Ft extends ee{constructor({docsPath:t}={}){super(["Could not find an Account to execute with this Action.","Please provide an Account with the `account` argument on the Action, or by supplying an `account` to the Client."].join(`
`),{docsPath:t,docsSlug:"account",name:"AccountNotFoundError"})}}class In extends ee{constructor({docsPath:t,metaMessages:n,type:r}){super(`Account type "${r}" is not supported.`,{docsPath:t,metaMessages:n,name:"AccountTypeNotSupportedError"})}}function Mc({chain:e,currentChainId:t}){if(!e)throw new Wm;if(t!==e.id)throw new xf({chain:e,currentChainId:t})}async function Rc(e,{serializedTransaction:t}){return e.request({method:"eth_sendRawTransaction",params:[t]},{retryCount:0})}const Fo=new Wn(128);async function mo(e,t){const{account:n=e.account,assertChainId:r=!0,chain:i=e.chain,accessList:s,authorizationList:o,blobs:a,data:c,dataSuffix:u=typeof e.dataSuffix=="string"?e.dataSuffix:e.dataSuffix?.value,gas:d,gasPrice:l,maxFeePerBlobGas:f,maxFeePerGas:_,maxPriorityFeePerGas:p,nonce:m,type:w,value:g,...v}=t;if(typeof n>"u")throw new Ft({docsPath:"/docs/actions/wallet/sendTransaction"});const x=n?ye(n):null,C=u?kt([c??"0x",u.length%2?`0x0${u.slice(2)}`:u]):c;let F;try{kn(t);const S=await(async()=>{if(t.to)return t.to;if(t.to!==null&&o&&o.length>0&&!("signature"in o[0]))return await co({authorization:o[0]}).catch(()=>{throw new ee("`to` is required. Could not infer from `authorizationList`.")})})();if(x?.type==="json-rpc"||x===null){let U;i!==null&&(U=await j(e,xn,"getChainId")({}),r&&Mc({currentChainId:U,chain:i}));const $=e.chain?.formatters?.transactionRequest?.format,k=($||Vn)({...ki(v,{format:$}),accessList:s,account:x,authorizationList:o,blobs:a,chainId:U,data:C,gas:d,gasPrice:l,maxFeePerBlobGas:f,maxFeePerGas:_,maxPriorityFeePerGas:p,nonce:m,to:S,type:w,value:g},"sendTransaction"),A=Fo.get(e.uid),M=A?"wallet_sendTransaction":"eth_sendTransaction";try{return await e.request({method:M,params:[k]},{retryCount:0})}catch(K){if(A===!1)throw K;const q=K;if(q.name==="InvalidInputRpcError"||q.name==="InvalidParamsRpcError"||q.name==="MethodNotFoundRpcError"||q.name==="MethodNotSupportedRpcError")return await e.request({method:"wallet_sendTransaction",params:[k]},{retryCount:0}).then(z=>(Fo.set(e.uid,!0),z)).catch(z=>{const D=z;throw D.name==="MethodNotFoundRpcError"||D.name==="MethodNotSupportedRpcError"?(Fo.set(e.uid,!1),q):D});throw q}}if(x?.type==="local"){const U=(()=>{if(!x.nonceManager||typeof m<"u")return x.nonceManager;const K=x.nonceManager;return{async consume(q){F={address:q.address,chainId:q.chainId};const z=await K.consume(q);return F={...F,nonce:z},z},get(q){return K.get(q)},increment(q){return K.increment(q)},reset(q){return K.reset(q)}}})(),$=await j(e,$i,"prepareTransactionRequest")({account:x,accessList:s,authorizationList:o,blobs:a,chain:i,data:C,gas:d,gasPrice:l,maxFeePerBlobGas:f,maxFeePerGas:_,maxPriorityFeePerGas:p,nonce:m,nonceManager:U,parameters:[...Cc,"sidecars"],type:w,value:g,...v,to:S}),E=i?.serializers?.transaction,k=await x.signTransaction($,{serializer:E}),A=(i??e.chain)?.serializers?.transactionEnvelope,M=A?await A({serializedTransaction:k,transaction:$}):k;return await j(e,Rc,"sendRawTransaction")({serializedTransaction:M})}throw x?.type==="smart"?new In({metaMessages:["Consider using the `sendUserOperation` Action instead."],docsPath:"/docs/actions/bundler/sendUserOperation",type:"smart"}):new In({docsPath:"/docs/actions/wallet/sendTransaction",type:x?.type})}catch(S){throw S instanceof In?S:(F&&x?.nonceManager?.reset(F),uo(S,{...t,account:x,chain:t.chain||void 0}))}}async function Dn(e,t){return Dn.internal(e,mo,"sendTransaction",t)}(function(e){async function t(n,r,i,s){const{abi:o,account:a=n.account,address:c,args:u,functionName:d,...l}=s;if(typeof a>"u")throw new Ft({docsPath:"/docs/contract/writeContract"});const f=a?ye(a):null,_=ze({abi:o,args:u,functionName:d});try{return await j(n,r,i)({data:_,to:c,account:f,...l})}catch(p){throw On(p,{abi:o,address:c,args:u,docsPath:"/docs/contract/writeContract",functionName:d,sender:f?.address})}}e.internal=t})(Dn||(Dn={}));class ty extends ee{result;constructor(t){super(`Call bundle failed with status: ${t.statusCode}`,{name:"BundleFailedError"}),this.result=t}}function Ss(e,{delay:t=100,retryCount:n=2,shouldRetry:r=()=>!0,signal:i}={}){return new Promise((s,o)=>{const a=()=>o(Tt(i));i?.addEventListener("abort",a,{once:!0});const c=async({count:u=0}={})=>{if(i?.aborted){o(Tt(i));return}const d=async({error:l})=>{const f=typeof t=="function"?t({count:u,error:l}):t;if(f)try{await Cs(f,{signal:i})}catch(_){o(_);return}return c({count:u+1})};try{const l=await e();s(l)}catch(l){if(i?.aborted){o(Tt(i));return}if(io(l)){o(l);return}if(u<n&&await r({count:u,error:l}))return d({error:l});o(l)}};c().catch(o).finally(()=>i?.removeEventListener("abort",a))})}const Pl={"0x0":"reverted","0x1":"success"};function Fc(e,t){const n={...e,blockNumber:e.blockNumber?BigInt(e.blockNumber):null,contractAddress:e.contractAddress?e.contractAddress:null,cumulativeGasUsed:e.cumulativeGasUsed?BigInt(e.cumulativeGasUsed):null,effectiveGasPrice:e.effectiveGasPrice?BigInt(e.effectiveGasPrice):null,gasUsed:e.gasUsed?BigInt(e.gasUsed):null,logs:e.logs?e.logs.map(r=>Bt(r)):null,to:e.to?e.to:null,transactionIndex:e.transactionIndex?Oe(e.transactionIndex):null,status:e.status?Pl[e.status]:null,type:e.type?_l[e.type]||e.type:null};return e.blobGasPrice&&(n.blobGasPrice=BigInt(e.blobGasPrice)),e.blobGasUsed&&(n.blobGasUsed=BigInt(e.blobGasUsed)),n}const Al="0x5792579257925792579257925792579257925792579257925792579257925792",Cl=H(0,{size:32});async function Sl(e,t){const{account:n=e.account,chain:r=e.chain,experimental_fallback:i,experimental_fallbackDelay:s=32,forceAtomic:o=!1,id:a,version:c="2.0.0"}=t,u=n?ye(n):null;let d=t.capabilities;e.dataSuffix&&!t.capabilities?.dataSuffix&&(typeof e.dataSuffix=="string"?d={...t.capabilities,dataSuffix:{value:e.dataSuffix,optional:!0}}:d={...t.capabilities,dataSuffix:{value:e.dataSuffix.value,...e.dataSuffix.required?{}:{optional:!0}}});const l=t.calls.map(f=>{const _=f,p=_.abi?ze({abi:_.abi,functionName:_.functionName,args:_.args}):_.data;return{data:_.dataSuffix?kt([p??"0x",_.dataSuffix.length%2?`0x0${_.dataSuffix.slice(2)}`:_.dataSuffix]):p,to:_.to,value:_.value?H(_.value):void 0}});try{const f=await e.request({method:"wallet_sendCalls",params:[{atomicRequired:o,calls:l,capabilities:d,chainId:H(r.id),from:u?.address,id:a,version:c}]},{retryCount:0});return typeof f=="string"?{id:f}:f}catch(f){const _=f;if(i&&(_.name==="MethodNotFoundRpcError"||_.name==="MethodNotSupportedRpcError"||_.name==="UnknownRpcError"||_.details.toLowerCase()==="this request method is not supported"||_.details.toLowerCase().includes("does not exist / is not available")||_.details.toLowerCase().includes("missing or invalid. request()")||_.details.toLowerCase().includes("did not match any variant of untagged enum")||_.details.toLowerCase().includes("account upgraded to unsupported contract")||_.details.toLowerCase().includes("eip-7702 not supported")||_.details.toLowerCase().includes("unsupported wc_ method")||_.details.toLowerCase().includes("feature toggled misconfigured")||_.details.toLowerCase().includes("jsonrpcengine: response has no error or result for request"))){if(d&&Object.values(d).some(g=>!g.optional)){const g="non-optional `capabilities` are not supported on fallback to `eth_sendTransaction`.";throw new ii(new ee(g,{details:g}))}if(o&&l.length>1){const w="`forceAtomic` is not supported on fallback to `eth_sendTransaction`.";throw new si(new ee(w,{details:w}))}const p=[];for(const w of l){try{const g=await j(e,mo,"sendTransaction")({account:u,chain:r,data:w.data,to:w.to,value:w.value?it(w.value):void 0});p.push({status:"fulfilled",value:g})}catch(g){p.push({reason:g,status:"rejected"})}s>0&&await new Promise(g=>setTimeout(g,s))}if(p.every(w=>w.status==="rejected"))throw p[0].reason;const m=p.map(w=>w.status==="fulfilled"?w.value:Cl);return{id:kt([...m,H(r.id,{size:32}),Al])}}throw uo(f,{...t,account:u,chain:t.chain})}}async function El(e,t){async function n(d){if(d.endsWith(Al.slice(2))){const f=Fn(ss(d,-64,-32)),_=ss(d,0,-64).slice(2).match(/.{1,64}/g),p=await Promise.all(_.map(w=>Cl.slice(2)!==w?e.request({method:"eth_getTransactionReceipt",params:[`0x${w}`]},{dedupe:!0}):void 0)),m=p.some(w=>w===null)?100:p.every(w=>w?.status==="0x1")?200:p.every(w=>w?.status!=="0x1")?500:600;return{atomic:!1,chainId:Oe(f),receipts:p.filter(Boolean),status:m,version:"2.0.0"}}return e.request({method:"wallet_getCallsStatus",params:[d]})}const{atomic:r=!1,chainId:i,receipts:s,version:o="2.0.0",...a}=await n(t.id),[c,u]=(()=>{const d=a.status;return d>=100&&d<200?["pending",d]:d>=200&&d<300?["success",d]:d>=300&&d<700?["failure",d]:d==="CONFIRMED"?["success",200]:d==="PENDING"?["pending",100]:[void 0,d]})();return{...a,atomic:r,chainId:i?Oe(i):void 0,receipts:s?.map(d=>({...d,blockNumber:it(d.blockNumber),gasUsed:it(d.gasUsed),status:Pl[d.status]}))??[],statusCode:u,status:c,version:o}}const Wu=new WeakMap;let ny=0;function Vu(e){let t=Wu.get(e);return t===void 0&&(t=++ny,Wu.set(e,t)),t}async function Il(e,t){const{id:n,pollingInterval:r=e.pollingInterval,status:i=({statusCode:m})=>m===200||m>=300,retryCount:s=4,retryDelay:o=({count:m})=>~~(1<<m)*200,timeout:a=6e4,throwOnFailure:c=!1}=t,u=Re(["waitForCallsStatus",e.uid,n,{pollingInterval:r,retryCount:s,retryDelay:typeof t.retryDelay=="function"?["function",Vu(t.retryDelay)]:t.retryDelay,status:t.status?Vu(t.status):void 0,throwOnFailure:c}]),{promise:d,resolve:l,reject:f}=Sf();let _;const p=Nt(u,{resolve:l,reject:f},m=>{const w=Nr(async()=>{const g=v=>{w(),v(),p()};try{const v=await Ss(async()=>{const x=await j(e,El,"getCallsStatus")({id:n});if(c&&x.status==="failure")throw new ty(x);return x},{retryCount:s,delay:o});if(!i(v))return;g(()=>m.resolve(v))}catch(v){g(()=>m.reject(v))}},{interval:r,emitOnBegin:!0});return w});return _=a?setTimeout(()=>{p(),f(new ry({id:n}))},a):void 0,await d.finally(()=>{clearTimeout(_),p()})}class ry extends ee{constructor({id:t}){super(`Timed out while waiting for call bundle with id "${t}" to be confirmed.`,{name:"WaitForCallsStatusTimeoutError"})}}const ma=256;let Di=ma,ji;function bo(e=11){if(!ji||Di+e>ma*2){ji="",Di=0;for(let t=0;t<ma;t++)ji+=(256+Math.random()*256|0).toString(16).substring(1)}return ji.substring(Di,Di+++e)}function Tl(e){const{batch:t,chain:n,ccipRead:r,dataSuffix:i,key:s="base",name:o="Base Client",tokens:a,type:c="base"}=e,u=e.experimental_blockTag??(typeof n?.experimental_preconfirmationTime=="number"?"pending":void 0),d=n?.blockTime??12e3,l=Math.min(Math.max(Math.floor(d/2),500),4e3),f=e.pollingInterval??l,_=e.cacheTime??Math.min(f,Math.floor(d/2)),p=e.account?ye(e.account):void 0,{config:m,request:w,value:g}=e.transport({account:p,chain:n,pollingInterval:f}),v={...m,...g},x={account:p,batch:t,cacheTime:_,ccipRead:r,chain:n,dataSuffix:i,key:s,name:o,pollingInterval:f,request:w,tokens:a,transport:v,type:c,uid:bo(),...u?{experimental_blockTag:u}:{}};return Bl(x)}const Yu=new WeakSet;let iy=0;function Bl(e){function t(r,i){return s=>{const o=s(r);for(const d in e)d!=="scope"&&delete o[d];const a={...r,...o};for(const d in o){const l=r[d],f=o[d];Zu(l)&&Zu(f)&&(a[d]={...l,...f})}const c=[...i,s],{scope:u}=a;return Object.assign(a,{extend:t(a,c),scope:typeof u=="function"&&Yu.has(u)?n(c):u})}}function n(r){const i=new WeakMap,s=(o={})=>{const a=o.signal&&i.get(o.signal);if(a)return a;const c=`scope.${iy++}`,u=new AbortController,{signal:d}=o;d?.aborted?u.abort(d.reason):d?.addEventListener("abort",()=>u.abort(d.reason),{once:!0});const l=(_,p)=>e.request(_,{...p,signal:p?.signal??u.signal,uid:p?.uid??c}),f=r.reduce((_,p)=>_.extend(p),Bl({...e,request:l,uid:c}));return d&&i.set(d,f),f};return Yu.add(s),s}return Object.assign(e,{extend:t(e,[]),scope:n([])})}function Zu(e){if(typeof e!="object"||e===null)return!1;const t=Object.getPrototypeOf(e);return t===Object.prototype||t===null}function sn(e,t){const n=(r={})=>t(e,r);for(const r of["call","calls","callWithPeriod","estimateGas","prepare","prepareRecipient","predict","simulate"])if(Object.hasOwn(t,r)){const i=t[r];n[r]=(s={})=>i.length===1?i(s):i(e,s)}for(const r of["extractEvent","extractEvents"])Object.hasOwn(t,r)&&(n[r]=t[r]);return n}function Uc(e){if(!(e instanceof ee))return!1;const t=e.walk(n=>n instanceof sa);return t instanceof sa?t.data?.errorName==="HttpError"||t.data?.errorName==="ResolverError"||t.data?.errorName==="ResolverNotContract"||t.data?.errorName==="ResolverNotFound"||t.data?.errorName==="ReverseAddressMismatch"||t.data?.errorName==="UnsupportedResolverProfile":!1}function Nl(e){if(e.length!==66||e.indexOf("[")!==0||e.indexOf("]")!==65)return null;const t=`0x${e.slice(1,65)}`;return _n(t)?t:null}function ba(e){let t=new Uint8Array(32).fill(0);if(!e)return $e(t);const n=e.split(".");for(let r=n.length-1;r>=0;r-=1){const i=Nl(n[r]),s=i?Js(i):Ee(yt(n[r]),"bytes");t=Ee(kt([t,s]),"bytes")}return $e(t)}function sy(e){return`[${e.slice(2)}]`}function oy(e){const t=new Uint8Array(32).fill(0);return e?Nl(e)||Ee(yt(e)):$e(t)}function zc(e){const t=e.replace(/^\.|\.$/gm,"");if(t.length===0)return new Uint8Array(1);const n=new Uint8Array(yt(t).byteLength+2);let r=0;const i=t.split(".");for(let s=0;s<i.length;s++){let o=yt(i[s]);o.byteLength>255&&(o=yt(sy(oy(i[s])))),n[r]=o.length,n.set(o,r+1),r+=o.length+1}return n.byteLength!==r+1?n.slice(0,r+1):n}async function ay(e,t){const{blockNumber:n,blockTag:r,coinType:i,name:s,gatewayUrls:o,strict:a}=t,{chain:c}=e,u=(()=>{if(t.universalResolverAddress)return t.universalResolverAddress;if(!c)throw new Error("client chain not configured. universalResolverAddress is required.");return vi({blockNumber:n,chain:c,contract:"ensUniversalResolver"})})(),d=c?.ensTlds;if(d&&!d.some(f=>s.endsWith(f)))return null;const l=i!=null?[ba(s),BigInt(i)]:[ba(s)];try{const f=ze({abi:Ef,functionName:"addr",args:l}),_={address:u,abi:If,functionName:"resolveWithGateways",args:[rt(zc(s)),f,o??[oc]],blockNumber:n,blockTag:r},m=await j(e,Fe,"readContract")(_);if(m[0]==="0x")return null;const w=cy({coinType:i,data:m[0],args:l});return w==="0x"||Fn(w)==="0x00"?null:w}catch(f){if(a)throw f;if(Uc(f))return null;throw f}}function cy({coinType:e,data:t,args:n}){try{return Xt({abi:Ef,args:n,functionName:"addr",data:t})}catch(r){if(e==null)throw r;const i=20,s=32,o=Fn(t),a=wt(o),c=wt(t);if((e===60n||e>=0x80000000n&&e<=0xffffffffn)&&(c===i||c===s)&&a<i)return Un(Tf(o,{size:i}));if(a===i)return Un(o);throw r}}const Lr="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",uy=(()=>{const e=new Uint8Array(256);for(let t=0;t<64;t++)e[Lr.charCodeAt(t)]=t;return e[45]=62,e[95]=63,e})(),Xu=Uint8Array.prototype.toBase64;function dy(e,t={}){const{pad:n=!0,url:r=!1}=t;if(Xu&&e instanceof Uint8Array&&e.length>0)return Xu.call(e,{alphabet:r?"base64url":"base64",omitPadding:!n});let i="";for(let o=0;o<e.length;o+=3){const a=e[o]<<16|e[o+1]<<8|e[o+2];i+=Lr[a>>18]+Lr[a>>12&63]+Lr[a>>6&63]+Lr[a&63]}const s=e.length%3;return s&&(i=i.slice(0,s-3)+(n?"==".slice(s-1):"")),r&&(i=i.replaceAll("+","-").replaceAll("/","_")),i}function fy(e,t={}){return dy(Vm(e),t)}function ly(e){let t=e.length;for(;e.charCodeAt(t-1)===61;)t--;const n=new Uint8Array((t>>2)*3+(t%4&&t%4-1));for(let r=0,i=0,s=0,o=0;r<t;r++)o=o<<6|(uy[e.charCodeAt(r)]??0),s+=6,s>=8&&(n[i++]=o>>(s-=8));return n}function _y(e){return Bf(ly(e))}class hy extends ee{constructor({data:t}){super("Unable to extract image from metadata. The metadata may be malformed or invalid.",{metaMessages:["- Metadata must be a JSON object with at least an `image`, `image_url` or `image_data` property.","",`Provided data: ${JSON.stringify(t)}`],name:"EnsAvatarInvalidMetadataError"})}}class Fr extends ee{constructor({reason:t}){super(`ENS NFT avatar URI is invalid. ${t}`,{name:"EnsAvatarInvalidNftUriError"})}}class Lc extends ee{constructor({uri:t}){super(`Unable to resolve ENS avatar URI "${t}". The URI may be malformed, invalid, or does not respond with a valid image.`,{name:"EnsAvatarUriResolutionError"})}}class my extends ee{constructor({namespace:t}){super(`ENS NFT avatar namespace "${t}" is not supported. Must be "erc721" or "erc1155".`,{name:"EnsAvatarUnsupportedNamespaceError"})}}const by=/(?<protocol>https?:\/\/[^/]*|ipfs:\/|ipns:\/|ar:\/)?(?<root>\/)?(?<subpath>ipfs\/|ipns\/)?(?<target>[\w\-.]+)(?<subtarget>\/.*)?/,py=/^(Qm[1-9A-HJ-NP-Za-km-z]{44,}|b[A-Za-z2-7]{58,}|B[A-Z2-7]{58,}|z[1-9A-HJ-NP-Za-km-z]{48,}|F[0-9A-F]{50,})(\/(?<target>[\w\-.]+))?(?<subtarget>\/.*)?$/,yy=/^data:([a-zA-Z\-/+]*);base64,([^"].*)/,gy=/^data:([a-zA-Z\-/+]*)?(;[a-zA-Z0-9].*?)?(,)/,Ml=1e4,wy=10485760;async function ky(e,{timeout:t=Ml}={}){try{const n=await ac(({signal:r})=>fetch(e,{method:"HEAD",...r?{signal:r}:{}}),{errorInstance:new Qr({body:{},url:e}),signal:!0,timeout:t});return n.status===200?n.headers.get("content-type")?.startsWith("image/"):!1}catch(n){return n instanceof Qr||typeof n=="object"&&typeof n.response<"u"||!Object.hasOwn(globalThis,"Image")?!1:new Promise(r=>{const i=new Image;i.onload=()=>{r(!0)},i.onerror=()=>{r(!1)},i.src=e})}}function Ju(e,t){return e?e.endsWith("/")?e.slice(0,-1):e:t}function Rl({uri:e,gatewayUrls:t}){const n=yy.test(e);if(n)return{uri:e,isOnChain:!0,isEncoded:n};const r=Ju(t?.ipfs,"https://ipfs.io"),i=Ju(t?.arweave,"https://arweave.net"),s=e.match(by),{protocol:o,subpath:a,target:c,subtarget:u=""}=s?.groups||{},d=o==="ipns:/"||a==="ipns/",l=o==="ipfs:/"||a==="ipfs/"||py.test(e);if(e.startsWith("http")&&!((d||l)&&t?.ipfs)){let _=e;return t?.arweave&&(_=e.replace(/https:\/\/arweave.net/g,i)),{uri:_,isOnChain:!1,isEncoded:!1}}if((d||l)&&c)return{uri:`${r}/${d?"ipns":"ipfs"}/${c}${u}`,isOnChain:!1,isEncoded:!1};if(o==="ar:/"&&c)return{uri:`${i}/${c}${u||""}`,isOnChain:!1,isEncoded:!1};let f=e.replace(gy,"");if(f.startsWith("<svg")&&(f=`data:image/svg+xml;base64,${fy(f)}`),f.startsWith("data:")||f.startsWith("{"))return{uri:f,isOnChain:!0,isEncoded:!1};throw new Lc({uri:e})}function Fl(e){if(typeof e!="object"||!("image"in e)&&!("image_url"in e)&&!("image_data"in e))throw new hy({data:e});return e.image||e.image_url||e.image_data}async function vy({gatewayUrls:e,timeout:t=Ml,uri:n}){try{const r=await ac(async({signal:s})=>{const o=await fetch(n,s?{signal:s}:{});return Nf(o,{maxResponseBodySize:wy})},{errorInstance:new Qr({body:{},url:n}),signal:!0,timeout:t});return await Oc({gatewayUrls:e,uri:Fl(JSON.parse(r))})}catch{throw new Lc({uri:n})}}async function Oc({gatewayUrls:e,uri:t}){const{uri:n,isOnChain:r}=Rl({uri:t,gatewayUrls:e});if(r||await ky(n))return n;throw new Lc({uri:t})}function xy(e){let t=e;t.startsWith("did:nft:")&&(t=t.replace("did:nft:","").replace(/_/g,"/"));const[n,r,i]=t.split("/"),[s,o]=n.split(":"),[a,c]=r.split(":");if(!s||s.toLowerCase()!=="eip155")throw new Fr({reason:"Only EIP-155 supported"});if(!o)throw new Fr({reason:"Chain ID not found"});if(!c)throw new Fr({reason:"Contract address not found"});if(!i)throw new Fr({reason:"Token ID not found"});if(!a)throw new Fr({reason:"ERC namespace not found"});return{chainID:Number.parseInt(o,10),namespace:a.toLowerCase(),contractAddress:c,tokenID:i}}async function $y(e,{nft:t}){if(t.namespace==="erc721")return Fe(e,{address:t.contractAddress,abi:[{name:"tokenURI",type:"function",stateMutability:"view",inputs:[{name:"tokenId",type:"uint256"}],outputs:[{name:"",type:"string"}]}],functionName:"tokenURI",args:[BigInt(t.tokenID)]});if(t.namespace==="erc1155")return Fe(e,{address:t.contractAddress,abi:[{name:"uri",type:"function",stateMutability:"view",inputs:[{name:"_id",type:"uint256"}],outputs:[{name:"",type:"string"}]}],functionName:"uri",args:[BigInt(t.tokenID)]});throw new my({namespace:t.namespace})}function Py({nft:e,uri:t}){const n=e.namespace==="erc1155"?H(BigInt(e.tokenID),{size:32}).slice(2):e.tokenID;return t.replace(/(?:0x)?{id}/g,n)}async function Ay(e,{gatewayUrls:t,record:n}){return/eip155:/i.test(n)?Cy(e,{gatewayUrls:t,record:n}):Oc({uri:n,gatewayUrls:t})}async function Cy(e,{gatewayUrls:t,record:n}){const r=xy(n),i=await $y(e,{nft:r}),{uri:s,isOnChain:o,isEncoded:a}=Rl({uri:i,gatewayUrls:t});if(o&&(s.includes("data:application/json;base64,")||s.startsWith("{"))){const c=a?_y(s.replace("data:application/json;base64,","").replace(/\s/g,"")):s,u=JSON.parse(c);return Oc({uri:Fl(u),gatewayUrls:t})}return vy({gatewayUrls:t,uri:Py({nft:r,uri:s})})}async function Ul(e,t){const{blockNumber:n,blockTag:r,key:i,name:s,gatewayUrls:o,strict:a}=t,{chain:c}=e,u=(()=>{if(t.universalResolverAddress)return t.universalResolverAddress;if(!c)throw new Error("client chain not configured. universalResolverAddress is required.");return vi({blockNumber:n,chain:c,contract:"ensUniversalResolver"})})(),d=c?.ensTlds;if(d&&!d.some(l=>s.endsWith(l)))return null;try{const l={address:u,abi:If,args:[rt(zc(s)),ze({abi:Bu,functionName:"text",args:[ba(s),i]}),o??[oc]],functionName:"resolveWithGateways",blockNumber:n,blockTag:r},_=await j(e,Fe,"readContract")(l);if(_[0]==="0x")return null;const p=Xt({abi:Bu,functionName:"text",data:_[0]});return p===""?null:p}catch(l){if(a)throw l;if(Uc(l))return null;throw l}}async function Sy(e,{blockNumber:t,blockTag:n,assetGatewayUrls:r,name:i,gatewayUrls:s,strict:o,universalResolverAddress:a}){const c=await j(e,Ul,"getEnsText")({blockNumber:t,blockTag:n,key:"avatar",name:i,universalResolverAddress:a,gatewayUrls:s,strict:o});if(!c)return null;try{return await Ay(e,{record:c,gatewayUrls:r})}catch{return null}}async function Ey(e,t){const{address:n,blockNumber:r,blockTag:i,coinType:s=60n,gatewayUrls:o,strict:a}=t,{chain:c}=e,u=(()=>{if(t.universalResolverAddress)return t.universalResolverAddress;if(!c)throw new Error("client chain not configured. universalResolverAddress is required.");return vi({blockNumber:r,chain:c,contract:"ensUniversalResolver"})})();try{const d={address:u,abi:Ym,args:[n,s,o??[oc]],functionName:"reverseWithGateways",blockNumber:r,blockTag:i},l=j(e,Fe,"readContract"),[f]=await l(d);return f||null}catch(d){if(a)throw d;if(Uc(d))return null;throw d}}async function Iy(e,t){const{blockNumber:n,blockTag:r,name:i}=t,{chain:s}=e,o=(()=>{if(t.universalResolverAddress)return t.universalResolverAddress;if(!s)throw new Error("client chain not configured. universalResolverAddress is required.");return vi({blockNumber:n,chain:s,contract:"ensUniversalResolver"})})(),a=s?.ensTlds;if(a&&!a.some(u=>i.endsWith(u)))throw new Error(`${i} is not a valid ENS TLD (${a?.join(", ")}) for chain "${s.name}" (id: ${s.id}).`);const[c]=await j(e,Fe,"readContract")({address:o,abi:[{inputs:[{type:"bytes"}],name:"findResolver",outputs:[{type:"address"},{type:"bytes32"},{type:"uint256"}],stateMutability:"view",type:"function"}],functionName:"findResolver",args:[rt(zc(i))],blockNumber:n,blockTag:r});return c}async function Ty(e,t){const{account:n=e.account,authorizationList:r,blockNumber:i,blockTag:s="latest",blobVersionedHashes:o,blobs:a,data:c,gas:u,gasPrice:d,maxFeePerBlobGas:l,maxFeePerGas:f,maxPriorityFeePerGas:_,to:p,value:m,...w}=t,g=n?ye(n):void 0;try{kn(t);const x=(typeof i=="bigint"?H(i):void 0)||s,C=e.chain?.formatters?.transactionRequest?.format,S=(C||Vn)({...ki(w,{format:C}),account:g,authorizationList:r,blobVersionedHashes:o,blobs:a,data:c,gas:u,gasPrice:d,maxFeePerBlobGas:l,maxFeePerGas:f,maxPriorityFeePerGas:_,to:p,value:m},"createAccessList"),U=await e.request({method:"eth_createAccessList",params:[S,x]});if(U.error)throw new ee(U.error,{details:U.error});return{accessList:U.accessList,gasUsed:BigInt(U.gasUsed)}}catch(v){throw Zm(v,{...t,account:g,chain:e.chain})}}async function By(e){const t=ao(e,{method:"eth_newBlockFilter"}),n=await e.request({method:"eth_newBlockFilter"});return{id:n,request:t(n),type:"block"}}async function zl(e,{address:t,args:n,event:r,events:i,fromBlock:s,strict:o,toBlock:a}={}){const c=i??(r?[r]:void 0),u=ao(e,{method:"eth_newFilter"}),d=Tc({args:n,event:r,events:i}),l=await e.request({method:"eth_newFilter",params:[{address:t,fromBlock:typeof s=="bigint"?H(s):s,toBlock:typeof a=="bigint"?H(a):a,...d.length?{topics:d}:{}}]});return{abi:c,args:n,eventName:r?r.name:void 0,fromBlock:s,id:l,request:u(l),strict:!!o,toBlock:a,type:"event"}}async function Ll(e){const t=ao(e,{method:"eth_newPendingTransactionFilter"}),n=await e.request({method:"eth_newPendingTransactionFilter"});return{id:n,request:t(n),type:"transaction"}}async function Ny(e,{address:t,blockHash:n,blockNumber:r,blockTag:i=e.experimental_blockTag??"latest",requireCanonical:s}){const o=Ir({blockHash:n,blockNumber:r,blockTag:i,requireCanonical:s});if(e.batch?.multicall&&e.chain?.contracts?.multicall3){const c=e.chain.contracts.multicall3.address,u=ze({abi:dr,functionName:"getEthBalance",args:[t]}),{data:d}=await j(e,vn,"call")({to:c,data:u,blockHash:n,blockNumber:r,blockTag:i,requireCanonical:s});return Xt({abi:dr,functionName:"getEthBalance",args:[t],data:d||"0x"})}const a=await e.request({method:"eth_getBalance",params:[t,o]});return BigInt(a)}async function My(e){const t=await e.request({method:"eth_blobBaseFee"});return BigInt(t)}function Ry(e){return e.map(t=>({address:t.address,storageChanges:(t.storageChanges??[]).map(n=>({key:n.key,changes:(n.changes??[]).map(r=>({index:Oe(r.index),value:r.value}))})),storageReads:t.storageReads??[],balanceChanges:(t.balanceChanges??[]).map(n=>({index:Oe(n.index),value:BigInt(n.value)})),nonceChanges:(t.nonceChanges??[]).map(n=>({index:Oe(n.index),value:Oe(n.value)})),codeChanges:(t.codeChanges??[]).map(n=>({index:Oe(n.index),code:n.code}))}))}async function Fy(e,{blockHash:t,blockNumber:n,blockTag:r=e.experimental_blockTag??"latest"}={}){const i=n!==void 0?H(n):void 0,s=await e.request({method:"eth_getBlockAccessList",params:[t||i||r]},{dedupe:!!(t||i)});return s?Ry(s):null}async function Uy(e,{blockHash:t,blockNumber:n,blockTag:r=e.experimental_blockTag??"latest"}={}){const i=n!==void 0?H(n):void 0,s=await e.request({method:"eth_getBlockReceipts",params:[t||i||r]},{dedupe:!!(t||i)});if(!s)throw new yc({blockHash:t,blockNumber:n});const o=e.chain?.formatters?.transactionReceipt?.format||Fc;return s.map(a=>o(a,"getBlockReceipts"))}async function zy(e,{blockHash:t,blockNumber:n,blockTag:r="latest"}={}){const i=n!==void 0?H(n):void 0;let s;return t?s=await e.request({method:"eth_getBlockTransactionCountByHash",params:[t]},{dedupe:!0}):s=await e.request({method:"eth_getBlockTransactionCountByNumber",params:[i||r]},{dedupe:!!i}),Oe(s)}async function Es(e,{address:t,blockHash:n,blockNumber:r,blockTag:i="latest",requireCanonical:s}){const o=Ir({blockHash:n,blockNumber:r,blockTag:i,requireCanonical:s}),a=await e.request({method:"eth_getCode",params:[t,o]},{dedupe:typeof r=="bigint"||n!==void 0});if(a!=="0x")return a}async function Ly(e,{address:t,blockNumber:n,blockTag:r="latest"}){const i=await j(e,Es,"getCode")({address:t,...n!==void 0?{blockNumber:n}:{blockTag:r}});if(i&&wt(i)===23&&i.startsWith("0xef0100"))return Un(Mf(i,3,23))}class Oy extends ee{constructor({address:t}){super(`No EIP-712 domain found on contract "${t}".`,{metaMessages:["Ensure that:",`- The contract is deployed at the address "${t}".`,"- `eip712Domain()` function exists on the contract.","- `eip712Domain()` function matches signature to ERC-5267 specification."],name:"Eip712DomainNotFoundError"})}}async function Dy(e,t){const{address:n,factory:r,factoryData:i}=t;try{const[s,o,a,c,u,d,l]=await j(e,Fe,"readContract")({abi:Xm,address:n,functionName:"eip712Domain",factory:r,factoryData:i});return{domain:{name:o,version:a,chainId:Number(c),verifyingContract:u,salt:d},extensions:l,fields:s}}catch(s){const o=s;throw o.name==="ContractFunctionExecutionError"&&o.cause.name==="ContractFunctionZeroDataError"?new Oy({address:n}):o}}function jy(e){const{baseFeePerBlobGas:t,blobGasUsedRatio:n}=e;return{...t&&{baseFeePerBlobGas:t.map(r=>BigInt(r))},baseFeePerGas:e.baseFeePerGas.map(r=>BigInt(r)),...n&&{blobGasUsedRatio:n},gasUsedRatio:e.gasUsedRatio,oldestBlock:BigInt(e.oldestBlock),reward:e.reward?.map(r=>r.map(i=>BigInt(i)))}}async function Ky(e,{blockCount:t,blockNumber:n,blockTag:r="latest",rewardPercentiles:i}){const s=typeof n=="bigint"?H(n):void 0,o=await e.request({method:"eth_feeHistory",params:[H(t),s||r,i]},{dedupe:!!s});return jy(o)}async function qy(e,{filter:t}){const n=t.strict??!1,i=(await t.request({method:"eth_getFilterLogs",params:[t.id]})).map(s=>Bt(s));return t.abi?Pi({abi:t.abi,eventName:t.eventName,logs:i,strict:n}):i}function Hy(e){const{authorizationList:t}=e;if(t)for(const n of t){const{chainId:r}=n,i=n.address;if(!ut(i))throw new mn({address:i});if(r<0)throw new so({chainId:r})}Dc(e)}function Gy(e){const{blobVersionedHashes:t}=e;if(t){if(t.length===0)throw new yl;for(const n of t){const r=wt(n),i=Oe(Mf(n,0,1));if(r!==32)throw new Fp({hash:n,size:r});if(i!==pl)throw new Up({hash:n,version:i})}}Dc(e)}function Dc(e){const{chainId:t,maxPriorityFeePerGas:n,maxFeePerGas:r,to:i}=e;if(t<=0)throw new so({chainId:t});if(i&&!ut(i))throw new mn({address:i});if(r&&r>fr)throw new cc({maxFeePerGas:r});if(hr(e.gas),hr(e.value),typeof n=="bigint"&&typeof r=="bigint"&&n>r)throw new Jm({maxFeePerGas:r,maxPriorityFeePerGas:n})}function Wy(e){const{chainId:t,maxPriorityFeePerGas:n,gasPrice:r,maxFeePerGas:i,to:s}=e;if(t<=0)throw new so({chainId:t});if(s&&!ut(s))throw new mn({address:s});if(n||i)throw new ee("`maxFeePerGas`/`maxPriorityFeePerGas` is not a valid EIP-2930 Transaction attribute.");if(r&&r>fr)throw new cc({maxFeePerGas:r});hr(e.gas),hr(e.value)}function Vy(e){const{chainId:t,maxPriorityFeePerGas:n,gasPrice:r,maxFeePerGas:i,to:s}=e;if(s&&!ut(s))throw new mn({address:s});if(typeof t<"u"&&t<=0)throw new so({chainId:t});if(n||i)throw new ee("`maxFeePerGas`/`maxPriorityFeePerGas` is not a valid Legacy Transaction attribute.");if(r&&r>fr)throw new cc({maxFeePerGas:r});hr(e.gas),hr(e.value)}function hr(e){if(typeof e=="bigint"&&e>fr)throw new Qm({max:fr.toString(),min:"0",size:32,value:e.toString()})}function po(e){if(!e||e.length===0)return[];const t=[];for(let n=0;n<e.length;n++){const{address:r,storageKeys:i}=e[n];for(let s=0;s<i.length;s++)if(i[s].length-2!==64)throw new eb({storageKey:i[s]});if(!ut(r,{strict:!1}))throw new mn({address:r});t.push([r,i])}return t}function Yy(e,t){const n=wl(e);return n==="eip1559"?Jy(e,t):n==="eip2930"?Qy(e,t):n==="eip4844"?Xy(e,t):n==="eip7702"?Zy(e,t):eg(e,t)}function Zy(e,t){const{authorizationList:n,chainId:r,gas:i,nonce:s,to:o,value:a,maxFeePerGas:c,maxPriorityFeePerGas:u,accessList:d,data:l}=e;Hy(e);const f=po(d),_=tg(n);return hn(["0x04",bn([H(r),s?H(s):"0x",u?H(u):"0x",c?H(c):"0x",i?H(i):"0x",o??"0x",a?H(a):"0x",l??"0x",f,_,...Ci(e,t)])])}function Xy(e,t){const{chainId:n,gas:r,nonce:i,to:s,value:o,maxFeePerBlobGas:a,maxFeePerGas:c,maxPriorityFeePerGas:u,accessList:d,data:l}=e;Gy(e);let f=e.blobVersionedHashes,_=e.sidecars;if(e.blobs&&(typeof f>"u"||typeof _>"u")){const x=typeof e.blobs[0]=="string"?e.blobs:e.blobs.map(S=>$e(S)),C=e.kzg,F=xc({blobs:x,kzg:C});if(typeof f>"u"&&(f=hl({commitments:F})),typeof _>"u"){const S=$c({blobs:x,commitments:F,kzg:C});_=gl({blobs:x,commitments:F,proofs:S})}}const p=po(d),m=[H(n),i?H(i):"0x",u?H(u):"0x",c?H(c):"0x",r?H(r):"0x",s??"0x",o?H(o):"0x",l??"0x",p,a?H(a):"0x",f??[],...Ci(e,t)],w=[],g=[],v=[];if(_)for(let x=0;x<_.length;x++){const{blob:C,commitment:F,proof:S}=_[x];w.push(C),g.push(F),v.push(S)}return hn(["0x03",bn(_?[m,w,g,v]:m)])}function Jy(e,t){const{chainId:n,gas:r,nonce:i,to:s,value:o,maxFeePerGas:a,maxPriorityFeePerGas:c,accessList:u,data:d}=e;Dc(e);const l=po(u),f=[H(n),i?H(i):"0x",c?H(c):"0x",a?H(a):"0x",r?H(r):"0x",s??"0x",o?H(o):"0x",d??"0x",l,...Ci(e,t)];return hn(["0x02",bn(f)])}function Qy(e,t){const{chainId:n,gas:r,data:i,nonce:s,to:o,value:a,accessList:c,gasPrice:u}=e;Wy(e);const d=po(c),l=[H(n),s?H(s):"0x",u?H(u):"0x",r?H(r):"0x",o??"0x",a?H(a):"0x",i??"0x",d,...Ci(e,t)];return hn(["0x01",bn(l)])}function eg(e,t){const{chainId:n=0,gas:r,data:i,nonce:s,to:o,value:a,gasPrice:c}=e,u=t??(typeof e.r<"u"&&typeof e.s<"u"&&typeof e.v<"u"?{r:e.r,s:e.s,v:e.v}:void 0);Vy(e);let d=[s?H(s):"0x",c?H(c):"0x",r?H(r):"0x",o??"0x",a?H(a):"0x",i??"0x"];if(u){const l=(()=>{if(u.v>=35n)return(u.v-35n)/2n>0?u.v:27n+(u.v===35n?0n:1n);if(n>0)return BigInt(n*2)+BigInt(35n+u.v-27n);const p=27n+(u.v===27n?0n:1n);if(u.v!==p)throw new tb({v:u.v});return p})(),f=Fn(u.r),_=Fn(u.s);d=[...d,H(l),f==="0x00"?"0x":f,_==="0x00"?"0x":_]}else n>0&&(d=[...d,H(n),"0x","0x"]);return bn(d)}function Ci(e,t){const n=t??e,{v:r,yParity:i}=n;if(typeof n.r>"u")return[];if(typeof n.s>"u")return[];if(typeof r>"u"&&typeof i>"u")return[];const s=Fn(n.r),o=Fn(n.s);return[typeof i=="number"?i?H(1):"0x":r===0n?"0x":r===1n?H(1):r===27n?"0x":H(1),s==="0x00"?"0x":s,o==="0x00"?"0x":o]}function tg(e){if(!e||e.length===0)return[];const t=[];for(const n of e){const{chainId:r,nonce:i,...s}=n,o=n.address,a=Ci({},s);a.length>0&&s.yParity&&(a[0]=rt(s.yParity)),t.push([r?rt(r):"0x",o,i?rt(i):"0x",...a])}return t}async function ng({address:e,authorization:t,signature:n}){const r=await(async()=>{try{return await co({authorization:t,signature:n})}catch(i){if(i instanceof wf||i instanceof kf)return;throw i}})();return r?vt(Un(e),r):!1}const Ki=new Wn(8192);function rg(e,{enabled:t=!0,id:n}){if(!t||!n)return e();const r=Ki.get(n);if(r)return r;const i=e().finally(()=>{Ki.get(n)===i&&Ki.delete(n)});return Ki.set(n,i),i}function ig(e,t={}){return async(n,r={})=>{const{dedupe:i=!1,methods:s,retryDelay:o=150,retryCount:a=3,signal:c,uid:u}={...t,...r},{method:d}=n;if(s?.exclude?.includes(d))throw new rn(new Error("method not supported"),{method:d});if(s?.include&&!s.include.includes(d))throw new rn(new Error("method not supported"),{method:d});if(c?.aborted)throw Tt(c);const l=i?og(`${u}.${Re(n)}`):void 0;return rg(()=>Ss(async()=>{try{return await e(n,c?{signal:c}:void 0)}catch(f){if(c?.aborted)throw Tt(c);if(io(f))throw f;const _=f;switch(_.code){case ds.code:throw new ds(_);case fs.code:throw new fs(_);case lr.code:throw new lr(_,{method:n.method});case ls.code:throw new ls(_);case _r.code:throw new _r(_);case Ln.code:throw new Ln(_);case _s.code:throw new _s(_);case hs.code:throw new hs(_);case ni.code:throw new ni(_);case rn.code:throw new rn(_,{method:n.method});case ri.code:throw new ri(_);case ms.code:throw new ms(_);case or.code:throw new or(_);case bs.code:throw new bs(_);case ps.code:throw new ps(_);case ys.code:throw new ys(_);case gs.code:throw new gs(_);case ws.code:throw new ws(_);case ii.code:throw new ii(_);case ks.code:throw new ks(_);case vs.code:throw new vs(_);case xs.code:throw new xs(_);case $s.code:throw new $s(_);case Ps.code:throw new Ps(_);case si.code:throw new si(_);case 5e3:throw new or(_);case oi.code:throw new oi(_);default:throw f instanceof ee?f:new gp(_)}}},{delay:({count:f,error:_})=>{const p=Ol(_)?.headers?.get("Retry-After");if(p){const m=Number.parseInt(p,10);if(!Number.isNaN(m))return m*1e3;const w=Date.parse(p)-Date.now();if(w>0)return w}return~~(1<<f)*o},retryCount:a,signal:c,shouldRetry:({error:f})=>sg(f)}),{enabled:i,id:l})}}function sg(e){if(io(e))return!1;const t=Ol(e)?.status;if("code"in e&&typeof e.code=="number"){if(e.code===-1||e.code===ri.code||e.code===_r.code||e.code===429||e.code===-32007)return!0;if(e.code===lr.code||e.code===rn.code||!t)return!1}return t?t===403||t===408||t===413||t===429||t===500||t===502||t===503||t===504:!0}function Ol(e){if(e instanceof ee)return e.walk(t=>t instanceof ir||t instanceof Wt)}function og(e,t=0){let n=3735928559^t,r=1103547991^t;for(let i=0;i<e.length;i++){const s=e.charCodeAt(i);n=Math.imul(n^s,2654435761),r=Math.imul(r^s,1597334677)}return n=Math.imul(n^n>>>16,2246822507),n^=Math.imul(r^r>>>16,3266489909),r=Math.imul(r^r>>>16,2246822507),r^=Math.imul(n^n>>>16,3266489909),(4294967296*(2097151&r)+(n>>>0)).toString(36)}function ag(e){const t={formatters:void 0,fees:void 0,serializers:void 0,...e};function n(r){return i=>{const s=typeof i=="function"?i(r):i,o={...r,...s};return Object.assign(o,{extend:n(o)})}}return Object.assign(t,{extend:n(t)})}const Is=1024,cg=/^0x[0-9a-fA-F]*$/;function ug(e,t="hex"){if(typeof e=="string"&&e.length>3&&e.length%2!==0)throw new nb(e);if(t==="hex"&&typeof e=="string"&&cg.test(e))return fg(e);const n=typeof e=="string"?Ge(e):e,r=Qs(n,{recursiveReadLimit:Number.POSITIVE_INFINITY}),i=Dl(r,t);if(r.position<r.bytes.length)throw new Rf({count:r.bytes.length-r.position});return i}function Dl(e,t="hex",n=0){if(n>=Is)throw new Ff({limit:Is});if(e.bytes.length===0)return t==="hex"?$e(e.bytes):e.bytes;const r=e.readByte();if(r<128&&e.decrementPosition(1),r<192){const s=Ts(e,r,128),o=e.readBytes(s);if(r>=128&&s===1&&o[0]<128)throw new uc({reason:"single byte below `0x80` has a length prefix"});return t==="hex"?$e(o):o}const i=Ts(e,r,192);return dg(e,i,t,n+1)}function Ts(e,t,n){if(n===128&&t<128)return 1;if(t<=n+55)return t-n;if(t===n+55+1){const r=e.readUint8();if(r<=55)throw qi(r);return r}if(t===n+55+2){const r=e.readUint16();if(r<=255)throw qi(r);return r}if(t===n+55+3){const r=e.readUint24();if(r<=65535)throw qi(r);return r}if(t===n+55+4){const r=e.readUint32();if(r<=16777215)throw qi(r);return r}throw new ee("Invalid RLP prefix")}function qi(e){return new uc({reason:`length \`${e}\` does not use the shortest length prefix`})}function dg(e,t,n,r){const i=e.position,s=[];for(;e.position-i<t;)s.push(Dl(e,n,r));if(e.position-i!==t)throw new Uf({consumed:e.position-i,declared:t});return s}function fg(e){const t=e.slice(2).toLowerCase(),n=t.length%2?`0${t}`:t,r={assertPosition(s){if(s<0||s>this.length-1)throw new Af({length:this.length,position:s})},length:n.length/2,position:0,readUint8(){return Hi(this,1)},readUint16(){return Hi(this,2)},readUint24(){return Hi(this,3)},readUint32(){return Hi(this,4)},source:n};if(r.length===0)return"0x";const i=jl(r,0);if(r.position<r.length)throw new Rf({count:r.length-r.position});return i}function jl(e,t){if(t>=Is)throw new Ff({limit:Is});const n=e.readUint8();if(n<128&&e.position--,n<192){const o=Ts(e,n,128),a=e.position;e.assertPosition(a+o-1),e.position+=o;const c=e.source.slice(a*2,e.position*2);if(n>=128&&o===1&&c<"80")throw new uc({reason:"single byte below `0x80` has a length prefix"});return o*4<e.source.length?["0x",c].join(""):`0x${c}`}const r=Ts(e,n,192),i=e.position,s=[];for(;e.position-i<r;)s.push(jl(e,t+1));if(e.position-i!==r)throw new Uf({consumed:e.position-i,declared:r});return s}function Hi(e,t){const{position:n}=e;return e.assertPosition(n+t-1),e.position+=t,Number.parseInt(e.source.slice(n*2,e.position*2),16)}function lg(e){return _n(e)&&e.length===66}function _g(){return{current:0,take(){return this.current++},reset(){this.current=0}}}const pa=_g(),hg=10485760,Qu=new Error("timed out");function mg(e,t={}){const{url:n,headers:r}=pg(e);return{async request(i){const{body:s,fetchFn:o=t.fetchFn??fetch,maxResponseBodySize:a=t.maxResponseBodySize??hg,onRequest:c=t.onRequest,onResponse:u=t.onResponse,timeout:d=t.timeout??1e4}=i,l={...t.fetchOptions??{},...i.fetchOptions??{}},{headers:f,method:_,signal:p}=l;try{const{response:m,responseBody:w}=await ac(async({signal:x})=>{const{signal:C,cleanup:F}=rb([p,d>0?x:null]);try{const S={};for(const A of[r,{"Content-Type":"application/json"},f])new Headers(A).forEach((M,K)=>{S[K]=M});const U={...l,body:Array.isArray(s)?Re(s.map(A=>({jsonrpc:"2.0",id:A.id??pa.take(),...A}))):Re({jsonrpc:"2.0",id:s.id??pa.take(),...s}),headers:S,method:_||"POST",signal:C},$=(c&&await c(new Request(n,U),U))??{...U,url:n},E=await o($.url??n,$);u&&await u(E);const k=await Nf(E,{maxResponseBodySize:a});return{response:E,responseBody:k}}finally{F()}},{errorInstance:Qu,timeout:d,signal:!0});let g;if(m.headers.get("Content-Type")?.startsWith("application/json"))g=JSON.parse(w);else{g=w;try{g=JSON.parse(g||"{}")}catch(x){if(m.ok)throw x;g={error:g}}}const v=Array.isArray(s)&&Array.isArray(g)&&g.length===1?g[0]:g;if(!m.ok)throw ed(v)?new Wt({body:s,error:v.error,headers:m.headers,status:m.status,url:n}):new ir({body:s,details:Re(g.error)||m.statusText,headers:m.headers,status:m.status,url:n});if(!Array.isArray(s)||!s.length){if(!bg(g))throw new Error("Invalid JSON-RPC response: expected an object with a result or error.");return g}if(Array.isArray(g)&&g.length>=s.length)return g;if(!ed(v))throw new Error(`Expected ${s.length} responses to batch request.`);return s.map(({id:x})=>({...v,id:x??v.id}))}catch(m){throw p?.aborted?Tt(p):m===Qu?new Qr({body:s,url:n}):io(m)||m instanceof ir||m instanceof ib||m instanceof Wt||m instanceof Qr?m:new ir({body:s,cause:m,url:n})}}}}function ed(e){return typeof e?.error?.code=="number"&&typeof e?.error?.message=="string"}function bg(e){return typeof e=="object"&&e!==null&&("result"in e||"error"in e)}function pg(e){try{const t=new URL(e),n=(()=>{if(t.username){const r=`${decodeURIComponent(t.username)}:${decodeURIComponent(t.password)}`;return t.username="",t.password="",{url:t.toString(),headers:{Authorization:`Basic ${btoa(r)}`}}}})();return{url:t.toString(),...n}}catch{return{url:e}}}const yg=`Ethereum Signed Message:
`;function gg(e){const t=typeof e=="string"?is(e):typeof e.raw=="string"?e.raw.length%2?`0x0${e.raw.slice(2)}`:e.raw:$e(e.raw),n=is(`${yg}${wt(t)}`);return kt([n,t])}function jc(e,t){return Ee(gg(e),t)}class wg extends ee{constructor({domain:t}){super(`Invalid domain "${Re(t)}".`,{metaMessages:["Must be a valid EIP-712 domain."],name:"InvalidDomainError"})}}class kg extends ee{constructor({primaryType:t,types:n}){super(`Invalid primary type \`${t}\` must be one of \`${JSON.stringify(Object.keys(n))}\`.`,{docsPath:"/api/glossary/Errors#typeddatainvalidprimarytypeerror",metaMessages:["Check that the primary type is a key in `types`."],name:"InvalidPrimaryTypeError"})}}class vg extends ee{constructor({value:t}){const n=Array.isArray(t)?"array":t instanceof Uint8Array?"Uint8Array":typeof t,r=typeof t=="bigint"?` \`${t}n\``:typeof t=="number"||typeof t=="boolean"?` \`${t}\``:"";super(`Expected a string, got ${n}${r}.`,{name:"InvalidStringValueError"})}}class xg extends ee{constructor({type:t}){super(`Struct type "${t}" is invalid.`,{metaMessages:['Struct type must contain only letters, digits, "_", "$" and ":", and must not be a Solidity type.'],name:"InvalidStructTypeError"})}}class td extends ee{constructor({type:t}){const n=/^u?int(\[[0-9]*\])*$/.test(t);super(`Type "${t}" is not a valid EIP-712 type.`,{metaMessages:n?[`Use "${t.replace(/^(u?int)/,"$&256")}" instead.`]:void 0,name:"InvalidTypedDataTypeError"})}}function $g(e){const{domain:t,message:n,primaryType:r,types:i}=e,s=(c,u)=>{const d={...u};for(const l of c){const{name:f,type:_}=l;_==="address"&&(d[f]=d[f].toLowerCase())}return d},o=i.EIP712Domain?t?s(i.EIP712Domain,t):{}:{},a=(()=>{if(r!=="EIP712Domain")return s(i[r],n)})();return Re({domain:o,message:a,primaryType:r,types:i})}function Kl(e){const{domain:t,message:n,primaryType:r,types:i}=e,s=(a,c)=>{for(const u of a){const{name:d,type:l}=u,f=c[d],_=l.match(ro);if(_&&(typeof f=="number"||typeof f=="bigint")){const[m,w,g]=_;H(f,{signed:w==="int",size:Number.parseInt(g,10)/8})}if(l==="address"&&typeof f=="string"&&!ut(f))throw new mn({address:f});if(l==="string"&&f!==void 0&&f!==null&&typeof f!="string")throw new vg({value:f});const p=l.match(no);if(p){const[m,w]=p;if(w&&wt(f)!==Number.parseInt(w,10))throw new sb({expectedSize:Number.parseInt(w,10),givenSize:wt(f)})}Object.hasOwn(i,l)&&s(i[l],f),l.endsWith("]")&&o(l,f)}},o=(a,c)=>{if(!Array.isArray(c))return;const u=a.slice(0,a.lastIndexOf("[")),d=a.slice(a.lastIndexOf("[")+1,-1);if(d&&c.length!==Number.parseInt(d,10))throw new ob({expectedLength:Number.parseInt(d,10),givenLength:c.length,type:a});for(const l of c)u.endsWith("]")?o(u,l):Object.hasOwn(i,u)?l&&s(i[u],l):s([{name:"item",type:u}],{item:l})};for(const a of Object.keys(i))Cg(a);for(const a of Object.values(i))for(const c of a??[])Pg(c.type,i);if(i.EIP712Domain&&t){if(typeof t!="object")throw new wg({domain:t});s(i.EIP712Domain,t)}if(r!=="EIP712Domain")if(i[r])s(i[r],n);else throw new kg({primaryType:r,types:i})}function ql({domain:e}){return[e?.name!=null&&{name:"name",type:"string"},e?.version!=null&&{name:"version",type:"string"},e?.chainId!=null&&{name:"chainId",type:"uint256"},e?.verifyingContract!=null&&{name:"verifyingContract",type:"address"},e?.salt!=null&&{name:"salt",type:"bytes32"}].filter(Boolean)}function Pg(e,t){const n=Hl(e);if(n==="int"||n==="uint")throw new td({type:e});if(!Object.hasOwn(t,n)&&!Ag(n))throw new td({type:e})}function Hl(e){let t=e.length;for(;e[t-1]==="]";){const n=e.lastIndexOf("[",t-2);if(n===-1||!/^[0-9]*$/.test(e.slice(n+1,t-1)))break;t=n}return e.slice(0,t)}function Ag(e){return e==="address"||e==="bool"||e==="string"||no.test(e)||ro.test(e)}function Cg(e){if(!/^[A-Za-z0-9_$:]+$/.test(e)||e==="address"||e==="bool"||e==="string"||/^(u?int|bytes)[0-9]*$/.test(e))throw new xg({type:e})}function Gl(e){const{domain:t={},message:n,primaryType:r}=e,i={EIP712Domain:ql({domain:t}),...e.types};Kl({domain:t,message:n,primaryType:r,types:i});const s=["0x1901"];return t&&s.push(Sg({domain:t,types:i})),r!=="EIP712Domain"&&s.push(Wl({data:n,primaryType:r,types:i})),Ee(kt(s))}function Sg({domain:e,types:t}){return Wl({data:e,primaryType:"EIP712Domain",types:t})}function Wl({data:e,primaryType:t,types:n}){const r=Vl({data:e,primaryType:t,typeHashes:new Map,types:n});return Ee(r)}function Vl({data:e,primaryType:t,typeHashes:n,types:r}){const i=[{type:"bytes32"}],s=[n.get(t)??(()=>{const o=Eg({primaryType:t,types:r});return n.set(t,o),o})()];for(const o of r[t]){const[a,c]=Zl({typeHashes:n,types:r,name:o.name,type:o.type,value:e[o.name]});i.push(a),s.push(c)}return Rn(i,s)}function Eg({primaryType:e,types:t}){const n=rt(Ig({primaryType:e,types:t}));return Ee(n)}function Ig({primaryType:e,types:t}){let n="";const r=Yl({primaryType:e,types:t});r.delete(e);const i=[e,...Array.from(r).sort()];for(const s of i)n+=`${s}(${t[s].map(({name:o,type:a})=>`${a} ${o}`).join(",")})`;return n}function Yl({primaryType:e,types:t},n=new Set){const r=Hl(e);if(n.has(r)||t[r]===void 0)return n;n.add(r);for(const i of t[r])Yl({primaryType:i.type,types:t},n);return n}function Zl({typeHashes:e,types:t,name:n,type:r,value:i}){if(t[r]!==void 0)return[{type:"bytes32"},Ee(Vl({data:i,primaryType:r,typeHashes:e,types:t}))];if(r==="bytes")return[{type:"bytes32"},Ee(i)];if(r==="string")return[{type:"bytes32"},Ee(rt(i))];if(r.lastIndexOf("]")===r.length-1){const s=r.slice(0,r.lastIndexOf("[")),o=i.map(a=>Zl({name:n,type:s,typeHashes:e,types:t,value:a}));return[{type:"bytes32"},Ee(Rn(o.map(([a])=>a),o.map(([,a])=>a)))]}return[{type:r},i]}class nd extends Map{constructor(t){super(),Object.defineProperty(this,"maxSize",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this.maxSize=t}get(t){const n=super.get(t);return n===void 0||(super.delete(t),super.set(t,n)),n}set(t,n){if(super.delete(t),super.set(t,n),this.maxSize&&this.size>this.maxSize){const r=this.keys().next().value;r!==void 0&&this.delete(r)}return this}}const ya={checksum:new nd(8192),signatureHash:new nd(8192)},Uo=ya.checksum;function Xl(e,t={}){const{as:n=typeof e=="string"?"Hex":"Bytes"}=t,r=ab(cb(e));return n==="Bytes"?r:an(r)}const rd=42,id=48,Tg=57,Bg=65,Ng=70,Mg=97,Rg=102,Fg=120;function Kc(e){if(typeof e!="string"||e.length!==rd||e.charCodeAt(0)!==id||e.charCodeAt(1)!==Fg)return 0;let t=!1;for(let n=2;n<rd;n++){const r=e.charCodeAt(n);if(!(r>=id&&r<=Tg)&&!(r>=Mg&&r<=Rg)){if(r>=Bg&&r<=Ng){t=!0;continue}return 0}}return t?2:1}function Jl(e,t={}){const{strict:n=!0}=t,r=Kc(e);if(r===0)throw new ga({address:e,cause:new e_});if(n&&r===2&&qc(e)!==e)throw new ga({address:e,cause:new Ug})}function qc(e){const t=Uo.get(e);if(t!==void 0)return t;Jl(e,{strict:!1});const n=e.toLowerCase();if(n!==e){const a=Uo.get(n);if(a!==void 0)return a}const r=new Uint8Array(40);for(let a=0;a<40;a++)r[a]=n.charCodeAt(a+2);const i=Xl(r,{as:"Bytes"}),s=new Uint16Array(42);s[0]=48,s[1]=120;for(let a=0;a<40;a++){const c=r[a],u=a&1?i[a>>1]&15:i[a>>1]>>4;s[a+2]=u>=8&&c>=97?c-32:c}const o=String.fromCharCode.apply(null,s);return Uo.set(n,o),o}function Ql(e,t={}){const{strict:n=!0}=t??{},r=Kc(e);return r===0?!1:!n||r===1?!0:qc(e)===e}class ga extends we{constructor({address:t,cause:n}){super(`Address "${t}" is invalid.`,{cause:n}),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"Address.InvalidAddressError"})}}class e_ extends we{constructor(){super("Address is not a 20 byte (40 hexadecimal character) value."),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"Address.InvalidInputError"})}}class Ug extends we{constructor(){super("Address does not match its checksum counterpart."),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"Address.InvalidChecksumError"})}}const zg=/^(u?int)(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/,sd=0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffn;function cr(e,t,n){const{checksumAddress:r,staticPosition:i}=n,s=mr(t.type);if(s){const[o,a]=s;return Dg(e,{...t,type:a},{checksumAddress:r,length:o,staticPosition:i})}if(t.type==="tuple")return Hg(e,t,{checksumAddress:r,staticPosition:i});if(t.type==="address")return Og(e,{checksum:r});if(t.type==="bool")return jg(e);if(t.type.startsWith("bytes"))return Kg(e,t,{staticPosition:i});if(t.type.startsWith("uint")||t.type.startsWith("int"))return qg(e,t);if(t.type==="string")return Gg(e,{staticPosition:i});throw new o_(t.type)}const od=32,wa=32,Lg=/^(.*)\[(\d+)?\]$/,ad=new Map;function Og(e,t={}){const{checksum:n=!1}=t,r=e.readBytes(32);for(let s=0;s<12;s++)if(r[s]!==0)throw new ga({address:an(r),cause:new e_});const i=`0x${an(r).slice(26)}`;return[n?qc(i):i,32]}function Dg(e,t,n){const{checksumAddress:r,length:i,staticPosition:s}=n;if(i===null){const c=cn(e.readBytes(wa)),u=s+c,d=u+od;e.setPosition(u);const l=cn(e.readBytes(od)),f=br(t);let _=0;const p=[];for(let m=0;m<l;++m){e.setPosition(d+(f?m*32:_));const[w,g]=cr(e,t,{checksumAddress:r,staticPosition:d});_+=g,p.push(w),g===0&&(e.assertReadLimit(),e._touch())}return e.setPosition(s+32),[p,32]}if(br(t)){const c=cn(e.readBytes(wa)),u=s+c,d=[];for(let l=0;l<i;++l){e.setPosition(u+l*32);const[f]=cr(e,t,{checksumAddress:r,staticPosition:u});d.push(f)}return e.setPosition(s+32),[d,32]}let o=0;const a=[];for(let c=0;c<i;++c){const[u,d]=cr(e,t,{checksumAddress:r,staticPosition:s+o});o+=d,a.push(u),d===0&&(e.assertReadLimit(),e._touch())}return[a,o]}function jg(e){return[ub(e.readBytes(32),{size:32}),32]}function Kg(e,t,{staticPosition:n}){const[r,i]=t.type.split("bytes");if(!i){const a=cn(e.readBytes(32));e.setPosition(n+a);const c=cn(e.readBytes(32));if(c===0)return e.setPosition(n+32),["0x",32];const u=e.readBytes(c);return e.setPosition(n+32),[an(u),32]}const s=e.readBytes(32),o=Number.parseInt(i,10);for(let a=o;a<32;a++)if(s[a]!==0)throw new s_({expectedSize:o,value:an(s)});return[an(s.subarray(0,o)),32]}function qg(e,t){const{type:n}=t,r=n!=="uint256"&&n.startsWith("int"),i=n==="uint256"?256:Number.parseInt(n.split("int")[1]||"256",10),s=db(e.readBytes(32),{signed:r});if(i<256){const o=(1n<<BigInt(r?i-1:i))-1n,a=r?-o-1n:0n;if(s>o||s<a)throw new xi({max:o.toString(),min:a.toString(),signed:r,size:i/8,value:s.toString()})}return[i>48?s:Number(s),32]}function Hg(e,t,n){const{checksumAddress:r,staticPosition:i}=n,s=t.components.length===0||t.components.some(({name:c})=>!c),o=s?[]:{};let a=0;if(br(t)){const c=cn(e.readBytes(wa)),u=i+c;for(let d=0;d<t.components.length;++d){const l=t.components[d];e.setPosition(u+a);const[f,_]=cr(e,l,{checksumAddress:r,staticPosition:u});a+=_,o[s?d:l?.name]=f}return e.setPosition(i+32),[o,32]}for(let c=0;c<t.components.length;++c){const u=t.components[c],[d,l]=cr(e,u,{checksumAddress:r,staticPosition:i});o[s?c:u?.name]=d,a+=l}return[o,a]}function Gg(e,{staticPosition:t}){const n=cn(e.readBytes(32)),r=t+n;e.setPosition(r);const i=cn(e.readBytes(32));if(i===0)return e.setPosition(t+32),["",32];const s=e.readBytes(i,32),o=Bf(fb(s));return e.setPosition(t+32),[o,32]}function t_(e,t,n,r=!1){if(e.length!==t.length)throw new fw({expectedLength:e.length,givenLength:t.length});return`${n}${Gc(Wg({checksumAddress:r,parameters:e,values:t}))}`}function Wg({checksumAddress:e,parameters:t,values:n}){const r=new Array(t.length);for(let i=0;i<t.length;i++)r[i]=Hc(t[i],n[i],e);return r}function Hc(e,t,n=!1){const r=mr(e.type);if(r){const[i,s]=r;return Yg(t,{checksumAddress:n,length:i,parameter:{...e,type:s}})}if(e.type==="tuple")return ew(t,{checksumAddress:n,parameter:e});if(e.type==="address")return Vg(t,{checksum:n});if(e.type==="bool")return Xg(t);if(e.type.startsWith("uint")||e.type.startsWith("int")){const i=e.type.startsWith("int"),s=e.type==="uint256"||e.type==="int256"?256:Number((zg.exec(e.type)??[])[2]??256);return Jg(t,{signed:i,size:s})}if(e.type.startsWith("bytes"))return Zg(t,{type:e.type});if(e.type==="string")return Qg(t);throw new o_(e.type)}function Gc(e){let t=0;for(let i=0;i<e.length;i++){const{dynamic:s,encoded:o}=e[i];t+=s?32:o.length/2}let n="",r="";for(let i=0;i<e.length;i++){const{dynamic:s,encoded:o}=e[i];s?(n+=Si(t+r.length/2),r+=o):n+=o}return n+r}function Vg(e,t){const{checksum:n=!1}=t,r=Kc(e);return(r===0||n&&r===2)&&Jl(e,{strict:n}),{dynamic:!1,encoded:`000000000000000000000000${r===2?e.slice(2).toLowerCase():e.slice(2)}`}}function Yg(e,t){const{checksumAddress:n,length:r,parameter:i}=t,s=r===null;if(!Array.isArray(e))throw new lw(e);if(!s&&e.length!==r)throw new dw({expectedLength:r,givenLength:e.length,type:`${i.type}[${r}]`});let o=e.length===0&&br(i);const a=[];for(let c=0;c<e.length;c++){const u=Hc(i,e[c],n);u.dynamic&&(o=!0),a.push(u)}if(s||o){const c=Gc(a);return s?{dynamic:!0,encoded:Si(a.length)+c}:{dynamic:!0,encoded:c}}return{dynamic:!1,encoded:n_(a)}}function Zg(e,{type:t}){const[,n]=t.split("bytes"),r=dc(e);if(!n){if(e.length%2!==0)throw new Nu(e);let i=e;return r%32!==0&&(i=Mu(i,Math.ceil((e.length-2)/2/32)*32)),{dynamic:!0,encoded:fc(lb(_b(r,{size:32})),i).slice(2)}}if(r!==Number.parseInt(n,10))throw new s_({expectedSize:Number.parseInt(n,10),value:e});if(e.length%2!==0)throw new Nu(e);return{dynamic:!1,encoded:Mu(e).slice(2)}}function Xg(e){if(typeof e!="boolean")throw new we(`Invalid boolean value: "${e}" (type: ${typeof e}). Expected: \`true\` or \`false\`.`);return{dynamic:!1,encoded:Si(e?1:0)}}function Jg(e,{signed:t,size:n}){if(typeof n=="number"){const[i,s]=tw(t,n);if(e>i||e<s)throw new xi({max:i.toString(),min:s.toString(),signed:t,size:n/8,value:e.toString()})}const r=BigInt(e);return{dynamic:!1,encoded:Si(r<0n?BigInt.asUintN(256,r):r)}}function Qg(e){const t=zf(e).slice(2);return{dynamic:!0,encoded:Si(t.length/2)+t.padEnd(Math.ceil(t.length/64)*64,"0")}}function ew(e,t){const{checksumAddress:n,parameter:r}=t;let i=!1;const s=[];for(let o=0;o<r.components.length;o++){const a=r.components[o],c=Array.isArray(e)?o:a.name,u=Hc(a,e[c],n);s.push(u),u.dynamic&&(i=!0)}return{dynamic:i,encoded:i?Gc(s):n_(s)}}function mr(e){if(e.charCodeAt(e.length-1)!==93)return;const t=e.match(Lg);return t?[t[2]?Number(t[2]):null,t[1]]:void 0}function br(e){const{type:t}=e;if(t==="string"||t==="bytes"||t.endsWith("[]"))return!0;if(t==="tuple")return e.components?.some(br);const n=mr(e.type);return!!(n&&br({...e,type:n[1]}))}function tw(e,t){const n=t*2+(e?1:0);let r=ad.get(n);if(!r){const i=2n**(BigInt(t)-(e?1n:0n))-1n;r=[i,e?-i-1n:0n],ad.set(n,r)}return r}function n_(e){let t="";for(let n=0;n<e.length;n++)t+=e[n].encoded;return t}function Si(e){const t=e.toString(16);return nw.slice(t.length)+t}const nw="0000000000000000000000000000000000000000000000000000000000000000";function cn(e){let t=0;for(;t<26&&e[t]===0;)t++;if(t<26)return Number(an(e));let n=0;for(;t<32;t++)n=n*256+e[t];return n}const rw={bytes:new Uint8Array,get dataView(){const e=new DataView(this.bytes.buffer,this.bytes.byteOffset,this.bytes.byteLength);return Object.defineProperty(this,"dataView",{value:e}),e},position:0,alignedReads:void 0,unalignedReads:void 0,readSize:0,readSizeLimit:Number.POSITIVE_INFINITY,recursiveReadCount:0,recursiveReadLimit:Number.POSITIVE_INFINITY,assertReadLimit(){if(this.recursiveReadCount>=this.recursiveReadLimit)throw new aw({count:this.recursiveReadCount+1,limit:this.recursiveReadLimit})},assertReadSize(e){if(this.readSize+=e,this.readSize>this.readSizeLimit)throw new ow({limit:this.readSizeLimit,size:this.readSize})},assertPosition(e){if(e<0||e>this.bytes.length-1)throw new sw({length:this.bytes.length,position:e})},decrementPosition(e){if(e<0)throw new cd({offset:e});const t=this.position-e;this.assertPosition(t),this.position=t},incrementPosition(e){if(e<0)throw new cd({offset:e});const t=this.position+e;this.assertPosition(t),this.position=t},inspectByte(e){const t=e??this.position;return this.assertPosition(t),this.bytes[t]},inspectBytes(e,t){const n=t??this.position;return this.assertPosition(n+e-1),this.bytes.length<=64?this.bytes.slice(n,n+e):this.bytes.subarray(n,n+e)},inspectUint8(e){const t=e??this.position;return this.assertPosition(t),this.bytes[t]},inspectUint16(e){const t=e??this.position;return this.assertPosition(t+1),this.dataView.getUint16(t)},inspectUint24(e){const t=e??this.position;return this.assertPosition(t+2),(this.dataView.getUint16(t)<<8)+this.dataView.getUint8(t+2)},inspectUint32(e){const t=e??this.position;return this.assertPosition(t+3),this.dataView.getUint32(t)},pushByte(e){this.assertPosition(this.position),this.bytes[this.position]=e,this.position++},pushBytes(e){this.assertPosition(this.position+e.length-1),this.bytes.set(e,this.position),this.position+=e.length},pushUint8(e){this.assertPosition(this.position),this.bytes[this.position]=e,this.position++},pushUint16(e){this.assertPosition(this.position+1),this.dataView.setUint16(this.position,e),this.position+=2},pushUint24(e){this.assertPosition(this.position+2),this.dataView.setUint16(this.position,e>>8),this.dataView.setUint8(this.position+2,e&255),this.position+=3},pushUint32(e){this.assertPosition(this.position+3),this.dataView.setUint32(this.position,e),this.position+=4},readByte(){this.assertReadLimit(),this._touch();const e=this.inspectByte();return this.assertReadSize(1),this.position++,e},readBytes(e,t){this.assertReadLimit(),this._touch();const n=this.inspectBytes(e);return this.assertReadSize(e),this.position+=t??e,n},readUint8(){this.assertReadLimit(),this._touch();const e=this.inspectUint8();return this.assertReadSize(1),this.position+=1,e},readUint16(){this.assertReadLimit(),this._touch();const e=this.inspectUint16();return this.assertReadSize(2),this.position+=2,e},readUint24(){this.assertReadLimit(),this._touch();const e=this.inspectUint24();return this.assertReadSize(3),this.position+=3,e},readUint32(){this.assertReadLimit(),this._touch();const e=this.inspectUint32();return this.assertReadSize(4),this.position+=4,e},get remaining(){return this.bytes.length-this.position},setPosition(e){const t=this.position;return this.assertPosition(e),this.position=e,()=>this.position=t},_touch(){if(this.recursiveReadLimit===Number.POSITIVE_INFINITY)return;const{position:e}=this;if(e%32!==0||e>this.bytes.length){const s=this.unalignedReads??=new Set;s.has(e)?this.recursiveReadCount++:s.add(e);return}const t=e/32,n=Math.floor(t/8);let r=this.alignedReads;if(!r||n>=r.length){const s=Math.floor(this.bytes.length/256)+1,o=new Uint8Array(Math.min(s,Math.max(64,(n+1)*2)));r&&o.set(r),r=this.alignedReads=o}const i=1<<t%8;r[n]&i?this.recursiveReadCount++:r[n]|=i}};function iw(e,{recursiveReadLimit:t=8192}={}){const n=Object.create(rw);return n.bytes=e,n.alignedReads=void 0,n.unalignedReads=void 0,n.recursiveReadLimit=t,n.readSizeLimit=32*(e.length+t),n}class cd extends we{constructor({offset:t}){super(`Offset \`${t}\` cannot be negative.`),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"Cursor.NegativeOffsetError"})}}class sw extends we{constructor({length:t,position:n}){super(`Position \`${n}\` is out of bounds (\`0 < position < ${t}\`).`),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"Cursor.PositionOutOfBoundsError"})}}class ow extends we{constructor({limit:t,size:n}){super(`Read size limit of \`${t}\` bytes exceeded (read size: \`${n}\` bytes).`),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"Cursor.ReadSizeLimitExceededError"})}}class aw extends we{constructor({count:t,limit:n}){super(`Recursive read limit of \`${n}\` exceeded (recursive read count: \`${t}\`).`),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"Cursor.RecursiveReadLimitExceededError"})}}function r_(e,t,n={}){const{as:r="Array",checksumAddress:i=!1}=n,s=typeof t=="string"?hb(t):t,o=iw(s);if(Li(s)===0&&e.length>0)throw new uw;if(Li(s)&&Li(s)<32)throw new cw({data:typeof t=="string"?t:an(t),parameters:e,size:Li(s)});let a=0;const c=r==="Array"?[]:{};for(let u=0;u<e.length;++u){const d=e[u];o.position=a;const[l,f]=cr(o,d,{checksumAddress:i,staticPosition:0});a+=f,r==="Array"?c.push(l):c[d.name??u]=l}return c}function i_(e,t,n){return t_(e,t,"0x",n?.checksumAddress)}class cw extends we{constructor({data:t,parameters:n,size:r}){super(`Data size of ${r} bytes is too small for given parameters.`,{metaMessages:[`Params: (${mb(n)})`,`Data:   ${t} (${r} bytes)`]}),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"AbiParameters.DataSizeTooSmallError"})}}class uw extends we{constructor(){super('Cannot decode zero data ("0x") with ABI parameters.'),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"AbiParameters.ZeroDataError"})}}class dw extends we{constructor({expectedLength:t,givenLength:n,type:r}){super(`Array length mismatch for type \`${r}\`. Expected: \`${t}\`. Given: \`${n}\`.`),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"AbiParameters.ArrayLengthMismatchError"})}}class s_ extends we{constructor({expectedSize:t,value:n}){super(`Size of bytes "${n}" (bytes${dc(n)}) does not match expected size (bytes${t}).`),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"AbiParameters.BytesSizeMismatchError"})}}class fw extends we{constructor({expectedLength:t,givenLength:n}){super(["ABI encoding parameters/values length mismatch.",`Expected length (parameters): ${t}`,`Given length (values): ${n}`].join(`
`)),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"AbiParameters.LengthMismatchError"})}}class lw extends we{constructor(t){super(`Value \`${t}\` is not a valid array.`),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"AbiParameters.InvalidArrayError"})}}class o_ extends we{constructor(t){super(`Type \`${t}\` is not a valid ABI Type.`),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"AbiParameters.InvalidTypeError"})}}function a_(e,t){if(typeof e.r>"u")throw new ud({signature:e});if(typeof e.s>"u")throw new ud({signature:e});if(e.r<0n||e.r>sd)throw new mw({value:e.r});if(e.s<0n||e.s>sd)throw new bw({value:e.s});if(e.yParity!==void 0&&e.yParity!==0&&e.yParity!==1)throw new c_({value:e.yParity})}function _w(e){let t=e.yParity?Number(e.yParity):void 0;if(e.v&&typeof t!="number"&&(t=hw(Number(e.v))),typeof t!="number")throw new c_({value:e.yParity});return{r:BigInt(e.r),s:BigInt(e.s),yParity:t}}function hw(e){if(e===0||e===27)return 0;if(e===1||e===28)return 1;if(e>=35)return e%2===0?1:0;throw new pw({value:e})}class ud extends we{constructor({signature:t}){super(`Signature \`${Wp(t)}\` is missing either an \`r\`, \`s\`, or \`yParity\` property.`),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"Signature.MissingPropertiesError"})}}class mw extends we{constructor({value:t}){super(`Value \`${t}\` is an invalid r value. r must be a positive integer less than 2^256.`),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"Signature.InvalidRError"})}}class bw extends we{constructor({value:t}){super(`Value \`${t}\` is an invalid s value. s must be a positive integer less than 2^256.`),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"Signature.InvalidSError"})}}class c_ extends we{constructor({value:t}){super(`Value \`${t}\` is an invalid y-parity value. Y-parity must be 0 or 1.`),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"Signature.InvalidYParityError"})}}class pw extends we{constructor({value:t}){super(`Value \`${t}\` is an invalid v value. v must be 27, 28 or >=35.`),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"Signature.InvalidVError"})}}function yw(e,t={}){return typeof e.chainId=="string"?gw(e):{...e,...t.signature}}function gw(e){const{address:t,chainId:n,nonce:r}=e,i=_w(e);return a_({r:i.r,s:i.s}),kw(i.yParity),{address:t,chainId:ww(n),nonce:BigInt(r),...i}}function ww(e){const t=Number(e);if(Number.isSafeInteger(t))return t;throw new xi({max:`${Number.MAX_SAFE_INTEGER}`,min:"0",signed:!1,value:`${t}`})}function kw(e){if(!(Number.isInteger(e)&&e>=0&&e<256))throw new xi({max:"255",min:"0",signed:!1,size:1,value:`${e}`})}/*! scure-bip39 - MIT License (c) 2022 Patricio Palladino, Paul Miller (paulmillr.com) */const vw=e=>e[0]==="あいこくしん";function xw(e){if(typeof e!="string")throw new TypeError("invalid mnemonic type: "+typeof e);return e.normalize("NFKD")}function $w(e){const t=xw(e),n=t.split(" ");if(![12,15,18,21,24].includes(n.length))throw new Error("Invalid mnemonic");return{nfkd:t,words:n}}function u_(e){Bm(e,16,20,24,28,32)}const Pw=e=>{const t=8-e.length/4;return new Uint8Array([Yn(e)[0]>>t<<t])};function d_(e){if(!Array.isArray(e)||e.length!==2048||typeof e[0]!="string")throw new Error("Wordlist: expected array of 2048 strings");return e.forEach(t=>{if(typeof t!="string")throw new Error("wordlist: non-string element: "+t)}),Oi.chain(Oi.checksum(1,Pw),Oi.radix2(11,!0),Oi.alphabet(e))}function f_(e,t){const{words:n}=$w(e),r=d_(t).decode(n);return u_(r),r}function Aw(e,t){return u_(e),d_(t).encode(e).join(vw(t)?"　":" ")}function Cw(e,t){try{f_(e,t)}catch{return!1}return!0}const Sw="0x8010801080108010801080108010801080108010801080108010801080108010",Ew=[{type:"tuple",components:[{type:"uint256",name:"chainId"},{type:"address",name:"delegation"},{type:"uint256",name:"nonce"},{type:"uint8",name:"yParity"},{type:"uint256",name:"r"},{type:"uint256",name:"s"}]},{type:"address",name:"to"},{type:"bytes",name:"data"}];function l_(e){if(typeof e=="string"){if(sr(e,-32)!==Sw)throw new Bw(e)}else a_(e.authorization)}function Iw(e){l_(e);const t=bb(sr(e,-64,-32)),n=sr(e,-t-64,-64),r=sr(e,0,-t-64),[i,s,o]=r_(Ew,n);if(i.chainId>BigInt(Number.MAX_SAFE_INTEGER))throw new xi({max:`${Number.MAX_SAFE_INTEGER}`,min:"0",value:`${i.chainId}`});return{authorization:yw({address:i.delegation,chainId:Number(i.chainId),nonce:i.nonce,yParity:i.yParity,r:i.r,s:i.s}),signature:r,...o&&o!=="0x"?{data:o,to:s}:{}}}function Tw(e){try{return l_(e),!0}catch{return!1}}class Bw extends we{constructor(t){super(`Value \`${t}\` is an invalid ERC-8010 wrapped signature.`),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"SignatureErc8010.InvalidWrappedSignatureError"})}}function Wc(e,t){return pb(e,t)}function Nw(e,t){return yb(e,t)}function Mw(e){return e.map(t=>({...t,value:BigInt(t.value)}))}function Rw(e){return{...e,balance:e.balance?BigInt(e.balance):void 0,nonce:e.nonce?Oe(e.nonce):void 0,storageProof:e.storageProof?Mw(e.storageProof):void 0}}async function Fw(e,{address:t,blockHash:n,blockNumber:r,blockTag:i="latest",requireCanonical:s,storageKeys:o}){const a=Ir({blockHash:n,blockNumber:r,blockTag:i,requireCanonical:s}),c=await e.request({method:"eth_getProof",params:[t,o,a]});return Rw(c)}async function Uw(e,{hash:t}){const n=await e.request({method:"eth_getRawTransactionByHash",params:[t]},{dedupe:!0});if(!n)throw new os({hash:t});return n}async function zw(e,{address:t,blockHash:n,blockNumber:r,blockTag:i="latest",requireCanonical:s,slot:o}){const a=Ir({blockHash:n,blockNumber:r,blockTag:i,requireCanonical:s});return await e.request({method:"eth_getStorageAt",params:[t,o,a]})}async function Lw(e,{blockHash:t,blockNumber:n,blockTag:r="latest",requireCanonical:i,requests:s}){const o=Ir({blockHash:t,blockNumber:n,blockTag:r,requireCanonical:i});return e.request({method:"eth_getStorageValues",params:[s,o]})}async function Wr(e,{blockHash:t,blockNumber:n,blockTag:r,hash:i,index:s,sender:o,nonce:a}){const c=r||"latest",u=n!==void 0?H(n):void 0;let d=null;if(i?d=await e.request({method:"eth_getTransactionByHash",params:[i]},{dedupe:!0}):t?d=await e.request({method:"eth_getTransactionByBlockHashAndIndex",params:[t,H(s)]},{dedupe:!0}):typeof s=="number"?d=await e.request({method:"eth_getTransactionByBlockNumberAndIndex",params:[u||c,H(s)]},{dedupe:!!u}):o&&typeof a=="number"&&(d=await e.request({method:"eth_getTransactionBySenderAndNonce",params:[o,H(a)]},{dedupe:!0})),!d)throw new os({blockHash:t,blockNumber:n,blockTag:c,hash:i,index:s});return(e.chain?.formatters?.transaction?.format||gc)(d,"getTransaction")}async function Ow(e,{hash:t,transactionReceipt:n}){const[r,i]=await Promise.all([j(e,Vt,"getBlockNumber")({}),t?j(e,Wr,"getTransaction")({hash:t}):void 0]),s=n?.blockNumber||i?.blockNumber;if(!s)return 0n;const o=r<s?await j(e,Vt,"getBlockNumber")({cacheTime:0}):r;return o<s?1n:o-s+1n}async function er(e,{hash:t}){const n=await e.request({method:"eth_getTransactionReceipt",params:[t]},{dedupe:!0});if(!n)throw new Yi({hash:t});return(e.chain?.formatters?.transactionReceipt?.format||Fc)(n,"getTransactionReceipt")}async function Dw(e,t){const{account:n,authorizationList:r,allowFailure:i=!0,blockHash:s,blockNumber:o,blockOverrides:a,blockTag:c,requireCanonical:u,stateOverride:d}=t,l=t.contracts,f=typeof e.batch?.multicall=="object"?e.batch.multicall:{},_=t.batchSize??f.batchSize??1024,p=t.deployless??f.deployless??!1,m=(()=>{if(t.multicallAddress)return t.multicallAddress;if(p)return null;if(e.chain)return vi({blockNumber:o,chain:e.chain,contract:"multicall3"});throw new Error("client chain not configured. multicallAddress is required.")})(),w=[[]];let g=0,v=0;for(let U=0;U<l.length;U++){const{abi:$,address:E,args:k,functionName:A}=l[U];try{const M=ze({abi:$,args:k,functionName:A});v+=(M.length-2)/2,_>0&&v>_&&w[g].length>0&&(g++,v=(M.length-2)/2,w[g]=[]),w[g].push({allowFailure:!0,callData:M,target:E})}catch(M){const K=On(M,{abi:$,address:E,args:k,docsPath:"/docs/contract/multicall",functionName:A,sender:n});if(!i)throw K;w[g].push({allowFailure:!0,callData:"0x",target:E})}}const x=!!e.batch?.multicall,C=x?w.flatMap(U=>U.map($=>[$])):w,F=await Promise.allSettled(C.map(U=>x?jw(e,{account:n,authorizationList:r,batchSize:_,blockHash:s,blockNumber:o,blockOverrides:a,blockTag:c,call:U[0],multicallAddress:m,requireCanonical:u,stateOverride:d}).then($=>[$]):j(e,Fe,"readContract")({...m===null?{code:lc}:{address:m},abi:dr,account:n,args:[U],authorizationList:r,blockHash:s,blockNumber:o,blockOverrides:a,blockTag:c,functionName:"aggregate3",requireCanonical:u,stateOverride:d}))),S=[];for(let U=0;U<F.length;U++){const $=F[U];if($.status==="rejected"){if(!i)throw $.reason;for(let k=0;k<C[U].length;k++)S.push({status:"failure",error:$.reason,result:void 0});continue}const E=$.value;for(let k=0;k<E.length;k++){const{returnData:A,success:M}=E[k],{callData:K}=C[U][k],{abi:q,address:z,functionName:D,args:Y}=l[S.length];try{if(K==="0x")throw new tc;if(!M)throw new ec({data:A});const ae=Xt({abi:q,args:Y,data:A,functionName:D});S.push(i?{result:ae,status:"success"}:ae)}catch(ae){const fe=On(ae,{abi:q,address:z,args:Y,docsPath:"/docs/contract/multicall",functionName:D});if(!i)throw fe;S.push({error:fe,result:void 0,status:"failure"})}}}if(S.length!==l.length)throw new ee("multicall results mismatch");return S}async function jw(e,t){const{batchSize:n,call:r,multicallAddress:i,...s}=t,{wait:o=0}=typeof e.batch?.multicall=="object"?e.batch.multicall:{},{schedule:a}=Lf({id:Re(["multicall",e.uid,n,i,s]),wait:o,getSize:({callData:u})=>(u.length-2)/2,shouldSplitBatch:u=>n!==0&&u>n,fn:u=>j(e,Fe,"readContract")({...i===null?{code:lc}:{address:i},...s,abi:dr,args:[u],functionName:"aggregate3"})}),[c]=await a(r);return c}async function Bs(e,t){const{blockNumber:n,blockTag:r=e.experimental_blockTag??"latest",blocks:i,returnFullTransactions:s,traceTransfers:o,validation:a}=t;try{const c=[];for(const f of i){const _=f.blockOverrides?gb(f.blockOverrides):void 0,p=f.calls.map(w=>{const g=w,v=g.account?ye(g.account):void 0,x=g.abi?ze(g):g.data,C={...g,account:v,data:g.dataSuffix?kt([x||"0x",g.dataSuffix.length%2?`0x0${g.dataSuffix.slice(2)}`:g.dataSuffix]):x,from:g.from??v?.address};return kn(C),Vn(C)}),m=f.stateOverrides?$f(f.stateOverrides):void 0;c.push({blockOverrides:_,calls:p,stateOverrides:m})}const d=(typeof n=="bigint"?H(n):void 0)||r;return(await e.request({method:"eth_simulateV1",params:[{blockStateCalls:c,returnFullTransactions:s,traceTransfers:o,validation:a},d]})).map((f,_)=>({...wc(f),calls:f.calls.map((p,m)=>{const{abi:w,args:g,functionName:v,to:x}=i[_].calls[m],C=p.error?.data??p.returnData,F=BigInt(p.gasUsed),S=p.maxUsedGas===void 0?void 0:BigInt(p.maxUsedGas),U=p.logs?.map(A=>Bt(A)),$=p.status==="0x1"?"success":"failure",E=w&&$==="success"&&C!=="0x"?Xt({abi:w,args:g,data:C,functionName:v}):null,k=(()=>{if($==="success")return;let A;if(C==="0x"&&p.error&&p.error.code!==3?A=new ee(p.error.message):C==="0x"?A=new tc:C&&(A=new ec({data:C})),!!A)return On(A,{abi:w??[],address:x??"0x",args:g,functionName:v??"<unknown>"})})();return{data:C,gasUsed:F,logs:U,...S===void 0?{}:{maxUsedGas:S},status:$,...$==="success"?{result:E}:{error:k}}})}))}catch(c){const u=c,d=rc(u,{});throw d instanceof ic?u:d}}function ka(e){let t=!0,n="",r=0,i="",s=!1;for(let o=0;o<e.length;o++){const a=e[o];if(["(",")",","].includes(a)&&(t=!0),a==="("&&r++,a===")"&&r--,!!t){if(r===0){if(a===" "&&["event","function","error",""].includes(i))i="";else if(i+=a,a===")"){s=!0;break}continue}if(a===" "){!n.endsWith(",")&&!n.endsWith("(")&&(n="",t=!1);continue}i+=a,n+=a}}if(!s)throw new we("Unable to normalize signature.");return i.replace(Kw,"$1")}const Kw=/([(,])tuple(?=\()/g,qw=/^u?int(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/,Hw=/^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/;function va(e,t){const n=typeof e,r=t.type;switch(r){case"address":return Ql(e,{strict:!1});case"bool":return n==="boolean";case"function":return n==="string";case"string":return n==="string";default:{if(r==="tuple"&&"components"in t)return Object.values(t.components).every((o,a)=>n==="object"&&va(__(e,o,a),o));const i=qw.exec(r);if(i){if(typeof e!="bigint"&&typeof e!="number"||typeof e=="number"&&!Number.isInteger(e))return!1;const o=r.startsWith("int"),a=Number.parseInt(i[1]??"256",10),c=2n**(BigInt(a)-(o?1n:0n))-1n,u=o?-c-1n:0n;return e>=u&&e<=c}if(Hw.test(r)){if(typeof e!="string"&&!(e instanceof Uint8Array))return!1;const o=r.slice(5);return o?e instanceof Uint8Array?e.length===Number.parseInt(o,10):oa(e)?dc(e)===Number.parseInt(o,10):!1:e instanceof Uint8Array||oa(e)}const s=mr(r);if(s){const[o,a]=s;return Array.isArray(e)&&(o===null||e.length===o)&&e.every(c=>va(c,{...t,type:a}))}return!1}}}function xa(e,t,n){for(const r in e){const i=e[r],s=t[r];if(!s)continue;if(i.type==="tuple"&&s.type==="tuple"&&"components"in i&&"components"in s){const l=n[r],f=xa(i.components,s.components,i.components.map((_,p)=>__(l,_,p)));if(f)return f;continue}const o=mr(i.type),a=mr(s.type);if(o&&a){const l=xa([{...i,type:o[1]}],[{...s,type:a[1]}],[n[r]?.[0]]);if(l)return l;if(o[1]===a[1]&&i.type!==s.type)return[i.type,s.type];continue}const c=[i.type,s.type],u=n[r];if(c.includes("address")&&(c.includes("string")||c.includes("bytes"))?u===void 0||Ql(u,{strict:!1}):i.type!==s.type)return c}}function __(e,t,n){return Array.isArray(e)?e[n]:e?.[t.name]}function Vc(e,t={}){const{prepare:n=!0}=t,r=Array.isArray(e)||typeof e=="string"?Uu(e):e;return{...r,...n?{hash:ur(r)}:{}}}function yo(e,t,n){const{args:r=[],prepare:i=!0}=n??{},o=oa(t,{strict:!1})?t.toLowerCase():void 0,a=_=>o?_.type==="function"||_.type==="error"?h_(_)===sr(o,0,4):_.type==="event"?ur(_)===o:!1:"name"in _&&_.name===t;let c,u;for(const _ of e)a(_)&&(c?(u??=[c]).push(_):c=_);if(!c)throw new Ns({name:t});if(!u)return i?{...c,hash:ur(c)}:{...c};let d,l;for(const _ of u){if(!("inputs"in _))continue;if(!r||r.length===0){!l&&(!_.inputs||_.inputs.length===0)&&(l=_);continue}if(!_.inputs||_.inputs.length===0||_.inputs.length!==r.length)continue;if(r.every((m,w)=>{const g="inputs"in _&&_.inputs[w];return g?va(m,g):!1})){if(d&&"inputs"in d&&d.inputs){const m=xa(_.inputs,d.inputs,r);if(m)throw new Ww({abiItem:_,type:m[0]},{abiItem:d,type:m[1]})}d=_}}const f=(()=>{if(d)return d;const _=l??u[0],p=u.filter(m=>m!==_);return{..._,overloads:p}})();if(!f)throw new Ns({name:t});return i?{...f,hash:ur(f)}:{...f}}function h_(e,t){const n=ur(Array.isArray(e)?yo(e,t):e);return n.startsWith("0x")?n.slice(0,10):sr(n,0,4)}function Gw(...e){const t=(()=>{if(Array.isArray(e[0])){const[r,i]=e;return yo(r,i)}return e[0]})(),n=typeof t=="string"?t:aa(t);return ka(n)}function ur(e,t){const n=Array.isArray(e)?yo(e,t):e;if(typeof n!="string"&&"hash"in n&&n.hash)return n.hash;const r=Gw(n),i=ya.signatureHash.get(r);if(i)return i;const s=Xl(zf(r));return ya.signatureHash.set(r,s),s}class Ww extends we{constructor(t,n){super("Found ambiguous types in overloaded ABI Items.",{metaMessages:[`\`${t.type}\` in \`${ka(aa(t.abiItem))}\`, and`,`\`${n.type}\` in \`${ka(aa(n.abiItem))}\``,"","These types encode differently and cannot be distinguished at runtime.","Remove one of the ambiguous items in the ABI."]}),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"AbiItem.AmbiguityError"})}}class Ns extends we{constructor({name:t,data:n,type:r="item"}){const i=t?` with name "${t}"`:n?` with data "${n}"`:"";super(`ABI ${r}${i} not found.`),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"AbiItem.NotFoundError"})}}function Vw(...e){const[t,n]=(()=>{if(Array.isArray(e[0])){const[s,o]=e;return[Zw(s),o]}return e})(),{bytecode:r,args:i}=n;return fc(r,t.inputs?.length&&i?.length?i_(t.inputs,i):"0x")}function Yw(e){return Vc(e)}function Zw(e){const t=e.find(n=>n.type==="constructor");if(!t)throw new Ns({name:"constructor"});return t}function Xw(e,t={}){return Vc(e,t)}function Jw(e){return ur(e)}function Qw(...e){const[t,n,r={}]=(()=>{if(Array.isArray(e[0])){const[s,o,a,c]=e;return[$a(s,o),a,c]}return e})(),i=r_(t.outputs,n,r);if(!(i&&Object.keys(i).length===0))return i&&Object.keys(i).length===1?Array.isArray(i)?i[0]:Object.values(i)[0]:i}function $n(e,t,n){const r=Array.isArray(e),i=r?$a(e,t,{args:n}):e,s=r?n:t,o=s===void 0?[]:s,{overloads:a}=i,c=a?$a([i,...a],i.name,{args:o}):i,u=e0(c);return o.length===0?u:t_(c.inputs,o,u)}function Mr(e,t={}){return Vc(e,t)}function $a(e,t,n){const r=yo(e,t,n);if(r.type!=="function")throw new Ns({name:t,type:"function"});return r}function e0(e){return h_(e)}const Pa="0xeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",Ms="0x0000000000000000000000000000000000000000",t0="0x6080604052348015600e575f80fd5b5061016d8061001c5f395ff3fe608060405234801561000f575f80fd5b5060043610610029575f3560e01c8063f8b2cb4f1461002d575b5f80fd5b610047600480360381019061004291906100db565b61005d565b604051610054919061011e565b60405180910390f35b5f8173ffffffffffffffffffffffffffffffffffffffff16319050919050565b5f80fd5b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f6100aa82610081565b9050919050565b6100ba816100a0565b81146100c4575f80fd5b50565b5f813590506100d5816100b1565b92915050565b5f602082840312156100f0576100ef61007d565b5b5f6100fd848285016100c7565b91505092915050565b5f819050919050565b61011881610106565b82525050565b5f6020820190506101315f83018461010f565b9291505056fea26469706673582212203b9fe929fe995c7cf9887f0bdba8a36dd78e8b73f149b17d2d9ad7cd09d2dc6264736f6c634300081a0033",m_="0x608060405234801561000f575f5ffd5b5060043610610029575f3560e01c8063fd00430c1461002d575b5f5ffd5b6100476004803603810190610042919061012b565b610049565b005b80825f375f5f825f865afa610060573d5f5f3e3d5ffd5b3d5f5f3e3d5ff35b5f5ffd5b5f5ffd5b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f61009982610070565b9050919050565b6100a98161008f565b81146100b3575f5ffd5b50565b5f813590506100c4816100a0565b92915050565b5f5ffd5b5f5ffd5b5f5ffd5b5f5f83601f8401126100eb576100ea6100ca565b5b8235905067ffffffffffffffff811115610108576101076100ce565b5b602083019150836001820283011115610124576101236100d2565b5b9250929050565b5f5f5f6040848603121561014257610141610068565b5b5f61014f868287016100b6565b935050602084013567ffffffffffffffff8111156101705761016f61006c565b5b61017c868287016100d6565b9250925050925092509256fea2646970667358221220635ed99185cacf3f2acba6921f23687c969cec2bbaf5f9ad599f507e6e105e6964736f6c63430008230033",Or=1000000n,n0=0x00000000000000000000000000000000deadbeefn,r0=Jw(Xw("event Transfer(address indexed from, address indexed to, uint256 value)")),dd=Mr("function balanceOf(address) returns (uint256)"),fd=Mr("function decimals() returns (uint256)"),ld=Mr("function tokenURI(uint256) returns (string)"),_d=Mr("function symbol() returns (string)"),i0=Mr("function query(address target, bytes data)");async function s0(e,t){const{blockNumber:n,blockTag:r,calls:i,stateOverrides:s,traceAssetChanges:o,traceTransfers:a,validation:c}=t,u=t.account?ye(t.account):void 0;if(o&&!u)throw new ee("`account` is required when `traceAssetChanges` is true");const d=u?Vw(Yw("constructor(bytes, bytes)"),{bytecode:wb,args:[t0,$n(Mr("function getBalance(address)"),[u.address])]}):void 0,l=r??e.experimental_blockTag??"latest";let f=n;if(o&&typeof f!="bigint"&&l!=="earliest"&&l!=="pending")if(l==="latest")f=await Vt(e,{cacheTime:0});else{const G=await nt(e,{blockTag:l});if(typeof G.number!="bigint")throw new ee(`Block tag \`${l}\` did not resolve to a number.`);f=G.number}const _=typeof f=="bigint"?{blockNumber:f}:{blockTag:l},p=o?await Bs(e,{..._,blocks:[{calls:i.map(G=>({...G,from:u.address})),stateOverrides:s}],traceTransfers:a,validation:c}):void 0,m=p?[...new Set([...o0(p[0].calls.flatMap(G=>G.logs??[]),u.address),...t.calls.map(G=>G.to?.toLowerCase())])].filter(G=>!!G&&G!==Pa&&G!==Ms):[],w=a0([...u?[u.address]:[],...m,...s?.map(({address:G})=>G)??[]]),g=[{address:w,code:m_}],[v,x]=await Promise.all([o?Promise.all([md(e,{account:u.address,..._,data:d,stateOverride:s}),...m.map(G=>md(e,{account:u.address,address:G,..._,data:$n(dd,[u.address]),staticCallAddress:w,stateOverride:s}))]):[],Bs(e,{..._,blocks:[{calls:[...i,{to:Ms}].map(G=>({...G,from:u?.address})),stateOverrides:s},...o?[{calls:[{data:d}]},{calls:m.map(G=>({to:w,gas:Or,data:Dr(G,$n(dd,[u.address]))})),stateOverrides:g},{calls:m.map(G=>({to:w,gas:Or,data:Dr(G,$n(fd))})),stateOverrides:g},{calls:m.map(G=>({to:w,gas:Or,data:Dr(G,$n(ld,[0n]))})),stateOverrides:g},{calls:m.map(G=>({to:w,gas:Or,data:Dr(G,$n(_d))})),stateOverrides:g}]:[]],traceTransfers:a,validation:c})]),C=x[0],[F,S,U,$,E]=o?x.slice(1):[],{calls:k,...A}=C,M=k.slice(0,-1),K=v.map(G=>hd(G)?it(G.data):null),q=F?.calls??[],z=S?.calls??[],Y=[...q,...z].map(G=>hd(G)?it(G.data):null),ae=(U?.calls??[]).map(G=>zo(G,fd)),fe=(E?.calls??[]).map(G=>zo(G,_d)),Ce=($?.calls??[]).map(G=>zo(G,ld)),W=[];for(const[G,tt]of Y.entries()){const zi=K[G],To=v[G],Rr=typeof zi=="bigint"?zi:G>0&&To?.status==="success"&&To.data==="0x"?0n:null;if(typeof tt!="bigint"||typeof Rr!="bigint")continue;const Eu=ae[G-1],Em=fe[G-1],Im=Ce[G-1],Tm=G===0?{address:Pa,decimals:18,symbol:"ETH"}:{address:m[G-1],decimals:typeof Eu=="bigint"?Number(Eu):Im?1:void 0,symbol:Em??void 0};W.push({token:Tm,value:{pre:Rr,post:tt,diff:tt-Rr}})}return{assetChanges:W,block:A,results:M}}function Dr(e,t){return $n(i0,[e,t])}function o0(e,t){const n=Tf(t.toLowerCase(),{size:32});return e.filter(r=>r.topics[0]?.toLowerCase()!==r0||r.address.toLowerCase()===Pa?!1:r.topics[1]?.toLowerCase()===n||r.topics[2]?.toLowerCase()===n).map(r=>r.address.toLowerCase())}function hd(e){return e.status==="success"&&/^0x[\da-f]{64}$/i.test(e.data)}function zo(e,t){if(e.status==="failure"||e.data==="0x")return null;try{return Qw(t,e.data)}catch{return null}}async function md(e,t){const{account:n,address:r,blockNumber:i,blockTag:s,data:o,staticCallAddress:a,stateOverride:c}=t;try{return{data:(await vn({...e,ccipRead:!1},{account:r?Ms:n,data:r?Dr(r,o):o,stateOverride:r&&a?[...c??[],{address:a,code:m_}]:c,...r?{gas:Or,to:a}:{},...typeof i=="bigint"?{blockNumber:i}:{blockTag:s}})).data??"0x",status:"success"}}catch(u){if(!(u instanceof _c)||!(u.cause instanceof Of))throw u;return{data:"0x",status:"failure"}}}function a0(e){const t=new Set(e.map(r=>r.toLowerCase()));let n=n0;for(;t.has(`0x${n.toString(16).padStart(40,"0")}`);)n++;return`0x${n.toString(16).padStart(40,"0")}`}const c0=[{type:"address"},{type:"bytes"},{type:"bytes"}],u0="0x6492649264926492649264926492649264926492649264926492649264926492",d0="6492649264926492649264926492649264926492649264926492649264926492";function f0(e){const{data:t,signature:n,to:r}=e;return fc(i_(c0,[r,t,n]),u0)}function l0(e){return typeof e!="string"?!1:(e.startsWith("0x")?e.slice(2):e.replace("0x","")).slice(-64)===d0}function b_({r:e,s:t,to:n="hex",v:r,yParity:i}){const s=(()=>{if(i===0||i===1)return i;if(r&&(r===27n||r===28n||r>=35n))return r%2n===0n?1:0;throw new Error("Invalid `v` or `yParity` value")})(),o=`0x${new hc.Signature(it(e),it(t)).toCompactHex()}${s===0?"1b":"1c"}`;return n==="hex"?o:Ge(o)}async function go(e,t){const{address:n,chain:r=e.chain,hash:i,erc6492VerifierAddress:s=t.universalSignatureVerifierAddress??(()=>{const{blockNumber:u}=t,d=r?.contracts?.erc6492Verifier;if(!(u!==void 0&&d?.blockCreated&&d.blockCreated>u))return d?.address})(),multicallAddress:o=t.multicallAddress??r?.contracts?.multicall3?.address,mode:a="auto"}=t;if(n===Ms)return!1;if(r?.verifyHash)return await r.verifyHash(e,t);const c=(()=>{const u=t.signature;return _n(u)?u:typeof u=="object"&&"r"in u&&"s"in u?b_(u):$e(u)})();try{if(a==="eoa")try{if(vt(Un(n),await la({hash:i,signature:c})))return!0}catch{}return Tw(c)?await _0(e,{...t,multicallAddress:o,signature:c}):await h0(e,{...t,verifierAddress:s,signature:c})}catch(u){if(a!=="eoa")try{if(vt(Un(n),await la({hash:i,signature:c})))return!0}catch{}if(u instanceof un)return!1;throw u}}async function _0(e,t){const{address:n,blockHash:r,blockNumber:i,blockTag:s,hash:o,multicallAddress:a,requireCanonical:c}=t,{authorization:u,data:d,signature:l,to:f}=Iw(t.signature);if(await Es(e,{address:n,blockHash:r,blockNumber:i,blockTag:s,requireCanonical:c})===hn(["0xef0100",u.address]))return await m0(e,{...t,signature:l});const p={address:u.address,chainId:Number(u.chainId),nonce:Number(u.nonce),r:H(u.r,{size:32}),s:H(u.s,{size:32}),yParity:u.yParity};if(!await ng({address:n,authorization:p}))throw new un;const{data:w}=await vn({...e,ccipRead:!1},{...a?{to:a}:{code:lc},authorizationList:[p],blockHash:r,blockNumber:i,blockTag:s??"pending",data:ze({abi:dr,functionName:"aggregate3",args:[[...d?[{allowFailure:!0,target:f??n,callData:d}]:[],{allowFailure:!0,target:n,callData:ze({abi:ca,functionName:"isValidSignature",args:[o,l]})}]]}),requireCanonical:c}),g=Xt({abi:dr,functionName:"aggregate3",data:w??"0x"}),v=g[g.length-1];if(v?.success&&v.returnData.startsWith("0x1626ba7e"))return!0;throw new un}async function h0(e,t){const{address:n,factory:r,factoryData:i,hash:s,signature:o,verifierAddress:a,...c}=t,u=await(async()=>!r&&!i||l0(o)?o:f0({data:i,signature:o,to:r}))(),d=a?{batch:!1,to:a,data:ze({abi:Ru,functionName:"isValidSig",args:[n,s,u]}),...c}:{data:Df({abi:Ru,args:[n,s,u],bytecode:kb}),...c},{data:l}=await vn({...e,ccipRead:!1},d).catch(f=>{throw f instanceof _c?new un:f});if(vb(l??"0x0"))return!0;throw new un}async function m0(e,t){const{address:n,blockHash:r,blockNumber:i,blockTag:s,hash:o,requireCanonical:a,signature:c}=t,{data:u}=await vn({...e,ccipRead:!1},{batch:!1,blockHash:r,blockNumber:i,blockTag:s,data:ze({abi:ca,functionName:"isValidSignature",args:[o,c]}),requireCanonical:a,to:n}).catch(l=>{throw l instanceof _c?new un:l});if((()=>{try{return Xt({abi:ca,functionName:"isValidSignature",data:u??"0x"})}catch{throw new un}})().startsWith("0x1626ba7e"))return!0;throw new un}class un extends Error{}async function b0(e,{address:t,message:n,factory:r,factoryData:i,signature:s,...o}){const a=jc(n);return j(e,go,"verifyHash")({address:t,factory:r,factoryData:i,hash:a,signature:s,...o})}async function p0(e,t){const{address:n,factory:r,factoryData:i,signature:s,message:o,primaryType:a,types:c,domain:u,...d}=t,l=Gl({message:o,primaryType:a,types:c,domain:u});return j(e,go,"verifyHash")({address:n,factory:r,factoryData:i,hash:l,signature:s,...d})}function p_(e,{emitOnBegin:t=!1,emitMissed:n,onBlockNumber:r,onError:i,poll:s,pollingInterval:o=e.pollingInterval}){const a=typeof s<"u"?s:_o(e),c=e.chain?.blockTime,u=n??(c!==void 0&&o>c/2);let d;return a?(()=>{const _=Re(["watchBlockNumber",e.uid,t,u,o]);return Nt(_,{onBlockNumber:r,onError:i},p=>Nr(async()=>{try{const m=await j(e,Vt,"getBlockNumber")({cacheTime:0});if(d!==void 0){if(m===d)return;if(m-d>1&&u)for(let w=d+1n;w<m;w++)p.onBlockNumber(w,d),d=w}(d===void 0||m>d)&&(p.onBlockNumber(m,d),d=m)}catch(m){p.onError?.(m)}},{emitOnBegin:t,interval:o}))})():(()=>{const _=Re(["watchBlockNumber",e.uid,t,u]);return Nt(_,{onBlockNumber:r,onError:i},p=>{let m=!0,w=()=>m=!1;return(async()=>{try{const g=Ai(e),{unsubscribe:v}=await g.subscribe({params:["newHeads"],onData(x){if(!m)return;const C=it(x.result?.number);p.onBlockNumber(C,d),d=C},onError(x){p.onError?.(x)}});w=v,m||w()}catch(g){i?.(g)}})(),()=>w()})})()}const Lo=new Map;async function Aa(e,t){const{checkReplacement:n=e.chain?.supportsTransactionReplacementDetection??!0,confirmations:r=1,hash:i,onReplaced:s,retryCount:o=6,retryDelay:a=({count:A})=>~~(1<<A)*200,signal:c,timeout:u=18e4}=t;if(c?.aborted)throw Tt(c);const d=e.chain?.transactionReplacement?.getKey?void 0:t.replacement,l=A=>e.chain?.transactionReplacement?.getKey?.(A)??String(A.nonce),f=t.pollingInterval?t.pollingInterval:e.chain?.experimental_preconfirmationTime?e.chain.experimental_preconfirmationTime:e.pollingInterval,_=Re(["waitForTransactionReceipt",e.uid,i,{checkReplacement:n,confirmations:r,pollingInterval:f,replacement:d,retryCount:o,signal:c?bo():void 0,timeout:u}]);let p,m,w,g=!1,v,x,C,F=!1;const{promise:S,resolve:U,reject:$}=Sf(),E=u?setTimeout(()=>{F=!0,x?.(),Sn.get(_)?.current.length||(C?.(),v=void 0),$(new jf({hash:i}))},u):void 0,k=()=>{clearTimeout(E),C?.(),x?.(),$(Tt(c))};return c?.addEventListener("abort",k,{once:!0}),x=Nt(_,{onReplaced:s,resolve:U,reject:$},async A=>{if(m=await j(e,er,"getTransactionReceipt")({hash:i}).catch(()=>{}),c?.aborted)return;if(m&&r<=1){clearTimeout(E),A.resolve(m),x?.();return}if(F&&!Sn.get(_)?.current.length)return;const M=async K=>{const q=D=>{v=void 0,clearTimeout(E),C?.(),D(),x?.()};let z=K;try{if(m){if(r>1&&(!m.blockNumber||z-m.blockNumber+1n<r))return;const D=await j(e,er,"getTransactionReceipt")({hash:m.transactionHash}).catch(ae=>ae instanceof Yi?null:void 0);if(D===void 0)return;if(!D){m=void 0,w||(p=void 0),w=void 0;return}if(m=D,r>1&&(!D.blockNumber||z-D.blockNumber+1n<r))return;const Y=w;Y&&(Y.transaction.blockHash!==D.blockHash&&(Y.transaction=await j(e,Wr,"getTransaction")({hash:D.transactionHash})),Y.transactionReceipt=D),q(()=>{Y&&A.onReplaced?.(Y),A.resolve(D)});return}if(n&&!p&&(g=!0,await Ss(async()=>{p=await j(e,Wr,"getTransaction")({hash:i}),p.blockNumber&&(z=p.blockNumber)},{delay:a,retryCount:o,signal:c,shouldRetry:({error:D})=>!(d&&D instanceof os)}),g=!1),m=await j(e,er,"getTransactionReceipt")({hash:i}),r>1&&(!m.blockNumber||z-m.blockNumber+1n<r))return;q(()=>A.resolve(m))}catch(D){if(D instanceof os||D instanceof Yi){g=!1;const Y=p??(n&&d?{...d,hash:i.toLowerCase()}:void 0);if(!Y||Y.blockNumber)return;try{if(!p){g=!0;const W=await j(e,Wr,"getTransaction")({nonce:Y.nonce,sender:Y.from}).catch(G=>{(G instanceof lr||G instanceof rn)&&(p=Y)});if(g=!1,W?.hash.toLowerCase()===Y.hash){p=W;return}if(W){const G=await j(e,er,"getTransactionReceipt")({hash:W.hash}).catch(tt=>{if(!(tt instanceof Yi))throw tt});if(!G||(m=G,w={reason:e.chain?.transactionReplacement?.getReason?.({replaced:Y,replacement:W})??bd(Y,W),replacedTransaction:Y,transaction:W,transactionReceipt:m},r>1&&(!m.blockNumber||z-m.blockNumber+1n<r)))return;q(()=>{A.onReplaced?.(w),A.resolve(m)});return}}g=!0;const ae=await Ss(()=>j(e,nt,"getBlock")({blockNumber:z,includeTransactions:!0}),{delay:a,retryCount:o,signal:c,shouldRetry:({error:W})=>W instanceof yc});g=!1;const fe=l(Y),Ce=ae.transactions.find(W=>vt(W.from,Y.from)&&W.hash!==Y.hash&&l(W)===fe);if(!Ce||(m=await j(e,er,"getTransactionReceipt")({hash:Ce.hash}),w={reason:e.chain?.transactionReplacement?.getReason?.({replaced:Y,replacement:Ce})??bd(Y,Ce),replacedTransaction:Y,transaction:Ce,transactionReceipt:m},r>1&&(!m.blockNumber||z-m.blockNumber+1n<r)))return;q(()=>{A.onReplaced?.(w),A.resolve(m)})}catch(ae){q(()=>A.reject(ae))}}else q(()=>A.reject(D))}};C=j(e,p_,"watchBlockNumber")({emitMissed:!0,emitOnBegin:!0,poll:!0,pollingInterval:f,async onBlockNumber(K){if(!Sn.get(_)?.current.length){C?.();return}for(v=K;v!==void 0&&!g;){const q=v;v=void 0,await M(q)}}}),Lo.set(_,C)}),S.finally(()=>{c?.removeEventListener("abort",k),clearTimeout(E),x?.(),!Sn.get(_)?.current.length&&(Lo.get(_)?.(),Lo.delete(_))})}function bd(e,t){return(t.to&&e.to?vt(t.to,e.to):t.to===e.to)&&t.value===e.value&&t.input===e.input?"repriced":t.from===t.to&&t.value===0n?"cancelled":"replaced"}const y0=["size","totalDifficulty","transactions","uncles","withdrawals"];function g0(e,{onBlockHeader:t,onError:n}){let r;const i=Re(["watchBlockHeaders",e.uid]);return Nt(i,{onBlockHeader:t,onError:n},s=>{let o=!0,a=!1,c=()=>o=!1;return(async()=>{try{const u=Ai(e),{unsubscribe:d}=await u.subscribe({params:["newHeads"],onData(l){if(!o)return;const f=(e.chain?.formatters?.block?.format||wc)(l.result,"watchBlockHeaders");for(const _ of y0)delete f[_];s.onBlockHeader(f,r),r=f},onError(l){a&&s.onError?.(l)}});a=!0,c=d,o||c()}catch(u){s.onError?.(u)}})(),()=>c()})}function w0(e,{blockTag:t=e.experimental_blockTag??"latest",emitMissed:n,emitOnBegin:r=!1,onBlock:i,onError:s,includeTransactions:o,poll:a,pollingInterval:c=e.pollingInterval}){const u=typeof a<"u"?a:_o(e),d=o??!1,l=e.chain?.blockTime,f=n??((t==="latest"||t==="pending")&&l!==void 0&&c>l/2),_=n===void 0?100:Number.POSITIVE_INFINITY;let p;return u?(()=>{const g=Re(["watchBlocks",e.uid,t,f,r,d,_,c]);return Nt(g,{onBlock:i,onError:s},v=>Nr(async()=>{try{const x=await j(e,nt,"getBlock")({blockTag:t,includeTransactions:d});if(x.number!==null&&p?.number!=null){if(x.number===p.number)return;const C=Number(x.number-p.number)-1;if(C>0&&C<=_&&f){const S=p.number+1n;for(let U=0;U<C;U+=10){const $=await Promise.all(Array.from({length:Math.min(10,C-U)},(E,k)=>j(e,nt,"getBlock")({blockNumber:S+BigInt(U+k),includeTransactions:d})));for(const E of $)v.onBlock(E,p),p=E}}}(p?.number==null||t==="pending"&&x?.number==null||x.number!==null&&x.number>p.number)&&(v.onBlock(x,p),p=x)}catch(x){v.onError?.(x)}},{emitOnBegin:r,interval:c}))})():(()=>{let g=!0,v=!0,x=()=>g=!1;return(async()=>{try{r&&j(e,nt,"getBlock")({blockTag:t,includeTransactions:d}).then(S=>{g&&v&&(i(S,void 0),p=S,v=!1)}).catch(s);const C=Ai(e),{unsubscribe:F}=await C.subscribe({params:["newHeads"],async onData(S){if(!g)return;const U=await j(e,nt,"getBlock")({blockNumber:S.result?.number,includeTransactions:d}).catch($=>{g&&s?.($)});!g||!U||(i(U,p),v=!1,p=U)},onError(S){s?.(S)}});x=F,g||x()}catch(C){s?.(C)}})(),()=>{g=!1,x()}})()}function k0(e,{address:t,args:n,batch:r=!0,event:i,events:s,fromBlock:o,onError:a,onLogs:c,poll:u,pollingInterval:d=e.pollingInterval,strict:l}){const f=typeof u<"u"?u:typeof o=="bigint"?!0:_o(e),_=l??!1;return f?(()=>{const w=Re(["watchEvent",t,n,r,e.uid,i,s,d,_,o]);return Nt(w,{onLogs:c,onError:a},g=>{let v=!0,x=o===void 0?void 0:o-1n,C,F=!1;const S=E=>{if(E.length!==0)if(r)g.onLogs(E);else for(const k of E)g.onLogs([k])},U=(E,k)=>j(e,fo,"getLogs")({address:t,args:n,event:i,events:s,fromBlock:E,strict:_,toBlock:k}),$=Nr(async()=>{if(!F){try{const E=x??await j(e,Vt,"getBlockNumber")({});C=await j(e,zl,"createEventFilter")({address:t,args:n,event:i,events:s,strict:_,fromBlock:x===void 0?void 0:x+1n}),x=E}catch{C=void 0}if(F=!0,C)return}try{if(C){const A=await j(e,lo,"getFilterChanges")({filter:C});x=A.at(-1)?.blockNumber??x,S(A);return}const E=await j(e,Vt,"getBlockNumber")({});x??=E;let k=E-x;for(;x<E;){const A=x+1n,M=x+k,K=M<E?M:E,q=await U(A,K).catch(z=>{if(A===K||!Bc(z))throw z});if(!v)return;if(!q){k=(K-A+1n)/2n;continue}x=K,S(q)}}catch(E){C&&E instanceof Ln&&(F=!1),g.onError?.(E)}},{emitOnBegin:!0,interval:d});return async()=>{v=!1,C&&await j(e,ho,"uninstallFilter")({filter:C}),$()}})})():(()=>{let w=!0,g=()=>w=!1;return(async()=>{try{const v=Ai(e),x=s??(i?[i]:void 0),C=Tc({args:n,event:i,events:s}),{unsubscribe:F}=await v.subscribe({params:["logs",{address:t,topics:C}],onData(S){if(!w)return;const U=S.result;try{const{eventName:$,args:E}=kl({abi:x??[],data:U.data,topics:U.topics,strict:_}),k=Bt(U,{args:E,eventName:$});c([k])}catch($){if((x||l)&&($ instanceof Ic||$ instanceof eo||$ instanceof to))return;let E,k;if($ instanceof rs||$ instanceof sc){if(l)return;E=$.abiItem.name,k=$.abiItem.inputs?.some(M=>!("name"in M&&M.name))}const A=Bt(U,{args:k?[]:{},eventName:E});c([A])}},onError(S){a?.(S)}});g=F,w||g()}catch(v){a?.(v)}})(),()=>g()})()}function v0(e,{batch:t=!0,onError:n,onTransactions:r,poll:i,pollingInterval:s=e.pollingInterval}){return(typeof i<"u"?i:e.transport.type!=="webSocket"&&e.transport.type!=="ipc")?(()=>{const u=Re(["watchPendingTransactions",e.uid,t,s]);return Nt(u,{onTransactions:r,onError:n},d=>{let l;const f=Nr(async()=>{try{if(!l)try{l=await j(e,Ll,"createPendingTransactionFilter")({});return}catch(p){throw f(),p}const _=await j(e,lo,"getFilterChanges")({filter:l});if(_.length===0)return;if(t)d.onTransactions(_);else for(const p of _)d.onTransactions([p])}catch(_){d.onError?.(_)}},{emitOnBegin:!0,interval:s});return async()=>{l&&await j(e,ho,"uninstallFilter")({filter:l}),f()}})})():(()=>{let u=!0,d=()=>u=!1;return(async()=>{try{const{unsubscribe:l}=await e.transport.subscribe({params:["newPendingTransactions"],onData(f){if(!u)return;const _=f.result;r([_])},onError(f){n?.(f)}});d=l,u||d()}catch(l){n?.(l)}})(),()=>d()})()}const x0=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(\.\d+)?(Z|[+-]\d{2}:\d{2})$/;function $0(e){const t=e.match(x0);if(!t||Number.isNaN(new Date(e).getTime()))return!1;const[n,r,i,s,o,a]=t.slice(1,7).map(Number),c=new Date(0);return c.setUTCFullYear(n,r-1,i),c.setUTCHours(s,o,a),c.getUTCMonth()===r-1&&c.getUTCDate()===i&&c.getUTCHours()===s&&c.getUTCMinutes()===o&&c.getUTCSeconds()===a}function Oo(e){return $0(e)?new Date(e):new Date(Number.NaN)}function P0(e){const t=e.match(A0),{scheme:n,statement:r,...i}=t?.groups??{},s=(()=>{const w=e.slice(t?.[0].length??0);return t&&r===void 0&&w.startsWith(`
`)?w.slice(1):w})(),o=s.match(C0);if(s&&!o)return{};const{chainId:a,expirationTime:c,issuedAt:u,notBefore:d,requestId:l,resources:f,..._}=o?.groups??{},p=f?.split(`
- `).slice(1),m=Number(a);return{...i,..._,...a&&Number.isSafeInteger(m)?{chainId:m}:{},...c?{expirationTime:Oo(c)}:{},...u?{issuedAt:Oo(u)}:{},...d?{notBefore:Oo(d)}:{},...l!==void 0?{requestId:l}:{},...p?{resources:p}:{},...n?{scheme:n}:{},...r!==void 0?{statement:r}:{}}}const A0=/^(?:(?<scheme>[a-zA-Z][a-zA-Z0-9+\-.]*):\/\/)?(?<domain>(?:(?:[a-zA-Z0-9\-._~!$&'()*+,;=:]|%[0-9a-fA-F]{2})*@)?(?:\[[a-zA-Z0-9\-._~!$&'()*+,;=:]+\]|(?:[a-zA-Z0-9\-._~!$&'()*+,;=]|%[0-9a-fA-F]{2})+)(?::[0-9]{1,5})?) (?:wants you to sign in with your Ethereum account:\n)(?<address>0x[a-fA-F0-9]{40})\n\n(?:(?<statement>.*)\n\n)?/,C0=/^(?:URI: (?<uri>.+))\n(?:Version: (?<version>.+))\n(?:Chain ID: (?<chainId>\d+))\n(?:Nonce: (?<nonce>[a-zA-Z0-9]+))\n(?:Issued At: (?<issuedAt>.+))(?:\nExpiration Time: (?<expirationTime>.+))?(?:\nNot Before: (?<notBefore>.+))?(?:\nRequest ID: (?<requestId>.*))?(?:\nResources:(?<resources>(?:\n- .+)*))?$/;function pd(e){if(/[^a-z0-9:/?#[\]@!$&'()*+,;=.\-_~%]/i.test(e)||/%[^0-9a-f]/i.test(e)||/%[0-9a-f](:?[^0-9a-f]|$)/i.test(e))return!1;const t=I0(e),n=t[1],r=t[2],i=t[3],s=t[4],o=t[5];if(!(n?.length&&i.length>=0))return!1;if(r?.length){if(!(i.length===0||/^\//.test(i)))return!1}else if(/^\/\//.test(i))return!1;if(r?.includes("[")){const c=r.match(/^(?:[^@]*@)?\[([^\]]*)\](?::\d*)?$/);if(!c||!S0(c[1]))return!1}if(!/^[a-z][a-z0-9+\-.]*$/.test(n.toLowerCase()))return!1;let a="";return a+=`${n}:`,r?.length&&(a+=`//${r}`),a+=i,s?.length&&(a+=`?${s}`),o?.length&&(a+=`#${o}`),a}function S0(e){if(/^v[0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+$/i.test(e))return!0;const t=e.split("::");if(t.length>2)return!1;const n=t.flatMap(o=>o?o.split(":"):[]),r=t.at(-1)?.split(":").at(-1),i=r?.includes(".")?2:0;if(i){if(!E0.test(r))return!1;n.pop()}if(!n.every(o=>/^[0-9a-f]{1,4}$/i.test(o)))return!1;const s=n.length+i;return t.length===2?s<=7:s===8}const yd="(?:25[0-5]|2[0-4][0-9]|[01]?[0-9]?[0-9])",E0=new RegExp(`^${yd}(?:\\.${yd}){3}$`);function I0(e){return e.match(/(?:([^:/?#]+):)?(?:\/\/([^/?#]*))?([^?#]*)(?:\?([^#]*))?(?:#(.*))?/)}function T0(e){const{address:t,chainId:n,domain:r,message:i,nonce:s,scheme:o,time:a=new Date}=e;if(n!==void 0&&i.chainId!==n||r!==void 0&&i.domain!==r||s!==void 0&&i.nonce!==s||o!==void 0&&(i.scheme??"https")!==o||i.nonce!==void 0&&!B0.test(i.nonce)||i.version!==void 0&&i.version!=="1"||i.uri!==void 0&&!pd(i.uri)||i.resources?.some(c=>!pd(c))||Number.isNaN(a.getTime())||i.issuedAt&&Number.isNaN(i.issuedAt.getTime())||i.expirationTime&&(Number.isNaN(i.expirationTime.getTime())||a>=i.expirationTime)||i.notBefore&&(Number.isNaN(i.notBefore.getTime())||a<i.notBefore))return!1;try{if(!i.address||!ut(i.address,{strict:!1})||t!==void 0&&!vt(i.address,t))return!1}catch{return!1}return!0}const B0=/^[a-zA-Z0-9]{8,}$/;async function N0(e,t){const{address:n,chainId:r,domain:i,message:s,nonce:o,scheme:a,signature:c,time:u=new Date,...d}=t,l=P0(s);if(!l.address||!T0({address:n,chainId:r,domain:i,message:l,nonce:o,scheme:a,time:u}))return!1;const _=jc(s);return go(e,{address:l.address,hash:_,signature:c,...d})}function Yc(e,t){return{amount:e,decimals:t,formatted:Wc(e,t)}}function y_(e,t){if(typeof e=="bigint")return e;const n=e.decimals??t;return Nw(e.formatted,M0(n))}function M0(e){if(e===void 0)throw new Error("Token decimals are required. Pass `amount.decimals` or select a declared token.");return e}function g_(e,t){return typeof e=="bigint"?t:e.decimals??t}function Jt(e,t){const{decimals:n,token:r}=t,i=w_(e,r);if(i)return{address:i.address,decimals:n??i.decimals};if(ut(r,{strict:!1}))return{address:r,decimals:n??F0(e,r)};throw new Error(`Token "${r}" is not a declared ERC-20 token on the client's \`tokens\` array (with an address for the client's chain), and is not a valid address.`)}function w_(e,t){const n=e.tokens,r=e.chain?.id;if(!n||r===void 0)return;const i=R0(n,t);if(i)return Ca(i,r);if(ut(t,{strict:!1}))for(const s of n){const o=Ca(s,r);if(o&&vt(o.address,t))return o}}function Ca(e,t){if(e.addresses[t])return e(t)}function R0(e,t){const n=t.toLowerCase();for(const r of e)if(r.symbol?.toLowerCase()===n)return r}function F0(e,t){const n=e.tokens,r=e.chain?.id;if(n&&r!==void 0)for(const i of n){const s=Ca(i,r);if(s&&vt(s.address,t))return s.decimals}}async function Zc(e,t){const{address:n,decimals:r}=Jt(e,t);return r!==void 0?{address:n,decimals:r}:{address:n,decimals:await Fe(e,{abi:He,address:n,functionName:"decimals"})}}function Rs(e){const{account:t,chain:n,gas:r,maxFeePerGas:i,maxPriorityFeePerGas:s,nonce:o}=e;return{account:t,chain:n,gas:r,maxFeePerGas:i,maxPriorityFeePerGas:s,nonce:o}}function Ei(e){return{...e,data:ze(e),to:e.address}}async function pr(e,t){return pr.inner(Dn,e,t)}(function(e){async function t(o,a,c){return await o(a,{...c,...e.call(a,c)})}e.inner=t;function n(o,a){return Ei(U0(o,a))}Object.defineProperty(e,"call",{configurable:!0,enumerable:!0,value:n,writable:!0});async function r(o,a){return Ec(o,{...Rs(a),...e.call(o,a)})}e.estimateGas=r;async function i(o,a){return Nc(o,{...Rs(a),...e.call(o,a)})}e.simulate=i;function s(o){const[a]=Pi({abi:He,logs:o,eventName:"Approval",strict:!0});if(!a)throw new Error("`Approval` event not found.");return a}e.extractEvent=s})(pr||(pr={}));function U0(e,t){const{amount:n,spender:r,token:i}=t,{address:s,decimals:o}=Jt(e,{token:i});return{abi:He,address:s,args:[r,y_(n,o)],functionName:"approve"}}async function Xc(e,{serializedTransaction:t,throwOnReceiptRevert:n,timeout:r}){const i=await e.request({method:"eth_sendRawTransactionSync",params:r?[t,r]:[t]},{retryCount:0}),o=(e.chain?.formatters?.transactionReceipt?.format||Fc)(i);if(o.status==="reverted"&&n)throw new Zi({receipt:o});return o}const Do=new Wn(128);async function k_(e,t){const{account:n=e.account,assertChainId:r=!0,chain:i=e.chain,accessList:s,authorizationList:o,blobs:a,data:c,dataSuffix:u=typeof e.dataSuffix=="string"?e.dataSuffix:e.dataSuffix?.value,gas:d,gasPrice:l,maxFeePerBlobGas:f,maxFeePerGas:_,maxPriorityFeePerGas:p,nonce:m,pollingInterval:w,throwOnReceiptRevert:g,type:v,value:x,...C}=t,F=t.timeout??Math.max((i?.blockTime??0)*3,5e3);if(typeof n>"u")throw new Ft({docsPath:"/docs/actions/wallet/sendTransactionSync"});const S=n?ye(n):null,U=u?kt([c??"0x",u.length%2?`0x0${u.slice(2)}`:u]):c;let $;try{kn(t);const E=await(async()=>{if(t.to)return t.to;if(t.to!==null&&o&&o.length>0&&!("signature"in o[0]))return await co({authorization:o[0]}).catch(()=>{throw new ee("`to` is required. Could not infer from `authorizationList`.")})})();if(S?.type==="json-rpc"||S===null){let k;i!==null&&(k=await j(e,xn,"getChainId")({}),r&&Mc({currentChainId:k,chain:i}));const A=e.chain?.formatters?.transactionRequest?.format,K=(A||Vn)({...ki(C,{format:A}),accessList:s,account:S,authorizationList:o,blobs:a,chainId:k,data:U,gas:d,gasPrice:l,maxFeePerBlobGas:f,maxFeePerGas:_,maxPriorityFeePerGas:p,nonce:m,to:E,type:v,value:x},"sendTransaction"),q=Do.get(e.uid),z=q?"wallet_sendTransaction":"eth_sendTransaction",D=await(async()=>{try{return await e.request({method:z,params:[K]},{retryCount:0})}catch(ae){if(q===!1)throw ae;const fe=ae;if(fe.name==="InvalidInputRpcError"||fe.name==="InvalidParamsRpcError"||fe.name==="MethodNotFoundRpcError"||fe.name==="MethodNotSupportedRpcError")return await e.request({method:"wallet_sendTransaction",params:[K]},{retryCount:0}).then(Ce=>(Do.set(e.uid,!0),Ce)).catch(Ce=>{const W=Ce;throw W.name==="MethodNotFoundRpcError"||W.name==="MethodNotSupportedRpcError"?(Do.set(e.uid,!1),fe):W});throw fe}})(),Y=await j(e,Aa,"waitForTransactionReceipt")({checkReplacement:!1,hash:D,pollingInterval:w,timeout:F});if(g&&Y.status==="reverted")throw new Zi({receipt:Y});return Y}if(S?.type==="local"){const k=(()=>{if(!S.nonceManager||typeof m<"u")return S.nonceManager;const Y=S.nonceManager;return{async consume(ae){$={address:ae.address,chainId:ae.chainId};const fe=await Y.consume(ae);return $={...$,nonce:fe},fe},get(ae){return Y.get(ae)},increment(ae){return Y.increment(ae)},reset(ae){return Y.reset(ae)}}})(),A=await j(e,$i,"prepareTransactionRequest")({account:S,accessList:s,authorizationList:o,blobs:a,chain:i,data:U,gas:d,gasPrice:l,maxFeePerBlobGas:f,maxFeePerGas:_,maxPriorityFeePerGas:p,nonce:m,nonceManager:k,parameters:[...Cc,"sidecars"],type:v,value:x,...C,to:E}),M=i?.serializers?.transaction,K=await S.signTransaction(A,{serializer:M}),q=(i??e.chain)?.serializers?.transactionEnvelope,z=q?await q({serializedTransaction:K,transaction:A}):K,D=Date.now();try{return await j(e,Xc,"sendRawTransactionSync")({serializedTransaction:z,throwOnReceiptRevert:g,timeout:t.timeout})}catch(Y){const ae=Y instanceof ee?Y.walk(G=>G?.code===4):null;if(!ae)throw Y;$=void 0;const fe=(()=>{const{data:G}=ae;if(typeof G=="string"&&lg(G))return G;if(ss(z,0,1)==="0x03"){const tt=ug(ss(z,1));if(tt.length===4&&Array.isArray(tt[0]))return Ee(kt(["0x03",bn(tt[0])]))}return Ee(z)})(),Ce=F-(Date.now()-D);if(Ce<=0)throw new jf({hash:fe});const W=await j(e,Aa,"waitForTransactionReceipt")({checkReplacement:!1,hash:fe,pollingInterval:w,timeout:Ce});if(g&&W.status==="reverted")throw new Zi({receipt:W});return W}}throw S?.type==="smart"?new In({metaMessages:["Consider using the `sendUserOperation` Action instead."],docsPath:"/docs/actions/bundler/sendUserOperation",type:"smart"}):new In({docsPath:"/docs/actions/wallet/sendTransactionSync",type:S?.type})}catch(E){throw E instanceof In?E:($&&!(E instanceof Zi)&&S?.nonceManager?.reset($),uo(E,{...t,account:S,chain:t.chain||void 0}))}}async function Jc(e,t){return Dn.internal(e,k_,"sendTransactionSync",t)}async function z0(e,t){const{amount:n,token:r,throwOnReceiptRevert:i=!0}=t,{decimals:s}=Jt(e,{token:r}),o=g_(n,s),a=await pr.inner(Jc,e,{...t,throwOnReceiptRevert:i}),{args:c}=pr.extractEvent(a.logs);return{...c,...o===void 0?{}:{decimals:o,formatted:Wc(c.value,o)},receipt:a}}async function Fs(e,t){const{account:n,decimals:r,spender:i,token:s,...o}=t,[a,{decimals:c}]=await Promise.all([Fe(e,{...o,...Fs.call(e,{account:n,spender:i,token:s})}),Zc(e,{decimals:r,token:s})]);return Yc(a,c)}(function(e){function t(n,r){return Ei({address:Jt(n,r).address,abi:He,functionName:"allowance",args:[r.account,r.spender]})}Object.defineProperty(e,"call",{configurable:!0,enumerable:!0,value:t,writable:!0})})(Fs||(Fs={}));async function Us(e,t){const{account:n=e.account,decimals:r,token:i,...s}=t;if(!n)throw new Ft;const o=ye(n).address,[a,{decimals:c}]=await Promise.all([Fe(e,{...s,...Us.call(e,{account:o,token:i})}),Zc(e,{decimals:r,token:i})]);return Yc(a,c)}(function(e){function t(n,r){const i=r.account??n.account;if(!i)throw new Ft;const s=ye(i).address;return Ei({address:Jt(n,r).address,abi:He,functionName:"balanceOf",args:[s]})}Object.defineProperty(e,"call",{configurable:!0,enumerable:!0,value:t,writable:!0})})(Us||(Us={}));async function L0(e,t){const{token:n,...r}=t,{address:i}=Jt(e,{token:n}),s=w_(e,n),[o,a,c]=await Promise.all([s?.decimals??Fe(e,{...r,abi:He,address:i,functionName:"decimals"}),s?.name??Fe(e,{...r,abi:He,address:i,functionName:"name"}),s?.symbol??Fe(e,{...r,abi:He,address:i,functionName:"symbol"})]);return{decimals:o,name:a,symbol:c}}async function zs(e,t){const{decimals:n,token:r,...i}=t,[s,{decimals:o}]=await Promise.all([Fe(e,{...i,...zs.call(e,{token:r})}),Zc(e,{decimals:n,token:r})]);return Yc(s,o)}(function(e){function t(n,r){return Ei({address:Jt(n,r).address,abi:He,args:[],functionName:"totalSupply"})}Object.defineProperty(e,"call",{configurable:!0,enumerable:!0,value:t,writable:!0})})(zs||(zs={}));async function yr(e,t){return yr.inner(Dn,e,t)}(function(e){async function t(o,a,c){return await o(a,{...c,...e.call(a,c)})}e.inner=t;function n(o,a){return Ei(O0(o,a))}Object.defineProperty(e,"call",{configurable:!0,enumerable:!0,value:n,writable:!0});async function r(o,a){return Ec(o,{...Rs(a),...e.call(o,a)})}e.estimateGas=r;async function i(o,a){return Nc(o,{...Rs(a),...e.call(o,a)})}e.simulate=i;function s(o){const[a]=Pi({abi:He,logs:o,eventName:"Transfer",strict:!0});if(!a)throw new Error("`Transfer` event not found.");return a}e.extractEvent=s})(yr||(yr={}));function O0(e,t){const{amount:n,from:r,to:i,token:s}=t,{address:o,decimals:a}=Jt(e,{token:s}),c=y_(n,a);return r?{abi:He,address:o,args:[r,i,c],functionName:"transferFrom"}:{abi:He,address:o,args:[i,c],functionName:"transfer"}}async function D0(e,t){const{amount:n,token:r,throwOnReceiptRevert:i=!0}=t,{decimals:s}=Jt(e,{token:r}),o=g_(n,s),a=await yr.inner(Jc,e,{...t,throwOnReceiptRevert:i}),{args:c}=yr.extractEvent(a.logs);return{...c,...o===void 0?{}:{decimals:o,formatted:Wc(c.value,o)},receipt:a}}function j0(e){return{call:t=>vn(e,t),createAccessList:t=>Ty(e,t),createBlockFilter:()=>By(e),createContractEventFilter:t=>ol(e,t),createEventFilter:t=>zl(e,t),createPendingTransactionFilter:()=>Ll(e),estimateContractGas:t=>Ec(e,t),estimateGas:t=>Sc(e,t),getBalance:t=>Ny(e,t),getBlobBaseFee:()=>My(e),getBlock:t=>nt(e,t),getBlockAccessList:t=>Fy(e,t),getBlockNumber:t=>Vt(e,t),getBlockReceipts:t=>Uy(e,t),getBlockTransactionCount:t=>zy(e,t),getBytecode:t=>Es(e,t),getChainId:()=>xn(e),getCode:t=>Es(e,t),getContractEvents:t=>$l(e,t),getDelegation:t=>Ly(e,t),getEip712Domain:t=>Dy(e,t),getEnsAddress:t=>ay(e,t),getEnsAvatar:t=>Sy(e,t),getEnsName:t=>Ey(e,t),getEnsResolver:t=>Iy(e,t),getEnsText:t=>Ul(e,t),getFeeHistory:t=>Ky(e,t),estimateFeesPerGas:t=>Tp(e,t),getFilterChanges:t=>lo(e,t),getFilterLogs:t=>qy(e,t),getGasPrice:()=>kc(e),getLogs:t=>fo(e,t),getProof:t=>Fw(e,t),estimateMaxPriorityFeePerGas:t=>Ip(e,t),fillTransaction:t=>Ac(e,t),getRawTransaction:t=>Uw(e,t),getStorageAt:t=>zw(e,t),getStorageValues:t=>Lw(e,t),getTransaction:t=>Wr(e,t),getTransactionConfirmations:t=>Ow(e,t),getTransactionCount:t=>vc(e,t),getTransactionReceipt:t=>er(e,t),iterateLogs:t=>xl(e,t),multicall:t=>Dw(e,t),prepareTransactionRequest:t=>$i(e,t),readContract:t=>Fe(e,t),sendRawTransaction:t=>Rc(e,t),sendRawTransactionSync:t=>Xc(e,t),simulate:t=>Bs(e,t),simulateBlocks:t=>Bs(e,t),simulateCalls:t=>s0(e,t),simulateContract:t=>Nc(e,t),verifyHash:t=>go(e,t),verifyMessage:t=>b0(e,t),verifySiweMessage:t=>N0(e,t),verifyTypedData:t=>p0(e,t),uninstallFilter:t=>ho(e,t),waitForTransactionReceipt:t=>Aa(e,t),watchBlockHeaders:t=>g0(e,t),watchBlocks:t=>w0(e,t),watchBlockNumber:t=>p_(e,t),watchContractEvent:t=>ey(e,t),watchEvent:t=>k0(e,t),watchPendingTransactions:t=>v0(e,t),token:K0(e)}}function K0(e){return{getAllowance:sn(e,Fs),getBalance:sn(e,Us),getMetadata:sn(e,L0),getTotalSupply:sn(e,zs)}}function q0(e){const{key:t="public",name:n="Public Client"}=e;return Tl({...e,key:t,name:n,type:"publicClient"}).extend(j0)}async function H0(e,{chain:t}){const{id:n,name:r,nativeCurrency:i,rpcUrls:s,blockExplorers:o}=t;await e.request({method:"wallet_addEthereumChain",params:[{chainId:H(n),chainName:r,nativeCurrency:i,rpcUrls:s.default.http,blockExplorerUrls:o?Object.values(o).map(({url:a})=>a):void 0}]},{dedupe:!0,retryCount:0})}function G0(e,t){const{abi:n,args:r,bytecode:i,...s}=t,o=Df({abi:n,args:r,bytecode:i});return j(e,mo,"sendTransaction")({...s,...s.authorizationList?{to:null}:{},data:o})}async function W0(e){return e.account?.type==="local"?[e.account.address]:(await e.request({method:"eth_accounts"},{dedupe:!0})).map(n=>nc(n))}async function V0(e,t={}){const{account:n=e.account,chainId:r}=t,i=n?ye(n):void 0,s=r?[i?.address,[H(r)]]:[i?.address],o=await e.request({method:"wallet_getCapabilities",params:s}),a={};for(const[c,u]of Object.entries(o)){a[Number(c)]={};for(let[d,l]of Object.entries(u))d==="addSubAccount"&&(d="unstable_addSubAccount"),a[Number(c)][d]=l}return typeof r=="number"?a[r]:a}async function Y0(e){return await e.request({method:"wallet_getPermissions"},{dedupe:!0})}async function v_(e,t){const{account:n=e.account,chainId:r,nonce:i}=t;if(!n)throw new Ft({docsPath:"/docs/eip7702/prepareAuthorization"});const s=ye(n),o=(()=>{if(t.executor)return t.executor==="self"?t.executor:ye(t.executor)})(),a={address:t.contractAddress??t.address,chainId:r,nonce:i};return typeof a.chainId>"u"&&(a.chainId=e.chain?.id??await j(e,xn,"getChainId")({})),typeof a.nonce>"u"&&(a.nonce=await j(e,vc,"getTransactionCount")({address:s.address,blockTag:"pending"}),(o==="self"||o?.address&&vt(o.address,s.address))&&(a.nonce+=1)),a}async function Z0(e){return(await e.request({method:"eth_requestAccounts"},{dedupe:!0,retryCount:0})).map(n=>Un(n))}async function X0(e,t){return e.request({method:"wallet_requestPermissions",params:[t]},{retryCount:0})}async function J0(e,t){const{chain:n=e.chain}=t,r=t.timeout??Math.max((n?.blockTime??0)*3,5e3),i=await j(e,Sl,"sendCalls")(t);return await j(e,Il,"waitForCallsStatus")({...t,id:i.id,timeout:r})}async function Q0(e,t){const{id:n}=t;await e.request({method:"wallet_showCallsStatus",params:[n]})}async function ek(e,t){const{account:n=e.account}=t;if(!n)throw new Ft({docsPath:"/docs/eip7702/signAuthorization"});const r=ye(n);if(!r.signAuthorization)throw new In({docsPath:"/docs/eip7702/signAuthorization",metaMessages:["The `signAuthorization` Action does not support JSON-RPC Accounts."],type:r.type});const i=await j(e,v_,"prepareAuthorization")(t);return r.signAuthorization(i)}async function tk(e,{account:t=e.account,message:n}){if(!t)throw new Ft({docsPath:"/docs/actions/wallet/signMessage"});const r=ye(t);if(r.signMessage)return r.signMessage({message:n});const i=typeof n=="string"?is(n):n.raw instanceof Uint8Array?rt(n.raw):n.raw;return e.request({method:"personal_sign",params:[i,r.address]},{retryCount:0})}async function nk(e,t){const{account:n=e.account,chain:r=e.chain,...i}=t;if(!n)throw new Ft({docsPath:"/docs/actions/wallet/signTransaction"});const s=ye(n);kn({account:s,...t});const o=await j(e,xn,"getChainId")({});r!==null&&Mc({currentChainId:o,chain:r});const c=(r?.formatters||e.chain?.formatters)?.transactionRequest?.format||Vn;return s.signTransaction?s.signTransaction({...i,account:s,chainId:o},{serializer:(r??e.chain)?.serializers?.transaction}):await e.request({method:"eth_signTransaction",params:[{...c({...i,account:s},"signTransaction"),chainId:H(o),from:s.address}]},{retryCount:0})}async function rk(e,t){const{account:n=e.account,domain:r,message:i,primaryType:s}=t;if(!n)throw new Ft({docsPath:"/docs/actions/wallet/signTypedData"});const o=ye(n),a={EIP712Domain:ql({domain:r}),...t.types};if(Kl({domain:r,message:i,primaryType:s,types:a}),o.signTypedData)return o.signTypedData({domain:r,message:i,primaryType:s,types:a});const c=$g({domain:r,message:i,primaryType:s,types:a});return e.request({method:"eth_signTypedData_v4",params:[o.address,c]},{retryCount:0})}async function ik(e,{id:t}){await e.request({method:"wallet_switchEthereumChain",params:[{chainId:H(t)}]},{retryCount:0})}async function sk(e,t){return await e.request({method:"wallet_watchAsset",params:t},{retryCount:0})}function ok(e){return{addChain:t=>H0(e,t),deployContract:t=>G0(e,t),fillTransaction:t=>Ac(e,t),getAddresses:()=>W0(e),getCallsStatus:t=>El(e,t),getCapabilities:t=>V0(e,t),getChainId:()=>xn(e),getPermissions:()=>Y0(e),prepareAuthorization:t=>v_(e,t),prepareTransactionRequest:t=>$i(e,t),requestAddresses:()=>Z0(e),requestPermissions:t=>X0(e,t),sendCalls:t=>Sl(e,t),sendCallsSync:t=>J0(e,t),sendRawTransaction:t=>Rc(e,t),sendRawTransactionSync:t=>Xc(e,t),sendTransaction:t=>mo(e,t),sendTransactionSync:t=>k_(e,t),showCallsStatus:t=>Q0(e,t),signAuthorization:t=>ek(e,t),signMessage:t=>tk(e,t),signTransaction:t=>nk(e,t),signTypedData:t=>rk(e,t),switchChain:t=>ik(e,t),waitForCallsStatus:t=>Il(e,t),watchAsset:t=>sk(e,t),writeContract:t=>Dn(e,t),writeContractSync:t=>Jc(e,t),token:{approve:sn(e,pr),approveSync:sn(e,z0),transfer:sn(e,yr),transferSync:sn(e,D0)}}}function ak(e){const{key:t="wallet",name:n="Wallet Client",transport:r}=e;return Tl({...e,key:t,name:n,transport:r,type:"walletClient"}).extend(ok)}function x_({key:e,methods:t,name:n,request:r,retryCount:i=3,retryDelay:s=150,timeout:o,type:a},c){const u=bo();return{config:{key:e,methods:t,name:n,request:r,retryCount:i,retryDelay:s,timeout:o,type:a},request:ig(r,{methods:t,retryCount:i,retryDelay:s,uid:u}),value:c}}function ck(e,t={}){const{key:n="fallback",name:r="Fallback",rank:i=!1,shouldThrow:s=uk,retryCount:o,retryDelay:a}=t;return(({chain:c,pollingInterval:u=4e3,timeout:d,...l})=>{let f=e,_=()=>{};const p=x_({key:n,name:r,async request({method:m,params:w},g){const v=f,x=async(C=0)=>{const F=v[C]({...l,chain:c,retryCount:0,timeout:d});try{const S=await F.request({method:m,params:w},g);return _({method:m,params:w,response:S,transport:F,status:"success"}),S}catch(S){if(_({error:S,method:m,params:w,transport:F,status:"error"}),s(S)||m==="eth_sendRawTransactionSync"&&S instanceof ee&&S.walk($=>$?.code===4)||C===v.length-1||!v.slice(C+1).some($=>{const{include:E,exclude:k}=$({chain:c}).config.methods||{};return E?E.includes(m):k?!k.includes(m):!0}))throw S;return x(C+1)}};return x()},retryCount:o,retryDelay:a,type:"fallback"},{onResponse:m=>_=m,transports:f.map(m=>m({chain:c,retryCount:0}))});if(i){const m=typeof i=="object"?i:{};dk({chain:c,interval:m.interval??u,onTransports:w=>f=w,ping:m.ping,sampleCount:m.sampleCount,timeout:m.timeout,transports:f,weights:m.weights})}return p})}function uk(e){return!!("code"in e&&typeof e.code=="number"&&(e.code===ni.code||e.code===or.code||e.code===oi.code||Of.nodeMessage.test(e.message)||e.code===5e3))}function dk({chain:e,interval:t=4e3,onTransports:n,ping:r,sampleCount:i=10,timeout:s=1e3,transports:o,weights:a={}}){const{stability:c=.7,latency:u=.3}=a,d=[],l=async()=>{const f=await Promise.all(o.map(async m=>{const w=m({chain:e,retryCount:0,timeout:s}),g=Date.now();let v,x;try{await(r?r({transport:w}):w.request({method:"net_listening"})),x=1}catch{x=0}finally{v=Date.now()}return{latency:v-g,success:x}}));d.push(f),d.length>i&&d.shift();const _=Math.max(...d.map(m=>Math.max(...m.map(({latency:w})=>w)))),p=o.map((m,w)=>{const g=d.map(S=>S[w].latency),v=g.reduce((S,U)=>S+U,0)/g.length,x=_===0?1:1-v/_,C=d.map(S=>S[w].success),F=C.reduce((S,U)=>S+U,0)/C.length;return F===0?[0,w]:[u*x+c*F,w]}).sort((m,w)=>w[0]-m[0]);n(p.map(([,m])=>o[m])),await Cs(t),l()};l()}class fk extends ee{constructor(){super("No URL was provided to the Transport. Please provide a valid RPC URL to the Transport.",{docsPath:"/docs/clients/intro",name:"UrlRequiredError"})}}let lk=0;const gd=new WeakMap;function _k(e){if(!e)return"default";const t=gd.get(e);if(t!==void 0)return t;const n=lk++;return gd.set(e,n),n}function hk(e,t={}){const{batch:n,fetchFn:r,fetchOptions:i,key:s="http",maxResponseBodySize:o,methods:a,name:c="HTTP JSON-RPC",onFetchRequest:u,onFetchResponse:d,retryDelay:l,raw:f}=t,_=bo();return({chain:p,retryCount:m,timeout:w})=>{const{batchSize:g=1e3,wait:v=0}=typeof n=="object"?n:{},x=t.retryCount??m,C=w??t.timeout??1e4,F=e||p?.rpcUrls.default.http[0];if(!F)throw new fk;const S=mg(F,{fetchFn:r,fetchOptions:i,maxResponseBodySize:o,onRequest:u,onResponse:d,timeout:C});return x_({key:s,methods:a,name:c,async request({method:U,params:$},E){const k={method:U,params:$},A=E?.signal?{signal:E.signal}:void 0,{schedule:M}=Lf({id:`${_}.${F}.${_k(E?.signal)}`,wait:v,shouldSplitBatch:D=>D>g,fn:async D=>{const Y=D.map(W=>({...W,id:pa.take()})),ae=await S.request({body:Y,fetchOptions:A}),fe=new Map(Y.map(({id:W})=>[String(W),void 0])),Ce=[];for(const W of ae){const G=String(W.id);fe.has(G)?fe.set(G,W):Ce.push(W)}return Y.map(({id:W})=>fe.get(String(W))??Ce.shift()??{jsonrpc:"2.0",id:W,error:{code:-32603,message:"Missing response for request."}})}}),K=async D=>n?M(D):[await S.request({body:D,fetchOptions:A})],[{error:q,result:z}]=await K(k).catch(D=>{if(f&&D instanceof Wt)return[{error:D.cause,result:void 0}];throw D});if(f)return{error:q,result:z};if(q)throw new Wt({body:k,error:q,url:F});return z},retryCount:x,retryDelay:l,timeout:C,type:"http"},{fetchOptions:i,url:F})}}function gr(e){return Eb.encode(e)}function pn(e){return Ge(e)}function wd(e){return $e(e)}function $_(e){return e.toLowerCase().replace(/^0x/,"")}function mk(e,t){return e.length===t*2}const bk=e=>e.replace(/^0x/,"").match(/^[0-9A-Fa-f]+$/),P_=(e=32)=>Nm(e);function kd(e,t){if(!e)throw new Error(t)}var vd=Object.defineProperty,pk=(e,t)=>{let n={};for(var r in e)vd(n,r,{get:e[r],enumerable:!0});return vd(n,Symbol.toStringTag,{value:"Module"}),n};const R=Symbol.for("destructor"),X=Symbol.for("pointer"),te=Symbol.for("typeName"),Sa=Symbol.for("variant");class yk extends Error{constructor(t,n,r){super(gk(t,n,r))}static instanceOf(t){return t[te]!==void 0&&t instanceof Error}}function gk(e,t,n){const r=`${e}.${t}`;return n?`${r}: ${n}`:r}const N=(()=>{class e extends Error{constructor(){super("Cannot convert a large BigInt into a number")}}class t extends Error{constructor(){super("Date overflowed passed maximum number of ms passed the epoch")}}class n extends Error{constructor(){super("Reading the requested value would read past the end of the buffer")}}class r extends Error{constructor(){super("The buffer still has data after lifting its containing value")}}class i extends Error{constructor(){super("A Rust future was aborted"),this.name="AbortError"}}class s extends Error{constructor(){super("Raw enum value doesn't match any cases")}}class o extends Error{constructor(){super("Raw pointer value was null")}}class a extends Error{constructor(){super("Unexpected UniffiRustCallStatus code")}}class c extends Error{constructor(){super("CALL_ERROR but no errorClass specified")}}class u extends Error{constructor(){super("The object is no longer in the handle map, likely because of a hot-reload")}}class d extends Error{constructor(m,w){super(`Incompatible versions of uniffi were used to build the JS (${w}) from the Rust (${m})`)}}class l extends Error{constructor(m){super(`FFI function ${m} has a checksum mismatch; this may signify previously undetected incompatible Uniffi versions`)}}class f extends Error{constructor(m){super(m)}}class _ extends Error{constructor(m){super(m)}}return{ApiChecksumMismatch:l,NumberOverflow:e,DateTimeOverflow:t,BufferOverflow:n,ContractVersionMismatch:d,IncompleteData:r,AbortError:i,UnexpectedEnumCase:s,UnexpectedNullPointer:o,UnexpectedRustCallStatusCode:a,UnexpectedRustCallError:c,UnexpectedStaleHandle:u,RustPanic:f,Unimplemented:_}})(),wk=0,kk=1,vk=2,xk=3,xd=e=>"An error occurred decoding a string";class $k{statusConstructor;constructor(t){this.statusConstructor=t}rustCall(t,n=xd){return this.makeRustCall(t,n)}rustCallWithError(t,n,r=xd){return this.makeRustCall(n,r,t)}createCallStatus(){return this.statusConstructor()}createErrorStatus(t,n){const r=this.statusConstructor();return r.code=t,r.errorBuf=n,r}makeRustCall(t,n,r){const i=this.statusConstructor();let s=t(i);return Pk(i,n,r),s}}function Pk(e,t,n){switch(e.code){case wk:return;case kk:{const r=e.errorBuf;throw r&&n?n(r):new N.UnexpectedRustCallError}case vk:{const r=e.errorBuf;throw r&&r.byteLength>0?new N.RustPanic(t(r)):new N.RustPanic("Rust panic")}case xk:throw new N.AbortError;default:throw new N.UnexpectedRustCallStatusCode}}BigInt("0");class A_{map=new Map;currentHandle=BigInt(1);insert(t){const n=this.currentHandle;return this.map.set(n,t),this.currentHandle+=BigInt(2),n}get(t){const n=this.map.get(t);if(n===void 0)throw new N.UnexpectedStaleHandle;return n}clone(t){const n=this.map.get(t);if(n===void 0)throw new N.UnexpectedStaleHandle;return this.insert(n)}remove(t){const n=this.map.get(t);return n!==void 0&&this.map.delete(t),n}has(t){return this.map.has(t)}get size(){return this.map.size}}new A_;new A_;class Ls{dv;u8;start;end;pos;constructor(t,n,r){this.dv=new DataView(t,n,r),this.u8=new Uint8Array(t,n,r),this.start=n,this.end=n+r,this.pos=0}static fromUint8Array(t){return new Ls(t.buffer,t.byteOffset,t.byteLength)}remaining(){return this.end-this.start-this.pos}skip(t){this.boundsCheck(t),this.pos+=t}readU8(){this.boundsCheck(1);const t=this.dv.getUint8(this.pos);return this.pos+=1,t}readI8(){this.boundsCheck(1);const t=this.dv.getInt8(this.pos);return this.pos+=1,t}readU16(){this.boundsCheck(2);const t=this.dv.getUint16(this.pos);return this.pos+=2,t}readI16(){this.boundsCheck(2);const t=this.dv.getInt16(this.pos);return this.pos+=2,t}readU32(){this.boundsCheck(4);const t=this.dv.getUint32(this.pos);return this.pos+=4,t}readI32(){this.boundsCheck(4);const t=this.dv.getInt32(this.pos);return this.pos+=4,t}readU64(){this.boundsCheck(8);const t=this.dv.getBigUint64(this.pos);return this.pos+=8,t}readI64(){this.boundsCheck(8);const t=this.dv.getBigInt64(this.pos);return this.pos+=8,t}readF32(){this.boundsCheck(4);const t=this.dv.getFloat32(this.pos);return this.pos+=4,t}readF64(){this.boundsCheck(8);const t=this.dv.getFloat64(this.pos);return this.pos+=8,t}readBool(){return this.readU8()!==0}writeU8(t){this.boundsCheck(1),this.dv.setUint8(this.pos,t),this.pos+=1}writeI8(t){this.boundsCheck(1),this.dv.setInt8(this.pos,t),this.pos+=1}writeU16(t){this.boundsCheck(2),this.dv.setUint16(this.pos,t),this.pos+=2}writeI16(t){this.boundsCheck(2),this.dv.setInt16(this.pos,t),this.pos+=2}writeU32(t){this.boundsCheck(4),this.dv.setUint32(this.pos,t),this.pos+=4}writeI32(t){this.boundsCheck(4),this.dv.setInt32(this.pos,t),this.pos+=4}writeU64(t){this.boundsCheck(8),this.dv.setBigUint64(this.pos,t),this.pos+=8}writeI64(t){this.boundsCheck(8),this.dv.setBigInt64(this.pos,t),this.pos+=8}writeF32(t){this.boundsCheck(4),this.dv.setFloat32(this.pos,t),this.pos+=4}writeF64(t){this.boundsCheck(8),this.dv.setFloat64(this.pos,t),this.pos+=8}writeBool(t){this.writeU8(t?1:0)}readBytes(t){this.boundsCheck(t);const n=this.start+this.pos,r=new Uint8Array(this.u8.buffer.slice(n,n+t));return this.pos+=t,r}readArrayBuffer(t){this.boundsCheck(t);const n=this.start+this.pos,r=this.u8.buffer.slice(n,n+t);return this.pos+=t,r}writeBytes(t){this.boundsCheck(t.byteLength),this.u8.set(t,this.pos),this.pos+=t.byteLength}boundsCheck(t){if(this.pos+t>this.end-this.start)throw new N.BufferOverflow}}class Qt{lift(t){const n=Ls.fromUint8Array(t);return this.readFromCursor(n)}lower(t,n){const r=n(this.allocationSize(t)),i=Ls.fromUint8Array(r);return this.writeIntoCursor(t,i),r}}function C_(e,t,n){return{lift:r=>r,lower:(r,i)=>r,allocationSize:r=>n,readFromCursor:e,writeIntoCursor:t}}const S_=C_(e=>e.readU32(),(e,t)=>t.writeU32(e),4),Ak=C_(e=>e.readU64(),(e,t)=>t.writeU64(e),8),Tn={lift:n=>!!n,lower:(n,r)=>n?1:0,allocationSize:n=>1,readFromCursor:n=>n.readBool(),writeIntoCursor:(n,r)=>r.writeBool(n)};(()=>{const e=BigInt("1000"),t=1e6;class n extends Qt{readFromCursor(i){const s=i.readU64(),o=i.readU32(),a=Number(s*e);if(a===Number.POSITIVE_INFINITY||a===Number.NEGATIVE_INFINITY)throw new N.NumberOverflow;return a+o/t}writeIntoCursor(i,s){const o=i.valueOf(),a=BigInt(Math.trunc(o))/e,c=o%1e3*t;s.writeU64(a),s.writeU32(c)}allocationSize(i){return 12}}return new n})();(()=>{const e=BigInt("1000"),t=1e6,n=1e3;function r(s){if(Math.abs(s)>864e13)throw new N.DateTimeOverflow;return new Date(s)}class i extends Qt{readFromCursor(o){const a=o.readI64(),c=o.readU32(),u=Number(a*e);return u>=0?r(u+c/t):r(u-c/t)}writeIntoCursor(o,a){const c=o.valueOf(),u=BigInt(Math.trunc(c/n)),d=Math.abs(c%n*t);a.writeI64(u),a.writeU32(d)}allocationSize(o){return 12}}return new i})();class E_ extends Qt{itemConverter;constructor(t){super(),this.itemConverter=t}readFromCursor(t){const n=t.readI32(),r=new Array(n);for(let i=0;i<n;i++)r[i]=this.itemConverter.readFromCursor(t);return r}writeIntoCursor(t,n){n.writeI32(t.length);for(const r of t)this.itemConverter.writeIntoCursor(r,n)}allocationSize(t){let n=4;for(const r of t)n+=this.itemConverter.allocationSize(r);return n}}const ce=(()=>{class e extends Qt{readFromCursor(n){const r=n.readI32();return n.readBytes(r)}writeIntoCursor(n,r){r.writeI32(n.byteLength),r.writeBytes(n)}allocationSize(n){return 4+n.byteLength}}return new e})();function Ck(e){class t{lift(r){return e.bytesToString(r)}lower(r,i){return e.stringToBytes(r)}readFromCursor(r){const i=r.readI32();if(e.readStringFromBuffer){const o={arrayBuffer:r.u8.buffer},a=r.start+r.pos;return r.pos+=i,e.readStringFromBuffer(o,a,i)}const s=r.readBytes(i);return e.bytesToString(s)}writeIntoCursor(r,i){if(e.writeStringIntoBuffer){const o=i.pos;i.pos+=4;const a=i.start+i.pos,c={arrayBuffer:i.u8.buffer},u=e.writeStringIntoBuffer(r,c,a);i.dv.setInt32(o,u),i.pos+=u;return}const s=e.stringToBytes(r);i.writeI32(s.byteLength),i.writeBytes(s)}allocationSize(r){return 4+e.stringByteLength(r)}}return new t}class Qe{uniffiUse(t){const n=t(this);return this.uniffiDestroy(),n}}const jo=Ak,Sk=BigInt("0");class et{factory;constructor(t){this.factory=t}lift(t){return this.factory.create(t)}lower(t,n){return this.lowerHandle(t)}readFromCursor(t){return this.lift(jo.readFromCursor(t))}writeIntoCursor(t,n){jo.writeIntoCursor(this.lowerHandle(t),n)}lowerHandle(t){if(this.factory.isConcreteType(t))return this.factory.clonePointer(t);throw new Error("Cannot lower this object to a pointer")}allocationSize(t){return jo.allocationSize(Sk)}}var Ek=pk({RustCallStatus:()=>I,default:()=>eu,initSync:()=>px,ubrn_ffi_arm_bindings_uniffi_contract_version:()=>K2,ubrn_uniffi_arm_bindings_checksum_constructor_actiontree_new:()=>n2,ubrn_uniffi_arm_bindings_checksum_constructor_authoritysignature_from_bytes:()=>r2,ubrn_uniffi_arm_bindings_checksum_constructor_authoritysigningkey_from_bytes:()=>i2,ubrn_uniffi_arm_bindings_checksum_constructor_authoritysigningkey_new:()=>s2,ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_hex:()=>o2,ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_signing_key:()=>a2,ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_new:()=>p2,ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_encrypt:()=>I2,ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_from_bytes:()=>T2,ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_from_words:()=>B2,ubrn_uniffi_arm_bindings_checksum_constructor_digest_from_bytes:()=>y2,ubrn_uniffi_arm_bindings_checksum_constructor_digest_from_hex:()=>g2,ubrn_uniffi_arm_bindings_checksum_constructor_digest_new:()=>S2,ubrn_uniffi_arm_bindings_checksum_constructor_digest_zero:()=>E2,ubrn_uniffi_arm_bindings_checksum_constructor_keypair_decode:()=>N2,ubrn_uniffi_arm_bindings_checksum_constructor_keypair_deserialize:()=>M2,ubrn_uniffi_arm_bindings_checksum_constructor_keypair_new:()=>R2,ubrn_uniffi_arm_bindings_checksum_constructor_keypair_random:()=>F2,ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_from_base64:()=>z2,ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_new:()=>L2,ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_zero:()=>O2,ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_from_base64:()=>H2,ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_new:()=>G2,ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_decode:()=>W2,ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_from_json:()=>V2,ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_new:()=>Y2,ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_affine_point_bytes:()=>w2,ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_base64:()=>k2,ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_hex:()=>v2,ubrn_uniffi_arm_bindings_checksum_constructor_publickey_new:()=>x2,ubrn_uniffi_arm_bindings_checksum_constructor_resource_create:()=>Z2,ubrn_uniffi_arm_bindings_checksum_constructor_resource_decode:()=>X2,ubrn_uniffi_arm_bindings_checksum_constructor_resource_from_bytes:()=>J2,ubrn_uniffi_arm_bindings_checksum_constructor_resource_new:()=>D2,ubrn_uniffi_arm_bindings_checksum_constructor_resourcewithlabel_from_encrypted:()=>j2,ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_base64:()=>$2,ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_bytes:()=>P2,ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_hex:()=>A2,ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_new:()=>C2,ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_random:()=>U2,ubrn_uniffi_arm_bindings_checksum_func_derive_nonce_from_nullifiers:()=>A1,ubrn_uniffi_arm_bindings_checksum_func_hash_bytes:()=>C1,ubrn_uniffi_arm_bindings_checksum_func_random_bytes:()=>f1,ubrn_uniffi_arm_bindings_checksum_method_actiontree_root:()=>l1,ubrn_uniffi_arm_bindings_checksum_method_actiontree_to_witness:()=>_1,ubrn_uniffi_arm_bindings_checksum_method_authoritysignature_to_bytes:()=>h1,ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_authorize:()=>m1,ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_sign:()=>b1,ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_to_bytes:()=>p1,ubrn_uniffi_arm_bindings_checksum_method_authorityverifyingkey_to_bytes:()=>y1,ubrn_uniffi_arm_bindings_checksum_method_authorityverifyingkey_verify:()=>S1,ubrn_uniffi_arm_bindings_checksum_method_ciphertext_as_words:()=>T1,ubrn_uniffi_arm_bindings_checksum_method_ciphertext_decrypt:()=>j1,ubrn_uniffi_arm_bindings_checksum_method_ciphertext_inner:()=>K1,ubrn_uniffi_arm_bindings_checksum_method_ciphertext_to_json:()=>q1,ubrn_uniffi_arm_bindings_checksum_method_digest_to_bytes:()=>E1,ubrn_uniffi_arm_bindings_checksum_method_digest_to_hex:()=>I1,ubrn_uniffi_arm_bindings_checksum_method_keypair_encode:()=>H1,ubrn_uniffi_arm_bindings_checksum_method_keypair_pk:()=>G1,ubrn_uniffi_arm_bindings_checksum_method_keypair_serialize:()=>W1,ubrn_uniffi_arm_bindings_checksum_method_keypair_sk:()=>V1,ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_commit:()=>O1,ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_inner:()=>Z1,ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_to_base64:()=>X1,ubrn_uniffi_arm_bindings_checksum_method_nullifierkeycommitment_inner:()=>J1,ubrn_uniffi_arm_bindings_checksum_method_nullifierkeycommitment_to_base64:()=>c2,ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_cnk:()=>u2,ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_encode:()=>d2,ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_nk:()=>f2,ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_to_json:()=>l2,ubrn_uniffi_arm_bindings_checksum_method_publickey_encode:()=>Y1,ubrn_uniffi_arm_bindings_checksum_method_publickey_to_affine_point_bytes:()=>B1,ubrn_uniffi_arm_bindings_checksum_method_publickey_to_base64:()=>N1,ubrn_uniffi_arm_bindings_checksum_method_publickey_to_bytes:()=>M1,ubrn_uniffi_arm_bindings_checksum_method_publickey_to_hex:()=>R1,ubrn_uniffi_arm_bindings_checksum_method_resource_commitment:()=>_2,ubrn_uniffi_arm_bindings_checksum_method_resource_encode:()=>h2,ubrn_uniffi_arm_bindings_checksum_method_resource_nullifier:()=>m2,ubrn_uniffi_arm_bindings_checksum_method_resource_with_nonce:()=>b2,ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_erc20_token_address:()=>Q1,ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_forwarder:()=>e2,ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_resource:()=>t2,ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_base64:()=>F1,ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_bytes:()=>U1,ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_hex:()=>z1,ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_public_key:()=>L1,ubrn_uniffi_arm_bindings_fn_clone_actiontree:()=>Tk,ubrn_uniffi_arm_bindings_fn_clone_authoritysignature:()=>ux,ubrn_uniffi_arm_bindings_fn_clone_authoritysigningkey:()=>_x,ubrn_uniffi_arm_bindings_fn_clone_authorityverifyingkey:()=>rx,ubrn_uniffi_arm_bindings_fn_clone_ciphertext:()=>Xk,ubrn_uniffi_arm_bindings_fn_clone_digest:()=>Mk,ubrn_uniffi_arm_bindings_fn_clone_keypair:()=>jk,ubrn_uniffi_arm_bindings_fn_clone_nullifierkey:()=>Lv,ubrn_uniffi_arm_bindings_fn_clone_nullifierkeycommitment:()=>Ev,ubrn_uniffi_arm_bindings_fn_clone_nullifierkeypair:()=>Qv,ubrn_uniffi_arm_bindings_fn_clone_publickey:()=>mv,ubrn_uniffi_arm_bindings_fn_clone_resource:()=>qv,ubrn_uniffi_arm_bindings_fn_clone_resourcewithlabel:()=>u1,ubrn_uniffi_arm_bindings_fn_clone_secretkey:()=>uv,ubrn_uniffi_arm_bindings_fn_constructor_actiontree_new:()=>D1,ubrn_uniffi_arm_bindings_fn_constructor_authoritysignature_from_bytes:()=>fx,ubrn_uniffi_arm_bindings_fn_constructor_authoritysigningkey_from_bytes:()=>mx,ubrn_uniffi_arm_bindings_fn_constructor_authoritysigningkey_new:()=>Q2,ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_from_hex:()=>sx,ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_from_signing_key:()=>ox,ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_new:()=>ax,ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_encrypt:()=>Rk,ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_from_bytes:()=>Fk,ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_from_words:()=>Uk,ubrn_uniffi_arm_bindings_fn_constructor_digest_from_bytes:()=>Hk,ubrn_uniffi_arm_bindings_fn_constructor_digest_from_hex:()=>Gk,ubrn_uniffi_arm_bindings_fn_constructor_digest_new:()=>Wk,ubrn_uniffi_arm_bindings_fn_constructor_digest_zero:()=>Vk,ubrn_uniffi_arm_bindings_fn_constructor_keypair_decode:()=>Qk,ubrn_uniffi_arm_bindings_fn_constructor_keypair_deserialize:()=>ev,ubrn_uniffi_arm_bindings_fn_constructor_keypair_new:()=>tv,ubrn_uniffi_arm_bindings_fn_constructor_keypair_random:()=>dv,ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_from_base64:()=>xv,ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_new:()=>$v,ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_zero:()=>Pv,ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeycommitment_from_base64:()=>Tv,ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeycommitment_new:()=>Dv,ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_decode:()=>t1,ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_from_json:()=>n1,ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_new:()=>r1,ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_affine_point_bytes:()=>pv,ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_base64:()=>yv,ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_hex:()=>nv,ubrn_uniffi_arm_bindings_fn_constructor_publickey_new:()=>rv,ubrn_uniffi_arm_bindings_fn_constructor_resource_create:()=>Gv,ubrn_uniffi_arm_bindings_fn_constructor_resource_decode:()=>Wv,ubrn_uniffi_arm_bindings_fn_constructor_resource_from_bytes:()=>Vv,ubrn_uniffi_arm_bindings_fn_constructor_resource_new:()=>Yv,ubrn_uniffi_arm_bindings_fn_constructor_resourcewithlabel_from_encrypted:()=>g1,ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_base64:()=>wv,ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_bytes:()=>kv,ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_hex:()=>vv,ubrn_uniffi_arm_bindings_fn_constructor_secretkey_new:()=>Nv,ubrn_uniffi_arm_bindings_fn_constructor_secretkey_random:()=>Mv,ubrn_uniffi_arm_bindings_fn_free_actiontree:()=>Bv,ubrn_uniffi_arm_bindings_fn_free_authoritysignature:()=>dx,ubrn_uniffi_arm_bindings_fn_free_authoritysigningkey:()=>hx,ubrn_uniffi_arm_bindings_fn_free_authorityverifyingkey:()=>ix,ubrn_uniffi_arm_bindings_fn_free_ciphertext:()=>Jk,ubrn_uniffi_arm_bindings_fn_free_digest:()=>qk,ubrn_uniffi_arm_bindings_fn_free_keypair:()=>Kk,ubrn_uniffi_arm_bindings_fn_free_nullifierkey:()=>Ov,ubrn_uniffi_arm_bindings_fn_free_nullifierkeycommitment:()=>Iv,ubrn_uniffi_arm_bindings_fn_free_nullifierkeypair:()=>e1,ubrn_uniffi_arm_bindings_fn_free_publickey:()=>bv,ubrn_uniffi_arm_bindings_fn_free_resource:()=>Hv,ubrn_uniffi_arm_bindings_fn_free_resourcewithlabel:()=>d1,ubrn_uniffi_arm_bindings_fn_free_secretkey:()=>gv,ubrn_uniffi_arm_bindings_fn_func_derive_nonce_from_nullifiers:()=>x1,ubrn_uniffi_arm_bindings_fn_func_hash_bytes:()=>$1,ubrn_uniffi_arm_bindings_fn_func_random_bytes:()=>P1,ubrn_uniffi_arm_bindings_fn_method_actiontree_root:()=>q2,ubrn_uniffi_arm_bindings_fn_method_actiontree_to_witness:()=>cx,ubrn_uniffi_arm_bindings_fn_method_authoritysignature_to_bytes:()=>lx,ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_authorize:()=>ex,ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_sign:()=>tx,ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_to_bytes:()=>nx,ubrn_uniffi_arm_bindings_fn_method_authorityverifyingkey_to_bytes:()=>Bk,ubrn_uniffi_arm_bindings_fn_method_authorityverifyingkey_verify:()=>Nk,ubrn_uniffi_arm_bindings_fn_method_ciphertext_as_words:()=>zk,ubrn_uniffi_arm_bindings_fn_method_ciphertext_decrypt:()=>Lk,ubrn_uniffi_arm_bindings_fn_method_ciphertext_inner:()=>Ok,ubrn_uniffi_arm_bindings_fn_method_ciphertext_to_json:()=>Dk,ubrn_uniffi_arm_bindings_fn_method_digest_to_bytes:()=>Yk,ubrn_uniffi_arm_bindings_fn_method_digest_to_hex:()=>Zk,ubrn_uniffi_arm_bindings_fn_method_keypair_encode:()=>fv,ubrn_uniffi_arm_bindings_fn_method_keypair_pk:()=>lv,ubrn_uniffi_arm_bindings_fn_method_keypair_serialize:()=>_v,ubrn_uniffi_arm_bindings_fn_method_keypair_sk:()=>hv,ubrn_uniffi_arm_bindings_fn_method_nullifierkey_commit:()=>Av,ubrn_uniffi_arm_bindings_fn_method_nullifierkey_inner:()=>Cv,ubrn_uniffi_arm_bindings_fn_method_nullifierkey_to_base64:()=>Sv,ubrn_uniffi_arm_bindings_fn_method_nullifierkeycommitment_inner:()=>jv,ubrn_uniffi_arm_bindings_fn_method_nullifierkeycommitment_to_base64:()=>Kv,ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_cnk:()=>i1,ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_encode:()=>s1,ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_nk:()=>o1,ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_to_json:()=>a1,ubrn_uniffi_arm_bindings_fn_method_publickey_encode:()=>iv,ubrn_uniffi_arm_bindings_fn_method_publickey_to_affine_point_bytes:()=>sv,ubrn_uniffi_arm_bindings_fn_method_publickey_to_base64:()=>ov,ubrn_uniffi_arm_bindings_fn_method_publickey_to_bytes:()=>av,ubrn_uniffi_arm_bindings_fn_method_publickey_to_hex:()=>cv,ubrn_uniffi_arm_bindings_fn_method_resource_commitment:()=>Zv,ubrn_uniffi_arm_bindings_fn_method_resource_encode:()=>Xv,ubrn_uniffi_arm_bindings_fn_method_resource_nullifier:()=>Jv,ubrn_uniffi_arm_bindings_fn_method_resource_with_nonce:()=>c1,ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_erc20_token_address:()=>w1,ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_forwarder:()=>k1,ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_resource:()=>v1,ubrn_uniffi_arm_bindings_fn_method_secretkey_to_base64:()=>Rv,ubrn_uniffi_arm_bindings_fn_method_secretkey_to_bytes:()=>Fv,ubrn_uniffi_arm_bindings_fn_method_secretkey_to_hex:()=>Uv,ubrn_uniffi_arm_bindings_fn_method_secretkey_to_public_key:()=>zv});let h;const Kt=new Array(128).fill(void 0);Kt.push(void 0,null,!0,!1);function me(e){return Kt[e]}let Vr=Kt.length;function xe(e){Vr===Kt.length&&Kt.push(Kt.length+1);const t=Vr;return Vr=Kt[t],Kt[t]=e,t}function Jn(e,t){try{return e.apply(this,t)}catch(n){h.__wbindgen_export_0(xe(n))}}let jr=null;function Qc(){return(jr===null||jr.byteLength===0)&&(jr=new Uint8Array(h.memory.buffer)),jr}function de(e,t){return e=e>>>0,Qc().subarray(e/1,e/1+t)}const I_=typeof TextDecoder<"u"?new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}):{decode:()=>{throw Error("TextDecoder not available")}};typeof TextDecoder<"u"&&I_.decode();function Ko(e,t){return e=e>>>0,I_.decode(Qc().subarray(e,e+t))}function Ik(e){e<132||(Kt[e]=Vr,Vr=e)}function $d(e){const t=me(e);return Ik(e),t}function Kr(e){return e==null}function B(e,t){if(!(e instanceof t))throw new Error(`expected instance of ${t.name}`)}function Tk(e,t){B(t,I);const n=h.ubrn_uniffi_arm_bindings_fn_clone_actiontree(e,t.__wbg_ptr);return BigInt.asUintN(64,n)}let Pn=null;function V(){return(Pn===null||Pn.buffer.detached===!0||Pn.buffer.detached===void 0&&Pn.buffer!==h.memory.buffer)&&(Pn=new DataView(h.memory.buffer)),Pn}function Bk(e,t){try{const s=h.__wbindgen_add_to_stack_pointer(-16);B(t,I),h.ubrn_uniffi_arm_bindings_fn_method_authorityverifyingkey_to_bytes(s,e,t.__wbg_ptr);var n=V().getInt32(s+0,!0),r=V().getInt32(s+4,!0),i=de(n,r).slice();return h.__wbindgen_export_1(n,r*1,1),i}finally{h.__wbindgen_add_to_stack_pointer(16)}}let ne=0;function re(e,t){const n=t(e.length*1,1)>>>0;return Qc().set(e,n/1),ne=e.length,n}function Nk(e,t,n,r,i){const s=re(t,h.__wbindgen_export_2),o=ne,a=re(n,h.__wbindgen_export_2),c=ne;B(i,I),h.ubrn_uniffi_arm_bindings_fn_method_authorityverifyingkey_verify(e,s,o,a,c,r,i.__wbg_ptr)}function Mk(e,t){B(t,I);const n=h.ubrn_uniffi_arm_bindings_fn_clone_digest(e,t.__wbg_ptr);return BigInt.asUintN(64,n)}function Rk(e,t,n,r){const i=re(e,h.__wbindgen_export_2),s=ne;B(r,I);const o=h.ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_encrypt(i,s,t,n,r.__wbg_ptr);return BigInt.asUintN(64,o)}function Fk(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_from_bytes(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function Uk(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_from_words(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function zk(e,t){try{const s=h.__wbindgen_add_to_stack_pointer(-16);B(t,I),h.ubrn_uniffi_arm_bindings_fn_method_ciphertext_as_words(s,e,t.__wbg_ptr);var n=V().getInt32(s+0,!0),r=V().getInt32(s+4,!0),i=de(n,r).slice();return h.__wbindgen_export_1(n,r*1,1),i}finally{h.__wbindgen_add_to_stack_pointer(16)}}function Lk(e,t,n){try{const o=h.__wbindgen_add_to_stack_pointer(-16);B(n,I),h.ubrn_uniffi_arm_bindings_fn_method_ciphertext_decrypt(o,e,t,n.__wbg_ptr);var r=V().getInt32(o+0,!0),i=V().getInt32(o+4,!0),s=de(r,i).slice();return h.__wbindgen_export_1(r,i*1,1),s}finally{h.__wbindgen_add_to_stack_pointer(16)}}function Ok(e,t){try{const s=h.__wbindgen_add_to_stack_pointer(-16);B(t,I),h.ubrn_uniffi_arm_bindings_fn_method_ciphertext_inner(s,e,t.__wbg_ptr);var n=V().getInt32(s+0,!0),r=V().getInt32(s+4,!0),i=de(n,r).slice();return h.__wbindgen_export_1(n,r*1,1),i}finally{h.__wbindgen_add_to_stack_pointer(16)}}function Dk(e,t){try{const s=h.__wbindgen_add_to_stack_pointer(-16);B(t,I),h.ubrn_uniffi_arm_bindings_fn_method_ciphertext_to_json(s,e,t.__wbg_ptr);var n=V().getInt32(s+0,!0),r=V().getInt32(s+4,!0),i=de(n,r).slice();return h.__wbindgen_export_1(n,r*1,1),i}finally{h.__wbindgen_add_to_stack_pointer(16)}}function jk(e,t){B(t,I);const n=h.ubrn_uniffi_arm_bindings_fn_clone_keypair(e,t.__wbg_ptr);return BigInt.asUintN(64,n)}function Kk(e,t){B(t,I),h.ubrn_uniffi_arm_bindings_fn_free_keypair(e,t.__wbg_ptr)}function qk(e,t){B(t,I),h.ubrn_uniffi_arm_bindings_fn_free_digest(e,t.__wbg_ptr)}function Hk(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_digest_from_bytes(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function Gk(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_digest_from_hex(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function Wk(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_digest_new(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function Vk(e){B(e,I);const t=h.ubrn_uniffi_arm_bindings_fn_constructor_digest_zero(e.__wbg_ptr);return BigInt.asUintN(64,t)}function Yk(e,t){try{const s=h.__wbindgen_add_to_stack_pointer(-16);B(t,I),h.ubrn_uniffi_arm_bindings_fn_method_digest_to_bytes(s,e,t.__wbg_ptr);var n=V().getInt32(s+0,!0),r=V().getInt32(s+4,!0),i=de(n,r).slice();return h.__wbindgen_export_1(n,r*1,1),i}finally{h.__wbindgen_add_to_stack_pointer(16)}}function Zk(e,t){try{const s=h.__wbindgen_add_to_stack_pointer(-16);B(t,I),h.ubrn_uniffi_arm_bindings_fn_method_digest_to_hex(s,e,t.__wbg_ptr);var n=V().getInt32(s+0,!0),r=V().getInt32(s+4,!0),i=de(n,r).slice();return h.__wbindgen_export_1(n,r*1,1),i}finally{h.__wbindgen_add_to_stack_pointer(16)}}function Xk(e,t){B(t,I);const n=h.ubrn_uniffi_arm_bindings_fn_clone_ciphertext(e,t.__wbg_ptr);return BigInt.asUintN(64,n)}function Jk(e,t){B(t,I),h.ubrn_uniffi_arm_bindings_fn_free_ciphertext(e,t.__wbg_ptr)}function Qk(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_keypair_decode(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function ev(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_keypair_deserialize(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function tv(e,t,n){const r=re(e,h.__wbindgen_export_2),i=ne,s=re(t,h.__wbindgen_export_2),o=ne;B(n,I);const a=h.ubrn_uniffi_arm_bindings_fn_constructor_keypair_new(r,i,s,o,n.__wbg_ptr);return BigInt.asUintN(64,a)}function nv(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_hex(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function rv(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_publickey_new(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function iv(e,t){try{const s=h.__wbindgen_add_to_stack_pointer(-16);B(t,I),h.ubrn_uniffi_arm_bindings_fn_method_publickey_encode(s,e,t.__wbg_ptr);var n=V().getInt32(s+0,!0),r=V().getInt32(s+4,!0),i=de(n,r).slice();return h.__wbindgen_export_1(n,r*1,1),i}finally{h.__wbindgen_add_to_stack_pointer(16)}}function sv(e,t){try{const s=h.__wbindgen_add_to_stack_pointer(-16);B(t,I),h.ubrn_uniffi_arm_bindings_fn_method_publickey_to_affine_point_bytes(s,e,t.__wbg_ptr);var n=V().getInt32(s+0,!0),r=V().getInt32(s+4,!0),i=de(n,r).slice();return h.__wbindgen_export_1(n,r*1,1),i}finally{h.__wbindgen_add_to_stack_pointer(16)}}function ov(e,t){try{const s=h.__wbindgen_add_to_stack_pointer(-16);B(t,I),h.ubrn_uniffi_arm_bindings_fn_method_publickey_to_base64(s,e,t.__wbg_ptr);var n=V().getInt32(s+0,!0),r=V().getInt32(s+4,!0),i=de(n,r).slice();return h.__wbindgen_export_1(n,r*1,1),i}finally{h.__wbindgen_add_to_stack_pointer(16)}}function av(e,t){try{const s=h.__wbindgen_add_to_stack_pointer(-16);B(t,I),h.ubrn_uniffi_arm_bindings_fn_method_publickey_to_bytes(s,e,t.__wbg_ptr);var n=V().getInt32(s+0,!0),r=V().getInt32(s+4,!0),i=de(n,r).slice();return h.__wbindgen_export_1(n,r*1,1),i}finally{h.__wbindgen_add_to_stack_pointer(16)}}function cv(e,t){try{const s=h.__wbindgen_add_to_stack_pointer(-16);B(t,I),h.ubrn_uniffi_arm_bindings_fn_method_publickey_to_hex(s,e,t.__wbg_ptr);var n=V().getInt32(s+0,!0),r=V().getInt32(s+4,!0),i=de(n,r).slice();return h.__wbindgen_export_1(n,r*1,1),i}finally{h.__wbindgen_add_to_stack_pointer(16)}}function uv(e,t){B(t,I);const n=h.ubrn_uniffi_arm_bindings_fn_clone_secretkey(e,t.__wbg_ptr);return BigInt.asUintN(64,n)}function dv(e){B(e,I);const t=h.ubrn_uniffi_arm_bindings_fn_constructor_keypair_random(e.__wbg_ptr);return BigInt.asUintN(64,t)}function fv(e,t){try{const s=h.__wbindgen_add_to_stack_pointer(-16);B(t,I),h.ubrn_uniffi_arm_bindings_fn_method_keypair_encode(s,e,t.__wbg_ptr);var n=V().getInt32(s+0,!0),r=V().getInt32(s+4,!0),i=de(n,r).slice();return h.__wbindgen_export_1(n,r*1,1),i}finally{h.__wbindgen_add_to_stack_pointer(16)}}function lv(e,t){B(t,I);const n=h.ubrn_uniffi_arm_bindings_fn_method_keypair_pk(e,t.__wbg_ptr);return BigInt.asUintN(64,n)}function _v(e,t){try{const s=h.__wbindgen_add_to_stack_pointer(-16);B(t,I),h.ubrn_uniffi_arm_bindings_fn_method_keypair_serialize(s,e,t.__wbg_ptr);var n=V().getInt32(s+0,!0),r=V().getInt32(s+4,!0),i=de(n,r).slice();return h.__wbindgen_export_1(n,r*1,1),i}finally{h.__wbindgen_add_to_stack_pointer(16)}}function hv(e,t){B(t,I);const n=h.ubrn_uniffi_arm_bindings_fn_method_keypair_sk(e,t.__wbg_ptr);return BigInt.asUintN(64,n)}function mv(e,t){B(t,I);const n=h.ubrn_uniffi_arm_bindings_fn_clone_publickey(e,t.__wbg_ptr);return BigInt.asUintN(64,n)}function bv(e,t){B(t,I),h.ubrn_uniffi_arm_bindings_fn_free_publickey(e,t.__wbg_ptr)}function pv(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_affine_point_bytes(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function yv(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_base64(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function gv(e,t){B(t,I),h.ubrn_uniffi_arm_bindings_fn_free_secretkey(e,t.__wbg_ptr)}function wv(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_base64(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function kv(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_bytes(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function vv(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_hex(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function xv(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_from_base64(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function $v(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_new(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function Pv(e){B(e,I);const t=h.ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_zero(e.__wbg_ptr);return BigInt.asUintN(64,t)}function Av(e,t){B(t,I);const n=h.ubrn_uniffi_arm_bindings_fn_method_nullifierkey_commit(e,t.__wbg_ptr);return BigInt.asUintN(64,n)}function Cv(e,t){try{const s=h.__wbindgen_add_to_stack_pointer(-16);B(t,I),h.ubrn_uniffi_arm_bindings_fn_method_nullifierkey_inner(s,e,t.__wbg_ptr);var n=V().getInt32(s+0,!0),r=V().getInt32(s+4,!0),i=de(n,r).slice();return h.__wbindgen_export_1(n,r*1,1),i}finally{h.__wbindgen_add_to_stack_pointer(16)}}function Sv(e,t){try{const s=h.__wbindgen_add_to_stack_pointer(-16);B(t,I),h.ubrn_uniffi_arm_bindings_fn_method_nullifierkey_to_base64(s,e,t.__wbg_ptr);var n=V().getInt32(s+0,!0),r=V().getInt32(s+4,!0),i=de(n,r).slice();return h.__wbindgen_export_1(n,r*1,1),i}finally{h.__wbindgen_add_to_stack_pointer(16)}}function Ev(e,t){B(t,I);const n=h.ubrn_uniffi_arm_bindings_fn_clone_nullifierkeycommitment(e,t.__wbg_ptr);return BigInt.asUintN(64,n)}function Iv(e,t){B(t,I),h.ubrn_uniffi_arm_bindings_fn_free_nullifierkeycommitment(e,t.__wbg_ptr)}function Tv(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeycommitment_from_base64(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function Bv(e,t){B(t,I),h.ubrn_uniffi_arm_bindings_fn_free_actiontree(e,t.__wbg_ptr)}function Nv(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_secretkey_new(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function Mv(e){B(e,I);const t=h.ubrn_uniffi_arm_bindings_fn_constructor_secretkey_random(e.__wbg_ptr);return BigInt.asUintN(64,t)}function Rv(e,t){try{const s=h.__wbindgen_add_to_stack_pointer(-16);B(t,I),h.ubrn_uniffi_arm_bindings_fn_method_secretkey_to_base64(s,e,t.__wbg_ptr);var n=V().getInt32(s+0,!0),r=V().getInt32(s+4,!0),i=de(n,r).slice();return h.__wbindgen_export_1(n,r*1,1),i}finally{h.__wbindgen_add_to_stack_pointer(16)}}function Fv(e,t){try{const s=h.__wbindgen_add_to_stack_pointer(-16);B(t,I),h.ubrn_uniffi_arm_bindings_fn_method_secretkey_to_bytes(s,e,t.__wbg_ptr);var n=V().getInt32(s+0,!0),r=V().getInt32(s+4,!0),i=de(n,r).slice();return h.__wbindgen_export_1(n,r*1,1),i}finally{h.__wbindgen_add_to_stack_pointer(16)}}function Uv(e,t){try{const s=h.__wbindgen_add_to_stack_pointer(-16);B(t,I),h.ubrn_uniffi_arm_bindings_fn_method_secretkey_to_hex(s,e,t.__wbg_ptr);var n=V().getInt32(s+0,!0),r=V().getInt32(s+4,!0),i=de(n,r).slice();return h.__wbindgen_export_1(n,r*1,1),i}finally{h.__wbindgen_add_to_stack_pointer(16)}}function zv(e,t){B(t,I);const n=h.ubrn_uniffi_arm_bindings_fn_method_secretkey_to_public_key(e,t.__wbg_ptr);return BigInt.asUintN(64,n)}function Lv(e,t){B(t,I);const n=h.ubrn_uniffi_arm_bindings_fn_clone_nullifierkey(e,t.__wbg_ptr);return BigInt.asUintN(64,n)}function Ov(e,t){B(t,I),h.ubrn_uniffi_arm_bindings_fn_free_nullifierkey(e,t.__wbg_ptr)}function Dv(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeycommitment_new(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function jv(e,t){B(t,I);const n=h.ubrn_uniffi_arm_bindings_fn_method_nullifierkeycommitment_inner(e,t.__wbg_ptr);return BigInt.asUintN(64,n)}function Kv(e,t){try{const s=h.__wbindgen_add_to_stack_pointer(-16);B(t,I),h.ubrn_uniffi_arm_bindings_fn_method_nullifierkeycommitment_to_base64(s,e,t.__wbg_ptr);var n=V().getInt32(s+0,!0),r=V().getInt32(s+4,!0),i=de(n,r).slice();return h.__wbindgen_export_1(n,r*1,1),i}finally{h.__wbindgen_add_to_stack_pointer(16)}}function qv(e,t){B(t,I);const n=h.ubrn_uniffi_arm_bindings_fn_clone_resource(e,t.__wbg_ptr);return BigInt.asUintN(64,n)}function Hv(e,t){B(t,I),h.ubrn_uniffi_arm_bindings_fn_free_resource(e,t.__wbg_ptr)}function Gv(e,t,n,r,i,s,o,a){const c=re(n,h.__wbindgen_export_2),u=ne;B(a,I);const d=h.ubrn_uniffi_arm_bindings_fn_constructor_resource_create(e,t,c,u,r,i,s,o,a.__wbg_ptr);return BigInt.asUintN(64,d)}function Wv(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_resource_decode(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function Vv(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_resource_from_bytes(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function Yv(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_resource_new(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function Zv(e,t){B(t,I);const n=h.ubrn_uniffi_arm_bindings_fn_method_resource_commitment(e,t.__wbg_ptr);return BigInt.asUintN(64,n)}function Xv(e,t){try{const s=h.__wbindgen_add_to_stack_pointer(-16);B(t,I),h.ubrn_uniffi_arm_bindings_fn_method_resource_encode(s,e,t.__wbg_ptr);var n=V().getInt32(s+0,!0),r=V().getInt32(s+4,!0),i=de(n,r).slice();return h.__wbindgen_export_1(n,r*1,1),i}finally{h.__wbindgen_add_to_stack_pointer(16)}}function Jv(e,t,n){B(n,I);const r=h.ubrn_uniffi_arm_bindings_fn_method_resource_nullifier(e,t,n.__wbg_ptr);return BigInt.asUintN(64,r)}function Qv(e,t){B(t,I);const n=h.ubrn_uniffi_arm_bindings_fn_clone_nullifierkeypair(e,t.__wbg_ptr);return BigInt.asUintN(64,n)}function e1(e,t){B(t,I),h.ubrn_uniffi_arm_bindings_fn_free_nullifierkeypair(e,t.__wbg_ptr)}function t1(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_decode(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function n1(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_from_json(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function r1(e,t,n){B(n,I);const r=h.ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_new(e,t,n.__wbg_ptr);return BigInt.asUintN(64,r)}function i1(e,t){B(t,I);const n=h.ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_cnk(e,t.__wbg_ptr);return BigInt.asUintN(64,n)}function s1(e,t){try{const s=h.__wbindgen_add_to_stack_pointer(-16);B(t,I),h.ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_encode(s,e,t.__wbg_ptr);var n=V().getInt32(s+0,!0),r=V().getInt32(s+4,!0),i=de(n,r).slice();return h.__wbindgen_export_1(n,r*1,1),i}finally{h.__wbindgen_add_to_stack_pointer(16)}}function o1(e,t){B(t,I);const n=h.ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_nk(e,t.__wbg_ptr);return BigInt.asUintN(64,n)}function a1(e,t){try{const s=h.__wbindgen_add_to_stack_pointer(-16);B(t,I),h.ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_to_json(s,e,t.__wbg_ptr);var n=V().getInt32(s+0,!0),r=V().getInt32(s+4,!0),i=de(n,r).slice();return h.__wbindgen_export_1(n,r*1,1),i}finally{h.__wbindgen_add_to_stack_pointer(16)}}function c1(e,t,n){B(n,I);const r=h.ubrn_uniffi_arm_bindings_fn_method_resource_with_nonce(e,t,n.__wbg_ptr);return BigInt.asUintN(64,r)}function u1(e,t){B(t,I);const n=h.ubrn_uniffi_arm_bindings_fn_clone_resourcewithlabel(e,t.__wbg_ptr);return BigInt.asUintN(64,n)}function d1(e,t){B(t,I),h.ubrn_uniffi_arm_bindings_fn_free_resourcewithlabel(e,t.__wbg_ptr)}function f1(){return h.ubrn_uniffi_arm_bindings_checksum_func_random_bytes()}function l1(){return h.ubrn_uniffi_arm_bindings_checksum_method_actiontree_root()}function _1(){return h.ubrn_uniffi_arm_bindings_checksum_method_actiontree_to_witness()}function h1(){return h.ubrn_uniffi_arm_bindings_checksum_method_authoritysignature_to_bytes()}function m1(){return h.ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_authorize()}function b1(){return h.ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_sign()}function p1(){return h.ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_to_bytes()}function y1(){return h.ubrn_uniffi_arm_bindings_checksum_method_authorityverifyingkey_to_bytes()}function g1(e,t,n){const r=re(e,h.__wbindgen_export_2),i=ne,s=re(t,h.__wbindgen_export_2),o=ne;B(n,I);const a=h.ubrn_uniffi_arm_bindings_fn_constructor_resourcewithlabel_from_encrypted(r,i,s,o,n.__wbg_ptr);return BigInt.asUintN(64,a)}function w1(e,t){try{const s=h.__wbindgen_add_to_stack_pointer(-16);B(t,I),h.ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_erc20_token_address(s,e,t.__wbg_ptr);var n=V().getInt32(s+0,!0),r=V().getInt32(s+4,!0),i=de(n,r).slice();return h.__wbindgen_export_1(n,r*1,1),i}finally{h.__wbindgen_add_to_stack_pointer(16)}}function k1(e,t){try{const s=h.__wbindgen_add_to_stack_pointer(-16);B(t,I),h.ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_forwarder(s,e,t.__wbg_ptr);var n=V().getInt32(s+0,!0),r=V().getInt32(s+4,!0),i=de(n,r).slice();return h.__wbindgen_export_1(n,r*1,1),i}finally{h.__wbindgen_add_to_stack_pointer(16)}}function v1(e,t){B(t,I);const n=h.ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_resource(e,t.__wbg_ptr);return BigInt.asUintN(64,n)}function x1(e,t,n){const r=re(t,h.__wbindgen_export_2),i=ne;B(n,I);const s=h.ubrn_uniffi_arm_bindings_fn_func_derive_nonce_from_nullifiers(e,r,i,n.__wbg_ptr);return BigInt.asUintN(64,s)}function $1(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_func_hash_bytes(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function P1(e){try{const i=h.__wbindgen_add_to_stack_pointer(-16);B(e,I),h.ubrn_uniffi_arm_bindings_fn_func_random_bytes(i,e.__wbg_ptr);var t=V().getInt32(i+0,!0),n=V().getInt32(i+4,!0),r=de(t,n).slice();return h.__wbindgen_export_1(t,n*1,1),r}finally{h.__wbindgen_add_to_stack_pointer(16)}}function A1(){return h.ubrn_uniffi_arm_bindings_checksum_func_derive_nonce_from_nullifiers()}function C1(){return h.ubrn_uniffi_arm_bindings_checksum_func_hash_bytes()}function S1(){return h.ubrn_uniffi_arm_bindings_checksum_method_authorityverifyingkey_verify()}function E1(){return h.ubrn_uniffi_arm_bindings_checksum_method_digest_to_bytes()}function I1(){return h.ubrn_uniffi_arm_bindings_checksum_method_digest_to_hex()}function T1(){return h.ubrn_uniffi_arm_bindings_checksum_method_ciphertext_as_words()}function B1(){return h.ubrn_uniffi_arm_bindings_checksum_method_publickey_to_affine_point_bytes()}function N1(){return h.ubrn_uniffi_arm_bindings_checksum_method_publickey_to_base64()}function M1(){return h.ubrn_uniffi_arm_bindings_checksum_method_publickey_to_bytes()}function R1(){return h.ubrn_uniffi_arm_bindings_checksum_method_publickey_to_hex()}function F1(){return h.ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_base64()}function U1(){return h.ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_bytes()}function z1(){return h.ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_hex()}function L1(){return h.ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_public_key()}function O1(){return h.ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_commit()}function D1(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_actiontree_new(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function j1(){return h.ubrn_uniffi_arm_bindings_checksum_method_ciphertext_decrypt()}function K1(){return h.ubrn_uniffi_arm_bindings_checksum_method_ciphertext_inner()}function q1(){return h.ubrn_uniffi_arm_bindings_checksum_method_ciphertext_to_json()}function H1(){return h.ubrn_uniffi_arm_bindings_checksum_method_keypair_encode()}function G1(){return h.ubrn_uniffi_arm_bindings_checksum_method_keypair_pk()}function W1(){return h.ubrn_uniffi_arm_bindings_checksum_method_keypair_serialize()}function V1(){return h.ubrn_uniffi_arm_bindings_checksum_method_keypair_sk()}function Y1(){return h.ubrn_uniffi_arm_bindings_checksum_method_publickey_encode()}function Z1(){return h.ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_inner()}function X1(){return h.ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_to_base64()}function J1(){return h.ubrn_uniffi_arm_bindings_checksum_method_nullifierkeycommitment_inner()}function Q1(){return h.ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_erc20_token_address()}function e2(){return h.ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_forwarder()}function t2(){return h.ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_resource()}function n2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_actiontree_new()}function r2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_authoritysignature_from_bytes()}function i2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_authoritysigningkey_from_bytes()}function s2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_authoritysigningkey_new()}function o2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_hex()}function a2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_signing_key()}function c2(){return h.ubrn_uniffi_arm_bindings_checksum_method_nullifierkeycommitment_to_base64()}function u2(){return h.ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_cnk()}function d2(){return h.ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_encode()}function f2(){return h.ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_nk()}function l2(){return h.ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_to_json()}function _2(){return h.ubrn_uniffi_arm_bindings_checksum_method_resource_commitment()}function h2(){return h.ubrn_uniffi_arm_bindings_checksum_method_resource_encode()}function m2(){return h.ubrn_uniffi_arm_bindings_checksum_method_resource_nullifier()}function b2(){return h.ubrn_uniffi_arm_bindings_checksum_method_resource_with_nonce()}function p2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_new()}function y2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_digest_from_bytes()}function g2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_digest_from_hex()}function w2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_affine_point_bytes()}function k2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_base64()}function v2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_hex()}function x2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_publickey_new()}function $2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_base64()}function P2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_bytes()}function A2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_hex()}function C2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_new()}function S2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_digest_new()}function E2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_digest_zero()}function I2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_encrypt()}function T2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_from_bytes()}function B2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_from_words()}function N2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_keypair_decode()}function M2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_keypair_deserialize()}function R2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_keypair_new()}function F2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_keypair_random()}function U2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_random()}function z2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_from_base64()}function L2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_new()}function O2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_zero()}function D2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_resource_new()}function j2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_resourcewithlabel_from_encrypted()}function K2(){return h.ubrn_ffi_arm_bindings_uniffi_contract_version()>>>0}function q2(e,t){B(t,I);const n=h.ubrn_uniffi_arm_bindings_fn_method_actiontree_root(e,t.__wbg_ptr);return BigInt.asUintN(64,n)}function H2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_from_base64()}function G2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_new()}function W2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_decode()}function V2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_from_json()}function Y2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_new()}function Z2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_resource_create()}function X2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_resource_decode()}function J2(){return h.ubrn_uniffi_arm_bindings_checksum_constructor_resource_from_bytes()}function Q2(e){B(e,I);const t=h.ubrn_uniffi_arm_bindings_fn_constructor_authoritysigningkey_new(e.__wbg_ptr);return BigInt.asUintN(64,t)}function ex(e,t,n,r){const i=re(t,h.__wbindgen_export_2),s=ne;B(r,I);const o=h.ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_authorize(e,i,s,n,r.__wbg_ptr);return BigInt.asUintN(64,o)}function tx(e,t,n,r){const i=re(t,h.__wbindgen_export_2),s=ne,o=re(n,h.__wbindgen_export_2),a=ne;B(r,I);const c=h.ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_sign(e,i,s,o,a,r.__wbg_ptr);return BigInt.asUintN(64,c)}function nx(e,t){try{const s=h.__wbindgen_add_to_stack_pointer(-16);B(t,I),h.ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_to_bytes(s,e,t.__wbg_ptr);var n=V().getInt32(s+0,!0),r=V().getInt32(s+4,!0),i=de(n,r).slice();return h.__wbindgen_export_1(n,r*1,1),i}finally{h.__wbindgen_add_to_stack_pointer(16)}}function rx(e,t){B(t,I);const n=h.ubrn_uniffi_arm_bindings_fn_clone_authorityverifyingkey(e,t.__wbg_ptr);return BigInt.asUintN(64,n)}function ix(e,t){B(t,I),h.ubrn_uniffi_arm_bindings_fn_free_authorityverifyingkey(e,t.__wbg_ptr)}function sx(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_from_hex(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function ox(e,t){B(t,I);const n=h.ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_from_signing_key(e,t.__wbg_ptr);return BigInt.asUintN(64,n)}function ax(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_new(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function cx(e,t){try{const s=h.__wbindgen_add_to_stack_pointer(-16);B(t,I),h.ubrn_uniffi_arm_bindings_fn_method_actiontree_to_witness(s,e,t.__wbg_ptr);var n=V().getInt32(s+0,!0),r=V().getInt32(s+4,!0),i=de(n,r).slice();return h.__wbindgen_export_1(n,r*1,1),i}finally{h.__wbindgen_add_to_stack_pointer(16)}}function ux(e,t){B(t,I);const n=h.ubrn_uniffi_arm_bindings_fn_clone_authoritysignature(e,t.__wbg_ptr);return BigInt.asUintN(64,n)}function dx(e,t){B(t,I),h.ubrn_uniffi_arm_bindings_fn_free_authoritysignature(e,t.__wbg_ptr)}function fx(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_authoritysignature_from_bytes(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}function lx(e,t){try{const s=h.__wbindgen_add_to_stack_pointer(-16);B(t,I),h.ubrn_uniffi_arm_bindings_fn_method_authoritysignature_to_bytes(s,e,t.__wbg_ptr);var n=V().getInt32(s+0,!0),r=V().getInt32(s+4,!0),i=de(n,r).slice();return h.__wbindgen_export_1(n,r*1,1),i}finally{h.__wbindgen_add_to_stack_pointer(16)}}function _x(e,t){B(t,I);const n=h.ubrn_uniffi_arm_bindings_fn_clone_authoritysigningkey(e,t.__wbg_ptr);return BigInt.asUintN(64,n)}function hx(e,t){B(t,I),h.ubrn_uniffi_arm_bindings_fn_free_authoritysigningkey(e,t.__wbg_ptr)}function mx(e,t){const n=re(e,h.__wbindgen_export_2),r=ne;B(t,I);const i=h.ubrn_uniffi_arm_bindings_fn_constructor_authoritysigningkey_from_bytes(n,r,t.__wbg_ptr);return BigInt.asUintN(64,i)}const Pd=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(e=>h.__wbg_rustcallstatus_free(e>>>0,1));var I=class{__destroy_into_raw(){const e=this.__wbg_ptr;return this.__wbg_ptr=0,Pd.unregister(this),e}free(){const e=this.__destroy_into_raw();h.__wbg_rustcallstatus_free(e,0)}get code(){return h.__wbg_get_rustcallstatus_code(this.__wbg_ptr)}set code(e){h.__wbg_set_rustcallstatus_code(this.__wbg_ptr,e)}set errorBuf(e){var t=Kr(e)?0:re(e,h.__wbindgen_export_2),n=ne;h.rustcallstatus_set_error_buf(this.__wbg_ptr,t,n)}constructor(){const e=h.rustcallstatus_new();return this.__wbg_ptr=e>>>0,Pd.register(this,this.__wbg_ptr,this),this}get errorBuf(){try{const n=this.__destroy_into_raw(),r=h.__wbindgen_add_to_stack_pointer(-16);h.rustcallstatus_error_buf(r,n);var e=V().getInt32(r+0,!0),t=V().getInt32(r+4,!0);let i;return e!==0&&(i=de(e,t).slice(),h.__wbindgen_export_1(e,t*1,1)),i}finally{h.__wbindgen_add_to_stack_pointer(16)}}};async function bx(e,t){if(typeof Response=="function"&&e instanceof Response){if(typeof WebAssembly.instantiateStreaming=="function")try{return await WebAssembly.instantiateStreaming(e,t)}catch(r){if(e.headers.get("Content-Type")!="application/wasm")console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",r);else throw r}const n=await e.arrayBuffer();return await WebAssembly.instantiate(n,t)}else{const n=await WebAssembly.instantiate(e,t);return n instanceof WebAssembly.Instance?{instance:n,module:e}:n}}function T_(){const e={};return e.wbg={},e.wbg.__wbg_buffer_609cc3eee51ed158=function(t){const n=me(t).buffer;return xe(n)},e.wbg.__wbg_call_672a4d21634d4a24=function(){return Jn(function(t,n){return xe(me(t).call(me(n)))},arguments)},e.wbg.__wbg_call_7cccdd69e0791ae2=function(){return Jn(function(t,n,r){return xe(me(t).call(me(n),me(r)))},arguments)},e.wbg.__wbg_crypto_86f2631e91b51511=function(t){const n=me(t).crypto;return xe(n)},e.wbg.__wbg_getRandomValues_1c61fac11405ffdc=function(){return Jn(function(t,n){globalThis.crypto.getRandomValues(de(t,n))},arguments)},e.wbg.__wbg_getRandomValues_b3f15fcbfabb0f8b=function(){return Jn(function(t,n){me(t).getRandomValues(me(n))},arguments)},e.wbg.__wbg_msCrypto_d562bbe83e0d4b91=function(t){const n=me(t).msCrypto;return xe(n)},e.wbg.__wbg_new_a12002a7f91c75be=function(t){return xe(new Uint8Array(me(t)))},e.wbg.__wbg_newnoargs_105ed471475aaf50=function(t,n){return xe(new Function(Ko(t,n)))},e.wbg.__wbg_newwithbyteoffsetandlength_d97e637ebe145a9a=function(t,n,r){return xe(new Uint8Array(me(t),n>>>0,r>>>0))},e.wbg.__wbg_newwithlength_a381634e90c276d4=function(t){return xe(new Uint8Array(t>>>0))},e.wbg.__wbg_node_e1f24f89a7336c2e=function(t){const n=me(t).node;return xe(n)},e.wbg.__wbg_process_3975fd6c72f520aa=function(t){const n=me(t).process;return xe(n)},e.wbg.__wbg_randomFillSync_f8c153b79f285817=function(){return Jn(function(t,n){me(t).randomFillSync($d(n))},arguments)},e.wbg.__wbg_require_b74f47fc2d022fd6=function(){return Jn(function(){const t=module.require;return xe(t)},arguments)},e.wbg.__wbg_set_65595bdd868b3009=function(t,n,r){me(t).set(me(n),r>>>0)},e.wbg.__wbg_static_accessor_GLOBAL_88a902d13a557d07=function(){const t=typeof global>"u"?null:global;return Kr(t)?0:xe(t)},e.wbg.__wbg_static_accessor_GLOBAL_THIS_56578be7e9f832b0=function(){const t=typeof globalThis>"u"?null:globalThis;return Kr(t)?0:xe(t)},e.wbg.__wbg_static_accessor_SELF_37c5d418e4bf5819=function(){const t=typeof self>"u"?null:self;return Kr(t)?0:xe(t)},e.wbg.__wbg_static_accessor_WINDOW_5de37043a91a9c40=function(){const t=typeof window>"u"?null:window;return Kr(t)?0:xe(t)},e.wbg.__wbg_subarray_aa9065fa9dc5df96=function(t,n,r){return xe(me(t).subarray(n>>>0,r>>>0))},e.wbg.__wbg_versions_4e31226f5e8dc909=function(t){const n=me(t).versions;return xe(n)},e.wbg.__wbindgen_is_function=function(t){return typeof me(t)=="function"},e.wbg.__wbindgen_is_object=function(t){const n=me(t);return typeof n=="object"&&n!==null},e.wbg.__wbindgen_is_string=function(t){return typeof me(t)=="string"},e.wbg.__wbindgen_is_undefined=function(t){return me(t)===void 0},e.wbg.__wbindgen_memory=function(){const t=h.memory;return xe(t)},e.wbg.__wbindgen_object_clone_ref=function(t){return xe(me(t))},e.wbg.__wbindgen_object_drop_ref=function(t){$d(t)},e.wbg.__wbindgen_string_new=function(t,n){return xe(Ko(t,n))},e.wbg.__wbindgen_throw=function(t,n){throw new Error(Ko(t,n))},e}function B_(e,t){return h=e.exports,eu.__wbindgen_wasm_module=t,Pn=null,jr=null,h}function px(e){if(h!==void 0)return h;typeof e<"u"&&(Object.getPrototypeOf(e)===Object.prototype?{module:e}=e:console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const t=T_();return e instanceof WebAssembly.Module||(e=new WebAssembly.Module(e)),B_(new WebAssembly.Instance(e,t),e)}async function eu(e){if(h!==void 0)return h;typeof e<"u"&&(Object.getPrototypeOf(e)===Object.prototype?{module_or_path:e}=e:console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const t=T_();(typeof e=="string"||typeof Request=="function"&&e instanceof Request||typeof URL=="function"&&e instanceof URL)&&(e=fetch(e));const{instance:n,module:r}=await bx(await e,t);return B_(n,r)}const yx=Object.assign({},Ek,{rustbuffer_alloc:e=>new Uint8Array(e),rustbuffer_free:e=>{}}),b=()=>yx,T=new $k(()=>new I);function N_(e,t){return Le.lift(T.rustCallWithError(L.lift.bind(L),n=>b().ubrn_uniffi_arm_bindings_fn_func_derive_nonce_from_nullifiers(S_.lower(e,b().rustbuffer_alloc),O_.lower(t,b().rustbuffer_alloc),n),y.lift.bind(y)))}function wo(e){return Le.lift(T.rustCall(t=>b().ubrn_uniffi_arm_bindings_fn_func_hash_bytes(ce.lower(e,b().rustbuffer_alloc),t),y.lift.bind(y)))}function tu(){const e=T.rustCallWithError(L.lift.bind(L),t=>b().ubrn_uniffi_arm_bindings_fn_func_random_bytes(t),y.lift.bind(y));try{return ce.lift(e)}finally{b().rustbuffer_free(e)}}const y=Ck((()=>{const e=new TextEncoder,t=new TextDecoder;return{stringToBytes:n=>e.encode(n),bytesToString:n=>t.decode(n),stringByteLength:n=>e.encode(n).byteLength,writeStringIntoBuffer:(n,r,i)=>{const s=new Uint8Array(r.arrayBuffer,i,r.arrayBuffer.byteLength-i);return e.encodeInto(n,s).written},readStringFromBuffer:(n,r,i)=>t.decode(new Uint8Array(n.arrayBuffer,r,i))}})()),Ea=(()=>{class e extends Qt{readFromCursor(n){return{secretKey:y.readFromCursor(n),publicKey:y.readFromCursor(n)}}writeIntoCursor(n,r){y.writeIntoCursor(n.secretKey,r),y.writeIntoCursor(n.publicKey,r)}allocationSize(n){return y.allocationSize(n.secretKey)+y.allocationSize(n.publicKey)}}return new e})(),Ia=(()=>{class e extends Qt{readFromCursor(n){return{nk:y.readFromCursor(n),cnk:y.readFromCursor(n)}}writeIntoCursor(n,r){y.writeIntoCursor(n.nk,r),y.writeIntoCursor(n.cnk,r)}allocationSize(n){return y.allocationSize(n.nk)+y.allocationSize(n.cnk)}}return new e})(),dn=(()=>{const e=y;class t{lift(r){const i=e.lift(r);return BigInt(i)}lower(r,i){const s=r.toString();return e.lower(s,i)}readFromCursor(r){const i=e.readFromCursor(r);return BigInt(i)}writeIntoCursor(r,i){const s=r.toString();e.writeIntoCursor(s,i)}allocationSize(r){const i=r.toString();return e.allocationSize(i)}}return new t})(),Ta=(()=>{class e extends Qt{readFromCursor(n){return{isEphemeral:Tn.readFromCursor(n),quantity:dn.readFromCursor(n),logicRef:y.readFromCursor(n),labelRef:y.readFromCursor(n),valueRef:y.readFromCursor(n),nonce:y.readFromCursor(n),randSeed:y.readFromCursor(n),nkCommitment:y.readFromCursor(n)}}writeIntoCursor(n,r){Tn.writeIntoCursor(n.isEphemeral,r),dn.writeIntoCursor(n.quantity,r),y.writeIntoCursor(n.logicRef,r),y.writeIntoCursor(n.labelRef,r),y.writeIntoCursor(n.valueRef,r),y.writeIntoCursor(n.nonce,r),y.writeIntoCursor(n.randSeed,r),y.writeIntoCursor(n.nkCommitment,r)}allocationSize(n){return Tn.allocationSize(n.isEphemeral)+dn.allocationSize(n.quantity)+y.allocationSize(n.logicRef)+y.allocationSize(n.labelRef)+y.allocationSize(n.valueRef)+y.allocationSize(n.nonce)+y.allocationSize(n.randSeed)+y.allocationSize(n.nkCommitment)}}return new e})(),M_=(()=>{class e extends Qt{readFromCursor(n){return{isEphemeral:Tn.readFromCursor(n),quantity:dn.readFromCursor(n),logicRef:y.readFromCursor(n),labelRef:y.readFromCursor(n),valueRef:y.readFromCursor(n),nonce:y.readFromCursor(n),randSeed:y.readFromCursor(n),nkCommitment:y.readFromCursor(n)}}writeIntoCursor(n,r){Tn.writeIntoCursor(n.isEphemeral,r),dn.writeIntoCursor(n.quantity,r),y.writeIntoCursor(n.logicRef,r),y.writeIntoCursor(n.labelRef,r),y.writeIntoCursor(n.valueRef,r),y.writeIntoCursor(n.nonce,r),y.writeIntoCursor(n.randSeed,r),y.writeIntoCursor(n.nkCommitment,r)}allocationSize(n){return Tn.allocationSize(n.isEphemeral)+dn.allocationSize(n.quantity)+y.allocationSize(n.logicRef)+y.allocationSize(n.labelRef)+y.allocationSize(n.valueRef)+y.allocationSize(n.nonce)+y.allocationSize(n.randSeed)+y.allocationSize(n.nkCommitment)}}return new e})(),gx=(()=>{class e extends yk{[te]="BindingsError";[Sa]=1;tag="Generic";constructor(r){super("BindingsError","Generic",r)}static instanceOf(r){return t(r)&&r[Sa]===1}}function t(n){return n[te]==="BindingsError"}return{Generic:e,instanceOf:t}})(),L=(()=>{class e extends Qt{readFromCursor(n){switch(n.readI32()){case 1:return new gx.Generic(y.readFromCursor(n));default:throw new N.UnexpectedEnumCase}}writeIntoCursor(n,r){const i=n[Sa];r.writeI32(i)}allocationSize(n){return 4}}return new e})();var St=class extends Qe{[te]="Digest";[R];[X];constructor(e){super();const t=T.rustCallWithError(L.lift.bind(L),n=>b().ubrn_uniffi_arm_bindings_fn_constructor_digest_new(ce.lower(e,b().rustbuffer_alloc),n),y.lift.bind(y));this[X]=t,this[R]=Lt.bless(t)}static fromBytes(e){return Le.lift(T.rustCallWithError(L.lift.bind(L),t=>b().ubrn_uniffi_arm_bindings_fn_constructor_digest_from_bytes(ce.lower(e,b().rustbuffer_alloc),t),y.lift.bind(y)))}static fromHex(e){return Le.lift(T.rustCallWithError(L.lift.bind(L),t=>b().ubrn_uniffi_arm_bindings_fn_constructor_digest_from_hex(y.lower(e,b().rustbuffer_alloc),t),y.lift.bind(y)))}static zero(){return Le.lift(T.rustCall(e=>b().ubrn_uniffi_arm_bindings_fn_constructor_digest_zero(e),y.lift.bind(y)))}toBytes(){const e=T.rustCall(t=>b().ubrn_uniffi_arm_bindings_fn_method_digest_to_bytes(Lt.clonePointer(this),t),y.lift.bind(y));try{return ce.lift(e)}finally{b().rustbuffer_free(e)}}toHex(){const e=T.rustCall(t=>b().ubrn_uniffi_arm_bindings_fn_method_digest_to_hex(Lt.clonePointer(this),t),y.lift.bind(y));try{return y.lift(e)}finally{b().rustbuffer_free(e)}}uniffiDestroy(){const e=this[R];if(e!==void 0){const t=Lt.pointer(this);Lt.freePointer(t),Lt.unbless(e),delete this[R]}}static instanceOf(e){return Lt.isConcreteType(e)}};const Lt=(()=>{const e=typeof FinalizationRegistry<"u"?new FinalizationRegistry(t=>{Lt.freePointer(t)}):null;return{create(t){const n=Object.create(St.prototype);return n[X]=t,n[R]=this.bless(t),n[te]="Digest",n},bless(t){const n={p:t,markDestroyed:()=>{}};return e&&e.register(n,t,n),n},unbless(t){e&&e.unregister(t)},pointer(t){if(t[R]===void 0)throw new N.UnexpectedNullPointer;return t[X]},clonePointer(t){const n=this.pointer(t);return T.rustCall(r=>b().ubrn_uniffi_arm_bindings_fn_clone_digest(n,r),y.lift)},freePointer(t){T.rustCall(n=>b().ubrn_uniffi_arm_bindings_fn_free_digest(t,n),y.lift)},isConcreteType(t){return t[R]&&t[te]==="Digest"}}})(),Le=new et(Lt);var nu=class extends Qe{[te]="ActionTree";[R];[X];constructor(e){super();const t=T.rustCall(n=>b().ubrn_uniffi_arm_bindings_fn_constructor_actiontree_new(O_.lower(e,b().rustbuffer_alloc),n),y.lift.bind(y));this[X]=t,this[R]=Ot.bless(t)}root(){return Le.lift(T.rustCallWithError(L.lift.bind(L),e=>b().ubrn_uniffi_arm_bindings_fn_method_actiontree_root(Ot.clonePointer(this),e),y.lift.bind(y)))}toWitness(){const e=T.rustCallWithError(L.lift.bind(L),t=>b().ubrn_uniffi_arm_bindings_fn_method_actiontree_to_witness(Ot.clonePointer(this),t),y.lift.bind(y));try{return y.lift(e)}finally{b().rustbuffer_free(e)}}uniffiDestroy(){const e=this[R];if(e!==void 0){const t=Ot.pointer(this);Ot.freePointer(t),Ot.unbless(e),delete this[R]}}static instanceOf(e){return Ot.isConcreteType(e)}};const Ot=(()=>{const e=typeof FinalizationRegistry<"u"?new FinalizationRegistry(t=>{Ot.freePointer(t)}):null;return{create(t){const n=Object.create(nu.prototype);return n[X]=t,n[R]=this.bless(t),n[te]="ActionTree",n},bless(t){const n={p:t,markDestroyed:()=>{}};return e&&e.register(n,t,n),n},unbless(t){e&&e.unregister(t)},pointer(t){if(t[R]===void 0)throw new N.UnexpectedNullPointer;return t[X]},clonePointer(t){const n=this.pointer(t);return T.rustCall(r=>b().ubrn_uniffi_arm_bindings_fn_clone_actiontree(n,r),y.lift)},freePointer(t){T.rustCall(n=>b().ubrn_uniffi_arm_bindings_fn_free_actiontree(t,n),y.lift)},isConcreteType(t){return t[R]&&t[te]==="ActionTree"}}})(),R_=new et(Ot);var wx=class extends Qe{[te]="AuthoritySignature";[R];[X];constructor(e){super(),this[X]=e,this[R]=nn.bless(e)}static fromBytes(e){return ui.lift(T.rustCallWithError(L.lift.bind(L),t=>b().ubrn_uniffi_arm_bindings_fn_constructor_authoritysignature_from_bytes(ce.lower(e,b().rustbuffer_alloc),t),y.lift.bind(y)))}toBytes(){const e=T.rustCall(t=>b().ubrn_uniffi_arm_bindings_fn_method_authoritysignature_to_bytes(nn.clonePointer(this),t),y.lift.bind(y));try{return ce.lift(e)}finally{b().rustbuffer_free(e)}}uniffiDestroy(){const e=this[R];if(e!==void 0){const t=nn.pointer(this);nn.freePointer(t),nn.unbless(e),delete this[R]}}static instanceOf(e){return nn.isConcreteType(e)}};const nn=(()=>{const e=typeof FinalizationRegistry<"u"?new FinalizationRegistry(t=>{nn.freePointer(t)}):null;return{create(t){const n=Object.create(wx.prototype);return n[X]=t,n[R]=this.bless(t),n[te]="AuthoritySignature",n},bless(t){const n={p:t,markDestroyed:()=>{}};return e&&e.register(n,t,n),n},unbless(t){e&&e.unregister(t)},pointer(t){if(t[R]===void 0)throw new N.UnexpectedNullPointer;return t[X]},clonePointer(t){const n=this.pointer(t);return T.rustCall(r=>b().ubrn_uniffi_arm_bindings_fn_clone_authoritysignature(n,r),y.lift)},freePointer(t){T.rustCall(n=>b().ubrn_uniffi_arm_bindings_fn_free_authoritysignature(t,n),y.lift)},isConcreteType(t){return t[R]&&t[te]==="AuthoritySignature"}}})(),ui=new et(nn);var F_=class extends Qe{[te]="AuthoritySigningKey";[R];[X];constructor(){super();const e=T.rustCall(t=>b().ubrn_uniffi_arm_bindings_fn_constructor_authoritysigningkey_new(t),y.lift.bind(y));this[X]=e,this[R]=Pt.bless(e)}static fromBytes(e){return ru.lift(T.rustCallWithError(L.lift.bind(L),t=>b().ubrn_uniffi_arm_bindings_fn_constructor_authoritysigningkey_from_bytes(ce.lower(e,b().rustbuffer_alloc),t),y.lift.bind(y)))}authorize(e,t){return ui.lift(T.rustCallWithError(L.lift.bind(L),n=>b().ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_authorize(Pt.clonePointer(this),y.lower(e,b().rustbuffer_alloc),R_.lower(t,b().rustbuffer_alloc),n),y.lift.bind(y)))}sign(e,t){return ui.lift(T.rustCall(n=>b().ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_sign(Pt.clonePointer(this),y.lower(e,b().rustbuffer_alloc),ce.lower(t,b().rustbuffer_alloc),n),y.lift.bind(y)))}toBytes(){const e=T.rustCall(t=>b().ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_to_bytes(Pt.clonePointer(this),t),y.lift.bind(y));try{return ce.lift(e)}finally{b().rustbuffer_free(e)}}uniffiDestroy(){const e=this[R];if(e!==void 0){const t=Pt.pointer(this);Pt.freePointer(t),Pt.unbless(e),delete this[R]}}static instanceOf(e){return Pt.isConcreteType(e)}};const Pt=(()=>{const e=typeof FinalizationRegistry<"u"?new FinalizationRegistry(t=>{Pt.freePointer(t)}):null;return{create(t){const n=Object.create(F_.prototype);return n[X]=t,n[R]=this.bless(t),n[te]="AuthoritySigningKey",n},bless(t){const n={p:t,markDestroyed:()=>{}};return e&&e.register(n,t,n),n},unbless(t){e&&e.unregister(t)},pointer(t){if(t[R]===void 0)throw new N.UnexpectedNullPointer;return t[X]},clonePointer(t){const n=this.pointer(t);return T.rustCall(r=>b().ubrn_uniffi_arm_bindings_fn_clone_authoritysigningkey(n,r),y.lift)},freePointer(t){T.rustCall(n=>b().ubrn_uniffi_arm_bindings_fn_free_authoritysigningkey(t,n),y.lift)},isConcreteType(t){return t[R]&&t[te]==="AuthoritySigningKey"}}})(),ru=new et(Pt);var Ba=class extends Qe{[te]="AuthorityVerifyingKey";[R];[X];constructor(e){super();const t=T.rustCallWithError(L.lift.bind(L),n=>b().ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_new(ce.lower(e,b().rustbuffer_alloc),n),y.lift.bind(y));this[X]=t,this[R]=Dt.bless(t)}static fromHex(e){return Na.lift(T.rustCallWithError(L.lift.bind(L),t=>b().ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_from_hex(y.lower(e,b().rustbuffer_alloc),t),y.lift.bind(y)))}static fromSigningKey(e){return Na.lift(T.rustCall(t=>b().ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_from_signing_key(ru.lower(e,b().rustbuffer_alloc),t),y.lift.bind(y)))}toBytes(){const e=T.rustCall(t=>b().ubrn_uniffi_arm_bindings_fn_method_authorityverifyingkey_to_bytes(Dt.clonePointer(this),t),y.lift.bind(y));try{return ce.lift(e)}finally{b().rustbuffer_free(e)}}verify(e,t,n){T.rustCallWithError(L.lift.bind(L),r=>{b().ubrn_uniffi_arm_bindings_fn_method_authorityverifyingkey_verify(Dt.clonePointer(this),y.lower(e,b().rustbuffer_alloc),ce.lower(t,b().rustbuffer_alloc),ui.lower(n,b().rustbuffer_alloc),r)},y.lift.bind(y))}uniffiDestroy(){const e=this[R];if(e!==void 0){const t=Dt.pointer(this);Dt.freePointer(t),Dt.unbless(e),delete this[R]}}static instanceOf(e){return Dt.isConcreteType(e)}};const Dt=(()=>{const e=typeof FinalizationRegistry<"u"?new FinalizationRegistry(t=>{Dt.freePointer(t)}):null;return{create(t){const n=Object.create(Ba.prototype);return n[X]=t,n[R]=this.bless(t),n[te]="AuthorityVerifyingKey",n},bless(t){const n={p:t,markDestroyed:()=>{}};return e&&e.register(n,t,n),n},unbless(t){e&&e.unregister(t)},pointer(t){if(t[R]===void 0)throw new N.UnexpectedNullPointer;return t[X]},clonePointer(t){const n=this.pointer(t);return T.rustCall(r=>b().ubrn_uniffi_arm_bindings_fn_clone_authorityverifyingkey(n,r),y.lift)},freePointer(t){T.rustCall(n=>b().ubrn_uniffi_arm_bindings_fn_free_authorityverifyingkey(t,n),y.lift)},isConcreteType(t){return t[R]&&t[te]==="AuthorityVerifyingKey"}}})(),Na=new et(Dt);var Yr=class extends Qe{[te]="PublicKey";[R];[X];constructor(e){super();const t=T.rustCallWithError(L.lift.bind(L),n=>b().ubrn_uniffi_arm_bindings_fn_constructor_publickey_new(ce.lower(e,b().rustbuffer_alloc),n),y.lift.bind(y));this[X]=t,this[R]=st.bless(t)}static fromAffinePointBytes(e){return Bn.lift(T.rustCallWithError(L.lift.bind(L),t=>b().ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_affine_point_bytes(ce.lower(e,b().rustbuffer_alloc),t),y.lift.bind(y)))}static fromBase64(e){return Bn.lift(T.rustCallWithError(L.lift.bind(L),t=>b().ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_base64(y.lower(e,b().rustbuffer_alloc),t),y.lift.bind(y)))}static fromHex(e){return Bn.lift(T.rustCallWithError(L.lift.bind(L),t=>b().ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_hex(y.lower(e,b().rustbuffer_alloc),t),y.lift.bind(y)))}encode(){const e=T.rustCallWithError(L.lift.bind(L),t=>b().ubrn_uniffi_arm_bindings_fn_method_publickey_encode(st.clonePointer(this),t),y.lift.bind(y));try{return ce.lift(e)}finally{b().rustbuffer_free(e)}}toAffinePointBytes(){const e=T.rustCallWithError(L.lift.bind(L),t=>b().ubrn_uniffi_arm_bindings_fn_method_publickey_to_affine_point_bytes(st.clonePointer(this),t),y.lift.bind(y));try{return ce.lift(e)}finally{b().rustbuffer_free(e)}}toBase64(){const e=T.rustCallWithError(L.lift.bind(L),t=>b().ubrn_uniffi_arm_bindings_fn_method_publickey_to_base64(st.clonePointer(this),t),y.lift.bind(y));try{return y.lift(e)}finally{b().rustbuffer_free(e)}}toBytes(){const e=T.rustCall(t=>b().ubrn_uniffi_arm_bindings_fn_method_publickey_to_bytes(st.clonePointer(this),t),y.lift.bind(y));try{return ce.lift(e)}finally{b().rustbuffer_free(e)}}toHex(){const e=T.rustCall(t=>b().ubrn_uniffi_arm_bindings_fn_method_publickey_to_hex(st.clonePointer(this),t),y.lift.bind(y));try{return y.lift(e)}finally{b().rustbuffer_free(e)}}uniffiDestroy(){const e=this[R];if(e!==void 0){const t=st.pointer(this);st.freePointer(t),st.unbless(e),delete this[R]}}static instanceOf(e){return st.isConcreteType(e)}};const st=(()=>{const e=typeof FinalizationRegistry<"u"?new FinalizationRegistry(t=>{st.freePointer(t)}):null;return{create(t){const n=Object.create(Yr.prototype);return n[X]=t,n[R]=this.bless(t),n[te]="PublicKey",n},bless(t){const n={p:t,markDestroyed:()=>{}};return e&&e.register(n,t,n),n},unbless(t){e&&e.unregister(t)},pointer(t){if(t[R]===void 0)throw new N.UnexpectedNullPointer;return t[X]},clonePointer(t){const n=this.pointer(t);return T.rustCall(r=>b().ubrn_uniffi_arm_bindings_fn_clone_publickey(n,r),y.lift)},freePointer(t){T.rustCall(n=>b().ubrn_uniffi_arm_bindings_fn_free_publickey(t,n),y.lift)},isConcreteType(t){return t[R]&&t[te]==="PublicKey"}}})(),Bn=new et(st);var kx=class extends Qe{[te]="SecretKey";[R];[X];constructor(e){super();const t=T.rustCallWithError(L.lift.bind(L),n=>b().ubrn_uniffi_arm_bindings_fn_constructor_secretkey_new(ce.lower(e,b().rustbuffer_alloc),n),y.lift.bind(y));this[X]=t,this[R]=dt.bless(t)}static fromBase64(e){return on.lift(T.rustCallWithError(L.lift.bind(L),t=>b().ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_base64(y.lower(e,b().rustbuffer_alloc),t),y.lift.bind(y)))}static fromBytes(e){return on.lift(T.rustCallWithError(L.lift.bind(L),t=>b().ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_bytes(ce.lower(e,b().rustbuffer_alloc),t),y.lift.bind(y)))}static fromHex(e){return on.lift(T.rustCallWithError(L.lift.bind(L),t=>b().ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_hex(y.lower(e,b().rustbuffer_alloc),t),y.lift.bind(y)))}static random(){return on.lift(T.rustCall(e=>b().ubrn_uniffi_arm_bindings_fn_constructor_secretkey_random(e),y.lift.bind(y)))}toBase64(){const e=T.rustCall(t=>b().ubrn_uniffi_arm_bindings_fn_method_secretkey_to_base64(dt.clonePointer(this),t),y.lift.bind(y));try{return y.lift(e)}finally{b().rustbuffer_free(e)}}toBytes(){const e=T.rustCall(t=>b().ubrn_uniffi_arm_bindings_fn_method_secretkey_to_bytes(dt.clonePointer(this),t),y.lift.bind(y));try{return ce.lift(e)}finally{b().rustbuffer_free(e)}}toHex(){const e=T.rustCall(t=>b().ubrn_uniffi_arm_bindings_fn_method_secretkey_to_hex(dt.clonePointer(this),t),y.lift.bind(y));try{return y.lift(e)}finally{b().rustbuffer_free(e)}}toPublicKey(){return Bn.lift(T.rustCall(e=>b().ubrn_uniffi_arm_bindings_fn_method_secretkey_to_public_key(dt.clonePointer(this),e),y.lift.bind(y)))}uniffiDestroy(){const e=this[R];if(e!==void 0){const t=dt.pointer(this);dt.freePointer(t),dt.unbless(e),delete this[R]}}static instanceOf(e){return dt.isConcreteType(e)}};const dt=(()=>{const e=typeof FinalizationRegistry<"u"?new FinalizationRegistry(t=>{dt.freePointer(t)}):null;return{create(t){const n=Object.create(kx.prototype);return n[X]=t,n[R]=this.bless(t),n[te]="SecretKey",n},bless(t){const n={p:t,markDestroyed:()=>{}};return e&&e.register(n,t,n),n},unbless(t){e&&e.unregister(t)},pointer(t){if(t[R]===void 0)throw new N.UnexpectedNullPointer;return t[X]},clonePointer(t){const n=this.pointer(t);return T.rustCall(r=>b().ubrn_uniffi_arm_bindings_fn_clone_secretkey(n,r),y.lift)},freePointer(t){T.rustCall(n=>b().ubrn_uniffi_arm_bindings_fn_free_secretkey(t,n),y.lift)},isConcreteType(t){return t[R]&&t[te]==="SecretKey"}}})(),on=new et(dt);var vx=class extends Qe{[te]="Ciphertext";[R];[X];constructor(e){super(),this[X]=e,this[R]=ft.bless(e)}static encrypt(e,t,n){return Xi.lift(T.rustCallWithError(L.lift.bind(L),r=>b().ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_encrypt(ce.lower(e,b().rustbuffer_alloc),Bn.lower(t,b().rustbuffer_alloc),on.lower(n,b().rustbuffer_alloc),r),y.lift.bind(y)))}static fromBytes(e){return Xi.lift(T.rustCall(t=>b().ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_from_bytes(ce.lower(e,b().rustbuffer_alloc),t),y.lift.bind(y)))}static fromWords(e){return Xi.lift(T.rustCall(t=>b().ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_from_words(Ad.lower(e,b().rustbuffer_alloc),t),y.lift.bind(y)))}asWords(){const e=T.rustCall(t=>b().ubrn_uniffi_arm_bindings_fn_method_ciphertext_as_words(ft.clonePointer(this),t),y.lift.bind(y));try{return Ad.lift(e)}finally{b().rustbuffer_free(e)}}decrypt(e){const t=T.rustCallWithError(L.lift.bind(L),n=>b().ubrn_uniffi_arm_bindings_fn_method_ciphertext_decrypt(ft.clonePointer(this),on.lower(e,b().rustbuffer_alloc),n),y.lift.bind(y));try{return ce.lift(t)}finally{b().rustbuffer_free(t)}}inner(){const e=T.rustCall(t=>b().ubrn_uniffi_arm_bindings_fn_method_ciphertext_inner(ft.clonePointer(this),t),y.lift.bind(y));try{return ce.lift(e)}finally{b().rustbuffer_free(e)}}toJson(){const e=T.rustCallWithError(L.lift.bind(L),t=>b().ubrn_uniffi_arm_bindings_fn_method_ciphertext_to_json(ft.clonePointer(this),t),y.lift.bind(y));try{return y.lift(e)}finally{b().rustbuffer_free(e)}}uniffiDestroy(){const e=this[R];if(e!==void 0){const t=ft.pointer(this);ft.freePointer(t),ft.unbless(e),delete this[R]}}static instanceOf(e){return ft.isConcreteType(e)}};const ft=(()=>{const e=typeof FinalizationRegistry<"u"?new FinalizationRegistry(t=>{ft.freePointer(t)}):null;return{create(t){const n=Object.create(vx.prototype);return n[X]=t,n[R]=this.bless(t),n[te]="Ciphertext",n},bless(t){const n={p:t,markDestroyed:()=>{}};return e&&e.register(n,t,n),n},unbless(t){e&&e.unregister(t)},pointer(t){if(t[R]===void 0)throw new N.UnexpectedNullPointer;return t[X]},clonePointer(t){const n=this.pointer(t);return T.rustCall(r=>b().ubrn_uniffi_arm_bindings_fn_clone_ciphertext(n,r),y.lift)},freePointer(t){T.rustCall(n=>b().ubrn_uniffi_arm_bindings_fn_free_ciphertext(t,n),y.lift)},isConcreteType(t){return t[R]&&t[te]==="Ciphertext"}}})(),Xi=new et(ft);var xx=class extends Qe{[te]="Keypair";[R];[X];constructor(e,t){super();const n=T.rustCallWithError(L.lift.bind(L),r=>b().ubrn_uniffi_arm_bindings_fn_constructor_keypair_new(ce.lower(e,b().rustbuffer_alloc),ce.lower(t,b().rustbuffer_alloc),r),y.lift.bind(y));this[X]=n,this[R]=lt.bless(n)}static decode(e){return Ji.lift(T.rustCallWithError(L.lift.bind(L),t=>b().ubrn_uniffi_arm_bindings_fn_constructor_keypair_decode(Ea.lower(e,b().rustbuffer_alloc),t),y.lift.bind(y)))}static deserialize(e){return Ji.lift(T.rustCallWithError(L.lift.bind(L),t=>b().ubrn_uniffi_arm_bindings_fn_constructor_keypair_deserialize(ce.lower(e,b().rustbuffer_alloc),t),y.lift.bind(y)))}static random(){return Ji.lift(T.rustCall(e=>b().ubrn_uniffi_arm_bindings_fn_constructor_keypair_random(e),y.lift.bind(y)))}encode(){const e=T.rustCallWithError(L.lift.bind(L),t=>b().ubrn_uniffi_arm_bindings_fn_method_keypair_encode(lt.clonePointer(this),t),y.lift.bind(y));try{return Ea.lift(e)}finally{b().rustbuffer_free(e)}}pk(){return Bn.lift(T.rustCall(e=>b().ubrn_uniffi_arm_bindings_fn_method_keypair_pk(lt.clonePointer(this),e),y.lift.bind(y)))}serialize(){const e=T.rustCallWithError(L.lift.bind(L),t=>b().ubrn_uniffi_arm_bindings_fn_method_keypair_serialize(lt.clonePointer(this),t),y.lift.bind(y));try{return ce.lift(e)}finally{b().rustbuffer_free(e)}}sk(){return on.lift(T.rustCall(e=>b().ubrn_uniffi_arm_bindings_fn_method_keypair_sk(lt.clonePointer(this),e),y.lift.bind(y)))}uniffiDestroy(){const e=this[R];if(e!==void 0){const t=lt.pointer(this);lt.freePointer(t),lt.unbless(e),delete this[R]}}static instanceOf(e){return lt.isConcreteType(e)}};const lt=(()=>{const e=typeof FinalizationRegistry<"u"?new FinalizationRegistry(t=>{lt.freePointer(t)}):null;return{create(t){const n=Object.create(xx.prototype);return n[X]=t,n[R]=this.bless(t),n[te]="Keypair",n},bless(t){const n={p:t,markDestroyed:()=>{}};return e&&e.register(n,t,n),n},unbless(t){e&&e.unregister(t)},pointer(t){if(t[R]===void 0)throw new N.UnexpectedNullPointer;return t[X]},clonePointer(t){const n=this.pointer(t);return T.rustCall(r=>b().ubrn_uniffi_arm_bindings_fn_clone_keypair(n,r),y.lift)},freePointer(t){T.rustCall(n=>b().ubrn_uniffi_arm_bindings_fn_free_keypair(t,n),y.lift)},isConcreteType(t){return t[R]&&t[te]==="Keypair"}}})(),Ji=new et(lt);var U_=class extends Qe{[te]="NullifierKeyCommitment";[R];[X];constructor(e){super();const t=T.rustCallWithError(L.lift.bind(L),n=>b().ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeycommitment_new(ce.lower(e,b().rustbuffer_alloc),n),y.lift.bind(y));this[X]=t,this[R]=jt.bless(t)}static fromBase64(e){return wr.lift(T.rustCallWithError(L.lift.bind(L),t=>b().ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeycommitment_from_base64(y.lower(e,b().rustbuffer_alloc),t),y.lift.bind(y)))}inner(){return Le.lift(T.rustCall(e=>b().ubrn_uniffi_arm_bindings_fn_method_nullifierkeycommitment_inner(jt.clonePointer(this),e),y.lift.bind(y)))}toBase64(){const e=T.rustCall(t=>b().ubrn_uniffi_arm_bindings_fn_method_nullifierkeycommitment_to_base64(jt.clonePointer(this),t),y.lift.bind(y));try{return y.lift(e)}finally{b().rustbuffer_free(e)}}uniffiDestroy(){const e=this[R];if(e!==void 0){const t=jt.pointer(this);jt.freePointer(t),jt.unbless(e),delete this[R]}}static instanceOf(e){return jt.isConcreteType(e)}};const jt=(()=>{const e=typeof FinalizationRegistry<"u"?new FinalizationRegistry(t=>{jt.freePointer(t)}):null;return{create(t){const n=Object.create(U_.prototype);return n[X]=t,n[R]=this.bless(t),n[te]="NullifierKeyCommitment",n},bless(t){const n={p:t,markDestroyed:()=>{}};return e&&e.register(n,t,n),n},unbless(t){e&&e.unregister(t)},pointer(t){if(t[R]===void 0)throw new N.UnexpectedNullPointer;return t[X]},clonePointer(t){const n=this.pointer(t);return T.rustCall(r=>b().ubrn_uniffi_arm_bindings_fn_clone_nullifierkeycommitment(n,r),y.lift)},freePointer(t){T.rustCall(n=>b().ubrn_uniffi_arm_bindings_fn_free_nullifierkeycommitment(t,n),y.lift)},isConcreteType(t){return t[R]&&t[te]==="NullifierKeyCommitment"}}})(),wr=new et(jt);var yn=class extends Qe{[te]="NullifierKey";[R];[X];constructor(e){super();const t=T.rustCallWithError(L.lift.bind(L),n=>b().ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_new(ce.lower(e,b().rustbuffer_alloc),n),y.lift.bind(y));this[X]=t,this[R]=At.bless(t)}static fromBase64(e){return kr.lift(T.rustCallWithError(L.lift.bind(L),t=>b().ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_from_base64(y.lower(e,b().rustbuffer_alloc),t),y.lift.bind(y)))}static zero(){return kr.lift(T.rustCall(e=>b().ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_zero(e),y.lift.bind(y)))}commit(){return wr.lift(T.rustCall(e=>b().ubrn_uniffi_arm_bindings_fn_method_nullifierkey_commit(At.clonePointer(this),e),y.lift.bind(y)))}inner(){const e=T.rustCall(t=>b().ubrn_uniffi_arm_bindings_fn_method_nullifierkey_inner(At.clonePointer(this),t),y.lift.bind(y));try{return ce.lift(e)}finally{b().rustbuffer_free(e)}}toBase64(){const e=T.rustCall(t=>b().ubrn_uniffi_arm_bindings_fn_method_nullifierkey_to_base64(At.clonePointer(this),t),y.lift.bind(y));try{return y.lift(e)}finally{b().rustbuffer_free(e)}}uniffiDestroy(){const e=this[R];if(e!==void 0){const t=At.pointer(this);At.freePointer(t),At.unbless(e),delete this[R]}}static instanceOf(e){return At.isConcreteType(e)}};const At=(()=>{const e=typeof FinalizationRegistry<"u"?new FinalizationRegistry(t=>{At.freePointer(t)}):null;return{create(t){const n=Object.create(yn.prototype);return n[X]=t,n[R]=this.bless(t),n[te]="NullifierKey",n},bless(t){const n={p:t,markDestroyed:()=>{}};return e&&e.register(n,t,n),n},unbless(t){e&&e.unregister(t)},pointer(t){if(t[R]===void 0)throw new N.UnexpectedNullPointer;return t[X]},clonePointer(t){const n=this.pointer(t);return T.rustCall(r=>b().ubrn_uniffi_arm_bindings_fn_clone_nullifierkey(n,r),y.lift)},freePointer(t){T.rustCall(n=>b().ubrn_uniffi_arm_bindings_fn_free_nullifierkey(t,n),y.lift)},isConcreteType(t){return t[R]&&t[te]==="NullifierKey"}}})(),kr=new et(At);var $x=class extends Qe{[te]="NullifierKeyPair";[R];[X];constructor(t,n){super();const r=T.rustCall(i=>b().ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_new(kr.lower(t,b().rustbuffer_alloc),wr.lower(n,b().rustbuffer_alloc),i),y.lift.bind(y));this[X]=r,this[R]=_t.bless(r)}static decode(t){return Ma.lift(T.rustCallWithError(L.lift.bind(L),n=>b().ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_decode(Ia.lower(t,b().rustbuffer_alloc),n),y.lift.bind(y)))}static fromJson(t){return Ma.lift(T.rustCallWithError(L.lift.bind(L),n=>b().ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_from_json(y.lower(t,b().rustbuffer_alloc),n),y.lift.bind(y)))}cnk(){return wr.lift(T.rustCall(t=>b().ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_cnk(_t.clonePointer(this),t),y.lift.bind(y)))}encode(){const t=T.rustCall(n=>b().ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_encode(_t.clonePointer(this),n),y.lift.bind(y));try{return Ia.lift(t)}finally{b().rustbuffer_free(t)}}nk(){return kr.lift(T.rustCall(t=>b().ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_nk(_t.clonePointer(this),t),y.lift.bind(y)))}toJson(){const t=T.rustCallWithError(L.lift.bind(L),n=>b().ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_to_json(_t.clonePointer(this),n),y.lift.bind(y));try{return y.lift(t)}finally{b().rustbuffer_free(t)}}uniffiDestroy(){const t=this[R];if(t!==void 0){const n=_t.pointer(this);_t.freePointer(n),_t.unbless(t),delete this[R]}}static instanceOf(t){return _t.isConcreteType(t)}};const _t=(()=>{const e=typeof FinalizationRegistry<"u"?new FinalizationRegistry(t=>{_t.freePointer(t)}):null;return{create(t){const n=Object.create($x.prototype);return n[X]=t,n[R]=this.bless(t),n[te]="NullifierKeyPair",n},bless(t){const n={p:t,markDestroyed:()=>{}};return e&&e.register(n,t,n),n},unbless(t){e&&e.unregister(t)},pointer(t){if(t[R]===void 0)throw new N.UnexpectedNullPointer;return t[X]},clonePointer(t){const n=this.pointer(t);return T.rustCall(r=>b().ubrn_uniffi_arm_bindings_fn_clone_nullifierkeypair(n,r),y.lift)},freePointer(t){T.rustCall(n=>b().ubrn_uniffi_arm_bindings_fn_free_nullifierkeypair(t,n),y.lift)},isConcreteType(t){return t[R]&&t[te]==="NullifierKeyPair"}}})(),Ma=new et(_t);var En=class extends Qe{[te]="Resource";[R];[X];constructor(e){super();const t=T.rustCallWithError(L.lift.bind(L),n=>b().ubrn_uniffi_arm_bindings_fn_constructor_resource_new(M_.lower(e,b().rustbuffer_alloc),n),y.lift.bind(y));this[X]=t,this[R]=ht.bless(t)}static create(e,t,n,r,i,s,o){return tr.lift(T.rustCall(a=>b().ubrn_uniffi_arm_bindings_fn_constructor_resource_create(Le.lower(e,b().rustbuffer_alloc),Le.lower(t,b().rustbuffer_alloc),dn.lower(n,b().rustbuffer_alloc),Le.lower(r,b().rustbuffer_alloc),Tn.lower(i,b().rustbuffer_alloc),Le.lower(s,b().rustbuffer_alloc),wr.lower(o,b().rustbuffer_alloc),a),y.lift.bind(y)))}static decode(e){return tr.lift(T.rustCallWithError(L.lift.bind(L),t=>b().ubrn_uniffi_arm_bindings_fn_constructor_resource_decode(Ta.lower(e,b().rustbuffer_alloc),t),y.lift.bind(y)))}static fromBytes(e){return tr.lift(T.rustCallWithError(L.lift.bind(L),t=>b().ubrn_uniffi_arm_bindings_fn_constructor_resource_from_bytes(ce.lower(e,b().rustbuffer_alloc),t),y.lift.bind(y)))}commitment(){return Le.lift(T.rustCall(e=>b().ubrn_uniffi_arm_bindings_fn_method_resource_commitment(ht.clonePointer(this),e),y.lift.bind(y)))}encode(){const e=T.rustCall(t=>b().ubrn_uniffi_arm_bindings_fn_method_resource_encode(ht.clonePointer(this),t),y.lift.bind(y));try{return Ta.lift(e)}finally{b().rustbuffer_free(e)}}nullifier(e){return Le.lift(T.rustCallWithError(L.lift.bind(L),t=>b().ubrn_uniffi_arm_bindings_fn_method_resource_nullifier(ht.clonePointer(this),kr.lower(e,b().rustbuffer_alloc),t),y.lift.bind(y)))}withNonce(e){return tr.lift(T.rustCall(t=>b().ubrn_uniffi_arm_bindings_fn_method_resource_with_nonce(ht.clonePointer(this),Le.lower(e,b().rustbuffer_alloc),t),y.lift.bind(y)))}uniffiDestroy(){const e=this[R];if(e!==void 0){const t=ht.pointer(this);ht.freePointer(t),ht.unbless(e),delete this[R]}}static instanceOf(e){return ht.isConcreteType(e)}};const ht=(()=>{const e=typeof FinalizationRegistry<"u"?new FinalizationRegistry(t=>{ht.freePointer(t)}):null;return{create(t){const n=Object.create(En.prototype);return n[X]=t,n[R]=this.bless(t),n[te]="Resource",n},bless(t){const n={p:t,markDestroyed:()=>{}};return e&&e.register(n,t,n),n},unbless(t){e&&e.unregister(t)},pointer(t){if(t[R]===void 0)throw new N.UnexpectedNullPointer;return t[X]},clonePointer(t){const n=this.pointer(t);return T.rustCall(r=>b().ubrn_uniffi_arm_bindings_fn_clone_resource(n,r),y.lift)},freePointer(t){T.rustCall(n=>b().ubrn_uniffi_arm_bindings_fn_free_resource(t,n),y.lift)},isConcreteType(t){return t[R]&&t[te]==="Resource"}}})(),tr=new et(ht);var z_=class extends Qe{[te]="ResourceWithLabel";[R];[X];constructor(e){super(),this[X]=e,this[R]=Ct.bless(e)}static fromEncrypted(e,t){return L_.lift(T.rustCallWithError(L.lift.bind(L),n=>b().ubrn_uniffi_arm_bindings_fn_constructor_resourcewithlabel_from_encrypted(ce.lower(e,b().rustbuffer_alloc),ce.lower(t,b().rustbuffer_alloc),n),y.lift.bind(y)))}erc20TokenAddress(){const e=T.rustCall(t=>b().ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_erc20_token_address(Ct.clonePointer(this),t),y.lift.bind(y));try{return y.lift(e)}finally{b().rustbuffer_free(e)}}forwarder(){const e=T.rustCall(t=>b().ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_forwarder(Ct.clonePointer(this),t),y.lift.bind(y));try{return y.lift(e)}finally{b().rustbuffer_free(e)}}resource(){return tr.lift(T.rustCall(e=>b().ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_resource(Ct.clonePointer(this),e),y.lift.bind(y)))}uniffiDestroy(){const e=this[R];if(e!==void 0){const t=Ct.pointer(this);Ct.freePointer(t),Ct.unbless(e),delete this[R]}}static instanceOf(e){return Ct.isConcreteType(e)}};const Ct=(()=>{const e=typeof FinalizationRegistry<"u"?new FinalizationRegistry(t=>{Ct.freePointer(t)}):null;return{create(t){const n=Object.create(z_.prototype);return n[X]=t,n[R]=this.bless(t),n[te]="ResourceWithLabel",n},bless(t){const n={p:t,markDestroyed:()=>{}};return e&&e.register(n,t,n),n},unbless(t){e&&e.unregister(t)},pointer(t){if(t[R]===void 0)throw new N.UnexpectedNullPointer;return t[X]},clonePointer(t){const n=this.pointer(t);return T.rustCall(r=>b().ubrn_uniffi_arm_bindings_fn_clone_resourcewithlabel(n,r),y.lift)},freePointer(t){T.rustCall(n=>b().ubrn_uniffi_arm_bindings_fn_free_resourcewithlabel(t,n),y.lift)},isConcreteType(t){return t[R]&&t[te]==="ResourceWithLabel"}}})(),L_=new et(Ct),Ad=new E_(S_),O_=new E_(Le);function Px(){const t=b().ubrn_ffi_arm_bindings_uniffi_contract_version();if(t!==30)throw new N.ContractVersionMismatch(t,30);if(b().ubrn_uniffi_arm_bindings_checksum_func_derive_nonce_from_nullifiers()!==49588)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_func_derive_nonce_from_nullifiers");if(b().ubrn_uniffi_arm_bindings_checksum_func_hash_bytes()!==12010)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_func_hash_bytes");if(b().ubrn_uniffi_arm_bindings_checksum_func_random_bytes()!==25592)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_func_random_bytes");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_actiontree_new()!==8308)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_actiontree_new");if(b().ubrn_uniffi_arm_bindings_checksum_method_actiontree_root()!==4277)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_actiontree_root");if(b().ubrn_uniffi_arm_bindings_checksum_method_actiontree_to_witness()!==41950)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_actiontree_to_witness");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_authoritysignature_from_bytes()!==62762)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_authoritysignature_from_bytes");if(b().ubrn_uniffi_arm_bindings_checksum_method_authoritysignature_to_bytes()!==59491)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_authoritysignature_to_bytes");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_authoritysigningkey_from_bytes()!==57042)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_authoritysigningkey_from_bytes");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_authoritysigningkey_new()!==11937)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_authoritysigningkey_new");if(b().ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_authorize()!==58764)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_authoritysigningkey_authorize");if(b().ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_sign()!==189)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_authoritysigningkey_sign");if(b().ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_to_bytes()!==23181)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_authoritysigningkey_to_bytes");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_hex()!==55901)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_hex");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_signing_key()!==30607)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_signing_key");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_new()!==58643)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_new");if(b().ubrn_uniffi_arm_bindings_checksum_method_authorityverifyingkey_to_bytes()!==41135)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_authorityverifyingkey_to_bytes");if(b().ubrn_uniffi_arm_bindings_checksum_method_authorityverifyingkey_verify()!==34818)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_authorityverifyingkey_verify");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_encrypt()!==48297)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_ciphertext_encrypt");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_from_bytes()!==51413)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_ciphertext_from_bytes");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_from_words()!==12786)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_ciphertext_from_words");if(b().ubrn_uniffi_arm_bindings_checksum_method_ciphertext_as_words()!==46752)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_ciphertext_as_words");if(b().ubrn_uniffi_arm_bindings_checksum_method_ciphertext_decrypt()!==31814)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_ciphertext_decrypt");if(b().ubrn_uniffi_arm_bindings_checksum_method_ciphertext_inner()!==56057)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_ciphertext_inner");if(b().ubrn_uniffi_arm_bindings_checksum_method_ciphertext_to_json()!==65336)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_ciphertext_to_json");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_digest_from_bytes()!==13076)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_digest_from_bytes");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_digest_from_hex()!==55766)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_digest_from_hex");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_digest_new()!==47716)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_digest_new");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_digest_zero()!==19889)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_digest_zero");if(b().ubrn_uniffi_arm_bindings_checksum_method_digest_to_bytes()!==16573)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_digest_to_bytes");if(b().ubrn_uniffi_arm_bindings_checksum_method_digest_to_hex()!==34186)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_digest_to_hex");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_keypair_decode()!==47939)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_keypair_decode");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_keypair_deserialize()!==28755)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_keypair_deserialize");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_keypair_new()!==16185)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_keypair_new");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_keypair_random()!==45846)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_keypair_random");if(b().ubrn_uniffi_arm_bindings_checksum_method_keypair_encode()!==55035)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_keypair_encode");if(b().ubrn_uniffi_arm_bindings_checksum_method_keypair_pk()!==39483)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_keypair_pk");if(b().ubrn_uniffi_arm_bindings_checksum_method_keypair_serialize()!==65097)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_keypair_serialize");if(b().ubrn_uniffi_arm_bindings_checksum_method_keypair_sk()!==5024)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_keypair_sk");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_from_base64()!==44273)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_nullifierkey_from_base64");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_new()!==30096)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_nullifierkey_new");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_zero()!==25983)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_nullifierkey_zero");if(b().ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_commit()!==516)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_nullifierkey_commit");if(b().ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_inner()!==16326)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_nullifierkey_inner");if(b().ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_to_base64()!==61166)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_nullifierkey_to_base64");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_from_base64()!==3018)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_from_base64");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_new()!==10279)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_new");if(b().ubrn_uniffi_arm_bindings_checksum_method_nullifierkeycommitment_inner()!==48580)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_nullifierkeycommitment_inner");if(b().ubrn_uniffi_arm_bindings_checksum_method_nullifierkeycommitment_to_base64()!==17593)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_nullifierkeycommitment_to_base64");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_decode()!==50241)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_nullifierkeypair_decode");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_from_json()!==31767)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_nullifierkeypair_from_json");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_new()!==15592)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_nullifierkeypair_new");if(b().ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_cnk()!==27620)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_nullifierkeypair_cnk");if(b().ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_encode()!==3036)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_nullifierkeypair_encode");if(b().ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_nk()!==31019)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_nullifierkeypair_nk");if(b().ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_to_json()!==50254)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_nullifierkeypair_to_json");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_affine_point_bytes()!==20593)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_publickey_from_affine_point_bytes");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_base64()!==51732)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_publickey_from_base64");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_hex()!==30240)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_publickey_from_hex");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_publickey_new()!==29576)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_publickey_new");if(b().ubrn_uniffi_arm_bindings_checksum_method_publickey_encode()!==11)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_publickey_encode");if(b().ubrn_uniffi_arm_bindings_checksum_method_publickey_to_affine_point_bytes()!==61)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_publickey_to_affine_point_bytes");if(b().ubrn_uniffi_arm_bindings_checksum_method_publickey_to_base64()!==31538)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_publickey_to_base64");if(b().ubrn_uniffi_arm_bindings_checksum_method_publickey_to_bytes()!==32286)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_publickey_to_bytes");if(b().ubrn_uniffi_arm_bindings_checksum_method_publickey_to_hex()!==10650)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_publickey_to_hex");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_resource_create()!==55106)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_resource_create");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_resource_decode()!==63676)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_resource_decode");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_resource_from_bytes()!==45177)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_resource_from_bytes");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_resource_new()!==1506)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_resource_new");if(b().ubrn_uniffi_arm_bindings_checksum_method_resource_commitment()!==60291)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_resource_commitment");if(b().ubrn_uniffi_arm_bindings_checksum_method_resource_encode()!==20968)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_resource_encode");if(b().ubrn_uniffi_arm_bindings_checksum_method_resource_nullifier()!==46041)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_resource_nullifier");if(b().ubrn_uniffi_arm_bindings_checksum_method_resource_with_nonce()!==44252)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_resource_with_nonce");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_resourcewithlabel_from_encrypted()!==13373)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_resourcewithlabel_from_encrypted");if(b().ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_erc20_token_address()!==10894)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_resourcewithlabel_erc20_token_address");if(b().ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_forwarder()!==19037)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_resourcewithlabel_forwarder");if(b().ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_resource()!==39526)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_resourcewithlabel_resource");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_base64()!==30642)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_secretkey_from_base64");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_bytes()!==63179)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_secretkey_from_bytes");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_hex()!==27792)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_secretkey_from_hex");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_new()!==23755)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_secretkey_new");if(b().ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_random()!==13896)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_constructor_secretkey_random");if(b().ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_base64()!==20228)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_secretkey_to_base64");if(b().ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_bytes()!==37996)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_secretkey_to_bytes");if(b().ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_hex()!==16841)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_secretkey_to_hex");if(b().ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_public_key()!==42512)throw new N.ApiChecksumMismatch("uniffi_arm_bindings_checksum_method_secretkey_to_public_key")}var Ax=Object.freeze({initialize:Px,converters:{FfiConverterTypeActionTree:R_,FfiConverterTypeAuthoritySignature:ui,FfiConverterTypeAuthoritySigningKey:ru,FfiConverterTypeAuthorityVerifyingKey:Na,FfiConverterTypeBindingsError:L,FfiConverterTypeCiphertext:Xi,FfiConverterTypeDigest:Le,FfiConverterTypeEncodedKeypair:Ea,FfiConverterTypeEncodedNullifierKeyPair:Ia,FfiConverterTypeEncodedResource:Ta,FfiConverterTypeKeypair:Ji,FfiConverterTypeNullifierKey:kr,FfiConverterTypeNullifierKeyCommitment:wr,FfiConverterTypeNullifierKeyPair:Ma,FfiConverterTypePublicKey:Bn,FfiConverterTypeQuantity:dn,FfiConverterTypeResource:tr,FfiConverterTypeResourceProps:M_,FfiConverterTypeResourceWithLabel:L_,FfiConverterTypeSecretKey:on}});async function D_(){await eu({module_or_path:new URL(""+new URL("index_bg-Weirz-tA.wasm",import.meta.url).href,import.meta.url)}),Ax.initialize()}function Cx(e,t,n){return hf(e),n===void 0&&(n=new Uint8Array(e.outputLen)),oo(e,Iu(n),Iu(t))}const qo=Uint8Array.from([0]),Sx=Uint8Array.of();function Ex(e,t,n,r=32){hf(e),Mm(r);const i=e.outputLen;if(r>255*i)throw new Error("Length should be <= 255*HashLen");const s=Math.ceil(r/i),o=new Uint8Array(s*i),a=oo.create(e,t),c=a._cloneInto(),u=new Uint8Array(a.outputLen);for(let d=0;d<s;d++)qo[0]=d+1,c.update(d===0?Sx:u).update(n).update(qo).digestInto(u),o.set(u,i*d),a._cloneInto(c);return a.destroy(),c.destroy(),Rm(u,qo),o.slice(0,r)}const j_=(e,t,n,r,i)=>Ex(e,Cx(e,t,n),r,i);function Ix(e){if(e.length>=255)throw new TypeError("Alphabet too long");const t=new Uint8Array(256);for(let u=0;u<t.length;u++)t[u]=255;for(let u=0;u<e.length;u++){const d=e.charAt(u),l=d.charCodeAt(0);if(t[l]!==255)throw new TypeError(d+" is ambiguous");t[l]=u}const n=e.length,r=e.charAt(0),i=Math.log(n)/Math.log(256),s=Math.log(256)/Math.log(n);function o(u){if(u instanceof Uint8Array||(ArrayBuffer.isView(u)?u=new Uint8Array(u.buffer,u.byteOffset,u.byteLength):Array.isArray(u)&&(u=Uint8Array.from(u))),!(u instanceof Uint8Array))throw new TypeError("Expected Uint8Array");if(u.length===0)return"";let d=0,l=0,f=0;const _=u.length;for(;f!==_&&u[f]===0;)f++,d++;const p=(_-f)*s+1>>>0,m=new Uint8Array(p);for(;f!==_;){let v=u[f],x=0;for(let C=p-1;(v!==0||x<l)&&C!==-1;C--,x++)v+=256*m[C]>>>0,m[C]=v%n>>>0,v=v/n>>>0;if(v!==0)throw new Error("Non-zero carry");l=x,f++}let w=p-l;for(;w!==p&&m[w]===0;)w++;let g=r.repeat(d);for(;w<p;++w)g+=e.charAt(m[w]);return g}function a(u){if(typeof u!="string")throw new TypeError("Expected String");if(u.length===0)return new Uint8Array;let d=0,l=0,f=0;for(;u[d]===r;)l++,d++;const _=(u.length-d)*i+1>>>0,p=new Uint8Array(_);for(;d<u.length;){const v=u.charCodeAt(d);if(v>255)return;let x=t[v];if(x===255)return;let C=0;for(let F=_-1;(x!==0||C<f)&&F!==-1;F--,C++)x+=n*p[F]>>>0,p[F]=x%256>>>0,x=x/256>>>0;if(x!==0)throw new Error("Non-zero carry");f=C,d++}let m=_-f;for(;m!==_&&p[m]===0;)m++;const w=new Uint8Array(l+(_-m));let g=l;for(;m!==_;)w[g++]=p[m++];return w}function c(u){const d=a(u);if(d)return d;throw new Error("Non-base"+n+" character")}return{encode:o,decodeUnsafe:a,decode:c}}var Tx="123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";const K_=Ix(Tx);function Bx(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Ho={};/*! crc32.js (C) 2014-present SheetJS -- http://sheetjs.com */var Cd;function Nx(){return Cd||(Cd=1,(function(e){(function(t){t(typeof DO_NOT_EXPORT_CRC>"u"?e:{})})(function(t){t.version="1.2.2";function n(){for(var $=0,E=new Array(256),k=0;k!=256;++k)$=k,$=$&1?-306674912^$>>>1:$>>>1,$=$&1?-306674912^$>>>1:$>>>1,$=$&1?-306674912^$>>>1:$>>>1,$=$&1?-306674912^$>>>1:$>>>1,$=$&1?-306674912^$>>>1:$>>>1,$=$&1?-306674912^$>>>1:$>>>1,$=$&1?-306674912^$>>>1:$>>>1,$=$&1?-306674912^$>>>1:$>>>1,E[k]=$;return typeof Int32Array<"u"?new Int32Array(E):E}var r=n();function i($){var E=0,k=0,A=0,M=typeof Int32Array<"u"?new Int32Array(4096):new Array(4096);for(A=0;A!=256;++A)M[A]=$[A];for(A=0;A!=256;++A)for(k=$[A],E=256+A;E<4096;E+=256)k=M[E]=k>>>8^$[k&255];var K=[];for(A=1;A!=16;++A)K[A-1]=typeof Int32Array<"u"?M.subarray(A*256,A*256+256):M.slice(A*256,A*256+256);return K}var s=i(r),o=s[0],a=s[1],c=s[2],u=s[3],d=s[4],l=s[5],f=s[6],_=s[7],p=s[8],m=s[9],w=s[10],g=s[11],v=s[12],x=s[13],C=s[14];function F($,E){for(var k=E^-1,A=0,M=$.length;A<M;)k=k>>>8^r[(k^$.charCodeAt(A++))&255];return~k}function S($,E){for(var k=E^-1,A=$.length-15,M=0;M<A;)k=C[$[M++]^k&255]^x[$[M++]^k>>8&255]^v[$[M++]^k>>16&255]^g[$[M++]^k>>>24]^w[$[M++]]^m[$[M++]]^p[$[M++]]^_[$[M++]]^f[$[M++]]^l[$[M++]]^d[$[M++]]^u[$[M++]]^c[$[M++]]^a[$[M++]]^o[$[M++]]^r[$[M++]];for(A+=15;M<A;)k=k>>>8^r[(k^$[M++])&255];return~k}function U($,E){for(var k=E^-1,A=0,M=$.length,K=0,q=0;A<M;)K=$.charCodeAt(A++),K<128?k=k>>>8^r[(k^K)&255]:K<2048?(k=k>>>8^r[(k^(192|K>>6&31))&255],k=k>>>8^r[(k^(128|K&63))&255]):K>=55296&&K<57344?(K=(K&1023)+64,q=$.charCodeAt(A++)&1023,k=k>>>8^r[(k^(240|K>>8&7))&255],k=k>>>8^r[(k^(128|K>>2&63))&255],k=k>>>8^r[(k^(128|q>>6&15|(K&3)<<4))&255],k=k>>>8^r[(k^(128|q&63))&255]):(k=k>>>8^r[(k^(224|K>>12&15))&255],k=k>>>8^r[(k^(128|K>>6&63))&255],k=k>>>8^r[(k^(128|K&63))&255]);return~k}t.table=r,t.bstr=F,t.buf=S,t.str=U})})(Ho)),Ho}var Mx=Nx();const Rx=Bx(Mx);/*! noble-secp256k1 - MIT License (c) 2019 Paul Miller (paulmillr.com) */const q_={p:0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2fn,n:0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n,h:1n,a:0n,b:7n,Gx:0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798n,Gy:0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8n},{p:Nn,n:vr,Gx:Fx,Gy:Ux,b:H_}=q_,Mt=32,di=64,G_={publicKey:Mt+1,publicKeyUncompressed:di+1,signature:di},zx=(...e)=>{"captureStackTrace"in Error&&typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(...e)},ve=(e="")=>{const t=new Error(e);throw zx(t,ve),t},Lx=e=>typeof e=="bigint",Ox=e=>typeof e=="string",Dx=e=>e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array",Zn=(e,t,n="")=>{const r=Dx(e),i=e?.length,s=t!==void 0;if(!r||s&&i!==t){const o=n&&`"${n}" `,a=s?` of length ${t}`:"",c=r?`length=${i}`:`type=${typeof e}`;ve(o+"expected Uint8Array"+a+", got "+c)}return e},gn=e=>new Uint8Array(e),W_=(e,t)=>e.toString(16).padStart(t,"0"),V_=e=>Array.from(Zn(e)).map(t=>W_(t,2)).join(""),Ut={_0:48,_9:57,A:65,F:70,a:97,f:102},Sd=e=>{if(e>=Ut._0&&e<=Ut._9)return e-Ut._0;if(e>=Ut.A&&e<=Ut.F)return e-(Ut.A-10);if(e>=Ut.a&&e<=Ut.f)return e-(Ut.a-10)},Y_=e=>{const t="hex invalid";if(!Ox(e))return ve(t);const n=e.length,r=n/2;if(n%2)return ve(t);const i=gn(r);for(let s=0,o=0;s<r;s++,o+=2){const a=Sd(e.charCodeAt(o)),c=Sd(e.charCodeAt(o+1));if(a===void 0||c===void 0)return ve(t);i[s]=a*16+c}return i},Z_=()=>globalThis?.crypto,Ed=()=>Z_()?.subtle??ve("crypto.subtle must be defined, consider polyfill"),xr=(...e)=>{const t=gn(e.reduce((r,i)=>r+Zn(i).length,0));let n=0;return e.forEach(r=>{t.set(r,n),n+=r.length}),t},jx=(e=Mt)=>Z_().getRandomValues(gn(e)),fi=BigInt,Ii=(e,t,n,r="bad number: out of range")=>Lx(e)&&t<=e&&e<n?e:ve(r),Z=(e,t=Nn)=>{const n=e%t;return n>=0n?n:t+n},qr=e=>Z(e,vr),X_=(e,t)=>{(e===0n||t<=0n)&&ve("no inverse n="+e+" mod="+t);let n=Z(e,t),r=t,i=0n,s=1n;for(;n!==0n;){const o=r/n,a=r%n,c=i-s*o;r=n,n=a,i=s,s=c}return r===1n?Z(i,t):ve("no inverse")},Kx=e=>{const t=su[e];return typeof t!="function"&&ve("hashes."+e+" not set"),t},Go=e=>e instanceof ot?e:ve("Point expected"),J_=e=>Z(Z(e*e)*e+H_),Id=e=>Ii(e,0n,Nn),Qi=e=>Ii(e,1n,Nn),Ra=e=>Ii(e,1n,vr),Fa=e=>(e&1n)===0n,ko=e=>Uint8Array.of(e),qx=e=>ko(Fa(e)?2:3),Hx=e=>{const t=J_(Qi(e));let n=1n;for(let r=t,i=(Nn+1n)/4n;i>0n;i>>=1n)i&1n&&(n=n*r%Nn),r=r*r%Nn;return Z(n*n)===t?n:ve("sqrt invalid")};class ot{static BASE;static ZERO;X;Y;Z;constructor(t,n,r){this.X=Id(t),this.Y=Qi(n),this.Z=Id(r),Object.freeze(this)}static CURVE(){return q_}static fromAffine(t){const{x:n,y:r}=t;return n===0n&&r===0n?An:new ot(n,r,1n)}static fromBytes(t){Zn(t);const{publicKey:n,publicKeyUncompressed:r}=G_;let i;const s=t.length,o=t[0],a=t.subarray(1),c=Os(a,0,Mt);if(s===n&&(o===2||o===3)){let u=Hx(c);const d=Fa(u);Fa(fi(o))!==d&&(u=Z(-u)),i=new ot(c,u,1n)}return s===r&&o===4&&(i=new ot(c,Os(a,Mt,di),1n)),i?i.assertValidity():ve("bad point: not on curve")}static fromHex(t){return ot.fromBytes(Y_(t))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}equals(t){const{X:n,Y:r,Z:i}=this,{X:s,Y:o,Z:a}=Go(t),c=Z(n*a),u=Z(s*i),d=Z(r*a),l=Z(o*i);return c===u&&d===l}is0(){return this.equals(An)}negate(){return new ot(this.X,Z(-this.Y),this.Z)}double(){return this.add(this)}add(t){const{X:n,Y:r,Z:i}=this,{X:s,Y:o,Z:a}=Go(t),c=0n,u=H_;let d=0n,l=0n,f=0n;const _=Z(u*3n);let p=Z(n*s),m=Z(r*o),w=Z(i*a),g=Z(n+r),v=Z(s+o);g=Z(g*v),v=Z(p+m),g=Z(g-v),v=Z(n+i);let x=Z(s+a);return v=Z(v*x),x=Z(p+w),v=Z(v-x),x=Z(r+i),d=Z(o+a),x=Z(x*d),d=Z(m+w),x=Z(x-d),f=Z(c*v),d=Z(_*w),f=Z(d+f),d=Z(m-f),f=Z(m+f),l=Z(d*f),m=Z(p+p),m=Z(m+p),w=Z(c*w),v=Z(_*v),m=Z(m+w),w=Z(p-w),w=Z(c*w),v=Z(v+w),p=Z(m*v),l=Z(l+p),p=Z(x*v),d=Z(g*d),d=Z(d-p),p=Z(g*m),f=Z(x*f),f=Z(f+p),new ot(d,l,f)}subtract(t){return this.add(Go(t).negate())}multiply(t,n=!0){if(!n&&t===0n)return An;if(Ra(t),t===1n)return this;if(this.equals(jn))return d$(t).p;let r=An,i=jn;for(let s=this;t>0n;s=s.double(),t>>=1n)t&1n?r=r.add(s):n&&(i=i.add(s));return r}multiplyUnsafe(t){return this.multiply(t,!1)}toAffine(){const{X:t,Y:n,Z:r}=this;if(this.equals(An))return{x:0n,y:0n};if(r===1n)return{x:t,y:n};const i=X_(r,Nn);return Z(r*i)!==1n&&ve("inverse invalid"),{x:Z(t*i),y:Z(n*i)}}assertValidity(){const{x:t,y:n}=this.toAffine();return Qi(t),Qi(n),Z(n*n)===J_(t)?this:ve("bad point: not on curve")}toBytes(t=!0){const{x:n,y:r}=this.assertValidity().toAffine(),i=li(n);return t?xr(qx(r),i):xr(ko(4),i,li(r))}toHex(t){return V_(this.toBytes(t))}}const jn=new ot(Fx,Ux,1n),An=new ot(0n,1n,0n);ot.BASE=jn;ot.ZERO=An;const iu=e=>fi("0x"+(V_(e)||"0")),Os=(e,t,n)=>iu(e.subarray(t,n)),Gx=2n**256n,li=e=>Y_(W_(Ii(e,0n,Gx),di)),Q_=e=>{const t=iu(Zn(e,Mt,"secret key"));return Ii(t,1n,vr,"invalid secret key: outside of range")},eh=e=>e>vr>>1n,Wx=(e,t=!0)=>jn.multiply(Q_(e)).toBytes(t),Vx=e=>{[0,1,2,3].includes(e)||ve("recovery id must be valid and present")},Yx=e=>{e!=null&&!Td.includes(e)&&ve(`Signature format must be one of: ${Td.join(", ")}`),e===nh&&ve('Signature format "der" is not supported: switch to noble-curves')},Zx=(e,t=$r)=>{Yx(t);const n=G_.signature,r=n+1;let i=`Signature format "${t}" expects Uint8Array with length `;t===$r&&e.length!==n&&ve(i+n),t===js&&e.length!==r&&ve(i+r)};class Ds{r;s;recovery;constructor(t,n,r){this.r=Ra(t),this.s=Ra(n),r!=null&&(this.recovery=r),Object.freeze(this)}static fromBytes(t,n=$r){Zx(t,n);let r;n===js&&(r=t[0],t=t.subarray(1));const i=Os(t,0,Mt),s=Os(t,Mt,di);return new Ds(i,s,r)}addRecoveryBit(t){return new Ds(this.r,this.s,t)}hasHighS(){return eh(this.s)}toBytes(t=$r){const{r:n,s:r,recovery:i}=this,s=xr(li(n),li(r));return t===js?(Vx(i),xr(Uint8Array.of(i),s)):s}}const th=e=>{const t=e.length*8-256;t>1024&&ve("msg invalid");const n=iu(e);return t>0?n>>fi(t):n},Xx=e=>qr(th(Zn(e))),$r="compact",js="recovered",nh="der",Td=[$r,js,nh],Bd={lowS:!0,prehash:!0,format:$r,extraEntropy:!1},Nd="SHA-256",su={hmacSha256Async:async(e,t)=>{const n=Ed(),r="HMAC",i=await n.importKey("raw",e,{name:r,hash:{name:Nd}},!1,["sign"]);return gn(await n.sign(r,i,t))},hmacSha256:void 0,sha256Async:async e=>gn(await Ed().digest(Nd,e)),sha256:void 0},Jx=(e,t,n)=>(Zn(e,void 0,"message"),t.prehash?n?su.sha256Async(e):Kx("sha256")(e):e),Qx=gn(0),e$=ko(0),t$=ko(1),n$=1e3,r$="drbg: tried max amount of iterations",i$=async(e,t)=>{let n=gn(Mt),r=gn(Mt),i=0;const s=()=>{n.fill(1),r.fill(0)},o=(...d)=>su.hmacSha256Async(r,xr(n,...d)),a=async(d=Qx)=>{r=await o(e$,d),n=await o(),d.length!==0&&(r=await o(t$,d),n=await o())},c=async()=>(i++>=n$&&ve(r$),n=await o(),n);s(),await a(e);let u;for(;!(u=t(await c()));)await a();return s(),u},s$=(e,t,n,r)=>{let{lowS:i,extraEntropy:s}=n;const o=li,a=Xx(e),c=o(a),u=Q_(t),d=[o(u),c];if(s!=null&&s!==!1){const p=s===!0?jx(Mt):s;d.push(Zn(p,void 0,"extraEntropy"))}const l=xr(...d),f=a;return r(l,p=>{const m=th(p);if(!(1n<=m&&m<vr))return;const w=X_(m,vr),g=jn.multiply(m).toAffine(),v=qr(g.x);if(v===0n)return;const x=qr(w*qr(f+v*u));if(x===0n)return;let C=(g.x===v?0:2)|Number(g.y&1n),F=x;return i&&eh(x)&&(F=qr(-x),C^=1),new Ds(v,F,C).toBytes(n.format)})},o$=e=>{const t={};return Object.keys(Bd).forEach(n=>{t[n]=e[n]??Bd[n]}),t},a$=async(e,t,n={})=>(n=o$(n),e=await Jx(e,n,!0),s$(e,t,n,i$)),Ks=8,c$=256,rh=Math.ceil(c$/Ks)+1,Ua=2**(Ks-1),u$=()=>{const e=[];let t=jn,n=t;for(let r=0;r<rh;r++){n=t,e.push(n);for(let i=1;i<Ua;i++)n=n.add(t),e.push(n);t=n.double()}return e};let Md;const Rd=(e,t)=>{const n=t.negate();return e?n:t},d$=e=>{const t=Md||(Md=u$());let n=An,r=jn;const i=2**Ks,s=i,o=fi(i-1),a=fi(Ks);for(let c=0;c<rh;c++){let u=Number(e&o);e>>=a,u>Ua&&(u-=s,e+=1n);const d=c*Ua,l=d,f=d+Math.abs(u)-1,_=c%2!==0,p=u<0;u===0?r=r.add(Rd(_,t[l])):n=n.add(Rd(p,t[f]))}return e!==0n&&ve("invalid wnaf"),{p:n,f:r}};mf("anomapay-salt");mf("anomapay-storage");const ih=e=>{const t=Rx.buf(e)>>>0,n=new Uint8Array(4);return new DataView(n.buffer).setUint32(0,t),n},f$=(e,t)=>{if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0},l$=e=>{const t=new Uint8Array([...e.authorityPublicKey,...e.discoveryPublicKey,...e.encryptionPublicKey,...e.nullifierKeyCommitment]),n=ih(t),r=new Uint8Array([...t,...n]);return K_.encode(r)},sh=e=>{if(!e||e.trim()==="")throw new Error("Pay address cannot be empty");const t=K_.decode(e),n=135;if(t.length!==n)throw new Error(`Invalid Pay Address: expected ${n} bytes, got ${t.length}`);let r=0;const i=l=>t.slice(r,r+=l),s=i(33),o=i(33),a=i(33),c=i(32),u=i(4),d={authorityPublicKey:s,discoveryPublicKey:o,encryptionPublicKey:a,nullifierKeyCommitment:c};if(!f$(u,ih(new Uint8Array([...d.authorityPublicKey,...d.discoveryPublicKey,...d.encryptionPublicKey,...d.nullifierKeyCommitment]))))throw new Error("Invalid Pay Address: integrity check failed");return d};function oh(e){try{return sh(e),!0}catch{return!1}}const ou=e=>({authorityPublicKey:e.authorityKeyPair.publicKey,nullifierKeyCommitment:e.nullifierKeyPair.cnk,discoveryPublicKey:e.discoveryKeyPair.publicKey,encryptionPublicKey:e.encryptionKeyPair.publicKey}),_$=e=>l$(ou(e)),ah={Authority:"ANOMA_AUTHORITY_KEY",Nullifier:"ANOMA_NULLIFIER_KEY",Encryption:"ANOMA_STATIC_ENCRYPTION_KEY",Discovery:"ANOMA_STATIC_DISCOVERY_KEY",Storage:"ANOMA_STATIC_STORAGE_KEY"};var ch=class{keys;static keysName={privateKey:"privateKey",publicKey:"publicKey"};get keysName(){return this.constructor.keysName}static derivePublicKey(e){throw Error("Not implemented")}static create(e,t){throw new Error("Not implemented")}static generatePrivateKey(e,t){return oo(Yn,e??P_(),yt(e&&t?ah[t]:""))}constructor(e,t){this.keys={privateKey:e,publicKey:t}}},Wo=class uh extends ch{get privateKey(){return this.keys.privateKey}get publicKey(){return this.keys.publicKey}async sign(t){return a$(yt(t),this.privateKey)}static derivePublicKey(t){return Wx(t,!0)}static create(t,n){const r=this.generatePrivateKey(t,n);return new uh(r,this.derivePublicKey(r))}},h$=class dh extends ch{get nk(){return this.keys.privateKey}get cnk(){return this.keys.publicKey}static keysName={privateKey:"nk",publicKey:"cnk"};static derivePublicKey(t){return Yn(t)}static create(t){const n=this.generatePrivateKey(t,"Nullifier");return new dh(n,this.derivePublicKey(n))}};const m$=e=>oo(Yn,e??P_(),e?yt(ah.Storage):yt("")),b$=e=>({authorityKeyPair:Wo.create(e,"Authority"),nullifierKeyPair:h$.create(e),encryptionKeyPair:Wo.create(e,"Encryption"),discoveryKeyPair:Wo.create(e,"Discovery"),storageKey:m$(e)}),p$=(e,t)=>b$(j_(Yn,e,t,"",32));var fh=class extends Error{constructor(e,t){super(`Insufficient resources: required ${e}, available ${t}`)}};function Hr(e,t){return t?t.filter(n=>vt(n.erc20TokenAddress,e)):[]}function Fd(e,t){if(t<=0n)return[];if(e.length===0)return;const n=[...e].sort((a,c)=>a.quantity<c.quantity?1:a.quantity>c.quantity?-1:0),r=n.length;let i=0n,s=0;for(let a=0;a<r&&(i+=n[a].quantity,s++,!(i>=t));a++);if(i<t)return;const o=Math.min(s+1,r);for(let a=1;a<=o;a++){const c=y$(n,t,a);if(c)return c}return n.slice(0,s)}function y$(e,t,n){const r=e.length;if(n>r)return;const i=new Array(r+1);i[r]=0n;for(let a=r-1;a>=0;a--)i[a]=i[a+1]+e[a].quantity;const s=[];function o(a,c,u){if(c===0)return u===0n;const d=r-c;for(let l=a;l<=d;l++){const{quantity:f}=e[l];if(i[l]<u)return!1;if(!(f>u)){if(s.push(e[l]),o(l+1,c-1,u-f))return!0;s.pop()}}return!1}return o(0,n,t)?[...s]:void 0}const g$=e=>`${e.network}:${e.symbol.toLowerCase()}`;function w$(e,t){const n=pn(e);return z_.fromEncrypted(n,t)}const k$=(e,t)=>{try{return w$(t.payload,e)}catch{return!1}},v$=async(e,t)=>t.flatMap(n=>{const r=k$(e,n);return r?{resource:r.resource(),encoded:r.resource().encode(),forwarder:r.forwarder(),erc20TokenAddress:r.erc20TokenAddress(),transactionHash:n.transactionHash,transactionTimestamp:n.transactionTimestamp,chainId:n.chainId}:[]}),x$=e=>e.filter(t=>!t.encoded.isEphemeral),$$=(e,t)=>e.flatMap(n=>{const{resource:r,encoded:i}=n;try{const s=$_(r.nullifier(t).toHex());return{...n,nullifierHex:s}}catch{return console.warn("Couldn't compute nullifier for resource "+i.nonce),[]}}),P$="0xbc12323668c37c3d381ca798f11116f35fb1639d12239b29da7810df3985e7ad",A$=gr(pn(P$)),C$=e=>e.logicRef===A$,S$=(e,t)=>e.quantity<t.quantity?1:e.quantity>t.quantity?-1:0,E$=(e,t)=>{const n=e.filter(C$).sort(S$).slice(0,10),r=n.reduce((o,a)=>o+a.quantity,0n);if(r>=t)return Fd(n,t);const i=new Set(n),s=Fd(e.filter(o=>!i.has(o)),t-r);return s&&[...n,...s]},I$=(e,t)=>{if(e.length===0)throw new Error("No resources provided!");if(t===0n)throw new Error("Must specify a quantity greater than 0");const n=E$(e,t);if(!n)throw new fh(t,e.reduce((i,s)=>i+s.quantity,0n));const r=n.reduce((i,s)=>i+s.quantity,0n)-t;return n.map((i,s)=>({resource:i,targetAmount:s===n.length-1?i.quantity-r:i.quantity}))},T$=[{type:"tuple[]",components:[{name:"to",type:"address"},{name:"value",type:"uint256"},{name:"data",type:"bytes"}]}];function B$(e){return Rn(T$,[e.map(({to:t,value:n,data:r})=>({to:t,value:n,data:r}))])}function N$(e){return wo(pn(e))}function M$(e){return wo(pn(B$(e)))}function R$(e){return e.map(({to:t,value:n,data:r})=>({to:t,value:n,data:gr(pn(r))}))}function F$(e){const{logicVerifyingKey:t,forwarderAddress:n,calls:r}=e,i=e.nullifierKey??yn.zero(),s=e.nonce??St.fromBytes(tu());return En.create(St.fromHex(t),N$(n),0n,M$(r),!0,s,i.commit())}var lh=class{chain;transferBuilder;senderPublicKeys;senderNullifierKey;receivers=[];constructor(e,t,n,r){this.senderPublicKeys=t,this.senderNullifierKey=n,this.transferBuilder=e,this.chain=r}addReceiver(e){return this.receivers.push(e),this}groupPayableAmountsByToken(){const e=new Map;for(const{token:t,quantity:n}of this.receivers){const r=g$(t),i=e.get(r);i?i.quantity+=n:e.set(r,{quantity:n,token:t})}return e}selectResources(e){const t=new Map,n=this.groupPayableAmountsByToken();for(const[r,{quantity:i,token:s}]of n){const o=I$(Hr(s.address,e),i);t.set(r,{token:s,resourceWithAmount:o})}for(const[r,{resourceWithAmount:i}]of t)if(i.length===0)throw new Error("Not enough resources for token: "+r);return t}checkForRemainders(e){const t=[];for(const[,{token:n,resourceWithAmount:r}]of e){const i=r.at(-1);if(!i)continue;const s=i.resource.quantity-i.targetAmount;s>0n&&t.push({type:"AnomaAddress",userPublicKeys:this.senderPublicKeys,quantity:s,token:n})}return t}getConsumeIntents(e){const t=[];for(const[,n]of e){const{token:r,resourceWithAmount:i}=n,s=i.map(({resource:o})=>({type:"AnomaAddress",userPublicKeys:this.senderPublicKeys,resource:En.decode(o),nullifierKey:new yn(this.senderNullifierKey),token:r}));t.push(...s)}return t}getCreateIntents(e){return e.map(t=>{if(!t.token)throw new Error("Consumed resource is missing token information");const n={forwarderAddress:this.chain.forwarderAddress,token:t.token.address,quantity:t.quantity};if(t.type==="EvmAddress")return{resource:this.transferBuilder.client.createBurnResource({...n,nullifierKey:new yn(this.senderNullifierKey),receiverAddress:t.address}),receiver:t};if(t.type==="AnomaAddress")return{resource:this.transferBuilder.client.createTransferResource({...n,receiverPublicKeys:t.userPublicKeys}),receiver:t};throw new Error("Unknown receiver type")})}build(e){const t=this.selectResources(e),n=this.checkForRemainders(t),r=this.getConsumeIntents(t),i=this.getCreateIntents([...this.receivers,...n]);return{intents:[...r.map(s=>({consume:s})),...i.map(s=>({create:s}))]}}};const U$="TokenTransferAuthorization";function Vo(e,t){const n=pn(e),r=pn(t);return wo(new Uint8Array([...n,...r]))}function Ud(e,t){return wo(new Uint8Array([...e.toBytes(),...pn(t)]))}function zd(e){const t=$_(e).padEnd(64,"0");return St.fromHex(t)}function z$(e,t){const n=F_.fromBytes(t),r=new nu(e);return n.authorize(U$,r)}const Ur=e=>new Yr(e).toBase64();var _h=class{intents;nullifiers;authorizationSignature;constructor(e){this.nullifiers=e.intents.flatMap(n=>"consume"in n?[n.consume.resource.nullifier(n.consume.nullifierKey)]:[]);let t=0;this.intents=e.intents.map(n=>{if("consume"in n)return n;const r=N_(t++,this.nullifiers);return{create:{...n.create,resource:n.create.resource.withNonce(r)}}})}tags(){let e=0;return this.intents.map(t=>"consume"in t?this.nullifiers[e++]:t.create.resource.commitment())}withAuthorization(e){return this.authorizationSignature=z$(this.tags(),e),this}getWitnessForConsumedResource(e){if(e.type==="AnomaAddress")return{TokenTransferPersistent:{senderAuthorizationSignature:this.authorizationSignature?gr(this.authorizationSignature.toBytes()):"",senderAuthorizationVerifyingKey:Ur(e.userPublicKeys.authorityPublicKey),senderEncryptionPublicKey:Ur(e.userPublicKeys.encryptionPublicKey)}};if(e.type==="EvmAddress"){if(!e.token)throw new Error("Token information is required for EVM address consuming resources");return{TokenTransferEphemeralWrap:{permit2Data:e.permit2Data,senderWalletAddress:e.address,tokenContractAddress:e.token.address}}}if(e.type==="GenericCall")return{GenericCallEphemeral:{forwarderAddress:e.forwarderAddress,calls:R$(e.calls)}};throw new Error("Unknown ConsumeIntent type")}getWitnessForCreatedResource(e){if(!e.receiver.token)throw new Error("Token information is required for created resources");if(e.receiver.type==="AnomaAddress")return{TokenTransferPersistent:{receiverDiscoveryPublicKey:Ur(e.receiver.userPublicKeys.discoveryPublicKey),receiverEncryptionPublicKey:Ur(e.receiver.userPublicKeys.encryptionPublicKey),receiverAuthorizationVerifyingKey:Ur(e.receiver.userPublicKeys.authorityPublicKey),tokenContractAddress:e.receiver.token.address}};if(e.receiver.type==="EvmAddress")return{TokenTransferEphemeralUnwrap:{tokenContractAddress:e.receiver.token.address,receiverWalletAddress:e.receiver.address}};throw new Error("Unknown CreateIntent type")}getConsumedResourcePayload(e){return{resource:e.resource.encode(),nullifierKey:e.nullifierKey.toBase64(),witnessData:this.getWitnessForConsumedResource(e)}}getCreatedResourcesPayload(e){return{resource:e.resource.encode(),witnessData:this.getWitnessForCreatedResource(e)}}build(){return{resources:this.intents.map(e=>"consume"in e?{consumed:this.getConsumedResourcePayload(e.consume)}:{created:this.getCreatedResourcesPayload(e.create)})}}};function L$(e){const t=new Uint8Array(65);return t[64]=27,{deadline:Math.floor(Date.now()/1e3)+e,nonce:gr(tu()),signature:gr(t)}}var O$=class{transferBuilder;senderKeyring;chain;constructor(e,t,n){this.transferBuilder=e,this.senderKeyring=t,this.chain=n}resolve(e,t=60){const n=ou(this.senderKeyring),r=this.senderKeyring.nullifierKeyPair.nk,i=new lh(this.transferBuilder,n,r,this.chain);i.addReceiver({type:"EvmAddress",address:this.chain.genericCallForwarderAddress,quantity:e.swapAmount,token:e.tokenA}),e.fee>0n&&i.addReceiver({type:"AnomaAddress",userPublicKeys:this.chain.feePublicKeys,quantity:e.fee,token:e.tokenA});const s=i.build(e.senderResources),o=F$({logicVerifyingKey:this.chain.genericCallLogicVerifyingKey,forwarderAddress:this.chain.genericCallForwarderAddress,calls:e.calls}),a={type:"GenericCall",forwarderAddress:this.chain.genericCallForwarderAddress,calls:e.calls,resource:o,nullifierKey:yn.zero()},{consumedResource:c,createdResource:u}=this.transferBuilder.client.createMintResources({userAddress:this.chain.genericCallForwarderAddress,forwarderAddress:this.chain.forwarderAddress,token:e.tokenB.address,quantity:e.minBuyAmount,keyring:this.senderKeyring}),d={type:"EvmAddress",address:this.chain.genericCallForwarderAddress,permit2Data:L$(t),resource:c,nullifierKey:new yn(r),token:e.tokenB},l={resource:u,receiver:{type:"AnomaAddress",userPublicKeys:n,quantity:e.minBuyAmount,token:e.tokenB}};return{intents:[...s.intents,{consume:a},{consume:d},{create:l}]}}};const hh=32,D$=hh*2;var j$=class{digest;constructor(e){if(e)kd(mk(e,hh),`Invalid hex length for ${this.constructor.name}, expected ${D$}, received ${e.length}`),kd(bk(e),`Invalid hexadecimal string for ${this.constructor.name}, received ${e}`),this.digest=e;else throw new Error(`Instantiate this class using \`await ${this.constructor.name}.init()\``)}};async function K$(e,t,n){return D_().then(()=>new e(t))}var q$=class mh extends j${static async init(t,n){return K$(mh,t)}createTransferResource({forwarderAddress:t,quantity:n,receiverPublicKeys:r,token:i}){const s=St.fromHex(this.digest),o=Vo(t,i),a=Ud(new Ba(r.authorityPublicKey),wd(r.encryptionPublicKey));return En.create(s,o,n,a,!1,St.zero(),new U_(r.nullifierKeyCommitment))}createBurnResource({forwarderAddress:t,nullifierKey:n,quantity:r,receiverAddress:i,token:s}){const o=St.fromHex(this.digest),a=Vo(t,s),c=zd(i);return En.create(o,a,r,c,!0,St.zero(),n.commit())}createMintResources(t){const{userAddress:n,forwarderAddress:r,token:i,quantity:s,keyring:o}=t,a=new yn(o.nullifierKeyPair.nk),c=a.commit(),u=St.fromHex(this.digest),d=Vo(r,i),l=En.create(u,d,BigInt(s),zd(n),!0,St.fromBytes(tu()),c),f=l.nullifier(a);if(!f)throw"mint: consumed resource nullifier is undefined";const _=En.create(u,d,BigInt(s),Ud(new Ba(o.authorityKeyPair.publicKey),wd(o.encryptionKeyPair.publicKey)),!1,N_(0,[f]),c);return{actionTree:new nu([f,_.commitment()]),createdResource:_,consumedResource:l}}},au=class bh{client;constructor(t){this.client=t}static async init(t,n){return new bh(await q$.init(t,n?new Uint8Array(n):void 0))}buildMintParameters(t,n,r,i,s){const{createdResource:o,consumedResource:a}=t;return{resources:[{consumed:{resource:a.encode(),nullifierKey:gr(s.nullifierKeyPair.nk),witnessData:{TokenTransferEphemeralWrap:{permit2Data:n,senderWalletAddress:r,tokenContractAddress:i}}}},{created:{resource:o.encode(),witnessData:{TokenTransferPersistent:{receiverDiscoveryPublicKey:new Yr(s.discoveryKeyPair.publicKey).toBase64(),receiverEncryptionPublicKey:new Yr(s.encryptionKeyPair.publicKey).toBase64(),receiverAuthorizationVerifyingKey:new Yr(s.authorityKeyPair.publicKey).toBase64(),tokenContractAddress:i}}}}]}}};const H$="0x000000000022D473030F116dDEE9F6B43aC78BA3",Ld=[{type:"function",name:"approve",stateMutability:"nonpayable",inputs:[{name:"spender",type:"address"},{name:"amount",type:"uint256"}],outputs:[{type:"bool"}]}];function G$({tokenA:e,tokenB:t,sellAmount:n,minBuyAmount:r,txData:i,destinationAddress:s,txAmount:o,approvalTarget:a}){return[{to:e,value:0n,data:ze({abi:Ld,functionName:"approve",args:[a??s,n]})},{to:s,value:BigInt(o||"0"),data:i},{to:t,value:0n,data:ze({abi:Ld,functionName:"approve",args:[H$,r]})}]}const W$={otherLang:"한국어",back:"Back",close:"Close",done:"Done",later:"Later",retry:"Try again",copy:"Copy",copied:"Copied",copyByHand:"Copy this text by hand:",buy:"Buy",sell:"Sell",add:"Add",send:"Send",all:"All",cash:"Cash",practice:"Practice",about:"about",today:"today",loading:"Loading",unofficial:"Independent and open source, with no fee of its own. Not made by Anoma, AnomaPay or Binance. For adults (18+).",paper:{cap:"BNB Chain public record",anyone:"anyone can read",paid:"Paid",got:"Got",sentBy:"Sent by",trader:"Trader",address:"Address",amount:"Amount",from:"From",to:"To",hidden:"hidden"},welcome:{head:"Everyone sees the trade.<br>No one sees you.",sub:"Ordinary bots leave your wallet address on every trade, so others follow and copy you. This one does not.",open:"Open an account",tryIt:"Try it with pretend money",haveWords:"I already have 24 words",blockedSub:"Real money does not work from here. Pretend money does: the same screens, the real prices.",anyway:"Open an account anyway"},created:{head:"Your account is open",headBack:"Your account is back",one:"Account opened",oneSub:"No name, no email, no waiting.",kept:{secure:"The key is in this phone’s secure storage.",device:"The key is in Telegram’s storage on this device.",browser:"The key is in this browser and nowhere else."},two:"Write down your 24 words",twoSub:"The only way back if this phone is lost.",three:"Put in a little USDT",threeSub:"One dollar is enough to see how it works.",botSees:"The bot gets see-only keys. It can read your balance and warn you in time, but it can never move money.",onlyYou:"Nobody else has this key. If it is lost, only the 24 words bring the money back.",words:"See my 24 words",addMoney:"Add money",home:"Open my account"},known:{head:"You already have an account",sub:"The bot is watching an account of yours, but its key is not on this phone. That happens with a new phone, or after the app was installed again.",botHead:"The bot is watching another account",botSub:"If there is money in the other account, bring it back with its 24 words. If you switch to the account on this phone, the bot stops watching the other one. Its money stays where it is, and only its 24 words can move it.",theirs:"Account the bot watches",mine:"Account on this phone",restore:"Bring it back with 24 words",fresh:"Open a new account",use:"Use the account on this phone",freshNote:"With a new account, the bot stops watching the old one. Money in the old one can only be moved with its 24 words."},backup:{head:"Your 24 words",sub:"Whoever has these words has your money. Write them on paper. No photo, no message.",show:"Show the words",wrote:"I wrote them down",ask:e=>`Which word is number ${e}?`,askSub:"Look at your paper.",of:(e,t)=>`${e} of ${t}`,wrong:e=>`That is not word ${e}. Check your paper.`,again:"See the words again",skip:"Skip this check",okHead:"Your words are right",okSub:"Keep the paper where only you will find it. If this phone is gone, these words bring everything back."},restore:{head:"Bring back an account",sub:"Type your 24 words in order, with a space between them.",placeholder:"word word word …",count:e=>`${e} of 24 words`,bad:"These words do not belong together. Check that there are 24, and check the spelling and the order.",wipe:"This phone already holds an account. Bringing back another one wipes its key. If there is money in it, write down its 24 words first.",seeWords:"See the words of the present account",go:"Bring it back"},home:{mine:"You see",others:"Others see",profit:(e,t)=>`${e} (${t}) since you bought`,empty:"Nothing in here yet",emptySub:"Put in a little USDT, and then buy your first coin.",have:"What you have",latest:"Latest",seeAll:"See all",unpriced:"Some coins have no price right now. They are left out of the total.",settling:"Your last trade is still being written down. This catches up by itself.",syncing:"AnomaPay is still collecting your records. That takes about 20 seconds.",words:"Write down your 24 words",wordsSub:"Without them, a lost phone is lost money.",waiting:e=>`${e} USDT has arrived`,waitingSub:"One more tap moves it into your hidden account.",pretend:"Pretend money, real prices",more:"+100 USDT",leave:"Leave",blocked:"AnomaPay does not open where you are",blockedSub:"Your money is safe and still yours. You can try everything with pretend money here.",noData:"Could not read your balance",busy:(e,t)=>`${e} · ${t} s so far`},coin:{price:"Price now",day:"Last 24 hours",have:"You have",worth:"Worth",paid:"You paid",result:"Result",more:"Buy more",sellIt:"Sell",noPrice:"no price right now"},eye:{caption:"Your balance. Nobody else can read it.",here:"This account",ordinary:"An ordinary bot",ordinaryCaption:"With an ordinary bot, anyone could read this.",address:"Your address",balance:"Balance",coins:"Coins",trades:"Trades",tradesCount:e=>e===1?"1 trade":`${e} trades`,noCoins:"none",ordinaryNote:"An ordinary bot trades from one address. Whoever finds it sees your balance, your coins and every trade you ever made there.",hereNote:"Your balance, your coins and your name are nowhere on the chain. Not even how many coins you have.",example:"example address",find:"What a stranger can find",findNothing:"Nothing. No money has moved yet.",findPractice:"Practice never reaches the chain. With real money, a stranger could find this:",in:e=>`${e} put into AnomaPay`,out:e=>`${e} paid out`,maybe:"if an ordinary address was used",askTrade:"Could they put your deposit and your trade together?",askNow:"If you traded right now, could they put the two together?",levels:{easy:"Easily",possible:"With some luck",hard:"Hardly"},tips:["Wait a while after you add money.","Use round amounts such as 5, 10, 25 or 50.","Never send money back to the wallet it came from."],tipsHead:"To hide better",rule:"This is a rule of thumb, not a proof.",check:"Is my address in the record of my last trade?",checkDo:"Look it up",checkNote:"This asks a public node for that record, so the node learns which one you looked at.",checkNo:"We read the whole public record of your last trade and searched it for your deposit address. <b>It is not there.</b>",checkYes:"We read the public record of your last trade. <b>Your deposit address is in it.</b>",checkFail:"No public node answered. Please try again in a moment.",crowd:(e,t)=>`<b>${e}</b> hidden records are in AnomaPay on BNB Chain, <b>${t}</b> of them from the last 24 hours. The more there are, the harder it is to pick you out.`,more:"Who sees more than a stranger",helpers:{bot:["The bot’s server","Your balance and your orders, so that it can warn you in time. It cannot pay."],telegram:["Telegram","What you and the bot write to each other. It keeps chats with bots on its servers."],anomaPay:["AnomaPay","Each trade, because it makes the proof that hides you. It gets no name."]}},trade:{have:e=>`You have ${e}`,see:"See the price",pickBuy:"What would you like to buy?",pickSell:"What would you like to sell?",search:"Search",none:"Nothing found",memes:"Memecoins",stocks:"Stocks",coins:"Coins",notEnough:"More than you have",number:"Use a dot for decimals, for example 2.5",noCash:"You have no USDT to spend yet",noCoins:"You have no coins to sell yet"},review:{buy:(e,t)=>`Buy ${e}<br>with ${t}`,sell:e=>`Sell<br>${e}`,getting:"Getting AnomaPay’s price",gets:"You get at least",pays:"You pay",fee:"AnomaPay fee",takes:"Takes",minute:"about a minute",price:"Price",ago:(e,t)=>`${e} s ago · ${t}`,old:"checked again when you approve",seen:"What others will see",okBuy:"Approve and buy",okSell:"Approve and sell",no:"Not now",feeHigh:(e,t)=>`The fee is ${e} of this trade. From about ${t} on it is under 3%.`,worse:e=>`You get ${e} less than the chat showed. Approve only if that is fine for you.`,moved:"The price moved while you were looking. Check the new numbers and approve again.",checking:"Checking the price"},progress:{buying:e=>`Buying ${e}`,selling:e=>`Selling ${e}`,adding:"Moving your money in",sending:e=>`Sending ${e}`,clock:e=>`${e} s so far`,usual:e=>e>=45&&e<=75?"usually about a minute":`usually about ${e} s`,slow:"longer than usual",signing:"Signing on this phone",signed:"You approved on this phone",allow:"One-time permission",allowSub:"Only the first time: this lets AnomaPay take in USDT from your deposit address.",allowed:"One-time permission given",proof:"AnomaPay is making the proof",sub:{sending:"Handing it to AnomaPay.",pending:"AnomaPay has it. Waiting for its turn.",validating:"Checking the request.",proofGeneration:"The calculation that hides who did this. This is the slow part.",broadcast:"Almost there."},chain:"Put on BNB Chain",mine:"In your account",theirs:"With the person you paid",stay:"Please stay on this screen until AnomaPay has it. This takes a few seconds.",closeChat:"You can close this screen. The bot will tell you when it is done.",closeWeb:"You can leave this screen. It finishes by itself.",short:"Practice is shortened. A real trade takes about a minute."},receipt:{bought:(e,t)=>`You bought<br>${t} ${e}`,sold:(e,t)=>`You sold<br>${t} ${e}`,added:e=>`${e} USDT is in your hidden account`,sent:e=>`You sent<br>${e}`,fee:e=>`fee ${e}`,took:e=>`${e} s`,everyone:"What everyone else sees",here:"This trade",ordinary:"An ordinary bot",ordinaryNote:"An ordinary bot would have left your address here. One tap on it shows everything else you hold and trade.",hereNote:"It says what was traded, not who did it.",practice:"Practice: nothing went on the chain. A real trade would look exactly like this.",open:"Open the public record",openNote:"BscScan will see which record you open.",addedNote:"That this address put in this amount is in the open. What happens with the money from here on is not. Wait a while before you trade, and the two are harder to connect.",openNoteSent:"The amount and this address are in the open. Where the money came from is not.",hiddenSent:"Nobody else can see who paid whom, or how much.",toChat:"Back to the chat",buyFirst:"Buy something",toast:e=>`Done: ${e}`},pending:{head:"Waiting for the outcome",sub:"Your request is with AnomaPay, but it has not said yet how it ended.",warn:"Please do not do the same thing again now, or it may happen twice.",then:"Look at your balance in a few minutes. If it went through, the numbers will have changed. If not, they are as before.",home:"Go to my account",log:"Show the log"},failed:{head:"It did not go through",kept:"Nothing left your account.",log:"Show the log"},deposit:{head:"Add money",how:"Send USDT on <b>BNB Chain (BEP20)</b> to this address, from an exchange or any wallet.",only:"Only USDT on BNB Chain. This app cannot move anything else that is sent here.",copy:"Copy the address",nothing:"Nothing has arrived yet. This screen keeps looking.",arrived:e=>`${e} USDT has arrived`,still:"It is still at an ordinary address that everyone can see.",move:"Move it in",free:"none",moveNote:"That your address put this in stays in the open. What the money does from then on does not.",gas:e=>`Once, this address needs a very small amount of BNB for the network fee. Send at least <b>${e} BNB</b> to the same address.`,gasSent:"The bot has sent the small network fee for you. It arrives in a few seconds.",second:"Already using AnomaPay?",secondSub:"Send from the AnomaPay app to this account address, and the money arrives hidden in one step.",copyAccount:"Copy my account address",practice:"In practice you get pretend money instead. In a real account, this is where your deposit address would be.",more:"Get 100 pretend USDT"},out:{head:"Who gets it?",placeholder:"0x… or an AnomaPay address",paste:"Paste",next:"Next",bad:"This is neither a wallet address (0x…) nor an AnomaPay address.",own:"This is your own account address. Please enter another one.",open:"An ordinary address: the amount and this address will be in the open.",hidden:"An AnomaPay account: nobody else can see who paid whom, or how much.",notBack:"Do not use the wallet you paid in from. That would tie both ends together.",much:"How much?",check:"Check it",review:e=>`Send<br>${e}`,to:"To",account:"AnomaPay account",wallet:"ordinary address",gets:"They get",left:"Fee",final:"This cannot be undone.",go:"Send it",nothing:"There is nothing to send yet."},records:{head:"Records",empty:"Nothing has happened here yet.",in:"Came in",out:"Sent out",bought:e=>`Bought ${e}`,sold:e=>`Sold ${e}`,withFee:"with fee",fee:"AnomaPay fee",took:"Took",seconds:e=>`${e} s`,copyAll:"Copy all as text",mine:"Only you see this list. It is worked out on this phone from your own keys.",pay:"Paid",kindIn:"If it came from an ordinary address, that address is in the open.",kindOut:"If it went to an ordinary address, that address and the amount are in the open."},settings:{head:"Settings",language:"Language",words:"My 24 words",checked:"checked",unchecked:"not checked yet",limits:"My limits",perBuy:"Most per buy",perDay:"Most per day",fall:"Tell me when a coin falls",rise:"Tell me when a coin rises",none:"no limit",off:"off",limitsNote:"The bot refuses chat orders above your limits.",practice:"Practice with pretend money",practiceOn:"on",practiceOff:"off",start:"Start",stop:"Leave",accountHead:"My account",account:"My account address",accountSub:"For payments inside AnomaPay",address:"My deposit address",addressSub:"For USDT on BNB Chain",restore:"Bring back another account",log:"Log for troubleshooting",logSub:"No keys and no words are in it.",logEmpty:"Nothing yet.",open:"Open a real account",aboutHead:"About",source:"Source code"},order:{none:"This order is gone",noneSub:"Please order again in the chat.",old:"This order is too old",oldSub:"The price may have changed. Please order again in the chat.",noAccount:"No account on this phone",noAccountSub:"An order can only be approved on the phone that holds the account’s key.",refused:"This order was not made"},crash:"This could not be opened",trouble:{listed:e=>`AnomaPay does not list ${e} right now.`,failed:e=>`AnomaPay says the transaction failed${e?`: ${e}`:""}. Your money is where it was.`,depositShort:"There is not that much money at the deposit address.",noGas:"The deposit address has too little BNB for the network fee. Send a very small amount of BNB to the same address and try again.",noLiquidity:"Nobody takes the other side of this trade right now. Try a smaller amount or another coin.",noQuote:"No price came back just now. Please try again in a moment.",badAmount:"Please check the amount.",notEnough:(e,t)=>`Not enough ${e}. You have ${t}.`,feeShort:e=>`There is not enough left for AnomaPay’s fee of ${e}.`,nothingLeft:"After AnomaPay’s fee, nothing would be left. This amount is too small.",ownAddress:"This is your own account address. Please enter another one.",orderOutdated:(e,t,n)=>`Your account holds less ${e} (${t}) than this order asks for (${n}). Send “balance” in the chat and order again.`,orderOld:"This order is too old now. Please order again in the chat.",orderClosed:"This order was cancelled in the chat or is already done.",pending:"Your request is with AnomaPay, but how it ended is not known yet. Do not try again now, or it may happen twice. Look at your balance in a few minutes.",short:"There is not enough for this, including AnomaPay’s fee.",region:"AnomaPay does not open from the region you are in.",server:(e,t)=>`AnomaPay’s server did not accept the request (${e}). ${t}`,offline:"No connection. Please check your internet and try again.",number:"Please enter a plain number, for example 3 or 0.5.",practiceOver:"Practice is off. Turn it on again in the settings."}},V$={otherLang:"English",back:"뒤로",close:"닫기",done:"완료",later:"나중에",retry:"다시 하기",copy:"복사",copied:"복사했습니다",copyByHand:"아래 글을 직접 복사해 주세요.",buy:"사기",sell:"팔기",add:"입금",send:"보내기",all:"전부",cash:"현금",practice:"연습",about:"약",today:"오늘",loading:"불러오는 중",unofficial:"독립적으로 만든 공개 소스 앱이며 따로 받는 수수료가 없습니다. Anoma, AnomaPay, Binance가 만든 것이 아닙니다. 만 18세 이상만 쓸 수 있습니다.",paper:{cap:"BNB Chain 공개 기록",anyone:"누구나 봄",paid:"낸 것",got:"받은 것",sentBy:"보낸 곳",trader:"거래한 사람",address:"주소",amount:"금액",from:"보낸 주소",to:"받는 주소",hidden:"가려짐"},welcome:{head:"거래는 보여도,<br>당신은 안 보입니다",sub:"보통 봇은 거래마다 지갑 주소를 남깁니다. 그래서 남이 따라 삽니다. 여기서는 남지 않습니다.",open:"계좌 만들기",tryIt:"가짜 돈으로 해 보기",haveWords:"24개 단어가 있어요",blockedSub:"여기서는 진짜 돈으로 할 수 없습니다. 같은 화면과 진짜 가격으로, 돈만 가짜로 전부 해 볼 수 있습니다.",anyway:"그래도 계좌 만들기"},created:{head:"계좌가 생겼습니다",headBack:"계좌를 되찾았습니다",one:"계좌 만들기",oneSub:"이름도, 이메일도, 심사도 없습니다.",kept:{secure:"열쇠는 이 폰의 보안 저장소에 있습니다.",device:"열쇠는 이 기기의 텔레그램 저장소에 있습니다.",browser:"열쇠는 이 브라우저에만 있습니다."},two:"24개 단어 적어 두기",twoSub:"폰을 잃어버렸을 때 되찾는 유일한 방법입니다.",three:"USDT 조금 넣기",threeSub:"1달러면 충분히 해 볼 수 있습니다.",botSees:"봇이 받는 것은 보기 전용 열쇠입니다. 잔고를 보고 제때 알려 줄 수는 있어도, 돈은 절대 못 움직입니다.",onlyYou:"이 열쇠는 다른 누구에게도 없습니다. 잃어버리면 24개 단어로만 돈을 되찾을 수 있습니다.",words:"24개 단어 보기",addMoney:"입금하기",home:"내 계좌 열기"},known:{head:"이미 계좌가 있습니다",sub:"봇이 이미 내 계좌 하나를 보고 있는데, 그 열쇠가 이 폰에는 없습니다. 폰을 바꿨거나 앱을 다시 설치하면 이렇게 됩니다.",botHead:"봇이 다른 계좌를 보고 있습니다",botSub:"다른 계좌에 돈이 있다면 그 계좌의 24개 단어로 되찾으세요. 이 폰의 계좌로 바꾸면 봇은 다른 계좌를 더 보지 않습니다. 그 돈은 그대로 있고, 그 계좌의 24개 단어로만 움직일 수 있습니다.",theirs:"봇이 보는 계좌",mine:"이 폰의 계좌",restore:"24개 단어로 되찾기",fresh:"새 계좌 만들기",use:"이 폰의 계좌로 바꾸기",freshNote:"새 계좌를 만들면 봇은 전 계좌를 더 보지 않습니다. 전 계좌의 돈은 그 계좌의 24개 단어로만 움직일 수 있습니다."},backup:{head:"내 24개 단어",sub:"이 단어를 가진 사람이 돈의 주인입니다. 종이에 적으세요. 사진도, 메시지도 안 됩니다.",show:"단어 보기",wrote:"다 적었습니다",ask:e=>`${e}번째 단어는 무엇인가요?`,askSub:"적어 둔 종이를 보세요.",of:(e,t)=>`${t}개 중 ${e}번째`,wrong:e=>`${e}번째 단어가 아닙니다. 종이를 확인해 보세요.`,again:"단어 다시 보기",skip:"확인 건너뛰기",okHead:"단어가 맞습니다",okSub:"종이는 나만 아는 곳에 두세요. 폰이 없어져도 이 단어가 전부 되찾아 줍니다."},restore:{head:"계좌 되찾기",sub:"24개 단어를 순서대로, 한 칸씩 띄어서 넣어 주세요.",placeholder:"word word word …",count:e=>`24개 중 ${e}개`,bad:"단어가 서로 맞지 않습니다. 24개인지, 철자와 순서가 맞는지 확인해 주세요.",wipe:"이 폰에는 이미 계좌가 있습니다. 다른 계좌를 되찾으면 지금 계좌의 열쇠는 지워집니다. 돈이 있다면 그 24개 단어부터 적어 두세요.",seeWords:"지금 계좌의 단어 보기",go:"되찾기"},home:{mine:"내가 보는 것",others:"남이 보는 것",profit:(e,t)=>`산 뒤로 ${e} (${t})`,empty:"아직 비어 있습니다",emptySub:"USDT를 조금 넣고 첫 코인을 사 보세요.",have:"가진 것",latest:"최근 기록",seeAll:"전부 보기",unpriced:"지금 시세를 못 받은 코인이 있습니다. 합계에서 뺐습니다.",settling:"방금 한 거래가 아직 적히는 중입니다. 저절로 따라잡습니다.",syncing:"AnomaPay가 아직 내 기록을 모으는 중입니다. 20초쯤 걸립니다.",words:"24개 단어를 적어 두세요",wordsSub:"단어가 없으면 폰을 잃을 때 돈도 잃습니다.",waiting:e=>`${e} USDT가 도착했습니다`,waitingSub:"한 번만 더 누르면 숨은 계좌로 옮겨집니다.",pretend:"돈은 가짜, 가격은 진짜",more:"+100 USDT",leave:"끝내기",blocked:"지금 계신 곳에서는 AnomaPay가 열리지 않습니다",blockedSub:"돈은 안전하게 그대로 있습니다. 여기서도 가짜 돈으로 전부 해 볼 수 있습니다.",noData:"잔고를 읽지 못했습니다",busy:(e,t)=>`${e} · ${t}초 지남`},coin:{price:"지금 가격",day:"최근 24시간",have:"가진 양",worth:"지금 가치",paid:"산 값",result:"손익",more:"더 사기",sellIt:"팔기",noPrice:"지금 가격 없음"},eye:{caption:"내 잔액입니다. 다른 사람은 읽을 수 없습니다.",here:"이 계좌",ordinary:"보통 봇이었다면",ordinaryCaption:"보통 봇이었다면 누구나 이것을 읽습니다.",address:"내 주소",balance:"잔액",coins:"가진 코인",trades:"거래",tradesCount:e=>`${e}건`,noCoins:"없음",ordinaryNote:"보통 봇은 주소 하나로 계속 거래합니다. 그 주소를 찾은 사람은 내 잔액, 가진 코인, 거기서 한 모든 거래를 봅니다.",hereNote:"잔액도, 가진 코인도, 이름도 체인 어디에도 없습니다. 코인이 몇 가지인지조차 알 수 없습니다.",example:"예시 주소",find:"남이 찾아낼 수 있는 것",findNothing:"없습니다. 아직 움직인 돈이 없습니다.",findPractice:"연습은 체인에 올라가지 않습니다. 진짜 돈이었다면 남이 찾아낼 수 있는 것은 이렇습니다.",in:e=>`AnomaPay에 ${e} 넣음`,out:e=>`${e} 나감`,maybe:"보통 주소를 썼다면",askTrade:"넣은 돈과 거래를 짝지을 수 있을까요?",askNow:"지금 바로 거래하면 둘을 짝지을 수 있을까요?",levels:{easy:"쉽습니다",possible:"운이 좋으면",hard:"어렵습니다"},tips:["입금하고 시간을 좀 두세요.","5, 10, 25, 50처럼 딱 떨어지는 금액을 쓰세요.","돈이 온 지갑으로는 되돌려 보내지 마세요."],tipsHead:"더 잘 숨으려면",rule:"어림셈이지 증명은 아닙니다.",check:"마지막 거래의 공개 기록에 내 주소가 있을까요?",checkDo:"찾아보기",checkNote:"공개 서버에 그 기록을 달라고 하므로, 그 서버는 어떤 기록을 봤는지 알게 됩니다.",checkNo:"마지막 거래의 공개 기록을 통째로 읽고 내 입금 주소를 찾아봤습니다. <b>없습니다.</b>",checkYes:"마지막 거래의 공개 기록을 읽어 봤습니다. <b>내 입금 주소가 들어 있습니다.</b>",checkFail:"답하는 공개 서버가 없습니다. 잠시 뒤 다시 해 주세요.",crowd:(e,t)=>`BNB Chain의 AnomaPay에는 숨은 기록이 <b>${e}개</b> 있고, 그중 <b>${t}개</b>가 최근 24시간에 생겼습니다. 많을수록 나를 골라내기 어렵습니다.`,more:"남보다 더 보는 곳",helpers:{bot:["봇 서버","잔액과 주문을 봅니다. 그래야 제때 알려 줄 수 있습니다. 돈은 보낼 수 없습니다."],telegram:["텔레그램","나와 봇이 주고받은 글을 볼 수 있습니다. 봇과의 대화는 텔레그램 서버에 남습니다."],anomaPay:["AnomaPay","나를 가리는 증명을 만드느라 거래를 하나하나 봅니다. 이름은 받지 않습니다."]}},trade:{have:e=>`가진 양 ${e}`,see:"가격 보기",pickBuy:"무엇을 살까요?",pickSell:"무엇을 팔까요?",search:"찾기",none:"없습니다",memes:"밈코인",stocks:"주식",coins:"코인",notEnough:"가진 것보다 많습니다",number:"소수점은 점으로 써 주세요. 예: 2.5",noCash:"아직 쓸 USDT가 없습니다",noCoins:"아직 팔 코인이 없습니다"},review:{buy:(e,t)=>`${t}로<br>${e} 사기`,sell:e=>`${e}<br>팔기`,getting:"AnomaPay에서 가격 받는 중",gets:"받는 것 (최소)",pays:"내는 것",fee:"AnomaPay 수수료",takes:"걸리는 시간",minute:"1분쯤",price:"가격 받은 때",ago:(e,t)=>`${e}초 전 · ${t}`,old:"승인할 때 다시 확인",seen:"남에게는 이렇게 보입니다",okBuy:"승인하고 사기",okSell:"승인하고 팔기",no:"안 할래요",feeHigh:(e,t)=>`수수료가 거래 금액의 ${e}입니다. ${t}쯤부터는 3% 아래로 내려갑니다.`,worse:e=>`채팅에서 본 것보다 ${e} 적게 받습니다. 괜찮을 때만 승인하세요.`,moved:"보는 사이에 가격이 움직였습니다. 새 숫자를 확인하고 다시 승인해 주세요.",checking:"가격 확인 중"},progress:{buying:e=>`${e} 사는 중`,selling:e=>`${e} 파는 중`,adding:"숨은 계좌로 옮기는 중",sending:e=>`${e} 보내는 중`,clock:e=>`${e}초 지남`,usual:e=>e>=45&&e<=75?"보통 1분쯤":`보통 ${e}초쯤`,slow:"평소보다 오래 걸립니다",signing:"이 폰에서 서명하는 중",signed:"폰에서 승인했습니다",allow:"처음 한 번만 하는 허용",allowSub:"AnomaPay가 내 입금 주소의 USDT를 받아 갈 수 있게 합니다. 다음부터는 없습니다.",allowed:"처음 한 번만 하는 허용을 마쳤습니다",proof:"AnomaPay가 증명을 만드는 중",sub:{sending:"AnomaPay에 넘기는 중입니다.",pending:"AnomaPay가 받았습니다. 차례를 기다립니다.",validating:"요청을 검사하고 있습니다.",proofGeneration:"누가 했는지 숨기는 계산입니다. 여기서 시간이 가장 많이 걸립니다.",broadcast:"거의 다 됐습니다."},chain:"BNB Chain에 올리기",mine:"내 계좌에 도착",theirs:"받는 사람에게 도착",stay:"AnomaPay가 받을 때까지 몇 초만 이 화면에 있어 주세요.",closeChat:"이 화면은 닫아도 됩니다. 끝나면 봇이 알려 드립니다.",closeWeb:"이 화면을 떠나도 됩니다. 저절로 끝납니다.",short:"연습이라 짧게 줄였습니다. 진짜 거래는 1분쯤 걸립니다."},receipt:{bought:(e,t)=>`${e}<br>${t}개를 샀습니다`,sold:(e,t)=>`${e}<br>${t}개를 팔았습니다`,added:e=>`${e} USDT가 숨은 계좌에 들어갔습니다`,sent:e=>`${e}<br>보냈습니다`,fee:e=>`수수료 ${e}`,took:e=>`${e}초`,everyone:"남들 눈에는 이렇게 보입니다",here:"이 거래",ordinary:"보통 봇이었다면",ordinaryNote:"보통 봇이었다면 여기에 내 주소가 남았습니다. 한 번만 누르면 내가 가진 것과 다른 거래까지 전부 보입니다.",hereNote:"무엇을 거래했는지는 나오지만, 누가 했는지는 나오지 않습니다.",practice:"연습이라 체인에는 아무것도 올라가지 않았습니다. 진짜 거래도 이것과 똑같이 보입니다.",open:"공개 기록 열기",openNote:"어떤 기록을 열었는지 BscScan은 알게 됩니다.",addedNote:"이 주소가 이 금액을 넣었다는 것은 누구나 볼 수 있습니다. 그 돈으로 이제부터 무엇을 하는지는 못 봅니다. 시간을 좀 두고 거래하면 둘을 짝짓기 더 어렵습니다.",openNoteSent:"금액과 이 주소는 누구나 볼 수 있습니다. 어디서 온 돈인지는 못 봅니다.",hiddenSent:"누가 누구에게 얼마를 보냈는지 다른 사람은 볼 수 없습니다.",toChat:"채팅으로 돌아가기",buyFirst:"코인 사러 가기",toast:e=>`끝났습니다: ${e}`},pending:{head:"결과를 기다리는 중",sub:"요청은 AnomaPay에 보냈는데, 어떻게 끝났는지 아직 답이 없습니다.",warn:"지금 같은 것을 다시 하지 마세요. 두 번 될 수 있습니다.",then:"몇 분 뒤 잔고를 확인해 주세요. 됐다면 숫자가 바뀌어 있고, 안 됐다면 그대로입니다.",home:"내 계좌로 가기",log:"진단 기록 보기"},failed:{head:"끝까지 가지 못했습니다",kept:"계좌에서 나간 돈은 없습니다.",log:"진단 기록 보기"},deposit:{head:"입금",how:"거래소나 지갑에서 USDT를 <b>BNB Chain(BEP20)</b>으로 이 주소에 보내세요.",only:"BNB Chain의 USDT만 보내세요. 다른 것을 보내면 이 앱에서는 옮길 수 없습니다.",copy:"주소 복사",nothing:"아직 도착한 돈이 없습니다. 이 화면이 계속 살펴봅니다.",arrived:e=>`${e} USDT가 도착했습니다`,still:"아직은 누구나 볼 수 있는 보통 주소에 있습니다.",move:"숨은 계좌로 옮기기",free:"없음",moveNote:"이 주소가 이 금액을 넣었다는 것은 누구나 볼 수 있습니다. 그다음부터 이 돈으로 무엇을 하는지는 못 봅니다.",gas:e=>`처음 한 번만, 이 주소에 네트워크 수수료로 쓸 BNB가 아주 조금 필요합니다. 같은 주소로 <b>${e} BNB</b> 이상을 보내 주세요.`,gasSent:"처음 한 번 필요한 수수료를 봇이 대신 보냈습니다. 몇 초 안에 도착합니다.",second:"AnomaPay를 이미 쓰고 있다면",secondSub:"AnomaPay 앱에서 이 계좌 주소로 보내면 한 번에 숨은 채로 들어옵니다.",copyAccount:"내 계좌 주소 복사",practice:"연습에서는 입금 대신 가짜 돈을 받습니다. 진짜 계좌라면 이 자리에 입금 주소가 나옵니다.",more:"가짜 돈 100 USDT 받기"},out:{head:"누구에게 보낼까요?",placeholder:"0x… 또는 AnomaPay 주소",paste:"붙여넣기",next:"다음",bad:"지갑 주소(0x…)도, AnomaPay 주소도 아닙니다.",own:"내 계좌 주소입니다. 다른 주소를 넣어 주세요.",open:"보통 주소입니다. 금액과 이 주소가 누구에게나 보입니다.",hidden:"AnomaPay 계좌입니다. 누가 누구에게 얼마를 보냈는지 다른 사람은 볼 수 없습니다.",notBack:"돈을 넣었던 그 지갑은 쓰지 마세요. 처음과 끝이 이어져 버립니다.",much:"얼마나 보낼까요?",check:"확인하기",review:e=>`${e}<br>보내기`,to:"받는 곳",account:"AnomaPay 계좌",wallet:"보통 주소",gets:"받는 금액",left:"수수료",final:"보내면 되돌릴 수 없습니다.",go:"보내기",nothing:"아직 보낼 것이 없습니다."},records:{head:"기록",empty:"아직 아무 일도 없었습니다.",in:"들어옴",out:"보냄",bought:e=>`${e} 삼`,sold:e=>`${e} 팖`,withFee:"수수료 포함",fee:"AnomaPay 수수료",took:"걸린 시간",seconds:e=>`${e}초`,copyAll:"전부 글로 복사",mine:"이 목록은 나만 봅니다. 이 폰이 내 열쇠로 직접 되살린 것입니다.",pay:"낸 것",kindIn:"보통 주소에서 왔다면 그 주소가 누구에게나 보입니다.",kindOut:"보통 주소로 갔다면 그 주소와 금액이 누구에게나 보입니다."},settings:{head:"설정",language:"언어",words:"내 24개 단어",checked:"확인함",unchecked:"아직 확인 안 함",limits:"내 한도",perBuy:"한 번에 최대",perDay:"하루에 최대",fall:"코인이 내리면 알림",rise:"코인이 오르면 알림",none:"제한 없음",off:"꺼짐",limitsNote:"한도를 넘는 채팅 주문은 봇이 받지 않습니다.",practice:"가짜 돈으로 연습",practiceOn:"켜짐",practiceOff:"꺼짐",start:"시작",stop:"끝내기",accountHead:"내 계좌",account:"내 계좌 주소",accountSub:"AnomaPay 안에서 받을 때",address:"내 입금 주소",addressSub:"BNB Chain의 USDT를 받을 때",restore:"다른 계좌 되찾기",log:"진단 기록",logSub:"열쇠와 단어는 들어 있지 않습니다.",logEmpty:"아직 없습니다.",open:"진짜 계좌 만들기",aboutHead:"이 앱에 대해",source:"소스 코드"},order:{none:"이 주문을 찾지 못했습니다",noneSub:"채팅에서 다시 주문해 주세요.",old:"지난 주문입니다",oldSub:"가격이 바뀌었을 수 있습니다. 채팅에서 다시 주문해 주세요.",noAccount:"이 폰에 계좌가 없습니다",noAccountSub:"주문은 계좌 열쇠가 있는 폰에서만 승인할 수 있습니다.",refused:"주문을 넣지 않았습니다"},crash:"열지 못했습니다",trouble:{listed:e=>`지금 AnomaPay 목록에 없습니다: ${e}`,failed:e=>`AnomaPay가 거래에 실패했다고 알려 왔습니다${e?`: ${e}`:""}. 돈은 그대로 있습니다.`,depositShort:"입금 주소에 그만큼의 돈이 없습니다.",noGas:"입금 주소에 네트워크 수수료로 쓸 BNB가 모자랍니다. 같은 주소로 BNB를 아주 조금 보낸 뒤 다시 해 주세요.",noLiquidity:"지금은 이 거래를 받아 줄 물량이 부족합니다. 금액을 줄이거나 다른 코인으로 해 보세요.",noQuote:"지금은 가격을 받지 못했습니다. 잠시 뒤 다시 해 주세요.",badAmount:"수량을 확인해 주세요.",notEnough:(e,t)=>`${e} 잔고가 모자랍니다. 가진 양은 ${t}입니다.`,feeShort:e=>`AnomaPay 수수료 ${e}까지 내기에는 잔고가 모자랍니다.`,nothingLeft:"AnomaPay 수수료를 내고 나면 남는 것이 없습니다. 금액이 너무 작습니다.",ownAddress:"내 계좌 주소입니다. 다른 주소를 넣어 주세요.",orderOutdated:(e,t,n)=>`계좌에 있는 ${e}(${t})이 주문한 양(${n})보다 적습니다. 채팅에서 “잔고”를 확인하고 다시 주문해 주세요.`,orderOld:"주문한 지 시간이 많이 지났습니다. 채팅에서 다시 주문해 주세요.",orderClosed:"채팅에서 취소했거나 이미 끝난 주문입니다.",pending:"요청은 AnomaPay에 보냈지만 어떻게 끝났는지 아직 모릅니다. 지금 다시 하지 마세요. 두 번 될 수 있습니다. 몇 분 뒤 잔고를 확인해 주세요.",short:"AnomaPay 수수료까지 내기에는 잔고가 모자랍니다.",region:"지금 계신 지역에서는 AnomaPay가 열리지 않습니다.",server:(e,t)=>`AnomaPay 서버가 요청을 받지 않았습니다 (${e}). ${t}`,offline:"연결이 안 됩니다. 인터넷을 확인하고 다시 해 주세요.",number:"숫자로 넣어 주세요. 예: 3 또는 0.5",practiceOver:"연습이 꺼져 있습니다. 설정에서 다시 켜 주세요."}},ph={en:W$,ko:V$},O={lang:"en",me:null,wallet:null,kept:"browser",practice:null},P=()=>ph[O.lang],vo=()=>O.practice??O.wallet,De=globalThis.window?.Telegram?.WebApp,Ie=!!De?.initData;function fn(e,t){if(!(!Ie||!De?.isVersionAtLeast(e)))try{t(De)}catch{}}function Y$(e){Ie&&(document.documentElement.dataset.in="telegram",De.ready(),De.expand(),fn("7.7",t=>t.disableVerticalSwipes()),fn("6.1",t=>t.BackButton.onClick(e)))}const Z$=e=>fn("6.1",t=>e?t.BackButton.show():t.BackButton.hide()),X$=e=>fn("6.2",t=>e?t.enableClosingConfirmation():t.disableClosingConfirmation()),Ae=e=>fn("6.1",({HapticFeedback:t})=>e==="tap"?t.impactOccurred("light"):e==="pick"?t.selectionChanged():t.notificationOccurred(e)),Pr=()=>De?.close();function J$(){const e=getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();fn("6.9",t=>t.setHeaderColor(e)),fn("6.1",t=>t.setBackgroundColor(e)),fn("7.10",t=>t.setBottomBarColor(e))}function Q$(){const e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{document.documentElement.dataset.theme=(Ie?De.colorScheme==="dark":e.matches)?"dark":"light",J$()};t(),Ie?De.onEvent("themeChanged",t):e.addEventListener("change",t)}const eP=()=>De?.initDataUnsafe?.user?.language_code??navigator.language;function cu(e){Ie?De.openLink(e):window.open(e,"_blank","noopener,noreferrer")}const yh=e=>new Promise((t,n)=>{try{e((r,i)=>r?n(new Error(r)):t(i))}catch(r){n(r)}});function gh(){if(!Ie||!De?.isVersionAtLeast("9.0"))return[];const e=[];return De.SecureStorage&&e.push(["secure",De.SecureStorage]),De.DeviceStorage&&e.push(["device",De.DeviceStorage]),e}async function tP(e,t){for(const[n,r]of gh())try{if(await yh(i=>r.setItem(e,t,i)))return n}catch{}return localStorage.setItem(e,t),"browser"}async function nP(e){for(const[n,r]of gh())try{const i=await yh(s=>r.getItem(e,s));if(i)return{value:i,kept:n}}catch{}const t=localStorage.getItem(e);return t?{value:t,kept:"browser"}:null}async function We(e,t){const n=await fetch(e,{method:t===void 0?"GET":"POST",headers:{"x-telegram-init-data":De?.initData??"","x-time-zone":Intl.DateTimeFormat().resolvedOptions().timeZone??"",...t===void 0?{}:{"content-type":"application/json"}},body:t===void 0?void 0:JSON.stringify(t)});return{status:n.status,data:await n.json().catch(()=>({}))}}const rP=[{chain:"bsc",chainId:56,caip2ChainId:"eip155:56",enabled:!0,testnet:!1,protocolAdapterAddress:"0x96F77C57a9fD3C3bD9fa249dEd3D81335BFD053b",trivialLogicVerifyingKey:"f89e46714963f36128f3954890e30e6c85212c3a33c57714664d85741e7cc78e",transferLogicVerifyingKey:"bcab4a348e091a47923a602d09d79077ff8a31f227355c9acdf628b6900db9f3",forwarderAddress:"0x4902fdf89caa9f5957892367fe6ef2fa65daa607",percentageFee:0,feeDiscoveryPk:"02fd2a878febe36d6f57169e690bcaf8a928c677e41c6e6217a605d6a4b89a960d",feeEncryptionPk:"023b99eaf171f57ff084294bdaf344b38b432a33b3e1398d750b3ce37ff3f269dd",feeAuthorityPk:"03686d8de6a67b1a968341f0905262a14390ed15fe3cd162ceb81b3d4fdf47fd5c",feeNullifierKeyCommitment:"74df491f5ab2a755887cb75e4c6d6562d237bd13a9ae72f9539e6cd290de994b",genericCallForwarderAddress:"0xd6809e7fee86a353986ddda268d081559b722bcc",genericCallLogicVerifyingKey:"3f3c5332e8a24ab34a30884f6761e1cb4eca8293f991e5a3a141b8e5a3ccf09f",tokens:[{symbol:"USDC",name:"USD Coin",decimals:18,address:"0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"ETH",name:"Ethereum Token",decimals:18,address:"0x2170ed0880ac9a755fd29b2688956bd959f933f8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USDT",name:"Tether USD",decimals:18,address:"0x55d398326f99059ff775485246999027b3197955",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"XAN",name:"Anoma",decimals:18,address:"0x7427bd9542e64d1ac207a540cfce194b7390a07f",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"XAUM",name:"Matrixdock Gold",decimals:18,address:"0x23ae4fd8e7844cdbc97775496ebd0e8248656028",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WBNB",name:"Wrapped BNB",decimals:18,address:"0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"LINK",name:"Chainlink",decimals:18,address:"0xf8a0bf9cf54bb92f17374d9e9a321e6a111a51bd",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"UNI",name:"Uniswap",decimals:18,address:"0xbf5140a22578168fd562dccf235e5d43a02ce9b1",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"AAVE",name:"Aave",decimals:18,address:"0xfb6115445bff7b52feb98650c87f44907e58f802",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"USDe",name:"Ethena USDe",decimals:18,address:"0x5d3a1ff2b6bab83b63cd9ad0787074081a52ef34",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"WLFI",name:"World Liberty Financial",decimals:18,address:"0x47474747477b199288bf72a1d702f7fe0fb1deea",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"USD1",name:"World Liberty Financial USD",decimals:18,address:"0x8d0d000ee44948fc98c9b98a4fa4921476f08b0d",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"PEPE",name:"Pepe",decimals:18,address:"0x25d887ce7a35172c62febfd67a1856f20faebb00",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"币安人生",name:"BinanceLife",decimals:18,address:"0x924fa68a0fc644485b8df8abfa0a41c2e7744444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"FLOKI",name:"Floki",decimals:9,address:"0xfb5b838b6cfeedc2873ab27866079ac55363d37e",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"CHEEMS",name:"Cheems",decimals:18,address:"0x0df0587216a4a1bb7d5082fdc491d93d2dd4b413",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"$BANANA",name:"Banana For Scale",decimals:18,address:"0x3d4f0513e8a29669b960f9dbca61861548a9a760",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"BABYDOGE",name:"Baby Doge Coin",decimals:9,address:"0xc748673057861a797275cd8a068abb95a902e8de",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"MUBARAK",name:"Mubarak",decimals:18,address:"0x5c85d6c6825ab4032337f11ee92a72df936b46f6",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"TUT",name:"Tutorial",decimals:18,address:"0xcaae2a2f939f51d97cdfa9a86e79e3f085b799f3",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"BROCCOLI",name:"Broccoli",decimals:18,address:"0x6d5ad1592ed9d6d1df9b93c793ab759573ed6714",feeEnabled:!0,swapProviders:["fynd"],kind:"token"},{symbol:"哈基米",name:"Hajimi",decimals:18,address:"0x82ec31d69b3c289e541b50e30681fd1acad24444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"龙虾",name:"Lobster",decimals:18,address:"0xeccbb861c0dda7efd964010085488b69317e4444",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"token"},{symbol:"QQQB",name:"Invesqo QQQ",decimals:18,address:"0x205812cdbed920aff76c6580abd681a46d11efc7",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPCXB",name:"SpaceX",decimals:18,address:"0xbe9d156892e55e7154bcd3cb0fea677f9d3103e1",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SPYB",name:"S&P 500 ETF",decimals:18,address:"0x7138b48df7d98d7e3cc221bfe7192d0a178182d8",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"CRCLB",name:"Circle",decimals:18,address:"0x80f3d493ebce97e343c53d29a137942416b4ffc0",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"MUB",name:"Micron",decimals:18,address:"0xcdf2f3e0fa43c47a6662a91c9e4a7c5f69762699",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"TSLAB",name:"Tesla",decimals:18,address:"0x5b1910eaad6450e50f816082aa078c41f10c292f",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"NVDAB",name:"NVIDIA",decimals:18,address:"0x02fca66c1d1afb4e2a7884261eb00f63598a7436",feeEnabled:!0,swapProviders:["bebop","fynd"],kind:"bstock"},{symbol:"SNDKB",name:"Sandisk",decimals:18,address:"0x3ee4df61bd4f867e349beae8bfe07bc31b4850fb",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"MSTRB",name:"Strategy",decimals:18,address:"0xe87afb3076aeb0f9b14e368de8145ae6a2826a14",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"GMEB",name:"GameStop",decimals:18,address:"0x46ceefda28dd7207059ed19b0acdc026955bb15c",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"AAPLB",name:"Apple",decimals:18,address:"0x431a3bee82e2ca41e49895cbece5bb0f76a89b7a",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"},{symbol:"BNCB",name:"CEA Industries",decimals:18,address:"0x4902c5ebc598265ed2212b559b042de8a5eeec3f",feeEnabled:!0,swapProviders:["fynd"],kind:"bstock"}],settings:{maxResources:50}}],iP={configurations:rP},wh="bsc",ie="USDT",Od=iP;function za(e,t=wh){const n=e.configurations.find(r=>r.chain===t&&r.enabled);if(!n)throw new Error(`AnomaPay does not list network "${t}" as enabled`);return n}function sP(e){return e.tokens.filter(t=>t.swapProviders.length>0)}function xo(e,t){const n=/^(\d+)(?:\.(\d+))?$/.exec(e.trim());if(!n)throw new Error(`Not a plain number: "${e}"`);const r=(n[2]??"").slice(0,t).padEnd(t,"0");return BigInt(n[1])*10n**BigInt(t)+BigInt(r||"0")}function Dd(e,t){const n=e.trim();return xo(/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(n)?n.replace(/,/g,""):n,t)}function xt(e,t,n=4){const r=e<0n,i=r?-e:e,s=10n**BigInt(t),o=i/s,a=(i%s).toString().padStart(t,"0").slice(0,n).replace(/0+$/,"");return`${r?"-":""}${o.toLocaleString("en-US")}${a?`.${a}`:""}`}function en(e,t){const n=10n**BigInt(t),r=(e%n).toString().padStart(t,"0").replace(/0+$/,"");return`${e/n}${r?`.${r}`:""}`}const kh={USDT:{emoji:"💵",shelf:"cash"},USDC:{emoji:"💵",shelf:"cash"},USD1:{emoji:"💵",shelf:"cash"},USDe:{emoji:"💵",shelf:"cash"},WBNB:{emoji:"🔶",shelf:"coin",short:"BNB",name:"BNB",ko:"비앤비"},ETH:{emoji:"💎",shelf:"coin",name:"Ethereum",ko:"이더리움"},XAN:{emoji:"🕶️",shelf:"coin",name:"Anoma",ko:"아노마"},XAUM:{emoji:"🥇",shelf:"coin",name:"Gold",ko:"금"},LINK:{emoji:"🔗",shelf:"coin",name:"Chainlink",ko:"체인링크"},UNI:{emoji:"🦄",shelf:"coin",name:"Uniswap",ko:"유니스왑"},AAVE:{emoji:"👻",shelf:"coin",name:"Aave",ko:"에이브"},WLFI:{emoji:"🦅",shelf:"coin",name:"World Liberty",ko:"월드리버티"},PEPE:{emoji:"🐸",shelf:"meme",name:"Pepe",ko:"페페"},FLOKI:{emoji:"🐕",shelf:"meme",name:"Floki",ko:"플로키"},CHEEMS:{emoji:"🐶",shelf:"meme",name:"Cheems",ko:"침스"},BABYDOGE:{emoji:"🐾",shelf:"meme",name:"Baby Doge",ko:"베이비도지"},$BANANA:{emoji:"🍌",shelf:"meme",short:"BANANA",name:"Banana",ko:"바나나"},MUBARAK:{emoji:"🌙",shelf:"meme",name:"Mubarak",ko:"무바라크"},TUT:{emoji:"🎓",shelf:"meme",name:"Tutorial",ko:"튜토리얼"},BROCCOLI:{emoji:"🥦",shelf:"meme",name:"Broccoli",ko:"브로콜리"},币安人生:{emoji:"🌴",shelf:"meme",short:"BinanceLife",name:"BinanceLife (币安人生)",ko:"바이낸스라이프"},哈基米:{emoji:"🐱",shelf:"meme",short:"Hajimi",name:"Hajimi (哈基米)",ko:"하지미"},龙虾:{emoji:"🦞",shelf:"meme",short:"Lobster",name:"Lobster (龙虾)",ko:"랍스터"},QQQB:{emoji:"📊",shelf:"stock",name:"Nasdaq 100",ko:"나스닥 100"},SPYB:{emoji:"🏛️",shelf:"stock",name:"S&P 500",ko:"S&P 500"},TSLAB:{emoji:"🚗",shelf:"stock",name:"Tesla",ko:"테슬라"},NVDAB:{emoji:"🎮",shelf:"stock",name:"NVIDIA",ko:"엔비디아"},AAPLB:{emoji:"🍎",shelf:"stock",name:"Apple",ko:"애플"},SPCXB:{emoji:"🚀",shelf:"stock",name:"SpaceX",ko:"스페이스X"},CRCLB:{emoji:"⭕",shelf:"stock",name:"Circle",ko:"서클"},MUB:{emoji:"🧠",shelf:"stock",name:"Micron",ko:"마이크론"},SNDKB:{emoji:"💾",shelf:"stock",name:"Sandisk",ko:"샌디스크"},MSTRB:{emoji:"🟠",shelf:"stock",name:"Strategy",ko:"스트래티지"},GMEB:{emoji:"🕹️",shelf:"stock",name:"GameStop",ko:"게임스탑"},BNCB:{emoji:"🏦",shelf:"stock",name:"CEA Industries",ko:"CEA 인더스트리"}};function _i(e,t="en",n){const r=kh[e],i=r?.short??e,s=(t==="ko"?r?.ko:void 0)??r?.name??n?.name??e;return{symbol:e,emoji:r?.emoji??"🪙",shelf:r?.shelf??(n?.kind==="bstock"?"stock":"coin"),short:i,name:s}}const Ht=e=>e.shelf==="stock"?e.name:e.short;function Yo(e,t,n="en"){const r=Object.keys(kh),i=s=>r.includes(s)?r.indexOf(s):r.length;return sP(e).map(s=>_i(s.symbol,n,s)).filter(s=>s.shelf===t).sort((s,o)=>i(s.symbol)-i(o.symbol))}const hi=e=>e.includes(".")?e.replace(/0+$/,"").replace(/\.$/,""):e,Ar=e=>{const[t,n]=e.split(".");return t.replace(/\B(?=(\d{3})+(?!\d))/g,",")+(n?`.${n}`:"")};function ct(e){return Ar(hi(e.toFixed(2)))}function Yt(e){return e>0&&e<.01?"<$0.01":`${e<0?"−":""}$${Ar(Math.abs(e).toFixed(2))}`}function mi(e){return e>=1e3?Ar(Math.floor(e).toString()):e>=1?Ar(hi(e.toFixed(4))):ke(e)}function ke(e){if(e<=0||!Number.isFinite(e))return"0";if(e>=1e3)return Ar(hi(e.toFixed(2)));const t=Math.min(18,Math.max(2,3-Math.floor(Math.log10(e))));return Ar(hi(e.toFixed(t)))}function Ke(e){const t=hi(Math.abs(e).toFixed(1));return t==="0"?"0%":`${e>0?"+":"−"}${t}%`}function Ye(e){return e.length>16?`${e.slice(0,6)}…${e.slice(-6)}`:e}const Te=e=>e.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),oP={plus:"M12 5v14M5 12h14",minus:"M5 12h14",down:"M12 4v15m0 0 6.5-6.5M12 19l-6.5-6.5",out:"M6 18 18 6m0 0H8.5M18 6v9.5",back:"M15 5l-7 7 7 7",chev:"M9 6l6 6-6 6",dn:"M7 10l5 5 5-5",x:"M6 6l12 12M18 6 6 18",check:"M5 12.5l4.5 4.5L19 7.5",copy:"M9 9h10v10H9zM5 15V5h10",eye:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",bell:"M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2.2 2.2 0 0 0 4 0",dots:"M5 12h.01M12 12h.01M19 12h.01",del:"M9 6h11v12H9l-6-6zM12.5 9.5l4 5m0-5-4 5",swap:"M7 4v15m0 0-3.5-3.5M7 19l3.5-3.5M17 20V5m0 0-3.5 3.5M17 5l3.5 3.5",search:"M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM16 16l4 4",pen:"M5 19l1-4L16.5 4.5l3 3L9 18zM14 7l3 3",alert:"M12 4.5 21 19.5H3zM12 10v4.5M12 17h.01",wait:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4.5l3 2",up:"M12 20V5m0 0-6.5 6.5M12 5l6.5 6.5",again:"M19 12a7 7 0 1 1-2.2-5.1M19 4v4.5h-4.5",play:"M8 5.8v12.4L18 12z"},le=(e,t=24,n=2)=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true" style="width:${t}px;height:${t}px;stroke-width:${n}"><path d="${oP[e]}"/></svg>`,aP=(e,t=9.2)=>`<i class="bar" role="img" aria-label="${e}" style="width:${t}em"></i>`,Pe=(e,t,n="")=>`<div class="kv"${n?` id="${n}"`:""}><span>${e}</span><span>${t}</span></div>`,uu=e=>new DOMParser().parseFromString(e.replace(/<br\s*\/?>/g," "),"text/html").body.textContent??"",qe=e=>aP(P().paper.hidden,e),Ve=(e=5)=>`<i class="wait" style="width:${e}em"></i>`,Gt=(e,t={})=>`<div class="paper${t.small?" s":""}"${t.id?` id="${t.id}"`:""}>${t.small?"":`<div class="cap"><span>${t.left??P().paper.cap}</span><span class="num">${t.right??P().paper.anyone}</span></div>`}${e.map(([n,r])=>Pe(n,r)).join("")}</div>`,Q=(e,t,n="main",r=!1)=>`<button id="${e}" class="pill${n==="main"?"":` ${n}`}"${r?" disabled":""}>${t}</button>`,Se=(e,t,n={})=>`<${n.act?`button data-do="${n.act}"`:"div"} class="note${n.kind?` ${n.kind}`:""}">${le(e)}<span><b>${t}</b>${n.sub?`<small>${n.sub}</small>`:""}</span>${n.act?le("chev",18):""}</${n.act?"button":"div"}>`,$o=(e,t,n,r="")=>`<div class="seg ${r}" id="${e}" data-at="${n}">${t.map((i,s)=>`<button data-at="${s}" aria-pressed="${s===n}">${i}</button>`).join("")}</div>`,vh=e=>`<ol class="line">${e.map(t=>`<li class="${t.at}"${t.at==="now"?' aria-current="step"':""}>${t.text}${t.sub?`<small>${t.sub}</small>`:""}</li>`).join("")}</ol>`,ge=(e={})=>`<div class="top"><span>${e.back?`<button id="back" class="round" aria-label="${P().back}">${le("back")}</button>`:""}</span><span>${e.middle??""}</span><span>${e.right??""}</span></div>`,Ue=(e,t)=>_i(e,O.lang,t),Kn=(e,t=!1)=>`<span class="disc${t?" s":""}" aria-hidden="true">${e.emoji}</span>`,Be=e=>Te(Ht(e)),gt=(e,t)=>Number(en(e,t.decimals)),oe=(e,t)=>`${t===ie?ct(e)||"0":mi(e)} ${Be(Ue(t))}`,du=(e,t)=>`${e>0&&e<1?mi(e):t===ie?ct(e):mi(e)} ${Be(Ue(t))}`,Zo=e=>e>0&&e<.001?"<0.1%":`${(e*100).toFixed(e<.1?1:0).replace(/\.0$/,"")}%`,xh=e=>`<span class="addr">${(e.match(/.{1,4}/g)??[]).map(t=>`<i>${Te(t)}</i>`).join("")}</span>`,nr=e=>String(e).padStart(2,"0"),fu=e=>{const t=new Date(e);return`${t.getFullYear()}-${nr(t.getMonth()+1)}-${nr(t.getDate())} ${nr(t.getHours())}:${nr(t.getMinutes())}`},qs=(e,t=!0)=>{const n=new Date(e),r=n.toDateString()===new Date().toDateString()?P().today:n.toLocaleDateString(O.lang==="ko"?"ko-KR":"en-GB",{day:"numeric",month:O.lang==="ko"?"long":"short"});return t?`${r} ${nr(n.getHours())}:${nr(n.getMinutes())}`:r},La=()=>document.getElementById("app");let $t=[],Oa="none",Cr=!1,pt=null,Zr=!1;function $h(e){const t=n=>e.querySelector(`#${n}`);return{root:e,get live(){return e.isConnected},has:t,el:n=>{const r=t(n);if(!r)throw new Error(`#${n} is not on this screen`);return r},on:(n,r)=>t(n)?.addEventListener("click",r),acts:n=>e.addEventListener("click",r=>{const i=r.target.closest("[data-do]");i&&n[i.dataset.do]?.(i.dataset.with??"",i)})}}function _e(e,t=""){pt?.();const n=document.createElement("div");n.className=`screen ${t} ${Oa}`,n.innerHTML=e,Oa="none",La().replaceChildren(n),window.scrollTo(0,0);const r=$h(n);r.on("back",Xn);const i=n.querySelector("h1");return i&&(i.tabIndex=-1,i.focus({preventScroll:!0})),r}function lu(e,t){const n=async()=>{e.live&&setTimeout(n,document.hidden?1e3:await t().catch(()=>15e3))};n()}const cP=()=>$t.length<=1,Ze=()=>!Ie&&$t.length>1&&!Cr;function Sr(){if(Z$(!Cr&&($t.length>1||pt!==null)),Ie||Zr)return;const e=$t.length-1+(pt?1:0),t=history.state?.depth??0;e<t&&(Zr=!0,setTimeout(()=>Zr=!1,1e3),history.go(e-t));for(let n=t+1;n<=e;n++)history.pushState({depth:n},"")}function Ti(e){Oa=e,pt?.(),Sr(),$t.at(-1)()}function be(e){$t.push(e),Ti("forward")}function Xn(){if(!Cr){if(pt)return pt();$t.length<2||($t.pop(),Ti("back"))}}function qn(e,t="forward"){$t.splice(-1,1,e),Ti(t)}function Ne(e,t,n="back"){$t=t?[e,t]:[e],Ti(n)}const Da=()=>Ti("none");function Xo(e){Cr=e,X$(e),Sr()}globalThis.window&&(window.addEventListener("popstate",()=>{if(Ie)return;if(Zr)return Zr=!1,Sr();const e=history.state?.depth??0,t=$t.length-1+(pt?1:0);e!==t&&(e<t&&!Cr&&Xn(),Sr())}),window.addEventListener("beforeunload",e=>{Cr&&e.preventDefault()}));function Zt(e,t){pt?.();const n=document.activeElement,r=document.createElement("div");r.className="over",r.innerHTML=`<div class="shade"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="${Te(t)}" tabindex="-1"><button id="closesheet" class="round shut" aria-label="${P().close}">${le("x",22)}</button>${e}</div>`,document.body.append(r),La().inert=!0;const i=()=>{pt===i&&(pt=null,document.removeEventListener("keydown",s),r.remove(),La().inert=!1,n?.focus({preventScroll:!0}),Sr())},s=a=>{a.key==="Escape"&&i()};pt=i,document.addEventListener("keydown",s);const o=$h(r);return o.on("closesheet",i),r.querySelector(".shade").addEventListener("click",i),r.querySelector(".sheet").focus({preventScroll:!0}),Sr(),{...o,get live(){return r.isConnected},close:i}}let jd;function bi(e){let t=document.getElementById("toast");t||(t=document.createElement("div"),t.id="toast",t.setAttribute("role","status"),document.body.append(t)),t.innerHTML=e,t.classList.add("up"),clearTimeout(jd),jd=setTimeout(()=>t.classList.remove("up"),3200)}async function pi(e){try{await navigator.clipboard.writeText(e),bi(`${le("check",18,3)} ${P().copied}`)}catch{Zt(`<h2>${P().copyByHand}</h2><textarea id="byhand" class="field" rows="5" readonly>${Te(e)}</textarea>`,P().copy).el("byhand").select()}}const uP="https://pay.v2.prod.heliax.app",dP="https://galileo.v2.prod.heliax.app";class Hn extends Error{constructor(t,n,r){super(t),this.status=n,this.body=r,this.name="ApiError"}get regionBlocked(){return this.status===451}}class Bi extends Error{constructor(t){super(`Transaction ${t} was accepted but its outcome is not known yet`),this.requestId=t,this.name="PendingError"}}const Ph=(e,t)=>fetch(e,t),fP=(e,t)=>typeof t=="bigint"?t.toString():t,lP=e=>e.replace(/[A-Z]/g,t=>`_${t.toLowerCase()}`).replace(/^_/,"");function Jo(e){const t=({resource:n,...r})=>({...r,resource:Object.fromEntries(Object.entries(n).map(([i,s])=>[lP(i),s]))});return{resources:e.resources.map(n=>"consumed"in n?{consumed:t(n.consumed)}:{created:t(n.created)})}}class Ah{constructor(t,n){this.base=t,this.fetchFn=n}async get(t,n={}){const r=await this.fetchFn(this.base+t,{method:"GET",headers:n});if(!r.ok)throw new Hn(`GET ${t} failed: ${r.status}`,r.status,await r.json().catch(()=>null));return await r.json()}async post(t,n){const r=await this.fetchFn(this.base+t,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n,fP)});if(!r.ok)throw new Hn(`POST ${t} failed: ${r.status}`,r.status,await r.json().catch(()=>null));const i=await r.text();try{return JSON.parse(i)}catch{return i}}}class Ch{http;constructor(t=uP,n=Ph){this.http=new Ah(t,n)}settings(){return this.http.get("/configuration/all")}swapQuote(t,n){const r=new URLSearchParams({sell_token:n.sellToken,buy_token:n.buyToken,sell_amount:n.sellAmount.toString(),taker_address:n.taker.toLowerCase()});return this.http.get(`/swap/${t}/quote?${r}`)}async estimateFee(t,n,r){const i=await this.http.post(`/transactions/${t}/estimate-fee`,{feeToken:n,transaction:Jo(r)}),s=BigInt(i.baseFee),o=BigInt(i.percentageFee);return s>o?s:o}submit(t,n){return this.http.post(`/transactions/${t}`,Jo(n))}result(t){return this.http.get(`/transactions/${t}`)}async estimateDuration(t,n){const r=await this.http.post(`/transactions/${t}/estimate-duration`,Jo(n)),i=Number(r?.estimatedTotalSeconds);if(!Number.isFinite(i)||i<=0)throw new Error("No duration estimate");return Math.round(i)}async waitFor(t,n=3e5,r=2e3,i){const s=Date.now()+n;let o="";for(let a=0;;){const c=await this.result(t).catch(()=>{});if(c&&(c.status==="completed"||c.status==="failed"))return c;if(c&&c.status!==o&&i?.(o=c.status),a=c?0:a+1,Date.now()>s)throw new Bi(t);await new Promise(u=>setTimeout(u,Math.min(r*2**Math.min(a,3),15e3)))}}receipt(t,n){return this.http.get(`/transactions/receipt/${t}/${n}`)}async prices(t){if(t.length===0)return{};const{prices:n}=await this.http.get(`/tokens/prices?tokens=${t.join(",")}`),r={};for(const i of n){const s=t.find(o=>o.toLowerCase().endsWith(`:${i.address.toLowerCase()}`));s&&(r[s]=i.usdPrice)}return r}}class _P{http;constructor(t=dP,n=Ph){this.http=new Ah(t,n)}addKeys(t,n){return this.http.post("/add_key",{public_key:t,secret_key:n})}async records(t){return(await this.http.get("/tags",{"x-discovery-key":t})).resources.flatMap(r=>r.resources.map(i=>({payload:`0x${i.resource_payload.blob.toLowerCase().replace(/^0x/,"")}`,transactionHash:i.transaction_hash,transactionTimestamp:i.transaction_timestamp,chainId:r.chain})))}syncStatus(t){return this.http.get("/sync-status",{"x-discovery-key":t})}async spent(t){const n=[];for(let r=0;r<t.length;r+=1e3)n.push(...await this.http.post("/nullifying-transactions",{nullifiers:t.slice(r,r+1e3)}));return n}}function hP(e){if(typeof e=="string"){if(!ut(e,{strict:!1}))throw new mn({address:e});return{address:e,type:"json-rpc"}}if(!ut(e.address,{strict:!1}))throw new mn({address:e.address});return{address:e.address,nonceManager:e.nonceManager,sign:e.sign,signAuthorization:e.signAuthorization,signMessage:e.signMessage,signTransaction:e.signTransaction,signTypedData:e.signTypedData,source:"custom",type:"local"}}let Qo=!1;async function Ni({hash:e,privateKey:t,to:n="object"}){const{r,s:i,recovery:s}=hc.sign(e.slice(2),t.slice(2),{lowS:!0,extraEntropy:_n(Qo,{strict:!1})?Ge(Qo):Qo}),o={r:H(r,{size:32}),s:H(i,{size:32}),v:s?28n:27n,yParity:s};return n==="bytes"||n==="hex"?b_({...o,to:n}):o}async function mP(e){const{chainId:t,nonce:n,privateKey:r,to:i="object"}=e,s=e.contractAddress??e.address,o=await Ni({hash:fl({address:s,chainId:t,nonce:n}),privateKey:r,to:i});return i==="object"?{address:s,chainId:t,nonce:n,...o}:o}async function bP({message:e,privateKey:t}){return await Ni({hash:jc(e),privateKey:t,to:"hex"})}async function pP(e){const{privateKey:t,transaction:n,serializer:r=Yy}=e,i=(()=>{const o={...n,r:void 0,s:void 0,v:void 0,yParity:void 0};return n.type==="eip4844"||typeof n.blobs<"u"||typeof n.sidecars<"u"?{...o,sidecars:!1}:o})(),s=await Ni({hash:Ee(await r(i)),privateKey:t});return await r(n,s)}async function yP(e){const{privateKey:t,...n}=e;return await Ni({hash:Gl(n),privateKey:t,to:"hex"})}function gP(e,t={}){const{nonceManager:n}=t,r=rt(hc.getPublicKey(e.slice(2),!1)),i=al(r);return{...hP({address:i,nonceManager:n,async sign({hash:o}){return Ni({hash:o,privateKey:e,to:"hex"})},async signAuthorization(o){return mP({...o,privateKey:e})},async signMessage({message:o}){return bP({message:o,privateKey:e})},async signTransaction(o,{serializer:a}={}){return pP({privateKey:e,transaction:o,serializer:a})},async signTypedData(o){return yP({...o,privateKey:e})}}),publicKey:r,source:"privateKey"}}const ja=`abandon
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
`);function wP(){return crypto.getRandomValues(new Uint8Array(new ArrayBuffer(32)))}const Sh="anomapay-telegram-trading-bot/v1";function kP(e){if(e.length!==32)throw new Error("Seed must be 32 bytes");return p$(e,`${Sh}/account`)}function vP(e){if(e.length!==32)throw new Error("Seed must be 32 bytes");return gP($e(j_(Yn,e,`${Sh}/deposit`,"",32)))}function xP(e){const t=_$(e);if(!oh(t))throw new Error("Toolkit produced an invalid pay address");return t}function ea(e){return{encryptionPrivateKey:$e(e.encryptionKeyPair.privateKey),nullifierKey:$e(e.nullifierKeyPair.nk),discoveryPrivateKey:$e(e.discoveryKeyPair.privateKey),discoveryPublicKey:$e(e.discoveryKeyPair.publicKey)}}function Eh(e){const t=n=>Ge(`0x${n.replace(/^0x/,"")}`);return{chainId:e.chainId,enabled:e.enabled,testnet:e.testnet,protocolAdapterAddress:e.protocolAdapterAddress,transferLogicVerifyingKey:e.transferLogicVerifyingKey,forwarderAddress:e.forwarderAddress,percentageFee:e.percentageFee,baseFee:0,resourceFee:0,genericCallForwarderAddress:e.genericCallForwarderAddress,genericCallLogicVerifyingKey:e.genericCallLogicVerifyingKey,network:e.chain,tokens:e.tokens.map(n=>({...n,address:n.address,network:e.chain,swapProviders:n.swapProviders})),feePublicKeys:{discoveryPublicKey:t(e.feeDiscoveryPk),encryptionPublicKey:t(e.feeEncryptionPk),authorityPublicKey:t(e.feeAuthorityPk),nullifierKeyCommitment:t(e.feeNullifierKeyCommitment)}}}function Hs(e,t){const n=e.filter(s=>s.symbol!==t.symbol),r=e.find(s=>s.symbol===t.symbol)??{symbol:t.symbol,amount:0,cost:0};if(t.side==="buy")return[...n,{symbol:t.symbol,amount:r.amount+t.amount,cost:r.cost+t.cash,alerted:!1,cheered:!1}];const i=Math.max(0,r.amount-t.amount);return i<=r.amount*1e-9?n:[...n,{...r,amount:i,cost:r.cost*(i/r.amount)}]}const $P=1,PP=4,AP=20;function CP(e,t,n){const r=t.filter(s=>s.at<=e.at).sort((s,o)=>o.at-s.at)[0];if(!r)return{level:"possible",why:"no-deposit",others:n};const i=Math.max(0,Math.round((e.at-r.at)/6e4));return n!==void 0&&n<5?{level:"easy",why:"nobody-else",minutes:i,others:n}:i<30?{level:"easy",why:"minutes-after",minutes:i,others:n}:e.cash>=r.amount*.9&&e.cash<=r.amount*1.1?{level:"possible",why:"same-amount",minutes:i,others:n}:n===void 0||n<AP*5?{level:"possible",why:"few-others",minutes:i,others:n}:{level:"hard",why:"mixed-in",minutes:i,others:n}}function _u(e,t){return[...e??[],t].sort((n,r)=>n.at-r.at).slice(-30)}const Po=e=>e.paid?.symbol===ie?"buy":"sell",Mi=e=>e.filter(t=>t.kind==="trade").at(-1),SP=e=>(Po(e)==="buy"?e.paid?.amount:e.got?.amount)??0,EP=e=>e.filter(t=>t.kind==="in").map(t=>({at:t.at,amount:t.got?.amount??0}));async function IP(e,t,n,r=!1){const i=EP(e),s=Mi(e);if(!s&&i.length===0)return;const o=i.at(-1),a=!r&&s&&!(o&&o.at>s.at)?"trade":"now",c=a==="trade"?s.at:t,u=i.filter(l=>l.at<=c).at(-1)?.at;let d;if(u!==void 0&&n){const l=$P+e.filter(f=>f.kind!=="in"&&f.at>=u&&f.at<=c).length*PP;d=await n(u,c).then(f=>Math.max(0,f-l)).catch(()=>{})}return{about:a,hiding:CP({at:c,cash:a==="trade"?SP(s):0},i,d)}}const Kd=(e,t)=>({hash:`0x${e.toLowerCase().replace(/^0x/,"")}`,at:t>1e12?t:t*1e3}),TP=(e,t)=>Math.abs(e)<=t*1e-9;function BP(e){const t=new Map,n=(i,s,o)=>{const a=t.get(i.hash)??{at:0,tokens:new Map};a.at=Math.max(a.at,i.at);const c=a.tokens.get(s)??{net:0,moved:0};a.tokens.set(s,{net:c.net+o,moved:c.moved+Math.abs(o)}),t.set(i.hash,a)};for(const i of e)n(i.made,i.symbol,i.amount),i.spent&&n(i.spent,i.symbol,-i.amount);const r=[];for(const[i,{at:s,tokens:o}]of t){const a=[...o].filter(([,l])=>!TP(l.net,l.moved)),c=l=>a.filter(([,f])=>Math.sign(f.net)===l).map(([f,_])=>({symbol:f,amount:Math.abs(_.net)})).sort((f,_)=>_.amount-f.amount)[0],u=c(1),d=c(-1);!u&&!d||r.push({kind:u&&d?"trade":u?"in":"out",at:s,paid:d,got:u,hash:i,seen:!0})}return r.sort((i,s)=>i.at-s.at)}function NP(e){let t=[];const n=new Set;for(const r of e)if(r.kind==="trade"&&r.paid&&r.got){const i=Po(r)==="buy",[s,o]=i?[r.got,r.paid]:[r.paid,r.got];t=Hs(t,{side:i?"buy":"sell",symbol:s.symbol,amount:s.amount,cash:o.amount})}else r.kind==="in"&&r.got&&r.got.symbol!==ie?n.add(r.got.symbol):r.kind==="out"&&r.paid&&r.paid.symbol!==ie&&(t=Hs(t,{side:"sell",symbol:r.paid.symbol,amount:r.paid.amount,cash:0}));return t.filter(r=>!n.has(r.symbol)&&r.cost>0)}const ta=e=>e.toLowerCase().replace(/^0x/,"");async function MP(e,t){const n=r=>r instanceof Hn&&(r.status===401||r.status===404);try{return await e.records(t.discoveryPrivateKey)}catch(r){if(!n(r))throw r;return await e.addKeys(t.discoveryPublicKey,t.discoveryPrivateKey),e.records(t.discoveryPrivateKey).catch(i=>{if(n(i))return[];throw i})}}async function RP(e,t,n,r){const i=(await MP(e,t)).filter(u=>u.chainId===n.chainId),s=await v$(Ge(t.encryptionPrivateKey),i),o=$$(x$(s),new yn(Ge(t.nullifierKey)));if(o.length===0)return{unspent:[],steps:[]};const a=new Map((await e.spent(o.map(u=>u.nullifierHex))).flatMap(u=>u.nullifiers.map(d=>[ta(d.tag),d]))),c=[];for(const u of o){const d=Ih(n,u.erc20TokenAddress);if(!d||!u.transactionHash)continue;const l=a.get(ta(u.nullifierHex));c.push({symbol:d.symbol,amount:Number(en(BigInt(u.encoded.quantity),d.decimals)),made:Kd(u.transactionHash,u.transactionTimestamp),spent:l?.transaction_hash?Kd(l.transaction_hash,l.timestamp??0):void 0})}return{unspent:o.filter(u=>!a.has(ta(u.nullifierHex))).map(u=>({...u.encoded,chainId:u.chainId,network:n.chain,erc20TokenAddress:u.erc20TokenAddress,forwarder:u.forwarder})),steps:BP(c)}}const Ih=(e,t)=>e.tokens.find(n=>n.address.toLowerCase()===t.toLowerCase());function FP(e,t){const n=new Map;for(const r of e){const i=Ih(t,r.erc20TokenAddress);i&&n.set(i.symbol,(n.get(i.symbol)??0n)+BigInt(r.quantity))}return n}const Th=ag({id:56,name:"BNB Smart Chain",blockTime:750,nativeCurrency:{decimals:18,name:"BNB",symbol:"BNB"},rpcUrls:{default:{http:["https://56.rpc.thirdweb.com"]}},blockExplorers:{default:{name:"BscScan",url:"https://bscscan.com",apiUrl:"https://api.bscscan.com/api"}},contracts:{multicall3:{address:"0xca11bde05977b3631167028862be2a173976ca11",blockCreated:15921452}}}),hu="0x000000000022D473030F116dDEE9F6B43aC78BA3",UP=["https://bsc-rpc.publicnode.com","https://bsc-dataseed.bnbchain.org","https://bsc-dataseed1.binance.org"],Bh=()=>ck(UP.map(e=>hk(e,{timeout:12e3}))),Nh=()=>q0({chain:Th,transport:Bh()});async function zP(e,t){const n=Nh(),[r,i,s,o]=await Promise.all([n.readContract({address:t,abi:He,functionName:"balanceOf",args:[e]}),n.getBalance({address:e}),n.readContract({address:t,abi:He,functionName:"allowance",args:[e,hu]}),n.getGasPrice()]);return{tokenBalance:r,gasBalance:i,allowance:s,approvalCost:80000n*o*3n/2n}}async function LP(e,t){const r=await ak({account:e,chain:Th,transport:Bh()}).writeContract({address:t,abi:He,functionName:"approve",args:[hu,fr]});if((await Nh().waitForTransactionReceipt({hash:r,timeout:6e4})).status!=="success")throw new Error("Approval transaction failed");return r}const qd=e=>btoa(String.fromCharCode(...e)),OP=1800,DP={PermitWitnessTransferFrom:[{name:"permitted",type:"TokenPermissions"},{name:"spender",type:"address"},{name:"nonce",type:"uint256"},{name:"deadline",type:"uint256"},{name:"witness",type:"Witness"}],TokenPermissions:[{name:"token",type:"address"},{name:"amount",type:"uint256"}],Witness:[{name:"actionTreeRoot",type:"bytes32"}]};function jP(e){return{domain:{name:"Permit2",chainId:e.chainId,verifyingContract:hu},types:DP,primaryType:"PermitWitnessTransferFrom",message:{permitted:{token:e.token,amount:e.amount},spender:e.spender,nonce:BigInt(`0x${[...e.nonce].map(t=>t.toString(16).padStart(2,"0")).join("")}`),deadline:BigInt(e.deadline),witness:{actionTreeRoot:`0x${e.actionTreeRoot.replace(/^0x/,"")}`}}}}async function KP(e){const t=await au.init(e.chain.transferLogicVerifyingKey),n=e.token.address,{createdResource:r,consumedResource:i,actionTree:s}=t.client.createMintResources({userAddress:e.from.address,forwarderAddress:e.chain.forwarderAddress,token:n,quantity:e.amount,keyring:e.keyring}),o=crypto.getRandomValues(new Uint8Array(32)),a=Math.floor((e.now??Date.now())/1e3)+OP,c=jP({chainId:e.chain.chainId,token:n,amount:e.amount,spender:e.chain.forwarderAddress,nonce:o,deadline:a,actionTreeRoot:s.toWitness()}),u=await e.from.signTypedData(c);return{parameters:t.buildMintParameters({createdResource:r,consumedResource:i},{nonce:qd(o),deadline:a,signature:qd(Ge(u))},e.from.address,n,e.keyring),permit:c,signature:u}}function qP(e){return e.filter(t=>t.tx&&!t.error).sort((t,n)=>BigInt(n.minBuyAmount)>BigInt(t.minBuyAmount)?1:-1)[0]}function HP(e){if(e.expiry)return e.expiry>1e12?e.expiry:e.expiry*1e3}function Hd(e,t,n=Date.now()){const r=HP(e);return n-t<=25e3&&(r===void 0||r-n>=15e3)}const Gd=(e,t)=>({...e,address:e.address,network:t,swapProviders:e.swapProviders});async function Wd(e){const{chain:t,sell:n,buy:r,sellAmount:i,quote:s,resources:o,keyring:a}=e;if(!s.tx)throw new Error("Quote carries no transaction");const c=BigInt(s.minBuyAmount),u=G$({tokenA:n.address,tokenB:r.address,sellAmount:i,minBuyAmount:c,txData:s.tx.data,destinationAddress:s.tx.to,txAmount:BigInt(s.tx.value||"0"),approvalTarget:s.approvalTarget}),d=new O$(await au.init(t.transferLogicVerifyingKey),a,Eh(t));return l=>new _h(d.resolve({senderResources:o,tokenA:Gd(n,t.chain),tokenB:Gd(r,t.chain),swapAmount:i,minBuyAmount:c,calls:u,fee:l})).withAuthorization(a.authorityKeyPair.privateKey).build()}async function Vd(e,t,n=6,r=0n){let i=r,s=e(i);for(let o=0;o<n;o++){const a=await t(s),c=o===0&&r>0n&&i*100n>a*105n;if(i*100n>=a*95n&&!c)return{parameters:s,fee:i};i=a,s=e(i)}throw new Error("Fee did not settle")}function GP(e){const t=e.trim();return ut(t)?{kind:"wallet",address:t}:oh(t)?{kind:"anomapay",payAddress:t}:null}async function Yd(e){const t=Eh(e.chain),n={...e.token,address:e.token.address,network:e.chain.chain,swapProviders:e.token.swapProviders},r=await au.init(e.chain.transferLogicVerifyingKey),i=e.to.kind==="wallet"?{type:"EvmAddress",address:e.to.address,quantity:e.amount,token:n}:{type:"AnomaAddress",userPublicKeys:sh(e.to.payAddress),quantity:e.amount,token:n};return s=>{const o=new lh(r,ou(e.keyring),e.keyring.nullifierKeyPair.nk,t);return o.addReceiver(i),o.addReceiver({type:"AnomaAddress",userPublicKeys:t.feePublicKeys,quantity:s,token:n}),new _h(o.build(e.resources)).withAuthorization(e.keyring.authorityKeyPair.privateKey).build()}}const se=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),It="██████████",J=e=>`${ct(e)} USDT`,ue=e=>se(e.shelf==="stock"?`${e.name} (${e.symbol})`:e.short===e.name?e.short:`${e.name} (${e.short})`),at=(e,t)=>`${mi(e)} ${se(t.short)}`,Gs=e=>String(e).padStart(2,"0"),WP=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],VP=["일요일","월요일","화요일","수요일","목요일","금요일","토요일"],YP=e=>`${e}${e%10===1&&e!==11?"st":e%10===2&&e!==12?"nd":e%10===3&&e!==13?"rd":"th"}`,ZP={b:{tryIt:"🧪 Try it with pretend money",openReal:"Open a real account",otherLang:"한국어",buy:"Buy",sell:"Sell",balance:"💰 Balance",eye:"👁️ Stranger view",alerts:"🔔 Price alerts",plans:"🗓️ Scheduled buys",add:"➕ Add money",out:"📤 Send out",limits:"⚙️ My limits",help:"Help",wallet:"📱 Open my wallet",menu:"← Menu",back:"← Back",practiceOn:"🧪 Practice",practiceOff:"Leave practice",topUp:"+100 pretend USDT",approve:"Approve",approveOnPhone:"Approve on my phone",cancel:"Cancel",again:"Ask for a new price",words:"📝 Write down my 24 words",moveIn:"➡️ Move it into my hidden account",openDeposit:"Open the deposit screen",copyAddress:"📋 Copy the address",openSend:"Open the send screen",seeEye:"👁️ See it as a stranger does",eyeOnPhone:"📱 See it on my phone",publicRecord:"🔎 Open the public record",sellAll:"Sell all",sellHalf:"Sell half",keep:"Keep it",skip:"Skip this time",stopPlan:"Stop this plan",alertMe:"🔔 Alert me instead",newAlert:"+ New alert",newPlan:"+ New scheduled buy",memes:"Memecoins",stocks:"Stocks",coins:"Coins",all:"All",tradeList:"What can I trade?",perTrade:"Per buy",perDay:"Per day",fall:"When it falls",rise:"When it rises",noLimit:"No limit",off:"Off",waitCrowd:"🔔 Tell me when it is a better moment"},practiceTag:`🧪 <i>Practice</i>

`,start:e=>`<b>Everyone sees the trade. No one sees you.</b>

Ordinary trading bots put your wallet address on every trade. Anyone can look it up, follow it and copy you.

Here you trade inside AnomaPay on BNB Chain: memecoins, stocks like Tesla and NVIDIA, BNB, ETH and gold. The public record shows what was traded, not who did it.

I watch prices and speak first, but I cannot move your money. Only your phone can.`+(e?`

<i>This copy of the bot runs in practice mode only.</i>`:""),noAccount:"You have no account here yet. Open a real one, or try it with pretend money first.",practiceOn:e=>`🧪 <b>Practice is on</b>

You have ${ct(e)} pretend USDT. Prices are real, the money is not, and nothing goes on the chain.

Tap a coin to buy it, or type <code>buy 10 PEPE</code>.`,practiceToppedUp:e=>`You now have ${ct(e)} pretend USDT.`,practiceOff:"Practice is off. Your practice money stays where it is: send <code>practice</code> to go back.",accountOpen:`✅ <b>Step 1 of 3 done: your account is open</b>

The key that moves money is on this phone and nowhere else. I hold see-only keys: I can read your balance to warn you in time, but I can never spend it.

<b>Step 2.</b> Write down your 24 words, then put in a little USDT.`,languageSet:"English from now on.",menu:`<b>What would you like to do?</b>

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
I can look and ask. I cannot trade: every order waits for the yellow button on your phone. Telegram keeps chats with bots on its servers, so it could read this one.

<i>AnomaEASY is an independent, open-source project. It is not made by Anoma, AnomaPay, Binance or Telegram, and it takes no fee of its own.</i>`,unclear:`I did not understand that.

Try <code>buy 10 PEPE</code>, <code>sell all PEPE</code> or <code>balance</code>.`,noToken:e=>`${e?`“${se(e)}” is not`:"That is not"} on AnomaPay’s list, so it cannot be traded there.`,notTradable:e=>`${se(e)} can be held and sent inside AnomaPay, but not traded there right now.`,cashToken:"USDT is the money you trade with. Which coin would you like to buy or sell?",noAmount:"How much? For example <code>buy 10 PEPE</code> spends 10 USDT, and <code>alert PEPE -10%</code> waits for a 10% fall.",oldButton:"That button no longer works.",tooFast:"That was a lot at once. Please try again in a few seconds.",yourId:e=>`Your Telegram number is <code>${e}</code>. Whoever runs this bot can put it into OPERATOR_CHAT_ID to be told when something breaks.`,list:(e,t,n)=>`<b>What you can trade</b>

<b>Memecoins</b>
${e}

<b>Binance stock tokens</b>
${t}

<b>Coins</b>
${n}

Everything is paid in USDT on BNB Chain.`,pickCoin:"<b>What would you like to buy?</b>",pickAlertCoin:"🔔 <b>Which coin should I watch?</b>",pickAlertLine:(e,t)=>`${e.emoji} <b>${ue(e)}</b>
Price now ${ke(t)} USDT

How far must it move before I tell you?`,pickPlanCoin:"🗓️ <b>What would you like to buy regularly?</b>",pickPlanAmount:e=>`${e.emoji} <b>${ue(e)}</b>

How much each time?`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${J(t)} of ${ue(e)}</b>

How often should I ask? For another time, type for example <code>buy ${ct(t)} ${se(e.short)} every Friday at 21:30</code>.`,pickAmount:(e,t,n)=>`${e.emoji} <b>${ue(e)}</b>
${t===void 0?"":`Price now ${ke(t)} USDT
`}You have ${J(n)}

How much would you like to spend? Round amounts like these are common, so they stand out less.`,pickSell:"<b>What would you like to sell?</b>",nothingToSell:"You have nothing to sell yet.",pickShare:(e,t,n)=>`${e.emoji} <b>${ue(e)}</b>
You have ${at(t,e)}${n===void 0?"":`, worth ${J(n)}`}

How much would you like to sell?`,notHeld:e=>`You have no ${ue(e)}.`,buyCard:(e,t,n,r,i)=>`<b>Buy ${ue(e)} with ${J(t)}</b>

${e.emoji} about ${at(n,e)}
Price ${ke(r)} USDT

Nothing is bought until you approve${i?" on your phone":""}. This offer ends in 60 seconds.`,sellCard:(e,t,n,r,i,s)=>`<b>Sell ${at(t,e)}</b>${n>=1?" (all of it)":` (${Math.round(n*100)}% of it)`}

💵 about ${J(r)}${i===void 0?"":`
That is ${Ke(i)} against what you paid`}

Nothing is sold until you approve${s?" on your phone":""}. This offer ends in 60 seconds.`,noPrice:e=>`I could not get a price for ${ue(e)} just now. Please try again in a moment.`,refusedMoney:(e,t)=>`You have ${J(e)} to spend, and this order needs ${J(t)}. No order was made.`,refusedTrade:(e,t)=>`You set a limit of ${J(e)} per buy, and this order is ${J(t)}. No order was made.`,refusedDay:(e,t,n)=>`You set a limit of ${J(e)} per day. You have spent ${J(t)} today, and this order would make it ${J(n)}. No order was made.`,orderGone:"I cannot find that order.",orderClosed:"That order is already closed.",orderExpired:"The 60 seconds are over and the price may have moved. Ask for a new one.",orderChanged:"Your balance or your limits changed after I showed this order, so it was not made.",approveOnPhone:"Real orders are approved on your phone: press the button under the order.",cancelled:"Cancelled. Nothing was traded.",sent:(e,t)=>`📨 <b>Your order to ${t} ${ue(e)} is on its way</b>

AnomaPay is making the proof that hides who traded. That takes about a minute.

You can close the phone screen. I will tell you here when it is done.`,unknownOutcome:e=>`⏳ <b>AnomaPay took your ${ue(e)} order, but I cannot see how it ended yet</b>

Please do not order it again now, or it may happen twice. I will tell you here as soon as it shows on the chain.`,failed:e=>`⚠️ <b>The order did not go through</b>

${se(e)}

Send <code>balance</code> in a moment to see what the chain says you have.`,vanished:e=>`⚠️ <b>Your ${ue(e)} order did not show up on the chain within 10 minutes</b>

I treat it as not done and closed it. Send <code>balance</code> to see what the chain says you have.`,bought:(e,t,n)=>`✅ <b>You bought ${at(t,e)}</b> for ${J(n)}`,sold:(e,t,n)=>`✅ <b>You sold ${at(t,e)}</b> for ${J(n)}`,cashLeft:e=>`
You have ${J(e)} left`,soonInBalance:`
Your balance follows as soon as the chain shows it, usually within a minute.`,record:(e,t,n)=>`

👁️ ${t?"In a real trade, this is all everyone else would see":"This is all everyone else sees"}:
<blockquote>Paid  ${se(e.paid)}
Got  ${se(e.got)}
Trader  ${It}</blockquote>`+(n?`
With an ordinary trading bot, your wallet address would stand where the black bar is.`:""),linkLater:"Here is the public record of your last trade. It shows what was traded and when. It does not say who.",arrived:(e,t,n)=>`💵 <b>${J(e)} is in your hidden account</b>

You can use ${J(t)}.`+(n?`

<b>Step 3 of 3.</b> Make a first small trade, for example <code>buy 5 PEPE</code>.`:"")+`

👁️ A stranger can see that this money came in, but not what you do with it. If you trade right away, the two are easy to connect. Later, when others have traded too, it is harder.`,waiting:e=>`📥 <b>${J(e)} has arrived at your deposit address</b>

It is still at an ordinary address that everyone can see. One tap moves it into your hidden account. Only your phone can sign that.`,deposit:e=>`➕ <b>Add money</b>

1. Send USDT on <b>BNB Chain (BEP20)</b> to this address, from an exchange or any wallet:
<code>${se(e)}</code>
2. I tell you here when it arrives.
3. One tap on your phone moves it into the hidden account.

The address is an ordinary one, so a stranger can see what arrives there. After step 3 nobody can see what you do with it.`,depositPractice:"In practice you get pretend money instead of making a deposit. In a real account, this is where your deposit address would be.",withdraw:`📤 <b>Send money out</b>

This happens on your phone, because only your phone can sign.

• To an ordinary address (0x…), a stranger can see the amount and that address.
• To another AnomaPay account, a stranger cannot see who paid whom.

Tip: do not send it back to the wallet you paid in from. That ties the two ends together.`,withdrawPractice:`📤 <b>Send money out</b>

Sending happens on the phone screen. With pretend money nothing leaves, but you can see what a stranger would see: the amount and the address if you send to an ordinary address, and nothing about you if you send to another AnomaPay account.`,balanceUnread:"I have not been able to read your balance yet. Please send <code>balance</code> again in a moment.",balance:(e,t,n)=>`💰 <b>${J(e)}</b>  only you see this

${t.join(`
`)}

👁️ A stranger sees: ${It}${n?`

<i>Read ${n} minutes ago</i>`:""}`,cashLine:e=>`💵 USDT  ${ct(e)}`,holding:(e,t,n,r)=>`${e.emoji} ${se(Ht(e))}  ${at(t,e)}${n===void 0?"  (no price right now)":`, ${J(n)}${r===void 0?"":`, ${Ke(r)}`}`}`,eye:{head:`👁️ <b>You, as a stranger sees you</b>

Balance  ${It}
Coins  ${It}
Name  ${It}`,canFind:`

<b>What a stranger can find</b>`,nothing:`

There is nothing about you on the chain yet.`,in:(e,t)=>`
• ${e}: an address put ${se(t)} into AnomaPay`,out:(e,t)=>`
• ${e}: AnomaPay paid ${se(t)} out to an address`,trade:(e,t)=>`
• ${e}: someone swapped ${se(t.paid)} for ${se(t.got)}. No name.`,practice:`

Practice never reaches the chain, so there is nothing to find. <b>If this had been real money, a stranger could find:</b>`,checked:e=>e?`

🔎 I read your last trade from a public node, and your deposit address does stand in it.`:`

🔎 I read your last trade from a public node and searched all of it for your deposit address. It is not there.`,ask:e=>e==="trade"?`

<b>Could they put the money and the trade together?</b>
`:`

<b>If you traded right now, could they put the two together?</b>
`,level:{easy:"Easily. ",possible:"With some luck. ",hard:"Hardly. "},why:(e,t)=>{const n=Math.max(1,e.minutes??0),r=n<90?`${n} minute${n>1?"s":""}`:`${Math.round(n/60)} hours`,i=t==="trade";switch(e.why){case"nobody-else":return i?`The trade came ${r} after the money went in, and almost nobody else used AnomaPay in between.`:`The money went in ${r} ago, and almost nobody else has used AnomaPay since.`;case"minutes-after":return i?`The trade came only ${r} after the money went in.`:`The money went in only ${r} ago.`;case"same-amount":return"The trade was about as large as the deposit, and that is a hint.";case"few-others":return e.others===void 0?"I could not count how many others were active in between.":`Other people added only ${e.others} hidden records ${i?"in between":"since the money went in"}.`;case"mixed-in":return`Other people added ${e.others} hidden records ${i?"in between":"since the money went in"}, and any of them could be the trader.`;case"no-deposit":return"I have not seen money come in, so I cannot compare."}},better:`

To hide better: wait a while after a deposit, use round amounts, and never send money back to the wallet it came from.`,crowd:(e,t)=>`

Hidden records in AnomaPay on BNB Chain: ${e.toLocaleString("en-US")}, ${t} of them from the last 24 hours.`,rule:`
<i>This is a rule of thumb, not a proof.</i>`},waitCrowdSet:e=>`🔔 I will tell you once enough other people have used AnomaPay since your money went in.${e===void 0?"":` In the last 24 hours they added ${e} hidden records, and I wait for 20, so this can take a while.`}`,goodMoment:e=>`👁️ <b>A better moment to trade</b>

Since your money went in, other people have added ${e} hidden records to AnomaPay. A trade now is harder to connect with you.`,stop:(e,t,n,r,i)=>`📉 <b>${ue(e)} is down ${Ke(t).slice(1)} since you bought it</b>

You paid ${J(n)}, now it is worth ${J(r)}. Your line is −${i}%.

Sell? Nothing is sold until you approve.`,profit:(e,t,n,r,i)=>`📈 <b>${ue(e)} is up ${Ke(t).slice(1)} since you bought it</b>

You paid ${J(n)}, now it is worth ${J(r)}. Your line is +${i}%.

Take the profit? Nothing is sold until you approve.`,kept:e=>`${ue(e)} stays. I will not repeat this alert unless you buy more.`,alerts:e=>`🔔 <b>Price alerts</b>

${e.length?`${e.join(`
`)}

Tap a number to delete it.`:"None yet."}

To add one, type <code>alert BNB above 1000</code> or <code>alert PEPE -10%</code>.`,alertLine:(e,t,n)=>`${e.emoji} ${se(Ht(e))} ${t} ${ke(n)} USDT`,alertSet:(e,t,n)=>`🔔 I will tell you when it happens:
${e}

Now ${ke(t)} USDT, so that is ${Ke(n)} away.`,alertPassed:(e,t)=>`${ue(e)} is already there: ${ke(t)} USDT.`,alertHit:(e,t,n,r)=>`🔔 <b>${ue(e)} reached ${ke(t)} USDT</b>

Now ${ke(n)} USDT, ${Ke(r)} since you set this alert.

Nothing was traded.`,tooManyAlerts:"I keep up to 20 alerts. Please delete one first.",when:e=>{const t=`${Gs(e.hour)}:${Gs(e.minute)}`;return e.every==="day"?`every day at ${t}`:e.every==="week"?`every ${WP[e.weekday??1]} at ${t}`:`every month on the ${YP(e.monthday??1)} at ${t}`},plans:e=>`🗓️ <b>Scheduled buys</b>

${e.length?`${e.join(`
`)}

Tap a number to stop it.`:"None yet."}

To add one, type <code>buy 5 BNB every day at 9</code> or <code>buy 20 Tesla every Monday at 8pm</code>.

I only ask. Every buy still needs your approval.`,planLine:(e,t,n)=>`${e.emoji} ${J(t)} of ${se(Ht(e))}, ${n}`,planSet:(e,t,n)=>`🗓️ I will ask you, and only ask:
${e}

First time: ${t} (${se(n)}). Every buy still needs your approval.`,planDue:(e,t,n,r)=>`🗓️ <b>Time for your scheduled buy</b>

${e.emoji} ${J(t)} of ${ue(e)}, ${n}${r===void 0?"":`
Price now ${ke(r)} USDT`}

Nothing is bought until you approve.`,planSkipped:"Skipped. I will ask again next time.",planStopped:"Stopped. I will not ask for this one again.",tooManyPlans:"I keep up to 10 scheduled buys. Please stop one first.",limit:e=>e===null?"no limit":J(e),rules:e=>`⚙️ <b>My limits</b>

Most per buy: ${e.trade}
Most per day: ${e.day}
Tell me when a coin falls: ${e.fall}
Tell me when a coin rises: ${e.rise}

I refuse orders above your limits. Tap one to change it.`,offWord:"off",ruleAsk:{maxPerTrade:"What is the most one buy may spend? (USDT)",maxPerDay:"What is the most all buys of one day may spend? (USDT)",stopLossPct:"How far may a coin fall below what you paid before I tell you?",takeProfitPct:"How far must a coin rise above what you paid before I tell you?"},ruleSet:`Changed.

`,profile:{short:"Trade on BNB Chain without being watched. The record shows the trade, not you. Unofficial, open source.",about:`Everyone sees the trade. No one sees you.

• Trades run inside AnomaPay, so the chain never names you
• The key that moves money stays on your phone. The bot can only look
• It speaks first: price alerts, scheduled buys, stop and profit lines
• Try everything with pretend money

Independent open-source project, not made by Anoma, AnomaPay or Binance.`,commands:{start:"Menu",buy:"Buy",sell:"Sell",balance:"What I have",stranger:"How a stranger sees me",alerts:"Price alerts",plans:"Scheduled buys",limits:"My limits",practice:"Practice with pretend money",language:"English / 한국어",help:"What you can type"},menuButton:"Wallet"}},XP={b:{tryIt:"🧪 가짜 돈으로 해 보기",openReal:"진짜 계좌 만들기",otherLang:"English",buy:"사기",sell:"팔기",balance:"💰 잔고",eye:"👁️ 남의 눈으로 보기",alerts:"🔔 가격 알림",plans:"🗓️ 예약 매수",add:"➕ 입금",out:"📤 보내기",limits:"⚙️ 내 한도",help:"도움말",wallet:"📱 내 지갑 열기",menu:"← 메뉴",back:"← 뒤로",practiceOn:"🧪 연습",practiceOff:"연습 끝내기",topUp:"가짜 돈 100 USDT 더",approve:"승인",approveOnPhone:"폰에서 승인하기",cancel:"취소",again:"새 가격 받기",words:"📝 24개 단어 적어 두기",moveIn:"➡️ 숨은 계좌로 옮기기",openDeposit:"입금 화면 열기",copyAddress:"📋 주소 복사",openSend:"보내기 화면 열기",seeEye:"👁️ 남의 눈으로 보기",eyeOnPhone:"📱 폰 화면으로 보기",publicRecord:"🔎 공개 기록 열기",sellAll:"전부 팔기",sellHalf:"절반 팔기",keep:"그냥 두기",skip:"이번은 건너뛰기",stopPlan:"예약 끝내기",alertMe:"🔔 사지 말고 알림만",newAlert:"+ 알림 추가",newPlan:"+ 예약 추가",memes:"밈코인",stocks:"주식",coins:"코인",all:"전부",tradeList:"살 수 있는 것 보기",perTrade:"한 번에",perDay:"하루에",fall:"내릴 때",rise:"오를 때",noLimit:"제한 없음",off:"끄기",waitCrowd:"🔔 더 좋은 때 알려 주기"},practiceTag:`🧪 <i>연습</i>

`,start:e=>`<b>거래는 보여도, 당신은 안 보입니다.</b>

보통 거래 봇은 거래마다 내 지갑 주소를 남깁니다. 그 주소만 알면 누구나 내 거래를 찾아보고 따라 살 수 있습니다.

여기서는 BNB Chain의 AnomaPay 안에서 사고팝니다. 밈코인, 테슬라·엔비디아 같은 주식, BNB, ETH, 금까지 됩니다. 공개 기록에는 무엇을 거래했는지만 남고, 누가 했는지는 남지 않습니다.

저는 가격을 지켜보다가 먼저 말을 걸지만, 돈은 못 움직입니다. 돈은 내 폰에서만 움직입니다.`+(e?`

<i>지금 이 봇은 연습 모드로만 돌고 있습니다.</i>`:""),noAccount:"아직 계좌가 없습니다. 진짜 계좌를 만들거나, 가짜 돈으로 먼저 해 보세요.",practiceOn:e=>`🧪 <b>연습을 시작합니다</b>

가짜 돈 ${ct(e)} USDT가 있습니다. 가격은 진짜이고 돈은 가짜입니다. 체인에는 아무것도 올라가지 않습니다.

코인을 누르면 살 수 있습니다. <code>페페 10달러 사</code>라고 보내도 됩니다.`,practiceToppedUp:e=>`가짜 돈이 ${ct(e)} USDT가 됐습니다.`,practiceOff:"연습을 끝냈습니다. 연습 돈은 그대로 두었습니다. <code>연습</code>이라고 보내면 돌아갑니다.",accountOpen:`✅ <b>3단계 중 1단계 끝: 계좌가 생겼습니다</b>

돈을 움직이는 열쇠는 이 폰에만 있습니다. 제가 가진 것은 보기 전용 열쇠입니다. 잔고를 보고 제때 알려 드릴 수는 있어도, 돈을 쓸 수는 없습니다.

<b>2단계.</b> 24개 단어를 적어 두고, USDT를 조금 넣어 보세요.`,languageSet:"이제부터 한국어로 말하겠습니다.",menu:`<b>무엇을 할까요?</b>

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
저는 보고 물어볼 수만 있습니다. 거래는 못 합니다. 모든 주문은 폰의 노란 버튼을 눌러야 나갑니다. 봇과의 대화는 텔레그램 서버에 남으므로, 텔레그램은 이 글을 볼 수 있습니다.

<i>AnomaEASY는 독립적으로 만든 공개 소스 프로젝트입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아니며, 따로 받는 수수료가 없습니다.</i>`,unclear:`무슨 뜻인지 모르겠습니다.

<code>페페 10달러 사</code>, <code>페페 전부 팔아</code>, <code>잔고</code>처럼 보내 보세요.`,noToken:e=>`${e?`“${se(e)}”: `:""}AnomaPay 목록에 없어서 거래할 수 없습니다.`,notTradable:e=>`${se(e)}: AnomaPay 안에 두거나 보낼 수는 있지만, 지금은 거래할 수 없습니다.`,cashToken:"USDT는 거래할 때 쓰는 돈입니다. 어떤 코인을 사거나 팔까요?",noAmount:"얼마나 할까요? <code>페페 10달러 사</code>는 10 USDT어치를 사고, <code>페페 10% 내리면 알려줘</code>는 10% 내리기를 기다립니다.",oldButton:"이 버튼은 이제 쓸 수 없습니다.",tooFast:"한꺼번에 너무 많이 왔습니다. 몇 초 뒤에 다시 해 주세요.",yourId:e=>`내 텔레그램 번호는 <code>${e}</code>입니다. 이 봇을 운영하는 사람은 이 번호를 OPERATOR_CHAT_ID에 넣으면 고장이 났을 때 알림을 받습니다.`,list:(e,t,n)=>`<b>거래할 수 있는 것</b>

<b>밈코인</b>
${e}

<b>바이낸스 주식 토큰</b>
${t}

<b>코인</b>
${n}

값은 모두 BNB Chain의 USDT로 치릅니다.`,pickCoin:"<b>무엇을 살까요?</b>",pickAlertCoin:"🔔 <b>어떤 코인을 지켜볼까요?</b>",pickAlertLine:(e,t)=>`${e.emoji} <b>${ue(e)}</b>
지금 가격 ${ke(t)} USDT

얼마나 움직이면 알려 드릴까요?`,pickPlanCoin:"🗓️ <b>무엇을 정기적으로 살까요?</b>",pickPlanAmount:e=>`${e.emoji} <b>${ue(e)}</b>

한 번에 얼마어치 살까요?`,pickPlanEvery:(e,t)=>`${e.emoji} <b>${ue(e)} ${J(t)}어치</b>

얼마나 자주 물어볼까요? 다른 시간은 <code>매주 금요일 밤 9시 ${se(Ht(e))} ${ct(t)}달러 사줘</code>처럼 보내면 됩니다.`,pickAmount:(e,t,n)=>`${e.emoji} <b>${ue(e)}</b>
${t===void 0?"":`지금 가격 ${ke(t)} USDT
`}가진 돈 ${J(n)}

얼마어치 살까요? 이런 딱 떨어지는 금액은 남들도 많이 써서 덜 눈에 띕니다.`,pickSell:"<b>무엇을 팔까요?</b>",nothingToSell:"아직 팔 것이 없습니다.",pickShare:(e,t,n)=>`${e.emoji} <b>${ue(e)}</b>
가진 양 ${at(t,e)}${n===void 0?"":`, 지금 ${J(n)}`}

얼마나 팔까요?`,notHeld:e=>`${ue(e)}: 가지고 있지 않습니다.`,buyCard:(e,t,n,r,i)=>`<b>${J(t)}로 ${ue(e)} 사기</b>

${e.emoji} 약 ${at(n,e)}
가격 ${ke(r)} USDT

${i?"폰에서 ":""}승인해야 삽니다. 이 가격은 60초 동안만 유효합니다.`,sellCard:(e,t,n,r,i,s)=>`<b>${at(t,e)} 팔기</b>${n>=1?" (전부)":` (가진 것의 ${Math.round(n*100)}%)`}

💵 약 ${J(r)}${i===void 0?"":`
산 값보다 ${Ke(i)}`}

${s?"폰에서 ":""}승인해야 팝니다. 이 가격은 60초 동안만 유효합니다.`,noPrice:e=>`${ue(e)} 가격을 지금 가져오지 못했습니다. 잠시 뒤 다시 해 주세요.`,refusedMoney:(e,t)=>`쓸 수 있는 돈은 ${J(e)}인데 이 주문은 ${J(t)}입니다. 주문을 넣지 않았습니다.`,refusedTrade:(e,t)=>`한 번에 ${J(e)}까지만 사도록 정해 두셨는데 이 주문은 ${J(t)}입니다. 주문을 넣지 않았습니다.`,refusedDay:(e,t,n)=>`하루에 ${J(e)}까지만 사도록 정해 두셨습니다. 오늘 이미 ${J(t)}를 썼고, 이 주문까지 하면 ${J(n)}가 됩니다. 주문을 넣지 않았습니다.`,orderGone:"그 주문을 찾지 못했습니다.",orderClosed:"이미 끝난 주문입니다.",orderExpired:"60초가 지나 가격이 바뀌었을 수 있습니다. 새 가격을 받으세요.",orderChanged:"주문을 보여 드린 뒤에 잔고나 한도가 바뀌어서 이 주문은 넣지 않았습니다.",approveOnPhone:"진짜 주문은 폰에서 승인합니다. 주문 아래 버튼을 눌러 주세요.",cancelled:"취소했습니다. 아무것도 거래하지 않았습니다.",sent:(e,t)=>`📨 <b>${ue(e)} ${t==="buy"?"사는":"파는"} 주문을 보냈습니다</b>

지금 AnomaPay가 누가 거래했는지 가리는 증명을 만들고 있습니다. 1분쯤 걸립니다.

폰 화면은 닫아도 됩니다. 끝나면 여기로 알려 드립니다.`,unknownOutcome:e=>`⏳ <b>AnomaPay가 ${ue(e)} 주문을 받았는데, 어떻게 끝났는지 아직 안 보입니다</b>

지금 다시 주문하지 마세요. 같은 거래가 두 번 될 수 있습니다. 체인에 나타나는 대로 여기로 알려 드립니다.`,failed:e=>`⚠️ <b>주문이 끝까지 가지 못했습니다</b>

${se(e)}

잠시 뒤 <code>잔고</code>라고 보내면 체인에 실제로 있는 값을 보여 드립니다.`,vanished:e=>`⚠️ <b>${ue(e)} 주문이 10분이 지나도 체인에 나타나지 않았습니다</b>

거래되지 않은 것으로 보고 닫았습니다. <code>잔고</code>라고 보내면 체인에 실제로 있는 값을 보여 드립니다.`,bought:(e,t,n)=>`✅ <b>${at(t,e)} 샀습니다</b>
쓴 돈 ${J(n)}`,sold:(e,t,n)=>`✅ <b>${at(t,e)} 팔았습니다</b>
받은 돈 ${J(n)}`,cashLeft:e=>`, 남은 돈 ${J(e)}`,soonInBalance:`
잔고에는 체인에서 확인되는 대로 반영됩니다. 보통 1분 안입니다.`,record:(e,t,n)=>`

👁️ ${t?"진짜 거래였다면 남들에게는 이것만 보입니다":"남들에게는 이것만 보입니다"}
<blockquote>낸 것  ${se(e.paid)}
받은 것  ${se(e.got)}
거래한 사람  ${It}</blockquote>`+(n?`
보통 거래 봇이었다면 검은 줄 자리에 내 지갑 주소가 적혔을 것입니다.`:""),linkLater:"방금 거래의 공개 기록입니다. 무엇을 언제 거래했는지는 나오지만, 누가 했는지는 나오지 않습니다.",arrived:(e,t,n)=>`💵 <b>숨은 계좌에 ${J(e)}가 들어왔습니다</b>

쓸 수 있는 돈은 ${J(t)}입니다.`+(n?`

<b>3단계 중 3단계.</b> 작은 거래를 한 번 해 보세요. 예: <code>페페 5달러 사</code>`:"")+`

👁️ 이 돈이 들어온 것은 남도 볼 수 있지만, 이 돈으로 무엇을 하는지는 못 봅니다. 다만 지금 바로 거래하면 둘을 짝짓기 쉽습니다. 남들도 거래한 뒤라면 어려워집니다.`,waiting:e=>`📥 <b>입금 주소에 ${J(e)}가 도착했습니다</b>

아직은 누구나 볼 수 있는 보통 주소에 있습니다. 한 번만 더 누르면 숨은 계좌로 옮겨집니다. 이 서명은 폰에서만 할 수 있습니다.`,deposit:e=>`➕ <b>입금</b>

1. 거래소나 지갑에서 USDT를 <b>BNB Chain(BEP20)</b>으로 이 주소에 보내세요.
<code>${se(e)}</code>
2. 도착하면 여기로 알려 드립니다.
3. 폰에서 한 번 누르면 숨은 계좌로 옮겨집니다.

이 주소는 보통 주소라서 무엇이 들어왔는지 남도 봅니다. 3번을 마치면 그 돈으로 무엇을 하는지는 아무도 못 봅니다.`,depositPractice:"연습에서는 입금 대신 가짜 돈을 받습니다. 진짜 계좌라면 이 자리에 입금 주소가 나옵니다.",withdraw:`📤 <b>보내기</b>

서명은 폰에서만 할 수 있어서 폰 화면에서 합니다.

• 보통 주소(0x…)로 보내면 금액과 그 주소가 남에게 보입니다.
• 다른 AnomaPay 계좌로 보내면 누가 누구에게 보냈는지 보이지 않습니다.

팁: 돈을 넣었던 그 지갑으로 되돌려 보내지 마세요. 처음과 끝이 이어져 버립니다.`,withdrawPractice:`📤 <b>보내기</b>

보내기는 폰 화면에서 합니다. 가짜 돈은 실제로 나가지 않지만, 남에게 무엇이 보이는지는 그대로 볼 수 있습니다. 보통 주소로 보내면 금액과 주소가 보이고, 다른 AnomaPay 계좌로 보내면 아무것도 보이지 않습니다.`,balanceUnread:"아직 잔고를 읽지 못했습니다. 잠시 뒤 <code>잔고</code>라고 다시 보내 주세요.",balance:(e,t,n)=>`💰 <b>${J(e)}</b>  나만 보는 숫자

${t.join(`
`)}

👁️ 남에게 보이는 것: ${It}${n?`

<i>${n}분 전에 읽은 값입니다</i>`:""}`,cashLine:e=>`💵 USDT  ${ct(e)}`,holding:(e,t,n,r)=>`${e.emoji} ${se(Ht(e))}  ${at(t,e)}${n===void 0?"  (지금 가격 없음)":`, ${J(n)}${r===void 0?"":`, ${Ke(r)}`}`}`,eye:{head:`👁️ <b>남의 눈으로 본 나</b>

잔고  ${It}
가진 코인  ${It}
이름  ${It}`,canFind:`

<b>남이 찾아낼 수 있는 것</b>`,nothing:`

아직 체인에 나에 대한 것은 아무것도 없습니다.`,in:(e,t)=>`
• ${e}: 어떤 주소가 AnomaPay에 ${se(t)} 넣음`,out:(e,t)=>`
• ${e}: AnomaPay에서 어떤 주소로 ${se(t)} 나감`,trade:(e,t)=>`
• ${e}: 누군가 ${se(t.paid)} → ${se(t.got)} 교환. 이름 없음.`,practice:`

연습은 체인에 올라가지 않으니 찾을 것이 없습니다. <b>진짜 돈이었다면 남이 찾아낼 수 있는 것:</b>`,checked:e=>e?`

🔎 마지막 거래의 공개 기록을 읽어 봤더니 내 입금 주소가 들어 있습니다.`:`

🔎 마지막 거래의 공개 기록을 통째로 읽고 내 입금 주소를 찾아봤습니다. 어디에도 없습니다.`,ask:e=>e==="trade"?`

<b>들어온 돈과 거래를 짝지을 수 있을까요?</b>
`:`

<b>지금 바로 거래하면 둘을 짝지을 수 있을까요?</b>
`,level:{easy:"쉽습니다. ",possible:"운이 좋으면 할 수 있습니다. ",hard:"어렵습니다. "},why:(e,t)=>{const n=Math.max(1,e.minutes??0),r=n<90?`${n}분`:`${Math.round(n/60)}시간`,i=t==="trade";switch(e.why){case"nobody-else":return i?`돈이 들어가고 ${r} 뒤에 거래가 있었는데, 그사이 AnomaPay를 쓴 다른 사람이 거의 없습니다.`:`돈이 들어간 지 ${r} 됐고, 그 뒤로 AnomaPay를 쓴 다른 사람이 거의 없습니다.`;case"minutes-after":return i?`돈이 들어가고 겨우 ${r} 뒤에 거래가 있었습니다.`:`돈이 들어간 지 겨우 ${r} 됐습니다.`;case"same-amount":return"거래 금액이 들어온 금액과 거의 같아서 단서가 됩니다.";case"few-others":return e.others===void 0?"그사이 다른 사람이 얼마나 썼는지 세지 못했습니다.":`${i?"그사이":"돈이 들어간 뒤로"} 다른 사람들이 남긴 숨은 기록이 ${e.others}개뿐입니다.`;case"mixed-in":return`${i?"그사이":"돈이 들어간 뒤로"} 다른 사람들이 숨은 기록을 ${e.others}개 남겼고, 그중 누구든 거래한 사람일 수 있습니다.`;case"no-deposit":return"들어온 돈을 본 적이 없어서 비교할 수 없습니다."}},better:`

더 잘 숨으려면: 입금하고 시간을 두고, 딱 떨어지는 금액을 쓰고, 돈이 온 지갑으로는 되돌려 보내지 마세요.`,crowd:(e,t)=>`

BNB Chain의 AnomaPay에 있는 숨은 기록: ${e.toLocaleString("en-US")}개, 그중 최근 24시간에 ${t}개.`,rule:`
<i>어림셈이지 증명은 아닙니다.</i>`},waitCrowdSet:e=>`🔔 돈이 들어간 뒤로 다른 사람들이 충분히 쓰면 알려 드리겠습니다.${e===void 0?"":` 최근 24시간에 늘어난 숨은 기록은 ${e}개이고 20개를 기다리니, 시간이 좀 걸릴 수 있습니다.`}`,goodMoment:e=>`👁️ <b>거래하기 더 좋은 때입니다</b>

돈이 들어온 뒤로 다른 사람들이 AnomaPay에 숨은 기록을 ${e}개 남겼습니다. 지금 거래하면 나와 짝짓기가 더 어렵습니다.`,stop:(e,t,n,r,i)=>`📉 <b>${ue(e)}, 산 값보다 ${Ke(t).slice(1)} 내렸습니다</b>

산 값 ${J(n)}, 지금 ${J(r)}. 정해 둔 선은 −${i}%입니다.

팔까요? 승인하기 전에는 아무것도 팔지 않습니다.`,profit:(e,t,n,r,i)=>`📈 <b>${ue(e)}, 산 값보다 ${Ke(t).slice(1)} 올랐습니다</b>

산 값 ${J(n)}, 지금 ${J(r)}. 정해 둔 선은 +${i}%입니다.

이익을 챙길까요? 승인하기 전에는 아무것도 팔지 않습니다.`,kept:e=>`${ue(e)}: 그대로 둡니다. 더 사기 전에는 같은 알림을 보내지 않습니다.`,alerts:e=>`🔔 <b>가격 알림</b>

${e.length?`${e.join(`
`)}

번호를 누르면 지워집니다.`:"아직 없습니다."}

<code>비앤비 1000 넘으면 알려줘</code>, <code>페페 10% 내리면 알려줘</code>처럼 보내면 추가됩니다.`,alertLine:(e,t,n)=>`${e.emoji} ${se(Ht(e))} ${ke(n)} USDT ${t==="above"?"이상":"이하"}`,alertSet:(e,t,n)=>`🔔 이렇게 되면 알려 드리겠습니다.
${e}

지금은 ${ke(t)} USDT라서 ${Ke(n)} 남았습니다.`,alertPassed:(e,t)=>`${ue(e)}: 이미 그 가격입니다. 지금 ${ke(t)} USDT입니다.`,alertHit:(e,t,n,r)=>`🔔 <b>${ue(e)}, ${ke(t)} USDT에 닿았습니다</b>

지금 ${ke(n)} USDT, 알림을 건 뒤로 ${Ke(r)}.

아무것도 거래하지 않았습니다.`,tooManyAlerts:"알림은 20개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.",when:e=>{const t=`${Gs(e.hour)}:${Gs(e.minute)}`;return e.every==="day"?`매일 ${t}`:e.every==="week"?`매주 ${VP[e.weekday??1]} ${t}`:`매달 ${e.monthday??1}일 ${t}`},plans:e=>`🗓️ <b>예약 매수</b>

${e.length?`${e.join(`
`)}

번호를 누르면 끝납니다.`:"아직 없습니다."}

<code>매일 9시 비앤비 5달러 사줘</code>, <code>매주 월요일 저녁 8시 테슬라 20달러</code>처럼 보내면 추가됩니다.

저는 물어보기만 합니다. 살 때마다 승인이 필요합니다.`,planLine:(e,t,n)=>`${e.emoji} ${se(Ht(e))} ${J(t)}어치, ${n}`,planSet:(e,t,n)=>`🗓️ 때가 되면 물어보겠습니다. 물어보기만 합니다.
${e}

첫 번째: ${t} (${se(n)}). 살 때마다 승인이 필요합니다.`,planDue:(e,t,n,r)=>`🗓️ <b>예약한 매수 시간입니다</b>

${e.emoji} ${ue(e)} ${J(t)}어치, ${n}${r===void 0?"":`
지금 가격 ${ke(r)} USDT`}

승인하기 전에는 아무것도 사지 않습니다.`,planSkipped:"이번은 건너뜁니다. 다음 때에 다시 물어보겠습니다.",planStopped:"끝냈습니다. 이 예약은 다시 묻지 않습니다.",tooManyPlans:"예약은 10개까지 걸 수 있습니다. 먼저 하나를 끝내 주세요.",limit:e=>e===null?"제한 없음":J(e),rules:e=>`⚙️ <b>내 한도</b>

한 번에 최대: ${e.trade}
하루에 최대: ${e.day}
코인이 내릴 때 알림: ${e.fall}
코인이 오를 때 알림: ${e.rise}

한도를 넘는 주문은 받지 않습니다. 바꿀 것을 누르세요.`,offWord:"꺼짐",ruleAsk:{maxPerTrade:"한 번에 최대 얼마까지 살 수 있게 할까요? (USDT)",maxPerDay:"하루에 최대 얼마까지 살 수 있게 할까요? (USDT)",stopLossPct:"산 값보다 얼마나 내리면 알려 드릴까요?",takeProfitPct:"산 값보다 얼마나 오르면 알려 드릴까요?"},ruleSet:`바꿨습니다.

`,profile:{short:"남이 못 보는 BNB Chain 거래 봇. 기록에는 거래만 남고 나는 안 남습니다. 비공식, 공개 소스.",about:`거래는 보여도, 당신은 안 보입니다.

• AnomaPay 안에서 사고팔아 체인에 누가 했는지 남지 않습니다
• 돈을 움직이는 열쇠는 폰에만 있습니다. 봇은 볼 수만 있습니다
• 가격 알림, 예약 매수, 손절·익절 선에 닿으면 먼저 말을 겁니다
• 가짜 돈으로 전부 해 볼 수 있습니다

독립적으로 만든 공개 소스 프로젝트이며 Anoma, AnomaPay, Binance가 만든 것이 아닙니다.`,commands:{start:"메뉴",buy:"사기",sell:"팔기",balance:"내가 가진 것",stranger:"남의 눈으로 본 나",alerts:"가격 알림",plans:"예약 매수",limits:"내 한도",practice:"가짜 돈으로 연습",language:"한국어 / English",help:"쓸 수 있는 말"},menuButton:"지갑"}},JP={en:ZP,ko:XP};class he extends Error{constructor(t){super(Object.values(t).join(" ")),this.problem=t,this.name="Trouble"}}function Rt(e,t){const n=ph[t].trouble;if(e instanceof he){const s=e.problem;switch(s.code){case"listed":return n.listed(se(s.coin));case"failed":return n.failed(se(s.reason));case"notEnough":return n.notEnough(se(s.coin),s.have);case"feeShort":return n.feeShort(se(s.fee));case"orderOutdated":return n.orderOutdated(se(s.coin),s.have,s.wanted);default:return n[s.code]}}if(e instanceof Bi)return n.pending;if(e instanceof fh)return n.short;if(e instanceof Hn)return e.regionBlocked?n.region:n.server(e.status,typeof e.body=="object"&&e.body?se(JSON.stringify(e.body).slice(0,200)):"");const r=e?.shortMessage,i=typeof r=="string"?r:e instanceof Error?e.message:String(e);return/Failed to fetch|NetworkError|Load failed/i.test(i)?n.offline:/^Not a plain number/.test(i)?n.number:se(i)}const es=[];function pe(e){es.push(`${new Date().toISOString().slice(11,23)} ${e}`),es.length>400&&es.shift()}const Zd=()=>es.join(`
`),Xd=async(e,t)=>{const n=new URL(String(e instanceof Request?e.url:e)),r=`${t?.method??"GET"} ${n.host}${n.pathname}`,i=performance.now();try{const s=await fetch(e,t),o=Math.round(performance.now()-i);return s.ok?pe(`${r} -> ${s.status} (${o} ms)`):pe(`${r} -> ${s.status} (${o} ms) ${(await s.clone().text()).slice(0,600)}`),s}catch(s){throw pe(`${r} -> no answer: ${String(s)}`),s}},QP=["pending","validating","proofGeneration","broadcast"],Jd=60,Qd=e=>`${e.nonce}:${e.randSeed}`;class Mh{constructor(t){this.seed=t,this.keyring=kP(t),this.depositAccount=vP(t),this.payAddress=xP(this.keyring)}practice=!1;keyring;depositAccount;payAddress;backend=new Ch(void 0,Xd);indexer=new _P(void 0,Xd);chainPromise;registered=!1;justSpent=new Map;patience={total:3e5,pause:2e3};forServer(){return{payAddress:this.payAddress,depositAddress:this.depositAccount.address,viewKeys:ea(this.keyring)}}chain(){return this.chainPromise??=this.backend.settings().then(t=>za(t,wh)),this.chainPromise.catch(()=>this.chainPromise=void 0),this.chainPromise}token(t,n){const r=t.tokens.find(i=>i.symbol===n);if(!r)throw new he({code:"listed",coin:n});return r}async register(){if(this.registered)return;const t=ea(this.keyring);await this.indexer.addKeys(t.discoveryPublicKey,t.discoveryPrivateKey),this.registered=!0}async balances(){const t=await this.chain(),n=ea(this.keyring),{unspent:r,steps:i}=await RP(this.indexer,n,t),o=(await this.indexer.syncStatus(n.discoveryPrivateKey).catch(()=>[])).find(f=>f.chain_id===t.chainId),{usable:a,settling:c}=this.usable(r),u=FP(a,t),d=f=>{const _=Number(en(u.get(f.symbol)??0n,this.token(t,f.symbol).decimals));return Math.abs(_-f.amount)<=_*1e-6},l=new Map(NP(i).filter(d).map(f=>[f.symbol,f.cost]));return{bySymbol:u,unspent:a,synced:o?o.synced:!0,settling:c,past:i,costs:l}}usable(t){const n=Date.now();for(const[i,s]of this.justSpent)n-s>10*6e4&&this.justSpent.delete(i);const r=t.filter(i=>!this.justSpent.has(Qd(i)));return{usable:r,settling:r.length!==t.length}}async waiting(t){return zP(this.depositAccount.address,t.address)}async send(t,n,r,i={}){r("sending",0);const s=this.backend.estimateDuration(t.chain,n).catch(()=>Jd),o=n.resources.flatMap(f=>"consumed"in f?[Qd(f.consumed.resource)]:[]),a=()=>o.forEach(f=>this.justSpent.set(f,Date.now())),{requestId:c}=await this.backend.submit(t.chain,n).catch(f=>{throw f instanceof Hn&&![502,504].includes(f.status)?f:(pe(`no answer to the request, outcome not known (${String(f)})`),a(),new Bi("(no answer)"))}),u=Date.now();pe(`request accepted: ${c}`),a(),i.accepted?.(c);const d=await Promise.race([s,new Promise(f=>setTimeout(()=>f(Jd),1e3))]);pe(`request ${c}: AnomaPay expects about ${d} s`),r("pending",d);let l;try{l=await this.backend.waitFor(c,this.patience.total,this.patience.pause,f=>{pe(`request ${c}: ${f} after ${Math.round((Date.now()-u)/1e3)} s`);const _=QP.find(p=>p===f);_&&r(_)})}catch(f){throw pe(`request ${c}: outcome not known (${String(f)})`),f}if(pe(`request ${c}: finished after ${Math.round((Date.now()-u)/1e3)} s`),pe(`request ${c}: ${l.status} ${l.transactionHash??""} ${l.error??""}`),l.status!=="completed"){for(const f of o)this.justSpent.delete(f);throw new he({code:"failed",reason:l.error??""})}return{txHash:l.transactionHash}}async deposit(t,n,r,i={}){const s=await this.chain();await this.register(),r("checking");const o=await this.waiting(t);if(o.tokenBalance<n)throw new he({code:"depositShort"});if(o.allowance<n){if(o.gasBalance<o.approvalCost)throw new he({code:"noGas"});r("allowing");const c=await LP(this.depositAccount,t.address);pe(`approval tx: ${c}`),r("allow-seen",15);const u=Date.now();let d=!1;for(let l=0;l<30&&!(d=!!await this.backend.receipt(s.chain,c).catch(()=>{}));l++)await new Promise(f=>setTimeout(f,1e3));pe(`approval ${d?"seen by AnomaPay":"not confirmed by AnomaPay, going on"} after ${Math.round((Date.now()-u)/1e3)} s`)}r("signing");const{parameters:a}=await KP({chain:s,token:t,amount:n,keyring:this.keyring,from:this.depositAccount});return this.send(s,a,r,i)}async quote(t,n,r){const i=await this.chain(),{quotes:s}=await this.backend.swapQuote(i.chain,{sellToken:t.address,buyToken:n.address,sellAmount:r,taker:i.genericCallForwarderAddress});pe(`quotes: ${s.map(a=>`${a.provider}=${a.error?.message??a.minBuyAmount}`).join(", ")||"none"}`);const o=qP(s);if(!o)throw new he({code:s.some(a=>a.error?.message?.includes("InsufficientLiquidity"))?"noLiquidity":"noQuote"});return o}enough(t,n,r){if(n<=0n)throw new he({code:"badAmount"});if(n>r)throw new he({code:"notEnough",coin:t.symbol,have:xt(r,t.decimals,6)})}async fit(t,n,r,i){const s=n==="all"?r:n;this.enough(t,s,r);const o=await i(s,0n);if(s+o.fee<=r)return{...o,amount:s};if(n!=="all")throw new he({code:"feeShort",fee:`${xt(o.fee,t.decimals,6)} ${t.symbol}`});const a=d=>{if(d>=r)throw new he({code:"nothingLeft"});return r-d};let c=o.fee;for(let d=0;d<3;d++){const l=a(c),f=await i(l,c);if(c*100n>=f.fee*95n&&c*100n<=f.fee*105n)return{...f,fee:c,amount:l};c=f.fee}const u=a(c*110n/100n);return{...await i(u,0n),amount:u}}async prepareSwap(t,n,r,i){const s=await this.chain(),o=Hr(t.address,i.unspent),{amount:a,quote:c,fee:u}=await this.fit(t,r,i.bySymbol.get(t.symbol)??0n,async(d,l)=>{const f=await this.quote(t,n,d),_=await Wd({chain:s,sell:t,buy:n,sellAmount:d,quote:f,resources:o,keyring:this.keyring});return{quote:f,fee:await this.backend.estimateFee(s.chain,t.address,_(l))}});return{sellAmount:a,quote:c,fee:u}}async swap(t,n,r,i,s,o,a={}){const c=await this.chain();o("signing");const u=await Wd({chain:c,sell:t,buy:n,sellAmount:r,quote:i,resources:Hr(t.address,s),keyring:this.keyring}),{parameters:d,fee:l}=await Vd(u,f=>this.backend.estimateFee(c.chain,t.address,f),6,a.feeHint??0n);return pe(`swap fee: ${l} (smallest unit of ${t.symbol}), records: ${d.resources.length}`),this.send(c,d,o,a)}async prepareSend(t,n,r,i){if(r.kind==="anomapay"&&r.payAddress===this.payAddress)throw new he({code:"ownAddress"});const s=await this.chain(),o=Hr(t.address,i.unspent);return this.fit(t,n,i.bySymbol.get(t.symbol)??0n,async(a,c)=>{const u=await Yd({chain:s,token:t,amount:a,to:r,resources:o,keyring:this.keyring});return{fee:await this.backend.estimateFee(s.chain,t.address,u(c))}})}async sendOut(t,n,r,i,s,o={}){if(r.kind==="anomapay"&&r.payAddress===this.payAddress)throw new he({code:"ownAddress"});const a=await this.chain();s("signing");const c=await Yd({chain:a,token:t,amount:n,to:r,resources:Hr(t.address,i),keyring:this.keyring}),{parameters:u,fee:d}=await Vd(c,l=>this.backend.estimateFee(a.chain,t.address,l),6,o.feeHint??0n);return pe(`transfer fee: ${d} (smallest unit of ${t.symbol}), records: ${u.resources.length}`),this.send(a,u,s,o)}}let Ws;const Xr=()=>Ws,Ri=()=>void(Ws=void 0),Vs=new Map,Rh=(e,t)=>void Vs.set(e,t),Gi=()=>Vs.forEach((e,t)=>t.live?e():Vs.delete(t));function mu(e){const t=Date.now(),n={...e,stage:"signing",startedAt:t,expect:0,since:0,accepted:!1};Ws=n,Xo(!0);const r=setInterval(Gi,1e3),i=(o,a)=>{n.stage=o,a!==void 0&&(n.expect=a,n.since=a>0?Date.now():0),Gi()},s=()=>{n.accepted=!0,Xo(!1),Gi()};return e.run(i,{accepted:s}).then(o=>{const a=Math.max(1,Math.round((Date.now()-t)/1e3));n.end={ok:!0,seconds:a,...e.finish(o,a)},Ae("success")}).catch(o=>{pe(`failed: ${o instanceof Error?`${o.name}: ${o.message}`:String(o)}`);const a=o instanceof Bi;n.end={ok:!1,error:o,pending:a},e.fail?.(o,a),Ae("error")}).finally(()=>{clearInterval(r),Xo(!1),Gi(),Ws===n&&Vs.size===0&&(bi(n.end?.ok?`${le("check",18,3)} ${P().receipt.toast(n.end.said)}`:n.end?.pending?P().pending.head:P().failed.head),n.end?.ok&&Ri())}),n}const eA=["https://bsc.rpc.sentio.xyz","https://bsc.api.pocket.network"],tA="0xc44956d1";class nA{constructor(t,n=(s,o)=>fetch(s,o),r=eA,i=Date.now){this.adapter=t,this.fetchFn=n,this.nodes=r,this.now=i}last;async ask(t,n){let r;for(const i of this.nodes){const s=new AbortController,o=setTimeout(()=>s.abort(),8e3);try{const a=await this.fetchFn(i,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({jsonrpc:"2.0",id:1,method:t,params:n}),signal:s.signal}),c=await a.json();if(c.result!==void 0&&c.result!==null)return c.result;r=new Error(c.error?.message??`no answer (${a.status})`)}catch(a){r=a}finally{clearTimeout(o)}}throw r}countAt=async t=>Number(BigInt(await this.ask("eth_call",[{to:this.adapter,data:tA},`0x${t.toString(16)}`])));timeOf=async t=>Number(BigInt((await this.ask("eth_getBlockByNumber",[`0x${t.toString(16)}`,!1])).timestamp))*1e3;async read(){if(this.last&&this.now()-this.last.crowd.at<6e5)return this.last.crowd;const t=Number(BigInt(await this.ask("eth_blockNumber",[]))),[n,r]=await Promise.all([this.timeOf(t),this.timeOf(t-19e4)]),i=(n-r)/19e4,s=d=>t-Math.round(d/i),[o,a,c]=await Promise.all([this.countAt(t),this.countAt(s(864e5)),this.countAt(s(7*864e5))]),u={total:o,day:o-a,week:o-c,at:this.now()};return this.last={crowd:u,head:t,headAt:n,msPerBlock:i},u}async between(t,n){await this.read();const{head:r,headAt:i,msPerBlock:s}=this.last,o=6e5,a=d=>Math.min(r,r-Math.round((i-d)/s)),[c,u]=await Promise.all([this.countAt(a(Math.floor(t/o)*o)),this.countAt(a(Math.ceil(n/o)*o))]);return Math.max(0,u-c)}}function rA(e){return/^ko\b/i.test(e??"")?"ko":"en"}class Fh{constructor(t,n=(s,o)=>fetch(s,o),r=2e4,i=Date.now){this.chain=t,this.fetchFn=n,this.maxAgeMs=r,this.now=i}cache=new Map;readAt=-1/0;reading;async prices(t){return Object.fromEntries(Object.entries(await this.market(t)).map(([n,r])=>[n,r.price]))}async market(t){t.length&&this.readAt<this.now()-this.maxAgeMs&&await(this.reading??=this.readAll().finally(()=>this.reading=void 0));const n={};for(const r of t){const i=this.cache.get(r);i&&i.at>=this.now()-3e5&&(n[r]={price:i.price,day:i.day})}return n}async readAll(){const t=Array.from({length:Math.ceil(this.chain.tokens.length/30)},(r,i)=>this.chain.tokens.slice(i*30,i*30+30));(await Promise.all(t.map(r=>this.read(r)))).every(Boolean)&&(this.readAt=this.now())}async read(t){const n=await this.fetchFn(`https://api.dexscreener.com/tokens/v1/bsc/${t.map(i=>i.address).join(",")}`);if(!n.ok)return!1;const r=new Map;for(const i of await n.json()){const s=i.baseToken.address.toLowerCase(),o=Number(i.priceUsd),a=i.liquidity?.usd??0;o>0&&a>=(r.get(s)?.liquidity??0)&&r.set(s,{price:o,liquidity:a,day:i.priceChange?.h24})}for(const i of t){const s=r.get(i.address.toLowerCase());s&&this.cache.set(i.symbol,{price:s.price,day:s.day,at:this.now()})}return!0}}function iA(e,t,n){const r=[...t.bySymbol].flatMap(([a,c])=>{const u=e.tokens.find(f=>f.symbol===a);if(!u||c<=0n)return[];const d=Number(en(c,u.decimals));if(a===ie)return[{symbol:a,token:u,units:c,amount:d,price:1,value:d}];const l=n[a];return[{symbol:a,token:u,units:c,amount:d,price:l?.price,day:l?.day,value:l&&d*l.price,cost:t.costs.get(a)}]});r.sort((a,c)=>+(c.symbol===ie)-+(a.symbol===ie)||(c.value??-1)-(a.value??-1));const i=r.filter(a=>a.cost&&a.value!==void 0),s=i.reduce((a,c)=>a+c.cost,0),o=i.reduce((a,c)=>a+c.value,0)-s;return{holdings:r,total:r.reduce((a,c)=>a+(c.value??0),0),unpriced:r.some(a=>a.value===void 0),profit:s>0?{money:o,pct:o/s*100}:void 0}}const ef=100,Jr=.026;function sA(e){return Uh({cash:0,positions:[],trail:[]},e)}function Uh(e,t){return{...e,cash:e.cash+ef,trail:_u(e.trail,{kind:"in",at:t,got:{symbol:ie,amount:ef}})}}const zh=(e,t)=>t===ie?e.cash:e.positions.find(n=>n.symbol===t)?.amount??0,Lh=(e,t,n)=>e==="buy"?Math.max(0,t-Jr)/n:Math.max(0,t*n-Jr);function oA(e,t,n,r,i,s){const o=t==="buy"?ie:n,a=zh(e,o),c=r>a&&r<=a*(1+1e-9)?a:r;if(!(c>0)||c>a)throw new Error("not-enough");const u=Lh(t,c,i),d=t==="buy"?u:c,l=t==="buy"?c:u;return{received:u,book:{...e,cash:e.cash+(t==="buy"?-c:u),positions:Hs(e.positions,{side:t,symbol:n,amount:d,cash:l}),trail:_u(e.trail,{kind:"trade",at:s,paid:{symbol:o,amount:c},got:{symbol:t==="buy"?n:ie,amount:u}})}}}function aA(e,t,n,r,i,s=0){const o=zh(e,t),a=n+s;if(!(n>0)||s<0||a>o*(1+1e-9))throw new Error("not-enough");return{...e,cash:t===ie?Math.max(0,e.cash-a):e.cash,positions:t===ie?e.positions:Hs(e.positions,{side:"sell",symbol:t,amount:a,cash:0}),trail:r?_u(e.trail,{kind:"out",at:i,paid:{symbol:t,amount:n}}):e.trail}}class bu{async ask(t){const{status:n,data:r}=await We("/api/practice",t);if(n===200)return r;throw new he({code:r.error==="no-price"?"noQuote":r.error==="not-enough"?"short":"practiceOver"})}async read(){const{data:t}=await We("/api/me");if(!t.practice)throw new he({code:"practiceOver"});return t.practice}async top(){await this.ask({do:"top"})}async trade(t,n,r){return(await this.ask({do:"trade",side:t,symbol:n,amount:r})).received??0}async send(t,n,r,i){await this.ask({do:"send",symbol:t,amount:n,fee:r,open:i})}}const tf="practice-v1";class Oh{async read(){try{const t=JSON.parse(localStorage.getItem(tf)??"");if(typeof t.cash=="number"&&Array.isArray(t.positions))return t}catch{}return this.write(sA(Date.now()))}write(t){return localStorage.setItem(tf,JSON.stringify(t)),t}async top(){this.write(Uh(await this.read(),Date.now()))}async trade(t,n,r,i){const{book:s,received:o}=oA(await this.read(),t,n,r,i,Date.now());return this.write(s),o}async send(t,n,r,i){this.write(aA(await this.read(),t,n,i,Date.now(),r))}}const nf=[["signing",450],["sending",550],["proofGeneration",1700],["broadcast",900]],zr=(e,t)=>Number(en(e,t.decimals)),na=(e,t)=>xo(Math.max(0,e*(1-1e-12)).toFixed(Math.min(t.decimals,12)),t.decimals);class yi{constructor(t,n=new Fh(za(Od))){this.books=t,this.market=n}practice=!0;pace=1;settings=za(Od);async chain(){return this.settings}token(t,n){const r=t.tokens.find(i=>i.symbol===n);if(!r)throw new he({code:"listed",coin:n});return r}async balances(){const t=await this.books.read(),n=[{symbol:ie,amount:t.cash},...t.positions].filter(r=>r.amount>1e-9&&this.settings.tokens.some(i=>i.symbol===r.symbol));return{bySymbol:new Map(n.map(r=>[r.symbol,na(r.amount,this.token(this.settings,r.symbol))])),unspent:[],synced:!0,settling:!1,past:t.trail??[],costs:new Map(t.positions.filter(r=>r.cost>0).map(r=>[r.symbol,r.cost]))}}async priceOf(t){if(t.symbol===ie)return 1;const n=(await this.market.market([t.symbol]).catch(()=>({})))[t.symbol]?.price;if(!n)throw new he({code:"noQuote"});return n}feeIn(t,n){return na(Jr/n,t)}amountOf(t,n,r){const i=r.bySymbol.get(t.symbol)??0n,s=n==="all"?i:n;if(s<=0n)throw new he({code:"badAmount"});if(s>i)throw new he({code:"notEnough",coin:t.symbol,have:xt(i,t.decimals,6)});return{have:i,amount:s}}async prepareSwap(t,n,r,i){const{amount:s}=this.amountOf(t,r,i),o=t.symbol===ie,a=await this.priceOf(o?n:t),c=na(Lh(o?"buy":"sell",zr(s,t),a),n);if(c<=0n)throw new he({code:"nothingLeft"});return{sellAmount:s,quote:{provider:"DexScreener",buyAmount:c.toString(),minBuyAmount:c.toString()},fee:this.feeIn(t,o?1:a)}}async play(t,n,r){let i;t("signing",nf.reduce((s,[,o])=>s+o,0)*this.pace/1e3);for(const[s,o]of nf)t(s),await new Promise(a=>setTimeout(a,o*this.pace)),s==="sending"&&(i=await r(),n.accepted?.("practice"));return{received:i}}async swap(t,n,r,i,s,o,a={}){const c=t.symbol===ie,u=zr(r,t),d=zr(BigInt(i.minBuyAmount),n),l=c?Math.max(0,u-Jr)/d:(d+Jr)/u;return this.play(o,a,()=>this.books.trade(c?"buy":"sell",c?n.symbol:t.symbol,u,l))}approve(t,n,r={}){return this.play(n,r,async()=>{const{status:i,data:s}=await We(`/api/order/${encodeURIComponent(t)}/approve`,{});if(i!==200)throw new he({code:"orderClosed"});return s.received})}async prepareSend(t,n,r,i){const{have:s,amount:o}=this.amountOf(t,n,i),a=this.feeIn(t,await this.priceOf(t));if(o+a<=s)return{amount:o,fee:a};if(n!=="all")throw new he({code:"feeShort",fee:`${xt(a,t.decimals,6)} ${t.symbol}`});if(a>=s)throw new he({code:"nothingLeft"});return{amount:s-a,fee:a}}async sendOut(t,n,r,i,s,o={}){return this.play(s,o,async()=>{await this.books.send(t.symbol,zr(n,t),zr(o.feeHint??0n,t),r.kind==="wallet")})}}const Dh="seed-v1",jh="lang-v1",Ka="practising-v1",Kh="words-checked-v1";function pu(e){O.me=e,O.lang=e.lang,document.documentElement.lang=e.lang}async function cA(){if(O.lang=rA(localStorage.getItem(jh)??eP()),document.documentElement.lang=O.lang,Ie){const{status:e,data:t}=await We("/api/me").catch(()=>({status:0,data:{}}));e===200&&pu(t),O.me?.practising&&(O.practice=new yi(new bu))}else localStorage.getItem(Ka)&&(O.practice=new yi(new Oh))}async function qh(e){O.lang=e,document.documentElement.lang=e,localStorage.setItem(jh,e),Ie&&await We("/api/settings",{lang:e}).catch(()=>{})}async function uA(e,t){const{status:n,data:r}=await We("/api/settings",{rules:{[e]:t}});n===200&&pu(r)}async function Hh(e){if(Ie){const{status:t,data:n}=await We("/api/practice",{do:e?"on":"off"});if(t!==200)throw new Error(`HTTP ${t}`);pu(n),O.practice=e?new yi(new bu):null}else e?localStorage.setItem(Ka,"1"):localStorage.removeItem(Ka),O.practice=e?new yi(new Oh):null}async function dA(e){const t=new Mh(e);return O.kept=await tP(Dh,$e(e)),O.wallet=t,t}async function yu(e=!1){if(!Ie||!O.wallet||!e&&O.me?.payAddress===O.wallet.payAddress)return;const{status:t,data:n}=await We("/api/account",{...O.wallet.forServer(),replace:e}).catch(()=>({status:0,data:{}}));if(t===409)return n.payAddress??"";t!==200&&pe(`bot did not take the account: HTTP ${t}`)}const qa="expecting-v1",Gh=e=>e?localStorage.setItem(qa,String(Date.now())):localStorage.removeItem(qa),fA=()=>Date.now()-Number(localStorage.getItem(qa)??0)<3*864e5,Wh=e=>e.payAddress.slice(-12),Vh=()=>!!O.wallet&&localStorage.getItem(Kh)===Wh(O.wallet),Yh=()=>O.wallet&&localStorage.setItem(Kh,Wh(O.wallet)),rf=new WeakMap;function Zh(e){let t=rf.get(e);return t||rf.set(e,t={prices:new Fh(e),crowd:new nA(e.protocolAdapterAddress)}),t}const gu=(e,t)=>Zh(e).prices.market(t).catch(()=>({}));let Et;function gi(e=0){const t=vo();if(Et?.purse===t&&Date.now()-Et.at<e)return Et.look;const n=async()=>{const i=await t.chain(),s=await t.balances(),o=await gu(i,[...s.bySymbol.keys()].filter(a=>a!==ie));return{chain:i,bal:s,picture:iA(i,s,o)}},r={purse:t,at:Date.now(),look:n(),known:Et?.purse===t?Et.known:void 0};return Et=r,r.look.then(i=>r.known=i).catch(()=>r.at=0),r.look}const Gn=()=>void(Et&&(Et.at=0)),wi=()=>Et?.purse===vo()?Et.known:void 0;async function ln(e){Ie&&!O.practice&&await We("/api/sync",e).catch(()=>{})}function Xh(e){if(e.length!==32)throw new Error("Seed must be 32 bytes");return Aw(e,ja)}function lA(e){const t=e.trim().toLowerCase().split(/\s+/).join(" ");return t.split(" ").length!==24||!Cw(t,ja)?null:new Uint8Array(f_(t,ja))}var Cn=(e=>(e[e.Border=-1]="Border",e[e.Data=0]="Data",e[e.Function=1]="Function",e[e.Position=2]="Position",e[e.Timing=3]="Timing",e[e.Alignment=4]="Alignment",e))(Cn||{});const _A=[0,1],Jh=[1,0],Qh=[2,3],em=[3,2],hA={L:_A,M:Jh,Q:Qh,H:em},mA=/^\d*$/,bA=/^[A-Z0-9 $%*+./:-]*$/,ra="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",wu=1,ku=40,sf=3,pA=3,Wi=40,yA=10,tm=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],nm=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]];class gA{constructor(t,n,r,i){if(this.version=t,this.ecc=n,t<wu||t>ku)throw new RangeError("Version value out of range");if(i<-1||i>7)throw new RangeError("Mask value out of range");this.size=t*4+17;const s=Array.from({length:this.size}).fill(!1);for(let a=0;a<this.size;a++)this.modules.push(s.slice()),this.types.push(s.map(()=>0));this.drawFunctionPatterns();const o=this.addEccAndInterleave(r);if(this.drawCodewords(o),i===-1){let a=1e9;for(let c=0;c<8;c++){this.applyMask(c),this.drawFormatBits(c);const u=this.getPenaltyScore();u<a&&(i=c,a=u),this.applyMask(c)}}this.mask=i,this.applyMask(i),this.drawFormatBits(i)}size;mask;modules=[];types=[];getModule(t,n){return t>=0&&t<this.size&&n>=0&&n<this.size&&this.modules[n][t]}drawFunctionPatterns(){for(let r=0;r<this.size;r++)this.setFunctionModule(6,r,r%2===0,Cn.Timing),this.setFunctionModule(r,6,r%2===0,Cn.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);const t=this.getAlignmentPatternPositions(),n=t.length;for(let r=0;r<n;r++)for(let i=0;i<n;i++)r===0&&i===0||r===0&&i===n-1||r===n-1&&i===0||this.drawAlignmentPattern(t[r],t[i]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(t){const n=this.ecc[1]<<3|t;let r=n;for(let s=0;s<10;s++)r=r<<1^(r>>>9)*1335;const i=(n<<10|r)^21522;for(let s=0;s<=5;s++)this.setFunctionModule(8,s,zt(i,s));this.setFunctionModule(8,7,zt(i,6)),this.setFunctionModule(8,8,zt(i,7)),this.setFunctionModule(7,8,zt(i,8));for(let s=9;s<15;s++)this.setFunctionModule(14-s,8,zt(i,s));for(let s=0;s<8;s++)this.setFunctionModule(this.size-1-s,8,zt(i,s));for(let s=8;s<15;s++)this.setFunctionModule(8,this.size-15+s,zt(i,s));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let t=this.version;for(let r=0;r<12;r++)t=t<<1^(t>>>11)*7973;const n=this.version<<12|t;for(let r=0;r<18;r++){const i=zt(n,r),s=this.size-11+r%3,o=Math.floor(r/3);this.setFunctionModule(s,o,i),this.setFunctionModule(o,s,i)}}drawFinderPattern(t,n){for(let r=-4;r<=4;r++)for(let i=-4;i<=4;i++){const s=Math.max(Math.abs(i),Math.abs(r)),o=t+i,a=n+r;o>=0&&o<this.size&&a>=0&&a<this.size&&this.setFunctionModule(o,a,s!==2&&s!==4,Cn.Position)}}drawAlignmentPattern(t,n){for(let r=-2;r<=2;r++)for(let i=-2;i<=2;i++)this.setFunctionModule(t+i,n+r,Math.max(Math.abs(i),Math.abs(r))!==1,Cn.Alignment)}setFunctionModule(t,n,r,i=Cn.Function){this.modules[n][t]=r,this.types[n][t]=i}addEccAndInterleave(t){const n=this.version,r=this.ecc;if(t.length!==ts(n,r))throw new RangeError("Invalid argument");const i=nm[r[0]][n],s=tm[r[0]][n],o=Math.floor(Ha(n)/8),a=i-o%i,c=Math.floor(o/i),u=[],d=SA(s);for(let f=0,_=0;f<i;f++){const p=t.slice(_,_+c-s+(f<a?0:1));_+=p.length;const m=EA(p,d);f<a&&p.push(0),u.push(p.concat(m))}const l=[];for(let f=0;f<u[0].length;f++)u.forEach((_,p)=>{(f!==c-s||p>=a)&&l.push(_[f])});return l}drawCodewords(t){if(t.length!==Math.floor(Ha(this.version)/8))throw new RangeError("Invalid argument");let n=0;for(let r=this.size-1;r>=1;r-=2){r===6&&(r=5);for(let i=0;i<this.size;i++)for(let s=0;s<2;s++){const o=r-s,c=(r+1&2)===0?this.size-1-i:i;!this.types[c][o]&&n<t.length*8&&(this.modules[c][o]=zt(t[n>>>3],7-(n&7)),n++)}}}applyMask(t){if(t<0||t>7)throw new RangeError("Mask value out of range");for(let n=0;n<this.size;n++)for(let r=0;r<this.size;r++){let i;switch(t){case 0:i=(r+n)%2===0;break;case 1:i=n%2===0;break;case 2:i=r%3===0;break;case 3:i=(r+n)%3===0;break;case 4:i=(Math.floor(r/3)+Math.floor(n/2))%2===0;break;case 5:i=r*n%2+r*n%3===0;break;case 6:i=(r*n%2+r*n%3)%2===0;break;case 7:i=((r+n)%2+r*n%3)%2===0;break;default:throw new Error("Unreachable")}!this.types[n][r]&&i&&(this.modules[n][r]=!this.modules[n][r])}}getPenaltyScore(){let t=0;for(let s=0;s<this.size;s++){let o=!1,a=0;const c=[0,0,0,0,0,0,0];for(let u=0;u<this.size;u++)this.modules[s][u]===o?(a++,a===5?t+=sf:a>5&&t++):(this.finderPenaltyAddHistory(a,c),o||(t+=this.finderPenaltyCountPatterns(c)*Wi),o=this.modules[s][u],a=1);t+=this.finderPenaltyTerminateAndCount(o,a,c)*Wi}for(let s=0;s<this.size;s++){let o=!1,a=0;const c=[0,0,0,0,0,0,0];for(let u=0;u<this.size;u++)this.modules[u][s]===o?(a++,a===5?t+=sf:a>5&&t++):(this.finderPenaltyAddHistory(a,c),o||(t+=this.finderPenaltyCountPatterns(c)*Wi),o=this.modules[u][s],a=1);t+=this.finderPenaltyTerminateAndCount(o,a,c)*Wi}for(let s=0;s<this.size-1;s++)for(let o=0;o<this.size-1;o++){const a=this.modules[s][o];a===this.modules[s][o+1]&&a===this.modules[s+1][o]&&a===this.modules[s+1][o+1]&&(t+=pA)}let n=0;for(const s of this.modules)n=s.reduce((o,a)=>o+(a?1:0),n);const r=this.size*this.size,i=Math.ceil(Math.abs(n*20-r*10)/r)-1;return t+=i*yA,t}getAlignmentPatternPositions(){if(this.version===1)return[];{const t=Math.floor(this.version/7)+2,n=this.version===32?26:Math.ceil((this.version*4+4)/(t*2-2))*2,r=[6];for(let i=this.size-7;r.length<t;i-=n)r.splice(1,0,i);return r}}finderPenaltyCountPatterns(t){const n=t[1],r=n>0&&t[2]===n&&t[3]===n*3&&t[4]===n&&t[5]===n;return(r&&t[0]>=n*4&&t[6]>=n?1:0)+(r&&t[6]>=n*4&&t[0]>=n?1:0)}finderPenaltyTerminateAndCount(t,n,r){return t&&(this.finderPenaltyAddHistory(n,r),n=0),n+=this.size,this.finderPenaltyAddHistory(n,r),this.finderPenaltyCountPatterns(r)}finderPenaltyAddHistory(t,n){n[0]===0&&(t+=this.size),n.pop(),n.unshift(t)}}function qt(e,t,n){if(t<0||t>31||e>>>t)throw new RangeError("Value out of range");for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function zt(e,t){return(e>>>t&1)!==0}class vu{constructor(t,n,r){if(this.mode=t,this.numChars=n,this.bitData=r,n<0)throw new RangeError("Invalid argument");this.bitData=r.slice()}getData(){return this.bitData.slice()}}const wA=[1,10,12,14],kA=[2,9,11,13],vA=[4,8,16,16];function rm(e,t){return e[Math.floor((t+7)/17)+1]}function im(e){const t=[];for(const n of e)qt(n,8,t);return new vu(vA,e.length,t)}function xA(e){if(!sm(e))throw new RangeError("String contains non-numeric characters");const t=[];for(let n=0;n<e.length;){const r=Math.min(e.length-n,3);qt(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new vu(wA,e.length,t)}function $A(e){if(!om(e))throw new RangeError("String contains unencodable characters in alphanumeric mode");const t=[];let n;for(n=0;n+2<=e.length;n+=2){let r=ra.indexOf(e.charAt(n))*45;r+=ra.indexOf(e.charAt(n+1)),qt(r,11,t)}return n<e.length&&qt(ra.indexOf(e.charAt(n)),6,t),new vu(kA,e.length,t)}function PA(e){return e===""?[]:sm(e)?[xA(e)]:om(e)?[$A(e)]:[im(CA(e))]}function sm(e){return mA.test(e)}function om(e){return bA.test(e)}function AA(e,t){let n=0;for(const r of e){const i=rm(r.mode,t);if(r.numChars>=1<<i)return Number.POSITIVE_INFINITY;n+=4+i+r.bitData.length}return n}function CA(e){e=encodeURI(e);const t=[];for(let n=0;n<e.length;n++)e.charAt(n)!=="%"?t.push(e.charCodeAt(n)):(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2);return t}function Ha(e){if(e<wu||e>ku)throw new RangeError("Version number out of range");let t=(16*e+128)*e+64;if(e>=2){const n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function ts(e,t){return Math.floor(Ha(e)/8)-tm[t[0]][e]*nm[t[0]][e]}function SA(e){if(e<1||e>255)throw new RangeError("Degree out of range");const t=[];for(let r=0;r<e-1;r++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let i=0;i<t.length;i++)t[i]=Ga(t[i],n),i+1<t.length&&(t[i]^=t[i+1]);n=Ga(n,2)}return t}function EA(e,t){const n=t.map(r=>0);for(const r of e){const i=r^n.shift();n.push(0),t.forEach((s,o)=>n[o]^=Ga(s,i))}return n}function Ga(e,t){if(e>>>8||t>>>8)throw new RangeError("Byte out of range");let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function IA(e,t,n=1,r=40,i=-1,s=!0){if(!(wu<=n&&n<=r&&r<=ku)||i<-1||i>7)throw new RangeError("Invalid value");let o,a;for(o=n;;o++){const l=ts(o,t)*8,f=AA(e,o);if(f<=l){a=f;break}if(o>=r)throw new RangeError("Data too long")}for(const l of[Jh,Qh,em])s&&a<=ts(o,l)*8&&(t=l);const c=[];for(const l of e){qt(l.mode[0],4,c),qt(l.numChars,rm(l.mode,o),c);for(const f of l.getData())c.push(f)}const u=ts(o,t)*8;qt(0,Math.min(4,u-c.length),c),qt(0,(8-c.length%8)%8,c);for(let l=236;c.length<u;l^=253)qt(l,8,c);const d=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((l,f)=>d[f>>>3]|=l<<7-(f&7)),new gA(o,t,d,i)}function TA(e,t){const{ecc:n="L",boostEcc:r=!1,minVersion:i=1,maxVersion:s=40,maskPattern:o=-1,border:a=1}=t||{},c=typeof e=="string"?PA(e):Array.isArray(e)?[im(e)]:void 0;if(!c)throw new Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);const u=IA(c,hA[n],i,s,o,r),d=BA({version:u.version,maskPattern:u.mask,size:u.size,data:u.modules,types:u.types},a);return t?.invert&&(d.data=d.data.map(l=>l.map(f=>!f))),t?.onEncoded?.(d),d}function BA(e,t=1){if(!t)return e;const{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(s=>{for(let o=0;o<t;o++)s.unshift(!1),s.push(!1)});for(let s=0;s<t;s++)e.data.unshift(Array.from({length:r},o=>!1)),e.data.push(Array.from({length:r},o=>!1));const i=Cn.Border;e.types.forEach(s=>{for(let o=0;o<t;o++)s.unshift(i),s.push(i)});for(let s=0;s<t;s++)e.types.unshift(Array.from({length:r},o=>i)),e.types.push(Array.from({length:r},o=>i));return e}function of(e){return e.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function NA(e,t={}){const n=TA(e,t),{pixelSize:r=10,whiteColor:i="white",blackColor:s="black"}=t,o=n.size*r,a=n.size*r;let c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${a} ${o}">`;const u=[];for(let d=0;d<n.size;d++)for(let l=0;l<n.size;l++){const f=l*r,_=d*r;n.data[d][l]&&u.push(`M${f},${_}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${of(i)}" width="${a}" height="${o}"/>`,c+=`<path fill="${of(s)}" d="${u.join("")}"/>`,c+="</svg>",c}const am="notes-v1",MA=100,cm=e=>e.toLowerCase().replace(/^0x/,"");function um(){try{const e=JSON.parse(localStorage.getItem(am)??"{}");return e&&typeof e=="object"?e:{}}catch{return{}}}const xu=e=>e?um()[cm(e)]:void 0;function $u(e,t){if(!e)return;const n=Object.entries({...um(),[cm(e)]:t}).sort(([,r],[,i])=>i.at-r.at).slice(0,MA);try{localStorage.setItem(am,JSON.stringify(Object.fromEntries(n)))}catch{}}const RA=["sending","pending","validating","proofGeneration"];function FA(e){const t=P().progress,n=e.stage==="allowing"||e.stage==="allow-seen"?"allow":RA.includes(e.stage)?"proof":e.stage==="broadcast"?"chain":"sign",r=t.sub[e.stage],i=[...e.permission?[{key:"allow",text:t.allow,sub:t.allowSub,past:t.allowed}]:[],{key:"sign",text:t.signing,sub:"",past:t.signed},{key:"proof",text:t.proof,sub:n==="proof"?r:"",past:t.proof},{key:"chain",text:t.chain,sub:n==="chain"?r:"",past:t.chain},{key:"end",text:e.toOther?t.theirs:t.mine,sub:"",past:""}],s=e.permission&&e.stage==="checking"?0:i.findIndex(o=>o.key===n);return i.map((o,a)=>({text:a<s?o.past:o.text,sub:a===s?o.sub:"",at:a<s?"done":a===s?"now":"next"}))}function UA(e,t){return t<=0?.04:e<=t?.04+.86*e/t:.9+.08*(1-Math.exp(-(e-t)/t))}function Ao(){const e=Xr();if(!e)return Ne(Me);const t=P().progress,n=_e(`${ge()}<h1>${e.title()}</h1><p id="clock" class="sub num" aria-hidden="true"></p>
    <div class="track"><i id="fill"></i></div>
    <div id="rows" aria-live="polite"></div>
    <div class="foot" id="foot"></div>`);let r="",i="";const s=()=>{if(e.end)return e.end.ok?(Ri(),qn(e.end.screen)):qn(e.end.pending?dm:fm(e.end.error));const o=Math.round((Date.now()-e.startedAt)/1e3),a=e.since?(Date.now()-e.since)/1e3:0;n.el("clock").textContent=e.practice?t.short:`${t.clock(o)}${e.since?` · ${a>e.expect*2+30?t.slow:t.usual(e.expect)}`:""}`,n.el("fill").style.transform=`scaleX(${UA(a,e.since?e.expect:0)})`;const c=vh(FA(e));c!==r&&(n.el("rows").innerHTML=r=c);const u=e.accepted?Se("bell",Ie?t.closeChat:t.closeWeb)+Q("leave",P().close,"soft"):`<p class="said center">${t.stay}</p>`;u!==i&&(n.el("foot").innerHTML=i=u,n.on("leave",()=>e.fromChat?Pr():Ne(Me)))};Rh(n,s),s()}function Fi(){const e=P().settings;Zt(`<h2>${e.log}</h2><p class="said">${e.logSub}</p><pre class="log">${Te(Zd()||e.logEmpty)}</pre><div class="foot">${Q("copylog",P().copy)}</div>`,e.log).on("copylog",()=>void pi(Zd()))}function dm(){const e=P().pending,t=_e(`${ge()}<span class="stampmark warnmark">${le("wait",28)}</span><h1 style="margin-top:18px">${e.head}</h1><p class="sub">${e.sub}</p>
    <div style="margin:22px 0 14px">${Se("alert",e.warn,{kind:"warn"})}</div><p class="sub">${e.then}</p>
    <div class="foot">${Q("home",e.home)}${Q("log",e.log,"bare")}</div>`);Ri(),t.on("home",()=>Ne(Me)),t.on("log",Fi)}const fm=e=>()=>{const t=P().failed,n=_e(`${ge()}<span class="stampmark badmark">${le("x",28,2.6)}</span><h1 style="margin-top:18px">${t.head}</h1><p class="sub">${Rt(e,O.lang)}</p>
    <div class="foot">${Q("home",P().pending.home)}${Q("log",t.log,"bare")}</div>`),r=Xr()?.fromChat;Ri(),n.on("home",()=>r?Pr():Ne(Me)),n.on("log",Fi)},Co=(e,t,n,r)=>()=>{_e(`${ge()}<h1>${e}</h1><p class="sub">${t}</p><div class="foot">${Q("next",n)}</div>`).on("next",r)},zA=["https://bsc-rpc.publicnode.com","https://bsc.rpc.sentio.xyz","https://bsc.api.pocket.network"],LA="0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef",Wa=e=>e.toLowerCase().replace(/^0x/,""),af=e=>`0x${Wa(e).slice(24)}`;function OA(e,t,n,r,i=[]){const s=r.forwarderAddress.toLowerCase(),o=new Map,a=new Map;let c;const u=r.genericCallForwarderAddress.toLowerCase();for(const f of t.logs){if(f.topics[0]?.toLowerCase()!==LA||f.topics.length!==3)continue;const _=f.address.toLowerCase(),p=af(f.topics[1]),m=af(f.topics[2]),w=BigInt(f.data);p===s&&(o.set(_,(o.get(_)??0n)+w),m!==u&&(c=m)),m===s&&a.set(_,(a.get(_)??0n)+w)}const d=f=>{for(const[_,p]of f){const m=r.tokens.find(w=>w.address.toLowerCase()===_);if(m)return{symbol:m.symbol,amount:Number(en(p,m.decimals))}}},l=[t.from,t.to,e.input,...t.logs.flatMap(f=>[f.address,...f.topics,f.data])].map(Wa).join(" ");return{at:n,paid:d(o),got:d(a),sentBy:t.from,paidTo:c,mineFound:i.some(f=>f&&l.includes(Wa(f)))}}async function DA(e,t,n=[],r=(s,o)=>fetch(s,o),i=zA){let s=new Error("no node answered");for(const o of i){const a=async(c,u)=>{const d=new AbortController,l=setTimeout(()=>d.abort(),8e3);try{const _=await(await r(o,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({jsonrpc:"2.0",id:1,method:c,params:u}),signal:d.signal})).json();if(!_.result)throw new Error(_.error?.message??"not found");return _.result}finally{clearTimeout(l)}};try{const[c,u]=await Promise.all([a("eth_getTransactionByHash",[e]),a("eth_getTransactionReceipt",[e])]),d=await a("eth_getBlockByNumber",[u.blockNumber,!1]);return OA(c,u,Number(BigInt(d.timestamp))*1e3,t,n)}catch(c){s=c}}throw s}const Pu="0x1234567890abcdef1234567890abcdef12345678",So=()=>O.practice?Pu:O.wallet.depositAccount.address,rr=e=>`<span class="open">${e}</span>`;function jA(e,t){const n=P().eye,r=e.picture.holdings.filter(o=>o.symbol!==ie).map(o=>Be(Ue(o.symbol,o.token))),i=e.bal.past.filter(o=>o.kind==="trade").length,s=t?[[n.address,`${rr(Ye(So()))}${O.practice?`<small class="ex">${n.example}</small>`:""}`],[n.balance,rr(Yt(e.picture.total))],[n.coins,rr(r.length>3?`${r.slice(0,3).join(", ")} +${r.length-3}`:r.join(", ")||n.noCoins)],[n.trades,rr(n.tradesCount(i))]]:[[n.address,qe(9)],[n.balance,qe(4.6)],[n.coins,qe(6.8)],[n.trades,qe(3.4)]];return`${$o("compare",[n.here,n.ordinary],t?1:0,"wide")}
    <div class="${t?"":"draw"}" style="margin:14px 0 12px">${Gt(s)}</div>
    <p class="said">${t?n.ordinaryNote:n.hereNote}</p>`}function KA(e){const t=P().eye,n=[...e.bal.past].reverse().flatMap(r=>{const i=xu(r.hash);if(r.kind==="out"&&i?.kind==="hidden")return[];const s=r.kind==="trade"?[`${r.paid?oe(i?.paid??r.paid.amount,r.paid.symbol):"?"} → ${r.got?oe(r.got.amount,r.got.symbol):"?"}`,`${P().paper.trader} ${qe(5)}`]:r.kind==="in"?[t.in(r.got?oe(r.got.amount,r.got.symbol):""),O.practice||i?.kind==="deposit"?`${P().paper.from} ${rr(Ye(So()))}`:t.maybe]:[t.out(r.paid?oe(r.paid.amount,r.paid.symbol):""),i?.to?`${P().paper.to} ${rr(Ye(i.to))}`:O.practice?"":t.maybe];return[`<div class="trace"><span class="num">${qs(r.at)}</span><span><b class="num">${s[0]}</b><small>${s[1]}</small></span></div>`]});return`<h2 class="part">${t.find}</h2>
    ${O.practice&&n.length?`<p class="said">${t.findPractice}</p>`:""}
    ${n.length?`<div class="list">${n.slice(0,6).join("")}</div>`:`<p class="said">${t.findNothing}</p>`}`}function qA(e){const t=P().eye;if(e.verdict===void 0)return`<h2 class="part">${Ve(13)}</h2><p>${Ve(18)}</p>`;if(e.verdict===null)return"";const{about:n,hiding:r}=e.verdict;return`<h2 class="part">${n==="trade"?t.askTrade:t.askNow}</h2>
    <p class="level" data-level="${r.level}">${t.levels[r.level]}</p>
    <div class="meter" data-level="${r.level}" aria-hidden="true"><i></i><i></i><i></i></div>
    <p>${JP[O.lang].eye.why(r,n)}</p>
    <p class="said">${t.rule}</p>
    ${r.level==="hard"?"":`<h3 class="tipshead">${t.tipsHead}</h3><ul class="ticks">${t.tips.map(i=>`<li>${le("check",18,2.6)}${i}</li>`).join("")}</ul>`}`}function HA(e,t){const n=P().eye;return O.practice||!Mi(e.bal.past)?.hash?"":t.search==="clean"||t.search==="found"?`<div class="note${t.search==="found"?" bad":""}" style="margin-top:22px">${le("search")}<span>${t.search==="clean"?n.checkNo:n.checkYes}</span></div>`:Ie?"":`<h2 class="part">${n.check}</h2><p class="said" style="margin-bottom:12px">${t.search==="failed"?n.checkFail:n.checkNote}</p>${Q("lookup",n.checkDo,"soft",t.search==="asking")}`}function GA(){const e=P().eye,t=Ie?[e.helpers.bot,e.helpers.telegram,e.helpers.anomaPay]:[e.helpers.anomaPay];return`<h2 class="part">${e.more}</h2><div class="list">${t.map(([n,r])=>`<div class="row"><span><b>${n}</b><small>${r}</small></span></div>`).join("")}</div>`}function WA(e,t,n){const r=i=>i.toLocaleString("en-US");return`${jA(e,n)}
    ${n?"":`${KA(e)}${qA(t)}${HA(e,t)}${t.crowd?`<p class="said crowd">${P().eye.crowd(r(t.crowd.total),r(t.crowd.day))}</p>`:""}${GA()}`}`}function VA(e,t,n){const{crowd:r}=Zh(e.chain),i=s=>{Object.assign(t,s),n()};IP(e.bal.past,Date.now(),(s,o)=>r.between(s,o)).then(s=>i({verdict:s??null})),t.crowd||r.read().then(s=>i({crowd:s})).catch(()=>i({crowd:null})),Ie&&!O.practice&&!t.search&&Mi(e.bal.past)&&We("/api/eye").then(({data:s})=>s.record&&i({search:s.record.mineFound?"found":"clean"})).catch(()=>{})}async function YA(e,t,n){const r=Mi(e.bal.past)?.hash;if(r){t.search="asking",n();try{t.search=(await DA(r,e.chain,[So()])).mineFound?"found":"clean"}catch(i){pe(`public record: ${String(i)}`),t.search="failed"}n()}}const lm=e=>(e.kind==="trade"&&Po(e)==="sell"?e.paid:e.got??e.paid)?.symbol??ie;function Ys(e){const t=P().records;if(e.kind==="in")return t.in;if(e.kind==="out")return t.out;const n=Be(Ue(lm(e)));return Po(e)==="buy"?t.bought(n):t.sold(n)}const ZA=e=>e.kind==="trade"?Kn(Ue(lm(e))):`<span class="disc">${le(e.kind==="in"?"down":"out",20)}</span>`;function _m(e,t,n=!0){const r=e.got?`+${oe(e.got.amount,e.got.symbol)}`:e.paid?`−${oe(e.paid.amount,e.paid.symbol)}`:"",i=e.got&&e.paid?`−${oe(e.paid.amount,e.paid.symbol)}`:"",s=n?qs(e.at):qs(e.at).split(" ").at(-1);return`<button class="coin" data-do="record" data-with="${t}">${ZA(e)}<span><b>${Ys(e)}</b><span class="sub num">${s}</span></span><span class="r num"><b>${r}</b><span class="sub">${i}</span></span></button>`}const hm=e=>`https://bscscan.com/tx/${e}`;function mm(e){const t=P().records,n=xu(e.hash),r=[e.paid&&Pe(t.pay,`${oe(e.paid.amount,e.paid.symbol)}${e.kind==="trade"&&!O.practice?` <small class="sub">${t.withFee}</small>`:""}`),e.got&&Pe(P().paper.got,oe(e.got.amount,e.got.symbol)),n?.fee&&Pe(t.fee,Te(n.fee)),n?.seconds&&Pe(t.took,t.seconds(n.seconds)),n?.to&&Pe(P().paper.to,`<span class="num">${Te(n.to)}</span>`)],i=e.kind==="trade"?P().receipt.hereNote:n?.kind==="hidden"?P().receipt.hiddenSent:e.kind==="in"?n?.kind==="deposit"?P().receipt.addedNote:t.kindIn:n?.kind==="open"?P().receipt.openNoteSent:t.kindOut;Zt(`<h2>${Ys(e)}</h2><p class="sub num">${fu(e.at)}</p>
     <div class="rows" style="margin:12px 0">${r.filter(Boolean).join("")}</div>
     <p class="said">${O.practice?P().receipt.practice:i}</p>
     ${e.hash&&!O.practice?`<div class="foot">${Q("open",P().receipt.open,"soft")}<p class="said center">${P().receipt.openNote}</p></div>`:""}`,uu(Ys(e))).on("open",()=>cu(hm(e.hash)))}function XA(e){const t=P().records,n=e.map(r=>{const i=xu(r.hash);return[fu(r.at),Ys(r),r.paid?oe(r.paid.amount,r.paid.symbol):"",r.got?oe(r.got.amount,r.got.symbol):"",i?.fee??"",i?.seconds??"",r.hash??""].map(s=>uu(String(s))).join("	")});return[["","",t.pay,P().paper.got,t.fee,t.took,"BNB Chain"].join("	"),...n].join(`
`)}function JA(){const e=P().records,t=_e(`${ge({back:Ze()})}<h1>${e.head}</h1><p class="sub small">${e.mine}</p><div id="list"></div><div class="foot" id="foot"></div>`);let n=wi()?.bal.past??[],r="";const i=s=>{const o=new Map;n.map((c,u)=>[c,u]).reverse().forEach(([c,u])=>{const d=qs(c.at,!1);o.set(d,[...o.get(d)??[],_m(c,u,!1)])});const a=o.size?[...o].map(([c,u])=>`<h2 class="shelf">${c}</h2>${u.join("")}`).join(""):s?`<p class="sub" style="padding:40px 0;text-align:center">${e.empty}</p>`:`<p style="padding:30px 0">${Ve(16)}</p>`;a!==r&&(t.el("list").innerHTML=r=a,t.el("foot").innerHTML=o.size?Q("copyall",e.copyAll,"soft"):"",t.on("copyall",()=>void pi(XA(n))))};t.acts({record:s=>mm(n[Number(s)])}),i(!!wi()),lu(t,async()=>(n=(await gi(5e3)).bal.past,i(!0),2e4))}const Va=16;class bm{constructor(t){this.token=t}text="";all=!1;exact;odd=!1;clear(t=this.token){this.token=t,this.text="",this.all=this.odd=!1,this.exact=void 0}key(t){const{text:n}=this;if(this.odd&&t==="del")return void(this.odd=!1);if(this.all=this.odd=!1,this.exact=void 0,t==="del")this.text=n.slice(0,-1);else{if(n.length>=Va)return;if(t===".")this.text=n.includes(".")?n:`${n||"0"}.`;else{if((n.split(".")[1]?.length??0)>=Math.min(this.token.decimals,8))return;this.text=n==="0"?t:n+t}}}set(t,n=!1){this.text=t>0n?QA(t,this.token):"",this.exact=t,this.all=n,this.odd=!1}read(t){if(this.all=!1,this.exact=void 0,t.trim()==="")return this.clear();try{const n=Dd(t,this.token.decimals);this.text=en(n,this.token.decimals).slice(0,Va),this.exact=n,this.odd=!1}catch{this.odd=!0}}get units(){return this.exact!==void 0?this.exact:this.text===""?0n:Dd(this.text.replace(/\.$/,""),this.token.decimals)}}function QA(e,t){const n=xt(e,t.decimals,4).replace(/,/g,"");return Number(n)>0?n:en(e,t.decimals).slice(0,Va)}const eC=e=>{const[t,n]=e.split(".");return t.replace(/\B(?=(\d{3})+(?!\d))/g,",")+(n===void 0?"":`.${n}`)},pm=(e,t="",n="")=>`<div class="big amount"><small>${t}</small><span class="twin"><span aria-hidden="true">0</span><input id="amount" inputmode="none" autocomplete="off" aria-label="${e}" placeholder="0"></span><small class="unit">${n}</small></div>`,ym=()=>`<div class="keys">${["1","2","3","4","5","6","7","8","9",".","0","del"].map(e=>`<button data-key="${e}"${e==="del"?` aria-label="${O.lang==="ko"?"지우기":"Delete"}"`:""}>${e==="del"?le("del"):e}</button>`).join("")}</div>`;function gm(e,t,n){const r=e.el("amount"),i=r.previousElementSibling,s=r.closest(".amount"),o=()=>{r.value=eC(t.text),i.textContent=r.value||"0";const c=r.value.length+(s.querySelector(".unit")?.textContent?.length??0)*.55;s.style.fontSize=`${Math.min(60,Math.max(24,420/Math.max(c,1)))}px`},a=c=>{t.key(c),o(),n()};return e.root.querySelectorAll("[data-key]").forEach(c=>c.addEventListener("click",()=>{Ae("pick"),a(c.dataset.key)})),r.addEventListener("beforeinput",c=>{t.odd||(c.inputType==="insertText"&&c.data&&/^[0-9.]$/.test(c.data)?(c.preventDefault(),a(c.data)):c.inputType==="deleteContentBackward"&&r.selectionStart===r.selectionEnd&&(c.preventDefault(),a("del")))}),r.addEventListener("input",()=>{t.read(r.value),t.odd||o(),n()}),o(),o}const wm=(e,t)=>e.odd?P().trade.number:e.units>t?P().trade.notEnough:"",tC=(e,t)=>Number(en(e,t.decimals));async function km(e,t,n){const r=await e.chain(),i=e.token(r,ie),s=e.token(r,n);return t==="buy"?{sell:i,buy:s}:{sell:s,buy:i}}async function vm(e,t,n,r,i){const{sell:s,buy:o}=await km(e,t,n),a=i??await e.balances(),{sellAmount:c,quote:u,fee:d}=await e.prepareSwap(s,o,r,a);return{sell:s,buy:o,sellAmount:c,quote:u,fee:d,balances:a,received:tC(BigInt(u.minBuyAmount),o),at:Date.now()}}async function nC(e,t){const{sell:n}=await km(e,t.side,t.symbol),r=await e.balances(),i=r.bySymbol.get(n.symbol)??0n,s=xo(Number(t.sellAmount).toFixed(Math.min(n.decimals,12)),n.decimals);if(t.side==="sell"&&s*1000n>i*1001n)throw new he({code:"orderOutdated",coin:n.symbol,have:xt(i,n.decimals,6),wanted:xt(s,n.decimals,6)});const o=i>0n&&s*1000n>=i*999n&&s*1000n<=i*1001n;return vm(e,t.side,t.symbol,o?"all":s,r)}async function rC(e,t,n,r={}){const i=await e.swap(t.sell,t.buy,t.sellAmount,t.quote,t.balances.unspent,n,{feeHint:t.fee,...r});return{received:i.received??t.received,txHash:i.txHash}}const iC=.05,sC=.03,Ya=e=>()=>{const t=P().review,n=e.purse??vo(),{order:r}=e,i=e.order?.side??e.side,s=e.order?.symbol??e.symbol,o=Be(Ue(s)),a=S=>i==="buy"?t.buy(o,oe(S,ie)):t.sell(oe(S,s)),c=S=>Ve(S),u=_e(`${ge({back:Ze()})}
    <h1 id="title">${a(r?Number(r.sellAmount):e.shown)}</h1>
    <div id="warn" class="notices"></div>
    <dl class="rows" id="rows"></dl>
    <h2 class="part">${t.seen}</h2><div id="paper"></div>
    <div class="foot stick">${Q("approve",t.getting,"go",!0)}${Q("no",t.no,"bare")}</div>`),d=u.el("approve"),l=i==="buy"?t.okBuy:t.okSell;let f,_="",p=!1;const m=()=>{const S=i==="buy"?ie:s,U=i==="buy"?s:ie,$=f&&gt(f.sellAmount,f.sell),E=f&&gt(f.fee,f.sell);$&&(u.el("title").innerHTML=a($));const k=f?Math.round((Date.now()-f.at)/1e3):0,A=f?f.quote.provider.replace(/^./,D=>D.toUpperCase()):"",M=[[t.gets,f?oe(f.received,U):c(7)],[t.pays,$?oe($,S):c(4)],[t.fee,$&&E!==void 0?`${du(E,S)} · ${Zo(E/$)}`:c(6)],[t.takes,t.minute],[t.price,f?Hd(f.quote,f.at)?t.ago(k,A):t.old:c(6)]];u.el("rows").innerHTML=M.map(([D,Y])=>`<div class="kv"><dt>${D}</dt><dd>${Y}</dd></div>`).join("");const K=Gt([[P().paper.paid,$?oe($,S):c(4)],[P().paper.got,f?oe(f.received,U):c(7)],[P().paper.trader,qe(9)]],{small:!0});u.el("paper").dataset.html!==K&&(u.el("paper").dataset.html=K,u.el("paper").innerHTML=K);const q=_?[_]:[];if(f&&$&&E!==void 0&&E/$>iC){const D=i==="buy"?E:E/$*f.received;q.push(Se("alert",t.feeHigh(Zo(E/$),`${Math.ceil(D/sC)} USDT`),{kind:"warn"}))}const z=Number(r?.expected);f&&z>0&&f.received<z*.97&&q.push(Se("alert",t.worse(Zo(1-f.received/z)),{kind:"bad"})),u.el("warn").innerHTML=q.join("")},w=async()=>{f=r?await nC(n,r):await vm(n,i,s,e.wanted)},g=()=>{d.disabled=!1,d.textContent=l},v=S=>{if(pe(`failed: ${String(S)}`),S instanceof he&&(S.problem.code==="orderOld"||S.problem.code==="orderClosed"))return qn(Co(P().order.old,Rt(S,O.lang),P().receipt.toChat,Pr));p=!0,f=void 0,_=`${Se("alert",Rt(S,O.lang),{kind:"bad"})}<button data-do="log" class="link">${P().failed.log}</button>`,m(),u.el("rows").innerHTML="",d.disabled=!1,d.textContent=P().retry,d.classList.remove("go")},x=async()=>{d.disabled=!0,d.classList.add("go"),d.textContent=t.getting,_="",p=!1,m();try{if(await w(),!u.live)return;m(),g()}catch(S){u.live&&v(S)}},C=async()=>{d.disabled=!0,d.textContent=t.checking;try{if(r){if(Date.now()>r.expiresAt+12e4)throw new he({code:"orderOld"});const S=await We(`/api/order/${encodeURIComponent(r.id)}`).catch(()=>null);if(S?.status===200&&S.data.status!=="pending")throw new he({code:"orderClosed"})}if(!Hd(f.quote,f.at)){const S=f.received;if(await w(),!u.live)return;if(f.received<S*.995)return _=Se("alert",t.moved,{kind:"warn"}),m(),Ae("error"),g()}u.live&&oC(n,i,s,f,r)}catch(S){u.live&&v(S)}};u.on("approve",()=>void(p?x():C())),u.on("no",()=>r?Pr():Xn()),u.acts({log:Fi});const F=setInterval(()=>{if(!u.live)return clearInterval(F);f&&!d.disabled&&m()},1e3);x()};function oC(e,t,n,r,i){const s=i&&`/api/order/${encodeURIComponent(i.id)}/result`,o=u=>s?We(s,u).catch(()=>{}):void 0,a={symbol:r.sell.symbol,amount:gt(r.sellAmount,r.sell)},c=du(gt(r.fee,r.sell),r.sell.symbol);mu({kind:t,practice:e.practice,fromChat:!!i,title:()=>(t==="buy"?P().progress.buying:P().progress.selling)(Be(Ue(n))),run:async(u,d)=>{const l=f=>{d.accepted?.(f),!e.practice&&(i?o({sent:!0}):ln({moved:!0}))};return e.practice&&i?e.approve(i.id,u,{accepted:l}):rC(e,r,u,{accepted:l})},finish:(u,d)=>{Gn();const l={symbol:r.buy.symbol,amount:u.received??r.received},f=Date.now();return e.practice||($u(u.txHash,{kind:"trade",at:f,fee:c,seconds:d,paid:a.amount}),i?o({ok:!0,received:l.amount,txHash:u.txHash}):ln({moved:!0,trade:{paid:a,got:l,hash:u.txHash}})),{said:(t==="buy"?P().records.bought:P().records.sold)(Be(Ue(n))),screen:Au({kind:"trade",side:t,paid:a,got:l,fee:c,seconds:d,hash:u.txHash,practice:e.practice,fromChat:!!i,at:f})}},fail:(u,d)=>{Gn(),!e.practice&&(i?o({ok:!1,pending:u instanceof Bi,error:uu(Rt(u,O.lang))}):d&&ln({moved:!0}))}}),qn(Ao)}const aC=[5,10,25,50],cC=[25,50,75,100];function Mn(e,t){let n=e;const r={[e]:t};let i;const s=async()=>{const o=P().trade,a=`<div class="seg" id="side" data-at="${n==="buy"?0:1}"><button data-side="buy" aria-pressed="${n==="buy"}">${P().buy}</button><button data-side="sell" aria-pressed="${n==="sell"}">${P().sell}</button></div>`;let c;const u=wi();if(u)c=u;else{const z=_e(`${ge({back:Ze(),middle:a})}<div id="wait" style="margin-top:40px;text-align:center">${Ve(8)}</div>`);try{c=await gi(6e4)}catch(D){z.live&&(z.el("wait").innerHTML=Se("alert",P().home.noData,{sub:Rt(D,O.lang),kind:"bad"}));return}if(!z.live)return}const{chain:d,picture:l,bal:f}=c,_=d.tokens.find(z=>z.symbol===ie),p=l.holdings.filter(z=>z.symbol!==ie),m=z=>d.tokens.find(D=>D.symbol===z&&D.symbol!==ie&&D.swapProviders.length>0),w=Mi(f.past),g=n==="buy"?(m(r.buy)??m(w?.got?.symbol)??m(w?.paid?.symbol)??m("PEPE")).symbol:(p.find(z=>z.symbol===r.sell)??p[0])?.symbol;r[n]=g;const v=m(g)??d.tokens.find(z=>z.symbol===g),x=n==="buy"?_:v??_;(!i||i.token.symbol!==x.symbol)&&(i=new bm(x));const C=i,F=f.bySymbol.get(x.symbol)??0n,S=l.holdings.find(z=>z.symbol===g),U=g?Ue(g,v):void 0,$=F===0n,E=_e(`
      ${ge({back:Ze(),middle:a})}
      <h1 class="quiet">${n==="buy"?P().buy:P().sell}</h1>
      <div class="entry">
        ${pm(n==="buy"?ie:U?Be(U):P().sell,"",Te(Ht(_i(x.symbol,O.lang,x))))}
        <p id="about" class="sub num">&nbsp;</p>
        ${U?`<button id="pick" class="pick">${Kn(U,!0)}${Be(U)}${le("dn",18)}</button>`:""}
      </div>
      <p id="hint" class="hint center" role="alert"></p>
      <button id="have" class="link center num"${$?" disabled":""}>${$?n==="buy"?o.noCash:o.noCoins:o.have(oe(gt(F,x),x.symbol))}</button>
      <div class="chips" id="chips">${(n==="buy"?aC.map(z=>[z,String(z)]):cC.map(z=>[z,z===100?P().all:`${z}%`])).map(([z,D])=>`<button class="chip num" data-n="${z}" aria-pressed="false">${D}</button>`).join("")}</div>
      ${ym()}
      <div class="foot">${$&&n==="buy"?Q("add",P().created.addMoney):Q("see",o.see,"main",!0)}</div>`,"entering");let k=S?.price;const A=z=>n==="buy"?xo(String(z),x.decimals):z===100?F:F*BigInt(z)/100n,M=()=>{const z=C.odd?0n:C.units,D=gt(z,x);E.el("about").innerHTML=z>0n&&k&&g?`≈ ${n==="buy"?oe(D/k,g):Yt(D*k)}`:k&&U?`1 ${Be(U)} = $${ke(k)}`:"&nbsp;",E.el("hint").textContent=wm(C,F);const Y=E.has("see");Y&&(Y.disabled=z<=0n||z>F||C.odd),E.root.querySelectorAll(".chip").forEach(ae=>{const fe=A(Number(ae.dataset.n));ae.disabled=fe>F||fe===0n,ae.setAttribute("aria-pressed",String(z>0n&&z===fe))})},K=gm(E,C,M),q=(z,D=!1)=>{C.set(z,D),Ae("pick"),K(),M()};M(),E.on("have",()=>q(F,!0)),E.el("chips").addEventListener("click",z=>{const D=Number(z.target.closest("[data-n]")?.dataset.n);D&&q(A(D),n==="sell"&&D===100)}),E.el("side").addEventListener("click",z=>{const D=z.target.closest("[data-side]")?.dataset.side;!D||D===n||(n=D,g&&(D==="buy"||p.some(Y=>Y.symbol===g))&&(r[D]=g),Ae("tap"),s())}),E.on("pick",()=>uC(c,n,g,z=>{r[n]=z,s()})),E.on("add",()=>be(Eo)),E.on("see",()=>be(Ya({side:n,symbol:g,wanted:C.all?"all":C.units,shown:gt(C.units,x)}))),!k&&g&&(k=(await gu(d,[g]))[g]?.price,E.live&&M())};return s}function uC(e,t,n,r){const i=P().trade,s=new Map(e.picture.holdings.map(f=>[f.symbol,f])),o=t==="sell"?[["",e.picture.holdings.filter(f=>f.symbol!==ie).map(f=>Ue(f.symbol,f.token))]]:[[i.memes,Yo(e.chain,"meme",O.lang)],[i.stocks,Yo(e.chain,"stock",O.lang)],[i.coins,Yo(e.chain,"coin",O.lang)]],a=o.flatMap(([,f])=>f),c=Zt(`<h2>${t==="buy"?i.pickBuy:i.pickSell}</h2>${a.length>6?`<label class="find">${le("search",20)}<input id="find" placeholder="${i.search}" autocomplete="off" autocapitalize="off" spellcheck="false"></label>`:""}<div id="shelves"></div>`,t==="buy"?i.pickBuy:i.pickSell);a.length>6&&c.root.querySelector(".sheet").classList.add("tall");let u={};const d=f=>{const _=u[f.symbol],p=s.get(f.symbol),m=t==="sell"&&p?`<b>${p.value===void 0?"":Yt(p.value)}</b><span class="sub">${oe(p.amount,p.symbol).split(" ")[0]}</span>`:_?`<b>$${ke(_.price)}</b><span class="${(_.day??0)<0?"down":"up"}">${_.day===void 0?"":Ke(_.day)}</span>`:"";return`<button class="coin${f.symbol===n?" on":""}" data-do="choose" data-with="${Te(f.symbol)}">${Kn(f)}<span><b>${Be(f)}</b><span class="sub">${Te(f.shelf==="stock"?f.symbol:f.name)}</span></span><span class="r num small">${m}</span></button>`},l=()=>{const f=(c.has("find")?.value??"").trim().toLowerCase(),_=m=>!f||[m.symbol,m.short,m.name,_i(m.symbol,"en").name,_i(m.symbol,"ko").name].some(w=>w.toLowerCase().includes(f)),p=o.map(([m,w])=>[m,w.filter(_)]).filter(([,m])=>m.length).map(([m,w])=>`${m?`<h3 class="shelf">${m}</h3>`:""}${w.map(d).join("")}`).join("");c.el("shelves").innerHTML=p||`<p class="sub" style="padding:30px 0;text-align:center">${i.none}</p>`};l(),c.has("find")?.addEventListener("input",l),c.acts({choose:f=>{Ae("pick"),c.close(),r(f)}}),gu(e.chain,a.map(f=>f.symbol)).then(f=>{u=f,c.live&&l()})}const cf=e=>`<span class="open">${e}</span>`;function dC(e){const t=P().receipt;if(e.kind==="added")return t.added(oe(e.amount.amount,e.amount.symbol).split(" ")[0]);if(e.kind==="sent")return t.sent(oe(e.amount.amount,e.amount.symbol));const n=e.side==="buy"?e.got:e.paid;return(e.side==="buy"?t.bought:t.sold)(Be(Ue(n.symbol)),oe(n.amount,n.symbol).split(" ")[0])}function uf(e,t){const n=P().paper,r=fu(e.at),i=`${cf(Ye(e.practice?Pu:So()))}${e.practice?`<small class="ex">${P().eye.example}</small>`:""}`;return e.kind==="trade"?Gt([[n.paid,oe(e.paid.amount,e.paid.symbol)],[n.got,oe(e.got.amount,e.got.symbol)],...t?[]:[[n.sentBy,"AnomaPay"]],[n.trader,t?i:qe(9)]],{right:r}):e.kind==="added"?Gt([[n.from,i],[n.to,"AnomaPay"],[n.amount,oe(e.amount.amount,e.amount.symbol)]],{right:r}):e.to.kind==="wallet"?Gt([[n.from,qe(8)],[n.to,cf(Ye(e.to.address))],[n.amount,oe(e.amount.amount,e.amount.symbol)]],{right:r}):Gt([[n.from,qe(8)],[n.to,qe(7)],[n.amount,qe(4.6)]],{right:r})}const Au=e=>()=>{const t=P().receipt,n=[e.kind==="trade"?oe((e.side==="buy"?e.paid:e.got).amount,ie):"",e.fee?t.fee(e.fee):"",e.practice?P().practice:t.took(e.seconds)].filter(Boolean),r=o=>e.practice&&e.kind==="trade"&&!o?t.practice:e.kind==="added"?t.addedNote:e.kind==="sent"?e.to.kind==="wallet"?t.openNoteSent:t.hiddenSent:o?t.ordinaryNote:t.hereNote,i=e.fromChat?Q("done",t.toChat):e.kind==="added"?Q("buy",t.buyFirst)+Q("done",P().done,"bare"):Q("done",P().done),s=_e(`<div style="height:34px"></div><span class="stampmark">${le("check",28,3)}</span>
    <h1 style="margin-top:18px">${dC(e)}</h1><p class="sub num">${n.join(" · ")}</p>
    <h2 class="part">${t.everyone}</h2>
    ${e.kind==="trade"?$o("compare",[t.here,t.ordinary],0,"wide"):""}
    <div id="page" class="draw" style="margin:14px 0 12px">${uf(e,!1)}</div>
    <p id="said" class="said">${r(!1)}</p>
    ${e.hash&&!e.practice?`<button id="open" class="link" style="margin-top:10px">${t.open} ${le("out",15)}</button><p class="said">${t.openNote}</p>`:""}
    <div class="foot">${i}</div>`);s.root.querySelectorAll("#compare button").forEach(o=>o.addEventListener("click",()=>{const a=o.dataset.at==="1";Ae("tap"),s.el("compare").dataset.at=o.dataset.at,s.root.querySelectorAll("#compare button").forEach(c=>c.setAttribute("aria-pressed",String(c===o))),s.el("page").innerHTML=uf(e,a),s.el("said").innerHTML=r(a)})),s.on("open",()=>cu(hm(e.hash))),s.on("done",()=>e.fromChat?Pr():Ne(Me)),s.on("buy",()=>{Ne(Me),be(Mn("buy"))})};function fC(){const e=P().deposit,t=_e(`${ge({back:Ze()})}<h1>${e.head}</h1><p class="sub">${e.practice}</p><div class="foot">${Q("more",e.more)}</div>`);t.on("more",async()=>{t.el("more").disabled=!0,await O.practice.books.top(),Gn(),Ae("success"),bi(`${le("check",18,3)} +100 USDT`),Xn()})}function Eo(){if(O.practice)return fC();const e=P().deposit,t=O.wallet,n=t.depositAccount.address,r=_e(`${ge({back:Ze()})}
    <h1 id="head">${e.head}</h1><p id="sub" class="sub">${e.how}</p>
    <div id="where" style="margin-top:20px">
      <div class="qr" role="img" aria-label="${n}">${NA(n,{border:0,ecc:"M"})}</div>
      <p class="center" style="margin:16px 0 14px">${xh(n)}</p>
      ${Q("copy",e.copy)}
      <p class="said center" style="margin-top:12px">${e.only}</p>
    </div>
    <div id="state" style="margin-top:18px"></div>
    <div id="second"><hr class="rule" style="margin:22px 0 18px"><h2>${e.second}</h2><p class="said" style="margin:4px 0 12px">${e.secondSub}</p>${Q("copyaccount",e.copyAccount,"soft")}</div>
    <div class="foot" id="foot"></div>`);r.on("copy",()=>void pi(n)),r.on("copyaccount",()=>void pi(t.payAddress)),Gh(!0);let i=!1,s=!1,o="";lu(r,async()=>{let a,c,u="";try{const l=await t.chain(),f=t.token(l,ie),_=await t.waiting(f);if(_.tokenBalance===0n)a=`<p class="looking said center"><i></i>${e.nothing}</p>`;else{u=xt(_.tokenBalance,f.decimals,2);const p=_.allowance<_.tokenBalance;if(p&&_.gasBalance<_.approvalCost)Ie&&!i&&(i=!0,s=(await We("/api/gas",{}).catch(()=>null))?.data.ok===!0),a=Se("wait",s?e.gasSent:e.gas(xt(_.approvalCost*2n,18,6)),{kind:"warn"});else{const[m,w]=[P().review,P().paper];a=`<div class="rows">${Pe(w.amount,`${u} USDT`)}${Pe(m.fee,e.free)}${Pe(m.takes,m.minute)}</div>
            <h2 class="part">${m.seen}</h2>${Gt([[w.from,`<span class="open">${Ye(n)}</span>`],[w.to,"AnomaPay"],[w.amount,`${u} USDT`]],{small:!0})}<p class="said" style="margin-top:12px">${e.moveNote}</p>`,c=()=>lC(_.tokenBalance,p)}}}catch(l){pe(`failed: ${String(l)}`),a=Se("alert",Rt(l,O.lang),{kind:"bad"})}if(!r.live)return 0;const d=`${u}|${!!c}|${a}`;return d!==o&&(u&&!o.startsWith(u)&&Ae("success"),o=d,r.el("state").innerHTML=a,r.el("head").textContent=u?e.arrived(u):e.head,r.el("sub").innerHTML=u?e.still:e.how,r.el("where").classList.toggle("gone",!!c),r.el("second").classList.toggle("gone",!!u),r.el("foot").innerHTML=c?Q("move",e.move,"go"):"",r.on("move",()=>c())),7e3})}function lC(e,t){const n=O.wallet;mu({kind:"add",practice:!1,permission:t,title:()=>P().progress.adding,run:async(r,i)=>n.deposit(n.token(await n.chain(),ie),e,r,i),finish:(r,i)=>{const s=Date.now();Gn(),Gh(!1),PC(),$u(r.txHash,{kind:"deposit",at:s,seconds:i}),ln({moved:!1});const o={symbol:ie,amount:Number(xt(e,18,6).replace(/,/g,""))};return{said:`+${oe(o.amount,ie)}`,screen:Au({kind:"added",amount:o,seconds:i,hash:r.txHash,practice:!1,at:s})}},fail:(r,i)=>{i&&ln({moved:!1})}}),qn(Ao)}function Cu(){const e=P().welcome,{me:t}=O;if(t?.hasAccount&&t.payAddress&&!O.wallet)return hC(t.payAddress);const n=t?.mode!=="practice",r=_e(`<div class="top"><span></span><span></span><button id="lang" class="chip" style="height:38px;margin-right:10px">${P().otherLang}</button></div>
    <div class="hero draw">${Gt([[P().paper.paid,"3 USDT"],[P().paper.got,"742,500 PEPE"],[P().paper.trader,`<span class="cover open num">${Ye(Pu)}</span>`]])}</div>
    <h1 class="slogan">${e.head}</h1><p class="sub" style="margin-top:12px">${e.sub}</p>
    <div class="foot">${n?Q("open",e.open):""}${Q("try",e.tryIt,n?"soft":"main")}${n?Q("words",e.haveWords,"bare"):""}<p class="said center tiny">${P().unofficial}</p></div>`,"welcome");r.on("lang",async()=>{await qh(O.lang==="ko"?"en":"ko"),Da()}),r.on("try",()=>void Er()),r.on("words",()=>be(Io)),r.on("open",async()=>{const i=r.el("open");i.disabled=!0;const s=await new Ch().settings().then(()=>!1,a=>a instanceof Hn&&a.regionBlocked);if(!r.live)return;if(i.disabled=!1,!s)return void Zs();const o=Zt(`<h2>${P().home.blocked}</h2><p class="sub">${e.blockedSub}</p><div class="foot">${Q("try",e.tryIt)}${Q("anyway",e.anyway,"bare")}</div>`,P().home.blocked);o.on("try",()=>void Er()),o.on("anyway",()=>void Zs())})}const _C=e=>()=>{const t=P().created,n=_e(`${ge()}<span class="stampmark">${le("check",28,3)}</span><h1 style="margin:18px 0 26px">${e?t.headBack:t.head}</h1>
    ${e?"":vh([{text:t.one,sub:`${t.oneSub} ${t.kept[O.kept]}`,at:"done"},{text:t.two,sub:t.twoSub,at:"now"},{text:t.three,sub:t.threeSub,at:"next"}])}
    ${Se("eye",Ie?t.botSees:t.onlyYou)}
    <div class="foot">${e?Q("home",t.home):Q("words",t.words)+Q("home",P().later,"bare")}</div>`);n.on("words",()=>{Ne(Me),be(Ui(!0))}),n.on("home",()=>Ne(Me,void 0,"forward"))};function hC(e){const t=P().known,n=_e(`${ge()}<h1>${t.head}</h1><p class="sub">${t.sub}</p>
    <div class="rows" style="margin:18px 0">${Pe(t.theirs,Ye(e))}</div>
    <p class="said">${t.freshNote}</p>
    <div class="foot">${Q("restore",t.restore)}${Q("fresh",t.fresh,"soft")}${Q("try",P().welcome.tryIt,"bare")}</div>`);n.on("restore",()=>be(Io)),n.on("fresh",()=>void Zs(void 0,!1,!0)),n.on("try",()=>void Er())}const xm=e=>()=>{const t=P().known,n=_e(`${ge()}<h1>${t.botHead}</h1><p class="sub">${t.botSub}</p>
    <div class="rows" style="margin:18px 0">${Pe(t.theirs,Ye(e))}${Pe(t.mine,Ye(O.wallet.payAddress))}</div>
    <div class="foot">${Q("restore",t.restore)}${Q("use",t.use,"soft")}</div>`);n.on("restore",()=>be(Io)),n.on("use",async()=>{await yu(!0),Ne(Me,void 0,"forward")})},Ui=(e=!1)=>()=>{const t=P().backup,n=s=>`<ol class="words${s?"":" covered"}">${Array.from({length:24},(o,a)=>`<li><i class="num">${a+1}</i><span>${s?Te(s[a]):"·····"}</span></li>`).join("")}</ol>`,r=_e(`${ge({back:Ze()})}<h1>${t.head}</h1><p class="sub">${t.sub}</p>
    <div id="list" style="margin:22px 0 10px">${n()}</div>
    <div class="foot" id="foot">${Q("show",t.show)}${e?Q("later",P().later,"bare"):""}</div>`),i=()=>Ne(Me,void 0,"forward");r.on("later",i),r.on("show",()=>{Ae("tap"),r.el("list").innerHTML=n(Xh(O.wallet.seed).split(" ")),r.el("foot").innerHTML=Q("wrote",t.wrote)+(e?Q("later",P().later,"bare"):""),r.on("wrote",()=>be(mC(e))),r.on("later",i)})},ia=(e,t)=>{const n=[...e];return Array.from({length:Math.min(t,n.length)},()=>n.splice(Math.floor(Math.random()*n.length),1)[0])},mC=e=>()=>{const t=P().backup,n=Xh(O.wallet.seed).split(" "),r=ia(n.map((a,c)=>c),3).sort((a,c)=>a-c);let i=0;const s=_e(`${ge({back:Ze()})}<div id="ask"></div><div class="foot">${Q("again",t.again,"soft")}${Q("skip",t.skip,"bare")}</div>`),o=()=>{const a=n[r[i]],c=ia([a,...ia([...new Set(n)].filter(u=>u!==a),3)],4);s.el("ask").innerHTML=`<p class="sub num" style="margin-bottom:8px">${t.of(i+1,r.length)}</p><h1>${t.ask(r[i]+1)}</h1><p class="sub">${t.askSub}</p>
      <div class="choices" style="margin-top:28px">${c.map(u=>`<button class="pill soft" data-do="answer" data-with="${Te(u)}">${Te(u)}</button>`).join("")}</div><p id="hint" class="hint center" style="margin-top:16px" role="alert"></p>`};s.acts({answer:(a,c)=>{if(a!==n[r[i]]){Ae("error"),s.el("hint").textContent=t.wrong(r[i]+1),c.classList.remove("shake"),c.offsetWidth,c.classList.add("shake");return}Ae("pick"),c.classList.add("right"),setTimeout(()=>{if(s.live){if(++i<r.length)return o();Yh(),qn(bC(e))}},320)}}),s.on("again",Xn),s.on("skip",()=>Ne(Me)),o()},bC=e=>()=>{const t=P().backup;Ae("success");const n=_e(`${ge()}<span class="stampmark">${le("check",28,3)}</span><h1 style="margin-top:18px">${t.okHead}</h1><p class="sub">${t.okSub}</p>
    <div class="foot">${e?Q("add",P().created.addMoney)+Q("home",P().created.home,"bare"):Q("home",P().done)}</div>`);n.on("home",()=>Ne(Me)),n.on("add",()=>{Ne(Me),be(Eo)})};function Io(){const e=P().restore,t=_e(`${ge({back:Ze()||!cP()})}<h1>${e.head}</h1><p class="sub">${e.sub}</p>
    ${O.wallet?`<div class="notices">${Se("alert",e.wipe,{kind:"warn"})}<button id="see" class="link">${e.seeWords}</button></div>`:""}
    <textarea id="words" class="field" rows="6" style="margin-top:20px" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${e.placeholder}" aria-label="${e.head}"></textarea>
    <p class="said num" id="count" style="margin-top:8px">${e.count(0)}</p><p id="hint" class="hint" role="alert"></p>
    <div class="foot">${Q("go",e.go,"main",!0)}</div>`),n=t.el("words");n.addEventListener("input",()=>{const r=n.value.trim()?n.value.trim().split(/\s+/).length:0;t.el("count").textContent=e.count(r),t.el("hint").textContent="",t.el("go").disabled=r!==24}),t.on("see",()=>be(Ui())),t.on("go",async()=>{const r=lA(n.value);if(!r){Ae("error"),t.el("hint").textContent=e.bad;return}n.value="",await Zs(r,!0)})}async function Zs(e=wP(),t=!1,n=!1){await dA(e),t&&Yh();const r=await yu(n);if(r!==void 0)return Ne(xm(r),void 0,"forward");O.practice=null,Ne(_C(t),void 0,"forward")}const df=e=>`<span class="open">${e}</span>`;function Za(e,t){const n=P().paper;return Gt(e.kind==="wallet"?[[n.from,qe(8)],[n.to,df(Ye(e.address))],...t?[[n.amount,df(t)]]:[]]:[[n.from,qe(8)],[n.to,qe(7)],[n.amount,qe(4.6)]],{small:!0})}function Su(){let e="";return()=>{const t=P().out,n=_e(`${ge({back:Ze()})}<h1>${t.head}</h1>
      <div class="ask"><textarea id="to" class="field" rows="3" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="${t.placeholder}" aria-label="${t.head}">${Te(e)}</textarea><button id="paste" class="chip">${t.paste}</button></div>
      <div id="kind" aria-live="polite"></div>
      <div class="foot">${Q("next",t.next,"main",!0)}</div>`),r=n.el("to");let i=null;const s=()=>{e=r.value,i=GP(e);const o=i?.kind==="anomapay"&&i.payAddress===O.wallet?.payAddress;n.el("kind").innerHTML=o?`<p class="hint">${t.own}</p>`:i?`<p class="said" style="margin:18px 0 12px">${i.kind==="wallet"?t.open:t.hidden}</p>${Za(i)}${i.kind==="wallet"?`<div style="margin-top:14px">${Se("alert",t.notBack,{kind:"warn"})}</div>`:""}`:e.trim().length>=42?`<p class="hint">${t.bad}</p>`:"",o&&(i=null),n.el("next").disabled=!i};r.addEventListener("input",s),n.on("paste",async()=>{r.focus();const o=await navigator.clipboard?.readText?.().catch(()=>"");o&&(r.value=o.trim()),s()}),n.on("next",()=>i&&be(pC(i))),s()}}function pC(e){let t=ie,n;const r=async()=>{const i=P().out,o=(wi()??await gi(6e4)).picture.holdings,a=o.find(m=>m.symbol===t)??o[0];if(!a){_e(`${ge({back:Ze()})}<h1>${i.much}</h1><p class="sub">${i.nothing}</p>`);return}t=a.symbol,(!n||n.token.symbol!==t)&&(n=new bm(a.token));const c=n,u=Ue(t,a.token),d=_e(`${ge({back:Ze()})}<h1 class="quiet">${i.much}</h1>
      <div class="entry">${pm(i.much,"",Be(u))}<p id="about" class="sub num">&nbsp;</p>
      <button id="pick" class="pick"${o.length<2?" disabled":""}>${Kn(u,!0)}${Be(u)}${o.length>1?le("dn",18):""}</button></div>
      <p id="hint" class="hint center" role="alert"></p>
      <button id="have" class="link center num">${P().trade.have(oe(a.amount,t))}</button>
      <div class="chips" id="chips">${[25,50,75,100].map(m=>`<button class="chip num" data-n="${m}" aria-pressed="false">${m===100?P().all:`${m}%`}</button>`).join("")}</div>
      ${ym()}<div class="foot">${Q("see",i.check,"main",!0)}</div>`,"entering"),l=m=>m===100?a.units:a.units*BigInt(m)/100n,f=()=>{const m=c.odd?0n:c.units;d.el("about").innerHTML=m>0n&&a.price&&t!==ie?`≈ ${Yt(gt(m,a.token)*a.price)}`:"&nbsp;",d.el("hint").textContent=wm(c,a.units),d.el("see").disabled=m<=0n||m>a.units||c.odd,d.root.querySelectorAll(".chip").forEach(w=>w.setAttribute("aria-pressed",String(m>0n&&m===l(Number(w.dataset.n)))))},_=gm(d,c,f),p=m=>{c.set(l(m),m===100),Ae("pick"),_(),f()};f(),d.on("have",()=>p(100)),d.el("chips").addEventListener("click",m=>{const w=Number(m.target.closest("[data-n]")?.dataset.n);w&&p(w)}),d.on("pick",()=>{const m=Zt(`<h2>${P().home.have}</h2>${o.map(w=>`<button class="coin${w.symbol===t?" on":""}" data-do="choose" data-with="${Te(w.symbol)}">${Kn(Ue(w.symbol,w.token))}<span><b>${Be(Ue(w.symbol,w.token))}</b><span class="sub num">${oe(w.amount,w.symbol)}</span></span></button>`).join("")}`,P().home.have);m.acts({choose:w=>{m.close(),t=w,r()}})}),d.on("see",()=>be(yC(e,a.token,c.all?"all":c.units,gt(c.units,a.token))))};return r}function yC(e,t,n,r){return async()=>{const i=P().out,s=e.kind==="wallet"?e.address:e.payAddress,o=_e(`${ge({back:Ze()})}<h1 id="title">${i.review(oe(r,t.symbol))}</h1>
      <div id="warn" class="notices"></div>
      <p class="said" style="margin-top:20px">${i.to} · ${e.kind==="wallet"?i.wallet:i.account}</p>
      <p class="whom">${e.kind==="wallet"?xh(s):`<span class="long">${Te(s)}</span>`}</p>
      <div class="rows" id="rows">${Pe(i.gets,Ve(5))}${Pe(i.left,Ve(5))}</div>
      <h2 class="part">${P().review.seen}</h2><div id="paper">${Za(e,oe(r,t.symbol))}</div>
      <div class="foot stick"><p class="said center">${i.final}</p>${Q("go",i.go,"go",!0)}${Q("no",P().review.no,"bare")}</div>`);o.on("no",Xn),o.acts({log:Fi});const a=vo();try{const c=await a.balances(),u=await a.prepareSend(t,n,e,c);if(!o.live)return;const d=gt(u.amount,t),l=du(gt(u.fee,t),t.symbol);o.el("title").innerHTML=i.review(oe(d,t.symbol)),o.el("rows").innerHTML=Pe(i.gets,oe(d,t.symbol))+Pe(i.left,l),o.el("paper").innerHTML=Za(e,oe(d,t.symbol));const f=o.el("go");f.disabled=!1,f.addEventListener("click",()=>{const _={symbol:t.symbol,amount:d};mu({kind:"send",practice:a.practice,toOther:!0,title:()=>P().progress.sending(Be(Ue(t.symbol,t))),run:(p,m)=>a.sendOut(t,u.amount,e,c.unspent,p,{feeHint:u.fee,accepted:w=>{m.accepted?.(w),ln({moved:!0})}}),finish:(p,m)=>{const w=Date.now();return Gn(),$u(p.txHash,{kind:e.kind==="wallet"?"open":"hidden",at:w,fee:l,seconds:m,to:e.kind==="wallet"?e.address:Ye(e.payAddress)}),e.kind==="wallet"&&ln({moved:!0,out:_}),{said:`−${oe(d,t.symbol)}`,screen:Au({kind:"sent",amount:_,to:e,fee:l,seconds:m,hash:p.txHash,practice:a.practice,at:w})}},fail:(p,m)=>{Gn(),m&&ln({moved:!0})}}),qn(Ao)})}catch(c){if(pe(`failed: ${String(c)}`),!o.live)return;o.el("warn").innerHTML=`${Se("alert",Rt(c,O.lang),{kind:"bad"})}<button data-do="log" class="link">${P().failed.log}</button>`,o.el("rows").innerHTML=""}}}const gC="https://github.com/mycyi1994-hash/BinanceHACK",tn=(e,t,n="",r="")=>`<button class="row" data-do="${e}"><span><b>${t}</b>${n?`<small>${n}</small>`:""}</span>${r?`<span class="value num">${r}</span>`:""}${le("chev",18)}</button>`,ff=[["maxPerTrade",[30,50,100,300,null]],["maxPerDay",[100,300,500,1e3,null]],["stopLossPct",[5,10,20,30,null]],["takeProfitPct",[20,50,100,200,null]]];function lf(e,t){const n=P().settings;return t==null?e.startsWith("max")?n.none:n.off:e==="stopLossPct"?`−${t}%`:e==="takeProfitPct"?`+${t}%`:`${t} USDT`}function wC(){const e=P().settings,{me:t,wallet:n,practice:r}=O,i={maxPerTrade:e.perBuy,maxPerDay:e.perDay,stopLossPct:e.fall,takeProfitPct:e.rise},s=_e(`${ge({back:Ze()})}<h1>${e.head}</h1>
    <div class="list" style="margin-top:14px">
      <div class="row"><span><b>${e.language}</b></span>${$o("lang",["English","한국어"],O.lang==="ko"?1:0)}</div>
      ${n?tn("words",e.words,"",Vh()?e.checked:e.unchecked):""}
      ${tn("practice",e.practice,"",r?e.practiceOn:e.practiceOff)}
      ${n?"":tn("open",e.open)}
    </div>
    ${t?`<h2 class="part">${e.limits}</h2><p class="said">${e.limitsNote}</p><div class="list">${ff.map(([a])=>tn("rule",i[a],"",lf(a,t.rules[a])).replace('data-do="rule"',`data-do="rule" data-with="${a}"`)).join("")}</div>`:""}
    ${n?`<h2 class="part">${e.accountHead}</h2><div class="list">${tn("account",e.account,e.accountSub,Ye(n.payAddress))}${tn("address",e.address,e.addressSub,Ye(n.depositAccount.address))}${tn("restore",e.restore)}${tn("log",e.log)}</div>`:""}
    <h2 class="part">${e.aboutHead}</h2><p class="said">${P().unofficial}</p>
    <button class="link" data-do="source" style="margin-top:8px">${e.source} ${le("out",15)}</button><div style="height:32px"></div>`),o=(a,c,u)=>{Zt(`<h2>${a}</h2><p class="said">${c}</p><p class="long" style="margin:14px 0">${Te(u)}</p><div class="foot">${Q("copy",P().copy)}</div>`,a).on("copy",()=>void pi(u))};s.el("lang").addEventListener("click",async a=>{const c=a.target.closest("[data-at]")?.dataset.at,u=c==="1"?"ko":"en";c===void 0||a.target.id==="lang"||u===O.lang||(Ae("tap"),await qh(u),Da())}),s.acts({words:()=>be(Ui()),practice:()=>void(r?Am():Er()),open:()=>be(kC),rule:a=>{const c=ff.find(([d])=>d===a),u=Zt(`<h2>${i[c[0]]}</h2><div class="picks">${c[1].map(d=>`<button class="chip num" data-do="set" data-with="${d??""}" aria-pressed="${(t.rules[c[0]]??null)===d}">${lf(c[0],d)}</button>`).join("")}</div>`,i[c[0]]);u.acts({set:async d=>{Ae("pick"),await uA(c[0],d===""?null:Number(d)),u.close(),Da()}})},account:()=>o(e.account,e.accountSub,n.payAddress),address:()=>o(e.address,e.addressSub,n.depositAccount.address),restore:()=>be(Io),log:Fi,source:()=>cu(gC)})}const kC=()=>Cu();let mt=!1,Qn=!1,Xa=0,ns=0n;const vC=()=>(mt=!0,Me()),Ja=e=>`<span class="${e<0?"down":"up"}">${Ke(e)}</span>`,$m=e=>e.cost&&e.value!==void 0?(e.value/e.cost-1)*100:void 0;function xC(e){const t=Ue(e.symbol,e.token),n=e.symbol===ie,r=$m(e);return`<button class="coin" data-do="coin" data-with="${e.token.address}">${Kn(t)}
    <span><b>${Be(t)}</b><span class="sub num">${n?P().cash:e.price?`$${ke(e.price)}`:P().coin.noPrice}</span></span>
    <span class="r num"><b>${e.value===void 0?"—":Yt(e.value)}</b><span class="sub">${n?ct(e.amount):mi(e.amount)}${r===void 0?"":` · ${Ja(r)}`}</span></span></button>`}function $C(e){const t=P().coin,n=Ue(e.symbol,e.token),r=e.symbol===ie,i=$m(e),s=Zt(`<div class="coin" style="padding:0 44px 14px 0">${Kn(n)}<span><b style="font-size:20px">${Be(n)}</b><span class="sub">${r?P().cash:n.shelf==="stock"?`${Te(n.symbol)} · ${P().trade.stocks}`:Te(n.name)}</span></span></div>
     ${r?"":`<div class="big num" style="font-size:38px">${e.price?`$${ke(e.price)}`:"—"}</div>`}
     <div class="rows" style="margin-top:14px">
       ${r||e.day===void 0?"":Pe(t.day,Ja(e.day))}
       ${Pe(t.have,oe(e.amount,e.symbol))}
       ${e.value===void 0?"":Pe(t.worth,Yt(e.value))}
       ${e.cost?Pe(t.paid,Yt(e.cost)):""}
       ${i===void 0?"":Pe(t.result,`${Pm(e.value-e.cost)} · ${Ja(i)}`)}
     </div>
     <div class="foot two">${r?Q("left",P().send,"soft")+Q("right",P().buy):Q("left",t.sellIt,"soft")+Q("right",t.more)}</div>`,Be(n)),o=a=>{s.close(),be(a)};s.on("left",()=>o(r?Su():Mn("sell",e.symbol))),s.on("right",()=>o(r?Mn("buy"):Mn("buy",e.symbol)))}const Pm=e=>`${e>0?"+":""}${Yt(e)}`;async function Me(){const e=P().home,t=!!O.practice,n=_e(`
    ${t?`<div class="ribbon"><span>${e.pretend}</span><button data-do="top">${e.more}</button><button data-do="leave">${e.leave}</button></div>`:""}
    <div class="homebar">${$o("eyes",[e.mine,e.others],mt?1:0,"eyes")}<button data-do="settings" class="round" aria-label="${P().settings.head}">${le("dots")}</button></div>
    <h1 class="balance"><span id="total" class="mine secret"></span></h1>
    <div id="line"></div>
    <div id="body"></div>`,"home"),r=n.el("total"),i=n.el("body");let s=wi(),o;const a={};let c="";const u=()=>{const g=[],v=Xr();return v&&!v.end?g.push(Se("wait",e.busy(v.title(),Math.round((Date.now()-v.startedAt)/1e3)),{kind:"warn",act:"job"})):v?.end&&!v.end.ok&&g.push(v.end.pending?Se("alert",P().pending.head,{sub:P().pending.warn,kind:"warn",act:"job"}):Se("alert",P().failed.head,{sub:Rt(v.end.error,O.lang),kind:"bad",act:"job"})),o instanceof Hn&&o.regionBlocked?g.push(Se("alert",e.blocked,{sub:e.blockedSub,kind:"warn",act:"practise"})):o&&g.push(Se("alert",e.noData,{sub:Rt(o,O.lang),kind:"bad",act:"again"})),ns>0n&&!t&&g.push(Se("down",e.waiting(xt(ns,18,2)),{sub:e.waitingSub,kind:"warn",act:"deposit"})),!t&&!Vh()&&g.push(Se("pen",e.words,{sub:e.wordsSub,act:"words"})),g.length?`<div class="notices">${g.slice(0,2).join("")}</div>`:""},d=()=>{const g=`<div class="acts">
      <button class="act" data-do="buy"><span>${le("plus")}</span>${P().buy}</button>
      <button class="act" data-do="sell"><span>${le("minus")}</span>${P().sell}</button>
      <button class="act" data-do="deposit"><span>${le("down")}</span>${P().add}</button>
      <button class="act" data-do="send"><span>${le("out")}</span>${P().send}</button></div>`;if(!s)return`${g}${u()}${o?"":`<div class="ghosts">${`<div class="coin"><span class="disc"></span><span>${Ve(6)}</span><span class="r">${Ve(4)}</span></div>`.repeat(2)}</div>`}`;const{picture:v,bal:x}=s,C=[x.settling?e.settling:x.synced?"":e.syncing,v.unpriced?e.unpriced:""].filter(Boolean),F=x.past.length;return`${g}${u()}
      ${C.map(S=>`<p class="said" style="margin-top:14px">${S}</p>`).join("")}
      ${v.holdings.length?`<div class="head"><h2>${e.have}</h2></div>${v.holdings.map(xC).join("")}`:`<div class="empty"><h2>${e.empty}</h2><p class="sub">${e.emptySub}</p></div>`}
      ${F?`<div class="head"><h2>${e.latest}</h2><button class="link" data-do="records">${e.seeAll}</button></div>${x.past.slice(-3).map((S,U)=>_m(S,F-Math.min(3,F)+U)).reverse().join("")}`:""}`};let l="";const f=()=>{const g=s?Yt(s.picture.total):o?"—":"";r.dataset.text!==g&&(r.dataset.text=g,r.innerHTML=g||Ve(3),r.style.fontSize=`${Math.min(60,520/Math.max(g.length,1))}px`),r.parentElement.className=`balance${mt?Qn?" shown":" struck":""}`,mt&&!Qn?r.setAttribute("aria-label",P().paper.hidden):r.removeAttribute("aria-label");const v=s?.picture.profit;n.el("line").innerHTML=`<p class="sub">${mt?Qn?P().eye.ordinaryCaption:P().eye.caption:v?e.profit(`<span class="${v.money<0?"down":"up"} num">${Pm(v.money)}`,`${Ke(v.pct)}</span>`):"&nbsp;"}</p>`;const x=mt?s?WA(s,a,Qn):u():d();x!==l&&(i.innerHTML=l=x)},_=()=>{if(!mt||!s)return;const g=`${s.bal.past.length}|${Math.floor(Date.now()/6e4)}`;g!==c&&VA(s,a,()=>n.live&&f()),c=g},p=async g=>{try{s=await gi(g),o=void 0}catch(v){pe(`failed: ${String(v)}`),o=v}return n.live&&f(),_(),s&&(s.bal.settling||!s.bal.synced)?5e3:15e3},m=async()=>{if(t||!O.wallet||Date.now()-Xa<6e4)return;const{chain:g,picture:v}=await gi(6e4);v.holdings.length&&!fA()||(Xa=Date.now(),ns=(await O.wallet.waiting(O.wallet.token(g,ie))).tokenBalance,n.live&&f())},w=g=>{mt!==g&&(mt=g,Qn=!1,Ae("tap"),n.el("eyes").dataset.at=g?"1":"0",n.root.querySelectorAll("#eyes button").forEach((v,x)=>v.setAttribute("aria-pressed",String(x===Number(g)))),i.classList.remove("come"),f(),i.offsetWidth,i.classList.add("come"),_())};n.root.addEventListener("click",g=>{const v=g.target.closest(".seg [data-at]");if(v){if(v.closest("#eyes"))return w(v.dataset.at==="1");Qn=v.dataset.at==="1",Ae("tap"),f()}}),i.addEventListener("click",g=>{g.target.closest("#lookup")&&s&&YA(s,a,()=>n.live&&f())}),n.acts({settings:()=>be(wC),buy:()=>be(Mn("buy")),sell:()=>be(Mn("sell")),deposit:()=>be(Eo),send:()=>be(Su()),words:()=>be(Ui()),records:()=>be(JA),record:g=>mm(s.bal.past[Number(g)]),coin:g=>{const v=s?.picture.holdings.find(x=>x.token.address===g);v&&$C(v)},job:()=>{const g=Xr();if(g){if(!g.end)return be(Ao);g.end.ok||be(g.end.pending?dm:fm(g.end.error))}},again:()=>{o=void 0,f(),p(0)},practise:()=>void Er(),top:async()=>{await O.practice?.books.top(),Gn(),Ae("success"),bi(`${le("plus",18,3)} 100 USDT`),p(0)},leave:()=>void Am()}),f(),Rh(n,()=>{const g=Xr();g?.end?.ok&&(bi(`${le("check",18,3)} ${P().receipt.toast(g.end.said)}`),Ri(),p(0)),f()}),lu(n,()=>p(3e3)),m().catch(g=>pe(`deposit address: ${String(g)}`))}function PC(){ns=0n,Xa=Date.now()}async function Er(){await Hh(!0),mt=!1,Ne(Me,void 0,"forward")}async function Am(){await Hh(!1),mt=!1,Ne(O.wallet?Me:Cu)}const Cm=()=>Pr(),Sm=e=>async()=>{const t=P().order,n=_e(`${ge()}<h1>${Ve(8)}</h1><p>${Ve(14)}</p>`),{status:r,data:i}=await We(`/api/order/${encodeURIComponent(e)}`).catch(()=>({status:0,data:{}}));if(!n.live)return;const s=(o,a)=>Co(o,a,P().receipt.toChat,Cm)();return r===0?s(P().crash,P().trouble.offline):r!==200?s(t.none,t.noneSub):i.status!=="pending"||Date.now()>i.expiresAt?s(t.old,t.oldSub):i.practice?Ya({order:i,purse:O.practice??new yi(new bu)})():O.wallet?Ya({order:i,purse:O.wallet})():s(t.noAccount,t.noAccountSub)},_f=e=>async()=>{const t=_e(`${ge()}<h1>${Ve(8)}</h1><p>${Ve(14)}</p>`),{status:n,data:r}=await We("/api/offer",e).catch(()=>({status:0,data:{}}));if(t.live)return n===200&&r.id?Sm(r.id)():Co(P().order.refused,n===0?P().trouble.offline:Te(r.text??"").replace(/\n/g,"<br>"),P().receipt.toChat,Cm)()};function AC(e){const t=e.get("practice")==="1",[n,r,i]=[e.get("order"),e.get("plan"),e.get("sell")];if(n)return Sm(n);if(r)return _f({plan:r,practice:t});if(i)return _f({sell:i,share:Number(e.get("share"))||100,practice:t})}const CC={deposit:()=>Eo,withdraw:()=>Su(),trade:()=>Mn("buy"),backup:()=>O.wallet?Ui():Me};async function SC(){const e=new URLSearchParams(location.search),t=e.get("screen")??"";if(t==="practice"&&!O.practice)return Er();const n=t==="create";if(O.wallet&&(n||!O.practice)){const i=await yu();if(i!==void 0)return Ne(xm(i),void 0,"none");n&&(O.practice=null)}const r=O.wallet||O.practice&&!n;Ne(r?t==="eye"?vC:Me:Cu,AC(e)??(r?CC[t]?.():void 0),"none")}Q$();Y$(Xn);try{const[e]=await Promise.all([nP(Dh),cA(),D_()]);e&&/^0x[0-9a-f]{64}$/.test(e.value)&&(O.kept=e.kept,O.wallet=new Mh(Ge(e.value))),await SC()}catch(e){pe(`failed: ${String(e)}`),Co(P().crash,Rt(e,O.lang),P().retry,()=>location.reload())()}
