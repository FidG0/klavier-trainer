/* Leise und laut (ktausdruck.js, laut30) und Noten als MIDI-Datei (ktmidiaus.js, midi30), 30.12.2026
   NODE_PATH=/opt/node-tools/node_modules node tests/klang/pruefen.js [--bild ordner]
   Klang messen und Hörproben: tests/klang/hoeren.js */
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync } = require('child_process'), H = require('../rundum/hilf.js'), A = require('../../ktausdruck.js'), M = require('../../ktmidiaus.js'), R = require('../../ktmididatei.js');
const bi = process.argv.indexOf('--bild'), BILD = bi > 0 ? process.argv[bi + 1] : null, TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'klang-'));
const stueck = id => { const d = JSON.parse(fs.readFileSync(path.join(H.ROOT, 'beispiel/s-' + id + '.json'))); return { d, N: d.n.map(r => ({ s: r[0], e: r[1], p: r[2], h: r[3] ? 'R' : 'L', a: r[4] })) }; };
const q = (L, p) => L.slice().sort((a, b) => a - b)[Math.round(p * (L.length - 1))], r2 = x => Math.round(x * 100) / 100;
/* Datei mit beiden Lesern lesen und mit den Noten vergleichen. Beide setzen den ersten Ton selbst, verglichen wird ab dem ersten Ton */
function rundlauf(N, bytes, vel) {
  const f = path.join(TMP, 'r.mid'); fs.writeFileSync(f, bytes); const P = JSON.parse(execFileSync('python3', [path.join(__dirname, 'midi_lesen.py'), f], { maxBuffer: 1e8 }));
  const m = R.lies(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length)), ab = Math.min(...N.map(n => n.s)), o = { zeit: 0, ende: 0, fehlt: 0, hand: 0, py: 0, pyzeit: 0, vel: 0, P, m, zahl: m.noten.length };
  const S = N.map((n, i) => ({ ...n, i })).sort((a, b) => a.s - b.s || a.p - b.p), frei = m.noten.slice(), nx = {};
  for (let i = S.length - 1; i >= 0; i--) { S[i].nach = nx[S[i].p]; nx[S[i].p] = S[i].s; }
  for (const n of S) {
    const j = frei.findIndex(x => x.p === n.p && Math.abs(x.s - 1 - (n.s - ab)) < 0.02); if (j < 0) { o.fehlt++; continue; }
    const x = frei.splice(j, 1)[0]; o.zeit = Math.max(o.zeit, Math.abs(x.s - 1 - (n.s - ab))); if (x.h !== n.h) o.hand++; if (x.v !== vel[n.i]) o.vel++;
    if (n.nach == null || n.e < n.nach - 0.012) if (n.e - n.s > 0.052) o.ende = Math.max(o.ende, Math.abs(x.e - 1 - (n.e - ab)));   /* der Leser kürzt nur vor dem nächsten Anschlag derselben Taste und hebt kürzere auf 50 ms */
  }
  for (const [k, h] of [[1, 'R'], [2, 'L']]) { const a = S.filter(n => n.h === h).sort((x, y) => x.s - y.s || x.p - y.p), b = P.spuren[k].noten.sort((x, y) => x[0] - y[0] || x[2] - y[2]); if (a.length !== b.length) o.py++; else a.forEach((n, i) => { if (b[i][2] !== n.p || b[i][3] !== vel[n.i]) o.py++; o.pyzeit = Math.max(o.pyzeit, Math.abs(b[i][0] - (n.s - ab)), Math.abs(b[i][1] - (Math.min(n.e, ...a.filter(x => x.p === n.p && x.s > n.s && x.s < n.e).map(x => x.s)) - ab)))   /* überlappt dieselbe Taste, endet der alte Ton am neuen */; }); }
  return o;
}
(async () => {
  /* 1. Stärken */
  const alle = fs.readdirSync(path.join(H.ROOT, 'beispiel')).filter(f => /^s-.*\.json$/.test(f)).map(f => f.slice(2, -5)).filter(id => { const d = JSON.parse(fs.readFileSync(path.join(H.ROOT, 'beispiel/s-' + id + '.json'))); return d.n && !/^lektion/.test(id); });
  let eng = [], leise = 0, langsam = 0, zuck = 0;
  for (const id of alle) {
    const { N } = stueck(id), t = process.hrtime.bigint(), V = A.gestalten(N); langsam = Math.max(langsam, Number(process.hrtime.bigint() - t) / 1e6);
    if (JSON.stringify(V) !== JSON.stringify(A.gestalten(stueck(id).N))) zuck++;
    if (V.length !== N.length || V.some(v => !(v >= 0.18 && v <= 1))) leise++; N.forEach((n, i) => { if (n.h === 'R' && V[i] < 0.3 && !N.some((x, j) => j !== i && x.h === 'R' && x.p > n.p && Math.abs(x.s - n.s) <= 0.075)) leise++; });
    if (q(V, .95) - q(V, .05) < q(N.map(n => n.a), .95) - q(N.map(n => n.a), .05) - 0.02) eng.push(id);
  }
  H.zeile(!leise && !zuck, `${alle.length} Stücke der Sammlung: Stärken gültig, Melodie nie unter 0,3, jedes Mal gleich`, { leise, zuck, laengste: r2(langsam) + ' ms' }); H.zeile(eng.length <= alle.length * 0.1, 'Umfang der Stärken fast überall größer als vorher', 'enger: ' + (eng.join(', ') || 'keins'));
  const N0 = stueck('nocturne-9-2').N, gleich = N0.map(n => ({ ...n, a: 0.9 })), vorher = JSON.stringify(N0);
  H.zeile(A.spreizen(gleich) === null, 'eigenes Stück ohne echte Stärke (Video, überall 0,9) bleibt gleichmäßig'); H.zeile(A.gestalten(stueck('lektion-1').N) === null, 'Lektionen bleiben gleichmäßig');
  const ohr = N0.map(n => ({ ...n, a: 0.78 + (n.a - 0.4) * 0.3 })), V = A.spreizen(ohr); let ord = 0; for (let i = 1; i < 400; i++) if (ohr[i].a > ohr[i - 1].a + 0.02 && V[i] < V[i - 1]) ord++;
  H.zeile(q(V, .95) - q(V, .05) > 2.5 * (q(ohr.map(n => n.a), .95) - q(ohr.map(n => n.a), .05)) && Math.min(...V) >= 0.16 && Math.max(...V) <= 1, 'eigenes Stück mit enger Stärke wird gespreizt, in Grenzen', [q(ohr.map(n => n.a), .05), q(ohr.map(n => n.a), .95), q(V, .05), q(V, .95)].map(r2)); H.zeile(ord <= 12, 'lauter bleibt lauter (Ausnahme nur Schutz der Melodie)', ord);
  H.zeile(JSON.stringify(N0) === vorher, 'gespeicherte Werte bleiben unberührt');
  /* 2. MIDI-Rundlauf an allen Stücken */
  let sch = { zeit: 0, ende: 0, pyzeit: 0 }, rot = [], n = 0;
  for (const id of alle) {
    const { N, d } = stueck(id), vel = M.staerken(N, null), o = rundlauf(N, M.bauen(N, { titel: d.name, vel, pedal: d.ped ? M.pedal(N) : null }), vel); n += N.length;
    for (const k in sch) sch[k] = Math.max(sch[k], o[k]); if (o.fehlt || o.hand || o.py || o.vel || o.zahl !== N.length || o.P.format !== 1 || o.P.tempo !== 120 || o.P.spuren.length !== 3 || o.P.spuren[0].name !== d.name || !!d.ped !== o.P.spuren[2].pedal.length > 0) rot.push([id, o.fehlt, o.hand, o.py, o.vel, o.zahl - N.length]);
  }
  H.zeile(!rot.length, `MIDI-Rundlauf: ${alle.length} Stücke, ${n} Töne, Hände, Stärke, Titel, Tempo und Pedal gleich, in beiden Lesern`, rot.slice(0, 6)); H.zeile(Math.max(sch.zeit, sch.ende, sch.pyzeit) < 0.005, 'Zeiten unter 5 ms', Object.values(sch).map(x => (x * 1000).toFixed(2) + ' ms').join(', '));
  const st = [[60, 1], [64, 80], [67, 127]].map(([p, v], i) => ({ s: 1 + i, e: 1.5 + i, p, h: 'R', a: +Math.max(0.2, Math.min(1, 0.35 + v / 180)).toFixed(2) })), z = M.staerken(st, 'm1'); H.zeile(Math.abs(z[1] - 80) <= 1 && z[0] <= 3 && z[2] >= 116, 'Stärke aus einer Noten-Datei kommt (bis auf die gespeicherte Rundung) zurück', z);
  /* Gegenprobe: ein verschobener Ton und eine falsche Hand müssen auffallen */
  const kap = stueck('prelude-a').N, bk = kap.map(n => ({ ...n })); bk[9].s += 0.008; bk[20].h = bk[20].h === 'R' ? 'L' : 'R'; const kv = M.staerken(kap, null), ko = rundlauf(kap, M.bauen(bk, { vel: kv }), kv); H.zeile(ko.zeit > 0.005 && ko.hand === 1 && ko.py > 0, 'Selbstprüfung: verfälschte Datei wird erkannt', [r2(ko.zeit * 1000), ko.hand, ko.py]);

  /* 3. in der App */
  const X = await H.auf({ dpr: 2 }), laden = async (url, id, stufe, set) => {
    const pg = await X.neu({ 'kt:bsp:tipps': '1', 'kt:bsp:ende': '1' }); await pg.addInitScript(() => { window.VEL = []; document.addEventListener('DOMContentLoaded', () => { const P = KTPiano.Piano.prototype, a = P.note; P.note = function (m, t, te, v) { VEL.push([m, v]); return a.apply(this, arguments); }; }); });
    await pg.start(url); await pg.evaluate(([i, s]) => KTSammlung.oeffnen(i, s), [id, stufe || 3]); await pg.waitForFunction(() => __kt.S.notes.length > 50 && !__kt.S.demo, null, { timeout: 60000 }); await pg.waitForTimeout(1200); return pg;
  };
  const spiele = async pg => { await pg.evaluate(() => { document.querySelector('video').play().catch(() => {}); }); await pg.waitForFunction(() => VEL.length > 25, null, { timeout: 60000 }); return pg.evaluate(() => { document.querySelector('video').pause(); const N = __kt.S.notes; return { V: VEL.slice(0, 20), A: N.slice(0, 20).map(n => [n.p, n.a]), an: KTAusdruck.an(), S: KTAusdruck.gestalten(N).slice(0, 20) }; }); };
  let pg = await laden('?laut30=0&midi30=0', 'fuer-elise-ganz'), e = await spiele(pg); H.zeile(!e.an && e.V.every((x, i) => x[1] === e.A[i][1]), 'App, Schalter aus: gespielt wird genau die gespeicherte Stärke');
  await pg.evaluate(() => ktSheet.open('stueck')); H.zeile(await pg.evaluate(() => document.getElementById('rowmidiaus').offsetParent === null), 'App, Schalter aus: keine Zeile zum Speichern'); await pg.zu();
  pg = await laden('?laut30=1&midi30=1', 'fuer-elise-ganz'); e = await spiele(pg); H.zeile(e.an && e.V.every((x, i) => x[1] === e.S[i]), 'App, laut30: gespielt wird die gestaltete Stärke', e.V.slice(0, 5).map(x => r2(x[1])));
  await pg.evaluate(() => ktSheet.open('stueck')); await pg.waitForTimeout(500);
  const hol = async p => { const [dl] = await Promise.all([p.waitForEvent('download', { timeout: 15000 }), p.evaluate(() => document.getElementById('midiaus').click())]); const f = path.join(TMP, 'd.mid'); await dl.saveAs(f); const b = fs.readFileSync(f); return { name: dl.suggestedFilename(), b, m: R.lies(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)) }; };
  let d = await hol(pg), info = () => pg.evaluate(() => document.getElementById('midiausinfo').textContent); H.zeile(/Elise.*\.mid$/.test(d.name) && d.m.noten.length === 905 && /Downloads/.test(await info()), 'App: Knopf speichert eine lesbare Datei', [d.name, d.b.length, await info()]);
  await pg.evaluate(() => { window.KTNative = { shareFile: (b, n, m) => { window.TEIL = [atob(b).slice(0, 4), n, m]; } }; document.getElementById('midiaus').click(); }); await pg.waitForFunction(() => window.TEIL, null, { timeout: 8000 }); const teil = await pg.evaluate(() => { const t = TEIL; delete window.KTNative; return t; }); H.zeile(teil[0] === 'MThd' && teil[2] === 'audio/midi', 'App: in der Android-Hülle geht die Datei über deren Weg', teil);
  const mess = () => pg.evaluate(() => { const r = document.getElementById('rowmidiaus'), b = document.getElementById('midiaus').getBoundingClientRect(); r.scrollIntoView({ block: 'center' }); return { h: Math.round(b.height), b: Math.round(b.width), passt: r.scrollWidth <= r.clientWidth + 1 && b.right <= innerWidth && [...r.querySelectorAll('label,small,button')].every(x => x.scrollWidth <= x.clientWidth + 1 || getComputedStyle(x).display === 'inline') }; });
  await pg.evaluate(() => { const S = __kt.S; S.name = 'Aria Math.mp4'; ktSheet.open('stueck'); }); H.zeile(/nur für dich/.test(await info()), 'App: geschütztes Stück, Hinweis „nur für dich“', await info()); d = await hol(pg); H.zeile(/ privat\.mid$/.test(d.name) && /nur für dich/.test(await info()), 'App: Name trägt „privat“', d.name);
  for (const w of [384, 320]) { await pg.setViewportSize({ width: w, height: 782 }); await pg.waitForTimeout(300); const g = await mess(); H.zeile(g.h >= 44 && g.passt, `App: Zeile bei ${w} px`, g); if (BILD) { fs.mkdirSync(BILD, { recursive: true }); await pg.waitForTimeout(300); await pg.screenshot({ path: path.join(BILD, `midi-zeile-${w}.png`) }); } }
  H.zeile(!pg.fehler.length, 'App: keine Fehler', pg.fehler); await pg.zu();
  pg = await laden('?midi30=1&sprache=en', 'nocturne-9-2'); await pg.evaluate(() => ktSheet.open('stueck')); await pg.waitForTimeout(500); const en = await pg.evaluate(() => document.getElementById('rowmidiaus').innerText.replace(/\s+/g, ' ')); H.zeile(/Save notes as a file.*notation apps.*Save/.test(en), 'App: Englisch', en);
  d = await hol(pg); fs.writeFileSync(path.join(TMP, 'n.mid'), d.b); const P = JSON.parse(execFileSync('python3', [path.join(__dirname, 'midi_lesen.py'), path.join(TMP, 'n.mid')], { maxBuffer: 1e8 })); H.zeile(P.texte.some(x => /Biolcati.*CC BY-SA 3\.0/.test(x)) && P.spuren[2].pedal.length > 20 && d.m.wahl === 'datei', 'App: Lizenz des Satzes und Pedal stehen in der Datei', [P.texte, P.spuren.map(s => s.name)]); await pg.zu();
  fs.rmSync(TMP, { recursive: true, force: true }); await X.ende();
})().catch(e => { console.log('ROT  Abbruch', e); process.exit(1); });
