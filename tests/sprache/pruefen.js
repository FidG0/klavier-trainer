// Prüfung Englisch: derselbe Rundgang wie ernte.js, aber mit ?sprache=en. Rot, wenn die Sprachschicht einen Text mit Buchstaben
// nicht übersetzen konnte (sie zählt selbst mit, Eigennamen und Stücktitel stehen im Wörterbuch unter eigen) oder wenn ein Knopftext
// aus seinem Knopf ragt. Geprüft bei 384 x 782 und 320 x 568.
//   node tests/sprache/pruefen.js [App-Ordner] [--bilder ordner] [--nur 384] [--kurz] [--sitzungen mikro,kabel,…]
const fs = require('fs'), path = require('path');
const arg = process.argv.slice(2), opt = n => { const i = arg.indexOf(n); if (i < 0) return null; const v = arg[i + 1]; arg.splice(i, 2); return v; };
const bilder = opt('--bilder'), nur = opt('--nur'), sitz = opt('--sitzungen'), kurz = arg.includes('--kurz');
const APP = path.resolve(arg.find(a => !a.startsWith('--')) || path.join(__dirname, '..', '..'));
const lauf = require('./rundgang');
/* Namen, die nur dieser Rundgang erzeugt (Testdatei, Testgerät) */
const TESTNAMEN = ['Mein Testlied', 'kaputt', 'brief', 'Testpiano', 'Testpiano MIDI 1', 'Beethoven: Für Elise (WoO 59)', 'Beethoven · WoO 59'];

/* Überlauf: Text ragt aus seinem Knopf (oder Reiter, Auswahlfeld), oder der Knopf ragt aus dem Bild */
const UEBERLAUF = () => {
  const o = [], vw = innerWidth, vh = innerHeight;
  const sichtbar = e => { const r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2 || r.bottom <= 0 || r.top >= vh || r.right <= 0 || r.left >= vw) return false; const s = getComputedStyle(e); if (s.visibility === 'hidden' || s.display === 'none' || +s.opacity < 0.05) return false; const x = Math.min(vw - 1, Math.max(0, r.left + r.width / 2)), y = Math.min(vh - 1, Math.max(0, r.top + r.height / 2)), t = document.elementFromPoint(x, y); return !!t && (t === e || e.contains(t) || t.contains(e)); };
  const name = e => (e.id ? '#' + e.id : e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/)[0] : '')) + ' „' + (e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40) + '“';
  document.querySelectorAll('button,[role=button],[role=tab],[role=radio],a.key,.chip,select,.snav,label.key').forEach(e => {
    if (!sichtbar(e) || !(e.textContent || '').trim()) return;
    const r = e.getBoundingClientRect(), s = getComputedStyle(e);
    if (e.tagName === 'SELECT') { if (e.scrollWidth > e.clientWidth + 2) o.push('Auswahl zu schmal ' + name(e)); return; }
    /* Text selbst messen: jede Textzeile muss im Knopf liegen */
    const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let n, raus = 0;
    while ((n = w.nextNode())) { if (!n.data.trim() || n.parentElement.closest('.atag')) continue;   /* das Spar-Schild sitzt mit Absicht auf der Kante */
      const p = n.parentElement, ps = getComputedStyle(p); if (ps.display === 'none' || ps.visibility === 'hidden') continue; const rg = document.createRange(); rg.selectNodeContents(n); for (const q of rg.getClientRects()) { if (q.width < 1) continue; if (q.left < r.left - 1.5 || q.right > r.right + 1.5 || q.top < r.top - 2.5 || q.bottom > r.bottom + 2.5) raus = Math.max(raus, r.left - q.left, q.right - r.right, r.top - q.top, q.bottom - r.bottom); } }
    const gekappt = (s.overflow !== 'visible' || s.overflowX !== 'visible') && e.scrollWidth > e.clientWidth + 2 && s.textOverflow !== 'ellipsis' && !e.matches('.bsp');   /* die Beispielkarte beschneidet ihr Bild, ihre Texte misst die Schleife oben */
    if (raus > 1.5) o.push('Text ragt ' + Math.round(raus) + ' px aus ' + name(e));
    else if (gekappt) o.push('Text abgeschnitten in ' + name(e));
    if ((r.right > vw + 1.5 || r.left < -1.5) && !e.closest('#lchips,.hscroll,[style*="overflow"]') && !/auto|scroll/.test(getComputedStyle(e.parentElement).overflowX)) o.push('Knopf ragt aus dem Bild ' + name(e));
  });
  if (document.documentElement.scrollWidth > vw + 1) o.push('Seite breiter als das Bild: ' + document.documentElement.scrollWidth);
  return o;
};

(async () => {
  let rot = 0; const groessen = [[384, 782], [320, 568]].filter(g => !nur || String(g[0]) === nur);
  for (const [B, H] of groessen) {
    const funde = new Map();
    if (bilder) fs.mkdirSync(bilder, { recursive: true });
    const r = await lauf({ app: APP, sprache: 'en', breite: B, hoehe: H, ohneQuer: B !== 384, sitzungen: sitz ? sitz.split(',') : null, nur: kurz ? 'lektion' : null, log: s => console.log(s),
      halt: async (n, pg) => {
        await pg.evaluate(t => { if (window.KTSprache && KTSprache.eigen) KTSprache.eigen(t); }, TESTNAMEN);
        const u = await pg.evaluate(UEBERLAUF); u.forEach(x => { if (!funde.has(x)) funde.set(x, n); });
        if (bilder && B === 384) await pg.screenshot({ path: path.join(bilder, n + '.png') });
      } });
    const offen = r.offen.filter(x => !TESTNAMEN.includes(x.text) && !/^Altes Stück \d+$/.test(x.text));   /* erfundene Titel der vollen Liste */
    console.log('\n== ' + B + ' x ' + H + ': ' + r.stopps.length + ' Halte ==');
    if (r.fehler.length) { console.log('Schritte mit Fehler: ' + r.fehler.length); r.fehler.forEach(f => console.log('  ! ' + f)); }
    console.log('Nicht übersetzt: ' + offen.length); offen.forEach(x => console.log('  ' + JSON.stringify(x.text) + '   [' + x.halt + ', ' + x.wo + ']'));
    console.log('Überlauf: ' + funde.size); funde.forEach((wo, x) => console.log('  ' + x + '   [' + wo + ']'));
    rot += offen.length + funde.size + r.fehler.length;
  }
  console.log(rot ? '\nROT: ' + rot + ' Funde' : '\nalles grün');
  process.exitCode = rot ? 1 : 0;
})();
