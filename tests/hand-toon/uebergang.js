// Filmt Uebergaenge in Echtzeit: Start, Karte -> Spielansicht, Einzaehlen, Ende, zurueck
const {chromium}=require('playwright');const R=process.argv[2]==='1';(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const c=await b.newContext({viewport:{width:384,height:782},deviceScaleFactor:1,isMobile:true,hasTouch:true,serviceWorkers:'block',reducedMotion:R?'reduce':'no-preference'});const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(()=>{localStorage.setItem('kt:onb','1');localStorage.setItem('kt:bsp:tipps','1')});
const pre='/tmp/ug'+(R?'r':'')+'_';let t0;const film=async(n,k,ms)=>{t0=Date.now();for(let i=0;i<k;i++){await p.screenshot({path:pre+n+'_'+i+'.png'});const w=(i+1)*ms-(Date.now()-t0);if(w>0)await p.waitForTimeout(w)}console.log(n,'je Bild',Math.round((Date.now()-t0)/k),'ms')};
await p.goto('http://localhost:8101/index.html?neu21=1',{waitUntil:'commit'});await film('a',8,350);
await p.waitForFunction(()=>window.__kt&&!document.getElementById('splash'),null,{timeout:60000});await p.waitForTimeout(1200);
await p.evaluate(()=>document.getElementById('bsp').click());await film('b',8,300);await p.waitForTimeout(3000);
await p.evaluate(async()=>{const v=document.querySelector('video');v.muted=true;v.currentTime=v.duration-2;await v.play().catch(e=>0)});await film('c',8,600);
await p.evaluate(()=>{const v=document.querySelector('video');v.pause()});await p.evaluate(()=>{document.querySelectorAll('#bspend,.bspend').forEach(e=>e.click&&0)});console.log(await p.evaluate(()=>{const e=document.getElementById('homebtn');if(e)e.click();return !!e}));await film('d',8,120);await b.close()})()
