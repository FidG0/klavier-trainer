// Prüfung „Deutsch unverändert“: derselbe Rundgang ohne ?sprache, einmal mit der Sprachschicht und einmal mit leerer ktsprache.js.
// Verglichen wird an jedem Halt jeder sichtbare Text samt aria-label, title und placeholder. Rot bei jedem Unterschied.
//   node tests/sprache/deutsch.js [App-Ordner]
const path = require('path'), lauf = require('./rundgang');
const APP = path.resolve(process.argv[2] || path.join(__dirname, '..', '..'));
const TEXTE = () => {
  const o = [], da = e => { for (; e && e.nodeType === 1; e = e.parentElement) { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden') return false; } return true; };
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) { const t = n.data.replace(/\s+/g, ' ').trim(); if (t && !/^(SCRIPT|STYLE)$/.test(n.parentElement.tagName) && da(n.parentElement)) o.push(t); }
  document.querySelectorAll('[aria-label],[title],[placeholder]').forEach(e => { if (e.id !== 'favbtn' && da(e)) ['aria-label', 'title', 'placeholder'].forEach(a => { const t = e.getAttribute(a); if (t) o.push(a + ': ' + t); }); });
  o.push('Seitentitel: ' + document.title, 'lang: ' + document.documentElement.lang);
  return o.map(t => t.replace(/\d+([.,:]\d+)*/g, '0')).sort();   /* Zahlen hängen am Takt des Rechners; #favbtn (oben ausgenommen) ist mal schon, mal noch nicht versteckt, mit und ohne Schicht */
};
async function einmal(ohneSchicht) {
  const halte = new Map();
  const r = await lauf({ app: APP, sprache: 'de', ohneSchicht, halt: async (n, pg) => { halte.set(n, await pg.evaluate(TEXTE)); }, log: s => console.log(s) });
  return { halte, fehler: r.fehler };
}
const weg = (a, b) => { const z = new Map(); b.forEach(x => z.set(x, (z.get(x) || 0) + 1)); return a.filter(x => { if (z.get(x)) { z.set(x, z.get(x) - 1); return false; } return true; }); };
(async () => {
  const mit = await einmal(false), ohne = await einmal(true);
  let rot = 0, texte = 0;
  for (const n of new Set([...mit.halte.keys(), ...ohne.halte.keys()])) {
    const a = mit.halte.get(n) || [], b = ohne.halte.get(n) || [], x = weg(a, b), y = weg(b, a); texte += a.length;
    if (x.length || y.length) { rot++; console.log(n + '\n  nur mit Schicht: ' + JSON.stringify(x.slice(0, 6)) + '\n  nur ohne Schicht: ' + JSON.stringify(y.slice(0, 6))); }
  }
  console.log('Fehler mit Schicht: ' + mit.fehler.length + ', ohne: ' + ohne.fehler.length); [...mit.fehler, ...ohne.fehler].forEach(f => console.log('  ! ' + f));
  console.log('Halte: ' + mit.halte.size + ' / ' + ohne.halte.size + ', verglichene Texte: ' + texte + ', Halte mit Unterschied: ' + rot);
  process.exitCode = rot ? 1 : 0;
})();
