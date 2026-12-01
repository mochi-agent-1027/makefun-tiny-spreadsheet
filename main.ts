import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const K=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const D=(y,m,d)=>Date.UTC(y,m-1,d)/864e5+25569;
const V=z=>{const d=new Date((z-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()];};
function ps(src){
const ts=[];let i=0,a=0;
K.lastIndex=0;
for(;a<src.length;){const m=K.exec(src);if(!m)break;a=K.lastIndex;ts.push(m);}
const io=v=>ts[i]?.[5]===v;
const bn=(nx,ops)=>()=>{let a=nx();while(ops.includes(ts[i]?.[5]))a=['b',ts[i++][5],a,nx()];return a;};
const pr=()=>{
const t=ts[i++];
if(!t)throw 0;
const v=t[1]??t[2];
if(v!=null)return['l',t[1]?+v:v.slice(1,-1).replaceAll('""','"')];
if(t[3]!==undefined){
const s=t[3].replaceAll('$','').split(':'),u=A(s[0]),w=A(s[1]||s[0]);
return['g',u[0],u[1],w[0],w[1],s[1]?0:1];
}
if(t[4]!==undefined){
const w=t[4].toUpperCase();
if(io('(')){
i++;
const a=[];
for(;!io(')');){a.push(cm());if(io(','))i++;}
i++;
return['f',w,a];
}
return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['m',w];
}
if(t[5]==='('){const e=cm();if(!io(')'))throw 0;i++;return e;}
throw 0;
};
const un=()=>io('-')||io('+')?['n',ts[i++][5],un()]:pr();
const pc=()=>{let a=un();for(;io('%');i++)a=['n','%',a];return a;};
const cm=bn(bn(bn(bn(bn(pc,'^'),'*/'),'+-'),'&'),'=<><><=>=');
const t=cm();
if(ts[i]!==undefined)throw 0;
return t;
}
function wb(text){
const cells=new Map();
for(const line of text.split('\n'))if(line){
const[ref,s]=line.split('\t'),[c,r]=A(ref),x={c,r,ref};
if(s[0]==='=')x.a=ps(s.slice(1));
else x.v=s[0]==="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
cells.set(r*32+c,x);
}
const[C,E,I,K,M,O,Q]=['#VALUE!','#NUM!','#N/A','#DIV/0!','#REF!','#NAME?','#CIRC!'].map(e=>({e}));
const J=v=>v?.e;
const fi=x=>isFinite(x)?x:E;
const nm=(n,o)=>{
const k=n[0];
if(k==='g'){for(const g of L)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g);}
else if(k==='f')for(const a of n[2])nm(a,o);
else if(k==='b'){nm(n[2],o);nm(n[3],o);}
else if(k==='n')nm(n[2],o);
};
const L=[...cells.values()].filter(x=>x.a);
for(const f of L){const o=new Set();nm(f.a,o);f.d=o;}
const cy=new Set();
for(const f of L){
const seen=new Set([f]),st=[...f.d];
while(st.length){
const w=st.pop();
if(w===f){cy.add(f);break;}
seen.has(w)||(seen.add(w),w.d.forEach(x=>st.push(x)));
}
}
function G(c,r){
const x=cells.get(r*32+c);
return x===undefined?null:!x.a?x.v:cy.has(x)?Q:x.v??=ev(x.a)??0;
}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=(v,m)=>typeof v==='number'||J(v)?v:v===null?0:typeof v==='boolean'?v?1:0:(m=NR.exec(v))?+m[1]/(m[2]?100:1):C;
const S=v=>typeof v==='string'?v:v===null?'':J(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const B=v=>typeof v==='boolean'||J(v)?v:v===null?false:typeof v==='number'?v!==0:(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:C;
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const Z=(v,t)=>v===null?(rk(t)?rk(t)-1?false:'':0):v;
const od=(a,b)=>{
a=Z(a,b);b=Z(b,a);
const d=rk(a)-rk(b);
if(d)return d<0?-1:1;
if(rk(a)===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;
return a<b?-1:a>b?1:0;
};
const rc=n=>n[0]==='g'?n:null;
const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(G(c,r));return o;};
const ns=args=>{
const o=[];
for(const a of args){
const q=rc(a);
for(const v of q?cs(q):[N(ev(a))]){
if(J(v))return v;
typeof v==='number'&&o.push(v);
}
}
return o;
};
const lk=(v,l,t)=>{
let f=-1;
for(const[k,x]of l.entries()){
if(x==null||J(x)||rk(x)-rk(v))continue;
const o=od(x,v);
if(!t&&!o)return k;
if(t&&(t>0?o<=0:o>=0))f=k;
else if(t)break;
}
return f;
};
const U=x=>{const v=N(ev(x));return J(v)?v:v-v%1;};
function sd(a,left){
const t=S(ev(a[0]));
if(J(t))return t;
const n=a[1]?U(a[1]):1;
if(J(n))return n;
return left?t.slice(0,n):n?t.slice(-n):'';
}
function pt(a,k){
let n=N(ev(a[0]));
if(J(n))return n;
return V(n)[k];
}
const H=(a,f)=>{const x=ns(a);return J(x)?x:f(x);};
const F={
SUM:a=>H(a,x=>fi(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>H(a,x=>x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):K),
MIN:a=>H(a,x=>x.reduce((m,v)=>v<m?v:m,x[0]??0)),
MAX:a=>H(a,x=>x.reduce((m,v)=>v>m?v:m,x[0]??0)),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q)for(const v of cs(q))n+=typeof v==='number';else{const v=ev(x);n+=typeof v==='number'||typeof v==='boolean'||typeof v==='string'&&!J(N(v));}}return n;},
IF:a=>{const c=B(ev(a[0]));if(J(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):false;},
VLOOKUP:a=>{const v=ev(a[0]);const q=rc(a[1]);if(!q)return C;const col=U(a[2]);if(J(col))return col;const ap=a[3]?B(ev(a[3])):true;if(J(ap))return ap;if(col<1)return C;if(col>q[3]-q[1]+1)return M;const k=lk(v,cs([0,q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)return I;return G(q[1]+col-1,q[2]+k);},
INDEX:a=>{const q=rc(a[0]);if(!q)return C;let row=U(a[1]),col=a[2]?U(a[2]):1;if(J(row))return row;if(J(col))return col;if(!a[2]&&q[2]===q[4]&&q[3]>q[1]){col=row;row=1;}if(row<1||col<1)return C;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return M;return G(q[1]+col-1,q[2]+row-1);},
MATCH:a=>{const v=ev(a[0]);const q=rc(a[1]);if(!q)return C;let t=a[2]?U(a[2]):1;if(J(t))return t;t=Math.sign(t);const k=lk(v,cs(q),t);return k<0?I:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)]){const t=S(v);if(J(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{const t=S(ev(a[0]));return J(t)?t:t.length;},
DATE:a=>{const p=a.map(U);for(const v of p)if(J(v))return v;const[y,m,d]=p;if(y<1900||y>9999)return E;const mo=y*12+(m-1),yy=(mo/12)|0;const s=D(yy,mo-yy*12+1,1)+(d-1);return s<61||s>2958465?E:s;},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
};
function bi(op,a,b){
if(op==='&'){const s=S(a),t=S(b);return J(s)?s:J(t)?t:s+t;}
if(op[1]||'<=>'.includes(op)){
if(J(a))return a;
if(J(b))return b;
const o=od(a,b);
return o?o<0?op[0]==='<':op[0]==='>'||op[1]==='>':op[1]==='='||op[0]==='=';
}
const x=N(a),y=N(b);
if(J(x))return x;
if(J(y))return y;
if(op==='/')return y===0?K:fi(x/y);
if(op==='^'){
if(x===0)return y===0?E:y<0?K:0;
const p=x**y;
return p!==p?E:fi(p);
}
return fi(op==='+'?x+y:op==='-'?x-y:x*y);
}
const Y={
l:n=>n[1],
g:n=>n[5]?G(n[1],n[2]):C,
m:()=>O,
n:n=>{const v=ev(n[2]),x=N(v);return n[1]==='+'?v:n[1]==='%'?(J(x)?x:x/100):J(x)?x:x===0?0:-x;},
f:n=>F[n[1]]?F[n[1]](n[2]):O,
b:n=>bi(n[1],ev(n[2]),ev(n[3])),
};
function ev(n){return n?Y[n[0]](n):C;}
const fm=v=>J(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+(v||0);
return L.map(f=>f.ref+'\t'+fm(G(f.c,f.r))+'\n').join('');
}
for(const id of fs.readdirSync(I).sort())fs.mkdirSync(O+'/'+id,{recursive:true}),fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
