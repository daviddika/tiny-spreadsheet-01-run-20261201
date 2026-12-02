import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const E=c=>({e:c}),J=v=>v!=null&&typeof v=='object'&&typeof v.e=='string',A=s=>[s.charCodeAt(0)-64,+s.slice(1)],F=Math.floor;
const Q=E('#VALUE!'),NA=E('#N/A'),D0=E('#DIV/0!'),NM=E('#NUM!'),NP=E('#NAME?'),RF=E('#REF!');
const G=v=>isFinite(v)?v:NM,Z=v=>J(v)?v:Math.trunc(v);
const T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![A-Za-z0-9_.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){let t=[],m,i=0;T.lastIndex=0;while(T.lastIndex<s.length&&(m=T.exec(s)))t.push(m);
const o=v=>t[i]?.[5]===v,b=(n,x)=>()=>{let a=n();while(x.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a};
const q=()=>{let w=t[i++];if(w[1]||w[2])return['l',w[1]?+w[1]:w[2].slice(1,-1).replaceAll('""','"')];
if(w[3]){let[p,z]=w[3].replaceAll('$','').split(':'),a=A(p),c=z?A(z):a;return['g',Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1]),z?0:1]}
if(w[4]){let n=w[4].toUpperCase(),a=[];if(o('(')){for(i++;!o(')');o(',')&&i++)a.push(c());i++;return['f',n,a]}return['l',{'TRUE':true,'FALSE':false}[n]??NP]}
let d=c();i++;return d};
const u=()=>(o('-')||o('+')?['n',t[i++][5],u()]:q());
const pw=b(()=>{let a=u();for(;o('%');i++)a=['p',a];return a},'^'),pd=b(pw,'*/'),sm=b(pd,'+-'),cc=b(sm,'&'),c=b(cc,'<>=<=>=');
return c()}
const D=(y,m,d)=>{y-=m<=2?1:0;let a=F(y/400),o=y-a*400;return a*146097+o*365+F(o/4)-F(o/100)+F((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};
const Y=z=>{z+=719468;let a=F(z/146097),o=z-a*146097,y=F((o-F(o/1460)+F(o/36524)-F(o/146096))/365),w=o-(365*y+F(y/4)-F(y/100)),p=F((5*w+2)/153),m=p+(p<10?3:-9);return[y+a*400+(m<=2?1:0),m,w-F((153*p+2)/5)+1]};
const EP=D(1899,12,30);
const N=v=>{if(typeof v=='number')return v;if(v==null)return 0;if(J(v))return v;if(typeof v=='boolean')return v?1:0;let s=v.trim(),p=s.at(-1)=='%';if(p)s=s.slice(0,-1).trim();return/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(s)?p?+s/100:+s:Q};
const X=v=>{if(typeof v=='string')return v;if(v==null)return'';if(J(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+(+v.toPrecision(15))};
const B=v=>{if(typeof v=='boolean')return v;if(J(v))return v;if(v==null)return false;if(typeof v=='number')return v!==0;return{'TRUE':true,'FALSE':false}[v.toUpperCase()]??Q};
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const H={number:0,string:''};
const R=(a,b)=>{a??=H[typeof b]??false;b??=H[typeof a]??false;let x=K(a),y=K(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x==null||J(x)||K(x)!=K(v))continue;let o=R(x,v);if(!t){if(!o)return k;continue}if(t>0?o<=0:o>=0)f=k;else break}return f};
const S=x=>{let m=new Map(),f=[],o=[];
for(let l of x.split('\n')){if(!l)continue;let[r,z]=l.split('\t'),[cc,rr]=A(r),k=rr*32+cc,e={c:cc,r:rr};
if(z[0]=='='){e.a=P(z.slice(1));f.push(e);o.push([r,cc,rr])}else e.v=z[0]=="'"?z.slice(1):z=='TRUE'?true:z=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(z)?+z:z;
m.set(k,e)}
const w=(n,t)=>{if(n[0]=='g'){if(n[5]){let e=m.get(n[2]*32+n[1]);if(e&&e.a)t.add(e)}else for(let e of f)if(e.c>=n[1]&&e.c<=n[3]&&e.r>=n[2]&&e.r<=n[4])t.add(e)}else for(let a of n[0]=='b'?[n[2],n[3]]:n[0]=='f'?n[2]:n[0]=='n'?[n[2]]:n[0]=='p'?[n[1]]:[])w(a,t)};
let h=new Set(),s=new Set();
for(let e of f){s.clear();s.add(e);let q=[e];while(q.length){let v=q.pop(),t=new Set();w(v.a,t);for(let k of t)if(k===e)h.add(e);else if(!s.has(k)){s.add(k);q.push(k)}}}
const g=(c,r)=>{let e=m.get(r*32+c);if(!e)return null;if(!e.a)return e.v;if(h.has(e))return E('#CIRC!');if(e.v===undefined)e.v=ev(e.a)??0;return e.v};
const q=n=>{let s=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)s.push(g(c,r));return s};
const ns=a=>{let s=[];for(let n of a){if(n[0]=='g'){for(let v of q(n)){if(J(v))return v;if(typeof v=='number')s.push(v)}}else{let v=N(ev(n));if(J(v))return v;s.push(v)}}return s};
const ZN=n=>Z(N(ev(n)));
const AC=(a,x,y)=>a.length<x||a.length>y;
const sm=a=>{let x=ns(a);if(J(x))return x;let s=0;for(let v of x)s+=v;return[s,x.length]};
const ex=(a,y)=>{let x=ns(a);if(J(x))return x;let s=x.length?x[0]:0;for(let v of x)if(y?v>s:v<s)s=v;return s};
const cn=v=>typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!J(N(v));
const side=(a,l)=>{if(AC(a,1,2))return Q;let t=X(ev(a[0]));if(J(t))return t;let n=a.length==2?ZN(a[1]):1;if(J(n))return n;if(n<0)return Q;return l?t.slice(0,n):n?t.slice(-n):''};
const part=(a,k)=>{if(AC(a,1,1))return Q;let n=N(ev(a[0]));if(J(n))return n;n=F(n);if(n<61||n>2958465)return NM;return Y(n+EP)[k]};
const fn={
SUM:a=>{let y=sm(a);return J(y)?y:G(y[0])},
AVERAGE:a=>{let y=sm(a);return J(y)?y:y[1]?G(y[0]/y[1]):D0},
MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(let x of a){if(x[0]=='g')for(let v of q(x))n+=typeof v=='number';else n+=cn(ev(x))}return n},
IF:a=>{if(AC(a,2,3))return Q;let c=B(ev(a[0]));if(J(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(AC(a,3,4))return Q;let v=ev(a[0]);if(J(v))return v;if(v==null)return NA;let t=a[1];if(t[0]!='g')return Q;let c=ZN(a[2]);if(J(c))return c;let p=a.length==4?B(ev(a[3])):true;if(J(p))return p;if(c<1)return Q;if(c>t[3]-t[1]+1)return RF;let k=L(v,q(['g',t[1],t[2],t[1],t[4],0]),p?1:0);return k<0?NA:g(t[1]+c-1,t[2]+k)},
INDEX:a=>{if(AC(a,2,3))return Q;let t=a[0];if(t[0]!='g')return Q;let r=ZN(a[1]);if(J(r))return r;let c=1;if(a.length==3){c=ZN(a[2]);if(J(c))return c}else if(t[2]==t[4]&&t[3]>t[1]){c=r;r=1}if(r<1||c<1)return Q;if(r>t[4]-t[2]+1||c>t[3]-t[1]+1)return RF;return g(t[1]+c-1,t[2]+r-1)},
MATCH:a=>{if(AC(a,2,3))return Q;let v=ev(a[0]);if(J(v))return v;if(v==null)return NA;let t=a[1];if(t[0]!='g')return Q;let k=1;if(a.length==3){k=ZN(a[2]);if(J(k))return k;k=Math.sign(k)}if(t[2]!=t[4]&&t[1]!=t[3])return NA;let p=L(v,q(t),k);return p<0?NA:p+1},
CONCAT:a=>{let s='';for(let n of a){for(let v of n[0]=='g'?q(n):[ev(n)]){let t=X(v);if(J(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(AC(a,1,1))return Q;let t=X(ev(a[0]));return J(t)?t:t.length},
DATE:a=>{if(AC(a,3,3))return Q;let p=a.map(ZN),x=p.find(J);if(x)return x;let[y,m2,d2]=p;if(y<1900||y>9999)return NM;let t=y*12+m2-1,u=F(t/12),s=D(u,t-u*12+1,1)+d2-1-EP;return s<61||s>2958465?NM:s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
const ev=n=>{switch(n[0]){
case'l':return n[1];
case'g':return n[5]?g(n[1],n[2]):Q;
case'n':{if(n[1]=='+')return ev(n[2]);let x=N(ev(n[2]));return J(x)?x:x==0?0:-x}
case'p':{let x=N(ev(n[1]));return J(x)?x:x/100}
case'f':{let k=fn[n[1]];return k?k(n[2]):NP}
case'b':{let o=n[1],a=ev(n[2]),b=ev(n[3]);if(o=='&'){let s=X(a),t=X(b);return J(s)?s:J(t)?t:s+t}if('<>=<=>='.includes(o)){if(J(a))return a;if(J(b))return b;let r=R(a,b);return{'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}let x=N(a),y=N(b);if(J(x))return x;if(J(y))return y;if(o!='/'&&o!='^')return G({'+':x+y,'-':x-y,'*':x*y}[o]);if(o=='/')return y==0?D0:G(x/y);if(x==0)return y==0?NM:y<0?D0:0;let p=x**y;return isNaN(p)?NM:G(p)}}};
const fm=v=>v==null?'0':typeof v=='string'?JSON.stringify(v):v===true?'TRUE':v===false?'FALSE':J(v)?v.e:''+v;
return o.map(z=>z[0]+'\t'+fm(g(z[1],z[2]))+'\n').join('')};
for(let id of fs.readdirSync(I)){let d=O+'/'+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',S(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
