import{mkdirSync as D,readdirSync as R,readFileSync as G,writeFileSync as J}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),V='#VALUE!',U='#NUM!',X=v=>v&&v.e;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){let t=[],m,i=0;TK.lastIndex=0;while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);
const o=v=>t[i]?.[5]===v,b=(n,ps)=>()=>{let a=n();while(t[i]&&ps.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a},
p=()=>{const w=t[i++];if(w[1]||w[2])return['l',w[1]?+w[1]:w[2].slice(1,-1).replaceAll('""','"')];
if(w[3]){const[a,c]=w[3].replaceAll('$','').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]);return c?['g',Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])]:['r',a[0],a[1]]}
if(w[4]){const u=w[4].toUpperCase();if(!o('('))return u=='TRUE'?['l',!0]:u=='FALSE'?['l',!1]:['m',u];let a=[];for(i++;!o(')');o(',')&&i++)a.push(cmp());i++;return['f',u,a]}
const e=cmp();i++;return e},
u=()=>(o('-')||o('+')?['n',t[i++][5],u()]:p()),c=()=>{let a=u();for(;o('%');i++)a=['p',a];return a},
cmp=b(b(b(b(b(c,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return cmp()}
const K=s=>s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
function S(t){let M={};for(const l of t.split('\n')){if(!l)continue;const[i,j]=l.split('\t'),x={c:i.charCodeAt(0)-64,r:+i.slice(1),n:i,f:j},F=j[0]=='=';M[x.r*32+x.c]={...x,a:F?P(j.slice(1)):0,v:F?void 0:K(j)}}
const Fs=Object.values(M).filter(x=>x.a);
for(const f of Fs){let s=new Set();const w=n=>{if(n[0]=='r'){const g=M[n[2]*32+n[1]];if(g&&g.a)s.add(g)}else if(n[0]=='g'){for(const g of Fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])s.add(g)}else if(n[0]=='b'){w(n[2]);w(n[3])}else if(n[0]=='n')w(n[2]);else if(n[0]=='p')w(n[1]);else if(n[0]=='f')for(const a of n[2])w(a)};w(f.a);f.dp=[...s]}
const cc=new Set(),dk=(t,f,s)=>{for(const w of f.dp)if(w===t)cc.add(t);else if(!s.has(w)){s.add(w);dk(t,w,s)}};
for(const f of Fs)dk(f,f,new Set([f]));
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'||typeof v=='boolean'?+v:v===null?0:X(v)?v:(m=>m?m[2]?+m[1]/100:+m[1]:E(V))(NT.exec(v));
const T=v=>v===null?'':typeof v=='string'?v:X(v)?v:typeof v=='number'?(v===0?'0':''+Number(v.toPrecision(15))):v?'TRUE':'FALSE';
const B=v=>typeof v=='boolean'?v:X(v)?v:v===null?!1:typeof v=='number'?v!==0:(v=v.toUpperCase())=='TRUE'?!0:v=='FALSE'?!1:E(V);
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2,z=v=>typeof v=='number'?0:typeof v=='string'?'':!1;
const O=(a,b)=>{if(a===null)a=z(b);if(b===null)b=z(a);const x=rk(a),y=rk(b);return x-y||(x===1?(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0:+a<+b?-1:+a>+b?1:0)};
const rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:0;
const cv=(c,r)=>{const x=M[r*32+c];return!x?null:!x.a?x.v:cc.has(x)?E('#CIRC!'):x.v===void 0?(x.v=ev(x.a)??0):x.v};
const cs=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o};
const ns=a=>{let o=[];for(const x of a){const q=rc(x);if(q){for(const v of cs(q))if(X(v))return v;else if(typeof v=='number')o.push(v)}else{const v=N(ev(x));if(X(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;const r=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x===null||X(x)||rk(x)!==r)continue;const o=O(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const fn=x=>Number.isFinite(x)?x:E(U),W=v=>X(v)?v:Math.trunc(v);
const A=(a,l,h,f)=>a.length>=l&&a.length<=h?f(a):E(V);
const LU=(a,l,h,f)=>{if(!(a.length>=l&&a.length<=h))return E(V);const v=ev(a[0]);if(X(v))return v;if(v===null)return E('#N/A');const q=rc(a[1]);if(!q)return E(V);return f(v,q)};
const sd=(a,l)=>A(a,1,2,a=>{const t=T(ev(a[0]));if(X(t))return t;const n=a.length==2?W(N(ev(a[1]))):1;if(X(n))return n;if(n<0)return E(V);return l?t.slice(0,n):n===0?'':t.slice(-n)});
const pt=(a,k)=>A(a,1,1,a=>{let n=N(ev(a[0]));if(X(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E(U);const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]});
const F={
SUM:a=>{const x=ns(a);return X(x)?x:fn(x.reduce((s,v)=>s+v,0))},
AVERAGE:a=>{const x=ns(a);return X(x)?x:x.length?fn(x.reduce((s,v)=>s+v,0)/x.length):E('#DIV/0!')},
MIN:a=>{const x=ns(a);return X(x)?x:x.length?Math.min(...x):0},
MAX:a=>{const x=ns(a);return X(x)?x:x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cs(q))if(typeof v=='number')n++}else{const v=ev(x);if(typeof v=='number'||typeof v=='boolean'||(typeof v=='string'&&!X(N(v))))n++}}return n},
IF:a=>A(a,2,3,a=>{const c=B(ev(a[0]));if(X(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):!1}),
VLOOKUP:a=>LU(a,3,4,(v,q)=>{const col=W(N(ev(a[2])));if(X(col))return col;const ap=a.length==4?B(ev(a[3])):!0;if(X(ap))return ap;if(col<1)return E(V);if(col>q[3]-q[1]+1)return E('#REF!');const k=lk(v,cs(['g',q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?E('#N/A'):cv(q[1]+col-1,q[2]+k)}),
INDEX:a=>A(a,2,3,a=>{const q=rc(a[0]);if(!q)return E(V);let row=W(N(ev(a[1])));if(X(row))return row;let col=1;if(a.length==3){col=W(N(ev(a[2])));if(X(col))return col}else if(q[2]==q[4]&&q[3]>q[1]){col=row;row=1}if(row<1||col<1)return E(V);if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return E('#REF!');return cv(q[1]+col-1,q[2]+row-1)}),
MATCH:a=>LU(a,2,3,(v,q)=>{let t=1;if(a.length==3){t=W(N(ev(a[2])));if(X(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return E('#N/A');const k=lk(v,cs(q),t);return k<0?E('#N/A'):k+1}),
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)]){const t=T(v);if(X(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>A(a,1,1,a=>{const t=T(ev(a[0]));return X(t)?t:t.length}),
DATE:a=>A(a,3,3,a=>{const p=a.map(x=>W(N(ev(x))));const e=p.find(X);if(e)return e;const[y,m,d]=p;if(y<1900||y>9999)return E(U);const s=(Date.UTC(y,m-1,d)+2209161600000)/864e5;return s<61||s>2958465?E(U):s}),
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){switch(n[0]){
case'l':return n[1];
case'r':return cv(n[1],n[2]);
case'g':return E(V);
case'm':return E('#NAME?');
case'n':{const v=ev(n[2]);if(n[1]=='+')return v;const x=N(v);return X(x)?x:-x||0}
case'p':{const x=N(ev(n[1]));return X(x)?x:x/100}
case'f':{const f=Object.hasOwn(F,n[1])?F[n[1]]:0;return f?f(n[2]):E('#NAME?')}
case'b':{const o=n[1],a=ev(n[2]),b=ev(n[3]);if(o=='&'){const s=T(a);if(X(s))return s;const t=T(b);return X(t)?t:s+t}
if('<=>'.includes(o[0])){if(X(a))return a;if(X(b))return b;const r=O(a,b);return o=='='?r===0:o=='<>'?r!==0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}
const x=N(a);if(X(x))return x;const y=N(b);if(X(y))return y;
if(o=='+')return fn(x+y);if(o=='-')return fn(x-y);if(o=='*')return fn(x*y);
if(o=='/')return y===0?E('#DIV/0!'):fn(x/y);
if(x===0&&y===0)return E(U);if(x===0&&y<0)return E('#DIV/0!');
const p=Math.pow(x,y);return Number.isNaN(p)?E(U):fn(p)}}}
const Y=v=>X(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v||0);
let o='';for(const x of Object.values(M))if(x.f[0]=='=')o+=x.n+'\t'+Y(cv(x.c,x.r))+'\n';return o}
for(const d of R(I).sort()){const o=O+'/'+d;D(o,{recursive:true});J(o+'/values.txt',S(G(I+'/'+d+'/workbook.txt','utf8')))}
