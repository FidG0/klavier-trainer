/* Service Worker: Offline-Betrieb und automatische Updates.
   Seiten und Skripte: immer erst Netz (neueste Version), sonst Cache.
   Große KI-Dateien: aus dem Cache, im Hintergrund erneuert. */
var V = 'kt-v245';
var CORE = ['index.html', 'app.js', 'ktscene.js', 'ktfx.js', 'ktfxw.js', 'kthoer.js', 'ktlisten.js', 'ktmidi.js', 'ktvideo.js', 'ktpiano.js', 'ktexport.js', 'ktsicherung.js', 'ktaudio.js', 'ktnotes.js', 'ktbpw.js', 'ktki.js', 'ktlr.js', 'kthand.js', 'kthandw.js', 'kthandgl.js', 'ktrefh.js', 'kthandweich.js', 'kthand3d.js', 'kthandfx.js', 'ktthemes.js', 'ktstufen.js', 'ktklang.js', 'ktsammlung.js', 'ktlektion.js', 'beispiel/s-lektion-1.json', 'beispiel/s-lektion-2.json', 'beispiel/s-lektion-3.json', 'beispiel/s-lektion-4.json', 'beispiel/s-lektion-5.json', 'beispiel/s-lektion.webp', 'ktstage3d.js', 'songs.js', 'manifest.webmanifest', 'icon-192.png', 'icon-maskable-192.png', 'apple-touch-icon.png', 'favicon.svg', 'favicon-32.png', 'hand.webp', 'hand3d.glb', 'onb/bild-1.webp', 'onb/bild-2.webp', 'onb/bild-4.webp', 'onb/einfuehrung-2.webp', 'start/splash.webp', 'start/splash-start.webp', 'start/lichtfaeden.svg', 'f-outfit-400.woff2', 'f-outfit-600.woff2', 'f-outfit-800.woff2', 'f-corm-600.woff2', 'f-corm-600i.woff2', 'f-play-600i.woff2', 'f-play-600.woff2', 'f-play-700i.woff2', 'f-play-vi.woff2', 'f-display.woff2', 'bg/glut.webp', 'bg/mondnacht.webp', 'bg/teich.webp', 'bg/kristall.webp', 'bg/glut_ki.webp', 'bg/mondnacht_ki.webp', 'bg/glut_h.webp', 'bg/mondnacht_h.webp', 'bg/ns_glut.webp', 'bg/ns_kristall.webp', 'bg/ns_mondnacht.webp', 'ref/haende-d.json', 'ref/haende-d.webp', 'ref/haende-d-rand.webp', 'ref/haende-d-schein.webp', 'ref/hand-weich.json', 'ref/hand-weich.webp', 'ref/hand-weich-relief.webp', 'ref/haende-q.json', 'ref/haende-q.webp', 'ref/haende-q-rand.webp', 'ref/haende-q-schein.webp', 'beispiel/fuer-elise.webp', 'kthandplan.js', 'ref/hand-3d.bin'];
/* 22.12.: nicht mehr vorgeladen werden Handblätter, die nur nach Umstellen in den Einstellungen gebraucht werden (altes Sammelbild, Teile B, K, L, M, T, zusammen 0,7 MB je Update).
   Wer sie nutzt, lädt sie beim ersten Mal, danach liegen sie im Offline-Speicher. Standard ist Q (seit 22.12.), Ersatz ist D, beide bleiben hier. */
/* 13.12. (Verkaufsreife 17): './' (dieselbe Seite wie index.html, 277 KB doppelt), hand.png (Ersatz, falls webp fehlt) und die großen
   Store-Symbole nicht mehr vorladen: jedes Update lädt so gut 0,8 MB weniger. Offline greift für './' weiter der Rückfall auf index.html. */
/* 22.12.: Fingerabdruck je Datei (tests/sw_liste.py schreibt die Zeile). Beim Update kommen unveränderte Dateien aus dem alten Speicher,
   nur geänderte aus dem Netz. Vorher lud jedes Update alle rund 4,5 MB neu, auch bei einer kleinen Änderung.
   Sicherung: gehört die Liste nicht zu V (vergessen, sie neu zu schreiben), lädt das Update wie früher alles. */
var REV = {"index.html":"be7003c79c","app.js":"eb26d70ba4","ktscene.js":"c9c5a198cb","ktfx.js":"937c091ed1","ktfxw.js":"21423be0d0","kthoer.js":"1c9fe6df01","ktlisten.js":"1e6ef3bfa2","ktmidi.js":"b8d30a9ad4","ktvideo.js":"9aaa7cab57","ktpiano.js":"39cd0a4579","ktexport.js":"ba22bc1e00","ktsicherung.js":"3b331299fc","ktaudio.js":"84be5aa964","ktnotes.js":"8783d4737c","ktbpw.js":"d4457c9831","ktki.js":"adae8b632a","ktlr.js":"223158ff43","kthand.js":"ca6ff91c39","kthandw.js":"1652bca32c","kthandgl.js":"ab8d89beaf","ktrefh.js":"ab0b58d338","kthandweich.js":"1dfb66d051","kthand3d.js":"f9f2144549","kthandfx.js":"1b4639b47a","ktthemes.js":"b23da326ea","ktstufen.js":"51d94f933a","ktklang.js":"9426a0b499","ktsammlung.js":"332adcafc0","ktlektion.js":"5b2c640dd1","beispiel/s-lektion-1.json":"7baa9e9447","beispiel/s-lektion-2.json":"0c42eb37e1","beispiel/s-lektion-3.json":"e6ad594b27","beispiel/s-lektion-4.json":"045e1f681c","beispiel/s-lektion-5.json":"e6c1f1e361","beispiel/s-lektion.webp":"7f01743adf","ktstage3d.js":"5b04a36b94","songs.js":"795e5c714e","manifest.webmanifest":"4e79acad98","icon-192.png":"5bca23a8a2","icon-maskable-192.png":"ea26be3730","apple-touch-icon.png":"e6e0bc7616","favicon.svg":"1b52315894","favicon-32.png":"fc0e81a5c0","hand.webp":"b684224f83","hand3d.glb":"291790c14f","onb/bild-1.webp":"7ba7bd99f4","onb/bild-2.webp":"3d500ff590","onb/bild-4.webp":"2fcb2b4335","onb/einfuehrung-2.webp":"19879020fc","start/splash.webp":"bbf110cd5d","start/splash-start.webp":"c64ffe11a8","start/lichtfaeden.svg":"cf77e154bb","f-outfit-400.woff2":"71f028fd23","f-outfit-600.woff2":"8cfe15c2c6","f-outfit-800.woff2":"eabf8cb2c0","f-corm-600.woff2":"ae062b6d5a","f-corm-600i.woff2":"0b6719b252","f-play-600i.woff2":"8176ed854e","f-play-600.woff2":"5d2286941a","f-play-700i.woff2":"de2f4041e7","f-play-vi.woff2":"54af24bd0f","f-display.woff2":"c032219ef6","bg/glut.webp":"71850b38fe","bg/mondnacht.webp":"df8ee16c3b","bg/teich.webp":"3b43e6b965","bg/kristall.webp":"067a45aad2","bg/glut_ki.webp":"91af27ddc3","bg/mondnacht_ki.webp":"84d68bf7b7","bg/glut_h.webp":"7a66446846","bg/mondnacht_h.webp":"0b464b4446","bg/ns_glut.webp":"b54e2d066f","bg/ns_kristall.webp":"dbd3c7fed4","bg/ns_mondnacht.webp":"381debe150","ref/haende-d.json":"192516b415","ref/haende-d.webp":"3b02d75955","ref/haende-d-rand.webp":"eefd9c2d95","ref/haende-d-schein.webp":"8336e5077d","ref/hand-weich.json":"346fb3520b","ref/hand-weich.webp":"3fdd2c69c3","ref/hand-weich-relief.webp":"61aad988ca","ref/haende-q.json":"c8c2a75d56","ref/haende-q.webp":"970dd0600e","ref/haende-q-rand.webp":"32075ea812","ref/haende-q-schein.webp":"0ef684b4f2","beispiel/fuer-elise.webp":"676c690062","kthandplan.js":"603506567c","ref/hand-3d.bin":"6454829329","v":"kt-v245"};
var REVF = 'kt-rev.json';
var SLOW = 0;   /* bis wann wegen langsamen Netzes zuerst der Offline-Speicher gilt */
var HEAVY = ['bp.bundle.js', 'model-data.js', 'klavier-ki.bin', '.wasm', '.mp3', 'beispiel/fuer-elise.m4a'], HV = 'kt-heavy-1';   /* große KI-Dateien in eigenem Speicher: überleben Updates */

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
    /* 26.12. (Prüfung): nur eigene alte Speicher. Unter derselben Adresse liegen auch andere Seiten, deren Offline-Speicher flogen bei jedem Update mit raus */
    return Promise.all(ks.filter(function (k) { return /^kt-/.test(k) && k !== V && k !== HV; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET') return;
  var u = new URL(r.url);
  if (u.origin !== location.origin) return;
  if (/\.(exe|apk)$/.test(u.pathname)) return;   /* Downloads nie in den Offline-Speicher */
  var heavy = HEAVY.some(function (h) { return u.pathname.slice(-h.length) === h; }) || u.pathname.indexOf('/beispiel/s-') >= 0 || u.pathname.indexOf('/piano/') >= 0;   /* Sammlung: Ton und Titelbilder bleiben nach dem ersten Laden */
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
