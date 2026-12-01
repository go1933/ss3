import*as fs from'node:fs';
const EC='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ');
const e=i=>({e:i}),I=v=>v!==null&&typeof v=='object',Z=x=>isFinite(x)?x:e(5),Y=v=>Math.trunc(v),th=v=>{throw v};
const NUMRE=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:typeof v=='boolean'?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:th(e(1)))(NUMRE.exec(v));
const T=v=>typeof v=='string'?v:v===null?'':I(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:v===null?false:typeof v=='number'?v!==0:({TRUE:true,FALSE:false}[v.toUpperCase()]??th(e(1)));
const z=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const O=(a,b)=>{if(a===null)a=z(b);if(b===null)b=z(a);const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;x==1&&(a=a.toLowerCase(),b=b.toLowerCase());return a<b?-1:a>b?1:0};
const U=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||I(x)||R(x)!==R(v))continue;const o=O(x,v);if(t===0){if(o===0)return k;continue}if(o*t<=0)f=k;else break}return f};
const g=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const K=s=>{s=s.trim();const o=[],R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;let m;while(R.lastIndex<s.length){m=R.exec(s);if(!m)throw 0;o.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1).replaceAll('""','"')]:m[3]?[2,m[3].replaceAll('$','')]:m[4]?[3,m[4].toUpperCase()]:[4,m[5]])}return o};
const P=s=>{const t=K(s);let i=0;const S=[],G=[];
const is=v=>t[i]&&t[i][0]==4&&t[i][1]==v;
const LV=['<=>=<>','&','+-','*/','^',''];
const pr=()=>{const x=t[i++];if(!x)throw 0;
if(x[0]==0||x[0]==1)return[0,x[1]];
if(x[0]==2){const p=x[1].split(':'),a=g(p[0]),b=p[1]&&g(p[1]),n=b?[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:[1,a[0],a[1]];(b?G:S).push(n);return n}
if(x[0]==3){const w=x[1];if(is('(')){i++;const a=[];if(!is(')'))do{a.push(go(0))}while(is(',')&&i++);if(!is(')'))throw 0;i++;return[4,w,a]}return w=='TRUE'?[0,true]:w=='FALSE'?[0,false]:[6,w]}
if(x[1]=='('){const q=go(0);if(!is(')'))throw 0;i++;return q}throw 0};
const pc=()=>{let a;if(is('-')||is('+'))a=[7,t[i++][1],pc()];else a=pr();while(is('%')){i++;a=[8,a]}return a};
const go=p=>{let a=p<5?go(p+1):pc(),o;while((o=(t[i]||0)[0]==4?t[i][1]:0)&&LV[p].includes(o)){i++;a=[5,o,a,go(p+1)]}return a};
const r=go(0);if(i<t.length)throw 0;return[r,S,G]};
function V(t){
const at={},fs=[],cs=[];
for(const l of t.split('\n')){if(!l)continue;const b=l.indexOf('\t'),c=l.charCodeAt(0)-64,r=+l.slice(1,b),f=l.slice(b+1),q=f[0]=='=';let a=null,s,g;if(q){[a,s,g]=P(f.slice(1));cs.push([l.slice(0,b),c,r])}const o={c,r,a,s,g,v:q?void 0:f[0]=="'"?f.slice(1):f=='TRUE'?true:f=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(f)?+f:f};at[r*32+c]=o;if(q)fs.push(o)}
for(const x of fs){const o=new Set();for(const q of x.s){const y=at[q[2]*32+q[1]];y&&y.a&&o.add(y)}for(const q of x.g)for(const y of fs)if(y.c>=q[1]&&y.c<=q[3]&&y.r>=q[2]&&y.r<=q[4])o.add(y);x.d=[...o]}
for(const x of fs){const s=new Set([x]),q=[...x.d];while(q.length){const y=q.pop();if(s.has(y)){y===x&&(x.z=1);continue}s.add(y);q.push(...y.d)}}
const rc=q=>q[0]==2?q:q[0]==1?[2,q[1],q[2],q[1],q[2]]:null;
const co=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(vl(c,r));return o};
const ea=(a,f)=>{for(const x of a){const q=rc(x);if(q)for(const v of co(q))f(v,1);else f(ev(x),0)}};
const ns=a=>{const o=[];ea(a,(v,r)=>{if(I(v))throw v;r?typeof v=='number'&&o.push(v):o.push(N(v))});return o};
const ck=(n,m,f)=>a=>a.length<n||a.length>m?e(1):f(a);
const ag=m=>a=>{const x=ns(a);if(!x.length)return m==1?e(0):0;let s=m<2?0:x[0];for(const v of x)s=m<2?s+v:m==2?v<s?v:s:v>s?v:s;return m<2?Z(m==1?s/x.length:s):s};
const sd=L=>a=>{const t=T(ev(a[0]));const k=a.length==2?Y(N(ev(a[1]))):1;if(k<0)return e(1);return L?t.slice(0,k):k==0?'':t.slice(-k)};
const pt=k=>a=>{const x=Y(N(ev(a[0])));if(x<61||x>2958465)return e(5);const d=new Date((x-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const F={SUM:ag(0),AVERAGE:ag(1),MIN:ag(2),MAX:ag(3),
COUNT:a=>{let k=0;for(const x of a){const q=rc(x);if(q){for(const v of co(q))if(typeof v=='number')k++}else{let v;try{v=ev(x)}catch{continue}if(v!==null&&(typeof v!='string'||NUMRE.test(v)))k++}}return k},
IF:ck(2,3,a=>{const c=B(ev(a[0]));return c?ev(a[1]):a.length==3?ev(a[2]):false}),
VLOOKUP:ck(3,4,a=>{const v=ev(a[0]);if(v===null)return e(4);const q=rc(a[1]);if(!q)return e(1);const c=Y(N(ev(a[2])));const p=a.length==4?B(ev(a[3])):true;if(c<1)return e(1);if(c>q[3]-q[1]+1)return e(2);const k=U(v,co([2,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return e(4);return vl(q[1]+c-1,q[2]+k)}),
INDEX:ck(2,3,a=>{const q=rc(a[0]);if(!q)return e(1);let r=Y(N(ev(a[1]))),c=1;if(a.length==3)c=Y(N(ev(a[2])));else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return e(1);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return e(2);return vl(q[1]+c-1,q[2]+r-1)}),
MATCH:ck(2,3,a=>{const v=ev(a[0]);if(v===null)return e(4);const q=rc(a[1]);if(!q)return e(1);let t=1;if(a.length==3)t=Math.sign(Y(N(ev(a[2]))));if(q[2]!=q[4]&&q[1]!=q[3])return e(4);const k=U(v,co(q),t);return k<0?e(4):k+1}),
CONCAT:a=>{let s='';ea(a,v=>{if(I(v))throw v;s+=T(v)});return s},
LEFT:ck(1,2,sd(true)),RIGHT:ck(1,2,sd(false)),
LEN:ck(1,1,a=>T(ev(a[0])).length),
DATE:ck(3,3,a=>{const[y,m,d]=a.map(x=>Y(N(ev(x))));if(y<1900||y>9999)return e(5);const o=y*12+m-1;if(!isFinite(o))return NaN;const s=Date.UTC(y,m-1,1)/864e5+25569+d-1;return s>=61&&s<=2958465?s:e(5)}),
YEAR:ck(1,1,pt(0)),MONTH:ck(1,1,pt(1)),DAY:ck(1,1,pt(2))};
const X=[n=>n[1],n=>vl(n[1],n[2]),()=>e(1),0,n=>{const f=F[n[1]];return Object.hasOwn(F,n[1])?f(n[2]):e(3)},n=>{const o=n[1],a=ev(n[2]),b=ev(n[3]);if(o=='&')return T(a)+T(b);if(o>'/'&&o<'^'){const p=O(a,b);return{'=':p==0,'<>':p!=0,'<':p<0,'>':p>0,'<=':p<=0,'>=':p>=0}[o]}const x=N(a),y=N(b);if(o=='/')return y==0?e(0):Z(x/y);if(o=='^')return x==0?(y==0?e(5):y<0?e(0):0):Z(x**y);return Z(o=='+'?x+y:o=='-'?x-y:x*y)},()=>e(3),n=>{const v=ev(n[2]);if(n[1]=='+')return v;return -N(v)},n=>N(ev(n[1]))/100];
const ev=n=>{const v=X[n[0]](n);if(I(v))throw v;return v};
function vl(c,r){const x=at[r*32+c];if(!x)return null;if(!x.a)return x.v;if(x.z)return e(6);if(x.v==null)try{x.v=ev(x.a)??0}catch(er){x.v=er}return x.v}
let v;return cs.map(c=>c[0]+'\t'+(I(v=vl(c[1],c[2]))?EC[v.e]:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+v)+'\n').join('')}
const{MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OU='/output'}=process.env;
for(const n of fs.readdirSync(IN)){fs.mkdirSync(OU+'/'+n,{recursive:true});fs.writeFileSync(OU+'/'+n+'/values.txt',V(fs.readFileSync(IN+'/'+n+'/workbook.txt','utf8')))}
