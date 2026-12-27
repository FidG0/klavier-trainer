// Hintergrunddienst der Werkbank: lokaler Server, offene Browser, fertig geladene Seiten auf Vorrat.
// Wird von bild.js selbst gestartet und beendet sich nach 45 Minuten Ruhe.
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto'), { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const REPO = path.resolve(__dirname, '../..'), PORT = +process.argv[2] || 8799, LAGER = process.argv[3] || '/tmp/werkbank';
const ZAHL = +process.env.WB_BROWSER || 3, VORRAT = +process.env.WB_VORRAT || 6;
for (const d of ['stand', 'bilder']) fs.mkdirSync(path.join(LAGER, d), { recursive: true });
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex').slice(0, 16);
const WERKZEUG = sha(REPO + fs.readFileSync(__filename));   // auch der Ordner: zwei Kopien des Repos dürfen sich keinen Dienst teilen

/* Stände: "arbeit" ist der Ordner auf der Platte, alles andere ein fester Git-Stand */
const RAUS = /^(\.|tests$|node_modules$|android$|docs$)/;
function kennung() {
  const z = [];
  (function lauf(d, oben) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      if (oben && RAUS.test(e.name)) continue;
      const p = path.join(d, e.name);
      if (e.isDirectory()) lauf(p); else if (e.isFile()) { const s = fs.statSync(p); z.push(p + s.size + ':' + s.mtimeMs); }
    }
  })(REPO, true);
  return 'arbeit-' + sha(z.join('\n'));
}
function stand(name) {
  if (!name || name === 'arbeit') return { id: kennung(), ordner: REPO, pfad: 'arbeit' };
  const id = execFileSync('git', ['-C', REPO, 'rev-parse', '--verify', name + '^{commit}'], { encoding: 'utf8' }).trim();
  const o = path.join(LAGER, 'stand', id);
  if (!fs.existsSync(o)) {
    const t = o + '.neu'; fs.mkdirSync(t, { recursive: true });
    execFileSync('sh', ['-c', 'git -C "$1" archive "$2" | tar -x -C "$3" --exclude=tests', 'sh', REPO, id, t]); fs.renameSync(t, o);
  }
  return { id, ordner: o, pfad: id };
}

const ART = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', woff2: 'font/woff2', wasm: 'application/wasm', mp3: 'audio/mpeg', webmanifest: 'application/manifest+json' };
function datei(url, res) {
  const t = decodeURIComponent(url.split('?')[0]).split('/').filter(Boolean), s = t.shift();
  const wurzel = s === 'arbeit' ? REPO : path.join(LAGER, 'stand', path.basename(s || 'x')), p = path.join(wurzel, ...(t.length ? t : ['index.html']));
  if (!p.startsWith(wurzel + path.sep)) { res.writeHead(403); return res.end(); }
  fs.readFile(p, (e, b) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'content-type': ART[p.split('.').pop()] || 'application/octet-stream', 'cache-control': 'no-store' }); res.end(b); });
}

/* Läuft vor dem App-Code: fester Zufall, und Zeichenbefehle an den Grafikchip nur, wenn ein Bild gebraucht wird */
function vorlauf(o) {
  let a = 1; Math.__seed = (s) => { a = s >>> 0; };
  Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  // Die gestellte Uhr läuft beim Öffnen je Seite noch ein paar Millisekunden. Bis zum ersten eigenen Schritt gilt deshalb null,
  // sonst sitzen Funken und Wolken jedes Mal etwas anders.
  const jetzt = performance.now.bind(performance), raf = window.requestAnimationFrame.bind(window); let los = null;
  window.__uhrLos = () => { if (los === null) los = jetzt(); };
  performance.now = () => los === null ? 0 : jetzt() - los; window.requestAnimationFrame = (f) => raf((t) => f(los === null ? 0 : t - los));
  const B = window.Image, liste = window.__bilder = []; window.Image = function (b, h) { const i = new B(b, h); liste.push(i); return i; }; window.Image.prototype = B.prototype; // auch Bilder, die nie im Dokument hängen
  const L = Object.assign({ 'kt:onb': '1', 'kt:fxlvl': 'hoch' }, o.speicher); for (const k in L) localStorage.setItem(k, L[k]);
  const P = WebGL2RenderingContext.prototype; window.__mal = o.voll;
  for (const k of ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced']) { const f = P[k]; P[k] = function () { if (window.__mal) return f.apply(this, arguments); }; }
}
const browser = [];
async function einBrowser(i) {
  if (browser[i]) { const b = await browser[i]; if (b.isConnected()) return b; }
  browser[i] = chromium.launch({ args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  return browser[i];
}
let naechster = 0;
const vor = (pg, n, ruhe) => (async () => { for (let k = 0; k < n; k++) { await ruhe(); await pg.evaluate(() => Math.__seed(1)); await pg.clock.fastForward(100); } })();

/* Seite öffnen bis kurz vor das Bild. Die Uhr steht und wird nur von Hand gestellt, deshalb ist jedes Bild wiederholbar. */
const mitFrist = (p, sek, was) => { let u; return Promise.race([p, new Promise((_, n) => { u = setTimeout(() => n(new Error('hängt bei: ' + was())), sek * 1000); })]).finally(() => clearTimeout(u)); };
async function oeffne(st, o) {
  let wo = 'Browser';
  const b = await einBrowser(naechster++ % ZAHL);
  const c = await b.newContext({ viewport: { width: o.b, height: o.h }, deviceScaleFactor: o.dpr, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const fehler = [];
  const laden = async () => {
    const pg = await c.newPage(); pg.setDefaultTimeout(60000);
    pg.on('pageerror', (e) => fehler.push(String(e.stack || e).slice(0, 300))); pg.on('console', (m) => { if (m.type() === 'error') fehler.push(m.text().slice(0, 300)); });
    let offen = 0, zuletzt = Date.now(); const weg = () => { offen--; zuletzt = Date.now(); };
    pg.on('request', () => { offen++; zuletzt = Date.now(); }); pg.on('requestfinished', weg); pg.on('requestfailed', weg);
    let gesehen = 0;
    const ruhe = async () => { while (offen > 0 || (zuletzt !== gesehen && Date.now() - zuletzt < 80)) await new Promise((r) => setTimeout(r, 20)); gesehen = zuletzt; await pg.evaluate(() => Promise.all([...document.images, ...window.__bilder].filter((b) => b.src && (b.loading !== 'lazy' || b.complete)).map((b) => b.decode().catch(() => 0)))); };
    await pg.clock.install({ time: 0 }); await pg.clock.pauseAt(1000);
    await pg.addInitScript(vorlauf, { voll: !!o.voll, speicher: o.speicher || {} }); // erst nach der Uhr, sonst überschreibt sie den Vorlauf
    const adr = /[?&]hw=/.test(o.url || '') ? o.url : (o.url ? o.url + '&' : '?') + 'hw=0&strang=0'; // Hände ohne Rechenstrang, auch ihr Weg: der liefert je nach Last ein Bild früher oder später
    wo = 'Laden'; await pg.goto(`http://127.0.0.1:${PORT}/${st.pfad}/index.html${adr}`, { waitUntil: 'load' });
    wo = 'Schriften'; await pg.evaluate(() => Promise.all([...document.fonts].map((f) => f.load().catch(() => 0))));
    wo = 'Ladebild'; await ruhe(); await pg.evaluate(() => window.__uhrLos()); let v = 0; while (await pg.$('#splash')) { if ((v += 100) > 20000) throw new Error('Ladebild geht nicht weg'); await ruhe(); await pg.evaluate(() => Math.__seed(1)); await pg.clock.runFor(100); }
    if (o.stueck != null) {
      wo = 'Stück'; const datei = /^[a-z]./.test(o.stueck) && [`../../beispiel/s-${o.stueck}.json`, `../hand-weich/${o.stueck}.json`].map((f) => path.join(__dirname, f)).find((f) => fs.existsSync(f)); // Kennung statt Nummer: Stück der Sammlung oder Prüfstück
      if (/^[a-z]./.test(o.stueck) && !datei) throw new Error('Stück unbekannt: ' + o.stueck); o.noten = datei ? ((d) => d.n || d.s3)(JSON.parse(fs.readFileSync(datei, 'utf8'))).map((r) => [r[0], r[1], r[2], r[3] ? 'R' : 'L']) : null; // Stücke mit Stufen tragen ihre volle Fassung unter s3
      if (!(await pg.evaluate(() => !!window.KT_SONGS))) await pg.addScriptTag({ url: 'songs.js' });
      await pg.evaluate((o) => {
        const K = window.__kt; K.S.demo = false;
        const TA = []; // Stück x: Tonleiter beidhändig, dann Akkorde und Sprünge, für Bewegungsproben
        if (o.stueck === 'x') { const n = (s, d, p) => TA.push([s, s + d, p, 'R'], [s, s + d, p - 24, 'L']); [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24].forEach((x, k) => n(1 + k * 0.15, 0.14, 60 + x)); [[60, 64, 67, 72], [61, 65, 68, 73], [59, 62, 67, 71], [63, 66, 70, 75], [60, 72], [62, 66, 69]].forEach((c, k) => c.forEach((p) => n(4 + k * 0.8, 0.7, p))); }
        K.setNotes((o.noten ? o.noten : o.stueck === 'x' ? TA : window.KT_SONGS[o.stueck].n).map((r) => ({ s: r[0], e: r[1], p: r[2], a: 0.8, h: r[3], f: 0, hx: false })));
        K.set3d(1); if (o.thema) K.setTheme(o.thema);
        document.getElementById('empty').style.display = 'none'; document.body.classList.remove('home-on');
        K.S.set.ghostH = false; Object.assign(K.S.set, o.set || {}); const t = document.getElementById('toast'); if (t) t.style.visibility = 'hidden'; K.dirty();
      }, o);
    }
    if (o.js) await pg.evaluate(o.js);
    // Uhr nur in kleinen Stücken weiter und jedes Mal warten, bis alles geladen ist: sonst hängt das Bild davon ab, wie schnell geladen wurde
    for (let k = 0; k < 6; k++) { wo = 'Nachladen ' + k; await vor(pg, 4, ruhe); } await ruhe();
    if (o.stueck != null) { // ein echtes Bild vorab: Shader übersetzen, Texturen hochladen
      wo = 'erstes Bild'; await pg.evaluate(() => { const m = window.__mal; window.__mal = true; window.__kt.stepAt(1, 1 / 60); window.__mal = m; });
      await pg.screenshot({ animations: 'disabled' });
    }
    return { pg, c, fehler, st };
  };
  try { return await mitFrist(laden(), 45, () => wo);
  } catch (e) { await c.close().catch(() => 0); throw new Error(e.message + (fehler.length ? ' | ' + fehler[0] : '')); }
}

/* Vorrat fertiger Seiten je Auftrag */
const lager = new Map(); let letzte = Date.now();
const leg = (st, o) => sha(JSON.stringify([st.id, { ...o, zeit: 0, frisch: 0 }]));
function vorraetig(st, o) {
  const k = leg(st, o); if (lager.has(k)) return;
  while (lager.size >= VORRAT) { const [alt, e] = lager.entries().next().value; lager.delete(alt); e.p.then((s) => s.c.close()).catch(() => 0); }
  const p = oeffne(st, o); p.catch(() => lager.delete(k)); lager.set(k, { p, st, o });
}
async function nimm(st, o) {
  const k = leg(st, o), e = lager.get(k);
  if (e) { lager.delete(k); try { return await e.p; } catch (_) { /* neu öffnen und den Fehler dort melden */ } }
  return oeffne(st, o);
}
let merk = [], uhr = 0; // zuletzt gebrauchte Ansichten des Arbeitsordners: bei jeder Codeänderung sofort neu vorladen
function geaendert() {
  clearTimeout(uhr); uhr = setTimeout(() => {
    const st = stand('arbeit');
    for (const [k, e] of lager) if (e.st.pfad === 'arbeit' && e.st.id !== st.id) { lager.delete(k); e.p.then((s) => s.c.close()).catch(() => 0); }
    merk.forEach((o) => vorraetig(st, o));
  }, 120);
}
for (const e of fs.readdirSync(REPO, { withFileTypes: true })) if (e.isDirectory() && !RAUS.test(e.name)) fs.watch(path.join(REPO, e.name), { recursive: true }, geaendert);
fs.watch(REPO, (_, n) => { if (n && !RAUS.test(n)) geaendert(); });

/* Bewegung und Film rechnen immer in Schritten von 1/60 s mit demselben Vorlauf, sonst zeigt der Film etwas anderes als die Zahlen messen. */
const TAKT = 60, VORLAUF = 4;
function anlauf([von, takt, vorlauf]) { const K = window.__kt; K.S.demo = true; Math.__seed(7); try { KTStage3D.clear(); } catch (e) { /* ohne 3D-Bühne */ } for (let k = vorlauf * takt; k > 0; k--) K.stepAt(von - k / takt, 1 / takt); }
/* Alle Schritte rechnen, nichts zeichnen, je Bild die Fingerspitzen notieren. Läuft im Browser der App. */
function spitzen({ von, bis, bps }) {
  const K = window.__kt, G = K.RSTG, aus = [], alt = {};
  const r = (h) => { const m = G.tipsH && G.tipsH[h] && G.tipsH[h][0], neu = m != null && m !== alt[h]; alt[h] = m; return neu && G.tips[h] ? G.tips[h].map((p) => [+p[0].toFixed(2), +(p[1] + (G.hly || 0)).toFixed(2)]) : null; }; // nicht gezeichnete Hand: alte Werte zählen nicht
  for (let k = 0; von + k / bps < bis - 1e-6; k++) { const t = von + k / bps; K.stepAt(t, 1 / bps); aus.push({ t: +t.toFixed(4), L: r('L'), R: r('R'), kw: G.W / K.vis.w, s: K.vis.s, oben: G.kt, unten: G.kb, teil: K.vis.split && K.vis.a && K.vis.b ? [K.vis.a.s, K.vis.a.w, K.vis.b.s, K.vis.b.w] : null }); }   /* teil: geteilte Ansicht, linke und rechte Hälfte in Tasten (Beginn, Breite) */
  K.S.demo = false;
  return { bps, bilder: aus, noten: K.S.notes.filter((n) => n.s >= von && n.s < bis).map((n) => ({ s: n.s, e: n.e, p: n.p, h: n.h, f: n.hf || n.f })), fall: K.S.set.fall };
}
/* Film: jede Seite rechnet alle Schritte, zeichnet aber nur jedes n-te Bild. So teilen sich mehrere Browser einen Film, und er ist Bild für Bild derselbe. */
async function film(st, o, s) {
  const { von, bis, bps, teil, teile, form } = o.film, n = Math.ceil((bis - von) * bps - 1e-6), je = TAKT / bps, ziele = [];
  for (let k = 0; k < n; k++) {
    if (k % teile !== teil) { await s.pg.evaluate(([t, je, takt]) => { for (let i = 0; i < je; i++) window.__kt.stepAt(t + i / takt, 1 / takt); }, [von + k / bps, je, TAKT]); continue; }
    await s.pg.evaluate(([t, takt]) => { window.__mal = true; window.__kt.stepAt(t, 1 / takt); window.__mal = false; }, [von + k / bps, TAKT]);
    const datei = path.join(LAGER, 'bilder', sha(JSON.stringify([WERKZEUG, st.id, { ...o, frisch: 0, film: { ...o.film, teil: 0 } }, k])) + '.jpg');
    await s.pg.screenshot({ path: datei, type: 'jpeg', quality: 92, animations: 'disabled', ...(form ? { clip: { x: form[0], y: form[1], width: form[2], height: form[3] } } : {}) }); ziele.push({ t: von + k / bps, k, datei });
    await s.pg.evaluate(([t, je, takt]) => { for (let i = 1; i < je; i++) window.__kt.stepAt(t + i / takt, 1 / takt); }, [von + k / bps, je, TAKT]);
  }
  return ziele;
}

async function mach(standName, o) {
  const st = stand(standName), arbeit = st.pfad === 'arbeit';
  if (o.film || o.mess) {
    const merker = path.join(LAGER, 'bilder', sha(JSON.stringify([WERKZEUG, st.id, { ...o, frisch: 0 }])) + '.json');
    if (!o.frisch && fs.existsSync(merker)) return { ...JSON.parse(fs.readFileSync(merker, 'utf8')), gemerkt: true };
    const grund = { ...o }; delete grund.film; delete grund.mess; grund.zeit = [0]; // dieselbe vorgeladene Seite wie für Bilder
    const s = await nimm(st, grund);
    try {
      await s.pg.evaluate(anlauf, [(o.film || o.mess).von, TAKT, VORLAUF]);
      const r = { stand: st.id, bilder: o.film ? await film(st, o, s) : [], fehler: s.fehler, ...(o.mess ? { spitzen: await s.pg.evaluate(spitzen, o.mess) } : {}) };
      if (arbeit && kennung() !== st.id) r.fehler.push('Datei während der Aufnahme geändert, bitte noch einmal aufrufen');
      if (!r.fehler.length) fs.writeFileSync(merker, JSON.stringify(r));
      return r;
    } finally { s.c.close().catch(() => 0); if (arbeit) { merk = [grund, ...merk.filter((x) => leg(st, x) !== leg(st, grund))].slice(0, VORRAT); setTimeout(() => vorraetig(stand('arbeit'), grund), 50); } }
  }
  const ziele = (o.zeit || [0]).map((t) => ({ t, datei: path.join(LAGER, 'bilder', sha(JSON.stringify([WERKZEUG, st.id, { ...o, frisch: 0 }, t])) + '.png') }));
  if (arbeit) { merk = [o, ...merk.filter((x) => JSON.stringify({ ...x, zeit: 0 }) !== JSON.stringify({ ...o, zeit: 0 }))].slice(0, VORRAT); }
  if (!o.frisch && ziele.every((z) => fs.existsSync(z.datei))) { if (arbeit) vorraetig(st, o); return { stand: st.id, bilder: ziele, gemerkt: true, fehler: [] }; }
  const s = o.frisch ? await oeffne(st, o) : await nimm(st, o);
  try {
    for (const z of ziele) {
      if (o.stueck != null) await s.pg.evaluate((t0) => {
        const K = window.__kt, m = window.__mal; K.S.demo = true; Math.__seed(7); try { KTStage3D.clear(); } catch (e) { /* ohne 3D-Bühne */ }
        for (let k = 0; k < 52; k++) K.stepAt(t0 - 4 + k / 15, 1 / 15);
        for (let k = 0; k <= 15; k++) { if (k === 15) window.__mal = true; K.stepAt(t0 - 0.5 + k / 30, 1 / 30); }
        window.__mal = m; K.S.demo = false;
      }, z.t);
      else await s.pg.evaluate(() => { window.__mal = true; });
      if (o.stueck == null) await s.pg.clock.runFor(100);
      const p = await s.pg.screenshot({ animations: 'disabled' });
      // Bilder mit Fehlern oder aus einem Ordner, der sich währenddessen geändert hat, nie als bekannt merken
      if (s.fehler.length || (arbeit && kennung() !== st.id)) z.datei = z.datei.replace('.png', '-einmal.png');
      fs.writeFileSync(z.datei + '.neu', p); fs.renameSync(z.datei + '.neu', z.datei);
    }
    if (arbeit && kennung() !== st.id) s.fehler.push('Datei während der Aufnahme geändert, bitte noch einmal aufrufen');
    return { stand: st.id, bilder: ziele, fehler: s.fehler };
  } finally { s.c.close().catch(() => 0); if (arbeit) setTimeout(() => vorraetig(stand('arbeit'), o), 50); }
}

http.createServer((req, res) => {
  letzte = Date.now();
  if (req.method !== 'POST') return req.url === '/lebt' ? res.end(WERKZEUG) : datei(req.url, res);
  let s = ''; req.on('data', (d) => { s += d; }); req.on('end', async () => {
    if (req.url === '/stopp') { res.end('ok'); return ende(); }
    let r; try { const a = JSON.parse(s); r = await mach(a.stand, a.o); } catch (e) { r = { bilder: [], fehler: [String(e.message || e)], kaputt: true }; }
    res.end(JSON.stringify(r));
  });
}).listen(PORT, '127.0.0.1');
async function ende() { setTimeout(() => process.exit(0), 3000).unref(); await Promise.all(browser.map(async (b) => (await b).close().catch(() => 0))); process.exit(0); }
process.on('SIGTERM', ende); process.on('unhandledRejection', () => 0);
setInterval(() => { if (Date.now() - letzte > 45 * 60e3) ende(); }, 60e3);
