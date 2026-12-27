/* Holt den Fingersatz-Rechner aus app.js, ohne Browser. Rückgabe: { fp, fs, rechne(noten, hand) }, noten = [{ s, e, p }] */
const fs = require('fs'), path = require('path');
module.exports = function (datei) {
  const src = fs.readFileSync(datei || process.env.KT_APPJS || path.join(__dirname, '../../app.js'), 'utf8');   /* KT_APPJS=<andere app.js>: Versuche und Vorher-Stände rechnen, ohne die Arbeitskopie zu ändern */
  const von = src.indexOf('var FSPAN = {'), bis = src.indexOf('/* ---- Hände trennen:');
  if (von < 0 || bis < von) throw new Error('Fingersatz-Teil in app.js nicht gefunden');
  const f = new Function(`var isBlack=[],wl=[],GLF=3;function clamp(x,a,b){return Math.max(a,Math.min(b,x));}
    (function(){var w=0;for(var p=0;p<128;p++){isBlack[p]=[1,3,6,8,10].indexOf(p%12)>=0;wl[p]=isBlack[p]?w-0.29-0.5+0.29:w;if(!isBlack[p])w++;}})();
    function keyU(p){return wl[p]+(isBlack[p]?0.29:0.5);}
    ${src.slice(von, bis)}; return {FP:FP,FS22:FS22,F24:typeof F24==='undefined'?null:F24,SCHULE:typeof SCHULE==='undefined'?null:SCHULE,FIGUR5:typeof FIGUR5==='undefined'?null:FIGUR5,fingerDP:fingerDP};`)();
  if (f.SCHULE && process.env.SCHULE === '0') f.SCHULE.an = false;   /* SCHULE=0: ohne die Schulregeln vom 26.12. */
  if (f.FIGUR5 && process.env.FIGUR5 === '0') f.FIGUR5.an = false;   /* FIGUR5=0: ohne „gleiche Tonfolge, gleicher Fingersatz“ (Runde 4) */
  f.FS22.on = true; f.FS22.neu = !process.env.ALT;
  return { F24: f.F24, fp: f.FP, fs: f.FS22, rechne(N, hand) {
    const ev = []; N = N.map(n => Object.assign({}, n, { hf: 0 })).sort((a, b) => a.s - b.s || a.p - b.p);
    N.forEach(n => { const e = ev[ev.length - 1]; if (e && n.s - e.s < 0.06) e.n.push(n); else ev.push({ s: n.s, n: [n] }); });
    f.fingerDP(ev, hand === 'R' ? 1 : -1); return N;
  } };
};
