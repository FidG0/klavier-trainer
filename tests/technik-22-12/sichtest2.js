// Sicherung, Randfaelle: Sterne mischen, andere Teilzahl, volle Bibliothek, __proto__, kaputte Noten, Android-Bruecke. node sichtest2.js port
const {chromium}=require('playwright');(async()=>{const p=process.argv[2];const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const e=[];
const c=await b.newContext({viewport:{width:320,height:568},deviceScaleFactor:2,isMobile:true,hasTouch:true,serviceWorkers:'block'});await c.addInitScript(()=>localStorage.setItem('kt:onb','1'));const pg=await c.newPage();pg.on('pageerror',x=>e.push(String(x)));await pg.goto(`http://localhost:${p}/index.html?sich=1`);await pg.waitForSelector('#splash',{state:'detached'});
await pg.evaluate(()=>{document.getElementById('setbtn').click();document.querySelector('#sheet [data-go=about]').click()});await pg.waitForTimeout(500);
const N=JSON.stringify({v:7,n:[[0,1,60,0.8],[1,2,62,0.8]]});const hol=async x=>{await pg.setInputFiles('#sichin',{name:'s.json',mimeType:'application/json',buffer:Buffer.from(typeof x==='string'?x:JSON.stringify(x))});await pg.waitForTimeout(500);return pg.textContent('#sichinfo')};
const L=(id,i=0)=>({id,name:'Lied '+id,t:1000+i,got:0,tot:36});const D=(ids,extra={})=>({art:'klavier-trainer-sicherung',v:1,lieder:ids.map(L),daten:Object.assign(Object.fromEntries(ids.map(i=>['kt:song:v7:'+i,N])),extra)});
const P=(n,st)=>JSON.stringify({n,st});const g=k=>pg.evaluate(k=>localStorage.getItem(k),k);
console.log('Grundlage',await hol(D(['a','b'],{'kt:prog:a':P(4,{'0R':1,'1L':3}),'kt:prog:b':P(4,{'0R':3})})));
console.log('Mischen',await hol(D(['a','b'],{'kt:prog:a':P(4,{'0R':3,'1L':1,'2B':2}),'kt:prog:b':P(9,{'0R':1,'8R':3})})),await g('kt:prog:a'),await g('kt:prog:b'));
console.log('__proto__',await hol(JSON.stringify(D(['x'])).replace(/"x"/,'"__proto__"').replace('v7:x','v7:__proto__')),await pg.evaluate(()=>JSON.parse(localStorage.getItem('kt:lib')).map(x=>x.id)));
for(const [n,q] of [['Zahl als Text',['0',1,60]],['Ende vor Start',[2,1,60]],['negativ',[-1,1,60]],['endlos',[0,1e9,60]]])console.log(n,await hol(D(['k'],{'kt:song:v7:k':JSON.stringify({v:7,n:[q,q]})})));
console.log('voll',await hol(D(Array.from({length:70},(_,i)=>'m'+i))),await pg.evaluate(()=>JSON.parse(localStorage.getItem('kt:lib')).length));
await pg.screenshot({path:require('path').join(require('os').tmpdir(),'kt-sich_320.png')});
// Bruecke
console.log('Bruecke',JSON.stringify(await pg.evaluate(async()=>{const r=[];let n=0;const w=t=>new Promise(k=>setTimeout(k,t));const info=()=>document.getElementById('sichinfo').textContent;
window.KTNative={shareFile:()=>{},fileBegin:()=>true,fileChunk:s=>{n+=s.length;return true},fileEnd:a=>KTNativeDone('gespeichert','teilen')};document.getElementById('sichgo').click();await w(600);r.push('neu: '+n+' '+info());
window.KTNative.fileChunk=()=>false;document.getElementById('sichgo').click();await w(500);r.push('Stueck scheitert: '+info());
let s=0;window.KTNative={shareFile:(d,nm,m)=>{s=d.length+' '+nm+' '+m;KTNativeDone('geteilt')}};document.getElementById('sichgo').click();await w(500);r.push('alt: '+s+' '+info());
window.KTNative={shareFile:()=>KTNativeDone('fehler','kein Platz')};document.getElementById('sichgo').click();await w(500);r.push('Fehler: '+info());return r}),null,1));
console.log('Fehler',e);await b.close()})()
