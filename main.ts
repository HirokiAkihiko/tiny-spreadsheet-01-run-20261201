import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const EC=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'];
const E=i=>({e:i}),isE=v=>v&&v.e!=null;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const num=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(isE(v))return v;if(typeof v=='boolean')return v?1:0;const m=NT.exec(v);return m?m[2]=='%'?+m[1]/100:+m[1]:E(0)};
const txt=v=>typeof v=='string'?v:v===null?'':isE(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const boo=v=>{if(typeof v=='boolean')return v;if(isE(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:E(0)};
const fin=x=>isFinite(x)?x:E(5);
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const ord=(a,b)=>{a==null&&(a=z(b));b==null&&(b=z(a));const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const u=a.toLowerCase(),w=b.toLowerCase();return u<w?-1:+(u>w)}return a<b?-1:+(a>b)};
const EP=Date.UTC(1899,11,30);
const RX=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const OP=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']];
let R,S,DS;
const adv=()=>R=RX.exec(S);
const isO=v=>R?.[5]==v;
function ex(l){let a=l>3?pct():ex(l+1);while(R?.[5]&&OP[l].includes(R[5]))a=['b',R[5],a,(adv(),l>3?pct():ex(l+1))];return a}
function prim(){const m=R;adv();if(m[1])return['n',+m[1]];if(m[2])return['n',m[2].slice(1,-1).replaceAll('""','"')];if(m[3]){const p=m[3].replaceAll('$','').split(':'),A=at(p[0]),B=p[1]?at(p[1]):A,z=p[1]?['g',Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])]:['r',A[0],A[1]];DS.push(z);return z}if(m[4]){const w=m[4].toUpperCase();if(isO('(')){adv();const a=[];while(!isO(')')){a.push(ex(0));if(isO(','))adv()}adv();return['f',w,a]}return w=='TRUE'||w=='FALSE'?['n',w=='TRUE']:['w',w]}const e=ex(0);adv();return e}
const un=()=>isO('-')||isO('+')?['u',R[5],(adv(),un())]:prim();
const pct=()=>{let a=un();while(isO('%'))adv(),a=['p',a];return a};
function parse(s){S=s;RX.lastIndex=0;adv();DS=[];return ex(0)}
function wb(text){
const M=[],out=[];
for(const ln of text.split('\n')){if(!ln)continue;const[ref,c]=ln.split('\t'),A=at(ref),k=A[1]*32+A[0],x={c:A[0],r:A[1],ref};if(c[0]=='='){x.a=parse(c.slice(1));x.d=DS;x.f=true;out.push(x)}else x.v=c[0]=="'"?c.slice(1):c=='TRUE'||c=='FALSE'?c=='TRUE':/^-?\d+\.?\d*$/.test(c)?+c:c;M[k]=x}
const L=M.filter(x=>x&&x.f);
for(const f of L){const s=new Set();for(const n of f.d)if(n[0]=='r'){const g=M[n[2]*32+n[1]];g?.f&&s.add(g)}else for(const g of L)g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4]&&s.add(g);f.q=s}
const cyc=(t,f,s)=>{for(const w of f.q)if(w===t||!s.has(w)&&s.add(w)&&cyc(t,w,s))return 1;return 0};
for(const f of L)if(cyc(f,f,new Set()))f.o=1;
const rc=n=>n[0]=='g'?n.slice(1):n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
const val=(c,r)=>{const x=M[r*32+c];return!x?null:!x.f?x.v:x.o?E(6):x.v??=ev(x.a)??0};
const cls=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(val(c,r));return o};
const nums=a=>{const o=[];for(const n of a){const q=rc(n);for(const v of q?cls(q):[num(ev(n))]){if(isE(v))return v;if(!q||typeof v=='number')o.push(v)}}return o};
const wh=v=>isE(v)?v:Math.trunc(v);
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||isE(x)||typeof x!=typeof v)continue;const o=ord(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const sm=(a,d)=>{const x=nums(a);if(isE(x))return x;if(d&&!x.length)return E(1);const s=x.reduce((a,b)=>a+b,0);return fin(d?s/x.length:s)};
const mm=(a,g)=>{const x=nums(a);if(isE(x))return x;return x.length?x.reduce((a,b)=>g?Math.max(a,b):Math.min(a,b)):0};
function sd(a,l){const t=txt(ev(a[0]));if(isE(t))return t;const n=a.length==2?wh(num(ev(a[1]))):1;if(isE(n))return n;if(n<0)return E(0);return l?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(a,k){let n=num(ev(a[0]));if(isE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E(5);const d=new Date(EP+n*864e5).toISOString();return[+d.slice(0,4),+d.slice(5,7),+d.slice(8,10)][k]}
const FN={
SUM:a=>sm(a,0),AVERAGE:a=>sm(a,1),MIN:a=>mm(a,0),MAX:a=>mm(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cls(q))if(typeof v=='number')n++;continue}const v=ev(x);if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!isE(num(v)))n++}return n},
IF:a=>{const c=boo(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return E(4);const q=rc(a[1]);if(!q)return E(0);const c=wh(num(ev(a[2]))),p=a.length==4?boo(ev(a[3])):true;if(isE(c))return c;if(isE(p))return p;if(c<1)return E(0);if(c>q[2]-q[0]+1)return E(2);const k=lk(v,cls([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?E(4):val(q[0]+c-1,q[1]+k)},
INDEX:a=>{const q=rc(a[0]);if(!q)return E(0);let r=wh(num(ev(a[1])));if(isE(r))return r;let c=1;if(a.length==3)c=wh(num(ev(a[2])));else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(isE(c))return c;if(r<1||c<1)return E(0);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E(2);return val(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return E(4);const q=rc(a[1]);if(!q)return E(0);let t=a.length==3?wh(num(ev(a[2]))):1;if(isE(t))return t;t=Math.sign(t);if(q[1]!=q[3]&&q[0]!=q[2])return E(4);const k=lk(v,cls(q),t);return k<0?E(4):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cls(q):[ev(x)]){const t=txt(v);if(isE(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{const t=txt(ev(a[0]));return isE(t)?t:t.length},
DATE:a=>{const p=a.map(x=>wh(num(ev(x))));for(const v of p)if(isE(v))return v;if(p[0]<1900||p[0]>9999)return E(5);const s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;return s<61||s>2958465?E(5):s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const AC={IF:'23',VLOOKUP:'34',INDEX:'23',MATCH:'23',LEFT:'12',RIGHT:'12',LEN:'11',DATE:'33',YEAR:'11',MONTH:'11',DAY:'11'};
function bn(o,a,b){if(o=='&'){const s=txt(a),t=txt(b);return isE(s)?s:isE(t)?t:s+t}if(!'+-*/^&'.includes(o)){if(isE(a))return a;if(isE(b))return b;const r=ord(a,b),i=['=','<>','<','>','<=','>='].indexOf(o);return[r==0,r!=0,r<0,r>0,r<=0,r>=0][i]}const x=num(a);if(isE(x))return x;const y=num(b);if(isE(y))return y;if('+-*'.includes(o))return fin(o=='+'?x+y:o=='-'?x-y:x*y);if(o=='/')return y==0?E(1):fin(x/y);if(x==0&&y==0)return E(5);if(x==0&&y<0)return E(1);const p=x**y;return isNaN(p)?E(5):fin(p)}
function ev(n){const k=n[0];if(k=='n')return n[1];if(k=='r')return val(n[1],n[2]);if(k=='g'||k=='w')return E(k=='g'?0:3);if(k=='u'){const v=ev(n[2]),x=num(v);return n[1]=='+'?v:isE(x)?x:-x||0}if(k=='p'){const x=num(ev(n[1]));return isE(x)?x:x/100}if(k=='f'){const f=FN[n[1]],a=n[2],c=AC[n[1]];return!f?E(3):c&&(a.length<c[0]||a.length>c[1])?E(0):f(a)}return bn(n[1],ev(n[2]),ev(n[3]))}
const fmt=v=>isE(v)?EC[v.e]:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v??0);
return out.map(x=>x.ref+'\t'+fmt(val(x.c,x.r))+'\n').join('')}
for(const id of readdirSync(I)){const D=O+'/'+id;mkdirSync(D,{recursive:true});writeFileSync(D+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
