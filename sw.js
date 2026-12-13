/* Service Worker: Offline-Betrieb und automatische Updates.
   Seiten und Skripte: immer erst Netz (neueste Version), sonst Cache.
   Große KI-Dateien: aus dem Cache, im Hintergrund erneuert. */
var V = 'kt-v192';
var CORE = ['index.html', 'app.js', 'ktscene.js', 'ktfx.js', 'ktfxw.js', 'ktlisten.js', 'ktvideo.js', 'ktpiano.js', 'ktexport.js', 'ktaudio.js', 'ktnotes.js', 'ktbpw.js', 'kthand.js', 'kthandw.js', 'kthandgl.js', 'ktthemes.js', 'ktstage3d.js', 'songs.js', 'manifest.webmanifest', 'icon-192.png', 'icon-maskable-192.png', 'apple-touch-icon.png', 'favicon.svg', 'favicon-32.png', 'hand.webp', 'hand3d.glb', 'onb/bild-1.webp', 'onb/bild-2.webp', 'onb/bild-4.webp', 'onb/einfuehrung-2.webp', 'start/splash.webp', 'start/lichtfaeden.svg', 'f-outfit-400.woff2', 'f-outfit-600.woff2', 'f-outfit-800.woff2', 'f-corm-600.woff2', 'f-corm-600i.woff2', 'f-play-600i.woff2', 'f-play-600.woff2', 'f-play-700i.woff2', 'f-play-vi.woff2', 'bg/glut.webp', 'bg/mondnacht.webp', 'bg/teich.webp', 'bg/kristall.webp', 'beispiel/fuer-elise.webp'];
/* 13.12. (Verkaufsreife 17): './' (dieselbe Seite wie index.html, 277 KB doppelt), hand.png (Ersatz, falls webp fehlt) und die großen
   Store-Symbole nicht mehr vorladen: jedes Update lädt so gut 0,8 MB weniger. Offline greift für './' weiter der Rückfall auf index.html. */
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
        return m || f;
      });
    }));
  } else {
    e.respondWith(fetch(r, { cache: 'no-cache' }).then(function (res) {
      var cp = res.clone();
      if (res.ok) caches.open(V).then(function (c) { c.put(r, cp); });
      return res;
    }).catch(function () {
      return caches.match(r).then(function (m) { return m || caches.match('index.html'); });
    }));
  }
});
