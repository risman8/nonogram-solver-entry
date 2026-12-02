import{ mkdirSync, readdirSync, readFileSync, writeFileSync }from 'node:fs';
import{ join }from 'node:path';
const MN=70, MK=35, MW=MK+1;
const pf=new Uint8Array((MN+1)*MW);
const sf=new Uint8Array((MN+1)*MW);
const ct=new Int32Array((MN+1)*MW);
const df=new Int32Array(MN+1);
const bf=new Int32Array(MN+1);
const be=new Int32Array(MN+1);
const lb=new Int8Array(MN);
const pb=new Int8Array(MN);
function ls(ln, n, cl){
const k=cl.length;
const W=k+1;
bf[0]=0; be[0]=0;
for(let i=0; i<n; i++){
bf[i+1]=bf[i]+(ln[i]===0 ? 1 : 0);
be[i+1]=be[i]+(ln[i]===1 ? 1 : 0);
}
const fillable=(s, e) => bf[e+1]-bf[s]===0;
const emptyable=(i) => ln[i]!==1;
pf[0]=1;
for(let j=1; j<=k; j++){ pf[j]=0; sf[n*W+j]=0; }
for(let i=1; i<=n; i++) pf[i*W]=pf[(i-1)*W]&&emptyable(i-1) ? 1 : 0;
for(let j=1; j<=k; j++){
const b=cl[j-1];
for(let i=1; i<=n; i++){
let v=0;
if(pf[(i-1)*W+j]&&emptyable(i-1)) v=1;
const s=i-b;
if(s>=0&&fillable(s, i-1)){
if(j===1){ if(pf[s*W]) v=1; }
else if(s>=1&&pf[(s-1)*W+(j-1)]&&emptyable(s-1)) v=1;
}
pf[i*W+j]=v;
}
}
sf[n*W]=1;
for(let i=n-1; i>=0; i--) sf[i*W]=sf[(i+1)*W]&&emptyable(i) ? 1 : 0;
for(let j=1; j<=k; j++){
const b=cl[k-j];
for(let i=n-1; i>=0; i--){
let v=0;
if(sf[(i+1)*W+j]&&emptyable(i)) v=1;
const e=i+b;
if(e<=n&&fillable(i, e-1)){
if(j===1){ if(sf[e*W]) v=1; }
else if(e<n&&sf[(e+1)*W+(j-1)]&&emptyable(e)) v=1;
}
sf[i*W+j]=v;
}
}
if(!pf[n*W+k]) return{ ok: false };
const fc=new Int8Array(n).fill(2);
for(let i=0; i<=n; i++) df[i]=0;
for(let t=0; t<k; t++){
const b=cl[t];
for(let s=0; s+b<=n; s++){
if(!fillable(s, s+b-1)) continue;
if(t===0){ if(!pf[s*W]) continue; }
else if(!(s>=1&&pf[(s-1)*W+t]&&emptyable(s-1))) continue;
const e=s+b;
if(t===k-1){ if(!sf[e*W]) continue; }
else if(!(e<n&&sf[(e+1)*W+(k-1-t)]&&emptyable(e))) continue;
df[s]++; df[e]--;
}
}
let run=0;
for(let p=0; p<n; p++){
run+=df[p];
const f=run>0;
let e=false;
for(let t=0; t<=k; t++){
if(pf[p*W+t]&&sf[(p+1)*W+(k-t)]){ e=true; break; }
}
if(!f&&!e) return{ ok: false };
if(f&&!e) fc[p]=1;
else if(e&&!f) fc[p]=0;
}
return{ ok: true, fc };
}
function cp(ln, n, cl, cap){
const k=cl.length;
const W=k+1;
bf[0]=0;
for(let i=0; i<n; i++) bf[i+1]=bf[i]+(ln[i]===0 ? 1 : 0);
const fillable=(s, e) => bf[e+1]-bf[s]===0;
ct[0]=1;
for(let j=1; j<=k; j++) ct[j]=0;
for(let i=1; i<=n; i++) ct[i*W]=ln[i-1]!==1 ? ct[(i-1)*W] : 0;
for(let j=1; j<=k; j++){
const b=cl[j-1];
for(let i=1; i<=n; i++){
let v=0;
if(ln[i-1]!==1) v+=ct[(i-1)*W+j];
const s=i-b;
if(s>=0&&fillable(s, i-1)){
if(j===1) v+=ct[s*W];
else if(s>=1&&ln[s-1]!==1) v+=ct[(s-1)*W+(j-1)];
}
ct[i*W+j]=v>cap ? cap : v;
}
}
return ct[n*W+k];
}
function ep(ln, n, cl, out, cap){
const k=cl.length;
be[0]=0; bf[0]=0;
for(let i=0; i<n; i++){
be[i+1]=be[i]+(ln[i]===1 ? 1 : 0);
bf[i+1]=bf[i]+(ln[i]===0 ? 1 : 0);
}
const fillable=(s, e) => bf[e+1]-bf[s]===0;
const minLen=new Int32Array(k+1);
for(let j=k-1; j>=0; j--) minLen[j]=minLen[j+1]+cl[j]+1;
for(let i=0; i<n; i++) pb[i]=0;
(function rec(j, start){
if(out.length>=cap) return;
if(j===k){
const ts=start-1<0 ? 0 : start-1;
if(be[n]-be[ts]===0) out.push(pb.slice(0, n));
return;
}
if(j>0&&ln[start-1]===1) return;
const b=cl[j];
const last=n-(minLen[j]-1);
for(let s=start; s<=last; s++){
if(be[s]-be[start]>0) break;
if(!fillable(s, s+b-1)) continue;
for(let i=s; i<s+b; i++) pb[i]=1;
rec(j+1, s+b+1);
for(let i=s; i<s+b; i++) pb[i]=0;
if(out.length>=cap) return;
}
})(0, 0);
}
function pp(grid, W, H, rows, cols, sd){
const total=H+W;
const inQ=new Uint8Array(total);
const q=[];
for(const s of sd) if(!inQ[s]){ q.push(s); inQ[s]=1; }
let head=0;
while(head<q.length){
const li=q[head++];
inQ[li]=0;
const isRow=li<H;
const idx=isRow ? li : li-H;
const len=isRow ? W : H;
const cl=isRow ? rows[idx] : cols[idx];
for(let i=0; i<len; i++) lb[i]=isRow ? grid[idx*W+i] : grid[i*W+idx];
const r=ls(lb, len, cl);
if(!r.ok) return false;
for(let i=0; i<len; i++){
const f=r.fc[i];
if(f===2) continue;
const pos=isRow ? idx*W+i : i*W+idx;
if(grid[pos]===2){
grid[pos]=f;
const other=isRow ? H+i : idx;
if(!inQ[other]){ q.push(other); inQ[other]=1; }
}else if(grid[pos]!==f) return false;
}
}
return true;
}
function el(grid, W, H, li, out){
const isRow=li<H;
const idx=isRow ? li : li-H;
const len=isRow ? W : H;
for(let i=0; i<len; i++) out[i]=isRow ? grid[idx*W+i] : grid[i*W+idx];
return len;
}
function wl(grid, W, H, li, vals){
const isRow=li<H;
const idx=isRow ? li : li-H;
const len=isRow ? W : H;
const ch=[];
for(let i=0; i<len; i++){
const pos=isRow ? idx*W+i : i*W+idx;
if(grid[pos]===2&&vals[i]!==2){ grid[pos]=vals[i]; ch.push(pos); }
else if(grid[pos]!==vals[i]&&grid[pos]!==2) return null;
}
return ch;
}
function dfs(grid, W, H, rows, cols, bg, sd){
if(bg.n>=bg.max) return false;
bg.n++;
if(!pp(grid, W, H, rows, cols, sd)) return false;
let anyUnknown=false;
for(let i=0; i<W*H; i++) if(grid[i]===2){ anyUnknown=true; break; }
if(!anyUnknown){
const all=[];
for(let i=0; i<H+W; i++) all.push(i);
return pp(grid, W, H, rows, cols, all);
}
const cd=[];
for(let li=0; li<H+W; li++){
const isRow=li<H;
const idx=isRow ? li : li-H;
const len=isRow ? W : H;
let c=0;
for(let i=0; i<len; i++) if((isRow ? grid[idx*W+i] : grid[i*W+idx])===2) c++;
if(c>0) cd.push([c, li]);
}
cd.sort((a, b) => a[0]-b[0]||a[1]-b[1]);
const EC=64;
let bl=-1, bc=Infinity;
for(let t=0; t<Math.min(4, cd.length); t++){
const li=cd[t][1];
const len=el(grid, W, H, li, lb);
const cl=li<H ? rows[li] : cols[li-H];
const c=cp(lb, len, cl, EC+1);
if(c===0) return false;
if(c<bc){ bc=c; bl=li; }
if(c<=2) break;
}
if(bl>=0&&bc<=EC){
const len=el(grid, W, H, bl, lb);
const cl=bl<H ? rows[bl] : cols[bl-H];
const pl=[];
ep(lb, len, cl, pl, bc);
for(const p of pl){
const g2=grid.slice();
const ch=wl(g2, W, H, bl, p);
if(ch===null) continue;
const isRow=bl<H;
const seeds2=[];
const seen=new Set();
for(const pos of ch){
const other=isRow ? H+(pos%W) : Math.floor(pos/W);
if(!seen.has(other)){ seen.add(other); seeds2.push(other); }
}
if(dfs(g2, W, H, rows, cols, bg, seeds2)){ grid.set(g2); return true; }
if(bg.n>=bg.max) return false;
}
return false;
}
const li=cd[0][1];
const isRow=li<H;
const idx=isRow ? li : li-H;
const len=isRow ? W : H;
let cell=-1;
for(let i=0; i<len; i++){
const pos=isRow ? idx*W+i : i*W+idx;
if(grid[pos]===2){ cell=pos; break; }
}
for(const v of [1, 0]){
const g2=grid.slice();
g2[cell]=v;
const seeds2=[Math.floor(cell/W), H+(cell%W)];
if(dfs(g2, W, H, rows, cols, bg, seeds2)){ grid.set(g2); return true; }
if(bg.n>=bg.max) return false;
}
return false;
}
function sp(W, H, rows, cols, bg){
const grid=new Int8Array(W*H).fill(2);
const sd=[];
for(let i=0; i<H+W; i++) sd.push(i);
if(dfs(grid, W, H, rows, cols, bg, sd)) return grid;
return null;
}
const I=process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O=process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
for(const id of readdirSync(I).sort()){
const text=readFileSync(join(I, id, 'puzzle.txt'), 'utf8');
const lines=text.trim().split('\n');
const [W, H]=lines[0].split(' ').map(Number);
const cl=(l) => (l.trim()==='0' ? [] : l.trim().split(' ').map(Number));
const rows=lines.slice(1, 1+H).map(cl);
const cols=lines.slice(1+H, 1+H+W).map(cl);
const bg={ n: 0, max: 2000 };
const solved=sp(W, H, rows, cols, bg);
const out=[];
for(let y=0; y<H; y++){
let s='';
for(let x=0; x<W; x++){
const v=solved ? solved[y*W+x] : 2;
s+=v===1 ? '#' : '.';
}
out.push(s);
}
mkdirSync(join(O, id),{ recursive: true });
writeFileSync(join(O, id, 'solution.txt'), out.join('\n')+'\n');
}