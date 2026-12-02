import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
import{join}from'node:path';
const pf=new Uint8Array(71*36),sf=new Uint8Array(71*36),df=new Int32Array(71),bf=new Int32Array(71),be=new Int32Array(71),lb=new Int8Array(70),pb=new Int8Array(70);
let W,H,R,C,N=0;
function ls(ln,n,cl){
const k=cl.length,X=k+1;
bf[0]=0;be[0]=0;
for(let i=0;i<n;i++){bf[i+1]=bf[i]+(ln[i]===0);be[i+1]=be[i]+(ln[i]===1);}
const F=(s,e)=>bf[e+1]-bf[s]===0,E=i=>ln[i]!==1;
pf[0]=1;
for(let j=1;j<=k;j++){pf[j]=0;sf[n*X+j]=0;}
for(let i=1;i<=n;i++)pf[i*X]=pf[(i-1)*X]&&E(i-1);
for(let j=1;j<=k;j++){
const b=cl[j-1];
for(let i=1;i<=n;i++){
let v=0;
if(pf[(i-1)*X+j]&&E(i-1))v=1;
const s=i-b;
if(s>=0&&F(s,i-1)){
if(j===1){if(pf[s*X])v=1;}
else if(s>=1&&pf[(s-1)*X+j-1]&&E(s-1))v=1;
}
pf[i*X+j]=v;
}
}
sf[n*X]=1;
for(let i=n-1;i>=0;i--)sf[i*X]=sf[(i+1)*X]&&E(i);
for(let j=1;j<=k;j++){
const b=cl[k-j];
for(let i=n-1;i>=0;i--){
let v=0;
if(sf[(i+1)*X+j]&&E(i))v=1;
const e=i+b;
if(e<=n&&F(i,e-1)){
if(j===1){if(sf[e*X])v=1;}
else if(e<n&&sf[(e+1)*X+j-1]&&E(e))v=1;
}
sf[i*X+j]=v;
}
}
if(!pf[n*X+k])return null;
const fc=new Int8Array(n).fill(2);
for(let i=0;i<=n;i++)df[i]=0;
for(let t=0;t<k;t++){
const b=cl[t];
for(let s=0;s+b<=n;s++){
if(!F(s,s+b-1))continue;
if(t===0){if(!pf[s*X])continue;}
else if(!(s>=1&&pf[(s-1)*X+t]&&E(s-1)))continue;
const e=s+b;
if(t===k-1){if(!sf[e*X])continue;}
else if(!(e<n&&sf[(e+1)*X+k-1-t]&&E(e)))continue;
df[s]++;df[e]--;
}
}
let r=0;
for(let p=0;p<n;p++){
r+=df[p];
const f=r>0;
let e=false;
for(let t=0;t<=k;t++)if(pf[p*X+t]&&sf[(p+1)*X+k-t]){e=true;break;}
if(!f&&!e)return null;
if(f&&!e)fc[p]=1;
else if(e&&!f)fc[p]=0;
}
return fc;
}
const ct=new Int32Array(71*36);
function cp(ln,n,cl,cap){
const k=cl.length,X=k+1;
bf[0]=0;
for(let i=0;i<n;i++)bf[i+1]=bf[i]+(ln[i]===0);
const F=(s,e)=>bf[e+1]-bf[s]===0;
ct[0]=1;
for(let j=1;j<=k;j++)ct[j]=0;
for(let i=1;i<=n;i++)ct[i*X]=ln[i-1]!==1?ct[(i-1)*X]:0;
for(let j=1;j<=k;j++){
const b=cl[j-1];
for(let i=1;i<=n;i++){
let v=0;
if(ln[i-1]!==1)v+=ct[(i-1)*X+j];
const s=i-b;
if(s>=0&&F(s,i-1)){
if(j===1)v+=ct[s*X];
else if(s>=1&&ln[s-1]!==1)v+=ct[(s-1)*X+j-1];
}
ct[i*X+j]=v>cap?cap:v;
}
}
return ct[n*X+k];
}
function ep(ln,n,cl,out,cap){
const k=cl.length;
be[0]=0;bf[0]=0;
for(let i=0;i<n;i++){be[i+1]=be[i]+(ln[i]===1);bf[i+1]=bf[i]+(ln[i]===0);}
const F=(s,e)=>bf[e+1]-bf[s]===0,m=new Int32Array(k+1);
for(let j=k-1;j>=0;j--)m[j]=m[j+1]+cl[j]+1;
for(let i=0;i<n;i++)pb[i]=0;
(function q(j,s){
if(out.length>=cap)return;
if(j===k){
const t=s-1<0?0:s-1;
if(be[n]-be[t]===0)out.push(pb.slice(0,n));
return;
}
if(j>0&&ln[s-1]===1)return;
const b=cl[j],l=n-(m[j]-1);
for(let s2=s;s2<=l;s2++){
if(be[s2]-be[s]>0)break;
if(!F(s2,s2+b-1))continue;
for(let i=s2;i<s2+b;i++)pb[i]=1;
q(j+1,s2+b+1);
for(let i=s2;i<s2+b;i++)pb[i]=0;
if(out.length>=cap)return;
}
})(0,0);
}
function pp(G,sd){
const q=[...sd],v=new Uint8Array(H+W);
for(const s of q)v[s]=1;
for(let h=0;h<q.length;h++){
const li=q[h];v[li]=0;const r=li<H,n=r?W:H,x=r?li:li-H,c=r?R[li]:C[x];
for(let i=0;i<n;i++)lb[i]=r?G[li*W+i]:G[i*W+x];
const f=ls(lb,n,c);
if(!f)return false;
for(let i=0;i<n;i++){
const d=f[i];
if(d===2)continue;
const pos=r?li*W+i:i*W+x;
if(G[pos]===2){G[pos]=d;const t=r?H+i:i;if(!v[t]){v[t]=1;q.push(t);}}
else if(G[pos]!==d)return false;
}
}
return true;
}
let T=0;
function pr(G){
for(let rd=0;rd<30;rd++){
let mv=false;
for(let c=0;c<W*H;c++){
if(G[c]!==2)continue;
if(T>=20000)return;
const y=(c/W)|0,x=c%W,s=[y,H+x];
const a=G.slice();a[c]=1;T++;
const o1=pp(a,s);
const b=G.slice();b[c]=0;T++;
const o0=pp(b,s);
if(!o1&&!o0)return;
if(!o1){G.set(b);mv=true;}
else if(!o0){G.set(a);mv=true;}
else{
const s2=[],yn=new Set();let ch=false;
for(let i=0;i<W*H;i++){
if(G[i]===2&&a[i]!==2&&a[i]===b[i]){
G[i]=a[i];ch=true;
const r2=(i/W)|0,c2=i%W;
if(!yn.has(r2)){yn.add(r2);s2.push(r2);}
if(!yn.has(H+c2)){yn.add(H+c2);s2.push(H+c2);}
}
}
if(ch){mv=true;if(!pp(G,s2))return;}
}
}
if(!mv)break;
}
}
function D(G,sd){
if(N>=2000)return false;
N++;
if(!pp(G,sd))return false;
let u=false;
for(let i=0;i<W*H;i++)if(G[i]===2){u=true;break;}
if(!u)return pp(G,[...Array(H+W).keys()]);
const cd=[];
for(let li=0;li<H+W;li++){
const r=li<H,x=r?li:li-H,n=r?W:H;
let c=0;
for(let i=0;i<n;i++)if((r?G[li*W+i]:G[i*W+x])===2)c++;
if(c>0)cd.push([c,li]);
}
cd.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
let bl=-1,bc=Infinity;
for(let t=0;t<Math.min(4,cd.length);t++){
const li=cd[t][1],r=li<H,x=r?li:li-H,n=r?W:H,c=r?R[li]:C[x];
for(let i=0;i<n;i++)lb[i]=r?G[li*W+i]:G[i*W+x];
const v=cp(lb,n,c,65);
if(v===0)return false;
if(v<bc){bc=v;bl=li;}
if(v<=2)break;
}
if(bl>=0&&bc<=64){
const r=bl<H,n=r?W:H,x=r?bl:bl-H,c=r?R[bl]:C[x];
for(let i=0;i<n;i++)lb[i]=r?G[bl*W+i]:G[i*W+x];
const bp=[];
ep(lb,n,c,bp,bc);
for(const p of bp){
const g=G.slice(),ch=[];
let bad=false;
for(let i=0;i<n;i++){
const pos=r?x*W+i:i*W+x;
if(g[pos]===2){g[pos]=p[i];ch.push(pos);}
else if(g[pos]!==p[i]){bad=true;break;}
}
if(bad)continue;
const s=[],y=new Set();
for(const pos of ch){const t=r?H+pos%W:Math.floor(pos/W);if(!y.has(t)){y.add(t);s.push(t);}}
if(D(g,s)){G.set(g);return true;}
if(N>=2000)return false;
}
return false;
}
const li=cd[0][1],r=li<H,x=r?li:li-H,n=r?W:H;
let cell=-1;
for(let i=0;i<n;i++){
const pos=r?li*W+i:i*W+x;
if(G[pos]===2){cell=pos;break;}
}
for(const v of[1,0]){
const g=G.slice();g[cell]=v;
if(D(g,[Math.floor(cell/W),H+cell%W])){G.set(g);return true;}
if(N>=2000)return false;
}
return false;
}
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of readdirSync(I).sort()){
const t=readFileSync(join(I,id,'puzzle.txt'),'utf8').trim().split('\n');
[W,H]=t[0].split(' ').map(Number);
const c=l=>l.trim()==='0'?[]:l.trim().split(' ').map(Number);
R=t.slice(1,1+H).map(c);C=t.slice(1+H).map(c);
const G=new Int8Array(W*H).fill(2),s=[];
for(let i=0;i<H+W;i++)s.push(i);
pp(G,s);
const z=W*H;
if(z<=1000){N=0;D(G,s);}
else if(z<=3000){T=0;pr(G);N=0;D(G,s);}
const o=[];
for(let y=0;y<H;y++){let s='';for(let x=0;x<W;x++)s+=G[y*W+x]===1?'#':'.';o.push(s);}
mkdirSync(join(O,id),{recursive:true});
writeFileSync(join(O,id,'solution.txt'),o.join('\n')+'\n');
}
