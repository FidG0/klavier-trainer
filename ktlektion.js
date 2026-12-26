/* Klavier Trainer: die ersten fünf Lektionen für Anfänger (26.12.2026, Prüfung Fund KL-UX-001, Marvin: „mache alles was du gefunden hast“).
   Vorher landete jeder Neuling direkt in Für Elise. Jetzt führen fünf kurze Schritte vom ersten Ton zum ersten Lied mit beiden Händen.
   Gebaut aus Vorhandenem: Die Noten sind Stücke der Sammlung ohne Gruppe (beispiel/s-lektion-N.json, tests/lektionen/noten.py), geübt wird im Modus Warten.
   Hier liegt nur die Karte über der Bühne, der Stand (kt:lekt, je Lektion 0 bis 3 Sterne, 1 = geschafft) und die Karte „Erste Schritte“.
   Aus mit S.set.lekt = false oder für einen Aufruf ?lektion=0. app.js reicht über start() herein, was hier gebraucht wird. */
(function () {
'use strict';
var A = null, Q = (/[?&]lektion=([01])/.exec(location.search) || [])[1], KEY = 'kt:lekt';
/* t Titel, k Kurztext für die Übersicht, h Hand, s Schritte: [Überschrift, Text, Tasten die auf der Bühne leuchten] */
var L = [
  { t: 'Dein erster Ton', k: 'Haltung und das mittlere C', h: 'R', s: [
    ['Mach es dir bequem', 'Schultern locker, Unterarme waagerecht. Die Hand ist rund, als läge ein kleiner Ball darin.'],
    ['Das ist das C', 'Such in der Mitte zwei schwarze Tasten. Links davon liegt das C. Spiel es mit dem Daumen.', [60]]] },
  { t: 'Finde jedes C', k: 'Hoch, mittel und tief', h: 'B', s: [
    ['Jedes C sieht gleich aus', 'Überall, wo zwei schwarze Tasten stehen, liegt links davon ein C.', [48, 60, 72]],
    ['Jetzt du', 'Spiel immer das C, das gerade leuchtet. Links für das tiefe, rechts für die anderen.', [60]]] },
  { t: 'Fünf Finger', k: 'C, D, E, F, G hoch und runter', h: 'R', s: [
    ['Ein Finger je Taste', 'Daumen auf C, kleiner Finger auf G. Die drei anderen liegen auf den Tasten dazwischen.', [60, 62, 64, 65, 67]],
    ['Hoch und wieder runter', 'Lass alle Finger liegen und drück nur mit dem, der dran ist.', [60]]] },
  { t: 'Dein erstes Lied', k: 'Ode an die Freude, rechte Hand', h: 'R', s: [
    ['Ode an die Freude', 'Du brauchst nur die fünf Tasten von eben. Los geht es mit dem Mittelfinger auf dem E.', [64]],
    ['In deinem Tempo', 'Die Noten warten auf dich. Lass dir Zeit, du kannst keinen Einsatz verpassen.', [64]]] },
  { t: 'Beide Hände', k: 'Das ganze Lied zusammen', h: 'B', s: [
    ['Links kommt dazu', 'Die linke Hand spielt nur zwei Tasten: C mit dem kleinen Finger, G mit dem Daumen.', [48, 55]],
    ['Erst zusammen, dann allein', 'Leuchten links und rechts zugleich, drückst du beide. Danach spielt rechts weiter.', [48, 64]]] }
];
var NACH = 'entchen';   /* danach: das leichteste Lied der Sammlung */
var HAKEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
var LA = 0, SCH = 0, HOER = false, WEG = false, OHNE = false;

function an() { return !!A && A.sammlung() && (Q ? Q === '1' : A.an()); }
function von(sid) { var m = /^Sammlung - lektion-([1-5])\./.exec(sid || ''); return m ? +m[1] : 0; }
function jetzt() { return A ? von(A.song()) : 0; }
function stand() { try { var a = JSON.parse(localStorage.getItem(KEY) || '[]'); return L.map(function (_, i) { return Math.max(0, Math.min(3, +(Array.isArray(a) && a[i]) || 0)); }); } catch (e) { return L.map(function () { return 0; }); } }
function merken(n, st) { if (!(st >= 1)) return; var a = stand(); a[n - 1] = Math.max(a[n - 1], st); try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }
function fertig() { return stand().filter(Boolean).length; }
/* die erste offene Lektion, sind alle geschafft die erste */
function naechste() { var a = stand(); for (var i = 0; i < a.length; i++) if (!a[i]) return i + 1; return 1; }

function oeffnen(n) { SCH = 0; LA = 0; A.oeffnen('lektion-' + n); }
/* ruft app.js, sobald Noten und Bühne einer Lektion stehen */
/* 26.12. (Fund F51): Stand die Startseite beim Aufruf noch (Übergang läuft), blieb die Lektion ohne Karte. Jetzt wartet bereit() kurz auf die Spielansicht */
var BT = 0;
function bereit(mal) {
  var n = jetzt(); clearTimeout(BT); if (!n || !an()) return;
  if (A.daheim()) { if ((mal | 0) < 30) BT = setTimeout(function () { bereit((mal | 0) + 1); }, 100); return; }
  HOER = false; WEG = false; OHNE = false; SCH = 0; A.vorbereiten(L[n - 1].h); zeigen(n);
}

function karteWeg() { var k = document.getElementById('lkarte'); if (k) { k.remove(); A.leuchten(null); } document.body.classList.remove('lk-an'); }
function zeigen(n) {
  karteWeg(); LA = n; var x = L[n - 1], s = x.s[SCH], letzte = SCH === x.s.length - 1, ohne = OHNE && letzte, k = document.createElement('div'), p = '';
  for (var i = 1; i <= L.length; i++) p += '<i class="' + (i <= n ? 'on' : '') + '"></i>';
  k.id = 'lkarte'; k.setAttribute('role', 'dialog'); k.setAttribute('aria-label', 'Lektion ' + n + ': ' + x.t);
  k.innerHTML = '<div class="lk-o"><span class="n">' + p + '&nbsp;Lektion ' + n + ' von ' + L.length + '</span><button type="button" class="lk-x" aria-label="Hinweis schließen">' + A.ico.x + '</button></div><h4>' + (ohne ? 'Geht auch ohne Mikrofon' : s[0]) + '</h4><p>' + (ohne ? 'Schau zu und spiel mit. Sterne gibt es nur, wenn die App dich hört.' : s[1]) + '</p>' + (letzte && !ohne && A.ohr() ? '<p class="lk-m">Die App hört übers Mikrofon zu. Leg das Handy nah ans Klavier.</p>' : '') +
    '<div class="r">' + (ohne ? '<button type="button" class="lk-h">Ansehen</button><button type="button" class="go">' + (n < L.length ? 'Nächste Lektion' : 'Nächstes Lied') + '</button>' : letzte ? '<button type="button" class="lk-h">Erst anhören</button><button type="button" class="go">Jetzt spielen</button>' : '<button type="button" class="lk-h"' + (SCH ? '' : ' style="visibility:hidden"') + '>Zurück</button><button type="button" class="go">Weiter</button>') + '</div>';
  document.body.appendChild(k); document.body.classList.add('lk-an'); A.leuchten(s[2] || null);
  k.querySelector('.go').onclick = function () { if (!letzte) { SCH++; zeigen(n); return; } if (ohne) { merken(n, 1); weiter(); return; } karteWeg(); A.ueben(x.h); };
  k.querySelector('.lk-h').onclick = function () { if (!letzte) { SCH = Math.max(0, SCH - 1); zeigen(n); return; } karteWeg(); HOER = true; A.hoeren(); };
  k.querySelector('.lk-x').onclick = function () { karteWeg(); WEG = true; };
  try { k.querySelector('.go').focus({ preventScroll: true, focusVisible: false }); } catch (e) {}
}
/* „Üben“ und das Ende einer Übung führen in einer Lektion zur Karte statt zum Lernweg mit Teilen */
function ueben(ohne) { var n = jetzt(); if (!n || !an()) return false; OHNE = ohne === true; SCH = L[n - 1].s.length - 1; zeigen(n); return true; }
/* zu Ende angehört: Jetzt ist der Nutzer dran */
function gehoert() { if (!jetzt() || document.getElementById('lkarte')) return; HOER = false; A.anfang(); ueben(OHNE); }
/* Abspielen von Hand schließt die Karte */
function laeuft() { if (document.getElementById('lkarte')) { karteWeg(); HOER = true; } }
function zurueck() { if (!document.getElementById('lkarte')) return false; if (SCH > 0 && !WEG) { SCH--; zeigen(LA); return true; } karteWeg(); A.heim(); return true; }

/* Ergebnis: Lektion ist geschafft ab einem Stern (26.12., Fund F13: vorher auch bei 0 % und nur übersprungenen Tönen). Sterne zeigen, wie gut.
   Einträge von vorher bleiben, wie sie sind: merken() senkt nie */
function ergebnis(r) {
  var n = jetzt(); if (!n || !an()) return null;
  if (!(r.stars >= 1)) return { offen: true, titel: 'Lektion ' + n + ': gleich hast du es', text: 'Das saß noch nicht ganz. Spiel die Lektion noch einmal in Ruhe, die Noten warten auf dich.', knopf: 'Nochmal' };
  merken(n, r.stars); var alle = fertig() === L.length;
  return { titel: alle && n === L.length ? 'Alle fünf Lektionen geschafft' : 'Lektion ' + n + ' geschafft', text: n === L.length ? 'Du spielst mit beiden Händen. Als Nächstes: Alle meine Entchen.' : (n === 4 ? 'Das war dein erstes Lied!' : r.stars >= 2 ? 'Sitzt.' : 'Noch einmal macht es sicherer.') + ' Als Nächstes: ' + L[n].t + '.',
    knopf: n === L.length ? 'Nächstes Lied' : 'Nächste Lektion' };
}
function weiter() { var n = jetzt(); if (!n) return false; if (n < L.length) oeffnen(n + 1); else A.stueck(NACH, 1); return true; }

/* ---------- Karte „Erste Schritte“: Startseite (Anfänger, noch nicht fertig) und Sammlung ---------- */
function karte() {
  var a = stand(), f = fertig(), n = naechste(), x = L[n - 1];
  return '<div class="lk-b"><div class="lk-k"><div><small>Erste Schritte</small><b>' + (f === L.length ? 'Alle fünf geschafft' : f ? 'Weiter mit Lektion ' + n : 'Vom ersten Ton zum Lied') + '</b><span>' + (f === L.length ? 'Tippe auf eine Zahl, um sie zu wiederholen' : f ? x.t + ': ' + x.k : 'Fünf kurze Lektionen ohne Vorwissen') + '</span></div><button type="button" class="lk-los" data-n="' + n + '" aria-label="Lektion ' + n + ' starten: ' + x.t + '">' + A.ico.play + '</button></div>' +
    '<div class="lk-r">' + L.map(function (y, i) { return '<button type="button" data-n="' + (i + 1) + '" class="' + (a[i] ? 'da' : i + 1 === n ? 'jz' : '') + '" aria-label="Lektion ' + (i + 1) + ': ' + y.t + (a[i] ? ', geschafft' : '') + '">' + (a[i] ? HAKEN : i + 1) + '</button>'; }).join('<i></i>') + '</div></div>';
}
function binde(e) { Array.prototype.forEach.call(e.querySelectorAll('[data-n]'), function (b) { b.onclick = function () { oeffnen(+this.dataset.n); }; }); }
function startseite() {
  var e = document.getElementById('lkhome'), zeig = an() && A.neuling() && fertig() < L.length;
  if (!zeig) { if (e) e.remove(); return; }
  if (!e) { e = document.createElement('div'); e.id = 'lkhome'; document.getElementById('welcome').insertAdjacentElement('beforebegin', e); }
  var vor = document.getElementById(A.leer() ? 'welcome' : 'recent'); if (e.nextElementSibling !== vor) vor.insertAdjacentElement('beforebegin', e);   /* wer schon Stücke hat, sieht zuerst seine */
  e.innerHTML = karte(); binde(e);
}

var CSS = '#lkarte{position:fixed;z-index:26;left:12px;right:12px;top:calc(env(safe-area-inset-top,0px) + 78px);max-width:460px;margin:0 auto;padding:12px 16px 14px;border-radius:20px;color:#F5F1FF;font-family:var(--ui);background:linear-gradient(180deg,#33206D,#1E0A49 48%,#0D0626);border:1px solid #4B3799;box-shadow:inset 0 1px 0 rgba(244,233,253,.5),0 0 30px rgba(164,120,255,.28),0 18px 40px rgba(0,0,0,.6);animation:bspUp .32s cubic-bezier(.2,.8,.2,1) both}' +
'#lkarte .lk-o{display:flex;align-items:center;justify-content:space-between}#lkarte .n{display:flex;gap:5px;align-items:center;font:600 13px var(--ui);color:#C9A8FF}#lkarte .n i{width:14px;height:4px;border-radius:2px;background:rgba(196,154,255,.25)}#lkarte .n i.on{background:#C49AFF;box-shadow:0 0 8px #C49AFF}' +
'#lkarte .lk-x{width:44px;height:44px;margin:-8px -12px -8px 0;padding:0;border:0;background:none;color:#B9AECB;display:grid;place-items:center}#lkarte .lk-x svg{width:18px;height:18px}' +
'#lkarte h4{margin:2px 0 4px;font:600 20px/1.2 var(--ui)}#lkarte p{margin:0;font:400 15px/1.42 var(--ui);color:#D3CBE3;min-height:42px}' +
'#lkarte .lk-m{min-height:0;margin-top:6px;font-size:13.5px;color:#C9A8FF}#lkarte .r{display:flex;justify-content:space-between;align-items:center;margin-top:12px}#lkarte .r button{min-height:46px;margin:0;width:auto;font:600 15px var(--ui);border-radius:999px}#lkarte .lk-h{padding:0 16px;color:#E3D9F7;border:1px solid rgba(185,162,255,.4);background:rgba(139,92,246,.12)}#lkarte .go{padding:0 24px;color:#fff;border:1px solid #C69DEA;background:linear-gradient(180deg,#9A3CE9,#5A21BE);box-shadow:0 0 16px rgba(165,68,230,.5)}' +
'@media (orientation:landscape) and (max-height:520px){#lkarte{top:calc(env(safe-area-inset-top,0px) + 8px);max-width:560px;padding:8px 16px 10px}#lkarte p{min-height:0}#lkarte .r{margin-top:8px}#lkarte .r button{min-height:44px}}' +
'.rm #lkarte{animation:none}' +
'.lk-b{margin:0 0 18px;padding:16px;border-radius:22px;color:#F2EEF6;font-family:var(--ui);background:radial-gradient(80% 130% at 100% 0%,rgba(168,84,255,.32),rgba(168,84,255,0) 62%),linear-gradient(180deg,#241A4E,#15103A);box-shadow:inset 0 0 0 1px #3A2E6E,inset 0 1px 0 rgba(255,255,255,.18),0 12px 30px rgba(0,0,0,.4)}' +
'.lk-k{display:flex;align-items:center;gap:14px}.lk-k>div{flex:1;min-width:0}.lk-k small{display:block;font-size:13px;font-weight:600;color:#C9A8FF}.lk-k b{display:block;margin:3px 0 4px;font-size:19px;font-weight:600;line-height:1.2}.lk-k span{display:block;font-size:14px;line-height:1.35;color:#BDB3D2}' +
'.lk-los{flex:none;width:56px;height:56px;padding:0;border:0;border-radius:50%;display:grid;place-items:center;color:#fff;background:linear-gradient(180deg,#8E4DF5,#5A21BE);box-shadow:0 0 0 2px rgba(255,255,255,.22),0 8px 22px rgba(90,33,190,.6)}.lk-los svg{width:24px;height:24px;margin-left:3px}' +
'.lk-r{display:flex;align-items:center;margin-top:16px}.lk-r i{flex:1;height:2px;background:#3A2E6E}.lk-r button{flex:none;width:44px;height:44px;padding:0;border-radius:50%;display:grid;place-items:center;font:600 16px var(--ui);color:#BDB3D2;background:#1B1440;border:1px solid #3F3278}.lk-r .jz{color:#fff;border-color:#C49AFF;box-shadow:0 0 14px rgba(164,120,255,.5)}.lk-r .da{color:#fff;background:linear-gradient(180deg,#7C3BEB,#4A1B9E);border-color:#A97BFF}.lk-r .da svg{width:18px;height:18px}';

window.KTLektion = {
  start: function (a) { A = a; var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); },
  an: an, von: von, jetzt: function () { return an() ? jetzt() : 0; }, zahl: L.length, stand: stand, bereit: bereit, oeffnen: function (n) { oeffnen(n || naechste()); }, ueben: ueben, gehoert: gehoert, laeuft: laeuft, zurueck: zurueck, weg: karteWeg, ohne: function () { ueben(true); },
  ergebnis: ergebnis, weiter: weiter, startseite: startseite, karte: karte, binde: binde
};
})();
