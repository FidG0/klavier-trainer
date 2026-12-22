// offline: Bahn-Kennzahlen je HP-Variante
const fs=require('fs');require('../../kthandweich.js');const K=globalThis.KTHandWeich,B=[1,3,6,8,10];
const wl=[];let w=0;for(let m=21;m<=108;m++)if(!B.includes(m%12)){wl[m]=w;w++}const sh={1:-.08,3:.08,6:-.1,8:0,10:.1};for(let m=22;m<=108;m++)if(B.includes(m%12))wl[m]=wl[m-1]+1+sh[m%12]-.29;
const kU=m=>wl[m]+(B.includes(m%12)?.29:.5);
const VAR=JSON.parse(process.argv[2]||'[{}]'),base=JSON.parse(JSON.stringify(K.HP));
for(const va of VAR){Object.assign(K.HP,JSON.parse(JSON.stringify(base)),va);let line=JSON.stringify(va)+'\n';
 for(const s of ['0','1','x'])for(const h of 'LR'){const D=JSON.parse(fs.readFileSync((process.argv[3]||'/tmp/w')+'/n'+s+'/n.json')),hr=D.kh/D.kw,N=D.n.filter(n=>n[3]==h&&n[4]&&n[0]<20).map(n=>({s:n[0],e:n[1],u:kU(n[2]),bl:B.includes(n[2]%12),f:n[4]-1}));if(N.length<2)continue;
  const all=D.n;let mid=0;all.forEach(n=>mid+=kU(n[2]));mid/=all.length;const sd=h=='R'?1:-1,P=K.plan(N,sd,mid,hr);const kw=1,I=t=>({t,kw,kt:0,kh:hr,SX:u=>u});
  const T1=Math.min(20,N[N.length-1].e),pos=[],tips=[],rot=[];for(let t=0;t<T1;t+=1/60){const o=K.hand(P,I(t)),J=K.joints(o),mr=o.mir?-1:1;pos.push([o.x,o.y]);rot.push(o.rot);tips.push(J.J.map(j=>[o.x+mr*j[3][0]*o.k,o.y-j[3][1]*o.k]))}
  const S=A=>{let v=0,a=0,am=0,vm=0;for(let i=2;i<A.length;i++){const dv=Math.hypot(A[i][0]-A[i-1][0],A[i][1]-A[i-1][1]),da=Math.hypot(A[i][0]-2*A[i-1][0]+A[i-2][0],A[i][1]-2*A[i-1][1]+A[i-2][1]);v+=dv;a+=da;vm=Math.max(vm,dv);am=Math.max(am,da)}return[v/A.length,vm,a/A.length,am].map(x=>x.toFixed(3)).join(' ')};
  // Treffer: Abstand Kuppe-Taste 30 ms nach Anschlag
  let hit=0,ex=0,ey=0;for(const n of N){const o=K.hand(P,I(n.s+.03)),j=K.joints(o).J[n.f][3],x=o.x+(o.mir?-1:1)*j[0]*o.k,y=(o.y-j[1]*o.k)/hr;const c=P.F[n.f].reduce((b,c)=>Math.abs(c.s-n.s)<Math.abs(b.s-n.s)?c:b);const dx=Math.abs(x-n.u);if(dx<(n.bl?.29:.45)&&Math.abs(y-c.y)<.12)hit++;ex=Math.max(ex,dx);ey+=Math.abs(y-c.y)/N.length;if(process.env.LISTE&&(dx>.2||Math.abs(y-c.y)>.05))console.log(s+h,n.s.toFixed(2),'f'+(n.f+1),n.bl?'schwarz':'weiß','dx',(x-n.u).toFixed(2),'y',y.toFixed(2),'soll',c.y.toFixed(2));}
  const ys=pos.map(p=>p[1]);let sp=[];for(let i=1;i<tips.length;i++)for(let f=0;f<5;f++)sp.push(Math.hypot(tips[i][f][0]-tips[i-1][f][0],tips[i][f][1]-tips[i-1][f][1]));sp.sort((a,b)=>b-a);
  line+=` ${s}${h} Hand v,vmax,a,amax ${S(pos)} | Kuppen ${S(tips.map(q=>[q.reduce((m,p)=>m+p[0],0)/5,q.reduce((m,p)=>m+p[1],0)/5]))} | Finger2 ${S(tips.map(q=>q[1]))} | Treffer ${(100*hit/N.length).toFixed(0)}% ex ${ex.toFixed(2)} ey ${ey.toFixed(3)} | alle Kuppen max ${sp[0].toFixed(2)} Top20 ${sp[Math.min(19,sp.length-1)].toFixed(2)} | y-Weg ${(Math.max(...ys)-Math.min(...ys)).toFixed(2)} Dreh ${(Math.max(...rot)-Math.min(...rot)).toFixed(2)}\n`}
 console.log(line)}
