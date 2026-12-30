/* Klavier Trainer: Dateien holen, ohne ewig zu warten und ohne ein langsames Netz zu bestrafen (29.12.2026, Fund „Nur EDGE“ der Fallliste).
   Vorher zwei Fehler: fetch ohne Zeitgrenze ließ Knöpfe und den Import hängen, wenn das Netz mittendrin stehen blieb. Eine Grenze für die ganze Dauer
   brach Stücke ab, die nur langsam, aber stetig kamen. Jetzt zählt der Stillstand: erst wenn STILL Sekunden lang gar nichts ankommt, ist Schluss.
   KTNetz.hol(adresse, o) wie fetch, die Antwort ist beim Erfüllen aber schon vollständig da. o.still = Sekunden, o.mehr(da, ganz) = Bytes bisher
   (ganz ist 0, wenn der Server die Größe nicht nennt), o.signal bricht ab. Bei Stillstand Fehler mit still = true, im Text steht „network“ (app.js, ohrAus).
   KTNetz.skript(adresse) lädt eine Skriptdatei auf demselben Weg. Läuft in der Seite und in Rechensträngen (ktbpw.js).
   Gezählt werden Takte statt Uhrzeit: Friert das Handy die App im Hintergrund ein, stehen auch die Takte, und beim Zurückkommen bricht nichts fälschlich ab.
   Kommt bei einer anderen Datei gerade etwas an, lebt das Netz: Wartende Dateien brechen dann nicht ab. Prüfung: node tests/netz/pruefen.js */
(function (G) {
'use strict';
var STILL = 25, echt = G.fetch, offen = 0, takt = 0, ruhe = 0;
function an() { if (!offen++) { ruhe = 0; takt = setInterval(function () { ruhe++; alle.slice().forEach(function (f) { f(); }); }, 1000); } }
function aus() { if (!--offen) { clearInterval(takt); takt = 0; } }
var alle = [];
/* Steht eine Datei still, hört der Service Worker nicht mit uns auf: Seine Anfrage lebt weiter, und der Browser hängt den nächsten Versuch an dieselbe tote Leitung
   (gemessen: zweiter Tipp bei gutem Netz stand wieder 25 s). Darum merken und das nächste Mal am Zwischenspeicher des Browsers vorbei holen.
   TOT gilt für die Sitzung. Rechenstränge bekommen die Liste beim Start (ktbpw.js) und melden neue über G.KTNetz.melde. */
var TOT = {}; try { (JSON.parse(G.sessionStorage.getItem('kt:netz')) || []).forEach(function (u) { TOT[u] = 1; }); } catch (e) {}
function tot(u, ja) { if (!!TOT[u] === !!ja) return; if (ja) TOT[u] = 1; else delete TOT[u]; try { G.sessionStorage.setItem('kt:netz', JSON.stringify(Object.keys(TOT))); } catch (e) {} if (G.KTNetz.melde) G.KTNetz.melde(u, !!ja); }
function hol(url, o) {
  o = o || {};
  return new Promise(function (res, rej) {
    var ab = G.AbortController ? new AbortController() : null, seit = 0, zu = false, grenze = o.still || STILL, init = {}, k;
    for (k in o) if (k !== 'still' && k !== 'mehr') init[k] = o[k];
    if (ab) init.signal = ab.signal;
    var name = String(url && url.url || url); if (TOT[name] && !init.cache) init.cache = 'reload';
    function ende(f, x, weg) {
      if (zu) return; zu = true; alle.splice(alle.indexOf(pruef), 1); aus();
      if (o.signal) o.signal.removeEventListener('abort', halt);
      if (weg && ab) try { ab.abort(); } catch (e) {}
      f(x);
    }
    function halt() { var e = new Error('abgebrochen: ' + url); e.name = 'AbortError'; ende(rej, e, true); }
    function pruef() { if (++seit < grenze || ruhe < grenze) return; var e = new Error('network: ' + grenze + ' s kam nichts an, ' + name); e.still = true; tot(name, true); ende(rej, e, true); }
    function lebt() { seit = 0; ruhe = 0; }
    an(); alle.push(pruef);
    if (o.signal) { if (o.signal.aborted) { halt(); return; } o.signal.addEventListener('abort', halt); }
    echt.call(G, url, init).then(function (r) {
      lebt(); if (zu) return;
      if (!r.ok || !r.body || !r.body.getReader) { ende(res, r); return; }   /* Fehler des Servers gleich weitergeben. Ohne lesbaren Strom (sehr alte Geräte) wie bisher */
      var L = r.body.getReader(), T = [], da = 0, art = r.headers.get('content-type') || '', ganz = r.headers.get('content-encoding') ? 0 : +r.headers.get('content-length') || 0;
      (function weiter() {
        L.read().then(function (x) {
          if (zu) return; lebt();
          if (x.done) { tot(name, false); ende(res, new Response(new Blob(T, { type: art }), { status: 200, headers: { 'content-type': art } })); return; }
          T.push(x.value); da += x.value.length; if (o.mehr) try { o.mehr(da, ganz); } catch (e) {}
          weiter();
        }, function (e) { ende(rej, e); });
      })();
    }, function (e) { ende(rej, e); });
  });
}
function skript(url) {
  return hol(url).then(function (r) { if (!r.ok) throw new Error('Konnte ' + url + ' nicht laden'); return r.blob(); }).then(function (b) {
    var u = URL.createObjectURL(new Blob([b], { type: 'text/javascript' })), frei = function () { setTimeout(function () { URL.revokeObjectURL(u); }, 0); };
    if (!G.document) { try { G.importScripts(u); } finally { frei(); } return; }
    return new Promise(function (res, rej) {
      var s = document.createElement('script'); s.src = u; s.onload = function () { frei(); res(); };
      s.onerror = function () { frei(); rej(new Error('Konnte ' + url + ' nicht laden')); }; document.head.appendChild(s);
    });
  });
}
G.KTNetz = { hol: hol, skript: skript, STILL: STILL, TOT: TOT, tot: tot, melde: null };
})(typeof self !== 'undefined' ? self : this);
