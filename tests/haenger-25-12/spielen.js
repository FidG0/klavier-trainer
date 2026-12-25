// echtes Abspielen; node real.js port songId von sek throttle [query]
const {chromium}=require('playwright');const fs=require('fs');const [,,port,song,von,sek,thr,q]=process.argv;
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});
const c=await b.newContext({viewport:{width:384,height:782},deviceScaleFactor:1,isMobile:true,hasTouch:true,serviceWorkers:'block'});
await c.addInitScript(()=>{localStorage.setItem('kt:onb','1');
for(const P of [WebGL2RenderingContext.prototype,WebGLRenderingContext.prototype])for(const k of ['drawArrays','drawElements','drawArraysInstanced','drawElementsInstanced'])P[k]=function(){};
const raf=window.requestAnimationFrame.bind(window);window.__R=null;window.requestAnimationFrame=f=>raf(ts=>{if(f.name!=='tick')return f(ts);const a=performance.now();f(ts);if(window.__R){const K=window.__kt;__R.push([ts,performance.now()-a,K.uhr(),__v.currentTime,a])}});
});
const pg=await c.newPage();const errs=[];pg.on('pageerror',e=>errs.push(String(e.stack||e).slice(0,300)));
await pg.goto(`http://localhost:${port}/index.html${q||''}`);await pg.waitForSelector('#splash',{state:'detached',timeout:60000});await pg.waitForTimeout(2500);
const cdp=await c.newCDPSession(pg);if(+thr>1)await cdp.send('Emulation.setCPUThrottlingRate',{rate:+thr});
await cdp.send('Profiler.enable');await cdp.send('Profiler.setSamplingInterval',{interval:300});await cdp.send('Profiler.start');
const r=await pg.evaluate(async([song,von,sek])=>{const L=window.KTSammlung;window.__v=KTCore.v;window.__R=[];window.__T0=performance.now();
 const e=[...document.querySelectorAll('[data-id],[data-sm],.bsp,.hero')].find(x=>(x.dataset.id||x.dataset.sm||'').includes(song));
 if(e)e.click();else if(L.oeffnen)L.oeffnen(song);else return 'kein weg '+Object.keys(L)+' '+[...document.querySelectorAll('.bsp,.hero')].map(x=>x.outerHTML.slice(0,120)).slice(0,3).join('\n');
 const t=performance.now();while(__kt.S.demo||__kt.S.vevents.length<5||!(KTCore.v.duration>1)){if(performance.now()-t>25000)return 'nicht offen';await new Promise(r=>setTimeout(r,50))}
 const auf=performance.now()-t;await new Promise(r=>setTimeout(r,1500));if(document.getElementById('bsptip'))ktBack();
 const v=KTCore.v;v.currentTime=von;const tp=performance.now();await v.play();await new Promise(r=>setTimeout(r,sek*1000));const R=__R;__R=null;v.pause();return{auf,tp,R,n:__kt.S.notes.length}},[song,+von,+sek]);
const {profile:P}=await cdp.send('Profiler.stop');
if(typeof r==='string'){console.log(r,errs);await b.close();return}

const R=r.R.filter(x=>x[4]>=r.tp+300),S=R.map(x=>x[1]).sort((a,b)=>a-b),pc=p=>S[Math.floor(S.length*p)].toFixed(1);
console.log(song,'Noten',r.n,'auf',r.auf|0,'Bilder',R.length,'JS med',pc(.5),'p95',pc(.95),'p99',pc(.99),'max',S[S.length-1].toFixed(1),errs);
// Ausreisser zuordnen
const id={},par={};P.nodes.forEach(n=>{id[n.id]=n;(n.children||[]).forEach(k=>par[k]=n.id)});let t=P.startTime;const T=P.samples.map((s,i)=>{t+=P.timeDeltas[i];return t});
const off=await pg.evaluate(()=>0);const t00=r.R[0]&&P.startTime;// Abgleich: performance.now()*1000 + Offset
// Offset schaetzen: tick-Samples
const tickS=T.filter((_,i)=>{let n=P.samples[i];while(n){if(id[n].callFrame.functionName==='tick')return true;n=par[n]}return false});
let best=0,bo=0;const big=r.R.slice().sort((a,b)=>b[1]-a[1]).slice(0,25);const base=P.startTime/1000;
// performance.timeOrigin monotonic: aus Profil unbekannt, grob suchen
const ivs=big.map(x=>[x[4],x[4]+x[1]]);const ts=tickS.map(x=>x/1000);const lo0=ts[0]-r.R[0][4]-400,hi0=lo0+800;
for(let o=lo0;o<hi0;o+=1){let c=0;for(const[a,e]of ivs){for(const x of ts){if(x-o>=a&&x-o<=e)c++}}if(c>best){best=c;bo=o}}
const spk=r.R.filter(x=>x[1]>Math.max(8,2.2*+pc(.5))).sort((a,b)=>b[1]-a[1]).slice(0,+(process.env.N||14));
for(const x of spk){const m={};let g=0;for(let i=0;i<T.length;i++){const u=T[i]/1000-bo;if(u>=x[4]&&u<=x[4]+x[1]){const st=new Set();let n=P.samples[i];const lf=id[n].callFrame;st.add('*'+lf.functionName+':'+(lf.lineNumber+1));while(n){const f=id[n].callFrame;if(f.functionName&&!['tick','(root)','frame','drawHands'].includes(f.functionName))st.add(f.functionName);n=par[n]}st.forEach(k=>m[k]=(m[k]||0)+P.timeDeltas[i]/1000)}}
console.log(((x[4]-r.tp)/1000).toFixed(2)+'s',x[1].toFixed(1)+'ms',Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,7).map(([k,v])=>k+' '+v.toFixed(1)).join(', '))}
await b.close()})();
