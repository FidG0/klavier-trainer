// Spielbild: Kosten je Bild. node play.js port theme [prof]
const open=require('./lib');const [,,port,theme,prof,q]=process.argv;
(async()=>{const {b,c,pg,errs}=await open(port,{song:1,theme,seed:1,dpr:1,q:q||''});const cdp=await c.newCDPSession(pg);await pg.evaluate(()=>{for(const P of [WebGL2RenderingContext.prototype,WebGLRenderingContext.prototype])for(const k of ['drawArrays','drawElements','drawArraysInstanced','drawElementsInstanced']){P[k]=function(){}}});
await pg.evaluate(()=>{window.requestAnimationFrame=()=>0;});await pg.waitForTimeout(300);
// Aufwaermen
await pg.evaluate(async()=>{for(let i=0;i<20;i++){__kt.stepAt(10+i/60,1/60);if(i%30==0)await new Promise(r=>setTimeout(r,0))}});await pg.waitForTimeout(1500);
await cdp.send('Profiler.enable');await cdp.send('Profiler.setSamplingInterval',{interval:200});await cdp.send('HeapProfiler.enable');await cdp.send('HeapProfiler.collectGarbage');
await cdp.send('Profiler.start');
const r=await pg.evaluate(async()=>{const T=[];const h0=performance.memory.usedJSHeapSize;for(let i=0;i<150;i++){const a=performance.now();__kt.stepAt(20+i/60,1/60);T.push(performance.now()-a);if(i%60==59)await new Promise(r=>setTimeout(r,0));}const s=T.slice().sort((a,b)=>a-b);return{med:s[75].toFixed(2),p95:s[142].toFixed(2),max:s[149].toFixed(1)}});
const {profile}=await cdp.send('Profiler.stop');
// Allokation
await cdp.send('HeapProfiler.startSampling',{samplingInterval:4096,includeObjectsCollectedByMajorGC:true,includeObjectsCollectedByMinorGC:true});
await pg.evaluate(()=>{for(let i=0;i<60;i++)__kt.stepAt(30+i/60,1/60)});
const al=(await cdp.send('HeapProfiler.stopSampling')).profile;let tot=0;const by={};(function w(n){let s=n.selfSize;tot+=s;const k=n.callFrame.functionName+' '+n.callFrame.url.split('/').pop()+':'+(n.callFrame.lineNumber+1);by[k]=(by[k]||0)+s;n.children.forEach(w)})(al.head);
r.allocKBproBild=(tot/60/1024).toFixed(1);
// Aufrufe zaehlen
r.calls=await pg.evaluate(()=>{const C={};const wrap=(P,pre,f)=>{for(const k of Object.getOwnPropertyNames(P)){let d=Object.getOwnPropertyDescriptor(P,k);if(typeof d.value!='function'||k=='constructor')continue;const o=d.value;P[k]=function(){const n=pre+k;C[n]=(C[n]||0)+1;if(f)f(k,arguments,C,this);return o.apply(this,arguments)}}};
wrap(CanvasRenderingContext2D.prototype,'2d.',(k,a,C,t)=>{if(k=='drawImage'){const n='img->'+t.canvas.width+'x'+t.canvas.height+(t.canvas.id?'#'+t.canvas.id:'');C[n]=(C[n]||0)+1;}});
wrap(WebGL2RenderingContext.prototype,'gl.',(k,a,C)=>{if(k.startsWith('buffer')&&a[1]&&a[1].byteLength)C['bytes.buffer']=(C['bytes.buffer']||0)+a[1].byteLength;if(k=='bufferSubData'&&a[2])C['bytes.buffer']=(C['bytes.buffer']||0)+(a[4]?a[4]*a[2].BYTES_PER_ELEMENT:a[2].byteLength);});
for(let i=0;i<15;i++)__kt.stepAt(33+i/60,1/60);const o={};Object.entries(C).sort((a,b)=>b[1]-a[1]).slice(0,48).forEach(([k,v])=>o[k]=+(v/15).toFixed(1));return o});
console.log(theme,JSON.stringify(r));console.log('ERR',errs);
if(prof){const self={};const dt=profile.timeDeltas,id={};profile.nodes.forEach(n=>id[n.id]=n);let sum=0;profile.samples.forEach((s,i)=>{const n=id[s].callFrame;const k=n.functionName+' '+n.url.split('/').pop()+':'+(n.lineNumber+1);self[k]=(self[k]||0)+dt[i];sum+=dt[i]});console.log('PROF ms je Bild gesamt',(sum/150000).toFixed(2));Object.entries(self).sort((a,b)=>b[1]-a[1]).slice(0,28).forEach(([k,v])=>console.log((v/150000).toFixed(3),k));
console.log('ALLOC KB je Bild');Object.entries(by).sort((a,b)=>b[1]-a[1]).slice(0,18).forEach(([k,v])=>console.log((v/60/1024).toFixed(2),k));}
await b.close()})();
