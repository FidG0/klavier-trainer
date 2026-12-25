// teure Grafikaufrufe waehrend des Spielens. node gl.js port thema quer songs...
const {chromium}=require('playwright');const [,,port,thema,quer,...songs]=process.argv;
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});
await Promise.all(songs.map(async song=>{const c=await b.newContext({viewport:quer=='1'?{width:782,height:384}:{width:384,height:782},deviceScaleFactor:1,isMobile:true,hasTouch:true,serviceWorkers:'block'});
await c.addInitScript(()=>{localStorage.setItem('kt:onb','1');window.__G=[];window.__ft=null;const L=(k,x)=>{if(window.__ft!=null)__G.push([+__ft.toFixed(2),k,x])};window.__st=()=>(new Error().stack||'').split('\n').slice(3,8).map(s=>s.trim().replace(/^at /,'').replace(/\(?http.*\/([^/]+)$/,'$1')).join('<');
for(const P of [WebGL2RenderingContext.prototype]){for(const k of ['drawArrays','drawElements','drawArraysInstanced','drawElementsInstanced'])P[k]=function(){};
for(const k of['linkProgram','texImage2D','texSubImage2D','texStorage2D','generateMipmap','readPixels','getError','finish','bufferData','renderbufferStorageMultisample','getProgramParameter','deleteProgram','checkFramebufferStatus','getBufferSubData','createTexture']){const o=P[k];if(!o)continue;P[k]=function(){L('gl.'+k,k=='bufferData'?(arguments[1]&&arguments[1].byteLength||arguments[1]):k.startsWith('tex')?__st():'');return o.apply(this,arguments)}}}
const C=CanvasRenderingContext2D.prototype;for(const k of['getImageData','putImageData']){const o=C[k];C[k]=function(){L('2d.'+k,__st());return o.apply(this,arguments)}}
const di=C.drawImage;C.drawImage=function(s){const a=(s.width||s.videoWidth)*(s.height||s.videoHeight),z=this.canvas.width*this.canvas.height;if(a>=16384&&z<16384&&!(s instanceof HTMLImageElement))L('RUECKLESEN',s.width+'x'+s.height+'>'+this.canvas.width+'x'+this.canvas.height+' '+__st());return di.apply(this,arguments)};
for(const k of['toDataURL','toBlob']){const o=HTMLCanvasElement.prototype[k];HTMLCanvasElement.prototype[k]=function(){L(k,__st());return o.apply(this,arguments)}}
const gc=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(){if(!this.__g){this.__g=1;L('neue Flaeche',this.width+'x'+this.height+' '+__st())}return gc.apply(this,arguments)};
const si=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){L('speichern',k+' '+String(v).length);return si.apply(this,arguments)};
for(const [P,k] of [[HTMLCanvasElement.prototype,'width'],[HTMLCanvasElement.prototype,'height']]){const d=Object.getOwnPropertyDescriptor(P,k);Object.defineProperty(P,k,{get:d.get,set(v){if(v!=this[k])L('Groesse '+k,(this.id||'?')+' '+this[k]+'>'+v);d.set.call(this,v)}})}
});
const pg=await c.newPage();const errs=[];pg.on('pageerror',e=>errs.push(String(e.stack||e).slice(0,300)));
await pg.goto(`http://localhost:${port}/index.html`);await pg.waitForSelector('#splash',{state:'detached',timeout:60000});await pg.waitForTimeout(3000);
const r=await pg.evaluate(async([song,thema])=>{__kt.S.set.themeSong=false;__kt.setTheme(thema);
KTSammlung.oeffnen(song);const t0=performance.now();while(__kt.S.demo||__kt.S.vevents.length<5||!(KTCore.v.duration>1)){if(performance.now()-t0>25000)return 'nicht offen';await new Promise(r=>setTimeout(r,50))}
await new Promise(r=>setTimeout(r,1500));if(document.getElementById('bsptip'))ktBack();
window.requestAnimationFrame=()=>0;await new Promise(r=>setTimeout(r,200));for(let i=0;i<5;i++)__kt.stepAt(0,1/60);
const pd=Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype,'paused');Object.defineProperty(KTCore.v,'paused',{get:()=>false,configurable:true});
const D=Math.min(40,KTCore.v.duration);for(let i=0;i<D*60;i++){window.__ft=i/60;__kt.stepAt(__ft,1/60);if(i%200==0)await new Promise(r=>setTimeout(r,0))}window.__ft=null;return{G:__G,th:__kt.themeKey()}},[song,thema]);
if(typeof r=='string'){console.log(song,r);return}
const m={};for(const[t,k,x]of r.G){const n=k+' '+(k=='gl.bufferData'?'':x);(m[n]=m[n]||[]).push(t)}
console.log('##',song,r.th,errs);Object.entries(m).sort((a,b)=>b[1].length-a[1].length).slice(0,45).forEach(([k,v])=>console.log(v.length,'x',k.slice(0,330),'@',v.slice(0,5).join(' ')));await c.close()}));await b.close()})();
