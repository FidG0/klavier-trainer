// Die fünf ersten Lektionen von der Einführung bis zum ersten ganzen Lied. Gespielt wird über ein nachgemachtes E-Piano, App und Auswertung sind echt.
// node -r ./tests/werkbank/schnell.js tests/lektionen/lektionen.js [App-Ordner]     eigener Server, Exit 1 bei Fehler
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
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  const c = await b.newContext({ viewport: { width: 384, height: 782 }, serviceWorkers: 'block' }), pg = await c.newPage(), err = []; pg.on('pageerror', e => err.push(String(e))); await pg.addInitScript(PIANO);
  const karte = n => pg.waitForFunction(n => { const k = document.querySelector('#lkarte .n'); return k && k.textContent.indexOf('Lektion ' + n + ' von 5') >= 0; }, n, { timeout: 30000 });
  try {
    await pg.goto('http://localhost:' + srv.address().port + '/index.html'); await pg.waitForSelector('#splash', { state: 'detached', timeout: 60000 }); await pg.waitForSelector('#onb:not([hidden])');
    await pg.evaluate(() => document.getElementById('onbgo').click()); await karte(1); pr('Einführung, Anfänger: startet mit Lektion 1', true);
    pr('Lektion ist kein eigenes Stück', await pg.evaluate(() => !JSON.parse(localStorage.getItem('kt:lib') || '[]').length));
    /* erst anhören, danach kommt die Karte wieder */
    await pg.click('#lkarte .go'); await pg.click('#lkarte .lk-h'); pr('Anhören spielt ab', await pg.waitForFunction(() => !document.querySelector('video').paused).then(() => true)); await karte(1);
    pr('nach dem Anhören kommt die Karte wieder', await pg.textContent('#lkarte .go') === 'Jetzt spielen');
    await pg.evaluate(() => { __p.an(); }); await pg.evaluate(async () => { __kt.ui.openPractice(); document.getElementById('midigo').click(); await new Promise(r => setTimeout(r, 80)); });
    for (let n = 1; n <= 5; n++) {
      await karte(n); while (await pg.textContent('#lkarte .go') !== 'Jetzt spielen') await pg.click('#lkarte .go'); await pg.click('#lkarte .go');
      const x = await pg.evaluate(async n => { const P = __kt.P, w = ms => new Promise(r => setTimeout(r, ms)); await w(200); const ev = P.ev, m = P.mode, L = document.body.innerText.indexOf('Lernweg') >= 0;
        for (let j = 0; j < ev.length; j++) { for (let q = 0; q < 60 && (document.getElementById('mstat').textContent || '').indexOf('Ton ' + (j + 1) + ' ') !== 0; q++) await w(25); await w(n === 5 ? 130 : 60); if (n === 2 && j === 1) { __p.druck(ev[j].ps[0] + 1); await w(140); } for (const p of ev[j].ps) __p.druck(p, 90); }
        await w(900); return { ton: ev.length, art: m, gut: Object.keys(P.hit).length, titel: document.getElementById('rtitle').textContent, knopf: document.getElementById('rnext').textContent, zu: document.getElementById('rdone').textContent, da: document.getElementById('resc').style.display, stufe: document.getElementById('stufebtn').style.display, st: KTLektion.stand() }; }, n);
      pr('Lektion ' + n, x.da === 'flex' && x.art === 'wait' && x.gut === x.ton - (n === 2 ? 1 : 0) && /geschafft/.test(x.titel) && /^(Nächste|Weiter)/.test(x.knopf) && x.stufe === 'none' && x.st[n - 1] > 0, x);
      if (n === 3) { await pg.evaluate(() => document.getElementById('rdone').click()); await pg.waitForSelector('#lkhome', { timeout: 5000 }); pr('Startseite: weiter mit Lektion 4', /Weiter mit Lektion 4/.test(await pg.textContent('#lkhome'))); await pg.click('#lkhome .lk-los'); }
      else await pg.evaluate(() => document.getElementById('rnext').click());
    }
    /* 26.12. (Paket Erste Minuten): nach Lektion 5 kommt einmal die Abschlussseite, ihr großer Knopf führt zum ersten Lied */
    await pg.waitForSelector('#lkende', { timeout: 5000 }); pr('nach Lektion 5: Abschlussseite mit drei Punkten und Abzeichen', await pg.evaluate(() => document.querySelectorAll('#lkende li').length === 3 && !!document.querySelector('#lkende svg.lke-o') && /Alle meine Entchen/.test(document.querySelector('#lkende .go').textContent)));
    await pg.click('#lkende .go');
    await pg.waitForFunction(() => /entchen/.test(__kt.S.songId) && __kt.S.notes.length > 5, null, { timeout: 30000 }); pr('danach: Alle meine Entchen, leicht', await pg.evaluate(() => __kt.S.stufe) === 1);
    await pg.waitForSelector('#lkarte.lk-lied', { timeout: 8000 }); pr('das Lied hat wieder Teile und Stufen, und eine Karte wie die Lektionen', await pg.evaluate(() => document.getElementById('stufebtn').style.display !== 'none' && /Dein erstes Lied/.test(document.getElementById('lkarte').textContent) && document.querySelector('#lkarte .go').textContent === 'Jetzt spielen'));
    await pg.evaluate(() => { __ktImp.showHome(); }); pr('alle geschafft: Karte bleibt und zeigt das erste Lied', /Dein erstes Lied/.test(await pg.textContent('#lkhome')) && /Alle meine Entchen/.test(await pg.textContent('#lkhome')));
    await pg.evaluate(() => KTLektion.oeffnen(2)); await karte(2); pr('Zurück aus der Karte führt zur Startseite', await pg.evaluate(async () => { const a = ktBack(); await new Promise(r => setTimeout(r, 900)); return a && document.body.classList.contains('home-on') && !document.getElementById('lkarte'); }));
    pr('keine Skriptfehler', !err.length, err);
  } catch (e) { pr('Ablauf', false, String(e).slice(0, 400)); pr('Skriptfehler', !err.length, err); await pg.screenshot({ path: '/tmp/lekt-fehler.png' }); }
  console.log(rot ? rot + ' Fehler' : 'alles gut'); await b.close(); srv.close(); process.exitCode = rot ? 1 : 0;
});
