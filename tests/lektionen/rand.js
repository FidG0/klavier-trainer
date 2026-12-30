// Randfälle der Lektionen und des E-Pianos: Karte über anderen Fenstern, Mikrofon verweigert, ohne Netz, Taste halten, ein- und ausstecken.
// node -r ./tests/werkbank/schnell.js tests/lektionen/rand.js [App-Ordner]     eigener Server, Exit 1 bei Fehler
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const R = path.resolve(process.argv[2] || path.join(__dirname, '..', '..')), TYP = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json', '.wasm': 'application/wasm', '.webmanifest': 'application/json' };
const srv = http.createServer((q, a) => { const f = path.join(R, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); if (!f.startsWith(R) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { a.statusCode = 404; a.end(); return; } a.setHeader('Content-Type', TYP[path.extname(f)] || 'application/octet-stream'); a.end(fs.readFileSync(f)); });
let rot = 0; const pr = (n, ok, x) => { if (!ok) rot++; console.log(ok ? 'ok    ' : 'FEHLER', n, x === undefined ? '' : JSON.stringify(x)); };
const PIANO = () => {
  localStorage.setItem('kt:bsp:tipps', '1');
  const ein = new Map(), acc = { inputs: ein, onstatechange: null }, geraet = { name: 'Testpiano MIDI 1', state: 'connected', onmidimessage: null };
  navigator.requestMIDIAccess = () => { window.__gefragt = (window.__gefragt || 0) + 1; return Promise.resolve(acc); };
  navigator.mediaDevices.getUserMedia = () => { window.__mikro = 1; return Promise.reject(new DOMException('x', 'NotAllowedError')); };
  window.__p = { an: () => { ein.set('1', geraet); acc.onstatechange && acc.onstatechange(); }, aus: () => { ein.delete('1'); acc.onstatechange && acc.onstatechange(); },
    druck: (p, ms) => { geraet.onmidimessage({ data: [0x90, p, 80], timeStamp: performance.now(), target: geraet }); setTimeout(() => geraet.onmidimessage({ data: [0x80, p, 0], timeStamp: performance.now(), target: geraet }), ms || 120); } };
};
srv.listen(0, async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required', '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] });
  const seite = async (n, mikro) => { const c = await b.newContext({ viewport: { width: 384, height: 782 }, serviceWorkers: 'block' }), pg = await c.newPage(); pg.err = []; pg.on('pageerror', e => pg.err.push(String(e)));
    await pg.addInitScript('(' + (mikro ? String(PIANO).replace(/navigator\.mediaDevices\.getUserMedia = .*\n/, '\n') : PIANO) + ')();localStorage.setItem("kt:onb","1")'); await pg.goto('http://localhost:' + srv.address().port + '/index.html'); await pg.waitForSelector('#splash', { state: 'detached', timeout: 60000 });
    if (n) { await pg.evaluate(n => KTLektion.oeffnen(n), n); await pg.waitForSelector('#lkarte', { timeout: 20000 }); } return pg; };
  const los = async pg => { while (await pg.textContent('#lkarte .go') === 'Weiter') await pg.click('#lkarte .go'); await pg.click('#lkarte .go'); };
  const kabel = pg => pg.evaluate(async () => { document.getElementById('midigo').click(); await new Promise(r => setTimeout(r, 60)); __p.an(); });
  await Promise.all([
    (async () => { const pg = await seite(3); await kabel(pg); await los(pg); await pg.waitForTimeout(300);
      await pg.evaluate(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); for (const p of [60, 62, 64]) { __p.druck(p, 90); await w(300); } }); await pg.evaluate(() => __p.aus()); await pg.waitForTimeout(200);
      pr('Ausstecken mitten in der Lektion: Karte ist wieder da', !!(await pg.$('#lkarte')) && !(await pg.evaluate(() => __kt.P.active)));
      await pg.evaluate(() => { __p.an(); KTLektion.weg(); KTLektion.oeffnen(1); }); await pg.waitForFunction(() => /lektion-1/.test(__kt.S.songId) && document.getElementById('lkarte')); await los(pg);
      await pg.evaluate(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); await w(200); for (let i = 0; i < 5; i++) { __p.druck(60, 90); await w(350); } }); await pg.waitForTimeout(900); await pg.evaluate(() => __p.aus());
      pr('Ausstecken beim Ergebnis: Ergebnis bleibt', await pg.evaluate(() => document.getElementById('resc').style.display === 'flex' && document.getElementById('rnext').textContent === 'Nächste Lektion'));
      let gekappt = 0; await pg.route(/s-lektion-2/, r => { gekappt++; return r.abort(); }); /* an der Leitung kappen, KTNetz hält das echte fetch fest */ await pg.evaluate(() => document.getElementById('rnext').click()); await pg.waitForTimeout(500);
      pr('ohne Netz bleibt das Ergebnis stehen', gekappt > 0 && await pg.evaluate(() => document.getElementById('resc').style.display === 'flex')); pr('keine Skriptfehler (Kabel)', !pg.err.length, pg.err); })(),
    (async () => { const pg = await seite(5); await kabel(pg); await los(pg); await pg.waitForTimeout(300);
      const x = await pg.evaluate(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); __p.druck(48, 4000); await w(2500); __p.druck(64, 200); await w(250); return { gut: Object.keys(__kt.P.hit).length, steht: document.getElementById('mstat').textContent }; }); pr('linke Taste halten, rechte nach 2,5 s dazu: Griff zählt', x.gut === 1, x); })(),
    (async () => { const pg = await seite(2); await pg.evaluate(() => document.getElementById('setbtn') ? 0 : 0); await pg.evaluate(() => { document.getElementById('sheet').style.display = 'block'; }); 
      pr('Einstellungen liegen über der Karte', await pg.evaluate(() => { const r = document.getElementById('lkarte').getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + 40); return !e.closest('#lkarte'); })); await pg.evaluate(() => { document.getElementById('sheet').style.display = 'none'; });
      await pg.evaluate(() => KTSammlung.oeffnen('ode')); await pg.waitForFunction(() => /ode/.test(__kt.S.songId) && __kt.S.notes.length > 5); await pg.waitForTimeout(500); pr('anderes Stück geöffnet: Karte weg', !(await pg.$('#lkarte')));
      await pg.evaluate(() => { __ktImp.showHome(); KTLektion.oeffnen(1); const t = setInterval(() => { if (/lektion-1/.test(__kt.S.songId)) { clearInterval(t); __ktImp.showHome(); } }, 0); }); await pg.waitForTimeout(2000); pr('gleich wieder zurück: keine Karte auf der Startseite', !(await pg.$('#lkarte')));
      pr('keine Skriptfehler (Fenster)', !pg.err.length, pg.err); })(),
    (async () => { const pg = await seite(1); await pg.evaluate(() => { const p = JSON.parse(localStorage.getItem('kt:ps') || '{}'); window.__vor = localStorage.getItem('kt:ps'); }); await los(pg); await pg.waitForSelector('.micdeny'); await pg.click('.micdeny .mdno'); pr('Mikrofon verweigert: Karte mit Ausweg', await pg.textContent('#lkarte .go') === 'Nächste Lektion', await pg.textContent('#lkarte'));
      await pg.click('#lkarte .lk-h'); await pg.waitForFunction(() => __kt.S.demo === false && document.querySelector('video').currentTime > 2, null, { timeout: 15000 }); await pg.waitForSelector('#lkarte', { timeout: 20000 }); pr('Ansehen läuft einmal, dann wieder die Karte', !(await pg.evaluate(() => __kt.S.loopOn)) && await pg.textContent('#lkarte .go') === 'Nächste Lektion');
      await pg.click('#lkarte .go'); await pg.waitForFunction(() => /lektion-2/.test(__kt.S.songId) && document.getElementById('lkarte')); pr('ohne Mikrofon geht es zur nächsten Lektion, als angesehen und ohne Stern', await pg.evaluate(() => KTLektion.stand()[0] === 0 && KTLektion.gesehen()[0] === 1 && KTLektion.sterne().got === 0 && KTLektion.sterne().fertig === 1), await pg.evaluate(() => ({ stand: KTLektion.stand(), gesehen: KTLektion.gesehen(), sterne: KTLektion.sterne() }))); pr('keine Skriptfehler (Mikrofon)', !pg.err.length, pg.err); })(),
    (async () => { const pg = await seite(1, true); await pg.evaluate(() => document.getElementById('midigo').click()); await los(pg); await pg.waitForFunction(() => __kt.P.active && document.getElementById('micbar').style.display === 'flex', null, { timeout: 15000 }); await pg.waitForTimeout(300);
      await pg.evaluate(() => __p.an()); await pg.waitForTimeout(250); const x = await pg.evaluate(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); for (let i = 0; i < 2; i++) { __p.druck(60, 90); await w(350); } return { an: __kt.P.active, gut: Object.keys(__kt.P.hit).length, t: document.getElementById('toast').textContent }; });
      pr('Einstecken während der Mikrofon-Übung: Tasten zählen sofort', x.an && x.gut >= 2, x); pr('keine Skriptfehler (Einstecken)', !pg.err.length, pg.err); })()
  ].map((p, i) => p.catch(e => pr('Ablauf ' + (i + 1), false, String(e).slice(0, 300)))));
  console.log(rot ? rot + ' Fehler' : 'alles gut'); await b.close(); srv.close(); process.exitCode = rot ? 1 : 0;
});
