// Spielansicht und Üben (Paket B1, 26.12.2026): Handwechsel in laufender Übung, Bedienung im Hochformat, letzter Ton der Lektion,
// Lektion erst ab einem Stern geschafft, Ergebnis-Karte beim Mitspielen. Gespielt wird über ein nachgemachtes E-Piano, App und Auswertung sind echt.
// node -r ./tests/werkbank/schnell.js tests/spiel-26-12/spiel.js [App-Ordner]     eigener Server, Exit 1 bei Fehler. Mit einem alten Stand als Ordner wird es rot.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const R = path.resolve(process.argv[2] || path.join(__dirname, '..', '..')), TYP = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json', '.wasm': 'application/wasm', '.webmanifest': 'application/json' };
const srv = http.createServer((q, a) => { const f = path.join(R, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); if (!f.startsWith(R) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { a.statusCode = 404; a.end(); return; } a.setHeader('Content-Type', TYP[path.extname(f)] || 'application/octet-stream'); a.end(fs.readFileSync(f)); });
let rot = 0; const pr = (n, ok, x) => { if (!ok) rot++; console.log(ok ? 'ok    ' : 'FEHLER', n, ok && !process.env.KT_LAUT ? '' : JSON.stringify(x)); };
const PIANO = () => {
  localStorage.setItem('kt:bsp:tipps', '1'); localStorage.setItem('kt:onb', '1');
  const ein = new Map(), acc = { inputs: ein, onstatechange: null }, geraet = { name: 'Testpiano MIDI 1', state: 'connected', onmidimessage: null };
  navigator.requestMIDIAccess = () => Promise.resolve(acc);
  navigator.mediaDevices.getUserMedia = () => Promise.reject(new DOMException('x', 'NotAllowedError'));
  window.__p = { an: () => { ein.set('1', geraet); acc.onstatechange && acc.onstatechange(); },
    druck: (p, ms) => { geraet.onmidimessage({ data: [0x90, p, 80], timeStamp: performance.now(), target: geraet }); setTimeout(() => geraet.onmidimessage({ data: [0x80, p, 0], timeStamp: performance.now(), target: geraet }), ms || 120); } };
  /* spielt wie ein Mensch am E-Piano: Warten drückt den verlangten Ton, Mitspielen jeden Ton im Takt. fehler: Anteil falscher Töne */
  /* Übung über das Übungsblatt starten, wie ein Nutzer: Art wählen, Schalter stellen, Teil und Hand, Startknopf */
  window.__ueben = (sec, hand, art, auto) => { const $ = i => document.getElementById(i); __kt.ui.openPractice(); document.querySelector('#pmodes button[data-m="' + art + '"]').click();
    [['pauto', !!auto], ['pcount', false]].forEach(q => { if ($(q[0]).classList.contains('on') !== q[1]) $(q[0]).click(); }); $('pgo').dataset.s = sec; $('pgo').dataset.h = hand; $('pgo').click(); };
  window.__bot = (o) => { o = o || {}; let last = -1, lastT = 0, done = null, ref = null, z = 7; const rnd = () => (z = (z * 73 + 41) % 9973) / 9973; clearInterval(window.__botT);
    window.__botT = setInterval(() => { const K = window.__kt, M = K.M, P = K.P, v = document.getElementById('v'); if (!P.active || P.fin) return;
      if (P.mode === 'play') { if (v.paused) return; if (P.ev !== ref) { ref = P.ev; done = {}; } const t = v.currentTime; for (const e of P.ev) { if (done[e.k] || t < e.t) continue; done[e.k] = 1; if (t > e.t + 0.4) continue; if (o.fehler && rnd() < o.fehler) { window.__p.druck(e.ps[0] + 1, 100); continue; } e.ps.forEach(p => window.__p.druck(p, 110)); } return; }
      if (P.mode !== 'wait' || !M.on || !M.E || !M.E.length) return; const i = M.i, jetzt = performance.now(); if (i === last && jetzt - lastT < 500) return; if (o.bis != null && Object.keys(P.hit).length + Object.keys(P.bad).length >= o.bis) return; last = i; lastT = jetzt;
      if (o.fehler && rnd() < o.fehler) { window.__p.druck(M.E[0] + 1, 100); return; } M.E.forEach(p => window.__p.druck(p, 110)); }, 20); };
};
srv.listen(0, async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  const c = await b.newContext({ viewport: { width: 384, height: 782 }, hasTouch: true, serviceWorkers: 'block' }), pg = await c.newPage(), err = []; pg.on('pageerror', e => err.push(String(e))); await pg.addInitScript(PIANO);
  const w = ms => pg.waitForTimeout(ms), js = (f, a) => pg.evaluate(f, a);
  const karte = n => pg.waitForFunction(n => { const k = document.querySelector('#lkarte .n'); return k && k.textContent.indexOf('Lektion ' + n + ' von 5') >= 0; }, n, { timeout: 30000 });
  const res = () => js(() => ({ da: document.getElementById('resc').style.display === 'flex', titel: document.getElementById('rtitle').textContent, pct: document.getElementById('rpct').textContent, knopf: document.getElementById('rnext').textContent, nochmal: document.getElementById('ragain').textContent, win: document.getElementById('resc').classList.contains('win'), lekt: localStorage.getItem('kt:lekt'), hand: __kt.P.hand, fokus: __kt.S.focus, aktiv: __kt.P.active }));
  const stueck = async (id, st) => { await js(([id, st]) => { __ktImp.showHome(); KTSammlung.oeffnen(id, st); }, [id, st]); await pg.waitForFunction(id => !__kt.S.demo && __kt.S.songId.indexOf(id) >= 0 && __kt.S.notes.length > 5 && document.getElementById('v').readyState >= 1 && !document.body.classList.contains('home-on'), id, { timeout: 30000 }); await w(600); };
  const sichtbar = () => js(() => ['controls', 'focus'].map(i => { const e = document.getElementById(i); return getComputedStyle(e).display !== 'none' && e.getBoundingClientRect().height > 20; }).every(Boolean));
  try {
    await pg.goto('http://localhost:' + srv.address().port + '/index.html'); await pg.waitForSelector('#splash', { state: 'detached', timeout: 60000 });
    await js(() => { __p.an(); }); await js(async () => { __kt.ui.openPractice(); document.getElementById('midigo').click(); await new Promise(r => setTimeout(r, 120)); document.getElementById('psheet').style.display = 'none'; });

    /* ---- F1: Handwechsel in laufender Übung (Lektion) ---- */
    await js(() => KTLektion.oeffnen(1)); await karte(1); await pg.click('#lkarte .go'); await pg.click('#lkarte .go'); await pg.waitForFunction(() => __kt.P.active && __kt.M.on && __kt.M.E.length); await w(300);
    await pg.tap('#focus button[data-f="L"]', { force: true }); await w(900); let x = await res();
    pr('F1 Lektion: Tipp auf „Links“ mitten in der Übung beendet sie nicht und speichert nichts', !x.da && x.fokus === 'R' && x.hand === 'R' && x.aktiv && !/[1-3]/.test(x.lekt || ''), x);
    pr('F1 Lektion: Handwahl ist sichtbar gesperrt', await js(() => document.getElementById('focus').classList.contains('zu') && document.querySelector('#focus button[data-f="L"]').getAttribute('aria-disabled') === 'true'));

    /* ---- N2 und F13: letzter Ton überspringen gibt ein Ergebnis, 0 Sterne ist nicht geschafft ---- */
    for (let i = 0; i < 5; i++) { await pg.tap('#next'); await w(350); } await w(900); x = await res();
    pr('N2 Lektion: „Weiter“ am letzten Ton endet mit einem Ergebnis statt in der Sackgasse', x.da, x);
    pr('F13 Lektion: 0 Sterne heißt nicht geschafft, die Karte bietet „Nochmal“ an', x.da && !/geschafft/.test(x.titel) && /Nochmal/.test(x.knopf) && !x.win && !/[1-3]/.test(x.lekt || ''), x);
    pr('F13 Startseite: Lektion 1 bleibt offen', await js(() => KTLektion.stand()[0] === 0 && /Lektion 1/.test(KTLektion.karte())));
    await pg.tap('#rnext'); await pg.waitForFunction(() => __kt.P.active && !__kt.P.fin && __kt.M.E.length); await js(() => __bot()); await pg.waitForFunction(() => document.getElementById('resc').style.display === 'flex', null, { timeout: 20000 }); x = await res();
    pr('F13 Lektion: richtig gespielt ist geschafft, mit Sternen', /Lektion 1 geschafft/.test(x.titel) && x.win && /^\[3,0,0,0,0\]$/.test(x.lekt) && /Nächste Lektion/.test(x.knopf), x);
    await js(() => { clearInterval(window.__botT); localStorage.setItem('kt:lekt', '[1,1,0,0,0]'); }); await pg.tap('#ragain'); await pg.waitForFunction(() => __kt.P.active && !__kt.P.fin && __kt.M.E.length); for (let i = 0; i < 5; i++) { await pg.tap('#next'); await w(350); } await w(900); x = await res();
    pr('F13 alte Einträge bleiben: eine früher geschaffte Lektion verliert nichts', x.da && x.lekt === '[1,1,0,0,0]', x);
    /* Play im Warten bis zum Ende des Stücks: auch dann steht ein Ergebnis */
    await pg.tap('#rnext'); await pg.waitForFunction(() => __kt.P.active && !__kt.P.fin && __kt.M.E.length); await js(() => { __ktImp.play(); }); await pg.waitForFunction(() => document.getElementById('v').ended || document.getElementById('resc').style.display === 'flex', null, { timeout: 30000 }); await w(1200); x = await res();
    pr('N2 Lektion: läuft das Stück im Warten bis zum Ende, steht ein Ergebnis oder die Karte', x.da || await js(() => !!document.getElementById('lkarte')), x);

    /* ---- F1: Handwechsel in Warten und Mitspielen (Sammlungsstück) ---- */
    await js(() => { document.getElementById('rdone').click(); }); await w(900); await stueck('ode', 1);
    for (const art of ['wait', 'play']) {
      await js(art => __ueben(0, 'R', art, false), art); await pg.waitForFunction(() => __kt.P.active && __kt.M.on); const vor = await js(() => ({ k0: __kt.P.k0, k1: __kt.P.k1, n: __kt.P.ev.length, B: __kt.S.B }));
      await js(art => __bot(art === 'wait' ? { bis: 3 } : {}), art); await w(art === 'wait' ? 2200 : 1500);
      await pg.evaluate(() => { const e = document.querySelector('#focus button[data-f="L"]'); if (getComputedStyle(document.getElementById('focus')).display === 'none') document.body.classList.remove('vpclean'); e.click(); }); await w(400);
      const mit = await js(() => ({ fokus: __kt.S.focus, hand: __kt.P.hand, k0: __kt.P.k0, k1: __kt.P.k1, n: __kt.P.ev.length, soll: __kt.M.E.slice(), kopf: document.getElementById('sub') ? document.getElementById('sub').textContent : '' }));
      await js(() => __bot()); await pg.waitForFunction(() => document.getElementById('resc').style.display === 'flex', null, { timeout: 40000 }); x = await res(); const st = await js(() => { const k = Object.keys(localStorage).find(k => /^kt:prog:.*ode/.test(k)); return k ? JSON.parse(localStorage.getItem(k)).st : {}; });
      pr('F1 ' + (art === 'wait' ? 'Warten' : 'Mitspielen') + ': Tipp auf „Links“ ändert weder Hand noch Töne der laufenden Übung', mit.fokus === 'R' && mit.hand === 'R' && mit.k0 === vor.k0 && mit.k1 === vor.k1 && mit.n === vor.n && /Rechte Hand/.test(x.titel) && !Object.keys(st).some(k => /L$|B$/.test(k)), { vor, mit, x, st });
      await js(() => { document.getElementById('rdone').click(); document.getElementById('psheet').style.display = 'none'; }); await w(300);
    }

    /* ---- F9 und N18: Ergebnis beim Mitspielen wiederholt nicht mehr nach 4 s von selbst ---- */
    await js(() => { __ueben(0, 'R', 'play', true); __bot(); }); await pg.waitForFunction(() => document.getElementById('resc').style.display === 'flex', null, { timeout: 40000 }); await w(1000); x = await res(); await w(4500); let y = await res();
    pr('F9 Mitspielen, 3 Sterne: die Karte bleibt stehen und zählt nicht herunter', /100/.test(x.pct) && y.da && !/\(\d\)/.test(y.nochmal), [x, y]);
    await js(() => { clearInterval(window.__botT); document.getElementById('ragain').click(); __bot({ fehler: 0.35 }); }); await w(600); await pg.waitForFunction(() => document.getElementById('resc').style.display === 'flex', null, { timeout: 40000 }); await w(1000); x = await res(); await w(4500); y = await res();
    pr('F9 Mitspielen, weniger als 3 Sterne: nach 5 s steht die Karte noch', !/100/.test(x.pct) && y.da, [x, y]);
    const zaehlt = await js(() => /\(\d\)/.test(document.getElementById('ragain').textContent) || /gleich/.test(document.getElementById('resc').innerText));
    if (zaehlt) { await pg.tap('#rdet'); await w(9000); y = await res(); pr('F9 Mitspielen: eine Berührung der Karte hält den Zähler an', y.da && !/\(\d\)/.test(y.nochmal), y); }
    else pr('F9 Mitspielen: zweites Ergebnis der Sitzung zählt herunter', false, y);
    await js(() => { clearInterval(window.__botT); document.getElementById('rdone').click(); document.getElementById('psheet').style.display = 'none'; KTCore.pracStop(); }); await w(300);

    /* ---- F2 und N3: Bedienung im Hochformat ---- */
    await js(() => { document.getElementById('v').currentTime = 0; }); await pg.tap('#play'); await w(2300);
    pr('F2 Vorbedingung: beim Abspielen ist die Bedienung ausgeblendet', !(await sichtbar()));
    pr('F2 beim Abspielen bleibt ein sichtbarer Knopf zum Anhalten', await js(() => { const e = document.getElementById('vppause'); if (!e) return false; const r = e.getBoundingClientRect(); return getComputedStyle(e).display !== 'none' && r.width >= 44 && r.height >= 44 && r.top >= 0 && r.right <= innerWidth; }));
    await pg.touchscreen.tap(190, 250); await w(400); const a1 = await sichtbar(), p1 = await js(() => document.getElementById('v').paused); await w(3000); const a2 = await sichtbar(); await w(1600); const a3 = await sichtbar();
    pr('F2 Tipp auf die obere Bildhälfte zeigt die Bedienung, ohne anzuhalten', a1 && !p1, { a1, p1 });
    pr('F2 die Bedienung bleibt mindestens 4 Sekunden und geht danach wieder', a2 && !a3, { a2, a3 });
    await pg.touchscreen.tap(190, 250); await w(300); await pg.tap('#play'); await w(5200);
    pr('F2 in Pause bleibt die Bedienung dauerhaft', await sichtbar() && await js(() => document.getElementById('v').paused));
    await pg.tap('#play'); await w(2300); await js(() => document.getElementById('vppause').click()); await w(400);
    pr('F2 der kleine Knopf hält an und zeigt die Bedienung', await sichtbar() && await js(() => document.getElementById('v').paused));

    /* ---- kleinere Funde: Wörter, Schleife, Beenden, Bedienhilfe ---- */
    const meld = () => js(() => { const e = document.getElementById('toast'); return getComputedStyle(e).display === 'none' ? '' : e.textContent; }), ab = () => js(() => ({ A: __kt.S.A, B: __kt.S.B, an: __kt.S.loopOn, t: document.getElementById('v').currentTime }));
    pr('F41 der Abspielknopf heißt beim Stehen „Abspielen“', await js(() => document.getElementById('play').getAttribute('aria-label')) === 'Abspielen');
    await pg.tap('#play'); await w(500); pr('F41 und beim Spielen „Pause“', await js(() => document.getElementById('play').getAttribute('aria-label')) === 'Pause');
    await pg.tap('#setbtn'); await w(400); pr('F52 Einstellungen öffnen hält das Stück an', await js(() => document.getElementById('v').paused && getComputedStyle(document.getElementById('sheet')).display !== 'none')); await js(() => { document.getElementById('sheet').style.display = 'none'; });
    await pg.tap('#stepmode'); await w(200); x = await meld(); await pg.tap('#stepmode'); await w(200); y = await meld(); pr('F29 „Schritt“ meldet nicht mehr „Warten“', x && y && !/Warten/.test(x + y) && /Schritt/.test(x) && /Schritt/.test(y), [x, y]);
    await js(() => { document.getElementById('v').currentTime = 0; localStorage.removeItem('kt:ab:erkl'); }); await w(300); await pg.tap('#setA'); await w(200); x = await meld(); await pg.tap('#setB'); await w(200); y = await meld(); let z = await ab();
    pr('N36 der erste Tipp auf A erklärt A und B', /Anfang/.test(x) && /B/.test(x), x);
    pr('F23 B an derselben Stelle wie A gibt keine Schleife der Länge 0', z.A != null && z.B == null && !z.an && /hinter A/.test(y), [z, y]);
    await js(() => { document.getElementById('v').currentTime = 4; }); await w(400); await pg.tap('#setB'); await w(200); z = await ab(); pr('F23 B hinter A wird angenommen, die Schleife ist an', z.B > z.A + 0.4 && z.an, z);
    await js(() => { document.getElementById('v').currentTime = 2; }); await w(400); await pg.tap('#setA'); await w(200); const z2 = await ab(); pr('eigene Schleife: A lässt sich nachstellen', Math.abs(z2.A - 2) < 0.3 && z2.B === z.B, z2);
    /* F43, F22: in der Übung stehen A und B fest, danach ist die eigene Schleife wieder da, „Beenden“ beendet die Übung */
    await js(() => __ueben(1, 'R', 'watch', false)); await pg.waitForFunction(() => __kt.P.active); await w(300); const u1 = await ab();
    await pg.evaluate(() => { document.body.classList.remove('vpclean'); document.getElementById('setA').click(); document.getElementById('setB').click(); document.getElementById('loopT').click(); }); await w(200); const u2 = await ab();
    pr('F43 A, B und Schleife lassen sich in der Übung nicht verstellen', u1.A === u2.A && u1.B === u2.B && u2.an && u1.A !== z2.A, [u1, u2]);
    await js(() => { document.getElementById('endbtn').click(); }); await w(1200); x = await js(() => ({ aktiv: __kt.P.active, heim: document.body.classList.contains('home-on'), A: __kt.S.A, B: __kt.S.B, zu: document.getElementById('focus').classList.contains('zu') }));
    pr('F22 „Beenden“ beendet die Übung, die eigene Schleife ist wieder da', !x.aktiv && x.heim && !x.zu && Math.abs(x.A - z2.A) < 0.01 && x.B === z2.B, x);
    pr('keine Skriptfehler', !err.length, err);
  } catch (e) { pr('Ablauf', false, String(e).slice(0, 500)); pr('Skriptfehler', !err.length, err); }
  console.log(rot ? rot + ' Fehler' : 'alles gut'); await b.close(); srv.close(); process.exitCode = rot ? 1 : 0;
});
