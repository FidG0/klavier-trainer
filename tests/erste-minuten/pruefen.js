// Die ersten Minuten eines neuen Nutzers (Paket Erste Minuten, 26.12.2026): Schritt vor der Mikrofon-Frage, Hörtest, Hilfekarte „Ich höre nichts“,
// Mikrofon gesperrt, Lernkarte, Sterne. Mikrofon und E-Piano sind nachgemacht, App und Auswertung sind echt.
// node -r ./tests/werkbank/schnell.js tests/erste-minuten/pruefen.js [App-Ordner] [nur: a,b,c,d]     eigener Server, Exit 1 bei Fehler
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const R = path.resolve(process.argv[2] || path.join(__dirname, '..', '..')), NUR = (process.argv[3] || 'a,b,c,d').split(','), TYP = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json', '.wasm': 'application/wasm', '.webmanifest': 'application/json' };
const srv = http.createServer((q, a) => { const f = path.join(R, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); if (!f.startsWith(R) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { a.statusCode = 404; a.end(); return; } a.setHeader('Content-Type', TYP[path.extname(f)] || 'application/octet-stream'); a.end(fs.readFileSync(f)); });
let rot = 0; const pr = (n, ok, x) => { if (!ok) rot++; console.log(ok ? 'ok    ' : 'FEHLER', n, x === undefined ? '' : JSON.stringify(x)); };
/* kt:test:erste = 1: Unter Automatik bleiben Hörtest und der Schritt vor der Mikrofon-Frage sonst aus (wie kt:test:bkcard) */
const GRUND = () => { localStorage.setItem('kt:test:erste', '1'); localStorage.setItem('kt:bsp:tipps', '1'); };
/* Mikrofon, das genau das liefert, was der Test will: still, oder ein Ton mit Obertönen wie von einer Saite */
const MIKRO = () => {
  navigator.mediaDevices.getUserMedia = () => { window.__mikro = (window.__mikro || 0) + 1;
    const AC = window.AudioContext || window.webkitAudioContext, c = new AC(), ziel = c.createMediaStreamDestination(), g = c.createGain(); g.gain.value = 0; g.connect(ziel);
    const O = [1, 2, 3, 4].map(k => { const o = c.createOscillator(), og = c.createGain(); og.gain.value = 1 / (k * k); o.connect(og); og.connect(g); o.start(); return o; });
    window.__mik = { ton: (midi, laut) => { const f = 440 * Math.pow(2, (midi - 69) / 12); O.forEach((o, k) => o.frequency.setValueAtTime(f * (k + 1), c.currentTime)); g.gain.setValueAtTime(0, c.currentTime); g.gain.linearRampToValueAtTime(laut == null ? 0.3 : laut, c.currentTime + 0.01); g.gain.exponentialRampToValueAtTime(0.02, c.currentTime + 1.2); g.gain.linearRampToValueAtTime(0, c.currentTime + 1.3); }, still: () => { g.gain.cancelScheduledValues(c.currentTime); g.gain.setValueAtTime(0, c.currentTime); } };
    return Promise.resolve(ziel.stream); };
};
const GESPERRT = () => { navigator.mediaDevices.getUserMedia = () => { window.__mikro = (window.__mikro || 0) + 1; return Promise.reject(new DOMException('x', 'NotAllowedError')); }; };
const PIANO = () => {
  const ein = new Map(), acc = { inputs: ein, onstatechange: null }, geraet = { name: 'Testpiano MIDI 1', state: 'connected', onmidimessage: null };
  navigator.requestMIDIAccess = () => Promise.resolve(acc);
  window.__p = { an: () => { ein.set('1', geraet); acc.onstatechange && acc.onstatechange(); },
    druck: (p, ms) => { geraet.onmidimessage({ data: [0x90, p, 80], timeStamp: performance.now(), target: geraet }); setTimeout(() => geraet.onmidimessage({ data: [0x80, p, 0], timeStamp: performance.now(), target: geraet }), ms || 120); } };
};
srv.listen(0, async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  const neu = async (init, speicher) => { const c = await b.newContext({ viewport: { width: 384, height: 782 }, serviceWorkers: 'block' }), pg = await c.newPage(); pg.err = []; pg.on('pageerror', e => pg.err.push(String(e)));
    await pg.addInitScript(GRUND); for (const f of init) await pg.addInitScript(f); if (speicher) await pg.addInitScript(s => { if (!localStorage.getItem('__w')) { localStorage.setItem('__w', '1'); for (const k in s) localStorage.setItem(k, s[k]); } }, speicher);
    await pg.goto('http://localhost:' + srv.address().port + '/index.html'); await pg.waitForSelector('#splash', { state: 'detached', timeout: 60000 }); return pg; };
  const karte = (pg, n) => pg.waitForFunction(n => { const k = document.querySelector('#lkarte .n'); return k && k.textContent.indexOf('Lektion ' + n + ' von 5') >= 0; }, n, { timeout: 30000 });
  const bisSpielen = async (pg, wort) => { while (await pg.textContent('#lkarte .go') !== (wort || 'Jetzt spielen')) await pg.click('#lkarte .go'); };
  const titel = pg => pg.evaluate(() => { const e = document.querySelector('#hoerk h3'); return e ? e.textContent : ''; });
  const wT = (pg, t, ms) => pg.waitForFunction(t => { const e = document.querySelector('#hoerk h3'); return (e ? e.textContent : '') === t; }, t, { timeout: ms || 12000 }).then(() => true, () => false);
  const ton1 = pg => pg.waitForFunction(() => (document.getElementById('mstat').textContent || '').indexOf('Ton 1 ') === 0 && document.getElementById('micbar').style.display !== 'none', null, { timeout: 8000 }).then(() => true, () => false);
  const lauf = async (name, f) => { if (NUR.indexOf(name) < 0) return; let pg = null; try { pg = await f(); pr(name + ': keine Skriptfehler', !pg.err.length, pg.err); } catch (e) { pr(name + ': Ablauf', false, String(e).slice(0, 400)); } if (pg) await pg.context().close(); };

  /* a) Mikrofon erlaubt, aber still: Schritt vor der Frage, Hörtest, Hilfekarte Fall „hört nichts“ und Fall „hört etwas anderes“ */
  await lauf('a', async () => {
    const pg = await neu([MIKRO]); await pg.waitForSelector('#onb:not([hidden])'); await pg.evaluate(() => document.getElementById('onbgo').click()); await karte(pg, 1); await bisSpielen(pg);
    await pg.click('#lkarte .go'); await pg.waitForSelector('.mikvor', { timeout: 5000 });
    pr('N10: vor der Mikrofon-Frage steht ein eigener Schritt, das Handy wurde noch nicht gefragt', /Nichts wird gespeichert oder verschickt/.test(await pg.textContent('.mikvor')) && !(await pg.evaluate(() => window.__mikro)));
    await pg.click('.mikvor .mdgo'); pr('Hörtest: „Spiel irgendeine Taste“ mit Pegel', await wT(pg, 'Spiel irgendeine Taste', 5000) && await pg.isVisible('#hoerk .hh-pg'));
    pr('Hörtest: nach 3 s Stille noch keine Hilfe', await pg.evaluate(async () => { await new Promise(r => setTimeout(r, 3000)); return document.querySelector('#hoerk h3').textContent === 'Spiel irgendeine Taste'; }));
    pr('Hörtest: nach 8 s Stille „Ich höre nichts“ mit Wegen', await wT(pg, 'Ich höre nichts', 9000), await pg.evaluate(() => [].map.call(document.querySelectorAll('#hoerk [data-w]'), x => x.textContent)));
    pr('Hörtest: Ausweg „Ich habe gerade kein Klavier“ steht da', await pg.evaluate(() => [].some.call(document.querySelectorAll('#hoerk [data-w]'), x => x.textContent === 'Ich habe gerade kein Klavier')));
    await pg.evaluate(() => __mik.ton(69)); pr('Hörtest: irgendein Ton, dann „Ich höre dich“', await wT(pg, 'Ich höre dich', 4000));
    pr('danach beginnt die Lektion mit Ton 1', await ton1(pg) && !(await pg.$('#hoerk')), await pg.textContent('#mstat'));
    pr('Hörtest ist gemerkt', await pg.evaluate(() => localStorage.getItem('kt:hoertest')) === '1');
    await pg.evaluate(() => __mik.still());
    pr('N1: nach 5 s ohne Ton noch keine Karte', await pg.evaluate(async () => { await new Promise(r => setTimeout(r, 5000)); return !document.getElementById('hoerk'); }));
    pr('N1 Fall a: stilles Mikrofon, nach 8 s „Ich höre nichts“', await wT(pg, 'Ich höre nichts', 6000), await pg.evaluate(() => ({ text: document.getElementById('hhP').textContent, wege: [].map.call(document.querySelectorAll('#hoerk [data-w]'), x => x.textContent), pegel: getComputedStyle(document.querySelector('#hoerk .hh-pg')).display })));
    pr('N1: Hintergrund ist gesperrt, Update wartet', await pg.evaluate(() => __kt.sperre() === true && document.getElementById('app').hasAttribute('inert')));
    await pg.evaluate(() => __mik.ton(62)); pr('N1 Fall b: falscher Ton, Karte wechselt und zeigt die gesuchte Taste', await wT(pg, 'Ich höre dich, aber nicht den gesuchten Ton', 5000) && await pg.evaluate(() => document.querySelector('#hoerk .hh-kl b').textContent === 'C' && document.querySelectorAll('#hoerk .hh-kl .z').length === 1), await pg.evaluate(() => document.querySelector('#hoerk .hh-kl b') && document.querySelector('#hoerk .hh-kl b').textContent));
    pr('Zurück schließt die Karte', await pg.evaluate(() => ktBack() === true && !document.getElementById('hoerk') && __kt.P.active));
    await pg.evaluate(() => __mik.still());
    pr('N1: an derselben Stelle kommt die Karte kein zweites Mal', await pg.evaluate(async () => { await new Promise(r => setTimeout(r, 9500)); return !document.getElementById('hoerk'); }));
    await pg.evaluate(() => document.getElementById('next').click());
    pr('N1: an der nächsten Stelle wieder nach 8 s', await wT(pg, 'Ich höre nichts', 11000) && /Ton 2 /.test(await pg.textContent('#mstat')));
    await pg.evaluate(() => [].find.call(document.querySelectorAll('#hoerk [data-w]'), x => x.dataset.w === 'weiter').click());
    pr('„Diesen Ton überspringen“ geht zum nächsten Ton', await pg.waitForFunction(() => /^Ton 3 /.test(document.getElementById('mstat').textContent) && !document.getElementById('hoerk'), null, { timeout: 3000 }).then(() => true, () => false), await pg.textContent('#mstat'));
    return pg;
  });

  /* b) E-Piano per Kabel: Ton bei Sekunde 7 (keine Karte), dieselbe Frist, Text ohne Pegel, Karte schließt sich beim richtigen Ton, „Nur ansehen“ */
  await lauf('b', async () => {
    const pg = await neu([PIANO, GESPERRT], { 'kt:onb': '1' }); await pg.evaluate(() => KTLektion.oeffnen(1)); await karte(pg, 1);
    await pg.evaluate(async () => { __p.an(); __kt.ui.openPractice(); document.getElementById('midigo').click(); await new Promise(r => setTimeout(r, 120)); }); await karte(pg, 1); await bisSpielen(pg); await pg.click('#lkarte .go');
    pr('Kabel: kein Schritt zur Mikrofon-Frage, Hörtest ohne Pegel', await wT(pg, 'Spiel irgendeine Taste', 5000) && !(await pg.$('.mikvor')) && !(await pg.isVisible('#hoerk .hh-pg')) && !(await pg.evaluate(() => window.__mikro)), await pg.evaluate(() => document.getElementById('hhP') && document.getElementById('hhP').textContent));
    await pg.evaluate(() => __p.druck(70)); pr('Kabel: irgendeine Taste, dann „Ich höre dich“ und Ton 1', await wT(pg, 'Ich höre dich', 3000) && await ton1(pg));
    const x = await pg.evaluate(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), P = __kt.P; await w(7000); const vor = !document.getElementById('hoerk'); __p.druck(P.ev[0].ps[0]); await w(1500); return { vor, nach: !document.getElementById('hoerk'), stat: document.getElementById('mstat').textContent }; });
    pr('N1: Ton kommt bei Sekunde 7, keine Karte', x.vor && x.nach && /^Ton 2 /.test(x.stat), x);
    pr('N1 Kabel: nach 8 s „Es kommt keine Taste an“, kein Pegel, kein Knopf „Per Kabel verbinden“', await wT(pg, 'Es kommt keine Taste an', 11000) && !(await pg.isVisible('#hoerk .hh-pg')) && await pg.evaluate(() => ![].some.call(document.querySelectorAll('#hoerk [data-w]'), x => x.dataset.w === 'kabel')));
    await pg.evaluate(() => __p.druck(__kt.P.ev[1].ps[0] + 2)); pr('N1 Kabel: falsche Taste, „Das war eine andere Taste“', await wT(pg, 'Das war eine andere Taste', 3000));
    await pg.evaluate(() => __p.druck(__kt.P.ev[1].ps[0])); pr('N1: richtiger Ton, die Karte schließt sich von selbst', await pg.waitForFunction(() => !document.getElementById('hoerk') && /^Ton 3 /.test(document.getElementById('mstat').textContent), null, { timeout: 3000 }).then(() => true, () => false));
    await wT(pg, 'Es kommt keine Taste an', 11000); await pg.evaluate(() => [].find.call(document.querySelectorAll('#hoerk [data-w]'), x => x.dataset.w === 'ansehen').click());
    pr('„Nur ansehen“ spielt die Lektion vor', await pg.waitForFunction(() => !document.querySelector('video').paused && !__kt.P.active && !document.getElementById('hoerk'), null, { timeout: 4000 }).then(() => true, () => false));
    await karte(pg, 1); pr('nach dem Ansehen steht wieder „Jetzt spielen“', await pg.textContent('#lkarte .go') === 'Jetzt spielen');
    await pg.click('#lkarte .go'); pr('zweiter Start von Lektion 1: kein Hörtest mehr', await ton1(pg) && !(await pg.$('#hoerk')));
    return pg;
  });

  /* c) Mikrofon gesperrt: Entscheidung gilt, sofort vorspielen, Weiter erst nach dem Zusehen, kein Sperrblatt in Lektion 2 */
  await lauf('c', async () => {
    const pg = await neu([GESPERRT], { 'kt:onb': '1' }); await pg.evaluate(() => KTLektion.oeffnen(1)); await karte(pg, 1); await bisSpielen(pg); await pg.click('#lkarte .go');
    await pg.waitForSelector('.mikvor'); await pg.click('.mikvor .mdgo'); await pg.waitForSelector('.micdeny:not(.mikvor)', { timeout: 5000 });
    const t = await pg.textContent('.micdeny'); pr('N11: Sperrblatt ohne „Warten und Mitspielen“, mit dem Weg zum Erlauben', !/Warten und Mitspielen/.test(t) && /Zulassen/.test(t) && /Ohne Mikrofon weiter/.test(t) && !(await pg.$('#lkarte')), t.slice(0, 160));
    await pg.click('.micdeny .mdno');
    pr('N11: „Ohne Mikrofon weiter“ spielt sofort vor, keine zweite Karte', await pg.waitForFunction(() => !document.querySelector('video').paused, null, { timeout: 4000 }).then(() => true, () => false) && !(await pg.$('#lkarte')) && await pg.evaluate(() => localStorage.getItem('kt:ohnemik')) === '1');
    pr('N11: solange es läuft, ist die Lektion nicht abgehakt', await pg.evaluate(() => KTLektion.stand()[0]) === 0);
    await karte(pg, 1); pr('N11: nach dem Zusehen „Nächste Lektion“', await pg.textContent('#lkarte .go') === 'Nächste Lektion' && await pg.textContent('#lkarte .lk-h') === 'Nochmal ansehen');
    await pg.click('#lkarte .go'); await karte(pg, 2); await bisSpielen(pg, 'Ansehen');
    pr('N11: Lektion 2 bietet „Ansehen“ und „Mikrofon erlauben“, der Hinweis aufs Mikrofon fehlt', await pg.textContent('#lkarte .lk-h') === 'Mikrofon erlauben' && !/hört übers Mikrofon/.test(await pg.textContent('#lkarte')), await pg.textContent('#lkarte'));
    await pg.click('#lkarte .go'); pr('N11: Lektion 2 spielt vor, kein Sperrblatt', await pg.waitForFunction(() => !document.querySelector('video').paused, null, { timeout: 4000 }).then(() => true, () => false) && !(await pg.$('.micdeny')));
    await karte(pg, 2); await pg.click('#lkarte .lk-h'); pr('N11: Nochmal ansehen läuft', await pg.waitForFunction(() => !document.querySelector('video').paused, null, { timeout: 4000 }).then(() => true, () => false));
    await pg.evaluate(() => { document.querySelector('video').pause(); KTLektion.oeffnen(3); }); await karte(pg, 3); await bisSpielen(pg, 'Ansehen'); await pg.click('#lkarte .lk-h');
    pr('N11: „Mikrofon erlauben“ fragt neu und zeigt bei Sperre den Weg', await pg.waitForSelector('.micdeny:not(.mikvor)', { timeout: 5000 }).then(() => true, () => false) && /Zulassen/.test(await pg.textContent('.micdeny')));
    return pg;
  });

  console.log(rot ? rot + ' Fehler' : 'alles gut'); await b.close(); srv.close(); process.exitCode = rot ? 1 : 0;
});
