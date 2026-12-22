/* Service Worker: Offline-Betrieb und automatische Updates.
   Seiten und Skripte: immer erst Netz (neueste Version), sonst Cache.
   Große KI-Dateien: aus dem Cache, im Hintergrund erneuert. */
var V = 'kt-v217';
var CORE = ['index.html', 'app.js', 'ktscene.js', 'ktfx.js', 'ktfxw.js', 'ktlisten.js', 'ktvideo.js', 'ktpiano.js', 'ktexport.js', 'ktaudio.js', 'ktnotes.js', 'ktbpw.js', 'kthand.js', 'kthandw.js', 'kthandgl.js', 'ktrefh.js', 'kttoon.js', 'ref/hand-toon.bin', 'bg/glut_h.webp', 'bg/mondnacht_h.webp', 'bg/kristall_h.webp', 'kthandfx.js', 'ref/haende.json', 'ref/haende.webp', 'ref/haende-rand.webp', 'ref/haende-schein.webp', 'ktthemes.js', 'ktstage3d.js', 'songs.js', 'manifest.webmanifest', 'icon-192.png', 'icon-maskable-192.png', 'apple-touch-icon.png', 'favicon.svg', 'favicon-32.png', 'hand.webp', 'hand3d.glb', 'onb/bild-1.webp', 'onb/bild-2.webp', 'onb/bild-4.webp', 'onb/einfuehrung-2.webp', 'start/splash.webp', 'start/splash-start.webp', 'start/lichtfaeden.svg', 'f-outfit-400.woff2', 'f-outfit-600.woff2', 'f-outfit-800.woff2', 'f-corm-600.woff2', 'f-corm-600i.woff2', 'f-play-600i.woff2', 'f-play-600.woff2', 'f-play-700i.woff2', 'f-play-vi.woff2', 'f-display.woff2', 'bg/glut.webp', 'bg/mondnacht.webp', 'bg/teich.webp', 'bg/kristall.webp', 'bg/glut_ki.webp', 'bg/mondnacht_ki.webp', 'bg/ns_glut.webp', 'bg/ns_kristall.webp', 'bg/ns_mondnacht.webp', 'ref/teile-b.json', 'ref/teile-b.webp', 'ref/teile-b-rand.webp', 'ref/teile-b-schein.webp', 'ref/haende-d.json', 'ref/haende-d.webp', 'ref/haende-d-rand.webp', 'ref/haende-d-schein.webp', 'ref/haende-k.json', 'ref/haende-k.webp', 'ref/haende-k-rand.webp', 'ref/haende-k-schein.webp', 'ref/haende-m.json', 'ref/haende-m.webp', 'ref/haende-m-rand.webp', 'ref/haende-m-schein.webp', 'ref/haende-t.json', 'ref/haende-t.webp', 'ref/haende-t-rand.webp', 'ref/haende-t-schein.webp', 'ref/haende-l.json', 'ref/haende-l.webp', 'ref/haende-l-rand.webp', 'ref/haende-l-schein.webp', 'beispiel/fuer-elise.webp'];
/* 13.12. (Verkaufsreife 17): './' (dieselbe Seite wie index.html, 277 KB doppelt), hand.png (Ersatz, falls webp fehlt) und die großen
   Store-Symbole nicht mehr vorladen: jedes Update lädt so gut 0,8 MB weniger. Offline greift für './' weiter der Rückfall auf index.html. */
var SLOW = 0;   /* bis wann wegen langsamen Netzes zuerst der Offline-Speicher gilt */
var HEAVY = ['bp.bundle.js', 'model-data.js', '.wasm', '.mp3', 'beispiel/fuer-elise.m4a'], HV = 'kt-heavy-1';   /* große KI-Dateien in eigenem Speicher: überleben Updates */

self.addEventListener('install', function (e) {
  /* 6.5.8: am Zwischenspeicher des Browsers vorbei laden (cache: 'reload'). Sonst kann der neue Offline-Speicher noch Dateien
     der alten Version enthalten (GitHub Pages erlaubt 10 Minuten Zwischenspeicher), und offline liefe dann eine Mischung. */
  e.waitUntil(caches.open(V).then(function (c) { return c.addAll(CORE.map(function (u) { return new Request(u, { cache: 'reload' }); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== V && k !== HV; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET') return;
  var u = new URL(r.url);
  if (u.origin !== location.origin) return;
  if (/\.(exe|apk)$/.test(u.pathname)) return;   /* Downloads nie in den Offline-Speicher */
  var heavy = HEAVY.some(function (h) { return u.pathname.slice(-h.length) === h; });
  if (heavy) {
    e.respondWith(caches.open(HV).then(function (c) {
      return c.match(r).then(function (m) {
        var f = fetch(r).then(function (res) { if (res.ok) c.put(r, res.clone()); return res; }).catch(function () { return m; });
        if (m) e.waitUntil(f.catch(function () {}));
        return m || f;
      });
    }));
  } else {
    /* 13.12. (Prüfer): bei schlechtem Netz (Funkloch, WLAN ohne Internet) wartete jede Anfrage bis zum Netz-Abbruch, oft 20 s und mehr,
       und der Bildschirm blieb leer. Jetzt: die Seite selbst nach 4 s aus dem Offline-Speicher, und für 30 s danach alle Dateien gleich von dort, damit die Seite
       nicht aus zwei Versionen gemischt wird. Das Netz-Ergebnis landet trotzdem im Speicher. */
    var net = fetch(r, { cache: 'no-cache' }).then(function (res) {
      if (res.ok) { var cp = res.clone(); e.waitUntil(caches.open(V).then(function (c) { return c.put(r, cp); })); }
      return res;
    });
    var fromCache = function () { return caches.match(r).then(function (m) { return m || (r.mode === 'navigate' ? caches.match('index.html') : null); }); };
    if (Date.now() < SLOW) {
      e.respondWith(fromCache().then(function (m) { return m || net; }).catch(function () { return net; }));
      e.waitUntil(net.catch(function () {}));
      return;
    }
    var done = false; net.then(function () { done = true; }, function () { done = true; });
    var late = r.mode !== 'navigate' ? new Promise(function () {}) : new Promise(function (ok) { setTimeout(ok, 4000); }).then(function () { if (done) return null; return fromCache().then(function (m) { if (m) SLOW = Date.now() + 30000; return m; }); });
    e.respondWith(Promise.race([net.catch(function () { return null; }), late]).then(function (x) { return x || net; }).catch(function () {
      return caches.match(r).then(function (m) { return m || caches.match('index.html'); });
    }));
    e.waitUntil(net.catch(function () {}));
  }
});
