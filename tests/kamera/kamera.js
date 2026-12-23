// Misst die Kamerafahrt der Spielansicht: node tests/kamera/kamera.js [Stücke 0,1,x] [von-bis] [Stand] [Adresszusatz] [Breite x Höhe]
// Braucht den Dienst der Werkbank (einmal tests/werkbank/bild.js aufrufen). Je Stück eine Zeile live gegen neu.
//   Tasten    kleinste und größte Zahl weißer Tasten im Bild (Hand wird entsprechend größer und kleiner)
//   Zoom      schnellste Größenänderung in Prozent je Sekunde      Fahrt  schnellste Seitenbewegung in Tasten je Sekunde
//   Ruck      größte Änderung der Fahrt von Bild zu Bild (Tasten je Sekunde)
//   Linie     wie weit die Trefferlinie insgesamt wandert (Punkte) und wie schnell höchstens (Punkte je Sekunde)
//   Kuppe     Anteil der Bilder mit einer Fingerkuppe außerhalb    Hand   dasselbe mit 1 Taste Rand für den Handrücken
//   Note      Anteil der Bilder, in denen eine schon sichtbare Note (nächste 2,2 Sekunden) nicht ganz im Bild liegt
const [stuecke = '0,1', zeit = '0-30', gegen = 'origin/main', url = '?neu23=1', groesse = '384x782'] = process.argv.slice(2);
const [von, bis] = zeit.split('-').map(Number), [b, h] = groesse.split('x').map(Number), PORT = +process.env.WB_PORT || 20000 + parseInt(require('crypto').createHash('sha256').update(require('path').resolve(__dirname, '../..')).digest('hex').slice(0, 6), 16) % 20000;
const WL = []; for (let p = 0, w = 0; p < 128; p++) { const s = [1, 3, 6, 8, 10].includes(p % 12); WL[p] = p < 21 ? 0 : s ? w - 0.29 : w; if (p >= 21 && !s) w++; }
const hol = async (stand, stueck) => {
  const o = { thema: 'glut', b, h, dpr: 1, stueck: stueck === 'x' ? 'x' : +stueck, zeit: [0], set: {}, speicher: {}, url, js: '', mess: { von, bis, bps: 60 } };
  const r = await (await fetch(`http://127.0.0.1:${PORT}/bild`, { method: 'POST', body: JSON.stringify({ stand, o }) })).json();
  if (r.kaputt || r.fehler.length) console.log('FEHLER', stand, stueck, r.fehler[0]);
  return r.spitzen;
};
const wert = (m) => {
  const B = m.bilder, w = B.map((q) => b / q.kw); const Y = B.map((q) => q.oben); let yv = 0, zoom = 0, fahrt = 0, ruck = 0, kuppe = 0, hand = 0, note = 0, fehlt = 0, v0 = null;
  B.forEach((q, i) => {
    if (i) yv = Math.max(yv, Math.abs(Y[i] - Y[i - 1]) * 60);
    if (i) { zoom = Math.max(zoom, Math.abs(w[i] / w[i - 1] - 1) * 6000); const v = (q.s + w[i] / 2 - B[i - 1].s - w[i - 1] / 2) * 60; fahrt = Math.max(fahrt, Math.abs(v)); if (v0 !== null) ruck = Math.max(ruck, Math.abs(v - v0)); v0 = v; }
    const x = [...(q.L || []), ...(q.R || [])].map((p) => p[0]); if (!q.L || !q.R) fehlt++;
    if (x.some((p) => p < 0 || p > b)) kuppe++; if (x.some((p) => p < q.kw || p > b - q.kw)) hand++;
    if (m.noten.some((n) => n.s > q.t && n.s < q.t + 2.2 && (WL[n.p] < q.s - 0.05 || WL[n.p] + ([1, 3, 6, 8, 10].includes(n.p % 12) ? 0.58 : 1) > q.s + w[i] + 0.05))) note++;
  });
  const p = (x) => (100 * x / B.length).toFixed(0).padStart(4) + ' %', z = (x, n = 1) => x.toFixed(n).padStart(6);
  return `Tasten ${z(Math.min(...w))} bis ${z(Math.max(...w))}  Zoom ${z(zoom)}  Fahrt ${z(fahrt)}  Ruck ${z(ruck, 2)}  Linie ${z(Math.max(...Y) - Math.min(...Y), 0)} /${z(yv, 0)}  Kuppe${p(kuppe)}  Hand${p(hand)}  Note${p(note)}  ohne Hand${p(fehlt)}`;
};
(async () => {
  for (const s of stuecke.split(',')) { const [a, n] = await Promise.all([hol(gegen, s), hol('arbeit', s)]); console.log(`Stück ${s}\n  live ${a ? wert(a) : '?'}\n  neu  ${n ? wert(n) : '?'}`); }
})();
