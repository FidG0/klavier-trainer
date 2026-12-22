// node film.js <ordner> <aus> <stueck> <t0> <t1> <fps> [setJSON] [url] [dpr]
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const [dir,out,song,t0,t1,fps,setj,url,dpr]=process.argv.slice(2);
const T={html:'text/html',js:'text/javascript',css:'text/css',json:'application/json',svg:'image/svg+xml',png:'image/png',webp:'image/webp',woff2:'font/woff2',wasm:'application/wasm'};
(async()=>{fs.mkdirSync(out,{recursive:true});
 const sv=http.createServer((q,r)=>{const p=path.join(dir,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));fs.readFile(p,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[p.split('.').pop()]||'application/octet-stream'});r.end(b)})}).listen(0);
 const port=sv.address().port;
 const b=await chromium.launch({args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const c=await b.newContext({viewport:{width:384,height:782},deviceScaleFactor:+(dpr||1.5),isMobile:true,hasTouch:true,serviceWorkers:'block'});
 await c.addInitScript(()=>{localStorage.setItem('kt:onb','1');localStorage.setItem('kt:fxlvl','hoch');});
 const pg=await c.newPage();const errs=[];pg.on('pageerror',e=>errs.push(String(e.stack||e).slice(0,400)));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,300))});
 await pg.clock.install({time:0});
 await pg.goto(`http://127.0.0.1:${port}/index.html${url||''}`,{waitUntil:'load'});
 for(let i=0;i<60&&await pg.$('#splash');i++){await pg.clock.runFor(200);await new Promise(r=>setTimeout(r,60));}
 await pg.addScriptTag({url:'songs.js'});
 await pg.evaluate(({song,set})=>{const K=__kt;K.S.demo=false;let N;
  if(song==='x'){N=[];const ad=(s,d,p,h)=>N.push({s,e:s+d,p,a:.8,h,f:0,hx:false});[0,2,4,5,7,9,11,12,14,16,17,19,21,23,24].forEach((x,k)=>{ad(1+k*.15,.14,60+x,'R');ad(1+k*.15,.14,36+x,'L')});[[60,64,67,72],[61,65,68,73],[59,62,67,71],[63,66,70,75],[60,72],[62,66,69]].forEach((c,k)=>c.forEach(p=>{ad(4+k*.8,.7,p,'R');ad(4+k*.8,.7,p-24,'L')}));}
  else N=KT_SONGS[+song].n.map(r=>({s:r[0],e:r[1],p:r[2],a:.8,h:r[3],f:0,hx:false}));
  K.setNotes(N);K.set3d(1);K.setTheme('glut');document.getElementById('empty').style.display='none';document.body.classList.remove('home-on');K.S.set.ghostH=false;Object.assign(K.S.set,set);window.__vpcss&&__vpcss();document.body.classList.add('vpclean');const t=document.getElementById('toast');if(t)t.style.visibility='hidden';dispatchEvent(new Event('resize'));K.dirty();},{song,set:JSON.parse(setj||'{}')});
 for(let i=0;i<14;i++){await pg.clock.runFor(150);await new Promise(r=>setTimeout(r,120));}
 await pg.clock.pauseAt(60000);
 const info=await pg.evaluate(()=>{const K=__kt;K.S.demo=true;return {v:window.KT_SONGS.map(s=>s.t||s.n.length),cv:[...document.querySelectorAll('canvas')].map(c=>[c.id,c.width,c.height,getComputedStyle(c).display])}});
 console.log(JSON.stringify(info));
const TS=[];const V=[{}];fs.writeFileSync(out+'/n.json',JSON.stringify(await pg.evaluate(()=>{__kt.stepAt(1,.02);const G=__kt.RSTG;return {kw:G.W/__kt.vis.w,kh:G.kh,n:__kt.S.notes.map(n=>[n.s,n.e,n.p,n.h,n.hf])}})));await b.close();sv.close();return;

 let t=TS[0]-1.2,k=0;for(const z of TS){for(const [vi,va] of V.entries()){await pg.evaluate(({t,z,va})=>{Object.assign(KTHandWeich.LK,va.LK||{});if(va.HP&&!window._hp){Object.assign(KTHandWeich.HP,va.HP);}for(;t<z;t+=1/30)__kt.stepAt(t,1/30);__kt.stepAt(z,1/60)},{t:vi?z:t,z,va});
  await pg.screenshot({path:path.join(out,k+'_'+vi+'.jpg'),type:'jpeg',quality:93,clip,animations:'disabled'});}t=z;k++}
 console.log(errs.slice(0,4));await b.close();sv.close();})();