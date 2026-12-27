// Prüfung „Deutsch unverändert“: derselbe Rundgang ohne ?sprache, einmal mit der Sprachschicht und einmal mit leerer ktsprache.js.
// Verglichen wird an jedem Halt jeder sichtbare Text samt aria-label, title und placeholder. Rot nur bei echten Unterschieden:
//   1. Jeder Halt wartet auf einen ruhigen Zustand (zweimal hintereinander gleicher Text).
//   2. Laufende Zähler und Zeitangaben werden vor dem Vergleich herausgenommen (siehe norm).
//   3. Weicht ein Halt ab, wird seine Sitzung einmal wiederholt (mit und ohne Schicht). Rot bleibt, was auch dann abweicht.
//   node tests/sprache/deutsch.js [App-Ordner] [--sitzungen mikro,kabel,…]
const path = require('path'), lauf = require('./rundgang');
const arg = process.argv.slice(2), si = arg.indexOf('--sitzungen'), SITZ = si < 0 ? null : arg.splice(si, 2)[1].split(',');
const APP = path.resolve(arg[0] || path.join(__dirname, '..', '..'));
const TEXTE = () => {
  const o = [], da = e => { for (; e && e.nodeType === 1; e = e.parentElement) { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden') return false; } return true; };
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) { const t = n.data.replace(/\s+/g, ' ').trim(); if (t && !/^(SCRIPT|STYLE)$/.test(n.parentElement.tagName) && da(n.parentElement)) o.push(t); }
  document.querySelectorAll('[aria-label],[title],[placeholder]').forEach(e => { if (e.id !== 'favbtn' && da(e)) ['aria-label', 'title', 'placeholder'].forEach(a => { const t = e.getAttribute(a); if (t) o.push(a + ': ' + t); }); });   /* #favbtn ist mal schon, mal noch nicht versteckt, mit und ohne Schicht */
  o.push('Seitentitel: ' + document.title, 'lang: ' + document.documentElement.lang);
  return o;
};
/* Zahlen und Zeiten hängen am Takt des Rechners: Ziffern werden 0, reine Zähler („0“, „0:00“, „0 %“) fallen weg, ebenso Punkte am Ende (laufende „…“) */
const norm = liste => liste.map(t => t.replace(/\d+([.,:]\d+)*/g, '0').replace(/[\s.…]+$/, '')).filter(t => t && !/^[0\s%.,:\/×x+\-–]*$/.test(t)).sort();
async function ruhig(pg) {
  let a = norm(await pg.evaluate(TEXTE));
  for (let i = 0; i < 12; i++) { await pg.waitForTimeout(250); const b = norm(await pg.evaluate(TEXTE)); if (b.join('\n') === a.join('\n')) return b; a = b; }
  return a;
}
async function einmal(ohneSchicht, sitzungen) {
  const halte = new Map();
  const r = await lauf({ app: APP, sprache: 'de', ohneSchicht, sitzungen, halt: async (n, pg) => { halte.set(n, await ruhig(pg)); }, log: s => console.log(s) });
  return { halte, fehler: r.fehler };
}
const weg = (a, b) => { const z = new Map(); b.forEach(x => z.set(x, (z.get(x) || 0) + 1)); return a.filter(x => { if (z.get(x)) { z.set(x, z.get(x) - 1); return false; } return true; }); };
/* Unterschiede je Halt: nur die Halte mit Abweichung */
function vergleich(mit, ohne) {
  const u = new Map();
  for (const n of new Set([...mit.halte.keys(), ...ohne.halte.keys()])) {
    const a = mit.halte.get(n), b = ohne.halte.get(n);
    if (!a || !b) { u.set(n, { x: a ? [] : ['(Halt fehlt)'], y: b ? [] : ['(Halt fehlt)'] }); continue; }
    const x = weg(a, b), y = weg(b, a); if (x.length || y.length) u.set(n, { x, y });
  }
  return u;
}
(async () => {
  const mit = await einmal(false, SITZ), ohne = await einmal(true, SITZ);
  let u = vergleich(mit, ohne);
  const texte = [...mit.halte.values()].reduce((s, a) => s + a.length, 0);
  let fehler = [...mit.fehler.map(f => 'mit Schicht: ' + f), ...ohne.fehler.map(f => 'ohne Schicht: ' + f)];
  const nochmal = [...new Set([...u.keys(), ...fehler.map(f => f.split(': ')[1].split('/')[0])].map(n => n.split('_')[0]))];
  if (nochmal.length) {
    console.log('Erster Durchgang: ' + u.size + ' Halte weichen ab, ' + fehler.length + ' Schritte mit Fehler. Wiederhole: ' + nochmal.join(', '));
    u.forEach((d, n) => console.log('  (1) ' + n + ' mit: ' + JSON.stringify(d.x.slice(0, 3)) + ' ohne: ' + JSON.stringify(d.y.slice(0, 3))));
    fehler.forEach(f => console.log('  (1) ! ' + f));
    const m2 = await einmal(false, nochmal), o2 = await einmal(true, nochmal), u2 = vergleich(m2, o2);
    u = new Map([...u].filter(([n]) => u2.has(n)).map(([n]) => [n, u2.get(n)]));
    fehler = [...m2.fehler.map(f => 'mit Schicht: ' + f), ...o2.fehler.map(f => 'ohne Schicht: ' + f)];
  }
  u.forEach((d, n) => console.log(n + '\n  nur mit Schicht: ' + JSON.stringify(d.x.slice(0, 6)) + '\n  nur ohne Schicht: ' + JSON.stringify(d.y.slice(0, 6))));
  console.log('Schritte mit Fehler: ' + fehler.length); fehler.forEach(f => console.log('  ! ' + f));
  console.log('Halte: ' + mit.halte.size + ' / ' + ohne.halte.size + ', verglichene Texte: ' + texte + ', Halte mit Unterschied: ' + u.size);
  process.exitCode = u.size || fehler.length ? 1 : 0;
})();
