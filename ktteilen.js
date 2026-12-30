/* Klavier Trainer: geteilte Dateien annehmen (30.12.2026, Paket Teilen).
   In Galerie oder Dateien auf „Teilen“ tippen, „Klavier Trainer“ wählen, das Import-Fenster geht mit der Datei auf. Nur Dateien, keine Links.
   Drei Wege herein, danach genau derselbe Weg wie bei der Dateiauswahl (openFile in app.js):
   1. Android-App ab 1.5: Die Hülle hält die Datei bereit (KTNative.geteilt). Bis STROM Bytes holt die Seite sie als Strom von einer Adresse, die nur die Hülle beantwortet.
   2. Größere Dateien, unbekannte Größe oder ein gescheiterter Strom: ein Tipp auf „Öffnen“, dann reicht die Hülle die Datei wie eine Dateiauswahl herein, ohne Kopie.
      Der Tipp muss sein: Eine Seite darf die Dateiauswahl nur nach einem Tipp öffnen.
   3. Installierte Web-App: sw.js legt die Datei in den Speicher „ktteil-1“ und öffnet die App mit ?teilen=Kennung.
   Eine ältere Hülle kennt den Weg nicht, dann passiert hier nichts. Prüfung: node tests/teilen/pruefen.js */
(function () {
'use strict';
var LAGER = 'ktteil-1', STROM = 300e6, MAX = 4e9, ALT = 600000;
var N = window.KTNative, A = null, dran = 0, zuletzt = '';
var param = (/[?&]teilen=([a-z0-9-]+)/i.exec(location.search) || [])[1] || '';
var nativ = !!(N && N.geteilt && N.geteiltFertig);
var K = window.KTTeilen = { wartet: !!param, start: start };   /* wartet: app.js öffnet dann nicht von selbst das letzte Stück darüber */

function lage() { try { var o = JSON.parse(N.geteilt() || 'null'); return o && o.id ? o : null; } catch (e) { return null; } }
if (nativ && lage()) K.wartet = true;

function sauber(n) { return String(n || '').replace(/[\u0000-\u001f\u007f\u200e\u200f\u202a-\u202e\u2066-\u2069\/\\]/g, '').trim().slice(0, 160); }
/* Was die App öffnen kann. Fehlt die Endung, zählt der Typ, den die andere App nennt */
function art(name, typ) {
  if (/\.(midi?|kar|rmi)$/i.test(name) || /^(audio|application)\/(x-|sp-)?midi?$/i.test(typ)) return 'midi';
  if (/^(video|audio)\//i.test(typ) || typ === 'application/ogg') return 'av';
  return /\.(mp4|m4v|mov|webm|mkv|3gp|mp3|m4a|aac|wav|ogg|oga|opus|flac)$/i.test(name) ? 'av' : '';
}
function alsDatei(blob, name, typ) {
  name = sauber(name); var a = art(name, typ);
  if (a === 'midi' && !/\.(midi?|kar|rmi)$/i.test(name)) name = (name || KTt('Geteilte Noten')) + '.mid';
  return new File([blob], name || (/^video/i.test(typ) ? KTt('Geteiltes Video') + '.mp4' : KTt('Geteilte Aufnahme')), { type: a === 'midi' ? 'audio/midi' : typ });
}
function geht(name, typ, groesse) {
  var a = art(name, typ);
  if (!a || (a === 'midi' && !A.midi())) return 'Diese Datei kann die App nicht öffnen. Teile ein Video, eine Tonaufnahme oder eine Noten-Datei.';
  if (groesse === 0) return 'Diese Datei ist leer. Wähle eine andere.';
  return groesse > MAX ? 'Diese Datei ist zu groß. Nimm ein kürzeres Video.' : '';
}
var ZEILE = 'Das Teilen hat nicht geklappt. Öffne die Datei hier in der App über „Neues Video“.';

/* Erst wenn nichts darüber liegt (Ladebild, Einführung, Rückfrage, fertige Aufnahme). Eine neuere geteilte Datei löst eine wartende ab. */
function warte(nr, dann) { if (nr !== dran) return; if (A.frei()) dann(); else setTimeout(function () { warte(nr, dann); }, 250); }
var TEXT = {
  ueben: ['Üben beenden?', 'Du übst gerade. Zum Öffnen der geteilten Datei muss die App die Übung beenden.'],
  aufnahme: ['Aufnahme beenden?', 'Gerade läuft eine Aufnahme. Was schon aufgenommen ist, bleibt. Danach öffnet sich die geteilte Datei.'],
  import: ['Import abbrechen?', 'Ein anderes Stück wird gerade importiert. Öffnest du die geteilte Datei, bricht dieser Import ab.']
};
/* fragen, warten, bis die Frage zu ist (auch Zurück-Taste und Tipp daneben schließen sie), dann ja oder nein */
function frage(nr, titel, text, ja, nein) {
  var wahl = false; A.frage(titel, text, 'Öffnen', function () { wahl = true; ja(); }, 'Nein');
  var ruf = A.frageRuf(), uhr = setInterval(function () {
    if (!wahl && A.frageOffen(ruf)) return; clearInterval(uhr);
    if (!wahl && nr === dran) nein();
  }, 200);
}
function platz(nr, dann, nein) {
  warte(nr, function () {
    var was = A.laeuft();
    if (!was) { A.beenden(); dann(); return; }
    frage(nr, TEXT[was][0], TEXT[was][1], function () { A.beenden(); warte(nr, function () { if (A.laeuft()) platz(nr, dann, nein); else dann(); }); }, nein);
  });
}
function lassen(fertig) { K.wartet = false; fertig(); A.toast('Nicht geöffnet. Du kannst die Datei jederzeit wieder teilen.'); }
/* fertig() gibt die Datei beim Absender frei, erst nachdem das Import-Fenster sie hat */
function oeffnen(f, fertig) { K.wartet = false; try { A.auf(f); } finally { fertig(); } }

/* ---- Android-App ---- */
function vonHuelle() {
  if (!A || !nativ) return;
  var o = lage(); if (!o || o.id === zuletzt) return;
  zuletzt = o.id; K.wartet = true;
  var nr = ++dran, typ = String(o.typ || ''), name = sauber(o.name), n = typeof o.groesse === 'number' && o.groesse >= 0 ? o.groesse : -1;
  var fertig = function () { try { N.geteiltFertig(o.id); } catch (e) {} };
  var nein = o.fehler ? ZEILE : geht(name, typ, n);
  if (nein) { warte(nr, function () { K.wartet = false; fertig(); A.toast(nein); }); return; }
  function waehlen() {   /* Weg 2. Der Klick auf das Feld läuft noch im Tipp auf „Öffnen“ */
    warte(nr, function () {
      var was = A.laeuft();
      frage(nr, was ? TEXT[was][0] : 'Geteilte Datei öffnen?', was ? TEXT[was][1] : '„' + (name || 'Video') + '“ ist bereit.', function () {
        var e = document.createElement('input'); e.type = 'file'; e.accept = 'video/*,audio/*,.mid,.midi,.kar,.rmi'; e.hidden = true; document.body.appendChild(e);
        e.onchange = function () { var f = e.files[0]; e.remove(); A.beenden(); if (f) warte(nr, function () { oeffnen(f, fertig); }); };
        e.addEventListener('cancel', function () { e.remove(); K.wartet = false; fertig(); A.toast(ZEILE); });
        try { N.geteiltWaehlen(o.id); e.click(); } catch (x) { e.remove(); K.wartet = false; fertig(); A.toast(ZEILE); }
      }, function () { lassen(fertig); });
    });
  }
  if (n < 0 || n > STROM) { waehlen(); return; }
  platz(nr, function () {
    if (n > 2e7) A.toast('Geteilte Datei wird geholt …');
    /* no-store: So lässt der Service Worker die Anfrage durch und legt nichts davon in den Offline-Speicher */
    fetch('kt-geteilt/' + encodeURIComponent(o.id), { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.blob(); }).then(function (b) {
      if (b.size !== n) throw new Error('unvollständig');
      warte(nr, function () { oeffnen(alsDatei(b, name, typ), fertig); });
    }).catch(function () { if (nr === dran) waehlen(); });
  }, function () { lassen(fertig); });
}
window.ktGeteilt = vonHuelle;   /* ruft die Hülle, wenn bei laufender App etwas geteilt wird */

/* ---- Installierte Web-App ---- */
function adresseSauber() {
  if (!param) return; param = '';
  try { history.replaceState(history.state, '', location.pathname + location.search.replace(/([?&])teilen=[^&]*&?/, '$1').replace(/[?&]$/, '') + location.hash); } catch (e) {}
}
function vonWeb() {
  var id = param, nr = ++dran, melde = function (t) { K.wartet = false; adresseSauber(); if (t) warte(nr, function () { A.toast(t); }); };
  if (!window.caches) { melde(ZEILE); return; }
  if (id === 'voll') { melde('Der Speicher reicht für diese Datei nicht. Mach etwas Platz auf dem Gerät und teile sie noch einmal.'); return; }
  if (id === 'fehler') { melde(ZEILE); return; }
  caches.open(LAGER).then(function (c) {
    return c.match('teilen/' + id).then(function (m) {
      if (!m) { melde(''); return null; }   /* Seite neu geladen, die Datei ist längst übernommen */
      var name = ''; try { name = sauber(decodeURIComponent(m.headers.get('x-name') || '')); } catch (e) {}
      var typ = m.headers.get('content-type') || '';
      return m.blob().then(function (b) {
        var weg = function () { adresseSauber(); caches.delete(LAGER).catch(function () {}); };
        var nein = geht(name, typ, b.size); if (nein) { weg(); melde(nein); return; }
        platz(nr, function () { oeffnen(alsDatei(b, name, typ), weg); }, function () { lassen(weg); });
      });
    });
  }).catch(function () { melde(ZEILE); });
}
/* Liegengebliebenes (App vor der Übernahme beendet) nach zehn Minuten entfernen */
function aufraeumen() {
  if (!window.caches) return;
  caches.has(LAGER).then(function (da) { return da && caches.open(LAGER).then(function (c) { return c.keys().then(function (q) { return Promise.all(q.map(function (x) { return c.match(x).then(function (m) { return Date.now() - (+(m && m.headers.get('x-zeit')) || 0) > ALT; }); })); }); }).then(function (l) { if (l.every(Boolean)) return caches.delete(LAGER); }); }).catch(function () {});
}

/* app.js ruft das am Ende des Starts und reicht herein, was gebraucht wird */
function start(a) { A = a; if (param) vonWeb(); else setTimeout(aufraeumen, 5000); vonHuelle(); }
})();
