// Robustheit, Paket Technik vom 26.12.2026: Fehlerbericht, drei Fehler in Folge in der Bildschleife, „Ohne Lieder starten“.
// Aufruf: node tests/technik-26-12/pruefen.js [fall ...] [--ordner <App-Ordner>] [--bilder <Ausgabeordner>]     ohne Angabe alle Fälle, Rückgabe 1 bei Rot
//   fehlerbericht  Fehler nach dem Start landen im Gerät (höchstens 20, mit Zeit, Fassung, Ansicht), „Kopieren“ unter Hilfe und Diagnose legt sie in die Zwischenablage
//   dreier         drei Fehler in Folge in der Bildschleife: die einfache Ansicht übernimmt und sagt es, das Stück läuft weiter. Noch einmal drei: Bitte um Neuladen
//   unlesbar       die Liederliste ist unlesbar: Text wird weggesichert, die Liste entsteht aus den gespeicherten Noten neu
//   neuaufbau      die neu aufgebaute Liste stimmt: eigenes Video erkannt, Sterne ohne „allB“ und mit Stufen, eigener Name, ältere Rettung bleibt, voller Speicher wird gemeldet
//   ohnelieder     ein Eintrag der Liederliste verhindert den Start: „Ohne Lieder starten“ lässt nur ihn weg, der Rest bleibt, nichts wird überschrieben. Zweite Stufe: ganz ohne Lieder
// T26_PORT stellt den Port um (Standard 8844). Eigener kleiner Server, kein Service Worker.
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const arg = process.argv.slice(2), nach = (k) => { const i = arg.indexOf(k); return i >= 0 ? arg.splice(i, 2)[1] : null; };
const W = path.resolve(nach('--ordner') || path.resolve(__dirname, '../..')), BILDER = nach('--bilder');
const PORT = +(process.env.T26_PORT || 8844), BASIS = 'http://127.0.0.1:' + PORT + '/';
const MIME = { html: 'text/html; charset=utf-8', js: 'application/javascript; charset=utf-8', json: 'application/json; charset=utf-8', webmanifest: 'application/manifest+json', svg: 'image/svg+xml', wasm: 'application/wasm', glb: 'model/gltf-binary', webp: 'image/webp', png: 'image/png', woff2: 'font/woff2', mp3: 'audio/mpeg', m4a: 'audio/mp4', mp4: 'video/mp4' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, BASIS).pathname).slice(1); if (p === '' || p.endsWith('/')) p += 'index.html';
  let b = null; try { const f = path.join(W, p); if (f.startsWith(W) && fs.statSync(f).isFile()) b = fs.readFileSync(f); } catch (e) {}
  if (!b) { res.statusCode = 404; return res.end('404'); }
  const typ = MIME[path.extname(p).slice(1).toLowerCase()] || 'application/octet-stream', r = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
  res.setHeader('content-type', typ); res.setHeader('cache-control', 'no-store'); res.setHeader('accept-ranges', 'bytes');
  if (r) { const a = +r[1], e = r[2] ? Math.min(+r[2], b.length - 1) : b.length - 1; res.statusCode = 206; res.setHeader('content-range', 'bytes ' + a + '-' + e + '/' + b.length); b = b.subarray(a, e + 1); }
  res.setHeader('content-length', b.length); res.end(req.method === 'HEAD' ? undefined : b);
});
let rot = 0;
function soll(was, ok, zeig) { if (!ok) rot++; console.log((ok ? '  ok   ' : '  ROT  ') + was + (zeig === undefined || (ok && zeig === '') ? '' : '   ' + (typeof zeig === 'string' ? zeig : JSON.stringify(zeig)))); }
const ARGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'];
let browser;
async function neu(init, opt) {
  const c = await browser.newContext(Object.assign({ viewport: { width: 384, height: 782 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block', locale: 'de-DE' }, opt || {}));
  await c.addInitScript(() => { try { if (!localStorage.getItem('kt:onb')) localStorage.setItem('kt:onb', '1'); } catch (e) {} });
  if (init) await c.addInitScript(init);
  const pg = await c.newPage(); pg.__err = []; pg.on('pageerror', e => pg.__err.push(String(e).slice(0, 200)));
  return { c, pg };
}
/* wartet, bis die Seite steht: 'bereit' (Ladebild weg) oder 'fehler' (Startfehler-Bild) */
async function steht(pg, frist) {
  const bis = Date.now() + (frist || 45000);
  while (Date.now() < bis) {
    const z = await pg.evaluate(() => { const e = document.getElementById('sperr'); return e && !e.hidden ? 'fehler' : !document.getElementById('splash') && document.readyState === 'complete' ? 'bereit' : ''; }).catch(() => '');
    if (z) return z; await pg.waitForTimeout(200);
  }
  return 'haengt';
}
const toasts = (pg) => pg.evaluate(() => { const t = document.getElementById('toast'); return t && t.style.display === 'block' ? t.textContent : ''; });
/* 26.12.: Die Meldung nach dem Start kommt 1,2 s später, auf einem beschäftigten Rechner auch erst nach 2 s. Feste 1,6 s Pause lasen dann nichts: hier bis zu 8 s darauf warten */
const toastBis = async (pg, frist) => { const bis = Date.now() + (frist || 8000); let t = ''; while (Date.now() < bis && !(t = await toasts(pg).catch(() => ''))) await pg.waitForTimeout(200); return t; };
const bild = async (pg, name) => { if (BILDER) { fs.mkdirSync(BILDER, { recursive: true }); await pg.screenshot({ path: path.join(BILDER, name) }); console.log('         Bild ' + path.join(BILDER, name)); } };

const FAELLE = {
  async fehlerbericht() {
    const { c, pg } = await neu(null, { permissions: ['clipboard-read', 'clipboard-write'] });
    await pg.goto(BASIS + 'index.html'); soll('App startet', await steht(pg) === 'bereit'); await pg.waitForTimeout(600);
    soll('am Anfang sind keine Fehler gespeichert', await pg.evaluate(() => !!window.KTFehler && KTFehler.liste().length === 0));
    await pg.evaluate(() => { document.getElementById('hset').click(); document.querySelector('#sheet .snav[data-go="diag"]').click(); }); await pg.waitForTimeout(300);
    soll('ohne beiseitegelegte Lieder gibt es die Zeile „Wieder aufnehmen“ nicht', await pg.evaluate(() => !document.getElementById('rowbeis')));
    await pg.evaluate(() => { for (let i = 0; i < 4 && getComputedStyle(document.getElementById('sheet')).display !== 'none'; i++) ktBack(); }); await pg.waitForTimeout(300);
    /* ohne Fehler: Kopieren sagt das ehrlich */
    const zuDiag = async () => { await pg.evaluate(() => document.getElementById('hset').click()); await pg.waitForTimeout(500); await pg.evaluate(() => document.querySelector('#sheet .snav[data-go="diag"]').click()); await pg.waitForTimeout(400); await pg.evaluate(() => document.getElementById('fbcopy').scrollIntoView({ block: 'center' })); await pg.waitForTimeout(200); };
    await zuDiag();
    const sicht = await pg.evaluate(() => { const r = document.getElementById('fbcopy').getBoundingClientRect(); return { b: Math.round(r.width), h: Math.round(r.height), drin: r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth, zeile: document.getElementById('fbcopy').closest('.set').innerText.replace(/\s+/g, ' ') }; });
    soll('Zeile „Fehlerbericht“ steht unter Hilfe und Diagnose, Knopf sichtbar', sicht.drin && sicht.h >= 28 && /Fehlerbericht/.test(sicht.zeile), sicht);
    await bild(pg, 'fehlerbericht-384.png');
    await pg.click('#fbcopy'); await pg.waitForTimeout(500);
    soll('ohne Fehler: „Kopiert. Es sind keine Fehler gespeichert.“', /keine Fehler gespeichert/.test(await toasts(pg)), await toasts(pg));
    await pg.evaluate(() => { for (let i = 0; i < 4 && getComputedStyle(document.getElementById('sheet')).display !== 'none'; i++) ktBack(); }); await pg.waitForTimeout(400);
    /* zwei verschiedene Fehler nach dem Start, einer davon dreimal */
    await pg.evaluate(() => { setTimeout(() => { throw new Error('Probe eins'); }, 0); setTimeout(() => { Promise.reject(new Error('Probe zwei')); }, 30); for (let i = 0; i < 2; i++) setTimeout(() => { Promise.reject(new Error('Probe zwei')); }, 60 + i * 30); });
    await pg.waitForTimeout(600);
    let L = await pg.evaluate(() => KTFehler.liste());
    soll('zwei Einträge, der wiederholte Fehler zählt mit (3 mal)', L.length === 2 && /Probe eins/.test(L[0].m) && /Probe zwei/.test(L[1].m) && L[1].n === 3, L.map(f => f.art + ': ' + f.m + ' x' + (f.n || 1)));
    const ver = await pg.evaluate(() => localStorage.getItem('kt:ver'));
    soll('je Eintrag Zeit, Fassung, Ansicht und Art', L.every(f => /^\d{4}-\d\d-\d\dT/.test(f.t) && f.v === ver && /^Start/.test(f.a)) && L[0].art === 'Skript' && L[1].art === 'Ablauf', L.map(f => [f.t, f.v, f.a, f.art]));
    /* im Spiel: Ansicht steht dabei */
    await pg.evaluate(() => document.querySelector('.bsp,.hero').click()); await pg.waitForFunction(() => window.__kt && !__kt.S.demo && __kt.S.vevents.length > 5, null, { timeout: 30000 }).catch(() => {}); await pg.waitForTimeout(1200);
    await pg.evaluate(() => { setTimeout(() => { throw new Error('Probe im Spiel'); }, 0); }); await pg.waitForTimeout(400);
    L = await pg.evaluate(() => KTFehler.liste());
    soll('Fehler im Spiel nennt die Ansicht', L.length === 3 && /Probe im Spiel/.test(L[2].m) && /Spiel|Üben|Demo/.test(L[2].a), L[2] && [L[2].a, L[2].m]);
    /* höchstens 20 */
    await pg.evaluate(() => { for (let i = 0; i < 30; i++) KTFehler.merke(new Error('Reihe ' + i), 'Skript'); });
    L = await pg.evaluate(() => KTFehler.liste());
    soll('höchstens 20 Einträge, die neuesten bleiben', L.length === 20 && /Reihe 29/.test(L[19].m) && /Reihe 10/.test(L[0].m), { n: L.length, erster: L[0].m, letzter: L[19].m, zeichen: JSON.stringify(L).length });
    /* kopieren */
    await pg.evaluate(() => document.getElementById('setbtn').click()); await pg.waitForTimeout(500); await pg.evaluate(() => document.querySelector('#sheet .snav[data-go="diag"]').click()); await pg.waitForTimeout(400);
    await pg.evaluate(() => document.getElementById('fbcopy').scrollIntoView({ block: 'center' })); await pg.click('#fbcopy'); await pg.waitForTimeout(500);
    const kopie = await pg.evaluate(() => navigator.clipboard.readText()).catch(e => 'LESEN GEHT NICHT ' + e), t2 = await toasts(pg);
    soll('„Kopieren“: Bericht liegt in der Zwischenablage, Meldung „Fehlerbericht kopiert“', /^Klavier Trainer Fehlerbericht/.test(kopie) && /Reihe 29/.test(kopie) && /Fehlerbericht kopiert/.test(t2), { toast: t2, anfang: kopie.slice(0, 90), zeilen: kopie.split('\n').length });
    soll('im Bericht steht keine Adresse der Seite und nichts aus den Liedern', !/127\.0\.0\.1|https?:\/\//.test(kopie.split('\n').slice(2).join('\n')), kopie.split('\n').slice(2, 5));
    /* bleibt über einen Neustart */
    await pg.reload(); await steht(pg);
    soll('nach dem Neustart sind die Einträge noch da', await pg.evaluate(() => KTFehler.liste().length === 20));
    await c.close();
  },
  async dreier() {
    const { c, pg } = await neu(() => {
      /* Probe: wirft in der Bildschleife (tickBild) beim ersten Zeichnen je Bild, solange __wirf > 0 */
      window.__wirf = 0; window.__bildNr = 0; window.__geworfen = 0;
      const raf = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = (cb) => raf((ts) => { window.__bildNr++; cb(ts); });
      const P = CanvasRenderingContext2D.prototype; let letzter = -1;
      ['clearRect', 'fillRect', 'drawImage', 'beginPath', 'save', 'setTransform'].forEach((n) => { const o = P[n]; P[n] = function () { if (window.__wirf > 0 && letzter !== window.__bildNr && /tickBild/.test(new Error().stack || '')) { letzter = window.__bildNr; window.__wirf--; window.__geworfen++; throw new Error('Probe: Fehler in einem Bild'); } return o.apply(this, arguments); }; });
    });
    await pg.goto(BASIS + 'index.html'); soll('App startet', await steht(pg) === 'bereit'); await pg.waitForTimeout(600);
    await pg.evaluate(() => document.querySelector('.bsp,.hero').click()); await pg.waitForFunction(() => window.__kt && !__kt.S.demo && __kt.S.vevents.length > 5, null, { timeout: 30000 }).catch(() => {}); await pg.waitForTimeout(2500);
    await pg.evaluate(() => { const t = document.getElementById('bsptip'); if (t && window.ktBack) ktBack(); }); await pg.waitForTimeout(300);
    await pg.evaluate(() => { const v = document.querySelector('video,audio'); if (v && v.paused) document.getElementById('play').click(); }); await pg.waitForTimeout(2500);
    const mess = () => pg.evaluate(async () => { const n0 = window.__bildNr, v = document.querySelector('video,audio'), t0 = v ? v.currentTime : -1; await new Promise(r => setTimeout(r, 2000)); return { bilder: window.__bildNr - n0, zeit: v ? +(v.currentTime - t0).toFixed(2) : -1, einfach: !!__kt.st3.fail, buehneWeg: !__kt.st3.cv || __kt.st3.cv.style.display === 'none' }; });
    const vor = await mess();
    soll('vorher: Bilder laufen, Bühne an', vor.bilder > 3 && !vor.einfach, vor);
    /* ein einzelner Fehler: nichts passiert, es läuft weiter */
    await pg.evaluate(() => { window.__wirf = 1; }); await pg.waitForTimeout(600); const eins = await mess();
    soll('ein Fehler: Bildschleife läuft weiter, Bühne bleibt, keine Meldung', eins.bilder > 3 && !eins.einfach && !/Fehler/.test(await toasts(pg)) && await pg.evaluate(() => window.__geworfen === 1), eins);
    /* drei in Folge */
    await pg.evaluate(() => { window.__wirf = 3; }); await pg.waitForFunction(() => window.__wirf === 0, null, { timeout: 8000 }).catch(() => {}); await pg.waitForTimeout(400);
    const t1 = await toasts(pg); await bild(pg, 'dreier-einfache-ansicht.png'); const drei = await mess();
    soll('drei Fehler in Folge: Meldung, die einfache Ansicht übernimmt', /einfache Ansicht übernimmt/.test(t1) && drei.einfach && drei.buehneWeg, { toast: t1, stand: drei });
    soll('danach läuft das Stück weiter (Bilder und Zeit)', drei.bilder > 3 && drei.zeit > 0.5, drei);
    const L = await pg.evaluate(() => KTFehler.liste());
    soll('die Fehler stehen im Fehlerbericht (Art Bild)', L.some(f => f.art === 'Bild' && /Probe/.test(f.m)), L.map(f => f.art + ': ' + f.m + ' x' + (f.n || 1)));
    /* noch einmal drei, jetzt in der einfachen Ansicht */
    await pg.evaluate(() => { window.__wirf = 3; }); await pg.waitForFunction(() => window.__wirf === 0, null, { timeout: 8000 }).catch(() => {}); await pg.waitForTimeout(400);
    const t2 = await toasts(pg), nochmal = await mess();
    soll('wieder drei in Folge: Bitte um Neuladen mit Knopf', /Lade die App bitte neu/.test(t2) && /Neu laden/.test(t2), t2);
    soll('auch dann bleibt die Bildschleife am Leben', nochmal.bilder > 3, nochmal);
    soll('keine Fehler außerhalb der Bildschleife', pg.__err.length === 0, pg.__err);
    await c.close();
  },
  /* 26.12. (Endprüfung 10): kt:lib ist unlesbar (abgeschnittener Text). Die App sichert den Text weg und baut die Liste aus den gespeicherten Noten neu auf */
  async unlesbar() {
    const { c, pg } = await neu(() => { try { if (!localStorage.getItem('kt:test:voll')) { localStorage.setItem('kt:test:voll', '1'); const N = JSON.stringify({ v: 2, n: [[0, 0.5, 60, 0.7, 'R', 1, 0], [1, 1.5, 62, 0.7, 'R', 2, 0]] }); localStorage.setItem('kt:lib', '[{"id":"Eins.mp4:1000","name":"Eins"},{"id":"Zwei.mp4:1001","na'); localStorage.setItem('kt:song:v7:Eins.mp4:1000', N); localStorage.setItem('kt:song:v7:Zwei.mp4:1001', N); localStorage.setItem('kt:song:v7:Sammlung - lektion-1.wav:65644', '{"v":2,"sm":1}'); localStorage.setItem('kt:prog:Eins.mp4:1000', JSON.stringify({ st: { '0R': 3, '0L': 2 }, n: 1 })); } } catch (e) {} });
    await pg.goto(BASIS + 'index.html'); const z = await steht(pg, 45000); await pg.waitForTimeout(3600);
    const s = await pg.evaluate(() => { let lib = 'kaputt'; try { lib = JSON.parse(localStorage.getItem('kt:lib')).map(x => x.name + ':' + (x.got || 0)).sort(); } catch (e) {} return { sicht: __kt.libList().map(x => x.name).sort(), lib, roh: (localStorage.getItem('kt:lib:unlesbar') || '').length, noten: Object.keys(localStorage).filter(k => /^kt:song:v7:/.test(k)).length, toast: document.getElementById('toast').textContent }; }).catch(e => String(e));
    soll('unlesbare Liederliste: App startet, beide Stücke sind aus ihren Noten wieder da, Sterne gezählt, Lektion bleibt draußen', z === 'bereit' && s.sicht && s.sicht.join() === 'Eins,Zwei' && String(s.lib) === 'Eins:5,Zwei:0' && s.noten === 3, s);
    soll('der unlesbare Text liegt gesichert daneben, und die App sagt, was sie getan hat', s.roh > 20 && /Liederliste war beschädigt/.test(s.toast || ''), { roh: s.roh, toast: s.toast });
    await pg.evaluate(() => { const L = __kt.libList(); __kt.libSave(L); }); await pg.goto(BASIS + 'index.html'); await steht(pg, 45000);
    soll('nach Speichern und Neustart sind beide Stücke noch da', (await pg.evaluate(() => __kt.libList().map(x => x.name).sort().join())) === 'Eins,Zwei' && pg.__err.length === 0, pg.__err);
    await c.close();
  },
  /* 26.12. (Prüfung 2, W4): Die neu aufgebaute Liste sagte Falsches (Video fehlt, 8 statt 5 Sterne, Name weg), überschrieb eine ältere Rettung und schwieg bei vollem Speicher */
  async neuaufbau() {
    const { c, pg } = await neu(); await pg.goto(BASIS + 'index.html'); await steht(pg, 45000);
    const ID = 'VID_20261201.mp4:5', ID2 = 'Zweites.mp4:7';
    await pg.evaluate(async ([id, id2]) => {
      const db = await new Promise(r => { const q = indexedDB.open('kt-lib', 1); q.onupgradeneeded = () => q.result.createObjectStore('v'); q.onsuccess = () => r(q.result); });
      await new Promise(r => { const t = db.transaction('v', 'readwrite'); t.objectStore('v').put(new File(['abcde'], 'VID_20261201.mp4', { type: 'video/mp4' }), id); t.oncomplete = r; });
      const N = JSON.stringify({ v: 2, n: Array.from({ length: 40 }, (_, i) => [i * 0.25, i * 0.25 + 0.2, 60 + i % 12, 0.71, 'R', 1, 0, 1.5]) });
      localStorage.setItem('kt:song:v7:' + id, N); localStorage.setItem('kt:song:v7:' + id2, N);
      localStorage.setItem('kt:prog:' + id, JSON.stringify({ n: 3, st: { '0R': 3, '0L': 2, allB: 3 } }));
      localStorage.setItem('kt:prog:' + id2, JSON.stringify({ n: 3, st: { '0R': 1 } })); localStorage.setItem('kt:prog:s2:' + id2, JSON.stringify({ n: 2, st: { '0R': 3, '0L': 3, '1R': 2, allB: 3 } }));
      const L = [{ id: id2, name: 'Für "Mia"', file: 'Zweites.mp4', size: 7, type: 'video/mp4', t: 1790000000000, added: 1780000000000, got: 8, tot: 18, saved: false }, { id, name: 'Omas Walzer', file: 'VID_20261201.mp4', size: 5, type: 'video/mp4', t: 1780000000000, added: 1, got: 5, tot: 27, saved: true }];
      localStorage.setItem('kt:lib', JSON.stringify(L).slice(0, -3)); localStorage.setItem('kt:lib:unlesbar', 'ältere Rettung');
    }, [ID, ID2]);
    const roh = await pg.evaluate(() => localStorage.getItem('kt:lib'));
    await pg.goto(BASIS + 'index.html'); const z = await steht(pg, 45000); await pg.waitForTimeout(3600);
    await pg.waitForFunction(() => /Liederliste war beschädigt/.test(document.getElementById('toast').textContent), null, { timeout: 8000 }).catch(() => {});
    const s = await pg.evaluate(() => { let lib = null; try { lib = JSON.parse(localStorage.getItem('kt:lib')); } catch (e) {} return { lib: lib && lib.map(x => ({ id: x.id, name: x.name, got: x.got, tot: x.tot, saved: x.saved, t: x.t })), r1: localStorage.getItem('kt:lib:unlesbar'), r2: localStorage.getItem('kt:lib:unlesbar:2'), toast: document.getElementById('toast').textContent }; });
    const a = (s.lib || []).find(x => x.id === ID) || {}, b = (s.lib || []).find(x => x.id === ID2) || {};
    soll('Neuaufbau: App startet, beide Stücke sind da', z === 'bereit' && !!s.lib && s.lib.length === 2 && /Liederliste war beschädigt/.test(s.toast || ''), { lib: s.lib, toast: s.toast });
    soll('W4 a: das eigene Video liegt noch in der App und steht in der Liste als gespeichert', a.saved === true && b.saved === false, { a: a.saved, b: b.saved });
    soll('W4 b: Sterne ohne „allB“ (5 von 27, nicht 8), und die bessere Stufe zählt (8 von 18)', a.got === 5 && a.tot === 27 && b.got === 8 && b.tot === 18, { a: [a.got, a.tot], b: [b.got, b.tot] });
    soll('W4 c: der eigene Name kommt aus dem unlesbaren Text zurück, auch aus dem abgeschnittenen Eintrag und mit Anführungszeichen', a.name === 'Omas Walzer' && b.name === 'Für "Mia"' && b.t === 1790000000000, { a: a.name, b: b.name, t: b.t });
    soll('W4 e: die ältere Rettung bleibt, der neue Schaden liegt unter einem zweiten Schlüssel', s.r1 === 'ältere Rettung' && s.r2 === roh, { r1: s.r1, r2: (s.r2 || '').length });
    await pg.evaluate(() => [].find.call(document.querySelectorAll('#bnav button'), x => /Lieder/.test(x.textContent)).click()); await pg.waitForTimeout(900);
    const zeilen = await pg.evaluate(() => [...document.querySelectorAll('.srow')].map(x => x.innerText.replace(/\s+/g, ' ')).slice(0, 4));
    soll('W4 a: die Liederliste zeigt bei „Omas Walzer“ nicht „Video fehlt“', zeilen.some(t => /Omas Walzer/.test(t) && !/Video fehlt/.test(t)), zeilen); await bild(pg, 'neuaufbau-lieder.png');
    /* derselbe Schaden noch einmal: nichts wird doppelt abgelegt. Ein anderer Schaden: dritter Schlüssel */
    await pg.evaluate(r => localStorage.setItem('kt:lib', r), roh); await pg.goto(BASIS + 'index.html'); await steht(pg, 45000); await pg.waitForTimeout(600);
    await pg.evaluate(() => localStorage.setItem('kt:lib', '[{"id":')); await pg.goto(BASIS + 'index.html'); await steht(pg, 45000); await pg.waitForTimeout(600);
    const r = await pg.evaluate(() => ['', ':2', ':3', ':4'].map(k => localStorage.getItem('kt:lib:unlesbar' + k)));
    soll('W4 e: gleicher Schaden wird nicht doppelt abgelegt, ein weiterer bekommt den dritten Schlüssel', r[0] === 'ältere Rettung' && r[1] === roh && r[2] === '[{"id":' && r[3] === null, r.map(x => x && x.length));
    /* d) voller Speicher: Platz machen (Bühnenfoto), sonst ehrlich melden */
    await pg.evaluate(() => { localStorage.setItem('kt:lib', '[{"id":'); Object.keys(localStorage).filter(k => /^kt:lib:unlesbar/.test(k)).forEach(k => localStorage.removeItem(k)); localStorage.setItem('kt:hero:Fremd.mp4:9', 'y'.repeat(3000)); let s = 'x'.repeat(1e6), k = 0; while (s.length > 1) { try { localStorage.setItem('fuell' + k, s); k++; } catch (e) { s = s.slice(0, s.length >> 1); } } });
    await pg.goto(BASIS + 'index.html'); await steht(pg, 45000); await pg.waitForTimeout(3600);
    await pg.waitForFunction(() => /neu aufgebaut/.test(document.getElementById('toast').textContent), null, { timeout: 8000 }).catch(() => {});   /* 27.12. (Runde 6): die Meldung kommt 3 s nach dem Start, unter Last später als die festen 3,6 s (ein Lauf war deshalb rot) */
    const v1 = await pg.evaluate(() => { let n = -1; try { n = JSON.parse(localStorage.getItem('kt:lib')).length; } catch (e) {} return { n, foto: localStorage.getItem('kt:hero:Fremd.mp4:9') !== null, toast: document.getElementById('toast').textContent }; });
    soll('W4 d: voller Speicher, ein Bühnenfoto macht Platz: Liste steht wieder (2 Stücke)', v1.n === 2 && !v1.foto && /neu aufgebaut/.test(v1.toast || ''), v1);
    await pg.evaluate(() => { localStorage.setItem('kt:lib', '[{"id":'); Object.keys(localStorage).filter(k => /^kt:lib:unlesbar/.test(k)).forEach(k => localStorage.removeItem(k)); let s = 'x'.repeat(1e6), k = 100; while (s.length > 1) { try { localStorage.setItem('fuell' + k, s); k++; } catch (e) { s = s.slice(0, s.length >> 1); } } });
    await pg.goto(BASIS + 'index.html'); await steht(pg, 45000); await pg.waitForTimeout(3600);
    await pg.waitForFunction(() => /Speicher ist voll/.test(document.getElementById('toast').textContent), null, { timeout: 8000 }).catch(() => {});   /* die Meldung kommt 3 s nach dem Start, unter Last später */
    const v2 = await pg.evaluate(() => ({ lib: localStorage.getItem('kt:lib'), noten: Object.keys(localStorage).filter(k => /^kt:song:v7:/.test(k)).length, toast: document.getElementById('toast').textContent }));
    soll('W4 d: voller Speicher ohne Ausweg: die App sagt es, die Noten bleiben, nichts wird überschrieben', /Speicher ist voll/.test(v2.toast || '') && /erst speichern, wenn Platz ist/.test(v2.toast || '') && v2.noten === 2 && v2.lib === '[{"id":', v2);
    /* 27.12. (Runde 6): Die neu aufgebaute Liste gilt in dieser Sitzung weiter (Arbeitsspeicher). Kein späteres Speichern schreibt eine Teilliste über den unlesbaren Text. */
    await pg.evaluate(() => [].find.call(document.querySelectorAll('#bnav button'), x => /Lieder/.test(x.textContent)).click()); await pg.waitForTimeout(900);
    const z2 = await pg.evaluate(() => [...document.querySelectorAll('.srow')].map(x => x.innerText.replace(/\s+/g, ' ')).slice(0, 4));
    soll('R6: voller Speicher, Liste nicht speicherbar: die Sitzung zeigt trotzdem beide Stücke, das eigene Video ist erkannt', z2.some(t => /VID 20261201/.test(t) && !/Video fehlt/.test(t)) && z2.some(t => /Zweites/.test(t)), z2);
    /* ein Speichern der Liste in derselben Sitzung (hier: Entfernen einer Kennung, die es nicht gibt): vorher stand danach „[]“ in kt:lib, ohne Rettung */
    await pg.evaluate(() => __ktImp.libRemove('gibt es nicht.mp4:1')); await pg.waitForTimeout(1800);
    const v3 = await pg.evaluate(() => ({ lib: localStorage.getItem('kt:lib'), r: Object.keys(localStorage).filter(k => /^kt:lib:unlesbar/.test(k)).length, noten: Object.keys(localStorage).filter(k => /^kt:song:v7:/.test(k)).length }));
    soll('R6: späteres Speichern bei vollem Speicher überschreibt den unlesbaren Text nicht mit einer Teilliste', v3.lib === '[{"id":' && v3.noten === 2, v3);
    /* ein Stück löschen: die kürzere Liste kommt erst in den Speicher, wenn die Rettung des unlesbaren Texts liegt (das Löschen macht dafür Platz) */
    await pg.evaluate(id => __ktImp.libRemove(id), ID2); await pg.waitForTimeout(2200);
    const v4 = await pg.evaluate(() => { let l = null; try { l = JSON.parse(localStorage.getItem('kt:lib')); } catch (e) {} return { lib: l && l.map(x => x.name), roh: l ? '' : localStorage.getItem('kt:lib'), r: localStorage.getItem('kt:lib:unlesbar') }; });
    soll('R6: ein Stück gelöscht: die kürzere Liste steht nur zusammen mit der Rettung im Speicher', (!!v4.lib && v4.lib.length === 1 && v4.lib[0] === 'VID 20261201' && v4.r === '[{"id":') || (!v4.lib && v4.roh === '[{"id":'), v4);
    soll('R6: nach dem Löschen ist Platz, Liste und Rettung sind gesichert', !!v4.lib && v4.lib.length === 1 && v4.r === '[{"id":', v4);
    /* und wenn Platz frei wird, ohne dass etwas gelöscht wurde: vollständige Liste und Rettung */
    await pg.evaluate(() => { localStorage.setItem('kt:lib', '[{"id":'); Object.keys(localStorage).filter(k => /^kt:lib:unlesbar/.test(k)).forEach(k => localStorage.removeItem(k)); let s = 'x'.repeat(1e6), k = 200; while (s.length > 1) { try { localStorage.setItem('fuell' + k, s); k++; } catch (e) { s = s.slice(0, s.length >> 1); } } });
    await pg.goto(BASIS + 'index.html'); await steht(pg, 45000); await pg.waitForTimeout(800);
    await pg.evaluate(() => { Object.keys(localStorage).filter(k => /^fuell/.test(k)).forEach(k => localStorage.removeItem(k)); __ktImp.libRemove('gibt es nicht.mp4:1'); });
    const v5 = await pg.evaluate(() => { let l = null; try { l = JSON.parse(localStorage.getItem('kt:lib')); } catch (e) {} return { n: l ? l.length : -1, r: localStorage.getItem('kt:lib:unlesbar') }; });
    soll('R6: sobald Platz ist, sichert das nächste Speichern die ganze Liste und die Rettung', v5.n === 1 && v5.r === '[{"id":', v5);
    /* 27.12. (Runde 7): Sicherung in genau diesem Zustand (Liste unlesbar, Speicher voll, Liste nur im Arbeitsspeicher). Sichern nimmt die gezeigte Liste mit,
       Einspielen ergänzt sie (vorher standen danach nur die Lieder der Datei in der Liste), und der unlesbare Text wird noch gerettet. */
    await pg.evaluate(() => { localStorage.setItem('kt:lib', '[{"id":'); Object.keys(localStorage).filter(k => /^kt:lib:unlesbar/.test(k)).forEach(k => localStorage.removeItem(k)); let s = 'x'.repeat(1e6), k = 300; while (s.length > 1) { try { localStorage.setItem('fuell' + k, s); k++; } catch (e) { s = s.slice(0, s.length >> 1); } } });
    await pg.goto(BASIS + 'index.html'); await steht(pg, 45000); await pg.waitForTimeout(800);
    const v6 = await pg.evaluate(() => {
      const vorher = KTSicherung.bauen().lieder.map(x => x.id);
      Object.keys(localStorage).filter(k => /^fuell/.test(k)).forEach(k => localStorage.removeItem(k));
      const N = JSON.stringify({ v: 2, n: Array.from({ length: 12 }, (_, i) => [i * 0.5, i * 0.5 + 0.4, 60 + i % 5, 0.7, 'R', 1, 0, 1.5]) });
      const r = KTSicherung.einspielen({ art: 'klavier-trainer-sicherung', v: 1, lieder: [{ id: 'Aus der Datei.mp4:3', name: 'Aus der Datei', file: 'Aus der Datei.mp4', size: 3, type: 'video/mp4', t: 5, added: 5 }], daten: { 'kt:song:v7:Aus der Datei.mp4:3': N } });
      KTCore.libNeu();
      let l = null; try { l = JSON.parse(localStorage.getItem('kt:lib')); } catch (e) {}
      return { vorher, neu: r.neu, lib: l && l.map(x => x.id).sort(), r: localStorage.getItem('kt:lib:unlesbar'), zeigt: __kt.libList().length };
    });
    soll('R7: Sichern bei unlesbarer Liste und vollem Speicher nimmt die gezeigte Liste mit', v6.vorher.length === 1 && v6.vorher[0] === 'VID_20261201.mp4:5', v6);
    soll('R7: Einspielen in diesem Zustand ergänzt die gezeigte Liste und rettet den unlesbaren Text', v6.neu === 1 && !!v6.lib && v6.lib.join('|') === 'Aus der Datei.mp4:3|VID_20261201.mp4:5' && v6.r === '[{"id":' && v6.zeigt === 2, v6);
    soll('keine Skriptfehler (Neuaufbau)', pg.__err.length === 0, pg.__err);
    await c.close();
  },
  async ohnelieder() {
    const lied = (id, name, mehr) => Object.assign({ id, name, file: id.split(':')[0], size: 1000, type: 'video/mp4', t: Date.now() - 5000, added: Date.now() - 9000, got: 3, tot: 9, saved: false, secs: [1, 0], secT: [0, 9] }, mehr || {});
    const liste = [lied('Gut eins.mp4:1000', 'Gut eins'), lied('Gift.mp4:1001', 'Gift', { gift: { a: 1 } }), lied('Gut zwei.mp4:1002', 'Gut zwei')];
    liste.forEach(x => { if (x.gift) delete x.got; });
    const init = (liste) => {
      try { if (!localStorage.getItem('kt:test:voll')) { localStorage.setItem('kt:test:voll', '1'); localStorage.setItem('kt:lib', JSON.stringify(liste)); liste.forEach(x => localStorage.setItem('kt:song:v7:' + x.id, JSON.stringify({ v: 2, n: [[0, 0.5, 60, 0.7, 'R', 1, 0], [1, 1.5, 62, 0.7, 'R', 2, 0]] }))); } } catch (e) {}
      /* Probe: ein Eintrag, an dem die App beim Lesen scheitert (Feld „got“ wirft, wenn der Eintrag das Zeichen „gift“ trägt) */
      Object.defineProperty(Object.prototype, 'got', { configurable: true, get() { if (this && this.gift) throw new Error('Probe: kaputter Eintrag in der Liederliste'); return undefined; }, set(w) { Object.defineProperty(this, 'got', { value: w, writable: true, enumerable: true, configurable: true }); } });
      /* Probe für die zweite Stufe: mit kt:test:stufe1 scheitert auch der Start in Stufe 1 */
      if (/[?&]ohnebib=1\b/.test(location.search) && localStorage.getItem('kt:test:stufe1')) window.addEventListener('DOMContentLoaded', () => { throw new Error('Probe: Start scheitert auch in Stufe 1'); });
    };
    const zeilen = async (pg) => { await pg.evaluate(() => document.querySelector('#bnav [data-v=lib]').click()); await pg.waitForTimeout(500); return pg.evaluate(() => { const z = {}; Array.prototype.forEach.call(document.querySelectorAll('.srow,.hero'), e => { const m = /Gut eins|Gut zwei|Gift|Neu/.exec(e.innerText); if (m) z[m[0]] = 1; }); return Object.keys(z).sort(); }); };
    const lager = (pg) => pg.evaluate(() => { const l = (k) => { try { return JSON.parse(localStorage.getItem(k) || '[]').map(x => x.name); } catch (e) { return 'kaputt'; } }; return { lib: l('kt:lib'), vorher: l('kt:lib:vorher'), kaputt: l('kt:lib:kaputt'), noten: Object.keys(localStorage).filter(k => /^kt:song:v7:/.test(k)).length, adresse: location.search }; });
    /* Stufe 1 */
    let { c, pg } = await neu(); await c.addInitScript(init, liste); await pg.goto(BASIS + 'index.html');
    let z = await steht(pg, 30000);
    soll('kaputter Eintrag: Startfehler-Bild mit „Ohne Lieder starten“', z === 'fehler' && await pg.evaluate(() => { const b = document.getElementById('spohne'); return !!b && b.offsetHeight > 30; }), await pg.evaluate(() => (document.getElementById('sperrmsg') || {}).textContent).catch(() => z));
    await bild(pg, 'ohnelieder-fehlerbild.png');
    await pg.click('#spohne'); await pg.waitForTimeout(800); z = await steht(pg, 30000);
    const t1 = await toastBis(pg); let s = await lager(pg), sicht = await zeilen(pg);
    soll('erster Tipp: App startet, nur der kaputte Eintrag fehlt, die anderen sind da', z === 'bereit' && sicht.length === 2 && sicht.every(t => /Gut/.test(t)), { stand: z, sichtbar: sicht });
    soll('Meldung sagt es', /ohne ein Lied, bei dem etwas nicht stimmt/.test(t1), t1);
    soll('gespeichert: Liste ohne den Eintrag, Rohfassung der alten Liste, der Eintrag selbst, alle Noten', s.lib.join() === 'Gut eins,Gut zwei' && s.vorher.length === 3 && s.kaputt.join() === 'Gift' && s.noten === 3 && s.adresse === '', s);
    await pg.goto(BASIS + 'index.html'); z = await steht(pg, 30000); sicht = z === 'bereit' ? await zeilen(pg) : [];
    soll('gewohnter Start danach läuft wieder, zwei Lieder', z === 'bereit' && sicht.length === 2 && pg.__err.length <= 1, { stand: z, sichtbar: sicht, err: pg.__err });
    /* 26.12. (Endprüfung 5): das beiseitegelegte Lied steht unter „Hilfe und Diagnose“, kommt in die Sicherung und lässt sich wieder aufnehmen */
    const zuDiag = async () => { await pg.evaluate(() => { document.getElementById('hset').click(); }); await pg.waitForTimeout(500); await pg.evaluate(() => document.querySelector('#sheet .snav[data-go="diag"]').click()); await pg.waitForTimeout(400); };
    const zeile = () => pg.evaluate(() => { const r = document.getElementById('rowbeis'); if (!r) return null; const q = r.getBoundingClientRect(), b = document.getElementById('beisgo').getBoundingClientRect(); return { text: document.getElementById('beist').textContent, klein: document.getElementById('beisi').textContent, knopf: b.height >= 28 && b.right <= innerWidth && b.left >= 0, breit: q.right <= innerWidth && r.scrollWidth <= r.clientWidth + 1 }; });
    const zu = async () => { await pg.evaluate(() => { for (let i = 0; i < 4 && getComputedStyle(document.getElementById('sheet')).display !== 'none'; i++) ktBack(); }); await pg.waitForTimeout(300); };
    await pg.evaluate(() => document.querySelector('#bnav [data-v=home]').click()); await pg.waitForTimeout(300); await zuDiag(); let zl = await zeile();
    soll('Hilfe und Diagnose: Zeile „1 Lied wurde beim Start beiseitegelegt“ mit Knopf „Wieder aufnehmen“', !!zl && /^1 Lied wurde beim Start beiseitegelegt$/.test(zl.text) && zl.knopf && zl.breit, zl);
    await bild(pg, 'beiseite-zeile.png');
    const sich = await pg.evaluate(() => { const d = KTSicherung.bauen(); return { beiseite: (d.beiseite || []).map(x => x.name), noten: Object.keys(d.daten).filter(k => /^kt:song:v7:Gift/.test(k)).length, lieder: d.lieder.length }; });
    soll('Sicherung nimmt das beiseitegelegte Lied mit seinen Noten mit', sich.beiseite.join() === 'Gift' && sich.noten === 1 && sich.lieder === 2, sich);
    /* ein zweiter Eintrag, der auch geheilt noch einen Fehler wirft: er bleibt beiseite, der heilbare kommt zurück */
    await pg.evaluate(() => { Object.defineProperty(Object.prototype, 'tot', { configurable: true, get() { if (this && this.name === 'Boese') throw new Error('Probe: Eintrag wirft auch nach dem Heilen'); return undefined; }, set(w) { Object.defineProperty(this, 'tot', { value: w, writable: true, enumerable: true, configurable: true }); } });
      const k = JSON.parse(localStorage.getItem('kt:lib:kaputt')); k.push({ id: 'Boese.mp4:1003', name: 'Boese', file: 'Boese.mp4', size: 1000, type: 'video/mp4', t: 5, added: 5, got: 0 }); localStorage.setItem('kt:lib:kaputt', JSON.stringify(k)); });
    await zu(); await zuDiag(); zl = await zeile();
    soll('zwei beiseitegelegte Lieder: Mehrzahl', !!zl && /^2 Lieder wurden beim Start beiseitegelegt$/.test(zl.text), zl);
    await pg.click('#beisgo'); await pg.waitForTimeout(600); zl = await zeile(); s = await lager(pg);
    soll('„Wieder aufnehmen“: das heilbare Lied ist zurück in der Liste, das andere bleibt beiseite, nichts geht verloren', s.lib.slice().sort().join() === 'Gift,Gut eins,Gut zwei' && s.kaputt.join() === 'Boese' && s.noten === 3 && !!zl && /^1 Lied wurde/.test(zl.text) && /Ein Lied ist wieder da/.test(zl.klein), { lager: s, zeile: zl });
    await pg.click('#beisgo'); await pg.waitForTimeout(500); zl = await zeile(); s = await lager(pg);
    soll('nochmal tippen beim Lied mit Fehler: bleibt beiseite, Zeile sagt es', s.kaputt.join() === 'Boese' && s.lib.length === 3 && !!zl && /nicht geklappt/.test(zl.klein), { lager: s, zeile: zl });
    await zu(); sicht = await zeilen(pg);
    soll('die Liste zeigt das Lied wieder', sicht.join() === 'Gift,Gut eins,Gut zwei', sicht);
    await pg.goto(BASIS + 'index.html'); z = await steht(pg, 30000); await pg.waitForTimeout(600); sicht = z === 'bereit' ? await zeilen(pg) : [];
    soll('Start danach: läuft, drei Lieder, Merkzeichen der Probe ist weg', z === 'bereit' && sicht.length === 3 && await pg.evaluate(() => localStorage.getItem('kt:lib:probe') === null), { stand: z, sichtbar: sicht, probe: await pg.evaluate(() => localStorage.getItem('kt:lib:probe')) });
    /* kam der Start mit einem wieder aufgenommenen Lied nicht durch (Merkzeichen steht noch), legt der nächste Start es von selbst wieder beiseite */
    await pg.evaluate(() => localStorage.setItem('kt:lib:probe', JSON.stringify({ ids: ['Gift.mp4:1001'], n: 1 }))); await pg.goto(BASIS + 'index.html'); z = await steht(pg, 30000); s = await lager(pg);
    soll('gescheiterter Start nach dem Wiederaufnehmen: das Lied liegt beim nächsten Start wieder beiseite, die anderen sind da', z === 'bereit' && s.lib.slice().sort().join() === 'Gut eins,Gut zwei' && s.kaputt.slice().sort().join() === 'Boese,Gift' && s.noten === 3, s);
    await c.close();
    /* Stufe 2: der Start scheitert auch ohne den kaputten Eintrag */
    /* 26.12. (Endprüfung 4): Die Probe dafür warf erst bei DOMContentLoaded, da galt der Start schon als gelungen, die zweite Stufe wurde so nie erreicht.
       Jetzt scheitert app.js selbst beim Laden: im gewohnten Start und in Stufe 1 (?ohnebib=1). Erst Stufe 2 (?ohnebib=2) bekommt die echte Datei. */
    ({ c, pg } = await neu()); await c.addInitScript(init, liste);
    await pg.route(/\/app\.js(\?|$)/, (r) => { let u = ''; try { u = r.request().frame().url(); } catch (e) { u = pg.url(); } return /[?&]ohnebib=2\b/.test(u) ? r.continue() : r.fulfill({ contentType: 'text/javascript; charset=utf-8', body: 'throw new Error("Probe: app.js scheitert beim Laden")' }); });
    await pg.goto(BASIS + 'index.html');
    z = await steht(pg, 30000); soll('app.js scheitert beim Laden: Startfehler-Bild mit „Ohne Lieder starten“', z === 'fehler' && await pg.evaluate(() => { const b = document.getElementById('spohne'); return !!b && b.offsetHeight > 30; }), z);
    await pg.click('#spohne'); await pg.waitForTimeout(800); z = await steht(pg, 30000);
    soll('Start scheitert auch nach dem ersten Tipp: wieder das Fehlerbild', z === 'fehler', z + ' ' + pg.url());
    await pg.click('#spohne'); await pg.waitForTimeout(800); z = await steht(pg, 30000);
    const t2 = await toastBis(pg); sicht = z === 'bereit' ? await zeilen(pg) : []; s = await lager(pg);
    soll('zweiter Tipp: App startet ganz ohne Lieder und sagt es', z === 'bereit' && sicht.length === 0 && /ohne deine Lieder/.test(t2), { stand: z, sichtbar: sicht, toast: t2 });
    soll('die gespeicherte Liste ist unberührt (3 Lieder), Rohfassung liegt daneben', s.lib.length === 3 && s.vorher.length === 3 && s.noten === 3, s);
    /* neues Lied in dieser Sitzung (wie nach einem Import): es kommt dazu, die alte Liste bleibt */
    await pg.evaluate((x) => { const L = __kt.libList(); L.unshift(x); __kt.libSave(L); }, lied('Neu.mp4:1003', 'Neu'));
    s = await lager(pg); sicht = await pg.evaluate(() => __kt.libList().map(x => x.name));
    soll('neues Lied in dieser Sitzung: sichtbar, und die alte Liste wird nicht überschrieben (4 Einträge)', sicht.join() === 'Neu' && s.lib.length === 4 && s.lib[0] === 'Neu' && s.lib.indexOf('Gift') > 0 && s.lib.indexOf('Gut zwei') > 0, { sichtbar: sicht, gespeichert: s.lib });
    await pg.evaluate(() => { __kt.libSave(__kt.libList().filter(x => x.name !== 'Neu')); }); s = await lager(pg);
    soll('das neue Lied wieder gelöscht: die drei alten bleiben', s.lib.length === 3 && s.lib.indexOf('Neu') < 0, s.lib);
    await c.close();
  }
};

(async () => {
  await new Promise((ok, no) => server.on('error', no).listen(PORT, '127.0.0.1', ok));
  browser = await chromium.launch({ args: ARGS });
  const wahl = arg.filter(x => FAELLE[x]), liste = wahl.length ? wahl : Object.keys(FAELLE);
  for (const f of liste) {
    console.log('\n' + f); const vor = rot;
    try { await FAELLE[f](); } catch (e) { rot++; console.log('  ROT  Abbruch im Fall ' + f + ': ' + String(e && e.stack || e).slice(0, 500)); }
    if (rot === vor) console.log('  ' + f + ': grün');
  }
  await browser.close(); server.close(); if (server.closeAllConnections) server.closeAllConnections();
  console.log('\n' + (rot ? 'ROT: ' + rot + ' Prüfzeilen' : 'Technik 26.12.: alles grün (' + liste.length + ' Fälle)'));
  process.exit(rot ? 1 : 0);
})().catch(e => { console.error('FEHLER', e); process.exit(1); });
