// Start: Ladewege, Rechenzeit, lange Aufgaben, Abdeckung. node boot.js <port> <cov|zeit> [n]
const {chromium}=require('playwright');const [,,port,mode,n]=process.argv;
(async()=>{for(let i=0;i<(+n||1);i++){const b=await chromium.launch();const c=await b.newContext({viewport:{width:384,height:782},deviceScaleFactor:2.81,isMobile:true,hasTouch:true,serviceWorkers:'block'});
await c.addInitScript(()=>{localStorage.setItem('kt:onb','1');window.__lt=[];new PerformanceObserver(l=>l.getEntries().forEach(e=>__lt.push([Math.round(e.startTime),Math.round(e.duration)]))).observe({type:'longtask',buffered:true});});
const pg=await c.newPage();const err=[];pg.on('pageerror',e=>err.push(String(e)));pg.on('console',m=>['error','warning'].includes(m.type())&&err.push(m.text().slice(0,200)));pg.on('requestfailed',r=>err.push('FAIL '+r.url()));pg.on('response',r=>r.status()>=400&&err.push(r.status()+' '+r.url()));
const cdp=await c.newCDPSession(pg);if(mode=='zeit')await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});if(mode=='cov')await pg.coverage.startJSCoverage();
await pg.goto(`http://localhost:${port}/index.html`,{waitUntil:'commit'});await pg.waitForSelector('#splash',{state:'detached',timeout:60000}).catch(()=>err.push('splash bleibt'));
const t=await pg.evaluate(()=>performance.now());await pg.waitForTimeout(3000);
const r=await pg.evaluate(()=>({n:performance.getEntriesByType('navigation')[0],p:performance.getEntriesByType('paint').map(e=>[e.name,Math.round(e.startTime)]),lt:__lt,res:performance.getEntriesByType('resource').map(e=>[e.name.split('/').slice(3).join('/').slice(0,60),e.decodedBodySize])}));
console.log(JSON.stringify({splashWeg:Math.round(t),dcl:Math.round(r.n.domContentLoadedEventEnd),load:Math.round(r.n.loadEventEnd),paint:r.p,ltSum:r.lt.reduce((a,x)=>a+x[1],0),ltMax:Math.max(0,...r.lt.map(x=>x[1])),err}));
if(mode=='cov'){console.log('Anfragen',r.res.length,'KB',Math.round(r.res.reduce((a,x)=>a+x[1],0)/1024));r.res.sort((a,b)=>b[1]-a[1]).slice(0,45).forEach(x=>console.log(Math.round(x[1]/1024),x[0]));
for(const e of await pg.coverage.stopJSCoverage()){const L=e.source?e.source.length:0;const u=new Uint8Array(L).fill(1);for(const f of e.functions)for(const g of f.ranges)u.fill(g.count?1:0,g.startOffset,g.endOffset);console.log('COV',e.url.split('/').pop(),L,'benutzt',Math.round(100*u.reduce((a,x)=>a+x,0)/L)+'%');}}
await b.close();}})();
