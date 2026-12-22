// Zeichnet die Seite im Stillstand gleich viel? node ruhe.js port : gezeichnete 3D-Bilder je Sekunde in Pause, 8 s lang
const open=require('./lib');(async()=>{const {b,pg,errs}=await open(+process.argv[2],{song:0,theme:'glut',dpr:1});
const o=await pg.evaluate(async()=>{let n=0;const P=WebGL2RenderingContext.prototype,d=P.drawElements,a=P.drawArrays;P.drawElements=function(){n++;return d.apply(this,arguments)};P.drawArrays=function(){n++;return a.apply(this,arguments)};
let f=0;const L=()=>{f++;requestAnimationFrame(L)};L();const r=[];for(let i=0;i<8;i++){n=0;f=0;await new Promise(r=>setTimeout(r,1000));r.push(n+'/'+f)}return r});
console.log(process.argv[2],'3D-Aufrufe/Bilder je s in Pause',o.join(' '),errs);await b.close()})()
