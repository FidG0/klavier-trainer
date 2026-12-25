// Wie lange sieht man unruhige Bilder? 3 Minuten Spiel, mit und ohne Pausen
const s=require('fs').readFileSync(process.argv[2],'utf8');const i=s.indexOf('var TAKT = '),j=s.indexOf('function tick(ts)');const location={search:''};
let z=1;const R=()=>(z=z*16807%2147483647)/2147483647;
function sim(name,kosten,spiel){z=5;eval(s.slice(i,j).replace('var TAKT','globalThis.TAKT').replace('function taktSkip','globalThis.taktSkip=function'));const p=1000/120;let t=1000,l=0,vor=0,un=0,sp=0,n=0;
while(t<181000){const laeuft=!spiel||((t/1000)%(spiel+1))<spiel;const skip=taktSkip(t,laeuft);if(!skip){if(laeuft){const d=t-l;if(vor&&d<100){sp+=d;n++;if(Math.abs(d-vor)>4)un+=d}vor=d}else vor=0;l=t}const c=skip?.3:kosten();t+=p*Math.max(1,Math.ceil(c/p))}
console.log(name.padEnd(40),'unruhig',(un/sp*100).toFixed(0)+' % der Spielzeit, Bilder/s',(n/sp*1000).toFixed(0))}
for(const[n,k]of[['Handy zu langsam für 120 (7 bis 12 ms)',()=>7+R()*5],['knapp (5 bis 9,5 ms)',()=>5+R()*4.5],['schnell genug (4 bis 8 ms)',()=>4+R()*4]])for(const p of[0,6])sim(n+(p?', Pause alle 6 s':''),k,p)
