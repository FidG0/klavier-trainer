/* Service Worker: Offline-Betrieb und automatische Updates.
   Seiten und Skripte: immer erst Netz (neueste Version), sonst Cache.
   Große KI-Dateien: aus dem Cache, im Hintergrund erneuert. */
var V = 'kt-v217';
var CORE = ['index.html', 'app.js', 'ktscene.js', 'ktfx.js', 'ktfxw.js', 'ktlisten.js', 'ktvideo.js', 'ktpiano.js', 'ktexport.js', 'ktaudio.js', 'ktnotes.js', 'ktbpw.js', 'kthand.js', 'kthandw.js', 'kthandgl.js', 'ktrefh.js', 'kthandfx.js', 'ref/haende.json', 'ref/haende.webp', 'ref/haende-rand.webp', 'ref/haende-schein.webp', 'ktthemes.js', 'ktstage3d.js', 'songs.js', 'manifest.webmanifest', 'icon-192.png', 'icon-maskable-192.png', 'apple-touch-icon.png', 'favicon.svg', 'favicon-32.png', 'hand.webp', 'hand3d.glb', 'onb/bild-1.webp', 'onb/bild-2.webp', 'onb/bild-4.webp', 'onb/einfuehrung-2.webp', 'start/splash.webp', 'start/splash-start.webp', 'start/lichtfaeden.svg', 'f-outfit-400.woff2', 'f-outfit-600.woff2', 'f-outfit-800.woff2', 'f-corm-600.woff2', 'f-corm-600i.woff2', 'f-play-600i.woff2', 'f-play-600.woff2', 'f-play-700i.woff2', 'f-play-vi.woff2', 'f-display.woff2', 'bg/glut.webp', 'bg/mondnacht.webp', 'bg/teich.webp', 'bg/kristall.webp', 'bg/glut_ki.webp', 'bg/mondnacht_ki.webp', 'bg/ns_glut.webp', 'bg/ns_kristall.webp', 'bg/ns_mondnacht.webp', 'ref/teile-b.json', 'ref/teile-b.webp', 'ref/teile-b-rand.webp', 'ref/teile-b-schein.webp', 'ref/haende-d.json', 'ref/haende-d.webp', 'ref/haende-d-rand.webp', 'ref/haende-d-schein.webp', 'ref/haende-k.json', 'ref/haende-k.webp', 'ref/haende-k-rand.webp', 'ref/haende-k-schein.webp', 'ref/haende-m.json', 'ref/haende-m.webp', 'ref/haende-m-rand.webp', 'ref/haende-m-schein.webp', 'ref/haende-t.json', 'ref/haende-t.webp', 'ref/haende-t-rand.webp', 'ref/haende-t-schein.webp', 'ref/haende-l.json', 'ref/haende-l.webp', 'ref/haende-l-rand.webp', 'ref/haende-l-schein.webp', 'beispiel/fuer-elise.webp'];
/* 13.12. (Verkaufsreife 17): './' (dieselbe Seite wie index.html, 277 KB doppelt), hand.png (Ersatz, falls webp fehlt) und die großen
   Store-Symbole nicht mehr vorladen: jedes Update lädt so gut 0,8 MB weniger. Offline greift für './' weiter der Rückfall auf index.html. */
/* 22.12.: Fingerabdruck je Datei (tests/sw_liste.py schreibt die Zeile). Beim Update kommen unveränderte Dateien aus dem alten Speicher,
   nur geänderte aus dem Netz. Vorher lud jedes Update alle rund 4,5 MB neu, auch bei einer kleinen Änderung.
   Sicherung: gehört die Liste nicht zu V (vergessen, sie neu zu schreiben), lädt das Update wie früher alles. */
var REV = {"index.html":"f9d9fc227b","app.js":"fae5b7dc78","ktscene.js":"c9c5a198cb","ktfx.js":"937c091ed1","ktfxw.js":"21423be0d0","ktlisten.js":"402de38cda","ktvideo.js":"87ae2382a4","ktpiano.js":"badc2abd80","ktexport.js":"1e89e7fbd4","ktaudio.js":"84be5aa964","ktnotes.js":"3e9624c591","ktbpw.js":"20664d89ef","kthand.js":"ca6ff91c39","kthandw.js":"1652bca32c","kthandgl.js":"ab8d89beaf","ktrefh.js":"be88595c46","kthandfx.js":"1b4639b47a","ref/haende.json":"dd115b1fdc","ref/haende.webp":"bdf5aa5d29","ref/haende-rand.webp":"4b95d269c8","ref/haende-schein.webp":"d27f3df610","ktthemes.js":"b23da326ea","ktstage3d.js":"b7f8e0bdfd","songs.js":"4b17a46b5e","manifest.webmanifest":"4e79acad98","icon-192.png":"5bca23a8a2","icon-maskable-192.png":"ea26be3730","apple-touch-icon.png":"e6e0bc7616","favicon.svg":"1b52315894","favicon-32.png":"fc0e81a5c0","hand.webp":"b684224f83","hand3d.glb":"291790c14f","onb/bild-1.webp":"7ba7bd99f4","onb/bild-2.webp":"3d500ff590","onb/bild-4.webp":"2fcb2b4335","onb/einfuehrung-2.webp":"19879020fc","start/splash.webp":"bbf110cd5d","start/splash-start.webp":"c64ffe11a8","start/lichtfaeden.svg":"cf77e154bb","f-outfit-400.woff2":"71f028fd23","f-outfit-600.woff2":"8cfe15c2c6","f-outfit-800.woff2":"eabf8cb2c0","f-corm-600.woff2":"ae062b6d5a","f-corm-600i.woff2":"0b6719b252","f-play-600i.woff2":"8176ed854e","f-play-600.woff2":"5d2286941a","f-play-700i.woff2":"de2f4041e7","f-play-vi.woff2":"54af24bd0f","f-display.woff2":"c032219ef6","bg/glut.webp":"71850b38fe","bg/mondnacht.webp":"df8ee16c3b","bg/teich.webp":"3b43e6b965","bg/kristall.webp":"067a45aad2","bg/glut_ki.webp":"91af27ddc3","bg/mondnacht_ki.webp":"84d68bf7b7","bg/ns_glut.webp":"b54e2d066f","bg/ns_kristall.webp":"dbd3c7fed4","bg/ns_mondnacht.webp":"381debe150","ref/teile-b.json":"01386d4c46","ref/teile-b.webp":"aba34ecc31","ref/teile-b-rand.webp":"27b149728a","ref/teile-b-schein.webp":"b9f437c0e5","ref/haende-d.json":"192516b415","ref/haende-d.webp":"3b02d75955","ref/haende-d-rand.webp":"eefd9c2d95","ref/haende-d-schein.webp":"8336e5077d","ref/haende-k.json":"dc06f7c1ab","ref/haende-k.webp":"28c3a8a911","ref/haende-k-rand.webp":"a9549bcf95","ref/haende-k-schein.webp":"df432f9d86","ref/haende-m.json":"b2d2ae7f89","ref/haende-m.webp":"8da1aebbe8","ref/haende-m-rand.webp":"f968eb06c1","ref/haende-m-schein.webp":"9f316b8943","ref/haende-t.json":"5ae6d54d36","ref/haende-t.webp":"55202126b5","ref/haende-t-rand.webp":"5c740b7001","ref/haende-t-schein.webp":"9f316b8943","ref/haende-l.json":"29e7e7b6d1","ref/haende-l.webp":"b6f72d563b","ref/haende-l-rand.webp":"8202ea6d7c","ref/haende-l-schein.webp":"e8c1813011","beispiel/fuer-elise.webp":"676c690062","v":"kt-v217"};
var REVF = 'kt-rev.json';
var SLOW = 0;   /* bis wann wegen langsamen Netzes zuerst der Offline-Speicher gilt */
var HEAVY = ['bp.bundle.js', 'model-data.js', '.wasm', '.mp3', 'beispiel/fuer-elise.m4a'], HV = 'kt-heavy-1';   /* große KI-Dateien in eigenem Speicher: überleben Updates */

/* neuester alter Speicher, der seine Fingerabdrücke kennt (sonst null: alles neu laden) */
function altSpeicher() {
  return caches.keys().then(function (ks) {
    var nr = function (k) { return +k.slice(4) || 0; };
    ks = ks.filter(function (k) { return /^kt-v\d+$/.test(k) && k !== V; }).sort(function (a, b) { return nr(b) - nr(a); });
    return ks.length ? caches.open(ks[0]).then(function (c) { return c.match(REVF).then(function (m) { return m ? m.json().then(function (r) { return { c: c, rev: r }; }) : null; }); }) : null;
  }).catch(function () { return null; });
}

function abdruck(r) {
  return r.clone().arrayBuffer().then(function (b) { return crypto.subtle.digest('SHA-256', b); }).then(function (d) {
    return Array.prototype.map.call(new Uint8Array(d).slice(0, 5), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
  });
}

self.addEventListener('install', function (e) {
  /* 6.5.8: am Zwischenspeicher des Browsers vorbei laden (cache: 'reload'). Sonst kann der neue Offline-Speicher noch Dateien
     der alten Version enthalten (GitHub Pages erlaubt 10 Minuten Zwischenspeicher), und offline liefe dann eine Mischung. */
  /* Jede Datei wird gegen ihren Fingerabdruck geprüft, auch die kopierte. Passt er nicht (Zwischenserver war noch alt), wird sie benutzt,
     aber nicht als geprüft vermerkt: das nächste Update lädt sie dann neu, statt den alten Inhalt für immer weiterzureichen. */
  e.waitUntil(Promise.all([caches.open(V), altSpeicher()]).then(function (x) {
    var c = x[0], alt = x[1], soll = REV.v === V ? REV : {}, ist = {}, neu = [];
    return Promise.all(CORE.map(function (u) {
      if (!alt || !soll[u] || alt.rev[u] !== soll[u]) { neu.push([u]); return null; }
      return alt.c.match(u).then(function (m) {
        if (!m) { neu.push([u]); return null; }
        return abdruck(m).then(function (h) { if (h !== soll[u]) { neu.push([u]); return null; } ist[u] = h; return c.put(u, m); });
      });
    })).then(function () {
      return Promise.all(neu.map(function (n) {
        return fetch(new Request(n[0], { cache: 'reload' })).then(function (r) { if (!r.ok) throw new Error(n[0] + ' ' + r.status); return abdruck(r).then(function (h) { n[1] = r; n[2] = h; }); });
      }));
    }).then(function () { return Promise.all(neu.map(function (n) { if (n[2] && n[2] === soll[n[0]]) ist[n[0]] = n[2]; return c.put(n[0], n[1]); })); })
      .then(function () { return c.put(REVF, new Response(JSON.stringify(ist))); });
  }).then(function () { return self.skipWaiting(); }));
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
