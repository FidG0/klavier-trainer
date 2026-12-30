// E-Piano per Kabel: gespieltes Piano ist nachgemacht (navigator.requestMIDIAccess), App und Auswertung sind echt.
// node tests/midi/midi.js [App-Ordner]     eigener Server, Exit 1 bei Fehler. KT_NUR=neu: nur die Zeilen vom 27.12. (falsche Töne am Kabel). Alle Stücke und Spielweisen ohne Browser: node tests/midi/kabel.js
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
    druck: (p, ms, ts) => { geraet.onmidimessage({ data: [0x90, p, 80], timeStamp: ts || performance.now(), target: geraet });   /* ts: Zeitstempel des Pianos, wenn die Seite den Druck verspätet abschickt */ setTimeout(() => geraet.onmidimessage({ data: [0x80, p, 0], timeStamp: performance.now(), target: geraet }), ms || 120); } };
};
srv.listen(0, async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  const seite = async (id) => { const c = await b.newContext({ viewport: { width: 384, height: 782 }, serviceWorkers: 'block' }), pg = await c.newPage(); pg.err = []; pg.on('pageerror', e => pg.err.push(String(e))); await pg.addInitScript(PIANO);
    await pg.goto('http://localhost:' + srv.address().port + '/index.html'); await pg.waitForSelector('#splash', { state: 'detached', timeout: 60000 }); await pg.evaluate(id => KTSammlung.oeffnen(id), id); await pg.waitForFunction(() => !__kt.S.demo && __kt.S.notes.length > 5 && __kt.SEC().length > 0, null, { timeout: 60000 });
    await pg.evaluate(async () => { document.getElementById('midigo').click(); await new Promise(r => setTimeout(r, 50)); }); return pg; };
  /* spielt den ersten Teil so, wie die App ihn zeigt. art: gut, oktave (immer eine Oktave daneben), gerollt (Akkorde nacheinander), takt (Mitspielen im Takt) */
  /* Die drei falschen Spielweisen im Takt schicken jeden Druck mit dem Zeitstempel, zu dem er fällig war: Hängt die Seite unter Rechnerlast, landet der falsche Ton sonst zufällig auf dem Nachbargriff und zählt zu Recht */
  /* 27.12.2026: takt-halb (alles einen Halbton zu hoch), takt-okt (alles eine Oktave zu hoch), takt-fehlt (in jedem Griff aus mehreren Tönen fehlt einer), halb (Warten, immer einen Halbton daneben). hand: welche Hand geübt wird */
  const spielen = (pg, art, hand) => pg.evaluate(async ([art, hand]) => {
    const P = __kt.P, S = __kt.S, w = ms => new Promise(r => setTimeout(r, ms)), t0 = performance.now(), TAKT = /^takt/.test(art), DP = art === 'takt-halb' ? 1 : art === 'takt-okt' ? 12 : 0; __kt.pracStart(0, hand || (art === 'gerollt' ? 'B' : 'R'), TAKT ? 'play' : 'wait'); await w(100);
    const ev = P.ev, erst = ev.length; if (TAKT) { const da = {}; while (P.active && !P.fin && performance.now() - t0 < 45000) { const t = document.querySelector('video').currentTime + __kt.S.set.sync / 1000; ev.forEach((e, j) => { if (!da[j] && !S.demo && t >= e.t - 0.01 && !document.querySelector('video').paused) { da[j] = 1; const ts = art === 'takt' ? 0 : performance.now() - Math.min(900, Math.max(0, t - e.t) / (document.querySelector('video').playbackRate || 1) * 1000); (art === 'takt-fehlt' && e.ps.length > 1 ? e.ps.slice(1) : e.ps).forEach(p => __p.druck(p + DP, 120, ts)); } }); await w(4); } }
    else for (let j = 0; j < ev.length && performance.now() - t0 < 45000; j++) {
      const e = ev[j]; if (j) await w(Math.min(900, Math.max(60, (ev[j].t - ev[j - 1].t) * 1000)));
      /* halb: immer einen Halbton über dem Ton, den die App gerade sucht (M.E), nicht über dem j-ten Ton des Stücks. Nach einem Fehler geht die App im Fluss weiter,
         und in Für Elise (e dis e dis) ist „dis plus Halbton“ dann genau das gesuchte e: Das zählte zu Recht und machte die Zeile je nach Takt des Rechners rot */
      const such = art === 'halb' && __kt.M && __kt.M.E && __kt.M.E.length ? __kt.M.E.slice() : e.ps;
      for (const p of such) { __p.druck(art === 'oktave' ? p + 12 : art === 'halb' ? p + 1 : p); if (art === 'gerollt') await w(60); }
      if ((art === 'oktave' || art === 'halb') && j > 5) break;
    }
    await w(900); const g = Object.keys(P.hit).length, bad = Object.keys(P.bad).length; return { ton: erst, richtig: g, falsch: bad, fertig: !!P.fin, karte: document.getElementById('resc').style.display === 'flex', stern: document.querySelectorAll('#rstars .on').length, mikro: !!window.__mikro, sek: +((performance.now() - t0) / 1000).toFixed(1), mehr: ev.filter(e => e.ps.length > 1).length, mehrGut: ev.filter((e, j) => e.ps.length > 1 && P.hit[j]).length };
  }, [art, hand]);
  if (process.env.KT_NUR !== 'neu') for (const f of [   /* 30.12.: nacheinander, vier Seiten zugleich zeichneten so langsam, dass Takt und Griffe rot wurden */
    async () => { const pg = await seite('ode'); pr('ohne Piano: Hinweis statt Fehler', /Noch kein E-Piano/.test(await pg.textContent('#midiinfo')), await pg.textContent('#midiinfo'));
      await pg.evaluate(() => __p.an()); pr('Einstecken wird erkannt', /Testpiano ist verbunden/.test(await pg.textContent('#midiinfo')) && await pg.textContent('#pmodes .mtag.mic') === 'mit E-Piano', await pg.textContent('#midiinfo'));
      const x = await spielen(pg, 'gut'); pr('Warten: alles richtig gespielt gibt 3 Sterne, ohne Mikrofon', x.fertig && x.richtig === x.ton && !x.falsch && x.stern === 3 && !x.mikro, x);
      await pg.evaluate(() => { document.getElementById('resc').style.display = 'none'; __kt.pracStart(0, 'R', 'wait'); }); await pg.waitForTimeout(200); await pg.evaluate(() => __p.aus()); await pg.waitForTimeout(100);
      pr('Ausstecken beendet die Übung sauber', !(await pg.evaluate(() => __kt.P.active)) && /Mikrofon/.test(await pg.textContent('#toast')), await pg.textContent('#toast')); pr('keine Skriptfehler (Warten)', !pg.err.length, pg.err); },
    async () => { const pg = await seite('ode'); await pg.evaluate(() => __p.an()); const x = await spielen(pg, 'oktave'); pr('Oktave daneben zählt nie', x.richtig === 0 && x.falsch > 0 && !x.fertig, x); pr('Text nennt die falsche Taste', /Gehört|Falsch|Gedrückt/.test(await pg.textContent('#micbar')), (await pg.textContent('#micbar')).trim().slice(0, 90)); },
    async () => { const pg = await seite('menuett'); await pg.evaluate(() => __p.an()); const x = await spielen(pg, 'gerollt'); pr('Griffe nacheinander gedrückt zählen als Griff', x.fertig && x.richtig >= x.ton * 0.95, x); pr('keine Skriptfehler (Griffe)', !pg.err.length, pg.err); },
    async () => { const pg = await seite('ode'); await pg.evaluate(() => __p.an()); const x = await spielen(pg, 'takt'); pr('Mitspielen im Takt: alles getroffen', x.fertig && x.richtig >= x.ton * 0.95, x); const d = await pg.evaluate(() => __kt.P.offs.map(o => +o.toFixed(3))); pr('Zeiten genau, höchstens 60 ms daneben', d.length > 3 && d.every(o => Math.abs(o) < 0.06), d); pr('keine Skriptfehler (Takt)', !pg.err.length, pg.err); }
  ]) { await f().catch(e => pr('Ablauf', false, String(e).slice(0, 300))); for (const c of b.contexts()) await c.close(); }   /* offene Seiten zeichnen sonst weiter und bremsen die nächste */
  /* 27.12.2026: Am Kabel darf kein falscher Ton als richtig zählen. Vorher zählte beim Mitspielen im Takt ein falscher Ton, wenn er der Ton des Griffs davor oder danach war
     (Für Elise e dis e, alles einen Halbton zu hoch: f e f, das e traf den Nachbarn). Alle Stücke ohne Browser: node tests/midi/kabel.js. Zweiter Durchgang, damit nicht acht Seiten zugleich laufen */
  await Promise.all([
    (async () => { const pg = await seite('fuer-elise'); await pg.evaluate(() => __p.an()); const x = await spielen(pg, 'takt-halb'); pr('Im Takt alles einen Halbton zu hoch: kein Griff zählt', x.ton > 5 && x.richtig === 0, x); pr('keine Skriptfehler (Halbton im Takt)', !pg.err.length, pg.err); })(),
    (async () => { const pg = await seite('menuett'); await pg.evaluate(() => __p.an()); const x = await spielen(pg, 'takt-okt', 'B'); pr('Im Takt alles eine Oktave zu hoch: kein Griff zählt', x.ton > 5 && x.richtig === 0, x); })(),
    (async () => { const pg = await seite('menuett'); await pg.evaluate(() => __p.an()); const x = await spielen(pg, 'takt-fehlt', 'B'); pr('Im Takt fehlt in jedem Griff ein Ton: kein solcher Griff zählt', x.mehr > 0 && x.mehrGut === 0, x); })(),
    (async () => { const pg = await seite('fuer-elise'); await pg.evaluate(() => __p.an()); const x = await spielen(pg, 'halb'); pr('Warten: Halbton daneben zählt nie', x.richtig === 0 && x.falsch > 0 && !x.fertig, x); })()
  ].map(p => p.catch(e => pr('Ablauf', false, String(e).slice(0, 300)))));
  console.log(rot ? rot + ' Fehler' : 'alles gut'); await b.close(); srv.close(); process.exitCode = rot ? 1 : 0;
});
