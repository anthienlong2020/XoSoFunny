// Phan tinh toan (khong dung giao dien), chay duoc ca trong Node de thu.
(function(root){
const pad=n=>String(n).padStart(2,'0');
const parse=s=>({d:s.slice(0,8),n:[0,1,2,3,4,5].map(i=>+s.slice(8+i*2,10+i*2))});
function combos(a,k,f,st=0,cur=[]){if(cur.length===k){f(cur);return}for(let i=st;i<=a.length-(k-cur.length);i++){cur.push(a[i]);combos(a,k,f,i+1,cur);cur.pop()}}
// Diem moi so: ra nhieu trong khoang da chon + ra nhieu trong 100 ky gan nhat + hay ra cung cac so da chon
function pick(H,N){
  const T=H.length,R=H.slice(-100),c=Array(N+1).fill(0),rc=Array(N+1).fill(0),pc=new Map();
  for(const r of H){for(const n of r)c[n]++;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){const k=r[i]*100+r[j];pc.set(k,(pc.get(k)||0)+1)}}
  for(const r of R)for(const n of r)rc[n]++;
  const q=6/N,pp=30/(N*(N-1)),s=[-1e9];
  for(let n=1;n<=N;n++)s[n]=(c[n]-T*q)/Math.sqrt(T*q*(1-q))+(rc[n]-R.length*q)/Math.sqrt(R.length*q*(1-q));
  const ch=[];
  while(ch.length<6){let b=0,bs=-1e9;for(let n=1;n<=N;n++){if(ch.includes(n))continue;let v=s[n];
    if(ch.length)v+=ch.reduce((a,m)=>a+((pc.get(Math.min(n,m)*100+Math.max(n,m))||0)-T*pp)/Math.sqrt(T*pp),0)/ch.length;
    if(v>bs+1e-12){bs=v;b=n}}ch.push(b)}
  return ch}
// Bo k so ra nhieu nhat trong khoang da chon
function top(H,k){const m=new Map();for(const r of H)combos(r,k,t=>{const x=t.map(pad).join(' ');m.set(x,(m.get(x)||0)+1)});
  let best='',n=0,same=0;for(const[x,v]of m){if(v>n){n=v;best=x;same=1}else if(v===n)same++}return{set:best,n,same}}
function rnd(max){const u=new Uint32Array(1),lim=Math.floor(2**32/max)*max;do crypto.getRandomValues(u);while(u[0]>=lim);return u[0]%max}
function draw(N){const a=[];while(a.length<6){const n=1+rnd(N);if(!a.includes(n))a.push(n)}return a}
// Do may man: trung binh % trung cua 4 bo (3, 4, 5, 6 so dau tien)
function luck(sel,win){const rows=[3,4,5,6].map(k=>{const hit=sel.slice(0,k).filter(n=>win.includes(n)).length;return{k,hit,pct:hit/k*100}});
  const far=sel.reduce((a,n)=>a+Math.min(...win.map(w=>Math.abs(w-n))),0);
  return{rows,pct:rows.reduce((a,r)=>a+r.pct,0)/4,far}}
function judge(a,b){if(Math.abs(a.pct-b.pct)>1e-9)return a.pct>b.pct?'C':'L';return a.far===b.far?'H':a.far<b.far?'C':'L'}
root.XS={pad,parse,pick,top,draw,luck,judge};
if(typeof module!=='undefined')module.exports=root.XS;
})(typeof window!=='undefined'?window:globalThis);
