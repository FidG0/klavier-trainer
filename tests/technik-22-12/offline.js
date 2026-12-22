// Offline-Start mit Service Worker, auch nach Wegfall der entfernten Blätter. node offline.js port
const {chromium}=require('playwright');const port=process.argv[2]||8765;
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const c=await b.newContext({viewport:{width:384,height:782},deviceScaleFactor:1,isMobile:true,hasTouch:true});await c.addInitScript(()=>localStorage.setItem('kt:onb','1'));const pg=await c.newPage();const err=[];pg.on('pageerror',e=>err.push(String(e).slice(0,200)));
await pg.goto(`http://localhost:${port}/index.html`);await pg.evaluate(async()=>{await navigator.serviceWorker.ready;for(let i=0;i<60&&!navigator.serviceWorker.controller;i++)await new Promise(r=>setTimeout(r,250))});
const st=await pg.evaluate(async()=>{let n=0,by=0;for(const k of await caches.keys()){const c=await caches.open(k);for(const r of await c.keys()){n++;by+=(await(await c.match(r)).blob()).size}}return n+' Dateien, '+Math.round(by/1024)+' KB'});
await c.setOffline(true);await pg.reload();const z=await pg.waitForSelector('#splash',{state:'detached',timeout:15000}).then(()=>1,()=>0);await pg.evaluate(()=>document.querySelector('.bsp,.hero').click());await pg.waitForTimeout(6000);
console.log(port,'Speicher',st,'offline Start',z,await pg.evaluate(()=>({buehne:__kt.st3.ok,hand:KTHandWeich.ready()||!!KTRefH.whole.Q.ok,noten:__kt.S.notes.length})),err);await b.close()})();
