// Abgeschnittene Noten: Zählt je Stück jede Note, die schon zu sehen ist (fällt gerade oder klingt), aber nicht ganz im gezeigten Tastenbereich liegt
// (in der geteilten Ansicht: in keiner der beiden Hälften). Anlass: Marvin 27.12. „Kamera … abgeschnitten (also die noten)“.
//   node tests/kamera/noten.js [Stücke] [von-bis] [Stand links oder -] [Adresszusatz] [Breite x Höhe]
//   Stücke: alle (Vorgabe: Für Elise und jedes Stück der Sammlung), oder Kennungen mit Komma (0 = Für Elise, revolution, maple-leaf, …)
//   KAM_HAND=L oder R: „eine Hand üben“ (stellt die Hand in der App ein und zählt nur ihre Noten)
//   Stand links: Vergleich, Vorgabe origin/main (das ist live). Mit - nur der Arbeitsstand, das geht doppelt so schnell.
// Endet mit Fehler, wenn im Arbeitsstand bei einem Stück in mehr als 1 % der Bilder eine Note abgeschnitten ist. Startet den Dienst der Werkbank selbst.
// Was bleibt (27.12.): Bei „eine Hand üben“ kann eine einzelne Note für rund eine Zehntelsekunde am oberen Rand angeschnitten sein, weil die Kamera weich
// aufzieht (Arabesque links 0,3 % der Bilder, live 1,2 %). Mit beiden Händen ist es in der ersten Minute aller Stücke keine einzige Note (live 123).
// Nicht nebenher mit anderen schweren Läufen starten: dann braucht ein Stück statt 11 Sekunden über eine Minute.
const path = require('path'), fs = require('fs'), { spawnSync } = require('child_process'), R = path.resolve(__dirname, '../..');
const [welche = 'alle', zeit = '0-60', gegen = 'origin/main', url = '', groesse = '384x782'] = process.argv.slice(2), HAND = /^[LR]$/.test(process.env.KAM_HAND || '') ? process.env.KAM_HAND : '';
const [von, bis] = zeit.split('-').map(Number), [b, h] = groesse.split('x').map(Number), PORT = +process.env.WB_PORT || 20000 + parseInt(require('crypto').createHash('sha256').update(R).digest('hex').slice(0, 6), 16) % 20000;
const stuecke = welche === 'alle' ? ['0', ...fs.readdirSync(path.join(R, 'beispiel')).filter((f) => /^s-.*\.json$/.test(f)).map((f) => f.slice(2, -5)).sort()] : welche.split(',');
const SW = (p) => [1, 3, 6, 8, 10].includes(p % 12), WL = []; for (let p = 0, w = 0; p < 128; p++) { WL[p] = p < 21 ? 0 : SW(p) ? w - 0.29 : w; if (p >= 21 && !SW(p)) w++; }
const hol = async (stand, stueck) => {
  const o = { thema: 'glut', b, h, dpr: 1, stueck: /^\d+$/.test(stueck) ? +stueck : stueck, zeit: [0], set: {}, speicher: {}, url, js: HAND ? `KTCore.setFocus('${HAND}')` : '', mess: { von, bis, bps: 20 } };
  const r = await (await fetch(`http://127.0.0.1:${PORT}/bild`, { method: 'POST', body: JSON.stringify({ stand, o }) })).json();
  if (r.kaputt || (r.fehler && r.fehler.length)) { console.log('FEHLER', stand, stueck, r.fehler && r.fehler[0]); return null; }
  return r.spitzen;
};
const wert = (m) => {
  if (!m) return null;
  const B = m.bilder, fall = m.fall || 2.2, weg = new Set(), sicht = new Set(); let bilder = 0, teil = 0, wmin = 99, wmax = 0, schlimm = null, anz = 0;
  B.forEach((q) => {
    const w = b / q.kw; wmin = Math.min(wmin, w); wmax = Math.max(wmax, w); if (q.teil) teil++;
    const drin = (u0, u1) => q.teil ? (u0 >= q.teil[0] - 0.05 && u1 <= q.teil[0] + q.teil[1] + 0.05) || (u0 >= q.teil[2] - 0.05 && u1 <= q.teil[2] + q.teil[3] + 0.05) : u0 >= q.s - 0.05 && u1 <= q.s + w + 0.05;
    let n = 0;
    m.noten.forEach((x, i) => { if (HAND && x.h && x.h !== HAND) return; if (x.s > q.t + fall * 0.9 || (x.e == null ? x.s + 0.3 : x.e) < q.t) return; sicht.add(i); const u0 = WL[x.p], u1 = u0 + (SW(x.p) ? 0.58 : 1); if (!drin(u0, u1)) { weg.add(i); n++; } });
    if (n) { bilder++; if (n > anz) { anz = n; schlimm = q.t; } }
  });
  const p = (x, n) => (100 * x / Math.max(1, n)).toFixed(1).padStart(5) + ' %';
  return { weg: weg.size, sicht: sicht.size, anteil: bilder / Math.max(1, B.length), text: `Tasten ${wmin.toFixed(1).padStart(5)} bis ${wmax.toFixed(1).padStart(5)}  geteilt ${p(teil, B.length)}  Bilder mit abgeschnittener Note ${p(bilder, B.length)}  Noten abgeschnitten ${String(weg.size).padStart(4)} von ${String(sicht.size).padStart(4)}${schlimm != null ? '  schlimmste Stelle ' + schlimm.toFixed(1) + ' s (' + anz + ')' : ''}` };
};
(async () => {
  spawnSync(process.execPath, [path.join(R, 'tests/werkbank/bild.js'), '--stueck', '0', '--zeit', '1', '--aus', path.join(require('os').tmpdir(), 'kamera-noten-start')], { stdio: 'ignore' });   // startet den Dienst, wenn er nicht läuft
  let rot = 0, sa = 0, sn = 0, ss = 0, kaputt = 0;
  for (const s of stuecke) {
    const [a, n] = await Promise.all([gegen === '-' ? null : hol(gegen, s), hol('arbeit', s)]), wa = wert(a), wn = wert(n);
    if (!wn) kaputt++; else { sn += wn.weg; ss += wn.sicht; if (wn.anteil > 0.01) rot++; } if (wa) sa += wa.weg;
    console.log(`${s}${HAND ? ' (nur ' + (HAND === 'L' ? 'linke' : 'rechte') + ' Hand)' : ''}\n` + (gegen === '-' ? '' : `  ${gegen.padEnd(11)} ${wa ? wa.text : '?'}\n`) + `  arbeit      ${wn ? wn.text : '?'}`);
  }
  console.log(`\n${stuecke.length} Stücke, ${von} bis ${bis} s${HAND ? ', nur ' + (HAND === 'L' ? 'linke' : 'rechte') + ' Hand' : ''}: abgeschnittene Noten ${gegen === '-' ? '' : gegen + ' ' + sa + ', '}arbeit ${sn} von ${ss}. ${rot || kaputt ? 'ROT: ' + rot + ' Stücke mit abgeschnittener Note in mehr als 1 % der Bilder' + (kaputt ? ', ' + kaputt + ' nicht messbar' : '') : 'gut'}`);
  process.exitCode = rot || kaputt ? 1 : 0;
})();
