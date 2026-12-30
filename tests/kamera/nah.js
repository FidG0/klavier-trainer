// Nahe Bildführung (Schalter nah30, ktnah.js, 30.12.2026): misst alt gegen neu im selben Arbeitsstand.
//   node tests/kamera/nah.js [Stücke] [von-bis] [Breite x Höhe]     Vorgabe 0,entchen,entertainer 0-60 384x782
//   Hinter dem Stück: :L oder :R = eine Hand üben, :clip = wie im Hochformat-Video von „von“ bis „bis“ (dort dürfen Noten der zweiten Hand vor ihrem Einsatz fehlen)
// Tasten: sichtbare weiße Tasten im Mittel und mindestens. Hand: Breite in Prozent der Bühne (5,1 Tasten, am Bild gemessen). Zoom, Schwenk: Fahrten je Minute.
// Ruck: größte Änderung der Fahrt von Bild zu Bild (Tasten je Sekunde). Halb: Bilder, in denen eine Hand vom Rand angeschnitten ist (Handmitte zwischen 2,4 Tasten innen und außen)
// Rot, wenn neu eine Note abschneidet, im Mittel mehr als eine halbe Taste mehr zeigt als alt (eine Hand: 1,5, der alte Weg ging dort bis 14 Tasten heran und pumpte), ruckt oder mehr als 6 mal je Minute zoomt (zwei Fahrten sind immer erlaubt). Vorweg Selbstprüfung ohne Browser.
const path = require('path'), { spawnSync } = require('child_process'), R = path.resolve(__dirname, '../..'); require(R + '/ktnah.js');
const [welche = '0,entchen,entertainer', zeit = '0-60', groesse = '384x782'] = process.argv.slice(2), [von, bis] = zeit.split('-').map(Number), [b, h] = groesse.split('x').map(Number);
const PORT = +process.env.WB_PORT || 20000 + parseInt(require('crypto').createHash('sha256').update(R).digest('hex').slice(0, 6), 16) % 20000;
const SW = (p) => [1, 3, 6, 8, 10].includes(p % 12), WL = []; for (let p = 0, w = 0; p < 128; p++) { WL[p] = p < 21 ? 0 : SW(p) ? w - 0.29 : w; if (p >= 21 && !SW(p)) w++; }
let rot = 0; const zeile = (ok, t) => { console.log((ok ? 'gut  ' : 'ROT  ') + t); if (!ok) rot++; };
/* Selbstprüfung: rechte Hand allein, links setzt bei 20 s ein. Nah, einmal zurück, nie eine sichtbare Note außerhalb; eine zu enge Bahn muss auffallen */
function selbst() {
  const N = []; for (let t = 0; t < 40; t += 0.5) N.push({ s: t, e: t + 0.4, h: 'R', u0: 28 + (t * 2) % 5, u1: 29 + (t * 2) % 5 }); for (let t = 20; t < 40; t++) N.push({ s: t, e: t + 0.9, h: 'L', u0: 12, u1: 13 });
  const P = KTNah.plan({ noten: N, hand: { L: () => 12, R: () => 30 }, fall: 2.2, tw: 52 }), weg = (eng) => { let n = 0; for (let k = 0; k < P.n; k++) { const t = P.t0 + k * 0.1; N.forEach((m) => { if (m.s < t + 2.2 && m.e > t && (m.u0 < P.s[k] + eng || m.u1 > P.s[k] + P.w[k] - eng)) n++; }); } return n; };
  const an = (t) => P.w[Math.round((t - P.t0) / 0.1)]; let f = 0, auf = false; for (let k = 1; k < P.n; k++) { const x = Math.abs(P.w[k] - P.w[k - 1]) > 0.02; if (x && !auf) f++; auf = x; }
  zeile(weg(0) === 0 && an(8) < 16 && an(30) > 21 && f === 1, `Selbstprüfung: ${an(8).toFixed(1)} Tasten allein, ${an(30).toFixed(1)} zu zweit, ${f} Fahrt, ${weg(0)} Noten abgeschnitten`); zeile(weg(3) > 0, 'Selbstprüfung: eine 3 Tasten engere Bahn fällt auf');
}
const hol = async (stueck, art, nah) => {
  const js = art === 'L' || art === 'R' ? `KTCore.setFocus('${art}')` : art === 'clip' ? `KTCore.S.clipCam={a:${von},halt:${bis}}` : '', o = { thema: 'glut', b, h, dpr: 1, stueck: /^\d+$/.test(stueck) ? +stueck : stueck, zeit: [0], set: {}, speicher: {}, url: '?nah30=' + nah, js: (nah && process.env.NAH_N ? `Object.assign(KTNah.N, ${process.env.NAH_N});KTCore.S.notes=KTCore.S.notes.slice();` : '') + js, mess: { von, bis, bps: 60 } };
  const r = await (await fetch(`http://127.0.0.1:${PORT}/bild`, { method: 'POST', body: JSON.stringify({ stand: 'arbeit', o }) })).json(); if (r.kaputt || r.fehler.length) { console.log('FEHLER', r.fehler[0]); return null; } return r.spitzen;
};
function wert(m, art) {
  const B = m.bilder, w = B.map((q) => b / q.kw), c = B.map((q, i) => q.s + w[i] / 2), min = (bis - von) / 60; let note = 0, halb = 0, ruck = 0, zoom = 0, schw = 0, z0 = -99, s0 = -99, weit = 0, kuppe = 0;
  B.forEach((q, i) => {
    if (m.noten.some((n) => (!/^[LR]$/.test(art) || n.h === art) && n.s < q.t + m.fall * 0.9 && n.e > q.t && (WL[n.p] < q.s - 0.05 || WL[n.p] + (SW(n.p) ? 0.58 : 1) > q.s + w[i] + 0.05))) note++;
    ['L', 'R'].forEach((k) => { const T = q[k]; if (!T) return; const x = T.map((p) => p[0]), a = (Math.min(...x) + Math.max(...x)) / 2 / q.kw; if (Math.min(Math.abs(a), Math.abs(a - w[i])) < 2.3) halb++; if (Math.max(...x) > 0 && Math.min(...x) < b && x.some((p) => p < 0 || p > b)) kuppe++; });
    if (i > 5) { const vz = Math.abs(w[i] - w[i - 6]) * 10, vs = Math.abs(c[i] - c[i - 6]) * 10; if (vz > 0.4) { if (i - z0 > 30) zoom++; z0 = i; } else if (vs > 0.8) { if (i - s0 > 30) schw++; s0 = i; } }
    if (i > 1) ruck = Math.max(ruck, Math.abs(c[i] - 2 * c[i - 1] + c[i - 2]) * 60, Math.abs(w[i] - 2 * w[i - 1] + w[i - 2]) * 60);
    weit = Math.max(weit, w[i]);
  });
  const g = w.reduce((a, x) => a + x, 0) / w.length, p = (x) => (100 * x / B.length).toFixed(1) + ' %';
  return { g, note, ruck, zoom: zoom / min, t: `Tasten Mittel ${g.toFixed(1)}, ${Math.min(...w).toFixed(1)} bis ${weit.toFixed(1)}  Hand Mittel ${(w.reduce((a, x) => a + 510 / x, 0) / w.length).toFixed(0)} %, am Anfang ${(510 / w[0]).toFixed(0)} %  je Minute Zoom ${(zoom / min).toFixed(1)} Schwenk ${(schw / min).toFixed(1)}  Ruck ${ruck.toFixed(2)}  Noten abgeschnitten ${p(note)}  Hand halb ${p(halb)}  Kuppe halb ${p(kuppe)}  Linie ${(B[0].oben / 1).toFixed(0)}` };
}
(async () => {
  selbst(); spawnSync(process.execPath, [path.join(R, 'tests/werkbank/bild.js'), '--stueck', '0', '--zeit', '1', '--aus', path.join(require('os').tmpdir(), 'kamera-nah-start')], { stdio: 'ignore' });
  for (const x of welche.split(',')) {
    const [s, art = ''] = x.split(':'), [a, n] = await Promise.all([hol(s, art, 0), hol(s, art, 1)]); if (!a || !n) { rot++; continue; } const wa = wert(a, art), wn = wert(n, art);
    console.log(`${x}\n     alt ${wa.t}\n     neu ${wn.t}`); zeile((art === 'clip' || !wn.note) && wn.g < wa.g + (/^[LR]$/.test(art) ? 1.5 : 0.5) && wn.ruck < (art === 'clip' ? 0.5 : 0.3) && (wn.zoom <= 6 || wn.zoom * (bis - von) < 121), x);
  }
  console.log(rot ? rot + ' ROT' : 'alles gut'); process.exitCode = rot ? 1 : 0;
})();
