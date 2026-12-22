const {chromium}=require('playwright');
module.exports=async function(port,o={}){const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});
const c=await b.newContext({viewport:o.vp||{width:384,height:782},deviceScaleFactor:o.dpr||2.81,isMobile:true,hasTouch:true,serviceWorkers:'block'});
await c.addInitScript((o)=>{localStorage.setItem('kt:onb','1');let a=1;Math.__seed=s=>{a=s>>>0};if(o.seed)Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};},o);
const pg=await c.newPage();const errs=[];pg.on('pageerror',e=>errs.push(String(e.stack||e).slice(0,400)));pg.on('console',m=>m.type()=='error'&&errs.push(m.text().slice(0,300)));
await pg.goto(`http://localhost:${port}/index.html${o.q||''}`,{waitUntil:'commit'});await pg.waitForSelector('#splash',{state:'detached',timeout:60000}).catch(()=>errs.push('splash'));await pg.waitForTimeout(500);
if(o.song!=null){await pg.evaluate(async o=>{if(!window.KT_SONGS)await new Promise(r=>{const s=document.createElement('script');s.src='songs.js';s.onload=r;document.head.appendChild(s)});const K=__kt;K.S.demo=false;K.setNotes(KT_SONGS[o.song].n.map(r=>({s:r[0],e:r[1],p:r[2],a:.8,h:r[3],f:0,hx:false})));K.set3d(1);if(o.theme)K.setTheme(o.theme);document.getElementById('empty').style.display='none';document.body.classList.remove('home-on');K.dirty();},o);await pg.waitForTimeout(3000);}
return{b,c,pg,errs}};
