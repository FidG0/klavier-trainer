// Die ersten Minuten eines neuen Nutzers (Paket Erste Minuten, 26.12.2026): Schritt vor der Mikrofon-Frage, Hörtest, Hilfekarte „Ich höre nichts“,
// Mikrofon gesperrt, Lernkarte, Sterne. Mikrofon und E-Piano sind nachgemacht, App und Auswertung sind echt.
// node -r ./tests/werkbank/schnell.js tests/erste-minuten/pruefen.js [App-Ordner] [nur: a,b,c,d,e,f,g,h,i]     eigener Server, Exit 1 bei Fehler
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const R = path.resolve(process.argv[2] || path.join(__dirname, '..', '..')), NUR = (process.argv[3] || 'a,b,c,d,e,f,g,h,i').split(','), TYP = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json', '.wasm': 'application/wasm', '.webmanifest': 'application/json' };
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
  const neu = async (init, speicher, gr, zusatz) => { const c = await b.newContext({ viewport: gr || { width: 384, height: 782 }, serviceWorkers: 'block' }), pg = await c.newPage(); pg.err = []; pg.on('pageerror', e => pg.err.push(String(e)));
    await pg.addInitScript(GRUND); for (const f of init) await pg.addInitScript(f); if (speicher) await pg.addInitScript(s => { if (!localStorage.getItem('__w')) { localStorage.setItem('__w', '1'); for (const k in s) localStorage.setItem(k, s[k]); } }, speicher);
    await pg.goto('http://localhost:' + srv.address().port + '/index.html' + (zusatz || '')); await pg.waitForSelector('#splash', { state: 'detached', timeout: 60000 }); return pg; };
  const karte = (pg, n) => pg.waitForFunction(n => { const k = document.querySelector('#lkarte .n'); return k && k.textContent.indexOf('Lektion ' + n + ' von 5') >= 0; }, n, { timeout: 30000 });
  const bisSpielen = async (pg, wort) => { while (await pg.textContent('#lkarte .go') !== (wort || 'Jetzt spielen')) await pg.click('#lkarte .go'); };
  const titel = pg => pg.evaluate(() => { const e = document.querySelector('#hoerk h3'); return e ? e.textContent : ''; });
  const wT = (pg, t, ms) => pg.waitForFunction(t => { const e = document.querySelector('#hoerk h3'); return (e ? e.textContent : '') === t; }, t, { timeout: ms || 12000 }).then(() => true, () => false);
  const ton1 = pg => pg.waitForFunction(() => (document.getElementById('mstat').textContent || '').indexOf('Ton 1 ') === 0 && document.getElementById('micbar').style.display !== 'none', null, { timeout: 8000 }).then(() => true, () => false);
  const lauf = async (name, f) => { if (NUR.indexOf(name) < 0) return; let pg = null; try { pg = await f(); if (pg) pr(name + ': keine Skriptfehler', !pg.err.length, pg.err); } catch (e) { pr(name + ': Ablauf', false, String(e).slice(0, 400)); } if (pg) await pg.context().close(); };

  /* a) Mikrofon erlaubt, aber still: Schritt vor der Frage, Hörtest, Hilfekarte Fall „hört nichts“ und Fall „hört etwas anderes“ */
  await lauf('a', async () => {
    const pg = await neu([MIKRO]); await pg.waitForSelector('#onb:not([hidden])'); await pg.evaluate(() => document.getElementById('onbgo').click()); await karte(pg, 1); await bisSpielen(pg);
    await pg.click('#lkarte .go'); await pg.waitForSelector('.mikvor', { timeout: 5000 });
    pr('N10: vor der Mikrofon-Frage steht ein eigener Schritt, das Handy wurde noch nicht gefragt', /Nichts wird gespeichert oder verschickt/.test(await pg.textContent('.mikvor')) && !(await pg.evaluate(() => window.__mikro)));
    await pg.click('.mikvor .mdgo'); pr('Hörtest: „Spiel irgendeine Taste“ mit Pegel', await wT(pg, 'Spiel irgendeine Taste', 5000) && await pg.isVisible('#hoerk .hh-pg'));
    /* 26.12. (Prüfung 2, K8): der Hörtest galt schon beim Öffnen als erledigt, wer mit Zurück abbrach, sah ihn nie wieder */
    pr('K8: solange der Hörtest offen ist, gilt er nicht als erledigt', await pg.evaluate(() => localStorage.getItem('kt:hoertest')) === null);
    await pg.evaluate(() => ktBack()); await karte(pg, 1); const k8 = await pg.evaluate(() => localStorage.getItem('kt:hoertest')); await pg.click('#lkarte .go');
    pr('K8: Zurück im Hörtest merkt nichts, beim nächsten „Jetzt spielen“ kommt der Hörtest wieder', k8 === null && await wT(pg, 'Spiel irgendeine Taste', 5000), k8);
    pr('Hörtest: nach 3 s Stille noch keine Hilfe', await pg.evaluate(async () => { await new Promise(r => setTimeout(r, 3000)); return document.querySelector('#hoerk h3').textContent === 'Spiel irgendeine Taste'; }));
    pr('Hörtest: nach 8 s Stille „Ich höre nichts“ mit Wegen', await wT(pg, 'Ich höre nichts', 9000), await pg.evaluate(() => [].map.call(document.querySelectorAll('#hoerk [data-w]'), x => x.textContent)));
    pr('Hörtest: Ausweg „Ich habe gerade kein Klavier“ steht da', await pg.evaluate(() => [].some.call(document.querySelectorAll('#hoerk [data-w]'), x => x.textContent === 'Ich habe gerade kein Klavier')));
    await pg.evaluate(() => __mik.ton(69)); pr('Hörtest: irgendein Ton, dann „Ich höre dich“', await wT(pg, 'Ich höre dich', 4000));
    pr('danach beginnt die Lektion mit Ton 1', await ton1(pg) && !(await pg.$('#hoerk')), await pg.textContent('#mstat'));
    pr('Hörtest ist gemerkt', await pg.evaluate(() => localStorage.getItem('kt:hoertest')) === '1');
    await pg.evaluate(() => __mik.still());
    /* 26.12. (Prüfung 2, W1): Die App hat den Nutzer eben gehört (Hörtest bestanden). Dann legt sich die Karte „Ich höre nichts“ nie von selbst übers Spiel */
    pr('W1: Hörtest bestanden, danach 9,5 s Ruhe: keine Karte, nichts gesperrt, die Übung läuft', await pg.evaluate(async () => { await new Promise(r => setTimeout(r, 9500)); return !document.getElementById('hoerk') && __kt.sperre() !== true && __kt.P.active; }));
    pr('W1: nach 15 s Ruhe steht ein kleiner Satz mit dem gesuchten Ton in der Hörleiste, weiter ohne Karte und ohne Sperre', await pg.waitForFunction(() => document.getElementById('mhear').textContent === 'Lass dir Zeit. Gesucht ist das C.', null, { timeout: 9000 }).then(() => true, () => false) && await pg.evaluate(() => !document.getElementById('hoerk') && __kt.sperre() !== true && __kt.P.active && /^Ton 1 /.test(document.getElementById('mstat').textContent)), await pg.textContent('#mhear'));
    /* 26.12. (Runde 2): fester kleiner Weg in der Hörleiste, weil die Karte je Stelle nur einmal von selbst kommt */
    const weg = await pg.evaluate(() => { const b = document.getElementById('mhilf'); if (!b) return null; const r = b.getBoundingClientRect(), m = document.getElementById('micbar').getBoundingClientRect(); return { text: b.textContent, sichtbar: getComputedStyle(b).display !== 'none' && r.height >= 24, drin: r.left >= 0 && r.right <= innerWidth && m.left >= 0 && m.right <= innerWidth, tippbar: document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) === b }; });
    pr('fester Weg: in der Hörleiste steht „Ton kommt nicht an?“, sichtbar und antippbar', !!weg && weg.text === 'Ton kommt nicht an?' && weg.sichtbar && weg.drin && weg.tippbar, weg);
    await pg.click('#mhilf'); await pg.waitForSelector('#hoerk h3', { timeout: 3000 }).catch(() => {});   /* an dieser Stelle kam vorher ein falscher Ton an: die Karte nennt dann diesen Fall */
    pr('fester Weg: ein Tipp öffnet die Hilfekarte von Hand, auch wenn die App schon gehört hat', /^Ich höre (nichts|dich, aber nicht den gesuchten Ton)$/.test(await titel(pg)) && /Ton 1 /.test(await pg.textContent('#mstat')) && await pg.evaluate(() => __kt.sperre() === true), await titel(pg));
    pr('fester Weg: solange die Karte offen ist, ist die Zeile weg, Zurück schließt die Karte', await pg.evaluate(async () => { await new Promise(r => setTimeout(r, 600)); const b = document.getElementById('mhilf'), weg = !b || getComputedStyle(b).display === 'none'; return weg && ktBack() === true && !document.getElementById('hoerk') && __kt.P.active; }));
    await pg.evaluate(() => document.getElementById('next').click()); await pg.waitForFunction(() => /^Ton 2 /.test(document.getElementById('mstat').textContent), null, { timeout: 3000 }).catch(() => {});
    pr('W1: an der nächsten Stelle kommt die Karte nicht von selbst (9,5 s)', await pg.evaluate(async () => { await new Promise(r => setTimeout(r, 9500)); return !document.getElementById('hoerk') && /^Ton 2 /.test(document.getElementById('mstat').textContent); }));
    await pg.click('#mhilf'); await pg.waitForSelector('#hoerk h3', { timeout: 3000 }).catch(() => {});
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
    /* 26.12. (Prüfung 2, W1): Das E-Piano kam eben an. Dann kommt die Karte nicht mehr von selbst, nach 15 s Ruhe steht der kleine Satz da, die Karte öffnet man von Hand */
    pr('W1 Kabel: nach 9,5 s Ruhe keine Karte', await pg.evaluate(async () => { await new Promise(r => setTimeout(r, 9500)); return !document.getElementById('hoerk') && __kt.sperre() !== true; }));
    pr('W1 Kabel: nach 15 s Ruhe der kleine Satz mit dem gesuchten Ton', await pg.waitForFunction(() => /^Lass dir Zeit\. Gesucht ist das [A-H][a-z]*\.$/.test(document.getElementById('mhear').textContent), null, { timeout: 9000 }).then(() => true, () => false) && !(await pg.$('#hoerk')), await pg.textContent('#mhear'));
    await pg.click('#mhilf');
    pr('N1 Kabel: von Hand geöffnet „Es kommt keine Taste an“, kein Pegel, kein Knopf „Per Kabel verbinden“', await wT(pg, 'Es kommt keine Taste an', 11000) && !(await pg.isVisible('#hoerk .hh-pg')) && await pg.evaluate(() => ![].some.call(document.querySelectorAll('#hoerk [data-w]'), x => x.dataset.w === 'kabel')));
    await pg.evaluate(() => __p.druck(__kt.P.ev[1].ps[0] + 2)); pr('N1 Kabel: falsche Taste, „Das war eine andere Taste“', await wT(pg, 'Das war eine andere Taste', 3000));
    await pg.evaluate(() => __p.druck(__kt.P.ev[1].ps[0])); pr('N1: richtiger Ton, die Karte schließt sich von selbst', await pg.waitForFunction(() => !document.getElementById('hoerk') && /^Ton 3 /.test(document.getElementById('mstat').textContent), null, { timeout: 3000 }).then(() => true, () => false));
    await pg.waitForSelector('#mhilf', { state: 'visible', timeout: 8000 }).catch(() => {}); await pg.click('#mhilf'); await wT(pg, 'Es kommt keine Taste an', 5000); await pg.evaluate(() => [].find.call(document.querySelectorAll('#hoerk [data-w]'), x => x.dataset.w === 'ansehen').click());
    pr('„Nur ansehen“ spielt die Lektion vor', await pg.waitForFunction(() => !document.querySelector('video').paused && !__kt.P.active && !document.getElementById('hoerk'), null, { timeout: 4000 }).then(() => true, () => false));
    await pg.evaluate(() => { const v = document.querySelector('video'); v.currentTime = Math.max(0, v.duration - 1); }); await karte(pg, 1);
    /* 26.12. (Prüfung 2, W2): „Nur ansehen“ war eine Sackgasse (danach wieder nur „Jetzt spielen“). Jetzt geht es auch weiter */
    pr('W2: nach „Nur ansehen“ bietet die Karte „Nächste Lektion“ und „Jetzt spielen“ an', await pg.textContent('#lkarte .go') === 'Nächste Lektion' && await pg.textContent('#lkarte .lk-h') === 'Jetzt spielen' && await pg.textContent('#lkarte h4') === 'Gut zugeschaut', await pg.textContent('#lkarte'));
    await pg.click('#lkarte .lk-h'); pr('zweiter Start von Lektion 1: kein Hörtest mehr', await ton1(pg) && !(await pg.$('#hoerk')));
    return pg;
  });

  /* c) Mikrofon gesperrt: Entscheidung gilt, sofort vorspielen, Weiter erst nach dem Zusehen, kein Sperrblatt in Lektion 2 */
  await lauf('c', async () => {
    const pg = await neu([GESPERRT], { 'kt:onb': '1' }); await pg.evaluate(() => KTLektion.oeffnen(1)); await karte(pg, 1); await bisSpielen(pg); await pg.click('#lkarte .go');
    await pg.waitForSelector('.mikvor'); pr('N10: Hintergrund gesperrt, Zurück schließt den Schritt und entscheidet nichts', await pg.evaluate(async () => { const s = __kt.sperre() === true, z = ktBack(); await new Promise(r => setTimeout(r, 400)); const k = document.querySelector('#lkarte .go'); return s && z === true && !document.querySelector('.mikvor') && !__kt.P.active && !localStorage.getItem('kt:ohnemik') && !!k && k.textContent === 'Jetzt spielen' && !window.__mikro; }));
    await pg.click('#lkarte .go'); await pg.waitForSelector('.mikvor'); await pg.click('.mikvor .mdgo'); await pg.waitForSelector('.micdeny:not(.mikvor)', { timeout: 5000 });
    /* 26.12. (Prüfung 2, K1): Zurück auf dem Sperrblatt setzte dauerhaft „ohne Mikrofon“ und spielte los */
    pr('K1: Zurück auf „Das Mikrofon ist gesperrt“ entscheidet nichts: Karte „Jetzt spielen“ steht wieder da, nichts gemerkt, nichts läuft', await pg.evaluate(async () => { const z = ktBack(); await new Promise(r => setTimeout(r, 500)); const k = document.querySelector('#lkarte .go'); return z === true && !document.querySelector('.micdeny') && !localStorage.getItem('kt:ohnemik') && document.querySelector('video').paused && !__kt.P.active && !!k && k.textContent === 'Jetzt spielen'; }), await pg.evaluate(() => [localStorage.getItem('kt:ohnemik'), document.querySelector('video').paused]));
    await pg.click('#lkarte .go'); await pg.waitForSelector('.micdeny:not(.mikvor)', { timeout: 5000 });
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

  /* d) nach den fünf Lektionen: Lernkarte bleibt, Sterne zählen, „Üben“ führt zum ersten Lied, Abschlussseite, Lektion mit drei Knöpfen, Rückmeldung */
  await lauf('d', async () => {
    const pg = await neu([PIANO, GESPERRT], { 'kt:onb': '1', 'kt:level': '1', 'kt:lekt': '[2,3,3,3,3]', 'kt:hoertest': '1' }); await pg.waitForSelector('#lkhome', { timeout: 8000 });
    const h = await pg.textContent('#lkhome'); pr('N5: Lernkarte bleibt nach Lektion 5 und zeigt das erste Lied', /Weiter lernen/.test(h) && /Dein erstes Lied/.test(h) && /Alle meine Entchen/.test(h), h.slice(0, 80));
    pr('N6, N27: Ring zählt die 14 Lektionssterne und sagt „Sterne“', await pg.evaluate(() => document.getElementById('hsStars').textContent === '14' && /Sterne/.test(document.getElementById('hsRing').textContent)), await pg.textContent('#hsRing'));
    await pg.evaluate(() => { KTSammlung.pruefen(); [].find.call(document.querySelectorAll('#bnav button'), x => /Fortschritt/.test(x.textContent)).click(); }); await pg.waitForTimeout(900);
    const f = await pg.evaluate(() => ({ t: document.getElementById('pgbody').innerText.replace(/\s+/g, ' ').slice(0, 400), e: localStorage.getItem('kt:erfolge') }));
    pr('N6: Fortschritt zeigt 14 von 15 Sternen, Erfolge „Erster Stern“ und „Erste Schritte“ sind da', /14 \/ 15 Sterne/.test(f.t) && /stern1/.test(f.e) && /lekt5/.test(f.e), f);
    await pg.evaluate(() => [].find.call(document.querySelectorAll('#bnav button'), x => /Üben/.test(x.textContent)).click());
    await pg.waitForSelector('#lkarte.lk-lied', { timeout: 30000 }); pr('N5, N4: „Üben“ führt zum ersten Lied, mit Karte „Erst anhören“ und „Jetzt spielen“', await pg.evaluate(() => /entchen/.test(__kt.S.songId) && document.querySelector('#lkarte .lk-h').textContent === 'Erst anhören' && document.querySelector('#lkarte .go').textContent === 'Jetzt spielen' && document.querySelector('video').paused));
    await pg.evaluate(async () => { __p.an(); await KTMidi.verbinden(); await new Promise(r => setTimeout(r, 150)); }); await pg.click('#lkarte .go');
    pr('N4: „Jetzt spielen“ startet Teil 1 mit der rechten Hand im Warten', await pg.waitForFunction(() => __kt.P.active && __kt.P.mode === 'wait' && __kt.P.hand === 'R' && __kt.P.sec === 0, null, { timeout: 5000 }).then(() => true, () => false));
    pr('im Lied bleibt die volle Bedienung (nur Lektionen haben drei Knöpfe)', await pg.evaluate(() => !document.body.classList.contains('lk-nur')));
    await pg.evaluate(() => { KTLektion.abschluss(); }); await pg.waitForSelector('#lkende');
    pr('N24: Abschlussseite mit Abzeichen, drei Punkten und großem Knopf zum ersten Lied', await pg.evaluate(() => document.querySelectorAll('#lkende li').length === 3 && !!document.querySelector('#lkende svg.lke-o') && /ersten Lied/.test(document.querySelector('#lkende .go').textContent) && __kt.sperre() === true));
    /* 26.12. (Prüfung 2, K2): die Erfolgsblase lag über der Abschlussseite und der Liedkarte. Sie wartet jetzt, bis die Karte zu ist */
    pr('K2: ein neuer Erfolg wartet, solange die Abschlussseite offen ist', await pg.evaluate(async () => { localStorage.setItem('kt:erfolge', '[]'); KTSammlung.pruefen(); await new Promise(r => setTimeout(r, 700)); const x = document.getElementById('erneu'); return !!x && getComputedStyle(x).display === 'none'; }));
    pr('N24: Zurück schließt die Abschlussseite', await pg.evaluate(async () => { const a = ktBack(); await new Promise(r => setTimeout(r, 900)); return a === true && !document.getElementById('lkende') && document.body.classList.contains('home-on'); }));
    pr('K2: ist die Abschlussseite zu, erscheint die Erfolgsblase', await pg.evaluate(async () => { await new Promise(r => setTimeout(r, 700)); const x = document.getElementById('erneu'); return !!x && getComputedStyle(x).display !== 'none'; }));
    await pg.evaluate(() => KTLektion.oeffnen(1)); await karte(pg, 1);
    pr('K2: über der Karte einer Lektion ist die Blase wieder weg', await pg.evaluate(async () => { await new Promise(r => setTimeout(r, 500)); const x = document.getElementById('erneu'); return !x || getComputedStyle(x).display === 'none'; }));
    await bisSpielen(pg); await pg.click('#lkarte .go'); await ton1(pg);
    const k = await pg.evaluate(() => { const sicht = e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); if (r.width < 2 || r.height < 2 || c.display === 'none' || c.visibility === 'hidden') return false; const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!t && (t === e || e.contains(t)); };
      return { kn: [].filter.call(document.querySelectorAll('button,[role=button],label.ib'), sicht).map(e => e.textContent.trim() || e.id), ton: document.getElementById('mnotes').textContent }; });
    pr('N15: in der Lektion nur drei Knöpfe: Zurück, Nochmal anhören, Überspringen', k.kn.length === 3 && k.kn.join('|') === 'Zurück|Nochmal anhören|Überspringen', k.kn);
    pr('N17: Notenname ohne Oktavzahl', k.ton === 'C', k.ton);
    await pg.evaluate(() => __p.druck(62)); await pg.waitForTimeout(350);
    pr('N17: falsche Taste, Satz mit Richtung statt „Falsch“', await pg.evaluate(() => document.getElementById('mhear').textContent === 'Das war das D. Das C liegt eine Taste weiter links.' && document.getElementById('mtitle').textContent !== 'Falsch' && !document.getElementById('micbar').classList.contains('bad')), await pg.textContent('#mhear'));
    const s = await pg.evaluate(() => [__kt.lektFalsch([61], [60], []), __kt.lektFalsch([60], [61], []), __kt.lektFalsch([66], [60], []), __kt.lektFalsch([64], [67], []), __kt.lektFalsch([72], [60], []), __kt.lektFalsch([59], [60], []), __kt.lektFalsch([64], [65], [])]);
    pr('N17: Richtung und Abstand stimmen, auch mit schwarzen Tasten', s[0] === 'Das war das Cis. Das C liegt direkt links daneben.' && s[1] === 'Das war das C. Das Cis liegt direkt rechts daneben.' && s[2] === 'Das war das Fis. Das C liegt sechs Tasten weiter links, die schwarzen mitgezählt.' && s[3] === 'Das war das E. Das G liegt zwei Tasten weiter rechts.' && s[4] === 'Das war ein anderes C. Das gesuchte C liegt weiter links.' && s[5] === 'Das war das H. Das C liegt eine Taste weiter rechts.' && s[6] === 'Das war das E. Das F liegt eine Taste weiter rechts.', s);
    await pg.evaluate(() => [].find.call(document.querySelectorAll('#lkleiste button'), x => x.dataset.w === 'z').click());
    await karte(pg, 1); pr('N15: „Zurück“ führt zur Karte der Lektion, die Übung ist beendet', await pg.evaluate(() => !__kt.P.active && !document.body.classList.contains('lk-nur') && document.querySelector('#lkarte .go').textContent === 'Jetzt spielen'));
    pr('T21: „Für Tüftler“ steht ohne ?dbg=1 nicht in den Einstellungen', await pg.evaluate(() => { const t = document.querySelector('details.stuef'); return !!t && getComputedStyle(t).display === 'none'; }));
    return pg;
  });

  /* e) Für Elise in der Stufe der gewählten Erfahrung, kleines Handy, Tüftler-Seite mit ?dbg=1 */
  await lauf('e', async () => {
    for (const [lv, name] of [['1', 'Leicht'], ['2', 'Mittel']]) {
      const pg = await neu([GESPERRT], { 'kt:onb': '1', 'kt:level': lv }, { width: 320, height: 568 }, lv === '2' ? '?dbg=1' : ''); await pg.waitForSelector('#bsp', { timeout: 8000 });
      const vor = await pg.textContent('#bsp small em'); await pg.evaluate(() => document.getElementById('bsp').click());
      await pg.waitForFunction(() => /Für Elise/.test(__kt.S.songId || '') && __kt.S.notes.length > 5 && !document.body.classList.contains('home-on'), null, { timeout: 40000 });
      const x = await pg.evaluate(() => ({ st: __kt.S.stufe, knopf: document.getElementById('stufebtn').textContent }));
      pr('N12: Erfahrung ' + lv + ': Karte sagt „' + name + '“, Für Elise öffnet in „' + name + '“', vor === name && x.knopf === name && x.st === +lv, { vor, x });
      if (lv === '1') { await pg.evaluate(() => ktBack()); await pg.waitForFunction(() => document.body.classList.contains('home-on'), null, { timeout: 5000 }); await pg.waitForTimeout(900);
        pr('N12: nach dem Öffnen nennt die Karte weiter dieselbe Stufe', await pg.textContent('#bsp small em') === name);
        pr('N40: bei 320 Breite stoßen die Reiter unten nicht aneinander', await pg.evaluate(() => { const B = [].map.call(document.querySelectorAll('#bnav button'), e => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect(); }); return B.every((r, i) => !i || r.left - B[i - 1].right >= 3); }), await pg.evaluate(() => [].map.call(document.querySelectorAll('#bnav button'), e => { const r = document.createRange(); r.selectNodeContents(e); const q = r.getBoundingClientRect(); return [Math.round(q.left), Math.round(q.right)]; })));
        pr('T21: ohne ?dbg=1 keine Tüftler-Seite', await pg.evaluate(() => getComputedStyle(document.querySelector('details.stuef')).display === 'none')); }
      else pr('T21: mit ?dbg=1 ist die Tüftler-Seite da', await pg.evaluate(() => !document.querySelector('details.stuef').hidden && document.querySelector('details.stuef').style.display !== 'none'));
      pr('e' + lv + ': keine Skriptfehler', !pg.err.length, pg.err); await pg.context().close();
    }
    return null;
  });

  /* f) 26.12. (Prüfung 2, W1): der feste Testfall „langsamer Anfänger“. Neuer Nutzer, Hörtest bestanden, dann 10 bis 20 s je Ton, sonst alles richtig, über die ganze Lektion 1.
     Gespielt wird über das nachgemachte E-Piano: Das nachgemachte Mikrofon liefert in den Pausen völlige Stille, danach erkennt die Tonerkennung im Container unter Last
     einen Ton mal gar nicht, mal doppelt (auch am Stand vor dieser Änderung). Die Regel, um die es hier geht (keine Karte, keine Sperre, kleiner Satz), ist für beide Wege dieselbe;
     mit Mikrofon prüft sie Abschnitt a (Ruhe nach bestandenem Hörtest). */
  await lauf('f', async () => {
    const pg = await neu([PIANO, GESPERRT], { 'kt:onb': '1' }); await pg.evaluate(() => KTLektion.oeffnen(1)); await karte(pg, 1);
    await pg.evaluate(async () => { __p.an(); __kt.ui.openPractice(); document.getElementById('midigo').click(); await new Promise(r => setTimeout(r, 120)); }); await karte(pg, 1); await bisSpielen(pg); await pg.click('#lkarte .go');
    await wT(pg, 'Spiel irgendeine Taste', 5000); await pg.evaluate(() => __p.druck(70)); await wT(pg, 'Ich höre dich', 4000);
    pr('f: Hörtest bestanden, die Lektion beginnt mit Ton 1', await ton1(pg));
    const r = await pg.evaluate(async WART => { const w = ms => new Promise(r => setTimeout(r, ms)), P = __kt.P, stat = () => document.getElementById('mstat').textContent, erg = () => document.getElementById('resc').style.display === 'flex', o = { karte: 0, sperre: 0, frueh: 0, satz: [], toene: 0 };
      for (let i = 0; i < WART.length && !erg(); i++) {
        const m = /^Ton (\d+)/.exec(stat()), k = m ? +m[1] - 1 : 0, t0 = Date.now(); let satz = '';
        while (Date.now() - t0 < WART[i] * 1000) { await w(250); if (document.getElementById('hoerk')) o.karte++; if (__kt.sperre() === true) o.sperre++; const h = document.getElementById('mhear').textContent; if (/^Lass dir Zeit/.test(h)) { if (!satz && Date.now() - t0 < 14500) o.frueh++; satz = h; } }
        o.satz.push(satz); __p.druck(P.ev[k].ps[0]); const z = Date.now(); while (Date.now() - z < 6000 && !erg() && !new RegExp('^Ton ' + (k + 2) + ' ').test(stat())) await w(100);
        if (erg() || new RegExp('^Ton ' + (k + 2) + ' ').test(stat())) o.toene++;
      }
      await w(2500); o.erg = erg() ? document.getElementById('resc').innerText.replace(/\s+/g, ' ').slice(0, 110) : ''; o.sterne = KTLektion.stand()[0]; o.karteEnde = !!document.getElementById('hoerk'); return o; }, [10, 18, 20, 12, 18]);   /* 18 statt 16: der Satz kommt 15 s nach Beginn der Stelle, die Uhr dafür läuft bis zu einer Sekunde später an als die Wartezeit hier */
    pr('W1 langsamer Anfänger: 10 bis 20 s je Ton über die ganze Lektion, nie eine Hilfekarte, nie gesperrt', r.karte === 0 && r.sperre === 0 && !r.karteEnde && r.toene === 5, r);
    pr('W1 langsamer Anfänger: ab 15 s Ruhe steht „Lass dir Zeit. Gesucht ist das C.“ da, vorher nicht', r.frueh === 0 && r.satz[0] === '' && r.satz[3] === '' && [1, 2, 4].every(i => r.satz[i] === 'Lass dir Zeit. Gesucht ist das C.'), r.satz);
    pr('W1 langsamer Anfänger: die Lektion endet mit Ergebnis und Stern', /Lektion 1 geschafft/.test(r.erg) && r.sterne >= 1, [r.erg, r.sterne]);
    return pg;
  });

  /* g) die echte Hilfekarte bleibt für den Fall, dass in dieser Sitzung noch nie etwas ankam (Hörtest war früher schon erledigt, Mikrofon heute still) */
  await lauf('g', async () => {
    const pg = await neu([MIKRO], { 'kt:onb': '1', 'kt:hoertest': '1', 'kt:mikerkl': '1' }); await pg.evaluate(() => KTLektion.oeffnen(1)); await karte(pg, 1); await bisSpielen(pg); await pg.click('#lkarte .go');
    pr('g: ohne Hörtest gleich Ton 1', await ton1(pg) && !(await pg.$('#hoerk')), await pg.textContent('#mstat'));
    pr('N1: nach 5 s ohne Ton noch keine Karte', await pg.evaluate(async () => { await new Promise(r => setTimeout(r, 5000)); return !document.getElementById('hoerk'); }));
    pr('N1 Fall a: stilles Mikrofon, nach 8 s „Ich höre nichts“', await wT(pg, 'Ich höre nichts', 6000), await pg.evaluate(() => ({ text: document.getElementById('hhP').textContent, wege: [].map.call(document.querySelectorAll('#hoerk [data-w]'), x => x.textContent), pegel: getComputedStyle(document.querySelector('#hoerk .hh-pg')).display })));
    pr('N1: Hintergrund ist gesperrt, Update wartet', await pg.evaluate(() => __kt.sperre() === true && document.getElementById('app').hasAttribute('inert')));
    await pg.evaluate(() => __mik.ton(62)); pr('N1 Fall b: falscher Ton, Karte wechselt und zeigt die gesuchte Taste', await wT(pg, 'Ich höre dich, aber nicht den gesuchten Ton', 5000) && await pg.evaluate(() => document.querySelector('#hoerk .hh-kl b').textContent === 'C' && document.querySelectorAll('#hoerk .hh-kl .z').length === 1), await pg.evaluate(() => document.querySelector('#hoerk .hh-kl b') && document.querySelector('#hoerk .hh-kl b').textContent));
    pr('Zurück schließt die Karte', await pg.evaluate(() => ktBack() === true && !document.getElementById('hoerk') && __kt.P.active));
    await pg.evaluate(() => __mik.still());
    pr('N1: an derselben Stelle kommt die Karte kein zweites Mal', await pg.evaluate(async () => { await new Promise(r => setTimeout(r, 9500)); return !document.getElementById('hoerk'); }));
    await pg.evaluate(() => document.getElementById('next').click()); await pg.waitForFunction(() => /^Ton 2 /.test(document.getElementById('mstat').textContent), null, { timeout: 3000 }).catch(() => {});
    pr('W1: die Karte hat „Ich höre dich“ gesagt, danach kommt sie nicht mehr von selbst (9,5 s an der nächsten Stelle)', await pg.evaluate(async () => { await new Promise(r => setTimeout(r, 9500)); return !document.getElementById('hoerk') && /^Ton 2 /.test(document.getElementById('mstat').textContent); }));
    return pg;
  });

  /* h) 26.12. (Prüfung 2, W2): „Ich habe gerade kein Klavier“ war eine Sackgasse. Jetzt führt der Knopf durch alle fünf Lektionen bis zur Abschlussseite */
  await lauf('h', async () => {
    const pg = await neu([MIKRO], { 'kt:onb': '1' }); await pg.evaluate(() => { __kt.hh.T = 1500; KTLektion.oeffnen(1); }); await karte(pg, 1); await bisSpielen(pg); await pg.click('#lkarte .go');
    await pg.waitForSelector('.mikvor', { timeout: 5000 }); await pg.click('.mikvor .mdgo'); await wT(pg, 'Ich höre nichts', 12000);
    await pg.evaluate(() => [].find.call(document.querySelectorAll('#hoerk [data-w]'), x => x.textContent === 'Ich habe gerade kein Klavier').click());
    const laeuft = () => pg.waitForFunction(() => !document.querySelector('video').paused, null, { timeout: 8000 }).then(() => true, () => false), vor = () => pg.evaluate(() => { const v = document.querySelector('video'); v.currentTime = Math.max(0, v.duration - 1); });
    pr('W2: „Ich habe gerade kein Klavier“ spielt die Lektion vor, der Hörtest ist damit übersprungen, das Mikrofon bleibt erlaubt', await laeuft() && await pg.evaluate(() => localStorage.getItem('kt:hoertest') === '1' && !localStorage.getItem('kt:ohnemik') && !__kt.P.active && !document.getElementById('hoerk')));
    const weg = [];
    for (let n = 1; n <= 5; n++) {
      if (n > 1) { await karte(pg, n); for (let i = 0; i < 4 && await pg.textContent('#lkarte .go') !== 'Ansehen'; i++) await pg.click('#lkarte .go');
        weg.push('vor' + n + ': ' + await pg.textContent('#lkarte .lk-h') + '|' + await pg.textContent('#lkarte .go') + '|' + (await pg.evaluate(() => { const m = document.querySelector('#lkarte .lk-m'); return m ? m.textContent : ''; })));
        await pg.click('#lkarte .go'); await laeuft(); }
      await vor(); await karte(pg, n); await pg.waitForTimeout(250);
      weg.push('nach' + n + ': ' + await pg.textContent('#lkarte h4') + '|' + await pg.textContent('#lkarte .lk-h') + '|' + await pg.textContent('#lkarte .go'));
      await pg.click('#lkarte .go');
    }
    pr('W2: nach dem Zusehen steht in jeder Lektion „Nächste Lektion“ (zuletzt „Weiter“), nie die Sackgasse „Jetzt spielen“', [1, 2, 3, 4].every(n => weg.indexOf('nach' + n + ': Geht auch ohne Klavier|Nochmal ansehen|Nächste Lektion') >= 0) && weg.indexOf('nach5: Geht auch ohne Klavier|Nochmal ansehen|Weiter') >= 0, weg);
    pr('W2: die Lektionen 2 bis 5 bieten gleich „Ansehen“ an, daneben „Selbst spielen“', [2, 3, 4, 5].every(n => weg.indexOf('vor' + n + ': Selbst spielen|Ansehen|Du schaust gerade nur zu. Sterne gibt es, wenn du selbst spielst.') >= 0));
    pr('W2: am Ende die Abschlussseite, alle fünf als gesehen gemerkt, kein Stern', await pg.waitForSelector('#lkende', { timeout: 8000 }).then(() => true, () => false) && await pg.evaluate(() => localStorage.getItem('kt:lekt:gesehen') === '[1,1,1,1,1]' && KTLektion.stand().join('') === '00000' && /Spiel sie mit Klavier nach, dann gibt es die Sterne/.test(document.getElementById('lkende').textContent)), await pg.evaluate(() => [localStorage.getItem('kt:lekt:gesehen'), localStorage.getItem('kt:lekt')]));
    /* 27.12. (Runde 6): Die Seite sagte hier „Alle fünf Lektionen geschafft“ mit Abzeichen. Jetzt ehrlich: angesehen, kein Abzeichen, Knopf zur ersten Lektion ohne Stern */
    const eh = await pg.evaluate(() => { const e = document.getElementById('lkende'); KTSammlung.pruefen(); return { titel: e.querySelector('h3').textContent, alles: e.textContent, orden: !!e.querySelector('svg.lke-o'), punkte: e.querySelectorAll('li').length, knopf: e.querySelector('.go').textContent, erfolg: /lekt5/.test(localStorage.getItem('kt:erfolge') || '') }; });
    pr('R6: nur zugesehen: „Alle fünf Lektionen angesehen“, kein „geschafft“, kein Abzeichen, keine Liste, kein Erfolg „Erste Schritte“', eh.titel === 'Alle fünf Lektionen angesehen' && !/geschafft|Abzeichen/.test(eh.alles) && !eh.orden && eh.punkte === 0 && !eh.erfolg, eh);
    pr('R6: der große Knopf heißt „Lektion 1 selbst spielen“', /^Lektion 1 selbst spielen/.test(eh.knopf), eh.knopf);
    await pg.evaluate(() => document.querySelector('#lkende .lke-h').click()); await pg.waitForTimeout(900);
    await pg.evaluate(() => { __kt.hh.T = 8000; KTLektion.oeffnen(2); }); await karte(pg, 2); for (let i = 0; i < 4 && await pg.textContent('#lkarte .go') !== 'Ansehen'; i++) await pg.click('#lkarte .go'); await pg.click('#lkarte .lk-h');
    pr('W2: „Selbst spielen“ beginnt die Übung mit Ton 1, kein Hörtest, keine Sperrkarte', await ton1(pg) && !(await pg.$('#hoerk')) && await pg.evaluate(() => __kt.P.active && __kt.P.mode === 'wait'));
    /* 27.12. (Runde 6): der Knopf der ehrlichen Abschlussseite führt zur ersten Lektion ohne Stern, und dort heißt es wieder „Jetzt spielen“ statt „Ansehen“ */
    await pg.evaluate(() => { __ktImp.showHome(); KTLektion.abschluss(); }); await pg.waitForSelector('#lkende'); await pg.evaluate(() => document.querySelector('#lkende .go').click());
    await karte(pg, 1); for (let i = 0; i < 4 && !/^(Jetzt spielen|Ansehen)$/.test(await pg.textContent('#lkarte .go')); i++) await pg.click('#lkarte .go');
    pr('R6: von der Abschlussseite zu Lektion 1, dort steht „Jetzt spielen“', !(await pg.$('#lkende')) && await pg.textContent('#lkarte .go') === 'Jetzt spielen', await pg.textContent('#lkarte .go'));
    return pg;
  });

  /* i) 26.12. (Prüfung 2, K3): im Querformat lag der Starthinweis genau auf der Hörleiste („C, Spiel jetzt, Ton 1 von 5“) */
  await lauf('i', async () => {
    let pg = null;
    for (const gr of [{ width: 782, height: 384 }, { width: 384, height: 782 }, { width: 320, height: 568 }]) {
      if (pg) await pg.context().close();
      pg = await neu([MIKRO], { 'kt:onb': '1', 'kt:hoertest': '1', 'kt:mikerkl': '1' }, gr); await pg.evaluate(() => KTLektion.oeffnen(1)); await karte(pg, 1); await bisSpielen(pg); await pg.click('#lkarte .go');
      await pg.waitForFunction(() => /^Ton 1 /.test(document.getElementById('mstat').textContent) && document.getElementById('toast').style.display === 'block', null, { timeout: 9000 }).catch(() => {}); await pg.waitForTimeout(350);
      const m = await pg.evaluate(() => { const q = e => e.getBoundingClientRect(), t = q(document.getElementById('toast')), l = q(document.getElementById('micbar')); return { hinweis: [Math.round(t.top), Math.round(t.bottom)], leiste: [Math.round(l.top), Math.round(l.bottom)], frei: t.height > 10 && l.height > 10 && (t.top >= l.bottom || t.bottom <= l.top || t.left >= l.right || t.right <= l.left), imBild: t.bottom <= innerHeight && t.top >= 0 }; });
      pr('K3 ' + gr.width + ' x ' + gr.height + ': der Starthinweis verdeckt die Hörleiste nicht', m.frei && m.imBild, m);
    }
    return pg;
  });

  console.log(rot ? rot + ' Fehler' : 'alles gut'); await b.close(); srv.close(); process.exitCode = rot ? 1 : 0;
});
