// Update-Weg mit echtem Service Worker in Chromium. Muss vor jeder Freigabe grün sein, die sw.js oder den Start anfasst.
// Aufruf: node tests/update/pruefen.js [fall ...]     ohne Angabe alle Fälle, Rückgabe 1 bei Rot
//   erst      Erstinstallation: alles geprüft im Speicher, nichts doppelt geladen, zweiter Start ohne eine Anfrage an die App-Dateien, ohne Netz
//   live      Update von der sw.js, die am 26.12.2026 live lief (Stand 3f5bd2f), auf die neue: über „Neu laden“ und über den nächsten Start
//   offen     Update von der neuen auf eine noch neuere bei offener App: nichts gemischt, „Neu laden“ übernimmt, danach ohne Netz
//   zurueck   Zurück aus dem Hintergrund: wartet eine neue Fassung, lädt die Startseite von selbst neu. Im Spiel und mit offenem Blatt nicht
//   waehler   Update wartet, Dateiauswahl von der Startseite: Zurückkommen lädt nicht neu, die gewählte Datei kommt an
//   spaet     Die neue Fassung übernimmt, während die App bedient wird: kein Neuladen mitten im Tipp, erst im nächsten ruhigen Moment
//   gleich    Gleiche Kennung, geänderte Datei, Speicher voll: der laufende Speicher bleibt unberührt, die laufende Fassung startet weiter, auch ohne Netz
//   start     Update bei offener App, Browser beendet: der nächste Start läuft mit der neuen Fassung, auch ohne Netz
//   haengt    Server hängt bei einer Datei: Start kommt trotzdem sofort. Hängt er beim Update, bleibt die alte Fassung, später klappt es
//   fehler    Server liefert 503: Start heil. Beim Update: nichts Halbes bleibt liegen, alte Fassung heil, später klappt es
//   abdruck   Fingerabdruck passt nicht: Update bricht ab und räumt auf. Liefert nur der Zwischenserver alt, klappt es über die eigene Adresse
//   voll      Speicher voll: Update bricht ab, räumt auf, sagt es einmal, alte Fassung läuft mit und ohne Netz
//   notaus    Startfehler-Bild: „App neu holen“ verwirft nur die App-Speicher, Daten bleiben, ohne Netz passiert nichts
//   ehrlich   ohne Netz: fehlende Datei gibt einen Fehler (nicht index.html), „Update prüfen“ sagt „Keine Verbindung“
// Die Fassungen entstehen im Lauf: „live“ kommt aus Git (3f5bd2f), „A“ und „B“ sind der Arbeitsordner mit höherer Kennung, anderer Versionsnummer
// und einer Markenzeile in zwei Dateien. Nichts davon wird ins Repo geschrieben.
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto'), { execFileSync } = require('child_process');
const W = path.resolve(__dirname, '../..'), LIVE = '3f5bd2f';
const PORT = +(process.env.UPD_PORT || 8840), BASIS = 'http://127.0.0.1:' + PORT + '/';
const MIME = { html: 'text/html; charset=utf-8', js: 'application/javascript; charset=utf-8', json: 'application/json; charset=utf-8', webmanifest: 'application/manifest+json', svg: 'image/svg+xml', wasm: 'application/wasm', bin: 'application/octet-stream', glb: 'model/gltf-binary', webp: 'image/webp', png: 'image/png', woff2: 'font/woff2', mp3: 'audio/mpeg', m4a: 'audio/mp4', mp4: 'video/mp4' };

/* ---------- Fassungen ---------- */
const gitCache = new Map();
function ausGit(p) { if (!gitCache.has(p)) { let b = null; try { b = execFileSync('git', ['-C', W, 'show', LIVE + ':' + p], { maxBuffer: 2e8, stdio: ['ignore', 'pipe', 'ignore'] }); } catch (e) {} gitCache.set(p, b); } return gitCache.get(p); }
function ausOrdner(p) { try { const f = path.join(W, p); if (!f.startsWith(W) || !fs.statSync(f).isFile()) return null; return fs.readFileSync(f); } catch (e) { return null; } }
const MARKEN = ['ktthemes.js', 'kthandplan.js'];
const stufen = {};
function stufe(name) {
  if (stufen[name]) return stufen[name];
  if (name === 'live') return (stufen.live = { name, v: 'kt-v245', version: '6.6.54', lies: ausGit });
  const nr = name === 'A' || name === 'A2' ? 946 : 947, version = '9.9.' + nr, eig = new Map();   /* A2: dieselbe Kennung und Nummer wie A, aber zwei Dateien mit anderem Inhalt (vergessen, die Kennung hochzuzählen) */
  const lies = (p) => {
    if (eig.has(p)) return eig.get(p);
    let b = ausOrdner(p);
    if (b && p === 'app.js') b = Buffer.from(b.toString('utf8').replace(/var VERSION = '[^']+'/, "var VERSION = '" + version + "'"));
    if (b && p === 'index.html') b = Buffer.from(b.toString('utf8').replace(/(<meta name="kt-fassung" content=")[^"]*/, '$1' + version));   /* die Seite nennt ihre Fassung, sonst hielte app.js jede Stufe für gemischt */
    if (b && MARKEN.indexOf(p) >= 0) b = Buffer.concat([b, Buffer.from('\n/* __STUFE_' + name + '__ */\n')]);
    if (b && p === 'sw.js') {
      let s = b.toString('utf8').replace(/var V = '[^']+'/, "var V = 'kt-v" + nr + "'").replace(/var FRIST = \d+/, 'var FRIST = 6000');
      const core = s.split('var CORE = [')[1].split('];')[0].match(/'([^']+)'/g).map(x => x.slice(1, -1)), rev = {};
      core.forEach(f => { const d = lies(f); if (!d) throw new Error('Datei der Offline-Liste fehlt: ' + f); rev[f] = crypto.createHash('sha256').update(d).digest('hex').slice(0, 10); });
      rev.v = 'kt-v' + nr; s = s.replace(/^var REV = .*;$/m, 'var REV = ' + JSON.stringify(rev) + ';'); b = Buffer.from(s);
    }
    eig.set(p, b); return b;
  };
  return (stufen[name] = { name, v: 'kt-v' + nr, version, lies });
}

/* ---------- Server: liefert die gewählte Fassung, kann stören, schreibt mit ---------- */
let jetzt = stufe('A'), stoer = null, log = [];
const haenger = new Set();
const server = http.createServer((req, res) => {
  const u = new URL(req.url, BASIS); let p = decodeURIComponent(u.pathname).slice(1); if (p === '' || p.endsWith('/')) p += 'index.html';
  const eintrag = { p, q: u.search, sw: req.headers['service-worker'] || '', t: Date.now(), stufe: jetzt.name, art: (req.headers['sec-fetch-dest'] || '') + '/' + (req.headers['sec-fetch-mode'] || ''), cc: req.headers['cache-control'] || '', bedingt: !!req.headers['if-none-match'] }; log.push(eintrag);
  const st = stoer && p.indexOf(stoer.muster) >= 0 && (!stoer.wenn || stoer.wenn(u, req)) ? stoer : null;
  if (st && st.art === 'haengt') { eintrag.status = 'haengt'; haenger.add(res); res.on('close', () => haenger.delete(res)); return; }
  if (st && typeof st.art === 'number') { eintrag.status = st.art; res.statusCode = st.art; return res.end('gestört'); }
  let b = jetzt.lies(p);
  if (!b) { eintrag.status = 404; res.statusCode = 404; return res.end('404'); }
  if (st && st.art === 'falsch') b = Buffer.concat([b, Buffer.from('\n/* alter Stand vom Zwischenserver */\n')]);
  const etag = '"' + crypto.createHash('sha1').update(b).digest('hex').slice(0, 16) + '"';
  res.setHeader('content-type', MIME[path.extname(p).slice(1).toLowerCase()] || 'application/octet-stream');
  res.setHeader('cache-control', 'max-age=600'); res.setHeader('etag', etag);   /* wie GitHub Pages */
  if (req.headers['if-none-match'] === etag) { eintrag.status = 304; res.statusCode = 304; return res.end(); }
  eintrag.status = 200; eintrag.bytes = b.length; res.setHeader('content-length', b.length); res.end(req.method === 'HEAD' ? undefined : b);
});
const logNeu = () => { const l = log; log = []; return l; };
const volle = (l) => l.filter(x => x.status === 200 && x.p !== 'sw.js' && x.p !== 'manifest.webmanifest');   /* das Manifest holt Chromium selbst, am Service Worker vorbei */

/* ---------- Browser ---------- */
const ARGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'];
const profile = [];
async function browser(dir) {
  if (!dir) { dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kt-update-')); profile.push(dir); }
  const c = await chromium.launchPersistentContext(dir, { args: ARGS, viewport: { width: 384, height: 782 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'allow', locale: 'de-DE' });
  await c.addInitScript(() => {
    try { if (!localStorage.getItem('kt:onb')) { localStorage.setItem('kt:onb', '1'); localStorage.setItem('kt:test:marke', 'meine Daten'); } } catch (e) {}
    const M = window.__m = { marken: {}, toast: [], post: [], fehler: [] }, mark = k => { if (!(k in M.marken)) M.marken[k] = Math.round(performance.now()); };
    document.addEventListener('DOMContentLoaded', () => {
      const schau = () => { if (!document.getElementById('splash')) mark('ladebildWeg'); const t = document.getElementById('toast'); if (t && t.style.display === 'block' && t.textContent && M.toast[M.toast.length - 1] !== t.textContent) M.toast.push(t.textContent); const e = document.getElementById('sperr'); if (e && !e.hidden) { mark('startfehler'); M.fehlertext = (document.getElementById('sperrmsg') || {}).textContent; } };
      new MutationObserver(schau).observe(document.documentElement, { childList: true, subtree: true, attributes: true, characterData: true }); schau();
    });
    try { const si = Storage.prototype.setItem; Storage.prototype.setItem = function (k, v) { if (k === 'kt:ver') M.version = String(v); return si.apply(this, arguments); }; } catch (e) {}   /* welche Fassung in dieser Seite läuft (app.js schreibt sie beim Start) */
    window.addEventListener('error', e => { M.fehler.push(String(e.message || (e.target && (e.target.src || e.target.href)) || e).slice(0, 160)); }, true);
    try { navigator.serviceWorker.addEventListener('message', e => { M.post.push(e.data); }); } catch (e) {}
    /* jedes Verlassen der Seite merken: wie lange stand die Startseite da schon (ms), -1 = das Ladebild stand noch. Überlebt das Neuladen (sessionStorage). */
    try { window.addEventListener('pagehide', () => { try { const l = JSON.parse(sessionStorage.getItem('kt:test:weg') || '[]'); l.push(M.marken.ladebildWeg ? Math.round(performance.now()) - M.marken.ladebildWeg : -1); sessionStorage.setItem('kt:test:weg', JSON.stringify(l)); } catch (e) {} }); } catch (e) {}
  });
  c.__dir = dir; return c;
}
async function seite(c, opt) {
  const pg = await c.newPage(); pg.__err = []; pg.on('pageerror', e => pg.__err.push(String(e).slice(0, 200)));
  const t0 = Date.now(); await pg.goto(BASIS + ((opt && opt.adresse) || 'index.html'), { waitUntil: 'commit' }).catch(e => { pg.__goto = String(e).slice(0, 120); });
  await fertig(pg, opt); pg.__ms = Date.now() - t0; return pg;
}
/* wartet, bis die Seite steht (Ladebild weg oder Startfehler). Lädt die Seite dabei von selbst neu, wartet es einfach weiter. */
async function fertig(pg, opt) {
  const bis = Date.now() + ((opt && opt.frist) || 60000);
  while (Date.now() < bis) {
    const ok = await frage(pg.evaluate(() => !!(window.__m && (window.__m.marken.ladebildWeg || window.__m.marken.startfehler))).catch(() => false));
    if (ok) return true; await pg.waitForTimeout(150);
  }
  return false;
}
const stand = (pg) => pg.evaluate(async (MARKEN) => {
  const o = {}; for (const k of await caches.keys()) { const cc = await caches.open(k); o[k] = { n: (await cc.keys()).length, ganz: !!(await cc.match('kt-rev.json')) }; }
  const r = await navigator.serviceWorker.getRegistration(), marke = {};
  for (const f of MARKEN) { try { const t = await (await fetch(f)).text(); marke[f] = (/__STUFE_(\w+)__/.exec(t) || [])[1] || 'ohne'; } catch (e) { marke[f] = 'FEHLT'; } }
  return { version: window.__m.version || '', caches: o, wartet: !!(r && r.waiting), richtet: !!(r && r.installing), aktiv: !!(r && r.active), steuert: !!navigator.serviceWorker.controller, marke, bereit: !!window.__m.marken.ladebildWeg, startfehler: !!window.__m.marken.startfehler, fehlertext: window.__m.fehlertext || '', toast: window.__m.toast, post: window.__m.post, fehler: window.__m.fehler, daten: localStorage.getItem('kt:test:marke') };
}, MARKEN);
/* Eine Abfrage an die Seite bekommt eine eigene Frist. Am 27.12. kam im Fall waehler eine Abfrage nie zurück, während die Seite neu lud:
   Die Frist in `bis` greift nur zwischen zwei Abfragen, der Lauf stand 20 Minuten. So wird ein solcher Hänger rot statt endlos. */
const frage = (p, ms) => { let t; return Promise.race([p, new Promise(r => { t = setTimeout(() => r(false), ms || 15000); })]).finally(() => clearTimeout(t)); };
async function bis(pg, fn, arg, frist) { const ende = Date.now() + (frist || 60000); while (Date.now() < ende) { const x = await frage(pg.evaluate(fn, arg).catch(() => false)); if (x) return x; await pg.waitForTimeout(200); } return false; }
const eingerichtet = (pg, v, frist) => bis(pg, async (v) => { if (!(await caches.has(v))) return false; const c = await caches.open(v); return !!(await c.match('kt-rev.json')) && !!navigator.serviceWorker.controller; }, v, frist || 90000);
const wartet = (pg, frist) => bis(pg, async () => { const r = await navigator.serviceWorker.getRegistration(); return !!(r && r.waiting); }, null, frist || 90000);
const update = (pg) => pg.evaluate(() => navigator.serviceWorker.getRegistration().then(r => r.update()).then(() => 'ok', e => String(e)));
const ruhe = (pg, ms) => pg.waitForTimeout(ms);

/* ---------- Auswertung ---------- */
let rot = 0, fall = '';
function soll(was, ok, zeig) { if (!ok) rot++; console.log((ok ? '  ok   ' : '  ROT  ') + was + (ok && zeig === undefined ? '' : '   ' + (zeig === undefined ? '' : typeof zeig === 'string' ? zeig : JSON.stringify(zeig)))); }
const kernAnfragen = (l) => volle(l).map(x => x.p);
const nurGanz = (s, v) => Object.keys(s.caches).filter(k => /^kt-v/.test(k)).join(',') === v && s.caches[v].ganz;

const FAELLE = {
  async erst() {
    jetzt = stufe('A'); logNeu(); const c = await browser(); let pg = await seite(c);
    soll('Erstinstallation: Speicher ' + jetzt.v + ' vollständig, Seite gesteuert', await eingerichtet(pg, jetzt.v)); await ruhe(pg, 1500);
    let s = await stand(pg), l = logNeu();
    const doppelt = {}; volle(l).forEach(x => { doppelt[x.p] = (doppelt[x.p] || 0) + 1; }); const dp = Object.keys(doppelt).filter(k => doppelt[k] > 1);
    soll('nichts doppelt übertragen', dp.length === 0, dp.slice(0, 8));
    const liste = await pg.evaluate(async (v) => { const c = await caches.open(v); const rev = await (await c.match('kt-rev.json')).json(); return { rev: Object.keys(rev).length, keys: (await c.keys()).length }; }, jetzt.v);
    const kern = stufe('A').lies('sw.js').toString().split('var CORE = [')[1].split('];')[0].match(/'([^']+)'/g).length;
    soll('jede Datei der Liste liegt geprüft im Speicher (' + kern + ')', liste.rev === kern && liste.keys >= kern + 1, liste);
    soll('App läuft, Daten da, keine Fehler', s.bereit && !s.startfehler && s.daten === 'meine Daten' && s.version === jetzt.version && !pg.__err.length, { v: s.version, err: pg.__err });
    const an = l.findIndex(x => x.p === 'sw.js'), app = l.findIndex(x => x.p === 'app.js');
    soll('Service Worker wird erst nach den Dateien der Seite angemeldet', an > app && app >= 0, { swAnfrageNr: an, appAnfrageNr: app });
    await c.close();
    /* zweiter Start, Browser dazwischen beendet */
    const c2 = await browser(c.__dir); logNeu(); pg = await seite(c2); await ruhe(pg, 3500); s = await stand(pg); l = logNeu();
    soll('zweiter Start: keine Datei der App aus dem Netz', kernAnfragen(l).length === 0 && s.bereit && s.version === jetzt.version, { anfragen: l.map(x => x.p + ' ' + x.status), ms: pg.__ms });
    await pg.close(); await c2.setOffline(true); pg = await seite(c2); s = await stand(pg);
    soll('zweiter Start ohne Netz', s.bereit && !s.startfehler && s.version === jetzt.version && !pg.__err.length, { fehlertext: s.fehlertext, err: pg.__err, ms: pg.__ms });
    const off = await pg.evaluate(async () => { const t = async (u) => { try { const x = await fetch(u); return x.status + ' ' + (await x.arrayBuffer()).byteLength; } catch (e) { return 'Fehler'; } }; return { klang: await t('piano/C4.mp3'), klangTief: await t('piano/A0.mp3'), schrift: await t('f-ui.woff2'), einfuehrung: await t('onb/einfuehrung-1.webp'), finger: await t('fingers/index.json') }; });
    soll('ohne Netz, nie ein Stück gespielt: Klavierklang, Schrift f-ui und Standbild der Einführung sind da', Object.keys(off).every(k => /^200 [1-9]/.test(off[k])), off);
    const alt = await seite(c2, { adresse: '?hand=alt' }); const sa = await stand(alt);
    soll('ohne Netz mit Adress-Schalter (?hand=alt)', sa.bereit && !sa.startfehler, { fehlertext: sa.fehlertext, err: alt.__err });
    await c2.setOffline(false); await c2.close();
  },
  async live() {
    if (!ausGit('sw.js')) { soll('Stand ' + LIVE + ' liegt im Repo', false, 'git show ' + LIVE + ':sw.js geht nicht'); return; }
    /* Weg 1: Seite der alten Fassung bleibt offen, tippt auf „Neu laden“ (alter Code: location.reload) */
    jetzt = stufe('live'); let c = await browser(); let pg = await seite(c);
    soll('alte Fassung eingerichtet (kt-v245, 6.6.54)', await eingerichtet(pg, 'kt-v245') && (await stand(pg)).version === '6.6.54'); await ruhe(pg, 1500);
    jetzt = stufe('A'); await update(pg); const w = await wartet(pg); let s = await stand(pg);
    soll('neue Fassung richtet sich ein und wartet, alter Speicher bleibt ganz', w && s.caches['kt-v245'] && s.caches['kt-v245'].ganz && s.caches[jetzt.v] && s.caches[jetzt.v].ganz, s.caches);
    soll('alte Seite sieht den Hinweis', s.toast.some(t => /Neue Version/.test(t)), s.toast);
    await pg.evaluate(() => { try { sessionStorage.removeItem('kt:test:weg'); } catch (e) {} location.reload(); }); await ruhe(pg, 400); await fertig(pg); await bis(pg, () => !!window.__m && !!window.__m.marken.ladebildWeg, null, 30000);
    /* 26.12. (Endprüfung 3): Hier stand eine feste Pause von 2,5 s, danach wurde gemessen. Die neue Fassung übernimmt aber erst, wenn die Seite steht: app.js meldet sich
       1,2 s nach dem Ladebild an, fragt die wartende Fassung nach ihrer Nummer und lässt sie dann übernehmen, erst dabei geht der alte Speicher. Auf einem
       beschäftigten Rechner dauert das länger als 2,5 s, der Test maß zu früh. Jetzt wartet er, bis der alte Speicher weg ist (höchstens 20 s), und nennt die Zeit. */
    const tAuf = Date.now(), allein = await bis(pg, async (v) => { if (!window.__m || !window.__m.marken.ladebildWeg) return false; const r = await navigator.serviceWorker.getRegistration(); const ks = (await caches.keys()).filter(k => /^kt-v/.test(k)); return !!r && !r.waiting && !r.installing && ks.length === 1 && ks[0] === v; }, jetzt.v, 20000), msAuf = Date.now() - tAuf;
    await ruhe(pg, 1200); await fertig(pg);
    s = await stand(pg);
    soll('nach „Neu laden“: neue Fassung, nur noch ihr Speicher, Daten da', !!allein && s.version === jetzt.version && nurGanz(s, jetzt.v) && s.daten === 'meine Daten' && s.bereit, { v: s.version, caches: s.caches, err: pg.__err, alterSpeicherWegNachMs: msAuf });
    console.log('         alter Speicher war ' + msAuf + ' ms nach dem Ladebild weg');
    /* 26.12. (Runde 2): Die Seite lud nach „Neu laden“ ein zweites Mal von selbst neu, sobald die neue Fassung übernahm, im Protokoll 9,7 s nachdem die Startseite stand
       (index.html swNeu). Das kann mitten in den ersten Tipp fallen. Erlaubt ist das Neuladen nur, solange das Ladebild steht (-1 in der Liste). */
    await ruhe(pg, 1500); const weg = await pg.evaluate(() => JSON.parse(sessionStorage.getItem('kt:test:weg') || '[]')).catch(() => ['?']);
    soll('nach „Neu laden“ lädt die Seite nicht noch einmal neu, wenn die Startseite schon steht', weg.length >= 1 && weg.slice(1).every(x => x === -1), { verlassenNachMs: weg });
    logNeu(); await pg.close(); pg = await seite(c); await ruhe(pg, 3000); s = await stand(pg); let l = logNeu();
    soll('nächster Start kommt ganz aus dem Speicher', kernAnfragen(l).length === 0 && s.version === jetzt.version && s.marke['ktthemes.js'] === 'A', { anfragen: kernAnfragen(l), marke: s.marke });
    await c.close();
    /* Weg 2: alte Fassung, App geschlossen, neue Fassung erscheint, zwei Starts später */
    jetzt = stufe('live'); c = await browser(); pg = await seite(c); await eingerichtet(pg, 'kt-v245'); await ruhe(pg, 1500); await c.close();
    jetzt = stufe('A'); c = await browser(c.__dir); logNeu(); const t2 = Date.now(); pg = await seite(c); await ruhe(pg, 1200); await fertig(pg); await pg.evaluate(() => { window.__bleibt = 1; });
    const w2 = await bis(pg, async (v) => { const r = await navigator.serviceWorker.getRegistration(); if (r && r.waiting) return 'wartet'; const ks = (await caches.keys()).filter(k => /^kt-v/.test(k)); return ks.length === 1 && ks[0] === v && !!navigator.serviceWorker.controller ? 'da' : false; }, jetzt.v, 90000); s = await stand(pg);
    if (process.env.UPD_PROTOKOLL) { console.log('  Protokoll Weg 2 (ms seit Start, Datei, Antwort, Art, Fassung des Servers):'); log.filter(x => /^(index\.html|app\.js|sw\.js|ktthemes\.js)$/.test(x.p)).forEach(x => console.log('    ' + (x.t - t2) + ' ' + x.p + x.q + ' ' + x.status + ' ' + x.art + ' ' + (x.cc || '-') + (x.bedingt ? ' bedingt' : '') + (x.sw ? ' sw' : '') + ' ' + x.stufe)); console.log('    Seite: ' + JSON.stringify(await pg.evaluate(() => { const n = performance.getEntriesByType('navigation')[0] || {}, a = performance.getEntriesByName(new URL('app.js', location.href).href)[0] || {}; return { neueSeite: !!document.getElementById('spneu'), navArt: n.type, navUebertragen: n.transferSize, navWorker: Math.round(n.workerStart || 0), navAntwort: Math.round(n.responseStart || 0), appUebertragen: a.transferSize, appStart: Math.round(a.startTime || 0), appAntwort: Math.round(a.responseStart || 0) }; }).catch(e => String(e)))); }
    soll('Start nach der Freigabe: läuft, neue Fassung wartet oder ist schon da', s.bereit && !s.startfehler && (w2 || nurGanz(s, jetzt.v)), { v: s.version, caches: s.caches, wartet: w2, bereit: s.bereit, fehlertext: s.fehlertext, err: pg.__err, fehler: s.fehler });
    /* Die Seite läuft schon mit der neuen Fassung (aus dem Netz). Die wartende Fassung ist dieselbe: kein Hinweis, sie übernimmt still, die Seite lädt nicht neu. */
    const still = await bis(pg, async (v) => { const r = await navigator.serviceWorker.getRegistration(); const ks = (await caches.keys()).filter(k => /^kt-v/.test(k)); return !!r && !r.waiting && !r.installing && ks.length === 1 && ks[0] === v; }, jetzt.v, 30000); await ruhe(pg, 1500); s = await stand(pg);
    soll('Umstieg: kein Hinweis „Neue Version“, dieselbe Fassung übernimmt still, die Seite lädt nicht neu', still && s.version === jetzt.version && nurGanz(s, jetzt.v) && !s.toast.some(t => /Neue Version/.test(t)) && await pg.evaluate(() => window.__bleibt === 1), { still, v: s.version, caches: s.caches, toast: s.toast });
    await c.close(); c = await browser(c.__dir); logNeu(); pg = await seite(c); await ruhe(pg, 3000); s = await stand(pg); l = logNeu();
    soll('Start danach: neue Fassung aus dem Speicher, alter Speicher weg, Daten da', s.version === jetzt.version && nurGanz(s, jetzt.v) && kernAnfragen(l).length === 0 && s.daten === 'meine Daten', { v: s.version, caches: s.caches, anfragen: kernAnfragen(l) });
    await c.setOffline(true); await pg.close(); pg = await seite(c); s = await stand(pg);
    soll('und ohne Netz', s.bereit && s.version === jetzt.version && !pg.__err.length, { err: pg.__err, fehlertext: s.fehlertext });
    await c.setOffline(false); await c.close();
  },
  async offen() {
    jetzt = stufe('A'); const c = await browser(); let pg = await seite(c); await eingerichtet(pg, jetzt.v); await ruhe(pg, 1500); logNeu();
    jetzt = stufe('B'); await update(pg); const w = await wartet(pg); await ruhe(pg, 800); await bis(pg, () => window.__m.toast.some(t => /Neue Version ist da/.test(t)), null, 10000);   /* der Hinweis kommt, sobald die wartende Fassung ihre Nummer genannt hat */
    let s = await stand(pg), l = logNeu();
    soll('Update bei offener App: neue Fassung wartet', w && s.caches['kt-v947'] && s.caches['kt-v947'].ganz && s.caches['kt-v946'].ganz, s.caches);
    soll('offene Seite läuft mit ihrer Fassung weiter, nichts gemischt', s.version === '9.9.946' && s.marke['ktthemes.js'] === 'A' && s.marke['kthandplan.js'] === 'A', { v: s.version, marke: s.marke });
    soll('nur geänderte Dateien geladen', volle(l).length <= 4, volle(l).map(x => x.p));
    soll('Hinweis „Neue Version ist da“', s.toast.some(t => /Neue Version ist da/.test(t)), s.toast);
    /* Seite nur neu geladen (ohne den Knopf): die wartende Fassung übernimmt beim Start von selbst */
    const knopf = await pg.evaluate(() => { const b = document.querySelector('#toast button'); if (b && /Neu laden/.test(b.textContent)) { b.click(); return true; } return false; });
    if (!knopf) await pg.evaluate(() => location.reload());
    await ruhe(pg, 600); await bis(pg, () => !!window.__m && !!window.__m.marken.ladebildWeg && window.__m.version === '9.9.947', null, 30000); s = await stand(pg);
    soll('„Neu laden“ (' + (knopf ? 'Knopf im Hinweis' : 'ohne Knopf, Seite neu geladen') + '): neue Fassung, alter Speicher weg, Daten da', s.version === '9.9.947' && nurGanz(s, 'kt-v947') && s.marke['ktthemes.js'] === 'B' && s.daten === 'meine Daten', { v: s.version, caches: s.caches, marke: s.marke });
    await pg.close(); await c.setOffline(true); pg = await seite(c); s = await stand(pg);
    soll('zurück ohne Netz nach dem Update', s.bereit && s.version === '9.9.947' && !s.startfehler && !pg.__err.length, { v: s.version, err: pg.__err });
    await c.setOffline(false); await c.close();
  },
  async zurueck() {
    const sicht = (pg, weg) => pg.evaluate((h) => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => h }); Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => h ? 'hidden' : 'visible' }); document.dispatchEvent(new Event('visibilitychange')); }, weg);
    const hinUndHer = async (pg) => { await sicht(pg, true); await ruhe(pg, 700); await sicht(pg, false); await ruhe(pg, 3500); };
    jetzt = stufe('A'); const c = await browser(); let pg = await seite(c); await eingerichtet(pg, jetzt.v); await ruhe(pg, 1500);
    /* ohne wartende Fassung: Zurückkehren lädt nichts neu */
    await pg.evaluate(() => { window.__bleibt = 1; }); await hinUndHer(pg);
    soll('keine neue Fassung: Zurückkehren lädt nicht neu', await pg.evaluate(() => window.__bleibt === 1));
    jetzt = stufe('B'); await update(pg); const w = await wartet(pg); await ruhe(pg, 1200);
    /* im Spiel */
    await pg.evaluate(() => document.querySelector('.bsp,.hero').click()); await pg.waitForFunction(() => window.__kt && !__kt.S.demo && __kt.S.vevents.length > 5, null, { timeout: 30000 }).catch(() => {}); await ruhe(pg, 1200);
    await hinUndHer(pg); let s = await stand(pg);
    soll('neue Fassung wartet, Stück offen: Zurückkehren lädt nicht neu', w && s.wartet && s.version === '9.9.946' && await pg.evaluate(() => window.__bleibt === 1 && !document.body.classList.contains('home-on')), { v: s.version, wartet: s.wartet });
    /* Startseite, Einstellungen offen */
    await pg.evaluate(() => { for (let i = 0; i < 5 && !document.body.classList.contains('home-on'); i++) ktBack(); }); await ruhe(pg, 900);
    await pg.evaluate(() => document.getElementById('hset').click()); await ruhe(pg, 600);
    const blatt = await pg.evaluate(() => getComputedStyle(document.getElementById('sheet')).display !== 'none');
    await hinUndHer(pg); s = await stand(pg);
    soll('Startseite mit offenen Einstellungen: Zurückkehren lädt nicht neu', blatt && s.wartet && s.version === '9.9.946' && await pg.evaluate(() => window.__bleibt === 1), { blatt, v: s.version, wartet: s.wartet });
    /* Startseite, nichts offen */
    await pg.evaluate(() => { for (let i = 0; i < 3 && getComputedStyle(document.getElementById('sheet')).display !== 'none'; i++) ktBack(); }); await ruhe(pg, 600);
    await sicht(pg, true); await ruhe(pg, 700); await sicht(pg, false);
    await ruhe(pg, 600); await bis(pg, () => !!window.__m && !!window.__m.marken.ladebildWeg && window.__m.version === '9.9.947', null, 30000); s = await stand(pg);
    soll('Startseite, nichts offen: Zurückkehren lädt von selbst neu, neue Fassung, alter Speicher weg, Daten da', s.version === '9.9.947' && nurGanz(s, 'kt-v947') && s.marke['ktthemes.js'] === 'B' && s.daten === 'meine Daten' && s.bereit && !pg.__err.length, { v: s.version, caches: s.caches, marke: s.marke, err: pg.__err });
    soll('danach steht die Startseite, kein Hinweis', await pg.evaluate(() => document.body.classList.contains('home-on')) && !s.toast.some(t => /Neue Version/.test(t)), s.toast);
    await c.close();
  },
  /* Endprüfung 2 (26.12.): Wartet ein Update und öffnet man von der Startseite die Dateiauswahl, lud die Seite beim Zurückkommen neu, die gewählte Datei war weg */
  async waehler() {
    const sicht = (pg, weg) => pg.evaluate((h) => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => h }); Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => h ? 'hidden' : 'visible' }); document.dispatchEvent(new Event('visibilitychange')); }, weg);
    const sr = 8000, ton = Buffer.alloc(44 + sr * 2); ton.write('RIFF', 0); ton.writeUInt32LE(36 + sr * 2, 4); ton.write('WAVEfmt ', 8); ton.writeUInt32LE(16, 16); ton.writeUInt16LE(1, 20); ton.writeUInt16LE(1, 22); ton.writeUInt32LE(sr, 24); ton.writeUInt32LE(sr * 2, 28); ton.writeUInt16LE(2, 32); ton.writeUInt16LE(16, 34); ton.write('data', 36); ton.writeUInt32LE(sr * 2, 40);
    for (let i = 0; i < sr; i++) ton.writeInt16LE(Math.round(8000 * Math.sin(2 * Math.PI * 440 * i / sr)), 44 + i * 2);
    const vor = async () => { jetzt = stufe('A'); const c = await browser(); const pg = await seite(c); await eingerichtet(pg, jetzt.v); await ruhe(pg, 1500); jetzt = stufe('B'); await update(pg); await wartet(pg); await bis(pg, () => window.__m.toast.some(t => /Neue Version ist da/.test(t)), null, 10000); await ruhe(pg, 600); await pg.evaluate(() => { window.__bleibt = 1; }); return { c, pg }; };
    for (const wo of [['file2', 0], ['file2', 60], ['file2', 400], ['sichin', 60]]) {
      const { c, pg } = await vor(), ms = wo[1];
      const [fc] = await Promise.all([pg.waitForEvent('filechooser', { timeout: 15000 }), pg.evaluate((id) => document.getElementById(id).click(), wo[0])]);
      await sicht(pg, true); await ruhe(pg, 800);
      const lauf = sicht(pg, false); if (ms) await ruhe(pg, ms);
      await fc.setFiles(wo[0] === 'file2' ? { name: 'Mein Stück.wav', mimeType: 'audio/wav', buffer: ton } : { name: 'sicherung.json', mimeType: 'application/json', buffer: Buffer.from('{"kein":"Stand"}') }).catch(e => console.log('   setFiles: ' + String(e).slice(0, 90))); await lauf.catch(() => {});
      await ruhe(pg, 6000);
      const n = await pg.evaluate(() => ({ importFenster: !document.getElementById('isheet').hidden, neugeladen: window.__bleibt !== 1, v: window.__m.version, name: document.getElementById('iname').value, toast: document.getElementById('toast').textContent.slice(0, 80) })).catch(e => ({ neugeladen: true, fehler: String(e).slice(0, 80) }));
      if (wo[0] === 'file2') soll('Update wartet, Datei kommt ' + ms + ' ms nach dem Zurückkehren aus der Dateiauswahl: Import-Fenster offen, Seite nicht neu geladen', n.importFenster && !n.neugeladen && n.v === '9.9.946' && /Mein Stück/.test(n.name), n);
      else soll('Update wartet, Sicherung gewählt: Seite lädt nicht neu, die Datei wird gelesen', !n.neugeladen && n.v === '9.9.946', n);
      await c.close();
    }
    /* Auswahl ohne Datei verlassen: beim Zurückkommen nichts, nach der Frist lädt das nächste Zurückkommen wie bisher von selbst neu */
    const { c, pg } = await vor();
    await Promise.all([pg.waitForEvent('filechooser', { timeout: 15000 }), pg.evaluate(() => document.getElementById('file2').click())]);
    await sicht(pg, true); await ruhe(pg, 800); await sicht(pg, false); await ruhe(pg, 2500);
    const gleich = await pg.evaluate(() => window.__bleibt === 1 && window.__m.version === '9.9.946').catch(() => false);
    await ruhe(pg, 3500); await sicht(pg, true); await ruhe(pg, 700); await sicht(pg, false);
    await ruhe(pg, 600); await bis(pg, () => !!window.__m && !!window.__m.marken.ladebildWeg && window.__m.version === '9.9.947', null, 30000); const s = await stand(pg);
    soll('Dateiauswahl ohne Datei verlassen: erst nichts, nach der Frist lädt das nächste Zurückkehren von selbst neu', gleich && s.version === '9.9.947' && nurGanz(s, 'kt-v947') && s.daten === 'meine Daten', { gleich, v: s.version, caches: s.caches });
    await c.close();
  },
  /* 26.12. (Runde 2): Übernimmt die neue Fassung, ohne dass diese Seite es gerade verlangt hat (index.html hatte beim Start darum gebeten und die Übernahme kam spät,
     oder ein zweites Fenster), lud die Seite sofort neu oder zeigte nur den Hinweis. Jetzt: bei offenem Blatt nichts, kurz nach einem Tipp nichts, in Ruhe von selbst. */
  async spaet() {
    jetzt = stufe('A'); const c = await browser(); let pg = await seite(c); await eingerichtet(pg, jetzt.v); await ruhe(pg, 1500);
    jetzt = stufe('B'); await update(pg); const w = await wartet(pg); await bis(pg, () => window.__m.toast.some(t => /Neue Version ist da/.test(t)), null, 10000); await ruhe(pg, 600);
    await pg.evaluate(() => { window.__bleibt = 1; document.getElementById('hset').click(); }); await ruhe(pg, 600);
    const blatt = await pg.evaluate(() => getComputedStyle(document.getElementById('sheet')).display !== 'none');
    await pg.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); r.waiting.postMessage('kt-jetzt'); });
    const da = await bis(pg, async () => { const r = await navigator.serviceWorker.getRegistration(); return !!r && !r.waiting && !r.installing && !!r.active; }, null, 20000); await ruhe(pg, 9000);
    let n = await pg.evaluate(() => ({ bleibt: window.__bleibt === 1, v: window.__m.version })).catch(() => ({ bleibt: false }));
    soll('neue Fassung übernimmt bei offenen Einstellungen: die Seite lädt nicht neu', w && blatt && !!da && n.bleibt && n.v === '9.9.946', n);
    /* Blatt zu, aber es wird getippt: weiter nichts */
    await pg.evaluate(() => { for (let i = 0; i < 3 && getComputedStyle(document.getElementById('sheet')).display !== 'none'; i++) ktBack(); }); await ruhe(pg, 300);
    for (let i = 0; i < 5; i++) { await pg.evaluate(() => document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))); await ruhe(pg, 1500); }
    n = await pg.evaluate(() => ({ bleibt: window.__bleibt === 1, v: window.__m.version, start: document.body.classList.contains('home-on') })).catch(() => ({ bleibt: false }));
    soll('Startseite, es wird getippt (alle 1,5 s): die Seite lädt nicht neu', n.bleibt && n.v === '9.9.946' && n.start, n);
    /* Ruhe: jetzt übernimmt sie von selbst */
    const t0 = Date.now(); await bis(pg, () => !!window.__m && !!window.__m.marken.ladebildWeg && window.__m.version === '9.9.947', null, 40000); const s = await stand(pg);
    soll('Startseite in Ruhe: lädt von selbst neu, neue Fassung, alter Speicher weg, Daten da', s.version === '9.9.947' && nurGanz(s, 'kt-v947') && s.marke['ktthemes.js'] === 'B' && s.daten === 'meine Daten' && s.bereit && !pg.__err.length, { v: s.version, caches: s.caches, nachMs: Date.now() - t0, err: pg.__err });
    await c.close();
  },
  /* 26.12. (Endprüfung 9): Ändert sich eine Datei der Liste, ohne dass die Kennung hochgezählt wurde, schrieb das Einrichten in den Speicher der laufenden Fassung
     (die offene Seite bekam gemischte Dateien) und löschte ihn ganz, wenn das Schreiben scheiterte. Danach startete die App ohne Netz nicht mehr. */
  async gleich() {
    const inhalt = (pg) => pg.evaluate(async (v) => { const c = await caches.open(v), o = {}; for (const f of ['ktthemes.js', 'kthandplan.js']) { const m = await c.match(f); o[f] = m ? ((/__STUFE_(\w+)__/.exec(await m.text()) || [])[1] || 'ohne') : 'FEHLT'; } o.ganz = !!(await c.match('kt-rev.json')); return o; }, 'kt-v946');
    /* a) genug Platz: nichts wird in den laufenden Speicher geschrieben */
    jetzt = stufe('A'); let c = await browser(); let pg = await seite(c); await eingerichtet(pg, jetzt.v); await ruhe(pg, 1500);
    jetzt = stufe('A2'); await update(pg); await bis(pg, () => window.__m.post.some(m => m && m.kt === 'update-fehler'), null, 15000); await ruhe(pg, 1500); let s = await stand(pg), i = await inhalt(pg);
    soll('gleiche Kennung, geänderte Datei: der laufende Speicher behält seine Dateien und bleibt vollständig', i.ganz && i['ktthemes.js'] === 'A' && i['kthandplan.js'] === 'A' && nurGanz(s, 'kt-v946') && s.marke['ktthemes.js'] === 'A', { speicher: i, caches: s.caches, post: s.post });
    soll('die geänderte Fassung wird nicht eingerichtet und wartet nicht', !s.wartet && !s.richtet && s.post.some(m => m && m.kt === 'update-fehler' && m.grund === 'kennung'), { wartet: s.wartet, post: s.post });
    await c.close();
    /* b) Speicher voll */
    jetzt = stufe('A'); c = await browser(); pg = await seite(c); await eingerichtet(pg, jetzt.v); await ruhe(pg, 1500);
    const est = await pg.evaluate(() => navigator.storage.estimate().then(e => e.usage));
    const cdp = await c.newCDPSession(pg); await cdp.send('Storage.overrideQuotaForOrigin', { origin: new URL(BASIS).origin, quotaSize: Math.round(est + 2000) });
    jetzt = stufe('A2'); await update(pg); await bis(pg, () => window.__m.post.some(m => m && m.kt === 'update-fehler'), null, 15000); await ruhe(pg, 1500); s = await stand(pg); i = await inhalt(pg);
    soll('dasselbe bei vollem Speicher: der laufende Speicher ist noch da, vollständig, mit seinen Dateien', i.ganz && i['ktthemes.js'] === 'A' && i['kthandplan.js'] === 'A' && nurGanz(s, 'kt-v946'), { speicher: i, caches: s.caches, post: s.post });
    let p2 = await seite(c); await ruhe(p2, 3000); s = await stand(p2);
    soll('nächster Start mit Netz: laufende Fassung, nichts gemischt', s.bereit && !s.startfehler && s.version === '9.9.946' && s.marke['ktthemes.js'] === 'A' && s.marke['kthandplan.js'] === 'A' && nurGanz(s, 'kt-v946') && !p2.__err.length, { v: s.version, marke: s.marke, caches: s.caches, err: p2.__err });
    await p2.close(); await c.setOffline(true); p2 = await seite(c); s = await stand(p2);
    soll('und ohne Netz startet sie weiter', s.bereit && !s.startfehler && s.version === '9.9.946' && s.marke['ktthemes.js'] === 'A' && !p2.__err.length, { v: s.version, marke: s.marke, fehlertext: s.fehlertext, err: p2.__err });
    await c.setOffline(false); await p2.close(); await cdp.send('Storage.overrideQuotaForOrigin', { origin: new URL(BASIS).origin }); await c.close();
  },
  async start() {
    jetzt = stufe('A'); let c = await browser(); let pg = await seite(c); await eingerichtet(pg, jetzt.v); await ruhe(pg, 1500);
    jetzt = stufe('B'); await update(pg); soll('neue Fassung wartet', await wartet(pg));
    /* Seite nur neu laden: die wartende Fassung übernimmt beim Start und lädt einmal neu */
    await pg.evaluate(() => location.reload()); await ruhe(pg, 600); await bis(pg, () => !!window.__m && !!window.__m.marken.ladebildWeg && window.__m.version === '9.9.947', null, 30000); let s = await stand(pg);
    soll('Seite neu geladen (ohne Knopf): neue Fassung übernimmt von selbst', s.version === '9.9.947' && nurGanz(s, 'kt-v947') && s.bereit, { v: s.version, caches: s.caches });
    await c.close();
    /* Browser beendet, während die neue Fassung wartet */
    jetzt = stufe('A'); c = await browser(); pg = await seite(c); await eingerichtet(pg, jetzt.v); await ruhe(pg, 1500);
    jetzt = stufe('B'); await update(pg); await wartet(pg); await c.close();
    c = await browser(c.__dir); await c.setOffline(true); pg = await seite(c); s = await stand(pg);
    soll('App beendet und neu gestartet, ohne Netz: neue Fassung, nichts gemischt', s.bereit && s.version === '9.9.947' && s.marke['ktthemes.js'] === 'B' && nurGanz(s, 'kt-v947') && s.daten === 'meine Daten' && !pg.__err.length, { v: s.version, caches: s.caches, marke: s.marke, err: pg.__err });
    await c.setOffline(false); await c.close();
  },
  async haengt() {
    jetzt = stufe('A'); let c = await browser(); let pg = await seite(c); await eingerichtet(pg, jetzt.v); await ruhe(pg, 1500); await pg.close();
    stoer = { muster: 'app.js', art: 'haengt' }; pg = await seite(c, { frist: 18000 }); let s = await stand(pg);
    soll('app.js hängt im Netz: Start kommt aus dem Speicher', s.bereit && !s.startfehler && pg.__ms < 15000, { ms: pg.__ms, fehlertext: s.fehlertext });
    stoer = { muster: '', art: 'haengt' }; await pg.close(); pg = await seite(c, { frist: 18000 }); s = await stand(pg);
    soll('alles hängt (WLAN ohne Internet): Start kommt aus dem Speicher', s.bereit && !s.startfehler && pg.__ms < 15000, { ms: pg.__ms });
    /* Update, bei dem eine Datei hängt */
    stoer = null; haenger.forEach(r => { try { r.destroy(); } catch (e) {} }); await ruhe(pg, 500);   /* die hängende Anfrage nach sw.js beenden, sonst wartet jede weitere Update-Prüfung dahinter */
    stoer = { muster: 'ktthemes.js', art: 'haengt' }; jetzt = stufe('B'); update(pg); await bis(pg, () => window.__m.post.some(m => m && m.kt === 'update-fehler'), null, 30000); s = await stand(pg);
    soll('Update hängt an einer Datei: gibt nach der Frist auf, nichts Halbes, alte Fassung läuft', !s.wartet && s.post.some(m => m && m.kt === 'update-fehler' && m.grund === 'netz') && nurGanz(s, 'kt-v946') && s.version === '9.9.946' && s.marke['kthandplan.js'] === 'A', { caches: s.caches, wartet: s.wartet, post: s.post });
    stoer = null; haenger.forEach(r => { try { r.destroy(); } catch (e) {} }); update(pg); soll('Server wieder heil: das Update kommt beim nächsten Versuch an', await wartet(pg, 30000));
    await c.close();
  },
  async fehler() {
    jetzt = stufe('A'); let c = await browser(); let pg = await seite(c); await eingerichtet(pg, jetzt.v); await ruhe(pg, 1500); await pg.close();
    stoer = { muster: 'ktthemes.js', art: 503 }; pg = await seite(c); let s = await stand(pg);
    soll('ktthemes.js antwortet 503: Start heil aus dem Speicher', s.bereit && !s.startfehler && !pg.__err.length && s.marke['ktthemes.js'] === 'A', { err: pg.__err, marke: s.marke });
    jetzt = stufe('B'); await update(pg); await ruhe(pg, 5000); s = await stand(pg);
    soll('Update mit einer 503-Datei: bricht ab, kein halber Speicher, alte Fassung heil', !s.wartet && nurGanz(s, 'kt-v946') && s.version === '9.9.946', { caches: s.caches, wartet: s.wartet });
    soll('Seite erfährt den Grund (nur intern)', s.post.some(m => m && m.kt === 'update-fehler' && m.grund === 'server'), s.post);
    await pg.close(); await c.setOffline(true); pg = await seite(c); s = await stand(pg);
    soll('danach ohne Netz: alte Fassung ganz', s.bereit && s.version === '9.9.946' && s.marke['kthandplan.js'] === 'A' && !pg.__err.length, { v: s.version, marke: s.marke, err: pg.__err });
    await c.setOffline(false); stoer = null; await pg.close(); pg = await seite(c); soll('Server wieder heil: Update kommt beim nächsten Start an', await wartet(pg, 30000));
    await c.close();
  },
  async abdruck() {
    jetzt = stufe('A'); let c = await browser(); let pg = await seite(c); await eingerichtet(pg, jetzt.v); await ruhe(pg, 1500);
    stoer = { muster: 'ktthemes.js', art: 'falsch' }; jetzt = stufe('B'); logNeu(); await update(pg); await ruhe(pg, 5000); let s = await stand(pg), l = logNeu();
    soll('Fingerabdruck passt nie: Update bricht ab, kein halber Speicher, alte Fassung heil', !s.wartet && nurGanz(s, 'kt-v946') && s.version === '9.9.946' && s.marke['ktthemes.js'] === 'A', { caches: s.caches, wartet: s.wartet });
    soll('weitere Versuche am Zwischenspeicher vorbei und über die eigene Adresse', l.filter(x => x.p === 'ktthemes.js').length >= 2 && l.some(x => x.p === 'ktthemes.js' && /kt=/.test(x.q)), l.filter(x => x.p === 'ktthemes.js').map(x => x.q));
    soll('Seite erfährt den Grund (nur intern)', s.post.some(m => m && m.kt === 'update-fehler' && m.grund === 'abdruck'), s.post);
    /* nur der Zwischenserver ist alt: unter der eigenen Adresse kommt die richtige Datei */
    stoer = { muster: 'ktthemes.js', art: 'falsch', wenn: (u) => !/kt=/.test(u.search) }; await update(pg); const w = await wartet(pg, 30000); s = await stand(pg);
    soll('Zwischenserver noch alt: Update klappt über die eigene Adresse, Speicher geprüft', w && s.caches['kt-v947'] && s.caches['kt-v947'].ganz, s.caches);
    stoer = null; await c.close(); c = await browser(c.__dir); await c.setOffline(true); pg = await seite(c); s = await stand(pg);
    soll('nächster Start ohne Netz: neue Fassung mit der richtigen Datei', s.version === '9.9.947' && s.marke['ktthemes.js'] === 'B' && s.bereit, { v: s.version, marke: s.marke });
    await c.setOffline(false); await c.close();
  },
  async voll() {
    jetzt = stufe('A'); let c = await browser(); let pg = await seite(c); await eingerichtet(pg, jetzt.v); await ruhe(pg, 1500);
    const est = await pg.evaluate(() => navigator.storage.estimate().then(e => e.usage));
    const cdp = await c.newCDPSession(pg); await cdp.send('Storage.overrideQuotaForOrigin', { origin: new URL(BASIS).origin, quotaSize: Math.round(est + 200000) });
    jetzt = stufe('B'); await update(pg); await ruhe(pg, 6000); let s = await stand(pg);
    soll('Speicher voll: Update bricht ab, kein halber Speicher', !s.wartet && nurGanz(s, 'kt-v946'), { caches: s.caches, wartet: s.wartet, post: s.post });
    soll('einmal gesagt: Speicher voll, Update wartet', s.toast.filter(t => /Speicher ist voll/.test(t)).length === 1, s.toast);
    /* die Seite mit der künstlichen Grenze bleibt offen (die Grenze hängt an ihr), der nächste Start ist eine zweite Seite */
    let p2 = await seite(c); await ruhe(p2, 5000); s = await stand(p2);
    soll('nächster Start mit Netz, Speicher weiter voll: alte Fassung, ganz, kein Wechsel', s.bereit && s.version === '9.9.946' && s.marke['ktthemes.js'] === 'A' && nurGanz(s, 'kt-v946'), { v: s.version, caches: s.caches, toast: s.toast });
    await p2.close(); await c.setOffline(true); p2 = await seite(c); s = await stand(p2);
    soll('und ohne Netz dieselbe Fassung', s.bereit && s.version === '9.9.946' && !p2.__err.length, { v: s.version, err: p2.__err });
    await c.setOffline(false); await p2.close();
    await cdp.send('Storage.overrideQuotaForOrigin', { origin: new URL(BASIS).origin }); update(pg);
    soll('wieder Platz: das Update kommt beim nächsten Versuch an', await wartet(pg, 40000));
    await c.close();
  },
  async notaus() {
    jetzt = stufe('A'); let c = await browser(); let pg = await seite(c); await eingerichtet(pg, jetzt.v); await ruhe(pg, 1500);
    await pg.evaluate(async (v) => { const cc = await caches.open(v); await cc.put('app.js', new Response('throw new Error("kaputte Fassung");', { headers: { 'content-type': 'application/javascript' } })); const h = await caches.open('kt-heavy-1'); await h.put('piano/probe.mp3', new Response('x')); await new Promise((ok) => { const r = indexedDB.open('kt-probe', 1); r.onupgradeneeded = () => r.result.createObjectStore('v'); r.onsuccess = () => { r.result.close(); ok(); }; r.onerror = ok; }); }, jetzt.v);
    await pg.close(); pg = await seite(c, { frist: 30000 }); let s = await stand(pg);
    soll('kaputte Fassung im Speicher: Startfehler-Bild mit Notausgang', s.startfehler && await pg.evaluate(() => { const b = document.getElementById('spneu'); return !!b && b.offsetHeight > 30; }), { fehlertext: s.fehlertext });
    await pg.screenshot({ path: path.join(os.tmpdir(), 'kt-update-notausgang.png') });
    await c.setOffline(true); await pg.click('#spneu'); await ruhe(pg, 2500); s = await stand(pg);
    soll('ohne Netz: Notausgang verwirft nichts und sagt, was fehlt', !!s.caches['kt-v946'] && s.aktiv && /Internet/.test(await pg.evaluate(() => document.getElementById('spneumsg').textContent)), s.caches);
    await c.setOffline(false); await pg.click('#spneu'); await ruhe(pg, 1500); await bis(pg, () => !!window.__m && !!window.__m.marken.ladebildWeg && window.__m.version === '9.9.946', null, 40000); s = await stand(pg);
    const db = await pg.evaluate(() => indexedDB.databases ? indexedDB.databases().then(d => d.some(x => x.name === 'kt-probe')) : true);
    soll('mit Netz: App läuft wieder, Daten, Datenbank und große Dateien unberührt', s.bereit && !s.startfehler && s.version === '9.9.946' && s.daten === 'meine Daten' && db && !!s.caches['kt-heavy-1'] && s.caches['kt-heavy-1'].n >= 1, { v: s.version, caches: s.caches, db, adresse: pg.url() });
    soll('danach richtet sich der Speicher neu und vollständig ein', await eingerichtet(pg, 'kt-v946', 60000));
    await c.close();
  },
  async ehrlich() {
    jetzt = stufe('A'); let c = await browser(); let pg = await seite(c); await eingerichtet(pg, jetzt.v); await ruhe(pg, 1500);
    await c.setOffline(true);
    const r = await pg.evaluate(async () => { const t = async (u) => { try { const x = await fetch(u); return x.status + ' ' + (x.headers.get('content-type') || '').split(';')[0]; } catch (e) { return 'Fehler'; } }; return { json: await t('gibtsnicht.json'), schrift: await t('gibtsnicht.woff2'), liste: await t('app.js') }; });
    soll('ohne Netz: fehlende Datei gibt einen Fehler, nie die Startseite', r.json === 'Fehler' && r.schrift === 'Fehler' && /^200 /.test(r.liste), r);
    const nav = await seite(c, { adresse: 'irgendwas/' }); const sn = await stand(nav).catch(() => null);
    soll('ohne Netz: ein Seitenaufruf bekommt die Startseite als Ersatz', !!sn && (sn.bereit || sn.startfehler), sn && { bereit: sn.bereit });
    await nav.close();
    await pg.evaluate(() => document.getElementById('upd').click()); await ruhe(pg, 1500);
    const txt = await pg.evaluate(() => document.getElementById('updinfo').textContent);
    soll('ohne Netz: „Update prüfen“ sagt „Keine Verbindung“', /Keine Verbindung/.test(txt), txt);
    await c.setOffline(false); await pg.evaluate(() => document.getElementById('upd').click()); await ruhe(pg, 2000);
    soll('mit Netz: „Du hast die neueste Version“', /neueste Version/.test(await pg.evaluate(() => document.getElementById('updinfo').textContent)));
    jetzt = stufe('B'); await pg.evaluate(() => document.getElementById('upd').click()); const w = await wartet(pg, 30000); await bis(pg, () => /bereit/.test(document.getElementById('updinfo').textContent), null, 10000);
    soll('neue Fassung da: „Update prüfen“ holt sie und meldet „bereit“', w && /bereit/.test(await pg.evaluate(() => document.getElementById('updinfo').textContent)), await pg.evaluate(() => document.getElementById('updinfo').textContent));
    await c.close();
  }
};

(async () => {
  await new Promise((ok, no) => server.on('error', no).listen(PORT, '127.0.0.1', ok));
  const wahl = process.argv.slice(2).filter(x => FAELLE[x]); const liste = wahl.length ? wahl : Object.keys(FAELLE);
  for (fall of liste) {
    console.log('\n' + fall); stoer = null; const vor = rot;
    try { await FAELLE[fall](); } catch (e) { rot++; console.log('  ROT  Abbruch im Fall ' + fall + ': ' + String(e && e.stack || e).slice(0, 600)); }
    stoer = null; haenger.forEach(r => { try { r.destroy(); } catch (e) {} });
    if (rot === vor) console.log('  ' + fall + ': grün');
  }
  console.log('\n' + (rot ? 'ROT: ' + rot + ' Prüfzeilen' : 'Update-Weg: alles grün (' + liste.length + ' Fälle)'));
  server.close(); if (server.closeAllConnections) server.closeAllConnections();
  profile.forEach(d => { try { fs.rmSync(d, { recursive: true, force: true }); } catch (e) {} });
  process.exit(rot ? 1 : 0);
})().catch(e => { console.error('FEHLER', e); process.exit(1); });
