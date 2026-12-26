// Gemeinsamer Rundgang für ernte.js und pruefen.js: läuft durch alle Ansichten, Blätter, Karten und Zustände der App.
// Sprachunabhängig (keine Klicks über Texte). Eigener Server auf freiem Port, App-Ordner frei wählbar.
// const lauf = require('./rundgang'); await lauf({ app, sprache: 'en' | 'ernte' | 'de', breite, hoehe, halt: async (name, pg) => {}, nur: null | 'kurz' })
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const TYP = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json', '.wasm': 'application/wasm', '.webmanifest': 'application/json', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.mid': 'audio/midi', '.bin': 'application/octet-stream' };
const ARGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'];

/* nachgemachtes E-Piano wie in tests/lektionen/lektionen.js */
const PIANO = () => {
  const ein = new Map(), acc = { inputs: ein, onstatechange: null }, geraet = { name: 'Testpiano MIDI 1', state: 'connected', onmidimessage: null };
  navigator.requestMIDIAccess = () => Promise.resolve(acc);
  window.__p = { an: () => { ein.set('1', geraet); acc.onstatechange && acc.onstatechange(); }, aus: () => { ein.delete('1'); acc.onstatechange && acc.onstatechange(); },
    druck: (p, ms) => { if (!geraet.onmidimessage) return; geraet.onmidimessage({ data: [0x90, p, 80], timeStamp: performance.now(), target: geraet }); setTimeout(() => geraet.onmidimessage({ data: [0x80, p, 0], timeStamp: performance.now(), target: geraet }), ms || 120); } };
};
const TAGE = () => { const d = {}, n = new Date(); for (let i = 0; i < 9; i++) { const x = new Date(n - i * 864e5); d[x.getFullYear() + '-' + ('0' + (x.getMonth() + 1)).slice(-2) + '-' + ('0' + x.getDate()).slice(-2)] = [620, 900, 0, 1300, 480, 960, 300, 1500, 700][i]; } return JSON.stringify(d); };

module.exports = async function lauf(o) {
  const R = path.resolve(o.app), W = o.breite || 384, H = o.hoehe || 782, halt = o.halt || (async () => {}), log = o.log || (() => {}), q = o.sprache === 'de' ? '' : 'sprache=' + o.sprache;
  const srv = http.createServer((rq, a) => { const f = path.join(R, decodeURIComponent(rq.url.split('?')[0]).replace(/\/$/, '/index.html')); if (!f.startsWith(R) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { a.statusCode = 404; a.end(); return; } a.setHeader('Content-Type', TYP[path.extname(f)] || 'application/octet-stream'); a.end(fs.readFileSync(f)); });
  await new Promise(r => srv.listen(0, r));
  const basis = 'http://localhost:' + srv.address().port + '/index.html', b = await chromium.launch({ args: ARGS });
  const fehler = [], offen = new Map(), ernte = new Map(), stopps = [];
  const adr = extra => basis + (q || extra ? '?' + [q, extra].filter(Boolean).join('&') : '');

  /* eine Sitzung = ein frischer Browser-Speicher. sp: Startwerte für localStorage */
  async function sitzung(name, sp, extra, fn, vp) {
    const c = await b.newContext({ viewport: vp || { width: W, height: H }, deviceScaleFactor: o.dpr || 2, isMobile: true, hasTouch: true, serviceWorkers: 'block', locale: o.locale || 'de-DE' });
    await c.addInitScript(s => { if (!localStorage.getItem('__rg')) { localStorage.setItem('__rg', '1'); for (const k in s) localStorage.setItem(k, s[k]); } }, sp || {});
    await c.addInitScript(PIANO);
    const pg = await c.newPage(); pg.on('pageerror', e => fehler.push(name + ': ' + String(e).slice(0, 300))); pg.on('dialog', d => d.accept().catch(() => {}));
    const J = (f, a) => pg.evaluate(f, a), w = ms => pg.waitForTimeout(ms);
    const sammeln = async () => { const r = await J(() => window.KTSprache ? { o: KTSprache.offen(), e: KTSprache.ernte() } : { o: [], e: [] }).catch(() => ({ o: [], e: [] })); r.o.forEach(x => { if (!offen.has(x.text)) offen.set(x.text, { text: x.text, wo: x.wo, halt: name }); }); r.e.forEach(x => { if (!ernte.has(x.text)) ernte.set(x.text, Object.assign(x, { halt: name })); }); };
    const stopp = async n => { await w(o.ruhe || 350); stopps.push(name + '/' + n); try { await halt(name + '_' + n, pg); } catch (e) { fehler.push(name + '/' + n + ' halt: ' + String(e).slice(0, 200)); } await sammeln(); };
    const schritt = async (n, f) => { try { await f(); } catch (e) { fehler.push(name + '/' + n + ': ' + String(e).slice(0, 240)); log('  Schritt fehlgeschlagen: ' + name + '/' + n + ' ' + String(e).slice(0, 160)); } };
    try {
      await pg.goto(adr(extra), { waitUntil: 'commit' });
      await fn({ pg, J, w, stopp, schritt, sammeln });
    } catch (e) { fehler.push(name + ': ' + String(e).slice(0, 300)); }
    await sammeln(); await c.close();
  }
  const bereit = async pg => { await pg.waitForSelector('#splash', { state: 'detached', timeout: 90000 }); await pg.waitForTimeout(600); };
  const zurueck = J => J(() => { for (let i = 0; i < 8; i++) { if (!window.ktBack || !ktBack()) break; } });
  const BEISPIEL = ['beispiel/fuer-elise.m4a', 'beispiel/fuer-elise.mp3'].map(f => path.join(R, f)).find(f => fs.existsSync(f));

  /* ---- 1. Neuling: Einführung, fünf Lektionen mit Karte und Ergebnis ---- */
  await sitzung('neu', { 'kt:bsp:tipps': '1' }, '', async ({ pg, J, w, stopp, schritt }) => {
    await bereit(pg);
    await schritt('einfuehrung', async () => {
      await pg.waitForSelector('#onb:not([hidden])', { timeout: 20000 }); await stopp('einfuehrung1');
      for (let i = 2; i < 8; i++) { const da = await J(() => { const n = document.getElementById('onbnext'); if (n && n.offsetParent) { n.click(); return true; } return false; }); if (!da) break; await stopp('einfuehrung' + i); }
      await J(() => document.querySelectorAll('#onblvl button').forEach(x => x.click())); await stopp('einfuehrung-stufe');
      await J(() => { const n = document.querySelector('#onblvl button'); if (n) n.click(); document.getElementById('onbgo').click(); });
    });
    await schritt('lektionen', async () => {
      await pg.waitForSelector('#lkarte', { timeout: 30000 }); await stopp('lektion1-karte');
      await J(() => { __p.an(); }); await J(async () => { __kt.ui.openPractice(); const m = document.getElementById('midigo'); if (m) m.click(); await new Promise(r => setTimeout(r, 120)); }); await stopp('lektion1-ueben-blatt');
      for (let n = 1; n <= 5; n++) {
        await pg.waitForSelector('#lkarte', { timeout: 30000 }); await stopp('lektion' + n + '-karte1');
        for (let i = 0; i < 6; i++) { const mehr = await J(() => { const k = document.getElementById('lkarte'); if (!k) return false; k.querySelector('.go').click(); return !!document.getElementById('lkarte'); }); if (!mehr) break; await stopp('lektion' + n + '-karte' + (i + 2)); }
        await w(400); await stopp('lektion' + n + '-spiel');
        await J(async n => { const P = __kt.P, ws = ms => new Promise(r => setTimeout(r, ms)), nr = () => +((/\d+/.exec(document.getElementById('mstat').textContent || '') || [0])[0]); await ws(250);
          for (let j = 0; j < P.ev.length && document.getElementById('resc').style.display !== 'flex'; j++) { for (let q = 0; q < 80 && nr() !== j + 1; q++) await ws(25); await ws(n === 5 ? 130 : 60); if (n === 2 && j === 1) { __p.druck(P.ev[j].ps[0] + 1); await ws(140); } for (const p of P.ev[j].ps) __p.druck(p, 90); }
          for (let q = 0; q < 60 && document.getElementById('resc').style.display !== 'flex'; q++) await ws(50); }, n);
        await stopp('lektion' + n + '-ergebnis');
        if (n === 3) { await J(() => document.getElementById('rdone').click()); await pg.waitForSelector('#lkhome', { timeout: 8000 }); await stopp('start-weiter-mit-lektion'); await J(() => document.querySelector('#lkhome .lk-los').click()); }
        else await J(() => document.getElementById('rnext').click());
      }
      /* 26.12. (Paket Erste Minuten): nach Lektion 5 steht einmal die Abschlussseite, ihr großer Knopf führt zum ersten Lied */
      await pg.waitForSelector('#lkende', { timeout: 8000 }).then(async () => { await stopp('lektionen-abschluss'); await J(() => document.querySelector('#lkende .go').click()); }, () => {});
      await pg.waitForFunction(() => /entchen/.test(__kt.S.songId) && __kt.S.notes.length > 5, null, { timeout: 30000 }); await stopp('nach-lektionen');
      await J(() => KTLektion.ohne && KTLektion.oeffnen(2)); await pg.waitForSelector('#lkarte', { timeout: 20000 }); await J(() => KTLektion.ohne()); await stopp('lektion-ohne-mikro');
    });
  });
  if (o.nur === 'lektion') { await b.close(); srv.close(); return { offen: [...offen.values()], ernte: [...ernte.values()], fehler, stopps }; }

  /* ---- 2. Stammnutzer: Start, Lieder, Fortschritt, Einstellungen, Spiel, Üben, Ergebnis, Import, Aufnahme ---- */
  await sitzung('haupt', { 'kt:onb': '1', 'kt:bsp:tipps': '1', 'kt:days': TAGE(), 'kt:test:bkcard': '1' }, '', async ({ pg, J, w, stopp, schritt }) => {
    await bereit(pg);
    const tab = async i => { await J(i => { const k = document.querySelectorAll('#bnav button')[i]; if (k) k.click(); }, i); await w(500); };
    const unten = () => J(() => { [document.getElementById('empty'), document.getElementById('pgbody'), document.scrollingElement].forEach(e => { if (e) e.scrollTop = 99999; }); });
    await schritt('start', async () => { await stopp('start'); await unten(); await stopp('start-unten'); });
    await schritt('lieder', async () => {
      await tab(1); await stopp('lieder'); await unten(); await stopp('lieder-unten');
      const chips = await J(() => document.querySelectorAll('#lchips button').length);
      for (let i = 0; i < Math.min(chips, 12); i++) { await J(i => { const k = document.querySelectorAll('#lchips button')[i]; if (k) k.click(); }, i); await stopp('lieder-gruppe' + i); }
      await J(() => { const k = document.querySelector('#lchips button'); if (k) k.click(); const s = document.getElementById('lsort'); if (s) { if (s.tagName === 'SELECT') { for (const op of s.options) { s.value = op.value; s.dispatchEvent(new Event('change')); } } else s.click(); } }); await stopp('lieder-sortiert');
      await J(() => { const g = document.getElementById('lvGrid'); if (g) g.click(); }); await stopp('lieder-kacheln'); await J(() => { const g = document.getElementById('lvList'); if (g) g.click(); });
      await J(() => { const s = document.getElementById('lsearchbtn'); if (s) s.click(); const q = document.getElementById('lq'); if (q) { q.value = 'zzzz'; q.dispatchEvent(new Event('input')); } }); await stopp('lieder-suche-leer');
      await J(() => { const q = document.getElementById('lq'); if (q) { q.value = ''; q.dispatchEvent(new Event('input')); } });
    });
    await schritt('fortschritt', async () => { await tab(2); await stopp('fortschritt'); await unten(); await stopp('fortschritt-unten'); for (let i = 3; i < 6; i++) { const da = await J(i => !!document.querySelectorAll('#bnav button')[i], i); if (!da) break; await tab(i); await stopp('reiter' + i); } await tab(0); });
    await schritt('import', async () => {
      if (!BEISPIEL) throw new Error('keine Testdatei in beispiel/');
      await pg.setInputFiles('#file2', { name: 'Mein Testlied.m4a', mimeType: 'audio/mp4', buffer: fs.readFileSync(BEISPIEL) }); await w(900); await stopp('import-blatt');
      await J(() => { const g = document.getElementById('igo'); if (g && g.offsetParent) g.click(); }); await w(1200); await stopp('import-laeuft');
      await pg.waitForFunction(() => __kt.S.notes.length > 20 && !__kt.S.demo && (document.getElementById('busy').style.display !== 'flex' || /done|fertig|bk/.test(document.getElementById('busy').className) || document.querySelector('#busy .bkdone,#busybtns button:not([hidden])')), null, { timeout: 120000 }).catch(() => fehler.push('import: nicht fertig')); await w(1500); await stopp('bereit-karte');
      await J(() => { const k = document.querySelector('#busy .key,#busy button.p,#busyclose'); if (k && k.offsetParent) k.click(); }); await w(900); await stopp('spiel-nach-import');
    });
    await schritt('spiel', async () => {
      await J(() => { if (document.body.classList.contains('home-on')) { const k = document.querySelector('#recent [data-id],#recent button,#lib [data-id]'); if (k) k.click(); } }); await w(1500); await stopp('spiel');
      await J(() => document.getElementById('play').click()); await w(1800); await stopp('spiel-laeuft'); await J(() => document.getElementById('play').click());
      await J(() => { const s = document.getElementById('speeds'); if (s) s.click(); const c = document.getElementById('spdc') || document.getElementById('spdc2'); if (c) c.click(); }); await stopp('spiel-tempo'); await zurueck(J).catch(() => {});
    });
    await schritt('ueben', async () => {
      await J(() => __kt.ui.openPractice()); await stopp('ueben-blatt'); await J(() => { const s = document.querySelector('#psheet .p'); if (s) s.scrollTop = 9999; }); await stopp('ueben-blatt-unten');
      const modi = await J(() => document.querySelectorAll('#pmodes button').length);
      for (let i = 0; i < modi; i++) { await J(i => document.querySelectorAll('#pmodes button')[i].click(), i); await stopp('ueben-art' + i); }
      await J(() => { const l = document.querySelectorAll('#plist button,#plist [data-i],#plist li'); if (l[0]) l[0].click(); }); await stopp('ueben-teil');
      await J(() => { __p.an(); const m = document.getElementById('midigo2'); if (m && m.offsetParent) m.click(); }); await w(300);
      await J(() => { const m = document.querySelectorAll('#pmodes button'); if (m[0]) m[0].click(); document.getElementById('pgo').click(); }); await w(1500); await stopp('ueben-laeuft');
      await J(async () => { const P = __kt.P, ws = ms => new Promise(r => setTimeout(r, ms)); if (!P || !P.ev) return; for (let rd = 0; rd < 2 && document.getElementById('resc').style.display !== 'flex'; rd++) { for (let j = 0; j < Math.min(P.ev.length, 400); j++) { await ws(45); for (const p of P.ev[j].ps) __p.druck(p, 30); if (document.getElementById('resc').style.display === 'flex') break; } await ws(1200); } });
      await stopp('ergebnis'); await J(() => { const d = document.getElementById('rdone'); if (d) d.click(); }); await w(500);
    });
    await schritt('stufen', async () => { await J(() => { const s = document.getElementById('stufebtn'); if (s && s.offsetParent) s.click(); }); await stopp('stufen-blatt'); await zurueck(J); });
    await schritt('aufnahme', async () => { await J(() => { document.getElementById('setbtn').click(); }); await w(300); await J(() => { const x = document.getElementById('xopen'); if (x) x.onclick ? x.onclick() : x.click(); }); await stopp('aufnahme-blatt'); await zurueck(J); });
    await schritt('einstellungen', async () => {
      await J(() => { if (document.getElementById('sheet').style.display !== 'block') document.getElementById('setbtn').click(); }); await stopp('einstellungen');
      await J(() => { const s = document.querySelector('#sheet .p'); if (s) s.scrollTop = 99999; }); await stopp('einstellungen-unten');
      const pgs = await J(() => [...document.querySelectorAll('#sheet [data-go],#sheet [data-pg]')].map(e => e.dataset.go || e.dataset.pg).filter((x, i, a) => x && x !== 'main' && a.indexOf(x) === i));
      for (const p of pgs) { await J(p => { const e = document.querySelector('#sheet [data-go="' + p + '"]'); if (e) e.click(); }, p); await stopp('einst-' + p); await J(() => { const s = [...document.querySelectorAll('#sheet,#sheet *')].find(e => e.scrollHeight > e.clientHeight + 20 && /auto|scroll/.test(getComputedStyle(e).overflowY)); if (s) s.scrollTop = 99999; }); await stopp('einst-' + p + '-unten'); await J(() => ktBack()); }
      await J(() => { document.querySelectorAll('#sheet select').forEach(s => { const v = s.value; for (const op of s.options) { if (s.id === 'sSprache') continue; s.value = op.value; s.dispatchEvent(new Event('change')); } s.value = v; s.dispatchEvent(new Event('change')); }); }); await stopp('einst-alle-auswahlen');
      await zurueck(J);
    });
    await schritt('loeschen', async () => { await J(() => { __ktImp.showHome(); }); await w(600); await tab(1); await J(() => { const k = document.querySelector('#llist [data-del],#llist .del,#llist .more,#llist [aria-haspopup]'); if (k) k.click(); }); await stopp('lied-menue'); await J(() => { const k = document.querySelector('[data-act="del"],.mdel,[data-del]'); if (k) k.click(); }); await stopp('loeschen-frage'); await J(() => { const n = document.getElementById('cno'); if (n && n.offsetParent) n.click(); }); await zurueck(J); });
    await schritt('toast', async () => { await J(() => { window.dispatchEvent(new Event('offline')); }); await w(400); await stopp('offline'); await J(() => { window.dispatchEvent(new Event('online')); }); });
  });

  /* ---- 3. Fehlerbilder: kaputte Datei, Start schlägt fehl ---- */
  await sitzung('fehler', { 'kt:onb': '1', 'kt:bsp:tipps': '1' }, '', async ({ pg, J, w, stopp, schritt }) => {
    await bereit(pg);
    await schritt('kaputte-datei', async () => { await pg.setInputFiles('#file2', { name: 'kaputt.mp3', mimeType: 'audio/mpeg', buffer: Buffer.from('das ist kein Lied') }); await w(1200); await stopp('import-kaputt'); await J(() => { const g = document.getElementById('igo'); if (g && g.offsetParent) g.click(); }); await w(4000); await stopp('fehlerbild'); await J(() => { const k = document.getElementById('busyother'); if (k && k.offsetParent) k.click(); else { const c = document.getElementById('busyclose'); if (c) c.click(); } }); await w(600); await stopp('nach-fehler'); });
    await schritt('falscher-typ', async () => { await pg.setInputFiles('#file2', { name: 'brief.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4') }); await w(1500); await stopp('import-falscher-typ'); await zurueck(J); });
  });
  await sitzung('startfehler', { 'kt:onb': '1' }, '', async ({ pg, J, w, stopp }) => {
    await pg.route('**/app.js', r => r.abort()); await pg.goto(adr(''), { waitUntil: 'commit' }); await pg.waitForSelector('#sperr:not([hidden])', { timeout: 60000 }).catch(() => {}); await stopp('start-fehler');
  });

  /* ---- 4. Abo-Vorschau ---- */
  await sitzung('abo', { 'kt:onb': '1', 'kt:bsp:tipps': '1' }, 'abo=vorschau', async ({ pg, J, w, stopp, schritt }) => {
    await bereit(pg); await stopp('abo-start');
    await schritt('abo-blatt', async () => { await J(() => { const a = document.getElementById('abobtn'); if (a) a.click(); }); await w(600); await stopp('abo-blatt'); await J(() => { ['aprj', 'aprm', 'apjahr', 'apmonat'].forEach(i => { const e = document.getElementById(i); if (e) e.click(); }); }); await stopp('abo-wahl'); await J(() => { const a = document.getElementById('ago'); if (a) a.click(); }); await w(600); await stopp('abo-weiter'); await J(() => { const a = document.getElementById('arest'); if (a) a.click(); }); await w(600); await stopp('abo-wiederherstellen'); });
    await schritt('abo-einst', async () => { await zurueck(J); await J(() => document.getElementById('setbtn').click()); await J(() => { const s = document.querySelector('#sheet .p'); if (s) s.scrollTop = 99999; }); await stopp('abo-einstellungen'); });
  });

  /* ---- 5. Querformat ---- */
  if (!o.ohneQuer) await sitzung('quer', { 'kt:onb': '1', 'kt:bsp:tipps': '1', 'kt:days': TAGE() }, '', async ({ pg, J, w, stopp, schritt }) => {
    await bereit(pg); await stopp('quer-start');
    await schritt('quer-spiel', async () => { await J(() => { const k = document.querySelector('#bsp button,#bsp [data-id],#welcome button'); if (k) k.click(); }); await w(2500); await stopp('quer-spiel'); await J(() => __kt.ui.openPractice()); await stopp('quer-ueben'); await zurueck(J); await J(() => document.getElementById('setbtn').click()); await stopp('quer-einstellungen'); });
  }, { width: H, height: W });

  await b.close(); srv.close();
  return { offen: [...offen.values()], ernte: [...ernte.values()], fehler, stopps };
};
