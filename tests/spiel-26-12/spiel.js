// Spielansicht und Üben (Paket B1, 26.12.2026): Handwechsel in laufender Übung, Bedienung im Hochformat, letzter Ton der Lektion,
// Lektion erst ab einem Stern geschafft, Ergebnis-Karte beim Mitspielen. Gespielt wird über ein nachgemachtes E-Piano, App und Auswertung sind echt.
// node -r ./tests/werkbank/schnell.js tests/spiel-26-12/spiel.js [App-Ordner]     eigener Server, Exit 1 bei Fehler. Mit einem alten Stand als Ordner wird es rot.
// Jeder Abschnitt lädt die App frisch und fängt seine Fehler selbst: bricht einer ab, laufen die anderen weiter. KT_NUR=ende,warten lässt nur passende Abschnitte laufen.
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
  let pg = null, c = null; const err = [], NUR = (process.env.KT_NUR || '').split(',').filter(Boolean);
  const w = ms => pg.waitForTimeout(ms), js = (f, a) => pg.evaluate(f, a);
  const karte = n => pg.waitForFunction(n => { const k = document.querySelector('#lkarte .n'); return k && k.textContent.indexOf('Lektion ' + n + ' von 5') >= 0; }, n, { timeout: 30000 });
  const res = () => js(() => ({ da: document.getElementById('resc').style.display === 'flex', titel: document.getElementById('rtitle').textContent, pct: document.getElementById('rpct').textContent, knopf: document.getElementById('rnext').textContent, nochmal: document.getElementById('ragain').textContent, win: document.getElementById('resc').classList.contains('win'), lekt: localStorage.getItem('kt:lekt'), hand: __kt.P.hand, fokus: __kt.S.focus, aktiv: __kt.P.active }));
  const stueck = async (id, st) => { await js(([id, st]) => { __ktImp.showHome(); KTSammlung.oeffnen(id, st); }, [id, st]); await pg.waitForFunction(id => !__kt.S.demo && __kt.S.songId.indexOf(id) >= 0 && __kt.S.notes.length > 5 && document.getElementById('v').readyState >= 1 && !document.body.classList.contains('home-on'), id, { timeout: 30000 }); await w(600); };
  const sichtbar = () => js(() => ['controls', 'focus'].map(i => { const e = document.getElementById(i); return getComputedStyle(e).display !== 'none' && e.getBoundingClientRect().height > 20; }).every(Boolean));
  /* ein Abschnitt: frische Seite mit leerem Speicher, E-Piano verbunden. Eine Ausnahme macht nur diesen Abschnitt rot */
  const abschnitt = async (name, f, speicher) => {
    if (NUR.length && !NUR.some(n => name.toLowerCase().indexOf(n.toLowerCase()) >= 0)) return;
    const vorher = err.length;
    try {
      c = await b.newContext({ viewport: { width: 384, height: 782 }, hasTouch: true, serviceWorkers: 'block' }); pg = await c.newPage(); pg.on('pageerror', e => err.push(name + ': ' + String(e))); await pg.addInitScript(PIANO);
      if (speicher) await pg.addInitScript(s => { for (const k in s) localStorage.setItem(k, s[k]); }, speicher);
      await pg.goto('http://localhost:' + srv.address().port + '/index.html'); await pg.waitForSelector('#splash', { state: 'detached', timeout: 60000 });
      await js(() => { __p.an(); }); await js(async () => { __kt.ui.openPractice(); document.getElementById('midigo').click(); await new Promise(r => setTimeout(r, 120)); document.getElementById('psheet').style.display = 'none'; });
      await f();
    } catch (e) { pr(name + ': Ablauf bis zum Ende', false, String(e).slice(0, 400)); }
    pr(name + ': keine Skriptfehler', err.length === vorher, err.slice(vorher));
    try { await js(() => clearInterval(window.__botT)); } catch (e) {} try { await c.close(); } catch (e) {}
  };
  let x, y;
  const meld = () => js(() => { const e = document.getElementById('toast'); return !e || getComputedStyle(e).display === 'none' ? '' : e.textContent; }), ab = () => js(() => ({ A: __kt.S.A, B: __kt.S.B, an: __kt.S.loopOn, t: document.getElementById('v').currentTime }));
  const zeigen = async () => { if (!(await sichtbar())) { await pg.touchscreen.tap(190, 250); await w(350); } };   /* Bedienung holen wie ein Nutzer: ein Tipp auf die Bühne */

  const lektion1 = async () => { await js(() => KTLektion.oeffnen(1)); await karte(1); await pg.click('#lkarte .go'); await pg.click('#lkarte .go'); await pg.waitForFunction(() => __kt.P.active && __kt.M.on && __kt.M.E.length); await w(300); };
  await abschnitt('Lektion Hand', async () => {

    /* ---- F1: Handwechsel in laufender Übung (Lektion) ---- */
    await lektion1();
    /* 26.12. (Paket Erste Minuten, N15): in der Lektion ist die Handwahl ausgeblendet, antippen geht nicht mehr. Der Klick per Skript prüft weiter, dass sie auch dann nichts beendet */
    await pg.evaluate(() => document.querySelector('#focus button[data-f="L"]').click()); await w(900); x = await res();
    pr('F1 Lektion: Klick auf „Links“ mitten in der Übung beendet sie nicht und speichert nichts', !x.da && x.fokus === 'R' && x.hand === 'R' && x.aktiv && !/[1-3]/.test(x.lekt || ''), x);
    pr('F1 Lektion: Handwahl ist gesperrt und in der Lektion nicht zu sehen', await js(() => document.getElementById('focus').classList.contains('zu') && document.querySelector('#focus button[data-f="L"]').getAttribute('aria-disabled') === 'true' && getComputedStyle(document.getElementById('focus')).display === 'none'));
  });

  /* ---- N2 und F13: letzter Ton überspringen gibt ein Ergebnis, 0 Sterne ist nicht geschafft ---- */
  const weiter5 = async () => { for (let i = 0; i < 5; i++) { await js(() => document.getElementById('next').click()); await w(350); } await w(900); };   /* Klick statt Tipp: liegt auf dem alten Stand schon eine Karte darüber, bricht der Abschnitt nicht ab */
  await abschnitt('Lektion letzter Ton', async () => {
    await lektion1(); await weiter5(); x = await res();
    pr('N2 Lektion: „Weiter“ am letzten Ton endet mit einem Ergebnis statt in der Sackgasse', x.da, x);
    pr('F13 Lektion: 0 Sterne heißt nicht geschafft, die Karte bietet „Nochmal“ an', x.da && !/geschafft/.test(x.titel) && /Nochmal/.test(x.knopf) && !x.win && !/[1-3]/.test(x.lekt || ''), x);
    pr('F13 Startseite: Lektion 1 bleibt offen', await js(() => KTLektion.stand()[0] === 0 && /Lektion 1/.test(KTLektion.karte())));
  });
  await abschnitt('Lektion geschafft', async () => {
    await lektion1(); await js(() => __bot()); await pg.waitForFunction(() => document.getElementById('resc').style.display === 'flex', null, { timeout: 20000 }); x = await res();
    pr('F13 Lektion: richtig gespielt ist geschafft, mit Sternen', /Lektion 1 geschafft/.test(x.titel) && x.win && /^\[3,0,0,0,0\]$/.test(x.lekt) && /Nächste Lektion/.test(x.knopf), x);
    await js(() => { clearInterval(window.__botT); localStorage.setItem('kt:lekt', '[1,1,0,0,0]'); }); await pg.tap('#ragain'); await pg.waitForFunction(() => __kt.P.active && !__kt.P.fin && __kt.M.E.length); await weiter5(); x = await res();
    pr('F13 alte Einträge bleiben: eine früher geschaffte Lektion verliert nichts', x.da && x.lekt === '[1,1,0,0,0]', x);
  });
  /* Play im Warten bis zum Ende des Stücks: auch dann steht ein Ergebnis */
  await abschnitt('Lektion Play', async () => {
    await lektion1(); await js(() => { __ktImp.play(); }); await pg.waitForFunction(() => document.getElementById('v').ended || document.getElementById('resc').style.display === 'flex', null, { timeout: 30000 }); await w(1200); x = await res();
    pr('N2 Lektion: läuft das Stück im Warten bis zum Ende, steht ein Ergebnis oder die Karte', x.da || await js(() => !!document.getElementById('lkarte')), x);
  });

  /* ---- F1: Handwechsel in Warten und Mitspielen (Sammlungsstück) ---- */
  await abschnitt('Hand fest', async () => {
    await stueck('ode', 1);
    for (const art of ['wait', 'play']) {
      await js(art => __ueben(0, 'R', art, false), art); await pg.waitForFunction(() => __kt.P.active && __kt.M.on); const vor = await js(() => ({ k0: __kt.P.k0, k1: __kt.P.k1, n: __kt.P.ev.length, B: __kt.S.B }));
      await js(art => __bot(art === 'wait' ? { bis: 3 } : {}), art); await w(art === 'wait' ? 2200 : 1500);
      await pg.evaluate(() => { const e = document.querySelector('#focus button[data-f="L"]'); if (getComputedStyle(document.getElementById('focus')).display === 'none') document.body.classList.remove('vpclean'); e.click(); }); await w(400);
      const mit = await js(() => ({ fokus: __kt.S.focus, hand: __kt.P.hand, k0: __kt.P.k0, k1: __kt.P.k1, n: __kt.P.ev.length, soll: __kt.M.E.slice(), kopf: document.getElementById('sub') ? document.getElementById('sub').textContent : '' }));
      await js(() => __bot()); await pg.waitForFunction(() => document.getElementById('resc').style.display === 'flex', null, { timeout: 40000 }); x = await res(); const st = await js(() => { const k = Object.keys(localStorage).find(k => /^kt:prog:.*ode/.test(k)); return k ? JSON.parse(localStorage.getItem(k)).st : {}; });
      pr('F1 ' + (art === 'wait' ? 'Warten' : 'Mitspielen') + ': Tipp auf „Links“ ändert weder Hand noch Töne der laufenden Übung', mit.fokus === 'R' && mit.hand === 'R' && mit.k0 === vor.k0 && mit.k1 === vor.k1 && mit.n === vor.n && /Rechte Hand/.test(x.titel) && !Object.keys(st).some(k => /L$|B$/.test(k)), { vor, mit, x, st });
      await js(() => { document.getElementById('rdone').click(); document.getElementById('psheet').style.display = 'none'; }); await w(300);
    }
  });

  /* ---- F9 und N18: Ergebnis beim Mitspielen wiederholt nicht mehr nach 4 s von selbst ---- */
  await abschnitt('Ergebnis', async () => {
    await stueck('ode', 1);
    await js(() => { __ueben(0, 'R', 'play', true); __bot(); }); await pg.waitForFunction(() => document.getElementById('resc').style.display === 'flex', null, { timeout: 40000 }); await w(1000); x = await res(); await w(4500); y = await res();
    pr('F9 Mitspielen, 3 Sterne: die Karte bleibt stehen und zählt nicht herunter', /100/.test(x.pct) && y.da && !/\(\d\)/.test(y.nochmal), [x, y]);
    await js(() => { clearInterval(window.__botT); document.getElementById('ragain').click(); __bot({ fehler: 0.35 }); }); await w(600); await pg.waitForFunction(() => document.getElementById('resc').style.display === 'flex', null, { timeout: 40000 }); await w(1000); x = await res(); await w(4500); y = await res();
    pr('F9 Mitspielen, weniger als 3 Sterne: nach 5 s steht die Karte noch', !/100/.test(x.pct) && y.da, [x, y]);
    const zaehlt = await js(() => /\(\d\)/.test(document.getElementById('ragain').textContent) || /gleich/.test(document.getElementById('resc').innerText));
    if (zaehlt) { await pg.tap('#rdet'); await w(9000); y = await res(); pr('F9 Mitspielen: eine Berührung der Karte hält den Zähler an', y.da && !/\(\d\)/.test(y.nochmal), y); }
    else pr('F9 Mitspielen: zweites Ergebnis der Sitzung zählt herunter', false, y);
    /* 26.12. (Reste Erste Minuten): im Warten gibt es kein Tempo. Unter 2 Sternen heißt der Knopf dort „Nochmal“, nicht „Langsamer nochmal (85 %)“ */
    await js(() => { clearInterval(window.__botT); document.getElementById('rdone').click(); }); await w(500); await js(() => { document.getElementById('psheet').style.display = 'none'; });
    await js(() => { __ueben(0, 'R', 'wait', false); __bot({ fehler: 0.7 }); }); await pg.waitForFunction(() => document.getElementById('resc').style.display === 'flex', null, { timeout: 90000 }); await w(900); x = await res();
    const stw = await js(() => { const P = __kt.P, n = Object.keys(P.hit).length, f = Object.keys(P.bad).length; return { art: P.mode, richtig: n, falsch: f, sterne: document.querySelectorAll('#resc .rstars .on, #resc .star.on, #resc .on').length, zweiter: getComputedStyle(document.getElementById('ragain')).display }; });
    pr('Warten mit vielen falschen Tönen: der Knopf heißt „Nochmal“, kein „Langsamer nochmal“, kein zweiter Knopf daneben', x.da && stw.art === 'wait' && stw.falsch > 0 && x.knopf === 'Nochmal' && !/Langsamer/.test(x.knopf + ' ' + x.nochmal) && stw.zweiter === 'none', [x, stw]);
  });

  /* ---- Ergebnis im Querformat: alle Knöpfe im Bild, ohne Schieben ---- */
  await abschnitt('Ergebnis quer', async () => {
    await stueck('ode', 1); await js(() => __ueben(0, 'R', 'wait', false)); await pg.waitForFunction(() => __kt.P.active && __kt.M.on && __kt.M.E.length); await js(() => __bot({ fehler: 0.5 }));
    await pg.waitForFunction(() => document.getElementById('resc').style.display === 'flex', null, { timeout: 40000 }); await js(() => clearInterval(window.__botT));
    for (const g of [[782, 384], [568, 320]]) {
      await pg.setViewportSize({ width: g[0], height: g[1] }); await w(500);
      x = await js(() => { const k = document.querySelector('#resc .rcard'), r = k.getBoundingClientRect(); return { oben: Math.round(r.top), unten: Math.round(r.bottom), h: innerHeight, schieben: k.scrollHeight > k.clientHeight + 1, knoepfe: ['rnext', 'ragain', 'rdone'].map(i => { const e = document.getElementById(i), q = e.getBoundingClientRect(); return getComputedStyle(e).display === 'none' || (q.top >= 0 && q.bottom <= innerHeight && q.left >= 0 && q.right <= innerWidth); }) }; });
      pr('Ergebnis quer ' + g[0] + ' x ' + g[1] + ': Karte und alle Knöpfe im Bild, ohne Schieben', x.oben >= 0 && x.unten <= x.h && !x.schieben && x.knoepfe.every(Boolean), x);
    }
  });

  /* ---- F2 und N3: Bedienung im Hochformat ---- */
  await abschnitt('Bedienung', async () => {
    await stueck('ode', 1);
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
  });

  /* ---- kleinere Funde: Wörter, Schritt, Einstellungen ---- */
  await abschnitt('Wörter', async () => {
    await stueck('ode', 1);
    pr('F41 der Abspielknopf heißt beim Stehen „Abspielen“', await js(() => document.getElementById('play').getAttribute('aria-label')) === 'Abspielen');
    await pg.tap('#play'); await w(500); pr('F41 und beim Spielen „Pause“', await js(() => document.getElementById('play').getAttribute('aria-label')) === 'Pause');
    await pg.tap('#setbtn'); await w(400); pr('F52 Einstellungen öffnen hält das Stück an', await js(() => document.getElementById('v').paused && getComputedStyle(document.getElementById('sheet')).display !== 'none')); await js(() => { document.getElementById('sheet').style.display = 'none'; });
    await pg.tap('#stepmode'); await w(200); x = await meld(); await pg.tap('#stepmode'); await w(200); y = await meld(); pr('F29 „Schritt“ meldet nicht mehr „Warten“', x && y && !/Warten/.test(x + y) && /Schritt/.test(x) && /Schritt/.test(y), [x, y]);
  });

  /* ---- eigene Schleife: A und B, in der Übung fest, nach „Beenden“ wieder da ---- */
  await abschnitt('Schleife', async () => {
    await stueck('ode', 1);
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
  });

  /* ---- Ende eines Stücks: Karte mit einem klaren nächsten Schritt (Fund des Prüfers 26.12.) ---- */
  const endk = () => js(() => { const d = document.getElementById('bspend'), v = document.getElementById('v'); return { da: !!d && d.classList.contains('endk'), haupt: d ? [].map.call(d.querySelectorAll('button.key'), k => k.textContent) : [], andere: d ? [].map.call(d.querySelectorAll('button.gh'), k => k.textContent) : [], zuEnde: v.ended, steht: v.paused, t: +v.currentTime.toFixed(1), blatt: document.getElementById('psheet').style.display === 'block', erg: document.getElementById('resc').style.display === 'flex', heim: document.body.classList.contains('home-on') }; });
  const zumEnde = async (vorEnde) => { await js(s => { const v = document.getElementById('v'); v.currentTime = v.duration - s; __ktImp.play(); }, vorEnde || 2); await pg.waitForFunction(() => document.getElementById('v').ended, null, { timeout: 20000 }); await w(500); };
  await abschnitt('Ende Stück', async () => {
    await stueck('tannenbaum', 1); await zumEnde(); x = await endk();
    pr('Ende: nach dem ganzen Stück steht eine Karte mit genau einem Hauptknopf', x.da && x.haupt.length === 1 && /selbst spielen/.test(x.haupt[0]), x);
    pr('Ende: daneben „Nochmal“ und der Weg zu den Liedern', x.da && x.andere.length === 2 && /Nochmal/.test(x.andere[0]) && /Lieder/.test(x.andere[1]), x);
    pr('Ende: die Karte passt ins Bild', await js(() => { const k = document.querySelector('#bspend .bsp-card'); if (!k) return false; const r = k.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth; }));
    const zur = await js(() => window.ktBack()); y = await endk(); pr('Ende: die Zurück-Taste schließt nur die Karte', zur === true && !y.da && !y.heim, y);
    await zumEnde(); await pg.touchscreen.tap(190, 40); await w(300); y = await endk(); pr('Ende: ein Tipp neben die Karte schließt sie', !y.da && !y.heim, y);
    await zumEnde(); await pg.tap('#endagain'); await w(900); y = await endk(); pr('Ende: „Nochmal“ spielt von vorne', !y.da && !y.steht && y.t < 3, y);
    await zumEnde(); await pg.tap('#endself'); await w(500); y = await endk(); pr('Ende: der Hauptknopf öffnet das Übungsblatt', !y.da && y.blatt, y);
    await js(() => { document.getElementById('psheet').style.display = 'none'; });
    /* 26.12. (Reste Erste Minuten): der zweite Satz der Karte passt zur gewählten Art (vorher stand immer „wartet“, auch bei Mitspielen und Ansehen) */
    for (const [art, muss, darfNicht] of [['play', /hört zu, während du im Takt mitspielst\.$/, /wartet/], ['watch', /^(Jetzt spielst du es selbst, Teil für Teil\.|Mach da weiter, wo du aufgehört hast\.)$/, /wartet|hört zu/], ['wait', /wartet auf jeden richtigen Ton\.$/, /hört zu/]]) {
      await js((a) => { __kt.ui.openPractice(); document.querySelector('#pmodes button[data-m="' + a + '"]').click(); document.getElementById('psheet').style.display = 'none'; }, art); await w(200);
      await zumEnde(); const satz = await js(() => (document.querySelector('#bspend .bsp-card p') || {}).textContent || '');
      pr('Ende: Satz der Karte passt zur Art ' + art, muss.test(satz) && !darfNicht.test(satz), satz);
      await js(() => window.ktBack()); await w(200);
    }
    /* nicht in der eigenen Schleife */
    await js(() => { const v = document.getElementById('v'); v.pause(); v.currentTime = v.duration - 5; }); await w(400); await pg.tap('#setA'); await w(150); await pg.tap('#loopT'); await w(150);
    await js(() => { const v = document.getElementById('v'); v.currentTime = v.duration - 1.2; __ktImp.play(); }); await w(3200); y = await endk(); const sch = await ab();
    pr('Ende: in der eigenen Schleife kommt keine Karte, das Stück läuft weiter', sch.an && sch.A != null && !y.da && !y.steht, [y, sch]);
    await js(() => { document.getElementById('v').pause(); }); await w(300); await pg.tap('#clrAB'); await w(200);
    /* nicht nach einer Übung: die hat ihr Ergebnis */
    await js(() => { __ueben(-1, 'R', 'play', false); }); await pg.waitForFunction(() => __kt.P.active && __kt.M.on); await js(() => { __bot(); const v = document.getElementById('v'); v.currentTime = v.duration - 6; }); await pg.waitForFunction(() => document.getElementById('resc').style.display === 'flex', null, { timeout: 40000 }); await w(700); y = await endk();
    pr('Ende: nach einer Übung steht das Ergebnis, keine zweite Karte', y.erg && !y.da, y);
    await js(() => { clearInterval(window.__botT); document.getElementById('rdone').click(); document.getElementById('psheet').style.display = 'none'; }); await w(300);
    await zumEnde(); await pg.tap('#endlist'); await w(1200); y = await endk(); pr('Ende: „Zu den Liedern“ führt zur Liste', !y.da && y.heim && await js(() => !document.getElementById('v-lib').hidden), y);
  });
  /* ---- Bühnenfoto für die Startkarte (26.12., Runde 2): auch wer durchspielt, ohne anzuhalten, bekommt eins. Nie im laufenden Stück ---- */
  await abschnitt('Bühnenfoto', async () => {
    const foto = (id) => js(id => { const f = localStorage.getItem('kt:hero:' + (id || __kt.S.songId)) || ''; return { da: /^data:image\/jpeg/.test(f) && f.length > 800, steht: document.getElementById('v').paused, zuEnde: document.getElementById('v').ended, heim: document.body.classList.contains('home-on') }; }, id || null);
    await stueck('tannenbaum', 1); await w(1500);
    await js(() => { const v = document.getElementById('v'); v.currentTime = v.duration - 6; __ktImp.play(); }); await w(3200); x = await foto();
    pr('Foto: im laufenden Stück entsteht keins', !x.da && !x.steht, x);
    await pg.waitForFunction(() => document.getElementById('v').ended, null, { timeout: 20000 });
    await pg.waitForFunction(() => /^data:image\/jpeg/.test(localStorage.getItem('kt:hero:' + __kt.S.songId) || ''), null, { timeout: 15000 }).catch(() => {}); x = await foto();   /* das Foto entsteht 0,7 s nach dem Ende, das Verpacken dauert auf einem beschäftigten Rechner einige Sekunden */
    pr('Foto: durchgespielt ohne anzuhalten, am Ende ist das Bühnenfoto für die Startkarte da', x.da && x.zuEnde, x);
    await js(() => window.ktBack());
    await stueck('ode', 1); await w(1500); const id2 = await js(() => __kt.S.songId); await js(() => __ktImp.play()); await w(3600); x = await foto(id2);
    await js(() => __ktImp.showHome()); await pg.waitForFunction(id => /^data:image\/jpeg/.test(localStorage.getItem('kt:hero:' + id) || ''), id2, { timeout: 15000 }).catch(() => {}); y = await foto(id2);
    pr('Foto: aus dem laufenden Stück verlassen, das Foto entsteht beim Verlassen', !x.da && !x.steht && y.da && y.heim, [x, y]);
  });
  await abschnitt('Ende Video', async () => {
    await js(() => { __ktImp.showHome(); KTSammlung.oeffnen('fuer-elise'); }); await pg.waitForFunction(() => !__kt.S.demo && /elise/i.test(__kt.S.songId || '') && __kt.S.notes.length > 5 && document.getElementById('v').readyState >= 1 && !document.body.classList.contains('home-on'), null, { timeout: 60000 }); await w(600);
    await zumEnde(); x = await endk(); pr('Ende: auch nach einem Video (Für Elise, nach dem ersten Mal) steht die Karte', x.da && x.haupt.length === 1, x);
  }, { 'kt:bsp:ende': '1' });
  await abschnitt('Ende Lektion', async () => {
    await js(() => KTLektion.oeffnen(1)); await karte(1); await js(() => { const k = document.querySelector('#lkarte .lk-x'); if (k) k.click(); }); await w(900);
    if (await js(() => document.body.classList.contains('home-on'))) { pr('Ende: Lektion offen für die Probe', false, 'Karte schließen führte zur Startseite'); return; }
    await js(() => { window.__zuEnde = 0; const v = document.getElementById('v'); v.addEventListener('ended', () => { window.__zuEnde++; }); v.currentTime = v.duration - 2; __ktImp.play(); }); await pg.waitForFunction(() => window.__zuEnde > 0, null, { timeout: 20000 }); await w(700);
    x = await endk(); pr('Ende: in einer Lektion kommt die Lektions-Karte, nicht die Karte des Stücks', !x.da && await js(() => !!document.getElementById('lkarte')), x);
  });

  /* ---- Ansehen: die Hand wechselt frei, nichts zählt, Anfang und Ende bleiben (Entscheidung 26.12.) ---- */
  await abschnitt('Ansehen Hand', async () => {
    await stueck('ode', 1); await js(() => __ueben(0, 'R', 'watch', false)); await pg.waitForFunction(() => __kt.P.active && !document.getElementById('v').paused); await w(600); const u1 = await ab();
    await zeigen(); await pg.tap('#focus button[data-f="L"]'); await w(700); const u2 = await ab();
    x = await js(() => ({ fokus: __kt.S.focus, hand: __kt.P.hand, aktiv: __kt.P.active, art: __kt.P.mode, steht: document.getElementById('v').paused, erg: document.getElementById('resc').style.display === 'flex', zu: document.getElementById('focus').classList.contains('zu'), sterne: Object.keys(localStorage).filter(k => /^kt:prog:/.test(k)).map(k => localStorage.getItem(k)).join('') }));
    pr('Ansehen: Tipp auf „Links“ wechselt die Hand, die Schleife läuft weiter', x.fokus === 'L' && x.hand === 'L' && x.aktiv && x.art === 'watch' && !x.steht && !x.zu, x);
    pr('Ansehen: Anfang und Ende bleiben, kein Ergebnis, keine Sterne', u1.A === u2.A && u1.B === u2.B && u2.an && !x.erg && !/[1-3]/.test(x.sterne.replace(/"t":\d+/g, '')), [u1, u2, x]);
    await zeigen(); await pg.tap('#setA', { force: true }); await w(200); const u3 = await ab(); pr('Ansehen: A und B stehen weiter fest', u3.A === u1.A && u3.B === u1.B, u3);
  });

  /* ---- Warten: die Bedienung kommt nicht bei jedem Halt des Stücks, nur auf Tipp (Entscheidung 26.12.) ---- */
  await abschnitt('Warten Bedienung', async () => {
    await stueck('ode', 1);
    await js(() => { const $ = i => document.getElementById(i); __kt.ui.openPractice(); document.querySelector('#pmodes button[data-m="wait"]').click(); if (!$('pflow').classList.contains('on')) $('pflow').click(); if ($('pcount').classList.contains('on')) $('pcount').click(); $('pgo').dataset.s = 0; $('pgo').dataset.h = 'R'; $('pgo').click(); });
    await pg.waitForFunction(() => __kt.P.active && __kt.M.on && __kt.M.E.length); await w(2200);
    pr('Warten: kurz nach dem Start tritt die Bedienung zurück, der Pause-Knopf steht da', !(await sichtbar()) && await js(() => { const e = document.getElementById('vppause'); return !!e && getComputedStyle(e).display !== 'none'; }));
    await js(() => { window.__sicht = 0; window.__halte = 0; let war = true; const v = document.getElementById('v'); window.__sT = setInterval(() => { const e = document.getElementById('controls'); if (getComputedStyle(e).display !== 'none') window.__sicht++; if (v.paused && !war) window.__halte++; war = v.paused; }, 40); __bot({ bis: 5 }); });
    await pg.waitForFunction(() => Object.keys(__kt.P.hit).length + Object.keys(__kt.P.bad).length >= 5, null, { timeout: 30000 }); await w(1500); x = await js(() => { clearInterval(window.__sT); clearInterval(window.__botT); return { sicht: window.__sicht, halte: window.__halte, treffer: Object.keys(__kt.P.hit).length }; });
    pr('Warten: fünf Töne gespielt, das Stück hielt dazwischen an, die Bedienung blieb weg', x.treffer >= 4 && x.sicht === 0, x);
    await pg.touchscreen.tap(190, 300); await w(400); const a1 = await sichtbar(); await w(2600); const a2 = await sichtbar(); await w(2200); const a3 = await sichtbar();
    pr('Warten: ein Tipp zeigt die Bedienung für etwa 4 Sekunden', a1 && a2 && !a3, { a1, a2, a3 });
    await pg.tap('#vppause'); await w(400); const b1 = await sichtbar(); await w(5500); const b2 = await sichtbar();
    pr('Warten: der Pause-Knopf zeigt die Bedienung, und sie bleibt', b1 && b2 && await js(() => __kt.P.active && !__kt.P.fin), { b1, b2 });
    await js(() => __bot({ bis: 7 })); await pg.waitForFunction(() => Object.keys(__kt.P.hit).length + Object.keys(__kt.P.bad).length >= 7, null, { timeout: 30000 }); await w(2600);
    pr('Warten: geht es weiter, tritt sie wieder zurück', !(await sichtbar()));
  });
  console.log(rot ? rot + ' Fehler' : 'alles gut'); await b.close(); srv.close(); process.exitCode = rot ? 1 : 0;
});
