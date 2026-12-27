/* Beweis der Gleichheit (27.12.2026): Rechnet die Planung der Hand (planG) in zwei Arbeitskopien mit denselben Noten und vergleicht das Ergebnis Punkt für Punkt, Bit für Bit.
   Gedacht für Umbauten, die nur die Rechenzeit ändern dürfen: Lagen, Finger, Zeiten, Bahn der Hand und die Bahn für die Kamera (P.K) müssen dieselben bleiben.
   Ohne Browser:  KT_ALT=<Ordner des Vergleichsstands> node tests/hand-3d/gleich.js [Stück,Stück …] [--schnell]
   Verglichen wird je Stück und Hand, für die räumliche Hand (kthand3d.js) und die gemalte (kthandweich.js, ?hand=alt):
     alles, was planG zurückgibt (hr, t0, n, h, X, Y, O, R, dip, ten, rol, sd, K mit t0, n, h, X, dazu jede Berührung in F mit allen Feldern und dem Zeitpunkt des Loslassens an der Note),
     und die Haltung, die daraus gezeichnet wird (hand(): Ort, Drehung, je Finger Richtung, Beugung, Heben), viermal je Sekunde über die ersten 20 Sekunden. Damit ist auch pin() beim Zeichnen geprüft.
   Die Noten (Fingersatz) kommen für beide Stände aus dieser Arbeitskopie. Ohne Angabe: alle eingebauten Stücke (beispiel/s-*.json und songs.js) und die zwei Übungsstücke. --schnell: nur die ersten 30 Sekunden je Stück.
   Am Ende wird das erste Stück noch einmal gerechnet: Bleibt zwischen zwei Stücken etwas im Speicher hängen, weicht es von seinem ersten Ergebnis ab.
   Ende mit Fehler (Code 1) bei der ersten Abweichung je Hand (genannt wird das Feld), Code 2, wenn KT_ALT fehlt. */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '../..'), ALT = process.env.KT_ALT ? path.resolve(process.env.KT_ALT) : null;
if (!ALT || !fs.existsSync(ALT + '/kthand3d.js')) { console.log('KT_ALT fehlt: Ordner des Vergleichsstands angeben, zum Beispiel KT_ALT=../stand-vorher node tests/hand-3d/gleich.js'); process.exit(2); }
/* jede Datei bekommt ihr eigenes „window“: kthand3d.js setzt sich sonst an die Stelle der gemalten Hand. Kein vm-Kontext, dort wäre jeder Zugriff auf Math langsam */
function lade(ordner) { const eine = (f, name) => { const w = {}; new Function('window', fs.readFileSync(ordner + '/' + f, 'utf8'))(w); return w[name]; }; return [['räumlich', eine('kthand3d.js', 'KTHand3d')], ['gemalt', eine('kthandweich.js', 'KTHandWeich')]]; }
const NEU = lade(R), VOR = lade(ALT), arg = process.argv.slice(2), schnell = arg.includes('--schnell'), nur = arg.filter(a => a[0] !== '-')[0];
const K = require(R + '/tests/fingersatz/kern.js')(), S = [1, 3, 6, 8, 10], bl = p => S.includes(p % 12), wl = []; let w0 = 0; for (let p = 0; p < 128; p++) { wl[p] = bl(p) ? w0 - .29 : w0; if (!bl(p)) w0++; } const kU = p => wl[p] + (bl(p) ? 0 : .5);
/* erster Unterschied zweier Werte (Zahlen Bit für Bit, auch +0 gegen -0), sonst null */
function anders(a, b, pfad) {
  if (typeof a === 'number' || typeof b === 'number') return Object.is(a, b) ? null : pfad + ': ' + a + ' gegen ' + b;
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return a === b ? null : pfad + ': ' + a + ' gegen ' + b;
  if (ArrayBuffer.isView(a) || Array.isArray(a)) { if (a.length !== b.length) return pfad + ': Länge ' + a.length + ' gegen ' + b.length; for (let i = 0; i < a.length; i++) { const d = anders(a[i], b[i], pfad + '[' + i + ']'); if (d) return d; } return null; }
  const ks = Object.keys(a), kb = Object.keys(b); for (const k of kb) if (!ks.includes(k)) ks.push(k);
  for (const k of ks) { const d = anders(a[k], b[k], pfad + '.' + k); if (d) return d; } return null; }
function rechne(W, N, sd, mid) { const M = N.map((x, i) => ({ ...x, o: { i } })), G = W.planG(M, sd, mid, 7.6); let q; do q = G.next(); while (!q.done); return q.value; }
function haltung(W, P) { const L = []; if (!P) return L; for (let t = P.t0 + 1.5; t < P.t0 + 21.5; t += 0.25) { const o = W.hand(P, { t, w: 0, kw: 1, kt: 0, kh: 7.6, SX: u => u }); L.push([o.x, o.y, o.rot, o.k, o.tilt, o.roll, o.P.map(p => [p.yaw, p.c, p.up])]); } return L; }
const L = []; for (const f of fs.readdirSync(R + '/beispiel').sort()) if (/^s-.*\.json$/.test(f)) { const j = JSON.parse(fs.readFileSync(R + '/beispiel/' + f)); if (j.n) L.push([f.slice(2, -5), j.n]); }
{ const w = {}; new Function('window', fs.readFileSync(R + '/songs.js', 'utf8'))(w); (w.KT_SONGS || []).forEach(q => L.push([q.id, q.n.map(r => [r[0], r[1], r[2], r[3] === 'R' ? 1 : 0])])); }   /* die fest eingebauten Lieder */
for (const id of ['lehrer', 'sprung']) { const f = R + '/tests/hand-weich/' + id + '.json'; if (fs.existsSync(f)) L.push([id, JSON.parse(fs.readFileSync(f)).n]); }
const liste = nur ? nur.split(',').map(id => L.find(q => q[0] === id) || [id, null]) : L;
let rot = 0, haende = 0, punkte = 0, ber = 0, mitK = 0, erst = null, mehrK = null;
function stueck(id, n, merk) {
  if (!n) { console.log(id.padEnd(22), 'Stück nicht gefunden'); rot++; return; }
  if (schnell) n = n.filter(q => q[0] < 30); let mid = 0; n.forEach(q => mid += kU(q[2]) / n.length);
  for (const h of [0, 1]) { const N = K.rechne(n.filter(q => q[3] === h).map(q => ({ s: q[0], e: q[1], p: q[2] })), h ? 'R' : 'L').filter(q => q.hf).map(q => ({ s: q.s, e: q.e, u: kU(q.p), bl: bl(q.p), f: q.hf - 1 })); if (N.length < 2) continue;
    for (let m = 0; m < 2; m++) { const A = rechne(NEU[m][1], N, h ? 1 : -1, mid), B = rechne(VOR[m][1], N, h ? 1 : -1, mid);
      /* P.K (die Hand ohne Unter- und Übersetzen, für die Kamera) trägt seit 27.12. die ganze Planung, vorher nur t0, n, h, X: Hat der Vergleichsstand weniger Felder, zählen die gemeinsamen */
      let AV = A; if (A && B && A.K && B.K && Object.keys(A.K).some(k => !(k in B.K))) { const KK = {}; Object.keys(B.K).forEach(k => KK[k] = A.K[k]); AV = { ...A, K: KK }; mehrK = Object.keys(A.K).filter(k => !(k in B.K)); }
      let d = anders(AV, B, 'P') || anders(haltung(NEU[m][1], A), haltung(VOR[m][1], B), 'Haltung');
      if (merk && !d) { const key = h + ':' + m; if (merk[key]) d = anders(A, merk[key], 'zweiter Lauf P'); else merk[key] = A; }
      haende++; if (A) { punkte += A.n; A.F.forEach(q => ber += q.length); if (A.K) mitK++; }
      if (d) { rot++; console.log(id.padEnd(22), h ? 'rechts' : 'links ', NEU[m][0].padEnd(8), 'ABWEICHUNG', d); } } } }
const t0 = Date.now(); liste.forEach((q, i) => stueck(q[0], q[1], i ? null : (erst = {})));
if (liste.length > 1 && liste[0][1]) stueck(liste[0][0], liste[0][1], erst);   /* noch einmal das erste Stück: nichts darf zwischen zwei Stücken hängenbleiben */
console.log(rot ? `NICHT GLEICH: ${rot} Abweichungen` : `gleich: ${liste.length} Stücke${schnell ? ' (je 30 s)' : ''}, ${haende} Planungen (beide Hände, räumlich und gemalt), ${punkte} Stützpunkte, ${ber} Berührungen, ${mitK} Planungen mit eigener Kamera-Bahn, Bit für Bit wie ${path.relative(process.cwd(), ALT) || ALT} (${((Date.now() - t0) / 1e3).toFixed(0)} s)` + (mehrK ? `\nHinweis: P.K hat hier zusätzlich ${mehrK.join(', ')} (für autoView). Verglichen sind die Felder, die es in beiden Ständen gibt. Dass P.K ganz der Planung ohne Untersetzen gleicht, prüft grundsatz.js.` : ''));
process.exit(rot ? 1 : 0);
