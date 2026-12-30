/* Akkordnamen und Taktlinie (ktakkord.js, Schalter akkord30), 30.12.2026, rund 3 min, --nur=einstellung oder --nur=tempo nur dieser Teil
   node tests/akkord/pruefen.js [--bild ordner]     Genauigkeit, Schreibweise, Bühne, Einstellungen, Videobild, Bildrate
   node tests/akkord/pruefen.js --rot               Selbstprüfung: absichtlich kaputte Fassung, die Prüfung muss rot werden
   node tests/akkord/tafel.js --alles               nur die Tabelle richtig, ausgelassen, falsch */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process'), R = path.resolve(__dirname, '../..');
if (process.argv.includes('--rot')) {
  const T = fs.mkdtempSync(path.join(os.tmpdir(), 'akkord-rot-')), KAPUTT = { 'ktakkord.js': [['f = pc * 7 % 12, u =', 'f = pc * 7 % 12 + 12, u ='], ['ok = p.x >= 0 && !frei(p.x, p.w, y)', 'ok = true'], ['if (p.x < 0) p.x = weiter;', 'p.x = x0;'], ['hit = 0, s; for', 'hit = 0, s; if (q === 2) continue; for']], 'app.js': [['.concat(window.KTAkkord ? KTAkkord.flaechen() : [])', ''], ['&& !kopf && !lekt()', '']] };
  for (const f of fs.readdirSync(R)) if (f !== '.git') fs.symlinkSync(path.join(R, f), path.join(T, f));
  for (const f in KAPUTT) { let s = fs.readFileSync(path.join(R, f), 'utf8'); for (const [a, b] of KAPUTT[f]) { if (!s.includes(a)) throw new Error('Selbstprüfung passt nicht mehr: ' + a); s = s.replace(a, b); } fs.unlinkSync(path.join(T, f)); fs.writeFileSync(path.join(T, f), s); }
  const r = cp.spawnSync(process.execPath, [...process.execArgv, __filename], { env: { ...process.env, WB_APP: T }, encoding: 'utf8' }), n = (r.stdout.match(/^ROT /gm) || []).length; fs.rmSync(T, { recursive: true });
  console.log(r.stdout.split('\n').filter(z => /^ROT/.test(z)).join('\n').slice(0, 2500) + (r.stderr || '').slice(0, 300)); console.log(n >= 5 ? 'Selbstprüfung gut: ' + n + ' Zeilen rot' : 'FEHLER: kaputte Fassung nicht erkannt'); process.exit(n >= 5 ? 0 : 1);
}
const H = require('../rundum/hilf.js'), Z = H.zeile, A = require(path.join(H.ROOT, 'ktakkord.js')), bi = process.argv.indexOf('--bild'), BILD = bi > 0 ? process.argv[bi + 1] : null; if (BILD) fs.mkdirSync(BILD, { recursive: true });
const stueck = st => { const D = JSON.parse(fs.readFileSync(path.join(H.ROOT, 'beispiel/s-' + st + '.json'), 'utf8')); return (D.n || D.s3).map(r => ({ s: r[0], e: r[1], p: r[2], h: r[3] ? 'R' : 'L', a: r[4] })); };
const namen = (N, en) => A.rechne(N).A.map(a => A.text(a, en));
(async () => {
  /* ---- Rechnung ---- */
  const { R: T, sum } = require('./tafel.js')(A); for (const z of T) console.log('     ' + z.st.padEnd(17) + ` Abschnitte ${z.n}, richtig ${z.ri}, ausgelassen ${z.aus}, falsch ${z.fa}`);
  Z(sum.ri >= sum.n * 0.88 && sum.fa <= sum.n * 0.05, 'Genauigkeit an neun Stücken', sum);
  Z(namen(stueck('praeludium')).slice(0, 11).join(' ') === 'C Dm7/C G7/H C Am/C D7/C G/H Cmaj7/H Am7 D7 G', 'Präludium, Takte 1 bis 11', namen(stueck('praeludium')).slice(0, 11).join(' '));
  Z(namen(stueck('praeludium'), true).slice(0, 3).join(' ') === 'C Dm7/C G7/B', 'englische Schreibweise: B statt H');
  const cm = namen(stueck('prelude-c')).join(' '), cmE = namen(stueck('prelude-c'), true).join(' '); Z(/Es7/.test(cm) && /Des/.test(cm) && !/Dis|Cis|Gis/.test(cm) && /Eb7/.test(cmE) && !/#/.test(cmE), 'c-Moll: Es, As, Des statt Dis, Gis, Cis', cm.slice(0, 80));
  const cis = namen(stueck('mondschein-1')).slice(0, 12).join(' '); Z(/Cism/.test(cis) && /Gis7/.test(cis) && /Gis7\/His/.test(cis) && !/Des|As/.test(cis), 'cis-Moll mit Kreuzen', cis);
  const hoch = stueck('praeludium').map(n => ({ ...n, p: n.p + 3 })); Z(namen(hoch).slice(0, 6).join(' ') === 'Es Fm7/Es B7/D Es Cm/Es F7/Es', 'drei Halbtöne höher: Namen gehen mit', namen(hoch).slice(0, 6).join(' '));
  Z(!namen([60, 62, 64, 65, 67, 69, 71, 72, 71, 69, 67, 65, 64, 62, 60].map((p, i) => ({ s: 1 + i * 0.4, e: 1.38 + i * 0.4, p, h: 'R', a: 0.7 }))).length, 'einstimmige Tonleiter: kein Name');
  Z(!A.rechne([]).A.length && !A.rechne(stueck('lektion-1')).A.length, 'leer und Lektion 1: nichts');
  const tk = (st, von, d) => { const E = A.rechne(stueck(st)).takt; return !!E && E.length > 8 && E.slice(0, 40).every(t => Math.abs((t - von) / d - Math.round((t - von) / d)) < 0.05) && Math.abs((E[8] - E[0]) / 8 / d - 1) < 0.03; };
  Z(tk('praeludium', 1, 3.8095) && tk('mondschein-1', 1, 4) && tk('walzer-h', 1.395, 1.1845) && tk('gymnopedie-1', 1, 2.679), 'Taktlinien liegen auf der Eins (Präludium, Mondschein, Walzer, Gymnopédie)');
  Z(['jakob', 'tannenbaum', 'traeumerei', 'rach-cis', 'troldhaugen', 'jingle'].every(s => !A.rechne(stueck(s)).takt), 'unsicherer Takt: keine Linien');
  /* ---- Bühne ---- */
  const B = await H.auf({ dpr: BILD ? 2 : 1 });
  const seite = async (q, gr, sp) => { const pg = await B.neu(sp || {}, gr); await pg.start(q); return pg; };
  const rein = (pg, st) => pg.evaluate(N => { __kt.S.demo = false; __kt.setNotes(N.map(n => ({ ...n, f: 0, hx: false }))); }, stueck(st));
  /* spielt in Schritten durch und misst: Schild über einer wirklich gezeichneten Note, Sprünge, wie viele Namen lesbar waren */
  const lauf = (pg, von, bis, dt) => pg.evaluate(([von, bis, dt]) => {
    const K = __kt, G = KTStage3D, alt = G.note, ende = G.end; G.end = () => {};   /* gerechnet wird alles, nur nicht gezeichnet */ let NO = []; G.note = function (x, y, w, h) { NO.push([x, y, w, h]); return alt.apply(this, arguments); };
    K.S.demo = true; const r = { ueber: 0, bilder: 0, rand: 0, namen: {}, sprung: 0, soll: 0 }, vor = new Map(), W = innerWidth;
    for (let i = 0; i < 40; i++) K.stepAt(von - 0.01 * (40 - i), 0.01);
    for (let t = von; t < bis; t += dt) { NO = []; K.stepAt(t, dt); r.bilder++;
      KTAkkord.stand.P.forEach(p => { if (!p.a || !(p.el.ktA > 0.02)) { vor.delete(p); return; } const m = /3d\(([-\d.]+)px, ?([-\d.]+)px/.exec(p.el.style.transform), x = +m[1], y = +m[2], v = vor.get(p); if (p.el.ktA > 0.5) r.namen[p.a.s] = (r.namen[p.a.s] || 0) + dt;
        if (x < 0 || x + p.w > W) r.rand++; if (v && v.a === p.a && p.el.ktA > 0.3 && v.al > 0.3 && Math.abs(v.x - x) > 1) r.sprung++; vor.set(p, { a: p.a, x, al: p.el.ktA });
        if (NO.some(n => n[0] + 0.5 < x + p.w && n[0] + n[2] - 0.5 > x && n[1] + 0.5 < y + 22 && n[1] + n[3] - 0.5 > y)) r.ueber++; }); }
    const E = KTAkkord.stand.J.erg.A.filter(a => a.s > von + 1 && a.s < bis - 0.2); r.soll = E.length; r.lesbar = E.filter(a => r.namen[a.s] >= 0.6).length; delete r.namen; G.note = alt; G.end = ende; K.S.demo = false; return r;
  }, [von, bis, dt]);
  const NUR = (process.argv.find(a => /^--nur=/.test(a)) || '').slice(6), teil = async (n, f) => { if (NUR && !n.startsWith(NUR)) return; try { await f(); } catch (e) { Z(false, n + ': Abbruch', String(e).slice(0, 400)); } };
  await teil('aus', async () => { const pg = await seite('?akkord30=0'); await rein(pg, 'praeludium'); const a = await pg.evaluate(() => { __kt.S.demo = true; let g = 0; const o = KTStage3D.grid; KTStage3D.grid = function (x, y, w, h) { if (h === 1) g++; return o.apply(this, arguments); }; for (let t = 5; t < 7; t += 0.05) __kt.stepAt(t, 0.05); __kt.S.demo = false; document.getElementById('setbtn').click(); return [document.querySelectorAll('.akkn').length, g, document.getElementById('rowakk').style.display, KTAkkord.stand.J, KTCore.layers().length]; }); Z(a[0] === 0 && a[1] === 0 && a[2] === 'none' && a[3] === null && a[4] === 3, 'Schalter aus: keine Schilder, keine Linien, keine Zeile, keine Rechnung', a); Z(!pg.fehler.length, 'aus: keine Skriptfehler', pg.fehler); await pg.zu(); });
  for (const gr of [[384, 782], [320, 568]]) await teil('bühne ' + gr[0], async () => {
    const pg = await seite('?akkord30=1', gr); let so = 0, le = 0; for (const [st, a, b] of [['praeludium', 5, 17], ['walzer-h', 3, 13], ['fuer-elise-ganz', 10, 20], ['entertainer', 5, 15]]) { await rein(pg, st); const r = await lauf(pg, a, b, 0.066); so += r.soll; le += r.lesbar; Z(!r.ueber && !r.rand && !r.sprung, gr[0] + ' ' + st + ': kein Schild über einer Note, keins ragt hinaus, keins springt', r); }
    Z(le >= so * 0.65, gr[0] + ': Namen mindestens 0,6 s lesbar', le + ' von ' + so); Z(!pg.fehler.length, gr[0] + ': keine Skriptfehler', pg.fehler); await pg.zu();
  });
  await teil('einstellung', async () => {
    for (const [q, w] of [['?akkord30=1', 'Akkordnamen'], ['?akkord30=1&sprache=en', 'Chord names']]) { const pg = await seite(q, [320, 568]); await pg.evaluate(() => document.getElementById('setbtn').click()); await pg.waitForTimeout(400);
      const r = await pg.evaluate(() => { const z = document.getElementById('rowakk'), b = document.getElementById('tAkk'); z.scrollIntoView({ block: 'center' }); const q = z.getBoundingClientRect(), t = z.querySelector('label').textContent, da = z.offsetParent !== null; b.click(); const aus = __kt.S.set.akkn; b.click(); return { t, da, h: q.height, passt: q.right <= innerWidth && z.querySelector('label').scrollWidth <= z.querySelector('label').clientWidth + 1, aus, an: __kt.S.set.akkn }; });
      Z(r.da && r.t.startsWith(w) && r.h >= 44 && r.passt && r.aus === false && r.an === true && (w[0] === 'A' || !/Fallen/.test(r.t)), 'Zeile in den Einstellungen: ' + w, r); if (BILD) await pg.screenshot({ path: path.join(BILD, 'einstellung-320-' + (w[0] === 'A' ? 'de' : 'en') + '.png') }); await pg.zu(); }
    const pg = await seite('?akkord30=1&clip30=1', [384, 683]); await rein(pg, 'praeludium'); const n = await pg.evaluate(() => { const K = __kt, sicht = () => KTAkkord.stand.P.filter(p => p.a && p.el.ktA > 0.3).map(p => p.k.split('|').slice(0, 3).join('')).join(); const lauf = () => { K.S.demo = true; for (let t = 6.5; t < 7.6; t += 0.05) K.stepAt(t, 0.05); K.S.demo = false; return sicht(); }; const de = lauf(); K.S.set.nameStyle = 'en'; const en = lauf(); K.S.set.akkn = false; const aus = lauf(); K.S.set.akkn = true; const da = lauf(), echt = KTLektion.jetzt; KTLektion.jetzt = () => 3; const lek = lauf(); KTLektion.jetzt = echt; return { de, en, aus, da, lek }; });
    Z(n.de === 'G7H' && n.en === 'G7B' && n.aus === '' && n.da === 'G7B' && n.lek === '', 'Schreibweise folgt den Notennamen, Ausschalten wirkt, in Lektionen aus', n);
    /* Videobild: dasselbe Bild mit und ohne Schild, der Unterschied liegt genau am Schild. Aufnahme im Hochformat: sichere Zone */
    const x = await pg.evaluate(() => { const K = __kt, X = KTExport.state, lauf = () => { K.S.demo = true; for (let t = 6; t < 7.9; t += 0.05) K.stepAt(t, 0.05); K.S.demo = false; }, schild = () => KTCore.layers().find(e => e && e.className === 'akkn' && e.ktA > 0.3);
      lauf(); const da = !!schild(); K.S.set.clip30 = true; X.fmt = 'port'; X.busy = true; document.body.classList.add('recfull'); const sw = document.getElementById('stagewrap'); sw.style.cssText = 'position:fixed;z-index:20;border-radius:0;left:0;top:0;width:' + Math.round(innerHeight * 9 / 16) + 'px;height:' + innerHeight + 'px'; KTCore.stagePr(2); lauf();
      const c = schild(), q = c && c.getBoundingClientRect(), w = sw.getBoundingClientRect(), f = 1080 / w.width, bild = () => { const o = document.createElement('canvas'); o.width = 1080; o.height = 1920; KTExport.bild(o.getContext('2d'), 1080, 1920, 1, false, { t: 9, rest: 9 }); return o; };
      const r = q && { clip: Math.round((q.left - w.left) * f), oben: Math.round((q.top - w.top) * f) }; K.S.demo = true; K.stepAt(7.9, 0.0001); const mit = bild(); if (c) c.ktA = 0; const ohne = bild(); K.S.demo = false;
      let anders = -1; if (r && mit) { const a = mit.getContext('2d').getImageData(r.clip + 8, r.oben + 8, 60, 40).data, b = ohne.getContext('2d').getImageData(r.clip + 8, r.oben + 8, 60, 40).data; anders = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) > 12) anders++; }
      return { da, ...r, anders, png: mit && mit.toDataURL('image/jpeg', 0.9) }; });
    if (BILD && x.png) fs.writeFileSync(path.join(BILD, 'clip-hochformat.jpg'), Buffer.from(x.png.split(',')[1], 'base64')); delete x.png;
    Z(x.da && x.clip >= 150 && x.oben >= 400 && x.anders > 400,'Videobild trägt die Schilder, im Hochformat in der sicheren Zone unter dem Titel', x); Z(!pg.fehler.length, 'keine Skriptfehler', pg.fehler); await pg.zu();
  });
  await teil('tempo', async () => {
    const pg = await seite('?akkord30=1'); await rein(pg, 'troldhaugen'); const r = await pg.evaluate(() => { const K = __kt, J = KTAkkord.neu(K.S.notes), sch = []; for (let f = false; !f;) { const a = performance.now(); f = J.schritt(3); sch.push(performance.now() - a); }
      const ende = KTStage3D.end; KTStage3D.end = () => {}; K.S.demo = true; const z = { an: [], aus: [] }; for (let w = 0; w < 8; w++) for (const art of ['an', 'aus']) { K.S.set.akkn = art === 'an'; K.stepAt(20, 0.016); const v = []; for (let i = 0; i < 90; i++) { const a = performance.now(); K.stepAt(20 + i * 0.016, 0.016); v.push(performance.now() - a); } z[art].push(v.sort((a, b) => a - b)[45]); } K.S.demo = false; const m = a => +a.sort((x, y) => x - y)[3].toFixed(3);
      let t = 0; const orig = KTAkkord.bild; K.S.set.akkn = true; let n = 0; KTAkkord.bild = o => { const a = performance.now(), q = orig(o); t += performance.now() - a; n++; return q; }; K.S.demo = true; for (let i = 0; i < 300; i++) K.stepAt(20 + i * 0.016, 0.016); K.S.demo = false; KTAkkord.bild = orig;
      return { ganz: +sch.reduce((a, b) => a + b).toFixed(1), scheiben: sch.length, laengste: +Math.max(...sch).toFixed(1), bildAn: m(z.an), bildAus: m(z.aus), jeBild: +(t / n).toFixed(3) }; });
    Z(r.laengste < 20 && r.jeBild < 0.4, 'Tempo im längsten Stück (3828 Töne): Rechnung in Scheiben, je Bild unter 0,4 ms', r); await pg.zu();
  });
  await B.ende();
})();
