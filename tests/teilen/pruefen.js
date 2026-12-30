// Dateien an die App teilen (ktteilen.js, sw.js, Manifest), 30.12.2026
//   node tests/teilen/pruefen.js [--bild Ordner]        rund 90 s. Braucht ffmpeg (Testvideo entsteht hier)
//   WB_APP=<Ordner> prüft eine andere Fassung (zur Selbstprüfung: eine Fassung ohne ktteilen.js muss rot sein)
// Web-App: echter Service Worker, die Datei kommt wie vom System als POST an das share_target aus dem Manifest.
// Android-Hülle: nachgestellte Brücke KTNative, der Server spielt die Adresse kt-geteilt/. Die echte Hülle prüft das nicht.
'use strict';
process.env.LC_ALL = 'C.UTF-8';   /* ohne das findet Chromium im Container Dateinamen mit Umlauten nicht */
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto'), { execFileSync } = require('child_process');
const W = path.resolve(process.env.WB_APP || path.join(__dirname, '../..')), bi = process.argv.indexOf('--bild'), BILD = bi > 0 ? process.argv[bi + 1] : null;
const ART = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', json: 'application/json', webmanifest: 'application/manifest+json', wasm: 'application/wasm', svg: 'image/svg+xml', webp: 'image/webp', png: 'image/png', woff2: 'font/woff2', mp3: 'audio/mpeg' };
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'kt-teilen-'));
execFileSync('ffmpeg', ['-v', 'error', '-f', 'lavfi', '-i', 'testsrc2=s=320x568:r=25:d=6', '-f', 'lavfi', '-i', 'sine=f=440:d=6', '-c:v', 'libvpx', '-b:v', '600k', '-c:a', 'libopus', TMP + '/v.webm']);
const VIDEO = fs.readFileSync(TMP + '/v.webm'), z32 = n => [n >>> 24, n >> 16 & 255, n >> 8 & 255, n & 255], tx = s => [...s].map(c => c.charCodeAt(0));
const sp = []; for (let i = 0; i < 16; i++) sp.push(0, 0x90, 60 + i % 8, 80, 0x83, 0x60, 0x80, 60 + i % 8, 0); sp.push(0, 0xFF, 0x2F, 0);
const MIDI = Buffer.from([...tx('MThd'), ...z32(6), 0, 0, 0, 1, 1, 0xE0, ...tx('MTrk'), ...z32(sp.length), ...sp]);
const hash = b => crypto.createHash('sha256').update(b).digest('hex').slice(0, 16), warte = ms => new Promise(r => setTimeout(r, ms));
/* sw.js mit passenden Fingerabdrücken, wie sie tests/sw_liste.py bei der Freigabe schreibt */
function sw() { const s = fs.readFileSync(W + '/sw.js', 'utf8'), rev = {}; s.split('var CORE = [')[1].split('];')[0].match(/'([^']+)'/g).forEach(x => { const f = x.slice(1, -1); rev[f] = crypto.createHash('sha256').update(fs.readFileSync(W + '/' + f)).digest('hex').slice(0, 10); }); rev.v = /var V = '([^']+)'/.exec(s)[1]; return s.replace(/^var REV = .*;$/m, () => 'var REV = ' + JSON.stringify(rev) + ';'); }
const SW = sw(), geholt = []; let strom = true;
const server = http.createServer((q, a) => {
  const p = decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html');
  if (p.startsWith('/kt-geteilt/')) { geholt.push(p); if (!strom) { a.writeHead(404); return a.end(); } a.writeHead(200, { 'content-type': 'video/webm', 'cache-control': 'no-store', 'content-length': VIDEO.length }); return a.end(VIDEO); }
  if (q.method === 'POST') { a.writeHead(405); return a.end('405'); }
  if (p === '/leer.html') { a.writeHead(200, { 'content-type': ART.html }); return a.end('<!DOCTYPE html><title>leer</title>'); }
  let b; try { b = p === '/sw.js' ? Buffer.from(SW) : fs.readFileSync(path.join(W, p)); } catch (e) { a.writeHead(404); return a.end(); }
  a.writeHead(200, { 'content-type': ART[p.split('.').pop()] || 'application/octet-stream', 'content-length': b.length, 'cache-control': 'max-age=600' }); a.end(q.method === 'HEAD' ? undefined : b);
});
let gut = 0, rot = 0; const zeile = (ok, n, x) => { ok ? gut++ : rot++; console.log((ok ? 'gut  ' : 'ROT  ') + n + (x === undefined || ok ? '' : '  ' + JSON.stringify(x).slice(0, 500))); };
const ARGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'];
(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r)); const BASIS = 'http://127.0.0.1:' + server.address().port + '/';
  const M = JSON.parse(fs.readFileSync(W + '/manifest.webmanifest')), T = M.share_target || {}, ziel = new URL(T.action || 'fehlt', BASIS + 'manifest.webmanifest').href, feld = T.params ? T.params.files[0].name : 'x';
  zeile(T.method === 'POST' && T.enctype === 'multipart/form-data' && ziel.startsWith(BASIS) && !T.params.url && !T.params.text, 'Manifest: Ziel für Dateien, keine Links', T);
  const b = await chromium.launch({ args: ARGS });
  /* Die Web-App braucht ein festes Profil: nur so überlebt der Service Worker das Beenden des Browsers (Kaltstart) */
  const kontext = async (gr, sprache, dir) => { const opt = { viewport: { width: gr || 384, height: gr === 320 ? 568 : 782 }, isMobile: true, hasTouch: true, serviceWorkers: 'allow', locale: 'de-DE' }, c = dir ? await chromium.launchPersistentContext(dir, Object.assign({ args: ARGS }, opt)) : await b.newContext(opt);
    await c.addInitScript(s => { if (!localStorage.getItem('__w')) { localStorage.setItem('__w', '1'); if (!/onb=1/.test(location.search)) localStorage.setItem('kt:onb', '1'); localStorage.setItem('kt:bsp:tipps', '1'); if (s) localStorage.setItem('kt:sprache', s); } window.__tst = []; addEventListener('DOMContentLoaded', () => { const t = document.getElementById('toast'); if (t) new MutationObserver(() => __tst.push(t.textContent)).observe(t, { childList: true, subtree: true, characterData: true }); }); }, sprache || ''); return c; };
  const bis = async (p, f, x, ms) => { const e = Date.now() + (ms || 30000); while (Date.now() < e) { if (await p.evaluate(f, x).catch(() => false)) return true; await warte(150); } return false; };   /* waitForFunction wartet Versprechen nicht ab */
  const da = p => bis(p, () => !document.getElementById('splash') && !!window.__kt, null, 60000), blatt = p => bis(p, () => !document.getElementById('isheet').hidden, null, 20000);
  const fehler = []; const neu = async (c, u) => { const p = await c.newPage(); p.on('pageerror', e => fehler.push(String(e).slice(0, 200))); if (u !== null) await p.goto(BASIS + (u || 'index.html')); return p; };
  /* echte Datei im Feld wie beim System. Die Absenderseite muss UTF-8 sein, sonst scheitert formData() an Umlauten im Dateinamen (das System schickt immer UTF-8) */
  const teile = async (p, name, typ, buf) => {
    await p.evaluate(({ ziel, feld }) => { const f = document.createElement('form'), i = document.createElement('input'); f.id = 'tform'; f.method = 'POST'; f.action = ziel; f.enctype = 'multipart/form-data'; i.type = 'file'; i.name = feld; i.id = 'tfile'; f.append(i); document.body.append(f); }, { ziel, feld });
    const d = fs.mkdtempSync(TMP + '/t-'), pf = path.join(d, name); fs.writeFileSync(pf, buf); await p.setInputFiles('#tfile', pf);
    await Promise.all([p.waitForNavigation({ waitUntil: 'commit' }), p.evaluate(() => { document.getElementById('tform').submit(); })]);
  };
  const weg = p => bis(p, () => caches.has('ktteil-1').then(x => !x && !/teilen/.test(location.href)), null, 8000);
  const bild = async (p, n) => { if (BILD) { await warte(500); await p.screenshot({ path: path.join(BILD, n + '.png') }); } };
  const inhalt = p => p.evaluate(async () => { const x = await (await fetch(document.getElementById('iv').src)).arrayBuffer(); return [...new Uint8Array(await crypto.subtle.digest('SHA-256', x)).slice(0, 8)].map(v => v.toString(16).padStart(2, '0')).join(''); }).catch(e => String(e));

  /* ---- Web-App ---- */
  const profil = path.join(TMP, 'profil'); let c = await kontext(0, '', profil), p = await neu(c); await da(p);
  zeile(await bis(p, async () => !!navigator.serviceWorker.controller && !!(await (await caches.open((await caches.keys()).find(k => /^kt-v/.test(k)) || 'x')).match('kt-rev.json')), null, 90000), 'Service Worker eingerichtet');
  await warte(1500); await c.close(); c = await kontext(0, '', profil); p = await neu(c, 'leer.html'); await teile(p, 'Mein Stück: Übung 100%.webm', 'video/webm', VIDEO); await da(p);
  zeile(await blatt(p) && await p.inputValue('#iname').then(x => /Mein Stück/.test(x)) && /Video/.test(await p.textContent('#imeta')), 'Kaltstart, Video: Import-Fenster offen, Name und Typ stimmen', { u: p.url(), n: await p.inputValue('#iname').catch(() => 0) });
  zeile(await weg(p), 'danach Speicher leer und Adresse sauber', p.url()); zeile(await inhalt(p) === hash(VIDEO), 'Inhalt Byte für Byte gleich, auch nachdem der Speicher weg ist', await inhalt(p)); await bild(p, 'web-video-384');
  await p.click('#igo'); zeile(await bis(p, () => document.getElementById('busy').style.display === 'flex' && window.KTCore.S.name.indexOf('Mein Stück') === 0), '„Analyse starten“: die Analyse läuft');
  await p.waitForTimeout(900); await teile(p, 'lied.mid', 'audio/midi', MIDI); await da(p);
  zeile(await blatt(p) && await bis(p, () => /MIDI/.test(document.getElementById('ititle').textContent) && !document.getElementById('igo').disabled), 'laufende App, Noten-Datei: Fenster für Noten-Dateien'); await bild(p, 'web-midi-384'); await weg(p);
  await p.click('#igo'); zeile(await bis(p, () => window.KTCore.S.notes.length === 16 && !window.KTCore.S.demo, null, 60000), 'Noten-Datei geladen, 16 Töne', await p.evaluate(() => KTCore.S.notes.length));
  await teile(p, 'lied2.kar', '', MIDI); await da(p); zeile(await blatt(p) && await bis(p, () => /MIDI/.test(document.getElementById('ititle').textContent)), 'Noten-Datei ohne Typ, an der Endung erkannt'); await weg(p);
  await teile(p, 'seite.html', 'text/html', Buffer.from('<script>alert(1)</script>')); await da(p); zeile(await bis(p, () => __tst.some(t => /kann die App nicht öffnen/.test(t))) && await p.isHidden('#isheet') && await weg(p), 'fremder Dateityp: Hinweis, nichts bleibt liegen');
  await teile(p, 'leer.mp4', 'video/mp4', Buffer.alloc(0)); await da(p); zeile(await bis(p, () => __tst.some(t => /ist leer/.test(t))) && await weg(p), 'leere Datei: Hinweis', await p.evaluate(() => __tst));
  await p.goto(BASIS + '?teilen=gibtsnicht'); await da(p); await warte(1200); zeile(await p.isHidden('#isheet') && !/teilen/.test(p.url()) && !(await p.evaluate(() => __tst.length)), 'alte Adresse neu geladen: nichts passiert', await p.evaluate(() => __tst));
  await p.goto(BASIS + '?teilen=voll'); await da(p); zeile(await bis(p, () => __tst.some(t => /Speicher reicht/.test(t))), 'Speicher voll: Hinweis');
  await p.evaluate(() => fetch('kt-geteilt/x', { cache: 'no-store' }).then(r => r.blob())); await warte(500);   /* so holt ktteilen.js den Strom der Hülle, hier unter dem Service Worker */
  zeile(await p.evaluate(async () => { for (const k of await caches.keys()) for (const q of await (await caches.open(k)).keys()) if (/teilen\/|kt-geteilt/.test(q.url)) return false; return true; }), 'keine geteilte Datei in einem App-Speicher');
  zeile(await p.evaluate(async z => (await fetch(z, { method: 'POST', body: 'x' })).status, ziel) === 405, 'andere POST-Anfragen fasst der Service Worker nicht an'); await c.close();
  c = await kontext(); p = await neu(c, '?teilen=x&onb=1'); await da(p); zeile(await p.isVisible('#onb') && !fehler.length, 'erster Start: Einführung bleibt vorn', fehler); await c.close();

  /* ---- Android-Hülle, nachgestellt ---- */
  const huelle = async (o, opt) => { opt = opt || {}; const c = await kontext(opt.breit, opt.sprache); await c.addInitScript(o => { window.__h = { o, fertig: [], wahl: 0 }; window.KTNative = { shareFile() {}, keepAwake() {}, appVersion: () => '1.5' }; if (o !== 'alt') Object.assign(KTNative, { geteilt: () => __h.o ? JSON.stringify(__h.o) : '', geteiltFertig: i => { __h.fertig.push(i); if (__h.o && __h.o.id === i) __h.o = null; }, geteiltWaehlen: () => { __h.wahl++; } }); }, o); const p = await neu(c); await da(p); return p; };
  const D = (id, x) => Object.assign({ id, name: 'Galerie.webm', typ: 'video/webm', groesse: VIDEO.length, fehler: false }, x), rein = (p, d) => p.evaluate(d => { __h.o = d; ktGeteilt(); }, d), offen = p => bis(p, () => !document.getElementById('cdlg').hidden, null, 8000);
  p = await huelle(D('a1')); zeile(await blatt(p) && await inhalt(p) === hash(VIDEO) && (await p.evaluate(() => __h.fertig.join())) === 'a1', 'Hülle, Kaltstart: Datei als Strom geholt, danach freigegeben', geholt);
  await rein(p, D('a2', { name: 'Zweites.webm' })); zeile(await bis(p, () => /Zweites/.test(document.getElementById('iname').value)), 'Hülle, laufende App: die neue Datei löst das offene Fenster ab');
  await p.click('#igo'); await bis(p, () => document.getElementById('busy').style.display === 'flex'); await rein(p, D('a3', { name: 'Drittes.webm' }));
  zeile(await offen(p) && /Import abbrechen/.test(await p.textContent('#ctitle')), 'beim Importieren wird gefragt'); await bild(p, 'frage-import-384'); await p.click('#cno'); await warte(500);
  zeile(await p.evaluate(() => __h.fertig.includes('a3') && document.getElementById('isheet').hidden && document.getElementById('busy').style.display === 'flex'), 'Nein: der Import läuft weiter');
  await rein(p, D('a4', { name: 'Viertes.webm' })); await offen(p); await p.click('#cyes'); zeile(await blatt(p) && /Viertes/.test(await p.inputValue('#iname')) && await p.evaluate(() => document.getElementById('busy').style.display === 'none'), 'Ja: Import beendet, neues Fenster'); await p.click('#ino');
  /* Üben */
  await p.evaluate(() => { document.getElementById('bsp') ? document.getElementById('bsp').click() : document.querySelector('.bsp').click(); }); await bis(p, () => KTCore.S.songId && KTCore.S.notes.length > 20 && !KTCore.S.demo, null, 60000); await warte(1500);
  await p.evaluate(() => document.getElementById('micbtn').click()); await warte(600); await p.evaluate(() => { const m = document.querySelector('.mikvor button.key,.mikvor button'); if (m) m.click(); });
  zeile(await bis(p, () => document.getElementById('micbtn').classList.contains('on'), null, 15000), 'Mithören läuft (Vorbereitung)'); await rein(p, D('a5', { name: 'Fünftes.webm' }));
  zeile(await offen(p) && /Üben beenden/.test(await p.textContent('#ctitle')), 'beim Üben wird gefragt', await p.textContent('#ctitle')); await bild(p, 'frage-ueben-384'); await p.click('#cyes');
  zeile(await blatt(p) && await p.evaluate(() => !document.getElementById('micbtn').classList.contains('on')), 'Ja: Mikrofon aus, neues Fenster'); await p.context().close();
  /* großer Film und gescheiterter Strom: ein Tipp, dann wie eine Dateiauswahl */
  p = await huelle(D('g1', { groesse: 3.2e9, name: 'Sehr langer Name einer Bildschirmaufnahme vom 30. Dezember 2026.webm' }), { breit: 320 }); const vor = geholt.length; zeile(await offen(p) && geholt.length === vor, 'großer Film: nicht in den Speicher geholt, Karte zum Öffnen'); await bild(p, 'karte-gross-320');
  zeile(await p.evaluate(() => { const k = document.querySelector('#cdlg .cbox'), r = k.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && k.scrollWidth <= k.clientWidth + 1 && ['cyes', 'cno'].every(i => document.getElementById(i).getBoundingClientRect().height >= 44); }), '320 breit: nichts abgeschnitten, Knöpfe mindestens 44 px');
  let [fc] = await Promise.all([p.waitForEvent('filechooser', { timeout: 8000 }).catch(() => null), p.click('#cyes')]); if (fc) await fc.setFiles(TMP + '/v.webm');
  zeile(!!fc && await blatt(p) && await p.evaluate(() => __h.wahl === 1 && __h.fertig.join() === 'g1'), 'Tipp: die Auswahl geht auf und die Datei kommt an'); await p.context().close();
  strom = false; p = await huelle(D('s1')); zeile(await offen(p) && /Geteilte Datei/.test(await p.textContent('#ctitle')), 'Strom scheitert: Karte zum Öffnen statt Sackgasse'); await p.click('#cno'); zeile(await bis(p, () => __tst.some(t => /Nicht geöffnet/.test(t)) && __h.fertig.join() === 's1'), 'Nicht öffnen: Hinweis, Datei freigegeben'); strom = true;
  await rein(p, D('f1', { fehler: true })); zeile(await bis(p, () => __tst.some(t => /Teilen hat nicht geklappt/.test(t)) && __h.fertig.includes('f1')), 'Hülle lehnt die Datei ab: Hinweis'); await p.context().close();
  p = await huelle('alt'); await p.evaluate(() => ktGeteilt()); await warte(800); zeile(await p.isHidden('#isheet') && await p.isHidden('#cdlg'), 'alte Hülle: nichts passiert'); await p.context().close();
  p = await huelle(D('e1', { groesse: -1 }), { sprache: 'en' }); await offen(p); zeile(/Open shared file/.test(await p.textContent('#ctitle')) && /is ready/.test(await p.textContent('#ctext')) && (await p.textContent('#cno')) === 'No', 'Englisch', await p.textContent('#cdlg')); await bild(p, 'karte-en-384');
  zeile(!fehler.length, 'keine Skriptfehler', fehler);
  await b.close(); server.close(); fs.rmSync(TMP, { recursive: true }); console.log(`\n${gut} gut, ${rot} ROT`); process.exitCode = rot ? 1 : 0;
})().catch(e => { console.error('ABBRUCH', e); process.exit(1); });
