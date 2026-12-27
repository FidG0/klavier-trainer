/* Grundsatz zum Untersetzen (26.12.): Wo eine Hand in einem Stück keinen erkannten Unter- oder Übersatz hat (keine Berührung mit c.ub),
   sind Bahn und Haltung Punkt für Punkt gleich wie ohne Untersetzen (HP.unter 0). Der Daumen bekommt seinen größeren Spielraum (HP.ymu) nur am Wechsel.
   Ohne Browser: node tests/hand-3d/grundsatz.js [Stück,Stück]
   KT_HAND=<andere kthand3d.js> prüft eine andere Hand, KT_HEUTE=<kthand3d.js eines früheren Standes> vergleicht zusätzlich gegen diesen Stand.
   Ende mit Fehler (Code 1), wenn eine Hand ohne Wechsel abweicht. Hände mit Wechsel werden nur gezählt (dort soll es anders sein).
   27.12. Kamera: camPlan in app.js rechnet Breite und Mitte des Bildes aus der Bahn der Hand. Sie bekommt bei einer Hand mit Wechsel die Bahn ohne Gleiten (P.K).
   Geprüft wird je Hand, dass diese Bahn (Anfang, Länge, jeder Stützpunkt) dieselbe ist wie mit HP.unter 0. Dann sind Breite und Mitte der Kamera zwangsläufig gleich.
   27.12. (Runde 7) Alte Kamera: An sehr weiten Stellen zeichnet autoView und rechnet die Fingerkuppen ein. Sie verschiebt jede Kuppe dorthin, wo sie in der Planung ohne Wechsel (P.K) stünde.
   Geprüft wird je Hand mit Wechsel, dass P.K ganz die Planung mit HP.unter 0 ist (jede Bahn, jeder Stützpunkt, dazu die Haltung, aus der die Kuppen kommen): Zeile „Kuppen für autoView“.
   27.12. Weiter Griff (HP.weit): er dreht die Hand im Oktavgriff mit Absicht anders als früher. Der Vergleich mit KT_HEUTE läuft deshalb mit HP.weit 0, die Zeile am Ende nennt, wie weit der weite Griff die Bahn verschiebt. */
const fs = require('fs'), path = require('path'), vm = require('vm'), R = path.join(__dirname, '../..');
function lade(p) { const c = { console, Math, Float64Array, Float32Array, Uint8Array, Uint16Array, Uint32Array, Int16Array, Int32Array, Array, Object, JSON }; c.window = c; c.globalThis = c; vm.createContext(c); vm.runInContext(fs.readFileSync(p, 'utf8'), c); return c.KTHand3d; }
const W = lade(process.env.KT_HAND ? path.resolve(process.env.KT_HAND) : R + '/kthand3d.js'), ALT = process.env.KT_HEUTE ? lade(path.resolve(process.env.KT_HEUTE)) : null;
const nur = process.argv[2] || 'minutenwalzer,revolution,fantaisie,arabesque-1,entertainer,brindisi,tuerkischer-marsch';
const K = require(R + '/tests/fingersatz/kern.js')(), S = [1, 3, 6, 8, 10], bl = p => S.includes(p % 12), wl = []; let w0 = 0; for (let p = 0; p < 128; p++) { wl[p] = bl(p) ? w0 - .29 : w0; if (!bl(p)) w0++; } const kU = p => wl[p] + (bl(p) ? 0 : .5);
const FELD = ['X', 'Y', 'O', 'R', 'dip', 'ten', 'rol'];
function abstand(A, P, B, Q, bis) {   /* größte Abweichung zweier Bahnen (alle Stützpunkte) samt Haltung (8 Bilder je Sekunde, mehr macht die Prüfung nur langsam) */
  let m = 0; for (const k of FELD) if (P[k] && Q[k]) { if (P[k].length !== Q[k].length) return Infinity; for (let i = 0; i < P[k].length; i++) m = Math.max(m, Math.abs(P[k][i] - Q[k][i])); }
  for (let t = 0; t < bis; t += 1 / 8) { const i = { t, w: 0, kw: 1, kt: 0, kh: 7.6, SX: u => u }, a = A.hand(P, i), b = B.hand(Q, { ...i }); m = Math.max(m, Math.abs(a.x - b.x), Math.abs(a.y - b.y), Math.abs(a.rot - b.rot)); for (let f = 0; f < 5; f++) m = Math.max(m, Math.abs(a.P[f].yaw - b.P[f].yaw), Math.abs(a.P[f].c - b.P[f].c), Math.abs(a.P[f].up - b.P[f].up)); }
  return m; }
let rot = 0, ohne = 0, mit = 0, rotK = 0, dwMax = 0, mitV = 0;
for (const id of nur.split(',')) { const datei = [R + '/beispiel/s-' + id + '.json', R + '/beispiel/' + id + '.json', R + '/tests/hand-weich/' + id + '.json'].find(f => fs.existsSync(f)); if (!datei) { console.log(id.padEnd(20), 'Stück nicht gefunden'); rot++; continue; }
  const n = JSON.parse(fs.readFileSync(datei)).n.filter(q => q[0] < 30); let mid = 0; n.forEach(q => mid += kU(q[2]) / n.length);
  for (const h of [0, 1]) { const N = K.rechne(n.filter(q => q[3] === h).map(q => ({ s: q[0], e: q[1], p: q[2] })), h ? 'R' : 'L').filter(q => q.hf).map(q => ({ s: q.s, e: q.e, u: kU(q.p), bl: bl(q.p), f: q.hf - 1 })); if (N.length < 2) continue;
    const neu = () => N.map(x => ({ ...x })), sd = h ? 1 : -1, unter = W.HP.unter, P = W.plan(neu(), sd, mid, 7.6); let ub = 0; P.F.forEach(L => L.forEach(c => { if (c.ub === 1 || c.ub === 3) ub++; }));
    W.HP.unter = 0; const Q = W.plan(neu(), sd, mid, 7.6); W.HP.unter = unter; const ALTP = ALT ? ALT.plan(neu(), sd, mid, 7.6) : null, d = abstand(W, P, W, Q, 30);
    const kamB = (KP, B) => { if (!B || KP.t0 !== B.t0 || KP.n !== B.n || KP.h !== B.h || KP.X.length !== B.X.length) return Infinity; let m = 0; for (let i = 0; i < B.X.length; i++) m = Math.max(m, Math.abs(KP.X[i] - B.X[i])); return m; };
    /* gegen den früheren Stand ohne den weiten Griff (HP.weit 0): der dreht die Hand seit 27.12. mit Absicht anders und verschiebt damit auch ihre Bahn */
    let d2 = null, dkA = 0, dw = 0; if (ALT) { const weit = W.HP.weit; let P0 = P; if (weit) { W.HP.weit = 0; P0 = W.plan(neu(), sd, mid, 7.6); for (let i = 0; i < P.X.length; i++) dw = Math.max(dw, Math.abs(P.X[i] - P0.X[i])); } d2 = abstand(W, P0, ALT, ALTP, 30); dkA = kamB(P0.K || P0, ALTP); W.HP.weit = weit; } dwMax = Math.max(dwMax, dw);
    /* autoView: die Kuppen ohne Wechsel kommen aus P.K, das muss die ganze Planung ohne Untersetzen sein (gegen den früheren Stand: seine Planung ohne weiten Griff) */
    let dv = P.K ? (P.K.F ? abstand(W, P.K, W, Q, 30) : Infinity) : 0; if (ALT && P.K && P.K.F) { const weit = W.HP.weit; W.HP.weit = 0; const P1 = weit ? W.plan(neu(), sd, mid, 7.6) : P; W.HP.weit = weit; if (P1.K) dv = Math.max(dv, abstand(W, P1.K, ALT, ALTP, 30)); } if (P.K) mitV++;
    const dk = Math.max(kamB(P.K || P, Q), dkA), gut = (ub > 0 || d === 0 && (d2 === null || d2 === 0)) && dk === 0 && dv === 0; if (ub) mit++; else ohne++; if (!gut) rot++; if (dk !== 0) rotK++;
    console.log(id.padEnd(20), h ? 'rechts' : 'links ', String(N.length).padStart(4), 'Töne,', String(ub).padStart(2), 'Wechsel,', 'gegen ohne Untersetzen:', d === 0 ? 'gleich' : 'Abweichung ' + d.toFixed(4), d2 === null ? '' : ' gegen früheren Stand: ' + (d2 === 0 ? 'gleich' : 'Abweichung ' + d2.toFixed(4)), ' Kamera-Bahn:', dk === 0 ? 'gleich' : 'Abweichung ' + (dk === Infinity ? 'in der Länge' : dk.toFixed(4)), P.K ? ' Kuppen für autoView: ' + (dv === 0 ? 'gleich' : dv === Infinity ? 'P.K ohne Haltung' : 'Abweichung ' + dv.toFixed(4)) : '', gut ? '' : dk !== 0 || dv !== 0 ? '  FEHLER: Kamera merkt den Wechsel' : '  FEHLER: Hand ohne Wechsel weicht ab'); } }
if (ALT && W.HP.weit) console.log(`Der Vergleich mit dem früheren Stand lief ohne den weiten Griff (HP.weit 0). Mit ihm verschiebt sich die Bahn der Hand um höchstens ${dwMax.toFixed(2)} Tasten, die Kamera folgt dieser Bahn.`);
console.log(rot ? `GRUNDSATZ VERLETZT: ${rot} Fehler` : `Grundsatz gilt: ${ohne} Hände ohne Wechsel Punkt für Punkt gleich, ${mit} Hände mit Wechsel (dort soll es anders sein), Kamera-Bahn bei allen ${ohne + mit} Händen gleich wie ohne Untersetzen, Kuppen für die alte Kamera (autoView) bei allen ${mitV} Händen mit eigener Kamera-Planung gleich wie ohne Untersetzen`);
process.exit(rot ? 1 : 0);
