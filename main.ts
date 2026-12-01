import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output'
const[V,U,D,A,R,C,M]=['#VALUE!','#NUM!','#DIV/0!','#N/A','#REF!','#CIRC!','#NAME?'].map(e=>({e}))
const G=v=>v&&v.e,th=v=>{throw v}
let m,u,p
const EP=Date.UTC(1899,11,30)/864e5
const fin=x=>Number.isFinite(x)?x:th(U)
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const n2=v=>G(v)?th(v):typeof v=='number'?v:v===null?0:typeof v=='boolean'?v?1:0:(m=NR.exec(v))?m[2]?+m[1]/100:+m[1]:th(V)
const t2=v=>G(v)?th(v):typeof v=='string'?v:v===null?'':typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15)
const b2=v=>G(v)?th(v):typeof v=='boolean'?v:v===null?false:typeof v=='number'?v!==0:['TRUE','FALSE'].includes(u=v.toUpperCase())?u=='TRUE':th(V)
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2
const nz=(v,t)=>v===null?(typeof t=='number'?0:typeof t=='string'?'':false):v
const ord=(a,b)=>{if(G(a))th(a);if(G(b))th(b);a=nz(a,b);b=nz(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)]
function parse(s){const ts=[];let q,i=0;TK.lastIndex=0;while(TK.lastIndex<s.length&&(q=TK.exec(s)))ts.push(q)
const op=v=>ts[i]?.[5]===v
const bin=(n,o)=>()=>{let a=n();while(ts[i]&&o.includes(ts[i][5]))a=['b',ts[i++][5],a,n()];return a}
const prim=()=>{const t=ts[i++]
if(t[1]||t[2])return['l',t[1]?+t[1]:t[2].slice(1,-1).replaceAll('""','"')]
if(t[3]){let[a,b]=t[3].replaceAll('$','').split(':').map(at);b=b||a;return['R',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(t[4]){const w=t[4].toUpperCase(),a=[];if(!op('('))return['l',w=='TRUE'];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}
const e=cmp();i++;return e}
const un=()=>op('-')||op('+')?['n',ts[i++][5],un()]:prim()
const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a}
const cmp=bin(bin(bin(bin(bin(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>='])
return cmp()}
function wb(text){const cells=new Map(),od=[]
for(const l of text.split('\n')){if(!l)continue;const[f,s]=l.split('\t'),x={f,c:f.charCodeAt(0)-64,r:+f.slice(1)}
if(s[0]=='='){x.a=parse(s.slice(1));od.push(x)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s
cells.set(x.r*32+x.c,x)}
const dp=new Map()
const nm=(n,s)=>{if(!Array.isArray(n))return;if(n[0]=='R'){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++){const x=cells.get(r*32+c);if(x&&x.a)s.add(x)}}else for(const y of n)nm(y,s)}
for(const x of cells.values())if(x.a){const s=new Set();nm(x.a,s);dp.set(x,s)}
const ci=new Set()
for(const x of cells.values())if(x.a){const s=new Set(dp.get(x));let n=0;while(s.size>n){n=s.size;for(const y of[...s])for(const z of dp.get(y))s.add(z)}if(s.has(x))ci.add(x)}
const get=(c,r)=>{const x=cells.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(ci.has(x))return C;if(!('v'in x)){try{x.v=ev(x.a)??0}catch(e){x.v=e}}return x.v}
const rc=n=>n[0]=='R'?[n[1],n[2],n[3],n[4]]:null
const cellsOf=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o}
const nums=a=>{const o=[];for(const n of a){const q=rc(n);if(q)for(const v of cellsOf(q)){if(G(v))th(v);if(typeof v=='number')o.push(v)}else o.push(n2(ev(n)))}return o}
const whole=v=>G(v)?th(v):Math.trunc(v)
const wn=a=>whole(n2(ev(a)))
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||G(x)||rk(x)!=rk(v))continue;const o=ord(x,v);if(t==0){if(o==0)return k}else if(o<=0)f=k;else break}return f}
const sm=a=>{let s=0;for(const v of a)s+=v;return s}
const lk=a=>{const v=ev(a[0]);const q=rc(a[1]);if(!q)throw V;return[v,q]}
const side=(a,l)=>{const t=t2(ev(a[0]));const n=a.length==2?wn(a[1]):1;return l?t.slice(0,n):t.slice(-n)}
const part=(a,k)=>{const n=Math.floor(n2(ev(a[0])));const d=new Date((n+EP)*864e5);return k==0?d.getUTCFullYear():k==1?d.getUTCMonth()+1:d.getUTCDate()}
const FN={
SUM:a=>fin(sm(nums(a))),
AVERAGE:a=>{const x=nums(a);return x.length?fin(sm(x)/x.length):th(D)},
MIN:a=>{const x=nums(a);return x.length?Math.min(...x):0},
MAX:a=>{const x=nums(a);return x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cellsOf(q))if(typeof v=='number')n++;continue}const v=ev(x);if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&NR.test(v))n++}return n},
IF:a=>{const c=b2(ev(a[0]));return c?ev(a[1]):ev(a[2])},
VLOOKUP:a=>{const[v,q]=lk(a);const c=wn(a[2]);const ap=a.length==4?b2(ev(a[3])):true;if(c>q[2]-q[0]+1)throw R;const k=look(v,cellsOf([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)throw A;return get(q[0]+c-1,q[1]+k)},
INDEX:a=>{const q=rc(a[0]);if(!q)throw V;let r=wn(a[1]);let c=1;if(a.length==3)c=wn(a[2]);if(r<1||c<1)throw V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)throw R;return get(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const[v,q]=lk(a);let t=1;if(a.length==3)t=Math.sign(wn(a[2]));const k=look(v,cellsOf(q),t);return k<0?th(A):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cellsOf(q):[ev(x)])s+=t2(v)}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>t2(ev(a[0])).length,
DATE:a=>{const y=wn(a[0]),mo=wn(a[1]),d=wn(a[2]);if(y<1900)throw U;return Date.UTC(y,mo-1,d)/864e5-EP},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)}
const bn=(o,a,b)=>{
if(o=='&')return t2(a)+t2(b)
if('=<>'.includes(o[0])){const c=ord(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
const x=n2(a),y=n2(b)
return o=='+'?fin(x+y):o=='-'?fin(x-y):o=='*'?fin(x*y):o=='/'?y?fin(x/y):th(D):x?((p=x**y),p!==p?U:fin(p)):y<0?th(D):y?0:U}
const ev=n=>{const k=n[0]
if(k=='l')return n[1]
if(k=='R')return!(n[1]-n[3]|n[2]-n[4])?get(n[1],n[2]):th(V)
if(k=='n')return n[1]=='+'?ev(n[2]):-n2(ev(n[2]))||0
if(k=='p')return n2(ev(n[1]))/100
if(k=='f'){const f=FN[n[1]];if(!f)throw M;return f(n[2])}
return bn(n[1],ev(n[2]),ev(n[3]))}
const fmt=v=>G(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):String(v==0?0:v)
return od.map(x=>x.f+'\t'+fmt(get(x.c,x.r))+'\n').join('')}
for(const id of readdirSync(I)){const o=O+'/'+id;mkdirSync(o,{recursive:true});writeFileSync(o+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
