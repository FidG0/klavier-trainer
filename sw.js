/* Service Worker: Offline-Betrieb und Updates.
   26.12. (Paket Technik): Die Dateien der Offline-Liste kommen sofort aus dem geprüften Speicher der eigenen Fassung, das Netz nur, wenn dort etwas fehlt.
   Vorher fragte jeder Start zuerst das Netz (48 Anfragen), ein hängendes Skript ließ den Start nach 20 s scheitern, ein Serverfehler (503) kam bis zur App durch.
   Eine neue Fassung wird im Hintergrund vollständig eingerichtet und Datei für Datei gegen ihren Fingerabdruck geprüft. Erst wenn alles stimmt, liegt sie bereit.
   Sie übernimmt beim nächsten Start der App oder wenn die Seite es verlangt („Neu laden“). Eine offene Seite läuft mit ihrer Fassung zu Ende, nichts wird gemischt.
   Scheitert das Einrichten (Netz, falscher Fingerabdruck, voller Speicher), wird der halbe neue Speicher entfernt, die alte Fassung bleibt heil, der nächste Versuch kommt von selbst.
   Prüfung: node tests/update/pruefen.js (echter Service Worker in Chromium, alle Fälle). Große KI-Dateien: aus eigenem Speicher, im Hintergrund erneuert. */
var V = 'kt-v254';
var CORE = ['index.html', 'app.js', 'ktscene.js', 'ktfx.js', 'ktfxw.js', 'kthoer.js', 'ktlisten.js', 'ktmidi.js', 'ktvideo.js', 'ktpiano.js', 'ktexport.js', 'ktsicherung.js', 'ktnetz.js', 'ktaudio.js', 'ktnotes.js', 'ktbpw.js', 'ktki.js', 'ktlr.js', 'ktfinger.js', 'kttonart.js', 'ktnah.js', 'ktakkord.js', 'ktpruefen.js', 'ktmididatei.js', 'ktteilen.js', 'ktohr.js', 'kthand.js', 'kthandw.js', 'kthandgl.js', 'ktrefh.js', 'kthandweich.js', 'kthand3d.js', 'kthandfx.js', 'ktthemes.js', 'ktstufen.js', 'ktausdruck.js', 'ktmidiaus.js', 'ktklang.js', 'ktsammlung.js', 'ktlektion.js', 'ktkoennen.js', 'ktstart.js', 'ktsprache.js', 'sprache/en.js', 'ktanbieter.js', 'ktrecht.js', 'ktrecht-de.js', 'ktrecht-en.js', 'recht.html', 'beispiel/s-lektion-1.json', 'beispiel/s-lektion-2.json', 'beispiel/s-lektion-3.json', 'beispiel/s-lektion-4.json', 'beispiel/s-lektion-5.json', 'beispiel/s-lektion.webp', 'ktstage3d.js', 'songs.js', 'manifest.webmanifest', 'icon-192.png', 'icon-maskable-192.png', 'apple-touch-icon.png', 'favicon.svg', 'favicon-32.png', 'hand.webp', 'hand3d.glb', 'onb/bild-1.webp', 'onb/bild-2.webp', 'onb/bild-4.webp', 'onb/einfuehrung-2.webp', 'start/splash.webp', 'start/splash-start.webp', 'start/lichtfaeden.svg', 'f-outfit-400.woff2', 'f-outfit-600.woff2', 'f-outfit-800.woff2', 'f-corm-600.woff2', 'f-corm-600i.woff2', 'f-play-600i.woff2', 'f-play-600.woff2', 'f-play-700i.woff2', 'f-play-vi.woff2', 'f-display.woff2', 'bg/glut.webp', 'bg/mondnacht.webp', 'bg/teich.webp', 'bg/kristall.webp', 'bg/glut_ki.webp', 'bg/mondnacht_ki.webp', 'bg/glut_h.webp', 'bg/mondnacht_h.webp', 'bg/ns_glut.webp', 'bg/ns_kristall.webp', 'bg/ns_mondnacht.webp', 'ref/haende-d.json', 'ref/haende-d.webp', 'ref/haende-d-rand.webp', 'ref/haende-d-schein.webp', 'ref/hand-weich.json', 'ref/hand-weich.webp', 'ref/hand-weich-relief.webp', 'ref/haende-q.json', 'ref/haende-q.webp', 'ref/haende-q-rand.webp', 'ref/haende-q-schein.webp', 'beispiel/fuer-elise.webp', 'kthandplan.js', 'ref/hand-3d.bin', 'f-ui.woff2', 'onb/einfuehrung-1.webp', 'piano/A0.mp3', 'piano/A1.mp3', 'piano/A2.mp3', 'piano/A3.mp3', 'piano/A4.mp3', 'piano/A5.mp3', 'piano/A6.mp3', 'piano/A7.mp3', 'piano/C1.mp3', 'piano/C2.mp3', 'piano/C3.mp3', 'piano/C4.mp3', 'piano/C5.mp3', 'piano/C6.mp3', 'piano/C7.mp3', 'piano/C8.mp3', 'piano/Ds1.mp3', 'piano/Ds2.mp3', 'piano/Ds3.mp3', 'piano/Ds4.mp3', 'piano/Ds5.mp3', 'piano/Ds6.mp3', 'piano/Ds7.mp3', 'piano/Fs1.mp3', 'piano/Fs2.mp3', 'piano/Fs3.mp3', 'piano/Fs4.mp3', 'piano/Fs5.mp3', 'piano/Fs6.mp3', 'piano/Fs7.mp3', 'fingers/index.json'];
/* 26.12. (Paket Technik): neu in der Liste sind der Klavierklang (30 Stützpunkte, 2 MB: Lektionen und Sammlung klingen sonst ohne Netz nicht, wenn vorher nie ein Stück online lief),
   die Schrift f-ui.woff2 und das Standbild der Einführung. Übertragen wird dadurch nichts doppelt: was die Seite schon geladen hat, kommt aus dem Zwischenspeicher des Browsers.
   fingers/index.json (leer, wurde bei jedem Öffnen eines Stücks im Netz abgefragt) kommt jetzt aus dem Speicher.
   Nicht in der Liste: onb/einfuehrung-1.mp4 (663 KB, Videos fragen in Teilen an und gehen am Speicher vorbei). tests/sw_liste.py meldet Verweise, die hier fehlen. */
/* 22.12.: nicht mehr vorgeladen werden Handblätter, die nur nach Umstellen in den Einstellungen gebraucht werden (altes Sammelbild, Teile B, K, L, M, T, zusammen 0,7 MB je Update).
   Wer sie nutzt, lädt sie beim ersten Mal, danach liegen sie im Offline-Speicher. Standard ist Q (seit 22.12.), Ersatz ist D, beide bleiben hier. */
/* 13.12. (Verkaufsreife 17): './' (dieselbe Seite wie index.html, 277 KB doppelt), hand.png (Ersatz, falls webp fehlt) und die großen
   Store-Symbole nicht mehr vorladen: jedes Update lädt so gut 0,8 MB weniger. Offline greift für './' weiter der Rückfall auf index.html. */
/* 22.12.: Fingerabdruck je Datei (tests/sw_liste.py schreibt die Zeile). Beim Update kommen unveränderte Dateien aus dem alten Speicher,
   nur geänderte aus dem Netz. Vorher lud jedes Update alle rund 4,5 MB neu, auch bei einer kleinen Änderung.
   Sicherung: gehört die Liste nicht zu V (vergessen, sie neu zu schreiben), lädt das Update wie früher alles. */
var REV = {"index.html":"9336ecd5bd","app.js":"a2536e918e","ktscene.js":"c9c5a198cb","ktfx.js":"8485346887","ktfxw.js":"21423be0d0","kthoer.js":"1c9fe6df01","ktlisten.js":"63af6769cf","ktmidi.js":"bb5f865e84","ktvideo.js":"ba2cdabead","ktpiano.js":"c8e9b5dc9a","ktexport.js":"bfe0cd4fc0","ktsicherung.js":"10bbe2761f","ktnetz.js":"e02185a773","ktaudio.js":"084db605df","ktnotes.js":"36a0289a1d","ktbpw.js":"c841738bea","ktki.js":"adae8b632a","ktlr.js":"fad5de57a2","ktfinger.js":"b90f29ca21","kttonart.js":"395152153f","ktnah.js":"ee019ca01d","ktakkord.js":"e485178349","ktpruefen.js":"f05fedcb2e","ktmididatei.js":"cc1715a98e","ktteilen.js":"3603460820","ktohr.js":"39e88ed18f","kthand.js":"ca6ff91c39","kthandw.js":"1652bca32c","kthandgl.js":"ab8d89beaf","ktrefh.js":"ab0b58d338","kthandweich.js":"034da842d7","kthand3d.js":"ba5ff3f494","kthandfx.js":"1b4639b47a","ktthemes.js":"b23da326ea","ktstufen.js":"51d94f933a","ktausdruck.js":"1628897940","ktmidiaus.js":"c6576fa165","ktklang.js":"70d939a94e","ktsammlung.js":"e5c3db23b9","ktlektion.js":"63a823040a","ktkoennen.js":"61928d8009","ktstart.js":"3e4abf6c7c","ktsprache.js":"20c0a2a6a4","sprache/en.js":"f432cba650","ktanbieter.js":"c159a217c0","ktrecht.js":"487dc1b6f0","ktrecht-de.js":"97b30a3201","ktrecht-en.js":"9ea8859340","recht.html":"d00a8c1095","beispiel/s-lektion-1.json":"7baa9e9447","beispiel/s-lektion-2.json":"0c42eb37e1","beispiel/s-lektion-3.json":"e6ad594b27","beispiel/s-lektion-4.json":"3ab7c071b2","beispiel/s-lektion-5.json":"e6c1f1e361","beispiel/s-lektion.webp":"7f01743adf","ktstage3d.js":"be0af84f18","songs.js":"795e5c714e","manifest.webmanifest":"479f47f3fb","icon-192.png":"5bca23a8a2","icon-maskable-192.png":"ea26be3730","apple-touch-icon.png":"e6e0bc7616","favicon.svg":"1b52315894","favicon-32.png":"fc0e81a5c0","hand.webp":"b684224f83","hand3d.glb":"291790c14f","onb/bild-1.webp":"7ba7bd99f4","onb/bild-2.webp":"3d500ff590","onb/bild-4.webp":"2fcb2b4335","onb/einfuehrung-2.webp":"19879020fc","start/splash.webp":"bbf110cd5d","start/splash-start.webp":"c64ffe11a8","start/lichtfaeden.svg":"cf77e154bb","f-outfit-400.woff2":"71f028fd23","f-outfit-600.woff2":"8cfe15c2c6","f-outfit-800.woff2":"eabf8cb2c0","f-corm-600.woff2":"ae062b6d5a","f-corm-600i.woff2":"0b6719b252","f-play-600i.woff2":"8176ed854e","f-play-600.woff2":"5d2286941a","f-play-700i.woff2":"de2f4041e7","f-play-vi.woff2":"54af24bd0f","f-display.woff2":"c032219ef6","bg/glut.webp":"71850b38fe","bg/mondnacht.webp":"df8ee16c3b","bg/teich.webp":"3b43e6b965","bg/kristall.webp":"067a45aad2","bg/glut_ki.webp":"91af27ddc3","bg/mondnacht_ki.webp":"84d68bf7b7","bg/glut_h.webp":"7a66446846","bg/mondnacht_h.webp":"0b464b4446","bg/ns_glut.webp":"b54e2d066f","bg/ns_kristall.webp":"dbd3c7fed4","bg/ns_mondnacht.webp":"381debe150","ref/haende-d.json":"192516b415","ref/haende-d.webp":"3b02d75955","ref/haende-d-rand.webp":"eefd9c2d95","ref/haende-d-schein.webp":"8336e5077d","ref/hand-weich.json":"346fb3520b","ref/hand-weich.webp":"3fdd2c69c3","ref/hand-weich-relief.webp":"61aad988ca","ref/haende-q.json":"c8c2a75d56","ref/haende-q.webp":"970dd0600e","ref/haende-q-rand.webp":"32075ea812","ref/haende-q-schein.webp":"0ef684b4f2","beispiel/fuer-elise.webp":"676c690062","kthandplan.js":"5c330ac2c8","ref/hand-3d.bin":"6454829329","f-ui.woff2":"4c8b93f431","onb/einfuehrung-1.webp":"b213ef3d6f","piano/A0.mp3":"f62d50bd97","piano/A1.mp3":"17fa1e363f","piano/A2.mp3":"20601d890f","piano/A3.mp3":"8e108fe228","piano/A4.mp3":"a62df24a2c","piano/A5.mp3":"9e5cee1fe9","piano/A6.mp3":"b6064a6575","piano/A7.mp3":"751c0a0acd","piano/C1.mp3":"caba05f0be","piano/C2.mp3":"7029a9e84f","piano/C3.mp3":"bb70dd921d","piano/C4.mp3":"689eaa4c2f","piano/C5.mp3":"2f5b0f7422","piano/C6.mp3":"0d3232edd1","piano/C7.mp3":"694b512fac","piano/C8.mp3":"b4b5f32175","piano/Ds1.mp3":"1c02b816b8","piano/Ds2.mp3":"a106cdec93","piano/Ds3.mp3":"4fe73ea3f2","piano/Ds4.mp3":"663e8bb3e2","piano/Ds5.mp3":"bf71096e65","piano/Ds6.mp3":"eb643014d9","piano/Ds7.mp3":"d51f4c51be","piano/Fs1.mp3":"5cbb51d2a0","piano/Fs2.mp3":"dd34c70827","piano/Fs3.mp3":"960fefd90f","piano/Fs4.mp3":"613652f5c9","piano/Fs5.mp3":"ed2fdf5432","piano/Fs6.mp3":"c584d2b4e9","piano/Fs7.mp3":"e9ce71e0f7","fingers/index.json":"37517e5f3d","v":"kt-v254"};
var REVF = 'kt-rev.json';
var HEAVY = ['bp.bundle.js', 'model-data.js', 'klavier-ki.bin', 'klavier-ohr.bin', '.wasm', '.mp3', 'beispiel/fuer-elise.m4a'], HV = 'kt-heavy-1';   /* große KI-Dateien in eigenem Speicher: überleben Updates */
var PFAD = new URL('./', location.href).pathname;   /* Ordner der App, die Liste oben ist dazu relativ */
var INCORE = {}; CORE.forEach(function (u) { INCORE[u] = 1; });
var FRIST = 180000;   /* so lange darf das Einrichten auf das Netz warten. Danach gibt es auf, statt mit einer hängenden Datei ewig „wird eingerichtet“ zu bleiben */
var SOLL = REV.v === V ? REV : {};   /* gehört die Liste nicht zu V (vergessen, sie neu zu schreiben), gibt es keine Prüfung und das Einrichten lädt alles frisch */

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

/* allen offenen Seiten etwas sagen (Update gescheitert). Nichts verlässt das Gerät. */
function melden(o) {
  return self.clients.matchAll({ includeUncontrolled: true, type: 'window' }).then(function (cs) { cs.forEach(function (c) { try { c.postMessage(o); } catch (e) {} }); }).catch(function () {});
}

/* Eine Datei für den neuen Speicher aus dem Netz holen und prüfen.
   1. über den Zwischenspeicher des Browsers: beim ersten Einrichten hat die Seite dieselben Dateien gerade geladen, sie kommen dann ohne zweite Übertragung (vorher 1,2 bis 1,7 MB doppelt).
   2. passt der Fingerabdruck nicht (Zwischenspeicher noch alt): am Zwischenspeicher des Browsers vorbei.
   3. passt er immer noch nicht (Zwischenserver von GitHub Pages hält bis 10 Minuten die alte Datei): mit eigener Adresse, die der Zwischenserver noch nicht kennt.
   Passt auch das nicht, scheitert das Einrichten. Nie landet eine Datei im neuen Speicher, die nicht zur Liste passt. */
function holen(u, soll, ab) {
  var pruef = function (r) { if (!r || !r.ok) { var e = new Error(u + ' ' + (r ? r.status : 'fehlt')); e.kt = 'server'; throw e; } return abdruck(r).then(function (h) { return { r: r, h: h }; }); };
  if (!soll) return fetch(new Request(u, { cache: 'reload', signal: ab })).then(pruef);
  return fetch(new Request(u, { signal: ab })).then(pruef).then(function (x) {
    if (x.h === soll) return x;
    return fetch(new Request(u, { cache: 'reload', signal: ab })).then(pruef).then(function (y) {
      if (y.h === soll) return y;
      return fetch(new Request(u + '?kt=' + soll, { cache: 'reload', signal: ab })).then(pruef).then(function (z) {
        if (z.h === soll) return z;
        var e = new Error('Fingerabdruck passt nicht: ' + u); e.kt = 'abdruck'; throw e;
      });
    });
  });
}

/* 26.12. (Endprüfung 9): Liegt der Speicher dieser Kennung schon vollständig da, gehört er der laufenden Fassung. Dann wird hier nie hineingeschrieben und nie gelöscht:
   Hat sich nur dieses Skript geändert, ist nichts zu tun. Hat sich eine Datei geändert, ohne dass die Kennung hochgezählt wurde, wird das Einrichten abgelehnt
   (Grund „kennung“), die laufende Fassung behält ihren Speicher und startet weiter, auch ohne Netz. Vorher landeten die neuen Dateien im laufenden Speicher
   (gemischt), und scheiterte das Schreiben, war der ganze Speicher weg. tests/sw_liste.py --pruefen meldet den Fall vor der Freigabe. */
function einrichten() {
  var ist = {}, teile = [], heil = false, anders = [], ac = self.AbortController ? new AbortController() : null, uhr = setTimeout(function () { if (ac) ac.abort(); }, FRIST);
  /* Der eigene Speicher wird erst angelegt, wenn alles beisammen ist: bricht das Einrichten vorher ab (auch weil der Browser beendet wird), liegt nichts herum. */
  return Promise.all([caches.has(V).then(function (da) { return da ? caches.open(V) : null; }), altSpeicher()]).then(function (x) {
    var c = x[0], alt = x[1];
    return (c ? c.match(REVF) : Promise.resolve(null)).then(function (m) { return m ? m.json().catch(function () { return null; }) : null; }).then(function (eig) {
      heil = !!eig;   /* dieselbe Kennung lag schon vollständig da (nur dieses Skript hat sich geändert) */
      /* Schritt 1: alles zusammentragen und prüfen, noch nichts schreiben */
      return Promise.all(CORE.map(function (u) {
        var s = SOLL[u];
        var passt = function (sp, rev) { return !sp || !s || !rev || rev[u] !== s ? Promise.resolve(null) : sp.match(u).then(function (m) { return m ? abdruck(m).then(function (h) { return h === s ? m : null; }) : null; }).catch(function () { return null; }); };
        /* laufender Speicher: nur vergleichen. Dieselben Bytes wie dort (oder die Datei fehlt dort und passt zu seiner Liste): nichts zu tun, sonst hat sich der Inhalt geändert */
        var vergleich = function (h) { return c.match(u).then(function (da) { return da ? abdruck(da).then(function (x) { return x === h; }) : !!eig[u] && eig[u] === h; }).catch(function () { return false; }).then(function (gleich) { if (!gleich) anders.push(u); return null; }); };
        return passt(c, eig).then(function (da) {
          if (da) { ist[u] = s; return null; }   /* liegt schon geprüft im eigenen Speicher */
          return passt(alt && alt.c, alt && alt.rev).then(function (m) {
            if (m) { if (heil) return vergleich(s); ist[u] = s; teile.push([u, m]); return null; }   /* unverändert: Kopie aus dem alten Speicher, ohne Netz */
            return holen(u, s, ac ? ac.signal : undefined).then(function (n) { if (heil) return vergleich(n.h); if (s) ist[u] = n.h; teile.push([u, n.r]); return null; });
          });
        });
      }));
    }).then(function () {
      if (heil) {
        if (anders.length) { var e = new Error('Gleiche Kennung ' + V + ', anderer Inhalt: ' + anders.slice(0, 3).join(', ')); e.kt = 'kennung'; throw e; }
        return null;   /* nur dieses Skript ist neu: der Speicher bleibt, wie er ist */
      }
      /* Schritt 2: erst jetzt schreiben. Die Liste der Fingerabdrücke kommt zuletzt, sie ist das Zeichen „vollständig“. */
      return caches.open(V).then(function (c2) {
        return c2.delete(REVF).then(function () { return Promise.all(teile.map(function (t) { return c2.put(t[0], t[1]); })); })
          .then(function () { return c2.put(REVF, new Response(JSON.stringify(ist))); });
      });
    });
  }).then(function () { clearTimeout(uhr); }, function (err) {
    clearTimeout(uhr);
    /* Gescheitert: nichts Halbes liegen lassen. Die laufende Fassung hat ihren eigenen Speicher und bleibt heil. Ein vollständiger Speicher dieser Kennung wird nie gelöscht. */
    var grund = err && (err.name === 'QuotaExceededError' || /quota/i.test(String(err && err.message))) ? 'voll' : (err && err.kt) || 'netz';
    return (heil ? Promise.resolve() : caches.delete(V).catch(function () {})).then(function () { return melden({ kt: 'update-fehler', grund: grund, v: V }); }).then(function () { throw err; });
  });
}

self.addEventListener('install', function (e) {
  /* Kein skipWaiting mehr: die neue Fassung wartet, bis keine Seite der alten mehr offen ist (nächster Start) oder die Seite „kt-jetzt“ schickt.
     Vorher übernahm sie sofort, löschte den alten Speicher und die offene Seite lud Dateien der neuen Fassung nach (Mischung). Gibt es noch keine Fassung, übernimmt sie ohnehin sofort. */
  e.waitUntil(einrichten());
});
self.addEventListener('message', function (e) {
  if (e.data === 'kt-jetzt') self.skipWaiting();
  /* Die Seite fragt, welche Fassung der App hier liegt (Nummer aus der eigenen app.js). Ist es ihre eigene, zeigt sie keinen Hinweis „Neue Version ist da“. */
  if (e.data === 'kt-wer' && e.ports && e.ports[0]) {
    var p = e.ports[0], sag = function (ver) { try { p.postMessage({ kt: 'fassung', v: V, version: ver }); } catch (x) {} };
    e.waitUntil(caches.open(V).then(function (c) { return c.match('app.js'); }).then(function (m) { return m ? m.text() : ''; }).then(function (t) { var x = /var VERSION = '([^']+)'/.exec(t); sag(x ? x[1] : ''); }).catch(function () { sag(''); }));
  }
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    /* 26.12. (Prüfung): nur eigene alte Speicher. Unter derselben Adresse liegen auch andere Seiten, deren Offline-Speicher flogen bei jedem Update mit raus */
    return Promise.all(ks.filter(function (k) { return /^kt-/.test(k) && k !== V && k !== HV; }).map(function (k) { return caches.delete(k); }));
  }).then(function () {
    /* 26.12.: was jetzt zur Offline-Liste gehört (Klavierklang), liegt geprüft im Speicher der Fassung. Die alte Kopie im Speicher der großen Dateien wird frei (rund 2 MB). */
    return caches.open(HV).then(function (h) { return h.keys().then(function (qs) { return Promise.all(qs.map(function (q) { return INCORE[new URL(q.url).pathname.slice(PFAD.length)] === 1 ? h.delete(q) : null; })); }); }).catch(function () {});
  }).then(function () { return self.clients.claim(); }));
});
/* 30.12. (Paket Teilen): Teilt jemand eine Datei an die installierte Web-App, schickt das System sie per POST an genau diese Adresse (share_target im Manifest).
   Die Datei liegt kurz im eigenen Speicher, ktteilen.js holt sie dort ab und räumt ihn weg. Der Name beginnt bewusst nicht mit „kt-“:
   Ein Update, das genau dann übernimmt, darf sie nicht mit den alten Fassungen löschen. */
var TEILEN = new URL('teilen', location.href).href, LAGER = 'ktteil-1';
function geteilt(r) {
  var zur = function (w) { return Response.redirect(new URL('./?teilen=' + w, location.href).href, 303); };
  return r.formData().then(function (d) {
    var f = d.get('datei'), id = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
    if (!f || typeof f === 'string') return zur('fehler');
    return caches.delete(LAGER).then(function () { return caches.open(LAGER); }).then(function (c) {
      return c.put('teilen/' + id, new Response(f, { headers: { 'content-type': f.type || 'application/octet-stream', 'x-name': encodeURIComponent(f.name || ''), 'x-zeit': String(Date.now()) } }));
    }).then(function () { return zur(id); });
  }).catch(function (e) {
    return caches.delete(LAGER).catch(function () {}).then(function () { return zur(e && (e.name === 'QuotaExceededError' || /quota/i.test(String(e.message))) ? 'voll' : 'fehler'); });
  });
}
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method === 'POST' && r.mode === 'navigate' && r.url === TEILEN) {
    /* Das System schickt keine Herkunft mit. Nennt die Anfrage eine fremde Seite, kam sie aus deren Formular und nicht aus dem Teilen-Menü */
    var von = r.referrer && r.referrer !== 'about:client' ? new URL(r.referrer).origin : location.origin;
    e.respondWith(von === location.origin ? geteilt(r) : Response.redirect(new URL('./', location.href).href, 303)); return;
  }
  if (r.method !== 'GET') return;
  var u = new URL(r.url);
  if (u.origin !== location.origin) return;
  if (u.pathname.indexOf(PFAD) !== 0) return;   /* Nachbarseiten unter derselben Adresse gehen uns nichts an */
  if (/\.(exe|apk)$/.test(u.pathname)) return;   /* Downloads nie in den Offline-Speicher */
  var heavy = HEAVY.some(function (h) { return u.pathname.slice(-h.length) === h; }) || u.pathname.indexOf('/beispiel/s-') >= 0 || u.pathname.indexOf('/piano/') >= 0;   /* Sammlung: Ton und Titelbilder bleiben nach dem ersten Laden */
  var rel = u.pathname.slice(PFAD.length), nav = r.mode === 'navigate';
  if (nav && rel === '') rel = 'index.html';
  var kern = INCORE[rel] === 1;
  if (heavy && !kern) {
    e.respondWith(caches.open(HV).then(function (c) {
      return c.match(r).then(function (m) {
        if (m && /\/(klavier-ohr\.bin|ktohr(-schnell)?\.wasm)$/.test(u.pathname)) return m;   /* ändern sich nie unter diesem Namen: nicht jedes Mal 17 MB neu aus dem Netz holen */
        var f = fetch(r).then(function (res) { if (res.ok && res.status === 200) c.put(r, res.clone()).catch(function () {}); return res; }).catch(function () { return m; });
        if (m) e.waitUntil(f.catch(function () {}));
        return m || f;
      });
    }));
    return;
  }
  /* Wer ausdrücklich frisch aus dem Netz will (Update prüfen), bekommt das Netz und bei Ausfall einen ehrlichen Fehler. Teilabrufe (Video) gehen direkt.
     Seitenaufrufe nie: käme die Startseite frisch aus dem Netz und die Skripte aus dem Speicher, wären zwei Fassungen gemischt. */
  if (!nav && (r.cache === 'no-store' || r.cache === 'reload' || r.headers.has('range'))) return;
  e.respondWith(caches.open(V).then(function (c) {
    /* Dateien der Liste liegen ohne Adresszusatz im Speicher (index.html?hand=alt ist dieselbe Datei), alles andere genau unter seiner Adresse */
    return (kern ? c.match(new URL(rel, new URL(PFAD, location.origin)).href) : c.match(r)).catch(function () { return null; }).then(function (m) {
      if (m) return m;
      return fetch(r).then(function (res) {
        if (!res || res.status !== 200 || res.type !== 'basic') return res;   /* Fehler des Servers ehrlich durchreichen, nie speichern */
        var cp = res.clone();
        /* Fehlt eine Datei der Liste (Speicher wurde geleert), kommt sie nur zurück in den Speicher, wenn sie zur eigenen Fassung passt. */
        e.waitUntil((kern ? (SOLL[rel] ? abdruck(cp).then(function (h) { return h === SOLL[rel] ? c.put(rel, cp) : null; }) : Promise.resolve()) : c.put(r, cp)).catch(function () {}));
        return res;
      });
    });
  }).catch(function (err) {
    /* Ohne Netz und nicht im Speicher: nur ein Seitenaufruf bekommt die Startseite als Ersatz. Schriften, Daten und Skripte bekommen einen echten Fehler
       (vorher kam für alles index.html mit Status 200, die App hielt das für eine gültige Antwort). */
    if (!nav) throw err;
    return caches.open(V).then(function (c) { return c.match('index.html'); }).then(function (m) { if (m) return m; throw err; });
  }));
});
