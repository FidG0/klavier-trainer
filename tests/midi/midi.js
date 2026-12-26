// E-Piano per Kabel: gespieltes Piano ist nachgemacht (navigator.requestMIDIAccess), App und Auswertung sind echt.
// node tests/midi/midi.js [App-Ordner]     eigener Server, Exit 1 bei Fehler
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const R = path.resolve(process.argv[2] || path.join(__dirname, '..', '..')), TYP = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json', '.wasm': 'application/wasm', '.webmanifest': 'application/json' };
const srv = http.createServer((q, a) => { const f = path.join(R, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); if (!f.startsWith(R) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { a.statusCode = 404; a.end(); return; } a.setHeader('Content-Type', TYP[path.extname(f)] || 'application/octet-stream'); a.end(fs.readFileSync(f)); });
let rot = 0; const pr = (n, ok, x) => { if (!ok) rot++; console.log(ok ? 'ok    ' : 'FEHLER', n, x === undefined ? '' : JSON.stringify(x)); };
const PIANO = () => {
  localStorage.setItem('kt:onb', '1'); localStorage.setItem('kt:bsp:tipps', '1');
  const ein = new Map(), acc = { inputs: ein, onstatechange: null }, geraet = { name: 'Testpiano MIDI 1', state: 'connected', onmidimessage: null };
  navigator.requestMIDIAccess = () => { window.__gefragt = (window.__gefragt || 0) + 1; return Promise.resolve(acc); };
  navigator.mediaDevices.getUserMedia = () => { window.__mikro = 1; return Promise.reject(new DOMException('x', 'NotAllowedError')); };
  window.__p = { an: () => { ein.set('1', geraet); acc.onstatechange && acc.onstatechange(); }, aus: () => { ein.delete('1'); acc.onstatechange && acc.onstatechange(); },
    druck: (p, ms) => { geraet.onmidimessage({ data: [0x90, p, 80], timeStamp: performance.now(), target: geraet }); setTimeout(() => geraet.onmidimessage({ data: [0x80, p, 0], timeStamp: performance.now(), target: geraet }), ms || 120); } };
};
srv.listen(0, async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  const seite = async (id) => { const c = await b.newContext({ viewport: { width: 384, height: 782 }, serviceWorkers: 'block' }), pg = await c.newPage(); pg.err = []; pg.on('pageerror', e => pg.err.push(String(e))); await pg.addInitScript(PIANO);
    await pg.goto('http://localhost:' + srv.address().port + '/index.html'); await pg.waitForSelector('#splash', { state: 'detached', timeout: 60000 }); await pg.evaluate(id => KTSammlung.oeffnen(id), id); await pg.waitForFunction(() => !__kt.S.demo && __kt.S.notes.length > 5 && __kt.SEC().length > 0, null, { timeout: 60000 });
    await pg.evaluate(async () => { document.getElementById('midigo').click(); await new Promise(r => setTimeout(r, 50)); }); return pg; };
  /* spielt den ersten Teil so, wie die App ihn zeigt. art: gut, oktave (immer eine Oktave daneben), gerollt (Akkorde nacheinander), takt (Mitspielen im Takt) */
  const spielen = (pg, art) => pg.evaluate(async art => {
    const P = __kt.P, S = __kt.S, w = ms => new Promise(r => setTimeout(r, ms)), t0 = performance.now(); __kt.pracStart(0, art === 'gerollt' ? 'B' : 'R', art === 'takt' ? 'play' : 'wait'); await w(100);
    const ev = P.ev, erst = ev.length; if (art === 'takt') { const da = {}; while (P.active && !P.fin && performance.now() - t0 < 45000) { const t = document.querySelector('video').currentTime + __kt.S.set.sync / 1000; ev.forEach((e, j) => { if (!da[j] && !S.demo && t >= e.t - 0.01 && !document.querySelector('video').paused) { da[j] = 1; e.ps.forEach(p => __p.druck(p)); } }); await w(4); } }
    else for (let j = 0; j < ev.length && performance.now() - t0 < 45000; j++) {
      const e = ev[j]; if (j) await w(Math.min(900, Math.max(60, (ev[j].t - ev[j - 1].t) * 1000)));
      for (const p of e.ps) { __p.druck(art === 'oktave' ? p + 12 : p); if (art === 'gerollt') await w(60); }
      if (art === 'oktave' && j > 5) break;
    }
    await w(900); const g = Object.keys(P.hit).length, bad = Object.keys(P.bad).length; return { ton: erst, richtig: g, falsch: bad, fertig: !!P.fin, karte: document.getElementById('resc').style.display === 'flex', stern: document.querySelectorAll('#rstars .on').length, mikro: !!window.__mikro, sek: +((performance.now() - t0) / 1000).toFixed(1) };
  }, art);
  await Promise.all([
    (async () => { const pg = await seite('ode'); pr('ohne Piano: Hinweis statt Fehler', /Noch kein E-Piano/.test(await pg.textContent('#midiinfo')), await pg.textContent('#midiinfo'));
      await pg.evaluate(() => __p.an()); pr('Einstecken wird erkannt', /Testpiano ist verbunden/.test(await pg.textContent('#midiinfo')) && await pg.textContent('#pmodes .mtag.mic') === 'mit E-Piano', await pg.textContent('#midiinfo'));
      const x = await spielen(pg, 'gut'); pr('Warten: alles richtig gespielt gibt 3 Sterne, ohne Mikrofon', x.fertig && x.richtig === x.ton && !x.falsch && x.stern === 3 && !x.mikro, x);
      await pg.evaluate(() => { document.getElementById('resc').style.display = 'none'; __kt.pracStart(0, 'R', 'wait'); }); await pg.waitForTimeout(200); await pg.evaluate(() => __p.aus()); await pg.waitForTimeout(100);
      pr('Ausstecken beendet die Übung sauber', !(await pg.evaluate(() => __kt.P.active)) && /Mikrofon/.test(await pg.textContent('#toast')), await pg.textContent('#toast')); pr('keine Skriptfehler (Warten)', !pg.err.length, pg.err); })(),
    (async () => { const pg = await seite('ode'); await pg.evaluate(() => __p.an()); const x = await spielen(pg, 'oktave'); pr('Oktave daneben zählt nie', x.richtig === 0 && x.falsch > 0 && !x.fertig, x); pr('Text nennt die falsche Taste', /Gehört|Falsch|Gedrückt/.test(await pg.textContent('#micbar')), (await pg.textContent('#micbar')).trim().slice(0, 90)); })(),
    (async () => { const pg = await seite('menuett'); await pg.evaluate(() => __p.an()); const x = await spielen(pg, 'gerollt'); pr('Griffe nacheinander gedrückt zählen als Griff', x.fertig && x.richtig >= x.ton * 0.95, x); pr('keine Skriptfehler (Griffe)', !pg.err.length, pg.err); })(),
    (async () => { const pg = await seite('ode'); await pg.evaluate(() => __p.an()); const x = await spielen(pg, 'takt'); pr('Mitspielen im Takt: alles getroffen', x.fertig && x.richtig >= x.ton * 0.95, x); const d = await pg.evaluate(() => __kt.P.offs.map(o => +o.toFixed(3))); pr('Zeiten genau, höchstens 60 ms daneben', d.length > 3 && d.every(o => Math.abs(o) < 0.06), d); pr('keine Skriptfehler (Takt)', !pg.err.length, pg.err); })()
  ].map(p => p.catch(e => pr('Ablauf', false, String(e).slice(0, 300)))));
  console.log(rot ? rot + ' Fehler' : 'alles gut'); await b.close(); srv.close(); process.exitCode = rot ? 1 : 0;
});
