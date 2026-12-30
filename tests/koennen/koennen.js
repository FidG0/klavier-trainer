// Können (ktkoennen.js): Stellen, Tempo, Auffrischen, Sicherung. Gespielt wird über ein nachgemachtes E-Piano, App und Auswertung sind echt.
// node -r ./tests/werkbank/schnell.js tests/koennen/koennen.js [--rot]     eigener Server, Exit 1 bei Fehler
//   --rot   Selbstprüfung: liefert absichtlich kaputte Fassungen aus, die Prüfung muss dann rot werden
// KT_BILDER=<Ordner> node tests/koennen/koennen.js     legt Bilder ab (ohne schnell.js, 384 und 320 breit)
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const R = path.resolve(__dirname, '..', '..'), TYP = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json', '.wasm': 'application/wasm', '.webmanifest': 'application/json' }, ROT = process.argv.includes('--rot'), BILD = process.env.KT_BILDER || '';
const KAPUTT = [['return y.p - x.p || x.t - y.t;', 'return x.t - y.t;'], ['if (s.n >= 3)', 'if (s.n >= 1)'], ["alt[i] * 0.6", 'alt[i] * 0'], ['te[i] = Math.max(te[i], sp)', 'te[i] = 100']];
const srv = http.createServer((q, a) => { const f = path.join(R, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); if (!f.startsWith(R) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { a.statusCode = 404; a.end(); return; } let b = fs.readFileSync(f);
  if (ROT && /ktkoennen\.js$/.test(f)) { b = String(b); for (const [x, y] of KAPUTT) { if (!b.includes(x)) throw new Error('Selbstprüfung passt nicht mehr: ' + x); b = b.replace(x, y); } }
  a.setHeader('Content-Type', TYP[path.extname(f)] || 'application/octet-stream'); a.end(b); });
let rot = 0; const pr = (n, ok, x) => { if (!ok) rot++; console.log(ok ? 'ok    ' : 'FEHLER', n, x === undefined ? '' : JSON.stringify(x)); };
const PIANO = () => {
  localStorage.setItem('kt:onb', '1'); localStorage.setItem('kt:bsp:tipps', '1');
  const ein = new Map(), acc = { inputs: ein, onstatechange: null }, g = { name: 'Testpiano MIDI 1', state: 'connected', onmidimessage: null };
  navigator.requestMIDIAccess = () => Promise.resolve(acc); navigator.mediaDevices.getUserMedia = () => Promise.reject(new DOMException('x', 'NotAllowedError'));
  window.__p = { an: () => { ein.set('1', g); acc.onstatechange && acc.onstatechange(); }, druck: (p, ts) => { g.onmidimessage({ data: [0x90, p, 80], timeStamp: ts || performance.now(), target: g }); setTimeout(() => g.onmidimessage({ data: [0x80, p, 0], timeStamp: performance.now(), target: g }), 90); } };
  /* spielt, was die App gerade verlangt. falsch: Nummern in P.ev, die beim ersten Mal einen Halbton daneben gehen */
  window.__warten = async (falsch) => { const P = __kt.P, M = __kt.M, w = (ms) => new Promise((r) => setTimeout(r, ms)), ev = P.ev, schon = {}, t0 = performance.now();
    while (P.active && !P.fin && P.ev === ev && performance.now() - t0 < 60000) { const k = M.i, j = k - P.k0; if (M.E.length && !M.adv && ev[j]) { if (falsch.includes(j) && !schon[j]) { schon[j] = 1; __p.druck(ev[j].ps[0] + 1); await w(260); } M.E.forEach((p) => __p.druck(p)); } await w(140); } await w(80); };
  window.__takt = async (weglassen) => { const P = __kt.P, S = __kt.S, V = document.querySelector('video'), ev = P.ev, da = {}, t0 = performance.now(), w = (ms) => new Promise((r) => setTimeout(r, ms));
    while (P.active && !P.fin && performance.now() - t0 < 90000) { const t = V.currentTime + S.set.sync / 1000; ev.forEach((e, j) => { if (!da[j] && t >= e.t - 0.01 && !V.paused) { da[j] = 1; if (!weglassen.includes(j)) e.ps.forEach((p) => __p.druck(p, performance.now() - Math.min(900, Math.max(0, t - e.t) / (V.playbackRate || 1) * 1000))); } }); await w(8); } await w(120); };
};
const TAG = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
srv.listen(0, async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  const seite = async (id, url, gr) => { const c = await b.newContext({ viewport: gr || { width: 384, height: 782 }, deviceScaleFactor: BILD ? 2 : 1, serviceWorkers: 'block' }), pg = await c.newPage(); pg.err = []; pg.on('pageerror', (e) => pg.err.push(String(e))); await pg.addInitScript(PIANO);
    await pg.goto('http://localhost:' + srv.address().port + '/index.html' + url); await pg.waitForSelector('#splash', { state: 'detached', timeout: 60000 }); await pg.evaluate((id) => KTSammlung.oeffnen(id), id); await pg.waitForFunction(() => !__kt.S.demo && __kt.S.notes.length > 5 && __kt.SEC().length > 0, null, { timeout: 60000 });
    await pg.evaluate(async () => { __p.an(); document.getElementById('midigo').click(); await new Promise((r) => setTimeout(r, 80)); }); return pg; };
  const warten = (pg, falsch, sec) => pg.evaluate(async ([f, s]) => { __kt.pracStart(s || 0, 'R', 'wait'); await new Promise((r) => setTimeout(r, 120)); await __warten(f); }, [falsch, sec]);
  const karte = (pg) => pg.evaluate(() => ({ da: document.getElementById('resc').style.display === 'flex', chips: [...document.querySelectorAll('#rtricky .tk')].map((x) => [+x.dataset.t, (x.querySelector('.ta') || {}).textContent || '']), zeilen: [...document.querySelectorAll('#rkoe span')].map((x) => x.textContent), pct: document.getElementById('rpct').textContent }));
  const speicher = (pg) => pg.evaluate(() => { const o = {}; Object.keys(localStorage).filter((k) => /^kt:koennen:/.test(k)).forEach((k) => { o[k] = JSON.parse(localStorage.getItem(k)); }); return o; });
  const bild = async (pg, n) => { if (!BILD) return; await pg.evaluate((b) => { if (b) document.getElementById('resc').style.display = 'none'; }, !/^ergebnis/.test(n)); for (const [w, h] of [[320, 568], [384, 782]]) { await pg.setViewportSize({ width: w, height: h }); await pg.waitForTimeout(1500); await pg.screenshot({ path: path.join(BILD, n.replace('384', w) + '.png') }); } };
  const teil = async (n, f) => { if (process.env.KT_NUR && !n.includes(process.env.KT_NUR)) return; try { await f(); } catch (e) { pr(n, false, String(e).slice(0, 300)); } };
  await Promise.all([
    /* ohne Schalter: nur die Reihenfolge ist neu, gespeichert wird nichts */
    teil('aus', async () => { const pg = await seite('ode', ''); const r = await pg.evaluate(() => { const E = []; for (let i = 0; i < 40; i++) E.push({ t: i * 0.5, ps: [60], w: [0, 6, 12, 28, 29, 30, 31].includes(i) ? 1 : 0, neu: true }); return KTKoennen.schlimmste(E).map((x) => x.t); });
      pr('schlimmste Stelle zuerst, nicht die ersten drei Fehler', r[0] === 14 && r.length === 3, r);
      await warten(pg, [1, 6, 7]); const k = await karte(pg); pr('aus: Karte ohne neue Zeilen und Fehlerarten', k.da && k.chips.length > 0 && k.chips.every((c) => !c[1]) && !k.zeilen.length, k); pr('aus: nichts gespeichert', !Object.keys(await speicher(pg)).length);
      await pg.evaluate(() => __kt.ui.openPractice()); pr('aus: Übungsbogen wie vorher', await pg.evaluate(() => !document.querySelector('.ktp,#kauf,#kkz'))); pr('keine Skriptfehler (aus)', !pg.err.length, pg.err); }),
    teil('stellen', async () => { const pg = await seite('ode', '?stellen30=1');
      await warten(pg, [6, 7, 8]); let k = await karte(pg); pr('Fehlerart steht dabei, Sterne im Warten', k.chips.length && k.chips[0][1] === 'falscher Ton' && /im Warten/.test(k.zeilen.join()), k); await bild(pg, 'ergebnis-stellen-384');
      const t6 = k.chips[0][0], f0 = Object.values(await speicher(pg))[0].f.R;
      await warten(pg, []); k = await karte(pg); pr('fehlerfreier Durchlauf: alte Fehler zählen weiter, schwächer', k.pct !== '' && k.chips.some((c) => Math.abs(c[0] - t6) < 0.02), k);
      const f = Object.values(await speicher(pg))[0].f.R, w = Object.keys(f0); pr('Abklingen auf 60 %', w.length > 1 && w.every((x) => f0[x].every((y, i) => Math.round(y * 0.6) === f[x][i])), [f0, f]);
      /* Stelle üben: 3 mal sauber, einmal daneben dazwischen nimmt nichts weg, dann mit dem Takt davor */
      const s = await pg.evaluate(async () => { const P = __kt.P, w = (ms) => new Promise((r) => setTimeout(r, ms)), spur = []; document.querySelector('#rtricky .tk').click(); for (let n = 0; n < 9; n++) { await w(150); if (!P.active || !P.spot) break; spur.push([P.spot.n, !!P.spot.anlauf, +P.spot.A.toFixed(2), (document.querySelector('#kkz span') || {}).textContent]); await __warten(n === 1 ? [0] : []); if (P.spot && P.spot.fertig) break; await w(1150); } await w(200); return spur; });
      pr('Stelle: 0, 1, 1, 2 sauber, dann mit dem Takt davor', JSON.stringify(s.map((x) => x[0])) === '[0,1,1,2,3]' && s[4][1] && s[4][2] < s[0][2] && s[1][3] === '1 von 3 sauber', s);
      k = await karte(pg); pr('danach die Ergebniskarte', k.da && /Dreimal sauber und mit dem Takt/.test(k.zeilen.join()), k); pr('Zähler ist nach der Übung weg', await pg.evaluate(() => { document.getElementById('rdone').click(); return !document.getElementById('kkz'); }));
      pr('Sterne kommen nicht aus der Stelle, Tempo steht im Bogen', await pg.evaluate(() => /im Warten/.test((document.querySelector('.stp[data-s="0"][data-h="R"] .ktp') || {}).textContent || ''))); pr('keine Skriptfehler (Stellen)', !pg.err.length, pg.err); }),
    teil('tempo', async () => { const pg = await seite('ode', '?stellen30=1');
      const lauf = (sp, weg) => pg.evaluate(async ([sp, weg]) => { __kt.S.speed = sp; document.querySelector('video').playbackRate = sp; __kt.pracStart(0, 'R', 'play'); await __takt(weg); }, [sp, weg]);
      await lauf(0.6, []); let k = await karte(pg); pr('3 Sterne bei 60 %', k.zeilen.includes('3 Sterne bei 60 %'), k); await bild(pg, 'ergebnis-tempo-384');
      const st = await pg.evaluate(() => { __kt.ui.openPractice(); return document.querySelector('.stp[data-s="0"][data-h="R"]').textContent; }); pr('Tempo unter den Sternen', /bei 60 %/.test(st), st); if (BILD) { await pg.evaluate(() => document.getElementById('resc').style.display = 'none'); await pg.evaluate(() => document.querySelector('#plist').scrollIntoView()); } await bild(pg, 'uebungsbogen-tempo-384');
      await lauf(1, [2, 3, 4]); k = await karte(pg); const o = Object.values(await speicher(pg))[0].te; pr('schneller, aber schwächer: 3 Sterne und ihr Tempo bleiben', Object.values(o)[0][2] === 60 && Object.values(o)[0][0] === 100, o);
      pr('verpasst steht an der Stelle', k.chips.some((c) => c[1] === 'verpasst'), k.chips); pr('keine Skriptfehler (Tempo)', !pg.err.length, pg.err); }),
    teil('auffrischen', async () => { const pg = await seite('ode', '?stellen30=1'); await warten(pg, []);
      const setz = (tage, i) => pg.evaluate(([d, i]) => { const k = Object.keys(localStorage).find((k) => /^kt:koennen:/.test(k)), o = JSON.parse(localStorage.getItem(k)), S = __kt.SEC(); o.au = {}; d.forEach((x, n) => { o.au[S[n].s.toFixed(1).replace('.0', '') + 'R'] = { d: x, p: [71, 64, 90][n], i: i, m: 'wait' }; }); localStorage.setItem(k, JSON.stringify(o)); __kt.ui.openPractice(); return [...document.querySelectorAll('#kauf button')].map((b) => b.textContent); }, [tage, i]);
      let a = await setz([TAG(0), TAG(0)], 0); pr('heute geübt: keine Karte', !a.length, a); a = await setz([TAG(2)], 1); pr('nach 2 von 3 Tagen: noch keine Karte', !a.length, a);
      a = await setz([TAG(1), TAG(3), TAG(1)], 0); pr('höchstens zwei Teile, der schwächste zuerst', a.length === 2 && /64 %, vor 3 Tagen/.test(a[0]) && /71 %, gestern/.test(a[1]), a); await bild(pg, 'auffrischen-384');
      await pg.evaluate(async () => { document.querySelectorAll('#kauf button')[1].click(); await new Promise((r) => setTimeout(r, 150)); await __warten([2]); }); const k = await karte(pg); pr('Ergebnis: letztes Mal, heute', k.zeilen.some((x) => /^Letztes Mal 71 %, heute \d+ %$/.test(x)), k); await bild(pg, 'ergebnis-auffrischen-384');
      a = await pg.evaluate(() => { __kt.ui.openPractice(); return [...document.querySelectorAll('#kauf button')].map((b) => b.textContent); }); pr('Karte zeigt danach den Vergleich', a.some((x) => /Letztes Mal 71 %, heute/.test(x)), a); await bild(pg, 'auffrischen-danach-384');
      /* Sicherung hin und zurück, dazu Unsinn aus fremder Hand */
      const r = await pg.evaluate(() => { const k = Object.keys(localStorage).find((k) => /^kt:koennen:/.test(k)), d = JSON.parse(JSON.stringify(KTSicherung.bauen())), vor = localStorage.getItem(k); localStorage.removeItem(k); KTSicherung.einspielen(d); const nach = localStorage.getItem(k); d.daten[k] = '{"f":{"R":{"__proto__":[1],"x":[1]}},"te":{"<b>":[1]},"au":{"0R":{"d":"<img>","p":5}}}'; localStorage.removeItem(k); KTSicherung.einspielen(d); return { gleich: vor === nach && !!vor, boese: localStorage.getItem(k) }; });
      pr('Sicherung nimmt alles mit', r.gleich); pr('Unsinn aus der Datei fällt weg', /"f":\{\},"te":\{\},"au":\{\}/.test(r.boese), r.boese);
      const g = await pg.evaluate(() => { for (let i = 0; i < 60; i++) localStorage.setItem('kt:koennen:alt' + i, JSON.stringify({ v: 1, am: 1000 + i, f: {}, te: {}, au: {} })); __kt.pracStart(0, 'R', 'wait'); return 1; }); await pg.waitForTimeout(150); await pg.evaluate(() => __warten([])); const n = await pg.evaluate(() => Object.keys(localStorage).filter((k) => /^kt:koennen:/.test(k))); pr('höchstens 40 Stücke, die ältesten gehen', g && n.length === 40 && n.includes('kt:koennen:alt59') && !n.includes('kt:koennen:alt0'), n.length);
      pr('keine Skriptfehler (Auffrischen)', !pg.err.length, pg.err); })
  ]);
  console.log(rot ? rot + ' Fehler' : 'alles gut'); await b.close(); srv.close(); if (ROT) { console.log(rot >= 4 ? 'Selbstprüfung gut: kaputte Fassung wird rot' : 'FEHLER: Selbstprüfung erkennt die kaputte Fassung nicht'); process.exitCode = rot >= 4 ? 0 : 1; } else process.exitCode = rot ? 1 : 0;
});
